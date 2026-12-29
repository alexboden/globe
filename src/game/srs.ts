import { COUNTRIES, COUNTRY_BY_ID, type Continent, type CountryMeta } from '../data/countries';
import { geoDistanceKm, type WorldGeoDataset } from '../globe/geoData';

const SRS_STORAGE_KEYS: Record<LearnTrack, string> = {
  countries: 'meridian_srs_v1',
  capitals: 'meridian_srs_capitals_v1',
  flags: 'meridian_srs_flags_v1',
};
const STUDY_ACTIVITY_KEY = 'meridian_study_activity_v1';

export type LearnTrack = 'countries' | 'capitals' | 'flags';
export type CardDirection = 'pinpoint' | 'identify';
export type CardState = 'new' | 'learning' | 'review' | 'relearning';
export type FsrsRating = 1 | 2 | 3 | 4; // 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
export type SrsQuality = 'again' | 'hard' | 'good' | 'easy';
export type MasteryTier = 'new' | 'learning' | 'familiar' | 'mastered';
export type LearnRecallStyle = 'pinpoint' | 'identify' | 'mixed';
export type LearnBatchSize = 5 | 10 | 'all';
export type LearnDailyNewLimit = 5 | 10 | 20 | 999;
export type DrillFilter = 'all-learned' | 'learning' | 'familiar' | 'mastered';

export const RATING_TO_QUALITY: Record<FsrsRating, SrsQuality> = {
  1: 'again',
  2: 'hard',
  3: 'good',
  4: 'easy',
};

export const QUALITY_TO_RATING: Record<SrsQuality, FsrsRating> = {
  again: 1,
  hard: 2,
  good: 3,
  easy: 4,
};

/** Study day rolls over at 4:00 AM local time (Anki default) */
export const STUDY_DAY_ROLLOVER_HOUR = 4;
/** Learning steps in minutes for new cards (Anki default: 1m -> 10m -> graduate) */
export const LEARNING_STEPS_MIN = [1, 10] as const;
/** Relearning steps in minutes after lapsing a Review card */
export const RELEARNING_STEPS_MIN = [10] as const;
/** Pull upcoming intra-day learning cards forward when queue is otherwise empty (Anki default: 20m) */
export const LEARN_AHEAD_LIMIT_MS = 20 * 60 * 1000;
/** Lapses >= threshold flags a card as a Leech */
export const LEECH_LAPSE_THRESHOLD = 5;
/** Mature (Mastered) stability threshold in days (Anki's 21-day Mature definition) */
export const MATURE_STABILITY_DAYS = 21;
export const DEFAULT_DESIRED_RETENTION = 0.9;
export const MAX_INTERVAL_DAYS = 365;

const MIN_MS = 60 * 1000;
const HOUR_MS = 60 * MIN_MS;
const DAY_MS = 24 * HOUR_MS;

/**
 * Official FSRS-5 default parameters (w[0..18]):
 * - w0..w3: initial stability S0(1..4)
 * - w4..w7: initial difficulty & difficulty update / mean reversion
 * - w8..w10: recall stability growth
 * - w11..w14: post-lapse (forget) stability
 * - w15: hard penalty, w16: easy bonus
 * - w17..w18: same-day short-term stability
 */
const FSRS_W = [
  0.40255, 1.18385, 3.173, 15.69105,
  7.1949, 0.5345, 1.4604, 0.0046,
  1.54575, 0.1192, 1.01925,
  1.9395, 0.11, 0.29605, 2.2698,
  0.2315, 2.9898,
  0.51655, 0.6621,
] as const;

const FSRS_FACTOR = 19 / 81;
const FSRS_DECAY = -0.5;

export interface StudyActivityStore {
  version: 1;
  /** Map of YYYY-MM-DD (local date) -> number of reviews/answers logged that day */
  days: Record<string, number>;
  bestStreak: number;
  updatedAt: number;
}

export interface StudyStreakSummary {
  todayCount: number;
  currentStreak: number;
  bestStreak: number;
  activeDaysTotal: number;
}

export interface SrsReviewForecast {
  dueNow: number;
  dueNext24h: number;
  dueNext7d: number;
}

export interface SrsCard {
  /** Composite key `${countryId}:${direction}` */
  id: string;
  countryId: string;
  direction: CardDirection;
  state: CardState;
  /** FSRS-5 memory stability in days (time for retrievability to drop to 90%) */
  stability: number;
  /** FSRS-5 difficulty (1.0 .. 10.0) */
  difficulty: number;
  /** Last scheduled interval in days (fractional for minute-level learning steps) */
  scheduledDays: number;
  /** Epoch ms when the card is next due */
  dueAt: number;
  /** Epoch ms of last review (0 if never reviewed) */
  lastReviewedAt: number;
  /** Current step index within LEARNING_STEPS_MIN or RELEARNING_STEPS_MIN */
  stepIndex: number;
  /** Total reviews logged */
  reps: number;
  /** Times lapsed from Review -> Relearning */
  lapses: number;
  /** Study-day key (YYYY-MM-DD, 4 AM rollover) during which this card is buried */
  buriedUntilDay?: string;
  /** Suspended cards are excluded from study queues */
  suspended?: boolean;
}

export interface SrsStore {
  version: 2;
  /** Keyed by `${countryId}:${direction}` */
  cards: Record<string, SrsCard>;
  /** Study-day key -> count of New cards introduced that day */
  dailyNewCounts: Record<string, number>;
  /** Study-day key -> extra new cards granted today via "+5 More New" */
  dailyExtraNew: Record<string, number>;
  totalReviews: number;
  updatedAt: number;
}

export interface SubregionCluster {
  id: string;
  name: string;
  continent: Continent;
  countries: CountryMeta[];
}

export interface SrsPoolStats {
  /** Total cards across enabled directions (or countries when country-level) */
  total: number;
  newCount: number;
  learningCount: number;
  familiarCount: number;
  masteredCount: number;
  dueCount: number;
  leechCount: number;
  suspendedCount: number;
}

export interface DeckQueueCounts {
  /** New cards remaining in today's daily budget */
  newCount: number;
  /** Total unseen cards in pool (uncapped by daily limit) */
  newUnseenTotal: number;
  /** New cards already introduced today in this track */
  newIntroducedToday: number;
  /** Effective daily new cap (base limit + today's bonus) */
  effectiveNewLimit: number;
  /** Intra-day Learning + Relearning cards (due now + waiting within study day) */
  learningCount: number;
  /** Learning/Relearning cards due immediately */
  learningDueNow: number;
  /** Learning/Relearning cards due soon within Learn-Ahead window */
  learningAheadCount: number;
  /** Review cards due now */
  reviewCount: number;
  /** Total cards actionable right now (new + learning + review) */
  totalActionable: number;
  /** Buried sibling cards waiting until tomorrow */
  buriedCount: number;
  /** Cards flagged as Leeches */
  leechCount: number;
  /** Suspended cards */
  suspendedCount: number;
}

export interface FsrsRatingPreview {
  rating: FsrsRating;
  quality: SrsQuality;
  label: string;
  intervalText: string;
  card: SrsCard;
}

export interface StudyQueueItem {
  cardId: string;
  country: CountryMeta;
  direction: CardDirection;
  card: SrsCard;
  queueKind: 'new' | 'learning' | 'review';
  /** True when pulling an intra-day learning card ahead of its timer */
  isLearnAhead?: boolean;
}

/** Sequential continent learning order: North America -> South America -> Europe -> Asia -> Africa -> Oceania */
export const LEARNING_CONTINENT_ORDER: Continent[] = [
  'North America',
  'South America',
  'Europe',
  'Asia',
  'Africa',
  'Oceania',
];

