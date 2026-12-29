import { describe, expect, it, vi } from 'vitest';
import { COUNTRIES } from '../data/countries';
import {
  applyFsrsReview,
  buryCardForToday,
  clearSrsStore,
  createEmptySrsStore,
  createEmptyStudyActivity,
  formatIntervalHours,
  formatTimeUntilReview,
  getCardMasteryTier,
  getDeckQueueCounts,
  getSrsPoolStats,
  getSrsReviewForecast,
  getStudyStreakSummary,
  getTroubleSpotCountries,
  isCardBuried,
  loadSrsStore,
  loadStudyActivity,
  makeCardId,
  markCardAsKnown,
  migrateSrsStore,
  qualityFromAttempt,
  recordStudyReview,
  saveSrsStore,
  saveStudyActivity,
  setCardSuspended,
  type SrsStore,
} from './srs';

const BASE_NOW = Date.UTC(2026, 6, 15, 12, 0, 0);
const DAY_MS = 24 * 3600_000;

describe('FSRS-5 review scheduling, sibling burying, and suspension', () => {
  it('graduates a new card on Easy, buries its sibling, and reaches mastered stability', () => {
    let store = createEmptySrsStore();
    const first = applyFsrsReview(store, '250', 'pinpoint', 4, {
      now: BASE_NOW,
      applyFuzz: false,
      persist: false,
    });
    store = first.store;

    expect(first.card.state).toBe('review');
    expect(first.card.reps).toBe(1);
    expect(first.card.stability).toBeGreaterThan(1);
    expect(store.totalReviews).toBe(1);

    const sibling = store.cards[makeCardId('250', 'identify')];
    expect(isCardBuried(sibling, BASE_NOW)).toBe(true);

    // Subsequent on-time Good/Easy reviews grow stability past mature threshold (>= 21d)
    let t = first.card.dueAt;
    for (let i = 0; i < 4; i++) {
      const res = applyFsrsReview(store, '250', 'pinpoint', 4, {
        now: t,
        applyFuzz: false,
        persist: false,
      });
      store = res.store;
      t = res.card.dueAt;
    }

    const matureCard = store.cards[makeCardId('250', 'pinpoint')];
    expect(matureCard.stability).toBeGreaterThanOrEqual(21);
    expect(getCardMasteryTier(matureCard)).toBe('mastered');
  });

  it('lapses review cards on Again and normalizes NaN totalReviews', () => {
    const brokenStore = {
      ...createEmptySrsStore(),
      totalReviews: Number.NaN,
    } as SrsStore;

    const grad = applyFsrsReview(brokenStore, '250', 'pinpoint', 4, {
      now: BASE_NOW,
      applyFuzz: false,
      persist: false,
    });
    expect(grad.store.totalReviews).toBe(1);

    const lapsed = applyFsrsReview(grad.store, '250', 'pinpoint', 1, {
      now: grad.card.dueAt,
      applyFuzz: false,
      persist: false,
    });
    expect(lapsed.card.state).toBe('relearning');
    expect(lapsed.card.lapses).toBe(1);
    expect(lapsed.store.totalReviews).toBe(2);
    expect(Number.isNaN(lapsed.store.totalReviews)).toBe(false);
  });

  it('supports manual burying and suspending without incrementing totalReviews', () => {
    let store = createEmptySrsStore();
    store = buryCardForToday(store, '250', 'pinpoint', BASE_NOW);
    expect(isCardBuried(store.cards[makeCardId('250', 'pinpoint')], BASE_NOW)).toBe(true);
    expect(store.totalReviews).toBe(0);

    store = setCardSuspended(store, '276', 'identify', true, BASE_NOW);
    expect(store.cards[makeCardId('276', 'identify')]?.suspended).toBe(true);
    expect(store.totalReviews).toBe(0);
  });

  it('migrates legacy v1 box stores cleanly into v2 FSRS-5 direction cards', () => {
    const legacy = {
      version: 1,
      cards: {
        '250': {
          countryId: '250',
          box: 4,
          intervalHours: 168,
          ease: 2.5,
          reps: 5,
          lapses: 0,
          streak: 4,
          nextReviewAt: BASE_NOW + 3 * DAY_MS,
          lastReviewedAt: BASE_NOW - 4 * DAY_MS,
        },
      },
      totalReviews: 5,
      updatedAt: BASE_NOW,
    };

    const migrated = migrateSrsStore(legacy);
    expect(migrated.version).toBe(2);
    expect(migrated.totalReviews).toBe(5);
    expect(migrated.cards[makeCardId('250', 'pinpoint')]?.state).toBe('review');
    expect(migrated.cards[makeCardId('250', 'identify')]?.state).toBe('review');
  });
});

