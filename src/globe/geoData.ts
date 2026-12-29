import { geoArea, geoBounds, geoCentroid, geoContains, geoDistance } from 'd3-geo';
import type { Feature, Geometry, MultiPolygon, Polygon, Position } from 'geojson';
import * as topojson from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import worldAtlasRaw from 'world-atlas/countries-50m.json';
import {
  COUNTRIES,
  COUNTRY_BY_ID,
  TERRITORY_INFO_BY_ID,
  TERRITORY_NOTES,
  type CountryMeta,
  type TerritoryInfo,
} from '../data/countries';

export interface BBox {
  minLon: number;
  minLat: number;
  maxLon: number;
  maxLat: number;
}

export interface GlobeFeature {
  /** Unique key across all rendered geometries */
  key: string;
  /** Playable sovereign country ID if sovereign, else null */
  countryId: string | null;
  /** Display name (canonical for sovereign countries, TerritoryInfo or Natural Earth name for territories) */
  name: string;
  /** Territory context note for non-sovereign landmasses */
  territoryNote?: string;
  /** Rich territory metadata for Explore mode */
  territoryInfo?: TerritoryInfo;
  /** GeoJSON feature */
  feature: Feature<Polygon | MultiPolygon>;
  /** Spherical area in steradians */
  area: number;
  /** Approximate land area in square kilometers derived from spherical geometry */
  areaKm2: number;
  /** True for small sovereign states that get a subtle clickable locator ring */
  isMicrostate: boolean;
  /** Best camera focus point [lon, lat] */
  focusCenter: [number, number];
  /** Ideal camera distance when flying to this country */
  recommendedZoom: number;
  /** Per-polygon bounding boxes for fast picking */
  bboxes: BBox[];
}

export interface WorldGeoDataset {
  features: GlobeFeature[];
  featureByKey: Map<string, GlobeFeature>;
  featureByCountryId: Map<string, GlobeFeature>;
  /** Features sorted ascending by area so enclaves (Lesotho, San Marino, Vatican) pick before enclosing country */
  pickOrderedFeatures: GlobeFeature[];
  microstates: GlobeFeature[];
  /** Shared borders between two neighboring polygons */
  internalBorders: Position[][];
  /** Outer coastlines */
  coastlines: Position[][];
}

function createCirclePolygon(lon: number, lat: number, radiusDeg: number, steps = 20): Feature<Polygon> {
  const ring: Position[] = [];
  const cosLat = Math.max(0.2, Math.cos((lat * Math.PI) / 180));
  // Clockwise winding so d3-geo treats the small island interior (not its complement!) as inside
  for (let i = 0; i <= steps; i++) {
    const angle = -(i / steps) * Math.PI * 2;
    const dLat = Math.sin(angle) * radiusDeg;
    const dLon = (Math.cos(angle) * radiusDeg) / cosLat;
    ring.push([lon + dLon, lat + dLat]);
  }
  return {
    type: 'Feature',
    properties: {},
    geometry: {
      type: 'Polygon',
      coordinates: [ring],
    },
  };
}

function computePolygonBBox(rings: Position[][]): BBox {
  let minLon = Infinity;
  let minLat = Infinity;
  let maxLon = -Infinity;
  let maxLat = -Infinity;
  // Scan all rings so Antarctica's south-polar outer ring (-90°) still captures its coastline ring
  for (let r = 0; r < rings.length; r++) {
    const ring = rings[r];
    for (let i = 0; i < ring.length; i++) {
      const [lon, lat] = ring[i];
      if (lon < minLon) minLon = lon;
      if (lon > maxLon) maxLon = lon;
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
    }
  }
  return { minLon, minLat, maxLon, maxLat };
}

function computeFeatureBBoxes(geom: Polygon | MultiPolygon): BBox[] {
  if (geom.type === 'Polygon') {
    return [computePolygonBBox(geom.coordinates)];
  }
  return geom.coordinates.map((poly) => computePolygonBBox(poly));
}

