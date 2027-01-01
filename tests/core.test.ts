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
  addExtraNewCardsToday,
  applyFsrsReview,
  buryCardForToday,
  createEmptySrsStore,
  createEmptyStudyActivity,
  createNewCard,
  getCardMasteryTier,
  getDeckQueueCounts,
  getSrsReviewForecast,
  getStartOfStudyDayMs,
  getStudyDayKey,
  getStudyStreakSummary,
  getTroubleSpotCountries,
  isCardBuried,
  isCardLeech,
  makeCardId,
  markCardAsKnown,
  migrateSrsStore,
  pickNextAnkiCard,
  previewFsrsRatings,
  recordStudyReview,
  scheduleFsrsCard,
  setCardSuspended,
  suggestFsrsRating,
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

test('FSRS-5 learning steps, graduation, 1-4 monotonic previews, lapses, leeches, and anti-inflation', () => {
  const dayMs = 24 * 60 * 60 * 1000;
  // Local noon on 2026-06-10 so study-day rollover (4:00 AM) is unambiguous
  const now = new Date(2026, 5, 10, 12, 0, 0).getTime();
  let store = createEmptySrsStore();

  // Brand-new card previews: Again=1m, Hard=6m, Good=10m, Easy=16d (graduated)
  const freshCard = createNewCard('250', 'pinpoint');
  const freshPreviews = previewFsrsRatings(freshCard, now);
  assert.equal(freshPreviews[0].intervalText, '1m');
  assert.equal(freshPreviews[1].intervalText, '6m');
  assert.equal(freshPreviews[2].intervalText, '10m');
  assert.equal(freshPreviews[3].card.state, 'review');
  assert.ok(freshPreviews[3].card.scheduledDays >= 10);

  // Step 1: Good on New -> enters Learning (stepIndex 1, due in 10m), buries sibling (:identify)
  const r1 = applyFsrsReview(store, '250', 'pinpoint', 3, {
    now,
    applyFuzz: false,
    burySibling: true,
    persist: false,
  });
  store = r1.store;
  assert.equal(r1.card.state, 'learning');
  assert.equal(r1.card.stepIndex, 1);
  assert.equal(r1.intervalText, '10m');
  assert.equal(isCardBuried(store.cards[makeCardId('250', 'identify')], now), true);

  // Step 2: Good again after 10m -> graduates to Review with study-day 4:00 AM rollover
  const r2 = applyFsrsReview(store, '250', 'pinpoint', 3, {
    now: now + 10 * 60 * 1000,
    applyFuzz: false,
    persist: false,
  });
  store = r2.store;
  assert.equal(r2.card.state, 'review');
  assert.ok(r2.card.scheduledDays >= 1);
  assert.equal(
    r2.card.dueAt,
    getStartOfStudyDayMs(Math.round(r2.card.scheduledDays), now + 10 * 60 * 1000),
  );
  assert.equal(getCardMasteryTier(r2.card), 'familiar'); // Young (< 21d)

  // Anti-inflation: reviewing a graduated Review card 5 minutes later does NOT jump its interval
  const earlyScheduled = scheduleFsrsCard(r2.card, 3, now + 15 * 60 * 1000, { applyFuzz: false });
  assert.equal(earlyScheduled.card.scheduledDays, r2.card.scheduledDays);

  // On-time Review after scheduledDays grows stability toward Mature (>= 21d)
  const reviewTime1 = r2.card.dueAt + 8 * 60 * 60 * 1000;
  const revPreviews = previewFsrsRatings(r2.card, reviewTime1);
  assert.equal(revPreviews[0].card.state, 'relearning');
  assert.ok(revPreviews[1].card.scheduledDays < revPreviews[2].card.scheduledDays);
  assert.ok(revPreviews[2].card.scheduledDays < revPreviews[3].card.scheduledDays);

  const r3 = applyFsrsReview(store, '250', 'pinpoint', 4, {
    now: reviewTime1,
    applyFuzz: false,
    persist: false,
  });
  store = r3.store;
  assert.equal(getCardMasteryTier(r3.card), 'mastered'); // Mature >= 21d stability

  // Lapse on a Mature Review card preserves partial stability (not wiped to 0) and enters Relearning
  const reviewTime2 = r3.card.dueAt + 8 * 60 * 60 * 1000;
  const lapsed = applyFsrsReview(store, '250', 'pinpoint', 1, {
    now: reviewTime2,
    applyFuzz: false,
    persist: false,
  });
  store = lapsed.store;
  assert.equal(lapsed.card.state, 'relearning');
  assert.equal(lapsed.card.lapses, 1);
  assert.ok(lapsed.card.stability > 0.5 && lapsed.card.stability < r3.card.stability);

  // Separate direction card (:identify) is completely independent after sibling bury expires tomorrow
  assert.equal(isCardBuried(store.cards[makeCardId('250', 'identify')], now + dayMs), false);
  assert.equal(getCardMasteryTier(store.cards[makeCardId('250', 'identify')]), 'new');

  // Repeated lapses on another card flag it as a Leech and surface it first in trouble spots
  let germCardStore = store;
  let tCursor = now;
  const gInit = markCardAsKnown(germCardStore, '276', 'identify', tCursor, 'countries', false);
  germCardStore = gInit.store;
  for (let i = 0; i < 5; i++) {
    tCursor += 2 * dayMs;
    const f = applyFsrsReview(germCardStore, '276', 'identify', 1, {
      now: tCursor,
      applyFuzz: false,
      persist: false,
    });
    const rec = applyFsrsReview(f.store, '276', 'identify', 3, {
      now: tCursor + 15 * 60 * 1000,
      applyFuzz: false,
      persist: false,
    });
    germCardStore = rec.store;
  }
  assert.equal(isCardLeech(germCardStore.cards[makeCardId('276', 'identify')]), true);
  const trouble = getTroubleSpotCountries(COUNTRIES, germCardStore, 'mixed', 5);
  assert.equal(trouble[0]?.id, '276');

  // Forecast & Daily Streak (with 4 AM rollover)
  const forecast = getSrsReviewForecast(COUNTRIES, store, 'mixed', now);
  assert.ok(forecast.dueNext7d >= 0);

  let act = createEmptyStudyActivity();
  act = recordStudyReview(act, 3, now - 2 * dayMs);
  act = recordStudyReview(act, 5, now - 1 * dayMs);
  act = recordStudyReview(act, 4, now);
  const streak = getStudyStreakSummary(act, now);
  assert.equal(streak.currentStreak, 3);
  assert.equal(streak.bestStreak, 3);
  assert.equal(streak.todayCount, 4);
  assert.equal(streak.activeDaysTotal, 3);

  // Study-day rollover check: 1:30 AM belongs to previous study day
  const lateNight = new Date(2026, 5, 11, 1, 30, 0).getTime();
  const morningAfter = new Date(2026, 5, 11, 5, 0, 0).getTime();
  assert.equal(getStudyDayKey(lateNight), getStudyDayKey(now));
  assert.notEqual(getStudyDayKey(morningAfter), getStudyDayKey(now));

  // Objective rating suggestion check
  assert.equal(suggestFsrsRating(false, 3, false, 4000), 1);
  assert.equal(suggestFsrsRating(true, 2, false, 2000), 2);
  assert.equal(suggestFsrsRating(true, 1, true, 2000), 2);
  assert.equal(suggestFsrsRating(true, 1, false, 12000), 2);
  assert.equal(suggestFsrsRating(true, 1, false, 5000), 3);
  assert.equal(suggestFsrsRating(true, 1, false, 1800), 4);
});

