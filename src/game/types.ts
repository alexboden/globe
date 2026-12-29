import { COUNTRIES, COUNTRY_BY_ID, type Continent, type CountryMeta } from '../data/countries';
import type { CustomList } from './customLists';

export type GameMode =
  | 'learn'
  | 'daily'
  | 'pinpoint'
  | 'identify'
  | 'capitals'
  | 'flags'
  | 'borders'
  | 'blitz'
  | 'explore';

export type RegionFilter = 'World' | Continent;
export type PoolSelection = RegionFilter | `list:${string}`;
export type CapitalsSubMode = 'name-capital' | 'find-globe';
export type FlagsSubMode = 'name-country' | 'find-globe';
export type BordersSubMode = 'chain' | 'neighbors';
export type BlitzDuration = 0 | 180 | 300 | 600; // 0 = Unlimited, or seconds
export type RoundLength = 10 | 20 | 'all';

export function isCustomListSelection(sel: PoolSelection): sel is `list:${string}` {
  return sel.startsWith('list:');
}

export function getCustomListId(sel: PoolSelection): string | null {
  return isCustomListSelection(sel) ? sel.slice(5) : null;
}

export interface RegionCameraPreset {
  lon: number;
  lat: number;
  distance: number;
}

export const REGION_CAMERA_PRESETS: Record<RegionFilter, RegionCameraPreset> = {
  World: { lon: 15, lat: 20, distance: 2.85 },
  Europe: { lon: 15, lat: 52, distance: 1.95 },
  Asia: { lon: 92, lat: 30, distance: 2.55 },
  Africa: { lon: 20, lat: 2, distance: 2.45 },
  'North America': { lon: -96, lat: 36, distance: 2.45 },
  'South America': { lon: -60, lat: -18, distance: 2.35 },
  Oceania: { lon: 145, lat: -20, distance: 2.45 },
};

export function getPoolForRegion(region: RegionFilter): CountryMeta[] {
  if (region === 'World') return COUNTRIES;
  return COUNTRIES.filter((c) => c.continent === region);
}

export function getPoolForSelection(
  selection: PoolSelection,
  customLists: CustomList[],
): CountryMeta[] {
  if (isCustomListSelection(selection)) {
    const id = selection.slice(5);
    const list = customLists.find((l) => l.id === id);
    if (list) {
      return list.countryIds
        .map((cid) => COUNTRY_BY_ID[cid])
        .filter((c): c is CountryMeta => Boolean(c));
    }
    return COUNTRIES;
  }
  return getPoolForRegion(selection);
}

export function getSelectionLabel(
  selection: PoolSelection,
  customLists: CustomList[],
): string {
  if (isCustomListSelection(selection)) {
    const id = selection.slice(5);
    const list = customLists.find((l) => l.id === id);
    return list ? list.name : 'Custom List';
  }
  return selection;
}

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export interface QuizQuestionResult {
  country: CountryMeta;
  correct: boolean;
  attempts: number;
  usedHint: boolean;
}

export interface FeedbackMessage {
  id: number;
  tone: 'correct' | 'wrong' | 'info';
  title: string;
  subtitle?: string;
}
