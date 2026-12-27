import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BlitzHud } from './components/BlitzHud';
import { ExploreHud } from './components/ExploreHud';
import {
  FactCard,
  pickRandomCountryFact,
  type ActiveCountryFact,
} from './components/FactCard';
import { GlobeControls } from './components/GlobeControls';
import {
  LearnHud,
  type LearnPhase,
  type LearnSessionSummaryItem,
} from './components/LearnHud';
import { ListsModal, type SessionSnapshot } from './components/ListsModal';
import { QuizHud } from './components/QuizHud';
import { RecordsModal } from './components/RecordsModal';
import { SummaryModal } from './components/SummaryModal';
import { TopBar } from './components/TopBar';
import {
  COUNTRIES,
  COUNTRY_BY_ID,
  isCapitalMatch,
  isCountryMatch,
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
import {
  computeCameraForCountries,
  loadCustomLists,
  saveCustomLists,
  type CustomList,
} from './game/customLists';
import {
  clearPersonalRecords,
  getBlitzRecordKey,
  getQuizRecordKey,
  loadPersonalRecords,
  recordBlitzCompletion,
  recordQuizCompletion,
  type PersonalRecordsStore,
} from './game/records';
import {
  applySrsReview,
  clearSrsStore,
  deferRequeuedCard,
  formatIntervalHours,
  formatTimeUntilReview,
  getDueCountries,
  getMasteryTier,
  isCardDue,
  loadSrsStore,
  markCountryAsKnown,
  pickDrillKnownBatch,
  pickNextEndlessCard,
  pickNextLearnBatch,
  pickSnowballMixCountries,
  qualityFromAttempt,
  type DrillFilter,
  type EndlessPickReason,
  type LearnBatchSize,
  type LearnRecallStyle,
  type SrsStore,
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
  type CapitalsSubMode,
  type FeedbackMessage,
  type GameMode,
  type PoolSelection,
  type QuizQuestionResult,
  type RoundLength,
} from './game/types';
import { GlobeCanvas, type GlobeCanvasHandle } from './globe/GlobeCanvas';
import type { CountryState, GlobeHoverEvent, GlobeTheme } from './globe/GlobeEngine';
import {
  compassDirection,
  geoDistanceKm,
  getWorldGeoDataset,
  type GlobeFeature,
} from './globe/geoData';
import { sfx } from './utils/sound';

const MAX_PINPOINT_ATTEMPTS = 3;

export default function App() {
  const globeRef = useRef<GlobeCanvasHandle | null>(null);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);
  const feedbackIdRef = useRef(1);

  const dataset = useMemo(() => getWorldGeoDataset(), []);

  // Global settings & custom lists
  const [mode, setMode] = useState<GameMode>('learn');
  const [customLists, setCustomLists] = useState<CustomList[]>(() => loadCustomLists());
  const [poolSelection, setPoolSelection] = useState<PoolSelection>('World');
  const [listsModalOpen, setListsModalOpen] = useState(false);
  const [listsModalDraft, setListsModalDraft] = useState<{
    name: string;
    countryIds: string[];
  } | null>(null);
  const [records, setRecords] = useState<PersonalRecordsStore>(() => loadPersonalRecords());
  const [recordsModalOpen, setRecordsModalOpen] = useState(false);
  const [lastQuizRecordBadges, setLastQuizRecordBadges] = useState<string[]>([]);
  const [lastBlitzRecordBadges, setLastBlitzRecordBadges] = useState<string[]>([]);
  const [isCustomDrillRound, setIsCustomDrillRound] = useState(false);
  const quizRecordedRef = useRef(false);
  const blitzRecordedRef = useRef(false);

  const [theme, setTheme] = useState<GlobeTheme>('oceanic');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showMicrostateDots, setShowMicrostateDots] = useState(true);
  const [showWaterLabels, setShowWaterLabels] = useState(true);
  const [capitalsSubMode, setCapitalsSubMode] = useState<CapitalsSubMode>('name-capital');
  const [roundLength, setRoundLength] = useState<RoundLength>(10);

  // Hover state for tooltip
  const [hoverInfo, setHoverInfo] = useState<GlobeHoverEvent>({
    feature: null,
    clientX: 0,
    clientY: 0,
  });

  // Shared feedback toast, setting change toast, & post-guess country fact card
  const [feedback, setFeedback] = useState<FeedbackMessage | null>(null);
  const [settingToast, setSettingToast] = useState<{ id: number; text: string } | null>(null);
  const settingToastTimerRef = useRef<number | null>(null);
  const settingToastIdRef = useRef(1);
  const [activeFact, setActiveFact] = useState<ActiveCountryFact | null>(null);
  const factIdRef = useRef(1);

  // ==================== QUIZ STATE (Pinpoint / Identify / Capitals) ====================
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
  const [blitzDuration, setBlitzDuration] = useState<BlitzDuration>(0);
  const [blitzFoundIds, setBlitzFoundIds] = useState<Set<string>>(() => new Set());
  const [blitzStarted, setBlitzStarted] = useState(false);
  const [blitzElapsed, setBlitzElapsed] = useState(0);
  const [blitzFinished, setBlitzFinished] = useState(false);
  const [blitzAutoPan, setBlitzAutoPan] = useState(true);

  // ==================== EXPLORE STATE ====================
  const [exploreEntity, setExploreEntity] = useState<ExploreEntity | null>(null);
  const [exploreLabelsEnabled, setExploreLabelsEnabled] = useState(true);

  // ==================== LEARN / SPACED REPETITION STATE ====================
  const [srsStore, setSrsStore] = useState<SrsStore>(() => loadSrsStore());
  const srsStoreRef = useRef(srsStore);
  srsStoreRef.current = srsStore;
  const lastLearnBatchIdsRef = useRef<Set<string>>(new Set());
  const [learnPhase, setLearnPhase] = useState<LearnPhase>('hub');
  const [learnRecallStyle, setLearnRecallStyle] = useState<LearnRecallStyle>('mixed');
  const [learnBatchSize, setLearnBatchSize] = useState<LearnBatchSize>(5);
  const [learnSnowballMix, setLearnSnowballMix] = useState<boolean>(true);
  const [learnDrillFilter, setLearnDrillFilter] = useState<DrillFilter>('all-learned');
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

  // Persist custom lists whenever they change
  useEffect(() => {
    saveCustomLists(customLists);
  }, [customLists]);

  // Track mobile virtual keyboard height so the bottom typing dock floats smoothly above it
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
    const fact = pickRandomCountryFact(country.iso2);
    if (!fact) return;
    setActiveFact({
      id: ++factIdRef.current,
      country,
      fact,
    });
  }, []);

  const cycleActiveFact = useCallback(() => {
    setActiveFact((prev) => {
      if (!prev) return null;
      const nextFact = pickRandomCountryFact(prev.country.iso2, prev.fact.text);
      if (!nextFact) return prev;
      return {
        id: ++factIdRef.current,
        country: prev.country,
        fact: nextFact,
      };
    });
  }, []);

  // Initialize / restart a quiz round
  const startQuizRound = useCallback(
    (
      nextMode: GameMode,
      nextSel: PoolSelection,
      nextRoundLen: RoundLength,
      nextCapSub: CapitalsSubMode,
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

      // Frame the globe appropriately for the first question
      if (nextQueue.length > 0) {
        const shouldFocusTarget =
          nextMode === 'identify' || (nextMode === 'capitals' && nextCapSub === 'name-capital');
        if (shouldFocusTarget) {
          setTimeout(() => globeRef.current?.flyToCountry(nextQueue[0].id, 800), 60);
        } else {
          const preset = customPool
            ? computeCameraForCountries(customPool, dataset)
            : getCameraForSelection(nextSel, listsOverride);
          setTimeout(() => globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 750), 60);
        }
      }
    },
    [clearTimers, customLists, dataset, getCameraForSelection],
  );

  // Initialize / restart Blitz mode
  const resetBlitz = useCallback(
    (
      nextSel: PoolSelection = poolSelection,
      nextDuration: BlitzDuration = blitzDuration,
      listsOverride: CustomList[] = customLists,
    ) => {
      setBlitzDuration(nextDuration);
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
    [poolSelection, blitzDuration, customLists, getCameraForSelection],
  );

  // Frame the globe on initial mount (defaults to Learn mode)
  useEffect(() => {
    const preset = REGION_CAMERA_PRESETS.World;
    setTimeout(() => globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 750), 60);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Blitz timer interval
  useEffect(() => {
    if (mode !== 'blitz' || !blitzStarted || blitzFinished) return;
    const id = window.setInterval(() => {
      setBlitzElapsed((prev) => {
        const next = prev + 1;
        if (blitzDuration > 0 && next >= blitzDuration) {
          setBlitzFinished(true);
          sfx.playComplete();
          return blitzDuration;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, blitzStarted, blitzFinished, blitzDuration]);

  // Sync sound setting
  useEffect(() => {
    sfx.enabled = soundEnabled;
  }, [soundEnabled]);

  // Persist Quiz Personal Record when a standard/list round completes
  useEffect(() => {
    if (!quizComplete || quizRecordedRef.current) return;
    if (mode !== 'pinpoint' && mode !== 'identify' && mode !== 'capitals') return;
    if (results.length === 0 || isCustomDrillRound) return;

    quizRecordedRef.current = true;
    const correctCount = results.filter((r) => r.correct).length;
    const firstTryCount = results.filter((r) => r.correct && r.attempts === 1).length;

    setRecords((prev) => {
      const outcome = recordQuizCompletion(prev, {
        mode,
        capitalsSubMode: mode === 'capitals' ? capitalsSubMode : undefined,
        selection: poolSelection,
        selectionLabel,
        roundLength,
        score,
        correctCount,
        firstTryCount,
        totalCount: results.length,
        bestStreak,
        elapsedSeconds: quizElapsed,
      });
      setLastQuizRecordBadges(outcome.badges);
      return outcome.store;
    });
  }, [
    quizComplete,
    mode,
    results,
    isCustomDrillRound,
    capitalsSubMode,
    poolSelection,
    selectionLabel,
    roundLength,
    score,
    bestStreak,
    quizElapsed,
  ]);

  // Persist Blitz / Name All Personal Record when a session ends
  useEffect(() => {
    if (!blitzFinished || blitzRecordedRef.current || mode !== 'blitz') return;
    if (blitzFoundIds.size === 0 || pool.length === 0) return;

    blitzRecordedRef.current = true;
    setRecords((prev) => {
      const outcome = recordBlitzCompletion(prev, {
        selection: poolSelection,
        selectionLabel,
        duration: blitzDuration,
        foundCount: blitzFoundIds.size,
        totalCount: pool.length,
        elapsedSeconds: blitzElapsed,
      });
      setLastBlitzRecordBadges(outcome.badges);
      return outcome.store;
    });
  }, [
    blitzFinished,
    mode,
    blitzFoundIds,
    pool.length,
    poolSelection,
    selectionLabel,
    blitzDuration,
    blitzElapsed,
  ]);

  // Handle Mode switch
  const handleModeChange = useCallback(
    (nextMode: GameMode) => {
      if (nextMode === mode) return;
      clearTimers();
      setMode(nextMode);
      setFeedback(null);
      setActiveFact(null);

      if (nextMode === 'pinpoint' || nextMode === 'identify' || nextMode === 'capitals') {
        startQuizRound(nextMode, poolSelection, roundLength, capitalsSubMode);
      } else if (nextMode === 'blitz') {
        resetBlitz(poolSelection, blitzDuration);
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
      roundLength,
      capitalsSubMode,
      blitzDuration,
      customLists,
      clearTimers,
      startQuizRound,
      resetBlitz,
      getCameraForSelection,
    ],
  );

  // Handle Region / Custom List selection switch
  const handleSelectionChange = useCallback(
    (nextSel: PoolSelection, listsOverride: CustomList[] = customLists) => {
      setPoolSelection(nextSel);
      // When switching to a custom list, default to practicing 'all' countries in that list if <= 30
      const nextPool = getPoolForSelection(nextSel, listsOverride);
      const effectiveLen =
        isCustomListSelection(nextSel) && nextPool.length <= 30 ? 'all' : roundLength;
      if (effectiveLen !== roundLength && isCustomListSelection(nextSel)) {
        setRoundLength(effectiveLen);
      }

      if (mode === 'pinpoint' || mode === 'identify' || mode === 'capitals') {
        startQuizRound(mode, nextSel, effectiveLen, capitalsSubMode, listsOverride);
      } else if (mode === 'blitz') {
        resetBlitz(nextSel, blitzDuration, listsOverride);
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
      roundLength,
      capitalsSubMode,
      blitzDuration,
      customLists,
      startQuizRound,
      resetBlitz,
      getCameraForSelection,
    ],
  );

  const handleCapitalsSubModeChange = useCallback(
    (sub: CapitalsSubMode) => {
      setCapitalsSubMode(sub);
      startQuizRound('capitals', poolSelection, roundLength, sub);
    },
    [poolSelection, roundLength, startQuizRound],
  );

  const handleRoundLengthChange = useCallback(
    (len: RoundLength) => {
      setRoundLength(len);
      if (mode === 'pinpoint' || mode === 'identify' || mode === 'capitals') {
        startQuizRound(mode, poolSelection, len, capitalsSubMode);
      }
    },
    [mode, poolSelection, capitalsSubMode, startQuizRound],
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
      targetMode?: Extract<GameMode, 'pinpoint' | 'identify' | 'capitals' | 'blitz'>,
      savedList?: CustomList,
    ) => {
      const nextSel: PoolSelection = `list:${listId}`;
      const nextMode =
        targetMode ?? (mode === 'explore' || mode === 'learn' ? 'pinpoint' : mode);
      const nextLists = savedList
        ? customLists.some((l) => l.id === savedList.id)
          ? customLists.map((l) => (l.id === savedList.id ? savedList : l))
          : [savedList, ...customLists]
        : customLists;
      const list = nextLists.find((l) => l.id === listId);
      const nextLen: RoundLength =
        list && list.countryIds.length <= 30 ? 'all' : roundLength;

      setPoolSelection(nextSel);
      setMode(nextMode);
      if (nextLen !== roundLength) setRoundLength(nextLen);

      if (nextMode === 'blitz') {
        resetBlitz(nextSel, blitzDuration, nextLists);
      } else {
        startQuizRound(nextMode, nextSel, nextLen, capitalsSubMode, nextLists);
      }
    },
    [mode, customLists, roundLength, blitzDuration, capitalsSubMode, resetBlitz, startQuizRound],
  );

  const handleToggleCountryInList = useCallback(
    (listId: string, countryId: string) => {
      const cName = COUNTRY_BY_ID[countryId]?.name ?? 'Country';
      setCustomLists((prev) =>
        prev.map((l) => {
          if (l.id !== listId) return l;
          const exists = l.countryIds.includes(countryId);
          const nextIds = exists
            ? l.countryIds.filter((id) => id !== countryId)
            : [...l.countryIds, countryId];
          showToast(
            'info',
            exists ? `Removed ${cName} from "${l.name}"` : `Added ${cName} to "${l.name}"`,
            undefined,
            1600,
          );
          return { ...l, countryIds: nextIds, updatedAt: Date.now() };
        }),
      );
    },
    [showToast],
  );

  // Build contextual session snapshots for ListsModal ("Capture from current mode")
  const sessionSnapshots = useMemo<SessionSnapshot[]>(() => {
    const snaps: SessionSnapshot[] = [];

    if (mode === 'pinpoint' || mode === 'identify' || mode === 'capitals') {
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
  }, [mode, results, queue, selectionLabel, pool, blitzFoundIds, blitzFinished, exploreEntity]);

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
      mode === 'identify' || (mode === 'capitals' && capitalsSubMode === 'name-capital');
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
    capitalsSubMode,
    getCameraForSelection,
  ]);

  // Record a quiz outcome (solved or missed)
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

      if (correct) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        setBestStreak((b) => Math.max(b, nextStreak));
        const basePts =
          attempts === 1 && !usedHint ? 100 : attempts === 1 ? 75 : attempts === 2 ? 60 : 40;
        const streakBonus = Math.min(50, (nextStreak - 1) * 10);
        setScore((s) => s + basePts + streakBonus);
        sfx.playCorrect(nextStreak);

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
    [currentTarget, streak, clearTimers, advanceQuiz, showCountryFact],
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

      const store = srsStoreRef.current;
      let q: {
        stepId: string;
        country: CountryMeta;
        isRequeue: boolean;
        stepMode: 'pinpoint' | 'identify';
      }[] = [];

      if (learnRecallStyle === 'pinpoint') {
        q = shuffleArray(countries).map((c) => ({
          stepId: `${c.id}:pinpoint`,
          country: c,
          isRequeue: false,
          stepMode: 'pinpoint' as const,
        }));
      } else if (learnRecallStyle === 'identify') {
        q = shuffleArray(countries).map((c) => ({
          stepId: `${c.id}:identify`,
          country: c,
          isRequeue: false,
          stepMode: 'identify' as const,
        }));
      } else if (kind === 'lesson') {
        // Two-stage mastery for fresh guided lessons:
        // Stage 1: Pinpoint each country on the globe -> Stage 2: Globe flies to each country and asks you to name it!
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
        // Snowball / Review / Drill in Mix mode: combine both Pinpoint and Name It (Identify),
        // favoring Identify for Familiar+ (box >= 2) while guaranteeing at least half are Name It!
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
      if (first.stepMode === 'identify') {
        setTimeout(() => globeRef.current?.flyToCountry(first.country.id, 780), 50);
      } else {
        const cam = computeCameraForCountries(countries, dataset);
        setTimeout(() => globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 760), 50);
      }
    },
    [clearTimers, learnRecallStyle, dataset],
  );

  const startLearnLesson = useCallback(
    (cluster?: SubregionCluster) => {
      clearTimers();
      const latestStore = srsStoreRef.current;

      // If continuing without an explicit cluster click, only stay inside learnActiveCluster
      // while it still has unseen countries; otherwise advance cleanly to the full active pool!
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
        learnBatchSize === 'all'
          ? effectiveCluster
            ? effectiveCluster.countries.length
            : 20
          : learnBatchSize;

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
    [clearTimers, learnActiveCluster, learnBatchSize, pool, dataset, selectionLabel],
  );

  const startLearnDueReview = useCallback(
    (cluster?: SubregionCluster) => {
      const sourcePool = cluster ? cluster.countries : pool;
      const allDue = getDueCountries(sourcePool, srsStoreRef.current);
      const due = learnBatchSize === 'all' ? allDue : allDue.slice(0, learnBatchSize);
      if (due.length === 0) {
        showToast('info', 'All caught up — no cards due right now!', undefined, 2200);
        return;
      }
      setLearnActiveCluster(cluster ?? null);
      setLearnSummaryMap({});
      const title = cluster ? `${cluster.name} Review` : `${selectionLabel} Review`;
      startLearnPracticeBatch(due, 'review', title);
    },
    [pool, learnBatchSize, selectionLabel, showToast, startLearnPracticeBatch],
  );

  const startLearnDrillKnown = useCallback(
    (filterOverride?: DrillFilter) => {
      const activeFilter = filterOverride ?? learnDrillFilter;
      const batch = pickDrillKnownBatch(
        pool,
        srsStoreRef.current,
        activeFilter,
        learnBatchSize,
        Date.now(),
        lastLearnBatchIdsRef.current,
      );
      if (batch.length === 0) {
        showToast('info', 'No learned countries match that filter yet', undefined, 2000);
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
    [pool, learnDrillFilter, learnBatchSize, selectionLabel, showToast, startLearnPracticeBatch],
  );

  const handleLearnTourStartPractice = useCallback(
    (includeKnownMix: boolean) => {
      if (!includeKnownMix) {
        startLearnPracticeBatch(learnTourCountries, 'lesson');
        return;
      }
      const maxMix = Math.min(10, Math.max(5, learnTourCountries.length));
      const mix = pickSnowballMixCountries(pool, learnTourCountries, srsStoreRef.current, maxMix);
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
    setLearnTourIndex((idx) => {
      const next = Math.max(0, idx - 1);
      const target = learnTourCountries[next];
      if (target) globeRef.current?.flyToCountry(target.id, 680);
      return next;
    });
  }, [learnTourCountries]);

  const handleLearnTourNext = useCallback(() => {
    setLearnTourIndex((idx) => {
      const next = Math.min(learnTourCountries.length - 1, idx + 1);
      const target = learnTourCountries[next];
      if (target) globeRef.current?.flyToCountry(target.id, 680);
      return next;
    });
  }, [learnTourCountries]);

  const handleLearnTourMarkKnown = useCallback(
    (country: CountryMeta) => {
      const { store, card } = markCountryAsKnown(srsStoreRef.current, country.id);
      srsStoreRef.current = store;
      setSrsStore(store);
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

      setLearnAttemptsUsed(0);
      setLearnHintLevel(0);
      setLearnAwaitingNext(false);
      setLearnLastWasCorrect(null);
      setLearnSessionColors({});

      // 1. Check if any missed/multi-try country in this endless run is ready for retry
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
        if (retry.stepMode === 'identify') {
          globeRef.current?.flyToCountry(retry.country.id, 740);
        } else if (prevWasZoomedIn) {
          const preset = getCameraForSelection(poolSelection, customLists);
          globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 740);
        }
        return;
      }

      // 2. Ask the intelligent scheduler for the next due / new / reinforce card
      const pick = pickNextEndlessCard({
        pool,
        store: srsStoreRef.current,
        dataset,
        recallStyle: learnRecallStyle,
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

      if (pick.stepMode === 'identify') {
        globeRef.current?.flyToCountry(pick.country.id, 740);
      } else if (prevWasZoomedIn || turn === 1) {
        const preset = getCameraForSelection(poolSelection, customLists);
        globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 740);
      }
    },
    [clearTimers, pool, dataset, learnRecallStyle, poolSelection, customLists, getCameraForSelection],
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

    if (pending.stepMode === 'pinpoint') {
      // Pull camera out to continent/selection view so locating the country tests real spatial memory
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
      const { store, card } = markCountryAsKnown(srsStoreRef.current, country.id);
      srsStoreRef.current = store;
      setSrsStore(store);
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

    const nextQueue = shouldRequeue
      ? [...rest, { ...current, isRequeue: true }]
      : rest;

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
    if (nextItem.stepMode === 'identify') {
      globeRef.current?.flyToCountry(nextItem.country.id, 740);
    } else if (current.stepMode === 'identify') {
      // Smoothly pull back to frame the batch/region when transitioning from Identify -> Pinpoint
      const batchCountries = learnBatchCountriesRef.current;
      const cam =
        batchCountries.length > 0 && batchCountries.length < COUNTRIES.length
          ? computeCameraForCountries(batchCountries, dataset)
          : getCameraForSelection(poolSelection, customLists);
      globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 740);
    }
  }, [clearTimers, loadNextEndlessStep, learnActiveCluster, pool, dataset, poolSelection, customLists, getCameraForSelection]);

  const resolveLearnPracticeItem = useCallback(
    (correct: boolean, attempts: number, usedHint: boolean, autoAdvance: boolean) => {
      const activeItem = learnQueueRef.current[0];
      if (!activeItem) return;
      const country = activeItem.country;
      const isEndless = learnSessionKindRef.current === 'endless';
      const isCleanFirstTry = correct && attempts <= 1 && !usedHint;
      const isFirstPass = !learnFirstPassLoggedRef.current.has(country.id);

      let updatedIntervalLabel = '';
      if (isFirstPass) {
        learnFirstPassLoggedRef.current.add(country.id);
        const quality = qualityFromAttempt(correct, attempts, usedHint);
        const { store, card } = applySrsReview(srsStoreRef.current, country.id, quality);
        srsStoreRef.current = store;
        setSrsStore(store);
        updatedIntervalLabel = formatIntervalHours(card.intervalHours);
      } else {
        // Re-queued retry locked in cleanly: defer 1h so it doesn't immediately show as overdue
        if (isCleanFirstTry) {
          const deferred = deferRequeuedCard(srsStoreRef.current, country.id);
          if (deferred) {
            srsStoreRef.current = deferred.store;
            setSrsStore(deferred.store);
            updatedIntervalLabel = formatIntervalHours(deferred.card.intervalHours);
          }
        }
        if (!updatedIntervalLabel) {
          const existing = srsStoreRef.current.cards[country.id];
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
          `${iso2ToFlag(country.iso2)} ${country.name}!`,
          activeItem.isRequeue
            ? `Locked in · Review in ${updatedIntervalLabel}`
            : `Next review in ${updatedIntervalLabel}`,
          1900,
        );
      } else if (correct) {
        // Solved on 2nd/3rd try or with hint: mark amber/orange & re-queue so learner nails it clean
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
          `${iso2ToFlag(country.iso2)} ${country.name}`,
          `${attempts === 2 ? '2nd try' : attempts >= 3 ? `${attempts}rd try` : 'Hint used'} · Re-queued to lock in`,
          2100,
        );
      } else {
        // Missed / revealed: re-queue & fly to country so user sees its location clearly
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
    [srsStore, endlessDoneCount, learnClearedIds.size, showToast, clearTimers, advanceLearnPractice, showCountryFact],
  );

  const handleLearnTextSubmit = useCallback(
    (rawInput: string): boolean => {
      const activeItem = learnQueueRef.current[0];
      if (!activeItem || learnAwaitingNext || learnPhase !== 'practice') return false;
      const target = activeItem.country;
      if (isCountryMatch(rawInput, target)) {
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
    [learnAwaitingNext, learnPhase, learnAttemptsUsed, learnHintLevel, resolveLearnPracticeItem, showToast],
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

      // LEARN MODE
      if (mode === 'learn') {
        if (learnPhase === 'hub' || learnPhase === 'complete') {
          if (feature.countryId && COUNTRY_BY_ID[feature.countryId]) {
            const c = COUNTRY_BY_ID[feature.countryId];
            const card = srsStore.cards[c.id];
            const tier = getMasteryTier(card);
            const tierLabel = tier.charAt(0).toUpperCase() + tier.slice(1);
            const dueText = card ? ` · Review ${formatTimeUntilReview(card.nextReviewAt)}` : ' · Not studied yet';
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

        // LEARN PRACTICE (Pinpoint step)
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

      // BLITZ MODE: clicking a country shows its name ONLY if already found or finished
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

      // QUIZ CLICK MODES (Pinpoint OR Capitals -> Find on Globe)
      const isClickQuiz =
        (mode === 'pinpoint' || (mode === 'capitals' && capitalsSubMode === 'find-globe')) &&
        !quizComplete &&
        !awaitingNext &&
        currentTarget !== null;

      if (!isClickQuiz || !currentTarget) return;

      // Non-sovereign territory clicked (e.g. French Guiana, Greenland): helpful message without strike!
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
      capitalsSubMode,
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
      srsStore,
      learnPracticeQueue,
      learnAwaitingNext,
      learnAttemptsUsed,
      learnHintLevel,
      resolveLearnPracticeItem,
    ],
  );

  // Handle text submission in Identify or Capitals (Name Capital)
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
      (mode === 'pinpoint' || (mode === 'capitals' && capitalsSubMode === 'find-globe')) &&
      nextLevel === 1
    ) {
      const preset = REGION_CAMERA_PRESETS[currentTarget.continent];
      globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 780);
    }
  }, [currentTarget, awaitingNext, hintLevel, mode, capitalsSubMode]);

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

  // ==================== BLITZ HANDLERS ====================
  const registerBlitzMatch = useCallback(
    (country: CountryMeta) => {
      if (!blitzStarted) setBlitzStarted(true);
      setBlitzFoundIds((prev) => {
        if (prev.has(country.id)) return prev;
        const next = new Set(prev);
        next.add(country.id);

        if (next.size >= pool.length) {
          setBlitzFinished(true);
          sfx.playComplete();
        } else {
          sfx.playCorrect(Math.min(next.size, 8));
        }
        return next;
      });

      showToast(
        'correct',
        `${iso2ToFlag(country.iso2)} ${country.name}`,
        `${country.capital} · ${country.continent}`,
        1800,
      );
      showCountryFact(country);

      if (blitzAutoPan) {
        globeRef.current?.panToFeatureIfOutOfView(country.id, 620);
      }
    },
    [blitzStarted, pool.length, blitzAutoPan, showToast, showCountryFact],
  );

  const handleBlitzInputChange = useCallback(
    (value: string): boolean => {
      if (blitzFinished) return false;
      if (!blitzStarted && value.trim().length > 0) {
        setBlitzStarted(true);
      }
      const exact = matchCountryExact(value, pool, blitzFoundIds);
      if (exact) {
        registerBlitzMatch(exact);
        return true;
      }
      return false;
    },
    [blitzFinished, blitzStarted, pool, blitzFoundIds, registerBlitzMatch],
  );

  const handleBlitzSubmit = useCallback(
    (value: string): boolean => {
      if (blitzFinished) return false;
      if (!blitzStarted && value.trim().length > 0) {
        setBlitzStarted(true);
      }

      const alreadyFound = matchCountryExact(value, pool);
      if (alreadyFound && blitzFoundIds.has(alreadyFound.id)) {
        showToast('info', `${alreadyFound.name} is already on your map!`, undefined, 1500);
        if (blitzAutoPan) globeRef.current?.panToFeatureIfOutOfView(alreadyFound.id, 550);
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
    [blitzFinished, blitzStarted, pool, blitzFoundIds, blitzAutoPan, registerBlitzMatch, showToast],
  );

  // ==================== BUILD 3D GLOBE COLOR STATES ====================
  const countryStates = useMemo<Map<string, CountryState>>(() => {
    const map = new Map<string, CountryState>();

    // Dim out-of-pool countries when a specific continent OR custom practice list is active
    if (poolSelection !== 'World' && mode !== 'explore') {
      for (const c of COUNTRIES) {
        if (!poolIdSet.has(c.id)) {
          map.set(c.id, 'dimmed');
        }
      }
    }

    if (mode === 'explore') {
      if (exploreEntity) {
        map.set(exploreEntity.featureKey, 'selected');
      }
      return map;
    }

    if (mode === 'learn') {
      if (learnPhase === 'hub' || learnPhase === 'complete') {
        const now = Date.now();
        for (const c of pool) {
          const card = srsStore.cards[c.id];
          const tier = getMasteryTier(card);
          if (tier === 'mastered') {
            map.set(c.id, 'correct');
          } else if (tier === 'familiar') {
            map.set(c.id, 'familiar');
          } else if (tier === 'learning') {
            map.set(c.id, isCardDue(card, now) || card?.box === 0 ? 'correct3' : 'correct2');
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

      // Smart Endless inline New Country Intro card: spotlight the newly unlocked country
      if (endlessIntroCountry) {
        map.set(endlessIntroCountry.id, 'target');
        return map;
      }

      // Learn practice phase: keep countries uncolored while they still have a pending Pinpoint step
      // (so retries aren't given away in yellow/orange), while still showing the brief feedback flash right after answering.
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
        } else if (activeItem.stepMode === 'identify' && !learnAwaitingNext) {
          map.set(activeItem.country.id, 'target');
        }
      }
      return map;
    }

    if (mode === 'blitz') {
      for (const id of blitzFoundIds) {
        map.set(id, 'correct');
      }
      if (blitzFinished) {
        for (const c of pool) {
          if (!blitzFoundIds.has(c.id)) {
            map.set(c.id, 'missed');
          }
        }
      }
      return map;
    }

    // Quiz modes (Pinpoint / Identify / Capitals): color-grade solved countries by attempts
    for (const r of results) {
      if (!r.correct) {
        map.set(r.country.id, 'missed');
      } else if (r.attempts <= 1) {
        map.set(r.country.id, 'correct');
      } else if (r.attempts === 2) {
        map.set(r.country.id, 'correct2');
      } else {
        map.set(r.country.id, 'correct3');
      }
    }

    if (!quizComplete && currentTarget) {
      const shouldHighlightTarget =
        mode === 'identify' || (mode === 'capitals' && capitalsSubMode === 'name-capital');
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
    blitzFoundIds,
    blitzFinished,
    results,
    quizComplete,
    currentTarget,
    capitalsSubMode,
    awaitingNext,
    learnPhase,
    srsStore,
    learnTourCountries,
    learnTourIndex,
    endlessIntroCountry,
    learnSessionColors,
    learnPracticeQueue,
    learnAwaitingNext,
    learnLastWasCorrect,
  ]);

  // ==================== SPOILER-FREE HOVER TOOLTIP ====================
  const tooltipContent = useMemo(() => {
    const feat = hoverInfo.feature;
    if (!feat) return null;

    if (mode === 'explore') {
      if (feat.countryId && COUNTRY_BY_ID[feat.countryId]) {
        const c = COUNTRY_BY_ID[feat.countryId];
        return {
          flag: iso2ToFlag(c.iso2),
          label: c.name,
          sub: c.capital,
        };
      }
      if (feat.territoryInfo) {
        return {
          flag: feat.territoryInfo.iso2 ? iso2ToFlag(feat.territoryInfo.iso2) : '',
          label: feat.territoryInfo.name,
          sub: feat.territoryInfo.parentLabel ?? feat.territoryInfo.capital ?? '',
        };
      }
      return {
        flag: '',
        label: feat.territoryNote ?? feat.name,
        sub: '',
      };
    }

    if (mode === 'learn') {
      if (!feat.countryId || !COUNTRY_BY_ID[feat.countryId]) return null;
      const c = COUNTRY_BY_ID[feat.countryId];
      if (learnPhase === 'hub' || learnPhase === 'complete' || learnPhase === 'tour') {
        const card = srsStore.cards[c.id];
        const tier = getMasteryTier(card);
        const tierLabel = tier.charAt(0).toUpperCase() + tier.slice(1);
        const dueLabel = card ? formatTimeUntilReview(card.nextReviewAt) : 'New';
        return {
          flag: iso2ToFlag(c.iso2),
          label: c.name,
          sub: tier === 'new' ? 'New' : `${tierLabel} · ${dueLabel}`,
        };
      }
      const stillPendingInQueue = learnPracticeQueue.some((item) => item.country.id === c.id);
      const anyStepCleared =
        learnClearedIds.has(`${c.id}:pinpoint`) || learnClearedIds.has(`${c.id}:identify`);
      if (anyStepCleared && !stillPendingInQueue) {
        return {
          flag: iso2ToFlag(c.iso2),
          label: c.name,
          sub: c.capital,
        };
      }
      return null;
    }

    if (mode === 'blitz') {
      if (feat.countryId && (blitzFoundIds.has(feat.countryId) || blitzFinished)) {
        const c = COUNTRY_BY_ID[feat.countryId];
        if (c) {
          return {
            flag: iso2ToFlag(c.iso2),
            label: c.name,
            sub: c.capital,
          };
        }
      }
      return null;
    }

    if (feat.countryId) {
      const answered = results.find((r) => r.country.id === feat.countryId);
      if (answered) {
        return {
          flag: iso2ToFlag(answered.country.iso2),
          label: answered.country.name,
          sub: answered.country.capital,
        };
      }
    }
    return null;
  }, [hoverInfo.feature, mode, blitzFoundIds, blitzFinished, results, learnPhase, srsStore, learnClearedIds, learnPracticeQueue]);

  const correctQuizCount = useMemo(() => results.filter((r) => r.correct).length, [results]);
  const firstTryQuizCount = useMemo(
    () => results.filter((r) => r.correct && r.attempts === 1).length,
    [results],
  );

  const currentQuizRecord = useMemo(() => {
    if (mode !== 'pinpoint' && mode !== 'identify' && mode !== 'capitals') return null;
    if (isCustomDrillRound) return null;
    const key = getQuizRecordKey(
      mode,
      poolSelection,
      roundLength,
      mode === 'capitals' ? capitalsSubMode : undefined,
    );
    return records.quiz[key] ?? null;
  }, [mode, isCustomDrillRound, poolSelection, roundLength, capitalsSubMode, records.quiz]);

  const currentBlitzRecord = useMemo(() => {
    const key = getBlitzRecordKey(poolSelection, blitzDuration);
    return records.blitz[key] ?? null;
  }, [poolSelection, blitzDuration, records.blitz]);

  const totalSavedRecordsCount = useMemo(
    () => Object.keys(records.quiz).length + Object.keys(records.blitz).length,
    [records.quiz, records.blitz],
  );

  const globalSrsDueCount = useMemo(
    () => getDueCountries(COUNTRIES, srsStore).length,
    [srsStore],
  );

  const learnSnowballMixCount = useMemo(() => {
    if (learnPhase !== 'tour' || learnTourCountries.length === 0) return 0;
    const maxMix = Math.min(10, Math.max(5, learnTourCountries.length));
    return pickSnowballMixCountries(pool, learnTourCountries, srsStore, maxMix).length;
  }, [learnPhase, learnTourCountries, pool, srsStore]);

  return (
    <main className={`app-shell theme-${theme}`}>
      {/* Full-viewport Interactive 3D Globe */}
      <GlobeCanvas
        ref={globeRef}
        theme={theme}
        countryStates={countryStates}
        showMicrostateDots={showMicrostateDots}
        showLabels={mode === 'explore' && exploreLabelsEnabled}
        showWaterLabels={showWaterLabels}
        hideSpoilerWaterLabels={
          mode === 'pinpoint' ||
          mode === 'identify' ||
          mode === 'capitals' ||
          mode === 'blitz' ||
          (mode === 'learn' && learnPhase === 'practice' && !endlessIntroCountry)
        }
        onCountryClick={handleGlobeCountryClick}
        onHoverChange={setHoverInfo}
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
          srsDueCount={globalSrsDueCount}
          theme={theme}
          onToggleTheme={() => {
            const next = theme === 'oceanic' ? 'midnight' : 'oceanic';
            setTheme(next);
            showSettingToast(
              next === 'midnight' ? 'Switched to Midnight Globe' : 'Switched to Oceanic Atlas',
            );
          }}
          soundEnabled={soundEnabled}
          onToggleSound={() => {
            const next = !soundEnabled;
            setSoundEnabled(next);
            showSettingToast(next ? 'Sound effects enabled' : 'Sound effects muted');
          }}
        />

        {/* Quiz Modes: Pinpoint, Identify, Capitals */}
        {(mode === 'pinpoint' || mode === 'identify' || mode === 'capitals') && !quizComplete && (
          <QuizHud
            mode={mode}
            capitalsSubMode={capitalsSubMode}
            onCapitalsSubModeChange={handleCapitalsSubModeChange}
            roundLength={roundLength}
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
            onRestart={() => startQuizRound(mode, poolSelection, roundLength, capitalsSubMode)}
            onNotifySetting={showSettingToast}
          />
        )}

        {/* Quiz Round Summary */}
        {(mode === 'pinpoint' || mode === 'identify' || mode === 'capitals') && quizComplete && (
          <SummaryModal
            title="Expedition Complete"
            subtitle={`${
              mode === 'pinpoint'
                ? 'Pinpoint'
                : mode === 'identify'
                  ? 'Identify'
                  : capitalsSubMode === 'name-capital'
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
            onPlayAgain={() => startQuizRound(mode, poolSelection, roundLength, capitalsSubMode)}
            onPracticeCountries={(countries) =>
              startQuizRound(
                mode,
                poolSelection,
                'all',
                capitalsSubMode,
                customLists,
                countries,
              )
            }
            onSaveAsList={openSaveAsListModal}
          />
        )}

        {/* Name All / Timed Blitz Mode */}
        {mode === 'blitz' && (
          <BlitzHud
            pool={pool}
            foundIds={blitzFoundIds}
            duration={blitzDuration}
            onDurationChange={(dur) => resetBlitz(poolSelection, dur)}
            elapsedSeconds={blitzElapsed}
            finished={blitzFinished}
            autoPan={blitzAutoPan}
            onToggleAutoPan={() => {
              const next = !blitzAutoPan;
              setBlitzAutoPan(next);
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
            onReset={() => resetBlitz(poolSelection, blitzDuration)}
            onFlyToCountry={(id) => globeRef.current?.flyToCountry(id, 700)}
            onSaveAsList={openSaveAsListModal}
          />
        )}

        {/* Learn / Spaced Repetition Mode */}
        {mode === 'learn' && (
          <LearnHud
            phase={learnPhase}
            pool={pool}
            selection={poolSelection}
            selectionLabel={selectionLabel}
            srsStore={srsStore}
            dataset={dataset}
            recallStyle={learnRecallStyle}
            onRecallStyleChange={(style) => {
              setLearnRecallStyle(style);
              showSettingToast(
                style === 'mixed'
                  ? 'Recall set to Mix (Pinpoint + Name It)'
                  : style === 'pinpoint'
                    ? 'Recall set to Pinpoint only'
                    : 'Recall set to Name It only',
              );
            }}
            batchSize={learnBatchSize}
            onBatchSizeChange={(sz) => {
              setLearnBatchSize(sz);
              showSettingToast(sz === 'all' ? 'Batch size set to All' : `Batch size set to ${sz}`);
            }}
            snowballMix={learnSnowballMix}
            onSnowballMixChange={(enabled) => {
              setLearnSnowballMix(enabled);
              showSettingToast(
                enabled
                  ? 'Snowball mix enabled (blends known countries)'
                  : 'Snowball mix disabled (new countries only)',
              );
            }}
            drillFilter={learnDrillFilter}
            onDrillFilterChange={(filter) => {
              setLearnDrillFilter(filter);
              showSettingToast(
                filter === 'all-learned'
                  ? 'Drill filter: All learned countries'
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
            sessionSummary={Object.values(learnSummaryMap)}
            onStartNextLesson={(cluster) => startLearnLesson(cluster)}
            onStartDueReview={(cluster) => startLearnDueReview(cluster)}
            onStartDrillKnown={(filter) => startLearnDrillKnown(filter)}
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
              const empty = clearSrsStore();
              srsStoreRef.current = empty;
              lastLearnBatchIdsRef.current = new Set();
              setSrsStore(empty);
              showToast('info', 'Spaced repetition progress reset', undefined, 2000);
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

        {/* Random Country Fact Card shown after guessing a country (persists across auto-advance, spoiler-free) */}
        {activeFact &&
          mode !== 'explore' &&
          !quizComplete &&
          !(
            mode === 'learn' &&
            (learnPhase === 'hub' ||
              learnPhase === 'complete' ||
              learnPhase === 'tour' ||
              Boolean(endlessIntroCountry) ||
              (learnPhase === 'practice' && learnAwaitingNext && learnLastWasCorrect === false))
          ) &&
          !(
            (mode === 'pinpoint' || mode === 'identify' || mode === 'capitals') &&
            !awaitingNext &&
            currentTarget?.id === activeFact.country.id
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

        {/* Subtle Bottom-Left Legend (visible in active quiz/blitz/learn modes) */}
        {mode !== 'explore' && !quizComplete && !(mode === 'learn' && (learnPhase === 'hub' || learnPhase === 'complete')) && (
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
            ) : (
              <>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span className="legend-dot" style={{ background: 'var(--accent-emerald)' }} />
                  1st try
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span className="legend-dot" style={{ background: '#eab308' }} />
                  2nd
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span className="legend-dot" style={{ background: '#f97316' }} />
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
          showMicrostateDots={showMicrostateDots}
          onToggleMicrostateDots={() => {
            const next = !showMicrostateDots;
            setShowMicrostateDots(next);
            showSettingToast(
              next ? 'Showing microstate locator rings' : 'Hiding microstate locator rings',
            );
          }}
          showWaterLabels={showWaterLabels}
          onToggleWaterLabels={() => {
            const next = !showWaterLabels;
            setShowWaterLabels(next);
            showSettingToast(
              next ? 'Showing bodies of water labels' : 'Hiding bodies of water labels',
            );
          }}
          showLabelsToggle={mode === 'explore'}
          labelsEnabled={exploreLabelsEnabled}
          onToggleLabels={() => {
            const next = !exploreLabelsEnabled;
            setExploreLabelsEnabled(next);
            showSettingToast(next ? 'Showing country labels' : 'Hiding country labels');
          }}
        />

        {/* Global transient setting confirmation pill (visible in all modes/phases) */}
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
          />
        )}

        {/* Personal Records Modal */}
        {recordsModalOpen && (
          <RecordsModal
            records={records}
            onClose={() => setRecordsModalOpen(false)}
            onClearRecords={() => {
              setRecords(clearPersonalRecords());
              setLastQuizRecordBadges([]);
              setLastBlitzRecordBadges([]);
              showToast('info', 'Personal records cleared', undefined, 2000);
            }}
          />
        )}
      </div>

      {/* Crisp Spoiler-Free Hover Tooltip */}
      {tooltipContent && (
        <div
          className="globe-tooltip"
          style={{
            left: Math.min(window.innerWidth - 220, hoverInfo.clientX),
            top: Math.max(40, hoverInfo.clientY),
          }}
        >
          {tooltipContent.flag && <span>{tooltipContent.flag}</span>}
          <span>{tooltipContent.label}</span>
          {tooltipContent.sub && (
            <span className="globe-tooltip-sub">· {tooltipContent.sub}</span>
          )}
        </div>
      )}
    </main>
  );
}
