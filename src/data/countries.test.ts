import { describe, expect, it } from 'vitest';
import {
  COUNTRIES,
  COUNTRY_BY_ID,
  isCapitalMatch,
  isCountryMatch,
  isPrefixOfAnotherUnfoundCountry,
  iso2ToFlag,
  matchCountryExact,
  matchCountryFuzzy,
  normalizeGeoText,
} from './countries';

function getExactAcceptedCountryStrings(id: string): Set<string> {
  const c = COUNTRY_BY_ID[id];
  return new Set([c.name, ...(c.aliases ?? [])].map((s) => normalizeGeoText(s)).filter(Boolean));
}

function getExactAcceptedCapitalStrings(id: string): Set<string> {
  const c = COUNTRY_BY_ID[id];
  const expanded: string[] = [];
  for (const r of [c.capital, ...(c.capitalAliases ?? [])]) {
    expanded.push(r);
    if (r.includes('/')) {
      r.split('/').forEach((p) => expanded.push(p.trim()));
    }
  }
  return new Set(expanded.map((s) => normalizeGeoText(s)).filter(Boolean));
}

describe('normalizeGeoText', () => {
  it('strips diacritics, punctuation, leading "the ", and expands "st"', () => {
    expect(normalizeGeoText('The United States')).toBe('united states');
    expect(normalizeGeoText('The United Kingdom')).toBe('united kingdom');
    expect(normalizeGeoText('The Hague')).toBe('hague');
    expect(normalizeGeoText('  the   Gambia ')).toBe('gambia');
    expect(normalizeGeoText("Côte d'Ivoire")).toBe('cote d ivoire');
    expect(normalizeGeoText('St. Lucia')).toBe('saint lucia');
    expect(normalizeGeoText('São Tomé & Príncipe')).toBe('sao tome and principe');
  });

  it('allows matching leading-"The" country names and "Hague" capital cleanly', () => {
    expect(isCountryMatch('The United States', COUNTRY_BY_ID['840'])).toBe(true);
    expect(isCountryMatch('The United Kingdom', COUNTRY_BY_ID['826'])).toBe(true);
    expect(isCountryMatch('The Gambia', COUNTRY_BY_ID['270'])).toBe(true);
    expect(isCountryMatch('Gambia', COUNTRY_BY_ID['270'])).toBe(true);
    expect(isCapitalMatch('Hague', COUNTRY_BY_ID['528'])).toBe(true);
    expect(isCapitalMatch('The Hague', COUNTRY_BY_ID['528'])).toBe(true);
  });
});

