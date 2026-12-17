import * as THREE from 'three';

export interface VoxelModelResult {
  group: THREE.Group;
  voxelCount: number;
  parts: {
    mesh: THREE.Mesh;
    basePos: THREE.Vector3;
    explodeDir: THREE.Vector3;
  }[];
}

const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);

export class VoxelBuilder {
  public group = new THREE.Group();
  public voxelCount = 0;
  public parts: { mesh: THREE.Mesh; basePos: THREE.Vector3; explodeDir: THREE.Vector3 }[] = [];
  private unitSize: number;
  private matCache = new Map<string, THREE.MeshStandardMaterial>();

  constructor(unitSize = 0.14) {
    this.unitSize = unitSize;
  }

  private getMaterial(color: number, emissive = 0x000000, emissiveIntensity = 0, opacity = 1): THREE.MeshStandardMaterial {
    const key = `${color}_${emissive}_${emissiveIntensity}_${opacity}`;
    let mat = this.matCache.get(key);
    if (!mat) {
      mat = new THREE.MeshStandardMaterial({
        color,
        emissive,
        emissiveIntensity,
        roughness: 0.65,
        metalness: 0.12,
        flatShading: true,
        transparent: opacity < 1,
        opacity,
      });
      this.matCache.set(key, mat);
    }
    return mat;
  }

  // Place a voxel block using grid coordinates (x, y, z) and grid dimensions (sx, sy, sz)
  box(
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    color: number,
    opts?: { emissive?: number; emissiveIntensity?: number; opacity?: number }
  ) {
    const u = this.unitSize;
    const mat = this.getMaterial(
      color,
      opts?.emissive ?? 0x000000,
      opts?.emissiveIntensity ?? 0,
      opts?.opacity ?? 1
    );
    const mesh = new THREE.Mesh(unitBoxGeo, mat);
    mesh.scale.set(sx * u, sy * u, sz * u);
    const px = x * u;
    const py = (y + sy * 0.5) * u;
    const pz = z * u;
    mesh.position.set(px, py, pz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);

    const explodeDir = new THREE.Vector3(px, Math.max(0.2, py), pz).normalize().multiplyScalar(0.45 + py * 0.35);
    this.parts.push({
      mesh,
      basePos: new THREE.Vector3(px, py, pz),
      explodeDir,
    });
    this.voxelCount += Math.max(1, Math.round(sx * sy * sz));
  }

  // Symmetric 4-corner placement
  corners(
    dist: number,
    y: number,
    sx: number,
    sy: number,
    sz: number,
    color: number,
    opts?: { emissive?: number; emissiveIntensity?: number; opacity?: number }
  ) {
    this.box(dist, y, dist, sx, sy, sz, color, opts);
    this.box(-dist, y, dist, sx, sy, sz, color, opts);
    this.box(dist, y, -dist, sx, sy, sz, color, opts);
    this.box(-dist, y, -dist, sx, sy, sz, color, opts);
  }

  finish(): VoxelModelResult {
    return {
      group: this.group,
      voxelCount: this.voxelCount,
      parts: this.parts,
    };
  }
}

type MonumentBuilderFn = (modelType: string) => VoxelModelResult;

let fullMonumentBuilder: MonumentBuilderFn | null = null;
let monumentModelsPromise: Promise<void> | null = null;

/** Lazily loads the heavy landmark model registry (separate JS chunk). Safe to call many times. */
export function ensureMonumentModels(): Promise<void> {
  if (fullMonumentBuilder) return Promise.resolve();
  if (!monumentModelsPromise) {
    monumentModelsPromise = import('./monumentModelRegistry')
      .then((mod) => {
        fullMonumentBuilder = mod.buildVoxelMonumentFull;
      })
      .catch((err) => {
        monumentModelsPromise = null; // allow retry on next call
        throw err;
      });
  }
  return monumentModelsPromise;
}

export function areMonumentModelsLoaded(): boolean {
  return fullMonumentBuilder !== null;
}

/**
 * Builds a landmark voxel model. Returns the real model once the registry chunk has loaded;
 * until then returns a tiny placeholder obelisk (callers should await ensureMonumentModels()).
 */
