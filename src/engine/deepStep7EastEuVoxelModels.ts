import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 7 — Ukraine (+8), Bulgaria (+8), Serbia (+8), Slovakia (+8) = 32 models
export function buildDeepStep7EastEuVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇺🇦 UKRAINE (+8)
    // ==========================================
    case 'ua7khotynfortress': {
      // Dniester River curling beneath the northern cliff
      b.box(0, 0, 3.2, 13.4, 0.5, 5.4, 0x0369a1);
      b.box(0, 0.46, 3.4, 12.6, 0.1, 4.4, 0x38bdf8, { opacity: 0.72 });
      // Steep grassy Bukovina limestone escarpment
      b.box(0, 0, -1.6, 12.8, 1.35, 6.2, 0x4d7c0f);
      b.box(0, 1.35, -1.8, 11.2, 1.15, 5.4, 0x78716c);
      b.box(0, 2.5, -1.8, 9.8, 0.65, 4.8, 0xa8a29e);
      // Iconic 40 m pale limestone fortress curtain walls with dark weathering & inlaid red-brick step patterns!
      const stone = 0xd6d3d1;
      const dampStone = 0x57534e;
      const redBrick = 0x991b1b;
      const darkRoof = 0x3f2e21;
      b.box(0, 3.15, -1.9, 7.6, 4.6, 4.0, stone);
      // Dark weathered streaks & geometric red-brick cross bands across front wall
      b.box(-1.8, 4.8, 0.14, 1.4, 2.4, 0.14, dampStone);
      b.box(1.7, 5.1, 0.14, 1.2, 2.1, 0.14, dampStone);
      for (const bx of [-2.4, -0.8, 0.8, 2.4]) {
        b.box(bx, 5.8, 0.16, 0.85, 0.35, 0.14, redBrick);
        b.box(bx, 5.5, 0.16, 0.35, 0.95, 0.14, redBrick);
        b.box(bx, 4.3, 0.16, 1.1, 0.25, 0.14, redBrick);
      }
      // Five cylindrical medieval Khotyn towers crowned with steep conical timber shingle roofs
      const towers: [number, number, number, number][] = [
        [-3.9, 0.1, 1.7, 5.4],
        [3.9, 0.1, 1.7, 5.6],
        [-3.7, -3.7, 1.65, 5.8],
        [3.7, -3.7, 1.65, 5.5],
        [0.0, -3.9, 2.0, 6.5], // Towering Northern Citadel Tower
      ];
      for (const [tx, tz, tw, th] of towers) {
        b.box(tx, 3.15, tz, tw, th, tw, stone);
        b.box(tx, 3.15 + th * 0.65, tz, tw + 0.14, 0.32, tw + 0.14, redBrick);
        // Steep tiered conical roof
        b.box(tx, 3.15 + th, tz, tw + 0.3, 0.65, tw + 0.3, darkRoof);
        b.box(tx, 3.8 + th, tz, tw * 0.8, 0.85, tw * 0.8, darkRoof);
        b.box(tx, 4.65 + th, tz, tw * 0.45, 0.9, tw * 0.45, darkRoof);
        b.box(tx, 5.55 + th, tz, 0.24, 0.7, 0.24, 0x1c1917);
      }
      // Inner courtyard castle hall & warm torch-lit embrasures
      b.box(0, 7.75, -1.9, 5.2, 1.1, 2.6, 0x7c2d12);
      for (const wx of [-2.0, 0.0, 2.0]) {
        b.box(wx, 6.6, 0.18, 0.36, 0.6, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Timber wooden approach bridge over moat
      b.box(0, 2.75, 1.35, 1.5, 0.3, 2.6, 0x92400e);
      b.box(-0.65, 3.05, 1.35, 0.16, 0.45, 2.6, 0x78350f);
      b.box(0.65, 3.05, 1.35, 0.16, 0.45, 2.6, 0x78350f);
      return true;
    }

    case 'ua7mounthoverla': {
      // Carpathian conifer valley & glacial Prut headwater stream
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x166534);
      b.box(-3.4, 0.66, 3.6, 4.6, 0.16, 1.8, 0x38bdf8, { opacity: 0.82 });
      // Stepped Chornohora alpine massif rising to Mount Hoverla's iconic 2,061 m pyramid
      const layers: [number, number, number, number, number, number, number][] = [
        [0, 0.7, -0.3, 11.4, 1.5, 10.0, 0x15803d],
        [0, 2.2, -0.35, 9.6, 1.5, 8.4, 0x4d7c0f],
        [0, 3.7, -0.4, 7.8, 1.5, 6.8, 0x65a30d],
        [0, 5.2, -0.45, 6.0, 1.45, 5.2, 0x78716c],
        [0, 6.65, -0.45, 4.4, 1.35, 3.9, 0xa8a29e],
        [0, 8.0, -0.45, 3.0, 1.15, 2.7, 0xe2e8f0], // Late-spring snowcap
        [0, 9.15, -0.45, 1.9, 0.85, 1.8, 0xf8fafc],
      ];
      for (const [lx, ly, lz, sx, sy, sz, col] of layers) {
        b.box(lx, ly, lz, sx, sy, sz, col);
      }
      // Neighboring Breskul & Petros shoulder ridges
      b.box(-4.2, 2.2, -1.8, 3.6, 2.6, 3.8, 0x4d7c0f);
      b.box(-4.2, 4.8, -1.8, 2.2, 1.4, 2.4, 0x78716c);
      b.box(4.3, 2.2, -1.4, 3.4, 2.3, 3.4, 0x3f6212);
      b.box(4.3, 4.5, -1.4, 2.0, 1.1, 2.0, 0x78716c);
      // Lingering Carpathian snow drifts down the eastern cirque
      b.box(1.9, 6.3, 1.2, 1.4, 0.45, 1.2, 0xf1f5f9);
      b.box(-1.6, 7.1, 0.9, 1.2, 0.4, 1.0, 0xf8fafc);
      // Iconic Hoverla 2,061 m summit monuments: stone obelisk, metal cross & blue-yellow Ukrainian flag/trident!
      b.box(-0.45, 10.0, -0.45, 0.55, 1.65, 0.55, 0xcbd5e1);
      b.box(-0.45, 11.65, -0.45, 0.35, 0.45, 0.35, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      // Summit cross
      b.box(0.45, 10.0, -0.45, 0.2, 1.9, 0.2, 0x94a3b8);
      b.box(0.45, 11.2, -0.45, 0.95, 0.2, 0.2, 0x94a3b8);
      // Ukrainian blue-and-gold pennant fluttering at the peak
      b.box(0.0, 10.0, 0.2, 0.14, 2.2, 0.14, 0x475569);
      b.box(0.48, 11.75, 0.2, 0.85, 0.3, 0.1, 0x0284c7, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(0.48, 11.45, 0.2, 0.85, 0.3, 0.1, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.35 });
      // Carpathian spruce timberline pines around the base
      const trees: [number, number, number][] = [
        [-4.8, 0.7, 2.4], [-3.6, 0.7, 4.3], [-1.2, 0.7, 4.6], [1.6, 0.7, 4.4],
        [4.5, 0.7, 2.8], [5.1, 0.7, 0.4], [-5.2, 0.7, -0.4], [3.5, 2.2, 2.4],
      ];
      for (const [tx, ty, tz] of trees) {
        b.box(tx, ty, tz, 0.28, 0.5, 0.28, 0x78350f);
        b.box(tx, ty + 0.5, tz, 0.95, 0.95, 0.95, 0x14532d);
        b.box(tx, ty + 1.45, tz, 0.6, 0.8, 0.6, 0x166534);
      }
      return true;
    }

    case 'ua7lakesynevyr': {
      // Mountain bowl rim of Gorgany Carpathians
      b.box(0, 0, 0, 13.4, 0.75, 12.2, 0x14532d);
      // Emerald mirror waters of Lake Synevyr ("Sea Eye")
      b.box(0, 0.75, 0.3, 9.6, 0.45, 8.2, 0x047857);
      b.box(0, 1.15, 0.3, 8.6, 0.14, 7.2, 0x10b981, { opacity: 0.78 });
      // Steep pine-covered mountain slopes encircling the lake basin
      b.box(0, 0.75, -4.8, 13.0, 3.6, 2.8, 0x166534);
      b.box(0, 4.35, -5.0, 10.6, 2.2, 2.2, 0x15803d);
      b.box(-5.6, 0.75, -0.8, 2.4, 3.0, 9.4, 0x166534);
      b.box(5.6, 0.75, -0.8, 2.4, 2.8, 9.4, 0x15803d);
      // Iconic tiny central "pupil" islet floating in the exact center of the Sea Eye!
      b.box(0, 1.2, 0.2, 1.9, 0.55, 1.7, 0x65a30d);
      b.box(0, 1.75, 0.2, 1.25, 0.35, 1.15, 0x78716c);
      // Tiny pine & rustic flagstaff on the islet
      b.box(-0.25, 2.1, 0.15, 0.22, 0.45, 0.22, 0x78350f);
      b.box(-0.25, 2.55, 0.15, 0.75, 0.85, 0.75, 0x14532d);
      b.box(-0.25, 3.4, 0.15, 0.45, 0.65, 0.45, 0x166534);
      // Wooden viewing jetty extending from front shoreline
      b.box(-0.8, 1.25, 3.9, 1.4, 0.25, 2.4, 0x92400e);
      b.box(-1.42, 1.5, 3.9, 0.14, 0.4, 2.3, 0x78350f);
      b.box(-0.18, 1.5, 3.9, 0.14, 0.4, 2.3, 0x78350f);
      // Iconic 13 m carved wooden sculpture of lovers Syn & Vyr on the eastern shore!
      b.box(3.7, 1.2, 2.4, 1.6, 0.6, 1.5, 0x78716c);
      b.box(3.4, 1.8, 2.4, 0.65, 3.8, 0.65, 0x9a3412); // Syn carved mahogany pillar
      b.box(4.05, 1.8, 2.4, 0.6, 3.4, 0.6, 0xb45309); // Vyr carved mahogany pillar
      b.box(3.72, 5.2, 2.4, 1.35, 0.55, 0.7, 0xc2410c); // Carved embracing crown
      // Dense ring of tall Carpathian silver firs around the lake
      const firs: [number, number, number][] = [
        [-5.2, 3.75, -3.6], [-2.8, 6.55, -5.0], [0.2, 6.55, -5.1], [3.2, 6.55, -4.9],
        [5.3, 3.55, -3.2], [-5.4, 3.75, 0.4], [-5.3, 3.75, 3.0], [5.4, 3.55, 0.6],
      ];
      for (const [fx, fy, fz] of firs) {
        b.box(fx, fy, fz, 0.28, 0.5, 0.28, 0x78350f);
        b.box(fx, fy + 0.5, fz, 1.1, 1.15, 1.1, 0x064e3b);
        b.box(fx, fy + 1.65, fz, 0.72, 0.95, 0.72, 0x065f46);
        b.box(fx, fy + 2.6, fz, 0.36, 0.7, 0.36, 0x047857);
      }
      return true;
    }

    case 'ua7palanokcastle': {
      // Latorytsia flat plain & extinct 68 m volcanic cone
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x4d7c0f);
      // Steep tiered volcanic hill
      b.box(0, 0.65, 0, 11.2, 1.6, 10.2, 0x3f6212);
      b.box(0, 2.25, -0.2, 9.2, 1.75, 8.2, 0x57534e);
      b.box(0, 4.0, -0.4, 7.6, 1.3, 6.6, 0x78716c);
      const white = 0xf8fafc;
      const cream = 0xe7dcc8;
      const tile = 0xb91c1c;
      // Lower Castle bastion terrace (front)
      b.box(0, 4.0, 2.9, 5.2, 1.8, 2.0, cream);
      b.box(-2.4, 4.0, 3.5, 1.3, 2.3, 1.3, white);
      b.box(-2.4, 6.3, 3.5, 1.45, 0.85, 1.45, tile);
      b.box(2.4, 4.0, 3.5, 1.3, 2.3, 1.3, white);
      b.box(2.4, 6.3, 3.5, 1.45, 0.85, 1.45, tile);
      // Stone ramp bridge linking Lower to Middle bastion
      b.box(0, 4.8, 1.6, 1.25, 0.55, 1.6, 0xd6d3d1);
      // Middle Castle fortified terrace
      b.box(0, 5.3, 0.1, 6.8, 2.2, 4.8, cream);
      b.box(-3.2, 5.3, 0.1, 1.5, 3.0, 4.2, white);
      b.box(-3.2, 8.3, 0.1, 1.65, 0.9, 4.4, tile);
      b.box(3.2, 5.3, 0.1, 1.5, 3.0, 4.2, white);
      b.box(3.2, 8.3, 0.1, 1.65, 0.9, 4.4, tile);
      // Upper Castle Princely Citadel crowning the volcanic summit!
      b.box(0, 7.5, -1.1, 4.8, 2.9, 3.6, white);
      b.box(0, 10.4, -1.1, 5.0, 1.05, 3.8, tile);
      // Tall Renaissance clock & watchtower rising above the Upper Castle
      b.box(-1.6, 7.5, -2.0, 1.65, 4.6, 1.65, white);
      b.box(-1.6, 12.1, -2.0, 1.85, 0.85, 1.85, tile);
      b.box(-1.6, 12.95, -2.0, 0.95, 1.05, 0.95, 0x991b1b);
      // Corner cylindrical corner turrets & warm glowing palace windows
      b.box(2.1, 7.5, -2.2, 1.2, 3.8, 1.2, cream);
      b.box(2.1, 11.3, -2.2, 1.35, 1.1, 1.35, tile);
      for (const wx of [-1.2, 0.0, 1.2]) {
        b.box(wx, 8.7, 0.74, 0.42, 0.75, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      b.box(-1.6, 10.7, -1.14, 0.55, 0.55, 0.14, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.8 });
      return true;
    }

    case 'ua7khortytsiaisland': {
      // Wide turquoise Dnipro River channels flanking Khortytsia Island
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0284c7);
      b.box(0, 0.52, 0, 12.8, 0.08, 11.6, 0x38bdf8, { opacity: 0.68 });
      // Rugged Precambrian granite cliffs of Khortytsia rising from the Dnipro
      b.box(0, 0.55, -0.3, 9.6, 1.75, 8.2, 0x57534e);
      b.box(0, 2.3, -0.4, 8.6, 1.1, 7.2, 0x78716c);
      b.box(0, 3.4, -0.4, 8.0, 0.45, 6.6, 0x65a30d); // Steppe island plateau
      // Sharpened oak log palisade ringing the Zaporizhian Sich Cossack fortress
      const log = 0x78350f;
      const timber = 0x92400e;
      const shingle = 0x451a03;
      b.box(0, 3.85, 2.4, 6.8, 1.45, 0.38, log);
      b.box(0, 3.85, -3.2, 6.8, 1.45, 0.38, log);
      b.box(-3.4, 3.85, -0.4, 0.38, 1.45, 5.6, log);
      b.box(3.4, 3.85, -0.4, 0.38, 1.45, 5.6, log);
      // Four timber Cossack corner watchtowers & gatehouse tower
      for (const [wx, wz] of [[-3.4, 2.4], [3.4, 2.4], [-3.4, -3.2], [3.4, -3.2]]) {
        b.box(wx, 3.85, wz, 1.25, 2.6, 1.25, timber);
        b.box(wx, 6.45, wz, 1.55, 0.75, 1.55, shingle);
        b.box(wx, 7.2, wz, 0.85, 0.65, 0.85, shingle);
      }
      // Iconic three-domed wooden Cossack Baroque Church of the Intercession inside the Sich!
      b.box(0, 3.85, -0.7, 3.8, 2.6, 2.2, 0xb45309);
      // Three tiered octagonal timber cupolas (left, taller center, right)
      const domes: [number, number, number][] = [
        [-1.35, 1.1, 1.4],
        [0.0, 1.45, 2.4],
        [1.35, 1.1, 1.4],
      ];
      for (const [dx, dw, dh] of domes) {
        b.box(dx, 6.45, -0.7, dw, dh, dw, 0x92400e);
        b.box(dx, 6.45 + dh, -0.7, dw * 0.75, 0.7, dw * 0.75, 0x15803d); // Green copper-patina wooden roof
        b.box(dx, 7.15 + dh, -0.7, 0.35, 0.55, 0.35, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      }
      // Cossack wooden chaika riverboat moored along the granite shore
      b.box(-2.4, 0.55, 4.6, 3.0, 0.45, 0.95, 0x78350f);
      b.box(-2.4, 1.0, 4.6, 0.14, 1.6, 0.14, 0x92400e);
      b.box(-1.95, 1.5, 4.6, 0.85, 0.95, 0.12, 0xf8fafc);
      return true;
    }

    case 'ua7akkermanfortress': {
      // Broad Dniester Estuary (Black Sea) waters
      b.box(0, 0, 3.2, 13.4, 0.55, 5.8, 0x0284c7);
      b.box(0, 0.52, 3.4, 12.6, 0.08, 4.8, 0x38bdf8, { opacity: 0.72 });
      // Sun-bleached limestone coastal plateau & rock-cut outer moat
      b.box(0, 0, -1.7, 13.0, 1.4, 6.8, 0xd6c3a5);
      b.box(0, 1.4, -1.8, 11.8, 0.45, 5.8, 0x65a30d);
      const limestone = 0xe7dcc8;
      const trim = 0xc2b299;
      const roof = 0x7c2d12;
      // Outer coastal fortress curtain walls & crenellated towers
      b.box(0, 1.85, 0.9, 10.4, 2.6, 0.75, limestone);
      b.box(0, 1.85, -4.3, 10.4, 2.6, 0.75, limestone);
      b.box(-5.0, 1.85, -1.7, 0.75, 2.6, 5.4, limestone);
      b.box(5.0, 1.85, -1.7, 0.75, 2.6, 5.4, limestone);
      // Iconic Outer Main Gatehouse & perimeter bastions (including Ovid's Tower)
      const outerTowers: [number, number, number, number][] = [
        [-5.0, 0.9, 1.45, 3.8],
        [-1.6, 0.9, 1.4, 3.6],
        [1.8, 0.9, 1.55, 4.1], // Main Kiliya Gatehouse Tower
        [5.0, 0.9, 1.45, 3.7],
        [-5.0, -4.3, 1.4, 3.7],
        [5.0, -4.3, 1.4, 3.8],
      ];
      for (const [tx, tz, tw, th] of outerTowers) {
        b.box(tx, 1.85, tz, tw, th, tw, trim);
        b.box(tx, 1.85 + th, tz, tw + 0.18, 0.45, tw + 0.18, limestone);
      }
      // Iconic Genoese Four-Tower Inner Citadel crowning the estuary shore!
      b.box(-0.8, 1.85, -2.0, 4.6, 3.6, 3.4, limestone);
      for (const [cx, cz] of [[-2.9, -0.4], [1.3, -0.4], [-2.9, -3.6], [1.3, -3.6]]) {
        b.box(cx, 1.85, cz, 1.5, 5.4, 1.5, trim);
        b.box(cx, 7.25, cz, 1.7, 0.7, 1.7, roof);
        b.box(cx, 7.95, cz, 0.9, 0.65, 0.9, roof);
      }
      // Surviving medieval stone minaret needle inside the outer bailey
      b.box(3.1, 1.85, -2.2, 0.85, 5.8, 0.85, limestone);
      b.box(3.1, 7.65, -2.2, 0.55, 0.75, 0.55, trim);
      // Warm gate arch glow
      b.box(1.8, 2.35, 1.65, 0.75, 1.25, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'ua7poltavarotunda': {
      // Lush twin hills separated by the Vorskla valley green park
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x15803d);
      b.box(0, 0.68, 4.2, 12.8, 0.12, 2.0, 0x0284c7, { opacity: 0.82 }); // Vorskla River shimmer
      // Left hill: Ivanova Hora supporting Poltava's iconic White Rotunda!
      b.box(-3.4, 0.7, 0.4, 5.4, 2.0, 5.4, 0x4d7c0f);
      b.box(-3.4, 2.7, 0.4, 4.4, 0.45, 4.4, 0xe2e8f0); // Stone belvedere terrace
      // Semicircular 8-column neoclassical White Rotunda
      const rotundaCols: [number, number][] = [
        [-4.9, 1.3], [-4.8, -0.3], [-3.9, -1.1], [-2.9, -1.1], [-2.0, -0.3], [-1.9, 1.3],
      ];
      for (const [cx, cz] of rotundaCols) {
        b.box(cx, 3.15, cz, 0.36, 2.6, 0.36, 0xf8fafc);
      }
      // Curved white neoclassical entablature crowning the horseshoe colonnade
      b.box(-3.4, 5.75, -1.0, 3.4, 0.55, 0.65, 0xf8fafc);
      b.box(-4.85, 5.75, 0.35, 0.65, 0.55, 2.6, 0xf8fafc);
      b.box(-1.95, 5.75, 0.35, 0.65, 0.55, 2.6, 0xf8fafc);
      // Warm evening lantern glow under the rotunda
      b.box(-3.4, 3.5, 0.2, 0.65, 0.65, 0.65, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Right hill: Seven-Domed Cross Exaltation Monastery & 47 m Bell Tower!
      b.box(2.8, 0.7, -1.1, 6.4, 2.4, 6.8, 0x4d7c0f);
      // White Ukrainian Cossack Baroque cathedral body
      b.box(2.5, 3.1, -0.6, 4.2, 3.0, 3.4, 0xf8fafc);
      b.box(2.5, 6.1, -0.6, 4.4, 0.35, 3.6, 0x15803d); // Emerald roof cornice
      // Seven gleaming golden Ukrainian Baroque pear cupolas
      const cupolas: [number, number, number, number][] = [
        [2.5, -0.6, 1.25, 2.2], // Tall central cupola
        [1.1, -0.6, 0.82, 1.5],
        [3.9, -0.6, 0.82, 1.5],
        [2.5, 0.65, 0.78, 1.35],
        [2.5, -1.85, 0.78, 1.35],
        [1.3, 0.5, 0.65, 1.15],
        [3.7, -1.7, 0.65, 1.15],
      ];
      for (const [dx, dz, dw, dh] of cupolas) {
        b.box(dx, 6.45, dz, dw, dh * 0.55, dw, 0xf8fafc);
        b.box(dx, 6.45 + dh * 0.55, dz, dw * 0.9, dh * 0.45, dw * 0.9, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
        b.box(dx, 6.45 + dh, dz, 0.2, 0.55, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      }
      // Soaring 47 m four-tier white Baroque Bell Tower beside the cathedral
      b.box(4.8, 3.1, -3.1, 1.75, 3.0, 1.75, 0xf8fafc);
      b.box(4.8, 6.1, -3.1, 1.45, 2.2, 1.45, 0xe2e8f0);
      b.box(4.8, 8.3, -3.1, 1.1, 1.6, 1.1, 0xf8fafc);
      b.box(4.8, 9.9, -3.1, 0.85, 1.0, 0.85, 0x15803d);
      b.box(4.8, 10.9, -3.1, 0.24, 0.85, 0.24, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.8 });
      return true;
    }

    case 'ua7bakotacanyon': {
      // Tranquil turquoise flooded Dniester canyon reservoir ("Ukrainian Atlantis")
      b.box(0, 0, 1.6, 13.4, 0.65, 9.2, 0x0d9488);
      b.box(0, 0.6, 1.8, 12.6, 0.12, 8.2, 0x2dd4bf, { opacity: 0.72 });
      // Towering 120 m White Chalk Escarpment ("White Mountain") jutting dramatically into Bakota Bay
      const chalk = 0xf1f5f9;
      const paleStone = 0xe2e8f0;
      const greenCap = 0x4d7c0f;
      // Main curving limestone headland
      b.box(-2.4, 0.65, -2.5, 8.2, 4.4, 5.2, paleStone);
      b.box(-2.8, 5.05, -2.8, 7.2, 3.4, 4.4, chalk);
      b.box(-3.2, 8.45, -3.1, 6.0, 1.2, 3.6, greenCap);
      // Secondary chalk cliff headland across the fjord bay
      b.box(4.4, 0.65, -3.1, 4.2, 3.8, 4.4, paleStone);
      b.box(4.6, 4.45, -3.4, 3.6, 2.6, 3.8, chalk);
      b.box(4.7, 7.05, -3.5, 3.0, 1.0, 3.2, 0x15803d);
      // Iconic 11th-century St. Michael's Cave Monastery carved into the white chalk face!
      b.box(-0.6, 3.6, 0.22, 3.2, 1.6, 0.65, 0x334155); // Dark rock-cut gallery recess
      b.box(-0.6, 3.4, 0.55, 3.6, 0.35, 0.85, 0xd6d3d1); // Cliffside monastic terrace
      // Whitewashed timber-roofed shrine & golden cross perched at the cave entrance
      b.box(0.2, 3.75, 0.55, 1.15, 1.25, 0.9, 0xf8fafc);
      b.box(0.2, 5.0, 0.55, 1.3, 0.45, 1.05, 0x0f766e);
      b.box(0.2, 5.45, 0.55, 0.2, 0.6, 0.2, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.8 });
      // Warm candlelit glow inside monastic rock cells
      b.box(-1.35, 4.2, 0.45, 0.55, 0.75, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Small wooden viewing boat drifting across the calm turquoise bay
      b.box(2.1, 0.68, 3.2, 2.2, 0.35, 0.85, 0xf8fafc);
      b.box(2.1, 1.03, 3.2, 0.9, 0.35, 0.65, 0x0284c7);
      // Forested cliff crest trees
      for (const [tx, ty, tz] of [[-5.0, 9.65, -3.4], [-3.2, 9.65, -2.4], [-1.4, 9.65, -3.6], [4.6, 8.05, -3.2]]) {
        b.box(tx, ty, tz, 0.3, 0.45, 0.3, 0x78350f);
        b.box(tx, ty + 0.45, tz, 1.1, 1.05, 1.1, 0x166534);
      }
      return true;
    }

    // ==========================================
    // 🇧🇬 BULGARIA (+8)
    // ==========================================
    case 'bg7buzludzhamonument': {
      // Windswept Balkan Mountain peak (Mount Hadzhi Dimitar, 1,441 m)
      b.box(0, 0, 0, 13.4, 0.8, 12.2, 0x3f6212);
      b.box(0, 0.8, -0.2, 11.2, 1.3, 10.0, 0x57534e);
      b.box(0, 2.1, -0.3, 9.2, 0.9, 8.2, 0x78716c);
      // Brutalist ceremonial concrete approach stairs
      b.box(-0.6, 2.1, 3.7, 3.0, 0.95, 2.4, 0x94a3b8);
      b.box(-0.6, 3.05, 2.7, 2.6, 0.65, 1.4, 0xcbd5e1);
      const concrete = 0x94a3b8;
      const darkConc = 0x64748b;
      const lightConc = 0xcbd5e1;
      // Central structural concrete pedestal supporting the cantilevered UFO saucer
      b.box(-0.8, 3.0, 0.4, 3.4, 2.6, 3.4, darkConc);
      // Iconic 42 m cantilevered Brutalist UFO saucer amphitheater!
      b.box(-0.8, 5.1, 0.4, 6.2, 0.75, 6.2, darkConc);
      b.box(-0.8, 5.85, 0.4, 8.0, 1.15, 8.0, concrete);
      // Ribbed concrete outer ring fins & dark panoramic window strip
      b.box(-0.8, 6.25, 0.4, 8.25, 0.45, 8.25, 0x1e293b);
      for (let i = -3; i <= 3; i += 1.5) {
        b.box(-0.8 + i, 6.0, 4.46, 0.35, 1.05, 0.25, lightConc);
        b.box(-0.8 + i, 6.0, -3.66, 0.35, 1.05, 0.25, lightConc);
        b.box(3.26, 6.0, 0.4 + i, 0.25, 1.05, 0.35, lightConc);
        b.box(-4.86, 6.0, 0.4 + i, 0.25, 1.05, 0.35, lightConc);
      }
      // Domed upper saucer roof cap
      b.box(-0.8, 7.0, 0.4, 6.8, 0.75, 6.8, lightConc);
      b.box(-0.8, 7.75, 0.4, 4.6, 0.55, 4.6, concrete);
      // Soaring 70 m twin vertical concrete pylon tower directly behind the saucer!
      b.box(2.3, 3.0, -2.4, 1.05, 10.6, 1.65, lightConc);
      b.box(3.9, 3.0, -2.4, 1.05, 10.6, 1.65, lightConc);
      b.box(3.1, 3.0, -2.4, 1.2, 7.8, 1.1, darkConc);
      b.box(3.1, 13.0, -2.4, 2.7, 0.7, 1.65, concrete);
      // Iconic 12 m glowing ruby-red glass star inset between the twin concrete blades!
      b.box(3.1, 10.7, -2.4, 1.55, 1.65, 1.2, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.95 });
      b.box(3.1, 11.2, -2.4, 2.25, 0.55, 1.25, 0xf87171, { emissive: 0xef4444, emissiveIntensity: 0.95 });
      b.box(3.1, 11.95, -2.4, 0.55, 0.85, 1.25, 0xf87171, { emissive: 0xef4444, emissiveIntensity: 0.95 });
      return true;
    }

    case 'bg7koprivshtitsahouses': {
      // Cobblestone mountain valley & Topolnitsa stream
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x64748b);
      b.box(0, 0.58, 3.4, 13.0, 0.16, 2.8, 0x0284c7, { opacity: 0.82 });
      // Historic curved Kalachev Stone Bridge ("First Gun Bridge")
      b.box(-0.6, 0.65, 3.4, 1.9, 1.15, 3.8, 0xd6d3d1);
      b.box(-0.6, 1.8, 3.4, 1.6, 0.45, 2.6, 0xe7dcc8);
      b.box(-0.6, 0.7, 3.4, 2.0, 0.75, 1.5, 0x0369a1); // Bridge water arch cutout effect
      // Three vibrant National Revival mansions (Cobalt Blue, Venetian Red, Saffron Ochre)!
      const houses: [number, number, number, number, number][] = [
        [-4.0, -1.6, 3.3, 0x1d4ed8, 0x1e3a8a], // Oslekov/Cobalt Blue Revival House
        [0.0, -2.1, 3.6, 0xb91c1c, 0x7f1d1d], // Crimson National Revival Mansion
        [4.1, -1.5, 3.2, 0xd97706, 0x92400e], // Saffron-Ochre Revival House
      ];
      for (const [hx, hz, hw, upperCol, trimCol] of houses) {
        // Whitewashed stone ground floor & walled garden gate
        b.box(hx, 0.65, hz, hw * 0.86, 2.0, 3.2, 0xf1f5f9);
        // Dark timber bay supports
        b.box(hx - hw * 0.35, 2.2, hz + 1.55, 0.25, 0.65, 0.25, 0x451a03);
        b.box(hx + hw * 0.35, 2.2, hz + 1.55, 0.25, 0.65, 0.25, 0x451a03);
        // Cantilevered overhanging painted upper story
        b.box(hx, 2.65, hz, hw + 0.45, 2.35, 3.8, upperCol);
        // Decorative painted Revival pediment / curved gable front
        b.box(hx, 4.7, hz + 1.85, hw * 0.72, 0.85, 0.28, trimCol);
        // Wide eaves terracotta Bulgarian clay-tile hipped roof
        b.box(hx, 5.0, hz, hw + 1.1, 0.55, 4.4, 0x9a3412);
        b.box(hx, 5.55, hz, hw + 0.2, 0.85, 3.3, 0xb45309);
        b.box(hx, 6.4, hz, hw * 0.55, 0.6, 2.1, 0x7c2d12);
        // Tall white brick Balkan chimney
        b.box(hx + hw * 0.25, 6.8, hz - 0.3, 0.45, 1.15, 0.45, 0xf8fafc);
        // Warm glowing lattice wooden windows
        b.box(hx - 0.7, 3.5, hz + 1.94, 0.6, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
        b.box(hx + 0.7, 3.5, hz + 1.94, 0.6, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Courtyard cypress & flowering mountain garden
      b.box(-1.95, 0.65, 0.9, 0.28, 0.6, 0.28, 0x78350f);
      b.box(-1.95, 1.25, 0.9, 0.9, 2.2, 0.9, 0x15803d);
      b.box(2.15, 0.65, 1.0, 0.28, 0.6, 0.28, 0x78350f);
      b.box(2.15, 1.25, 1.0, 0.9, 1.9, 0.9, 0x166534);
      return true;
    }

    case 'bg7devetashkacave': {
      // Lush moss & fern cavern floor with crystalline Osam tributary stream
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x3f6212);
      b.box(0.4, 0.58, 0.8, 3.2, 0.16, 10.6, 0x0ea5e9, { opacity: 0.8 });
      // Massive vaulted karst cathedral limestone side walls
      const karst = 0x78716c;
      const warmRock = 0xa8a29e;
      const darkRock = 0x44403c;
      b.box(-4.8, 0.65, -0.5, 3.4, 7.6, 9.6, karst);
      b.box(4.8, 0.65, -0.5, 3.4, 7.6, 9.6, karst);
      b.box(-3.1, 4.8, -0.5, 1.4, 3.4, 8.8, darkRock);
      b.box(3.1, 4.8, -0.5, 1.4, 3.4, 8.8, darkRock);
      // Vaulted limestone ceiling pierced by Giant Skylights (open gaps letting sunbeams pour through!)
      b.box(0, 7.6, -4.4, 11.4, 1.4, 2.2, warmRock);
      b.box(0, 7.6, -0.5, 11.4, 1.2, 1.6, warmRock); // Bridge between skylights
      b.box(0, 7.6, 3.4, 11.4, 1.4, 2.0, warmRock);
      // Forest canopy carpeting the top of the karst roof around the skylights
      b.box(-4.6, 9.0, -0.5, 3.4, 0.8, 9.2, 0x15803d);
      b.box(4.6, 9.0, -0.5, 3.4, 0.8, 9.2, 0x166534);
      b.box(0, 9.0, -4.4, 9.0, 0.7, 2.0, 0x15803d);
      b.box(0, 9.0, 3.4, 9.0, 0.7, 1.8, 0x166534);
      // Translucent golden sunbeam shafts streaming straight down through the cathedral skylights!
      b.box(-1.2, 0.7, -2.4, 1.8, 7.4, 1.8, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.45, opacity: 0.28 });
      b.box(1.1, 0.7, 1.4, 2.0, 7.4, 1.9, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.45, opacity: 0.28 });
      // Lush emerald moss mounds & wooden walkway across the sunlit cave floor
      b.box(-1.6, 0.65, -2.2, 2.4, 0.55, 2.2, 0x22c55e);
      b.box(1.5, 0.65, 1.5, 2.1, 0.45, 2.0, 0x16a34a);
      b.box(0.4, 0.8, 4.6, 3.8, 0.22, 1.2, 0x92400e); // Entrance footbridge
      return true;
    }

    case 'bg7prohodnacave': {
      // Rocky Iskar Gorge karst plateau floor & gravel tunnel trail
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x78716c);
      b.box(0, 0.65, 0.2, 4.4, 0.16, 11.4, 0xd6d3d1); // Walkable cave tunnel floor
      const rock = 0xa8a29e;
      const shadowRock = 0x57534e;
      const paleLime = 0xd6d3d1;
      // Monumental 45 m open-ended karst limestone tunnel walls
      b.box(-4.8, 0.65, 0, 3.6, 7.8, 10.6, rock);
      b.box(4.8, 0.65, 0, 3.6, 7.8, 10.6, rock);
      b.box(-3.0, 5.2, 0, 1.4, 3.2, 9.8, shadowRock);
      b.box(3.0, 5.2, 0, 1.4, 3.2, 9.8, shadowRock);
      // Vaulted stone roof sculpted around TWO unmistakable symmetrical almond-shaped "EYES OF GOD"!
      b.box(0, 8.0, -4.1, 11.4, 1.5, 2.6, paleLime);
      b.box(0, 8.0, 4.1, 11.4, 1.5, 2.6, paleLime);
      b.box(0, 8.0, 0, 1.4, 1.5, 5.8, paleLime); // Central limestone nose bridge separating the two eyes!
      b.box(-4.4, 8.0, 0, 2.6, 1.5, 5.8, rock);
      b.box(4.4, 8.0, 0, 2.6, 1.5, 5.8, rock);
      // Glowing azure sky-light beams pouring down through the twin Eyes of God
      b.box(-1.9, 1.2, 0, 2.0, 7.4, 3.4, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.55, opacity: 0.3 });
      b.box(1.9, 1.2, 0, 2.0, 7.4, 3.4, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.55, opacity: 0.3 });
      // Soft illuminated oval light pools on the cave floor directly under the Eyes
      b.box(-1.9, 0.82, 0, 1.9, 0.08, 2.8, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.65 });
      b.box(1.9, 0.82, 0, 1.9, 0.08, 2.8, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.65 });
      // Karst hillside grass & shrubs atop the natural rock bridge
      b.box(-4.6, 9.5, 0, 3.0, 0.6, 9.6, 0x4d7c0f);
      b.box(4.6, 9.5, 0, 3.0, 0.6, 9.6, 0x4d7c0f);
      b.box(0, 9.5, -4.1, 8.0, 0.55, 2.0, 0x65a30d);
      return true;
    }

    case 'bg7sozopolpeninsula': {
      // Sapphire Black Sea wrapping three sides of Sozopol's ancient rocky peninsula
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0369a1);
      b.box(0, 0.52, 0, 12.6, 0.08, 11.4, 0x38bdf8, { opacity: 0.68 });
      // Craggy Black Sea limestone headland
      b.box(0, 0.55, -1.0, 9.8, 1.6, 8.4, 0x78716c);
      b.box(0, 2.15, -1.2, 8.8, 0.5, 7.4, 0x94a3b8);
      // Restored ancient southern stone fortress rampart & tower along seafront
      b.box(0, 2.15, 2.5, 8.8, 1.55, 0.65, 0xd6c3a5);
      b.box(-4.1, 2.15, 2.5, 1.45, 2.6, 1.45, 0xc2b299);
      b.box(-4.1, 4.75, 2.5, 1.6, 0.65, 1.6, 0x9a3412);
      // Iconic Sozopol Revival Black Sea timber-over-stone houses!
      const houses: [number, number, number, number][] = [
        [-2.8, -0.5, 2.6, 3.4],
        [0.1, -1.4, 2.9, 3.9],
        [3.1, -0.4, 2.6, 3.5],
        [-1.3, -3.5, 2.7, 3.6],
        [2.2, -3.4, 2.6, 3.4],
      ];
      for (const [hx, hz, hw, hh] of houses) {
        // Whitewashed stone ground level
        b.box(hx, 2.65, hz, hw * 0.85, 1.5, 2.3, 0xf1f5f9);
        // Dark weathered oak cantilevered upper story (signature Black Sea style)
        b.box(hx, 4.15, hz, hw + 0.35, hh - 1.5, 2.8, 0x451a03);
        // Warm glowing bay windows
        b.box(hx - 0.55, 4.85, hz + 1.44, 0.45, 0.7, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.72 });
        b.box(hx + 0.55, 4.85, hz + 1.44, 0.45, 0.7, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.72 });
        // Red terracotta clay tile hipped roof
        b.box(hx, 2.65 + hh, hz, hw + 0.75, 0.5, 3.2, 0xb91c1c);
        b.box(hx, 3.15 + hh, hz, hw * 0.75, 0.65, 2.1, 0x991b1b);
      }
      // Small wooden Black Sea fishing boat bobbing near the headland
      b.box(1.8, 0.55, 4.5, 2.4, 0.42, 0.95, 0xf8fafc);
      b.box(1.8, 0.97, 4.5, 0.85, 0.42, 0.72, 0x0284c7);
      return true;
    }

    case 'bg7melnikpyramids': {
      // Sunlit Pirin foothill vineyards & golden sand canyon base
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0xa16207);
      b.box(-2.8, 0.7, 3.4, 6.2, 0.4, 3.4, 0x4d7c0f); // Melnik hillside vineyard terraces
      // Serrated 100 m golden-ochre Melnik Sandstone Pyramids & sculpted hoodoo needles!
      const hoodoos: [number, number, number, number, number][] = [
        [-4.5, -2.0, 2.4, 6.2, 0xd97706],
        [-2.7, -3.2, 2.6, 7.8, 0xeab308],
        [-1.0, -1.8, 2.1, 5.6, 0xca8a04],
        [-3.4, 0.3, 1.9, 4.8, 0xd97706],
        [-5.1, 0.8, 1.6, 3.9, 0xb45309],
        [-0.8, -4.1, 2.2, 6.9, 0xd97706],
      ];
      for (const [px, pz, pw, ph, col] of hoodoos) {
        b.box(px, 0.7, pz, pw, ph * 0.45, pw, col);
        b.box(px, 0.7 + ph * 0.45, pz, pw * 0.68, ph * 0.32, pw * 0.68, 0xf59e0b);
        b.box(px, 0.7 + ph * 0.77, pz, pw * 0.38, ph * 0.23, pw * 0.38, 0xfde68a);
        // Sculpted sandstone cap rock on pinnacle
        b.box(px, 0.7 + ph, pz, pw * 0.48, 0.32, pw * 0.48, 0x92400e);
      }
      // Hillside ridge cradling medieval ROZHEN MONASTERY on the right!
      b.box(3.2, 0.7, -0.6, 5.8, 2.6, 6.6, 0x854d0e);
      b.box(3.2, 3.3, -0.6, 5.2, 0.55, 6.0, 0x65a30d);
      // Fortified monastery outer walls & wooden upper cloister verandas
      b.box(3.2, 3.85, -3.1, 4.8, 2.2, 0.65, 0xf1f5f9);
      b.box(3.2, 3.85, 1.9, 4.8, 2.2, 0.65, 0xf1f5f9);
      b.box(1.1, 3.85, -0.6, 0.65, 2.2, 5.0, 0xf1f5f9);
      b.box(5.3, 3.85, -0.6, 0.65, 2.2, 5.0, 0xf1f5f9);
      // Warm timber cloister galleries & red-tiled eaves
      b.box(3.2, 6.05, -3.1, 5.2, 0.55, 1.0, 0x78350f);
      b.box(3.2, 6.05, 1.9, 5.2, 0.55, 1.0, 0x78350f);
      b.box(1.1, 6.05, -0.6, 1.0, 0.55, 5.4, 0x78350f);
      b.box(5.3, 6.05, -0.6, 1.0, 0.55, 5.4, 0x78350f);
      b.box(3.2, 6.6, -3.1, 5.4, 0.45, 1.2, 0xb91c1c);
      b.box(3.2, 6.6, 1.9, 5.4, 0.45, 1.2, 0xb91c1c);
      // Central medieval domed katholikon church in courtyard
      b.box(3.2, 3.85, -0.6, 2.1, 2.4, 2.6, 0xe7dcc8);
      b.box(3.2, 6.25, -0.6, 1.2, 1.1, 1.2, 0xb91c1c);
      b.box(3.2, 7.35, -0.6, 0.2, 0.5, 0.2, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      return true;
    }

    case 'bg7banskopirin': {
      // Snow-dusted Pirin National Park valley & Bansko alpine meadow
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0xe2e8f0);
      // Sapphire glacial cirque tarn at the foot of the peaks
      b.box(-2.8, 0.68, 2.8, 3.8, 0.14, 2.6, 0x0284c7, { opacity: 0.85 });
      // Dramatic white karst MARBLE PYRAMID of Mount Vihren (2,914 m) & Koncheto knife-edge ridge!
      const marbleDark = 0x94a3b8;
      const marbleLight = 0xe2e8f0;
      const snow = 0xf8fafc;
      // Mount Vihren central summit
      b.box(-0.6, 0.7, -2.0, 8.6, 2.0, 6.4, marbleDark);
      b.box(-0.6, 2.7, -2.2, 6.8, 2.0, 5.2, 0xcbd5e1);
      b.box(-0.6, 4.7, -2.3, 5.0, 2.0, 4.0, marbleLight);
      b.box(-0.6, 6.7, -2.4, 3.4, 2.0, 2.8, snow);
      b.box(-0.6, 8.7, -2.4, 2.0, 1.8, 1.8, snow);
      b.box(-0.6, 10.5, -2.4, 0.9, 1.2, 0.9, snow);
      // Koncheto Knife-Edge Ridge & Kutelo companion peak
      b.box(3.6, 0.7, -2.8, 4.6, 2.4, 4.6, marbleDark);
      b.box(3.8, 3.1, -2.9, 3.4, 2.2, 3.4, marbleLight);
      b.box(3.9, 5.3, -3.0, 2.0, 2.1, 2.0, snow);
      b.box(1.7, 5.6, -2.7, 2.4, 0.85, 0.7, snow); // Dramatic Koncheto razor ridge!
      // Stone-and-timber Bansko ski chalets nestled in the foreground
      for (const [cx, cz] of [[2.2, 3.2], [4.4, 2.8]]) {
        b.box(cx, 0.7, cz, 1.9, 1.2, 1.6, 0x78716c);
        b.box(cx, 1.9, cz, 2.1, 1.0, 1.8, 0x78350f);
        b.box(cx, 2.9, cz, 2.35, 0.5, 2.0, 0xf8fafc); // Snow-laden chalet roof
        b.box(cx, 2.3, cz + 0.94, 0.55, 0.55, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      }
      // Snow-laden Bosnian pines (Baikushev's Pine tribute)
      for (const [tx, tz] of [[-5.1, 2.6], [-4.5, 0.4], [0.2, 3.8], [5.4, 0.8], [-1.8, 4.6]]) {
        b.box(tx, 0.7, tz, 0.28, 0.45, 0.28, 0x78350f);
        b.box(tx, 1.15, tz, 1.0, 1.0, 1.0, 0x14532d);
        b.box(tx, 2.15, tz, 0.68, 0.85, 0.68, 0x166534);
        b.box(tx, 2.95, tz, 0.42, 0.28, 0.42, 0xf8fafc);
      }
      return true;
    }

    case 'bg7kazanlakroses': {
      // Sunlit Valley of the Roses meadow base
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x4d7c0f);
      // Sweeping rows of blooming pink & crimson Rosa damascena bushes!
      for (let rz = 1.6; rz <= 4.8; rz += 1.05) {
        b.box(0, 0.7, rz, 11.4, 0.55, 0.58, 0x15803d);
        for (let rx = -5.0; rx <= 5.0; rx += 1.25) {
          const roseCol = Math.abs(Math.round(rx + rz)) % 2 === 0 ? 0xf43f5e : 0xf472b6;
          b.box(rx, 1.25, rz, 0.52, 0.36, 0.52, roseCol, { emissive: roseCol, emissiveIntensity: 0.28 });
        }
      }
      // Iconic UNESCO Thracian Tumulus Mound & exposed brick Beehive Tholos Tomb behind the rose fields!
      b.box(0, 0.7, -2.2, 9.4, 2.2, 6.4, 0x65a30d);
      b.box(0, 2.9, -2.4, 7.6, 1.9, 5.2, 0x4d7c0f);
      b.box(0, 4.8, -2.5, 5.4, 1.4, 3.8, 0x65a30d);
      // Cutaway / monumental stone dromos portal & terracotta-brick Tholos chamber!
      b.box(0, 0.7, 0.35, 3.4, 3.2, 1.8, 0xd6c3a5); // Stone dromos entrance facade
      b.box(0, 3.9, 0.35, 3.7, 0.55, 2.0, 0xe7dcc8); // Classical Hellenistic lintel pediment
      // Inner painted brick beehive dome & warm illuminated fresco chamber
      b.box(0, 1.2, 0.85, 1.7, 2.2, 0.9, 0x7c2d12);
      b.box(0, 1.5, 1.15, 1.2, 1.65, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Decorative Thracian gold laurel wreath / amphora monument beside tomb
      b.box(-4.2, 0.7, 0.3, 1.0, 1.1, 1.0, 0xd6d3d1);
      b.box(-4.2, 1.8, 0.3, 0.65, 0.85, 0.65, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      b.box(4.2, 0.7, 0.3, 1.0, 1.1, 1.0, 0xd6d3d1);
      b.box(4.2, 1.8, 0.3, 0.65, 0.85, 0.65, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      return true;
    }

    // ==========================================
    // 🇷🇸 SERBIA (+8)
    // ==========================================
    case 'rs7saintsavachurch': {
      // Vračar marble plaza & glowing reflection fountain foreground
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0xcbd5e1);
      b.box(0, 0.62, 4.6, 5.8, 0.14, 1.8, 0x38bdf8, { opacity: 0.8 });
      const marble = 0xf8fafc;
      const trim = 0xe2e8f0;
      const copper = 0x0f766e;
      const gold = 0xfacc15;
      // Monumental Greek-cross white marble basilica base
      b.box(0, 0.65, -0.5, 8.6, 4.0, 8.6, marble);
      b.box(0, 0.65, -0.5, 10.2, 3.4, 4.8, trim);
      b.box(0, 0.65, -0.5, 4.8, 3.4, 10.2, trim);
      // Four grand semicircular copper-green half-domes (apse vaults)
      b.box(0, 4.65, 2.9, 3.8, 1.5, 2.2, copper);
      b.box(0, 4.65, -3.9, 3.8, 1.5, 2.2, copper);
      b.box(-3.4, 4.65, -0.5, 2.2, 1.5, 3.8, copper);
      b.box(3.4, 4.65, -0.5, 2.2, 1.5, 3.8, copper);
      // Four symmetrical Serbo-Byzantine white marble corner bell towers
      for (const [tx, tz] of [[-3.6, 3.1], [3.6, 3.1], [-3.6, -4.1], [3.6, -4.1]]) {
        b.box(tx, 4.65, tz, 1.75, 2.5, 1.75, marble);
        b.box(tx, 7.15, tz, 1.5, 1.15, 1.5, copper);
        b.box(tx, 8.3, tz, 0.22, 0.85, 0.22, gold, { emissive: 0xeab308, emissiveIntensity: 0.85 });
      }
      // Colossal central drum & 4,000-ton green-patina main dome!
      b.box(0, 4.65, -0.5, 5.2, 2.4, 5.2, marble);
      // Ring of golden mosaic clerestory windows around the drum
      for (const wx of [-1.6, -0.55, 0.55, 1.6]) {
        b.box(wx, 5.4, 2.14, 0.45, 1.05, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
        b.box(wx, 5.4, -3.14, 0.45, 1.05, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      }
      b.box(0, 7.05, -0.5, 5.4, 1.55, 5.4, copper);
      b.box(0, 8.6, -0.5, 4.2, 1.25, 4.2, 0x115e59);
      b.box(0, 9.85, -0.5, 2.6, 0.85, 2.6, copper);
      // Iconic 12 m gilded cross crowning Belgrade's skyline!
      b.box(0, 10.7, -0.5, 0.34, 2.5, 0.34, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      b.box(0, 12.1, -0.5, 1.55, 0.32, 0.32, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      // Grand illuminated south portal arch
      b.box(0, 1.15, 4.65, 1.65, 2.1, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      return true;
    }

    case 'rs7tarabanjskastena': {
      // Deep Drina Canyon floor filled with the winding emerald horseshoe of Lake Perućac
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x047857);
      b.box(0.8, 0.62, 1.4, 8.6, 0.14, 6.8, 0x10b981, { opacity: 0.82 });
      // Towering forested Bosnian / Drina opposite canyon wall
      b.box(4.2, 0.65, -3.6, 5.0, 4.8, 4.6, 0x166534);
      b.box(4.6, 5.45, -3.9, 4.0, 2.4, 3.6, 0x15803d);
      // Iconic sheer white-grey limestone Banjska Stena 1,065 m cliff overlook!
      b.box(-3.6, 0.65, -1.6, 5.8, 4.6, 7.6, 0x78716c);
      b.box(-3.8, 5.25, -1.8, 5.2, 3.2, 6.8, 0xd6d3d1);
      b.box(-3.8, 8.45, -1.8, 5.0, 0.65, 6.6, 0x4d7c0f);
      // Iconic wooden cliff-edge viewpoint balcony & protective timber railing
      b.box(-1.0, 8.85, -0.4, 2.2, 0.3, 3.2, 0x92400e);
      b.box(0.02, 9.15, -0.4, 0.16, 0.75, 3.2, 0x78350f);
      b.box(-1.0, 9.15, 1.12, 2.2, 0.75, 0.16, 0x78350f);
      b.box(-1.0, 9.15, -1.92, 2.2, 0.75, 0.16, 0x78350f);
      // Rare slender Serbian spruce (Picea omorika) trees framing the lookout
      const spruces: [number, number, number][] = [
        [-5.2, 9.1, -3.8], [-3.8, 9.1, -4.1], [-5.3, 9.1, -0.5], [-4.6, 9.1, 1.0],
        [3.4, 7.85, -3.8], [5.2, 7.85, -3.2],
      ];
      for (const [sx, sy, sz] of spruces) {
        b.box(sx, sy, sz, 0.24, 0.5, 0.24, 0x78350f);
        b.box(sx, sy + 0.5, sz, 0.9, 1.25, 0.9, 0x064e3b);
        b.box(sx, sy + 1.75, sz, 0.6, 1.15, 0.6, 0x065f46);
        b.box(sx, sy + 2.9, sz, 0.3, 0.85, 0.3, 0x047857);
      }
      return true;
    }

    case 'rs7drinarockhouse': {
      // Rushing emerald-turquoise waters of the Drina River near Bajina Bašta
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x0d9488);
      b.box(0, 0.62, 0, 12.8, 0.12, 11.6, 0x2dd4bf, { opacity: 0.75 });
      // Whitewater foam rapids breaking around the solitary mid-stream boulder
      b.box(-2.4, 0.7, 1.6, 2.2, 0.14, 0.8, 0xf1f5f9, { opacity: 0.8 });
      b.box(2.5, 0.7, -1.4, 2.0, 0.14, 0.75, 0xf1f5f9, { opacity: 0.8 });
      // Forested distant Drina riverbank strip
      b.box(0, 0.65, -5.0, 13.0, 1.6, 2.0, 0x166534);
      // Iconic solitary craggy grey limestone boulder jutting from mid-river!
      b.box(0, 0.65, 0.4, 4.8, 1.65, 4.0, 0x57534e);
      b.box(0.1, 2.3, 0.3, 3.8, 1.55, 3.2, 0x78716c);
      b.box(0.0, 3.85, 0.3, 3.0, 0.85, 2.6, 0xa8a29e);
      // Iconic hand-built tiny wooden Drina Rock House balanced squarely on the boulder!
      b.box(0, 4.7, 0.3, 3.5, 0.28, 3.0, 0x78350f); // Extended timber veranda deck
      // Tiny cabin timber walls
      b.box(-0.2, 4.98, 0.1, 2.6, 1.95, 2.1, 0x92400e);
      b.box(-0.2, 5.9, 1.2, 0.72, 0.8, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 }); // Warm cozy window
      b.box(0.85, 4.98, 1.18, 0.55, 1.35, 0.14, 0x451a03); // Cabin plank door
      // Steep pitched Balkan timber shingle roof
      b.box(-0.2, 6.93, 0.1, 3.25, 0.55, 2.75, 0x451a03);
      b.box(-0.2, 7.48, 0.1, 2.5, 0.65, 1.95, 0x7c2d12);
      b.box(-0.2, 8.13, 0.1, 1.55, 0.6, 1.1, 0x451a03);
      // Tiny moored riverside wooden kayak tied below the boulder
      b.box(-2.9, 0.68, 2.9, 2.1, 0.3, 0.65, 0xd97706);
      return true;
    }

    case 'rs7sarganeight': {
      // Pine-clad Mokra Gora mountain ravine
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x166534);
      // Twin steep terraced slopes with figure-eight railway embankment tiers!
      b.box(-4.2, 0.7, -1.8, 4.8, 4.8, 7.6, 0x3f6212);
      b.box(4.2, 0.7, -1.8, 4.8, 4.8, 7.6, 0x4d7c0f);
      // Lower railway track curving beneath the upper viaduct (creating the famous figure-8 crossing!)
      b.box(0, 0.75, 2.2, 12.6, 0.3, 1.2, 0x57534e);
      b.box(0, 1.05, 1.85, 12.4, 0.14, 0.16, 0xcbd5e1);
      b.box(0, 1.05, 2.55, 12.4, 0.14, 0.16, 0xcbd5e1);
      // Upper arched stone viaduct spanning the gorge & dark mountain rock tunnel portals
      b.box(0, 4.2, -1.2, 8.8, 0.7, 1.6, 0xd6d3d1);
      // Three tall masonry viaduct piers
      for (const px of [-2.4, 0.0, 2.4]) {
        b.box(px, 0.7, -1.2, 0.85, 3.5, 1.4, 0xa8a29e);
      }
      // Tunnel portal carved into the left hillside
      b.box(-3.7, 4.5, -1.2, 1.0, 2.3, 2.4, 0x78716c);
      b.box(-3.2, 4.9, -1.2, 0.3, 1.55, 1.45, 0x0f172a);
      // Iconic vintage "Nostalgija" narrow-gauge steam locomotive & wooden carriages crossing the viaduct!
      // Steam engine boiler & crimson wheels
      b.box(-0.9, 4.95, -1.2, 2.4, 1.25, 1.15, 0x1e293b);
      b.box(-1.6, 6.2, -1.2, 0.42, 0.95, 0.42, 0x0f172a); // Smokestack
      b.box(-1.6, 7.35, -1.2, 0.95, 0.75, 0.95, 0xf1f5f9, { opacity: 0.78 }); // Steam puff!
      b.box(-1.1, 8.2, -1.2, 1.3, 0.7, 1.1, 0xf8fafc, { opacity: 0.65 });
      b.box(-2.15, 5.4, -1.2, 0.16, 0.45, 0.45, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 }); // Brass headlamp
      b.box(0.05, 5.1, -1.2, 0.95, 1.55, 1.2, 0x991b1b); // Engineer cab
      // Vintage wooden narrow-gauge passenger carriage
      b.box(2.15, 4.95, -1.2, 2.6, 1.4, 1.15, 0x92400e);
      b.box(2.15, 6.35, -1.2, 2.75, 0.3, 1.25, 0x334155);
      for (const wx of [1.45, 2.15, 2.85]) {
        b.box(wx, 5.55, -0.58, 0.42, 0.5, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Mokra Gora pine trees
      for (const [tx, ty, tz] of [[-4.8, 5.5, -3.5], [4.8, 5.5, -3.2], [-4.5, 5.5, 0.8], [4.8, 5.5, 0.9], [0.8, 0.7, 4.3]]) {
        b.box(tx, ty, tz, 0.28, 0.45, 0.28, 0x78350f);
        b.box(tx, ty + 0.45, tz, 1.0, 1.1, 1.0, 0x14532d);
        b.box(tx, ty + 1.55, tz, 0.6, 0.9, 0.6, 0x15803d);
      }
      return true;
    }

    case 'rs7smederevofortress': {
      // Broad Danube & Jezava confluence waters embracing the triangular lowland fortress
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0284c7);
      b.box(0, 0.52, 0, 12.6, 0.08, 11.4, 0x38bdf8, { opacity: 0.7 });
      // Grassy triangular Danube embankment island
      b.box(0, 0.55, -0.4, 10.6, 0.85, 9.2, 0x4d7c0f);
      const stone = 0xcbd5e1;
      const grey = 0x94a3b8;
      const brick = 0xb91c1c;
      // Outer Great Town triangular perimeter curtain walls
      b.box(0, 1.4, 3.6, 9.6, 2.2, 0.65, stone);
      b.box(-4.6, 1.4, -0.4, 0.65, 2.2, 8.2, stone);
      b.box(4.6, 1.4, -0.4, 0.65, 2.2, 8.2, stone);
      b.box(0, 1.4, -4.4, 9.6, 2.2, 0.65, stone);
      // Iconic rank of square Byzantine-Serbian towers (representing the 25 monumental towers!)
      const sqTowers: [number, number, number][] = [
        [-4.6, 3.6, 4.0], [-2.2, 3.6, 3.7], [0.2, 3.6, 4.2], [2.5, 3.6, 3.7], [4.6, 3.6, 4.1],
        [-4.6, 0.8, 3.8], [-4.6, -2.0, 4.0], [-4.6, -4.4, 4.6],
        [4.6, 0.8, 3.8], [4.6, -2.0, 3.9], [4.6, -4.4, 4.4],
        [-1.6, -4.4, 4.8], [1.6, -4.4, 4.5],
      ];
      for (const [tx, tz, th] of sqTowers) {
        b.box(tx, 1.4, tz, 1.25, th, 1.25, grey);
        b.box(tx, 1.4 + th, tz, 1.38, 0.35, 1.38, stone); // Crenellated battlement top
      }
      // Small Town (Mali Grad) Royal Waterfront Palace of Despot Đurađ Branković!
      b.box(-1.6, 1.4, -2.3, 5.2, 3.4, 3.6, stone);
      // Famous red-brick inlaid inscription band on Despot's Keep
      b.box(-1.6, 4.1, -0.44, 2.4, 0.45, 0.14, brick);
      // Tall Donjon Keep rising above Small Town
      b.box(-3.6, 1.4, -3.5, 1.7, 6.2, 1.7, grey);
      b.box(-3.6, 7.6, -3.5, 1.9, 0.45, 1.9, stone);
      // Four iconic gothic bifora audience-hall windows overlooking the Danube
      for (const wx of [-2.5, -1.5, -0.5, 0.5]) {
        b.box(wx, 2.9, -0.46, 0.48, 1.05, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.72 });
      }
      return true;
    }

    case 'rs7resavacave': {
      // Dark cavernous limestone base with illuminated subterranean travertine pool
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x334155);
      b.box(0.5, 0.68, 2.4, 5.6, 0.16, 3.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.45, opacity: 0.82 });
      // Cutaway karst cathedral dome shell framing the multi-colored speleothem interior!
      b.box(0, 0.7, -4.4, 12.6, 7.8, 2.4, 0x44403c);
      b.box(-5.2, 0.7, -0.8, 2.4, 7.6, 8.6, 0x57534e);
      b.box(5.2, 0.7, -0.8, 2.4, 7.6, 8.6, 0x57534e);
      b.box(0, 7.8, -1.6, 12.2, 1.3, 7.6, 0x44403c);
      b.box(0, 9.1, -1.8, 10.6, 0.65, 6.4, 0x166534); // Forested eastern Serbian hilltop above cave
      // Iconic multi-colored mineral stalactites (hanging) & stalagmites (rising): rust-crimson iron, amber clay, snow calcite!
      const columns: [number, number, number, number, number][] = [
        [-3.0, -2.2, 0.95, 7.1, 0xb45309], // Amber joined column
        [-1.2, -2.6, 1.05, 7.1, 0xf8fafc], // Snow-white calcite column
        [1.1, -2.4, 1.0, 7.1, 0xb91c1c], // Iron-oxide crimson column
        [3.1, -1.8, 0.9, 7.1, 0xd97706], // Golden ochre draperies
      ];
      for (const [cx, cz, cw, ch, col] of columns) {
        b.box(cx, 0.7, cz, cw, ch, cw, col, { emissive: col, emissiveIntensity: 0.22 });
        b.box(cx, 0.7, cz, cw + 0.45, 1.2, cw + 0.45, col);
        b.box(cx, 6.6, cz, cw + 0.4, 1.2, cw + 0.4, col);
      }
      // Hanging icicle-like mineral stalactites
      for (const [sx, sz, sl, col] of [[-2.1, -0.4, 2.8, 0xf1f5f9], [0.0, -0.8, 3.2, 0xf59e0b], [2.2, -0.2, 2.6, 0xef4444], [-0.4, 1.1, 2.3, 0xf8fafc]]) {
        b.box(sx, 7.8 - sl, sz, 0.45, sl, 0.45, col, { emissive: col, emissiveIntensity: 0.25 });
      }
      // Rising stalagmites & illuminated tourist trail bridge
      for (const [mx, mz, mh, col] of [[-2.6, 1.0, 2.5, 0xf59e0b], [2.6, 0.9, 2.8, 0xf8fafc], [-1.3, 0.4, 2.0, 0xdc2626]]) {
        b.box(mx, 0.7, mz, 0.65, mh, 0.65, col, { emissive: col, emissiveIntensity: 0.25 });
      }
      // Illuminated cave walkway & theatrical spotlight orbs
      b.box(0, 0.82, 4.4, 6.4, 0.24, 1.1, 0x94a3b8);
      for (const lx of [-2.4, 0.0, 2.4]) {
        b.box(lx, 1.06, 3.9, 0.3, 0.3, 0.3, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      }
      return true;
    }

    case 'rs7felixromuliana': {
      // Sunlit Gamzigrad meadow plateau
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x65a30d);
      const romanStone = 0xd6c3a5;
      const romanBrick = 0xb91c1c;
      const cream = 0xe7dcc8;
      // Monumental Late Roman Tetrarchic Opus Mixtum fortified perimeter walls (striped stone + red brick!)
      b.box(0, 0.7, 3.8, 10.6, 2.4, 0.75, romanStone);
      b.box(0, 1.85, 3.8, 10.7, 0.42, 0.8, romanBrick);
      b.box(-5.0, 0.7, -0.5, 0.75, 2.4, 8.6, romanStone);
      b.box(5.0, 0.7, -0.5, 0.75, 2.4, 8.6, romanStone);
      b.box(0, 0.7, -4.6, 10.6, 2.4, 0.75, romanStone);
      // Iconic massive twin polygonal West Gate towers & perimeter bastions (20-tower heritage)
      const polyTowers: [number, number, number][] = [
        [-2.0, 3.9, 4.4], // West Gate left polygonal bastion
        [2.0, 3.9, 4.4],  // West Gate right polygonal bastion
        [-5.0, 3.8, 3.9],
        [5.0, 3.8, 3.9],
        [-5.0, -4.6, 4.0],
        [5.0, -4.6, 4.0],
      ];
      for (const [tx, tz, th] of polyTowers) {
        b.box(tx, 0.7, tz, 1.85, th, 1.85, romanStone);
        b.box(tx, 2.1, tz, 1.92, 0.42, 1.92, romanBrick);
        b.box(tx, 3.5, tz, 1.92, 0.42, 1.92, romanBrick);
      }
      // Arched Imperial West Gate portal between the twin towers
      b.box(0, 2.8, 3.9, 2.4, 1.0, 0.85, romanBrick);
      // Inner Imperial Palace of Emperor Galerius: geometric floor mosaic court & Corinthian temple columns!
      b.box(0, 0.72, -0.7, 6.2, 0.16, 4.6, 0x0284c7);
      b.box(0, 0.76, -0.7, 4.8, 0.16, 3.4, 0xeab308);
      b.box(0, 0.8, -0.7, 3.2, 0.16, 2.0, 0xb91c1c);
      // Temple of Jupiter podium & surviving Roman brick-and-marble colonnade
      b.box(-1.6, 0.9, -2.5, 3.4, 1.2, 2.4, cream);
      for (const cx of [-2.8, -2.0, -1.2, -0.4]) {
        b.box(cx, 2.1, -1.6, 0.36, 2.5, 0.36, 0xf8fafc);
        b.box(cx, 2.1, -3.2, 0.36, 2.5, 0.36, 0xf8fafc);
      }
      b.box(-1.6, 4.6, -2.4, 3.2, 0.55, 2.2, romanBrick);
      // Roman Imperial arched apse & bathhouse arcade on right
      b.box(2.3, 0.9, -2.3, 2.6, 2.8, 2.4, romanStone);
      b.box(2.3, 2.2, -2.3, 2.7, 0.45, 2.5, romanBrick);
      return true;
    }

    case 'rs7manasijamonastery': {
      // Verdant Resava valley meadow & defensive moat ring
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x15803d);
      b.box(0, 0.65, 4.6, 11.4, 0.12, 1.3, 0x0284c7, { opacity: 0.75 });
      const stone = 0xd6d3d1;
      const wallStone = 0xa8a29e;
      const warmCream = 0xe7dcc8;
      // Formidable 11-tower medieval stone fortification perimeter surrounding the monastery!
      b.box(0, 0.7, 3.4, 10.2, 2.8, 0.65, wallStone);
      b.box(0, 0.7, -4.0, 10.2, 2.8, 0.65, wallStone);
      b.box(-4.8, 0.7, -0.3, 0.65, 2.8, 7.6, wallStone);
      b.box(4.8, 0.7, -0.3, 0.65, 2.8, 7.6, wallStone);
      const bastions: [number, number, number][] = [
        [-4.8, 3.4, 4.5], [-1.6, 3.4, 4.2], [1.6, 3.4, 4.2], [4.8, 3.4, 4.5],
        [-4.8, -0.3, 4.6], [4.8, -0.3, 4.4],
        [-4.8, -4.0, 5.8], // Massive Despot's Tower Keep!
        [-1.6, -4.0, 4.4], [1.6, -4.0, 4.4], [4.8, -4.0, 4.6],
      ];
      for (const [bx, bz, bh] of bastions) {
        b.box(bx, 0.7, bz, 1.35, bh, 1.35, stone);
        b.box(bx, 0.7 + bh, bz, 1.55, 0.42, 1.55, 0x78716c); // Projecting machicolation crown
      }
      // Jewel of the Morava School: Five-Domed Holy Trinity Church in the courtyard center!
      b.box(0, 0.7, -0.4, 4.0, 3.4, 4.6, warmCream);
      b.box(0, 4.1, -0.4, 4.2, 0.4, 4.8, 0x475569);
      // Five slender octagonal Morava School cupolas (tall central + 4 corner domes)
      b.box(0, 4.5, -0.4, 1.45, 2.6, 1.45, warmCream);
      b.box(0, 7.1, -0.4, 1.55, 0.85, 1.55, 0x475569);
      b.box(0, 7.95, -0.4, 0.22, 0.75, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.85 });
      for (const [dx, dz] of [[-1.35, 1.0], [1.35, 1.0], [-1.35, -1.8], [1.35, -1.8]]) {
        b.box(dx, 4.5, dz, 0.9, 1.75, 0.9, warmCream);
        b.box(dx, 6.25, dz, 1.0, 0.6, 1.0, 0x475569);
        b.box(dx, 6.85, dz, 0.16, 0.5, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.8 });
      }
      // Warm fresco glow from sanctuary windows
      b.box(0, 2.2, 1.94, 0.7, 1.25, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      return true;
    }

    // ==========================================
    // 🇸🇰 SLOVAKIA (+8)
    // ==========================================
    case 'sk7bratislavabluechurch': {
      // Quiet Old Town cobbled Bezručova Street courtyard & hedged garden
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x94a3b8);
      b.box(0, 0.65, 0.2, 11.4, 0.16, 9.8, 0xcbd5e1);
      // Pastel sky-blue & cobalt majolica Art Nouveau palette!
      const skyBlue = 0x7dd3fc;
      const pastelBlue = 0x38bdf8;
      const cobaltRoof = 0x1d4ed8;
      const whiteTrim = 0xf8fafc;
      const gold = 0xfacc15;
      // Main single-nave Secessionist Art Nouveau church hall
      b.box(0.7, 0.81, -0.3, 5.6, 3.8, 4.6, skyBlue);
      // White organic Art Nouveau cornice & decorative oval frieze bands
      b.box(0.7, 4.55, -0.3, 5.9, 0.35, 4.9, whiteTrim);
      b.box(0.7, 2.4, 2.04, 5.5, 0.24, 0.12, whiteTrim);
      // Glazed cobalt-blue majolica roof over the nave
      b.box(0.7, 4.9, -0.3, 5.4, 1.1, 4.1, cobaltRoof);
      b.box(0.7, 6.0, -0.3, 4.2, 0.85, 2.7, 0x2563eb);
      // Curving Art Nouveau front gable with Rose Miracle mosaic portal
      b.box(3.55, 0.81, -0.3, 0.55, 5.3, 3.4, pastelBlue);
      b.box(3.85, 2.2, -0.3, 0.2, 1.8, 1.4, whiteTrim);
      b.box(3.94, 2.1, -0.3, 0.14, 1.35, 0.95, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Iconic 36.8 m cylindrical pastel-blue bell tower on the southwest corner!
      b.box(-2.4, 0.81, 0.9, 2.35, 6.4, 2.35, skyBlue);
      b.box(-2.4, 4.2, 0.9, 2.5, 0.3, 2.5, whiteTrim);
      b.box(-2.4, 7.21, 0.9, 2.1, 1.8, 2.1, pastelBlue);
      // Tall white-trimmed belfry sound windows
      b.box(-2.4, 7.6, 2.0, 0.55, 1.05, 0.14, whiteTrim);
      b.box(-1.3, 7.6, 0.9, 0.14, 1.05, 0.55, whiteTrim);
      // Bulbous glazed cobalt majolica bell cupola & gilded double cross
      b.box(-2.4, 9.01, 0.9, 2.3, 1.25, 2.3, cobaltRoof);
      b.box(-2.4, 10.26, 0.9, 1.45, 1.15, 1.45, 0x2563eb);
      b.box(-2.4, 11.41, 0.9, 0.65, 0.85, 0.65, whiteTrim);
      b.box(-2.4, 12.26, 0.9, 0.22, 1.1, 0.22, gold, { emissive: 0xeab308, emissiveIntensity: 0.85 });
      // Oval Art Nouveau stained-glass windows along the nave
      for (const wx of [-0.6, 0.8, 2.2]) {
        b.box(wx, 2.75, 2.06, 0.65, 1.25, 0.14, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.6 });
      }
      // Small pastel blue parish rectory wing & courtyard trees
      b.box(-2.8, 0.81, -2.8, 2.8, 2.6, 2.4, pastelBlue);
      b.box(-2.8, 3.41, -2.8, 3.0, 0.75, 2.6, cobaltRoof);
      b.box(4.6, 0.81, 2.8, 0.28, 0.65, 0.28, 0x78350f);
      b.box(4.6, 1.46, 2.8, 1.15, 1.45, 1.15, 0x15803d);
      return true;
    }

    case 'sk7devincastle': {
      // Iconic confluence of two rivers: darker blue Morava (left) merging into broad teal Danube (front/right)!
      b.box(0, 0, 2.2, 13.4, 0.55, 7.6, 0x0284c7);
      b.box(-3.6, 0.52, 2.4, 5.8, 0.1, 6.8, 0x1d4ed8, { opacity: 0.72 }); // Darker Morava River
      b.box(2.8, 0.52, 2.4, 7.0, 0.1, 6.8, 0x14b8a6, { opacity: 0.68 }); // Broader Danube River
      // Sheer 212 m Devín limestone crag towering above the river gateway
      b.box(-0.6, 0.55, -2.1, 9.6, 2.5, 6.2, 0x57534e);
      b.box(-0.8, 3.05, -2.2, 7.8, 2.4, 5.0, 0x78716c);
      b.box(-1.0, 5.45, -2.3, 6.0, 1.9, 3.8, 0xa8a29e);
      // Atmospheric ruined medieval Upper Citadel walls & gothic window arches atop the crag
      const ruin = 0xd6d3d1;
      const darkRuin = 0x94a3b8;
      b.box(-1.0, 7.35, -2.3, 5.2, 2.4, 3.0, ruin);
      b.box(-2.9, 9.75, -2.3, 1.35, 1.5, 2.4, darkRuin); // Jagged ruined keep gable
      b.box(0.8, 9.75, -2.3, 1.4, 1.1, 2.2, ruin);
      b.box(-1.0, 8.2, -0.76, 1.8, 1.1, 0.18, 0x1e293b); // Open sky-framed ruin arches
      // Lower defensive bastion ramparts stepping down the hillside
      b.box(-1.2, 5.45, 0.1, 5.6, 1.5, 0.65, ruin);
      // Iconic romantic MAIDEN TOWER (Panenská veža) perched on an isolated needle rock jutting over the rivers!
      b.box(3.8, 0.55, 0.6, 2.3, 3.9, 2.2, 0x78716c);
      b.box(3.8, 4.45, 0.6, 1.4, 2.4, 1.4, ruin);
      b.box(3.8, 6.85, 0.6, 1.65, 0.55, 1.65, 0x991b1b); // Conical watchtower turret cap
      b.box(3.8, 7.4, 0.6, 0.85, 0.65, 0.85, 0x7f1d1d);
      b.box(3.8, 5.7, 1.34, 0.36, 0.5, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      return true;
    }

    case 'sk7banskastiavnica': {
      // Terraced green volcanic caldera amphitheater of Banská Štiavnica
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x4d7c0f);
      b.box(0, 0.7, -1.5, 12.2, 1.6, 8.2, 0x3f6212);
      b.box(-1.2, 2.3, -2.8, 9.4, 1.8, 5.2, 0x65a30d);
      // Historic cobbled Holy Trinity Square & Plague Column in foreground valley
      b.box(0.8, 0.7, 3.4, 7.6, 0.25, 3.8, 0x94a3b8);
      b.box(0.8, 0.95, 3.5, 0.7, 2.0, 0.7, 0xf8fafc); // Holy Trinity column
      b.box(0.8, 2.95, 3.5, 0.4, 0.45, 0.4, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.8 });
      // Stepped pastel Renaissance silver-mining burgher townhouses climbing the caldera slope!
      const burghers: [number, number, number, number, number][] = [
        [-3.6, 0.95, 2.0, 2.4, 0xfef08a],
        [-1.3, 0.95, 1.2, 2.7, 0xfca5a5],
        [1.2, 0.95, 0.8, 2.9, 0xbae6fd],
        [3.6, 0.95, 1.5, 2.5, 0xfde68a],
        [2.6, 2.3, -1.6, 2.6, 0xe7dcc8],
        [4.6, 2.3, -2.2, 2.5, 0xfecdd3],
      ];
      for (const [bx, by, bz, bh, col] of burghers) {
        b.box(bx, by, bz, 2.1, bh, 2.2, col);
        b.box(bx, by + bh, bz, 2.25, 0.75, 2.4, 0xb91c1c);
        b.box(bx, by + bh * 0.55, bz + 1.14, 0.5, 0.6, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Iconic gleaming white NEW CASTLE (Nový zámok) 16th-century anti-Ottoman watchtower crowning the crest!
      b.box(-2.4, 4.1, -3.2, 3.2, 3.6, 3.2, 0xf8fafc);
      // Four iconic rounded white corner bastions with red-tiled roofs
      for (const [cx, cz] of [[-4.0, -1.6], [-0.8, -1.6], [-4.0, -4.8], [-0.8, -4.8]]) {
        b.box(cx, 4.1, cz, 1.0, 3.2, 1.0, 0xf1f5f9);
        b.box(cx, 7.3, cz, 1.15, 0.65, 1.15, 0xb91c1c);
      }
      b.box(-2.4, 7.7, -3.2, 3.5, 0.95, 3.5, 0x991b1b);
      b.box(-2.4, 8.65, -3.2, 1.8, 0.85, 1.8, 0x7f1d1d);
      // Distant white Baroque Calvary chapel perched on the right volcanic peak
      b.box(4.2, 4.1, -4.0, 2.1, 1.8, 1.8, 0xf8fafc);
      b.box(4.2, 5.9, -4.0, 1.1, 1.1, 1.1, 0x0f766e);
      return true;
    }

    case 'sk7vlkolinecvillage': {
      // Gentle green Veľká Fatra alpine meadow slope & bubbling mountain brook
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x4d7c0f);
      b.box(0, 0.7, -2.4, 12.6, 1.2, 6.6, 0x65a30d);
      b.box(0.0, 0.68, 1.6, 1.05, 0.14, 9.2, 0x38bdf8, { opacity: 0.82 }); // Village stream channel
      // Five colorful UNESCO lime-washed Carpathian log cottages with steep dark wooden shingle roofs!
      const cottages: [number, number, number, number][] = [
        [-3.6, 0.7, 2.8, 0x7dd3fc],  // Sky-blue Liptov cottage
        [-3.4, 1.9, -1.8, 0xfef08a], // Sunlit yellow log cottage
        [3.6, 0.7, 2.6, 0xfecdd3],   // Pastel rose cottage
        [3.5, 1.9, -1.9, 0xf8fafc],  // Lime-white cottage
        [-0.2, 1.9, -3.8, 0xbae6fd], // Upper hillside blue cottage
      ];
      for (const [cx, cy, cz, wallCol] of cottages) {
        // Stone hillside foundation plinth
        b.box(cx, cy, cz, 2.6, 0.6, 2.2, 0x78716c);
        // Painted horizontal log walls
        b.box(cx, cy + 0.6, cz, 2.5, 1.45, 2.1, wallCol);
        // Steep weathered dark-timber wooden shingle gable roof
        b.box(cx, cy + 2.05, cz, 2.85, 0.6, 2.45, 0x451a03);
        b.box(cx, cy + 2.65, cz, 2.2, 0.65, 1.75, 0x57534e);
        b.box(cx, cy + 3.3, cz, 1.4, 0.55, 1.0, 0x451a03);
        // Warm cozy cottage window
        b.box(cx, cy + 1.2, cz + 1.08, 0.55, 0.55, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Iconic 1770 hand-hewn double-tiered wooden log belfry anchoring the center of Vlkolínec!
      b.box(0.0, 0.7, 0.3, 1.65, 2.1, 1.65, 0x78350f);
      b.box(0.0, 2.8, 0.3, 1.95, 0.45, 1.95, 0x451a03);
      b.box(0.0, 3.25, 0.3, 1.15, 1.35, 1.15, 0x92400e);
      b.box(0.0, 4.6, 0.3, 1.5, 0.75, 1.5, 0x451a03);
      b.box(0.0, 5.35, 0.3, 0.65, 0.7, 0.65, 0x451a03);
      // Carved wooden folk well & mountain pines
      b.box(1.5, 0.7, 1.1, 0.75, 0.75, 0.75, 0x92400e);
      b.box(1.5, 1.45, 1.1, 0.9, 0.4, 0.9, 0x451a03);
      for (const [tx, ty, tz] of [[-5.4, 1.9, -3.4], [5.3, 1.9, -3.5], [5.4, 0.7, 0.4]]) {
        b.box(tx, ty, tz, 0.28, 0.45, 0.28, 0x78350f);
        b.box(tx, ty + 0.45, tz, 1.05, 1.2, 1.05, 0x14532d);
        b.box(tx, ty + 1.65, tz, 0.65, 0.9, 0.65, 0x166534);
      }
      return true;
    }

    case 'sk7trencincastle': {
      // Váh River valley & colorful Trenčín Old Town roof strip at foot of rock
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x4d7c0f);
      b.box(0, 0.68, 4.7, 12.8, 0.12, 1.6, 0x0284c7, { opacity: 0.8 });
      // Sheer pale limestone Castle Rock cliff rising dramatically behind town
      b.box(0, 0.7, -1.3, 9.8, 2.8, 6.4, 0x78716c);
      b.box(-0.2, 3.5, -1.6, 8.0, 2.4, 5.2, 0xa8a29e);
      b.box(-0.3, 5.9, -1.8, 6.4, 1.4, 4.2, 0xd6d3d1);
      // Famous 179 CE Roman Second Legion "Laugaricio" Inscription tablet carved on lower cliff face!
      b.box(1.4, 1.5, 1.95, 2.4, 1.35, 0.22, 0xfef3c7);
      b.box(1.4, 1.95, 2.08, 1.9, 0.16, 0.08, 0x92400e);
      b.box(1.4, 1.6, 2.08, 1.7, 0.16, 0.08, 0x92400e);
      b.box(1.4, 1.25, 2.08, 1.5, 0.16, 0.08, 0x92400e);
      // Lower town houses hugging the cliff base on the left
      for (const [hx, col] of [[-3.8, 0xfef08a], [-2.1, 0xfca5a5]]) {
        b.box(hx, 0.7, 2.8, 1.45, 1.6, 1.45, col);
        b.box(hx, 2.3, 2.8, 1.6, 0.65, 1.6, 0xb91c1c);
      }
      // Fortified stepped royal palaces & curtain bastions of Trenčín Castle
      const cream = 0xe7dcc8;
      const redRoof = 0xb91c1c;
      b.box(-0.3, 7.3, -1.8, 5.8, 2.1, 3.6, cream);
      b.box(-2.4, 9.4, -1.5, 1.9, 1.1, 2.6, redRoof); // Ludwig & Barbara Palaces
      b.box(1.8, 9.4, -1.7, 2.0, 1.2, 2.6, redRoof);
      // Iconic 39 m square MATÚŠ TOWER (Matúšova veža) soaring above the entire Váh valley!
      b.box(-0.3, 7.3, -2.0, 2.05, 5.1, 2.05, 0xf8fafc);
      b.box(-0.3, 12.4, -2.0, 2.25, 0.55, 2.25, 0xd6d3d1); // Viewing gallery cornice
      b.box(-0.3, 12.95, -2.0, 1.8, 0.85, 1.8, redRoof);
      // Warm palace windows
      for (const wx of [-2.3, -0.3, 1.7]) {
        b.box(wx, 8.2, 0.04, 0.45, 0.75, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      return true;
    }

    case 'sk7demanovskaicecave': {
      // Glossy frozen crystalline cavern floor
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x0c4a6e);
      b.box(0, 0.68, 0.4, 10.4, 0.18, 9.6, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.4, opacity: 0.84 });
      // Cutaway dark Low Tatras limestone dome framing the subterranean glacier!
      b.box(0, 0.7, -4.5, 12.6, 8.0, 2.3, 0x334155);
      b.box(-5.3, 0.7, -0.8, 2.2, 7.8, 8.6, 0x475569);
      b.box(5.3, 0.7, -0.8, 2.2, 7.8, 8.6, 0x475569);
      b.box(0, 8.0, -1.6, 12.2, 1.3, 7.6, 0x475569);
      // Snowy Low Tatras pine forest on top of the cavern roof
      b.box(0, 9.3, -1.8, 10.8, 0.55, 6.2, 0xe2e8f0);
      for (const tx of [-3.6, 0.0, 3.6]) {
        b.box(tx, 9.85, -2.2, 0.25, 0.35, 0.25, 0x78350f);
        b.box(tx, 10.2, -2.2, 0.9, 1.0, 0.9, 0x14532d);
      }
      // Massive glowing translucent cyan ICEFALL COLUMNS & perennial frozen cascades!
      const iceCols: [number, number, number, number][] = [
        [-2.8, -2.2, 1.35, 7.3],
        [-0.4, -2.8, 1.6, 7.3],
        [2.3, -2.0, 1.4, 7.3],
      ];
      for (const [ix, iz, iw, ih] of iceCols) {
        b.box(ix, 0.7, iz, iw, ih, iw, 0x7dd3fc, { emissive: 0x0ea5e9, emissiveIntensity: 0.5, opacity: 0.85 });
        b.box(ix, 0.7, iz, iw + 0.55, 1.3, iw + 0.55, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.88 });
      }
      // Hanging translucent crystal icicle curtains & rising ice stalagmites
      for (const [cx, cz, cl] of [[-1.6, -0.4, 3.1], [0.9, -0.5, 3.4], [3.2, 0.4, 2.6], [-3.2, 0.6, 2.5]]) {
        b.box(cx, 8.0 - cl, cz, 0.45, cl, 0.45, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.55, opacity: 0.86 });
      }
      for (const [mx, mz, mh] of [[-1.9, 1.2, 2.4], [1.5, 1.1, 2.7], [0.1, 0.5, 2.1]]) {
        b.box(mx, 0.86, mz, 0.7, mh, 0.7, 0xbae6fd, { emissive: 0x0ea5e9, emissiveIntensity: 0.5, opacity: 0.88 });
      }
      // Illuminated wooden visitor footbridge winding across the glassy ice floor
      b.box(0, 0.92, 4.1, 6.2, 0.24, 1.15, 0x92400e);
      b.box(-2.2, 1.16, 3.65, 0.28, 0.28, 0.28, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.95 });
      b.box(2.2, 1.16, 3.65, 0.28, 0.28, 0.28, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.95 });
      return true;
    }

    case 'sk7bardejovsquare': {
      // Expansive cobbled UNESCO Radničné Square of Bardejov
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x64748b);
      b.box(0, 0.65, 0.4, 11.8, 0.16, 10.6, 0x94a3b8);
      // Iconic row of colorful Gothic-Renaissance gabled burgher houses framing left & right sides!
      const sideHouses: [number, number, number, number][] = [
        [-4.9, -1.8, 2.8, 0xfef08a],
        [-4.9, 0.7, 2.9, 0xfca5a5],
        [-4.9, 3.2, 2.7, 0xbae6fd],
        [4.9, -1.8, 2.8, 0xfde68a],
        [4.9, 0.7, 3.0, 0xd9f99d],
        [4.9, 3.2, 2.7, 0xfecdd3],
      ];
      for (const [hx, hz, hh, col] of sideHouses) {
        b.box(hx, 0.81, hz, 2.1, hh, 2.15, col);
        b.box(hx, 0.81 + hh, hz, 2.25, 0.85, 2.25, 0xb91c1c);
      }
      // Iconic freestanding 1505 Gothic-Renaissance TOWN HALL (Radnica) right in the center of the square!
      b.box(0, 0.81, 1.5, 3.1, 2.7, 2.6, 0xfef3c7);
      // Steep tall hipped timber-shingle roof & ornate stone bay window / dormer spire
      b.box(0, 3.51, 1.5, 3.4, 0.9, 2.9, 0x7c2d12);
      b.box(0, 4.41, 1.5, 2.5, 0.95, 2.0, 0x9a3412);
      b.box(0, 5.36, 1.5, 1.4, 0.8, 1.0, 0x7c2d12);
      b.box(0, 6.16, 1.5, 0.35, 0.95, 0.35, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      b.box(0, 2.0, 2.88, 0.85, 1.05, 0.35, 0xe7dcc8); // Carved stone Renaissance oriel bay
      b.box(0, 2.1, 3.08, 0.55, 0.65, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Soaring Gothic BASILICA OF ST. GILES anchoring the northern end of the UNESCO square!
      b.box(-0.6, 0.81, -3.4, 5.4, 3.8, 3.4, 0xd6c3a5);
      b.box(-0.6, 4.61, -3.4, 5.2, 1.5, 2.6, 0x7c2d12); // Steep Gothic nave roof
      // 76 m St. Giles Gothic bell spire
      b.box(2.1, 0.81, -3.4, 1.9, 6.6, 1.9, 0xe7dcc8);
      b.box(2.1, 7.41, -3.4, 1.5, 1.6, 1.5, 0x1e293b);
      b.box(2.1, 9.01, -3.4, 0.95, 1.7, 0.95, 0x0f766e);
      b.box(2.1, 10.71, -3.4, 0.42, 1.5, 0.42, 0x115e59);
      b.box(2.1, 6.4, -2.42, 0.55, 0.55, 0.12, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.85 }); // Church clock
      return true;
    }

    case 'sk7lomnickystit': {
      // Dramatic High Tatras granite abyss & Skalnaté Pleso glacial tarn base
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x475569);
      b.box(3.4, 0.68, 3.6, 4.4, 0.14, 2.8, 0x0284c7, { opacity: 0.82 }); // Skalnaté Pleso mountain tarn
      // Sheer jagged granite pyramid of Lomnický Štít (2,634 m) dusted with alpine snow!
      b.box(-1.2, 0.7, -1.6, 9.2, 2.2, 7.4, 0x64748b);
      b.box(-1.3, 2.9, -1.8, 7.4, 2.2, 6.0, 0x94a3b8);
      b.box(-1.4, 5.1, -2.0, 5.6, 2.2, 4.6, 0x64748b);
      b.box(-1.4, 7.3, -2.1, 4.0, 2.0, 3.4, 0xcbd5e1);
      b.box(-1.4, 9.3, -2.1, 2.8, 0.75, 2.5, 0xf8fafc); // Snow-dusted summit platform
      // Iconic 1940 granite-stone Summit Observatory, white solar dome & weather mast!
      b.box(-1.4, 10.05, -2.1, 2.4, 1.55, 2.1, 0x78716c);
      b.box(-1.4, 10.8, -1.0, 1.35, 0.55, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 }); // Observatory terrace windows
      // White astronomical dome & steel meteorological antenna tower
      b.box(-1.8, 11.6, -2.2, 1.15, 0.95, 1.15, 0xf8fafc);
      b.box(-0.6, 11.6, -2.1, 0.24, 2.35, 0.24, 0xe2e8f0);
      b.box(-0.6, 13.7, -2.1, 0.36, 0.36, 0.36, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.95 }); // Aviation beacon
      // Lower cable-car terminal station at Skalnaté Pleso
      b.box(3.8, 0.7, 1.2, 2.2, 1.7, 2.0, 0xcbd5e1);
      b.box(3.8, 2.4, 1.2, 2.4, 0.45, 2.2, 0x334155);
      // Stepped single-span aerial tramway cable stretching dramatically from base station to the 2,634 m summit!
      for (let step = 0; step <= 8; step++) {
        const t = step / 8;
        const cx = 3.6 + (-0.8 - 3.6) * t;
        const cy = 2.4 + (10.6 - 2.4) * t;
        const cz = 1.2 + (-1.2 - 1.2) * t;
        b.box(cx, cy, cz, 0.65, 0.12, 0.12, 0x1e293b);
      }
      // Iconic BRIGHT CRIMSON AERIAL CABLE CAR suspended mid-air above the High Tatras abyss!
      b.box(1.5, 6.2, 0.1, 0.18, 0.8, 0.18, 0x1e293b); // Hanger arm
      b.box(1.5, 5.15, 0.1, 1.25, 1.05, 0.95, 0xdc2626, { emissive: 0xb91c1c, emissiveIntensity: 0.3 });
      b.box(1.5, 5.5, 0.6, 0.9, 0.42, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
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
