import { describe, expect, it, vi } from 'vitest';
import {
  clearPersonalRecords,
  createEmptyRecordsStore,
  formatBlitzDurationLabel,
  formatModeLabel,
  getBlitzRecordKey,
  getQuizRecordKey,
  loadPersonalRecords,
  recordBlitzCompletion,
  recordQuizCompletion,
  savePersonalRecords,
} from './records';

describe('records SSR / Node safety and storage validation', () => {
  it('safely loads, saves, and clears when window is undefined', () => {
    expect(typeof window).toBe('undefined');
    const loaded = loadPersonalRecords();
    expect(loaded.quiz).toEqual({});
    expect(loaded.blitz).toEqual({});
    expect(() => savePersonalRecords(loaded)).not.toThrow();
    expect(clearPersonalRecords().lifetime.totalRoundsCompleted).toBe(0);
  });

  it('rejects arrays where plain objects are expected in localStorage', () => {
    const storage = new Map<string, string>();
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (k: string) => storage.get(k) ?? null,
        setItem: (k: string, v: string) => storage.set(k, v),
        removeItem: (k: string) => storage.delete(k),
      },
    });

    storage.set('meridian_personal_records_v1', '[]');
    expect(loadPersonalRecords().quiz).toEqual({});

    storage.set(
      'meridian_personal_records_v1',
      JSON.stringify({ version: 1, quiz: [], blitz: [], lifetime: [] }),
    );
    const loaded = loadPersonalRecords();
    expect(Array.isArray(loaded.quiz)).toBe(false);
    expect(Array.isArray(loaded.blitz)).toBe(false);
    expect(loaded.lifetime.totalRoundsCompleted).toBe(0);
  });
});

describe('shrinking custom list clamping and record tracking', () => {
  it('clamps bestCorrect and bestFirstTryCount to totalCount when a custom list shrinks', () => {
    let store = createEmptyRecordsStore();

    // First run on a 15-country custom list: 14/15 correct, 13 first-try
    const first = recordQuizCompletion(store, {
      mode: 'pinpoint',
      selection: 'list:custom_1',
      selectionLabel: 'My List',
      roundLength: 'all',
      score: 1400,
      correctCount: 14,
      firstTryCount: 13,
      totalCount: 15,
      bestStreak: 8,
      elapsedSeconds: 90,
    });
    store = first.store;
    expect(first.record.bestCorrect).toBe(14);
    expect(first.record.totalCount).toBe(15);
    expect(first.badges).toContain('First Personal Best');

    // User shrinks the list to 8 countries and scores 7/8
    const second = recordQuizCompletion(store, {
      mode: 'pinpoint',
      selection: 'list:custom_1',
      selectionLabel: 'My List',
      roundLength: 'all',
      score: 700,
      correctCount: 7,
      firstTryCount: 6,
      totalCount: 8,
      bestStreak: 4,
      elapsedSeconds: 45,
    });
    expect(second.record.totalCount).toBe(8);
    expect(second.record.bestCorrect).toBe(8);
    expect(second.record.bestCorrect).toBeLessThanOrEqual(second.record.totalCount);
    expect(second.record.bestFirstTryCount).toBe(8);
    expect(second.record.bestFirstTryCount).toBeLessThanOrEqual(second.record.totalCount);
    expect(second.record.gamesPlayed).toBe(2);
  });

  it('clamps bestFound to totalCount in Blitz when a custom list shrinks', () => {
    let store = createEmptyRecordsStore();

    const first = recordBlitzCompletion(store, {
      selection: 'list:custom_1',
      selectionLabel: 'My List',
      duration: 180,
      foundCount: 14,
      totalCount: 15,
      elapsedSeconds: 120,
    });
    store = first.store;
    expect(first.record.bestFound).toBe(14);
    expect(first.record.totalCount).toBe(15);

    const second = recordBlitzCompletion(store, {
      selection: 'list:custom_1',
      selectionLabel: 'My List',
      duration: 180,
      foundCount: 7,
      totalCount: 8,
      elapsedSeconds: 50,
    });
    expect(second.record.totalCount).toBe(8);
    expect(second.record.bestFound).toBe(8);
    expect(second.record.bestFound).toBeLessThanOrEqual(second.record.totalCount);
    expect(second.record.gamesPlayed).toBe(2);
  });

  it('tracks badges, fastest perfect, keys, and labels', () => {
    expect(getQuizRecordKey('capitals', 'Europe', 10, 'find-globe')).toBe(
      'capitals:find-globe|Europe|10',
    );
    expect(getBlitzRecordKey('World', 300)).toBe('blitz|World|300');
    expect(formatModeLabel('flags', undefined, 'find-globe')).toBe('Flags (Globe)');
    expect(formatModeLabel('capitals', 'name-capital')).toBe('Capitals');
    expect(formatBlitzDurationLabel(0)).toBe('No Limit');
    expect(formatBlitzDurationLabel(300)).toBe('5m');

    let store = createEmptyRecordsStore();
    const run1 = recordQuizCompletion(store, {
      mode: 'identify',
      selection: 'Europe',
      selectionLabel: 'Europe',
      roundLength: 10,
      score: 1000,
      correctCount: 10,
      firstTryCount: 10,
      totalCount: 10,
      bestStreak: 10,
      elapsedSeconds: 60,
    });
    store = run1.store;
    expect(run1.record.fastestPerfectSeconds).toBe(60);
    expect(store.lifetime.perfectRounds).toBe(1);

    const run2 = recordQuizCompletion(store, {
      mode: 'identify',
      selection: 'Europe',
      selectionLabel: 'Europe',
      roundLength: 10,
      score: 1100,
      correctCount: 10,
      firstTryCount: 10,
      totalCount: 10,
      bestStreak: 10,
      elapsedSeconds: 42,
    });
    expect(run2.record.fastestPerfectSeconds).toBe(42);
    expect(run2.badges).toContain('New Best Score');
    expect(run2.badges).toContain('Fastest Perfect');
  });
});