const SUBREGION_ORDER_BY_CONTINENT: Record<Continent, string[]> = {
  'North America': ['Northern America', 'Central America', 'Caribbean'],
  'South America': ['South America'],
  Europe: [
    'Western Europe',
    'Northern Europe',
    'Central Europe',
    'Southern Europe',
    'Eastern Europe',
  ],
  Asia: ['East Asia', 'Southeast Asia', 'South Asia', 'Central Asia', 'Western Asia'],
  Africa: ['North Africa', 'West Africa', 'East Africa', 'Central Africa', 'Southern Africa'],
  Oceania: ['Australia and New Zealand', 'Melanesia', 'Polynesia', 'Micronesia'],
};

export const SUBREGION_CLUSTERS: SubregionCluster[] = (() => {
  const byCont = new Map<Continent, Map<string, CountryMeta[]>>();
  for (const cont of LEARNING_CONTINENT_ORDER) {
    byCont.set(cont, new Map());
  }
  for (const c of COUNTRIES) {
    const map = byCont.get(c.continent);
    if (!map) continue;
    const list = map.get(c.subregion) ?? [];
    list.push(c);
    map.set(c.subregion, list);
  }
  const clusters: SubregionCluster[] = [];
  for (const cont of LEARNING_CONTINENT_ORDER) {
    const map = byCont.get(cont);
    if (!map) continue;
    const preferred = SUBREGION_ORDER_BY_CONTINENT[cont] ?? [];
    const names = [...map.keys()].sort((a, b) => {
      const ia = preferred.indexOf(a);
      const ib = preferred.indexOf(b);
      if (ia !== -1 || ib !== -1) {
        return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
      }
      return a.localeCompare(b);
    });
    for (const name of names) {
      const countries = map.get(name) ?? [];
      clusters.push({
        id: `${cont}::${name}`,
        name,
        continent: cont,
        countries,
      });
    }
  }
  return clusters;
})();

// ==================== CARD ID & DIRECTION HELPERS ====================

export function makeCardId(countryId: string, direction: CardDirection): string {
  return `${countryId}:${direction}`;
}

export function getSiblingDirection(direction: CardDirection): CardDirection {
  return direction === 'pinpoint' ? 'identify' : 'pinpoint';
}

export function getEnabledDirections(style: LearnRecallStyle): CardDirection[] {
  if (style === 'pinpoint') return ['pinpoint'];
  if (style === 'identify') return ['identify'];
  return ['pinpoint', 'identify'];
}

export function createNewCard(countryId: string, direction: CardDirection): SrsCard {
  return {
    id: makeCardId(countryId, direction),
    countryId,
    direction,
    state: 'new',
    stability: 0,
    difficulty: 0,
    scheduledDays: 0,
    dueAt: 0,
    lastReviewedAt: 0,
    stepIndex: 0,
    reps: 0,
    lapses: 0,
  };
}

export function getOrCreateCard(
  store: SrsStore,
  countryId: string,
  direction: CardDirection,
): SrsCard {
  const id = makeCardId(countryId, direction);
  return store.cards[id] ?? createNewCard(countryId, direction);
}

// ==================== STUDY-DAY ROLLOVER (4:00 AM LOCAL) ====================

export function formatLocalDateKey(now = Date.now()): string {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Study-day key with 4:00 AM local rollover so late-night study stays on the same study day */
export function getStudyDayKey(now = Date.now()): string {
  return formatLocalDateKey(now - STUDY_DAY_ROLLOVER_HOUR * HOUR_MS);
}

/** Epoch ms for the start (4:00 AM local) of `dayOffset` study days from `now`'s study day */
export function getStartOfStudyDayMs(dayOffset: number, now = Date.now()): number {
  const shifted = new Date(now - STUDY_DAY_ROLLOVER_HOUR * HOUR_MS);
  const target = new Date(
    shifted.getFullYear(),
    shifted.getMonth(),
    shifted.getDate() + dayOffset,
    STUDY_DAY_ROLLOVER_HOUR,
    0,
    0,
    0,
  );
  return target.getTime();
}

export function isCardBuried(card: SrsCard | undefined, now = Date.now()): boolean {
  if (!card?.buriedUntilDay) return false;
  return card.buriedUntilDay === getStudyDayKey(now);
}

export function isCardLeech(card: SrsCard | undefined): boolean {
  return Boolean(card && !card.suspended && card.lapses >= LEECH_LAPSE_THRESHOLD);
}

export function isCardDue(card: SrsCard | undefined, now = Date.now()): boolean {
  if (!card || card.state === 'new' || card.suspended) return false;
  if (isCardBuried(card, now)) return false;
  return card.dueAt <= now;
}

// ==================== STORAGE & V1 -> V2 MIGRATION ====================

interface LegacySrsCardV1 {
  countryId?: string;
  box?: number;
  ease?: number;
  intervalHours?: number;
  nextReviewAt?: number;
  lastReviewedAt?: number;
  reps?: number;
  lapses?: number;
}

export function createEmptySrsStore(): SrsStore {
  return {
    version: 2,
    cards: {},
    dailyNewCounts: {},
    dailyExtraNew: {},
    totalReviews: 0,
    updatedAt: Date.now(),
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function isV2Card(raw: unknown): raw is SrsCard {
  if (!raw || typeof raw !== 'object') return false;
  const c = raw as Partial<SrsCard>;
  return (
    typeof c.id === 'string' &&
    typeof c.countryId === 'string' &&
    (c.direction === 'pinpoint' || c.direction === 'identify') &&
    (c.state === 'new' ||
      c.state === 'learning' ||
      c.state === 'review' ||
      c.state === 'relearning') &&
    typeof c.stability === 'number' &&
    typeof c.difficulty === 'number'
  );
}

/** Migrate v1 box/ease SRS store (or sanitize v2 store) seamlessly into FSRS-5 v2 */
export function migrateSrsStore(raw: unknown): SrsStore {
  if (!raw || typeof raw !== 'object') return createEmptySrsStore();
  const parsed = raw as Partial<SrsStore> & { version?: number; cards?: Record<string, unknown> };
  if (!parsed.cards || typeof parsed.cards !== 'object') return createEmptySrsStore();

  const migratedCards: Record<string, SrsCard> = {};
  const now = Date.now();

  for (const [key, val] of Object.entries(parsed.cards)) {
    if (isV2Card(val)) {
      migratedCards[val.id] = {
        id: val.id,
        countryId: val.countryId,
        direction: val.direction,
        state: val.state,
        stability: Number.isFinite(val.stability) ? Math.max(0, val.stability) : 0,
        difficulty: Number.isFinite(val.difficulty) ? clamp(val.difficulty, 0, 10) : 0,
        scheduledDays: Number.isFinite(val.scheduledDays) ? Math.max(0, val.scheduledDays) : 0,
        dueAt: Number.isFinite(val.dueAt) ? val.dueAt : 0,
        lastReviewedAt: Number.isFinite(val.lastReviewedAt) ? val.lastReviewedAt : 0,
        stepIndex: Math.max(0, Number(val.stepIndex) || 0),
        reps: Math.max(0, Number(val.reps) || 0),
        lapses: Math.max(0, Number(val.lapses) || 0),
        buriedUntilDay: typeof val.buriedUntilDay === 'string' ? val.buriedUntilDay : undefined,
        suspended: Boolean(val.suspended) || undefined,
      };
      continue;
    }

    // Legacy v1 card keyed by countryId
    const legacy = val as LegacySrsCardV1;
    const countryId = typeof legacy.countryId === 'string' ? legacy.countryId : key;
    if (!COUNTRY_BY_ID[countryId]) continue;

    const reps = Math.max(0, Number(legacy.reps) || 0);
    const lapses = Math.max(0, Number(legacy.lapses) || 0);
    const box = Math.max(0, Number(legacy.box) || 0);
    const ease = clamp(Number(legacy.ease) || 2.3, 1.3, 2.7);
    const intervalHours = Math.max(0, Number(legacy.intervalHours) || 0);
    const lastReviewedAt = Math.max(0, Number(legacy.lastReviewedAt) || 0);
    const nextReviewAt = Math.max(0, Number(legacy.nextReviewAt) || 0);

    const state: CardState =
      reps === 0 ? 'new' : box === 0 ? 'relearning' : box === 1 ? 'learning' : 'review';
    const stability =
      state === 'new'
        ? 0
        : Math.max(0.4, intervalHours > 0 ? intervalHours / 24 : box >= 2 ? 1 : 0.4);
    // Map SM-2 ease (1.3..2.7) inversely to FSRS difficulty (10..3)
    const difficulty =
      state === 'new' ? 0 : Number(clamp(10 - ((ease - 1.3) / 1.4) * 7, 1, 10).toFixed(2));
    const scheduledDays = intervalHours / 24;
    const dueAt =
      state === 'review' && intervalHours >= 24 && nextReviewAt > 0
        ? getStartOfStudyDayMs(
            Math.max(0, Math.round((nextReviewAt - now) / DAY_MS)),
            now,
          )
        : nextReviewAt;

    // Preserve prior progress across both directions so existing learners don't lose mastery
    for (const dir of ['pinpoint', 'identify'] as CardDirection[]) {
      const id = makeCardId(countryId, dir);
      migratedCards[id] = {
        id,
        countryId,
        direction: dir,
        state,
        stability: Number(stability.toFixed(3)),
        difficulty,
        scheduledDays: Number(scheduledDays.toFixed(4)),
        dueAt,
        lastReviewedAt,
        stepIndex: 0,
        reps,
        lapses,
      };
    }
  }

  return {
    version: 2,
    cards: migratedCards,
    dailyNewCounts:
      parsed.dailyNewCounts && typeof parsed.dailyNewCounts === 'object'
        ? { ...parsed.dailyNewCounts }
        : {},
    dailyExtraNew:
      parsed.dailyExtraNew && typeof parsed.dailyExtraNew === 'object'
        ? { ...parsed.dailyExtraNew }
        : {},
    totalReviews: Math.max(0, Number(parsed.totalReviews) || 0),
    updatedAt: Number(parsed.updatedAt) || now,
  };
}

export function loadSrsStore(track: LearnTrack = 'countries'): SrsStore {
  if (typeof window === 'undefined' || !window.localStorage) return createEmptySrsStore();
  try {
    const raw = window.localStorage.getItem(SRS_STORAGE_KEYS[track]);
    if (!raw) return createEmptySrsStore();
    const parsed = JSON.parse(raw) as { version?: number; cards?: unknown };
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      Array.isArray(parsed) ||
      !parsed.cards ||
      typeof parsed.cards !== 'object' ||
      Array.isArray(parsed.cards)
    ) {
      return createEmptySrsStore();
    }
    const migrated = migrateSrsStore(parsed);
    if (parsed.version !== 2) {
      saveSrsStore(migrated, track);
    }
    return migrated;
  } catch {
    return createEmptySrsStore();
  }
}

export function saveSrsStore(store: SrsStore, track: LearnTrack = 'countries'): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(SRS_STORAGE_KEYS[track], JSON.stringify(store));
  } catch {
    // Ignore storage quota / private-browsing errors
  }
}

