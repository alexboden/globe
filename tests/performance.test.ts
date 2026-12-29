import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import test from 'node:test';
import {
  COUNTRIES,
  isPrefixOfAnotherUnfoundCountry,
  matchCountryExact,
  matchCountryFuzzy,
} from '../src/data/countries';
import { findShortestBorderPath, getBorderAdjacencyGraph } from '../src/game/borders';
import { getWorldGeoDataset, pickGlobeFeature } from '../src/globe/geoData';
import {
  buildGreatCircleArcPositions,
  buildMergedLandGeometry,
} from '../src/globe/sphericalMesh';

test('perf: getWorldGeoDataset cold build completes rapidly (< 600ms)', () => {
  const t0 = performance.now();
  const dataset = getWorldGeoDataset();
  const dt = performance.now() - t0;

  assert.ok(dataset.features.length >= 200, 'Expected full world dataset');
  assert.ok(
    dt < 600,
    `World geo dataset build regressed: took ${dt.toFixed(1)}ms (budget: 600ms)`,
  );
});

test('perf: buildMergedLandGeometry builds welded watertight mesh cleanly (< 1200ms)', () => {
  const dataset = getWorldGeoDataset();
  const t0 = performance.now();
  const { geometry, ranges } = buildMergedLandGeometry(dataset.features);
  const dt = performance.now() - t0;

  const posAttr = geometry.attributes.position;
  const idxAttr = geometry.index;
  assert.ok(posAttr && idxAttr, 'Expected indexed BufferGeometry');
  assert.ok(ranges.size >= 197, 'Expected vertex ranges for all countries');
  // Vertex welding should make index count substantially larger than vertex count
  assert.ok(idxAttr.count > posAttr.count * 1.5, 'Expected vertex welding savings');
  // Keep total vertex count reasonable for smooth 60fps WebGL rendering on mobile
  assert.ok(posAttr.count < 250_000, `Vertex count bloated: ${posAttr.count}`);
  assert.ok(
    dt < 1200,
    `Spherical mesh triangulation regressed: took ${dt.toFixed(1)}ms (budget: 1200ms)`,
  );
  geometry.dispose();
});

test('perf: pickGlobeFeature sustains 60fps hover raycasting (1,000 picks < 180ms)', () => {
  const dataset = getWorldGeoDataset();
  // Warm up JIT
  for (let i = 0; i < 50; i++) {
    pickGlobeFeature(dataset, (i * 7) % 360 - 180, ((i * 13) % 140) - 70, 0.8);
  }

  const t0 = performance.now();
  let hits = 0;
  for (let i = 0; i < 1000; i++) {
    const lon = ((i * 37.3) % 360) - 180;
    const lat = ((i * 19.7) % 140) - 70;
    if (pickGlobeFeature(dataset, lon, lat, 0.9)) hits++;
  }
  const dt = performance.now() - t0;

  assert.ok(hits > 100, 'Expected realistic land hit rate across sample grid');
  assert.ok(
    dt < 180,
    `Globe picking throughput regressed: 1,000 picks took ${dt.toFixed(1)}ms (budget: 180ms)`,
  );
});

test('perf: Blitz keystroke matching & prefix check stay sub-millisecond (2,000 checks < 120ms)', () => {
  const probes = ['Niger', 'Nigeria', 'Guinea', 'Guinea-Bissau', 'France', 'United States', 'Bra', 'Canad', 'Domini'];
  const found = new Set<string>(['250', '840']);

  const t0 = performance.now();
  for (let i = 0; i < 2000; i++) {
    const q = probes[i % probes.length];
    const hit = matchCountryExact(q, COUNTRIES, found);
    if (hit) {
      isPrefixOfAnotherUnfoundCountry(q, hit.id, COUNTRIES, found);
    }
  }
  const dt = performance.now() - t0;

  assert.ok(
    dt < 120,
    `Blitz keystroke latency regressed: 2,000 checks took ${dt.toFixed(1)}ms (budget: 120ms)`,
  );

  // Also verify fuzzy matching on Enter is snappy
  const tFuzzy = performance.now();
  for (let i = 0; i < 200; i++) {
    matchCountryFuzzy('Swizerland', COUNTRIES);
  }
  const dtFuzzy = performance.now() - tFuzzy;
  assert.ok(
    dtFuzzy < 250,
    `Fuzzy submit latency regressed: 200 queries took ${dtFuzzy.toFixed(1)}ms (budget: 250ms)`,
  );
});

