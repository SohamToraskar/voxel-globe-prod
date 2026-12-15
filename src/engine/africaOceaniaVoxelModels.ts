import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for 9 Africa & Oceania countries:
// Tanzania, Namibia, Madagascar, Tunisia, Ethiopia, Botswana,
// Seychelles, Mauritius, and Fiji (41 models -> 500 total!)
export function buildAfricaOceaniaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇹🇿 TANZANIA
    // ==========================================
    case 'kilimanjaro': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0xc2935b); // Golden Tanzanian savanna
      // Towering 5,895 m snow-capped freestanding Mount Kilimanjaro (Kibo + Mawenzi)!
      b.box(-0.6, 0.8, -1.6, 10.6, 2.2, 7.6, 0x15803d); // rainforest base belt
      b.box(-0.6, 3.0, -1.8, 8.2, 2.4, 5.8, 0x57534e); // alpine desert slope
      b.box(-0.8, 5.4, -2.0, 5.6, 2.2, 4.2, 0xe2e8f0); // equatorial glacier cap!
      b.box(-0.8, 7.6, -2.0, 3.8, 1.4, 3.0, 0xf8fafc); // flat-rimmed Kibo Uhuru summit
      b.box(3.8, 3.0, -1.8, 2.4, 3.4, 2.4, 0x475569); // jagged Mawenzi companion spire
      // Iconic flat-top umbrella Acacia trees in savanna foreground!
      for (const [ax, az] of [[-3.8, 3.4], [2.8, 3.6]]) {
        b.box(ax, 0.8, az, 0.42, 2.4, 0.42, 0x78350f);
        b.box(ax, 3.2, az, 3.2, 0.55, 2.4, 0x15803d);
      }
      return true;
    }

    case 'serengeti': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0xd9a84e); // Endless golden Serengeti plains
      // Sculpted granite Kopje rock outcrop on left
      b.box(-3.6, 0.8, -2.0, 4.2, 2.4, 3.6, 0x78716c);
      b.box(-3.6, 3.2, -2.0, 2.6, 1.4, 2.4, 0xa8a29e);
      // Tall spotted Serengeti Giraffe browsing beside an acacia tree!
      b.box(-0.4, 0.8, 2.4, 1.2, 1.4, 0.9, 0xf59e0b);
      b.box(-0.1, 2.2, 2.4, 0.45, 2.6, 0.45, 0xfacc15); // long neck
      b.box(0.2, 4.6, 2.4, 0.8, 0.45, 0.45, 0xb45309); // giraffe head
      // Migrating wildebeest herd silhouettes
      for (const [wx, wz] of [[2.4, 2.8], [4.0, 2.2], [3.0, 4.0]]) {
        b.box(wx, 0.8, wz, 1.1, 0.8, 0.6, 0x44403c);
      }
      // Iconic sunrise safari Hot-Air Balloon floating over the plains!
      b.box(2.2, 6.2, -1.6, 2.8, 3.2, 2.8, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.35 });
      b.box(2.2, 7.2, -1.6, 3.0, 1.0, 3.0, 0xfacc15);
      b.box(2.2, 4.9, -1.6, 0.95, 0.8, 0.95, 0x78350f); // wicker basket
      return true;
    }

    case 'ngorongoro': {
      // Dramatic 600 m intact circular green volcanic caldera bowl!
      b.box(0, 0, 0, 12.8, 0.9, 11.8, 0x65a30d); // lush crater floor
      // Raised circular caldera rim cliffs surrounding the sanctuary
      b.box(0, 0.9, -4.4, 12.0, 3.6, 2.6, 0x15803d);
      b.box(-4.8, 0.9, 0, 2.4, 3.2, 10.6, 0x166534);
      b.box(4.8, 0.9, 0, 2.4, 3.2, 10.6, 0x166534);
      b.box(0, 0.9, 4.4, 12.0, 1.6, 2.2, 0x15803d); // lower front rim cutaway for viewing!
      // Alkaline Lake Magadi flamingo soda pool inside crater
      b.box(-1.6, 0.9, -0.6, 4.4, 0.22, 3.8, 0x38bdf8);
      b.box(-1.6, 1.12, -0.6, 1.8, 0.25, 1.4, 0xf472b6); // pink flamingo flock!
      // Rare endangered Black Rhinoceros grazing inside Ngorongoro!
      b.box(2.0, 0.9, 1.2, 2.6, 1.5, 1.3, 0x475569);
      b.box(3.4, 1.2, 1.2, 0.95, 0.9, 0.85, 0x334155);
      b.box(3.9, 1.85, 1.2, 0.3, 0.8, 0.25, 0xe2e8f0); // twin rhino horn!
      return true;
    }

    case 'zanzibar': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4); // Luminous Zanzibar turquoise bay
      b.box(0, 0.55, 0, 10.2, 0.16, 9.4, 0x22d3ee, { opacity: 0.72 });
      // Solitary sea-sculpted coral boulder rising out of the shallows
      b.box(-1.6, 0.55, -0.6, 4.6, 2.4, 4.2, 0xb8ad9e);
      b.box(-1.6, 2.95, -0.6, 3.6, 1.2, 3.2, 0xd6cfc2);
      // Iconic whitewashed & makuti-thatched "The Rock" Zanzibar pavilion!
      b.box(-1.6, 4.15, -0.6, 3.2, 1.8, 2.8, 0xf8fafc);
      b.box(-1.6, 5.95, -0.6, 4.2, 1.6, 3.6, 0xa16207); // cozy pitched thatch roof!
      b.box(-1.6, 7.55, -0.6, 2.0, 0.8, 1.8, 0x854d0e);
      // Classic white-sailed Swahili wooden Dhow gliding past!
      b.box(3.4, 0.55, 2.6, 1.2, 0.55, 3.6, 0x78350f);
      b.box(3.4, 1.1, 2.6, 0.2, 3.4, 2.2, 0xf8fafc);
      return true;
    }

    case 'tarangire': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0xd4a359); // Golden-dust Tarangire valley
      // Two colossal 1,000-year-old swollen African Baobab giants!
      for (const [bx, bz, s] of [[-3.2, -1.8, 1.15], [3.2, -2.6, 0.95]]) {
        b.box(bx, 0.8, bz, 2.6 * s, 4.8 * s, 2.6 * s, 0x9c826b); // massive swollen trunk
        b.box(bx, 0.8 + 4.8 * s, bz, 4.6 * s, 1.6 * s, 4.2 * s, 0x65a30d); // gnarled crown
        b.box(bx, 2.4 + 4.8 * s, bz, 3.2 * s, 1.0 * s, 3.0 * s, 0x15803d);
      }
      // Majestic family of tusked African Elephants strolling beneath the baobabs!
      for (const [ex, ez, s] of [[1.0, 2.4, 1.15], [-2.2, 3.2, 0.82]]) {
        b.box(ex, 0.8, ez, 2.6 * s, 2.0 * s, 1.6 * s, 0x64748b); // body
        b.box(ex + 1.4 * s, 1.4, ez, 1.2 * s, 1.3 * s, 1.2 * s, 0x94a3b8); // head & big ears
        b.box(ex + 2.0 * s, 0.9, ez, 0.4 * s, 1.3 * s, 0.4 * s, 0x64748b); // trunk
        b.box(ex + 2.1 * s, 1.3, ez + 0.35 * s, 0.85 * s, 0.22 * s, 0.22 * s, 0xf8fafc); // ivory tusks!
        b.box(ex + 2.1 * s, 1.3, ez - 0.35 * s, 0.85 * s, 0.22 * s, 0.22 * s, 0xf8fafc);
      }
      return true;
    }

    // ==========================================
    // 🇳🇦 NAMIBIA
    // ==========================================
    case 'deadvlei': {
      // Surreal blinding-white cracked clay pan of Deadvlei!
      b.box(0, 0, 1.6, 12.8, 0.7, 8.2, 0xf1f5f9);
      // Towering 325 m burnt-orange/crimson Big Daddy Dune backdrop!
      b.box(0, 0.7, -3.2, 12.6, 4.6, 4.6, 0xea580c);
      b.box(-1.6, 5.3, -3.6, 9.2, 3.6, 3.2, 0xc2410c); // sharp sunlit/shadowed dune knife ridge!
      b.box(2.6, 5.3, -3.4, 5.6, 2.8, 3.0, 0xf97316);
      // Iconic stark jet-black 900-year-old fossilized camelthorn tree skeletons!
      const trees = [
        { x: -3.4, z: 2.2, h: 4.0 },
        { x: 0.4, z: 1.4, h: 4.8 },
        { x: 3.6, z: 2.8, h: 3.6 },
      ];
      for (const t of trees) {
        b.box(t.x, 0.7, t.z, 0.55, t.h, 0.55, 0x0f172a);
        b.box(t.x - 0.75, 0.7 + t.h * 0.65, t.z, 1.4, 0.32, 0.32, 0x0f172a);
        b.box(t.x + 0.75, 0.7 + t.h * 0.8, t.z, 1.2, 0.32, 0.32, 0x0f172a);
        b.box(t.x - 1.2, 0.7 + t.h * 0.8, t.z, 0.32, 1.1, 0.32, 0x1e293b);
      }
      return true;
    }

    case 'etosha': {
      // Shimmering silvery-white Etosha Great Salt Pan!
      b.box(0, 0, 0, 12.8, 0.7, 11.8, 0xe2e8f0);
      // Oasis limestone spring waterhole at center-right
      b.box(1.4, 0.7, 1.4, 5.4, 0.22, 4.4, 0x38bdf8);
      b.box(-3.6, 0.7, -3.2, 4.4, 0.85, 3.8, 0xd4a96a); // dry calcrete rim
      // Proud black-masked long-horned Namibian Gemsbok Oryx!
      b.box(-2.4, 0.7, 1.8, 2.2, 1.4, 0.9, 0xd6cfc2);
      b.box(-1.2, 2.1, 1.8, 0.65, 0.9, 0.65, 0xf8fafc); // black-and-white masked head
      b.box(-1.1, 3.0, 1.65, 0.16, 1.8, 0.16, 0x1e293b); // spear-straight horns!
      b.box(-1.1, 3.0, 1.95, 0.16, 1.8, 0.16, 0x1e293b);
      // Tall Giraffe drinking across the waterhole
      b.box(3.8, 0.7, -1.6, 1.2, 1.5, 0.9, 0xf59e0b);
      b.box(3.4, 2.2, -1.2, 0.45, 2.8, 0.45, 0xfacc15);
      return true;
    }

    case 'skeletoncoast': {
      b.box(0, 0, 3.2, 12.8, 0.55, 4.6, 0x0369a1); // Cold foggy South Atlantic surf
      b.box(0, 0.55, 1.0, 12.6, 0.22, 1.4, 0xf0f9ff); // crashing surf foam
      // Rolling golden Namib desert dunes plunging straight to the ocean!
      b.box(0, 0, -2.4, 12.8, 1.4, 6.4, 0xe8b974);
      b.box(-3.2, 1.4, -3.6, 6.4, 2.6, 3.8, 0xd99b52);
      // Iconic rusted trawler shipwreck listing half-buried in Atlantic sand!
      b.box(0.6, 0.8, 0.2, 6.4, 1.8, 2.4, 0x9a3412); // weathered rust hull
      b.box(-0.6, 2.6, 0.2, 2.4, 2.0, 2.0, 0x7c2d12); // leaning rusted wheelhouse
      b.box(2.4, 2.6, 0.2, 0.35, 3.0, 0.35, 0x78350f); // snapped mast
      // Drifting Benguela coastal fog wisp
      b.box(2.4, 4.4, -2.8, 5.2, 0.75, 2.0, 0xe2e8f0, { opacity: 0.65 });
      return true;
    }

    case 'fishrivercanyon': {
      // Dramatic stepped copper-ochre 550 m Fish River Canyon horseshoe!
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0ea5e9); // turquoise Fish River gorge floor
      const rock = 0xb45309;
      const mesa = 0xc2410c;
      const cap = 0xd97706;
      // Outer colossal canyon walls & central horseshoe promontory!
      b.box(0, 0.55, -4.4, 12.4, 5.6, 2.8, rock);
      b.box(-4.8, 0.55, 0, 2.8, 5.2, 10.8, mesa);
      b.box(4.8, 0.55, 0, 2.8, 5.2, 10.8, mesa);
      // Iconic central Hell's Bend rock tongue encircled by river loop!
      b.box(0, 0.55, 2.4, 4.6, 4.0, 5.6, rock);
      b.box(0, 4.55, 2.4, 3.6, 1.2, 4.4, cap);
      b.box(0, 6.15, -4.4, 12.2, 0.75, 2.6, cap);
      return true;
    }

    case 'kolmanskop': {
      b.box(0, 0, 0, 12.8, 0.85, 11.6, 0xe8b974); // Namib desert sand
      // Two abandoned 1908 pastel German colonial diamond-rush villas!
      b.box(-2.4, 0.85, -1.6, 4.8, 3.8, 4.2, 0x7dd3fc); // pastel blue ghost house
      b.box(-2.4, 4.65, -1.6, 5.2, 1.4, 4.6, 0x991b1b); // rusted red gable roof
      b.box(-2.4, 1.4, 0.55, 1.4, 2.2, 0.16, 0x1e293b); // dark open doorway
      b.box(3.2, 0.85, -2.0, 4.2, 3.2, 3.8, 0xfef08a); // pale yellow villa
      b.box(3.2, 4.05, -2.0, 4.6, 1.2, 4.2, 0xb45309);
      // Dramatic golden sand dune waves pouring straight inside doorways & windows!
      b.box(-1.6, 0.85, 2.0, 5.4, 1.9, 3.6, 0xf59e0b);
      b.box(2.4, 0.85, 2.6, 6.0, 1.3, 3.4, 0xd97706);
      return true;
    }

    // ==========================================
    // 🇲🇬 MADAGASCAR
    // ==========================================
    case 'baobabavenue': {
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0xb45309); // Iconic rust-red Morondava track!
      b.box(0, 0.75, 0, 3.8, 0.14, 11.6, 0xd97706); // sunset dirt lane
      // Six monumental 30 m endemic Grandidier's Baobab columns framing the avenue!
      const baobabs = [
        [-3.4, -3.4, 1.15], [3.4, -3.4, 1.1],
        [-3.4, 0.2, 1.05], [3.4, 0.2, 1.18],
        [-3.4, 3.6, 0.95], [3.4, 3.6, 1.0],
      ];
      for (const [bx, bz, s] of baobabs) {
        b.box(bx, 0.75, bz, 1.8 * s, 7.6 * s, 1.8 * s, 0xb8896a); // smooth coppery trunk!
        b.box(bx, 0.75 + 7.6 * s, bz, 3.4 * s, 1.2 * s, 3.2 * s, 0x15803d); // flat root-like crown
        b.box(bx, 1.95 + 7.6 * s, bz, 2.2 * s, 0.75 * s, 2.2 * s, 0x16a34a);
      }
      return true;
    }

    case 'tsingy': {
      b.box(0, 0, 0, 12.6, 0.85, 11.4, 0x14532d); // Hidden canyon jungle floor
      const rock = 0x64748b;
      const sharp = 0x94a3b8;
      // Razor-sharp 100 m cathedral of limestone Tsingy needles!
      const spires = [
        [-4.2, -2.4, 7.8], [-2.6, -1.6, 8.6], [-4.0, 1.8, 6.8], [-2.4, 2.4, 7.2],
        [4.2, -2.2, 8.2], [2.6, -1.8, 7.6], [4.0, 2.0, 7.4], [2.4, 2.6, 6.4],
        [0, -3.8, 8.0],
      ];
      for (const [sx, sz, h] of spires) {
        b.box(sx, 0.85, sz, 1.35, h * 0.65, 1.35, rock);
        b.box(sx, 0.85 + h * 0.65, sz, 0.75, h * 0.35, 0.75, sharp); // razor spire tip!
      }
      // Thrilling canyon suspension bridge linking the left & right stone peaks!
      b.box(0, 6.4, 0.4, 5.4, 0.32, 1.2, 0x92400e);
      b.box(0, 7.2, 1.0, 5.4, 0.14, 0.14, 0xe2e8f0);
      return true;
    }

    case 'isalolemurs': {
      b.box(0, 0, 0, 12.6, 0.8, 11.6, 0xd4a96a); // Isalo sandstone savanna
      b.box(2.0, 0.8, 2.4, 4.8, 0.25, 3.8, 0x06b6d4); // Natural Piscine Naturelle oasis!
      // Iconic wind-sculpted "Window of Isalo" Jurassic sandstone arch!
      const sand = 0xd97706;
      b.box(-3.8, 0.8, -1.8, 2.2, 6.2, 2.8, sand);
      b.box(0.4, 0.8, -1.8, 2.2, 6.2, 2.8, 0xb45309);
      b.box(-1.7, 5.4, -1.8, 6.4, 1.8, 2.8, 0xea580c); // natural stone arch bridge!
      // Playful striped Ring-Tailed Lemurs basking near the oasis!
      for (const [lx, lz] of [[2.8, -0.8], [-1.8, 3.0]]) {
        b.box(lx, 0.8, lz, 0.9, 1.4, 0.9, 0x94a3b8); // grey lemur body
        b.box(lx, 2.2, lz, 0.75, 0.75, 0.75, 0xf8fafc); // white mask face
        // Iconic black-and-white striped tail raised upright!
        b.box(lx - 0.65, 1.6, lz, 0.28, 0.55, 0.28, 0x0f172a);
        b.box(lx - 0.65, 2.15, lz, 0.28, 0.55, 0.28, 0xf8fafc);
        b.box(lx - 0.65, 2.7, lz, 0.28, 0.55, 0.28, 0x0f172a);
      }
      return true;
    }

    case 'nosyiranja': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x06b6d4); // Neon-turquoise Nosy Be surf!
      b.box(0, 0.55, 0, 10.6, 0.16, 9.6, 0x22d3ee, { opacity: 0.7 });
      // Twin emerald volcanic islands (Iranja Be & Iranja Kely)!
      b.box(-3.8, 0.55, -2.6, 4.4, 2.6, 4.4, 0x15803d);
      b.box(-3.8, 3.15, -2.6, 1.0, 2.4, 1.0, 0xf8fafc); // Eiffel lighthouse atop Iranja Be
      b.box(3.8, 0.55, 2.8, 3.4, 1.8, 3.4, 0x16a34a);
      // Iconic curved 2 km blinding pure-white tidal sandbar linking both islands!
      b.box(-1.6, 0.55, -0.8, 2.6, 0.4, 2.2, 0xf8fafc);
      b.box(0.2, 0.55, 0.4, 2.4, 0.38, 2.0, 0xf8fafc);
      b.box(1.8, 0.55, 1.6, 2.4, 0.4, 2.0, 0xf8fafc);
      return true;
    }

    case 'ambohimanga': {
      b.box(0, 0, 0, 12.6, 1.0, 11.4, 0x15803d); // Sacred forested Merina hill
      b.box(0, 1.0, 0, 9.4, 1.4, 8.4, 0x9a3412); // fortified terracotta courtyard
      // King Andrianampoinimerina's steep high-gabled rosewood Merina palace!
      b.box(-1.0, 2.4, -1.2, 4.4, 3.4, 4.0, 0x7c2d12);
      b.box(-1.0, 5.8, -1.2, 4.8, 2.8, 4.4, 0x451a03); // steep Malagasy pitched roof
      b.box(-1.0, 8.6, -1.2, 0.45, 1.6, 3.6, 0x92400e); // crossed rooftop tandrok'osy finials!
      // Famous 12-tonne circular rolling granite entrance disc gate in front!
      b.box(2.4, 2.4, 3.6, 3.0, 2.8, 0.9, 0x78716c); // rolling stone disc!
      b.box(-2.4, 2.4, 3.6, 4.2, 2.4, 1.2, 0xb45309); // outer stone wall
      return true;
    }

    // ==========================================
    // 🇹🇳 TUNISIA
    // ==========================================
    case 'sidibousaid': {
      b.box(0, 0, 3.4, 12.6, 0.55, 4.2, 0x0284c7); // Gulf of Tunis Mediterranean
      // Stepped blinding-white cliffside Andalusian-Tunisian villas!
      const white = 0xf8fafc;
      const cobalt = 0x2563eb;
      b.box(0, 0.55, -2.0, 11.4, 2.0, 5.8, 0x78716c); // cliff base
      b.box(-2.8, 2.55, -1.2, 4.2, 3.4, 3.8, white);
      b.box(2.4, 2.55, -1.8, 4.4, 4.2, 3.8, white);
      b.box(-2.8, 5.95, -1.2, 2.4, 1.6, 2.4, white); // whitewashed Tunisian cupola
      b.box(2.4, 6.75, -1.8, 2.2, 1.8, 2.2, cobalt); // iconic cobalt dome!
      // Signature studded cobalt-blue arched doors & mashrabiya bay windows!
      b.box(-2.8, 2.8, 0.75, 1.4, 2.2, 0.2, cobalt, { emissive: 0x1d4ed8, emissiveIntensity: 0.4 });
      b.box(2.4, 3.0, 0.15, 1.6, 2.4, 0.2, 0x3b82f6, { emissive: 0x2563eb, emissiveIntensity: 0.4 });
      // Overflowing magenta bougainvillea blossoms!
      b.box(0.0, 4.2, 0.6, 2.4, 1.8, 1.2, 0xec4899);
      return true;
    }

    case 'eljem': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0xd4b483); // Sun-baked Tunisian olive plain
      b.box(0, 0.7, 0, 9.2, 0.3, 7.4, 0xe8c78b); // arena sand floor
      const gold = 0xe8c78b;
      // Colossal freestanding golden-sandstone 3-tier Roman Amphitheatre of El Jem!
      const segs = 20;
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const rx = Math.cos(a) * 4.5;
        const rz = Math.sin(a) * 3.5;
        const h = i > 14 ? 2.6 : 4.8; // iconic partial western breach!
        b.box(rx, 0.7, rz, 1.2, h, 1.2, gold);
        if (i % 2 === 0 && h > 3) {
          b.box(rx * 1.04, 1.6, rz * 1.04, 0.55, 1.1, 0.55, 0x78350f);
          b.box(rx * 1.04, 3.6, rz * 1.04, 0.55, 1.1, 0.55, 0x78350f);
        }
      }
      return true;
    }

    case 'carthage': {
      b.box(0, 0, 2.8, 12.6, 0.55, 5.6, 0x0284c7); // Gulf of Tunis & circular Punic Harbor!
      b.box(0, 0, -2.4, 12.6, 0.9, 5.2, 0xd4b483); // Antonine seaside terrace
      // Iconic circular Phoenician Cothon naval harbor & central admiral's island!
      b.box(2.6, 0.55, 2.8, 4.4, 0.45, 4.2, 0xe8c78b);
      b.box(2.6, 0.75, 2.8, 3.2, 0.25, 3.0, 0x06b6d4); // ring harbor basin
      b.box(2.6, 0.75, 2.8, 1.4, 0.85, 1.4, 0xf5f0e4); // admiral's central island!
      // Towering seaside Corinthian marble columns of the Antonine Baths!
      const marble = 0xf5f0e4;
      for (const cx of [-4.2, -2.2, -0.2, 1.8]) {
        b.box(cx, 0.9, -2.2, 0.95, 5.2, 0.95, marble);
      }
      b.box(-2.2, 6.1, -2.2, 5.6, 0.85, 1.4, 0xe7dfd1); // classical architrave lintel
      return true;
    }

    case 'matmatasahara': {
      b.box(0, 0, 0, 12.8, 1.8, 11.8, 0xd99b52); // Ochre Tunisian desert plateau
      // Iconic sunken circular Amazigh troglodyte courtyard (Tatooine home)!
      b.box(-1.6, 1.1, 1.0, 5.6, 0.8, 5.6, 0x92400e); // sunken crater pit
      b.box(-1.6, 1.8, -1.8, 2.0, 1.6, 0.4, 0x451a03); // carved cave doorway
      // Iconic whitewashed desert dome hut (igloo moisture vaporator vibe!)
      b.box(3.4, 1.8, 2.2, 2.8, 1.6, 2.8, 0xf5f0e4);
      b.box(3.4, 3.4, 2.2, 2.0, 1.0, 2.0, 0xe7dfd1);
      // Sweeping golden Sahara dunes & glowing twin sunset orbs!
      b.box(0, 1.8, -3.6, 11.8, 2.8, 3.8, 0xea580c);
      b.box(2.6, 7.0, -4.4, 1.4, 1.4, 0.35, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      b.box(4.4, 6.0, -4.4, 1.0, 1.0, 0.35, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.0 });
      return true;
    }

    // ==========================================
    // 🇪🇹 ETHIOPIA
    // ==========================================
    case 'lalibela': {
      const tuff = 0xb91c1c;
      const carved = 0x991b1b;
      // Surrounding red volcanic bedrock plateau framing the deep sunken pit!
      b.box(0, 0, 0, 12.6, 0.85, 12.6, 0x7f1d1d); // trench floor
      b.box(0, 0.85, -5.2, 12.6, 4.4, 2.2, 0xa8553b);
      b.box(-5.2, 0.85, 0, 2.2, 4.4, 12.6, 0xa8553b);
      b.box(5.2, 0.85, 0, 2.2, 4.4, 12.6, 0xa8553b);
      // Iconic 15 m top-down rock-hewn Greek-cross Bete Giyorgis monolith!
      b.box(0, 0.85, 0, 6.2, 5.4, 2.4, tuff);
      b.box(0, 0.85, 0, 2.4, 5.4, 6.2, tuff);
      // Nested triple-cross chiseled roof relief!
      b.box(0, 6.25, 0, 4.6, 0.45, 1.6, carved);
      b.box(0, 6.25, 0, 1.6, 0.45, 4.6, carved);
      b.box(0, 6.7, 0, 2.8, 0.35, 0.9, 0xd97706);
      b.box(0, 6.7, 0, 0.9, 0.35, 2.8, 0xd97706);
      return true;
    }

    case 'danakildallol': {
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0xb45309); // Rust-iron Afar salt crust
      // Surreal neon-yellow sulfur terraces & electric-lime acid hydrothermal pools!
      b.box(-2.4, 0.75, 1.8, 5.2, 0.35, 4.2, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      b.box(-2.4, 1.1, 1.8, 3.0, 0.2, 2.4, 0x84cc16, { emissive: 0x65a30d, emissiveIntensity: 0.9 });
      b.box(2.8, 0.75, -0.8, 4.8, 0.4, 4.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.85 });
      b.box(1.8, 0.75, 3.4, 3.8, 0.3, 2.4, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.65 });
      // Steaming mineral salt chimneys & geyser plumes!
      for (const [cx, cz, h] of [[-3.4, -2.6, 4.4], [-1.0, -3.2, 5.4], [3.6, -3.4, 3.8]]) {
        b.box(cx, 0.75, cz, 1.6, h, 1.6, 0xeab308);
        b.box(cx, 0.75 + h, cz, 1.2, 1.4, 1.2, 0xf8fafc, { opacity: 0.7 }); // hydrothermal steam!
      }
      return true;
    }

    case 'simienmountains': {
      b.box(0, 0, 0, 12.6, 0.9, 11.6, 0x15803d); // Afro-alpine green plateau
      // Dramatic jagged "Chess Pieces of the Gods" Simien basalt cliffs!
      b.box(-2.8, 0.9, -2.4, 5.4, 7.6, 4.4, 0x57534e);
      b.box(-2.8, 8.5, -2.4, 5.6, 0.75, 4.6, 0x16a34a); // flat green mesa crown
      b.box(3.4, 0.9, -3.0, 3.8, 6.2, 3.8, 0x475569);
      b.box(0.6, 0.9, -3.8, 2.2, 8.8, 2.2, 0x64748b); // towering chess-piece spire!
      // Spiky endemic Giant Lobelia plants & red-chested Gelada Baboon!
      for (const lx of [-4.2, 4.4]) {
        b.box(lx, 0.9, 2.8, 0.65, 3.4, 0.65, 0x65a30d);
        b.box(lx, 1.4, 2.8, 1.6, 0.65, 1.6, 0x22c55e);
      }
      b.box(1.4, 0.9, 2.6, 1.4, 1.6, 1.2, 0x92400e); // shaggy golden-brown Gelada
      b.box(1.4, 1.5, 3.25, 0.6, 0.6, 0.16, 0xef4444); // iconic red-heart chest!
      return true;
    }

    case 'axumobelisks': {
      b.box(0, 0, 0, 12.4, 0.85, 11.4, 0xd4b483); // Ancient Aksumite royal stelae plaza
      const granite = 0x94a3b8;
      const carved = 0x64748b;
      // Towering 24 m single-piece sculpted King Ezana & Axum Granite Obelisks!
      for (const [ox, oz, h, s] of [[0, -0.4, 10.6, 1.0], [-3.6, -1.6, 7.8, 0.82], [3.6, 1.2, 6.8, 0.76]]) {
        b.box(ox, 0.85, oz, 2.4 * s, 0.7, 2.4 * s, carved); // altar base plate
        b.box(ox, 1.55, oz, 1.6 * s, h, 0.95 * s, granite);
        // Sculpted false multi-story Aksumite palace windows!
        for (let f = 0; f < 4; f++) {
          b.box(ox, 2.4 + f * 1.9 * s, oz + 0.52 * s, 1.1 * s, 0.45 * s, 0.12, 0x334155);
        }
        b.box(ox, 1.55 + h, oz, 1.2 * s, 0.9 * s, 0.8 * s, 0xcbd5e1); // rounded top finial
      }
      return true;
    }

    case 'gondarcastle': {
      b.box(0, 0, 0, 12.4, 0.85, 11.4, 0x15803d); // Highland fortress gardens
      const basalt = 0x57534e;
      const trim = 0x991b1b;
      // Emperor Fasilides's 1636 dark-basalt "Camelot of Africa" royal palace!
      b.box(0, 0.85, 0, 7.6, 5.2, 6.4, basalt);
      b.box(0, 6.05, 0, 7.9, 0.75, 6.7, 0x44403c); // crenellated battlements
      b.box(0, 3.0, 3.25, 2.0, 2.4, 0.2, trim); // red-tuff framed arched entry
      // Four unmistakable white egg-domed Gondarine corner turrets!
      for (const [tx, tz] of [[-3.8, -3.2], [3.8, -3.2], [-3.8, 3.2], [3.8, 3.2]]) {
        b.box(tx, 0.85, tz, 1.9, 6.2, 1.9, 0x78716c);
        b.box(tx, 7.05, tz, 1.6, 1.6, 1.6, 0xe7dfd1); // egg-shaped dome cap!
      }
      // Tall square central watchtower keep
      b.box(-1.6, 6.8, -1.0, 2.8, 3.4, 2.8, basalt);
      return true;
    }

    // ==========================================
    // 🇧🇼 BOTSWANA
    // ==========================================
    case 'okavangodelta': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4); // Crystal Okavango lily lagoon!
      // Lush green papyrus reed islands framing winding channels
      b.box(-4.2, 0.55, -2.6, 4.2, 1.4, 5.6, 0x15803d);
      b.box(4.2, 0.55, 2.4, 4.0, 1.3, 5.4, 0x16a34a);
      // Floating emerald water lilies & pink lotus blooms
      for (const [lx, lz] of [[-1.2, 3.6], [1.8, -2.8], [-3.0, 2.4]]) {
        b.box(lx, 0.55, lz, 1.4, 0.16, 1.4, 0x22c55e);
        b.box(lx, 0.71, lz, 0.45, 0.35, 0.45, 0xf472b6);
      }
      // Traditional poled wooden Mokoro dugout canoe gliding silently!
      b.box(-0.6, 0.55, 0.8, 1.1, 0.5, 4.6, 0x92400e);
      b.box(-0.2, 1.05, -0.4, 0.16, 3.2, 0.16, 0xd97706); // ngashi poling stick
      // Wading Okavango Hippo peeking up in the water!
      b.box(2.4, 0.55, -0.6, 2.2, 1.2, 1.6, 0x64748b);
      return true;
    }

    case 'chobeelephants': {
      b.box(0, 0, 1.8, 12.8, 0.55, 7.6, 0x0284c7); // Shimmering Chobe River
      b.box(0, 0, -3.4, 12.8, 1.0, 4.2, 0x16a34a); // Lush Sedudu floodplain island
      // Family herd of giant Chobe Elephants splashing & crossing the river!
      for (const [ex, ez, s] of [[-2.6, 1.6, 1.2], [1.6, 2.6, 1.0], [4.0, -2.2, 0.88]]) {
        b.box(ex, 0.55, ez, 2.6 * s, 1.9 * s, 1.5 * s, 0x64748b);
        b.box(ex + 1.3 * s, 1.15, ez, 1.1 * s, 1.2 * s, 1.1 * s, 0x94a3b8);
        b.box(ex + 1.9 * s, 0.75, ez, 0.38 * s, 1.4 * s, 0.38 * s, 0x64748b); // snorkel trunk!
        b.box(ex + 2.0 * s, 1.1, ez + 0.32 * s, 0.8 * s, 0.2 * s, 0.2 * s, 0xf8fafc); // tusks
      }
      // Chobe safari riverboat watching peacefully
      b.box(-3.6, 0.55, 4.2, 3.2, 0.6, 1.3, 0xf8fafc);
      return true;
    }

    case 'makgadikgadi': {
      // Vast blinding white Makgadikgadi Salt Pan!
      b.box(0, 0, 0, 12.8, 0.65, 11.8, 0xf1f5f9);
      // Mystical rocky Kubu Island crowned by ancient gnarled Baobab!
      b.box(-2.4, 0.65, -1.6, 5.8, 1.8, 5.2, 0x78716c);
      b.box(-2.4, 2.45, -1.6, 2.2, 4.4, 2.2, 0x9c826b);
      b.box(-2.4, 6.85, -1.6, 4.4, 1.4, 4.0, 0x65a30d);
      // Adorable standing upright Kalahari Meerkat sentries warming in the sun!
      for (const [mx, mz, h] of [[2.2, 2.2, 2.2], [3.6, 1.6, 1.8], [3.0, 3.2, 1.5]]) {
        b.box(mx, 0.65, mz, 0.75, h, 0.7, 0xd4a359);
        b.box(mx, 0.65 + h, mz, 0.65, 0.6, 0.65, 0xe8c78b);
        b.box(mx, 0.8 + h, mz + 0.34, 0.5, 0.2, 0.1, 0x1e293b); // dark meerkat eye mask!
      }
      return true;
    }

    case 'tsodilohills': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0xd4a96a); // Flat golden Kalahari bush
      // Sacred purple-copper quartzite Tsodilo mesas thrusting skyward!
      b.box(-1.8, 0.8, -1.8, 6.8, 5.6, 5.0, 0x9a3412); // Male Hill
      b.box(-1.8, 6.4, -1.8, 5.0, 2.2, 3.6, 0x7c2d12);
      b.box(3.8, 0.8, -2.4, 4.2, 4.4, 4.0, 0xb45309); // Female Hill
      // Vivid ochre & white ancient San rock-art panel on the cliff face!
      b.box(-1.8, 2.2, 0.75, 4.6, 2.4, 0.18, 0xc2410c);
      b.box(-2.8, 3.0, 0.9, 1.2, 0.8, 0.12, 0xfef3c7, { emissive: 0xf59e0b, emissiveIntensity: 0.45 }); // eland art
      b.box(-0.6, 2.8, 0.9, 1.1, 0.9, 0.12, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      return true;
    }

    // ==========================================
    // 🇸🇨 SEYCHELLES
    // ==========================================
    case 'ansesourcedargent': {
      b.box(0, 0, 2.2, 12.8, 0.55, 7.0, 0x06b6d4); // Glass-clear La Digue shallows
      b.box(0, 0, -2.8, 12.8, 0.85, 5.2, 0xf8fafc); // Blinding white coral sand
      // Colossal fluted pink-silver 750M-year-old Gondwana Granite Boulders!
      const gran = 0xcbd5e1;
      const pink = 0xd6c7c2;
      b.box(-3.6, 0.85, -1.4, 4.2, 4.6, 3.8, pink);
      b.box(-3.6, 5.45, -1.4, 2.8, 1.4, 2.6, gran);
      b.box(3.4, 0.85, -0.4, 3.8, 3.8, 3.6, gran);
      b.box(4.6, 0.85, 2.4, 2.4, 2.4, 2.4, pink);
      // Graceful leaning Seychelles coconut palms framing the granite cove
      for (const px of [-0.6, 1.2]) {
        b.box(px, 0.85, -3.4, 0.45, 4.2, 0.45, 0x78350f);
        b.box(px + 0.4, 5.05, -2.8, 3.0, 0.85, 2.6, 0x16a34a);
      }
      return true;
    }

    case 'valleedemai': {
      b.box(0, 0, 0, 12.6, 0.85, 11.6, 0x14532d); // Primeval Praslin forest floor
      // Towering prehistoric 30 m Coco de Mer giant fan palms!
      for (const [px, pz, h] of [[-3.2, -1.6, 7.6], [0.4, -2.4, 8.8], [3.6, -1.2, 7.0], [-1.8, 2.4, 6.0]]) {
        b.box(px, 0.85, pz, 0.65, h, 0.65, 0x78350f);
        b.box(px, 0.85 + h, pz, 3.8, 1.4, 3.8, 0x15803d); // colossal fan fronds!
        b.box(px, 2.25 + h, pz, 2.4, 0.9, 2.4, 0x22c55e);
      }
      // Iconic giant double-lobed 25 kg Coco de Mer nut on display plinth!
      b.box(2.0, 0.85, 2.8, 1.4, 1.2, 1.4, 0x78350f);
      b.box(1.6, 2.05, 2.8, 1.1, 1.4, 1.1, 0x451a03);
      b.box(2.4, 2.05, 2.8, 1.1, 1.4, 1.1, 0x451a03);
      return true;
    }

    case 'aldabraatoll': {
      b.box(0, 0, 0, 12.8, 0.55, 12.0, 0x0284c7); // Deep Indian Ocean
      b.box(0, 0.55, 0, 8.8, 0.18, 8.2, 0x22d3ee, { opacity: 0.78 }); // vast turquoise lagoon
      // Raised coral ring island encircling the UNESCO sanctuary!
      b.box(0, 0.55, -4.4, 10.6, 0.95, 2.4, 0x16a34a);
      b.box(0, 0.55, 4.4, 10.6, 0.95, 2.4, 0x15803d);
      b.box(-4.6, 0.55, 0, 2.4, 0.95, 10.6, 0x22c55e);
      b.box(4.6, 0.55, 0, 2.4, 0.95, 10.6, 0x16a34a);
      // Giant domed Aldabra Tortoises roaming the coral ring!
      for (const [tx, tz, s] of [[-1.6, 4.2, 1.1], [2.4, 4.2, 0.88], [0.4, -4.2, 1.0]]) {
        b.box(tx, 1.5, tz, 2.2 * s, 1.4 * s, 1.8 * s, 0x44403c);
        b.box(tx + 1.3 * s, 1.8, tz, 0.7 * s, 0.65 * s, 0.6 * s, 0x57534e);
      }
      return true;
    }

    case 'victoriamahe': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0x475569); // Victoria roundabout plaza
      // Lush green Morne Seychellois granite peak rising behind capital!
      b.box(0, 0.75, -3.6, 11.8, 5.4, 3.8, 0x15803d);
      b.box(-1.6, 6.15, -3.8, 6.2, 2.8, 2.6, 0x64748b);
      // Iconic 1903 gleaming silver Little Ben Clocktower of Victoria!
      const silver = 0xe2e8f0;
      b.box(0, 0.75, 1.2, 2.8, 1.2, 2.8, 0x94a3b8); // stepped plinth
      b.box(0, 1.95, 1.2, 1.8, 5.2, 1.8, silver);
      b.box(0, 7.15, 1.2, 2.2, 1.8, 2.2, 0xf8fafc); // clock chamber
      b.box(0, 7.7, 2.35, 1.2, 1.2, 0.14, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.85 }); // lit clock dial!
      b.box(0, 8.95, 1.2, 1.2, 1.8, 1.2, silver); // pointed Victorian spire
      return true;
    }

    // ==========================================
    // 🇲🇺 MAURITIUS
    // ==========================================
    case 'lemorne': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x06b6d4); // Shallow turquoise lagoon
      // Mind-bending optical-illusion "Underwater Waterfall" sand plunge into deep navy!
      b.box(2.6, 0.56, 2.2, 6.2, 0.16, 6.2, 0x0f172a); // abyssal ocean shelf
      b.box(1.4, 0.58, 1.4, 3.6, 0.18, 4.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.65 });
      b.box(2.4, 0.6, 2.0, 2.2, 0.18, 3.4, 0xe0f2fe, { opacity: 0.85 }); // cascading white sand illusion!
      // Dramatic 556 m UNESCO Le Morne Brabant flat-topped basalt monolith!
      b.box(-2.8, 0.55, -2.0, 6.2, 1.4, 6.0, 0xfef9c3); // white beach peninsula
      b.box(-3.0, 1.95, -2.2, 5.2, 5.8, 4.6, 0x475569);
      b.box(-3.0, 7.75, -2.2, 4.6, 1.0, 4.0, 0x15803d); // emerald tabletop peak!
      return true;
    }

    case 'chamarelearth': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0x15803d); // Surrounding emerald forest
      // Surreal rippling volcanic dunes naturally striped in 7 rainbow hues!
      const stripes = [
        { z: -3.2, h: 3.4, col: 0x991b1b }, // crimson
        { z: -1.8, h: 4.2, col: 0x7e22ce }, // violet
        { z: -0.4, h: 3.6, col: 0x1d4ed8 }, // indigo
        { z: 1.0, h: 4.0, col: 0xd97706 }, // ochre
        { z: 2.4, h: 3.2, col: 0xea580c }, // amber
        { z: 3.8, h: 2.6, col: 0xdb2777 }, // magenta
      ];
      for (const s of stripes) {
        b.box(0, 0.8, s.z, 10.6, s.h, 1.5, s.col);
      }
      // Wooden viewing balustrade on front-left
      b.box(-4.4, 3.4, 3.8, 2.6, 0.65, 1.6, 0x78350f);
      return true;
    }

    case 'gangatalao': {
      b.box(0, 0, 1.8, 12.6, 0.55, 7.6, 0x0369a1); // Sacred misty crater lake!
      b.box(0, 0, -2.8, 12.6, 1.1, 4.8, 0x15803d);
      // Towering 33 m bronze-and-gold Mangal Mahadev statue of Lord Shiva!
      const bronze = 0xd97706;
      const gold = 0xfacc15;
      b.box(-2.0, 1.1, -2.2, 3.4, 1.6, 3.0, 0xf8fafc); // white temple base
      b.box(-2.0, 2.7, -2.2, 2.2, 5.4, 1.8, bronze, { emissive: 0xb45309, emissiveIntensity: 0.4 });
      b.box(-2.0, 8.1, -2.2, 1.4, 1.6, 1.4, gold); // crowned head
      b.box(-0.2, 2.7, -2.2, 0.28, 7.8, 0.28, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.85 }); // sacred trident!
      b.box(-0.2, 10.2, -2.2, 1.2, 0.55, 0.28, 0xfef08a);
      // Colorful lakeside Hindu temple pavilion on right
      b.box(3.2, 1.1, -1.8, 3.6, 2.4, 3.2, 0xf8fafc);
      b.box(3.2, 3.5, -1.8, 2.8, 1.8, 2.6, 0xf97316);
      return true;
    }

    case 'ileauxcerfs': {
      b.box(0, 0, 0, 12.8, 0.55, 12.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 }); // Glowing eastern lagoon
      // Sugar-white Île aux Cerfs tidal sandbar & whispering casuarina pines!
      b.box(-2.2, 0.55, -2.0, 6.8, 0.85, 5.4, 0xf8fafc);
      for (const [px, pz] of [[-3.6, -2.6], [-1.0, -3.2], [-3.2, -0.4]]) {
        b.box(px, 1.4, pz, 0.45, 3.4, 0.45, 0x78350f);
        b.box(px, 4.8, pz, 2.6, 0.9, 2.6, 0x16a34a);
      }
      // Bright rainbow Parasail canopy soaring over turquoise bay & speedboat!
      b.box(3.2, 6.8, 1.2, 3.6, 1.0, 2.0, 0xef4444);
      b.box(3.2, 7.8, 1.2, 2.4, 0.8, 1.8, 0xfacc15);
      b.box(3.2, 4.2, 1.2, 0.14, 3.0, 0.14, 0xf8fafc); // parasail line
      b.box(2.4, 0.55, 3.6, 2.8, 0.55, 1.2, 0xf8fafc); // speedboat!
      return true;
    }

    case 'pamplemousses': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0x15803d); // 1770 Botanical Gardens
      // Tranquil rectangular reflecting water-lily pond!
      b.box(0, 0.75, 1.0, 10.2, 0.25, 7.2, 0x0e7490);
      // Colossal 2 m upturned-rim Victoria amazonica giant water lilies & lotus blooms!
      const pads = [[-3.0, -0.6], [0.2, 1.6], [3.2, -0.4], [-1.8, 3.0], [2.4, 2.8]];
      for (const [px, pz] of pads) {
        b.box(px, 1.0, pz, 2.4, 0.28, 2.4, 0x22c55e); // giant lily tray!
        b.box(px, 1.28, pz, 0.75, 0.55, 0.75, 0xf8fafc, { emissive: 0xfda4af, emissiveIntensity: 0.4 }); // white-pink lotus
      }
      // Historic stone botanical pavilion & soaring Royal Palms behind!
      b.box(0, 0.75, -4.0, 5.4, 3.2, 2.4, 0xf5f0e4);
      b.box(0, 3.95, -4.0, 5.8, 0.9, 2.8, 0x991b1b);
      for (const tx of [-4.4, 4.4]) {
        b.box(tx, 0.75, -4.0, 0.5, 5.2, 0.5, 0xd6cfc2);
        b.box(tx, 5.95, -4.0, 2.6, 0.9, 2.6, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇫🇯 FIJI
    // ==========================================
    case 'mamanucabures': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x06b6d4); // South Pacific turquoise barrier reef
      b.box(0, 0.55, 0, 10.8, 0.16, 9.8, 0x22d3ee, { opacity: 0.72 });
      // White coral cay island
      b.box(-1.6, 0.55, -1.0, 6.8, 0.85, 6.2, 0xf8fafc);
      // Traditional high-pitched thatched Fijian Bures!
      for (const [bx, bz] of [[-2.8, -1.6], [0.2, -0.2]]) {
        b.box(bx, 1.4, bz, 2.4, 1.4, 2.4, 0x92400e);
        b.box(bx, 2.8, bz, 3.0, 1.8, 3.0, 0xa16207); // steep Fijian bure thatch!
        b.box(bx, 4.6, bz, 1.4, 1.1, 1.4, 0x854d0e);
      }
      // Famous floating two-level Cloud 9 overwater lagoon deck on right!
      b.box(3.6, 0.55, 2.6, 3.2, 1.2, 2.8, 0xf8fafc);
      b.box(3.6, 1.75, 2.6, 3.0, 0.35, 2.6, 0x0284c7);
      return true;
    }

    case 'yasawalagoon': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0ea5e9); // Iconic glowing Yasawa Blue Lagoon!
      // Dramatic emerald volcanic peak & Sawa-i-Lau limestone sea cave dome!
      b.box(-2.4, 0.55, -2.4, 7.6, 5.4, 4.8, 0x15803d);
      b.box(-2.4, 5.95, -2.4, 4.4, 2.4, 3.2, 0x16a34a);
      // Hollow sunlit coastal Sawa-i-Lau sea cave mouth glowing sapphire inside!
      b.box(-1.6, 0.55, 0.2, 3.2, 2.6, 1.4, 0x0f172a);
      b.box(-1.6, 0.58, 0.6, 2.6, 0.2, 1.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.85 });
      // White crescent ivory beach & Fijian outrigger canoe
      b.box(3.4, 0.55, -1.6, 3.4, 0.8, 4.2, 0xf8fafc);
      b.box(1.8, 0.55, 3.2, 1.0, 0.45, 3.6, 0xb45309);
      b.box(2.8, 0.55, 3.2, 0.22, 0.22, 3.0, 0x92400e); // outrigger float
      return true;
    }

    case 'taveunifalls': {
      b.box(0, 0, 2.2, 12.6, 0.55, 6.6, 0x0d9488); // Crystal emerald volcanic swimming basin
      // Lush mossy Garden Island rainforest cliff wall
      b.box(0, 0.55, -2.8, 12.0, 7.4, 4.4, 0x14532d);
      b.box(-4.2, 0.55, 0.2, 3.4, 5.2, 3.8, 0x15803d);
      b.box(4.2, 0.55, 0.2, 3.4, 5.2, 3.8, 0x166534);
      // Thunderous 24 m Tavoro Waterfall plunging into the jungle basin!
      b.box(0, 0.55, -0.5, 2.4, 7.4, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.75 });
      b.box(0, 0.55, 0.4, 3.8, 0.4, 2.0, 0xf0f9ff);
      // Glowing 180° International Date Line marker stone ("TODAY | YESTERDAY")!
      b.box(3.8, 0.55, 3.6, 2.2, 1.8, 0.65, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      return true;
    }

    case 'naditemple': {
      b.box(0, 0, 0, 12.4, 0.75, 11.4, 0xe2e8f0); // Nadi temple courtyard
      // Vivid rainbow-tiered Dravidian Gopuram pyramid (largest Hindu temple in S. Hemisphere)!
      const tiers = [
        { w: 7.4, d: 5.2, h: 2.2, col: 0xdc2626 }, // crimson base
        { w: 6.0, d: 4.2, h: 1.8, col: 0x0ea5e9 }, // sky blue
        { w: 4.8, d: 3.4, h: 1.6, col: 0xfacc15 }, // saffron gold
        { w: 3.6, d: 2.6, h: 1.5, col: 0x10b981 }, // emerald
        { w: 2.4, d: 1.8, h: 1.4, col: 0xf43f5e }, // magenta
      ];
      let y = 0.75;
      for (const t of tiers) {
        b.box(0, y, 0, t.w, t.h, t.d, t.col);
        y += t.h;
      }
      // Golden barrel-vaulted kalasam crown pinnacles!
      b.box(0, y, 0, 2.8, 1.2, 1.4, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      // Tropical Fijian coconut palms flanking the rainbow courtyard
      for (const px of [-4.8, 4.8]) {
        b.box(px, 0.75, 3.2, 0.45, 3.8, 0.45, 0x78350f);
        b.box(px, 4.55, 3.2, 2.4, 0.8, 2.4, 0x16a34a);
      }
      return true;
    }

    default:
      return false;
  }
}

// Ensure Vite reloads active WebGL scenes cleanly if voxel builders are edited
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    window.location.reload();
  });
}
