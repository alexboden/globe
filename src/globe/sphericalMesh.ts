import earcut from 'earcut';
import type { MultiPolygon, Polygon, Position } from 'geojson';
import * as THREE from 'three';
import type { GlobeFeature } from './geoData';

export const OCEAN_RADIUS = 0.9992;
export const GRATICULE_RADIUS = 1.0002;
export const LAND_RADIUS = 1.0014;
export const COASTLINE_RADIUS = 1.0024;
export const BORDER_RADIUS = 1.003;
export const HIGHLIGHT_BORDER_RADIUS = 1.0044;
export const MARKER_RADIUS = 1.0048;

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const MAX_TRI_EDGE_DEG = 3.0;
const MAX_EDGE_SQ = MAX_TRI_EDGE_DEG * MAX_TRI_EDGE_DEG;
const MAX_SUBDIV_DEPTH = 10;
const MAX_BORDER_SEG_DEG = 1.8;

/** Wrap any longitude in degrees cleanly into [-180, 180) */
export function wrapLon(lon: number): number {
  return ((((lon + 180) % 360) + 360) % 360) - 180;
}

/** Convert geographic [lon, lat] degrees to 3D sphere coordinates (+Y North, +Z Prime Meridian, +X 90°E) */
export function lonLatToVec3(lon: number, lat: number, radius: number, out = new THREE.Vector3()): THREE.Vector3 {
  const phi = (90 - lat) * DEG2RAD;
  const theta = lon * DEG2RAD;
  const sinPhi = Math.sin(phi);
  out.set(radius * sinPhi * Math.sin(theta), radius * Math.cos(phi), radius * sinPhi * Math.cos(theta));
  return out;
}

/** Convert a 3D point on/near the sphere back to [lon, lat] degrees */
export function vec3ToLonLat(v: THREE.Vector3): [number, number] {
  const len = v.length();
  if (len === 0) return [0, 0];
  const nx = v.x / len;
  const ny = Math.max(-1, Math.min(1, v.y / len));
  const nz = v.z / len;
  const lat = Math.asin(ny) * RAD2DEG;
  const lon = Math.atan2(nx, nz) * RAD2DEG;
  return [lon, lat];
}

function edgeLenSq(ax: number, ay: number, bx: number, by: number): number {
  const dx = ax - bx;
  const dy = ay - by;
  return dx * dx + dy * dy;
}

/**
 * Canonical 1/2/3/4-way edge-based midpoint subdivision.
 * Splits EVERY edge exceeding MAX_TRI_EDGE_DEG at its exact midpoint so adjacent
 * triangles sharing an edge always produce identical boundary vertices (zero T-junction hairlines!).
 */