export function buildVoxelMonument(modelType: string): VoxelModelResult {
  if (fullMonumentBuilder) return fullMonumentBuilder(modelType);
  const b = new VoxelBuilder(0.13);
  b.box(0, 0, 0, 6.5, 0.8, 6.5, 0x475569);
  b.box(0, 0.8, 0, 2.4, 8.0, 2.4, 0xe2e8f0);
  return b.finish();
}


// Tiny floating fluffy voxel cloud built from clustered white cubes
export function createVoxelCloud(seed: number): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.9,
    metalness: 0.0,
    transparent: true,
    opacity: 0.84,
    flatShading: true,
  });

  const blocks = [
    { x: 0, y: 0, z: 0, sx: 0.32, sy: 0.14, sz: 0.22 },
    { x: 0.16, y: 0.05, z: 0.04, sx: 0.22, sy: 0.15, sz: 0.18 },
    { x: -0.17, y: 0.03, z: -0.03, sx: 0.24, sy: 0.13, sz: 0.18 },
    { x: 0.03, y: 0.1, z: -0.02, sx: 0.18, sy: 0.11, sz: 0.15 },
  ];

  const scale = 0.78 + ((seed * 37) % 10) * 0.05;
  for (const blk of blocks) {
    const m = new THREE.Mesh(unitBoxGeo, mat);
    m.scale.set(blk.sx * scale, blk.sy * scale, blk.sz * scale);
    m.position.set(blk.x * scale, blk.y * scale, blk.z * scale);
    group.add(m);
  }
  return group;
}

// Charming miniature voxel cargo ship / sailboat for the oceans
export function createVoxelShip(variant: number): THREE.Group {
  const group = new THREE.Group();
  const isSailboat = variant % 3 === 0;

  const addPart = (
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    color: number,
    emissive = 0x000000
  ) => {
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive,
      emissiveIntensity: emissive ? 0.5 : 0,
      roughness: 0.65,
      flatShading: true,
    });
    const m = new THREE.Mesh(unitBoxGeo, mat);
    m.scale.set(sx, sy, sz);
    m.position.set(x, y, z);
    group.add(m);
  };

  if (isSailboat) {
    // White hull + blue trim + crisp billowing voxel sail
    addPart(0, 0.03, 0, 0.09, 0.05, 0.22, 0xf8fafc);
    addPart(0, 0.01, 0, 0.08, 0.03, 0.20, 0x0284c7);
    addPart(0, 0.14, 0, 0.02, 0.20, 0.02, 0x92400e);
    addPart(0, 0.15, 0.03, 0.025, 0.14, 0.12, 0xfef3c7);
  } else {
    // Classic voxel cargo freighter with colorful shipping containers & bridge
    const hullColor = variant % 2 === 0 ? 0x1e293b : 0x991b1b;
    addPart(0, 0.035, 0, 0.11, 0.065, 0.28, hullColor);
    addPart(0, 0.01, 0, 0.10, 0.03, 0.26, 0xb91c1c);
    // White bridge & glowing cabin window
    addPart(0, 0.10, -0.08, 0.09, 0.09, 0.07, 0xf8fafc);
    addPart(0, 0.12, -0.04, 0.07, 0.03, 0.02, 0xfef08a, 0xf59e0b);
    // Tiny colorful voxel containers on deck
    addPart(0.025, 0.09, 0.04, 0.04, 0.05, 0.07, 0xf97316);
    addPart(-0.025, 0.09, 0.04, 0.04, 0.05, 0.07, 0x0ea5e9);
    addPart(0, 0.09, 0.10, 0.07, 0.04, 0.04, 0x22c55e);
  }

  // Tiny frothy white voxel wake trail behind ship
  const wakeMat = new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.55 });
  const wake1 = new THREE.Mesh(unitBoxGeo, wakeMat);
  wake1.scale.set(0.05, 0.015, 0.07);
  wake1.position.set(0, 0.01, -0.18);
  group.add(wake1);

  return group;
}

export interface VoxelSpaceStationResult {
  group: THREE.Group;
  beaconMat: THREE.MeshStandardMaterial;
  cupolaMat: THREE.MeshStandardMaterial;
  materials: THREE.MeshStandardMaterial[];
}