/** Pick centroid of the largest single polygon so France/USA/Norway/Chile focus on mainland */
function computeMainlandCentroid(feature: Feature<Polygon | MultiPolygon>): [number, number] {
  if (feature.geometry.type === 'Polygon') {
    const c = geoCentroid(feature);
    return Number.isFinite(c[0]) && Number.isFinite(c[1]) ? c : [0, 0];
  }
  let bestArea = -1;
  let bestPoly: Feature<Polygon> | null = null;
  for (const coords of feature.geometry.coordinates) {
    const poly: Feature<Polygon> = {
      type: 'Feature',
      properties: {},
      geometry: { type: 'Polygon', coordinates: coords },
    };
    const a = geoArea(poly);
    if (a > bestArea) {
      bestArea = a;
      bestPoly = poly;
    }
  }
  const c = bestPoly ? geoCentroid(bestPoly) : geoCentroid(feature);
  return Number.isFinite(c[0]) && Number.isFinite(c[1]) ? c : [0, 0];
}

function computeRecommendedZoom(area: number, feature: Feature<Polygon | MultiPolygon>): number {
  if (area < 5e-6) return 1.48;
  if (area < 5e-5) return 1.62;
  if (area < 3e-4) return 1.78;
  if (area < 1.5e-3) return 1.95;
  if (area < 8e-3) return 2.18;
  if (area < 3e-2) return 2.42;
  if (area < 1e-1) return 2.68;
  const [[w, s], [e, n]] = geoBounds(feature);
  const latSpan = Math.abs(n - s);
  const lonSpan = Math.abs(e - w);
  if (latSpan > 45 || lonSpan > 70) return 2.95;
  return 2.75;
}

let cachedDataset: WorldGeoDataset | null = null;

