import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 16 Grand Finale Batch 3 —
// Guam (+8), Northern Mariana Islands (+8), American Samoa (+8), Niue (+8) = 32 unique models
export function buildDeepStep16PacificA1VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇬🇺 GUAM (+8)
    // ==========================================
    case 'gu16cathedral': {
      // Plaza de España emerald courtyard & paved limestone approach
      b.box(0, 0, 0, 10.4, 0.36, 9.0, 0x15803d);
      b.box(0, 0.36, 2.7, 2.8, 0.14, 3.2, 0xe2e8f0);
      b.box(0, 0.36, -0.5, 7.0, 0.28, 6.2, 0xf1f5f9);
      const white = 0xf8fafc;
      const trim = 0xd6d3d1;
      const terracotta = 0xc2410c;
      const roofBright = 0xea580c;
      // Main whitewashed basilica nave
      b.box(0, 0.64, -0.9, 4.6, 2.9, 4.6, white);
      // Terracotta pitched nave roof
      b.box(0, 3.54, -0.9, 5.0, 0.36, 4.9, terracotta);
      b.box(0, 3.9, -0.9, 3.8, 0.36, 4.7, roofBright);
      b.box(0, 4.26, -0.9, 2.4, 0.34, 4.5, terracotta);
      // Central crossing cupola dome behind facade
      b.box(0, 4.5, -1.7, 1.8, 0.85, 1.8, white);
      b.box(0, 5.35, -1.7, 1.35, 0.55, 1.35, terracotta);
      b.box(0, 5.9, -1.7, 0.16, 0.65, 0.16, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Warm arched side windows
      for (const wz of [-2.2, -0.9, 0.4]) {
        b.box(-2.32, 1.4, wz, 0.12, 1.3, 0.58, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        b.box(2.32, 1.4, wz, 0.12, 1.3, 0.58, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Twin Spanish-Chamorro Baroque bell towers with arched belfries & domed cupolas
      for (const tx of [-2.2, 2.2]) {
        b.box(tx, 0.64, 1.55, 1.55, 4.4, 1.55, white);
        b.box(tx, 3.4, 1.55, 1.72, 0.24, 1.72, trim);
        b.box(tx, 5.04, 1.55, 1.72, 0.24, 1.72, trim);
        b.box(tx, 3.85, 2.34, 0.56, 0.9, 0.12, 0x334155);
        b.box(tx, 5.28, 1.55, 1.15, 0.72, 1.15, white);
        b.box(tx, 6.0, 1.55, 0.85, 0.48, 0.85, terracotta);
        b.box(tx, 6.48, 1.55, 0.14, 0.75, 0.14, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      }
      // Central Baroque pediment, arched entrance portal & rose window
      b.box(0, 0.64, 1.65, 1.65, 1.65, 0.35, 0x7c2d12);
      b.box(0, 2.6, 1.6, 1.0, 1.0, 0.18, 0xfef08a, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      b.box(0, 3.85, 1.55, 2.5, 0.7, 0.42, white);
      b.box(0, 4.55, 1.55, 1.4, 0.45, 0.42, trim);
      // Hagåtña plaza coconut palms
      for (const [px, pz] of [[-4.1, 2.9], [4.1, 2.9], [-4.2, -2.6], [4.2, -2.6]]) {
        b.box(px, 0.36, pz, 0.3, 3.1, 0.3, 0x78350f);
        b.box(px, 3.35, pz, 1.65, 0.42, 1.65, 0x22c55e);
        b.box(px, 3.75, pz, 0.95, 0.32, 0.95, 0x16a34a);
      }
      return true;
    }

    case 'gu16asanmemorial': {
      // Turquoise Philippine Sea bay in front & crescent golden sand beach
      b.box(0, 0, 2.9, 10.6, 0.95, 3.0, 0x0284c7);
      b.box(0, 0.95, 2.7, 10.2, 0.14, 2.4, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 1.05, 1.75, 9.6, 0.1, 0.55, 0xf8fafc, { opacity: 0.8 });
      b.box(0, 0, 0.7, 10.6, 1.08, 1.8, 0xfde68a);
      // Sweeping green War in the Pacific coastal lawn
      b.box(-1.1, 0, -2.1, 8.4, 1.24, 4.2, 0x15803d);
      b.box(-1.2, 1.24, -1.9, 6.2, 0.26, 3.2, 0xe2e8f0);
      // Curved segmented white memorial wall with dark inscribed granite name panels
      b.box(-1.4, 1.5, -2.8, 3.8, 1.95, 0.52, 0xf8fafc);
      b.box(-1.4, 1.76, -2.5, 3.2, 1.25, 0.12, 0x1e293b);
      b.box(-3.65, 1.5, -2.05, 1.45, 1.75, 0.52, 0xf8fafc);
      b.box(-3.55, 1.74, -1.76, 1.05, 1.1, 0.12, 0x1e293b);
      b.box(0.85, 1.5, -2.05, 1.45, 1.75, 0.52, 0xf8fafc);
      b.box(0.75, 1.74, -1.76, 1.05, 1.1, 0.12, 0x1e293b);
      // Central star memorial plinth & towering flagpole with banner
      b.box(-1.4, 1.5, -1.0, 1.7, 0.5, 1.7, 0xcbd5e1);
      b.box(-1.4, 2.0, -1.0, 0.18, 4.35, 0.18, 0xf8fafc);
      b.box(-1.4, 6.35, -1.0, 0.34, 0.34, 0.34, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      b.box(-0.7, 5.4, -1.0, 1.25, 0.72, 0.1, 0x1d4ed8);
      b.box(-0.7, 5.4, -0.96, 0.55, 0.32, 0.12, 0xdc2626);
      // Dramatic Asan Point volcanic-limestone headland promontory on right side
      b.box(3.85, 0.95, -1.1, 2.9, 2.9, 5.2, 0x57534e);
      b.box(3.95, 3.85, -1.2, 2.4, 1.25, 4.2, 0x78716c);
      b.box(3.95, 5.1, -1.2, 2.2, 0.55, 3.7, 0x16a34a);
      b.box(3.8, 5.65, -1.9, 1.5, 0.9, 1.7, 0x22c55e);
      // Shady coastal palms & memorial overlook trees framing the park
      for (const [px, pz] of [[-4.4, 0.1], [-3.8, -3.5], [1.4, 0.1]]) {
        b.box(px, 1.2, pz, 0.28, 2.6, 0.28, 0x78350f);
        b.box(px, 3.7, pz, 1.55, 0.45, 1.55, 0x22c55e);
      }
      return true;
    }

    case 'gu16pagatcave': {
      // Deep cobalt Pacific Ocean on right crashing against east-coast Pagat cliffs
      b.box(2.5, 0, 0.6, 5.4, 0.42, 7.8, 0x0369a1);
      b.box(2.4, 0.42, 0.7, 4.8, 0.14, 7.2, 0x38bdf8, { opacity: 0.72 });
      b.box(0.55, 0.52, 0.8, 0.95, 0.18, 6.2, 0xf8fafc, { opacity: 0.85 });
      const rockDark = 0x57534e;
      const rockMid = 0x78716c;
      const limestone = 0xd6d3d1;
      // Stepped eastern coral-limestone sea cliff ledge & cutaway cavern shell on left
      b.box(-2.2, 0, -0.4, 5.4, 0.55, 7.6, rockDark);
      b.box(-4.1, 0.55, -0.8, 1.7, 4.1, 6.4, rockDark);
      b.box(-2.1, 0.55, -3.4, 4.8, 4.1, 1.2, rockMid);
      b.box(0.25, 0.55, -0.8, 1.35, 3.8, 5.8, rockMid);
      // Vaulted karst cave roof & jungle plateau atop Pagat cliff
      b.box(-1.8, 4.35, -0.8, 6.4, 0.72, 6.4, limestone);
      b.box(-1.8, 5.07, -0.8, 6.1, 0.48, 5.8, 0x15803d);
      // Glowing cyan freshwater aquifer pool inside Pagat Cave!
      b.box(-1.9, 0.25, -0.6, 3.4, 0.42, 4.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.68 });
      b.box(-1.9, 0.66, -0.6, 3.1, 0.14, 3.8, 0x67e8f9, { opacity: 0.82 });
      // Hanging ivory cave stalactites
      for (const [sx, sz, len] of [[-2.9, -1.6, 1.65], [-1.9, -2.0, 2.05], [-0.9, -1.2, 1.45], [-2.4, 0.3, 1.25], [-1.1, 0.4, 1.35]]) {
        b.box(sx, 4.35 - len, sz, 0.32, len, 0.32, 0xe7e5e4);
        b.box(sx, 4.35 - len - 0.28, sz, 0.18, 0.28, 0.18, 0xfef3c7);
      }
      // Ancient CHamoru Latte Stone pillars standing atop the Pagat jungle bluff!
      for (const lx of [-3.3, -2.1]) {
        b.box(lx, 5.55, 0.8, 0.42, 1.15, 0.42, 0xd6d3d1); // Haligi shaft
        b.box(lx, 6.7, 0.8, 0.82, 0.42, 0.82, 0xe7e5e4); // Tasa capstone
      }
      // Lush Yigo limestone forest canopy on upper bluff
      b.box(-3.6, 5.55, -2.1, 2.1, 1.1, 2.1, 0x166534);
      b.box(-0.7, 5.55, -1.9, 2.2, 1.25, 2.0, 0x22c55e);
      b.box(0.4, 5.55, 0.6, 1.5, 0.85, 1.6, 0x16a34a);
      return true;
    }

    case 'gu16talaifakbridge': {
      // Flowing coastal tidal river cutting front-to-back between lush southern Guam banks
      b.box(0, 0, 0, 4.8, 0.92, 9.2, 0x0284c7);
      b.box(0, 0.92, 0, 4.4, 0.14, 8.8, 0x38bdf8, { opacity: 0.78 });
      // Left & right tropical riverbanks with coral stone retaining walls
      b.box(-3.8, 0, 0, 3.0, 1.85, 9.0, 0x15803d);
      b.box(3.8, 0, 0, 3.0, 1.85, 9.0, 0x15803d);
      b.box(-2.5, 0.9, 0, 0.72, 0.92, 8.6, 0x78716c);
      b.box(2.5, 0.9, 0, 0.72, 0.92, 8.6, 0x78716c);
      const coralDark = 0x78716c;
      const coralMid = 0xa8a29e;
      const coralLight = 0xd6d3d1;
      // Central triangular cutwater pier & flanking bridge abutments
      b.box(0, 0.9, 0, 1.05, 1.85, 3.2, coralDark);
      b.box(0, 0.9, 1.75, 0.62, 1.5, 0.45, coralMid);
      b.box(0, 0.9, -1.75, 0.62, 1.5, 0.45, coralMid);
      b.box(-2.55, 0.9, 0, 1.15, 2.1, 3.2, coralDark);
      b.box(2.55, 0.9, 0, 1.15, 2.1, 3.2, coralDark);
      // Twin semicircular Spanish coral-masonry arches spanning left & right channels!
      for (const ax of [-1.28, 1.28]) {
        b.box(ax - 0.68, 2.2, 0, 0.45, 0.75, 2.95, coralMid);
        b.box(ax + 0.68, 2.2, 0, 0.45, 0.75, 2.95, coralMid);
        b.box(ax, 2.63, 0, 1.18, 0.48, 2.95, coralLight);
      }
      // Cobbled El Camino Real roadbed & mossy Spanish colonial parapet walls
      b.box(0, 3.03, 0, 8.6, 0.36, 2.95, coralMid);
      b.box(0, 3.39, 1.28, 8.6, 0.62, 0.34, coralLight);
      b.box(0, 3.39, -1.28, 8.6, 0.62, 0.34, coralLight);
      // Stone approach ramps onto riverbanks
      b.box(-4.2, 1.85, 0, 1.6, 1.18, 2.9, coralDark);
      b.box(4.2, 1.85, 0, 1.6, 1.18, 2.9, coralDark);
      // Mossy colonial stone accents & leaning coastal coconut palms
      b.box(-1.2, 4.01, 1.28, 0.85, 0.16, 0.36, 0x4d7c0f);
      b.box(1.5, 4.01, -1.28, 0.9, 0.16, 0.36, 0x4d7c0f);
      for (const [px, pz] of [[-3.9, 2.9], [3.9, -2.8], [-3.7, -3.0], [4.0, 2.7]]) {
        b.box(px, 1.85, pz, 0.3, 3.1, 0.3, 0x78350f);
        b.box(px, 4.85, pz, 1.7, 0.45, 1.7, 0x22c55e);
      }
      return true;
    }

    case 'gu16mountlamlam': {
      // Deep sapphire Cetti Bay coast in front-left corner
      b.box(-2.4, 0, 2.4, 5.6, 0.38, 4.2, 0x0369a1);
      b.box(-2.2, 0.38, 2.2, 5.0, 0.12, 3.6, 0x38bdf8, { opacity: 0.72 });
      // Sweeping stepped volcanic savanna mountain ridge rising toward 406 m summit!
      b.box(0.5, 0, -0.4, 9.6, 0.95, 8.2, 0x3f6212);
      b.box(0.8, 0.95, -0.8, 7.6, 1.15, 6.4, 0x4d7c0f);
      b.box(1.0, 2.1, -1.0, 5.8, 1.25, 4.8, 0x65a30d);
      b.box(0.8, 3.35, -1.0, 4.1, 1.2, 3.4, 0x84cc16);
      b.box(0.5, 4.55, -0.9, 2.6, 0.95, 2.2, 0x65a30d);
      // Ochre red-clay Good Friday pilgrimage trail winding up the sword-grass ridge
      b.box(-1.6, 0.96, 1.4, 1.1, 0.16, 1.3, 0xb45309);
      b.box(-0.9, 2.11, 0.7, 0.95, 0.16, 1.2, 0xc2410c);
      b.box(-0.2, 3.36, 0.1, 0.85, 0.16, 1.0, 0xd97706);
      b.box(0.3, 4.56, -0.3, 0.75, 0.16, 0.85, 0xb45309);
      // Three iconic white pilgrimage timber crosses crowning Mount Lamlam's summit!
      // Tall central summit cross
      b.box(0.5, 5.5, -0.9, 0.24, 2.55, 0.24, 0xf8fafc);
      b.box(0.5, 7.25, -0.9, 1.35, 0.24, 0.24, 0xf8fafc);
      // Two flanking crosses on the breezy ridge
      b.box(-0.65, 5.2, -0.7, 0.18, 1.75, 0.18, 0xe2e8f0);
      b.box(-0.65, 6.4, -0.7, 0.9, 0.18, 0.18, 0xe2e8f0);
      b.box(1.65, 5.1, -1.1, 0.18, 1.75, 0.18, 0xe2e8f0);
      b.box(1.65, 6.3, -1.1, 0.9, 0.18, 0.18, 0xe2e8f0);
      // Tropical valley tree clusters nestled in the ravines
      for (const [tx, ty, tz] of [[-2.6, 0.95, -2.4], [3.6, 0.95, 2.1], [3.2, 2.1, -2.5]]) {
        b.box(tx, ty, tz, 1.4, 0.9, 1.4, 0x166534);
      }
      return true;
    }

    case 'gu16inarajanpools': {
      // Deep cobalt Pacific Ocean swells outside the basalt breakwater
      b.box(0, 0, 0, 10.6, 1.0, 9.0, 0x0369a1);
      // White foaming ocean breakers crashing against the outer basalt rim
      b.box(2.5, 1.0, 3.55, 5.2, 0.2, 0.85, 0xf8fafc, { opacity: 0.88 });
      b.box(4.45, 1.0, 0.8, 0.9, 0.2, 4.6, 0xf8fafc, { opacity: 0.85 });
      // Calm glowing aquamarine natural saltwater pool inside the rock enclosure!
      b.box(-0.5, 0.78, 0.2, 6.2, 0.44, 5.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.42 });
      b.box(-0.5, 1.22, 0.2, 5.8, 0.12, 4.8, 0x67e8f9, { opacity: 0.8 });
      // Curved dark volcanic basalt natural sea-wall boulders enclosing the pools
      const basaltDark = 0x292524;
      const basaltMid = 0x44403c;
      const basaltLight = 0x57534e;
      b.box(2.9, 0.95, 0.4, 1.55, 1.55, 5.6, basaltDark);
      b.box(2.65, 2.05, -0.4, 1.15, 0.78, 3.2, basaltMid);
      b.box(0.5, 0.95, 2.95, 5.4, 1.3, 1.4, basaltDark);
      b.box(-1.6, 0.95, 2.75, 2.2, 1.0, 1.25, basaltLight);
      b.box(2.75, 0.95, -2.55, 2.4, 1.4, 1.45, basaltMid);
      // Sandy Inarajan village shoreline & lush coastal hillside along back-left
      b.box(-3.7, 0.95, -1.6, 3.2, 0.85, 5.6, 0xfde68a);
      b.box(-1.2, 0.95, -3.5, 6.8, 1.15, 2.1, 0x15803d);
      // Classic concrete-and-timber diving platform tower overlooking the deep pool!
      b.box(-2.4, 1.75, -0.8, 1.45, 2.35, 1.45, 0xcbd5e1);
      b.box(-2.0, 4.1, -0.8, 2.35, 0.28, 1.55, 0xf1f5f9);
      b.box(-1.25, 4.38, -0.8, 1.3, 0.14, 0.55, 0xb45309); // Wooden diving board
      b.box(-3.05, 1.75, -0.8, 0.25, 2.35, 0.7, 0x64748b); // Access ladder
      // Shady red-roofed beachside picnic gazebo & coconut palms
      b.box(-0.6, 2.1, -3.4, 2.1, 1.45, 1.8, 0xf8fafc);
      b.box(-0.6, 3.55, -3.4, 2.5, 0.48, 2.2, 0xdc2626);
      b.box(-0.6, 4.03, -3.4, 1.4, 0.38, 1.2, 0xb91c1c);
      for (const [px, pz] of [[-4.3, -3.3], [-4.4, 0.8], [1.4, -3.5]]) {
        b.box(px, 1.8, pz, 0.28, 2.8, 0.28, 0x78350f);
        b.box(px, 4.5, pz, 1.55, 0.42, 1.55, 0x22c55e);
      }
      return true;
    }

    case 'gu16merizotower': {
      // Coastal Merizo lawn & edge of turquoise Cocos Lagoon
      b.box(0, 0, 3.2, 10.2, 0.92, 2.6, 0x0284c7);
      b.box(0, 0.92, 3.1, 9.8, 0.12, 2.1, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 0, -0.6, 10.2, 1.25, 6.4, 0x15803d);
      b.box(0, 1.25, -0.4, 5.2, 0.34, 5.0, 0xe2e8f0);
      // Low Spanish-Chamorro coral-limestone courtyard wall framing the campanile
      b.box(-3.6, 1.25, 1.75, 2.6, 0.72, 0.36, 0xe7e5e4);
      b.box(3.6, 1.25, 1.75, 2.6, 0.72, 0.36, 0xe7e5e4);
      const coralWhite = 0xf8fafc;
      const trim = 0xd6d3d1;
      const roofRed = 0xb91c1c;
      const roofBright = 0xdc2626;
      // Heavy battered coral-masonry Kampanåyu tower base (1914)
      b.box(0, 1.59, -0.4, 3.3, 1.55, 3.3, coralWhite);
      b.box(0, 3.14, -0.4, 3.55, 0.24, 3.55, trim);
      // Dark arched wooden tower entrance door
      b.box(0, 1.59, 1.28, 0.98, 1.35, 0.16, 0x7c2d12);
      // Tapered mid masonry shaft
      b.box(0, 3.38, -0.4, 2.7, 2.1, 2.7, coralWhite);
      b.box(0, 5.48, -0.4, 3.0, 0.24, 3.0, trim);
      // Open four-corner arched upper belfry with glowing hanging bronze village bell!
      for (const [cx, cz] of [[-1.08, -1.08], [1.08, -1.08], [-1.08, 1.08], [1.08, 1.08]]) {
        b.box(cx, 5.72, -0.4 + cz, 0.54, 1.85, 0.54, coralWhite);
      }
      b.box(0, 6.22, -0.4, 0.78, 0.88, 0.78, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.45 });
      b.box(0, 7.1, -0.4, 0.26, 0.45, 0.26, 0x78350f);
      // Cornice & steep stepped terracotta-red pyramidal cap + iron cross finial
      b.box(0, 7.57, -0.4, 3.15, 0.28, 3.15, trim);
      b.box(0, 7.85, -0.4, 2.75, 0.5, 2.75, roofRed);
      b.box(0, 8.35, -0.4, 1.95, 0.5, 1.95, roofBright);
      b.box(0, 8.85, -0.4, 1.1, 0.5, 1.1, roofRed);
      b.box(0, 9.35, -0.4, 0.16, 0.95, 0.16, 0x334155);
      b.box(0, 9.88, -0.4, 0.62, 0.14, 0.14, 0x334155);
      // Flowering crimson hibiscus garden bushes & Merizo coastal palms
      for (const [hx, hz] of [[-2.7, 1.1], [2.7, 1.1], [-2.8, -2.0], [2.8, -2.0]]) {
        b.box(hx, 1.25, hz, 1.08, 0.76, 1.08, 0x16a34a);
        b.box(hx, 2.01, hz, 0.44, 0.3, 0.44, 0xe11d48, { emissive: 0xbe123c, emissiveIntensity: 0.35 });
      }
      for (const px of [-4.0, 4.0]) {
        b.box(px, 1.25, -1.6, 0.3, 3.2, 0.3, 0x78350f);
        b.box(px, 4.35, -1.6, 1.8, 0.48, 1.8, 0x22c55e);
      }
      return true;
    }

    case 'gu16cocosisland': {
      // Vast barrier-reef Pacific ocean & brilliant luminous turquoise Cocos Lagoon!
      b.box(0, 0, 0, 11.0, 1.05, 9.4, 0x0369a1);
      b.box(0, 1.05, 0, 9.8, 0.24, 8.2, 0x06b6d4, { opacity: 0.84 });
      b.box(0, 1.25, 0.2, 8.4, 0.14, 6.4, 0x67e8f9, { opacity: 0.78 });
      // White foaming barrier-reef surf line along outer southern rim
      b.box(0, 1.28, -3.9, 9.4, 0.16, 0.58, 0xf8fafc, { opacity: 0.85 });
      // Slender curved white coral-sand cay & sweeping western sandspit
      b.box(0.7, 1.15, -0.3, 5.9, 0.65, 2.9, 0xfef3c7);
      b.box(-2.8, 1.15, 0.5, 2.9, 0.42, 1.45, 0xfef9c3); // Powdery sandspit tail
      b.box(-4.1, 1.15, 1.15, 1.5, 0.3, 0.82, 0xffffff);
      // Lush emerald ironwood & coconut palm sanctuary ridge
      b.box(0.8, 1.8, -0.4, 4.7, 0.52, 2.0, 0x15803d);
      for (const [px, pz, h] of [[-0.9, -0.4, 2.5], [0.3, -0.7, 2.9], [1.5, -0.2, 2.6], [2.7, -0.5, 2.4]]) {
        b.box(px, 2.3, pz, 0.28, h, 0.28, 0x78350f);
        b.box(px, 2.2 + h, pz, 1.75, 0.52, 1.75, 0x22c55e);
        b.box(px, 2.7 + h, pz, 1.0, 0.35, 1.0, 0x16a34a);
      }
      // Shady island cabana & wooden lagoon boat pier projecting into calm turquoise water
      b.box(1.9, 2.3, 0.35, 1.35, 0.95, 1.1, 0xf8fafc);
      b.box(1.9, 3.25, 0.35, 1.65, 0.36, 1.35, 0xb45309);
      b.box(1.1, 1.45, 2.0, 0.95, 0.26, 2.8, 0x92400e);
      for (const pz of [1.4, 2.3, 3.2]) {
        b.box(0.7, 1.05, pz, 0.18, 0.48, 0.18, 0x573b26);
        b.box(1.5, 1.05, pz, 0.18, 0.48, 0.18, 0x573b26);
      }
      b.box(2.55, 1.35, 2.5, 1.35, 0.32, 0.62, 0xf8fafc);
      b.box(2.55, 1.67, 2.5, 0.58, 0.26, 0.44, 0x0284c7);
      // Bright coral reef patches glowing beneath translucent lagoon water
      b.box(-2.4, 1.18, -1.9, 1.4, 0.26, 1.1, 0xf472b6);
      b.box(-0.6, 1.18, 2.4, 1.2, 0.26, 1.0, 0xf59e0b);
      return true;
    }

    // ==========================================
    // 🇲🇵 NORTHERN MARIANA ISLANDS (+8)
    // ==========================================
    case 'mp16forbiddenisland': {
      // Electric-blue Pacific Ocean & shallow turquoise sanctuary reef flat
      b.box(0, 0, 0, 10.8, 0.36, 9.2, 0x0369a1);
      b.box(-0.6, 0.36, 0.4, 7.6, 0.14, 6.2, 0x06b6d4, { opacity: 0.78 });
      // White foaming surf rings around the limestone islet
      b.box(2.2, 0.44, 0, 5.4, 0.12, 5.6, 0xf8fafc, { opacity: 0.75 });
      const karstDark = 0x57534e;
      const karstMid = 0x78716c;
      const karstLight = 0xa8a29e;
      // Kagman coastal shore bluff on far left
      b.box(-4.2, 0.36, -0.8, 2.2, 2.6, 5.4, karstDark);
      b.box(-4.2, 2.96, -0.8, 2.0, 0.55, 4.8, 0x15803d);
      // Wave-washed tidal coral reef causeway linking shore to Forbidden Island
      b.box(-1.7, 0.36, -0.3, 3.0, 0.42, 2.1, karstLight);
      // Glowing aquamarine tidal snorkeling grotto pool carved into the reef causeway!
      b.box(-1.6, 0.65, 0.75, 1.7, 0.28, 1.35, 0x22d3ee, { emissive: 0x0891b2, emissiveIntensity: 0.7 });
      // Dramatic steep-walled coral-limestone fortress of Forbidden Island on right!
      b.box(2.1, 0.36, -0.2, 4.4, 1.75, 4.4, karstDark);
      b.box(2.1, 2.11, -0.2, 4.9, 1.55, 4.8, karstMid); // Wave-undercut overhang!
      b.box(2.1, 3.66, -0.2, 4.2, 1.15, 4.1, karstLight);
      // Lush emerald coastal jungle carpeting Forbidden Island's fortress crown
      b.box(2.1, 4.81, -0.2, 4.0, 0.58, 3.9, 0x15803d);
      b.box(1.5, 5.39, -0.8, 2.2, 1.15, 2.0, 0x16a34a);
      b.box(2.8, 5.39, 0.6, 1.9, 0.95, 1.8, 0x22c55e);
      b.box(2.1, 6.2, -0.3, 1.4, 0.75, 1.4, 0x166534);
      return true;
    }

    case 'mp16suicidecliff': {
      // Emerald Marpi coastal plateau & turquoise northern Philippine Sea far below on right
      b.box(2.4, 0, 0, 5.6, 0.34, 9.0, 0x0284c7);
      b.box(2.6, 0.34, 0, 5.0, 0.12, 8.4, 0x38bdf8, { opacity: 0.74 });
      b.box(0.5, 0.34, 0, 2.4, 0.48, 8.6, 0x15803d);
      // Monumental sheer 250 m white coral-limestone escarpment of Laderan Banadero!
      const cliffWhite = 0xe7e5e4;
      const cliffMid = 0xd6d3d1;
      const cliffDark = 0xa8a29e;
      b.box(-2.4, 0, 0, 5.2, 4.8, 8.2, cliffDark);
      b.box(-2.5, 0.5, 0.2, 4.8, 4.4, 7.2, cliffMid);
      b.box(-0.15, 0.6, 0, 0.9, 4.5, 7.6, cliffWhite); // Crisp sheer white rock face
      // Lush green upper plateau & paved stone Peace Overlook viewing terrace
      b.box(-2.5, 4.8, 0, 5.0, 0.45, 7.8, 0x15803d);
      b.box(-1.6, 5.25, 0.4, 3.2, 0.28, 4.4, 0xe2e8f0);
      // Low white cliff-edge safety parapet facing the sweeping Marpi vista
      b.box(-0.08, 5.53, 0.4, 0.26, 0.55, 4.4, 0xf8fafc);
      // Tall snow-white Peace Memorial Obelisk & commemorative altar on the summit rim
      b.box(-2.1, 5.53, 0.4, 1.65, 0.55, 1.65, 0xcbd5e1);
      b.box(-2.1, 6.08, 0.4, 0.95, 2.65, 0.95, 0xf8fafc);
      b.box(-2.1, 8.73, 0.4, 0.55, 0.65, 0.55, 0xffffff);
      b.box(-2.1, 6.8, 0.9, 0.42, 0.95, 0.1, 0x334155);
      // Vibrant blooming red Saipan flame trees (atbot) beside the cliffside peace park!
      for (const [fx, fz] of [[-3.3, -2.2], [-3.1, 2.8]]) {
        b.box(fx, 5.25, fz, 0.32, 1.65, 0.32, 0x78350f);
        b.box(fx, 6.75, fz, 1.9, 0.72, 1.9, 0x16a34a);
        b.box(fx, 7.35, fz, 1.5, 0.48, 1.5, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.3 });
      }
      return true;
    }

    case 'mp16americanmemorial': {
      // Micro Beach turquoise Garapan Lagoon & sandy beach in front
      b.box(0, 0, 3.1, 10.6, 1.25, 2.8, 0x0284c7);
      b.box(0, 1.25, 3.0, 10.2, 0.14, 2.2, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 0, 1.35, 10.6, 1.35, 1.3, 0xfef3c7);
      // Manicured emerald waterfront park lawn & paved plaza
      b.box(0, 0, -1.5, 10.6, 1.55, 5.0, 0x15803d);
      b.box(0, 1.55, -1.1, 7.2, 0.36, 4.1, 0xe2e8f0);
      // Semicircular polished black granite Court of Honor walls
      b.box(0, 1.91, -2.55, 4.9, 1.5, 0.45, 0x1e293b);
      b.box(-2.65, 1.91, -1.65, 0.45, 1.5, 2.15, 0x1e293b);
      b.box(2.65, 1.91, -1.65, 0.45, 1.5, 2.15, 0x1e293b);
      b.box(0, 3.41, -2.55, 5.1, 0.22, 0.5, 0xf8fafc);
      // Graceful tall open-column white 26-bell Carillon Bell Tower centerpiece!
      b.box(0, 1.91, -0.7, 2.3, 0.65, 2.3, 0xcbd5e1);
      for (const [cx, cz] of [[-0.68, -0.68], [0.68, -0.68], [-0.68, 0.68], [0.68, 0.68]]) {
        b.box(cx, 2.56, -0.7 + cz, 0.38, 6.2, 0.38, 0xf8fafc);
      }
      // Horizontal architectural ring bands & glowing golden carillon bells inside
      b.box(0, 4.6, -0.7, 1.9, 0.28, 1.9, 0xe2e8f0);
      b.box(0, 6.7, -0.7, 1.9, 0.28, 1.9, 0xe2e8f0);
      b.box(0, 8.76, -0.7, 2.1, 0.36, 2.1, 0xf8fafc);
      b.box(0, 9.12, -0.7, 1.4, 0.6, 1.4, 0xcbd5e1);
      b.box(0, 7.2, -0.7, 0.8, 1.25, 0.8, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      b.box(0, 5.1, -0.7, 0.7, 1.0, 0.7, 0xf59e0b, { emissive: 0xb45309, emissiveIntensity: 0.45 });
      // White coastal museum pavilion & waterfront coconut palms + flame trees
      b.box(-4.0, 1.55, -2.3, 2.15, 1.45, 2.0, 0xf8fafc);
      b.box(-4.0, 3.0, -2.3, 2.45, 0.38, 2.3, 0x2563eb);
      b.box(4.0, 1.55, -2.3, 1.9, 1.35, 1.9, 0xf8fafc);
      b.box(4.0, 2.9, -2.3, 2.2, 0.36, 2.2, 0x0284c7);
      for (const [px, pz] of [[-4.2, 0.2], [4.2, 0.2]]) {
        b.box(px, 1.55, pz, 0.28, 2.9, 0.28, 0x78350f);
        b.box(px, 4.4, pz, 1.75, 0.48, 1.75, 0x22c55e);
      }
      b.box(4.2, 4.85, 0.2, 1.25, 0.38, 1.25, 0xef4444);
      return true;
    }

    case 'mp16lastcommandpost': {
      // Lush Marpi memorial garden lawn & stone approach path
      b.box(0, 0, 1.2, 10.4, 0.42, 6.6, 0x15803d);
      b.box(0, 0.42, 2.3, 2.6, 0.14, 3.4, 0xd6d3d1);
      // Towering sheer jungle-capped Marpi coral-limestone cliff backdrop!
      const cliffDark = 0x78716c;
      const cliffLight = 0xd6d3d1;
      b.box(0, 0.42, -2.6, 10.2, 5.4, 3.2, cliffDark);
      b.box(-3.6, 0.42, -1.2, 2.8, 4.9, 2.4, cliffLight);
      b.box(3.6, 0.42, -1.2, 2.8, 4.9, 2.4, cliffLight);
      b.box(0, 4.2, -1.1, 5.2, 1.6, 2.2, cliffLight);
      // Dense emerald tropical foliage cascading over the sheer cliff crown
      b.box(0, 5.82, -2.3, 10.0, 0.65, 3.4, 0x15803d);
      b.box(-2.8, 6.47, -2.2, 3.2, 1.1, 2.4, 0x16a34a);
      b.box(2.4, 6.47, -2.0, 3.0, 1.0, 2.2, 0x22c55e);
      // Reinforced two-story dark-concrete Last Command Post bunker embedded inside the cave!
      const concrete = 0x64748b;
      const concreteDark = 0x475569;
      b.box(0, 0.42, -0.5, 4.6, 3.4, 1.6, concrete);
      b.box(0, 3.82, -0.45, 4.9, 0.36, 1.8, concreteDark);
      // Horizontal dark observation slits & recessed doorway
      b.box(0, 2.55, 0.32, 3.3, 0.48, 0.18, 0x0f172a);
      b.box(-1.2, 1.35, 0.32, 1.15, 0.42, 0.18, 0x0f172a);
      b.box(1.1, 0.42, 0.32, 1.0, 1.55, 0.18, 0x1e293b);
      // Weathered olive-drab historic coastal artillery piece on concrete pad in garden
      b.box(-2.4, 0.42, 2.2, 1.9, 0.24, 1.9, 0x94a3b8);
      b.box(-2.4, 0.66, 2.2, 0.95, 0.85, 0.95, 0x4d7c0f);
      b.box(-2.4, 1.18, 3.1, 0.28, 0.28, 1.75, 0x365314);
      // Blooming crimson hibiscus shrubs & stone peace marker on right lawn
      b.box(2.5, 0.42, 2.1, 0.85, 1.65, 0.42, 0xf1f5f9);
      for (const [hx, hz] of [[-4.1, 2.6], [3.9, 2.6], [3.8, 0.8]]) {
        b.box(hx, 0.42, hz, 1.0, 0.72, 1.0, 0x16a34a);
        b.box(hx, 1.14, hz, 0.42, 0.28, 0.42, 0xe11d48);
      }
      return true;
    }

    case 'mp16tinianblowhole': {
      // Surging deep cobalt Pacific Ocean swells along northern Tinian coast
      b.box(0, 0, 0, 10.8, 0.42, 9.2, 0x0369a1);
      b.box(0, 0.42, 2.6, 10.2, 0.16, 3.4, 0x38bdf8, { opacity: 0.76 });
      b.box(0, 0.54, 1.25, 8.2, 0.18, 0.85, 0xf8fafc, { opacity: 0.86 });
      // Jagged weathered raised coral-limestone razor-karst sea bench
      const karstDark = 0x57534e;
      const karstMid = 0x78716c;
      const karstLight = 0xa8a29e;
      b.box(0, 0.36, -1.3, 9.6, 1.35, 5.6, karstDark);
      b.box(-2.8, 1.71, -2.4, 3.6, 0.95, 3.0, karstMid);
      b.box(3.1, 1.71, -2.2, 3.2, 1.1, 3.2, karstMid);
      b.box(0, 1.71, -3.3, 4.4, 1.35, 1.8, karstLight);
      // Sparkling aquamarine tide pools carved into the coastal bench
      b.box(-2.5, 1.65, 0.2, 2.1, 0.22, 1.4, 0x22d3ee, { emissive: 0x0891b2, emissiveIntensity: 0.45 });
      b.box(2.6, 1.65, 0.1, 1.9, 0.22, 1.5, 0x06b6d4, { emissive: 0x0284c7, emissiveIntensity: 0.4 });
      // Dark rocky blowhole crater vent rim
      b.box(0, 1.71, -0.5, 1.75, 0.38, 1.75, 0x292524);
      // Monumental multi-tiered erupting 15 m frothy white-and-cyan ocean geyser plume!
      b.box(0, 2.05, -0.5, 0.85, 1.9, 0.85, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(0, 3.95, -0.5, 1.35, 1.8, 1.35, 0xf8fafc, { opacity: 0.92 });
      b.box(0, 5.75, -0.5, 2.1, 1.45, 2.1, 0xffffff, { opacity: 0.88 });
      b.box(0, 7.2, -0.5, 2.75, 0.95, 2.75, 0xe0f2fe, { opacity: 0.72 });
      // Drifting spray clouds & subtle rainbow mist voxels
      b.box(-1.55, 6.2, -0.2, 0.75, 0.65, 0.75, 0xffffff, { opacity: 0.68 });
      b.box(1.55, 6.4, -0.7, 0.75, 0.65, 0.75, 0xffffff, { opacity: 0.68 });
      b.box(1.15, 5.1, 0.45, 0.45, 0.45, 0.22, 0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 0.6 });
      b.box(1.45, 5.5, 0.45, 0.45, 0.45, 0.22, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.6 });
      // Wind-swept coastal green scrub atop rear karst ridge
      b.box(-3.2, 2.66, -3.1, 2.4, 0.65, 1.5, 0x15803d);
      b.box(3.3, 2.81, -2.9, 2.2, 0.72, 1.6, 0x16a34a);
      return true;
    }

    case 'mp16northfield': {
      // Northern Tinian uplifted coral-limestone plateau & tangantangan bush
      b.box(0, 0, 0, 10.8, 1.25, 9.2, 0x3f6212);
      // Vast historic 1945 crushed-coral limestone B-29 runway slicing across the right side!
      b.box(2.3, 1.25, 0, 4.4, 0.32, 8.8, 0xd6d3d1);
      // Crisp white runway centerlines & threshold bars
      for (const rz of [-3.2, -1.6, 0, 1.6, 3.2]) {
        b.box(2.3, 1.57, rz, 0.28, 0.08, 0.95, 0xf8fafc);
      }
      b.box(1.1, 1.57, 3.7, 0.32, 0.08, 0.9, 0xf8fafc);
      b.box(3.5, 1.57, 3.7, 0.32, 0.08, 0.9, 0xf8fafc);
      // Apron & historic sunken concrete loading pit on left!
      b.box(-2.2, 1.25, 0.2, 4.4, 0.3, 5.4, 0x94a3b8);
      b.box(-2.2, 1.05, 0.2, 2.2, 0.52, 3.1, 0x1e293b); // Recessed dark pit interior
      // Modern steel-and-translucent-glass protective memorial canopy over the loading pit!
      const steel = 0x334155;
      for (const [cx, cz] of [[-3.5, -1.6], [-0.9, -1.6], [-3.5, 2.0], [-0.9, 2.0]]) {
        b.box(cx, 1.55, cz, 0.26, 2.45, 0.26, steel);
      }
      // Pitched translucent blue-tinted glass pavilion roof
      b.box(-2.2, 4.0, 0.2, 3.3, 0.26, 4.2, 0xbae6fd, { opacity: 0.72 });
      b.box(-2.2, 4.26, 0.2, 2.2, 0.26, 4.1, 0x7dd3fc, { opacity: 0.74 });
      b.box(-2.2, 4.52, 0.2, 1.05, 0.24, 4.0, 0x38bdf8, { opacity: 0.78 });
      b.box(-2.2, 4.76, 0.2, 0.22, 0.16, 4.1, steel);
      // Historic weathered concrete airfield control-building ruin & interpretive plaque
      b.box(-3.6, 1.25, -3.4, 2.2, 2.1, 1.7, 0x78716c);
      b.box(-3.6, 3.35, -3.4, 2.4, 0.28, 1.9, 0x57534e);
      b.box(-2.2, 1.55, 3.45, 1.45, 1.15, 0.32, 0xe2e8f0);
      b.box(-2.2, 1.86, 3.63, 1.1, 0.55, 0.1, 0x1e293b);
      for (const [tx, tz] of [[-1.6, -3.6], [-4.4, 3.4], [4.6, -3.2], [4.6, 2.9]]) {
        b.box(tx, 1.25, tz, 1.55, 1.35, 1.55, 0x166534);
        b.box(tx, 2.55, tz, 1.05, 0.65, 1.05, 0x22c55e);
      }
      return true;
    }

    case 'mp16weddingcake': {
      // Twin dazzling sapphire harbors of Rota (East Harbor & West Harbor)
      b.box(0, 0, 0, 11.0, 0.96, 9.2, 0x0369a1);
      b.box(0, 0.96, 0, 10.4, 0.14, 8.6, 0x06b6d4, { opacity: 0.72 });
      // Narrow curved white-sand Songsong Village isthmus connecting from front-left!
      b.box(-3.1, 0.96, 2.3, 4.2, 0.44, 2.2, 0xfef3c7);
      b.box(-3.0, 1.4, 2.3, 3.6, 0.22, 1.5, 0x16a34a);
      // Tiny colorful Songsong coastal village cottages along the slender spit
      for (const [vx, vz, rc] of [[-4.2, 2.2, 0xdc2626], [-3.2, 2.5, 0x2563eb], [-2.2, 2.1, 0xea580c]]) {
        b.box(vx, 1.62, vz, 0.62, 0.45, 0.55, 0xf8fafc);
        b.box(vx, 2.07, vz, 0.7, 0.22, 0.64, rc);
      }
      // Iconic THREE-TIERED flat-topped uplifted limestone Mount Taipingot ("Wedding Cake Mountain")!
      const cliffStone = 0xd6d3d1;
      const jungleDark = 0x15803d;
      const jungleMid = 0x16a34a;
      const jungleBright = 0x22c55e;
      // Tier 1 (Broad coastal peninsula base)
      b.box(1.4, 0.96, -0.4, 6.2, 1.65, 5.4, cliffStone);
      b.box(1.4, 2.61, -0.4, 6.0, 0.45, 5.2, jungleDark);
      // Tier 2 (Middle flat marine-reef terrace step)
      b.box(1.6, 3.06, -0.5, 4.5, 1.55, 3.9, cliffStone);
      b.box(1.6, 4.61, -0.5, 4.3, 0.45, 3.7, jungleMid);
      // Tier 3 (Iconic flat-topped summit cake crown!)
      b.box(1.75, 5.06, -0.6, 2.9, 1.45, 2.6, 0xe7e5e4);
      b.box(1.75, 6.51, -0.6, 2.75, 0.48, 2.45, jungleBright);
      // Green forested cliffs draping the corners of the terraces
      b.box(-0.9, 1.7, -1.6, 1.15, 1.2, 1.45, jungleDark);
      b.box(3.8, 1.7, 1.4, 1.25, 1.2, 1.45, jungleDark);
      b.box(0.1, 3.6, 0.8, 0.95, 1.05, 1.05, jungleMid);
      return true;
    }

    case 'mp16paganvolcano': {
      // Deep cobalt Northern Mariana Ocean & black-sand volcanic shore
      b.box(0, 0, 0, 10.8, 0.96, 9.2, 0x0369a1);
      b.box(0, 0.96, 0, 9.2, 0.62, 7.6, 0x1c1917); // Black-sand volcanic island base
      // Glowing emerald-teal brackish caldera lake (Laguna Sanhalom) on right!
      b.box(2.35, 1.28, 0.7, 3.3, 0.36, 3.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.45 });
      b.box(2.35, 1.64, 0.7, 2.9, 0.12, 3.2, 0x34d399, { opacity: 0.78 });
      // Volcanic outer caldera rim behind Laguna Sanhalom
      b.box(2.6, 1.58, -2.5, 3.6, 1.4, 1.6, 0x292524);
      // Dramatic stepped black-basalt stratovolcano cone of Mount Pagan on left!
      const lavaDark = 0x292524;
      const lavaMid = 0x44403c;
      const lavaAsh = 0x57534e;
      b.box(-1.5, 1.58, -0.5, 5.8, 1.25, 5.8, lavaDark);
      b.box(-1.5, 2.83, -0.5, 4.6, 1.25, 4.6, lavaMid);
      b.box(-1.5, 4.08, -0.5, 3.4, 1.25, 3.4, lavaDark);
      b.box(-1.5, 5.33, -0.5, 2.2, 1.15, 2.2, lavaAsh);
      // Glowing molten volcanic crater core at summit!
      b.box(-1.5, 6.32, -0.5, 1.15, 0.36, 1.15, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.05 });
      b.box(-1.5, 6.52, -0.5, 0.65, 0.24, 0.65, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.2 });
      // Billowing geothermal steam plume drifting from the active summit vent
      b.box(-1.4, 6.95, -0.5, 1.05, 0.85, 1.05, 0xe2e8f0, { opacity: 0.82 });
      b.box(-0.9, 7.8, -0.7, 1.65, 0.85, 1.45, 0xf8fafc, { opacity: 0.72 });
      b.box(-0.2, 8.55, -0.9, 2.1, 0.72, 1.65, 0xffffff, { opacity: 0.58 });
      // Dark 1981 basalt lava flow ribbon & resilient emerald island palms around lake
      b.box(-1.5, 1.6, 2.7, 1.2, 0.4, 1.75, 0x0f172a);
      for (const [px, pz] of [[3.9, -1.6], [3.8, 2.8], [0.8, 2.9]]) {
        b.box(px, 1.58, pz, 0.26, 2.1, 0.26, 0x78350f);
        b.box(px, 3.58, pz, 1.4, 0.4, 1.4, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇦🇸 AMERICAN SAMOA (+8)
    // ==========================================
    case 'as16flowerpotrock': {
      // Swirling cobalt Pago Pago entrance surf & foaming white splash rings
      b.box(0, 0, 0, 10.6, 1.05, 9.0, 0x0369a1);
      b.box(0, 1.05, 0, 9.8, 0.16, 8.2, 0x0ea5e9, { opacity: 0.72 });
      b.box(-1.3, 1.15, 0.2, 3.8, 0.16, 3.8, 0xf8fafc, { opacity: 0.86 });
      b.box(2.5, 1.15, 1.1, 2.8, 0.16, 2.8, 0xf8fafc, { opacity: 0.84 });
      const basaltDark = 0x292524;
      const basaltMid = 0x44403c;
      const basaltWarm = 0x57534e;
      // Lush Tutuila coastal headland shoulder framing the bay behind the sea stacks
      b.box(-3.6, 1.05, -3.1, 3.4, 2.6, 2.6, basaltDark);
      b.box(-3.6, 3.65, -3.1, 3.2, 0.75, 2.4, 0x15803d);
      // Hero mushroom-shaped "Flowerpot Rock" (Fatu) — narrow wave-carved basalt stem flaring into wide rim!
      b.box(-1.3, 1.05, 0.2, 2.25, 1.0, 2.25, basaltDark);
      b.box(-1.3, 2.05, 0.2, 1.48, 1.9, 1.48, basaltMid); // Iconic pinched hourglass stem
      b.box(-1.3, 3.95, 0.2, 2.75, 1.2, 2.75, basaltDark); // Flared flowerpot rim!
      b.box(-1.3, 5.15, 0.2, 3.25, 0.75, 3.25, basaltWarm);
      // Overflowing miniature tropical rainforest & pandanus crown atop Fatu!
      b.box(-1.3, 5.9, 0.2, 3.4, 0.7, 3.4, 0x15803d);
      b.box(-1.7, 6.6, -0.1, 2.05, 1.4, 2.05, 0x16a34a);
      b.box(-0.7, 6.6, 0.8, 1.75, 1.15, 1.75, 0x22c55e);
      b.box(-1.3, 7.95, 0.1, 1.35, 0.8, 1.35, 0x166534);
      // Leaning coastal palm sprouting dramatically from the flowerpot rim
      b.box(-0.1, 6.0, -0.5, 0.24, 1.9, 0.24, 0x78350f);
      b.box(0.2, 7.85, -0.7, 1.45, 0.38, 1.45, 0x4ade80);
      // Companion legendary sea stack "Futi" standing beside Fatu
      b.box(2.5, 1.05, 1.1, 2.1, 1.35, 2.1, basaltDark);
      b.box(2.5, 2.4, 1.1, 1.6, 1.4, 1.6, basaltMid);
      b.box(2.5, 3.8, 1.1, 1.45, 0.6, 1.45, 0x16a34a);
      b.box(2.5, 4.4, 1.1, 0.95, 0.52, 0.95, 0x22c55e);
      return true;
    }

    case 'as16rainmaker': {
      // Deep sheltered cobalt waters of Pago Pago Harbor in front
      b.box(0, 0, 2.5, 10.8, 0.38, 4.0, 0x0c4a6e);
      b.box(0, 0.38, 2.4, 10.2, 0.14, 3.4, 0x0284c7, { opacity: 0.76 });
      // Tiny Aua village shoreline & wooden harbor pier with Samoan boat
      b.box(0, 0.38, 0.35, 10.2, 0.46, 1.2, 0x15803d);
      b.box(-2.4, 0.54, 1.8, 0.75, 0.22, 1.9, 0x92400e);
      b.box(2.2, 0.52, 2.6, 1.35, 0.3, 0.55, 0xf8fafc);
      // Towering sheer flat-shouldered 523 m trachyte volcanic plug of Rainmaker Mountain (Pioa)!
      const cliffRock = 0x44403c;
      const lushDark = 0x14532d;
      const lushMid = 0x15803d;
      const lushBright = 0x16a34a;
      b.box(0, 0.38, -2.1, 9.2, 1.5, 4.2, lushDark);
      b.box(-0.3, 1.88, -2.2, 6.8, 1.85, 3.4, cliffRock);
      b.box(-0.3, 2.2, -1.9, 6.4, 1.6, 2.8, lushMid);
      // Iconic sheer vertical flat-topped monolith pinnacle of Mount Pioa
      b.box(-0.4, 3.73, -2.2, 4.6, 2.45, 2.7, cliffRock);
      b.box(-0.4, 3.9, -2.0, 4.2, 2.15, 2.4, lushBright);
      b.box(-0.4, 6.18, -2.2, 3.8, 0.65, 2.3, 0x22c55e);
      // Signature billowing snow-white trade-wind rain clouds hugging the summit!
      b.box(-1.5, 6.9, -1.8, 2.4, 0.95, 2.1, 0xf8fafc, { opacity: 0.88 });
      b.box(0.7, 7.2, -2.0, 2.8, 1.05, 2.2, 0xffffff, { opacity: 0.9 });
      b.box(2.3, 6.6, -1.6, 1.8, 0.75, 1.7, 0xe0f2fe, { opacity: 0.8 });
      // Subtle translucent tropical shower streaks & sunlit rainbow glint
      for (const rx of [-1.2, 0.2, 1.4]) {
        b.box(rx, 4.8, -0.45, 0.12, 1.9, 0.12, 0xbae6fd, { opacity: 0.55 });
      }
      b.box(2.9, 5.2, -0.7, 0.22, 0.95, 0.22, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.55 });
      return true;
    }

    case 'as16fagatelebay': {
      // Crystal-clear submerged volcanic crater sanctuary waters
      b.box(0, 0, 0.6, 10.6, 0.36, 8.0, 0x0284c7);
      b.box(0, 0.36, 0.8, 7.6, 0.16, 6.2, 0x06b6d4, { opacity: 0.8 });
      b.box(0, 0.48, 0.6, 5.8, 0.12, 4.8, 0x67e8f9, { opacity: 0.74 });
      // Secluded golden-white crescent sanctuary beach tucked inside the crater cove
      b.box(0, 0.36, -1.6, 4.8, 0.42, 1.45, 0xfef3c7);
      // Horseshoe amphitheater volcanic crater cliffs cradling Fagatele Bay on left, back & right!
      const darkRock = 0x44403c;
      const jung1 = 0x15803d;
      const jung2 = 0x16a34a;
      const jung3 = 0x22c55e;
      // Back amphitheater wall
      b.box(0, 0.36, -3.4, 10.4, 3.6, 2.2, darkRock);
      b.box(0, 3.96, -3.4, 10.0, 0.65, 2.0, jung1);
      // Left curving crater cliff arm
      b.box(-4.2, 0.36, -0.6, 2.2, 3.1, 5.6, darkRock);
      b.box(-4.2, 3.46, -0.6, 2.0, 0.6, 5.2, jung2);
      // Right curving crater cliff arm
      b.box(4.2, 0.36, -0.6, 2.2, 3.1, 5.6, darkRock);
      b.box(4.2, 3.46, -0.6, 2.0, 0.6, 5.2, jung2);
      // Lush rainforest canopy domes cascading along the crater rim
      for (const [cx, cz, ch] of [[-3.8, -3.2, 1.2], [-1.3, -3.5, 1.45], [1.4, -3.5, 1.35], [3.9, -3.2, 1.2], [-4.1, 1.2, 1.0], [4.1, 1.2, 1.0]]) {
        b.box(cx, 4.2, cz, 2.0, ch, 1.9, jung3);
      }
      // Vibrant underwater sanctuary coral heads & giant Porites boulders glowing in the clear bay!
      b.box(-1.5, 0.46, 0.9, 1.15, 0.32, 1.0, 0xf472b6);
      b.box(1.4, 0.46, 1.3, 1.25, 0.36, 1.1, 0xf59e0b);
      b.box(-0.2, 0.46, 2.4, 1.1, 0.3, 1.0, 0xa855f7);
      b.box(1.9, 0.46, -0.3, 0.95, 0.28, 0.95, 0x34d399);
      return true;
    }

    case 'as16leonechurch': {
      // Palm-fringed Leone Bay shoreline & crisp village church green
      b.box(0, 0, 3.3, 10.4, 0.95, 2.2, 0x0284c7);
      b.box(0, 0.95, 3.2, 10.0, 0.12, 1.8, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 0, -0.6, 10.4, 1.22, 6.2, 0x15803d);
      b.box(0, 1.22, -0.4, 6.4, 0.3, 5.6, 0xe2e8f0);
      const white = 0xf8fafc;
      const trim = 0xd6d3d1;
      const crimson = 0xb91c1c;
      const redBright = 0xdc2626;
      // Coral-lime mission sanctuary nave
      b.box(0, 1.52, -1.1, 4.7, 2.8, 4.4, white);
      // Bright crimson pitched gable roof
      b.box(0, 4.32, -1.1, 5.1, 0.4, 4.7, crimson);
      b.box(0, 4.72, -1.1, 3.8, 0.4, 4.5, redBright);
      b.box(0, 5.12, -1.1, 2.4, 0.36, 4.3, crimson);
      b.box(0, 5.48, -1.1, 1.0, 0.28, 4.2, redBright);
      // Warm arched Samoan sanctuary side windows
      for (const wz of [-2.3, -1.1, 0.1]) {
        b.box(-2.37, 2.25, wz, 0.12, 1.25, 0.56, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        b.box(2.37, 2.25, wz, 0.12, 1.25, 0.56, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Tall iconic stepped central square front bell tower!
      b.box(0, 1.52, 1.45, 2.15, 4.65, 1.9, white);
      b.box(0, 4.2, 1.45, 2.35, 0.22, 2.1, trim);
      b.box(0, 6.17, 1.45, 2.35, 0.24, 2.1, trim);
      b.box(0, 1.52, 2.42, 1.0, 1.5, 0.16, 0x7c2d12);
      b.box(0, 4.85, 2.42, 0.72, 0.95, 0.14, 0x334155);
      // Upper belfry lantern & steep crimson spire crowned with gold cross
      b.box(0, 6.41, 1.45, 1.48, 1.15, 1.48, white);
      b.box(0, 7.56, 1.45, 1.68, 0.42, 1.68, crimson);
      b.box(0, 7.98, 1.45, 0.98, 0.55, 0.98, redBright);
      b.box(0, 8.53, 1.45, 0.16, 0.85, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      // Historic 1832 mission landing monument stone on right lawn & coastal palms
      b.box(3.6, 1.22, 1.45, 0.95, 1.4, 0.58, 0xd6d3d1);
      for (const [px, pz] of [[-4.1, 1.5], [4.2, -1.9], [-4.1, -2.4]]) {
        b.box(px, 1.22, pz, 0.28, 3.0, 0.28, 0x78350f);
        b.box(px, 4.15, pz, 1.68, 0.44, 1.68, 0x22c55e);
      }
      return true;
    }

    case 'as16bluntspoint': {
      // Sapphire Pago Pago Harbor mouth in front corner
      b.box(2.5, 0, 2.6, 5.4, 0.36, 3.6, 0x0369a1);
      b.box(2.4, 0.36, 2.5, 4.8, 0.12, 3.0, 0x38bdf8, { opacity: 0.74 });
      // Steep lush emerald Matautu Ridge bluff rising high above the channel
      b.box(-0.6, 0, -0.5, 9.2, 1.5, 7.8, 0x3f6212);
      b.box(-0.9, 1.5, -0.7, 7.6, 1.35, 6.4, 0x15803d);
      b.box(-1.0, 2.85, -0.8, 6.4, 0.75, 5.4, 0x16a34a);
      // Circular concrete coastal artillery gun barbette pad
      b.box(0.4, 3.6, 0.3, 3.4, 0.55, 3.4, 0x94a3b8);
      b.box(0.4, 4.15, 0.3, 2.7, 0.32, 2.7, 0xcbd5e1);
      // Historic 1941 U.S. Navy 6-inch coastal defense cannon & armored shield!
      const steelDark = 0x334155;
      const steelMid = 0x475569;
      b.box(0.4, 4.47, 0.3, 1.15, 0.95, 1.15, steelDark); // Rotating pedestal
      b.box(0.7, 4.75, 0.85, 1.65, 1.25, 0.32, steelMid); // Curved armored gun shield
      b.box(0.4, 5.25, 0.0, 0.65, 0.62, 1.35, steelDark); // Breech assembly
      // Long projecting 6-inch naval gun barrel aiming out over Pago Pago Harbor!
      b.box(0.95, 5.38, 1.65, 0.36, 0.36, 2.55, steelDark);
      b.box(1.1, 5.42, 3.1, 0.28, 0.28, 1.25, steelMid);
      // Reinforced mossy concrete WWII command & ammunition pillbox behind the battery
      b.box(-2.4, 3.6, -1.7, 2.7, 1.75, 2.3, 0x64748b);
      b.box(-2.4, 5.35, -1.7, 2.9, 0.34, 2.5, 0x475569);
      b.box(-2.4, 5.69, -1.7, 2.4, 0.28, 2.0, 0x4d7c0f); // Tropical moss camouflage roof
      b.box(-1.05, 4.35, -1.5, 0.14, 0.45, 1.35, 0x0f172a);
      // Lush Samoan ridge tree ferns & palms framing the overlook
      for (const [tx, tz] of [[-3.7, 1.2], [-3.6, -2.9], [2.4, -2.4]]) {
        b.box(tx, 3.6, tz, 0.28, 1.9, 0.28, 0x78350f);
        b.box(tx, 5.4, tz, 1.55, 0.55, 1.55, 0x22c55e);
      }
      return true;
    }

    case 'as16aunuuisland': {
      // Sparkling sapphire eastern Tutuila channel encircling petite volcanic Aunu'u Island
      b.box(0, 0, 0, 11.0, 0.96, 9.4, 0x0369a1);
      b.box(0, 0.96, 0, 10.2, 0.14, 8.6, 0x38bdf8, { opacity: 0.7 });
      // Volcanic island base platform
      b.box(0, 0.96, 0, 8.8, 0.65, 7.2, 0x15803d);
      // Iconic steep crescent volcanic tuff-cone rim of Fogatia Crater on left/back!
      b.box(-2.3, 1.61, -0.6, 3.6, 2.0, 5.4, 0x57534e);
      b.box(-2.5, 3.61, -0.7, 2.8, 1.5, 4.4, 0x78716c);
      b.box(-2.5, 5.11, -0.7, 2.6, 0.65, 4.0, 0x16a34a);
      b.box(-0.2, 1.61, -2.6, 4.6, 1.7, 1.8, 0x57534e);
      b.box(-0.2, 3.31, -2.6, 4.2, 0.58, 1.6, 0x22c55e);
      // Signature terracotta-red/amber quicksand Pala Lake mud marsh inside the crater!
      b.box(1.15, 1.35, 0.1, 3.4, 0.36, 3.4, 0xb45309, { emissive: 0x9a3412, emissiveIntensity: 0.32 });
      b.box(1.15, 1.71, 0.1, 2.9, 0.12, 2.8, 0xd97706, { opacity: 0.85 });
      // Mangrove & coastal reed ring fringing Pala Lake
      for (const [rx, rz] of [[-0.5, 1.4], [2.8, 1.5], [2.9, -1.2], [0.8, 2.0]]) {
        b.box(rx, 1.61, rz, 0.88, 0.68, 0.88, 0x166534);
      }
      // Neat irrigated emerald Samoan taro (talo) terraces on the front lowland flats
      b.box(-2.4, 1.61, 2.55, 2.6, 0.24, 1.25, 0x65a30d);
      b.box(-2.4, 1.85, 2.55, 2.2, 0.2, 0.95, 0x84cc16);
      // Coconut palms crowning Aunu'u's village beach edge
      for (const [px, pz] of [[-3.8, 2.4], [3.5, 2.3], [3.6, -2.1]]) {
        b.box(px, 1.61, pz, 0.26, 2.35, 0.26, 0x78350f);
        b.box(px, 3.88, pz, 1.48, 0.42, 1.48, 0x22c55e);
      }
      return true;
    }

    case 'as16olosegabridge': {
      // Dazzling crystal-clear turquoise Asaga Strait coral channel flowing front-to-back!
      b.box(0, 0, 0, 10.8, 0.36, 9.0, 0x0284c7);
      b.box(0, 0.36, 0, 5.2, 0.16, 8.6, 0x22d3ee, { opacity: 0.82 });
      // Underwater coral heads glowing in the clear strait below the bridge
      b.box(-0.7, 0.42, 2.4, 0.9, 0.22, 0.9, 0xf472b6);
      b.box(0.8, 0.42, -2.2, 0.95, 0.22, 0.95, 0xf59e0b);
      // Twin sheer pyramid-steep rainforest volcanic cliffs of Ofu (left) & Olosega (right)!
      const cliffRock = 0x44403c;
      const lush1 = 0x15803d;
      const lush2 = 0x16a34a;
      const lush3 = 0x22c55e;
      // Ofu Island flank (left)
      b.box(-4.0, 0.36, -0.3, 2.8, 2.4, 7.6, cliffRock);
      b.box(-4.2, 2.76, -0.6, 2.3, 2.2, 6.2, lush1);
      b.box(-4.4, 4.96, -1.0, 1.8, 1.65, 4.4, lush2);
      b.box(-4.5, 6.61, -1.3, 1.25, 0.95, 2.6, lush3);
      // Olosega Island flank (right)
      b.box(4.0, 0.36, -0.3, 2.8, 2.4, 7.6, cliffRock);
      b.box(4.2, 2.76, -0.6, 2.3, 2.2, 6.2, lush1);
      b.box(4.4, 4.96, -1.0, 1.8, 1.65, 4.4, lush2);
      b.box(4.5, 6.61, -1.3, 1.25, 0.95, 2.6, lush3);
      // Slender white concrete one-lane Ofu–Olosega reef bridge spanning Asaga Strait!
      for (const px of [-2.2, -0.75, 0.75, 2.2]) {
        b.box(px, 0.36, 0.4, 0.45, 1.95, 1.15, 0xcbd5e1);
      }
      b.box(0, 2.31, 0.4, 6.6, 0.34, 1.55, 0xf8fafc); // Bridge deck
      b.box(0, 2.65, 1.08, 6.6, 0.38, 0.16, 0xe2e8f0); // Guardrails
      b.box(0, 2.65, -0.28, 6.6, 0.38, 0.16, 0xe2e8f0);
      // Roadway surface & tiny white coastal pickup crossing the one-lane bridge!
      b.box(0, 2.62, 0.4, 6.5, 0.08, 1.1, 0x64748b);
      b.box(-0.3, 2.7, 0.4, 0.95, 0.42, 0.58, 0xfef08a);
      return true;
    }

    case 'as16latamountain': {
      // Deep South Pacific ocean & golden sacred shoreline of Saua on front-right
      b.box(0, 0, 2.5, 10.8, 0.36, 4.2, 0x0369a1);
      b.box(0, 0.36, 2.4, 10.2, 0.12, 3.6, 0x38bdf8, { opacity: 0.74 });
      b.box(2.2, 0.36, 1.5, 5.2, 0.42, 2.1, 0xfde68a); // Sacred Saua golden beach
      // Dramatic stepped sea cliffs (Liu Bench) climbing to 966 m cloud-forest Lata Mountain!
      b.box(-0.5, 0.36, -1.2, 9.6, 1.5, 5.8, 0x14532d);
      b.box(-1.0, 1.86, -1.6, 7.6, 1.65, 4.6, 0x15803d);
      b.box(-1.2, 3.51, -1.8, 5.4, 1.75, 3.6, 0x16a34a);
      b.box(-1.3, 5.26, -1.9, 3.4, 1.55, 2.6, 0x22c55e);
      // Exposed volcanic basalt cliff bands along Ta'ū's colossal escarpment
      b.box(-3.6, 1.2, 0.6, 1.8, 2.1, 1.2, 0x44403c);
      b.box(-2.4, 2.6, 0.1, 1.6, 1.9, 1.1, 0x57534e);
      // Misty white cloud-forest veil hovering around Lata's 966 m summit
      b.box(-1.4, 6.75, -1.8, 3.3, 0.78, 2.4, 0xf8fafc, { opacity: 0.85 });
      b.box(-0.2, 7.2, -2.0, 2.1, 0.68, 1.8, 0xffffff, { opacity: 0.78 });
      // Traditional open-sided Samoan thatched guest fale (fale tele) on Saua beach!
      b.box(2.4, 0.78, 1.35, 2.3, 0.28, 1.9, 0xd6d3d1); // Coral-pebble paepae base
      for (const [fx, fz] of [[1.6, 0.75], [3.2, 0.75], [1.6, 1.95], [3.2, 1.95]]) {
        b.box(fx, 1.06, fz, 0.18, 1.1, 0.18, 0x78350f);
      }
      b.box(2.4, 2.16, 1.35, 2.65, 0.45, 2.25, 0xb45309); // Domed pandanus thatch roof
      b.box(2.4, 2.61, 1.35, 1.75, 0.42, 1.45, 0xd97706);
      // Palms framing Saua's ancient Polynesian shore
      for (const [px, pz] of [[0.5, 1.5], [4.3, 1.2]]) {
        b.box(px, 0.78, pz, 0.26, 2.4, 0.26, 0x78350f);
        b.box(px, 3.1, pz, 1.45, 0.4, 1.45, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇳🇺 NIUE (+8)
    // ==========================================
    case 'nu16alofiwharf': {
      // Deep sapphire Alofi Bay reef-edge waters
      b.box(0, 0, 1.3, 10.8, 0.42, 6.6, 0x0c4a6e);
      b.box(0, 0.42, 1.5, 10.2, 0.14, 5.8, 0x0284c7, { opacity: 0.78 });
      // Raised coral-limestone cliff terrace of Alofi capital behind the wharf
      b.box(0, 0, -2.9, 10.8, 2.7, 3.2, 0xa8a29e);
      b.box(0, 2.7, -2.9, 10.4, 0.48, 3.0, 0x15803d);
      // Sturdy pale-concrete Sir Robert's Wharf pier projecting into deep reef waters!
      b.box(-0.6, 0.42, 0.4, 4.2, 1.85, 4.4, 0xcbd5e1);
      b.box(-0.6, 2.27, 0.4, 4.4, 0.28, 4.6, 0xe2e8f0);
      // Yellow safety bollards & coastal pavilion shelter on the cliff terrace
      for (const bz of [-0.9, 0.8, 2.2]) {
        b.box(-2.45, 2.55, bz, 0.28, 0.36, 0.28, 0xfacc15);
      }
      b.box(-3.1, 3.18, -2.7, 2.4, 1.25, 1.7, 0xf8fafc);
      b.box(-3.1, 4.43, -2.7, 2.7, 0.36, 2.0, 0x2563eb);
      // Iconic bright-ORANGE Niue marine boat-hoisting derrick crane on the pier!
      const craneOrange = 0xea580c;
      const craneBright = 0xf97316;
      b.box(0.55, 2.55, 0.8, 1.05, 0.55, 1.05, 0x334155); // Rotating pedestal
      b.box(0.55, 3.1, 0.8, 0.56, 3.55, 0.56, craneOrange); // Vertical mast
      // Angled crane boom arm reaching out over the deep blue water!
      b.box(1.35, 5.65, 1.4, 1.75, 0.38, 0.42, craneBright);
      b.box(2.55, 6.25, 1.9, 1.65, 0.34, 0.38, craneOrange);
      // Steel hoist cable lifting a white-and-blue Niuean fishing boat cleanly above the waves!
      b.box(3.15, 2.75, 2.05, 0.1, 3.55, 0.1, 0x94a3b8);
      b.box(3.15, 2.2, 2.05, 1.95, 0.48, 0.88, 0xf8fafc);
      b.box(3.15, 2.02, 2.05, 1.75, 0.22, 0.78, 0x0284c7);
      // Breaching humpback whale tail fluke splashing out in Alofi Bay!
      b.box(-3.6, 0.55, 3.2, 0.42, 0.95, 0.36, 0x1e293b);
      b.box(-3.6, 1.45, 3.2, 1.35, 0.32, 0.28, 0x334155);
      return true;
    }

    case 'nu16palahacave': {
      // Sparkling turquoise western Niue coral reef terrace & ocean portal in front
      b.box(0, 0, 2.5, 10.6, 0.36, 3.8, 0x0284c7);
      b.box(0, 0.36, 2.3, 9.8, 0.14, 3.2, 0x22d3ee, { opacity: 0.8 });
      // Flat honeycombed coral-limestone cave floor extending out to reef edge
      b.box(0, 0.36, -0.9, 10.2, 0.58, 4.6, 0xd6d3d1);
      // Soaring 15 m vaulted cathedral cavern walls (open cutaway toward viewer!)
      const caveDark = 0x57534e;
      const caveMid = 0x78716c;
      const caveLight = 0xa8a29e;
      b.box(-4.0, 0.94, -1.2, 2.4, 5.1, 5.0, caveDark);
      b.box(4.0, 0.94, -1.2, 2.4, 5.1, 5.0, caveMid);
      b.box(0, 0.94, -3.3, 6.0, 5.1, 1.1, caveDark);
      // Thick vaulted cathedral ceiling draped with Niuean coastal jungle
      b.box(0, 5.65, -1.2, 10.4, 0.9, 5.0, caveLight);
      b.box(0, 6.55, -1.2, 9.8, 0.55, 4.4, 0x15803d);
      b.box(-2.4, 7.1, -1.4, 2.8, 0.9, 2.2, 0x16a34a);
      b.box(2.2, 7.1, -1.1, 2.6, 0.85, 2.0, 0x22c55e);
      // Iconic rainbow mineral-streaked stalactites (ivory, warm ochre & emerald-moss calcite)!
      const stalData: [number, number, number, number][] = [
        [-2.3, -1.6, 2.3, 0xe7e5e4],
        [-1.3, -2.1, 2.65, 0xd97706],
        [-0.2, -1.4, 2.1, 0x65a30d],
        [0.9, -2.2, 2.55, 0xfef3c7],
        [1.9, -1.5, 2.2, 0xb45309],
        [-1.6, -0.1, 1.55, 0x84cc16],
        [1.3, 0.0, 1.65, 0xe7e5e4],
      ];
      for (const [sx, sz, len, col] of stalData) {
        b.box(sx, 5.65 - len, sz, 0.38, len, 0.38, col);
        b.box(sx, 5.65 - len - 0.35, sz, 0.2, 0.35, 0.2, 0xfef9c3);
      }
      // Tall fluted stalagmite columns & glowing tide pool inside cave mouth
      b.box(-2.4, 0.94, -2.3, 0.58, 2.1, 0.58, 0xd6d3d1);
      b.box(2.4, 0.94, -2.2, 0.58, 2.25, 0.58, 0xb45309);
      b.box(0, 0.72, -0.8, 3.8, 0.28, 2.4, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.45 });
      return true;
    }

    case 'nu16utukoreef': {
      // Deep Pacific drop-off & foaming outer reef surf along the front edge
      b.box(0, 0, 3.4, 10.8, 1.0, 2.4, 0x0369a1);
      b.box(0, 1.0, 2.45, 10.4, 0.2, 0.78, 0xf8fafc, { opacity: 0.86 });
      // Broad flat raised-coral intertidal shelf of Utuko Reef
      b.box(0, 0, -0.6, 10.6, 1.45, 6.2, 0xd6d3d1);
      b.box(0, 1.45, -0.2, 9.8, 0.24, 4.8, 0xe7e5e4);
      // Multiple mirror-clear glowing aquamarine tide pools embedded across the reef shelf!
      b.box(-2.3, 1.38, 0.7, 3.1, 0.36, 2.3, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.55 });
      b.box(-2.3, 1.72, 0.7, 2.8, 0.1, 2.0, 0x67e8f9, { opacity: 0.82 });
      b.box(2.2, 1.38, 0.5, 3.4, 0.36, 2.6, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.5 });
      b.box(2.2, 1.72, 0.5, 3.0, 0.1, 2.3, 0x7dd3fc, { opacity: 0.8 });
      // Sculpted coral-reef mushroom rocks & colorful sea-life accents inside the pools
      b.box(0.0, 1.68, 1.3, 0.88, 0.68, 0.88, 0xa8a29e);
      b.box(-2.6, 1.58, 0.9, 0.45, 0.22, 0.45, 0xf472b6);
      b.box(2.4, 1.58, 0.8, 0.48, 0.22, 0.48, 0xfacc15);
      // Stepped Alofi South raised-coral cliff & jungle backdrop behind reef
      b.box(0, 1.45, -3.1, 10.4, 3.05, 2.2, 0x78716c);
      b.box(0, 4.5, -3.1, 10.0, 0.65, 2.0, 0x15803d);
      b.box(-3.2, 5.15, -3.1, 2.6, 0.95, 1.8, 0x22c55e);
      b.box(2.9, 5.15, -3.0, 2.5, 0.9, 1.8, 0x16a34a);
      // Weathered timber sea-track stairway descending the coral cliff to Utuko Reef!
      for (let i = 0; i < 6; i++) {
        b.box(-1.6 + i * 0.42, 4.05 - i * 0.42, -1.75 + i * 0.18, 0.75, 0.22, 0.65, 0x92400e);
      }
      b.box(-0.55, 3.2, -1.3, 2.7, 0.16, 0.14, 0xb45309); // Handrail
      return true;
    }

    case 'nu16avatelebeach': {
      // Sweeping luminous turquoise Avatele Bay waters in front
      b.box(0, 0, 2.2, 10.8, 1.0, 4.8, 0x0284c7);
      b.box(0, 1.0, 1.9, 10.2, 0.16, 4.0, 0x22d3ee, { opacity: 0.8 });
      b.box(0, 1.12, 0.4, 9.6, 0.12, 0.6, 0xf8fafc, { opacity: 0.85 });
      // Bright white crescent coral-sand beach (Niue's largest!)
      b.box(0, 0, -1.0, 10.6, 1.24, 3.2, 0xfef9c3);
      b.box(-4.2, 1.05, 0.8, 2.1, 1.35, 2.7, 0xa8a29e); // Coral rocky headland left
      b.box(4.2, 1.05, 0.8, 2.1, 1.35, 2.7, 0xa8a29e); // Coral rocky headland right
      // Raised green coastal cliff terrace behind Avatele Beach
      b.box(0, 1.24, -3.1, 10.6, 2.1, 2.3, 0x15803d);
      b.box(-2.8, 3.34, -3.2, 3.4, 0.9, 1.9, 0x16a34a);
      b.box(2.9, 3.34, -3.2, 3.2, 0.9, 1.9, 0x22c55e);
      // Traditional timber beachside shade fale pavilion on left-back sand
      b.box(-1.8, 1.24, -1.3, 2.8, 0.28, 2.2, 0xd6d3d1);
      for (const [fx, fz] of [[-2.9, -2.1], [-0.7, -2.1], [-2.9, -0.5], [-0.7, -0.5]]) {
        b.box(fx, 1.52, fz, 0.18, 1.55, 0.18, 0x78350f);
      }
      b.box(-1.8, 3.07, -1.3, 3.2, 0.4, 2.6, 0x92400e);
      b.box(-1.8, 3.47, -1.3, 2.2, 0.38, 1.8, 0xb45309);
      // Hand-carved wooden Niuean outrigger vaka canoe resting on the white beach!
      b.box(1.9, 1.24, -0.25, 2.85, 0.36, 0.62, 0x78350f);
      b.box(1.9, 1.3, 0.58, 2.15, 0.2, 0.2, 0xb45309); // Outrigger float (ama)
      b.box(1.35, 1.4, 0.16, 0.14, 0.12, 0.85, 0xd97706); // Cross-booms (kiato)
      b.box(2.45, 1.4, 0.16, 0.14, 0.12, 0.85, 0xd97706);
      // Leaning coconut palms along the sunlit crescent shore
      for (const [px, pz] of [[-4.1, -2.4], [0.5, -2.7], [3.7, -2.2]]) {
        b.box(px, 2.9, pz, 0.28, 2.8, 0.28, 0x78350f);
        b.box(px, 5.6, pz, 1.8, 0.48, 1.8, 0x22c55e);
      }
      return true;
    }

    case 'nu16anapalachasm': {
      // Dramatic cutaway vertical limestone fault fissure of Anapala Chasm!
      const cliffDark = 0x57534e;
      const cliffMid = 0x78716c;
      const mossRock = 0x4d7c0f;
      // Solid limestone base & glowing crystal-blue ancient freshwater spring pool at chasm bottom!
      b.box(0, 0, 0, 10.2, 0.52, 8.2, cliffDark);
      b.box(0.2, 0.28, 0.2, 3.2, 0.55, 5.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.72 });
      b.box(0.2, 0.82, 0.2, 2.8, 0.14, 5.2, 0x67e8f9, { opacity: 0.85 });
      // Twin towering sheer vertical coral-limestone walls pinching narrowly overhead!
      b.box(-3.2, 0.52, -0.3, 3.8, 6.2, 7.2, cliffDark);
      b.box(-2.4, 1.5, -0.3, 2.2, 5.2, 6.4, cliffMid);
      b.box(3.3, 0.52, -0.3, 3.6, 6.2, 7.2, cliffDark);
      b.box(2.6, 1.5, -0.3, 2.1, 5.2, 6.4, cliffMid);
      // Rear chasm wall closing the narrow cleft
      b.box(0.2, 0.52, -3.4, 3.4, 6.2, 1.2, cliffDark);
      // Mossy rock bands & hanging rainforest fern vines draping down the vertical cleft
      b.box(-1.35, 4.2, 0.8, 0.35, 2.1, 1.8, mossRock);
      b.box(1.55, 3.8, -0.8, 0.35, 2.4, 1.8, mossRock);
      // Iconic 155-step narrow wooden & stone stairway descending straight down the left chasm wall!
      for (let i = 0; i < 9; i++) {
        b.box(-1.15 + i * 0.08, 6.1 - i * 0.62, -2.2 + i * 0.55, 0.95, 0.22, 0.62, 0x92400e);
      }
      // Thick emerald Hakupu jungle canopy arching over the narrow top ribbon of sky
      b.box(-3.3, 6.72, -0.3, 3.6, 0.75, 6.8, 0x15803d);
      b.box(3.4, 6.72, -0.3, 3.4, 0.75, 6.8, 0x15803d);
      b.box(-2.6, 7.45, -1.2, 2.4, 0.95, 2.6, 0x22c55e);
      b.box(2.7, 7.45, 0.8, 2.2, 0.9, 2.4, 0x16a34a);
      return true;
    }

    case 'nu16vaikonachasm': {
      // Collapsed karst sinkhole cathedral of Vaikona Chasm (cutaway front view!)
      const karstDark = 0x44403c;
      const karstMid = 0x78716c;
      const karstLight = 0xa8a29e;
      // Deep glowing sapphire underground cave lake!
      b.box(0, 0, 0, 10.4, 0.45, 8.6, karstDark);
      b.box(0, 0.24, 0.2, 6.2, 0.52, 5.2, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.75 });
      b.box(0, 0.76, 0.2, 5.6, 0.14, 4.6, 0x38bdf8, { opacity: 0.8 });
      // Fluted cavern side & back walls rising into a domed skylight roof
      b.box(-4.0, 0.45, -0.4, 2.4, 5.6, 7.2, karstDark);
      b.box(4.0, 0.45, -0.4, 2.4, 5.6, 7.2, karstMid);
      b.box(0, 0.45, -3.4, 6.0, 5.6, 1.3, karstDark);
      // Vaulted karst roof ring leaving a dramatic open circular JUNGLE SKYLIGHT in the center!
      b.box(-2.9, 5.65, -0.4, 4.2, 0.85, 7.0, karstLight);
      b.box(2.9, 5.65, -0.4, 4.2, 0.85, 7.0, karstLight);
      b.box(0, 5.65, -2.8, 2.2, 0.85, 2.2, karstLight);
      b.box(0, 5.65, 2.2, 2.2, 0.85, 1.8, karstLight);
      // Glowing golden-amber sunbeam shafts piercing straight down from the skylight into the sapphire pool!
      b.box(0, 0.9, -0.2, 1.45, 5.1, 1.45, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.55, opacity: 0.36 });
      b.box(0.25, 0.9, 0.1, 0.82, 5.1, 0.82, 0xffffff, { emissive: 0xfef08a, emissiveIntensity: 0.65, opacity: 0.42 });
      // Hanging cavern vines & stalactites framing the skylight
      for (const [vx, vz, len] of [[-1.3, -1.1, 2.1], [1.3, -1.0, 2.3], [-1.2, 1.0, 1.6], [1.2, 1.1, 1.8]]) {
        b.box(vx, 5.65 - len, vz, 0.22, len, 0.22, 0x22c55e);
      }
      // Razor-karst makatea forest carpeting the sinkhole rim overhead
      b.box(-3.2, 6.5, -0.4, 3.6, 0.72, 6.4, 0x15803d);
      b.box(3.2, 6.5, -0.4, 3.6, 0.72, 6.4, 0x15803d);
      b.box(-2.8, 7.2, -1.6, 2.2, 0.95, 2.2, 0x16a34a);
      b.box(2.8, 7.2, 1.2, 2.2, 0.95, 2.2, 0x22c55e);
      return true;
    }

    case 'nu16hikulagipark': {
      // Sunlit grassy bush clearing in eastern Niue atop raised coral rock + pebble gallery path
      b.box(0, 0, 0, 10.6, 1.3, 9.0, 0x15803d);
      b.box(0, 1.3, 0.4, 7.2, 0.2, 2.5, 0xe7e5e4);
      // Sculpted coral-limestone garden cairn mounds framing the bush art clearing
      b.box(-3.6, 1.3, -2.8, 2.8, 0.95, 2.4, 0xa8a29e);
      b.box(3.6, 1.3, -2.9, 2.6, 0.95, 2.3, 0xa8a29e);
      // Centerpiece towering polychrome swirling "Protean" spiral totem sculpture!
      b.box(-1.6, 1.5, -0.3, 2.4, 0.55, 2.4, 0xd6d3d1); // Coral stone plinth
      const spiralTiers: [number, number, number, number][] = [
        [0, 0, 1.45, 0xec4899],     // Magenta base
        [0.25, 0.15, 1.3, 0xf97316], // Coral orange
        [0.15, 0.35, 1.2, 0xfacc15], // Golden yellow
        [-0.15, 0.25, 1.1, 0x22c55e], // Tropical green
        [-0.3, -0.05, 1.0, 0x06b6d4], // Lagoon cyan
        [-0.1, -0.25, 0.9, 0x3b82f6], // Pacific blue
        [0.18, -0.15, 0.78, 0xa855f7], // Vivid violet
      ];
      spiralTiers.forEach(([ox, oz, w, col], idx) => {
        b.box(-1.6 + ox, 2.05 + idx * 0.78, -0.3 + oz, w, 0.78, w, col, { emissive: col, emissiveIntensity: 0.22 });
      });
      b.box(-1.6, 7.52, -0.3, 0.48, 0.65, 0.48, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Sculptural upcycled Polynesian rainbow coral-and-timber portal archway on right!
      b.box(2.3, 1.5, 0.3, 0.82, 3.2, 0.82, 0x0ea5e9);
      b.box(4.0, 1.5, 0.3, 0.82, 3.2, 0.82, 0xf43f5e);
      b.box(3.15, 4.7, 0.3, 2.8, 0.7, 0.88, 0xfacc15);
      b.box(3.15, 5.4, 0.3, 1.7, 0.48, 0.76, 0xec4899);
      // Companion geometric carved land-art monoliths along the clearing
      b.box(0.8, 1.5, -2.2, 0.82, 2.35, 0.82, 0x14b8a6);
      b.box(0.8, 3.85, -2.2, 1.15, 0.48, 0.48, 0xf97316);
      b.box(-3.6, 1.5, 2.1, 0.75, 2.0, 0.75, 0xa855f7);
      // Native Huvalu rainforest canopy framing the open-air art park
      for (const [tx, tz] of [[-4.0, -2.9], [3.8, -3.0], [-4.3, -0.2]]) {
        b.box(tx, 1.9, tz, 0.38, 2.6, 0.38, 0x78350f);
        b.box(tx, 4.4, tz, 2.1, 1.25, 2.1, 0x16a34a);
      }
      return true;
    }

    case 'nu16alofichurch': {
      // Western Pacific ocean view & raised Alofi coastal coral terrace bluff
      b.box(0, 0, 3.4, 10.6, 0.34, 2.2, 0x0369a1);
      b.box(0, 0.34, 3.3, 10.2, 0.12, 1.8, 0x38bdf8, { opacity: 0.76 });
      b.box(0, 0, -0.6, 10.6, 1.05, 6.2, 0xa8a29e); // Raised coral bluff
      b.box(0, 1.05, -0.6, 10.2, 0.34, 5.8, 0x15803d); // Village green (malae)
      b.box(0, 1.39, -0.5, 6.4, 0.24, 5.2, 0xe2e8f0);
      const snowWhite = 0xf8fafc;
      const trim = 0xd6d3d1;
      const cobalt = 0x1d4ed8;
      const cobaltBright = 0x2563eb;
      // Crisp snow-white coral-masonry Ekalesia Niue sanctuary nave
      b.box(0, 1.63, -1.1, 4.7, 2.65, 4.3, snowWhite);
      // Distinctive bright cobalt-blue pitched gable roof!
      b.box(0, 4.28, -1.1, 5.1, 0.36, 4.6, cobalt);
      b.box(0, 4.64, -1.1, 3.8, 0.36, 4.4, cobaltBright);
      b.box(0, 5.0, -1.1, 2.4, 0.34, 4.2, cobalt);
      b.box(0, 5.34, -1.1, 1.0, 0.26, 4.1, cobaltBright);
      // Warm glowing arched sanctuary side windows
      for (const wz of [-2.2, -1.1, 0.0]) {
        b.box(-2.37, 2.35, wz, 0.12, 1.2, 0.56, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        b.box(2.37, 2.35, wz, 0.12, 1.2, 0.56, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Stepped white entrance bell-gable tower with dark louvered vents & white cross
      b.box(0, 1.63, 1.35, 2.2, 4.1, 1.55, snowWhite);
      b.box(0, 4.15, 1.35, 2.4, 0.22, 1.75, trim);
      b.box(0, 5.73, 1.35, 1.5, 1.05, 1.25, snowWhite);
      b.box(0, 6.78, 1.35, 1.7, 0.42, 1.45, cobaltBright);
      b.box(0, 7.2, 1.35, 0.16, 0.95, 0.16, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.45 });
      b.box(0, 7.75, 1.35, 0.62, 0.14, 0.14, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.45 });
      // Dark arched doors & belfry louver
      b.box(0, 1.63, 2.15, 1.05, 1.45, 0.16, 0x1e3a8a);
      b.box(0, 4.65, 2.15, 0.72, 0.85, 0.14, 0x334155);
      // Flowering white frangipani trees & red hibiscus lining Alofi's coastal terrace
      for (const [fx, fz] of [[-3.8, 1.3], [3.8, 1.3], [-3.9, -2.3], [3.9, -2.3]]) {
        b.box(fx, 1.39, fz, 0.26, 1.55, 0.26, 0x78350f);
        b.box(fx, 2.85, fz, 1.45, 0.65, 1.45, 0x22c55e);
        b.box(fx, 3.45, fz, 0.55, 0.28, 0.55, 0xfef9c3);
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
