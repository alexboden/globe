import type { CountryFact } from './countryFacts';

type FactsMap = Record<string, readonly CountryFact[]>;

let cachedFacts: FactsMap | null = null;
let inflightLoad: Promise<FactsMap> | null = null;
const lastFactIndexByIso2 = new Map<string, number>();

/**
 * Lazily load the 3,940-fact dataset in a separate async Vite chunk so the
 * initial bundle stays small and fast to parse on first paint.
 */
export function loadCountryFactsMap(): Promise<FactsMap> {
  if (cachedFacts) return Promise.resolve(cachedFacts);
  if (!inflightLoad) {
    inflightLoad = import('./countryFacts')
      .then((mod) => {
        cachedFacts = mod.COUNTRY_FACTS_BY_ISO2;
        inflightLoad = null;
        return cachedFacts;
      })
      .catch((err) => {
        inflightLoad = null;
        throw err;
      });
  }
  return inflightLoad;
}

export function getLoadedCountryFactsSync(iso2: string | undefined): readonly CountryFact[] {
  if (!iso2 || !cachedFacts) return [];
  return cachedFacts[iso2.toUpperCase()] ?? [];
}

function pickFromFacts(
  iso2: string | undefined,
  facts: readonly CountryFact[],
  avoidText?: string,
): CountryFact | null {
  if (facts.length === 0) return null;
  if (facts.length === 1) return facts[0];

  const key = (iso2 ?? '').toUpperCase();
  const prevIdx = lastFactIndexByIso2.get(key);

  const candidates: number[] = [];
  for (let i = 0; i < facts.length; i++) {
    if (i === prevIdx) continue;
    if (avoidText && facts[i].text === avoidText) continue;
    candidates.push(i);
  }

  const pool = candidates.length > 0 ? candidates : facts.map((_, i) => i);
  const chosenIdx = pool[Math.floor(Math.random() * pool.length)];
  lastFactIndexByIso2.set(key, chosenIdx);
  return facts[chosenIdx];
}

export function pickRandomCountryFactSync(
  iso2: string | undefined,
  avoidText?: string,
): CountryFact | null {
  return pickFromFacts(iso2, getLoadedCountryFactsSync(iso2), avoidText);
}

export async function pickRandomCountryFactAsync(
  iso2: string | undefined,
  avoidText?: string,
): Promise<CountryFact | null> {
  if (!iso2) return null;
  const map = await loadCountryFactsMap();
  return pickFromFacts(iso2, map[iso2.toUpperCase()] ?? [], avoidText);
}

export function getCountryFactCountSync(iso2: string | undefined): number {
  return getLoadedCountryFactsSync(iso2).length;
}