describe('formatIntervalHours, formatTimeUntilReview, and qualityFromAttempt', () => {
  it('formats intervals and time until review cleanly', () => {
    expect(formatIntervalHours(0)).toBe('<1m');
    expect(formatIntervalHours(0.25)).toBe('15m');
    expect(formatIntervalHours(1)).toBe('1h');
    expect(formatIntervalHours(12)).toBe('12h');
    expect(formatIntervalHours(24)).toBe('1d');
    expect(formatIntervalHours(72)).toBe('3d');

    expect(formatTimeUntilReview(BASE_NOW - 1000, BASE_NOW)).toBe('Due now');
    expect(formatTimeUntilReview(BASE_NOW + 20 * 60_000, BASE_NOW)).toBe('in 20m');
    expect(formatTimeUntilReview(BASE_NOW + 5 * 3600_000, BASE_NOW)).toBe('in 5h');
    expect(formatTimeUntilReview(BASE_NOW + 48 * 3600_000, BASE_NOW)).toBe('in 2d');
  });

  it('maps attempt outcomes and response times to FSRS quality', () => {
    expect(qualityFromAttempt(false, 1, false)).toBe('again');
    expect(qualityFromAttempt(true, 1, false, 2000)).toBe('easy');
    expect(qualityFromAttempt(true, 1, false, 5000)).toBe('good');
    expect(qualityFromAttempt(true, 1, false)).toBe('good');
    expect(qualityFromAttempt(true, 1, true)).toBe('hard');
    expect(qualityFromAttempt(true, 2, false)).toBe('hard');
    expect(qualityFromAttempt(true, 1, false, 12000)).toBe('hard');
  });
});

describe('recordStudyReview and storage validation', () => {
  it('treats count <= 0 or NaN as a no-op', () => {
    const initial = createEmptyStudyActivity();
    expect(recordStudyReview(initial, 0, BASE_NOW)).toBe(initial);
    expect(recordStudyReview(initial, -5, BASE_NOW)).toBe(initial);
    expect(recordStudyReview(initial, Number.NaN, BASE_NOW)).toBe(initial);

    const updated = recordStudyReview(initial, 3, BASE_NOW);
    expect(getStudyStreakSummary(updated, BASE_NOW).todayCount).toBe(3);
    expect(getStudyStreakSummary(updated, BASE_NOW).currentStreak).toBe(1);
  });

  it('uses window.localStorage consistently and rejects arrays/corrupt JSON', () => {
    const storage = new Map<string, string>();
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (k: string) => storage.get(k) ?? null,
        setItem: (k: string, v: string) => storage.set(k, v),
        removeItem: (k: string) => storage.delete(k),
      },
    });

    storage.set('meridian_srs_v1', '[]');
    expect(loadSrsStore('countries').cards).toEqual({});

    storage.set('meridian_srs_v1', JSON.stringify({ version: 2, cards: [] }));
    expect(loadSrsStore('countries').cards).toEqual({});

    storage.set('meridian_study_activity_v1', JSON.stringify({ version: 1, days: [] }));
    expect(loadStudyActivity().days).toEqual({});

    const store = applyFsrsReview(createEmptySrsStore(), '250', 'pinpoint', 4, {
      now: BASE_NOW,
      track: 'capitals',
      applyFuzz: false,
    }).store;
    saveSrsStore(store, 'capitals');
    expect(loadSrsStore('capitals').cards[makeCardId('250', 'pinpoint')]?.state).toBe('review');

    clearSrsStore('capitals');
    expect(loadSrsStore('capitals').cards).toEqual({});

    const act = recordStudyReview(createEmptyStudyActivity(), 2, BASE_NOW);
    saveStudyActivity(act);
    expect(getStudyStreakSummary(loadStudyActivity(), BASE_NOW).todayCount).toBe(2);
  });

  it('computes pool stats, deck queue counts, forecast, and trouble spots', () => {
    let store = createEmptySrsStore();
    store = applyFsrsReview(store, '250', 'pinpoint', 1, {
      now: BASE_NOW,
      applyFuzz: false,
      persist: false,
    }).store;
    store = markCardAsKnown(store, '276', 'pinpoint', BASE_NOW, 'countries', false).store;
    const pool = COUNTRIES.filter((c) => c.id === '250' || c.id === '276' || c.id === '392');

    const stats = getSrsPoolStats(pool, store, 'pinpoint', BASE_NOW);
    expect(stats.total).toBe(3);
    expect(stats.newCount).toBe(1);
    expect(stats.learningCount).toBe(1);

    const queue = getDeckQueueCounts(pool, store, 'pinpoint', 10, true, BASE_NOW);
    expect(queue.newCount).toBe(1);
    expect(queue.learningCount).toBe(1);

    const forecast = getSrsReviewForecast(pool, store, 'pinpoint', BASE_NOW);
    expect(forecast.dueNext24h).toBeGreaterThanOrEqual(1);

    const trouble = getTroubleSpotCountries(pool, store, 'pinpoint', 5);
    expect(trouble.some((c) => c.id === '250')).toBe(true);
  });
});
