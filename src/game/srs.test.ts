import { describe, expect, it, vi } from 'vitest';
import { COUNTRIES } from '../data/countries';
import {
  applySrsReview,
  clearSrsStore,
  createEmptySrsStore,
  createEmptyStudyActivity,
  deferRequeuedCard,
  formatIntervalHours,
  formatTimeUntilReview,
  getDueCountries,
  getMasteryTier,
  getSrsPoolStats,
  getSrsReviewForecast,
  getStudyStreakSummary,
  getTroubleSpotCountries,
  loadSrsStore,
  loadStudyActivity,
  markCountryAsKnown,
  qualityFromAttempt,
  recordStudyReview,
  saveSrsStore,
  saveStudyActivity,
  type SrsStore,
} from './srs';

const BASE_NOW = Date.UTC(2026, 6, 15, 12, 0, 0);

describe('applySrsReview mastery preservation', () => {
  it('promotes cleanly on easy up to box 8 and caps ease at 2.7', () => {
    let store = createEmptySrsStore();
    for (let i = 0; i < 10; i++) {
      store = applySrsReview(store, '250', 'easy', BASE_NOW + i * 1000).store;
    }
    const card = store.cards['250'];
    expect(card.box).toBe(8);
    expect(card.ease).toBeLessThanOrEqual(2.7);
    expect(getMasteryTier(card)).toBe('mastered');
    expect(card.streak).toBe(10);
  });

  it('preserves mastery on "good" for Box 3-8 cards instead of demoting to Box 2 / 12h', () => {
    let store = createEmptySrsStore();
    // Advance France to Box 4 (Mastered, interval 168h = 7d)
    for (let i = 0; i < 4; i++) {
      store = applySrsReview(store, '250', 'easy', BASE_NOW + i * 1000).store;
    }
    expect(store.cards['250'].box).toBe(4);
    expect(store.cards['250'].intervalHours).toBe(168);

    const goodOnBox4 = applySrsReview(store, '250', 'good', BASE_NOW + 5000);
    expect(goodOnBox4.card.box).toBe(4);
    expect(getMasteryTier(goodOnBox4.card)).toBe('mastered');
    expect(goodOnBox4.card.intervalHours).toBe(Math.round(168 * 0.6)); // 101h

    // Also verify Box 3 card stays Box 3 with ~60% interval
    let storeBox3 = createEmptySrsStore();
    for (let i = 0; i < 3; i++) {
      storeBox3 = applySrsReview(storeBox3, '276', 'easy', BASE_NOW + i * 1000).store;
    }
    expect(storeBox3.cards['276'].box).toBe(3);
    const goodOnBox3 = applySrsReview(storeBox3, '276', 'good', BASE_NOW + 4000);
    expect(goodOnBox3.card.box).toBe(3);
    expect(goodOnBox3.card.intervalHours).toBe(Math.round(72 * 0.6)); // 43h

    // Box 0 -> 1 (2h) and Box 1 -> 2 (12h) still advance
    const goodOnNew = applySrsReview(createEmptySrsStore(), '392', 'good', BASE_NOW);
    expect(goodOnNew.card.box).toBe(1);
    expect(goodOnNew.card.intervalHours).toBe(2);

    const goodOnBox1 = applySrsReview(goodOnNew.store, '392', 'good', BASE_NOW + 1000);
    expect(goodOnBox1.card.box).toBe(2);
    expect(goodOnBox1.card.intervalHours).toBe(12);
  });

  it('steps down gradually on "hard" instead of slamming mastered cards to box 1 / 1h', () => {
    let store = createEmptySrsStore();
    for (let i = 0; i < 5; i++) {
      store = applySrsReview(store, '250', 'easy', BASE_NOW + i * 1000).store;
    }
    expect(store.cards['250'].box).toBe(5);
    expect(store.cards['250'].intervalHours).toBe(432);

    const hard1 = applySrsReview(store, '250', 'hard', BASE_NOW + 6000);
    expect(hard1.card.box).toBe(4);
    expect(hard1.card.intervalHours).toBe(Math.round(432 * 0.25)); // 108h

    const hard2 = applySrsReview(hard1.store, '250', 'hard', BASE_NOW + 7000);
    expect(hard2.card.box).toBe(3);
    expect(hard2.card.intervalHours).toBe(Math.round(108 * 0.25)); // 27h

    // Brand new card on hard goes to box 1 / 1h
    const hardNew = applySrsReview(createEmptySrsStore(), '392', 'hard', BASE_NOW);
    expect(hardNew.card.box).toBe(1);
    expect(hardNew.card.intervalHours).toBe(1);
  });

  it('lapses to box 0 on "again" and normalizes missing/NaN totalReviews', () => {
    const brokenStore = {
      version: 1,
      cards: {},
      totalReviews: Number.NaN,
      updatedAt: BASE_NOW,
    } as SrsStore;

    const res = applySrsReview(brokenStore, '250', 'again', BASE_NOW);
    expect(res.card.box).toBe(0);
    expect(res.card.lapses).toBe(1);
    expect(res.card.intervalHours).toBe(0);
    expect(res.store.totalReviews).toBe(1);
    expect(Number.isNaN(res.store.totalReviews)).toBe(false);
  });
});

