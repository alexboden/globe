import { describe, expect, it, vi } from 'vitest';
import {
  buildDailyShareText,
  createEmptyDailyStore,
  DAILY_STORAGE_KEY,
  generateDailyChallenge,
  getDailyStreak,
  loadDailyStore,
  recordDailyCompletion,
  type DailyCompletionRecord,
} from './daily';

describe('daily challenge generation & share text', () => {
  it('generates deterministic 10-question challenges per dateKey', () => {
    const a = generateDailyChallenge('2026-12-29');
    const b = generateDailyChallenge('2026-12-29');
    const c = generateDailyChallenge('2026-12-30');

    expect(a).toHaveLength(10);
    expect(a.map((q) => `${q.kind}:${q.country.id}`)).toEqual(
      b.map((q) => `${q.kind}:${q.country.id}`),
    );
    expect(a.map((q) => q.country.id)).not.toEqual(c.map((q) => q.country.id));
  });

  it('colors 3rd-try-with-hint as orange (not yellow) in buildDailyShareText', () => {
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
        { countryId: '380', kind: 'capitals', correct: true, attempts: 2, usedHint: false }, // 🟨
        { countryId: '724', kind: 'flags', correct: true, attempts: 2, usedHint: true },     // 🟨
        { countryId: '392', kind: 'pinpoint', correct: true, attempts: 3, usedHint: false }, // 🟧
        { countryId: '076', kind: 'identify', correct: true, attempts: 3, usedHint: true },  // 🟧 (NOT 🟨!)
        { countryId: '124', kind: 'capitals', correct: false, attempts: 3, usedHint: true }, // 🟥
      ],
    };

    const share = buildDailyShareText(rec);
    expect(share).toContain('🟩🟨🟨🟨🟧🟧🟥');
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
