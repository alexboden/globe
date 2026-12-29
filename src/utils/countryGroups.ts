import { CONTINENTS, COUNTRIES, type Continent, type CountryMeta } from '../data/countries';

/**
 * Pre-grouped countries by continent, computed once at module load.
 * Avoids repeated `COUNTRIES.filter(...)` scans on every render in TopBar and LearnHub.
 */
export const COUNTRIES_BY_CONTINENT: Record<Continent, CountryMeta[]> = (() => {
  const map = {} as Record<Continent, CountryMeta[]>;
  for (const cont of CONTINENTS) {
    map[cont] = [];
  }
  for (const country of COUNTRIES) {
    map[country.continent].push(country);
  }
  return map;
})();