function subdivideTriCanonical(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  depth: number,
  outCoords: number[],
): void {
  const abSq = edgeLenSq(ax, ay, bx, by);
  const bcSq = edgeLenSq(bx, by, cx, cy);
  const caSq = edgeLenSq(cx, cy, ax, ay);

  const sAB = abSq > MAX_EDGE_SQ;
  const sBC = bcSq > MAX_EDGE_SQ;
  const sCA = caSq > MAX_EDGE_SQ;

  if (depth >= MAX_SUBDIV_DEPTH || (!sAB && !sBC && !sCA)) {
    outCoords.push(ax, ay, bx, by, cx, cy);
    return;
  }

  const mABx = (ax + bx) * 0.5;
  const mABy = (ay + by) * 0.5;
  const mBCx = (bx + cx) * 0.5;
  const mBCy = (by + cy) * 0.5;
  const mCAx = (cx + ax) * 0.5;
  const mCAy = (cy + ay) * 0.5;

  const count = (sAB ? 1 : 0) + (sBC ? 1 : 0) + (sCA ? 1 : 0);

  if (count === 3) {
    // 4-way midpoint subdivision
    subdivideTriCanonical(ax, ay, mABx, mABy, mCAx, mCAy, depth + 1, outCoords);
    subdivideTriCanonical(mABx, mABy, bx, by, mBCx, mBCy, depth + 1, outCoords);
    subdivideTriCanonical(mCAx, mCAy, mBCx, mBCy, cx, cy, depth + 1, outCoords);
    subdivideTriCanonical(mABx, mABy, mBCx, mBCy, mCAx, mCAy, depth + 1, outCoords);
    return;
  }

  if (count === 1) {
    if (sAB) {
      subdivideTriCanonical(ax, ay, mABx, mABy, cx, cy, depth + 1, outCoords);
      subdivideTriCanonical(mABx, mABy, bx, by, cx, cy, depth + 1, outCoords);
    } else if (sBC) {
      subdivideTriCanonical(ax, ay, bx, by, mBCx, mBCy, depth + 1, outCoords);
      subdivideTriCanonical(ax, ay, mBCx, mBCy, cx, cy, depth + 1, outCoords);
    } else {
      subdivideTriCanonical(ax, ay, bx, by, mCAx, mCAy, depth + 1, outCoords);
      subdivideTriCanonical(mCAx, mCAy, bx, by, cx, cy, depth + 1, outCoords);
    }
    return;
  }

  // count === 2: split the two long edges into 3 triangles (connecting via shorter diagonal)
  if (!sCA) {
    // sAB && sBC
    subdivideTriCanonical(mABx, mABy, bx, by, mBCx, mBCy, depth + 1, outCoords);
    if (edgeLenSq(ax, ay, mBCx, mBCy) <= edgeLenSq(cx, cy, mABx, mABy)) {
      subdivideTriCanonical(ax, ay, mABx, mABy, mBCx, mBCy, depth + 1, outCoords);
      subdivideTriCanonical(ax, ay, mBCx, mBCy, cx, cy, depth + 1, outCoords);
    } else {
      subdivideTriCanonical(ax, ay, mABx, mABy, cx, cy, depth + 1, outCoords);
      subdivideTriCanonical(mABx, mABy, mBCx, mBCy, cx, cy, depth + 1, outCoords);
    }
  } else if (!sAB) {
    // sBC && sCA
    subdivideTriCanonical(mCAx, mCAy, mBCx, mBCy, cx, cy, depth + 1, outCoords);
    if (edgeLenSq(ax, ay, mBCx, mBCy) <= edgeLenSq(bx, by, mCAx, mCAy)) {
      subdivideTriCanonical(ax, ay, bx, by, mBCx, mBCy, depth + 1, outCoords);
      subdivideTriCanonical(ax, ay, mBCx, mBCy, mCAx, mCAy, depth + 1, outCoords);
    } else {
      subdivideTriCanonical(ax, ay, bx, by, mCAx, mCAy, depth + 1, outCoords);
      subdivideTriCanonical(mCAx, mCAy, bx, by, mBCx, mBCy, depth + 1, outCoords);
    }
  } else {
    // sAB && sCA
    subdivideTriCanonical(ax, ay, mABx, mABy, mCAx, mCAy, depth + 1, outCoords);
    if (edgeLenSq(bx, by, mCAx, mCAy) <= edgeLenSq(cx, cy, mABx, mABy)) {
      subdivideTriCanonical(mABx, mABy, bx, by, mCAx, mCAy, depth + 1, outCoords);
      subdivideTriCanonical(mCAx, mCAy, bx, by, cx, cy, depth + 1, outCoords);
    } else {
      subdivideTriCanonical(mABx, mABy, bx, by, cx, cy, depth + 1, outCoords);
      subdivideTriCanonical(mABx, mABy, cx, cy, mCAx, mCAy, depth + 1, outCoords);
    }
  }
}

/** Detect Antarctica's south-polar cap polygon (outer ring at -90° wrapping 360°) */
function isSouthPolarCap(rings: Position[][]): boolean {
  if (rings.length < 2) return false;
  const outer = rings[0];
  let allNearSouthPole = true;
  for (let i = 0; i < outer.length; i++) {
    if (outer[i][1] > -88.5) {
      allNearSouthPole = false;
      break;
    }
  }
  return allNearSouthPole;
}

