import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import {
  COUNTRY_BY_ID,
  isCapitalMatch,
  isCountryMatch,
  iso2ToFlag,
  type CountryMeta,
} from '../data/countries';
import {
  generateDailyChallenge,
  getDailyStreak,
  getTodayDateKey,
  loadDailyStore,
  recordDailyCompletion,
  type DailyCompletionRecord,
  type DailyQuestion,
  type DailyResultEntry,
  type DailyStore,
} from '../game/daily';
import { REGION_CAMERA_PRESETS, type FeedbackMessage } from '../game/types';
import type { GlobeCanvasHandle } from '../globe/GlobeCanvas';
import type { CountryState } from '../globe/GlobeEngine';
import {
  compassDirection,
  geoDistanceKm,
  type GlobeFeature,
  type WorldGeoDataset,
} from '../globe/geoData';
import { sfx } from '../utils/sound';

const MAX_DAILY_ATTEMPTS = 3;

function dateKeyToMiddayMs(key: string): number {
  const [y, m, d] = key.split('-').map(Number);
  if (!y || !m || !d) return Date.now();
  return new Date(y, m - 1, d, 12, 0, 0, 0).getTime();
}

interface UseDailySessionArgs {
  dataset: WorldGeoDataset;
  globeRef: RefObject<GlobeCanvasHandle | null>;
  showToast: (
    tone: FeedbackMessage['tone'],
    title: string,
    subtitle?: string,
    ms?: number,
  ) => void;
  showCountryFact: (country: CountryMeta) => void;
}

