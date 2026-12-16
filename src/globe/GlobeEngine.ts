import * as THREE from 'three';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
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
  buildMergedLandGeometry,
  lonLatToVec3,
  vec3ToLonLat,
  type VertexRange,
} from './sphericalMesh';

export type GlobeTheme = 'oceanic' | 'midnight';

export type CountryState =
  | 'default'
  | 'dimmed'
  | 'target'
  | 'correct'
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
    missed: 0xdc5353,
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
const CAMERA_FOV_DEG = 42;
const TAN_HALF_FOV = Math.tan((CAMERA_FOV_DEG * 0.5) * DEG2RAD);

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

  // Country visual state
  private countryStates = new Map<string, CountryState>();
  private hoveredKey: string | null = null;
  private targetKey: string | null = null;
  private selectedKey: string | null = null;
  private wrongFlashes: WrongFlash[] = [];
  private showMicrostateDots = true;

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

  // Raycaster
  private raycaster = new THREE.Raycaster();
  private pickSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1.0014);
  private rayHit = new THREE.Vector3();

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

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(CAMERA_FOV_DEG, this.width / this.height, 0.03, 30);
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
    const pal = PALETTES[theme];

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
  }

  public setShowMicrostateDots(show: boolean): void {
    this.showMicrostateDots = show;
    this.updateMicrostateColors();
  }

  public setAutoRotate(enabled: boolean): void {
    this.autoRotate = enabled;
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
  }

  public flashWrongCountry(key: string, durationMs = 750): void {
    const until = performance.now() + durationMs;
    this.wrongFlashes = this.wrongFlashes.filter((f) => f.key !== key);
    this.wrongFlashes.push({ key, until });
    this.applyFeatureColor(key);
    this.landGeometry.attributes.color.needsUpdate = true;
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
    const testCam = this.camera.clone();
    testCam.position.copy(camPos);
    testCam.lookAt(0, 0, 0);
    testCam.updateMatrixWorld();
    const ndc = pt.clone().project(testCam);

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
  }

  public zoomBy(deltaFactor: number): void {
    this.flyAnim = null;
    // Apply factor cleanly in altitude space so zooming in/out feels consistent at every depth
    const nextLogAlt = this.targetLogAlt + Math.log(deltaFactor);
    this.targetLogAlt = Math.max(MIN_LOG_ALT, Math.min(MAX_LOG_ALT, nextLogAlt));
  }

  public resetView(): void {
    this.flyTo(15, 22, DEFAULT_DISTANCE, 700);
  }

  private getEffectiveColorHex(gf: GlobeFeature): number {
    const pal = PALETTES[this.theme];
    const now = performance.now();

    if (this.wrongFlashes.some((f) => f.key === gf.key && f.until > now)) {
      return pal.wrong;
    }

    const state = this.countryStates.get(gf.key) ?? 'default';

    if (state === 'target') return pal.target;
    if (state === 'selected') return pal.selected;
    if (state === 'correct') return pal.correct;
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
    const col = new THREE.Color(hex);
    const attr = this.landGeometry.attributes.color as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    const end = range.start + range.count;
    for (let i = range.start; i < end; i++) {
      const idx = i * 3;
      arr[idx] = col.r;
      arr[idx + 1] = col.g;
      arr[idx + 2] = col.b;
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
    const pal = PALETTES[this.theme];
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
    const pal = PALETTES[this.theme];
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
  }

  private pickAtClientCoords(clientX: number, clientY: number): GlobeFeature | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const hit = this.raycaster.ray.intersectSphere(this.pickSphere, this.rayHit);
    if (!hit) return null;

    const [lon, lat] = vec3ToLonLat(this.rayHit);
    // Forgiving microstate click radius scales with zoom (tight when zoomed in, comfortable when zoomed out)
    const zoomT = Math.max(0, Math.min(1, (this.camDist - MIN_DISTANCE) / (MAX_DISTANCE - MIN_DISTANCE)));
    const microToleranceDeg = 0.45 + zoomT * 1.35;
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
      }
      return;
    }

    if (this.isDragging) {
      const now = performance.now();
      const eventDt = Math.max(0.004, Math.min(0.05, (now - this.lastDragMoveTime) / 1000));
      this.lastDragMoveTime = now;

      const dx = e.clientX - this.lastPointerX;
      const dy = e.clientY - this.lastPointerY;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;

      if (Math.hypot(e.clientX - this.pointerDownX, e.clientY - this.pointerDownY) > 5) {
        this.dragMoved = true;
      }

      // Exact surface-locked degrees-per-pixel based on camera altitude & FOV:
      // keeps dragging silky 1:1 under your cursor even when zoomed all the way into microstates!
      const altitude = Math.max(MIN_ALTITUDE, this.camDist - 1.0);
      const degPerPx = ((2 * TAN_HALF_FOV * altitude * RAD2DEG) / Math.max(300, this.height)) * 1.12;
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

    // Hover picking when pointer is over the canvas
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom
    ) {
      const hit = this.pickAtClientCoords(e.clientX, e.clientY);
      this.setHoveredFeature(hit, e.clientX, e.clientY);
    }
  };

  private onPointerUp = (e: PointerEvent): void => {
    this.activePointers.delete(e.pointerId);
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
      const hit = this.pickAtClientCoords(e.clientX, e.clientY);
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
  };

  private handleResize(): void {
    if (this.disposed) return;
    this.width = Math.max(1, this.container.clientWidth);
    this.height = Math.max(1, this.container.clientHeight);

    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.width, this.height);

    this.internalBorderMat.resolution.set(this.width, this.height);
    this.coastBorderMat.resolution.set(this.width, this.height);
    this.hoverOutlineMat.resolution.set(this.width, this.height);
    this.targetOutlineMat.resolution.set(this.width, this.height);
  }

  private animate = (): void => {
    if (this.disposed) return;
    this.animFrameId = requestAnimationFrame(this.animate);

    const now = performance.now();
    const dt = Math.min(0.05, (now - this.lastFrameTime) / 1000);
    this.lastFrameTime = now;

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
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.animFrameId);
    this.resizeObserver.disconnect();

    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('pointercancel', this.onPointerUp);
    dom.removeEventListener('pointerleave', this.onPointerLeave);
    dom.removeEventListener('wheel', this.onWheel);

    this.renderer.dispose();
    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
  }
}
