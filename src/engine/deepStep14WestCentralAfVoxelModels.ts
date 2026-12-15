import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 14 Batch 2 — Guinea (+8), The Gambia (+8), Liberia (+8), Central African Republic (+8) = 32 models
export function buildDeepStep14WestCentralAfVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇬🇳 GUINEA (+8)
    // ==========================================
    case 'gn14palaispeuple': {
      // Sunlit Kaloum ceremonial esplanade & broad marble approach steps
      b.box(0, 0, 0.3, 10.6, 0.45, 8.6, 0xd6d3d1);
      b.box(0, 0.45, 1.8, 7.6, 0.32, 3.6, 0xe7e5e4);
      b.box(0, 0.77, 1.4, 6.4, 0.32, 2.8, 0xf5f5f4);
      b.box(0, 1.09, 0.6, 8.8, 0.35, 5.2, 0xe2e8f0);
      // Central modernist auditorium hall (recessed warm-lit glass facade)
      b.box(0, 1.44, -0.5, 5.8, 2.9, 3.2, 0xf8fafc);
      b.box(0, 1.75, 1.12, 4.8, 2.1, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.42 });
      for (const mx of [-1.8, -0.6, 0.6, 1.8]) {
        b.box(mx, 1.75, 1.2, 0.16, 2.1, 0.14, 0x475569);
      }
      // Twin flanking modernist gallery wings with tropical brise-soleil louvers
      b.box(-3.65, 1.44, -0.35, 1.7, 2.35, 3.5, 0xe2e8f0);
      b.box(3.65, 1.44, -0.35, 1.7, 2.35, 3.5, 0xe2e8f0);
      for (const wy of [1.85, 2.55, 3.2]) {
        b.box(-3.65, wy, 1.42, 1.35, 0.22, 0.14, 0x64748b);
        b.box(3.65, wy, 1.42, 1.35, 0.22, 0.14, 0x64748b);
      }
      // Iconic cantilevered 1967 portico columns & sweeping flat roof overhang
      for (const cx of [-2.7, -1.8, -0.9, 0.0, 0.9, 1.8, 2.7]) {
        b.box(cx, 1.44, 2.15, 0.26, 3.05, 0.26, 0xf8fafc);
      }
      b.box(0, 4.45, 0.55, 9.2, 0.48, 4.4, 0xf8fafc);
      b.box(0, 4.93, 0.55, 8.6, 0.26, 3.9, 0xcbd5e1);
      // Upper acoustic auditorium crown & golden Guinean civic emblem
      b.box(0, 5.19, -0.65, 5.2, 1.15, 2.5, 0xe2e8f0);
      b.box(0, 5.55, 0.65, 1.4, 0.62, 0.16, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      // Red-gold-green Guinean flagpoles framing the esplanade
      for (const fx of [-4.2, 4.2]) {
        b.box(fx, 0.45, 3.5, 0.14, 3.8, 0.14, 0x94a3b8);
        b.box(fx + 0.24, 3.65, 3.5, 0.34, 0.56, 0.1, 0xdc2626);
        b.box(fx + 0.58, 3.65, 3.5, 0.34, 0.56, 0.1, 0xfacc15);
        b.box(fx + 0.92, 3.65, 3.5, 0.34, 0.56, 0.1, 0x16a34a);
      }
      return true;
    }

    case 'gn14voilemariee': {
      // Emerald plunge pool & mossy boulder valley floor
      b.box(0, 0, 1.2, 10.2, 0.55, 6.4, 0x0d9488);
      b.box(0, 0.55, 1.5, 6.8, 0.14, 4.6, 0x2dd4bf, { opacity: 0.78 });
      // Steep dark granite-sandstone Kindia escarpment wall rising sharply at the back
      b.box(0, 0, -2.5, 9.8, 2.2, 2.6, 0x44403c);
      b.box(0, 2.2, -2.6, 9.0, 2.4, 2.4, 0x57534e);
      b.box(0, 4.6, -2.7, 8.2, 2.2, 2.2, 0x44403c);
      b.box(-3.1, 2.0, -1.6, 2.2, 4.2, 1.5, 0x292524);
      b.box(3.1, 2.0, -1.6, 2.2, 4.2, 1.5, 0x292524);
      // Lush highland forest crest & mossy rock rim atop the 80 m cliff
      b.box(0, 6.8, -2.7, 8.8, 0.65, 2.6, 0x15803d);
      for (const [tx, tz] of [
        [-3.4, -2.6],
        [-1.9, -2.9],
        [1.9, -2.9],
        [3.4, -2.6],
      ]) {
        b.box(tx, 7.45, tz, 1.6, 1.05, 1.4, 0x16a34a);
      }
      // Iconic fanning lacy "Bridal Veil" white waterfall ribbon widening gracefully downward
      b.box(0, 6.85, -1.8, 1.25, 0.45, 1.1, 0x38bdf8);
      b.box(0, 5.1, -1.25, 1.45, 1.9, 0.42, 0xe0f2fe, { opacity: 0.92 });
      b.box(0, 3.1, -1.1, 2.15, 2.1, 0.42, 0xf0f9ff, { opacity: 0.9 });
      b.box(0, 1.15, -0.92, 2.95, 2.0, 0.44, 0xe0f2fe, { opacity: 0.88 });
      // Swirling mist clouds & foaming splash apron at the pool base
      b.box(0, 0.65, -0.3, 3.8, 0.48, 1.4, 0xf8fafc, { opacity: 0.85 });
      b.box(-1.5, 0.65, 0.35, 1.3, 0.35, 1.0, 0xe0f2fe, { opacity: 0.72 });
      b.box(1.5, 0.65, 0.35, 1.3, 0.35, 1.0, 0xe0f2fe, { opacity: 0.72 });
      // Mossy valley boulders & towering Kindia bamboo groves framing the basin
      for (const [bx, bz, bw] of [
        [-3.8, 1.2, 1.4],
        [3.8, 1.0, 1.5],
        [-3.1, 3.0, 1.1],
        [3.2, 2.9, 1.2],
      ]) {
        b.box(bx, 0.55, bz, bw, 0.95, bw * 0.85, 0x57534e);
        b.box(bx, 1.5, bz, bw * 0.8, 0.28, bw * 0.7, 0x15803d);
      }
      for (const [gx, gz, gh] of [
        [-4.2, 2.3, 3.6],
        [-3.8, 2.6, 3.1],
        [4.2, 2.2, 3.5],
        [3.8, 2.6, 2.9],
      ]) {
        b.box(gx, 0.55, gz, 0.22, gh, 0.22, 0x65a30d);
        b.box(gx, 0.55 + gh, gz, 1.2, 0.55, 1.2, 0x22c55e);
      }
      return true;
    }

    case 'gn14kankanmosque': {
      // Warm Haute-Guinée red-earth courtyard & blue Milo River bend in foreground
      b.box(0, 0, -0.8, 10.4, 0.55, 6.8, 0xd97706);
      b.box(0, 0, 3.4, 10.4, 0.42, 2.2, 0x0284c7);
      b.box(0, 0.42, 3.4, 10.0, 0.1, 1.7, 0x38bdf8, { opacity: 0.68 });
      // Slender wooden Milo River pirogue gliding past Kankan
      b.box(1.6, 0.48, 3.55, 2.1, 0.28, 0.5, 0x78350f);
      b.box(1.5, 0.76, 3.55, 0.34, 0.48, 0.34, 0xf8fafc);
      // Raised sandstone prayer terrace
      b.box(0, 0.55, -0.7, 8.6, 0.38, 5.4, 0xfef3c7);
      const cream = 0xfef3c7;
      const ochre = 0xd97706;
      const terracotta = 0xb45309;
      // Main Sudano-Sahelian arched sanctuary hall
      b.box(0, 0.93, -1.1, 5.8, 2.75, 4.0, cream);
      b.box(0, 3.68, -1.1, 6.1, 0.34, 4.3, ochre);
      // Front arched arcade openings & warm lit mihrab windows
      for (const ax of [-2.0, -1.0, 0.0, 1.0, 2.0]) {
        b.box(ax, 1.25, 0.92, 0.56, 1.45, 0.18, 0x451a03);
        b.box(ax, 2.85, 0.92, 0.42, 0.48, 0.14, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Roof parapet crenellations
      for (const cx of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]) {
        b.box(cx, 4.02, 0.85, 0.42, 0.42, 0.32, cream);
      }
      // Central ochre-and-cream ribbed dome
      b.box(0, 4.02, -1.1, 3.1, 0.65, 3.1, terracotta);
      b.box(0, 4.67, -1.1, 2.35, 0.82, 2.35, ochre);
      b.box(0, 5.49, -1.1, 1.35, 0.58, 1.35, cream);
      b.box(0, 6.07, -1.1, 0.18, 0.85, 0.18, 0xfacc15);
      // Twin tapered corner Sudano-Sahelian minarets
      for (const mx of [-3.4, 3.4]) {
        b.box(mx, 0.93, 0.45, 1.35, 2.2, 1.35, cream);
        b.box(mx, 3.13, 0.45, 1.5, 0.28, 1.5, ochre);
        b.box(mx, 3.41, 0.45, 1.05, 1.95, 1.05, cream);
        b.box(mx, 5.36, 0.45, 1.2, 0.26, 1.2, terracotta);
        b.box(mx, 5.62, 0.45, 0.72, 0.95, 0.72, ochre);
        b.box(mx, 6.57, 0.45, 0.16, 0.65, 0.16, 0xfacc15);
      }
      // Shady Kankan mango trees along riverfront square
      for (const tx of [-4.2, 4.2]) {
        b.box(tx, 0.55, 1.65, 0.34, 1.3, 0.34, 0x78350f);
        b.box(tx, 1.75, 1.65, 1.65, 1.15, 1.55, 0x15803d);
      }
      return true;
    }

    case 'gn14bokefort': {
      // Rio Nunez tidal estuary & sloped laterite bluff
      b.box(0, 0, 3.0, 10.6, 0.45, 3.0, 0x0f766e);
      b.box(0, 0.45, 2.9, 10.2, 0.12, 2.3, 0x14b8a6, { opacity: 0.65 });
      b.box(0, 0, -0.9, 10.6, 1.35, 5.4, 0x92400e);
      b.box(0, 1.35, -1.1, 9.4, 0.85, 4.8, 0xb45309);
      const wall = 0xd6b07c;
      const darkStone = 0x78350f;
      // 1878 stone river bastion ramparts with dark recessed underground vault arches
      b.box(0, 2.2, 0.95, 8.2, 1.55, 0.9, wall);
      for (const vx of [-2.7, -0.9, 0.9, 2.7]) {
        b.box(vx, 2.25, 1.42, 0.75, 0.95, 0.16, 0x1c1917);
      }
      // Corner circular/octagonal watch bastions & iron cannons
      for (const bx of [-3.9, 3.9]) {
        b.box(bx, 2.2, 0.85, 1.5, 1.85, 1.5, darkStone);
        b.box(bx, 4.05, 0.85, 1.65, 0.25, 1.65, wall);
        b.box(bx, 4.3, 1.15, 0.26, 0.26, 1.15, 0x1c1917);
      }
      // Main two-story colonial heritage museum block with arched wrap-around veranda
      b.box(0, 2.2, -1.65, 6.2, 2.65, 2.8, 0xfef3c7);
      for (const px of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]) {
        b.box(px, 2.2, -0.15, 0.24, 2.45, 0.24, wall);
      }
      b.box(0, 3.35, -0.15, 6.2, 0.24, 0.35, darkStone);
      // Warm museum gallery windows
      for (const wx of [-1.9, 0.0, 1.9]) {
        b.box(wx, 3.8, -0.22, 0.65, 0.75, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      }
      // Stepped crimson terracotta hipped roof
      b.box(0, 4.85, -1.5, 6.8, 0.45, 3.4, 0x991b1b);
      b.box(0, 5.3, -1.5, 5.4, 0.42, 2.4, 0xb91c1c);
      b.box(0, 5.72, -1.5, 3.8, 0.35, 1.4, 0x7f1d1d);
      // Courtyard Baga Nimba ceremonial mask monument plinth
      b.box(0, 2.2, 0.25, 0.75, 0.65, 0.75, darkStone);
      b.box(0, 2.85, 0.25, 0.38, 1.15, 0.48, 0x451a03);
      return true;
    }

    case 'gn14badiarpark': {
      // Sun-baked northern Guinea savanna plain & curving blue Koulountou River
      b.box(0, 0, 0, 10.8, 0.85, 9.4, 0xca8a04);
      b.box(1.6, 0.85, 2.1, 7.2, 0.22, 2.8, 0x0284c7);
      b.box(2.5, 0.85, 0.2, 3.8, 0.22, 2.6, 0x0ea5e9, { opacity: 0.85 });
      b.box(1.8, 0.88, 2.1, 6.4, 0.12, 1.9, 0x38bdf8, { opacity: 0.7 });
      // Dramatic stratified red laterite "bowé" flat-topped mesa plateau in back-left
      b.box(-2.0, 0.85, -1.9, 6.0, 1.65, 4.4, 0x9a3412);
      b.box(-2.1, 2.5, -2.0, 5.2, 1.35, 3.7, 0xb45309);
      b.box(-2.2, 3.85, -2.1, 4.5, 0.95, 3.0, 0xc2410c);
      b.box(-2.2, 4.8, -2.1, 4.3, 0.42, 2.8, 0x65a30d); // Emerald monsoon grassland cap
      // Secondary eastern savanna bluff
      b.box(3.3, 0.85, -3.2, 3.6, 1.45, 2.4, 0x9a3412);
      b.box(3.3, 2.3, -3.2, 2.8, 0.85, 1.9, 0xb45309);
      // Two monumental swollen-trunked ancient West African baobabs
      for (const [bx, bz, bh] of [
        [-3.5, 2.1, 2.9],
        [3.6, -1.6, 3.2],
      ]) {
        b.box(bx, 0.85, bz, 1.25, bh * 0.65, 1.25, 0x78716c);
        b.box(bx, 0.85 + bh * 0.65, bz, 0.92, bh * 0.35, 0.92, 0x57534e);
        b.box(bx, 0.85 + bh, bz, 2.8, 0.85, 2.6, 0x4d7c0f);
        b.box(bx + 0.3, 1.7 + bh, bz - 0.2, 1.85, 0.62, 1.75, 0x65a30d);
      }
      // Gallery riverside bushes
      for (const [gx, gz] of [
        [-0.4, 3.1],
        [4.0, 0.8],
        [0.4, -0.9],
      ]) {
        b.box(gx, 0.85, gz, 1.35, 0.78, 1.25, 0x15803d);
      }
      // Pair of sculptural giant Lord Derby eland antelope near the watering bend
      for (const [ex, ez] of [
        [-0.8, 1.1],
        [0.6, 0.5],
      ]) {
        b.box(ex, 0.85, ez, 0.36, 0.64, 0.88, 0x92400e);
        b.box(ex, 1.49, ez + 0.32, 0.24, 0.55, 0.28, 0x78350f);
        b.box(ex, 2.04, ez + 0.38, 0.36, 0.36, 0.14, 0x292524); // Spiral horns
      }
      return true;
    }

    case 'gn14stmarycathedral': {
      // Kaloum coastal square & warm ochre-yellow stepped base
      b.box(0, 0, 0, 10.2, 0.45, 9.2, 0xd6d3d1);
      b.box(0, 0.45, -0.2, 8.2, 0.32, 7.4, 0xe7e5e4);
      const ochre = 0xfbbf24;
      const paleYellow = 0xfef08a;
      const crimson = 0xb91c1c;
      const darkRed = 0x7f1d1d;
      // Main Neo-Romanesque nave with crimson horizontal belt bands
      b.box(0, 0.77, -0.7, 5.2, 3.0, 5.2, ochre);
      b.box(0, 2.15, -0.7, 5.38, 0.26, 5.36, crimson);
      b.box(0, 3.77, -0.7, 5.6, 0.35, 5.6, crimson);
      b.box(0, 4.12, -0.7, 4.2, 0.55, 5.1, darkRed);
      b.box(0, 4.67, -0.7, 2.4, 0.45, 4.8, crimson);
      // Distinctive triple-arched front portico loggia
      b.box(0, 0.77, 2.4, 5.0, 2.6, 1.25, paleYellow);
      for (const ax of [-1.5, 0.0, 1.5]) {
        b.box(ax, 0.95, 3.04, 0.82, 1.65, 0.16, 0x451a03);
      }
      b.box(0, 1.1, 2.98, 0.62, 1.35, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      b.box(0, 3.37, 2.4, 5.25, 0.38, 1.45, crimson);
      // Iconic ribbed crimson crossing cupola dome
      b.box(0, 4.75, -0.8, 2.9, 0.85, 2.9, paleYellow);
      b.box(0, 5.6, -0.8, 2.45, 0.85, 2.45, crimson);
      b.box(0, 6.45, -0.8, 1.55, 0.65, 1.55, darkRed);
      b.box(0, 7.1, -0.8, 0.2, 0.88, 0.2, 0xfacc15);
      // Square tropical louvered corner bell tower (left front)
      b.box(-3.25, 0.77, 1.75, 1.65, 4.5, 1.65, ochre);
      b.box(-3.25, 5.27, 1.75, 1.85, 0.32, 1.85, crimson);
      b.box(-3.25, 5.59, 1.75, 1.45, 1.35, 1.45, paleYellow);
      b.box(-3.25, 6.94, 1.75, 1.65, 0.65, 1.65, crimson);
      b.box(-3.25, 7.59, 1.75, 0.9, 0.65, 0.9, darkRed);
      // Courtyard tropical palms
      for (const [px, pz] of [
        [3.6, 3.1],
        [-3.8, -3.0],
      ]) {
        b.box(px, 0.45, pz, 0.26, 2.3, 0.26, 0x78350f);
        b.box(px, 2.75, pz, 1.5, 0.52, 1.5, 0x16a34a);
      }
      return true;
    }

    case 'gn14saalafalls': {
      // Turbulent emerald gorge basin & mist
      b.box(0, 0, 1.1, 10.6, 0.58, 6.8, 0x0e7490);
      b.box(0, 0.58, 1.3, 7.6, 0.14, 4.8, 0x22d3ee, { opacity: 0.72 });
      // Semicircular banded Fouta Djallon sandstone amphitheater cliffs (3 stepped terraces)
      b.box(0, 0, -2.7, 10.4, 2.0, 2.4, 0x7c2d12);
      b.box(-3.8, 0, -0.7, 2.8, 2.4, 3.2, 0x57534e);
      b.box(3.8, 0, -0.7, 2.8, 2.4, 3.2, 0x57534e);
      b.box(0, 2.0, -2.9, 9.6, 2.0, 2.2, 0xb45309);
      b.box(-3.9, 2.4, -1.2, 2.4, 2.1, 2.6, 0x7c2d12);
      b.box(3.9, 2.4, -1.2, 2.4, 2.1, 2.6, 0x7c2d12);
      b.box(0, 4.0, -3.1, 8.8, 1.85, 2.0, 0x57534e);
      // Lush highland fern & tree plateau cresting the canyon rim
      b.box(0, 5.85, -3.1, 9.2, 0.55, 2.3, 0x15803d);
      for (const tx of [-3.6, -1.8, 1.8, 3.6]) {
        b.box(tx, 6.4, -3.2, 1.65, 0.95, 1.45, 0x16a34a);
      }
      // Three stair-stepped whitewater cascades leaping down the banded sandstone ledges
      b.box(0, 5.85, -2.15, 2.5, 0.4, 0.9, 0x38bdf8);
      b.box(0, 4.05, -1.9, 2.4, 1.85, 0.45, 0xe0f2fe, { opacity: 0.92 });
      b.box(0, 3.7, -1.45, 3.0, 0.42, 0.85, 0x7dd3fc, { opacity: 0.88 });
      b.box(0, 2.0, -1.15, 3.3, 1.75, 0.45, 0xf0f9ff, { opacity: 0.92 });
      b.box(0, 0.62, -0.65, 4.2, 1.45, 0.55, 0xe0f2fe, { opacity: 0.88 });
      b.box(0, 0.65, 0.0, 4.8, 0.42, 1.25, 0xf8fafc, { opacity: 0.82 });
      // Scenic Labé canyon stone-and-timber lookout footbridge across the foreground stream
      b.box(-3.6, 0.58, 2.6, 1.5, 1.15, 1.4, 0x78716c);
      b.box(3.6, 0.58, 2.6, 1.5, 1.15, 1.4, 0x78716c);
      b.box(0, 1.65, 2.6, 7.6, 0.28, 1.05, 0x92400e);
      b.box(0, 2.15, 2.15, 7.4, 0.14, 0.14, 0x78350f);
      b.box(0, 2.15, 3.05, 7.4, 0.14, 0.14, 0x78350f);
      return true;
    }

    case 'gn14ziamabridge': {
      // Rushing rainforest river canyon cutting between steep emerald Ziama banks
      b.box(0, 0, 0, 10.8, 0.55, 9.2, 0x0284c7);
      b.box(0, 0.55, 0, 4.2, 0.15, 9.0, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0.65, -2.0, 3.2, 0.18, 0.75, 0xe0f2fe, { opacity: 0.82 });
      b.box(0, 0.65, 1.8, 3.0, 0.18, 0.7, 0xe0f2fe, { opacity: 0.82 });
      // Steep lush rainforest banks on left & right
      b.box(-3.9, 0.55, 0, 3.2, 1.75, 8.8, 0x166534);
      b.box(3.9, 0.55, 0, 3.2, 1.75, 8.8, 0x166534);
      b.box(-4.1, 2.3, 0, 2.6, 0.55, 7.8, 0x15803d);
      b.box(4.1, 2.3, 0, 2.6, 0.55, 7.8, 0x15803d);
      // Four towering Ziama mahogany anchor trees with wide buttress roots
      for (const [tx, tz] of [
        [-3.4, -1.65],
        [-3.4, 1.65],
        [3.4, -1.65],
        [3.4, 1.65],
      ]) {
        b.box(tx, 2.3, tz, 1.05, 0.75, 1.05, 0x78350f); // Buttress flare
        b.box(tx, 3.05, tz, 0.58, 3.4, 0.58, 0x92400e);
        b.box(tx, 6.25, tz, 2.45, 1.15, 2.45, 0x15803d);
        b.box(tx, 7.4, tz, 1.55, 0.65, 1.55, 0x22c55e);
      }
      // Iconic hand-woven curving liana vine suspension bridge spanning the river!
      const vine = 0xa16207;
      const vineLight = 0xca8a04;
      const deckPoints: [number, number][] = [
        [-2.8, 3.05],
        [-2.0, 2.65],
        [-1.2, 2.35],
        [-0.4, 2.18],
        [0.4, 2.18],
        [1.2, 2.35],
        [2.0, 2.65],
        [2.8, 3.05],
      ];
      for (const [dx, dy] of deckPoints) {
        b.box(dx, dy, 0, 0.78, 0.2, 1.45, 0x78350f); // Woven timber slats
        b.box(dx, dy + 0.2, -0.72, 0.16, 1.15, 0.14, vineLight); // Woven vine side lattice
        b.box(dx, dy + 0.2, 0.72, 0.16, 1.15, 0.14, vineLight);
        b.box(dx, dy + 1.32, -0.78, 0.85, 0.16, 0.16, vine); // Upper braided liana handrail
        b.box(dx, dy + 1.32, 0.78, 0.85, 0.16, 0.16, vine);
      }
      // High anchor suspension lianas sweeping up to the giant trees
      b.box(-3.1, 4.65, -1.1, 0.65, 0.18, 0.95, vine);
      b.box(-3.1, 4.65, 1.1, 0.65, 0.18, 0.95, vine);
      b.box(3.1, 4.65, -1.1, 0.65, 0.18, 0.95, vine);
      b.box(3.1, 4.65, 1.1, 0.65, 0.18, 0.95, vine);
      return true;
    }

    // ==========================================
    // 🇬🇲 THE GAMBIA (+8)
    // ==========================================
    case 'gm14tanjivillage': {
      // Atlantic surf rolling onto warm golden Tanji sands & coastal dune embankment
      b.box(0, 0, 2.7, 11.0, 0.72, 4.0, 0x0284c7);
      b.box(0, 0.72, 1.6, 10.6, 0.16, 1.0, 0xe0f2fe, { opacity: 0.88 }); // Foaming breaker
      b.box(0, 0, -1.6, 11.0, 1.05, 5.4, 0xfde68a);
      b.box(0, 1.05, -2.6, 10.8, 0.65, 3.4, 0xfcd34d);
      // Four vividly painted West African wooden pirogues pulled onto the beach
      const boats: [number, number, number, number][] = [
        [-3.4, 1.15, 0x2563eb, 0xfacc15],
        [-1.2, 1.45, 0xdc2626, 0xf8fafc],
        [1.1, 1.25, 0x16a34a, 0xfacc15],
        [3.3, 1.55, 0xf97316, 0x38bdf8],
      ];
      for (const [bx, bz, hull, stripe] of boats) {
        b.box(bx, 0.92, bz, 0.9, 0.46, 2.95, hull);
        b.box(bx, 1.38, bz, 0.96, 0.18, 3.05, stripe);
        b.box(bx, 1.38, bz + 1.48, 0.36, 0.72, 0.34, hull); // High curved prow
        b.box(bx, 1.38, bz - 1.48, 0.36, 0.6, 0.34, stripe);
      }
      // Three traditional timber-and-thatch bonga fish-smoking huts with glowing embers & pale smoke
      for (const [hx, hz] of [
        [-3.1, -2.5],
        [0.0, -2.9],
        [3.1, -2.5],
      ]) {
        b.box(hx, 1.7, hz, 2.5, 1.5, 2.0, 0x92400e);
        b.box(hx, 1.88, hz + 1.02, 0.9, 0.85, 0.14, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.65 });
        b.box(hx, 3.2, hz, 3.0, 0.48, 2.45, 0xa16207);
        b.box(hx, 3.68, hz, 2.05, 0.45, 1.65, 0xca8a04);
        b.box(hx, 4.13, hz, 1.0, 0.36, 0.82, 0x854d0e);
        // Drifting wood-smoke wisps
        b.box(hx + 0.2, 4.8, hz, 0.55, 0.55, 0.55, 0xe2e8f0, { opacity: 0.65 });
        b.box(hx + 0.55, 5.45, hz - 0.2, 0.72, 0.52, 0.72, 0xf1f5f9, { opacity: 0.5 });
      }
      // Wooden fish-drying racks on the upper sand
      b.box(-1.6, 1.7, -1.0, 1.6, 0.55, 0.85, 0x78350f);
      b.box(-1.6, 2.25, -1.0, 1.45, 0.12, 0.72, 0xcbd5e1);
      // Coastal coconut palms & soaring Atlantic seabirds
      for (const px of [-4.7, 4.6]) {
        b.box(px, 1.65, -2.1, 0.3, 2.65, 0.3, 0x78350f);
        b.box(px, 4.3, -2.1, 1.85, 0.65, 1.85, 0x16a34a);
      }
      b.box(0.0, 5.1, 1.8, 0.95, 0.16, 0.32, 0xf8fafc);
      b.box(-2.4, 5.5, 0.8, 0.82, 0.14, 0.28, 0xf8fafc);
      return true;
    }

    case 'gm14kingfahadmosque': {
      // Crisp white Banjul marble courtyard
      b.box(0, 0, 0, 10.6, 0.48, 9.6, 0xe2e8f0);
      b.box(0, 0.48, 0, 9.2, 0.32, 8.2, 0xf8fafc);
      const white = 0xf8fafc;
      const emerald = 0x059669;
      const emeraldBright = 0x10b981;
      const gold = 0xfacc15;
      // Main white sanctuary prayer hall with arched emerald porticoes
      b.box(0, 0.8, -0.35, 6.2, 3.0, 5.4, white);
      b.box(0, 3.8, -0.35, 6.5, 0.35, 5.7, emerald);
      for (const ax of [-2.1, -1.05, 0.0, 1.05, 2.1]) {
        b.box(ax, 1.1, 2.38, 0.65, 1.65, 0.16, 0x064e3b);
        b.box(ax, 1.25, 2.36, 0.42, 1.2, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Gleaming ribbed emerald central dome & gold crescent spire
      b.box(0, 4.15, -0.35, 3.7, 0.68, 3.7, white);
      b.box(0, 4.83, -0.35, 3.15, 0.95, 3.15, emerald);
      b.box(0, 5.78, -0.35, 2.15, 0.78, 2.15, emeraldBright);
      b.box(0, 6.56, -0.35, 1.05, 0.52, 1.05, emerald);
      b.box(0, 7.08, -0.35, 0.18, 0.95, 0.18, gold);
      // Four corner emerald pavilion cupolas
      for (const [cx, cz] of [
        [-2.4, -2.35],
        [2.4, -2.35],
        [-2.4, 1.65],
        [2.4, 1.65],
      ]) {
        b.box(cx, 4.15, cz, 1.05, 0.68, 1.05, emeraldBright);
      }
      // Twin tall slender white Banjul minarets with emerald balconies
      for (const mx of [-3.75, 3.75]) {
        b.box(mx, 0.8, 2.55, 1.05, 3.1, 1.05, white);
        b.box(mx, 3.9, 2.55, 1.32, 0.32, 1.32, emerald);
        b.box(mx, 4.22, 2.55, 0.82, 2.45, 0.82, white);
        b.box(mx, 6.67, 2.55, 1.05, 0.28, 1.05, emeraldBright);
        b.box(mx, 6.95, 2.55, 0.62, 0.85, 0.62, emerald);
        b.box(mx, 7.8, 2.55, 0.14, 0.72, 0.14, gold);
      }
      // Courtyard royal palms
      for (const px of [-4.4, 4.4]) {
        b.box(px, 0.48, -3.4, 0.24, 2.4, 0.24, 0x78350f);
        b.box(px, 2.88, -3.4, 1.45, 0.48, 1.45, 0x16a34a);
      }
      return true;
    }

    case 'gm14kerrbatch': {
      // Sunlit Central River golden savanna earth base & ceremonial burial mound plinth
      b.box(0, 0, 0, 10.8, 0.85, 9.6, 0xd97706);
      b.box(0, 0.85, 0.2, 9.0, 0.45, 8.0, 0xf59e0b);
      b.box(0, 1.3, 0.35, 6.8, 0.35, 6.2, 0xb45309);
      const laterite = 0x9a3412;
      const lateriteWarm = 0xb45309;
      const lateriteLight = 0xc2410c;
      // Iconic UNESCO V-shaped bifurcated "Lyre Stone" centerpiece!
      b.box(0, 1.65, 0.4, 1.95, 0.55, 1.65, 0x78350f);
      b.box(0, 2.2, 0.4, 1.2, 1.5, 0.98, laterite); // Shared carved lower trunk
      // Left curving branch of the V-Lyre
      b.box(-0.6, 3.55, 0.4, 0.8, 1.15, 0.84, lateriteWarm);
      b.box(-1.12, 4.65, 0.4, 0.72, 1.25, 0.78, lateriteLight);
      b.box(-1.42, 5.85, 0.4, 0.58, 0.85, 0.7, lateriteWarm);
      // Right curving branch of the V-Lyre
      b.box(0.6, 3.55, 0.4, 0.8, 1.15, 0.84, lateriteWarm);
      b.box(1.12, 4.65, 0.4, 0.72, 1.25, 0.78, lateriteLight);
      b.box(1.42, 5.85, 0.4, 0.58, 0.85, 0.7, lateriteWarm);
      // Concentric sacred circle of 10 upright cylindrical laterite monoliths
      const ringAngles = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324];
      for (let i = 0; i < ringAngles.length; i++) {
        const rad = (ringAngles[i] * Math.PI) / 180;
        const rx = Math.cos(rad) * 3.25;
        const rz = Math.sin(rad) * 2.95 + 0.35;
        const h = 1.95 + (i % 3) * 0.45;
        b.box(rx, 1.65, rz, 0.78, h, 0.78, i % 2 === 0 ? laterite : lateriteWarm);
      }
      // Circular thatched Kerr Batch heritage museum hut & twin savanna acacias behind
      b.box(-3.6, 0.85, -3.2, 2.45, 1.55, 2.45, 0xfef3c7);
      b.box(-3.6, 2.4, -3.2, 3.0, 0.52, 3.0, 0xa16207);
      b.box(-3.6, 2.92, -3.2, 2.05, 0.48, 2.05, 0xca8a04);
      b.box(-3.6, 3.4, -3.2, 1.0, 0.4, 1.0, 0x854d0e);
      for (const [ax, az] of [
        [3.8, -3.1],
        [4.1, 2.9],
      ]) {
        b.box(ax, 0.85, az, 0.38, 2.6, 0.38, 0x78350f);
        b.box(ax, 3.45, az, 2.75, 0.72, 2.35, 0x4d7c0f);
      }
      return true;
    }

    case 'gm14janjanbureh': {
      // Calm River Gambia waterfront channel & MacCarthy Island stone seawall quay
      b.box(0, 0, 2.8, 10.8, 0.68, 3.4, 0x0369a1);
      b.box(0, 0.68, 2.8, 10.4, 0.14, 2.6, 0x38bdf8, { opacity: 0.68 });
      b.box(0, 0, -1.2, 10.8, 1.15, 5.4, 0xd6d3d1);
      b.box(0, 1.15, -1.3, 10.0, 0.32, 4.8, 0xe7e5e4);
      // Small wooden river skiff moored at Georgetown landing
      b.box(-2.4, 0.74, 3.1, 2.1, 0.34, 0.66, 0x92400e);
      b.box(-2.4, 1.08, 3.1, 0.52, 0.36, 0.48, 0xfef3c7);
      // Historic 1823 colonial stone riverfront building & Slave House arches (left)
      const plaster = 0xf5f5f4;
      const trim = 0xa8a29e;
      b.box(-2.2, 1.47, -1.45, 4.9, 2.75, 3.3, plaster);
      for (const ax of [-3.7, -2.75, -1.8, -0.85]) {
        b.box(ax, 1.62, 0.22, 0.58, 1.35, 0.18, 0x292524);
        b.box(ax, 3.1, 0.22, 0.5, 0.7, 0.14, 0x78350f);
      }
      b.box(-2.2, 2.85, 0.2, 5.05, 0.24, 0.3, trim);
      // Weathered terracotta hipped colonial roof
      b.box(-2.2, 4.22, -1.45, 5.4, 0.48, 3.7, 0x9a3412);
      b.box(-2.2, 4.7, -1.45, 4.2, 0.46, 2.7, 0xb45309);
      b.box(-2.2, 5.16, -1.45, 2.8, 0.36, 1.6, 0x7c2d12);
      // Low historic stone courtyard perimeter wall behind the Freedom Tree
      b.box(2.7, 1.47, -3.2, 4.2, 1.15, 0.48, trim);
      // Colossal ancient Freedom Tree (baobab) rising proudly over emancipation stone ring (right)
      b.box(2.75, 1.47, -0.85, 2.6, 0.45, 2.6, 0x78716c);
      b.box(2.75, 1.92, -0.85, 1.6, 2.65, 1.6, 0x78716c);
      b.box(2.75, 4.57, -0.85, 1.15, 1.15, 1.15, 0x57534e);
      b.box(2.75, 5.55, -0.85, 3.9, 1.25, 3.6, 0x15803d);
      b.box(2.55, 6.8, -0.95, 2.85, 0.9, 2.65, 0x16a34a);
      b.box(2.95, 7.7, -0.75, 1.7, 0.62, 1.55, 0x22c55e);
      // Commemorative bronze plaque pillar beside the tree
      b.box(1.15, 1.47, 0.65, 0.5, 1.15, 0.5, 0x57534e);
      b.box(1.15, 2.62, 0.65, 0.56, 0.26, 0.56, 0xfacc15);
      return true;
    }

    case 'gm14kiangwest': {
      // Meandering mangrove bolong waterway & golden Kiang West savanna bank
      b.box(0, 0, 0, 10.8, 0.78, 9.4, 0x0f766e);
      b.box(1.4, 0.78, 0.6, 5.2, 0.16, 8.6, 0x14b8a6, { opacity: 0.72 });
      // Savanna headland on the left & mangrove marsh islet on the far right
      b.box(-2.9, 0.78, -0.4, 5.2, 1.05, 8.4, 0xca8a04);
      b.box(-3.1, 1.83, -0.8, 4.4, 0.48, 7.0, 0x65a30d);
      b.box(4.2, 0.78, -0.6, 2.6, 0.85, 7.8, 0x14532d);
      // Tangled arching mangrove prop roots & dense canopies framing the bolong creek
      for (const [mx, mz, mh] of [
        [3.9, -2.5, 2.6],
        [3.8, 0.2, 2.9],
        [4.0, 2.6, 2.4],
        [-0.7, -3.1, 2.7],
      ]) {
        b.box(mx, 1.15, mz, 0.45, mh, 0.45, 0x78350f);
        b.box(mx - 0.55, 0.85, mz, 0.9, 0.65, 0.45, 0x92400e);
        b.box(mx - 0.25, 1.15 + mh, mz, 2.35, 1.05, 2.25, 0x15803d);
      }
      // Tall three-tier timber Kiang West wildlife watchtower with thatch sun-roof
      const wood = 0x78350f;
      const deck = 0xb45309;
      for (const [lx, lz] of [
        [-3.8, -1.6],
        [-1.8, -1.6],
        [-3.8, 0.4],
        [-1.8, 0.4],
      ]) {
        b.box(lx, 2.31, lz, 0.26, 4.5, 0.26, wood);
      }
      b.box(-2.8, 3.8, -0.6, 2.45, 0.26, 2.45, deck); // Mid landing
      b.box(-2.8, 5.3, -0.6, 2.7, 0.3, 2.7, deck); // Top viewing platform
      b.box(-2.8, 5.95, -0.6, 2.7, 0.16, 2.7, wood); // Railings
      b.box(-2.8, 6.75, -0.6, 3.3, 0.52, 3.3, 0xa16207); // Thatch roof
      b.box(-2.8, 7.27, -0.6, 2.25, 0.46, 2.25, 0xca8a04);
      b.box(-2.8, 7.73, -0.6, 1.1, 0.36, 1.1, 0x854d0e);
      // Savanna baobab behind the watchtower
      b.box(-3.6, 2.31, 2.7, 0.95, 2.2, 0.95, 0x78716c);
      b.box(-3.6, 4.51, 2.7, 2.4, 0.85, 2.2, 0x4d7c0f);
      // Silent Tendaba wooden birding boat gliding down Tubabkollon Bolong
      b.box(1.5, 0.84, 1.9, 0.82, 0.38, 2.85, 0x92400e);
      b.box(1.5, 1.22, 1.8, 0.44, 0.5, 0.44, 0xf8fafc);
      b.box(1.5, 1.22, 2.5, 0.44, 0.5, 0.44, 0xfacc15);
      return true;
    }

    case 'gm14abukoreserve': {
      // Emerald lily-covered Bambo Pool & shaded rainforest banks
      b.box(0, 0, 0.8, 10.8, 0.78, 7.8, 0x115e59);
      b.box(0.5, 0.78, 1.2, 7.0, 0.16, 5.6, 0x0d9488, { opacity: 0.78 });
      // Surrounding mossy gallery forest floor
      b.box(0, 0, -3.1, 10.8, 1.35, 2.8, 0x14532d);
      b.box(-3.8, 0, 0.6, 3.2, 1.25, 7.2, 0x166534);
      b.box(4.2, 0, -0.4, 2.4, 1.2, 5.8, 0x166534);
      // Bright green water-lily pads & two basking crocodiles along the pool edge
      for (const [lx, lz] of [
        [-0.4, 2.2],
        [1.1, 1.5],
        [2.3, 2.8],
        [0.2, 0.4],
        [1.9, 0.1],
      ]) {
        b.box(lx, 0.88, lz, 0.72, 0.12, 0.72, 0x22c55e);
      }
      b.box(2.5, 0.94, 1.45, 0.58, 0.3, 1.9, 0x3f6212); // Basking Nile crocodile
      b.box(-1.5, 0.94, 2.95, 1.75, 0.28, 0.55, 0x365314);
      // Iconic two-story timber-and-thatch Bambo Pool wildlife hide perched over the bank
      b.box(-2.9, 1.25, -0.35, 2.75, 1.55, 2.65, 0x78350f);
      b.box(-2.9, 2.8, -0.35, 3.0, 0.26, 2.9, 0x92400e);
      b.box(-2.9, 3.06, -0.35, 2.7, 1.55, 2.6, 0x78350f);
      b.box(-1.52, 3.55, -0.35, 0.14, 0.52, 2.0, 0x1c1917); // Slit birdwatching window
      b.box(-2.9, 4.61, -0.35, 3.5, 0.56, 3.4, 0xa16207);
      b.box(-2.9, 5.17, -0.35, 2.45, 0.48, 2.35, 0xca8a04);
      b.box(-2.9, 5.65, -0.35, 1.2, 0.38, 1.15, 0x854d0e);
      // Timber approach boardwalk leading to the hide
      b.box(-3.1, 1.25, 2.1, 1.2, 0.24, 2.3, 0x92400e);
      // Towering ancient oil palms & silk-cotton gallery forest giants behind Bambo Pool
      for (const [tx, tz, th] of [
        [-1.0, -3.2, 4.5],
        [1.4, -3.3, 5.0],
        [3.7, -2.9, 4.3],
        [4.2, -0.6, 3.8],
        [-3.9, -3.1, 4.2],
      ]) {
        b.box(tx, 1.25, tz, 0.46, th, 0.46, 0x78350f);
        b.box(tx, 1.25 + th, tz, 2.55, 1.05, 2.45, 0x15803d);
        b.box(tx, 2.25 + th, tz, 1.65, 0.62, 1.55, 0x22c55e);
      }
      // Small terracotta-red colobus monkeys perched in the canopy!
      b.box(1.1, 5.85, -2.4, 0.36, 0.4, 0.36, 0xc2410c);
      b.box(3.4, 5.15, -2.2, 0.36, 0.4, 0.36, 0xc2410c);
      return true;
    }

    case 'gm14kartongcoast': {
      // Deep Atlantic waves (left) & tranquil emerald Halahin mangrove estuary (right)
      b.box(-2.7, 0, 0.5, 5.6, 0.78, 9.0, 0x0369a1);
      b.box(-1.6, 0.78, 0.8, 1.2, 0.16, 8.2, 0xe0f2fe, { opacity: 0.85 });
      b.box(3.1, 0, 0.5, 5.0, 0.78, 9.0, 0x0d9488);
      b.box(3.2, 0.78, 0.5, 4.0, 0.16, 7.8, 0x2dd4bf, { opacity: 0.7 });
      // Sweeping golden Kartong coastal sand spit & palm-tufted dunes
      b.box(0.0, 0.78, -1.6, 5.1, 1.05, 5.0, 0xfde68a);
      b.box(0.2, 0.78, 1.8, 3.9, 0.92, 4.8, 0xfcd34d);
      b.box(-0.2, 1.83, -2.2, 4.3, 0.92, 3.4, 0xfef3c7);
      // Small wooden Halahin River ferry pirogue gliding along the calm estuary
      b.box(2.7, 0.84, 2.5, 0.72, 0.34, 2.35, 0x92400e);
      b.box(2.7, 1.18, 2.4, 0.42, 0.48, 0.42, 0x2563eb);
      // Bleached silver driftwood logs resting along the wild beach
      b.box(-0.9, 1.6, 1.8, 0.32, 0.26, 1.95, 0xd6d3d1);
      b.box(-0.5, 1.6, 3.1, 1.3, 0.24, 0.28, 0xe7e5e4);
      // Raised Kartong Bird Observatory timber tower overlooking the East Atlantic Flyway
      for (const [lx, lz] of [
        [-1.0, -2.8],
        [0.6, -2.8],
        [-1.0, -1.4],
        [0.6, -1.4],
      ]) {
        b.box(lx, 2.55, lz, 0.24, 3.1, 0.24, 0x78350f);
      }
      b.box(-0.2, 4.5, -2.1, 2.2, 0.26, 2.0, 0xb45309);
      b.box(-0.2, 4.76, -2.1, 1.95, 1.2, 1.75, 0xfef3c7);
      b.box(-0.2, 5.96, -2.1, 2.55, 0.38, 2.3, 0x9a3412);
      // Sacred Folonko grove hut & lush coastal palms
      b.box(0.3, 1.6, 0.8, 1.6, 1.05, 1.5, 0x92400e);
      b.box(0.3, 2.65, 0.8, 2.0, 0.45, 1.9, 0xa16207);
      for (const [px, pz, ph] of [
        [1.2, -0.3, 2.6],
        [0.9, 2.7, 2.2],
        [-1.4, -0.4, 2.3],
      ]) {
        b.box(px, 1.6, pz, 0.26, ph, 0.26, 0x78350f);
        b.box(px, 1.6 + ph, pz, 1.6, 0.55, 1.6, 0x16a34a);
      }
      for (const mz of [-2.4, 0.2, 2.8]) {
        b.box(4.5, 0.78, mz, 1.65, 1.9, 2.0, 0x15803d);
      }
      // Migratory white shorebirds wheeling high above the estuary
      b.box(1.8, 5.4, 1.2, 0.9, 0.14, 0.28, 0xf8fafc);
      b.box(3.1, 5.8, -0.4, 0.8, 0.14, 0.26, 0xf8fafc);
      return true;
    }

    case 'gm14senegambiabridge': {
      // Broad cobalt River Gambia crossing between Farafenni & Soma
      b.box(0, 0, 0, 11.4, 0.82, 8.2, 0x0369a1);
      b.box(0, 0.82, 0, 11.0, 0.16, 6.8, 0x38bdf8, { opacity: 0.65 });
      // Red-earth North Bank & Lower River embankments on left and right
      b.box(-4.7, 0.82, 0, 2.1, 1.85, 7.6, 0xb45309);
      b.box(4.7, 0.82, 0, 2.1, 1.85, 7.6, 0xb45309);
      for (const [tx, tz] of [
        [-4.8, -2.5],
        [-4.8, 2.5],
        [4.8, -2.5],
        [4.8, 2.5],
      ]) {
        b.box(tx, 2.67, tz, 1.65, 0.95, 1.9, 0x15803d);
      }
      const concrete = 0xe2e8f0;
      const concreteShade = 0xcbd5e1;
      const road = 0x334155;
      // Twin massive concrete navigational channel piers rising cleanly out of the River Gambia
      for (const px of [-2.1, 2.1]) {
        b.box(px, 0.82, 0, 1.35, 0.85, 3.0, 0x64748b); // Waterline cutwater plinth
        b.box(px, 1.67, -0.8, 0.72, 2.85, 0.68, concreteShade);
        b.box(px, 1.67, 0.8, 0.72, 2.85, 0.68, concreteShade);
        b.box(px, 4.2, 0, 1.0, 0.48, 2.45, concrete); // Pier cross-head
      }
      // Graceful arched concrete box-girder roadway sweeping high over the river!
      const segments: [number, number, number][] = [
        [-4.5, 2.62, 1.9],
        [-3.0, 3.45, 1.65],
        [-1.5, 4.32, 1.65],
        [0.0, 4.68, 1.85],
        [1.5, 4.32, 1.65],
        [3.0, 3.45, 1.65],
        [4.5, 2.62, 1.9],
      ];
      for (const [sx, sy, sw] of segments) {
        b.box(sx, sy, 0, sw, 0.65, 2.25, concrete);
        b.box(sx, sy + 0.65, 0, sw, 0.18, 1.85, road);
        b.box(sx, sy + 0.83, -1.0, sw, 0.24, 0.14, concreteShade);
        b.box(sx, sy + 0.83, 1.0, sw, 0.24, 0.14, concreteShade);
      }
      // Glowing modern bridge streetlights along the high crest
      for (const [lx, ly] of [
        [-2.8, 4.28],
        [-1.0, 5.18],
        [1.0, 5.18],
        [2.8, 4.28],
      ]) {
        b.box(lx, ly, -0.95, 0.12, 1.2, 0.12, 0x94a3b8);
        b.box(lx, ly + 1.2, -0.8, 0.26, 0.18, 0.38, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 });
      }
      // Cargo river vessel passing comfortably beneath the high-clearance center span
      b.box(0.0, 0.88, 1.45, 1.2, 0.52, 2.75, 0x991b1b);
      b.box(0.0, 1.4, 0.95, 0.92, 0.65, 1.05, 0xf8fafc);
      return true;
    }

    // ==========================================
    // 🇱🇷 LIBERIA (+8)
    // ==========================================
    case 'lr14centennialpavilion': {
      // Ceremonial Ashmun Street civic plaza
      b.box(0, 0, 0, 10.6, 0.45, 9.4, 0xd6d3d1);
      b.box(0, 0.45, 0.2, 8.6, 0.36, 7.2, 0xe7e5e4);
      b.box(-0.6, 0.81, 0.2, 6.8, 0.35, 5.8, 0xf8fafc);
      const white = 0xf8fafc;
      const trim = 0xcbd5e1;
      const navy = 0x1e3a8a;
      const crimson = 0xdc2626;
      // Main 1947 neoclassical pavilion hall
      b.box(-0.6, 1.16, -0.65, 5.6, 3.0, 3.6, white);
      b.box(-0.6, 1.45, 1.18, 3.6, 2.1, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Six fluted white front neoclassical columns
      for (const cx of [-2.85, -1.95, -1.05, -0.15, 0.75, 1.65]) {
        b.box(cx, 1.16, 2.15, 0.34, 3.0, 0.34, white);
      }
      // Grand entablature, stepped triangular pediment & central rotunda crown
      b.box(-0.6, 4.16, 0.55, 6.2, 0.48, 4.6, white);
      b.box(-0.6, 4.64, 1.95, 4.6, 0.42, 0.95, trim);
      b.box(-0.6, 5.06, 1.95, 2.9, 0.42, 0.92, white);
      b.box(-0.6, 5.48, 1.95, 1.3, 0.36, 0.88, trim);
      b.box(-0.6, 4.64, -0.65, 3.2, 0.92, 3.0, white);
      b.box(-0.6, 5.56, -0.65, 2.2, 0.72, 2.1, navy);
      b.box(-0.6, 6.28, -0.65, 1.0, 0.42, 1.0, crimson);
      // Commemorative Republic Independence Obelisk & Liberian Lone Star banner (right flank)
      b.box(3.55, 0.45, 1.9, 1.55, 0.85, 1.55, trim);
      b.box(3.55, 1.3, 1.9, 0.95, 2.4, 0.95, white);
      b.box(3.55, 3.7, 1.9, 0.62, 1.85, 0.62, white);
      b.box(3.55, 5.55, 1.9, 0.38, 0.65, 0.38, 0xfacc15);
      // Liberian flagpole
      b.box(-4.2, 0.45, 3.3, 0.14, 4.1, 0.14, 0x94a3b8);
      b.box(-3.6, 3.95, 3.3, 1.15, 0.62, 0.1, crimson);
      b.box(-3.98, 4.25, 3.32, 0.42, 0.32, 0.12, navy);
      return true;
    }

    case 'lr14skdstadium': {
      // Paynesville arena concourse plinth & terracotta athletics oval track
      b.box(0, 0, 0, 11.4, 0.72, 9.6, 0x475569);
      b.box(0, 0.72, 0, 9.8, 0.32, 7.8, 0xb91c1c); // Athletics track
      // Crisp emerald Lone Star football pitch with white center line & goals
      b.box(0, 1.04, 0, 6.8, 0.18, 4.5, 0x16a34a);
      b.box(0, 1.22, 0, 0.14, 0.06, 4.4, 0xf8fafc);
      b.box(-3.2, 1.22, 0, 0.16, 0.52, 1.25, 0xf8fafc);
      b.box(3.2, 1.22, 0, 0.16, 0.52, 1.25, 0xf8fafc);
      // Tiered stadium seating bowl in Liberian red, white, and blue bands!
      b.box(0, 1.04, -3.15, 9.2, 0.92, 1.4, 0x1d4ed8);
      b.box(0, 1.96, -3.6, 9.6, 0.95, 1.3, 0xdc2626);
      b.box(0, 2.91, -4.05, 9.8, 0.95, 1.15, 0xf8fafc);
      b.box(0, 1.04, 3.15, 9.2, 0.92, 1.4, 0x1d4ed8);
      b.box(0, 1.96, 3.6, 9.6, 0.95, 1.3, 0xdc2626);
      b.box(0, 2.91, 4.05, 9.8, 0.95, 1.15, 0xf8fafc);
      // Curved multi-tier end-zone terraces (left & right)
      b.box(-4.45, 1.04, 0, 1.3, 1.75, 5.8, 0x1e40af);
      b.box(-4.85, 2.79, 0, 0.95, 0.95, 6.4, 0xf8fafc);
      b.box(4.45, 1.04, 0, 1.3, 1.75, 5.8, 0x1e40af);
      b.box(4.85, 2.79, 0, 0.95, 0.95, 6.4, 0xf8fafc);
      // Sweeping cantilevered white grandstand roof canopies
      b.box(0, 4.18, -3.55, 9.0, 0.38, 2.55, 0xf8fafc);
      b.box(0, 4.56, -3.8, 8.2, 0.28, 1.55, 0x1d4ed8);
      b.box(0, 4.18, 3.55, 9.0, 0.38, 2.55, 0xf8fafc);
      b.box(0, 4.56, 3.8, 8.2, 0.28, 1.55, 0xdc2626);
      // Four soaring corner floodlight pylons with blazing stadium lamps
      for (const [fx, fz] of [
        [-5.1, -4.0],
        [5.1, -4.0],
        [-5.1, 4.0],
        [5.1, 4.0],
      ]) {
        b.box(fx, 0.72, fz, 0.32, 6.0, 0.32, 0x94a3b8);
        b.box(fx, 6.72, fz, 1.05, 0.75, 0.48, 0xfef08a, { emissive: 0xfef08a, emissiveIntensity: 1.1 });
      }
      return true;
    }

    case 'lr14capepalmas': {
      // Crashing Gulf of Guinea cobalt surf & foaming shoals
      b.box(0, 0, 0, 11.2, 0.82, 9.4, 0x0369a1);
      b.box(0, 0.82, 0.4, 10.0, 0.16, 7.8, 0x38bdf8, { opacity: 0.68 });
      // Dramatic dark basalt rocky promontory of Cape Palmas (left-center)
      b.box(-2.05, 0.82, -0.4, 5.6, 1.85, 5.8, 0x44403c);
      b.box(-2.15, 2.67, -0.5, 4.6, 1.35, 4.8, 0x57534e);
      b.box(-2.15, 4.02, -0.5, 4.1, 0.45, 4.2, 0x15803d);
      // Foaming surf apron ringing the headland
      b.box(-2.0, 0.86, 2.75, 5.6, 0.2, 0.82, 0xe0f2fe, { opacity: 0.88 });
      // Iconic white-and-red banded Cape Palmas Lighthouse tower
      b.box(-2.35, 4.47, -0.75, 1.75, 1.45, 1.75, 0xf8fafc);
      b.box(-2.35, 5.92, -0.75, 1.58, 0.78, 1.58, 0xdc2626);
      b.box(-2.35, 6.7, -0.75, 1.4, 1.3, 1.4, 0xf8fafc);
      b.box(-2.35, 8.0, -0.75, 1.24, 0.7, 1.24, 0xdc2626);
      // Gallery deck, blazing glass lantern room & crimson cupola
      b.box(-2.35, 8.7, -0.75, 1.72, 0.26, 1.72, 0x1e293b);
      b.box(-2.35, 8.96, -0.75, 1.02, 1.0, 1.02, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.2 });
      b.box(-2.35, 9.96, -0.75, 1.18, 0.56, 1.18, 0xdc2626);
      b.box(-2.35, 10.52, -0.75, 0.18, 0.6, 0.18, 0xfacc15);
      // Whitewashed lighthouse keeper's cottage & stone seawall parapet beside the tower
      b.box(-0.7, 4.47, 0.55, 1.75, 1.2, 1.5, 0xf8fafc);
      b.box(-0.7, 5.67, 0.55, 1.95, 0.42, 1.7, 0xb91c1c);
      // Offshore palm-crowned Russwurm Island across the surf channel (right)
      b.box(3.4, 0.82, 1.35, 3.3, 1.15, 3.2, 0xfde68a);
      b.box(3.4, 1.97, 1.35, 2.55, 0.9, 2.45, 0x15803d);
      for (const [px, pz] of [
        [2.9, 1.0],
        [3.8, 1.75],
      ]) {
        b.box(px, 2.87, pz, 0.24, 1.95, 0.24, 0x78350f);
        b.box(px, 4.82, pz, 1.4, 0.52, 1.4, 0x16a34a);
      }
      return true;
    }

    case 'lr14buchananbeach': {
      // Turquoise Waterhouse Bay & sweeping golden Grand Bassa crescent shore
      b.box(0, 0, 1.8, 11.0, 0.78, 5.6, 0x06b6d4);
      b.box(0, 0.78, 1.5, 10.4, 0.16, 3.8, 0x22d3ee, { opacity: 0.72 });
      b.box(0, 0, -2.1, 11.0, 1.15, 4.2, 0xfde68a);
      b.box(2.1, 1.15, -2.6, 6.6, 0.65, 3.2, 0xfcd34d);
      b.box(-2.9, 1.15, -2.9, 4.8, 0.65, 2.6, 0x78716c); // Historic Buchanan port quay
      // Historic grey-stone Buchanan port breakwater jetty projecting into the bay (left)
      b.box(-3.55, 0.78, -0.15, 2.2, 1.25, 6.8, 0x57534e);
      b.box(-3.55, 2.03, 2.75, 0.78, 1.55, 0.78, 0xf8fafc); // Port entrance beacon
      b.box(-3.55, 3.58, 2.75, 0.56, 0.46, 0.56, 0xdc2626, { emissive: 0xef4444, emissiveIntensity: 0.75 });
      // Coastal iron-ore loading crane & port warehouse on the quay
      b.box(-3.55, 2.03, -1.2, 0.95, 2.5, 0.95, 0xd97706);
      b.box(-2.35, 4.2, -1.2, 2.8, 0.36, 0.46, 0xf59e0b);
      b.box(-2.6, 1.8, -3.1, 2.6, 1.35, 1.8, 0xe2e8f0);
      b.box(-2.6, 3.15, -3.1, 2.8, 0.38, 2.0, 0x1d4ed8);
      // Red-roofed breezy Bassa seaside pavilion along the golden sands
      b.box(2.6, 1.8, -2.5, 3.1, 1.45, 2.2, 0xfef3c7);
      b.box(2.6, 3.25, -2.5, 3.6, 0.48, 2.6, 0xb91c1c);
      b.box(2.6, 3.73, -2.5, 2.35, 0.42, 1.65, 0x991b1b);
      // Swaying Grand Bassa coconut palms along the beach crescent
      for (const [px, pz, ph] of [
        [-0.3, -2.1, 2.6],
        [0.8, -1.8, 2.9],
        [4.5, -2.0, 2.4],
      ]) {
        b.box(px, 1.55, pz, 0.26, ph, 0.26, 0x78350f);
        b.box(px, 1.55 + ph, pz, 1.6, 0.54, 1.6, 0x16a34a);
      }
      // Colorful Kru wooden fishing canoes gliding into the calm bay
      b.box(0.5, 0.84, 2.2, 2.2, 0.36, 0.68, 0x2563eb);
      b.box(0.5, 1.2, 2.2, 1.9, 0.16, 0.72, 0xfacc15);
      b.box(3.2, 0.84, 1.2, 1.95, 0.34, 0.6, 0xdc2626);
      return true;
    }

    case 'lr14eastnimba': {
      // Deep lowland rainforest base transitioning up into steep iron-red Nimba cloud ridges
      b.box(0, 0, 0, 10.6, 0.85, 9.2, 0x14532d);
      b.box(0, 0.85, -0.6, 9.4, 1.45, 7.2, 0x166534);
      // Dramatic iron-rich red laterite escarpment exposed along the ridge flanks
      b.box(-0.6, 2.3, -1.2, 7.8, 1.65, 5.2, 0x9a3412);
      b.box(0.4, 3.95, -1.6, 6.0, 1.65, 3.8, 0xb45309);
      b.box(-0.2, 5.6, -1.9, 4.0, 1.45, 2.6, 0x15803d); // High-altitude montane grass & cloud crest
      b.box(-0.4, 7.05, -2.0, 2.1, 0.95, 1.6, 0x22c55e);
      // Drifting translucent white montane cloud banks hugging the Nimba cliffs!
      b.box(-3.2, 4.4, 0.4, 3.0, 0.58, 1.6, 0xf8fafc, { opacity: 0.78 });
      b.box(2.9, 5.1, -0.3, 2.8, 0.55, 1.5, 0xf1f5f9, { opacity: 0.75 });
      b.box(0.2, 6.2, 0.1, 2.4, 0.48, 1.2, 0xf8fafc, { opacity: 0.72 });
      // Towering emergent rainforest trees on the lower foothills
      for (const [tx, tz, th] of [
        [-3.6, 2.4, 2.4],
        [-1.3, 2.9, 2.8],
        [1.9, 2.6, 2.6],
        [3.9, 1.8, 2.3],
      ]) {
        b.box(tx, 0.85, tz, 0.42, th, 0.42, 0x78350f);
        b.box(tx, 0.85 + th, tz, 2.0, 0.88, 1.9, 0x15803d);
        b.box(tx, 1.65 + th, tz, 1.25, 0.52, 1.2, 0x22c55e);
      }
      // Timber biodiversity ranger lookout deck perched on the lower spur
      b.box(2.2, 2.3, 1.0, 1.7, 0.24, 1.5, 0xb45309);
      b.box(2.2, 2.54, 1.0, 1.45, 0.95, 1.25, 0x78350f);
      b.box(2.2, 3.49, 1.0, 1.85, 0.34, 1.65, 0xa16207);
      return true;
    }

    case 'lr14mountwuteve': {
      // Verdant Lofa County Wologizi rainforest base
      b.box(0, 0, 0, 10.6, 0.78, 9.4, 0x14532d);
      b.box(0, 0.78, -0.2, 9.2, 1.4, 7.8, 0x166534);
      // Towering stepped Precambrian granite massif rising to Liberia's 1,440 m summit!
      b.box(0, 2.18, -0.5, 7.6, 1.65, 6.2, 0x15803d);
      b.box(-0.2, 3.83, -0.7, 5.8, 1.75, 4.6, 0x57534e);
      b.box(0.0, 5.58, -0.8, 4.1, 1.65, 3.3, 0x78716c);
      b.box(-0.15, 7.23, -0.9, 2.4, 1.45, 2.1, 0x57534e);
      b.box(-0.15, 8.68, -0.9, 1.25, 0.95, 1.15, 0xa8a29e); // 1,440 m summit crag
      // Secondary moss-draped western shoulder peak
      b.box(-3.1, 3.6, 0.4, 2.4, 1.75, 2.2, 0x4d7c0f);
      b.box(-3.1, 5.35, 0.4, 1.4, 1.0, 1.3, 0x78716c);
      // Crystal highland headwater stream tumbling down the front ravine
      b.box(1.15, 4.2, 1.55, 0.55, 1.5, 0.42, 0x7dd3fc, { opacity: 0.9 });
      b.box(1.3, 2.2, 2.45, 0.72, 2.0, 0.45, 0x38bdf8, { opacity: 0.88 });
      b.box(1.5, 0.78, 3.45, 1.35, 0.2, 2.1, 0x0ea5e9, { opacity: 0.8 });
      // Cool highland mist ribbons circling the upper granite crags
      b.box(2.5, 6.5, 0.4, 2.6, 0.48, 1.3, 0xf8fafc, { opacity: 0.75 });
      b.box(-2.4, 7.4, -0.2, 2.2, 0.44, 1.15, 0xf1f5f9, { opacity: 0.72 });
      // Dense Wologizi foothill forest canopies
      for (const [tx, tz] of [
        [-3.6, 3.0],
        [-1.4, 3.4],
        [3.6, 2.6],
      ]) {
        b.box(tx, 0.78, tz, 1.7, 1.35, 1.6, 0x15803d);
      }
      return true;
    }

    case 'lr14marshallchimps': {
      // Glassy teal-emerald Farmington River estuary waters
      b.box(0, 0, 0, 11.2, 0.82, 9.6, 0x0f766e);
      b.box(0, 0.82, 0, 10.8, 0.16, 8.8, 0x14b8a6, { opacity: 0.7 });
      // Primary palm-and-mangrove Chimpanzee Sanctuary Island (left-back)
      b.box(-1.65, 0.82, -0.95, 5.8, 0.88, 5.0, 0xfde68a); // Warm sandy shore ring
      b.box(-1.65, 1.7, -1.05, 4.8, 0.92, 4.1, 0x15803d);
      b.box(-1.7, 2.62, -1.2, 3.6, 0.55, 3.0, 0x166534);
      // Secondary & third mangrove islets across the estuary channel
      b.box(3.55, 0.82, -2.0, 3.1, 0.85, 3.0, 0x14532d);
      b.box(3.55, 1.67, -2.0, 2.35, 0.72, 2.2, 0x166534);
      b.box(-4.2, 0.82, 3.1, 2.4, 0.65, 2.2, 0x14532d);
      // Arching dark mangrove prop roots & towering coconut palms on the main isle
      for (const [px, pz, ph] of [
        [-2.8, -1.6, 3.0],
        [-0.6, -1.9, 3.4],
        [-1.8, 0.1, 2.6],
        [3.5, -2.0, 2.6],
      ]) {
        b.box(px, 2.35, pz, 0.3, ph, 0.3, 0x78350f);
        b.box(px, 2.35 + ph, pz, 1.9, 0.65, 1.9, 0x16a34a);
      }
      for (const [rx, rz] of [
        [-4.3, -0.9],
        [1.0, -0.8],
        [2.2, -1.9],
      ]) {
        b.box(rx, 0.88, rz, 0.92, 0.75, 0.6, 0x78350f);
        b.box(rx, 1.63, rz, 1.65, 1.05, 1.5, 0x166534);
      }
      // Friendly wooden caretaker fruit-delivery canoe gliding through the foreground channel
      b.box(1.45, 0.88, 2.65, 3.3, 0.42, 0.96, 0x92400e);
      b.box(1.45, 1.3, 2.65, 1.05, 0.42, 0.74, 0xfacc15); // Basket of golden bananas & mangoes
      b.box(2.45, 1.3, 2.65, 0.4, 0.62, 0.4, 0x0284c7); // Caretaker boatman
      // Sculptural resting chimpanzee silhouettes watching happily from the sandy bank
      for (const [cx, cz] of [
        [-2.1, 0.85],
        [-0.8, 0.75],
      ]) {
        b.box(cx, 1.7, cz, 0.48, 0.6, 0.46, 0x1c1917);
        b.box(cx, 2.3, cz + 0.05, 0.36, 0.36, 0.36, 0x292524);
      }
      return true;
    }

    case 'lr14golaforest': {
      // Dark clear blackwater stream winding through ancient Gola rainforest
      b.box(0, 0, 0, 10.8, 0.85, 9.4, 0x14532d);
      b.box(-0.6, 0.85, 0, 2.8, 0.16, 9.2, 0x0f766e);
      b.box(-0.6, 0.96, 0, 2.0, 0.08, 8.8, 0x2dd4bf, { opacity: 0.55 });
      // Four monumental Upper Guinean emergent trees with wide flared buttress roots
      for (const [tx, tz, th] of [
        [-3.4, -2.0, 5.4],
        [-3.6, 2.1, 4.6],
        [1.2, -3.1, 5.7],
        [3.9, -2.7, 4.8],
      ]) {
        b.box(tx, 0.85, tz, 1.75, 1.15, 1.75, 0x78350f); // Splayed buttress roots
        b.box(tx, 2.0, tz, 0.78, th - 1.0, 0.78, 0x92400e);
        b.box(tx, 0.85 + th, tz, 3.1, 1.25, 2.9, 0x15803d);
        b.box(tx, 2.1 + th, tz, 2.1, 0.72, 2.0, 0x22c55e);
      }
      // Rustic timber jungle footbridge arching over the blackwater stream
      b.box(-0.6, 1.48, 1.65, 3.8, 0.28, 1.25, 0x92400e);
      b.box(-2.35, 0.85, 1.65, 0.4, 1.35, 1.25, 0x78350f);
      b.box(1.15, 0.85, 1.65, 0.4, 1.35, 1.25, 0x78350f);
      b.box(-0.6, 2.05, 1.08, 3.6, 0.14, 0.14, 0xb45309);
      b.box(-0.6, 2.05, 2.22, 3.6, 0.14, 0.14, 0xb45309);
      // Mossy granite cave overhang (right) — iconic nesting shelter for rare white-necked picathartes!
      b.box(3.3, 0.85, 0.95, 3.4, 2.1, 3.6, 0x57534e);
      b.box(2.5, 0.85, 0.95, 1.45, 1.6, 2.3, 0x1c1917); // Dark recessed rock cave
      b.box(2.85, 2.95, 0.95, 3.9, 1.0, 3.7, 0x78716c); // Protruding granite overhang slab
      b.box(2.85, 3.95, 0.95, 3.6, 0.55, 3.3, 0x15803d); // Thick green moss cap
      // Two bright yellow-headed picathartes rockfowl perched by the mossy cave ledge
      b.box(1.95, 1.35, 0.25, 0.32, 0.4, 0.36, 0xf8fafc);
      b.box(1.95, 1.75, 0.25, 0.24, 0.24, 0.26, 0xfacc15);
      return true;
    }

    // ==========================================
    // 🇨🇫 CENTRAL AFRICAN REPUBLIC (+8)
    // ==========================================
    case 'cf14notredamebangui': {
      // Sunlit Bangui cobblestone cathedral plaza
      b.box(0, 0, 0, 10.6, 0.45, 9.6, 0xd6d3d1);
      b.box(0, 0.45, 0, 9.0, 0.32, 8.0, 0xe7e5e4);
      const brick = 0xb91c1c;
      const brickWarm = 0xc2410c;
      const roof = 0x7f1d1d;
      const trim = 0xfef3c7;
      // Main 1937 fired red-brick equatorial nave
      b.box(0, 0.77, -0.75, 5.2, 3.25, 5.4, brick);
      b.box(0, 4.02, -0.75, 5.5, 0.35, 5.7, trim);
      b.box(0, 4.37, -0.75, 4.5, 0.65, 5.3, roof);
      b.box(0, 5.02, -0.75, 2.9, 0.58, 5.1, brickWarm);
      b.box(0, 5.6, -0.75, 1.3, 0.45, 4.9, roof);
      // Distinctive triple-arched red-brick front portico & golden Holy Door
      b.box(0, 0.77, 2.35, 5.0, 2.75, 1.1, brickWarm);
      for (const ax of [-1.45, 0.0, 1.45]) {
        b.box(ax, 0.95, 2.92, 0.78, 1.65, 0.16, 0x451a03);
      }
      b.box(0, 1.05, 2.86, 0.62, 1.45, 0.14, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.65 }); // Holy Door of Mercy
      b.box(0, 3.15, 2.88, 0.95, 0.95, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55 }); // Rose window
      // Bold twin square red-brick Bangui bell towers flanking the facade
      for (const tx of [-3.1, 3.1]) {
        b.box(tx, 0.77, 1.85, 1.65, 5.1, 1.65, brick);
        b.box(tx, 3.45, 1.85, 1.78, 0.24, 1.78, trim);
        b.box(tx, 4.75, 2.7, 0.62, 0.85, 0.14, 0x292524); // Belfry arch
        b.box(tx, 5.87, 1.85, 1.85, 0.3, 1.85, trim);
        b.box(tx, 6.17, 1.85, 1.45, 0.72, 1.45, roof);
        b.box(tx, 6.89, 1.85, 0.82, 0.68, 0.82, brickWarm);
        b.box(tx, 7.57, 1.85, 0.18, 0.72, 0.18, 0xfacc15);
      }
      // Shady Bangui mango trees framing the cathedral square
      for (const [mx, mz] of [
        [-4.1, -2.8],
        [4.1, -2.8],
      ]) {
        b.box(mx, 0.45, mz, 0.34, 1.45, 0.34, 0x78350f);
        b.box(mx, 1.9, mz, 1.75, 1.25, 1.65, 0x15803d);
      }
      return true;
    }

    case 'cf14bogandamuseum': {
      // Ceremonial Avenue Boganda plaza terrace in Bangui
      b.box(0, 0, 0, 11.0, 0.72, 9.4, 0xd6d3d1);
      b.box(0, 0.72, 0, 9.8, 0.42, 8.0, 0xe7e5e4);
      // Crisp white Bangui Independence Triumphal Arch (left-front) with CAR flag accents
      const white = 0xf8fafc;
      b.box(-3.65, 1.14, 1.35, 1.4, 4.1, 1.85, white);
      b.box(-1.25, 1.14, 1.35, 1.4, 4.1, 1.85, white);
      b.box(-2.45, 4.45, 1.35, 4.1, 1.25, 2.0, white);
      b.box(-2.45, 5.7, 1.35, 4.4, 0.36, 2.18, 0x1d4ed8); // CAR blue band
      b.box(-2.45, 6.06, 1.35, 3.8, 0.68, 1.85, white);
      b.box(-2.45, 6.2, 2.34, 0.58, 0.58, 0.14, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 }); // Golden star
      b.box(-2.45, 4.65, 2.38, 0.38, 0.98, 0.12, 0xdc2626); // Vertical red band
      // Colonnaded ochre Barthélemy Boganda Ethnographic Museum pavilion (right-back)
      b.box(2.1, 1.14, -1.2, 5.1, 2.95, 3.9, 0xfef3c7);
      for (const px of [0.1, 1.1, 2.1, 3.1, 4.1]) {
        b.box(px, 1.14, 0.95, 0.26, 2.85, 0.26, 0xd97706);
      }
      for (const wx of [0.9, 2.1, 3.3]) {
        b.box(wx, 1.95, 0.78, 0.68, 1.0, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      }
      b.box(2.1, 4.09, -1.0, 5.6, 0.48, 4.5, 0xb45309);
      b.box(2.1, 4.57, -1.0, 4.4, 0.46, 3.3, 0x92400e);
      b.box(2.1, 5.03, -1.0, 2.9, 0.36, 2.2, 0x78350f);
      // Forecourt ceremonial Kundi arched-harp heritage sculpture plinth & mango shade trees
      b.box(2.3, 1.14, 2.55, 1.55, 0.78, 1.55, 0x78716c);
      b.box(2.3, 1.92, 2.55, 0.38, 1.35, 0.72, 0x78350f);
      b.box(2.3, 2.95, 2.85, 0.28, 0.78, 0.92, 0xfacc15);
      for (const [mx, mz] of [
        [-3.9, -2.8],
        [-1.8, -2.9],
      ]) {
        b.box(mx, 1.14, mz, 0.36, 1.5, 0.36, 0x78350f);
        b.box(mx, 2.64, mz, 1.95, 1.25, 1.85, 0x15803d);
      }
      return true;
    }

    case 'cf14lobayeforest': {
      // Rich red equatorial laterite clearing surrounded by Lobaye forest moss
      b.box(0, 0, 0, 11.0, 0.85, 9.6, 0x14532d);
      b.box(0, 0.85, 0.4, 7.2, 0.32, 6.6, 0xb45309); // Red laterite forest village clearing
      // Warm evening forest hearth fire glowing at the center of the Aka camp
      b.box(0, 1.17, 0.75, 1.05, 0.3, 1.05, 0x57534e);
      b.box(0, 1.47, 0.75, 0.56, 0.68, 0.56, 0xf97316, { emissive: 0xf97316, emissiveIntensity: 1.1 });
      b.box(0, 2.05, 0.75, 0.3, 0.38, 0.3, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      // Four iconic domed woven-leaf "mongulu" Aka shelters encircling the hearth
      for (const [hx, hz] of [
        [-2.2, 0.45],
        [2.2, 0.45],
        [-0.95, -1.75],
        [1.45, -1.7],
      ]) {
        b.box(hx, 1.17, hz, 2.2, 0.82, 2.2, 0x3f6212);
        b.box(hx, 1.99, hz, 1.75, 0.62, 1.75, 0x4d7c0f);
        b.box(hx, 2.61, hz, 1.08, 0.45, 1.08, 0x65a30d);
        b.box(hx, 1.17, hz + 1.04, 0.6, 0.72, 0.24, 0x292524); // Low arched doorway
      }
      // Carved wooden percussion drums beside the hearth
      b.box(-0.95, 1.17, 1.95, 0.34, 0.62, 0.34, 0x78350f);
      b.box(0.95, 1.17, 1.95, 0.36, 0.7, 0.36, 0x92400e);
      // Towering Congo Basin hardwood forest giants framing the Lobaye clearing
      for (const [tx, tz, th] of [
        [-4.2, -2.9, 5.2],
        [0.0, -3.7, 5.8],
        [4.2, -2.9, 5.0],
        [-4.4, 2.4, 4.4],
        [4.4, 2.3, 4.5],
      ]) {
        b.box(tx, 0.85, tz, 0.74, th, 0.74, 0x78350f);
        b.box(tx, 0.85 + th, tz, 2.95, 1.28, 2.75, 0x15803d);
        b.box(tx, 2.1 + th, tz, 1.95, 0.72, 1.85, 0x22c55e);
      }
      return true;
    }

    case 'cf14mountngaoui': {
      // Rolling golden-olive Yadé Massif highland grasslands
      b.box(0, 0, 0, 10.8, 0.68, 9.4, 0x65a30d);
      b.box(0, 0.68, -0.2, 9.4, 1.2, 8.0, 0x84cc16);
      b.box(0, 1.88, -0.4, 7.6, 1.45, 6.2, 0xa16207);
      // Sculptural weathered rose-grey Precambrian granite dome & split summit tors (1,410 m)
      const granite = 0x78716c;
      const roseGranite = 0xa8a29e;
      const darkGranite = 0x57534e;
      b.box(0, 3.33, -0.5, 5.8, 1.65, 4.6, darkGranite);
      b.box(-0.5, 4.98, -0.6, 3.8, 1.85, 3.2, granite);
      b.box(1.9, 4.75, -0.2, 2.2, 1.55, 2.3, roseGranite); // Twin split granite boulder tor
      b.box(-0.4, 6.83, -0.7, 2.4, 1.55, 2.1, roseGranite);
      b.box(-0.4, 8.38, -0.7, 1.25, 0.85, 1.15, 0xd6d3d1); // 1,410 m summit rock crown
      // High-altitude stone summit cairn & survey marker
      b.box(-0.4, 9.23, -0.7, 0.45, 0.45, 0.45, 0xfacc15);
      // Scattered highland granite inselberg boulders & windswept savanna shrubs
      for (const [bx, bz, bs] of [
        [-3.4, 2.2, 1.4],
        [3.3, 2.0, 1.6],
        [0.4, 2.9, 1.25],
      ]) {
        b.box(bx, 0.68, bz, bs, bs * 0.82, bs * 0.9, granite);
      }
      for (const [sx, sz] of [
        [-3.9, -2.5],
        [3.8, -2.6],
        [-2.0, 3.2],
      ]) {
        b.box(sx, 0.68, sz, 1.45, 0.85, 1.35, 0x3f6212);
      }
      return true;
    }

    case 'cf14baminguipark': {
      // Sweeping golden Sudanian savanna terrain carved by a dramatic C-shaped Bangoran River oxbow
      b.box(0, 0, 0, 11.0, 0.92, 9.6, 0xca8a04);
      b.box(0.4, 0.92, 0.4, 8.8, 0.28, 7.8, 0xd97706);
      // Distant red-sandstone northern savanna inselberg bluff (back-left)
      b.box(-3.2, 0.92, -3.1, 4.0, 1.65, 2.8, 0x9a3412);
      b.box(-3.3, 2.57, -3.2, 2.9, 1.1, 2.0, 0xb45309);
      // Glassy turquoise C-shaped Bangoran oxbow lagoon
      b.box(1.4, 1.05, 2.2, 6.6, 0.22, 2.2, 0x0284c7);
      b.box(3.5, 1.05, -0.2, 2.4, 0.22, 4.8, 0x0ea5e9);
      b.box(1.5, 1.05, -2.3, 6.0, 0.22, 2.0, 0x0284c7);
      b.box(1.6, 1.2, 2.2, 5.8, 0.1, 1.5, 0x38bdf8, { opacity: 0.75 });
      // Lush emerald riverine meadow nestled inside the oxbow peninsula
      b.box(0.2, 1.15, -0.1, 4.1, 0.52, 2.9, 0x65a30d);
      // Tall slender fan-crowned borassus palms clustering along the riverine savanna
      for (const [px, pz, ph] of [
        [-2.8, -1.6, 3.8],
        [-1.1, -3.2, 4.2],
        [0.4, -0.3, 3.6],
        [-3.4, 1.9, 4.0],
        [4.4, 2.7, 3.4],
        [-0.8, 2.9, 3.5],
      ]) {
        b.box(px, 1.15, pz, 0.34, ph, 0.34, 0x78716c);
        b.box(px, 1.15 + ph, pz, 1.85, 0.78, 1.85, 0x15803d);
        b.box(px, 1.9 + ph, pz, 1.2, 0.48, 1.2, 0x22c55e);
      }
      // Sculptural red-clay northern savanna termite cathedral mounds
      for (const [mx, mz, mh] of [
        [-3.8, -0.2, 2.1],
        [-2.5, 0.5, 1.55],
      ]) {
        b.box(mx, 0.92, mz, 1.25, mh * 0.55, 1.25, 0x9a3412);
        b.box(mx, 0.92 + mh * 0.55, mz, 0.75, mh * 0.45, 0.75, 0xb45309);
      }
      // Two basking hippo silhouettes surfacing inside the glassy oxbow bend
      b.box(2.1, 1.22, 2.2, 1.2, 0.46, 0.72, 0x57534e);
      b.box(3.5, 1.22, 0.3, 0.76, 0.46, 1.2, 0x44403c);
      return true;
    }

    case 'cf14bambaribridge': {
      // Broad sunlit Ouaka River & terraced red-earth Bambari market riverbanks
      b.box(0, 0, 0, 11.4, 0.82, 9.0, 0x0284c7);
      b.box(0, 0.82, 0, 10.8, 0.16, 7.8, 0x38bdf8, { opacity: 0.65 });
      b.box(-4.4, 0.82, 0, 2.7, 1.75, 8.6, 0xb45309);
      b.box(4.4, 0.82, 0, 2.7, 1.75, 8.6, 0xb45309);
      // Heavy stone masonry bridge piers standing in the Ouaka River
      for (const px of [-2.0, 2.0]) {
        b.box(px, 0.82, -0.1, 1.1, 2.05, 2.6, 0x78716c);
      }
      // Historic riveted steel Pratt-truss Bambari Bridge span!
      const steel = 0x64748b;
      const steelLight = 0x94a3b8;
      b.box(0, 2.62, -0.1, 9.4, 0.42, 2.35, 0x475569); // Road deck
      // Upper steel truss chords & vertical portal posts
      b.box(0, 4.55, -1.2, 7.8, 0.26, 0.24, steel);
      b.box(0, 4.55, 1.0, 7.8, 0.26, 0.24, steel);
      for (const vx of [-3.6, -2.4, -1.2, 0.0, 1.2, 2.4, 3.6]) {
        b.box(vx, 3.04, -1.2, 0.24, 1.55, 0.24, steelLight);
        b.box(vx, 3.04, 1.0, 0.24, 1.55, 0.24, steelLight);
        b.box(vx, 4.55, -0.1, 0.22, 0.22, 2.2, steel); // Overhead lateral cross-beams
      }
      // Colorful Bambari riverbank savanna market stalls & mango shade trees (both banks)
      b.box(-4.35, 2.57, 2.5, 1.8, 1.2, 1.8, 0xfef3c7);
      b.box(-4.35, 3.77, 2.5, 2.05, 0.34, 2.05, 0xdc2626);
      b.box(-4.35, 2.57, -2.6, 1.8, 1.2, 1.8, 0xfef3c7);
      b.box(-4.35, 3.77, -2.6, 2.05, 0.34, 2.05, 0x2563eb);
      b.box(4.35, 2.57, 2.5, 1.75, 1.15, 1.75, 0xfef3c7);
      b.box(4.35, 3.72, 2.5, 2.0, 0.34, 2.0, 0xeab308);
      b.box(4.4, 2.57, -2.5, 0.38, 1.45, 0.38, 0x78350f);
      b.box(4.4, 4.02, -2.5, 1.95, 1.3, 1.85, 0x15803d);
      // Two wooden dugout pirogues gliding beneath the truss bridge
      b.box(-0.2, 0.88, 2.4, 0.62, 0.32, 2.25, 0x78350f);
      b.box(0.8, 0.88, -2.5, 0.58, 0.32, 2.05, 0x92400e);
      return true;
    }

    case 'cf14kottofalls': {
      // Wide roaring turquoise Kembé rapids basin below
      b.box(0, 0, 1.5, 11.0, 0.58, 6.2, 0x0891b2);
      b.box(0, 0.58, 1.8, 10.2, 0.14, 4.8, 0x22d3ee, { opacity: 0.72 });
      // Wide two-tiered fractured dark-laterite river ledges spanning the entire river width
      b.box(0, 0, -2.6, 10.8, 2.85, 2.8, 0x292524);
      b.box(0, 2.85, -2.8, 10.6, 0.36, 2.4, 0x0284c7); // Broad upper Kotto River channel
      b.box(0, 0, -0.5, 10.6, 1.55, 2.0, 0x44403c); // Lower rock step
      // Three wide roaring whitewater cataract chutes tumbling down both rock terraces!
      for (const cx of [-3.3, 0.0, 3.3]) {
        b.box(cx, 1.6, -1.35, 2.15, 1.45, 0.55, 0xe0f2fe, { opacity: 0.92 });
        b.box(cx, 1.4, -0.65, 2.35, 0.36, 1.15, 0x7dd3fc, { opacity: 0.88 });
        b.box(cx, 0.6, 0.35, 2.45, 1.05, 0.55, 0xf0f9ff, { opacity: 0.92 });
        b.box(cx, 0.65, 1.05, 2.75, 0.42, 1.05, 0xf8fafc, { opacity: 0.82 }); // Mist plume
      }
      // Two lush emerald palm-crowned boulder islets dividing the raging chutes
      for (const [ix, iz] of [
        [-1.65, -0.8],
        [1.65, -0.8],
      ]) {
        b.box(ix, 1.55, iz, 1.35, 1.45, 1.65, 0x57534e);
        b.box(ix, 3.0, iz, 1.25, 0.45, 1.45, 0x15803d);
        b.box(ix, 3.45, iz, 0.24, 1.9, 0.24, 0x78350f);
        b.box(ix, 5.35, iz, 1.55, 0.55, 1.55, 0x16a34a);
      }
      // Lush Basse-Kotto jungle riverbanks framing left & right
      for (const [bx, bz] of [
        [-4.6, -2.5],
        [4.6, -2.5],
        [-4.7, 0.2],
        [4.7, 0.2],
      ]) {
        b.box(bx, 2.8, bz, 1.8, 1.45, 2.0, 0x15803d);
      }
      return true;
    }

    case 'cf14tatasenoussi': {
      // Sweeping golden northern Dar al-Kuti savanna plain
      b.box(0, 0, 0, 10.8, 0.55, 9.4, 0xca8a04);
      // Dramatic steep red-sandstone Ndélé escarpment plateau rising abruptly
      b.box(0, 0.55, -0.35, 8.8, 1.65, 6.8, 0x9a3412);
      b.box(0, 2.2, -0.45, 7.6, 1.25, 5.8, 0xb45309);
      const mud = 0xd97706;
      const mudLight = 0xeab308;
      const mudDark = 0x92400e;
      // 1896 Fortified Tata perimeter mud-brick & stone rampart walls
      b.box(0, 3.45, 1.85, 6.4, 1.65, 0.62, mud); // Front rampart
      b.box(0, 3.45, -2.55, 6.4, 1.65, 0.62, mud); // Rear rampart
      b.box(-2.9, 3.45, -0.35, 0.62, 1.65, 4.4, mudDark); // Left rampart
      b.box(2.9, 3.45, -0.35, 0.62, 1.65, 4.4, mudDark); // Right rampart
      // Arched central Tata fortress gateway
      b.box(0, 3.55, 2.18, 1.05, 1.25, 0.18, 0x292524);
      // Crenellations along the front wall
      for (const mx of [-2.1, -1.1, 1.1, 2.1]) {
        b.box(mx, 5.1, 1.85, 0.48, 0.42, 0.58, mudLight);
      }
      // Four stout tapered corner Sahelian watchtowers with protruding wooden toron beams
      for (const [tx, tz] of [
        [-3.05, 1.9],
        [3.05, 1.9],
        [-3.05, -2.6],
        [3.05, -2.6],
      ]) {
        b.box(tx, 3.45, tz, 1.28, 2.2, 1.28, mud);
        b.box(tx, 5.65, tz, 1.02, 1.15, 1.02, mudLight);
        b.box(tx, 6.8, tz, 0.42, 0.45, 0.42, mudDark);
      }
      // Royal inner Dar al-Kuti Sultan's palace compound inside the citadel
      b.box(0, 3.45, -0.65, 3.5, 2.15, 2.5, mudLight);
      b.box(0, 5.6, -0.65, 3.8, 0.35, 2.8, mudDark);
      b.box(0, 5.95, -0.65, 2.1, 0.95, 1.65, mud);
      // Savanna acacia trees at the foot of the Ndélé escarpment
      for (const [ax, az] of [
        [-4.2, 3.2],
        [4.1, 3.0],
      ]) {
        b.box(ax, 0.55, az, 0.28, 1.65, 0.28, 0x78350f);
        b.box(ax, 2.2, az, 1.85, 0.52, 1.65, 0x4d7c0f);
      }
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