export function useDailySession({
  dataset,
  globeRef,
  showToast,
  showCountryFact,
}: UseDailySessionArgs) {
  const [dailyStore, setDailyStore] = useState<DailyStore>(() => loadDailyStore());
  const [sessionDateKey, setSessionDateKey] = useState<string>(() => getTodayDateKey());
  const questions = useMemo(() => generateDailyChallenge(sessionDateKey), [sessionDateKey]);
  const dailyStreak = useMemo(
    () => getDailyStreak(dailyStore, dateKeyToMiddayMs(sessionDateKey)),
    [dailyStore, sessionDateKey],
  );

  const [isPracticeReplay, setIsPracticeReplay] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [entries, setEntries] = useState<DailyResultEntry[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  const [hintLevel, setHintLevel] = useState(0);
  const [awaitingNext, setAwaitingNext] = useState(false);
  const [wasCorrect, setWasCorrect] = useState<boolean | null>(null);
  const [replayCompletedRecord, setReplayCompletedRecord] =
    useState<DailyCompletionRecord | null>(null);

  const startTimeRef = useRef<number>(Date.now());
  const timerRef = useRef<number | null>(null);
  const frameTimerRef = useRef<number | null>(null);
  const entriesRef = useRef<DailyResultEntry[]>(entries);
  const scoreRef = useRef<number>(score);
  const currentIndexRef = useRef<number>(currentIndex);

  entriesRef.current = entries;
  scoreRef.current = score;
  currentIndexRef.current = currentIndex;

  const savedToday = dailyStore.completions[sessionDateKey] ?? null;
  const completedRecord = isPracticeReplay ? replayCompletedRecord : savedToday;
  const currentQuestion = questions[currentIndex] ?? null;

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (frameTimerRef.current !== null) {
      window.clearTimeout(frameTimerRef.current);
      frameTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearTimer(), [clearTimer]);

  const frameQuestion = useCallback(
    (idx: number, sourceQuestions: DailyQuestion[] = questions) => {
      const q = sourceQuestions[idx];
      if (!q) return;
      if (frameTimerRef.current !== null) {
        window.clearTimeout(frameTimerRef.current);
        frameTimerRef.current = null;
      }
      if (q.kind === 'identify' || q.kind === 'capitals') {
        frameTimerRef.current = window.setTimeout(() => {
          frameTimerRef.current = null;
          globeRef.current?.flyToCountry(q.country.id, 780);
        }, 60);
      } else {
        const w = REGION_CAMERA_PRESETS.World;
        frameTimerRef.current = window.setTimeout(() => {
          frameTimerRef.current = null;
          globeRef.current?.flyTo(w.lon, w.lat, w.distance, 740);
        }, 60);
      }
    },
    [questions, globeRef],
  );

  const startDailySession = useCallback(
    (replay = false) => {
      clearTimer();
      const lockedDateKey = getTodayDateKey();
      const nextQuestions =
        lockedDateKey === sessionDateKey ? questions : generateDailyChallenge(lockedDateKey);
      setSessionDateKey(lockedDateKey);
      setIsPracticeReplay(replay);
      setReplayCompletedRecord(null);
      setCurrentIndex(0);
      currentIndexRef.current = 0;
      setEntries([]);
      entriesRef.current = [];
      setScore(0);
      scoreRef.current = 0;
      setStreak(0);
      setAttemptsUsed(0);
      setHintLevel(0);
      setAwaitingNext(false);
      setWasCorrect(null);
      startTimeRef.current = Date.now();
      if (replay || !dailyStore.completions[lockedDateKey]) {
        frameQuestion(0, nextQuestions);
      } else {
        const w = REGION_CAMERA_PRESETS.World;
        globeRef.current?.flyTo(w.lon, w.lat, w.distance, 740);
      }
    },
    [clearTimer, dailyStore.completions, sessionDateKey, questions, frameQuestion, globeRef],
  );

  const commitAdvance = useCallback(
    (snapshotEntries: DailyResultEntry[], snapshotScore: number, indexSnapshot: number) => {
      clearTimer();
      const nextIdx = indexSnapshot + 1;
      if (nextIdx >= questions.length) {
        const elapsedSeconds = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
        const correctCount = snapshotEntries.filter((e) => e.correct).length;
        const rec: DailyCompletionRecord = {
          dateKey: sessionDateKey,
          score: snapshotScore,
          correctCount,
          totalCount: questions.length,
          elapsedSeconds,
          entries: snapshotEntries,
          completedAt: Date.now(),
        };
        if (isPracticeReplay) {
          setReplayCompletedRecord(rec);
        } else {
          setDailyStore((prev) => recordDailyCompletion(prev, rec));
        }
        setAwaitingNext(false);
        sfx.playComplete();
        const w = REGION_CAMERA_PRESETS.World;
        globeRef.current?.flyTo(w.lon, w.lat, w.distance, 800);
        return;
      }

      setCurrentIndex(nextIdx);
      currentIndexRef.current = nextIdx;
      setAttemptsUsed(0);
      setHintLevel(0);
      setAwaitingNext(false);
      setWasCorrect(null);
      frameQuestion(nextIdx);
    },
    [clearTimer, questions.length, sessionDateKey, isPracticeReplay, globeRef, frameQuestion],
  );

  const advanceDaily = useCallback(() => {
    commitAdvance(entriesRef.current, scoreRef.current, currentIndexRef.current);
  }, [commitAdvance]);

  const resolveDailyQuestion = useCallback(
    (correct: boolean, attempts: number, usedHint: boolean, autoAdvance: boolean) => {
      if (!currentQuestion) return;
      const entry: DailyResultEntry = {
        countryId: currentQuestion.country.id,
        kind: currentQuestion.kind,
        correct,
        attempts,
        usedHint,
      };
      const nextEntries = [...entriesRef.current, entry];
      entriesRef.current = nextEntries;
      setEntries(nextEntries);
      setAwaitingNext(true);
      setWasCorrect(correct);
      showCountryFact(currentQuestion.country);

      if (correct) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        const base =
          attempts === 1 && !usedHint ? 100 : attempts === 1 ? 75 : attempts === 2 ? 60 : 40;
        const bonus = Math.min(50, (nextStreak - 1) * 10);
        const nextScore = scoreRef.current + base + bonus;
        scoreRef.current = nextScore;
        setScore(nextScore);
        sfx.playCorrect(nextStreak);

        if (currentQuestion.kind === 'flags') {
          globeRef.current?.flyToCountry(currentQuestion.country.id, 720);
        }

        if (autoAdvance) {
          const resolvedIndex = currentIndexRef.current;
          clearTimer();
          timerRef.current = window.setTimeout(() => {
            timerRef.current = null;
            commitAdvance(nextEntries, nextScore, resolvedIndex);
          }, 1050);
        }
      } else {
        setStreak(0);
        sfx.playWrong();
        globeRef.current?.flyToCountry(currentQuestion.country.id, 800);
      }
    },
    [currentQuestion, streak, clearTimer, commitAdvance, globeRef, showCountryFact],
  );

  const handleDailyClick = useCallback(
    (feature: GlobeFeature) => {
      if (completedRecord || awaitingNext || !currentQuestion) return;
      if (currentQuestion.kind !== 'pinpoint') return;

      if (!feature.countryId) {
        showToast(
          'info',
          feature.territoryNote ?? `${feature.name} (non-sovereign territory)`,
          'No strike counted',
          2000,
        );
        return;
      }

      const target = currentQuestion.country;
      if (feature.countryId === target.id) {
        const nextAttempts = attemptsUsed + 1;
        setAttemptsUsed(nextAttempts);
        showToast('correct', `${iso2ToFlag(target.iso2)} ${target.name}!`, `Capital: ${target.capital}`, 1800);
        resolveDailyQuestion(true, nextAttempts, hintLevel > 0, true);
      } else {
        const nextAttempts = attemptsUsed + 1;
        setAttemptsUsed(nextAttempts);
        globeRef.current?.flashWrongCountry(feature.key, 800);
        sfx.playWrong();

        const targetFeat = dataset.featureByCountryId.get(target.id);
        const clickedName = COUNTRY_BY_ID[feature.countryId]?.name ?? feature.name;
        let hintSub = '';
        if (targetFeat) {
          const km = geoDistanceKm(feature.focusCenter, targetFeat.focusCenter);
          const dir = compassDirection(feature.focusCenter, targetFeat.focusCenter);
          hintSub = `try ~${km.toLocaleString()} km ${dir}`;
          globeRef.current?.showDistanceArc(feature.focusCenter, targetFeat.focusCenter, 1450);
        }

        if (nextAttempts >= MAX_DAILY_ATTEMPTS) {
          showToast('wrong', `That was ${clickedName}`, `Revealing ${target.name}`, 3000);
          resolveDailyQuestion(false, nextAttempts, hintLevel > 0, false);
        } else {
          showToast('wrong', `That's ${clickedName}`, hintSub, 2400);
        }
      }
    },
    [
      completedRecord,
      awaitingNext,
      currentQuestion,
      attemptsUsed,
      hintLevel,
      dataset,
      globeRef,
      showToast,
      resolveDailyQuestion,
    ],
  );

  const handleDailyTextSubmit = useCallback(
    (rawInput: string): boolean => {
      if (completedRecord || awaitingNext || !currentQuestion) return false;
      const target = currentQuestion.country;
      const ok =
        currentQuestion.kind === 'capitals'
          ? isCapitalMatch(rawInput, target)
          : isCountryMatch(rawInput, target);

      const nextAttempts = attemptsUsed + 1;
      setAttemptsUsed(nextAttempts);

      if (ok) {
        showToast(
          'correct',
          currentQuestion.kind === 'capitals'
            ? `${target.capital} — Correct!`
            : `${iso2ToFlag(target.iso2)} ${target.name}!`,
          currentQuestion.kind === 'capitals' ? `Capital of ${target.name}` : `Capital: ${target.capital}`,
          1800,
        );
        resolveDailyQuestion(true, nextAttempts, hintLevel > 0, true);
        return true;
      }

      if (nextAttempts >= MAX_DAILY_ATTEMPTS) {
        const revealTitle =
          currentQuestion.kind === 'capitals'
            ? target.capital
            : `${iso2ToFlag(target.iso2)} ${target.name}`;
        const revealSub =
          currentQuestion.kind === 'capitals'
            ? `Capital of ${target.name}`
            : `Capital: ${target.capital}`;
        showToast('wrong', `Out of tries — ${revealTitle}`, revealSub, 3000);
        resolveDailyQuestion(false, nextAttempts, hintLevel > 0, false);
      } else {
        sfx.playWrong();
        const remaining = MAX_DAILY_ATTEMPTS - nextAttempts;
        showToast(
          'wrong',
          'Not quite — try again or use a hint',
          `${remaining} ${remaining === 1 ? 'try' : 'tries'} left`,
          1600,
        );
      }
      return false;
    },
    [completedRecord, awaitingNext, currentQuestion, attemptsUsed, hintLevel, showToast, resolveDailyQuestion],
  );

  const handleDailyHint = useCallback(() => {
    if (!currentQuestion || awaitingNext) return;
    const nextLevel = Math.min(2, hintLevel + 1);
    setHintLevel(nextLevel);
    if (currentQuestion.kind === 'pinpoint' && nextLevel === 1) {
      const preset = REGION_CAMERA_PRESETS[currentQuestion.country.continent];
      globeRef.current?.flyTo(preset.lon, preset.lat, preset.distance, 780);
    }
  }, [currentQuestion, awaitingNext, hintLevel, globeRef]);

  const handleDailyReveal = useCallback(() => {
    if (!currentQuestion || awaitingNext) return;
    const target = currentQuestion.country;
    showToast('info', `${iso2ToFlag(target.iso2)} ${target.name}`, `Capital: ${target.capital}`, 3000);
    resolveDailyQuestion(false, attemptsUsed + 1, true, false);
  }, [currentQuestion, awaitingNext, attemptsUsed, showToast, resolveDailyQuestion]);

  const applyDailyGlobeStates = useCallback(
    (map: Map<string, CountryState>) => {
      const activeEntries = completedRecord ? completedRecord.entries : entries;
      for (const e of activeEntries) {
        if (!e.correct) map.set(e.countryId, 'missed');
        else if (e.attempts <= 1 && !e.usedHint) map.set(e.countryId, 'correct');
        else if (e.attempts <= 2) map.set(e.countryId, 'correct2');
        else map.set(e.countryId, 'correct3');
      }
      if (!completedRecord && currentQuestion && !awaitingNext) {
        if (currentQuestion.kind === 'identify' || currentQuestion.kind === 'capitals') {
          map.set(currentQuestion.country.id, 'target');
        }
      }
    },
    [completedRecord, entries, currentQuestion, awaitingNext],
  );

  return useMemo(
    () => ({
      dailyStore,
      setDailyStore,
      dateKey: sessionDateKey,
      dailyStreak,
      dailyCompletedToday: Boolean(savedToday),
      questions,
      currentIndex,
      currentQuestion,
      entries,
      score,
      attemptsUsed,
      maxAttempts: MAX_DAILY_ATTEMPTS,
      hintLevel,
      awaitingNext,
      wasCorrect,
      completedRecord,
      startDailySession,
      advanceDaily,
      handleDailyClick,
      handleDailyTextSubmit,
      handleDailyHint,
      handleDailyReveal,
      applyDailyGlobeStates,
      clearDailyTimer: clearTimer,
    }),
    [
      dailyStore,
      sessionDateKey,
      dailyStreak,
      savedToday,
      questions,
      currentIndex,
      currentQuestion,
      entries,
      score,
      attemptsUsed,
      hintLevel,
      awaitingNext,
      wasCorrect,
      completedRecord,
      startDailySession,
      advanceDaily,
      handleDailyClick,
      handleDailyTextSubmit,
      handleDailyHint,
      handleDailyReveal,
      applyDailyGlobeStates,
      clearTimer,
    ],
  );
}
