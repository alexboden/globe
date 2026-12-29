import { COUNTRIES, type Continent, type CountryMeta } from '../data/countries';
import { geoDistanceKm, type WorldGeoDataset } from '../globe/geoData';

const SRS_STORAGE_KEYS: Record<LearnTrack, string> = {
  countries: 'meridian_srs_v1',
  capitals: 'meridian_srs_capitals_v1',
  flags: 'meridian_srs_flags_v1',
};
const STUDY_ACTIVITY_KEY = 'meridian_study_activity_v1';

export type LearnTrack = 'countries' | 'capitals' | 'flags';
export type MasteryTier = 'new' | 'learning' | 'familiar' | 'mastered';
export type SrsQuality = 'again' | 'hard' | 'good' | 'easy';
export type LearnRecallStyle = 'pinpoint' | 'identify' | 'mixed';
export type LearnBatchSize = 5 | 10 | 'all';
export type DrillFilter = 'all-learned' | 'learning' | 'familiar' | 'mastered';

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
  countryId: string;
  /** Leitner / SRS progression box: 0 = new/lapsed, 1 = learning, 2-3 = familiar, 4+ = mastered */
  box: number;
  /** SM-2 ease factor (1.3 .. 2.7) */
  ease: number;
  /** Current review interval in hours */
  intervalHours: number;
  /** Epoch ms when the card is next due */
  nextReviewAt: number;
  /** Epoch ms of last review */
  lastReviewedAt: number;
  /** Total reviews logged */
  reps: number;
  /** Times missed / lapsed */
  lapses: number;
  /** Consecutive 1st-try clean recalls */
  streak: number;
}

export interface SrsStore {
  version: 1;
  cards: Record<string, SrsCard>;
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
  total: number;
  newCount: number;
  learningCount: number;
  familiarCount: number;
  masteredCount: number;
  dueCount: number;
}

const HOUR_MS = 60 * 60 * 1000;
const DAY_HOURS = 24;
const MAX_INTERVAL_HOURS = 90 * DAY_HOURS;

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

export function createEmptySrsStore(): SrsStore {
  return {
    version: 1,
    cards: {},
    totalReviews: 0,
    updatedAt: Date.now(),
  };
}

