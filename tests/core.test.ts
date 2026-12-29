import assert from 'node:assert/strict';
import test from 'node:test';
import { CAPITAL_COORDS_BY_ID, getCapitalCoord } from '../src/data/capitalCoords';
import {
  COUNTRIES,
  COUNTRY_BY_ID,
  isCapitalMatch,
  isCountryMatch,
  isPrefixOfAnotherUnfoundCountry,
  matchCountryExact,
  matchCountryFuzzy,
} from '../src/data/countries';
import {
  decodeSharedListParam,
  encodeListToShareParam,
  parseAndValidateBackupJson,
} from '../src/game/backup';
import {
  areCountriesAdjacent,
  findShortestBorderPath,
  generateBorderChainChallenge,
  getLandNeighbors,
} from '../src/game/borders';
import { computeCameraForCountries, createCustomList } from '../src/game/customLists';
import {
  buildDailyShareText,
  generateDailyChallenge,
  type DailyCompletionRecord,
} from '../src/game/daily';
import { DEFAULT_PREFERENCES, sanitizePreferences } from '../src/game/preferences';
import {
  applySrsReview,
  createEmptySrsStore,
  createEmptyStudyActivity,
  deferRequeuedCard,
  getMasteryTier,
  getSrsReviewForecast,
  getStudyStreakSummary,
  getTroubleSpotCountries,
  markCountryAsKnown,
  recordStudyReview,
} from '../src/game/srs';
import { getWorldGeoDataset, pickGlobeFeature } from '../src/globe/geoData';

test('dataset integrity: all 197 sovereign countries have unique IDs and capital coordinates', () => {
  assert.equal(COUNTRIES.length, 197);
  const seenIds = new Set<string>();
  for (const c of COUNTRIES) {
    assert.ok(!seenIds.has(c.id), `Duplicate country ID: ${c.id}`);
    seenIds.add(c.id);
    assert.equal(c.iso2.length, 2, `Invalid ISO2 for ${c.name}`);
    const coord = getCapitalCoord(c.id);
    assert.ok(coord !== null, `Missing capital coordinate for ${c.name} (${c.id})`);
    assert.ok(coord[0] >= -180 && coord[0] <= 180, `Invalid lon for ${c.name}`);
    assert.ok(coord[1] >= -90 && coord[1] <= 90, `Invalid lat for ${c.name}`);
  }
  assert.ok(Object.keys(CAPITAL_COORDS_BY_ID).length >= 197);
});

test('country & capital matching: accents, aliases, and gentle typo tolerance', () => {
  const ivoryCoast = COUNTRY_BY_ID['384'];
  assert.ok(isCountryMatch("Cote d'Ivoire", ivoryCoast));
  assert.ok(isCountryMatch('Ivory Coast', ivoryCoast));

  const bolivia = COUNTRY_BY_ID['068'];
  assert.ok(isCapitalMatch('La Paz', bolivia));
  assert.ok(isCapitalMatch('Sucre', bolivia));

  const kazakhstan = COUNTRY_BY_ID['398'];
  assert.ok(isCountryMatch('Kazakstan', kazakhstan)); // 1 typo allowed
  assert.equal(matchCountryFuzzy('Kazakstan', COUNTRIES)?.id, '398');
});

test('blitz prefix deferral prevents clearing input mid-word (Niger->Nigeria, Guinea->Guinea-Bissau)', () => {
  const niger = matchCountryExact('Niger', COUNTRIES);
  assert.equal(niger?.id, '562');
  assert.equal(isPrefixOfAnotherUnfoundCountry('Niger', niger!.id, COUNTRIES), true);

  // Once Nigeria (566) is already found, Niger should no longer defer
  assert.equal(
    isPrefixOfAnotherUnfoundCountry('Niger', niger!.id, COUNTRIES, new Set(['566'])),
    false,
  );

  const guinea = matchCountryExact('Guinea', COUNTRIES);
  assert.equal(guinea?.id, '324');
  assert.equal(isPrefixOfAnotherUnfoundCountry('Guinea', guinea!.id, COUNTRIES), true);

  const dominica = matchCountryExact('Dominica', COUNTRIES);
  assert.equal(dominica?.id, '212');
  assert.equal(isPrefixOfAnotherUnfoundCountry('Dominica', dominica!.id, COUNTRIES), true);

  // Japan is not a prefix of any other country
  const japan = matchCountryExact('Japan', COUNTRIES);
  assert.equal(japan?.id, '392');
  assert.equal(isPrefixOfAnotherUnfoundCountry('Japan', japan!.id, COUNTRIES), false);
});

