import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  OCEAN_SHIPPING_LANES,
  WorldGeographyData,
  getWorldGeographyData,
} from '../data/worldGeography';
import { MONUMENTS, getMonumentsForCountry } from '../data/monuments';
import { GlobeSettings, GlobeTelemetry, GraphicsQuality, HoveredCountryInfo, ISSTelemetry, MonumentData, ProjectedPin } from '../types/globe';
import {
  VoxelSpaceStationResult,
  areMonumentModelsLoaded,
  buildVoxelMonument,
  ensureMonumentModels,
  createVoxelCloud,
  createVoxelShip,
  createVoxelSpaceStation,
} from './voxelModels';
import { ISSTracker, classifyOcean } from './issTracker';
import { getRealtimeSolarSubpoint } from './solarPosition';

export const GLOBE_RADIUS = 5.0;
const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const UP_VEC = new THREE.Vector3(0, 1, 0);

// Curated Monument Valley / Dorfromantik museum-diorama biome palette:
// Warm sunlit deserts, layered sapphire-to-turquoise oceans, calm sage plains & slate peaks
// with balanced saturation so colorful 3D voxel monuments pop effortlessly.
const DIORAMA_BIOME_COLORS: Record<number, number> = {
  0: 0x0c2d57, // Deep sapphire abyss
  1: 0x14457a, // Rich royal ocean
  2: 0x22779e, // Subtle turquoise coastal shelf
  3: 0x6da675, // Soft lush sage coastal lowland
  4: 0x599166, // Refined meadow emerald plains
  5: 0x3f7357, // Calm pine / boreal forest
  6: 0x347d58, // Rich tropical canopy
  7: 0xd6b27c, // Warm sunlit Saharan amber / sandstone desert
  8: 0xbda66a, // Warm olive-gold savanna / steppe
  9: 0xa99272, // Warm ochre-sandstone highlands (never dull grey)
  10: 0x7c8694, // Refined slate alpine rock
  11: 0xe8f0f7, // Crisp polar snow & ice
};

const DESERT_SAND_SWATCHES = [
  new THREE.Color(0xcfa368),
  new THREE.Color(0xd6b27c),
  new THREE.Color(0xdec08d),
];
const DAY_BORDER_COLOR = new THREE.Color(0xe2f0ff);
const NIGHT_BORDER_COLOR = new THREE.Color(0x38bdf8);
const DAY_BORDER_CASING_COLOR = new THREE.Color(0x0b172a);
const NIGHT_BORDER_CASING_COLOR = new THREE.Color(0x040d1f);

export function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * DEG2RAD;
  const theta = (lon + 180) * DEG2RAD;
  const sinPhi = Math.sin(phi);
  return new THREE.Vector3(
    -radius * sinPhi * Math.cos(theta),
    radius * Math.cos(phi),
    radius * sinPhi * Math.sin(theta)
  );
}

export function vector3ToLatLon(v: THREE.Vector3): { lat: number; lon: number } {
  const r = v.length();
  const lat = 90 - Math.acos(THREE.MathUtils.clamp(v.y / r, -1, 1)) * RAD2DEG;
  let lon = Math.atan2(v.z, -v.x) * RAD2DEG - 180;
  if (lon < -180) lon += 360;
  if (lon > 180) lon -= 360;
  return { lat, lon };
}

function elevationToRadius(elev: number): number {
  switch (elev) {
    case 0:
      return GLOBE_RADIUS; // Deep ocean
    case 1:
      return GLOBE_RADIUS + 0.012; // Mid ocean
    case 2:
      return GLOBE_RADIUS + 0.026; // Coastal shallow shelf
    case 3:
      return GLOBE_RADIUS + 0.072; // Coastal lowland
    case 4:
      return GLOBE_RADIUS + 0.098; // Plains
    case 5:
      return GLOBE_RADIUS + 0.130; // Rolling hills
    case 6:
      return GLOBE_RADIUS + 0.172; // Highlands / plateaus
    case 7:
      return GLOBE_RADIUS + 0.228; // Alpine mountains
    default:
      return GLOBE_RADIUS + 0.292; // High snow peaks
  }
}

interface BorderPolyline {
  points: [number, number][]; // [lat, lon]
  closed: boolean;
}

interface CloudAgent {
  mesh: THREE.Group;
  lat: number;
  lon: number;
  altitude: number;
  speed: number;
  bobPhase: number;
}

interface ShipAgent {
  mesh: THREE.Group;
  lane: [number, number][];
  progress: number;
  speed: number;
}

interface SpawnedMonument {
  data: MonumentData;
  root: THREE.Group;
  anchorPos: THREE.Vector3;
  pinPos: THREE.Vector3;
  spawnTime: number;
  targetScale: number;
  ringMesh: THREE.Mesh;
  disposableMeshes: THREE.Mesh[];
}

interface CameraTween {
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  startTarget: THREE.Vector3;
  endTarget: THREE.Vector3;
  startTime: number;
  duration: number;
}

export interface VoxelGlobeCallbacks {
  onHoverCountry: (info: HoveredCountryInfo | null) => void;
  onSelectCountry: (countryId: string) => void;
  onSelectMonument: (monumentId: string) => void;
  onPinsUpdate: (pins: ProjectedPin[]) => void;
  onISSUpdate?: (telemetry: ISSTelemetry | null) => void;
  onSelectISS?: () => void;
  onISSFollowChange?: (following: boolean) => void;
  onTelemetry?: (telemetry: GlobeTelemetry) => void;
  onReady?: () => void;
}

export class VoxelGlobeEngine {
  private container: HTMLElement;
  private callbacks: VoxelGlobeCallbacks;
  private geo: WorldGeographyData;

  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private controls: OrbitControls;

  private worldGroup = new THREE.Group();
  private terrainMesh: THREE.InstancedMesh | null = null;
  private voxelCountryIds: (string | null)[] = [];
  private voxelIsLand: boolean[] = [];
  private voxelBaseColors: Float32Array = new Float32Array(0);
  private pickSphere: THREE.Mesh;
  private raycaster = new THREE.Raycaster();
  private cursorLatLon: { lat: number; lon: number } | null = null;
  private lastTelemetryAt = 0;
  private lastTelemetryKey = '';
  private pointer = new THREE.Vector2();
  private pointerDownPos = { x: 0, y: 0 };
  private isPointerDown = false;
  private lastHoveredCountryId: string | null = null;
  private lastHoveredStateKey: string | null = null;

  // Lighting references for day/night & real-time solar terminator
  private ambientLight!: THREE.AmbientLight;
  private hemiLight!: THREE.HemisphereLight;
  private sunLight!: THREE.DirectionalLight;
  private rimLight!: THREE.DirectionalLight;
  private nightCityLights!: THREE.Points;
  private nightCityLightsMat!: THREE.ShaderMaterial;
  private sunGroup = new THREE.Group();
  private sunVoxelCore!: THREE.Group;
  private sunVoxelShell!: THREE.Group;
  private sunCoronaSprite!: THREE.Sprite;
  private realtimeSunDir = new THREE.Vector3(1, 0, 0);
  private lastSunCalcMs = 0;

  // Dynamic layers
  private hoverBorderGroup: THREE.Group | null = null;
  private hoverStateGroup: THREE.Group | null = null;
  private selectedBorderGroup: THREE.Group | null = null;
  private selectedBorderGlowMat: THREE.MeshBasicMaterial | null = null;
  private baseBordersMat: THREE.LineBasicMaterial | null = null;
  private baseBorderCasingMat: THREE.MeshBasicMaterial | null = null;
  private stateBorderMesh: THREE.LineSegments | null = null;
  private stateBorderOpacityTarget = 0;
  private gridGroup!: THREE.Group;
  private monumentsGroup = new THREE.Group();
  private spawnedMonuments: SpawnedMonument[] = [];

  // Ambient living details
  private cloudsGroup = new THREE.Group();
  private clouds: CloudAgent[] = [];
  private cloudMaterials: THREE.MeshStandardMaterial[] = [];
  private ships: ShipAgent[] = [];
  private starField!: THREE.Points;

  // Live International Space Station (ISS) orbital layer
  private issTracker = new ISSTracker();
  private issGroup = new THREE.Group();
  private issStation!: VoxelSpaceStationResult;
  private issOrbitGroup = new THREE.Group();
  private issFutureOrbitLine: THREE.Line | null = null;
  private issPastOrbitLine: THREE.Line | null = null;
  private issNadirBeam!: THREE.Line;
  private issGroundRingGroup = new THREE.Group();
  private issGroundInnerRingMat!: THREE.MeshBasicMaterial;
  private issGroundOuterRing!: THREE.Mesh;
  private issGroundOuterRingMat!: THREE.MeshBasicMaterial;
  private issOpacity = 1.0;
  private issFollowMode = false;
  private issShowOrbit = true;
  private issLastOrbitRebuildMs = 0;
  private issLastSource: 'live' | 'orbital-model' = 'orbital-model';
  private issLastTelemetryEmitMs = 0;
  private issCurrentPos = new THREE.Vector3();

  // State
  private selectedCountryId: string | null = null;
  private selectedMonumentId: string | null = null;
  private settings: GlobeSettings = {
    showStateBorders: true,
    autoRotate: true,
    showGrid: false,
    nightMode: false,
    realtimeSun: false,
    showISS: true,
  };
  private quality: GraphicsQuality = 'balanced';
  private cloudLimit = 18;
  private shipStride = 1;
  private cameraTween: CameraTween | null = null;
  private rafId = 0;
  private clock = new THREE.Clock();
  private disposed = false;
  private paused = false;
  private hasRenderedFirstFrame = false;

  // Cached country border polylines
  private countryPolylineCache = new Map<string, BorderPolyline[]>();

