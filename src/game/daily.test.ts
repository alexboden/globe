import { describe, expect, it, vi } from 'vitest';
import {
  buildDailyShareText,
  buildShareableDailyUrl,
  createEmptyDailyStore,
  DAILY_STORAGE_KEY,
  dateKeyToEasternNoonMs,
  formatEasternDateKey,
  generateDailyChallenge,
  getDailyPathname,
  getDailyStreak,
  getHomePathname,
  getTodayDateKey,
  isDailyPathname,
  isValidDailyDateKey,
  loadDailyStore,
  parseDailyDateParam,
  recordDailyCompletion,
  type DailyCompletionRecord,
} from './daily';

describe('daily challenge generation, Eastern Time dates & /daily URLs', () => {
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

  it('computes today date keys in US Eastern Time (America/New_York) across EST and EDT midnights', () => {
    // Winter (EST = UTC-5): 2026-12-30T04:59:59Z is Dec 29 11:59:59 PM EST
    expect(formatEasternDateKey(Date.parse('2026-12-30T04:59:59Z'))).toBe('2026-12-29');
    expect(getTodayDateKey(Date.parse('2026-12-30T05:00:00Z'))).toBe('2026-12-30');

    // Summer (EDT = UTC-4): 2026-07-15T03:59:59Z is Jul 14 11:59:59 PM EDT
    expect(formatEasternDateKey(Date.parse('2026-07-15T03:59:59Z'))).toBe('2026-07-14');
    expect(getTodayDateKey(Date.parse('2026-07-15T04:00:00Z'))).toBe('2026-07-15');

    // Eastern noon conversion always roundtrips to the exact same date key
    expect(getTodayDateKey(dateKeyToEasternNoonMs('2026-12-29'))).toBe('2026-12-29');
    expect(getTodayDateKey(dateKeyToEasternNoonMs('2026-07-15'))).toBe('2026-07-15');
  });

  it('validates and parses legacy daily date query parameters using Eastern Time today', () => {
    expect(isValidDailyDateKey('2026-12-29')).toBe(true);
    expect(isValidDailyDateKey('2026-02-29')).toBe(false);
    expect(isValidDailyDateKey('2026-13-01')).toBe(false);
    expect(isValidDailyDateKey('not-a-date')).toBe(false);

    // 2026-12-30T02:00:00Z is still 2026-12-29 9:00 PM EST
    const dec29EveningEst = Date.parse('2026-12-30T02:00:00Z');
    expect(parseDailyDateParam(null, dec29EveningEst)).toBeNull();
    expect(parseDailyDateParam('2026-12-25', dec29EveningEst)).toBe('2026-12-25');
    expect(parseDailyDateParam('', dec29EveningEst)).toBe('2026-12-29');
    expect(parseDailyDateParam('today', dec29EveningEst)).toBe('2026-12-29');
    expect(parseDailyDateParam('2026-02-30', dec29EveningEst)).toBe('2026-12-29');
  });

  it('recognizes /daily pathnames and normalizes daily/home paths cleanly', () => {
    expect(isDailyPathname('/daily')).toBe(true);
    expect(isDailyPathname('/daily/')).toBe(true);
    expect(isDailyPathname('/DAILY')).toBe(true);
    expect(isDailyPathname('/globe/daily')).toBe(true);
    expect(isDailyPathname('/globe/daily/')).toBe(true);
    expect(isDailyPathname('/')).toBe(false);
    expect(isDailyPathname('/daily-challenge')).toBe(false);
    expect(isDailyPathname('/daily/extra')).toBe(false);

    expect(getDailyPathname('/')).toBe('/daily');
    expect(getDailyPathname('/daily')).toBe('/daily');
    expect(getDailyPathname('/daily/')).toBe('/daily');
    expect(getDailyPathname('/globe/')).toBe('/globe/daily');
    expect(getDailyPathname('/globe/daily/')).toBe('/globe/daily');

    expect(getHomePathname('/daily')).toBe('/');
    expect(getHomePathname('/daily/')).toBe('/');
    expect(getHomePathname('/globe/daily')).toBe('/globe/');
  });

  it('builds clean /daily shareable URLs without duplicating /daily or adding query params', () => {
    expect(buildShareableDailyUrl('https://example.com')).toBe('https://example.com/daily');
    expect(buildShareableDailyUrl('https://example.com/')).toBe('https://example.com/daily');
    expect(buildShareableDailyUrl('https://example.com/daily')).toBe('https://example.com/daily');
    expect(buildShareableDailyUrl('https://example.com/daily/')).toBe('https://example.com/daily');
    expect(buildShareableDailyUrl('https://example.com/globe/')).toBe('https://example.com/globe/daily');
    expect(buildShareableDailyUrl('https://example.com/globe/daily')).toBe('https://example.com/globe/daily');
    expect(buildShareableDailyUrl('https://example.com/?daily=2026-12-29#top')).toBe(
      'https://example.com/daily',
    );

    const url = buildShareableDailyUrl('https://example.com/globe/');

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
    expect(share).toContain('https://example.com/globe/daily');
    expect(share).not.toContain('?daily=');
  });
});

describe('daily store persistence & streaks', () => {
  it('computes consecutive daily streaks using Eastern Time calendar days', () => {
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

    // 2026-12-30T02:00:00Z is Dec 29 9:00 PM EST (still Dec 29 in EST even though UTC is Dec 30)
    const dec29EveningEst = Date.parse('2026-12-30T02:00:00Z');
    expect(getDailyStreak(store, dec29EveningEst)).toBe(2);

    store = recordDailyCompletion(store, makeRec('2026-12-29'));
    expect(getDailyStreak(store, dec29EveningEst)).toBe(3);

    const dec31NoonEst = Date.parse('2026-12-31T17:00:00Z');
    expect(getDailyStreak(store, dec31NoonEst)).toBe(0);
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