/** Triangulate Antarctica's polar cap cleanly in 2D South Polar coordinates (zero antimeridian seam!) */
function triangulateSouthPolarCap(rings: Position[][], outLonLatTris: number[]): void {
  // ring[1] is the true Antarctic coastline loop around the South Pole
  const coast = rings[1];
  if (!coast || coast.length < 3) return;

  const flatXY: number[] = [];
  const len =
    coast.length > 1 &&
    coast[0][0] === coast[coast.length - 1][0] &&
    coast[0][1] === coast[coast.length - 1][1]
      ? coast.length - 1
      : coast.length;

  for (let i = 0; i < len; i++) {
    const lonRad = coast[i][0] * DEG2RAD;
    const r = Math.max(0.01, 90 + coast[i][1]); // colatitude from South Pole in degrees
    flatXY.push(r * Math.cos(lonRad), r * Math.sin(lonRad));
  }

  const indices = earcut(flatXY, undefined, 2);
  const xyTris: number[] = [];
  for (let i = 0; i < indices.length; i += 3) {
    const i0 = indices[i] * 2;
    const i1 = indices[i + 1] * 2;
    const i2 = indices[i + 2] * 2;
    subdivideTriCanonical(
      flatXY[i0],
      flatXY[i0 + 1],
      flatXY[i1],
      flatXY[i1 + 1],
      flatXY[i2],
      flatXY[i2 + 1],
      0,
      xyTris,
    );
  }

  // Convert subdivided polar (x, y) vertices back to (lon, lat)
  for (let i = 0; i < xyTris.length; i += 2) {
    const x = xyTris[i];
    const y = xyTris[i + 1];
    const r = Math.hypot(x, y);
    const lat = Math.max(-89.99, Math.min(89.99, r - 90));
    const lon = Math.atan2(y, x) * RAD2DEG;
    outLonLatTris.push(lon, lat);
  }
}

/**
 * Unwrap ring longitudes continuously so antimeridian-crossing polygons (Fiji, Russia, etc.)
 * never jump by ±360° across the globe during triangulation!
 */
function unwrapRing(ring: Position[], anchorLon?: number): Position[] {
  const len =
    ring.length > 1 &&
    ring[0][0] === ring[ring.length - 1][0] &&
    ring[0][1] === ring[ring.length - 1][1]
      ? ring.length - 1
      : ring.length;

  const out: Position[] = [];
  if (len === 0) return out;

  let firstLon = ring[0][0];
  if (anchorLon !== undefined) {
    while (firstLon - anchorLon > 180) firstLon -= 360;
    while (firstLon - anchorLon < -180) firstLon += 360;
  }
  out.push([firstLon, ring[0][1]]);

  let prevLon = firstLon;
  for (let i = 1; i < len; i++) {
    let lon = ring[i][0];
    while (lon - prevLon > 180) lon -= 360;
    while (lon - prevLon < -180) lon += 360;
    out.push([lon, ring[i][1]]);
    prevLon = lon;
  }
  return out;
}

function triangulatePolygonCoords(rings: Position[][], outLonLatTris: number[]): void {
  if (!rings.length || rings[0].length < 3) return;

  if (isSouthPolarCap(rings)) {
    triangulateSouthPolarCap(rings, outLonLatTris);
    return;
  }

  const flat: number[] = [];
  const holes: number[] = [];

  const outerUnwrapped = unwrapRing(rings[0]);
  if (outerUnwrapped.length < 3) return;

  let outerMeanLon = 0;
  for (let i = 0; i < outerUnwrapped.length; i++) {
    outerMeanLon += outerUnwrapped[i][0];
    flat.push(outerUnwrapped[i][0], outerUnwrapped[i][1]);
  }
  outerMeanLon /= outerUnwrapped.length;

  for (let r = 1; r < rings.length; r++) {
    const holeUnwrapped = unwrapRing(rings[r], outerMeanLon);
    if (holeUnwrapped.length < 3) continue;
    holes.push(flat.length / 2);
    for (let i = 0; i < holeUnwrapped.length; i++) {
      flat.push(holeUnwrapped[i][0], holeUnwrapped[i][1]);
    }
  }

  if (flat.length < 6) return;

  const indices = earcut(flat, holes.length ? holes : undefined, 2);
  for (let i = 0; i < indices.length; i += 3) {
    const i0 = indices[i] * 2;
    const i1 = indices[i + 1] * 2;
    const i2 = indices[i + 2] * 2;
    subdivideTriCanonical(
      flat[i0],
      flat[i0 + 1],
      flat[i1],
      flat[i1 + 1],
      flat[i2],
      flat[i2 + 1],
      0,
      outLonLatTris,
    );
  }
}

