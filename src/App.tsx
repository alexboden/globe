import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { BlitzHud, type BlitzAutoMatchResult } from './components/BlitzHud';
import { BordersHud } from './components/BordersHud';
import { CountryFlag } from './components/CountryFlag';
import { DailyHud } from './components/DailyHud';
import { ExploreHud } from './components/ExploreHud';
import { FactCard, type ActiveCountryFact } from './components/FactCard';
import { GlobeControls } from './components/GlobeControls';
import {
  LearnHud,
  type LearnPhase,
  type LearnSessionKind,
  type LearnSessionSummaryItem,
} from './components/LearnHud';
import type { SessionSnapshot } from './components/ListsModal';
import { QuizHud } from './components/QuizHud';
import { TopBar } from './components/TopBar';

const BackupModal = lazy(() =>
  import('./components/BackupModal').then((m) => ({ default: m.BackupModal })),
);
const ListsModal = lazy(() =>
  import('./components/ListsModal').then((m) => ({ default: m.ListsModal })),
);
const RecordsModal = lazy(() =>
  import('./components/RecordsModal').then((m) => ({ default: m.RecordsModal })),
);
const SummaryModal = lazy(() =>
  import('./components/SummaryModal').then((m) => ({ default: m.SummaryModal })),
);
import { getCapitalCoord } from './data/capitalCoords';
import {
  COUNTRIES,
  COUNTRY_BY_ID,
  isCapitalMatch,
  isCountryMatch,
  isPrefixOfAnotherUnfoundCountry,
  iso2ToFlag,
  matchCountryExact,
  matchCountryFuzzy,
  type CountryMeta,
} from './data/countries';
import {
  countryToExploreEntity,
  featureToExploreEntity,
  type ExploreEntity,
} from './data/countryInfo';
import { pickRandomCountryFactAsync } from './data/factsLoader';
import { decodeSharedListParam, type GlobeBackupPayload } from './game/backup';
import {
  getDailyPathname,
  getHomePathname,
  isDailyPathname,
  parseDailyDateParam,
} from './game/daily';
import {
  computeCameraForCountries,
  loadCustomLists,
  saveCustomLists,
  type CustomList,
} from './game/customLists';
import {
  loadPreferences,
  savePreferences,
  type UserPreferences,
} from './game/preferences';
import {
  UI_THEME_BY_ID,
  ensureThemeFontsLoaded,
  type UiThemeId,
} from './game/themes';
import {
  clearPersonalRecords,
  getBlitzRecordKey,
  getQuizRecordKey,
  loadPersonalRecords,
  recordBlitzCompletion,
  recordQuizCompletion,
  type PersonalRecordsStore,
  type QuizMode,
} from './game/records';
import {
  addExtraNewCardsToday,
  applyFsrsReview,
  buryCardForToday,
  clearSrsStore,
  countryNeedsGeoPreview,
  formatTimeUntilReview,
  getCountryMasteryTier,
  getDeckQueueCounts,
  getEnabledDirections,
  getLearnedCardsByFilter,
  getStudyStreakSummary,
  getTotalDueCardsCount,
  getTroubleSpotCards,
  getTroubleSpotCountries,
  isCardDue,
  loadSrsStore,
  loadStudyActivity,
  makeCardId,
  markCardAsKnown,
  pickNextAnkiCard,
  pickNextNewCards,
  previewFsrsRatings,
  recordStudyReview,
  saveSrsStore,
  setCardSuspended,
  suggestFsrsRating,
  type CardDirection,
  type DrillFilter,
  type FsrsRating,
  type FsrsRatingPreview,
  type LearnTrack,
  type SrsStore,
  type StudyActivityStore,
  type StudyQueueItem,
  type SubregionCluster,
} from './game/srs';
import {
  REGION_CAMERA_PRESETS,
  getCustomListId,
  getPoolForSelection,
  getSelectionLabel,
  isCustomListSelection,
  shuffleArray,
  type BlitzDuration,
  type BordersSubMode,
  type CapitalsSubMode,
  type FeedbackMessage,
  type FlagsSubMode,
  type GameMode,
  type PoolSelection,
  type QuizQuestionResult,
  type RoundLength,
} from './game/types';
import { GlobeCanvas, type GlobeCanvasHandle } from './globe/GlobeCanvas';
import type {
  CapitalPinData,
  CountryState,
  GlobeHoverEvent,
} from './globe/GlobeEngine';
import {
  compassDirection,
  geoDistanceKm,
  getWorldGeoDataset,
  type GlobeFeature,
} from './globe/geoData';
import { useBordersSession } from './hooks/useBordersSession';
import { useDailySession } from './hooks/useDailySession';
import { sfx } from './utils/sound';

const MAX_PINPOINT_ATTEMPTS = 3;

function isQuizMode(m: GameMode): m is QuizMode {
  return m === 'pinpoint' || m === 'identify' || m === 'capitals' || m === 'flags';
}

