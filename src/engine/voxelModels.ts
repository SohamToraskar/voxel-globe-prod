import * as THREE from 'three';
import { buildTopFiveVoxelModel } from './topFiveVoxelModels';
import { buildNextFiveVoxelModel } from './nextFiveVoxelModels';
import { buildTenMoreVoxelModel } from './tenMoreVoxelModels';
import { buildTenMoreBatch2VoxelModel } from './tenMoreBatch2VoxelModels';
import { buildTenMoreBatch3VoxelModel } from './tenMoreBatch3VoxelModels';
import { buildEuropeTwelveVoxelModel } from './europeTwelveVoxelModels';
import { buildAsiaMiddleEastVoxelModel } from './asiaMiddleEastVoxelModels';
import { buildAmericasNineVoxelModel } from './americasNineVoxelModels';
import { buildAfricaOceaniaVoxelModel } from './africaOceaniaVoxelModels';
import { buildExpandEuropeVoxelModel } from './expandEuropeVoxelModels';
import { buildExpandAsiaMeVoxelModel } from './expandAsiaMeVoxelModels';
import { buildExpandAmericasVoxelModel } from './expandAmericasVoxelModels';
import { buildExpandAfricaOceaniaVoxelModel } from './expandAfricaOceaniaVoxelModels';
import { buildCenturyPart1VoxelModel } from './centuryPart1VoxelModels';
import { buildCenturyPart2VoxelModel } from './centuryPart2VoxelModels';
import { buildGlobalFrontierPart1VoxelModel } from './globalFrontierPart1VoxelModels';
import { buildGlobalFrontierPart2VoxelModel } from './globalFrontierPart2VoxelModels';
import { buildBoutiquePart1VoxelModel } from './boutiquePart1VoxelModels';
import { buildBoutiquePart2VoxelModel } from './boutiquePart2VoxelModels';
import { buildWorldCompletePart1VoxelModel } from './worldCompletePart1VoxelModels';
import { buildWorldCompletePart2VoxelModel } from './worldCompletePart2VoxelModels';
import { buildWorldCompletePart3VoxelModel } from './worldCompletePart3VoxelModels';
import { buildEarthCompletePart1VoxelModel } from './earthCompletePart1VoxelModels';
import { buildEarthCompletePart2VoxelModel } from './earthCompletePart2VoxelModels';
import { buildEarthCompletePart3VoxelModel } from './earthCompletePart3VoxelModels';
import { buildEarthCompletePart4VoxelModel } from './earthCompletePart4VoxelModels';
import { buildEarthCompletePart5VoxelModel } from './earthCompletePart5VoxelModels';
import { buildFinalAtlasPart1VoxelModel } from './finalAtlasPart1VoxelModels';
import { buildFinalAtlasPart2VoxelModel } from './finalAtlasPart2VoxelModels';
import { buildFinalAtlasPart3VoxelModel } from './finalAtlasPart3VoxelModels';
import { buildDeepStep1UsaChinaVoxelModel } from './deepStep1UsaChinaVoxelModels';
import { buildDeepStep1EuJapanVoxelModel } from './deepStep1EuJapanVoxelModels';
import { buildDeepStep2EuropeVoxelModel } from './deepStep2EuropeVoxelModels';
import { buildDeepStep2TrMxBrVoxelModel } from './deepStep2TrMxBrVoxelModels';
import { buildDeepStep2AuCaVoxelModel } from './deepStep2AuCaVoxelModels';
import { buildDeepStep3RuThVoxelModel } from './deepStep3RuThVoxelModels';
import { buildDeepStep3IdVnKrVoxelModel } from './deepStep3IdVnKrVoxelModels';
import { buildDeepStep3EgGrZaVoxelModel } from './deepStep3EgGrZaVoxelModels';
import { buildDeepStep3ArPeVoxelModel } from './deepStep3ArPeVoxelModels';
import { buildDeepStep4NordicAlpsVoxelModel } from './deepStep4NordicAlpsVoxelModels';
import { buildDeepStep4EuroHeartVoxelModel } from './deepStep4EuroHeartVoxelModels';
import { buildDeepStep4MenaAfricaVoxelModel } from './deepStep4MenaAfricaVoxelModels';
import { buildDeepStep4NzSaVoxelModel } from './deepStep4NzSaVoxelModels';
import { buildDeepStep5MenaSouthAsiaVoxelModel } from './deepStep5MenaSouthAsiaVoxelModels';
import { buildDeepStep5SeAsiaVoxelModel } from './deepStep5SeAsiaVoxelModels';
import { buildDeepStep5EuropeVoxelModel } from './deepStep5EuropeVoxelModels';
import { buildDeepStep5AfricaVoxelModel } from './deepStep5AfricaVoxelModels';
import { buildDeepStep6EuropeVoxelModel } from './deepStep6EuropeVoxelModels';
import { buildDeepStep6AmericasVoxelModel } from './deepStep6AmericasVoxelModels';
import { buildDeepStep6SilkRoadAsiaVoxelModel } from './deepStep6SilkRoadAsiaVoxelModels';
import { buildDeepStep6SteppePersiaVoxelModel } from './deepStep6SteppePersiaVoxelModels';
import { buildDeepStep7EastEuVoxelModel } from './deepStep7EastEuVoxelModels';
import { buildDeepStep7BalkansBalticsVoxelModel } from './deepStep7BalkansBalticsVoxelModels';
import { buildDeepStep7BalticCaucasusVoxelModel } from './deepStep7BalticCaucasusVoxelModels';
import { buildDeepStep7AsiaMaghrebVoxelModel } from './deepStep7AsiaMaghrebVoxelModels';
import { buildDeepStep8CaribCentAmVoxelModel } from './deepStep8CaribCentAmVoxelModels';
import { buildDeepStep8SaSouthAfVoxelModel } from './deepStep8SaSouthAfVoxelModels';
import { buildDeepStep8EastWestAfVoxelModel } from './deepStep8EastWestAfVoxelModels';
import { buildDeepStep8WestAfAsiaVoxelModel } from './deepStep8WestAfAsiaVoxelModels';
import { buildDeepStep9AsiaGulfVoxelModel } from './deepStep9AsiaGulfVoxelModels';
import { buildDeepStep9MedBalkansVoxelModel } from './deepStep9MedBalkansVoxelModels';
import { buildDeepStep9LevantStansVoxelModel } from './deepStep9LevantStansVoxelModels';
import { buildDeepStep9AsiaSaharaVoxelModel } from './deepStep9AsiaSaharaVoxelModels';
import { buildDeepStep10CentAmVoxelModel } from './deepStep10CentAmVoxelModels';
import { buildDeepStep10SaCaribVoxelModel } from './deepStep10SaCaribVoxelModels';
import { buildDeepStep10IslandsVoxelModel } from './deepStep10IslandsVoxelModels';
import { buildDeepStep10PolarAfricaVoxelModel } from './deepStep10PolarAfricaVoxelModels';
import { buildDeepStep11AsiaGulfVoxelModel } from './deepStep11AsiaGulfVoxelModels';
import { buildDeepStep11EuNordicVoxelModel } from './deepStep11EuNordicVoxelModels';
import { buildDeepStep11AfricaArabiaVoxelModel } from './deepStep11AfricaArabiaVoxelModels';
import { buildDeepStep11MoldovaCaribVoxelModel } from './deepStep11MoldovaCaribVoxelModels';
import { buildDeepStep12EuroMicroVoxelModel } from './deepStep12EuroMicroVoxelModels';
import { buildDeepStep12SaharaWestAfVoxelModel } from './deepStep12SaharaWestAfVoxelModels';
import { buildDeepStep12AfAsiaVoxelModel } from './deepStep12AfAsiaVoxelModels';
import { buildDeepStep12IslandsVoxelModel } from './deepStep12IslandsVoxelModels';
import { buildDeepStep13SouthCaribVoxelModel } from './deepStep13SouthCaribVoxelModels';
import { buildDeepStep13AntillesVoxelModel } from './deepStep13AntillesVoxelModels';
import { buildDeepStep13AtlanticIslesVoxelModel } from './deepStep13AtlanticIslesVoxelModels';
import { buildDeepStep13AfPacificVoxelModel } from './deepStep13AfPacificVoxelModels';
import { buildDeepStep14GulfGuineaVoxelModel } from './deepStep14GulfGuineaVoxelModels';
import { buildDeepStep14WestCentralAfVoxelModel } from './deepStep14WestCentralAfVoxelModels';
import { buildDeepStep14EastAfLevantVoxelModel } from './deepStep14EastAfLevantVoxelModels';
import { buildDeepStep14AsiaPacificNordicVoxelModel } from './deepStep14AsiaPacificNordicVoxelModels';
import { buildDeepStep15WestAfVoxelModel } from './deepStep15WestAfVoxelModels';
import { buildDeepStep15AfTimorVoxelModel } from './deepStep15AfTimorVoxelModels';
import { buildDeepStep15PacificVoxelModel } from './deepStep15PacificVoxelModels';
import { buildDeepStep15NauruCrownVoxelModel } from './deepStep15NauruCrownVoxelModels';
import { buildDeepStep16CaribA1VoxelModel } from './deepStep16CaribA1VoxelModels';
import { buildDeepStep16CaribA2VoxelModel } from './deepStep16CaribA2VoxelModels';
import { buildDeepStep16PacificA1VoxelModel } from './deepStep16PacificA1VoxelModels';
import { buildDeepStep16PacificAtlVoxelModel } from './deepStep16PacificAtlVoxelModels';
import { buildDeepStep16SubAntarcticVoxelModel } from './deepStep16SubAntarcticVoxelModels';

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