export function clearSrsStore(track: LearnTrack = 'countries'): SrsStore {
  const empty = createEmptySrsStore();
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.removeItem(SRS_STORAGE_KEYS[track]);
    } catch {
      // Ignore storage errors
    }
  }
  return empty;
}

// ==================== STUDY ACTIVITY & DAILY STREAK ====================

export function createEmptyStudyActivity(): StudyActivityStore {
  return {
    version: 1,
    days: {},
    bestStreak: 0,
    updatedAt: Date.now(),
  };
}

export function loadStudyActivity(): StudyActivityStore {
  if (typeof window === 'undefined' || !window.localStorage) return createEmptyStudyActivity();
  try {
    const raw = window.localStorage.getItem(STUDY_ACTIVITY_KEY);
    if (!raw) return createEmptyStudyActivity();
    const parsed = JSON.parse(raw) as Partial<StudyActivityStore>;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      Array.isArray(parsed) ||
      !parsed.days ||
      typeof parsed.days !== 'object' ||
      Array.isArray(parsed.days)
    ) {
      return createEmptyStudyActivity();
    }
    return {
      version: 1,
      days: parsed.days,
      bestStreak: Number(parsed.bestStreak) || 0,
      updatedAt: Number(parsed.updatedAt) || Date.now(),
    };
  } catch {
    return createEmptyStudyActivity();
  }
}

export function saveStudyActivity(store: StudyActivityStore): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STUDY_ACTIVITY_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage errors
  }
}

export function getStudyStreakSummary(
  store: StudyActivityStore,
  now = Date.now(),
): StudyStreakSummary {
  const todayKey = getStudyDayKey(now);
  const todayCount = store.days[todayKey] ?? 0;

  let currentStreak = 0;
  const cursor = new Date(now - STUDY_DAY_ROLLOVER_HOUR * HOUR_MS);
  cursor.setHours(12, 0, 0, 0);
  if (todayCount === 0) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while ((store.days[formatLocalDateKey(cursor.getTime())] ?? 0) > 0) {
    currentStreak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    todayCount,
    currentStreak,
    bestStreak: Math.max(store.bestStreak, currentStreak),
    activeDaysTotal: Object.values(store.days).filter((v) => v > 0).length,
  };
}

export function recordStudyReview(
  prev: StudyActivityStore,
  count = 1,
  now = Date.now(),
): StudyActivityStore {
  if (!Number.isFinite(count) || count <= 0) return prev;
  const key = getStudyDayKey(now);
  const nextDays = {
    ...prev.days,
    [key]: (prev.days[key] ?? 0) + count,
  };
  const draft: StudyActivityStore = {
    version: 1,
    days: nextDays,
    bestStreak: prev.bestStreak,
    updatedAt: now,
  };
  const summary = getStudyStreakSummary(draft, now);
  const next: StudyActivityStore = {
    ...draft,
    bestStreak: Math.max(prev.bestStreak, summary.currentStreak),
  };
  saveStudyActivity(next);
  return next;
}

// ==================== FSRS-5 CORE EQUATIONS ====================

export function fsrsRetrievability(elapsedDays: number, stability: number): number {
  if (stability <= 0) return 0;
  const t = Math.max(0, elapsedDays);
  return Math.pow(1 + FSRS_FACTOR * (t / stability), FSRS_DECAY);
}

export function fsrsIntervalDays(
  stability: number,
  desiredRetention = DEFAULT_DESIRED_RETENTION,
): number {
  if (stability <= 0) return 1;
  const raw = (stability / FSRS_FACTOR) * (Math.pow(desiredRetention, 1 / FSRS_DECAY) - 1);
  return clamp(Math.round(raw), 1, MAX_INTERVAL_DAYS);
}

function fsrsInitialStability(rating: FsrsRating): number {
  return FSRS_W[rating - 1];
}

function fsrsInitialDifficulty(rating: FsrsRating): number {
  const d0 = FSRS_W[4] - Math.exp(FSRS_W[5] * (rating - 1)) + 1;
  return clamp(d0, 1, 10);
}

function fsrsNextDifficulty(d: number, rating: FsrsRating): number {
  const delta = -FSRS_W[6] * (rating - 3);
  const damped = d + delta * ((10 - d) / 9);
  const d0Easy = fsrsInitialDifficulty(4);
  const reverted = FSRS_W[7] * d0Easy + (1 - FSRS_W[7]) * damped;
  return clamp(reverted, 1, 10);
}

function fsrsShortTermStability(s: number, rating: FsrsRating): number {
  const safeS = Math.max(0.1, s);
  return Math.max(0.1, safeS * Math.exp(FSRS_W[17] * (rating - 3 + FSRS_W[18])));
}