test('SRS progression, deferral, trouble spots, review forecast, and study streak', () => {
  const now = Date.UTC(2026, 5, 10, 12, 0, 0);
  let store = createEmptySrsStore();

  // Box 0 -> 1 -> 2 -> 3 -> 4 (mastered)
  for (let i = 0; i < 4; i++) {
    const res = applySrsReview(store, '250', 'easy', now - (3 - i) * 1000, 'countries');
    store = res.store;
  }
  assert.equal(getMasteryTier(store.cards['250']), 'mastered');

  // Lapse drops back to box 0 and increments lapses
  const lapsed = applySrsReview(store, '276', 'again', now, 'countries');
  store = lapsed.store;
  assert.equal(store.cards['276'].box, 0);
  assert.equal(store.cards['276'].lapses, 1);

  // Deferring a requeued card pushes next review out at least 1 hour
  const deferred = deferRequeuedCard(store, '276', now, 'countries');
  assert.ok(deferred && deferred.card.nextReviewAt >= now + 3600_000);
  store = deferred!.store;

  // Trouble spots puts lapsed country first
  const trouble = getTroubleSpotCountries(COUNTRIES, store, 5);
  assert.equal(trouble[0]?.id, '276');

  // Mark as known jumps straight to Familiar (box >= 3)
  const known = markCountryAsKnown(store, '392', now, 'countries');
  store = known.store;
  assert.equal(getMasteryTier(store.cards['392']), 'familiar');

  // Forecast counts upcoming cards accurately
  const forecast = getSrsReviewForecast(COUNTRIES, store, now);
  assert.equal(forecast.dueNow, 0);
  assert.equal(forecast.dueNext24h, 1); // Germany deferred 1h
  assert.equal(forecast.dueNext7d, 2); // France (7d) + Japan (3d)

  // Daily study streak across 3 consecutive days
  const dayMs = 24 * 60 * 60 * 1000;
  let act = createEmptyStudyActivity();
  act = recordStudyReview(act, 3, now - 2 * dayMs);
  act = recordStudyReview(act, 5, now - 1 * dayMs);
  act = recordStudyReview(act, 4, now);
  const streak = getStudyStreakSummary(act, now);
  assert.equal(streak.currentStreak, 3);
  assert.equal(streak.bestStreak, 3);
  assert.equal(streak.todayCount, 4);
  assert.equal(streak.activeDaysTotal, 3);
});

test('enclave & microstate picking and French Guiana territory split', () => {
  const dataset = getWorldGeoDataset();
  assert.ok(dataset.featureByKey.has('terr_254'), 'French Guiana should be split into terr_254');

  // Lesotho inside South Africa
  const lesotho = pickGlobeFeature(dataset, 28.23, -29.6, 0.8);
  assert.equal(lesotho?.countryId, '426');

  // Vatican City inside Italy
  const vatican = pickGlobeFeature(dataset, 12.4534, 41.9029, 0.6);
  assert.equal(vatican?.countryId, '336');

  // Synthetic island Tuvalu
  const tuvalu = pickGlobeFeature(dataset, 179.19, -8.52, 0.8);
  assert.equal(tuvalu?.countryId, '798');
});

test('antimeridian camera framing stays finite and centered in Pacific', () => {
  const dataset = getWorldGeoDataset();
  const pacificCountries = ['242', '882', '554']
    .map((id) => COUNTRY_BY_ID[id])
    .filter(Boolean);
  const cam = computeCameraForCountries(pacificCountries, dataset);
  assert.ok(Number.isFinite(cam.lon) && Number.isFinite(cam.lat) && Number.isFinite(cam.distance));
  // Mean longitude across Fiji (+178), Samoa (-172), NZ (+174) should be near ±180, NOT near 0°
  assert.ok(Math.abs(cam.lon) > 150, `Expected Pacific lon near ±180, got ${cam.lon}`);
});