export function getWorldGeoDataset(): WorldGeoDataset {
  if (cachedDataset) return cachedDataset;

  const topo = worldAtlasRaw as unknown as Topology<{
    countries: GeometryCollection<{ name: string }>;
  }>;

  const fc = topojson.feature(topo, topo.objects.countries);

  const features: GlobeFeature[] = [];
  const featureByKey = new Map<string, GlobeFeature>();
  const featureByCountryId = new Map<string, GlobeFeature>();
  const usedSovereignIds = new Set<string>();

  let territoryIdx = 0;

  for (const rawFeature of fc.features) {
    const geom = rawFeature.geometry as Geometry | null;
    if (!geom || (geom.type !== 'Polygon' && geom.type !== 'MultiPolygon')) continue;

    const rawId = rawFeature.id !== undefined ? String(rawFeature.id) : null;
    const rawName = String(rawFeature.properties?.name ?? 'Unknown');

    let matchedCountry: CountryMeta | undefined;

    if (rawName === 'Kosovo') {
      matchedCountry = COUNTRY_BY_ID['XKX'];
    } else if (rawId && COUNTRY_BY_ID[rawId]) {
      // Disambiguate duplicate '036' (Ashmore and Cartier Is. vs Australia)
      if (rawId === '036' && rawName !== 'Australia') {
        matchedCountry = undefined;
      } else if (!usedSovereignIds.has(rawId)) {
        matchedCountry = COUNTRY_BY_ID[rawId];
      }
    }

    const polyFeature = rawFeature as Feature<Polygon | MultiPolygon>;

    // Split French Guiana (South America) out of France (250) into its own labeled French territory
    if (matchedCountry?.id === '250' && polyFeature.geometry.type === 'MultiPolygon') {
      const francePolys: Position[][][] = [];
      const guianaPolys: Position[][][] = [];
      for (const polyCoords of polyFeature.geometry.coordinates) {
        const single: Feature<Polygon> = {
          type: 'Feature',
          properties: {},
          geometry: { type: 'Polygon', coordinates: polyCoords },
        };
        const [cLon, cLat] = geoCentroid(single);
        if (cLon < -45 && cLat < 10) {
          guianaPolys.push(polyCoords);
        } else {
          francePolys.push(polyCoords);
        }
      }

      if (guianaPolys.length > 0 && francePolys.length > 0) {
        const guianaFeat: Feature<Polygon | MultiPolygon> = {
          type: 'Feature',
          properties: { name: 'French Guiana' },
          geometry:
            guianaPolys.length === 1
              ? { type: 'Polygon', coordinates: guianaPolys[0] }
              : { type: 'MultiPolygon', coordinates: guianaPolys },
        };
        const gArea = geoArea(guianaFeat);
        const gInfo = TERRITORY_INFO_BY_ID['254'];
        const guianaGf: GlobeFeature = {
          key: 'terr_254',
          countryId: null,
          name: gInfo.name,
          territoryNote: gInfo.note,
          territoryInfo: gInfo,
          feature: guianaFeat,
          area: gArea,
          areaKm2: Math.round(gArea * EARTH_RADIUS_KM * EARTH_RADIUS_KM),
          isMicrostate: false,
          focusCenter: computeMainlandCentroid(guianaFeat),
          recommendedZoom: computeRecommendedZoom(gArea, guianaFeat),
          bboxes: computeFeatureBBoxes(guianaFeat.geometry),
        };
        features.push(guianaGf);
        featureByKey.set(guianaGf.key, guianaGf);

        polyFeature.geometry = {
          type: 'MultiPolygon',
          coordinates: francePolys,
        };
      }
    }

    const area = geoArea(polyFeature);
    const areaKm2 = Math.round(area * EARTH_RADIUS_KM * EARTH_RADIUS_KM);
    const bboxes = computeFeatureBBoxes(polyFeature.geometry);

    if (matchedCountry) {
      usedSovereignIds.add(matchedCountry.id);
      const focusCenter = matchedCountry.focusCenter ?? computeMainlandCentroid(polyFeature);
      const gf: GlobeFeature = {
        key: matchedCountry.id,
        countryId: matchedCountry.id,
        name: matchedCountry.name,
        feature: polyFeature,
        area,
        areaKm2,
        isMicrostate: area < 3.2e-4,
        focusCenter,
        recommendedZoom: computeRecommendedZoom(area, polyFeature),
        bboxes,
      };
      features.push(gf);
      featureByKey.set(gf.key, gf);
      featureByCountryId.set(matchedCountry.id, gf);
    } else {
      const tInfo = rawId ? TERRITORY_INFO_BY_ID[rawId] : undefined;
      const key = tInfo ? `terr_${tInfo.id}` : `terr_${rawId ?? territoryIdx}_${territoryIdx++}`;
      const gf: GlobeFeature = {
        key,
        countryId: null,
        name: tInfo?.name ?? rawName,
        territoryNote: tInfo?.note ?? (rawId ? TERRITORY_NOTES[rawId] : undefined),
        territoryInfo: tInfo,
        feature: polyFeature,
        area,
        areaKm2,
        isMicrostate: false,
        focusCenter: computeMainlandCentroid(polyFeature),
        recommendedZoom: computeRecommendedZoom(area, polyFeature),
        bboxes,
      };
      features.push(gf);
      featureByKey.set(gf.key, gf);
    }
  }

  // Add synthetic island geometries for sovereign states absent from 50m (Tuvalu)
  for (const c of COUNTRIES) {
    if (!featureByCountryId.has(c.id) && c.syntheticIsland) {
      const { lon, lat, radiusDeg } = c.syntheticIsland;
      const polyFeature = createCirclePolygon(lon, lat, radiusDeg);
      const area = geoArea(polyFeature);
      const gf: GlobeFeature = {
        key: c.id,
        countryId: c.id,
        name: c.name,
        feature: polyFeature,
        area,
        areaKm2: Math.round(area * EARTH_RADIUS_KM * EARTH_RADIUS_KM),
        isMicrostate: true,
        focusCenter: c.focusCenter ?? [lon, lat],
        recommendedZoom: 1.55,
        bboxes: computeFeatureBBoxes(polyFeature.geometry),
      };
      features.push(gf);
      featureByKey.set(gf.key, gf);
      featureByCountryId.set(c.id, gf);
    }
  }

  // Sort smallest-area first so enclaves (Lesotho, San Marino, Vatican) pick before outer states
  const pickOrderedFeatures = [...features].sort((a, b) => a.area - b.area);
  const microstates = features.filter((f) => f.isMicrostate);

  const internalMesh = topojson.mesh(topo, topo.objects.countries, (a, b) => a !== b);
  const coastMesh = topojson.mesh(topo, topo.objects.countries, (a, b) => a === b);

  // Include synthetic island coastlines
  const extraCoastlines: Position[][] = [];
  for (const c of COUNTRIES) {
    if (c.syntheticIsland) {
      const gf = featureByCountryId.get(c.id);
      if (gf && gf.feature.geometry.type === 'Polygon') {
        extraCoastlines.push(gf.feature.geometry.coordinates[0]);
      }
    }
  }

  cachedDataset = {
    features,
    featureByKey,
    featureByCountryId,
    pickOrderedFeatures,
    microstates,
    internalBorders: internalMesh.coordinates,
    coastlines: [...coastMesh.coordinates, ...extraCoastlines],
  };

  // Pre-warm the spatial picking index during dataset build (< 1ms)
  getPickSpatialIndex(cachedDataset);

  return cachedDataset;
}

