import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 10 — Fiji (+8), French Polynesia (+8), Seychelles (+8), Mauritius (+8) = 32 models
export function buildDeepStep10IslandsVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇫🇯 FIJI (+8)
    // ==========================================
    case 'fj10levuka': {
      // Lomaiviti turquoise harbor & historic basalt seawall
      b.box(0, 0, 3.6, 13.4, 0.55, 4.8, 0x0369a1);
      b.box(0, 0.5, 3.8, 12.8, 0.14, 4.1, 0x0ea5e9, { opacity: 0.78 });
      b.box(0, 0, -2.0, 13.4, 1.15, 6.6, 0x57534e); // Basalt seawall & town terrace
      b.box(0, 1.15, 0.5, 13.0, 0.2, 2.0, 0xd6d3d1); // Beach Street promenade
      // Dramatic steep green Ovalau volcanic cliff backdrop behind Beach Street
      b.box(-4.2, 1.15, -4.1, 4.6, 4.8, 2.4, 0x166534);
      b.box(-4.4, 5.95, -4.2, 3.2, 2.2, 1.8, 0x15803d);
      b.box(0.5, 1.15, -4.2, 5.2, 5.4, 2.3, 0x14532d);
      b.box(0.8, 6.55, -4.3, 3.4, 2.5, 1.6, 0x15803d);
      b.box(4.6, 1.15, -4.0, 3.8, 4.2, 2.2, 0x166534);
      // Iconic 1858 Sacred Heart Church & harbor navigation clocktower (left-center)
      b.box(-2.8, 1.35, -1.6, 3.4, 2.8, 2.6, 0xf8fafc);
      b.box(-2.8, 4.15, -1.6, 3.6, 0.55, 2.8, 0xb91c1c); // Red corrugated roof
      b.box(-2.8, 4.7, -1.6, 2.8, 0.45, 1.6, 0x991b1b);
      b.box(-2.8, 1.35, -0.35, 1.55, 6.6, 1.55, 0xffffff); // Square white belltower
      b.box(-2.8, 6.2, 0.46, 0.72, 0.72, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 }); // Illuminated clock face
      b.box(-2.8, 7.95, -0.35, 1.75, 0.45, 1.75, 0x991b1b);
      b.box(-2.8, 8.4, -0.35, 1.05, 1.35, 1.05, 0xb91c1c); // Spire
      b.box(-2.8, 9.75, -0.35, 0.2, 0.85, 0.2, 0xfbbf24); // Cross finial
      // Historic false-fronted 19th-century Beach Street merchant storefronts (Royal Hotel / Morris Hedstrom)
      const stores: [number, number, number, number][] = [
        [0.4, 0xfef3c7, 0x0284c7, 2.5],
        [2.7, 0xd1fae5, 0xb91c1c, 2.3],
        [4.9, 0xfecdd3, 0x1e3a8a, 2.6],
      ];
      for (const [sx, wallCol, roofCol, sh] of stores) {
        b.box(sx, 1.35, -1.5, 2.05, sh, 2.2, wallCol);
        b.box(sx, 1.35 + sh, -0.45, 2.1, 0.7, 0.24, wallCol); // False colonial parapet front
        b.box(sx, 1.35 + sh, -1.6, 2.15, 0.48, 2.2, roofCol);
        b.box(sx, 1.95, -0.36, 1.5, 0.55, 0.14, 0x78350f); // Veranda overhang
      }
      // Coastal palms & moored trading schooner in harbor
      for (const px of [-5.4, -0.7, 5.8]) {
        b.box(px, 1.35, 1.1, 0.28, 2.6, 0.28, 0x78350f);
        b.box(px, 3.95, 1.1, 1.65, 0.45, 1.65, 0x16a34a);
      }
      b.box(2.5, 0.65, 4.1, 2.5, 0.42, 0.9, 0xf8fafc);
      b.box(2.5, 1.07, 4.1, 0.16, 2.2, 0.16, 0x78350f);
      b.box(2.9, 1.6, 4.1, 0.9, 1.4, 0.12, 0xfffbeb);
      return true;
    }

    case 'fj10sleepinggiant': {
      // Lush Sabeto rainforest garden basin
      b.box(0, 0, 0, 13.4, 0.65, 12.4, 0x15803d);
      b.box(0, 0.62, 2.5, 11.4, 0.18, 5.6, 0x0284c7, { opacity: 0.8 }); // Mirror-still koi lily pond
      // Floating lotus pads & bright magenta water lilies
      for (const [lx, lz] of [
        [-3.8, 3.4],
        [-2.2, 1.6],
        [2.6, 3.2],
        [4.1, 2.0],
        [0.4, 4.3],
      ]) {
        b.box(lx, 0.78, lz, 0.9, 0.1, 0.9, 0x16a34a);
        b.box(lx, 0.88, lz, 0.36, 0.24, 0.36, 0xe879f9, { emissive: 0xd946ef, emissiveIntensity: 0.35 });
      }
      // Curved timber boardwalk crossing pond to thatched orchid pavilion
      b.box(-1.6, 0.82, 4.6, 1.4, 0.22, 2.6, 0x92400e);
      b.box(-0.2, 0.82, 2.6, 2.4, 0.22, 1.4, 0x92400e);
      b.box(0.0, 0.82, 0.2, 4.4, 0.28, 3.6, 0x78350f); // Orchid pavilion deck
      // Thatched Fijian orchid shade house pillars & gabled palm-thatch roof
      b.box(-1.8, 1.1, -1.2, 0.28, 2.4, 0.28, 0x713f12);
      b.box(1.8, 1.1, -1.2, 0.28, 2.4, 0.28, 0x713f12);
      b.box(-1.8, 1.1, 1.6, 0.28, 2.4, 0.28, 0x713f12);
      b.box(1.8, 1.1, 1.6, 0.28, 2.4, 0.28, 0x713f12);
      b.box(0, 3.5, 0.2, 4.8, 0.55, 4.0, 0xa16207);
      b.box(0, 4.05, 0.2, 3.6, 0.45, 2.8, 0x854d0e);
      b.box(0, 4.5, 0.2, 2.0, 0.35, 1.4, 0x713f12);
      // Hanging bursts of vivid Asiatic & Fijian orchids (magenta, gold, ivory, purple)
      for (const [ox, oz, col] of [
        [-1.3, 1.2, 0xd946ef],
        [0.0, 1.2, 0xfacc15],
        [1.3, 1.2, 0xf43f5e],
        [-1.3, -0.6, 0xa855f7],
        [1.3, -0.6, 0xffffff],
        [-4.5, 0.0, 0xd946ef],
        [4.5, 0.2, 0xfacc15],
      ]) {
        b.box(ox, 1.2, oz, 0.65, 1.4, 0.65, 0x166534);
        b.box(ox, 2.55, oz, 0.55, 0.55, 0.55, col, { emissive: col, emissiveIntensity: 0.35 });
      }
      // Unmistakable reclining "Sleeping Giant" mountain silhouette across back ridge (head -> chest -> knees!)
      b.box(-4.6, 0.65, -4.2, 3.0, 4.2, 2.8, 0x14532d); // Giant's head
      b.box(-4.8, 4.85, -4.2, 1.8, 1.4, 1.9, 0x166534); // Brow & nose profile
      b.box(-1.6, 0.65, -4.3, 3.4, 3.2, 2.7, 0x166534); // Neck & shoulders
      b.box(1.4, 0.65, -4.2, 3.4, 5.2, 2.9, 0x15803d); // Raised chest ridge
      b.box(1.5, 5.85, -4.2, 2.1, 1.35, 1.8, 0x22c55e);
      b.box(4.6, 0.65, -4.1, 3.2, 3.9, 2.6, 0x166534); // Knees & feet
      b.box(4.7, 4.55, -4.1, 1.8, 1.0, 1.6, 0x15803d);
      return true;
    }

    case 'fj10cloud9': {
      // Electric-cyan Ro Ro Reef shallows
      b.box(0, 0, 0, 13.4, 0.55, 12.4, 0x0284c7);
      b.box(0, 0.52, 0, 12.8, 0.14, 11.8, 0x22d3ee, { opacity: 0.74 });
      // Vibrant submerged reef coral bommies visible beneath clear water
      for (const [cx, cz, col] of [
        [-4.6, 3.5, 0xf97316],
        [4.5, 3.8, 0xec4899],
        [-4.8, -3.4, 0xa855f7],
        [4.8, -3.2, 0xeab308],
        [-2.2, 4.6, 0x14b8a6],
      ]) {
        b.box(cx, 0.35, cz, 1.5, 0.42, 1.4, col);
        b.box(cx, 0.72, cz, 0.85, 0.25, 0.8, col);
      }
      // Iconic two-story floating turquoise-and-white wooden ocean pontoon!
      b.box(0, 0.55, -0.3, 7.6, 0.55, 6.2, 0x0f766e); // Submerged pontoon floats
      b.box(0, 1.1, -0.3, 7.8, 0.35, 6.4, 0xe2c799); // Lower teak timber sun deck
      // Lower bar, wood-fired pizzeria counter & turquoise railings
      b.box(-1.6, 1.45, -1.6, 3.4, 1.8, 2.6, 0xf8fafc); // Main bar & pizza kitchen
      b.box(-2.6, 3.25, -2.0, 0.65, 1.4, 0.65, 0xb91c1c); // Wood-fired brick pizza oven chimney
      b.box(1.9, 1.45, -1.2, 2.6, 0.55, 2.2, 0x06b6d4); // Lounge daybed cushions
      b.box(1.9, 2.0, -1.2, 2.2, 0.24, 1.8, 0xffffff);
      // Four white structural posts supporting the iconic upper jump sun deck
      b.box(-3.2, 1.45, -2.8, 0.32, 2.5, 0.32, 0xffffff);
      b.box(3.2, 1.45, -2.8, 0.32, 2.5, 0.32, 0xffffff);
      b.box(-3.2, 1.45, 2.0, 0.32, 2.5, 0.32, 0xffffff);
      b.box(3.2, 1.45, 2.0, 0.32, 2.5, 0.32, 0xffffff);
      // Upper second-story timber deck + overhanging ocean jump board
      b.box(0, 3.95, -0.4, 7.0, 0.32, 5.4, 0xf8fafc);
      b.box(0, 4.27, 2.2, 6.8, 0.55, 0.18, 0x06b6d4); // Front glass/turquoise rail
      b.box(0, 4.27, 3.0, 1.2, 0.2, 1.8, 0xd97706); // Iconic upper dive jump board!
      // Signature turquoise-and-white striped umbrellas on upper sun deck
      for (const ux of [-2.1, 2.1]) {
        b.box(ux, 4.27, -0.5, 0.18, 1.8, 0.18, 0xe2e8f0);
        b.box(ux, 6.05, -0.5, 2.2, 0.35, 2.2, 0x06b6d4);
        b.box(ux, 6.4, -0.5, 1.25, 0.25, 1.25, 0xffffff);
      }
      // Moored speedboat & bright yellow jet ski bobbing beside Cloud 9
      b.box(5.1, 0.72, 1.0, 1.2, 0.45, 2.8, 0xf8fafc);
      b.box(5.1, 1.17, 1.2, 0.9, 0.35, 1.1, 0x0284c7);
      b.box(-5.0, 0.72, 1.5, 0.75, 0.35, 1.5, 0xfacc15);
      return true;
    }

    case 'fj10navala': {
      // Emerald Ba Highlands valley & winding Ba River along foreground
      b.box(0, 0, 0, 13.4, 0.65, 12.4, 0x16a34a);
      b.box(0, 0.58, 4.6, 13.2, 0.2, 2.4, 0x0284c7, { opacity: 0.82 }); // Ba River
      b.box(0, 0.72, 4.6, 1.5, 0.18, 2.5, 0xa8a29e); // Village stone ford crossing
      // Misty double-tiered Nausori Highland peaks towering behind the village
      b.box(-4.2, 0.65, -4.4, 4.8, 4.6, 2.8, 0x166534);
      b.box(-4.2, 5.25, -4.4, 2.8, 2.0, 1.9, 0x15803d);
      b.box(1.0, 0.65, -4.5, 5.6, 5.4, 2.8, 0x14532d);
      b.box(1.2, 6.05, -4.5, 3.2, 2.2, 1.8, 0x166534);
      b.box(5.0, 0.65, -4.2, 3.2, 3.6, 2.5, 0x15803d);
      // Central ceremonial green rara lawn & traditional wooden lali drum
      b.box(0, 0.68, 0.4, 5.6, 0.12, 5.4, 0x22c55e);
      b.box(0, 0.8, 1.6, 1.1, 0.45, 0.55, 0x78350f); // Lali ceremonial slit drum
      // Six symmetrical traditional steep-pitched thatched bamboo bures on raised stone plinths!
      const bures: [number, number, number][] = [
        [-4.2, 1.8, 1.0],
        [-4.2, -1.0, 1.0],
        [4.2, 1.8, 1.0],
        [4.2, -1.0, 1.0],
        [-1.6, -1.8, 1.15],
        [1.6, -1.8, 1.15],
      ];
      for (const [bx, bz, sc] of bures) {
        b.box(bx, 0.65, bz, 2.2 * sc, 0.45, 1.85 * sc, 0x57534e); // Raised stone foundation
        b.box(bx, 1.1, bz, 1.9 * sc, 1.25 * sc, 1.55 * sc, 0xd6b88d); // Woven bamboo reed walls
        b.box(bx, 1.1, bz + 0.78 * sc, 0.45 * sc, 0.85 * sc, 0.12, 0x292524); // Doorway
        // Steep multi-layered sugarcane-leaf thatch roof
        b.box(bx, 1.1 + 1.25 * sc, bz, 2.35 * sc, 0.55 * sc, 2.0 * sc, 0x92400e);
        b.box(bx, 1.1 + 1.8 * sc, bz, 1.75 * sc, 0.55 * sc, 1.45 * sc, 0x78350f);
        b.box(bx, 1.1 + 2.35 * sc, bz, 1.15 * sc, 0.5 * sc, 0.9 * sc, 0x713f12);
        b.box(bx, 1.1 + 2.85 * sc, bz, 1.4 * sc, 0.22 * sc, 0.24 * sc, 0x451a03); // Protruding ridgepole
      }
      return true;
    }

    case 'fj10savusavu': {
      // Sheltered deep indigo-turquoise Savusavu Bay
      b.box(0, 0, 2.8, 13.4, 0.55, 6.4, 0x0369a1);
      b.box(0, 0.5, 3.0, 12.8, 0.14, 5.6, 0x0ea5e9, { opacity: 0.75 });
      // Volcanic caldera shoreline & Vanua Levu emerald hills behind
      b.box(0, 0, -2.8, 13.4, 1.05, 5.8, 0x15803d);
      b.box(-3.6, 1.05, -4.4, 5.8, 3.6, 2.6, 0x166534);
      b.box(2.8, 1.05, -4.5, 6.2, 4.2, 2.5, 0x14532d);
      // Nakama Creek geothermal hot springs terrace (left shore) with glowing boiling vents & steam!
      b.box(-4.2, 0.6, 0.4, 4.2, 0.7, 3.2, 0x57534e);
      b.box(-4.6, 1.3, 0.6, 1.6, 0.2, 1.5, 0x2dd4bf, { emissive: 0x14b8a6, emissiveIntensity: 0.6 });
      b.box(-3.0, 1.3, 0.2, 1.2, 0.2, 1.1, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Rising translucent geothermal steam plumes
      for (const [sx, sz, h] of [
        [-4.6, 0.6, 2.4],
        [-3.0, 0.2, 1.9],
        [-4.1, 0.9, 1.5],
      ]) {
        b.box(sx, 1.6, sz, 0.7, h * 0.45, 0.7, 0xf8fafc, { opacity: 0.55 });
        b.box(sx + 0.15, 1.6 + h * 0.5, sz, 0.95, h * 0.45, 0.95, 0xffffff, { opacity: 0.42 });
        b.box(sx + 0.3, 1.6 + h, sz, 0.65, h * 0.35, 0.65, 0xe2e8f0, { opacity: 0.28 });
      }
      // Historic 1880s Savusavu Copra Shed marina warehouse (right shore)
      b.box(2.8, 1.05, -1.0, 4.4, 2.1, 2.8, 0xfef3c7);
      b.box(2.8, 3.15, -1.0, 4.8, 0.5, 3.2, 0xb91c1c); // Iconic red corrugated roof
      b.box(2.8, 3.65, -1.0, 3.8, 0.45, 1.9, 0x991b1b);
      b.box(2.8, 1.05, 1.4, 1.6, 0.35, 2.6, 0x78350f); // Timber yacht pier
      // Two cruising sailboats anchored in Savusavu Bay
      for (const [bx, bz] of [
        [0.4, 4.1],
        [4.5, 3.6],
      ]) {
        b.box(bx, 0.64, bz, 2.1, 0.38, 0.8, 0xffffff);
        b.box(bx, 1.02, bz, 0.14, 2.4, 0.14, 0x94a3b8);
        b.box(bx + 0.45, 1.55, bz, 0.95, 1.55, 0.1, 0xf8fafc);
      }
      // Coastal coconut palms
      for (const px of [-1.2, 5.5]) {
        b.box(px, 1.05, -0.5, 0.28, 2.8, 0.28, 0x78350f);
        b.box(px, 3.85, -0.5, 1.75, 0.45, 1.75, 0x16a34a);
      }
      return true;
    }

    case 'fj10rainbowreef': {
      // Deep cobalt Somosomo Strait reef floor & sheer drop-off wall
      b.box(0, 0, 0, 13.4, 0.65, 12.4, 0x0c4a6e);
      b.box(-2.8, 0.65, -1.6, 6.8, 5.4, 5.6, 0x1e293b); // Sheer submarine reef cliff (The Great White Wall)
      b.box(-2.8, 6.05, -1.6, 6.2, 0.7, 5.0, 0x334155);
      // Iconic glowing snow-white soft corals blanketing the sheer Great White Wall!
      for (const [wx, wy, wz] of [
        [-4.8, 1.5, 1.3],
        [-3.2, 2.1, 1.35],
        [-1.5, 1.7, 1.3],
        [-4.4, 3.2, 1.35],
        [-2.7, 3.7, 1.38],
        [-1.0, 3.1, 1.32],
        [-4.1, 4.8, 1.3],
        [-2.2, 5.1, 1.35],
        [-0.5, 4.6, 1.3],
        [0.65, 2.4, -0.4],
        [0.65, 4.1, -1.8],
      ]) {
        b.box(wx, wy, wz, 1.15, 0.95, 0.75, 0xf8fafc, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
        b.box(wx, wy + 0.55, wz + 0.22, 0.65, 0.45, 0.42, 0xffffff, { emissive: 0xe0f2fe, emissiveIntensity: 0.55 });
      }
      // Rainbow Reef vibrant Dendronephthya coral pinnacles (violet, tangerine, magenta, saffron)
      const pinnacles: [number, number, number, number][] = [
        [3.6, -1.8, 4.4, 0xa855f7],
        [4.4, 1.8, 3.4, 0xf97316],
        [2.0, 3.4, 2.9, 0xec4899],
        [-3.4, 4.0, 2.5, 0xeab308],
        [1.4, -3.5, 3.8, 0x22d3ee],
      ];
      for (const [px, pz, ph, col] of pinnacles) {
        b.box(px, 0.65, pz, 2.1, ph * 0.55, 2.0, 0x475569);
        b.box(px, 0.65 + ph * 0.5, pz, 1.75, ph * 0.42, 1.7, col, { emissive: col, emissiveIntensity: 0.35 });
        b.box(px, 0.65 + ph * 0.9, pz, 0.95, 0.65, 0.95, 0xfef08a, { emissive: col, emissiveIntensity: 0.45 });
      }
      // Schools of bright golden & cyan tropical anthias fish darting in the current
      for (const [fx, fy, fz, fcol] of [
        [2.4, 5.2, 0.8, 0xfacc15],
        [3.1, 5.6, 0.2, 0xf97316],
        [1.8, 4.8, 1.4, 0x38bdf8],
        [-1.0, 6.8, 2.6, 0xfacc15],
        [0.2, 7.1, 2.2, 0x38bdf8],
      ]) {
        b.box(fx, fy, fz, 0.48, 0.24, 0.2, fcol, { emissive: fcol, emissiveIntensity: 0.55 });
      }
      // Shimmering translucent Somosomo Strait ocean surface ceiling with dive boat silhouette
      b.box(0, 8.2, 0, 12.6, 0.16, 11.4, 0x38bdf8, { opacity: 0.35 });
      b.box(2.5, 8.38, 2.4, 2.4, 0.4, 1.0, 0xf8fafc);
      return true;
    }

    case 'fj10astrolabe': {
      // Deep Pacific outer blue & turquoise Great Astrolabe Barrier Reef ring
      b.box(0, 0, 0, 13.4, 0.55, 12.4, 0x0369a1);
      b.box(0, 0.52, 0, 11.8, 0.16, 10.8, 0x06b6d4, { opacity: 0.8 });
      // White foaming outer coral barrier arc & glowing coral heads
      for (const [rx, rz] of [
        [-4.8, 4.2],
        [-2.2, 5.0],
        [1.0, 5.1],
        [4.2, 4.3],
        [5.4, 1.5],
        [5.2, -1.8],
      ]) {
        b.box(rx, 0.62, rz, 2.1, 0.22, 1.1, 0xe0f2fe, { opacity: 0.85 });
        b.box(rx * 0.85, 0.45, rz * 0.85, 1.1, 0.36, 1.1, 0xf472b6);
      }
      // Untouched emerald volcanic ridge of Kadavu rising from back-left
      b.box(-3.0, 0.55, -2.8, 6.6, 2.6, 5.4, 0x15803d);
      b.box(-3.2, 3.15, -3.0, 4.8, 2.4, 3.8, 0x166534);
      b.box(-3.4, 5.55, -3.2, 2.8, 1.9, 2.4, 0x14532d);
      b.box(-3.4, 7.45, -3.2, 1.3, 0.9, 1.2, 0x22c55e);
      b.box(-2.8, 0.65, 0.2, 4.8, 0.28, 1.4, 0xfef3c7); // White coral cove beach
      // Graceful wide-winged oceanic manta ray gliding through the turquoise pass!
      b.box(2.2, 0.85, 1.4, 2.9, 0.24, 1.35, 0x1e293b); // Manta wingspan
      b.box(2.2, 1.04, 1.4, 1.45, 0.18, 0.95, 0x0f172a);
      b.box(1.5, 0.98, 1.0, 0.45, 0.16, 0.35, 0xf8fafc); // White shoulder chevrons
      b.box(2.9, 0.98, 1.0, 0.45, 0.16, 0.35, 0xf8fafc);
      b.box(2.2, 0.82, 2.5, 0.16, 0.14, 1.45, 0x1e293b); // Whip tail
      // Traditional Fijian camakau outrigger canoe with triangular sail
      b.box(2.8, 0.72, -2.2, 2.4, 0.35, 0.65, 0x78350f);
      b.box(2.8, 0.72, -1.3, 1.8, 0.22, 0.28, 0x92400e); // Outrigger float
      b.box(2.6, 1.07, -2.2, 0.14, 2.3, 0.14, 0x78350f);
      b.box(3.1, 1.75, -2.2, 1.15, 1.4, 0.12, 0xfef3c7);
      return true;
    }

    case 'fj10navuagorge': {
      // Emerald Upper Navua River winding through deep basalt slot canyon
      b.box(0, 0, 0, 13.4, 0.6, 12.4, 0x0f766e);
      b.box(0, 0.56, 0, 5.2, 0.16, 12.0, 0x14b8a6, { opacity: 0.85 });
      // Towering sheer 70 m black-basalt canyon walls flanking both sides
      b.box(-4.4, 0.6, -0.4, 4.4, 6.4, 11.2, 0x292524);
      b.box(-4.8, 7.0, -0.4, 3.6, 1.4, 10.6, 0x166534); // Lush rainforest rim canopy
      b.box(4.4, 0.6, -0.4, 4.4, 6.8, 11.2, 0x1c1917);
      b.box(4.8, 7.4, -0.4, 3.6, 1.4, 10.6, 0x15803d);
      // Mossy ledges & hanging emerald jungle vines draping down sheer volcanic rock
      for (const [vx, vz, vh] of [
        [-2.1, -3.2, 3.8],
        [-2.1, 1.8, 4.4],
        [2.1, -2.6, 4.2],
        [2.1, 2.4, 3.6],
      ]) {
        b.box(vx, 7.0 - vh, vz, 0.35, vh, 0.85, 0x22c55e);
      }
      // Twin shimmering Magic Waterfalls plunging down left and right basalt walls!
      b.box(-2.15, 0.72, -0.8, 0.42, 6.2, 1.35, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.88 });
      b.box(-1.85, 0.75, -0.8, 1.15, 0.32, 1.85, 0xffffff, { opacity: 0.85 }); // Plunge spray foam
      b.box(2.15, 0.72, 0.4, 0.38, 6.5, 1.1, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.88 });
      b.box(1.85, 0.75, 0.4, 1.0, 0.28, 1.5, 0xffffff, { opacity: 0.85 });
      // Traditional hand-lashed Fijian bamboo bilibili raft gliding down the emerald river
      b.box(0.0, 0.76, 2.8, 1.55, 0.22, 3.1, 0xd97706);
      b.box(-0.45, 0.96, 2.8, 0.24, 0.14, 3.0, 0xf59e0b);
      b.box(0.45, 0.96, 2.8, 0.24, 0.14, 3.0, 0xf59e0b);
      b.box(0.0, 1.1, 3.4, 0.45, 0.85, 0.45, 0xef4444); // Raft poler silhouette
      b.box(0.35, 0.9, 3.1, 0.1, 2.2, 0.1, 0xfef3c7); // Bamboo steering pole
      return true;
    }

    // ==========================================
    // 🇵🇫 FRENCH POLYNESIA (+8)
    // ==========================================
    case 'pf10taputapuatea': {
      // Sacred Opoa lagoon shore & reef pass on Raiatea
      b.box(0, 0, 3.8, 13.4, 0.55, 4.6, 0x0284c7);
      b.box(0, 0.5, 4.0, 12.8, 0.14, 4.0, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0, -2.0, 13.4, 0.85, 7.0, 0x15803d); // Coastal lawn
      b.box(0, 0.85, -1.6, 10.6, 0.35, 5.8, 0x57534e); // Basalt paved marae courtyard
      // Low dark-basalt perimeter sanctuary walls
      b.box(-5.1, 1.2, -1.6, 0.45, 0.7, 5.8, 0x44403c);
      b.box(5.1, 1.2, -1.6, 0.45, 0.7, 5.8, 0x44403c);
      // Iconic 44-meter megalithic white coral-slab Ahu altar!
      b.box(0, 1.2, -3.2, 8.6, 1.25, 2.1, 0x78716c);
      for (const sx of [-3.6, -2.4, -1.2, 0.0, 1.2, 2.4, 3.6]) {
        const sh = Math.abs(sx) < 1.5 ? 2.85 : 2.25;
        b.box(sx, 1.2, -3.5, 0.82, sh, 0.45, 0xf5f5f4); // Towering upright bleached reef coral slabs
        b.box(sx, 1.2, -2.15, 0.72, 1.35, 0.38, 0xe7e5e4);
      }
      // Carved Polynesian wooden tiki guardian totems & sacred ironwood/banyan trees
      for (const tx of [-3.2, 3.2]) {
        b.box(tx, 1.2, -0.3, 0.55, 2.1, 0.55, 0x78350f);
        b.box(tx, 3.3, -0.3, 0.65, 0.65, 0.6, 0x92400e);
      }
      for (const [px, pz] of [
        [-5.4, -4.4],
        [5.4, -4.4],
      ]) {
        b.box(px, 0.85, pz, 0.6, 3.4, 0.6, 0x5c3a21);
        b.box(px, 4.25, pz, 2.8, 1.15, 2.6, 0x166534);
      }
      // Traditional double-hulled Polynesian star-voyaging va'a canoe in the sacred reef pass!
      b.box(1.2, 0.64, 3.9, 3.6, 0.38, 0.52, 0x78350f);
      b.box(1.2, 0.64, 4.9, 3.6, 0.38, 0.52, 0x78350f);
      b.box(1.2, 1.0, 4.4, 2.0, 0.2, 1.35, 0xb45309); // Crossbeam deck
      b.box(0.8, 1.2, 4.4, 0.14, 3.2, 0.14, 0x78350f); // Mast
      b.box(1.5, 2.1, 4.4, 1.45, 2.1, 0.12, 0xfef3c7); // Crab-claw woven pandanus sail
      return true;
    }

    case 'pf10papeete': {
      // Downtown Papeete cobbled plaza & hibiscus-lined avenue
      b.box(0, 0, 0, 13.4, 0.65, 12.4, 0xd6d3d1);
      b.box(0, 0.62, 4.2, 12.6, 0.14, 2.6, 0x94a3b8);
      // Left: Iconic 1875 buttercup-yellow Cathédrale Notre-Dame de Papeete with bright crimson spire!
      b.box(-3.2, 0.65, -1.2, 4.4, 3.6, 5.6, 0xfacc15); // Sunny yellow coral-stone nave
      b.box(-3.2, 4.25, -1.2, 4.8, 0.65, 5.9, 0xb91c1c); // Crimson pitched roof
      b.box(-3.2, 4.9, -1.2, 3.4, 0.55, 5.4, 0x991b1b);
      // White Gothic front portal, rose window & tall yellow belltower
      b.box(-3.2, 0.65, 1.68, 1.5, 2.1, 0.25, 0xffffff);
      b.box(-3.2, 0.75, 1.76, 0.9, 1.6, 0.14, 0x78350f);
      b.box(-3.2, 3.25, 1.68, 0.95, 0.95, 0.18, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      b.box(-3.2, 4.25, 0.7, 2.1, 2.6, 2.1, 0xfde047); // Belltower upper stage
      b.box(-3.2, 6.85, 0.7, 2.3, 0.4, 2.3, 0xffffff); // White trim cornice
      b.box(-3.2, 7.25, 0.7, 1.65, 1.55, 1.65, 0xdc2626); // Steep crimson spire
      b.box(-3.2, 8.8, 0.7, 0.85, 1.5, 0.85, 0xb91c1c);
      b.box(-3.2, 10.3, 0.7, 0.2, 0.9, 0.2, 0xfbbf24); // Golden cross
      // Right: Lively crimson-roofed Marché de Papeete pavilion overflowing with pareos & fruit!
      b.box(3.3, 0.65, -0.4, 5.2, 2.3, 4.8, 0xfef3c7);
      b.box(3.3, 2.95, -0.4, 5.6, 0.65, 5.2, 0xdc2626); // Red market roof
      b.box(3.3, 3.6, -0.4, 4.4, 0.55, 3.6, 0xb91c1c);
      b.box(3.3, 4.15, -0.4, 2.8, 0.35, 1.8, 0xf8fafc); // Clerestory roof vent
      // Colorful Tahitian pareo, flower lei & tropical fruit market stalls out front
      for (const [mx, col] of [
        [1.4, 0xec4899],
        [2.7, 0x06b6d4],
        [4.0, 0xf97316],
        [5.2, 0x22c55e],
      ]) {
        b.box(mx, 0.65, 2.5, 1.0, 0.85, 0.9, 0x92400e);
        b.box(mx, 1.5, 2.5, 0.92, 0.38, 0.82, col);
        b.box(mx, 2.15, 2.5, 1.05, 0.22, 1.0, col); // Bright awning
      }
      // Tropical palms & blooming tiare shrubs
      for (const px of [-5.8, 0.2]) {
        b.box(px, 0.65, 3.0, 0.28, 2.8, 0.28, 0x78350f);
        b.box(px, 3.45, 3.0, 1.75, 0.48, 1.75, 0x16a34a);
      }
      return true;
    }

    case 'pf10pointvenus': {
      // Deep Pacific Matavai Bay surf & glistening jet-black volcanic sand peninsula
      b.box(0, 0, 0, 13.4, 0.55, 12.4, 0x0369a1);
      b.box(0, 0.5, 0, 12.6, 0.14, 11.6, 0x0ea5e9, { opacity: 0.72 });
      b.box(0, 0.55, -0.8, 8.6, 0.55, 8.4, 0x1c1917); // Velvety black volcanic sand cape
      b.box(0, 0.62, 3.8, 6.2, 0.16, 1.0, 0xf8fafc, { opacity: 0.82 }); // White Pacific surf foam
      // Captain James Cook 1769 Transit of Venus stone memorial obelisk
      b.box(3.1, 1.1, 1.6, 1.35, 0.45, 1.35, 0xd6d3d1);
      b.box(3.1, 1.55, 1.6, 0.65, 1.45, 0.65, 0xf5f5f4);
      b.box(3.1, 2.2, 2.0, 0.45, 0.35, 0.08, 0xf59e0b); // Brass plaque
      // Iconic 1867 Point Venus Lighthouse — tall 8-tier square white coral-stone tower!
      b.box(-0.4, 1.1, -1.4, 3.4, 1.6, 3.4, 0xf8fafc); // Broad square base
      b.box(-0.4, 2.7, -1.4, 3.6, 0.28, 3.6, 0xdc2626); // Red stone belt trim
      b.box(-0.4, 2.98, -1.4, 2.7, 2.4, 2.7, 0xffffff);
      b.box(-0.4, 5.38, -1.4, 2.2, 2.4, 2.2, 0xf1f5f9);
      b.box(-0.4, 7.78, -1.4, 2.65, 0.38, 2.65, 0x1e293b); // Observation gallery balcony
      b.box(-0.4, 8.16, -1.4, 1.45, 1.35, 1.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 }); // Glowing maritime beacon!
      b.box(-0.4, 9.51, -1.4, 1.75, 0.55, 1.75, 0xdc2626); // Crimson cupola dome
      b.box(-0.4, 10.06, -1.4, 0.9, 0.55, 0.9, 0xb91c1c);
      b.box(-0.4, 10.61, -1.4, 0.2, 0.85, 0.2, 0xfbbf24);
      // Leaning coconut palms & outrigger va'a paddling off black sand cape
      for (const [px, pz] of [
        [-3.4, 0.6],
        [-3.0, -3.5],
        [2.8, -3.0],
      ]) {
        b.box(px, 1.1, pz, 0.3, 3.2, 0.3, 0x78350f);
        b.box(px, 4.3, pz, 1.9, 0.52, 1.9, 0x16a34a);
      }
      b.box(-2.8, 0.72, 4.7, 2.6, 0.28, 0.45, 0xef4444); // Outrigger va'a
      return true;
    }

    case 'pf10huahine': {
      // Crystal-clear turquoise Lake Fauna Nui tidal channel at Maeva
      b.box(0, 0, 0, 13.4, 0.55, 12.4, 0x0284c7);
      b.box(0, 0.5, 0, 12.8, 0.14, 11.6, 0x22d3ee, { opacity: 0.75 });
      // Lush volcanic green Matairea Hill shore on back-left
      b.box(-3.6, 0.55, -3.6, 6.2, 2.4, 4.8, 0x15803d);
      b.box(-4.0, 2.95, -4.0, 4.2, 2.2, 3.2, 0x166534);
      // Iconic 400-year-old V-shaped dark basalt stone fish traps (pa'a) etched across crystal shallows!
      for (const zOff of [1.2, 3.8]) {
        for (let i = 0; i < 4; i++) {
          b.box(-1.6 + i * 0.75, 0.58, zOff - i * 0.45, 0.55, 0.34, 0.55, 0x44403c);
          b.box(-1.6 + i * 0.75, 0.58, zOff + i * 0.45, 0.55, 0.34, 0.55, 0x44403c);
        }
        // Circular stone holding pen at tip of V funnel
        b.box(1.5, 0.58, zOff, 1.5, 0.38, 1.5, 0x57534e);
        b.box(1.5, 0.65, zOff, 0.9, 0.25, 0.9, 0x38bdf8);
        b.box(1.4, 0.78, zOff, 0.32, 0.16, 0.18, 0xfacc15); // Glinting lagoon fish inside trap
      }
      // Rustic wooden Maeva footbridge crossing the turquoise tidal channel
      b.box(4.2, 0.55, 0.6, 1.4, 0.95, 9.6, 0x78350f);
      b.box(3.55, 1.5, 0.6, 0.16, 0.65, 9.4, 0xb45309);
      b.box(4.85, 1.5, 0.6, 0.16, 0.65, 9.4, 0xb45309);
      // Authentic overwater oval thatched Fare Pote'e meeting house on stilts!
      b.box(-2.4, 0.55, -0.4, 3.8, 0.95, 2.8, 0x713f12); // Stilts & platform
      b.box(-2.4, 1.5, -0.4, 3.4, 1.35, 2.4, 0xd6b88d); // Woven bamboo walls
      b.box(-2.4, 2.85, -0.4, 4.3, 0.65, 3.2, 0x92400e); // Rounded pandanus thatch roof
      b.box(-2.4, 3.5, -0.4, 3.2, 0.6, 2.2, 0x78350f);
      b.box(-2.4, 4.1, -0.4, 1.8, 0.45, 1.2, 0x713f12);
      return true;
    }

    case 'pf10maupiti': {
      // Electric-aqua shallow lagoon of Maupiti
      b.box(0, 0, 0, 13.4, 0.55, 12.4, 0x0284c7);
      b.box(0, 0.52, 0, 12.8, 0.15, 11.8, 0x22d3ee, { opacity: 0.76 });
      // Bright white walkable coral sandbar arcing across the lagoon to palm-dotted Motu Auira
      b.box(1.4, 0.6, 2.2, 6.2, 0.24, 2.0, 0xfef9c3);
      b.box(4.2, 0.62, 1.0, 3.2, 0.35, 3.8, 0xfef3c7); // Motu Auira white sand islet
      for (const [px, pz] of [
        [4.5, 0.2],
        [4.0, 2.2],
        [5.0, 1.5],
      ]) {
        b.box(px, 0.95, pz, 0.26, 2.4, 0.26, 0x78350f);
        b.box(px, 3.35, pz, 1.65, 0.45, 1.65, 0x16a34a);
      }
      // Dramatic sheer basalt vertical spire of Mount Teurafaatiu (380 m) rising from Vaiea!
      b.box(-2.8, 0.55, -2.0, 6.4, 2.2, 5.8, 0x15803d);
      b.box(-2.9, 2.75, -2.2, 4.8, 2.6, 4.2, 0x3f6212);
      b.box(-3.0, 5.35, -2.4, 3.2, 2.6, 2.8, 0x334155); // Sheer dark basalt cliff face!
      b.box(-3.0, 7.95, -2.4, 2.1, 1.6, 1.9, 0x166534); // Emerald summit crest
      b.box(-3.0, 9.55, -2.4, 1.0, 0.75, 0.95, 0x22c55e);
      // Two gliding black-and-white manta rays in the clear sandbar channel
      for (const [mx, mz] of [
        [-1.8, 3.6],
        [1.2, -2.6],
      ]) {
        b.box(mx, 0.78, mz, 1.75, 0.18, 0.9, 0x0f172a);
        b.box(mx, 0.9, mz, 0.75, 0.14, 0.45, 0xf8fafc);
        b.box(mx, 0.74, mz + 0.8, 0.12, 0.1, 0.85, 0x0f172a);
      }
      return true;
    }

    case 'pf10hivaoa': {
      // Deep emerald Puama'u Marquesan jungle valley floor
      b.box(0, 0, 0, 13.4, 0.65, 12.4, 0x14532d);
      // Towering misty Marquesan jungle cliff backdrop
      b.box(0, 0.65, -4.6, 12.4, 4.6, 2.8, 0x166534);
      b.box(-2.5, 5.25, -4.7, 5.2, 2.4, 2.0, 0x14532d);
      b.box(3.0, 5.25, -4.7, 4.4, 2.0, 2.0, 0x15803d);
      // Stepped mossy dark-basalt Me'ae Iipona sacred temple terraces
      b.box(0, 0.65, 0.4, 9.8, 0.95, 6.6, 0x44403c);
      b.box(0, 1.6, -0.4, 7.4, 1.1, 4.4, 0x57534e);
      b.box(-3.4, 1.6, 2.2, 1.8, 0.35, 1.4, 0x16a34a); // Jungle moss cushions
      b.box(3.4, 1.6, 2.2, 1.8, 0.35, 1.4, 0x16a34a);
      // Monumental 2.67 m carved reddish-ochre volcanic-tuff TIKI TAKAII (centerpiece)!
      b.box(0, 2.7, -0.6, 1.9, 1.6, 1.5, 0x9a3412); // Sturdy carved legs & base
      b.box(0, 4.3, -0.6, 2.2, 2.1, 1.6, 0xb45309); // Broad shoulders & torso
      b.box(0, 4.8, 0.25, 1.6, 0.55, 0.28, 0x9a3412); // Carved arms folded across belly
      b.box(0, 6.4, -0.6, 2.1, 1.9, 1.7, 0xc2410c); // Iconic wide Marquesan sculpted head
      b.box(-0.48, 7.15, 0.28, 0.55, 0.55, 0.18, 0xfef3c7); // Large staring circular tiki eyes
      b.box(0.48, 7.15, 0.28, 0.55, 0.55, 0.18, 0xfef3c7);
      b.box(0, 6.65, 0.28, 0.85, 0.28, 0.16, 0x451a03); // Carved mouth
      // Two companion ancestral stone tikis + horizontal "flying" tiki Maki'i Taua Pepe
      for (const tx of [-2.8, 2.8]) {
        b.box(tx, 2.7, -0.2, 1.1, 2.2, 1.0, 0x9a3412);
        b.box(tx, 4.9, -0.2, 1.15, 1.05, 1.05, 0xb45309);
      }
      b.box(0, 1.6, 2.5, 2.4, 0.75, 0.95, 0x9a3412); // Horizontal carved stone tiki
      // Ancient breadfruit & banyan trees framing the sacred sanctuary
      for (const px of [-5.2, 5.2]) {
        b.box(px, 0.65, 0.6, 0.55, 3.8, 0.55, 0x5c3a21);
        b.box(px, 4.45, 0.6, 2.6, 1.25, 2.4, 0x15803d);
      }
      return true;
    }

    case 'pf10tikehau': {
      // Deep Pacific cobalt outer ocean surrounding circular Tikehau coral atoll
      b.box(0, 0, 0, 13.4, 0.55, 12.4, 0x0c4a6e);
      b.box(0, 0.5, 0, 10.6, 0.16, 9.8, 0x22d3ee, { opacity: 0.84 }); // Luminous circular swimming-pool lagoon!
      // Ring of blush-pink foraminifera coral sand motus curving around the atoll rim!
      const motuArc: [number, number, number, number][] = [
        [-4.5, -2.5, 2.4, 3.6],
        [-2.2, -4.4, 3.6, 1.8],
        [2.2, -4.4, 3.8, 1.8],
        [4.6, -1.8, 2.2, 3.4],
        [4.3, 2.6, 2.4, 3.0],
        [0.8, 4.5, 4.2, 1.7],
        [-3.8, 3.4, 3.0, 2.2],
      ];
      for (const [mx, mz, mw, md] of motuArc) {
        b.box(mx, 0.58, mz, mw, 0.34, md, 0xfbcfe8); // Delicate blush-pink coral sand!
        b.box(mx, 0.9, mz, mw * 0.68, 0.2, md * 0.68, 0xf9a8d4);
      }
      // Leaning coconut palms crowning the pink sand motus
      for (const [px, pz] of [
        [-4.6, -2.6],
        [-2.4, -4.4],
        [2.5, -4.3],
        [4.7, -1.6],
        [4.3, 2.7],
        [-3.9, 3.4],
      ]) {
        b.box(px, 1.05, pz, 0.24, 2.2, 0.24, 0x78350f);
        b.box(px, 3.25, pz, 1.5, 0.44, 1.5, 0x16a34a);
      }
      // Central Île aux Oiseaux (Bird Island) coral-rock sanctuary & perched red-footed boobies!
      b.box(0.0, 0.58, 0.0, 3.4, 0.65, 3.0, 0xf5f5f4);
      b.box(0.0, 1.23, 0.0, 2.5, 0.9, 2.2, 0x15803d); // Nesting scrub canopy
      b.box(0.0, 2.13, 0.0, 1.5, 0.45, 1.4, 0x16a34a);
      // Submerged outer coral shelf & inner reef bommies glowing beneath Tikehau's lagoon
      for (const [cx, cz, col] of [
        [-2.2, -1.8, 0xf97316],
        [2.2, -1.8, 0xec4899],
        [-2.4, 2.0, 0xa855f7],
        [2.4, 2.2, 0xeab308],
      ]) {
        b.box(cx, 0.48, cz, 1.45, 0.36, 1.35, col);
      }
      for (const [bx, by, bz] of [
        [-0.6, 2.55, 0.4],
        [0.5, 2.6, -0.3],
        [0.0, 2.65, 0.1],
        [-0.3, 3.8, -1.2],
        [1.1, 4.1, 0.8],
      ]) {
        b.box(bx, by, bz, 0.45, 0.28, 0.35, 0xffffff); // White seabird body/wings
        b.box(bx, by - 0.08, bz + 0.14, 0.18, 0.14, 0.18, 0xef4444); // Red-footed booby accent
      }
      // Bright reef fish, overwater thatched bungalow on motu & eagle ray swimming in lagoon
      b.box(-4.4, 1.08, -2.5, 1.6, 1.0, 1.4, 0xfef3c7);
      b.box(-4.4, 2.08, -2.5, 1.9, 0.55, 1.7, 0x92400e);
      b.box(-2.2, 0.74, 0.6, 1.15, 0.16, 0.7, 0x1e293b);
      b.box(2.3, 0.74, 1.4, 0.42, 0.18, 0.22, 0xfacc15);
      b.box(1.9, 0.74, 2.0, 0.42, 0.18, 0.22, 0xf97316);
      return true;
    }

    case 'pf10rurutu': {
      // Deep cobalt Austral Ocean in foreground
      b.box(0, 0, 2.2, 13.4, 0.55, 7.8, 0x1e3a8a);
      b.box(0, 0.5, 2.4, 12.8, 0.15, 7.0, 0x0284c7, { opacity: 0.78 });
      // Dramatic 100 m uplifted ancient coral-limestone MAKATEA cliffs & Ana Ae'o sea cave!
      b.box(-4.2, 0.55, -3.2, 4.4, 6.2, 4.4, 0xd6d3d1); // Left cliff wall
      b.box(4.2, 0.55, -3.2, 4.4, 6.0, 4.4, 0xcbd5e1); // Right cliff wall
      b.box(0.0, 4.45, -3.2, 5.2, 2.3, 4.2, 0xe7e5e4); // Arching cave roof over Ana Ae'o grotto
      b.box(0.0, 0.55, -4.6, 5.2, 4.0, 1.4, 0x1e293b); // Deep shadowed cave interior
      // Hanging limestone stalactites inside Ana Ae'o cavern mouth!
      for (const sx of [-1.4, -0.5, 0.4, 1.3]) {
        b.box(sx, 3.25, -1.6, 0.32, 1.25, 0.32, 0xf5f5f4);
      }
      // Lush green Austral highland plateau capping the uplifted coral cliffs
      b.box(0, 6.75, -3.3, 12.6, 0.85, 4.4, 0x15803d);
      b.box(-3.6, 7.6, -3.4, 3.8, 0.8, 2.8, 0x166534);
      b.box(3.4, 7.6, -3.4, 3.6, 0.75, 2.6, 0x16a34a);
      // Dramatic BREACHING HUMPBACK WHALE & calf surging through white Austral sea spray!
      b.box(1.4, 0.65, 2.8, 3.2, 0.28, 2.8, 0xf8fafc, { opacity: 0.85 }); // Explosive breach splash ring
      b.box(1.2, 1.0, 2.8, 1.7, 2.6, 1.5, 0x1e293b); // Dark slate whale torso surging skyward
      b.box(1.6, 3.6, 2.8, 1.4, 1.55, 1.3, 0x334155); // Head & rostrum
      b.box(1.8, 2.1, 3.5, 1.1, 2.2, 0.22, 0xf8fafc); // Pale pleated belly grooves
      b.box(0.1, 2.5, 2.4, 1.35, 0.42, 0.7, 0xf8fafc); // Iconic long white pectoral fin!
      b.box(2.5, 2.9, 3.2, 1.25, 0.38, 0.65, 0xf8fafc);
      // Swimming humpback calf beside mother
      b.box(-2.4, 0.68, 3.6, 2.0, 0.55, 0.85, 0x334155);
      b.box(-3.6, 0.95, 3.6, 0.45, 0.45, 1.2, 0x1e293b); // Raised tail fluke
      return true;
    }

    // ==========================================
    // 🇸🇨 SEYCHELLES (+8)
    // ==========================================
    case 'sc10navasakti': {
      // Victoria Quincy Street courtyard & red-and-white striped Tamil temple perimeter wall
      b.box(0, 0, 0, 13.4, 0.65, 12.4, 0xe7e5e4);
      b.box(-5.8, 0.65, 0, 0.45, 1.4, 10.6, 0xf8fafc);
      b.box(5.8, 0.65, 0, 0.45, 1.4, 10.6, 0xf8fafc);
      b.box(-5.8, 1.25, 0, 0.5, 0.35, 10.6, 0xdc2626);
      b.box(5.8, 1.25, 0, 0.5, 0.35, 10.6, 0xdc2626);
      // White-pillared mandapa sanctuary hall behind the towering gopuram
      b.box(0, 0.65, -2.4, 7.6, 2.6, 5.2, 0xf8fafc);
      b.box(0, 3.25, -2.4, 8.0, 0.55, 5.6, 0xf59e0b);
      b.box(0, 3.8, -2.6, 2.8, 1.6, 2.8, 0x0284c7); // Inner sanctum vimana dome
      b.box(0, 5.4, -2.6, 1.4, 0.9, 1.4, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Dazzling 5-tiered polychrome Dravidian GOPURAM tower (cerulean, saffron, crimson, emerald, gold!)
      b.box(0, 0.65, 1.9, 6.2, 2.2, 2.8, 0xfef3c7); // Base gateway
      b.box(0, 0.65, 2.1, 1.8, 1.85, 2.9, 0x1c1917); // Open entrance portal
      b.box(0, 1.2, 1.4, 0.65, 0.8, 0.65, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.9 }); // Sanctum lamp
      const tiers: [number, number, number, number, number][] = [
        [2.85, 5.4, 1.15, 2.4, 0x0284c7], // Cerulean tier
        [4.0, 4.6, 1.15, 2.1, 0xf97316], // Saffron tier
        [5.15, 3.8, 1.1, 1.8, 0xdc2626], // Crimson tier
        [6.25, 3.0, 1.05, 1.5, 0x16a34a], // Emerald tier
        [7.3, 2.4, 0.95, 1.25, 0xeab308], // Barrel-vaulted shala crown
      ];
      for (const [ty, tw, th, td, col] of tiers) {
        b.box(0, ty, 1.9, tw, th, td, col);
        // Sculpted polychrome deity niches studded along the front & back
        for (let dx = -tw * 0.36; dx <= tw * 0.37; dx += 0.9) {
          b.box(dx, ty + 0.2, 1.9 + td * 0.52, 0.42, th * 0.68, 0.16, 0xfef08a);
        }
      }
      // Five gleaming golden kalasam finials crowning the gopuram summit!
      for (const kx of [-0.9, -0.45, 0.0, 0.45, 0.9]) {
        b.box(kx, 8.25, 1.9, 0.22, 0.72, 0.22, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Tropical palms framing Quincy Street
      for (const px of [-4.6, 4.6]) {
        b.box(px, 0.65, 4.0, 0.26, 2.9, 0.26, 0x78350f);
        b.box(px, 3.55, 4.0, 1.65, 0.48, 1.65, 0x16a34a);
      }
      return true;
    }

    case 'sc10missionlodge': {
      // Distant shimmering turquoise Mahé west coast far below the cliffside
      b.box(0, 0, 3.4, 13.4, 0.55, 5.2, 0x0284c7);
      b.box(0, 0.5, 3.6, 12.8, 0.14, 4.4, 0x38bdf8, { opacity: 0.75 });
      // Steep emerald cloud-forest granite mountainside of Morne Seychellois
      b.box(0, 0, -2.0, 13.4, 2.8, 6.8, 0x15803d);
      b.box(-1.8, 2.8, -2.4, 9.8, 1.6, 5.6, 0x166534);
      b.box(2.0, 2.8, 0.2, 5.2, 1.4, 3.4, 0x57534e); // Granitic cliff-edge promontory
      // Historic 1875 Venn's Town weathered coral-and-granite school ruins (left terrace)
      b.box(-3.6, 4.4, -1.8, 4.2, 0.35, 3.6, 0xa8a29e);
      b.box(-5.4, 4.75, -1.8, 0.48, 1.65, 3.4, 0x78716c);
      b.box(-1.8, 4.75, -1.8, 0.48, 1.35, 3.4, 0x78716c);
      b.box(-3.6, 4.75, -3.3, 4.0, 1.9, 0.48, 0x57534e);
      b.box(-3.6, 4.75, -0.2, 1.2, 0.85, 0.42, 0x78716c);
      // Iconic white-pillared open-air Queen Elizabeth II Viewing Gazebo at cliff edge!
      b.box(2.2, 4.2, 0.4, 3.8, 0.38, 3.4, 0xe7e5e4);
      for (const [gx, gz] of [
        [0.65, -0.95],
        [3.75, -0.95],
        [0.65, 1.75],
        [3.75, 1.75],
      ]) {
        b.box(gx, 4.58, gz, 0.3, 2.25, 0.3, 0xffffff);
      }
      b.box(2.2, 4.58, 1.85, 3.3, 0.65, 0.16, 0xf8fafc); // Panoramic lookout railing
      b.box(2.2, 6.83, 0.4, 4.4, 0.55, 4.0, 0x475569); // Steep dark-shingled gazebo roof
      b.box(2.2, 7.38, 0.4, 3.0, 0.55, 2.6, 0x334155);
      b.box(2.2, 7.93, 0.4, 1.4, 0.4, 1.2, 0x1e293b);
      // Towering avenue of lush sangdragon trees & floating mist cloud wisps
      for (const [tx, tz] of [
        [-5.2, 0.8],
        [-0.4, -3.8],
        [5.0, -2.8],
      ]) {
        b.box(tx, 4.4, tz, 0.45, 3.0, 0.45, 0x5c3a21);
        b.box(tx, 7.4, tz, 2.3, 1.15, 2.2, 0x22c55e);
      }
      b.box(-3.0, 8.6, -2.5, 4.4, 0.45, 1.6, 0xffffff, { opacity: 0.42 });
      return true;
    }

    case 'sc10intendance': {
      // Sweeping turquoise reef-free southern Indian Ocean & rolling white surf curls
      b.box(0, 0, 2.4, 13.4, 0.55, 7.2, 0x0284c7);
      b.box(0, 0.5, 2.6, 12.8, 0.16, 6.4, 0x06b6d4, { opacity: 0.82 });
      // Curling turquoise wave crests & bright white foam rollers breaking onto shore
      b.box(0, 0.72, 3.8, 10.6, 0.65, 1.25, 0x22d3ee);
      b.box(0, 1.25, 3.5, 10.2, 0.34, 0.75, 0xffffff, { opacity: 0.92 });
      b.box(0, 0.68, 1.4, 11.4, 0.22, 0.95, 0xf8fafc, { opacity: 0.86 });
      // Dazzling powder-white sand crescent backed by takamaka forest hills
      b.box(0, 0, -2.4, 13.4, 0.95, 6.2, 0xfef9c3);
      b.box(0, 0.95, -4.2, 13.0, 1.8, 3.0, 0x15803d);
      // Colossal fluted pink-silver Precambrian granite headlands framing BOTH flanks of the bay!
      for (const [gx, gz, gw, gh, gd, col] of [
        [-4.9, 0.2, 3.2, 3.8, 4.2, 0x94a3b8],
        [-5.4, -1.6, 2.6, 4.8, 3.4, 0xa8a29e],
        [-3.6, 1.5, 1.8, 2.1, 2.2, 0xd6b5a5],
        [4.9, 0.0, 3.2, 4.0, 4.2, 0x94a3b8],
        [5.3, -1.8, 2.5, 4.6, 3.2, 0xd6b5a5],
        [3.6, 1.6, 1.9, 2.3, 2.0, 0xa8a29e],
      ]) {
        b.box(gx, 0.6, gz, gw, gh, gd, col);
        b.box(gx, 0.6 + gh, gz, gw * 0.72, 0.65, gd * 0.72, 0xcbd5e1);
      }
      // Leaning coastal takamaka & coconut trees arching over the sand
      for (const [px, pz] of [
        [-2.2, -2.6],
        [0.4, -2.9],
        [2.6, -2.5],
      ]) {
        b.box(px, 0.95, pz, 0.34, 2.8, 0.34, 0x78350f);
        b.box(px, 3.75, pz + 0.4, 2.2, 0.68, 2.0, 0x16a34a);
      }
      // Nesting hawksbill sea turtle crawling along the sunlit tideline!
      b.box(-0.6, 0.96, 0.1, 0.95, 0.32, 0.78, 0x92400e);
      b.box(-0.6, 1.24, 0.1, 0.62, 0.14, 0.52, 0xd97706);
      b.box(-0.6, 1.0, -0.42, 0.32, 0.22, 0.32, 0x78350f);
      b.box(-1.2, 0.98, 0.0, 0.42, 0.12, 0.26, 0x78350f);
      b.box(0.0, 0.98, 0.0, 0.42, 0.12, 0.26, 0x78350f);
      return true;
    }

    case 'sc10sainteanne': {
      // Glowing shallow turquoise Sainte Anne Marine Park bank
      b.box(0, 0, 0, 13.4, 0.55, 12.4, 0x0284c7);
      b.box(0, 0.52, 0, 12.6, 0.15, 11.6, 0x22d3ee, { opacity: 0.76 });
      // Emerging low-tide coral sandbar & vibrant submerged staghorn coral patches
      b.box(2.4, 0.6, 2.8, 5.4, 0.22, 2.0, 0xfef9c3);
      for (const [cx, cz, col] of [
        [-4.2, 3.4, 0xf97316],
        [-2.4, 4.2, 0xec4899],
        [4.5, -2.8, 0xa855f7],
        [3.6, 4.4, 0xeab308],
      ]) {
        b.box(cx, 0.42, cz, 1.35, 0.38, 1.25, col);
      }
      // Verdant dome-shaped MOYENNE ISLAND (world's smallest national park!)
      b.box(-1.2, 0.55, -1.4, 6.8, 1.35, 6.2, 0xfef3c7); // Ring of coastal beach
      b.box(-1.2, 1.3, -1.5, 5.6, 1.8, 5.0, 0x15803d);
      b.box(-1.2, 3.1, -1.6, 4.2, 1.4, 3.8, 0x166534);
      b.box(-1.2, 4.5, -1.6, 2.4, 0.95, 2.2, 0x22c55e);
      // Brendon Grimshaw's tiny historic wooden chapel & two roaming giant tortoises!
      b.box(-0.6, 1.9, 0.6, 1.5, 1.1, 1.2, 0xfef3c7);
      b.box(-0.6, 3.0, 0.6, 1.75, 0.42, 1.4, 0xb91c1c);
      for (const [tx, tz] of [
        [-2.8, 1.0],
        [0.9, 0.8],
      ]) {
        b.box(tx, 1.92, tz, 0.75, 0.48, 0.62, 0x57534e); // Giant tortoise domed shell
        b.box(tx + 0.45, 2.02, tz, 0.26, 0.24, 0.22, 0x78716c);
      }
      // Classic Seychellois white-and-crimson glass-bottom reef tour boat moored off the sandbar
      b.box(3.4, 0.7, -0.4, 2.8, 0.48, 1.25, 0xffffff);
      b.box(3.4, 0.76, -0.4, 1.4, 0.2, 0.55, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.6 }); // Glass bottom window
      b.box(3.4, 1.18, -0.4, 2.2, 0.18, 1.15, 0xdc2626); // Shade canopy
      b.box(2.5, 1.18, -0.85, 0.14, 0.85, 0.14, 0x94a3b8);
      b.box(4.3, 1.18, 0.05, 0.14, 0.85, 0.14, 0x94a3b8);
      return true;
    }

    case 'sc10ansegeorgette': {
      // Layered bands of deep sapphire, electric-aqua & mint shallows in Praslin's hidden cove
      b.box(0, 0, 2.6, 13.4, 0.55, 6.8, 0x0369a1);
      b.box(0, 0.52, 2.2, 12.6, 0.16, 5.4, 0x06b6d4, { opacity: 0.8 });
      b.box(0, 0.6, 0.8, 9.6, 0.14, 2.4, 0x5eead4, { opacity: 0.85 });
      // Intimate crescent of powdery sugar-white sand
      b.box(0, 0.55, -1.0, 9.4, 0.48, 3.2, 0xffffff);
      // Horseshoe amphitheater of steep emerald granite hills embracing the cove
      b.box(0, 0.55, -4.1, 13.2, 3.6, 3.4, 0x15803d);
      b.box(-4.8, 0.55, -1.0, 3.6, 3.0, 6.0, 0x166534);
      b.box(4.8, 0.55, -1.0, 3.6, 3.2, 6.0, 0x166534);
      b.box(-3.6, 4.15, -4.2, 4.6, 1.7, 2.4, 0x14532d);
      b.box(3.4, 4.15, -4.2, 4.8, 1.9, 2.4, 0x14532d);
      // Smooth rounded pink-silver coastal granite boulders cradling both sides of the beach
      for (const [bx, bz, bw, bh, bd] of [
        [-4.2, 1.8, 2.6, 2.2, 2.4],
        [-3.0, 2.6, 1.7, 1.4, 1.6],
        [4.2, 1.6, 2.8, 2.4, 2.4],
        [2.9, 2.5, 1.6, 1.3, 1.5],
      ]) {
        b.box(bx, 0.55, bz, bw, bh, bd, 0xa8a29e);
        b.box(bx, 0.55 + bh, bz, bw * 0.72, 0.48, bd * 0.72, 0xd6c5b8);
      }
      // Leaning coastal palms framing the intimate cove
      for (const [px, pz] of [
        [-2.6, -2.0],
        [0.0, -2.4],
        [2.6, -2.0],
      ]) {
        b.box(px, 1.0, pz, 0.28, 2.8, 0.28, 0x78350f);
        b.box(px, 3.8, pz + 0.35, 1.85, 0.52, 1.85, 0x22c55e);
      }
      return true;
    }

    case 'sc10stpierre': {
      // Vivid Côte d'Or turquoise coral reef encircling tiny St. Pierre Islet
      b.box(0, 0, 0, 13.4, 0.55, 12.4, 0x0284c7);
      b.box(0, 0.52, 0, 12.6, 0.16, 11.6, 0x22d3ee, { opacity: 0.78 });
      // Underwater fringing coral gardens encircling the granite base
      for (const [cx, cz, col] of [
        [-3.6, 2.8, 0xf97316],
        [3.4, 3.0, 0xec4899],
        [-3.8, -2.4, 0xeab308],
        [3.8, -2.2, 0xa855f7],
      ]) {
        b.box(cx, 0.42, cz, 1.3, 0.36, 1.2, col);
      }
      // Iconic postcard silhouette of ST. PIERRE ISLET: fluted silver-grey & rose granite monolith cluster!
      b.box(0, 0.55, -0.3, 5.4, 1.65, 4.8, 0x78716c);
      b.box(-1.5, 0.55, 0.8, 2.6, 2.6, 2.4, 0x94a3b8);
      b.box(1.6, 0.55, 0.6, 2.8, 2.9, 2.5, 0xa8a29e);
      b.box(0.0, 2.2, -0.5, 4.0, 2.3, 3.5, 0xcbd5e1);
      b.box(-0.6, 4.5, -0.6, 2.4, 1.5, 2.2, 0xd6c5b8); // Rounded weathered granite crown
      b.box(0.9, 4.5, -0.2, 1.8, 1.15, 1.7, 0x94a3b8);
      // Iconic crown of three windswept leaning coconut palms atop the granite dome!
      for (const [px, py, pz, leanX] of [
        [-0.8, 5.9, -0.6, -0.55],
        [0.3, 5.8, -0.4, 0.45],
        [1.1, 5.5, 0.1, 0.65],
      ]) {
        b.box(px, py, pz, 0.28, 1.6, 0.28, 0x78350f);
        b.box(px + leanX * 0.5, py + 1.55, pz, 0.26, 1.5, 0.26, 0x92400e);
        b.box(px + leanX, py + 3.05, pz, 2.1, 0.52, 2.0, 0x16a34a);
        b.box(px + leanX, py + 3.55, pz, 1.2, 0.35, 1.2, 0x22c55e);
      }
      // Sleek white twin-hull sailing catamaran anchored off St. Pierre
      b.box(4.2, 0.72, 3.6, 2.4, 0.36, 0.48, 0xffffff);
      b.box(4.2, 0.72, 4.5, 2.4, 0.36, 0.48, 0xffffff);
      b.box(4.2, 1.05, 4.05, 1.5, 0.28, 1.2, 0xe2e8f0);
      b.box(4.2, 1.33, 4.05, 0.14, 2.6, 0.14, 0x94a3b8);
      b.box(4.7, 2.1, 4.05, 1.05, 1.7, 0.1, 0xf8fafc);
      return true;
    }

    case 'sc10grandanse': {
      // Wild foaming southern La Digue surf outside the granite barrier
      b.box(0, 0, 2.8, 13.4, 0.55, 6.4, 0x0369a1);
      b.box(0, 0.52, 4.4, 12.6, 0.28, 2.2, 0xf8fafc, { opacity: 0.88 }); // Foaming ocean breakers
      // Golden-white Grand Anse & Anse Cocos sandy beach + lush forest backdrop
      b.box(0, 0, -2.2, 13.4, 0.9, 6.6, 0xfef3c7);
      b.box(0, 0.9, -4.4, 13.0, 1.8, 2.6, 0x15803d);
      // Towering monumental rose-pink granite monolith wall enclosing Anse Cocos's natural swimming pool!
      b.box(2.0, 0.55, 1.2, 5.2, 0.3, 4.2, 0x2dd4bf, { emissive: 0x14b8a6, emissiveIntensity: 0.35, opacity: 0.88 }); // Calm glowing emerald-cyan rock pool!
      for (const [bx, bz, bw, bh, bd, col] of [
        [5.0, 1.8, 2.8, 4.4, 3.4, 0xd6a59a],
        [3.0, 3.2, 3.2, 3.6, 2.2, 0xa8a29e],
        [-0.4, 2.2, 2.5, 4.1, 2.8, 0xc99a8e],
        [4.6, -1.2, 3.0, 4.8, 3.0, 0x94a3b8],
        [1.2, -1.8, 2.8, 3.2, 2.4, 0xd6a59a],
      ]) {
        b.box(bx, 0.6, bz, bw, bh, bd, col);
        b.box(bx, 0.6 + bh, bz, bw * 0.72, 0.6, bd * 0.72, 0xe7d5cc);
      }
      // La Digue's iconic parked turquoise beach cruiser bicycle on the palm-shaded sandy path!
      b.box(-4.2, 0.9, 1.2, 0.75, 0.75, 0.16, 0x1e293b); // Rear wheel
      b.box(-2.7, 0.9, 1.2, 0.75, 0.75, 0.16, 0x1e293b); // Front wheel
      b.box(-3.45, 1.38, 1.2, 1.4, 0.24, 0.18, 0x06b6d4); // Bright turquoise frame
      b.box(-2.85, 1.72, 1.2, 0.22, 0.45, 0.65, 0xe2e8f0); // Handlebars
      b.box(-2.55, 1.55, 1.2, 0.38, 0.34, 0.42, 0xd97706); // Woven wicker front basket!
      // Swaying coconut palms shading the bicycle path
      for (const px of [-5.2, -2.0]) {
        b.box(px, 0.9, -2.0, 0.3, 3.1, 0.3, 0x78350f);
        b.box(px, 4.0, -2.0, 1.9, 0.5, 1.9, 0x16a34a);
      }
      return true;
    }

    case 'sc10silhouette': {
      // Shimmering turquoise La Passe reef lagoon & white coral shoreline
      b.box(0, 0, 2.8, 13.4, 0.55, 6.4, 0x0284c7);
      b.box(0, 0.52, 3.0, 12.6, 0.15, 5.6, 0x22d3ee, { opacity: 0.76 });
      b.box(0, 0, -1.8, 13.4, 0.95, 7.2, 0xfef9c3);
      b.box(0, 0.95, -2.6, 12.8, 1.2, 5.8, 0x15803d);
      // Dramatic soaring 740 m twin cloud-wreathed syenite peak of MOUNT DAUBAN!
      b.box(-1.8, 2.15, -3.0, 8.6, 2.4, 4.8, 0x166534);
      b.box(-2.0, 4.55, -3.2, 6.4, 2.4, 3.8, 0x14532d);
      b.box(-2.2, 6.95, -3.4, 4.2, 2.1, 2.8, 0x475569); // Steep dark syenite peak rock
      b.box(-2.2, 9.05, -3.4, 2.2, 1.4, 1.8, 0x15803d);
      b.box(2.4, 4.55, -3.4, 3.4, 2.6, 2.6, 0x166534); // Secondary ridge peak
      // Floating equatorial mist cloud collar wrapping Mount Dauban's upper slopes
      b.box(-2.4, 7.4, -1.8, 5.4, 0.55, 1.6, 0xffffff, { opacity: 0.52 });
      b.box(1.4, 6.8, -2.0, 3.8, 0.48, 1.4, 0xf1f5f9, { opacity: 0.45 });
      // Historic 19th-century white-columned Greek-Revival Dauban Family Mausoleum at La Passe!
      b.box(3.4, 0.95, 0.8, 3.8, 0.42, 3.2, 0xd6d3d1); // Stepped stone plinth
      b.box(3.4, 1.37, 0.8, 3.0, 1.9, 2.4, 0xf8fafc); // Inner chamber
      for (const cx of [2.1, 2.95, 3.85, 4.7]) {
        b.box(cx, 1.37, 2.15, 0.24, 1.95, 0.24, 0xffffff); // Classical white front columns
      }
      b.box(3.4, 3.32, 0.9, 3.6, 0.35, 3.0, 0xe2e8f0); // Entablature
      b.box(3.4, 3.67, 0.9, 2.8, 0.45, 2.6, 0xf8fafc); // Greek-Revival pediment
      b.box(3.4, 4.12, 0.9, 1.4, 0.38, 2.4, 0xffffff);
      // Coastal palms along La Passe beach
      for (const px of [-4.6, -1.2, 5.6]) {
        b.box(px, 0.95, 0.6, 0.28, 2.7, 0.28, 0x78350f);
        b.box(px, 3.65, 0.6, 1.7, 0.45, 1.7, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇲🇺 MAURITIUS (+8)
    // ==========================================
    case 'mu10aapravasi': {
      // Port Louis historic harbor basin & dark basalt stone quay
      b.box(0, 0, 4.0, 13.4, 0.55, 4.0, 0x0369a1);
      b.box(0, 0.5, 4.2, 12.8, 0.14, 3.2, 0x0ea5e9, { opacity: 0.72 });
      b.box(0, 0, -1.6, 13.4, 1.75, 7.6, 0x44403c); // Raised dark-basalt depot terrace
      // Iconic 14 historic dark volcanic-basalt landing steps ascending from the harbor!
      for (let s = 0; s < 6; s++) {
        b.box(0, 0.55 + s * 0.22, 3.1 - s * 0.32, 4.2, 0.24, 0.42, s % 2 === 0 ? 0x57534e : 0x78716c);
      }
      // Solemn 1849 cut-basalt colonial entrance archway & inscription lintel
      b.box(-2.2, 1.75, 0.9, 1.4, 3.2, 1.3, 0x292524);
      b.box(2.2, 1.75, 0.9, 1.4, 3.2, 1.3, 0x292524);
      b.box(0.0, 4.1, 0.9, 5.8, 1.15, 1.4, 0x44403c); // Arch header
      b.box(0.0, 5.25, 0.9, 6.2, 0.35, 1.6, 0xd6d3d1); // Pale stone cornice
      b.box(0.0, 4.45, 1.62, 2.8, 0.45, 0.1, 0xfef3c7); // Historic 1849 stone lintel plaque
      // Flanking dark-basalt colonial depot & hospital wings with terracotta roofs
      for (const wx of [-4.6, 4.6]) {
        b.box(wx, 1.75, -1.6, 3.6, 2.5, 4.4, 0x44403c);
        b.box(wx, 4.25, -1.6, 3.9, 0.55, 4.7, 0xb91c1c); // Terracotta tiled roof
        b.box(wx, 4.8, -1.6, 2.8, 0.45, 3.2, 0x991b1b);
        b.box(wx, 2.35, 0.64, 1.4, 1.15, 0.14, 0x1c1917); // Arched window opening
      }
      // Inner heritage memorial courtyard & shade trees
      b.box(0, 1.78, -2.4, 5.2, 0.14, 4.2, 0xd6d3d1);
      for (const px of [-2.2, 2.2]) {
        b.box(px, 1.85, -3.6, 0.35, 2.4, 0.35, 0x5c3a21);
        b.box(px, 4.25, -3.6, 1.9, 0.95, 1.9, 0x15803d);
      }
      return true;
    }

    case 'mu10blackriver': {
      // Deep emerald volcanic amphitheater floor of Black River Gorges
      b.box(0, 0, 0, 13.4, 0.65, 12.4, 0x14532d);
      b.box(-1.6, 0.62, 2.4, 5.4, 0.18, 4.4, 0x0d9488, { opacity: 0.82 }); // Misty plunge river
      // Sweeping dark-basalt gorge walls blanketed in native ebony rainforest
      b.box(-3.6, 0.65, -2.8, 6.2, 6.2, 5.6, 0x292524);
      b.box(-3.8, 6.85, -3.0, 6.0, 1.3, 5.2, 0x15803d);
      b.box(3.4, 0.65, -3.2, 6.4, 5.2, 5.0, 0x166534);
      b.box(4.6, 0.65, 1.2, 4.0, 4.4, 5.4, 0x14532d);
      // Iconic twin silver-white ribbons of ALEXANDRA FALLS cascading down sheer cliffs!
      b.box(-2.4, 0.72, 0.1, 0.95, 6.1, 0.42, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.9 });
      b.box(-4.0, 0.72, 0.1, 0.68, 6.1, 0.38, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.4, opacity: 0.88 });
      b.box(-3.1, 0.78, 0.5, 3.2, 0.45, 1.6, 0xffffff, { opacity: 0.78 }); // Plunge mist cloud
      // Cantilevered wooden Plaine Champagne panoramic viewing deck on the right rim!
      b.box(3.8, 5.05, 1.8, 3.4, 0.32, 3.0, 0x92400e);
      b.box(2.2, 5.37, 1.8, 0.16, 0.72, 2.9, 0xd97706); // Outlook railing
      b.box(3.8, 5.37, 3.25, 3.3, 0.72, 0.16, 0xd97706);
      // Rare endemic Mauritian pink pigeon perched on the overlook rail!
      b.box(2.25, 6.1, 2.2, 0.42, 0.38, 0.55, 0xf9a8d4);
      b.box(2.25, 6.38, 1.98, 0.24, 0.24, 0.24, 0xfce7f3);
      // Endemic ebony & tambalacoque canopy clusters
      for (const [tx, ty, tz] of [
        [-5.2, 8.1, -3.8],
        [-1.8, 8.1, -3.5],
        [4.8, 5.8, -2.4],
      ]) {
        b.box(tx, ty, tz, 2.2, 1.1, 2.2, 0x22c55e);
      }
      return true;
    }

    case 'mu10tamarindfalls': {
      // Lush green highland canyon floor & luminous jade plunge pools
      b.box(0, 0, 0, 13.4, 0.65, 12.4, 0x15803d);
      b.box(1.4, 0.62, 3.8, 5.6, 0.18, 3.8, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.3, opacity: 0.86 });
      // Dramatic multi-stepped basalt waterfall staircase (Sept Cascades!)
      const steps: [number, number, number, number, number, number][] = [
        [-3.0, -3.8, 6.8, 6.4, 3.6, 0x292524], // Top plateau rim
        [-1.8, -1.6, 6.2, 4.6, 2.6, 0x44403c], // Upper terrace
        [-0.4, 0.4, 5.8, 3.0, 2.4, 0x57534e], // Mid cascade terrace
        [0.8, 2.2, 5.4, 1.5, 2.0, 0x44403c], // Lower cascade lip
      ];
      for (const [sx, sz, sw, sh, sd, col] of steps) {
        b.box(sx, 0.65, sz, sw, sh, sd, col);
        b.box(sx - sw * 0.34, 0.65 + sh, sz, sw * 0.32, 0.65, sd * 0.9, 0x16a34a); // Fern-draped rock shoulder
      }
      // Sequential jade pools & foaming white-cyan waterfalls spilling down every tier!
      b.box(-2.4, 7.05, -2.2, 2.2, 0.18, 1.4, 0x2dd4bf);
      b.box(-2.2, 5.25, -1.7, 1.9, 1.9, 0.45, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.9 });
      b.box(-1.2, 5.22, -0.5, 2.4, 0.18, 1.4, 0x2dd4bf);
      b.box(-0.9, 3.65, 0.1, 2.1, 1.7, 0.45, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.9 });
      b.box(0.2, 3.62, 1.2, 2.6, 0.18, 1.4, 0x2dd4bf);
      b.box(0.6, 2.15, 1.8, 2.2, 1.6, 0.45, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.9 });
      b.box(1.4, 0.75, 3.1, 2.3, 1.45, 0.48, 0xffffff, { emissive: 0x38bdf8, emissiveIntensity: 0.4, opacity: 0.92 });
      // Steep green canyon flank on right + soaring white-tailed tropicbird overhead!
      b.box(4.8, 0.65, -2.0, 3.6, 5.2, 7.2, 0x166534);
      b.box(1.6, 8.2, 0.4, 1.6, 0.16, 0.45, 0xffffff); // Tropicbird wings
      b.box(1.6, 8.2, 1.2, 0.14, 0.14, 1.2, 0xf8fafc); // Long tail streamers
      return true;
    }

    case 'mu10pieterboth': {
      // Lush green Moka Range sugarcane valley floor
      b.box(0, 0, 0, 13.4, 0.65, 12.4, 0x4d7c0f);
      b.box(-3.6, 0.65, 3.4, 4.6, 0.25, 3.6, 0x65a30d); // Sugarcane field strips
      b.box(3.6, 0.65, 3.4, 4.6, 0.25, 3.6, 0x84cc16);
      // Sweeping razor-ridged Moka volcanic base & steep dark-basalt pinnacle!
      b.box(0, 0.65, -0.8, 9.8, 2.0, 8.2, 0x15803d);
      b.box(-0.2, 2.65, -0.9, 7.2, 2.1, 5.8, 0x166534);
      b.box(-0.2, 4.75, -1.0, 4.8, 2.0, 4.0, 0x3f6212);
      b.box(0, 6.75, -1.0, 2.9, 1.9, 2.6, 0x475569); // Steep bare basalt spire
      b.box(0, 8.65, -1.0, 1.5, 1.4, 1.5, 0x334155); // Razor-narrow rocky neck!
      // THE ICONIC BALANCING SPHERICAL SUMMIT BOULDER of Pieter Both (820 m)!
      b.box(0, 10.05, -1.0, 2.5, 1.6, 2.4, 0x64748b);
      b.box(0, 11.65, -1.0, 1.9, 0.55, 1.8, 0x94a3b8);
      b.box(0, 9.8, -1.0, 1.8, 0.35, 1.8, 0x475569);
      // Flanking sharp ridge spurs & drifting highland clouds
      b.box(-4.2, 2.65, -2.0, 2.8, 2.8, 3.2, 0x14532d);
      b.box(4.2, 2.65, -1.6, 2.8, 2.4, 3.0, 0x14532d);
      b.box(2.8, 8.4, 0.6, 3.6, 0.48, 1.4, 0xffffff, { opacity: 0.48 });
      b.box(-3.2, 7.6, -2.6, 3.2, 0.45, 1.3, 0xf1f5f9, { opacity: 0.42 });
      return true;
    }

    case 'mu10grisgris': {
      // Wild reef-free deep-cobalt Southern Indian Ocean rollers
      b.box(0, 0, 2.6, 13.4, 0.55, 6.8, 0x1e3a8a);
      b.box(0, 0.5, 3.4, 12.8, 0.22, 4.8, 0x0369a1, { opacity: 0.85 });
      // Explosive white surf plumes crashing against the southern volcanic cliffs!
      for (const [fx, fz, fh] of [
        [-3.4, 1.5, 1.8],
        [-0.4, 1.8, 2.4],
        [2.6, 1.4, 1.9],
        [4.8, 2.0, 1.5],
      ]) {
        b.box(fx, 0.65, fz, 2.2, fh, 1.5, 0xf8fafc, { opacity: 0.86 });
        b.box(fx, 0.65 + fh, fz - 0.15, 1.2, 0.65, 0.9, 0xffffff, { opacity: 0.72 });
      }
      // Jagged jet-black columnar basalt headland cliffs of Gris Gris & La Roche Qui Pleure!
      b.box(-2.8, 0.55, -2.2, 7.4, 4.4, 5.8, 0x1c1917);
      b.box(3.8, 0.55, -2.6, 5.2, 3.8, 5.0, 0x292524);
      // Iconic sculpted promontory of LA ROCHE QUI PLEURE ("The Weeping Rock") with streaming water tears
      b.box(-1.2, 0.55, 0.8, 3.2, 3.6, 2.4, 0x0f172a);
      for (const tx of [-2.0, -1.2, -0.4]) {
        b.box(tx, 1.0, 2.05, 0.24, 2.7, 0.14, 0xe0f2fe, { opacity: 0.88 }); // Continuous streaming white wave tears!
      }
      // Vibrant emerald coastal grass meadow, windswept filao trees & clifftop gazebo
      b.box(-2.8, 4.95, -2.3, 7.2, 0.55, 5.4, 0x16a34a);
      b.box(3.8, 4.35, -2.6, 5.0, 0.5, 4.6, 0x15803d);
      b.box(3.6, 4.85, -2.2, 2.4, 1.5, 2.2, 0xfef3c7); // Clifftop lookout pavilion
      b.box(3.6, 6.35, -2.2, 2.8, 0.55, 2.6, 0xb91c1c);
      for (const [px, pz] of [
        [-5.2, -3.2],
        [-3.2, -3.6],
      ]) {
        b.box(px, 5.5, pz, 0.3, 2.5, 0.3, 0x5c3a21);
        b.box(px + 0.35, 7.8, pz, 2.0, 0.9, 1.7, 0x166534); // Windswept casuarina foliage
      }
      return true;
    }

    case 'mu10bluebay': {
      // Dazzling layered bands of neon-cyan, turquoise & deep sapphire Blue Bay Marine Park!
      b.box(0, 0, 0, 13.4, 0.55, 12.4, 0x0369a1);
      b.box(0, 0.52, 0.4, 12.6, 0.14, 10.6, 0x06b6d4, { opacity: 0.72 });
      b.box(0, 0.58, -2.0, 12.4, 0.12, 4.6, 0x22d3ee, { opacity: 0.78 });
      // White coral beach & feathery filao (casuarina) grove along the northern shore
      b.box(0, 0.55, -4.4, 13.2, 0.55, 3.2, 0xfef9c3);
      for (const px of [-4.6, -1.4, 2.0, 5.0]) {
        b.box(px, 1.1, -4.8, 0.28, 3.0, 0.28, 0x5c3a21);
        b.box(px, 4.0, -4.8, 2.1, 1.25, 1.9, 0x15803d);
      }
      // Colossal 1,000-YEAR-OLD GIANT BRAIN CORAL dome glowing beneath crystal-clear waters!
      b.box(-1.8, 0.45, 1.6, 3.8, 1.35, 3.6, 0xd97706);
      b.box(-1.8, 1.8, 1.6, 2.8, 0.55, 2.6, 0xf59e0b);
      b.box(-1.8, 1.15, 1.6, 3.95, 0.22, 0.5, 0xfef08a); // Sculpted brain coral ridges
      b.box(-1.8, 1.15, 1.6, 0.5, 0.22, 3.75, 0xfef08a);
      // Surrounding purple table corals, pink staghorn & yellow parrotfish
      for (const [cx, cz, col] of [
        [-4.8, 3.6, 0xa855f7],
        [2.6, 3.8, 0xec4899],
        [4.5, 1.6, 0x14b8a6],
        [-4.6, -0.4, 0xf97316],
      ]) {
        b.box(cx, 0.5, cz, 1.6, 0.55, 1.5, col);
      }
      // Classic Mauritian white-and-blue glass-bottom reef viewing boat gliding overhead!
      b.box(2.4, 0.72, -0.2, 3.4, 0.52, 1.45, 0xffffff);
      b.box(2.4, 0.85, -0.2, 3.5, 0.2, 1.5, 0x0284c7);
      b.box(2.4, 0.78, -0.2, 1.6, 0.22, 0.65, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.65 }); // Viewing glass panel
      b.box(2.4, 1.85, -0.2, 2.4, 0.16, 1.3, 0x0284c7); // Blue sun canopy
      b.box(1.4, 1.22, -0.75, 0.12, 0.65, 0.12, 0x94a3b8);
      b.box(3.4, 1.22, 0.35, 0.12, 0.65, 0.12, 0x94a3b8);
      return true;
    }

    case 'mu10citadelle': {
      // Terraced green volcanic hilltop of Petite Montagne overlooking Port Louis
      b.box(0, 0, 0, 13.4, 1.25, 12.4, 0x15803d);
      b.box(0, 1.25, 0, 11.4, 1.15, 10.2, 0x166534);
      // Imposing 1835 rectangular black-basalt fortress of FORT ADELAIDE (LA CITADELLE)!
      b.box(0, 2.4, 0, 9.6, 3.2, 7.6, 0x292524);
      b.box(0, 2.45, 0, 6.8, 2.2, 4.8, 0xd6d3d1); // Open central cobbled parade courtyard
      // Graceful recessed cream-framed Moorish horseshoe-arched vaulted casemates!
      for (const ax of [-3.2, -1.6, 0.0, 1.6, 3.2]) {
        b.box(ax, 2.6, 3.84, 1.05, 1.85, 0.16, 0xd6d3d1);
        b.box(ax, 2.6, 3.92, 0.72, 1.5, 0.12, 0x0f172a);
        b.box(ax, 2.6, -3.84, 1.05, 1.85, 0.16, 0xd6d3d1);
        b.box(ax, 2.6, -3.92, 0.72, 1.5, 0.12, 0x0f172a);
      }
      // Crenellated dark-basalt battlements & four stout corner watch-bastions
      b.corners(4.4, 5.6, 1.55, 1.15, 1.55, 0x1c1917);
      for (let cx = -3.2; cx <= 3.2; cx += 1.6) {
        b.box(cx, 5.6, 3.6, 0.85, 0.6, 0.45, 0x44403c);
        b.box(cx, 5.6, -3.6, 0.85, 0.6, 0.45, 0x44403c);
      }
      // Restored 19th-century black iron parapet cannons
      for (const kx of [-2.4, 2.4]) {
        b.box(kx, 5.6, 3.0, 0.45, 0.35, 1.35, 0x0f172a);
      }
      // Tall white flagstaff flying the iconic 4-stripe Mauritian flag (red, blue, yellow, green)!
      b.box(4.4, 6.75, 3.6, 0.16, 3.2, 0.16, 0xf8fafc);
      b.box(5.2, 9.65, 3.6, 1.5, 0.25, 0.1, 0xdc2626); // Red
      b.box(5.2, 9.4, 3.6, 1.5, 0.25, 0.1, 0x1d4ed8); // Blue
      b.box(5.2, 9.15, 3.6, 1.5, 0.25, 0.1, 0xfacc15); // Yellow
      b.box(5.2, 8.9, 3.6, 1.5, 0.25, 0.1, 0x16a34a); // Green
      return true;
    }

    case 'mu10rodrigues': {
      // Vast luminous turquoise Rodrigues coral lagoon (twice the island's area!)
      b.box(0, 0, 1.4, 13.4, 0.55, 9.4, 0x0284c7);
      b.box(0, 0.52, 1.8, 12.6, 0.15, 8.2, 0x22d3ee, { opacity: 0.78 });
      // Secluded golden-sand horseshoe cove of TROU D'ARGENT tucked between steep volcanic cliffs!
      b.box(0, 0.55, -2.8, 7.6, 0.5, 3.4, 0xfde68a);
      // Dramatic twin rust-ochre & emerald volcanic headlands pinching around the hidden cove
      b.box(-4.6, 0.55, -2.0, 4.2, 4.2, 6.2, 0x9a3412);
      b.box(-4.8, 4.75, -2.2, 3.6, 1.15, 5.4, 0x15803d);
      b.box(4.6, 0.55, -2.0, 4.2, 4.6, 6.2, 0xb45309);
      b.box(4.8, 5.15, -2.2, 3.6, 1.2, 5.4, 0x166534);
      b.box(0, 0.55, -4.8, 6.4, 3.0, 2.4, 0x15803d); // Back cliff ridge
      // Two traditional wooden Rodriguan fishing pirogues with crisp triangular white sails!
      for (const [bx, bz, hullCol] of [
        [-1.4, 2.8, 0xdc2626],
        [2.6, 3.8, 0x2563eb],
      ]) {
        b.box(bx, 0.68, bz, 2.4, 0.36, 0.68, hullCol);
        b.box(bx, 1.04, bz, 0.14, 2.6, 0.14, 0x78350f);
        b.box(bx + 0.5, 1.85, bz, 1.25, 1.75, 0.1, 0xffffff); // Crisp triangular sail
      }
      // Coastal windswept palms & shallow outer reef sandbar
      b.box(0, 0.58, 5.2, 11.4, 0.16, 0.9, 0xe0f2fe, { opacity: 0.82 });
      for (const px of [-2.4, 2.4]) {
        b.box(px, 1.05, -3.4, 0.26, 2.4, 0.26, 0x78350f);
        b.box(px, 3.45, -3.4, 1.6, 0.45, 1.6, 0x16a34a);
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