export function loadSrsStore(track: LearnTrack = 'countries'): SrsStore {
  if (typeof window === 'undefined' || !window.localStorage) return createEmptySrsStore();
  try {
    const raw = window.localStorage.getItem(SRS_STORAGE_KEYS[track]);
    if (!raw) return createEmptySrsStore();
    const parsed = JSON.parse(raw) as Partial<SrsStore>;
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
    return {
      version: 1,
      cards: parsed.cards,
      totalReviews: Number(parsed.totalReviews) || 0,
      updatedAt: Number(parsed.updatedAt) || Date.now(),
    };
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

export function formatLocalDateKey(now = Date.now()): string {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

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
  const todayKey = formatLocalDateKey(now);
  const todayCount = store.days[todayKey] ?? 0;

  // Walk backwards from today (or yesterday if not yet studied today) to compute active streak
  let currentStreak = 0;
  const cursor = new Date(now);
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
  const key = formatLocalDateKey(now);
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

export function getSrsReviewForecast(
  pool: CountryMeta[],
  store: SrsStore,
  now = Date.now(),
): SrsReviewForecast {
  const in24h = now + 24 * HOUR_MS;
  const in7d = now + 7 * 24 * HOUR_MS;
  let dueNow = 0;
  let dueNext24h = 0;
  let dueNext7d = 0;

  for (const c of pool) {
    const card = store.cards[c.id];
    if (!card || card.reps === 0) continue;
    if (card.nextReviewAt <= now) {
      dueNow++;
    } else if (card.nextReviewAt <= in24h) {
      dueNext24h++;
    } else if (card.nextReviewAt <= in7d) {
      dueNext7d++;
    }
  }

  return { dueNow, dueNext24h, dueNext7d };
}

export function getTroubleSpotCountries(
  pool: CountryMeta[],
  store: SrsStore,
  limit = 15,
): CountryMeta[] {
  const scored = pool
    .map((c) => ({ country: c, card: store.cards[c.id] }))
    .filter(({ card }) => Boolean(card && card.reps > 0 && (card.lapses > 0 || card.ease < 2.15 || card.box <= 1)))
    .sort((a, b) => {
      const ca = a.card!;
      const cb = b.card!;
      if (cb.lapses !== ca.lapses) return cb.lapses - ca.lapses;
      if (ca.ease !== cb.ease) return ca.ease - cb.ease;
      return ca.box - cb.box;
    });
  return scored.slice(0, limit).map((x) => x.country);
}

export function getMasteryTier(card?: SrsCard | null): MasteryTier {
  if (!card || card.reps === 0) return 'new';
  if (card.box >= 4) return 'mastered';
  if (card.box >= 2) return 'familiar';
  return 'learning';
}

export function isCardDue(card: SrsCard | undefined, now = Date.now()): boolean {
  if (!card || card.reps === 0) return false;
  return card.nextReviewAt <= now;
}

export function qualityFromAttempt(
  correct: boolean,
  attempts: number,
  usedHint: boolean,
): SrsQuality {
  if (!correct) return 'again';
  if (attempts <= 1 && !usedHint) return 'easy';
  if (attempts === 2 || (attempts <= 1 && usedHint)) return 'good';
  return 'hard';
}

function nextIntervalForBox(box: number, prevIntervalHours: number, ease: number): number {
  switch (box) {
    case 0:
      return 0;
    case 1:
      return 4; // 4 hours
    case 2:
      return DAY_HOURS; // 1 day
    case 3:
      return 3 * DAY_HOURS; // 3 days
    case 4:
      return 7 * DAY_HOURS; // 7 days
    case 5:
      return 18 * DAY_HOURS; // 18 days
    default:
      return Math.min(
        MAX_INTERVAL_HOURS,
        Math.round(Math.max(18 * DAY_HOURS, prevIntervalHours) * ease),
      );
  }
}

export function applySrsReview(
  prevStore: SrsStore,
  countryId: string,
  quality: SrsQuality,
  now = Date.now(),
  track: LearnTrack = 'countries',
): { store: SrsStore; card: SrsCard } {
  const prev = prevStore.cards[countryId];
  const baseEase = prev?.ease ?? 2.3;
  const baseBox = prev?.box ?? 0;
  const baseInterval = prev?.intervalHours ?? 0;

  let nextBox = baseBox;
  let nextEase = baseEase;
  let nextIntervalHours = 0;
  let nextLapses = prev?.lapses ?? 0;
  let nextStreak = prev?.streak ?? 0;

  if (quality === 'easy') {
    nextBox = Math.min(8, baseBox + 1);
    nextEase = Math.min(2.7, Number((baseEase + 0.08).toFixed(2)));
    nextIntervalHours = nextIntervalForBox(nextBox, baseInterval, nextEase);
    nextStreak += 1;
  } else if (quality === 'good') {
    // 2nd try or hint: preserve mastery for Box 2+ cards, advance Box 0->1 / Box 1->2
    nextBox = baseBox >= 2 ? baseBox : baseBox + 1;
    nextEase = Math.max(1.3, Number((baseEase - 0.08).toFixed(2)));
    nextIntervalHours = nextBox === 1 ? 2 : Math.max(12, Math.round(baseInterval * 0.6));
    nextStreak = 0;
  } else if (quality === 'hard') {
    // 3rd+ try: step down gradually instead of collapsing mastered cards to box 1 / 1h
    nextBox = Math.max(1, baseBox - 1);
    nextEase = Math.max(1.3, Number((baseEase - 0.18).toFixed(2)));
    nextIntervalHours = Math.max(1, Math.round(baseInterval * 0.25));
    nextStreak = 0;
  } else {
    // Missed / revealed: lapse back to box 0
    nextBox = 0;
    nextEase = Math.max(1.3, Number((baseEase - 0.25).toFixed(2)));
    nextIntervalHours = 0;
    nextLapses += 1;
    nextStreak = 0;
  }

  const card: SrsCard = {
    countryId,
    box: nextBox,
    ease: nextEase,
    intervalHours: nextIntervalHours,
    nextReviewAt: now + nextIntervalHours * HOUR_MS,
    lastReviewedAt: now,
    reps: (prev?.reps ?? 0) + 1,
    lapses: nextLapses,
    streak: nextStreak,
  };

  const store: SrsStore = {
    ...prevStore,
    cards: {
      ...prevStore.cards,
      [countryId]: card,
    },
    totalReviews: (Number(prevStore.totalReviews) || 0) + 1,
    updatedAt: now,
  };

  saveSrsStore(store, track);
  return { store, card };
}

/** After nailing an intra-session retry for a lapsed card, push its next review out 1h so it isn't instantly due */
export function deferRequeuedCard(
  prevStore: SrsStore,
  countryId: string,
  now = Date.now(),
  track: LearnTrack = 'countries',
): { store: SrsStore; card: SrsCard } | null {
  const prev = prevStore.cards[countryId];
  if (!prev) return null;
  if (prev.nextReviewAt > now + 30 * 60 * 1000) return { store: prevStore, card: prev };

  const intervalHours = Math.max(1, prev.intervalHours);
  const card: SrsCard = {
    ...prev,
    intervalHours,
    nextReviewAt: now + intervalHours * HOUR_MS,
    lastReviewedAt: now,
  };
  const store: SrsStore = {
    ...prevStore,
    cards: {
      ...prevStore.cards,
      [countryId]: card,
    },
    updatedAt: now,
  };
  saveSrsStore(store, track);
  return { store, card };
}

/** Fast-track a country the learner already knows straight into Familiar (3 days) */
export function markCountryAsKnown(
  prevStore: SrsStore,
  countryId: string,
  now = Date.now(),
  track: LearnTrack = 'countries',
): { store: SrsStore; card: SrsCard } {
  const prev = prevStore.cards[countryId];
  const nextBox = Math.max(prev?.box ?? 0, 3);
  const intervalHours = nextIntervalForBox(nextBox, prev?.intervalHours ?? 0, prev?.ease ?? 2.4);
  const card: SrsCard = {
    countryId,
    box: nextBox,
    ease: Math.max(prev?.ease ?? 2.4, 2.4),
    intervalHours,
    nextReviewAt: now + intervalHours * HOUR_MS,
    lastReviewedAt: now,
    reps: Math.max(1, (prev?.reps ?? 0) + 1),
    lapses: prev?.lapses ?? 0,
    streak: Math.max(1, (prev?.streak ?? 0) + 1),
  };

  const store: SrsStore = {
    ...prevStore,
    cards: {
      ...prevStore.cards,
      [countryId]: card,
    },
    totalReviews: (Number(prevStore.totalReviews) || 0) + 1,
    updatedAt: now,
  };

  saveSrsStore(store, track);
  return { store, card };
}

export function getSrsPoolStats(
  pool: CountryMeta[],
  store: SrsStore,
  now = Date.now(),
): SrsPoolStats {
  let newCount = 0;
  let learningCount = 0;
  let familiarCount = 0;
  let masteredCount = 0;
  let dueCount = 0;

  for (const c of pool) {
    const card = store.cards[c.id];
    const tier = getMasteryTier(card);
    if (tier === 'new') newCount++;
    else if (tier === 'learning') learningCount++;
    else if (tier === 'familiar') familiarCount++;
    else masteredCount++;

    if (isCardDue(card, now)) dueCount++;
  }

  return {
    total: pool.length,
    newCount,
    learningCount,
    familiarCount,
    masteredCount,
    dueCount,
  };
}

export function getDueCountries(
  pool: CountryMeta[],
  store: SrsStore,
  now = Date.now(),
): CountryMeta[] {
  return pool
    .filter((c) => isCardDue(store.cards[c.id], now))
    .sort((a, b) => {
      const ca = store.cards[a.id];
      const cb = store.cards[b.id];
      // Most overdue & lowest box first
      if (ca.box !== cb.box) return ca.box - cb.box;
      return ca.nextReviewAt - cb.nextReviewAt;
    });
}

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
  // Start with the northernmost / westernmost country in the batch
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

/** Pick the next cohesive batch of `batchSize` countries to learn (favoring unseen neighbors in one cluster) */
export function pickNextLearnBatch(
  pool: CountryMeta[],
  store: SrsStore,
  dataset: WorldGeoDataset,
  batchSize = 5,
  now = Date.now(),
  excludeIds?: Set<string>,
): CountryMeta[] {
  if (pool.length === 0) return [];

  const unseen = pool.filter((c) => getMasteryTier(store.cards[c.id]) === 'new');
  if (unseen.length > 0) {
    // Follow sequential continent order: North America -> South America -> Europe -> Asia -> Africa -> Oceania
    const contOrder = new Map<Continent, number>();
    LEARNING_CONTINENT_ORDER.forEach((cont, idx) => contOrder.set(cont, idx));

    const subOrder = new Map<string, number>();
    SUBREGION_CLUSTERS.forEach((cl, idx) => subOrder.set(`${cl.continent}::${cl.name}`, idx));

    // Group unseen by continent::subregion
    const bySub = new Map<string, CountryMeta[]>();
    for (const c of unseen) {
      const key = `${c.continent}::${c.subregion}`;
      const list = bySub.get(key) ?? [];
      list.push(c);
      bySub.set(key, list);
    }

    // Pick earliest continent with unseen countries first; within that continent finish started subregions first
    const subEntries = [...bySub.entries()].sort((a, b) => {
      const contA = a[1][0].continent;
      const contB = b[1][0].continent;
      const cRankA = contOrder.get(contA) ?? 99;
      const cRankB = contOrder.get(contB) ?? 99;
      if (cRankA !== cRankB) return cRankA - cRankB;

      const aStarted = pool.some(
        (c) =>
          c.continent === contA &&
          c.subregion === a[1][0].subregion &&
          getMasteryTier(store.cards[c.id]) !== 'new',
      );
      const bStarted = pool.some(
        (c) =>
          c.continent === contB &&
          c.subregion === b[1][0].subregion &&
          getMasteryTier(store.cards[c.id]) !== 'new',
      );
      if (aStarted !== bStarted) return aStarted ? -1 : 1;
      return (subOrder.get(a[0]) ?? 999) - (subOrder.get(b[0]) ?? 999);
    });

    const chosenSubUnseen = subEntries[0][1];
    const activeContinent = chosenSubUnseen[0].continent;
    const picked = orderCountriesGeographically(chosenSubUnseen, dataset).slice(0, batchSize);

    // If this subregion had fewer than batchSize unseen left, top up within the SAME continent first,
    // then next continent in sequential order so you progress cleanly continent by continent.
    if (picked.length < batchSize && unseen.length > picked.length) {
      const pickedIds = new Set(picked.map((c) => c.id));
      const anchor = picked[picked.length - 1];
      const anchorPos =
        dataset.featureByCountryId.get(anchor.id)?.focusCenter ?? anchor.focusCenter ?? [0, 0];
      const extras = unseen
        .filter((c) => !pickedIds.has(c.id))
        .sort((a, b) => {
          const sameA = a.continent === activeContinent ? 0 : 1;
          const sameB = b.continent === activeContinent ? 0 : 1;
          if (sameA !== sameB) return sameA - sameB;
          const cRankA = contOrder.get(a.continent) ?? 99;
          const cRankB = contOrder.get(b.continent) ?? 99;
          if (cRankA !== cRankB) return cRankA - cRankB;
          const posA = dataset.featureByCountryId.get(a.id)?.focusCenter ?? a.focusCenter ?? [0, 0];
          const posB = dataset.featureByCountryId.get(b.id)?.focusCenter ?? b.focusCenter ?? [0, 0];
          return geoDistanceKm(anchorPos, posA) - geoDistanceKm(anchorPos, posB);
        })
        .slice(0, batchSize - picked.length);
      picked.push(...extras);
    }

    return orderCountriesGeographically(picked, dataset);
  }

  // All countries in pool have been seen: prefer ones not in the just-completed batch,
  // then due first, then lowest box, then least recently reviewed so rounds always rotate cleanly.
  const hasAlternatives = Boolean(excludeIds && pool.some((c) => !excludeIds.has(c.id)));
  const candidates = hasAlternatives && excludeIds ? pool.filter((c) => !excludeIds.has(c.id)) : pool;

  const ranked = [...candidates].sort((a, b) => {
    const ca = store.cards[a.id];
    const cb = store.cards[b.id];
    const dueA = isCardDue(ca, now) ? 0 : 1;
    const dueB = isCardDue(cb, now) ? 0 : 1;
    if (dueA !== dueB) return dueA - dueB;
    const boxA = ca?.box ?? 0;
    const boxB = cb?.box ?? 0;
    if (boxA !== boxB) return boxA - boxB;
    return (ca?.lastReviewedAt ?? 0) - (cb?.lastReviewedAt ?? 0);
  });

  return orderCountriesGeographically(ranked.slice(0, batchSize), dataset);
}

/** Return learned countries in `pool` matching the selected mastery filter, weakest & least-recent first */
export function getLearnedCountriesByFilter(
  pool: CountryMeta[],
  store: SrsStore,
  filter: DrillFilter,
  now = Date.now(),
): CountryMeta[] {
  const matched = pool.filter((c) => {
    const tier = getMasteryTier(store.cards[c.id]);
    if (tier === 'new') return false;
    if (filter === 'all-learned') return true;
    return tier === filter;
  });

  return matched.sort((a, b) => {
    const ca = store.cards[a.id];
    const cb = store.cards[b.id];
    const dueA = isCardDue(ca, now) ? 0 : 1;
    const dueB = isCardDue(cb, now) ? 0 : 1;
    if (dueA !== dueB) return dueA - dueB;
    const boxA = ca?.box ?? 0;
    const boxB = cb?.box ?? 0;
    if (boxA !== boxB) return boxA - boxB;
    return (ca?.lastReviewedAt ?? 0) - (cb?.lastReviewedAt ?? 0);
  });
}

/** Pick an anytime drill batch of already-learned countries (ignoring SRS timers) */
export function pickDrillKnownBatch(
  pool: CountryMeta[],
  store: SrsStore,
  filter: DrillFilter,
  batchSize: LearnBatchSize,
  now = Date.now(),
  excludeIds?: Set<string>,
): CountryMeta[] {
  const allMatching = getLearnedCountriesByFilter(pool, store, filter, now);
  if (allMatching.length === 0) return [];
  if (batchSize === 'all' || allMatching.length <= batchSize) return allMatching;

  const hasAlternatives = Boolean(excludeIds && allMatching.some((c) => !excludeIds.has(c.id)));
  const candidates =
    hasAlternatives && excludeIds ? allMatching.filter((c) => !excludeIds.has(c.id)) : allMatching;

  return candidates.slice(0, batchSize);
}

/**
 * Pick previously-learned countries to interleave into a Snowball recall session alongside `newBatch`.
 * Prioritizes same subregion -> same continent -> due/weakest -> least recently reviewed.
 */
export function pickSnowballMixCountries(
  pool: CountryMeta[],
  newBatch: CountryMeta[],
  store: SrsStore,
  maxMixCount: number,
  now = Date.now(),
): CountryMeta[] {
  if (maxMixCount <= 0) return [];
  const newIds = new Set(newBatch.map((c) => c.id));
  const newSubregions = new Set(newBatch.map((c) => c.subregion));
  const newContinents = new Set(newBatch.map((c) => c.continent));

  const learnedCandidates = pool.filter(
    (c) => !newIds.has(c.id) && getMasteryTier(store.cards[c.id]) !== 'new',
  );
  if (learnedCandidates.length === 0) return [];

  const ranked = [...learnedCandidates].sort((a, b) => {
    const subA = newSubregions.has(a.subregion) ? 0 : newContinents.has(a.continent) ? 1 : 2;
    const subB = newSubregions.has(b.subregion) ? 0 : newContinents.has(b.continent) ? 1 : 2;
    if (subA !== subB) return subA - subB;

    const ca = store.cards[a.id];
    const cb = store.cards[b.id];
    const dueA = isCardDue(ca, now) ? 0 : 1;
    const dueB = isCardDue(cb, now) ? 0 : 1;
    if (dueA !== dueB) return dueA - dueB;

    const boxA = ca?.box ?? 0;
    const boxB = cb?.box ?? 0;
    if (boxA !== boxB) return boxA - boxB;
    return (ca?.lastReviewedAt ?? 0) - (cb?.lastReviewedAt ?? 0);
  });

  return ranked.slice(0, maxMixCount);
}

export type EndlessPickReason = 'retry' | 'due' | 'new' | 'reinforce';

export interface EndlessPick {
  country: CountryMeta;
  stepMode: 'pinpoint' | 'identify';
  needsIntro: boolean;
  reason: EndlessPickReason;
}

export interface EndlessSchedulerInput {
  pool: CountryMeta[];
  store: SrsStore;
  dataset: WorldGeoDataset;
  recallStyle: LearnRecallStyle;
  recentIds: string[];
  recentOutcomes: boolean[];
  turnsSinceLastNew: number;
  turnCount: number;
  now?: number;
}

/**
 * Intelligent endless review scheduler:
 * - Prioritizes overdue SRS cards first.
 * - Dynamically unlocks a neighboring unseen country when recall confidence is strong
 *   and the active `learning` backlog is manageable.
 * - Otherwise reinforces the weakest / least-recently-reviewed known countries.
 */
export function pickNextEndlessCard({
  pool,
  store,
  dataset,
  recallStyle,
  recentIds,
  recentOutcomes,
  turnsSinceLastNew,
  turnCount,
  now = Date.now(),
}: EndlessSchedulerInput): EndlessPick | null {
  if (pool.length === 0) return null;

  const recentSet = new Set(recentIds);
  const immediateAvoid = new Set(recentIds.slice(-2));
  const unseen = pool.filter((c) => getMasteryTier(store.cards[c.id]) === 'new');
  const learned = pool.filter((c) => getMasteryTier(store.cards[c.id]) !== 'new');
  const activeLearningCount = pool.filter(
    (c) => getMasteryTier(store.cards[c.id]) === 'learning',
  ).length;

  const chooseStepMode = (
    countryId: string,
    isBrandNew: boolean,
  ): 'pinpoint' | 'identify' => {
    if (recallStyle === 'pinpoint') return 'pinpoint';
    if (recallStyle === 'identify') return 'identify';
    if (isBrandNew) return 'pinpoint';
    const card = store.cards[countryId];
    const box = card?.box ?? 0;
    // Familiar+ leans Identify (fly-to-name); Learning leans Pinpoint — with variety every few turns
    if (box >= 2) return turnCount % 3 === 0 ? 'pinpoint' : 'identify';
    return turnCount % 2 === 1 ? 'identify' : 'pinpoint';
  };

  // 1. Overdue SRS cards first (skip the last 1-2 shown so we never double-hit immediately)
  const due = getDueCountries(pool, store, now);
  const eligibleDue = due.filter((c) => !immediateAvoid.has(c.id));
  const chosenDue = eligibleDue[0] ?? (due.length > 0 && learned.length <= 2 ? due[0] : undefined);
  if (chosenDue) {
    return {
      country: chosenDue,
      stepMode: chooseStepMode(chosenDue.id, false),
      needsIntro: false,
      reason: 'due',
    };
  }

  // 2. Confidence-gated new country introduction
  const windowSlice = recentOutcomes.slice(-6);
  const recentAcc =
    windowSlice.length > 0
      ? windowSlice.filter(Boolean).length / windowSlice.length
      : 1;
  const lastWasMiss =
    windowSlice.length > 0 && windowSlice[windowSlice.length - 1] === false;

  const readyToUnlockNew =
    unseen.length > 0 &&
    (learned.length === 0 ||
      (learned.length < 3 && !lastWasMiss && turnsSinceLastNew >= 1) ||
      (windowSlice.length >= 2 &&
        recentAcc >= 0.72 &&
        !lastWasMiss &&
        activeLearningCount <= 6 &&
        turnsSinceLastNew >= 2));

  if (readyToUnlockNew) {
    const nextBatch = pickNextLearnBatch(pool, store, dataset, 1, now);
    const chosenNew = nextBatch[0] ?? unseen[0];
    if (chosenNew) {
      return {
        country: chosenNew,
        stepMode: chooseStepMode(chosenNew.id, true),
        needsIntro: true,
        reason: 'new',
      };
    }
  }

  // 3. Reinforce known countries (weakest box + least recently reviewed, rotating past recentIds)
  if (learned.length > 0) {
    const nonRecent = learned.filter((c) => !recentSet.has(c.id));
    const candidates =
      nonRecent.length > 0
        ? nonRecent
        : learned.filter((c) => !immediateAvoid.has(c.id)).length > 0
          ? learned.filter((c) => !immediateAvoid.has(c.id))
          : learned;

    const ranked = [...candidates].sort((a, b) => {
      const ca = store.cards[a.id];
      const cb = store.cards[b.id];
      const boxA = ca?.box ?? 0;
      const boxB = cb?.box ?? 0;
      if (boxA !== boxB) return boxA - boxB;
      return (ca?.lastReviewedAt ?? 0) - (cb?.lastReviewedAt ?? 0);
    });

    const chosen = ranked[0];
    return {
      country: chosen,
      stepMode: chooseStepMode(chosen.id, false),
      needsIntro: false,
      reason: 'reinforce',
    };
  }

  // Fallback: introduce first unseen country if pool had no learned cards
  const fallback = pickNextLearnBatch(pool, store, dataset, 1, now)[0] ?? pool[0];
  return {
    country: fallback,
    stepMode: chooseStepMode(fallback.id, true),
    needsIntro: true,
    reason: 'new',
  };
}

/** Find the 3 nearest neighboring sovereign countries for spatial anchoring during Guided Tour */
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

export function formatIntervalHours(hours: number): string {
  if (hours <= 0) return 'now';
  if (hours < 1) {
    const mins = Math.max(1, Math.round(hours * 60));
    return `${mins}m`;
  }
  if (hours < 24) return `${Math.round(hours)}h`;
  const days = Math.round(hours / 24);
  if (days === 1) return '1d';
  return `${days}d`;
}

export function formatTimeUntilReview(nextReviewAt: number, now = Date.now()): string {
  const diffMs = nextReviewAt - now;
  if (diffMs <= 0) return 'Due now';
  const hours = diffMs / HOUR_MS;
  if (hours < 1) return `in ${Math.max(1, Math.round(diffMs / 60000))}m`;
  if (hours < 24) return `in ${Math.round(hours)}h`;
  const days = Math.round(hours / 24);
  return `in ${days}d`;
}