const DEG2RAD = Math.PI / 180;
const GRID_COLS = 72; // 5° longitude cells
const GRID_ROWS = 36; // 5° latitude cells
const BBOX_PAD = 0.05;

interface PolyPickEntry {
  gf: GlobeFeature;
  bbox: BBox;
  poly: Polygon;
  /** Unwrapped planar rings for non-polar polygons (handles antimeridian seamlessly without trig) */
  unwrappedRings: Position[][] | null;
  unwrappedMinLon: number;
  unwrappedMaxLon: number;
}

interface MicrostatePickEntry {
  gf: GlobeFeature;
  lat: number;
  ux: number;
  uy: number;
  uz: number;
  isTiny: boolean;
}

interface PickSpatialIndex {
  cells: (PolyPickEntry[] | null)[];
  microstates: MicrostatePickEntry[];
}

const pickIndexCache = new WeakMap<WorldGeoDataset, PickSpatialIndex>();

function isPolarPolygon(rings: Position[][]): boolean {
  for (let r = 0; r < rings.length; r++) {
    const ring = rings[r];
    for (let i = 0; i < ring.length; i++) {
      const lat = ring[i][1];
      if (lat < -88 || lat > 88) return true;
    }
  }
  return false;
}

/**
 * Continuously unwrap a non-polar polygon's rings in longitude so antimeridian-crossing polygons
 * (Russia, Fiji, Aleutians) occupy only their true longitude span and support fast planar ray-casting.
 */
function unwrapPolygonForPicking(rings: Position[][]): {
  unwrappedRings: Position[][];
  minLon: number;
  maxLon: number;
  intervals: [number, number][];
} | null {
  const outer = rings[0];
  if (!outer || outer.length < 3) return null;

  const unwrapSingle = (ring: Position[], anchorLon?: number): Position[] => {
    const out: Position[] = new Array(ring.length);
    let firstLon = ring[0][0];
    if (anchorLon !== undefined) {
      while (firstLon - anchorLon > 180) firstLon -= 360;
      while (firstLon - anchorLon < -180) firstLon += 360;
    }
    out[0] = [firstLon, ring[0][1]];
    let prevLon = firstLon;
    for (let i = 1; i < ring.length; i++) {
      let lon = ring[i][0];
      while (lon - prevLon > 180) lon -= 360;
      while (lon - prevLon < -180) lon += 360;
      out[i] = [lon, ring[i][1]];
      prevLon = lon;
    }
    return out;
  };

  const outerU = unwrapSingle(outer);
  let minU = Infinity;
  let maxU = -Infinity;
  let meanU = 0;
  for (let i = 0; i < outerU.length; i++) {
    const lon = outerU[i][0];
    if (lon < minU) minU = lon;
    if (lon > maxU) maxU = lon;
    meanU += lon;
  }
  meanU /= outerU.length;

  // If a polygon wraps almost 360°, fall back to spherical geoContains
  if (maxU - minU >= 350) return null;

  // Normalize shift so minU lies in [-180, 180)
  let shift = 0;
  while (minU + shift < -180) shift += 360;
  while (minU + shift >= 180) shift -= 360;

  const unwrappedRings: Position[][] = [
    shift === 0 ? outerU : outerU.map((p) => [p[0] + shift, p[1]]),
  ];
  for (let r = 1; r < rings.length; r++) {
    const holeU = unwrapSingle(rings[r], meanU);
    unwrappedRings.push(shift === 0 ? holeU : holeU.map((p) => [p[0] + shift, p[1]]));
  }

  const minLon = minU + shift;
  const maxLon = maxU + shift;
  const intervals: [number, number][] =
    maxLon <= 180
      ? [[minLon, maxLon]]
      : [
          [minLon, 180],
          [-180, maxLon - 360],
        ];

  return { unwrappedRings, minLon, maxLon, intervals };
}

