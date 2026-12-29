import type {
  BlitzDuration,
  CapitalsSubMode,
  FlagsSubMode,
  GameMode,
  PoolSelection,
  RoundLength,
} from './types';

const STORAGE_KEY = 'meridian_personal_records_v1';

export type QuizMode = Extract<GameMode, 'pinpoint' | 'identify' | 'capitals' | 'flags'>;

export interface QuizRecord {
  key: string;
  mode: QuizMode;
  capitalsSubMode?: CapitalsSubMode;
  flagsSubMode?: FlagsSubMode;
  selection: PoolSelection;
  selectionLabel: string;
  roundLength: RoundLength;
  bestScore: number;
  bestAccuracy: number;
  bestCorrect: number;
  totalCount: number;
  bestFirstTryCount: number;
  bestStreak: number;
  fastestPerfectSeconds?: number;
  gamesPlayed: number;
  updatedAt: number;
}

export interface BlitzRecord {
  key: string;
  selection: PoolSelection;
  selectionLabel: string;
  duration: BlitzDuration;
  bestFound: number;
  totalCount: number;
  bestPct: number;
  fastestFullSeconds?: number;
  gamesPlayed: number;
  updatedAt: number;
}

export interface LifetimeStats {
  totalRoundsCompleted: number;
  totalCountriesSolved: number;
  bestAllTimeStreak: number;
  perfectRounds: number;
}

export interface PersonalRecordsStore {
  version: 1;
  quiz: Record<string, QuizRecord>;
  blitz: Record<string, BlitzRecord>;
  lifetime: LifetimeStats;
}

export interface QuizRunInput {
  mode: QuizMode;
  capitalsSubMode?: CapitalsSubMode;
  flagsSubMode?: FlagsSubMode;
  selection: PoolSelection;
  selectionLabel: string;
  roundLength: RoundLength;
  score: number;
  correctCount: number;
  firstTryCount: number;
  totalCount: number;
  bestStreak: number;
  elapsedSeconds: number;
}

export interface QuizRecordOutcome {
  store: PersonalRecordsStore;
  record: QuizRecord;
  previousBest: QuizRecord | null;
  badges: string[];
  isNewRecord: boolean;
}

export interface BlitzRunInput {
  selection: PoolSelection;
  selectionLabel: string;
  duration: BlitzDuration;
  foundCount: number;
  totalCount: number;
  elapsedSeconds: number;
}

export interface BlitzRecordOutcome {
  store: PersonalRecordsStore;
  record: BlitzRecord;
  previousBest: BlitzRecord | null;
  badges: string[];
  isNewRecord: boolean;
}

export function createEmptyRecordsStore(): PersonalRecordsStore {
  return {
    version: 1,
    quiz: {},
    blitz: {},
    lifetime: {
      totalRoundsCompleted: 0,
      totalCountriesSolved: 0,
      bestAllTimeStreak: 0,
      perfectRounds: 0,
    },
  };
}

export function getQuizRecordKey(
  mode: QuizMode,
  selection: PoolSelection,
  roundLength: RoundLength,
  capitalsSubMode?: CapitalsSubMode,
  flagsSubMode?: FlagsSubMode,
): string {
  const modePart =
    mode === 'capitals'
      ? `capitals:${capitalsSubMode ?? 'name-capital'}`
      : mode === 'flags'
        ? `flags:${flagsSubMode ?? 'name-country'}`
        : mode;
  return `${modePart}|${selection}|${String(roundLength)}`;
}

export function getBlitzRecordKey(selection: PoolSelection, duration: BlitzDuration): string {
  return `blitz|${selection}|${duration}`;
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return Boolean(val && typeof val === 'object' && !Array.isArray(val));
}

