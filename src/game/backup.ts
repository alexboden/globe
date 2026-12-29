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
  migrateSrsStore,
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

function hasSrsCardsObject(val: unknown): boolean {
  return Boolean(
    val &&
      typeof val === 'object' &&
      'cards' in val &&
      typeof (val as { cards?: unknown }).cards === 'object' &&
      (val as { cards?: unknown }).cards !== null,
  );
}

export function parseAndValidateBackupJson(rawText: string): BackupImportResult {
  try {
    const parsed = JSON.parse(rawText) as Partial<GlobeBackupPayload>;
    if (!parsed || typeof parsed !== 'object' || parsed.app !== 'globe-geo-study') {
      return { ok: false, error: 'Not a valid Globe backup file.' };
    }

    const srsCountries = hasSrsCardsObject(parsed.srs?.countries)
      ? migrateSrsStore(parsed.srs!.countries)
      : loadSrsStore('countries');
    const srsCapitals = hasSrsCardsObject(parsed.srs?.capitals)
      ? migrateSrsStore(parsed.srs!.capitals)
      : loadSrsStore('capitals');
    const srsFlags = hasSrsCardsObject(parsed.srs?.flags)
      ? migrateSrsStore(parsed.srs!.flags)
      : loadSrsStore('flags');

    const rawLists = Array.isArray(parsed.customLists) ? parsed.customLists : [];
    const customLists: CustomList[] = rawLists
      .filter(
        (l): l is CustomList =>
          Boolean(l && typeof l.id === 'string' && typeof l.name === 'string' && Array.isArray(l.countryIds)),
      )
      .map((l) => ({
        ...l,
        countryIds: [...new Set(l.countryIds.filter((id) => Boolean(COUNTRY_BY_ID[id])))],
      }))
      .filter((l) => l.countryIds.length > 0);

    const studyActivity: StudyActivityStore =
      parsed.studyActivity &&
      typeof parsed.studyActivity === 'object' &&
      parsed.studyActivity.days &&
      typeof parsed.studyActivity.days === 'object'
        ? {
            version: 1,
            days: parsed.studyActivity.days,
            bestStreak: Number(parsed.studyActivity.bestStreak) || 0,
            updatedAt: Number(parsed.studyActivity.updatedAt) || Date.now(),
          }
        : loadStudyActivity();

    const records: PersonalRecordsStore =
      parsed.records && typeof parsed.records === 'object'
        ? {
            version: 1,
            quiz: parsed.records.quiz ?? {},
            blitz: parsed.records.blitz ?? {},
            lifetime: {
              totalRoundsCompleted: Number(parsed.records.lifetime?.totalRoundsCompleted) || 0,
              totalCountriesSolved: Number(parsed.records.lifetime?.totalCountriesSolved) || 0,
              bestAllTimeStreak: Number(parsed.records.lifetime?.bestAllTimeStreak) || 0,
              perfectRounds: Number(parsed.records.lifetime?.perfectRounds) || 0,
            },
          }
        : loadPersonalRecords();

    const daily: DailyStore =
      parsed.daily && typeof parsed.daily === 'object' && parsed.daily.completions
        ? { version: 1, completions: parsed.daily.completions }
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
    if (!parsed || typeof parsed.n !== 'string' || !Array.isArray(parsed.c)) return null;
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