export interface VertexRange {
  start: number;
  count: number;
}

export interface MergedLandGeometryResult {
  geometry: THREE.BufferGeometry;
  ranges: Map<string, VertexRange>;
}

interface CachedMergedLandData {
  positions: Float32Array;
  normals: Float32Array;
  indices: Uint32Array;
  ranges: Map<string, VertexRange>;
  boundingSphere: THREE.Sphere;
}

const mergedLandCache = new WeakMap<GlobeFeature[], CachedMergedLandData>();
const borderPositionsCache = new WeakMap<Position[][], Map<number, Float32Array>>();
const graticuleCache = new Map<number, { regular: Float32Array; major: Float32Array }>();

/**
 * Build a single merged, per-feature indexed spherical BufferGeometry for all world features.
 * Sharing vertex indices across adjacent triangles within each country guarantees 100% watertight
 * WebGL/Metal rasterization (zero sub-pixel diagonal seams) while keeping each country's vertices
 * contiguous for instant (<0.1ms) per-country color updates.
 *
 * Immutable CPU typed arrays are cached per features dataset while each call returns a fresh
 * THREE.BufferGeometry with its own mutable color buffer so disposal stays isolated across mounts.
 */
export function buildMergedLandGeometry(features: GlobeFeature[]): MergedLandGeometryResult {
  let cached = mergedLandCache.get(features);
  if (!cached) {
    const ranges = new Map<string, VertexRange>();

    const allPositions: number[] = [];
    const allNormals: number[] = [];
    const allIndices: number[] = [];

    const va = new THREE.Vector3();
    const vb = new THREE.Vector3();
    const vc = new THREE.Vector3();
    const ab = new THREE.Vector3();
    const ac = new THREE.Vector3();
    const cross = new THREE.Vector3();
    const mid = new THREE.Vector3();
    const invR = 1 / LAND_RADIUS;

    let totalVertices = 0;

    for (const gf of features) {
      const tris: number[] = [];
      const geom = gf.feature.geometry;
      if (geom.type === 'Polygon') {
        triangulatePolygonCoords(geom.coordinates, tris);
      } else if (geom.type === 'MultiPolygon') {
        for (const poly of geom.coordinates) {
          triangulatePolygonCoords(poly, tris);
        }
      }
      if (tris.length < 6) continue;

      const featureVertStart = totalVertices;
      const localVertMap = new Map<number, number>();

      const getOrAddVertex = (v: THREE.Vector3): number => {
        // 17-bit quantization (~106m precision) packed into a safe 51-bit integer key
        // LAND_RADIUS = 1.0014 -> (v + 1.05) * 60000 in [2916, 123084] < 131072 (2^17)
        const qx = Math.round((v.x + 1.05) * 60000);
        const qy = Math.round((v.y + 1.05) * 60000);
        const qz = Math.round((v.z + 1.05) * 60000);
        const key = (qx * 131072 + qy) * 131072 + qz;
        const existing = localVertMap.get(key);
        if (existing !== undefined) return existing;
        const idx = totalVertices++;
        localVertMap.set(key, idx);
        allPositions.push(v.x, v.y, v.z);
        allNormals.push(v.x * invR, v.y * invR, v.z * invR);
        return idx;
      };

      for (let i = 0; i < tris.length; i += 6) {
        lonLatToVec3(tris[i], tris[i + 1], LAND_RADIUS, va);
        lonLatToVec3(tris[i + 2], tris[i + 3], LAND_RADIUS, vb);
        lonLatToVec3(tris[i + 4], tris[i + 5], LAND_RADIUS, vc);

        // Enforce consistent outward winding so FrontSide culling never drops polygons
        ab.subVectors(vb, va);
        ac.subVectors(vc, va);
        cross.crossVectors(ab, ac);
        mid.addVectors(va, vb).add(vc);

        const flip = cross.dot(mid) < 0;
        const i0 = getOrAddVertex(va);
        const i1 = getOrAddVertex(flip ? vc : vb);
        const i2 = getOrAddVertex(flip ? vb : vc);

        if (i0 !== i1 && i1 !== i2 && i2 !== i0) {
          allIndices.push(i0, i1, i2);
        }
      }

      const vertCount = totalVertices - featureVertStart;
      if (vertCount > 0) {
        ranges.set(gf.key, { start: featureVertStart, count: vertCount });
      }
    }

    const positions = new Float32Array(allPositions);
    const normals = new Float32Array(allNormals);
    const indices = new Uint32Array(allIndices);
    const boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), LAND_RADIUS);

    cached = { positions, normals, indices, ranges, boundingSphere };
    mergedLandCache.set(features, cached);
  }

  const colors = new Float32Array(cached.positions.length);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(cached.positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(cached.normals, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setIndex(new THREE.BufferAttribute(cached.indices, 1));
  geometry.boundingSphere = cached.boundingSphere.clone();

  return { geometry, ranges: cached.ranges };
}

/**
 * Convert an array of polylines (Position[][]) into subdivided 3D segment pairs
 * [x1,y1,z1, x2,y2,z2, ...] suitable for Three.js LineSegmentsGeometry.setPositions().
 */
export function buildBorderSegmentPositions(polylines: Position[][], radius: number): Float32Array {
  let byRadius = borderPositionsCache.get(polylines);
  const existing = byRadius?.get(radius);
  if (existing) return existing;

  const pts: number[] = [];
  const pA = new THREE.Vector3();
  const pB = new THREE.Vector3();

  for (let l = 0; l < polylines.length; l++) {
    const line = polylines[l];
    for (let i = 0; i < line.length - 1; i++) {
      const [lon1, lat1] = line[i];
      let [lon2, lat2] = line[i + 1];

      // Skip Antarctica's synthetic South Pole closure edge
      if (lat1 < -89.5 && lat2 < -89.5) continue;

      // Unwrap shortest path across the ±180° antimeridian so Fiji/Russia borders connect seamlessly
      let dLon = lon2 - lon1;
      if (dLon > 180) {
        lon2 -= 360;
        dLon = lon2 - lon1;
      } else if (dLon < -180) {
        lon2 += 360;
        dLon = lon2 - lon1;
      }

      const dLat = lat2 - lat1;
      const distDeg = Math.hypot(dLon, dLat);
      if (distDeg > 90) continue; // safety guard against any corrupt global jump

      const steps = Math.max(1, Math.ceil(distDeg / MAX_BORDER_SEG_DEG));

      for (let s = 0; s < steps; s++) {
        const t0 = s / steps;
        const t1 = (s + 1) / steps;
        lonLatToVec3(lon1 + dLon * t0, lat1 + dLat * t0, radius, pA);
        lonLatToVec3(lon1 + dLon * t1, lat1 + dLat * t1, radius, pB);
        pts.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z);
      }
    }
  }

  const out = new Float32Array(pts);
  if (!byRadius) {
    byRadius = new Map<number, Float32Array>();
    borderPositionsCache.set(polylines, byRadius);
  }
  byRadius.set(radius, out);
  return out;
}

