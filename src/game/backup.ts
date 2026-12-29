import { COUNTRY_BY_ID } from '../data/countries';
import {
  createCustomList,
  loadCustomLists,
  saveCustomLists,
  type CustomList,
} from './customLists';
import {
  loadDailyStore,
  saveDailyStore,
  type DailyStore,
} from './daily';
import {
  loadPreferences,
  sanitizePreferences,
  savePreferences,
  type UserPreferences,
} from './preferences';
import {
  loadPersonalRecords,
  savePersonalRecords,
  type PersonalRecordsStore,
} from './records';
import {
  loadSrsStore,
  loadStudyActivity,
  saveSrsStore,
  saveStudyActivity,
  type LearnTrack,
  type SrsStore,
  type StudyActivityStore,
} from './srs';

export interface GlobeBackupPayload {
  app: 'globe-geo-study';
  version: 2;
  exportedAt: string;
  srs: Record<LearnTrack, SrsStore>;
  studyActivity: StudyActivityStore;
  customLists: CustomList[];
  records: PersonalRecordsStore;
  daily: DailyStore;
  preferences: UserPreferences;
}

export function createBackupPayload(): GlobeBackupPayload {
  return {
    app: 'globe-geo-study',
    version: 2,
    exportedAt: new Date().toISOString(),
    srs: {
      countries: loadSrsStore('countries'),
      capitals: loadSrsStore('capitals'),
      flags: loadSrsStore('flags'),
    },
    studyActivity: loadStudyActivity(),
    customLists: loadCustomLists(),
    records: loadPersonalRecords(),
    daily: loadDailyStore(),
    preferences: loadPreferences(),
  };
}

export function exportBackupJson(): string {
  return JSON.stringify(createBackupPayload(), null, 2);
}

export interface BackupImportResult {
  ok: boolean;
  error?: string;
  payload?: GlobeBackupPayload;
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return Boolean(val && typeof val === 'object' && !Array.isArray(val));
}

function isValidSrsStore(val: unknown): val is SrsStore {
  return isPlainObject(val) && isPlainObject(val.cards);
}

function normalizeSrsStore(val: SrsStore): SrsStore {
  const totalReviews = Number(val.totalReviews);
  const updatedAt = Number(val.updatedAt);
  return {
    version: 1,
    cards: val.cards,
    totalReviews: Number.isFinite(totalReviews) ? Math.max(0, totalReviews) : 0,
    updatedAt: Number.isFinite(updatedAt) ? updatedAt : Date.now(),
  };
}

