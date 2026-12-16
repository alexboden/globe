import { COUNTRY_BY_ID, TERRITORY_INFO_BY_ID, type CountryMeta, type TerritoryInfo } from './countries';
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

interface RestCountryResponse {
  population?: number;
  area?: number;
  languages?: Record<string, string>;
  currencies?: Record<string, { name?: string; symbol?: string }>;
  demonyms?: { eng?: { m?: string; f?: string } };
  landlocked?: boolean;
}

export async function fetchEnrichedCountryInfo(
  entity: ExploreEntity,
  signal?: AbortSignal,
): Promise<EnrichedCountryInfo> {
  const cached = infoCache.get(entity.featureKey);
  if (cached) return cached;

  const fallbackWikiUrl = getWikipediaUrl(entity.wikiTitle);
  const wikiSlug = entity.wikiTitle.includes('%')
    ? entity.wikiTitle
    : encodeURIComponent(entity.wikiTitle);

  const wikiPromise = fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${wikiSlug}`,
    {
      signal,
      headers: { Accept: 'application/json' },
    },
  ).then(async (res) => {
    if (!res.ok) return null;
    return (await res.json()) as WikiSummaryResponse;
  });

  const restPromise = entity.iso2
    ? fetch(
        `https://restcountries.com/v3.1/alpha/${encodeURIComponent(entity.iso2)}?fields=population,area,languages,currencies,demonyms,landlocked`,
        { signal },
      ).then(async (res) => {
        if (!res.ok) return null;
        const json = await res.json();
        return (Array.isArray(json) ? json[0] : json) as RestCountryResponse;
      })
    : Promise.resolve(null);

  const [wikiRes, restRes] = await Promise.allSettled([wikiPromise, restPromise]);

  const wiki = wikiRes.status === 'fulfilled' ? wikiRes.value : null;
  const rest = restRes.status === 'fulfilled' ? restRes.value : null;

  const languages = rest?.languages ? Object.values(rest.languages).slice(0, 3) : undefined;
  const currencies = rest?.currencies
    ? Object.values(rest.currencies)
        .map((cur) => (cur.symbol ? `${cur.name} (${cur.symbol})` : cur.name ?? ''))
        .filter(Boolean)
        .slice(0, 2)
    : undefined;

  const enriched: EnrichedCountryInfo = {
    wikiUrl: wiki?.content_urls?.desktop?.page ?? fallbackWikiUrl,
    wikiDescription: wiki?.description,
    wikiExtract: wiki?.extract,
    population: typeof rest?.population === 'number' && rest.population > 0 ? rest.population : undefined,
    areaKm2: typeof rest?.area === 'number' && rest.area > 0 ? rest.area : entity.localAreaKm2,
    languages: languages && languages.length > 0 ? languages : undefined,
    currencies: currencies && currencies.length > 0 ? currencies : undefined,
    demonym: rest?.demonyms?.eng?.m,
    landlocked: typeof rest?.landlocked === 'boolean' ? rest.landlocked : undefined,
  };

  // Only cache if we got at least one live response (so offline retries work when back online)
  if (wiki || rest) {
    infoCache.set(entity.featureKey, enriched);
  }

  return enriched;
}
