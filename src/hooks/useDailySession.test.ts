import { act, renderHook } from '@testing-library/react';
import type { RefObject } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { COUNTRIES, type CountryMeta } from '../data/countries';
import { DAILY_STORAGE_KEY } from '../game/daily';
import type { GlobeCanvasHandle } from '../globe/GlobeCanvas';
import type { CountryState } from '../globe/GlobeEngine';
import type { GlobeFeature, WorldGeoDataset } from '../globe/geoData';
import { useDailySession } from './useDailySession';

vi.mock('../utils/sound', () => ({
  sfx: {
    enabled: true,
    playCorrect: vi.fn(),
    playWrong: vi.fn(),
    playComplete: vi.fn(),
  },
}));

function makeFeature(country: CountryMeta): GlobeFeature {
  return {
    key: `c_${country.id}`,
    countryId: country.id,
    name: country.name,
    feature: {
      type: 'Feature',
      properties: {},
      geometry: { type: 'Polygon', coordinates: [] },
    },
    area: 0.01,
    areaKm2: 100000,
    isMicrostate: false,
    focusCenter: country.focusCenter ?? [10, 20],
    recommendedZoom: 2.0,
    bboxes: [{ minLon: 0, maxLon: 20, minLat: 10, maxLat: 30 }],
  };
}

function makeMockDataset(): WorldGeoDataset {
  const featureByCountryId = new Map<string, GlobeFeature>();
  const featureByKey = new Map<string, GlobeFeature>();
  const features: GlobeFeature[] = [];
  for (const c of COUNTRIES) {
    const f = makeFeature(c);
    features.push(f);
    featureByCountryId.set(c.id, f);
    featureByKey.set(f.key, f);
  }
  return {
    features,
    featureByKey,
    featureByCountryId,
    pickOrderedFeatures: features,
    microstates: [],
    internalBorders: [],
    coastlines: [],
  };
}

function makeGlobeMock(): {
  ref: RefObject<GlobeCanvasHandle | null>;
  api: GlobeCanvasHandle;
} {
  const api: GlobeCanvasHandle = {
    flyToCountry: vi.fn(),
    flyToFeatureKey: vi.fn(),
    panToFeatureIfOutOfView: vi.fn(),
    flyTo: vi.fn(),
    zoomBy: vi.fn(),
    resetView: vi.fn(),
    flashWrongCountry: vi.fn(),
    showDistanceArc: vi.fn(),
    setViewportInsets: vi.fn(),
  };
  return { ref: { current: api }, api };
}

