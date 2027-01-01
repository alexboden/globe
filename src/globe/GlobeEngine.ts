import * as THREE from 'three';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { COUNTRY_BY_ID } from '../data/countries';
import { WATER_BODY_LABELS, type WaterBodyTier } from '../data/waterBodies';
import type { UiThemeId } from '../game/themes';
import { getWorldGeoDataset, pickGlobeFeature, type GlobeFeature, type WorldGeoDataset } from './geoData';
import {
  BORDER_RADIUS,
  COASTLINE_RADIUS,
  HIGHLIGHT_BORDER_RADIUS,
  MARKER_RADIUS,
  OCEAN_RADIUS,
  buildBorderSegmentPositions,
  buildFeatureOutlinePositions,
  buildGraticuleGeometry,
  buildGreatCircleArcPositions,
  buildMergedLandGeometry,
  lonLatToVec3,
  vec3ToLonLat,
  wrapLon,
  type VertexRange,
} from './sphericalMesh';

export type GlobeTheme = UiThemeId;

export interface CapitalPinData {
  key: string;
  name: string;
  lon: number;
  lat: number;
}

export interface GlobeRenderStats {
  framesRendered: number;
  isIdle: boolean;
}

export type CountryState =
  | 'default'
  | 'dimmed'
  | 'target'
  | 'correct'
  | 'correct2'
  | 'correct3'
  | 'familiar'
  | 'missed'
  | 'wrong'
  | 'selected';

export interface GlobeThemePalette {
  bg: string;
  isLight: boolean;
  oceanDeep: number;
  oceanRim: number;
  atmosphere: number;
  atmosphereOpacity: number;
  graticule: number;
  graticuleOpacity: number;
  graticuleMajor: number;
  graticuleMajorOpacity: number;
  landBase: number[];
  territory: number;
  dimmed: number;
  hover: number;
  target: number;
  correct: number;
  correct2: number;
  correct3: number;
  familiar: number;
  missed: number;
  wrong: number;
  selected: number;
  borderInternal: number;
  borderCoast: number;
  highlightHover: number;
  highlightTarget: number;
  highlightSelected: number;
  microRing: number;
  microRingTarget: number;
  labelFill: string;
  labelTerritoryFill: string;
  labelHighlightFill: string;
  labelCapitalFill: string;
  labelStroke: string;
  waterOceanFill: string;
  waterSeaFill: string;
  waterStroke: string;
}

const PALETTES: Record<GlobeTheme, GlobeThemePalette> = {
  oceanic: {
    bg: '#07111e',
    isLight: false,
    oceanDeep: 0x0f2d4a,
    oceanRim: 0x1d527d,
    atmosphere: 0x5ab0ff,
    atmosphereOpacity: 0.48,
    graticule: 0x7cb5e8,
    graticuleOpacity: 0.11,
    graticuleMajor: 0x9cd0ff,
    graticuleMajorOpacity: 0.22,
    landBase: [0xdfd8c8, 0xd7d0bf, 0xe5dfd0, 0xd2cab9, 0xdcd5c5],
    territory: 0xaab4bd,
    dimmed: 0x6f7e8c,
    hover: 0xf7e7be,
    target: 0xf5a623,
    correct: 0x1ca36e,
    correct2: 0xe6be26,
    correct3: 0xe87024,
    familiar: 0x2aa6b8,
    missed: 0xdc4a4a,
    wrong: 0xe64848,
    selected: 0x3b9eff,
    borderInternal: 0x263748,
    borderCoast: 0x1a2d40,
    highlightHover: 0xffffff,
    highlightTarget: 0xffe082,
    highlightSelected: 0x93d5ff,
    microRing: 0x263748,
    microRingTarget: 0xffd54f,
    labelFill: '#f8fafc',
    labelTerritoryFill: '#bae6fd',
    labelHighlightFill: '#fde047',
    labelCapitalFill: '#e2e8f0',
    labelStroke: 'rgba(5, 13, 24, 0.88)',
    waterOceanFill: '#9fd4f8',
    waterSeaFill: '#b5dffb',
    waterStroke: 'rgba(9, 28, 50, 0.72)',
  },
  midnight: {
    bg: '#040812',
    isLight: false,
    oceanDeep: 0x091628,
    oceanRim: 0x143356,
    atmosphere: 0x38bdf8,
    atmosphereOpacity: 0.42,
    graticule: 0x6495c4,
    graticuleOpacity: 0.09,
    graticuleMajor: 0x7ec0f5,
    graticuleMajorOpacity: 0.2,
    landBase: [0x24364a, 0x203144, 0x293d53, 0x1d2d3e, 0x273a4f],
    territory: 0x182534,
    dimmed: 0x14202d,
    hover: 0x3b5875,
    target: 0xf59e0b,
    correct: 0x10b981,
    correct2: 0xfacc15,
    correct3: 0xf97316,
    familiar: 0x14b8a6,
    missed: 0xe11d48,
    wrong: 0xf43f5e,
    selected: 0x0ea5e9,
    borderInternal: 0x8cb4d6,
    borderCoast: 0x5c8ab3,
    highlightHover: 0xe2f1ff,
    highlightTarget: 0xfde68a,
    highlightSelected: 0x7dd3fc,
    microRing: 0x8cb4d6,
    microRingTarget: 0xfde047,
    labelFill: '#e6eff8',
    labelTerritoryFill: '#bae6fd',
    labelHighlightFill: '#fde047',
    labelCapitalFill: '#cbd5e1',
    labelStroke: 'rgba(4, 10, 22, 0.88)',
    waterOceanFill: '#7cc4f5',
    waterSeaFill: '#93c5fd',
    waterStroke: 'rgba(4, 10, 22, 0.8)',
  },
  orbital: {
    bg: '#050a11',
    isLight: false,
    oceanDeep: 0x05111d,
    oceanRim: 0x0b2438,
    atmosphere: 0x22d3ee,
    atmosphereOpacity: 0.45,
    graticule: 0x22d3ee,
    graticuleOpacity: 0.14,
    graticuleMajor: 0x67e8f9,
    graticuleMajorOpacity: 0.28,
    landBase: [0x112b3d, 0x0e2433, 0x153347, 0x0c202e, 0x132f42],
    territory: 0x0c1e2b,
    dimmed: 0x091620,
    hover: 0x1e4e68,
    target: 0x22d3ee,
    correct: 0x34d399,
    correct2: 0xfacc15,
    correct3: 0xf97316,
    familiar: 0x38bdf8,
    missed: 0xfb7185,
    wrong: 0xf43f5e,
    selected: 0x67e8f9,
    borderInternal: 0x22d3ee,
    borderCoast: 0x0ea5c6,
    highlightHover: 0xffffff,
    highlightTarget: 0xe0faff,
    highlightSelected: 0xa5f3fc,
    microRing: 0x22d3ee,
    microRingTarget: 0xffffff,
    labelFill: '#e6f6ff',
    labelTerritoryFill: '#67e8f9',
    labelHighlightFill: '#ffffff',
    labelCapitalFill: '#a5f3fc',
    labelStroke: 'rgba(2, 8, 16, 0.92)',
    waterOceanFill: '#67e8f9',
    waterSeaFill: '#a5f3fc',
    waterStroke: 'rgba(3, 11, 20, 0.85)',
  },
  obsidian: {
    bg: '#0b0b0e',
    isLight: false,
    oceanDeep: 0x0d0d11,
    oceanRim: 0x1a1b22,
    atmosphere: 0xd4af68,
    atmosphereOpacity: 0.28,
    graticule: 0xd4af68,
    graticuleOpacity: 0.08,
    graticuleMajor: 0xead098,
    graticuleMajorOpacity: 0.16,
    landBase: [0x2b2a2f, 0x252429, 0x313036, 0x222126, 0x2e2d33],
    territory: 0x1d1c21,
    dimmed: 0x17161a,
    hover: 0x454038,
    target: 0xd4af68,
    correct: 0x48b888,
    correct2: 0xd9a84e,
    correct3: 0xd97d4e,
    familiar: 0x6ba3be,
    missed: 0xd96b6b,
    wrong: 0xe05d5d,
    selected: 0xead098,
    borderInternal: 0x8f7748,
    borderCoast: 0x6e5c38,
    highlightHover: 0xfff3d1,
    highlightTarget: 0xfff3d1,
    highlightSelected: 0xead098,
    microRing: 0xa68b56,
    microRingTarget: 0xfff3d1,
    labelFill: '#f3efe6',
    labelTerritoryFill: '#d4c6a9',
    labelHighlightFill: '#fff3d1',
    labelCapitalFill: '#d6d2c9',
    labelStroke: 'rgba(8, 8, 10, 0.9)',
    waterOceanFill: '#b5a37e',
    waterSeaFill: '#c9b896',
    waterStroke: 'rgba(8, 8, 10, 0.85)',
  },
  topo: {
    bg: '#0e1613',
    isLight: false,
    oceanDeep: 0x102421,
    oceanRim: 0x1c3a35,
    atmosphere: 0x4ade80,
    atmosphereOpacity: 0.26,
    graticule: 0x86efac,
    graticuleOpacity: 0.09,
    graticuleMajor: 0x86efac,
    graticuleMajorOpacity: 0.18,
    landBase: [0x344a3f, 0x2d4237, 0x3b5347, 0x293c32, 0x374f43],
    territory: 0x23332b,
    dimmed: 0x1c2822,
    hover: 0x4c6b5b,
    target: 0xf59e0b,
    correct: 0x4ade80,
    correct2: 0xfacc15,
    correct3: 0xfb923c,
    familiar: 0x2dd4bf,
    missed: 0xf87171,
    wrong: 0xef4444,
    selected: 0x86efac,
    borderInternal: 0x8cb59b,
    borderCoast: 0x628a72,
    highlightHover: 0xedf3ee,
    highlightTarget: 0xfef08a,
    highlightSelected: 0xbbf7d0,
    microRing: 0x8cb59b,
    microRingTarget: 0xfef08a,
    labelFill: '#edf3ee',
    labelTerritoryFill: '#a7f3d0',
    labelHighlightFill: '#fef08a',
    labelCapitalFill: '#c8d9ce',
    labelStroke: 'rgba(8, 16, 12, 0.9)',
    waterOceanFill: '#7bc4b5',
    waterSeaFill: '#99d6c9',
    waterStroke: 'rgba(8, 22, 19, 0.82)',
  },
  nord: {
    bg: '#242933',
    isLight: false,
    oceanDeep: 0x2e3e52,
    oceanRim: 0x435b75,
    atmosphere: 0x88c0d0,
    atmosphereOpacity: 0.34,
    graticule: 0x88c0d0,
    graticuleOpacity: 0.11,
    graticuleMajor: 0x8fbcbb,
    graticuleMajorOpacity: 0.22,
    landBase: [0x4c566a, 0x434c5e, 0x545f75, 0x3f4859, 0x4f5a70],
    territory: 0x3b4252,
    dimmed: 0x323846,
    hover: 0x687691,
    target: 0xebcb8b,
    correct: 0xa3be8c,
    correct2: 0xebcb8b,
    correct3: 0xd08770,
    familiar: 0x88c0d0,
    missed: 0xbf616a,
    wrong: 0xc95a65,
    selected: 0x81a1c1,
    borderInternal: 0x88c0d0,
    borderCoast: 0x688ba6,
    highlightHover: 0xeceff4,
    highlightTarget: 0xf7e3b5,
    highlightSelected: 0xb7dce6,
    microRing: 0x88c0d0,
    microRingTarget: 0xebcb8b,
    labelFill: '#eceff4',
    labelTerritoryFill: '#88c0d0',
    labelHighlightFill: '#ebcb8b',
    labelCapitalFill: '#d8dee9',
    labelStroke: 'rgba(28, 33, 43, 0.88)',
    waterOceanFill: '#a5d4e3',
    waterSeaFill: '#bce0eb',
    waterStroke: 'rgba(30, 42, 56, 0.78)',
  },
  brass: {
    bg: '#efe6d5',
    isLight: true,
    oceanDeep: 0x7d9db0,
    oceanRim: 0xa8c2d1,
    atmosphere: 0xa8762c,
    atmosphereOpacity: 0.2,
    graticule: 0x5d7686,
    graticuleOpacity: 0.2,
    graticuleMajor: 0x496170,
    graticuleMajorOpacity: 0.34,
    landBase: [0xefe5cf, 0xe5d8bc, 0xf4ecda, 0xe0d1b2, 0xebdfc5],
    territory: 0xd6cab3,
    dimmed: 0xc7bba4,
    hover: 0xf7e0ab,
    target: 0xc98524,
    correct: 0x2a7f68,
    correct2: 0xc89923,
    correct3: 0xc9652b,
    familiar: 0x3f7e8c,
    missed: 0xb33b2e,
    wrong: 0xc43c2d,
    selected: 0x336f8a,
    borderInternal: 0x6b5945,
    borderCoast: 0x4d3f30,
    highlightHover: 0x3a2812,
    highlightTarget: 0x5e3b09,
    highlightSelected: 0x1c4559,
    microRing: 0x5e4a35,
    microRingTarget: 0x7a4806,
    labelFill: '#231d17',
    labelTerritoryFill: '#4f4030',
    labelHighlightFill: '#7a4806',
    labelCapitalFill: '#4a3d30',
    labelStroke: 'rgba(251, 247, 239, 0.92)',
    waterOceanFill: '#2b4757',
    waterSeaFill: '#335366',
    waterStroke: 'rgba(232, 241, 246, 0.72)',
  },
  swiss: {
    bg: '#edf0f4',
    isLight: true,
    oceanDeep: 0x99bddb,
    oceanRim: 0xc3dcf0,
    atmosphere: 0x2563eb,
    atmosphereOpacity: 0.14,
    graticule: 0x5a7fa6,
    graticuleOpacity: 0.18,
    graticuleMajor: 0x42668c,
    graticuleMajorOpacity: 0.3,
    landBase: [0xf2f1ec, 0xe7e5de, 0xf7f6f2, 0xe2e0d8, 0xedece6],
    territory: 0xd8dce0,
    dimmed: 0xc6ccd2,
    hover: 0xfde2dd,
    target: 0xe63926,
    correct: 0x14855d,
    correct2: 0xd99b0e,
    correct3: 0xde6522,
    familiar: 0x1d5bbf,
    missed: 0xd92626,
    wrong: 0xe63926,
    selected: 0x1d5bbf,
    borderInternal: 0x73808c,
    borderCoast: 0x4f5c69,
    highlightHover: 0x111315,
    highlightTarget: 0x8c170b,
    highlightSelected: 0x113a7a,
    microRing: 0x4f5c69,
    microRingTarget: 0xb81d0f,
    labelFill: '#111315',
    labelTerritoryFill: '#475569',
    labelHighlightFill: '#b81d0f',
    labelCapitalFill: '#374151',
    labelStroke: 'rgba(255, 255, 255, 0.94)',
    waterOceanFill: '#244b73',
    waterSeaFill: '#2c5987',
    waterStroke: 'rgba(235, 245, 255, 0.78)',
  },
  botanical: {
    bg: '#dde4da',
    isLight: true,
    oceanDeep: 0x82a195,
    oceanRim: 0xb0c9bf,
    atmosphere: 0x447256,
    atmosphereOpacity: 0.16,
    graticule: 0x4f6d62,
    graticuleOpacity: 0.18,
    graticuleMajor: 0x3b574d,
    graticuleMajorOpacity: 0.3,
    landBase: [0xefe8d8, 0xe6dcc8, 0xf4efe2, 0xe0d5be, 0xebe3d0],
    territory: 0xd4d4c8,
    dimmed: 0xc2c7bd,
    hover: 0xf7dccf,
    target: 0xc75c3a,
    correct: 0x447256,
    correct2: 0xc49529,
    correct3: 0xc76734,
    familiar: 0x4b7f7d,
    missed: 0xb84339,
    wrong: 0xc44e43,
    selected: 0x3d736f,
    borderInternal: 0x5d6e60,
    borderCoast: 0x425245,
    highlightHover: 0x1f2b24,
    highlightTarget: 0x7a2c14,
    highlightSelected: 0x1e473f,
    microRing: 0x4e5e51,
    microRingTarget: 0x8a3115,
    labelFill: '#1f2b24',
    labelTerritoryFill: '#4a5c50',
    labelHighlightFill: '#8a3115',
    labelCapitalFill: '#44544a',
    labelStroke: 'rgba(251, 248, 242, 0.92)',
    waterOceanFill: '#22453b',
    waterSeaFill: '#2c5449',
    waterStroke: 'rgba(232, 244, 239, 0.72)',
  },
  frost: {
    bg: '#ccdbe9',
    isLight: true,
    oceanDeep: 0x3578c9,
    oceanRim: 0x6ab0ed,
    atmosphere: 0x38bdf8,
    atmosphereOpacity: 0.22,
    graticule: 0xdbeeff,
    graticuleOpacity: 0.2,
    graticuleMajor: 0xffffff,
    graticuleMajorOpacity: 0.32,
    landBase: [0xeef2f5, 0xe2e9ef, 0xf5f8fa, 0xdbe3ea, 0xe8eef3],
    territory: 0xcfd9e3,
    dimmed: 0xb8c6d4,
    hover: 0xdbeafe,
    target: 0x007aff,
    correct: 0x10b981,
    correct2: 0xd99b0e,
    correct3: 0xe66f22,
    familiar: 0x0ea5e9,
    missed: 0xe11d48,
    wrong: 0xf43f5e,
    selected: 0x007aff,
    borderInternal: 0x6483a3,
    borderCoast: 0x47688a,
    highlightHover: 0x0f172a,
    highlightTarget: 0x004499,
    highlightSelected: 0x004499,
    microRing: 0x47688a,
    microRingTarget: 0x0052b3,
    labelFill: '#0f172a',
    labelTerritoryFill: '#334155',
    labelHighlightFill: '#0052b3',
    labelCapitalFill: '#334155',
    labelStroke: 'rgba(255, 255, 255, 0.94)',
    waterOceanFill: '#e8f4ff',
    waterSeaFill: '#f0f8ff',
    waterStroke: 'rgba(22, 65, 118, 0.72)',
  },
};