export default function App() {
  const globeRef = useRef<GlobeCanvasHandle | null>(null);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);
  const feedbackIdRef = useRef(1);

  const dataset = useMemo(() => getWorldGeoDataset(), []);

  // Persisted User Preferences (skip initial-mount redundant localStorage write)
  const [prefs, setPrefs] = useState<UserPreferences>(() => loadPreferences());
  const prefsMountedRef = useRef(false);
  useEffect(() => {
    if (!prefsMountedRef.current) {
      prefsMountedRef.current = true;
      return;
    }
    savePreferences(prefs);
  }, [prefs]);

  const updatePref = useCallback(
    <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
      setPrefs((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  // Periodic wall-clock tick so SRS due counts & review forecasts refresh while tab stays open
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  useEffect(() => {
    const refresh = () => setNowMs(Date.now());
    const id = window.setInterval(refresh, 60_000);
    const onVis = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // Global mode, custom lists & modals
  const [mode, setMode] = useState<GameMode>(() => {
    if (typeof window === 'undefined') return 'learn';
    const params = new URLSearchParams(window.location.search);
    return isDailyPathname(window.location.pathname) || params.has('daily') ? 'daily' : 'learn';
  });
  const [customLists, setCustomLists] = useState<CustomList[]>(() => loadCustomLists());
  const customListsRef = useRef(customLists);
  customListsRef.current = customLists;
  const [poolSelection, setPoolSelection] = useState<PoolSelection>('World');
  const [listsModalOpen, setListsModalOpen] = useState(false);
  const [listsModalDraft, setListsModalDraft] = useState<{
    name: string;
    countryIds: string[];
  } | null>(null);
  const [records, setRecords] = useState<PersonalRecordsStore>(() => loadPersonalRecords());
  const recordsRef = useRef(records);
  recordsRef.current = records;
  const [recordsModalOpen, setRecordsModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [lastQuizRecordBadges, setLastQuizRecordBadges] = useState<string[]>([]);
  const [lastBlitzRecordBadges, setLastBlitzRecordBadges] = useState<string[]>([]);
  const [isCustomDrillRound, setIsCustomDrillRound] = useState(false);
  const quizRecordedRef = useRef(false);
  const blitzRecordedRef = useRef(false);

  // Hover state: only re-render React when the hovered feature key changes;
  // position tooltip imperatively via transform so mousemove never triggers full-app re-renders.
  const [hoveredFeature, setHoveredFeature] = useState<GlobeFeature | null>(null);
  const prevHoveredKeyRef = useRef<string | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const hoverPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Shared feedback toast, setting toast, & lazy-loaded country fact card
  const [feedback, setFeedback] = useState<FeedbackMessage | null>(null);
  const [settingToast, setSettingToast] = useState<{ id: number; text: string } | null>(null);
  const settingToastTimerRef = useRef<number | null>(null);
  const settingToastIdRef = useRef(1);
  const [activeFact, setActiveFact] = useState<ActiveCountryFact | null>(null);
  const activeFactRef = useRef(activeFact);
  activeFactRef.current = activeFact;
  const factIdRef = useRef(1);

  // ==================== QUIZ STATE (Pinpoint / Identify / Capitals / Flags) ====================
  const [queue, setQueue] = useState<CountryMeta[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [results, setResults] = useState<QuizQuestionResult[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  const [hintLevel, setHintLevel] = useState(0);
  const [awaitingNext, setAwaitingNext] = useState(false);
  const [lastWasCorrect, setLastWasCorrect] = useState<boolean | null>(null);
  const [quizComplete, setQuizComplete] = useState(false);
  const [quizStartTime, setQuizStartTime] = useState<number>(() => Date.now());
  const [quizElapsed, setQuizElapsed] = useState(0);

  // ==================== BLITZ / NAME ALL STATE ====================
  const [blitzFoundIds, setBlitzFoundIds] = useState<Set<string>>(() => new Set());
  const blitzFoundIdsRef = useRef(blitzFoundIds);
  blitzFoundIdsRef.current = blitzFoundIds;
  const [blitzStarted, setBlitzStarted] = useState(false);
  const [blitzElapsed, setBlitzElapsed] = useState(0);
  const [blitzFinished, setBlitzFinished] = useState(false);

  // ==================== EXPLORE STATE ====================
  const [exploreEntity, setExploreEntity] = useState<ExploreEntity | null>(null);

  // ==================== MULTI-TRACK LEARN / ANKI FSRS-5 STATE ====================
  const [srsStores, setSrsStores] = useState<Record<LearnTrack, SrsStore>>(() => ({
    countries: loadSrsStore('countries'),
    capitals: loadSrsStore('capitals'),
    flags: loadSrsStore('flags'),
  }));
  const srsStoresRef = useRef(srsStores);
  srsStoresRef.current = srsStores;

  const learnTrack = prefs.learnTrack;
  const learnTrackRef = useRef<LearnTrack>(learnTrack);
  learnTrackRef.current = learnTrack;
  const activeSrsStore = srsStores[learnTrack];

  const [studyActivity, setStudyActivity] = useState<StudyActivityStore>(() => loadStudyActivity());
  const studyStreak = useMemo(
    () => getStudyStreakSummary(studyActivity, nowMs),
    [studyActivity, nowMs],
  );

  const [learnPhase, setLearnPhase] = useState<LearnPhase>('hub');
  const [learnSessionKind, setLearnSessionKind] = useState<LearnSessionKind>('anki');
  const learnSessionKindRef = useRef<LearnSessionKind>(learnSessionKind);
  learnSessionKindRef.current = learnSessionKind;
  const [learnSessionTitle, setLearnSessionTitle] = useState('');
  const [learnActiveCluster, setLearnActiveCluster] = useState<SubregionCluster | null>(null);
  const learnScopePoolRef = useRef<CountryMeta[]>([]);

  // Brand-new country Geo Preview state
  const [learnPreviewCountries, setLearnPreviewCountries] = useState<CountryMeta[]>([]);
  const [learnPreviewIndex, setLearnPreviewIndex] = useState(0);
  const stagedNewCardIdsRef = useRef<string[]>([]);

  // Active Anki / Cram Study Card state
  const [learnActiveItem, setLearnActiveItem] = useState<StudyQueueItem | null>(null);
  const learnActiveItemRef = useRef<StudyQueueItem | null>(null);
  learnActiveItemRef.current = learnActiveItem;
  const [learnCramQueue, setLearnCramQueue] = useState<StudyQueueItem[]>([]);
  const learnCramQueueRef = useRef<StudyQueueItem[]>([]);
  learnCramQueueRef.current = learnCramQueue;
  const [learnCramTotal, setLearnCramTotal] = useState(0);

  const [learnAttemptsUsed, setLearnAttemptsUsed] = useState(0);
  const [learnHintLevel, setLearnHintLevel] = useState(0);
  const [learnAwaitingRating, setLearnAwaitingRating] = useState(false);
  const [learnLastWasCorrect, setLearnLastWasCorrect] = useState<boolean | null>(null);
  const [learnSuggestedRating, setLearnSuggestedRating] = useState<FsrsRating>(3);
  const [learnRatingPreviews, setLearnRatingPreviews] = useState<FsrsRatingPreview[]>([]);
  const [learnLastResponseMs, setLearnLastResponseMs] = useState<number | null>(null);
  const [learnSummaryMap, setLearnSummaryMap] = useState<Record<string, LearnSessionSummaryItem>>(
    {},
  );
  const [learnSessionColors, setLearnSessionColors] = useState<Record<string, CountryState>>({});

  const learnCardShownAtRef = useRef<number>(Date.now());
  const learnLastCardIdRef = useRef<string | null>(null);
  const learnReviewsSinceNewRef = useRef<number>(0);
  const [learnUndoSnapshot, setLearnUndoSnapshot] = useState<{
    track: LearnTrack;
    store: SrsStore;
    item: StudyQueueItem;
    prevSummaryMap: Record<string, LearnSessionSummaryItem>;
    prevLastCardId: string | null;
    prevReviewsSinceNew: number;
  } | null>(null);

  // Persist custom lists whenever they change (skip initial-mount redundant write)
  const listsMountedRef = useRef(false);
  useEffect(() => {
    if (!listsMountedRef.current) {
      listsMountedRef.current = true;
      return;
    }
    saveCustomLists(customLists);
  }, [customLists]);

  // Clean up all module-level timer refs on unmount
  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
      if (settingToastTimerRef.current !== null) {
        window.clearTimeout(settingToastTimerRef.current);
      }
    };
  }, []);

  // Track mobile virtual keyboard height & visual viewport scroll so HUD and 3D globe stay framed
  useEffect(() => {
    const vv = window.visualViewport;
    let lastWidth = Math.round(window.innerWidth);
    let baselineHeight = Math.round(window.innerHeight);
    let focusCheckTimer: number | null = null;

    const updateViewportInsets = () => {
      const curWidth = Math.round(window.innerWidth);
      const curInnerHeight = Math.round(window.innerHeight);
      if (Math.abs(curWidth - lastWidth) > 40) {
        // Orientation or window width changed — reset baseline height for new orientation
        lastWidth = curWidth;
        baselineHeight = curInnerHeight;
      } else if (curInnerHeight > baselineHeight) {
        baselineHeight = curInnerHeight;
      }

      const vvHeight = vv ? vv.height : curInnerHeight;
      const vvOffsetTop = vv ? Math.max(0, Math.round(vv.offsetTop)) : 0;
      const kbBottom = Math.max(0, Math.round(curInnerHeight - vvHeight - vvOffsetTop));
      const heightShrink = Math.max(0, Math.round(baselineHeight - vvHeight));

      const activeEl = document.activeElement;
      const isTextFocused =
        activeEl instanceof HTMLInputElement || activeEl instanceof HTMLTextAreaElement;
      const kbOpen = kbBottom > 100 || (isTextFocused && heightShrink > 100);

      document.documentElement.style.setProperty('--kb-offset', `${kbBottom}px`);
      document.documentElement.style.setProperty('--vv-offset-top', `${vvOffsetTop}px`);
      document.documentElement.dataset.kbOpen = kbOpen ? 'true' : 'false';
      globeRef.current?.setViewportInsets({ kbOpen, kbBottom, vvOffsetTop });
    };

    const scheduleUpdate = () => {
      if (focusCheckTimer !== null) window.clearTimeout(focusCheckTimer);
      focusCheckTimer = window.setTimeout(() => {
        focusCheckTimer = null;
        updateViewportInsets();
      }, 60);
    };

    updateViewportInsets();
    vv?.addEventListener('resize', updateViewportInsets);
    vv?.addEventListener('scroll', updateViewportInsets);
    window.addEventListener('resize', updateViewportInsets);
    document.addEventListener('focusin', scheduleUpdate);
    document.addEventListener('focusout', scheduleUpdate);

    return () => {
      if (focusCheckTimer !== null) window.clearTimeout(focusCheckTimer);
      vv?.removeEventListener('resize', updateViewportInsets);
      vv?.removeEventListener('scroll', updateViewportInsets);
      window.removeEventListener('resize', updateViewportInsets);
      document.removeEventListener('focusin', scheduleUpdate);
      document.removeEventListener('focusout', scheduleUpdate);
      document.documentElement.style.removeProperty('--kb-offset');
      document.documentElement.style.removeProperty('--vv-offset-top');
      delete document.documentElement.dataset.kbOpen;
    };
  }, []);

  const pool = useMemo(
    () => getPoolForSelection(poolSelection, customLists),
    [poolSelection, customLists],
  );
  const poolIdSet = useMemo(() => new Set(pool.map((c) => c.id)), [pool]);
  const selectionLabel = useMemo(
    () => getSelectionLabel(poolSelection, customLists),
    [poolSelection, customLists],
  );
  const currentTarget = queue[qIndex] ?? null;

  const getCameraForSelection = useCallback(
    (sel: PoolSelection, lists: CustomList[]) => {
      if (!isCustomListSelection(sel)) {
        return REGION_CAMERA_PRESETS[sel];
      }
      const selectedPool = getPoolForSelection(sel, lists);
      return computeCameraForCountries(selectedPool, dataset);
    },
    [dataset],
  );

  const clearTimers = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  }, []);

  const showToast = useCallback(
    (tone: FeedbackMessage['tone'], title: string, subtitle?: string, ms = 2600) => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
      const id = ++feedbackIdRef.current;
      setFeedback({ id, tone, title, subtitle });
      feedbackTimerRef.current = window.setTimeout(() => {
        setFeedback((cur) => (cur?.id === id ? null : cur));
      }, ms);
    },
    [],
  );

  const showSettingToast = useCallback((text: string, ms = 1900) => {
    if (settingToastTimerRef.current !== null) {
      window.clearTimeout(settingToastTimerRef.current);
    }
    const id = ++settingToastIdRef.current;
    setSettingToast({ id, text });
    settingToastTimerRef.current = window.setTimeout(() => {
      setSettingToast((cur) => (cur?.id === id ? null : cur));
    }, ms);
  }, []);

  const showCountryFact = useCallback((country: CountryMeta) => {
    const reqId = ++factIdRef.current;
    void pickRandomCountryFactAsync(country.iso2).then((fact) => {
      if (!fact || factIdRef.current !== reqId) return;
      setActiveFact({ id: reqId, country, fact });
    });
  }, []);

  const cycleActiveFact = useCallback(() => {
    const prev = activeFactRef.current;
    if (!prev) return;
    const targetCountry = prev.country;
    const avoidText = prev.fact.text;
    const reqId = ++factIdRef.current;
    void pickRandomCountryFactAsync(targetCountry.iso2, avoidText).then((nextFact) => {
      if (!nextFact || factIdRef.current !== reqId) return;
      setActiveFact({ id: reqId, country: targetCountry, fact: nextFact });
    });
  }, []);

  // Modular Borders & Daily sessions
  const borders = useBordersSession({
    dataset,
    globeRef,
    showToast,
    showCountryFact,
  });

  const daily = useDailySession({
    dataset,
    globeRef,
    showToast,
    showCountryFact,
    nowMs,
  });

  // Handle /daily route, legacy ?daily=... links, or shared practice list (?list=...) on initial mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const dailyParam = params.get('daily');
    if (isDailyPathname(window.location.pathname) || dailyParam !== null) {
      const targetDateKey = dailyParam !== null ? parseDailyDateParam(dailyParam) : null;
      setMode('daily');
      daily.startDailySession(targetDateKey ?? undefined);
      params.delete('daily');
      const dailyPath = getDailyPathname(window.location.pathname);
      const cleanUrl = `${dailyPath}${params.toString() ? `?${params.toString()}` : ''}${window.location.hash}`;
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (currentUrl !== cleanUrl) {
        window.history.replaceState({ mode: 'daily' }, '', cleanUrl);
      }
      return;
    }

    const sharedParam = params.get('list');
    if (sharedParam) {
      const decoded = decodeSharedListParam(sharedParam);
      let flyTimer: number | null = null;
      if (decoded) {
        const currentLists = customListsRef.current;
        const existing = currentLists.find(
          (l) =>
            l.name === decoded.name &&
            l.countryIds.length === decoded.countryIds.length &&
            l.countryIds.every((id, i) => id === decoded.countryIds[i]),
        );
        const listToUse = existing ?? decoded;
        const nextLists = existing ? currentLists : [decoded, ...currentLists];
        if (!existing) {
          setCustomLists(nextLists);
        }
        setPoolSelection(`list:${listToUse.id}`);
        const cam = computeCameraForCountries(
          getPoolForSelection(`list:${listToUse.id}`, nextLists),
          dataset,
        );
        flyTimer = window.setTimeout(
          () => globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 780),
          80,
        );
        showSettingToast(`Imported shared list "${decoded.name}" (${decoded.countryIds.length})`, 3200);
      }
      params.delete('list');
      const cleanUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', cleanUrl);
      return () => {
        if (flyTimer !== null) window.clearTimeout(flyTimer);
      };
    }

    const preset = REGION_CAMERA_PRESETS.World;
    const flyTimer = window.setTimeout(
      () => globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 750),
      60,
    );
    return () => window.clearTimeout(flyTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Initialize / restart a quiz round
  const startQuizRound = useCallback(
    (
      nextMode: QuizMode,
      nextSel: PoolSelection,
      nextRoundLen: RoundLength,
      nextCapSub: CapitalsSubMode,
      nextFlagSub: FlagsSubMode = prefs.flagsSubMode,
      listsOverride: CustomList[] = customLists,
      customPool?: CountryMeta[],
    ) => {
      clearTimers();
      const basePool = customPool ?? getPoolForSelection(nextSel, listsOverride);
      const shuffled = shuffleArray(basePool);
      const count =
        nextRoundLen === 'all' ? shuffled.length : Math.min(nextRoundLen, shuffled.length);
      const nextQueue = shuffled.slice(0, count);

      setQueue(nextQueue);
      setQIndex(0);
      setResults([]);
      setScore(0);
      setStreak(0);
      setBestStreak(0);
      setAttemptsUsed(0);
      setHintLevel(0);
      setAwaitingNext(false);
      setLastWasCorrect(null);
      setQuizComplete(false);
      setQuizStartTime(Date.now());
      setQuizElapsed(0);
      setFeedback(null);
      setActiveFact(null);
      setLastQuizRecordBadges([]);
      setIsCustomDrillRound(Boolean(customPool));
      quizRecordedRef.current = false;

      if (nextQueue.length > 0) {
        const shouldFocusTarget =
          nextMode === 'identify' ||
          (nextMode === 'capitals' && nextCapSub === 'name-capital');
        if (shouldFocusTarget) {
          setTimeout(() => globeRef.current?.flyToCountry(nextQueue[0].id, 800), 60);
        } else {
          const preset = customPool
            ? computeCameraForCountries(customPool, dataset)
            : getCameraForSelection(nextSel, listsOverride);
          setTimeout(() => globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 750), 60);
        }
      }
      void nextFlagSub;
    },
    [clearTimers, customLists, dataset, getCameraForSelection, prefs.flagsSubMode],
  );

  // Initialize / restart Blitz mode
  const resetBlitz = useCallback(
    (
      nextSel: PoolSelection = poolSelection,
      nextDuration: BlitzDuration = prefs.blitzDuration,
      listsOverride: CustomList[] = customLists,
    ) => {
      if (nextDuration !== prefs.blitzDuration) updatePref('blitzDuration', nextDuration);
      setBlitzFoundIds(new Set());
      setBlitzStarted(false);
      setBlitzElapsed(0);
      setBlitzFinished(false);
      setFeedback(null);
      setActiveFact(null);
      setLastBlitzRecordBadges([]);
      blitzRecordedRef.current = false;
      const preset = getCameraForSelection(nextSel, listsOverride);
      setTimeout(() => globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 750), 50);
    },
    [poolSelection, prefs.blitzDuration, customLists, getCameraForSelection, updatePref],
  );

  // Blitz timer interval (pure state update; completion handled in effect below)
  useEffect(() => {
    if (mode !== 'blitz' || !blitzStarted || blitzFinished) return;
    const id = window.setInterval(() => {
      setBlitzElapsed((prev) =>
        prefs.blitzDuration > 0 ? Math.min(prefs.blitzDuration, prev + 1) : prev + 1,
      );
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, blitzStarted, blitzFinished, prefs.blitzDuration]);

  useEffect(() => {
    if (
      mode === 'blitz' &&
      blitzStarted &&
      !blitzFinished &&
      prefs.blitzDuration > 0 &&
      blitzElapsed >= prefs.blitzDuration
    ) {
      setBlitzFinished(true);
      sfx.playComplete();
    }
  }, [mode, blitzStarted, blitzFinished, prefs.blitzDuration, blitzElapsed]);

  // Sync sound setting
  useEffect(() => {
    sfx.enabled = prefs.soundEnabled;
  }, [prefs.soundEnabled]);

  // Sync UI theme fonts, color-scheme, and browser chrome theme-color
  useEffect(() => {
    const meta = UI_THEME_BY_ID[prefs.theme];
    if (!meta) return;
    ensureThemeFontsLoaded(prefs.theme);
    document.documentElement.style.colorScheme = meta.mode;
    document.documentElement.style.background = meta.metaColor;
    const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.content = meta.metaColor;
    }
  }, [prefs.theme]);

  // Persist Quiz Personal Record when a standard/list round completes
  useEffect(() => {
    if (!quizComplete || quizRecordedRef.current) return;
    if (!isQuizMode(mode)) return;
    if (results.length === 0 || isCustomDrillRound) return;

    quizRecordedRef.current = true;
    const correctCount = results.filter((r) => r.correct).length;
    const firstTryCount = results.filter((r) => r.correct && r.attempts === 1).length;

    const outcome = recordQuizCompletion(recordsRef.current, {
      mode,
      capitalsSubMode: mode === 'capitals' ? prefs.capitalsSubMode : undefined,
      flagsSubMode: mode === 'flags' ? prefs.flagsSubMode : undefined,
      selection: poolSelection,
      selectionLabel,
      roundLength: prefs.roundLength,
      score,
      correctCount,
      firstTryCount,
      totalCount: results.length,
      bestStreak,
      elapsedSeconds: quizElapsed,
    });
    recordsRef.current = outcome.store;
    setRecords(outcome.store);
    setLastQuizRecordBadges(outcome.badges);
  }, [
    quizComplete,
    mode,
    results,
    isCustomDrillRound,
    prefs.capitalsSubMode,
    prefs.flagsSubMode,
    poolSelection,
    selectionLabel,
    prefs.roundLength,
    score,
    bestStreak,
    quizElapsed,
  ]);

  // Persist Blitz / Name All Personal Record when a session ends
  useEffect(() => {
    if (!blitzFinished || blitzRecordedRef.current || mode !== 'blitz') return;
    if (blitzFoundIds.size === 0 || pool.length === 0) return;

    blitzRecordedRef.current = true;
    const outcome = recordBlitzCompletion(recordsRef.current, {
      selection: poolSelection,
      selectionLabel,
      duration: prefs.blitzDuration,
      foundCount: blitzFoundIds.size,
      totalCount: pool.length,
      elapsedSeconds: blitzElapsed,
    });
    recordsRef.current = outcome.store;
    setRecords(outcome.store);
    setLastBlitzRecordBadges(outcome.badges);
  }, [
    blitzFinished,
    mode,
    blitzFoundIds,
    pool.length,
    poolSelection,
    selectionLabel,
    prefs.blitzDuration,
    blitzElapsed,
  ]);

  // Helper to safely sync a Quiz result to FSRS-5 ONLY if that direction card is due or new (no cramming inflation)
  const syncDueQuizToFsrs = useCallback(
    (
      track: LearnTrack,
      countryId: string,
      direction: CardDirection,
      correct: boolean,
      attempts: number,
      usedHint: boolean,
    ) => {
      const now = Date.now();
      const prevStore = srsStoresRef.current[track];
      const existing = prevStore.cards[makeCardId(countryId, direction)];
      // Anti-inflation guard: skip cards already scheduled for the future or suspended
      if (existing?.suspended) return;
      if (existing && existing.state !== 'new' && !isCardDue(existing, now)) return;

      const rating = suggestFsrsRating(correct, attempts, usedHint);
      const { store } = applyFsrsReview(prevStore, countryId, direction, rating, {
        now,
        track,
        burySibling: prefs.learnBurySiblings,
      });
      srsStoresRef.current = { ...srsStoresRef.current, [track]: store };
      setSrsStores(srsStoresRef.current);
      setStudyActivity((prev) => recordStudyReview(prev, 1, now));
      setNowMs(now);
    },
    [prefs.learnBurySiblings],
  );

  // Handle Mode switch (and sync /daily route in browser history)
  const applyModeChange = useCallback(
    (nextMode: GameMode, syncHistory: boolean) => {
      if (nextMode === mode) return;
      clearTimers();
      daily.clearDailyTimer();
      setMode(nextMode);
      setFeedback(null);
      setActiveFact(null);

      if (syncHistory && typeof window !== 'undefined') {
        const onDailyPath = isDailyPathname(window.location.pathname);
        if (nextMode === 'daily' && !onDailyPath) {
          window.history.pushState({ mode: 'daily' }, '', getDailyPathname(window.location.pathname));
        } else if (nextMode !== 'daily' && onDailyPath) {
          window.history.pushState({ mode: nextMode }, '', getHomePathname(window.location.pathname));
        }
      }

      if (isQuizMode(nextMode)) {
        startQuizRound(
          nextMode,
          poolSelection,
          prefs.roundLength,
          prefs.capitalsSubMode,
          prefs.flagsSubMode,
        );
      } else if (nextMode === 'blitz') {
        resetBlitz(poolSelection, prefs.blitzDuration);
      } else if (nextMode === 'borders') {
        borders.startBordersRound(prefs.bordersSubMode, pool);
      } else if (nextMode === 'daily') {
        daily.startDailySession();
      } else if (nextMode === 'learn') {
        setLearnPhase('hub');
        setLearnActiveCluster(null);
        setLearnActiveItem(null);
        const preset = getCameraForSelection(poolSelection, customLists);
        globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 700);
      } else if (nextMode === 'explore') {
        const preset = getCameraForSelection(poolSelection, customLists);
        globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 700);
      }
    },
    [
      mode,
      poolSelection,
      prefs.roundLength,
      prefs.capitalsSubMode,
      prefs.flagsSubMode,
      prefs.blitzDuration,
      prefs.bordersSubMode,
      pool,
      customLists,
      clearTimers,
      startQuizRound,
      resetBlitz,
      borders,
      daily,
      getCameraForSelection,
    ],
  );

  const handleModeChange = useCallback(
    (nextMode: GameMode) => {
      applyModeChange(nextMode, true);
    },
    [applyModeChange],
  );

  const applyModeChangeRef = useRef(applyModeChange);
  applyModeChangeRef.current = applyModeChange;
  const modeRef = useRef(mode);
  modeRef.current = mode;

  // Keep mode in sync when navigating browser Back/Forward across /daily
  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      if (isDailyPathname(window.location.pathname)) {
        applyModeChangeRef.current('daily', false);
      } else if (modeRef.current === 'daily') {
        const stateMode = (e.state as { mode?: GameMode } | null)?.mode;
        const targetMode: GameMode =
          stateMode && stateMode !== 'daily' ? stateMode : 'learn';
        applyModeChangeRef.current(targetMode, false);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Handle Region / Custom List selection switch
  const handleSelectionChange = useCallback(
    (nextSel: PoolSelection, listsOverride: CustomList[] = customLists) => {
      setPoolSelection(nextSel);
      const nextPool = getPoolForSelection(nextSel, listsOverride);
      const effectiveLen: RoundLength =
        isCustomListSelection(nextSel) && nextPool.length <= 30 ? 'all' : prefs.roundLength;
      if (effectiveLen !== prefs.roundLength && isCustomListSelection(nextSel)) {
        updatePref('roundLength', effectiveLen);
      }

      if (isQuizMode(mode)) {
        startQuizRound(
          mode,
          nextSel,
          effectiveLen,
          prefs.capitalsSubMode,
          prefs.flagsSubMode,
          listsOverride,
        );
      } else if (mode === 'blitz') {
        resetBlitz(nextSel, prefs.blitzDuration, listsOverride);
      } else if (mode === 'borders') {
        borders.startBordersRound(prefs.bordersSubMode, nextPool);
      } else if (mode === 'learn') {
        clearTimers();
        setLearnPhase('hub');
        setLearnActiveCluster(null);
        setLearnActiveItem(null);
        const preset = getCameraForSelection(nextSel, listsOverride);
        globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 750);
      } else {
        const preset = getCameraForSelection(nextSel, listsOverride);
        globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 750);
      }
    },
    [
      mode,
      prefs.roundLength,
      prefs.capitalsSubMode,
      prefs.flagsSubMode,
      prefs.blitzDuration,
      prefs.bordersSubMode,
      customLists,
      clearTimers,
      startQuizRound,
      resetBlitz,
      borders,
      getCameraForSelection,
      updatePref,
    ],
  );

  const handleCapitalsSubModeChange = useCallback(
    (sub: CapitalsSubMode) => {
      updatePref('capitalsSubMode', sub);
      startQuizRound('capitals', poolSelection, prefs.roundLength, sub, prefs.flagsSubMode);
    },
    [poolSelection, prefs.roundLength, prefs.flagsSubMode, startQuizRound, updatePref],
  );

  const handleFlagsSubModeChange = useCallback(
    (sub: FlagsSubMode) => {
      updatePref('flagsSubMode', sub);
      startQuizRound('flags', poolSelection, prefs.roundLength, prefs.capitalsSubMode, sub);
    },
    [poolSelection, prefs.roundLength, prefs.capitalsSubMode, startQuizRound, updatePref],
  );

  const handleBordersSubModeChange = useCallback(
    (sub: BordersSubMode) => {
      updatePref('bordersSubMode', sub);
      borders.startBordersRound(sub, pool);
    },
    [borders, pool, updatePref],
  );

  const handleRoundLengthChange = useCallback(
    (len: RoundLength) => {
      updatePref('roundLength', len);
      if (isQuizMode(mode)) {
        startQuizRound(mode, poolSelection, len, prefs.capitalsSubMode, prefs.flagsSubMode);
      }
    },
    [mode, poolSelection, prefs.capitalsSubMode, prefs.flagsSubMode, startQuizRound, updatePref],
  );

  // ==================== CUSTOM LISTS ACTIONS ====================
  const openSaveAsListModal = useCallback((suggestedName: string, countryIds: string[]) => {
    setListsModalDraft({ name: suggestedName, countryIds });
    setListsModalOpen(true);
  }, []);

  const handleSaveCustomList = useCallback(
    (saved: CustomList) => {
      setCustomLists((prev) => {
        const exists = prev.some((l) => l.id === saved.id);
        return exists ? prev.map((l) => (l.id === saved.id ? saved : l)) : [saved, ...prev];
      });
      showToast('correct', `Saved "${saved.name}"`, `${saved.countryIds.length} countries`, 2200);
    },
    [showToast],
  );

  const handleDeleteCustomList = useCallback(
    (listId: string) => {
      const nextLists = customLists.filter((l) => l.id !== listId);
      setCustomLists(nextLists);
      if (getCustomListId(poolSelection) === listId) {
        handleSelectionChange('World', nextLists);
      }
    },
    [customLists, poolSelection, handleSelectionChange],
  );

  const handlePracticeCustomList = useCallback(
    (
      listId: string,
      targetMode?: Extract<GameMode, 'learn' | 'pinpoint' | 'identify' | 'capitals' | 'flags' | 'blitz'>,
      savedList?: CustomList,
    ) => {
      const nextSel: PoolSelection = `list:${listId}`;
      const nextMode =
        targetMode ?? (mode === 'explore' || mode === 'borders' || mode === 'daily' ? 'pinpoint' : mode);
      const nextLists = savedList
        ? customLists.some((l) => l.id === savedList.id)
          ? customLists.map((l) => (l.id === savedList.id ? savedList : l))
          : [savedList, ...customLists]
        : customLists;
      const list = nextLists.find((l) => l.id === listId);
      const nextLen: RoundLength =
        list && list.countryIds.length <= 30 ? 'all' : prefs.roundLength;

      setPoolSelection(nextSel);
      setMode(nextMode);
      if (nextLen !== prefs.roundLength) updatePref('roundLength', nextLen);

      if (nextMode === 'blitz') {
        resetBlitz(nextSel, prefs.blitzDuration, nextLists);
      } else if (nextMode === 'learn') {
        clearTimers();
        setLearnPhase('hub');
        setLearnActiveCluster(null);
        setLearnActiveItem(null);
        const preset = getCameraForSelection(nextSel, nextLists);
        globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 750);
      } else if (isQuizMode(nextMode)) {
        startQuizRound(
          nextMode,
          nextSel,
          nextLen,
          prefs.capitalsSubMode,
          prefs.flagsSubMode,
          nextLists,
        );
      }
    },
    [
      mode,
      customLists,
      prefs.roundLength,
      prefs.blitzDuration,
      prefs.capitalsSubMode,
      prefs.flagsSubMode,
      clearTimers,
      getCameraForSelection,
      resetBlitz,
      startQuizRound,
      updatePref,
    ],
  );

  const handleToggleCountryInList = useCallback(
    (listId: string, countryId: string) => {
      const cName = COUNTRY_BY_ID[countryId]?.name ?? 'Country';
      const targetList = customListsRef.current.find((l) => l.id === listId);
      if (!targetList) return;
      const exists = targetList.countryIds.includes(countryId);

      setCustomLists((prev) =>
        prev.map((l) => {
          if (l.id !== listId) return l;
          const nextIds = l.countryIds.includes(countryId)
            ? l.countryIds.filter((id) => id !== countryId)
            : [...l.countryIds, countryId];
          return { ...l, countryIds: nextIds, updatedAt: Date.now() };
        }),
      );

      showToast(
        'info',
        exists
          ? `Removed ${cName} from "${targetList.name}"`
          : `Added ${cName} to "${targetList.name}"`,
        undefined,
        1600,
      );
    },
    [showToast],
  );

  // Build contextual session snapshots for ListsModal ("Capture from current mode" + SRS Trouble Spots)
  const sessionSnapshots = useMemo<SessionSnapshot[]>(() => {
    const snaps: SessionSnapshot[] = [];

    const trouble = getTroubleSpotCountries(COUNTRIES, activeSrsStore, prefs.learnRecallStyle, 20);
    if (trouble.length > 0) {
      snaps.push({
        label: `SRS Trouble Spots (${learnTrack})`,
        countryIds: trouble.map((c) => c.id),
        suggestedName: `Trouble Spots (${trouble.length})`,
      });
    }

    if (isQuizMode(mode)) {
      const missedIds = results.filter((r) => !r.correct).map((r) => r.country.id);
      const notFirstTryIds = results
        .filter((r) => !r.correct || r.attempts > 1)
        .map((r) => r.country.id);
      const solvedIds = results.filter((r) => r.correct).map((r) => r.country.id);
      const roundIds = queue.map((c) => c.id);

      if (missedIds.length > 0) {
        snaps.push({
          label: 'Missed this round',
          countryIds: missedIds,
          suggestedName: `Missed (${selectionLabel})`,
        });
      }
      if (notFirstTryIds.length > missedIds.length) {
        snaps.push({
          label: 'Missed 1st try this round',
          countryIds: notFirstTryIds,
          suggestedName: `Missed 1st Try (${selectionLabel})`,
        });
      }
      if (roundIds.length > 0) {
        snaps.push({
          label: 'Current round countries',
          countryIds: roundIds,
          suggestedName: `${selectionLabel} Round (${roundIds.length})`,
        });
      }
      if (solvedIds.length > 0 && solvedIds.length < roundIds.length) {
        snaps.push({
          label: 'Solved so far',
          countryIds: solvedIds,
          suggestedName: `Solved (${solvedIds.length})`,
        });
      }
    } else if (mode === 'blitz') {
      const remainingIds = pool.filter((c) => !blitzFoundIds.has(c.id)).map((c) => c.id);
      const foundList = [...blitzFoundIds];
      if (remainingIds.length > 0 && remainingIds.length < pool.length) {
        snaps.push({
          label: blitzFinished ? 'Missed in Name All' : 'Remaining unfound countries',
          countryIds: remainingIds,
          suggestedName: `Missed in ${selectionLabel} (${remainingIds.length})`,
        });
      }
      if (foundList.length > 0) {
        snaps.push({
          label: 'Countries named so far',
          countryIds: foundList,
          suggestedName: `Named (${foundList.length})`,
        });
      }
    } else if (mode === 'explore' && exploreEntity && !exploreEntity.isTerritory) {
      snaps.push({
        label: `Start with ${exploreEntity.name}`,
        countryIds: [exploreEntity.featureKey],
        suggestedName: `${exploreEntity.subregion} Study`,
      });
    }

    return snaps;
  }, [
    activeSrsStore,
    learnTrack,
    prefs.learnRecallStyle,
    mode,
    results,
    queue,
    selectionLabel,
    pool,
    blitzFoundIds,
    blitzFinished,
    exploreEntity,
  ]);

  // Advance to the next quiz question or finish round
  const advanceQuiz = useCallback(() => {
    clearTimers();
    const nextIdx = qIndex + 1;
    if (nextIdx >= queue.length) {
      setQuizComplete(true);
      setAwaitingNext(false);
      setQuizElapsed(Math.round((Date.now() - quizStartTime) / 1000));
      sfx.playComplete();
      const preset = getCameraForSelection(poolSelection, customLists);
      globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 850);
      return;
    }

    setQIndex(nextIdx);
    setAttemptsUsed(0);
    setHintLevel(0);
    setAwaitingNext(false);
    setLastWasCorrect(null);

    const nextTarget = queue[nextIdx];
    const shouldFocusTarget =
      mode === 'identify' ||
      (mode === 'capitals' && prefs.capitalsSubMode === 'name-capital');
    if (shouldFocusTarget && nextTarget) {
      globeRef.current?.flyToCountry(nextTarget.id, 780);
    }
  }, [
    clearTimers,
    qIndex,
    queue,
    quizStartTime,
    poolSelection,
    customLists,
    mode,
    prefs.capitalsSubMode,
    getCameraForSelection,
  ]);

  // Record a quiz outcome (solved or missed) + optional SRS cross-sync
  const resolveQuestion = useCallback(
    (correct: boolean, attempts: number, usedHint: boolean, autoAdvance: boolean) => {
      if (!currentTarget) return;
      const result: QuizQuestionResult = {
        country: currentTarget,
        correct,
        attempts,
        usedHint,
      };
      setResults((prev) => [...prev, result]);
      setAwaitingNext(true);
      setLastWasCorrect(correct);
      showCountryFact(currentTarget);

      if (prefs.syncQuizToSrs && isQuizMode(mode)) {
        const track: LearnTrack =
          mode === 'capitals' ? 'capitals' : mode === 'flags' ? 'flags' : 'countries';
        const direction: CardDirection =
          mode === 'identify' ||
          (mode === 'capitals' && prefs.capitalsSubMode === 'name-capital') ||
          (mode === 'flags' && prefs.flagsSubMode === 'name-country')
            ? 'identify'
            : 'pinpoint';
        syncDueQuizToFsrs(track, currentTarget.id, direction, correct, attempts, usedHint);
      }

      if (correct) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        setBestStreak((b) => Math.max(b, nextStreak));
        const basePts =
          attempts === 1 && !usedHint ? 100 : attempts === 1 ? 75 : attempts === 2 ? 60 : 40;
        const streakBonus = Math.min(50, (nextStreak - 1) * 10);
        setScore((s) => s + basePts + streakBonus);
        sfx.playCorrect(nextStreak);

        if (mode === 'flags' && prefs.flagsSubMode === 'name-country') {
          globeRef.current?.flyToCountry(currentTarget.id, 700);
        }

        if (autoAdvance) {
          clearTimers();
          autoAdvanceTimerRef.current = window.setTimeout(() => {
            advanceQuiz();
          }, 1050);
        }
      } else {
        setStreak(0);
        sfx.playWrong();
        globeRef.current?.flyToCountry(currentTarget.id, 820);
      }
    },
    [
      currentTarget,
      streak,
      mode,
      prefs.syncQuizToSrs,
      prefs.capitalsSubMode,
      prefs.flagsSubMode,
      syncDueQuizToFsrs,
      clearTimers,
      advanceQuiz,
      showCountryFact,
    ],
  );

  // ==================== ANKI FSRS-5 LEARN HANDLERS ====================
  const frameGlobeForStudyCard = useCallback(
    (item: StudyQueueItem, scopePool: CountryMeta[], prevWasZoomedIn = false) => {
      const track = learnTrackRef.current;
      if (item.direction === 'identify' && track !== 'flags') {
        globeRef.current?.flyToCountry(item.country.id, 740);
      } else if (prevWasZoomedIn || scopePool.length < COUNTRIES.length) {
        const cam =
          scopePool.length > 0 && scopePool.length < COUNTRIES.length
            ? computeCameraForCountries(scopePool, dataset)
            : getCameraForSelection(poolSelection, customLists);
        globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 740);
      }
    },
    [dataset, poolSelection, customLists, getCameraForSelection],
  );

  const presentStudyItem = useCallback(
    (item: StudyQueueItem, scopePool: CountryMeta[], prevWasZoomedIn = false) => {
      setLearnActiveItem(item);
      setLearnAttemptsUsed(0);
      setLearnHintLevel(0);
      setLearnAwaitingRating(false);
      setLearnLastWasCorrect(null);
      setLearnLastResponseMs(null);
      setLearnRatingPreviews([]);
      setLearnSessionColors({});
      learnCardShownAtRef.current = Date.now();
      setLearnPhase('study');
      frameGlobeForStudyCard(item, scopePool, prevWasZoomedIn);
    },
    [frameGlobeForStudyCard],
  );

  const finishLearnSession = useCallback(
    (hasSummary: boolean) => {
      clearTimers();
      setLearnActiveItem(null);
      setLearnAwaitingRating(false);
      setLearnLastWasCorrect(null);
      setFeedback(null);
      if (hasSummary) {
        setLearnPhase('complete');
        sfx.playComplete();
      } else {
        setLearnPhase('hub');
      }
      const focusPool = learnScopePoolRef.current.length > 0 ? learnScopePoolRef.current : pool;
      const cam =
        focusPool.length > 0 && focusPool.length < COUNTRIES.length
          ? computeCameraForCountries(focusPool, dataset)
          : getCameraForSelection(poolSelection, customLists);
      globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 800);
    },
    [clearTimers, pool, dataset, poolSelection, customLists, getCameraForSelection],
  );

  const loadNextAnkiStep = useCallback(
    (prevWasZoomedIn = false, skipPreview = false) => {
      clearTimers();
      const now = Date.now();
      setNowMs(now);
      const track = learnTrackRef.current;
      const store = srsStoresRef.current[track];
      const scopePool = learnScopePoolRef.current.length > 0 ? learnScopePoolRef.current : pool;

      // Remove already-introduced cards from staged list
      stagedNewCardIdsRef.current = stagedNewCardIdsRef.current.filter((cid) => {
        const c = store.cards[cid];
        return !c || c.state === 'new';
      });

      const nextPick = pickNextAnkiCard({
        pool: scopePool,
        store,
        dataset,
        recallStyle: prefs.learnRecallStyle,
        dailyNewLimit: prefs.learnDailyNewLimit,
        burySiblings: prefs.learnBurySiblings,
        lastCardId: learnLastCardIdRef.current,
        reviewsSinceLastNew: learnReviewsSinceNewRef.current,
        stagedNewCardIds: stagedNewCardIdsRef.current,
        now,
      });

      if (!nextPick) {
        finishLearnSession(true);
        return;
      }

      // When picking a brand-new country that has never been seen on any direction in this track,
      // batch-preview up to 3 geographically neighboring new countries first so recall is spaced!
      if (
        !skipPreview &&
        nextPick.queueKind === 'new' &&
        !stagedNewCardIdsRef.current.includes(nextPick.cardId) &&
        countryNeedsGeoPreview(store, nextPick.country.id)
      ) {
        const counts = getDeckQueueCounts(
          scopePool,
          store,
          prefs.learnRecallStyle,
          prefs.learnDailyNewLimit,
          prefs.learnBurySiblings,
          now,
        );
        const previewBatchSize = Math.min(3, Math.max(1, counts.newCount));
        const newCards = pickNextNewCards(
          scopePool,
          store,
          dataset,
          prefs.learnRecallStyle,
          previewBatchSize,
          prefs.learnBurySiblings,
          now,
        );

        const toPreviewCountries = newCards
          .filter((item) => countryNeedsGeoPreview(store, item.country.id))
          .map((item) => item.country);

        // Stage the new cards in reversed/shuffled order so the last country previewed isn't tested first!
        const stagedIds =
          newCards.length > 1 ? [...newCards.slice(0, -1).map((c) => c.cardId), newCards[newCards.length - 1].cardId] : newCards.map((c) => c.cardId);
        stagedNewCardIdsRef.current = stagedIds;

        if (toPreviewCountries.length > 0) {
          setLearnPreviewCountries(toPreviewCountries);
          setLearnPreviewIndex(0);
          setLearnActiveItem(null);
          setLearnPhase('preview');
          setTimeout(() => globeRef.current?.flyToCountry(toPreviewCountries[0].id, 780), 40);
          return;
        }
      }

      presentStudyItem(nextPick, scopePool, prevWasZoomedIn);
    },
    [
      clearTimers,
      pool,
      dataset,
      prefs.learnRecallStyle,
      prefs.learnDailyNewLimit,
      prefs.learnBurySiblings,
      finishLearnSession,
      presentStudyItem,
    ],
  );

  const startAnkiStudy = useCallback(
    (cluster?: SubregionCluster) => {
      clearTimers();
      const scopePool = cluster ? cluster.countries : pool;
      if (scopePool.length === 0) return;
      const track = learnTrackRef.current;
      const now = Date.now();
      const counts = getDeckQueueCounts(
        scopePool,
        srsStoresRef.current[track],
        prefs.learnRecallStyle,
        prefs.learnDailyNewLimit,
        prefs.learnBurySiblings,
        now,
      );
      if (counts.totalActionable === 0) {
        showToast('info', 'All caught up for today in this deck!', undefined, 2200);
        return;
      }

      learnScopePoolRef.current = scopePool;
      stagedNewCardIdsRef.current = [];
      learnLastCardIdRef.current = null;
      learnReviewsSinceNewRef.current = 0;
      setLearnActiveCluster(cluster ?? null);
      setLearnSessionKind('anki');
      learnSessionKindRef.current = 'anki';
      setLearnSessionTitle(cluster ? cluster.name : selectionLabel);
      setLearnSummaryMap({});
      setLearnUndoSnapshot(null);
      setFeedback(null);

      loadNextAnkiStep(true, false);
    },
    [
      clearTimers,
      pool,
      prefs.learnRecallStyle,
      prefs.learnDailyNewLimit,
      prefs.learnBurySiblings,
      selectionLabel,
      showToast,
      loadNextAnkiStep,
    ],
  );

  const handleAddExtraNewToday = useCallback(
    (count: number) => {
      const track = learnTrackRef.current;
      const now = Date.now();
      const nextStore = addExtraNewCardsToday(srsStoresRef.current[track], count, now, track);
      srsStoresRef.current = { ...srsStoresRef.current, [track]: nextStore };
      setSrsStores(srsStoresRef.current);
      setNowMs(now);
      showSettingToast(`Added +${count} extra new cards to today's budget`);
    },
    [showSettingToast],
  );

  const startCramSession = useCallback(
    (items: StudyQueueItem[], kind: 'cram' | 'trouble', title: string) => {
      clearTimers();
      if (items.length === 0) {
        showToast('info', 'No cards match that custom study filter yet', undefined, 2000);
        return;
      }
      const shuffled = shuffleArray(items);
      learnScopePoolRef.current = pool;
      stagedNewCardIdsRef.current = [];
      learnLastCardIdRef.current = null;
      setLearnActiveCluster(null);
      setLearnSessionKind(kind);
      learnSessionKindRef.current = kind;
      setLearnSessionTitle(title);
      setLearnCramQueue(shuffled);
      learnCramQueueRef.current = shuffled;
      setLearnCramTotal(shuffled.length);
      setLearnSummaryMap({});
      setLearnUndoSnapshot(null);
      setFeedback(null);

      presentStudyItem(shuffled[0], pool, true);
    },
    [clearTimers, pool, showToast, presentStudyItem],
  );

  const startLearnCramKnown = useCallback(
    (filterOverride?: DrillFilter) => {
      const activeFilter = filterOverride ?? prefs.learnDrillFilter;
      const track = learnTrackRef.current;
      const matched = getLearnedCardsByFilter(
        pool,
        srsStoresRef.current[track],
        prefs.learnRecallStyle,
        activeFilter,
        Date.now(),
      ).slice(0, 20);
      const items: StudyQueueItem[] = matched.map((m) => ({
        cardId: m.card.id,
        country: m.country,
        direction: m.direction,
        card: m.card,
        queueKind: m.card.state === 'review' ? 'review' : 'learning',
      }));
      const filterLabel =
        activeFilter === 'all-learned'
          ? 'All Learned'
          : activeFilter === 'familiar'
            ? 'Young'
            : activeFilter === 'mastered'
              ? 'Mature'
              : 'Learning';
      startCramSession(items, 'cram', `${selectionLabel} · ${filterLabel}`);
    },
    [pool, prefs.learnDrillFilter, prefs.learnRecallStyle, selectionLabel, startCramSession],
  );

  const startLearnTroubleSpots = useCallback(() => {
    const track = learnTrackRef.current;
    const trouble = getTroubleSpotCards(
      pool,
      srsStoresRef.current[track],
      prefs.learnRecallStyle,
      20,
    );
    const items: StudyQueueItem[] = trouble.map((m) => ({
      cardId: m.card.id,
      country: m.country,
      direction: m.direction,
      card: m.card,
      queueKind: m.card.state === 'review' ? 'review' : 'learning',
    }));
    startCramSession(items, 'trouble', `${selectionLabel} · Trouble & Leeches`);
  }, [pool, prefs.learnRecallStyle, selectionLabel, startCramSession]);

  const handleLearnPreviewPrev = useCallback(() => {
    setLearnPreviewIndex((idx) => {
      const next = Math.max(0, idx - 1);
      const target = learnPreviewCountries[next];
      if (target) globeRef.current?.flyToCountry(target.id, 680);
      return next;
    });
  }, [learnPreviewCountries]);

  const handleLearnPreviewNext = useCallback(() => {
    setLearnPreviewIndex((idx) => {
      const next = Math.min(learnPreviewCountries.length - 1, idx + 1);
      const target = learnPreviewCountries[next];
      if (target) globeRef.current?.flyToCountry(target.id, 680);
      return next;
    });
  }, [learnPreviewCountries]);

  const handleLearnPreviewMarkKnown = useCallback(
    (country: CountryMeta) => {
      const track = learnTrackRef.current;
      const now = Date.now();
      const matchingCardId = stagedNewCardIdsRef.current.find((cid) =>
        cid.startsWith(`${country.id}:`),
      );
      const dir: CardDirection =
        matchingCardId?.endsWith(':identify')
          ? 'identify'
          : prefs.learnRecallStyle === 'identify'
            ? 'identify'
            : 'pinpoint';

      const { store, card, intervalText } = markCardAsKnown(
        srsStoresRef.current[track],
        country.id,
        dir,
        now,
        track,
        prefs.learnBurySiblings,
      );
      srsStoresRef.current = { ...srsStoresRef.current, [track]: store };
      setSrsStores(srsStoresRef.current);
      setStudyActivity((prev) => recordStudyReview(prev, 1, now));
      setNowMs(now);
      stagedNewCardIdsRef.current = stagedNewCardIdsRef.current.filter(
        (cid) => !cid.startsWith(`${country.id}:`),
      );

      setLearnSummaryMap((prev) => ({
        ...prev,
        [card.id]: {
          cardId: card.id,
          country,
          direction: dir,
          firstRating: 4,
          lastRating: 4,
          reviewCount: 1,
          skippedAsKnown: true,
        },
      }));

      sfx.playCorrect(2);
      showToast(
        'correct',
        `${iso2ToFlag(country.iso2)} ${country.name} graduated (Easy)`,
        `Next review in ${intervalText}`,
        1800,
      );

      const remaining = learnPreviewCountries.filter((c) => c.id !== country.id);
      setLearnPreviewCountries(remaining);
      if (remaining.length === 0) {
        loadNextAnkiStep(true, true);
        return;
      }
      const nextIdx = Math.min(learnPreviewIndex, remaining.length - 1);
      setLearnPreviewIndex(nextIdx);
      if (remaining[nextIdx]) {
        globeRef.current?.flyToCountry(remaining[nextIdx].id, 680);
      }
    },
    [
      learnPreviewCountries,
      learnPreviewIndex,
      prefs.learnRecallStyle,
      prefs.learnBurySiblings,
      showToast,
      loadNextAnkiStep,
    ],
  );

  const handleLearnPreviewFinish = useCallback(() => {
    // Avoid immediately testing the exact last country previewed when multiple cards were previewed
    if (learnPreviewCountries.length > 1) {
      const lastPreviewCountry = learnPreviewCountries[learnPreviewCountries.length - 1];
      const matchingLastId = stagedNewCardIdsRef.current.find((cid) =>
        cid.startsWith(`${lastPreviewCountry.id}:`),
      );
      if (matchingLastId) {
        learnLastCardIdRef.current = matchingLastId;
      }
    }
    loadNextAnkiStep(true, true);
  }, [learnPreviewCountries, loadNextAnkiStep]);

  // Reveal answer & open Anki 1-4 rating bar (never auto-advances!)
  const openLearnRatingPhase = useCallback(
    (correct: boolean, attempts: number, usedHint: boolean) => {
      const activeItem = learnActiveItemRef.current;
      if (!activeItem) return;
      const country = activeItem.country;
      const track = learnTrackRef.current;
      const now = Date.now();
      const elapsedMs = Math.max(0, now - learnCardShownAtRef.current);
      const suggested = suggestFsrsRating(correct, attempts, usedHint, elapsedMs);
      const latestCard = srsStoresRef.current[track].cards[activeItem.cardId] ?? activeItem.card;

      setLearnLastResponseMs(elapsedMs);
      setLearnSuggestedRating(suggested);
      setLearnRatingPreviews(previewFsrsRatings(latestCard, now));
      setLearnAwaitingRating(true);
      setLearnLastWasCorrect(correct);
      showCountryFact(country);

      if (correct) {
        setLearnSessionColors({
          [country.id]: attempts <= 1 && !usedHint ? 'correct' : attempts === 2 ? 'correct2' : 'correct3',
        });
        sfx.playCorrect(attempts === 1 && !usedHint ? 2 : 1);
        if (track === 'flags' && activeItem.direction === 'identify') {
          globeRef.current?.flyToCountry(country.id, 680);
        }
        showToast(
          'correct',
          track === 'capitals'
            ? `${country.capital} (${country.name})`
            : `${iso2ToFlag(country.iso2)} ${country.name}`,
          `Press Space for ${suggested === 4 ? 'Easy' : suggested === 3 ? 'Good' : 'Hard'}, or 1–4`,
          1800,
        );
      } else {
        setLearnSessionColors({ [country.id]: 'missed' });
        sfx.playWrong();
        globeRef.current?.flyToCountry(country.id, 780);
      }
    },
    [showCountryFact, showToast],
  );

  // Commit user's chosen Anki 1-4 rating to FSRS-5 and advance queue
  const handleCommitAnkiRating = useCallback(
    (rating: FsrsRating) => {
      const activeItem = learnActiveItemRef.current;
      if (!activeItem || !learnAwaitingRating) return;
      const track = learnTrackRef.current;
      const prevStore = srsStoresRef.current[track];
      const now = Date.now();

      // Save 1-step undo snapshot
      setLearnUndoSnapshot({
        track,
        store: prevStore,
        item: activeItem,
        prevSummaryMap: learnSummaryMap,
        prevLastCardId: learnLastCardIdRef.current,
        prevReviewsSinceNew: learnReviewsSinceNewRef.current,
      });

      const { store, intervalText, becameLeech } = applyFsrsReview(
        prevStore,
        activeItem.country.id,
        activeItem.direction,
        rating,
        {
          now,
          track,
          burySibling: prefs.learnBurySiblings,
          applyFuzz: true,
        },
      );

      srsStoresRef.current = { ...srsStoresRef.current, [track]: store };
      setSrsStores(srsStoresRef.current);
      setStudyActivity((prev) => recordStudyReview(prev, 1, now));
      setNowMs(now);

      learnLastCardIdRef.current = activeItem.cardId;
      if (activeItem.queueKind === 'new') {
        learnReviewsSinceNewRef.current = 0;
        stagedNewCardIdsRef.current = stagedNewCardIdsRef.current.filter(
          (cid) => cid !== activeItem.cardId,
        );
      } else {
        learnReviewsSinceNewRef.current += 1;
      }

      setLearnSummaryMap((prev) => {
        const existing = prev[activeItem.cardId];
        return {
          ...prev,
          [activeItem.cardId]: existing
            ? {
                ...existing,
                lastRating: rating,
                reviewCount: existing.reviewCount + 1,
              }
            : {
                cardId: activeItem.cardId,
                country: activeItem.country,
                direction: activeItem.direction,
                firstRating: rating,
                lastRating: rating,
                reviewCount: 1,
              },
        };
      });

      if (becameLeech) {
        showToast(
          'wrong',
          `Leech flagged: ${activeItem.country.name}`,
          `Scheduled in ${intervalText} · Use facts panel to anchor memory`,
          2800,
        );
      } else {
        const label = rating === 1 ? 'Again' : rating === 2 ? 'Hard' : rating === 3 ? 'Good' : 'Easy';
        showToast(
          rating === 1 ? 'info' : 'correct',
          `${label} · Next in ${intervalText}`,
          undefined,
          1400,
        );
      }

      loadNextAnkiStep(activeItem.direction === 'identify', false);
    },
    [
      learnAwaitingRating,
      learnSummaryMap,
      prefs.learnBurySiblings,
      showToast,
      loadNextAnkiStep,
    ],
  );

  // Non-destructive Cram continue (never mutates FSRS!)
  const handleCramContinue = useCallback(
    (requeue: boolean) => {
      const curQueue = learnCramQueueRef.current;
      if (curQueue.length === 0) {
        finishLearnSession(true);
        return;
      }
      const [current, ...rest] = curQueue;
      const rating: FsrsRating = requeue ? 1 : 3;

      setLearnSummaryMap((prev) => {
        const existing = prev[current.cardId];
        return {
          ...prev,
          [current.cardId]: existing
            ? { ...existing, lastRating: rating, reviewCount: existing.reviewCount + 1 }
            : {
                cardId: current.cardId,
                country: current.country,
                direction: current.direction,
                firstRating: rating,
                lastRating: rating,
                reviewCount: 1,
              },
        };
      });

      let nextQueue = rest;
      if (requeue) {
        const insertAt = Math.min(rest.length, 3);
        nextQueue = [...rest.slice(0, insertAt), current, ...rest.slice(insertAt)];
      }

      setLearnCramQueue(nextQueue);
      learnCramQueueRef.current = nextQueue;

      if (nextQueue.length === 0) {
        finishLearnSession(true);
        return;
      }
      presentStudyItem(nextQueue[0], learnScopePoolRef.current, current.direction === 'identify');
    },
    [finishLearnSession, presentStudyItem],
  );

  const handleUndoLastAnkiRating = useCallback(() => {
    if (!learnUndoSnapshot) return;
    const { track, store, item, prevSummaryMap, prevLastCardId, prevReviewsSinceNew } =
      learnUndoSnapshot;
    saveSrsStore(store, track);
    srsStoresRef.current = { ...srsStoresRef.current, [track]: store };
    setSrsStores(srsStoresRef.current);
    setLearnSummaryMap(prevSummaryMap);
    learnLastCardIdRef.current = prevLastCardId;
    learnReviewsSinceNewRef.current = prevReviewsSinceNew;
    setLearnUndoSnapshot(null);
    showSettingToast(`Undid rating for ${item.country.name}`);
    presentStudyItem(item, learnScopePoolRef.current, true);
  }, [learnUndoSnapshot, showSettingToast, presentStudyItem]);

  const handleBuryCurrentCard = useCallback(() => {
    const activeItem = learnActiveItemRef.current;
    if (!activeItem || learnSessionKindRef.current !== 'anki') return;
    const track = learnTrackRef.current;
    const now = Date.now();
    const nextStore = buryCardForToday(
      srsStoresRef.current[track],
      activeItem.country.id,
      activeItem.direction,
      now,
      track,
    );
    srsStoresRef.current = { ...srsStoresRef.current, [track]: nextStore };
    setSrsStores(srsStoresRef.current);
    stagedNewCardIdsRef.current = stagedNewCardIdsRef.current.filter(
      (cid) => cid !== activeItem.cardId,
    );
    showToast('info', `Buried ${activeItem.country.name} until tomorrow`, undefined, 1800);
    loadNextAnkiStep(activeItem.direction === 'identify', false);
  }, [showToast, loadNextAnkiStep]);

  const handleSuspendCurrentCard = useCallback(() => {
    const activeItem = learnActiveItemRef.current;
    if (!activeItem || learnSessionKindRef.current !== 'anki') return;
    const track = learnTrackRef.current;
    const now = Date.now();
    const nextStore = setCardSuspended(
      srsStoresRef.current[track],
      activeItem.country.id,
      activeItem.direction,
      true,
      now,
      track,
    );
    srsStoresRef.current = { ...srsStoresRef.current, [track]: nextStore };
    setSrsStores(srsStoresRef.current);
    stagedNewCardIdsRef.current = stagedNewCardIdsRef.current.filter(
      (cid) => cid !== activeItem.cardId,
    );
    showToast('info', `Suspended ${activeItem.country.name} (${activeItem.direction})`, undefined, 2000);
    loadNextAnkiStep(activeItem.direction === 'identify', false);
  }, [showToast, loadNextAnkiStep]);

  const handleUnsuspendAllTrackCards = useCallback(() => {
    const track = learnTrackRef.current;
    const prev = srsStoresRef.current[track];
    const nextCards: Record<string, typeof prev.cards[string]> = {};
    let count = 0;
    for (const [id, c] of Object.entries(prev.cards)) {
      if (c.suspended) {
        count++;
        nextCards[id] = { ...c, suspended: undefined };
      } else {
        nextCards[id] = c;
      }
    }
    const nextStore: SrsStore = { ...prev, cards: nextCards, updatedAt: Date.now() };
    saveSrsStore(nextStore, track);
    srsStoresRef.current = { ...srsStoresRef.current, [track]: nextStore };
    setSrsStores(srsStoresRef.current);
    showToast('info', `Unsuspended ${count} card${count === 1 ? '' : 's'}`, undefined, 1800);
  }, [showToast]);

  const handleLearnTextSubmit = useCallback(
    (rawInput: string): boolean => {
      const activeItem = learnActiveItemRef.current;
      if (!activeItem || learnAwaitingRating || learnPhase !== 'study') return false;
      const target = activeItem.country;
      const isOk =
        learnTrackRef.current === 'capitals'
          ? isCapitalMatch(rawInput, target)
          : isCountryMatch(rawInput, target);
      if (isOk) {
        const nextAttempts = learnAttemptsUsed + 1;
        setLearnAttemptsUsed(nextAttempts);
        openLearnRatingPhase(true, nextAttempts, learnHintLevel > 0);
        return true;
      }
      setLearnAttemptsUsed((a) => a + 1);
      sfx.playWrong();
      showToast('wrong', 'Not quite — try again, use a hint, or Show Answer', undefined, 1600);
      return false;
    },
    [
      learnAwaitingRating,
      learnPhase,
      learnAttemptsUsed,
      learnHintLevel,
      openLearnRatingPhase,
      showToast,
    ],
  );

  const handleLearnHint = useCallback(() => {
    const activeItem = learnActiveItemRef.current;
    if (!activeItem || learnAwaitingRating) return;
    const nextLevel = Math.min(2, learnHintLevel + 1);
    setLearnHintLevel(nextLevel);
    if (activeItem.direction === 'pinpoint' && nextLevel === 1) {
      const preset = REGION_CAMERA_PRESETS[activeItem.country.continent];
      globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 780);
    }
  }, [learnAwaitingRating, learnHintLevel]);

  const handleLearnShowAnswer = useCallback(() => {
    const activeItem = learnActiveItemRef.current;
    if (!activeItem || learnAwaitingRating) return;
    const target = activeItem.country;
    showToast(
      'info',
      `${iso2ToFlag(target.iso2)} ${target.name}`,
      `Capital: ${target.capital} · Rate Again (1) or override`,
      2600,
    );
    openLearnRatingPhase(false, learnAttemptsUsed + 1, true);
  }, [learnAwaitingRating, learnAttemptsUsed, openLearnRatingPhase, showToast]);

  // Handle clicking a country on the 3D globe
  const handleGlobeCountryClick = useCallback(
    (feature: GlobeFeature) => {
      // EXPLORE MODE
      if (mode === 'explore') {
        const entity = featureToExploreEntity(feature);
        if (entity) {
          setExploreEntity(entity);
          globeRef.current?.panToFeatureIfOutOfView(entity.featureKey, 600);
        } else {
          showToast('info', feature.territoryNote ?? feature.name, undefined, 2200);
        }
        return;
      }

      // BORDERS MODE
      if (mode === 'borders') {
        borders.handleBordersClick(prefs.bordersSubMode, feature);
        return;
      }

      // DAILY CHALLENGE MODE
      if (mode === 'daily') {
        daily.handleDailyClick(feature);
        return;
      }

      // LEARN MODE
      if (mode === 'learn') {
        if (learnPhase === 'hub' || learnPhase === 'complete') {
          if (feature.countryId && COUNTRY_BY_ID[feature.countryId]) {
            const c = COUNTRY_BY_ID[feature.countryId];
            const dirs = getEnabledDirections(prefs.learnRecallStyle);
            const tier = getCountryMasteryTier(activeSrsStore, c.id, prefs.learnRecallStyle);
            const tierLabel =
              tier === 'mastered'
                ? 'Mature'
                : tier === 'familiar'
                  ? 'Young'
                  : tier.charAt(0).toUpperCase() + tier.slice(1);
            const dueParts = dirs
              .map((d) => {
                const card = activeSrsStore.cards[makeCardId(c.id, d)];
                if (!card || card.state === 'new') return null;
                return `${d === 'pinpoint' ? 'Globe' : 'Name'} ${formatTimeUntilReview(card.dueAt, nowMs)}`;
              })
              .filter(Boolean);
            const dueText = dueParts.length > 0 ? ` · ${dueParts.join(', ')}` : ' · New';
            showToast(
              tier === 'mastered' ? 'correct' : 'info',
              `${iso2ToFlag(c.iso2)} ${c.name}`,
              `${tierLabel}${dueText} · Capital: ${c.capital}`,
              2600,
            );
            globeRef.current?.panToFeatureIfOutOfView(c.id, 580);
          } else if (feature.territoryNote) {
            showToast('info', feature.territoryNote, undefined, 1800);
          }
          return;
        }

        if (learnPhase === 'preview') {
          if (feature.countryId && COUNTRY_BY_ID[feature.countryId]) {
            const c = COUNTRY_BY_ID[feature.countryId];
            showToast('info', `${iso2ToFlag(c.iso2)} ${c.name}`, `Capital: ${c.capital}`, 1800);
          }
          return;
        }

        const activeItem = learnActiveItem;
        if (
          learnPhase !== 'study' ||
          !activeItem ||
          activeItem.direction !== 'pinpoint' ||
          learnAwaitingRating
        ) {
          return;
        }

        if (!feature.countryId) {
          showToast(
            'info',
            feature.territoryNote ?? `${feature.name} (non-sovereign territory)`,
            'No strike counted',
            2000,
          );
          return;
        }

        const target = activeItem.country;
        if (feature.countryId === target.id) {
          const nextAttempts = learnAttemptsUsed + 1;
          setLearnAttemptsUsed(nextAttempts);
          openLearnRatingPhase(true, nextAttempts, learnHintLevel > 0);
        } else {
          const nextAttempts = learnAttemptsUsed + 1;
          setLearnAttemptsUsed(nextAttempts);
          globeRef.current?.flashWrongCountry(feature.key, 800);
          sfx.playWrong();

          const targetFeat = dataset.featureByCountryId.get(target.id);
          const clickedMeta = COUNTRY_BY_ID[feature.countryId];
          const clickedName = clickedMeta?.name ?? feature.name;

          let hintSub = '';
          if (targetFeat) {
            const km = geoDistanceKm(feature.focusCenter, targetFeat.focusCenter);
            const dir = compassDirection(feature.focusCenter, targetFeat.focusCenter);
            hintSub = `try ~${km.toLocaleString()} km ${dir}`;
            globeRef.current?.showDistanceArc(feature.focusCenter, targetFeat.focusCenter, 1450);
          }

          if (nextAttempts >= MAX_PINPOINT_ATTEMPTS) {
            showToast(
              'wrong',
              `That was ${clickedName}`,
              `Revealing ${target.name} · Rate Again (1) or override`,
              2800,
            );
            openLearnRatingPhase(false, nextAttempts, learnHintLevel > 0);
          } else {
            showToast('wrong', `That's ${clickedName}`, hintSub, 2400);
          }
        }
        return;
      }

      // BLITZ MODE
      if (mode === 'blitz') {
        if (feature.countryId && (blitzFoundIds.has(feature.countryId) || blitzFinished)) {
          const c = COUNTRY_BY_ID[feature.countryId];
          if (c) {
            showToast(
              blitzFoundIds.has(c.id) ? 'correct' : 'wrong',
              `${iso2ToFlag(c.iso2)} ${c.name}`,
              `Capital: ${c.capital} (${c.continent})`,
              2400,
            );
          }
        } else if (!feature.countryId && feature.territoryNote) {
          showToast('info', feature.territoryNote, undefined, 1800);
        }
        return;
      }

      // QUIZ CLICK MODES (Pinpoint, Capitals -> Find on Globe, Flags -> Find on Globe)
      const isClickQuiz =
        (mode === 'pinpoint' ||
          (mode === 'capitals' && prefs.capitalsSubMode === 'find-globe') ||
          (mode === 'flags' && prefs.flagsSubMode === 'find-globe')) &&
        !quizComplete &&
        !awaitingNext &&
        currentTarget !== null;

      if (!isClickQuiz || !currentTarget) return;

      if (!feature.countryId) {
        showToast(
          'info',
          feature.territoryNote ?? `${feature.name} (non-sovereign territory)`,
          'No strike counted',
          2200,
        );
        return;
      }

      if (feature.countryId === currentTarget.id) {
        const nextAttempts = attemptsUsed + 1;
        setAttemptsUsed(nextAttempts);
        const tryPrefix =
          nextAttempts === 2 ? '2nd try · ' : nextAttempts >= 3 ? `${nextAttempts}rd try · ` : '';
        showToast(
          'correct',
          `${iso2ToFlag(currentTarget.iso2)} ${currentTarget.name}!`,
          `${tryPrefix}Capital: ${currentTarget.capital}`,
          1800,
        );
        resolveQuestion(true, nextAttempts, hintLevel > 0, true);
      } else {
        const nextAttempts = attemptsUsed + 1;
        setAttemptsUsed(nextAttempts);
        globeRef.current?.flashWrongCountry(feature.key, 800);
        sfx.playWrong();

        const targetFeat = dataset.featureByCountryId.get(currentTarget.id);
        const clickedMeta = COUNTRY_BY_ID[feature.countryId];
        const clickedName = clickedMeta?.name ?? feature.name;

        let hintSub = '';
        if (targetFeat) {
          const km = geoDistanceKm(feature.focusCenter, targetFeat.focusCenter);
          const dir = compassDirection(feature.focusCenter, targetFeat.focusCenter);
          hintSub = `try ~${km.toLocaleString()} km ${dir}`;
          globeRef.current?.showDistanceArc(feature.focusCenter, targetFeat.focusCenter, 1450);
        }

        if (nextAttempts >= MAX_PINPOINT_ATTEMPTS) {
          showToast(
            'wrong',
            `That was ${clickedName}`,
            `Revealing ${currentTarget.name} (${currentTarget.capital})`,
            3200,
          );
          resolveQuestion(false, nextAttempts, hintLevel > 0, false);
        } else {
          showToast('wrong', `That's ${clickedName}`, hintSub, 2600);
        }
      }
    },
    [
      mode,
      borders,
      daily,
      prefs.bordersSubMode,
      prefs.capitalsSubMode,
      prefs.flagsSubMode,
      quizComplete,
      awaitingNext,
      currentTarget,
      attemptsUsed,
      hintLevel,
      dataset,
      blitzFoundIds,
      blitzFinished,
      resolveQuestion,
      showToast,
      learnPhase,
      activeSrsStore,
      prefs.learnRecallStyle,
      nowMs,
      learnActiveItem,
      learnAwaitingRating,
      learnAttemptsUsed,
      learnHintLevel,
      openLearnRatingPhase,
    ],
  );

  // Handle text submission in Identify, Capitals (Name Capital), or Flags (Name Country)
  const handleQuizTextSubmit = useCallback(
    (rawInput: string): boolean => {
      if (!currentTarget || awaitingNext || quizComplete) return false;

      const isCorrect =
        mode === 'capitals'
          ? isCapitalMatch(rawInput, currentTarget)
          : isCountryMatch(rawInput, currentTarget);

      if (isCorrect) {
        const nextAttempts = attemptsUsed + 1;
        setAttemptsUsed(nextAttempts);
        const tryPrefix =
          nextAttempts === 2
            ? '2nd try · '
            : nextAttempts === 3
              ? '3rd try · '
              : nextAttempts > 3
                ? `${nextAttempts}th try · `
                : '';
        showToast(
          'correct',
          mode === 'capitals'
            ? `${currentTarget.capital} — Correct!`
            : `${iso2ToFlag(currentTarget.iso2)} ${currentTarget.name}!`,
          mode === 'capitals'
            ? `${tryPrefix}Capital of ${currentTarget.name}`
            : `${tryPrefix}Capital: ${currentTarget.capital}`,
          1800,
        );
        resolveQuestion(true, nextAttempts, hintLevel > 0, true);
        return true;
      }

      setAttemptsUsed((a) => a + 1);
      sfx.playWrong();
      showToast('wrong', 'Not quite — try again or use a hint', undefined, 1700);
      return false;
    },
    [
      currentTarget,
      awaitingNext,
      quizComplete,
      mode,
      attemptsUsed,
      hintLevel,
      resolveQuestion,
      showToast,
    ],
  );

  const handleRequestHint = useCallback(() => {
    if (!currentTarget || awaitingNext) return;
    const nextLevel = Math.min(2, hintLevel + 1);
    setHintLevel(nextLevel);

    if (
      (mode === 'pinpoint' ||
        (mode === 'capitals' && prefs.capitalsSubMode === 'find-globe') ||
        (mode === 'flags' && prefs.flagsSubMode === 'find-globe')) &&
      nextLevel === 1
    ) {
      const preset = REGION_CAMERA_PRESETS[currentTarget.continent];
      globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 780);
    }
  }, [currentTarget, awaitingNext, hintLevel, mode, prefs.capitalsSubMode, prefs.flagsSubMode]);

  const handleRevealOrSkip = useCallback(() => {
    if (!currentTarget || awaitingNext) return;
    showToast(
      'info',
      `${iso2ToFlag(currentTarget.iso2)} ${currentTarget.name}`,
      `Capital: ${currentTarget.capital}`,
      3200,
    );
    resolveQuestion(false, attemptsUsed + 1, true, false);
  }, [currentTarget, awaitingNext, attemptsUsed, resolveQuestion, showToast]);

  // ==================== BLITZ HANDLERS (WITH PREFIX DEFERRAL) ====================
  const registerBlitzMatch = useCallback(
    (country: CountryMeta) => {
      if (!blitzStarted) setBlitzStarted(true);
      if (blitzFoundIdsRef.current.has(country.id)) return;

      const next = new Set(blitzFoundIdsRef.current);
      next.add(country.id);
      blitzFoundIdsRef.current = next;
      setBlitzFoundIds(next);

      if (next.size >= pool.length) {
        setBlitzFinished(true);
        sfx.playComplete();
      } else {
        sfx.playCorrect(Math.min(next.size, 8));
      }

      showToast(
        'correct',
        `${iso2ToFlag(country.iso2)} ${country.name}`,
        `${country.capital} · ${country.continent}`,
        1800,
      );
      showCountryFact(country);

      if (prefs.blitzAutoPan) {
        globeRef.current?.panToFeatureIfOutOfView(country.id, 620);
      }
    },
    [blitzStarted, pool.length, prefs.blitzAutoPan, showToast, showCountryFact],
  );

  const handleBlitzInputChange = useCallback(
    (value: string): BlitzAutoMatchResult => {
      if (blitzFinished) return 'none';
      if (!blitzStarted && value.trim().length > 0) {
        setBlitzStarted(true);
      }
      const exact = matchCountryExact(value, pool, blitzFoundIds);
      if (exact) {
        if (isPrefixOfAnotherUnfoundCountry(value, exact.id, pool, blitzFoundIds)) {
          return 'defer';
        }
        registerBlitzMatch(exact);
        return 'matched';
      }
      return 'none';
    },
    [blitzFinished, blitzStarted, pool, blitzFoundIds, registerBlitzMatch],
  );

  const handleBlitzSubmit = useCallback(
    (value: string): boolean => {
      if (blitzFinished) return false;
      if (!blitzStarted && value.trim().length > 0) {
        setBlitzStarted(true);
      }

      const exactUnfound = matchCountryExact(value, pool, blitzFoundIds);
      if (exactUnfound) {
        registerBlitzMatch(exactUnfound);
        return true;
      }

      const alreadyFound = matchCountryExact(value, pool);
      if (alreadyFound && blitzFoundIds.has(alreadyFound.id)) {
        showToast('info', `${alreadyFound.name} is already on your map!`, undefined, 1500);
        if (prefs.blitzAutoPan) globeRef.current?.panToFeatureIfOutOfView(alreadyFound.id, 550);
        return true;
      }

      const remaining = pool.filter((c) => !blitzFoundIds.has(c.id));
      const fuzzy = matchCountryFuzzy(value, remaining);
      if (fuzzy) {
        registerBlitzMatch(fuzzy);
        return true;
      }

      sfx.playWrong();
      return false;
    },
    [
      blitzFinished,
      blitzStarted,
      pool,
      blitzFoundIds,
      prefs.blitzAutoPan,
      registerBlitzMatch,
      showToast,
    ],
  );

  // ==================== BUILD 3D GLOBE COLOR STATES ====================
  const { applyBordersGlobeStates } = borders;
  const { applyDailyGlobeStates } = daily;

  const countryStates = useMemo<Map<string, CountryState>>(() => {
    const map = new Map<string, CountryState>();

    if (poolSelection !== 'World' && mode !== 'explore' && mode !== 'daily') {
      for (const c of COUNTRIES) {
        if (!poolIdSet.has(c.id)) {
          map.set(c.id, 'dimmed');
        }
      }
    }

    if (mode === 'explore') {
      if (exploreEntity) map.set(exploreEntity.featureKey, 'selected');
      return map;
    }

    if (mode === 'borders') {
      applyBordersGlobeStates(prefs.bordersSubMode, map);
      return map;
    }

    if (mode === 'daily') {
      applyDailyGlobeStates(map);
      return map;
    }

    if (mode === 'learn') {
      if (learnPhase === 'hub' || learnPhase === 'complete') {
        const dirs = getEnabledDirections(prefs.learnRecallStyle);
        for (const c of pool) {
          const tier = getCountryMasteryTier(activeSrsStore, c.id, prefs.learnRecallStyle);
          const anyDue = dirs.some((d) =>
            isCardDue(activeSrsStore.cards[makeCardId(c.id, d)], nowMs),
          );
          if (tier === 'mastered') {
            map.set(c.id, 'correct');
          } else if (tier === 'familiar') {
            map.set(c.id, 'familiar');
          } else if (tier === 'learning') {
            map.set(c.id, anyDue ? 'correct3' : 'correct2');
          }
        }
        return map;
      }

      if (learnPhase === 'preview') {
        learnPreviewCountries.forEach((c, idx) => {
          if (idx < learnPreviewIndex) map.set(c.id, 'familiar');
          else if (idx === learnPreviewIndex) map.set(c.id, 'target');
        });
        return map;
      }

      for (const [cid, st] of Object.entries(learnSessionColors)) {
        map.set(cid, st);
      }
      if (learnActiveItem) {
        if (learnAwaitingRating && learnLastWasCorrect === false) {
          map.set(learnActiveItem.country.id, 'missed');
        } else if (
          learnActiveItem.direction === 'identify' &&
          !learnAwaitingRating &&
          learnTrack !== 'flags'
        ) {
          map.set(learnActiveItem.country.id, 'target');
        }
      }
      return map;
    }

    if (mode === 'blitz') {
      for (const id of blitzFoundIds) map.set(id, 'correct');
      if (blitzFinished) {
        for (const c of pool) {
          if (!blitzFoundIds.has(c.id)) map.set(c.id, 'missed');
        }
      }
      return map;
    }

    // Quiz modes (Pinpoint / Identify / Capitals / Flags)
    for (const r of results) {
      if (!r.correct) map.set(r.country.id, 'missed');
      else if (r.attempts <= 1) map.set(r.country.id, 'correct');
      else if (r.attempts === 2) map.set(r.country.id, 'correct2');
      else map.set(r.country.id, 'correct3');
    }

    if (!quizComplete && currentTarget) {
      const shouldHighlightTarget =
        mode === 'identify' ||
        (mode === 'capitals' && prefs.capitalsSubMode === 'name-capital');
      if (shouldHighlightTarget && !awaitingNext) {
        map.set(currentTarget.id, 'target');
      }
    }

    return map;
  }, [
    poolSelection,
    mode,
    pool,
    poolIdSet,
    exploreEntity,
    applyBordersGlobeStates,
    applyDailyGlobeStates,
    prefs.bordersSubMode,
    prefs.capitalsSubMode,
    blitzFoundIds,
    blitzFinished,
    results,
    quizComplete,
    currentTarget,
    awaitingNext,
    learnPhase,
    activeSrsStore,
    learnTrack,
    prefs.learnRecallStyle,
    nowMs,
    learnPreviewCountries,
    learnPreviewIndex,
    learnSessionColors,
    learnActiveItem,
    learnAwaitingRating,
    learnLastWasCorrect,
  ]);

  // ==================== 3D CAPITAL CITY PIN (SPOILER-FREE) ====================
  const activeCapitalPin = useMemo<CapitalPinData | null>(() => {
    if (!prefs.showCapitalPins) return null;

    const makePin = (key: string, name?: string): CapitalPinData | null => {
      if (!name) return null;
      const coord = getCapitalCoord(key);
      if (!coord) return null;
      return { key, name, lon: coord[0], lat: coord[1] };
    };

    if (mode === 'explore' && exploreEntity) {
      return makePin(exploreEntity.featureKey, exploreEntity.capital);
    }

    if (mode === 'learn') {
      if (learnPhase === 'preview') {
        const c = learnPreviewCountries[learnPreviewIndex];
        return c ? makePin(c.id, c.capital) : null;
      }
      if (learnPhase === 'study' && learnAwaitingRating && learnActiveItem) {
        const c = learnActiveItem.country;
        return makePin(c.id, c.capital);
      }
      return null;
    }

    if (mode === 'daily' && daily.awaitingNext && daily.currentQuestion) {
      const c = daily.currentQuestion.country;
      return makePin(c.id, c.capital);
    }

    if (isQuizMode(mode) && !quizComplete && awaitingNext && currentTarget) {
      return makePin(currentTarget.id, currentTarget.capital);
    }

    return null;
  }, [
    prefs.showCapitalPins,
    mode,
    exploreEntity,
    learnPhase,
    learnPreviewCountries,
    learnPreviewIndex,
    learnAwaitingRating,
    learnActiveItem,
    daily.awaitingNext,
    daily.currentQuestion,
    quizComplete,
    awaitingNext,
    currentTarget,
  ]);

  // ==================== SPOILER-FREE HOVER TOOLTIP ====================
  const handleHoverChange = useCallback((ev: GlobeHoverEvent) => {
    const el = tooltipRef.current;
    const estWidth = el ? el.offsetWidth || 220 : 220;
    const estHeight = el ? el.offsetHeight || 36 : 36;
    const x = Math.max(8, Math.min(window.innerWidth - estWidth - 16, ev.clientX + 14));
    const y = Math.max(48, Math.min(window.innerHeight - estHeight - 12, ev.clientY - 14));
    hoverPosRef.current = { x, y };
    if (el) {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
    const nextKey = ev.feature?.key ?? null;
    if (nextKey !== prevHoveredKeyRef.current) {
      prevHoveredKeyRef.current = nextKey;
      setHoveredFeature(ev.feature);
    }
  }, []);

  const tooltipContent = useMemo(() => {
    if (listsModalOpen || recordsModalOpen || settingsModalOpen) return null;
    const feat = hoveredFeature;
    if (!feat) return null;

    if (mode === 'explore') {
      if (feat.countryId && COUNTRY_BY_ID[feat.countryId]) {
        const c = COUNTRY_BY_ID[feat.countryId];
        return { iso2: c.iso2, label: c.name, sub: c.capital };
      }
      if (feat.territoryInfo) {
        return {
          iso2: feat.territoryInfo.iso2,
          label: feat.territoryInfo.name,
          sub: feat.territoryInfo.parentLabel ?? feat.territoryInfo.capital ?? '',
        };
      }
      return { iso2: undefined, label: feat.territoryNote ?? feat.name, sub: '' };
    }

    if (mode === 'borders') {
      if (!feat.countryId || !COUNTRY_BY_ID[feat.countryId]) return null;
      const c = COUNTRY_BY_ID[feat.countryId];
      if (prefs.bordersSubMode === 'chain' && borders.chainChallenge) {
        if (
          borders.chainPath.includes(c.id) ||
          c.id === borders.chainChallenge.end.id ||
          borders.chainComplete ||
          borders.chainRevealed
        ) {
          return { iso2: c.iso2, label: c.name, sub: c.capital };
        }
      } else if (prefs.bordersSubMode === 'neighbors' && borders.neighborsTarget) {
        if (
          c.id === borders.neighborsTarget.id ||
          borders.neighborsFoundIds.has(c.id) ||
          borders.neighborsComplete ||
          borders.neighborsRevealed
        ) {
          return { iso2: c.iso2, label: c.name, sub: c.capital };
        }
      }
      return null;
    }

    if (mode === 'daily') {
      if (!feat.countryId) return null;
      const answered = (daily.completedRecord?.entries ?? daily.entries).find(
        (e) => e.countryId === feat.countryId,
      );
      if (answered && COUNTRY_BY_ID[answered.countryId]) {
        const c = COUNTRY_BY_ID[answered.countryId];
        return { iso2: c.iso2, label: c.name, sub: c.capital };
      }
      return null;
    }

    if (mode === 'learn') {
      if (!feat.countryId || !COUNTRY_BY_ID[feat.countryId]) return null;
      const c = COUNTRY_BY_ID[feat.countryId];
      if (learnPhase === 'hub' || learnPhase === 'complete' || learnPhase === 'preview') {
        const tier = getCountryMasteryTier(activeSrsStore, c.id, prefs.learnRecallStyle);
        const tierLabel =
          tier === 'mastered'
            ? 'Mature'
            : tier === 'familiar'
              ? 'Young'
              : tier.charAt(0).toUpperCase() + tier.slice(1);
        const dirs = getEnabledDirections(prefs.learnRecallStyle);
        const nextDueAt = dirs
          .map((d) => activeSrsStore.cards[makeCardId(c.id, d)])
          .filter((card) => Boolean(card && card.state !== 'new' && !card.suspended))
          .reduce((min, card) => Math.min(min, card!.dueAt), Infinity);
        const dueLabel = Number.isFinite(nextDueAt)
          ? formatTimeUntilReview(nextDueAt, nowMs)
          : 'New';
        return {
          iso2: c.iso2,
          label: c.name,
          sub: tier === 'new' ? 'New' : `${tierLabel} · ${dueLabel}`,
        };
      }
      if (learnAwaitingRating && learnActiveItem?.country.id === c.id) {
        return { iso2: c.iso2, label: c.name, sub: c.capital };
      }
      return null;
    }

    if (mode === 'blitz') {
      if (feat.countryId && (blitzFoundIds.has(feat.countryId) || blitzFinished)) {
        const c = COUNTRY_BY_ID[feat.countryId];
        if (c) return { iso2: c.iso2, label: c.name, sub: c.capital };
      }
      return null;
    }

    if (feat.countryId) {
      const answered = results.find((r) => r.country.id === feat.countryId);
      if (answered) {
        return {
          iso2: answered.country.iso2,
          label: answered.country.name,
          sub: answered.country.capital,
        };
      }
    }
    return null;
  }, [
    hoveredFeature,
    mode,
    prefs.bordersSubMode,
    borders.chainChallenge,
    borders.chainPath,
    borders.chainComplete,
    borders.chainRevealed,
    borders.neighborsTarget,
    borders.neighborsFoundIds,
    borders.neighborsComplete,
    borders.neighborsRevealed,
    daily.completedRecord,
    daily.entries,
    blitzFoundIds,
    blitzFinished,
    results,
    learnPhase,
    activeSrsStore,
    prefs.learnRecallStyle,
    nowMs,
    learnAwaitingRating,
    learnActiveItem,
    listsModalOpen,
    recordsModalOpen,
    settingsModalOpen,
  ]);

  // Synchronize tooltip position immediately when content appears/changes
  useLayoutEffect(() => {
    const el = tooltipRef.current;
    if (!el || !tooltipContent) return;
    const { x, y } = hoverPosRef.current;
    const clampedX = Math.max(8, Math.min(window.innerWidth - (el.offsetWidth || 220) - 16, x));
    const clampedY = Math.max(48, Math.min(window.innerHeight - (el.offsetHeight || 36) - 12, y));
    el.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
  }, [tooltipContent]);

  const correctQuizCount = useMemo(() => results.filter((r) => r.correct).length, [results]);
  const firstTryQuizCount = useMemo(
    () => results.filter((r) => r.correct && r.attempts === 1).length,
    [results],
  );

  const currentQuizRecord = useMemo(() => {
    if (!isQuizMode(mode) || isCustomDrillRound) return null;
    const key = getQuizRecordKey(
      mode,
      poolSelection,
      prefs.roundLength,
      mode === 'capitals' ? prefs.capitalsSubMode : undefined,
      mode === 'flags' ? prefs.flagsSubMode : undefined,
    );
    return records.quiz[key] ?? null;
  }, [
    mode,
    isCustomDrillRound,
    poolSelection,
    prefs.roundLength,
    prefs.capitalsSubMode,
    prefs.flagsSubMode,
    records.quiz,
  ]);

  const currentBlitzRecord = useMemo(() => {
    const key = getBlitzRecordKey(poolSelection, prefs.blitzDuration);
    return records.blitz[key] ?? null;
  }, [poolSelection, prefs.blitzDuration, records.blitz]);

  const totalSavedRecordsCount = useMemo(
    () => Object.keys(records.quiz).length + Object.keys(records.blitz).length,
    [records.quiz, records.blitz],
  );

  const globalSrsDueCount = useMemo(
    () =>
      getTotalDueCardsCount(COUNTRIES, srsStores.countries, prefs.learnRecallStyle, nowMs) +
      getTotalDueCardsCount(COUNTRIES, srsStores.capitals, prefs.learnRecallStyle, nowMs) +
      getTotalDueCardsCount(COUNTRIES, srsStores.flags, prefs.learnRecallStyle, nowMs),
    [srsStores, prefs.learnRecallStyle, nowMs],
  );

  const liveAnkiQueueCounts = useMemo(
    () =>
      getDeckQueueCounts(
        learnActiveCluster ? learnActiveCluster.countries : pool,
        activeSrsStore,
        prefs.learnRecallStyle,
        prefs.learnDailyNewLimit,
        prefs.learnBurySiblings,
        nowMs,
      ),
    [
      learnActiveCluster,
      pool,
      activeSrsStore,
      prefs.learnRecallStyle,
      prefs.learnDailyNewLimit,
      prefs.learnBurySiblings,
      nowMs,
    ],
  );

  const learnSessionSummary = useMemo(
    () => Object.values(learnSummaryMap),
    [learnSummaryMap],
  );

  const handleSelectTheme = useCallback(
    (next: UiThemeId) => {
      if (next === prefs.theme) return;
      updatePref('theme', next);
      const meta = UI_THEME_BY_ID[next];
      showSettingToast(`Theme: ${meta.name}`);
    },
    [prefs.theme, updatePref, showSettingToast],
  );

  const handleToggleSound = useCallback(() => {
    const next = !prefs.soundEnabled;
    updatePref('soundEnabled', next);
    showSettingToast(next ? 'Sound effects enabled' : 'Sound effects muted');
  }, [prefs.soundEnabled, updatePref, showSettingToast]);

  const handleImportBackup = useCallback(
    (payload: GlobeBackupPayload) => {
      srsStoresRef.current = payload.srs;
      setSrsStores(payload.srs);
      setStudyActivity(payload.studyActivity);
      setCustomLists(payload.customLists);
      recordsRef.current = payload.records;
      setRecords(payload.records);
      daily.setDailyStore(payload.daily);
      setPrefs(payload.preferences);
      setNowMs(Date.now());
      showSettingToast('Backup restored successfully');
    },
    [daily, showSettingToast],
  );

  const hasBottomDock =
    (isQuizMode(mode) &&
      !quizComplete &&
      currentTarget !== null &&
      (mode === 'identify' ||
        (mode === 'capitals' && prefs.capitalsSubMode === 'name-capital') ||
        (mode === 'flags' && prefs.flagsSubMode === 'name-country'))) ||
    (mode === 'daily' &&
      !daily.completedRecord &&
      daily.currentQuestion !== null &&
      (daily.currentQuestion.kind === 'identify' ||
        daily.currentQuestion.kind === 'flags')) ||
    (mode === 'blitz' && !blitzFinished) ||
    (mode === 'borders' &&
      (prefs.bordersSubMode === 'chain'
        ? borders.chainChallenge !== null
        : borders.neighborsTarget !== null)) ||
    (mode === 'learn' &&
      learnPhase === 'study' &&
      learnActiveItem?.direction === 'identify' &&
      !learnAwaitingRating);

  const hudSheetKind: 'none' | 'explore' | 'hub' | 'summary' =
    mode === 'explore' && exploreEntity !== null
      ? 'explore'
      : mode === 'learn' && learnPhase === 'hub'
        ? 'hub'
        : (isQuizMode(mode) && quizComplete) ||
            (mode === 'daily' && Boolean(daily.completedRecord)) ||
            (mode === 'learn' && learnPhase === 'complete')
          ? 'summary'
          : 'none';

  return (
    <main
      className={`app-shell theme-${prefs.theme}${prefs.colorblindMode ? ' colorblind-mode' : ''}`}
      data-ui-theme={prefs.theme}
    >
      {/* Full-viewport Interactive 3D Globe */}
      <GlobeCanvas
        ref={globeRef}
        theme={prefs.theme}
        colorblindMode={prefs.colorblindMode}
        countryStates={countryStates}
        capitalPin={activeCapitalPin}
        showMicrostateDots={prefs.showMicrostateDots}
        showLabels={mode === 'explore' && prefs.exploreLabelsEnabled}
        showWaterLabels={prefs.showWaterLabels}
        transparentGlobe={prefs.transparentGlobe}
        hideSpoilerWaterLabels={
          isQuizMode(mode) ||
          mode === 'blitz' ||
          mode === 'borders' ||
          mode === 'daily' ||
          (mode === 'learn' && learnPhase === 'study')
        }
        onCountryClick={handleGlobeCountryClick}
        onHoverChange={handleHoverChange}
      />

      {/* Floating Cartographic HUD */}
      <div
        className="hud-layer"
        data-has-dock={hasBottomDock ? 'true' : 'false'}
        data-sheet-kind={hudSheetKind}
      >
        <TopBar
          mode={mode}
          onModeChange={handleModeChange}
          selection={poolSelection}
          onSelectionChange={(sel) => handleSelectionChange(sel)}
          customLists={customLists}
          onOpenListsModal={() => {
            setListsModalDraft(null);
            setListsModalOpen(true);
          }}
          onOpenSettingsModal={() => setSettingsModalOpen(true)}
          srsDueCount={globalSrsDueCount}
          dailyCompletedToday={daily.dailyCompletedToday}
        />

        {/* Quiz Modes: Pinpoint, Identify, Capitals, Flags */}
        {isQuizMode(mode) && !quizComplete && (
          <QuizHud
            mode={mode}
            capitalsSubMode={prefs.capitalsSubMode}
            onCapitalsSubModeChange={handleCapitalsSubModeChange}
            flagsSubMode={prefs.flagsSubMode}
            onFlagsSubModeChange={handleFlagsSubModeChange}
            roundLength={prefs.roundLength}
            onRoundLengthChange={handleRoundLengthChange}
            currentTarget={currentTarget}
            questionIndex={qIndex}
            totalQuestions={queue.length}
            score={score}
            streak={streak}
            personalBest={currentQuizRecord}
            attemptsUsed={attemptsUsed}
            maxAttempts={MAX_PINPOINT_ATTEMPTS}
            hintLevel={hintLevel}
            awaitingNext={awaitingNext}
            wasCorrect={lastWasCorrect}
            feedback={feedback}
            pool={pool}
            onSubmitText={handleQuizTextSubmit}
            onRequestHint={handleRequestHint}
            onRevealOrSkip={handleRevealOrSkip}
            onNextQuestion={advanceQuiz}
            onRecenter={() => {
              if (currentTarget) globeRef.current?.flyToCountry(currentTarget.id, 650);
            }}
            onRestart={() =>
              startQuizRound(
                mode,
                poolSelection,
                prefs.roundLength,
                prefs.capitalsSubMode,
                prefs.flagsSubMode,
              )
            }
            typingAutocomplete={prefs.learnTypingAutocomplete}
            onTypingAutocompleteChange={(enabled) => {
              updatePref('learnTypingAutocomplete', enabled);
              showSettingToast(
                enabled ? 'Autocomplete suggestions enabled' : 'Autocomplete suggestions disabled',
              );
            }}
            onNotifySetting={showSettingToast}
          />
        )}

        {/* Quiz Round Summary */}
        {isQuizMode(mode) && quizComplete && (
          <Suspense fallback={null}>
            <SummaryModal
              title="Expedition Complete"
              subtitle={`${
                mode === 'pinpoint'
                  ? 'Pinpoint'
                  : mode === 'identify'
                    ? 'Identify'
                    : mode === 'flags'
                      ? prefs.flagsSubMode === 'find-globe'
                        ? 'Flags (Globe)'
                        : 'Flags'
                      : prefs.capitalsSubMode === 'name-capital'
                        ? 'Capitals'
                        : 'Capitals (Globe)'
              } · ${selectionLabel}`}
              score={score}
              correctCount={correctQuizCount}
              firstTryCount={firstTryQuizCount}
              totalCount={results.length}
              bestStreak={bestStreak}
              elapsedSeconds={quizElapsed}
              personalBest={currentQuizRecord}
              recordBadges={lastQuizRecordBadges}
              allRoundCountries={queue}
              results={results}
              onFlyToCountry={(id) => globeRef.current?.flyToCountry(id, 720)}
              onPlayAgain={() =>
                startQuizRound(
                  mode,
                  poolSelection,
                  prefs.roundLength,
                  prefs.capitalsSubMode,
                  prefs.flagsSubMode,
                )
              }
              onPracticeCountries={(countries) =>
                startQuizRound(
                  mode,
                  poolSelection,
                  'all',
                  prefs.capitalsSubMode,
                  prefs.flagsSubMode,
                  customLists,
                  countries,
                )
              }
              onSaveAsList={openSaveAsListModal}
            />
          </Suspense>
        )}

        {/* Daily Challenge Mode */}
        {mode === 'daily' && (
          <DailyHud
            dateKey={daily.dateKey}
            dailyStreak={daily.dailyStreak}
            questions={daily.questions}
            currentIndex={daily.currentIndex}
            entries={daily.entries}
            score={daily.score}
            attemptsUsed={daily.attemptsUsed}
            maxAttempts={daily.maxAttempts}
            hintLevel={daily.hintLevel}
            awaitingNext={daily.awaitingNext}
            wasCorrect={daily.wasCorrect}
            completedRecord={daily.completedRecord}
            feedback={feedback}
            onSubmitText={daily.handleDailyTextSubmit}
            onRequestHint={daily.handleDailyHint}
            onRevealOrSkip={daily.handleDailyReveal}
            onNextQuestion={daily.advanceDaily}
            onRecenter={() => {
              if (daily.currentQuestion) {
                globeRef.current?.flyToCountry(daily.currentQuestion.country.id, 650);
              }
            }}
            onFlyToCountry={(id) => globeRef.current?.flyToCountry(id, 720)}
            onPlayToday={() => daily.startDailySession()}
            typingAutocomplete={prefs.learnTypingAutocomplete}
            onTypingAutocompleteChange={(enabled) => {
              updatePref('learnTypingAutocomplete', enabled);
              showSettingToast(
                enabled ? 'Autocomplete suggestions enabled' : 'Autocomplete suggestions disabled',
              );
            }}
            onNotify={showSettingToast}
          />
        )}

        {/* Borders / Neighbors Mode */}
        {mode === 'borders' && (
          <BordersHud
            subMode={prefs.bordersSubMode}
            onSubModeChange={handleBordersSubModeChange}
            chainChallenge={borders.chainChallenge}
            chainPath={borders.chainPath}
            chainComplete={borders.chainComplete}
            chainRevealed={borders.chainRevealed}
            chainMistakes={borders.chainMistakes}
            onChainUndo={borders.handleChainUndo}
            onChainBacktrack={borders.handleChainBacktrack}
            onChainHint={borders.handleChainHint}
            onChainReveal={borders.handleChainReveal}
            neighborsTarget={borders.neighborsTarget}
            neighborsExpectedIds={borders.neighborsExpectedIds}
            neighborsFoundIds={borders.neighborsFoundIds}
            neighborsComplete={borders.neighborsComplete}
            neighborsRevealed={borders.neighborsRevealed}
            neighborsMistakes={borders.neighborsMistakes}
            onNeighborsHint={borders.handleNeighborsHint}
            onNeighborsReveal={borders.handleNeighborsReveal}
            roundsSolved={borders.roundsSolved}
            feedback={feedback}
            onSubmitCountry={(value) => borders.handleBordersSubmit(prefs.bordersSubMode, value)}
            onRecenter={() => borders.recenterBorders(prefs.bordersSubMode)}
            onNextChallenge={() => borders.startBordersRound(prefs.bordersSubMode, pool)}
            typingAutocomplete={prefs.learnTypingAutocomplete}
            onTypingAutocompleteChange={(enabled) => {
              updatePref('learnTypingAutocomplete', enabled);
              showSettingToast(
                enabled ? 'Autocomplete suggestions enabled' : 'Autocomplete suggestions disabled',
              );
            }}
            onNotifySetting={showSettingToast}
          />
        )}

        {/* Name All / Timed Blitz Mode */}
        {mode === 'blitz' && (
          <BlitzHud
            pool={pool}
            foundIds={blitzFoundIds}
            duration={prefs.blitzDuration}
            onDurationChange={(dur) => resetBlitz(poolSelection, dur)}
            elapsedSeconds={blitzElapsed}
            finished={blitzFinished}
            autoPan={prefs.blitzAutoPan}
            onToggleAutoPan={() => {
              const next = !prefs.blitzAutoPan;
              updatePref('blitzAutoPan', next);
              showSettingToast(next ? 'Auto-pan enabled' : 'Auto-pan disabled');
            }}
            personalBest={currentBlitzRecord}
            recordBadges={lastBlitzRecordBadges}
            feedback={feedback}
            onInputChange={handleBlitzInputChange}
            onSubmitInput={handleBlitzSubmit}
            onGiveUp={() => {
              setBlitzFinished(true);
              sfx.playComplete();
            }}
            onReset={() => resetBlitz(poolSelection, prefs.blitzDuration)}
            onFlyToCountry={(id) => globeRef.current?.flyToCountry(id, 700)}
            onSaveAsList={openSaveAsListModal}
          />
        )}

        {/* Multi-Track Learn / Anki FSRS-5 Spaced Repetition Mode */}
        {mode === 'learn' && (
          <LearnHud
            phase={learnPhase}
            pool={pool}
            selection={poolSelection}
            selectionLabel={selectionLabel}
            srsStore={activeSrsStore}
            learnTrack={learnTrack}
            onLearnTrackChange={(nextTrack) => {
              updatePref('learnTrack', nextTrack);
              showSettingToast(
                `Switched Learn deck to ${nextTrack.charAt(0).toUpperCase() + nextTrack.slice(1)}`,
              );
            }}
            studyStreak={studyStreak}
            nowMs={nowMs}
            dataset={dataset}
            recallStyle={prefs.learnRecallStyle}
            onRecallStyleChange={(style) => {
              updatePref('learnRecallStyle', style);
              showSettingToast(
                style === 'mixed'
                  ? 'Deck cards: Both directions (Pinpoint + Name)'
                  : style === 'pinpoint'
                    ? 'Deck cards: Globe click only'
                    : 'Deck cards: Typing recall only',
              );
            }}
            dailyNewLimit={prefs.learnDailyNewLimit}
            onDailyNewLimitChange={(lim) => {
              updatePref('learnDailyNewLimit', lim);
              showSettingToast(
                lim >= 999 ? 'Daily new card limit: Unlimited' : `Daily new card limit: ${lim}/day`,
              );
            }}
            burySiblings={prefs.learnBurySiblings}
            onBurySiblingsChange={(enabled) => {
              updatePref('learnBurySiblings', enabled);
              showSettingToast(
                enabled
                  ? 'Bury Siblings ON (opposite direction waits until tomorrow)'
                  : 'Bury Siblings OFF (both directions can appear same day)',
              );
            }}
            typingAutocomplete={prefs.learnTypingAutocomplete}
            onTypingAutocompleteChange={(enabled) => {
              updatePref('learnTypingAutocomplete', enabled);
              showSettingToast(
                enabled
                  ? 'Typing autocomplete ON'
                  : 'Typing autocomplete OFF (pure active recall)',
              );
            }}
            drillFilter={prefs.learnDrillFilter}
            onDrillFilterChange={(filter) => {
              updatePref('learnDrillFilter', filter);
              showSettingToast(
                filter === 'all-learned'
                  ? 'Cram filter: All learned'
                  : filter === 'familiar'
                    ? 'Cram filter: Young (<21d)'
                    : filter === 'mastered'
                      ? 'Cram filter: Mature (21d+)'
                      : 'Cram filter: Learning',
              );
            }}
            sessionTitle={learnSessionTitle}
            sessionKind={learnSessionKind}
            liveQueueCounts={liveAnkiQueueCounts}
            cramRemainingCount={learnCramQueue.length}
            cramTotalCount={learnCramTotal}
            canUndoLastRating={Boolean(learnUndoSnapshot)}
            onUndoLastRating={handleUndoLastAnkiRating}
            previewCountries={learnPreviewCountries}
            previewIndex={learnPreviewIndex}
            onPreviewPrev={handleLearnPreviewPrev}
            onPreviewNext={handleLearnPreviewNext}
            onPreviewMarkKnown={handleLearnPreviewMarkKnown}
            onPreviewFinish={handleLearnPreviewFinish}
            activeItem={learnActiveItem}
            attemptsUsed={learnAttemptsUsed}
            maxAttempts={MAX_PINPOINT_ATTEMPTS}
            hintLevel={learnHintLevel}
            awaitingRating={learnAwaitingRating}
            wasCorrect={learnLastWasCorrect}
            suggestedRating={learnSuggestedRating}
            ratingPreviews={learnRatingPreviews}
            lastResponseMs={learnLastResponseMs}
            feedback={feedback}
            onSubmitText={handleLearnTextSubmit}
            onRequestHint={handleLearnHint}
            onShowAnswer={handleLearnShowAnswer}
            onCommitRating={handleCommitAnkiRating}
            onCramContinue={handleCramContinue}
            onBuryCurrentCard={handleBuryCurrentCard}
            onSuspendCurrentCard={handleSuspendCurrentCard}
            onRecenterTarget={() => {
              if (learnActiveItem) globeRef.current?.flyToCountry(learnActiveItem.country.id, 650);
            }}
            sessionSummary={learnSessionSummary}
            onStartAnkiStudy={(cluster) => startAnkiStudy(cluster)}
            onAddExtraNewToday={handleAddExtraNewToday}
            onStartCramKnown={(filter) => startLearnCramKnown(filter)}
            onStartTroubleSpots={startLearnTroubleSpots}
            onPreviewCluster={(cluster) => {
              const cam = computeCameraForCountries(cluster.countries, dataset);
              globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 720);
            }}
            onUnsuspendAll={handleUnsuspendAllTrackCards}
            onExitSession={() => {
              if (learnPhase === 'study' && Object.keys(learnSummaryMap).length > 0) {
                finishLearnSession(true);
                return;
              }
              clearTimers();
              setLearnPhase('hub');
              setLearnActiveItem(null);
              setFeedback(null);
              setActiveFact(null);
              const preset = getCameraForSelection(poolSelection, customLists);
              globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 700);
            }}
            onFlyToCountry={(id) => globeRef.current?.flyToCountry(id, 720)}
            onResetSrs={() => {
              const track = learnTrackRef.current;
              const empty = clearSrsStore(track);
              srsStoresRef.current = { ...srsStoresRef.current, [track]: empty };
              setSrsStores(srsStoresRef.current);
              showToast('info', `${track} FSRS deck reset`, undefined, 2000);
            }}
          />
        )}

        {/* Explore Interactive Atlas Mode */}
        {mode === 'explore' && (
          <ExploreHud
            selectedEntity={exploreEntity}
            customLists={customLists}
            onToggleCountryInList={handleToggleCountryInList}
            onCreateListWithCountry={(name, id) => openSaveAsListModal(`${name} Study`, [id])}
            onSelectEntity={(entity) => {
              setExploreEntity(entity);
              if (entity) globeRef.current?.flyToFeatureKey(entity.featureKey, 720);
            }}
            onSelectCountryById={(countryId) => {
              const c = COUNTRY_BY_ID[countryId];
              if (!c) return;
              const areaKm2 = dataset.featureByCountryId.get(c.id)?.areaKm2;
              setExploreEntity(countryToExploreEntity(c, areaKm2));
              globeRef.current?.flyToCountry(c.id, 780);
            }}
            onFlyRandom={() => {
              const rand = pool[Math.floor(Math.random() * pool.length)];
              if (rand) {
                const areaKm2 = dataset.featureByCountryId.get(rand.id)?.areaKm2;
                setExploreEntity(countryToExploreEntity(rand, areaKm2));
                globeRef.current?.flyToCountry(rand.id, 820);
              }
            }}
            getAreaKm2ForKey={(key) => dataset.featureByKey.get(key)?.areaKm2}
          />
        )}

        {/* Random Country Fact Card (lazy-loaded, spoiler-free) */}
        {activeFact &&
          mode !== 'explore' &&
          !quizComplete &&
          !(mode === 'daily' && Boolean(daily.completedRecord)) &&
          !(
            mode === 'learn' &&
            (learnPhase === 'hub' ||
              learnPhase === 'complete' ||
              learnPhase === 'preview' ||
              (learnPhase === 'study' && learnAwaitingRating && learnLastWasCorrect === false))
          ) &&
          !(isQuizMode(mode) && !awaitingNext && currentTarget?.id === activeFact.country.id) &&
          !(
            mode === 'daily' &&
            !daily.awaitingNext &&
            daily.currentQuestion?.country.id === activeFact.country.id
          ) &&
          !(
            mode === 'learn' &&
            learnPhase === 'study' &&
            !learnAwaitingRating &&
            learnActiveItem?.country.id === activeFact.country.id
          ) && (
            <FactCard
              activeFact={activeFact}
              onAnotherFact={cycleActiveFact}
              onDismiss={() => setActiveFact(null)}
            />
          )}

        {/* Subtle Bottom-Left Legend */}
        {mode !== 'explore' &&
          !quizComplete &&
          !(mode === 'daily' && Boolean(daily.completedRecord)) &&
          !(mode === 'learn' && (learnPhase === 'hub' || learnPhase === 'complete')) && (
            <div className="bottom-left-badge glass-panel">
              {mode === 'blitz' ? (
                <>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span className="legend-dot" style={{ background: 'var(--accent-emerald)' }} />
                    Found
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span className="legend-dot" style={{ background: 'var(--accent-coral)' }} />
                    Missed
                  </span>
                </>
              ) : mode === 'borders' ? (
                <>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span className="legend-dot" style={{ background: 'var(--accent-sky)' }} />
                    Start
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span className="legend-dot" style={{ background: 'var(--accent-emerald)' }} />
                    Connected
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span className="legend-dot" style={{ background: 'var(--accent-gold)' }} />
                    Target
                  </span>
                </>
              ) : (
                <>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span className="legend-dot" style={{ background: 'var(--accent-emerald)' }} />
                    1st try
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span className="legend-dot" style={{ background: 'var(--accent-try2)' }} />
                    2nd
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span className="legend-dot" style={{ background: 'var(--accent-try3)' }} />
                    3rd
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span className="legend-dot" style={{ background: 'var(--accent-coral)' }} />
                    Missed
                  </span>
                </>
              )}
              <span style={{ color: 'var(--text-muted)' }}>· Drag to spin, scroll to zoom</span>
            </div>
          )}

        {/* Right-Bottom Globe Camera Controls */}
        <GlobeControls
          onZoomIn={() => globeRef.current?.zoomBy(0.8)}
          onZoomOut={() => globeRef.current?.zoomBy(1.25)}
          onResetView={() => {
            const preset = getCameraForSelection(poolSelection, customLists);
            globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 700);
          }}
        />

        {/* Global transient setting confirmation pill */}
        {settingToast && (
          <div
            key={settingToast.id}
            className="setting-toast glass-panel"
            role="status"
            aria-live="polite"
          >
            <span className="setting-toast-dot" />
            <span>{settingToast.text}</span>
          </div>
        )}

        {/* Practice Lists Manager & Editor Modal */}
        {listsModalOpen && (
          <Suspense fallback={null}>
            <ListsModal
              lists={customLists}
              activeSelection={poolSelection}
              sessionSnapshots={sessionSnapshots}
              initialDraft={listsModalDraft}
              onClose={() => {
                setListsModalOpen(false);
                setListsModalDraft(null);
              }}
              onSaveList={handleSaveCustomList}
              onDeleteList={handleDeleteCustomList}
              onPracticeList={handlePracticeCustomList}
              onNotify={showSettingToast}
            />
          </Suspense>
        )}

        {/* Personal Records Modal */}
        {recordsModalOpen && (
          <Suspense fallback={null}>
            <RecordsModal
              records={records}
              onClose={() => setRecordsModalOpen(false)}
              onClearRecords={() => {
                const cleared = clearPersonalRecords();
                recordsRef.current = cleared;
                setRecords(cleared);
                setLastQuizRecordBadges([]);
                setLastBlitzRecordBadges([]);
                showToast('info', 'Personal records cleared', undefined, 2000);
              }}
            />
          </Suspense>
        )}

        {/* Unified Settings, Themes, Tools & Backup Modal */}
        {settingsModalOpen && (
          <Suspense fallback={null}>
            <BackupModal
              theme={prefs.theme}
              onSelectTheme={handleSelectTheme}
              soundEnabled={prefs.soundEnabled}
              onToggleSound={handleToggleSound}
              colorblindMode={prefs.colorblindMode}
              onToggleColorblindMode={() => {
                const next = !prefs.colorblindMode;
                updatePref('colorblindMode', next);
                showSettingToast(
                  next ? 'Colorblind-safe palette enabled' : 'Standard cartographic palette enabled',
                );
              }}
              syncQuizToSrs={prefs.syncQuizToSrs}
              onToggleSyncQuizToSrs={() => {
                const next = !prefs.syncQuizToSrs;
                updatePref('syncQuizToSrs', next);
                showSettingToast(
                  next ? 'Quiz results now sync to Learn SRS' : 'Quiz results no longer update SRS',
                );
              }}
              showCapitalPins={prefs.showCapitalPins}
              onToggleShowCapitalPins={() => {
                const next = !prefs.showCapitalPins;
                updatePref('showCapitalPins', next);
                showSettingToast(
                  next ? 'Showing capital city pins on globe' : 'Hiding capital city pins',
                );
              }}
              showWaterLabels={prefs.showWaterLabels}
              onToggleWaterLabels={() => {
                const next = !prefs.showWaterLabels;
                updatePref('showWaterLabels', next);
                showSettingToast(
                  next ? 'Showing ocean & sea labels' : 'Hiding ocean & sea labels',
                );
              }}
              showMicrostateDots={prefs.showMicrostateDots}
              onToggleMicrostateDots={() => {
                const next = !prefs.showMicrostateDots;
                updatePref('showMicrostateDots', next);
                showSettingToast(
                  next ? 'Showing microstate locator rings' : 'Hiding microstate locator rings',
                );
              }}
              exploreLabelsEnabled={prefs.exploreLabelsEnabled}
              onToggleExploreLabels={() => {
                const next = !prefs.exploreLabelsEnabled;
                updatePref('exploreLabelsEnabled', next);
                showSettingToast(next ? 'Showing country labels' : 'Hiding country labels');
              }}
              transparentGlobe={prefs.transparentGlobe}
              onToggleTransparentGlobe={() => {
                const next = !prefs.transparentGlobe;
                updatePref('transparentGlobe', next);
                showSettingToast(
                  next ? 'Transparent globe enabled' : 'Solid opaque globe enabled',
                );
              }}
              customListsCount={customLists.length}
              usingCustomList={isCustomListSelection(poolSelection)}
              recordsCount={totalSavedRecordsCount}
              onOpenListsModal={() => {
                setListsModalDraft(null);
                setListsModalOpen(true);
              }}
              onOpenRecordsModal={() => setRecordsModalOpen(true)}
              onImportSuccess={handleImportBackup}
              onClose={() => setSettingsModalOpen(false)}
            />
          </Suspense>
        )}
        {/* Crisp Spoiler-Free Hover Tooltip (inside hud-layer so TopBar menus & modals always sit above it) */}
        {tooltipContent && (
          <div ref={tooltipRef} className="globe-tooltip">
            {tooltipContent.iso2 && <CountryFlag iso2={tooltipContent.iso2} size="xs" />}
            <span>{tooltipContent.label}</span>
            {tooltipContent.sub && (
              <span className="globe-tooltip-sub">· {tooltipContent.sub}</span>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
