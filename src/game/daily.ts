import { COUNTRIES, type CountryMeta } from '../data/countries';
import { formatLocalDateKey } from './srs';
import { formatTime } from './types';

export const DAILY_STORAGE_KEY = 'meridian_daily_v1';

export type DailyQuestionKind = 'pinpoint' | 'identify' | 'capitals' | 'flags';

export interface DailyQuestion {
  index: number;
  kind: DailyQuestionKind;
  country: CountryMeta;
}

export interface DailyResultEntry {
  countryId: string;
  kind: DailyQuestionKind;
  correct: boolean;
  attempts: number;
  usedHint: boolean;
}

export interface DailyCompletionRecord {
  dateKey: string;
  score: number;
  correctCount: number;
  totalCount: number;
  elapsedSeconds: number;
  entries: DailyResultEntry[];
  completedAt: number;
}

export interface DailyStore {
  version: 1;
  completions: Record<string, DailyCompletionRecord>;
}

/** Fast, deterministic PRNG (Mulberry32) seeded from a date string */
export function createSeededRng(seedStr: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DAILY_KIND_SEQUENCE: DailyQuestionKind[] = [
  'pinpoint',
  'identify',
  'capitals',
  'flags',
  'pinpoint',
  'identify',
  'capitals',
  'flags',
  'pinpoint',
  'identify',
];

export function getTodayDateKey(now = Date.now()): string {
  return formatLocalDateKey(now);
}

/** Deterministically build the 10-question Daily Challenge for a given YYYY-MM-DD key */
export function generateDailyChallenge(dateKey: string): DailyQuestion[] {
  const rng = createSeededRng(`globe-daily-v1:${dateKey}`);
  const arr = [...COUNTRIES];
  // Fisher-Yates shuffle with deterministic PRNG
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const picked = arr.slice(0, DAILY_KIND_SEQUENCE.length);
  return picked.map((country, idx) => ({
    index: idx,
    kind: DAILY_KIND_SEQUENCE[idx],
    country,
  }));
}

export function buildDailyShareText(record: DailyCompletionRecord): string {
  const squares = record.entries
    .map((e) => {
      if (!e.correct) return '🟥';
      if (e.attempts <= 1 && !e.usedHint) return '🟩';
      if (e.attempts <= 2) return '🟨';
      return '🟧';
    })
    .join('');

  return [
    `🌍 Globe Daily · ${record.dateKey}`,
    `${record.correctCount}/${record.totalCount} · ${record.score} pts · ${formatTime(record.elapsedSeconds)}`,
    squares,
  ].join('\n');
}

export function createEmptyDailyStore(): DailyStore {
  return { version: 1, completions: {} };
}

export function loadDailyStore(): DailyStore {
  if (typeof window === 'undefined' || !window.localStorage) return createEmptyDailyStore();
  try {
    const raw = window.localStorage.getItem(DAILY_STORAGE_KEY);
    if (!raw) return createEmptyDailyStore();
    const parsed = JSON.parse(raw) as Partial<DailyStore>;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      Array.isArray(parsed) ||
      !parsed.completions ||
      typeof parsed.completions !== 'object' ||
      Array.isArray(parsed.completions)
    ) {
      return createEmptyDailyStore();
    }
    return { version: 1, completions: parsed.completions };
  } catch {
    return createEmptyDailyStore();
  }
}

export function saveDailyStore(store: DailyStore): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage errors
  }
}

export function recordDailyCompletion(
  prev: DailyStore,
  record: DailyCompletionRecord,
): DailyStore {
  const next: DailyStore = {
    version: 1,
    completions: {
      ...prev.completions,
      [record.dateKey]: record,
    },
  };
  saveDailyStore(next);
  return next;
}

export function getDailyStreak(store: DailyStore, now = Date.now()): number {
  const todayKey = getTodayDateKey(now);
  const cursor = new Date(now);
  cursor.setHours(12, 0, 0, 0);
  if (!store.completions[todayKey]) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  while (store.completions[formatLocalDateKey(cursor.getTime())]) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