function pointInRing2D(lon: number, lat: number, ring: Position[]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function pointInPolygon2D(lon: number, lat: number, rings: Position[][]): boolean {
  if (!pointInRing2D(lon, lat, rings[0])) return false;
  for (let r = 1; r < rings.length; r++) {
    if (pointInRing2D(lon, lat, rings[r])) return false;
  }
  return true;
}

function getPickSpatialIndex(dataset: WorldGeoDataset): PickSpatialIndex {
  let idx = pickIndexCache.get(dataset);
  if (idx) return idx;

  const cells: (PolyPickEntry[] | null)[] = new Array(GRID_COLS * GRID_ROWS).fill(null);
  const colScale = GRID_COLS / 360;
  const rowScale = GRID_ROWS / 180;

  // Insert in pickOrderedFeatures order (smallest-area first) so enclaves always win inside each cell
  for (let i = 0; i < dataset.pickOrderedFeatures.length; i++) {
    const gf = dataset.pickOrderedFeatures[i];
    const geom = gf.feature.geometry;
    const polys: Polygon[] =
      geom.type === 'Polygon'
        ? [geom]
        : geom.coordinates.map((coords) => ({ type: 'Polygon', coordinates: coords }));

    for (let b = 0; b < gf.bboxes.length; b++) {
      const bbox = gf.bboxes[b];
      const poly = polys[b];
      if (!poly) continue;

      const polar = isPolarPolygon(poly.coordinates);
      const unwrapped = polar ? null : unwrapPolygonForPicking(poly.coordinates);
      const entry: PolyPickEntry = {
        gf,
        bbox,
        poly,
        unwrappedRings: unwrapped ? unwrapped.unwrappedRings : null,
        unwrappedMinLon: unwrapped ? unwrapped.minLon : bbox.minLon,
        unwrappedMaxLon: unwrapped ? unwrapped.maxLon : bbox.maxLon,
      };

      const lonIntervals: [number, number][] = unwrapped
        ? unwrapped.intervals
        : [[bbox.minLon, bbox.maxLon]];

      const r0 = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor((bbox.minLat - BBOX_PAD + 90) * rowScale)));
      const r1 = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor((bbox.maxLat + BBOX_PAD + 90) * rowScale)));

      for (let k = 0; k < lonIntervals.length; k++) {
        const [wLon, eLon] = lonIntervals[k];
        const c0 = Math.max(0, Math.min(GRID_COLS - 1, Math.floor((wLon - BBOX_PAD + 180) * colScale)));
        const c1 = Math.max(0, Math.min(GRID_COLS - 1, Math.floor((eLon + BBOX_PAD + 180) * colScale)));

        for (let r = r0; r <= r1; r++) {
          const rowOffset = r * GRID_COLS;
          for (let c = c0; c <= c1; c++) {
            const cellIdx = rowOffset + c;
            let bucket = cells[cellIdx];
            if (!bucket) {
              bucket = [];
              cells[cellIdx] = bucket;
            }
            bucket.push(entry);
          }
        }
      }
    }
  }

  const microstates: MicrostatePickEntry[] = dataset.microstates.map((gf) => {
    const lonRad = gf.focusCenter[0] * DEG2RAD;
    const latRad = gf.focusCenter[1] * DEG2RAD;
    const cosLat = Math.cos(latRad);
    return {
      gf,
      lat: gf.focusCenter[1],
      ux: cosLat * Math.cos(lonRad),
      uy: cosLat * Math.sin(lonRad),
      uz: Math.sin(latRad),
      isTiny: gf.area < 4e-5,
    };
  });

  idx = { cells, microstates };
  pickIndexCache.set(dataset, idx);
  return idx;
}

/**
 * Exact spherical point-in-polygon picking with spatial-grid acceleration and microstate proximity forgiveness.
 * Returns the picked GlobeFeature (sovereign or territory), or null if ocean.
 */