export function loadPersonalRecords(): PersonalRecordsStore {
  if (typeof window === 'undefined' || !window.localStorage) return createEmptyRecordsStore();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyRecordsStore();
    const parsed = JSON.parse(raw) as Partial<PersonalRecordsStore>;
    if (!isPlainObject(parsed)) return createEmptyRecordsStore();
    const lifetime = isPlainObject(parsed.lifetime) ? parsed.lifetime : undefined;
    return {
      version: 1,
      quiz: isPlainObject(parsed.quiz) ? (parsed.quiz as Record<string, QuizRecord>) : {},
      blitz: isPlainObject(parsed.blitz) ? (parsed.blitz as Record<string, BlitzRecord>) : {},
      lifetime: {
        totalRoundsCompleted: Number(lifetime?.totalRoundsCompleted) || 0,
        totalCountriesSolved: Number(lifetime?.totalCountriesSolved) || 0,
        bestAllTimeStreak: Number(lifetime?.bestAllTimeStreak) || 0,
        perfectRounds: Number(lifetime?.perfectRounds) || 0,
      },
    };
  } catch {
    return createEmptyRecordsStore();
  }
}

export function savePersonalRecords(store: PersonalRecordsStore): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota or private-browsing failures
  }
}

export function clearPersonalRecords(): PersonalRecordsStore {
  const empty = createEmptyRecordsStore();
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return empty;
}

export function recordQuizCompletion(
  prevStore: PersonalRecordsStore,
  run: QuizRunInput,
): QuizRecordOutcome {
  const key = getQuizRecordKey(
    run.mode,
    run.selection,
    run.roundLength,
    run.capitalsSubMode,
    run.flagsSubMode,
  );
  const existing = prevStore.quiz[key] ?? null;
  const accuracy = run.totalCount > 0 ? Math.round((run.correctCount / run.totalCount) * 100) : 0;
  const isPerfect = run.totalCount > 0 && run.correctCount === run.totalCount;
  const now = Date.now();

  const badges: string[] = [];

  if (!existing) {
    if (run.correctCount > 0) {
      badges.push('First Personal Best');
    }
  } else {
    if (run.score > existing.bestScore) badges.push('New Best Score');
    if (accuracy > existing.bestAccuracy) badges.push('New Best Accuracy');
    if (
      isPerfect &&
      (existing.fastestPerfectSeconds === undefined ||
        run.elapsedSeconds < existing.fastestPerfectSeconds)
    ) {
      badges.push('Fastest Perfect');
    }
    if (run.bestStreak > existing.bestStreak && run.bestStreak >= 3) {
      badges.push('New Best Streak');
    }
  }

  const nextTotal = Math.max(0, run.totalCount);
  const clampedCorrect = Math.min(nextTotal, Math.max(0, run.correctCount));
  const clampedFirstTry = Math.min(nextTotal, Math.max(0, run.firstTryCount));

  const nextRecord: QuizRecord = existing
    ? {
        ...existing,
        selectionLabel: run.selectionLabel,
        bestScore: Math.max(existing.bestScore, run.score),
        bestAccuracy: Math.min(100, Math.max(existing.bestAccuracy, accuracy)),
        bestCorrect: Math.min(nextTotal, Math.max(existing.bestCorrect, clampedCorrect)),
        totalCount: nextTotal,
        bestFirstTryCount: Math.min(nextTotal, Math.max(existing.bestFirstTryCount, clampedFirstTry)),
        bestStreak: Math.max(existing.bestStreak, run.bestStreak),
        fastestPerfectSeconds: isPerfect
          ? existing.fastestPerfectSeconds !== undefined
            ? Math.min(existing.fastestPerfectSeconds, run.elapsedSeconds)
            : run.elapsedSeconds
          : existing.fastestPerfectSeconds,
        gamesPlayed: existing.gamesPlayed + 1,
        updatedAt: now,
      }
    : {
        key,
        mode: run.mode,
        capitalsSubMode: run.mode === 'capitals' ? run.capitalsSubMode : undefined,
        flagsSubMode: run.mode === 'flags' ? run.flagsSubMode : undefined,
        selection: run.selection,
        selectionLabel: run.selectionLabel,
        roundLength: run.roundLength,
        bestScore: run.score,
        bestAccuracy: Math.min(100, accuracy),
        bestCorrect: clampedCorrect,
        totalCount: nextTotal,
        bestFirstTryCount: clampedFirstTry,
        bestStreak: run.bestStreak,
        fastestPerfectSeconds: isPerfect ? run.elapsedSeconds : undefined,
        gamesPlayed: 1,
        updatedAt: now,
      };

  const nextStore: PersonalRecordsStore = {
    ...prevStore,
    quiz: {
      ...prevStore.quiz,
      [key]: nextRecord,
    },
    lifetime: {
      totalRoundsCompleted: prevStore.lifetime.totalRoundsCompleted + 1,
      totalCountriesSolved: prevStore.lifetime.totalCountriesSolved + run.correctCount,
      bestAllTimeStreak: Math.max(prevStore.lifetime.bestAllTimeStreak, run.bestStreak),
      perfectRounds: prevStore.lifetime.perfectRounds + (isPerfect ? 1 : 0),
    },
  };

  savePersonalRecords(nextStore);

  return {
    store: nextStore,
    record: nextRecord,
    previousBest: existing,
    badges,
    isNewRecord: badges.length > 0,
  };
}

