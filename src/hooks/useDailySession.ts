import { useCallback, useMemo, useRef, useState, type RefObject } from 'react';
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
  const dateKey = getTodayDateKey();
  const questions = useMemo(() => generateDailyChallenge(dateKey), [dateKey]);
  const dailyStreak = useMemo(() => getDailyStreak(dailyStore), [dailyStore]);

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

  const savedToday = dailyStore.completions[dateKey] ?? null;
  const completedRecord = isPracticeReplay ? replayCompletedRecord : savedToday;
  const currentQuestion = questions[currentIndex] ?? null;

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const frameQuestion = useCallback(
    (idx: number) => {
      const q = questions[idx];
      if (!q) return;
      if (q.kind === 'identify' || q.kind === 'capitals') {
        setTimeout(() => globeRef.current?.flyToCountry(q.country.id, 780), 60);
      } else {
        const w = REGION_CAMERA_PRESETS.World;
        setTimeout(() => globeRef.current?.flyTo(w.lon, w.lat, w.distance, 740), 60);
      }
    },
    [questions, globeRef],
  );

  const startDailySession = useCallback(
    (replay = false) => {
      clearTimer();
      setIsPracticeReplay(replay);
      setReplayCompletedRecord(null);
      setCurrentIndex(0);
      setEntries([]);
      setScore(0);
      setStreak(0);
      setAttemptsUsed(0);
      setHintLevel(0);
      setAwaitingNext(false);
      setWasCorrect(null);
      startTimeRef.current = Date.now();
      if (replay || !dailyStore.completions[dateKey]) {
        frameQuestion(0);
      } else {
        const w = REGION_CAMERA_PRESETS.World;
        globeRef.current?.flyTo(w.lon, w.lat, w.distance, 740);
      }
    },
    [clearTimer, dailyStore.completions, dateKey, frameQuestion, globeRef],
  );

  const advanceDaily = useCallback(() => {
    clearTimer();
    const nextIdx = currentIndex + 1;
    if (nextIdx >= questions.length) {
      const elapsedSeconds = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
      const correctCount = entries.filter((e) => e.correct).length;
      const rec: DailyCompletionRecord = {
        dateKey,
        score,
        correctCount,
        totalCount: questions.length,
        elapsedSeconds,
        entries,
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
    setAttemptsUsed(0);
    setHintLevel(0);
    setAwaitingNext(false);
    setWasCorrect(null);
    frameQuestion(nextIdx);
  }, [
    clearTimer,
    currentIndex,
    questions.length,
    entries,
    dateKey,
    score,
    isPracticeReplay,
    globeRef,
    frameQuestion,
  ]);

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
      setEntries((prev) => [...prev, entry]);
      setAwaitingNext(true);
      setWasCorrect(correct);
      showCountryFact(currentQuestion.country);

      if (correct) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        const base =
          attempts === 1 && !usedHint ? 100 : attempts === 1 ? 75 : attempts === 2 ? 60 : 40;
        const bonus = Math.min(50, (nextStreak - 1) * 10);
        setScore((s) => s + base + bonus);
        sfx.playCorrect(nextStreak);

        if (currentQuestion.kind === 'flags') {
          globeRef.current?.flyToCountry(currentQuestion.country.id, 720);
        }

        if (autoAdvance) {
          clearTimer();
          timerRef.current = window.setTimeout(() => advanceDaily(), 1050);
        }
      } else {
        setStreak(0);
        sfx.playWrong();
        globeRef.current?.flyToCountry(currentQuestion.country.id, 800);
      }
    },
    [currentQuestion, streak, clearTimer, advanceDaily, globeRef, showCountryFact],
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

      if (ok) {
        const nextAttempts = attemptsUsed + 1;
        setAttemptsUsed(nextAttempts);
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

      setAttemptsUsed((a) => a + 1);
      sfx.playWrong();
      showToast('wrong', 'Not quite — try again or use a hint', undefined, 1600);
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
        else if (e.attempts === 2 || e.usedHint) map.set(e.countryId, 'correct2');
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

  return {
    dailyStore,
    setDailyStore,
    dateKey,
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
  };
}
