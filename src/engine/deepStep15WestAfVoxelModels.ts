import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 15 Batch 1 — West Africa Sovereign Finale:
// Burkina Faso (+8), Sierra Leone (+8), Togo (+8), Guinea-Bissau (+8) = 32 unique models
export function buildDeepStep15WestAfVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇧🇫 BURKINA FASO (+8)
    // ==========================================
    case 'bf15monumentmartyrs': {
      // Ouaga 2000 red-earth & stepped stone circular ceremonial plaza
      b.box(0, 0, 0, 10.6, 0.85, 10.6, 0xb45309);
      b.box(0, 0.85, 0, 8.2, 0.45, 8.2, 0xe7e5e4);
      b.box(0, 1.3, 0, 6.2, 0.45, 6.2, 0xf5f5f4);
      b.box(0, 1.75, 0, 4.0, 0.5, 4.0, 0xd6d3d1);
      // Four shimmering reflective civic memorial pools framing the terrace corners
      b.corners(3.65, 0.85, 1.85, 0.28, 1.85, 0x0284c7, { opacity: 0.82 });
      // Central panoramic elevator core rising 55 m
      b.box(0, 2.25, 0, 1.55, 6.2, 1.55, 0xe2e8f0);
      b.box(0, 2.85, 0.8, 0.58, 5.1, 0.14, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(0, 2.85, -0.8, 0.58, 5.1, 0.14, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      // Twin soaring curved white modernist arcs cradling the golden calabash crown
      const arcSteps: [number, number, number][] = [
        [2.85, 1.75, 1.25],
        [2.55, 3.0, 1.25],
        [2.2, 4.25, 1.25],
        [1.85, 5.5, 1.25],
        [1.5, 6.75, 1.25],
        [1.18, 8.0, 1.15],
      ];
      for (const [ax, ay, ah] of arcSteps) {
        b.box(-ax, ay, 0, 0.72, ah, 0.92, 0xf8fafc);
        b.box(ax, ay, 0, 0.72, ah, 0.92, 0xf8fafc);
      }
      // Subtle perpendicular modernist buttress ribs
      for (const [az, ay, ah] of [
        [2.45, 1.75, 2.4],
        [1.85, 4.15, 2.4],
        [1.3, 6.55, 2.2],
      ]) {
        b.box(0, ay, az, 0.66, ah, 0.62, 0xe2e8f0);
        b.box(0, ay, -az, 0.66, ah, 0.62, 0xe2e8f0);
      }
      // Panoramic observation ring collar
      b.box(0, 8.45, 0, 3.25, 0.56, 3.25, 0xf1f5f9);
      b.box(0, 9.01, 0, 2.75, 0.48, 2.75, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 });
      // Iconic luminous golden calabash sphere crown & finial needle
      b.box(0, 9.49, 0, 2.35, 0.68, 2.35, 0xeab308, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 10.17, 0, 2.75, 1.08, 2.75, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(0, 11.25, 0, 2.0, 0.68, 2.0, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      b.box(0, 11.93, 0, 0.36, 1.55, 0.36, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
      // Burkinabé red-green-gold star flagpoles flanking the plaza
      for (const fx of [-3.6, 3.6]) {
        b.box(fx, 0.85, 3.6, 0.14, 3.1, 0.14, 0x94a3b8);
        b.box(fx + 0.42, 3.5, 3.6, 0.78, 0.34, 0.1, 0xdc2626);
        b.box(fx + 0.42, 3.16, 3.6, 0.78, 0.34, 0.1, 0x16a34a);
        b.box(fx + 0.42, 3.38, 3.68, 0.22, 0.22, 0.08, 0xfacc15);
      }
      return true;
    }

    case 'bf15cathedraleouaga': {
      // Sun-baked Ouagadougou red-earth courtyard & wide stone steps
      b.box(0, 0, 0.2, 10.4, 0.48, 9.2, 0xd6d3d1);
      b.box(0, 0.48, 2.6, 5.4, 0.34, 1.5, 0xe7e5e4);
      const banco = 0xb45309;
      const brickWarm = 0xc2410c;
      const brickLight = 0xd97706;
      const trim = 0xfef3c7;
      // Monumental clay-brick cathedral nave & buttressed side aisles
      b.box(0, 0.48, -1.0, 5.4, 3.65, 5.6, banco);
      b.box(0, 0.48, -1.0, 7.0, 2.15, 5.0, brickWarm);
      // Side clerestory arches & buttresses
      for (const nz of [-2.8, -1.4, 0.0, 1.2]) {
        b.box(-3.65, 0.48, nz, 0.45, 2.25, 0.45, brickLight);
        b.box(3.65, 0.48, nz, 0.45, 2.25, 0.45, brickLight);
        b.box(-2.75, 2.75, nz, 0.16, 0.85, 0.52, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.42 });
        b.box(2.75, 2.75, nz, 0.16, 0.85, 0.52, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.42 });
      }
      // Pitched terracotta-tinted sanctuary roof
      b.box(0, 4.13, -1.0, 5.6, 0.55, 5.7, 0x7c2d12);
      b.box(0, 4.68, -1.0, 4.0, 0.55, 5.5, 0x9a3412);
      b.box(0, 5.23, -1.0, 2.2, 0.48, 5.3, 0x7c2d12);
      // Iconic triple-arch Romanesque-Sahelian facade frontispiece
      b.box(0, 0.82, 1.85, 5.2, 3.7, 0.95, brickWarm);
      for (const px of [-1.45, 0.0, 1.45]) {
        b.box(px, 0.85, 2.34, 0.92, 1.85, 0.22, 0x451a03);
        b.box(px, 2.7, 2.34, 1.05, 0.24, 0.24, trim);
      }
      // Stepped triangular central gable & circular rose window
      b.box(0, 4.52, 1.9, 3.6, 0.72, 0.88, brickWarm);
      b.box(0, 5.24, 1.9, 2.2, 0.65, 0.82, banco);
      b.box(0, 5.89, 1.9, 1.0, 0.55, 0.75, brickLight);
      b.box(0, 3.35, 2.36, 1.15, 1.15, 0.16, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      b.box(0, 6.44, 1.9, 0.18, 0.9, 0.18, trim);
      b.box(0, 6.95, 1.9, 0.62, 0.16, 0.16, trim);
      // Asymmetric fortress-like twin bell towers (tall right belfry, shorter left tower)
      b.box(-3.25, 0.48, 1.8, 1.75, 4.5, 1.75, banco);
      b.box(-3.25, 4.98, 1.8, 1.95, 0.35, 1.95, trim);
      b.box(-3.25, 5.33, 1.8, 1.35, 1.1, 1.35, brickLight);
      b.box(3.25, 0.48, 1.8, 1.85, 5.5, 1.85, banco);
      b.box(3.25, 5.98, 1.8, 2.05, 0.35, 2.05, trim);
      b.box(3.25, 6.33, 1.8, 1.55, 1.65, 1.55, brickWarm);
      b.box(3.25, 6.8, 2.58, 0.62, 0.95, 0.16, 0x292524);
      b.box(3.25, 7.98, 1.8, 1.25, 0.8, 1.25, 0x7c2d12);
      b.box(3.25, 8.78, 1.8, 0.18, 0.85, 0.18, 0xfacc15);
      return true;
    }

    case 'bf15banimosques': {
      // Sun-drenched Sahelian desert sand & stepped ochre rocky ridge
      b.box(0, 0, 0.4, 10.8, 0.55, 9.2, 0xeab308);
      b.box(1.1, 0.55, -1.6, 8.4, 0.95, 4.8, 0xd97706);
      b.box(2.1, 1.5, -2.3, 6.2, 0.95, 3.2, 0xb45309);
      const adobe = 0xd97706;
      const clayLight = 0xf59e0b;
      const clayDark = 0x92400e;
      const wood = 0x451a03;
      // 1. Grand Friday Mosque of Bani in foreground left-center
      b.box(-1.85, 0.55, 1.45, 4.4, 2.15, 3.6, adobe);
      // Crenellated clay parapet pinnacles
      for (const px of [-3.7, -2.6, -1.5, -0.4, 0.1]) {
        b.box(px, 2.7, 3.15, 0.42, 0.55, 0.36, clayLight);
      }
      // Tall tapered central Sudano-Sahelian minaret studded with wooden torons
      b.box(-1.85, 2.7, 1.45, 2.05, 1.75, 2.05, adobe);
      b.box(-1.85, 4.45, 1.45, 1.5, 1.6, 1.5, clayLight);
      b.box(-1.85, 6.05, 1.45, 0.95, 1.15, 0.95, adobe);
      b.box(-1.85, 7.2, 1.45, 0.42, 0.65, 0.42, 0xfef3c7);
      for (const ty of [3.3, 4.1, 5.0, 5.8]) {
        b.box(-1.85, ty, 1.45, 2.55, 0.14, 0.14, wood);
        b.box(-1.85, ty, 1.45, 0.14, 0.14, 2.55, wood);
      }
      // 2-7. Six clustered miniature hilltop mud mosques stepping gracefully along the ridge
      const satellites: [number, number, number, number][] = [
        [2.6, 0.55, 1.9, 1.05],
        [-2.8, 1.5, -1.6, 0.95],
        [-0.4, 1.5, -1.1, 1.1],
        [2.2, 1.5, -0.7, 1.0],
        [0.8, 2.45, -2.6, 1.05],
        [3.4, 2.45, -2.3, 0.92],
      ];
      for (const [sx, sy, sz, sc] of satellites) {
        b.box(sx, sy, sz, 1.65 * sc, 1.2 * sc, 1.55 * sc, clayLight);
        b.box(sx, sy + 1.2 * sc, sz, 0.92 * sc, 1.15 * sc, 0.92 * sc, adobe);
        b.box(sx, sy + 2.35 * sc, sz, 0.46 * sc, 0.72 * sc, 0.46 * sc, clayDark);
        b.box(sx, sy + 1.65 * sc, sz, 1.35 * sc, 0.12, 0.12, wood);
      }
      // Dry Sahel thorny acacia tree on left desert edge
      b.box(-4.3, 0.55, -0.5, 0.24, 1.55, 0.24, wood);
      b.box(-4.3, 2.1, -0.5, 1.6, 0.42, 1.45, 0x65a30d);
      return true;
    }

    case 'bf15laongosculptures': {
      // Sunlit Plateau-Central savanna earth & massive exposed granite whaleback sheet
      b.box(0, 0, 0, 10.8, 0.92, 9.6, 0xca8a04);
      b.box(0, 0.92, -0.35, 8.8, 0.75, 7.2, 0xa8a29e);
      b.box(0, 1.67, -1.5, 6.6, 0.55, 4.2, 0x9ca3af);
      const granite = 0x9ca3af;
      const pinkGranite = 0xd6b5a5;
      const carvedDark = 0x44403c;
      const chiselGold = 0xd6d3d1;
      // Central monumental carved ancestral mask monolith boulder
      b.box(0, 1.67, 0.2, 3.3, 2.5, 2.55, pinkGranite);
      b.box(0, 4.17, 0.2, 2.75, 1.8, 2.2, granite);
      b.box(0, 5.97, 0.2, 1.9, 0.9, 1.7, pinkGranite);
      // Chiseled facial features: brow ridge, deep recessed eyes, bold nose, stylized mouth & cheek bands
      b.box(0, 5.15, 1.35, 2.2, 0.36, 0.28, chiselGold);
      b.box(-0.58, 4.55, 1.35, 0.54, 0.44, 0.22, carvedDark);
      b.box(0.58, 4.55, 1.35, 0.54, 0.44, 0.22, carvedDark);
      b.box(0, 3.55, 1.45, 0.44, 1.38, 0.34, chiselGold);
      b.box(0, 2.65, 1.38, 1.2, 0.34, 0.24, carvedDark);
      b.box(-1.1, 3.25, 1.32, 0.48, 0.18, 0.18, carvedDark);
      b.box(1.1, 3.25, 1.32, 0.48, 0.18, 0.18, carvedDark);
      // Left granite sculpture: carved arch-portal & stylized savanna hornbill crest
      b.box(-3.3, 1.67, -1.1, 0.85, 2.75, 1.2, granite);
      b.box(-1.95, 1.67, -1.1, 0.85, 2.75, 1.2, granite);
      b.box(-2.62, 4.42, -1.1, 2.4, 0.92, 1.25, pinkGranite);
      b.box(-2.62, 5.34, -1.1, 1.0, 0.82, 0.95, chiselGold);
      // Right granite sculpture: stepped spiral djembe drum monolith
      b.box(3.2, 1.67, -0.7, 2.1, 1.4, 1.95, granite);
      b.box(3.2, 3.07, -0.7, 1.35, 1.15, 1.35, carvedDark);
      b.box(3.2, 4.22, -0.7, 1.95, 1.2, 1.85, pinkGranite);
      // Foreground small carved stone tortoise & seated drummer boulders
      b.box(-2.3, 1.67, 2.55, 1.85, 0.95, 1.5, granite);
      b.box(-1.25, 1.95, 2.55, 0.62, 0.54, 0.62, pinkGranite);
      b.box(2.35, 1.67, 2.45, 1.55, 1.25, 1.45, pinkGranite);
      // Plateau-Central savanna acacia trees
      for (const [tx, tz] of [
        [4.2, 2.7],
        [-4.2, 2.4],
      ]) {
        b.box(tx, 0.92, tz, 0.28, 1.85, 0.28, 0x78350f);
        b.box(tx, 2.77, tz, 1.95, 0.55, 1.75, 0x4d7c0f);
      }
      return true;
    }

    case 'bf15fabedougou': {
      // Lush emerald Cascades sugarcane plain & warm red-earth path
      b.box(0, 0, 0, 10.8, 0.55, 9.6, 0x15803d);
      b.box(0, 0.55, 2.6, 3.2, 0.16, 3.6, 0xb45309);
      const band1 = 0xd6b07c;
      const band2 = 0xb45309;
      const band3 = 0xe7c697;
      const band4 = 0x9a3412;
      // Broad ancient Precambrian sandstone pedestal base
      b.box(0, 0.55, -0.5, 8.6, 0.95, 6.6, band2);
      // Helper-style layered mushroom/beehive sandstone domes (5 distinct cupolas)
      // 1. Tallest central Fabédougou stacked-ring dome
      b.box(0, 1.5, -0.8, 3.6, 0.85, 3.4, band1);
      b.box(0, 2.35, -0.8, 3.2, 0.78, 3.0, band2);
      b.box(0, 3.13, -0.8, 3.45, 0.82, 3.25, band3);
      b.box(0, 3.95, -0.8, 2.8, 0.78, 2.65, band1);
      b.box(0, 4.73, -0.8, 2.15, 0.75, 2.05, band4);
      b.box(0, 5.48, -0.8, 1.45, 0.65, 1.4, band3);
      // 2. Left bulbous beehive dome
      b.box(-2.85, 1.5, 0.25, 2.55, 0.85, 2.45, band3);
      b.box(-2.85, 2.35, 0.25, 2.25, 0.78, 2.15, band4);
      b.box(-2.85, 3.13, 0.25, 2.4, 0.8, 2.3, band1);
      b.box(-2.85, 3.93, 0.25, 1.65, 0.72, 1.6, band2);
      b.box(-2.85, 4.65, 0.25, 0.95, 0.45, 0.95, band3);
      // 3. Right twin-ring mushroom dome
      b.box(2.9, 1.5, 0.1, 2.6, 0.82, 2.5, band1);
      b.box(2.9, 2.32, 0.1, 2.15, 0.76, 2.1, band2);
      b.box(2.9, 3.08, 0.1, 2.45, 0.78, 2.35, band3);
      b.box(2.9, 3.86, 0.1, 1.5, 0.68, 1.45, band1);
      // 4. Rear left smaller cupola
      b.box(-2.3, 1.5, -2.55, 2.1, 1.35, 1.95, band2);
      b.box(-2.3, 2.85, -2.55, 1.6, 0.95, 1.5, band1);
      // 5. Rear right cupola
      b.box(2.25, 1.5, -2.6, 2.15, 1.45, 2.0, band4);
      b.box(2.25, 2.95, -2.6, 1.5, 0.9, 1.45, band3);
      // Lush mango & palm tufts sprouting at the base of the sandstone domes
      for (const [tx, tz] of [
        [-4.2, 2.4],
        [4.1, 2.3],
        [3.9, -2.8],
      ]) {
        b.box(tx, 0.55, tz, 0.3, 1.25, 0.3, 0x78350f);
        b.box(tx, 1.75, tz, 1.45, 0.95, 1.35, 0x22c55e);
      }
      return true;
    }

    case 'bf15bobogare': {
      // Bobo-Dioulasso gravel railbed, iron tracks & wide station platform
      b.box(0, 0, 0.3, 11.2, 0.48, 8.8, 0x78716c);
      b.box(0, 0.48, -1.25, 10.6, 0.42, 5.2, 0xe7e5e4);
      // Parallel steel railway tracks & wooden sleepers in foreground
      b.box(0, 0.52, 2.5, 10.8, 0.14, 0.18, 0x475569);
      b.box(0, 0.52, 3.55, 10.8, 0.14, 0.18, 0x475569);
      for (const sx of [-4.6, -3.4, -2.2, -1.0, 0.2, 1.4, 2.6, 3.8, 4.8]) {
        b.box(sx, 0.48, 3.02, 0.26, 0.12, 1.55, 0x78350f);
      }
      // Classic Abidjan-Ouagadougou green-and-gold locomotive & coach at the platform
      b.box(-2.4, 0.66, 3.02, 3.5, 1.25, 1.12, 0x15803d);
      b.box(-2.4, 1.32, 3.02, 3.56, 0.26, 1.16, 0xfacc15);
      b.box(-4.2, 0.95, 3.02, 0.22, 0.42, 0.42, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      b.box(2.0, 0.66, 3.02, 3.8, 1.2, 1.1, 0x166534);
      for (const wx of [0.7, 1.6, 2.5, 3.4]) {
        b.box(wx, 1.22, 3.58, 0.55, 0.42, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      const cream = 0xfef3c7;
      const ochre = 0xd97706;
      const terra = 0xb45309;
      // 1934 Neo-Sudanese Station main hall & symmetrical colonnaded wings
      b.box(0, 0.9, -1.65, 8.8, 2.45, 2.65, cream);
      b.box(0, 3.35, -1.65, 9.1, 0.34, 2.85, ochre);
      // Central grand projecting Neo-Sudanese pavilion & scalloped gable
      b.box(0, 0.9, -0.75, 3.5, 3.45, 1.8, cream);
      b.box(0, 4.35, -0.75, 2.45, 1.05, 1.65, ochre);
      b.box(0, 5.4, -0.75, 1.3, 0.65, 1.45, cream);
      // Station clock face on the central pavilion
      b.box(0, 4.65, 0.12, 0.72, 0.72, 0.14, 0xf8fafc, { emissive: 0xfde047, emissiveIntensity: 0.55 });
      // Rhythmic deeply recessed pointed station arches along the platform
      for (const ax of [-3.4, -2.35, -1.05, 0.0, 1.05, 2.35, 3.4]) {
        b.box(ax, 1.05, -0.25, 0.64, 1.55, 0.25, 0x451a03);
      }
      // Signature stepped Neo-Sudanese battlements & rooftop pinnacles
      for (const px of [-4.2, -3.2, -2.2, 2.2, 3.2, 4.2]) {
        b.box(px, 3.69, -0.45, 0.46, 0.62, 0.46, cream);
        b.box(px, 4.31, -0.45, 0.24, 0.34, 0.24, terra);
      }
      return true;
    }

    case 'bf15bazoulecrocs': {
      // Warm Sahelian laterite village shoreline & tranquil sacred crocodile pond
      b.box(0, 0, 0, 10.8, 0.92, 9.6, 0xb45309);
      b.box(0.8, 0.42, 1.1, 7.2, 0.56, 5.8, 0x0f766e);
      b.box(0.8, 0.96, 1.1, 6.8, 0.14, 5.4, 0x14b8a6, { opacity: 0.75 });
      // Elevated red-earth village shrine terrace & muddy basking spit
      b.box(0, 0.92, -3.1, 10.4, 0.48, 2.9, 0x9a3412);
      b.box(-2.4, 0.92, 1.8, 3.1, 0.32, 2.9, 0xd97706);
      // Three sculpted sacred Nile crocodiles (2 basking on shore, 1 gliding in water)
      const crocDark = 0x365314;
      const crocMid = 0x4d7c0f;
      // Crocodile 1 (basking prominently on sandy bank)
      b.box(-1.7, 1.24, 1.9, 1.55, 0.36, 0.66, crocMid);
      b.box(-0.65, 1.24, 1.9, 0.82, 0.28, 0.4, crocDark);
      b.box(-2.9, 1.24, 1.9, 1.1, 0.24, 0.3, crocDark);
      b.box(-1.5, 1.6, 1.9, 1.0, 0.14, 0.26, 0x65a30d);
      // Crocodile 2 (swimming silently in the turquoise pond)
      b.box(1.9, 1.0, 1.55, 1.45, 0.28, 0.58, crocDark);
      b.box(2.95, 1.0, 1.55, 0.76, 0.22, 0.36, crocMid);
      b.box(0.95, 1.0, 1.55, 0.95, 0.2, 0.26, crocDark);
      // Crocodile 3 (resting near far lily bank)
      b.box(1.1, 1.0, -0.5, 1.28, 0.26, 0.5, crocMid);
      b.box(0.2, 1.0, -0.5, 0.68, 0.2, 0.32, crocDark);
      // Monumental swollen-trunk Bazoulé savanna baobab shading the banks
      b.box(-3.6, 0.92, -1.9, 1.85, 3.1, 1.85, 0x78716c);
      b.box(-3.6, 4.02, -1.9, 1.38, 1.2, 1.38, 0x57534e);
      b.box(-4.35, 4.75, -1.7, 1.8, 0.72, 1.65, 0x15803d);
      b.box(-2.75, 4.95, -2.0, 1.9, 0.78, 1.75, 0x16a34a);
      b.box(-3.6, 5.35, -1.85, 2.5, 0.92, 2.25, 0x15803d);
      // Three traditional Mossi round thatched mud-brick shrine huts along the northern bank
      for (const [hx, hz, hs] of [
        [-0.35, -3.15, 1.08],
        [2.1, -3.05, 0.95],
        [4.05, -2.85, 0.82],
      ]) {
        b.box(hx, 1.4, hz, 1.85 * hs, 1.4 * hs, 1.85 * hs, 0xd6b07c);
        b.box(hx, 1.52, hz + 0.92 * hs, 0.5 * hs, 0.88 * hs, 0.14, 0x292524);
        b.box(hx, 1.4 + 1.4 * hs, hz, 2.25 * hs, 0.55 * hs, 2.25 * hs, 0xca8a04);
        b.box(hx, 1.4 + 1.95 * hs, hz, 1.5 * hs, 0.5 * hs, 1.5 * hs, 0xa16207);
        b.box(hx, 1.4 + 2.45 * hs, hz, 0.7 * hs, 0.4 * hs, 0.7 * hs, 0x78350f);
      }
      return true;
    }

    case 'bf15tiwegafurnaces': {
      // Kaya / Tiwêga iron-rich rust-laterite UNESCO metallurgical plateau
      b.box(0, 0, 0, 10.8, 0.95, 9.6, 0x9a3412);
      b.box(0, 0.95, -0.2, 9.2, 0.65, 7.8, 0xb45309);
      const furnaceClay = 0xd97706;
      const bakedClay = 0xc2410c;
      const slagDark = 0x292524;
      // Three iconic UNESCO natural-draft tapered conical clay blast-furnace chimneys
      const furnaces: [number, number, number][] = [
        [0.0, -0.35, 1.24],
        [-2.95, 0.65, 1.02],
        [2.85, 0.45, 0.98],
      ];
      for (const [fx, fz, sc] of furnaces) {
        b.box(fx, 1.6, fz, 2.25 * sc, 1.25 * sc, 2.25 * sc, bakedClay);
        b.box(fx, 1.6 + 1.25 * sc, fz, 1.75 * sc, 1.55 * sc, 1.75 * sc, furnaceClay);
        b.box(fx, 1.6 + 2.8 * sc, fz, 1.25 * sc, 1.35 * sc, 1.25 * sc, bakedClay);
        b.box(fx, 1.6 + 4.15 * sc, fz, 0.9 * sc, 0.55 * sc, 0.9 * sc, 0x78350f);
        b.box(fx, 1.85, fz + 1.14 * sc, 0.48 * sc, 0.44 * sc, 0.24, 0xf97316, {
          emissive: 0xea580c,
          emissiveIntensity: 0.95,
        });
        b.box(fx + 1.14 * sc, 1.85, fz, 0.24, 0.38 * sc, 0.44 * sc, 0xfb923c, {
          emissive: 0xea580c,
          emissiveIntensity: 0.85,
        });
        b.box(fx - 1.14 * sc, 1.85, fz, 0.24, 0.38 * sc, 0.44 * sc, 0xfb923c, {
          emissive: 0xea580c,
          emissiveIntensity: 0.85,
        });
      }
      // Dark ancient iron-slag mounds & crushed laterite ore heaps
      b.box(-1.6, 1.6, 2.85, 2.15, 0.85, 1.65, slagDark);
      b.box(-1.6, 2.45, 2.85, 1.3, 0.48, 1.1, 0x44403c);
      b.box(2.0, 1.6, 2.9, 2.2, 0.78, 1.6, slagDark);
      b.box(2.0, 2.38, 2.9, 1.35, 0.44, 1.0, 0x57534e);
      // Open-sided thatched blacksmith forge & ore-crushing shelter at rear
      b.box(-3.2, 1.6, -2.8, 0.24, 1.75, 0.24, 0x451a03);
      b.box(-1.2, 1.6, -2.8, 0.24, 1.75, 0.24, 0x451a03);
      b.box(-3.2, 1.6, -1.3, 0.24, 1.75, 0.24, 0x451a03);
      b.box(-1.2, 1.6, -1.3, 0.24, 1.75, 0.24, 0x451a03);
      b.box(-2.2, 3.35, -2.05, 2.65, 0.55, 2.05, 0xca8a04);
      b.box(-2.2, 3.9, -2.05, 1.75, 0.48, 1.4, 0xa16207);
      // Rear charcoal & laterite ore storage mound
      b.box(2.7, 1.6, -2.5, 2.35, 0.95, 1.9, 0x44403c);
      return true;
    }

    // ==========================================
    // 🇸🇱 SIERRA LEONE (+8)
    // ==========================================
    case 'sl15fourahbay': {
      // Cline Town coastal laterite bluff overlooking the blue Sierra Leone River estuary
      b.box(0, 0, 3.2, 10.8, 0.42, 2.6, 0x0284c7);
      b.box(0, 0.42, 3.15, 10.4, 0.1, 2.1, 0x38bdf8, { opacity: 0.68 });
      b.box(0, 0, -0.7, 10.8, 1.15, 6.2, 0x15803d);
      b.box(0, 1.15, -0.7, 9.2, 0.42, 5.2, 0x78716c);
      const laterite = 0x991b1b;
      const lateriteLight = 0xb91c1c;
      const stoneTrim = 0xe7e5e4;
      // Monumental 1848 Four-Story Rust-Red Laterite College Edifice
      b.box(0, 1.57, -0.9, 7.6, 4.95, 3.6, laterite);
      // Horizontal dressed stone cornice stringcourses dividing the 4 historic stories
      for (const cy of [2.75, 3.95, 5.15, 6.45]) {
        b.box(0, cy, -0.9, 7.82, 0.2, 3.82, stoneTrim);
      }
      // Symmetrical 5-bay arched academic windows across 4 floors
      for (const wx of [-2.8, -1.4, 0.0, 1.4, 2.8]) {
        for (const wy of [1.9, 3.08, 4.28, 5.48]) {
          b.box(wx, wy, 0.92, 0.62, 0.72, 0.16, 0x1e293b);
          b.box(wx, wy + 0.06, 0.98, 0.44, 0.52, 0.08, 0xfef08a, {
            emissive: 0xf59e0b,
            emissiveIntensity: wy > 4 ? 0.35 : 0.22,
          });
        }
      }
      // Classical central projecting academic portico & pediment
      b.box(0, 1.57, 1.25, 2.35, 1.25, 0.85, lateriteLight);
      b.box(0, 1.65, 1.68, 0.95, 1.08, 0.16, 0x451a03);
      b.box(0, 6.65, -0.9, 7.9, 0.52, 3.9, 0x475569);
      b.box(0, 7.17, -0.9, 6.3, 0.55, 2.8, 0x334155);
      // Central triangular attic gable over the 1848 main facade
      b.box(0, 6.65, 0.95, 2.6, 0.72, 0.45, lateriteLight);
      b.box(0, 7.37, 0.95, 1.45, 0.48, 0.42, stoneTrim);
      // Lush Freetown palm trees framing the Cline Town bluff
      for (const tx of [-4.4, 4.4]) {
        b.box(tx, 1.15, 1.2, 0.28, 2.4, 0.28, 0x78350f);
        b.box(tx, 3.55, 1.2, 1.65, 0.62, 1.65, 0x16a34a);
      }
      return true;
    }

    case 'sl15stgeorges': {
      // Historic George Street paved Freetown cathedral courtyard
      b.box(0, 0, 0.2, 10.4, 0.48, 9.2, 0x64748b);
      b.box(0, 0.48, 0.2, 9.2, 0.34, 7.8, 0xe7e5e4);
      const cream = 0xfef3c7;
      const trim = 0xd6b07c;
      const slate = 0x334155;
      // Main 1828 Gothic Revival Cathedral nave
      b.box(0, 0.82, -0.8, 4.8, 3.25, 5.4, cream);
      b.box(0, 4.07, -0.8, 5.1, 0.52, 5.6, slate);
      b.box(0, 4.59, -0.8, 3.6, 0.55, 5.4, 0x1e293b);
      b.box(0, 5.14, -0.8, 1.9, 0.48, 5.2, slate);
      // Side buttresses & warm amber lancet stained-glass windows
      for (const wz of [-2.6, -1.4, -0.2, 1.0]) {
        b.box(-2.45, 1.55, wz, 0.2, 1.65, 0.52, 0xfde047, { emissive: 0xd97706, emissiveIntensity: 0.48 });
        b.box(2.45, 1.55, wz, 0.2, 1.65, 0.52, 0xfde047, { emissive: 0xd97706, emissiveIntensity: 0.48 });
      }
      // Iconic square crenellated West Bell & Clock Tower of St. George's
      b.box(0, 0.82, 2.25, 2.55, 5.6, 2.35, cream);
      b.box(0, 3.55, 2.25, 2.75, 0.24, 2.55, trim);
      b.box(0, 6.42, 2.25, 2.78, 0.34, 2.58, trim);
      // Pointed West Portal entry arch
      b.box(0, 0.95, 3.45, 1.05, 1.65, 0.22, 0x451a03);
      // Glowing four-sided cathedral clock face
      b.box(0, 4.75, 3.45, 0.92, 0.92, 0.16, 0xf8fafc, { emissive: 0xfde047, emissiveIntensity: 0.6 });
      b.box(1.3, 4.75, 2.25, 0.16, 0.92, 0.92, 0xf8fafc, { emissive: 0xfde047, emissiveIntensity: 0.5 });
      b.box(-1.3, 4.75, 2.25, 0.16, 0.92, 0.92, 0xf8fafc, { emissive: 0xfde047, emissiveIntensity: 0.5 });
      // Crenellated Gothic battlements & 4 slender corner pinnacles atop the belfry
      for (const [px, pz] of [
        [-1.15, 1.2],
        [1.15, 1.2],
        [-1.15, 3.3],
        [1.15, 3.3],
      ]) {
        b.box(px, 6.76, pz, 0.48, 1.35, 0.48, cream);
        b.box(px, 8.11, pz, 0.26, 0.65, 0.26, trim);
      }
      // Central golden cross finial
      b.box(0, 6.76, 2.25, 0.2, 1.5, 0.2, 0xfacc15);
      b.box(0, 7.65, 2.25, 0.72, 0.18, 0.18, 0xfacc15);
      return true;
    }

    case 'sl15kingsyardgate': {
      // Historic central Freetown cobbled street & freedom threshold courtyard
      b.box(0, 0, 0, 10.8, 0.95, 9.2, 0x78716c);
      b.box(0, 0.95, 0, 3.6, 0.16, 8.8, 0xd6d3d1); // Ceremonial walkway through the gate
      const stone = 0x78350f;
      const stoneLight = 0x92400e;
      const dressed = 0xd6b07c;
      const plaque = 0xfef3c7;
      // Historic Connaught Yard flanking stone gatehouse wings behind the perimeter wall
      b.box(-3.45, 0.95, -2.35, 3.1, 2.55, 2.65, 0xe7e5e4);
      b.box(-3.45, 3.5, -2.35, 3.35, 0.55, 2.85, 0x9a3412);
      b.box(3.45, 0.95, -2.35, 3.1, 2.55, 2.65, 0xe7e5e4);
      b.box(3.45, 3.5, -2.35, 3.35, 0.55, 2.85, 0x9a3412);
      // Flanking 1817 compound perimeter walls with wrought-iron fence bays
      b.box(-3.75, 0.95, 0.4, 2.95, 2.35, 0.85, stone);
      b.box(3.75, 0.95, 0.4, 2.95, 2.35, 0.85, stone);
      b.box(-3.75, 3.3, 0.4, 3.1, 0.28, 0.98, dressed);
      b.box(3.75, 3.3, 0.4, 3.1, 0.28, 0.98, dressed);
      for (const fx of [-4.7, -4.15, -3.6, -3.05, 3.05, 3.6, 4.15, 4.7]) {
        b.box(fx, 3.58, 0.4, 0.1, 0.85, 0.1, 0x1e293b);
      }
      // Monumental central 1817 triumphal archway piers
      b.box(-1.7, 0.95, 0.4, 1.45, 4.0, 1.45, stoneLight);
      b.box(1.7, 0.95, 0.4, 1.45, 4.0, 1.45, stoneLight);
      b.box(-1.7, 0.95, 0.4, 1.65, 0.58, 1.65, dressed);
      b.box(1.7, 0.95, 0.4, 1.65, 0.58, 1.65, dressed);
      // Deep arched header & classical dressed-stone entablature
      b.box(0, 4.15, 0.4, 4.85, 1.0, 1.42, stoneLight);
      b.box(-0.95, 3.82, 0.4, 0.48, 0.48, 1.3, stone);
      b.box(0.95, 3.82, 0.4, 0.48, 0.48, 1.3, stone);
      b.box(0, 5.15, 0.4, 5.3, 0.38, 1.65, dressed);
      // Stepped classical triangular pediment housing the famous 1817 Royal Proclamation plaque
      b.box(0, 5.53, 0.4, 4.6, 0.86, 1.28, stone);
      b.box(0, 6.39, 0.4, 3.25, 0.72, 1.15, stoneLight);
      b.box(0, 7.11, 0.4, 1.8, 0.54, 1.05, dressed);
      b.box(0, 5.75, 1.08, 2.75, 0.68, 0.14, plaque, { emissive: 0xfde047, emissiveIntensity: 0.35 });
      // Decorative wrought-iron lantern suspended inside the open Freedom Gateway
      b.box(0, 3.7, 0.4, 0.12, 0.45, 0.12, 0x1e293b);
      b.box(0, 3.38, 0.4, 0.36, 0.4, 0.36, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Lush green Freetown palms standing near the courtyard
      for (const tx of [-3.9, 3.9]) {
        b.box(tx, 0.95, 2.75, 0.28, 2.8, 0.28, 0x78350f);
        b.box(tx, 3.75, 2.75, 1.8, 0.65, 1.8, 0x15803d);
      }
      return true;
    }

    case 'sl15tokehbeach': {
      // Crystal-clear turquoise Atlantic surf & powdery white Tokeh sand arc
      b.box(0, 0, 2.2, 11.2, 0.82, 4.8, 0x0284c7);
      b.box(0, 0.82, 1.85, 10.8, 0.14, 3.8, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0.86, 0.15, 11.0, 0.24, 1.45, 0xf8fafc, { opacity: 0.85 });
      b.box(0, 0, -1.7, 11.2, 1.12, 4.4, 0xfef3c7);
      // Steep lush emerald Lion Mountain peninsula slopes plunging straight to the shore
      b.box(-2.3, 1.12, -2.75, 6.4, 2.1, 2.8, 0x15803d);
      b.box(-2.85, 3.22, -2.95, 4.9, 1.85, 2.3, 0x166534);
      b.box(-3.2, 5.07, -3.1, 3.2, 1.35, 1.8, 0x14532d);
      b.box(2.9, 1.12, -2.85, 4.8, 1.65, 2.4, 0x16a34a);
      b.box(3.15, 2.77, -3.05, 3.2, 1.25, 1.8, 0x15803d);
      // Dark coastal granite headland boulder framing the left bay
      b.box(-4.6, 0.82, 0.85, 1.85, 1.35, 2.1, 0x57534e);
      // Warm terracotta-roofed Tokeh seaside pavilions nestled along the palm beach
      for (const [vx, vz] of [
        [1.75, -1.1],
        [3.65, -0.8],
        [-0.35, -1.45],
      ]) {
        b.box(vx, 1.12, vz, 1.5, 1.0, 1.3, 0xf8fafc);
        b.box(vx, 2.12, vz, 1.8, 0.48, 1.55, 0xc2410c);
        b.box(vx, 2.6, vz, 1.15, 0.36, 1.0, 0x9a3412);
      }
      // Leaning coconut palms framing the golden crescent
      for (const [px, pz, tilt] of [
        [-3.4, -0.45, 0.35],
        [-1.5, -0.85, 0.25],
        [0.65, -1.15, -0.2],
      ]) {
        b.box(px, 1.12, pz, 0.24, 1.35, 0.24, 0x78350f);
        b.box(px + tilt, 2.47, pz + 0.18, 0.22, 1.2, 0.22, 0x92400e);
        b.box(px + tilt * 1.6, 3.65, pz + 0.3, 1.7, 0.5, 1.6, 0x22c55e);
      }
      // Brightly painted Sierra Leone wooden fishing pirogues in turquoise shallows
      b.box(-1.6, 0.92, 2.1, 2.35, 0.34, 0.62, 0xdc2626);
      b.box(-1.6, 1.26, 2.1, 1.45, 0.16, 0.54, 0xfacc15);
      b.box(2.4, 0.92, 2.85, 2.15, 0.32, 0.56, 0x16a34a);
      b.box(2.4, 1.24, 2.85, 1.25, 0.16, 0.5, 0xf8fafc);
      return true;
    }

    case 'sl15capelighthouse': {
      // Rolling deep Atlantic ocean & white surf crashing around Aberdeen Point
      b.box(0, 0, 0, 10.8, 0.85, 9.8, 0x0369a1);
      b.box(0, 0.85, 0, 10.4, 0.14, 9.4, 0x0ea5e9, { opacity: 0.72 });
      // Dark volcanic basalt rocky headland jutting from the sea
      b.box(0, 0.85, -0.2, 7.2, 1.25, 6.6, 0x292524);
      b.box(0, 2.1, -0.35, 5.8, 0.85, 5.2, 0x44403c);
      b.box(-3.6, 0.85, 2.3, 2.1, 0.95, 1.9, 0x292524); // Atlantic wave-break rock shoal
      b.box(0, 0.96, 3.15, 5.0, 0.24, 0.9, 0xf8fafc, { opacity: 0.88 });
      // Iconic 1849 white-and-crimson striped Cape Sierra Leone Lighthouse shaft
      b.box(-0.65, 2.95, -0.45, 2.45, 1.35, 2.45, 0xf8fafc);
      b.box(-0.65, 4.3, -0.45, 2.08, 1.4, 2.08, 0xdc2626);
      b.box(-0.65, 5.7, -0.45, 1.82, 1.48, 1.82, 0xf8fafc);
      b.box(-0.65, 7.18, -0.45, 1.58, 1.3, 1.58, 0xdc2626);
      b.box(-0.65, 8.48, -0.45, 1.38, 1.0, 1.38, 0xf8fafc);
      // Black iron navigation gallery deck & luminous golden beacon glass lantern
      b.box(-0.65, 9.48, -0.45, 2.05, 0.3, 2.05, 0x1e293b);
      b.box(-0.65, 9.78, -0.45, 1.25, 1.1, 1.25, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.05 });
      // Crimson dome cupola & lightning spire
      b.box(-0.65, 10.88, -0.45, 1.42, 0.48, 1.42, 0xb91c1c);
      b.box(-0.65, 11.36, -0.45, 0.82, 0.4, 0.82, 0x991b1b);
      b.box(-0.65, 11.76, -0.45, 0.16, 0.75, 0.16, 0xe2e8f0);
      // Whitewashed lighthouse keeper's cottage & stone seawall beside the tower
      b.box(1.95, 2.95, 0.25, 2.35, 1.45, 2.15, 0xf1f5f9);
      b.box(1.95, 4.4, 0.25, 2.6, 0.48, 2.35, 0xb91c1c);
      b.box(1.95, 3.35, 1.36, 0.52, 0.62, 0.12, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      return true;
    }

    case 'sl15golarainforest': {
      // Rich mossy eastern highland forest floor & elevated rainforest hills
      b.box(0, 0, 0, 11.0, 0.92, 9.6, 0x14532d);
      b.box(0.5, 0.82, 0.5, 2.5, 0.2, 8.8, 0x0ea5e9, { opacity: 0.78 });
      // Stepping mossy highland ridge & rock overhang (habitat of white-necked picathartes)
      b.box(-3.2, 0.92, -2.4, 3.8, 2.1, 3.2, 0x57534e);
      b.box(-3.1, 3.02, -2.4, 3.5, 0.48, 2.9, 0x15803d);
      b.box(3.3, 0.92, -2.7, 3.4, 1.45, 2.8, 0x166534);
      // Three colossal 50 m buttress-rooted Upper Guinean emergent rainforest trees
      const giants: [number, number, number, number][] = [
        [-2.2, 0.6, 4.6, 0x15803d],
        [2.9, -1.6, 5.1, 0x166534],
        [-0.2, -2.5, 4.3, 0x22c55e],
      ];
      for (const [gx, gz, gh, leafColor] of giants) {
        b.box(gx, 0.92, gz, 1.75, 1.15, 0.56, 0x78350f);
        b.box(gx, 0.92, gz, 0.56, 1.15, 1.75, 0x78350f);
        b.box(gx, 0.92, gz, 0.78, gh, 0.78, 0x57534e);
        b.box(gx, 0.92 + gh, gz, 3.7, 1.1, 3.5, leafColor);
        b.box(gx, 2.02 + gh, gz, 2.65, 0.88, 2.5, 0x22c55e);
      }
      // Hanging emerald rainforest lianas
      for (const [vx, vz] of [
        [-1.1, 0.9],
        [2.0, -0.7],
        [3.6, -1.3],
      ]) {
        b.box(vx, 2.6, vz, 0.16, 2.6, 0.16, 0x4d7c0f);
      }
      // Rare West African pygmy hippo wading quietly beside the Gola stream
      b.box(2.15, 0.92, 2.15, 1.45, 0.78, 0.82, 0x292524);
      b.box(1.28, 1.12, 2.15, 0.56, 0.52, 0.6, 0x44403c);
      // Dense rainforest fern clusters & mossy stream boulders
      b.box(-3.6, 0.92, 2.75, 1.75, 1.05, 1.6, 0x16a34a);
      b.box(3.8, 0.92, 2.55, 1.8, 0.95, 1.65, 0x15803d);
      return true;
    }

    case 'sl15boclocktower': {
      // Bo civic roundabout & radiating Southern Province market avenues
      b.box(0, 0, 0, 10.8, 0.82, 10.8, 0x475569);
      b.box(0, 0.82, 0, 7.2, 0.42, 7.2, 0x16a34a);
      b.box(0, 1.24, 0, 5.0, 0.42, 5.0, 0xf8fafc);
      const cream = 0xf8fafc;
      const green = 0x15803d;
      const blue = 0x0284c7;
      // Arched lower civic pedestal base
      b.box(0, 1.66, 0, 3.3, 2.4, 3.3, cream);
      b.box(0, 1.78, 1.68, 1.2, 1.55, 0.16, 0x1e293b);
      b.box(0, 1.78, -1.68, 1.2, 1.55, 0.16, 0x1e293b);
      b.box(1.68, 1.78, 0, 0.16, 1.55, 1.2, 0x1e293b);
      b.box(-1.68, 1.78, 0, 0.16, 1.55, 1.2, 0x1e293b);
      // Sierra Leone national green-white-blue horizontal trim collar
      b.box(0, 4.06, 0, 3.65, 0.36, 3.65, green);
      b.box(0, 4.42, 0, 3.45, 0.28, 3.45, blue);
      // Tapered mid tower shaft
      b.box(0, 4.7, 0, 2.5, 2.55, 2.5, cream);
      // Upper four-faced illuminated civic clock chamber
      b.box(0, 7.25, 0, 2.85, 2.05, 2.85, cream);
      b.box(0, 7.72, 1.46, 1.25, 1.25, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0, 7.72, -1.46, 1.25, 1.25, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(1.46, 7.72, 0, 0.14, 1.25, 1.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(-1.46, 7.72, 0, 0.14, 1.25, 1.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Tropical cantilevered cornice & tiered green-and-gold pyramidal belfry cap
      b.box(0, 9.3, 0, 3.3, 0.36, 3.3, green);
      b.box(0, 9.66, 0, 2.4, 0.72, 2.4, green);
      b.box(0, 10.38, 0, 1.45, 0.65, 1.45, blue);
      b.box(0, 11.03, 0, 0.24, 1.2, 0.24, 0xfacc15);
      // Four decorative palms at roundabout corners
      b.corners(3.9, 0.82, 0.28, 2.25, 0.28, 0x78350f);
      b.corners(3.9, 3.07, 1.45, 0.62, 1.45, 0x22c55e);
      return true;
    }

    case 'sl15bonthesherbro': {
      // Tranquil turquoise Sherbro Island lagoon & golden sandy waterfront
      b.box(0, 0, 2.2, 11.0, 0.82, 4.9, 0x0d9488);
      b.box(0, 0.82, 2.2, 10.6, 0.14, 4.4, 0x2dd4bf, { opacity: 0.72 });
      b.box(0, 0, -1.8, 11.0, 1.15, 4.6, 0xeab308);
      b.box(0, 1.15, -2.0, 10.4, 0.32, 4.0, 0x15803d);
      // Historic weathered wooden Sherbro Island ferry wharf extending over the lagoon
      b.box(1.9, 1.32, 1.95, 1.75, 0.28, 4.4, 0x92400e);
      for (const pz of [0.6, 1.8, 3.0, 3.9]) {
        b.box(1.18, 0.4, pz, 0.24, 0.95, 0.24, 0x451a03);
        b.box(2.62, 0.4, pz, 0.24, 0.95, 0.24, 0x451a03);
      }
      // Wooden island river ferry moored alongside the Bonthe jetty
      b.box(3.75, 0.92, 2.65, 1.35, 0.46, 2.85, 0x1d4ed8);
      b.box(3.75, 1.38, 2.65, 1.12, 0.56, 1.55, 0xf8fafc);
      // Classic 19th-century Krio timber board-house with wrap-around veranda (left)
      b.box(-2.2, 1.47, -1.65, 3.6, 1.25, 2.7, 0xd6d3d1);
      b.box(-2.2, 2.72, -1.65, 3.9, 1.55, 3.0, 0xfef3c7);
      for (const vx of [-3.7, -2.75, -1.7, -0.75]) {
        b.box(vx, 2.8, -0.12, 0.2, 1.42, 0.2, 0x78350f);
      }
      b.box(-2.2, 3.0, -0.24, 3.05, 0.82, 0.16, 0x0f766e);
      b.box(-2.2, 4.27, -1.65, 4.3, 0.6, 3.4, 0x9a3412);
      b.box(-2.2, 4.87, -1.65, 2.85, 0.55, 2.15, 0x7c2d12);
      // Companion pastel-mint Bonthe customs house on right bank
      b.box(2.35, 1.47, -1.9, 2.85, 1.8, 2.3, 0xa7f3d0);
      b.box(2.35, 3.27, -1.9, 3.15, 0.52, 2.55, 0xb91c1c);
      b.box(2.35, 3.79, -1.9, 1.9, 0.44, 1.55, 0x991b1b);
      // Leafy Sherbro mango trees shading the car-free promenade
      for (const [mx, mz] of [
        [-4.35, -0.5],
        [0.35, -2.65],
      ]) {
        b.box(mx, 1.47, mz, 0.36, 1.5, 0.36, 0x78350f);
        b.box(mx, 2.95, mz, 1.95, 1.35, 1.85, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇹🇬 TOGO (+8)
    // ==========================================
    case 'tg15lomecathedral': {
      // Sunlit downtown Lomé paved cathedral forecourt
      b.box(0, 0, 0.3, 10.2, 0.48, 9.2, 0xd6d3d1);
      b.box(0, 0.48, 2.8, 5.2, 0.32, 1.4, 0xf5f5f4);
      const cream = 0xfef3c7;
      const terra = 0xc2410c;
      const roofRed = 0x9a3412;
      // Airy 1902 German Neo-Gothic nave
      b.box(0, 0.48, -1.0, 4.9, 3.55, 5.5, cream);
      b.box(0, 4.03, -1.0, 5.15, 0.52, 5.7, roofRed);
      b.box(0, 4.55, -1.0, 3.5, 0.62, 5.5, terra);
      b.box(0, 5.17, -1.0, 1.8, 0.55, 5.3, roofRed);
      // Pointed side lancet stained-glass windows
      for (const nz of [-2.7, -1.5, -0.3, 0.9]) {
        b.box(-2.48, 1.55, nz, 0.16, 1.75, 0.55, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
        b.box(2.48, 1.55, nz, 0.16, 1.75, 0.55, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      }
      // Central Neo-Gothic gable frontispiece, pointed portal & circular rose window
      b.box(0, 0.8, 1.85, 3.2, 4.1, 0.85, cream);
      b.box(0, 0.9, 2.3, 1.15, 1.85, 0.2, 0x451a03);
      b.box(0, 3.35, 2.32, 1.2, 1.2, 0.16, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(0, 4.9, 1.85, 2.3, 0.85, 0.78, terra);
      b.box(0, 5.75, 1.85, 1.15, 0.68, 0.72, cream);
      // Iconic twin slender cream-and-terracotta needle spires
      for (const tx of [-2.35, 2.35]) {
        b.box(tx, 0.48, 1.85, 1.65, 4.85, 1.65, cream);
        b.box(tx, 2.8, 1.85, 1.78, 0.24, 1.78, terra);
        b.box(tx, 5.33, 1.85, 1.78, 0.28, 1.78, terra);
        b.box(tx, 5.61, 1.85, 1.32, 1.55, 1.32, cream);
        b.box(tx, 6.05, 2.54, 0.48, 0.95, 0.14, 0x292524); // Louvered belfry opening
        // Tall slender Neo-Gothic needle spire
        b.box(tx, 7.16, 1.85, 1.18, 1.15, 1.18, terra);
        b.box(tx, 8.31, 1.85, 0.76, 1.25, 0.76, roofRed);
        b.box(tx, 9.56, 1.85, 0.36, 1.15, 0.36, terra);
        b.box(tx, 10.71, 1.85, 0.14, 0.75, 0.14, 0xfacc15);
      }
      return true;
    }

    case 'tg15palaislome': {
      // Lush 11-hectare Lomé seafront botanical park & ceremonial gravel approach
      b.box(0, 0, 0.3, 11.0, 0.5, 9.4, 0x15803d);
      b.box(0, 0.5, 2.5, 4.6, 0.18, 3.8, 0xe7e5e4);
      const white = 0xf8fafc;
      const trim = 0xe2e8f0;
      const crimson = 0xb91c1c;
      // Symmetrical 1905 Afro-German Governors' Palace main volume & breezy arcaded wings
      b.box(0, 0.5, -1.1, 8.6, 3.35, 3.6, white);
      // Ground & upper story rhythmic seafront loggia arches
      for (const ax of [-3.5, -2.5, -1.5, 1.5, 2.5, 3.5]) {
        b.box(ax, 0.85, 0.72, 0.62, 1.15, 0.24, 0x334155);
        b.box(ax, 2.35, 0.72, 0.62, 1.15, 0.24, 0x1e293b);
      }
      // Central projecting neoclassical pavilion
      b.box(0, 0.5, 0.2, 2.65, 3.65, 1.9, white);
      b.box(0, 2.45, 1.18, 1.65, 1.18, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Signature sweeping double-curved ceremonial horseshoe staircase
      b.box(-1.65, 0.5, 1.65, 1.1, 0.52, 1.45, trim);
      b.box(1.65, 0.5, 1.65, 1.1, 0.52, 1.45, trim);
      b.box(-1.2, 1.02, 1.35, 0.95, 0.52, 1.1, white);
      b.box(1.2, 1.02, 1.35, 0.95, 0.52, 1.1, white);
      b.box(0, 1.54, 1.25, 2.7, 0.36, 0.95, trim);
      // Vivid crimson-tiled pitched mansard roof & central dormer gable
      b.box(0, 3.85, -1.0, 9.0, 0.58, 4.1, crimson);
      b.box(0, 4.43, -1.0, 7.6, 0.65, 3.1, 0x991b1b);
      b.box(0, 5.08, -1.0, 5.8, 0.48, 2.1, crimson);
      b.box(0, 4.15, 0.85, 2.25, 0.95, 0.95, white);
      b.box(0, 5.1, 0.85, 1.45, 0.48, 0.85, crimson);
      // Tall royal palms lining Lomé's palace gardens
      for (const [px, pz] of [
        [-4.2, 2.8],
        [4.2, 2.8],
        [-4.4, -0.4],
        [4.4, -0.4],
      ]) {
        b.box(px, 0.5, pz, 0.24, 2.55, 0.24, 0x78350f);
        b.box(px, 3.05, pz, 1.45, 0.55, 1.45, 0x22c55e);
      }
      return true;
    }

    case 'tg15hotel2fevrier': {
      // Broad Place de l'Indépendance terraced plaza & turquoise resort pool
      b.box(0, 0, 0, 10.6, 0.52, 9.6, 0xd6d3d1);
      b.box(0, 0.52, 3.1, 5.2, 0.16, 1.85, 0x06b6d4, { opacity: 0.82 });
      // Wide modernist 2-story diplomatic conference podium
      b.box(0, 0.52, -0.35, 8.2, 1.45, 4.8, 0xf1f5f9);
      b.box(0, 0.95, 2.08, 6.8, 0.72, 0.14, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.35 });
      const towerWhite = 0xf8fafc;
      const glassBlue = 0x0ea5e9;
      // Iconic soaring 102 m (35-story) sculptural winged concrete skyscraper shaft
      b.box(0, 1.97, -0.65, 3.4, 8.2, 2.25, towerWhite);
      // Flanking sculptural vertical white architectural wing fins
      b.box(-2.05, 1.97, -0.65, 0.75, 7.6, 1.65, 0xe2e8f0);
      b.box(2.05, 1.97, -0.65, 0.75, 7.6, 1.65, 0xe2e8f0);
      // Rhythmic horizontal sky-blue reflective glass floor ribbons (representing 35 stories)
      for (const fy of [2.6, 3.5, 4.4, 5.3, 6.2, 7.1, 8.0, 8.9]) {
        b.box(0, fy, 0.52, 3.15, 0.44, 0.14, glassBlue, { emissive: 0x0284c7, emissiveIntensity: 0.42 });
        b.box(0, fy, -1.82, 3.15, 0.44, 0.14, glassBlue, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      }
      // Panoramic penthouse summit crown & aviation spire
      b.box(0, 10.17, -0.65, 3.75, 0.58, 2.55, towerWhite);
      b.box(0, 10.75, -0.65, 2.55, 0.65, 1.85, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.48 });
      b.box(0, 11.4, -0.65, 1.85, 0.42, 1.45, 0xcbd5e1);
      b.box(0, 11.82, -0.65, 0.2, 1.35, 0.2, 0x94a3b8);
      b.box(0, 13.17, -0.65, 0.28, 0.28, 0.28, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 1.0 });
      // Togolese green-yellow-red flagpoles on the plaza
      for (const fx of [-3.7, 3.7]) {
        b.box(fx, 0.52, 3.4, 0.12, 2.6, 0.12, 0x94a3b8);
        b.box(fx + 0.35, 2.75, 3.4, 0.68, 0.24, 0.08, 0x15803d);
        b.box(fx + 0.35, 2.51, 3.4, 0.68, 0.24, 0.08, 0xfacc15);
      }
      return true;
    }

    case 'tg15chateauvial': {
      // Steep lush emerald Mount Kloto cloud-forest peak rising in forested terraces
      b.box(0, 0, 0, 10.8, 0.85, 9.6, 0x166534);
      b.box(0, 0.85, -0.2, 8.8, 1.15, 7.6, 0x15803d);
      b.box(0, 2.0, -0.3, 6.8, 0.95, 5.8, 0x44403c); // Exposed Kloto granite summit terrace
      const granite = 0x9ca3af;
      const stoneDark = 0x64748b;
      const roofRed = 0xb91c1c;
      // 1940s stone highland manor house of Château Vial
      b.box(0, 2.95, -0.45, 4.6, 2.45, 2.85, granite);
      b.box(0, 5.4, -0.45, 4.9, 0.55, 3.15, roofRed);
      b.box(0, 5.95, -0.45, 3.4, 0.52, 2.05, 0x991b1b);
      // Warm arched chateau windows overlooking Kpalimé valley
      for (const wx of [-1.2, 0.0, 1.2]) {
        b.box(wx, 3.55, 1.0, 0.62, 0.95, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Twin cylindrical granite corner fairytale turrets with conical crimson spires
      for (const tx of [-2.45, 2.45]) {
        b.box(tx, 2.95, 0.55, 1.45, 3.35, 1.45, stoneDark);
        b.box(tx, 5.15, 1.3, 0.45, 0.65, 0.14, 0xfde047, { emissive: 0xd97706, emissiveIntensity: 0.5 });
        b.box(tx, 6.3, 0.55, 1.72, 0.55, 1.72, roofRed);
        b.box(tx, 6.85, 0.55, 1.15, 0.65, 1.15, 0x991b1b);
        b.box(tx, 7.5, 0.55, 0.55, 0.55, 0.55, roofRed);
      }
      // Cloud-forest trees & fluttering vibrant Kouma-Konda butterflies (gold/cyan accents)
      for (const [fx, fy, fz] of [
        [-3.8, 0.85, 2.6],
        [3.8, 0.85, 2.4],
        [-3.6, 2.0, -2.5],
        [3.6, 2.0, -2.4],
      ]) {
        b.box(fx, fy, fz, 0.28, 1.55, 0.28, 0x78350f);
        b.box(fx, fy + 1.55, fz, 1.65, 0.95, 1.55, 0x22c55e);
      }
      b.box(-1.8, 4.6, 2.4, 0.34, 0.24, 0.14, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      b.box(1.9, 5.1, 2.1, 0.34, 0.24, 0.14, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.6 });
      return true;
    }

    case 'tg15kaminaatakpame': {
      // Rolling emerald Seven Hills terrain of Atakpamé
      b.box(0, 0, 0, 11.0, 0.95, 9.6, 0x15803d);
      b.box(-1.5, 0.95, -0.8, 7.0, 1.15, 6.6, 0x16a34a);
      b.box(2.6, 0.95, 0.9, 4.8, 0.85, 5.2, 0x4d7c0f);
      // 1914 Kamina Stone & Brick Turbine Powerhouse Ruins (left hilltop)
      const brick = 0x9a3412;
      const concrete = 0x94a3b8;
      b.box(-2.2, 2.1, -0.8, 4.1, 2.15, 2.9, brick);
      b.box(-2.2, 2.1, -0.8, 3.4, 1.75, 2.2, 0x44403c);
      for (const ax of [-3.3, -2.2, -1.1]) {
        b.box(ax, 2.28, 0.68, 0.58, 1.15, 0.18, 0x1c1917);
      }
      b.box(-3.8, 4.25, -0.8, 0.82, 1.35, 0.82, 0x78716c);
      // Massive historic concrete mast anchor blocks
      for (const [ax, az] of [
        [2.35, 0.9],
        [0.45, 2.7],
        [4.2, 2.7],
        [2.35, -1.7],
      ]) {
        b.box(ax, 1.8, az, 1.05, 0.85, 1.05, concrete);
      }
      // Tall commemorative open-lattice steel transcontinental wireless radio mast
      const steel = 0x64748b;
      b.box(2.35, 2.65, 0.9, 1.48, 2.0, 1.48, steel);
      b.box(2.35, 4.65, 0.9, 1.05, 2.3, 1.05, 0x94a3b8);
      b.box(2.35, 6.95, 0.9, 0.68, 2.4, 0.68, steel);
      b.box(2.35, 9.35, 0.9, 0.36, 1.9, 0.36, 0xcbd5e1);
      // Horizontal wireless antenna cross-arms & pulsing amber radio beacon
      b.box(2.35, 8.5, 0.9, 2.7, 0.18, 0.18, 0xe2e8f0);
      b.box(2.35, 10.0, 0.9, 1.85, 0.18, 0.18, 0xe2e8f0);
      b.box(2.35, 11.25, 0.9, 0.36, 0.36, 0.36, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      return true;
    }

    case 'tg15sokodemosque': {
      // Sunlit Kotokoli ceremonial esplanade & red-earth Central Togo square
      b.box(0, 0, 0.2, 10.6, 0.5, 9.2, 0xd97706);
      b.box(0, 0.5, 0.1, 8.8, 0.36, 7.4, 0xf5f5f4);
      const white = 0xf8fafc;
      const emerald = 0x15803d;
      const gold = 0xfacc15;
      // Main crisp white domed prayer hall of Sokodé Great Mosque
      b.box(0, 0.86, -0.65, 5.8, 2.85, 4.4, white);
      b.box(0, 3.71, -0.65, 6.1, 0.36, 4.7, emerald);
      // Rhythmic emerald-framed arched arcade openings along front facade
      for (const ax of [-2.0, -1.0, 0.0, 1.0, 2.0]) {
        b.box(ax, 1.15, 1.58, 0.62, 1.55, 0.16, 0x064e3b);
        b.box(ax, 2.9, 1.58, 0.45, 0.45, 0.14, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.42 });
      }
      // Grand central ribbed emerald-green dome crowned by a golden crescent finial
      b.box(0, 4.07, -0.65, 3.25, 0.65, 3.25, white);
      b.box(0, 4.72, -0.65, 2.65, 0.95, 2.65, emerald);
      b.box(0, 5.67, -0.65, 1.75, 0.72, 1.75, 0x16a34a);
      b.box(0, 6.39, -0.65, 0.85, 0.42, 0.85, emerald);
      b.box(0, 6.81, -0.65, 0.18, 0.88, 0.18, gold);
      // Twin tall slender white-and-emerald minarets flanking the sanctuary
      for (const mx of [-3.45, 3.45]) {
        b.box(mx, 0.86, 1.05, 1.25, 3.25, 1.25, white);
        b.box(mx, 4.11, 1.05, 1.48, 0.28, 1.48, emerald);
        b.box(mx, 4.39, 1.05, 0.96, 2.15, 0.96, white);
        b.box(mx, 6.54, 1.05, 1.15, 0.26, 1.15, emerald);
        b.box(mx, 6.8, 1.05, 0.68, 0.95, 0.68, 0x16a34a);
        b.box(mx, 7.75, 1.05, 0.14, 0.68, 0.14, gold);
      }
      // Shady Kotokoli neem trees bordering the festival square
      for (const tx of [-4.2, 4.2]) {
        b.box(tx, 0.5, 2.8, 0.28, 1.45, 0.28, 0x78350f);
        b.box(tx, 1.95, 2.8, 1.55, 1.05, 1.5, 0x16a34a);
      }
      return true;
    }

    case 'tg15faillealedjo': {
      // Dramatic Atakora mountain roadbed & National Route 1 asphalt pass
      b.box(0, 0, 0, 10.8, 0.55, 9.6, 0x57534e);
      b.box(0, 0.55, 0, 2.55, 0.16, 9.4, 0x1e293b); // Route Nationale 1 highway
      for (const dz of [-3.6, -1.8, 0.0, 1.8, 3.6]) {
        b.box(0, 0.72, dz, 0.18, 0.06, 0.85, 0xf8fafc); // Road centerline stripes
      }
      // Tiny red highland travel vehicle threading the dramatic Alédjo rift pass
      b.box(0.45, 0.72, 2.2, 0.62, 0.42, 1.15, 0xdc2626);
      b.box(0.45, 1.14, 2.1, 0.52, 0.28, 0.62, 0x38bdf8);
      // Towering sheer left & right Atakora quartzite cliff walls slicing vertically
      const cliffDark = 0x44403c;
      const cliffRust = 0x9a3412;
      const cliffOchre = 0xb45309;
      // Left massive sheer cliff wall
      b.box(-3.25, 0.55, -0.2, 3.9, 2.4, 7.6, cliffDark);
      b.box(-3.35, 2.95, -0.25, 3.7, 2.35, 7.0, cliffRust);
      b.box(-3.5, 5.3, -0.3, 3.3, 1.75, 6.2, cliffOchre);
      // Right massive sheer cliff wall
      b.box(3.25, 0.55, 0.1, 3.9, 2.6, 7.4, cliffRust);
      b.box(3.35, 3.15, 0.05, 3.65, 2.35, 6.8, cliffDark);
      b.box(3.55, 5.5, 0.0, 3.2, 1.65, 6.0, cliffOchre);
      // Lush highland forest crowns & hanging emerald vines draping the canyon walls
      b.box(-3.55, 7.05, -0.3, 3.5, 0.85, 6.4, 0x15803d);
      b.box(3.55, 7.15, 0.0, 3.4, 0.85, 6.2, 0x16a34a);
      for (const [vx, vz] of [
        [-1.35, -1.6],
        [-1.35, 1.2],
        [1.35, -0.8],
        [1.35, 1.9],
      ]) {
        b.box(vx, 3.8, vz, 0.22, 3.1, 0.32, 0x22c55e);
      }
      return true;
    }

    case 'tg15nokcaves': {
      // Sun-drenched northern Savanes golden valley floor
      b.box(0, 0, 1.2, 10.8, 0.55, 7.2, 0xca8a04);
      // Rugged terraced sandstone escarpment rising steeply at the rear
      const rockDark = 0x7c2d12;
      const rockMid = 0x9a3412;
      const rockLight = 0xb45309;
      b.box(0, 0.55, -0.85, 9.8, 1.65, 5.4, rockMid); // Lower cliff ledge terrace
      b.box(0, 2.2, -2.55, 9.6, 3.1, 2.2, rockDark); // Deep recessed rear cave wall
      // Dramatic overhanging sandstone roof canopy sheltering the cliff caves
      b.box(0, 5.3, -1.15, 10.0, 1.45, 5.0, rockLight);
      b.box(0, 6.75, -1.5, 8.8, 0.95, 4.2, rockMid);
      b.box(0, 7.7, -1.8, 7.8, 0.45, 3.4, 0x4d7c0f); // Savanes plateau grass rim
      // Seven cylindrical honey-clay Moba refuge granaries tucked neatly inside the overhang
      const clay = 0xeab308;
      const clayLight = 0xfef3c7;
      const granaries: [number, number, number][] = [
        [-3.3, -0.65, 1.15],
        [-2.05, -0.95, 1.35],
        [-0.75, -0.55, 1.25],
        [0.6, -0.9, 1.42],
        [1.95, -0.6, 1.28],
        [3.2, -0.85, 1.18],
        [-1.35, 0.65, 0.92],
      ];
      for (const [gx, gz, gh] of granaries) {
        b.box(gx, 2.2, gz, 1.02, gh * 1.65, 1.02, clay);
        b.box(gx, 2.2 + gh * 1.65, gz, 0.78, 0.42, 0.78, clayLight);
        b.box(gx, 2.2 + gh * 0.9, gz + 0.52, 0.34, 0.34, 0.1, 0x292524); // Small grain port
      }
      // Wooden forked Moba access ladder leaning up to the granary cave ledge
      b.box(1.2, 0.55, 2.15, 0.14, 1.85, 0.14, 0x451a03);
      b.box(1.75, 0.55, 2.15, 0.14, 1.85, 0.14, 0x451a03);
      for (const ry of [0.95, 1.45, 1.95]) {
        b.box(1.48, ry, 2.15, 0.65, 0.1, 0.1, 0x78350f);
      }
      return true;
    }

    // ==========================================
    // 🇬🇼 GUINEA-BISSAU (+8)
    // ==========================================
    case 'gw15bissaucathedral': {
      // Palm-lined Avenida Amílcar Cabral esplanade in central Bissau
      b.box(0, 0, 0.2, 10.4, 0.48, 9.2, 0xd6d3d1);
      b.box(0, 0.48, 2.75, 5.2, 0.32, 1.4, 0xf5f5f4);
      const cream = 0xfef3c7;
      const ochre = 0xd97706;
      const tileRoof = 0xb45309;
      // 1950 Lusophone Neo-Romanesque Cathedral nave
      b.box(0, 0.48, -0.9, 5.2, 3.4, 5.4, cream);
      b.box(0, 3.88, -0.9, 5.45, 0.52, 5.6, tileRoof);
      b.box(0, 4.4, -0.9, 3.8, 0.52, 5.4, 0x9a3412);
      // Central Neo-Romanesque arched portal, circular rose window & stepped cross gable
      b.box(0, 0.8, 1.8, 3.4, 3.85, 0.9, cream);
      b.box(0, 0.9, 2.28, 1.25, 1.75, 0.2, 0x451a03);
      b.box(0, 3.2, 2.28, 1.15, 1.15, 0.16, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.48 });
      b.box(0, 4.65, 1.8, 2.35, 0.68, 0.82, ochre);
      b.box(0, 5.33, 1.8, 1.15, 0.48, 0.75, cream);
      // South bell tower (right)
      b.box(2.45, 0.48, 1.8, 1.75, 5.4, 1.75, cream);
      b.box(2.45, 5.88, 1.8, 1.92, 0.32, 1.92, ochre);
      b.box(2.45, 6.2, 1.8, 1.35, 1.1, 1.35, tileRoof);
      b.box(2.45, 7.3, 1.8, 0.16, 0.85, 0.16, 0xfacc15);
      // Iconic taller North Bell Tower (left) doubling as Bissau's working Maritime Lighthouse!
      b.box(-2.45, 0.48, 1.8, 1.82, 6.35, 1.82, cream);
      b.box(-2.45, 3.4, 1.8, 1.96, 0.24, 1.96, ochre);
      b.box(-2.45, 6.83, 1.8, 2.02, 0.34, 2.02, ochre);
      // Glowing emerald-and-gold maritime lighthouse lantern crown
      b.box(-2.45, 7.17, 1.8, 1.25, 1.15, 1.25, 0x4ade80, { emissive: 0x16a34a, emissiveIntensity: 1.05 });
      b.box(-2.45, 8.32, 1.8, 1.35, 0.42, 1.35, tileRoof);
      b.box(-2.45, 8.74, 1.8, 0.18, 0.82, 0.18, 0xfef08a);
      // Tropical palms along Avenida Amílcar Cabral
      for (const tx of [-4.2, 4.2]) {
        b.box(tx, 0.48, 2.6, 0.24, 2.4, 0.24, 0x78350f);
        b.box(tx, 2.88, 2.6, 1.45, 0.55, 1.45, 0x16a34a);
      }
      return true;
    }

    case 'gw15palaciobissau': {
      // Sunlit Praça dos Heróis Nacionais ceremonial plaza
      b.box(0, 0, 0.3, 11.0, 0.48, 9.2, 0xd6d3d1);
      b.box(0, 0.48, 1.65, 6.8, 0.34, 2.8, 0xf5f5f4);
      const rose = 0xfda4af;
      const roseDeep = 0xf43f5e;
      const white = 0xf8fafc;
      // Restored symmetrical rose-pink neoclassical Presidential Palace of Bissau
      b.box(0, 0.48, -1.1, 8.8, 3.35, 3.6, rose);
      b.box(0, 3.83, -1.1, 9.1, 0.38, 3.85, white); // White neoclassical roofline balustrade
      // Rhythmic glowing arched palace windows on both wings
      for (const wx of [-3.5, -2.55, -1.6, 1.6, 2.55, 3.5]) {
        b.box(wx, 1.15, 0.72, 0.56, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.35 });
        b.box(wx, 2.48, 0.72, 0.56, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.42 });
      }
      // Grand white neoclassical portico columns & projecting triangular pediment
      b.box(0, 0.82, 1.05, 3.3, 0.42, 1.35, white);
      for (const cx of [-1.25, -0.42, 0.42, 1.25]) {
        b.box(cx, 1.24, 1.55, 0.28, 2.65, 0.28, white);
      }
      b.box(0, 3.89, 1.15, 3.55, 0.42, 1.55, white);
      b.box(0, 4.31, 1.15, 2.85, 0.58, 1.3, roseDeep);
      b.box(0, 4.89, 1.15, 1.65, 0.48, 1.15, white);
      // Terracotta pitched upper palace roof & central civic dome lantern
      b.box(0, 4.21, -1.1, 7.6, 0.62, 2.9, 0x9a3412);
      b.box(0, 4.83, -1.1, 2.2, 0.72, 2.2, white);
      b.box(0, 5.55, -1.1, 1.3, 0.52, 1.3, roseDeep);
      // Guinea-Bissau red-gold-green flagpoles & tall royal palms on the square
      for (const fx of [-3.8, 3.8]) {
        b.box(fx, 0.48, 3.3, 0.14, 3.2, 0.14, 0x94a3b8);
        b.box(fx + 0.2, 3.05, 3.3, 0.3, 0.56, 0.1, 0xdc2626);
        b.box(fx + 0.56, 3.33, 3.3, 0.48, 0.28, 0.1, 0xfacc15);
        b.box(fx + 0.56, 3.05, 3.3, 0.48, 0.28, 0.1, 0x16a34a);
      }
      return true;
    }

    case 'gw15pidjiguiti': {
      // Historic Geba River blue-teal port water & massive stone Pidjiguiti harbor quay
      b.box(0, 0, 2.6, 10.8, 0.85, 3.9, 0x0369a1);
      b.box(0, 0.85, 2.6, 10.4, 0.14, 3.4, 0x0ea5e9, { opacity: 0.72 });
      b.box(0, 0, -1.45, 10.8, 1.35, 5.6, 0x78716c);
      b.box(0, 1.35, -1.45, 9.8, 0.34, 5.0, 0xd6d3d1);
      // Historic Bissau port cargo warehouse silhouette at far left rear of the quay
      b.box(-3.65, 1.69, -2.6, 2.65, 1.65, 2.25, 0xe2e8f0);
      b.box(-3.65, 3.34, -2.6, 2.9, 0.45, 2.45, 0x9a3412);
      // Moored wooden harbor fishing boat alongside the Bissau dock
      b.box(3.15, 0.95, 2.85, 2.45, 0.42, 0.78, 0x78350f);
      b.box(3.15, 1.37, 2.85, 1.0, 0.36, 0.64, 0xfacc15);
      // Stepped memorial plinth honoring the August 3, 1959 dockworkers
      b.box(0.2, 1.69, -1.1, 5.6, 0.65, 4.2, 0xb45309);
      b.box(0.2, 2.34, -1.1, 4.3, 0.72, 3.25, 0xe7e5e4);
      b.box(0.2, 3.06, -1.1, 3.05, 0.78, 2.45, 0x44403c);
      // Crimson-and-gold August 3 commemorative inscription plaque on plinth face
      b.box(0.2, 2.78, 0.56, 2.05, 0.72, 0.16, 0xdc2626);
      b.box(0.2, 2.98, 0.66, 1.55, 0.24, 0.08, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Monumental Sculpted Charcoal-Black Clenched Fist rising boldly skyward!
      const fist = 0x1c1917;
      const fistHighlight = 0x292524;
      b.box(0.2, 3.84, -1.1, 1.75, 2.25, 1.65, fist);
      b.box(0.2, 6.09, -1.1, 2.6, 2.35, 1.95, fistHighlight);
      for (const fx of [-0.66, -0.1, 0.46, 1.02]) {
        b.box(fx, 7.1, -0.06, 0.46, 1.25, 0.5, fist);
      }
      b.box(0.25, 6.28, 0.08, 1.75, 0.62, 0.5, fistHighlight);
      // Harbor bollards along the stone quay edge
      for (const bx of [-3.6, -1.8, 1.8, 3.6]) {
        b.box(bx, 1.69, 0.95, 0.36, 0.44, 0.36, 0x334155);
      }
      return true;
    }

    case 'gw15bubaque': {
      // Crystal turquoise Bijagós ocean bay & sweeping powdery golden Bruce Beach
      b.box(0, 0, 2.1, 11.0, 0.82, 5.1, 0x0284c7);
      b.box(0, 0.82, 2.0, 10.6, 0.14, 4.5, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0, -1.8, 11.0, 1.15, 4.6, 0xfef08a);
      b.box(0, 1.15, -2.65, 10.6, 0.85, 2.8, 0x15803d);
      b.box(-2.2, 2.0, -3.1, 5.8, 0.75, 1.9, 0x166534);
      // Wooden Bubaque Island ferry jetty extending into the turquoise bay
      b.box(2.35, 1.28, 1.75, 1.45, 0.24, 4.6, 0x92400e);
      for (const pz of [0.4, 1.6, 2.8, 3.8]) {
        b.box(1.78, 0.38, pz, 0.22, 0.92, 0.22, 0x451a03);
        b.box(2.92, 0.38, pz, 0.22, 0.92, 0.22, 0x451a03);
      }
      // Colorful blue-and-yellow Bijagós wooden island ferry arriving at the pier
      b.box(0.05, 0.92, 2.95, 2.75, 0.42, 0.86, 0x1d4ed8);
      b.box(0.05, 1.34, 2.95, 1.65, 0.45, 0.72, 0xfacc15);
      b.box(0.05, 1.79, 2.95, 1.2, 0.16, 0.65, 0xf8fafc);
      // Three cozy round thatched Bijagó eco-bungalows overlooking Bruce Beach
      for (const [bx, bz, bs] of [
        [-3.05, -1.35, 1.08],
        [-0.65, -1.7, 0.96],
        [3.65, -1.55, 0.88],
      ]) {
        b.box(bx, 1.15, bz, 1.8 * bs, 1.3 * bs, 1.8 * bs, 0xfef3c7);
        b.box(bx, 1.32, bz + 0.9 * bs, 0.5 * bs, 0.82 * bs, 0.14, 0x78350f);
        b.box(bx, 1.15 + 1.3 * bs, bz, 2.3 * bs, 0.58 * bs, 2.3 * bs, 0xca8a04);
        b.box(bx, 1.15 + 1.88 * bs, bz, 1.5 * bs, 0.52 * bs, 1.5 * bs, 0xa16207);
        b.box(bx, 1.15 + 2.4 * bs, bz, 0.68 * bs, 0.42 * bs, 0.68 * bs, 0x78350f);
      }
      // Swaying tropical coconut palms along Bruce Palm Beach
      for (const [px, pz] of [
        [-4.4, -0.5],
        [-1.8, -2.55],
        [1.8, -2.4],
        [4.3, -0.5],
      ]) {
        b.box(px, 1.15, pz, 0.26, 2.65, 0.26, 0x78350f);
        b.box(px, 3.8, pz, 1.75, 0.58, 1.75, 0x22c55e);
      }
      return true;
    }

    case 'gw15cantanhez': {
      // Rich dark Tombali primary rainforest floor & winding emerald mangrove creek
      b.box(0, 0, 0, 11.0, 0.95, 9.6, 0x166534);
      b.box(1.5, 0.82, 0.4, 2.6, 0.22, 8.8, 0x0f766e);
      b.box(1.5, 0.98, 0.4, 2.3, 0.08, 8.4, 0x14b8a6, { opacity: 0.74 });
      // Elevated sacred forest mound & red-earth village tracker path
      b.box(-2.4, 0.95, -1.6, 5.2, 0.72, 4.8, 0x14532d);
      b.box(-1.6, 0.95, 2.2, 1.45, 0.16, 4.4, 0xb45309);
      // Giant sacred kapok buttress-rooted trees forming a majestic rainforest sanctuary
      for (const [kx, ky, kz, kh, col] of [
        [-2.8, 1.67, -1.2, 4.7, 0x15803d],
        [-0.3, 1.67, -2.6, 4.2, 0x166534],
        [-3.4, 0.95, 2.1, 3.5, 0x22c55e],
      ]) {
        b.box(kx, ky, kz, 1.85, 1.15, 0.56, 0x78716c);
        b.box(kx, ky, kz, 0.56, 1.15, 1.85, 0x78716c);
        b.box(kx, ky, kz, 0.82, kh, 0.82, 0x78716c);
        b.box(kx, ky + kh, kz, 3.85, 1.1, 3.55, col);
        b.box(kx, ky + 1.1 + kh, kz, 2.65, 0.86, 2.55, 0x22c55e);
      }
      // Tangled Tombali mangrove stilt trees wading along the right creek bank
      for (const [mx, mz] of [
        [3.65, -2.0],
        [3.75, 0.5],
        [3.55, 2.8],
      ]) {
        b.box(mx - 0.38, 0.95, mz, 0.18, 1.35, 0.18, 0x78350f);
        b.box(mx + 0.38, 0.95, mz, 0.18, 1.35, 0.18, 0x78350f);
        b.box(mx, 2.15, mz, 1.95, 1.2, 1.85, 0x15803d);
      }
      // Two sculpted western chimpanzee silhouettes in the shaded forest clearing
      for (const [cx, cz] of [
        [-1.3, 0.35],
        [-0.45, 1.2],
      ]) {
        b.box(cx, 0.95, cz, 0.6, 0.78, 0.52, 0x1c1917);
        b.box(cx, 1.73, cz + 0.08, 0.4, 0.4, 0.4, 0x292524);
      }
      return true;
    }

    case 'gw15cufada': {
      // Expansive mirror-calm freshwater Ramsar lagoon framed by golden Quinara savanna
      b.box(0, 0, 0, 11.0, 0.92, 9.6, 0xca8a04);
      b.box(0, 0.46, 0.4, 9.0, 0.52, 7.4, 0x0284c7);
      b.box(0, 0.96, 0.4, 8.6, 0.14, 7.0, 0x38bdf8, { opacity: 0.76 });
      // Central lush emerald reed islet & northern savanna palm ridge
      b.box(-1.6, 0.96, -0.5, 3.5, 0.62, 2.95, 0x15803d);
      b.box(-1.6, 1.58, -0.5, 2.4, 0.44, 2.05, 0x16a34a);
      b.box(0, 0.92, -3.9, 10.6, 0.52, 1.65, 0xa16207);
      // Slender oil palms rising gracefully from the reed islet & north shore
      for (const [px, pz, ph] of [
        [-2.2, -0.7, 3.25],
        [-0.95, -0.2, 2.65],
        [-3.95, -3.7, 3.1],
        [3.65, -3.6, 2.95],
      ]) {
        b.box(px, 1.4, pz, 0.24, ph, 0.24, 0x78350f);
        b.box(px, 1.4 + ph, pz, 1.65, 0.58, 1.65, 0x22c55e);
      }
      // Floating emerald waterlily lotus pads & soft pink blooms across the lagoon
      for (const [lx, lz] of [
        [1.4, 2.1],
        [2.6, 1.4],
        [0.4, 2.8],
        [-2.2, 2.5],
        [1.9, -1.5],
      ]) {
        b.box(lx, 1.04, lz, 0.85, 0.12, 0.85, 0x22c55e);
        b.box(lx, 1.16, lz, 0.28, 0.18, 0.28, 0xf472b6);
      }
      // Rustic wooden wetland birdwatching observation tower & boardwalk on the right shore
      b.box(3.35, 0.92, 0.2, 1.95, 2.15, 1.95, 0x78350f);
      b.box(3.35, 3.07, 0.2, 2.35, 0.28, 2.35, 0x92400e);
      b.box(3.35, 3.35, 0.2, 2.5, 0.56, 2.5, 0xca8a04);
      b.box(3.35, 3.91, 0.2, 1.55, 0.45, 1.55, 0xa16207);
      // Two graceful white-and-gold African crowned cranes wading near the reed islet
      for (const [bx, bz] of [
        [0.55, 0.85],
        [-0.45, 1.55],
      ]) {
        b.box(bx, 1.04, bz, 0.16, 0.6, 0.16, 0x475569);
        b.box(bx, 1.64, bz, 0.38, 0.38, 0.6, 0xf8fafc);
        b.box(bx, 2.02, bz + 0.18, 0.24, 0.24, 0.24, 0xfacc15);
      }
      return true;
    }

    case 'gw15bafata': {
      // Scenic sunlit curve of the upper Geba River & Bafatá stone riverfront embankment
      b.box(0, 0, 2.8, 11.0, 0.82, 3.6, 0x0284c7);
      b.box(0, 0.82, 2.8, 10.6, 0.14, 3.1, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -1.2, 11.0, 1.22, 5.6, 0xd97706);
      b.box(0, 1.22, 0.85, 10.4, 0.24, 1.45, 0xe7e5e4);
      // Row of historic Lusophone pastel-ochre, coral & cream Bafatá colonial arcade houses
      // 1. Center: Amílcar Cabral Birthplace Heritage House (warm golden-ochre + terracotta roof)
      b.box(-0.85, 1.22, -1.35, 3.65, 2.75, 2.65, 0xfacc15);
      for (const ax of [-2.0, -0.85, 0.3]) {
        b.box(ax, 1.35, -0.0, 0.64, 1.2, 0.18, 0x451a03);
        b.box(ax, 2.75, -0.0, 0.54, 0.72, 0.16, 0x15803d);
      }
      b.box(-0.85, 3.97, -1.35, 3.95, 0.58, 2.95, 0xc2410c);
      b.box(-0.85, 4.55, -1.35, 2.8, 0.5, 1.95, 0x9a3412);
      b.box(-0.85, 2.32, 0.06, 0.9, 0.36, 0.1, 0xf8fafc, { emissive: 0xfde047, emissiveIntensity: 0.45 });
      // 2. Right: Coral-peach trading veranda house
      b.box(2.95, 1.22, -1.45, 3.25, 2.35, 2.5, 0xfb923c);
      for (const bx of [2.05, 2.95, 3.85]) {
        b.box(bx, 1.35, -0.18, 0.56, 1.12, 0.16, 0x451a03);
        b.box(bx, 2.55, -0.18, 0.48, 0.64, 0.14, 0x0f766e);
      }
      b.box(2.95, 3.57, -1.45, 3.55, 0.54, 2.8, 0xb91c1c);
      b.box(2.95, 4.11, -1.45, 2.35, 0.44, 1.7, 0x991b1b);
      // 3. Left: Cream colonial customs arcade pavilion
      b.box(-4.0, 1.22, -1.55, 2.15, 2.15, 2.35, 0xfef3c7);
      b.box(-4.0, 3.37, -1.55, 2.45, 0.48, 2.65, 0xb45309);
      // Lush Geba River mango trees & small wooden river pirogue
      for (const [tx, tz] of [
        [-4.3, 0.35],
        [4.5, 0.25],
      ]) {
        b.box(tx, 1.22, tz, 0.32, 1.55, 0.32, 0x78350f);
        b.box(tx, 2.75, tz, 1.85, 1.2, 1.75, 0x15803d);
      }
      b.box(0.8, 0.92, 2.95, 2.1, 0.32, 0.56, 0x78350f);
      return true;
    }

    case 'gw15pontecabral': {
      // Wide turquoise-teal Rio Cacheu tidal estuary & emerald mangrove riverbanks
      b.box(0, 0, 0, 11.4, 0.86, 9.4, 0x0369a1);
      b.box(0, 0.86, 0, 11.0, 0.14, 9.0, 0x0ea5e9, { opacity: 0.74 });
      // Left & right lush mangrove-lined estuary shores with concrete bridge abutments
      b.box(-4.85, 0.86, 0, 2.1, 1.25, 8.8, 0x15803d);
      b.box(4.85, 0.86, 0, 2.1, 1.25, 8.8, 0x15803d);
      b.box(-4.6, 2.11, 0, 2.1, 0.95, 2.6, 0x94a3b8);
      b.box(4.6, 2.11, 0, 2.1, 0.95, 2.6, 0x94a3b8);
      for (const [mx, mz] of [
        [-4.6, -2.85],
        [-4.5, 2.8],
        [4.6, -2.7],
        [4.5, 2.85],
      ]) {
        b.box(mx, 2.11, mz, 1.65, 1.2, 1.65, 0x16a34a);
      }
      const concrete = 0xe2e8f0;
      const pierDark = 0x94a3b8;
      // Sweeping 720 m Ponte Amílcar Cabral concrete piers rising from the Rio Cacheu
      for (const px of [-3.3, -1.65, 1.65, 3.3]) {
        const h = Math.abs(px) < 2.2 ? 2.65 : 2.25;
        b.box(px, 0.86, -0.78, 0.62, h, 0.62, pierDark);
        b.box(px, 0.86, 0.78, 0.62, h, 0.62, pierDark);
        b.box(px, 0.86 + h - 0.34, 0, 0.74, 0.38, 2.35, concrete);
      }
      // Graceful arched box-girder roadway deck clearing the central navigation channel
      b.box(-4.2, 2.82, 0, 3.0, 0.52, 2.45, concrete);
      b.box(4.2, 2.82, 0, 3.0, 0.52, 2.45, concrete);
      b.box(-2.15, 3.12, 0, 2.0, 0.55, 2.45, concrete);
      b.box(2.15, 3.12, 0, 2.0, 0.55, 2.45, concrete);
      b.box(0, 3.4, 0, 3.3, 0.58, 2.45, concrete);
      // Dark asphalt national highway surface
      b.box(-4.2, 3.34, 0, 3.0, 0.16, 1.85, 0x1e293b);
      b.box(4.2, 3.34, 0, 3.0, 0.16, 1.85, 0x1e293b);
      b.box(-2.15, 3.67, 0, 2.0, 0.16, 1.85, 0x1e293b);
      b.box(2.15, 3.67, 0, 2.0, 0.16, 1.85, 0x1e293b);
      b.box(0, 3.98, 0, 3.3, 0.16, 1.85, 0x1e293b);
      // Glowing bridge streetlamps arching across the Rio Cacheu span
      for (const [lx, ly] of [
        [-3.3, 3.48],
        [-1.65, 3.82],
        [0.0, 4.14],
        [1.65, 3.82],
        [3.3, 3.48],
      ]) {
        b.box(lx, ly, -1.08, 0.14, 1.08, 0.14, 0x64748b);
        b.box(lx, ly + 1.08, -0.98, 0.26, 0.24, 0.26, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      // Small wooden Cacheu fishing pirogue gliding under the central span
      b.box(0, 0.96, 2.35, 0.64, 0.32, 2.15, 0x78350f);
      b.box(0, 1.28, 2.25, 0.38, 0.4, 0.38, 0xfacc15);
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
