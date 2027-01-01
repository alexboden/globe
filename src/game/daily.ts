import { COUNTRIES, type CountryMeta } from '../data/countries';
import { formatTime } from './types';

export const DAILY_STORAGE_KEY = 'meridian_daily_v1';
export const DAILY_TIME_ZONE = 'America/New_York';

const DAILY_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  timeZone: DAILY_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export type DailyQuestionKind = 'pinpoint' | 'identify' | 'flags';
export type DailyResultKind = DailyQuestionKind | 'capitals';

export interface DailyQuestion {
  index: number;
  kind: DailyQuestionKind;
  country: CountryMeta;
}

export interface DailyResultEntry {
  countryId: string;
  kind: DailyResultKind;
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
  'flags',
  'pinpoint',
  'identify',
  'flags',
  'pinpoint',
  'identify',
  'flags',
  'pinpoint',
];

const DAILY_DATE_KEY_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Format a timestamp as YYYY-MM-DD in US Eastern Time (America/New_York, EST/EDT). */
export function formatEasternDateKey(now = Date.now()): string {
  const parts = DAILY_DATE_FORMATTER.formatToParts(new Date(now));
  let year = '';
  let month = '';
  let day = '';
  for (const part of parts) {
    if (part.type === 'year') year = part.value;
    else if (part.type === 'month') month = part.value;
    else if (part.type === 'day') day = part.value;
  }
  return `${year}-${month}-${day}`;
}

export function getTodayDateKey(now = Date.now()): string {
  return formatEasternDateKey(now);
}

/** Convert a YYYY-MM-DD key to midday US Eastern Time (17:00 UTC = 12:00 EST / 13:00 EDT). */
export function dateKeyToEasternNoonMs(dateKey: string): number {
  const match = DAILY_DATE_KEY_RE.exec(dateKey);
  if (!match) return Date.now();
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 17, 0, 0, 0);
}

function shiftDateKey(dateKey: string, deltaDays: number): string {
  const match = DAILY_DATE_KEY_RE.exec(dateKey);
  if (!match) return dateKey;
  const utc = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]) + deltaDays),
  );
  const y = utc.getUTCFullYear();
  const m = String(utc.getUTCMonth() + 1).padStart(2, '0');
  const d = String(utc.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isValidDailyDateKey(value: string): boolean {
  const match = DAILY_DATE_KEY_RE.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 2000 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const d = new Date(Date.UTC(year, month - 1, day, 12, 0, 0, 0));
  return (
    d.getUTCFullYear() === year &&
    d.getUTCMonth() === month - 1 &&
    d.getUTCDate() === day
  );
}

/** Parse a legacy `?daily=...` query param into a YYYY-MM-DD key, or null if absent. */
export function parseDailyDateParam(param: string | null, now = Date.now()): string | null {
  if (param === null) return null;
  const trimmed = param.trim();
  if (isValidDailyDateKey(trimmed)) return trimmed;
  return getTodayDateKey(now);
}

/** Whether a URL pathname points to the `/daily` route (supports optional base path & trailing slash). */
export function isDailyPathname(pathname: string): boolean {
  return /(?:^|\/)daily\/?$/i.test(pathname);
}

function getDailyBasePath(pathname: string): string {
  return pathname
    .replace(/\/daily\/?$/i, '')
    .replace(/\/index\.html$/i, '')
    .replace(/\/+$/, '');
}

/** Canonical `/daily` pathname preserving any subpath prefix (e.g. `/globe/daily` or `/daily`). */
export function getDailyPathname(pathname: string): string {
  return `${getDailyBasePath(pathname)}/daily`;
}

/** Canonical home pathname with any trailing `/daily` stripped (e.g. `/` or `/globe/`). */
export function getHomePathname(pathname: string): string {
  return `${getDailyBasePath(pathname)}/`;
}

export function buildShareableDailyUrl(baseUrl?: string): string {
  const raw =
    baseUrl ??
    (typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://globe.app/');
  try {
    const parsed = new URL(raw);
    return `${parsed.origin}${getDailyPathname(parsed.pathname)}`;
  } catch {
    const stripped = raw
      .split(/[?#]/)[0]
      .replace(/\/daily\/?$/i, '')
      .replace(/\/index\.html$/i, '')
      .replace(/\/+$/, '');
    return `${stripped}/daily`;
  }
}

export function formatDailyKindLabel(kind: DailyResultKind): string {
  switch (kind) {
    case 'pinpoint':
      return 'Pinpoint';
    case 'identify':
      return 'Identify';
    case 'flags':
      return 'Flag';
    case 'capitals':
      return 'Capital';
  }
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

export function buildDailyShareText(
  record: DailyCompletionRecord,
  shareUrl?: string,
): string {
  const squares = record.entries
    .map((e) => {
      if (!e.correct) return '🟥';
      if (e.attempts <= 1 && !e.usedHint) return '🟩';
      if (e.attempts <= 2) return '🟨';
      return '🟧';
    })
    .join('');

  const url = shareUrl ?? buildShareableDailyUrl();

  return [
    `🌍 Globe Daily · ${record.dateKey}`,
    `${record.correctCount}/${record.totalCount} · ${record.score} pts · ${formatTime(record.elapsedSeconds)}`,
    squares,
    url,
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
  let cursorKey = store.completions[todayKey] ? todayKey : shiftDateKey(todayKey, -1);
  let streak = 0;
  while (store.completions[cursorKey]) {
    streak += 1;
    cursorKey = shiftDateKey(cursorKey, -1);
  }
  return streak;
}