export function pickGlobeFeature(
  dataset: WorldGeoDataset,
  rawLon: number,
  lat: number,
  microstateToleranceDeg: number,
): GlobeFeature | null {
  const lon = ((((rawLon + 180) % 360) + 360) % 360) - 180;
  const index = getPickSpatialIndex(dataset);

  // 1. Check ultra-tiny microstates (Vatican, Monaco, San Marino, Andorra, Liechtenstein,
  // Singapore, Nauru, Tuvalu) via unit-sphere dot product (zero per-microstate trig!).
  const tinyRingRad = Math.min(0.32, microstateToleranceDeg * 0.34) * DEG2RAD;
  const oceanMicroRad = microstateToleranceDeg * DEG2RAD;
  let bestTinyCos = Math.cos(tinyRingRad);
  let closestTiny: GlobeFeature | null = null;
  let bestOceanCos = Math.cos(oceanMicroRad);
  let closestOceanMicro: GlobeFeature | null = null;

  const lonRad = lon * DEG2RAD;
  const latRad = lat * DEG2RAD;
  const cosLat = Math.cos(latRad);
  const px = cosLat * Math.cos(lonRad);
  const py = cosLat * Math.sin(lonRad);
  const pz = Math.sin(latRad);

  const maxLatDeg = microstateToleranceDeg + 0.5;
  const micros = index.microstates;
  for (let i = 0; i < micros.length; i++) {
    const ms = micros[i];
    if (Math.abs(lat - ms.lat) > maxLatDeg) continue;
    const dot = px * ms.ux + py * ms.uy + pz * ms.uz;
    if (ms.isTiny && dot > bestTinyCos) {
      bestTinyCos = dot;
      closestTiny = ms.gf;
    }
    if (dot > bestOceanCos) {
      bestOceanCos = dot;
      closestOceanMicro = ms.gf;
    }
  }

  if (closestTiny) {
    return closestTiny;
  }

  // 2. Exact polygon hit via 5° spatial grid (buckets pre-sorted smallest-area first for enclaves)
  const col = Math.max(0, Math.min(GRID_COLS - 1, Math.floor((lon + 180) * (GRID_COLS / 360))));
  const row = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor((lat + 90) * (GRID_ROWS / 180))));
  const bucket = index.cells[row * GRID_COLS + col];
  if (bucket) {
    let pt: [number, number] | null = null;
    for (let i = 0; i < bucket.length; i++) {
      const entry = bucket[i];
      if (lat < entry.bbox.minLat - BBOX_PAD || lat > entry.bbox.maxLat + BBOX_PAD) continue;
      if (entry.unwrappedRings) {
        let testLon = lon;
        if (testLon < entry.unwrappedMinLon - BBOX_PAD) testLon += 360;
        if (testLon < entry.unwrappedMinLon - BBOX_PAD || testLon > entry.unwrappedMaxLon + BBOX_PAD) {
          continue;
        }
        if (pointInPolygon2D(testLon, lat, entry.unwrappedRings)) {
          return entry.gf;
        }
      } else {
        if (lon < entry.bbox.minLon - BBOX_PAD || lon > entry.bbox.maxLon + BBOX_PAD) continue;
        if (!pt) pt = [lon, lat];
        if (geoContains(entry.poly, pt)) {
          return entry.gf;
        }
      }
    }
  }

  // 3. Fallback to forgiving microstate ring hit (for small island nations in the ocean)
  if (closestOceanMicro) {
    return closestOceanMicro;
  }

  return null;
}

const EARTH_RADIUS_KM = 6371;

export function geoDistanceKm(a: [number, number], b: [number, number]): number {
  return Math.round(geoDistance(a, b) * EARTH_RADIUS_KM);
}

export function compassDirection(from: [number, number], to: [number, number]): string {
  const [lon1, lat1] = from.map((d) => (d * Math.PI) / 180);
  const [lon2, lat2] = to.map((d) => (d * Math.PI) / 180);
  const dLon = lon2 - lon1;
  const y = Math.sin(dLon) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
  const bearing = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
  const dirs = [
    'north',
    'north-east',
    'east',
    'south-east',
    'south',
    'south-west',
    'west',
    'north-west',
  ];
  return dirs[Math.round(bearing / 45) % 8];
}
