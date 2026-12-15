import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 7 — Myanmar (8), Laos (8), Algeria (8), Tunisia (8) = 32 models
export function buildDeepStep7AsiaMaghrebVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇲🇲 MYANMAR (8)
    // ==========================================
    case 'mm7kuthodaw': {
      // Sunlit white-and-terracotta Mandalay courtyard of Kuthodaw Pagoda
      b.box(0, 0, 0, 12.8, 0.45, 11.8, 0xd6cfc2);
      const white = 0xf8fafc;
      const marble = 0xe2e8f0;
      const gold = 0xeab308;
      const goldBright = 0xfde047;
      const redRoof = 0x991b1b;
      // Inner sanctuary courtyard terrace
      b.box(0, 0.45, 0, 11.4, 0.3, 10.4, 0xe7e5e4);
      // Central 57 m gilded Maha Lawka Marazein Zedi
      b.box(0, 0.75, 0, 4.0, 0.7, 4.0, gold);
      b.box(0, 1.45, 0, 3.2, 0.75, 3.2, gold);
      b.box(0, 2.2, 0, 2.4, 0.85, 2.4, goldBright, { emissive: 0xd97706, emissiveIntensity: 0.28 });
      b.box(0, 3.05, 0, 1.75, 1.35, 1.75, gold, { emissive: 0xd97706, emissiveIntensity: 0.32 });
      b.box(0, 4.4, 0, 1.15, 1.25, 1.15, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.38 });
      b.box(0, 5.65, 0, 0.65, 1.2, 0.65, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.42 });
      b.box(0, 6.85, 0, 0.24, 1.35, 0.24, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 }); // Hti umbrella finial
      // Four crimson-and-gold entrance prayer halls around central zedi
      for (const [px, pz, sx, sz] of [[0, 2.35, 1.5, 0.9], [0, -2.35, 1.5, 0.9], [2.35, 0, 0.9, 1.5], [-2.35, 0, 0.9, 1.5]] as [number, number, number, number][]) {
        b.box(px, 0.75, pz, sx, 1.05, sz, white);
        b.box(px, 1.8, pz, sx * 1.15, 0.42, sz * 1.15, redRoof);
        b.box(px, 2.22, pz, sx * 0.75, 0.32, sz * 0.75, gold);
      }
      // Geometric grid of miniature snow-white Pali Canon marble-tablet stupas (representing the 729 shrines!)
      const shrineCoords: [number, number][] = [
        [-4.5, -4.0], [-2.5, -4.0], [2.5, -4.0], [4.5, -4.0],
        [-4.5, -1.8], [4.5, -1.8], [-4.5, 1.8], [4.5, 1.8],
        [-4.5, 4.0], [-2.5, 4.0], [2.5, 4.0], [4.5, 4.0],
      ];
      for (const [sx, sz] of shrineCoords) {
        b.box(sx, 0.75, sz, 1.25, 1.15, 1.25, white);
        b.box(sx, 0.9, sz + 0.64, 0.52, 0.85, 0.1, marble); // inscribed marble slab visible in niche
        b.box(sx, 1.9, sz, 0.95, 0.5, 0.95, white);
        b.box(sx, 2.4, sz, 0.55, 0.55, 0.55, white);
        b.box(sx, 2.95, sz, 0.22, 0.55, 0.22, goldBright);
      }
      // Fragrant star-flower (khayay) courtyard trees at outer corners
      for (const [tx, tz] of [[-5.4, -4.8], [5.4, -4.8], [-5.4, 4.8], [5.4, 4.8]] as [number, number][]) {
        b.box(tx, 0.45, tz, 0.34, 1.35, 0.34, 0x5c3a21);
        b.box(tx, 1.8, tz, 1.45, 1.15, 1.45, 0x15803d);
      }
      return true;
    }

    case 'mm7popa': {
      // Dry-zone central Myanmar plains base & fertile green oasis foothills
      b.box(0, 0, 0, 12.6, 0.45, 11.4, 0xb49664);
      const basalt = 0x44403c;
      const basaltLight = 0x57534e;
      const foliage = 0x15803d;
      const gold = 0xeab308;
      const goldBright = 0xfde047;
      const crimson = 0x991b1b;
      // Lush forested skirt encircling the base of the extinct volcanic neck
      b.box(0, 0.45, 0, 8.8, 0.95, 8.2, 0x3f6212);
      b.box(0, 1.4, -0.2, 6.6, 1.15, 6.2, foliage);
      // Sheer vertical basalt volcanic plug (Taung Kalat)
      b.box(0, 2.55, -0.3, 4.9, 2.4, 4.5, basalt);
      b.box(0.2, 4.95, -0.3, 4.2, 2.35, 3.9, basaltLight);
      b.box(-0.1, 7.3, -0.3, 3.8, 1.1, 3.5, basalt);
      // Cliffside green vegetation ledges clinging to volcanic plug
      b.box(-2.4, 3.2, 0.5, 0.9, 1.4, 1.6, foliage);
      b.box(2.3, 4.4, -0.6, 0.85, 1.6, 1.7, 0x166534);
      b.box(-1.6, 5.8, -2.2, 1.4, 1.2, 0.8, foliage);
      // Iconic 777-step covered zigzag pilgrimage stairway scaling the front sheer cliff!
      b.box(-1.1, 1.4, 2.9, 1.0, 0.8, 1.6, 0xf5f5f4);
      b.box(-1.1, 2.2, 2.9, 1.1, 0.35, 1.7, crimson);
      b.box(-0.2, 2.4, 2.2, 1.1, 1.25, 1.0, 0xe7e5e4);
      b.box(-0.2, 3.65, 2.2, 1.2, 0.35, 1.1, crimson);
      b.box(0.9, 3.9, 1.8, 1.0, 1.45, 0.9, 0xe7e5e4);
      b.box(0.9, 5.35, 1.8, 1.1, 0.35, 1.0, crimson);
      b.box(0.2, 5.7, 1.6, 1.0, 1.7, 0.85, 0xf5f5f4);
      b.box(0.2, 7.4, 1.6, 1.1, 0.35, 0.95, gold);
      // Crown of golden stupas & tiered crimson Burmese pyatthat monastery pavilions atop the sheer plug
      b.box(0, 8.4, -0.3, 4.1, 0.45, 3.7, 0xfef3c7);
      // Main golden central pagoda spire
      b.box(-0.5, 8.85, -0.5, 1.55, 1.1, 1.55, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(-0.5, 9.95, -0.5, 0.95, 1.0, 0.95, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.42 });
      b.box(-0.5, 10.95, -0.5, 0.32, 1.15, 0.32, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Multi-tiered red-and-gold pyatthat hall & secondary golden stupa
      b.box(1.1, 8.85, 0.1, 1.5, 0.95, 1.6, 0xf8fafc);
      b.box(1.1, 9.8, 0.1, 1.75, 0.36, 1.85, crimson);
      b.box(1.1, 10.16, 0.1, 1.25, 0.34, 1.35, gold);
      b.box(1.1, 10.5, 0.1, 0.75, 0.34, 0.85, crimson);
      b.box(1.1, 10.84, 0.1, 0.25, 0.55, 0.25, goldBright);
      b.box(-1.55, 8.85, 0.7, 0.9, 0.95, 0.9, goldBright);
      b.box(-1.55, 9.8, 0.7, 0.38, 0.85, 0.38, goldBright);
      // Palm trees dotting the warm foothill plains
      for (const [px, pz] of [[-4.5, 3.6], [4.6, 3.2], [4.8, -3.4], [-4.6, -3.5]] as [number, number][]) {
        b.box(px, 0.45, pz, 0.3, 1.4, 0.3, 0x78350f);
        b.box(px, 1.85, pz, 1.35, 0.65, 1.35, 0x16a34a);
      }
      return true;
    }

    case 'mm7mrauku': {
      // Emerald Rakhine rice-paddy valleys & rolling hills
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x365314);
      const stoneDark = 0x44403c;
      const stoneMid = 0x57534e;
      const stoneLight = 0x78716c;
      const moss = 0x3f6212;
      const mist = 0xe2e8f0;
      // Undulating emerald Rakhine hills
      b.box(-1.6, 0.45, -1.0, 8.2, 1.35, 7.2, 0x3f6212);
      b.box(3.8, 0.45, 2.2, 4.6, 0.95, 4.4, 0x4d7c0f);
      // Shittaung Arakanese cut-sandstone fortress-temple on upper ridge
      b.box(-1.5, 1.8, -1.0, 6.2, 1.55, 5.4, stoneDark);
      b.box(-1.5, 3.35, -1.0, 5.4, 0.95, 4.6, stoneMid);
      // Fortress entry stairway & recessed dark stone corridor portals
      b.box(-1.5, 1.8, 1.9, 1.6, 1.25, 0.8, stoneLight);
      b.box(-1.5, 1.95, 2.32, 0.85, 0.95, 0.14, 0x1c1917);
      // Central Arakanese bell-shaped stone stupa + 4 corner fortress stupas
      b.box(-1.5, 4.3, -1.0, 2.6, 1.35, 2.6, stoneMid);
      b.box(-1.5, 5.65, -1.0, 1.8, 1.3, 1.8, stoneLight);
      b.box(-1.5, 6.95, -1.0, 1.0, 1.15, 1.0, stoneDark);
      b.box(-1.5, 8.1, -1.0, 0.35, 0.9, 0.35, 0xd97706); // weathered bronze finial
      for (const [cx, cz] of [[-3.4, -2.7], [0.4, -2.7], [-3.4, 0.7], [0.4, 0.7]] as [number, number][]) {
        b.box(cx, 4.3, cz, 1.15, 1.1, 1.15, stoneDark);
        b.box(cx, 5.4, cz, 0.72, 0.85, 0.72, stoneLight);
        b.box(cx, 6.25, cz, 0.28, 0.55, 0.28, moss);
      }
      // Secondary hilltop bell-shaped Koe-thaung / Andaw-thein sandstone stupas
      b.box(3.8, 1.4, 2.0, 2.6, 1.1, 2.6, stoneMid);
      b.box(3.8, 2.5, 2.0, 1.8, 1.15, 1.8, stoneLight);
      b.box(3.8, 3.65, 2.0, 1.0, 1.05, 1.0, stoneDark);
      b.box(3.8, 4.7, 2.0, 0.32, 0.75, 0.32, 0xd97706);
      b.box(4.2, 0.45, -3.2, 2.2, 1.25, 2.2, stoneDark);
      b.box(4.2, 1.7, -3.2, 1.3, 1.2, 1.3, stoneLight);
      b.box(4.2, 2.9, -3.2, 0.5, 0.95, 0.5, stoneMid);
      // Ethereal silver dawn mist layers drifting across the ancient kingdom
      b.box(-3.6, 1.1, 3.6, 4.6, 0.42, 2.0, mist, { opacity: 0.55 });
      b.box(2.2, 1.45, -0.5, 4.2, 0.38, 2.2, mist, { opacity: 0.5 });
      b.box(0.5, 0.9, 4.2, 5.4, 0.35, 1.8, mist, { opacity: 0.48 });
      return true;
    }

    case 'mm7mingun': {
      // Irrawaddy riverfront terrace & river channel along front edge
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xc9b48a);
      b.box(0, 0.35, 4.5, 13.0, 0.22, 2.6, 0x0284c7, { opacity: 0.88 }); // Irrawaddy waters
      const brick = 0x9a3412;
      const brickDark = 0x7c2d12;
      const brickLight = 0xb45309;
      const white = 0xf8fafc;
      const cream = 0xe2e8f0;
      const gold = 0xfacc15;
      // LEFT: Colossal unfinished Mingun Pahtodawgyi Giant Brick Cube!
      b.box(-3.1, 0.45, -0.8, 5.6, 1.15, 5.6, brickDark);
      b.box(-3.1, 1.6, -0.8, 5.0, 3.4, 5.0, brick);
      b.box(-3.1, 5.0, -0.8, 4.6, 0.9, 4.6, brickLight); // jagged unfinished summit bricks
      b.box(-4.2, 5.9, -1.6, 1.8, 0.65, 1.8, brick);
      b.box(-1.8, 5.9, -0.2, 1.5, 0.5, 1.9, brickDark);
      // Iconic 1839 earthquake fissure splitting the monumental brick facade
      b.box(-2.8, 2.1, 1.76, 0.34, 3.6, 0.16, 0x1c1917);
      b.box(-2.5, 3.7, 1.76, 0.38, 1.8, 0.16, 0x1c1917);
      // Front carved sanctuary portal & giant ruined Chinthe guardian lions by the river
      b.box(-3.1, 0.45, 2.1, 1.65, 1.8, 0.65, brickLight);
      b.box(-3.1, 0.65, 2.45, 0.85, 1.25, 0.14, 0x292524);
      b.box(-4.3, 0.45, 3.1, 0.85, 1.15, 0.9, brickDark); // ruined Chinthe lion left
      b.box(-1.9, 0.45, 3.1, 0.85, 1.15, 0.9, brickDark); // ruined Chinthe lion right
      // RIGHT: Blindingly white 7-Wave Concentric Mount Meru Hsinbyume Pagoda!
      const tiers = [
        { y: 0.45, s: 5.2, h: 0.55 },
        { y: 1.0, s: 4.5, h: 0.52 },
        { y: 1.52, s: 3.85, h: 0.5 },
        { y: 2.02, s: 3.2, h: 0.48 },
        { y: 2.5, s: 2.55, h: 0.45 },
        { y: 2.95, s: 1.95, h: 0.45 },
        { y: 3.4, s: 1.4, h: 0.45 },
      ];
      for (let i = 0; i < tiers.length; i++) {
        const t = tiers[i];
        b.box(3.3, t.y, -0.6, t.s, t.h, t.s, i % 2 === 0 ? white : cream);
        // Scalloped wave parapet peaks along the front face
        b.box(3.3 - t.s * 0.32, t.y + t.h, -0.6 + t.s * 0.46, 0.42, 0.24, 0.2, white);
        b.box(3.3 + t.s * 0.32, t.y + t.h, -0.6 + t.s * 0.46, 0.42, 0.24, 0.2, white);
      }
      // Central Hsinbyume white shrine & golden hti spire
      b.box(3.3, 3.85, -0.6, 1.2, 1.35, 1.2, white);
      b.box(3.3, 5.2, -0.6, 0.72, 1.1, 0.72, white);
      b.box(3.3, 6.3, -0.6, 0.24, 0.95, 0.24, gold, { emissive: 0xd97706, emissiveIntensity: 0.42 });
      // White grand entry staircase ascending Hsinbyume
      b.box(3.3, 0.45, 2.05, 1.05, 1.55, 0.9, white);
      return true;
    }

    case 'mm7kalaw': {
      // Rolling red-ochre & emerald Shan Plateau highlands
      b.box(0, 0, 0, 12.8, 0.45, 11.4, 0x3f6212);
      const redEarth = 0xb45309;
      const mustard = 0xeab308;
      const grass = 0x4d7c0f;
      const pineDark = 0x14532d;
      const pineMid = 0x166534;
      // Stepped Shan trekking ridge with vibrant red-earth & golden mustard patchwork
      b.box(-2.4, 0.45, -2.4, 7.6, 1.65, 6.2, grass);
      b.box(-3.2, 2.1, -3.0, 5.6, 1.55, 4.4, 0x365314);
      b.box(-3.6, 3.65, -3.5, 3.6, 1.35, 3.0, 0x15803d);
      // Terraced red-earth & yellow mustard fields climbing the hill
      b.box(2.6, 0.45, -1.8, 5.2, 1.25, 5.4, redEarth);
      b.box(2.8, 1.7, -2.5, 4.2, 0.9, 3.8, mustard);
      b.box(-1.6, 0.45, 2.8, 6.2, 0.65, 3.8, mustard);
      b.box(2.8, 0.45, 3.2, 4.6, 0.55, 3.2, redEarth);
      // Winding terracotta Shan trekking trail slicing across the ridge
      b.box(-4.2, 0.5, 1.2, 2.2, 0.22, 0.8, 0xd97706);
      b.box(-2.2, 1.05, 0.5, 2.4, 0.22, 0.8, 0xd97706);
      b.box(0.0, 1.55, -0.2, 2.4, 0.22, 0.8, 0xd97706);
      // Classic Kalaw Tudor half-timbered colonial hill-station bungalow
      b.box(2.4, 1.7, 0.6, 3.2, 1.65, 2.5, 0xfef3c7);
      b.box(2.4, 1.7, 1.88, 0.22, 1.65, 0.1, 0x5c3a21); // Tudor timber beams
      b.box(1.3, 1.7, 1.88, 0.22, 1.65, 0.1, 0x5c3a21);
      b.box(3.5, 1.7, 1.88, 0.22, 1.65, 0.1, 0x5c3a21);
      b.box(2.4, 2.5, 1.88, 3.2, 0.2, 0.1, 0x5c3a21);
      b.box(1.85, 2.0, 1.9, 0.52, 0.55, 0.1, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      b.box(2.95, 2.0, 1.9, 0.52, 0.55, 0.1, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      // Steep gabled crimson-tile hill-station roof & stone chimney
      b.box(2.4, 3.35, 0.6, 3.6, 0.6, 2.9, 0x991b1b);
      b.box(2.4, 3.95, 0.6, 2.5, 0.55, 2.0, 0x7f1d1d);
      b.box(2.4, 4.5, 0.6, 1.3, 0.42, 1.2, 0x991b1b);
      b.box(3.5, 3.95, -0.1, 0.48, 1.25, 0.48, 0x78716c);
      // Small golden Shan hilltop stupa crowning the pine summit
      b.box(-3.6, 5.0, -3.5, 1.1, 0.85, 1.1, 0xeab308, { emissive: 0xd97706, emissiveIntensity: 0.3 });
      b.box(-3.6, 5.85, -3.5, 0.55, 0.9, 0.55, 0xfde047);
      // Tall Khasia highland pine trees dotting the ridge
      const pines: [number, number, number][] = [
        [-4.8, 2.1, -1.2], [-1.6, 2.1, -3.8], [-0.4, 2.1, -1.5],
        [-4.5, 0.45, 3.6], [4.6, 0.45, 3.6], [4.5, 1.7, -2.8], [-2.2, 3.65, -2.5],
      ];
      for (const [tx, ty, tz] of pines) {
        b.box(tx, ty, tz, 0.28, 0.95, 0.28, 0x5c3a21);
        b.box(tx, ty + 0.85, tz, 1.3, 0.85, 1.3, pineDark);
        b.box(tx, ty + 1.7, tz, 0.92, 0.8, 0.92, pineMid);
        b.box(tx, ty + 2.5, tz, 0.48, 0.7, 0.48, pineDark);
      }
      return true;
    }

    case 'mm7pyinoolwin': {
      // National Kandawgyi Botanical Gardens emerald lawn & terraced flowerbeds
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x16a34a);
      const lake = 0x0284c7;
      const white = 0xf8fafc;
      const redBrick = 0xb91c1c;
      const roof = 0x7f1d1d;
      const gold = 0xf59e0b;
      // Reflective Kandawgyi Swan Lake across foreground & right side
      b.box(1.4, 0.38, 2.5, 8.6, 0.2, 4.6, lake, { emissive: 0x0369a1, emissiveIntensity: 0.2, opacity: 0.9 });
      // Graceful curved timber & bamboo boardwalk spanning the lake
      b.box(1.2, 0.58, 2.5, 1.15, 0.2, 4.8, 0xa16207);
      b.box(0.68, 0.78, 2.5, 0.14, 0.36, 4.8, 0xfef3c7);
      b.box(1.72, 0.78, 2.5, 0.14, 0.36, 4.8, 0xfef3c7);
      // White swans gliding on the botanical lake
      b.box(3.8, 0.58, 2.6, 0.45, 0.32, 0.3, white);
      b.box(-1.1, 0.58, 3.2, 0.45, 0.32, 0.3, white);
      // Raised floral terrace supporting the soaring Nan Myint Watchtower!
      b.box(-1.0, 0.45, -2.2, 6.4, 0.7, 5.2, 0x15803d);
      // Multi-tiered octagonal/square Anglo-Burmese Nan Myint Watchtower
      b.box(-1.0, 1.15, -2.2, 3.0, 1.85, 3.0, redBrick);
      b.box(-1.0, 1.15, -0.65, 1.0, 1.35, 0.2, 0x1e293b); // arched colonial entry
      b.box(-1.0, 3.0, -2.2, 3.35, 0.35, 3.35, white); // white veranda balcony
      b.box(-1.0, 3.35, -2.2, 2.35, 2.25, 2.35, white);
      b.box(-1.0, 4.1, -1.0, 0.65, 0.85, 0.14, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.32 });
      b.box(-1.0, 5.6, -2.2, 2.75, 0.35, 2.75, redBrick);
      b.box(-1.0, 5.95, -2.2, 1.9, 1.75, 1.9, white); // panoramic observation gallery
      for (const [wx, wz] of [[-1.0, -1.2], [-1.0, -3.2], [-2.0, -2.2], [0.0, -2.2]] as [number, number][]) {
        b.box(wx, 6.35, wz, 0.85, 0.85, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Tiered crimson-and-gold pyatthat observation roof crown
      b.box(-1.0, 7.7, -2.2, 2.6, 0.48, 2.6, roof);
      b.box(-1.0, 8.18, -2.2, 1.75, 0.45, 1.75, redBrick);
      b.box(-1.0, 8.63, -2.2, 1.05, 0.42, 1.05, gold);
      b.box(-1.0, 9.05, -2.2, 0.24, 0.95, 0.24, 0xfde047);
      // Vibrant orchid & dahlia garden beds (magenta, pink, gold, violet)
      const flowerBeds: [number, number, number][] = [
        [-4.6, -3.4, 0xec4899], [-4.6, -1.4, 0xf59e0b], [-4.6, 0.8, 0xa855f7],
        [3.6, -3.4, 0xf43f5e], [3.6, -1.6, 0xeab308], [-4.4, 3.6, 0xec4899],
      ];
      for (const [fx, fz, col] of flowerBeds) {
        b.box(fx, 0.45, fz, 1.7, 0.42, 1.35, 0x15803d);
        b.box(fx, 0.87, fz, 1.35, 0.35, 1.05, col, { emissive: col, emissiveIntensity: 0.22 });
      }
      // Orchid greenhouse pavilion on right bank
      b.box(4.6, 0.45, -2.5, 2.2, 1.3, 2.2, 0xe0f2fe, { opacity: 0.78 });
      b.box(4.6, 1.75, -2.5, 2.4, 0.42, 2.4, white);
      return true;
    }

    case 'mm7mergui': {
      // Crystal-clear Andaman Sea coral lagoon base
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0891b2, { emissive: 0x06b6d4, emissiveIntensity: 0.16, opacity: 0.92 });
      // Shallow glowing turquoise inner reef shelf & living coral clusters
      b.box(0.2, 0.32, 0.8, 8.6, 0.18, 6.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.25, opacity: 0.85 });
      for (const [cx, cz, col] of [
        [-1.2, 3.2, 0xf97316], [1.4, 3.8, 0xec4899], [3.5, 1.6, 0xa855f7], [-2.8, 1.8, 0xfacc15],
      ] as [number, number, number][]) {
        b.box(cx, 0.42, cz, 0.85, 0.28, 0.85, col, { emissive: col, emissiveIntensity: 0.25 });
      }
      const sand = 0xfef3c7;
      const granite = 0x78716c;
      const jungle = 0x15803d;
      const jungleBright = 0x16a34a;
      // Horseshoe emerald karst & granite island curving around the turquoise bay
      b.box(-3.0, 0.42, -1.8, 4.4, 0.55, 5.2, sand); // powder-white crescent beach
      b.box(1.8, 0.42, -3.2, 5.6, 0.55, 3.4, sand);
      // Twin rainforest-crowned island peaks
      b.box(-3.4, 0.97, -2.2, 3.6, 2.3, 4.0, granite);
      b.box(-3.6, 3.27, -2.4, 2.8, 1.5, 3.0, jungle);
      b.box(-3.5, 4.77, -2.3, 1.7, 1.0, 1.9, jungleBright);
      b.box(2.4, 0.97, -3.4, 4.4, 1.95, 2.8, granite);
      b.box(2.5, 2.92, -3.5, 3.4, 1.35, 2.2, jungle);
      b.box(2.6, 4.27, -3.5, 2.0, 0.9, 1.4, jungleBright);
      // Small secondary coral islet on front-right with leaning coconut palms
      b.box(4.4, 0.42, 2.4, 2.6, 0.55, 2.4, sand);
      b.box(4.6, 0.97, 2.3, 1.6, 1.1, 1.5, jungle);
      // Leaning tropical coconut palms along the white beach
      for (const [px, pz] of [[-1.5, -0.2], [0.2, -2.0], [3.6, 2.0]] as [number, number][]) {
        b.box(px, 0.95, pz, 0.24, 1.45, 0.24, 0x92400e);
        b.box(px + 0.15, 2.35, pz + 0.1, 1.35, 0.45, 1.35, 0x22c55e);
      }
      // Traditional Moken sea-nomad wooden kabang houseboat gliding through the lagoon
      b.box(0.4, 0.52, 1.2, 2.6, 0.42, 0.95, 0x78350f);
      b.box(0.3, 0.94, 1.2, 1.35, 0.65, 0.82, 0xd97706); // woven bamboo cabin roof
      b.box(1.5, 0.94, 1.2, 0.14, 1.95, 0.14, 0xfef3c7); // mast
      b.box(1.0, 1.65, 1.2, 0.95, 1.15, 0.1, 0xf8fafc); // cream sail catching sea breeze
      return true;
    }

    case 'mm7pindaya': {
      // Tranquil turquoise Pone Taloke Lake at foot of steep Shan limestone cliff
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x4d7c0f);
      b.box(0, 0.36, 4.3, 12.8, 0.22, 2.8, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.18, opacity: 0.88 });
      const limestone = 0x78716c;
      const limestoneLight = 0xa8a29e;
      const caveDark = 0x1c1917;
      const gold = 0xeab308;
      const goldGlow = 0xfde047;
      // Massive vaulted Shan limestone mountain ridge with cutaway grotto front!
      b.box(0, 0.45, -3.4, 11.2, 6.2, 3.6, limestone);
      b.box(-4.2, 0.45, -0.4, 2.8, 5.4, 4.4, limestoneLight);
      b.box(4.2, 0.45, -0.4, 2.8, 5.4, 4.4, limestoneLight);
      b.box(0, 5.4, -0.6, 9.8, 1.8, 4.6, limestone); // vaulted rocky cave roof
      b.box(0, 7.2, -1.6, 7.2, 1.3, 3.4, 0x15803d); // jungle canopy capping ridge
      // Dark interior grotto backdrop
      b.box(0, 0.75, -1.5, 5.8, 4.5, 0.45, caveDark);
      // Hanging limestone stalactites across the vaulted cavern ceiling
      for (const sx of [-2.2, -1.1, 0, 1.1, 2.2]) {
        b.box(sx, 4.3, 0.5, 0.38, 1.15, 0.38, limestoneLight);
      }
      // Tiered glowing golden Buddha sanctum representing the 8,000 golden Buddhas!
      // Lower, middle, and upper glittering gold Buddha rows
      b.box(0, 0.75, -0.5, 5.4, 0.65, 2.0, 0x78350f);
      for (const bx of [-2.0, -1.0, 0, 1.0, 2.0]) {
        b.box(bx, 1.4, -0.5, 0.65, 0.85, 0.55, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
        b.box(bx, 2.25, -0.5, 0.36, 0.36, 0.36, goldGlow, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Grand central gilded reclining/seated Buddha & upper gallery shrines
      b.box(0, 1.4, 0.5, 1.45, 1.35, 0.85, goldGlow, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0, 2.75, 0.5, 0.7, 0.65, 0.6, goldGlow, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      for (const bx of [-1.6, 1.6]) {
        b.box(bx, 2.75, -0.9, 0.8, 1.1, 0.6, gold, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      }
      // White-and-gold entrance pagoda & covered hillside stairway on right cliff
      b.box(4.3, 5.85, 0.5, 1.45, 1.25, 1.45, 0xf8fafc);
      b.box(4.3, 7.1, 0.5, 0.85, 1.15, 0.85, goldGlow, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      b.box(4.3, 8.25, 0.5, 0.24, 0.75, 0.24, goldGlow);
      b.box(3.2, 0.45, 2.2, 1.15, 0.85, 1.8, 0xf8fafc);
      b.box(3.2, 1.3, 2.2, 1.25, 0.32, 1.9, 0x991b1b); // covered red stairway roof
      return true;
    }

    // ==========================================
    // 🇱🇦 LAOS (8)
    // ==========================================
    case 'la7nongkhiaw': {
      // Winding emerald Nam Ou River valley framed by towering vertical limestone karsts
      b.box(0, 0, 0, 13.0, 0.42, 11.6, 0x15803d);
      // Emerald Nam Ou River flowing front-to-back through center
      b.box(0, 0.32, 0.4, 4.4, 0.22, 11.4, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.2, opacity: 0.9 });
      const karst = 0x57534e;
      const karstLight = 0x78716c;
      const jungle = 0x14532d;
      const concrete = 0xd6d3d1;
      // Soaring vertical jungle-draped limestone karst fangs (including Phadeng Peak!)
      const peaks: [number, number, number, number, number][] = [
        [-4.5, -3.2, 3.2, 7.6, 3.2],
        [-4.8, 1.4, 2.6, 4.8, 2.8],
        [4.5, -3.4, 3.4, 6.8, 3.4],
        [4.9, 1.8, 2.4, 4.2, 2.6],
      ];
      for (const [px, pz, pw, ph, pd] of peaks) {
        b.box(px, 0.42, pz, pw, ph * 0.65, pd, karst);
        b.box(px, 0.42 + ph * 0.65, pz, pw * 0.74, ph * 0.35, pd * 0.74, karstLight);
        b.box(px, 0.42 + ph * 0.92, pz, pw * 0.62, 0.85, pd * 0.62, jungle);
      }
      // Wooden Phadeng Peak sunrise viewpoint deck perched atop highest left spire
      b.box(-4.2, 8.2, -2.9, 1.5, 0.22, 1.4, 0xa16207);
      b.box(-4.2, 8.42, -2.9, 1.1, 0.65, 1.0, 0x92400e);
      // Drifting white sea-of-clouds wisps between the karst fangs
      b.box(-2.4, 5.4, -2.8, 3.2, 0.45, 2.0, 0xf8fafc, { opacity: 0.65 });
      b.box(2.5, 4.8, -3.0, 3.4, 0.42, 1.8, 0xf8fafc, { opacity: 0.62 });
      // Iconic Nong Khiaw Multi-Pier Concrete River Bridge spanning the Nam Ou!
      b.box(0, 2.15, 2.2, 8.8, 0.42, 1.25, concrete);
      b.box(0, 2.57, 2.8, 8.8, 0.26, 0.14, 0xf8fafc); // bridge railings
      b.box(0, 2.57, 1.6, 8.8, 0.26, 0.14, 0xf8fafc);
      for (const pierX of [-2.4, 0, 2.4]) {
        b.box(pierX, 0.42, 2.2, 0.55, 1.75, 0.85, 0xa8a29e);
      }
      // Slender Lao wooden longtail boat gliding beneath the bridge
      b.box(0.5, 0.54, 4.2, 0.52, 0.24, 2.1, 0x78350f);
      b.box(0.5, 0.78, 4.4, 0.42, 0.26, 0.75, 0x0284c7); // blue boat canopy
      // Riverside Lao teak guesthouses on the banks
      b.box(-3.6, 0.42, 4.0, 1.6, 0.95, 1.4, 0x92400e);
      b.box(-3.6, 1.37, 4.0, 1.8, 0.45, 1.6, 0xb91c1c);
      b.box(3.5, 0.42, 4.1, 1.6, 0.95, 1.4, 0x92400e);
      b.box(3.5, 1.37, 4.1, 1.8, 0.45, 1.6, 0x15803d);
      return true;
    }

    case 'la7watphou': {
      // Sacred Mount Phou Khao tiered Khmer sanctuary rising along an east-west processional axis
      b.box(0, 0, 0, 12.8, 0.45, 11.8, 0x3f6212);
      const laterite = 0x7c4a32;
      const sand = 0xa89476;
      const sandDark = 0x786a56;
      const baray = 0x0d9488;
      // Foreground reflective Khmer Baray reservoir & processional flagstone causeway
      b.box(-3.5, 0.36, 4.2, 3.8, 0.2, 2.2, baray, { opacity: 0.88 });
      b.box(3.5, 0.36, 4.2, 3.8, 0.2, 2.2, baray, { opacity: 0.88 });
      b.box(0, 0.45, 3.6, 2.0, 0.32, 3.8, sand);
      // Lingam boundary stone posts lining the sacred causeway
      for (const lz of [2.4, 3.5, 4.6]) {
        b.box(-1.15, 0.75, lz, 0.26, 0.65, 0.26, sandDark);
        b.box(1.15, 0.75, lz, 0.26, 0.65, 0.26, sandDark);
      }
      // Twin pre-Angkorian quadrangular sandstone palaces (North & South Pavilions)
      for (const px of [-3.4, 3.4]) {
        b.box(px, 0.45, 1.0, 3.2, 1.35, 2.5, laterite);
        b.box(px, 1.8, 1.0, 2.7, 0.55, 2.1, sand);
        b.box(px, 0.65, 2.28, 0.85, 1.0, 0.14, 0x1c1917); // dark carved doorway
      }
      // Steep green mountain terraces of Phou Khao with central stone staircase & frangipani trees
      b.box(0, 0.45, -2.5, 11.0, 1.85, 5.2, 0x365314);
      b.box(0, 2.3, -3.2, 9.6, 1.85, 4.0, 0x15803d);
      b.box(0, 0.65, -0.4, 1.65, 1.65, 1.8, sand); // grand stone stairway flights
      b.box(0, 2.3, -1.6, 1.45, 1.85, 1.5, sandDark);
      // Fragrant white-blossomed frangipani trees flanking the ascending stairs
      for (const [fx, fy, fz] of [[-1.7, 2.3, -1.4], [1.7, 2.3, -1.4], [-2.2, 0.45, -0.4], [2.2, 0.45, -0.4]] as [number, number, number][]) {
        b.box(fx, fy, fz, 0.28, 0.9, 0.28, 0x5c3a21);
        b.box(fx, fy + 0.9, fz, 1.15, 0.75, 1.15, 0x16a34a);
        b.box(fx, fy + 1.5, fz, 0.75, 0.25, 0.75, 0xfef9c3); // white blossoms
      }
      // Upper cliffside carved sandstone Shiva/Buddha Sanctuary beneath sacred Phou Khao spire!
      b.box(0, 4.15, -3.2, 4.2, 0.55, 3.0, sand);
      b.box(0, 4.7, -3.2, 3.0, 1.65, 2.4, sandDark);
      b.box(0, 6.35, -3.2, 2.2, 0.85, 1.8, sand);
      b.box(0, 7.2, -3.2, 1.35, 0.8, 1.2, laterite);
      b.box(0, 4.95, -1.96, 0.85, 1.15, 0.16, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.4 }); // golden altar glow
      // Sacred natural lingam cliff peak rising behind the sanctuary
      b.box(-3.6, 4.15, -4.4, 2.8, 2.8, 2.0, 0x57534e);
      b.box(3.6, 4.15, -4.4, 2.8, 2.4, 2.0, 0x57534e);
      return true;
    }

    case 'la7konglor': {
      // Emerald Hin Bun River plunging straight into a 90 m tall limestone karst tunnel!
      b.box(0, 0, 0, 12.8, 0.42, 11.8, 0x0f766e);
      // Glowing emerald-turquoise subterranean river channel
      b.box(0, 0.34, 0.4, 4.8, 0.24, 11.4, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.32, opacity: 0.92 });
      const rock = 0x44403c;
      const rockLight = 0x78716c;
      const jungle = 0x14532d;
      // Massive soaring limestone mountain walls framing the 90 m cavernous portal
      b.box(-4.4, 0.42, -1.0, 4.0, 6.8, 8.6, rock);
      b.box(4.4, 0.42, -1.0, 4.0, 6.8, 8.6, rock);
      b.box(-3.6, 0.42, 3.2, 3.0, 4.6, 3.2, rockLight);
      b.box(3.6, 0.42, 3.2, 3.0, 4.6, 3.2, rockLight);
      // Monumental vaulted cavern roof arching high over the emerald river
      b.box(0, 5.8, -1.4, 11.8, 1.9, 7.6, rock);
      b.box(0, 7.7, -1.6, 10.6, 1.25, 6.4, jungle);
      b.box(-2.8, 8.95, -2.0, 3.6, 1.0, 3.2, 0x15803d);
      b.box(2.6, 8.95, -1.8, 3.8, 1.15, 3.0, 0x166534);
      // Dark cavernous interior depth backdrop
      b.box(0, 0.55, -5.0, 5.0, 5.25, 0.6, 0x0f172a);
      // Illuminated amber & turquoise stalactite gallery inside the cavern vault!
      const formations: [number, number, number, number][] = [
        [-1.8, 4.1, -1.2, 0xf59e0b],
        [0.0, 4.3, -2.0, 0x38bdf8],
        [1.8, 4.0, -1.0, 0xf59e0b],
        [-1.2, 4.5, 0.8, 0xfde047],
        [1.3, 4.4, 0.9, 0x22d3ee],
      ];
      for (const [fx, fy, fz, col] of formations) {
        b.box(fx, fy, fz, 0.45, 1.65, 0.45, col, { emissive: col, emissiveIntensity: 0.45 });
      }
      // Illuminated stalagmite columns rising from inner ledges
      b.box(-2.1, 0.55, -2.6, 0.75, 2.2, 0.75, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(2.1, 0.55, -2.4, 0.75, 2.0, 0.75, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      // Narrow wooden Lao longtail boat with glowing headlamp beam entering the cave!
      b.box(0.2, 0.56, 3.2, 0.62, 0.28, 2.8, 0x78350f);
      b.box(0.2, 0.84, 3.6, 0.38, 0.42, 0.38, 0xea580c); // boatman
      b.box(0.2, 0.88, 1.85, 0.28, 0.28, 0.28, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.9 }); // bright headlamp!
      b.box(0.2, 0.62, 0.2, 1.2, 0.14, 2.6, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.35, opacity: 0.45 }); // light beam on water
      return true;
    }

    case 'la7tadfane': {
      // Deep emerald Bolaven Plateau volcanic basalt amphitheater gorge
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x14532d);
      const basalt = 0x292524;
      const basaltMid = 0x44403c;
      const jungle = 0x15803d;
      const jungleBright = 0x16a34a;
      const water = 0xe0f2fe;
      const waterGlow = 0x7dd3fc;
      // Sheer volcanic horseshoe cliff escarpment (120 m drop!)
      b.box(0, 0.45, -3.4, 11.8, 7.2, 4.2, basalt);
      b.box(-4.8, 0.45, 0.4, 3.0, 6.2, 5.2, basaltMid);
      b.box(4.8, 0.45, 0.4, 3.0, 6.2, 5.2, basaltMid);
      // Lush virgin rainforest canopy & coffee-estate greenery crowning the plateau rim
      b.box(0, 7.65, -3.5, 12.2, 0.9, 4.5, jungle);
      b.box(-4.8, 6.65, 0.4, 3.2, 0.85, 5.4, jungleBright);
      b.box(4.8, 6.65, 0.4, 3.2, 0.85, 5.4, jungleBright);
      // Twin feeding rivers on top of the Bolaven escarpment
      b.box(-1.6, 8.2, -3.5, 1.1, 0.4, 4.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      b.box(1.6, 8.2, -3.5, 1.1, 0.4, 4.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      // ICONIC TWIN 120 m PARALLEL PLUNGE WATERFALLS!
      b.box(-1.6, 0.85, -1.15, 1.15, 7.4, 0.45, water, { emissive: waterGlow, emissiveIntensity: 0.42, opacity: 0.92 });
      b.box(1.6, 0.85, -1.15, 1.15, 7.4, 0.45, water, { emissive: waterGlow, emissiveIntensity: 0.42, opacity: 0.92 });
      // Central mossy basalt pillar dividing the twin plunges
      b.box(0, 1.4, -1.4, 1.65, 6.0, 0.9, 0x166534);
      // Emerald plunge pool & billowing white rainbow mist at the chasm base
      b.box(0, 0.45, 2.2, 6.8, 0.3, 4.8, 0x0d9488, { emissive: 0x14b8a6, emissiveIntensity: 0.25, opacity: 0.9 });
      b.box(-1.6, 0.75, -0.3, 2.4, 1.25, 1.8, 0xf8fafc, { opacity: 0.72 });
      b.box(1.6, 0.75, -0.3, 2.4, 1.25, 1.8, 0xf8fafc, { opacity: 0.72 });
      b.box(0, 0.75, 0.8, 3.6, 0.85, 1.6, 0xe0f2fe, { opacity: 0.58 });
      // Rainforest treetops lining the canyon rim & tiny wooden viewing platform on right cliff
      for (const [tx, ty, tz] of [[-4.2, 8.5, -3.6], [0, 8.5, -4.4], [4.2, 8.5, -3.6], [-4.8, 7.5, 1.6], [4.8, 7.5, 1.6]] as [number, number, number][]) {
        b.box(tx, ty, tz, 1.4, 1.1, 1.4, 0x22c55e);
      }
      b.box(3.4, 7.1, 2.6, 1.45, 0.22, 1.2, 0x92400e); // Bolaven overlook deck
      return true;
    }

    case 'la7phousi': {
      // Luang Prabang peninsula framed by turquoise Mekong & Nam Khan rivers
      b.box(0, 0, 0, 12.8, 0.42, 11.6, 0x15803d);
      b.box(-5.4, 0.34, 0, 2.0, 0.22, 11.6, 0x0284c7, { opacity: 0.88 }); // Mekong River
      b.box(5.4, 0.34, 0, 2.0, 0.22, 11.6, 0x0d9488, { opacity: 0.88 }); // Nam Khan River
      const hill = 0x166534;
      const hillBright = 0x15803d;
      const gold = 0xf59e0b;
      const goldBright = 0xfde047;
      const white = 0xf8fafc;
      // Terracotta-roofed Luang Prabang royal/temple rooftops along the base
      for (const rx of [-3.4, 3.4]) {
        b.box(rx, 0.42, 4.0, 1.8, 0.85, 1.4, white);
        b.box(rx, 1.27, 4.0, 2.05, 0.45, 1.65, 0xb91c1c);
      }
      // Conical 100 m sacred hill of Mount Phousi
      b.box(0, 0.42, -0.3, 8.0, 1.5, 7.6, hill);
      b.box(0, 1.92, -0.4, 6.2, 1.65, 5.8, hillBright);
      b.box(0, 3.57, -0.5, 4.4, 1.55, 4.2, hill);
      b.box(0, 5.12, -0.5, 3.0, 0.85, 2.9, 0xd6d3d1); // summit stone terrace
      // 328-step zigzagging white pilgrimage stairway up the front slope
      b.box(-0.9, 0.42, 3.6, 1.0, 1.4, 1.2, white);
      b.box(0.6, 1.82, 2.5, 1.0, 1.65, 1.1, white);
      b.box(-0.6, 3.47, 1.6, 0.95, 1.65, 1.0, white);
      // White-blossomed frangipani trees dotting the sacred hill
      for (const [fx, fy, fz] of [[-2.6, 1.92, 1.6], [2.4, 1.92, 1.8], [-1.8, 3.57, 0.8], [1.9, 3.57, -1.6]] as [number, number, number][]) {
        b.box(fx, fy, fz, 0.25, 0.7, 0.25, 0x5c3a21);
        b.box(fx, fy + 0.7, fz, 1.05, 0.65, 1.05, 0x22c55e);
        b.box(fx, fy + 1.25, fz, 0.7, 0.22, 0.7, 0xfef9c3);
      }
      // Dazzling 24 m gilded Lao lotus-bud That Chomsi Stupa crowning the summit!
      b.box(0, 5.97, -0.5, 2.1, 0.85, 2.1, gold, { emissive: 0xd97706, emissiveIntensity: 0.38 });
      b.box(0, 6.82, -0.5, 1.45, 1.35, 1.45, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.48 });
      b.box(0, 8.17, -0.5, 0.95, 1.25, 0.95, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.52 });
      b.box(0, 9.42, -0.5, 0.45, 1.15, 0.45, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(0, 10.57, -0.5, 0.2, 0.85, 0.2, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.75 });
      return true;
    }

    case 'la7pakou': {
      // Swirling Mekong & Nam Ou confluence waters at base of sheer 250 m limestone cliff
      b.box(0, 0, 0, 12.8, 0.42, 11.6, 0x0e7490, { opacity: 0.92 });
      b.box(0, 0.34, 3.6, 12.8, 0.18, 4.4, 0x0284c7, { opacity: 0.85 });
      const cliff = 0x57534e;
      const cliffLight = 0x78716c;
      const cliffBand = 0xa8a29e;
      const gold = 0xeab308;
      const wood = 0x78350f;
      // Sheer stratified limestone river cliff rising abruptly from the water
      b.box(0, 0.42, -2.5, 11.4, 7.6, 4.8, cliff);
      b.box(-4.2, 0.42, 0.2, 3.0, 6.4, 2.2, cliffLight);
      b.box(4.2, 0.42, 0.2, 3.0, 6.8, 2.2, cliffLight);
      b.box(0, 4.0, -0.2, 11.0, 0.75, 0.8, cliffBand); // natural limestone stratum ledge
      b.box(0, 8.02, -2.6, 11.6, 1.1, 5.0, 0x15803d); // dense cliff-top jungle
      // Lower sunlit Tham Ting Cave & upper Tham Theung grotto openings packed with golden & wooden Buddhas!
      // Lower sanctuary (Tham Ting)
      b.box(0, 1.5, -0.25, 5.4, 2.35, 1.1, 0x1c1917);
      b.box(0, 1.5, 0.45, 5.6, 0.35, 1.2, 0xd6d3d1); // concrete balcony ledge
      for (const bx of [-2.0, -1.2, -0.4, 0.4, 1.2, 2.0]) {
        const col = Math.abs(bx) < 1.0 ? gold : 0xb45309;
        b.box(bx, 1.85, 0.2, 0.45, 0.85, 0.4, col, { emissive: 0xd97706, emissiveIntensity: 0.4 });
        b.box(bx, 2.7, 0.2, 0.26, 0.3, 0.26, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Upper grotto alcove (Tham Theung) with carved red wooden doorway
      b.box(1.4, 5.0, -0.25, 3.4, 2.1, 1.0, 0x1c1917);
      b.box(1.4, 5.0, 0.32, 1.2, 1.5, 0.16, 0x991b1b);
      b.box(1.4, 5.2, 0.38, 0.65, 0.95, 0.16, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.48 });
      // White cliff-hugging staircase linking the boat pier to both caverns
      b.box(-3.2, 0.42, 1.3, 0.95, 1.45, 1.2, 0xe7e5e4);
      b.box(-2.4, 2.2, 0.55, 0.85, 2.8, 0.65, 0xd6d3d1);
      // Floating timber landing pier & twin Mekong slow boats moored below
      b.box(0, 0.5, 2.2, 6.2, 0.22, 1.35, 0xa16207);
      b.box(-2.2, 0.52, 4.1, 0.72, 0.3, 2.8, wood);
      b.box(-2.2, 0.82, 4.1, 0.68, 0.35, 1.5, 0x1d4ed8); // blue riverboat roof
      b.box(2.0, 0.52, 4.2, 0.72, 0.3, 2.8, wood);
      b.box(2.0, 0.82, 4.2, 0.68, 0.35, 1.5, 0xb91c1c); // crimson riverboat roof
      return true;
    }

    case 'la7patuxai': {
      // Ceremonial Lane Xang Avenue esplanade & circular musical fountain plaza
      b.box(0, 0, 0, 12.8, 0.45, 11.8, 0xd6d3d1);
      const stone = 0xd6c7a9;
      const stoneLight = 0xece3d0;
      const stoneDark = 0xa89476;
      const gold = 0xeab308;
      const redTrim = 0x991b1b;
      // Foreground turquoise musical fountain basin
      b.box(0, 0.45, 4.2, 5.2, 0.35, 2.2, 0xe7e5e4);
      b.box(0, 0.75, 4.2, 4.5, 0.18, 1.6, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.35 });
      for (const jx of [-1.2, 0, 1.2]) {
        b.box(jx, 0.92, 4.2, 0.22, 0.85, 0.22, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.45 });
      }
      // Stepped monumental base supporting Patuxai’s 4 massive corner piers!
      b.box(0, 0.45, -0.6, 6.6, 0.65, 6.6, stoneDark);
      const piers: [number, number][] = [[-2.0, -2.6], [2.0, -2.6], [-2.0, 1.4], [2.0, 1.4]];
      for (const [px, pz] of piers) {
        b.box(px, 1.1, pz, 2.1, 4.2, 2.1, stone);
        b.box(px, 1.1, pz, 2.28, 0.55, 2.28, stoneDark);
        b.box(px, 4.8, pz, 2.25, 0.45, 2.25, stoneLight);
      }
      // Four-way triumphal arched entablature & ornate Lao Kinnari relief cornice
      b.box(0, 4.5, -0.6, 6.3, 1.45, 6.3, stone);
      b.box(0, 5.95, -0.6, 6.85, 0.45, 6.85, stoneLight);
      b.box(0, 6.4, -0.6, 6.4, 0.32, 6.4, redTrim); // Lao crimson ornamental frieze
      b.box(0, 6.72, -0.6, 6.0, 0.35, 6.0, gold, { emissive: 0xd97706, emissiveIntensity: 0.25 });
      // FIVE Iconic Gilded Lao Stupa Towers crowning the rooftop (1 grand central + 4 corner towers)!
      b.box(0, 7.07, -0.6, 2.2, 1.1, 2.2, stoneLight);
      b.box(0, 8.17, -0.6, 1.55, 1.15, 1.55, gold, { emissive: 0xd97706, emissiveIntensity: 0.38 });
      b.box(0, 9.32, -0.6, 0.9, 1.05, 0.9, 0xfde047);
      b.box(0, 10.37, -0.6, 0.24, 0.95, 0.24, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      for (const [tx, tz] of piers) {
        b.box(tx, 7.07, tz, 1.25, 0.85, 1.25, stoneLight);
        b.box(tx, 7.92, tz, 0.85, 0.85, 0.85, gold, { emissive: 0xd97706, emissiveIntensity: 0.3 });
        b.box(tx, 8.77, tz, 0.35, 0.85, 0.35, 0xfde047);
      }
      // Palm-lined formal boulevard hedges flanking the avenue
      for (const [px, pz] of [[-4.8, 3.8], [4.8, 3.8], [-4.8, -3.8], [4.8, -3.8]] as [number, number][]) {
        b.box(px, 0.45, pz, 0.32, 1.6, 0.32, 0x78350f);
        b.box(px, 2.05, pz, 1.45, 0.65, 1.45, 0x16a34a);
      }
      return true;
    }

    case 'la7muangngoi': {
      // Car-free sandy bend of turquoise Nam Ou River under sheer jungle karst cliffs
      b.box(0, 0, 0, 13.0, 0.42, 11.6, 0x15803d);
      // Turquoise Nam Ou River curve along front
      b.box(0, 0.34, 3.8, 13.0, 0.2, 4.0, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.2, opacity: 0.9 });
      // Soft golden river sandbank
      b.box(0, 0.42, 1.2, 12.6, 0.35, 2.2, 0xe7d3a3);
      const bamboo = 0xd9a05b;
      const thatch = 0x92400e;
      const karst = 0x57534e;
      const jungle = 0x14532d;
      // Monumental vertical emerald karst cliffs rising directly behind the village
      b.box(-3.6, 0.42, -3.4, 4.8, 6.6, 3.6, karst);
      b.box(-3.6, 7.02, -3.4, 3.6, 1.2, 2.8, jungle);
      b.box(1.4, 0.42, -3.8, 4.6, 7.6, 3.4, 0x44403c);
      b.box(1.4, 8.02, -3.8, 3.4, 1.3, 2.6, 0x15803d);
      b.box(4.8, 0.42, -2.8, 2.8, 5.2, 3.2, karst);
      b.box(4.8, 5.62, -2.8, 2.2, 1.0, 2.4, jungle);
      // Glowing bright-green rice paddy terrace beside the car-free village lane
      b.box(-4.2, 0.45, -0.5, 3.4, 0.28, 2.4, 0x84cc16);
      // Row of woven-bamboo & teak stilted riverside bungalows with thatched roofs & verandas!
      for (const hx of [-2.0, 0.8, 3.6]) {
        // Wooden stilts
        b.box(hx - 0.75, 0.5, 0.6, 0.2, 0.9, 0.2, 0x5c3a21);
        b.box(hx + 0.75, 0.5, 0.6, 0.2, 0.9, 0.2, 0x5c3a21);
        b.box(hx - 0.75, 0.5, -0.6, 0.2, 0.9, 0.2, 0x5c3a21);
        b.box(hx + 0.75, 0.5, -0.6, 0.2, 0.9, 0.2, 0x5c3a21);
        // Elevated bamboo bungalow & warm glowing lantern veranda
        b.box(hx, 1.35, 0.0, 1.9, 1.15, 1.6, bamboo);
        b.box(hx, 1.55, 0.84, 0.65, 0.55, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        // Pitched palm-thatch roof
        b.box(hx, 2.5, 0.0, 2.25, 0.45, 1.95, thatch);
        b.box(hx, 2.95, 0.0, 1.5, 0.4, 1.25, 0x78350f);
      }
      // Twin colorful wooden longtail boats resting at the sandy boat landing
      b.box(-1.6, 0.52, 3.2, 0.55, 0.24, 2.2, 0x78350f);
      b.box(2.2, 0.52, 3.6, 0.55, 0.24, 2.2, 0x0369a1);
      return true;
    }

    // ==========================================
    // 🇩🇿 ALGERIA (8)
    // ==========================================
    case 'dz7tipaza': {
      // Sun-drenched Tipaza Mediterranean headland & turquoise bay
      b.box(0, 0, 0, 13.0, 0.42, 11.6, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.16, opacity: 0.92 });
      const cliff = 0xc8a97e;
      const stone = 0xe2cfb2;
      const stoneDark = 0xb59c76;
      const pine = 0x15803d;
      // Coastal rocky headland rising above sapphire cove waves
      b.box(-1.0, 0.42, -1.4, 10.6, 1.45, 7.6, cliff);
      b.box(-2.4, 1.87, -2.0, 7.2, 0.55, 5.6, 0x65a30d); // fragrant coastal meadow
      // Ancient paved Roman Decumanus stone avenue leading toward the sea
      b.box(0.5, 1.9, -1.0, 2.1, 0.22, 6.2, stoneDark);
      // Standing honey-gold Roman temple colonnade & broken pediment overlooking the bay
      b.box(-2.4, 2.42, -2.2, 4.8, 0.55, 3.6, stoneDark);
      for (const cx of [-4.0, -2.9, -1.8, -0.7]) {
        b.box(cx, 2.97, -0.7, 0.44, 2.65, 0.44, stone);
        b.box(cx, 5.62, -0.7, 0.58, 0.28, 0.58, stoneLightOr(stone));
      }
      b.box(-2.4, 5.9, -0.7, 4.1, 0.48, 0.65, stone); // carved Roman architrave beam
      b.box(-3.6, 2.97, -3.4, 0.44, 2.2, 0.44, stone);
      b.box(-1.2, 2.97, -3.4, 0.44, 1.7, 0.44, stone);
      // Cliff-edge early Christian Great Basilica ruined apse & arches on right headland
      b.box(2.8, 1.87, -2.2, 3.2, 1.8, 2.8, stone);
      b.box(2.8, 2.05, -0.75, 1.2, 1.35, 0.2, 0x0284c7, { opacity: 0.7 }); // sea-framed archway
      // Sculptural Mediterranean umbrella Aleppo pines framing the ruins
      for (const [tx, tz] of [[-4.8, 1.2], [3.6, 1.0], [-4.8, -4.0], [1.2, -4.2]] as [number, number][]) {
        b.box(tx, 1.87, tz, 0.34, 1.95, 0.34, 0x78350f);
        b.box(tx, 3.82, tz, 2.1, 0.65, 2.1, pine);
        b.box(tx, 4.47, tz, 1.45, 0.45, 1.45, 0x16a34a);
      }
      // White sea foam washing against the golden headland cliffs
      b.box(-0.8, 0.44, 2.6, 9.6, 0.16, 0.55, 0xe0f2fe, { opacity: 0.78 });
      return true;
    }

    case 'dz7djemila': {
      // Rugged 900 m golden Atlas mountain spur cradling UNESCO Roman Cuicul (Djémila)
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x9c8256);
      const stone = 0xd6c096;
      const stoneLight = 0xece0c5;
      const stoneDark = 0xa89268;
      // Stepped Atlas ridge plateau & Severan Forum paving stones
      b.box(0, 0.45, -0.4, 10.6, 1.2, 8.6, 0xb59c71);
      b.box(0, 1.65, -0.2, 9.2, 0.35, 7.2, stoneLight);
      // LEFT: Iconic preserved single-bay Arch of Caracalla (216 CE)!
      b.box(-2.8, 2.0, 0.8, 1.15, 3.3, 1.35, stone);
      b.box(-0.6, 2.0, 0.8, 1.15, 3.3, 1.35, stone);
      b.box(-1.7, 4.5, 0.8, 3.6, 1.05, 1.45, stoneLight);
      b.box(-1.7, 5.55, 0.8, 3.85, 0.38, 1.6, stoneDark);
      // Flanking detached Corinthian columns on Arch of Caracalla
      b.box(-3.2, 2.2, 1.52, 0.32, 2.5, 0.32, stoneLight);
      b.box(-0.2, 2.2, 1.52, 0.32, 2.5, 0.32, stoneLight);
      // RIGHT-REAR: Elevated Temple of the Severans rising via grand Roman steps!
      b.box(2.3, 2.0, -1.6, 4.2, 1.25, 3.8, stoneDark);
      b.box(2.3, 2.0, 0.7, 2.6, 1.25, 1.1, stoneLight); // monumental staircase
      b.box(2.3, 3.25, -2.2, 3.4, 2.4, 2.4, stone); // temple cella
      for (const cx of [0.9, 1.85, 2.75, 3.7]) {
        b.box(cx, 3.25, -0.35, 0.38, 2.4, 0.38, stoneLight); // Corinthian portico columns
      }
      b.box(2.3, 5.65, -1.5, 3.8, 0.5, 3.2, stoneLight);
      b.box(2.3, 6.15, -1.5, 2.7, 0.48, 2.6, stone); // classical triangular pediment
      b.box(2.3, 6.63, -1.5, 1.5, 0.36, 2.1, stoneLight);
      // Forum colonnade ruins & curved Atlas hillside Roman theater tiers on left-rear
      for (const cz of [-2.6, -1.5, -0.4]) {
        b.box(-3.6, 2.0, cz, 0.38, 1.9, 0.38, stone);
      }
      b.box(3.4, 0.45, 3.4, 3.4, 0.9, 2.2, stoneDark);
      b.box(3.4, 1.35, 3.8, 2.6, 0.65, 1.4, stone);
      return true;
    }

    case 'dz7annaba': {
      // Olive-and-cypress hill overlooking sapphire Annaba Bay & Hippo Regius
      b.box(0, 0, 0, 12.8, 0.42, 11.8, 0x0284c7, { opacity: 0.9 });
      const hill = 0x3f6212;
      const cream = 0xf5efe0;
      const marble = 0xf8fafc;
      const stripe = 0xc29b6d;
      const domeRoof = 0xb45309;
      // Green hillside terrace rising above the Mediterranean bay
      b.box(0, 0.42, -1.4, 11.4, 1.45, 8.2, hill);
      b.box(0, 1.87, -1.6, 9.6, 0.85, 6.8, 0xd6cfc2);
      // Grand Romano-Byzantine Basilica of St. Augustine!
      b.box(0, 2.72, -1.8, 6.8, 2.85, 5.0, cream);
      // Striped Arab-Andalusian facade bands & triple arched portal
      b.box(0, 3.6, 0.72, 6.85, 0.32, 0.12, stripe);
      b.box(0, 4.5, 0.72, 6.85, 0.32, 0.12, stripe);
      for (const ax of [-1.4, 0, 1.4]) {
        b.box(ax, 2.85, 0.75, 0.75, 1.35, 0.14, 0x1e293b);
      }
      // Glowing rose stained-glass window above main entrance
      b.box(0, 4.55, 0.78, 1.15, 1.05, 0.14, 0xf43f5e, { emissive: 0xe11d48, emissiveIntensity: 0.55 });
      // Soaring central Romano-Byzantine drum & terracotta-gold dome
      b.box(0, 5.57, -1.8, 3.1, 1.45, 3.1, marble);
      b.box(0, 7.02, -1.8, 2.7, 1.15, 2.7, domeRoof);
      b.box(0, 8.17, -1.8, 1.6, 0.65, 1.6, 0xd97706);
      b.box(0, 8.82, -1.8, 0.24, 0.85, 0.24, 0xfde047);
      // Twin domed flank towers framing the sunlit facade
      for (const tx of [-2.8, 2.8]) {
        b.box(tx, 5.57, -0.2, 1.45, 1.65, 1.45, cream);
        b.box(tx, 7.22, -0.2, 1.15, 0.85, 1.15, domeRoof);
        b.box(tx, 8.07, -0.2, 0.2, 0.55, 0.2, 0xfde047);
      }
      // Tall Mediterranean cypress trees lining the basilica approach
      for (const [cx, cz] of [[-4.4, 1.2], [4.4, 1.2], [-4.6, -3.8], [4.6, -3.8]] as [number, number][]) {
        b.box(cx, 1.87, cz, 0.3, 0.65, 0.3, 0x5c3a21);
        b.box(cx, 2.52, cz, 0.85, 2.2, 0.85, 0x14532d);
        b.box(cx, 4.72, cz, 0.45, 0.9, 0.45, 0x166534);
      }
      return true;
    }

    case 'dz7capcarbon': {
      // Swirling cobalt Mediterranean waves crashing against Béjaïa’s sheer Cap Carbon promontory
      b.box(0, 0, 0, 12.8, 0.42, 11.8, 0x0369a1, { emissive: 0x0284c7, emissiveIntensity: 0.16, opacity: 0.92 });
      const rock = 0xd6d3d1;
      const rockMid = 0xa8a29e;
      const scrub = 0x15803d;
      const white = 0xf8fafc;
      const redTrim = 0xdc2626;
      // Sheer limestone headland split at water level by the iconic natural Cap Carbon sea-arch tunnel!
      b.box(-2.8, 0.42, -0.8, 3.6, 4.8, 6.2, rockMid);
      b.box(2.8, 0.42, -0.8, 3.6, 4.8, 6.2, rockMid);
      // Towering bridge of rock arching over the dark wave-carved sea tunnel
      b.box(0, 3.1, -0.8, 8.6, 2.4, 5.8, rock);
      b.box(0, 5.5, -1.2, 6.4, 1.55, 4.4, rockMid);
      // White sea foam surging right through the pierced natural sea tunnel
      b.box(0, 0.44, 2.2, 2.4, 0.18, 2.2, 0xe0f2fe, { opacity: 0.8 });
      // Gouraya evergreen scrub & Monkey Peak rocky crag behind
      b.box(-2.4, 5.5, -2.4, 3.4, 1.8, 2.4, scrub);
      b.box(2.6, 5.5, -2.0, 2.6, 1.35, 2.2, 0x166534);
      // Iconic 220 m Cap Carbon White Cliff Lighthouse & keeper’s house!
      b.box(-1.1, 7.05, -0.6, 2.4, 1.15, 2.1, white);
      b.box(-1.1, 8.2, -0.6, 2.6, 0.35, 2.3, redTrim);
      b.box(1.1, 7.05, -0.4, 1.35, 2.85, 1.35, white);
      b.box(1.1, 9.9, -0.4, 1.55, 0.3, 1.55, 0x1e293b); // gallery deck
      b.box(1.1, 10.2, -0.4, 1.05, 0.95, 1.05, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.9 }); // bright lighthouse beacon!
      b.box(1.1, 11.15, -0.4, 1.15, 0.45, 1.15, redTrim); // red cupola dome
      return true;
    }

    case 'dz7maqam': {
      // Broad ceremonial marble esplanade of El Madania overlooking Algiers
      b.box(0, 0, 0, 12.6, 0.45, 11.6, 0xd6d3d1);
      b.box(0, 0.45, 0, 9.8, 0.48, 9.4, 0xe7e5e4);
      b.box(0, 0.93, 0, 6.4, 0.42, 6.4, 0xf5f5f4);
      const concrete = 0xf1f5f9;
      const concreteShade = 0xcbd5e1;
      const flame = 0xf97316;
      const flameCore = 0xfde047;
      // Central Eternal Flame bronze altar directly beneath the converging palm fronds
      b.box(0, 1.35, 0, 1.6, 0.5, 1.6, 0x57534e);
      b.box(0, 1.85, 0, 0.65, 0.85, 0.65, flame, { emissive: 0xea580c, emissiveIntensity: 0.85 });
      b.box(0, 2.55, 0, 0.35, 0.55, 0.35, flameCore, { emissive: 0xfde047, emissiveIntensity: 0.95 });
      // THREE SOARING 92 m CURVED CONCRETE PALM FRONDS (120° triad)!
      const angles = [Math.PI / 2, Math.PI / 2 + (2 * Math.PI) / 3, Math.PI / 2 + (4 * Math.PI) / 3];
      for (const ang of angles) {
        const dx = Math.cos(ang);
        const dz = Math.sin(ang);
        // Sculptural stepped curve sweeping inward from wide plaza base to lofty central convergence
        const steps = [
          { r: 3.3, y: 1.35, w: 1.35, h: 1.45 },
          { r: 2.85, y: 2.8, w: 1.25, h: 1.45 },
          { r: 2.3, y: 4.25, w: 1.12, h: 1.45 },
          { r: 1.75, y: 5.7, w: 1.0, h: 1.45 },
          { r: 1.25, y: 7.15, w: 0.88, h: 1.45 },
          { r: 0.82, y: 8.6, w: 0.72, h: 1.35 },
          { r: 0.45, y: 9.95, w: 0.55, h: 1.25 },
        ];
        for (let i = 0; i < steps.length; i++) {
          const s = steps[i];
          b.box(dx * s.r, s.y, dz * s.r, s.w, s.h, s.w, i % 2 === 0 ? concrete : concreteShade);
        }
        // Monumental bronze guardian soldier statue at the foot of each palm frond
        b.box(dx * 2.15, 1.35, dz * 2.15, 0.55, 1.25, 0.55, 0x44403c);
      }
      // Upper Islamic geometric turret crown where the three palm fronds meet
      b.box(0, 6.2, 0, 2.2, 1.65, 2.2, 0xe2e8f0);
      b.box(0, 7.85, 0, 1.75, 0.9, 1.75, 0xd97706, { emissive: 0xf59e0b, emissiveIntensity: 0.25 });
      b.box(0, 11.2, 0, 0.85, 0.7, 0.85, concrete);
      // Sculpted cypress & green plaza planters at four corners
      for (const [px, pz] of [[-4.8, -4.4], [4.8, -4.4], [-4.8, 4.4], [4.8, 4.4]] as [number, number][]) {
        b.box(px, 0.45, pz, 1.2, 0.45, 1.2, 0x15803d);
        b.box(px, 0.9, pz, 0.6, 1.5, 0.6, 0x166534);
      }
      return true;
    }

    case 'dz7timimoun': {
      // Shimmering silver-white Saharan Salt Sebkha bordering the Red Oasis of Timimoun
      b.box(0, 0, 0, 12.8, 0.42, 11.6, 0xc26d47);
      // Glinting crystalline salt flat (Sebkha) along right-front margin
      b.box(2.6, 0.36, 3.2, 7.4, 0.2, 4.8, 0xe2e8f0, { emissive: 0xf8fafc, emissiveIntensity: 0.18 });
      b.box(3.4, 0.46, 3.6, 4.2, 0.14, 2.4, 0xbae6fd, { opacity: 0.72 });
      const redClay = 0xb93815;
      const ochre = 0xc2410c;
      const clayLight = 0xd97706;
      const darkDoor = 0x292524;
      // Terraced burnt-ochre & terracotta Red Ksar citadel rising above the oasis!
      b.box(-1.6, 0.42, -1.2, 7.8, 1.7, 6.2, ochre);
      b.box(-2.0, 2.12, -1.8, 5.8, 1.85, 4.4, redClay);
      b.box(-2.4, 3.97, -2.2, 3.4, 1.65, 2.8, ochre);
      // Iconic Neo-Sudanese spiked adobe pinnacles & crenellated desert battlements!
      const spires: [number, number, number][] = [
        [-4.9, 2.12, 1.6], [-2.5, 2.12, 1.6], [0.2, 2.12, 1.6], [2.1, 2.12, 1.6],
        [-4.6, 3.97, 0.2], [0.6, 3.97, 0.2],
        [-3.9, 5.62, -0.9], [-2.4, 5.62, -0.9], [-0.9, 5.62, -0.9],
      ];
      for (const [sx, sy, sz] of spires) {
        b.box(sx, sy, sz, 0.52, 0.75, 0.52, clayLight);
        b.box(sx, sy + 0.75, sz, 0.28, 0.55, 0.28, 0xf59e0b);
      }
      // Deep shadowed arched ksar gate & triangular Saharan vent windows
      b.box(-1.2, 0.42, 1.94, 1.25, 1.35, 0.18, darkDoor);
      b.box(-2.8, 2.6, 0.44, 0.42, 0.55, 0.14, darkDoor);
      b.box(-1.2, 2.6, 0.44, 0.42, 0.55, 0.14, darkDoor);
      b.box(-2.4, 4.45, -0.76, 0.48, 0.55, 0.14, darkDoor);
      // Lush foggara-irrigated date-palm oasis band between the Red Ksar and the Salt Sebkha
      for (const [px, pz] of [[-4.2, 3.6], [-2.0, 3.8], [3.6, -0.8], [4.6, -2.6], [3.2, -3.4]] as [number, number][]) {
        b.box(px, 0.42, pz, 0.3, 1.8, 0.3, 0x78350f);
        b.box(px, 2.22, pz, 1.55, 0.65, 1.55, 0x15803d);
        b.box(px, 2.87, pz, 0.95, 0.38, 0.95, 0x22c55e);
      }
      return true;
    }

    case 'dz7tlemcen': {
      // Moorish-Andalusian plaza pairing El Mansourah Red Minaret & Tlemcen Great Mosque
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0xd6cfc2);
      const redStone = 0xb45309;
      const roseStone = 0xc26d47;
      const cream = 0xf5f5f4;
      const greenTile = 0x15803d;
      const gold = 0xf59e0b;
      // LEFT: Soaring 38 m Carved Rose-Ochre Marinid Minaret of El Mansourah!
      b.box(-3.2, 0.45, -0.6, 3.2, 1.25, 3.2, roseStone);
      b.box(-3.2, 0.45, 1.04, 1.25, 1.45, 0.18, 0x1c1917); // grand horseshoe archway
      b.box(-3.2, 1.7, -0.6, 2.75, 5.2, 2.75, redStone);
      // Delicate Moorish sebka diamond tracery bands & twin arched windows
      b.box(-3.2, 2.8, 0.8, 1.85, 0.7, 0.14, 0xfef3c7);
      b.box(-3.2, 4.3, 0.8, 1.85, 0.85, 0.14, 0xfef3c7);
      b.box(-3.6, 4.4, 0.86, 0.42, 0.65, 0.12, 0x1c1917);
      b.box(-2.8, 4.4, 0.86, 0.42, 0.65, 0.12, 0x1c1917);
      b.box(-3.2, 6.9, -0.6, 2.95, 0.45, 2.95, greenTile); // glazed emerald ceramic frieze
      b.box(-3.2, 7.35, -0.6, 1.65, 1.35, 1.65, roseStone); // upper lantern turret
      b.box(-3.2, 8.7, -0.6, 1.35, 0.65, 1.35, greenTile);
      b.box(-3.2, 9.35, -0.6, 0.24, 0.9, 0.24, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 }); // golden jamour spheres
      // RIGHT: 11th-Century Almoravid Great Mosque of Tlemcen (whitewashed arcades & ribbed dome)
      b.box(2.6, 0.45, -1.6, 5.8, 2.45, 4.2, cream);
      b.box(2.6, 2.9, -1.6, 6.0, 0.42, 4.4, greenTile); // green-tiled Andalusian roof eaves
      b.box(2.6, 3.32, -1.8, 2.4, 1.15, 2.4, cream); // luminous ribbed mihrab cupola
      b.box(2.6, 4.47, -1.8, 1.5, 0.65, 1.5, 0xe2e8f0);
      b.box(2.6, 5.12, -1.8, 0.22, 0.6, 0.22, gold);
      // Sunlit whitewashed courtyard with central turquoise ablution fountain & horseshoe arches
      b.box(2.6, 0.45, 2.5, 5.8, 0.35, 3.6, 0xe7e5e4);
      b.box(2.6, 0.8, 2.5, 1.65, 0.38, 1.65, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.28 });
      for (const ax of [0.8, 2.6, 4.4]) {
        b.box(ax, 0.8, 0.55, 0.72, 1.45, 0.16, 0x1e293b);
      }
      return true;
    }

    case 'dz7djurdjura': {
      // Kabylia Djurdjura alpine limestone ridge, snowfields, Atlas cedars & hilltop village
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x365314);
      const rock = 0x78716c;
      const rockLight = 0xd6d3d1;
      const snow = 0xf8fafc;
      const cedar = 0x14532d;
      const cedarLight = 0x166534;
      // High green Kabyle mountain foothills & Tikjda plateau
      b.box(0, 0.45, -0.6, 11.4, 1.55, 8.8, 0x3f6212);
      // Jagged pale-limestone spine of Lalla Khedidja (2,308 m) crowned with crisp snow!
      const peaks: [number, number, number, number, number][] = [
        [-3.4, -2.8, 3.8, 5.6, 3.4],
        [0.4, -3.2, 4.4, 7.2, 3.6],
        [4.0, -2.5, 3.4, 5.0, 3.2],
      ];
      for (const [px, pz, pw, ph, pd] of peaks) {
        b.box(px, 2.0, pz, pw, ph * 0.55, pd, rock);
        b.box(px, 2.0 + ph * 0.55, pz, pw * 0.72, ph * 0.27, pd * 0.72, rockLight);
        b.box(px, 2.0 + ph * 0.82, pz, pw * 0.46, ph * 0.24, pd * 0.46, snow);
      }
      // Ancient flat-topped Atlas cedar forests clothing the Tikjda slopes
      const cedars: [number, number, number][] = [
        [-4.4, 2.0, 1.2], [-2.2, 2.0, 0.6], [-4.6, 0.45, 3.8],
        [4.4, 2.0, 0.8], [4.6, 0.45, 3.6], [0.2, 2.0, 0.4],
      ];
      for (const [tx, ty, tz] of cedars) {
        b.box(tx, ty, tz, 0.32, 1.15, 0.32, 0x5c3a21);
        b.box(tx, ty + 1.05, tz, 1.75, 0.55, 1.75, cedar);
        b.box(tx, ty + 1.6, tz, 1.25, 0.5, 1.25, cedarLight);
        b.box(tx, ty + 2.1, tz, 0.75, 0.38, 0.75, snow); // light winter snow dusting on cedars!
      }
      // Picturesque red-tiled whitewashed Amazigh (Kabyle) hilltop village on front-right spur
      const houses: [number, number, number][] = [
        [0.8, 2.0, 2.4], [2.4, 2.0, 2.8], [1.6, 2.0, 1.3], [-1.0, 2.0, 2.9],
      ];
      for (const [hx, hy, hz] of houses) {
        b.box(hx, hy, hz, 1.25, 0.95, 1.1, 0xf8fafc);
        b.box(hx, hy + 0.95, hz, 1.4, 0.42, 1.25, 0xc2410c); // terracotta tiled roof
      }
      return true;
    }

    // ==========================================
    // 🇹🇳 TUNISIA (8)
    // ==========================================
    case 'tn7chottdjerid': {
      // Vast shimmering rose-gold & crystalline white Sahara salt lake (Chott el Djerid)
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0xf3e8dc);
      // Iridescent halophilic pink, magenta, amber-gold & turquoise salt brine pools!
      b.box(-3.2, 0.36, -2.4, 5.2, 0.16, 4.4, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.28, opacity: 0.9 });
      b.box(3.0, 0.36, -2.6, 5.4, 0.16, 4.2, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.28, opacity: 0.9 });
      b.box(-3.0, 0.36, 3.0, 5.4, 0.16, 4.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.26, opacity: 0.88 });
      b.box(3.2, 0.36, 3.2, 5.2, 0.16, 4.0, 0xfb7185, { emissive: 0xf43f5e, emissiveIntensity: 0.28, opacity: 0.9 });
      // Crisp crystalline white salt crust ridges & desert-rose gypsum mounds
      for (const [mx, mz, mw] of [[-4.8, 0.2, 1.8], [4.6, 0.4, 2.0], [-1.2, -4.4, 2.4], [1.4, 4.6, 2.2]] as [number, number, number][]) {
        b.box(mx, 0.42, mz, mw, 0.52, 1.35, 0xf8fafc);
        b.box(mx, 0.94, mz, mw * 0.55, 0.38, 0.8, 0xfef3c7);
      }
      // Arrow-straight elevated desert highway causeway slicing across Chott el Djerid!
      b.box(0, 0.42, 0.2, 13.0, 0.42, 1.85, 0xd6cfc2);
      b.box(0, 0.84, 0.2, 13.0, 0.14, 1.35, 0x475569); // asphalt road
      for (const lx of [-4.5, -2.2, 0, 2.2, 4.5]) {
        b.box(lx, 0.98, 0.2, 0.9, 0.06, 0.12, 0xfef08a);
      }
      // Iconic desert roadside wooden boat landmark & white domed Tatooine-style salt-pan pavilion
      b.box(-2.4, 0.84, -1.6, 2.2, 0.55, 0.95, 0x92400e);
      b.box(-2.4, 1.39, -1.6, 0.16, 1.45, 0.16, 0xf8fafc);
      b.box(-2.8, 1.95, -1.6, 0.85, 0.65, 0.1, 0xef4444); // red flag fluttering over salt pan
      b.box(2.8, 0.52, -1.4, 1.9, 1.1, 1.9, 0xf8fafc);
      b.box(2.8, 1.62, -1.4, 1.45, 0.72, 1.45, 0xfef3c7);
      return true;
    }

    case 'tn7chebika': {
      // Sun-scorched ochre Atlas mountain gorge hiding emerald spring waterfalls & date palms!
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0xc89a64);
      const ochre = 0xb47b44;
      const sandstone = 0xd6a772;
      const darkRock = 0x8c5a2b;
      const pool = 0x10b981;
      const water = 0xe0f2fe;
      // Dramatic horseshoe ochre Atlas canyon cliffs
      b.box(0, 0.45, -3.4, 11.6, 5.4, 3.8, ochre);
      b.box(-4.6, 0.45, 0.2, 3.0, 4.4, 5.4, sandstone);
      b.box(4.6, 0.45, 0.2, 3.0, 4.0, 5.4, sandstone);
      b.box(-2.6, 5.85, -3.6, 5.2, 1.35, 2.8, darkRock);
      b.box(2.8, 5.85, -3.8, 4.4, 1.0, 2.6, sandstone);
      // Sun-baked abandoned ochre-stone hilltop ghost village of Old Chebika / Tamerza on upper left rim
      for (const [vx, vz] of [[-4.0, -3.4], [-2.5, -3.2], [-1.2, -3.5]] as [number, number][]) {
        b.box(vx, 7.2, vz, 1.15, 0.95, 1.05, 0xe7cfa9);
        b.box(vx, 7.4, vz + 0.54, 0.34, 0.48, 0.1, 0x292524);
      }
      // Sparkling mountain spring waterfall tumbling down sandstone shelves into an emerald pool!
      b.box(0.6, 3.2, -1.6, 1.25, 2.8, 0.55, water, { emissive: 0x7dd3fc, emissiveIntensity: 0.42 });
      b.box(0.6, 2.75, -1.0, 2.1, 0.45, 1.35, sandstone);
      b.box(0.6, 0.75, -0.5, 1.45, 2.1, 0.55, water, { emissive: 0x7dd3fc, emissiveIntensity: 0.42 });
      // Lush turquoise-emerald desert oasis plunge pool & winding stream
      b.box(0.4, 0.45, 1.8, 5.6, 0.28, 4.4, pool, { emissive: 0x059669, emissiveIntensity: 0.28, opacity: 0.9 });
      b.box(0.6, 0.72, 0.2, 2.2, 0.55, 1.0, 0xe0f2fe, { opacity: 0.7 });
      // Towering lush green oasis date palms crowding the canyon floor!
      const palms: [number, number, number][] = [
        [-2.4, 0.45, 1.2], [-3.2, 0.45, 3.2], [3.2, 0.45, 1.6],
        [2.8, 0.45, 3.8], [-1.2, 0.45, 4.2], [-2.6, 0.45, -0.8], [3.2, 0.45, -0.6],
      ];
      for (const [px, py, pz] of palms) {
        b.box(px, py, pz, 0.28, 2.1, 0.28, 0x78350f);
        b.box(px, py + 2.1, pz, 1.65, 0.65, 1.65, 0x15803d);
        b.box(px, py + 2.75, pz, 1.0, 0.35, 1.0, 0x22c55e);
      }
      return true;
    }

    case 'tn7hammamet': {
      // Sparkling turquoise Gulf of Hammamet sandy beach, golden Kasbah & white-and-blue medina
      b.box(0, 0, 0, 12.8, 0.42, 11.6, 0x06b6d4, { emissive: 0x0284c7, emissiveIntensity: 0.16, opacity: 0.9 });
      b.box(0, 0.42, 0.8, 12.6, 0.28, 4.2, 0xfef3c7); // golden Mediterranean sandy beach
      const kasbah = 0xd6b47c;
      const kasbahDark = 0xb5915b;
      const white = 0xf8fafc;
      const blue = 0x0284c7;
      const magenta = 0xdb2777;
      // LEFT: 15th-century crenellated golden-stone Seaside Kasbah Fortress!
      b.box(-2.8, 0.42, -2.0, 5.4, 2.75, 4.8, kasbah);
      b.box(-2.8, 3.17, -2.0, 5.6, 0.35, 5.0, kasbahDark);
      // Crenellated fortress merlons & corner lookout turret
      for (const mx of [-5.0, -3.6, -2.2, -0.8]) {
        b.box(mx, 3.52, 0.35, 0.55, 0.42, 0.35, kasbah);
      }
      b.box(-4.6, 3.17, -3.4, 1.75, 2.1, 1.75, kasbah);
      b.box(-4.6, 5.27, -3.4, 1.95, 0.35, 1.95, kasbahDark);
      b.box(-2.8, 0.7, 0.44, 1.05, 1.4, 0.16, 0x5c3a21); // massive studded timber Kasbah gate
      // RIGHT: Blindingly whitewashed domed Hammamet Medina with cerulean-blue doors & bougainvillea!
      const houses: [number, number, number, number][] = [
        [1.8, -2.4, 2.4, 2.5],
        [4.2, -2.2, 2.2, 2.1],
        [2.6, -0.1, 2.4, 1.85],
        [4.6, 0.2, 1.8, 1.55],
      ];
      for (const [hx, hz, hw, hh] of houses) {
        b.box(hx, 0.42, hz, hw, hh, 2.0, white);
        b.box(hx, 0.42 + hh, hz, hw * 0.58, 0.65, 1.15, white); // traditional white dome
        b.box(hx, 0.65, hz + 1.02, 0.55, 0.95, 0.12, blue); // iconic Tunisian blue door!
        b.box(hx + 0.55, 1.35, hz + 1.02, 0.35, 0.4, 0.12, blue); // blue shuttered window
      }
      // Cascading vibrant magenta bougainvillea draping the whitewashed alleys
      b.box(1.1, 1.9, -0.9, 0.95, 1.15, 0.75, magenta, { emissive: 0xbe185d, emissiveIntensity: 0.22 });
      b.box(3.8, 1.6, 1.0, 0.85, 0.95, 0.65, magenta, { emissive: 0xbe185d, emissiveIntensity: 0.22 });
      // Painted blue-and-yellow Tunisian fishing boats resting on the sandy cove
      b.box(-1.2, 0.7, 2.6, 1.85, 0.38, 0.75, blue);
      b.box(-1.2, 1.08, 2.6, 1.1, 0.14, 0.65, 0xfacc15);
      b.box(2.4, 0.7, 3.4, 1.85, 0.38, 0.75, 0xf8fafc);
      b.box(2.4, 1.08, 3.4, 1.1, 0.14, 0.65, blue);
      return true;
    }

    case 'tn7sousse': {
      // Honey-limestone UNESCO Medina plaza & Aghlabid Ribat of Sousse (780–821 CE)
      b.box(0, 0, 0, 12.6, 0.45, 11.6, 0xd9c7a3);
      const stone = 0xd6b888;
      const stoneLight = 0xe7d2ac;
      const stoneDark = 0xb39362;
      // Fortified square perimeter walls enclosing the two-story warrior-monk cloister!
      b.box(0, 0.45, -3.2, 7.6, 3.15, 1.45, stone); // north wall
      b.box(0, 0.45, 3.2, 7.6, 3.15, 1.45, stone); // south entry wall
      b.box(-3.2, 0.45, 0, 1.45, 3.15, 5.4, stone); // west wall
      b.box(3.2, 0.45, 0, 1.45, 3.15, 5.4, stone); // east wall
      // Paved sunlit inner courtyard & interior two-tiered arcaded monk cells
      b.box(0, 0.45, 0, 5.2, 0.35, 5.2, 0xf5efe0);
      for (const ax of [-1.4, 0, 1.4]) {
        b.box(ax, 0.85, -2.42, 0.68, 1.05, 0.16, 0x292524);
        b.box(ax, 2.2, -2.42, 0.68, 0.95, 0.16, 0x292524);
      }
      // Four sturdy rounded/octagonal Aghlabid corner bastions & crenellated battlements
      for (const [bx, bz] of [[-3.7, -3.7], [3.7, -3.7], [-3.7, 3.7], [3.7, 3.7]] as [number, number][]) {
        b.box(bx, 0.45, bz, 1.85, 3.45, 1.85, stoneDark);
        b.box(bx, 3.9, bz, 2.0, 0.35, 2.0, stoneLight);
      }
      // Projecting fortified south entrance portal with machicolation
      b.box(0, 0.45, 4.1, 2.2, 3.3, 1.1, stoneLight);
      b.box(0, 0.65, 4.68, 1.05, 1.65, 0.18, 0x1c1917);
      // Iconic 821 CE Cylindrical Nador Watchtower soaring from the southeast corner!
      b.box(3.5, 3.9, -3.5, 1.75, 4.35, 1.75, stoneLight);
      b.box(3.5, 5.4, -2.58, 0.35, 0.7, 0.14, 0x1c1917); // narrow arrow-slit window
      b.box(3.5, 8.25, -3.5, 1.95, 0.38, 1.95, stoneDark); // crenellated signal gallery
      b.box(3.5, 8.63, -3.5, 1.25, 0.85, 1.25, stone); // domed signal lantern
      b.box(3.5, 9.48, -3.5, 0.8, 0.45, 0.8, 0xf8fafc);
      // Crenellated battlement merlons along the front rampart
      for (const mx of [-2.0, -0.9, 0.9, 2.0]) {
        b.box(mx, 3.6, 3.75, 0.5, 0.4, 0.35, stoneLight);
      }
      return true;
    }

    case 'tn7tozeur': {
      // Sun-warmed Djerid oasis base & Ibn Chabbat palm-irrigation spring canal
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0xd9b882);
      // Spring-fed turquoise oasis canal dividing the geometric brick quarter & palmeraie
      b.box(1.4, 0.36, 0.4, 1.35, 0.22, 10.6, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.22, opacity: 0.9 });
      const brick = 0xc9934c;
      const brickLight = 0xe5be7a;
      const brickDark = 0x9a6b2f;
      // LEFT: Iconic Tozeur Ouled el Hadef Geometric Protruding-Brick Facades!
      b.box(-2.8, 0.45, -1.0, 5.8, 4.1, 5.4, brick);
      b.box(-2.8, 0.45, 2.4, 3.6, 2.8, 2.4, brick);
      // Signature 3D protruding diamond & chevron terracotta brickwork relief bands!
      for (const rx of [-5.0, -3.8, -2.6, -1.4, -0.4]) {
        b.box(rx, 3.35, 1.76, 0.65, 0.65, 0.22, brickLight);
        b.box(rx + 0.55, 2.55, 1.76, 0.55, 0.55, 0.22, brickDark);
      }
      for (const rx of [-4.0, -2.8, -1.6]) {
        b.box(rx, 2.35, 3.66, 0.6, 0.6, 0.22, brickLight);
      }
      // Graceful arched Tozeur alley vault & carved palm-wood door
      b.box(-2.8, 0.55, 3.64, 1.15, 1.45, 0.16, 0x5c3a21);
      // Whitewashed desert marabout dome crowning the brick roofline
      b.box(-3.6, 4.55, -1.6, 2.1, 0.95, 2.1, 0xf8fafc);
      b.box(-3.6, 5.5, -1.6, 1.4, 0.65, 1.4, 0xf8fafc);
      // RIGHT: Lush Deglet Nour Date-Palm Palmeraie oasis!
      b.box(4.2, 0.45, 0, 4.2, 0.32, 9.8, 0x3f6212);
      const palms: [number, number][] = [
        [3.4, -3.4], [5.0, -2.4], [3.6, -0.8], [5.1, 0.8], [3.4, 2.4], [4.9, 3.8],
      ];
      for (const [px, pz] of palms) {
        b.box(px, 0.75, pz, 0.32, 2.5, 0.32, 0x78350f);
        b.box(px, 3.25, pz, 1.85, 0.72, 1.85, 0x15803d);
        b.box(px, 3.97, pz, 1.15, 0.42, 1.15, 0x22c55e);
        b.box(px + 0.25, 2.95, pz + 0.25, 0.35, 0.4, 0.35, 0xd97706); // golden Deglet Nour date cluster!
      }
      return true;
    }

    case 'tn7ouledsoltane': {
      // Sun-baked golden Tataouine hilltop plaza ringed by 4-story vaulted Berber ghorfas!
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0xc9a36a);
      const adobe = 0xd6b076;
      const adobeLight = 0xe8c996;
      const adobeDark = 0xb58d52;
      const door = 0x292524;
      // U-shaped 4-story honeycomb stacks of barrel-vaulted earthen ghorfas around the desert courtyard!
      const buildGhorfaStack = (x: number, z: number, stories: number, faceDir: 'z+' | 'x+' | 'x-') => {
        for (let s = 0; s < stories; s++) {
          const y = 0.45 + s * 1.15;
          const col = s % 2 === 0 ? adobe : adobeLight;
          b.box(x, y, z, 1.55, 0.85, 1.65, col);
          b.box(x, y + 0.85, z, 1.25, 0.3, 1.45, adobeDark); // rounded barrel-vault crown
          // Recessed dark vaulted storage doorway facing the courtyard
          if (faceDir === 'z+') b.box(x, y + 0.15, z + 0.86, 0.55, 0.62, 0.12, door);
          if (faceDir === 'x+') b.box(x + 0.82, y + 0.15, z, 0.12, 0.62, 0.55, door);
          if (faceDir === 'x-') b.box(x - 0.82, y + 0.15, z, 0.12, 0.62, 0.55, door);
        }
      };
      // Rear towering 4-story ghorfa wall
      for (const gx of [-3.4, -1.7, 0, 1.7, 3.4]) {
        buildGhorfaStack(gx, -3.4, gx === 0 || Math.abs(gx) === 1.7 ? 4 : 3, 'z+');
      }
      // Left and right flanking 3-story courtyard wings
      for (const gz of [-1.4, 0.4, 2.2]) {
        buildGhorfaStack(-4.3, gz, gz === 2.2 ? 2 : 3, 'x+');
        buildGhorfaStack(4.3, gz, gz === 2.2 ? 2 : 3, 'x-');
      }
      // Iconic steep exterior adobe staircases zigzagging up the courtyard walls!
      b.box(-2.4, 0.45, -2.0, 0.8, 0.8, 0.9, adobeLight);
      b.box(-1.6, 0.45, -2.0, 0.8, 1.6, 0.9, adobeLight);
      b.box(-0.8, 0.45, -2.0, 0.8, 2.4, 0.9, adobeLight);
      b.box(2.6, 0.45, -1.9, 0.8, 0.9, 0.9, adobeLight);
      b.box(1.8, 0.45, -1.9, 0.8, 1.8, 0.9, adobeLight);
      // Courtyard earthen well & arched ksar entrance gateway on front edge
      b.box(0, 0.45, 1.2, 1.25, 0.65, 1.25, adobeDark);
      b.box(-1.8, 0.45, 4.1, 2.2, 1.85, 1.1, adobe);
      b.box(1.8, 0.45, 4.1, 2.2, 1.85, 1.1, adobe);
      b.box(0, 1.85, 4.1, 2.4, 0.55, 1.1, adobeLight);
      return true;
    }

    case 'tn7monastir': {
      // Sparkling turquoise Mediterranean shorefront pairing Monastir Ribat & Golden Mausoleum!
      b.box(0, 0, 0, 13.0, 0.42, 11.6, 0x06b6d4, { opacity: 0.9 });
      b.box(0, 0.42, -1.0, 12.6, 0.52, 8.2, 0xe7dcc6); // grand marble & limestone esplanade
      const stone = 0xd6b47c;
      const stoneDark = 0xb5915b;
      const marble = 0xf8fafc;
      const gold = 0xf59e0b;
      const goldBright = 0xfde047;
      const greenTile = 0x15803d;
      // LEFT: 796 CE Ribat of Harthema (oldest Islamic sea fortress in the Maghreb!)
      b.box(-3.5, 0.94, -1.2, 4.8, 2.65, 4.8, stone);
      b.box(-3.5, 3.59, -1.2, 5.0, 0.35, 5.0, stoneDark);
      // Tall cylindrical Ribat spiral watchtower & corner bastions
      b.box(-4.8, 3.59, -2.5, 1.55, 3.45, 1.55, stone);
      b.box(-4.8, 7.04, -2.5, 1.75, 0.35, 1.75, stoneDark);
      b.box(-1.8, 0.94, 0.8, 1.4, 3.0, 1.4, stoneDark);
      for (const mx of [-5.2, -3.9, -2.6]) {
        b.box(mx, 3.94, 1.05, 0.48, 0.38, 0.35, stone);
      }
      // RIGHT: Gleaming Marble & Golden-Domed Bourguiba Mausoleum!
      b.box(3.1, 0.94, -1.2, 4.6, 2.45, 4.2, marble);
      b.box(3.1, 3.39, -1.2, 4.8, 0.35, 4.4, greenTile); // emerald glazed tile trim
      b.box(3.1, 1.15, 0.94, 1.25, 1.5, 0.16, greenTile); // arched mausoleum portal
      // Radiant Central Golden Cupola & twin flanking green cupolas
      b.box(3.1, 3.74, -1.2, 2.25, 1.35, 2.25, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(3.1, 5.09, -1.2, 1.35, 0.72, 1.35, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(3.1, 5.81, -1.2, 0.22, 0.8, 0.22, 0xfef08a);
      // Twin slender octagonal white marble minarets flanking the mausoleum
      for (const mx of [1.1, 5.1]) {
        b.box(mx, 0.94, 0.8, 0.82, 5.8, 0.82, marble);
        b.box(mx, 6.74, 0.8, 0.98, 0.32, 0.98, greenTile);
        b.box(mx, 7.06, 0.8, 0.62, 0.95, 0.62, goldBright, { emissive: 0xd97706, emissiveIntensity: 0.35 });
        b.box(mx, 8.01, 0.8, 0.18, 0.55, 0.18, 0xfef08a);
      }
      // Palm-lined walkway bridging the ancient sea fortress and the mausoleum
      b.box(0.0, 0.94, 1.2, 0.28, 1.65, 0.28, 0x78350f);
      b.box(0.0, 2.59, 1.2, 1.25, 0.55, 1.25, 0x16a34a);
      return true;
    }

    case 'tn7kerkouane': {
      // Windswept Cap Bon turquoise sea cliff & UNESCO Punic Carthaginian town of Kerkouane
      b.box(0, 0, 0, 13.0, 0.42, 11.6, 0x0284c7, { emissive: 0x06b6d4, emissiveIntensity: 0.18, opacity: 0.92 });
      const cliff = 0xc9a97c;
      const punic = 0xdcc39b;
      const punicDark = 0xb89c72;
      const terracotta = 0xc2410c;
      const pinkPlaster = 0xf472b6;
      // Sunlit Cap Bon wildflower cliff headland overlooking the Strait of Sicily
      b.box(-0.6, 0.42, -1.2, 11.2, 1.35, 8.0, cliff);
      b.box(-0.6, 1.77, -1.2, 10.4, 0.32, 7.2, 0x65a30d);
      // Excavated pure Carthaginian-Punic courtyard house walls (unaltered by Romans!)
      b.box(-2.4, 2.09, -1.6, 5.2, 0.18, 4.6, 0xe7d9be); // paved Punic courtyard floor
      b.box(-4.9, 2.09, -1.6, 0.45, 1.35, 4.6, punic);
      b.box(-2.4, 2.09, -3.8, 5.2, 1.55, 0.45, punic);
      b.box(0.1, 2.09, -1.6, 0.45, 1.25, 4.6, punicDark);
      b.box(-3.6, 2.09, 0.6, 2.6, 1.05, 0.45, punic);
      // Iconic red-terracotta Sign of Tanit mosaic embedded in the Punic courtyard floor!
      b.box(-2.4, 2.25, -1.5, 1.2, 0.12, 1.1, terracotta, { emissive: 0x9a3412, emissiveIntensity: 0.25 }); // triangle base
      b.box(-2.4, 2.28, -2.15, 1.45, 0.12, 0.24, 0xfef3c7); // outstretched arms bar
      b.box(-2.4, 2.28, -2.55, 0.55, 0.12, 0.55, terracotta, { emissive: 0x9a3412, emissiveIntensity: 0.25 }); // sacred Tanit disc head
      // Famous 2,300-year-old pink-plaster seated Punic hip-bath!
      b.box(-0.8, 2.09, -2.6, 1.15, 0.68, 1.05, pinkPlaster);
      b.box(-0.8, 2.6, -2.6, 0.72, 0.22, 0.68, 0xfbcfe8);
      // Adjacent Punic sanctuary pillars & stepped limestone street on right cliff
      b.box(2.4, 2.09, -1.8, 3.4, 0.35, 3.6, punicDark);
      for (const px of [1.4, 2.4, 3.4]) {
        b.box(px, 2.44, -2.6, 0.42, 1.85, 0.42, punic);
      }
      b.box(2.4, 2.44, -0.8, 1.15, 0.9, 1.15, punic); // sacred altar base
      // Coastal Cap Bon wildflower & olive scrub clusters + turquoise wave foam
      for (const [fx, fz, col] of [[-4.4, 1.6, 0xfacc15], [3.6, 1.4, 0xf43f5e], [1.0, 1.8, 0xa855f7]] as [number, number, number][]) {
        b.box(fx, 2.09, fz, 0.65, 0.35, 0.65, col);
      }
      b.box(-0.4, 0.44, 3.1, 10.6, 0.16, 0.55, 0xe0f2fe, { opacity: 0.78 });
      return true;
    }

    default:
      return false;
  }
}

function stoneLightOr(base: number): number {
  return base === 0xe2cfb2 ? 0xf5efe0 : base;
}

if (import.meta.hot) {
  import.meta.hot.accept(() => {
    window.location.reload();
  });
}