describe('useDailySession', () => {
  const dataset = makeMockDataset();

  beforeEach(() => {
    vi.useFakeTimers();
    // 2026-12-29 12:00:00 EST
    vi.setSystemTime(new Date('2026-12-29T17:00:00Z'));
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('preserves Q10 entry and Q10 score when auto-advancing after question 10 (P0-1)', () => {
    const { ref } = makeGlobeMock();
    const showToast = vi.fn();
    const showCountryFact = vi.fn();

    const { result } = renderHook(() =>
      useDailySession({ dataset, globeRef: ref, showToast, showCountryFact }),
    );

    act(() => {
      result.current.startDailySession();
    });

    expect(result.current.questions).toHaveLength(10);

    // Answer all 10 questions cleanly on the 1st try without hints, letting auto-advance fire each time
    for (let i = 0; i < 10; i++) {
      const q = result.current.currentQuestion!;
      expect(q.index).toBe(i);

      act(() => {
        if (q.kind === 'pinpoint') {
          result.current.handleDailyClick(dataset.featureByCountryId.get(q.country.id)!);
        } else {
          const ok = result.current.handleDailyTextSubmit(q.country.name);
          expect(ok).toBe(true);
        }
      });

      // Let 1050ms auto-advance timer fire
      act(() => {
        vi.advanceTimersByTime(1100);
      });
    }

    // Q10 must NOT be dropped! 10 entries, 10/10 correct, full score with streak bonuses:
    // 100 + 110 + 120 + 130 + 140 + 150*5 = 1350
    const completed = result.current.completedRecord;
    expect(completed).not.toBeNull();
    expect(completed!.entries).toHaveLength(10);
    expect(completed!.correctCount).toBe(10);
    expect(completed!.totalCount).toBe(10);
    expect(completed!.score).toBe(1350);
    expect(completed!.entries[9].countryId).toBe(result.current.questions[9].country.id);
    expect(result.current.dailyCompletedToday).toBe(true);
    expect(result.current.dailyStreak).toBe(1);

    // Persisted record in localStorage must also have all 10 entries
    const stored = JSON.parse(window.localStorage.getItem(DAILY_STORAGE_KEY)!);
    expect(stored.completions['2026-12-29'].entries).toHaveLength(10);
    expect(stored.completions['2026-12-29'].score).toBe(1350);
  });

  it('gives only one chance per question on pinpoint clicks and text submissions', () => {
    const { ref } = makeGlobeMock();
    const showToast = vi.fn();
    const showCountryFact = vi.fn();

    const { result } = renderHook(() =>
      useDailySession({ dataset, globeRef: ref, showToast, showCountryFact }),
    );

    act(() => {
      result.current.startDailySession();
    });
    expect(result.current.maxAttempts).toBe(1);

    // Q0 is pinpoint: clicking a non-sovereign territory does not consume the 1 chance
    const q0 = result.current.currentQuestion!;
    expect(q0.kind).toBe('pinpoint');
    const territoryFeature: GlobeFeature = {
      ...makeFeature(q0.country),
      key: 't_greenland',
      countryId: null,
      name: 'Greenland',
      territoryNote: 'Greenland (autonomous territory of Denmark)',
    };
    act(() => {
      result.current.handleDailyClick(territoryFeature);
    });
    expect(result.current.attemptsUsed).toBe(0);
    expect(result.current.awaitingNext).toBe(false);

    // 1st wrong country click immediately resolves as missed & awaits manual Next
    const wrongCountry = COUNTRIES.find((c) => c.id !== q0.country.id)!;
    act(() => {
      result.current.handleDailyClick(dataset.featureByCountryId.get(wrongCountry.id)!);
    });
    expect(result.current.attemptsUsed).toBe(1);
    expect(result.current.awaitingNext).toBe(true);
    expect(result.current.wasCorrect).toBe(false);
    expect(result.current.entries[0]).toMatchObject({
      countryId: q0.country.id,
      correct: false,
      attempts: 1,
    });

    // Clicking the right country while awaitingNext is ignored
    act(() => {
      result.current.handleDailyClick(dataset.featureByCountryId.get(q0.country.id)!);
    });
    expect(result.current.entries).toHaveLength(1);

    // Advance manually to Q1 (identify)
    act(() => {
      result.current.advanceDaily();
    });
    expect(result.current.currentQuestion?.kind).toBe('identify');

    // 1st wrong text answer immediately hits MAX_DAILY_ATTEMPTS (1) -> resolves as missed & awaits manual Next
    act(() => {
      expect(result.current.handleDailyTextSubmit('zzzzz')).toBe(false);
    });
    expect(result.current.attemptsUsed).toBe(1);
    expect(result.current.awaitingNext).toBe(true);
    expect(result.current.wasCorrect).toBe(false);
    expect(result.current.entries[1]).toMatchObject({
      correct: false,
      attempts: 1,
    });

    // Follow-up attempt while awaitingNext is ignored
    const q1 = result.current.currentQuestion!;
    act(() => {
      expect(result.current.handleDailyTextSubmit(q1.country.name)).toBe(false);
    });
    expect(result.current.entries).toHaveLength(2);
  });

  it('locks sessionDateKey across Eastern Time midnight rollover mid-round and updates only on next session', () => {
    // 2026-12-29 23:59:30 EST (04:59:30 UTC on Dec 30)
    vi.setSystemTime(new Date('2026-12-30T04:59:30Z'));
    const { ref } = makeGlobeMock();
    const showToast = vi.fn();
    const showCountryFact = vi.fn();

    const { result } = renderHook(() =>
      useDailySession({ dataset, globeRef: ref, showToast, showCountryFact }),
    );

    act(() => {
      result.current.startDailySession();
    });
    expect(result.current.dateKey).toBe('2026-12-29');
    const dec29Ids = result.current.questions.map((q) => q.country.id);

    // Cross midnight Eastern Time mid-round (2026-12-30 00:01:00 EST = 05:01:00 UTC)
    act(() => {
      vi.setSystemTime(new Date('2026-12-30T05:01:00Z'));
    });

    // Answer all 10 questions after midnight
    for (let i = 0; i < 10; i++) {
      const q = result.current.currentQuestion!;
      act(() => {
        if (q.kind === 'pinpoint') {
          result.current.handleDailyClick(dataset.featureByCountryId.get(q.country.id)!);
        } else {
          result.current.handleDailyTextSubmit(q.country.name);
        }
      });
      act(() => {
        vi.advanceTimersByTime(1100);
      });
    }

    // DateKey and questions stayed locked to 2026-12-29!
    expect(result.current.dateKey).toBe('2026-12-29');
    expect(result.current.questions.map((q) => q.country.id)).toEqual(dec29Ids);
    expect(result.current.completedRecord?.dateKey).toBe('2026-12-29');
    expect(result.current.completedRecord?.entries).toHaveLength(10);

    // Starting a brand-new session now picks up 2026-12-30
    act(() => {
      result.current.startDailySession();
    });
    expect(result.current.dateKey).toBe('2026-12-30');
    expect(result.current.completedRecord).toBeNull();
  });

  it('clears pending auto-advance and frameQuestion timers on unmount', () => {
    const { ref, api } = makeGlobeMock();
    const showToast = vi.fn();
    const showCountryFact = vi.fn();

    const { result, unmount } = renderHook(() =>
      useDailySession({ dataset, globeRef: ref, showToast, showCountryFact }),
    );

    act(() => {
      result.current.startDailySession();
    });
    // Start schedules a 60ms frameQuestion timeout; answer Q0 to schedule 1050ms auto-advance timeout
    const q0 = result.current.currentQuestion!;
    act(() => {
      result.current.handleDailyClick(dataset.featureByCountryId.get(q0.country.id)!);
    });

    vi.mocked(api.flyTo).mockClear();
    vi.mocked(api.flyToCountry).mockClear();

    unmount();

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(api.flyTo).not.toHaveBeenCalled();
    expect(api.flyToCountry).not.toHaveBeenCalled();
  });

  it('colors hinted 1st-try as correct2, preserves legacy correct3 coloring, and memoizes return value', () => {
    const { ref } = makeGlobeMock();
    const showToast = vi.fn();
    const showCountryFact = vi.fn();

    const { result, rerender } = renderHook(() =>
      useDailySession({ dataset, globeRef: ref, showToast, showCountryFact }),
    );

    const firstReturn = result.current;
    rerender();
    expect(result.current).toBe(firstReturn);

    // Start session; Q0 is pinpoint — use hint and hit on the single attempt
    act(() => {
      result.current.startDailySession();
    });
    const q0 = result.current.currentQuestion!;

    act(() => {
      result.current.handleDailyHint();
    });
    act(() => {
      result.current.handleDailyClick(dataset.featureByCountryId.get(q0.country.id)!);
    });

    expect(result.current.entries[0]).toMatchObject({
      correct: true,
      attempts: 1,
      usedHint: true,
    });

    const states = new Map<string, CountryState>();
    result.current.applyDailyGlobeStates(states);
    expect(states.get(q0.country.id)).toBe('correct2');

    // Legacy stored completion with 3rd-try-with-hint still colors as correct3
    const legacyCountry = COUNTRIES[0];
    act(() => {
      result.current.setDailyStore({
        version: 1,
        completions: {
          '2026-12-29': {
            dateKey: '2026-12-29',
            score: 40,
            correctCount: 1,
            totalCount: 10,
            elapsedSeconds: 30,
            completedAt: Date.now(),
            entries: [
              {
                countryId: legacyCountry.id,
                kind: 'pinpoint',
                correct: true,
                attempts: 3,
                usedHint: true,
              },
            ],
          },
        },
      });
    });

    const legacyStates = new Map<string, CountryState>();
    result.current.applyDailyGlobeStates(legacyStates);
    expect(legacyStates.get(legacyCountry.id)).toBe('correct3');
  });

  it('starts a specific shared dateKey when dateKeyOverride is provided and does not allow replaying once completed', () => {
    const { ref } = makeGlobeMock();
    const showToast = vi.fn();
    const showCountryFact = vi.fn();

    const { result } = renderHook(() =>
      useDailySession({ dataset, globeRef: ref, showToast, showCountryFact }),
    );

    act(() => {
      result.current.startDailySession('2026-12-25');
    });

    expect(result.current.dateKey).toBe('2026-12-25');
    expect(result.current.dailyCompletedToday).toBe(false);

    // Complete the shared Dec 25 challenge
    for (let i = 0; i < 10; i++) {
      const q = result.current.currentQuestion!;
      act(() => {
        if (q.kind === 'pinpoint') {
          result.current.handleDailyClick(dataset.featureByCountryId.get(q.country.id)!);
        } else {
          result.current.handleDailyTextSubmit(q.country.name);
        }
      });
      act(() => {
        vi.advanceTimersByTime(1100);
      });
    }

    expect(result.current.completedRecord?.dateKey).toBe('2026-12-25');
    // Today (2026-12-29) is still uncompleted
    expect(result.current.dailyCompletedToday).toBe(false);

    // Re-opening 2026-12-25 stays on the completed record rather than allowing a replay
    act(() => {
      result.current.startDailySession('2026-12-25');
    });
    expect(result.current.dateKey).toBe('2026-12-25');
    expect(result.current.completedRecord?.dateKey).toBe('2026-12-25');
  });
});
