import * as THREE from 'three';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { COUNTRY_BY_ID } from '../data/countries';
import { WATER_BODY_LABELS, type WaterBodyTier } from '../data/waterBodies';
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
  type VertexRange,
} from './sphericalMesh';

export type GlobeTheme = 'oceanic' | 'midnight';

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
}

const PALETTES: Record<GlobeTheme, GlobeThemePalette> = {
  oceanic: {
    bg: '#07111e',
    oceanDeep: 0x0f2d4a,
    oceanRim: 0x1d527d,
    atmosphere: 0x5ab0ff,
    atmosphereOpacity: 0.42,
    graticule: 0x7cb5e8,
    graticuleOpacity: 0.11,
    graticuleMajor: 0x9cd0ff,
    graticuleMajorOpacity: 0.22,
    // Subtle multi-tone warm cartographic parchment shades for instant border readability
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
  },
  midnight: {
    bg: '#040812',
    oceanDeep: 0x091628,
    oceanRim: 0x143356,
    atmosphere: 0x38bdf8,
    atmosphereOpacity: 0.38,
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

/** Compute aspect-aware vertical FOV so portrait phones frame the whole globe cleanly without side clipping */
function computeAdaptiveFov(width: number, height: number): number {
  const aspect = width / Math.max(1, height);
  if (aspect >= 0.92) return BASE_FOV_DEG;
  const effectiveAspect = Math.max(0.52, aspect);
  return Math.min(68, 2 * Math.atan(BASE_TAN_HALF_FOV / effectiveAspect) * RAD2DEG);
}

/** Shift the globe's optical center downward on mobile/narrow viewports to stay clear of the top HUD */
function computeVerticalOffsetPx(width: number, height: number): number {
  if (width <= 640) {
    return Math.round(Math.min(92, Math.max(52, height * 0.088)));
  }
  if (width <= 960) {
    return Math.round(Math.min(54, Math.max(28, height * 0.052)));
  }
  return 0;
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

function normalizeLonDelta(from: number, to: number): number {
  let d = ((to - from + 540) % 360) - 180;
  if (d < -180) d += 360;
  return d;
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

  // Microstate rings
  private microstateRings = new Map<string, { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; feature: GlobeFeature }>();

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
  private showMicrostateDots = true;
  private showLabels = false;
  private showWaterLabels = true;
  private hideSpoilerWaterLabels = false;

  // HiDPI 2D cartographic label overlay (frame-locked to WebGL render)
  private labelCanvas: HTMLCanvasElement;
  private labelCtx: CanvasRenderingContext2D | null;
  private labelItems: LabelItem[] = [];
  private waterLabelItems: WaterLabelItem[] = [];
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

  // Raycaster & reusable scratch objects (zero per-frame heap allocations)
  private raycaster = new THREE.Raycaster();
  private pickSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1.0014);
  private rayHit = new THREE.Vector3();
  private pickNdc = new THREE.Vector2();
  private tmpColor = new THREE.Color();
  private tmpTestCam = new THREE.PerspectiveCamera();

  // On-demand rendering dirty tracking (saves GPU & battery when idle)
  private needsRender = true;
  private renderFrameCount = 0;

  private animFrameId = 0;
  private resizeObserver: ResizeObserver;
  private disposed = false;
  private width = 1;
  private height = 1;
  private lastFrameTime = performance.now();

  constructor(container: HTMLElement, callbacks: GlobeEngineCallbacks = {}) {
    this.container = container;
    this.callbacks = callbacks;
    this.dataset = getWorldGeoDataset();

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
    this.renderer.toneMappingExposure = 1.08;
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
    this.camera = new THREE.PerspectiveCamera(
      computeAdaptiveFov(this.width, this.height),
      this.width / this.height,
      0.03,
      30,
    );
    this.applyCameraProjection();
    this.globeGroup = new THREE.Group();
    this.scene.add(this.globeGroup);

    this.hoverOutlineMat = new LineMaterial({
      color: PALETTES[this.theme].highlightHover,
      linewidth: 2.8,
      transparent: true,
      opacity: 0.95,
      resolution: new THREE.Vector2(this.width, this.height),
    });

    this.targetOutlineMat = new LineMaterial({
      color: PALETTES[this.theme].highlightTarget,
      linewidth: 3.2,
      transparent: true,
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
    this.updateCameraPosition();

    this.bindEvents();
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    this.lastFrameTime = performance.now();
    this.animate();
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
  }

  public getRenderStats(): GlobeRenderStats {
    return {
      framesRendered: this.renderFrameCount,
      isIdle: !this.needsRender && !this.hasActiveMotion(),
    };
  }

  private hasActiveMotion(): boolean {
    if (this.flyAnim || this.isDragging || this.autoRotate) return true;
    if (this.wrongFlashes.length > 0 || this.activeArc !== null) return true;
    if (Math.abs(this.velLonPerSec) > 0.08 || Math.abs(this.velLatPerSec) > 0.08) return true;
    if (Math.abs(this.targetLogAlt - this.curLogAlt) > 0.0004) return true;
    const dLon = normalizeLonDelta(this.camLon, this.targetLon);
    if (Math.abs(dLon) > 0.002 || Math.abs(this.targetLat - this.camLat) > 0.002) return true;
    return false;
  }

  private setupLighting(): void {
    // Balanced cartographic studio lighting: soft directional key + hemisphere fill so no side is black
    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    this.scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xeef6ff, 0x3b4d63, 0.45);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfffaf0, 0.72);
    key.position.set(4, 5, 6);
    this.camera.add(key);

    const rim = new THREE.DirectionalLight(0x9bd0ff, 0.25);
    rim.position.set(-5, -2, -4);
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
    const mat = new THREE.PointsMaterial({
      color: 0xcbe4ff,
      size: 0.045,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const stars = new THREE.Points(geo, mat);
    this.scene.add(stars);
  }

  private setupOceanAndAtmosphere(): void {
    const pal = PALETTES[this.theme];

    // Bathymetric shaded ocean sphere with subtle Fresnel limb depth
    const oceanGeo = new THREE.SphereGeometry(OCEAN_RADIUS, 96, 96);
    this.oceanMaterial = new THREE.ShaderMaterial({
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
          float fresnel = pow(1.0 - ndotv, 2.4);
          float diffuse = clamp(dot(N, uLightDir), 0.0, 1.0) * 0.22 + 0.84;
          // Subtle latitude ocean depth modulation
          float latBand = 0.04 * cos(vWorldPos.y * 4.5);
          vec3 col = mix(uDeepColor, uRimColor, fresnel * 0.75 + latBand) * diffuse;
          // Soft specular ocean sheen
          vec3 H = normalize(uLightDir + V);
          float spec = pow(max(dot(N, H), 0.0), 36.0) * 0.09;
          col += vec3(0.75, 0.9, 1.0) * spec;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.oceanMesh = new THREE.Mesh(oceanGeo, this.oceanMaterial);
    this.globeGroup.add(this.oceanMesh);

    // Subtle atmospheric Fresnel halo around the planet limb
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
          float intensity = pow(clamp(0.58 - dot(N, V), 0.0, 1.0), 3.0);
          gl_FragColor = vec4(uColor, intensity * uOpacity);
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, this.atmosphereMaterial);
    this.globeGroup.add(atmoMesh);
  }

  private setupGraticule(): void {
    const pal = PALETTES[this.theme];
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

    this.globeGroup.add(new THREE.LineSegments(regular, this.graticuleRegularMat));
    this.globeGroup.add(new THREE.LineSegments(major, this.graticuleMajorMat));
  }

  private setupLandAndBorders(): void {
    const pal = PALETTES[this.theme];

    // 1. Merged spherical country polygon mesh (1 draw call for all 242 landmasses!)
    const { geometry, ranges } = buildMergedLandGeometry(this.dataset.features);
    this.landGeometry = geometry;
    this.landRanges = ranges;

    const landMat = new THREE.MeshLambertMaterial({
      vertexColors: true,
      side: THREE.FrontSide,
    });
    const landMesh = new THREE.Mesh(this.landGeometry, landMat);
    this.globeGroup.add(landMesh);

    // 2. Crisp anti-aliased Coastlines (LineSegments2)
    const coastPositions = buildBorderSegmentPositions(this.dataset.coastlines, COASTLINE_RADIUS);
    const coastGeo = new LineSegmentsGeometry();
    coastGeo.setPositions(coastPositions);
    this.coastBorderMat = new LineMaterial({
      color: pal.borderCoast,
      linewidth: 1.35,
      transparent: true,
      opacity: 0.85,
      resolution: new THREE.Vector2(this.width, this.height),
    });
    this.coastBorderLines = new LineSegments2(coastGeo, this.coastBorderMat);
    this.globeGroup.add(this.coastBorderLines);

    // 3. Crisp anti-aliased Internal Country Borders (LineSegments2 — unmistakable borders!)
    const internalPositions = buildBorderSegmentPositions(
      this.dataset.internalBorders,
      BORDER_RADIUS,
    );
    const internalGeo = new LineSegmentsGeometry();
    internalGeo.setPositions(internalPositions);
    this.internalBorderMat = new LineMaterial({
      color: pal.borderInternal,
      linewidth: 1.8,
      transparent: true,
      opacity: 0.94,
      resolution: new THREE.Vector2(this.width, this.height),
    });
    this.internalBorderLines = new LineSegments2(internalGeo, this.internalBorderMat);
    this.globeGroup.add(this.internalBorderLines);
  }

  private setupMicrostateRings(): void {
    const pal = PALETTES[this.theme];
    const ringGeo = new THREE.RingGeometry(0.68, 1.0, 28);
    const up = new THREE.Vector3(0, 0, 1);

    for (const ms of this.dataset.microstates) {
      const mat = new THREE.MeshBasicMaterial({
        color: pal.microRing,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(ringGeo, mat);
      const pos = lonLatToVec3(ms.focusCenter[0], ms.focusCenter[1], MARKER_RADIUS);
      mesh.position.copy(pos);
      const normal = pos.clone().normalize();
      mesh.quaternion.setFromUnitVectors(up, normal);
      mesh.scale.setScalar(0.011);
      this.globeGroup.add(mesh);
      this.microstateRings.set(ms.key, { mesh, mat, feature: ms });
    }
  }

  public setTheme(theme: GlobeTheme): void {
    if (this.theme === theme) return;
    this.theme = theme;
    const pal = this.getPalette();

    this.oceanMaterial.uniforms.uDeepColor.value.setHex(pal.oceanDeep);
    this.oceanMaterial.uniforms.uRimColor.value.setHex(pal.oceanRim);
    this.atmosphereMaterial.uniforms.uColor.value.setHex(pal.atmosphere);
    this.atmosphereMaterial.uniforms.uOpacity.value = pal.atmosphereOpacity;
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
    this.needsRender = true;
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
    this.needsRender = true;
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
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);

      const ringGeo = new THREE.RingGeometry(0.62, 1.0, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.z = 0.0002;

      group.add(core);
      group.add(ring);
      group.position.copy(pos);
      group.quaternion.setFromUnitVectors(up, normal);
      group.scale.setScalar(0.011);

      this.globeGroup.add(group);
      this.capitalPinGroup = group;
      this.capitalPinWorldPos.copy(pos);
      this.capitalPinNormal.copy(normal);
    }

    this.needsRender = true;
  }

  public showDistanceArc(
    from: [number, number],
    to: [number, number],
    durationMs = 1500,
  ): void {
    this.clearDistanceArc();
    const positions = buildGreatCircleArcPositions(from, to, HIGHLIGHT_BORDER_RADIUS + 0.001, 36);
    const geo = new LineSegmentsGeometry();
    geo.setPositions(positions);
    const mat = new LineMaterial({
      color: this.colorblindMode ? 0xf0e442 : 0xfbbf24,
      linewidth: 2.8,
      transparent: true,
      opacity: 0.92,
      resolution: new THREE.Vector2(this.width, this.height),
    });
    const mesh = new LineSegments2(geo, mat);
    this.globeGroup.add(mesh);
    this.activeArc = {
      mesh,
      mat,
      startTime: performance.now(),
      duration: Math.max(400, durationMs),
    };
    this.needsRender = true;
  }

  private clearDistanceArc(): void {
    if (!this.activeArc) return;
    this.globeGroup.remove(this.activeArc.mesh);
    this.activeArc.mesh.geometry.dispose();
    this.activeArc.mat.dispose();
    this.activeArc = null;
  }

  public setShowMicrostateDots(show: boolean): void {
    this.showMicrostateDots = show;
    this.updateMicrostateColors();
    this.needsRender = true;
  }

  public setAutoRotate(enabled: boolean): void {
    this.autoRotate = enabled;
    if (enabled) this.needsRender = true;
  }

  public setShowLabels(show: boolean): void {
    if (this.showLabels === show) return;
    this.showLabels = show;
    this.needsRender = true;
    if (!this.showLabels && !this.showWaterLabels && !this.capitalPin && this.labelCtx) {
      this.labelCtx.clearRect(0, 0, this.width, this.height);
    }
  }

  public setShowWaterLabels(show: boolean): void {
    if (this.showWaterLabels === show) return;
    this.showWaterLabels = show;
    this.needsRender = true;
    if (!this.showLabels && !this.showWaterLabels && !this.capitalPin && this.labelCtx) {
      this.labelCtx.clearRect(0, 0, this.width, this.height);
    }
  }

  public setHideSpoilerWaterLabels(hide: boolean): void {
    if (this.hideSpoilerWaterLabels === hide) return;
    this.hideSpoilerWaterLabels = hide;
    this.needsRender = true;
  }

  private syncLabelCanvasSize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.labelCanvas.width = Math.max(1, Math.round(this.width * dpr));
    this.labelCanvas.height = Math.max(1, Math.round(this.height * dpr));
    if (this.labelCtx) {
      this.labelCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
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

    // Pass 0: Active Capital City Pin Label (always crisp & legible)
    if (this.capitalPin) {
      const dot = this.capitalPinNormal.dot(this.labelCamDir);
      if (dot >= minDot) {
        this.labelProjVec.copy(this.capitalPinWorldPos).project(this.camera);
        if (this.labelProjVec.z <= 1) {
          const sx = this.labelProjVec.x * halfW + halfW;
          const sy = -this.labelProjVec.y * halfH + halfH - 14;
          if (sx >= 24 && sx <= this.width - 24 && sy >= minLabelY && sy <= this.height - 20) {
            const capText = `★ ${this.capitalPin.name}`;
            ctx.save();
            ctx.font = '600 11px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
            const tw = ctx.measureText(capText).width;
            const padX = 7;
            const boxH = 19;
            const rx = sx - tw * 0.5 - padX;
            const ry = sy - boxH * 0.5;
            const rw = tw + padX * 2;
            placed.push([rx - 2, ry - 2, rx + rw + 2, ry + boxH + 2]);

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
            ctx.fillText(capText, sx, sy + 0.5);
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
      const sy = -this.labelProjVec.y * halfH + halfH;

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

      ctx.font = `${style}${weight} ${size}px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
      const textWidth = ctx.measureText(displayText).width;
      const hasCapitalSub = isHighlighted && item.key === this.selectedKey && Boolean(item.capital);
      const boxH = hasCapitalSub ? size + 16 : size + 6;
      const padX = 7;
      const padY = 4;

      const x0 = sx - textWidth * 0.5 - padX;
      const x1 = sx + textWidth * 0.5 + padX;
      const y0 = sy - boxH * 0.5 - padY;
      const y1 = sy + boxH * 0.5 + padY;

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

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = isHighlighted ? 4.2 : 3.2;
      ctx.strokeStyle = 'rgba(5, 13, 24, 0.88)';

      const fill = isHighlighted
        ? '#fde047'
        : item.isTerritory
          ? '#bae6fd'
          : this.theme === 'oceanic'
            ? '#f8fafc'
            : '#e6eff8';

      ctx.strokeText(displayText, sx, sy);
      ctx.fillStyle = fill;
      ctx.fillText(displayText, sx, sy);

      if (hasCapitalSub && item.capital) {
        ctx.font = '500 10.5px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.lineWidth = 3;
        ctx.strokeText(item.capital, sx, sy + size + 2);
        ctx.fillStyle = '#e2e8f0';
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

        ctx.save();
        ctx.font = `italic ${isOcean ? '500' : '500'} ${fontSize}px Fraunces, Georgia, serif`;
        if ('letterSpacing' in ctxWithTracking) {
          ctxWithTracking.letterSpacing = isOcean ? '2.2px' : '0.4px';
        }

        let maxLineW = 0;
        for (const line of item.lines) {
          const w = ctx.measureText(line).width;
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

        ctx.globalAlpha = alpha;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';
        ctx.lineWidth = isOcean ? 2.6 : 2.4;
        ctx.strokeStyle =
          this.theme === 'oceanic' ? 'rgba(9, 28, 50, 0.72)' : 'rgba(4, 10, 22, 0.8)';
        ctx.fillStyle =
          this.theme === 'oceanic'
            ? isOcean
              ? '#9fd4f8'
              : '#b5dffb'
            : isOcean
              ? '#7cc4f5'
              : '#93c5fd';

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
    this.countryStates = new Map(states);
    this.targetKey = null;
    this.selectedKey = null;

    for (const [key, st] of this.countryStates.entries()) {
      if (st === 'target') this.targetKey = key;
      if (st === 'selected') this.selectedKey = key;
    }

    this.recolorAllCountries();
    this.updateTargetOutline();
    this.updateMicrostateColors();
    this.needsRender = true;
  }

  public flashWrongCountry(key: string, durationMs = 750): void {
    const until = performance.now() + durationMs;
    this.wrongFlashes = this.wrongFlashes.filter((f) => f.key !== key);
    this.wrongFlashes.push({ key, until });
    this.applyFeatureColor(key);
    this.landGeometry.attributes.color.needsUpdate = true;
    this.needsRender = true;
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
    const clampedLat = Math.max(-MAX_LAT, Math.min(MAX_LAT, lat));
    const clampedDist = Math.max(MIN_DISTANCE, Math.min(MAX_DISTANCE, distance));
    this.targetLon = lon;
    this.targetLat = clampedLat;
    this.targetLogAlt = Math.log(Math.max(MIN_ALTITUDE, clampedDist - 1.0));
    this.flyAnim = {
      startTime: performance.now(),
      duration: Math.max(120, durationMs),
      fromLon: this.camLon,
      fromLat: this.camLat,
      fromDist: this.camDist,
      toLon: lon,
      toLat: clampedLat,
      toDist: clampedDist,
    };
    this.needsRender = true;
  }

  public zoomBy(deltaFactor: number): void {
    this.flyAnim = null;
    // Apply factor cleanly in altitude space so zooming in/out feels consistent at every depth
    const nextLogAlt = this.targetLogAlt + Math.log(deltaFactor);
    this.targetLogAlt = Math.max(MIN_LOG_ALT, Math.min(MAX_LOG_ALT, nextLogAlt));
    this.needsRender = true;
  }

  public resetView(): void {
    this.flyTo(15, 22, DEFAULT_DISTANCE, 700);
  }

  private getEffectiveColorHex(gf: GlobeFeature): number {
    const pal = this.getPalette();
    const now = performance.now();

    if (this.wrongFlashes.some((f) => f.key === gf.key && f.until > now)) {
      return pal.wrong;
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

  private applyFeatureColor(key: string): void {
    const gf = this.dataset.featureByKey.get(key);
    const range = this.landRanges.get(key);
    if (!gf || !range) return;

    const hex = this.getEffectiveColorHex(gf);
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
    for (const gf of this.dataset.features) {
      this.applyFeatureColor(gf.key);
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
      this.globeGroup.add(this.targetOutline);
    }
  }

  private updateMicrostateColors(): void {
    const pal = this.getPalette();
    for (const [key, entry] of this.microstateRings.entries()) {
      const state = this.countryStates.get(key) ?? 'default';
      const isHovered = this.hoveredKey === key;

      if (state === 'target') {
        entry.mat.color.setHex(pal.microRingTarget);
        entry.mat.opacity = 0.98;
        entry.mesh.visible = true;
      } else if (state === 'correct') {
        entry.mat.color.setHex(pal.correct);
        entry.mat.opacity = 0.95;
        entry.mesh.visible = true;
      } else if (state === 'correct2') {
        entry.mat.color.setHex(pal.correct2);
        entry.mat.opacity = 0.95;
        entry.mesh.visible = true;
      } else if (state === 'correct3') {
        entry.mat.color.setHex(pal.correct3);
        entry.mat.opacity = 0.95;
        entry.mesh.visible = true;
      } else if (state === 'familiar') {
        entry.mat.color.setHex(pal.familiar);
        entry.mat.opacity = 0.95;
        entry.mesh.visible = true;
      } else if (state === 'missed') {
        entry.mat.color.setHex(pal.missed);
        entry.mat.opacity = 0.95;
        entry.mesh.visible = true;
      } else if (state === 'selected') {
        entry.mat.color.setHex(pal.selected);
        entry.mat.opacity = 0.95;
        entry.mesh.visible = true;
      } else if (state === 'dimmed') {
        entry.mesh.visible = false;
      } else if (isHovered) {
        entry.mat.color.setHex(pal.highlightHover);
        entry.mat.opacity = 0.95;
        entry.mesh.visible = true;
      } else {
        entry.mat.color.setHex(pal.microRing);
        entry.mat.opacity = 0.58;
        entry.mesh.visible = this.showMicrostateDots;
      }
    }
  }

  private updateCameraPosition(): void {
    lonLatToVec3(this.camLon, this.camLat, this.camDist, this.camera.position);
    this.camera.lookAt(0, 0, 0);

    // Dynamically tune border thickness and microstate ring scale smoothly in log-altitude space
    const zoomT = Math.max(
      0,
      Math.min(1, (this.curLogAlt - MIN_LOG_ALT) / (MAX_LOG_ALT - MIN_LOG_ALT)),
    );
    this.internalBorderMat.linewidth = 2.2 - zoomT * 0.85;
    this.coastBorderMat.linewidth = 1.7 - zoomT * 0.55;

    const ringScale = 0.0032 + Math.pow(zoomT, 1.35) * 0.0115;
    for (const [key, entry] of this.microstateRings.entries()) {
      const isActive = key === this.targetKey || key === this.hoveredKey || key === this.selectedKey;
      entry.mesh.scale.setScalar(isActive ? ringScale * 1.4 : ringScale);
    }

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

      if (prevKey) this.applyFeatureColor(prevKey);
      if (nextKey) this.applyFeatureColor(nextKey);
      (this.landGeometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;

      this.updateHoverOutline();
      this.updateMicrostateColors();
      this.needsRender = true;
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
    window.addEventListener('pointercancel', this.onPointerUp);
    dom.addEventListener('pointerleave', this.onPointerLeave);
    dom.addEventListener('wheel', this.onWheel, { passive: false });
  }

  private onPointerDown = (e: PointerEvent): void => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (this.activePointers.size === 2) {
      const pts = [...this.activePointers.values()];
      this.pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      this.pinchStartCamDist = 1.0 + Math.exp(this.targetLogAlt);
      this.isDragging = false;
      this.flyAnim = null;
      return;
    }

    this.isDragging = true;
    this.dragMoved = false;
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

    // Two-finger pinch zoom (smooth in log-altitude space)
    if (this.activePointers.size === 2) {
      const pts = [...this.activePointers.values()];
      const curDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (this.pinchStartDist > 10 && curDist > 10) {
        const startAlt = Math.max(MIN_ALTITUDE, this.pinchStartCamDist - 1.0);
        const nextAlt = startAlt * (this.pinchStartDist / curDist);
        this.targetLogAlt = Math.max(MIN_LOG_ALT, Math.min(MAX_LOG_ALT, Math.log(nextAlt)));
        this.needsRender = true;
      }
      return;
    }

    if (this.isDragging) {
      this.needsRender = true;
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

      this.targetLon = ((this.targetLon + dLon + 540) % 360) - 180;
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

    // Hover picking when pointer is over the canvas
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom
    ) {
      const hit = this.pickAtClientCoords(e.clientX, e.clientY, false);
      this.setHoveredFeature(hit, e.clientX, e.clientY);
    }
  };

  private onPointerUp = (e: PointerEvent): void => {
    this.activePointers.delete(e.pointerId);

    // If transitioning from 2-finger pinch down to 1 finger, sync coords cleanly without jumping
    if (this.activePointers.size === 1) {
      const remaining = [...this.activePointers.values()][0];
      this.lastPointerX = remaining.x;
      this.lastPointerY = remaining.y;
      this.dragMoved = true;
      return;
    }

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
    }

    if (!this.dragMoved) {
      const hit = this.pickAtClientCoords(e.clientX, e.clientY, e.pointerType === 'touch');
      if (hit) {
        this.callbacks.onCountryClick?.(hit);
      }
    }
  };

  private onPointerLeave = (): void => {
    if (!this.isDragging) {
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
    this.needsRender = true;
  };

  private applyCameraProjection(): void {
    this.camera.fov = computeAdaptiveFov(this.width, this.height);
    this.camera.aspect = this.width / this.height;
    const offsetY = computeVerticalOffsetPx(this.width, this.height);
    if (offsetY > 0) {
      // Negative view offset Y shifts the optical center downward on screen
      this.camera.setViewOffset(this.width, this.height, 0, -offsetY, this.width, this.height);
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
    this.renderer.setSize(this.width, this.height);
    this.syncLabelCanvasSize();

    this.internalBorderMat.resolution.set(this.width, this.height);
    this.coastBorderMat.resolution.set(this.width, this.height);
    this.hoverOutlineMat.resolution.set(this.width, this.height);
    this.targetOutlineMat.resolution.set(this.width, this.height);
    if (this.activeArc) {
      this.activeArc.mat.resolution.set(this.width, this.height);
    }
    this.needsRender = true;
  }

  private animate = (): void => {
    if (this.disposed) return;
    this.animFrameId = requestAnimationFrame(this.animate);

    const now = performance.now();
    const dt = Math.min(0.05, (now - this.lastFrameTime) / 1000);
    this.lastFrameTime = now;

    // Skip all WebGL & 2D label canvas work when completely idle (saves GPU & battery)
    if (!this.needsRender && !this.hasActiveMotion()) {
      return;
    }

    // Update / expire animated wrong-guess great-circle arc
    if (this.activeArc) {
      const arcT = (now - this.activeArc.startTime) / this.activeArc.duration;
      if (arcT >= 1) {
        this.clearDistanceArc();
        this.needsRender = true;
      } else {
        this.activeArc.mat.opacity = Math.max(0, 0.92 * (1 - Math.pow(arcT, 2.2)));
        this.needsRender = true;
      }
    }

    // Expire any temporary wrong-click red flashes
    if (this.wrongFlashes.length > 0) {
      let dirty = false;
      const remaining: WrongFlash[] = [];
      for (const flash of this.wrongFlashes) {
        if (flash.until <= now) {
          this.applyFeatureColor(flash.key);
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

    // Handle smooth fly-to camera animation
    if (this.flyAnim) {
      const elapsed = now - this.flyAnim.startTime;
      const t = Math.min(1, elapsed / this.flyAnim.duration);
      const e = easeOutCubic(t);
      const dLon = normalizeLonDelta(this.flyAnim.fromLon, this.flyAnim.toLon);
      this.camLon = ((this.flyAnim.fromLon + dLon * e + 540) % 360) - 180;
      this.camLat = this.flyAnim.fromLat + (this.flyAnim.toLat - this.flyAnim.fromLat) * e;
      this.targetLon = this.camLon;
      this.targetLat = this.camLat;

      // Interpolate altitude in log space during fly-to for silky visual zoom progression
      const fromLog = Math.log(Math.max(MIN_ALTITUDE, this.flyAnim.fromDist - 1.0));
      const toLog = Math.log(Math.max(MIN_ALTITUDE, this.flyAnim.toDist - 1.0));
      this.curLogAlt = fromLog + (toLog - fromLog) * e;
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
        this.camLon = ((this.camLon + dLon * dragAlpha + 540) % 360) - 180;
        this.camLat += (this.targetLat - this.camLat) * dragAlpha;
      } else {
        if (Math.abs(this.velLonPerSec) > 0.08 || Math.abs(this.velLatPerSec) > 0.08) {
          this.targetLon = ((this.targetLon + this.velLonPerSec * dt + 540) % 360) - 180;
          this.targetLat = Math.max(-MAX_LAT, Math.min(MAX_LAT, this.targetLat + this.velLatPerSec * dt));
          const decay = Math.exp(-6.5 * dt);
          this.velLonPerSec *= decay;
          this.velLatPerSec *= decay;
        } else if (this.autoRotate) {
          this.targetLon = ((this.targetLon + dt * 4.5 + 540) % 360) - 180;
        }

        const settleAlpha = 1 - Math.exp(-18 * dt);
        const dLon = normalizeLonDelta(this.camLon, this.targetLon);
        this.camLon = ((this.camLon + dLon * settleAlpha + 540) % 360) - 180;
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
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.animFrameId);
    this.resizeObserver.disconnect();
    this.clearDistanceArc();
    this.setCapitalPin(null);

    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('pointercancel', this.onPointerUp);
    dom.removeEventListener('pointerleave', this.onPointerLeave);
    dom.removeEventListener('wheel', this.onWheel);

    // Explicitly free all GPU geometries and materials to prevent WebGL leaks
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

    this.renderer.dispose();
    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
    if (this.labelCanvas.parentNode === this.container) {
      this.container.removeChild(this.labelCanvas);
    }
  }
}