export function recordBlitzCompletion(
  prevStore: PersonalRecordsStore,
  run: BlitzRunInput,
): BlitzRecordOutcome {
  const key = getBlitzRecordKey(run.selection, run.duration);
  const existing = prevStore.blitz[key] ?? null;
  const pct = run.totalCount > 0 ? Math.round((run.foundCount / run.totalCount) * 100) : 0;
  const isFull = run.totalCount > 0 && run.foundCount >= run.totalCount;
  const now = Date.now();

  const badges: string[] = [];

  if (!existing) {
    if (run.foundCount > 0) badges.push('First Personal Best');
  } else {
    if (run.foundCount > existing.bestFound) badges.push('Most Countries Named');
    if (
      isFull &&
      (existing.fastestFullSeconds === undefined ||
        run.elapsedSeconds < existing.fastestFullSeconds)
    ) {
      badges.push('Fastest 100%');
    }
  }

  const nextTotal = Math.max(0, run.totalCount);
  const clampedFound = Math.min(nextTotal, Math.max(0, run.foundCount));

  const nextRecord: BlitzRecord = existing
    ? {
        ...existing,
        selectionLabel: run.selectionLabel,
        bestFound: Math.min(nextTotal, Math.max(existing.bestFound, clampedFound)),
        totalCount: nextTotal,
        bestPct: Math.min(100, Math.max(existing.bestPct, pct)),
        fastestFullSeconds: isFull
          ? existing.fastestFullSeconds !== undefined
            ? Math.min(existing.fastestFullSeconds, run.elapsedSeconds)
            : run.elapsedSeconds
          : existing.fastestFullSeconds,
        gamesPlayed: existing.gamesPlayed + 1,
        updatedAt: now,
      }
    : {
        key,
        selection: run.selection,
        selectionLabel: run.selectionLabel,
        duration: run.duration,
        bestFound: clampedFound,
        totalCount: nextTotal,
        bestPct: Math.min(100, pct),
        fastestFullSeconds: isFull ? run.elapsedSeconds : undefined,
        gamesPlayed: 1,
        updatedAt: now,
      };

  const nextStore: PersonalRecordsStore = {
    ...prevStore,
    blitz: {
      ...prevStore.blitz,
      [key]: nextRecord,
    },
    lifetime: {
      ...prevStore.lifetime,
      totalRoundsCompleted: prevStore.lifetime.totalRoundsCompleted + 1,
      totalCountriesSolved: prevStore.lifetime.totalCountriesSolved + run.foundCount,
      perfectRounds: prevStore.lifetime.perfectRounds + (isFull ? 1 : 0),
    },
  };

  savePersonalRecords(nextStore);

  return {
    store: nextStore,
    record: nextRecord,
    previousBest: existing,
    badges,
    isNewRecord: badges.length > 0,
  };
}

export function formatModeLabel(
  mode: QuizMode,
  capitalsSubMode?: CapitalsSubMode,
  flagsSubMode?: FlagsSubMode,
): string {
  if (mode === 'pinpoint') return 'Pinpoint';
  if (mode === 'identify') return 'Identify';
  if (mode === 'flags') return flagsSubMode === 'find-globe' ? 'Flags (Globe)' : 'Flags';
  return capitalsSubMode === 'find-globe' ? 'Capitals (Globe)' : 'Capitals';
}

export function formatBlitzDurationLabel(duration: BlitzDuration): string {
  if (duration === 0) return 'No Limit';
  return `${Math.round(duration / 60)}m`;
}