function fsrsRecallStability(
  d: number,
  s: number,
  r: number,
  rating: 2 | 3 | 4,
): number {
  const safeS = Math.max(0.1, s);
  const hardPenalty = rating === 2 ? FSRS_W[15] : 1;
  const easyBonus = rating === 4 ? FSRS_W[16] : 1;
  const growth =
    Math.exp(FSRS_W[8]) *
    (11 - d) *
    Math.pow(safeS, -FSRS_W[9]) *
    (Math.exp(FSRS_W[10] * (1 - r)) - 1) *
    hardPenalty *
    easyBonus;
  return Math.max(0.1, safeS * (1 + growth));
}

function fsrsForgetStability(d: number, s: number, r: number): number {
  const safeS = Math.max(0.1, s);
  const next =
    FSRS_W[11] *
    Math.pow(d, -FSRS_W[12]) *
    (Math.pow(safeS + 1, FSRS_W[13]) - 1) *
    Math.exp(FSRS_W[14] * (1 - r));
  return clamp(next, 0.1, safeS);
}

function applyIntervalFuzz(days: number): number {
  if (days < 4) return days;
  const delta = Math.max(1, Math.round(days * 0.04));
  const offset = Math.floor(Math.random() * (delta * 2 + 1)) - delta;
  return clamp(days + offset, 1, MAX_INTERVAL_DAYS);
}

export function formatDurationMinutes(minutes: number): string {
  if (minutes < 1) return '<1m';
  if (minutes < 60) return `${Math.round(minutes)}m`;
  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)}h`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d`;
  if (days < 365) return `${(days / 30).toFixed(1).replace(/\.0$/, '')}mo`;
  return `${(days / 365).toFixed(1).replace(/\.0$/, '')}y`;
}

export function formatIntervalDays(days: number): string {
  return formatDurationMinutes(days * 24 * 60);
}

export function formatIntervalHours(hours: number): string {
  return formatDurationMinutes(hours * 60);
}

export function formatTimeUntilReview(dueAt: number, now = Date.now()): string {
  const diffMs = dueAt - now;
  if (diffMs <= 0) return 'Due now';
  const mins = diffMs / MIN_MS;
  if (mins < 60) return `in ${Math.max(1, Math.round(mins))}m`;
  const hours = diffMs / HOUR_MS;
  if (hours < 24) return `in ${Math.round(hours)}h`;
  const days = Math.round(hours / 24);
  if (days < 30) return `in ${days}d`;
  return `in ${(days / 30).toFixed(1).replace(/\.0$/, '')}mo`;
}

/**
 * Pure FSRS-5 state transition for a single card & rating.
 * - Learning/Relearning steps schedule in exact minutes.
 * - Graduated/Review intervals >= 1d snap to the 4:00 AM study-day rollover.
 * - Early reviews of Review cards use actual elapsed days so retrievability R ~ 1.0 prevents inflation.
 */
export function scheduleFsrsCard(
  card: SrsCard,
  rating: FsrsRating,
  now = Date.now(),
  options: { applyFuzz?: boolean } = {},
): { card: SrsCard; intervalText: string } {
  const useFuzz = Boolean(options.applyFuzz);
  const elapsedDays =
    card.lastReviewedAt > 0 ? Math.max(0, (now - card.lastReviewedAt) / DAY_MS) : 0;

  let nextState: CardState = card.state;
  let nextS = card.stability;
  let nextD = card.difficulty;
  let nextStepIndex = card.stepIndex;
  let nextLapses = card.lapses;
  let scheduledDays = card.scheduledDays;
  let dueAt = now;
  let intervalText = '1m';

  if (card.state === 'new') {
    nextS = fsrsInitialStability(rating);
    nextD = fsrsInitialDifficulty(rating);

    if (rating === 1) {
      const stepMin = LEARNING_STEPS_MIN[0];
      nextState = 'learning';
      nextStepIndex = 0;
      scheduledDays = stepMin / 1440;
      dueAt = now + stepMin * MIN_MS;
      intervalText = formatDurationMinutes(stepMin);
    } else if (rating === 2) {
      const stepMin = Math.round((LEARNING_STEPS_MIN[0] + LEARNING_STEPS_MIN[1]) / 2);
      nextState = 'learning';
      nextStepIndex = 0;
      scheduledDays = stepMin / 1440;
      dueAt = now + stepMin * MIN_MS;
      intervalText = formatDurationMinutes(stepMin);
    } else if (rating === 3) {
      const stepMin = LEARNING_STEPS_MIN[1];
      nextState = 'learning';
      nextStepIndex = 1;
      scheduledDays = stepMin / 1440;
      dueAt = now + stepMin * MIN_MS;
      intervalText = formatDurationMinutes(stepMin);
    } else {
      // Easy on a brand-new card graduates straight to Review
      const rawDays = fsrsIntervalDays(nextS);
      const finalDays = useFuzz ? applyIntervalFuzz(rawDays) : rawDays;
      nextState = 'review';
      nextStepIndex = 0;
      scheduledDays = finalDays;
      dueAt = getStartOfStudyDayMs(finalDays, now);
      intervalText = formatIntervalDays(finalDays);
    }
  } else if (card.state === 'learning' || card.state === 'relearning') {
    const steps = card.state === 'learning' ? LEARNING_STEPS_MIN : RELEARNING_STEPS_MIN;
    const isSameDay = elapsedDays < 1;

    nextD = fsrsNextDifficulty(card.difficulty || 5, rating);
    if (isSameDay) {
      nextS = fsrsShortTermStability(card.stability || FSRS_W[0], rating);
    } else {
      const r = fsrsRetrievability(elapsedDays, card.stability || FSRS_W[0]);
      nextS =
        rating === 1
          ? fsrsForgetStability(card.difficulty || 5, card.stability || FSRS_W[0], r)
          : fsrsRecallStability(card.difficulty || 5, card.stability || FSRS_W[0], r, rating);
    }

    if (rating === 1) {
      const stepMin = card.state === 'learning' ? LEARNING_STEPS_MIN[0] : 1;
      nextState = card.state;
      nextStepIndex = 0;
      scheduledDays = stepMin / 1440;
      dueAt = now + stepMin * MIN_MS;
      intervalText = formatDurationMinutes(stepMin);
    } else if (rating === 2) {
      const stepMin =
        card.state === 'learning'
          ? card.stepIndex === 0
            ? Math.round((LEARNING_STEPS_MIN[0] + LEARNING_STEPS_MIN[1]) / 2)
            : LEARNING_STEPS_MIN[Math.min(card.stepIndex, LEARNING_STEPS_MIN.length - 1)]
          : 6;
      nextState = card.state;
      nextStepIndex = card.stepIndex;
      scheduledDays = stepMin / 1440;
      dueAt = now + stepMin * MIN_MS;
      intervalText = formatDurationMinutes(stepMin);
    } else if (rating === 3) {
      if (card.stepIndex + 1 < steps.length) {
        const nextIdx = card.stepIndex + 1;
        const stepMin = steps[nextIdx];
        nextState = card.state;
        nextStepIndex = nextIdx;
        scheduledDays = stepMin / 1440;
        dueAt = now + stepMin * MIN_MS;
        intervalText = formatDurationMinutes(stepMin);
      } else {
        // Graduate to Review
        const rawDays = fsrsIntervalDays(nextS);
        const finalDays = useFuzz ? applyIntervalFuzz(rawDays) : rawDays;
        nextState = 'review';
        nextStepIndex = 0;
        scheduledDays = finalDays;
        dueAt = getStartOfStudyDayMs(finalDays, now);
        intervalText = formatIntervalDays(finalDays);
      }
    } else {
      // Easy graduates immediately and stays strictly above Good's graduation interval
      const goodS = isSameDay
        ? fsrsShortTermStability(card.stability || FSRS_W[0], 3)
        : fsrsRecallStability(
            card.difficulty || 5,
            card.stability || FSRS_W[0],
            fsrsRetrievability(elapsedDays, card.stability || FSRS_W[0]),
            3,
          );
      const goodDays = fsrsIntervalDays(goodS);
      const rawDays = clamp(Math.max(goodDays + 1, fsrsIntervalDays(nextS)), 1, MAX_INTERVAL_DAYS);
      const finalDays = useFuzz ? applyIntervalFuzz(rawDays) : rawDays;
      nextState = 'review';
      nextStepIndex = 0;
      scheduledDays = finalDays;
      dueAt = getStartOfStudyDayMs(finalDays, now);
      intervalText = formatIntervalDays(finalDays);
    }
  } else {
    // Review card
    const r = fsrsRetrievability(elapsedDays, card.stability);
    nextD = fsrsNextDifficulty(card.difficulty || 5, rating);

    if (rating === 1) {
      // Lapse: move to Relearning with post-lapse stability (does NOT reset memory to zero)
      nextS = fsrsForgetStability(card.difficulty || 5, card.stability, r);
      const stepMin = RELEARNING_STEPS_MIN[0];
      nextState = 'relearning';
      nextStepIndex = 0;
      nextLapses += 1;
      scheduledDays = stepMin / 1440;
      dueAt = now + stepMin * MIN_MS;
      intervalText = formatDurationMinutes(stepMin);
    } else {
      const sHard = fsrsRecallStability(card.difficulty || 5, card.stability, r, 2);
      const sGood = fsrsRecallStability(card.difficulty || 5, card.stability, r, 3);
      const sEasy = fsrsRecallStability(card.difficulty || 5, card.stability, r, 4);

      const isEarlySameDay = elapsedDays < 0.5;
      const hardDays = fsrsIntervalDays(sHard);
      let goodDays = fsrsIntervalDays(sGood);
      let easyDays = fsrsIntervalDays(sEasy);

      if (!isEarlySameDay) {
        if (goodDays <= hardDays && hardDays < MAX_INTERVAL_DAYS) {
          goodDays = hardDays + 1;
        }
        if (easyDays <= goodDays && goodDays < MAX_INTERVAL_DAYS) {
          easyDays = goodDays + 1;
        }
      }

      nextS = rating === 2 ? sHard : rating === 3 ? sGood : sEasy;
      const rawDays = rating === 2 ? hardDays : rating === 3 ? goodDays : easyDays;
      const finalDays = useFuzz && !isEarlySameDay ? applyIntervalFuzz(rawDays) : rawDays;

      nextState = 'review';
      nextStepIndex = 0;
      scheduledDays = finalDays;
      dueAt = getStartOfStudyDayMs(finalDays, now);
      intervalText = formatIntervalDays(finalDays);
    }
  }

  const updated: SrsCard = {
    ...card,
    state: nextState,
    stability: Number(nextS.toFixed(3)),
    difficulty: Number(nextD.toFixed(3)),
    scheduledDays: Number(scheduledDays.toFixed(4)),
    dueAt,
    lastReviewedAt: now,
    stepIndex: nextStepIndex,
    reps: card.reps + 1,
    lapses: nextLapses,
    buriedUntilDay: undefined,
  };

  return { card: updated, intervalText };
}