describe('formatIntervalHours, formatTimeUntilReview, and qualityFromAttempt', () => {
  it('formats sub-hour intervals cleanly as minutes instead of 0h', () => {
    expect(formatIntervalHours(0)).toBe('now');
    expect(formatIntervalHours(-2)).toBe('now');
    expect(formatIntervalHours(0.01)).toBe('1m');
    expect(formatIntervalHours(0.25)).toBe('15m');
    expect(formatIntervalHours(0.5)).toBe('30m');
    expect(formatIntervalHours(1)).toBe('1h');
    expect(formatIntervalHours(12)).toBe('12h');
    expect(formatIntervalHours(24)).toBe('1d');
    expect(formatIntervalHours(72)).toBe('3d');
  });

  it('formats time until review and maps attempt outcomes to SRS quality', () => {
    expect(formatTimeUntilReview(BASE_NOW - 1000, BASE_NOW)).toBe('Due now');
    expect(formatTimeUntilReview(BASE_NOW + 20 * 60_000, BASE_NOW)).toBe('in 20m');
    expect(formatTimeUntilReview(BASE_NOW + 5 * 3600_000, BASE_NOW)).toBe('in 5h');
    expect(formatTimeUntilReview(BASE_NOW + 48 * 3600_000, BASE_NOW)).toBe('in 2d');

    expect(qualityFromAttempt(false, 1, false)).toBe('again');
    expect(qualityFromAttempt(true, 1, false)).toBe('easy');
    expect(qualityFromAttempt(true, 1, true)).toBe('good');
    expect(qualityFromAttempt(true, 2, false)).toBe('good');
    expect(qualityFromAttempt(true, 3, false)).toBe('hard');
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

    storage.set('meridian_srs_v1', JSON.stringify({ version: 1, cards: [] }));
    expect(loadSrsStore('countries').cards).toEqual({});

    storage.set('meridian_study_activity_v1', JSON.stringify({ version: 1, days: [] }));
    expect(loadStudyActivity().days).toEqual({});

    const store = applySrsReview(createEmptySrsStore(), '250', 'easy', BASE_NOW, 'capitals').store;
    saveSrsStore(store, 'capitals');
    expect(loadSrsStore('capitals').cards['250']?.box).toBe(1);

    clearSrsStore('capitals');
    expect(loadSrsStore('capitals').cards).toEqual({});

    const act = recordStudyReview(createEmptyStudyActivity(), 2, BASE_NOW);
    saveStudyActivity(act);
    expect(getStudyStreakSummary(loadStudyActivity(), BASE_NOW).todayCount).toBe(2);
  });

  it('computes due countries, pool stats, forecast, deferral, and trouble spots', () => {
    let store = createEmptySrsStore();
    store = applySrsReview(store, '250', 'again', BASE_NOW).store;
    const deferred = deferRequeuedCard(store, '250', BASE_NOW);
    expect(deferred?.card.intervalHours).toBe(1);
    store = deferred!.store;

    store = markCountryAsKnown(store, '276', BASE_NOW).store;
    const pool = COUNTRIES.filter((c) => c.id === '250' || c.id === '276' || c.id === '392');

    const stats = getSrsPoolStats(pool, store, BASE_NOW);
    expect(stats.newCount).toBe(1);
    expect(stats.learningCount).toBe(1);
    expect(stats.familiarCount).toBe(1);
    expect(stats.dueCount).toBe(0);

    const dueLater = getDueCountries(pool, store, BASE_NOW + 2 * 3600_000);
    expect(dueLater.map((c) => c.id)).toEqual(['250']);

    const forecast = getSrsReviewForecast(pool, store, BASE_NOW);
    expect(forecast).toEqual({ dueNow: 0, dueNext24h: 1, dueNext7d: 1 });

    const trouble = getTroubleSpotCountries(pool, store, 5);
    expect(trouble[0]?.id).toBe('250');
  });
});
