import { COUNTRY_BY_ID, TERRITORY_INFO_BY_ID, type CountryMeta, type TerritoryInfo } from './countries';
import { COUNTRY_STATS_BY_ISO2 } from './countryStats';
import type { GlobeFeature } from '../globe/geoData';

export interface ExploreEntity {
  /** GlobeFeature key ('076', 'XKX', 'terr_254', etc.) */
  featureKey: string;
  iso2?: string;
  name: string;
  capital?: string;
  continent: string;
  subregion: string;
  /** Non-empty when this is a territory/region rather than a sovereign country */
  territoryLabel?: string;
  /** Parent sovereign country ID (e.g. '250' France for French Guiana) */
  parentCountryId?: string;
  /** Approximate area computed from our 3D globe geometry (always available instantly) */
  localAreaKm2?: number;
  wikiTitle: string;
  isTerritory: boolean;
}

export interface EnrichedCountryInfo {
  wikiUrl: string;
  wikiDescription?: string;
  wikiExtract?: string;
  population?: number;
  areaKm2?: number;
  languages?: string[];
  currencies?: string[];
  demonym?: string;
  landlocked?: boolean;
}

/** Explicit Wikipedia page slugs for countries whose short names hit disambiguation pages */
const WIKI_TITLE_OVERRIDES: Record<string, string> = {
  '268': 'Georgia_(country)',
  '372': 'Republic_of_Ireland',
  '275': 'State_of_Palestine',
  '583': 'Federated_States_of_Micronesia',
  '792': 'Turkey',
  '132': 'Cape_Verde',
  '384': 'Ivory_Coast',
  '270': 'The_Gambia',
  '044': 'The_Bahamas',
  '178': 'Republic_of_the_Congo',
  '180': 'Democratic_Republic_of_the_Congo',
  '408': 'North_Korea',
  '410': 'South_Korea',
  '156': 'China',
  '158': 'Taiwan',
  '626': 'East_Timor',
  '096': 'Brunei',
  '336': 'Vatican_City',
  '678': 'São_Tomé_and_Príncipe',
  '203': 'Czech_Republic',
  '528': 'Netherlands',
  '608': 'Philippines',
};

export function countryToExploreEntity(c: CountryMeta, localAreaKm2?: number): ExploreEntity {
  const wikiTitle = WIKI_TITLE_OVERRIDES[c.id] ?? c.name.replace(/\s+/g, '_');
  return {
    featureKey: c.id,
    iso2: c.iso2,
    name: c.name,
    capital: c.capital,
    continent: c.continent,
    subregion: c.subregion,
    localAreaKm2,
    wikiTitle,
    isTerritory: false,
  };
}

export function territoryToExploreEntity(
  t: TerritoryInfo,
  featureKey: string,
  localAreaKm2?: number,
): ExploreEntity {
  return {
    featureKey,
    iso2: t.iso2,
    name: t.name,
    capital: t.capital,
    continent: t.continent,
    subregion: t.subregion,
    territoryLabel: t.parentLabel ?? 'Territory',
    parentCountryId: t.parentCountryId,
    localAreaKm2,
    wikiTitle: t.wikiTitle ?? t.name.replace(/\s+/g, '_'),
    isTerritory: true,
  };
}

export function featureToExploreEntity(gf: GlobeFeature): ExploreEntity | null {
  if (gf.countryId && COUNTRY_BY_ID[gf.countryId]) {
    return countryToExploreEntity(COUNTRY_BY_ID[gf.countryId], gf.areaKm2);
  }
  if (gf.territoryInfo) {
    return territoryToExploreEntity(gf.territoryInfo, gf.key, gf.areaKm2);
  }
  return null;
}

export function getAllSearchableTerritories(): TerritoryInfo[] {
  return Object.values(TERRITORY_INFO_BY_ID);
}

export function getWikipediaUrl(wikiTitle: string): string {
  // Preserve already-encoded slugs like Cura%C3%A7ao while encoding raw unicode/spaces cleanly
  const slug = wikiTitle.includes('%') ? wikiTitle : encodeURIComponent(wikiTitle);
  return `https://en.wikipedia.org/wiki/${slug}`;
}

export function formatPopulation(pop: number): string {
  if (pop >= 1_000_000_000) return `${(pop / 1_000_000_000).toFixed(2)}B`;
  if (pop >= 100_000_000) return `${(pop / 1_000_000).toFixed(1)}M`;
  if (pop >= 1_000_000) return `${(pop / 1_000_000).toFixed(2)}M`;
  if (pop >= 10_000) return `${Math.round(pop / 1_000).toLocaleString()}K`;
  return pop.toLocaleString();
}

export function formatAreaKm2(area: number): string {
  if (area < 10) return `${area.toFixed(1)} km²`;
  return `${Math.round(area).toLocaleString()} km²`;
}

const infoCache = new Map<string, EnrichedCountryInfo>();

interface WikiSummaryResponse {
  extract?: string;
  description?: string;
  content_urls?: { desktop?: { page?: string } };
}

export function getBaseEnrichedCountryInfo(entity: ExploreEntity): EnrichedCountryInfo {
  const staticStats = entity.iso2 ? COUNTRY_STATS_BY_ISO2[entity.iso2.toUpperCase()] : undefined;
  return {
    wikiUrl: getWikipediaUrl(entity.wikiTitle),
    population: staticStats?.population,
    areaKm2: staticStats?.areaKm2 ?? entity.localAreaKm2,
    languages: staticStats?.languages,
    currencies: staticStats?.currencies,
    demonym: staticStats?.demonym,
    landlocked: staticStats?.landlocked,
  };
}

export async function fetchEnrichedCountryInfo(
  entity: ExploreEntity,
  signal?: AbortSignal,
): Promise<EnrichedCountryInfo> {
  const cached = infoCache.get(entity.featureKey);
  if (cached) return cached;

  const base = getBaseEnrichedCountryInfo(entity);
  const wikiSlug = entity.wikiTitle.includes('%')
    ? entity.wikiTitle
    : encodeURIComponent(entity.wikiTitle);

  let wiki: WikiSummaryResponse | null = null;
  try {
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${wikiSlug}`,
      {
        signal,
        headers: { Accept: 'application/json' },
      },
    );
    if (res.ok) {
      wiki = (await res.json()) as WikiSummaryResponse;
    }
  } catch {
    wiki = null;
  }

  const enriched: EnrichedCountryInfo = {
    ...base,
    wikiUrl: wiki?.content_urls?.desktop?.page ?? base.wikiUrl,
    wikiDescription: wiki?.description,
    wikiExtract: wiki?.extract,
  };

  // Only cache when we got a live Wikipedia response (so offline retries work when back online)
  if (wiki) {
    infoCache.set(entity.featureKey, enriched);
  }

  return enriched;
}