test('Anki queue budget, learn-ahead, bury/suspend, and v1->v2 SRS migration', () => {
  const dataset = getWorldGeoDataset();
  const now = new Date(2026, 5, 10, 14, 0, 0).getTime();
  const miniPool = COUNTRIES.slice(0, 8);
  let store = createEmptySrsStore();

  // Daily new limit = 5 caps newCount to 5 even though 8 countries are unseen
  const c0 = getDeckQueueCounts(miniPool, store, 'mixed', 5, true, now);
  assert.equal(c0.newCount, 5);
  assert.equal(c0.newUnseenTotal, 8);

  // Introduce 1 card -> enters learning (10m) and counts against daily new limit
  const firstPick = pickNextAnkiCard({
    pool: miniPool,
    store,
    dataset,
    recallStyle: 'mixed',
    dailyNewLimit: 5,
    burySiblings: true,
    now,
  });
  assert.ok(firstPick && firstPick.queueKind === 'new');
  store = applyFsrsReview(store, firstPick!.country.id, firstPick!.direction, 3, {
    now,
    applyFuzz: false,
    burySibling: true,
    persist: false,
  }).store;

  const c1 = getDeckQueueCounts(miniPool, store, 'mixed', 5, true, now);
  assert.equal(c1.newCount, 4);
  assert.equal(c1.learningCount, 1);
  assert.equal(c1.buriedCount, 1);

  // Bury & Suspend helpers
  const second = miniPool.find((c) => c.id !== firstPick!.country.id)!;
  store = buryCardForToday(store, second.id, 'pinpoint', now, 'countries');
  assert.equal(isCardBuried(store.cards[makeCardId(second.id, 'pinpoint')], now), true);

  store = setCardSuspended(store, second.id, 'identify', true, now, 'countries');
  assert.equal(store.cards[makeCardId(second.id, 'identify')]?.suspended, true);

  // Grant +5 extra new cards today
  store = addExtraNewCardsToday(store, 5, now, 'countries');
  const c2 = getDeckQueueCounts(miniPool, store, 'mixed', 5, true, now);
  assert.equal(c2.effectiveNewLimit, 10);

  // Legacy v1 store migrates cleanly into v2 FSRS-5 separate direction cards
  const legacyV1 = {
    version: 1,
    totalReviews: 12,
    updatedAt: now,
    cards: {
      '250': {
        countryId: '250',
        box: 4,
        ease: 2.5,
        intervalHours: 24 * 25,
        nextReviewAt: now + 10 * 24 * 60 * 60 * 1000,
        lastReviewedAt: now - 15 * 24 * 60 * 60 * 1000,
        reps: 6,
        lapses: 0,
        streak: 5,
      },
    },
  };
  const migrated = migrateSrsStore(legacyV1);
  assert.equal(migrated.version, 2);
  assert.equal(migrated.cards['250:pinpoint']?.state, 'review');
  assert.equal(migrated.cards['250:identify']?.state, 'review');
  assert.equal(getCardMasteryTier(migrated.cards['250:pinpoint']), 'mastered');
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
  assert.ok(share.endsWith('/daily'));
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
