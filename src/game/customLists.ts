import {
  COUNTRIES,
  COUNTRY_BY_ID,
  matchCountryFuzzy,
  type CountryMeta,
} from '../data/countries';
import type { WorldGeoDataset } from '../globe/geoData';
import type { RegionCameraPreset } from './types';

export interface CustomList {
  id: string;
  name: string;
  countryIds: string[];
  createdAt: number;
  updatedAt: number;
}

const STORAGE_KEY = 'meridian_custom_lists_v1';

export function loadCustomLists(): CustomList[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is CustomList =>
          Boolean(
            item &&
              typeof item === 'object' &&
              !Array.isArray(item) &&
              typeof item.id === 'string' &&
              typeof item.name === 'string' &&
              item.name.trim().length > 0 &&
              Array.isArray(item.countryIds),
          ),
      )
      .map((item) => ({
        ...item,
        name: item.name.trim(),
        countryIds: [...new Set(item.countryIds.filter((id) => Boolean(COUNTRY_BY_ID[id])))],
      }))
      .filter((item) => item.countryIds.length > 0);
  } catch {
    return [];
  }
}

export function saveCustomLists(lists: CustomList[]): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function createCustomList(name: string, countryIds: string[]): CustomList {
  const uniqueIds = [...new Set(countryIds.filter((id) => Boolean(COUNTRY_BY_ID[id])))];
  const now = Date.now();
  return {
    id: `list_${now.toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim() || 'Untitled List',
    countryIds: uniqueIds,
    createdAt: now,
    updatedAt: now,
  };
}

/** Parse comma- or newline-separated country names into verified sovereign country IDs */
export function parseCountryNamesToIds(rawText: string): {
  matchedIds: string[];
  unmatched: string[];
} {
  const tokens = rawText
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const matchedSet = new Set<string>();
  const unmatched: string[] = [];

  for (const token of tokens) {
    const match = matchCountryFuzzy(token, COUNTRIES);
    if (match) {
      matchedSet.add(match.id);
    } else {
      unmatched.push(token);
    }
  }

  return { matchedIds: [...matchedSet], unmatched };
}

/** Compute a smart globe camera preset framing any custom list of countries */
export function computeCameraForCountries(
  countries: CountryMeta[],
  dataset: WorldGeoDataset,
): RegionCameraPreset {
  if (countries.length === 0) {
    return { lon: 15, lat: 20, distance: 2.85 };
  }
  if (countries.length === 1) {
    const gf = dataset.featureByCountryId.get(countries[0].id);
    if (gf) {
      return {
        lon: gf.focusCenter[0],
        lat: gf.focusCenter[1],
        distance: Math.min(2.7, gf.recommendedZoom * 1.15),
      };
    }
  }

  // Average 3D unit vectors so lists crossing ±180° average cleanly!
  let sx = 0;
  let sy = 0;
  let sz = 0;
  const pts: [number, number, number][] = [];

  for (const c of countries) {
    const gf = dataset.featureByCountryId.get(c.id);
    if (!gf) continue;
    const [lon, lat] = gf.focusCenter;
    const phi = ((90 - lat) * Math.PI) / 180;
    const theta = (lon * Math.PI) / 180;
    const x = Math.sin(phi) * Math.sin(theta);
    const y = Math.cos(phi);
    const z = Math.sin(phi) * Math.cos(theta);
    sx += x;
    sy += y;
    sz += z;
    pts.push([x, y, z]);
  }

  const len = Math.hypot(sx, sy, sz);
  if (len < 0.15 || pts.length === 0) {
    // Countries are spread all around the globe
    return { lon: 15, lat: 20, distance: 2.85 };
  }

  const nx = sx / len;
  const ny = Math.max(-1, Math.min(1, sy / len));
  const nz = sz / len;
  const centerLat = (Math.asin(ny) * 180) / Math.PI;
  const centerLon = (Math.atan2(nx, nz) * 180) / Math.PI;

  // Compute maximum angular spread from the mean vector
  let maxAngleRad = 0;
  for (const [x, y, z] of pts) {
    const dot = Math.max(-1, Math.min(1, x * nx + y * ny + z * nz));
    const angle = Math.acos(dot);
    if (angle > maxAngleRad) maxAngleRad = angle;
  }

  const spreadDeg = (maxAngleRad * 180) / Math.PI;
  let distance = 2.85;
  if (spreadDeg < 8) distance = 1.75;
  else if (spreadDeg < 18) distance = 2.05;
  else if (spreadDeg < 35) distance = 2.4;
  else if (spreadDeg < 55) distance = 2.68;

  return { lon: centerLon, lat: Math.max(-70, Math.min(70, centerLat)), distance };
}

export interface StarterPreset {
  label: string;
  countryIds: string[];
}

export function getStarterPresets(dataset: WorldGeoDataset): StarterPreset[] {
  const bySubregion = (sub: string) =>
    COUNTRIES.filter((c) => c.subregion === sub).map((c) => c.id);

  return [
    {
      label: 'Microstates & Tiny Nations',
      countryIds: dataset.microstates
        .map((m) => m.countryId)
        .filter((id): id is string => Boolean(id)),
    },
    { label: 'Caribbean', countryIds: bySubregion('Caribbean') },
    { label: 'Central Asia', countryIds: bySubregion('Central Asia') },
    { label: 'Southeast Asia', countryIds: bySubregion('Southeast Asia') },
    { label: 'Western Asia / Middle East', countryIds: bySubregion('Western Asia') },
    { label: 'Northern Europe', countryIds: bySubregion('Northern Europe') },
    { label: 'Southern Europe', countryIds: bySubregion('Southern Europe') },
    { label: 'West Africa', countryIds: bySubregion('West Africa') },
    { label: 'East Africa', countryIds: bySubregion('East Africa') },
    { label: 'Central America', countryIds: bySubregion('Central America') },
  ];
}
