import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('factsLoader lazy loading & retry recovery', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it('clears inflightLoad on transient chunk failure so subsequent calls can retry and succeed', async () => {
    vi.doMock('./countryFacts', () => {
      throw new Error('Simulated network chunk failure');
    });

    const loader = await import('./factsLoader');
    await expect(loader.loadCountryFactsMap()).rejects.toThrow();

    // Sync getters remain safe before a successful load
    expect(loader.getLoadedCountryFactsSync('FR')).toEqual([]);
    expect(loader.getCountryFactCountSync('FR')).toBe(0);
    expect(loader.pickRandomCountryFactSync('FR')).toBeNull();

    // Now simulate network recovery: update mock with valid data and retry on the SAME module instance
    vi.doMock('./countryFacts', () => ({
      COUNTRY_FACTS_BY_ISO2: {
        FR: [
          { category: 'Geography', text: 'France spans 12 time zones.' },
          { category: 'Culture', text: 'The Louvre is the most visited museum.' },
        ],
      },
    }));

    const loaded = await loader.loadCountryFactsMap();
    expect(loaded.FR).toHaveLength(2);
    expect(loader.getCountryFactCountSync('fr')).toBe(2);

    const first = await loader.pickRandomCountryFactAsync('FR');
    expect(first).not.toBeNull();
    const second = loader.pickRandomCountryFactSync('FR', first!.text);
    expect(second).not.toBeNull();
    expect(second!.text).not.toBe(first!.text);
  });

  it('deduplicates concurrent loads and handles missing iso2 cleanly', async () => {
    vi.doUnmock('./countryFacts');
    const loader = await import('./factsLoader');

    const [a, b] = await Promise.all([
      loader.loadCountryFactsMap(),
      loader.loadCountryFactsMap(),
    ]);
    expect(a).toBe(b);
    expect(loader.getCountryFactCountSync('JP')).toBeGreaterThan(0);
    expect(await loader.pickRandomCountryFactAsync(undefined)).toBeNull();
    expect(loader.getLoadedCountryFactsSync('ZZ')).toEqual([]);
  });
});
