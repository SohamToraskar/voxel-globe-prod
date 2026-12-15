import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 8 — Senegal (8), Nigeria (8), Iraq (8), Kyrgyzstan (8) = 32 models
export function buildDeepStep8WestAfAsiaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇸🇳 SENEGAL (8)
    // ==========================================
    case 'sn8capskirring': {
      // Sparkling turquoise Casamance Atlantic surf & curving golden coconut palm strand
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x06b6d4, { emissive: 0x0284c7, emissiveIntensity: 0.16, opacity: 0.9 });
      // White Atlantic surf foam line
      b.box(0, 0.42, 1.3, 12.6, 0.16, 0.7, 0xe0f2fe, { opacity: 0.8 });
      // Sunlit golden Cap Skirring sand crescent & lush tropical verge
      b.box(0, 0.42, -1.6, 12.6, 0.4, 5.8, 0xfde68a);
      b.box(0, 0.82, -3.6, 12.2, 0.45, 2.8, 0x16a34a);
      // Towering leaning coconut palms with coconut clusters
      const palms: [number, number, number][] = [
        [-4.6, -2.6, 3.1], [-2.2, -3.4, 3.6], [0.8, -3.2, 3.3],
        [3.6, -2.8, 3.5], [5.0, -1.4, 2.8], [-4.8, -0.4, 2.7],
      ];
      for (const [px, pz, h] of palms) {
        b.box(px, 0.82, pz, 0.34, h * 0.55, 0.34, 0x78350f);
        b.box(px + 0.18, 0.82 + h * 0.55, pz + 0.18, 0.3, h * 0.45, 0.3, 0x92400e);
        const topY = 0.82 + h;
        b.box(px + 0.25, topY, pz + 0.25, 2.1, 0.45, 2.1, 0x15803d);
        b.box(px + 0.25, topY + 0.45, pz + 0.25, 1.35, 0.35, 1.35, 0x22c55e);
        b.box(px + 0.42, topY - 0.25, pz + 0.42, 0.35, 0.32, 0.35, 0x713f12); // coconuts
      }
      // Traditional circular Diola thatched beach paillotes
      for (const [hx, hz] of [[-1.6, -1.5], [2.4, -1.4]] as [number, number][]) {
        b.box(hx, 0.82, hz, 1.75, 1.05, 1.75, 0xf5efe0);
        b.box(hx, 1.87, hz, 2.25, 0.45, 2.25, 0xc29b61);
        b.box(hx, 2.32, hz, 1.55, 0.45, 1.55, 0xa16207);
        b.box(hx, 2.77, hz, 0.75, 0.38, 0.75, 0x854d0e);
      }
      // Vibrant hand-painted Senegalese wooden fishing pirogues resting on sand & surf
      const boats: [number, number, number, number][] = [
        [-2.8, 0.82, 0.6, 0xef4444],
        [0.4, 0.82, 0.9, 0x16a34a],
        [3.4, 0.44, 3.2, 0xeab308],
      ];
      for (const [bx, by, bz, stripe] of boats) {
        b.box(bx, by, bz, 2.4, 0.42, 0.72, 0x1d4ed8);
        b.box(bx, by + 0.28, bz, 2.1, 0.18, 0.76, stripe);
        b.box(bx - 1.25, by + 0.24, bz, 0.38, 0.45, 0.28, 0xfacc15); // tall carved prow
      }
      return true;
    }

    case 'sn8niokolokoba': {
      // Golden Sudano-Guinean savanna & winding emerald upper Gambia River
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xc9a35b);
      // Winding upper Gambia River bend slicing diagonally across the reserve
      b.box(-2.4, 0.36, -3.2, 6.2, 0.18, 2.6, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.18, opacity: 0.92 });
      b.box(1.4, 0.36, -0.4, 3.6, 0.18, 4.4, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.18, opacity: 0.92 });
      b.box(3.2, 0.36, 3.0, 5.2, 0.18, 2.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.18, opacity: 0.92 });
      // Reddish laterite river cliff outcrop on left-front overlooking the water
      b.box(-3.2, 0.45, 1.8, 5.4, 1.35, 4.8, 0xa15532);
      b.box(-3.4, 1.8, 1.6, 4.4, 0.55, 3.8, 0xc27849);
      // Iconic West African Lion (male with golden-amber mane) & Lioness surveying the river!
      // Male Lion
      b.box(-2.6, 2.35, 2.0, 1.35, 0.72, 0.65, 0xd97706); // body
      b.box(-1.85, 2.52, 2.0, 0.65, 0.85, 0.82, 0x92400e); // thick mane
      b.box(-1.55, 2.68, 2.0, 0.42, 0.42, 0.48, 0xeab308); // head
      // Lioness beside him
      b.box(-4.2, 2.35, 1.1, 1.2, 0.62, 0.56, 0xeab308);
      b.box(-3.5, 2.65, 1.1, 0.42, 0.4, 0.44, 0xf59e0b);
      // Basking dark-grey hippopotamus partly submerged in the Gambia River
      b.box(1.6, 0.42, 0.4, 1.45, 0.65, 0.85, 0x57534e);
      b.box(2.35, 0.62, 0.4, 0.55, 0.45, 0.62, 0x44403c);
      // Lush emerald gallery forest lining the far Gambia riverbank + flat-topped savanna acacia
      for (const [tx, tz, h] of [[-4.8, -4.2, 2.4], [-1.6, -4.6, 2.8], [3.8, -3.6, 2.6], [5.0, -1.2, 2.2], [-4.6, 3.8, 2.1]] as [number, number, number][]) {
        b.box(tx, 0.45, tz, 0.36, h, 0.36, 0x5c3a21);
        b.box(tx, 0.45 + h, tz, 2.35, 0.65, 2.35, 0x15803d);
        b.box(tx, 0.45 + h + 0.65, tz, 1.55, 0.45, 1.55, 0x16a34a);
      }
      // Umbrella acacia shading the lion outcrop
      b.box(-4.6, 2.35, 2.4, 0.3, 1.85, 0.3, 0x5c3a21);
      b.box(-4.4, 4.2, 2.4, 2.85, 0.45, 2.4, 0x4d7c0f);
      return true;
    }

    case 'sn8bandia': {
      // Sun-baked ochre Petite Côte savanna & Bandia watering hole
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0xd4a359);
      b.box(3.4, 0.38, 2.8, 3.8, 0.16, 3.0, 0x0ea5e9, { opacity: 0.86 });
      const bark = 0x8b6f5c;
      const barkDark = 0x6b5344;
      const leaf = 0x4d7c0f;
      const leafBright = 0x65a30d;
      // LEFT: Colossal Millennial "Griot Baobab" with massive swollen trunk & hollow tomb niche!
      b.box(-2.6, 0.45, -1.2, 3.1, 1.8, 3.1, bark);
      b.box(-2.6, 2.25, -1.2, 2.65, 2.15, 2.65, barkDark);
      b.box(-2.6, 0.65, 0.38, 0.85, 1.35, 0.16, 0x292524); // sacred hollow entrance
      // Gnarled root-like baobab crown branches & leafy puffs
      b.box(-2.6, 4.4, -1.2, 4.6, 0.75, 4.2, bark);
      b.box(-4.2, 5.15, -1.4, 2.2, 0.95, 2.2, leaf);
      b.box(-1.0, 5.15, -1.0, 2.4, 1.05, 2.2, leafBright);
      b.box(-2.6, 5.6, -2.4, 2.6, 0.95, 2.1, leaf);
      b.box(-2.6, 6.0, -0.6, 2.0, 0.85, 1.8, leafBright);
      // Secondary smaller baobab in back-right
      b.box(3.8, 0.45, -3.2, 1.95, 3.1, 1.95, bark);
      b.box(3.8, 3.55, -3.2, 3.3, 0.9, 3.1, leaf);
      // FOREGROUND: Two unmistakable tall spotted Bandia Giraffes browsing beside the baobab!
      const buildGiraffe = (gx: number, gz: number, scale: number) => {
        const coat = 0xf59e0b;
        const spot = 0x78350f;
        // Four slender legs
        b.box(gx - 0.35 * scale, 0.45, gz - 0.2 * scale, 0.22 * scale, 1.55 * scale, 0.22 * scale, coat);
        b.box(gx + 0.35 * scale, 0.45, gz - 0.2 * scale, 0.22 * scale, 1.55 * scale, 0.22 * scale, coat);
        b.box(gx - 0.35 * scale, 0.45, gz + 0.2 * scale, 0.22 * scale, 1.55 * scale, 0.22 * scale, coat);
        b.box(gx + 0.35 * scale, 0.45, gz + 0.2 * scale, 0.22 * scale, 1.55 * scale, 0.22 * scale, coat);
        // Sloping body with dark chestnut patches
        b.box(gx, 0.45 + 1.55 * scale, gz, 1.15 * scale, 0.72 * scale, 0.65 * scale, coat);
        b.box(gx, 0.45 + 1.75 * scale, gz + 0.34 * scale, 0.36 * scale, 0.32 * scale, 0.08, spot);
        // Soaring slender neck & ossicone horns
        b.box(gx - 0.42 * scale, 0.45 + 2.2 * scale, gz, 0.36 * scale, 2.15 * scale, 0.36 * scale, coat);
        b.box(gx - 0.42 * scale, 0.45 + 3.0 * scale, gz + 0.2 * scale, 0.24 * scale, 0.32 * scale, 0.08, spot);
        b.box(gx - 0.62 * scale, 0.45 + 4.25 * scale, gz, 0.68 * scale, 0.38 * scale, 0.36 * scale, coat);
        b.box(gx - 0.42 * scale, 0.45 + 4.63 * scale, gz, 0.16 * scale, 0.28 * scale, 0.28 * scale, spot);
      };
      buildGiraffe(1.4, 1.0, 1.0);
      buildGiraffe(3.6, -0.4, 0.82);
      // Grazing dark grey rhino near rear-left scrub
      b.box(-3.6, 0.45, 3.2, 1.55, 0.85, 0.8, 0x57534e);
      b.box(-2.75, 0.85, 3.2, 0.42, 0.42, 0.22, 0xd6d3d1); // horn
      return true;
    }

    case 'sn8mamelles': {
      // Atlantic waves washing Africa's westernmost Cap-Vert basalt headland
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0369a1, { emissive: 0x0284c7, emissiveIntensity: 0.16, opacity: 0.92 });
      const basalt = 0x57534e;
      const white = 0xf8fafc;
      const red = 0xdc2626;
      const green = 0x15803d;
      const gold = 0xf59e0b;
      // LEFT: Volcanic Mamelles Basalt Hill crowned by the 1864 Striped Lighthouse!
      b.box(-3.1, 0.42, -0.2, 5.4, 1.95, 6.2, basalt);
      b.box(-3.1, 2.37, -0.2, 4.2, 1.35, 4.8, 0x4d7c0f);
      // Keeper's coastal terrace & red-and-white striped beacon tower
      b.box(-3.1, 3.72, -0.2, 2.8, 0.95, 2.2, white);
      b.box(-3.1, 4.67, -0.2, 1.45, 1.05, 1.45, white);
      b.box(-3.1, 5.72, -0.2, 1.35, 0.85, 1.35, red);
      b.box(-3.1, 6.57, -0.2, 1.25, 0.85, 1.25, white);
      b.box(-3.1, 7.42, -0.2, 1.15, 0.75, 1.15, red);
      b.box(-3.1, 8.17, -0.2, 1.4, 0.28, 1.4, 0x1e293b); // gallery deck
      b.box(-3.1, 8.45, -0.2, 0.95, 0.95, 0.95, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.95 }); // bright beacon!
      b.box(-3.1, 9.4, -0.2, 1.1, 0.45, 1.1, red); // red lantern dome
      // RIGHT: Dakar Grand Mosque marble platform, green-tiled arches & 67 m square Moroccan minaret
      b.box(2.8, 0.42, -0.6, 5.8, 0.9, 6.8, 0xe7e5e4);
      b.box(2.8, 1.32, -1.6, 5.0, 2.45, 3.8, white);
      b.box(2.8, 3.77, -1.6, 5.2, 0.42, 4.0, green); // emerald glazed Moroccan eaves
      for (const ax of [1.4, 2.8, 4.2]) {
        b.box(ax, 1.45, 0.34, 0.72, 1.45, 0.16, 0x1e293b);
      }
      // Soaring 67 m square Grand Mosque Minaret with intricate zellige trim
      b.box(4.4, 1.32, 1.4, 1.55, 6.4, 1.55, white);
      b.box(4.4, 6.2, 1.4, 1.68, 0.55, 1.68, green);
      b.box(4.4, 7.72, 1.4, 1.72, 0.35, 1.72, 0xd6cfc2);
      b.box(4.4, 8.07, 1.4, 0.95, 1.15, 0.95, white);
      b.box(4.4, 9.22, 1.4, 0.85, 0.45, 0.85, green);
      b.box(4.4, 9.67, 1.4, 0.22, 0.75, 0.22, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      return true;
    }

    case 'sn8touba': {
      // Grand marble esplanade of the Holy City of Touba
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0xe7e5e4);
      const marble = 0xf8fafc;
      const cream = 0xfef3c7;
      const emerald = 0x15803d;
      const emeraldBright = 0x22c55e;
      const gold = 0xf59e0b;
      // Monumental pillared marble sanctuary
      b.box(0, 0.45, -0.4, 9.4, 2.75, 7.8, marble);
      b.box(0, 3.2, -0.4, 9.6, 0.38, 8.0, cream);
      // Arched Moorish-Senegalese entrance portals along the front facade
      for (const ax of [-3.0, -1.5, 0, 1.5, 3.0]) {
        b.box(ax, 0.65, 3.55, 0.85, 1.85, 0.18, 0x1e293b);
        b.box(ax, 2.55, 3.55, 0.95, 0.3, 0.16, emerald);
      }
      // Five luminous emerald domes crowning the sanctuary!
      const domes: [number, number, number][] = [
        [0, 0.4, 2.5], [-2.8, -2.0, 1.65], [2.8, -2.0, 1.65], [-2.8, 1.6, 1.65], [2.8, 1.6, 1.65],
      ];
      for (const [dx, dz, dw] of domes) {
        b.box(dx, 3.58, dz, dw, dw * 0.52, dw, emerald, { emissive: 0x166534, emissiveIntensity: 0.22 });
        b.box(dx, 3.58 + dw * 0.52, dz, dw * 0.62, dw * 0.36, dw * 0.62, emeraldBright);
        b.box(dx, 3.58 + dw * 0.88, dz, 0.2, 0.55, 0.2, gold);
      }
      // Four graceful corner minarets
      for (const [mx, mz] of [[-4.4, -4.0], [4.4, -4.0], [-4.4, 3.2], [4.4, 3.2]] as [number, number][]) {
        b.box(mx, 0.45, mz, 1.15, 6.4, 1.15, marble);
        b.box(mx, 6.85, mz, 1.32, 0.32, 1.32, emerald);
        b.box(mx, 7.17, mz, 0.85, 0.85, 0.85, emeraldBright);
        b.box(mx, 8.02, mz, 0.2, 0.65, 0.2, gold);
      }
      // CENTERPIECE: Soaring 87 m Tiered "Lamp Fall" Central Minaret!
      b.box(0, 3.58, -2.1, 2.1, 3.1, 2.1, marble);
      b.box(0, 6.68, -2.1, 2.3, 0.36, 2.3, emerald);
      b.box(0, 7.04, -2.1, 1.65, 2.4, 1.65, cream);
      b.box(0, 9.44, -2.1, 1.85, 0.34, 1.85, emerald);
      b.box(0, 9.78, -2.1, 1.15, 1.45, 1.15, emeraldBright, { emissive: 0x16a34a, emissiveIntensity: 0.3 });
      b.box(0, 11.23, -2.1, 0.26, 1.05, 0.26, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      return true;
    }

    case 'sn8dindefelo': {
      // Lush Kédougou gallery forest floor & emerald plunge basin
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x14532d);
      const cliff = 0x57534e;
      const cliffWarm = 0x78716c;
      const moss = 0x15803d;
      const water = 0xe0f2fe;
      // Dramatic horseshoe 100 m Fouta Djallon sandstone escarpment
      b.box(0, 0.45, -3.4, 11.4, 8.2, 3.6, cliff);
      b.box(-4.6, 0.45, 0.2, 2.8, 6.8, 5.2, cliffWarm);
      b.box(4.6, 0.45, 0.2, 2.8, 6.4, 5.2, cliffWarm);
      // Mossy sandstone ledges & hanging jungle vines on cliff face
      b.box(-2.8, 5.4, -1.5, 2.4, 2.2, 0.35, moss);
      b.box(2.9, 4.6, -1.5, 2.2, 2.8, 0.35, 0x166534);
      b.box(0, 8.65, -3.4, 11.2, 0.65, 3.4, 0x16a34a); // lush plateau forest rim
      // Soaring 100 m vertical silver-white waterfall plunging straight down the sheer cliff!
      b.box(0, 0.85, -1.45, 1.55, 7.9, 0.6, water, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(0, 8.65, -2.6, 1.9, 0.35, 2.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.25 }); // upper river feed
      // Mist spray cloud & sparkling emerald rainforest plunge pool
      b.box(0, 0.45, 1.8, 6.4, 0.32, 5.4, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.28, opacity: 0.9 });
      b.box(0, 0.77, -0.6, 2.8, 0.85, 1.5, 0xf0f9ff, { opacity: 0.72 }); // mist plume
      // Towering gallery forest trees framing the gorge
      for (const [tx, ty, tz] of [[-4.2, 0.45, 3.6], [4.2, 0.45, 3.4], [-3.8, 8.8, -3.2], [3.6, 8.8, -3.2]] as [number, number, number][]) {
        b.box(tx, ty, tz, 0.38, 1.8, 0.38, 0x5c3a21);
        b.box(tx, ty + 1.8, tz, 1.95, 1.25, 1.95, 0x15803d);
      }
      return true;
    }

    case 'sn8bassari': {
      // Emerald Kédougou hillside sculpted into stepped UNESCO dry-stone Bassari terraces!
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x3f6212);
      const grass1 = 0x4d7c0f;
      const grass2 = 0x65a30d;
      const dryStone = 0x78716c;
      const mudWall = 0xb45309;
      const thatch = 0xd97706;
      const thatchDark = 0x92400e;
      // Ascending contoured agricultural terraces held by dry-stone retaining walls
      b.box(0, 0.45, -0.4, 11.2, 0.95, 9.2, dryStone);
      b.box(0, 1.4, -0.6, 10.6, 0.25, 8.6, grass1);
      b.box(0, 1.65, -0.8, 8.8, 1.05, 7.0, dryStone);
      b.box(0, 2.7, -1.0, 8.2, 0.25, 6.4, grass2);
      b.box(0, 2.95, -1.2, 6.6, 1.1, 5.2, dryStone);
      b.box(0, 4.05, -1.2, 6.2, 0.28, 4.8, grass1);
      // Winding stone mountain footpath climbing up the front terraces
      b.box(0.4, 0.45, 4.4, 1.35, 0.95, 1.0, 0xa8a29e);
      b.box(0.8, 1.65, 3.0, 1.35, 1.05, 1.0, 0xa8a29e);
      b.box(0.2, 2.95, 1.7, 1.35, 1.1, 1.0, 0xa8a29e);
      // Hilltop cluster of traditional Bassari & Bedik round earthen huts with conical straw roofs!
      const huts: [number, number, number][] = [
        [-1.6, 4.33, -1.6], [1.4, 4.33, -1.8], [0.2, 4.33, -0.2], [-1.8, 4.33, 0.2],
      ];
      for (const [hx, hy, hz] of huts) {
        b.box(hx, hy, hz, 1.55, 1.15, 1.55, mudWall);
        b.box(hx, hy + 0.15, hz + 0.8, 0.45, 0.72, 0.12, 0x292524);
        b.box(hx, hy + 1.15, hz, 2.05, 0.48, 2.05, thatch);
        b.box(hx, hy + 1.63, hz, 1.35, 0.52, 1.35, thatchDark);
        b.box(hx, hy + 2.15, hz, 0.65, 0.48, 0.65, thatch);
      }
      // Sacred village baobab tree crowning the ridge crest
      b.box(2.4, 4.33, -0.6, 0.85, 2.1, 0.85, 0x78716c);
      b.box(2.4, 6.43, -0.6, 2.3, 1.15, 2.1, 0x15803d);
      return true;
    }

    case 'sn8popenguine': {
      // Deep Atlantic sapphire bay washing Cap de Naze coastal chalk cliffs
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.16, opacity: 0.92 });
      const chalk = 0xf5f0e1;
      const chalkBand = 0xe7d7b9;
      const cliffScrub = 0x3f6212;
      // Layered luminous cream-white Cap de Naze chalk cliffs plunging to golden cove sand
      b.box(-1.2, 0.42, -1.8, 10.2, 2.1, 6.4, chalkBand);
      b.box(-1.6, 2.52, -2.0, 9.2, 2.2, 5.4, chalk);
      b.box(-2.0, 4.72, -2.4, 8.0, 0.75, 4.4, cliffScrub);
      // Warm sandy Popenguine cove beach & gentle surf foam
      b.box(1.8, 0.42, 2.2, 7.6, 0.28, 2.2, 0xfde68a);
      b.box(0.4, 0.44, 3.6, 9.8, 0.16, 0.6, 0xe0f2fe, { opacity: 0.8 });
      // Whitewashed coastal Basilica of Our Lady of Deliverance overlooking the bay
      b.box(1.8, 5.47, -2.2, 3.2, 1.75, 2.4, 0xf8fafc);
      b.box(1.8, 7.22, -2.2, 3.5, 0.45, 2.7, 0xc2410c); // terracotta roof
      b.box(0.4, 5.47, -1.2, 0.95, 2.85, 0.95, 0xf8fafc); // white bell tower
      b.box(0.4, 8.32, -1.2, 0.75, 0.55, 0.75, 0xc2410c);
      // Restored women-planted acacia scrub & soaring white migratory seabirds!
      for (const [tx, tz] of [[-4.6, -2.2], [-2.8, -3.4], [-3.6, -0.8]] as [number, number][]) {
        b.box(tx, 5.47, tz, 0.3, 1.0, 0.3, 0x5c3a21);
        b.box(tx, 6.47, tz, 1.5, 0.6, 1.5, 0x15803d);
      }
      // Gliding white voxel seabirds above the cliff updrafts
      for (const [bx, by, bz] of [[-3.4, 7.8, 0.8], [-1.0, 8.6, 1.6], [3.6, 7.4, 1.2], [4.6, 6.5, -0.4]] as [number, number, number][]) {
        b.box(bx, by, bz, 0.95, 0.14, 0.25, 0xf8fafc);
        b.box(bx, by - 0.08, bz, 0.28, 0.22, 0.55, 0xf1f5f9);
      }
      return true;
    }

    // ==========================================
    // 🇳🇬 NIGERIA (8)
    // ==========================================
    case 'ng8abuja': {
      // Ceremonial Abuja plaza backdropped by the colossal Precambrian granite Aso Rock!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0xd6d3d1);
      const granite = 0x57534e;
      const graniteLight = 0x78716c;
      const white = 0xf8fafc;
      const gold = 0xeab308;
      const goldBright = 0xfde047;
      // REAR BACKDROP: Colossal curved 400 m Granite Monolith of Aso Rock!
      b.box(0, 0.45, -3.6, 11.6, 3.6, 3.6, granite);
      b.box(0.4, 4.05, -3.8, 9.4, 2.8, 3.0, graniteLight);
      b.box(0.6, 6.85, -4.0, 6.8, 1.85, 2.4, granite);
      b.box(0.6, 8.7, -4.1, 4.2, 0.95, 1.8, graniteLight);
      // Lush green Abuja parkland fringe at the foot of Aso Rock
      b.box(0, 0.45, -1.6, 11.8, 0.55, 1.6, 0x15803d);
      // FOREGROUND HERO: Iconic Abuja National Mosque with Radiant Golden Dome & Four Minarets!
      b.box(0, 0.45, 1.6, 7.6, 0.48, 6.6, 0xe7e5e4); // marble podium
      b.box(0, 0.93, 1.6, 5.6, 2.35, 5.0, white); // main prayer hall
      // Glowing amber-arched facade windows
      for (const wx of [-1.8, -0.6, 0.6, 1.8]) {
        b.box(wx, 1.35, 4.14, 0.62, 1.35, 0.14, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      }
      // Monumental Radiant Central Golden Dome!
      b.box(0, 3.28, 1.6, 3.6, 0.85, 3.6, white); // drum
      b.box(0, 4.13, 1.6, 3.1, 1.45, 3.1, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 5.58, 1.6, 2.1, 0.95, 2.1, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(0, 6.53, 1.6, 0.24, 1.05, 0.24, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.7 });
      // Four soaring slender 120 m Abuja Minarets with golden spire caps
      for (const [mx, mz] of [[-3.3, -0.8], [3.3, -0.8], [-3.3, 4.0], [3.3, 4.0]] as [number, number][]) {
        b.box(mx, 0.93, mz, 0.78, 5.6, 0.78, white);
        b.box(mx, 6.53, mz, 0.96, 0.28, 0.96, gold);
        b.box(mx, 6.81, mz, 0.56, 1.25, 0.56, goldBright, { emissive: 0xd97706, emissiveIntensity: 0.4 });
        b.box(mx, 8.06, mz, 0.18, 0.65, 0.18, 0xfef08a);
      }
      return true;
    }

    case 'ng8erinijesha': {
      // Lush Osun State rainforest valley & 7-tier cascading Olumirin Waterfalls!
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x14532d);
      const rock = 0x57534e;
      const mossRock = 0x3f6212;
      const water = 0xe0f2fe;
      const pool = 0x06b6d4;
      // Ascending stepped quartzite escarpment (7 visible cascading waterfall tiers!)
      const tiers = [
        { z: -4.2, y: 0.45, h: 7.4, d: 2.2, w: 10.6 },
        { z: -2.7, y: 0.45, h: 6.1, d: 1.5, w: 9.8 },
        { z: -1.6, y: 0.45, h: 4.9, d: 1.3, w: 9.2 },
        { z: -0.5, y: 0.45, h: 3.7, d: 1.2, w: 8.6 },
        { z: 0.5, y: 0.45, h: 2.5, d: 1.1, w: 8.0 },
        { z: 1.4, y: 0.45, h: 1.45, d: 1.0, w: 7.4 },
      ];
      for (let i = 0; i < tiers.length; i++) {
        const t = tiers[i];
        b.box(0, t.y, t.z, t.w, t.h, t.d, i % 2 === 0 ? rock : 0x44403c);
        b.box(0, t.y + t.h, t.z, t.w * 0.96, 0.2, t.d * 0.92, mossRock);
        // Sparkling waterfall curtain spilling over each tier!
        const wx = (i % 2 === 0 ? -0.3 : 0.35);
        b.box(wx, t.y + t.h - 1.25, t.z + t.d * 0.52, 2.4 + i * 0.22, 1.35, 0.42, water, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      }
      // Stone climber staircase ascending the left flank of Olumirin
      for (let s = 0; s < 6; s++) {
        b.box(-4.2, 0.45 + s * 1.15, 2.2 - s * 1.1, 1.1, 1.15, 1.0, 0xa8a29e);
      }
      // Broad lower turquoise amphitheater plunge pool & mist spray
      b.box(0.4, 0.45, 3.6, 7.2, 0.28, 3.4, pool, { emissive: 0x0284c7, emissiveIntensity: 0.25, opacity: 0.9 });
      b.box(0.2, 0.72, 2.2, 3.4, 0.65, 1.1, 0xf0f9ff, { opacity: 0.72 });
      // Dense tropical rainforest canopy trees flanking the falls
      for (const [tx, ty, tz] of [[-4.8, 0.45, 4.2], [4.8, 0.45, 3.6], [4.5, 4.2, -1.0], [-4.2, 7.9, -4.2], [4.0, 7.9, -4.2]] as [number, number, number][]) {
        b.box(tx, ty, tz, 0.38, 1.75, 0.38, 0x5c3a21);
        b.box(tx, ty + 1.75, tz, 2.05, 1.25, 2.05, 0x15803d);
      }
      return true;
    }

    case 'ng8sukur': {
      // Mandara Mountain granite plateau & Africa's first UNESCO Cultural Landscape (Sukur)
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x857458);
      const granite = 0x78716c;
      const graniteLight = 0xa8a29e;
      const graniteDark = 0x57534e;
      const terraceSoil = 0x92784e;
      const thatch = 0xd97706;
      // Stepped hand-laid dry-stone granite agricultural terraces climbing the mountain
      b.box(0, 0.45, -0.6, 11.4, 1.15, 8.8, graniteDark);
      b.box(0, 1.6, -0.8, 10.8, 0.25, 8.2, terraceSoil);
      b.box(0, 1.85, -1.2, 9.2, 1.25, 7.0, granite);
      b.box(0, 3.1, -1.4, 8.6, 0.25, 6.4, terraceSoil);
      b.box(0, 3.35, -1.8, 7.2, 1.2, 5.2, graniteDark);
      b.box(0, 4.55, -1.8, 6.8, 0.25, 4.8, 0xb8a381);
      // Iconic 5.7 m wide Paved Granite Ceremonial Causeway climbing boldly up to the Palace!
      b.box(0.2, 0.45, 4.3, 2.2, 1.18, 1.6, graniteLight);
      b.box(0.2, 1.85, 2.8, 2.1, 1.28, 1.6, graniteLight);
      b.box(0.2, 3.35, 1.3, 2.0, 1.25, 1.6, graniteLight);
      // Monumental dry-stone walled Palace of the Hidi crowning the hilltop!
      b.box(0, 4.8, -3.7, 5.8, 1.55, 0.75, granite); // rear palace wall
      b.box(-2.8, 4.8, -1.8, 0.75, 1.55, 3.8, granite);
      b.box(2.8, 4.8, -1.8, 0.75, 1.55, 3.8, granite);
      b.box(-1.6, 4.8, 0.1, 2.2, 1.65, 0.8, graniteLight); // grand megalithic entrance gateway
      b.box(1.8, 4.8, 0.1, 2.2, 1.65, 0.8, graniteLight);
      // Circular stone-and-thatch royal chambers inside the Hidi's compound
      for (const [hx, hz, s] of [[-1.1, -2.0, 1.55], [1.2, -2.2, 1.45], [0.2, -1.0, 1.25]] as [number, number, number][]) {
        b.box(hx, 4.8, hz, s, 1.25, s, graniteLight);
        b.box(hx, 6.05, hz, s * 1.28, 0.55, s * 1.28, thatch);
        b.box(hx, 6.6, hz, s * 0.72, 0.45, s * 0.72, 0x92400e);
      }
      // Traditional glowing Mandara iron-smelting clay furnace on right terrace
      b.box(3.8, 3.35, 1.0, 0.95, 1.35, 0.95, 0x9a3412);
      b.box(3.8, 4.7, 1.0, 0.48, 0.45, 0.48, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.75 });
      return true;
    }

    case 'ng8kano': {
      // Sun-warmed Sahelian plaza of historic Kano City Walls & Gidan Rumfa Emir's Palace
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xd6b07c);
      const adobe = 0xc26d3a;
      const adobeDark = 0x9a4d22;
      const cream = 0xfef3c7;
      const crimson = 0xb91c1c;
      const teal = 0x0f766e;
      // Monumental ancient Kano Tubali Mud City Ramparts flanking the royal gate
      b.box(-4.2, 0.45, 1.6, 4.0, 3.2, 2.0, adobe);
      b.box(4.2, 0.45, 1.6, 4.0, 3.2, 2.0, adobe);
      // Iconic Kofar Kudu Ornate Sculpted Hausa Royal Gate!
      b.box(-1.65, 0.45, 1.6, 1.45, 4.35, 2.35, adobeDark);
      b.box(1.65, 0.45, 1.6, 1.45, 4.35, 2.35, adobeDark);
      b.box(0, 3.35, 1.6, 4.8, 1.65, 2.35, adobe);
      // Signature sculpted Hausa geometric relief bands & vibrant Durbar colors
      b.box(0, 4.15, 2.82, 4.6, 0.45, 0.14, cream);
      b.box(0, 3.55, 2.82, 4.4, 0.38, 0.14, crimson);
      b.box(-1.65, 2.2, 2.82, 0.95, 1.15, 0.14, teal);
      b.box(1.65, 2.2, 2.82, 0.95, 1.15, 0.14, teal);
      // Iconic tapered conical Hausa mud pinnacles (zankwaye) crowning the walls & gate!
      for (const px of [-5.6, -4.2, -2.8, -1.7, 0, 1.7, 2.8, 4.2, 5.6]) {
        const baseY = Math.abs(px) <= 1.8 ? 5.0 : 3.65;
        b.box(px, baseY, 1.8, 0.55, 0.85, 0.55, cream);
        b.box(px, baseY + 0.85, 1.8, 0.3, 0.65, 0.3, adobeDark);
      }
      // REAR: 15th-Century Gidan Rumfa Emir's Palace facade with ceremonial Durbar arches
      b.box(0, 0.45, -2.6, 8.6, 3.85, 3.8, 0xd97706);
      b.box(0, 4.3, -2.6, 8.8, 0.45, 4.0, cream);
      for (const ax of [-2.4, 0, 2.4]) {
        b.box(ax, 0.75, -0.66, 1.1, 2.1, 0.16, 0x292524);
      }
      for (const px of [-3.6, -1.8, 0, 1.8, 3.6]) {
        b.box(px, 4.75, -0.9, 0.55, 0.95, 0.55, crimson);
      }
      return true;
    }

    case 'ng8ikogosi': {
      // Lush forested Ekiti State valley hosting Nigeria's Warm & Cold Meeting Springs!
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x166534);
      const rock = 0x57534e;
      // Twin mossy rocky hillsides cradling the opposing thermal and cold sources
      b.box(-3.8, 0.45, -2.6, 4.8, 3.1, 4.8, rock);
      b.box(-3.8, 3.55, -2.6, 4.4, 0.55, 4.2, 0x15803d);
      b.box(3.8, 0.45, -2.6, 4.8, 2.8, 4.8, 0x44403c);
      b.box(3.8, 3.25, -2.6, 4.4, 0.55, 4.2, 0x15803d);
      // LEFT STREAM: Glowing steaming 70 °C Warm Geothermal Spring (warm amber-coral glow!)
      b.box(-2.4, 0.42, -0.4, 1.75, 0.34, 3.8, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.55, opacity: 0.9 });
      b.box(-1.3, 0.42, 1.6, 1.75, 0.34, 2.2, 0xfb923c, { emissive: 0xea580c, emissiveIntensity: 0.45, opacity: 0.9 });
      // Rising translucent white geothermal steam puffs hovering above the warm spring!
      for (const [sx, sy, sz] of [[-2.6, 1.15, -0.8], [-2.2, 1.85, -0.2], [-1.6, 1.35, 0.8], [-1.4, 2.15, 1.2]] as [number, number, number][]) {
        b.box(sx, sy, sz, 0.85, 0.55, 0.85, 0xf8fafc, { opacity: 0.55 });
      }
      // RIGHT STREAM: Crisp crystalline Cold Freshwater Spring (bright azure-cyan!)
      b.box(2.4, 0.42, -0.4, 1.75, 0.34, 3.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35, opacity: 0.92 });
      b.box(1.3, 0.42, 1.6, 1.75, 0.34, 2.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.32, opacity: 0.92 });
      // FRONT CONFLUENCE BASIN: Warm & Cold meeting side-by-side at soothing 37 °C!
      b.box(0, 0.42, 3.6, 5.2, 0.34, 2.8, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.3, opacity: 0.9 });
      // Rustic timber rainforest boardwalk & gazebo deck bridging the confluence
      b.box(0, 1.05, 1.5, 8.6, 0.24, 1.1, 0x92400e);
      b.box(0, 1.55, 1.0, 8.6, 0.16, 0.14, 0xb45309); // handrail
      for (const px of [-3.6, -1.2, 1.2, 3.6]) {
        b.box(px, 0.45, 1.5, 0.24, 0.65, 0.24, 0x78350f);
      }
      // Rainforest palms & ferns surrounding the springs
      for (const [tx, ty, tz] of [[-4.6, 4.1, -3.2], [4.6, 3.8, -3.0], [-4.8, 0.45, 3.4], [4.8, 0.45, 3.2]] as [number, number, number][]) {
        b.box(tx, ty, tz, 0.32, 1.85, 0.32, 0x5c3a21);
        b.box(tx, ty + 1.85, tz, 1.95, 0.95, 1.95, 0x22c55e);
      }
      return true;
    }

    case 'ng8aficanopy': {
      // Lush Cross River montane rainforest floor & misty brook
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x14532d);
      b.box(0, 0.38, 1.2, 11.6, 0.16, 1.4, 0x0ea5e9, { opacity: 0.85 });
      const trunk = 0x5c3a21;
      const canopy1 = 0x15803d;
      const canopy2 = 0x16a34a;
      const wood = 0xb45309;
      const rope = 0xd6d3d1;
      // Four colossal Cross River emergent rainforest trees supporting elevated timber platforms!
      const towers: [number, number, number][] = [
        [-4.2, -2.4, 5.4],
        [-0.8, 2.4, 4.8],
        [2.6, -2.2, 5.6],
        [4.8, 2.2, 4.4],
      ];
      for (const [tx, tz, h] of towers) {
        b.box(tx, 0.45, tz, 0.85, h, 0.85, trunk); // massive buttressed trunk
        b.box(tx, 0.45 + h, tz, 2.9, 1.35, 2.9, canopy1);
        b.box(tx, 0.45 + h + 1.35, tz, 2.0, 0.95, 2.0, canopy2);
        // Wooden observation treehouse deck encircling each giant trunk at canopy level!
        b.box(tx, 0.45 + h - 0.85, tz, 1.95, 0.25, 1.95, wood);
        b.box(tx, 0.45 + h - 0.2, tz, 2.05, 0.14, 2.05, 0xd97706); // safety rail
      }
      // Iconic 400 m Suspended Cable-and-Plank Canopy Walkway Bridges spanning between tree platforms!
      const buildSpan = (x1: number, y1: number, z1: number, x2: number, y2: number, z2: number) => {
        const segs = 9;
        for (let i = 1; i < segs; i++) {
          const t = i / segs;
          const sag = Math.sin(t * Math.PI) * 0.55;
          const x = x1 + (x2 - x1) * t;
          const y = y1 + (y2 - y1) * t - sag;
          const z = z1 + (z2 - z1) * t;
          b.box(x, y, z, 0.65, 0.18, 0.65, wood); // plank deck
          b.box(x, y + 0.55, z, 0.42, 0.1, 0.68, rope); // suspension cable line
        }
      };
      buildSpan(-4.2, 5.0, -2.4, -0.8, 4.4, 2.4);
      buildSpan(-0.8, 4.4, 2.4, 2.6, 5.2, -2.2);
      buildSpan(2.6, 5.2, -2.2, 4.8, 4.0, 2.2);
      // Endangered dark-brown Cross River Drill Monkeys perched on lower mossy boughs!
      for (const [mx, my, mz] of [[-2.6, 2.1, -0.6], [1.4, 1.9, 0.6], [3.6, 1.8, -0.8]] as [number, number, number][]) {
        b.box(mx, 0.45, mz, 0.32, my - 0.45, 0.32, trunk);
        b.box(mx, my, mz, 1.15, 0.45, 1.15, 0x166534);
        b.box(mx, my + 0.45, mz, 0.45, 0.48, 0.38, 0x292524); // drill monkey silhouette
      }
      return true;
    }

    case 'ng8badagry': {
      // Tranquil Badagry Lagoon in rear, Gberefu Island golden sandbar, Atlantic surf in front!
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.16, opacity: 0.92 });
      // Calm emerald-teal Badagry Lagoon along the rear
      b.box(0, 0.36, -4.2, 12.6, 0.16, 2.6, 0x0d9488, { opacity: 0.9 });
      // Golden Gberefu Island coastal sandbar & heritage footpath
      b.box(0, 0.42, 0.1, 12.6, 0.45, 5.4, 0xfde68a);
      b.box(0, 0.87, 0.1, 2.4, 0.14, 5.2, 0xd6cfc2); // solemn heritage walk
      // Atlantic white surf rolling along the front beach
      b.box(0, 0.44, 3.3, 12.6, 0.16, 0.65, 0xe0f2fe, { opacity: 0.82 });
      // CENTERPIECE: Monumental Twin-Pillar "Point of No Return" Coastal Arch!
      const pillar = 0xf8fafc;
      const ochre = 0xd97706;
      const baseStone = 0x78716c;
      b.box(0, 0.87, 1.2, 5.2, 0.45, 2.2, baseStone);
      // Twin tapering white-and-ochre memorial pillars
      b.box(-1.65, 1.32, 1.2, 1.05, 4.6, 1.05, pillar);
      b.box(1.65, 1.32, 1.2, 1.05, 4.6, 1.05, pillar);
      b.box(-1.65, 3.2, 1.2, 1.15, 0.42, 1.15, ochre);
      b.box(1.65, 3.2, 1.2, 1.15, 0.42, 1.15, ochre);
      // Iconic curving twin-arch lintel facing the Atlantic horizon
      b.box(0, 5.75, 1.2, 4.6, 0.72, 1.05, pillar);
      b.box(0, 6.47, 1.2, 3.6, 0.42, 0.85, ochre);
      // Historic 1845 First Storey Building miniature tribute on rear-left shore
      b.box(-4.2, 0.87, -1.2, 2.6, 1.95, 2.0, 0xf5f5f4);
      b.box(-4.2, 2.82, -1.2, 2.9, 0.42, 2.3, 0xb91c1c);
      // Swaying Atlantic coconut palms & lagoon ferry canoe
      for (const [px, pz] of [[4.2, -1.4], [4.8, 0.8], [-4.8, 1.4]] as [number, number][]) {
        b.box(px, 0.87, pz, 0.3, 2.3, 0.3, 0x78350f);
        b.box(px, 3.17, pz, 1.8, 0.55, 1.8, 0x15803d);
      }
      b.box(2.4, 0.52, -4.1, 2.1, 0.35, 0.65, 0x92400e); // wooden lagoon ferry boat
      return true;
    }

    case 'ng8gurara': {
      // Sweeping 200 m wide Niger State granite cataract of Gurara Falls!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.18, opacity: 0.92 });
      const granite = 0x44403c;
      const graniteLight = 0x57534e;
      const water = 0xf0f9ff;
      const river = 0x0ea5e9;
      // Wide upper Gurara River plateau & sculpted dark granite horse-shoe lip spanning full width!
      b.box(0, 0.45, -3.2, 12.6, 3.4, 4.4, granite);
      b.box(0, 3.85, -3.4, 10.6, 0.28, 3.8, river, { emissive: 0x0284c7, emissiveIntensity: 0.25, opacity: 0.92 });
      // Stepped mid-face granite shelves breaking the broad waterfall into roaring multi-channel curtains!
      b.box(-3.6, 0.45, -0.8, 2.2, 2.1, 1.6, graniteLight);
      b.box(0.4, 0.45, -0.8, 1.6, 1.65, 1.5, graniteLight);
      b.box(3.8, 0.45, -0.8, 2.0, 2.2, 1.6, graniteLight);
      // Broad 200 m roaring white water curtains cascading across the entire width!
      const curtains: [number, number, number][] = [
        [-4.8, 1.65, 3.3], [-2.0, 2.35, 3.4], [1.8, 2.55, 3.4], [4.9, 1.55, 3.3],
      ];
      for (const [cx, cw, ch] of curtains) {
        b.box(cx, 0.65, -0.75, cw, ch, 0.65, water, { emissive: 0xbae6fd, emissiveIntensity: 0.42 });
      }
      // Swirling misty foam apron & rainbow-lit spray cloud in the lower basin
      b.box(0, 0.55, 0.5, 11.2, 0.72, 1.75, 0xe0f2fe, { opacity: 0.78 });
      // Sculpted granite picnic boulders emerging from the lower turquoise river
      b.box(-3.8, 0.45, 3.4, 2.1, 0.95, 1.8, graniteLight);
      b.box(3.4, 0.45, 3.6, 2.4, 0.85, 1.6, granite);
      // Lush Niger State gallery savanna forest along both upper flanks
      for (const [tx, tz] of [[-5.6, -3.8], [-5.2, -1.8], [5.6, -3.6], [5.2, -1.8]] as [number, number][]) {
        b.box(tx, 3.85, tz, 0.38, 1.5, 0.38, 0x5c3a21);
        b.box(tx, 5.35, tz, 1.95, 1.15, 1.95, 0x15803d);
      }
      return true;
    }

    // ==========================================
    // 🇮🇶 IRAQ (8)
    // ==========================================
    case 'iq8mutanabbi': {
      // Historic Tigris riverbank, 1233 Mustansiriya Madrasah & Al-Mutanabbi bookstalls!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xd6c7ad);
      // Shimmering Tigris River along the right-rear margin
      b.box(4.8, 0.36, 0, 3.0, 0.18, 11.2, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.18, opacity: 0.9 });
      const brick = 0xc9934c;
      const brickLight = 0xe5be7a;
      const brickDark = 0x9a6b2f;
      const turquoise = 0x0ea5e9;
      // LEFT-REAR: Monumental 2-story Abbasid Carved-Brick Mustansiriya Madrasah (1233 CE)!
      b.box(-1.8, 0.45, -2.0, 8.2, 3.45, 5.4, brick);
      b.box(-1.8, 3.9, -2.0, 8.4, 0.35, 5.6, brickDark);
      // Central sunlit Abbasid courtyard & turquoise calligraphic frieze band
      b.box(-1.8, 3.15, 0.74, 8.25, 0.42, 0.14, turquoise, { emissive: 0x0284c7, emissiveIntensity: 0.28 });
      // Soaring central Abbasid pointed iwan portal
      b.box(-1.8, 0.45, 0.72, 2.35, 3.95, 0.85, brickLight);
      b.box(-1.8, 0.55, 1.16, 1.35, 2.55, 0.16, 0x1c1917);
      // Two-tiered scholar arcade arches flanking the iwan
      for (const ax of [-4.6, -3.5, -0.1, 1.0]) {
        b.box(ax, 0.65, 0.74, 0.68, 1.05, 0.14, 0x292524);
        b.box(ax, 2.0, 0.74, 0.68, 0.95, 0.14, 0x292524);
      }
      // FRONT PROMENADE: Vibrant Al-Mutanabbi Street open-air bookstalls & canopies!
      const stallColors = [0xdc2626, 0x2563eb, 0x16a34a, 0xd97706];
      const stallXs = [-4.6, -2.6, -0.6, 1.4];
      for (let i = 0; i < stallXs.length; i++) {
        const sx = stallXs[i];
        b.box(sx, 0.45, 3.2, 1.55, 0.65, 1.35, 0x78350f); // wooden book table
        b.box(sx, 1.1, 3.2, 1.35, 0.35, 1.05, 0xfef3c7); // stacks of books
        b.box(sx, 1.95, 3.2, 1.65, 0.25, 1.45, stallColors[i]); // colorful street awning
        b.box(sx - 0.65, 0.45, 3.2, 0.12, 1.55, 0.12, 0x44403c);
        b.box(sx + 0.65, 0.45, 3.2, 0.12, 1.55, 0.12, 0x44403c);
      }
      // Iconic Bronze Statue of Poet Al-Mutanabbi overlooking the Tigris
      b.box(2.8, 0.45, 2.6, 1.15, 1.05, 1.15, 0xe7e5e4);
      b.box(2.8, 1.5, 2.6, 0.55, 1.45, 0.55, 0x57534e);
      return true;
    }

    case 'iq8hatra': {
      // Sun-bleached Jezira desert sand cradling UNESCO Hatra's 30 m Sun-Temple Iwans!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xd9b882);
      const stone = 0xd6b888;
      const stoneLight = 0xece0c5;
      const stoneDark = 0xb39362;
      const shadow = 0x1c1917;
      // Sacred Temenos limestone terrace podium
      b.box(0, 0.45, -0.6, 11.4, 0.72, 7.6, stoneDark);
      // Monumental Great Shamash Temple Triple Barrel-Vaulted Iwans!
      // Four massive limestone piers creating three soaring desert vaulted arches
      b.box(-4.4, 1.17, -1.4, 1.65, 5.4, 4.6, stone);
      b.box(-1.55, 1.17, -1.4, 1.65, 6.2, 4.8, stoneLight);
      b.box(1.55, 1.17, -1.4, 1.65, 6.2, 4.8, stoneLight);
      b.box(4.4, 1.17, -1.4, 1.65, 5.4, 4.6, stone);
      // Deep shadowed vaulted rear sanctuary walls
      b.box(0, 1.17, -3.4, 10.2, 5.6, 0.85, stoneDark);
      b.box(0, 1.25, -2.9, 1.85, 4.4, 0.2, shadow);
      b.box(-3.0, 1.25, -2.9, 1.35, 3.6, 0.2, shadow);
      b.box(3.0, 1.25, -2.9, 1.35, 3.6, 0.2, shadow);
      // Towering Barrel-Vaulted Crowns & Carved Parthian-Roman Entablature!
      b.box(0, 6.2, -1.4, 4.9, 1.45, 4.8, stoneLight); // central colossal iwan vault
      b.box(0, 7.65, -1.4, 3.8, 0.65, 4.6, stone);
      b.box(-3.0, 5.4, -1.4, 2.9, 1.15, 4.6, stone); // left flanking iwan vault
      b.box(3.0, 5.4, -1.4, 2.9, 1.15, 4.6, stone); // right flanking iwan vault
      // Engaged Greco-Roman pilasters & carved sun-mask relief medallions across the front
      for (const px of [-4.4, -1.55, 1.55, 4.4]) {
        b.box(px, 1.17, 1.05, 0.48, 5.2, 0.42, stoneLight);
        b.box(px, 6.37, 1.05, 0.72, 0.35, 0.56, 0xf5efe0);
      }
      // Fallen ancient carved limestone column drums resting on the sunlit desert forecourt
      b.box(-2.6, 0.45, 3.2, 1.35, 0.55, 0.65, stoneLight);
      b.box(2.4, 0.45, 3.6, 1.15, 0.5, 0.65, stone);
      return true;
    }

    case 'iq8najaf': {
      // Sunlit Najaf plateau & glorious turquoise-and-gold Holy Shrine of Imam Ali!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xd6cfc2);
      const cobalt = 0x1d4ed8;
      const turquoise = 0x0ea5e9;
      const cream = 0xf5efe0;
      const gold = 0xeab308;
      const goldBright = 0xfde047;
      // Outer two-story cobalt-and-turquoise tiled perimeter courtyard (Sahn)
      b.box(0, 0.45, -4.4, 11.4, 2.55, 1.25, cream);
      b.box(0, 2.55, -3.72, 11.2, 0.45, 0.16, turquoise, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      b.box(-5.1, 0.45, 0, 1.25, 2.55, 8.2, cream);
      b.box(5.1, 0.45, 0, 1.25, 2.55, 8.2, cream);
      // Grand front Clock-Tower Entrance Gate on the outer courtyard
      b.box(0, 0.45, 4.4, 11.4, 2.25, 1.15, cobalt);
      b.box(0, 0.45, 4.4, 2.6, 3.45, 1.35, turquoise);
      b.box(0, 0.65, 5.1, 1.25, 1.75, 0.16, 0x1e293b);
      b.box(0, 3.9, 4.4, 1.15, 0.95, 1.15, gold); // illuminated clock turret
      // Inner marble courtyard pavement
      b.box(0, 0.45, 0, 8.8, 0.28, 7.6, 0xf8fafc);
      // CENTERPIECE: Inner Sanctuary with Golden Iwan, 7,777-Brick Golden Dome & Twin Gilded Minarets!
      b.box(0, 0.73, -0.6, 5.6, 2.85, 4.8, cobalt);
      b.box(0, 0.73, 1.85, 2.55, 3.65, 0.75, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 }); // Golden Iwan
      b.box(0, 0.95, 2.25, 1.35, 2.25, 0.14, 0x1e293b);
      // Radiant Central Golden Dome (7,777 gold bricks!)
      b.box(0, 3.58, -0.6, 3.3, 1.15, 3.3, turquoise); // calligraphy drum
      b.box(0, 4.73, -0.6, 3.1, 1.65, 3.1, gold, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      b.box(0, 6.38, -0.6, 2.1, 1.15, 2.1, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0, 7.53, -0.6, 0.26, 1.15, 0.26, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.8 });
      // Twin 35 m Gilded Minarets framing the Golden Iwan
      for (const mx of [-2.4, 2.4]) {
        b.box(mx, 0.73, 1.6, 0.92, 5.8, 0.92, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
        b.box(mx, 6.53, 1.6, 1.15, 0.35, 1.15, turquoise);
        b.box(mx, 6.88, 1.6, 0.68, 1.15, 0.68, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
        b.box(mx, 8.03, 1.6, 0.18, 0.65, 0.18, 0xfef08a);
      }
      return true;
    }

    case 'iq8karbala': {
      // Illuminated dusk white-marble Bayn al-Haramayn esplanade & Twin Golden Shrines of Karbala!
      b.box(0, 0, 0, 13.2, 0.45, 11.6, 0xe7e5e4);
      const marble = 0xf8fafc;
      const gold = 0xeab308;
      const goldBright = 0xfde047;
      const cobalt = 0x1d4ed8;
      const turquoise = 0x0ea5e9;
      // Glowing white-marble Bayn al-Haramayn central promenade between the two sanctuaries
      b.box(0, 0.45, 0, 4.2, 0.16, 10.6, marble, { emissive: 0xfef3c7, emissiveIntensity: 0.14 });
      // Graceful rows of Karbala date palms & glowing warm plaza lanterns along the esplanade
      for (const pz of [-3.4, -1.1, 1.2, 3.5]) {
        for (const px of [-1.45, 1.45]) {
          b.box(px, 0.61, pz, 0.24, 1.65, 0.24, 0x78350f);
          b.box(px, 2.26, pz, 1.1, 0.45, 1.1, 0x15803d);
        }
        b.box(0, 0.61, pz, 0.18, 1.05, 0.18, 0x44403c);
        b.box(0, 1.66, pz, 0.35, 0.35, 0.35, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      }
      // Helper to build each Golden Sanctuary (Left: Imam Husayn, Right: Al-Abbas)
      const buildShrine = (sx: number, accent: number) => {
        b.box(sx, 0.45, 0, 4.1, 2.55, 7.4, cobalt);
        b.box(sx, 3.0, 0, 4.2, 0.35, 7.6, accent, { emissive: accent, emissiveIntensity: 0.25 });
        // Radiant central golden cupola
        b.box(sx, 3.35, 0, 2.5, 0.95, 2.5, turquoise);
        b.box(sx, 4.3, 0, 2.35, 1.45, 2.35, gold, { emissive: 0xd97706, emissiveIntensity: 0.52 });
        b.box(sx, 5.75, 0, 1.5, 0.9, 1.5, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
        b.box(sx, 6.65, 0, 0.22, 0.95, 0.22, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.8 });
        // Twin soaring golden minarets facing the promenade
        for (const mz of [-2.2, 2.2]) {
          b.box(sx, 0.45, mz, 0.82, 5.9, 0.82, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
          b.box(sx, 6.35, mz, 1.02, 0.32, 1.02, accent);
          b.box(sx, 6.67, mz, 0.6, 0.95, 0.6, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
          b.box(sx, 7.62, mz, 0.16, 0.55, 0.16, 0xfef08a);
        }
      };
      buildShrine(-4.35, 0xef4444); // Imam Husayn Shrine (with iconic crimson glow accent)
      buildShrine(4.35, 0x0ea5e9);  // Al-Abbas Shrine (with turquoise accent)
      return true;
    }

    case 'iq8mosulhadba': {
      // Reborn Mosul Old City plaza overlooking the Tigris River & restored Al-Hadba Minaret!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xd6cfc2);
      // Winding Tigris River along the front-right edge
      b.box(3.8, 0.36, 2.6, 5.4, 0.18, 6.0, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.18, opacity: 0.92 });
      const brick = 0xc9934c;
      const brickLight = 0xe7cfa9;
      const brickDark = 0x9a6b2f;
      const limestone = 0xe7e5e4;
      const greenDome = 0x15803d;
      // LEFT-CENTER HERO: Restored 45 m Cylindrical Zengid Al-Hadba Minaret!
      // Carved square Mosul plinth base
      b.box(-2.8, 0.45, -0.4, 3.1, 2.55, 3.1, brickDark);
      b.box(-2.8, 1.4, 1.18, 1.9, 1.25, 0.14, brickLight); // ornamental carved relief panel
      // Seven alternating Zengid geometric decorative brick cylinder bands!
      const bands = [brick, brickLight, brickDark, brick, brickLight, brickDark, brick];
      for (let i = 0; i < bands.length; i++) {
        const w = 2.15 - i * 0.08;
        const y = 3.0 + i * 0.85;
        b.box(-2.8, y, -0.4, w, 0.85, w, bands[i]);
      }
      // Upper gallery & small whitewashed cupola crowning Al-Hadba
      b.box(-2.8, 8.95, -0.4, 1.8, 0.35, 1.8, brickLight);
      b.box(-2.8, 9.3, -0.4, 1.25, 0.95, 1.25, limestone);
      b.box(-2.8, 10.25, -0.4, 0.78, 0.45, 0.78, 0xf8fafc);
      // RIGHT-REAR: Restored Great Mosque of al-Nuri prayer hall with ribbed green dome
      b.box(2.2, 0.45, -2.4, 6.2, 2.65, 4.4, limestone);
      for (const ax of [0.2, 1.5, 2.8, 4.1]) {
        b.box(ax, 0.65, -0.16, 0.78, 1.55, 0.16, 0x1e293b);
      }
      b.box(2.2, 3.1, -2.4, 2.4, 1.15, 2.4, greenDome);
      b.box(2.2, 4.25, -2.4, 1.45, 0.65, 1.45, 0x22c55e);
      b.box(2.2, 4.9, -2.4, 0.2, 0.55, 0.2, 0xf59e0b);
      // Historic Tigris stone embankment & palm tree
      b.box(0.4, 0.45, 3.2, 2.8, 0.45, 3.8, 0xb8a381);
      b.box(-0.2, 0.9, 3.8, 0.28, 1.9, 0.28, 0x78350f);
      b.box(-0.2, 2.8, 3.8, 1.45, 0.55, 1.45, 0x16a34a);
      return true;
    }

    case 'iq8rawanduz': {
      // Dramatic 300 m sheer limestone Zagros canyon of Rawanduz Gorge & Hamilton Road!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x0284c7, { emissive: 0x06b6d4, emissiveIntensity: 0.22, opacity: 0.92 });
      const rock = 0x78716c;
      const rockLight = 0xa8a29e;
      const rockWarm = 0xb59b7c;
      const asphalt = 0x334155;
      // Towering sheer V-shaped Kurdistan canyon cliffs left and right!
      b.box(-4.2, 0.45, -0.4, 4.4, 7.2, 10.6, rock);
      b.box(-4.8, 7.65, -0.8, 3.2, 1.45, 8.8, rockLight);
      b.box(4.2, 0.45, -0.4, 4.4, 6.8, 10.6, rockWarm);
      b.box(4.8, 7.25, -1.0, 3.2, 1.65, 8.2, rockLight);
      // Iconic cliff-carved 1932 Hamilton Road ledge hugging the left sheer precipice!
      b.box(-1.6, 2.8, -0.6, 1.45, 0.45, 9.8, asphalt);
      b.box(-0.92, 3.25, -0.6, 0.16, 0.35, 9.6, 0xfef08a); // roadside stone parapet
      // Dramatic arched Kurdistan stone gorge bridge spanning the turquoise torrent!
      b.box(0, 2.8, 1.4, 4.8, 0.42, 1.45, rockLight);
      b.box(-1.6, 0.45, 1.4, 1.15, 2.35, 1.35, rock);
      b.box(1.6, 0.45, 1.4, 1.15, 2.35, 1.35, rock);
      b.box(0, 3.22, 1.4, 4.6, 0.14, 1.15, asphalt);
      // Sparkling Gali Ali Beg / Bekhal mountain waterfall plunging down the right canyon wall!
      b.box(2.05, 0.65, -2.6, 1.35, 5.6, 0.55, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(1.6, 0.55, -2.2, 2.2, 0.65, 1.4, 0xf0f9ff, { opacity: 0.72 });
      // White foaming rapids churning through the narrow gorge floor
      b.box(0, 0.45, 3.8, 1.6, 0.16, 2.4, 0xe0f2fe, { opacity: 0.78 });
      // Kurdish walnut & oak groves clinging to the upper canyon ledges
      for (const [tx, ty, tz] of [[-4.4, 9.1, -2.0], [4.4, 8.9, -2.4], [-3.2, 7.65, 3.4], [3.2, 7.25, 3.0]] as [number, number, number][]) {
        b.box(tx, ty, tz, 0.34, 1.1, 0.34, 0x5c3a21);
        b.box(tx, ty + 1.1, tz, 1.65, 0.95, 1.65, 0x15803d);
      }
      return true;
    }

    case 'iq8amadiya': {
      // Misty green Duhok alpine valley & the breathtaking sky-island Mesa Citadel of Amadiya!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x3f6212);
      const cliff = 0xa8a29e;
      const cliffDark = 0x78716c;
      const stone = 0xe7d9be;
      const ochre = 0xc9a36a;
      // Sloped emerald foothills rising up to the vertical cliff pedestal
      b.box(0, 0.45, -0.2, 11.4, 1.25, 9.8, 0x4d7c0f);
      // Iconic Sheer Flat-Topped 1,400 m Limestone Mesa!
      b.box(0, 1.7, -0.2, 8.8, 3.25, 7.2, cliffDark);
      b.box(0, 3.6, -0.2, 9.0, 1.45, 7.4, cliff); // crisp sheer upper rim
      b.box(0, 5.05, -0.2, 8.6, 0.25, 7.0, 0xd6cfc2); // compact ancient plateau top
      // Rock-cut switchback stair & medieval Bahdinan Gate climbing the front precipice!
      b.box(0.8, 1.7, 3.7, 1.45, 1.65, 0.85, cliff);
      b.box(0.0, 3.35, 3.7, 1.65, 1.85, 0.85, stone);
      b.box(0.0, 3.6, 4.16, 0.72, 1.15, 0.14, 0x1c1917); // arched Bahdinan Gate
      // Tightly clustered 5,000-year-old stone Kurdish mesa-top houses hugging the cliff edge!
      const houses: [number, number, number, number][] = [
        [-2.8, -2.0, 1.9, 1.45], [-0.4, -2.2, 2.1, 1.65], [2.4, -1.8, 2.0, 1.35],
        [-3.0, 0.4, 1.8, 1.25], [-0.8, 0.8, 1.9, 1.45], [2.2, 0.6, 1.85, 1.35],
        [-1.8, 2.2, 1.65, 1.15], [1.6, 2.1, 1.65, 1.2],
      ];
      for (const [hx, hz, hw, hh] of houses) {
        b.box(hx, 5.3, hz, hw, hh, 1.65, (hx + hz) % 2 === 0 ? stone : ochre);
        b.box(hx, 5.3 + hh, hz, hw * 0.92, 0.18, 1.55, 0xb8a381);
      }
      // Celebrated 15th-century 30 m Carved Stone Minaret of Amadiya rising above the mesa!
      b.box(0.4, 5.3, -0.4, 1.05, 3.6, 1.05, 0xece0c5);
      b.box(0.4, 8.9, -0.4, 1.25, 0.3, 1.25, 0xc29b61);
      b.box(0.4, 9.2, -0.4, 0.68, 0.95, 0.68, 0xf8fafc);
      return true;
    }

    case 'iq8dukan': {
      // Sculpted Zagros Mountain ridges cradling emerald Lake Dukan & 116 m curved concrete Arch Dam!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.24, opacity: 0.92 });
      const ridge1 = 0x65a30d;
      const ridge2 = 0x857458;
      const rock = 0x78716c;
      const concrete = 0xe2e8f0;
      const concreteDark = 0xcbd5e1;
      // Undulating oak-dotted Zagros foothills framing the emerald fjord reservoir
      b.box(-4.6, 0.45, -2.4, 3.8, 3.2, 6.4, ridge2);
      b.box(-4.8, 3.65, -2.8, 2.8, 1.55, 4.6, ridge1);
      b.box(4.6, 0.45, -2.4, 3.8, 3.4, 6.4, ridge2);
      b.box(4.8, 3.85, -2.8, 2.8, 1.75, 4.6, ridge1);
      b.box(0, 0.45, -4.6, 7.4, 2.55, 2.2, 0x4d7c0f);
      // Narrow lower Little Zab granite gorge walls flanking the arch dam
      b.box(-3.8, 0.45, 2.6, 4.6, 3.2, 4.4, rock);
      b.box(3.8, 0.45, 2.6, 4.6, 3.2, 4.4, rock);
      // CENTERPIECE: Sweeping Curved 116.5 m Concrete Dukan Arch Dam!
      b.box(-1.4, 0.45, 1.6, 1.5, 3.35, 0.85, concrete);
      b.box(0, 0.45, 1.25, 1.65, 3.35, 0.85, concreteDark);
      b.box(1.4, 0.45, 1.6, 1.5, 3.35, 0.85, concrete);
      // Dam crest roadway & sparkling hydroelectric spillway discharge into the lower river
      b.box(0, 3.8, 1.45, 4.8, 0.25, 0.95, 0x475569);
      b.box(0, 0.55, 2.1, 1.25, 2.45, 0.48, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(0, 0.45, 3.8, 2.8, 0.24, 3.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.22, opacity: 0.9 });
      // Wooden Sulaymaniyah pleasure boat gliding across calm Lake Dukan
      b.box(-0.6, 0.55, -1.6, 1.75, 0.35, 0.68, 0xf8fafc);
      b.box(-0.6, 0.9, -1.6, 0.85, 0.35, 0.52, 0x0284c7);
      return true;
    }

    // ==========================================
    // 🇰🇬 KYRGYZSTAN (8)
    // ==========================================
    case 'kg8sulaimantoo': {
      // 3,000-year-old Osh Fergana Valley city rim cradling UNESCO Sacred Five-Peak Sulaiman-Too!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xc9b38c);
      const rock = 0xb8a381;
      const rockLight = 0xd6c7ad;
      const rockDark = 0x8c7b60;
      const white = 0xf8fafc;
      // Iconic Five-Peaked Jagged Limestone Massif stretching across the center!
      const fivePeaks: [number, number, number, number, number][] = [
        [-4.4, -0.6, 2.4, 3.4, 3.2],
        [-2.2, -0.4, 2.6, 4.8, 3.6],
        [0.0, -0.2, 2.8, 5.8, 3.8],
        [2.2, -0.4, 2.6, 5.2, 3.6],
        [4.3, -0.6, 2.4, 3.8, 3.2],
      ];
      for (let i = 0; i < fivePeaks.length; i++) {
        const [px, pz, pw, ph, pd] = fivePeaks[i];
        b.box(px, 0.45, pz, pw, ph * 0.62, pd, i % 2 === 0 ? rock : rockDark);
        b.box(px, 0.45 + ph * 0.62, pz, pw * 0.68, ph * 0.38, pd * 0.68, rockLight);
      }
      // Sacred Sulaiman-Too cave museum entrance carved into central peak face
      b.box(0.0, 2.2, 1.72, 1.25, 1.35, 0.2, 0x1c1917);
      b.box(0.0, 3.55, 1.72, 1.45, 0.28, 0.25, 0x92400e);
      // Zig-zag white stone Silk Road pilgrimage stairway climbing the right slope
      for (let s = 0; s < 5; s++) {
        b.box(1.4 + s * 0.22, 0.45 + s * 0.95, 2.4 - s * 0.45, 0.85, 0.95, 0.72, 0xe7e5e4);
      }
      // CROWNING JEWEL: 1510 CE White-Domed Prayer Pavilion of Mughal founder Babur!
      b.box(2.2, 5.65, -0.4, 1.85, 1.25, 1.65, white);
      b.box(2.2, 5.85, 0.45, 0.68, 0.85, 0.14, 0x1e293b);
      b.box(2.2, 6.9, -0.4, 1.35, 0.75, 1.35, white);
      b.box(2.2, 7.65, -0.4, 0.2, 0.55, 0.2, 0xf59e0b);
      // Leafy Osh bazaar trees & low Fergana courtyard roofs along the front edge
      for (const [ox, oz] of [[-4.4, 3.4], [-2.2, 3.6], [3.6, 3.4]] as [number, number][]) {
        b.box(ox, 0.45, oz, 1.55, 0.75, 1.35, 0xe7e5e4);
        b.box(ox, 1.2, oz, 1.65, 0.25, 1.45, 0x0284c7);
      }
      for (const [tx, tz] of [[-3.4, 3.8], [0.4, 4.0], [4.8, 2.8]] as [number, number][]) {
        b.box(tx, 0.45, tz, 0.26, 1.15, 0.26, 0x5c3a21);
        b.box(tx, 1.6, tz, 1.25, 0.95, 1.25, 0x15803d);
      }
      return true;
    }

    case 'kg8jetioguz': {
      // Verdant Issyk-Kul alpine pasture & blazing crimson Seven Bulls sandstone cliffs!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x3f6212);
      // Sparkling mountain stream curving across the green alpine meadow
      b.box(0, 0.38, 2.2, 12.6, 0.16, 1.35, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.2, opacity: 0.9 });
      const red1 = 0xb91c1c;
      const red2 = 0xdc2626;
      const ochreRed = 0xc2410c;
      // REAR ROW: The Iconic "Seven Bulls" (Jeti-Ögüz) Blazing Crimson Sandstone Cliff Fins!
      const bullXs = [-5.0, -3.4, -1.8, -0.2, 1.4, 3.0, 4.6];
      const bullHs = [4.2, 5.4, 6.2, 6.8, 6.0, 5.2, 4.4];
      for (let i = 0; i < bullXs.length; i++) {
        const bx = bullXs[i];
        const bh = bullHs[i];
        b.box(bx, 0.45, -2.6, 1.45, bh * 0.68, 3.4, i % 2 === 0 ? red1 : ochreRed);
        b.box(bx, 0.45 + bh * 0.68, -2.8, 1.15, bh * 0.32, 2.4, red2);
      }
      // RIGHT-FRONT: Iconic cleft crimson "Broken Heart" monolith!
      b.box(3.8, 0.45, 0.2, 1.05, 2.95, 1.45, red2);
      b.box(5.0, 0.45, 0.2, 1.05, 2.8, 1.45, red1);
      b.box(4.4, 0.45, 0.2, 1.5, 1.1, 1.25, ochreRed);
      // Tall dark Tien-Shan spruce spires contrasting starkly against the red cliffs!
      for (const [tx, tz] of [[-4.8, 0.6], [-2.4, -0.2], [1.4, -0.2], [5.4, -1.8], [-5.4, -4.4]] as [number, number][]) {
        b.box(tx, 0.45, tz, 0.28, 0.85, 0.28, 0x5c3a21);
        b.box(tx, 1.3, tz, 1.25, 1.35, 1.25, 0x14532d);
        b.box(tx, 2.65, tz, 0.82, 1.15, 0.82, 0x166534);
        b.box(tx, 3.8, tz, 0.42, 0.75, 0.42, 0x14532d);
      }
      // Traditional white felt Kyrgyz nomad yurts pitched on the front green meadow!
      for (const [yx, yz] of [[-3.2, 4.0], [-0.4, 4.2], [2.4, 4.0]] as [number, number][]) {
        b.box(yx, 0.45, yz, 1.65, 0.85, 1.65, 0xf8fafc);
        b.box(yx, 1.3, yz, 1.25, 0.52, 1.25, 0xf1f5f9);
        b.box(yx, 1.82, yz, 0.52, 0.22, 0.52, 0xdc2626); // crimson Kyrgyz tunduk crown
      }
      return true;
    }

    case 'kg8altynarashan': {
      // High-altitude emerald valley of Altyn-Arashan beneath 5,022 m snow-clad Peak Palatka!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x365314);
      const rock = 0x64748b;
      const snow = 0xf8fafc;
      const ice = 0xbae6fd;
      // REAR SKYLINE: Soaring 5,022 m Tent-Shaped Glaciated Wall of Peak Palatka!
      b.box(0, 0.45, -3.6, 11.6, 3.4, 3.8, rock);
      b.box(0, 3.85, -3.7, 9.2, 2.4, 3.2, ice);
      b.box(0, 6.25, -3.8, 6.4, 2.1, 2.4, snow);
      b.box(0, 8.35, -3.9, 3.6, 1.25, 1.6, snow); // dramatic flat-ridged "Tent Peak" summit
      // Foaming glacial Arashan River rushing down the center of the valley
      b.box(-0.6, 0.38, 1.6, 2.15, 0.18, 7.6, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.24, opacity: 0.92 });
      b.box(-0.6, 0.56, 2.4, 0.85, 0.12, 4.8, 0xe0f2fe, { opacity: 0.72 });
      // RIGHT BANK: Cozy timber log hot-spring bathhouses & steaming turquoise mineral pools!
      b.box(3.2, 0.45, 0.6, 2.4, 1.35, 1.85, 0x92400e);
      b.box(3.2, 1.8, 0.6, 2.75, 0.55, 2.15, 0x1e293b);
      b.box(3.2, 0.75, 1.56, 0.55, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Outdoor geothermal hot-spring stone pool with rising white steam voxels!
      b.box(2.6, 0.45, 3.2, 2.8, 0.42, 2.2, 0x78716c);
      b.box(2.6, 0.68, 3.2, 2.2, 0.24, 1.65, 0x2dd4bf, { emissive: 0x14b8a6, emissiveIntensity: 0.45, opacity: 0.92 });
      for (const [sx, sy, sz] of [[2.1, 1.2, 3.0], [2.8, 1.75, 3.3], [3.1, 1.3, 2.9]] as [number, number, number][]) {
        b.box(sx, sy, sz, 0.75, 0.48, 0.75, 0xf8fafc, { opacity: 0.58 });
      }
      // Dark alpine Schrenk's spruce trees lining the valley slopes
      for (const [tx, tz] of [[-4.4, -0.4], [-3.4, 2.2], [-4.8, 3.6], [4.8, -0.8], [5.0, 2.2]] as [number, number][]) {
        b.box(tx, 0.45, tz, 0.28, 0.9, 0.28, 0x5c3a21);
        b.box(tx, 1.35, tz, 1.35, 1.55, 1.35, 0x14532d);
        b.box(tx, 2.9, tz, 0.85, 1.25, 0.85, 0x166534);
      }
      return true;
    }

    case 'kg8kelsuu': {
      // Dramatic 3,514 m luminous milky-turquoise glacial canyon fjord of Lake Kel-Suu!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.34, opacity: 0.92 });
      const cliff = 0x57534e;
      const cliffLight = 0x78716c;
      const snow = 0xf8fafc;
      // Sheer vertical cathedral-like limestone fjord walls plunging straight into the water!
      b.box(-4.2, 0.45, -0.6, 4.4, 7.2, 10.2, cliff);
      b.box(-4.8, 7.65, -1.2, 3.2, 1.4, 8.2, cliffLight);
      b.box(-4.8, 9.05, -1.4, 2.2, 0.65, 6.4, snow);
      b.box(4.2, 0.45, -0.4, 4.4, 6.8, 10.4, cliffLight);
      b.box(4.8, 7.25, -1.0, 3.2, 1.55, 8.0, cliff);
      b.box(4.8, 8.8, -1.2, 2.2, 0.72, 6.2, snow);
      // Distant dramatic snow-topped limestone spire closing the back bend of the fjord!
      b.box(0, 0.45, -4.6, 5.6, 6.4, 2.4, cliff);
      b.box(0, 6.85, -4.7, 3.8, 1.9, 1.9, snow);
      // Rock promontory jutting into the electric milky-turquoise water
      b.box(-2.2, 0.45, 1.2, 1.8, 3.2, 2.4, cliffLight);
      // Two tiny wooden excursion rowboats gliding through the breathtaking alpine fjord!
      b.box(0.4, 0.5, 2.6, 0.68, 0.32, 1.75, 0x92400e);
      b.box(0.4, 0.82, 2.6, 0.36, 0.35, 0.36, 0xef4444); // red jacket explorer
      b.box(-0.6, 0.5, -1.4, 0.62, 0.28, 1.55, 0x1d4ed8);
      b.box(-0.6, 0.78, -1.4, 0.32, 0.32, 0.32, 0xfacc15);
      return true;
    }

    case 'kg8arslanbob': {
      // Fertile Babash-Ata foothills blanketed in Arslanbob's ancient wild walnut forest & 80 m falls!
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x3f6212);
      const cliff = 0x78716c;
      const trunk = 0x5c3a21;
      // Rocky Babash-Ata cliff ridge at back-right with soaring 80 m Arslanbob Waterfall!
      b.box(2.2, 0.45, -3.4, 7.8, 6.6, 3.8, cliff);
      b.box(2.6, 7.05, -3.6, 6.4, 1.35, 2.8, 0xe2e8f0); // snow-dusted alpine rim
      b.box(3.0, 0.65, -1.4, 1.35, 6.2, 0.55, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(3.0, 0.45, 0.6, 3.8, 0.28, 3.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.22, opacity: 0.9 });
      // Cathedrals of Millennial 30 m Wild Walnut Giants (emerald, olive & golden autumn crowns)!
      const walnuts: [number, number, number, number][] = [
        [-4.2, -2.4, 2.8, 0x15803d],
        [-1.6, -1.6, 3.1, 0x16a34a],
        [-4.4, 1.2, 2.5, 0xca8a04],
        [-1.4, 2.2, 2.9, 0x15803d],
        [1.2, 2.8, 2.4, 0xd97706],
        [4.6, 2.4, 2.6, 0x4d7c0f],
      ];
      for (const [wx, wz, h, crown] of walnuts) {
        b.box(wx, 0.45, wz, 0.55, h, 0.55, trunk);
        b.box(wx, 0.45 + h, wz, 2.65, 1.45, 2.65, crown);
        b.box(wx, 0.45 + h + 1.45, wz, 1.85, 0.85, 1.85, crown === 0x15803d ? 0x22c55e : 0xeab308);
      }
      // Picturesque Arslanbob village mountain cottage & walnut harvest baskets on front-left
      b.box(-3.6, 0.45, 3.8, 2.1, 1.25, 1.65, 0xf8fafc);
      b.box(-3.6, 1.7, 3.8, 2.35, 0.45, 1.9, 0x0284c7); // iconic blue-tin mountain roof
      b.box(-1.8, 0.45, 4.2, 0.65, 0.45, 0.65, 0x92400e); // walnut harvest sack
      return true;
    }

    case 'kg8sarychelek': {
      // Crystal emerald-jade alpine bowl of Sary-Chelek ("Yellow Bowl") UNESCO Biosphere Reserve!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x059669, { emissive: 0x047857, emissiveIntensity: 0.25, opacity: 0.92 });
      const rock = 0x64748b;
      const snow = 0xf8fafc;
      // Steep amphitheater Chatkal mountain slopes cradling the 234 m deep lake
      b.box(0, 0.45, -4.2, 12.6, 4.8, 3.2, rock);
      b.box(0, 5.25, -4.4, 10.4, 1.85, 2.4, snow);
      b.box(-4.8, 0.45, -0.4, 3.2, 3.6, 8.8, 0x57534e);
      b.box(4.8, 0.45, -0.4, 3.2, 3.4, 8.8, 0x57534e);
      // Blazing autumn-gold birch & dark emerald spruce forest giving "Yellow Bowl" its name!
      const trees: [number, number, number, number][] = [
        [-4.4, 4.05, -2.4, 0xeab308], [-4.2, 4.05, 0.4, 0x14532d], [-4.6, 4.05, 2.8, 0xf59e0b],
        [4.4, 3.85, -2.2, 0xf59e0b], [4.2, 3.85, 0.6, 0x14532d], [4.6, 3.85, 2.8, 0xeab308],
        [-2.2, 5.25, -3.4, 0x166534], [2.4, 5.25, -3.4, 0xd97706],
      ];
      for (const [tx, ty, tz, col] of trees) {
        b.box(tx, ty, tz, 0.28, 0.85, 0.28, 0x5c3a21);
        b.box(tx, ty + 0.85, tz, 1.45, 1.35, 1.45, col);
        b.box(tx, ty + 2.2, tz, 0.85, 0.95, 0.85, col);
      }
      // Front rocky shoreline & rustic wooden biosphere observation pier jutting over the emerald water
      b.box(0, 0.45, 4.4, 10.6, 0.55, 2.4, 0x4d7c0f);
      b.box(0, 0.85, 2.2, 1.45, 0.24, 3.8, 0x92400e);
      b.box(0, 0.45, 0.6, 0.24, 0.45, 0.24, 0x78350f);
      b.box(0, 0.45, 2.2, 0.24, 0.45, 0.24, 0x78350f);
      return true;
    }

    case 'kg8leninpeak': {
      // Sweeping emerald Alay Valley Achik-Tash base meadows below colossal 7,134 m Lenin Peak!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x4d7c0f);
      const glacier = 0xbae6fd;
      const snow = 0xf8fafc;
      const slate = 0x64748b;
      // BACK HORIZON: Colossal Glaciated 7,134 m Snow Wall of Lenin Peak (Ibn Sina Peak)!
      b.box(0, 0.45, -3.2, 12.6, 3.2, 4.4, slate);
      b.box(0, 3.65, -3.4, 11.2, 2.4, 3.8, glacier);
      b.box(0, 6.05, -3.6, 8.8, 2.3, 3.0, snow);
      b.box(0, 8.35, -3.8, 5.4, 1.75, 2.2, snow);
      b.box(0, 10.1, -3.9, 2.6, 0.95, 1.4, snow); // soaring 7,134 m crown
      // Shimmering sky-mirroring Tulpar-Kol glacial tarns in the emerald meadow
      b.box(-3.2, 0.38, 1.2, 3.4, 0.16, 2.4, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.24, opacity: 0.92 });
      b.box(3.4, 0.38, 0.6, 2.6, 0.16, 1.9, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.24, opacity: 0.92 });
      // Traditional white felt Kyrgyz Achik-Tash Base Camp Yurts with crimson tunduk rings!
      for (const [yx, yz] of [[-1.6, 3.6], [1.4, 3.2], [3.8, 3.6]] as [number, number][]) {
        b.box(yx, 0.45, yz, 1.75, 0.9, 1.75, 0xf8fafc);
        b.box(yx, 1.35, yz, 1.35, 0.55, 1.35, 0xf1f5f9);
        b.box(yx, 1.9, yz, 0.55, 0.24, 0.55, 0xdc2626);
        b.box(yx, 0.65, yz + 0.9, 0.48, 0.68, 0.12, 0x92400e);
      }
      // Bright yellow & orange high-altitude mountaineers' expedition dome tents!
      b.box(-4.2, 0.45, 3.8, 1.05, 0.72, 1.05, 0xfacc15);
      b.box(-2.8, 0.45, 4.4, 0.95, 0.65, 0.95, 0xf97316);
      return true;
    }

    case 'kg8alatoo': {
      // Grand white-marble Ala-Too Square in Bishkek framed by the snowy Kyrgyz Ala-Too wall!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xe7e5e4);
      const marble = 0xf8fafc;
      const redFlag = 0xdc2626;
      const sunGold = 0xfacc15;
      const bronze = 0x57534e;
      // REAR SKYLINE: Jagged 4,800 m Snowy Wall of the Kyrgyz Ala-Too Mountains!
      for (const [mx, mw, mh] of [[-4.2, 4.2, 6.2], [0.0, 4.8, 7.6], [4.2, 4.2, 6.5]] as [number, number, number][]) {
        b.box(mx, 0.45, -4.4, mw, mh * 0.55, 2.4, 0x64748b);
        b.box(mx, 0.45 + mh * 0.55, -4.5, mw * 0.72, mh * 0.45, 1.9, 0xf8fafc);
      }
      // Monumental White-Marble State History Museum facade anchoring the northern plaza
      b.box(0, 0.45, -1.6, 8.8, 2.65, 2.4, marble);
      b.box(0, 3.1, -1.6, 9.0, 0.35, 2.6, 0xcbd5e1);
      for (const cx of [-3.4, -2.0, -0.6, 0.6, 2.0, 3.4]) {
        b.box(cx, 0.65, -0.35, 0.35, 2.35, 0.35, 0xe2e8f0);
      }
      // CENTERPIECE: Heroic Bronze Equestrian Statue of Epic Hero Manas on Marble Pedestal!
      b.box(-1.6, 0.45, 2.2, 2.2, 1.55, 2.2, marble);
      b.box(-1.6, 2.0, 2.2, 1.45, 1.15, 0.72, bronze); // steed Ak-Kula
      b.box(-1.6, 3.15, 2.2, 0.58, 1.05, 0.55, 0x44403c); // Hero Manas
      b.box(-0.9, 3.65, 2.2, 0.14, 1.25, 0.14, sunGold); // raised spear/banner
      // Iconic 45 m Bishkek Flagpole flying Kyrgyzstan's Crimson Sun-Tunduk Flag!
      b.box(2.2, 0.45, 1.8, 1.25, 0.65, 1.25, marble);
      b.box(2.2, 1.1, 1.8, 0.22, 6.6, 0.22, 0xcbd5e1);
      b.box(3.45, 6.15, 1.8, 2.35, 1.45, 0.14, redFlag, { emissive: 0xb91c1c, emissiveIntensity: 0.28 });
      b.box(3.45, 6.55, 1.88, 0.68, 0.68, 0.1, sunGold, { emissive: 0xeab308, emissiveIntensity: 0.45 }); // golden sun-tunduk emblem!
      // Blue dancing civic fountains flanking the marble esplanade
      b.box(-4.6, 0.45, 2.4, 2.2, 0.35, 2.6, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.24, opacity: 0.9 });
      b.box(4.6, 0.45, 2.4, 2.2, 0.35, 2.6, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.24, opacity: 0.9 });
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