const RATING_LABELS: Record<FsrsRating, string> = {
  1: 'Again',
  2: 'Hard',
  3: 'Good',
  4: 'Easy',
};

/** Preview exact Anki 1-4 button intervals for a card before committing */
export function previewFsrsRatings(card: SrsCard, now = Date.now()): FsrsRatingPreview[] {
  return ([1, 2, 3, 4] as FsrsRating[]).map((rating) => {
    const { card: nextCard, intervalText } = scheduleFsrsCard(card, rating, now, {
      applyFuzz: false,
    });
    return {
      rating,
      quality: RATING_TO_QUALITY[rating],
      label: RATING_LABELS[rating],
      intervalText,
      card: nextCard,
    };
  });
}

/** Suggest an Anki 1-4 rating objectively from interactive attempt performance + response time */
export function suggestFsrsRating(
  correct: boolean,
  attempts: number,
  usedHint: boolean,
  responseTimeMs?: number,
): FsrsRating {
  if (!correct) return 1; // Again
  if (attempts >= 2 || usedHint) return 2; // Hard
  if (typeof responseTimeMs === 'number' && responseTimeMs > 9000) return 2; // Slow struggle -> Hard
  if (typeof responseTimeMs === 'number' && responseTimeMs <= 3000) return 4; // Instant clean recall -> Easy
  return 3; // Good
}

export function qualityFromAttempt(
  correct: boolean,
  attempts: number,
  usedHint: boolean,
  responseTimeMs?: number,
): SrsQuality {
  return RATING_TO_QUALITY[suggestFsrsRating(correct, attempts, usedHint, responseTimeMs)];
}

/** Commit an FSRS-5 review to the store, increment daily new count if New, and optionally bury sibling */
export function applyFsrsReview(
  prevStore: SrsStore,
  countryId: string,
  direction: CardDirection,
  rating: FsrsRating,
  options: {
    now?: number;
    track?: LearnTrack;
    burySibling?: boolean;
    applyFuzz?: boolean;
    persist?: boolean;
  } = {},
): { store: SrsStore; card: SrsCard; intervalText: string; becameLeech: boolean } {
  const now = options.now ?? Date.now();
  const track = options.track ?? 'countries';
  const burySibling = options.burySibling ?? true;
  const persist = options.persist ?? true;

  const existing = getOrCreateCard(prevStore, countryId, direction);
  const wasNew = existing.state === 'new';
  const prevLapses = existing.lapses;

  const { card: nextCard, intervalText } = scheduleFsrsCard(existing, rating, now, {
    applyFuzz: options.applyFuzz ?? true,
  });

  const todayKey = getStudyDayKey(now);
  const nextCards: Record<string, SrsCard> = {
    ...prevStore.cards,
    [nextCard.id]: nextCard,
  };

  // Sibling burying: bury opposite direction for the rest of this study day
  if (burySibling) {
    const sibDir = getSiblingDirection(direction);
    const sibId = makeCardId(countryId, sibDir);
    const sibCard = prevStore.cards[sibId] ?? createNewCard(countryId, sibDir);
    if (!sibCard.suspended) {
      nextCards[sibId] = {
        ...sibCard,
        buriedUntilDay: todayKey,
      };
    }
  }

  const nextDailyNewCounts = wasNew
    ? {
        ...prevStore.dailyNewCounts,
        [todayKey]: (prevStore.dailyNewCounts[todayKey] ?? 0) + 1,
      }
    : prevStore.dailyNewCounts;

  const store: SrsStore = {
    ...prevStore,
    cards: nextCards,
    dailyNewCounts: nextDailyNewCounts,
    totalReviews: (Number(prevStore.totalReviews) || 0) + 1,
    updatedAt: now,
  };

  if (persist) {
    saveSrsStore(store, track);
  }

  const becameLeech =
    prevLapses < LEECH_LAPSE_THRESHOLD && nextCard.lapses >= LEECH_LAPSE_THRESHOLD;

  return { store, card: nextCard, intervalText, becameLeech };
}

/** Mark a card as already known (graduates immediately via Easy rating) */
export function markCardAsKnown(
  prevStore: SrsStore,
  countryId: string,
  direction: CardDirection,
  now = Date.now(),
  track: LearnTrack = 'countries',
  burySibling = true,
): { store: SrsStore; card: SrsCard; intervalText: string } {
  const res = applyFsrsReview(prevStore, countryId, direction, 4, {
    now,
    track,
    burySibling,
    applyFuzz: false,
  });
  return { store: res.store, card: res.card, intervalText: res.intervalText };
}

/** Bury a card until the next study day (4:00 AM rollover) without affecting its FSRS stats */
export function buryCardForToday(
  prevStore: SrsStore,
  countryId: string,
  direction: CardDirection,
  now = Date.now(),
  track: LearnTrack = 'countries',
): SrsStore {
  const existing = getOrCreateCard(prevStore, countryId, direction);
  const store: SrsStore = {
    ...prevStore,
    cards: {
      ...prevStore.cards,
      [existing.id]: {
        ...existing,
        buriedUntilDay: getStudyDayKey(now),
      },
    },
    updatedAt: now,
  };
  saveSrsStore(store, track);
  return store;
}