const COLORBLIND_OVERRIDES = {
  target: 0xe69f00,
  correct: 0x0072b2,
  correct2: 0xf0e442,
  correct3: 0xe69f00,
  familiar: 0x56b4e9,
  missed: 0xcc79a7,
  wrong: 0xcc79a7,
  highlightTarget: 0xffe082,
  microRingTarget: 0xf0e442,
};

export interface GlobeHoverEvent {
  feature: GlobeFeature | null;
  clientX: number;
  clientY: number;
}

export interface GlobeEngineCallbacks {
  onCountryClick?: (feature: GlobeFeature) => void;
  onHoverChange?: (event: GlobeHoverEvent) => void;
  onZoomChange?: (distance: number) => void;
}

export interface GlobeEngineInitialOptions {
  theme?: GlobeTheme;
  colorblindMode?: boolean;
  countryStates?: Map<string, CountryState>;
  capitalPin?: CapitalPinData | null;
  showMicrostateDots?: boolean;
  showLabels?: boolean;
  showWaterLabels?: boolean;
  hideSpoilerWaterLabels?: boolean;
  transparentGlobe?: boolean;
  autoRotate?: boolean;
}

interface FlyAnimation {
  startTime: number;
  duration: number;
  fromLon: number;
  fromLat: number;
  fromDist: number;
  toLon: number;
  toLat: number;
  toDist: number;
}

interface WrongFlash {
  key: string;
  until: number;
}

interface ActiveDistanceArc {
  mesh: LineSegments2;
  mat: LineMaterial;
  totalSegments: number;
  startTime: number;
  duration: number;
}

interface LabelItem {
  key: string;
  label: string;
  capital?: string;
  isTerritory: boolean;
  worldPos: THREE.Vector3;
  normal: THREE.Vector3;
  area: number;
  /** Maximum camera altitude (camDist - 1) at which this label becomes eligible */
  maxAlt: number;
  fontSize: number;
}

interface WaterLabelItem {
  id: string;
  lines: string[];
  tier: WaterBodyTier;
  spoilerInQuiz: boolean;
  worldPos: THREE.Vector3;
  normal: THREE.Vector3;
  maxAlt: number;
  fontSize: number;
}

/** Concise map labels for long country names so they fit cleanly inside borders */
const SHORT_MAP_LABELS: Record<string, string> = {
  '180': 'DR Congo',
  '178': 'Rep. of Congo',
  '140': 'Central African Rep.',
  '070': 'Bosnia & Herz.',
  '784': 'UAE',
  '214': 'Dominican Rep.',
  '226': 'Eq. Guinea',
  '670': 'St. Vincent & Gren.',
  '659': 'St. Kitts & Nevis',
  '028': 'Antigua & Barbuda',
  '780': 'Trinidad & Tobago',
  '678': 'São Tomé & Príncipe',
  '598': 'Papua New Guinea',
  '826': 'United Kingdom',
  '840': 'United States',
};

const MIN_ALTITUDE = 0.14;
const MAX_ALTITUDE = 3.15;
const MIN_DISTANCE = 1.0 + MIN_ALTITUDE;
const MAX_DISTANCE = 1.0 + MAX_ALTITUDE;
const DEFAULT_DISTANCE = 2.85;
const MIN_LOG_ALT = Math.log(MIN_ALTITUDE);
const MAX_LOG_ALT = Math.log(MAX_ALTITUDE);
const MAX_LAT = 82;
const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const BASE_FOV_DEG = 42;
const BASE_TAN_HALF_FOV = Math.tan((BASE_FOV_DEG * 0.5) * DEG2RAD);

// Explicit render order across globe layers for deterministic transparency & zero Z-fighting
const RENDER_ORDER = {
  STARS: -1,
  OCEAN: 0,
  GRATICULE: 1,
  LAND: 2,
  COAST: 3,
  INTERNAL_BORDERS: 4,
  MICROSTATES: 5,
  HOVER_OUTLINE: 6,
  TARGET_OUTLINE: 7,
  CAPITAL_PIN: 8,
  ACTIVE_ARC: 9,
  ATMOSPHERE: 10,
} as const;

/** Compute aspect-aware vertical FOV so portrait phones frame the whole globe cleanly without side clipping */
function computeAdaptiveFov(width: number, height: number): number {
  const aspect = width / Math.max(1, height);
  if (aspect >= 0.92) return BASE_FOV_DEG;
  const effectiveAspect = Math.max(0.52, aspect);
  return Math.min(68, 2 * Math.atan(BASE_TAN_HALF_FOV / effectiveAspect) * RAD2DEG);
}

export interface ViewportKeyboardInsets {
  kbOpen: boolean;
  kbBottom: number;
  vvOffsetTop: number;
}

/** Shift the globe's optical center downward on mobile/narrow viewports to stay clear of the top HUD */
function computeVerticalOffsetPx(width: number, height: number): number {
  if (height < 500) {
    return Math.round(Math.min(20, Math.max(0, height * 0.03)));
  }
  if (width <= 640) {
    return Math.round(Math.min(92, Math.max(52, height * 0.088)));
  }
  if (width <= 960) {
    return Math.round(Math.min(54, Math.max(28, height * 0.052)));
  }
  return 0;
}

/**
 * Computes Three.js PerspectiveCamera.setViewOffset Y parameter.
 * - Negative Y shifts the globe's optical center downward (clears top HUD when idle).
 * - Positive Y shifts the optical center upward (centers the target in the visible band
 *   above a mobile virtual keyboard + bottom typing dock).
 */
export function computeCameraViewOffsetY(
  width: number,
  height: number,
  insets?: ViewportKeyboardInsets,
): number {
  if (insets?.kbOpen) {
    const kbBottom = Math.max(0, insets.kbBottom);
    const vvTop = Math.max(0, insets.vvOffsetTop);
    const topChromePx = width <= 640 ? 96 : 112;
    const dockReservePx = 68;
    const visibleTop = vvTop + topChromePx;
    const visibleBottom = Math.max(visibleTop + 80, height - kbBottom - dockReservePx);
    const desiredCenterY = (visibleTop + visibleBottom) * 0.5;
    const maxShift = Math.round(height * 0.34);
    const rawOffsetY = Math.round(height * 0.5 - desiredCenterY);
    return Math.max(-maxShift, Math.min(maxShift, rawOffsetY));
  }
  const downwardOffset = computeVerticalOffsetPx(width, height);
  return downwardOffset > 0 ? -downwardOffset : 0;
}

function hashKey(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function normalizeLonDelta(from: number, to: number): number {
  return wrapLon(to - from);
}

function createStarSpriteTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.32, 'rgba(235, 246, 255, 0.82)');
  grad.addColorStop(0.7, 'rgba(180, 220, 255, 0.22)');
  grad.addColorStop(1, 'rgba(180, 220, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function freezeStaticMatrix(obj: THREE.Object3D): void {
  obj.updateMatrix();
  obj.matrixAutoUpdate = false;
}

export class GlobeEngine {
  private container: HTMLElement;
  private callbacks: GlobeEngineCallbacks;
  private dataset: WorldGeoDataset;
  private theme: GlobeTheme = 'oceanic';
  private colorblindMode = false;

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private globeGroup: THREE.Group;

  // Meshes & materials
  private starTexture: THREE.CanvasTexture | null = null;
  private starPoints: THREE.Points | null = null;
  private oceanMesh!: THREE.Mesh;
  private oceanMaterial!: THREE.ShaderMaterial;
  private atmosphereMaterial!: THREE.ShaderMaterial;
  private graticuleRegularMat!: THREE.LineBasicMaterial;
  private graticuleMajorMat!: THREE.LineBasicMaterial;

  private landGeometry!: THREE.BufferGeometry;
  private landRanges!: Map<string, VertexRange>;
  private internalBorderLines!: LineSegments2;
  private internalBorderMat!: LineMaterial;
  private coastBorderLines!: LineSegments2;
  private coastBorderMat!: LineMaterial;

