import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 6 — Oman (+8), Taiwan (+8), Georgia (+8) & Uzbekistan (+8) = 32 models
export function buildDeepStep6SilkRoadAsiaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇴🇲 OMAN (+8)
    // ==========================================
    case 'om6jebelshams': {
      // Deep Wadi Ghul abyss floor far below the 1,000 m cliffs
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x78350f);
      // Thin emerald seasonal wadi stream threading along canyon bottom
      b.box(0.2, 0.45, 0.4, 2.2, 0.14, 10.6, 0x0f766e, { opacity: 0.85 });

      const ochreDark = 0x92400e;
      const ochreMid = 0xb45309;
      const sandstone = 0xd97706;
      const limestone = 0xe7c89c;

      // Towering LEFT terraced limestone cliff massif (Wadi Ghul west wall)
      b.box(-4.2, 0.5, 0, 4.2, 2.0, 10.8, ochreDark);
      b.box(-4.4, 2.5, -0.2, 3.8, 1.8, 10.2, ochreMid);
      b.box(-4.6, 4.3, -0.4, 3.4, 1.6, 9.6, sandstone);
      b.box(-4.7, 5.9, -0.5, 3.0, 1.0, 8.8, limestone);

      // Towering RIGHT terraced massif rising to 3,009 m Jebel Shams peak!
      b.box(4.2, 0.5, -0.2, 4.2, 2.2, 10.6, ochreDark);
      b.box(4.4, 2.7, -0.4, 3.8, 1.9, 10.0, ochreMid);
      b.box(4.6, 4.6, -0.6, 3.4, 1.8, 9.2, sandstone);
      b.box(4.7, 6.4, -1.2, 2.8, 1.5, 6.8, limestone);
      b.box(4.8, 7.9, -1.8, 1.8, 1.1, 4.2, 0xf3e5ab); // sunlit summit crown

      // Rear canyon headwall closing the dramatic amphitheater
      b.box(0, 0.5, -4.4, 6.4, 4.2, 2.8, ochreMid);
      b.box(0, 4.7, -4.6, 5.8, 1.8, 2.2, sandstone);

      // Iconic BALCONY WALK cliffside ledge & abandoned stone village of Sap Bani Khamis!
      b.box(-2.2, 3.4, 0.4, 1.1, 0.35, 7.8, limestone);
      for (const vz of [-2.4, -1.0, 0.6]) {
        b.box(-2.25, 3.75, vz, 0.78, 0.62, 0.85, 0xd6c7b2);
        b.box(-2.25, 4.37, vz, 0.84, 0.14, 0.9, 0x92400e);
      }
      // Small canyon viewpoint rail & glowing Arabian sunrise orb over the rim
      b.box(2.75, 6.4, 2.6, 0.14, 0.48, 2.0, 0x5c3a21);
      b.box(0.0, 7.4, -5.0, 1.35, 1.35, 0.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.1 });
      return true;
    }

    case 'om6bimmah': {
      // Coastal limestone desert plain surrounding the collapsed karst crater
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd6c7b2);
      // Luminous TURQUOISE-EMERALD SINKHOLE POOL deep inside the crater bowl!
      b.box(0, 0.42, 0.2, 7.6, 0.35, 6.8, 0x0891b2, { opacity: 0.92 });
      b.box(0, 0.65, 0.2, 5.8, 0.2, 5.0, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.25, opacity: 0.88 });
      b.box(0.3, 0.78, 0.4, 3.6, 0.14, 3.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35, opacity: 0.82 });

      // Honey-gold stratified KARST LIMESTONE RIM encircling the sinkhole with dramatic overhang!
      const rimDark = 0xb89f7d;
      const rimMid = 0xd6be98;
      const rimTop = 0xe8d5b5;

      // Rear curving cliff rim (tallest)
      b.box(0, 0.55, -4.1, 12.0, 2.5, 3.2, rimDark);
      b.box(0, 3.05, -3.7, 11.4, 1.15, 3.6, rimMid); // natural karst overhang!
      b.box(0, 4.2, -3.9, 11.0, 0.45, 3.2, rimTop);
      // Left & right crater walls framing the glowing water
      b.box(-4.6, 0.55, 0.4, 3.2, 2.5, 6.4, rimMid);
      b.box(-4.4, 3.05, 0.4, 3.4, 1.1, 6.2, rimTop);
      b.box(4.6, 0.55, 0.4, 3.2, 2.5, 6.4, rimMid);
      b.box(4.4, 3.05, 0.4, 3.4, 1.1, 6.2, rimTop);
      // Lower front lip so user sees straight into the turquoise water bowl
      b.box(-3.4, 0.55, 4.4, 5.2, 1.35, 2.2, rimDark);
      b.box(3.4, 0.55, 4.4, 5.2, 1.35, 2.2, rimDark);
      b.box(0, 0.55, 4.9, 2.8, 0.85, 1.4, rimMid);

      // Iconic CONCRETE STAIRWAY descending from the left karst rim right to the emerald edge!
      for (let s = 0; s < 6; s++) {
        b.box(-3.2 + s * 0.42, 3.45 - s * 0.46, 1.4 + s * 0.35, 1.15, 0.38, 0.72, 0xe2e8f0);
      }

      // Coastal desert date palms and wooden gazebo atop the sinkhole park rim
      for (const [px, pz] of [
        [-4.5, -3.6],
        [4.5, -3.8],
        [4.6, 2.4],
      ] as [number, number][]) {
        b.box(px, 4.2, pz, 0.26, 2.1, 0.26, 0x78350f);
        b.box(px, 6.3, pz, 1.65, 0.32, 1.65, 0x15803d);
        b.box(px, 6.62, pz, 0.95, 0.28, 0.95, 0x22c55e);
      }
      return true;
    }

    case 'om6wadibanikhalid': {
      // Warm white-and-ochre Hajar gorge bed plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd6c7b2);

      // Chain of glowing EMERALD-JADE OASIS SWIMMING POOLS winding through the center!
      b.box(0, 0.44, 0.4, 5.4, 0.26, 10.6, 0x059669, { opacity: 0.92 });
      b.box(0.2, 0.58, 1.6, 4.2, 0.16, 6.8, 0x10b981, { opacity: 0.88 });
      b.box(-0.2, 0.68, -2.6, 3.4, 0.14, 3.2, 0x14b8a6, { opacity: 0.85 });

      // Water-polished WHITE LIMESTONE BOULDERS & flanking tan desert canyon walls
      const rockPale = 0xf1f5f9;
      const canyonWall = 0xc2956b;
      const canyonTop = 0xd9b38c;
      b.box(-4.6, 0.55, -0.4, 3.4, 3.6, 10.2, canyonWall);
      b.box(-4.8, 4.15, -0.8, 2.8, 1.8, 9.2, canyonTop);
      b.box(4.6, 0.55, -0.4, 3.4, 3.2, 10.2, canyonWall);
      b.box(4.8, 3.75, -0.8, 2.8, 1.6, 9.2, canyonTop);
      // Smooth sun-bleached white limestone boulders along the emerald shoreline
      for (const [bx, bz, bw, bh] of [
        [-2.5, 2.6, 1.5, 1.1],
        [2.6, 1.8, 1.6, 1.25],
        [-2.4, -2.2, 1.7, 1.35],
        [2.5, -2.8, 1.5, 1.15],
      ] as [number, number, number, number][]) {
        b.box(bx, 0.55, bz, bw, bh, bw * 0.9, rockPale);
        b.box(bx, 0.55 + bh, bz, bw * 0.65, 0.35, bw * 0.6, 0xe2e8f0);
      }

      // Iconic WHITE ARCHED OMANI FOOTBRIDGE spanning the turquoise main lagoon!
      b.box(-2.4, 0.65, 0.0, 0.75, 1.1, 1.2, 0xf8fafc);
      b.box(2.4, 0.65, 0.0, 0.75, 1.1, 1.2, 0xf8fafc);
      b.box(0, 1.75, 0.0, 5.5, 0.32, 1.15, 0xffffff);
      b.box(0, 2.07, 0.5, 5.3, 0.32, 0.12, 0xe2e8f0);
      b.box(0, 2.07, -0.5, 5.3, 0.32, 0.12, 0xe2e8f0);

      // LUSH GROVE OF OMANI DATE PALMS shading the jade pools!
      for (const [px, py, pz] of [
        [-3.2, 0.85, 3.6],
        [3.1, 0.85, 3.8],
        [-3.0, 1.0, -3.8],
        [3.1, 1.0, -4.0],
      ] as [number, number, number][]) {
        b.box(px, py, pz, 0.28, 2.6, 0.28, 0x78350f);
        b.box(px, py + 2.6, pz, 2.1, 0.32, 0.65, 0x15803d);
        b.box(px, py + 2.6, pz, 0.65, 0.32, 2.1, 0x16a34a);
        b.box(px, py + 2.92, pz, 1.1, 0.28, 1.1, 0x22c55e);
      }
      return true;
    }

    case 'om6bahlafort': {
      // Sun-baked Bahla oasis earth plinth with emerald date-palm border
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xc2956b);
      b.box(0, 0.55, 0, 11.6, 0.45, 10.2, 0xb08257);

      // MONUMENTAL SAROOJ MUDBRICK FORTRESS OF BAHLA (UNESCO)!
      const adobe = 0xd4a373;
      const adobeLight = 0xe5c39c;
      const adobeDark = 0xb5835a;

      // Stepped terraced outer adobe citadel curtain walls
      b.box(0, 1.0, 0.2, 8.8, 2.1, 7.2, adobe);
      // Iconic Omani triangular crenellations along the front & side ramparts
      for (const cx of [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6]) {
        b.box(cx, 3.1, 3.7, 0.55, 0.45, 0.35, adobeLight);
      }
      // Arched recessed wooden fortress gateway
      b.box(0, 1.0, 3.85, 1.65, 1.65, 0.35, 0x5c3a21);
      b.box(0, 2.65, 3.85, 2.1, 0.45, 0.45, adobeDark);

      // Upper inner mudbrick palace citadel & courtyard arcades
      b.box(0.4, 3.1, -0.8, 6.2, 1.9, 4.6, adobeLight);
      for (const wx of [-1.8, -0.4, 1.0, 2.4]) {
        b.box(wx, 3.65, 1.52, 0.48, 0.72, 0.14, 0x292524);
      }

      // SOARING 50 m AL-QASABAH CIRCULAR WATCHTOWER (left-rear dominant bastion!)
      b.box(-2.8, 1.0, -1.8, 3.0, 5.8, 3.0, adobeDark);
      b.box(-2.8, 6.8, -1.8, 3.2, 0.55, 3.2, adobeLight);
      for (const [dx, dz] of [
        [-1.3, 1.3],
        [1.3, 1.3],
        [-1.3, -1.3],
        [1.3, -1.3],
        [0, 1.3],
        [0, -1.3],
      ] as [number, number][]) {
        b.box(-2.8 + dx, 7.35, -1.8 + dz, 0.48, 0.42, 0.48, adobe);
      }

      // Corner circular artillery & wind-catcher bastions
      b.box(3.8, 1.0, 3.0, 2.1, 3.8, 2.1, adobeDark);
      b.box(3.8, 4.8, 3.0, 2.25, 0.4, 2.25, adobeLight);
      b.box(-3.9, 1.0, 3.0, 2.0, 3.5, 2.0, adobeDark);
      b.box(3.6, 1.0, -2.6, 2.2, 4.6, 2.2, adobe);
      b.box(3.6, 5.6, -2.6, 2.35, 0.45, 2.35, adobeLight);

      // Lush Bahla oasis date palms fringing the mudbrick fortress base
      for (const [px, pz] of [
        [-5.2, 4.4],
        [5.2, 4.2],
        [5.3, -4.0],
        [-5.1, -4.1],
      ] as [number, number][]) {
        b.box(px, 0.55, pz, 0.26, 2.1, 0.26, 0x78350f);
        b.box(px, 2.65, pz, 1.55, 0.35, 1.55, 0x15803d);
      }
      return true;
    }

    case 'om6rasaljinz': {
      // Deep moonlit Arabian Sea plinth (front half)
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0f172a);
      b.box(0, 0.42, 2.6, 12.4, 0.18, 6.2, 0x0369a1, { opacity: 0.9 });
      // Frothy silver moonlit surf washing onto the nesting cove
      b.box(0, 0.54, 0.4, 11.6, 0.14, 1.0, 0xe0f2fe, { opacity: 0.85 });

      // Warm golden-amber crescent TURTLE NESTING BEACH curving across center & rear
      b.box(0, 0.5, -2.2, 12.2, 0.42, 6.6, 0xe9c46a);
      b.box(0, 0.85, -3.4, 11.6, 0.24, 3.4, 0xfde68a);

      // Dramatic weathered coastal limestone headlands guarding both ends of Ras al Jinz cove!
      b.box(-4.8, 0.5, -3.2, 3.2, 3.4, 4.8, 0xa89276);
      b.box(-4.9, 3.9, -3.4, 2.4, 1.4, 3.6, 0xc2aa8e);
      b.box(4.8, 0.5, -3.2, 3.2, 3.8, 4.8, 0x9c866a);
      b.box(4.9, 4.3, -3.4, 2.3, 1.5, 3.5, 0xc2aa8e);

      // THREE HANDCRAFTED ENDANGERED GREEN SEA TURTLES & nesting sand craters!
      const shell = 0x166534;
      const shellLight = 0x22c55e;
      const flipper = 0x4d7c0f;
      // Large nesting mother green turtle on upper beach
      b.box(-1.2, 1.05, -2.6, 1.5, 0.36, 1.85, shell);
      b.box(-1.2, 1.38, -2.6, 1.05, 0.2, 1.3, shellLight);
      b.box(-1.2, 1.05, -3.65, 0.42, 0.28, 0.48, flipper); // head
      b.box(-2.15, 1.04, -2.9, 0.65, 0.14, 0.42, flipper); // left flipper
      b.box(-0.25, 1.04, -2.9, 0.65, 0.14, 0.42, flipper); // right flipper

      // Second adult green turtle gliding up from the surf
      b.box(1.8, 0.88, -0.4, 1.3, 0.32, 1.6, shell);
      b.box(1.8, 1.18, -0.4, 0.9, 0.18, 1.1, shellLight);
      b.box(1.8, 0.88, -1.35, 0.36, 0.24, 0.42, flipper);
      b.box(1.0, 0.88, -0.6, 0.55, 0.12, 0.36, flipper);
      b.box(2.6, 0.88, -0.6, 0.55, 0.12, 0.36, flipper);

      // Tiny baby hatchlings scrambling toward the moonlit Arabian Sea!
      for (const [hx, hz] of [
        [-2.2, 0.6],
        [-1.3, 1.2],
        [-0.4, 0.8],
        [0.4, 1.4],
      ] as [number, number][]) {
        b.box(hx, 0.68, hz, 0.32, 0.14, 0.38, 0x15803d);
      }

      // Luminous Arabian crescent moon orb reflected gently on the sea
      b.box(0.0, 6.2, -5.0, 1.25, 1.25, 0.25, 0xfef9c3, { emissive: 0xfde047, emissiveIntensity: 1.05 });
      b.box(0.0, 0.62, 3.4, 1.6, 0.08, 3.6, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.4, opacity: 0.5 });
      return true;
    }

    case 'om6musandam': {
      // Deep glassy sapphire Strait of Hormuz fjord water plinth
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0369a1);
      b.box(0, 0.42, 0.2, 12.2, 0.2, 11.0, 0x0284c7, { opacity: 0.9 });
      b.box(0, 0.54, 1.2, 6.8, 0.14, 8.8, 0x06b6d4, { opacity: 0.82 });

      // TOWERING SHEER PALE-LIMESTONE MUSANDAM FJORD CLIFFS ("Norway of Arabia")!
      const cliffDark = 0x78716c;
      const cliffMid = 0xa8a29e;
      const cliffLight = 0xd6d3d1;

      // Left jagged Khawr Sham fjord mountain massif
      b.box(-4.6, 0.5, -1.0, 3.6, 3.6, 9.2, cliffDark);
      b.box(-4.7, 4.1, -1.4, 2.9, 2.4, 7.6, cliffMid);
      b.box(-4.8, 6.5, -1.8, 1.9, 1.5, 5.4, cliffLight);

      // Right jagged fjord cliff plunging straight into the blue khor
      b.box(4.6, 0.5, -1.6, 3.6, 3.2, 8.2, cliffDark);
      b.box(4.7, 3.7, -2.0, 2.8, 2.2, 6.6, cliffMid);
      b.box(4.8, 5.9, -2.2, 1.8, 1.3, 4.4, cliffLight);

      // Historic TELEGRAPH ISLAND rocky islet rising in the rear fjord channel!
      b.box(-0.6, 0.5, -3.6, 2.8, 1.45, 2.4, cliffMid);
      b.box(-0.6, 1.95, -3.6, 1.4, 0.72, 1.1, 0xf5f5f4); // 1864 stone relay station ruin

      // TRADITIONAL OMANI TEAKWOOD DHOW sailing gracefully down the fjord!
      b.box(0.4, 0.62, 1.4, 1.85, 0.68, 4.8, 0x78350f); // sculpted teak hull
      b.box(0.4, 1.3, 1.0, 1.65, 0.25, 3.8, 0xdc2626); // woven Omani crimson-carpet deck!
      b.box(0.4, 1.3, 3.6, 0.55, 0.85, 0.9, 0x92400e); // high curved dhow prow
      // Shaded cream canvas canopy & tall lateen mast
      for (const [px, pz] of [
        [-0.35, -0.4],
        [1.15, -0.4],
        [-0.35, 2.2],
        [1.15, 2.2],
      ] as [number, number][]) {
        b.box(px, 1.55, pz, 0.14, 1.25, 0.14, 0x5c3a21);
      }
      b.box(0.4, 2.8, 0.9, 1.9, 0.2, 3.0, 0xfef3c7); // sun canopy
      b.box(0.4, 1.55, 2.6, 0.16, 3.2, 0.16, 0x78350f); // tall lateen mast

      // Two playful gray Humpback dolphins leaping beside the dhow bow!
      b.box(-1.6, 0.85, 3.4, 0.35, 0.45, 1.15, 0x64748b);
      b.box(2.3, 0.95, 2.8, 0.35, 0.45, 1.15, 0x94a3b8);
      return true;
    }

    case 'om6surshipyard': {
      // Sur tidal sandy shore & turquoise maritime lagoon plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe7d2b0);
      // Shimmering turquoise Sur lagoon on right & front
      b.box(2.6, 0.44, 1.4, 7.2, 0.24, 8.6, 0x06b6d4, { opacity: 0.9 });
      b.box(3.2, 0.56, 2.2, 5.4, 0.14, 6.4, 0x22d3ee, { opacity: 0.82 });

      // OPEN-AIR WOODEN DHOW SHIPYARD on the left shore!
      // Tall timber boat-building shed shelter
      b.box(-3.6, 0.55, -2.8, 4.8, 0.25, 3.4, 0xc2956b);
      for (const [px, pz] of [
        [-5.6, -4.1],
        [-1.6, -4.1],
        [-5.6, -1.5],
        [-1.6, -1.5],
      ] as [number, number][]) {
        b.box(px, 0.8, pz, 0.22, 2.6, 0.22, 0x78350f);
      }
      b.box(-3.6, 3.4, -2.8, 5.0, 0.26, 3.6, 0xd4a373);

      // MONUMENTAL HALF-BUILT BURMESE TEAK DHOW HULL ON TIMBER CRADLE (center-left)!
      const teak = 0x92400e;
      const teakLight = 0xb45309;
      b.box(-2.4, 0.55, 1.6, 2.6, 0.48, 5.2, 0x5c3a21); // keel cradle blocks
      b.box(-2.4, 1.03, 1.6, 2.3, 1.15, 5.6, teak); // lower curved hull
      b.box(-2.4, 2.18, 1.6, 2.6, 0.42, 6.0, teakLight); // upper gunwale planking
      // Exposed curved teak structural hull ribs awaiting final planking!
      for (const rz of [-0.6, 0.4, 1.4, 2.4, 3.4]) {
        b.box(-3.55, 2.18, rz, 0.22, 1.15, 0.22, 0x78350f);
        b.box(-1.25, 2.18, rz, 0.22, 1.15, 0.22, 0x78350f);
      }
      b.box(-2.4, 2.18, 4.5, 0.65, 1.75, 0.95, teakLight); // soaring carved ghanjah bow stem!

      // ICONIC WHITEWASHED AL AYJAH LIGHTHOUSE guarding the rocky promontory across the lagoon!
      b.box(4.0, 0.55, -2.6, 3.8, 1.25, 3.8, 0xb8a68e); // coastal limestone bluff
      b.box(4.0, 1.8, -2.6, 2.1, 3.6, 2.1, 0xf8fafc); // whitewashed cylindrical tower
      b.box(4.0, 5.4, -2.6, 2.45, 0.42, 2.45, 0x0f766e); // teal Omani gallery band
      b.box(4.0, 5.82, -2.6, 1.45, 1.05, 1.45, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 }); // glowing beacon!
      b.box(4.0, 6.87, -2.6, 1.7, 0.55, 1.7, 0xffffff); // crenellated dome cap
      b.box(4.0, 7.42, -2.6, 0.28, 0.65, 0.28, 0x0f766e);

      // Small finished white-sail sambuk boat moored in the lagoon
      b.box(1.8, 0.68, 2.8, 1.0, 0.45, 2.3, 0x78350f);
      b.box(1.8, 1.13, 2.8, 0.14, 2.2, 1.6, 0xf8fafc);
      return true;
    }

    case 'om6royalopera': {
      // Symmetrical manicured marble & garden plaza of Muscat Royal Opera House
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe7dfd5);
      // Lush emerald formal palace garden strips & central turquoise reflecting fountain
      b.box(-4.4, 0.55, 3.6, 3.0, 0.16, 3.2, 0x15803d);
      b.box(4.4, 0.55, 3.6, 3.0, 0.16, 3.2, 0x15803d);
      b.box(0, 0.55, 3.8, 3.6, 0.18, 2.4, 0x38bdf8, { opacity: 0.88 });
      b.box(0, 0.72, 3.8, 0.55, 0.65, 0.55, 0xe0f2fe, { opacity: 0.85 }); // fountain jet

      // GLEAMING DESERT-ROSE WHITE OMANI MARBLE ROYAL OPERA HOUSE!
      const marble = 0xfaf5ef;
      const roseMarble = 0xf1e2d2;
      const teak = 0x5c3a21;
      const gold = 0xd97706;

      // Wide sweeping colonnaded front wings (left & right arcades)
      b.box(0, 0.55, -0.8, 11.2, 2.8, 5.2, marble);
      // Central grand ceremonial auditorium block rising higher behind
      b.box(0, 3.35, -1.6, 7.4, 2.6, 4.4, roseMarble);
      // Iconic stepped Omani fortress-palace crenellated roofline!
      b.box(0, 5.95, -1.6, 7.6, 0.45, 4.6, marble);
      for (const cx of [-3.2, -2.0, -0.8, 0.4, 1.6, 2.8]) {
        b.box(cx, 6.4, 0.6, 0.55, 0.42, 0.25, marble);
      }

      // Soaring FRONT MARBLE COLONNADE & pointed Islamic arches glowing warmly inside!
      b.box(0, 3.25, 1.9, 11.4, 0.45, 0.85, roseMarble);
      for (const px of [-5.0, -3.4, -1.8, 1.8, 3.4, 5.0]) {
        b.box(px, 0.55, 2.1, 0.42, 2.7, 0.42, marble);
      }
      // Warm glowing interior arcade bays & carved teak mashrabiya lattice
      for (const bx of [-4.2, -2.6, 2.6, 4.2]) {
        b.box(bx, 0.85, 1.82, 1.15, 2.1, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        b.box(bx, 2.55, 1.88, 1.15, 0.45, 0.16, teak);
      }

      // Monumental CENTRAL GRAND ARCHED PORTICO & gilded acoustic emblem
      b.box(0, 0.55, 2.15, 3.2, 4.4, 1.25, marble);
      b.box(0, 0.7, 2.75, 2.1, 3.2, 0.22, 0xfde68a, { emissive: 0xf59e0b, emissiveIntensity: 0.72 });
      b.box(0, 4.95, 2.15, 3.45, 0.45, 1.4, gold);
      // Flanking symmetrical white courtyard watch-pavilions
      b.box(-5.2, 3.35, 1.2, 1.4, 1.5, 1.4, marble);
      b.box(5.2, 3.35, 1.2, 1.4, 1.5, 1.4, marble);
      return true;
    }

    // ==========================================
    // 🇹🇼 TAIWAN (+8)
    // ==========================================
    case 'tw6ckshall': {
      // Vast pale Liberty Square granite plaza plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe2e8f0);
      // Ceremonial red flowerbeds flanking the grand white marble stairway
      b.box(-4.2, 0.55, 3.6, 3.2, 0.18, 2.8, 0x15803d);
      b.box(-4.2, 0.73, 3.6, 2.2, 0.16, 1.4, 0xdc2626);
      b.box(4.2, 0.55, 3.6, 3.2, 0.18, 2.8, 0x15803d);
      b.box(4.2, 0.73, 3.6, 2.2, 0.16, 1.4, 0xdc2626);

      // THREE-TIERED WHITE MARBLE PLATFORM & ICONIC 89 CEREMONIAL STEPS!
      const white = 0xffffff;
      const marble = 0xf1f5f9;
      const cobalt = 0x1d4ed8;
      const cobaltDeep = 0x1e3a8a;

      b.box(0, 0.55, -0.4, 9.6, 0.85, 7.8, marble);
      b.box(0, 1.4, -0.5, 8.2, 0.85, 6.8, white);
      // Sweeping front staircase ascending to the main bronze doorway
      for (let s = 0; s < 5; s++) {
        b.box(0, 0.55 + s * 0.34, 4.6 - s * 0.42, 3.2, 0.34, 0.5, white);
      }

      // DAZZLING WHITE MARBLE SQUARE SANCTUARY HALL!
      b.box(0, 2.25, -0.5, 6.4, 3.2, 6.0, white);
      // Recessed warm bronze ceremonial doors glowing softly
      b.box(0, 2.45, 2.52, 2.2, 2.25, 0.18, 0x78350f);
      b.box(0, 2.6, 2.58, 1.5, 1.75, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Crisp white marble colonnade pilasters across facade
      for (const px of [-2.6, -1.6, 1.6, 2.6]) {
        b.box(px, 2.25, 2.56, 0.32, 3.1, 0.24, marble);
      }

      // UNMISTAKABLE DOUBLE-TIERED COBALT-BLUE GLAZED OCTAGONAL ROOF (76 m icon)!
      b.box(0, 5.45, -0.5, 7.8, 0.65, 7.2, cobalt); // lower overhanging blue eaves
      b.box(0, 6.1, -0.5, 6.2, 0.72, 5.8, cobaltDeep);
      b.box(0, 6.82, -0.5, 4.8, 0.75, 4.5, cobalt); // second upper octagonal tier
      b.box(0, 7.57, -0.5, 3.2, 0.75, 3.0, cobaltDeep);
      b.box(0, 8.32, -0.5, 1.7, 0.65, 1.6, cobalt);
      // Golden imperial roof spire finial crowning the octagonal apex
      b.box(0, 8.97, -0.5, 0.52, 0.75, 0.52, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      return true;
    }

    case 'tw6yehliu': {
      // Deep East China Sea coastal surf plinth
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0369a1);
      b.box(0, 0.42, 0.8, 12.2, 0.18, 10.2, 0x0ea5e9, { opacity: 0.88 });
      // White foaming Pacific wave ring lapping Yehliu sandstone cape
      b.box(0, 0.54, 1.0, 9.8, 0.14, 7.6, 0xe0f2fe, { opacity: 0.82 });

      // WAVE-SCULPTED GOLDEN HONEYCOMB SANDSTONE CAPE SHELF!
      const sandLight = 0xe9c46a;
      const sandMid = 0xd4a373;
      const sandRust = 0xb45309;
      b.box(0, 0.5, -0.4, 9.0, 0.95, 7.0, sandMid);
      b.box(-0.4, 1.45, -0.8, 7.4, 0.55, 5.4, sandLight);
      // Distinct rust-ochre sedimentary iron bands streaking the coastal shelf
      b.box(-0.2, 1.98, 0.4, 6.8, 0.16, 1.1, sandRust);
      b.box(0.4, 1.98, -2.0, 5.8, 0.16, 1.0, sandRust);

      // ICONIC QUEEN'S HEAD SANDSTONE HOODOO (centerpiece — regal bun, slender neck, Tudor collar)!
      b.box(0.0, 2.0, -0.4, 2.6, 1.15, 2.4, sandMid); // wide stepped shoulder pedestal
      b.box(0.0, 3.15, -0.4, 1.35, 0.85, 1.25, sandLight); // tapering lower neck
      b.box(0.0, 4.0, -0.4, 0.78, 1.05, 0.78, sandRust); // famous slender eroded neck!
      // Regal Queen Elizabeth I profile head & swept-back hair chignon!
      b.box(0.15, 5.05, -0.4, 1.85, 1.35, 1.45, sandLight);
      b.box(0.55, 5.65, -0.4, 1.35, 0.95, 1.25, sandMid); // elevated regal coiffure bun
      b.box(-0.85, 5.35, -0.4, 0.55, 0.65, 0.85, sandLight); // sculpted regal nose/brow profile

      // Surrounding cluster of famous YEHLIU MUSHROOM & CANDLE ROCKS!
      for (const [mx, mz, mh] of [
        [-3.2, 0.6, 1.2],
        [3.1, 0.8, 1.4],
        [-2.8, -2.4, 1.5],
        [2.9, -2.2, 1.1],
      ] as [number, number, number][]) {
        b.box(mx, 1.45, mz, 0.72, mh, 0.72, sandMid);
        b.box(mx, 1.45 + mh, mz, 1.55, 0.85, 1.55, sandRust); // honeycomb cap
        b.box(mx, 2.3 + mh, mz, 1.15, 0.35, 1.15, sandLight);
      }

      // Red painted coastal viewing safety boundary line on the sandstone shelf
      b.box(0, 2.02, 2.1, 5.2, 0.08, 0.16, 0xef4444);
      return true;
    }

    case 'tw6eluanbi': {
      // Deep tropical Pacific & Bashi Channel ocean plinth
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7);
      b.box(0, 0.42, 2.4, 12.2, 0.18, 6.8, 0x06b6d4, { opacity: 0.88 });
      // White breaking surf over jagged Kenting raised coral reefs
      b.box(0, 0.55, 2.8, 9.6, 0.16, 1.2, 0xe0f2fe, { opacity: 0.86 });

      // Jagged fossilized TROPICAL CORAL REEF coastal ledges along the front shore!
      for (const [rx, rz, rw, rh] of [
        [-3.4, 2.0, 2.6, 1.25],
        [0.4, 2.3, 2.4, 1.1],
        [3.6, 1.8, 2.8, 1.35],
      ] as [number, number, number, number][]) {
        b.box(rx, 0.5, rz, rw, rh, 2.2, 0x78716c);
        b.box(rx, 0.5 + rh, rz, rw * 0.7, 0.38, 1.5, 0xa8a29e);
      }

      // Lush emerald Kenting coastal headland lawn rising behind the reefs
      b.box(0, 0.5, -1.6, 11.4, 1.45, 7.6, 0x15803d);
      b.box(0, 1.95, -1.8, 9.8, 0.55, 6.4, 0x22c55e);

      // 1883 FORTIFIED WHITE COMPOUND WALL of Eluanbi (Taiwan's only armed lighthouse!)
      const white = 0xffffff;
      const wallShade = 0xe2e8f0;
      b.box(0, 2.5, -1.8, 6.2, 1.1, 4.8, wallShade);
      b.box(0, 2.5, 0.65, 1.1, 0.9, 0.2, 0x1e293b); // compound gate
      // Whitewashed keeper's quarters inside the compound
      b.box(-1.8, 2.5, -2.2, 2.2, 1.35, 2.2, white);
      b.box(-1.8, 3.85, -2.2, 2.4, 0.25, 2.4, 0x64748b);

      // ICONIC 21.4 m GLEAMING WHITE ELUANBI LIGHTHOUSE ("Light of East Asia")!
      b.box(1.1, 2.5, -1.6, 2.0, 1.4, 2.0, white);
      b.box(1.1, 3.9, -1.6, 1.65, 2.8, 1.65, white);
      b.box(1.1, 6.7, -1.6, 2.05, 0.32, 2.05, 0x1e293b); // black iron gallery rail
      // Revolving luminous 1.8-million-candela Fresnel glass lantern!
      b.box(1.1, 7.02, -1.6, 1.3, 1.05, 1.3, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.25 });
      b.box(1.1, 8.07, -1.6, 1.45, 0.52, 1.45, 0x1e293b); // dark cupola dome
      b.box(1.1, 8.59, -1.6, 0.22, 0.62, 0.22, 0xfacc15);

      // Tropical coastal screw-pine palms framing the headland
      for (const [px, pz] of [
        [-4.4, -0.4],
        [4.5, -0.6],
        [4.2, -3.6],
      ] as [number, number][]) {
        b.box(px, 2.5, pz, 0.26, 1.6, 0.26, 0x78350f);
        b.box(px, 4.1, pz, 1.45, 0.45, 1.45, 0x16a34a);
      }
      return true;
    }

    case 'tw6foguangshan': {
      // Ceremonial pale granite plaza & Path of Buddhahood plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd6d3d1);
      b.box(0, 0.55, 1.6, 3.4, 0.14, 7.6, 0xf1f5f9); // grand ceremonial avenue

      // EIGHT SYMMETRICAL CHINESE PAGODAS (4 left + 4 right along the Path of Buddhahood!)
      for (const side of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const pz = 4.0 - i * 2.2;
          const px = side * 4.4;
          b.box(px, 0.55, pz, 1.35, 0.95, 1.35, 0xfef3c7);
          b.box(px, 1.5, pz, 1.65, 0.24, 1.65, 0xb91c1c);
          b.box(px, 1.74, pz, 1.05, 0.72, 1.05, 0xfef3c7);
          b.box(px, 2.46, pz, 1.32, 0.22, 1.32, 0xb91c1c);
          b.box(px, 2.68, pz, 0.72, 0.55, 0.72, 0xfef3c7);
          b.box(px, 3.23, pz, 0.95, 0.22, 0.95, 0xd97706);
          b.box(px, 3.45, pz, 0.2, 0.45, 0.2, 0xfacc15);
        }
      }

      // MULTI-STORY SANDSTONE BUDDHA MUSEUM MEMORIAL HALL PEDESTAL (rear centerpiece)
      b.box(0, 0.55, -2.6, 7.6, 2.0, 4.6, 0xe7d3b7);
      b.box(0, 2.55, -2.6, 5.8, 0.95, 3.8, 0xd6bfa0);
      // Four Indian-style corner stupas atop the Memorial Hall roof!
      for (const [dx, dz] of [
        [-3.0, -4.2],
        [3.0, -4.2],
        [-3.0, -1.0],
        [3.0, -1.0],
      ] as [number, number][]) {
        b.box(dx, 2.55, dz, 0.95, 1.15, 0.95, 0xf5e6d3);
        b.box(dx, 3.7, dz, 0.42, 0.62, 0.42, 0xd97706);
      }

      // COLOSSAL 108 m GOLDEN BRONZE SEATED FO GUANG BUDDHA!
      const bronzeGold = 0xd97706;
      const brightGold = 0xfacc15;
      // Lotus throne
      b.box(0, 3.5, -2.6, 4.0, 0.75, 3.2, 0xb45309);
      // Wide crossed legs in lotus posture
      b.box(0, 4.25, -2.6, 3.6, 1.05, 2.4, bronzeGold, { emissive: 0xb45309, emissiveIntensity: 0.28 });
      // Serene draped torso & shoulders
      b.box(0, 5.3, -2.6, 2.45, 2.15, 1.65, brightGold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      // Raised mudra hand & forearms
      b.box(0.85, 5.65, -1.65, 0.58, 0.75, 0.35, brightGold);
      // Serene golden head & ushnisha topknot
      b.box(0, 7.45, -2.6, 1.35, 1.35, 1.35, brightGold, { emissive: 0xf59e0b, emissiveIntensity: 0.42 });
      b.box(0, 8.8, -2.6, 0.62, 0.48, 0.62, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.75 });
      return true;
    }

    case 'tw6anping': {
      // Historic Tainan brick-and-garden courtyard plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x3f6212);
      b.box(0, 0.55, 0.4, 11.6, 0.16, 10.2, 0xd6c7b2);

      // LEFT HALF: CHIHKAN TOWER — Crimson Qing Pavilions atop 1653 Dutch Fort Provintia brick bastion!
      const brick = 0xb91c1c;
      const roofRed = 0x991b1b;
      const gold = 0xfacc15;
      // 1653 Dutch brick bastion base
      b.box(-2.8, 0.7, -0.4, 5.0, 1.85, 5.0, brick);
      // Nine historic stone turtle steles lined up in front of the bastion!
      for (const sx of [-4.2, -3.2, -2.2, -1.2]) {
        b.box(sx, 0.7, 2.7, 0.48, 0.95, 0.32, 0x94a3b8);
      }
      // Two-tiered Qing crimson-and-gold curved swallowtail pagoda!
      b.box(-2.8, 2.55, -0.4, 3.6, 1.65, 3.4, 0xdc2626);
      b.box(-2.8, 4.2, -0.4, 4.9, 0.45, 4.6, roofRed); // sweeping lower eaves
      b.box(-2.8, 4.65, -0.4, 2.5, 1.35, 2.4, 0xfef3c7);
      b.box(-2.8, 6.0, -0.4, 3.7, 0.45, 3.5, roofRed); // upper swallowtail roof
      b.box(-2.8, 6.45, -0.4, 2.1, 0.45, 2.0, 0x7f1d1d);
      b.box(-2.8, 6.9, -0.4, 2.5, 0.2, 0.22, gold); // gilded roof ridge ornament

      // RIGHT HALF: ANPING BANYAN TREE HOUSE — 19th-century brick warehouse swallowed by giant aerial banyan roots!
      b.box(3.2, 0.7, 0.4, 4.2, 2.85, 4.4, 0x9a3412); // aged red-brick merchant warehouse walls
      // Open darkened window arches inside the ruined warehouse
      b.box(3.2, 1.15, 2.62, 1.15, 1.65, 0.16, 0x1c1917);
      b.box(1.12, 1.4, 0.4, 0.16, 1.25, 1.25, 0x1c1917);

      // Dramatic tangled woody BANYAN AERIAL ROOTS cascading down every brick wall!
      const rootWood = 0x5c3a21;
      for (const [rx, rz] of [
        [1.4, 2.65],
        [2.3, 2.65],
        [4.1, 2.65],
        [5.25, 1.4],
        [5.25, -0.8],
        [3.2, -1.85],
      ] as [number, number][]) {
        b.box(rx, 0.7, rz, 0.34, 3.25, 0.34, rootWood);
      }
      // Giant sprawling EMERALD BANYAN CANOPY engulfing the ruined warehouse roof!
      b.box(3.2, 3.55, 0.4, 5.4, 1.45, 5.2, 0x15803d);
      b.box(2.8, 5.0, 0.1, 4.4, 1.25, 4.2, 0x16a34a);
      b.box(3.5, 6.25, 0.6, 2.8, 0.85, 2.8, 0x22c55e);
      return true;
    }

    case 'tw6yushan': {
      // Deep subalpine pine-and-cloud-forest mountain base
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x14532d);

      // SWIRLING DAWN SEA OF CLOUDS blanketing the lower mountain slopes!
      for (const [cx, cz, cw, cd] of [
        [-3.8, 3.8, 4.6, 3.2],
        [3.8, 3.6, 4.8, 3.2],
        [0, 4.5, 4.4, 2.4],
        [-4.4, -3.4, 3.8, 3.2],
        [4.4, -3.2, 3.8, 3.4],
      ] as [number, number, number, number][]) {
        b.box(cx, 0.55, cz, cw, 0.75, cd, 0xf8fafc, { opacity: 0.74 });
      }

      // SOARING 3,952 m YUSHAN ("JADE MOUNTAIN") SLATE & SNOW PYRAMID!
      const slateDark = 0x334155;
      const slateMid = 0x475569;
      const slateLight = 0x64748b;
      const jadeSnow = 0xf0f9ff;

      b.box(0, 0.55, -0.4, 9.6, 1.5, 8.2, 0x166534); // hemlock & alpine dwarf-bamboo base
      b.box(0, 2.05, -0.6, 8.0, 1.55, 6.8, slateDark);
      b.box(0, 3.6, -0.7, 6.2, 1.55, 5.2, slateMid);
      b.box(0, 5.15, -0.8, 4.4, 1.45, 3.8, slateLight);
      b.box(0, 6.6, -0.9, 2.8, 1.2, 2.5, jadeSnow); // winter jade-snow crest!
      b.box(0, 7.8, -0.9, 1.65, 0.75, 1.55, 0xffffff);

      // Iconic YUSHAN 3,952 m GRANITE SUMMIT MONUMENT STONE crowning the apex!
      b.box(0, 8.55, -0.9, 0.65, 0.95, 0.42, 0x94a3b8);
      b.box(0, 8.8, -0.68, 0.42, 0.45, 0.08, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.5 });

      // Red-roofed Paiyun Lodge (3,402 m) nestled on the left flank ridge!
      b.box(-3.2, 3.6, 1.6, 1.65, 0.85, 1.25, 0xd6d3d1);
      b.box(-3.2, 4.45, 1.6, 1.85, 0.28, 1.4, 0xdc2626);

      // Golden East Asian sunrise breaking behind the jade summit!
      b.box(3.8, 7.0, -4.4, 1.45, 1.45, 0.25, 0xfef08a, { emissive: 0xf97316, emissiveIntensity: 1.2 });
      return true;
    }

    case 'tw6penghuweir': {
      // Crystal-clear Penghu Strait turquoise tidal basin plinth
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7);
      b.box(0, 0.42, 0.8, 12.2, 0.2, 10.2, 0x06b6d4, { opacity: 0.9 });
      // Shallow luminous aquamarine intertidal reef shelf where the fish weir sits
      b.box(0.8, 0.54, 1.4, 9.4, 0.14, 7.8, 0x22d3ee, { opacity: 0.82 });

      // COLUMNAR BLACK VOLCANIC BASALT CLIFF OF QIMEI ISLAND (rear-left bluff)
      const basalt = 0x292524;
      const basaltLight = 0x44403c;
      b.box(-3.4, 0.5, -3.6, 6.2, 2.8, 3.6, basalt);
      b.box(-3.8, 3.3, -3.8, 5.2, 0.45, 3.2, 0x4d7c0f); // wind-swept emerald cliff grass!
      // Vertical hexagonal basalt sea-cliff columns
      for (const cx of [-5.6, -4.4, -3.2, -2.0, -0.8]) {
        b.box(cx, 0.65, -1.75, 0.72, 2.6, 0.42, basaltLight);
      }
      // Small white viewing terrace rail atop Qimei headland
      b.box(-2.4, 3.75, -2.4, 2.2, 0.35, 0.14, 0xf8fafc);

      // ICONIC TWIN-HEART BASALT & CORAL STONE FISH WEIR (two unmistakable interlocking stone hearts)!
      const stoneDark = 0x44403c;
      const coralStone = 0xd6d3d1;
      // Outer larger heart wall (dark basalt stones stacked in heart silhouette)
      const outerHeart: [number, number][] = [
        [0.4, 4.4],
        [-0.5, 3.8],
        [1.3, 3.8],
        [-1.4, 3.1],
        [2.2, 3.1],
        [-2.2, 2.2],
        [3.0, 2.2],
        [-2.5, 1.2],
        [3.3, 1.2],
        [-2.2, 0.3],
        [3.0, 0.3],
        [-1.4, -0.3],
        [2.2, -0.3],
        [-0.5, -0.1],
        [1.3, -0.1],
        [0.4, 0.5],
      ];
      for (let i = 0; i < outerHeart.length; i++) {
        const [hx, hz] = outerHeart[i];
        b.box(hx, 0.62, hz, 0.68, 0.48, 0.68, i % 3 === 0 ? coralStone : stoneDark);
      }

      // Inner smaller nested heart trap (pale coral & basalt)
      const innerHeart: [number, number][] = [
        [0.4, 3.2],
        [-0.3, 2.6],
        [1.1, 2.6],
        [-0.9, 1.9],
        [1.7, 1.9],
        [-0.8, 1.2],
        [1.6, 1.2],
        [-0.2, 0.9],
        [1.0, 0.9],
        [0.4, 1.3],
      ];
      for (const [hx, hz] of innerHeart) {
        b.box(hx, 0.66, hz, 0.54, 0.42, 0.54, coralStone);
      }

      // Long stone fish-leading arm extending out into the Penghu tide
      for (let k = 0; k < 5; k++) {
        b.box(3.3 + k * 0.52, 0.62, 1.4 - k * 0.45, 0.55, 0.42, 0.55, stoneDark);
      }
      return true;
    }

    case 'tw6rainbowvillage': {
      // Vibrant hand-painted Rainbow Village courtyard plinth!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xfef08a);
      // Kaleidoscopic painted alley mosaic strips down the center
      b.box(0, 0.55, 1.8, 4.4, 0.14, 7.6, 0xef4444);
      b.box(0, 0.64, 1.8, 2.8, 0.12, 6.2, 0x3b82f6);
      b.box(0, 0.72, 1.8, 1.4, 0.1, 4.6, 0x22c55e);

      // CLUSTER OF THREE VIBRANT PAINTED FOLK-ART BUNGALOWS ("Rainbow Grandpa's Masterpiece")!
      // 1) Central hero crimson-and-sunflower folk-art house
      b.box(0, 0.55, -2.6, 5.2, 2.65, 3.4, 0xdc2626);
      b.box(0, 3.2, -2.6, 5.8, 0.48, 3.9, 0x2563eb); // bright cobalt pitched roof
      b.box(0, 3.68, -2.6, 4.2, 0.45, 2.6, 0x1d4ed8);
      // Whimsical rainbow mural panels, painted birds & golden doorway across front wall!
      b.box(-1.6, 1.25, -0.86, 1.35, 1.45, 0.14, 0xfacc15);
      b.box(1.6, 1.25, -0.86, 1.35, 1.45, 0.14, 0x06b6d4);
      b.box(0, 0.85, -0.86, 1.1, 1.75, 0.18, 0xec4899); // magenta folk door
      b.box(-1.6, 1.75, -0.78, 0.65, 0.55, 0.1, 0x16a34a); // green folk motif
      b.box(1.6, 1.75, -0.78, 0.65, 0.55, 0.1, 0xf97316); // orange folk motif

      // 2) Left turquoise-and-magenta painted cottage
      b.box(-4.2, 0.55, 1.6, 3.2, 2.35, 4.4, 0x06b6d4);
      b.box(-4.2, 2.9, 1.6, 3.6, 0.45, 4.8, 0xf97316); // vivid tangerine roof
      b.box(-2.56, 1.25, 0.6, 0.14, 1.3, 1.35, 0xfacc15);
      b.box(-2.56, 1.25, 2.6, 0.14, 1.3, 1.35, 0xec4899);

      // 3) Right sunshine-yellow-and-emerald painted cottage
      b.box(4.2, 0.55, 1.6, 3.2, 2.35, 4.4, 0xeab308);
      b.box(4.2, 2.9, 1.6, 3.6, 0.45, 4.8, 0x16a34a); // bright emerald roof
      b.box(2.56, 1.25, 0.6, 0.14, 1.3, 1.35, 0x8b5cf6);
      b.box(2.56, 1.25, 2.6, 0.14, 1.3, 1.35, 0xef4444);

      // Playful painted rainbow entrance archway & colorful folk-art signboard
      b.box(-2.4, 0.55, 4.8, 0.42, 2.4, 0.42, 0xec4899);
      b.box(2.4, 0.55, 4.8, 0.42, 2.4, 0.42, 0x06b6d4);
      b.box(0, 2.95, 4.8, 5.4, 0.42, 0.42, 0xfacc15);
      b.box(0, 3.37, 4.8, 4.4, 0.35, 0.36, 0xef4444);
      return true;
    }

    // ==========================================
    // 🇬🇪 GEORGIA (+8)
    // ==========================================
    case 'ge6katskhi': {
      // Lush emerald Imereti forested valley plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      b.box(0, 0.55, 0, 11.6, 0.4, 10.4, 0x166534);

      // Valley-floor monastery courtyard, stone arch & lush deciduous trees
      b.box(-3.6, 0.95, 2.6, 2.8, 1.45, 2.2, 0xe7dfd5);
      b.box(-3.6, 2.4, 2.6, 3.1, 0.42, 2.5, 0xb91c1c); // base chapel red roof
      for (const [tx, tz] of [
        [-4.6, -2.6],
        [4.6, -2.2],
        [4.4, 3.0],
        [-4.8, 0.4],
        [3.6, -4.0],
      ] as [number, number][]) {
        b.box(tx, 0.95, tz, 0.3, 1.15, 0.3, 0x5c3a21);
        b.box(tx, 2.1, tz, 1.65, 1.35, 1.65, 0x16a34a);
        b.box(tx, 3.45, tz, 1.05, 0.85, 1.05, 0x22c55e);
      }

      // ASTONISHING 40 m SHEER VERTICAL LIMESTONE KATSKHI PILLAR ("Pillar of Life")!
      const stoneDark = 0x78716c;
      const stoneMid = 0xa8a29e;
      const stonePale = 0xd6d3d1;

      b.box(0, 0.95, -0.4, 3.6, 1.2, 3.4, stoneDark); // flared mossy pillar foot
      b.box(0, 2.15, -0.4, 2.55, 2.1, 2.45, stoneMid);
      b.box(0, 4.25, -0.4, 2.35, 2.2, 2.25, stonePale);
      b.box(0, 6.45, -0.4, 2.85, 0.75, 2.75, stoneMid); // slightly wider flat summit crown!
      b.box(0, 7.2, -0.4, 2.75, 0.25, 2.65, 0x4d7c0f); // tiny grassy cliff top

      // DIZZYING 40 m VERTICAL IRON LADDER bolted straight up the front rock face!
      b.box(0.55, 1.1, 0.92, 0.12, 6.1, 0.12, 0x334155);
      b.box(0.95, 1.1, 0.92, 0.12, 6.1, 0.12, 0x334155);
      for (let r = 0; r < 10; r++) {
        b.box(0.75, 1.45 + r * 0.58, 0.92, 0.4, 0.08, 0.1, 0x64748b);
      }

      // MEDIEVAL SUMMIT SKY CHAPEL & HERMIT'S CELL perched atop the 40 m spire!
      b.box(-0.25, 7.45, -0.5, 1.65, 1.35, 1.55, 0xf8fafc); // whitewashed stone chapel
      b.box(-0.25, 8.8, -0.5, 1.85, 0.35, 1.75, 0xb91c1c); // pitched red tile roof
      b.box(-0.25, 9.15, -0.5, 0.22, 0.65, 0.22, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.7 }); // golden cross
      b.box(0.85, 7.45, -0.6, 0.78, 0.95, 0.95, 0xe7dfd5); // monk's hermitage cell
      return true;
    }

    case 'ge6prometheus': {
      // Dark subterranean karst cavern floor plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x1e1b4b);

      // Luminous SUBTERRANEAN EMERALD-CYAN UNDERGROUND RIVER winding out of the cave!
      b.box(0.4, 0.45, 1.2, 4.8, 0.22, 9.8, 0x0891b2, { emissive: 0x06b6d4, emissiveIntensity: 0.35, opacity: 0.92 });
      b.box(0.4, 0.58, 2.2, 3.2, 0.14, 7.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.5, opacity: 0.85 });

      // Vaulted dark limestone KARST CAVERN ARCH enclosing the rear & sides (cutaway front view!)
      const caveDark = 0x312e81;
      const caveRock = 0x475569;
      b.box(-4.8, 0.55, -0.8, 3.0, 5.6, 9.2, caveRock);
      b.box(4.8, 0.55, -0.8, 3.0, 5.6, 9.2, caveRock);
      b.box(0, 0.55, -4.4, 11.6, 6.2, 2.8, caveDark);
      // Sweeping stalactite-studded vaulted ceiling roof!
      b.box(0, 6.15, -1.2, 12.2, 1.25, 8.6, 0x334155);
      b.box(0, 7.4, -1.6, 10.2, 0.85, 6.8, 0x166534); // mossy Imereti forest hill above the cave!

      // DAZZLING ILLUMINATED STALACTITES hanging down & STALAGMITES rising in rainbow lights!
      const glowColors: [number, number][] = [
        [0xa855f7, 0x7c3aed], // violet
        [0x38bdf8, 0x0284c7], // sapphire
        [0xfbbf24, 0xd97706], // amber
        [0x34d399, 0x059669], // emerald
        [0xf472b6, 0xdb2777], // rose
      ];
      // Hanging glowing stalactite icicle curtains
      for (let i = 0; i < 7; i++) {
        const sx = -3.3 + i * 1.1;
        const sz = -2.4 + (i % 2) * 2.2;
        const len = 1.6 + (i % 3) * 0.65;
        const [col, em] = glowColors[i % glowColors.length];
        b.box(sx, 6.15 - len, sz, 0.45, len, 0.45, col, { emissive: em, emissiveIntensity: 0.75 });
        b.box(sx, 6.15 - len - 0.55, sz, 0.22, 0.55, 0.22, 0xf8fafc, { emissive: em, emissiveIntensity: 0.85 });
      }
      // Rising glowing stalagmite columns & petrified waterfalls
      for (let i = 0; i < 5; i++) {
        const gx = -3.0 + i * 1.5;
        const gz = -2.2 + (i % 2) * 1.4;
        const gh = 1.8 + (i % 2) * 1.1;
        const [col, em] = glowColors[(i + 2) % glowColors.length];
        b.box(gx, 0.55, gz, 0.72, gh, 0.72, col, { emissive: em, emissiveIntensity: 0.65 });
        b.box(gx, 0.55 + gh, gz, 0.36, 0.65, 0.36, 0xf8fafc, { emissive: em, emissiveIntensity: 0.75 });
      }

      // Elevated illuminated tourist walkway & electric subterranean river boat!
      b.box(-2.8, 1.05, 1.8, 1.35, 0.22, 6.8, 0x94a3b8);
      b.box(0.6, 0.72, 3.0, 1.15, 0.36, 2.4, 0xf59e0b); // bright yellow cave tour boat
      b.box(0.6, 1.08, 3.0, 0.75, 0.28, 1.4, 0xf8fafc);
      return true;
    }

    case 'ge6uplistsikhe': {
      // Mtkvari River valley & arid Kartli steppe plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xc2a880);
      // Winding silvery-blue Mtkvari River along the front base of the sandstone bluff
      b.box(0, 0.44, 4.4, 12.4, 0.2, 2.4, 0x0284c7, { opacity: 0.88 });

      // RIPPLING GOLDEN-PALE SANDSTONE MASSIF OF UPLISTSIKHE (3,000-year rock-cut city)!
      const sandBase = 0xd6c29f;
      const sandLight = 0xe8d9bc;
      const sandShade = 0xb89f7d;
      const caveVoid = 0x1c1917;

      // Stepped sculpted sandstone cliff tiers
      b.box(0, 0.55, -0.8, 11.4, 2.1, 7.6, sandBase);
      b.box(-0.4, 2.65, -1.6, 9.6, 1.85, 5.8, sandLight);
      b.box(0.4, 4.5, -2.4, 6.8, 1.5, 4.2, sandBase);

      // HAND-CARVED DARK VAULTED CAVE HALLS, PAGAN THEATER & WINE-PRESS CHAMBERS!
      // Lower tier rock-cut portals & grand Hall of Queen Tamar
      for (const [cx, cw, ch] of [
        [-3.8, 1.45, 1.25],
        [-1.6, 1.75, 1.45],
        [1.0, 2.1, 1.55],
        [3.6, 1.45, 1.25],
      ] as [number, number, number][]) {
        b.box(cx, 0.85, 3.02, cw, ch, 0.35, caveVoid);
        b.box(cx, 0.85 + ch, 3.05, cw + 0.3, 0.22, 0.35, sandShade); // carved rock lintel
      }
      // Mid-tier Hellenistic rock-hewn columned halls & cave dwellings
      for (const cx of [-3.2, -0.8, 1.8, 3.6]) {
        b.box(cx, 2.95, 1.32, 1.35, 1.15, 0.32, caveVoid);
      }
      // Rock-cut ceremonial stair ramp climbing the sunlit sandstone slope
      for (let s = 0; s < 5; s++) {
        b.box(-4.4 + s * 0.45, 0.9 + s * 0.65, 2.9 - s * 0.5, 1.0, 0.35, 0.72, sandLight);
      }

      // ICONIC 9TH-CENTURY TERRACOTTA-BRICK UPLISTULI (PRINCE'S CHURCH) crowning the ridge!
      b.box(0.6, 6.0, -2.4, 3.2, 1.85, 2.4, 0xb45309); // warm Georgian brick walls
      b.box(0.6, 7.85, -2.4, 3.55, 0.42, 2.75, 0x991b1b); // terracotta tiled roof
      b.box(0.6, 8.27, -2.4, 2.4, 0.38, 1.6, 0x7f1d1d);
      b.box(0.6, 6.2, -1.16, 0.68, 1.15, 0.14, 0x292524); // arched basilica portal
      b.box(0.6, 8.65, -2.4, 0.18, 0.55, 0.18, 0xfacc15); // cross finial
      return true;
    }

    case 'ge6martvili': {
      // Luminous EMERALD-JADE ABASHA RIVER floor winding through Martvili Canyon!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x047857);
      b.box(0, 0.44, 0.8, 6.2, 0.24, 10.6, 0x10b981, { opacity: 0.92 });
      b.box(0, 0.58, 1.8, 4.4, 0.16, 8.4, 0x34d399, { opacity: 0.85 });

      // SHEER MOSS-DRAPED WHITE MESOZOIC LIMESTONE CANYON WALLS (left & right!)
      const lime = 0xe2e8f0;
      const limeShade = 0xcbd5e1;
      const moss = 0x15803d;
      const mossBright = 0x22c55e;

      // Left moss-covered karst cliff
      b.box(-4.4, 0.5, 0, 3.8, 4.8, 10.8, lime);
      b.box(-4.5, 5.3, -0.2, 3.6, 0.75, 10.2, moss); // lush Colchic forest rim
      // Hanging emerald moss curtains down the pale limestone face!
      for (const mz of [-3.2, -1.0, 1.4, 3.6]) {
        b.box(-2.45, 2.6, mz, 0.25, 2.7, 1.15, mossBright);
      }

      // Right moss-covered karst cliff
      b.box(4.4, 0.5, 0, 3.8, 4.8, 10.8, limeShade);
      b.box(4.5, 5.3, -0.2, 3.6, 0.75, 10.2, moss);
      for (const mz of [-2.6, -0.2, 2.2, 4.0]) {
        b.box(2.45, 2.8, mz, 0.25, 2.5, 1.15, mossBright);
      }

      // THUNDERING 12 m MULTI-TIERED WHITE WATERFALLS pouring down the rear canyon headwall!
      b.box(0, 0.5, -4.1, 6.4, 4.4, 2.8, limeShade);
      b.box(0, 4.9, -4.1, 6.4, 0.55, 2.8, moss);
      // Foaming white cascade ribbons + mist splash pool!
      b.box(-1.1, 0.7, -2.55, 1.15, 4.2, 0.35, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.45, opacity: 0.92 });
      b.box(1.1, 0.7, -2.55, 1.25, 4.2, 0.35, 0xffffff, { emissive: 0xbae6fd, emissiveIntensity: 0.45, opacity: 0.92 });
      b.box(0, 0.66, -2.0, 4.2, 0.28, 1.25, 0xf8fafc, { opacity: 0.85 }); // frothy splash!

      // Natural arching mossy stone bridge spanning overhead + colorful Martvili paddle ROWBOATS!
      b.box(0, 4.2, -0.2, 5.6, 0.55, 1.25, lime);
      b.box(0, 4.75, -0.2, 5.4, 0.25, 1.15, mossBright);
      // Bright yellow & orange inflatable canyon rowboats gliding on the emerald water
      b.box(-0.7, 0.72, 2.6, 0.95, 0.32, 2.0, 0xeab308);
      b.box(1.0, 0.72, 0.8, 0.9, 0.32, 1.9, 0xf97316);
      return true;
    }

    case 'ge6ananuri': {
      // Vivid TURQUOISE ZHINVALI RESERVOIR lapping around the wooded fortress peninsula!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7);
      b.box(0, 0.44, 1.8, 12.4, 0.2, 7.6, 0x06b6d4, { opacity: 0.9 });
      b.box(0.8, 0.56, 3.0, 9.6, 0.14, 4.8, 0x22d3ee, { opacity: 0.82 });

      // Wooded emerald Aragvi hillside promontory supporting Ananuri Fortress
      b.box(0, 0.5, -1.6, 11.4, 1.45, 7.2, 0x166534);
      b.box(-0.6, 1.95, -1.8, 9.6, 0.65, 5.8, 0x4d7c0f);

      // CRENELLATED MEDIEVAL STONE FORTRESS WALLS & WATCHTOWERS OF ANANURI!
      const stone = 0xd6c7b2;
      const stoneDark = 0xa89276;
      const roofSlate = 0x57534e;

      b.box(-0.6, 2.6, -1.6, 7.8, 1.65, 4.6, stoneDark);
      for (const cx of [-4.0, -2.6, -1.2, 0.2, 1.6, 2.8]) {
        b.box(cx, 4.25, 0.65, 0.52, 0.35, 0.28, stone);
      }
      // Tall square feudal Sheupovari keep tower (left) & circular bastion (right)
      b.box(-3.8, 2.6, -0.4, 1.75, 4.2, 1.75, stoneDark);
      b.box(-3.8, 6.8, -0.4, 1.95, 0.38, 1.95, roofSlate);
      b.box(2.8, 2.6, 0.2, 1.65, 3.4, 1.65, stone);
      b.box(2.8, 6.0, 0.2, 1.8, 0.75, 1.8, roofSlate); // conical bastion cap

      // 1689 CHURCH OF THE ASSUMPTION — iconic ochre stone facade & steep Georgian conical dome!
      b.box(-0.8, 2.6, -2.0, 3.4, 2.65, 2.8, stone);
      b.box(-0.8, 5.25, -2.0, 3.65, 0.42, 3.0, roofSlate);
      // Tall carved octagonal drum & steep pyramidal Georgian stone dome!
      b.box(-0.8, 5.67, -2.0, 1.65, 1.55, 1.65, 0xe7d5b8);
      b.box(-0.8, 7.22, -2.0, 1.85, 0.55, 1.85, roofSlate);
      b.box(-0.8, 7.77, -2.0, 1.25, 0.65, 1.25, 0x44403c);
      b.box(-0.8, 8.42, -2.0, 0.65, 0.65, 0.65, roofSlate);
      b.box(-0.8, 9.07, -2.0, 0.18, 0.58, 0.18, 0xfacc15); // cross

      // Smaller adjacent Church of the Virgin dome
      b.box(1.7, 2.6, -2.3, 1.8, 1.95, 1.7, stone);
      b.box(1.7, 4.55, -2.3, 1.15, 0.95, 1.15, 0x44403c);

      // Emerald Caucasus pine trees hugging the fortress hillside
      for (const [px, pz] of [
        [-4.8, 0.6],
        [4.2, -0.6],
        [-4.6, -3.8],
        [4.5, -3.5],
      ] as [number, number][]) {
        b.box(px, 1.95, pz, 0.24, 0.75, 0.24, 0x5c3a21);
        b.box(px, 2.7, pz, 1.15, 1.15, 1.15, 0x15803d);
        b.box(px, 3.85, pz, 0.68, 0.8, 0.68, 0x16a34a);
      }
      return true;
    }

    case 'ge6rabati': {
      // Rocky Akhaltsikhe hilltop terrace plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x78716c);
      b.box(0, 0.55, 0.2, 11.4, 0.95, 10.0, 0x9ca3af);

      // MULTI-TIERED HONEY-STONE RABATI CITADEL RAMPARTS & MOORISH COURTYARD!
      const honey = 0xe6ccb2;
      const honeyDark = 0xc9a882;
      const gold = 0xfacc15;
      const roof = 0xb45309;

      // Lower fortress perimeter wall & corner watchtowers
      b.box(0, 1.5, 1.2, 9.6, 1.85, 6.8, honeyDark);
      for (const [tx, tz] of [
        [-4.5, 4.2],
        [4.5, 4.2],
        [-4.5, -2.0],
        [4.5, -2.0],
      ] as [number, number][]) {
        b.box(tx, 1.5, tz, 1.55, 3.1, 1.55, honey);
        b.box(tx, 4.6, tz, 1.75, 0.38, 1.75, roof);
      }
      // Alhambra-inspired turquoise reflecting fountain courtyard in lower plaza
      b.box(-1.6, 3.3, 2.2, 2.8, 0.16, 2.2, 0x0ea5e9, { opacity: 0.88 });
      // Moorish arched colonnade lining courtyard
      for (const ax of [-3.4, -2.2, -1.0, 0.2]) {
        b.box(ax, 3.35, 0.6, 0.26, 1.25, 0.26, 0xfefce8);
      }

      // Upper citadel keep & iconic GLEAMING 1752 GOLDEN-DOMED AHMEDIYE MOSQUE!
      b.box(1.4, 3.35, -1.6, 5.4, 1.35, 4.2, honey);
      // Square honey-stone mosque prayer hall
      b.box(1.8, 4.7, -1.6, 3.1, 1.95, 3.1, honey);
      // Iconic DAZZLING GOLDEN HEMISPHERICAL CUPOLA!
      b.box(1.8, 6.65, -1.6, 2.45, 0.72, 2.45, gold, { emissive: 0xd97706, emissiveIntensity: 0.48 });
      b.box(1.8, 7.37, -1.6, 1.65, 0.58, 1.65, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(1.8, 7.95, -1.6, 0.3, 0.62, 0.3, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 }); // golden crescent spire

      // Slender stone Ottoman minaret beside the golden dome
      b.box(3.8, 4.7, -0.4, 0.78, 3.45, 0.78, honey);
      b.box(3.8, 8.15, -0.4, 0.95, 0.28, 0.95, honeyDark); // balcony
      b.box(3.8, 8.43, -0.4, 0.55, 0.95, 0.55, 0x475569); // conical cap

      // Medieval Georgian Orthodox chapel tower on the opposite upper cliff (multi-faith harmony!)
      b.box(-2.8, 3.35, -2.4, 2.2, 2.6, 2.2, honeyDark);
      b.box(-2.8, 5.95, -2.4, 1.4, 1.1, 1.4, roof);
      return true;
    }

    case 'ge6borjomi': {
      // Deep Lesser Caucasus wooded mineral gorge plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x14532d);
      // Sparkling mountain Borjomula River cutting down the gorge center
      b.box(0, 0.45, 0.4, 2.8, 0.2, 10.6, 0x0ea5e9, { opacity: 0.88 });

      // Steep pine-and-spruce wooded canyon slopes rising on both left & right!
      b.box(-4.4, 0.55, -0.4, 3.8, 3.2, 10.4, 0x166534);
      b.box(-4.7, 3.75, -0.6, 3.0, 2.4, 9.2, 0x15803d);
      b.box(4.4, 0.55, -0.4, 3.8, 2.8, 10.4, 0x166534);
      b.box(4.7, 3.35, -0.6, 3.0, 2.2, 9.2, 0x15803d);

      // Dense Borjomi emerald spruce conifers lining both canyon flanks!
      for (const [tx, ty, tz] of [
        [-4.2, 6.15, -2.6],
        [-4.4, 6.15, 0.8],
        [-4.2, 6.15, 3.2],
        [4.2, 5.55, -2.8],
        [4.4, 5.55, 0.6],
        [4.2, 5.55, 3.0],
        [-2.2, 1.4, -3.6],
        [2.2, 1.4, -3.4],
      ] as [number, number, number][]) {
        b.box(tx, ty, tz, 0.22, 0.65, 0.22, 0x5c3a21);
        b.box(tx, ty + 0.65, tz, 1.1, 0.72, 1.1, 0x065f46);
        b.box(tx, ty + 1.37, tz, 0.7, 0.65, 0.7, 0x047857);
        b.box(tx, ty + 2.02, tz, 0.34, 0.48, 0.34, 0x10b981);
      }

      // ICONIC DELICATE GLASS & TURQUOISE-IRON BORJOMI MINERAL SPRING PAVILION!
      b.box(-0.6, 0.65, 1.4, 2.8, 0.35, 2.8, 0xe2e8f0); // marble spring basin terrace
      b.box(-0.6, 1.0, 1.4, 0.65, 0.75, 0.65, 0x38bdf8, { emissive: 0x06b6d4, emissiveIntensity: 0.7 }); // bubbling mineral spring!
      for (const [dx, dz] of [
        [-1.0, -1.0],
        [1.0, -1.0],
        [-1.0, 1.0],
        [1.0, 1.0],
      ] as [number, number][]) {
        b.box(-0.6 + dx, 1.0, 1.4 + dz, 0.16, 1.75, 0.16, 0x0891b2);
      }
      b.box(-0.6, 2.75, 1.4, 2.6, 0.45, 2.6, 0xbae6fd, { opacity: 0.75 }); // filigree glass cupola
      b.box(-0.6, 3.2, 1.4, 1.4, 0.55, 1.4, 0x0891b2);

      // ICONIC 1962 RETRO SOVIET RED-AND-CREAM AERIAL CABLE CAR gliding across the pine gorge!
      // Steel cable pylon towers on left & right crests
      b.box(-4.2, 6.15, 0.0, 0.32, 2.4, 0.32, 0x64748b);
      b.box(4.2, 5.55, 0.0, 0.32, 2.4, 0.32, 0x64748b);
      // Aerial suspension cable spanning across the canyon
      for (let c = 0; c < 11; c++) {
        const cx = -4.0 + c * 0.8;
        const cy = 8.2 - Math.sin((c / 10) * Math.PI) * 0.65;
        b.box(cx, cy, 0.0, 0.84, 0.08, 0.08, 0x334155);
      }
      // Vintage oval crimson-and-cream 1962 gondola cabin hanging mid-gorge!
      b.box(0.4, 6.95, 0.0, 0.12, 0.72, 0.12, 0x334155); // hanger arm
      b.box(0.4, 5.95, 0.0, 1.55, 0.55, 1.05, 0xdc2626); // bright red lower cabin
      b.box(0.4, 6.5, 0.0, 1.45, 0.45, 0.98, 0xfefce8, { emissive: 0xfef08a, emissiveIntensity: 0.35 }); // panoramic cream windows
      return true;
    }

    case 'ge6davidgareja': {
      // Semi-arid Kakheti steppe floor plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd4a373);
      b.box(0, 0.55, 2.8, 11.8, 0.25, 4.8, 0xe9c46a);

      // SURREAL RAINBOW-STRIPED UDABNO DESERT BADLAND CLIFFS (crimson, ochre, rose, sulfur bands!)
      const band1 = 0xc2410c; // deep rust crimson
      const band2 = 0xeab308; // sulfur ochre
      const band3 = 0xfda4af; // mineral rose-pink
      const band4 = 0xd97706; // warm amber
      const band5 = 0xa855f7; // muted lavender clay

      // Sweeping striped badland ridge dominating the rear & flanks
      b.box(0, 0.55, -2.6, 12.2, 1.15, 5.4, band1);
      b.box(0, 1.7, -2.8, 11.8, 1.05, 4.8, band2);
      b.box(0, 2.75, -3.0, 11.2, 0.95, 4.2, band3);
      b.box(0, 3.7, -3.2, 10.4, 1.05, 3.6, band4);
      b.box(-0.6, 4.75, -3.5, 8.8, 0.85, 2.8, band5);
      b.box(-1.2, 5.6, -3.7, 6.4, 0.75, 2.2, band2);

      // 6TH-CENTURY DAVID GAREJA LAVRA CLIFF MONASTERY built directly into the rainbow rock!
      const stone = 0xe7d5b8;
      const stoneShade = 0xc2aa8e;
      // Terraced lower monastic courtyard wall & stone archways
      b.box(0.4, 0.8, 0.6, 7.6, 1.65, 2.6, stoneShade);
      for (const ax of [-2.2, -0.6, 1.0, 2.6]) {
        b.box(ax, 1.0, 1.92, 0.72, 1.1, 0.18, 0x292524);
      }
      // Mid-level cave-carved frescoed cells & wooden monastic balcony!
      b.box(-0.6, 2.45, -0.3, 5.8, 1.45, 2.0, stone);
      b.box(-0.6, 2.75, 0.78, 4.4, 0.35, 0.55, 0x78350f); // overhanging carved wood gallery
      for (const cx of [-2.4, -0.8, 0.8]) {
        b.box(cx, 2.75, 0.68, 0.62, 0.85, 0.22, 0x1c1917); // dark cave sanctuary doors
      }

      // Iconic round stone LAVRA DEFENSIVE WATCHTOWER & domed rock chapel!
      b.box(3.4, 0.8, 0.4, 1.75, 4.4, 1.75, stone);
      b.box(3.4, 5.2, 0.4, 1.9, 0.45, 1.9, 0x92400e); // crenellated cap
      b.box(-2.8, 3.9, -1.0, 1.85, 1.55, 1.65, stone);
      b.box(-2.8, 5.45, -1.0, 1.15, 0.95, 1.15, 0xb45309); // conical Georgian chapel dome
      b.box(-2.8, 6.4, -1.0, 0.16, 0.48, 0.16, 0xfacc15);
      return true;
    }

    // ==========================================
    // 🇺🇿 UZBEKISTAN (+8)
    // ==========================================
    case 'uz6bibikhanym': {
      // Sunlit Samarkand paved stone courtyard plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe7d5b8);
      b.box(0, 0.55, 0.6, 11.4, 0.16, 9.8, 0xd6c29f);

      const buff = 0xd4b483;
      const cobalt = 0x1d4ed8;
      const turq = 0x06b6d4;
      const turqBright = 0x22d3ee;
      const gold = 0xfacc15;

      // COLOSSAL 35 m TIMURID MOSAIC PISHTAQ ENTRANCE PORTAL!
      b.box(0, 0.7, 1.4, 7.2, 5.4, 1.9, buff);
      // Glazed cobalt-and-gold mosaic portal frame
      b.box(0, 5.65, 2.38, 7.1, 0.52, 0.14, cobalt);
      b.box(-3.15, 0.8, 2.38, 0.85, 5.2, 0.14, cobalt);
      b.box(3.15, 0.8, 2.38, 0.85, 5.2, 0.14, cobalt);
      b.box(0, 5.3, 2.4, 6.2, 0.25, 0.14, gold); // golden Kufic calligraphy band
      // Deep soaring pointed archway opening into the sanctuary
      b.box(0, 0.7, 1.95, 3.6, 4.1, 1.15, 0x1e3a8a);
      b.box(0, 0.7, 2.15, 2.6, 3.4, 0.9, 0x0f172a);

      // Flanking slender cylindrical glazed-brick Timurid minarets!
      for (const mx of [-4.15, 4.15]) {
        b.box(mx, 0.7, 1.4, 1.25, 6.6, 1.25, buff);
        b.box(mx, 2.8, 1.4, 1.32, 0.45, 1.32, turq);
        b.box(mx, 5.0, 1.4, 1.32, 0.45, 1.32, cobalt);
        b.box(mx, 7.3, 1.4, 1.42, 0.45, 1.42, turqBright);
      }

      // MAIN SANCTUARY CHAMBER & COLOSSAL 41 m RIBBED TURQUOISE CUPOLA behind the pishtaq!
      b.box(0, 0.7, -2.0, 6.4, 4.2, 5.0, buff);
      // Tall cylindrical tiled drum inscribed with golden calligraphy
      b.box(0, 4.9, -2.0, 4.4, 1.45, 4.4, cobalt);
      b.box(0, 5.65, -2.0, 4.5, 0.35, 4.5, gold);
      // Monumental gleaming turquoise bulbous dome!
      b.box(0, 6.35, -2.0, 4.7, 1.15, 4.7, turq, { emissive: 0x0891b2, emissiveIntensity: 0.32 });
      b.box(0, 7.5, -2.0, 3.8, 0.95, 3.8, turqBright, { emissive: 0x06b6d4, emissiveIntensity: 0.38 });
      b.box(0, 8.45, -2.0, 2.4, 0.75, 2.4, turq, { emissive: 0x0891b2, emissiveIntensity: 0.32 });
      b.box(0, 9.2, -2.0, 0.35, 0.85, 0.35, gold, { emissive: 0xd97706, emissiveIntensity: 0.7 });

      // Famous GIANT CARVED MARBLE QURAN LECTERN (Ulugh Beg's Rahle) in the front courtyard!
      b.box(0, 0.7, 4.4, 1.65, 0.55, 1.35, 0xf8fafc);
      b.box(-0.4, 1.25, 4.4, 0.65, 0.42, 1.15, 0xe2e8f0);
      b.box(0.4, 1.25, 4.4, 0.65, 0.42, 1.15, 0xe2e8f0);
      return true;
    }

    case 'uz6bukharaark': {
      // Sunlit Bukhara Registan plaza plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd6c29f);
      b.box(0, 0.55, 3.8, 11.6, 0.14, 3.2, 0xe7d5b8);

      // MASSIVE 20 m SLOPING EARTHEN FORTRESS WALLS OF THE BUKHARA ARK!
      const clayDark = 0xb5835a;
      const clayMid = 0xc99c6e;
      const clayLight = 0xdcb88e;

      // Stepped battered earthen citadel massif (wider at base, tapering upward like a grounded ship!)
      b.box(0, 0.55, -1.2, 11.2, 1.7, 7.2, clayDark);
      b.box(0, 2.25, -1.3, 10.4, 1.5, 6.4, clayMid);
      b.box(0, 3.75, -1.4, 9.6, 1.1, 5.6, clayLight);

      // Rhythmic vertical rounded clay wall buttresses along the imposing facade!
      for (const bx of [-4.6, -3.2, 3.2, 4.6]) {
        b.box(bx, 0.55, 2.45, 0.95, 4.2, 0.65, clayDark);
      }

      // ICONIC GRAND STEPPED ENTRY RAMP & TWIN MASSIVE ROUNDED GATE BASTIONS!
      for (let r = 0; r < 5; r++) {
        b.box(0, 0.55 + r * 0.32, 4.9 - r * 0.45, 2.4, 0.32, 0.55, 0xe2e8f0);
      }
      b.box(-1.75, 0.55, 2.55, 1.85, 5.2, 1.85, clayMid); // left rounded gate tower
      b.box(1.75, 0.55, 2.55, 1.85, 5.2, 1.85, clayMid); // right rounded gate tower
      // Dark vaulted gateway portal between the twin bastions
      b.box(0, 1.85, 2.35, 1.75, 2.2, 1.25, 0x292524);

      // Ornate wooden NAGORAKHONA (Royal Musicians' Gallery) bridging the two gate towers!
      b.box(0, 4.55, 2.55, 5.2, 1.35, 1.65, clayLight);
      for (const gx of [-1.8, -0.9, 0, 0.9, 1.8]) {
        b.box(gx, 4.85, 3.4, 0.52, 0.78, 0.14, 0x3b2314);
      }
      b.box(0, 5.9, 2.55, 5.5, 0.35, 1.85, 0x78350f); // overhanging carved timber eaves

      // Royal Juma Mosque & Emir's courtyard pavilions peeking above the high citadel ramparts
      b.box(-2.4, 4.85, -2.2, 3.2, 1.85, 2.6, 0xf5e6d3);
      b.box(-2.4, 6.7, -2.2, 1.6, 0.75, 1.6, 0x06b6d4); // small turquoise palace cupola
      b.box(2.4, 4.85, -2.2, 3.0, 1.65, 2.4, 0xe7d5b8);
      return true;
    }

    case 'uz6chorminor': {
      // Quiet sunlit Bukharan adobe neighborhood square plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd6c29f);
      // Small decorative stone reflecting pool in foreground + low adobe lane walls
      b.box(0, 0.48, 4.0, 4.2, 0.14, 1.8, 0x0ea5e9, { opacity: 0.85 });
      b.box(-5.0, 0.55, -2.8, 2.2, 1.85, 5.2, 0xc9a882);
      b.box(5.0, 0.55, -2.8, 2.2, 1.85, 5.2, 0xc9a882);

      // WHIMSICAL 1807 CHOR MINOR ("FOUR MINARETS") GATEHOUSE PAVILION!
      const brick = 0xd4b483;
      const brickLight = 0xe6ccb2;
      const turq = 0x06b6d4;
      const turqBright = 0x22d3ee;

      // Rectangular warm buff-brick central gatehouse building
      b.box(0, 0.55, -0.4, 5.4, 3.4, 4.4, brick);
      // Arched entrance iwan opening in front & back
      b.box(0, 0.65, 1.82, 2.1, 2.45, 0.28, 0x292524);
      b.box(0, 3.1, 1.84, 2.45, 0.35, 0.25, brickLight);
      // Subtle shallow central roof dome between the four corner towers
      b.box(0, 3.95, -0.4, 2.6, 0.95, 2.2, brickLight);

      // ICONIC QUARTET OF FOUR SLENDER BRICK TOWERS TOPPED WITH BRIGHT TURQUOISE CUPOLAS!
      const towerCoords: [number, number][] = [
        [-2.35, 1.55],
        [2.35, 1.55],
        [-2.35, -2.35],
        [2.35, -2.35],
      ];
      for (const [tx, tz] of towerCoords) {
        // Tall slender cylindrical buff-brick tower
        b.box(tx, 0.55, tz, 1.45, 5.2, 1.45, brickLight);
        // Sculpted decorative brick lantern arcade just beneath each dome
        b.box(tx, 5.75, tz, 1.6, 0.55, 1.6, 0x92400e);
        // Vivid glazed TURQUOISE CUPOLA crowning every single one of the four towers!
        b.box(tx, 6.3, tz, 1.5, 0.85, 1.5, turq, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
        b.box(tx, 7.15, tz, 1.05, 0.65, 1.05, turqBright, { emissive: 0x06b6d4, emissiveIntensity: 0.42 });
        b.box(tx, 7.8, tz, 0.24, 0.65, 0.24, 0xfacc15); // gilded spire finial
      }

      // Traditional woven Uzbek silk carpet displayed beside the courtyard wall
      b.box(-3.8, 0.75, 2.8, 1.25, 1.4, 0.16, 0xdc2626);
      b.box(-3.8, 1.05, 2.88, 0.75, 0.75, 0.08, 0xfacc15);
      return true;
    }

    case 'uz6aksaray': {
      // Sculpted Shahrisabz Timurid park plaza plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      b.box(0, 0.55, 0.4, 9.2, 0.18, 10.6, 0xd6d3d1); // grand marble ceremonial promenade

      // COLOSSAL 38 m TWIN MOSAIC-CLAD PYLONS OF TAMERLANE'S AK-SARAY ARCH!
      const brick = 0xc9a882;
      const cobalt = 0x1d4ed8;
      const turq = 0x06b6d4;
      const white = 0xf8fafc;
      const gold = 0xfacc15;

      // Left & right towering twin monumental pylons (with dramatic broken-arch silhouette at top!)
      for (const side of [-1, 1]) {
        const px = side * 3.1;
        // Massive stepped brick & mosaic pier base
        b.box(px, 0.72, -0.4, 3.2, 2.2, 3.8, brick);
        b.box(px, 2.92, -0.4, 3.0, 3.2, 3.5, brick);
        b.box(px, 6.12, -0.4, 2.6, 2.0, 3.1, brick);
        // Jagged historic ruined crown of the collapsed 65 m arch!
        b.box(px - side * 0.45, 7.6, -0.4, 1.35, 0.95, 2.4, 0xb5835a);
        b.box(px + side * 0.3, 8.12, -0.4, 1.55, 0.85, 2.6, brick);

        // Dazzling cobalt, turquoise & gold TIMURID GLAZED-TILE MOSAIC FACADE PANELS!
        b.box(px, 1.2, 1.48, 2.55, 1.5, 0.14, cobalt);
        b.box(px, 2.7, 1.38, 2.45, 1.8, 0.14, turq, { emissive: 0x0891b2, emissiveIntensity: 0.25 });
        b.box(px, 4.5, 1.38, 2.45, 1.6, 0.14, cobalt);
        b.box(px, 6.1, 1.18, 2.1, 1.45, 0.14, turq, { emissive: 0x06b6d4, emissiveIntensity: 0.28 });
        // Crisp white & gold Kufic geometric arabesque border ribbons
        b.box(px, 2.62, 1.44, 2.6, 0.24, 0.16, gold);
        b.box(px, 4.42, 1.44, 2.6, 0.24, 0.16, white);
        b.box(px, 6.02, 1.24, 2.25, 0.24, 0.16, gold);

        // Inner curving mosaic arch springers reaching across the giant 22 m gap!
        b.box(px - side * 1.45, 5.4, -0.4, 0.85, 1.9, 2.4, cobalt);
        b.box(px - side * 1.95, 6.65, -0.4, 0.72, 1.1, 2.1, turq);
      }

      // Bronze statue silhouette & viewing plaza between the giant pylons
      b.box(0, 0.72, 3.6, 1.4, 0.65, 1.4, 0x94a3b8);
      b.box(0, 1.37, 3.6, 0.55, 1.25, 0.55, 0x78350f);
      // Cypress trees lining Shahrisabz park
      for (const [cx, cz] of [
        [-5.3, 3.8],
        [5.3, 3.8],
        [-5.3, -3.6],
        [5.3, -3.6],
      ] as [number, number][]) {
        b.box(cx, 0.55, cz, 0.25, 0.75, 0.25, 0x5c3a21);
        b.box(cx, 1.3, cz, 0.95, 2.2, 0.95, 0x065f46);
      }
      return true;
    }

    case 'uz6moynaq': {
      // Sun-baked Aralkum salt-crusted desert seabed plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe6c79c);
      // Pale white dried salt-pan streaks & wind-sculpted desert sand ripples
      b.box(-1.2, 0.55, 2.4, 8.8, 0.14, 4.2, 0xf1e8dc);
      b.box(2.2, 0.55, -0.6, 5.6, 0.22, 3.6, 0xd4a373);

      // FORMER ARAL SEA COASTAL CLIFF BLUFF & MOYNAQ MEMORIAL OBELISK (rear-left)!
      b.box(-3.6, 0.55, -3.6, 5.4, 2.45, 3.4, 0xb8966e);
      b.box(-3.8, 3.0, -3.8, 4.6, 0.45, 2.8, 0xd4b483);
      // White Aral Sea Ecological Memorial Obelisk standing on the old shore bluff
      b.box(-4.2, 3.45, -3.6, 1.4, 0.45, 1.4, 0xe2e8f0);
      b.box(-4.2, 3.9, -3.6, 0.55, 3.1, 0.55, 0xf8fafc);

      // THREE HAUNTING RUST-ORANGE STRANDED FISHING TRAWLERS on the dry Aral seabed!
      const rustDark = 0x7c2d12;
      const rustMid = 0x9a3412;
      const rustOrange = 0xc2410c;
      const steelFade = 0x57534e;

      // 1) Hero stranded steel fishing trawler (center-front, tilted on sand dune!)
      b.box(-0.6, 0.65, 1.8, 5.4, 1.15, 1.95, rustDark); // long weathered steel hull
      b.box(-0.8, 1.8, 1.8, 4.8, 0.42, 1.85, rustOrange); // rusted gunwale deck
      b.box(2.2, 1.05, 1.8, 1.15, 1.35, 1.45, rustMid); // raised sharp trawler bow!
      b.box(-1.6, 2.22, 1.8, 1.65, 1.35, 1.45, steelFade); // hollow rusted wheelhouse cabin
      b.box(-1.6, 3.57, 1.8, 0.42, 0.95, 0.42, rustDark); // smokestack funnel
      b.box(0.5, 2.22, 1.8, 0.16, 2.35, 0.16, rustDark); // bare steel mast

      // 2) Second listing trawler hull further out on the dry desert floor (right-rear)
      b.box(3.4, 0.65, -2.0, 4.2, 0.95, 1.65, rustMid);
      b.box(3.2, 1.6, -2.0, 1.35, 1.05, 1.25, rustDark); // wheelhouse
      b.box(1.5, 1.0, -2.0, 0.85, 1.0, 1.2, rustOrange); // bow
      b.box(4.2, 1.6, -2.0, 0.14, 1.85, 0.14, steelFade);

      // 3) Half-buried rusted skeletal bow prow emerging from the left sand dune
      b.box(-4.2, 0.65, 2.8, 2.6, 0.85, 1.35, rustMid);
      b.box(-3.2, 1.5, 2.8, 0.9, 0.72, 0.95, rustOrange);

      // Hardy desert saxaul shrubs dotting the dried seabed
      for (const [sx, sz] of [
        [-2.8, -0.4],
        [4.6, 3.2],
        [1.2, 4.4],
      ] as [number, number][]) {
        b.box(sx, 0.55, sz, 0.55, 0.45, 0.55, 0x4d7c0f);
      }
      return true;
    }

    case 'uz6aydarkul': {
      // Warm red-gold Kyzylkum Desert sand dune plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd99b52);
      // Sweeping golden desert dune ridge curving across the rear
      b.box(-2.4, 0.55, -3.6, 7.6, 1.45, 3.6, 0xe6b066);
      b.box(-3.4, 2.0, -4.0, 4.8, 0.85, 2.4, 0xf2c57c);

      // UNEXPECTED TURQUOISE MIRAGE OF LAKE AYDARKUL gleaming across right-front!
      b.box(3.2, 0.46, 1.4, 6.2, 0.24, 8.2, 0x0891b2, { opacity: 0.9 });
      b.box(3.6, 0.58, 1.8, 4.6, 0.14, 6.2, 0x22d3ee, { opacity: 0.85 });

      // TRADITIONAL KAZAKH-UZBEK FELT NOMAD YURT CAMP clustered on the left dunes!
      const felt = 0xf5f5f4;
      const feltTrim = 0xdc2626;
      const doorWood = 0x78350f;

      // Large main felt yurt + two companion yurts
      for (const [yx, yz, sc] of [
        [-3.2, 0.4, 1.0],
        [-4.2, -2.0, 0.82],
        [-2.8, 3.2, 0.85],
      ] as [number, number, number][]) {
        const w = 2.6 * sc;
        b.box(yx, 0.55, yz, w, 1.35 * sc, w, felt);
        // Crimson handwoven woven wool decorative yurt belt
        b.box(yx, 0.55 + 0.95 * sc, yz, w + 0.08, 0.22 * sc, w + 0.08, feltTrim);
        // Domed felt roof & wooden shanyrak crown ring
        b.box(yx, 0.55 + 1.35 * sc, yz, w * 0.82, 0.68 * sc, w * 0.82, 0xe7e5e4);
        b.box(yx, 0.55 + 2.03 * sc, yz, w * 0.42, 0.35 * sc, w * 0.42, doorWood);
        // Carved wooden yurt door facing the campfire
        b.box(yx + w * 0.48, 0.55, yz, 0.16, 1.05 * sc, 0.65 * sc, doorWood);
      }

      // Glowing desert campfire in the center of the yurt circle!
      b.box(-0.6, 0.55, 1.4, 0.95, 0.24, 0.95, 0x57534e);
      b.box(-0.6, 0.79, 1.4, 0.52, 0.65, 0.52, 0xf97316, { emissive: 0xf97316, emissiveIntensity: 1.2 });
      b.box(-0.6, 1.25, 1.4, 0.28, 0.42, 0.28, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.1 });

      // Handcrafted TWO-HUMPED BACTRIAN CAMEL strolling near the turquoise shore!
      const camel = 0xb45309;
      b.box(0.6, 1.0, -1.2, 1.65, 0.72, 0.72, camel); // body
      b.box(0.25, 1.72, -1.2, 0.48, 0.45, 0.55, 0x92400e); // rear hump
      b.box(0.95, 1.72, -1.2, 0.48, 0.45, 0.55, 0x92400e); // front hump
      b.box(1.55, 1.45, -1.2, 0.32, 0.95, 0.32, camel); // neck & head
      for (const [lx, lz] of [
        [0.05, -1.42],
        [0.05, -0.98],
        [1.15, -1.42],
        [1.15, -0.98],
      ] as [number, number][]) {
        b.box(lx, 0.55, lz, 0.18, 0.5, 0.18, 0x78350f);
      }
      return true;
    }

    case 'uz6chimgan': {
      // Western Tian Shan emerald foothills & turquoise reservoir plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);

      // DAZZLING TURQUOISE-SAPPHIRE LAKE CHARVAK filling the front-right valley basin!
      b.box(1.4, 0.45, 2.2, 9.6, 0.24, 6.4, 0x0284c7, { opacity: 0.92 });
      b.box(1.8, 0.58, 2.4, 7.2, 0.16, 4.4, 0x06b6d4, { opacity: 0.88 });
      // Sandy Charvak resort shoreline curve
      b.box(1.6, 0.55, 5.1, 7.6, 0.22, 1.1, 0xfde68a);

      // SOARING 3,309 m GREATER CHIMGAN SNOW-STREAKED ALPINE PYRAMID (rear-left)!
      const rock = 0x475569;
      const rockDark = 0x334155;
      const snow = 0xffffff;
      const ice = 0xe0f2fe;

      b.box(-2.4, 0.55, -2.2, 7.6, 2.0, 6.6, 0x166534); // green alpine meadow slopes
      b.box(-2.4, 2.55, -2.5, 6.2, 2.0, 5.4, rockDark);
      b.box(-2.4, 4.55, -2.7, 4.4, 1.75, 3.8, rock);
      b.box(-2.4, 6.3, -2.8, 2.8, 1.45, 2.5, ice);
      b.box(-2.4, 7.75, -2.9, 1.5, 1.1, 1.4, snow); // crisp snow pyramid summit!

      // Companion Tian Shan snow crest on rear-right
      b.box(3.8, 0.55, -3.4, 4.8, 2.4, 4.2, 0x15803d);
      b.box(3.8, 2.95, -3.6, 3.4, 2.1, 3.0, rock);
      b.box(3.8, 5.05, -3.8, 1.9, 1.35, 1.8, snow);

      // Iconic Charvak dam embankment & alpine ski-lift pylons on Chimgan meadow!
      b.box(5.4, 0.55, 2.2, 1.2, 1.25, 5.4, 0x94a3b8); // rockfill dam wall
      for (let i = 0; i < 3; i++) {
        b.box(-4.2 + i * 0.9, 1.8 + i * 0.9, 1.2 - i * 1.1, 0.16, 1.15, 0.16, 0xdc2626); // ski-lift towers
      }
      // Small white sailboat gliding across Lake Charvak!
      b.box(1.8, 0.72, 2.4, 0.65, 0.25, 1.35, 0xf8fafc);
      b.box(1.8, 0.97, 2.4, 0.1, 1.25, 0.95, 0xffffff);
      return true;
    }

    case 'uz6kokandpalace': {
      // Lush Fergana Valley formal palace park plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      b.box(0, 0.55, 0.4, 11.6, 0.22, 10.2, 0xe7d5b8);

      // SWEEPING 138 m POLYCHROME GLAZED-TILE PALACE OF KHUDAYAR KHAN ("Pearl of Kokand")!
      const buff = 0xd6b88d;
      const yellow = 0xfacc15;
      const turq = 0x06b6d4;
      const emerald = 0x10b981;
      const cobalt = 0x1d4ed8;

      // Elevated brick palace terrace plinth + grand ceremonial entry ramp!
      b.box(0, 0.77, -1.0, 11.2, 1.15, 5.8, 0xb5835a);
      for (let r = 0; r < 4; r++) {
        b.box(0, 0.77 + r * 0.28, 4.3 - r * 0.55, 2.8, 0.28, 0.62, 0xd6c29f);
      }

      // Main long two-wing palace body
      b.box(0, 1.92, -1.4, 10.6, 2.85, 4.6, buff);

      // EXUBERANT RAINBOW MAJOLICA TILEWORK PANELS across the entire front facade!
      const tilePalette = [yellow, turq, emerald, cobalt];
      for (let i = 0; i < 4; i++) {
        // Left wing mosaic bays
        b.box(-4.35 + i * 0.85, 2.15, 0.94, 0.72, 2.25, 0.14, tilePalette[i % 4]);
        // Right wing mosaic bays
        b.box(1.8 + i * 0.85, 2.15, 0.94, 0.72, 2.25, 0.14, tilePalette[(3 - i) % 4]);
      }
      // Crisp canary-yellow & turquoise geometric frieze crowning the entire palace parapet!
      b.box(0, 4.55, 0.96, 10.6, 0.35, 0.16, yellow);
      b.box(0, 4.9, -1.4, 10.8, 0.32, 4.8, turq);

      // SOARING CENTRAL POLYCHROME KHANATE PISHTAQ GATEWAY PORTAL!
      b.box(0, 1.92, 0.4, 3.6, 4.4, 2.1, cobalt);
      b.box(0, 2.15, 1.48, 3.2, 3.85, 0.16, yellow); // glowing yellow outer arch frame
      b.box(0, 2.0, 1.38, 2.2, 3.05, 0.45, 0x1e293b); // deep pointed ceremonial archway
      b.box(0, 5.85, 1.5, 3.0, 0.35, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 }); // gilded khanate inscription!

      // Four slender tiled corner minarets capped with bright turquoise cupolas!
      for (const [mx, mz, mh] of [
        [-5.35, 0.9, 4.6],
        [5.35, 0.9, 4.6],
        [-1.95, 1.35, 5.2],
        [1.95, 1.35, 5.2],
      ] as [number, number, number][]) {
        b.box(mx, 1.92, mz, 0.82, mh, 0.82, buff);
        b.box(mx, 1.92 + mh * 0.5, mz, 0.88, 0.45, 0.88, emerald);
        b.box(mx, 1.92 + mh, mz, 0.92, 0.68, 0.92, turq, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
        b.box(mx, 2.6 + mh, mz, 0.22, 0.55, 0.22, yellow);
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