/** Suspend or unsuspend a card (suspended cards never enter daily study queues) */
export function setCardSuspended(
  prevStore: SrsStore,
  countryId: string,
  direction: CardDirection,
  suspended: boolean,
  now = Date.now(),
  track: LearnTrack = 'countries',
): SrsStore {
  const existing = getOrCreateCard(prevStore, countryId, direction);
  const store: SrsStore = {
    ...prevStore,
    cards: {
      ...prevStore.cards,
      [existing.id]: {
        ...existing,
        suspended: suspended || undefined,
      },
    },
    updatedAt: now,
  };
  saveSrsStore(store, track);
  return store;
}

/** Grant extra New cards for today's study day (Anki Custom Study "+N New Cards") */
export function addExtraNewCardsToday(
  prevStore: SrsStore,
  extraCount: number,
  now = Date.now(),
  track: LearnTrack = 'countries',
): SrsStore {
  const todayKey = getStudyDayKey(now);
  const store: SrsStore = {
    ...prevStore,
    dailyExtraNew: {
      ...prevStore.dailyExtraNew,
      [todayKey]: (prevStore.dailyExtraNew[todayKey] ?? 0) + Math.max(1, extraCount),
    },
    updatedAt: now,
  };
  saveSrsStore(store, track);
  return store;
}

// ==================== MASTERY TIERS, STATS & FORECASTS ====================

export function getCardMasteryTier(card?: SrsCard | null): MasteryTier {
  if (!card || card.state === 'new') return 'new';
  if (card.state === 'learning' || card.state === 'relearning') return 'learning';
  if (card.stability >= MATURE_STABILITY_DAYS) return 'mastered';
  return 'familiar';
}

/** Aggregate a country's mastery tier across enabled directions (for 3D globe coloring) */
export function getCountryMasteryTier(
  store: SrsStore,
  countryId: string,
  recallStyle: LearnRecallStyle = 'mixed',
): MasteryTier {
  const dirs = getEnabledDirections(recallStyle);
  const tiers = dirs.map((d) => getCardMasteryTier(store.cards[makeCardId(countryId, d)]));
  if (tiers.every((t) => t === 'new')) return 'new';
  if (tiers.some((t) => t === 'learning')) return 'learning';
  if (tiers.every((t) => t === 'mastered')) return 'mastered';
  if (tiers.some((t) => t === 'familiar' || t === 'mastered')) {
    return tiers.some((t) => t === 'new') ? 'learning' : 'familiar';
  }
  return 'learning';
}

export function getSrsPoolStats(
  pool: CountryMeta[],
  store: SrsStore,
  recallStyle: LearnRecallStyle = 'mixed',
  now = Date.now(),
): SrsPoolStats {
  const dirs = getEnabledDirections(recallStyle);
  let newCount = 0;
  let learningCount = 0;
  let familiarCount = 0;
  let masteredCount = 0;
  let dueCount = 0;
  let leechCount = 0;
  let suspendedCount = 0;

  for (const c of pool) {
    for (const dir of dirs) {
      const card = store.cards[makeCardId(c.id, dir)];
      if (card?.suspended) {
        suspendedCount++;
        continue;
      }
      const tier = getCardMasteryTier(card);
      if (tier === 'new') newCount++;
      else if (tier === 'learning') learningCount++;
      else if (tier === 'familiar') familiarCount++;
      else masteredCount++;

      if (isCardDue(card, now)) dueCount++;
      if (isCardLeech(card)) leechCount++;
    }
  }

  return {
    total: pool.length * dirs.length - suspendedCount,
    newCount,
    learningCount,
    familiarCount,
    masteredCount,
    dueCount,
    leechCount,
    suspendedCount,
  };
}

export function getSrsReviewForecast(
  pool: CountryMeta[],
  store: SrsStore,
  recallStyle: LearnRecallStyle = 'mixed',
  now = Date.now(),
): SrsReviewForecast {
  const dirs = getEnabledDirections(recallStyle);
  const in24h = now + DAY_MS;
  const in7d = now + 7 * DAY_MS;
  let dueNow = 0;
  let dueNext24h = 0;
  let dueNext7d = 0;

  for (const c of pool) {
    for (const dir of dirs) {
      const card = store.cards[makeCardId(c.id, dir)];
      if (!card || card.state === 'new' || card.suspended) continue;
      if (card.dueAt <= now) {
        dueNow++;
      } else if (card.dueAt <= in24h) {
        dueNext24h++;
      } else if (card.dueAt <= in7d) {
        dueNext7d++;
      }
    }
  }

  return { dueNow, dueNext24h, dueNext7d };
}

/** Compute canonical Anki 3-counter queue stats (New / Learning / Review) */
export function getDeckQueueCounts(
  pool: CountryMeta[],
  store: SrsStore,
  recallStyle: LearnRecallStyle,
  dailyNewLimit: LearnDailyNewLimit,
  burySiblings = true,
  now = Date.now(),
): DeckQueueCounts {
  const dirs = getEnabledDirections(recallStyle);
  const todayKey = getStudyDayKey(now);
  const newIntroducedToday = store.dailyNewCounts[todayKey] ?? 0;
  const extraNewToday = store.dailyExtraNew[todayKey] ?? 0;
  const effectiveNewLimit =
    dailyNewLimit >= 999 ? 9999 : dailyNewLimit + extraNewToday;
  const remainingNewBudget = Math.max(0, effectiveNewLimit - newIntroducedToday);

  let newUnseenTotal = 0;
  let learningCount = 0;
  let learningDueNow = 0;
  let learningAheadCount = 0;
  let reviewCount = 0;
  let buriedCount = 0;
  let leechCount = 0;
  let suspendedCount = 0;
  const endOfTodayMs = getStartOfStudyDayMs(1, now);

  for (const c of pool) {
    let countryHasNewAvailable = false;

    for (const dir of dirs) {
      const card = store.cards[makeCardId(c.id, dir)];
      if (card?.suspended) {
        suspendedCount++;
        continue;
      }
      if (isCardLeech(card)) leechCount++;

      const buried = isCardBuried(card, now);
      if (buried) {
        buriedCount++;
        continue;
      }

      if (!card || card.state === 'new') {
        if (burySiblings && dirs.length > 1) {
          // Only one new sibling per country can be introduced on the same study day
          if (!countryHasNewAvailable) {
            countryHasNewAvailable = true;
            newUnseenTotal++;
          }
        } else {
          newUnseenTotal++;
        }
      } else if (card.state === 'learning' || card.state === 'relearning') {
        if (card.dueAt <= endOfTodayMs) {
          learningCount++;
          if (card.dueAt <= now) {
            learningDueNow++;
          } else if (card.dueAt <= now + LEARN_AHEAD_LIMIT_MS) {
            learningAheadCount++;
          }
        }
      } else if (card.state === 'review') {
        if (card.dueAt <= now) {
          reviewCount++;
        }
      }
    }
  }

  const newCount = Math.min(newUnseenTotal, remainingNewBudget);
  const totalActionable = newCount + learningCount + reviewCount;

  return {
    newCount,
    newUnseenTotal,
    newIntroducedToday,
    effectiveNewLimit,
    learningCount,
    learningDueNow,
    learningAheadCount,
    reviewCount,
    totalActionable,
    buriedCount,
    leechCount,
    suspendedCount,
  };
}

/** Total cards due right now across a pool & store (for TopBar badge) */
export function getTotalDueCardsCount(
  pool: CountryMeta[],
  store: SrsStore,
  recallStyle: LearnRecallStyle = 'mixed',
  now = Date.now(),
): number {
  const dirs = getEnabledDirections(recallStyle);
  let count = 0;
  for (const c of pool) {
    for (const dir of dirs) {
      if (isCardDue(store.cards[makeCardId(c.id, dir)], now)) count++;
    }
  }
  return count;
}