  // Dynamic highlight outlines (hover & target/selected)
  private hoverOutline: LineSegments2 | null = null;
  private hoverOutlineMat: LineMaterial;
  private targetOutline: LineSegments2 | null = null;
  private targetOutlineMat: LineMaterial;
  private outlinePositionsCache = new Map<string, Float32Array>();

  // Instanced microstate rings (1 draw call for all ~50 microstates!)
  private microstateInstancedMesh!: THREE.InstancedMesh;
  private microstateIndexByKey = new Map<string, number>();
  private microstateKeys: string[] = [];
  private microstateBasePos: THREE.Vector3[] = [];
  private microstateBaseQuat: THREE.Quaternion[] = [];
  private microstateVisible: boolean[] = [];
  private lastMicroZoomT = -1;
  private microstateTransformsDirty = true;

  // Capital city pin (true geographic lat/lon of capital)
  private capitalPin: CapitalPinData | null = null;
  private capitalPinGroup: THREE.Group | null = null;
  private capitalPinWorldPos = new THREE.Vector3();
  private capitalPinNormal = new THREE.Vector3();

  // Animated great-circle distance hint arc on wrong guesses
  private activeArc: ActiveDistanceArc | null = null;

  // Country visual state
  private countryStates = new Map<string, CountryState>();
  private hoveredKey: string | null = null;
  private targetKey: string | null = null;
  private selectedKey: string | null = null;
  private wrongFlashes: WrongFlash[] = [];
  private flashTimers = new Set<number>();
  private showMicrostateDots = true;
  private showLabels = false;
  private showWaterLabels = true;
  private hideSpoilerWaterLabels = false;
  private transparentGlobe = false;

  // HiDPI 2D cartographic label overlay (frame-locked to WebGL render)
  private labelCanvas: HTMLCanvasElement;
  private labelCtx: CanvasRenderingContext2D | null;
  private labelItems: LabelItem[] = [];
  private waterLabelItems: WaterLabelItem[] = [];
  private textWidthCache = new Map<string, number>();
  private labelProjVec = new THREE.Vector3();
  private labelCamDir = new THREE.Vector3();

  // Camera spherical state (lon/lat of point facing camera)
  private camLon = 15;
  private camLat = 22;
  private targetLon = 15;
  private targetLat = 22;
  private curLogAlt = Math.log(DEFAULT_DISTANCE - 1.0);
  private targetLogAlt = Math.log(DEFAULT_DISTANCE - 1.0);
  private camDist = DEFAULT_DISTANCE;
  private velLonPerSec = 0;
  private velLatPerSec = 0;
  private lastDragMoveTime = 0;
  private flyAnim: FlyAnimation | null = null;
  private autoRotate = false;

  // Pointer interaction state
  private isDragging = false;
  private dragMoved = false;
  private pointerDownX = 0;
  private pointerDownY = 0;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private activePointers = new Map<number, { x: number; y: number }>();
  private pinchStartDist = 0;
  private pinchStartCamDist = DEFAULT_DISTANCE;
  private lastHoverClientX = 0;
  private lastHoverClientY = 0;
  private pendingHoverPick = false;
  private pendingHoverX = 0;
  private pendingHoverY = 0;

