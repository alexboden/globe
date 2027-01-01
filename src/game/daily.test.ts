import { describe, expect, it, vi } from 'vitest';
import {
  buildDailyShareText,
  buildShareableDailyUrl,
  createEmptyDailyStore,
  DAILY_STORAGE_KEY,
  generateDailyChallenge,
  getDailyStreak,
  isValidDailyDateKey,
  loadDailyStore,
  parseDailyDateParam,
  recordDailyCompletion,
  type DailyCompletionRecord,
} from './daily';

describe('daily challenge generation & share text', () => {
  it('generates deterministic 10-question challenges with only pinpoint, identify, and flags', () => {
    const a = generateDailyChallenge('2026-12-29');
    const b = generateDailyChallenge('2026-12-29');
    const c = generateDailyChallenge('2026-12-30');

    expect(a).toHaveLength(10);
    expect(a.map((q) => `${q.kind}:${q.country.id}`)).toEqual(
      b.map((q) => `${q.kind}:${q.country.id}`),
    );
    expect(a.map((q) => q.country.id)).not.toEqual(c.map((q) => q.country.id));

    const kinds = new Set(a.map((q) => q.kind));
    expect(kinds).toEqual(new Set(['pinpoint', 'identify', 'flags']));
    expect(a.some((q) => (q.kind as string) === 'capitals')).toBe(false);
  });

  it('validates and parses daily date query parameters', () => {
    expect(isValidDailyDateKey('2026-12-29')).toBe(true);
    expect(isValidDailyDateKey('2026-02-29')).toBe(false);
    expect(isValidDailyDateKey('2026-13-01')).toBe(false);
    expect(isValidDailyDateKey('not-a-date')).toBe(false);

    const dec29Noon = new Date(2026, 11, 29, 12, 0, 0).getTime();
    expect(parseDailyDateParam(null, dec29Noon)).toBeNull();
    expect(parseDailyDateParam('2026-12-25', dec29Noon)).toBe('2026-12-25');
    expect(parseDailyDateParam('', dec29Noon)).toBe('2026-12-29');
    expect(parseDailyDateParam('today', dec29Noon)).toBe('2026-12-29');
    expect(parseDailyDateParam('2026-02-30', dec29Noon)).toBe('2026-12-29');
  });

  it('builds shareable daily URLs and includes the link in share text', () => {
    const url = buildShareableDailyUrl('2026-12-29', 'https://example.com/globe/');
    expect(url).toBe('https://example.com/globe/?daily=2026-12-29');

    const rec: DailyCompletionRecord = {
      dateKey: '2026-12-29',
      score: 500,
      correctCount: 6,
      totalCount: 7,
      elapsedSeconds: 80,
      completedAt: Date.now(),
      entries: [
        { countryId: '250', kind: 'pinpoint', correct: true, attempts: 1, usedHint: false }, // 🟩
        { countryId: '276', kind: 'identify', correct: true, attempts: 1, usedHint: true },  // 🟨
        { countryId: '380', kind: 'flags', correct: true, attempts: 2, usedHint: false },    // 🟨
        { countryId: '724', kind: 'flags', correct: true, attempts: 2, usedHint: true },     // 🟨
        { countryId: '392', kind: 'pinpoint', correct: true, attempts: 3, usedHint: false }, // 🟧
        { countryId: '076', kind: 'identify', correct: true, attempts: 3, usedHint: true },  // 🟧 (NOT 🟨!)
        { countryId: '124', kind: 'pinpoint', correct: false, attempts: 3, usedHint: true }, // 🟥
      ],
    };

    const share = buildDailyShareText(rec, url);
    expect(share).toContain('🟩🟨🟨🟨🟧🟧🟥');
    expect(share).toContain('https://example.com/globe/?daily=2026-12-29');
  });
});

describe('daily store persistence & streaks', () => {
  it('computes consecutive daily streaks from today or yesterday', () => {
    const makeRec = (dateKey: string): DailyCompletionRecord => ({
      dateKey,
      score: 1000,
      correctCount: 10,
      totalCount: 10,
      elapsedSeconds: 60,
      entries: [],
      completedAt: Date.now(),
    });

    let store = createEmptyDailyStore();
    store = recordDailyCompletion(store, makeRec('2026-12-27'));
    store = recordDailyCompletion(store, makeRec('2026-12-28'));

    const dec29Noon = new Date(2026, 11, 29, 12, 0, 0).getTime();
    expect(getDailyStreak(store, dec29Noon)).toBe(2);

    store = recordDailyCompletion(store, makeRec('2026-12-29'));
    expect(getDailyStreak(store, dec29Noon)).toBe(3);

    const dec31Noon = new Date(2026, 11, 31, 12, 0, 0).getTime();
    expect(getDailyStreak(store, dec31Noon)).toBe(0);
  });

  it('rejects arrays and invalid JSON in loadDailyStore', () => {
    const storage = new Map<string, string>();
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (k: string) => storage.get(k) ?? null,
        setItem: (k: string, v: string) => storage.set(k, v),
      },
    });

    storage.set(DAILY_STORAGE_KEY, '[]');
    expect(loadDailyStore().completions).toEqual({});

    storage.set(DAILY_STORAGE_KEY, JSON.stringify({ version: 1, completions: [] }));
    expect(loadDailyStore().completions).toEqual({});

    storage.set(DAILY_STORAGE_KEY, '{invalid');
    expect(loadDailyStore().completions).toEqual({});
  });
});