test('perf: border graph & 200 shortest-path BFS queries stay snappy (< 80ms)', () => {
  const graph = getBorderAdjacencyGraph();
  assert.ok(graph.size > 140);

  const pairs: [string, string][] = [
    ['620', '276'],
    ['250', '643'],
    ['032', '170'],
    ['818', '710'],
    ['356', '704'],
  ];

  const t0 = performance.now();
  for (let i = 0; i < 200; i++) {
    const [a, b] = pairs[i % pairs.length];
    const pathRes = findShortestBorderPath(a, b);
    assert.ok(pathRes && pathRes.length >= 2);
  }
  const dt = performance.now() - t0;

  assert.ok(
    dt < 80,
    `Border BFS regressed: 200 queries took ${dt.toFixed(1)}ms (budget: 80ms)`,
  );
});

test('perf: great-circle distance arc generation is instant (200 arcs < 30ms)', () => {
  const t0 = performance.now();
  for (let i = 0; i < 200; i++) {
    const pts = buildGreatCircleArcPositions([-74, 40.7], [139.7, 35.7], 1.005, 36);
    assert.equal(pts.length, 36 * 6);
    assert.ok(Number.isFinite(pts[0]) && Number.isFinite(pts[pts.length - 1]));
  }
  const dt = performance.now() - t0;
  assert.ok(dt < 30, `Great-circle arc generation regressed: ${dt.toFixed(1)}ms`);
});

test('snappiness guard: GlobeEngine maintains idle render skip & GPU resource disposal', () => {
  const engineSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/globe/GlobeEngine.ts'),
    'utf8',
  );
  assert.ok(
    engineSrc.includes('if (!this.needsRender && !this.hasActiveMotion())'),
    'GlobeEngine must skip rendering frames when idle to protect battery/GPU',
  );
  assert.ok(
    engineSrc.includes('disposedGeos') && engineSrc.includes('disposedMats'),
    'GlobeEngine.dispose() must explicitly free BufferGeometries and Materials',
  );
});

test('snappiness guard: production bundle splits entry chunk, vendors, and lazy countryFacts', () => {
  const assetsDir = path.resolve(process.cwd(), 'dist/assets');
  assert.ok(fs.existsSync(assetsDir), 'Run `npm run build` before bundle regression check');

  const files = fs.readdirSync(assetsDir);
  const entryJs = files.find((f) => /^index-.*\.js$/.test(f));
  const factsJs = files.find((f) => /^countryFacts-.*\.js$/.test(f));
  const threeJs = files.find((f) => /^vendor-three-.*\.js$/.test(f));
  const atlasJs = files.find((f) => /^vendor-geo-atlas-.*\.js$/.test(f));

  assert.ok(entryJs, 'Expected main entry index-*.js chunk');
  assert.ok(factsJs, 'Expected countryFacts to be code-split into its own lazy chunk');
  assert.ok(threeJs, 'Expected three.js to be split into vendor-three chunk');
  assert.ok(atlasJs, 'Expected world-atlas to be split into vendor-geo-atlas chunk');

  const entrySizeKb = fs.statSync(path.join(assetsDir, entryJs)).size / 1024;
  assert.ok(
    entrySizeKb < 450,
    `Main entry bundle bloated to ${entrySizeKb.toFixed(1)} KB (budget: < 450 KB)`,
  );
});