/** Return trouble-spot cards (Leeches, highest lapses, highest FSRS difficulty) */
export function getTroubleSpotCards(
  pool: CountryMeta[],
  store: SrsStore,
  recallStyle: LearnRecallStyle = 'mixed',
  limit = 15,
): { country: CountryMeta; direction: CardDirection; card: SrsCard }[] {
  const dirs = getEnabledDirections(recallStyle);
  const scored: { country: CountryMeta; direction: CardDirection; card: SrsCard }[] = [];

  for (const country of pool) {
    for (const direction of dirs) {
      const card = store.cards[makeCardId(country.id, direction)];
      if (!card || card.suspended || card.state === 'new') continue;
      if (card.lapses > 0 || card.difficulty >= 7.0 || card.state === 'relearning') {
        scored.push({ country, direction, card });
      }
    }
  }

  scored.sort((a, b) => {
    if (b.card.lapses !== a.card.lapses) return b.card.lapses - a.card.lapses;
    if (b.card.difficulty !== a.card.difficulty) return b.card.difficulty - a.card.difficulty;
    return a.card.stability - b.card.stability;
  });

  return scored.slice(0, limit);
}

/** Unique trouble-spot countries (for Custom Lists snapshot capture) */
export function getTroubleSpotCountries(
  pool: CountryMeta[],
  store: SrsStore,
  recallStyle: LearnRecallStyle = 'mixed',
  limit = 15,
): CountryMeta[] {
  const cards = getTroubleSpotCards(pool, store, recallStyle, limit * 2);
  const seen = new Set<string>();
  const countries: CountryMeta[] = [];
  for (const item of cards) {
    if (!seen.has(item.country.id)) {
      seen.add(item.country.id);
      countries.push(item.country);
      if (countries.length >= limit) break;
    }
  }
  return countries;
}

/** Learned cards matching a Cram/Custom Study filter (weakest stability first) */
export function getLearnedCardsByFilter(
  pool: CountryMeta[],
  store: SrsStore,
  recallStyle: LearnRecallStyle,
  filter: DrillFilter,
  now = Date.now(),
): { country: CountryMeta; direction: CardDirection; card: SrsCard }[] {
  const dirs = getEnabledDirections(recallStyle);
  const matched: { country: CountryMeta; direction: CardDirection; card: SrsCard }[] = [];

  for (const country of pool) {
    for (const direction of dirs) {
      const card = store.cards[makeCardId(country.id, direction)];
      if (!card || card.suspended || card.state === 'new') continue;
      const tier = getCardMasteryTier(card);
      if (filter !== 'all-learned' && tier !== filter) continue;
      matched.push({ country, direction, card });
    }
  }

  return matched.sort((a, b) => {
    const dueA = isCardDue(a.card, now) ? 0 : 1;
    const dueB = isCardDue(b.card, now) ? 0 : 1;
    if (dueA !== dueB) return dueA - dueB;
    if (a.card.stability !== b.card.stability) return a.card.stability - b.card.stability;
    return a.card.lastReviewedAt - b.card.lastReviewedAt;
  });
}

// ==================== GEOGRAPHIC ORDERING & ANKI QUEUE SELECTION ====================

/** Order countries along a smooth geographic chain (NW -> nearest neighbors) so the 3D globe glides naturally */
export function orderCountriesGeographically(
  countries: CountryMeta[],
  dataset: WorldGeoDataset,
): CountryMeta[] {
  if (countries.length <= 2) return [...countries];

  const coords = new Map<string, [number, number]>();
  for (const c of countries) {
    const gf = dataset.featureByCountryId.get(c.id);
    coords.set(c.id, gf?.focusCenter ?? c.focusCenter ?? [0, 0]);
  }

  const remaining = [...countries];
  remaining.sort((a, b) => {
    const [lonA, latA] = coords.get(a.id) ?? [0, 0];
    const [lonB, latB] = coords.get(b.id) ?? [0, 0];
    return latB - latA || lonA - lonB;
  });

  const ordered: CountryMeta[] = [remaining.shift()!];
  while (remaining.length > 0) {
    const lastCoord = coords.get(ordered[ordered.length - 1].id) ?? [0, 0];
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const candCoord = coords.get(remaining[i].id) ?? [0, 0];
      const d = geoDistanceKm(lastCoord, candCoord);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    ordered.push(remaining.splice(bestIdx, 1)[0]);
  }

  return ordered;
}

/** Pick the next geographically cohesive batch of New cards in sequential continent order */
export function pickNextNewCards(
  pool: CountryMeta[],
  store: SrsStore,
  dataset: WorldGeoDataset,
  recallStyle: LearnRecallStyle,
  count: number,
  burySiblings = true,
  now = Date.now(),
  excludeCardIds?: Set<string>,
): StudyQueueItem[] {
  if (pool.length === 0 || count <= 0) return [];
  const dirs = getEnabledDirections(recallStyle);

  // Collect available new cards; when burySiblings is ON and both directions enabled,
  // pick pinpoint first for brand-new countries, then identify on a later day.
  const newCandidates: { country: CountryMeta; direction: CardDirection; card: SrsCard }[] = [];
  for (const country of pool) {
    for (const dir of dirs) {
      const cardId = makeCardId(country.id, dir);
      if (excludeCardIds?.has(cardId)) continue;
      const card = store.cards[cardId];
      if (card?.suspended || isCardBuried(card, now)) continue;
      if (!card || card.state === 'new') {
        newCandidates.push({
          country,
          direction: dir,
          card: card ?? createNewCard(country.id, dir),
        });
        if (burySiblings && dirs.length > 1) {
          break; // Only introduce one direction per country per day
        }
      }
    }
  }

  if (newCandidates.length === 0) return [];

  const contOrder = new Map<Continent, number>();
  LEARNING_CONTINENT_ORDER.forEach((cont, idx) => contOrder.set(cont, idx));
  const subOrder = new Map<string, number>();
  SUBREGION_CLUSTERS.forEach((cl, idx) => subOrder.set(`${cl.continent}::${cl.name}`, idx));

  const bySub = new Map<string, typeof newCandidates>();
  for (const cand of newCandidates) {
    const key = `${cand.country.continent}::${cand.country.subregion}`;
    const list = bySub.get(key) ?? [];
    list.push(cand);
    bySub.set(key, list);
  }

  const subEntries = [...bySub.entries()].sort((a, b) => {
    const contA = a[1][0].country.continent;
    const contB = b[1][0].country.continent;
    const cRankA = contOrder.get(contA) ?? 99;
    const cRankB = contOrder.get(contB) ?? 99;
    if (cRankA !== cRankB) return cRankA - cRankB;

    const aStarted = pool.some(
      (c) =>
        c.continent === contA &&
        c.subregion === a[1][0].country.subregion &&
        getCountryMasteryTier(store, c.id, recallStyle) !== 'new',
    );
    const bStarted = pool.some(
      (c) =>
        c.continent === contB &&
        c.subregion === b[1][0].country.subregion &&
        getCountryMasteryTier(store, c.id, recallStyle) !== 'new',
    );
    if (aStarted !== bStarted) return aStarted ? -1 : 1;
    return (subOrder.get(a[0]) ?? 999) - (subOrder.get(b[0]) ?? 999);
  });

  const chosenSub = subEntries[0][1];
  const activeContinent = chosenSub[0].country.continent;
  const geoOrderedCountries = orderCountriesGeographically(
    chosenSub.map((x) => x.country),
    dataset,
  );
  const subMap = new Map(chosenSub.map((x) => [x.country.id, x]));
  const picked = geoOrderedCountries
    .map((c) => subMap.get(c.id)!)
    .filter(Boolean)
    .slice(0, count);

  if (picked.length < count && newCandidates.length > picked.length) {
    const pickedCardIds = new Set(picked.map((x) => x.card.id));
    const anchor = picked[picked.length - 1].country;
    const anchorPos =
      dataset.featureByCountryId.get(anchor.id)?.focusCenter ?? anchor.focusCenter ?? [0, 0];
    const extras = newCandidates
      .filter((x) => !pickedCardIds.has(x.card.id))
      .sort((a, b) => {
        const sameA = a.country.continent === activeContinent ? 0 : 1;
        const sameB = b.country.continent === activeContinent ? 0 : 1;
        if (sameA !== sameB) return sameA - sameB;
        const cRankA = contOrder.get(a.country.continent) ?? 99;
        const cRankB = contOrder.get(b.country.continent) ?? 99;
        if (cRankA !== cRankB) return cRankA - cRankB;
        const posA =
          dataset.featureByCountryId.get(a.country.id)?.focusCenter ??
          a.country.focusCenter ?? [0, 0];
        const posB =
          dataset.featureByCountryId.get(b.country.id)?.focusCenter ??
          b.country.focusCenter ?? [0, 0];
        return geoDistanceKm(anchorPos, posA) - geoDistanceKm(anchorPos, posB);
      })
      .slice(0, count - picked.length);
    picked.push(...extras);
  }

  return picked.map((x) => ({
    cardId: x.card.id,
    country: x.country,
    direction: x.direction,
    card: x.card,
    queueKind: 'new' as const,
  }));
}