  constructor(container: HTMLElement, callbacks: VoxelGlobeCallbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.geo = getWorldGeographyData();

    // Scene & Dark Space backdrop
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x040712, 0.012);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.03, 200);
    // Start looking toward Europe/Africa/Asia
    this.camera.position.copy(latLonToVector3(24, 18, 16.8));

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    container.appendChild(this.renderer.domElement);

    // OrbitControls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enablePan = false;
    this.controls.minDistance = 5.28;
    this.controls.maxDistance = 24.0;
    this.controls.rotateSpeed = 0.62;
    this.controls.zoomSpeed = 0.9;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.45;

    // Cancel camera tween if user grabs the globe manually
    this.controls.addEventListener('start', () => {
      this.cameraTween = null;
    });

    this.scene.add(this.worldGroup);
    this.worldGroup.add(this.monumentsGroup);
    this.worldGroup.add(this.cloudsGroup);

    // Invisible smooth picking sphere matching terrain surface
    this.pickSphere = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS + 0.12, 48, 32),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.worldGroup.add(this.pickSphere);

    this.setupLighting();
    this.buildStarfield();
    this.buildVoxelTerrain();
    this.buildAtmosphereGlow();
    this.buildBaseCountryBorders();
    this.buildNightCityLights();
    this.buildVoxelSun();
    this.buildCoordinateGrid();
    this.buildVoxelClouds();
    this.buildVoxelShips();
    this.buildSpaceStation();

    this.bindEvents();
    this.animate();
  }

  private setupLighting() {
    // Refined studio architectural lighting: soft warm sky + cool bounce + angled key & rim
    // so stepped terrain facets read crisply and colorful 3D monuments pop with 3D depth.
    this.ambientLight = new THREE.AmbientLight(0xf1f5f9, 0.48);
    this.scene.add(this.ambientLight);

    this.hemiLight = new THREE.HemisphereLight(0xfff7ed, 0x1e3a5f, 0.68);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff4e0, 1.75);
    this.sunLight.position.set(16, 12, 10);
    this.scene.add(this.sunLight);

    this.rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.62);
    this.rimLight.position.set(-14, -5, -12);
    this.scene.add(this.rimLight);
  }

  private buildStarfield() {
    const starCount = 2200;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xbae6fd),
      new THREE.Color(0xfef3c7),
      new THREE.Color(0xc4b5fd),
    ];

    for (let i = 0; i < starCount; i++) {
      const r = 42 + Math.random() * 68;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = palette[i % palette.length];
      const bright = 0.55 + Math.random() * 0.45;
      colors[i * 3] = c.r * bright;
      colors[i * 3 + 1] = c.g * bright;
      colors[i * 3 + 2] = c.b * bright;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.24,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
    });
    this.starField = new THREE.Points(geo, mat);
    this.scene.add(this.starField);
  }

  private buildVoxelTerrain() {
    // Solid deep-sapphire inner core so zero cracks ever appear under stepped voxels
    const coreMesh = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS - 0.025, 64, 48),
      new THREE.MeshStandardMaterial({
        color: 0x0a2548,
        roughness: 0.88,
        metalness: 0.04,
      })
    );
    this.worldGroup.add(coreMesh);

    // High-density equal-area tight-fit stepped diorama voxel grid (~43,000 flush blocks)
    const numLat = 184;
    const baseLonCount = 368;
    const voxelSamples: {
      lat: number;
      lon: number;
      elev: number;
      biome: number;
      width: number;
      countryId: string | null;
    }[] = [];

    const bandStepRad = Math.PI / numLat;
    const bandArcHeight = GLOBE_RADIUS * bandStepRad;

    for (let i = 0; i < numLat; i++) {
      const lat = -89.2 + ((i + 0.5) / numLat) * 178.4;
      const cosLat = Math.max(0.06, Math.cos(lat * DEG2RAD));
      const numLon = Math.max(8, Math.round(baseLonCount * cosLat));
      const lonArcWidth = (2 * Math.PI * GLOBE_RADIUS * cosLat) / numLon;

      for (let j = 0; j < numLon; j++) {
        const lon = -180 + ((j + 0.5) / numLon) * 360;
        const gx = Math.min(
          this.geo.gridWidth - 1,
          Math.max(0, Math.floor(((lon + 180) / 360) * this.geo.gridWidth))
        );
        const gy = Math.min(
          this.geo.gridHeight - 1,
          Math.max(0, Math.floor(((90 - lat) / 180) * this.geo.gridHeight))
        );
        const idx = gy * this.geo.gridWidth + gx;
        const cGridVal = this.geo.countryGrid[idx];
        voxelSamples.push({
          lat,
          lon,
          elev: this.geo.elevationGrid[idx],
          biome: this.geo.biomeGrid[idx],
          width: lonArcWidth,
          countryId: cGridVal > 0 ? this.geo.indexToId[cGridVal] : null,
        });
      }
    }

    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const voxelMat = new THREE.MeshStandardMaterial({
      roughness: 0.78,
      metalness: 0.04,
      flatShading: true,
    });

    const instanced = new THREE.InstancedMesh(boxGeo, voxelMat, voxelSamples.length);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    this.voxelCountryIds = new Array(voxelSamples.length);
    this.voxelIsLand = new Array(voxelSamples.length);
    this.voxelBaseColors = new Float32Array(voxelSamples.length * 3);

    for (let i = 0; i < voxelSamples.length; i++) {
      const s = voxelSamples[i];
      const isLand = s.elev >= 3;
      const topRadius = elevationToRadius(s.elev);
      const baseRadius = GLOBE_RADIUS - 0.12;
      const radialHeight = topRadius - baseRadius;
      const midRadius = baseRadius + radialHeight * 0.5;

      const pos = latLonToVector3(s.lat, s.lon, midRadius);
      // Flush tight-fit diorama tiles: scale horizontally to match the top-surface arc step
      // (~1.05x) so adjacent voxel blocks sit seamlessly edge-to-edge with zero dark cracks!
      const topScale = topRadius / GLOBE_RADIUS;
      const fitFactor = isLand ? 1.05 : 1.06;
      const w = Math.min(s.width * topScale * fitFactor, bandArcHeight * topScale * 1.18);
      const d = bandArcHeight * topScale * fitFactor;

      dummy.position.copy(pos);
      dummy.lookAt(0, 0, 0);
      dummy.rotateX(-Math.PI / 2);
      dummy.scale.set(w, radialHeight, d);
      dummy.updateMatrix();
      instanced.setMatrixAt(i, dummy.matrix);

      // Curated Monument Valley / Dorfromantik biome palette with gentle warm dune waves on deserts
      if (s.biome === 7) {
        const duneWave =
          0.5 +
          0.5 *
            Math.sin(s.lat * 0.42 + s.lon * 0.31 + Math.cos(s.lon * 0.18 - s.lat * 0.22) * 1.6);
        if (duneWave < 0.5) {
          color.copy(DESERT_SAND_SWATCHES[0]).lerp(DESERT_SAND_SWATCHES[1], duneWave * 2);
        } else {
          color.copy(DESERT_SAND_SWATCHES[1]).lerp(DESERT_SAND_SWATCHES[2], (duneWave - 0.5) * 2);
        }
      } else {
        const baseHex = DIORAMA_BIOME_COLORS[s.biome] ?? 0x599166;
        color.setHex(baseHex);
      }

      // Calm micro-variation so terrain looks tactile and sculptural without swallowing monuments
      const rand = (((i * 2654435761) >>> 24) / 255 - 0.5);
      const jitter = rand * (isLand ? 0.022 : 0.008);
      color.offsetHSL(0, jitter * 0.2, jitter);
      instanced.setColorAt(i, color);

      this.voxelCountryIds[i] = s.countryId;
      this.voxelIsLand[i] = isLand;
      this.voxelBaseColors[i * 3] = color.r;
      this.voxelBaseColors[i * 3 + 1] = color.g;
      this.voxelBaseColors[i * 3 + 2] = color.b;
    }

    instanced.instanceMatrix.needsUpdate = true;
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;
    this.terrainMesh = instanced;
    this.worldGroup.add(instanced);
  }

  private buildAtmosphereGlow() {
    const atmosphereMat = new THREE.ShaderMaterial({
      uniforms: {
        glowColor: { value: new THREE.Color(0x38bdf8) },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
          gl_FragColor = vec4(glowColor, intensity * 0.72);
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });

    const halo = new THREE.Mesh(new THREE.SphereGeometry(GLOBE_RADIUS + 0.92, 48, 32), atmosphereMat);
    this.worldGroup.add(halo);
  }

  private getSurfaceRadiusAt(lat: number, lon: number, extraOffset = 0.035): number {
    const gx = Math.min(
      this.geo.gridWidth - 1,
      Math.max(0, Math.floor(((lon + 180) / 360) * this.geo.gridWidth))
    );
    const gy = Math.min(
      this.geo.gridHeight - 1,
      Math.max(0, Math.floor(((90 - lat) / 180) * this.geo.gridHeight))
    );
    const elev = this.geo.elevationGrid[gy * this.geo.gridWidth + gx];
    return elevationToRadius(Math.max(3, elev)) + extraOffset;
  }

  private getLocalMaxSurfaceRadiusAt(lat: number, lon: number, extraOffset = 0.012): number {
    const step = 0.36;
    let maxR = this.getSurfaceRadiusAt(lat, lon, 0);
    const offsets: [number, number][] = [
      [step, 0],
      [-step, 0],
      [0, step],
      [0, -step],
    ];
    for (const [dLat, dLon] of offsets) {
      const r = this.getSurfaceRadiusAt(
        THREE.MathUtils.clamp(lat + dLat, -89.5, 89.5),
        lon + dLon,
        0
      );
      if (r > maxR) maxR = r;
    }
    return maxR + extraOffset;
  }

  private buildBaseCountryBorders() {
    const polylines: BorderPolyline[] = [];

    for (const rec of this.geo.countryList) {
      if (rec.id === '010' || rec.atlasName === 'Antarctica') continue;
      for (const poly of rec.polygons) {
        for (const ring of poly) {
          if (ring.length < 2) continue;
          let current: [number, number][] = [];
          let splitByAntimeridian = false;

          for (let i = 0; i < ring.length; i++) {
            const [lon, lat] = ring[i];
            if (current.length > 0) {
              const [prevLat, prevLon] = current[current.length - 1];
              if (Math.abs(lon - prevLon) > 90) {
                splitByAntimeridian = true;
                if (current.length >= 2) {
                  polylines.push({ points: current, closed: false });
                }
                current = [[lat, lon]];
                continue;
              }
              const dist = Math.hypot(lon - prevLon, lat - prevLat);
              // Simplify sub-0.35° micro-jitter while keeping crisp country silhouettes
              if (dist < 0.35 && i < ring.length - 1) continue;
              // Subdivide segments > 1.25° so lines hug stepped terrain voxels with zero clipping
              if (dist > 1.25) {
                const steps = Math.ceil(dist / 1.25);
                for (let s = 1; s < steps; s++) {
                  const t = s / steps;
                  current.push([prevLat + (lat - prevLat) * t, prevLon + (lon - prevLon) * t]);
                }
              }
            }
            current.push([lat, lon]);
          }

          if (current.length >= 2) {
            const first = current[0];
            const last = current[current.length - 1];
            const isClosed =
              !splitByAntimeridian &&
              current.length >= 4 &&
              Math.hypot(first[0] - last[0], first[1] - last[1]) < 0.15;
            if (isClosed) current.pop();
            if (current.length >= (isClosed ? 3 : 2)) {
              polylines.push({ points: current, closed: isClosed });
            }
          }
        }
      }
    }

    // Dual-layer cartographic country borders:
    // 1. Sleek dark midnight-slate under-casing ribbon (creates crisp contrast on bright Sahara sand & polar snow)
    // 2. Crisp luminous pale-cyan-ivory centerline stroke (pops cleanly across dark emerald jungles, oceans & night mode)
    const casingPositions: number[] = [];
    const casingIndices: number[] = [];
    const lineVertices: number[] = [];
    let ribbonVertexCursor = 0;

    const halfWidth = 0.0034;
    const casingOffset = 0.015;
    const lineOffset = 0.019;

    const normal = new THREE.Vector3();
    const dPrev = new THREE.Vector3();
    const dNext = new THREE.Vector3();
    const tangent = new THREE.Vector3();
    const binormal = new THREE.Vector3();
    const fallbackAxis = new THREE.Vector3(1, 0, 0);

    for (const poly of polylines) {
      const pts = poly.points;
      const n = pts.length;
      if (n < (poly.closed ? 3 : 2)) continue;

      // Sample local neighborhood peak & upward-smooth so widened 1.05x voxels never bury borders
      const r0 = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        r0[i] = this.getLocalMaxSurfaceRadiusAt(pts[i][0], pts[i][1], 0);
      }
      const rSmooth = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const iPrev = poly.closed ? (i - 1 + n) % n : Math.max(0, i - 1);
        const iNext = poly.closed ? (i + 1) % n : Math.min(n - 1, i + 1);
        const avg = r0[iPrev] * 0.25 + r0[i] * 0.5 + r0[iNext] * 0.25;
        rSmooth[i] = Math.max(r0[i], avg);
      }

      const casingPts: THREE.Vector3[] = new Array(n);
      const linePts: THREE.Vector3[] = new Array(n);
      for (let i = 0; i < n; i++) {
        casingPts[i] = latLonToVector3(pts[i][0], pts[i][1], rSmooth[i] + casingOffset);
        linePts[i] = latLonToVector3(pts[i][0], pts[i][1], rSmooth[i] + lineOffset);
      }

      const ringStart = ribbonVertexCursor;

      for (let i = 0; i < n; i++) {
        const p = casingPts[i];
        normal.copy(p).normalize();

        const hasPrev = poly.closed || i > 0;
        const hasNext = poly.closed || i < n - 1;
        const pPrev = casingPts[(i - 1 + n) % n];
        const pNext = casingPts[(i + 1) % n];

        let validPrev = false;
        let validNext = false;
        if (hasPrev) {
          dPrev.subVectors(p, pPrev);
          if (dPrev.lengthSq() > 1e-10) {
            dPrev.normalize();
            validPrev = true;
          }
        }
        if (hasNext) {
          dNext.subVectors(pNext, p);
          if (dNext.lengthSq() > 1e-10) {
            dNext.normalize();
            validNext = true;
          }
        }

        let miter = 1.0;
        if (validPrev && validNext) {
          tangent.copy(dPrev).add(dNext);
          if (tangent.lengthSq() < 1e-6) {
            tangent.copy(dNext);
          } else {
            const cosTurn = THREE.MathUtils.clamp(dPrev.dot(dNext), -0.95, 1.0);
            const halfSin = Math.sqrt(Math.max(0.2, (1 + cosTurn) * 0.5));
            miter = Math.min(1.25, 1.0 / halfSin);
          }
        } else if (validNext) {
          tangent.copy(dNext);
        } else if (validPrev) {
          tangent.copy(dPrev);
        } else {
          tangent.set(1, 0, 0);
        }

        tangent.addScaledVector(normal, -tangent.dot(normal));
        if (tangent.lengthSq() < 1e-8) {
          tangent.crossVectors(normal, Math.abs(normal.y) < 0.9 ? UP_VEC : fallbackAxis);
        }
        tangent.normalize();
        binormal.crossVectors(normal, tangent).normalize();

        const hw = halfWidth * miter;
        casingPositions.push(
          p.x + binormal.x * hw,
          p.y + binormal.y * hw,
          p.z + binormal.z * hw,
          p.x - binormal.x * hw,
          p.y - binormal.y * hw,
          p.z - binormal.z * hw
        );
        ribbonVertexCursor += 2;
      }

      const segCount = poly.closed ? n : n - 1;
      for (let i = 0; i < segCount; i++) {
        const vA = ringStart + i * 2;
        const vB = ringStart + ((i + 1) % n) * 2;
        casingIndices.push(vA + 1, vB + 1, vB, vA + 1, vB, vA);

        const lp1 = linePts[i];
        const lp2 = linePts[(i + 1) % n];
        lineVertices.push(lp1.x, lp1.y, lp1.z, lp2.x, lp2.y, lp2.z);
      }
    }

    const casingGeo = new THREE.BufferGeometry();
    casingGeo.setAttribute('position', new THREE.Float32BufferAttribute(casingPositions, 3));
    casingGeo.setIndex(casingIndices);
    const casingMat = new THREE.MeshBasicMaterial({
      color: DAY_BORDER_CASING_COLOR.clone(),
      transparent: true,
      opacity: 0.50,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.baseBorderCasingMat = casingMat;
    const casingMesh = new THREE.Mesh(casingGeo, casingMat);
    casingMesh.renderOrder = 1;
    this.worldGroup.add(casingMesh);

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVertices, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: DAY_BORDER_COLOR.clone(),
      transparent: true,
      opacity: 0.76,
      depthWrite: false,
    });
    this.baseBordersMat = lineMat;
    const borders = new THREE.LineSegments(lineGeo, lineMat);
    borders.renderOrder = 2;
    this.worldGroup.add(borders);
  }

  private buildNightCityLights() {
    // Glowing golden city light clusters around major monuments & capitals visible in Night Mode
    const pts: number[] = [];
    const seeds: [number, number][] = MONUMENTS.map((m) => [m.lat, m.lon]);
    for (const rec of this.geo.countryList) {
      if (rec.meta.states.length > 0) {
        for (const st of rec.meta.states) {
          seeds.push([st.lat, st.lon]);
        }
      }
    }

    for (const [lat, lon] of seeds) {
      for (let k = 0; k < 5; k++) {
        const jLat = lat + (Math.random() - 0.5) * 1.4;
        const jLon = lon + (Math.random() - 0.5) * 1.6;
        const r = this.getSurfaceRadiusAt(jLat, jLon, 0.05);
        const p = latLonToVector3(jLat, jLon, r);
        pts.push(p.x, p.y, p.z);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.nightCityLightsMat = new THREE.ShaderMaterial({
      uniforms: {
        uOpacity: { value: 0.0 },
        uSunDir: { value: new THREE.Vector3(1, 0, 0) },
        uUseTerminator: { value: 0.0 },
      },
      vertexShader: `
        uniform vec3 uSunDir;
        uniform float uUseTerminator;
        varying float vMask;
        void main() {
          vec3 n = normalize(position);
          float sunDot = dot(n, normalize(uSunDir));
          // Smoothly illuminate cities across twilight into full night when terminator masking is enabled
          float nightMask = smoothstep(0.10, -0.15, sunDot);
          vMask = mix(1.0, nightMask, uUseTerminator);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(56.0 / -mvPosition.z, 2.0, 5.2);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        varying float vMask;
        void main() {
          float alpha = uOpacity * vMask;
          if (alpha < 0.01) discard;
          // Crisp voxel square light with warm golden core
          vec2 uv = abs(gl_PointCoord - 0.5) * 2.0;
          float edge = max(uv.x, uv.y);
          float glow = 1.0 - smoothstep(0.45, 1.0, edge);
          vec3 col = mix(vec3(0.98, 0.72, 0.18), vec3(1.0, 0.95, 0.65), glow);
          gl_FragColor = vec4(col, alpha * (0.45 + 0.55 * glow));
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.nightCityLights = new THREE.Points(geo, this.nightCityLightsMat);
    this.worldGroup.add(this.nightCityLights);
  }

  private buildVoxelSun() {
    this.sunVoxelCore = new THREE.Group();
    this.sunVoxelShell = new THREE.Group();

    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xfffbeb,
      fog: false,
    });
    const innerGoldMat = new THREE.MeshBasicMaterial({
      color: 0xfde047,
      fog: false,
    });
    const flareMat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.88,
      fog: false,
    });

    // Stepped voxel sun sphere (white-hot core + golden photosphere + warm amber corners)
    const warmAmberMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      fog: false,
    });
    const coreMain = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.18, 1.18), coreMat);
    this.sunVoxelCore.add(coreMain);

    const slabGeoX = new THREE.BoxGeometry(1.48, 0.88, 0.88);
    const slabGeoY = new THREE.BoxGeometry(0.88, 1.48, 0.88);
    const slabGeoZ = new THREE.BoxGeometry(0.88, 0.88, 1.48);
    this.sunVoxelCore.add(new THREE.Mesh(slabGeoX, innerGoldMat));
    this.sunVoxelCore.add(new THREE.Mesh(slabGeoY, innerGoldMat));
    this.sunVoxelCore.add(new THREE.Mesh(slabGeoZ, innerGoldMat));

    const capGeoX = new THREE.BoxGeometry(1.68, 0.56, 0.56);
    const capGeoY = new THREE.BoxGeometry(0.56, 1.68, 0.56);
    const capGeoZ = new THREE.BoxGeometry(0.56, 0.56, 1.68);
    this.sunVoxelCore.add(new THREE.Mesh(capGeoX, warmAmberMat));
    this.sunVoxelCore.add(new THREE.Mesh(capGeoY, warmAmberMat));
    this.sunVoxelCore.add(new THREE.Mesh(capGeoZ, warmAmberMat));

    // Outer rotating voxel solar prominences & flare cubes
    const spikeGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
    const spikeOffsets: [number, number, number][] = [
      [1.06, 0, 0],
      [-1.06, 0, 0],
      [0, 1.06, 0],
      [0, -1.06, 0],
      [0, 0, 1.06],
      [0, 0, -1.06],
      [0.74, 0.74, 0.74],
      [-0.74, 0.74, 0.74],
      [0.74, -0.74, 0.74],
      [-0.74, -0.74, 0.74],
      [0.74, 0.74, -0.74],
      [-0.74, 0.74, -0.74],
      [0.74, -0.74, -0.74],
      [-0.74, -0.74, -0.74],
    ];
    for (const [sx, sy, sz] of spikeOffsets) {
      const m = new THREE.Mesh(spikeGeo, flareMat);
      m.position.set(sx, sy, sz);
      this.sunVoxelShell.add(m);
    }

    // Soft glowing volumetric solar corona + subtle sunburst rays sprite
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const cx = 128;
      const cy = 128;
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 120);
      grad.addColorStop(0.0, 'rgba(255, 254, 235, 1.0)');
      grad.addColorStop(0.16, 'rgba(254, 240, 138, 0.88)');
      grad.addColorStop(0.34, 'rgba(251, 191, 36, 0.42)');
      grad.addColorStop(0.56, 'rgba(249, 115, 22, 0.12)');
      grad.addColorStop(0.76, 'rgba(234, 88, 12, 0.02)');
      grad.addColorStop(0.92, 'rgba(234, 88, 12, 0.0)');
      grad.addColorStop(1.0, 'rgba(234, 88, 12, 0.0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);

      // Subtle 8-point sunburst flare rays fading completely well before sprite edge
      ctx.save();
      ctx.translate(cx, cy);
      for (let i = 0; i < 8; i++) {
        ctx.rotate(Math.PI / 4);
        const rayGrad = ctx.createLinearGradient(0, 0, 108, 0);
        rayGrad.addColorStop(0.0, 'rgba(255, 251, 235, 0.48)');
        rayGrad.addColorStop(0.38, 'rgba(251, 191, 36, 0.15)');
        rayGrad.addColorStop(0.78, 'rgba(249, 115, 22, 0.02)');
        rayGrad.addColorStop(1.0, 'rgba(249, 115, 22, 0.0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(0, -5);
        ctx.lineTo(108, 0);
        ctx.lineTo(0, 5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
    const coronaTex = new THREE.CanvasTexture(canvas);
    const coronaMat = new THREE.SpriteMaterial({
      map: coronaTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    this.sunCoronaSprite = new THREE.Sprite(coronaMat);
    this.sunCoronaSprite.scale.set(6.4, 6.4, 1);

    this.sunGroup.add(this.sunVoxelCore);
    this.sunGroup.add(this.sunVoxelShell);
    this.sunGroup.add(this.sunCoronaSprite);
    this.sunGroup.visible = false;
    this.worldGroup.add(this.sunGroup);
  }

  private buildCoordinateGrid() {
    this.gridGroup = new THREE.Group();
    const r = GLOBE_RADIUS + 0.54;

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    const accentMat = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });

    // Latitude rings every 15 degrees
    for (let lat = -75; lat <= 75; lat += 15) {
      const pts: THREE.Vector3[] = [];
      for (let lon = -180; lon <= 180; lon += 4) {
        pts.push(latLonToVector3(lat, lon, r));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      this.gridGroup.add(new THREE.Line(geo, lat === 0 ? accentMat : lineMat));
    }

    // Longitude meridians every 15 degrees
    for (let lon = -180; lon < 180; lon += 15) {
      const pts: THREE.Vector3[] = [];
      for (let lat = -86; lat <= 86; lat += 4) {
        pts.push(latLonToVector3(lat, lon, r));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      this.gridGroup.add(new THREE.Line(geo, lon === 0 ? accentMat : lineMat));
    }

    this.gridGroup.visible = false;
    this.worldGroup.add(this.gridGroup);
  }

  private buildVoxelClouds() {
    const cloudCount = 26;
    const seenMats = new Set<THREE.MeshStandardMaterial>();
    for (let i = 0; i < cloudCount; i++) {
      const mesh = createVoxelCloud(i + 1);
      mesh.scale.setScalar(0.84);
      mesh.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
          obj.material.transparent = true;
          obj.material.depthWrite = false;
          if (!seenMats.has(obj.material)) {
            seenMats.add(obj.material);
            this.cloudMaterials.push(obj.material);
          }
        }
      });
      const lat = -58 + ((i * 23.7) % 116);
      const lon = -180 + ((i * 47.3) % 360);
      const altitude = GLOBE_RADIUS + 0.64 + (i % 4) * 0.07;
      this.cloudsGroup.add(mesh);
      this.clouds.push({
        mesh,
        lat,
        lon,
        altitude,
        speed: 0.65 + (i % 5) * 0.22,
        bobPhase: i * 1.1,
      });
    }
  }

  private buildVoxelShips() {
    let variant = 0;
    for (const lane of OCEAN_SHIPPING_LANES) {
      const shipsPerLane = 2;
      for (let k = 0; k < shipsPerLane; k++) {
        const mesh = createVoxelShip(variant++);
        mesh.scale.setScalar(0.86);
        this.worldGroup.add(mesh);
        this.ships.push({
          mesh,
          lane,
          progress: (k / shipsPerLane + Math.random() * 0.15) % 1,
          speed: 0.011 + (variant % 3) * 0.003,
        });
      }
    }
  }

  private getISSOrbitRadius(altitudeKm: number): number {
    // Sit cleanly above the voxel cloud layer (5.89) while reflecting real altitude variations
    return GLOBE_RADIUS + 1.18 + (altitudeKm - 420) * 0.002;
  }

  private buildSpaceStation() {
    this.issStation = createVoxelSpaceStation();
    this.issStation.group.scale.setScalar(0.62);
    this.issGroup.add(this.issStation.group);

    // Nadir telemetry beam linking the ISS straight down to its sub-satellite point on Earth
    const beamGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 1, 0),
    ]);
    const beamMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
    });
    this.issNadirBeam = new THREE.Line(beamGeo, beamMat);
    this.issGroup.add(this.issNadirBeam);

    // Sub-satellite ground footprint concentric reticle rings on Earth's surface
    this.issGroundInnerRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const innerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.055, 0.082, 24),
      this.issGroundInnerRingMat
    );
    innerRing.rotation.x = -Math.PI / 2;
    this.issGroundRingGroup.add(innerRing);

    this.issGroundOuterRingMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    this.issGroundOuterRing = new THREE.Mesh(
      new THREE.RingGeometry(0.13, 0.16, 28),
      this.issGroundOuterRingMat
    );
    this.issGroundOuterRing.rotation.x = -Math.PI / 2;
    this.issGroundRingGroup.add(this.issGroundOuterRing);
    this.issGroup.add(this.issGroundRingGroup);

    // Orbit track ribbon group (past wake + future predicted 65-min path)
    this.issGroup.add(this.issOrbitGroup);
    this.worldGroup.add(this.issGroup);

    // Start live NORAD 25544 telemetry polling & immediately build initial orbit track
    this.issTracker.start();
    this.rebuildISSOrbitTrack(Date.now());
  }

  private rebuildISSOrbitTrack(nowMs: number) {
    this.issLastOrbitRebuildMs = nowMs;

    if (this.issFutureOrbitLine) {
      this.issOrbitGroup.remove(this.issFutureOrbitLine);
      this.issFutureOrbitLine.geometry.dispose();
      (this.issFutureOrbitLine.material as THREE.Material).dispose();
      this.issFutureOrbitLine = null;
    }
    if (this.issPastOrbitLine) {
      this.issOrbitGroup.remove(this.issPastOrbitLine);
      this.issPastOrbitLine.geometry.dispose();
      (this.issPastOrbitLine.material as THREE.Material).dispose();
      this.issPastOrbitLine = null;
    }

    const sample = this.issTracker.getCurrentState(nowMs);
    const orbitRadius = this.getISSOrbitRadius(sample.altitudeKm);
    const { past, future } = this.issTracker.getOrbitTrack(nowMs, 28, 65, 30);

    const futurePts = future.map(([lat, lon]) => latLonToVector3(lat, lon, orbitRadius));
    const futureGeo = new THREE.BufferGeometry().setFromPoints(futurePts);
    const futureMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.62 * this.issOpacity,
    });
    this.issFutureOrbitLine = new THREE.Line(futureGeo, futureMat);
    this.issOrbitGroup.add(this.issFutureOrbitLine);

    const pastPts = past.map(([lat, lon]) => latLonToVector3(lat, lon, orbitRadius));
    const pastGeo = new THREE.BufferGeometry().setFromPoints(pastPts);
    const pastMat = new THREE.LineBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.34 * this.issOpacity,
    });
    this.issPastOrbitLine = new THREE.Line(pastGeo, pastMat);
    this.issOrbitGroup.add(this.issPastOrbitLine);

    this.issOrbitGroup.visible = this.issShowOrbit;
  }

  // Selected-country diorama spotlight: gently illuminate selected nation like a museum tabletop plateau
  // while subtly calming surrounding countries (~65% brightness, preserving warm natural hues!)
  private applyCountrySpotlight(selectedId: string | null) {
    if (!this.terrainMesh || !this.terrainMesh.instanceColor) return;
    const arr = this.terrainMesh.instanceColor.array as Float32Array;
    const count = this.voxelCountryIds.length;

    for (let i = 0; i < count; i++) {
      const baseR = this.voxelBaseColors[i * 3];
      const baseG = this.voxelBaseColors[i * 3 + 1];
      const baseB = this.voxelBaseColors[i * 3 + 2];

      if (!selectedId) {
        arr[i * 3] = baseR;
        arr[i * 3 + 1] = baseG;
        arr[i * 3 + 2] = baseB;
      } else if (this.voxelCountryIds[i] === selectedId) {
        // Warm, clean diorama illumination on selected country so monuments pop clearly
        arr[i * 3] = Math.min(1, baseR * 1.10 + 0.025);
        arr[i * 3 + 1] = Math.min(1, baseG * 1.09 + 0.024);
        arr[i * 3 + 2] = Math.min(1, baseB * 1.06 + 0.018);
      } else if (this.voxelIsLand[i]) {
        // Subtle calm dim (~65% brightness, mild 22% desaturation — never flat muddy grey!)
        const lum = baseR * 0.3 + baseG * 0.59 + baseB * 0.11;
        arr[i * 3] = (baseR * 0.78 + lum * 0.22) * 0.65;
        arr[i * 3 + 1] = (baseG * 0.78 + lum * 0.22) * 0.65;
        arr[i * 3 + 2] = (baseB * 0.78 + lum * 0.22) * 0.68;
      } else {
        // Slightly calmer deeper ocean framing the illuminated landmass
        arr[i * 3] = baseR * 0.86;
        arr[i * 3 + 1] = baseG * 0.89;
        arr[i * 3 + 2] = baseB * 0.93;
      }
    }
    this.terrainMesh.instanceColor.needsUpdate = true;
  }

  // Extract deduplicated, subdivided continuous polylines for a country's polygon rings
  private getCountryPolylines(countryId: string): BorderPolyline[] {
    const cached = this.countryPolylineCache.get(countryId);
    if (cached) return cached;

    const rec = this.geo.countries.get(countryId);
    const polylines: BorderPolyline[] = [];
    if (!rec) return polylines;

    for (const poly of rec.polygons) {
      for (const ring of poly) {
        if (ring.length < 3) continue;
        let current: [number, number][] = [];
        let splitByAntimeridian = false;

        for (let i = 0; i < ring.length; i++) {
          const [lon, lat] = ring[i];
          if (current.length > 0) {
            const [prevLat, prevLon] = current[current.length - 1];
            if (Math.abs(lon - prevLon) > 90) {
              splitByAntimeridian = true;
              if (current.length >= 2) {
                polylines.push({ points: current, closed: false });
              }
              current = [[lat, lon]];
              continue;
            }
            const dist = Math.hypot(lon - prevLon, lat - prevLat);
            // Deduplicate jittery micro-vertices while preserving final vertex
            if (dist < 0.08 && i < ring.length - 1) continue;
            if (dist > 1.35) {
              const steps = Math.ceil(dist / 1.35);
              for (let s = 1; s < steps; s++) {
                const t = s / steps;
                current.push([prevLat + (lat - prevLat) * t, prevLon + (lon - prevLon) * t]);
              }
            }
          }
          current.push([lat, lon]);
        }

        if (current.length >= 2) {
          const first = current[0];
          const last = current[current.length - 1];
          const isClosed =
            !splitByAntimeridian &&
            current.length >= 4 &&
            Math.hypot(first[0] - last[0], first[1] - last[1]) < 0.15;
          if (isClosed) current.pop();
          if (current.length >= (isClosed ? 3 : 2)) {
            polylines.push({ points: current, closed: isClosed });
          }
        }
      }
    }

    this.countryPolylineCache.set(countryId, polylines);
    return polylines;
  }

  // Stitch disconnected grid-edge segments (e.g. Voronoi state borders) into smooth continuous polylines
  private stitchSegmentsToPolylines(
    segments: [number, number, number, number][],
    smoothPasses = 2
  ): BorderPolyline[] {
    if (!segments.length) return [];
    const quantKey = (lat: number, lon: number) =>
      `${Math.round(lat * 10000)},${Math.round(lon * 10000)}`;

    const adj = new Map<string, number[]>();
    const addAdj = (k: string, idx: number) => {
      let arr = adj.get(k);
      if (!arr) {
        arr = [];
        adj.set(k, arr);
      }
      arr.push(idx);
    };

    for (let i = 0; i < segments.length; i++) {
      const [lat1, lon1, lat2, lon2] = segments[i];
      addAdj(quantKey(lat1, lon1), i);
      addAdj(quantKey(lat2, lon2), i);
    }

    const used = new Uint8Array(segments.length);
    const polylines: BorderPolyline[] = [];

    const walkDirection = (startLat: number, startLon: number): [number, number][] => {
      const pts: [number, number][] = [];
      let curLat = startLat;
      let curLon = startLon;
      while (true) {
        const key = quantKey(curLat, curLon);
        const candidates = adj.get(key);
        if (!candidates) break;
        let nextSeg = -1;
        for (let c = 0; c < candidates.length; c++) {
          if (!used[candidates[c]]) {
            nextSeg = candidates[c];
            break;
          }
        }
        if (nextSeg === -1) break;
        used[nextSeg] = 1;
        const [aLat, aLon, bLat, bLon] = segments[nextSeg];
        const distA = Math.hypot(aLat - curLat, aLon - curLon);
        const distB = Math.hypot(bLat - curLat, bLon - curLon);
        if (distA <= distB) {
          curLat = bLat;
          curLon = bLon;
        } else {
          curLat = aLat;
          curLon = aLon;
        }
        pts.push([curLat, curLon]);
      }
      return pts;
    };

    for (let i = 0; i < segments.length; i++) {
      if (used[i]) continue;
      used[i] = 1;
      const [aLat, aLon, bLat, bLon] = segments[i];
      const forward = walkDirection(bLat, bLon);
      const backward = walkDirection(aLat, aLon);
      backward.reverse();
      const chain: [number, number][] = [...backward, [aLat, aLon], [bLat, bLon], ...forward];
      if (chain.length < 2) continue;

      const first = chain[0];
      const last = chain[chain.length - 1];
      const closed = chain.length >= 4 && Math.hypot(first[0] - last[0], first[1] - last[1]) < 0.01;
      if (closed) chain.pop();

      // Gentle Laplacian smoothing turns pixel-grid staircases into sleek organic borders
      let pts = chain;
      for (let pass = 0; pass < smoothPasses; pass++) {
        const n = pts.length;
        if (n < 3) break;
        const nextPts: [number, number][] = new Array(n);
        for (let k = 0; k < n; k++) {
          if (!closed && (k === 0 || k === n - 1)) {
            nextPts[k] = pts[k];
          } else {
            const prev = pts[(k - 1 + n) % n];
            const cur = pts[k];
            const next = pts[(k + 1) % n];
            nextPts[k] = [
              prev[0] * 0.25 + cur[0] * 0.5 + next[0] * 0.25,
              prev[1] * 0.25 + cur[1] * 0.5 + next[1] * 0.25,
            ];
          }
        }
        pts = nextPts;
      }

      polylines.push({ points: pts, closed });
    }

    return polylines;
  }

  // Builds a sleek, continuous, zero-flap 3D sphere-frame tube mesh along polylines
  private buildTubeGeometryFromPolylines(
    polylines: BorderPolyline[],
    radiusOffset: number,
    tubeRadius: number,
    radialSegments = 6,
    heightScale = 0.72
  ): THREE.BufferGeometry {
    const positions: number[] = [];
    const indices: number[] = [];
    let vertexCursor = 0;

    const normal = new THREE.Vector3();
    const dPrev = new THREE.Vector3();
    const dNext = new THREE.Vector3();
    const tangent = new THREE.Vector3();
    const binormal = new THREE.Vector3();

    const cosTable: number[] = [];
    const sinTable: number[] = [];
    for (let k = 0; k < radialSegments; k++) {
      const angle = (k / radialSegments) * Math.PI * 2;
      cosTable.push(Math.cos(angle) * tubeRadius * heightScale);
      sinTable.push(Math.sin(angle) * tubeRadius);
    }

    for (const poly of polylines) {
      const rawPts = poly.points;
      const n = rawPts.length;
      if (n < (poly.closed ? 3 : 2)) continue;

      // Sample local neighborhood peak & gently smooth terrain height so border glides cleanly above stepped voxels
      const r0 = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        r0[i] = this.getLocalMaxSurfaceRadiusAt(rawPts[i][0], rawPts[i][1], radiusOffset);
      }
      const r1 = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const iPrev = poly.closed ? (i - 1 + n) % n : Math.max(0, i - 1);
        const iNext = poly.closed ? (i + 1) % n : Math.min(n - 1, i + 1);
        const avg = r0[iPrev] * 0.25 + r0[i] * 0.5 + r0[iNext] * 0.25;
        r1[i] = Math.max(r0[i], avg);
      }
      const rSmooth = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const iPrev = poly.closed ? (i - 1 + n) % n : Math.max(0, i - 1);
        const iNext = poly.closed ? (i + 1) % n : Math.min(n - 1, i + 1);
        rSmooth[i] = r1[iPrev] * 0.25 + r1[i] * 0.5 + r1[iNext] * 0.25 + 0.004;
      }

      const pts3D: THREE.Vector3[] = new Array(n);
      for (let i = 0; i < n; i++) {
        pts3D[i] = latLonToVector3(rawPts[i][0], rawPts[i][1], rSmooth[i]);
      }

      const ringStart = vertexCursor;

      for (let i = 0; i < n; i++) {
        const p = pts3D[i];
        normal.copy(p).normalize();

        const hasPrev = poly.closed || i > 0;
        const hasNext = poly.closed || i < n - 1;
        const pPrev = pts3D[(i - 1 + n) % n];
        const pNext = pts3D[(i + 1) % n];

        let validPrev = false;
        let validNext = false;
        if (hasPrev) {
          dPrev.subVectors(p, pPrev);
          if (dPrev.lengthSq() > 1e-10) {
            dPrev.normalize();
            validPrev = true;
          }
        }
        if (hasNext) {
          dNext.subVectors(pNext, p);
          if (dNext.lengthSq() > 1e-10) {
            dNext.normalize();
            validNext = true;
          }
        }

        let miter = 1.0;
        if (validPrev && validNext) {
          tangent.copy(dPrev).add(dNext);
          if (tangent.lengthSq() < 1e-6) {
            tangent.copy(dNext);
          } else {
            const cosTurn = THREE.MathUtils.clamp(dPrev.dot(dNext), -0.95, 1.0);
            const halfSin = Math.sqrt(Math.max(0.2, (1 + cosTurn) * 0.5));
            miter = Math.min(1.28, 1.0 / halfSin);
          }
        } else if (validNext) {
          tangent.copy(dNext);
        } else if (validPrev) {
          tangent.copy(dPrev);
        } else {
          tangent.set(1, 0, 0);
        }

        // Project tangent cleanly onto sphere tangent plane
        tangent.addScaledVector(normal, -tangent.dot(normal));
        if (tangent.lengthSq() < 1e-8) {
          tangent.crossVectors(normal, Math.abs(normal.y) < 0.9 ? UP_VEC : new THREE.Vector3(1, 0, 0));
        }
        tangent.normalize();
        binormal.crossVectors(normal, tangent).normalize();

        for (let k = 0; k < radialSegments; k++) {
          const c = cosTable[k];
          const s = sinTable[k] * miter;
          positions.push(
            p.x + normal.x * c + binormal.x * s,
            p.y + normal.y * c + binormal.y * s,
            p.z + normal.z * c + binormal.z * s
          );
        }
        vertexCursor += radialSegments;
      }

      const segCount = poly.closed ? n : n - 1;
      for (let i = 0; i < segCount; i++) {
        const rA = ringStart + i * radialSegments;
        const rB = ringStart + ((i + 1) % n) * radialSegments;
        for (let k = 0; k < radialSegments; k++) {
          const kNext = (k + 1) % radialSegments;
          const a0 = rA + k;
          const a1 = rA + kNext;
          const b0 = rB + k;
          const b1 = rB + kNext;
          indices.push(a0, b0, a1, b0, b1, a1);
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    return geo;
  }

  private disposeGroupMeshes(group: THREE.Group | null) {
    if (!group) return;
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        (obj.material as THREE.Material).dispose();
      }
    });
    this.worldGroup.remove(group);
  }

  // Sleek, razor-clean luminous golden contour + subtle translucent halo around the selected country
  // Scales smoothly thinner on small/island nations so landmarks always shine cleanly above the outline
  private buildCountry3DBorderGroup(countryId: string): THREE.Group {
    const group = new THREE.Group();
    const polylines = this.getCountryPolylines(countryId);
    if (!polylines.length) return group;

    const rec = this.geo.countries.get(countryId);
    let countrySpanArc = 0.5;
    if (rec) {
      const dLat = Math.max(0.15, rec.bbox.maxLat - rec.bbox.minLat);
      const rawDLon = rec.bbox.maxLon - rec.bbox.minLon;
      const dLon = rawDLon > 180 ? dLat * 1.4 : Math.max(0.15, rawDLon);
      const cosMid = Math.max(0.22, Math.cos(rec.centroidLat * DEG2RAD));
      countrySpanArc = Math.min(
        dLat * DEG2RAD * GLOBE_RADIUS,
        dLon * cosMid * DEG2RAD * GLOBE_RADIUS
      );
    }

    const sizeT = THREE.MathUtils.clamp((countrySpanArc - 0.08) / (1.0 - 0.08), 0, 1);
    const coreRadius = THREE.MathUtils.lerp(0.0014, 0.0038, sizeT);
    const glowRadius = THREE.MathUtils.lerp(0.0032, 0.0082, sizeT);
    const borderOffset = 0.009;

    // 1. Crisp delicate golden core contour seated snugly on terrain (well beneath monument pedestals)
    const coreGeo = this.buildTubeGeometryFromPolylines(polylines, borderOffset, coreRadius, 6, 0.72);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.renderOrder = 3;
    group.add(coreMesh);

    // 2. Subtle soft warm golden-amber outer glow halo
    const glowGeo = this.buildTubeGeometryFromPolylines(polylines, borderOffset, glowRadius, 6, 0.65);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.20,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.selectedBorderGlowMat = glowMat;
    const glowMesh = new THREE.Mesh(glowGeo, glowMat);
    glowMesh.renderOrder = 2;
    group.add(glowMesh);

    return group;
  }

  private updateHoverBorder(countryId: string | null) {
    if (this.hoverBorderGroup) {
      this.disposeGroupMeshes(this.hoverBorderGroup);
      this.hoverBorderGroup = null;
    }
    if (!countryId || countryId === this.selectedCountryId) return;

    const polylines = this.getCountryPolylines(countryId);
    if (!polylines.length) return;

    const group = new THREE.Group();
    // Sleek crisp thin luminous ice-white line (clearly brighter & elevated above base country borders)
    const coreGeo = this.buildTubeGeometryFromPolylines(polylines, 0.012, 0.0032, 5, 0.7);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xf0f9ff,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.renderOrder = 4;
    group.add(coreMesh);

    const haloGeo = this.buildTubeGeometryFromPolylines(polylines, 0.012, 0.0068, 5, 0.6);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.20,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.renderOrder = 3;
    group.add(haloMesh);

    this.hoverBorderGroup = group;
    this.worldGroup.add(group);
  }

  private updateHoverStateBorder(countryId: string | null, stateName: string | null) {
    if (this.hoverStateGroup) {
      this.disposeGroupMeshes(this.hoverStateGroup);
      this.hoverStateGroup = null;
    }
    if (!countryId || !stateName) return;

    const segs = this.geo.getSingleStateBorderSegments(countryId, stateName);
    if (!segs.length) return;

    const polylines = this.stitchSegmentsToPolylines(segs, 2);
    if (!polylines.length) return;

    const group = new THREE.Group();
    const coreGeo = this.buildTubeGeometryFromPolylines(polylines, 0.011, 0.0020, 5, 0.65);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xa5f3fc,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.renderOrder = 4;
    group.add(coreMesh);

    this.hoverStateGroup = group;
    this.worldGroup.add(group);
  }

  private updateSelectedBorder(countryId: string | null) {
    if (this.selectedBorderGroup) {
      this.disposeGroupMeshes(this.selectedBorderGroup);
      this.selectedBorderGroup = null;
      this.selectedBorderGlowMat = null;
    }
    if (!countryId) return;

    this.selectedBorderGroup = this.buildCountry3DBorderGroup(countryId);
    this.worldGroup.add(this.selectedBorderGroup);
  }

  private updateStateBorders(countryId: string | null) {
    if (this.stateBorderMesh) {
      this.worldGroup.remove(this.stateBorderMesh);
      this.stateBorderMesh.geometry.dispose();
      (this.stateBorderMesh.material as THREE.Material).dispose();
      this.stateBorderMesh = null;
    }
    if (!countryId) {
      this.stateBorderOpacityTarget = 0;
      return;
    }

    const segs = this.geo.getStateBorderSegments(countryId);
    if (!segs.length) return;

    // Stitch & gently smooth internal state lines so they read as delicate cartographic threads
    const polylines = this.stitchSegmentsToPolylines(segs, 2);
    const verts: number[] = [];
    for (const poly of polylines) {
      const pts = poly.points;
      const n = pts.length;
      const count = poly.closed ? n : n - 1;
      for (let i = 0; i < count; i++) {
        const [lat1, lon1] = pts[i];
        const [lat2, lon2] = pts[(i + 1) % n];
        const r1 = this.getLocalMaxSurfaceRadiusAt(lat1, lon1, 0.011);
        const r2 = this.getLocalMaxSurfaceRadiusAt(lat2, lon2, 0.011);
        const p1 = latLonToVector3(lat1, lon1, r1);
        const p2 = latLonToVector3(lat2, lon2, r2);
        verts.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    const material = new THREE.LineBasicMaterial({
      color: 0xf8fafc,
      transparent: true,
      opacity: 0, // fades in smoothly
      depthWrite: false,
    });
    this.stateBorderMesh = new THREE.LineSegments(geometry, material);
    this.stateBorderMesh.renderOrder = 3;
    this.worldGroup.add(this.stateBorderMesh);
    this.stateBorderOpacityTarget = this.settings.showStateBorders ? 0.32 : 0;
  }

  private clearSpawnedMonuments() {
    for (const sm of this.spawnedMonuments) {
      for (const mesh of sm.disposableMeshes) {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      }
      this.monumentsGroup.remove(sm.root);
    }
    this.spawnedMonuments = [];
    this.callbacks.onPinsUpdate([]);
  }

  // Gently trims excessive empty horizontal overhang on flat ground slabs for globe-mounted
  // miniatures only (never touches MonumentPreviewEngine sidebar models or upper architecture).
  private tidyGlobeMonumentBase(group: THREE.Group) {
    let hasUpper = false;
    let uMinX = Infinity;
    let uMaxX = -Infinity;
    let uMinZ = Infinity;
    let uMaxZ = -Infinity;

    for (const child of group.children) {
      if (!(child instanceof THREE.Mesh)) continue;
      const bottom = child.position.y - child.scale.y * 0.5;
      if (bottom >= 0.05) {
        hasUpper = true;
        uMinX = Math.min(uMinX, child.position.x - child.scale.x * 0.5);
        uMaxX = Math.max(uMaxX, child.position.x + child.scale.x * 0.5);
        uMinZ = Math.min(uMinZ, child.position.z - child.scale.z * 0.5);
        uMaxZ = Math.max(uMaxZ, child.position.z + child.scale.z * 0.5);
      }
    }
    if (!hasUpper) return;

    const padX = Math.max(0.14, (uMaxX - uMinX) * 0.14);
    const padZ = Math.max(0.14, (uMaxZ - uMinZ) * 0.14);
    const snugMinX = Math.min(-0.42, uMinX - padX);
    const snugMaxX = Math.max(0.42, uMaxX + padX);
    const snugMinZ = Math.min(-0.42, uMinZ - padZ);
    const snugMaxZ = Math.max(0.42, uMaxZ + padZ);

    for (const child of group.children) {
      if (!(child instanceof THREE.Mesh)) continue;
      const bottom = child.position.y - child.scale.y * 0.5;
      const isFlatBase = bottom < 0.045 && child.scale.y <= 0.15 && Math.max(child.scale.x, child.scale.z) > 1.15;
      if (!isFlatBase) continue;

      const curMinX = child.position.x - child.scale.x * 0.5;
      const curMaxX = child.position.x + child.scale.x * 0.5;
      const curMinZ = child.position.z - child.scale.z * 0.5;
      const curMaxZ = child.position.z + child.scale.z * 0.5;

      const nextMinX = Math.max(curMinX, snugMinX);
      const nextMaxX = Math.min(curMaxX, snugMaxX);
      const nextMinZ = Math.max(curMinZ, snugMinZ);
      const nextMaxZ = Math.min(curMaxZ, snugMaxZ);

      if (nextMaxX - nextMinX >= 0.65 && nextMaxZ - nextMinZ >= 0.65) {
        child.scale.x = nextMaxX - nextMinX;
        child.scale.z = nextMaxZ - nextMinZ;
        child.position.x = (nextMinX + nextMaxX) * 0.5;
        child.position.z = (nextMinZ + nextMaxZ) * 0.5;
      }
    }
  }

  /**
   * Screen-space proximity pick for spawned landmarks. Measures the distance from the click to the
   * on-screen segment between each landmark's base and crown (front-facing ones only) and returns the
   * nearest within a size-aware tolerance.
   */
  private pickMonumentNearScreenPoint(
    clientX: number,
    clientY: number,
    rect: DOMRect,
    extraPx = 0
  ): string | null {
    const base = new THREE.Vector3();
    const crown = new THREE.Vector3();
    const toCam = new THREE.Vector3();
    let bestId: string | null = null;
    let bestDist = Infinity;

    for (const sm of this.spawnedMonuments) {
      base.copy(sm.anchorPos);
      crown.copy(sm.pinPos);
      this.monumentsGroup.localToWorld(base);
      this.monumentsGroup.localToWorld(crown);

      // Skip landmarks on the far side of the globe
      toCam.copy(this.camera.position).sub(base).normalize();
      if (base.clone().normalize().dot(toCam) < 0.08) continue;

      const b = base.clone().project(this.camera);
      const c = crown.clone().project(this.camera);
      if (b.z > 1 || c.z > 1) continue;

      const bx = (b.x * 0.5 + 0.5) * rect.width + rect.left;
      const by = (-b.y * 0.5 + 0.5) * rect.height + rect.top;
      const cx = (c.x * 0.5 + 0.5) * rect.width + rect.left;
      const cy = (-c.y * 0.5 + 0.5) * rect.height + rect.top;

      // Distance from click to the base→crown segment
      const dx = cx - bx;
      const dy = cy - by;
      const lenSq = dx * dx + dy * dy;
      let t = lenSq > 0 ? ((clientX - bx) * dx + (clientY - by) * dy) / lenSq : 0;
      t = Math.max(0, Math.min(1, t));
      const px = bx + t * dx;
      const py = by + t * dy;
      const dist = Math.hypot(clientX - px, clientY - py);

      // Tight, zoom-independent tolerance: only forgive near-misses beside the model (never empty terrain)
      const tolerance = Math.min(34, Math.max(18, Math.sqrt(lenSq) * 0.12 + 14)) + extraPx;
      if (dist <= tolerance && dist < bestDist) {
        bestDist = dist;
        bestId = sm.data.id;
      }
    }
    return bestId;
  }

  private spawnMonumentsForCountry(countryId: string) {
    this.clearSpawnedMonuments();
    const list = getMonumentsForCountry(countryId);
    if (!list.length) return;

    // Heavy landmark model registry loads on demand (preloaded after first paint); retry once ready
    if (!areMonumentModelsLoaded()) {
      ensureMonumentModels()
        .then(() => {
          if (!this.disposed && this.selectedCountryId === countryId) {
            this.spawnMonumentsForCountry(countryId);
          }
        })
        .catch(() => {});
      return;
    }

    const now = this.clock.getElapsedTime();
    const n = list.length;

    // 1. Build models, tidy overly wide flat slabs for globe miniatures, and measure true footprints
    const builtGroups: THREE.Group[] = new Array(n);
    const localRadii: number[] = new Array(n);
    const localHeights: number[] = new Array(n);
    const localMinYs: number[] = new Array(n);
    const box = new THREE.Box3();
    const size = new THREE.Vector3();

    for (let i = 0; i < n; i++) {
      const built = buildVoxelMonument(list[i].modelType);
      this.tidyGlobeMonumentBase(built.group);
      box.setFromObject(built.group);
      box.getSize(size);

      builtGroups[i] = built.group;
      localRadii[i] = Math.max(0.38, Math.hypot(size.x, size.z) * 0.5);
      localHeights[i] = Math.max(0.45, size.y);
      localMinYs[i] = Number.isFinite(box.min.y) ? box.min.y : 0;
    }

    const avgLocalR = localRadii.reduce((acc, r) => acc + r, 0) / n;

    // 2. Compute true unit-sphere directions, country geographic span, & pairwise spacing
    const rec = this.geo.countries.get(countryId);
    const origDirs: THREE.Vector3[] = list.map((m) => latLonToVector3(m.lat, m.lon, 1).normalize());
    const nnDists: number[] = new Array(n).fill(0.65);
    const local3Spacing: number[] = new Array(n).fill(0.65);
    let refSpacing = 0.65;
    let clusterR = 0.25;

    if (n > 1) {
      const sortedNNs: number[] = [];
      for (let i = 0; i < n; i++) {
        const distsFromI: number[] = [];
        for (let j = 0; j < n; j++) {
          if (i === j) continue;
          const dot = THREE.MathUtils.clamp(origDirs[i].dot(origDirs[j]), -1, 1);
          const arcDist = GLOBE_RADIUS * Math.acos(dot);
          distsFromI.push(arcDist);
        }
        distsFromI.sort((a, b) => a - b);
        nnDists[i] = distsFromI[0];
        const k = Math.min(3, distsFromI.length);
        let sumK = 0;
        for (let m = 0; m < k; m++) sumK += distsFromI[m];
        local3Spacing[i] = sumK / k;
        sortedNNs.push(distsFromI[0]);
      }
      sortedNNs.sort((a, b) => a - b);
      const medianNN = sortedNNs[Math.floor(n * 0.5)];
      const p25NN = sortedNNs[Math.floor(n * 0.25)];

      const meanDir = new THREE.Vector3();
      for (const u of origDirs) meanDir.add(u);
      if (meanDir.lengthSq() > 1e-6) meanDir.normalize();

      clusterR = 0;
      for (const u of origDirs) {
        const dot = THREE.MathUtils.clamp(meanDir.dot(u), -1, 1);
        const arc = GLOBE_RADIUS * Math.acos(dot);
        if (arc > clusterR) clusterR = arc;
      }

      const packingSpacing = Math.sqrt((Math.PI * Math.max(0.03, clusterR) ** 2) / n) * 0.88;
      refSpacing = Math.min(medianNN * 0.55 + p25NN * 0.45, packingSpacing * 0.96);
    }

    // Measure the country's real physical span on the globe so miniatures stay proportional to its borders
    let countrySpanArc = Math.max(0.06, clusterR * 1.8);
    let countryAreaArc = Math.PI * Math.max(0.04, clusterR) ** 2;
    if (rec) {
      const dLat = Math.max(0.18, rec.bbox.maxLat - rec.bbox.minLat);
      const rawDLon = rec.bbox.maxLon - rec.bbox.minLon;
      const dLon = rawDLon > 180 ? Math.max(0.25, (clusterR * 2) / (DEG2RAD * GLOBE_RADIUS)) : Math.max(0.18, rawDLon);
      const cosMid = Math.max(0.22, Math.cos(rec.centroidLat * DEG2RAD));
      const spanLatArc = dLat * DEG2RAD * GLOBE_RADIUS;
      const spanLonArc = dLon * cosMid * DEG2RAD * GLOBE_RADIUS;
      countrySpanArc = Math.min(spanLatArc, spanLonArc);
      countryAreaArc = spanLatArc * spanLonArc * 0.48;
    }

    // 3. Adaptive per-country & per-cluster scale: medium & large countries stay unchanged,
    // while small/compact countries (e.g. Slovenia, Belgium, Switzerland, Lebanon, Qatar, Cyprus, Luxembourg, Singapore)
    // scale smoothly down to fine architectural miniatures that fit neatly inside their borders
    const areaPackingSpacing = Math.sqrt(Math.max(0.0002, countryAreaArc) / Math.max(1, n)) * 0.84;
    const boundedSpacing = Math.min(refSpacing, areaPackingSpacing);
    const rawScale = boundedSpacing / (Math.max(0.55, avgLocalR) * 2.35);
    // Gentle small-country trim ONLY below rawScale = 0.022 (medium/large countries remain 100% identical)
    const smallCountryTrim =
      rawScale < 0.022
        ? THREE.MathUtils.lerp(0.78, 1.0, THREE.MathUtils.clamp((rawScale - 0.006) / (0.022 - 0.006), 0, 1))
        : 1.0;
    const countryScale = THREE.MathUtils.clamp(rawScale * smallCountryTrim, 0.006, 0.136);

    const targetScales: number[] = new Array(n);
    const footprintRadii: number[] = new Array(n);
    for (let i = 0; i < n; i++) {
      const modelNorm = THREE.MathUtils.clamp(0.88 / Math.max(0.55, localRadii[i]), 0.78, 1.08);
      // Shrink tightly clustered city monuments (like downtown Dubai / Abu Dhabi / Paris) slightly more
      // so they sit accurately at their true neighborhood without spilling across the country
      const localIdeal = (nnDists[i] * 0.55 + local3Spacing[i] * 0.45) / (Math.max(0.55, localRadii[i]) * 2.25);
      const clusterFactor = n > 2 ? THREE.MathUtils.clamp(localIdeal / Math.max(0.001, countryScale), 0.65, 1.04) : 1.0;
      targetScales[i] = THREE.MathUtils.clamp(countryScale * modelNorm * clusterFactor, 0.0055, 0.138);
      // Include sleek octagonal pedestal collar in collision radius
      footprintRadii[i] = localRadii[i] * targetScales[i] * 1.06;
    }

    // 4. Country-contained spherical tangential repulsion / de-overlap solver (42 iterations)
    const dirs: THREE.Vector3[] = origDirs.map((d) => d.clone());
    const origInside: boolean[] = list.map((m) => this.geo.isPointInCountry(countryId, m.lat, m.lon));

    // Safe interior reference direction for coastal/offshore landmarks (prevents pushing them out to sea)
    const interiorDir = new THREE.Vector3();
    if (rec && this.geo.isPointInCountry(countryId, rec.centroidLat, rec.centroidLon)) {
      interiorDir.copy(latLonToVector3(rec.centroidLat, rec.centroidLon, 1).normalize());
    } else {
      let insideCount = 0;
      for (let i = 0; i < n; i++) {
        if (origInside[i]) {
          interiorDir.add(origDirs[i]);
          insideCount++;
        }
      }
      if (insideCount > 0) {
        interiorDir.normalize();
      } else if (rec) {
        interiorDir.copy(latLonToVector3(rec.centroidLat, rec.centroidLon, 1).normalize());
      } else {
        interiorDir.copy(origDirs[0]);
      }
    }

    // Seed tiny deterministic golden-angle separation if any two monuments share identical coordinates
    const seedTangentA = new THREE.Vector3();
    const seedTangentB = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        if (dirs[i].distanceToSquared(dirs[j]) < 1e-7) {
          const refAxis = Math.abs(dirs[j].y) < 0.9 ? UP_VEC : new THREE.Vector3(1, 0, 0);
          seedTangentA.crossVectors(dirs[j], refAxis).normalize();
          seedTangentB.crossVectors(dirs[j], seedTangentA).normalize();
          const angle = j * 2.39996323; // golden angle
          dirs[j]
            .addScaledVector(seedTangentA, Math.cos(angle) * 0.0012)
            .addScaledVector(seedTangentB, Math.sin(angle) * 0.0012)
            .normalize();
        }
      }
    }

    const avgWorldR = footprintRadii.reduce((acc, r) => acc + r, 0) / n;
    // Tight geographic drift cap so landmarks stay faithfully near their true city/region
    const maxDriftArc = Math.min(
      0.20,
      Math.max(avgWorldR * 2.4, Math.min(clusterR * 0.24, countrySpanArc * 0.28))
    );
    const maxDriftRad = maxDriftArc / GLOBE_RADIUS;

    const posA = new THREE.Vector3();
    const posB = new THREE.Vector3();
    const diff = new THREE.Vector3();
    const midNormal = new THREE.Vector3();
    const tangentPush = new THREE.Vector3();
    const driftTan = new THREE.Vector3();
    const probeDir = new THREE.Vector3();
    const lowDir = new THREE.Vector3();
    const highDir = new THREE.Vector3();

    const clampInsideCountry = (idx: number) => {
      const candidate = dirs[idx];
      const { lat, lon } = vector3ToLatLon(candidate);
      if (origInside[idx]) {
        if (this.geo.isPointInCountry(countryId, lat, lon)) return;
        // Binary search back along the great-circle arc toward the true original coordinate
        // so the monument stops strictly inside the country's real border
        lowDir.copy(origDirs[idx]);
        highDir.copy(candidate);
        for (let step = 0; step < 6; step++) {
          probeDir.copy(lowDir).add(highDir).normalize();
          const pLL = vector3ToLatLon(probeDir);
          if (this.geo.isPointInCountry(countryId, pLL.lat, pLL.lon)) {
            lowDir.copy(probeDir);
          } else {
            highDir.copy(probeDir);
          }
        }
        candidate.copy(lowDir);
      } else {
        // Coastal / island landmark just outside coarse polygon: never push further away from country interior
        const origDot = origDirs[idx].dot(interiorDir);
        const curDot = candidate.dot(interiorDir);
        if (curDot < origDot - 1e-4) {
          candidate.lerp(origDirs[idx], 0.65).normalize();
        }
      }
    };

    const iterations = 42;
    for (let iter = 0; iter < iterations; iter++) {
      let anyOverlap = false;
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          posA.copy(dirs[i]).multiplyScalar(GLOBE_RADIUS);
          posB.copy(dirs[j]).multiplyScalar(GLOBE_RADIUS);
          diff.subVectors(posB, posA);
          const dist = diff.length();
          const minSep = (footprintRadii[i] + footprintRadii[j]) * 1.18;

          if (dist < minSep) {
            anyOverlap = true;
            const overlap = minSep - dist;
            midNormal.copy(dirs[i]).add(dirs[j]);
            if (midNormal.lengthSq() < 1e-8) {
              midNormal.copy(dirs[i]);
            } else {
              midNormal.normalize();
            }

            if (dist > 1e-6) {
              tangentPush.copy(diff).addScaledVector(midNormal, -diff.dot(midNormal));
            } else {
              const refAxis = Math.abs(midNormal.y) < 0.9 ? UP_VEC : new THREE.Vector3(1, 0, 0);
              tangentPush.crossVectors(midNormal, refAxis);
            }
            if (tangentPush.lengthSq() < 1e-10) continue;
            tangentPush.normalize();

            const step = overlap * 0.48;
            posA.addScaledVector(tangentPush, -step);
            posB.addScaledVector(tangentPush, step);
            dirs[i].copy(posA).normalize();
            dirs[j].copy(posB).normalize();
          }
        }
      }

      // Tight angular drift clamp + hard country-boundary containment
      for (let i = 0; i < n; i++) {
        const limitRad = origInside[i] ? maxDriftRad : maxDriftRad * 0.6;
        const dot = THREE.MathUtils.clamp(dirs[i].dot(origDirs[i]), -1, 1);
        const angle = Math.acos(dot);
        if (angle > limitRad) {
          driftTan.copy(dirs[i]).addScaledVector(origDirs[i], -dot);
          if (driftTan.lengthSq() > 1e-10) {
            driftTan.normalize();
            dirs[i]
              .copy(origDirs[i])
              .multiplyScalar(Math.cos(limitRad))
              .addScaledVector(driftTan, Math.sin(limitRad))
              .normalize();
          }
        }
        clampInsideCountry(i);
      }

      if (!anyOverlap) break;
    }

    // 5. Place monuments on de-overlapped anchors atop sleek octagonal miniature pedestals
    const isDenseCountry = n >= 10;
    const pedestalHeight = 0.28;
    const pedestalTopY = 0.18;

    for (let idx = 0; idx < n; idx++) {
      const monument = list[idx];
      const finalDir = dirs[idx];
      const { lat: finalLat, lon: finalLon } = vector3ToLatLon(finalDir);
      // Sample local neighborhood peak and lift cleanly ABOVE country border outlines (0.009 + tube radius)
      const surfaceR = this.getLocalMaxSurfaceRadiusAt(finalLat, finalLon, 0.022);
      const anchorPos = finalDir.clone().multiplyScalar(surfaceR);
      const normal = finalDir.clone();

      const root = new THREE.Group();
      root.position.copy(anchorPos);
      root.quaternion.setFromUnitVectors(UP_VEC, normal);
      root.userData.monumentId = monument.id;

      const pedestalR = Math.max(0.46, Math.min(0.98, localRadii[idx] * 1.03));

      // Sleek dark-slate octagonal miniature diorama plinth grounding the monument cleanly above borders
      const plinthGeo = new THREE.CylinderGeometry(pedestalR, pedestalR * 1.12, pedestalHeight, 8);
      const plinthMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.72,
        metalness: 0.14,
        flatShading: true,
      });
      const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
      plinthMesh.position.y = pedestalTopY - pedestalHeight * 0.5;
      plinthMesh.renderOrder = 8;
      plinthMesh.userData.monumentId = monument.id;
      root.add(plinthMesh);

      // Subtle glowing octagonal pedestal collar ring
      const ringGeo = new THREE.RingGeometry(pedestalR * 1.02, pedestalR * 1.16, 8);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.rotation.z = Math.PI / 8;
      ringMesh.position.y = pedestalTopY - 0.01;
      ringMesh.renderOrder = 9;
      ringMesh.userData.monumentId = monument.id;
      root.add(ringMesh);

      // Mount actual 3D voxel monument cleanly atop the pedestal (always above country border outline!)
      const monumentGroup = builtGroups[idx];
      monumentGroup.position.y = pedestalTopY - localMinYs[idx] + 0.004;
      monumentGroup.traverse((obj) => {
        obj.userData.monumentId = monument.id;
        if (obj instanceof THREE.Mesh) {
          obj.renderOrder = 8;
        }
      });
      root.add(monumentGroup);

      const targetScale = targetScales[idx];
      root.scale.setScalar(0.001);
      this.monumentsGroup.add(root);

      // Project pin anchor directly above the de-overlapped 3D monument crown
      const pinLift = (pedestalTopY + localHeights[idx]) * targetScale + Math.max(0.014, targetScale * 0.42);
      const pinPos = anchorPos.clone().addScaledVector(normal, pinLift);

      this.spawnedMonuments.push({
        data: monument,
        root,
        anchorPos,
        pinPos,
        spawnTime: now + idx * (isDenseCountry ? 0.025 : 0.075),
        targetScale,
        ringMesh,
        disposableMeshes: [plinthMesh, ringMesh],
      });
    }
  }

  public selectCountry(countryId: string | null) {
    this.issFollowMode = false;
    this.selectedCountryId = countryId;
    this.selectedMonumentId = null;
    this.lastHoveredStateKey = null;
    this.updateHoverStateBorder(null, null);

    if (!countryId) {
      this.applyCountrySpotlight(null);
      this.updateSelectedBorder(null);
      this.updateStateBorders(null);
      this.clearSpawnedMonuments();
      this.flyToWorldView();
      return;
    }

    const rec = this.geo.countries.get(countryId);
    if (!rec) return;

    this.applyCountrySpotlight(countryId);
    this.updateHoverBorder(null);
    this.updateSelectedBorder(countryId);
    this.updateStateBorders(countryId);
    this.spawnMonumentsForCountry(countryId);

    const metaDist = rec.meta.focusDistance ?? 11.0;
    const dLat = Math.max(0.2, rec.bbox.maxLat - rec.bbox.minLat);
    const rawDLon = rec.bbox.maxLon - rec.bbox.minLon;
    const dLon = rawDLon > 180 ? dLat * 1.4 : Math.max(0.2, rawDLon);
    const cosMid = Math.max(0.22, Math.cos(rec.centroidLat * DEG2RAD));
    const visualRadiusArc =
      Math.hypot(dLat * DEG2RAD * GLOBE_RADIUS, dLon * cosMid * DEG2RAD * GLOBE_RADIUS) * 0.5;
    // Automatically zoom closer into compact/small nations (e.g. Slovenia, UAE, Singapore, Qatar, Luxembourg)
    // so miniature landmarks fill the view crisply
    const compactFitDist = THREE.MathUtils.clamp(GLOBE_RADIUS + Math.max(0.58, visualRadiusArc * 5.2), 5.58, 13.8);
    const dist = Math.min(metaDist, compactFitDist);
    this.flyToLatLon(rec.centroidLat, rec.centroidLon, dist, 1.05);
  }

  public focusMonument(monumentId: string) {
    const m = MONUMENTS.find((x) => x.id === monumentId);
    if (!m) return;

    if (this.selectedCountryId !== m.countryId) {
      this.selectedCountryId = m.countryId;
      this.applyCountrySpotlight(m.countryId);
      this.updateHoverBorder(null);
      this.updateSelectedBorder(m.countryId);
      this.updateStateBorders(m.countryId);
      this.spawnMonumentsForCountry(m.countryId);
    }

    this.selectedMonumentId = monumentId;
    // Focus directly on the de-overlapped 3D monument position if spawned
    const spawned = this.spawnedMonuments.find((sm) => sm.data.id === monumentId);
    const focusCoords = spawned ? vector3ToLatLon(spawned.anchorPos) : { lat: m.lat, lon: m.lon };
    const monScale = spawned ? spawned.targetScale : 0.08;
    const scaleT = THREE.MathUtils.clamp((monScale - 0.006) / (0.11 - 0.006), 0, 1);

    // Zoom proportionally closer for miniature monuments on compact countries so they frame like crisp 3D dioramas
    const endDist = THREE.MathUtils.lerp(5.48, 7.35, scaleT);
    const latOffset = THREE.MathUtils.lerp(0.32, 2.4, scaleT);
    const lonOffset = THREE.MathUtils.lerp(0.22, 1.4, scaleT);
    const viewLat = THREE.MathUtils.clamp(focusCoords.lat - latOffset, -84, 84);
    const viewLon = focusCoords.lon + lonOffset;
    const endPos = latLonToVector3(viewLat, viewLon, endDist);

    this.cameraTween = {
      startPos: this.camera.position.clone(),
      endPos,
      startTarget: this.controls.target.clone(),
      endTarget: new THREE.Vector3(0, 0, 0),
      startTime: this.clock.getElapsedTime(),
      duration: 0.95,
    };
  }

  public focusLatLon(lat: number, lon: number, distance = 9.4) {
    this.flyToLatLon(lat, lon, distance, 0.95);
  }

  public focusISS(enableFollow = true) {
    this.issFollowMode = enableFollow;
    const nowMs = Date.now();
    const iss = this.issTracker.getCurrentState(nowMs);
    this.rebuildISSOrbitTrack(nowMs);
    // Offset slightly south/east in camera framing so the station pops sharply over Earth's horizon
    const viewLat = THREE.MathUtils.clamp(iss.lat - 4, -82, 82);
    this.flyToLatLon(viewLat, iss.lon, 11.4, 1.05);
  }

  public setISSFollow(follow: boolean) {
    this.issFollowMode = follow;
  }

  public setShowISSOrbit(show: boolean) {
    this.issShowOrbit = show;
    this.issOrbitGroup.visible = show;
  }

  public focusRealtimeSun() {
    const subsolar = getRealtimeSolarSubpoint(new Date());
    // Frame a cinematic twilight-terminator view (~100° east of subsolar noon) so Earth sits centered
    // with its sunlit day half + glowing night city lights, and the blazing 3D Voxel Sun shines visibly in frame beside Earth
    let viewLon = subsolar.lon + 100;
    if (viewLon > 180) viewLon -= 360;
    const viewLat = THREE.MathUtils.clamp(subsolar.lat * 0.45 + 10, -58, 58);
    // Pull back slightly on narrower/portrait screens so both Earth and the 3D Voxel Sun stay cleanly in view
    const aspectBoost = this.camera.aspect < 1.25 ? (1.25 - this.camera.aspect) * 6.5 : 0;
    const fitDist = THREE.MathUtils.clamp(18.2 + aspectBoost, 18.2, 22.5);
    this.flyToLatLon(viewLat, viewLon, fitDist, 1.05);
  }

  public flyToWorldView() {
    const dir = this.camera.position.clone().normalize();
    if (dir.lengthSq() < 0.01) dir.set(0, 0.35, 1).normalize();
    const endPos = dir.multiplyScalar(16.8);

    this.cameraTween = {
      startPos: this.camera.position.clone(),
      endPos,
      startTarget: this.controls.target.clone(),
      endTarget: new THREE.Vector3(0, 0, 0),
      startTime: this.clock.getElapsedTime(),
      duration: 1.05,
    };
  }

  private flyToLatLon(lat: number, lon: number, distance: number, duration = 1.0) {
    const endPos = latLonToVector3(lat, lon, distance);
    this.cameraTween = {
      startPos: this.camera.position.clone(),
      endPos,
      startTarget: this.controls.target.clone(),
      endTarget: new THREE.Vector3(0, 0, 0),
      startTime: this.clock.getElapsedTime(),
      duration,
    };
  }

  /** Low / Balanced / Ultra: tunes render resolution, cloud count and ocean ship traffic. */
  public setGraphicsQuality(quality: GraphicsQuality) {
    this.quality = quality;
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const ratioCap = quality === 'low' ? 1 : quality === 'balanced' ? 1.5 : 2;
    this.cloudLimit = quality === 'low' ? 6 : quality === 'balanced' ? 16 : this.clouds.length;
    this.shipStride = quality === 'low' ? 3 : 1;
    this.renderer.setPixelRatio(Math.min(dpr, ratioCap));
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h);
    this.clouds.forEach((c, i) => {
      c.mesh.visible = i < this.cloudLimit;
    });
    this.ships.forEach((s, i) => {
      s.mesh.visible = i % this.shipStride === 0;
    });
  }

  public getGraphicsQuality(): GraphicsQuality {
    return this.quality;
  }

  public updateSettings(next: GlobeSettings) {
    this.settings = { ...next };
    this.controls.autoRotate = next.autoRotate && !this.issFollowMode;
    this.gridGroup.visible = next.showGrid;
    this.issGroup.visible = next.showISS;
    if (!next.showISS) {
      this.issFollowMode = false;
      this.callbacks.onISSUpdate?.(null);
    }
    this.stateBorderOpacityTarget = this.selectedCountryId && next.showStateBorders ? 0.32 : 0;
  }

  public zoomBy(deltaFactor: number) {
    this.cameraTween = null;
    const offset = this.camera.position.clone().sub(this.controls.target);
    const currentLen = offset.length();
    // Scale altitude above the globe surface smoothly so close-up zoom buttons feel silky and precise
    const surfaceAlt = Math.max(0.2, currentLen - GLOBE_RADIUS);
    const nextLen = THREE.MathUtils.clamp(
      GLOBE_RADIUS + surfaceAlt * deltaFactor,
      this.controls.minDistance,
      this.controls.maxDistance
    );
    offset.setLength(nextLen);
    this.camera.position.copy(this.controls.target).add(offset);
  }

  public resetNorth() {
    const dist = this.camera.position.length();
    const { lat, lon } = vector3ToLatLon(this.camera.position);
    this.flyToLatLon(lat, lon, dist, 0.55);
  }

  private bindEvents() {
    const dom = this.renderer.domElement;

    const onPointerMove = (e: PointerEvent) => {
      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      // Live telemetry: lat/lon of the globe point under the cursor (mouse/pen only)
      if (e.pointerType === 'touch') {
        this.cursorLatLon = null;
      } else {
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const surfaceHit = this.raycaster.intersectObject(this.pickSphere, false);
        this.cursorLatLon = surfaceHit.length > 0 ? vector3ToLatLon(surfaceHit[0].point) : null;
      }

      if (this.isPointerDown) {
        if (this.issFollowMode) {
          const dragDist = Math.hypot(
            e.clientX - this.pointerDownPos.x,
            e.clientY - this.pointerDownPos.y
          );
          if (dragDist > 10) {
            this.issFollowMode = false;
            this.callbacks.onISSFollowChange?.(false);
          }
        }
        return;
      }

      this.raycaster.setFromCamera(this.pointer, this.camera);

      // Check ISS space station hover first only in World View (unclickable when a country is selected)
      if (this.settings.showISS && this.issStation && !this.selectedCountryId) {
        const issHits = this.raycaster.intersectObjects(this.issStation.group.children, true);
        if (issHits.length > 0) {
          dom.style.cursor = 'pointer';
          this.callbacks.onHoverCountry(null);
          return;
        }
      }

      // Check spawned monument hover first
      if (this.spawnedMonuments.length > 0) {
        const monHits = this.raycaster.intersectObjects(this.monumentsGroup.children, true);
        if (monHits.length > 0) {
          dom.style.cursor = 'pointer';
          let obj: THREE.Object3D | null = monHits[0].object;
          while (obj && !obj.userData.monumentId) obj = obj.parent;
          const mId = obj?.userData.monumentId as string | undefined;
          const mon = mId ? MONUMENTS.find((x) => x.id === mId) : undefined;
          if (mon) {
            const rec = this.geo.countries.get(mon.countryId);
            const stateKey = `${mon.countryId}:${mon.region}`;
            if (stateKey !== this.lastHoveredStateKey) {
              this.lastHoveredStateKey = stateKey;
              this.updateHoverStateBorder(mon.countryId, mon.region);
            }
            this.callbacks.onHoverCountry({
              mode: 'state',
              countryId: mon.countryId,
              name: mon.region,
              parentCountryName: mon.countryName,
              stateLabel: rec?.meta.stateLabel.replace(/s$/, '') || 'State',
              flag: mon.countryFlag,
              monumentCount: 1,
              featuredMonumentName: mon.name,
              x: e.clientX,
              y: e.clientY,
            });
          } else {
            this.callbacks.onHoverCountry(null);
          }
          return;
        }
      }

      // Raycast globe surface for country or state hover
      const hits = this.raycaster.intersectObject(this.pickSphere, false);
      if (hits.length > 0) {
        const { lat, lon } = vector3ToLatLon(hits[0].point);
        const countryId = this.geo.lookupCountryAt(lat, lon);

        if (countryId) {
          dom.style.cursor = 'pointer';
          const rec = this.geo.countries.get(countryId);

          // If hovering INSIDE the currently selected country -> show & highlight the individual State/Province!
          if (this.selectedCountryId && countryId === this.selectedCountryId && rec) {
            if (this.lastHoveredCountryId !== null) {
              this.lastHoveredCountryId = null;
              this.updateHoverBorder(null);
            }
            const state = this.geo.lookupStateAt(countryId, lat, lon);
            if (state) {
              const stateKey = `${countryId}:${state.name}`;
              if (stateKey !== this.lastHoveredStateKey) {
                this.lastHoveredStateKey = stateKey;
                this.updateHoverStateBorder(countryId, state.name);
              }
              const countryMons = getMonumentsForCountry(countryId);
              const stateMons = countryMons.filter(
                (m) =>
                  m.region.toLowerCase() === state.name.toLowerCase() ||
                  state.name.toLowerCase().includes(m.region.toLowerCase()) ||
                  m.region.toLowerCase().includes(state.name.toLowerCase())
              );
              this.callbacks.onHoverCountry({
                mode: 'state',
                countryId,
                name: state.name,
                parentCountryName: rec.meta.name,
                stateLabel: rec.meta.stateLabel.replace(/s$/, ''),
                flag: rec.meta.flag,
                monumentCount: stateMons.length,
                featuredMonumentName: stateMons[0]?.name,
                x: e.clientX,
                y: e.clientY,
              });
              return;
            }
          }

          // Otherwise hovering an unselected country -> highlight country border & show country tooltip
          if (this.lastHoveredStateKey !== null) {
            this.lastHoveredStateKey = null;
            this.updateHoverStateBorder(null, null);
          }
          if (countryId !== this.lastHoveredCountryId) {
            this.lastHoveredCountryId = countryId;
            this.updateHoverBorder(countryId);
          }
          if (rec) {
            this.callbacks.onHoverCountry({
              mode: 'country',
              countryId,
              name: rec.meta.name,
              flag: rec.meta.flag,
              monumentCount: getMonumentsForCountry(countryId).length,
              x: e.clientX,
              y: e.clientY,
            });
          }
          return;
        }
      }

      dom.style.cursor = 'grab';
      if (this.lastHoveredCountryId !== null) {
        this.lastHoveredCountryId = null;
        this.updateHoverBorder(null);
      }
      if (this.lastHoveredStateKey !== null) {
        this.lastHoveredStateKey = null;
        this.updateHoverStateBorder(null, null);
      }
      this.callbacks.onHoverCountry(null);
    };

    const onPointerDown = (e: PointerEvent) => {
      this.isPointerDown = true;
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
      dom.style.cursor = 'grabbing';
    };

    const onPointerUp = (e: PointerEvent) => {
      this.isPointerDown = false;
      dom.style.cursor = 'grab';
      const moved = Math.hypot(
        e.clientX - this.pointerDownPos.x,
        e.clientY - this.pointerDownPos.y
      );
      if (moved > 6) return; // Was a drag/orbit, not a click

      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);

      // 0. Check if clicked directly on the orbiting ISS space station (disabled when a country is selected so monuments underneath are easy to click)
      if (this.settings.showISS && this.issStation && !this.selectedCountryId) {
        const issHits = this.raycaster.intersectObjects(this.issStation.group.children, true);
        if (issHits.length > 0) {
          this.callbacks.onSelectISS?.();
          return;
        }
      }

      // 1. Check if clicked directly on a 3D monument
      if (this.spawnedMonuments.length > 0) {
        const monHits = this.raycaster.intersectObjects(this.monumentsGroup.children, true);
        if (monHits.length > 0) {
          let obj: THREE.Object3D | null = monHits[0].object;
          while (obj && !obj.userData.monumentId) obj = obj.parent;
          if (obj?.userData.monumentId) {
            this.callbacks.onSelectMonument(obj.userData.monumentId);
            return;
          }
        }

        // 1b. Forgiving screen-space pick: tiny voxel models have gaps, so a click that lands just
        // beside / between blocks must still select the landmark instead of the country underneath.
        const nearId = this.pickMonumentNearScreenPoint(
          e.clientX,
          e.clientY,
          rect,
          e.pointerType === 'touch' ? 14 : 0
        );
        if (nearId) {
          this.callbacks.onSelectMonument(nearId);
          return;
        }
      }

      // 2. Otherwise check if clicked on a country or a state inside the selected country
      const hits = this.raycaster.intersectObject(this.pickSphere, false);
      if (hits.length > 0) {
        const { lat, lon } = vector3ToLatLon(hits[0].point);
        const countryId = this.geo.lookupCountryAt(lat, lon);
        if (countryId) {
          if (this.selectedCountryId && countryId === this.selectedCountryId) {
            const state = this.geo.lookupStateAt(countryId, lat, lon);
            if (state) {
              const countryMons = getMonumentsForCountry(countryId);
              const stateMon = countryMons.find(
                (m) =>
                  m.region.toLowerCase() === state.name.toLowerCase() ||
                  state.name.toLowerCase().includes(m.region.toLowerCase()) ||
                  m.region.toLowerCase().includes(state.name.toLowerCase())
              );
              if (stateMon) {
                this.callbacks.onSelectMonument(stateMon.id);
              } else {
                this.focusLatLon(state.lat, state.lon, 8.8);
              }
              return;
            }
          }
          this.callbacks.onSelectCountry(countryId);
        }
      }
    };

    const onPointerLeave = () => {
      this.isPointerDown = false;
      this.cursorLatLon = null;
      this.lastHoveredCountryId = null;
      this.lastHoveredStateKey = null;
      this.updateHoverBorder(null);
      this.updateHoverStateBorder(null, null);
      this.callbacks.onHoverCountry(null);
    };

    const onResize = () => {
      if (this.disposed) return;
      const w = this.container.clientWidth || window.innerWidth;
      const h = this.container.clientHeight || window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    };

    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    // Store cleanup on instance
    this.cleanupEvents = () => {
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
    };
  }

  private cleanupEvents: () => void = () => {};

  /** Pause/resume the WebGL render loop cleanly when full-screen overlays (like the G/ Community Forum) cover the globe. */
  public setPaused(paused: boolean) {
    if (this.paused === paused) return;
    this.paused = paused;
    if (paused) {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    } else if (!this.disposed) {
      // Reset clock delta so resuming has zero time-jump stutter
      this.clock.getDelta();
      if (!this.rafId) {
        this.animate();
      }
    }
  }

  private animate = () => {
    if (this.disposed || this.paused) {
      this.rafId = 0;
      return;
    }
    this.rafId = requestAnimationFrame(this.animate);

    const delta = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.getElapsedTime();

    // 1. Smooth spherical camera tweening
    if (this.cameraTween) {
      const tRaw = (elapsed - this.cameraTween.startTime) / this.cameraTween.duration;
      const t = Math.min(1, Math.max(0, tRaw));
      // Cubic ease out
      const ease = 1 - Math.pow(1 - t, 3);

      // Spherical direction interpolation so camera glides gracefully around the globe instead of clipping through it
      const startDir = this.cameraTween.startPos.clone().normalize();
      const endDir = this.cameraTween.endPos.clone().normalize();
      const startLen = this.cameraTween.startPos.length();
      const endLen = this.cameraTween.endPos.length();

      const qStart = new THREE.Quaternion().setFromUnitVectors(UP_VEC, startDir);
      const qEnd = new THREE.Quaternion().setFromUnitVectors(UP_VEC, endDir);
      const qCur = qStart.clone().slerp(qEnd, ease);
      const curDir = UP_VEC.clone().applyQuaternion(qCur).normalize();
      const curLen = THREE.MathUtils.lerp(startLen, endLen, ease);

      this.camera.position.copy(curDir.multiplyScalar(curLen));
      this.controls.target.lerpVectors(
        this.cameraTween.startTarget,
        this.cameraTween.endTarget,
        ease
      );

      if (t >= 1) {
        this.cameraTween = null;
      }
    }

    // 2. Smooth Day / Night / Real-Time Astronomical Sun lighting interpolation
    const isRealtimeSun = this.settings.realtimeSun;
    const isNightMode = !isRealtimeSun && this.settings.nightMode;
    const isDarkAtmosphere = isRealtimeSun || isNightMode;

    if (isRealtimeSun) {
      const nowMs = Date.now();
      if (nowMs - this.lastSunCalcMs > 1000 || this.lastSunCalcMs === 0) {
        this.lastSunCalcMs = nowMs;
        const subsolar = getRealtimeSolarSubpoint(new Date(nowMs));
        this.realtimeSunDir.copy(latLonToVector3(subsolar.lat, subsolar.lon, 1)).normalize();
      }

      this.sunGroup.visible = true;
      this.sunGroup.position.copy(this.realtimeSunDir).multiplyScalar(9.0);
      this.sunVoxelCore.rotation.y = elapsed * 0.28;
      this.sunVoxelCore.rotation.x = elapsed * 0.16;
      this.sunVoxelShell.rotation.y = -elapsed * 0.36;
      this.sunVoxelShell.rotation.z = elapsed * 0.22;
      const coronaPulse = 6.3 + Math.sin(elapsed * 2.4) * 0.45;
      this.sunCoronaSprite.scale.set(coronaPulse, coronaPulse, 1);
    } else {
      this.sunGroup.visible = false;
    }

    this.ambientLight.intensity = THREE.MathUtils.lerp(
      this.ambientLight.intensity,
      isRealtimeSun ? 0.13 : isNightMode ? 0.14 : 0.48,
      delta * 3.5
    );
    this.hemiLight.intensity = THREE.MathUtils.lerp(
      this.hemiLight.intensity,
      isRealtimeSun ? 0.16 : isNightMode ? 0.15 : 0.68,
      delta * 3.5
    );
    this.sunLight.intensity = THREE.MathUtils.lerp(
      this.sunLight.intensity,
      isRealtimeSun ? 2.65 : isNightMode ? 2.1 : 1.75,
      delta * 3.5
    );
    this.rimLight.intensity = THREE.MathUtils.lerp(
      this.rimLight.intensity,
      isRealtimeSun ? 0.28 : isNightMode ? 0.42 : 0.62,
      delta * 3.5
    );

    // City lights glow across the entire globe in Night Mode, or ONLY on the real night/twilight side in Real-Time Sun mode
    const cityOpacityTarget = isRealtimeSun ? 0.96 : isNightMode ? 0.92 : 0.0;
    this.nightCityLightsMat.uniforms.uOpacity.value = THREE.MathUtils.lerp(
      this.nightCityLightsMat.uniforms.uOpacity.value,
      cityOpacityTarget,
      delta * 3.5
    );
    this.nightCityLightsMat.uniforms.uUseTerminator.value = THREE.MathUtils.lerp(
      this.nightCityLightsMat.uniforms.uUseTerminator.value,
      isRealtimeSun ? 1.0 : 0.0,
      delta * 4.5
    );
    this.nightCityLightsMat.uniforms.uSunDir.value.copy(this.realtimeSunDir);

    const hasSelection = this.selectedCountryId !== null;
    if (this.baseBordersMat) {
      this.baseBordersMat.color.lerp(isDarkAtmosphere ? NIGHT_BORDER_COLOR : DAY_BORDER_COLOR, delta * 3.5);
      const targetLineOpacity = isDarkAtmosphere
        ? hasSelection
          ? 0.62
          : 0.85
        : hasSelection
          ? 0.54
          : 0.76;
      this.baseBordersMat.opacity = THREE.MathUtils.lerp(
        this.baseBordersMat.opacity,
        targetLineOpacity,
        delta * 3.5
      );
    }
    if (this.baseBorderCasingMat) {
      this.baseBorderCasingMat.color.lerp(
        isDarkAtmosphere ? NIGHT_BORDER_CASING_COLOR : DAY_BORDER_CASING_COLOR,
        delta * 3.5
      );
      const targetCasingOpacity = isDarkAtmosphere
        ? hasSelection
          ? 0.26
          : 0.38
        : hasSelection
          ? 0.36
          : 0.50;
      this.baseBorderCasingMat.opacity = THREE.MathUtils.lerp(
        this.baseBorderCasingMat.opacity,
        targetCasingOpacity,
        delta * 3.5
      );
    }

    if (isRealtimeSun) {
      // Exact astronomical real-time sunlight vector + subtle cool night-side earthshine rim
      this.sunLight.position.copy(this.realtimeSunDir).multiplyScalar(22.0);
      this.sunLight.color.setHex(0xfff6e0);
      this.rimLight.position.copy(this.realtimeSunDir).multiplyScalar(-16.0);
    } else if (isNightMode) {
      // Gently orbit sun vector for dynamic twilight terminator
      const sunAngle = elapsed * 0.12 + 0.8;
      this.sunLight.position.set(Math.cos(sunAngle) * 18, 6.5, Math.sin(sunAngle) * 18);
      this.sunLight.color.setHex(0xffd28a);
      this.rimLight.position.set(-Math.cos(sunAngle) * 15, -5.0, -Math.sin(sunAngle) * 15);
    } else {
      // Classic 3/4 architectural studio key + opposite cool rim relative to viewer so
      // stepped terrain facets and 3D monuments always show crisp sculptural depth
      const camDir = this.camera.position.clone().normalize();
      const refUp = Math.abs(camDir.y) < 0.94 ? UP_VEC : new THREE.Vector3(0, 0, 1);
      const camRight = new THREE.Vector3().crossVectors(refUp, camDir).normalize();
      const camUp = new THREE.Vector3().crossVectors(camDir, camRight).normalize();

      this.sunLight.position
        .copy(camDir)
        .multiplyScalar(13.5)
        .addScaledVector(camRight, 8.8)
        .addScaledVector(camUp, 7.6);
      this.sunLight.color.setHex(0xfff4e0);

      this.rimLight.position
        .copy(camDir)
        .multiplyScalar(-9.0)
        .addScaledVector(camRight, -11.5)
        .addScaledVector(camUp, -4.5);
    }

    // 3. Fade internal state/province borders smoothly & gently breathe selected country halo
    if (this.stateBorderMesh) {
      const mat = this.stateBorderMesh.material as THREE.LineBasicMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, this.stateBorderOpacityTarget, delta * 5.0);
    }
    if (this.selectedBorderGlowMat) {
      this.selectedBorderGlowMat.opacity = 0.22 + Math.sin(elapsed * 2.4) * 0.06;
    }

    // 4. Smart Cloud Zoom Fade + drift + Zoom-Adaptive Orbit Sensitivity
    const camDist = this.camera.position.length();
    // Gently reduce orbit rotation speed as you zoom deep into compact countries so navigation stays precise
    const altAboveSurface = Math.max(0, camDist - GLOBE_RADIUS);
    this.controls.rotateSpeed = THREE.MathUtils.clamp(0.08 + altAboveSurface * 0.06, 0.08, 0.65);
    this.controls.zoomSpeed = THREE.MathUtils.clamp(0.42 + altAboveSurface * 0.065, 0.42, 0.95);

    const cloudFadeRaw = THREE.MathUtils.clamp((camDist - 12.5) / (17.0 - 12.5), 0, 1);
    const cloudFade = cloudFadeRaw * cloudFadeRaw * (3 - 2 * cloudFadeRaw);
    const cloudsVisible = cloudFade > 0.01;
    this.cloudsGroup.visible = cloudsVisible;
    if (cloudsVisible) {
      const baseCloudOpacity = this.settings.nightMode ? 0.5 : 0.78;
      const effectiveOpacity = baseCloudOpacity * cloudFade;
      for (const mat of this.cloudMaterials) {
        mat.opacity = effectiveOpacity;
      }
      for (let ci = 0; ci < this.clouds.length && ci < this.cloudLimit; ci++) {
        const c = this.clouds[ci];
        c.lon += c.speed * delta;
        if (c.lon > 180) c.lon -= 360;
        const bob = Math.sin(elapsed * 0.9 + c.bobPhase) * 0.04;
        const pos = latLonToVector3(c.lat, c.lon, c.altitude + bob);
        c.mesh.position.copy(pos);
        c.mesh.quaternion.setFromUnitVectors(UP_VEC, pos.clone().normalize());
      }
    }

    // 5. Animate miniature ocean voxel ships along shipping lanes
    for (let si = 0; si < this.ships.length; si++) {
      if (si % this.shipStride !== 0) continue;
      const ship = this.ships[si];
      ship.progress = (ship.progress + ship.speed * delta) % 1;
      const n = ship.lane.length;
      const scaled = ship.progress * n;
      const i0 = Math.floor(scaled) % n;
      const i1 = (i0 + 1) % n;
      const frac = scaled - Math.floor(scaled);

      const [lat0, lon0] = ship.lane[i0];
      const [lat1, lon1] = ship.lane[i1];
      // Shortest longitude wrap
      let dLon = lon1 - lon0;
      if (dLon > 180) dLon -= 360;
      if (dLon < -180) dLon += 360;

      const lat = lat0 + (lat1 - lat0) * frac;
      let lon = lon0 + dLon * frac;
      if (lon > 180) lon -= 360;
      if (lon < -180) lon += 360;

      const nextLat = lat + (lat1 - lat0) * 0.02;
      const nextLon = lon + dLon * 0.02;
      const p = latLonToVector3(lat, lon, GLOBE_RADIUS + 0.03);
      const pNext = latLonToVector3(nextLat, nextLon, GLOBE_RADIUS + 0.03);

      ship.mesh.position.copy(p);
      ship.mesh.up.copy(p).normalize();
      ship.mesh.lookAt(pNext);
    }

    // 5b. Update International Space Station (ISS) accurate real-time orbital position
    if (this.settings.showISS && this.issStation) {
      const nowMs = Date.now();
      const iss = this.issTracker.getCurrentState(nowMs);
      const issAhead = this.issTracker.getCurrentState(nowMs + 2500);
      const orbitR = this.getISSOrbitRadius(iss.altitudeKm);

      const pos = latLonToVector3(iss.lat, iss.lon, orbitR);
      const nextPos = latLonToVector3(issAhead.lat, issAhead.lon, orbitR);
      this.issCurrentPos.copy(pos);

      // Orient station in authentic LVLH attitude: +Z along velocity, +Y radial zenith, -Y Cupola nadir
      const zenith = pos.clone().normalize();
      this.issStation.group.position.copy(pos);
      this.issStation.group.up.copy(zenith);
      this.issStation.group.lookAt(nextPos);

      // Smoothly make the ISS semi-transparent when a country is selected so monuments & terrain underneath stay clearly visible
      const targetIssOpacity = this.selectedCountryId ? 0.24 : 1.0;
      if (Math.abs(this.issOpacity - targetIssOpacity) > 0.002) {
        this.issOpacity = THREE.MathUtils.lerp(this.issOpacity, targetIssOpacity, Math.min(1, delta * 6.5));
        const isTransparent = this.issOpacity < 0.985;
        const allowDepthWrite = this.issOpacity > 0.85;
        for (const mat of this.issStation.materials) {
          if (mat.transparent !== isTransparent) {
            mat.transparent = isTransparent;
            mat.needsUpdate = true;
          }
          mat.opacity = this.issOpacity;
          mat.depthWrite = allowDepthWrite;
        }
        (this.issNadirBeam.material as THREE.LineBasicMaterial).opacity = 0.45 * this.issOpacity;
        this.issGroundInnerRingMat.opacity = 0.78 * this.issOpacity;
        this.issGroundOuterRingMat.opacity = 0.42 * this.issOpacity;
        if (this.issFutureOrbitLine) {
          (this.issFutureOrbitLine.material as THREE.LineBasicMaterial).opacity = 0.62 * this.issOpacity;
        }
        if (this.issPastOrbitLine) {
          (this.issPastOrbitLine.material as THREE.LineBasicMaterial).opacity = 0.34 * this.issOpacity;
        }
      }

      // Pulse navigation beacon & subtle cupola glow
      this.issStation.beaconMat.emissiveIntensity =
        (0.8 + Math.sin(elapsed * 4.2) * 0.75) * this.issOpacity;
      this.issStation.cupolaMat.emissiveIntensity =
        (0.75 + Math.sin(elapsed * 2.1) * 0.25) * this.issOpacity;

      // Update nadir telemetry laser beam & sub-satellite ground footprint ring
      const groundPos = latLonToVector3(iss.lat, iss.lon, GLOBE_RADIUS + 0.13);
      const beamPosAttr = this.issNadirBeam.geometry.getAttribute('position') as THREE.BufferAttribute;
      beamPosAttr.setXYZ(0, pos.x, pos.y, pos.z);
      beamPosAttr.setXYZ(1, groundPos.x, groundPos.y, groundPos.z);
      beamPosAttr.needsUpdate = true;

      this.issGroundRingGroup.position.copy(groundPos);
      this.issGroundRingGroup.quaternion.setFromUnitVectors(UP_VEC, zenith);
      const ringPulse = 1 + Math.sin(elapsed * 3.0) * 0.18;
      this.issGroundOuterRing.scale.setScalar(ringPulse);

      // Refresh orbit ribbon periodically or immediately when live NORAD lock is acquired
      if (
        iss.source !== this.issLastSource ||
        nowMs - this.issLastOrbitRebuildMs > 5000
      ) {
        this.issLastSource = iss.source;
        this.rebuildISSOrbitTrack(nowMs);
      }

      // Smooth Follow Mode: gently glide camera to track the ISS as it revolves around Earth
      if (this.issFollowMode && !this.cameraTween && !this.isPointerDown) {
        this.controls.autoRotate = false;
        const curLen = this.camera.position.length();
        const desiredDir = zenith.clone();
        const curDir = this.camera.position.clone().normalize();
        const nextDir = curDir.lerp(desiredDir, Math.min(1, delta * 2.8)).normalize();
        this.camera.position.copy(nextDir.multiplyScalar(curLen));
        this.controls.target.lerp(new THREE.Vector3(0, 0, 0), Math.min(1, delta * 3.0));
      }

      // Project ISS 3D position to screen space and emit live telemetry (~20 Hz)
      if (this.callbacks.onISSUpdate && nowMs - this.issLastTelemetryEmitMs >= 50) {
        this.issLastTelemetryEmitMs = nowMs;
        const width = this.container.clientWidth || window.innerWidth;
        const height = this.container.clientHeight || window.innerHeight;
        const camPos = this.camera.position;

        // Visible if not occluded behind Earth sphere
        const camToStation = pos.clone().sub(camPos);
        const camToOrigin = camPos.clone().negate();
        const projLen = camToOrigin.dot(camToStation.clone().normalize());
        let occluded = false;
        if (projLen > 0 && projLen < camToStation.length()) {
          const perpSq = camToOrigin.lengthSq() - projLen * projLen;
          if (perpSq < (GLOBE_RADIUS + 0.05) * (GLOBE_RADIUS + 0.05)) {
            occluded = true;
          }
        }

        const projected = pos.clone().project(this.camera);
        const screenX = (projected.x * 0.5 + 0.5) * width;
        const screenY = (-projected.y * 0.5 + 0.5) * height;
        const visibleOnScreen =
          !occluded &&
          projected.z < 1 &&
          screenX > -40 &&
          screenX < width + 40 &&
          screenY > -40 &&
          screenY < height + 40;

        const countryId = this.geo.lookupCountryAt(iss.lat, iss.lon);
        const countryRec = countryId ? this.geo.countries.get(countryId) : undefined;
        const overLabel = countryRec ? countryRec.meta.name : classifyOcean(iss.lat, iss.lon);
        const overFlag = countryRec ? countryRec.meta.flag : '🌊';

        this.callbacks.onISSUpdate({
          lat: iss.lat,
          lon: iss.lon,
          altitudeKm: iss.altitudeKm,
          velocityKmh: iss.velocityKmh,
          visibility: iss.visibility,
          source: iss.source,
          overLabel,
          overFlag,
          overCountryId: countryId,
          timestamp: iss.timestamp,
          screenX,
          screenY,
          visibleOnScreen,
        });
      }
    }

    // 6. Animate spawned 3D voxel monuments (elastic spring-in + pulse ring) & project floating pins
    if (this.spawnedMonuments.length > 0) {
      const width = this.container.clientWidth || window.innerWidth;
      const height = this.container.clientHeight || window.innerHeight;
      const camPos = this.camera.position;
      const pins: ProjectedPin[] = [];

      for (const sm of this.spawnedMonuments) {
        const age = Math.max(0, elapsed - sm.spawnTime);
        const popT = Math.min(1, age / 0.55);
        // Elastic pop-in
        const elastic =
          popT === 0
            ? 0.001
            : popT === 1
              ? 1
              : Math.pow(2, -9 * popT) * Math.sin((popT * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1;

        const selectedBoost = this.selectedMonumentId === sm.data.id ? 1.18 : 1.0;
        sm.root.scale.setScalar(Math.max(0.001, sm.targetScale * elastic * selectedBoost));

        // Subtle pulse on octagonal pedestal collar ring
        const pulse = 1 + Math.sin(elapsed * 2.8 + sm.spawnTime) * 0.08;
        sm.ringMesh.scale.setScalar(pulse);
        (sm.ringMesh.material as THREE.MeshBasicMaterial).color.setHex(
          this.selectedMonumentId === sm.data.id ? 0xfbbf24 : 0x38bdf8
        );

        // Project 3D pin position to screen space & hide if on far side of globe
        const normal = sm.anchorPos.clone().normalize();
        const toCam = camPos.clone().sub(sm.anchorPos).normalize();
        const facingCamera = normal.dot(toCam) > 0.12;

        const projected = sm.pinPos.clone().project(this.camera);
        const x = (projected.x * 0.5 + 0.5) * width;
        const y = (-projected.y * 0.5 + 0.5) * height;
        const onScreen =
          facingCamera &&
          projected.z < 1 &&
          x > -80 &&
          x < width + 80 &&
          y > -60 &&
          y < height + 60;

        pins.push({
          monumentId: sm.data.id,
          name: sm.data.name,
          city: sm.data.city,
          region: sm.data.region,
          category: sm.data.category,
          x,
          y,
          visible: onScreen,
          distance: camPos.distanceTo(sm.anchorPos),
        });
      }

      this.callbacks.onPinsUpdate(pins);
    }

    // Subtle slow star drift
    this.starField.rotation.y = elapsed * 0.006;

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    if (!this.hasRenderedFirstFrame) {
      this.hasRenderedFirstFrame = true;
      this.callbacks.onReady?.();
    }

    // Throttled (~8 Hz) telemetry broadcast, only when the rounded values change
    if (this.callbacks.onTelemetry && elapsed - this.lastTelemetryAt > 0.12) {
      this.lastTelemetryAt = elapsed;
      const altitudeKm = Math.max(0, (this.camera.position.length() - GLOBE_RADIUS) * (6371 / GLOBE_RADIUS));
      const center = vector3ToLatLon(this.camera.position);
      // Keep the cursor reading accurate while the globe auto-rotates under a still mouse
      if (this.cursorLatLon) {
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hit = this.raycaster.intersectObject(this.pickSphere, false);
        this.cursorLatLon = hit.length > 0 ? vector3ToLatLon(hit[0].point) : null;
      }
      const cur = this.cursorLatLon;
      const key = `${center.lat.toFixed(2)},${center.lon.toFixed(2)},${Math.round(altitudeKm)},${
        cur ? `${cur.lat.toFixed(2)},${cur.lon.toFixed(2)}` : 'x'
      }`;
      if (key !== this.lastTelemetryKey) {
        this.lastTelemetryKey = key;
        this.callbacks.onTelemetry({ cursor: cur, center, altitudeKm });
      }
    }
  };

  public dispose() {
    this.disposed = true;
    this.issTracker.dispose();
    cancelAnimationFrame(this.rafId);
    this.cleanupEvents();
    this.controls.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}

// Ensure Vite cleanly reloads the 3D globe canvas whenever the engine code updates
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    window.location.reload();
  });
}
