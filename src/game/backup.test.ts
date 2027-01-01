import { describe, expect, it } from 'vitest';
import {
  buildShareableListUrl,
  decodeSharedListParam,
  encodeListToShareParam,
  parseAndValidateBackupJson,
} from './backup';
import { createCustomList } from './customLists';
import { applyFsrsReview, createEmptySrsStore, createEmptyStudyActivity } from './srs';

describe('parseAndValidateBackupJson hardening', () => {
  it('rejects non-JSON, arrays, primitives, and wrong app identifiers', () => {
    expect(parseAndValidateBackupJson('{bad').ok).toBe(false);
    expect(parseAndValidateBackupJson('[]').ok).toBe(false);
    expect(parseAndValidateBackupJson('null').ok).toBe(false);
    expect(parseAndValidateBackupJson('"hello"').ok).toBe(false);
    expect(parseAndValidateBackupJson('{"app":"other-app"}').ok).toBe(false);
  });

  it('rejects arrays where plain objects are expected', () => {
    const raw = JSON.stringify({
      app: 'globe-geo-study',
      version: 2,
      srs: {
        countries: { version: 1, cards: [] },
        capitals: [],
        flags: null,
      },
      studyActivity: { version: 1, days: [] },
      records: { version: 1, quiz: [], blitz: [], lifetime: [] },
      daily: { version: 1, completions: [] },
      preferences: ['midnight'],
      customLists: [],
    });

    const result = parseAndValidateBackupJson(raw);
    expect(result.ok).toBe(true);
    const payload = result.payload!;
    expect(Array.isArray(payload.srs.countries.cards)).toBe(false);
    expect(Array.isArray(payload.srs.capitals.cards)).toBe(false);
    expect(Array.isArray(payload.studyActivity.days)).toBe(false);
    expect(Array.isArray(payload.records.quiz)).toBe(false);
    expect(Array.isArray(payload.records.blitz)).toBe(false);
    expect(Array.isArray(payload.daily.completions)).toBe(false);
    expect(payload.preferences.theme).toBe('oceanic');
  });

  it('normalizes missing or NaN totalReviews to 0 so future SRS reviews never become NaN', () => {
    const raw = JSON.stringify({
      app: 'globe-geo-study',
      version: 2,
      srs: {
        countries: { version: 1, cards: {} },
        capitals: { version: 1, cards: {}, totalReviews: 'not-a-number' },
        flags: createEmptySrsStore(),
      },
      studyActivity: createEmptyStudyActivity(),
    });

    const result = parseAndValidateBackupJson(raw);
    expect(result.ok).toBe(true);
    expect(result.payload!.srs.countries.totalReviews).toBe(0);
    expect(result.payload!.srs.capitals.totalReviews).toBe(0);

    const reviewed = applyFsrsReview(result.payload!.srs.countries, '250', 'pinpoint', 4, {
      persist: false,
    });
    expect(reviewed.store.totalReviews).toBe(1);
    expect(Number.isNaN(reviewed.store.totalReviews)).toBe(false);
  });

  it('rejects whitespace-only custom list names and deduplicates/filters country IDs', () => {
    const raw = JSON.stringify({
      app: 'globe-geo-study',
      version: 2,
      customLists: [
        { id: '1', name: '   ', countryIds: ['250'], createdAt: 1, updatedAt: 1 },
        { id: '2', name: '', countryIds: ['276'], createdAt: 1, updatedAt: 1 },
        { id: '3', name: '  Nordics  ', countryIds: ['578', '578', '752', 'INVALID'], createdAt: 1, updatedAt: 1 },
        ['not', 'an', 'object'],
      ],
    });

    const result = parseAndValidateBackupJson(raw);
    expect(result.ok).toBe(true);
    expect(result.payload!.customLists).toHaveLength(1);
    expect(result.payload!.customLists[0].name).toBe('Nordics');
    expect(result.payload!.customLists[0].countryIds).toEqual(['578', '752']);
  });
});

describe('shareable list encoding/decoding', () => {
  it('roundtrips unicode names and filters invalid IDs', () => {
    const list = createCustomList('Balkans & Türkiye 🗺️', ['191', '705', '792', 'NOPE']);
    const param = encodeListToShareParam(list);
    const decoded = decodeSharedListParam(param);
    expect(decoded).not.toBeNull();
    expect(decoded!.name).toBe('Balkans & Türkiye 🗺️');
    expect(decoded!.countryIds).toEqual(['191', '705', '792']);

    const url = buildShareableListUrl(list, 'https://example.com/app');
    expect(url).toContain('https://example.com/app?list=');
  });

  it('strips /daily from window pathname when building a shareable list URL', () => {
    const list = createCustomList('Nordics', ['578', '752']);
    const prevWindow = globalThis.window;
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      value: { location: { origin: 'https://example.com', pathname: '/daily' } },
    });
    try {
      const url = buildShareableListUrl(list);
      expect(url.startsWith('https://example.com/?list=')).toBe(true);
      expect(url).not.toContain('/daily');
    } finally {
      Object.defineProperty(globalThis, 'window', { configurable: true, value: prevWindow });
    }
  });

  it('rejects whitespace-only names or empty valid country lists in shared URLs', () => {
    const whitespaceParam = encodeListToShareParam({ name: '   ', countryIds: ['250'] });
    expect(decodeSharedListParam(whitespaceParam)).toBeNull();

    const emptyCountriesParam = encodeListToShareParam({ name: 'Empty', countryIds: ['INVALID'] });
    expect(decodeSharedListParam(emptyCountriesParam)).toBeNull();
    expect(decodeSharedListParam('not-valid-base64!!!')).toBeNull();
  });
});