export function buildVoxelMonument(modelType: string): VoxelModelResult {
  const b = new VoxelBuilder(0.13);

  switch (modelType) {
    case 'eiffel': {
      // Base park plinth
      b.box(0, 0, 0, 9, 0.7, 9, 0x2d5a3c);
      // Four curved wrought-iron piers
      const bronze = 0x8b6b4a;
      const darkBronze = 0x6b4f35;
      const gold = 0xf5c26b;
      b.corners(3.1, 0.7, 1.5, 2.2, 1.5, darkBronze);
      b.corners(2.5, 2.9, 1.3, 2.0, 1.3, bronze);
      // Decorative arches between legs
      b.box(0, 3.3, 2.6, 3.6, 0.7, 0.6, darkBronze);
      b.box(0, 3.3, -2.6, 3.6, 0.7, 0.6, darkBronze);
      b.box(2.6, 3.3, 0, 0.6, 0.7, 3.6, darkBronze);
      b.box(-2.6, 3.3, 0, 0.6, 0.7, 3.6, darkBronze);
      // First observation deck
      b.box(0, 4.9, 0, 6.2, 0.9, 6.2, bronze);
      b.box(0, 5.2, 0, 6.5, 0.35, 6.5, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      // Tapered mid section
      b.corners(1.7, 5.8, 1.1, 2.6, 1.1, bronze);
      // Second deck
      b.box(0, 8.4, 0, 4.1, 0.85, 4.1, darkBronze);
      b.box(0, 8.65, 0, 4.4, 0.3, 4.4, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      // Upper slender lattice shaft
      b.box(0, 9.25, 0, 2.2, 3.0, 2.2, bronze);
      b.box(0, 12.25, 0, 1.4, 2.8, 1.4, darkBronze);
      // Summit deck & glowing beacon
      b.box(0, 15.05, 0, 1.9, 0.7, 1.9, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      b.box(0, 15.75, 0, 0.55, 2.2, 0.55, 0xd4d4d8);
      b.box(0, 17.95, 0, 0.45, 0.45, 0.45, 0xffef99, { emissive: 0xfbbf24, emissiveIntensity: 1.2 });
      break;
    }

    case 'arc': {
      b.box(0, 0, 0, 9.5, 0.7, 6.5, 0x475569);
      const stone = 0xe7dcc8;
      const trim = 0xd6c3a5;
      // Left & Right massive pillars
      b.box(-2.9, 0.7, 0, 2.5, 6.2, 4.2, stone);
      b.box(2.9, 0.7, 0, 2.5, 6.2, 4.2, stone);
      // Pedestal bases
      b.box(-2.9, 0.7, 0, 2.9, 1.1, 4.6, trim);
      b.box(2.9, 0.7, 0, 2.9, 1.1, 4.6, trim);
      // Arch bridge & entablature
      b.box(0, 6.0, 0, 8.4, 2.1, 4.4, stone);
      b.box(0, 8.1, 0, 9.0, 0.65, 4.9, trim);
      b.box(0, 8.75, 0, 8.2, 1.4, 4.2, stone);
      b.box(0, 10.15, 0, 8.8, 0.5, 4.6, trim);
      // Eternal Flame glow in center
      b.box(0, 0.7, 0, 0.7, 0.6, 0.7, 0xf97316, { emissive: 0xf97316, emissiveIntensity: 1.0 });
      break;
    }

    case 'louvre': {
      // Courtyard + reflecting pools
      b.box(0, 0, 0, 10, 0.6, 10, 0xd6cfc2);
      b.box(-3.6, 0.6, 3.6, 2.2, 0.15, 2.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(3.6, 0.6, -3.6, 2.2, 0.15, 2.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      // Stepped glass pyramid
      for (let i = 0; i < 8; i++) {
        const w = 7.6 - i * 0.92;
        b.box(0, 0.6 + i * 0.75, 0, w, 0.72, w, i % 2 === 0 ? 0x7dd3fc : 0xbae6fd, {
          emissive: 0x0ea5e9,
          emissiveIntensity: 0.28,
          opacity: 0.86,
        });
      }
      b.box(0, 6.6, 0, 0.55, 0.65, 0.55, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.7 });
      break;
    }

    case 'tajmahal': {
      // Elevated marble platform + reflecting pool strip
      b.box(0, 0, 0, 11.5, 0.8, 11.5, 0x337357);
      b.box(0, 0.8, 0, 9.8, 1.1, 9.8, 0xf1ede6);
      b.box(0, 0.82, 4.8, 1.4, 0.15, 2.0, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      const marble = 0xf8fafc;
      const ivory = 0xe8e4dc;
      const archShadow = 0x94a3b8;
      const gold = 0xfbbf24;
      // Main mausoleum body
      b.box(0, 1.9, 0, 5.6, 3.8, 5.6, marble);
      // Recessed central arches on 4 sides
      b.box(0, 2.0, 2.82, 2.0, 2.7, 0.25, archShadow);
      b.box(0, 2.0, -2.82, 2.0, 2.7, 0.25, archShadow);
      b.box(2.82, 2.0, 0, 0.25, 2.7, 2.0, archShadow);
      b.box(-2.82, 2.0, 0, 0.25, 2.7, 2.0, archShadow);
      // Raised Pishtaq entrance frames
      b.box(0, 5.7, 2.5, 2.6, 0.7, 0.6, ivory);
      b.box(0, 5.7, -2.5, 2.6, 0.7, 0.6, ivory);
      // Four corner chhatri mini-domes
      b.corners(1.9, 5.7, 1.1, 1.1, 1.1, ivory);
      b.corners(1.9, 6.8, 0.7, 0.5, 0.7, marble);
      // Central Onion Dome
      b.box(0, 5.7, 0, 3.4, 1.0, 3.4, ivory);
      b.box(0, 6.7, 0, 3.8, 1.7, 3.8, marble);
      b.box(0, 8.4, 0, 2.9, 1.1, 2.9, marble);
      b.box(0, 9.5, 0, 1.7, 0.8, 1.7, marble);
      b.box(0, 10.3, 0, 0.45, 1.3, 0.45, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Four outer slender minarets
      b.corners(4.2, 1.9, 0.85, 5.8, 0.85, marble);
      b.corners(4.2, 4.1, 1.15, 0.3, 1.15, ivory);
      b.corners(4.2, 6.2, 1.15, 0.3, 1.15, ivory);
      b.corners(4.2, 7.7, 0.65, 0.6, 0.65, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      break;
    }

    case 'indiagate': {
      b.box(0, 0, 0, 9.5, 0.7, 7.0, 0x3b6e4c);
      const sandstone = 0xd99b66;
      const darkSand = 0xb97845;
      b.box(-2.5, 0.7, 0, 2.1, 5.8, 3.4, sandstone);
      b.box(2.5, 0.7, 0, 2.1, 5.8, 3.4, sandstone);
      b.box(0, 5.6, 0, 7.2, 2.0, 3.6, sandstone);
      b.box(0, 7.6, 0, 7.8, 0.6, 4.0, darkSand);
      b.box(0, 8.2, 0, 6.4, 1.2, 3.2, sandstone);
      b.box(0, 9.4, 0, 4.4, 0.8, 2.4, darkSand);
      b.box(0, 0.7, 0, 0.7, 0.7, 0.7, 0xfb923c, { emissive: 0xf97316, emissiveIntensity: 0.9 });
      break;
    }

    case 'hawamahal': {
      b.box(0, 0, 0, 10.5, 0.7, 5.5, 0x9c4a3c);
      const pink = 0xe87a72;
      const trim = 0xfce7dc;
      const darkPink = 0xc95a54;
      // Five stepped honeycomb tiers
      b.box(0, 0.7, 0, 9.2, 2.0, 3.2, pink);
      b.box(0, 2.7, 0, 8.2, 1.9, 2.9, darkPink);
      b.box(0, 4.6, 0, 6.8, 1.8, 2.6, pink);
      b.box(0, 6.4, 0, 5.0, 1.6, 2.3, darkPink);
      b.box(0, 8.0, 0, 3.0, 1.4, 2.0, pink);
      b.box(0, 9.4, 0, 1.6, 0.9, 1.4, trim);
      // White-trimmed lattice jharokha windows across facade
      for (let tier = 0; tier < 4; tier++) {
        const count = 5 - tier;
        for (let i = 0; i < count; i++) {
          const x = (i - (count - 1) / 2) * 1.5;
          b.box(x, 1.2 + tier * 1.85, 1.55 - tier * 0.15, 0.7, 0.9, 0.4, trim);
        }
      }
      break;
    }

    case 'colosseum': {
      b.box(0, 0, 0, 11.2, 0.7, 9.5, 0x4b5563);
      const trav = 0xd6c2a1;
      const travDark = 0xb89f79;
      const arena = 0xc9a97c;
      // Arena floor
      b.box(0, 0.7, 0, 5.4, 0.4, 4.0, arena);
      // Elliptical stepped ring of travertine arches (higher on back/north wall!)
      const segments = 16;
      for (let i = 0; i < segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const rx = 4.2;
        const rz = 3.35;
        const px = Math.cos(a) * rx;
        const pz = Math.sin(a) * rz;
        // Authentic ruined stepped profile: higher on north arc
        const h = pz < 0.3 ? 5.2 : 3.2;
        b.box(px, 0.7, pz, 1.35, h, 1.2, i % 2 === 0 ? trav : travDark);
        // Upper cornice band
        if (pz < 0.3) {
          b.box(px, 5.9, pz, 1.45, 0.5, 1.3, 0xe8d9be);
        }
      }
      // Inner seating ring
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        b.box(Math.cos(a) * 3.1, 0.7, Math.sin(a) * 2.4, 1.0, 1.8, 0.9, travDark);
      }
      break;
    }

    case 'pisa': {
      b.box(0, 0, 0, 8.2, 0.7, 8.2, 0x3b7a57);
      const marble = 0xf4efe6;
      const col = 0xdad0be;
      // Eight tilted cylindrical-voxel stories leaning along +X
      for (let i = 0; i < 7; i++) {
        const leanX = i * 0.28;
        b.box(leanX, 0.7 + i * 1.45, 0, 3.4, 1.15, 3.4, marble);
        b.box(leanX, 1.85 + i * 1.45, 0, 3.7, 0.3, 3.7, col);
      }
      // Belfry chamber at summit
      b.box(7 * 0.28, 10.85, 0, 2.5, 1.6, 2.5, marble);
      b.box(7 * 0.28, 12.45, 0, 2.8, 0.4, 2.8, col);
      break;
    }

    case 'liberty': {
      // Star-shaped Fort Wood & granite pedestal
      b.box(0, 0, 0, 8.4, 0.9, 8.4, 0x64748b);
      b.box(0, 0.9, 0, 6.2, 1.2, 6.2, 0x94a3b8);
      b.box(0, 2.1, 0, 4.4, 3.4, 4.4, 0xcbd5e1);
      b.box(0, 5.5, 0, 4.8, 0.5, 4.8, 0x94a3b8);
      // Oxidized copper verdigris figure
      const copper = 0x4fd1b5;
      const copperDark = 0x2fa891;
      b.box(0, 6.0, 0, 2.6, 3.8, 2.4, copper);
      b.box(0, 9.8, 0, 2.2, 2.4, 1.9, copperDark);
      // Tablet in left hand
      b.box(-1.55, 9.8, 0.4, 0.7, 1.6, 1.2, copper);
      // Head & 7-ray crown
      b.box(0, 12.2, 0, 1.35, 1.35, 1.35, copper);
      b.box(0, 13.55, 0, 1.85, 0.4, 1.6, 0x7ae7cf);
      // Raised right arm + gilded torch
      b.box(1.5, 11.4, 0, 0.75, 3.6, 0.75, copper);
      b.box(1.5, 15.0, 0, 1.1, 0.75, 1.1, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(1.5, 15.75, 0, 0.65, 1.1, 0.65, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.4 });
      break;
    }

    case 'goldengate': {
      // Bay water base
      b.box(0, 0, 0, 14, 0.6, 5.5, 0x0c4a6e);
      const orange = 0xea580c;
      const orangeLight = 0xf97316;
      const road = 0x334155;
      // Roadway deck
      b.box(0, 2.6, 0, 13.8, 0.6, 2.0, road);
      b.box(0, 2.4, 0, 13.8, 0.25, 2.2, orange);
      // Twin Art Deco towers
      for (const tx of [-3.6, 3.6]) {
        b.box(tx, 0.6, -1.05, 0.85, 8.8, 0.75, orange);
        b.box(tx, 0.6, 1.05, 0.85, 8.8, 0.75, orange);
        // Cross struts
        b.box(tx, 4.6, 0, 0.7, 0.65, 2.2, orangeLight);
        b.box(tx, 6.7, 0, 0.7, 0.65, 2.2, orangeLight);
        b.box(tx, 8.7, 0, 0.7, 0.7, 2.2, orangeLight);
      }
      // Suspension cables (stepped voxel catenary)
      for (let i = -6; i <= 6; i++) {
        const x = i * 1.0;
        const distFromTower = Math.min(Math.abs(x - 3.6), Math.abs(x + 3.6));
        const y = Math.max(3.3, 8.8 - distFromTower * 1.15);
        b.box(x, y, -1.05, 0.8, 0.35, 0.3, orangeLight);
        b.box(x, y, 1.05, 0.8, 0.35, 0.3, orangeLight);
      }
      break;
    }

    case 'spaceneedle': {
      b.box(0, 0, 0, 7.6, 0.7, 7.6, 0x334155);
      const white = 0xf1f5f9;
      const silver = 0x94a3b8;
      const cyan = 0x38bdf8;
      // Hourglass steel tripod core
      b.box(0, 0.7, 0, 3.2, 2.0, 3.2, white);
      b.box(0, 2.7, 0, 2.0, 3.0, 2.0, silver);
      b.box(0, 5.7, 0, 1.5, 4.2, 1.5, white);
      b.box(0, 9.9, 0, 2.4, 1.2, 2.4, silver);
      // Saucer observation deck
      b.box(0, 11.1, 0, 5.4, 0.75, 5.4, white);
      b.box(0, 11.85, 0, 4.6, 0.75, 4.6, cyan, { emissive: 0x0284c7, emissiveIntensity: 0.6 });
      b.box(0, 12.6, 0, 5.6, 0.55, 5.6, white);
      b.box(0, 13.15, 0, 3.2, 0.7, 3.2, 0xe2e8f0);
      // Needle spire
      b.box(0, 13.85, 0, 0.45, 3.4, 0.45, 0xf8fafc);
      b.box(0, 17.25, 0, 0.4, 0.4, 0.4, 0xf43f5e, { emissive: 0xf43f5e, emissiveIntensity: 1.2 });
      break;
    }

    case 'pyramid': {
      // Desert dune plinth
      b.box(0, 0, 0, 11.8, 0.7, 11.8, 0xc89d54);
      const sand1 = 0xe8c47a;
      const sand2 = 0xd6ae63;
      const cap = 0xfef3c7;
      // Great Pyramid stepped layers
      for (let i = 0; i < 8; i++) {
        const w = 8.4 - i * 1.0;
        b.box(-0.7, 0.7 + i * 0.95, -0.5, w, 0.95, w, i % 2 === 0 ? sand1 : sand2);
      }
      b.box(-0.7, 8.3, -0.5, 0.85, 0.85, 0.85, cap, { emissive: 0xf59e0b, emissiveIntensity: 0.25 });
      // Companion smaller pyramid
      for (let i = 0; i < 4; i++) {
        const w = 3.6 - i * 0.85;
        b.box(3.4, 0.7 + i * 0.75, 3.3, w, 0.75, w, sand2);
      }
      break;
    }

    case 'sphinx': {
      b.box(0, 0, 0, 11.5, 0.7, 8.0, 0xc89d54);
      const stone = 0xdfb671;
      const dark = 0xc2954e;
      const royal = 0x1d4ed8;
      // Reclining lion body
      b.box(-0.8, 0.7, 0, 6.2, 2.8, 3.2, stone);
      b.box(-3.6, 0.7, 0, 1.4, 2.0, 3.4, dark);
      // Outstretched front paws
      b.box(3.3, 0.7, -1.1, 3.2, 1.1, 1.0, stone);
      b.box(3.3, 0.7, 1.1, 3.2, 1.1, 1.0, stone);
      // Dream Stele between paws
      b.box(2.7, 0.7, 0, 0.5, 1.8, 0.9, 0x92400e);
      // Chest, head & Nemes headdress
      b.box(1.6, 3.5, 0, 2.4, 2.2, 2.6, stone);
      b.box(1.5, 5.7, 0, 2.8, 2.2, 3.0, dark);
      b.box(1.8, 5.9, 0, 2.2, 1.8, 2.0, stone);
      b.box(1.5, 7.6, 0, 2.4, 0.45, 2.6, royal);
      break;
    }

    case 'tokyotower': {
      b.box(0, 0, 0, 8.8, 0.7, 8.8, 0x334155);
      const red = 0xef4444;
      const white = 0xf8fafc;
      b.corners(2.9, 0.7, 1.4, 2.4, 1.4, red);
      b.corners(2.2, 3.1, 1.2, 2.0, 1.2, white);
      b.box(0, 5.1, 0, 5.2, 1.0, 5.2, red);
      b.box(0, 6.1, 0, 3.4, 2.2, 3.4, white);
      b.box(0, 8.3, 0, 2.6, 2.4, 2.6, red);
      b.box(0, 10.7, 0, 3.0, 0.85, 3.0, white, { emissive: 0xfef08a, emissiveIntensity: 0.45 });
      b.box(0, 11.55, 0, 1.4, 2.4, 1.4, red);
      b.box(0, 13.95, 0, 0.9, 2.0, 0.9, white);
      b.box(0, 15.95, 0, 0.45, 2.1, 0.45, red);
      b.box(0, 18.05, 0, 0.45, 0.45, 0.45, 0xffef99, { emissive: 0xef4444, emissiveIntensity: 1.4 });
      break;
    }

    case 'torii': {
      b.box(0, 0, 0, 9.5, 0.7, 10.5, 0x2d6a4f);
      const vermilion = 0xe6392e;
      const black = 0x1e293b;
      // Three cascading torii gates forming the iconic shrine tunnel
      for (const gz of [-3.0, 0, 3.0]) {
        // Black base pedestals
        b.box(-2.5, 0.7, gz, 1.1, 1.0, 1.1, black);
        b.box(2.5, 0.7, gz, 1.1, 1.0, 1.1, black);
        // Pillars
        b.box(-2.5, 1.7, gz, 0.85, 5.4, 0.85, vermilion);
        b.box(2.5, 1.7, gz, 0.85, 5.4, 0.85, vermilion);
        // Lower tie beam (nuki)
        b.box(0, 5.6, gz, 6.8, 0.65, 0.65, vermilion);
        // Central plaque
        b.box(0, 6.25, gz, 0.85, 0.9, 0.45, black);
        // Top curved lintel (kasagi)
        b.box(0, 7.1, gz, 7.8, 0.7, 0.95, vermilion);
        b.box(0, 7.8, gz, 8.4, 0.45, 1.05, black);
        b.box(-4.1, 8.2, gz, 0.8, 0.35, 1.0, black);
        b.box(4.1, 8.2, gz, 0.8, 0.35, 1.0, black);
      }
      break;
    }

    case 'bigben': {
      b.box(0, 0, 0, 8.4, 0.7, 8.4, 0x334155);
      const stone = 0xd6bf96;
      const darkStone = 0xb59c72;
      const roof = 0x334155;
      const gold = 0xfbbf24;
      // Gothic shaft
      b.box(0, 0.7, 0, 3.8, 7.6, 3.8, stone);
      b.corners(1.75, 0.7, 0.6, 7.6, 0.6, darkStone);
      // Clock chamber
      b.box(0, 8.3, 0, 4.3, 3.0, 4.3, darkStone);
      // Four glowing opal clock dials
      b.box(0, 9.0, 2.2, 2.2, 2.2, 0.2, 0xfef9c3, { emissive: 0xfde047, emissiveIntensity: 0.75 });
      b.box(0, 9.0, -2.2, 2.2, 2.2, 0.2, 0xfef9c3, { emissive: 0xfde047, emissiveIntensity: 0.75 });
      b.box(2.2, 9.0, 0, 0.2, 2.2, 2.2, 0xfef9c3, { emissive: 0xfde047, emissiveIntensity: 0.75 });
      b.box(-2.2, 9.0, 0, 0.2, 2.2, 2.2, 0xfef9c3, { emissive: 0xfde047, emissiveIntensity: 0.75 });
      // Stepped Gothic spire
      b.box(0, 11.3, 0, 3.4, 1.6, 3.4, roof);
      b.box(0, 12.9, 0, 2.4, 1.4, 2.4, gold);
      b.box(0, 14.3, 0, 1.7, 1.8, 1.7, roof);
      b.box(0, 16.1, 0, 0.9, 1.4, 0.9, roof);
      b.box(0, 17.5, 0, 0.4, 1.2, 0.4, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      break;
    }

    case 'stonehenge': {
      b.box(0, 0, 0, 11.5, 0.7, 11.5, 0x3b7a4a);
      const rock = 0x7c858e;
      const rockDark = 0x5c646d;
      const count = 10;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const r = 3.9;
        const px = Math.cos(a) * r;
        const pz = Math.sin(a) * r;
        // Upright sarsen stone
        b.box(px, 0.7, pz, 1.0, i === 3 ? 2.4 : 3.8, 0.85, i % 2 === 0 ? rock : rockDark);
        // Connecting lintel on most pairs
        if (i !== 3 && i !== 7) {
          const aMid = ((i + 0.5) / count) * Math.PI * 2;
          b.box(Math.cos(aMid) * r, 4.5, Math.sin(aMid) * r, 1.7, 0.75, 1.2, rock);
        }
      }
      // Inner taller trilithon horseshoe
      for (const a of [0.4, 1.8, 3.3, 4.9]) {
        b.box(Math.cos(a) * 1.9, 0.7, Math.sin(a) * 1.9, 0.9, 4.9, 0.9, rockDark);
      }
      b.box(0, 0.7, 0, 1.2, 0.45, 0.8, 0x94a3b8);
      break;
    }

    case 'greatwall': {
      // Mountain ridge terrain base
      b.box(0, 0, 0, 12.5, 1.2, 7.5, 0x3f6e47);
      b.box(-3.6, 1.2, -0.5, 4.5, 1.1, 4.5, 0x345e3d);
      b.box(3.8, 1.2, 0.4, 4.2, 1.6, 4.2, 0x345e3d);
      const stone = 0xb8afa3;
      const dark = 0x8f877c;
      // Central Ming Beacon Watchtower
      b.box(0, 1.2, 0, 4.2, 4.6, 4.2, stone);
      b.box(0, 5.8, 0, 4.6, 0.55, 4.6, dark);
      b.box(0, 6.35, 0, 2.8, 1.8, 2.8, 0x7c2d12);
      b.box(0, 8.15, 0, 3.4, 0.5, 3.4, 0x475569);
      // Crenelated wall wings climbing slopes
      b.box(-4.2, 2.3, -0.5, 4.5, 2.2, 2.0, stone);
      b.box(-4.2, 4.5, 0.4, 4.5, 0.55, 0.4, dark);
      b.box(-4.2, 4.5, -1.4, 4.5, 0.55, 0.4, dark);
      b.box(4.2, 2.8, 0.4, 4.4, 2.3, 2.0, stone);
      b.box(4.2, 5.1, 1.3, 4.4, 0.55, 0.4, dark);
      b.box(4.2, 5.1, -0.5, 4.4, 0.55, 0.4, dark);
      break;
    }

    case 'templeheaven': {
      // Triple circular white marble altar
      b.box(0, 0, 0, 10.6, 0.7, 10.6, 0xe2e8f0);
      b.box(0, 0.7, 0, 8.8, 0.75, 8.8, 0xf8fafc);
      b.box(0, 1.45, 0, 7.0, 0.75, 7.0, 0xe2e8f0);
      // Vermilion hall + triple cobalt-blue roofs
      const red = 0xdc2626;
      const cobalt = 0x1d4ed8;
      const cobaltLight = 0x2563eb;
      b.box(0, 2.2, 0, 4.6, 2.2, 4.6, red);
      b.box(0, 4.4, 0, 6.4, 1.0, 6.4, cobalt);
      b.box(0, 5.4, 0, 3.8, 1.4, 3.8, red);
      b.box(0, 6.8, 0, 5.2, 1.0, 5.2, cobaltLight);
      b.box(0, 7.8, 0, 2.8, 1.2, 2.8, red);
      b.box(0, 9.0, 0, 3.8, 1.0, 3.8, cobalt);
      b.box(0, 10.0, 0, 2.2, 0.85, 2.2, cobaltLight);
      b.box(0, 10.85, 0, 0.75, 1.1, 0.75, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      break;
    }

    case 'christ': {
      // Corcovado emerald mountain peak
      b.box(0, 0, 0, 9.6, 1.2, 9.6, 0x1e6b43);
      b.box(0, 1.2, 0, 7.0, 1.8, 7.0, 0x2a7b4f);
      b.box(0, 3.0, 0, 4.6, 1.5, 4.6, 0x64748b);
      // Pedestal
      b.box(0, 4.5, 0, 3.0, 2.2, 3.0, 0xcbd5e1);
      // Art Deco soapstone statue
      const soapstone = 0xf1f5f9;
      b.box(0, 6.7, 0, 2.0, 5.4, 1.6, soapstone);
      // Iconic outstretched arms
      b.box(0, 10.6, 0, 9.2, 1.25, 1.1, soapstone);
      // Head
      b.box(0, 12.1, 0.1, 1.25, 1.4, 1.25, soapstone);
      break;
    }

    case 'operahouse': {
      // Sydney Harbour water & granite podium
      b.box(0, 0, 0, 12.6, 0.7, 8.8, 0x0e7490);
      b.box(0, 0.7, 0, 10.8, 1.2, 6.6, 0xcbd5e1);
      const sail = 0xf8fafc;
      const glass = 0x38bdf8;
      // Three soaring stepped billowing sail clusters
      const sails = [
        { x: -3.2, z: -0.7, h: 5.2, w: 2.8 },
        { x: -0.2, z: -0.9, h: 6.4, w: 3.1 },
        { x: 2.8, z: -0.5, h: 4.5, w: 2.5 },
        { x: -2.0, z: 1.5, h: 4.0, w: 2.3 },
        { x: 1.4, z: 1.4, h: 4.8, w: 2.5 },
      ];
      for (const s of sails) {
        const steps = 4;
        for (let i = 0; i < steps; i++) {
          const frac = i / steps;
          b.box(
            s.x + frac * 0.75,
            1.9 + frac * s.h * 0.78,
            s.z,
            s.w * (1 - frac * 0.55),
            s.h * 0.3,
            2.1 * (1 - frac * 0.45),
            sail
          );
        }
        // Glass mouth under sail
        b.box(s.x - 0.35, 1.9, s.z, 0.5, s.h * 0.4, 1.6, glass, {
          emissive: 0x0284c7,
          emissiveIntensity: 0.4,
        });
      }
      break;
    }

    case 'parthenon': {
      // Acropolis rock & stepped marble stylobate
      b.box(0, 0, 0, 11.4, 1.0, 8.0, 0x78716c);
      b.box(0, 1.0, 0, 10.2, 0.7, 6.6, 0xe7e0d2);
      const marble = 0xf5efe2;
      const warm = 0xded3be;
      // Perimeter Doric columns
      for (let i = 0; i < 6; i++) {
        const x = -4.2 + i * 1.68;
        b.box(x, 1.7, -2.5, 0.65, 4.0, 0.65, marble);
        b.box(x, 1.7, 2.5, 0.65, 4.0, 0.65, marble);
      }
      for (const z of [-1.0, 1.0]) {
        b.box(-4.2, 1.7, z, 0.65, 4.0, 0.65, marble);
        b.box(4.2, 1.7, z, 0.65, 4.0, 0.65, marble);
      }
      // Inner sanctuary walls
      b.box(0, 1.7, 0, 5.4, 3.6, 2.8, warm);
      // Entablature & stepped triangular pediment
      b.box(0, 5.7, 0, 9.6, 0.95, 6.0, marble);
      b.box(0, 6.65, 0, 8.8, 0.65, 4.4, warm);
      b.box(0, 7.3, 0, 8.2, 0.65, 2.4, marble);
      break;
    }

    case 'machupicchu': {
      // Stepped emerald Andean ridge & terraces
      b.box(0, 0, 0, 11.4, 1.2, 9.6, 0x166534);
      b.box(0.5, 1.2, 0.6, 9.4, 1.1, 7.4, 0x15803d);
      b.box(1.0, 2.3, 1.2, 7.2, 1.1, 5.4, 0x22c55e);
      // Iconic Huayna Picchu sharp peak in background
      b.box(-2.8, 1.2, -2.2, 4.4, 3.0, 4.0, 0x166534);
      b.box(-3.0, 4.2, -2.3, 3.2, 2.8, 3.0, 0x15803d);
      b.box(-3.1, 7.0, -2.4, 1.8, 2.4, 1.8, 0x4d7c0f);
      // Dry-stone Inca temple houses
      const stone = 0xcbd5e1;
      const dark = 0x94a3b8;
      b.box(1.8, 3.4, 1.5, 2.2, 1.5, 1.5, stone);
      b.box(-0.6, 3.4, 2.2, 1.8, 1.3, 1.4, dark);
      b.box(2.8, 2.3, -1.0, 1.8, 1.4, 1.8, stone);
      b.box(0.4, 3.4, 0.0, 1.6, 1.2, 1.2, stone);
      break;
    }

    case 'chichenitza': {
      b.box(0, 0, 0, 11.5, 0.7, 11.5, 0x2d6a4f);
      const lime = 0xd6cab3;
      const shade = 0xb9aa90;
      // 7 distinct terraced Maya pyramid steps
      for (let i = 0; i < 6; i++) {
        const w = 9.0 - i * 1.15;
        b.box(0, 0.7 + i * 1.05, 0, w, 1.05, w, i % 2 === 0 ? lime : shade);
      }
      // Four cardinal grand staircases
      for (let i = 0; i < 6; i++) {
        const d = 4.5 - i * 0.56;
        const y = 0.7 + i * 1.05;
        b.box(0, y, d, 1.6, 1.0, 0.8, 0xe7dec8);
        b.box(0, y, -d, 1.6, 1.0, 0.8, 0xe7dec8);
        b.box(d, y, 0, 0.8, 1.0, 1.6, 0xe7dec8);
        b.box(-d, y, 0, 0.8, 1.0, 1.6, 0xe7dec8);
      }
      // Summit Kukulcán Sanctuary temple
      b.box(0, 7.0, 0, 2.6, 1.8, 2.6, lime);
      b.box(0, 8.8, 0, 2.9, 0.45, 2.9, shade);
      break;
    }

    case 'brandenburg': {
      b.box(0, 0, 0, 11.6, 0.7, 6.2, 0x475569);
      const sand = 0xdfd1b4;
      const trim = 0xc4b28e;
      // Six front & six back Doric columns
      for (let i = 0; i < 6; i++) {
        const x = -4.5 + i * 1.8;
        b.box(x, 0.7, 1.1, 0.75, 5.0, 0.75, sand);
        b.box(x, 0.7, -1.1, 0.75, 5.0, 0.75, sand);
      }
      // Grand attic beam
      b.box(0, 5.7, 0, 10.6, 1.5, 3.4, sand);
      b.box(0, 7.2, 0, 6.2, 1.1, 2.4, trim);
      // Bronze Quadriga chariot sculpture
      b.box(0, 8.3, 0, 3.0, 1.4, 1.4, 0x2dd4bf, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      b.box(0, 9.7, 0, 0.8, 0.8, 0.8, 0xfbbf24);
      break;
    }

    case 'sagrada': {
      b.box(0, 0, 0, 10.2, 0.7, 9.0, 0x475569);
      const stone = 0xd6bfa2;
      const warm = 0xc29e78;
      // Main cathedral nave
      b.box(0, 0.7, 0, 7.6, 5.2, 6.2, stone);
      // Four iconic Nativity spires in front + taller central Jesus tower
      const towers = [
        { x: -2.6, z: 2.2, h: 8.8 },
        { x: -0.9, z: 2.3, h: 10.2 },
        { x: 0.9, z: 2.3, h: 10.2 },
        { x: 2.6, z: 2.2, h: 8.8 },
        { x: 0, z: -0.6, h: 12.6 },
      ];
      for (const t of towers) {
        b.box(t.x, 5.9, t.z, 1.25, t.h * 0.45, 1.25, warm);
        b.box(t.x, 5.9 + t.h * 0.45, t.z, 0.9, t.h * 0.35, 0.9, stone);
        b.box(t.x, 5.9 + t.h * 0.8, t.z, 0.65, 1.1, 0.65, 0xf59e0b, {
          emissive: 0xd97706,
          emissiveIntensity: 0.45,
        });
      }
      // Stained glass rose window glow
      b.box(0, 3.2, 3.15, 1.6, 1.6, 0.25, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.7 });
      break;
    }

    case 'burj': {
      b.box(0, 0, 0, 8.8, 0.7, 8.8, 0x0c4a6e);
      b.box(0, 0.7, 0, 6.2, 0.5, 6.2, 0x334155);
      const glass1 = 0xbae6fd;
      const glass2 = 0x7dd3fc;
      const steel = 0xe2e8f0;
      // Spiraling Y-shaped setbacks rising to dramatic height
      b.box(0, 1.2, 0, 4.6, 2.8, 4.6, glass1);
      b.box(0.5, 4.0, 0, 3.6, 2.8, 3.6, glass2);
      b.box(-0.3, 6.8, 0.4, 2.8, 2.8, 2.8, glass1);
      b.box(0, 9.6, -0.2, 2.1, 2.8, 2.1, glass2);
      b.box(0, 12.4, 0, 1.4, 2.6, 1.4, steel);
      b.box(0, 15.0, 0, 0.85, 2.4, 0.85, glass1);
      b.box(0, 17.4, 0, 0.35, 3.0, 0.35, 0xf8fafc, { emissive: 0x38bdf8, emissiveIntensity: 0.8 });
      break;
    }

    case 'stbasil': {
      b.box(0, 0, 0, 9.8, 0.7, 9.8, 0x475569);
      const brick = 0xb91c1c;
      const white = 0xf8fafc;
      // Red brick base cathedral
      b.box(0, 0.7, 0, 6.4, 3.8, 6.4, brick);
      b.box(0, 4.5, 0, 6.8, 0.45, 6.8, white);
      // Central tall golden tent spire
      b.box(0, 4.95, 0, 2.5, 4.2, 2.5, white);
      b.box(0, 9.15, 0, 1.7, 2.6, 1.7, brick);
      b.box(0, 11.75, 0, 1.1, 1.3, 1.1, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(0, 13.05, 0, 0.35, 1.2, 0.35, 0xfef08a);
      // Colorful candy-striped corner onion domes
      const domes = [
        { x: 2.3, z: 2.3, col: 0x2563eb, top: 0x60a5fa },
        { x: -2.3, z: 2.3, col: 0x16a34a, top: 0xfacc15 },
        { x: 2.3, z: -2.3, col: 0xdc2626, top: 0xf8fafc },
        { x: -2.3, z: -2.3, col: 0x9333ea, top: 0xf472b6 },
      ];
      for (const d of domes) {
        b.box(d.x, 4.95, d.z, 1.6, 2.2, 1.6, white);
        b.box(d.x, 7.15, d.z, 2.1, 1.5, 2.1, d.col);
        b.box(d.x, 8.65, d.z, 1.3, 1.0, 1.3, d.top);
        b.box(d.x, 9.65, d.z, 0.35, 0.8, 0.35, 0xfbbf24);
      }
      break;
    }

    case 'hagiasophia': {
      b.box(0, 0, 0, 11.4, 0.7, 10.4, 0x3b6e4c);
      const terra = 0xd98a6c;
      const dome = 0x94a3b8;
      const cream = 0xf5e9dc;
      // Main Byzantine nave + half-domes
      b.box(0, 0.7, 0, 7.2, 3.8, 6.4, terra);
      b.box(0, 4.5, 0, 5.2, 1.2, 4.8, cream);
      // Giant floating central pendentive dome
      b.box(0, 5.7, 0, 4.6, 1.6, 4.6, dome);
      b.box(0, 7.3, 0, 3.2, 1.0, 3.2, dome);
      b.box(0, 8.3, 0, 0.45, 0.9, 0.45, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Four slender corner minarets
      b.corners(4.4, 0.7, 0.85, 7.6, 0.85, cream);
      b.corners(4.4, 8.3, 0.65, 1.5, 0.65, 0x475569);
      break;
    }

    case 'angkorwat': {
      // Moat & jungle surround
      b.box(0, 0, 0, 12.0, 0.6, 12.0, 0x0e7490);
      b.box(0, 0.6, 0, 10.0, 0.9, 10.0, 0x8f8272);
      const sand = 0xa89b88;
      const dark = 0x7a6e5e;
      // Concentric gallery tiers
      b.box(0, 1.5, 0, 8.2, 1.6, 8.2, sand);
      b.box(0, 3.1, 0, 5.8, 1.6, 5.8, dark);
      // Central & 4 corner lotus-bud prang towers
      const prangs = [
        { x: 0, z: 0, h: 4.8 },
        { x: 2.6, z: 2.6, h: 3.1 },
        { x: -2.6, z: 2.6, h: 3.1 },
        { x: 2.6, z: -2.6, h: 3.1 },
        { x: -2.6, z: -2.6, h: 3.1 },
      ];
      for (const p of prangs) {
        b.box(p.x, 4.7, p.z, 1.5, p.h * 0.45, 1.5, sand);
        b.box(p.x, 4.7 + p.h * 0.45, p.z, 1.1, p.h * 0.35, 1.1, dark);
        b.box(p.x, 4.7 + p.h * 0.8, p.z, 0.65, p.h * 0.25, 0.65, 0xcabca6);
      }
      break;
    }

    case 'petra': {
      // Rose-red sandstone canyon cliffs behind carved Treasury
      b.box(0, 0, -1.6, 11.2, 10.2, 3.6, 0xb85d4b);
      b.box(-4.8, 0, 0.5, 2.0, 9.6, 3.8, 0xa24c3c);
      b.box(4.8, 0, 0.5, 2.0, 9.6, 3.8, 0xa24c3c);
      const rose = 0xe0826d;
      const roseLight = 0xf0a18d;
      // Lower 6 Corinthian columns & shadow entrance
      b.box(0, 0.4, 0.3, 1.8, 3.4, 0.5, 0x2b1410);
      for (const cx of [-2.8, -1.6, 1.6, 2.8]) {
        b.box(cx, 0.4, 0.8, 0.6, 4.2, 0.6, roseLight);
      }
      // Pediment & upper rotunda with urn
      b.box(0, 4.6, 0.6, 7.2, 0.9, 1.2, rose);
      b.box(-2.4, 5.5, 0.6, 1.8, 2.8, 1.0, roseLight);
      b.box(2.4, 5.5, 0.6, 1.8, 2.8, 1.0, roseLight);
      b.box(0, 5.5, 0.7, 2.0, 3.2, 1.4, roseLight);
      b.box(0, 8.7, 0.7, 1.0, 1.0, 1.0, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      break;
    }

    case 'cntower': {
      b.box(0, 0, 0, 7.8, 0.7, 7.8, 0x334155);
      const concrete = 0xe2e8f0;
      const shade = 0x94a3b8;
      // Tapered concrete shaft
      b.box(0, 0.7, 0, 2.6, 2.2, 2.6, shade);
      b.box(0, 2.9, 0, 1.8, 3.6, 1.8, concrete);
      b.box(0, 6.5, 0, 1.35, 4.0, 1.35, concrete);
      // Iconic glowing main observation pod
      b.box(0, 10.5, 0, 3.6, 0.6, 3.6, concrete);
      b.box(0, 11.1, 0, 3.9, 0.8, 3.9, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 });
      b.box(0, 11.9, 0, 3.4, 0.6, 3.4, concrete);
      // Upper SkyPod & antenna spire
      b.box(0, 12.5, 0, 1.0, 2.2, 1.0, concrete);
      b.box(0, 14.7, 0, 1.7, 0.65, 1.7, 0xf43f5e, { emissive: 0xe11d48, emissiveIntensity: 0.7 });
      b.box(0, 15.35, 0, 0.4, 3.4, 0.4, 0xf8fafc);
      break;
    }

    case 'nseoul': {
      // Forested Namsan Peak base
      b.box(0, 0, 0, 9.0, 1.2, 9.0, 0x166534);
      b.box(0, 1.2, 0, 6.2, 1.4, 6.2, 0x15803d);
      b.box(0, 2.6, 0, 3.8, 1.0, 3.8, 0x475569);
      // Tower shaft
      b.box(0, 3.6, 0, 1.35, 7.0, 1.35, 0xe2e8f0);
      // Lantern observation pod (signature blue/violet glow)
      b.box(0, 10.6, 0, 3.6, 1.1, 3.6, 0x818cf8, { emissive: 0x6366f1, emissiveIntensity: 0.75 });
      b.box(0, 11.7, 0, 4.0, 0.9, 4.0, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.8 });
      b.box(0, 12.6, 0, 2.6, 0.7, 2.6, 0xe2e8f0);
      // Spire
      b.box(0, 13.3, 0, 0.45, 3.6, 0.45, 0xf8fafc);
      break;
    }

    case 'goabeach': {
      // Arabian Sea turquoise water + foaming surf + golden Konkan beach sand
      b.box(0, 0, 2.8, 12.2, 0.5, 5.6, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      b.box(0, 0.5, 0.9, 12.2, 0.22, 1.3, 0xbae6fd); // foamy surf edge
      b.box(0, 0, -2.2, 12.2, 0.95, 5.6, 0xf2c97d); // warm golden beach sand
      b.box(-3.6, 0.95, -2.8, 4.4, 1.3, 4.0, 0x8b5a3c); // laterite headland cliff
      // Historic Fort Aguada white lighthouse & glowing beacon
      b.box(-3.6, 2.25, -2.8, 2.4, 3.6, 2.4, 0xf8fafc);
      b.box(-3.6, 5.85, -2.8, 2.7, 0.45, 2.7, 0xdc2626);
      b.box(-3.6, 6.3, -2.8, 1.5, 1.4, 1.5, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.25 });
      b.box(-3.6, 7.7, -2.8, 1.8, 0.7, 1.8, 0xef4444);
      // Leaning coconut palm trees along the golden shore
      const palms = [
        { x: 1.2, z: -2.4, h: 4.2, lean: 0.6 },
        { x: 4.1, z: -1.6, h: 3.6, lean: -0.4 },
      ];
      for (const p of palms) {
        for (let step = 0; step < 4; step++) {
          b.box(p.x + step * 0.22 * p.lean, 0.95 + step * (p.h / 4), p.z + step * 0.16, 0.55, p.h / 4 + 0.1, 0.55, 0x92400e);
        }
        const topX = p.x + 0.9 * p.lean;
        const topY = 0.95 + p.h;
        const topZ = p.z + 0.65;
        b.box(topX, topY, topZ, 3.2, 0.45, 0.85, 0x16a34a);
        b.box(topX, topY, topZ, 0.85, 0.45, 3.2, 0x22c55e);
        b.box(topX, topY + 0.4, topZ, 1.5, 0.45, 1.5, 0x4ade80);
      }
      // Colorful beach shack & vibrant parasols
      b.box(2.5, 0.95, -3.5, 2.4, 1.5, 1.8, 0xfef3c7);
      b.box(2.5, 2.45, -3.5, 2.9, 0.55, 2.3, 0xb45309); // thatch roof
      // Beach umbrellas (coral & cyan)
      b.box(0.0, 0.95, -0.8, 0.25, 1.4, 0.25, 0xe2e8f0);
      b.box(0.0, 2.35, -0.8, 1.8, 0.45, 1.8, 0xf43f5e);
      b.box(2.8, 0.95, -0.5, 0.25, 1.3, 0.25, 0xe2e8f0);
      b.box(2.8, 2.25, -0.5, 1.7, 0.45, 1.7, 0x38bdf8);
      // Tiny surfboard on sand
      b.box(-0.9, 1.0, -0.2, 0.5, 0.18, 1.4, 0xfacc15);
      break;
    }

    case 'gatewayindia': {
      b.box(0, 0, 2.4, 11.4, 0.55, 4.2, 0x0e7490); // Mumbai harbour water
      b.box(0, 0, -1.6, 11.4, 0.9, 5.2, 0x64748b); // Apollo Bunder stone quay
      const basalt = 0xd6b078;
      const darkBasalt = 0xb58d56;
      b.box(-3.2, 0.9, -1.2, 2.5, 5.6, 3.0, basalt);
      b.box(3.2, 0.9, -1.2, 2.5, 5.6, 3.0, basalt);
      b.box(0, 5.4, -1.2, 9.2, 2.1, 3.2, basalt);
      b.box(0, 7.5, -1.2, 9.6, 0.55, 3.6, darkBasalt);
      b.box(0, 8.05, -1.2, 3.4, 1.4, 3.0, darkBasalt); // central dome
      // Four iconic corner turrets
      b.box(-4.2, 7.5, 0.1, 0.9, 2.2, 0.9, basalt);
      b.box(4.2, 7.5, 0.1, 0.9, 2.2, 0.9, basalt);
      b.box(-4.2, 7.5, -2.5, 0.9, 2.2, 0.9, basalt);
      b.box(4.2, 7.5, -2.5, 0.9, 2.2, 0.9, basalt);
      break;
    }

    case 'statueunity': {
      b.box(0, 0, 0, 10.6, 0.55, 10.6, 0x0284c7); // Narmada river
      b.box(0, 0.55, 0, 6.2, 1.2, 6.2, 0x78716c); // Sadhu Bet island
      b.box(0, 1.75, 0, 4.0, 2.4, 4.0, 0xd6d3d1); // star memorial base
      const bronze = 0xa16236;
      const shawl = 0x854d27;
      // Colossal bronze legs, dhoti, torso, shawl & head
      b.box(-0.75, 4.15, 0, 1.15, 4.8, 1.35, bronze);
      b.box(0.75, 4.15, 0, 1.15, 4.8, 1.35, bronze);
      b.box(0, 8.95, 0, 3.1, 4.4, 2.0, bronze);
      b.box(-0.4, 9.5, 0.2, 2.2, 3.8, 2.2, shawl);
      b.box(0, 13.35, 0, 1.65, 2.0, 1.65, bronze);
      break;
    }

    case 'keralaboat': {
      b.box(0, 0, 0, 12.2, 0.55, 9.6, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.25 }); // emerald lagoon
      b.box(-4.5, 0.55, -2.8, 3.2, 0.7, 3.8, 0x15803d); // palm bank
      // Palm tree overhanging backwater
      b.box(-4.3, 1.25, -2.6, 0.55, 4.2, 0.55, 0x78350f);
      b.box(-3.9, 5.45, -2.2, 3.4, 0.45, 0.9, 0x22c55e);
      b.box(-3.9, 5.45, -2.2, 0.9, 0.45, 3.4, 0x16a34a);
      // Handcrafted wooden Kettuvallam houseboat
      b.box(0.8, 0.55, 0.6, 7.6, 0.9, 2.8, 0x5c341d); // timber hull
      b.box(-3.2, 0.85, 0.6, 1.4, 0.8, 2.0, 0x78350f); // upturned prow
      b.box(4.8, 0.85, 0.6, 1.2, 0.75, 2.0, 0x78350f); // stern
      // Curved woven-bamboo thatched canopy
      b.box(0.8, 1.45, 0.6, 5.2, 1.5, 2.6, 0xd4a359);
      b.box(0.8, 2.95, 0.6, 5.0, 0.85, 2.0, 0xb8843c);
      b.box(0.8, 3.8, 0.6, 4.6, 0.45, 1.2, 0xd4a359);
      // Warm glowing cabin windows
      b.box(-1.85, 1.85, 0.6, 0.3, 0.9, 1.4, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      break;
    }

    case 'meenakshi': {
      b.box(0, 0, 0, 10.6, 0.7, 9.2, 0x475569);
      // Polychrome Dravidian stepped rainbow gopuram
      const tiers = [
        { w: 7.4, d: 4.8, h: 1.5, col: 0xe11d48 },
        { w: 6.4, d: 4.2, h: 1.4, col: 0x0ea5e9 },
        { w: 5.5, d: 3.7, h: 1.35, col: 0xf59e0b },
        { w: 4.6, d: 3.2, h: 1.3, col: 0x10b981 },
        { w: 3.8, d: 2.7, h: 1.25, col: 0x9333ea },
        { w: 3.0, d: 2.2, h: 1.15, col: 0xf43f5e },
      ];
      let y = 0.7;
      for (const t of tiers) {
        b.box(0, y, 0, t.w, t.h, t.d, t.col);
        y += t.h;
      }
      // Barrel-vault crest & row of golden kalasam finials
      b.box(0, y, 0, 2.5, 1.2, 1.6, 0xfde047);
      for (const kx of [-0.9, 0, 0.9]) {
        b.box(kx, y + 1.2, 0, 0.4, 0.9, 0.4, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      break;
    }

    case 'hampichariot': {
      b.box(0, 0, 0, 10.6, 0.7, 9.4, 0xb89b72);
      const granite = 0xc9ab7e;
      const dark = 0x9c7f56;
      // Four carved stone chariot wheels
      b.corners(2.6, 0.7, 0.75, 2.4, 2.4, dark);
      b.corners(2.6, 1.55, 0.85, 0.8, 0.8, 0xe7d3b3);
      // Elevated chariot platform & pillared Garuda shrine
      b.box(0, 1.7, 0, 4.8, 1.3, 5.4, granite);
      b.corners(1.7, 3.0, 0.65, 2.8, 0.65, granite);
      b.box(0, 3.0, 0, 2.6, 2.8, 2.8, dark);
      // Stepped terracotta & stone shikhara
      b.box(0, 5.8, 0, 4.2, 1.0, 4.4, 0xb45309);
      b.box(0, 6.8, 0, 3.0, 1.0, 3.2, 0xc2410c);
      b.box(0, 7.8, 0, 1.8, 1.0, 1.8, 0xd97706);
      break;
    }

    case 'charminar': {
      b.box(0, 0, 0, 10.2, 0.7, 10.2, 0x475569);
      const lime = 0xf1e9da;
      const trim = 0xd6c7ad;
      // Four corner piers leaving grand open arches
      b.corners(2.5, 0.7, 2.2, 4.4, 2.2, lime);
      // Upper central gallery & balustrade
      b.box(0, 5.1, 0, 7.4, 2.0, 7.4, lime);
      b.box(0, 7.1, 0, 7.8, 0.5, 7.8, trim);
      // Four towering fluted corner minarets with lotus domes
      b.corners(3.2, 7.6, 1.3, 4.8, 1.3, lime);
      b.corners(3.2, 9.8, 1.65, 0.35, 1.65, trim);
      b.corners(3.2, 12.4, 1.6, 1.2, 1.6, lime);
      b.corners(3.2, 13.6, 0.5, 0.8, 0.5, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      break;
    }

    case 'goldentemple': {
      // Sacred turquoise Amrit Sarovar pool
      b.box(0, 0, 0, 12.2, 0.55, 12.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.32 });
      // White marble causeway & central plinth
      b.box(0, 0.55, 3.8, 1.6, 0.45, 4.5, 0xf8fafc);
      b.box(0, 0.55, 0, 6.4, 0.7, 6.4, 0xf8fafc);
      const gold = 0xfbbf24;
      const brightGold = 0xfde047;
      // Lower white marble & gilded upper sanctuary
      b.box(0, 1.25, 0, 4.8, 1.8, 4.8, 0xf8fafc);
      b.box(0, 3.05, 0, 5.0, 2.2, 5.0, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      b.corners(2.1, 5.25, 0.9, 1.1, 0.9, brightGold, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Central inverted-lotus golden dome
      b.box(0, 5.25, 0, 2.8, 1.4, 2.8, brightGold, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(0, 6.65, 0, 1.6, 0.9, 1.6, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(0, 7.55, 0, 0.45, 1.1, 0.45, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.0 });
      break;
    }

    case 'konark': {
      b.box(0, 0, 0, 11.4, 0.7, 10.6, 0xc2956e);
      const redSand = 0xb96844;
      const darkSand = 0x8f4b2f;
      b.box(0, 0.7, 0, 8.2, 1.8, 7.2, darkSand);
      // Giant solar chariot wheels along flanks
      for (const wx of [-2.4, 0, 2.4]) {
        b.box(wx, 0.7, 3.7, 1.5, 1.7, 0.45, 0xd98a5b);
        b.box(wx, 0.7, -3.7, 1.5, 1.7, 0.45, 0xd98a5b);
      }
      // Three-tiered stepped Pidha pyramidal roof
      b.box(0, 2.5, 0, 6.8, 1.8, 6.2, redSand);
      b.box(0, 4.3, 0, 5.4, 1.6, 5.0, darkSand);
      b.box(0, 5.9, 0, 4.0, 1.4, 3.8, redSand);
      b.box(0, 7.3, 0, 2.4, 1.1, 2.4, darkSand);
      b.box(0, 8.4, 0, 1.5, 0.8, 1.5, 0xd98a5b);
      break;
    }

    case 'victoriamemorial': {
      b.box(0, 0, 0, 12.2, 0.65, 10.4, 0x2d7a4a); // Maidan lawns
      b.box(0, 0.65, 3.8, 1.8, 0.15, 2.4, 0x38bdf8);
      const marble = 0xf8fafc;
      const shade = 0xe2e8f0;
      b.box(0, 0.65, -0.4, 9.4, 2.8, 5.6, marble);
      b.corners(3.8, 3.45, 1.5, 1.6, 1.5, shade);
      b.box(0, 3.45, -0.4, 4.2, 2.0, 4.2, marble);
      b.box(0, 5.45, -0.4, 3.2, 1.6, 3.2, shade);
      b.box(0, 7.05, -0.4, 1.8, 0.9, 1.8, marble);
      b.box(0, 7.95, -0.4, 0.45, 1.2, 0.45, 0x475569);
      break;
    }

    case 'sanchistupa': {
      b.box(0, 0, 0, 11.4, 0.7, 11.4, 0x3f7a4c);
      const stone = 0xd6b082;
      const dark = 0xb58d5e;
      // Circular stepped hemispherical Anda dome
      b.box(0, 0.7, -0.4, 7.4, 1.4, 7.4, dark);
      b.box(0, 2.1, -0.4, 6.4, 1.5, 6.4, stone);
      b.box(0, 3.6, -0.4, 4.8, 1.2, 4.8, stone);
      b.box(0, 4.8, -0.4, 2.8, 0.8, 2.8, dark);
      // Harmika railing & triple chatra parasol
      b.box(0, 5.6, -0.4, 1.6, 0.9, 1.6, stone);
      b.box(0, 6.5, -0.4, 0.4, 1.4, 0.4, dark);
      b.box(0, 7.1, -0.4, 1.5, 0.28, 1.5, stone);
      b.box(0, 7.6, -0.4, 1.1, 0.25, 1.1, stone);
      // Iconic front carved Torana gateway
      b.box(-1.6, 0.7, 4.1, 0.6, 4.2, 0.6, stone);
      b.box(1.6, 0.7, 4.1, 0.6, 4.2, 0.6, stone);
      b.box(0, 3.4, 4.1, 4.6, 0.45, 0.5, dark);
      b.box(0, 4.2, 4.1, 4.8, 0.45, 0.5, stone);
      b.box(0, 5.0, 4.1, 5.0, 0.45, 0.5, dark);
      break;
    }

    case 'mahabodhi': {
      b.box(0, 0, 0, 11.2, 0.7, 10.6, 0x64748b);
      const brick = 0xd9a96e;
      const gold = 0xfbbf24;
      b.box(0.8, 0.7, 0, 6.2, 2.2, 6.2, brick);
      // Four corner spires
      b.box(3.0, 2.9, 2.2, 1.2, 2.8, 1.2, brick);
      b.box(-1.4, 2.9, 2.2, 1.2, 2.8, 1.2, brick);
      b.box(3.0, 2.9, -2.2, 1.2, 2.8, 1.2, brick);
      b.box(-1.4, 2.9, -2.2, 1.2, 2.8, 1.2, brick);
      // Tall stepped pyramidal shikhara
      for (let i = 0; i < 6; i++) {
        const w = 3.8 - i * 0.48;
        b.box(0.8, 2.9 + i * 1.25, 0, w, 1.25, w, i % 2 === 0 ? brick : 0xc49052);
      }
      b.box(0.8, 10.4, 0, 0.7, 1.2, 0.7, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Sacred emerald Bodhi Tree beside shrine
      b.box(-3.6, 0.7, 0, 0.9, 3.2, 0.9, 0x78350f);
      b.box(-3.6, 3.6, 0, 3.4, 2.2, 3.4, 0x16a34a);
      b.box(-3.6, 5.4, 0, 2.4, 1.4, 2.4, 0x22c55e);
      break;
    }

    case 'dallake': {
      b.box(0, 0, 1.2, 12.0, 0.55, 8.0, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 }); // Dal Lake
      // Snow-capped Himalayan backdrop
      b.box(-2.4, 0.55, -3.2, 6.2, 3.4, 3.6, 0x475569);
      b.box(-2.4, 3.95, -3.2, 4.4, 2.4, 2.8, 0xe2e8f0);
      b.box(-2.4, 6.35, -3.2, 2.4, 1.8, 2.0, 0xf8fafc);
      b.box(3.0, 0.55, -3.4, 5.4, 2.8, 3.2, 0x334155);
      b.box(3.0, 3.35, -3.4, 3.4, 2.2, 2.2, 0xf8fafc);
      // Carved Kashmiri cedar houseboat
      b.box(-1.6, 0.55, 0.6, 5.2, 0.8, 2.2, 0x78350f);
      b.box(-1.6, 1.35, 0.6, 4.4, 1.5, 2.0, 0xd97706);
      b.box(-1.6, 2.85, 0.6, 4.8, 0.55, 2.3, 0x92400e);
      b.box(-1.6, 1.75, 1.65, 2.8, 0.7, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Bright crimson Shikara boat gliding in front
      b.box(2.6, 0.55, 2.6, 3.0, 0.45, 1.0, 0x92400e);
      b.box(2.6, 1.0, 2.6, 1.6, 0.9, 0.9, 0xf43f5e);
      // Golden autumn Chinar tree on tiny island
      b.box(4.2, 0.55, -0.4, 2.2, 0.6, 2.2, 0x3f6212);
      b.box(4.2, 1.15, -0.4, 0.5, 2.0, 0.5, 0x78350f);
      b.box(4.2, 2.8, -0.4, 2.2, 1.8, 2.2, 0xea580c);
      break;
    }

    case 'thiksey': {
      b.box(0, 0, 2.6, 11.8, 0.5, 4.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35 }); // Pangong sapphire
      // Arid ochre Ladakhi mountain crag
      b.box(0, 0, -1.5, 11.4, 2.2, 5.8, 0xb48a62);
      b.box(0, 2.2, -2.0, 8.6, 2.2, 4.6, 0x9a734f);
      b.box(0, 4.4, -2.4, 5.6, 2.0, 3.6, 0x856241);
      // Cascading white & crimson Tibetan monastery blocks
      b.box(-2.4, 2.2, 0.2, 3.0, 1.8, 2.2, 0xf8fafc);
      b.box(2.2, 2.2, 0.1, 3.2, 1.9, 2.2, 0xf8fafc);
      b.box(0, 4.4, -0.4, 4.6, 2.0, 2.6, 0xf8fafc);
      b.box(0, 6.4, -1.6, 3.6, 2.2, 2.6, 0x991b1b); // crimson summit assembly hall
      b.box(0, 8.6, -1.6, 4.0, 0.6, 3.0, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      break;
    }

    case 'kedarnath': {
      b.box(0, 0, 0, 11.4, 0.8, 10.8, 0xcbd5e1); // snowy alpine valley floor
      // Towering white Kedarnath snow peaks behind shrine
      b.box(-2.8, 0.8, -3.0, 5.6, 4.4, 4.2, 0x64748b);
      b.box(-2.8, 5.2, -3.0, 4.0, 3.2, 3.2, 0xf8fafc);
      b.box(2.8, 0.8, -3.0, 5.2, 3.8, 4.0, 0x475569);
      b.box(2.8, 4.6, -3.0, 3.6, 2.8, 2.8, 0xf8fafc);
      // Ancient grey dry-stone Kedarnath temple in foreground
      const slate = 0x78716c;
      const lightSlate = 0x94a3b8;
      b.box(0, 0.8, 1.5, 4.8, 1.0, 5.4, lightSlate);
      b.box(0, 1.8, 1.0, 3.6, 2.6, 4.0, slate);
      b.box(0, 4.4, 0.6, 2.8, 1.8, 2.8, lightSlate);
      b.box(0, 6.2, 0.6, 1.8, 1.2, 1.8, slate);
      b.box(0, 7.4, 0.6, 2.1, 0.5, 2.1, 0xd97706); // wooden chhatri canopy
      b.box(0, 7.9, 0.6, 0.45, 1.0, 0.45, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      break;
    }

    case 'shimla': {
      b.box(0, 0, 0, 11.2, 1.0, 9.8, 0x334155); // Shimla Ridge promenade
      const butterYellow = 0xfde047;
      const cream = 0xfef9c3;
      const slateRoof = 0x475569;
      // Iconic Neo-Gothic Christ Church
      b.box(0.6, 1.0, 0, 5.4, 3.4, 3.8, butterYellow);
      b.box(0.6, 4.4, 0, 5.8, 1.0, 4.2, slateRoof);
      b.box(2.4, 4.4, 0, 2.2, 3.8, 2.2, butterYellow);
      b.box(2.4, 8.2, 0, 2.5, 0.45, 2.5, cream);
      b.box(2.4, 8.65, 0, 1.5, 1.4, 1.5, slateRoof);
      b.box(2.4, 10.05, 0, 0.45, 1.1, 0.45, 0xf8fafc);
      // Tall Himalayan Deodar cedar trees
      for (const tree of [
        { x: -3.6, z: -1.8, s: 1.1 },
        { x: -3.8, z: 2.0, s: 0.9 },
      ]) {
        b.box(tree.x, 1.0, tree.z, 0.6, 2.0, 0.6, 0x78350f);
        b.box(tree.x, 2.6, tree.z, 2.6 * tree.s, 1.8, 2.6 * tree.s, 0x166534);
        b.box(tree.x, 4.4, tree.z, 1.9 * tree.s, 1.6, 1.9 * tree.s, 0x15803d);
        b.box(tree.x, 6.0, tree.z, 1.1 * tree.s, 1.4, 1.1 * tree.s, 0x22c55e);
      }
      break;
    }

    case 'kaziranga': {
      // Brahmaputra emerald grasslands & watering marsh
      b.box(0, 0, 0, 11.8, 0.7, 10.2, 0x16a34a);
      b.box(2.8, 0.65, 2.4, 4.6, 0.15, 3.6, 0x0ea5e9);
      // Tall elephant grass clumps
      b.box(-4.2, 0.7, -3.2, 1.6, 2.2, 1.6, 0x15803d);
      b.box(4.2, 0.7, -3.0, 1.8, 2.5, 1.8, 0x22c55e);
      b.box(-4.4, 0.7, 2.6, 1.4, 1.8, 1.4, 0x4ade80);
      // Adorable Armored Great Indian One-Horned Voxel Rhinoceros!
      const rhino = 0x64748b;
      const armor = 0x475569;
      // 4 sturdy legs
      b.box(-1.6, 0.7, -1.0, 1.0, 1.8, 1.0, armor);
      b.box(1.4, 0.7, -1.0, 1.0, 1.8, 1.0, armor);
      b.box(-1.6, 0.7, 1.0, 1.0, 1.8, 1.0, armor);
      b.box(1.4, 0.7, 1.0, 1.0, 1.8, 1.0, armor);
      // Bulky armored torso with characteristic folds
      b.box(-0.2, 2.3, 0, 4.8, 2.6, 2.9, rhino);
      b.box(-0.4, 2.4, 0, 2.2, 2.8, 3.1, armor);
      // Head, ears & iconic single upright horn
      b.box(3.1, 2.8, 0, 2.3, 1.9, 2.0, rhino);
      b.box(2.5, 4.7, -0.7, 0.5, 0.7, 0.4, armor);
      b.box(2.5, 4.7, 0.7, 0.5, 0.7, 0.4, armor);
      b.box(4.1, 4.1, 0, 0.55, 1.4, 0.55, 0xe2e8f0); // iconic single horn!
      break;
    }

    case 'meghalayafalls': {
      // Emerald plunge pool + towering Khasi jungle cliff + 340m waterfall
      b.box(0, 0, 1.8, 11.4, 0.55, 6.8, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      // Sheer emerald rainforest cliffs
      b.box(0, 0, -2.8, 11.4, 7.6, 3.6, 0x166534);
      b.box(0, 7.6, -2.8, 11.4, 0.9, 3.8, 0x22c55e);
      b.box(-4.2, 0, -0.4, 3.0, 6.2, 3.4, 0x15803d);
      b.box(4.2, 0, -0.4, 3.0, 6.2, 3.4, 0x15803d);
      // Cascading turquoise & white foam plunge waterfall
      b.box(0, 0.55, -0.8, 2.4, 7.6, 0.7, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      b.box(0, 0.55, -0.2, 3.4, 0.7, 1.6, 0xe0f2fe); // foaming splash mist
      // Woven Living Root Bridge arching across foreground gorge
      b.box(0, 1.6, 2.4, 7.6, 0.6, 1.4, 0x78350f);
      b.box(-3.6, 0.55, 2.4, 1.4, 2.4, 2.0, 0x15803d);
      b.box(3.6, 0.55, 2.4, 1.4, 2.4, 2.0, 0x15803d);
      b.box(0, 2.2, 1.8, 7.2, 0.35, 0.25, 0x92400e);
      b.box(0, 2.2, 3.0, 7.2, 0.35, 0.25, 0x92400e);
      break;
    }

    case 'tirupati': {
      b.box(0, 0, 0, 11.2, 1.0, 10.6, 0x15803d); // Seven Hills lush green base
      b.box(0, 1.0, 0, 8.8, 1.8, 8.2, 0xf8fafc); // white temple courtyard
      // White Dravidian entrance gopuram
      b.box(0, 2.8, 3.2, 4.4, 2.4, 1.8, 0xf8fafc);
      b.box(0, 5.2, 3.2, 3.2, 1.5, 1.4, 0xe2e8f0);
      // Radiant Gold-Plated Ananda Nilayam Vimana
      const gold = 0xfbbf24;
      b.box(0, 2.8, -0.6, 4.4, 2.2, 4.4, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 5.0, -0.6, 3.4, 1.8, 3.4, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(0, 6.8, -0.6, 2.2, 1.4, 2.2, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0, 8.2, -0.6, 0.6, 1.2, 0.6, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.0 });
      break;
    }

    case 'tawang': {
      b.box(0, 0, 0, 11.4, 1.6, 9.8, 0x3f6212); // misty green mountain spur
      b.box(0, 1.6, 0, 8.8, 1.4, 7.6, 0xe2e8f0); // fortified walls
      // Main Tibetan monastic halls
      b.box(0, 3.0, 0, 6.6, 2.8, 5.4, 0xf8fafc);
      b.box(0, 5.2, 0, 6.8, 0.9, 5.6, 0x991b1b); // crimson frieze band
      // Vibrant golden-yellow stepped assembly roof
      b.box(0, 6.1, 0, 7.4, 1.0, 6.0, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(0, 7.1, 0, 4.4, 1.2, 3.6, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(0, 8.3, 0, 1.2, 1.0, 1.2, 0xfef08a);
      break;
    }

    case 'sikkim': {
      b.box(0, 0, 0, 11.6, 0.9, 10.6, 0x166534);
      // Mighty snow-capped Kanchenjunga peak
      b.box(-2.0, 0.9, -2.5, 6.6, 3.8, 4.6, 0x475569);
      b.box(-2.0, 4.7, -2.5, 4.6, 3.0, 3.4, 0xe2e8f0);
      b.box(-2.0, 7.7, -2.5, 2.4, 2.2, 2.2, 0xf8fafc);
      // Golden-roofed Rumtek shrine in foreground
      b.box(2.2, 0.9, 1.6, 4.2, 2.4, 3.6, 0xf8fafc);
      b.box(2.2, 3.3, 1.6, 4.8, 0.85, 4.2, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      b.box(2.2, 4.15, 1.6, 2.6, 0.9, 2.2, 0xdc2626);
      // Five-color Himalayan prayer flags string
      const flagCols = [0x2563eb, 0xf8fafc, 0xef4444, 0x22c55e, 0xfacc15];
      flagCols.forEach((fc, idx) => {
        b.box(-3.6 + idx * 1.1, 2.8, 3.0, 0.7, 0.7, 0.2, fc);
      });
      b.box(-4.2, 0.9, 3.0, 0.35, 3.0, 0.35, 0x92400e);
      b.box(1.4, 0.9, 3.0, 0.35, 3.0, 0.35, 0x92400e);
      break;
    }

    case 'chitrakote': {
      b.box(0, 0, 1.8, 12.2, 0.55, 6.4, 0x0e7490); // misty Indravati canyon pool
      // Red-sandstone horseshoe cliffs
      b.box(0, 0.55, -2.6, 12.2, 4.0, 3.4, 0xb45309);
      b.box(-4.6, 0.55, -0.4, 3.0, 4.0, 3.6, 0x9a3412);
      b.box(4.6, 0.55, -0.4, 3.0, 4.0, 3.6, 0x9a3412);
      b.box(0, 4.55, -2.6, 12.2, 0.55, 3.4, 0x15803d); // forest top
      // Broad foaming horseshoe waterfall curtain
      b.box(0, 0.55, -0.7, 7.2, 4.1, 0.75, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      b.box(0, 0.55, 0.2, 8.0, 0.65, 1.8, 0xe0f2fe);
      break;
    }

    case 'morung': {
      b.box(0, 0, 0, 10.6, 0.9, 10.2, 0x166534);
      // Ceremonial crimson & black carved timber base
      b.box(0, 0.9, 0, 6.0, 2.8, 6.8, 0x1e293b);
      b.box(0, 1.3, 3.45, 4.4, 2.2, 0.25, 0xdc2626);
      // Dramatic steeply pitched Naga thatched roof
      for (let i = 0; i < 5; i++) {
        b.box(0, 3.7 + i * 0.95, 0, 7.4 - i * 1.35, 1.0, 7.6 - i * 0.3, i % 2 === 0 ? 0xa16207 : 0x854d0e);
      }
      // Iconic crossed ivory timber roof horns at front gable
      b.box(-1.2, 8.2, 3.0, 0.45, 2.0, 0.45, 0xfef3c7);
      b.box(1.2, 8.2, 3.0, 0.45, 2.0, 0.45, 0xfef3c7);
      break;
    }

    case 'baidyanath': {
      b.box(0, 0, 0, 10.8, 0.7, 10.8, 0x94a3b8);
      const ivory = 0xf5efe6;
      const crimson = 0xe11d48;
      // Central Nagara curved spire + companion spires
      const spires = [
        { x: 0, z: 0, h: 7.4, w: 3.4 },
        { x: -3.2, z: 2.6, h: 4.2, w: 2.0 },
        { x: 3.2, z: 2.6, h: 4.2, w: 2.0 },
        { x: -3.2, z: -2.6, h: 4.2, w: 2.0 },
        { x: 3.2, z: -2.6, h: 4.2, w: 2.0 },
      ];
      for (const s of spires) {
        b.box(s.x, 0.7, s.z, s.w, s.h * 0.45, s.w, ivory);
        b.box(s.x, 0.7 + s.h * 0.45, s.z, s.w * 0.72, s.h * 0.35, s.w * 0.72, crimson);
        b.box(s.x, 0.7 + s.h * 0.8, s.z, s.w * 0.35, s.h * 0.25, s.w * 0.35, 0xfbbf24, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.6,
        });
      }
      break;
    }

    case 'brahmasarovar': {
      b.box(0, 0, 0, 11.8, 0.7, 11.8, 0xd99b66); // sandstone ghats
      b.box(0, 0.45, 0, 9.6, 0.35, 9.6, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.3 }); // sacred waters
      b.box(0, 0.7, 3.0, 1.3, 0.35, 4.2, 0xe7c39c); // stone causeway
      // Central illuminated island shrine
      b.box(0, 0.7, 0, 4.4, 0.8, 4.4, 0xe7c39c);
      b.box(0, 1.5, 0, 3.0, 2.4, 3.0, 0xfef3c7);
      b.box(0, 3.9, 0, 2.2, 1.8, 2.2, 0xf97316);
      b.box(0, 5.7, 0, 1.0, 1.2, 1.0, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Floating evening diyas around the ghats
      b.corners(3.8, 0.8, 0.4, 0.35, 0.4, 0xfef08a, { emissive: 0xf97316, emissiveIntensity: 1.2 });
      break;
    }

    default: {
      if (
        !buildTopFiveVoxelModel(modelType, b) &&
        !buildNextFiveVoxelModel(modelType, b) &&
        !buildTenMoreVoxelModel(modelType, b) &&
        !buildTenMoreBatch2VoxelModel(modelType, b) &&
        !buildTenMoreBatch3VoxelModel(modelType, b) &&
        !buildEuropeTwelveVoxelModel(modelType, b) &&
        !buildAsiaMiddleEastVoxelModel(modelType, b) &&
        !buildAmericasNineVoxelModel(modelType, b) &&
        !buildAfricaOceaniaVoxelModel(modelType, b) &&
        !buildExpandEuropeVoxelModel(modelType, b) &&
        !buildExpandAsiaMeVoxelModel(modelType, b) &&
        !buildExpandAmericasVoxelModel(modelType, b) &&
        !buildExpandAfricaOceaniaVoxelModel(modelType, b) &&
        !buildCenturyPart1VoxelModel(modelType, b) &&
        !buildCenturyPart2VoxelModel(modelType, b) &&
        !buildGlobalFrontierPart1VoxelModel(modelType, b) &&
        !buildGlobalFrontierPart2VoxelModel(modelType, b) &&
        !buildBoutiquePart1VoxelModel(modelType, b) &&
        !buildBoutiquePart2VoxelModel(modelType, b) &&
        !buildWorldCompletePart1VoxelModel(modelType, b) &&
        !buildWorldCompletePart2VoxelModel(modelType, b) &&
        !buildWorldCompletePart3VoxelModel(modelType, b) &&
        !buildEarthCompletePart1VoxelModel(modelType, b) &&
        !buildEarthCompletePart2VoxelModel(modelType, b) &&
        !buildEarthCompletePart3VoxelModel(modelType, b) &&
        !buildEarthCompletePart4VoxelModel(modelType, b) &&
        !buildEarthCompletePart5VoxelModel(modelType, b) &&
        !buildFinalAtlasPart1VoxelModel(modelType, b) &&
        !buildFinalAtlasPart2VoxelModel(modelType, b) &&
        !buildFinalAtlasPart3VoxelModel(modelType, b) &&
        !buildDeepStep1UsaChinaVoxelModel(modelType, b) &&
        !buildDeepStep1EuJapanVoxelModel(modelType, b) &&
        !buildDeepStep2EuropeVoxelModel(modelType, b) &&
        !buildDeepStep2TrMxBrVoxelModel(modelType, b) &&
        !buildDeepStep2AuCaVoxelModel(modelType, b) &&
        !buildDeepStep3RuThVoxelModel(modelType, b) &&
        !buildDeepStep3IdVnKrVoxelModel(modelType, b) &&
        !buildDeepStep3EgGrZaVoxelModel(modelType, b) &&
        !buildDeepStep3ArPeVoxelModel(modelType, b) &&
        !buildDeepStep4NordicAlpsVoxelModel(modelType, b) &&
        !buildDeepStep4EuroHeartVoxelModel(modelType, b) &&
        !buildDeepStep4MenaAfricaVoxelModel(modelType, b) &&
        !buildDeepStep4NzSaVoxelModel(modelType, b) &&
        !buildDeepStep5MenaSouthAsiaVoxelModel(modelType, b) &&
        !buildDeepStep5SeAsiaVoxelModel(modelType, b) &&
        !buildDeepStep5EuropeVoxelModel(modelType, b) &&
        !buildDeepStep5AfricaVoxelModel(modelType, b) &&
        !buildDeepStep6EuropeVoxelModel(modelType, b) &&
        !buildDeepStep6AmericasVoxelModel(modelType, b) &&
        !buildDeepStep6SilkRoadAsiaVoxelModel(modelType, b) &&
        !buildDeepStep6SteppePersiaVoxelModel(modelType, b) &&
        !buildDeepStep7EastEuVoxelModel(modelType, b) &&
        !buildDeepStep7BalkansBalticsVoxelModel(modelType, b) &&
        !buildDeepStep7BalticCaucasusVoxelModel(modelType, b) &&
        !buildDeepStep7AsiaMaghrebVoxelModel(modelType, b) &&
        !buildDeepStep8CaribCentAmVoxelModel(modelType, b) &&
        !buildDeepStep8SaSouthAfVoxelModel(modelType, b) &&
        !buildDeepStep8EastWestAfVoxelModel(modelType, b) &&
        !buildDeepStep8WestAfAsiaVoxelModel(modelType, b) &&
        !buildDeepStep9AsiaGulfVoxelModel(modelType, b) &&
        !buildDeepStep9MedBalkansVoxelModel(modelType, b) &&
        !buildDeepStep9LevantStansVoxelModel(modelType, b) &&
        !buildDeepStep9AsiaSaharaVoxelModel(modelType, b) &&
        !buildDeepStep10CentAmVoxelModel(modelType, b) &&
        !buildDeepStep10SaCaribVoxelModel(modelType, b) &&
        !buildDeepStep10IslandsVoxelModel(modelType, b) &&
        !buildDeepStep10PolarAfricaVoxelModel(modelType, b) &&
        !buildDeepStep11AsiaGulfVoxelModel(modelType, b) &&
        !buildDeepStep11EuNordicVoxelModel(modelType, b) &&
        !buildDeepStep11AfricaArabiaVoxelModel(modelType, b) &&
        !buildDeepStep11MoldovaCaribVoxelModel(modelType, b) &&
        !buildDeepStep12EuroMicroVoxelModel(modelType, b) &&
        !buildDeepStep12SaharaWestAfVoxelModel(modelType, b) &&
        !buildDeepStep12AfAsiaVoxelModel(modelType, b) &&
        !buildDeepStep12IslandsVoxelModel(modelType, b) &&
        !buildDeepStep13SouthCaribVoxelModel(modelType, b) &&
        !buildDeepStep13AntillesVoxelModel(modelType, b) &&
        !buildDeepStep13AtlanticIslesVoxelModel(modelType, b) &&
        !buildDeepStep13AfPacificVoxelModel(modelType, b) &&
        !buildDeepStep14GulfGuineaVoxelModel(modelType, b) &&
        !buildDeepStep14WestCentralAfVoxelModel(modelType, b) &&
        !buildDeepStep14EastAfLevantVoxelModel(modelType, b) &&
        !buildDeepStep14AsiaPacificNordicVoxelModel(modelType, b) &&
        !buildDeepStep15WestAfVoxelModel(modelType, b) &&
        !buildDeepStep15AfTimorVoxelModel(modelType, b) &&
        !buildDeepStep15PacificVoxelModel(modelType, b) &&
        !buildDeepStep15NauruCrownVoxelModel(modelType, b) &&
        !buildDeepStep16CaribA1VoxelModel(modelType, b) &&
        !buildDeepStep16CaribA2VoxelModel(modelType, b) &&
        !buildDeepStep16PacificA1VoxelModel(modelType, b) &&
        !buildDeepStep16PacificAtlVoxelModel(modelType, b) &&
        !buildDeepStep16SubAntarcticVoxelModel(modelType, b)
      ) {
        // Crisp generic voxel monument obelisk fallback
        b.box(0, 0, 0, 6.5, 0.8, 6.5, 0x475569);
        b.box(0, 0.8, 0, 2.4, 8.0, 2.4, 0xe2e8f0);
        b.box(0, 8.8, 0, 1.6, 1.6, 1.6, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      break;
    }
  }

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