/**
 * Pick the next card from the unified Anki v3 deck queue:
 * 1. Intra-day Learning / Relearning cards due NOW (avoiding immediate repeat if possible)
 * 2. Due Review cards (lowest retrievability / most overdue first)
 * 3. New cards within today's daily new-card budget (interleaved smoothly)
 * 4. Learn-Ahead Learning / Relearning cards (due within 20m) so the user can finish cleanly
 */
export function pickNextAnkiCard(input: {
  pool: CountryMeta[];
  store: SrsStore;
  dataset: WorldGeoDataset;
  recallStyle: LearnRecallStyle;
  dailyNewLimit: LearnDailyNewLimit;
  burySiblings?: boolean;
  lastCardId?: string | null;
  reviewsSinceLastNew?: number;
  stagedNewCardIds?: string[];
  now?: number;
}): StudyQueueItem | null {
  const {
    pool,
    store,
    dataset,
    recallStyle,
    dailyNewLimit,
    burySiblings = true,
    lastCardId = null,
    reviewsSinceLastNew = 0,
    stagedNewCardIds = [],
    now = Date.now(),
  } = input;

  if (pool.length === 0) return null;
  const dirs = getEnabledDirections(recallStyle);
  const endOfTodayMs = getStartOfStudyDayMs(1, now);

  const learningDueNow: StudyQueueItem[] = [];
  const learningAhead: StudyQueueItem[] = [];
  const reviewDue: (StudyQueueItem & { retrievability: number })[] = [];

  for (const country of pool) {
    for (const direction of dirs) {
      const cardId = makeCardId(country.id, direction);
      const card = store.cards[cardId];
      if (!card || card.suspended || isCardBuried(card, now)) continue;

      if (card.state === 'learning' || card.state === 'relearning') {
        if (card.dueAt <= now) {
          learningDueNow.push({ cardId, country, direction, card, queueKind: 'learning' });
        } else if (card.dueAt <= Math.min(endOfTodayMs, now + LEARN_AHEAD_LIMIT_MS)) {
          learningAhead.push({
            cardId,
            country,
            direction,
            card,
            queueKind: 'learning',
            isLearnAhead: true,
          });
        }
      } else if (card.state === 'review' && card.dueAt <= now) {
        const elapsedDays = Math.max(0, (now - card.lastReviewedAt) / DAY_MS);
        const r = fsrsRetrievability(elapsedDays, card.stability);
        reviewDue.push({
          cardId,
          country,
          direction,
          card,
          queueKind: 'review',
          retrievability: r,
        });
      }
    }
  }

  learningDueNow.sort((a, b) => a.card.dueAt - b.card.dueAt);
  learningAhead.sort((a, b) => a.card.dueAt - b.card.dueAt);
  // Most urgent (lowest retrievability / most overdue) reviews first
  reviewDue.sort((a, b) => a.retrievability - b.retrievability || a.card.dueAt - b.card.dueAt);

  // 1. Learning/relearning cards due right now (preferring non-immediate repeat)
  if (learningDueNow.length > 0) {
    const nonRepeat = learningDueNow.find((x) => x.cardId !== lastCardId);
    if (nonRepeat) return nonRepeat;
    if (reviewDue.length === 0 && stagedNewCardIds.length === 0) {
      return learningDueNow[0];
    }
  }

  // Resolve any staged (already previewed) new cards that are still new & unburied
  const stagedAvailable: StudyQueueItem[] = [];
  for (const cid of stagedNewCardIds) {
    const [countryId, dir] = cid.split(':') as [string, CardDirection];
    const country = COUNTRY_BY_ID[countryId];
    if (!country || !pool.some((c) => c.id === countryId)) continue;
    const card = store.cards[cid] ?? createNewCard(countryId, dir);
    if (card.state === 'new' && !card.suspended && !isCardBuried(card, now)) {
      stagedAvailable.push({ cardId: cid, country, direction: dir, card, queueKind: 'new' });
    }
  }

  // 2. Interleave staged new cards with due reviews (every 3 reviews, or immediately if no reviews)
  const shouldServeStagedNew =
    stagedAvailable.length > 0 && (reviewDue.length === 0 || reviewsSinceLastNew >= 3);
  if (shouldServeStagedNew) {
    const nonRepeat = stagedAvailable.find((x) => x.cardId !== lastCardId);
    return nonRepeat ?? stagedAvailable[0];
  }

  // 3. Due Review cards
  if (reviewDue.length > 0) {
    const nonRepeat = reviewDue.find((x) => x.cardId !== lastCardId);
    const picked = nonRepeat ?? reviewDue[0];
    return {
      cardId: picked.cardId,
      country: picked.country,
      direction: picked.direction,
      card: picked.card,
      queueKind: 'review',
    };
  }

  // 4. Pull fresh New cards if within today's daily budget
  const counts = getDeckQueueCounts(pool, store, recallStyle, dailyNewLimit, burySiblings, now);
  if (counts.newCount > 0) {
    const fresh = pickNextNewCards(pool, store, dataset, recallStyle, 1, burySiblings, now);
    if (fresh[0]) return fresh[0];
  }

  // 5. Fallback: any learning card due now (even if repeat) or within Learn-Ahead window
  if (learningDueNow.length > 0) return learningDueNow[0];
  if (learningAhead.length > 0) {
    const nonRepeat = learningAhead.find((x) => x.cardId !== lastCardId);
    return nonRepeat ?? learningAhead[0];
  }

  return null;
}

/** Check whether a country has never been seen on ANY direction in this track (needs quick geo preview) */
export function countryNeedsGeoPreview(store: SrsStore, countryId: string): boolean {
  const p = store.cards[makeCardId(countryId, 'pinpoint')];
  const i = store.cards[makeCardId(countryId, 'identify')];
  const pSeen = Boolean(p && p.reps > 0);
  const iSeen = Boolean(i && i.reps > 0);
  return !pSeen && !iSeen;
}

/** Find the 3 nearest neighboring sovereign countries for spatial anchoring during Preview */
export function getNearbyCountries(
  country: CountryMeta,
  dataset: WorldGeoDataset,
  limit = 3,
): CountryMeta[] {
  const originFeat = dataset.featureByCountryId.get(country.id);
  const origin = originFeat?.focusCenter ?? country.focusCenter;
  if (!origin) return [];

  return COUNTRIES.filter((c) => c.id !== country.id)
    .map((c) => {
      const feat = dataset.featureByCountryId.get(c.id);
      const pos = feat?.focusCenter ?? c.focusCenter;
      const dist = pos ? geoDistanceKm(origin, pos) : Infinity;
      return { country: c, dist };
    })
    .sort((a, b) => a.dist - b.dist)
    .slice(0, limit)
    .map((x) => x.country);
}