/** Extract all outer and hole rings of a feature for crisp highlight outlines */
export function buildFeatureOutlinePositions(
  geom: Polygon | MultiPolygon,
  radius = HIGHLIGHT_BORDER_RADIUS,
): Float32Array {
  const polylines: Position[][] = [];
  if (geom.type === 'Polygon') {
    for (const ring of geom.coordinates) polylines.push(ring);
  } else {
    for (const poly of geom.coordinates) {
      for (const ring of poly) polylines.push(ring);
    }
  }
  return buildBorderSegmentPositions(polylines, radius);
}

/** Build an elevated great-circle arc between two [lon, lat] points for visual distance/bearing hints */
export function buildGreatCircleArcPositions(
  from: [number, number],
  to: [number, number],
  baseRadius = HIGHLIGHT_BORDER_RADIUS,
  segments = 36,
): Float32Array {
  const start = lonLatToVec3(from[0], from[1], 1).normalize();
  const end = lonLatToVec3(to[0], to[1], 1).normalize();
  const dot = Math.max(-1, Math.min(1, start.dot(end)));
  const omega = Math.acos(dot);

  const pts = new Float32Array(segments * 6);
  const pPrev = new THREE.Vector3();
  const pCur = new THREE.Vector3();

  // Gentle arc lift proportional to angular separation so short hops stay low and long hops arch gracefully
  const maxLift = Math.min(0.14, 0.012 + omega * 0.055);
  const sinOmega = Math.sin(omega);
  const isCoincident = dot > 0.9999;
  const isAntipodal = dot < -0.9999;

  // For nearly antipodal points, pick a stable orthogonal unit axis so the arc never collapses through the core
  let orthoAxis: THREE.Vector3 | null = null;
  if (isAntipodal) {
    const ref = Math.abs(start.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    orthoAxis = new THREE.Vector3().crossVectors(start, ref).normalize();
  }

  const sampleAt = (t: number, out: THREE.Vector3) => {
    if (isCoincident) {
      out.copy(start).lerp(end, t).normalize();
    } else if (isAntipodal && orthoAxis) {
      out.copy(start).applyAxisAngle(orthoAxis, t * Math.PI).normalize();
    } else {
      const a = Math.sin((1 - t) * omega) / sinOmega;
      const b = Math.sin(t * omega) / sinOmega;
      out.set(
        start.x * a + end.x * b,
        start.y * a + end.y * b,
        start.z * a + end.z * b,
      ).normalize();
    }
    const lift = Math.sin(t * Math.PI) * maxLift;
    out.multiplyScalar(baseRadius + lift);
  };

  sampleAt(0, pPrev);
  for (let i = 1; i <= segments; i++) {
    sampleAt(i / segments, pCur);
    const base = (i - 1) * 6;
    pts[base] = pPrev.x;
    pts[base + 1] = pPrev.y;
    pts[base + 2] = pPrev.z;
    pts[base + 3] = pCur.x;
    pts[base + 4] = pCur.y;
    pts[base + 5] = pCur.z;
    pPrev.copy(pCur);
  }
  return pts;
}

/** Build crisp cartographic latitude/longitude graticule lines on the ocean sphere */
export function buildGraticuleGeometry(stepDeg = 15): {
  regular: THREE.BufferGeometry;
  major: THREE.BufferGeometry;
} {
  let cached = graticuleCache.get(stepDeg);
  if (!cached) {
    const regularPts: number[] = [];
    const majorPts: number[] = [];
    const pA = new THREE.Vector3();
    const pB = new THREE.Vector3();

    // Parallels (latitude circles)
    for (let lat = -75; lat <= 75; lat += stepDeg) {
      const target = lat === 0 ? majorPts : regularPts;
      for (let lon = -180; lon < 180; lon += 3) {
        lonLatToVec3(lon, lat, GRATICULE_RADIUS, pA);
        lonLatToVec3(lon + 3, lat, GRATICULE_RADIUS, pB);
        target.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z);
      }
    }

    // Tropics (23.44° N/S)
    for (const lat of [-23.436, 23.436]) {
      for (let lon = -180; lon < 180; lon += 4) {
        if (Math.floor((lon + 180) / 4) % 2 === 1) continue; // subtle dashed line!
        lonLatToVec3(lon, lat, GRATICULE_RADIUS, pA);
        lonLatToVec3(lon + 3, lat, GRATICULE_RADIUS, pB);
        regularPts.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z);
      }
    }

    // Meridians (longitude arcs)
    for (let lon = -180; lon < 180; lon += stepDeg) {
      const target = lon === 0 ? majorPts : regularPts;
      for (let lat = -84; lat < 84; lat += 3) {
        lonLatToVec3(lon, lat, GRATICULE_RADIUS, pA);
        lonLatToVec3(lon, lat + 3, GRATICULE_RADIUS, pB);
        target.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z);
      }
    }

    cached = {
      regular: new Float32Array(regularPts),
      major: new Float32Array(majorPts),
    };
    graticuleCache.set(stepDeg, cached);
  }

  const regular = new THREE.BufferGeometry();
  regular.setAttribute('position', new THREE.BufferAttribute(cached.regular, 3));

  const major = new THREE.BufferGeometry();
  major.setAttribute('position', new THREE.BufferAttribute(cached.major, 3));

  return { regular, major };
}
