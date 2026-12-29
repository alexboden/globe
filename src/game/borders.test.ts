import { describe, expect, it } from 'vitest';
import { COUNTRIES, COUNTRY_BY_ID } from '../data/countries';
import {
  areCountriesAdjacent,
  findShortestBorderPath,
  generateBorderChainChallenge,
  getCountriesWithLandNeighbors,
  getLandNeighbors,
} from './borders';
import { createSeededRng } from './daily';

describe('border adjacency graph', () => {
  it('includes the Botswana <-> Zambia (Kazungula) land border symmetrically', () => {
    expect(areCountriesAdjacent('072', '894')).toBe(true);
    expect(areCountriesAdjacent('894', '072')).toBe(true);
    expect(getLandNeighbors('072')).toContain('894');
    expect(getLandNeighbors('894')).toContain('072');
  });

  it('preserves curated enclave borders and excludes overseas territory artifacts', () => {
    expect(areCountriesAdjacent('336', '380')).toBe(true); // Vatican <-> Italy
    expect(areCountriesAdjacent('426', '710')).toBe(true); // Lesotho <-> South Africa
    expect(areCountriesAdjacent('250', '076')).toBe(false); // France != Brazil
    expect(areCountriesAdjacent('208', '124')).toBe(false); // Denmark != Canada
  });

  it('respects allowedIds in findShortestBorderPath', () => {
    // Portugal -> Germany normally goes PT -> ES -> FR -> DE (3 hops)
    expect(findShortestBorderPath('620', '276')).toEqual(['620', '724', '250', '276']);

    // Excluding France ('250') disconnects Portugal from Germany
    const noFrance = new Set(COUNTRIES.map((c) => c.id).filter((id) => id !== '250'));
    expect(findShortestBorderPath('620', '276', noFrance)).toBeNull();

    // France -> Italy: direct is 1 hop, excluding direct or forcing detour through Switzerland
    const detourPool = new Set(['250', '756', '380']);
    expect(findShortestBorderPath('250', '380', detourPool)).toEqual(['250', '380']);
  });
});

describe('generateBorderChainChallenge', () => {
  it('generates valid connected paths within [minHops, maxHops]', () => {
    const europe = COUNTRIES.filter((c) => c.continent === 'Europe');
    const challenge = generateBorderChainChallenge(europe, 3, 5, createSeededRng('eu-seed'));
    expect(challenge).not.toBeNull();
    expect(challenge!.parHops).toBeGreaterThanOrEqual(3);
    expect(challenge!.parHops).toBeLessThanOrEqual(5);
    for (let i = 0; i < challenge!.optimalPath.length - 1; i++) {
      expect(
        areCountriesAdjacent(challenge!.optimalPath[i], challenge!.optimalPath[i + 1]),
      ).toBe(true);
    }
  });

  it('respects rng and maxHops in the fallback challenge picker', () => {
    // Linear 3-country chain: Portugal (620) - Spain (724) - France (250) (max distance = 2)
    // Asking for minHops=3, maxHops=2 forces fallback; also test chain of 5 where minHops=5, maxHops=2
    const chain5 = ['620', '724', '250', '276', '616'].map((id) => COUNTRY_BY_ID[id]);
    const chA = generateBorderChainChallenge(chain5, 4, 2, createSeededRng('fb-a'));
    expect(chA).not.toBeNull();
    expect(chA!.parHops).toBeLessThanOrEqual(2);
    expect(chA!.parHops).toBeGreaterThanOrEqual(2);

    // Different RNG seeds should be able to pick different start/end pairs in fallback
    const pairs = new Set<string>();
    for (let i = 0; i < 15; i++) {
      const c = generateBorderChainChallenge(chain5, 5, 3, createSeededRng(`fb-${i}`));
      expect(c).not.toBeNull();
      expect(c!.parHops).toBeLessThanOrEqual(3);
      pairs.add(`${c!.start.id}->${c!.end.id}`);
    }
    expect(pairs.size).toBeGreaterThan(1);
  });

  it('returns countries with land neighbors with graceful fallback to >= 1 neighbor', () => {
    const islandAndPair = ['392', '372', '826'].map((id) => COUNTRY_BY_ID[id]); // Japan (0), IE (1), UK (1)
    const matched = getCountriesWithLandNeighbors(islandAndPair, 2);
    expect(matched.map((c) => c.id).sort()).toEqual(['372', '826']);
  });
});