test('border adjacency graph and shortest border chain BFS', () => {
  // Curated enclave/microstate borders
  assert.equal(areCountriesAdjacent('336', '380'), true); // Vatican <-> Italy
  assert.equal(areCountriesAdjacent('426', '710'), true); // Lesotho <-> South Africa
  assert.equal(areCountriesAdjacent('096', '458'), true); // Brunei <-> Malaysia
  // Removed overseas territory artifact
  assert.equal(areCountriesAdjacent('250', '076'), false); // France != Brazil

  // Shortest land path Portugal (620) -> Germany (276): PT -> ES -> FR -> DE (3 hops)
  const path = findShortestBorderPath('620', '276');
  assert.ok(path !== null);
  assert.deepEqual(path, ['620', '724', '250', '276']);

  // Island nation Japan (392) has 0 land neighbors and no path to France
  assert.equal(getLandNeighbors('392').length, 0);
  assert.equal(findShortestBorderPath('392', '250'), null);

  // Border chain generator produces a valid connected route
  const europe = COUNTRIES.filter((c) => c.continent === 'Europe');
  const challenge = generateBorderChainChallenge(europe, 3, 5);
  assert.ok(challenge !== null);
  assert.ok(challenge.parHops >= 3 && challenge.parHops <= 5);
  for (let i = 0; i < challenge.optimalPath.length - 1; i++) {
    assert.equal(
      areCountriesAdjacent(challenge.optimalPath[i], challenge.optimalPath[i + 1]),
      true,
    );
  }
});

test('daily challenge is deterministic per date and builds valid share grid', () => {
  const qA = generateDailyChallenge('2026-12-29');
  const qB = generateDailyChallenge('2026-12-29');
  const qOther = generateDailyChallenge('2026-12-30');

  assert.equal(qA.length, 10);
  assert.deepEqual(
    qA.map((q) => `${q.kind}:${q.country.id}`),
    qB.map((q) => `${q.kind}:${q.country.id}`),
  );
  assert.notDeepEqual(
    qA.map((q) => q.country.id),
    qOther.map((q) => q.country.id),
  );

  const rec: DailyCompletionRecord = {
    dateKey: '2026-12-29',
    score: 850,
    correctCount: 8,
    totalCount: 10,
    elapsedSeconds: 95,
    completedAt: Date.now(),
    entries: [
      { countryId: '250', kind: 'pinpoint', correct: true, attempts: 1, usedHint: false },
      { countryId: '276', kind: 'identify', correct: true, attempts: 2, usedHint: false },
      { countryId: '392', kind: 'capitals', correct: true, attempts: 3, usedHint: false },
      { countryId: '076', kind: 'flags', correct: false, attempts: 3, usedHint: true },
    ],
  };
  const share = buildDailyShareText(rec);
  assert.ok(share.includes('2026-12-29'));
  assert.ok(share.includes('🟩🟨🟧🟥'));
});

test('preferences sanitization, backup validation, and shareable practice list URL roundtrip', () => {
  const sanitized = sanitizePreferences({
    theme: 'midnight',
    colorblindMode: true,
    roundLength: 999, // invalid -> falls back to default
  });
  assert.equal(sanitized.theme, 'midnight');
  assert.equal(sanitized.colorblindMode, true);
  assert.equal(sanitized.roundLength, DEFAULT_PREFERENCES.roundLength);

  // Shareable practice list encode/decode roundtrip (including unicode)
  const list = createCustomList('Balkans & Türkiye 🗺️', ['191', '705', '792', 'INVALID_ID']);
  const param = encodeListToShareParam(list);
  const decoded = decodeSharedListParam(param);
  assert.ok(decoded !== null);
  assert.equal(decoded.name, 'Balkans & Türkiye 🗺️');
  assert.deepEqual(decoded.countryIds, ['191', '705', '792']);

  // Reject invalid backup payloads
  assert.equal(parseAndValidateBackupJson('not json').ok, false);
  assert.equal(parseAndValidateBackupJson('{"app":"other"}').ok, false);

  // Accept valid backup payload
  const validPayload = JSON.stringify({
    app: 'globe-geo-study',
    version: 2,
    exportedAt: '2026-12-29T00:00:00.000Z',
    srs: {
      countries: createEmptySrsStore(),
      capitals: createEmptySrsStore(),
      flags: createEmptySrsStore(),
    },
    studyActivity: createEmptyStudyActivity(),
    customLists: [list],
    preferences: { theme: 'midnight', colorblindMode: true },
  });
  const parsed = parseAndValidateBackupJson(validPayload);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.payload?.customLists.length, 1);
  assert.equal(parsed.payload?.preferences.colorblindMode, true);
});