// Handcrafted 3D Voxel International Space Station (ISS)
// Local axes: +Z = forward velocity direction, +Y = zenith (away from Earth), -Y = nadir (Cupola facing Earth), X = main solar truss
export function createVoxelSpaceStation(): VoxelSpaceStationResult {
  const group = new THREE.Group();
  const matCache = new Map<string, THREE.MeshStandardMaterial>();

  const getMat = (
    color: number,
    opts?: { emissive?: number; emissiveIntensity?: number; metalness?: number; roughness?: number }
  ) => {
    const e = opts?.emissive ?? 0x000000;
    const ei = opts?.emissiveIntensity ?? 0;
    const met = opts?.metalness ?? 0.35;
    const rough = opts?.roughness ?? 0.45;
    const key = `${color}_${e}_${ei}_${met}_${rough}`;
    let mat = matCache.get(key);
    if (!mat) {
      mat = new THREE.MeshStandardMaterial({
        color,
        emissive: e,
        emissiveIntensity: ei,
        metalness: met,
        roughness: rough,
        flatShading: true,
      });
      matCache.set(key, mat);
    }
    return mat;
  };

  const addBox = (
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    color: number,
    opts?: { emissive?: number; emissiveIntensity?: number; metalness?: number; roughness?: number }
  ) => {
    const m = new THREE.Mesh(unitBoxGeo, getMat(color, opts));
    m.scale.set(sx, sy, sz);
    m.position.set(x, y, z);
    group.add(m);
    return m;
  };

  const hullWhite = 0xf8fafc;
  const hullLight = 0xe2e8f0;
  const trussSilver = 0x94a3b8;
  const trussDark = 0x475569;
  const goldSolar = 0xd97706;
  const goldHighlight = 0xf59e0b;
  const solarFrame = 0x78350f;
  const radiatorWhite = 0xf1f5f9;
  const russianSolar = 0x0284c7;

  // 1. Integrated Main Truss Backbone (Port -X to Starboard +X)
  addBox(0, 0.02, 0, 1.34, 0.045, 0.048, trussSilver, { metalness: 0.6, roughness: 0.35 });
  // Truss reinforcement nodes & SARJ rotary joints
  for (const x of [-0.56, -0.36, -0.16, 0.16, 0.36, 0.56]) {
    addBox(x, 0.02, 0, 0.05, 0.068, 0.068, trussDark, { metalness: 0.65, roughness: 0.3 });
  }

  // 2. Four Pairs (8 Iconic Golden-Amber Wings) of Photovoltaic Solar Arrays
  const arrayXs = [-0.58, -0.44, 0.44, 0.58];
  for (const ax of arrayXs) {
    // Structural mast extending forward (+Z) and aft (-Z)
    addBox(ax, 0.02, 0, 0.018, 0.022, 0.86, trussSilver, { metalness: 0.55 });
    // Forward & Aft solar blankets (angled slightly for dramatic catch-light)
    for (const side of [-1, 1]) {
      const zCenter = side * 0.25;
      // Dark bronze backing frame
      addBox(ax, 0.018, zCenter, 0.105, 0.014, 0.34, solarFrame, {
        metalness: 0.4,
        roughness: 0.5,
      });
      // Golden photovoltaic solar panel cells
      addBox(ax, 0.026, zCenter, 0.092, 0.012, 0.315, goldSolar, {
        emissive: 0x92400e,
        emissiveIntensity: 0.42,
        metalness: 0.55,
        roughness: 0.28,
      });
      // Bright sun-catching cell strip detail
      addBox(ax, 0.032, zCenter - 0.08, 0.082, 0.006, 0.055, goldHighlight, {
        emissive: 0xd97706,
        emissiveIntensity: 0.35,
        metalness: 0.6,
        roughness: 0.22,
      });
      addBox(ax, 0.032, zCenter + 0.08, 0.082, 0.006, 0.055, goldHighlight, {
        emissive: 0xd97706,
        emissiveIntensity: 0.35,
        metalness: 0.6,
        roughness: 0.22,
      });
    }
  }

  // 3. White Thermal Radiator Panels extending aft from inner truss
  for (const rx of [-0.22, 0.22]) {
    addBox(rx, 0.025, -0.16, 0.055, 0.012, 0.20, radiatorWhite, {
      emissive: 0x334155,
      emissiveIntensity: 0.22,
      roughness: 0.4,
    });
  }

  // 4. Central Pressurized Habitation & Lab Spine (Forward +Z to Aft -Z)
  // Destiny US Laboratory (center-forward)
  addBox(0, -0.02, 0.08, 0.11, 0.105, 0.22, hullWhite, { metalness: 0.25, roughness: 0.38 });
  // Harmony Node 2 (forward docking hub)
  addBox(0, -0.02, 0.23, 0.105, 0.10, 0.11, hullLight, { metalness: 0.3, roughness: 0.4 });
  // Forward Pressurized Mating Adapter & docked Crew Capsule nose
  addBox(0, -0.02, 0.32, 0.068, 0.068, 0.085, hullWhite);
  addBox(0, -0.02, 0.375, 0.044, 0.044, 0.04, 0x38bdf8, {
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.5,
  });

  // European Columbus Lab (starboard +X off Harmony)
  addBox(0.135, -0.02, 0.22, 0.16, 0.085, 0.085, hullWhite);
  // Japanese Kibo Lab + Exposed Facility porch (port -X off Harmony)
  addBox(-0.145, -0.02, 0.22, 0.18, 0.088, 0.088, hullLight);
  addBox(-0.245, -0.025, 0.22, 0.06, 0.04, 0.07, trussSilver);

  // Unity Node 1 + Quest Airlock (center-aft)
  addBox(0, -0.02, -0.08, 0.105, 0.10, 0.12, hullLight);
  addBox(0.09, -0.03, -0.08, 0.07, 0.065, 0.065, trussSilver);

  // Russian Orbital Segment: Zarya & Zvezda (aft -Z)
  addBox(0, -0.02, -0.22, 0.095, 0.092, 0.17, hullWhite);
  addBox(0, -0.02, -0.35, 0.085, 0.084, 0.12, hullLight);
  // Zvezda twin blue-silver solar wings
  addBox(-0.15, -0.02, -0.34, 0.21, 0.012, 0.065, russianSolar, {
    emissive: 0x0369a1,
    emissiveIntensity: 0.38,
    metalness: 0.5,
  });
  addBox(0.15, -0.02, -0.34, 0.21, 0.012, 0.065, russianSolar, {
    emissive: 0x0369a1,
    emissiveIntensity: 0.38,
    metalness: 0.5,
  });

  // 5. Glowing Cyan Cupola Observation Module (Earth-facing nadir -Y)
  const cupolaMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.9,
    roughness: 0.2,
    metalness: 0.4,
    flatShading: true,
  });
  const cupola = new THREE.Mesh(unitBoxGeo, cupolaMat);
  cupola.scale.set(0.06, 0.04, 0.06);
  cupola.position.set(0, -0.085, -0.08);
  group.add(cupola);

  // 6. Zenith Telemetry Mast & Pulsing Navigation Beacon (+Y)
  addBox(0, 0.075, 0.02, 0.022, 0.07, 0.022, trussSilver);
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0x67e8f9,
    emissive: 0x22d3ee,
    emissiveIntensity: 1.4,
    roughness: 0.2,
    flatShading: true,
  });
  const beacon = new THREE.Mesh(unitBoxGeo, beaconMat);
  beacon.scale.set(0.042, 0.042, 0.042);
  beacon.position.set(0, 0.12, 0.02);
  group.add(beacon);

  // 7. Generous invisible click target so clicking the ISS in orbit is effortless
  const hitGeo = new THREE.SphereGeometry(0.68, 12, 12);
  const hitMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const hitSphere = new THREE.Mesh(hitGeo, hitMat);
  hitSphere.userData.isISS = true;
  group.add(hitSphere);

  // Tag every child mesh with isISS for raycasting
  group.traverse((obj) => {
    obj.userData.isISS = true;
  });

  const materials: THREE.MeshStandardMaterial[] = [
    ...Array.from(matCache.values()),
    cupolaMat,
    beaconMat,
  ];

  return { group, beaconMat, cupolaMat, materials };
}

// Ensure Vite cleanly reloads WebGL engine instances whenever 3D voxel models change
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    window.location.reload();
  });
}