describe('cross-country and cross-capital fuzzy collision invariants (197 x 196)', () => {
  it('rejects every known high-risk confusable pair', () => {
    const iceland = COUNTRY_BY_ID['352'];
    const ireland = COUNTRY_BY_ID['372'];
    expect(isCountryMatch('Iceland', ireland)).toBe(false);
    expect(isCountryMatch('Ireland', iceland)).toBe(false);

    const northKorea = COUNTRY_BY_ID['408'];
    const southKorea = COUNTRY_BY_ID['410'];
    expect(isCountryMatch('North Korea', southKorea)).toBe(false);
    expect(isCountryMatch('South Korea', northKorea)).toBe(false);
    expect(isCountryMatch('South Koreaa', northKorea)).toBe(false);
    expect(isCountryMatch('North Koreaa', southKorea)).toBe(false);

    const gambia = COUNTRY_BY_ID['270'];
    const zambia = COUNTRY_BY_ID['894'];
    expect(isCountryMatch('Gambia', zambia)).toBe(false);
    expect(isCountryMatch('Zambia', gambia)).toBe(false);

    const bahrain = COUNTRY_BY_ID['048'];
    const panama = COUNTRY_BY_ID['591'];
    expect(isCapitalMatch('Panama', bahrain)).toBe(false);
    expect(isCapitalMatch('Manama', panama)).toBe(false);

    const jamaica = COUNTRY_BY_ID['388'];
    const stVincent = COUNTRY_BY_ID['670'];
    expect(isCapitalMatch('Kingston', stVincent)).toBe(false);
    expect(isCapitalMatch('Kingstown', jamaica)).toBe(false);
  });

  it('has zero false-positive cross-country matches across all 197 x 196 pairs', () => {
    const acceptedById = new Map(COUNTRIES.map((c) => [c.id, getExactAcceptedCountryStrings(c.id)]));
    const collisions: string[] = [];

    for (const source of COUNTRIES) {
      const inputs = [source.name, ...(source.aliases ?? [])];
      for (const target of COUNTRIES) {
        if (source.id === target.id) continue;
        const targetExact = acceptedById.get(target.id)!;
        for (const raw of inputs) {
          const norm = normalizeGeoText(raw);
          if (targetExact.has(norm)) continue; // intentional shared exact string, if any
          if (isCountryMatch(raw, target)) {
            collisions.push(`"${raw}" (${source.name}) falsely matched ${target.name}`);
          }
        }
      }
    }

    expect(collisions).toEqual([]);
  });

  it('has zero false-positive cross-capital matches across all 197 x 196 pairs', () => {
    const acceptedCapById = new Map(
      COUNTRIES.map((c) => [c.id, getExactAcceptedCapitalStrings(c.id)]),
    );
    const collisions: string[] = [];

    for (const source of COUNTRIES) {
      const inputs = [source.capital, ...(source.capitalAliases ?? [])];
      for (const target of COUNTRIES) {
        if (source.id === target.id) continue;
        const targetExact = acceptedCapById.get(target.id)!;
        for (const raw of inputs) {
          const norm = normalizeGeoText(raw);
          if (targetExact.has(norm)) continue; // intentional shared exact capital (e.g. Jerusalem)
          if (isCapitalMatch(raw, target)) {
            collisions.push(
              `"${raw}" (${source.name} capital) falsely matched ${target.name} (${target.capital})`,
            );
          }
        }
      }
    }

    expect(collisions).toEqual([]);
  });

  it('still accepts legitimate typos for country and capital answers', () => {
    expect(isCountryMatch('Kazakstan', COUNTRY_BY_ID['398'])).toBe(true);
    expect(isCountryMatch('Swizerland', COUNTRY_BY_ID['756'])).toBe(true);
    expect(isCapitalMatch('Reykjavic', COUNTRY_BY_ID['352'])).toBe(true);
    expect(isCapitalMatch('Washigton DC', COUNTRY_BY_ID['840'])).toBe(true);
    expect(isCapitalMatch('Jerusalem', COUNTRY_BY_ID['376'])).toBe(true);
    expect(isCapitalMatch('Jerusalem', COUNTRY_BY_ID['275'])).toBe(true);
  });
});

describe('matchCountryFuzzy, matchCountryExact, and prefix deferral', () => {
  it('accepts unambiguous fuzzy typos', () => {
    expect(matchCountryFuzzy('Kazakstan', COUNTRIES)?.id).toBe('398');
    expect(matchCountryFuzzy('Swizerland', COUNTRIES)?.id).toBe('756');
  });

  it('rejects ambiguous fuzzy ties (e.g. "Iveland" equidistant to Iceland and Ireland)', () => {
    expect(matchCountryFuzzy('Iveland', COUNTRIES)).toBeNull();
  });

  it('does not prematurely award Dominica when user submits "dominican"', () => {
    expect(matchCountryFuzzy('dominican', COUNTRIES)).toBeNull();
    expect(matchCountryExact('Dominica', COUNTRIES)?.id).toBe('212');
    expect(matchCountryExact('Dominican Republic', COUNTRIES)?.id).toBe('214');
  });

  it('does not fuzzy-match onto a neighbor when exact country was already removed from pool', () => {
    const remainingWithoutIreland = COUNTRIES.filter((c) => c.id !== '372');
    expect(matchCountryFuzzy('Ireland', remainingWithoutIreland)).toBeNull();

    const remainingWithoutNorthKorea = COUNTRIES.filter((c) => c.id !== '408');
    expect(matchCountryFuzzy('North Korea', remainingWithoutNorthKorea)).toBeNull();
  });

  it('handles prefix deferral and iso2ToFlag edge cases', () => {
    expect(isPrefixOfAnotherUnfoundCountry('Niger', '562', COUNTRIES)).toBe(true);
    expect(isPrefixOfAnotherUnfoundCountry('Niger', '562', COUNTRIES, new Set(['566']))).toBe(false);
    expect(iso2ToFlag('FR')).toBe('🇫🇷');
    expect(iso2ToFlag('')).toBe('🏳️');
    expect(iso2ToFlag('12')).toBe('🏳️');
  });
});