  // Raycaster & reusable scratch objects (zero per-frame heap allocations)
  private raycaster = new THREE.Raycaster();
  private pickSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1.0014);
  private rayHit = new THREE.Vector3();
  private pickNdc = new THREE.Vector2();
  private tmpColor = new THREE.Color();
  private tmpMatrix = new THREE.Matrix4();
  private tmpScale = new THREE.Vector3();
  private tmpTestCam = new THREE.PerspectiveCamera();

  // On-demand zero-CPU rendering loop state
  private needsRender = true;
  private renderFrameCount = 0;
  private animFrameId = 0;
  private isLoopActive = false;
  private contextLost = false;
  private resizeObserver: ResizeObserver;
  private disposed = false;
  private width = 1;
  private height = 1;
  private viewportInsets: ViewportKeyboardInsets = {
    kbOpen: false,
    kbBottom: 0,
    vvOffsetTop: 0,
  };
  private lastFrameTime = performance.now();

  constructor(
    container: HTMLElement,
    callbacks: GlobeEngineCallbacks = {},
    initialOptions: GlobeEngineInitialOptions = {},
  ) {
    this.container = container;
    this.callbacks = callbacks;
    this.dataset = getWorldGeoDataset();

    // Apply initial visual options before building GPU resources (zero initial theme flash or redundant recolors)
    if (initialOptions.theme !== undefined) this.theme = initialOptions.theme;
    if (initialOptions.colorblindMode !== undefined) this.colorblindMode = initialOptions.colorblindMode;
    if (initialOptions.showMicrostateDots !== undefined) {
      this.showMicrostateDots = initialOptions.showMicrostateDots;
    }
    if (initialOptions.showLabels !== undefined) this.showLabels = initialOptions.showLabels;
    if (initialOptions.showWaterLabels !== undefined) this.showWaterLabels = initialOptions.showWaterLabels;
    if (initialOptions.hideSpoilerWaterLabels !== undefined) {
      this.hideSpoilerWaterLabels = initialOptions.hideSpoilerWaterLabels;
    }
    if (initialOptions.transparentGlobe !== undefined) {
      this.transparentGlobe = initialOptions.transparentGlobe;
    }
    if (initialOptions.autoRotate !== undefined) this.autoRotate = initialOptions.autoRotate;
    if (initialOptions.countryStates) {
      this.countryStates = new Map(initialOptions.countryStates);
      for (const [key, st] of this.countryStates.entries()) {
        if (st === 'target') this.targetKey = key;
        if (st === 'selected') this.selectedKey = key;
      }
    }

    this.width = Math.max(1, container.clientWidth);
    this.height = Math.max(1, container.clientHeight);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(this.width, this.height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    container.appendChild(this.renderer.domElement);

    // 2D HiDPI overlay canvas for crisp, non-overlapping Explore country labels
    this.labelCanvas = document.createElement('canvas');
    this.labelCanvas.style.position = 'absolute';
    this.labelCanvas.style.inset = '0';
    this.labelCanvas.style.width = '100%';
    this.labelCanvas.style.height = '100%';
    this.labelCanvas.style.pointerEvents = 'none';
    container.appendChild(this.labelCanvas);
    this.labelCtx = this.labelCanvas.getContext('2d');
    this.syncLabelCanvasSize();

    this.scene = new THREE.Scene();
    const initialNear = Math.max(0.03, (this.camDist - 1.0) * 0.2);
    this.camera = new THREE.PerspectiveCamera(
      computeAdaptiveFov(this.width, this.height),
      this.width / this.height,
      initialNear,
      30,
    );
    this.applyCameraProjection();
    this.globeGroup = new THREE.Group();
    freezeStaticMatrix(this.globeGroup);
    this.scene.add(this.globeGroup);

    const pal = this.getPalette();

    this.hoverOutlineMat = new LineMaterial({
      color: pal.highlightHover,
      linewidth: 2.8,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      resolution: new THREE.Vector2(this.width, this.height),
    });

    this.targetOutlineMat = new LineMaterial({
      color: this.targetKey ? pal.highlightTarget : pal.highlightSelected,
      linewidth: 3.2,
      transparent: false,
      alphaToCoverage: true,
      opacity: 1.0,
      resolution: new THREE.Vector2(this.width, this.height),
    });

    this.setupLighting();
    this.setupStarfield();
    this.setupOceanAndAtmosphere();
    this.setupGraticule();
    this.setupLandAndBorders();
    this.setupMicrostateRings();
    this.setupLabelItems();
    this.setupWaterLabelItems();
    this.recolorAllCountries();
    this.updateTargetOutline();
    this.updateMicrostateColors();
    if (initialOptions.capitalPin) {
      this.setCapitalPin(initialOptions.capitalPin);
    }
    this.updateCameraPosition();

    // Re-measure cached label widths once web fonts finish loading
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (this.disposed) return;
        this.textWidthCache.clear();
        this.requestRender();
      });
    }

    this.bindEvents();
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    this.lastFrameTime = performance.now();
    // Schedule initial render asynchronously on rAF rather than synchronously in constructor
    this.requestRender();
  }

  public getDataset(): WorldGeoDataset {
    return this.dataset;
  }

  private getPalette(): GlobeThemePalette {
    const base = PALETTES[this.theme];
    if (!this.colorblindMode) return base;
    return { ...base, ...COLORBLIND_OVERRIDES };
  }

  public requestRender(): void {
    this.needsRender = true;
    this.scheduleNextFrame();
  }

  private scheduleNextFrame(): void {
    if (this.disposed || this.contextLost || this.animFrameId !== 0) return;
    if (!this.isLoopActive) {
      this.lastFrameTime = performance.now();
    }
    this.animFrameId = requestAnimationFrame(this.animate);
  }

  public getRenderStats(): GlobeRenderStats {
    return {
      framesRendered: this.renderFrameCount,
      isIdle: !this.needsRender && !this.hasActiveMotion(),
    };
  }

  private hasActiveMotion(): boolean {
    if (this.flyAnim || this.isDragging || this.autoRotate) return true;
    if (this.activeArc !== null) return true;
    if (this.wrongFlashes.length > 0) {
      const now = performance.now();
      for (let i = 0; i < this.wrongFlashes.length; i++) {
        if (this.wrongFlashes[i].until <= now) return true;
      }
    }
    if (Math.abs(this.velLonPerSec) > 0.08 || Math.abs(this.velLatPerSec) > 0.08) return true;
    if (Math.abs(this.targetLogAlt - this.curLogAlt) > 0.0004) return true;
    const dLon = normalizeLonDelta(this.camLon, this.targetLon);
    if (Math.abs(dLon) > 0.002 || Math.abs(this.targetLat - this.camLat) > 0.002) return true;
    return false;
  }

  private setupLighting(): void {
    // Balanced cartographic studio lighting: uniform hemisphere balance (no dark Southern Hemisphere)
    // and camera-space key/rim lights anchored safely in front of the globe at every zoom level.
    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    this.scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xf2f7ff, 0xd4e0ec, 0.2);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfffaf0, 0.85);
    key.position.set(3.5, 4.0, 5.5);
    this.camera.add(key);

    // Positive Z keeps the grazing rim light on the camera side even when zoomed right down to the surface
    const rim = new THREE.DirectionalLight(0x9bd0ff, 0.32);
    rim.position.set(-5.0, -1.5, 1.5);
    this.camera.add(rim);

    this.scene.add(this.camera);
  }

  private setupStarfield(): void {
    const count = 900;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 10 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const u = Math.random() * 2 - 1;
      const s = Math.sqrt(1 - u * u);
      pos[i * 3] = r * s * Math.cos(theta);
      pos[i * 3 + 1] = r * u;
      pos[i * 3 + 2] = r * s * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.starTexture = createStarSpriteTexture();
    const mat = new THREE.PointsMaterial({
      color: 0xcbe4ff,
      size: this.starTexture ? 0.075 : 0.045,
      map: this.starTexture ?? undefined,
      alphaTest: 0.01,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });
    const stars = new THREE.Points(geo, mat);
    stars.renderOrder = RENDER_ORDER.STARS;
    stars.visible = !this.getPalette().isLight;
    freezeStaticMatrix(stars);
    this.starPoints = stars;
    this.scene.add(stars);
  }

  private setupOceanAndAtmosphere(): void {
    const pal = this.getPalette();

    // Bathymetric shaded ocean sphere with subtle Fresnel limb depth, proper ACES tone mapping,
    // sRGB output encoding, and dithering to eliminate smooth-gradient color banding.
    const oceanGeo = new THREE.SphereGeometry(OCEAN_RADIUS, 96, 96);
    this.oceanMaterial = new THREE.ShaderMaterial({
      dithering: true,
      transparent: false,
      depthWrite: true,
      uniforms: {
        uDeepColor: { value: new THREE.Color(pal.oceanDeep) },
        uRimColor: { value: new THREE.Color(pal.oceanRim) },
        uLightDir: { value: new THREE.Vector3(0.45, 0.55, 0.7).normalize() },
      },
      vertexShader: `
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        varying vec3 vWorldPos;
        void main() {
          vWorldPos = position;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        #include <common>
        #include <dithering_pars_fragment>
        uniform vec3 uDeepColor;
        uniform vec3 uRimColor;
        uniform vec3 uLightDir;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        varying vec3 vWorldPos;
        void main() {
          vec3 N = normalize(vNormalView);
          vec3 V = normalize(vViewPos);
          float ndotv = clamp(dot(N, V), 0.0, 1.0);
          float fresnel = pow(1.0 - ndotv, 2.2);
          float diffuse = clamp(dot(N, uLightDir), 0.0, 1.0) * 0.34 + 0.74;
          // Subtle latitude ocean depth modulation
          float latBand = 0.05 * cos(vWorldPos.y * 4.5);
          vec3 col = mix(uDeepColor, uRimColor, clamp(fresnel * 0.75 + latBand, 0.0, 1.0)) * diffuse;
          // Soft specular ocean sheen calibrated for linear-to-sRGB pipeline
          vec3 H = normalize(uLightDir + V);
          float spec = pow(max(dot(N, H), 0.0), 42.0) * 0.032;
          col += vec3(0.68, 0.86, 1.0) * spec;
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <dithering_fragment>
        }
      `,
    });
    this.oceanMesh = new THREE.Mesh(oceanGeo, this.oceanMaterial);
    this.oceanMesh.renderOrder = RENDER_ORDER.OCEAN;
    this.oceanMesh.visible = !this.transparentGlobe;
    freezeStaticMatrix(this.oceanMesh);
    this.globeGroup.add(this.oceanMesh);

    // Subtle atmospheric Fresnel halo around the planet limb (feathers smoothly to 0 at outer silhouette)
    const atmoGeo = new THREE.SphereGeometry(1.075, 64, 64);
    this.atmosphereMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(pal.atmosphere) },
        uOpacity: { value: pal.atmosphereOpacity },
      },
      vertexShader: `
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vec3 N = normalize(vNormalView);
          vec3 V = normalize(vViewPos);
          float rim = clamp(-dot(N, V), 0.0, 1.0);
          float intensity = pow(smoothstep(0.0, 0.55, rim), 2.4);
          gl_FragColor = vec4(uColor, intensity * uOpacity);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
      side: THREE.BackSide,
      blending: pal.isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, this.atmosphereMaterial);
    atmoMesh.renderOrder = RENDER_ORDER.ATMOSPHERE;
    freezeStaticMatrix(atmoMesh);
    this.globeGroup.add(atmoMesh);
  }

  private setupGraticule(): void {
    const pal = this.getPalette();
    const { regular, major } = buildGraticuleGeometry(15);

    this.graticuleRegularMat = new THREE.LineBasicMaterial({
      color: pal.graticule,
      transparent: true,
      opacity: pal.graticuleOpacity,
      depthWrite: false,
    });
    this.graticuleMajorMat = new THREE.LineBasicMaterial({
      color: pal.graticuleMajor,
      transparent: true,
      opacity: pal.graticuleMajorOpacity,
      depthWrite: false,
    });

    const regularLines = new THREE.LineSegments(regular, this.graticuleRegularMat);
    regularLines.renderOrder = RENDER_ORDER.GRATICULE;
    freezeStaticMatrix(regularLines);
    this.globeGroup.add(regularLines);

    const majorLines = new THREE.LineSegments(major, this.graticuleMajorMat);
    majorLines.renderOrder = RENDER_ORDER.GRATICULE;
    freezeStaticMatrix(majorLines);
    this.globeGroup.add(majorLines);
  }

  private setupLandAndBorders(): void {
    const pal = this.getPalette();

    // 1. Merged spherical country polygon mesh (1 draw call for all 242 landmasses!)
    const { geometry, ranges } = buildMergedLandGeometry(this.dataset.features);
    this.landGeometry = geometry;
    this.landRanges = ranges;

    const landMat = new THREE.MeshLambertMaterial({
      vertexColors: true,
      side: THREE.FrontSide,
    });
    const landMesh = new THREE.Mesh(this.landGeometry, landMat);
    landMesh.renderOrder = RENDER_ORDER.LAND;
    freezeStaticMatrix(landMesh);
    this.globeGroup.add(landMesh);

    // 2. Crisp anti-aliased Coastlines (LineSegments2 with MSAA alphaToCoverage)
    const coastPositions = buildBorderSegmentPositions(this.dataset.coastlines, COASTLINE_RADIUS);
    const coastGeo = new LineSegmentsGeometry();
    coastGeo.setPositions(coastPositions);
    this.coastBorderMat = new LineMaterial({
      color: pal.borderCoast,
      linewidth: 1.35,
      transparent: false,
      alphaToCoverage: true,
      opacity: 0.9,
      resolution: new THREE.Vector2(this.width, this.height),
    });
    this.coastBorderLines = new LineSegments2(coastGeo, this.coastBorderMat);
    this.coastBorderLines.renderOrder = RENDER_ORDER.COAST;
    freezeStaticMatrix(this.coastBorderLines);
    this.globeGroup.add(this.coastBorderLines);

    // 3. Crisp anti-aliased Internal Country Borders (LineSegments2 with MSAA alphaToCoverage)
    const internalPositions = buildBorderSegmentPositions(
      this.dataset.internalBorders,
      BORDER_RADIUS,
    );
    const internalGeo = new LineSegmentsGeometry();
    internalGeo.setPositions(internalPositions);
    this.internalBorderMat = new LineMaterial({
      color: pal.borderInternal,
      linewidth: 1.8,
      transparent: false,
      alphaToCoverage: true,
      opacity: 0.96,
      resolution: new THREE.Vector2(this.width, this.height),
    });
    this.internalBorderLines = new LineSegments2(internalGeo, this.internalBorderMat);
    this.internalBorderLines.renderOrder = RENDER_ORDER.INTERNAL_BORDERS;
    freezeStaticMatrix(this.internalBorderLines);
    this.globeGroup.add(this.internalBorderLines);
  }

  private setupMicrostateRings(): void {
    const pal = this.getPalette();
    const count = this.dataset.microstates.length;
    const ringGeo = new THREE.RingGeometry(0.68, 1.0, 28);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.86,
      side: THREE.FrontSide,
      depthWrite: false,
    });

    this.microstateInstancedMesh = new THREE.InstancedMesh(ringGeo, ringMat, Math.max(1, count));
    this.microstateInstancedMesh.count = count;
    this.microstateInstancedMesh.renderOrder = RENDER_ORDER.MICROSTATES;
    this.microstateInstancedMesh.frustumCulled = false;

    const up = new THREE.Vector3(0, 0, 1);
    this.tmpColor.setHex(pal.microRing);

    for (let i = 0; i < count; i++) {
      const ms = this.dataset.microstates[i];
      const pos = lonLatToVec3(ms.focusCenter[0], ms.focusCenter[1], MARKER_RADIUS);
      const normal = pos.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, normal);

      this.microstateIndexByKey.set(ms.key, i);
      this.microstateKeys.push(ms.key);
      this.microstateBasePos.push(pos);
      this.microstateBaseQuat.push(quat);
      this.microstateVisible.push(this.showMicrostateDots);

      this.tmpScale.setScalar(this.showMicrostateDots ? 0.011 : 0);
      this.tmpMatrix.compose(pos, quat, this.tmpScale);
      this.microstateInstancedMesh.setMatrixAt(i, this.tmpMatrix);
      this.microstateInstancedMesh.setColorAt(i, this.tmpColor);
    }

    this.microstateInstancedMesh.instanceMatrix.needsUpdate = true;
    if (this.microstateInstancedMesh.instanceColor) {
      this.microstateInstancedMesh.instanceColor.needsUpdate = true;
    }
    freezeStaticMatrix(this.microstateInstancedMesh);
    this.globeGroup.add(this.microstateInstancedMesh);
    this.microstateTransformsDirty = true;
  }

  public setTheme(theme: GlobeTheme): void {
    if (this.theme === theme) return;
    this.theme = theme;
    const pal = this.getPalette();

    this.oceanMaterial.uniforms.uDeepColor.value.setHex(pal.oceanDeep);
    this.oceanMaterial.uniforms.uRimColor.value.setHex(pal.oceanRim);
    this.atmosphereMaterial.uniforms.uColor.value.setHex(pal.atmosphere);
    this.atmosphereMaterial.uniforms.uOpacity.value = pal.atmosphereOpacity;
    const nextBlending = pal.isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
    if (this.atmosphereMaterial.blending !== nextBlending) {
      this.atmosphereMaterial.blending = nextBlending;
      this.atmosphereMaterial.needsUpdate = true;
    }
    if (this.starPoints) {
      this.starPoints.visible = !pal.isLight;
    }
    this.graticuleRegularMat.color.setHex(pal.graticule);
    this.graticuleRegularMat.opacity = pal.graticuleOpacity;
    this.graticuleMajorMat.color.setHex(pal.graticuleMajor);
    this.graticuleMajorMat.opacity = pal.graticuleMajorOpacity;

    this.internalBorderMat.color.setHex(pal.borderInternal);
    this.coastBorderMat.color.setHex(pal.borderCoast);
    this.hoverOutlineMat.color.setHex(pal.highlightHover);
    this.targetOutlineMat.color.setHex(
      this.selectedKey && !this.targetKey ? pal.highlightSelected : pal.highlightTarget,
    );

    this.recolorAllCountries();
    this.updateMicrostateColors();
    this.requestRender();
  }

  public setColorblindMode(enabled: boolean): void {
    if (this.colorblindMode === enabled) return;
    this.colorblindMode = enabled;
    const pal = this.getPalette();
    this.targetOutlineMat.color.setHex(
      this.selectedKey && !this.targetKey ? pal.highlightSelected : pal.highlightTarget,
    );
    this.recolorAllCountries();
    this.updateMicrostateColors();
    this.requestRender();
  }

  public setCapitalPin(pin: CapitalPinData | null): void {
    const same =
      (pin === null && this.capitalPin === null) ||
      (pin !== null &&
        this.capitalPin !== null &&
        pin.key === this.capitalPin.key &&
        pin.name === this.capitalPin.name &&
        pin.lon === this.capitalPin.lon &&
        pin.lat === this.capitalPin.lat);
    if (same) return;

    this.capitalPin = pin;
    if (this.capitalPinGroup) {
      this.globeGroup.remove(this.capitalPinGroup);
      this.capitalPinGroup.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
          else mesh.material.dispose();
        }
      });
      this.capitalPinGroup = null;
    }

    if (pin) {
      const group = new THREE.Group();
      const pos = lonLatToVec3(pin.lon, pin.lat, MARKER_RADIUS + 0.0012);
      const normal = pos.clone().normalize();
      const up = new THREE.Vector3(0, 0, 1);

      const coreGeo = new THREE.CircleGeometry(0.42, 20);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        side: THREE.FrontSide,
        depthWrite: false,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      core.renderOrder = RENDER_ORDER.CAPITAL_PIN;

      const ringGeo = new THREE.RingGeometry(0.62, 1.0, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.92,
        side: THREE.FrontSide,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.z = 0.0002;
      ring.renderOrder = RENDER_ORDER.CAPITAL_PIN;

      group.add(core);
      group.add(ring);
      group.position.copy(pos);
      group.quaternion.setFromUnitVectors(up, normal);
      const zoomT = Math.max(
        0,
        Math.min(1, (this.curLogAlt - MIN_LOG_ALT) / (MAX_LOG_ALT - MIN_LOG_ALT)),
      );
      group.scale.setScalar(0.0046 + Math.pow(zoomT, 1.25) * 0.011);

      this.globeGroup.add(group);
      this.capitalPinGroup = group;
      this.capitalPinWorldPos.copy(pos);
      this.capitalPinNormal.copy(normal);
    }

    this.requestRender();
  }

  public showDistanceArc(
    from: [number, number],
    to: [number, number],
    durationMs = 1500,
  ): void {
    this.clearDistanceArc();
    const totalSegments = 36;
    const positions = buildGreatCircleArcPositions(
      from,
      to,
      HIGHLIGHT_BORDER_RADIUS + 0.001,
      totalSegments,
    );
    const geo = new LineSegmentsGeometry();
    geo.setPositions(positions);
    geo.instanceCount = 0;
    const mat = new LineMaterial({
      color: this.colorblindMode ? 0xf0e442 : 0xfbbf24,
      linewidth: 2.8,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      resolution: new THREE.Vector2(this.width, this.height),
    });
    const mesh = new LineSegments2(geo, mat);
    mesh.renderOrder = RENDER_ORDER.ACTIVE_ARC;
    freezeStaticMatrix(mesh);
    this.globeGroup.add(mesh);
    this.activeArc = {
      mesh,
      mat,
      totalSegments,
      startTime: performance.now(),
      duration: Math.max(400, durationMs),
    };
    this.requestRender();
  }

  private clearDistanceArc(): void {
    if (!this.activeArc) return;
    this.globeGroup.remove(this.activeArc.mesh);
    this.activeArc.mesh.geometry.dispose();
    this.activeArc.mat.dispose();
    this.activeArc = null;
  }

  public setShowMicrostateDots(show: boolean): void {
    if (this.showMicrostateDots === show) return;
    this.showMicrostateDots = show;
    this.updateMicrostateColors();
    this.requestRender();
  }

  public setTransparentGlobe(enabled: boolean): void {
    if (this.transparentGlobe === enabled) return;
    this.transparentGlobe = enabled;
    this.oceanMesh.visible = !enabled;
    this.requestRender();
  }

  public setAutoRotate(enabled: boolean): void {
    if (this.autoRotate === enabled) return;
    this.autoRotate = enabled;
    if (enabled) this.requestRender();
  }

  public setShowLabels(show: boolean): void {
    if (this.showLabels === show) return;
    this.showLabels = show;
    this.requestRender();
    if (!this.showLabels && !this.showWaterLabels && !this.capitalPin && this.labelCtx) {
      this.labelCtx.clearRect(0, 0, this.width, this.height);
    }
  }

  public setShowWaterLabels(show: boolean): void {
    if (this.showWaterLabels === show) return;
    this.showWaterLabels = show;
    this.requestRender();
    if (!this.showLabels && !this.showWaterLabels && !this.capitalPin && this.labelCtx) {
      this.labelCtx.clearRect(0, 0, this.width, this.height);
    }
  }

  public setHideSpoilerWaterLabels(hide: boolean): void {
    if (this.hideSpoilerWaterLabels === hide) return;
    this.hideSpoilerWaterLabels = hide;
    this.requestRender();
  }

  private syncLabelCanvasSize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.labelCanvas.width = Math.max(1, Math.round(this.width * dpr));
    this.labelCanvas.height = Math.max(1, Math.round(this.height * dpr));
    if (this.labelCtx) {
      this.labelCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  private measureCachedText(
    ctx: CanvasRenderingContext2D,
    font: string,
    text: string,
    letterSpacing = '',
  ): number {
    const cacheKey = letterSpacing ? `${font}|${letterSpacing}|${text}` : `${font}|${text}`;
    let w = this.textWidthCache.get(cacheKey);
    if (w === undefined) {
      w = ctx.measureText(text).width;
      if (this.textWidthCache.size > 2000) {
        this.textWidthCache.clear();
      }
      this.textWidthCache.set(cacheKey, w);
    }
    return w;
  }

  private setupLabelItems(): void {
    const items: LabelItem[] = [];

    for (const gf of this.dataset.features) {
      if (!gf.countryId && !gf.territoryInfo) continue;

      const worldPos = lonLatToVec3(gf.focusCenter[0], gf.focusCenter[1], 1.003);
      const normal = worldPos.clone().normalize();
      const area = gf.area;
      const isTerritory = gf.countryId === null;

      // Progressive zoom visibility thresholds by country area
      let maxAlt = 3.5;
      let fontSize = 11;
      if (area >= 4e-2) {
        maxAlt = 3.5;
        fontSize = 12.5;
      } else if (area >= 8e-3) {
        maxAlt = 3.2;
        fontSize = 11.5;
      } else if (area >= 1.8e-3) {
        maxAlt = 2.45;
        fontSize = 11;
      } else if (area >= 3.5e-4) {
        maxAlt = 1.65;
        fontSize = 10.5;
      } else if (area >= 4e-5) {
        maxAlt = 1.1;
        fontSize = 10;
      } else {
        maxAlt = 0.72;
        fontSize = 10;
      }

      const meta = gf.countryId ? COUNTRY_BY_ID[gf.countryId] : undefined;
      const label = (gf.countryId && SHORT_MAP_LABELS[gf.countryId]) || gf.name;

      items.push({
        key: gf.key,
        label,
        capital: meta?.capital ?? gf.territoryInfo?.capital,
        isTerritory,
        worldPos,
        normal,
        area,
        maxAlt,
        fontSize,
      });
    }

    // Sort largest area first so major nations win screen-space collision priority when zoomed out
    items.sort((a, b) => b.area - a.area);
    this.labelItems = items;
  }

  private setupWaterLabelItems(): void {
    const tierOrder: Record<WaterBodyTier, number> = { ocean: 0, sea: 1, minor: 2 };
    this.waterLabelItems = [...WATER_BODY_LABELS]
      .sort((a, b) => tierOrder[a.tier] - tierOrder[b.tier])
      .map((wb) => {
        const worldPos = lonLatToVec3(wb.center[0], wb.center[1], 1.002);
        const normal = worldPos.clone().normalize();
        const maxAlt = wb.tier === 'ocean' ? 3.6 : wb.tier === 'sea' ? 2.25 : 1.25;
        const fontSize = wb.tier === 'ocean' ? 12 : wb.tier === 'sea' ? 11 : 10;
        return {
          id: wb.id,
          lines: wb.name.split('\n'),
          tier: wb.tier,
          spoilerInQuiz: Boolean(wb.spoilerInQuiz),
          worldPos,
          normal,
          maxAlt,
          fontSize,
        };
      });
  }

  private renderLabels(): void {
    const ctx = this.labelCtx;
    if (!ctx) return;

    ctx.clearRect(0, 0, this.width, this.height);
    if (!this.showLabels && !this.showWaterLabels && !this.capitalPin) return;

    const altitude = Math.max(MIN_ALTITUDE, this.camDist - 1.0);
    const horizonCos = 1.0 / Math.max(1.01, this.camDist);
    const minDot = horizonCos + 0.06;
    const fadeSpan = 0.22;

    this.labelCamDir.copy(this.camera.position).normalize();
    const halfW = this.width * 0.5;
    const halfH = this.height * 0.5;
    const minLabelY = this.width <= 640 ? 120 : this.width <= 960 ? 84 : 66;

    // Screen-space collision boxes: [x0, y0, x1, y1]
    const placed: [number, number, number, number][] = [];
    let capitalPillBox: [number, number, number, number] | null = null;

    // Pass 0: Active Capital City Pin Label (always crisp, legible, and clamped inside viewport)
    if (this.capitalPin) {
      const dot = this.capitalPinNormal.dot(this.labelCamDir);
      if (dot >= minDot) {
        this.labelProjVec.copy(this.capitalPinWorldPos).project(this.camera);
        if (this.labelProjVec.z <= 1) {
          const sx = this.labelProjVec.x * halfW + halfW;
          const sy = -this.labelProjVec.y * halfH + halfH - 14;
          if (sx >= 16 && sx <= this.width - 16 && sy >= minLabelY && sy <= this.height - 20) {
            const capText = `★ ${this.capitalPin.name}`;
            const capFont = '600 11px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
            ctx.save();
            ctx.font = capFont;
            const tw = this.measureCachedText(ctx, capFont, capText);
            const padX = 7;
            const boxH = 19;
            const rw = tw + padX * 2;
            const rx = Math.max(8, Math.min(this.width - rw - 8, sx - rw * 0.5));
            const ry = sy - boxH * 0.5;
            const textCenterX = rx + rw * 0.5;
            capitalPillBox = [rx - 2, ry - 2, rx + rw + 2, ry + boxH + 2];
            placed.push(capitalPillBox);

            ctx.fillStyle = 'rgba(7, 17, 30, 0.86)';
            ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(rx, ry, rw, boxH, 9);
            ctx.fill();
            ctx.stroke();

            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#fef08a';
            ctx.fillText(capText, textCenterX, sy + 0.5);
            ctx.restore();
          }
        }
      }
    }

    // Helper to try placing & drawing a single country/territory label
    const tryDraw = (item: LabelItem, isHighlighted: boolean): void => {
      if (!isHighlighted && altitude > item.maxAlt) return;

      const dot = item.normal.dot(this.labelCamDir);
      if (dot < minDot) return;

      this.labelProjVec.copy(item.worldPos).project(this.camera);
      if (this.labelProjVec.z > 1) return;

      const sx = this.labelProjVec.x * halfW + halfW;
      let sy = -this.labelProjVec.y * halfH + halfH;

      // Cull outside viewport margins (keep clear of top nav/prompt bar)
      if (sx < 18 || sx > this.width - 18 || sy < minLabelY || sy > this.height - 20) return;

      const limbAlpha = Math.max(0, Math.min(1, (dot - minDot) / fadeSpan));
      const zoomFade = isHighlighted
        ? 1
        : Math.max(0, Math.min(1, (item.maxAlt - altitude) / 0.28 + 0.2));
      const alpha = Math.min(limbAlpha, zoomFade);
      if (alpha < 0.06) return;

      const size = isHighlighted ? Math.max(12.5, item.fontSize + 1) : item.fontSize;
      const weight = isHighlighted ? '700' : item.isTerritory ? '500' : '600';
      const style = item.isTerritory ? 'italic ' : '';
      const displayText = item.area >= 8e-3 && !item.isTerritory
        ? item.label.toUpperCase()
        : item.label;

      const font = `${style}${weight} ${size}px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
      ctx.font = font;
      const textWidth = this.measureCachedText(ctx, font, displayText);
      const hasCapitalSub =
        isHighlighted &&
        item.key === this.selectedKey &&
        Boolean(item.capital) &&
        this.capitalPin?.key !== item.key;
      const boxH = hasCapitalSub ? size + 16 : size + 6;
      const padX = 7;
      const padY = 4;

      const x0 = sx - textWidth * 0.5 - padX;
      const x1 = sx + textWidth * 0.5 + padX;
      let y0 = sy - boxH * 0.5 - padY;
      let y1 = sy + boxH * 0.5 + padY;

      // Keep highlighted country labels clear of the active capital pill
      if (isHighlighted && capitalPillBox) {
        const b = capitalPillBox;
        if (x0 < b[2] && x1 > b[0] && y0 < b[3] && y1 > b[1]) {
          const belowY = b[3] + boxH * 0.5 + padY + 2;
          const aboveY = b[1] - boxH * 0.5 - padY - 2;
          sy = belowY <= this.height - 20 ? belowY : Math.max(minLabelY, aboveY);
          y0 = sy - boxH * 0.5 - padY;
          y1 = sy + boxH * 0.5 + padY;
        }
      }

      // Skip if overlapping a higher-priority label (active selected/hovered always draws first!)
      if (!isHighlighted) {
        for (let i = 0; i < placed.length; i++) {
          const b = placed[i];
          if (x0 < b[2] && x1 > b[0] && y0 < b[3] && y1 > b[1]) {
            return;
          }
        }
      }
      placed.push([x0, y0, x1, y1]);

      const pal = this.getPalette();
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = isHighlighted ? 4.2 : 3.2;
      ctx.strokeStyle = pal.labelStroke;

      const fill = isHighlighted
        ? pal.labelHighlightFill
        : item.isTerritory
          ? pal.labelTerritoryFill
          : pal.labelFill;

      ctx.strokeText(displayText, sx, sy);
      ctx.fillStyle = fill;
      ctx.fillText(displayText, sx, sy);

      if (hasCapitalSub && item.capital) {
        ctx.font = '500 10.5px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.lineWidth = 3;
        ctx.strokeText(item.capital, sx, sy + size + 2);
        ctx.fillStyle = pal.labelCapitalFill;
        ctx.fillText(item.capital, sx, sy + size + 2);
      }
      ctx.restore();
    };

    if (this.showLabels) {
      // Pass 1: Selected & hovered items always get top priority
      const activeKeys = new Set<string>();
      if (this.selectedKey) activeKeys.add(this.selectedKey);
      if (this.hoveredKey) activeKeys.add(this.hoveredKey);

      if (activeKeys.size > 0) {
        for (let i = 0; i < this.labelItems.length; i++) {
          const item = this.labelItems[i];
          if (activeKeys.has(item.key)) {
            tryDraw(item, true);
          }
        }
      }

      // Pass 2: All remaining countries & notable territories ordered by area
      for (let i = 0; i < this.labelItems.length; i++) {
        const item = this.labelItems[i];
        if (activeKeys.has(item.key)) continue;
        tryDraw(item, false);
      }
    }

    // Pass 3: Cartographic water body labels (Oceans -> Major Seas -> Regional Seas)
    if (this.showWaterLabels) {
      const ctxWithTracking = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
      for (let i = 0; i < this.waterLabelItems.length; i++) {
        const item = this.waterLabelItems[i];
        if (this.hideSpoilerWaterLabels && item.spoilerInQuiz) continue;
        if (altitude > item.maxAlt) continue;

        const dot = item.normal.dot(this.labelCamDir);
        if (dot < minDot) continue;

        this.labelProjVec.copy(item.worldPos).project(this.camera);
        if (this.labelProjVec.z > 1) continue;

        const sx = this.labelProjVec.x * halfW + halfW;
        const sy = -this.labelProjVec.y * halfH + halfH;
        if (sx < 24 || sx > this.width - 24 || sy < minLabelY || sy > this.height - 20) continue;

        const limbAlpha = Math.max(0, Math.min(1, (dot - minDot) / fadeSpan));
        const zoomFade =
          item.tier === 'ocean'
            ? Math.max(0.28, Math.min(1, (altitude - 0.12) / 0.55))
            : Math.max(0, Math.min(1, (item.maxAlt - altitude) / 0.35 + 0.15));
        const baseOpacity = item.tier === 'ocean' ? 0.68 : item.tier === 'sea' ? 0.74 : 0.7;
        const alpha = Math.min(limbAlpha, zoomFade) * baseOpacity;
        if (alpha < 0.05) continue;

        const isOcean = item.tier === 'ocean';
        const fontSize = isOcean && this.width <= 640 ? 10.5 : item.fontSize;
        const lineHeight = fontSize + 4;
        const waterFont = `italic 500 ${fontSize}px Fraunces, Georgia, serif`;
        const tracking = isOcean ? '2.2px' : '0.4px';

        ctx.save();
        ctx.font = waterFont;
        if ('letterSpacing' in ctxWithTracking) {
          ctxWithTracking.letterSpacing = tracking;
        }

        let maxLineW = 0;
        for (const line of item.lines) {
          const w = this.measureCachedText(ctx, waterFont, line, tracking);
          if (w > maxLineW) maxLineW = w;
        }
        const totalH = item.lines.length * lineHeight;
        const padX = isOcean ? 12 : 8;
        const padY = 5;
        const x0 = sx - maxLineW * 0.5 - padX;
        const x1 = sx + maxLineW * 0.5 + padX;
        const y0 = sy - totalH * 0.5 - padY;
        const y1 = sy + totalH * 0.5 + padY;

        let overlaps = false;
        for (let j = 0; j < placed.length; j++) {
          const b = placed[j];
          if (x0 < b[2] && x1 > b[0] && y0 < b[3] && y1 > b[1]) {
            overlaps = true;
            break;
          }
        }
        if (overlaps) {
          ctx.restore();
          continue;
        }
        placed.push([x0, y0, x1, y1]);

        const waterPal = this.getPalette();
        ctx.globalAlpha = alpha;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';
        ctx.lineWidth = isOcean ? 2.6 : 2.4;
        ctx.strokeStyle = waterPal.waterStroke;
        ctx.fillStyle = isOcean ? waterPal.waterOceanFill : waterPal.waterSeaFill;

        const startY = sy - ((item.lines.length - 1) * lineHeight) * 0.5;
        for (let li = 0; li < item.lines.length; li++) {
          const ly = startY + li * lineHeight;
          ctx.strokeText(item.lines[li], sx, ly);
          ctx.fillText(item.lines[li], sx, ly);
        }
        ctx.restore();
      }
    }
  }

  public setCountryStates(states: Map<string, CountryState>): void {
    const prevStates = this.countryStates;
    const prevTargetKey = this.targetKey;
    const prevSelectedKey = this.selectedKey;

    const nextStates = new Map(states);
    let nextTargetKey: string | null = null;
    let nextSelectedKey: string | null = null;
    const changedKeys: string[] = [];

    for (const [key, st] of nextStates.entries()) {
      if (st === 'target') nextTargetKey = key;
      if (st === 'selected') nextSelectedKey = key;
      const prevSt = prevStates.get(key) ?? 'default';
      if (prevSt !== st) {
        changedKeys.push(key);
      }
    }

    for (const [key, prevSt] of prevStates.entries()) {
      if (!nextStates.has(key) && prevSt !== 'default') {
        changedKeys.push(key);
      }
    }

    const activeChanged =
      nextTargetKey !== prevTargetKey || nextSelectedKey !== prevSelectedKey;

    if (changedKeys.length === 0 && !activeChanged) {
      return;
    }

    this.countryStates = nextStates;
    this.targetKey = nextTargetKey;
    this.selectedKey = nextSelectedKey;

    if (changedKeys.length > 0) {
      const pal = this.getPalette();
      const now = performance.now();
      for (let i = 0; i < changedKeys.length; i++) {
        this.applyFeatureColor(changedKeys[i], pal, now);
      }
      (this.landGeometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    }

    if (activeChanged) {
      this.updateTargetOutline();
      // Keep hover outline in sync so it never Z-fights with target/selected outline
      this.updateHoverOutline();
    }

    let microChanged = activeChanged;
    if (!microChanged) {
      for (let i = 0; i < changedKeys.length; i++) {
        if (this.microstateIndexByKey.has(changedKeys[i])) {
          microChanged = true;
          break;
        }
      }
    }
    if (microChanged) {
      this.updateMicrostateColors();
    }

    this.requestRender();
  }

  public flashWrongCountry(key: string, durationMs = 750): void {
    const now = performance.now();
    const until = now + durationMs;
    this.wrongFlashes = this.wrongFlashes.filter((f) => f.key !== key);
    this.wrongFlashes.push({ key, until });
    this.applyFeatureColor(key, this.getPalette(), now);
    (this.landGeometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    this.requestRender();

    // Wake the zero-CPU idle loop right when the flash expires
    const timerId = window.setTimeout(() => {
      this.flashTimers.delete(timerId);
      if (!this.disposed) {
        this.requestRender();
      }
    }, Math.max(16, durationMs + 16));
    this.flashTimers.add(timerId);
  }

  public flyToCountry(countryId: string, durationMs = 780, zoomMultiplier = 1): void {
    const gf = this.dataset.featureByCountryId.get(countryId);
    if (!gf) return;
    const dist = Math.max(MIN_DISTANCE, Math.min(MAX_DISTANCE, gf.recommendedZoom * zoomMultiplier));
    this.flyTo(gf.focusCenter[0], gf.focusCenter[1], dist, durationMs);
  }

  public flyToFeatureKey(featureKey: string, durationMs = 780, zoomMultiplier = 1): void {
    const gf = this.dataset.featureByKey.get(featureKey);
    if (!gf) return;
    const dist = Math.max(MIN_DISTANCE, Math.min(MAX_DISTANCE, gf.recommendedZoom * zoomMultiplier));
    this.flyTo(gf.focusCenter[0], gf.focusCenter[1], dist, durationMs);
  }

  /**
   * Returns true if the feature's focus center is already comfortably facing the camera
   * and inside the visible screen safe-area (not behind the globe, horizon, or HUD bars).
   */
  public isFeatureInView(featureKey: string): boolean {
    const gf = this.dataset.featureByKey.get(featureKey);
    if (!gf) return false;

    const refLon = this.flyAnim ? this.flyAnim.toLon : this.camLon;
    const refLat = this.flyAnim ? this.flyAnim.toLat : this.camLat;
    const refDist = this.flyAnim ? this.flyAnim.toDist : this.camDist;

    const pt = lonLatToVec3(gf.focusCenter[0], gf.focusCenter[1], 1.0014);
    const camPos = lonLatToVec3(refLon, refLat, refDist);

    // 1. Must be comfortably on the front-facing hemisphere (well clear of the horizon limb)
    const ptDir = pt.clone().normalize();
    const camDir = camPos.clone().normalize();
    const horizonCos = 1.0 / Math.max(1.01, refDist);
    const minVisibleCos = Math.min(0.95, horizonCos + 0.16);
    if (ptDir.dot(camDir) < minVisibleCos) {
      return false;
    }

    // 2. Must project inside the unobstructed viewport safe area (leaving room for top/bottom HUD)
    this.tmpTestCam.copy(this.camera);
    this.tmpTestCam.position.copy(camPos);
    this.tmpTestCam.lookAt(0, 0, 0);
    this.tmpTestCam.updateMatrixWorld();
    const ndc = pt.project(this.tmpTestCam);

    return (
      ndc.z >= -1 &&
      ndc.z <= 1 &&
      Math.abs(ndc.x) <= 0.78 &&
      ndc.y >= -0.7 &&
      ndc.y <= 0.66
    );
  }

  /**
   * Gently pan the globe to a feature ONLY if it is currently out of view,
   * preserving the user's current zoom level so their view never unexpectedly jumps.
   */
  public panToFeatureIfOutOfView(featureKey: string, durationMs = 620): void {
    const gf = this.dataset.featureByKey.get(featureKey);
    if (!gf) return;
    if (this.isFeatureInView(featureKey)) return;
    const keepDist = this.flyAnim ? this.flyAnim.toDist : this.camDist;
    this.flyTo(gf.focusCenter[0], gf.focusCenter[1], keepDist, durationMs);
  }

  public flyTo(lon: number, lat: number, distance = this.camDist, durationMs = 750): void {
    this.velLonPerSec = 0;
    this.velLatPerSec = 0;
    const wrappedLon = wrapLon(lon);
    const clampedLat = Math.max(-MAX_LAT, Math.min(MAX_LAT, lat));
    const clampedDist = Math.max(MIN_DISTANCE, Math.min(MAX_DISTANCE, distance));
    this.targetLon = wrappedLon;
    this.targetLat = clampedLat;
    this.targetLogAlt = Math.log(Math.max(MIN_ALTITUDE, clampedDist - 1.0));
    this.flyAnim = {
      startTime: performance.now(),
      duration: Math.max(120, durationMs),
      fromLon: this.camLon,
      fromLat: this.camLat,
      fromDist: this.camDist,
      toLon: wrappedLon,
      toLat: clampedLat,
      toDist: clampedDist,
    };
    this.requestRender();
  }

  public zoomBy(deltaFactor: number): void {
    this.flyAnim = null;
    // Apply factor cleanly in altitude space so zooming in/out feels consistent at every depth
    const nextLogAlt = this.targetLogAlt + Math.log(deltaFactor);
    this.targetLogAlt = Math.max(MIN_LOG_ALT, Math.min(MAX_LOG_ALT, nextLogAlt));
    this.requestRender();
  }

  public resetView(): void {
    this.flyTo(15, 22, DEFAULT_DISTANCE, 700);
  }

  private getEffectiveColorHex(
    gf: GlobeFeature,
    pal: GlobeThemePalette,
    now: number,
  ): number {
    for (let i = 0; i < this.wrongFlashes.length; i++) {
      const f = this.wrongFlashes[i];
      if (f.key === gf.key && f.until > now) {
        return pal.wrong;
      }
    }

    const state = this.countryStates.get(gf.key) ?? 'default';

    if (state === 'target') return pal.target;
    if (state === 'selected') return pal.selected;
    if (state === 'correct') return pal.correct;
    if (state === 'correct2') return pal.correct2;
    if (state === 'correct3') return pal.correct3;
    if (state === 'familiar') return pal.familiar;
    if (state === 'missed') return pal.missed;
    if (state === 'wrong') return pal.wrong;

    // Hover highlight for interactive sovereign countries and notable territories
    if (this.hoveredKey === gf.key && (gf.countryId !== null || gf.territoryInfo !== undefined)) {
      return pal.hover;
    }

    if (state === 'dimmed') return pal.dimmed;
    if (gf.countryId === null) return pal.territory;

    const shadeIdx = hashKey(gf.key) % pal.landBase.length;
    return pal.landBase[shadeIdx];
  }

  private applyFeatureColor(
    key: string,
    pal = this.getPalette(),
    now = performance.now(),
  ): void {
    const gf = this.dataset.featureByKey.get(key);
    const range = this.landRanges.get(key);
    if (!gf || !range) return;

    const hex = this.getEffectiveColorHex(gf, pal, now);
    this.tmpColor.setHex(hex);
    const attr = this.landGeometry.attributes.color as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    const end = range.start + range.count;
    for (let i = range.start; i < end; i++) {
      const idx = i * 3;
      arr[idx] = this.tmpColor.r;
      arr[idx + 1] = this.tmpColor.g;
      arr[idx + 2] = this.tmpColor.b;
    }
  }

  private recolorAllCountries(): void {
    const pal = this.getPalette();
    const now = performance.now();
    for (let i = 0; i < this.dataset.features.length; i++) {
      this.applyFeatureColor(this.dataset.features[i].key, pal, now);
    }
    (this.landGeometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  }

  private getFeatureOutlinePositions(gf: GlobeFeature): Float32Array {
    let cached = this.outlinePositionsCache.get(gf.key);
    if (!cached) {
      cached = buildFeatureOutlinePositions(gf.feature.geometry, HIGHLIGHT_BORDER_RADIUS);
      this.outlinePositionsCache.set(gf.key, cached);
    }
    return cached;
  }

  private updateHoverOutline(): void {
    if (this.hoverOutline) {
      this.globeGroup.remove(this.hoverOutline);
      this.hoverOutline.geometry.dispose();
      this.hoverOutline = null;
    }
    if (!this.hoveredKey || this.hoveredKey === this.targetKey || this.hoveredKey === this.selectedKey) {
      return;
    }
    const gf = this.dataset.featureByKey.get(this.hoveredKey);
    if (!gf || (!gf.countryId && !gf.territoryInfo)) return;

    const positions = this.getFeatureOutlinePositions(gf);
    if (positions.length < 6) return;
    const geo = new LineSegmentsGeometry();
    geo.setPositions(positions);
    this.hoverOutline = new LineSegments2(geo, this.hoverOutlineMat);
    this.hoverOutline.renderOrder = RENDER_ORDER.HOVER_OUTLINE;
    freezeStaticMatrix(this.hoverOutline);
    this.globeGroup.add(this.hoverOutline);
  }

  private updateTargetOutline(): void {
    if (this.targetOutline) {
      this.globeGroup.remove(this.targetOutline);
      this.targetOutline.geometry.dispose();
      this.targetOutline = null;
    }

    const activeKey = this.targetKey ?? this.selectedKey;
    const pal = this.getPalette();
    this.targetOutlineMat.color.setHex(
      this.targetKey ? pal.highlightTarget : pal.highlightSelected,
    );

    if (!activeKey) {
      return;
    }

    const gf = this.dataset.featureByKey.get(activeKey);
    if (!gf) return;

    const positions = this.getFeatureOutlinePositions(gf);
    if (positions.length >= 6) {
      const geo = new LineSegmentsGeometry();
      geo.setPositions(positions);
      this.targetOutline = new LineSegments2(geo, this.targetOutlineMat);
      this.targetOutline.renderOrder = RENDER_ORDER.TARGET_OUTLINE;
      freezeStaticMatrix(this.targetOutline);
      this.globeGroup.add(this.targetOutline);
    }
  }

  private updateMicrostateColors(): void {
    const pal = this.getPalette();
    const count = this.microstateKeys.length;
    for (let i = 0; i < count; i++) {
      const key = this.microstateKeys[i];
      const state = this.countryStates.get(key) ?? 'default';
      const isHovered = this.hoveredKey === key;

      let hex = pal.microRing;
      let visible = this.showMicrostateDots;

      if (state === 'target') {
        hex = pal.microRingTarget;
        visible = true;
      } else if (state === 'correct') {
        hex = pal.correct;
        visible = true;
      } else if (state === 'correct2') {
        hex = pal.correct2;
        visible = true;
      } else if (state === 'correct3') {
        hex = pal.correct3;
        visible = true;
      } else if (state === 'familiar') {
        hex = pal.familiar;
        visible = true;
      } else if (state === 'missed') {
        hex = pal.missed;
        visible = true;
      } else if (state === 'selected') {
        hex = pal.selected;
        visible = true;
      } else if (state === 'dimmed') {
        visible = false;
      } else if (isHovered) {
        hex = pal.highlightHover;
        visible = true;
      }

      this.microstateVisible[i] = visible;
      this.tmpColor.setHex(hex);
      this.microstateInstancedMesh.setColorAt(i, this.tmpColor);
    }

    if (this.microstateInstancedMesh.instanceColor) {
      this.microstateInstancedMesh.instanceColor.needsUpdate = true;
    }
    this.microstateTransformsDirty = true;
  }

  private syncMicrostateTransforms(zoomT: number): void {
    if (!this.microstateTransformsDirty && Math.abs(zoomT - this.lastMicroZoomT) <= 0.001) {
      return;
    }
    this.lastMicroZoomT = zoomT;
    this.microstateTransformsDirty = false;

    const ringScale = 0.0032 + Math.pow(zoomT, 1.35) * 0.0115;
    const count = this.microstateKeys.length;
    for (let i = 0; i < count; i++) {
      if (!this.microstateVisible[i]) {
        this.tmpScale.setScalar(0);
      } else {
        const key = this.microstateKeys[i];
        const isActive =
          key === this.targetKey || key === this.hoveredKey || key === this.selectedKey;
        this.tmpScale.setScalar(isActive ? ringScale * 1.4 : ringScale);
      }
      this.tmpMatrix.compose(this.microstateBasePos[i], this.microstateBaseQuat[i], this.tmpScale);
      this.microstateInstancedMesh.setMatrixAt(i, this.tmpMatrix);
    }
    this.microstateInstancedMesh.instanceMatrix.needsUpdate = true;
  }

  private updateCameraPosition(): void {
    lonLatToVec3(this.camLon, this.camLat, this.camDist, this.camera.position);
    this.camera.lookAt(0, 0, 0);

    // Dynamically adapt camera.near to maximize depth-buffer precision at every zoom depth
    const desiredNear = Math.max(0.03, (this.camDist - 1.0) * 0.2);
    if (Math.abs(this.camera.near - desiredNear) > 0.005) {
      this.camera.near = desiredNear;
      this.camera.updateProjectionMatrix();
    }

    // Dynamically tune border thickness and microstate ring scale smoothly in log-altitude space
    const zoomT = Math.max(
      0,
      Math.min(1, (this.curLogAlt - MIN_LOG_ALT) / (MAX_LOG_ALT - MIN_LOG_ALT)),
    );
    this.internalBorderMat.linewidth = 2.2 - zoomT * 0.85;
    this.coastBorderMat.linewidth = 1.7 - zoomT * 0.55;

    this.syncMicrostateTransforms(zoomT);

    if (this.capitalPinGroup) {
      const pinScale = 0.0046 + Math.pow(zoomT, 1.25) * 0.011;
      this.capitalPinGroup.scale.setScalar(pinScale);
    }
  }

  private pickAtClientCoords(
    clientX: number,
    clientY: number,
    isTouch = false,
  ): GlobeFeature | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    if (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    ) {
      return null;
    }

    this.pickNdc.set(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    );

    this.raycaster.setFromCamera(this.pickNdc, this.camera);
    const hit = this.raycaster.ray.intersectSphere(this.pickSphere, this.rayHit);
    if (!hit) return null;

    const [lon, lat] = vec3ToLonLat(this.rayHit);
    // Forgiving microstate click radius scales with zoom (slightly more forgiving for fingertip taps)
    const zoomT = Math.max(0, Math.min(1, (this.camDist - MIN_DISTANCE) / (MAX_DISTANCE - MIN_DISTANCE)));
    const microToleranceDeg = (0.45 + zoomT * 1.35) * (isTouch ? 1.38 : 1.0);
    return pickGlobeFeature(this.dataset, lon, lat, microToleranceDeg);
  }

  private setHoveredFeature(feature: GlobeFeature | null, clientX: number, clientY: number): void {
    const nextKey = feature ? feature.key : null;
    const changed = nextKey !== this.hoveredKey;
    if (changed) {
      const prevKey = this.hoveredKey;
      this.hoveredKey = nextKey;

      const pal = this.getPalette();
      const now = performance.now();
      if (prevKey) this.applyFeatureColor(prevKey, pal, now);
      if (nextKey) this.applyFeatureColor(nextKey, pal, now);
      (this.landGeometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;

      this.updateHoverOutline();
      this.updateMicrostateColors();
      this.requestRender();
      this.renderer.domElement.style.cursor =
        feature && (feature.countryId || feature.territoryInfo)
          ? 'pointer'
          : this.isDragging
            ? 'grabbing'
            : 'grab';
    }

    if (changed || feature !== null) {
      this.callbacks.onHoverChange?.({ feature, clientX, clientY });
    }
  }

  private bindEvents(): void {
    const dom = this.renderer.domElement;
    dom.style.touchAction = 'none';
    dom.style.cursor = 'grab';

    dom.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('pointercancel', this.onPointerCancel);
    window.addEventListener('blur', this.onWindowBlur);
    dom.addEventListener('pointerleave', this.onPointerLeave);
    dom.addEventListener('wheel', this.onWheel, { passive: false });
    dom.addEventListener('webglcontextlost', this.onContextLost, false);
    dom.addEventListener('webglcontextrestored', this.onContextRestored, false);
  }

  private onContextLost = (e: Event): void => {
    e.preventDefault();
    this.contextLost = true;
    this.pendingHoverPick = false;
    this.isLoopActive = false;
    if (this.animFrameId !== 0) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = 0;
    }
  };

  private onContextRestored = (): void => {
    this.contextLost = false;
    this.lastFrameTime = performance.now();
    this.requestRender();
  };

  private onWindowBlur = (): void => {
    this.activePointers.clear();
    this.isDragging = false;
    this.dragMoved = false;
    this.pendingHoverPick = false;
    this.velLonPerSec = 0;
    this.velLatPerSec = 0;
    this.renderer.domElement.style.cursor = 'grab';
    if (this.hoveredKey !== null) {
      this.setHoveredFeature(null, this.lastHoverClientX, this.lastHoverClientY);
    }
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // Two-finger pinch start
    if (this.activePointers.size === 2) {
      const pts = [...this.activePointers.values()];
      this.pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      this.pinchStartCamDist = 1.0 + Math.exp(this.targetLogAlt);
      this.isDragging = false;
      this.dragMoved = true;
      this.flyAnim = null;
      this.velLonPerSec = 0;
      this.velLatPerSec = 0;
      return;
    }

    // Guard 3+ pointers so extra fingers never reset dragMoved or jump the camera
    if (this.activePointers.size > 2) {
      this.isDragging = false;
      this.dragMoved = true;
      return;
    }

    this.isDragging = true;
    this.dragMoved = false;
    this.pendingHoverPick = false;
    this.flyAnim = null;
    this.velLonPerSec = 0;
    this.velLatPerSec = 0;
    this.targetLon = this.camLon;
    this.targetLat = this.camLat;
    this.lastDragMoveTime = performance.now();
    this.pointerDownX = e.clientX;
    this.pointerDownY = e.clientY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.renderer.domElement.style.cursor = 'grabbing';
  };

  private onPointerMove = (e: PointerEvent): void => {
    this.lastHoverClientX = e.clientX;
    this.lastHoverClientY = e.clientY;

    if (this.activePointers.has(e.pointerId)) {
      this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    // Ignore 3+ simultaneous touch points to avoid camera jumps
    if (this.activePointers.size > 2) {
      return;
    }

    // Two-finger pinch zoom (smooth in log-altitude space)
    if (this.activePointers.size === 2) {
      const pts = [...this.activePointers.values()];
      const curDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (this.pinchStartDist > 10 && curDist > 10) {
        const startAlt = Math.max(MIN_ALTITUDE, this.pinchStartCamDist - 1.0);
        const nextAlt = startAlt * (this.pinchStartDist / curDist);
        this.targetLogAlt = Math.max(MIN_LOG_ALT, Math.min(MAX_LOG_ALT, Math.log(nextAlt)));
        this.requestRender();
      }
      return;
    }

    if (this.isDragging) {
      this.requestRender();
      const now = performance.now();
      const eventDt = Math.max(0.004, Math.min(0.05, (now - this.lastDragMoveTime) / 1000));
      this.lastDragMoveTime = now;

      const dx = e.clientX - this.lastPointerX;
      const dy = e.clientY - this.lastPointerY;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;

      const dragThresh = e.pointerType === 'touch' ? 10 : 5;
      if (Math.hypot(e.clientX - this.pointerDownX, e.clientY - this.pointerDownY) > dragThresh) {
        this.dragMoved = true;
      }

      // Exact surface-locked degrees-per-pixel based on camera altitude & current adaptive FOV:
      // keeps dragging silky 1:1 under your cursor/finger even when zoomed into microstates!
      const altitude = Math.max(MIN_ALTITUDE, this.camDist - 1.0);
      const tanHalfFov = Math.tan((this.camera.fov * 0.5) * DEG2RAD);
      const degPerPx = ((2 * tanHalfFov * altitude * RAD2DEG) / Math.max(300, this.height)) * 1.12;
      const cosLat = Math.max(0.28, Math.cos(this.targetLat * DEG2RAD));

      const dLon = (-dx * degPerPx) / cosLat;
      const dLat = dy * degPerPx;

      this.targetLon = wrapLon(this.targetLon + dLon);
      this.targetLat = Math.max(-MAX_LAT, Math.min(MAX_LAT, this.targetLat + dLat));

      // Smoothly track release velocity in deg/sec (frame-rate independent!)
      const instVelLon = dLon / eventDt;
      const instVelLat = dLat / eventDt;
      this.velLonPerSec = this.velLonPerSec * 0.45 + instVelLon * 0.55;
      this.velLatPerSec = this.velLatPerSec * 0.45 + instVelLat * 0.55;
      return;
    }

    // Skip hover raycasting for touch pointers so tooltips don't stick after tapping
    if (e.pointerType === 'touch') return;

    // Never pick through overlays, modals, or HUD controls sitting above the WebGL canvas
    if (this.activePointers.size === 0) {
      if (e.target !== this.renderer.domElement) {
        this.pendingHoverPick = false;
        if (this.hoveredKey !== null) {
          this.setHoveredFeature(null, e.clientX, e.clientY);
        }
        return;
      }

      // Coalesce high-polling-rate mousemove hover picks to once per animation frame
      this.pendingHoverX = e.clientX;
      this.pendingHoverY = e.clientY;
      this.pendingHoverPick = true;
      this.scheduleNextFrame();
    }
  };

  private onPointerUp = (e: PointerEvent): void => {
    const wasTracked = this.activePointers.delete(e.pointerId);
    if (!wasTracked && !this.isDragging) return;

    // Transitioning 3+ -> 2 fingers: re-anchor pinch smoothly without jumping
    if (this.activePointers.size === 2) {
      const pts = [...this.activePointers.values()];
      this.pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      this.pinchStartCamDist = 1.0 + Math.exp(this.targetLogAlt);
      this.isDragging = false;
      this.dragMoved = true;
      return;
    }

    // Transitioning 2 -> 1 finger: restore panning seamlessly with synced targets
    if (this.activePointers.size === 1) {
      const remaining = [...this.activePointers.values()][0];
      this.lastPointerX = remaining.x;
      this.lastPointerY = remaining.y;
      this.targetLon = this.camLon;
      this.targetLat = this.camLat;
      this.velLonPerSec = 0;
      this.velLatPerSec = 0;
      this.lastDragMoveTime = performance.now();
      this.isDragging = true;
      this.dragMoved = true;
      return;
    }

    if (this.activePointers.size > 2) return;

    if (!this.isDragging) return;
    this.isDragging = false;
    this.renderer.domElement.style.cursor = this.hoveredKey ? 'pointer' : 'grab';

    // If pointer paused briefly before release, zero out residual velocity so it stops cleanly
    if (performance.now() - this.lastDragMoveTime > 70) {
      this.velLonPerSec = 0;
      this.velLatPerSec = 0;
    } else {
      // Gently dampen flick velocity when zoomed in tight for precision
      const altFactor = Math.min(1, Math.max(0.35, (this.camDist - 1.0) / 1.0));
      this.velLonPerSec *= 0.72 * altFactor;
      this.velLatPerSec *= 0.72 * altFactor;
      if (Math.abs(this.velLonPerSec) > 0.08 || Math.abs(this.velLatPerSec) > 0.08) {
        this.scheduleNextFrame();
      }
    }

    if (!this.dragMoved) {
      const hit = this.pickAtClientCoords(e.clientX, e.clientY, e.pointerType === 'touch');
      if (hit) {
        this.callbacks.onCountryClick?.(hit);
      }
    }
  };

  private onPointerCancel = (e: PointerEvent): void => {
    this.activePointers.delete(e.pointerId);

    if (this.activePointers.size === 2) {
      const pts = [...this.activePointers.values()];
      this.pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      this.pinchStartCamDist = 1.0 + Math.exp(this.targetLogAlt);
      this.isDragging = false;
      this.dragMoved = true;
      return;
    }

    if (this.activePointers.size === 1) {
      const remaining = [...this.activePointers.values()][0];
      this.lastPointerX = remaining.x;
      this.lastPointerY = remaining.y;
      this.targetLon = this.camLon;
      this.targetLat = this.camLat;
      this.velLonPerSec = 0;
      this.velLatPerSec = 0;
      this.lastDragMoveTime = performance.now();
      this.isDragging = true;
      this.dragMoved = true;
      return;
    }

    if (this.activePointers.size === 0) {
      this.isDragging = false;
      this.dragMoved = true;
      this.velLonPerSec = 0;
      this.velLatPerSec = 0;
      this.renderer.domElement.style.cursor = this.hoveredKey ? 'pointer' : 'grab';
    }
  };

  private onPointerLeave = (): void => {
    this.pendingHoverPick = false;
    if (!this.isDragging && this.hoveredKey !== null) {
      this.setHoveredFeature(null, this.lastHoverClientX, this.lastHoverClientY);
    }
  };

  private onWheel = (e: WheelEvent): void => {
    e.preventDefault();
    this.flyAnim = null;

    // Normalize wheel delta across mouse wheels (line/page mode) and macOS trackpads (pixel/pinch)
    let deltaPx = e.deltaY;
    if (e.deltaMode === 1) {
      deltaPx *= 18;
    } else if (e.deltaMode === 2) {
      deltaPx *= 120;
    }

    // Logarithmic altitude zoom: constant perceived zoom smoothness from orbit down to microstates!
    const scale = e.ctrlKey ? 0.0085 : 0.0017;
    const logStep = Math.max(-0.24, Math.min(0.24, deltaPx * scale));
    this.targetLogAlt = Math.max(MIN_LOG_ALT, Math.min(MAX_LOG_ALT, this.targetLogAlt + logStep));
    this.requestRender();
  };

  public setViewportInsets(insets: ViewportKeyboardInsets): void {
    const nextKbOpen = Boolean(insets.kbOpen);
    const nextKbBottom = Math.max(0, Math.round(insets.kbBottom));
    const nextVvTop = Math.max(0, Math.round(insets.vvOffsetTop));
    if (
      this.viewportInsets.kbOpen === nextKbOpen &&
      this.viewportInsets.kbBottom === nextKbBottom &&
      this.viewportInsets.vvOffsetTop === nextVvTop
    ) {
      return;
    }
    this.viewportInsets = {
      kbOpen: nextKbOpen,
      kbBottom: nextKbBottom,
      vvOffsetTop: nextVvTop,
    };
    this.applyCameraProjection();
    this.requestRender();
  }

  private applyCameraProjection(): void {
    this.camera.fov = computeAdaptiveFov(this.width, this.height);
    this.camera.aspect = this.width / this.height;
    this.camera.near = Math.max(0.03, (this.camDist - 1.0) * 0.2);
    const viewOffsetY = computeCameraViewOffsetY(this.width, this.height, this.viewportInsets);
    if (viewOffsetY !== 0) {
      this.camera.setViewOffset(this.width, this.height, 0, viewOffsetY, this.width, this.height);
    } else {
      this.camera.clearViewOffset();
    }
    this.camera.updateProjectionMatrix();
  }

  private handleResize(): void {
    if (this.disposed) return;
    this.width = Math.max(1, this.container.clientWidth);
    this.height = Math.max(1, this.container.clientHeight);

    this.applyCameraProjection();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(this.width, this.height);
    this.syncLabelCanvasSize();

    this.internalBorderMat.resolution.set(this.width, this.height);
    this.coastBorderMat.resolution.set(this.width, this.height);
    this.hoverOutlineMat.resolution.set(this.width, this.height);
    this.targetOutlineMat.resolution.set(this.width, this.height);
    if (this.activeArc) {
      this.activeArc.mat.resolution.set(this.width, this.height);
    }
    this.requestRender();
  }

  private animate = (): void => {
    this.animFrameId = 0;
    if (this.disposed || this.contextLost) {
      this.isLoopActive = false;
      return;
    }

    // Process coalesced hover picking at most once per animation frame
    if (this.pendingHoverPick) {
      this.pendingHoverPick = false;
      if (!this.isDragging && this.activePointers.size === 0) {
        const hit = this.pickAtClientCoords(this.pendingHoverX, this.pendingHoverY, false);
        this.setHoveredFeature(hit, this.pendingHoverX, this.pendingHoverY);
      }
    }

    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0, (now - this.lastFrameTime) / 1000));
    this.lastFrameTime = now;

    // Skip all WebGL & 2D label canvas work when completely idle (saves GPU & battery)
    if (!this.needsRender && !this.hasActiveMotion()) {
      this.isLoopActive = false;
      return;
    }

    this.isLoopActive = true;

    // Update / expire animated wrong-guess great-circle arc (smooth draw-on + graceful fade-out)
    if (this.activeArc) {
      const arcT = (now - this.activeArc.startTime) / this.activeArc.duration;
      if (arcT >= 1) {
        this.clearDistanceArc();
        this.needsRender = true;
      } else {
        const drawT = Math.min(1, arcT / 0.28);
        const visibleSegs = Math.max(
          1,
          Math.min(
            this.activeArc.totalSegments,
            Math.ceil(easeOutCubic(drawT) * this.activeArc.totalSegments),
          ),
        );
        this.activeArc.mesh.geometry.instanceCount = visibleSegs;
        const fadeT = Math.max(0, (arcT - 0.35) / 0.65);
        this.activeArc.mat.opacity = Math.max(0, 0.92 * (1 - Math.pow(fadeT, 1.8)));
        this.needsRender = true;
      }
    }

    // Expire any temporary wrong-click red flashes
    if (this.wrongFlashes.length > 0) {
      let dirty = false;
      const remaining: WrongFlash[] = [];
      const pal = this.getPalette();
      for (let i = 0; i < this.wrongFlashes.length; i++) {
        const flash = this.wrongFlashes[i];
        if (flash.until <= now) {
          this.applyFeatureColor(flash.key, pal, now);
          dirty = true;
        } else {
          remaining.push(flash);
        }
      }
      if (dirty) {
        this.wrongFlashes = remaining;
        (this.landGeometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
        this.needsRender = true;
      }
    }

    // Handle smooth fly-to camera animation (easeInOutCubic + subtle mid-flight altitude arc)
    if (this.flyAnim) {
      const elapsed = now - this.flyAnim.startTime;
      const t = Math.min(1, elapsed / this.flyAnim.duration);
      const e = easeInOutCubic(t);
      const dLon = normalizeLonDelta(this.flyAnim.fromLon, this.flyAnim.toLon);
      const dLat = this.flyAnim.toLat - this.flyAnim.fromLat;
      this.camLon = wrapLon(this.flyAnim.fromLon + dLon * e);
      this.camLat = this.flyAnim.fromLat + dLat * e;
      this.targetLon = this.camLon;
      this.targetLat = this.camLat;

      // Interpolate altitude in log space with a subtle mid-flight altitude arc on longer hops
      const fromLog = Math.log(Math.max(MIN_ALTITUDE, this.flyAnim.fromDist - 1.0));
      const toLog = Math.log(Math.max(MIN_ALTITUDE, this.flyAnim.toDist - 1.0));
      const angDeg = Math.hypot(dLon, dLat);
      const arcLift =
        angDeg > 18
          ? Math.min(0.38, ((angDeg - 18) / 145) * 0.38) * Math.sin(t * Math.PI)
          : 0;
      this.curLogAlt = Math.min(MAX_LOG_ALT, fromLog + (toLog - fromLog) * e + arcLift);
      this.targetLogAlt = this.curLogAlt;
      this.camDist = 1.0 + Math.exp(this.curLogAlt);

      if (t >= 1) {
        this.flyAnim = null;
      }
    } else {
      // Smooth drag tracking + frame-rate-independent inertial damping
      if (this.isDragging) {
        const dragAlpha = 1 - Math.exp(-28 * dt);
        const dLon = normalizeLonDelta(this.camLon, this.targetLon);
        this.camLon = wrapLon(this.camLon + dLon * dragAlpha);
        this.camLat += (this.targetLat - this.camLat) * dragAlpha;
      } else {
        if (Math.abs(this.velLonPerSec) > 0.08 || Math.abs(this.velLatPerSec) > 0.08) {
          this.targetLon = wrapLon(this.targetLon + this.velLonPerSec * dt);
          const nextLat = this.targetLat + this.velLatPerSec * dt;
          if (nextLat >= MAX_LAT) {
            this.targetLat = MAX_LAT;
            if (this.velLatPerSec > 0) this.velLatPerSec = 0;
          } else if (nextLat <= -MAX_LAT) {
            this.targetLat = -MAX_LAT;
            if (this.velLatPerSec < 0) this.velLatPerSec = 0;
          } else {
            this.targetLat = nextLat;
          }
          const decay = Math.exp(-6.5 * dt);
          this.velLonPerSec *= decay;
          this.velLatPerSec *= decay;
        } else if (this.autoRotate) {
          this.targetLon = wrapLon(this.targetLon + dt * 4.5);
        }

        const settleAlpha = 1 - Math.exp(-18 * dt);
        const dLon = normalizeLonDelta(this.camLon, this.targetLon);
        this.camLon = wrapLon(this.camLon + dLon * settleAlpha);
        this.camLat += (this.targetLat - this.camLat) * settleAlpha;
      }

      // Smooth frame-rate-independent logarithmic zoom interpolation
      const prevDist = this.camDist;
      const zoomAlpha = 1 - Math.exp(-10.5 * dt);
      this.curLogAlt += (this.targetLogAlt - this.curLogAlt) * zoomAlpha;
      this.camDist = 1.0 + Math.exp(this.curLogAlt);
      if (Math.abs(this.camDist - prevDist) > 0.0005) {
        this.callbacks.onZoomChange?.(this.camDist);
      }
    }

    this.updateCameraPosition();
    this.renderer.render(this.scene, this.camera);
    this.renderLabels();
    this.renderFrameCount += 1;
    this.needsRender = false;

    // Sleep at 0% CPU when completely idle; only schedule next rAF while motion or work remains
    if (this.needsRender || this.hasActiveMotion() || this.pendingHoverPick) {
      this.scheduleNextFrame();
    } else {
      this.isLoopActive = false;
    }
  };

  public dispose(): void {
    this.disposed = true;
    this.isLoopActive = false;
    if (this.animFrameId !== 0) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = 0;
    }
    for (const timerId of this.flashTimers) {
      window.clearTimeout(timerId);
    }
    this.flashTimers.clear();

    this.resizeObserver.disconnect();
    this.clearDistanceArc();
    this.setCapitalPin(null);

    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('pointercancel', this.onPointerCancel);
    window.removeEventListener('blur', this.onWindowBlur);
    dom.removeEventListener('pointerleave', this.onPointerLeave);
    dom.removeEventListener('wheel', this.onWheel);
    dom.removeEventListener('webglcontextlost', this.onContextLost, false);
    dom.removeEventListener('webglcontextrestored', this.onContextRestored, false);

    // Explicitly free all GPU geometries, materials, and textures to prevent WebGL leaks
    const disposedGeos = new Set<THREE.BufferGeometry>();
    const disposedMats = new Set<THREE.Material>();
    this.scene.traverse((obj) => {
      const renderable = obj as THREE.Mesh | THREE.Line | THREE.Points;
      if (renderable.geometry && !disposedGeos.has(renderable.geometry)) {
        renderable.geometry.dispose();
        disposedGeos.add(renderable.geometry);
      }
      if (renderable.material) {
        const mats = Array.isArray(renderable.material)
          ? renderable.material
          : [renderable.material];
        for (const m of mats) {
          if (!disposedMats.has(m)) {
            m.dispose();
            disposedMats.add(m);
          }
        }
      }
    });
    this.hoverOutlineMat.dispose();
    this.targetOutlineMat.dispose();
    if (this.starTexture) {
      this.starTexture.dispose();
      this.starTexture = null;
    }
    this.textWidthCache.clear();

    this.renderer.dispose();
    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
    if (this.labelCanvas.parentNode === this.container) {
      this.container.removeChild(this.labelCanvas);
    }
  }
}
