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
  applySrsReview,
  clearSrsStore,
  deferRequeuedCard,
  formatIntervalHours,
  formatTimeUntilReview,
  getDueCountries,
  getMasteryTier,
  getStudyStreakSummary,
  getTroubleSpotCountries,
  isCardDue,
  loadSrsStore,
  loadStudyActivity,
  markCountryAsKnown,
  pickDrillKnownBatch,
  pickNextEndlessCard,
  pickNextLearnBatch,
  pickSnowballMixCountries,
  qualityFromAttempt,
  recordStudyReview,
  type DrillFilter,
  type EndlessPickReason,
  type LearnTrack,
  type SrsStore,
  type StudyActivityStore,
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
  const [mode, setMode] = useState<GameMode>('learn');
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

  // ==================== MULTI-TRACK LEARN / SRS STATE ====================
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

  const lastLearnBatchIdsRef = useRef<Set<string>>(new Set());
  const [learnPhase, setLearnPhase] = useState<LearnPhase>('hub');
  const [learnSessionKind, setLearnSessionKind] = useState<
    'lesson' | 'snowball' | 'review' | 'drill' | 'endless'
  >('lesson');
  const learnSessionKindRef = useRef(learnSessionKind);
  learnSessionKindRef.current = learnSessionKind;
  const [learnSessionTitle, setLearnSessionTitle] = useState('');
  const [learnActiveCluster, setLearnActiveCluster] = useState<SubregionCluster | null>(null);
  const [learnTourCountries, setLearnTourCountries] = useState<CountryMeta[]>([]);
  const [learnTourIndex, setLearnTourIndex] = useState(0);
  const [endlessIntroCountry, setEndlessIntroCountry] = useState<CountryMeta | null>(null);
  const [endlessReason, setEndlessReason] = useState<EndlessPickReason | null>(null);
  const [endlessNewCount, setEndlessNewCount] = useState(0);
  const [endlessDoneCount, setEndlessDoneCount] = useState(0);
  const endlessTurnRef = useRef(0);
  const endlessTurnsSinceNewRef = useRef(0);
  const endlessRecentIdsRef = useRef<string[]>([]);
  const endlessRecentOutcomesRef = useRef<boolean[]>([]);
  const endlessRequeueRef = useRef<
    { country: CountryMeta; stepMode: 'pinpoint' | 'identify'; dueAtTurn: number }[]
  >([]);
  const endlessPendingIntroRef = useRef<{
    country: CountryMeta;
    stepMode: 'pinpoint' | 'identify';
  } | null>(null);
  const [learnPracticeQueue, setLearnPracticeQueue] = useState<
    { stepId: string; country: CountryMeta; isRequeue: boolean; stepMode: 'pinpoint' | 'identify' }[]
  >([]);
  const [learnClearedIds, setLearnClearedIds] = useState<Set<string>>(() => new Set());
  const [learnBatchTotal, setLearnBatchTotal] = useState(0);
  const [learnSummaryMap, setLearnSummaryMap] = useState<Record<string, LearnSessionSummaryItem>>(
    {},
  );
  const [learnSessionColors, setLearnSessionColors] = useState<Record<string, CountryState>>({});
  const [learnAttemptsUsed, setLearnAttemptsUsed] = useState(0);
  const [learnHintLevel, setLearnHintLevel] = useState(0);
  const [learnAwaitingNext, setLearnAwaitingNext] = useState(false);
  const [learnLastWasCorrect, setLearnLastWasCorrect] = useState<boolean | null>(null);
  const learnFirstPassLoggedRef = useRef<Set<string>>(new Set());
  const learnPendingRequeueRef = useRef(false);
  const learnBatchCountriesRef = useRef<CountryMeta[]>([]);
  const learnQueueRef = useRef<
    { stepId: string; country: CountryMeta; isRequeue: boolean; stepMode: 'pinpoint' | 'identify' }[]
  >([]);
  learnQueueRef.current = learnPracticeQueue;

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

  // Track mobile virtual keyboard height so bottom typing dock floats cleanly above it
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const updateKbOffset = () => {
      const kbHeight = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      document.documentElement.style.setProperty('--kb-offset', `${Math.round(kbHeight)}px`);
    };
    updateKbOffset();
    vv.addEventListener('resize', updateKbOffset);
    vv.addEventListener('scroll', updateKbOffset);
    return () => {
      vv.removeEventListener('resize', updateKbOffset);
      vv.removeEventListener('scroll', updateKbOffset);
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
  });

  // Import shared practice list from ?list=... URL parameter on initial mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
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

  // Helper to apply an SRS update to any track + log daily study activity
  const logSrsReview = useCallback(
    (track: LearnTrack, countryId: string, correct: boolean, attempts: number, usedHint: boolean) => {
      const quality = qualityFromAttempt(correct, attempts, usedHint);
      const { store, card } = applySrsReview(
        srsStoresRef.current[track],
        countryId,
        quality,
        Date.now(),
        track,
      );
      srsStoresRef.current = { ...srsStoresRef.current, [track]: store };
      setSrsStores(srsStoresRef.current);
      setStudyActivity((prev) => recordStudyReview(prev, 1));
      setNowMs(Date.now());
      return card;
    },
    [],
  );

  // Handle Mode switch
  const handleModeChange = useCallback(
    (nextMode: GameMode) => {
      if (nextMode === mode) return;
      clearTimers();
      daily.clearDailyTimer();
      setMode(nextMode);
      setFeedback(null);
      setActiveFact(null);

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
        daily.startDailySession(false);
      } else if (nextMode === 'learn') {
        setLearnPhase('hub');
        setLearnActiveCluster(null);
        setEndlessIntroCountry(null);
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
        setEndlessIntroCountry(null);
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
        setEndlessIntroCountry(null);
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

    const trouble = getTroubleSpotCountries(COUNTRIES, activeSrsStore, 20);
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
        logSrsReview(track, currentTarget.id, correct, attempts, usedHint);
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
      prefs.flagsSubMode,
      logSrsReview,
      clearTimers,
      advanceQuiz,
      showCountryFact,
    ],
  );

  // ==================== LEARN / SPACED REPETITION HANDLERS ====================
  const startLearnPracticeBatch = useCallback(
    (
      countries: CountryMeta[],
      kind: 'lesson' | 'snowball' | 'review' | 'drill',
      titleOverride?: string,
    ) => {
      clearTimers();
      if (countries.length === 0) {
        setLearnPhase('hub');
        return;
      }

      const track = learnTrackRef.current;
      const store = srsStoresRef.current[track];
      let q: {
        stepId: string;
        country: CountryMeta;
        isRequeue: boolean;
        stepMode: 'pinpoint' | 'identify';
      }[] = [];

      if (prefs.learnRecallStyle === 'pinpoint') {
        q = shuffleArray(countries).map((c) => ({
          stepId: `${c.id}:pinpoint`,
          country: c,
          isRequeue: false,
          stepMode: 'pinpoint' as const,
        }));
      } else if (prefs.learnRecallStyle === 'identify') {
        q = shuffleArray(countries).map((c) => ({
          stepId: `${c.id}:identify`,
          country: c,
          isRequeue: false,
          stepMode: 'identify' as const,
        }));
      } else if (kind === 'lesson') {
        const stage1 = shuffleArray(countries).map((c) => ({
          stepId: `${c.id}:pinpoint`,
          country: c,
          isRequeue: false,
          stepMode: 'pinpoint' as const,
        }));
        const stage2 = shuffleArray(countries).map((c) => ({
          stepId: `${c.id}:identify`,
          country: c,
          isRequeue: false,
          stepMode: 'identify' as const,
        }));
        q = [...stage1, ...stage2];
      } else {
        const shuffled = shuffleArray(countries);
        const identifyIds = new Set<string>();
        for (const c of shuffled) {
          const card = store.cards[c.id];
          if (card && card.box >= 2) identifyIds.add(c.id);
        }
        const targetIdentifyCount = Math.max(1, Math.ceil(shuffled.length / 2));
        for (const c of shuffled) {
          if (identifyIds.size >= targetIdentifyCount) break;
          identifyIds.add(c.id);
        }
        q = shuffled.map((c) => {
          const stepMode: 'pinpoint' | 'identify' = identifyIds.has(c.id) ? 'identify' : 'pinpoint';
          return {
            stepId: `${c.id}:${stepMode}`,
            country: c,
            isRequeue: false,
            stepMode,
          };
        });
      }

      learnBatchCountriesRef.current = countries;
      learnFirstPassLoggedRef.current = new Set();
      learnPendingRequeueRef.current = false;
      setEndlessIntroCountry(null);
      setEndlessReason(null);
      setLearnSessionKind(kind);
      if (titleOverride) setLearnSessionTitle(titleOverride);
      setLearnPracticeQueue(q);
      setLearnClearedIds(new Set());
      setLearnBatchTotal(q.length);
      setLearnSessionColors({});
      setLearnAttemptsUsed(0);
      setLearnHintLevel(0);
      setLearnAwaitingNext(false);
      setLearnLastWasCorrect(null);
      setFeedback(null);
      setLearnPhase('practice');

      setLearnSummaryMap((prev) => {
        const next: Record<string, LearnSessionSummaryItem> = {};
        for (const c of countries) {
          next[c.id] = prev[c.id] ?? {
            country: c,
            firstPassClean: true,
            requeuedCount: 0,
          };
        }
        return next;
      });

      const first = q[0];
      if (first.stepMode === 'identify' && track !== 'flags') {
        setTimeout(() => globeRef.current?.flyToCountry(first.country.id, 780), 50);
      } else {
        const cam = computeCameraForCountries(countries, dataset);
        setTimeout(() => globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 760), 50);
      }
    },
    [clearTimers, prefs.learnRecallStyle, dataset],
  );

  const startLearnLesson = useCallback(
    (cluster?: SubregionCluster) => {
      clearTimers();
      const latestStore = srsStoresRef.current[learnTrackRef.current];

      const effectiveCluster =
        cluster ??
        (learnActiveCluster &&
        learnActiveCluster.countries.some(
          (c) => getMasteryTier(latestStore.cards[c.id]) === 'new',
        )
          ? learnActiveCluster
          : null);

      const sourcePool = effectiveCluster ? effectiveCluster.countries : pool;
      if (sourcePool.length === 0) return;

      const effectiveBatchCount =
        prefs.learnBatchSize === 'all'
          ? effectiveCluster
            ? effectiveCluster.countries.length
            : 20
          : prefs.learnBatchSize;

      const batch = pickNextLearnBatch(
        sourcePool,
        latestStore,
        dataset,
        effectiveBatchCount,
        Date.now(),
        lastLearnBatchIdsRef.current,
      );
      lastLearnBatchIdsRef.current = new Set(batch.map((c) => c.id));

      const title = effectiveCluster
        ? effectiveCluster.name
        : batch.length > 0 && batch.every((c) => c.subregion === batch[0].subregion)
          ? batch[0].subregion
          : selectionLabel;

      setLearnActiveCluster(effectiveCluster);
      setLearnSessionKind('lesson');
      setLearnSessionTitle(title);
      setLearnTourCountries(batch);
      setLearnTourIndex(0);
      setLearnSummaryMap({});
      setFeedback(null);
      setLearnPhase('tour');

      if (batch[0]) {
        setTimeout(() => globeRef.current?.flyToCountry(batch[0].id, 780), 50);
      }
    },
    [clearTimers, learnActiveCluster, prefs.learnBatchSize, pool, dataset, selectionLabel],
  );

  const startLearnDueReview = useCallback(
    (cluster?: SubregionCluster) => {
      const sourcePool = cluster ? cluster.countries : pool;
      const allDue = getDueCountries(sourcePool, srsStoresRef.current[learnTrackRef.current]);
      const due = prefs.learnBatchSize === 'all' ? allDue : allDue.slice(0, prefs.learnBatchSize);
      if (due.length === 0) {
        showToast('info', 'All caught up — no cards due right now!', undefined, 2200);
        return;
      }
      setLearnActiveCluster(cluster ?? null);
      setLearnSummaryMap({});
      const title = cluster ? `${cluster.name} Review` : `${selectionLabel} Review`;
      startLearnPracticeBatch(due, 'review', title);
    },
    [pool, prefs.learnBatchSize, selectionLabel, showToast, startLearnPracticeBatch],
  );

  const startLearnDrillKnown = useCallback(
    (filterOverride?: DrillFilter) => {
      const activeFilter = filterOverride ?? prefs.learnDrillFilter;
      const batch = pickDrillKnownBatch(
        pool,
        srsStoresRef.current[learnTrackRef.current],
        activeFilter,
        prefs.learnBatchSize,
        Date.now(),
        lastLearnBatchIdsRef.current,
      );
      if (batch.length === 0) {
        showToast('info', 'No learned cards match that filter yet', undefined, 2000);
        return;
      }
      lastLearnBatchIdsRef.current = new Set(batch.map((c) => c.id));
      setLearnActiveCluster(null);
      setLearnSummaryMap({});
      const filterLabel =
        activeFilter === 'all-learned'
          ? 'Learned'
          : activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1);
      startLearnPracticeBatch(batch, 'drill', `${selectionLabel} · ${filterLabel}`);
    },
    [
      pool,
      prefs.learnDrillFilter,
      prefs.learnBatchSize,
      selectionLabel,
      showToast,
      startLearnPracticeBatch,
    ],
  );

  const startLearnTroubleSpots = useCallback(
    (countries: CountryMeta[]) => {
      if (countries.length === 0) return;
      setLearnActiveCluster(null);
      setLearnSummaryMap({});
      startLearnPracticeBatch(countries, 'drill', `${selectionLabel} · Trouble Spots`);
    },
    [selectionLabel, startLearnPracticeBatch],
  );

  const handleLearnTourStartPractice = useCallback(
    (includeKnownMix: boolean) => {
      if (!includeKnownMix) {
        startLearnPracticeBatch(learnTourCountries, 'lesson');
        return;
      }
      const maxMix = Math.min(10, Math.max(5, learnTourCountries.length));
      const mix = pickSnowballMixCountries(
        pool,
        learnTourCountries,
        srsStoresRef.current[learnTrackRef.current],
        maxMix,
      );
      if (mix.length === 0) {
        startLearnPracticeBatch(learnTourCountries, 'lesson');
        return;
      }
      const combined = [...learnTourCountries, ...mix];
      startLearnPracticeBatch(combined, 'snowball', `${learnSessionTitle} + ${mix.length} Known`);
    },
    [learnTourCountries, pool, learnSessionTitle, startLearnPracticeBatch],
  );

  const handleLearnTourPrev = useCallback(() => {
    const next = Math.max(0, learnTourIndex - 1);
    setLearnTourIndex(next);
    const target = learnTourCountries[next];
    if (target) globeRef.current?.flyToCountry(target.id, 680);
  }, [learnTourCountries, learnTourIndex]);

  const handleLearnTourNext = useCallback(() => {
    const next = Math.min(learnTourCountries.length - 1, learnTourIndex + 1);
    setLearnTourIndex(next);
    const target = learnTourCountries[next];
    if (target) globeRef.current?.flyToCountry(target.id, 680);
  }, [learnTourCountries, learnTourIndex]);

  const handleLearnTourMarkKnown = useCallback(
    (country: CountryMeta) => {
      const track = learnTrackRef.current;
      const { store, card } = markCountryAsKnown(
        srsStoresRef.current[track],
        country.id,
        Date.now(),
        track,
      );
      srsStoresRef.current = { ...srsStoresRef.current, [track]: store };
      setSrsStores(srsStoresRef.current);
      setStudyActivity((prev) => recordStudyReview(prev, 1));
      sfx.playCorrect(2);
      showToast(
        'correct',
        `${iso2ToFlag(country.iso2)} ${country.name} marked Familiar`,
        `Next review in ${formatIntervalHours(card.intervalHours)}`,
        1800,
      );

      const remaining = learnTourCountries.filter((c) => c.id !== country.id);
      setLearnTourCountries(remaining);
      if (remaining.length === 0) {
        setLearnPhase('hub');
        return;
      }
      const nextIdx = Math.min(learnTourIndex, remaining.length - 1);
      setLearnTourIndex(nextIdx);
      if (remaining[nextIdx]) {
        globeRef.current?.flyToCountry(remaining[nextIdx].id, 680);
      }
    },
    [learnTourCountries, learnTourIndex, showToast],
  );

  const loadNextEndlessStep = useCallback(
    (prevWasZoomedIn = false) => {
      clearTimers();
      endlessTurnRef.current += 1;
      const turn = endlessTurnRef.current;
      const track = learnTrackRef.current;

      setLearnAttemptsUsed(0);
      setLearnHintLevel(0);
      setLearnAwaitingNext(false);
      setLearnLastWasCorrect(null);
      setLearnSessionColors({});

      const retryIdx = endlessRequeueRef.current.findIndex((item) => item.dueAtTurn <= turn);
      if (retryIdx !== -1) {
        const [retry] = endlessRequeueRef.current.splice(retryIdx, 1);
        endlessTurnsSinceNewRef.current += 1;
        endlessRecentIdsRef.current = [...endlessRecentIdsRef.current.slice(-5), retry.country.id];
        setEndlessIntroCountry(null);
        setEndlessReason('retry');
        setLearnPracticeQueue([
          {
            stepId: `${retry.country.id}:endless:${turn}`,
            country: retry.country,
            isRequeue: true,
            stepMode: retry.stepMode,
          },
        ]);
        if (retry.stepMode === 'identify' && track !== 'flags') {
          globeRef.current?.flyToCountry(retry.country.id, 740);
        } else if (prevWasZoomedIn) {
          const preset = getCameraForSelection(poolSelection, customLists);
          globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 740);
        }
        return;
      }

      const pick = pickNextEndlessCard({
        pool,
        store: srsStoresRef.current[track],
        dataset,
        recallStyle: prefs.learnRecallStyle,
        recentIds: endlessRecentIdsRef.current,
        recentOutcomes: endlessRecentOutcomesRef.current,
        turnsSinceLastNew: endlessTurnsSinceNewRef.current,
        turnCount: turn,
      });

      if (!pick) {
        setLearnPhase('hub');
        return;
      }

      if (pick.needsIntro) {
        endlessTurnsSinceNewRef.current = 0;
        endlessPendingIntroRef.current = {
          country: pick.country,
          stepMode: pick.stepMode,
        };
        setEndlessNewCount((n) => n + 1);
        setEndlessIntroCountry(pick.country);
        setEndlessReason('new');
        setLearnPracticeQueue([]);
        globeRef.current?.flyToCountry(pick.country.id, 780);
        return;
      }

      endlessTurnsSinceNewRef.current += 1;
      endlessRecentIdsRef.current = [...endlessRecentIdsRef.current.slice(-5), pick.country.id];
      setEndlessIntroCountry(null);
      setEndlessReason(pick.reason);
      setLearnPracticeQueue([
        {
          stepId: `${pick.country.id}:endless:${turn}`,
          country: pick.country,
          isRequeue: false,
          stepMode: pick.stepMode,
        },
      ]);

      if (pick.stepMode === 'identify' && track !== 'flags') {
        globeRef.current?.flyToCountry(pick.country.id, 740);
      } else if (prevWasZoomedIn || turn === 1) {
        const preset = getCameraForSelection(poolSelection, customLists);
        globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 740);
      }
    },
    [
      clearTimers,
      pool,
      dataset,
      prefs.learnRecallStyle,
      poolSelection,
      customLists,
      getCameraForSelection,
    ],
  );

  const startSmartEndless = useCallback(() => {
    clearTimers();
    if (pool.length === 0) return;

    learnFirstPassLoggedRef.current = new Set();
    learnPendingRequeueRef.current = false;
    learnBatchCountriesRef.current = pool;
    endlessTurnRef.current = 0;
    endlessTurnsSinceNewRef.current = 0;
    endlessRecentIdsRef.current = [];
    endlessRecentOutcomesRef.current = [];
    endlessRequeueRef.current = [];
    endlessPendingIntroRef.current = null;

    setLearnActiveCluster(null);
    setLearnSessionKind('endless');
    learnSessionKindRef.current = 'endless';
    setLearnSessionTitle(selectionLabel);
    setEndlessNewCount(0);
    setEndlessDoneCount(0);
    setEndlessIntroCountry(null);
    setEndlessReason(null);
    setLearnSummaryMap({});
    setLearnClearedIds(new Set());
    setLearnSessionColors({});
    setFeedback(null);
    setLearnPhase('practice');

    loadNextEndlessStep(true);
  }, [clearTimers, pool, selectionLabel, loadNextEndlessStep]);

  const handleEndlessIntroContinue = useCallback(() => {
    const pending = endlessPendingIntroRef.current;
    if (!pending) {
      loadNextEndlessStep(true);
      return;
    }
    endlessPendingIntroRef.current = null;
    endlessRecentIdsRef.current = [...endlessRecentIdsRef.current.slice(-5), pending.country.id];
    setEndlessIntroCountry(null);
    setEndlessReason('new');
    setLearnPracticeQueue([
      {
        stepId: `${pending.country.id}:endless:${endlessTurnRef.current}`,
        country: pending.country,
        isRequeue: false,
        stepMode: pending.stepMode,
      },
    ]);
    setLearnSummaryMap((prev) => ({
      ...prev,
      [pending.country.id]: prev[pending.country.id] ?? {
        country: pending.country,
        firstPassClean: true,
        requeuedCount: 0,
      },
    }));

    if (pending.stepMode === 'pinpoint' || learnTrackRef.current === 'flags') {
      const cam =
        poolSelection === 'World'
          ? REGION_CAMERA_PRESETS[pending.country.continent]
          : getCameraForSelection(poolSelection, customLists);
      globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 740);
    } else {
      globeRef.current?.flyToCountry(pending.country.id, 650);
    }
  }, [loadNextEndlessStep, poolSelection, customLists, getCameraForSelection]);

  const handleEndlessIntroMarkKnown = useCallback(
    (country: CountryMeta) => {
      const track = learnTrackRef.current;
      const { store, card } = markCountryAsKnown(
        srsStoresRef.current[track],
        country.id,
        Date.now(),
        track,
      );
      srsStoresRef.current = { ...srsStoresRef.current, [track]: store };
      setSrsStores(srsStoresRef.current);
      setStudyActivity((prev) => recordStudyReview(prev, 1));
      endlessPendingIntroRef.current = null;
      endlessRecentIdsRef.current = [...endlessRecentIdsRef.current.slice(-5), country.id];
      endlessRecentOutcomesRef.current = [...endlessRecentOutcomesRef.current.slice(-7), true];
      setLearnSummaryMap((prev) => ({
        ...prev,
        [country.id]: {
          country,
          firstPassClean: true,
          requeuedCount: 0,
          skippedAsKnown: true,
        },
      }));
      sfx.playCorrect(2);
      showToast(
        'correct',
        `${iso2ToFlag(country.iso2)} ${country.name} marked Familiar`,
        `Next review in ${formatIntervalHours(card.intervalHours)}`,
        1600,
      );
      loadNextEndlessStep(true);
    },
    [showToast, loadNextEndlessStep],
  );

  const handleFinishEndless = useCallback(() => {
    clearTimers();
    endlessPendingIntroRef.current = null;
    setEndlessIntroCountry(null);
    setFeedback(null);
    setLearnAwaitingNext(false);
    setLearnLastWasCorrect(null);

    if (Object.keys(learnSummaryMap).length > 0) {
      setLearnPhase('complete');
      sfx.playComplete();
    } else {
      setLearnPhase('hub');
    }
    const preset = getCameraForSelection(poolSelection, customLists);
    globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 780);
  }, [clearTimers, learnSummaryMap, poolSelection, customLists, getCameraForSelection]);

  const advanceLearnPractice = useCallback(() => {
    clearTimers();
    const curQueue = learnQueueRef.current;
    const track = learnTrackRef.current;

    if (learnSessionKindRef.current === 'endless') {
      const prevMode = curQueue[0]?.stepMode;
      loadNextEndlessStep(prevMode === 'identify');
      return;
    }

    if (curQueue.length === 0) {
      setLearnPhase('complete');
      return;
    }

    const [current, ...rest] = curQueue;
    const shouldRequeue = learnPendingRequeueRef.current;
    learnPendingRequeueRef.current = false;

    const nextQueue = shouldRequeue ? [...rest, { ...current, isRequeue: true }] : rest;

    setLearnPracticeQueue(nextQueue);
    setLearnAttemptsUsed(0);
    setLearnHintLevel(0);
    setLearnAwaitingNext(false);
    setLearnLastWasCorrect(null);

    if (nextQueue.length === 0) {
      setLearnPhase('complete');
      sfx.playComplete();
      const focusCountries = learnActiveCluster ? learnActiveCluster.countries : pool;
      const cam =
        focusCountries.length > 0 && focusCountries.length < COUNTRIES.length
          ? computeCameraForCountries(focusCountries, dataset)
          : getCameraForSelection(poolSelection, customLists);
      globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 820);
      return;
    }

    const nextItem = nextQueue[0];
    if (nextItem.stepMode === 'identify' && track !== 'flags') {
      globeRef.current?.flyToCountry(nextItem.country.id, 740);
    } else if (current.stepMode === 'identify') {
      const batchCountries = learnBatchCountriesRef.current;
      const cam =
        batchCountries.length > 0 && batchCountries.length < COUNTRIES.length
          ? computeCameraForCountries(batchCountries, dataset)
          : getCameraForSelection(poolSelection, customLists);
      globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 740);
    }
  }, [
    clearTimers,
    loadNextEndlessStep,
    learnActiveCluster,
    pool,
    dataset,
    poolSelection,
    customLists,
    getCameraForSelection,
  ]);

  const resolveLearnPracticeItem = useCallback(
    (correct: boolean, attempts: number, usedHint: boolean, autoAdvance: boolean) => {
      const activeItem = learnQueueRef.current[0];
      if (!activeItem) return;
      const country = activeItem.country;
      const track = learnTrackRef.current;
      const isEndless = learnSessionKindRef.current === 'endless';
      const isCleanFirstTry = correct && attempts <= 1 && !usedHint;
      const isFirstPass = !learnFirstPassLoggedRef.current.has(country.id);

      let updatedIntervalLabel = '';
      if (isFirstPass) {
        learnFirstPassLoggedRef.current.add(country.id);
        const card = logSrsReview(track, country.id, correct, attempts, usedHint);
        updatedIntervalLabel = formatIntervalHours(card.intervalHours);
      } else {
        if (isCleanFirstTry) {
          const deferred = deferRequeuedCard(
            srsStoresRef.current[track],
            country.id,
            Date.now(),
            track,
          );
          if (deferred) {
            srsStoresRef.current = { ...srsStoresRef.current, [track]: deferred.store };
            setSrsStores(srsStoresRef.current);
            updatedIntervalLabel = formatIntervalHours(deferred.card.intervalHours);
          }
        }
        if (!updatedIntervalLabel) {
          const existing = srsStoresRef.current[track].cards[country.id];
          updatedIntervalLabel = existing ? formatIntervalHours(existing.intervalHours) : '1h';
        }
      }

      if (isEndless) {
        endlessRecentOutcomesRef.current = [
          ...endlessRecentOutcomesRef.current.slice(-7),
          isCleanFirstTry,
        ];
        setLearnSummaryMap((prev) => ({
          ...prev,
          [country.id]: prev[country.id] ?? {
            country,
            firstPassClean: isCleanFirstTry,
            requeuedCount: 0,
          },
        }));
      }

      setLearnAwaitingNext(true);
      setLearnLastWasCorrect(correct);
      showCountryFact(country);

      if (isCleanFirstTry) {
        learnPendingRequeueRef.current = false;
        if (isEndless) {
          setEndlessDoneCount((n) => n + 1);
        } else {
          setLearnClearedIds((prev) => {
            const next = new Set(prev);
            next.add(activeItem.stepId);
            return next;
          });
        }
        setLearnSessionColors((prev) => ({
          ...prev,
          [country.id]: prev[country.id] ?? 'correct',
        }));
        sfx.playCorrect((isEndless ? endlessDoneCount : learnClearedIds.size) + 1);
        showToast(
          'correct',
          track === 'capitals'
            ? `${country.capital} (${country.name})`
            : `${iso2ToFlag(country.iso2)} ${country.name}!`,
          activeItem.isRequeue
            ? `Locked in · Review in ${updatedIntervalLabel}`
            : `Next review in ${updatedIntervalLabel}`,
          1900,
        );
      } else if (correct) {
        if (isEndless) {
          if (!endlessRequeueRef.current.some((r) => r.country.id === country.id)) {
            endlessRequeueRef.current.push({
              country,
              stepMode: activeItem.stepMode,
              dueAtTurn: endlessTurnRef.current + 3,
            });
          }
        } else {
          learnPendingRequeueRef.current = true;
        }
        setLearnSessionColors((prev) => ({
          ...prev,
          [country.id]: attempts === 2 ? 'correct2' : 'correct3',
        }));
        setLearnSummaryMap((prev) => {
          const cur = prev[country.id] ?? { country, firstPassClean: false, requeuedCount: 0 };
          return {
            ...prev,
            [country.id]: {
              ...cur,
              firstPassClean: false,
              requeuedCount: cur.requeuedCount + 1,
            },
          };
        });
        sfx.playCorrect(1);
        showToast(
          'correct',
          track === 'capitals'
            ? `${country.capital} (${country.name})`
            : `${iso2ToFlag(country.iso2)} ${country.name}`,
          `${attempts === 2 ? '2nd try' : attempts >= 3 ? `${attempts}rd try` : 'Hint used'} · Re-queued to lock in`,
          2100,
        );
      } else {
        if (isEndless) {
          if (!endlessRequeueRef.current.some((r) => r.country.id === country.id)) {
            endlessRequeueRef.current.push({
              country,
              stepMode: activeItem.stepMode,
              dueAtTurn: endlessTurnRef.current + 3,
            });
          }
        } else {
          learnPendingRequeueRef.current = true;
        }
        setLearnSessionColors((prev) => ({
          ...prev,
          [country.id]: 'correct3',
        }));
        setLearnSummaryMap((prev) => {
          const cur = prev[country.id] ?? { country, firstPassClean: false, requeuedCount: 0 };
          return {
            ...prev,
            [country.id]: {
              ...cur,
              firstPassClean: false,
              requeuedCount: cur.requeuedCount + 1,
            },
          };
        });
        sfx.playWrong();
        globeRef.current?.flyToCountry(country.id, 800);
      }

      if (correct && autoAdvance) {
        clearTimers();
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          advanceLearnPractice();
        }, 1050);
      }
    },
    [
      logSrsReview,
      endlessDoneCount,
      learnClearedIds.size,
      showToast,
      clearTimers,
      advanceLearnPractice,
      showCountryFact,
    ],
  );

  const handleLearnTextSubmit = useCallback(
    (rawInput: string): boolean => {
      const activeItem = learnQueueRef.current[0];
      if (!activeItem || learnAwaitingNext || learnPhase !== 'practice') return false;
      const target = activeItem.country;
      const isOk =
        learnTrackRef.current === 'capitals'
          ? isCapitalMatch(rawInput, target)
          : isCountryMatch(rawInput, target);
      if (isOk) {
        const nextAttempts = learnAttemptsUsed + 1;
        setLearnAttemptsUsed(nextAttempts);
        resolveLearnPracticeItem(true, nextAttempts, learnHintLevel > 0, true);
        return true;
      }
      setLearnAttemptsUsed((a) => a + 1);
      sfx.playWrong();
      showToast('wrong', 'Not quite — try again or use a hint', undefined, 1600);
      return false;
    },
    [
      learnAwaitingNext,
      learnPhase,
      learnAttemptsUsed,
      learnHintLevel,
      resolveLearnPracticeItem,
      showToast,
    ],
  );

  const handleLearnHint = useCallback(() => {
    const activeItem = learnQueueRef.current[0];
    if (!activeItem || learnAwaitingNext) return;
    const nextLevel = Math.min(2, learnHintLevel + 1);
    setLearnHintLevel(nextLevel);
    if (activeItem.stepMode === 'pinpoint' && nextLevel === 1) {
      const preset = REGION_CAMERA_PRESETS[activeItem.country.continent];
      globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 780);
    }
  }, [learnAwaitingNext, learnHintLevel]);

  const handleLearnReveal = useCallback(() => {
    const activeItem = learnQueueRef.current[0];
    if (!activeItem || learnAwaitingNext) return;
    const target = activeItem.country;
    showToast(
      'info',
      `${iso2ToFlag(target.iso2)} ${target.name}`,
      `Capital: ${target.capital} · Re-queued for practice`,
      3000,
    );
    resolveLearnPracticeItem(false, learnAttemptsUsed + 1, true, false);
  }, [learnAwaitingNext, learnAttemptsUsed, resolveLearnPracticeItem, showToast]);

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
            const card = activeSrsStore.cards[c.id];
            const tier = getMasteryTier(card);
            const tierLabel = tier.charAt(0).toUpperCase() + tier.slice(1);
            const dueText = card
              ? ` · Review ${formatTimeUntilReview(card.nextReviewAt, nowMs)}`
              : ' · Not studied yet';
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

        if (learnPhase === 'tour') {
          if (feature.countryId && COUNTRY_BY_ID[feature.countryId]) {
            const c = COUNTRY_BY_ID[feature.countryId];
            showToast('info', `${iso2ToFlag(c.iso2)} ${c.name}`, `Capital: ${c.capital}`, 1800);
          }
          return;
        }

        const activeItem = learnPracticeQueue[0];
        if (
          learnPhase !== 'practice' ||
          !activeItem ||
          activeItem.stepMode !== 'pinpoint' ||
          learnAwaitingNext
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
          resolveLearnPracticeItem(true, nextAttempts, learnHintLevel > 0, true);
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
              `Revealing ${target.name} — re-queued for practice`,
              3000,
            );
            resolveLearnPracticeItem(false, nextAttempts, learnHintLevel > 0, false);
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
      nowMs,
      learnPracticeQueue,
      learnAwaitingNext,
      learnAttemptsUsed,
      learnHintLevel,
      resolveLearnPracticeItem,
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
        for (const c of pool) {
          const card = activeSrsStore.cards[c.id];
          const tier = getMasteryTier(card);
          if (tier === 'mastered') {
            map.set(c.id, 'correct');
          } else if (tier === 'familiar') {
            map.set(c.id, 'familiar');
          } else if (tier === 'learning') {
            map.set(c.id, isCardDue(card, nowMs) || card?.box === 0 ? 'correct3' : 'correct2');
          }
        }
        return map;
      }

      if (learnPhase === 'tour') {
        learnTourCountries.forEach((c, idx) => {
          if (idx < learnTourIndex) map.set(c.id, 'familiar');
          else if (idx === learnTourIndex) map.set(c.id, 'target');
        });
        return map;
      }

      if (endlessIntroCountry) {
        map.set(endlessIntroCountry.id, 'target');
        return map;
      }

      const activeItem = learnPracticeQueue[0];
      const pendingPinpointIds = new Set(
        learnPracticeQueue
          .filter((item) => item.stepMode === 'pinpoint')
          .map((item) => item.country.id),
      );
      for (const [cid, st] of Object.entries(learnSessionColors)) {
        const isActiveFeedback = Boolean(learnAwaitingNext && activeItem?.country.id === cid);
        if (pendingPinpointIds.has(cid) && !isActiveFeedback) continue;
        map.set(cid, st);
      }
      if (activeItem) {
        if (learnAwaitingNext && learnLastWasCorrect === false) {
          map.set(activeItem.country.id, 'missed');
        } else if (
          activeItem.stepMode === 'identify' &&
          !learnAwaitingNext &&
          learnTrack !== 'flags'
        ) {
          map.set(activeItem.country.id, 'target');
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
    nowMs,
    learnTourCountries,
    learnTourIndex,
    endlessIntroCountry,
    learnSessionColors,
    learnPracticeQueue,
    learnAwaitingNext,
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
      if (learnPhase === 'tour') {
        const c = learnTourCountries[learnTourIndex];
        return c ? makePin(c.id, c.capital) : null;
      }
      if (endlessIntroCountry) {
        return makePin(endlessIntroCountry.id, endlessIntroCountry.capital);
      }
      if (learnPhase === 'practice' && learnAwaitingNext && learnPracticeQueue[0]) {
        const c = learnPracticeQueue[0].country;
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
    learnTourCountries,
    learnTourIndex,
    endlessIntroCountry,
    learnAwaitingNext,
    learnPracticeQueue,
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
      if (learnPhase === 'hub' || learnPhase === 'complete' || learnPhase === 'tour') {
        const card = activeSrsStore.cards[c.id];
        const tier = getMasteryTier(card);
        const tierLabel = tier.charAt(0).toUpperCase() + tier.slice(1);
        const dueLabel = card ? formatTimeUntilReview(card.nextReviewAt, nowMs) : 'New';
        return {
          iso2: c.iso2,
          label: c.name,
          sub: tier === 'new' ? 'New' : `${tierLabel} · ${dueLabel}`,
        };
      }
      const stillPendingInQueue = learnPracticeQueue.some((item) => item.country.id === c.id);
      const anyStepCleared =
        learnClearedIds.has(`${c.id}:pinpoint`) || learnClearedIds.has(`${c.id}:identify`);
      if (anyStepCleared && !stillPendingInQueue) {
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
    nowMs,
    learnClearedIds,
    learnPracticeQueue,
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
      getDueCountries(COUNTRIES, srsStores.countries, nowMs).length +
      getDueCountries(COUNTRIES, srsStores.capitals, nowMs).length +
      getDueCountries(COUNTRIES, srsStores.flags, nowMs).length,
    [srsStores, nowMs],
  );

  const learnSnowballMixCount = useMemo(() => {
    if (learnPhase !== 'tour' || learnTourCountries.length === 0) return 0;
    const maxMix = Math.min(10, Math.max(5, learnTourCountries.length));
    return pickSnowballMixCountries(pool, learnTourCountries, activeSrsStore, maxMix, nowMs).length;
  }, [learnPhase, learnTourCountries, pool, activeSrsStore, nowMs]);

  const learnSessionSummary = useMemo(
    () => Object.values(learnSummaryMap),
    [learnSummaryMap],
  );

  const handleToggleTheme = useCallback(() => {
    const next = prefs.theme === 'oceanic' ? 'midnight' : 'oceanic';
    updatePref('theme', next);
    showSettingToast(
      next === 'midnight' ? 'Switched to Midnight Globe' : 'Switched to Oceanic Atlas',
    );
  }, [prefs.theme, updatePref, showSettingToast]);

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

  return (
    <main
      className={`app-shell theme-${prefs.theme}${prefs.colorblindMode ? ' colorblind-mode' : ''}`}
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
        hideSpoilerWaterLabels={
          isQuizMode(mode) ||
          mode === 'blitz' ||
          mode === 'borders' ||
          mode === 'daily' ||
          (mode === 'learn' && learnPhase === 'practice' && !endlessIntroCountry)
        }
        onCountryClick={handleGlobeCountryClick}
        onHoverChange={handleHoverChange}
      />

      {/* Floating Cartographic HUD */}
      <div className="hud-layer">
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
          recordsCount={totalSavedRecordsCount}
          onOpenRecordsModal={() => setRecordsModalOpen(true)}
          onOpenSettingsModal={() => setSettingsModalOpen(true)}
          srsDueCount={globalSrsDueCount}
          dailyCompletedToday={daily.dailyCompletedToday}
          theme={prefs.theme}
          onToggleTheme={handleToggleTheme}
          soundEnabled={prefs.soundEnabled}
          onToggleSound={handleToggleSound}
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
            onReplayPractice={() => daily.startDailySession(true)}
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
            onRecenter={() => borders.recenterBorders(prefs.bordersSubMode)}
            onNextChallenge={() => borders.startBordersRound(prefs.bordersSubMode, pool)}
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

        {/* Multi-Track Learn / Spaced Repetition Mode */}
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
              lastLearnBatchIdsRef.current = new Set();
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
                  ? 'Recall set to Mix (Both)'
                  : style === 'pinpoint'
                    ? 'Recall set to Globe click only'
                    : 'Recall set to Typing only',
              );
            }}
            batchSize={prefs.learnBatchSize}
            onBatchSizeChange={(sz) => {
              updatePref('learnBatchSize', sz);
              showSettingToast(sz === 'all' ? 'Batch size set to All' : `Batch size set to ${sz}`);
            }}
            snowballMix={prefs.learnSnowballMix}
            onSnowballMixChange={(enabled) => {
              updatePref('learnSnowballMix', enabled);
              showSettingToast(
                enabled
                  ? 'Snowball mix enabled (blends known cards)'
                  : 'Snowball mix disabled (new cards only)',
              );
            }}
            drillFilter={prefs.learnDrillFilter}
            onDrillFilterChange={(filter) => {
              updatePref('learnDrillFilter', filter);
              showSettingToast(
                filter === 'all-learned'
                  ? 'Drill filter: All learned'
                  : `Drill filter: ${filter.charAt(0).toUpperCase() + filter.slice(1)}`,
              );
            }}
            sessionTitle={learnSessionTitle}
            sessionKind={learnSessionKind}
            tourCountries={learnTourCountries}
            tourIndex={learnTourIndex}
            snowballMixCount={learnSnowballMixCount}
            onTourPrev={handleLearnTourPrev}
            onTourNext={handleLearnTourNext}
            onTourMarkKnown={handleLearnTourMarkKnown}
            onTourStartPractice={handleLearnTourStartPractice}
            endlessIntroCountry={endlessIntroCountry}
            endlessReason={endlessReason}
            endlessNewCount={endlessNewCount}
            onStartSmartEndless={startSmartEndless}
            onEndlessIntroContinue={handleEndlessIntroContinue}
            onEndlessIntroMarkKnown={handleEndlessIntroMarkKnown}
            onFinishEndless={handleFinishEndless}
            activeStepMode={learnPracticeQueue[0]?.stepMode ?? 'pinpoint'}
            currentTarget={learnPracticeQueue[0]?.country ?? null}
            clearedCount={learnSessionKind === 'endless' ? endlessDoneCount : learnClearedIds.size}
            totalBatchCount={learnBatchTotal}
            isRequeuedItem={Boolean(learnPracticeQueue[0]?.isRequeue)}
            attemptsUsed={learnAttemptsUsed}
            maxAttempts={MAX_PINPOINT_ATTEMPTS}
            hintLevel={learnHintLevel}
            awaitingNext={learnAwaitingNext}
            wasCorrect={learnLastWasCorrect}
            feedback={feedback}
            onSubmitText={handleLearnTextSubmit}
            onRequestHint={handleLearnHint}
            onRevealOrSkip={handleLearnReveal}
            onNextPracticeItem={advanceLearnPractice}
            onRecenterTarget={() => {
              const t = learnPracticeQueue[0]?.country;
              if (t) globeRef.current?.flyToCountry(t.id, 650);
            }}
            sessionSummary={learnSessionSummary}
            onStartNextLesson={(cluster) => startLearnLesson(cluster)}
            onStartDueReview={(cluster) => startLearnDueReview(cluster)}
            onStartDrillKnown={(filter) => startLearnDrillKnown(filter)}
            onStartTroubleSpots={startLearnTroubleSpots}
            onPreviewCluster={(cluster) => {
              const cam = computeCameraForCountries(cluster.countries, dataset);
              globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 720);
            }}
            onExitSession={() => {
              clearTimers();
              setLearnPhase('hub');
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
              lastLearnBatchIdsRef.current = new Set();
              setSrsStores(srsStoresRef.current);
              showToast('info', `${track} spaced repetition deck reset`, undefined, 2000);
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
              learnPhase === 'tour' ||
              Boolean(endlessIntroCountry) ||
              (learnPhase === 'practice' && learnAwaitingNext && learnLastWasCorrect === false))
          ) &&
          !(isQuizMode(mode) && !awaitingNext && currentTarget?.id === activeFact.country.id) &&
          !(
            mode === 'daily' &&
            !daily.awaitingNext &&
            daily.currentQuestion?.country.id === activeFact.country.id
          ) &&
          !(
            mode === 'learn' &&
            learnPhase === 'practice' &&
            !learnAwaitingNext &&
            learnPracticeQueue[0]?.country.id === activeFact.country.id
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
          showMicrostateDots={prefs.showMicrostateDots}
          onToggleMicrostateDots={() => {
            const next = !prefs.showMicrostateDots;
            updatePref('showMicrostateDots', next);
            showSettingToast(
              next ? 'Showing microstate locator rings' : 'Hiding microstate locator rings',
            );
          }}
          showWaterLabels={prefs.showWaterLabels}
          onToggleWaterLabels={() => {
            const next = !prefs.showWaterLabels;
            updatePref('showWaterLabels', next);
            showSettingToast(
              next ? 'Showing bodies of water labels' : 'Hiding bodies of water labels',
            );
          }}
          showLabelsToggle={mode === 'explore'}
          labelsEnabled={prefs.exploreLabelsEnabled}
          onToggleLabels={() => {
            const next = !prefs.exploreLabelsEnabled;
            updatePref('exploreLabelsEnabled', next);
            showSettingToast(next ? 'Showing country labels' : 'Hiding country labels');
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

        {/* Settings, Accessibility & Backup Modal */}
        {settingsModalOpen && (
          <Suspense fallback={null}>
            <BackupModal
              theme={prefs.theme}
              onToggleTheme={handleToggleTheme}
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
              onImportSuccess={handleImportBackup}
              onClose={() => setSettingsModalOpen(false)}
            />
          </Suspense>
        )}
      </div>

      {/* Crisp Spoiler-Free Hover Tooltip (positioned imperatively via translate3d) */}
      {tooltipContent && (
        <div ref={tooltipRef} className="globe-tooltip">
          {tooltipContent.iso2 && <CountryFlag iso2={tooltipContent.iso2} size="xs" />}
          <span>{tooltipContent.label}</span>
          {tooltipContent.sub && (
            <span className="globe-tooltip-sub">· {tooltipContent.sub}</span>
          )}
        </div>
      )}
    </main>
  );
}
