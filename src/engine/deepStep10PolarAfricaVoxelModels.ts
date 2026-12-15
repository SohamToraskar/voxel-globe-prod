import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 10 — Greenland (+8), Antarctica (+8), Angola (+8), Mozambique (+8) = 32 models
export function buildDeepStep10PolarAfricaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇬🇱 GREENLAND (+8)
    // ==========================================
    case 'gl10uummannaq': {
      // Deep Arctic fjord water & floating icebergs in foreground
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.5, 3.3, 12.2, 0.14, 4.6, 0x0ea5e9, { opacity: 0.78 });
      // Sculpted blue-white fjord icebergs drifting offshore
      b.box(-3.8, 0.58, 3.9, 1.8, 1.1, 1.4, 0xe0f2fe);
      b.box(-3.6, 1.68, 3.9, 1.0, 0.9, 0.9, 0xf8fafc);
      b.box(3.7, 0.58, 4.1, 2.0, 0.85, 1.5, 0xbae6fd);
      b.box(3.9, 1.43, 4.0, 1.1, 0.75, 0.9, 0xffffff);
      // Rocky granite island base supporting the hillside village
      b.box(0, 0.55, -1.3, 11.6, 1.3, 7.6, 0x475569);
      b.box(0, 1.85, -2.0, 10.6, 1.1, 6.2, 0x334155);
      // Iconic 1,170 m cleft twin-peaked Heart-Shaped Granite Mountain!
      const darkGranite = 0x334155;
      const midGranite = 0x475569;
      const snow = 0xf8fafc;
      // Shared lower mountain massif
      b.box(0, 2.95, -2.5, 9.4, 2.4, 4.8, midGranite);
      b.box(0, 3.1, -0.3, 6.6, 1.2, 1.2, snow);
      // Left twin lobe of the heart-shaped peak
      b.box(-2.3, 5.35, -2.5, 4.2, 2.2, 3.8, darkGranite);
      b.box(-2.5, 7.55, -2.5, 3.0, 1.9, 2.8, midGranite);
      b.box(-2.6, 9.45, -2.5, 1.8, 1.4, 1.8, darkGranite);
      b.box(-2.6, 10.85, -2.5, 1.1, 0.55, 1.1, snow);
      // Right twin lobe of the heart-shaped peak
      b.box(2.3, 5.35, -2.5, 4.2, 2.2, 3.8, darkGranite);
      b.box(2.5, 7.55, -2.5, 3.0, 1.9, 2.8, midGranite);
      b.box(2.6, 9.45, -2.5, 1.8, 1.4, 1.8, darkGranite);
      b.box(2.6, 10.85, -2.5, 1.1, 0.55, 1.1, snow);
      // Crisp snow-filled central V-cleft saddle & glacier streaks
      b.box(0, 5.35, -2.3, 1.6, 1.35, 3.2, snow);
      b.box(-1.1, 6.7, -1.0, 0.75, 2.2, 0.45, snow);
      b.box(1.1, 6.7, -1.0, 0.75, 2.2, 0.45, snow);
      // Rainbow Greenlandic timber village clinging to the sunny harbor slope
      const houses: [number, number, number, number][] = [
        [-4.0, 1.85, 1.4, 0xdc2626], // Crimson
        [-2.0, 2.15, 1.1, 0xeab308], // Mustard yellow
        [0.0, 1.85, 1.6, 0x2563eb], // Cobalt blue
        [2.0, 2.2, 1.0, 0x16a34a], // Emerald green
        [4.0, 1.85, 1.4, 0xf97316], // Arctic orange
      ];
      for (const [hx, hy, hz, col] of houses) {
        b.box(hx, hy, hz, 1.35, 1.1, 1.15, col);
        b.box(hx, hy + 1.1, hz, 1.5, 0.36, 1.3, 0x1e293b);
        b.box(hx, hy + 1.46, hz, 1.1, 0.25, 0.75, 0xf8fafc); // Snow-dusted roof ridge
        b.box(hx, hy + 0.45, hz + 0.6, 0.52, 0.35, 0.08, 0xfef08a, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.85,
        });
      }
      return true;
    }

    case 'gl10eqiglacier': {
      // Shimmering turquoise calving bay filled with floating brash ice
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.5, 1.2, 12.2, 0.14, 8.6, 0x38bdf8, { opacity: 0.76 });
      // Colossal 200 m calving tidewater wall of Eqip Sermia across rear
      b.box(-1.0, 0.55, -3.2, 10.6, 4.6, 4.4, 0xe0f2fe);
      b.box(-1.0, 5.15, -3.5, 10.2, 1.6, 3.6, 0xf8fafc);
      // Glowing electric-blue glacial crevasses & jagged serac spires along the ice front
      for (const [sx, sh, col] of [
        [-4.8, 2.2, 0x7dd3fc],
        [-3.0, 2.8, 0xf8fafc],
        [-1.3, 1.9, 0x38bdf8],
        [0.4, 2.7, 0xe0f2fe],
        [2.2, 2.1, 0x7dd3fc],
      ]) {
        b.box(sx, 5.2, -1.6, 1.45, sh, 1.25, col);
        b.box(sx, 1.6, -0.95, 0.55, 3.4, 0.22, 0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      }
      // Dramatic mid-calving splash plume & freshly dropped iceberg slab!
      b.box(-1.8, 0.6, 0.3, 2.0, 2.4, 1.3, 0xbae6fd);
      b.box(-1.8, 0.65, 1.0, 3.1, 1.1, 1.2, 0xf8fafc, { opacity: 0.88 });
      b.box(-1.8, 1.75, 0.9, 2.1, 0.7, 0.8, 0xe0f2fe, { opacity: 0.78 });
      // Scattered brash ice chunks & red expedition boat watching safely offshore
      for (const [ix, iz] of [
        [-4.5, 2.6],
        [-2.8, 3.8],
        [-0.2, 2.9],
        [1.2, 4.0],
      ]) {
        b.box(ix, 0.6, iz, 0.95, 0.32, 0.85, 0xf8fafc);
      }
      // Red Arctic expedition boat in foreground
      b.box(-3.6, 0.62, 4.2, 2.3, 0.45, 0.95, 0xdc2626);
      b.box(-3.8, 1.07, 4.2, 1.0, 0.55, 0.75, 0xf8fafc);
      b.box(-3.6, 1.3, 4.2, 0.55, 0.24, 0.8, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Rocky brown moraine bluff on right with Glacier Lodge Eqi wooden cabins
      b.box(4.6, 0.55, 1.4, 3.4, 2.2, 5.8, 0x57534e);
      b.box(4.7, 2.75, 1.4, 3.0, 0.55, 5.2, 0x78716c);
      for (const cz of [0.1, 2.6]) {
        b.box(4.7, 3.3, cz, 1.6, 1.15, 1.35, 0xb45309);
        b.box(4.7, 4.45, cz, 1.85, 0.35, 1.55, 0x1e293b);
        b.box(3.88, 3.7, cz, 0.12, 0.45, 0.75, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      return true;
    }

    case 'gl10sisimiut': {
      // Harbor quay & snowy rocky coastal ridge of Sisimiut
      b.box(0, 0, 4.2, 12.6, 0.55, 3.4, 0x0369a1);
      b.box(0, 0, -1.2, 12.6, 1.1, 7.6, 0x64748b);
      b.box(0, 1.1, -1.2, 12.0, 0.35, 7.0, 0xe2e8f0);
      // Iconic curving ivory Bowhead Whalebone Gateway Arch front-center!
      const ivory = 0xfef3c7;
      const boneTrim = 0xfde68a;
      // Left curving whale jawbone rib
      b.box(-2.1, 1.45, 1.6, 0.55, 1.6, 0.55, ivory);
      b.box(-1.85, 3.05, 1.6, 0.5, 1.4, 0.5, ivory);
      b.box(-1.35, 4.45, 1.6, 0.48, 1.15, 0.48, boneTrim);
      b.box(-0.7, 5.4, 1.6, 0.65, 0.6, 0.45, ivory);
      // Right curving whale jawbone rib meeting at apex
      b.box(2.1, 1.45, 1.6, 0.55, 1.6, 0.55, ivory);
      b.box(1.85, 3.05, 1.6, 0.5, 1.4, 0.5, ivory);
      b.box(1.35, 4.45, 1.6, 0.48, 1.15, 0.48, boneTrim);
      b.box(0.7, 5.4, 1.6, 0.65, 0.6, 0.45, ivory);
      b.box(0, 5.85, 1.6, 0.9, 0.48, 0.48, ivory);
      // Historic 1775 Bethel Blue Timber Church on left
      b.box(-3.6, 1.45, -1.8, 3.4, 2.35, 2.6, 0x1d4ed8);
      b.box(-3.6, 3.8, -1.8, 3.7, 0.55, 2.9, 0x1e293b);
      b.box(-3.6, 4.35, -1.8, 3.4, 0.5, 1.9, 0x334155);
      b.box(-3.6, 4.85, -1.8, 3.2, 0.42, 0.9, 0xf8fafc);
      // White church bell-turret & cross
      b.box(-2.5, 4.85, -1.8, 0.95, 1.65, 0.95, 0xf8fafc);
      b.box(-2.5, 6.5, -1.8, 0.6, 0.9, 0.6, 0x1e293b);
      b.box(-2.5, 7.4, -1.8, 0.16, 0.75, 0.16, 0xfbbf24);
      b.box(-2.5, 7.85, -1.8, 0.5, 0.16, 0.16, 0xfbbf24);
      // Warm glowing church windows
      for (const wx of [-4.4, -3.5, -2.6]) {
        b.box(wx, 2.2, -0.46, 0.48, 0.75, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Red colonial heritage house & Arctic Circle Trail signpost on right
      b.box(3.4, 1.45, -1.7, 3.0, 2.1, 2.4, 0xb91c1c);
      b.box(3.4, 3.55, -1.7, 3.3, 0.55, 2.7, 0x334155);
      b.box(3.4, 4.1, -1.7, 3.0, 0.45, 1.5, 0xf8fafc);
      b.box(3.4, 2.1, -0.46, 1.2, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Arctic Circle Trail cairn & signpost
      b.box(4.6, 1.45, 1.5, 0.8, 0.75, 0.8, 0x64748b);
      b.box(4.6, 2.2, 1.5, 0.18, 1.7, 0.18, 0x78350f);
      b.box(4.6, 3.35, 1.5, 1.35, 0.35, 0.14, 0xdc2626);
      return true;
    }

    case 'gl10brattahlid': {
      // Tunulliarfik Fjord blue waters & drifting mini icebergs in front
      b.box(0, 0, 3.9, 12.8, 0.55, 3.6, 0x0284c7);
      b.box(-3.6, 0.58, 4.3, 1.25, 0.6, 0.95, 0xe0f2fe);
      b.box(3.8, 0.58, 4.1, 1.45, 0.75, 1.05, 0xf8fafc);
      // Lush emerald sub-Arctic UNESCO Kujataa fjord meadow
      b.box(0, 0, -1.2, 12.8, 1.25, 7.2, 0x15803d);
      b.box(0, 1.25, -1.6, 12.2, 0.45, 6.2, 0x22c55e);
      // Thjodhild's ~1000 CE Norse Horseshoe Turf Church (left)
      const turfDark = 0x166534;
      const turfBright = 0x22c55e;
      const timber = 0x78350f;
      const stone = 0x64748b;
      // Circular stone-and-sod churchyard enclosure wall
      b.box(-3.2, 1.7, -0.8, 4.4, 0.65, 0.45, stone);
      b.box(-3.2, 1.7, -3.8, 4.4, 0.65, 0.45, stone);
      b.box(-5.2, 1.7, -2.3, 0.45, 0.65, 3.2, stone);
      b.box(-1.2, 1.7, -2.3, 0.45, 0.65, 3.2, stone);
      // Timber-and-turf chapel body inside enclosure
      b.box(-3.2, 1.7, -2.3, 2.3, 1.55, 1.8, timber);
      b.box(-3.2, 3.25, -2.3, 2.75, 0.55, 2.25, turfDark);
      b.box(-3.2, 3.8, -2.3, 2.25, 0.5, 1.5, turfBright);
      b.box(-3.2, 4.3, -2.3, 1.85, 0.4, 0.75, turfDark);
      b.box(-3.2, 2.0, -1.35, 0.55, 0.95, 0.14, 0x451a03); // Arch timber door
      b.box(-3.2, 4.7, -1.7, 0.16, 0.85, 0.16, 0xfef3c7); // Wooden gable cross
      b.box(-3.2, 5.15, -1.7, 0.52, 0.16, 0.16, 0xfef3c7);
      // Erik the Red's Viking Longhouse (right)
      b.box(2.8, 1.7, -1.8, 4.6, 1.45, 2.5, stone);
      b.box(2.8, 3.15, -1.8, 5.0, 0.6, 2.85, turfDark);
      b.box(2.8, 3.75, -1.8, 4.5, 0.55, 1.9, turfBright);
      b.box(2.8, 4.3, -1.8, 4.1, 0.42, 0.95, turfDark);
      // Glowing Viking hearth inside timber-framed entrance
      b.box(2.8, 1.9, -0.5, 0.85, 1.05, 0.18, 0x451a03);
      b.box(2.8, 1.95, -0.44, 0.45, 0.45, 0.12, 0xf97316, { emissive: 0xf97316, emissiveIntensity: 1.0 });
      // Bronze Leif Erikson lookout statue on rocky promontory front-right
      b.box(4.4, 1.4, 1.3, 1.4, 0.9, 1.4, stone);
      b.box(4.4, 2.3, 1.3, 0.48, 1.4, 0.42, 0x0f766e);
      b.box(4.4, 3.7, 1.3, 0.36, 0.38, 0.36, 0x14b8a6);
      return true;
    }

    case 'gl10tasermiut': {
      // Deep sapphire mirror waters of Tasermiut Fjord
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.5, 2.8, 12.2, 0.14, 5.2, 0x0284c7, { opacity: 0.78 });
      // Colossal sheer granite big-wall spire of Ulamertorsuaq (1,858 m)!
      const graniteDark = 0x334155;
      const graniteLight = 0x64748b;
      const graniteMid = 0x475569;
      const snow = 0xf8fafc;
      b.box(-1.6, 0.55, -2.1, 7.4, 2.6, 5.4, graniteMid);
      b.box(-1.8, 3.15, -2.3, 5.8, 3.2, 4.2, graniteDark);
      b.box(-2.0, 6.35, -2.5, 4.0, 3.2, 3.1, graniteLight);
      b.box(-2.1, 9.55, -2.6, 2.4, 2.6, 2.1, graniteDark);
      b.box(-2.15, 12.15, -2.6, 1.15, 1.5, 1.15, graniteLight);
      // Steep snow couloirs & summit dusting
      b.box(-0.7, 3.8, -0.3, 0.65, 5.4, 0.35, snow);
      b.box(-3.2, 4.8, -0.7, 0.55, 4.2, 0.35, snow);
      b.box(-2.15, 13.65, -2.6, 0.75, 0.38, 0.75, snow);
      // Neighboring pointed granite spire of Mount Ketil (right-back)
      b.box(3.4, 0.55, -2.8, 4.6, 2.8, 4.4, graniteDark);
      b.box(3.5, 3.35, -2.9, 3.3, 3.1, 3.3, graniteMid);
      b.box(3.6, 6.45, -3.0, 2.0, 2.6, 2.1, graniteLight);
      b.box(3.6, 9.05, -3.0, 0.95, 1.4, 0.95, snow);
      // Lush Qinngua sub-Arctic dwarf-birch forest peninsula (right-front)
      b.box(3.6, 0.55, 1.4, 4.4, 0.85, 3.6, 0x15803d);
      for (const [tx, tz] of [
        [2.4, 0.8],
        [3.6, 1.4],
        [4.7, 0.9],
        [3.2, 2.4],
        [4.5, 2.3],
      ]) {
        b.box(tx, 1.4, tz, 0.24, 1.1, 0.24, 0x78350f);
        b.box(tx, 2.5, tz, 1.05, 0.95, 1.05, 0x22c55e);
        b.box(tx, 3.45, tz, 0.65, 0.45, 0.65, 0x4ade80);
      }
      // Bright yellow Arctic expedition sea kayak gliding across Tasermiut Fjord
      b.box(-2.2, 0.62, 3.6, 2.4, 0.28, 0.52, 0xfacc15);
      b.box(-2.2, 0.9, 3.6, 0.35, 0.45, 0.35, 0xdc2626);
      return true;
    }

    case 'gl10prinschristian': {
      // Narrow emerald-blue sea canyon of Prins Christian Sund
      b.box(0, 0, 0, 12.8, 0.55, 12.0, 0x0369a1);
      b.box(0, 0.5, 0, 4.8, 0.14, 11.4, 0x0ea5e9, { opacity: 0.78 });
      // Sheer 1,500 m left granite cliff wall with hanging turquoise glacier & waterfalls
      const cliffDark = 0x1e293b;
      const cliffMid = 0x334155;
      b.box(-4.3, 0.55, -0.4, 4.2, 5.2, 10.6, cliffDark);
      b.box(-4.6, 5.75, -0.6, 3.5, 3.8, 9.6, cliffMid);
      b.box(-4.8, 9.55, -0.8, 2.4, 2.1, 8.2, 0x475569);
      b.box(-4.8, 11.65, -0.8, 2.0, 0.55, 7.6, 0xf8fafc); // Snow cap
      // Hanging turquoise alpine glacier spilling down a high notch
      b.box(-3.2, 6.2, -1.2, 2.0, 2.8, 3.2, 0xbae6fd);
      b.box(-2.8, 5.6, -1.2, 1.3, 1.4, 2.4, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      // Silver-white meltwater waterfalls plunging straight into the strait
      b.box(-2.15, 0.65, -1.8, 0.32, 5.3, 0.65, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.45 });
      b.box(-2.15, 0.65, 1.8, 0.28, 4.4, 0.52, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.4 });
      b.box(-2.0, 0.62, -1.8, 0.9, 0.28, 1.1, 0xf8fafc, { opacity: 0.82 }); // Waterfall foam
      // Sheer right granite cliff wall cradling tiny Aappilattoq hamlet
      b.box(4.3, 0.55, -0.4, 4.2, 4.6, 10.6, cliffMid);
      b.box(4.7, 5.15, -0.8, 3.3, 3.6, 9.2, cliffDark);
      b.box(4.9, 8.75, -1.0, 2.2, 1.8, 7.4, 0xf8fafc);
      // Jewel-box cliffside hamlet of Aappilattoq on lower right ledge
      b.box(2.3, 0.55, 1.6, 1.6, 1.1, 4.2, 0x475569);
      for (const [hz, col] of [
        [0.4, 0xdc2626],
        [1.7, 0xfacc15],
        [3.0, 0x2563eb],
      ]) {
        b.box(2.35, 1.65, hz, 1.0, 0.85, 0.95, col);
        b.box(2.35, 2.5, hz, 1.12, 0.26, 1.08, 0x1e293b);
        b.box(1.82, 1.98, hz, 0.08, 0.3, 0.4, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      }
      // Small white-and-blue polar cruise vessel threading the narrow canyon
      b.box(0.0, 0.62, 1.2, 0.95, 0.48, 2.8, 0x1e3a8a);
      b.box(0.0, 1.1, 1.0, 0.78, 0.58, 1.8, 0xf8fafc);
      b.box(0.0, 1.68, 0.6, 0.42, 0.45, 0.55, 0xdc2626);
      return true;
    }

    case 'gl10daneborg': {
      // Frozen white sea-ice expanse of Young Sound with turquoise lead cracks
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0xe0f2fe);
      b.box(0, 0.52, 3.8, 12.0, 0.14, 1.1, 0x0284c7, { opacity: 0.8 });
      b.box(2.2, 0.52, 1.6, 1.2, 0.14, 3.8, 0x0ea5e9, { opacity: 0.78 });
      // Elevated snowy gravel ridge of Daneborg coastal station
      b.box(-1.6, 0.55, -2.0, 8.8, 1.1, 6.2, 0xf1f5f9);
      b.box(-1.8, 1.65, -2.2, 8.0, 0.45, 5.4, 0xf8fafc);
      // Iconic crimson-and-white Sirius Dog Sled Patrol headquarters building
      b.box(-2.4, 2.1, -2.4, 4.6, 2.1, 3.0, 0xb91c1c);
      b.box(-2.4, 4.2, -2.4, 4.9, 0.52, 3.3, 0x1e293b);
      b.box(-2.4, 4.72, -2.4, 4.5, 0.45, 2.1, 0xf8fafc);
      // Warm polar station windows & white Nordic trim
      for (const wx of [-3.7, -2.4, -1.1]) {
        b.box(wx, 2.8, -0.86, 0.65, 0.62, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      // Tall Arctic radio communications mast with glowing red aviation beacon
      b.box(1.1, 2.1, -3.2, 0.45, 6.6, 0.45, 0xdc2626);
      b.box(1.1, 4.6, -3.2, 0.75, 0.55, 0.75, 0xf8fafc);
      b.box(1.1, 6.8, -3.2, 0.75, 0.55, 0.75, 0xf8fafc);
      b.box(1.1, 8.7, -3.2, 0.36, 0.36, 0.36, 0xef4444, { emissive: 0xef4444, emissiveIntensity: 1.2 });
      // Wooden Sirius Patrol dogsled parked outside outpost
      b.box(-2.2, 1.85, 0.8, 2.1, 0.25, 0.75, 0x92400e);
      b.box(-2.5, 2.1, 0.8, 1.2, 0.52, 0.65, 0x2563eb); // Expedition cargo pack
      b.box(-1.2, 2.1, 0.8, 0.22, 0.85, 0.68, 0x78350f); // Sled upright handlebars
      // Sculpted Arctic polar bear striding across Young Sound pack ice (front-right)
      b.box(3.4, 0.62, 2.6, 2.2, 0.55, 2.1, 0xf8fafc); // Ice floe
      b.box(3.3, 1.17, 2.6, 1.45, 0.75, 0.72, 0xfffbeb); // Bear torso
      b.box(2.8, 0.85, 2.85, 0.28, 0.45, 0.26, 0xf1f5f9);
      b.box(3.8, 0.85, 2.85, 0.28, 0.45, 0.26, 0xf1f5f9);
      b.box(2.8, 0.85, 2.35, 0.28, 0.45, 0.26, 0xf1f5f9);
      b.box(3.8, 0.85, 2.35, 0.28, 0.45, 0.26, 0xf1f5f9);
      b.box(4.2, 1.55, 2.6, 0.58, 0.48, 0.48, 0xfffbeb); // Head & snout
      b.box(4.52, 1.62, 2.6, 0.14, 0.14, 0.14, 0x0f172a); // Black nose
      return true;
    }

    case 'gl10qaanaaq': {
      // High Arctic Inglefield Fjord water & sea-ice pans
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0c4a6e);
      b.box(0, 0.5, 3.2, 12.2, 0.14, 4.8, 0x0284c7, { opacity: 0.78 });
      // Dramatic horizontal red-and-ochre banded Thule Sandstone Mesa behind Qaanaaq
      b.box(0, 0.55, -3.1, 11.8, 1.8, 4.4, 0x7c2d12);
      b.box(0, 2.35, -3.2, 11.2, 1.3, 4.0, 0xb91c1c);
      b.box(0, 3.65, -3.3, 10.6, 0.65, 3.6, 0xf8fafc); // Crisp snow shelf
      b.box(0, 4.3, -3.4, 9.8, 1.5, 3.2, 0x991b1b);
      b.box(0, 5.8, -3.5, 9.0, 0.9, 2.8, 0xd97706);
      b.box(0, 6.7, -3.5, 8.6, 0.55, 2.6, 0xf8fafc); // Flat snowy High Arctic mesa summit
      // Radiant golden low Midnight Sun orb glowing above the mesa!
      b.box(3.6, 8.4, -3.8, 1.55, 1.55, 0.45, 0xfef08a, {
        emissive: 0xf59e0b,
        emissiveIntensity: 1.15,
      });
      // Snowy terraced gravel slope holding pastel stilted Qaanaaq houses
      b.box(0, 0.55, 0.4, 11.4, 1.0, 3.0, 0xe2e8f0);
      const stiltHomes: [number, number][] = [
        [-4.0, 0x2dd4bf], // Mint
        [-1.4, 0xfb7185], // Coral
        [1.4, 0x38bdf8], // Sky blue
        [4.0, 0xfde047], // Sun yellow
      ];
      for (const [hx, col] of stiltHomes) {
        // Permafrost timber stilts
        b.box(hx - 0.55, 1.55, 0.4, 0.16, 0.5, 0.16, 0x78350f);
        b.box(hx + 0.55, 1.55, 0.4, 0.16, 0.5, 0.16, 0x78350f);
        b.box(hx, 2.05, 0.4, 1.55, 1.1, 1.25, col);
        b.box(hx, 3.15, 0.4, 1.72, 0.34, 1.4, 0x1e293b);
        b.box(hx, 2.45, 1.06, 0.55, 0.38, 0.08, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      }
      // Traditional Inughuit skin kayak gliding in the fjord (left-front)
      b.box(-2.8, 0.62, 3.6, 2.6, 0.24, 0.46, 0xfef3c7);
      b.box(-2.8, 0.86, 3.6, 0.34, 0.48, 0.34, 0x1e293b);
      b.box(-2.8, 1.05, 3.6, 0.12, 0.1, 1.65, 0x78350f); // Double-bladed paddle
      // Surfacing High Arctic narwhal with spiral ivory tusk (right-front)
      b.box(2.6, 0.62, 3.7, 1.75, 0.45, 0.62, 0x64748b);
      b.box(1.3, 0.84, 3.7, 1.25, 0.14, 0.14, 0xfef3c7); // Iconic spiral tusk
      return true;
    }

    // ==========================================
    // 🇦🇶 ANTARCTICA (+8)
    // ==========================================
    case 'aq10portlockroy': {
      // Icy dark-blue Antarctic Peninsula bay around Goudier Island
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0c4a6e);
      b.box(0, 0.5, 0, 12.2, 0.12, 11.2, 0x0284c7, { opacity: 0.72 });
      // Snowy rocky mound of Goudier Island
      b.box(0, 0.55, -0.4, 9.6, 1.1, 8.2, 0x475569);
      b.box(0, 1.65, -0.4, 8.8, 0.45, 7.4, 0xf8fafc);
      // Historic 1944 Bransfield House ("Penguin Post Office") — black timber & white trim
      b.box(-1.2, 2.1, -1.2, 4.8, 2.2, 3.2, 0x1e293b);
      b.box(-1.2, 4.3, -1.2, 5.1, 0.55, 3.5, 0x334155);
      b.box(-1.2, 4.85, -1.2, 4.8, 0.5, 2.2, 0x475569);
      b.box(-1.2, 5.35, -1.2, 4.6, 0.35, 1.1, 0xf8fafc); // Snow ridge
      // Crisp white window frames & cozy warm postal office glow
      for (const wx of [-2.6, -1.2, 0.2]) {
        b.box(wx, 2.85, 0.44, 0.78, 0.72, 0.12, 0xf8fafc);
        b.box(wx, 2.95, 0.48, 0.58, 0.52, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      b.box(-2.8, 5.1, -2.0, 0.42, 1.2, 0.42, 0x64748b); // Chimney
      // Iconic bright red British Royal Mail pillar postbox!
      b.box(2.4, 2.1, 0.6, 0.78, 1.65, 0.78, 0xdc2626);
      b.box(2.4, 3.75, 0.6, 0.92, 0.25, 0.92, 0xb91c1c);
      b.box(2.4, 3.2, 1.02, 0.42, 0.16, 0.08, 0x0f172a); // Letter slot
      // Flagpole with Union Jack flag
      b.box(3.3, 2.1, -1.8, 0.16, 4.4, 0.16, 0xf8fafc);
      b.box(4.0, 5.65, -1.8, 1.35, 0.8, 0.12, 0x1d4ed8);
      b.box(4.0, 5.98, -1.8, 1.35, 0.18, 0.16, 0xdc2626);
      b.box(4.0, 5.65, -1.8, 0.22, 0.8, 0.16, 0xdc2626);
      // Colony of cheerful Antarctic gentoo penguins waddling on the snow!
      for (const [px, pz] of [
        [-2.8, 2.1],
        [-1.6, 2.4],
        [0.4, 2.2],
        [1.5, 1.9],
        [3.1, 1.8],
        [2.6, 2.7],
      ]) {
        b.box(px, 2.1, pz, 0.42, 0.72, 0.36, 0x0f172a);
        b.box(px, 2.15, pz + 0.16, 0.3, 0.52, 0.12, 0xffffff);
        b.box(px, 2.66, pz + 0.22, 0.16, 0.12, 0.18, 0xf97316); // Orange beak
      }
      return true;
    }

    case 'aq10mountvinson': {
      // Wind-swept white Sentinel Range plateau with sastrugi ridges
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0xe2e8f0);
      b.box(0, 0.75, 0, 12.2, 0.35, 11.2, 0xf8fafc);
      // Colossal 4,892 m pyramidal peak of Mount Vinson (Antarctica's highest summit!)
      const rock = 0x334155;
      const blueIce = 0x7dd3fc;
      const snow = 0xffffff;
      b.box(0, 1.1, -1.4, 10.6, 2.0, 7.6, 0xe0f2fe);
      b.box(0, 3.1, -1.6, 8.6, 2.2, 6.2, snow);
      b.box(-0.2, 5.3, -1.8, 6.6, 2.2, 4.8, blueIce);
      b.box(-0.2, 7.5, -1.9, 4.6, 2.1, 3.5, snow);
      b.box(-0.2, 9.6, -2.0, 2.8, 1.9, 2.3, blueIce);
      b.box(-0.2, 11.5, -2.0, 1.4, 1.35, 1.35, snow);
      // Exposed dark wind-scoured Sentinel Range quartzite ridges & buttresses
      b.box(-2.8, 2.4, 0.2, 1.6, 4.2, 1.8, rock);
      b.box(-1.9, 6.6, -0.4, 1.2, 3.2, 1.4, rock);
      b.box(2.7, 2.2, 0.1, 1.8, 4.5, 1.8, rock);
      b.box(1.8, 6.7, -0.5, 1.2, 2.9, 1.3, rock);
      b.box(-0.2, 9.2, -0.8, 0.9, 2.6, 0.7, rock);
      // Branscomb High Camp: bright yellow expedition dome tents behind snow wind walls!
      const tents: [number, number][] = [
        [-2.8, 3.6],
        [0.0, 3.9],
        [2.7, 3.5],
      ];
      for (const [tx, tz] of tents) {
        b.box(tx, 1.1, tz - 0.9, 1.7, 0.65, 0.35, 0xcbd5e1); // Snow-block wind wall
        b.box(tx, 1.1, tz, 1.25, 0.72, 1.05, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.35 });
        b.box(tx, 1.82, tz, 0.82, 0.36, 0.72, 0xfde047);
      }
      // Red mountaineering route marker flags leading up glacier
      for (const [fx, fy, fz] of [
        [-1.3, 1.1, 2.5],
        [1.2, 1.8, 1.5],
      ]) {
        b.box(fx, fy, fz, 0.1, 1.1, 0.1, 0x1e293b);
        b.box(fx + 0.22, fy + 0.85, fz, 0.38, 0.28, 0.08, 0xef4444);
      }
      return true;
    }

    case 'aq10halleyvi': {
      // Flat floating white Brunt Ice Shelf with pale blue stratified edges
      b.box(0, 0, 0, 13.0, 0.75, 11.4, 0xbae6fd);
      b.box(0, 0.75, 0, 12.8, 0.55, 11.2, 0xf8fafc);
      // Iconic sci-fi Halley VI Research Station standing on hydraulic legs & giant skis!
      const skiCol = 0x1e293b;
      const strutCol = 0x94a3b8;
      const bluePod = 0x2563eb;
      const redPod = 0xdc2626;
      const podPositions = [-4.2, -2.1, 0.0, 2.2, 4.3];
      for (const px of podPositions) {
        const isCenter = px === 0.0;
        const w = isCenter ? 2.15 : 1.75;
        const h = isCenter ? 2.55 : 1.7;
        const d = isCenter ? 3.5 : 2.6;
        const col = isCenter ? redPod : bluePod;
        // Giant steel skis resting on snow + hydraulic elevated legs
        for (const sz of [-1.0, 1.0]) {
          b.box(px, 1.3, sz, 0.95, 0.16, 0.38, skiCol);
          b.box(px, 1.46, sz, 0.26, 1.85, 0.26, strutCol);
        }
        // Aerodynamic faceted pod body
        b.box(px, 3.3, 0, w, h, d, col);
        b.box(px, 3.3 + h, 0, w * 0.88, 0.32, d * 0.86, isCenter ? 0xef4444 : 0x3b82f6);
        // Warm illuminated panoramic polar windows
        b.box(px, 3.85, d * 0.5 + 0.04, w * 0.65, isCenter ? 1.15 : 0.58, 0.12, 0xfef08a, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.9,
        });
      }
      // Flexible dark-gray connecting corridor bellows between modules
      for (const bx of [-3.15, -1.1, 1.1, 3.25]) {
        b.box(bx, 3.65, 0, 0.65, 0.95, 0.95, 0x334155);
      }
      // Rooftop white meteorological radar dome & polar windsock on central red command pod
      b.box(0, 6.17, -0.5, 1.05, 0.85, 1.05, 0xf8fafc);
      b.box(0, 7.02, -0.5, 0.65, 0.42, 0.65, 0xe2e8f0);
      // Tiny orange snowcat tractor parked on the ice shelf
      b.box(-3.6, 1.3, 3.5, 1.5, 0.85, 0.95, 0xf97316);
      b.box(-3.3, 2.15, 3.5, 0.75, 0.45, 0.8, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.5 });
      return true;
    }

    case 'aq10rossbarrier': {
      // Frigid ink-blue Ross Sea in foreground with drifting tabular ice floes
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0f172a);
      b.box(0, 0.5, 2.8, 12.4, 0.14, 5.6, 0x0369a1, { opacity: 0.76 });
      // Colossal sheer 50-meter vertical wall of the Great Ross Ice Barrier!
      b.box(0, 0.55, -2.6, 12.6, 2.4, 6.0, 0x7dd3fc); // Deep blue compressed lower ice
      b.box(0, 2.95, -2.6, 12.6, 2.2, 6.0, 0xbae6fd); // Luminous pale turquoise mid-layer
      b.box(0, 5.15, -2.6, 12.6, 1.5, 6.0, 0xf8fafc); // Blinding white snow cap plateau
      // Bay of Whales sculpted cliff projections & turquoise sea-cave undercuts
      b.box(-4.3, 0.55, 0.7, 3.8, 6.1, 1.5, 0xe0f2fe);
      b.box(4.2, 0.55, 0.8, 4.0, 6.1, 1.7, 0xe0f2fe);
      b.box(-4.3, 6.65, 0.7, 3.8, 0.45, 1.5, 0xffffff);
      b.box(4.2, 6.65, 0.8, 4.0, 0.45, 1.7, 0xffffff);
      // Glowing cyan glacial crevasse clefts along the vertical barrier face
      for (const cx of [-3.2, -1.1, 1.4, 3.6]) {
        b.box(cx, 1.2, 0.42, 0.55, 4.6, 0.25, 0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.48 });
      }
      // Drifting flat tabular ice floes in the Bay of Whales
      b.box(-3.6, 0.6, 3.9, 2.2, 0.48, 1.5, 0xf8fafc);
      b.box(3.5, 0.6, 3.4, 1.9, 0.42, 1.3, 0xe0f2fe);
      // Red polar icebreaker vessel dwarfed by the 50 m wall to show immense scale!
      b.box(0.0, 0.62, 3.3, 2.6, 0.55, 0.95, 0xdc2626);
      b.box(-0.3, 1.17, 3.3, 1.2, 0.72, 0.78, 0xf8fafc);
      b.box(-0.4, 1.89, 3.3, 0.42, 0.55, 0.42, 0x1e293b);
      b.box(0.2, 1.5, 3.3, 0.35, 0.22, 0.82, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      return true;
    }

    case 'aq10vostok': {
      // Geological cutaway diorama: Antarctic bedrock -> Subglacial Lake Vostok -> 4 km Ice Sheet -> Vostok Station!
      // Deep Antarctic bedrock floor & walls cradling Subglacial Lake Vostok
      b.box(0, 0, 0, 12.2, 0.85, 10.8, 0x334155);
      b.box(-4.8, 0.85, 0, 2.4, 1.65, 10.6, 0x475569);
      b.box(4.8, 0.85, 0, 2.4, 1.65, 10.6, 0x475569);
      // Luminous glowing sapphire liquid Subglacial Lake Vostok sealed beneath the ice!
      b.box(0, 0.85, 0, 7.4, 1.65, 10.4, 0x0284c7, {
        emissive: 0x38bdf8,
        emissiveIntensity: 0.65,
        opacity: 0.86,
      });
      // Stratified 3.7 km East Antarctic Ice Sheet cutaway
      b.box(0, 2.5, 0, 12.2, 1.6, 10.6, 0x7dd3fc, { opacity: 0.84 });
      b.box(0, 4.1, 0, 12.2, 1.5, 10.6, 0xbae6fd, { opacity: 0.88 });
      b.box(0, 5.6, 0, 12.2, 0.85, 10.6, 0xf8fafc); // High snowy plateau surface
      // Glowing vertical ice-core borehole shaft penetrating straight down to Lake Vostok!
      b.box(0, 2.2, 2.4, 0.36, 4.4, 0.36, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      // Modern elevated Vostok Station modules (bright yellow, cobalt-blue & white)
      for (const sx of [-3.4, -1.6, 1.8, 3.6]) {
        b.box(sx, 6.45, -1.4, 0.28, 0.85, 0.28, 0x64748b);
      }
      b.box(-2.5, 7.3, -1.4, 4.2, 1.55, 2.5, 0x2563eb);
      b.box(2.7, 7.3, -1.4, 3.6, 1.55, 2.5, 0xeab308);
      b.box(0.1, 7.3, -1.4, 1.4, 1.8, 2.8, 0xf8fafc); // Central hub
      b.box(-2.5, 7.85, -0.1, 2.8, 0.45, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(2.7, 7.85, -0.1, 2.4, 0.45, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Tall steel ice-core drilling derrick directly over the borehole!
      b.box(0, 6.45, 2.4, 1.5, 0.9, 1.5, 0xdc2626);
      b.box(0, 7.35, 2.4, 0.72, 3.8, 0.72, 0x94a3b8);
      b.box(0, 11.15, 2.4, 0.42, 0.42, 0.42, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 1.1 });
      return true;
    }

    case 'aq10paradiseharbor': {
      // Mirror-calm sapphire bay of Paradise Harbor with drifting icebergs
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0c4a6e);
      b.box(0, 0.5, 2.2, 12.2, 0.14, 6.8, 0x0284c7, { opacity: 0.76 });
      // Towering glacier amphitheater & snow-clad Danco Coast peaks behind the bay
      b.box(0, 0.55, -3.4, 12.2, 3.2, 4.4, 0xbae6fd);
      b.box(-3.4, 3.75, -3.6, 4.6, 3.4, 3.4, 0xf8fafc);
      b.box(-3.5, 7.15, -3.7, 2.6, 2.3, 2.2, 0xe0f2fe);
      b.box(2.6, 3.75, -3.5, 5.2, 3.9, 3.6, 0xf8fafc);
      b.box(2.8, 7.65, -3.6, 3.0, 2.7, 2.4, 0x7dd3fc);
      b.box(2.8, 10.35, -3.6, 1.4, 1.3, 1.4, 0xffffff);
      // Exposed dark coastal rock bands in the glacier peaks
      b.box(-1.8, 4.2, -2.0, 1.2, 2.4, 0.6, 0x334155);
      b.box(1.5, 4.6, -1.9, 1.3, 2.6, 0.6, 0x334155);
      // Dark rocky Coughtrey Peninsula headland (left-front) with bright vermilion-orange Almirante Brown Station!
      b.box(-3.2, 0.55, 1.6, 5.2, 1.4, 4.2, 0x334155);
      b.box(-3.2, 1.95, 1.5, 4.6, 0.35, 3.6, 0xf8fafc);
      // Vermilion-orange polar station huts
      b.box(-3.8, 2.3, 1.2, 2.4, 1.45, 1.8, 0xea580c);
      b.box(-3.8, 3.75, 1.2, 2.65, 0.42, 2.0, 0x9a3412);
      b.box(-1.8, 2.3, 2.2, 1.5, 1.15, 1.35, 0xf97316);
      b.box(-1.8, 3.45, 2.2, 1.7, 0.35, 1.5, 0x9a3412);
      b.box(-3.8, 2.8, 2.15, 1.1, 0.48, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Argentine sky-blue & white flag on flagpole
      b.box(-1.2, 2.3, 0.6, 0.14, 2.9, 0.14, 0xe2e8f0);
      b.box(-0.65, 4.55, 0.6, 1.0, 0.62, 0.1, 0x38bdf8);
      b.box(-0.65, 4.76, 0.6, 1.0, 0.2, 0.12, 0xffffff);
      // Sculpted floating iceberg & bright orange expedition Zodiac boat on mirror bay
      b.box(3.4, 0.6, 1.6, 2.3, 1.45, 1.8, 0xe0f2fe);
      b.box(3.6, 2.05, 1.6, 1.2, 0.95, 1.0, 0x7dd3fc);
      b.box(1.4, 0.62, 3.9, 1.65, 0.36, 0.82, 0xf97316);
      b.box(1.4, 0.98, 3.9, 0.65, 0.28, 0.52, 0x1e293b);
      return true;
    }

    case 'aq10ulvetanna': {
      // Vast spotless Queen Maud Land snow apron with wind-sculpted sastrugi drifts
      b.box(0, 0, 0, 12.8, 0.85, 11.8, 0xe2e8f0);
      b.box(0, 0.85, 0, 12.2, 0.4, 11.2, 0xf8fafc);
      b.box(-3.2, 1.25, 2.8, 3.6, 0.35, 1.6, 0xe0f2fe);
      b.box(3.4, 1.25, 2.2, 3.2, 0.35, 1.8, 0xe0f2fe);
      // Razor-sharp dark granite fang of Ulvetanna Peak ("The Wolf's Tooth", 2,931 m)!
      const obsidian = 0x1e293b;
      const slate = 0x334155;
      const granite = 0x475569;
      const snow = 0xffffff;
      b.box(0, 1.25, -1.4, 5.8, 2.4, 4.6, slate);
      b.box(-0.1, 3.65, -1.5, 4.2, 3.2, 3.4, obsidian);
      b.box(-0.15, 6.85, -1.6, 2.9, 3.4, 2.5, slate);
      b.box(-0.2, 10.25, -1.65, 1.85, 2.9, 1.7, obsidian);
      b.box(-0.22, 13.15, -1.7, 1.0, 2.1, 1.0, granite);
      b.box(-0.22, 15.25, -1.7, 0.5, 1.05, 0.5, obsidian); // Needle-sharp fang summit!
      // Crisp snow couloir ledges clinging to the sheer dark rock spire
      b.box(1.1, 3.2, 0.1, 0.85, 4.6, 0.45, snow);
      b.box(-1.4, 2.5, -0.1, 0.9, 3.8, 0.45, snow);
      b.box(0.5, 9.2, -0.7, 0.48, 2.5, 0.3, snow);
      // Flanking jagged Fenriskjeften ("Fenrir's Jaw") companion granite teeth
      b.box(-4.2, 1.25, -2.5, 2.6, 3.4, 2.4, slate);
      b.box(-4.3, 4.65, -2.6, 1.4, 2.8, 1.4, obsidian);
      b.box(4.0, 1.25, -2.2, 2.8, 4.0, 2.5, slate);
      b.box(4.1, 5.25, -2.3, 1.5, 3.2, 1.5, granite);
      b.box(4.1, 8.45, -2.3, 0.7, 1.4, 0.7, obsidian);
      // Tiny red-orange alpinist base camp tent far below for epic scale
      b.box(2.2, 1.25, 3.4, 0.95, 0.58, 0.85, 0xea580c, { emissive: 0xf97316, emissiveIntensity: 0.4 });
      b.box(0.8, 1.25, 3.7, 0.85, 0.52, 0.75, 0xfacc15);
      return true;
    }

    case 'aq10princesselisabeth': {
      // Antarctic snow plateau with exposed dark granite spine of Utsteinen Nunatak
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0xf1f5f9);
      b.box(0, 0.75, -0.4, 9.8, 1.35, 6.2, 0x334155);
      b.box(0, 2.1, -0.6, 8.2, 0.85, 4.8, 0x475569);
      b.box(-3.6, 1.4, 2.4, 2.8, 0.8, 2.4, 0xf8fafc); // Snowdrift bank
      // Futuristic faceted aerodynamic stainless-steel Princess Elisabeth Station!
      const steel = 0xcbd5e1;
      const brightSteel = 0xf1f5f9;
      const solar = 0x1d4ed8;
      // Elevated rock anchors
      b.box(-2.0, 2.95, -0.6, 0.5, 0.7, 0.5, 0x64748b);
      b.box(2.0, 2.95, -0.6, 0.5, 0.7, 0.5, 0x64748b);
      // Aerodynamic stepped metallic octagonal shell
      b.box(0, 3.65, -0.6, 6.2, 1.8, 3.8, steel);
      b.box(0, 5.45, -0.6, 4.8, 1.15, 2.9, brightSteel);
      b.box(0, 6.6, -0.6, 3.1, 0.55, 2.0, steel);
      // Deep cobalt photovoltaic solar panel facade wrapping the station
      b.box(0, 4.1, 1.35, 5.0, 1.1, 0.16, solar, { emissive: 0x2563eb, emissiveIntensity: 0.45 });
      b.box(0, 5.65, 0.9, 3.4, 0.65, 0.16, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 });
      // Warm glowing laboratory panoramic window strip
      b.box(-1.6, 5.65, 0.92, 1.1, 0.52, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Three sleek white zero-emission katabatic wind turbines flanking the ridge!
      for (const [wx, wz, wy] of [
        [-4.5, -1.8, 2.1],
        [4.2, -1.6, 2.1],
        [4.8, 1.4, 1.1],
      ]) {
        b.box(wx, wy, wz, 0.26, 4.8, 0.26, 0xf8fafc);
        b.box(wx, wy + 4.8, wz, 0.52, 0.45, 0.65, 0xe2e8f0); // Nacelle
        // Three-blade turbine rotor
        b.box(wx, wy + 5.65, wz + 0.34, 0.18, 1.65, 0.12, 0xffffff);
        b.box(wx - 0.72, wy + 4.55, wz + 0.34, 1.45, 0.18, 0.12, 0xffffff);
        b.box(wx + 0.72, wy + 4.55, wz + 0.34, 1.45, 0.18, 0.12, 0xffffff);
      }
      return true;
    }

    // ==========================================
    // 🇦🇴 ANGOLA (+8)
    // ==========================================
    case 'ao10mbanzakongo': {
      // Verdant Zaire Province royal plateau & terracotta earth paths
      b.box(0, 0, 0, 12.8, 0.65, 11.8, 0x15803d);
      b.box(0, 0.62, 0.5, 11.6, 0.14, 10.4, 0x22c55e);
      b.box(0, 0.72, 2.2, 8.6, 0.12, 2.2, 0xb45309); // Warm laterite pathway
      // Historic 1549 Kulumbimbi Cathedral red-laterite ruins (left-center)!
      const laterite = 0x9a3412;
      const lateriteLight = 0xb45309;
      // Stepped foundation & open-air ruined stone walls
      b.box(-2.4, 0.76, -1.5, 5.2, 0.45, 4.4, 0x78350f);
      // Tall weathered front facade with iconic arched doorway
      b.box(-4.1, 1.2, 0.4, 1.5, 4.4, 0.65, laterite);
      b.box(-0.7, 1.2, 0.4, 1.5, 4.4, 0.65, laterite);
      b.box(-2.4, 4.2, 0.4, 4.9, 1.55, 0.65, lateriteLight);
      b.box(-2.4, 5.75, 0.4, 3.2, 1.1, 0.62, laterite); // Weathered gable crest
      b.box(-2.4, 6.85, 0.4, 0.24, 0.85, 0.24, 0xfef3c7); // Historic cross
      b.box(-2.4, 7.35, 0.4, 0.68, 0.22, 0.22, 0xfef3c7);
      // Ruined side nave walls & stone buttresses
      b.box(-4.8, 1.2, -1.6, 0.55, 3.2, 3.8, lateriteLight);
      b.box(0.0, 1.2, -1.6, 0.55, 2.7, 3.8, laterite);
      b.box(-2.4, 1.2, -3.4, 5.2, 3.6, 0.55, lateriteLight);
      // Whitewashed Kings of Kongo Royal Palace Museum (right-back)
      b.box(3.4, 0.76, -2.1, 3.8, 2.4, 3.0, 0xf8fafc);
      b.box(3.4, 3.16, -2.1, 4.2, 0.55, 3.4, 0xc2410c);
      b.box(3.4, 3.71, -2.1, 3.4, 0.45, 2.3, 0x9a3412);
      b.box(3.4, 1.4, -0.56, 0.9, 1.35, 0.14, 0x451a03);
      // Sacred Yala Nkuwu royal judgment tree shading council stones (right-front)!
      b.box(3.3, 0.76, 2.4, 0.95, 2.7, 0.95, 0x78350f);
      b.box(3.3, 3.45, 2.4, 4.2, 1.25, 3.8, 0x166534);
      b.box(3.3, 4.7, 2.4, 3.1, 0.95, 2.8, 0x16a34a);
      b.box(3.3, 5.65, 2.4, 1.8, 0.55, 1.7, 0x22c55e);
      // Ceremonial stone council ring beneath the sacred tree
      for (const [cx, cz] of [
        [2.0, 2.9],
        [3.3, 3.7],
        [4.6, 2.9],
      ]) {
        b.box(cx, 0.76, cz, 0.52, 0.42, 0.52, 0x94a3b8);
      }
      return true;
    }

    case 'ao10netomemorial': {
      // Grand ceremonial marble plaza & twin reflecting pools in Luanda
      b.box(0, 0, 0, 12.8, 0.65, 12.0, 0xd6d3d1);
      b.box(0, 0.65, 0, 11.4, 0.55, 10.6, 0xe7e5e4);
      // Twin Atlantic-blue reflecting pools flanking the ceremonial approach
      b.box(-3.6, 1.15, 3.2, 2.6, 0.14, 2.8, 0x0284c7, { opacity: 0.82 });
      b.box(3.6, 1.15, 3.2, 2.6, 0.14, 2.8, 0x0284c7, { opacity: 0.82 });
      // Monumental white & dark-granite museum colonnade wings
      b.box(0, 1.2, -1.2, 9.6, 1.65, 4.4, 0xf8fafc);
      b.box(0, 2.85, -1.2, 10.0, 0.42, 4.8, 0x94a3b8);
      b.box(0, 1.2, 1.15, 4.4, 1.5, 0.8, 0x1e293b); // Bronze-accented entrance portal
      b.box(0, 2.7, 1.15, 4.6, 0.35, 0.9, 0xd97706); // Golden-bronze frieze
      // Iconic 120-meter fluted rocket-shaped alabaster memorial spire ("O Foguetão")!
      const alabaster = 0xf8fafc;
      const ribShade = 0xcbd5e1;
      // Central tapered concrete core
      b.box(0, 3.25, -1.2, 3.0, 3.2, 3.0, alabaster);
      b.box(0, 6.45, -1.2, 2.2, 3.2, 2.2, alabaster);
      b.box(0, 9.65, -1.2, 1.45, 3.0, 1.45, alabaster);
      b.box(0, 12.65, -1.2, 0.82, 2.2, 0.82, alabaster);
      // Four soaring fluted aerospace buttress fins around the core
      for (const [fx, fz] of [
        [1.7, 0],
        [-1.7, 0],
        [0, 1.7],
        [0, -1.7],
      ]) {
        const sx = fx !== 0 ? 1.1 : 0.48;
        const sz = fz !== 0 ? 1.1 : 0.48;
        b.box(fx, 3.25, -1.2 + fz, sx, 3.6, sz, ribShade);
        b.box(fx * 0.72, 6.85, -1.2 + fz * 0.72, sx * 0.8, 3.4, sz * 0.8, ribShade);
        b.box(fx * 0.48, 10.25, -1.2 + fz * 0.48, sx * 0.65, 2.6, sz * 0.65, ribShade);
      }
      // Illuminated golden-red independence crown beacon at summit
      b.box(0, 14.85, -1.2, 0.55, 0.75, 0.55, 0xfbbf24, {
        emissive: 0xf59e0b,
        emissiveIntensity: 1.0,
      });
      b.box(0, 15.6, -1.2, 0.25, 0.8, 0.25, 0xe11d48);
      return true;
    }

    case 'ao10dundomuseum': {
      // Warm red-earth & paved heritage courtyard of Dundo in Lunda Norte
      b.box(0, 0, 0, 12.8, 0.65, 11.8, 0xb45309);
      b.box(0, 0.62, 0.4, 11.6, 0.14, 10.4, 0xd6d3d1);
      // Shady tropical palms framing the museum grounds
      for (const [px, pz] of [
        [-4.9, 3.6],
        [4.9, 3.6],
        [-4.9, -3.4],
        [4.9, -3.4],
      ]) {
        b.box(px, 0.76, pz, 0.34, 3.2, 0.34, 0x78350f);
        b.box(px, 3.95, pz, 1.8, 0.55, 1.8, 0x15803d);
        b.box(px, 4.5, pz, 1.1, 0.4, 1.1, 0x22c55e);
      }
      // Historic 1936 Museu do Dundo ochre-and-white colonial cultural pavilion
      b.box(0, 0.76, -2.0, 9.4, 3.0, 4.4, 0xf59e0b);
      b.box(0, 3.76, -2.0, 9.8, 0.38, 4.8, 0xf8fafc); // Crisp white cornice
      // Terracotta hipped tile roof
      b.box(0, 4.14, -2.0, 9.6, 0.65, 4.6, 0xb91c1c);
      b.box(0, 4.79, -2.0, 8.2, 0.6, 3.3, 0x991b1b);
      b.box(0, 5.39, -2.0, 6.6, 0.45, 1.9, 0x7f1d1d);
      // White arched front veranda colonnade & central portico
      for (const ax of [-3.6, -2.0, 0.0, 2.0, 3.6]) {
        b.box(ax, 0.76, 0.35, 0.42, 2.8, 0.42, 0xf8fafc);
      }
      b.box(0, 0.76, 0.15, 2.4, 2.6, 0.35, 0x78350f); // Main carved wooden entrance doors
      b.box(0, 3.6, 0.45, 3.0, 0.95, 0.4, 0xfffbeb); // Gabled portico pediment
      // Monumental sculptural Tchokwe Chihongo royal mask centerpiece in front plaza!
      b.box(0, 0.76, 3.2, 2.4, 0.9, 2.0, 0x78716c); // Stone display pedestal
      b.box(0, 1.66, 3.2, 1.35, 1.75, 0.75, 0x451a03); // Carved dark mahogany mask face
      b.box(0, 2.6, 3.6, 0.9, 0.32, 0.12, 0xfbbf24); // Golden inlaid brow band
      b.box(-0.32, 2.25, 3.6, 0.24, 0.2, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(0.32, 2.25, 3.6, 0.24, 0.2, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Radiant sweeping fanned Chihongo ceremonial headdress crest!
      b.box(0, 3.4, 3.15, 3.1, 0.85, 0.42, 0xdc2626);
      b.box(0, 4.25, 3.15, 2.4, 0.65, 0.38, 0xf59e0b);
      b.box(0, 4.9, 3.15, 1.4, 0.45, 0.34, 0xfef3c7);
      return true;
    }

    case 'ao10baiaazul': {
      // Crystal sapphire-to-turquoise crescent lagoon of Baía Azul
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7);
      b.box(0.8, 0.5, 1.8, 10.6, 0.14, 7.6, 0x06b6d4, { opacity: 0.8 });
      // Golden curving sand beach along front-right & side
      b.box(1.4, 0.55, -1.6, 9.6, 0.5, 4.2, 0xfde68a);
      b.box(4.2, 0.55, 1.8, 4.0, 0.45, 5.2, 0xfef08a);
      // Dramatic ochre-and-terracotta sandstone headland cliffs curving around left & back
      b.box(-4.2, 0.55, -1.2, 4.4, 3.4, 8.6, 0xd97706);
      b.box(-4.5, 3.95, -1.6, 3.6, 1.9, 7.2, 0xb45309);
      b.box(-4.6, 5.85, -1.8, 3.2, 0.5, 6.4, 0x16a34a); // Green headland scrub
      b.box(0.8, 0.55, -4.1, 7.2, 2.8, 3.0, 0xd97706);
      b.box(0.8, 3.35, -4.2, 6.6, 0.55, 2.6, 0x15803d);
      // White Benguela coastal cliff villas with red terracotta roofs
      for (const vx of [-4.2, 0.2, 2.6]) {
        const vy = vx < 0 ? 6.35 : 3.9;
        const vz = vx < 0 ? -1.4 : -4.0;
        b.box(vx, vy, vz, 1.75, 1.15, 1.45, 0xf8fafc);
        b.box(vx, vy + 1.15, vz, 1.95, 0.38, 1.65, 0xdc2626);
      }
      // Swaying coconut palms along the golden crescent shore
      for (const [px, pz] of [
        [4.8, -0.4],
        [5.0, 2.2],
        [2.2, -2.0],
      ]) {
        b.box(px, 1.0, pz, 0.28, 2.8, 0.28, 0x78350f);
        b.box(px, 3.8, pz, 1.7, 0.5, 1.7, 0x16a34a);
        b.box(px, 4.3, pz, 1.0, 0.35, 1.0, 0x22c55e);
      }
      // Brightly painted wooden Angolan fishing skiffs resting on shore & bay
      b.box(2.9, 1.02, 0.8, 1.95, 0.38, 0.72, 0xdc2626);
      b.box(2.9, 1.4, 0.8, 1.4, 0.16, 0.65, 0xfacc15);
      b.box(0.4, 0.62, 3.0, 2.2, 0.42, 0.78, 0x2563eb);
      b.box(0.4, 1.04, 3.0, 0.16, 1.55, 0.16, 0x78350f);
      b.box(0.4, 1.6, 2.55, 0.12, 1.1, 0.95, 0xf8fafc); // Crisp white sail
      return true;
    }

    case 'ao10mountmoco': {
      // Lush Planalto Central highland plateau of Huambo Province
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0x15803d);
      b.box(0, 0.75, 0, 12.0, 0.45, 11.0, 0x16a34a);
      // Soaring 2,620-meter Mount Moco granite massif (Angola's highest peak!)
      const rockWarm = 0x78716c;
      const rockDark = 0x57534e;
      const forestDeep = 0x14532d;
      const forestBright = 0x15803d;
      b.box(-0.6, 1.2, -1.4, 9.8, 2.2, 7.6, 0x22c55e);
      b.box(-0.8, 3.4, -1.7, 7.6, 2.4, 5.8, rockWarm);
      b.box(-0.9, 5.8, -1.9, 5.2, 2.4, 4.2, rockDark);
      b.box(-1.0, 8.2, -2.0, 3.2, 2.1, 2.8, rockWarm);
      b.box(-1.0, 10.3, -2.0, 1.65, 1.35, 1.65, 0xa8a29e); // Sun-warmed summit granite crag
      // Dense Afromontane emerald cloud-forest clusters nestled in mountain ravines
      for (const [fx, fy, fz, fw] of [
        [-3.2, 3.2, 0.8, 2.1],
        [1.8, 3.4, 0.9, 2.3],
        [-2.0, 5.6, -0.1, 1.7],
        [1.2, 5.8, -0.3, 1.6],
      ]) {
        b.box(fx, fy, fz, fw, 1.35, fw * 0.9, forestDeep);
        b.box(fx, fy + 1.35, fz, fw * 0.7, 0.65, fw * 0.65, forestBright);
      }
      // Sparkling highland mountain cascade & winding turquoise stream
      b.box(-0.3, 1.2, 1.1, 0.65, 5.8, 0.45, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      b.box(-0.2, 1.15, 3.2, 1.4, 0.2, 4.2, 0x0ea5e9, { opacity: 0.82 });
      // Wispy translucent highland mist clouds drifting around Mount Moco's summit
      b.box(-2.8, 9.2, -0.8, 2.8, 0.65, 1.5, 0xf8fafc, { opacity: 0.74 });
      b.box(1.8, 8.6, -1.6, 2.5, 0.6, 1.4, 0xf8fafc, { opacity: 0.72 });
      // Two traditional Kanjonde village circular thatched huts in foreground meadow
      for (const [hx, hz] of [
        [3.4, 3.4],
        [4.8, 2.4],
      ]) {
        b.box(hx, 1.2, hz, 1.15, 0.95, 1.15, 0xd97706);
        b.box(hx, 2.15, hz, 1.45, 0.45, 1.45, 0x92400e);
        b.box(hx, 2.6, hz, 0.85, 0.35, 0.85, 0x78350f);
      }
      return true;
    }

    case 'ao10cristorei': {
      // Steep emerald green Serra da Chela highland ridge overlooking Lubango
      b.box(0, 0, 0, 12.6, 1.1, 11.4, 0x166534);
      b.box(0, 1.1, -0.6, 10.6, 1.35, 8.8, 0x15803d);
      b.box(0, 2.45, -1.0, 8.2, 1.35, 6.6, 0x16a34a);
      b.box(0, 3.8, -1.2, 5.6, 0.75, 4.8, 0x94a3b8); // Scenic stone viewpoint terrace
      // Iconic white hillside monument lettering emblem ("LUBANGO" ridge accent) on front green slope!
      for (const lx of [-3.4, -2.3, -1.1, 0.0, 1.1, 2.3, 3.4]) {
        b.box(lx, 1.45, 3.9, 0.72, 0.95, 0.24, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.3 });
      }
      // Grand two-tier stepped white chapel pedestal
      const marble = 0xf8fafc;
      const plinthTrim = 0xe2e8f0;
      b.box(0, 4.55, -1.2, 3.6, 1.3, 3.4, plinthTrim);
      b.box(0, 5.85, -1.2, 2.4, 2.2, 2.2, marble);
      b.box(0, 5.9, 0.0, 0.85, 1.5, 0.16, 0x334155); // Chapel portal arch
      // Towering 30-meter white marble Cristo Rei statue with wide outstretched arms!
      b.box(0, 8.05, -1.2, 1.45, 3.8, 1.25, marble); // Robed body
      b.box(0, 11.85, -1.2, 1.25, 1.45, 1.15, marble); // Upper torso & shoulders
      b.box(0, 13.3, -1.2, 0.82, 0.92, 0.82, marble); // Head
      // Wide dramatic outstretched arms
      b.box(-2.55, 12.15, -1.2, 3.9, 0.72, 0.72, marble);
      b.box(2.55, 12.15, -1.2, 3.9, 0.72, 0.72, marble);
      // Warm golden monument uplights on the viewpoint plaza
      for (const ux of [-1.9, 1.9]) {
        b.box(ux, 4.55, 0.65, 0.32, 0.25, 0.32, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }
      return true;
    }

    case 'ao10ionadesert': {
      // Cold Atlantic surf lapping the edge of Angola's Namib coastal desert (front-left)
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0xd97706);
      b.box(-4.2, 0.45, 3.5, 4.4, 0.18, 4.6, 0x0369a1, { opacity: 0.85 });
      b.box(-2.2, 0.56, 3.4, 0.55, 0.14, 4.4, 0xf8fafc); // Atlantic white surf line
      // Sweeping sculpted apricot-gold & burnt-orange Namib sand dunes
      b.box(-1.6, 0.55, -2.0, 8.6, 1.8, 6.2, 0xf59e0b);
      b.box(-2.2, 2.35, -2.4, 6.2, 1.7, 4.4, 0xea580c);
      b.box(-2.6, 4.05, -2.7, 3.8, 1.35, 2.8, 0xf97316);
      // Rosy-terracotta granite inselberg peak rising behind the sand sea
      b.box(3.2, 0.55, -2.8, 5.2, 3.2, 4.6, 0x9a3412);
      b.box(3.4, 3.75, -2.9, 3.6, 2.6, 3.2, 0xb45309);
      b.box(3.5, 6.35, -3.0, 2.0, 1.7, 1.9, 0x7c2d12);
      // Iconic 1,500-year-old Welwitschia mirabilis desert living-fossil plant (front-right)!
      b.box(2.6, 0.55, 2.8, 4.6, 0.32, 4.4, 0xd6d3d1); // Gravelly fog-desert plain
      b.box(2.6, 0.87, 2.8, 1.05, 0.55, 0.95, 0x78350f); // Woody corky ancient crown
      // Two gnarled curling olive-green ribbon leaves radiating out across the sand
      b.box(1.2, 0.92, 2.6, 2.2, 0.22, 0.65, 0x4d7c0f);
      b.box(0.5, 0.88, 3.2, 1.3, 0.18, 0.55, 0x65a30d);
      b.box(4.0, 0.92, 3.0, 2.2, 0.22, 0.65, 0x4d7c0f);
      b.box(4.6, 0.88, 2.3, 1.3, 0.18, 0.55, 0x65a30d);
      b.box(2.6, 0.9, 3.8, 1.5, 0.2, 0.5, 0x84cc16);
      // Tiny desert-adapted gemsbok oryx standing on the dune ridge
      b.box(-0.6, 2.35, 0.3, 1.05, 0.55, 0.42, 0xd6d3d1);
      b.box(-1.0, 1.85, 0.3, 0.18, 0.52, 0.34, 0x1e293b);
      b.box(-0.2, 1.85, 0.3, 0.18, 0.52, 0.34, 0x1e293b);
      b.box(-1.25, 2.85, 0.3, 0.35, 0.45, 0.3, 0xf8fafc);
      b.box(-1.35, 3.3, 0.3, 0.12, 0.72, 0.12, 0x0f172a); // Straight oryx horns
      return true;
    }

    case 'ao10cuitoheadwaters': {
      // Pristine emerald peatland & golden sandbar basin of Cuando Cubango
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x15803d);
      // Braided crystal-turquoise source channels of the Cuito River feeding the Okavango!
      b.box(0, 0.52, 0, 12.2, 0.16, 3.4, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.28, opacity: 0.85 });
      b.box(-1.8, 0.52, 2.8, 3.4, 0.16, 4.8, 0x0284c7, { opacity: 0.84 });
      b.box(2.6, 0.52, -2.6, 3.6, 0.16, 4.8, 0x0ea5e9, { opacity: 0.84 });
      // Golden sunlit sandbars & lush papyrus peatland islands
      b.box(-3.6, 0.55, -2.8, 4.4, 0.55, 4.4, 0x16a34a);
      b.box(3.4, 0.55, 2.8, 4.6, 0.55, 4.4, 0xfde68a);
      b.box(3.8, 1.1, 3.0, 3.6, 0.35, 3.4, 0x22c55e);
      // Dense olive-green papyrus reed clusters lining the crystal channels
      for (const [rx, rz] of [
        [-4.8, 1.6],
        [-0.2, 2.4],
        [0.4, -2.2],
        [4.8, -1.8],
      ]) {
        b.box(rx, 0.65, rz, 1.35, 0.95, 1.15, 0x166534);
        b.box(rx, 1.6, rz, 1.1, 0.45, 0.9, 0x4ade80);
      }
      // Broad flat-topped Angolan Miombo woodland trees (layered emerald & warm amber canopies)
      for (const [tx, tz, topCol] of [
        [-4.2, -3.2, 0x15803d],
        [-2.2, -2.6, 0xd97706],
        [4.2, 3.1, 0x16a34a],
        [-4.4, 3.6, 0x15803d],
      ]) {
        b.box(tx, 1.1, tz, 0.42, 2.5, 0.42, 0x78350f);
        b.box(tx, 3.6, tz, 2.9, 0.72, 2.7, topCol);
        b.box(tx, 4.32, tz, 1.9, 0.48, 1.8, 0x22c55e);
      }
      // Sculpted rocky river bluff & highland water-tower plateau edge in rear-left
      b.box(-4.2, 1.1, -3.8, 3.6, 1.8, 2.8, 0x166534);
      b.box(-4.2, 2.9, -4.0, 2.6, 1.1, 2.0, 0x15803d);
      // Sculpted gray African savanna elephant & calf drinking beside the crystal Cuito River!
      b.box(1.4, 1.45, 2.1, 1.85, 1.15, 1.05, 0x64748b); // Adult body
      b.box(0.8, 0.75, 2.45, 0.38, 0.72, 0.35, 0x475569);
      b.box(2.0, 0.75, 2.45, 0.38, 0.72, 0.35, 0x475569);
      b.box(0.8, 0.75, 1.75, 0.38, 0.72, 0.35, 0x475569);
      b.box(2.0, 0.75, 1.75, 0.38, 0.72, 0.35, 0x475569);
      b.box(0.45, 1.75, 2.1, 0.85, 0.9, 0.85, 0x64748b); // Head & broad ears
      b.box(0.65, 1.85, 2.1, 0.25, 0.88, 1.45, 0x94a3b8); // Flared ears
      b.box(-0.08, 1.05, 2.1, 0.26, 0.95, 0.26, 0x64748b); // Trunk dipping to water
      b.box(0.05, 1.5, 2.38, 0.42, 0.14, 0.14, 0xfef3c7); // Ivory tusks
      b.box(0.05, 1.5, 1.82, 0.42, 0.14, 0.14, 0xfef3c7);
      // Young elephant calf standing right beside its mother
      b.box(2.6, 1.1, 0.6, 1.15, 0.72, 0.68, 0x94a3b8);
      b.box(2.1, 1.3, 0.6, 0.52, 0.55, 0.58, 0x94a3b8);
      return true;
    }

    // ==========================================
    // 🇲🇿 MOZAMBIQUE (+8)
    // ==========================================
    case 'mz10katembebridge': {
      // Shimmering deep-blue Maputo Bay shipping channel
      b.box(0, 0, 0, 13.4, 0.55, 10.6, 0x0369a1);
      b.box(0, 0.5, 0, 12.8, 0.14, 9.8, 0x0ea5e9, { opacity: 0.76 });
      // Coastal concrete abutments on Maputo (left) and Katembe (right) shores
      b.box(-5.9, 0.55, 0, 1.6, 2.9, 3.8, 0x94a3b8);
      b.box(5.9, 0.55, 0, 1.6, 2.9, 3.8, 0x94a3b8);
      // Two soaring 141-meter gleaming white twin H-pylons (Africa's longest suspension bridge!)
      const pylon = 0xf8fafc;
      const cable = 0xcbd5e1;
      for (const tx of [-3.3, 3.3]) {
        b.box(tx, 0.55, 0, 1.35, 1.25, 3.2, 0x64748b); // Marine concrete pier base
        // Twin vertical pylon legs
        b.box(tx, 1.8, -1.25, 0.58, 9.6, 0.58, pylon);
        b.box(tx, 1.8, 1.25, 0.58, 9.6, 0.58, pylon);
        // Three iconic H-frame horizontal crossbeams
        b.box(tx, 3.6, 0, 0.5, 0.48, 2.4, pylon);
        b.box(tx, 7.6, 0, 0.48, 0.48, 2.4, pylon);
        b.box(tx, 10.8, 0, 0.52, 0.55, 2.5, pylon);
        // Illuminated tower crown beacons
        b.box(tx, 11.4, -1.25, 0.28, 0.28, 0.28, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
        b.box(tx, 11.4, 1.25, 0.28, 0.28, 0.28, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }
      // Elevated steel-box highway deck spanning Maputo Bay
      b.box(0, 3.85, 0, 13.2, 0.48, 2.0, 0x334155);
      b.box(0, 4.33, 0, 13.2, 0.14, 1.7, 0x1e293b);
      b.box(0, 4.42, 0, 13.0, 0.08, 0.14, 0xfacc15); // Center highway stripe
      // Sweeping parabolic main suspension cables & vertical hanger rods
      for (let i = -5; i <= 5; i++) {
        const x = i * 0.6;
        const catY = 5.1 + (x * x) / 1.85;
        for (const cz of [-1.05, 1.05]) {
          b.box(x, catY, cz, 0.55, 0.2, 0.2, cable, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
          b.box(x, 4.33, cz, 0.08, Math.max(0.4, catY - 4.33), 0.08, 0xe2e8f0);
        }
      }
      // Backstay anchor cables sloping from towers to shores
      for (const side of [-1, 1]) {
        for (let s = 1; s <= 4; s++) {
          const bx = side * (3.3 + s * 0.62);
          const by = 10.9 - s * 1.65;
          b.box(bx, by, -1.05, 0.55, 0.2, 0.2, cable);
          b.box(bx, by, 1.05, 0.55, 0.2, 0.2, cable);
        }
      }
      // Miniature container ship sailing beneath the 60 m clearance span!
      b.box(0.0, 0.62, 2.8, 1.05, 0.45, 2.8, 0x991b1b);
      b.box(0.0, 1.07, 1.9, 0.82, 0.55, 0.65, 0xf8fafc);
      b.box(0.0, 1.07, 3.1, 0.72, 0.4, 1.1, 0xf97316);
      return true;
    }

    case 'mz10inhacalighthouse': {
      // Crystal turquoise Maputo Bay coral lagoon & white Portuguese Island sandbar
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.5, 0, 12.2, 0.14, 11.2, 0x06b6d4, { opacity: 0.78 });
      // White tidal sandbar & vibrant shallow coral patches (front-right)
      b.box(3.2, 0.55, 3.2, 4.2, 0.3, 2.6, 0xfef3c7);
      b.box(-3.6, 0.55, 3.5, 1.5, 0.35, 1.3, 0xf97316); // Orange coral bommie
      b.box(-1.8, 0.55, 4.1, 1.2, 0.32, 1.1, 0xec4899); // Pink reef coral
      // Lush green forested coastal dune bluff of northern Inhaca Island
      b.box(-0.6, 0.55, -1.4, 8.6, 1.5, 6.8, 0x15803d);
      b.box(-0.6, 2.05, -1.6, 7.2, 1.05, 5.4, 0x16a34a);
      // Iconic 1894 Cabo da Inhaca 31-meter Red-and-White Banded Lighthouse!
      const bandColors = [0xf8fafc, 0xdc2626, 0xf8fafc, 0xdc2626, 0xf8fafc, 0xdc2626];
      for (let i = 0; i < bandColors.length; i++) {
        const w = 2.2 - i * 0.18;
        b.box(-0.8, 3.1 + i * 1.35, -1.8, w, 1.35, w, bandColors[i]);
      }
      // Black iron gallery deck, radiant maritime lantern & crimson dome cap
      b.box(-0.8, 11.2, -1.8, 1.85, 0.32, 1.85, 0x1e293b);
      b.box(-0.8, 11.52, -1.8, 1.15, 1.2, 1.15, 0xfef08a, {
        emissive: 0xf59e0b,
        emissiveIntensity: 1.25,
      });
      b.box(-0.8, 12.72, -1.8, 1.35, 0.55, 1.35, 0xb91c1c);
      b.box(-0.8, 13.27, -1.8, 0.25, 0.7, 0.25, 0x1e293b);
      // White lighthouse keeper's cottage with red roof & swaying island palms
      b.box(2.1, 3.1, -1.2, 2.2, 1.35, 1.8, 0xf8fafc);
      b.box(2.1, 4.45, -1.2, 2.45, 0.42, 2.0, 0xdc2626);
      for (const [px, pz] of [
        [-3.6, 0.2],
        [2.6, 0.8],
      ]) {
        b.box(px, 2.0, pz, 0.28, 2.5, 0.28, 0x78350f);
        b.box(px, 4.5, pz, 1.6, 0.48, 1.6, 0x22c55e);
      }
      return true;
    }

    case 'mz10bilenelagoon': {
      // Split paradise: deep Indian Ocean surf (rear) + calm emerald Uembje Lagoon (front)!
      b.box(0, 0, -4.0, 12.8, 0.55, 3.6, 0x0369a1);
      b.box(0, 0.52, -3.2, 12.2, 0.14, 0.55, 0xf8fafc); // Breaking ocean foam wave
      // Calm shimmering emerald-turquoise Uembje Lagoon in center-front
      b.box(0, 0, 1.8, 12.8, 0.55, 8.2, 0x14b8a6);
      b.box(0, 0.5, 1.4, 12.2, 0.14, 6.2, 0x2dd4bf, { opacity: 0.78 });
      // Sculpted ivory-white coastal barrier sand dune ridge with narrow tidal mouth!
      b.box(-3.6, 0.55, -1.6, 5.4, 1.9, 2.5, 0xfef3c7);
      b.box(-3.8, 2.45, -1.7, 4.2, 1.15, 1.7, 0xfffbeb);
      b.box(3.9, 0.55, -1.6, 4.8, 1.65, 2.5, 0xfef3c7);
      b.box(4.1, 2.2, -1.7, 3.4, 0.95, 1.6, 0xfffbeb);
      // Narrow turquoise tidal mouth opening between the two white barrier spits
      b.box(0.4, 0.52, -1.6, 2.6, 0.16, 2.8, 0x06b6d4, { opacity: 0.85 });
      // Golden palm-lined Bilene resort beach in foreground
      b.box(0, 0.55, 4.6, 12.8, 0.52, 2.6, 0xfde68a);
      // Three charming thatched-roof Mozambican beach casitas
      for (const cx of [-3.8, 0.0, 3.8]) {
        b.box(cx, 1.07, 4.6, 1.45, 1.05, 1.35, 0xfef3c7);
        b.box(cx, 2.12, 4.6, 1.85, 0.45, 1.75, 0xb45309);
        b.box(cx, 2.57, 4.6, 1.1, 0.4, 1.05, 0x92400e);
        b.box(cx, 1.45, 3.9, 0.48, 0.55, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      }
      // Swaying coconut palms & colorful lagoon kayaks
      for (const px of [-2.0, 2.0, 5.4]) {
        b.box(px, 1.07, 4.8, 0.26, 2.6, 0.26, 0x78350f);
        b.box(px, 3.67, 4.8, 1.65, 0.45, 1.65, 0x16a34a);
      }
      b.box(-1.6, 0.62, 1.6, 1.85, 0.24, 0.5, 0xf97316); // Orange kayak
      b.box(2.2, 0.62, 2.1, 1.85, 0.24, 0.5, 0xfacc15); // Yellow kayak
      return true;
    }

    case 'mz10mountbinga': {
      // Emerald montane valley of Chimanimani National Park
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0x166534);
      b.box(0, 0.75, 0, 12.2, 0.4, 11.0, 0x15803d);
      // Gleaming pale silver-gray & ivory Precambrian quartzite spires of Mount Binga (2,436 m)!
      const qLight = 0xe2e8f0;
      const qMid = 0xcbd5e1;
      const qDark = 0x94a3b8;
      // Central crowning Mount Binga quartzite tower
      b.box(0, 1.15, -1.6, 6.2, 2.8, 5.4, qDark);
      b.box(-0.2, 3.95, -1.8, 4.6, 3.1, 4.0, qMid);
      b.box(-0.3, 7.05, -2.0, 3.1, 2.8, 2.8, qLight);
      b.box(-0.3, 9.85, -2.0, 1.7, 2.1, 1.7, 0xf8fafc);
      // Castle-like jagged flanking Chimanimani quartzite pinnacles
      b.box(-4.0, 1.15, -0.8, 2.8, 4.2, 3.2, qMid);
      b.box(-4.2, 5.35, -0.9, 1.6, 3.0, 1.8, qLight);
      b.box(3.8, 1.15, -1.2, 3.0, 4.8, 3.4, qDark);
      b.box(3.9, 5.95, -1.3, 1.8, 3.2, 2.0, qLight);
      b.box(3.9, 9.15, -1.3, 0.9, 1.4, 0.9, 0xf8fafc);
      // Crystal highland waterfall plunging down the central cleft into an emerald plunge pool!
      b.box(1.5, 1.2, 0.6, 0.75, 5.8, 0.45, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.48 });
      b.box(1.5, 1.12, 2.6, 3.2, 0.22, 3.4, 0x0ea5e9, { opacity: 0.84 });
      // Warm ochre prehistoric San rock-art overhang cliff on front-left
      b.box(-3.6, 1.15, 2.8, 2.8, 1.85, 1.9, 0xd97706);
      b.box(-3.6, 2.0, 3.78, 1.4, 0.55, 0.1, 0x991b1b); // Red ochre rock art band
      // Montane forest tufts dotting the lush valley
      for (const [tx, tz] of [
        [-1.4, 3.6],
        [4.4, 2.8],
        [4.8, 1.2],
      ]) {
        b.box(tx, 1.15, tz, 1.15, 1.25, 1.15, 0x22c55e);
      }
      return true;
    }

    case 'mz10cahorabassa': {
      // Deep sapphire Zambezi reservoir behind the dam & misty turquoise gorge river in front
      b.box(0, 0, 3.2, 12.8, 0.55, 5.6, 0x0284c7);
      b.box(0, 0.5, 3.4, 7.6, 0.16, 5.0, 0x38bdf8, { opacity: 0.82 });
      b.box(0, 0, -3.2, 12.8, 4.9, 5.4, 0x0369a1); // High reservoir water behind arch dam
      b.box(0, 4.9, -3.2, 12.2, 0.16, 5.0, 0x0ea5e9, { opacity: 0.82 });
      // Towering sheer red-granite walls of the Cahora Bassa Gorge pinching inward!
      const redRock = 0x9a3412;
      const warmRock = 0xb45309;
      b.box(-4.6, 0.55, 0.4, 3.8, 6.2, 10.6, redRock);
      b.box(-4.9, 6.75, 0.2, 3.0, 2.6, 9.6, warmRock);
      b.box(-5.0, 9.35, 0.0, 2.6, 0.55, 8.6, 0x15803d); // Gorge rim bush
      b.box(4.6, 0.55, 0.4, 3.8, 6.2, 10.6, redRock);
      b.box(4.9, 6.75, 0.2, 3.0, 2.6, 9.6, warmRock);
      b.box(5.0, 9.35, 0.0, 2.6, 0.55, 8.6, 0x15803d);
      // Monumental 171 m Double-Curvature Concrete Arch Wall of Cahora Bassa Dam!
      const concrete = 0xe2e8f0;
      const concreteShade = 0xcbd5e1;
      // Curved arch segments wedged smoothly between the canyon cliffs
      b.box(-2.1, 0.55, -0.35, 1.9, 6.2, 1.35, concreteShade);
      b.box(2.1, 0.55, -0.35, 1.9, 6.2, 1.35, concreteShade);
      b.box(0.0, 0.55, -0.85, 2.8, 6.2, 1.45, concrete);
      // Top dam crest roadway & hydro gantry crane
      b.box(0, 6.75, -0.55, 6.4, 0.48, 1.35, 0xf8fafc);
      b.box(-1.6, 7.23, -0.55, 0.85, 0.9, 0.75, 0xf59e0b); // Yellow spillway gantry crane
      // Roaring white-and-cyan sluice spillway arcs plunging into the misty canyon!
      for (const sx of [-1.2, 0.0, 1.2]) {
        b.box(sx, 3.6, 0.15, 0.65, 0.55, 0.9, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.6 });
        b.box(sx, 2.1, 0.95, 0.68, 1.85, 0.85, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.48 });
        b.box(sx, 0.65, 1.75, 0.95, 1.65, 1.15, 0xf8fafc, { opacity: 0.88 }); // Billowing mist plume
      }
      return true;
    }

    case 'mz10mountnamuli': {
      // Lush Zambézia Province base with stepped velvet-emerald Gurúè Tea Estates!
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0x15803d);
      // Vibrant sculpted emerald & lime-green terraced tea plantation hills in foreground
      b.box(0, 0.75, 2.8, 12.2, 0.65, 5.4, 0x22c55e);
      b.box(-2.4, 1.4, 2.6, 5.4, 0.6, 3.8, 0x4ade80);
      b.box(2.8, 1.4, 3.0, 5.2, 0.6, 3.4, 0x16a34a);
      b.box(0.0, 2.0, 2.1, 7.6, 0.55, 2.6, 0x22c55e);
      // Crisp red-earth tea picker estate path & whitewashed Gurúè tea estate house
      b.box(-0.2, 1.38, 4.4, 1.1, 0.16, 2.6, 0xb45309);
      b.box(3.4, 2.0, 3.1, 2.0, 1.1, 1.5, 0xf8fafc);
      b.box(3.4, 3.1, 3.1, 2.25, 0.36, 1.7, 0xdc2626);
      // Colossal sheer rounded 2,419-meter granite dome of Mount Namuli ("Sky Island")!
      const domeMid = 0x64748b;
      const domeLight = 0x94a3b8;
      const domeDark = 0x475569;
      b.box(0, 1.4, -2.0, 9.6, 2.8, 5.6, 0x166534); // Misty cloud-forest shoulders
      b.box(0, 4.2, -2.2, 7.4, 3.4, 4.6, domeMid);
      b.box(0, 7.6, -2.3, 5.8, 2.6, 3.8, domeLight);
      b.box(0, 10.2, -2.3, 4.0, 1.5, 2.8, domeMid);
      b.box(0, 11.7, -2.3, 2.4, 0.75, 1.8, domeLight); // Rounded monolithic granite crown
      // Dark vertical granite rainwater streaks on the sheer face
      for (const sx of [-1.8, 0.0, 1.7]) {
        b.box(sx, 4.5, 0.12, 0.55, 5.4, 0.22, domeDark);
      }
      // Wispy translucent highland mist clouds wreathing the sky-island dome
      b.box(-3.6, 7.4, -0.4, 3.1, 0.7, 1.5, 0xf8fafc, { opacity: 0.76 });
      b.box(3.5, 8.6, -1.2, 2.9, 0.65, 1.4, 0xf8fafc, { opacity: 0.72 });
      return true;
    }

    case 'mz10lakeniassa': {
      // Crystal-clear turquoise-to-cobalt Rift Valley Lake Niassa waters
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0369a1);
      b.box(0.6, 0.5, 1.4, 11.2, 0.14, 8.6, 0x06b6d4, { opacity: 0.78 });
      // Bright iridescent endemic cichlid fish reef glinting in the shallow clear cove!
      b.box(2.4, 0.56, 3.2, 0.65, 0.22, 0.45, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      b.box(3.5, 0.56, 2.4, 0.6, 0.22, 0.42, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.7 });
      b.box(1.5, 0.56, 3.9, 0.55, 0.22, 0.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.75 });
      // Curved golden sand cove & sun-warmed Rift Valley granite boulder headlands
      b.box(-1.6, 0.55, -2.4, 8.6, 0.55, 5.2, 0xfde68a);
      b.box(-4.4, 0.55, 0.8, 3.8, 0.52, 5.6, 0xfef08a);
      // Smooth stacked tan-and-gray lakeside granite boulders
      const boulders: [number, number, number, number, number][] = [
        [-4.5, 1.05, -2.8, 2.8, 2.4],
        [-3.8, 3.45, -3.0, 1.9, 1.6],
        [-4.8, 1.05, 0.4, 2.4, 1.8],
        [2.6, 0.55, -3.4, 3.0, 2.2],
        [3.1, 2.75, -3.6, 1.8, 1.4],
      ];
      for (const [bx, by, bz, bw, bh] of boulders) {
        b.box(bx, by, bz, bw, bh, bw * 0.88, 0xa8a29e);
        b.box(bx, by + bh, bz, bw * 0.7, 0.45, bw * 0.65, 0xd6d3d1);
      }
      // Shady lush mango trees & Metangula lakeside hut
      b.box(-0.6, 1.1, -3.2, 2.2, 1.25, 1.7, 0xfef3c7);
      b.box(-0.6, 2.35, -3.2, 2.55, 0.45, 2.0, 0xb45309);
      b.box(-2.4, 1.1, -1.6, 0.42, 2.1, 0.42, 0x78350f);
      b.box(-2.4, 3.2, -1.6, 2.4, 1.45, 2.2, 0x15803d);
      b.box(-2.4, 4.65, -1.6, 1.5, 0.55, 1.4, 0x22c55e);
      // Hand-carved brown wooden almadia dugout canoe gliding across the golden cove
      b.box(-0.5, 0.62, 2.2, 2.9, 0.34, 0.62, 0x78350f);
      b.box(-0.3, 0.96, 2.2, 0.36, 0.55, 0.36, 0xef4444); // Lake fisherman
      // Glowing crimson Rift Valley sunset orb over the distant horizon
      b.box(4.2, 5.2, -4.4, 1.4, 1.4, 0.4, 0xfb923c, { emissive: 0xf97316, emissiveIntensity: 1.1 });
      return true;
    }

    case 'mz10pembabay': {
      // Electric-turquoise Pemba Bay & vibrant offshore Wimbe coral drop-off
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.5, 2.6, 12.2, 0.14, 6.2, 0x06b6d4, { opacity: 0.78 });
      // Vibrant coral reef drop-off right off the sand
      b.box(3.4, 0.55, 3.8, 2.0, 0.42, 1.6, 0xec4899);
      b.box(1.4, 0.55, 4.2, 1.7, 0.38, 1.4, 0xf97316);
      b.box(4.8, 0.55, 2.2, 1.6, 0.38, 1.5, 0x2dd4bf);
      // Sweeping powdery ivory-white crescent of Wimbe Beach
      b.box(0, 0.55, -2.2, 12.6, 0.65, 6.6, 0xfffbeb);
      b.box(0, 1.2, -3.2, 12.2, 0.3, 4.2, 0xfef3c7);
      // Two unmistakable colossal ancient coastal Baobab trees framing Wimbe Beach!
      const baobabTrunks: [number, number, number][] = [
        [-3.4, -2.4, 4.2],
        [3.6, -2.8, 3.7],
      ];
      for (const [bx, bz, bh] of baobabTrunks) {
        // Massive swollen bottle-shaped silver-ochre baobab trunk
        b.box(bx, 1.45, bz, 2.1, bh * 0.55, 2.1, 0xa8a29e);
        b.box(bx, 1.45 + bh * 0.55, bz, 1.65, bh * 0.45, 1.65, 0x78716c);
        // Wide gnarled root-like upper branches & lush green foliage tufts
        b.box(bx - 1.3, 1.45 + bh, bz, 1.6, 0.42, 0.55, 0x78716c);
        b.box(bx + 1.3, 1.45 + bh, bz, 1.6, 0.42, 0.55, 0x78716c);
        b.box(bx, 1.45 + bh, bz + 1.1, 0.55, 0.42, 1.4, 0x78716c);
        b.box(bx, 1.85 + bh, bz, 4.1, 0.95, 3.6, 0x15803d);
        b.box(bx, 2.8 + bh, bz, 2.7, 0.65, 2.4, 0x22c55e);
      }
      // Thatched coastal Makonde art pavilion & carved ebony Ujamaa ("Tree of Life") totem!
      b.box(0.1, 1.45, -2.5, 2.6, 1.5, 2.0, 0xfef3c7);
      b.box(0.1, 2.95, -2.5, 3.1, 0.55, 2.5, 0xb45309);
      b.box(0.1, 3.5, -2.5, 2.1, 0.45, 1.6, 0x92400e);
      // Dark sculpted Makonde ebony totem standing on the promenade
      b.box(0.1, 1.45, -0.4, 0.52, 2.35, 0.52, 0x1c1917);
      b.box(0.1, 2.15, -0.4, 0.78, 0.35, 0.78, 0x44403c);
      b.box(0.1, 3.05, -0.4, 0.72, 0.35, 0.72, 0x44403c);
      // White lateen-sail Mozambican dhow gliding across Pemba Bay
      b.box(-2.4, 0.62, 3.2, 2.3, 0.42, 0.8, 0x92400e);
      b.box(-2.4, 1.04, 3.2, 0.16, 2.4, 0.16, 0x78350f);
      b.box(-1.8, 1.9, 3.2, 1.6, 1.45, 0.14, 0xffffff);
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
