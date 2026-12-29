import { act, renderHook } from '@testing-library/react';
import type { RefObject } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { COUNTRIES, COUNTRY_BY_ID, type CountryMeta } from '../data/countries';
import type { GlobeCanvasHandle } from '../globe/GlobeCanvas';
import type { CountryState } from '../globe/GlobeEngine';
import type { GlobeFeature, WorldGeoDataset } from '../globe/geoData';
import { useBordersSession } from './useBordersSession';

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
    focusCenter: country.focusCenter ?? [10, 45],
    recommendedZoom: 2.0,
    bboxes: [{ minLon: 0, maxLon: 20, minLat: 35, maxLat: 55 }],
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
  };
  return { ref: { current: api }, api };
}

describe('useBordersSession', () => {
  const dataset = makeMockDataset();

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('keeps handleChainHint within the active pool (allowedIds)', () => {
    const { ref } = makeGlobeMock();
    const showToast = vi.fn();
    const showCountryFact = vi.fn();

    // Custom pool forming a detour from France ('250') to Italy ('380') via Germany ('276') -> Austria ('040') -> Italy ('380')?
    // Wait: France borders Italy directly (1 hop), so pick Spain ('724') -> Italy ('380') WITHOUT France ('250')? No, Spain only borders PT, FR, AD.
    // Better: Germany ('276') -> Italy ('380') where global shortest is DE -> AT -> IT (2 hops) or DE -> CH -> IT (2 hops),
    // while pool excludes BOTH Austria ('040') and Switzerland ('756') and uses DE -> FR -> IT (2 hops), or
    // even sharper: Poland ('616') -> Italy ('380'):
    // Global shortest: PL -> CZ -> AT -> IT (3 hops) or PL -> SK -> HU -> SI -> IT (4 hops).
    // Pool excludes Czechia ('203') & Austria ('040') and includes PL ('616'), DE ('276'), FR ('250'), IT ('380') (3 hops: PL->DE->FR->IT)!
    const detourPool = ['616', '276', '250', '380'].map((id) => COUNTRY_BY_ID[id]);
    const detourIds = new Set(detourPool.map((c) => c.id));

    const { result } = renderHook(() =>
      useBordersSession({ dataset, globeRef: ref, showToast, showCountryFact }),
    );

    act(() => {
      result.current.startBordersRound('chain', detourPool);
    });

    const challenge = result.current.chainChallenge!;
    expect(challenge).not.toBeNull();
    expect(challenge.parHops).toBe(3);

    showToast.mockClear();
    act(() => {
      result.current.handleChainHint();
    });

    expect(showToast).toHaveBeenCalledTimes(1);
    const hintTitle = showToast.mock.calls[0][1] as string;
    // The hinted country MUST be in our active pool (Germany or France, NOT Czechia or Austria!)
    const hintedCountry = COUNTRIES.find((c) => hintTitle.includes(c.name));
    expect(hintedCountry).toBeDefined();
    expect(detourIds.has(hintedCountry!.id)).toBe(true);
  });

  it('tracks chain progress, trimming, undo, completion, and memoized return value', () => {
    const { ref } = makeGlobeMock();
    const showToast = vi.fn();
    const showCountryFact = vi.fn();

    const pool = ['620', '724', '250', '276'].map((id) => COUNTRY_BY_ID[id]); // PT-ES-FR-DE
    const { result, rerender } = renderHook(() =>
      useBordersSession({ dataset, globeRef: ref, showToast, showCountryFact }),
    );

    const initialObj = result.current;
    rerender();
    expect(result.current).toBe(initialObj);

    act(() => {
      result.current.startBordersRound('chain', pool);
    });
    const ch = result.current.chainChallenge!;
    expect(ch).not.toBeNull();

    // Wrong non-adjacent click increments mistakes
    act(() => {
      result.current.handleBordersClick('chain', dataset.featureByCountryId.get('392')!);
    });
    expect(result.current.chainMistakes).toBe(1);

    // Step through optimalPath
    const path = ch.optimalPath;
    act(() => {
      result.current.handleBordersClick('chain', dataset.featureByCountryId.get(path[1])!);
    });
    expect(result.current.chainPath).toEqual([path[0], path[1]]);

    // Undo steps back to start
    act(() => {
      result.current.handleChainUndo();
    });
    expect(result.current.chainPath).toEqual([path[0]]);

    // Complete the full route
    for (let i = 1; i < path.length; i++) {
      act(() => {
        result.current.handleBordersClick('chain', dataset.featureByCountryId.get(path[i])!);
      });
    }
    expect(result.current.chainComplete).toBe(true);
    expect(result.current.roundsSolved).toBe(1);
  });

  it('handles Find Neighbors mode, hints, reveal states, and unmount timer cleanup', () => {
    const { ref, api } = makeGlobeMock();
    const showToast = vi.fn();
    const showCountryFact = vi.fn();

    // Andorra ('020') has exactly 2 neighbors: France ('250') and Spain ('724')
    const pool = [COUNTRY_BY_ID['020']];
    const { result, unmount } = renderHook(() =>
      useBordersSession({ dataset, globeRef: ref, showToast, showCountryFact }),
    );

    act(() => {
      result.current.startBordersRound('neighbors', pool);
    });
    expect(result.current.neighborsTarget?.id).toBe('020');
    expect(result.current.neighborsExpectedIds.sort()).toEqual(['250', '724']);

    // Find France
    act(() => {
      result.current.handleBordersClick('neighbors', dataset.featureByCountryId.get('250')!);
    });
    expect(result.current.neighborsFoundIds.has('250')).toBe(true);
    expect(result.current.neighborsComplete).toBe(false);

    // Reveal remaining
    act(() => {
      result.current.handleNeighborsReveal();
    });
    expect(result.current.neighborsRevealed).toBe(true);

    const states = new Map<string, CountryState>();
    result.current.applyBordersGlobeStates('neighbors', states);
    expect(states.get('020')).toBe('target');
    expect(states.get('250')).toBe('correct');
    expect(states.get('724')).toBe('missed');

    // Start a fresh round and immediately unmount before 50ms flyToCountry fires
    vi.mocked(api.flyToCountry).mockClear();
    act(() => {
      result.current.startBordersRound('neighbors', pool);
    });
    unmount();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(api.flyToCountry).not.toHaveBeenCalled();
  });
});
