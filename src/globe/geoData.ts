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
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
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
  const outer = rings[0];
  for (let i = 0; i < outer.length; i++) {
    const [lon, lat] = outer[i];
    if (lon < minLon) minLon = lon;
    if (lon > maxLon) maxLon = lon;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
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

  return cachedDataset;
}

function pointInBBox(lon: number, lat: number, box: BBox, pad = 0.05): boolean {
  return (
    lat >= box.minLat - pad &&
    lat <= box.maxLat + pad &&
    lon >= box.minLon - pad &&
    lon <= box.maxLon + pad
  );
}

/**
 * Exact spherical point-in-polygon picking with microstate proximity forgiveness.
 * Returns the picked GlobeFeature (sovereign or territory), or null if ocean.
 */
export function pickGlobeFeature(
  dataset: WorldGeoDataset,
  lon: number,
  lat: number,
  microstateToleranceDeg: number,
): GlobeFeature | null {
  const pt: [number, number] = [lon, lat];

  // 1. Check ultra-tiny microstates (Vatican, Monaco, San Marino, Andorra, Liechtenstein,
  // Singapore, Nauru, Tuvalu) with a tight, precise ring radius so clicking their ring works
  // effortlessly without stealing clicks from surrounding Italy/France/Spain/Malaysia!
  const tinyRingRad = (Math.min(0.32, microstateToleranceDeg * 0.34) * Math.PI) / 180;
  let closestTiny: GlobeFeature | null = null;
  let closestTinyRad = tinyRingRad;

  let closestOceanMicro: GlobeFeature | null = null;
  let closestOceanMicroRad = (microstateToleranceDeg * Math.PI) / 180;

  const maxLatDeg = microstateToleranceDeg + 0.5;
  for (let i = 0; i < dataset.microstates.length; i++) {
    const ms = dataset.microstates[i];
    // Fast latitude pre-reject avoids expensive spherical trig on distant microstates
    if (Math.abs(lat - ms.focusCenter[1]) > maxLatDeg) continue;
    const d = geoDistance(pt, ms.focusCenter);
    if (ms.area < 4e-5 && d < closestTinyRad) {
      closestTinyRad = d;
      closestTiny = ms;
    }
    if (d < closestOceanMicroRad) {
      closestOceanMicroRad = d;
      closestOceanMicro = ms;
    }
  }

  if (closestTiny) {
    return closestTiny;
  }

  // 2. Exact polygon hit, ordered smallest-area first (enclaves like Lesotho & Palestine win!)
  for (let i = 0; i < dataset.pickOrderedFeatures.length; i++) {
    const gf = dataset.pickOrderedFeatures[i];
    let inAnyBox = false;
    for (let b = 0; b < gf.bboxes.length; b++) {
      if (pointInBBox(lon, lat, gf.bboxes[b])) {
        inAnyBox = true;
        break;
      }
    }
    if (!inAnyBox) continue;
    if (geoContains(gf.feature, pt)) {
      return gf;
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