export function parseAndValidateBackupJson(rawText: string): BackupImportResult {
  try {
    const parsed = JSON.parse(rawText) as Partial<GlobeBackupPayload>;
    if (!isPlainObject(parsed) || parsed.app !== 'globe-geo-study') {
      return { ok: false, error: 'Not a valid Globe backup file.' };
    }

    const rawSrs = isPlainObject(parsed.srs) ? parsed.srs : undefined;
    const srsCountries = isValidSrsStore(rawSrs?.countries)
      ? normalizeSrsStore(rawSrs.countries)
      : loadSrsStore('countries');
    const srsCapitals = isValidSrsStore(rawSrs?.capitals)
      ? normalizeSrsStore(rawSrs.capitals)
      : loadSrsStore('capitals');
    const srsFlags = isValidSrsStore(rawSrs?.flags)
      ? normalizeSrsStore(rawSrs.flags)
      : loadSrsStore('flags');

    const rawLists = Array.isArray(parsed.customLists) ? parsed.customLists : [];
    const customLists: CustomList[] = rawLists
      .filter(
        (l): l is CustomList =>
          isPlainObject(l) &&
          typeof l.id === 'string' &&
          typeof l.name === 'string' &&
          l.name.trim().length > 0 &&
          Array.isArray(l.countryIds),
      )
      .map((l) => ({
        ...l,
        name: l.name.trim(),
        countryIds: [...new Set(l.countryIds.filter((id) => Boolean(COUNTRY_BY_ID[id])))],
      }))
      .filter((l) => l.countryIds.length > 0);

    const studyActivity: StudyActivityStore =
      isPlainObject(parsed.studyActivity) && isPlainObject(parsed.studyActivity.days)
        ? {
            version: 1,
            days: parsed.studyActivity.days as Record<string, number>,
            bestStreak: Number(parsed.studyActivity.bestStreak) || 0,
            updatedAt: Number(parsed.studyActivity.updatedAt) || Date.now(),
          }
        : loadStudyActivity();

    const rawRecords = isPlainObject(parsed.records) ? parsed.records : undefined;
    const rawLifetime = rawRecords && isPlainObject(rawRecords.lifetime) ? rawRecords.lifetime : undefined;
    const records: PersonalRecordsStore = rawRecords
      ? {
          version: 1,
          quiz: isPlainObject(rawRecords.quiz) ? (rawRecords.quiz as PersonalRecordsStore['quiz']) : {},
          blitz: isPlainObject(rawRecords.blitz) ? (rawRecords.blitz as PersonalRecordsStore['blitz']) : {},
          lifetime: {
            totalRoundsCompleted: Number(rawLifetime?.totalRoundsCompleted) || 0,
            totalCountriesSolved: Number(rawLifetime?.totalCountriesSolved) || 0,
            bestAllTimeStreak: Number(rawLifetime?.bestAllTimeStreak) || 0,
            perfectRounds: Number(rawLifetime?.perfectRounds) || 0,
          },
        }
      : loadPersonalRecords();

    const daily: DailyStore =
      isPlainObject(parsed.daily) && isPlainObject(parsed.daily.completions)
        ? { version: 1, completions: parsed.daily.completions as DailyStore['completions'] }
        : loadDailyStore();

    const preferences = sanitizePreferences(parsed.preferences);

    return {
      ok: true,
      payload: {
        app: 'globe-geo-study',
        version: 2,
        exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : new Date().toISOString(),
        srs: {
          countries: srsCountries,
          capitals: srsCapitals,
          flags: srsFlags,
        },
        studyActivity,
        customLists,
        records,
        daily,
        preferences,
      },
    };
  } catch {
    return { ok: false, error: 'Could not parse JSON. Check the file contents and try again.' };
  }
}

export function applyBackupPayload(payload: GlobeBackupPayload): void {
  saveSrsStore(payload.srs.countries, 'countries');
  saveSrsStore(payload.srs.capitals, 'capitals');
  saveSrsStore(payload.srs.flags, 'flags');
  saveStudyActivity(payload.studyActivity);
  saveCustomLists(payload.customLists);
  savePersonalRecords(payload.records);
  saveDailyStore(payload.daily);
  savePreferences(payload.preferences);
}

// ==================== SHAREABLE PRACTICE LIST URLS ====================
function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const bin = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function encodeListToShareParam(list: Pick<CustomList, 'name' | 'countryIds'>): string {
  const compact = JSON.stringify({
    n: list.name.slice(0, 64),
    c: list.countryIds.filter((id) => Boolean(COUNTRY_BY_ID[id])),
  });
  return toBase64Url(compact);
}

export function decodeSharedListParam(param: string): CustomList | null {
  try {
    const json = fromBase64Url(param.trim());
    const parsed = JSON.parse(json) as { n?: unknown; c?: unknown };
    if (
      !isPlainObject(parsed) ||
      typeof parsed.n !== 'string' ||
      !parsed.n.trim() ||
      !Array.isArray(parsed.c)
    ) {
      return null;
    }
    const validIds = [...new Set(parsed.c.filter((id): id is string => typeof id === 'string' && Boolean(COUNTRY_BY_ID[id])))];
    if (validIds.length === 0) return null;
    return createCustomList(parsed.n, validIds);
  } catch {
    return null;
  }
}

export function buildShareableListUrl(list: CustomList, baseUrl?: string): string {
  const origin =
    baseUrl ??
    (typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : 'https://globe.app/');
  const param = encodeListToShareParam(list);
  const sep = origin.includes('?') ? '&' : '?';
  return `${origin}${sep}list=${param}`;
}
