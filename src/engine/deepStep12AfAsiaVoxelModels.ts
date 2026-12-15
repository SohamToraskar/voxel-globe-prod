import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 12 Batch 3 — Malawi (+8), Lesotho (+8), Brunei (+8), Afghanistan (+8) = 32 models
export function buildDeepStep12AfAsiaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇲🇼 MALAWI (+8)
    // ==========================================
    case 'mw12karongamuseum': {
      // Rift Valley red-ochre courtyard & Lake Malawi shoreline strip
      const redEarth = 0xb45309;
      const slate = 0x475569;
      const silver = 0xe2e8f0;
      const bone = 0xfef3c7;
      const glass = 0x38bdf8;
      b.box(0, 0, 0, 12.2, 0.45, 10.4, redEarth);
      b.box(0, 0.45, 0.2, 10.6, 0.22, 8.6, 0xd6d3d1);
      // Museum stone walls & recessed sunlit glass gallery facade
      b.box(-1.1, 0.67, -1.6, 7.2, 2.3, 4.2, 0xe7e5e4);
      b.box(-1.1, 0.95, 0.52, 5.8, 1.55, 0.16, glass, { emissive: 0x0284c7, emissiveIntensity: 0.4 });
      for (const cx of [-3.6, -2.0, -0.4, 1.2]) {
        b.box(cx, 0.67, 0.58, 0.34, 2.35, 0.34, slate);
      }
      // Signature sculptural undulating wave-ribbed steel roof canopy!
      const waveHeights = [3.1, 3.65, 4.2, 3.85, 3.3, 3.8, 4.45, 3.9, 3.25];
      for (let i = 0; i < waveHeights.length; i++) {
        const wx = -4.6 + i * 0.92;
        const wy = waveHeights[i];
        b.box(wx, wy, -1.5, 0.98, 0.38, 5.4, i % 2 === 0 ? silver : 0xcbd5e1);
        b.box(wx, wy + 0.38, -1.5, 0.22, 0.22, 5.5, 0x94a3b8);
      }
      // Iconic Malawisaurus fossil skeleton mounted in the sunlit courtyard!
      b.box(3.3, 0.67, 2.0, 4.2, 0.32, 2.4, 0x78716c); // Fossil plinth
      // Four columnar sauropod legs
      b.box(2.1, 0.99, 1.55, 0.32, 1.55, 0.32, bone);
      b.box(2.1, 0.99, 2.45, 0.32, 1.55, 0.32, bone);
      b.box(3.8, 0.99, 1.55, 0.32, 1.65, 0.32, bone);
      b.box(3.8, 0.99, 2.45, 0.32, 1.65, 0.32, bone);
      // Ribcage & dorsal spine
      b.box(2.95, 2.35, 2.0, 2.2, 0.72, 0.95, bone);
      for (const rx of [2.3, 2.75, 3.2, 3.6]) {
        b.box(rx, 2.25, 2.0, 0.18, 0.95, 1.15, 0xfde68a);
      }
      // Long sweeping Malawisaurus neck & skull reaching skyward
      b.box(4.2, 2.95, 2.0, 0.45, 0.95, 0.42, bone);
      b.box(4.55, 3.75, 2.0, 0.42, 0.95, 0.38, bone);
      b.box(4.95, 4.55, 2.0, 0.68, 0.42, 0.45, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.3 });
      // Sweeping sauropod tail
      b.box(1.5, 2.45, 2.0, 0.85, 0.36, 0.36, bone);
      b.box(0.75, 2.25, 2.0, 0.8, 0.26, 0.26, bone);
      // Rift Valley acacia trees framing the courtyard
      for (const tx of [-4.9, 5.1]) {
        b.box(tx, 0.45, -3.5, 0.3, 2.1, 0.3, 0x78350f);
        b.box(tx, 2.55, -3.5, 1.8, 0.5, 1.6, 0x15803d);
      }
      return true;
    }

    case 'mw12livingstonia': {
      // Steep green Khondowe escarpment plateau overlooking blue Lake Malawi slice
      const cliff = 0x57534e;
      const grass = 0x16a34a;
      const brick = 0xb91c1c;
      const darkBrick = 0x991b1b;
      const cream = 0xfef3c7;
      b.box(0, 0, 0, 12.2, 0.45, 10.6, 0x0284c7); // Lake Malawi abyss below
      b.box(0, 0.45, 3.8, 11.8, 0.14, 2.8, 0x38bdf8, { opacity: 0.82 });
      // Elevated Khondowe escarpment rock shelf
      b.box(0, 0.45, -1.4, 11.8, 1.8, 7.6, cliff);
      b.box(0, 2.25, -1.4, 11.6, 0.45, 7.4, grass);
      // 1903 Red-Brick Victorian Stone House with wraparound white timber verandah
      b.box(-2.4, 2.7, -1.4, 4.8, 2.6, 3.8, brick);
      b.box(-2.4, 2.7, 0.72, 5.1, 0.25, 1.1, cream); // Front timber verandah floor
      for (const vx of [-4.5, -3.1, -1.7, -0.3]) {
        b.box(vx, 2.95, 1.15, 0.2, 1.65, 0.2, 0xf8fafc);
      }
      // Steep pitched green highland veranda roof & brick chimneys
      b.box(-2.4, 5.3, -1.1, 5.6, 0.45, 4.9, 0x065f46);
      b.box(-2.4, 5.75, -1.3, 4.4, 0.55, 3.6, 0x047857);
      b.box(-2.4, 6.3, -1.3, 2.8, 0.45, 2.1, 0x065f46);
      b.box(-3.8, 5.8, -2.2, 0.55, 1.55, 0.55, darkBrick);
      // Warm lit mullioned windows
      for (const wx of [-3.6, -2.4, -1.2]) {
        b.box(wx, 3.55, 0.55, 0.58, 0.82, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Hilltop Livingstonia Brick Kirk with glowing stained-glass window & bell tower
      b.box(2.9, 2.7, -1.8, 3.6, 2.9, 4.4, darkBrick);
      b.box(2.9, 5.6, -1.8, 3.9, 0.5, 4.6, 0x334155);
      b.box(2.9, 6.1, -1.8, 2.5, 0.55, 4.3, 0x475569);
      b.box(2.9, 6.65, -1.8, 1.1, 0.45, 4.0, 0x334155);
      // Luminous stained-glass window depicting Livingstone
      b.box(2.9, 3.85, 0.46, 1.15, 1.4, 0.16, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.8 });
      // Square Scottish kirk bell tower
      b.box(4.2, 2.7, -0.3, 1.45, 5.4, 1.45, brick);
      b.box(4.2, 8.1, -0.3, 1.65, 0.35, 1.65, cream);
      b.box(4.2, 8.45, -0.3, 1.0, 0.85, 1.0, 0x334155);
      // Highland pines along the escarpment
      for (const px of [-5.2, 0.5, 5.3]) {
        b.box(px, 2.7, -3.9, 0.32, 1.6, 0.32, 0x78350f);
        b.box(px, 4.1, -3.9, 1.35, 1.1, 1.35, 0x14532d);
        b.box(px, 5.2, -3.9, 0.85, 0.9, 0.85, 0x166534);
      }
      return true;
    }

    case 'mw12nkhatabay': {
      // Crystal turquoise twin-bay Lake Malawi waters
      const deepLake = 0x0369a1;
      const shallowLake = 0x06b6d4;
      const boulder = 0x78716c;
      const timber = 0x92400e;
      const thatch = 0xd97706;
      b.box(0, 0, 0, 12.2, 0.42, 10.6, deepLake);
      b.box(0, 0.4, 1.6, 11.6, 0.14, 6.8, shallowLake, { opacity: 0.82 });
      // Steep emerald headland hillside & mossy granite shoreline boulders
      b.box(0, 0.42, -3.2, 11.8, 1.5, 3.8, 0x15803d);
      b.box(2.8, 1.92, -3.4, 5.8, 1.6, 3.2, 0x166534);
      b.box(3.6, 3.52, -3.6, 3.8, 1.2, 2.4, 0x15803d);
      b.box(-3.6, 0.42, -2.8, 4.0, 1.1, 3.2, 0x65a30d);
      // Granite cove boulders dipping into turquoise water
      b.box(4.6, 0.42, 0.4, 1.7, 1.0, 1.5, boulder);
      b.box(-4.8, 0.42, -0.6, 1.5, 0.85, 1.3, 0x57534e);
      b.box(3.4, 0.42, 1.6, 1.1, 0.6, 1.0, boulder);
      // Iconic wooden MV Ilala ferry pier extending out into Nkhata Bay
      b.box(-1.6, 0.95, 1.1, 1.45, 0.24, 6.2, timber);
      for (const pz of [-1.4, 0.0, 1.4, 2.8, 4.0]) {
        b.box(-2.2, 0.42, pz, 0.22, 0.65, 0.22, 0x451a03);
        b.box(-1.0, 0.42, pz, 0.22, 0.65, 0.22, 0x451a03);
      }
      b.box(-1.6, 1.19, 3.9, 0.22, 1.2, 0.22, 0xf8fafc);
      b.box(-1.6, 2.39, 3.9, 0.34, 0.34, 0.34, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Cliffside thatched stilt bungalows overlooking the cove
      for (const [cx, cy, cz] of [[2.8, 3.52, -2.5], [0.4, 1.92, -2.4], [4.5, 1.92, -1.8]]) {
        b.box(cx, cy, cz, 1.7, 1.15, 1.5, 0xfef3c7);
        b.box(cx, cy + 0.35, cz + 0.78, 0.55, 0.48, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(cx, cy + 1.15, cz, 2.15, 0.45, 1.95, thatch);
        b.box(cx, cy + 1.6, cz, 1.35, 0.42, 1.25, 0xb45309);
      }
      // Colorful hand-carved bwato dugout canoes gliding on turquoise bay
      b.box(1.4, 0.52, 2.4, 0.55, 0.28, 2.3, 0xdc2626);
      b.box(1.4, 0.65, 2.4, 0.35, 0.14, 1.7, 0xfef08a);
      b.box(-4.0, 0.52, 2.8, 0.52, 0.26, 2.1, 0x2563eb);
      b.box(-4.0, 0.65, 2.8, 0.32, 0.14, 1.5, 0xf8fafc);
      // Lush tropical mango & banana palms
      for (const [tx, ty, tz] of [[-4.4, 1.52, -3.2], [1.6, 3.52, -3.8], [5.1, 1.92, -3.4]]) {
        b.box(tx, ty, tz, 0.28, 1.5, 0.28, 0x78350f);
        b.box(tx, ty + 1.5, tz, 1.45, 0.55, 1.45, 0x22c55e);
      }
      return true;
    }

    case 'mw12nkhotakota': {
      // Lakeside Swahili-Malawian heritage courtyard in Nkhotakota
      const white = 0xf8fafc;
      const cream = 0xfef3c7;
      const emerald = 0x059669;
      const gold = 0xf59e0b;
      b.box(0, 0, 0, 12.2, 0.45, 10.6, 0xd6d3d1);
      b.box(0, 0.44, 3.9, 11.8, 0.14, 2.4, 0x0ea5e9, { opacity: 0.8 }); // Lake Malawi shore
      b.box(0, 0.45, -1.1, 11.2, 0.22, 7.6, 0xe7e5e4);
      // Historic Whitewashed 19th-century Mosque of Nkhotakota (oldest in Malawi)
      b.box(-2.2, 0.67, -1.5, 5.6, 2.6, 4.4, white);
      b.box(-2.2, 3.27, -1.5, 5.9, 0.32, 4.7, emerald);
      // Scalloped parapet merlons & arched gallery doorways
      for (let mx = -4.6; mx <= 0.2; mx += 1.2) {
        b.box(mx, 3.59, 0.72, 0.45, 0.42, 0.32, white);
      }
      for (const ax of [-3.7, -2.2, -0.7]) {
        b.box(ax, 0.95, 0.76, 0.85, 1.65, 0.16, 0x064e3b);
        b.box(ax, 2.75, 0.76, 0.55, 0.32, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      }
      // Graceful central white-and-emerald dome
      b.box(-2.2, 3.59, -1.6, 2.7, 0.65, 2.7, cream);
      b.box(-2.2, 4.24, -1.6, 2.2, 0.85, 2.2, emerald);
      b.box(-2.2, 5.09, -1.6, 1.3, 0.55, 1.3, 0x10b981);
      b.box(-2.2, 5.64, -1.6, 0.2, 0.8, 0.2, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Slender corner minaret
      b.box(-4.8, 0.67, -3.2, 1.25, 4.8, 1.25, white);
      b.box(-4.8, 5.47, -3.2, 1.5, 0.28, 1.5, emerald);
      b.box(-4.8, 5.75, -3.2, 0.95, 1.5, 0.95, cream);
      b.box(-4.8, 7.25, -3.2, 0.65, 0.65, 0.65, emerald);
      b.box(-4.8, 7.9, -3.2, 0.18, 0.7, 0.18, gold, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      // Monumental spreading Livingstone Treaty Wild Fig Tree (1861 accord site)!
      b.box(3.2, 0.67, 0.2, 2.2, 0.38, 2.2, 0x78716c); // Stone memorial ring
      b.box(3.2, 1.05, 0.2, 1.15, 2.5, 1.15, 0x78350f); // Gnarled fig trunk
      b.box(2.5, 2.95, 0.2, 0.75, 0.95, 0.65, 0x92400e);
      b.box(3.9, 2.95, 0.3, 0.75, 0.95, 0.65, 0x92400e);
      // Vast layered emerald fig canopy shading the treaty memorial
      b.box(3.2, 3.65, 0.2, 4.6, 1.15, 4.2, 0x15803d);
      b.box(3.2, 4.8, 0.2, 3.5, 0.95, 3.2, 0x16a34a);
      b.box(3.2, 5.75, 0.2, 2.1, 0.6, 1.9, 0x22c55e);
      // Carved stone Treaty Plaque pedestal beneath the fig tree
      b.box(1.5, 0.67, 1.8, 0.95, 1.1, 0.35, 0x57534e);
      b.box(1.5, 1.15, 2.0, 0.65, 0.55, 0.08, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      return true;
    }

    case 'mw12parliament': {
      // Landscaped Capital Hill civic plaza in Lilongwe
      const granite = 0xf1f5f9;
      const sandstone = 0xe7e5e4;
      const bronze = 0x92400e;
      const glass = 0x0284c7;
      const gold = 0xf59e0b;
      b.box(0, 0, 0, 12.6, 0.45, 10.8, 0x15803d); // Leafy Capital Hill gardens
      b.box(0, 0.45, 0.6, 11.2, 0.28, 9.0, 0xcbd5e1); // Ceremonial granite forecourt
      // Broad ceremonial entrance staircase
      b.box(0, 0.73, 3.5, 4.8, 0.32, 1.6, sandstone);
      b.box(0, 1.05, 2.9, 4.2, 0.32, 1.1, granite);
      // Symmetrical flanking parliamentary office wings
      b.box(-3.8, 0.73, -1.2, 3.4, 2.8, 4.2, granite);
      b.box(3.8, 0.73, -1.2, 3.4, 2.8, 4.2, granite);
      b.box(-3.8, 3.53, -1.2, 3.65, 0.36, 4.45, bronze);
      b.box(3.8, 3.53, -1.2, 3.65, 0.36, 4.45, bronze);
      for (const wx of [-4.7, -3.8, -2.9, 2.9, 3.8, 4.7]) {
        b.box(wx, 1.45, 0.96, 0.52, 1.55, 0.14, glass, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      }
      // Monumental central portico & bronze-glass atrium
      b.box(0, 0.73, -0.8, 4.8, 3.6, 5.4, sandstone);
      b.box(0, 1.35, 1.96, 3.6, 2.45, 0.16, glass, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      // Six grand portico columns & pediment
      for (const cx of [-2.1, -1.26, -0.42, 0.42, 1.26, 2.1]) {
        b.box(cx, 1.35, 2.35, 0.34, 2.95, 0.34, granite);
      }
      b.box(0, 4.3, 1.85, 5.2, 0.48, 1.35, granite);
      b.box(0, 4.78, 1.85, 3.6, 0.42, 1.15, bronze);
      // Iconic crowned central National Assembly rotunda dome!
      b.box(0, 4.33, -1.4, 4.2, 1.05, 4.2, granite);
      b.box(0, 5.38, -1.4, 3.6, 1.05, 3.6, 0xb45309);
      b.box(0, 6.43, -1.4, 2.5, 0.82, 2.5, gold);
      b.box(0, 7.25, -1.4, 1.25, 0.55, 1.25, 0xfde68a);
      b.box(0, 7.8, -1.4, 0.22, 1.25, 0.22, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.55 });
      // Ceremonial Malawi flagpoles & jacaranda blossoms in the forecourt
      for (const fx of [-4.6, 4.6]) {
        b.box(fx, 0.73, 3.8, 0.16, 2.8, 0.16, 0xf8fafc);
        b.box(fx + 0.45, 3.1, 3.8, 0.85, 0.48, 0.1, 0xdc2626);
        b.box(fx, 0.45, -4.2, 0.32, 1.9, 0.32, 0x78350f);
        b.box(fx, 2.35, -4.2, 1.65, 0.75, 1.65, 0x8b5cf6); // Lilongwe jacaranda blooms
      }
      return true;
    }

    case 'mw12mangochiclock': {
      // Palm-shaded Mangochi (Fort Johnston) boma plaza beside the Shire River outlet
      const white = 0xf8fafc;
      const brick = 0xc2410c;
      const crimson = 0xb91c1c;
      const gold = 0xfbbf24;
      b.box(0, 0, 0, 11.8, 0.45, 10.6, 0x64748b);
      b.box(0, 0.44, -4.0, 11.4, 0.14, 2.2, 0x0284c7, { opacity: 0.82 }); // Upper Shire River
      b.box(0, 0.45, 0.8, 9.6, 0.24, 7.2, 0xd6d3d1);
      // Stepped octagonal stone pedestal for the 1903 Queen Victoria Clock Tower
      b.box(0, 0.69, 0.5, 4.0, 0.55, 4.0, 0x94a3b8);
      b.box(0, 1.24, 0.5, 3.1, 0.55, 3.1, brick);
      // Crisp whitewashed Edwardian brick clock tower shaft with terracotta corner quoins
      b.box(0, 1.79, 0.5, 2.35, 5.2, 2.35, white);
      for (const [qx, qz] of [[-1.12, -0.62], [1.12, -0.62], [-1.12, 1.62], [1.12, 1.62]]) {
        b.box(qx, 1.79, qz, 0.28, 5.2, 0.28, brick);
      }
      // Molded terracotta cornice band
      b.box(0, 6.99, 0.5, 2.75, 0.38, 2.75, brick);
      // Four-faced glowing golden clock chamber!
      b.box(0, 7.37, 0.5, 2.2, 2.05, 2.2, white);
      b.box(0, 8.38, 1.65, 1.15, 1.15, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(0, 8.38, -0.65, 1.15, 1.15, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(1.15, 8.38, 0.5, 0.14, 1.15, 1.15, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(-1.15, 8.38, 0.5, 0.14, 1.15, 1.15, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Open arched belfry & crimson pyramidal cupola roof
      b.box(0, 9.42, 0.5, 2.55, 0.32, 2.55, brick);
      b.corners(0.78, 9.74, 0.34, 1.15, 0.34, white);
      b.box(0, 9.85, 0.5, 0.55, 0.65, 0.55, gold); // Brass bell inside belfry
      b.box(0, 10.89, 0.5, 2.35, 0.55, 2.35, crimson);
      b.box(0, 11.44, 0.5, 1.5, 0.55, 1.5, crimson);
      b.box(0, 11.99, 0.5, 0.75, 0.45, 0.75, 0x991b1b);
      b.box(0, 12.44, 0.5, 0.2, 0.9, 0.2, gold, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      // Historic SS Gwendolen Hotchkiss gun memorial pedestal & Lake Malawi Museum pavilion
      b.box(3.4, 0.69, 2.4, 1.5, 0.65, 1.3, 0x57534e);
      b.box(3.4, 1.34, 2.4, 0.36, 0.36, 1.65, 0x1e293b);
      b.box(-3.5, 0.69, -1.2, 2.6, 1.9, 3.0, 0xfef3c7); // Lake Malawi Museum colonial hall
      b.box(-3.5, 2.59, -1.2, 2.95, 0.45, 3.3, crimson);
      b.box(-3.5, 3.04, -1.2, 1.8, 0.42, 2.9, 0x991b1b);
      b.box(-3.5, 1.25, 0.34, 0.85, 0.95, 0.14, 0x451a03);
      // Flanking Lake Malawi palms
      for (const [px, pz] of [[-4.2, 3.2], [4.3, -1.6], [4.3, 3.2]]) {
        b.box(px, 0.69, pz, 0.32, 3.0, 0.32, 0x78350f);
        b.box(px, 3.69, pz, 1.85, 0.5, 1.85, 0x16a34a);
      }
      return true;
    }

    case 'mw12stmichaels': {
      // Shaded red-earth churchyard in Blantyre
      const brick = 0xc2410c;
      const roseBrick = 0xd97706;
      const darkBrick = 0x9a3412;
      const slate = 0x334155;
      const cream = 0xfef3c7;
      b.box(0, 0, 0, 12.4, 0.45, 11.0, 0x15803d);
      b.box(0, 0.45, 0.3, 10.2, 0.26, 9.2, 0xd6d3d1);
      // Cruciform hand-molded brick nave & transepts (built 1888–1891)
      b.box(0, 0.71, -0.9, 5.2, 3.6, 6.8, brick);
      b.box(0, 0.71, -1.6, 7.6, 2.9, 2.8, darkBrick); // Side transepts
      // Pitched dark-slate nave roof
      b.box(0, 4.31, -0.9, 5.5, 0.55, 7.0, slate);
      b.box(0, 4.86, -0.9, 3.8, 0.62, 6.8, 0x475569);
      b.box(0, 5.48, -0.9, 1.8, 0.55, 6.5, slate);
      // Semicircular apse dome at rear
      b.box(0, 0.71, -4.4, 3.2, 2.9, 1.5, roseBrick);
      b.box(0, 3.61, -4.4, 2.5, 0.85, 1.3, darkBrick);
      // Grand arched western portal & iconic terracotta circular rose window!
      b.box(0, 0.71, 2.62, 2.1, 2.1, 0.32, darkBrick);
      b.box(0, 0.71, 2.8, 1.25, 1.65, 0.16, 0x291509);
      b.box(0, 3.25, 2.6, 1.65, 1.65, 0.22, cream);
      b.box(0, 3.45, 2.75, 1.2, 1.2, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Signature ASYMMETRICAL Twin Byzantine-Scottish Onion-Domed Brick Bell Towers!
      // Left taller square-to-octagonal domed tower
      b.box(-2.95, 0.71, 2.1, 2.0, 5.8, 2.0, brick);
      b.box(-2.95, 6.51, 2.1, 2.25, 0.35, 2.25, cream);
      b.box(-2.95, 6.86, 2.1, 1.65, 1.65, 1.65, roseBrick);
      b.box(-2.95, 8.51, 2.1, 1.85, 0.85, 1.85, darkBrick); // Byzantine onion bulge
      b.box(-2.95, 9.36, 2.1, 1.2, 0.65, 1.2, brick);
      b.box(-2.95, 10.01, 2.1, 0.22, 0.9, 0.22, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Right slightly shorter companion domed tower
      b.box(2.95, 0.71, 2.1, 1.85, 4.9, 1.85, brick);
      b.box(2.95, 5.61, 2.1, 2.08, 0.32, 2.08, cream);
      b.box(2.95, 5.93, 2.1, 1.45, 1.35, 1.45, roseBrick);
      b.box(2.95, 7.28, 2.1, 1.6, 0.72, 1.6, darkBrick);
      b.box(2.95, 8.0, 2.1, 0.95, 0.52, 0.95, brick);
      b.box(2.95, 8.52, 2.1, 0.2, 0.75, 0.2, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Blantyre cypresses flanking the churchyard
      for (const cx of [-5.1, 5.1]) {
        b.box(cx, 0.45, 3.4, 0.34, 1.2, 0.34, 0x78350f);
        b.box(cx, 1.65, 3.4, 1.05, 2.4, 1.05, 0x14532d);
      }
      return true;
    }

    case 'mw12satemwatea': {
      // Rolling Shire Highland red-earth & emerald manicured tea terraces of Thyolo!
      const redSoil = 0x9a3412;
      const brightTea = 0x22c55e;
      const richTea = 0x16a34a;
      const deepTea = 0x15803d;
      b.box(0, 0, 0, 12.6, 0.45, 10.8, redSoil);
      // Sculpted ascending tea plantation hill contours
      b.box(0, 0.45, 0.2, 12.0, 0.75, 9.8, deepTea);
      b.box(-0.6, 1.2, -0.7, 10.6, 0.85, 7.6, richTea);
      b.box(-0.8, 2.05, -1.5, 8.8, 0.95, 5.6, brightTea);
      b.box(0.4, 3.0, -2.1, 6.2, 0.85, 3.9, richTea);
      // Crisp manicured rows of lush green tea hedges & red-earth plucking paths
      for (let rz = 1.4; rz <= 4.2; rz += 0.95) {
        b.box(0, 1.2, rz, 10.8, 0.38, 0.58, brightTea);
      }
      for (let rz = -0.2; rz <= 2.2; rz += 0.9) {
        b.box(-3.6, 2.05, rz, 4.4, 0.36, 0.55, 0x4ade80);
      }
      // Winding terracotta estate path climbing up to Huntingdon House
      b.box(3.5, 1.22, 2.4, 1.15, 0.14, 3.2, 0xc2410c);
      b.box(2.4, 2.07, 0.9, 1.15, 0.14, 2.4, 0xc2410c);
      // Historic 1923 Huntingdon Manor planter's house crowning the upper ridge!
      b.box(0.5, 3.85, -2.2, 4.6, 1.85, 3.0, 0xfef3c7); // Whitewashed manor walls
      b.box(0.5, 3.85, -0.5, 4.8, 0.22, 0.85, 0x92400e); // Timber wraparound verandah deck
      for (const vx of [-1.6, -0.55, 0.5, 1.55, 2.6]) {
        b.box(vx, 4.07, -0.15, 0.16, 1.3, 0.16, 0xf8fafc);
      }
      // Glowing warm manor windows
      for (const wx of [-0.7, 0.5, 1.7]) {
        b.box(wx, 4.5, -0.68, 0.55, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Iconic steep red corrugated estate roof & brick fireplace chimney
      b.box(0.5, 5.7, -1.9, 5.3, 0.42, 4.0, 0xb91c1c);
      b.box(0.5, 6.12, -2.1, 4.1, 0.48, 2.9, 0xdc2626);
      b.box(0.5, 6.6, -2.1, 2.6, 0.38, 1.6, 0x991b1b);
      b.box(-1.3, 6.15, -2.8, 0.52, 1.35, 0.52, 0x9a3412);
      // Tall shade-giving eucalyptus trees dotting the tea slopes
      for (const [ex, ey, ez] of [[-4.8, 2.05, -2.8], [4.5, 2.05, -2.6], [-4.5, 1.2, 3.1]]) {
        b.box(ex, ey, ez, 0.32, 3.0, 0.32, 0xd6d3d1); // Pale eucalyptus trunk
        b.box(ex, ey + 2.9, ez, 1.7, 1.1, 1.7, 0x0f766e);
      }
      return true;
    }

    // ==========================================
    // 🇱🇸 LESOTHO (+8)
    // ==========================================
    case 'ls12basothohat': {
      // Maseru Kingsway sandstone & flagstone plaza
      const sandstone = 0xd6b588;
      const straw = 0xd97706;
      const brightStraw = 0xeab308;
      const weaveBand = 0x78350f;
      b.box(0, 0, 0, 11.6, 0.45, 10.6, 0x64748b);
      b.box(0, 0.45, 0, 9.6, 0.25, 8.8, 0xe7e5e4);
      // Circular dressed-sandstone craft rotunda base
      b.box(0, 0.7, 0, 6.2, 2.1, 6.2, sandstone);
      b.box(0, 0.7, 0, 6.8, 2.1, 4.4, sandstone);
      b.box(0, 0.7, 0, 4.4, 2.1, 6.8, sandstone);
      // Inviting craft pavilion doorway & lit display windows
      b.box(0, 0.9, 3.44, 1.6, 1.65, 0.16, 0x451a03);
      b.box(-2.1, 1.35, 2.95, 0.95, 0.85, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(2.1, 1.35, 2.95, 0.95, 0.85, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // ICONIC GIANT CONICAL WOVEN BASOTHO HAT (MOKOROTLO) ROOF!
      b.box(0, 2.8, 0, 8.4, 0.65, 8.4, straw); // Wide flaring woven hat brim
      b.box(0, 3.45, 0, 7.2, 0.85, 7.2, brightStraw);
      b.box(0, 4.3, 0, 6.0, 0.55, 6.0, weaveBand); // Dark geometric Basotho weave stripe
      b.box(0, 4.85, 0, 5.0, 0.95, 5.0, straw);
      b.box(0, 5.8, 0, 3.9, 0.95, 3.9, brightStraw);
      b.box(0, 6.75, 0, 2.9, 0.6, 2.9, weaveBand); // Upper braided ring
      b.box(0, 7.35, 0, 2.1, 0.95, 2.1, straw);
      b.box(0, 8.3, 0, 1.3, 0.85, 1.3, brightStraw);
      // Signature FIVE-RINGED BRAIDED MOKOROTLO TOPKNOT SPIRE!
      b.box(0, 9.15, 0, 0.62, 1.65, 0.62, weaveBand);
      b.box(0, 9.65, 0, 1.35, 0.32, 1.35, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 10.25, 0, 1.15, 0.3, 1.15, 0xfde047, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 10.8, 0, 0.72, 0.45, 0.72, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Colorful Basotho blanket craft stalls & Lesotho flagpole outside
      b.box(-4.3, 0.7, 2.8, 1.2, 1.1, 0.7, 0x2563eb);
      b.box(-4.3, 1.25, 2.8, 1.25, 0.3, 0.75, 0xf8fafc);
      b.box(4.4, 0.7, 2.8, 0.16, 3.2, 0.16, 0xf8fafc);
      b.box(4.85, 3.4, 2.8, 0.85, 0.52, 0.1, 0x1d4ed8);
      return true;
    }

    case 'ls12morijachurch': {
      // Historic sandstone valley grounds of Morija ("Wellspring of Learning")
      const brick = 0xb91c1c;
      const sandstone = 0xd6b588;
      const slate = 0x334155;
      const cream = 0xfef3c7;
      b.box(0, 0, 0, 12.4, 0.45, 10.8, 0x4d7c0f);
      b.box(0, 0.45, 0.3, 10.6, 0.24, 9.0, 0xd6d3d1);
      // 1858 Red-Brick & Sandstone Lesotho Evangelical Church nave
      b.box(-1.2, 0.69, -1.0, 5.2, 3.2, 6.4, brick);
      b.box(-1.2, 0.69, -1.0, 5.45, 0.65, 6.65, sandstone); // Dressed sandstone foundation
      // Steep pitched slate roof
      b.box(-1.2, 3.89, -1.0, 5.6, 0.5, 6.7, slate);
      b.box(-1.2, 4.39, -1.0, 3.9, 0.58, 6.5, 0x475569);
      b.box(-1.2, 4.97, -1.0, 2.0, 0.52, 6.2, slate);
      // Tall Gothic-arched side windows
      for (const wz of [-2.8, -1.3, 0.2]) {
        b.box(-3.86, 1.7, wz, 0.14, 1.4, 0.65, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
        b.box(1.46, 1.7, wz, 0.14, 1.4, 0.65, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      }
      // Iconic centered 24 m Brick-and-Sandstone Bell Steeple
      b.box(-1.2, 0.69, 2.4, 2.35, 5.4, 2.1, brick);
      b.box(-1.2, 0.85, 3.5, 1.1, 1.75, 0.16, 0x451a03); // Arched main doorway
      b.box(-1.2, 6.09, 2.4, 2.6, 0.35, 2.35, sandstone);
      b.box(-1.2, 6.44, 2.4, 1.85, 1.9, 1.85, cream); // Louvered belfry stage
      b.box(-1.2, 8.34, 2.4, 2.05, 0.3, 2.05, slate);
      b.box(-1.2, 8.64, 2.4, 1.5, 1.4, 1.5, slate);
      b.box(-1.2, 10.04, 2.4, 0.9, 1.35, 0.9, 0x475569);
      b.box(-1.2, 11.39, 2.4, 0.22, 0.95, 0.22, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Historic Morija Museum & Sesotho Printing Press sandstone hall beside the church
      b.box(3.5, 0.69, -1.6, 3.0, 2.1, 4.2, sandstone);
      b.box(3.5, 2.79, -1.6, 3.35, 0.42, 4.5, 0x991b1b);
      b.box(3.5, 3.21, -1.6, 2.1, 0.42, 4.2, 0xb91c1c);
      b.box(3.5, 1.25, 0.55, 0.85, 1.1, 0.14, 0x451a03);
      // Tall highland cypress trees framing Morija Valley
      for (const [cx, cz] of [[-4.9, 2.8], [-4.9, -2.5], [4.9, 2.6]]) {
        b.box(cx, 0.69, cz, 0.32, 1.1, 0.32, 0x78350f);
        b.box(cx, 1.79, cz, 1.1, 3.1, 1.1, 0x14532d);
        b.box(cx, 4.89, cz, 0.62, 0.95, 0.62, 0x166534);
      }
      return true;
    }

    case 'ls12belltower': {
      // Hlotse northern lowland stone plaza in Leribe District
      const honey = 0xd9a05b;
      const amber = 0xc2843f;
      const lightStone = 0xe9c48c;
      const darkWood = 0x451a03;
      b.box(0, 0, 0, 11.6, 0.45, 10.6, 0x65a30d);
      b.box(0, 0.45, 0, 9.2, 0.26, 8.4, 0xa8a29e);
      // Low dressed-sandstone perimeter fort wall
      b.box(-3.6, 0.71, -1.6, 2.2, 1.25, 0.65, amber);
      b.box(3.6, 0.71, -1.6, 2.2, 1.25, 0.65, amber);
      // Battered stone plinth of 1879 Major Bell's Tower
      b.box(0, 0.71, 0, 4.8, 1.35, 4.8, amber);
      b.box(0, 2.06, 0, 4.2, 0.35, 4.2, lightStone);
      // Sturdy dressed Molteno sandstone square fort keep
      b.box(0, 2.41, 0, 3.65, 5.4, 3.65, honey);
      // Alternating stone corner quoins for authentic masonry texture
      for (const qy of [2.7, 3.9, 5.1, 6.3]) {
        b.corners(1.75, qy, 0.38, 0.65, 0.38, lightStone);
      }
      // Arched heavy timber entrance & recessed rifle watch embrasures
      b.box(0, 0.85, 2.44, 1.2, 1.65, 0.16, darkWood);
      for (const ey of [3.8, 5.7]) {
        b.box(0, ey, 1.86, 0.36, 1.05, 0.14, 0x1c1917);
        b.box(0, ey, -1.86, 0.36, 1.05, 0.14, 0x1c1917);
        b.box(1.86, ey, 0, 0.14, 1.05, 0.36, 0x1c1917);
        b.box(-1.86, ey, 0, 0.14, 1.05, 0.36, 0x1c1917);
      }
      // Corbeled overhanging stone parapet & crenellated battlements!
      b.box(0, 7.81, 0, 4.25, 0.55, 4.25, lightStone);
      b.box(0, 8.36, 0, 4.35, 0.85, 4.35, honey);
      // Crenellation merlons around all four edges
      for (const mx of [-1.75, 0, 1.75]) {
        b.box(mx, 9.21, 1.85, 0.72, 0.75, 0.58, lightStone);
        b.box(mx, 9.21, -1.85, 0.72, 0.75, 0.58, lightStone);
      }
      for (const mz of [-0.65, 0.65]) {
        b.box(1.85, 9.21, mz, 0.58, 0.75, 0.68, lightStone);
        b.box(-1.85, 9.21, mz, 0.58, 0.75, 0.68, lightStone);
      }
      // Watchtower roof lantern & heritage flagpole
      b.box(0, 9.21, 0, 1.45, 0.85, 1.45, amber);
      b.box(0, 10.06, 0, 0.2, 1.85, 0.2, 0xf8fafc);
      b.box(0.55, 11.4, 0, 0.95, 0.52, 0.1, 0x1d4ed8);
      // Highland aloe plants & sandstone benches
      for (const ax of [-3.4, 3.4]) {
        b.box(ax, 0.71, 2.8, 0.75, 0.75, 0.75, 0x15803d);
        b.box(ax, 1.46, 2.8, 0.24, 0.55, 0.24, 0xea580c);
      }
      return true;
    }

    case 'ls12liphofung': {
      // Moteng Valley floor & bubbling Hololo highland stream
      const sandstone = 0xd99b52;
      const darkCliff = 0x9a5b2c;
      const lightCliff = 0xe8b878;
      const caveDark = 0x291509;
      b.box(0, 0, 0, 12.4, 0.45, 10.6, 0x65a30d);
      b.box(0, 0.43, 3.6, 11.8, 0.14, 2.2, 0x0ea5e9, { opacity: 0.82 }); // Moteng stream
      // Massive sweeping Clarens sandstone cliff overhang carving Liphofung Cave!
      b.box(-1.2, 0.45, -3.5, 9.8, 6.2, 2.4, darkCliff); // Rear cliff mass
      b.box(-4.8, 0.45, -1.6, 2.4, 5.8, 3.6, sandstone); // Left cliff buttress
      b.box(2.4, 0.45, -1.9, 2.2, 5.2, 3.2, sandstone); // Right cliff buttress
      // Deep shadowed cave recess & ochre San Bushman eland rock-art wall!
      b.box(-1.2, 0.45, -2.15, 4.9, 3.4, 0.35, caveDark);
      b.box(-1.2, 1.35, -1.95, 3.6, 1.65, 0.16, 0xb45309); // Ochre rock art panel
      b.box(-2.0, 1.9, -1.85, 0.85, 0.55, 0.1, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.5 }); // Painted eland
      b.box(-0.4, 1.75, -1.85, 0.72, 0.48, 0.1, 0xfef3c7, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      // Dramatic jutting sandstone roof overhang arching above the shelter
      b.box(-1.2, 4.35, -1.4, 9.4, 1.4, 4.4, sandstone);
      b.box(-1.0, 5.75, -1.8, 8.2, 1.3, 3.8, lightCliff);
      b.box(-1.2, 7.05, -2.4, 6.2, 0.85, 2.8, 0x4d7c0f); // Grassy plateau rim atop cliff
      // Low stacked dry-stone refuge wall built for King Moshoeshoe I inside the cave
      b.box(-1.2, 0.45, -0.5, 4.6, 0.95, 0.55, 0x78716c);
      // Circular stone Basotho cultural rondavel & thatched roof beside the stream
      b.box(3.8, 0.45, 0.8, 2.8, 1.75, 2.8, 0xa8a29e);
      b.box(3.8, 0.75, 2.25, 0.75, 1.15, 0.14, 0x451a03);
      b.box(3.8, 2.2, 0.8, 3.4, 0.55, 3.4, 0xb45309);
      b.box(3.8, 2.75, 0.8, 2.3, 0.55, 2.3, 0xd97706);
      b.box(3.8, 3.3, 0.8, 1.1, 0.48, 1.1, 0xb45309);
      // Wooden footbridge across the Moteng stream
      b.box(-1.2, 0.65, 3.6, 1.5, 0.18, 2.6, 0x92400e);
      return true;
    }

    case 'ls12bokongcliff': {
      // Deep highland gorge floor & sapphire plunge pool below 3,090 m Mafika Lisiu Pass
      const basalt = 0x334155;
      const darkBasalt = 0x1e293b;
      const moss = 0x4d7c0f;
      const ice = 0x7dd3fc;
      const glacier = 0xe0f2fe;
      b.box(0, 0, 0, 12.4, 0.45, 10.6, darkBasalt);
      b.box(1.8, 0.43, 1.4, 7.4, 0.16, 6.2, 0x0284c7, { opacity: 0.85 }); // Gorge stream & plunge pool
      // Sheer towering basalt cliff escarpment on left & back
      b.box(-3.6, 0.45, -0.6, 4.8, 5.4, 8.8, basalt);
      b.box(1.4, 0.45, -3.5, 7.2, 6.0, 3.0, darkBasalt);
      b.box(-3.6, 5.85, -0.6, 4.9, 0.45, 8.9, moss);
      b.box(1.4, 6.45, -3.5, 7.3, 0.45, 3.1, 0x65a30d);
      // ICONIC CANTILEVERED BOKONG CLIFF OVERLOOK LODGE jutting dramatically over the abyss!
      b.box(-2.9, 6.3, 0.4, 3.6, 1.8, 3.8, 0x78716c); // Basalt stone lodge core
      // Cantilevered steel-and-timber viewing deck projecting boldly into thin air
      b.box(-0.4, 5.95, 0.4, 3.2, 0.35, 3.0, 0x92400e);
      b.box(-0.9, 4.65, -0.8, 0.38, 1.45, 0.38, 0x475569); // Diagonal support struts
      b.box(-0.9, 4.65, 1.6, 0.38, 1.45, 0.38, 0x475569);
      b.box(0.0, 6.3, 0.4, 2.2, 1.35, 2.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45, opacity: 0.8 }); // Glass panorama bay
      // Sweeping cantilevered highland timber roof
      b.box(-1.5, 8.1, 0.4, 6.2, 0.42, 4.3, 0x475569);
      b.box(-1.7, 8.52, 0.4, 4.4, 0.38, 3.2, 0x64748b);
      // 60 m LEPAQOA FROZEN WATERFALL cascading & crystallizing into a blue ice column!
      b.box(3.1, 6.45, -2.0, 1.65, 0.45, 1.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 });
      b.box(3.1, 0.65, -1.7, 1.5, 5.9, 0.95, ice, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.92 });
      b.box(3.1, 0.65, -1.1, 2.2, 1.8, 1.25, glacier, { opacity: 0.9 }); // Sculpted frozen ice cone at base
      b.box(2.2, 2.8, -1.75, 0.45, 2.8, 0.45, glacier); // Flanking icicle curtains
      b.box(4.0, 3.2, -1.75, 0.45, 2.5, 0.45, glacier);
      // Misty spray & soaring bearded vulture silhouette in mid-air
      b.box(3.1, 0.6, 0.2, 3.0, 0.3, 1.8, 0xf8fafc, { opacity: 0.78 });
      b.box(1.5, 7.9, 2.2, 1.6, 0.16, 0.45, 0x1c1917); // Lammergeier glider
      return true;
    }

    case 'ls12thabana': {
      // Towering 3,482 m Drakensberg basalt roof of Southern Africa — Thabana Ntlenyana!
      const darkBasalt = 0x334155;
      const slate = 0x475569;
      const alpineGrass = 0x65a30d;
      const snow = 0xf8fafc;
      b.box(0, 0, 0, 12.6, 0.45, 10.8, 0x4d7c0f);
      // Crystal alpine tarn glacial pool on the Mokhotlong shoulder
      b.box(-3.6, 0.43, 3.2, 3.4, 0.16, 2.4, 0x0ea5e9, { opacity: 0.85 });
      // Stepped Jurassic flood-basalt mountain massif rising majestically
      b.box(0.4, 0.45, -0.4, 10.4, 1.4, 8.6, darkBasalt);
      b.box(0.3, 1.85, -0.8, 8.6, 1.65, 6.9, slate);
      b.box(0.2, 3.5, -1.1, 6.8, 1.85, 5.4, darkBasalt);
      b.box(0.1, 5.35, -1.2, 5.0, 1.75, 4.1, slate);
      b.box(0.0, 7.1, -1.3, 3.4, 1.45, 2.9, 0x64748b);
      // Snow-dusted alpine ridges & white summit crown!
      b.box(0.0, 8.55, -1.3, 2.7, 0.65, 2.3, snow);
      b.box(-2.4, 5.35, -0.5, 1.5, 0.42, 1.8, snow);
      b.box(2.5, 5.35, -1.6, 1.5, 0.42, 1.8, snow);
      b.box(0.2, 3.5, 1.6, 3.6, 0.36, 0.9, alpineGrass);
      // Iconic 3,482 m stone summit cairn & fluttering Lesotho flag
      b.box(0.0, 9.2, -1.3, 1.15, 0.95, 1.15, 0x78716c);
      b.box(0.0, 10.15, -1.3, 0.68, 0.55, 0.68, 0xa8a29e);
      b.box(0.0, 10.7, -1.3, 0.16, 1.45, 0.16, 0xf8fafc);
      b.box(0.48, 11.75, -1.3, 0.82, 0.46, 0.1, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.4 });
      // Flanking Maluti Drakensberg secondary crag & highland Basotho pony silhouette
      b.box(-4.2, 0.45, -2.8, 3.2, 4.2, 3.2, darkBasalt);
      b.box(-4.2, 4.65, -2.8, 2.2, 0.55, 2.2, snow);
      b.box(3.8, 0.45, 3.3, 0.95, 0.55, 0.42, 0x78350f); // Highland pony body
      b.box(4.2, 0.95, 3.3, 0.34, 0.45, 0.32, 0x451a03); // Pony neck & head
      b.box(3.8, 1.0, 3.3, 0.38, 0.52, 0.38, 0xdc2626); // Blanket-clad shepherd rider
      return true;
    }

    case 'ls12malealea': {
      // Terraced Mafeteng valley amphitheater framed by Gates of Paradise Pass!
      const redRock = 0xc2410c;
      const sandstone = 0xd97706;
      const ochre = 0xeab308;
      const road = 0x78716c;
      b.box(0, 0, 0, 12.6, 0.45, 10.8, 0x65a30d);
      // Terraced valley slopes descending forward from the pass
      b.box(0, 0.45, -1.8, 12.0, 0.95, 6.8, 0x4d7c0f);
      // Twin dramatic rust-gold sandstone cliff bluffs forming the GATES OF PARADISE PORTAL!
      b.box(-4.0, 1.4, -2.2, 4.0, 4.8, 4.4, redRock);
      b.box(-4.2, 6.2, -2.4, 3.2, 1.25, 3.4, sandstone);
      b.box(4.0, 1.4, -2.2, 4.0, 5.2, 4.4, redRock);
      b.box(4.2, 6.6, -2.4, 3.0, 1.3, 3.2, sandstone);
      // Winding mountain pass road slicing cleanly between the twin bluffs
      b.box(0, 1.4, -2.4, 3.6, 0.3, 5.2, road);
      b.box(-0.4, 0.85, 1.2, 2.4, 0.25, 3.2, road);
      b.box(0.8, 0.48, 3.6, 2.2, 0.2, 2.6, road);
      // Iconic wooden "Gates of Paradise" pass signpost arch spanning the trail
      b.box(-1.55, 1.7, -0.4, 0.24, 2.4, 0.24, 0x78350f);
      b.box(1.55, 1.7, -0.4, 0.24, 2.4, 0.24, 0x78350f);
      b.box(0, 3.85, -0.4, 3.6, 0.45, 0.28, 0xfef3c7);
      // Cluster of circular stone-and-thatch Basotho rondavels in sunlit Malealea Valley
      for (const [rx, rz] of [[-3.4, 2.5], [3.6, 2.2], [4.1, 4.1]]) {
        b.box(rx, 0.45, rz, 1.75, 1.15, 1.75, 0xd6d3d1);
        b.box(rx, 1.6, rz, 2.2, 0.45, 2.2, ochre);
        b.box(rx, 2.05, rz, 1.3, 0.45, 1.3, sandstone);
        b.box(rx, 0.65, rz + 0.9, 0.45, 0.72, 0.1, 0x451a03);
      }
      // Makhaleng canyon stream winding along bottom edge
      b.box(-2.8, 0.44, 4.3, 5.6, 0.14, 1.2, 0x0ea5e9, { opacity: 0.82 });
      return true;
    }

    case 'ls12moyenitracks': {
      // Quthing highland sandstone hill & sloping Early Jurassic dinosaur trackway slab!
      const slab = 0xe6be8a;
      const darkSlab = 0xc69355;
      const footprint = 0x451a03;
      const stone = 0x78716c;
      const timber = 0x78350f;
      b.box(0, 0, 0, 12.2, 0.45, 10.6, 0x65a30d);
      // Stepped sloping 180-million-year-old rippled sandstone fossil slab
      b.box(-0.6, 0.45, 0.6, 8.8, 0.75, 7.2, darkSlab);
      b.box(-0.8, 1.2, -0.5, 8.2, 0.7, 5.0, slab);
      b.box(-1.0, 1.9, -1.6, 7.6, 0.65, 3.2, darkSlab);
      // Crisp GIANT THREE-TOED JURASSIC THEROPOD FOOTPRINTS marching diagonally across the slab!
      const tracks: [number, number, number][] = [
        [-3.2, 1.22, 2.7],
        [-1.8, 1.22, 1.9],
        [-0.3, 1.92, 0.6],
        [1.1, 1.92, -0.4],
        [2.2, 2.57, -1.6],
      ];
      for (const [fx, fy, fz] of tracks) {
        b.box(fx, fy, fz, 0.45, 0.1, 0.55, footprint); // Heel pad
        b.box(fx - 0.25, fy, fz - 0.38, 0.16, 0.1, 0.45, footprint); // Left toe
        b.box(fx, fy, fz - 0.48, 0.16, 0.1, 0.52, footprint); // Center toe
        b.box(fx + 0.25, fy, fz - 0.38, 0.16, 0.1, 0.45, footprint); // Right toe
      }
      // Sculpted stone-and-timber paleontological viewing pavilion sheltering the upper slab
      for (const [px, pz] of [[-4.3, -2.9], [2.5, -2.9], [-4.3, 1.4], [2.5, 1.4]]) {
        b.box(px, 1.2, pz, 0.45, 3.8, 0.45, stone);
      }
      // Curved pitched shelter canopy over the trackway
      b.box(-0.9, 5.0, -0.8, 7.8, 0.36, 5.4, 0x334155);
      b.box(-0.9, 5.36, -0.9, 6.2, 0.4, 4.0, 0x475569);
      b.box(-0.9, 5.76, -0.9, 3.8, 0.35, 2.4, 0x64748b);
      // Wooden visitor boardwalk & interpretive heritage sign beside the tracks
      b.box(4.2, 0.45, 0.4, 1.8, 0.55, 7.2, timber);
      b.box(3.4, 1.0, 0.4, 0.14, 0.9, 7.0, 0xd6d3d1); // Viewing handrail
      b.box(4.5, 1.0, 2.8, 1.1, 1.25, 0.25, 0x0f766e); // Dinosaur info plaque
      return true;
    }

    // ==========================================
    // 🇧🇳 BRUNEI (+8)
    // ==========================================
    case 'bn12temburongbridge': {
      // Sparkling turquoise Brunei Bay marine channel & lush mangrove islets
      const deepSea = 0x0369a1;
      const turquoise = 0x06b6d4;
      const white = 0xf8fafc;
      const gold = 0xf59e0b;
      b.box(0, 0, 0, 12.8, 0.42, 10.2, deepSea);
      b.box(0, 0.4, 0, 12.4, 0.12, 9.4, turquoise, { opacity: 0.78 });
      // Mangrove island headlands anchoring both ends of the 30 km span
      b.box(-5.3, 0.42, -1.8, 2.4, 1.2, 4.8, 0x15803d);
      b.box(5.3, 0.42, 1.8, 2.4, 1.2, 4.8, 0x166534);
      b.box(-5.4, 1.62, -2.2, 1.7, 1.0, 2.8, 0x14532d); // Lush Brunei-Muara coastal hill
      b.box(5.4, 1.62, 2.2, 1.7, 1.15, 2.8, 0x15803d); // Temburong rainforest hill
      // Approach marine viaduct piers supporting the 30 km sea bridge
      for (const px of [-5.2, 0.0, 5.2]) {
        b.box(px, 0.42, 0, 0.72, 2.65, 1.9, 0x94a3b8);
      }
      // Twin gleaming white ISLAMIC POINTED-ARCH CABLE-STAYED TOWERS!
      for (const tx of [-3.1, 3.1]) {
        b.box(tx, 0.42, 0, 1.4, 0.7, 3.6, 0x94a3b8); // Marine pier cap
        // Twin graceful white tower legs tapering inward into a pointed Islamic arch
        b.box(tx, 1.12, -1.25, 0.55, 5.2, 0.55, white);
        b.box(tx, 1.12, 1.25, 0.55, 5.2, 0.55, white);
        b.box(tx, 6.32, -0.85, 0.52, 2.2, 0.52, white);
        b.box(tx, 6.32, 0.85, 0.52, 2.2, 0.52, white);
        b.box(tx, 8.52, 0, 0.65, 1.45, 1.5, white); // Pointed arch crown
        b.box(tx, 3.15, 0, 0.45, 0.36, 2.4, 0xe2e8f0); // Deck crossbeam
        // Glowing emerald-and-gold Brunei finial spire
        b.box(tx, 9.97, 0, 0.42, 0.85, 0.42, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      }
      // Sleek elevated dual-carriageway sea viaduct deck
      b.box(0, 3.05, 0, 12.6, 0.45, 2.0, 0x334155);
      b.box(0, 3.5, 0, 12.4, 0.08, 0.16, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.75 }); // Highway median lights
      // Radiating fan of silver cable-stays from both towers
      for (const tx of [-3.1, 3.1]) {
        for (const offset of [-2.2, -1.4, -0.7, 0.7, 1.4, 2.2]) {
          const sx = tx + offset;
          const h = 4.9 - Math.abs(offset) * 1.45;
          b.box(sx, 3.5, -0.9, 0.1, h, 0.1, 0xe2e8f0);
          b.box(sx, 3.5, 0.9, 0.1, h, 0.1, 0xe2e8f0);
        }
      }
      // Small white speedboat skimming across Brunei Bay below
      b.box(0, 0.52, 3.0, 1.35, 0.28, 0.45, white);
      return true;
    }

    case 'bn12royalregalia': {
      // Ceremonial marble plaza in Bandar Seri Begawan
      const marble = 0xf8fafc;
      const ivory = 0xfef3c7;
      const gold = 0xeab308;
      const mosaic = 0xd97706;
      const royalRed = 0xb91c1c;
      b.box(0, 0, 0, 12.4, 0.45, 10.8, 0x94a3b8);
      b.box(0, 0.45, 0.2, 11.0, 0.25, 9.2, marble);
      // Flanking curved white colonnaded exhibition wings
      b.box(-3.8, 0.7, -1.3, 3.6, 2.45, 4.4, marble);
      b.box(3.8, 0.7, -1.3, 3.6, 2.45, 4.4, marble);
      b.box(-3.8, 3.15, -1.3, 3.85, 0.35, 4.65, gold);
      b.box(3.8, 3.15, -1.3, 3.85, 0.35, 4.65, gold);
      // Central circular Royal Regalia rotunda with grand colonnade
      b.box(0, 0.7, -0.8, 5.8, 2.9, 5.6, ivory);
      for (const cx of [-2.4, -1.2, 1.2, 2.4]) {
        b.box(cx, 0.7, 2.2, 0.36, 2.9, 0.36, marble);
      }
      b.box(0, 0.95, 2.05, 1.85, 2.15, 0.18, royalRed); // Ceremonial entrance carpet & portal
      // ICONIC SEMICIRCULAR MOSAIC-TILED ROYAL DOME!
      b.box(0, 3.6, -1.0, 5.6, 0.75, 5.4, gold);
      b.box(0, 4.35, -1.0, 4.8, 1.15, 4.6, mosaic);
      b.box(0, 5.5, -1.0, 3.6, 1.05, 3.5, gold);
      b.box(0, 6.55, -1.0, 2.2, 0.75, 2.2, 0xfde047);
      b.box(0, 7.3, -1.0, 0.26, 1.25, 0.26, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Gilded Royal Coronation Chariot & ceremonial umbrellas showcased on the forecourt!
      b.box(0, 0.7, 3.5, 2.2, 0.45, 1.35, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      b.box(0, 1.15, 3.5, 1.4, 0.95, 0.95, royalRed);
      b.box(0, 2.1, 3.5, 1.65, 0.32, 1.15, 0xfde047);
      // Flanking golden royal ceremonial umbrellas (payung ubor-ubor)
      for (const ux of [-2.4, 2.4]) {
        b.box(ux, 0.7, 3.6, 0.16, 2.0, 0.16, gold);
        b.box(ux, 2.7, 3.6, 0.95, 0.32, 0.95, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.4 });
      }
      return true;
    }

    case 'bn12crystalarch': {
      // Palm-fringed Jerudong coastal leisure esplanade & tiered reflecting pools
      const gold = 0xeab308;
      const brightGold = 0xfacc15;
      const crystal = 0x67e8f9;
      const pureCrystal = 0xe0f2fe;
      b.box(0, 0, 0, 12.2, 0.45, 10.6, 0x15803d);
      b.box(0, 0.45, 0, 10.4, 0.26, 8.8, 0xe2e8f0);
      // Twin shimmering turquoise reflecting pools flanking the central approach
      b.box(-3.2, 0.68, 1.8, 3.0, 0.12, 3.8, 0x06b6d4, { opacity: 0.85 });
      b.box(3.2, 0.68, 1.8, 3.0, 0.12, 3.8, 0x06b6d4, { opacity: 0.85 });
      // Tiered octagonal white-and-gold monument podium & flanking Jerudong garden pavilions
      b.box(0, 0.71, -0.6, 6.2, 0.9, 4.8, 0xf8fafc);
      b.box(0, 1.61, -0.6, 4.8, 0.65, 3.8, gold);
      for (const gx of [-4.4, 4.4]) {
        b.box(gx, 0.71, -1.2, 2.2, 2.2, 2.6, 0xf8fafc);
        b.box(gx, 2.91, -1.2, 2.55, 0.55, 2.9, 0x0f766e);
        b.box(gx, 3.46, -1.2, 1.5, 0.52, 1.6, gold);
      }
      // ICONIC MONUMENTAL GOLDEN RING-ARCH!
      b.box(-2.2, 2.26, -0.6, 0.98, 2.5, 0.98, gold);
      b.box(2.2, 2.26, -0.6, 0.98, 2.5, 0.98, gold);
      b.box(-1.85, 4.71, -0.6, 0.9, 1.8, 0.9, brightGold);
      b.box(1.85, 4.71, -0.6, 0.9, 1.8, 0.9, brightGold);
      b.box(-1.15, 6.51, -0.6, 1.0, 1.0, 0.9, gold);
      b.box(1.15, 6.51, -0.6, 1.0, 1.0, 0.9, gold);
      b.box(0, 7.25, -0.6, 2.2, 0.75, 0.95, brightGold); // Ring crown cradle
      // GIANT ILLUMINATED FACETED CRYSTAL DIAMOND suspended atop the golden ring!
      b.box(0, 8.0, -0.6, 1.05, 0.7, 1.05, crystal, { emissive: 0x06b6d4, emissiveIntensity: 0.8, opacity: 0.92 });
      b.box(0, 8.7, -0.6, 2.1, 0.95, 2.1, pureCrystal, { emissive: 0x38bdf8, emissiveIntensity: 0.95, opacity: 0.92 });
      b.box(0, 9.65, -0.6, 2.55, 0.72, 2.55, crystal, { emissive: 0x22d3ee, emissiveIntensity: 1.0, opacity: 0.9 });
      b.box(0, 10.37, -0.6, 1.7, 0.55, 1.7, pureCrystal, { emissive: 0x67e8f9, emissiveIntensity: 0.95, opacity: 0.92 });
      // Royal coastal palms lining the Jerudong Park entrance
      for (const [px, pz] of [[-4.8, -3.4], [4.8, -3.4], [-4.8, 3.4], [4.8, 3.4]]) {
        b.box(px, 0.45, pz, 0.3, 3.2, 0.3, 0x78350f);
        b.box(px, 3.65, pz, 1.85, 0.5, 1.85, 0x16a34a);
      }
      return true;
    }

    case 'bn12serikenangan': {
      // Split twin-water diorama: South China Sea surf on front vs mirror-calm Tutong River on back!
      const sea = 0x0284c7;
      const river = 0x0f766e;
      const sand = 0xfde68a;
      const warmSand = 0xf59e0b;
      const timber = 0x92400e;
      b.box(0, 0, 0, 12.6, 0.4, 10.8, sea);
      // Tranquil estuarine Tutong River along rear half
      b.box(0, 0.38, -3.6, 12.2, 0.14, 3.4, river, { opacity: 0.9 });
      // Rolling South China Sea surf & foaming white waves along front half
      b.box(0, 0.38, 3.6, 12.2, 0.14, 3.4, 0x0ea5e9, { opacity: 0.85 });
      b.box(0, 0.46, 2.05, 12.0, 0.12, 0.42, 0xf8fafc, { opacity: 0.9 });
      // Narrow iconic 50 m GOLDEN SAND SPIT separating both bodies of water!
      b.box(0, 0.4, 0, 12.4, 1.05, 4.2, sand);
      b.box(0, 1.45, -0.1, 11.4, 0.45, 3.0, warmSand);
      // Traditional Malay timber waterfront gazebo with steep pitched roof
      b.box(1.1, 1.9, -0.1, 3.2, 0.35, 2.5, timber);
      for (const [px, pz] of [[-0.3, -1.1], [2.5, -1.1], [-0.3, 0.9], [2.5, 0.9]]) {
        b.box(px, 2.25, pz, 0.24, 1.75, 0.24, 0x78350f);
      }
      b.box(1.1, 4.0, -0.1, 3.8, 0.45, 3.1, 0xb91c1c);
      b.box(1.1, 4.45, -0.1, 2.7, 0.5, 2.2, 0xdc2626);
      b.box(1.1, 4.95, -0.1, 1.5, 0.45, 1.2, 0x991b1b);
      b.box(1.1, 5.4, -0.1, 0.22, 0.55, 0.22, 0xfbbf24);
      // Companion sunset picnic shelter & raised wooden boardwalk on the western spit
      b.box(-3.6, 1.9, 0.1, 2.6, 0.35, 2.1, timber);
      b.box(-3.6, 2.25, 0.1, 2.2, 1.55, 1.75, 0xfef3c7);
      b.box(-3.6, 3.8, 0.1, 2.9, 0.55, 2.4, 0x0f766e);
      b.box(-3.6, 4.35, 0.1, 1.7, 0.48, 1.5, 0x14b8a6);
      // Wooden jetty jutting into the calm Tutong River + fishing boat
      b.box(-1.6, 1.15, -2.5, 1.2, 0.24, 2.5, timber);
      b.box(1.8, 0.52, -3.9, 1.85, 0.32, 0.62, 0xf8fafc);
      // Swaying coastal casuarina pine trees along the narrow spit
      for (const [cx, cz] of [[-5.4, 0.1], [-1.3, 0.3], [4.6, -0.1]]) {
        b.box(cx, 1.9, cz, 0.28, 2.4, 0.28, 0x78350f);
        b.box(cx, 3.9, cz, 1.65, 1.4, 1.65, 0x15803d);
        b.box(cx, 5.3, cz, 1.0, 1.0, 1.0, 0x16a34a);
      }
      return true;
    }

    case 'bn12billionthbarrel': {
      // Breezy Seria Beach oil-heritage seafront plaza in Belait District
      const white = 0xf8fafc;
      const gold = 0xf59e0b;
      const darkOil = 0x1e293b;
      const red = 0xdc2626;
      b.box(0, 0, 0, 12.4, 0.45, 10.8, 0xfde68a); // Seria coastal beach sand
      b.box(0, 0.43, -4.1, 12.0, 0.14, 2.2, 0x0284c7, { opacity: 0.84 }); // South China Sea
      b.box(-0.6, 0.45, 0.8, 9.8, 0.52, 7.4, 0xe2e8f0); // Ceremonial marble esplanade
      // Stepped circular pedestal
      b.box(-1.0, 0.97, 0.6, 5.4, 0.65, 5.4, 0xcbd5e1);
      b.box(-1.0, 1.62, 0.6, 4.0, 0.48, 4.0, gold);
      // Sculpted symbolic black-and-gold Billionth Barrel centerpiece!
      b.box(-1.0, 2.1, 0.6, 1.6, 2.25, 1.6, darkOil);
      b.box(-1.0, 2.7, 0.6, 1.72, 0.24, 1.72, gold);
      b.box(-1.0, 3.65, 0.6, 1.72, 0.24, 1.72, gold);
      // SIX SOARING WHITE ISLAMIC ARCH COLUMNS converging over the barrel!
      const archOffsets: [number, number][] = [
        [-2.1, -0.5], [0.1, -0.5], [-2.1, 1.7], [0.1, 1.7], [-2.5, 0.6], [0.5, 0.6],
      ];
      for (const [ax, az] of archOffsets) {
        b.box(ax, 1.62, az, 0.52, 5.2, 0.52, white);
      }
      // Graceful vaulted white-and-gold crown canopy joining all six arches
      b.box(-1.0, 6.82, 0.6, 4.6, 0.7, 4.2, white);
      b.box(-1.0, 7.52, 0.6, 3.2, 0.78, 2.9, gold);
      b.box(-1.0, 8.3, 0.6, 1.7, 0.68, 1.7, white);
      b.box(-1.0, 8.98, 0.6, 0.24, 1.15, 0.24, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      // Seafront stone balustrade & Seria discovery heritage pavilion
      b.box(-1.0, 0.97, -2.6, 9.2, 0.68, 0.55, white);
      // Iconic Seria "Nodding Donkey" oilfield beam pump silhouette beside the monument!
      b.box(3.9, 0.97, 1.4, 2.0, 0.45, 2.4, 0x475569);
      b.box(3.9, 1.42, 1.4, 0.44, 2.8, 0.44, red); // A-frame Samson post
      b.box(3.9, 4.12, 1.2, 0.46, 0.44, 2.9, 0xfacc15); // Tilted walking beam
      b.box(3.9, 3.45, 2.6, 0.5, 1.3, 0.58, red); // Horsehead nodding counter-arc
      b.box(3.9, 1.42, 2.6, 0.14, 2.1, 0.14, darkOil); // Polished pump rod
      // Coastal palms flanking the Seria plaza
      for (const px of [-4.8, 4.8]) {
        b.box(px, 0.45, 3.6, 0.3, 2.5, 0.3, 0x78350f);
        b.box(px, 2.95, 3.6, 1.75, 0.55, 1.75, 0x16a34a);
      }
      return true;
    }

    case 'bn12kbelaitteapot': {
      // Kuala Belait bougainvillea roundabout & Silver Jubilee coastal promenade
      const gold = 0xeab308;
      const brightGold = 0xfacc15;
      const deepGold = 0xb45309;
      const ivory = 0xf8fafc;
      b.box(0, 0, 0, 12.2, 0.45, 10.6, 0x15803d);
      b.box(0, 0.43, -4.1, 11.8, 0.14, 2.0, 0x0284c7, { opacity: 0.84 }); // South China Sea edge
      // Circular floral roundabout pedestal ringed in vibrant magenta bougainvillea
      b.box(0.5, 0.45, 1.2, 6.4, 0.55, 6.4, 0xd6d3d1);
      b.box(0.5, 1.0, 1.2, 5.4, 0.45, 5.4, 0xdb2777); // Bougainvillea floral ring
      b.box(0.5, 1.45, 1.2, 4.0, 0.75, 4.0, ivory);
      // ICONIC GIANT GLEAMING GOLDEN CEREMONIAL MALAY TEAPOT!
      b.box(0.5, 2.2, 1.2, 2.2, 0.55, 2.2, deepGold); // Pedestal foot of teapot
      b.box(0.5, 2.75, 1.2, 3.4, 2.0, 3.4, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 }); // Bulbous gilded body
      b.box(0.5, 3.35, 1.2, 3.6, 0.45, 3.6, brightGold); // Embossed equatorial band
      b.box(0.5, 4.75, 1.2, 2.3, 0.65, 2.3, deepGold); // Neck collar
      b.box(0.5, 5.4, 1.2, 1.75, 0.65, 1.75, brightGold); // Domed lid
      b.box(0.5, 6.05, 1.2, 0.55, 0.75, 0.55, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 }); // Lid finial
      // Graceful curved pouring spout on right
      b.box(2.55, 3.25, 1.2, 0.9, 0.6, 0.6, gold);
      b.box(3.15, 3.9, 1.2, 0.65, 1.15, 0.52, brightGold);
      b.box(3.55, 4.85, 1.2, 0.55, 0.42, 0.45, 0xfef08a);
      // Sweeping arched teapot handle on left
      b.box(-1.65, 3.1, 1.2, 0.65, 0.45, 0.48, deepGold);
      b.box(-2.05, 3.55, 1.2, 0.45, 1.45, 0.48, gold);
      b.box(-1.55, 4.65, 1.2, 0.85, 0.42, 0.48, deepGold);
      // White-and-gold Silver Jubilee waterfront gateway arch & coastal viewing pavilion
      b.box(-3.6, 0.45, -2.1, 0.95, 4.3, 0.95, ivory);
      b.box(0.2, 0.45, -2.1, 0.95, 4.3, 0.95, ivory);
      b.box(-1.7, 4.75, -2.1, 5.0, 0.72, 1.0, gold);
      b.box(-1.7, 5.47, -2.1, 2.4, 0.72, 0.95, ivory);
      // Adjoining Kuala Belait Jubilee seafront Malay gazebo & coastal palms
      b.box(4.2, 0.45, -1.6, 2.4, 1.9, 2.4, ivory);
      b.box(4.2, 2.35, -1.6, 2.85, 0.55, 2.85, 0x0f766e);
      b.box(4.2, 2.9, -1.6, 1.75, 0.55, 1.75, gold);
      for (const px of [-4.6, 4.8]) {
        b.box(px, 0.45, 3.6, 0.3, 2.6, 0.3, 0x78350f);
        b.box(px, 3.05, 3.6, 1.8, 0.55, 1.8, 0x16a34a);
      }
      return true;
    }

    case 'bn12labilonghouse': {
      // Deep interior Borneo rainforest clearing & stream of Labi (Belait District)
      const ironwood = 0x78350f;
      const timber = 0x92400e;
      const bamboo = 0xd97706;
      const roof = 0x451a03;
      b.box(0, 0, 0, 12.6, 0.45, 10.6, 0x166534);
      b.box(0, 0.43, 3.8, 12.2, 0.14, 2.2, 0x0ea5e9, { opacity: 0.82 }); // Jungle stream
      // Raised sturdy belian-ironwood timber pilings (stilts)
      for (const sx of [-4.6, -2.8, -1.0, 0.8, 2.6, 4.4]) {
        b.box(sx, 0.45, -1.9, 0.34, 1.85, 0.34, ironwood);
        b.box(sx, 0.45, 0.3, 0.34, 1.85, 0.34, ironwood);
        b.box(sx, 0.45, 1.85, 0.34, 1.85, 0.34, ironwood);
      }
      // Elevated continuous timber platform deck & open communal RUAI veranda!
      b.box(-0.1, 2.3, 0.0, 10.4, 0.32, 4.4, timber);
      b.box(-0.1, 2.62, 2.1, 10.2, 0.62, 0.18, bamboo); // Woven bamboo veranda balustrade
      // Row of traditional family bilek apartments along the back half
      b.box(-0.1, 2.62, -1.0, 9.8, 2.15, 2.1, 0xb45309);
      for (const dx of [-3.6, -1.8, 0.0, 1.8, 3.6]) {
        b.box(dx, 2.85, 0.1, 0.72, 1.45, 0.14, 0x291509); // Family apartment doors
        b.box(dx + 0.75, 3.55, 0.1, 0.42, 0.42, 0.12, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.5 }); // Brass gong & lantern
      }
      // Single monumental continuous sweeping pitched Bornean ironwood roof!
      b.box(-0.1, 4.77, 0.1, 11.0, 0.48, 5.2, roof);
      b.box(-0.1, 5.25, -0.1, 10.6, 0.62, 3.8, 0x572608);
      b.box(-0.1, 5.87, -0.2, 10.2, 0.58, 2.2, roof);
      b.box(-0.1, 6.45, -0.2, 9.9, 0.35, 0.75, bamboo); // Ridge beam finials
      // Traditional carved notched-log entrance staircase climbing to the ruai
      b.box(-3.2, 0.45, 2.55, 0.75, 0.6, 0.75, timber);
      b.box(-3.2, 1.05, 2.25, 0.75, 0.6, 0.65, timber);
      b.box(-3.2, 1.65, 1.95, 0.75, 0.65, 0.55, timber);
      // Towering Bornean dipterocarp rainforest trees behind the longhouse
      for (const [tx, tz] of [[-5.1, -3.8], [-1.4, -4.1], [2.4, -3.9], [5.1, -3.6]]) {
        b.box(tx, 0.45, tz, 0.42, 4.2, 0.42, 0x78350f);
        b.box(tx, 4.65, tz, 2.3, 1.45, 2.1, 0x15803d);
        b.box(tx, 6.1, tz, 1.4, 0.85, 1.3, 0x22c55e);
      }
      return true;
    }

    case 'bn12bangarwharf': {
      // Jade-green Temburong River & lush Bangar waterfront promenade
      const jadeRiver = 0x0d9488;
      const white = 0xf8fafc;
      const gold = 0xf59e0b;
      const tealRoof = 0x047857;
      b.box(0, 0, 0, 12.6, 0.42, 10.6, jadeRiver);
      b.box(0, 0.4, 2.3, 12.2, 0.14, 5.4, 0x14b8a6, { opacity: 0.82 });
      // Elevated concrete riverfront promenade & lush Temburong riverbank
      b.box(0, 0.42, -2.5, 12.2, 0.95, 4.8, 0xd6d3d1);
      b.box(0, 1.37, -4.2, 12.0, 0.65, 1.4, 0x15803d);
      // Ornate white-and-gold Malay civic wharf pavilion with double-tiered pitched roof
      b.box(-2.2, 1.37, -2.0, 4.6, 2.2, 3.2, white);
      b.box(-2.2, 1.65, -0.35, 3.2, 1.4, 0.16, 0x0f766e);
      for (const cx of [-4.1, -2.8, -1.6, -0.3]) {
        b.box(cx, 1.37, -0.25, 0.3, 2.2, 0.3, gold);
      }
      b.box(-2.2, 3.57, -2.0, 5.3, 0.48, 3.8, tealRoof);
      b.box(-2.2, 4.05, -2.0, 4.1, 0.55, 2.7, 0x059669);
      b.box(-2.2, 4.6, -2.0, 2.8, 0.5, 1.6, tealRoof);
      b.box(-2.2, 5.1, -2.0, 1.3, 0.45, 0.8, gold);
      // Graceful white arched pedestrian river bridge on the right!
      b.box(3.4, 1.37, -0.8, 2.2, 0.35, 5.2, 0xe2e8f0);
      b.box(2.4, 1.72, 1.4, 0.25, 1.85, 0.25, white);
      b.box(4.4, 1.72, 1.4, 0.25, 1.85, 0.25, white);
      b.box(3.4, 3.57, 1.4, 2.5, 0.35, 0.32, gold); // Arch tie-beam
      // Wooden boat jetty & sleek traditional TEMUAI hardwood longboats moored on the jade river!
      b.box(-2.4, 0.72, 1.2, 3.4, 0.2, 1.35, 0x92400e);
      for (const [bx, bz, col] of [[-3.4, 3.0, 0x78350f], [-0.4, 3.3, 0xb91c1c], [2.2, 3.8, 0x1d4ed8]]) {
        b.box(bx, 0.52, bz, 0.52, 0.26, 2.7, col);
        b.box(bx, 0.78, bz, 0.42, 0.24, 1.15, 0xfef3c7); // Sun canopy on longboat
      }
      // Rainforest palms lining Bangar riverbank
      for (const px of [-5.2, 1.0, 5.2]) {
        b.box(px, 1.37, -3.9, 0.3, 2.3, 0.3, 0x78350f);
        b.box(px, 3.67, -3.9, 1.7, 0.55, 1.7, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇦🇫 AFGHANISTAN (+8)
    // ==========================================
    case 'af12darulaman': {
      // Sweeping terraced Kabul hilltop gardens rising to Darul Aman Palace
      const cream = 0xfef3c7;
      const ivory = 0xf5f5f4;
      const trim = 0xd6c3a5;
      const copper = 0x0d9488;
      const darkCopper = 0x0f766e;
      b.box(0, 0, 0, 12.6, 0.45, 10.8, 0x4d7c0f);
      b.box(0, 0.45, -0.4, 11.4, 0.55, 8.6, 0xd6d3d1); // Hilltop stone terrace
      b.box(0, 0.45, 3.6, 2.6, 0.55, 2.6, trim); // Grand ceremonial approach steps
      // Symmetrical 3-story U-shaped European-neoclassical palace wings!
      b.box(0, 1.0, -1.4, 9.8, 3.5, 3.8, cream);
      b.box(-4.2, 1.0, 0.5, 2.1, 3.5, 2.8, ivory); // Left projecting corner pavilion
      b.box(4.2, 1.0, 0.5, 2.1, 3.5, 2.8, ivory); // Right projecting corner pavilion
      // Arched classical gallery windows across all three stories
      for (const wy of [1.65, 2.95]) {
        for (const wx of [-4.2, -2.5, -1.2, 0, 1.2, 2.5, 4.2]) {
          b.box(wx, wy, Math.abs(wx) > 3.5 ? 1.94 : 0.54, 0.52, 0.78, 0.14, 0x1e293b);
        }
      }
      // Monumental central colonnaded portico & triangular neoclassical pediment
      b.box(0, 1.0, 1.2, 3.8, 3.5, 1.4, ivory);
      for (const cx of [-1.5, -0.5, 0.5, 1.5]) {
        b.box(cx, 1.0, 1.98, 0.3, 3.3, 0.3, 0xf8fafc);
      }
      b.box(0, 4.5, 1.1, 4.2, 0.42, 1.8, trim);
      b.box(0, 4.92, 1.1, 2.8, 0.45, 1.5, cream);
      // Roofline balustrade & twin corner pavilion copper cupolas
      b.box(0, 4.5, -1.4, 10.1, 0.35, 4.0, trim);
      for (const px of [-4.2, 4.2]) {
        b.box(px, 4.5, 0.5, 2.25, 0.45, 2.95, darkCopper);
        b.box(px, 4.95, 0.5, 1.5, 0.75, 1.5, copper);
      }
      // Iconic CENTRAL COPPER-GREEN RIBBED DOME crowning Darul Aman!
      b.box(0, 4.85, -1.2, 3.4, 1.05, 3.4, ivory);
      b.box(0, 5.9, -1.2, 3.0, 1.15, 3.0, copper);
      b.box(0, 7.05, -1.2, 2.0, 0.85, 2.0, darkCopper);
      b.box(0, 7.9, -1.2, 1.0, 0.55, 1.0, 0x14b8a6);
      b.box(0, 8.45, -1.2, 0.22, 1.05, 0.22, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Formal garden cypress trees lining the avenue
      for (const cx of [-2.4, 2.4]) {
        b.box(cx, 0.45, 3.8, 0.28, 0.8, 0.28, 0x78350f);
        b.box(cx, 1.25, 3.8, 0.9, 1.9, 0.9, 0x14532d);
      }
      return true;
    }

    case 'af12baghebabur': {
      // Ascending 16th-century Mughal Chahar Bagh terraces on Sher Darwaza hillside in Kabul!
      const terraceWall = 0xc29563;
      const lawn = 0x16a34a;
      const marble = 0xf8fafc;
      const water = 0x38bdf8;
      b.box(0, 0, 0, 12.2, 0.45, 11.0, 0xa87e52);
      // Four grand ascending paradise garden terraces
      b.box(0, 0.45, 3.2, 10.8, 0.75, 3.4, lawn);
      b.box(0, 0.45, 0.4, 10.8, 1.65, 3.2, terraceWall);
      b.box(0, 2.1, 0.4, 10.6, 0.28, 3.0, lawn);
      b.box(0, 0.45, -2.6, 10.8, 2.75, 3.8, terraceWall);
      b.box(0, 3.2, -2.6, 10.6, 0.3, 3.6, 0xe7e5e4); // Upper marble sanctuary terrace
      // Central cascading turquoise axial Mughal water channel & reflecting pools!
      b.box(0, 1.18, 3.3, 1.65, 0.16, 3.0, water, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      b.box(0, 2.36, 0.5, 1.55, 0.16, 2.8, water, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      b.box(0, 1.45, 1.9, 1.2, 0.95, 0.32, 0x7dd3fc, { opacity: 0.9 }); // Cascading marble water chute
      b.box(0, 2.55, -0.8, 1.2, 0.95, 0.32, 0x7dd3fc, { opacity: 0.9 });
      // Exquisite 1646 SHAH JAHAN WHITE MARBLE THREE-DOMED MOSQUE on upper terrace!
      b.box(-2.4, 3.5, -2.7, 4.4, 2.05, 2.6, marble);
      for (const ax of [-3.6, -2.4, -1.2]) {
        b.box(ax, 3.7, -1.35, 0.85, 1.45, 0.14, 0x334155);
      }
      b.box(-2.4, 5.55, -2.7, 4.6, 0.28, 2.8, 0xe2e8f0);
      // Three luminous white marble domes
      b.box(-2.4, 5.83, -2.7, 1.55, 1.05, 1.55, marble);
      b.box(-3.8, 5.83, -2.7, 1.05, 0.72, 1.05, marble);
      b.box(-1.0, 5.83, -2.7, 1.05, 0.72, 1.05, marble);
      b.box(-2.4, 6.88, -2.7, 0.18, 0.55, 0.18, 0xfbbf24);
      // Emperor Babur's serene open-air carved white-marble tomb enclosure!
      b.box(2.7, 3.5, -2.7, 3.2, 0.95, 2.6, marble);
      b.box(2.7, 3.85, -2.7, 1.35, 0.65, 0.75, 0xe2e8f0); // Carved marble cenotaph
      // Tall plane, pomegranate & cypress trees framing the axial terraces
      for (const [tx, ty, tz] of [[-4.0, 1.2, 3.4], [4.0, 1.2, 3.4], [-4.0, 2.38, 0.5], [4.0, 2.38, 0.5]]) {
        b.box(tx, ty, tz, 0.3, 1.2, 0.3, 0x78350f);
        b.box(tx, ty + 1.2, tz, 1.2, 2.35, 1.2, 0x14532d);
      }
      return true;
    }

    case 'af12ghazniminarets': {
      // Sunlit golden Ghazni desert plain with historic mud-brick ruins
      const sand = 0xdcb47e;
      const brick = 0xb45309;
      const terracotta = 0xc2410c;
      const kuficGold = 0xd97706;
      b.box(0, 0, 0, 12.6, 0.45, 10.6, sand);
      b.box(-4.4, 0.45, -3.4, 3.0, 0.7, 2.6, 0xc99c63); // Low Ghaznavid palace earth mound
      // TWIN 12TH-CENTURY STAR-SHAPED GHAZNAVID BRICK MINARETS (Mas'ud III & Bahram Shah)!
      const towers: [number, number, number][] = [
        [-2.4, 0.6, 8.8], // Taller Minaret of Mas'ud III
        [2.7, -1.2, 7.6], // Companion Minaret of Bahram Shah
      ];
      for (const [tx, tz, h] of towers) {
        // Octagonal baked-brick plinth base
        b.box(tx, 0.45, tz, 3.2, 0.95, 3.2, 0x92400e);
        // Sculpted EIGHT-POINTED STAR-FLUTED TERRACOTTA SHAFT!
        // Intersecting core + cardinal & diagonal star flanges create unmistakable star-fluted profile
        b.box(tx, 1.4, tz, 2.0, h, 2.0, brick);
        b.box(tx, 1.4, tz, 2.65, h, 0.78, terracotta); // E-W star points
        b.box(tx, 1.4, tz, 0.78, h, 2.65, terracotta); // N-S star points
        // Diagonal recessed corner flutes
        for (const [dx, dz] of [[-0.92, -0.92], [0.92, -0.92], [-0.92, 0.92], [0.92, 0.92]]) {
          b.box(tx + dx, 1.4, tz + dz, 0.46, h - 0.3, 0.46, kuficGold);
        }
        // Raised Kufic calligraphy decorative brick bands wrapping the tower
        b.box(tx, 1.4 + h * 0.42, tz, 2.75, 0.55, 2.75, 0xf59e0b);
        b.box(tx, 1.4 + h * 0.85, tz, 2.7, 0.62, 2.7, 0xfbbf24);
        // Protective weathered crown cap where ancient upper cylinder once stood
        b.box(tx, 1.4 + h, tz, 2.1, 0.45, 2.1, 0x78716c);
      }
      // Arched Ghaznavid brick garden wall fragment between the towers
      b.box(0.2, 0.45, -2.8, 3.6, 1.65, 0.65, brick);
      b.box(0.2, 0.45, -2.8, 1.2, 1.15, 0.72, 0x451a03);
      return true;
    }

    case 'af12kandahardurrani': {
      // Sunlit Kandahar ceremonial shrine courtyard
      const sandBrick = 0xd9a05b;
      const turquoise = 0x06b6d4;
      const cobalt = 0x1d4ed8;
      const deepTeal = 0x0e7490;
      const gold = 0xf59e0b;
      b.box(0, 0, 0, 12.4, 0.45, 10.8, 0xd6b588);
      b.box(0, 0.45, 0.2, 10.8, 0.24, 9.2, 0xf1f5f9);
      // Flanking arched courtyard shrine arcades
      b.box(-4.6, 0.69, 0.4, 1.2, 2.2, 7.0, sandBrick);
      b.box(4.6, 0.69, 0.4, 1.2, 2.2, 7.0, sandBrick);
      b.box(0, 0.69, -3.7, 9.6, 2.4, 1.1, sandBrick);
      // Raised marble podium for the 1772 Octagonal Mausoleum of Ahmad Shah Durrani
      b.box(0, 0.69, -0.3, 6.2, 0.55, 6.2, 0xe2e8f0);
      // OCTAGONAL TWO-STORY FACADE inlaid with cobalt & turquoise Timurid-Durrani tilework!
      b.box(0, 1.24, -0.3, 4.8, 3.8, 4.8, sandBrick);
      b.box(0, 1.24, -0.3, 5.4, 3.8, 3.2, sandBrick);
      b.box(0, 1.24, -0.3, 3.2, 3.8, 5.4, sandBrick);
      // Recessed glazed cobalt-and-turquoise pointed iwan portals on cardinal faces
      b.box(0, 1.5, 2.44, 1.75, 2.65, 0.16, cobalt);
      b.box(0, 1.5, -3.04, 1.75, 2.65, 0.16, cobalt);
      b.box(2.74, 1.5, -0.3, 0.16, 2.65, 1.75, cobalt);
      b.box(-2.74, 1.5, -0.3, 0.16, 2.65, 1.75, cobalt);
      // Glazed turquoise mosaic frieze & parapet minarets
      b.box(0, 5.04, -0.3, 5.0, 0.45, 5.0, turquoise);
      b.corners(2.15, 5.49, 0.45, 1.35, 0.45, cobalt);
      // LOFTY BULBOUS TURQUOISE-GLAZED DOME on calligraphic cobalt drum!
      b.box(0, 5.49, -0.3, 3.4, 1.35, 3.4, cobalt);
      b.box(0, 6.1, -0.3, 3.55, 0.35, 3.55, gold); // Calligraphic band
      b.box(0, 6.84, -0.3, 3.8, 1.45, 3.8, turquoise); // Bulbous azure dome swell
      b.box(0, 8.29, -0.3, 2.8, 1.05, 2.8, deepTeal);
      b.box(0, 9.34, -0.3, 1.5, 0.72, 1.5, turquoise);
      b.box(0, 10.06, -0.3, 0.24, 1.2, 0.24, gold, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      // Courtyard ablution pool & pomegranate trees
      b.box(0, 0.69, 3.7, 2.4, 0.32, 1.4, 0x38bdf8, { opacity: 0.85 });
      for (const px of [-3.4, 3.4]) {
        b.box(px, 0.69, 3.6, 0.28, 1.4, 0.28, 0x78350f);
        b.box(px, 2.09, 3.6, 1.35, 0.95, 1.35, 0x15803d);
      }
      return true;
    }

    case 'af12hajipiyada': {
      // Sunlit ancient Balkh earthen grounds & almond orchard
      const earth = 0xc99c63;
      const stucco = 0xe7dcc8;
      const carvedBrick = 0xb88655;
      const shadow = 0x785535;
      b.box(0, 0, 0, 12.4, 0.45, 10.6, earth);
      b.box(0, 0.45, 0, 9.8, 0.3, 8.6, 0xd6c3a5);
      // Low perimeter brick walls of the 9th-century nine-bay sanctuary
      b.box(0, 0.75, -3.5, 8.4, 2.8, 0.75, carvedBrick); // Rear qibla wall with carved mihrab
      b.box(0, 1.0, -3.08, 1.35, 2.0, 0.22, shadow); // Recessed mihrab niche
      b.box(-4.0, 0.75, -0.4, 0.7, 2.4, 6.2, carvedBrick);
      b.box(4.0, 0.75, -0.4, 0.7, 2.4, 6.2, carvedBrick);
      // SIX MASSIVE 9TH-CENTURY CARVED ABBASID STUCCO CYLINDRICAL COLUMNS!
      for (const cx of [-2.0, 2.0]) {
        for (const cz of [-1.8, 0.4, 2.6]) {
          b.box(cx, 0.75, cz, 1.15, 2.75, 1.15, stucco);
          b.box(cx, 1.45, cz, 1.26, 0.45, 1.26, carvedBrick); // Carved grapevine stucco collar
          b.box(cx, 2.65, cz, 1.26, 0.45, 1.26, carvedBrick);
          b.box(cx, 3.5, cz, 1.35, 0.4, 1.35, shadow); // Sculpted capital
        }
      }
      // Graceful pointed brick nine-bay sanctuary arches spanning the columns
      for (const cz of [-1.8, 0.4, 2.6]) {
        b.box(0, 3.7, cz, 7.6, 0.78, 0.62, carvedBrick);
      }
      for (const cx of [-2.0, 2.0]) {
        b.box(cx, 3.7, 0.4, 0.62, 0.78, 5.8, carvedBrick);
      }
      // Surviving springings of the ancient brick squinches & modern sleek conservation canopy
      for (const [px, pz] of [[-4.7, -3.9], [4.7, -3.9], [-4.7, 3.8], [4.7, 3.8]]) {
        b.box(px, 0.45, pz, 0.26, 6.2, 0.26, 0x64748b);
      }
      b.box(0, 6.65, 0, 10.2, 0.26, 8.6, 0x94a3b8, { opacity: 0.88 }); // Protective heritage roof
      b.box(0, 6.91, 0, 7.6, 0.28, 6.2, 0xcbd5e1, { opacity: 0.88 });
      // Ancient Balkh blossoming almond trees outside the sanctuary
      for (const tx of [-5.2, 5.2]) {
        b.box(tx, 0.45, 2.2, 0.28, 1.5, 0.28, 0x78350f);
        b.box(tx, 1.95, 2.2, 1.35, 1.0, 1.35, 0xfbcfe8);
      }
      return true;
    }

    case 'af12heratmusalla': {
      // Pine-shaded northern Herat Musalla boulevard gardens
      const sand = 0xd6b588;
      const brick = 0xc2843f;
      const turquoise = 0x06b6d4;
      const cobalt = 0x1d4ed8;
      const gold = 0xf59e0b;
      b.box(0, 0, 0, 12.6, 0.45, 10.8, 0x4d7c0f);
      b.box(0, 0.45, 0, 11.4, 0.22, 9.2, sand);
      // QUEEN GAWHAR SHAD'S 15TH-CENTURY MAUSOLEUM with iconic RIBBED AZURE MELON DOME!
      b.box(0.8, 0.67, -1.2, 4.2, 3.2, 4.2, brick);
      b.box(0.8, 1.0, 0.94, 1.75, 2.25, 0.16, cobalt); // Tiled entrance iwan
      b.box(0.8, 3.87, -1.2, 3.4, 1.15, 3.4, cobalt); // Calligraphic tiled drum
      b.box(0.8, 4.5, -1.2, 3.55, 0.32, 3.55, gold);
      // Fluted turquoise-and-cobalt ribbed melon cupola!
      b.box(0.8, 5.02, -1.2, 3.3, 1.45, 3.3, turquoise);
      b.box(0.8, 5.02, -1.2, 3.65, 1.35, 0.8, 0x0284c7); // Vertical melon ribs
      b.box(0.8, 5.02, -1.2, 0.8, 1.35, 3.65, 0x0284c7);
      b.box(0.8, 6.47, -1.2, 2.1, 0.95, 2.1, turquoise);
      b.box(0.8, 7.42, -1.2, 1.0, 0.55, 1.0, cobalt);
      b.box(0.8, 7.97, -1.2, 0.22, 0.85, 0.22, gold, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      // FOUR SOARING 55 m SLENDER TIMURID GLAZED-TILE MINARETS rising across the Musalla!
      const minarets: [number, number, number][] = [
        [-4.2, -2.8, 10.6],
        [-3.4, 2.6, 9.8],
        [4.4, -3.0, 9.2],
        [4.2, 2.8, 8.6],
      ];
      for (const [mx, mz, mh] of minarets) {
        b.box(mx, 0.67, mz, 1.75, 1.45, 1.75, brick); // Octagonal base
        b.box(mx, 2.12, mz, 1.25, mh - 1.45, 1.25, brick); // Tall slender shaft
        // Cobalt & turquoise diamond mosaic tile bands wrapping each minaret
        b.box(mx, 3.6, mz, 1.35, 0.95, 1.35, cobalt);
        b.box(mx, 5.6, mz, 1.35, 1.05, 1.35, turquoise);
        b.box(mx, 7.6, mz, 1.32, 0.85, 1.32, cobalt);
        b.box(mx, 0.67 + mh, mz, 1.48, 0.48, 1.48, turquoise); // Muqarnas collar crown
      }
      // Herat pine trees along the Musalla avenue
      for (const [px, pz] of [[-1.6, 3.4], [1.8, 3.5]]) {
        b.box(px, 0.67, pz, 0.28, 1.3, 0.28, 0x78350f);
        b.box(px, 1.97, pz, 1.2, 1.6, 1.2, 0x166534);
      }
      return true;
    }

    case 'af12gholghola': {
      // Emerald poplar-lined Bamiyan Valley fields surrounding the conical hill of Shahr-e Gholghola!
      const valley = 0x16a34a;
      const ochre = 0xc69355;
      const darkAdobe = 0x9a6536;
      const lightAdobe = 0xdcb47e;
      b.box(0, 0, 0, 12.6, 0.45, 10.8, valley);
      b.box(0, 0.44, 4.1, 12.2, 0.14, 1.5, 0x0ea5e9, { opacity: 0.82 }); // Bamiyan River stream
      // Steep sculpted CONICAL EARTH HILL rising dramatically from the flat emerald valley
      b.box(0, 0.45, -0.5, 9.6, 1.5, 8.2, ochre);
      b.box(0, 1.95, -0.6, 7.8, 1.6, 6.7, darkAdobe);
      b.box(0, 3.55, -0.7, 6.0, 1.65, 5.2, ochre);
      b.box(0, 5.2, -0.8, 4.3, 1.5, 3.8, lightAdobe);
      // Spiraling terraced medieval Ghurid mud-brick citadel ramparts & keyhole bastion towers!
      b.box(-3.1, 1.95, 2.3, 1.65, 2.0, 1.45, darkAdobe);
      b.box(3.0, 1.95, 2.1, 1.65, 2.1, 1.45, darkAdobe);
      b.box(0, 3.55, 1.95, 4.8, 1.45, 0.65, lightAdobe); // Mid-tier curtain wall
      b.box(-2.4, 3.55, 2.0, 1.15, 2.3, 1.15, ochre); // Mid-tier corner watchtower
      b.box(2.4, 3.55, 2.0, 1.15, 2.1, 1.15, ochre);
      // Ruined hilltop Citadel Palace & crenellated keep crowning the summit!
      b.box(0, 6.7, -0.8, 3.4, 1.95, 2.8, darkAdobe);
      b.box(-1.3, 6.7, 0.3, 1.05, 2.75, 1.05, lightAdobe); // Main summit watchtower
      b.box(1.3, 6.7, -1.7, 1.05, 2.45, 1.05, ochre);
      b.box(0, 7.0, 0.64, 0.85, 1.15, 0.14, 0x291509); // Arched citadel gate
      // Crenellated ruined merlons on the summit keep
      for (const mx of [-1.2, 0, 1.2]) {
        b.box(mx, 8.65, -2.0, 0.55, 0.55, 0.45, lightAdobe);
      }
      // Slender golden-green Bamiyan poplar trees lining the valley edge
      for (const [px, pz] of [[-5.0, 2.8], [-4.2, 3.0], [4.5, 2.8], [5.3, 2.6]]) {
        b.box(px, 0.45, pz, 0.22, 0.9, 0.22, 0x78350f);
        b.box(px, 1.35, pz, 0.72, 2.2, 0.72, 0x4d7c0f);
      }
      return true;
    }

    case 'af12saresanglapis': {
      // Dramatic 3,300 m Badakhshan marble-and-granite cliffs plunging to the turquoise Kokcha River!
      const granite = 0x64748b;
      const marble = 0xe2e8f0;
      const darkRock = 0x334155;
      const lapis = 0x1d4ed8;
      const ultraLapis = 0x2563eb;
      const pyriteGold = 0xfacc15;
      const snow = 0xf8fafc;
      b.box(0, 0, 0, 12.6, 0.45, 10.8, darkRock);
      // Glacial turquoise Kokcha River torrent rushing through the canyon floor
      b.box(0, 0.43, 3.2, 12.2, 0.16, 3.6, 0x06b6d4, { emissive: 0x0284c7, emissiveIntensity: 0.35, opacity: 0.88 });
      b.box(0, 0.5, 2.2, 11.8, 0.12, 0.45, 0xe0f2fe, { opacity: 0.8 }); // White rapids foam
      // Towering sheer Badakhshan white-marble & grey-granite mountain cliffs
      b.box(-2.8, 0.45, -1.6, 6.6, 6.2, 5.4, marble);
      b.box(3.0, 0.45, -2.0, 5.8, 5.4, 4.8, granite);
      b.box(-2.6, 6.65, -2.2, 5.2, 2.1, 3.8, granite);
      b.box(-2.8, 8.75, -2.4, 3.6, 1.15, 2.6, snow); // Snow-capped Hindu Kush ridge
      b.box(3.2, 5.85, -2.4, 4.0, 1.45, 3.2, marble);
      b.box(3.2, 7.3, -2.5, 2.6, 0.85, 2.1, snow);
      // SHIMMERING ULTRAMARINE LAPIS LAZULI VEINS FLECKED WITH GOLDEN PYRITE cutting through the cliffs!
      b.box(-3.6, 2.2, 1.15, 2.8, 0.72, 0.35, ultraLapis, { emissive: 0x1d4ed8, emissiveIntensity: 0.85 });
      b.box(-1.6, 3.4, 1.15, 2.4, 0.68, 0.35, lapis, { emissive: 0x2563eb, emissiveIntensity: 0.85 });
      b.box(0.8, 4.1, 0.45, 2.6, 0.62, 0.35, ultraLapis, { emissive: 0x1d4ed8, emissiveIntensity: 0.8 });
      // Golden pyrite sparkles embedded inside the lapis seams
      for (const [gx, gy, gz] of [[-4.2, 2.45, 1.32], [-2.5, 2.3, 1.32], [-1.3, 3.6, 1.32], [1.2, 4.25, 0.62]]) {
        b.box(gx, gy, gz, 0.28, 0.28, 0.14, pyriteGold, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      // Ancient 6,500-year-old stone-terraced mine galleries & dark timber-framed cavern portals!
      b.box(-2.4, 2.65, 1.4, 2.4, 0.32, 1.2, 0x78716c); // Stone miner terrace
      b.box(-2.4, 2.97, 0.95, 1.25, 1.45, 0.55, 0x0f172a); // Upper mine cavern mouth
      b.box(-2.4, 4.42, 1.15, 1.5, 0.22, 0.35, 0x78350f); // Timber portal lintel
      b.box(2.4, 1.55, 0.65, 2.2, 0.3, 1.1, 0x78716c);
      b.box(2.4, 1.85, 0.3, 1.15, 1.35, 0.5, 0x0f172a); // Lower mine tunnel
      // Glowing stacked lapis lazuli ore blocks waiting on the stone terrace
      b.box(-3.3, 2.97, 1.55, 0.55, 0.48, 0.55, ultraLapis, { emissive: 0x2563eb, emissiveIntensity: 0.9 });
      b.box(3.3, 1.85, 0.85, 0.55, 0.48, 0.55, lapis, { emissive: 0x1d4ed8, emissiveIntensity: 0.9 });
      return true;
    }

    default:
      return false;
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(() => {
    window.location.reload();
  });
}
