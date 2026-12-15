import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Russia, Switzerland, Norway, Indonesia,
// Vietnam, Argentina, Morocco, New Zealand, Portugal, and Kenya (50 models)
export function buildTenMoreBatch2VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇷🇺 RUSSIA
    // ==========================================
    case 'baikal': {
      // Crystal frozen Lake Baikal sapphire ice + Shaman Rock + glowing turquoise ice shards
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(-2.8, 0.55, -2.2, 4.8, 4.2, 4.0, 0x94a3b8); // Shaman Rock marble crag
      b.box(-2.8, 4.75, -2.2, 3.2, 1.8, 2.8, 0xe2e8f0);
      // Crystalline fractured turquoise ice shards jutting from the frozen lake!
      b.box(2.2, 0.55, 1.8, 1.4, 3.0, 1.0, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.6, opacity: 0.88 });
      b.box(3.8, 0.55, 0.6, 1.2, 2.2, 0.9, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5, opacity: 0.88 });
      b.box(0.4, 0.55, 3.0, 1.8, 1.8, 0.9, 0xe0f2fe, { opacity: 0.88 });
      // Cute grey voxel Baikal Nerpa seal resting on snow shelf
      b.box(-1.6, 0.55, 2.2, 2.2, 0.8, 1.2, 0x64748b);
      b.box(-0.4, 1.0, 2.2, 0.85, 0.8, 0.9, 0x94a3b8);
      return true;
    }

    case 'hermitage': {
      b.box(0, 0, 0, 12.4, 0.65, 10.6, 0x475569);
      const mint = 0x34d399;
      const white = 0xf8fafc;
      const gold = 0xfbbf24;
      b.box(0, 0.65, -0.4, 11.0, 3.8, 6.2, mint);
      // Crisp white Baroque columns across front facade
      for (const cx of [-4.6, -2.6, 0, 2.6, 4.6]) {
        b.box(cx, 0.65, 2.75, 0.6, 3.8, 0.3, white);
      }
      b.box(0, 4.45, -0.4, 11.4, 0.65, 6.6, white);
      b.box(0, 5.1, -0.4, 10.6, 0.5, 5.8, 0x334155);
      b.box(0, 5.1, 2.4, 3.8, 1.2, 0.7, gold, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      return true;
    }

    case 'kamchatka': {
      b.box(0, 0, 0, 12.2, 0.75, 11.4, 0x166534);
      // Twin dramatic snow-cloaked Pacific Kamchatka volcanoes
      b.box(-2.2, 0.75, -1.6, 7.0, 2.8, 5.8, 0x334155);
      b.box(-2.2, 3.55, -1.6, 4.8, 2.6, 4.2, 0xe2e8f0);
      b.box(-2.2, 6.15, -1.6, 2.4, 2.2, 2.2, 0xffffff);
      b.box(-2.2, 8.5, -1.6, 1.4, 1.4, 1.4, 0xf8fafc, { opacity: 0.75 }); // volcanic plume
      b.box(3.4, 0.75, -2.4, 4.8, 2.6, 4.4, 0x475569);
      b.box(3.4, 3.35, -2.4, 2.8, 2.2, 2.8, 0xf8fafc);
      // Steaming Valley of Geysers turquoise pool in foreground
      b.box(1.8, 0.7, 2.8, 4.2, 0.25, 3.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.5 });
      b.box(1.8, 1.6, 2.8, 1.2, 2.2, 1.2, 0xf8fafc, { opacity: 0.8 });
      return true;
    }

    case 'kizhi': {
      b.box(0, 0, 0, 11.6, 0.65, 11.2, 0x2d7a4a);
      const log = 0x8f6b4b;
      const silver = 0xcbd5e1;
      // Nail-free tiered Karelian pine base + cascading silvery aspen-shingle onion domes!
      b.box(0, 0.65, 0, 7.2, 3.4, 7.2, log);
      b.corners(3.0, 4.05, 1.6, 1.6, 1.6, silver);
      b.corners(3.0, 5.65, 0.7, 1.0, 0.7, 0xe2e8f0);
      b.box(0, 4.05, 0, 5.0, 2.8, 5.0, log);
      b.corners(2.0, 6.85, 1.3, 1.4, 1.3, silver);
      b.box(0, 6.85, 0, 3.2, 2.6, 3.2, log);
      b.box(0, 9.45, 0, 2.2, 1.8, 2.2, 0xe2e8f0);
      b.box(0, 11.25, 0, 0.4, 1.5, 0.4, 0xfbbf24);
      return true;
    }

    case 'transsiberian': {
      b.box(0, 0, 0, 12.6, 0.75, 10.2, 0xe2e8f0); // snowy taiga floor
      b.box(0, 0.75, 1.0, 12.6, 0.35, 1.8, 0x475569); // transcontinental rail bed
      // Iconic crimson-and-gold Trans-Siberian locomotive & passenger carriage!
      b.box(-2.4, 1.1, 1.0, 5.4, 2.2, 1.8, 0xb91c1c);
      b.box(-2.4, 2.2, 1.92, 4.8, 0.35, 0.1, 0xfacc15); // golden stripe
      b.box(-4.6, 3.3, 1.0, 0.85, 1.1, 0.85, 0x1e293b); // stack
      b.box(-4.6, 4.5, 1.0, 1.6, 0.9, 1.4, 0xf8fafc, { opacity: 0.75 });
      b.box(3.4, 1.1, 1.0, 5.2, 2.1, 1.8, 0x15803d); // emerald passenger car
      b.box(3.4, 2.1, 1.92, 4.2, 0.65, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Frosted Siberian pines behind rail
      for (const px of [-3.8, 0, 3.8]) {
        b.box(px, 0.75, -2.8, 2.2, 2.6, 2.2, 0x166534);
        b.box(px, 3.35, -2.8, 1.5, 2.0, 1.5, 0xf8fafc);
      }
      return true;
    }

    // ==========================================
    // 🇨🇭 SWITZERLAND
    // ==========================================
    case 'matterhorn': {
      b.box(0, 0, 0, 12.0, 0.8, 11.2, 0x166534);
      // Iconic sharp curved four-faced pyramid of the Matterhorn!
      b.box(-0.6, 0.8, -1.6, 7.6, 2.6, 6.2, 0x475569);
      b.box(-0.5, 3.4, -1.6, 5.4, 2.8, 4.6, 0x64748b);
      b.box(-0.3, 6.2, -1.6, 3.4, 2.8, 3.0, 0xe2e8f0);
      b.box(0.0, 9.0, -1.6, 1.6, 2.6, 1.6, 0xffffff); // signature slightly hooked horn!
      // Red Swiss Gornergrat cog railway train & Zermatt chalet
      b.box(1.4, 0.8, 3.2, 5.2, 1.1, 1.2, 0xdc2626);
      b.box(1.4, 1.4, 3.85, 4.2, 0.45, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      b.box(-3.6, 0.8, 2.8, 2.6, 1.6, 2.2, 0x92400e);
      b.box(-3.6, 2.4, 2.8, 3.0, 0.6, 2.6, 0xf8fafc);
      return true;
    }

    case 'jetdeau': {
      b.box(0, 0, 0, 12.2, 0.55, 11.6, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 }); // Lake Geneva
      b.box(-2.4, 0.55, 0, 7.0, 0.5, 1.6, 0x94a3b8); // stone jetty
      // Soaring 140 m sparkling white water plume!
      b.box(0.8, 1.05, 0, 0.9, 5.2, 0.9, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.6 });
      b.box(0.8, 6.25, 0, 1.4, 4.4, 1.4, 0xf8fafc, { emissive: 0xe0f2fe, emissiveIntensity: 0.4, opacity: 0.9 });
      b.box(0.8, 10.65, 0, 2.0, 2.4, 2.0, 0xffffff, { opacity: 0.82 });
      // White Lake Geneva sailboat
      b.box(-3.0, 0.55, 3.2, 2.4, 0.45, 1.0, 0xffffff);
      b.box(-3.0, 1.0, 3.2, 0.2, 2.2, 0.2, 0x64748b);
      b.box(-2.7, 1.4, 3.2, 1.2, 1.5, 0.15, 0xf8fafc);
      return true;
    }

    case 'lauterbrunnen': {
      b.box(0, 0, 0, 12.0, 0.8, 11.2, 0x22c55e); // emerald glacial valley
      // Sheer 300 m Bernese limestone wall + silver Staubbach Falls
      b.box(-2.4, 0.8, -2.6, 7.6, 8.2, 3.6, 0x64748b);
      b.box(-2.4, 9.0, -2.6, 7.6, 0.8, 3.8, 0x15803d);
      b.box(-1.6, 0.8, -0.65, 1.2, 8.2, 0.45, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.55 });
      // Swiss village church steeple & timber chalet
      b.box(2.8, 0.8, 1.6, 2.8, 2.2, 3.6, 0xf8fafc);
      b.box(2.8, 3.0, 0.4, 1.3, 3.4, 1.3, 0xf8fafc);
      b.box(2.8, 6.4, 0.4, 1.0, 1.8, 1.0, 0x334155);
      b.box(-2.6, 0.8, 2.8, 3.2, 1.8, 2.6, 0x92400e);
      b.box(-2.6, 2.6, 2.8, 3.8, 0.7, 3.0, 0xb45309);
      return true;
    }

    case 'lucernebridge': {
      b.box(0, 0, 0, 12.6, 0.55, 9.8, 0x0d9488); // emerald Reuss River
      // Diagonal covered wooden Chapel Bridge with crimson geranium flower boxes!
      b.box(0, 1.6, 0, 12.2, 1.1, 2.0, 0x92400e);
      b.box(0, 2.7, 0, 12.4, 0.9, 2.4, 0x78350f);
      b.box(0, 1.8, 1.1, 11.8, 0.4, 0.35, 0xf43f5e); // crimson geranium boxes!
      b.box(0, 1.8, -1.1, 11.8, 0.4, 0.35, 0xf43f5e);
      for (const px of [-4.2, -1.4, 1.4, 4.2]) {
        b.box(px, 0.55, 0, 0.6, 1.05, 1.8, 0x5c341d);
      }
      // Iconic octagonal stone Water Tower (Wasserturm) beside bridge
      b.box(2.4, 0.55, -2.6, 3.2, 5.2, 3.2, 0xd6cfc2);
      b.box(2.4, 5.75, -2.6, 3.6, 2.2, 3.6, 0xb45309);
      b.box(2.4, 7.95, -2.6, 1.8, 1.4, 1.8, 0x92400e);
      return true;
    }

    case 'landwasser': {
      b.box(0, 0, 0, 12.6, 0.7, 10.2, 0x166534);
      // Sheer rock cliff on right side with dark railway tunnel portal!
      b.box(4.4, 0.7, 0, 3.8, 8.2, 6.8, 0x64748b);
      b.box(2.45, 5.8, 0, 0.4, 1.8, 1.6, 0x0f172a); // tunnel mouth
      // Six soaring limestone railway viaduct piers
      const lime = 0xd6cfc2;
      for (const px of [-4.8, -2.6, -0.4, 1.8]) {
        b.box(px, 0.7, 0, 1.1, 5.0, 1.8, lime);
      }
      b.box(-1.6, 5.7, 0, 8.6, 0.75, 1.9, lime);
      // Bright red Glacier Express panoramic train crossing viaduct!
      b.box(-1.2, 6.45, 0, 6.4, 1.15, 1.25, 0xdc2626);
      b.box(-1.2, 6.95, 0.65, 5.4, 0.45, 0.1, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.65 });
      return true;
    }

    // ==========================================
    // 🇳🇴 NORWAY
    // ==========================================
    case 'geiranger': {
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x0369a1); // deep sapphire glacial fjord
      // Sheer 800 m fjord cliff walls on both flanks
      b.box(-4.2, 0.55, -0.6, 3.8, 6.8, 9.6, 0x334155);
      b.box(-4.2, 7.35, -0.6, 3.8, 0.9, 9.6, 0x15803d);
      b.box(4.2, 0.55, -1.0, 3.8, 6.2, 9.0, 0x475569);
      b.box(4.2, 6.75, -1.0, 3.8, 0.9, 9.0, 0x166534);
      // Seven Sisters twin silver waterfall ribbons plunging into fjord
      b.box(-2.2, 0.55, -2.2, 0.4, 6.8, 0.6, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      b.box(-2.2, 0.55, 0.2, 0.4, 6.8, 0.6, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      // White fjord cruise vessel gliding between cliffs
      b.box(0.2, 0.55, 2.2, 1.6, 0.85, 3.8, 0xffffff);
      b.box(0.2, 1.4, 2.2, 1.2, 0.65, 2.4, 0x38bdf8);
      return true;
    }

    case 'lofoten': {
      b.box(0, 0, 2.2, 12.2, 0.55, 6.8, 0x0c4a6e); // Arctic fjord cove
      // Jagged snowy Lofoten granite mountain wall
      b.box(-2.6, 0.55, -2.6, 6.0, 5.2, 4.2, 0x334155);
      b.box(-2.6, 5.75, -2.6, 3.4, 2.6, 2.8, 0xf8fafc);
      b.box(2.8, 0.55, -2.8, 5.6, 4.6, 4.0, 0x475569);
      b.box(2.8, 5.15, -2.8, 3.2, 2.2, 2.6, 0xe2e8f0);
      // Dancing emerald Northern Lights overhead!
      b.box(0, 9.4, -2.2, 7.6, 1.3, 0.45, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 1.15, opacity: 0.85 });
      // Iconic crimson wooden Rorbu cabins perched on stilts over water!
      for (const rx of [-2.4, 1.6]) {
        b.box(rx, 0.55, 1.4, 2.8, 0.7, 2.4, 0x78350f); // timber dock stilts
        b.box(rx, 1.25, 1.4, 2.6, 1.8, 2.2, 0xdc2626); // crimson cabin
        b.box(rx, 3.05, 1.4, 3.0, 0.7, 2.6, 0xf8fafc); // snowy roof
        b.box(rx, 1.8, 2.55, 0.9, 0.65, 0.15, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      return true;
    }

    case 'pulpitrock': {
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x0284c7); // Lysefjord far below
      // Dramatic 604 m sheer flat-topped granite Preikestolen overhang!
      b.box(-2.2, 0.55, -1.6, 7.6, 7.4, 5.6, 0x64748b);
      b.box(0.6, 6.2, 1.2, 4.8, 1.8, 4.6, 0x94a3b8); // flat square jutting tabletop!
      b.box(0.6, 8.0, 1.2, 4.6, 0.35, 4.4, 0xcbd5e1);
      return true;
    }

    case 'stavechurch': {
      b.box(0, 0, 0, 11.4, 0.75, 10.6, 0x15803d);
      const tar = 0x292524;
      const wood = 0x44403c;
      // Cascading dark pine-tar Viking stave roofs
      b.box(0, 0.75, 0, 7.2, 2.0, 7.2, wood);
      b.box(0, 2.75, 0, 7.8, 1.1, 7.8, tar);
      b.box(0, 3.85, 0, 5.2, 2.0, 5.2, wood);
      b.box(0, 5.85, 0, 5.8, 1.2, 5.8, tar);
      b.box(0, 7.05, 0, 3.2, 2.2, 3.2, wood);
      b.box(0, 9.25, 0, 2.2, 2.4, 2.2, tar);
      // Iconic carved Viking dragon-head gable horns!
      b.box(0, 7.4, 3.2, 0.45, 1.4, 0.85, 0x78350f);
      b.box(0, 7.4, -3.2, 0.45, 1.4, 0.85, 0x78350f);
      b.box(0, 11.65, 0, 0.4, 1.6, 0.4, 0x78350f);
      return true;
    }

    case 'tromso': {
      b.box(0, 0, 0, 12.0, 0.75, 11.2, 0xe2e8f0);
      // Telescoping white glacial concrete prism triangles!
      for (let i = 0; i < 5; i++) {
        const w = 6.2 - i * 1.1;
        b.box(0, 0.75 + i * 1.5, 0, w, 1.5, 7.4 - i * 0.6, i % 2 === 0 ? 0xffffff : 0xf1f5f9);
      }
      // Glowing stained-glass mosaic triangular entrance
      b.box(0, 1.4, 3.8, 3.2, 4.4, 0.25, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.9 });
      // Aurora Borealis ribbon overhead
      b.box(0, 9.4, -1.0, 8.0, 1.2, 0.45, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 1.15, opacity: 0.85 });
      return true;
    }

    // ==========================================
    // 🇮🇩 INDONESIA
    // ==========================================
    case 'balitemple': {
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.3 });
      b.box(0, 0.55, 0, 8.0, 0.25, 7.6, 0xe0f2fe); // foaming surf ring
      b.box(0, 0.55, 0, 6.8, 2.6, 6.2, 0x44403c); // volcanic sea rock outcrop
      // Balinese dark palm-fiber tiered Meru pagoda!
      b.box(0, 3.15, 0, 3.6, 1.4, 3.6, 0x92400e);
      for (let i = 0; i < 5; i++) {
        const w = 4.4 - i * 0.65;
        b.box(0, 4.55 + i * 1.0, 0, w, 0.7, w, 0x1c1917);
        b.box(0, 5.25 + i * 1.0, 0, w * 0.65, 0.3, w * 0.65, 0x78350f);
      }
      b.box(0, 9.55, 0, 0.4, 1.0, 0.4, 0xfbbf24);
      return true;
    }

    case 'borobudur': {
      b.box(0, 0, 0, 12.0, 0.7, 12.0, 0x15803d); // Javanese emerald valley
      const andesite = 0x57534e;
      const lightStone = 0x78716c;
      // Stepped volcanic-stone mandala terraces
      for (let i = 0; i < 4; i++) {
        const w = 10.0 - i * 1.75;
        b.box(0, 0.7 + i * 1.2, 0, w, 1.2, w, i % 2 === 0 ? andesite : lightStone);
      }
      // Ring of bell-shaped stupas + colossal central dome
      b.corners(2.0, 5.5, 1.0, 1.4, 1.0, lightStone);
      b.box(0, 5.5, 0, 2.8, 2.2, 2.8, andesite);
      b.box(0, 7.7, 0, 1.4, 1.4, 1.4, lightStone);
      b.box(0, 9.1, 0, 0.45, 1.2, 0.45, andesite);
      return true;
    }

    case 'komodo': {
      // Turquoise cove + rare blush-pink coral beach + custom 3D voxel Komodo Dragon!
      b.box(0, 0, 2.8, 12.2, 0.5, 5.2, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.3 });
      b.box(0, 0, -2.0, 12.2, 0.85, 5.6, 0xf9a8d4); // rare pink coral sand!
      b.box(-3.6, 0.85, -3.4, 4.4, 2.2, 3.2, 0xca8a04); // golden savanna hill
      // Armored Voxel Komodo Dragon patrolling the pink beach!
      const scale = 0x57534e;
      const belly = 0x78716c;
      b.box(0, 1.25, 0.0, 4.6, 1.3, 1.8, scale); // muscular body
      b.box(-3.6, 1.05, 0.0, 3.0, 0.85, 1.0, belly); // long powerful tail
      b.box(3.2, 1.5, 0.0, 2.2, 1.1, 1.3, scale); // reptile head
      b.box(4.5, 1.7, 0.0, 0.8, 0.2, 0.25, 0xfacc15); // forked yellow tongue!
      b.box(-1.6, 0.85, -1.2, 0.75, 0.9, 0.75, belly);
      b.box(1.6, 0.85, -1.2, 0.75, 0.9, 0.75, belly);
      b.box(-1.6, 0.85, 1.2, 0.75, 0.9, 0.75, belly);
      b.box(1.6, 0.85, 1.2, 0.75, 0.9, 0.75, belly);
      return true;
    }

    case 'bromo': {
      b.box(0, 0, 0, 12.4, 0.7, 11.6, 0x57534e); // Tengger volcanic Sea of Sand
      // Fluted dark Mount Bromo smoking crater cone
      b.box(0, 0.7, 0, 8.8, 1.8, 8.8, 0x44403c);
      b.box(0, 2.5, 0, 6.6, 2.0, 6.6, 0x57534e);
      b.box(0, 4.5, 0, 4.6, 1.6, 4.6, 0x78716c);
      // Glowing warm sunrise caldera & billowing white steam plume
      b.box(0, 6.1, 0, 2.6, 0.4, 2.6, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.7 });
      b.box(0.2, 6.8, 0, 1.8, 1.8, 1.8, 0xf8fafc, { opacity: 0.8 });
      b.box(0.8, 8.6, 0, 2.6, 1.4, 2.2, 0xffffff, { opacity: 0.72 });
      return true;
    }

    case 'rajaampat': {
      // Glowing electric-turquoise Coral Triangle lagoon dotted with lush mushroom karst islets!
      b.box(0, 0, 0, 12.6, 0.5, 12.0, 0x14b8a6, { emissive: 0x2dd4bf, emissiveIntensity: 0.4 });
      const islets = [
        { x: -3.2, z: -2.4, h: 3.4, w: 3.2 },
        { x: 2.6, z: -2.6, h: 4.2, w: 3.6 },
        { x: -1.4, z: 2.2, h: 2.8, w: 2.8 },
        { x: 3.4, z: 2.6, h: 3.2, w: 3.0 },
        { x: 0.0, z: -0.4, h: 2.2, w: 2.2 },
      ];
      for (const isl of islets) {
        b.box(isl.x, 0.5, isl.z, isl.w * 0.72, isl.h * 0.45, isl.w * 0.72, 0x78716c);
        b.box(isl.x, 0.5 + isl.h * 0.45, isl.z, isl.w, isl.h * 0.55, isl.w, 0x16a34a);
        b.box(isl.x, 0.5 + isl.h, isl.z, isl.w * 0.65, 0.65, isl.w * 0.65, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇻🇳 VIETNAM
    // ==========================================
    case 'halongbay': {
      b.box(0, 0, 0, 12.4, 0.55, 11.6, 0x0d9488); // jade bay
      // Tall emerald limestone sea-karsts
      const karsts = [
        { x: -3.6, z: -2.4, h: 6.4, w: 2.8 },
        { x: 2.6, z: -2.8, h: 7.2, w: 3.2 },
        { x: -4.2, z: 2.4, h: 4.6, w: 2.2 },
      ];
      for (const k of karsts) {
        b.box(k.x, 0.55, k.z, k.w, k.h * 0.65, k.w, 0x57534e);
        b.box(k.x, 0.55 + k.h * 0.65, k.z, k.w * 1.05, k.h * 0.35, k.w * 1.05, 0x15803d);
      }
      // Iconic wooden Junk Boat with pleated terracotta sails!
      b.box(1.4, 0.55, 2.2, 4.6, 0.85, 1.8, 0x78350f);
      b.box(0.6, 1.4, 2.2, 0.2, 4.4, 0.2, 0x5c341d);
      b.box(2.4, 1.4, 2.2, 0.2, 3.6, 0.2, 0x5c341d);
      b.box(0.6, 2.4, 2.2, 1.8, 2.8, 0.2, 0xc2410c); // terracotta pleated sail!
      b.box(2.4, 2.2, 2.2, 1.4, 2.2, 0.2, 0xea580c);
      return true;
    }

    case 'goldenbridge': {
      b.box(0, 0, 0, 12.2, 0.85, 10.6, 0x15803d); // misty Bà Nà forest
      // Two colossal mossy stone hands rising out of the forest!
      const stone = 0x94a3b8;
      const moss = 0x4d7c0f;
      b.box(-2.8, 0.85, 0.4, 2.4, 4.8, 2.2, stone);
      b.box(-3.6, 4.2, 1.6, 0.8, 2.6, 0.8, stone); // giant fingers!
      b.box(-2.0, 4.4, 1.6, 0.8, 2.8, 0.8, moss);
      b.box(2.8, 0.85, 0.4, 2.4, 4.8, 2.2, stone);
      b.box(2.0, 4.4, 1.6, 0.8, 2.8, 0.8, stone);
      b.box(3.6, 4.2, 1.6, 0.8, 2.6, 0.8, moss);
      // Gleaming curved Golden Promenade cradled between the giant hands!
      b.box(0, 5.2, 0.4, 11.4, 0.95, 2.0, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 6.15, 1.35, 11.4, 0.35, 0.2, 0xfde047);
      b.box(0, 6.15, -0.55, 11.4, 0.35, 0.2, 0xfde047);
      return true;
    }

    case 'hoian': {
      b.box(0, 0, 2.2, 12.2, 0.55, 6.2, 0x0c4a6e); // Thu Bồn River at dusk
      // Signature mustard-yellow tile-roofed Hoi An riverside shophouses
      const ochre = 0xfacc15;
      const roof = 0x92400e;
      b.box(-3.4, 0.55, -2.6, 4.4, 3.6, 3.4, ochre);
      b.box(-3.4, 4.15, -2.6, 4.8, 0.9, 3.8, roof);
      b.box(3.2, 0.55, -2.6, 4.6, 3.2, 3.4, 0xfde047);
      b.box(3.2, 3.75, -2.6, 5.0, 0.9, 3.8, roof);
      // Glowing colorful silk lanterns strung over the river!
      const lanterns = [
        { x: -3.2, col: 0xef4444 },
        { x: -1.6, col: 0xf59e0b },
        { x: 0.0, col: 0xec4899 },
        { x: 1.6, col: 0x22d3ee },
        { x: 3.2, col: 0xfacc15 },
      ];
      for (const l of lanterns) {
        b.box(l.x, 3.8, 0.4, 0.75, 0.95, 0.75, l.col, { emissive: l.col, emissiveIntensity: 1.0 });
      }
      // Floating glowing river candle boat
      b.box(0, 0.55, 3.0, 3.0, 0.45, 1.1, 0x78350f);
      b.box(0, 1.0, 3.0, 0.6, 0.6, 0.6, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.2 });
      return true;
    }

    case 'sapaterraces': {
      // Sweeping stepped emerald & harvest-gold hand-carved mountain rice terraces!
      const shades = [0x15803d, 0x22c55e, 0x84cc16, 0xa3e635, 0x4ade80, 0xca8a04];
      for (let i = 0; i < 6; i++) {
        b.box(0, i * 1.05, -i * 0.75, 12.0 - i * 1.1, 1.05, 10.6 - i * 1.35, shades[i]);
      }
      // Cozy highland wooden stilt hut perched on terrace
      b.box(2.4, 3.15, -0.6, 2.2, 1.4, 2.0, 0x92400e);
      b.box(2.4, 4.55, -0.6, 2.6, 0.7, 2.4, 0xb45309);
      return true;
    }

    case 'mekong': {
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x0e7490); // Mekong canal
      b.box(-4.2, 0.55, -3.2, 3.8, 0.8, 4.4, 0x15803d);
      b.box(-4.0, 1.35, -3.0, 0.5, 4.0, 0.5, 0x78350f);
      b.box(-4.0, 5.35, -3.0, 3.0, 0.45, 3.0, 0x22c55e);
      // Colorful fruit-laden wooden sampan boats trading on the river!
      const boats = [
        { x: -1.4, z: 1.6, fruit: 0xf43f5e }, // dragonfruit
        { x: 2.2, z: -0.4, fruit: 0xfacc15 }, // pineapples
        { x: 1.6, z: 3.0, fruit: 0x22c55e }, // watermelons
      ];
      for (const bt of boats) {
        b.box(bt.x, 0.55, bt.z, 3.4, 0.55, 1.4, 0x78350f);
        b.box(bt.x, 1.1, bt.z, 2.0, 0.75, 1.0, bt.fruit);
      }
      return true;
    }

    // ==========================================
    // 🇦🇷 ARGENTINA
    // ==========================================
    case 'peritomoreno': {
      b.box(0, 0, 2.2, 12.4, 0.55, 6.8, 0x14b8a6); // milky turquoise Lago Argentino
      // Jagged towering 74 m electric-blue Patagonian glacier ice wall!
      b.box(0, 0.55, -2.4, 12.0, 4.8, 5.0, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(-3.6, 5.35, -2.2, 3.2, 2.4, 4.2, 0xbae6fd);
      b.box(0.2, 5.35, -2.4, 3.8, 3.0, 4.4, 0xe0f2fe);
      b.box(3.8, 5.35, -2.0, 3.0, 2.0, 4.0, 0x7dd3fc);
      // Calving blue icebergs floating in foreground lake
      b.box(-2.4, 0.55, 2.8, 2.2, 1.2, 1.8, 0xbae6fd);
      b.box(2.6, 0.55, 3.2, 1.8, 0.9, 1.6, 0xe0f2fe);
      return true;
    }

    case 'fitzroy': {
      b.box(0, 0, 2.4, 12.0, 0.55, 5.8, 0x0ea5e9); // Laguna de los Tres
      b.box(0, 0, -2.2, 12.0, 1.4, 5.6, 0xdc2626); // scarlet Patagonian autumn lenga foliage
      // Razor-sharp granite Patagonian spires of Mount Fitz Roy!
      b.box(-3.2, 1.4, -2.2, 2.6, 5.6, 2.6, 0x64748b);
      b.box(-3.2, 7.0, -2.2, 1.4, 2.6, 1.4, 0xfda4af); // sunrise alpenglow!
      b.box(0.0, 1.4, -2.4, 3.2, 7.6, 3.0, 0x475569);
      b.box(0.0, 9.0, -2.4, 1.6, 3.2, 1.6, 0xfb7185);
      b.box(3.2, 1.4, -2.0, 2.4, 5.2, 2.4, 0x64748b);
      b.box(3.2, 6.6, -2.0, 1.2, 2.2, 1.2, 0xfda4af);
      return true;
    }

    case 'buenosaires': {
      b.box(0, 0, 0, 11.8, 0.7, 10.6, 0x334155);
      // Soaring 67.5 m white stone Obelisco
      b.box(-2.6, 0.7, -0.8, 2.4, 11.4, 2.4, 0xf8fafc);
      b.box(-2.6, 12.1, -0.8, 1.4, 1.4, 1.4, 0xe2e8f0);
      // Bold primary-colored La Boca Caminito tango houses!
      b.box(2.2, 0.7, -1.8, 3.2, 4.0, 2.8, 0xfacc15); // vibrant yellow
      b.box(2.2, 4.7, -1.8, 3.4, 0.5, 3.0, 0x1d4ed8);
      b.box(2.6, 0.7, 1.8, 3.4, 3.4, 2.8, 0xdc2626); // bold crimson
      b.box(2.6, 2.4, 3.25, 2.6, 0.8, 0.25, 0x38bdf8); // blue balcony
      return true;
    }

    case 'mendoza': {
      b.box(0, 0, 0, 12.2, 0.75, 11.2, 0xca8a04);
      // Snow-capped 6,961 m Aconcagua towering behind vineyards
      b.box(-1.0, 0.75, -2.8, 8.8, 3.6, 4.4, 0x475569);
      b.box(-1.0, 4.35, -2.8, 5.8, 2.8, 3.2, 0xf8fafc);
      // Neat sunlit rows of emerald Malbec grapevines & terracotta bodega
      for (const vx of [-4.0, -2.0, 0.0]) {
        b.box(vx, 0.75, 2.4, 0.9, 1.1, 4.8, 0x16a34a);
      }
      b.box(3.4, 0.75, 2.0, 3.4, 2.2, 3.2, 0xf5e9d3);
      b.box(3.4, 2.95, 2.0, 3.8, 0.65, 3.6, 0xb45309);
      return true;
    }

    case 'humahuaca': {
      b.box(0, 0, 0, 12.2, 0.75, 11.2, 0xc89d54);
      // Seven-color striated Hill of Purmamarca behind village!
      const bands = [0x9a3412, 0xd97706, 0x9333ea, 0xec4899, 0xfacc15];
      for (let i = 0; i < bands.length; i++) {
        b.box(0, 0.75 + i * 1.25, -2.4, 11.4 - i * 1.6, 1.25, 4.8 - i * 0.6, bands[i]);
      }
      // Whitewashed adobe chapel + giant cardón desert cactuses
      b.box(-1.6, 0.75, 2.4, 3.4, 2.4, 2.6, 0xf8fafc);
      b.box(-1.6, 3.15, 2.4, 1.2, 1.4, 1.2, 0xe2e8f0);
      b.box(3.4, 0.75, 2.8, 0.65, 3.0, 0.65, 0x15803d);
      b.box(4.4, 0.75, 1.6, 0.55, 2.4, 0.55, 0x166534);
      return true;
    }

    // ==========================================
    // 🇲🇦 MOROCCO
    // ==========================================
    case 'chefchaouen': {
      // Dreamy stepped Moroccan mountain alley washed entirely in powder-blue & cobalt!
      b.box(0, 0, 0, 11.8, 0.85, 11.0, 0x60a5fa);
      b.box(0, 0.85, -1.6, 10.6, 1.6, 7.2, 0x93c5fd);
      b.box(0, 2.45, -3.0, 9.2, 1.8, 4.6, 0x3b82f6);
      // Blue cubist medina homes with cobalt arched doors & terracotta flower pots
      b.box(-3.2, 2.45, 0.4, 3.2, 3.2, 3.0, 0x7dd3fc);
      b.box(3.2, 2.45, 0.4, 3.2, 3.6, 3.0, 0x60a5fa);
      b.box(0, 4.25, -3.0, 4.6, 3.2, 3.4, 0xbfdbfe);
      b.box(0, 4.25, -1.25, 1.4, 2.0, 0.25, 0x1d4ed8); // cobalt door
      b.box(-1.6, 1.6, 2.6, 0.8, 0.8, 0.8, 0xc2410c); // terracotta planters!
      b.box(1.6, 2.45, 0.8, 0.8, 0.8, 0.8, 0xea580c);
      return true;
    }

    case 'saharacamel': {
      // Sweeping apricot Sahara dunes + Berber desert camp tent + adorable Voxel Camel!
      b.box(0, 0, 0, 12.2, 0.8, 11.4, 0xea9a4c);
      b.box(-2.8, 0.8, -2.6, 7.6, 2.4, 5.2, 0xf59e0b);
      b.box(-3.2, 3.2, -3.0, 4.8, 1.6, 3.4, 0xfbbf24);
      // Striped Berber desert tent
      b.box(-3.2, 0.8, 2.6, 3.2, 1.8, 2.8, 0xfef3c7);
      b.box(-3.2, 1.8, 2.6, 3.3, 0.5, 2.9, 0xdc2626);
      // Custom 3D Voxel Dromedary Camel!
      const camel = 0xd97706;
      const hump = 0xb45309;
      b.box(1.4, 0.8, -0.8, 0.6, 2.6, 0.6, camel);
      b.box(3.4, 0.8, -0.8, 0.6, 2.6, 0.6, camel);
      b.box(1.4, 0.8, 0.8, 0.6, 2.6, 0.6, camel);
      b.box(3.4, 0.8, 0.8, 0.6, 2.6, 0.6, camel);
      b.box(2.4, 3.4, 0, 3.2, 1.6, 2.0, camel);
      b.box(2.4, 5.0, 0, 1.8, 1.4, 1.6, hump); // classic single Sahara hump!
      b.box(4.2, 4.4, 0, 0.9, 2.4, 0.9, camel); // curved neck
      b.box(4.8, 6.2, 0, 1.7, 0.95, 1.0, camel); // head
      return true;
    }

    case 'koutoubia': {
      b.box(0, 0, 0, 11.2, 0.7, 10.6, 0x3b7a4a);
      const rose = 0xd47e5c;
      const dark = 0xb56244;
      b.box(0, 0.7, -1.6, 7.6, 2.6, 5.2, dark);
      // 77 m square Almohad rose-sandstone Koutoubia Minaret
      b.box(0, 0.7, 1.2, 3.4, 10.6, 3.4, rose);
      b.box(0, 9.2, 1.2, 3.6, 0.55, 3.6, 0x2dd4bf); // turquoise ceramic band
      b.box(0, 11.3, 1.2, 2.0, 2.2, 2.0, dark);
      b.box(0, 13.5, 1.2, 0.7, 1.8, 0.7, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.8 }); // gilded orbs!
      return true;
    }

    case 'aitbenhaddou': {
      b.box(0, 0, 0, 12.2, 0.8, 11.2, 0xd4a36a);
      const clay = 0xc88a55;
      const ochre = 0xdfb17b;
      // Clustered fortified earthen-clay kasbah towers climbing the hillside
      b.box(-3.2, 0.8, 1.6, 3.4, 3.4, 3.2, clay);
      b.box(2.6, 0.8, 1.8, 3.6, 3.8, 3.2, ochre);
      b.box(-0.6, 0.8, -0.6, 4.8, 5.2, 4.2, clay);
      b.box(0.0, 6.0, -2.4, 4.0, 3.8, 3.4, ochre);
      b.box(-2.4, 6.0, -0.6, 1.2, 1.6, 1.2, clay);
      b.box(1.4, 6.0, -0.6, 1.2, 1.6, 1.2, clay);
      return true;
    }

    case 'hassanmosque': {
      b.box(0, 0, 2.4, 12.4, 0.5, 5.8, 0x0369a1); // crashing Atlantic waves
      b.box(0, 0, -2.0, 11.8, 0.9, 6.2, 0xe2e8f0);
      const marble = 0xf8fafc;
      const emerald = 0x10b981;
      // Emerald-tiled Moroccan sanctuary + towering 210 m marble minaret!
      b.box(1.2, 0.9, -1.8, 7.6, 3.6, 5.2, marble);
      b.box(1.2, 4.5, -1.8, 8.0, 1.2, 5.6, emerald);
      b.box(-3.6, 0.9, -1.6, 2.8, 11.6, 2.8, marble);
      b.box(-3.6, 10.6, -1.6, 3.0, 0.8, 3.0, emerald);
      b.box(-3.6, 12.5, -1.6, 1.6, 1.8, 1.6, marble);
      b.box(-3.6, 14.3, -1.6, 0.5, 1.2, 0.5, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      return true;
    }

    // ==========================================
    // 🇳🇿 NEW ZEALAND
    // ==========================================
    case 'milfordsound': {
      b.box(0, 0, 1.8, 12.2, 0.55, 7.8, 0x0c4a6e); // mirror-dark Milford Sound
      // Iconic shark-fin triangular Mitre Peak plunging straight into the sea!
      b.box(-1.6, 0.55, -2.2, 6.6, 3.2, 5.2, 0x1e293b);
      b.box(-1.6, 3.75, -2.2, 4.4, 3.4, 3.6, 0x334155);
      b.box(-1.6, 7.15, -2.2, 2.2, 3.2, 2.0, 0x475569);
      b.box(-1.6, 10.35, -2.2, 0.9, 1.4, 0.9, 0xe2e8f0);
      // Stirling Falls sheer cliff + silver waterfall & white cruise boat
      b.box(3.8, 0.55, -1.8, 3.6, 5.4, 4.4, 0x166534);
      b.box(3.2, 0.55, 0.45, 1.0, 5.4, 0.4, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      b.box(1.0, 0.55, 3.2, 3.0, 0.65, 1.3, 0xffffff);
      return true;
    }

    case 'hobbiton': {
      // Lush emerald rolling Shire hills + iconic round green Bag-End door + Party Tree!
      b.box(0, 0, 0, 12.0, 0.9, 11.2, 0x22c55e);
      b.box(0, 0.9, -1.2, 9.6, 3.2, 7.2, 0x16a34a);
      b.box(0, 4.1, -1.8, 6.8, 1.8, 5.4, 0x22c55e);
      // Cozy Bag-End brick chimney & iconic round emerald Hobbit door!
      b.box(2.0, 5.5, -1.8, 1.1, 2.0, 1.1, 0xb91c1c);
      b.box(0, 1.1, 2.45, 2.6, 2.4, 0.45, 0x10b981); // round green door!
      b.box(0, 2.2, 2.7, 0.4, 0.4, 0.2, 0xfbbf24); // brass center doorknob!
      b.box(-2.4, 1.5, 2.45, 1.4, 1.4, 0.35, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      b.box(2.4, 1.5, 2.45, 1.4, 1.4, 0.35, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Leafy Party Tree crowning the grassy roof
      b.box(-1.6, 5.9, -1.8, 0.8, 2.4, 0.8, 0x78350f);
      b.box(-1.6, 8.0, -1.8, 4.2, 2.2, 3.8, 0x15803d);
      return true;
    }

    case 'mountcook': {
      // Surreal milky electric-turquoise Lake Pukaki leading toward snow-covered Aoraki Mount Cook!
      b.box(0, 0, 2.2, 12.2, 0.55, 6.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      b.box(0, 0.55, -2.6, 11.4, 3.0, 4.6, 0x475569);
      b.box(0, 3.55, -2.6, 8.4, 3.0, 3.6, 0xcbd5e1);
      b.box(0, 6.55, -2.6, 4.8, 3.0, 2.6, 0xffffff);
      b.box(0, 9.55, -2.6, 2.2, 1.8, 1.8, 0xffffff);
      return true;
    }

    case 'rotorua': {
      b.box(0, 0, 0, 12.0, 0.75, 11.2, 0x78716c);
      // Vivid tangerine-rimmed steaming emerald Champagne Pool!
      b.box(0, 0.75, 0, 8.8, 0.45, 8.2, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.35 });
      b.box(0, 1.0, 0, 6.6, 0.3, 6.0, 0x10b981, { emissive: 0x14b8a6, emissiveIntensity: 0.55 });
      // Rising white geothermal steam clouds
      b.box(-1.2, 2.2, 0, 2.6, 1.6, 2.4, 0xf8fafc, { opacity: 0.78 });
      b.box(0.8, 4.2, -0.6, 3.2, 1.6, 2.6, 0xffffff, { opacity: 0.7 });
      b.box(-0.6, 6.0, 0.4, 2.4, 1.3, 2.2, 0xf8fafc, { opacity: 0.6 });
      return true;
    }

    case 'queenstown': {
      b.box(0, 0, 2.0, 12.2, 0.55, 7.2, 0x0284c7); // Lake Wakatipu
      // Dramatic sawtooth Remarkables mountain wall
      for (const rx of [-3.6, -1.2, 1.2, 3.6]) {
        b.box(rx, 0.55, -2.6, 2.6, 4.6 + (Math.abs(rx) < 2 ? 1.8 : 0), 3.4, 0x475569);
        b.box(rx, 5.15 + (Math.abs(rx) < 2 ? 1.8 : 0), -2.6, 1.5, 1.8, 2.0, 0xf8fafc);
      }
      // Vintage TSS Earnslaw white steamship with red funnel!
      b.box(0.6, 0.55, 2.6, 4.8, 0.85, 1.6, 0xffffff);
      b.box(0.6, 1.4, 2.6, 0.75, 1.4, 0.75, 0xdc2626);
      return true;
    }

    // ==========================================
    // 🇵🇹 PORTUGAL
    // ==========================================
    case 'penapalace': {
      b.box(0, 0, 0, 12.0, 1.2, 10.6, 0x166534); // misty emerald Sintra forest
      // Whimsical canary-yellow & crimson fairytale Romanticist castle!
      b.box(-2.4, 1.2, 0, 5.2, 4.2, 5.2, 0xfacc15); // canary yellow wing
      b.box(2.6, 1.2, -0.4, 4.6, 5.2, 4.6, 0xdc2626); // bold crimson wing
      b.box(-4.2, 5.4, 1.6, 1.8, 3.4, 1.8, 0xfde047);
      b.box(-4.2, 8.8, 1.6, 2.0, 1.4, 2.0, 0x334155);
      b.box(2.6, 6.4, -0.4, 2.4, 2.4, 2.4, 0xa855f7); // Moorish onion cupola!
      b.box(2.6, 8.8, -0.4, 0.6, 1.4, 0.6, 0xfbbf24);
      return true;
    }

    case 'belemtower': {
      b.box(0, 0, 1.8, 12.2, 0.55, 7.6, 0x0e7490); // Tagus River
      b.box(0, 0, -2.8, 12.2, 0.9, 3.8, 0x64748b);
      const lime = 0xf5efe2;
      // Ornate Manueline limestone Belém Tower bastion on water
      b.box(-2.2, 0.55, 1.0, 4.6, 2.6, 5.6, lime);
      b.box(-2.2, 3.15, -0.6, 3.4, 5.2, 3.2, 0xe7dec8);
      b.box(-2.2, 8.35, -0.6, 3.8, 0.6, 3.6, lime);
      // Iconic cheerful Lisbon yellow Tram 28 along riverside!
      b.box(3.2, 0.9, -2.2, 4.2, 2.0, 1.8, 0xfacc15);
      b.box(3.2, 1.9, -1.25, 3.4, 0.7, 0.15, 0xf8fafc);
      b.box(3.2, 2.9, -2.2, 4.4, 0.4, 1.9, 0xffffff);
      return true;
    }

    case 'benagil': {
      // Glowing turquoise Atlantic cove + golden Algarve domed sandstone sea cave with rooftop skylight!
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 0.55, -0.4, 7.6, 0.35, 6.4, 0xf2c97d); // hidden golden beach inside cave
      // Golden sandstone vaulted arch pillars framing the skylight opening
      const goldRock = 0xd9a05b;
      const ochre = 0xc28540;
      b.box(-4.2, 0.55, -0.4, 2.8, 5.4, 7.8, goldRock);
      b.box(4.2, 0.55, -0.4, 2.8, 5.4, 7.8, goldRock);
      b.box(0, 0.55, -3.8, 11.2, 5.4, 2.4, ochre);
      // Vaulted cave roof leaving circular sunlit skylight open at center!
      b.box(-3.2, 5.95, -0.4, 3.6, 1.2, 7.6, ochre);
      b.box(3.2, 5.95, -0.4, 3.6, 1.2, 7.6, ochre);
      b.box(0, 5.95, -3.2, 3.4, 1.2, 2.2, goldRock);
      b.box(0, 5.95, 2.6, 3.4, 1.2, 2.0, goldRock);
      return true;
    }

    case 'portobridge': {
      b.box(0, 0, 0, 13.6, 0.55, 7.8, 0x0c4a6e); // Douro River
      // Colorful stacked Ribeira waterfront houses on left bank
      b.box(-5.2, 0.55, -2.2, 2.8, 3.6, 3.0, 0xfda4af);
      b.box(-5.2, 0.55, 1.4, 2.8, 4.2, 3.0, 0xfde047);
      // Double-deck wrought-iron Dom Luís I Arch Bridge!
      const iron = 0x475569;
      b.box(0, 1.8, 0, 12.6, 0.45, 1.8, iron); // lower roadway
      b.box(0, 6.4, 0, 12.8, 0.55, 2.0, iron); // upper tramway
      for (let i = -4; i <= 4; i++) {
        const x = i * 1.1;
        const archY = 6.2 - (i * i) * 0.26;
        b.box(x, archY, -0.85, 1.0, 0.65, 0.35, 0x64748b);
        b.box(x, archY, 0.85, 1.0, 0.65, 0.35, 0x64748b);
      }
      return true;
    }

    case 'azores': {
      // Lush emerald volcanic crater cradling side-by-side SAPPHIRE BLUE & EMERALD GREEN twin lakes!
      b.box(0, 0, 0, 12.6, 1.2, 11.4, 0x166534);
      b.box(0, 1.2, -4.4, 12.4, 2.6, 2.4, 0x15803d); // crater rim
      b.box(0, 1.2, 4.4, 12.4, 2.2, 2.4, 0x15803d);
      b.box(-5.0, 1.2, 0, 2.4, 2.4, 8.8, 0x166534);
      b.box(5.0, 1.2, 0, 2.4, 2.4, 8.8, 0x166534);
      // Twin contrasting lakes separated by narrow stone causeway!
      b.box(-2.2, 1.15, 0, 3.6, 0.3, 6.4, 0x2563eb, { emissive: 0x3b82f6, emissiveIntensity: 0.45 }); // Lagoa Azul
      b.box(2.2, 1.15, 0, 3.6, 0.3, 6.4, 0x10b981, { emissive: 0x22c55e, emissiveIntensity: 0.45 }); // Lagoa Verde
      b.box(0, 1.2, 0, 0.85, 0.45, 6.6, 0xd6cfc2); // dividing stone bridge!
      return true;
    }

    // ==========================================
    // 🇰🇪 KENYA
    // ==========================================
    case 'maasaimara': {
      b.box(0, 0, 0, 12.2, 0.7, 11.2, 0xca8a04); // golden Mara plains
      // Umbrella acacia tree
      b.box(-3.6, 0.7, -2.4, 0.7, 4.4, 0.7, 0x78350f);
      b.box(-3.6, 5.1, -2.4, 5.2, 0.9, 4.2, 0x3f6212);
      // Majestic Custom 3D Voxel African Elephant with wide ears & ivory tusks!
      const gray = 0x64748b;
      const dark = 0x475569;
      b.box(-0.6, 0.7, -1.1, 1.1, 2.4, 1.1, dark);
      b.box(2.2, 0.7, -1.1, 1.1, 2.4, 1.1, dark);
      b.box(-0.6, 0.7, 1.1, 1.1, 2.4, 1.1, dark);
      b.box(2.2, 0.7, 1.1, 1.1, 2.4, 1.1, dark);
      b.box(0.8, 3.0, 0, 4.8, 3.0, 3.0, gray); // massive elephant body
      b.box(3.6, 3.6, 0, 2.2, 2.4, 2.2, gray); // head
      b.box(2.8, 3.8, -1.6, 0.6, 2.4, 1.6, dark); // giant African ear left
      b.box(2.8, 3.8, 1.6, 0.6, 2.4, 1.6, dark); // giant African ear right
      b.box(4.8, 1.8, 0, 0.85, 3.2, 0.85, gray); // long trunk!
      b.box(4.8, 3.0, -0.7, 1.8, 0.35, 0.35, 0xfef3c7); // ivory tusk left!
      b.box(4.8, 3.0, 0.7, 1.8, 0.35, 0.35, 0xfef3c7); // ivory tusk right!
      return true;
    }

    case 'amboseli': {
      b.box(0, 0, 0, 12.2, 0.7, 11.4, 0xca8a04);
      b.box(2.2, 0.65, 2.8, 4.8, 0.15, 3.4, 0x0ea5e9); // spring-fed oasis marsh
      // Iconic flat-crowned snow-capped Kilimanjaro volcanic horizon behind!
      b.box(-0.6, 0.7, -2.4, 9.6, 2.8, 4.8, 0x475569);
      b.box(-0.6, 3.5, -2.4, 7.0, 2.6, 3.6, 0x64748b);
      b.box(-0.6, 6.1, -2.4, 4.6, 1.6, 2.6, 0xffffff); // flat equatorial snow glacier crown!
      // Acacia silhouette in foreground
      b.box(-3.6, 0.7, 2.4, 0.6, 3.2, 0.6, 0x78350f);
      b.box(-3.6, 3.9, 2.4, 4.2, 0.75, 3.4, 0x3f6212);
      return true;
    }

    case 'nakuru': {
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.3 }); // Rift soda lake
      b.box(-4.2, 0.55, -3.2, 3.8, 0.9, 4.4, 0x65a30d);
      b.box(-4.0, 1.45, -3.0, 0.55, 3.6, 0.55, 0xca8a04); // yellow fever tree
      b.box(-4.0, 4.8, -3.0, 3.4, 1.0, 3.0, 0x22c55e);
      // Graceful flock of bright coral-pink Voxel Flamingos wading in the shallows!
      const birds = [{ x: -1.0, z: 1.4 }, { x: 1.8, z: 2.4 }, { x: 2.8, z: -0.6 }, { x: 0.2, z: -1.2 }];
      for (const fl of birds) {
        b.box(fl.x, 0.55, fl.z, 0.22, 1.9, 0.22, 0xfda4af); // slender leg
        b.box(fl.x, 2.45, fl.z, 1.2, 0.9, 0.85, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.25 }); // pink body
        b.box(fl.x + 0.55, 3.35, fl.z, 0.32, 1.4, 0.32, 0xf9a8d4); // S-neck
        b.box(fl.x + 0.8, 4.5, fl.z, 0.65, 0.45, 0.4, 0xf472b6); // head & black-tipped beak
      }
      return true;
    }

    case 'dianibeach': {
      b.box(0, 0, 2.4, 12.2, 0.5, 5.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      b.box(0, 0, -2.4, 12.2, 0.85, 5.2, 0xffffff); // pure white coral sandbar
      // Swaying Indian Ocean coconut palms
      for (const px of [-3.6, -1.0]) {
        b.box(px, 0.85, -2.8, 0.5, 4.0, 0.5, 0x92400e);
        b.box(px, 4.85, -2.8, 2.8, 0.45, 0.85, 0x22c55e);
        b.box(px, 4.85, -2.8, 0.85, 0.45, 2.8, 0x16a34a);
      }
      // Graceful Swahili wooden Dhow sailboat on turquoise lagoon
      b.box(2.4, 0.5, 2.4, 4.2, 0.65, 1.5, 0x78350f);
      b.box(2.4, 1.15, 2.4, 0.2, 4.6, 0.2, 0x5c341d);
      b.box(2.8, 2.4, 2.4, 2.4, 2.8, 0.2, 0xfef3c7);
      return true;
    }

    case 'mountkenya': {
      b.box(0, 0, 0, 12.0, 0.85, 11.2, 0x15803d); // emerald bamboo highlands
      b.box(2.2, 0.8, 2.8, 4.0, 0.2, 3.2, 0x0284c7); // alpine glacial tarn
      // Twin jagged equatorial glaciated spires of Batian & Nelion!
      b.box(-1.6, 0.85, -1.8, 6.2, 4.2, 4.6, 0x334155);
      b.box(-1.6, 5.05, -1.8, 3.2, 3.4, 2.8, 0x475569);
      b.box(-1.6, 8.45, -1.8, 1.6, 2.0, 1.6, 0xffffff); // equatorial snow glacier!
      b.box(2.4, 0.85, -2.2, 4.4, 4.0, 3.8, 0x475569);
      b.box(2.4, 4.85, -2.2, 2.2, 2.8, 2.0, 0xe2e8f0);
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
