import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 13 Batch 1 — Curaçao (+8), Aruba (+8), Trinidad and Tobago (+8), Grenada (+8) = 32 models
export function buildDeepStep13SouthCaribVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇨🇼 CURAÇAO (+8)
    // ==========================================
    case 'cw13queenjuliana': {
      // Deep cobalt St. Anna Bay shipping channel
      b.box(0, 0, 0, 11.4, 0.45, 9.2, 0x0369a1);
      b.box(0, 0.44, 0, 10.8, 0.14, 8.4, 0x0ea5e9, { opacity: 0.72 });
      // Punda (left) and Otrobanda (right) masonry shore embankments & pastel waterfront roofs
      b.box(-4.8, 0.45, 0, 2.0, 1.8, 7.6, 0x94a3b8);
      b.box(4.8, 0.45, 0, 2.0, 1.8, 7.6, 0x94a3b8);
      b.box(-4.9, 2.25, 2.2, 1.4, 1.2, 1.5, 0xfacc15); // Punda yellow house
      b.box(-4.9, 3.45, 2.2, 1.5, 0.45, 1.6, 0xc2410c);
      b.box(4.9, 2.25, -2.1, 1.4, 1.15, 1.5, 0x38bdf8); // Otrobanda blue house
      b.box(4.9, 3.4, -2.1, 1.5, 0.45, 1.6, 0xb91c1c);
      // Towering concrete abutment piers flanking the harbor channel
      const concrete = 0xe2e8f0;
      const steel = 0x64748b;
      const steelLight = 0x94a3b8;
      for (const px of [-3.4, 3.4]) {
        b.box(px, 0.45, -0.75, 0.85, 4.1, 0.75, concrete);
        b.box(px, 0.45, 0.75, 0.85, 4.1, 0.75, concrete);
        b.box(px, 3.8, 0, 0.75, 0.45, 1.9, concrete);
      }
      // High 56 m soaring roadway deck spanning across St. Anna Bay
      b.box(0, 4.55, 0, 11.2, 0.42, 2.0, concrete);
      b.box(0, 4.97, 0, 11.2, 0.12, 1.55, 0x334155);
      b.box(0, 5.1, 0, 10.6, 0.06, 0.14, 0xfacc15);
      // Signature Caribbean-tallest steel arch ribs curving beneath & above the main deck
      const archSegs: [number, number, number][] = [
        [-3.0, 2.5, 1.0],
        [-2.2, 3.8, 1.0],
        [-1.3, 5.2, 1.1],
        [0.0, 6.45, 1.7],
        [1.3, 5.2, 1.1],
        [2.2, 3.8, 1.0],
        [3.0, 2.5, 1.0],
      ];
      for (const [ax, ay, aw] of archSegs) {
        b.box(ax, ay, -0.95, aw, 0.38, 0.28, steel);
        b.box(ax, ay, 0.95, aw, 0.38, 0.28, steel);
        // Illuminated LED night accent strip on arch crown
        b.box(ax, ay + 0.38, 0, aw * 0.7, 0.12, 1.9, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.75 });
      }
      // Vertical steel suspender cables linking arch crest to highway deck
      for (const sx of [-1.4, -0.7, 0.0, 0.7, 1.4]) {
        const h = sx === 0 ? 1.5 : Math.abs(sx) < 1 ? 1.25 : 0.75;
        b.box(sx, 5.0, -0.92, 0.1, h, 0.1, steelLight);
        b.box(sx, 5.0, 0.92, 0.1, h, 0.1, steelLight);
      }
      // Cruise liner sailing cleanly beneath the 56 m clearance arch
      b.box(0.0, 0.55, 1.8, 1.35, 0.7, 4.2, 0xf8fafc);
      b.box(0.0, 1.25, 1.7, 1.15, 0.65, 3.1, 0xe2e8f0);
      b.box(0.0, 1.9, 1.2, 0.65, 0.65, 0.9, 0xdc2626); // Red ship funnel
      b.box(0.0, 0.95, 1.8, 1.39, 0.16, 3.6, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      return true;
    }

    case 'cw13mikveisrael': {
      // Sunlit cobbled Punda courtyard & low perimeter wall
      b.box(0, 0, 0, 10.6, 0.42, 9.8, 0xd6d3d1);
      b.box(0, 0.42, 4.3, 10.2, 1.1, 0.45, 0xfacc15); // Ochre yellow courtyard wall
      b.box(0, 0.42, 4.3, 2.2, 1.35, 0.55, 0xfef3c7); // Arched entry gate frame
      b.box(0, 0.42, 4.35, 1.2, 1.05, 0.55, 0x78350f); // Open teak courtyard portal
      // Main 1732 Snoa butter-yellow Dutch Colonial sanctuary walls
      const ochre = 0xfacc15;
      const ochreWarm = 0xeab308;
      const white = 0xf8fafc;
      const tile = 0xc2410c;
      const tileLight = 0xea580c;
      // Sacred pure white Caribbean sand sanctuary floor visible at front plaza & nave
      b.box(0, 0.44, -0.4, 6.2, 0.22, 6.2, 0xfffbeb);
      // Side & rear sanctuary walls
      b.box(-3.1, 0.44, -0.4, 0.55, 3.2, 6.2, ochre);
      b.box(3.1, 0.44, -0.4, 0.55, 3.2, 6.2, ochre);
      b.box(0, 0.44, -3.3, 6.7, 3.2, 0.55, ochreWarm);
      b.box(0, 0.44, 2.45, 6.7, 3.2, 0.55, ochre);
      // Iconic white Dutch Colonial pilasters & tall arched sanctuary windows
      for (const wx of [-2.0, -0.9, 0.9, 2.0]) {
        b.box(wx, 1.15, 2.75, 0.55, 1.6, 0.14, 0x1e293b);
        b.box(wx, 1.25, 2.79, 0.4, 1.35, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(wx, 2.78, 2.75, 0.65, 0.18, 0.18, white);
      }
      // Mahogany central entrance portal & carved pediment
      b.box(0, 0.65, 2.78, 1.05, 1.85, 0.2, 0x78350f);
      b.box(0, 2.55, 2.82, 1.35, 0.28, 0.22, white);
      // Terracotta pitched Dutch roof
      b.box(0, 3.64, -0.4, 7.2, 0.75, 6.6, tile);
      b.box(0, 4.39, -0.4, 5.4, 0.72, 6.4, tileLight);
      b.box(0, 5.11, -0.4, 3.6, 0.68, 6.2, tile);
      b.box(0, 5.79, -0.4, 1.8, 0.58, 6.0, tileLight);
      // Signature stepped & scrolled white-trimmed baroque Dutch gable on front & back
      for (const gz of [2.75, -3.55]) {
        b.box(0, 3.65, gz, 5.4, 0.55, 0.28, ochre);
        b.box(0, 4.2, gz, 4.2, 0.65, 0.28, ochre);
        b.box(0, 4.85, gz, 2.9, 0.65, 0.28, ochre);
        b.box(0, 5.5, gz, 1.7, 0.65, 0.28, ochre);
        b.box(0, 6.15, gz, 1.1, 0.45, 0.34, white); // White gable crest
        b.box(-2.2, 4.45, gz, 0.55, 0.22, 0.34, white);
        b.box(2.2, 4.45, gz, 0.55, 0.22, 0.34, white);
        b.box(0, 4.75, gz + (gz > 0 ? 0.16 : -0.16), 0.75, 0.75, 0.12, white); // Round oculus
      }
      // Mahogany ark & warm brass chandelier glow visible in side courtyard garden
      b.box(-4.2, 0.44, 1.6, 0.32, 2.1, 0.32, 0x78350f);
      b.box(-4.2, 2.5, 1.6, 1.35, 0.6, 1.35, 0x15803d);
      b.box(4.2, 0.44, 1.6, 0.32, 2.1, 0.32, 0x78350f);
      b.box(4.2, 2.5, 1.6, 1.35, 0.6, 1.35, 0x15803d);
      return true;
    }

    case 'cw13fortamsterdam': {
      // St. Anna Bay mouth & coral-stone sea foundation
      b.box(0, 0, 0, 11.4, 0.42, 10.2, 0x0284c7);
      b.box(0, 0.42, 0, 9.8, 0.75, 8.6, 0xd6d3d1); // Thick 1635 fortress bastion base
      // Star-fort projecting corner bastions overlooking the harbor
      b.corners(4.3, 0.42, 1.9, 1.55, 1.9, 0xa8a29e);
      b.box(0, 1.17, 4.0, 9.4, 0.95, 0.65, 0xb45309); // Sea-facing ochre parapet wall
      // Arched central harbor gateway opening into cobbled Fort Square
      b.box(0, 1.17, 4.05, 1.8, 1.1, 0.75, 0x1e293b);
      b.box(0, 2.27, 4.05, 2.3, 0.4, 0.8, 0xf8fafc);
      // Ochre-yellow Governor's Palace (north wing) with arched colonial loggia
      const yellow = 0xf59e0b;
      const cream = 0xfef3c7;
      const roof = 0xb91c1c;
      b.box(0, 1.17, -2.5, 7.6, 2.6, 2.4, yellow);
      b.box(0, 3.77, -2.5, 8.0, 0.68, 2.8, roof);
      b.box(0, 4.45, -2.5, 6.2, 0.6, 2.1, 0xdc2626);
      // Crisp white Dutch gable & arcaded verandah pillars
      b.box(0, 4.45, -1.25, 2.2, 0.95, 0.25, yellow);
      b.box(0, 5.4, -1.25, 1.3, 0.45, 0.3, cream);
      for (const px of [-2.8, -1.4, 0.0, 1.4, 2.8]) {
        b.box(px, 1.17, -1.15, 0.34, 2.5, 0.34, cream);
      }
      // East ministerial wing
      b.box(3.3, 1.17, 0.7, 1.8, 2.1, 4.4, 0xfbbf24);
      b.box(3.3, 3.27, 0.7, 2.0, 0.6, 4.6, roof);
      // West 1769 Fort Church with iconic embedded 1804 British cannonball!
      b.box(-3.2, 1.17, 0.7, 2.1, 2.35, 4.2, 0xfacc15);
      b.box(-3.2, 3.52, 0.7, 2.3, 0.72, 4.4, roof);
      b.box(-3.2, 4.24, 0.7, 1.3, 0.55, 3.6, 0xdc2626);
      b.box(-4.28, 2.15, 1.5, 0.28, 0.28, 0.28, 0x18181b); // Famous embedded cannonball
      // Curaçao flag mast standing in central Fort Square
      b.box(0, 1.17, 0.9, 0.16, 4.2, 0.16, 0xf8fafc);
      b.box(0.65, 4.75, 0.9, 1.15, 0.45, 0.1, 0x1d4ed8);
      b.box(0.65, 4.55, 0.9, 1.15, 0.14, 0.1, 0xfacc15);
      return true;
    }

    case 'cw13chobolobo': {
      // Warm arid Saliña estate terrace & paved courtyard
      b.box(0, 0, 0, 11.0, 0.42, 9.8, 0xd6d3d1);
      b.box(0, 0.42, -1.0, 8.6, 0.55, 6.2, 0xe7e5e4);
      // Signature canary-yellow 19th-century Landhuis mansion
      const canary = 0xfacc15;
      const white = 0xf8fafc;
      const redRoof = 0xc2410c;
      b.box(0, 0.97, -1.4, 6.4, 2.55, 4.2, canary);
      // Deep shaded front porch gallery with white columns
      for (const px of [-2.6, -1.3, 1.3, 2.6]) {
        b.box(px, 0.97, 0.95, 0.34, 2.5, 0.34, white);
      }
      b.box(0, 3.47, 0.95, 6.6, 0.26, 0.65, white);
      // Symmetrical sweeping twin front verandah staircases
      b.box(-1.6, 0.42, 1.95, 1.4, 0.55, 1.35, 0xe2e8f0);
      b.box(1.6, 0.42, 1.95, 1.4, 0.55, 1.35, 0xe2e8f0);
      b.box(0, 0.97, 1.45, 2.2, 0.72, 0.45, white); // Balustrade landing
      // Warm arched doorway & shuttered plantation windows
      b.box(0, 1.3, 0.74, 0.95, 1.65, 0.16, 0x78350f);
      for (const wx of [-2.0, 2.0]) {
        b.box(wx, 1.75, 0.74, 0.75, 1.05, 0.16, 0x15803d);
      }
      // Steep red terracotta hipped roof & curved Dutch center dormer gable
      b.box(0, 3.52, -1.3, 6.9, 0.78, 4.9, redRoof);
      b.box(0, 4.3, -1.4, 5.1, 0.72, 3.7, 0xea580c);
      b.box(0, 5.02, -1.4, 3.1, 0.58, 2.4, redRoof);
      b.box(0, 3.75, 1.15, 2.4, 1.15, 0.32, canary);
      b.box(0, 4.9, 1.15, 1.4, 0.52, 0.36, white);
      // Famous 1896 copper alembic pot still & glowing cobalt-blue Curaçao liqueur display in courtyard!
      b.box(3.4, 0.42, 2.6, 1.45, 1.45, 1.45, 0xb45309); // Copper cauldron base
      b.box(3.4, 1.87, 2.6, 1.05, 0.95, 1.05, 0xd97706); // Hammered copper dome
      b.box(3.4, 2.82, 2.6, 0.4, 1.0, 0.4, 0xf59e0b); // Swan-neck alembic pipe
      b.box(2.5, 3.45, 2.6, 1.5, 0.24, 0.24, 0xd97706);
      // Glowing sapphire-blue Curaçao liqueur bottles & Laraha orange tree
      for (const bx of [-3.6, -3.0, -2.4]) {
        b.box(bx, 0.42, 3.1, 0.36, 0.95, 0.36, 0x2563eb, { emissive: 0x3b82f6, emissiveIntensity: 0.85 });
      }
      b.box(-4.2, 0.42, -0.5, 0.35, 1.8, 0.35, 0x78350f);
      b.box(-4.2, 2.1, -0.5, 1.6, 1.15, 1.6, 0x15803d);
      b.box(-3.7, 2.45, 0.25, 0.28, 0.28, 0.28, 0xf97316); // Laraha bitter orange
      return true;
    }

    case 'cw13janthiel': {
      // Sunlit arid limestone shelf & twin pastel evaporation basins
      b.box(0, 0, 0, 11.4, 0.7, 9.8, 0xd6d3d1);
      // Shimmering rose-pink & pale aquamarine salt evaporation pans
      b.box(-2.4, 0.7, 0.5, 5.2, 0.28, 6.8, 0xf9a8d4, { opacity: 0.86 }); // Rose-pink brine pan
      b.box(2.7, 0.7, 0.5, 4.6, 0.28, 6.8, 0x67e8f9, { opacity: 0.82 }); // Pale turquoise salt pan
      // Weathered coral-limestone salt dikes partitioning the flats
      b.box(0.25, 0.7, 0.5, 0.65, 0.5, 7.2, 0xe7e5e4);
      b.box(-2.4, 0.7, 0.6, 5.2, 0.45, 0.5, 0xf5f5f4);
      // Crystalline white salt mounds & historic colonial salt-harvester coral-stone shed
      b.box(-4.1, 0.95, 3.1, 1.5, 0.75, 1.3, 0xf8fafc);
      b.box(-4.1, 1.7, 3.1, 0.9, 0.5, 0.85, 0xffffff);
      b.box(-4.2, 0.95, -1.6, 1.9, 1.45, 1.8, 0xfef3c7);
      b.box(-4.2, 2.4, -1.6, 2.1, 0.5, 2.0, 0xc2410c);
      // Arid cactus-dotted limestone hillside backdrop & emerald mangrove fringe
      b.box(0, 0.7, -3.7, 10.8, 1.8, 2.2, 0xa8a29e);
      b.box(-2.6, 2.5, -3.9, 4.8, 1.35, 1.8, 0x65a30d);
      b.box(2.8, 2.5, -3.8, 4.4, 1.2, 1.7, 0x4d7c0f);
      // Tall green kadushi cacti on ridge
      for (const cx of [-4.2, -1.6, 2.2, 4.3]) {
        b.box(cx, 3.5, -3.7, 0.28, 1.65, 0.28, 0x15803d);
        b.box(cx + 0.28, 4.2, -3.7, 0.22, 0.65, 0.22, 0x16a34a);
      }
      // Wooden birdwatcher's boardwalk & raised lookout shelter on right bank
      b.box(4.2, 0.7, 2.8, 2.0, 1.05, 2.4, 0x92400e);
      b.box(4.2, 1.75, 1.8, 2.0, 0.16, 0.16, 0xb45309);
      b.box(4.2, 1.75, 3.8, 2.0, 0.16, 0.16, 0xb45309);
      b.box(4.2, 3.1, 2.8, 2.2, 0.35, 2.4, 0x854d0e);
      // Four graceful coral-pink wild Caribbean flamingos wading in the rose brine!
      for (const [fx, fz] of [
        [-2.8, 2.1],
        [-1.3, -0.9],
        [1.8, 1.5],
        [2.9, -1.2],
      ]) {
        b.box(fx, 0.95, fz, 0.12, 0.95, 0.12, 0xfb7185); // Slender leg
        b.box(fx, 1.88, fz, 0.68, 0.45, 0.44, 0xf43f5e); // Coral-pink body
        b.box(fx + 0.34, 2.18, fz, 0.16, 0.85, 0.16, 0xfb7185); // S-curved neck
        b.box(fx + 0.48, 2.88, fz, 0.26, 0.2, 0.2, 0x18181b); // Dark-tipped beak
      }
      return true;
    }

    case 'cw13beekenburg': {
      // Deep turquoise Caracasbaai water & jagged limestone headland cliff
      b.box(0, 0, 0, 11.2, 0.42, 10.0, 0x0284c7);
      b.box(0, 0.42, 0, 10.6, 0.14, 9.2, 0x06b6d4, { opacity: 0.72 });
      b.box(0, 0.42, -0.4, 7.6, 1.65, 6.8, 0x78716c); // Rugged coral-limestone bluff
      b.box(0, 2.07, -0.4, 6.2, 0.75, 5.4, 0xa8a29e);
      // Lower terraced colonial stone gun battery guarding Spanish Water
      const stone = 0xd6d3d1;
      const ochre = 0xeab308;
      const brick = 0xb45309;
      b.box(0, 2.82, 0.6, 5.4, 1.15, 4.4, stone);
      b.box(0, 3.97, 2.65, 5.4, 0.45, 0.42, ochre);
      // Historic bronze cannons aiming seaward from lower battery
      for (const cx of [-1.7, 1.7]) {
        b.box(cx, 3.97, 2.95, 0.32, 0.3, 1.15, 0x27272a);
      }
      // Iconic 1703 cylindrical Fort Beekenburg coral-stone watchtower (octagonal stepped voxel drum)
      b.box(0, 3.97, -0.7, 3.4, 3.1, 3.4, stone);
      b.box(0, 3.97, -0.7, 4.0, 3.0, 2.1, stone);
      b.box(0, 3.97, -0.7, 2.1, 3.0, 4.0, stone);
      // Dutch ballast-brick ochre band & crenellated circular parapet
      b.box(0, 7.07, -0.7, 3.6, 0.5, 3.6, brick);
      b.box(0, 7.57, -0.7, 3.9, 0.55, 2.2, ochre);
      b.box(0, 7.57, -0.7, 2.2, 0.55, 3.9, ochre);
      b.box(0, 7.62, -0.7, 2.5, 0.52, 2.5, 0x57534e); // Recessed gun deck
      // Exterior stone staircase climbing onto the tower battlements
      b.box(-2.4, 4.0, -0.5, 0.7, 1.2, 1.6, 0xa8a29e);
      b.box(-2.4, 5.2, -1.2, 0.7, 1.1, 1.2, 0xa8a29e);
      // Flagpole & green divi scrub clinging to cliffside
      b.box(0.8, 8.1, -0.7, 0.14, 1.8, 0.14, 0xf8fafc);
      b.box(1.3, 9.4, -0.7, 0.9, 0.42, 0.1, 0x0284c7);
      b.box(3.3, 2.1, -2.5, 1.25, 0.85, 1.25, 0x15803d);
      return true;
    }

    case 'cw13playapiskado': {
      // Gin-clear aquamarine Westpunt cove & golden sandy seabed
      b.box(0, 0, 0, 11.4, 0.7, 10.0, 0x0284c7);
      b.box(0, 0.7, 0.8, 10.6, 0.28, 7.6, 0x22d3ee, { opacity: 0.74 });
      // Golden sandy beach & dramatic Bandabou coastal limestone cliff amphitheater
      b.box(0, 0.7, -3.0, 10.8, 0.65, 3.6, 0xfde68a);
      b.box(-3.6, 1.35, -3.7, 3.8, 2.8, 2.4, 0xa8a29e);
      b.box(3.6, 1.35, -3.7, 3.8, 2.6, 2.4, 0x78716c);
      b.box(0, 1.35, -4.1, 4.2, 2.1, 1.6, 0x9a8c7a);
      b.box(-3.6, 4.15, -3.7, 3.4, 0.85, 2.0, 0x15803d);
      b.box(3.6, 3.95, -3.7, 3.4, 0.85, 2.0, 0x16a34a);
      // Iconic weathered wooden fishermen's pier jutting straight into turquoise shallows
      const timber = 0x78350f;
      const deck = 0xa16207;
      for (const pz of [-1.4, 0.2, 1.8, 3.4]) {
        b.box(-0.75, 0.6, pz, 0.26, 1.2, 0.26, timber);
        b.box(0.75, 0.6, pz, 0.26, 1.2, 0.26, timber);
      }
      b.box(0, 1.75, 0.9, 1.9, 0.24, 5.6, deck);
      b.box(0, 1.75, 3.4, 2.9, 0.24, 1.4, deck); // T-shaped pier head
      // Beachside fishermen's sun-shelter & pastel blue cleaning hut
      b.box(0, 1.35, -2.5, 2.6, 0.2, 1.5, 0xd97706);
      b.box(-1.1, 1.35, -3.0, 0.2, 1.75, 0.2, timber);
      b.box(1.1, 1.35, -3.0, 0.2, 1.75, 0.2, timber);
      b.box(0, 3.05, -2.5, 3.0, 0.3, 1.9, 0x0ea5e9);
      // Two bright hand-painted Curaçao wooden fishing skiffs bobbing beside the pier
      b.box(-2.9, 0.9, 1.6, 1.2, 0.5, 2.8, 0xef4444); // Red & white fishing boat
      b.box(-2.9, 1.4, 1.6, 0.95, 0.26, 2.3, 0xf8fafc);
      b.box(3.1, 0.9, 0.8, 1.2, 0.5, 2.8, 0xfacc15); // Yellow & blue fishing boat
      b.box(3.1, 1.4, 0.8, 0.95, 0.26, 2.3, 0x0284c7);
      // Wild green sea turtles gliding through the transparent turquoise shallows!
      for (const [tx, tz] of [
        [-1.8, 3.5],
        [1.9, 3.1],
        [0.4, 4.4],
        [-3.5, 3.8],
      ]) {
        b.box(tx, 0.82, tz, 0.72, 0.26, 0.92, 0x15803d); // Olive-green carapace
        b.box(tx, 0.84, tz + 0.58, 0.26, 0.18, 0.3, 0x65a30d); // Turtle head
        b.box(tx - 0.5, 0.82, tz + 0.1, 0.35, 0.1, 0.24, 0x4d7c0f); // Left flipper
        b.box(tx + 0.5, 0.82, tz + 0.1, 0.35, 0.1, 0.24, 0x4d7c0f); // Right flipper
      }
      return true;
    }

    case 'cw13landhuisknip': {
      // Verdant Bandabou terraced hillside overlooking western Curaçao
      b.box(0, 0, 0, 11.2, 0.5, 9.8, 0x166534);
      b.box(0, 0.5, -0.5, 9.6, 0.65, 7.6, 0x15803d);
      b.box(0, 1.15, -0.5, 8.2, 0.32, 6.2, 0xd6d3d1); // Coral-stone heritage terrace
      // Restored 1693 ochre-and-white Landhuis Kenepa manor (Tula Museum)
      const ochre = 0xeab308;
      const white = 0xf8fafc;
      const roof = 0xb91c1c;
      b.box(0, 1.47, -1.2, 6.0, 2.35, 3.8, ochre);
      b.box(0, 1.47, 0.72, 6.0, 0.22, 0.35, white);
      // Crisp white Dutch shuttered windows & teak entrance door
      b.box(0, 1.75, 0.74, 0.95, 1.65, 0.18, 0x78350f);
      for (const wx of [-1.9, 1.9]) {
        b.box(wx, 2.15, 0.74, 0.8, 1.0, 0.16, white);
      }
      // Pitched red-terracotta roof & white stepped side gables
      b.box(0, 3.82, -1.2, 6.4, 0.72, 4.2, roof);
      b.box(0, 4.54, -1.2, 4.6, 0.65, 3.0, 0xdc2626);
      b.box(0, 5.19, -1.2, 2.6, 0.55, 1.8, roof);
      for (const gx of [-3.05, 3.05]) {
        b.box(gx, 3.82, -1.2, 0.26, 1.4, 2.6, white);
      }
      // Grand symmetrical ceremonial double entry staircase
      b.box(-1.55, 1.15, 1.55, 1.25, 0.65, 1.35, 0xe7e5e4);
      b.box(1.55, 1.15, 1.55, 1.25, 0.65, 1.35, 0xe7e5e4);
      // Historic whitewashed courtyard heritage wall & bronze Tula Freedom Statue
      b.box(-3.6, 1.47, 2.5, 2.2, 1.1, 0.45, white);
      b.box(3.4, 1.47, 2.5, 2.2, 1.1, 0.45, white);
      // Tula commemorative bronze sculpture on stone pedestal in foreground terrace
      b.box(0, 1.47, 2.7, 1.1, 0.75, 1.1, 0x57534e);
      b.box(0, 2.22, 2.7, 0.48, 1.35, 0.42, 0x92400e); // Standing bronze figure
      b.box(0.32, 3.15, 2.7, 0.22, 0.65, 0.22, 0xb45309); // Raised arm of liberty
      b.box(0, 3.58, 2.7, 0.34, 0.34, 0.34, 0x92400e);
      return true;
    }

    // ==========================================
    // 🇦🇼 ARUBA (+8)
    // ==========================================
    case 'aw13fortzoutman': {
      // Downtown Oranjestad limestone plaza & raised coral-stone foundation
      b.box(0, 0, 0, 10.8, 0.68, 9.8, 0xe7e5e4);
      // 1798 Fort Zoutman stout ochre-and-coral stone perimeter bastion walls
      const wall = 0xf59e0b;
      const stone = 0xd6d3d1;
      const cream = 0xfef3c7;
      b.box(0, 0.68, -3.2, 8.2, 2.25, 1.0, wall);
      b.box(-3.7, 0.68, 0.2, 1.0, 2.25, 7.0, wall);
      b.box(3.7, 0.68, 0.2, 1.0, 2.25, 7.0, wall);
      b.box(-2.2, 0.68, 3.3, 3.4, 2.05, 0.95, wall);
      b.box(2.2, 0.68, 3.3, 3.4, 2.05, 0.95, wall);
      // Corner defense bastions & arched downtown entry gatehouse
      b.corners(3.8, 0.68, 1.45, 2.45, 1.45, stone);
      b.box(0, 2.35, 3.3, 2.2, 0.65, 1.0, cream);
      // Crenellated stone merlons along the 1798 fort parapet
      for (const mx of [-3.2, -1.6, 0.0, 1.6, 3.2]) {
        b.box(mx, 2.93, -3.2, 0.78, 0.48, 0.95, stone);
      }
      // Interior cobblestone Bon Bini Festival courtyard & Historical Museum pavilion
      b.box(0, 0.68, 0.2, 6.4, 0.24, 5.8, 0xa8a29e);
      b.box(-1.6, 0.92, -1.2, 3.1, 2.05, 2.9, cream);
      b.box(-1.6, 2.97, -1.2, 3.3, 0.65, 3.1, 0xb91c1c);
      // Iconic 1868 Willem III Square Clock & Harbor Lighthouse Tower (Aruba's crown jewel)
      b.box(1.5, 0.68, -0.5, 2.8, 3.0, 2.8, stone); // Lower battered stone tower base
      b.box(1.5, 3.68, -0.5, 2.35, 2.8, 2.35, cream); // Upper clock shaft
      b.box(1.5, 6.48, -0.5, 2.7, 0.38, 2.7, 0x94a3b8); // Watch gallery balcony
      // Luminous clock dials on tower faces
      b.box(1.5, 4.95, 0.72, 0.95, 0.95, 0.14, 0xf8fafc);
      b.box(1.5, 4.95, 0.8, 0.65, 0.65, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(2.72, 4.95, -0.5, 0.14, 0.95, 0.95, 0xf8fafc);
      // Glowing harbor lantern & verdigris copper-green dome cupola
      b.box(1.5, 6.86, -0.5, 1.5, 1.15, 1.5, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
      b.box(1.5, 8.01, -0.5, 1.75, 0.65, 1.75, 0x0d9488);
      b.box(1.5, 8.66, -0.5, 1.05, 0.55, 1.05, 0x14b8a6);
      b.box(1.5, 9.21, -0.5, 0.22, 0.8, 0.22, 0xf59e0b);
      return true;
    }

    case 'aw13altovista': {
      // Sun-baked Noord desert hilltop plateau & cobalt northern sea edge
      b.box(0, 0, -2.8, 11.2, 0.4, 3.6, 0x1d4ed8); // Deep north coast ocean horizon
      b.box(0, 0, 0.8, 11.2, 0.65, 7.6, 0xd6b88e); // Arid coral-sand bluff
      b.box(0, 0.65, 0.2, 8.8, 0.45, 6.2, 0xe7dcc8);
      // Iconic sunflower-yellow Alto Vista Pilgrims' Chapel
      const yellow = 0xfacc15;
      const white = 0xf8fafc;
      const roof = 0xb91c1c;
      b.box(0, 1.1, -0.6, 3.6, 2.55, 5.2, yellow);
      // Steep terracotta pitched chapel roof
      b.box(0, 3.65, -0.6, 4.1, 0.68, 5.5, roof);
      b.box(0, 4.33, -0.6, 2.7, 0.62, 5.3, 0xdc2626);
      b.box(0, 4.95, -0.6, 1.3, 0.52, 5.1, roof);
      // Crisp white front gable, arched chapel doorway & cross-crowned bell-cote
      b.box(0, 3.65, 2.02, 3.7, 0.65, 0.24, yellow);
      b.box(0, 4.3, 2.02, 2.4, 0.65, 0.24, yellow);
      b.box(0, 4.95, 2.02, 1.35, 0.85, 0.26, white); // White bell belfry
      b.box(0, 5.15, 2.04, 0.45, 0.45, 0.3, 0xd97706); // Hanging bronze bell
      b.box(0, 5.8, 2.02, 0.22, 1.05, 0.22, white); // Tall summit cross
      b.box(0, 6.45, 2.02, 0.72, 0.2, 0.22, white);
      b.box(0, 1.15, 2.06, 1.15, 1.85, 0.18, 0x78350f); // Open wooden doors
      b.box(0, 1.45, 2.1, 0.75, 1.3, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Famous coral-stone Peace Labyrinth ring beside the chapel
      b.box(3.4, 1.1, 1.6, 2.4, 0.18, 2.4, 0xa8a29e);
      b.box(3.4, 1.28, 1.6, 1.5, 0.14, 1.5, 0xfef3c7);
      b.box(3.4, 1.42, 1.6, 0.6, 0.14, 0.6, 0x78716c);
      // Tall green Aruban kadushi organ-pipe cacti & white wayside pilgrim cross
      b.box(-3.6, 1.1, 2.5, 0.22, 1.6, 0.22, white);
      b.box(-3.6, 2.25, 2.5, 0.75, 0.18, 0.18, white);
      for (const [cx, cz] of [
        [-3.9, -1.6],
        [-3.1, -2.2],
        [3.8, -1.8],
      ]) {
        b.box(cx, 1.1, cz, 0.28, 2.1, 0.28, 0x15803d);
        b.box(cx + 0.3, 1.85, cz, 0.22, 0.85, 0.22, 0x16a34a);
      }
      return true;
    }

    case 'aw13bushiribana': {
      // Wild indigo northern Atlantic surf crashing into jagged coastal cliffs
      b.box(0, 0, 2.6, 11.4, 0.42, 4.8, 0x1e3a8a);
      b.box(0, 0.42, 2.2, 10.6, 0.24, 1.8, 0xf0f9ff, { opacity: 0.85 }); // White crashing foam
      // Rugged dark volcanic & sun-bleached desert bluff
      b.box(0, 0, -1.6, 11.4, 1.15, 6.2, 0x78716c);
      b.box(0, 1.15, -1.6, 9.6, 0.55, 5.2, 0xb4966c);
      // Dramatic 1872 Bushiribana fortress-like coral-and-diorite gold smelter ruins
      const stone = 0xa8a29e;
      const darkStone = 0x78716c;
      const sandStone = 0xd6c3a5;
      // Tall jagged back & side stone walls with open sky-framed window arches
      b.box(0, 1.7, -3.2, 6.8, 3.2, 0.75, stone);
      b.box(-3.1, 1.7, -0.9, 0.75, 3.5, 4.4, darkStone);
      b.box(3.1, 1.7, -1.2, 0.75, 2.8, 3.8, stone);
      // Broken front parapet walls with arched smelter doorway & window openings
      b.box(-2.0, 1.7, 1.0, 1.8, 2.8, 0.7, sandStone);
      b.box(2.0, 1.7, 1.0, 1.8, 2.3, 0.7, sandStone);
      b.box(0, 3.7, 1.0, 2.6, 0.75, 0.68, stone); // Stone arch lintel over central portal
      // Ruined jagged upper battlements & industrial furnace stack
      b.box(-2.6, 4.9, -2.7, 1.7, 1.6, 1.7, darkStone); // Stone smelter chimney base
      b.box(-2.6, 6.5, -2.7, 1.25, 1.25, 1.25, stone);
      b.box(1.4, 4.9, -3.2, 2.1, 0.85, 0.72, sandStone);
      // Interior stone ore-crushing trough & golden ore gleam
      b.box(0.5, 1.7, -1.1, 2.2, 0.85, 1.6, 0x57534e);
      b.box(0.5, 2.55, -1.1, 0.9, 0.25, 0.8, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      // Coastal cacti clinging to the rocky bluff
      b.box(4.4, 1.7, 0.2, 0.26, 1.5, 0.26, 0x15803d);
      b.box(-4.5, 1.7, -0.2, 0.26, 1.3, 0.26, 0x16a34a);
      return true;
    }

    case 'aw13casibari': {
      // Flat arid Paradera desert floor & garden path
      b.box(0, 0, 0, 11.2, 0.45, 9.8, 0xd6b88e);
      b.box(0, 0.45, 2.6, 2.8, 0.16, 4.2, 0xe7e5e4);
      // Colossal rounded quartz-diorite Casibari monolith cluster forming a natural arch!
      const rock = 0xa8a29e;
      const warmRock = 0x9a8c7a;
      const darkRock = 0x78716c;
      // Massive left megalith stack
      b.box(-2.6, 0.45, -0.4, 3.6, 2.4, 3.5, darkRock);
      b.box(-2.5, 2.85, -0.5, 3.0, 2.0, 2.9, rock);
      b.box(-2.2, 4.85, -0.6, 2.1, 1.15, 2.0, warmRock);
      // Massive right megalith stack
      b.box(2.7, 0.45, -0.2, 3.4, 2.2, 3.2, warmRock);
      b.box(2.6, 2.65, -0.3, 2.7, 1.85, 2.5, rock);
      // Giant balanced capstone monolith bridging over a shaded desert tunnel
      b.box(0.1, 3.85, -0.4, 4.6, 1.65, 2.6, warmRock);
      b.box(0.0, 5.5, -0.5, 3.2, 0.95, 2.0, rock);
      // Rear towering summit boulder & steel lookout railing
      b.box(-0.2, 0.45, -2.9, 4.0, 3.6, 2.4, darkRock);
      b.box(-0.2, 4.05, -2.8, 3.2, 2.3, 2.0, rock);
      b.box(-0.2, 6.45, -2.2, 2.0, 0.14, 0.14, 0x334155); // Lookout rail
      // Carved stone stairway climbing right side up to summit terrace
      for (let i = 0; i < 6; i++) {
        b.box(3.8 - i * 0.45, 0.5 + i * 0.72, 2.3 - i * 0.65, 1.1, 0.42, 0.85, 0xd6d3d1);
      }
      // Giant green Aruban organ-pipe cacti & golden desert aloe framing the trail
      for (const [cx, cz, ch] of [
        [-4.5, 2.4, 2.4],
        [-3.8, 3.1, 1.7],
        [4.5, 2.2, 2.2],
        [4.1, -2.6, 2.0],
      ]) {
        b.box(cx, 0.45, cz, 0.3, ch, 0.3, 0x15803d);
        b.box(cx + 0.28, 0.45 + ch * 0.55, cz, 0.22, ch * 0.4, 0.22, 0x16a34a);
      }
      return true;
    }

    case 'aw13hooiberg': {
      // Central Aruba Santa Cruz plains
      b.box(0, 0, 0, 11.4, 0.45, 10.2, 0xd6b88e);
      // Symmetrical 165 m conical "Haystack" volcanic plug (hooibergite strata + arid scrub)
      const tiers: [number, number, number, number][] = [
        [8.6, 1.0, 8.2, 0x78716c],
        [7.2, 1.0, 6.8, 0x65a30d],
        [5.9, 1.0, 5.6, 0x854d0e],
        [4.7, 1.0, 4.5, 0x4d7c0f],
        [3.6, 1.0, 3.5, 0x78716c],
        [2.6, 0.95, 2.5, 0x65a30d],
        [1.7, 0.85, 1.7, 0x854d0e],
      ];
      let y = 0.45;
      for (const [w, h, d, col] of tiers) {
        b.box(0, y, -0.3, w, h, d, col);
        y += h;
      }
      // Famous 562-step white concrete staircase cutting straight up the front slope!
      for (let i = 0; i < 10; i++) {
        const sy = 0.55 + i * 0.66;
        const sz = 4.0 - i * 0.37;
        const sx = i % 2 === 0 ? -0.15 : 0.15;
        b.box(sx, sy, sz, 0.95, 0.34, 0.6, 0xf8fafc);
      }
      // Mid-mountain pastel lookout gazebo resting along the staircase
      b.box(1.9, 3.45, 2.1, 1.4, 0.22, 1.4, 0xe7e5e4);
      b.box(1.35, 3.67, 2.65, 0.14, 0.95, 0.14, 0xf8fafc);
      b.box(2.45, 3.67, 2.65, 0.14, 0.95, 0.14, 0xf8fafc);
      b.box(1.9, 4.62, 2.1, 1.65, 0.35, 1.65, 0xf59e0b);
      // Iconic summit viewing platform & red-and-white telecom beacon mast
      b.box(0, 7.25, -0.3, 1.5, 0.25, 1.5, 0xe2e8f0);
      b.box(-0.35, 7.5, -0.4, 0.22, 2.1, 0.22, 0xdc2626);
      b.box(-0.35, 8.6, -0.4, 0.24, 0.55, 0.24, 0xf8fafc);
      b.box(-0.35, 9.6, -0.4, 0.28, 0.28, 0.28, 0xfef08a, { emissive: 0xef4444, emissiveIntensity: 0.9 });
      // Surrounding Santa Cruz cacti & divi scrub
      for (const [cx, cz] of [
        [-4.5, 3.5],
        [4.4, 3.2],
        [-4.6, -3.2],
      ]) {
        b.box(cx, 0.45, cz, 0.26, 1.45, 0.26, 0x15803d);
      }
      return true;
    }

    case 'aw13fonteincave': {
      // Arid Arikok coastal terrace & rare crystal freshwater oasis spring outside cave
      b.box(0, 0, 0, 11.2, 0.45, 9.8, 0xd6b88e);
      b.box(2.4, 0.44, 2.8, 4.2, 0.2, 2.8, 0x06b6d4, { opacity: 0.85 }); // Natural spring pond
      b.box(-2.4, 0.45, 3.0, 3.2, 0.18, 2.2, 0xe7e5e4); // Limestone entry trail
      // Uplifted coral-limestone cliff escarpment framing the dark Fontein Cave mouth
      const lime = 0xd6c3a5;
      const limeDark = 0xa8a29e;
      const cliffTop = 0xb4966c;
      // Left cliff buttress
      b.box(-3.6, 0.45, -1.2, 3.4, 5.1, 5.4, lime);
      // Right cliff buttress
      b.box(3.6, 0.45, -1.2, 3.4, 5.1, 5.4, limeDark);
      // Deep shadowed inner cavern back wall & vaulted limestone roof slab
      b.box(0, 0.45, -3.6, 4.6, 4.2, 1.2, 0x44403c);
      b.box(0, 4.35, -1.2, 10.6, 1.45, 5.6, cliffTop);
      b.box(0, 5.8, -1.4, 8.8, 0.75, 4.4, 0x65a30d); // Arid green cliff crown
      // Sculpted limestone stalactites hanging from the cavern vault
      for (const [sx, sh] of [
        [-1.3, 1.1],
        [-0.3, 1.45],
        [0.8, 1.0],
        [1.5, 1.3],
      ]) {
        b.box(sx, 4.35 - sh, 0.6, 0.34, sh, 0.34, 0xfef3c7);
      }
      // Illuminated Caquetío Arawak terracotta-red indigenous pictographs on cavern wall!
      b.box(0, 1.65, -2.92, 3.4, 2.0, 0.16, 0xe7dcc8); // Pale limestone canvas panel
      b.box(-0.9, 2.45, -2.8, 0.65, 0.65, 0.1, 0xb91c1c, { emissive: 0x991b1b, emissiveIntensity: 0.4 }); // Sun motif
      b.box(0.0, 2.6, -2.8, 0.45, 0.8, 0.1, 0xdc2626, { emissive: 0x991b1b, emissiveIntensity: 0.4 }); // Handprint / spirit
      b.box(0.95, 2.35, -2.8, 0.7, 0.55, 0.1, 0xb91c1c, { emissive: 0x991b1b, emissiveIntensity: 0.4 }); // Geometric spiral
      // Lush emerald oasis palms growing beside the desert spring
      for (const [px, pz] of [
        [4.5, 3.4],
        [0.4, 3.9],
      ]) {
        b.box(px, 0.45, pz, 0.28, 2.2, 0.28, 0x78350f);
        b.box(px, 2.6, pz, 1.5, 0.6, 1.5, 0x15803d);
      }
      return true;
    }

    case 'aw13sannicolas': {
      // Sun-drenched Main Street promenade in Aruba's "Sunrise City"
      b.box(0, 0, 0, 11.4, 0.65, 9.8, 0xe2e8f0);
      b.box(0, 0.65, 1.6, 10.6, 0.18, 3.4, 0xf1f5f9); // Pedestrian art promenade
      // Row of Art Deco San Nicolas heritage facades transformed with kaleidoscopic murals!
      // Mural Building 1: Cobalt & turquoise sea-turtle mural
      b.box(-3.6, 0.65, -2.0, 3.2, 4.1, 3.0, 0x0284c7);
      b.box(-3.6, 1.6, -0.46, 2.3, 1.7, 0.14, 0x22d3ee);
      b.box(-3.6, 1.95, -0.38, 1.3, 0.95, 0.12, 0xfacc15);
      b.box(-3.6, 4.75, -2.0, 3.4, 0.45, 3.2, 0xf8fafc); // Art Deco parapet
      // Mural Building 2: Vibrant magenta, marigold & purple Caribbean portrait mural
      b.box(-0.3, 0.65, -2.1, 3.3, 4.8, 3.2, 0xdb2777);
      b.box(-0.3, 1.7, -0.46, 2.4, 2.4, 0.14, 0xf97316);
      b.box(-0.3, 2.5, -0.38, 1.5, 1.2, 0.12, 0x7c3aed);
      b.box(-0.3, 5.45, -2.1, 2.2, 0.65, 2.8, 0xfacc15); // Stepped Art Deco crown
      // Mural Building 3: Emerald & gold tropical music mural + sidewalk café awning
      b.box(3.1, 0.65, -2.0, 3.2, 3.9, 3.0, 0x0d9488);
      b.box(3.1, 1.6, -0.46, 2.2, 1.8, 0.14, 0xf59e0b);
      b.box(3.1, 2.1, -0.38, 1.2, 0.9, 0.12, 0xef4444);
      b.box(3.1, 2.25, 0.05, 2.8, 0.22, 0.95, 0xf43f5e); // Café sun awning
      // Iconic Monumental Crimson "Anchor in Memory of All Seamen" on limestone plinth!
      b.box(2.6, 0.65, 2.6, 3.0, 0.85, 2.5, 0xd6d3d1); // Stepped memorial pedestal
      const red = 0xdc2626;
      const brightRed = 0xef4444;
      b.box(2.6, 1.5, 2.6, 0.58, 4.1, 0.58, red); // Vertical anchor shank
      b.box(2.6, 4.8, 2.6, 2.5, 0.45, 0.48, brightRed); // Top anchor stock crossbar
      b.box(2.6, 5.55, 2.6, 0.9, 0.78, 0.44, red); // Shackle ring
      // Sweeping curved lower anchor flukes
      b.box(2.6, 1.65, 2.6, 2.9, 0.5, 0.54, brightRed);
      b.box(1.2, 2.15, 2.6, 0.54, 1.2, 0.54, red);
      b.box(4.0, 2.15, 2.6, 0.54, 1.2, 0.54, red);
      // Colorful street art kiosk & tropical palm framing the promenade
      b.box(-2.6, 0.65, 2.8, 1.8, 1.35, 1.4, 0x7c3aed);
      b.box(-2.6, 2.0, 2.8, 2.1, 0.35, 1.7, 0xfacc15);
      b.box(-4.4, 0.65, 2.9, 0.28, 2.2, 0.28, 0x78350f);
      b.box(-4.4, 2.8, 2.9, 1.6, 0.58, 1.6, 0x16a34a);
      return true;
    }

    case 'aw13antillawreck': {
      // Sandy Malmok seabed & crystalline turquoise water volume
      b.box(0, 0, 0, 11.4, 0.5, 9.6, 0xfde68a); // Sun-dappled sandy ocean floor
      b.box(0, 0.5, 0, 11.2, 3.0, 9.2, 0x06b6d4, { opacity: 0.28 }); // Clear underwater sea cube
      b.box(0, 3.5, 0, 11.2, 0.14, 9.2, 0x67e8f9, { opacity: 0.55 }); // Shimmering water surface
      // 121 m SS Antilla 1940 freighter hull resting tilted on its port side!
      const rust = 0x7c2d12;
      const rustLight = 0x9a3412;
      const steel = 0x44403c;
      // Tilted lower port hull & deckhouse superstructure
      b.box(-0.4, 0.52, 0.0, 8.2, 1.35, 2.6, rust);
      b.box(3.9, 0.75, 0.1, 1.8, 1.35, 1.8, rustLight); // Sharp freighter bow prow
      b.box(4.8, 1.0, 0.1, 0.9, 1.15, 1.0, steel);
      b.box(-4.5, 0.55, -0.1, 1.3, 1.1, 2.1, steel); // Stern hull
      // Upper starboard hull rising dramatically close to the surface
      b.box(-0.2, 1.87, -0.45, 7.6, 1.05, 1.65, rustLight);
      // Bridge superstructure, cargo holds & angled ship masts
      b.box(-0.8, 2.92, -0.4, 2.3, 0.85, 1.35, steel);
      b.box(1.9, 2.4, 0.6, 0.24, 1.8, 0.24, 0x78716c); // Tilted forward mast
      b.box(-3.1, 2.3, 0.5, 0.24, 1.6, 0.24, 0x78716c); // Aft mast
      // Vibrant orange tube sponges, brain corals & lavender sea fans encrusting the shipwreck!
      for (const [cx, cy, cz, col] of [
        [2.6, 2.9, -0.4, 0xf97316],
        [0.9, 2.95, -0.5, 0xea580c],
        [-2.2, 2.92, -0.3, 0xf97316],
        [-3.6, 1.75, 0.8, 0xa855f7],
        [1.4, 1.1, 1.6, 0xec4899],
        [-1.8, 0.9, 1.8, 0x22c55e],
      ]) {
        b.box(cx, cy, cz, 0.65, 0.72, 0.65, col);
      }
      // Schooling bright yellowtail reef fish & snorkeler skiff on surface
      for (const [fx, fy, fz] of [
        [-0.8, 2.5, 2.2],
        [0.4, 2.7, 2.5],
        [1.6, 2.3, 2.3],
      ]) {
        b.box(fx, fy, fz, 0.42, 0.18, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      }
      b.box(-3.4, 3.64, 2.6, 1.9, 0.32, 0.8, 0xf8fafc); // Catamaran dive boat above wreck
      return true;
    }

    // ==========================================
    // 🇹🇹 TRINIDAD AND TOBAGO (+8)
    // ==========================================
    case 'tt13redhouse': {
      // Leafy Woodford Square lawn & travertine parliamentary plaza
      b.box(0, 0, 0, 11.4, 0.42, 9.6, 0x15803d);
      b.box(0, 0.42, 0.2, 9.8, 0.24, 7.6, 0xe7e5e4);
      // Signature vermilion-crimson Beaux-Arts Red House wings & central rotunda
      const crimson = 0xb91c1c;
      const redBright = 0xdc2626;
      const white = 0xf8fafc;
      const slate = 0x475569;
      // Grand symmetrical north & south parliamentary wings
      b.box(0, 0.66, -0.6, 8.6, 2.8, 3.6, crimson);
      b.box(0, 3.46, -0.6, 9.0, 0.32, 4.0, white); // Crisp white cornice
      b.box(0, 3.78, -0.6, 8.2, 0.55, 3.2, slate); // Pitched slate roof
      // Crisp white Corinthian colonnades along the front parliamentary facade
      for (const px of [-3.8, -2.8, -1.8, 1.8, 2.8, 3.8]) {
        b.box(px, 0.66, 1.38, 0.28, 2.75, 0.28, white);
      }
      // Projecting grand central portico & triangular classical pediment
      b.box(0, 0.66, 1.4, 3.2, 2.8, 1.1, redBright);
      for (const px of [-1.2, -0.4, 0.4, 1.2]) {
        b.box(px, 0.66, 2.1, 0.28, 2.75, 0.28, white);
      }
      b.box(0, 3.46, 1.9, 3.6, 0.3, 1.1, white);
      b.box(0, 3.76, 1.95, 2.4, 0.45, 0.5, white);
      b.box(0, 4.21, 1.95, 1.2, 0.32, 0.45, white);
      // Warm glowing parliamentary chamber windows
      for (const wx of [-3.3, -2.3, 2.3, 3.3]) {
        b.box(wx, 1.45, 1.25, 0.48, 1.1, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Iconic soaring Red House central rotunda drum, dome & golden weathervane
      b.box(0, 4.33, -0.6, 2.8, 1.35, 2.8, white);
      b.box(0, 5.68, -0.6, 2.5, 0.95, 2.5, crimson);
      b.box(0, 6.63, -0.6, 1.75, 0.72, 1.75, redBright);
      b.box(0, 7.35, -0.6, 0.85, 0.55, 0.85, white);
      b.box(0, 7.9, -0.6, 0.22, 0.95, 0.22, 0xf59e0b);
      // Tropical Woodford Square royal palms flanking front lawn
      for (const px of [-4.6, 4.6]) {
        b.box(px, 0.42, 3.3, 0.28, 2.0, 0.28, 0x78350f);
        b.box(px, 2.4, 3.3, 1.35, 0.55, 1.35, 0x16a34a);
      }
      return true;
    }

    case 'tt13templesea': {
      // Shimmering Gulf of Paria ocean water
      b.box(0, 0, 0, 11.4, 0.45, 10.2, 0x0284c7);
      b.box(0, 0.44, 0, 10.8, 0.14, 9.6, 0x38bdf8, { opacity: 0.65 });
      // Hand-reclaimed stone islet platform & narrow ocean causeway pier
      b.box(0, 0.45, -1.6, 5.8, 0.72, 5.6, 0xd6d3d1); // Temple island terrace
      b.box(0, 0.45, 2.8, 1.7, 0.62, 4.4, 0xe7e5e4); // Narrow causeway from Waterloo shore
      b.box(0, 0.45, 4.7, 4.4, 0.55, 1.1, 0x15803d); // Shoreline embankment
      // Luminous white-and-saffron Sewdass Sadhu Temple in the Sea
      const white = 0xf8fafc;
      const saffron = 0xf97316;
      const gold = 0xfacc15;
      b.box(0, 1.17, -1.6, 4.2, 2.15, 4.0, white);
      b.box(0, 1.17, 0.42, 4.2, 0.26, 0.24, saffron);
      b.box(0, 3.32, -1.6, 4.5, 0.34, 4.3, saffron);
      // Arched sanctum entrance & warm devotional glow
      b.box(0, 1.35, 0.44, 1.15, 1.65, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Tiered sculpted Hindu Shikhara spire & golden kalasha finial
      b.box(0, 3.66, -1.6, 3.0, 0.95, 3.0, white);
      b.box(0, 4.61, -1.6, 2.3, 0.9, 2.3, 0xfef3c7);
      b.box(0, 5.51, -1.6, 1.65, 0.85, 1.65, saffron);
      b.box(0, 6.36, -1.6, 1.05, 0.72, 1.05, white);
      b.box(0, 7.08, -1.6, 0.55, 0.62, 0.55, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Flanking mini corner chhatri domes on temple terrace
      for (const [cx, cz] of [
        [-1.9, 0.1],
        [1.9, 0.1],
        [-1.9, -3.3],
        [1.9, -3.3],
      ]) {
        b.box(cx, 3.66, cz, 0.65, 0.55, 0.65, white);
        b.box(cx, 4.21, cz, 0.45, 0.35, 0.45, gold);
      }
      // Iconic fluttering red, white & saffron bamboo jhandi prayer flags lining the causeway!
      const flagCols = [0xdc2626, 0xf97316, 0xfacc15, 0xf8fafc];
      for (let i = 0; i < 4; i++) {
        const fz = 1.6 + i * 0.9;
        b.box(-0.92, 1.05, fz, 0.08, 1.85, 0.08, 0x78350f);
        b.box(-1.22, 2.55, fz, 0.55, 0.36, 0.08, flagCols[i]);
        b.box(0.92, 1.05, fz, 0.08, 1.85, 0.08, 0x78350f);
        b.box(1.22, 2.55, fz, 0.55, 0.36, 0.08, flagCols[(i + 2) % 4]);
      }
      return true;
    }

    case 'tt13hanumanmurti': {
      // Sunlit Carapichaima temple plaza & emerald sugarcane border
      b.box(0, 0, 0, 11.4, 0.65, 9.8, 0x15803d);
      b.box(0, 0.65, 0, 9.8, 0.35, 8.4, 0xf5f5f4);
      // Lotus reflection pool in foreground courtyard
      b.box(-0.2, 0.95, 3.1, 4.8, 0.16, 1.8, 0x38bdf8, { opacity: 0.82 });
      // Towering 85-foot (26 m) Coral-Pink Karya Siddhi Lord Hanuman Murti (left-center)
      const coral = 0xfb7185;
      const terracotta = 0xf43f5e;
      const gold = 0xfacc15;
      const cream = 0xfef3c7;
      // Grand three-tiered lotus stone pedestal
      b.box(-2.2, 1.0, -0.6, 3.8, 1.1, 3.6, cream);
      b.box(-2.2, 2.1, -0.6, 3.0, 0.75, 2.8, terracotta);
      // Sculpted heroic standing figure in coral-pink with golden ornaments
      b.box(-2.65, 2.85, -0.6, 0.76, 2.2, 0.8, coral); // Left leg
      b.box(-1.75, 2.85, -0.6, 0.76, 2.2, 0.8, coral); // Right leg
      b.box(-2.2, 4.2, -0.6, 1.95, 0.9, 1.05, gold); // Golden dhoti sash
      b.box(-2.2, 5.1, -0.6, 2.2, 2.2, 1.25, coral); // Broad heroic torso
      b.box(-2.2, 6.05, 0.05, 1.4, 0.58, 0.16, gold); // Golden chest garland
      b.box(-3.55, 5.3, -0.5, 0.58, 1.85, 0.62, coral); // Left arm holding golden gada mace
      b.box(-3.7, 2.85, -0.1, 0.28, 3.7, 0.28, gold); // Golden gada mace shaft
      b.box(-3.7, 2.4, -0.1, 0.8, 0.8, 0.8, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      b.box(-0.9, 5.45, -0.3, 0.58, 1.55, 0.62, coral); // Right blessing hand
      b.box(-2.2, 7.3, -0.6, 1.1, 1.1, 1.05, coral); // Head
      b.box(-2.2, 8.4, -0.6, 0.9, 1.15, 0.9, gold, { emissive: 0xeab308, emissiveIntensity: 0.45 }); // Ornate golden crown
      // Adjacent Dravidian Dattatreya Mandir in vibrant rose-pink & cream (right side)
      b.box(2.5, 1.0, -0.8, 4.0, 2.6, 4.4, cream);
      b.box(2.5, 3.6, -0.8, 3.5, 0.95, 3.8, terracotta);
      b.box(2.5, 4.55, -0.8, 2.6, 0.9, 2.9, coral);
      b.box(2.5, 5.45, -0.8, 1.8, 0.8, 2.0, cream);
      b.box(2.5, 6.25, -0.8, 1.05, 0.72, 1.1, gold); // Golden temple dome finial
      b.box(2.5, 1.55, 1.44, 1.15, 1.65, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      // Ornate Dravidian entrance gopuram archway
      b.box(3.2, 1.0, 3.1, 2.1, 1.8, 0.9, terracotta);
      b.box(3.2, 2.8, 3.1, 1.5, 0.75, 0.75, gold);
      return true;
    }

    case 'tt13sanfernandohill': {
      // Gulf of Paria western rim & San Fernando hillside apron
      b.box(-4.4, 0, 0, 2.6, 0.42, 9.6, 0x0284c7); // Gulf of Paria sea strip
      b.box(1.3, 0, 0, 8.8, 0.48, 9.6, 0x166534);
      // Dramatic 192 m San Fernando Hill sculpted limestone-quarry terraces & emerald crown
      const ochre = 0xeab308;
      const paleLime = 0xfef3c7;
      const clay = 0xd97706;
      const forest = 0x15803d;
      b.box(0.8, 0.48, -0.2, 7.8, 1.15, 7.6, forest);
      // Signature stepped pale-gold quarry cliff strata carved into southern face
      b.box(0.6, 1.63, 0.1, 6.8, 1.05, 6.4, ochre);
      b.box(0.5, 2.68, -0.1, 5.8, 1.0, 5.4, paleLime);
      b.box(0.5, 3.68, -0.3, 4.8, 0.95, 4.5, clay);
      b.box(0.4, 4.63, -0.4, 4.0, 0.9, 3.8, paleLime);
      // Lush emerald flat-topped Anaparima summit park plateau
      b.box(0.4, 5.53, -0.4, 3.8, 0.65, 3.6, 0x16a34a);
      // Summit overlook pavilion & historic viewing gazebo
      b.box(0.4, 6.18, -0.4, 1.9, 0.2, 1.7, 0xe7e5e4);
      for (const [px, pz] of [
        [-0.4, 0.3],
        [1.2, 0.3],
        [-0.4, -1.1],
        [1.2, -1.1],
      ]) {
        b.box(px, 6.38, pz, 0.16, 1.1, 0.16, 0xf8fafc);
      }
      b.box(0.4, 7.48, -0.4, 2.2, 0.45, 2.0, 0xb91c1c);
      // Winding hillside park road climbing up the flank
      b.box(-1.8, 1.65, 3.3, 2.2, 0.22, 0.75, 0x64748b);
      b.box(1.5, 2.7, 3.0, 2.5, 0.22, 0.7, 0x64748b);
      b.box(2.8, 3.7, 1.4, 0.75, 0.22, 2.4, 0x64748b);
      // Green hillside trees framing the exposed ochre rock strata
      for (const [tx, ty, tz] of [
        [-2.4, 1.63, -2.6],
        [3.6, 1.63, -2.5],
        [-1.6, 5.53, -1.4],
        [2.0, 5.53, 0.6],
      ]) {
        b.box(tx, ty, tz, 1.25, 0.95, 1.25, 0x22c55e);
      }
      return true;
    }

    case 'tt13mountstbenedict': {
      // Steep emerald Northern Range mountain ridge above St. Augustine
      b.box(0, 0, 0, 11.2, 0.55, 9.8, 0x14532d);
      b.box(0, 0.55, -0.6, 9.8, 1.0, 8.0, 0x166534);
      b.box(0, 1.55, -0.8, 8.6, 0.85, 6.6, 0x15803d);
      b.box(0, 2.4, -0.8, 7.8, 0.28, 5.6, 0xe7e5e4); // Stone monastery terrace
      // Iconic whitewashed Abbey of Our Lady of Exile with bright red corrugated roofs!
      const white = 0xf8fafc;
      const redRoof = 0xdc2626;
      const darkRed = 0xb91c1c;
      // Main Abbey Church nave (left-center)
      b.box(-1.1, 2.68, -1.0, 3.6, 2.5, 4.4, white);
      b.box(-1.1, 5.18, -1.0, 4.0, 0.68, 4.7, redRoof);
      b.box(-1.1, 5.86, -1.0, 2.5, 0.6, 4.5, darkRed);
      b.box(-1.1, 6.46, -1.0, 1.1, 0.45, 4.3, redRoof);
      // Warm arched church doorway & rose window
      b.box(-1.1, 2.95, 1.24, 0.95, 1.45, 0.16, 0x78350f);
      b.box(-1.1, 4.5, 1.24, 0.72, 0.72, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      // Cloistered monastery wing extending east with white arches
      b.box(2.3, 2.68, -1.2, 3.2, 2.1, 3.0, white);
      b.box(2.3, 4.78, -1.2, 3.5, 0.62, 3.3, redRoof);
      for (const ax of [1.2, 2.3, 3.4]) {
        b.box(ax, 2.95, 0.34, 0.65, 1.25, 0.14, 0x334155);
      }
      // White hilltop Benedictine bell tower crowned with red pyramidal spire & cross
      b.box(-3.2, 2.68, 0.5, 1.45, 4.4, 1.45, white);
      b.box(-3.2, 5.9, 1.25, 0.58, 0.8, 0.14, 0x1e293b); // Belfry louver
      b.box(-3.2, 7.08, 0.5, 1.65, 0.68, 1.65, redRoof);
      b.box(-3.2, 7.76, 0.5, 0.95, 0.58, 0.95, darkRed);
      b.box(-3.2, 8.34, 0.5, 0.18, 0.85, 0.18, 0xfacc15);
      // Golden flowering poui trees blooming on the mountain slope!
      for (const [px, py, pz] of [
        [-4.2, 1.55, 3.0],
        [4.1, 1.55, 2.6],
      ]) {
        b.box(px, py, pz, 0.28, 1.35, 0.28, 0x78350f);
        b.box(px, py + 1.35, pz, 1.5, 0.95, 1.5, 0xfacc15); // Brilliant yellow poui blossoms
      }
      return true;
    }

    case 'tt13narivaswamp': {
      // Mirror-like amber-emerald Ramsar freshwater marsh waterways
      b.box(0, 0, 0, 11.4, 0.72, 9.8, 0x0f766e);
      b.box(0, 0.72, 0, 10.8, 0.24, 9.0, 0x14b8a6, { opacity: 0.68 });
      // Forested Bush Bush Wildlife Sanctuary palm island & marsh reed hummocks
      b.box(-2.4, 0.72, -1.6, 5.6, 0.95, 5.2, 0x166534);
      b.box(-2.4, 1.67, -2.0, 4.2, 0.75, 3.6, 0x15803d);
      b.box(3.2, 0.72, -2.5, 3.6, 0.85, 3.6, 0x15803d);
      b.box(-3.4, 0.72, 2.7, 3.2, 0.65, 2.4, 0x4d7c0f);
      // Towering Moriche wetland palms crowning Bush Bush Island
      for (const [px, pz, ph] of [
        [-3.8, -2.4, 3.8],
        [-2.0, -3.0, 4.4],
        [-0.7, -1.2, 3.4],
        [3.3, -2.8, 3.9],
        [2.2, -1.5, 3.1],
      ]) {
        b.box(px, 1.6, pz, 0.36, ph, 0.36, 0x78350f);
        b.box(px, 1.6 + ph, pz, 2.0, 0.7, 2.0, 0x15803d);
        b.box(px, 2.25 + ph, pz, 1.2, 0.48, 1.2, 0x22c55e);
      }
      // Vibrant reintroduced blue-and-gold macaws perched in the Moriche palm canopy!
      for (const [mx, my, mz] of [
        [-1.8, 6.7, -2.8],
        [3.4, 6.2, -2.6],
      ]) {
        b.box(mx, my, mz, 0.45, 0.52, 0.35, 0x0284c7); // Cobalt wings
        b.box(mx, my + 0.05, mz + 0.15, 0.34, 0.42, 0.22, 0xfacc15); // Brilliant gold chest
      }
      // Elevated wooden eco-boardwalk & two-story wildlife observation tower
      const wood = 0x92400e;
      const plank = 0xb45309;
      b.box(2.8, 0.72, 1.9, 2.2, 0.9, 3.6, plank);
      for (const [tx, tz] of [
        [2.0, 1.1],
        [3.6, 1.1],
        [2.0, 2.7],
        [3.6, 2.7],
      ]) {
        b.box(tx, 1.62, tz, 0.24, 3.3, 0.24, wood);
      }
      b.box(2.8, 3.6, 1.9, 2.3, 0.26, 2.3, plank); // Viewing deck
      b.box(2.8, 4.9, 1.9, 2.6, 0.55, 2.6, 0x854d0e); // Shaded roof
      // Sleek orange eco-kayak gliding down the mirror-calm wetland channel
      b.box(-0.6, 0.92, 2.4, 2.3, 0.32, 0.72, 0xf97316);
      b.box(-0.6, 1.24, 2.4, 0.48, 0.38, 0.48, 0xf8fafc);
      // Floating emerald water-lily pads with pink blooms
      for (const [lx, lz] of [
        [-1.8, 1.1],
        [0.8, 3.5],
        [0.9, -0.5],
      ]) {
        b.box(lx, 0.92, lz, 0.76, 0.1, 0.76, 0x22c55e);
        b.box(lx, 1.02, lz, 0.24, 0.18, 0.24, 0xf472b6);
      }
      return true;
    }

    case 'tt13argylefalls': {
      // Clear jade plunge pool at base of Tobago's 54 m Argyle Waterfall
      b.box(0, 0, 0, 11.2, 0.45, 9.8, 0x166534);
      b.box(0, 0.44, 2.0, 7.6, 0.26, 4.6, 0x10b981, { opacity: 0.84 }); // Luminous jade swim basin
      b.box(0, 0.62, 1.0, 4.2, 0.22, 1.5, 0xe0f2fe, { opacity: 0.88 }); // Frothy plunge mist
      // Towering dark mossy basalt cliffs stepped in three dramatic natural waterfall tiers!
      const rock = 0x44403c;
      const darkRock = 0x292524;
      const moss = 0x15803d;
      b.box(0, 0.45, -2.5, 9.2, 2.2, 4.2, darkRock); // Lower tier cliff
      b.box(0, 2.65, -2.9, 7.8, 2.1, 3.4, rock); // Middle tier cliff
      b.box(0, 4.75, -3.3, 6.2, 2.0, 2.6, darkRock); // Upper Main Ridge cliff
      b.box(0, 6.75, -3.4, 6.6, 0.95, 2.8, moss); // Lush 1776 rainforest canopy crown
      // Side canyon walls embracing the waterfall basin
      b.box(-4.2, 0.45, 0.2, 2.2, 3.4, 5.4, rock);
      b.box(4.2, 0.45, 0.2, 2.2, 3.1, 5.4, rock);
      b.box(-4.2, 3.85, 0.2, 2.5, 1.1, 5.2, 0x16a34a);
      b.box(4.2, 3.55, 0.2, 2.5, 1.1, 5.2, 0x15803d);
      // Sparkling three-tier cascading white mountain waterfall & mid-tier jade pools
      const water = 0x38bdf8;
      const foam = 0xf0f9ff;
      b.box(0, 4.75, -1.9, 1.75, 2.05, 0.42, foam, { emissive: 0xbae6fd, emissiveIntensity: 0.3 }); // Top cascade
      b.box(0, 4.55, -1.4, 2.6, 0.3, 1.2, 0x22d3ee, { opacity: 0.85 }); // Upper rock pool
      b.box(0, 2.65, -1.1, 2.1, 1.95, 0.42, water, { opacity: 0.88 }); // Middle cascade
      b.box(0, 2.45, -0.5, 3.1, 0.32, 1.2, 0x34d399, { opacity: 0.85 }); // Middle swim ledge
      b.box(0, 0.7, -0.25, 2.5, 1.85, 0.45, foam, { emissive: 0xbae6fd, emissiveIntensity: 0.3 }); // Lower plunge
      // Giant arching golden-green bamboo stalks along the Main Ridge trail
      for (const [bx, bz] of [
        [-3.4, 3.2],
        [-2.8, 3.6],
        [3.3, 3.3],
      ]) {
        b.box(bx, 0.45, bz, 0.22, 3.4, 0.22, 0x84cc16);
        b.box(bx, 3.85, bz, 1.1, 0.45, 1.1, 0x22c55e);
      }
      return true;
    }

    case 'tt13englishmansbay': {
      // Glassy turquoise Tobago north-coast bay & coral reef shallows
      b.box(0, 0, 0, 11.4, 0.45, 10.0, 0x0284c7);
      b.box(0, 0.44, 1.6, 10.6, 0.16, 6.4, 0x22d3ee, { opacity: 0.78 });
      // White curving shoreline surf foam
      b.box(0, 0.56, 0.5, 7.6, 0.14, 0.9, 0xf0f9ff, { opacity: 0.85 });
      // Sweeping horseshoe crescent of warm honey-gold sand
      const sand = 0xfbbf24;
      const sandLight = 0xfde68a;
      b.box(0, 0.45, -1.6, 7.8, 0.42, 3.4, sandLight);
      b.box(-3.6, 0.45, 0.5, 2.4, 0.42, 3.2, sand);
      b.box(3.6, 0.45, 0.5, 2.4, 0.42, 3.2, sand);
      // Steep undeveloped emerald rainforest headlands wrapping both sides of the cove!
      b.box(-4.4, 0.87, -0.8, 2.6, 2.5, 6.4, 0x166534);
      b.box(-4.5, 3.37, -1.6, 2.1, 1.75, 4.4, 0x15803d);
      b.box(4.4, 0.87, -0.8, 2.6, 2.3, 6.4, 0x166534);
      b.box(4.5, 3.17, -1.6, 2.1, 1.65, 4.4, 0x15803d);
      b.box(0, 0.87, -3.7, 9.2, 2.2, 2.2, 0x14532d);
      b.box(0, 3.07, -3.9, 7.4, 1.5, 1.8, 0x16a34a);
      // Rustic wooden artisanal beach café tucked under the palms
      b.box(-1.6, 0.87, -2.1, 2.0, 1.25, 1.4, 0x92400e);
      b.box(-1.6, 2.12, -2.1, 2.4, 0.52, 1.8, 0xa16207);
      // Signature leaning Tobago coconut palms arching out over the golden beach
      for (const [px, pz, lean] of [
        [-2.8, 0.6, 0.35],
        [2.6, 0.2, -0.35],
        [1.1, -1.7, 0.2],
      ]) {
        b.box(px, 0.87, pz, 0.26, 1.4, 0.26, 0x78350f);
        b.box(px + lean, 2.2, pz + 0.25, 0.24, 1.35, 0.24, 0x92400e);
        b.box(px + lean * 1.6, 3.5, pz + 0.45, 1.65, 0.55, 1.65, 0x22c55e);
      }
      // Colorful wooden fishing pirogue pulled onto the sunlit sand
      b.box(1.9, 0.88, -0.3, 1.8, 0.35, 0.65, 0x0ea5e9);
      b.box(1.9, 1.23, -0.3, 1.4, 0.14, 0.5, 0xf8fafc);
      return true;
    }

    // ==========================================
    // 🇬🇩 GRENADA (+8)
    // ==========================================
    case 'gd13fortgeorge': {
      // Turquoise St. George's harbor entrance & steep dark volcanic promontory
      b.box(0, 0, 0, 11.4, 0.42, 9.8, 0x0284c7);
      b.box(0, 0.42, -0.2, 8.8, 1.75, 7.6, 0x57534e); // Volcanic headland bluff
      b.box(0, 2.17, -0.3, 7.6, 0.85, 6.6, 0x15803d); // Lush grassy fort slope
      // 1705 French-built volcanic-stone Fort George star bastion walls
      const stone = 0x78716c;
      const stoneLight = 0xa8a29e;
      const roof = 0xb91c1c;
      b.box(0, 3.02, -0.3, 6.8, 1.65, 5.6, stone);
      b.box(0, 4.67, -0.3, 5.8, 0.24, 4.6, 0xd6d3d1); // Open cobblestone parade parapet
      // Projecting star-bastion corner salients
      b.corners(3.2, 3.02, 1.45, 1.85, 1.45, stoneLight);
      // Arched masonry tunnel entrance on harbor flank
      b.box(0, 3.05, 2.54, 1.45, 1.25, 0.25, 0x1c1917);
      // Red-roofed historic barracks & colonial officers' pavilion atop the fort
      b.box(-1.1, 4.91, -1.1, 3.2, 1.65, 2.2, 0xfef3c7);
      b.box(-1.1, 6.56, -1.1, 3.5, 0.62, 2.5, roof);
      b.box(-1.1, 7.18, -1.1, 2.1, 0.45, 1.6, 0xdc2626);
      // Row of historic 18th-century iron harbor cannons aligned along the sea parapet!
      for (const cx of [-2.2, -0.7, 0.8, 2.3]) {
        b.box(cx, 4.91, 2.2, 0.34, 0.34, 1.25, 0x18181b); // Iron cannon barrel
        b.box(cx, 4.78, 1.9, 0.48, 0.25, 0.48, 0x78350f); // Wooden gun carriage
      }
      // Grenada tricolor flag flying high above the harbor bastion
      b.box(2.2, 4.91, -1.4, 0.16, 3.1, 0.16, 0xf8fafc);
      b.box(2.75, 7.55, -1.4, 0.95, 0.55, 0.1, 0xdc2626);
      b.box(2.75, 7.65, -1.4, 0.55, 0.35, 0.12, 0xfacc15);
      return true;
    }

    case 'gd13fortfrederick': {
      // Steep verdant Richmond Hill summit overlooking St. George's valley
      b.box(0, 0, 0, 11.2, 0.55, 9.8, 0x14532d);
      b.box(0, 0.55, 0, 9.6, 1.15, 8.2, 0x166534);
      b.box(0, 1.7, 0, 8.2, 0.95, 6.8, 0x15803d);
      // 1779 Fort Frederick tiered volcanic-stone battlements ("Backwards-Facing Fort")
      const stone = 0x78716c;
      const ochreStone = 0xa8a29e;
      const deck = 0xd6d3d1;
      b.box(0, 2.65, 0, 7.2, 1.65, 5.4, stone);
      b.box(0, 4.3, 0, 6.4, 0.24, 4.6, deck);
      // Crenellated inland-facing stone parapet merlons & gun embrasures
      for (const mx of [-2.8, -1.4, 0.0, 1.4, 2.8]) {
        b.box(mx, 4.54, -2.1, 0.72, 0.55, 0.48, ochreStone);
        b.box(mx, 4.54, 2.1, 0.72, 0.55, 0.48, ochreStone);
      }
      // Cannons uniquely pointing inland toward the mountains as well as seaward
      b.box(-2.0, 4.54, -2.4, 0.3, 0.28, 1.1, 0x18181b);
      b.box(2.0, 4.54, -2.4, 0.3, 0.28, 1.1, 0x18181b);
      b.box(-1.5, 4.54, 2.35, 0.3, 0.28, 1.1, 0x18181b);
      // Commanding Richmond Hill square masonry watchtower rising above the fort
      b.box(1.5, 4.54, -0.3, 2.3, 2.9, 2.3, ochreStone);
      b.box(1.5, 7.44, -0.3, 2.6, 0.42, 2.6, stone); // Overhanging parapet cornice
      b.corners(0.95, 7.86, 0.48, 0.45, 0.48, ochreStone);
      // Arched dark watchtower windows & red-tiled guardroom roof
      b.box(1.5, 5.85, 0.9, 0.65, 0.95, 0.14, 0x1e293b);
      b.box(-1.7, 4.54, 0.2, 2.3, 1.35, 2.1, 0xe7e5e4);
      b.box(-1.7, 5.89, 0.2, 2.5, 0.48, 2.3, 0xb91c1c);
      return true;
    }

    case 'gd13riverantoine': {
      // Fertile St. Patrick valley & rushing clear mountain river race
      b.box(0, 0, 0, 11.4, 0.45, 9.8, 0x166534);
      b.box(-3.6, 0.44, 0, 2.2, 0.2, 9.4, 0x0ea5e9, { opacity: 0.82 }); // Mill river channel
      // 1785 Coral-stone boiling house & weathered colonial distillery walls
      const stone = 0xa8a29e;
      const darkStone = 0x78716c;
      const roof = 0xb45309;
      b.box(1.6, 0.45, -0.4, 5.4, 2.8, 5.2, stone);
      b.box(1.6, 3.25, -0.4, 5.8, 0.85, 5.6, roof); // Steep pitched corrugated/tile roof
      b.box(1.6, 4.1, -0.4, 3.8, 0.72, 5.3, 0x92400e);
      b.box(1.6, 4.82, -0.4, 1.8, 0.52, 5.0, roof);
      // Tall iconic brick bagasse-furnace chimney stack with warm ember glow
      b.box(3.5, 3.25, -2.2, 1.25, 3.2, 1.25, 0x991b1b);
      b.box(3.5, 6.45, -2.2, 0.95, 1.65, 0.95, 0xb91c1c);
      b.box(3.5, 8.1, -2.2, 1.05, 0.35, 1.05, 0xe7e5e4); // Wispy cane smoke puff
      // Elevated mossy stone river aqueduct delivering water straight to the wheel crown!
      b.box(-2.4, 0.45, -3.4, 1.35, 3.55, 2.8, darkStone);
      b.box(-2.4, 4.0, -2.4, 1.15, 0.25, 4.2, 0x38bdf8, { opacity: 0.88 }); // Flowing aqueduct water
      // Giant 1785 overshot iron-and-wood waterwheel turning along the mill wall!
      const wheel = 0x44403c;
      const paddle = 0x78350f;
      b.box(-1.35, 1.1, 0.4, 0.65, 3.0, 0.65, wheel); // Wheel vertical spoke
      b.box(-1.35, 2.3, -1.1, 0.65, 0.65, 3.6, wheel); // Horizontal cross spoke
      b.box(-1.35, 3.85, 0.4, 0.72, 0.55, 2.2, paddle); // Top rim
      b.box(-1.35, 0.75, 0.4, 0.72, 0.55, 2.2, paddle); // Bottom rim
      b.box(-1.35, 1.5, 1.85, 0.72, 2.1, 0.55, paddle); // Front buckets
      b.box(-1.35, 1.5, -1.05, 0.72, 2.1, 0.55, paddle); // Rear buckets
      b.box(-1.35, 1.2, 1.95, 0.5, 2.4, 0.3, 0xe0f2fe, { opacity: 0.85 }); // Cascading splash off wheel
      // Glowing open copper cane-juice boiling vats & tall emerald sugarcane stalks
      b.box(1.5, 0.45, 2.8, 1.8, 0.75, 1.4, 0xd97706);
      b.box(1.5, 1.2, 2.8, 1.4, 0.16, 1.0, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      for (const [cx, cz] of [
        [4.5, 2.6],
        [4.0, 3.4],
        [4.6, 3.6],
      ]) {
        b.box(cx, 0.45, cz, 0.22, 2.2, 0.22, 0x65a30d);
      }
      return true;
    }

    case 'gd13leverabeach': {
      // Deep cobalt Atlantic ocean where it meets the Caribbean Sea
      b.box(0, 0, 0, 11.4, 0.72, 10.0, 0x1d4ed8);
      b.box(0, 0.72, 0.4, 10.8, 0.24, 8.8, 0x0284c7, { opacity: 0.78 });
      // Wild golden-sand Levera turtle-nesting beach curving across the foreground
      b.box(0.6, 0.72, 2.6, 9.8, 0.65, 3.2, 0xfbbf24);
      b.box(0.6, 0.9, 0.8, 9.4, 0.2, 0.9, 0xf0f9ff, { opacity: 0.88 }); // Foaming Atlantic surf
      // Tranquil emerald Levera Pond mangrove sanctuary & coastal headland bluff
      b.box(2.2, 0.8, 3.9, 5.4, 0.28, 2.0, 0x0f766e);
      b.box(-4.2, 0.72, 3.1, 2.6, 1.9, 3.2, 0x57534e); // Levera Point cliff
      b.box(-4.2, 2.62, 3.1, 2.4, 0.75, 2.8, 0x15803d);
      for (const mx of [0.2, 2.2, 4.2]) {
        b.box(mx, 1.05, 4.4, 1.45, 1.1, 1.2, 0x15803d);
      }
      // Iconic steep conical volcanic silhouette of offshore Sugar Loaf Island!
      b.box(-2.4, 0.72, -2.4, 5.0, 0.95, 4.8, 0x57534e); // Rocky surf base
      b.box(-2.4, 1.67, -2.4, 4.2, 1.15, 4.0, 0x166534);
      b.box(-2.4, 2.82, -2.4, 3.2, 1.1, 3.0, 0x15803d);
      b.box(-2.4, 3.92, -2.4, 2.2, 1.05, 2.1, 0x16a34a);
      b.box(-2.4, 4.97, -2.4, 1.35, 0.95, 1.3, 0x22c55e);
      b.box(-2.4, 5.92, -2.4, 0.7, 0.6, 0.7, 0x15803d);
      // Companion rocky Green Island islet to the northeast
      b.box(3.4, 0.72, -3.0, 2.9, 0.85, 2.6, 0x78716c);
      b.box(3.4, 1.57, -3.0, 2.2, 1.05, 2.0, 0x16a34a);
      // Endangered Leatherback sea turtle nesting on golden Levera shore!
      b.box(-1.6, 1.36, 2.5, 0.88, 0.3, 1.1, 0x1e293b); // Dark ridged leatherback shell
      b.box(-1.6, 1.38, 3.15, 0.3, 0.2, 0.3, 0x334155);
      b.box(-2.2, 1.36, 2.55, 0.38, 0.1, 0.26, 0x334155);
      b.box(-1.0, 1.36, 2.55, 0.38, 0.1, 0.26, 0x334155);
      return true;
    }

    case 'gd13sevensisters': {
      // Deep Grand Etang volcanic canyon & twin emerald-turquoise swimming pools
      b.box(0, 0, 0, 11.2, 0.45, 9.8, 0x14532d);
      b.box(0, 0.44, 2.2, 8.2, 0.26, 4.2, 0x06b6d4, { opacity: 0.84 }); // Lower twin-falls turquoise pool
      b.box(0, 0.62, 0.8, 5.6, 0.22, 1.1, 0xf0f9ff, { opacity: 0.88 }); // Splash mist
      // Lush volcanic-basalt canyon cliffs stepped across upper & lower cascade shelves
      const basalt = 0x292524;
      const slate = 0x44403c;
      b.box(0, 0.45, -2.0, 9.4, 2.7, 4.4, basalt);
      b.box(0, 3.15, -3.0, 7.8, 2.35, 3.0, slate);
      b.box(0, 5.5, -3.2, 8.4, 0.95, 3.2, 0x15803d); // Nutmeg & rainforest canopy crown
      // Side mossy rock ridges framing the grotto
      b.box(-4.3, 0.45, 0.6, 2.0, 2.8, 4.8, slate);
      b.box(4.3, 0.45, 0.6, 2.0, 2.6, 4.8, slate);
      b.box(-4.3, 3.25, 0.6, 2.2, 0.85, 4.6, 0x16a34a);
      b.box(4.3, 3.05, 0.6, 2.2, 0.85, 4.6, 0x16a34a);
      // Iconic twin side-by-side white rainforest cascades + upper linked pool!
      const foam = 0xf0f9ff;
      const water = 0x38bdf8;
      // Upper pool & twin upper ribbons
      b.box(-1.5, 3.15, -1.45, 1.25, 2.4, 0.42, foam, { emissive: 0xbae6fd, emissiveIntensity: 0.25 });
      b.box(1.5, 3.15, -1.45, 1.25, 2.4, 0.42, foam, { emissive: 0xbae6fd, emissiveIntensity: 0.25 });
      b.box(0, 3.0, -0.7, 4.8, 0.28, 1.5, 0x22d3ee, { opacity: 0.86 }); // Mid-tier emerald swim shelf
      // Lower twin plunges pouring into main basin
      b.box(-1.7, 0.68, 0.15, 1.45, 2.38, 0.42, water, { opacity: 0.9 });
      b.box(1.7, 0.68, 0.15, 1.45, 2.38, 0.42, water, { opacity: 0.9 });
      // Vibrant crimson Grenadian heliconias & wild ginger along the rainforest trail!
      for (const [hx, hz] of [
        [-3.4, 3.5],
        [-2.6, 3.9],
        [3.3, 3.6],
        [2.7, 4.0],
      ]) {
        b.box(hx, 0.45, hz, 0.65, 0.95, 0.65, 0x16a34a);
        b.box(hx, 1.4, hz, 0.28, 0.72, 0.28, 0xef4444); // Bright crimson heliconia bloom
      }
      return true;
    }

    case 'gd13pointsalines': {
      // Twin meeting seas: deep cobalt Atlantic (left) & glowing turquoise Caribbean (right)
      b.box(-2.8, 0, 0, 5.8, 0.42, 9.8, 0x1e3a8a);
      b.box(2.9, 0, 0, 5.6, 0.42, 9.8, 0x06b6d4);
      // Dramatic dark volcanic southwest sea-cliff headland jutting into the ocean
      b.box(0, 0.42, -0.8, 6.4, 1.75, 7.6, 0x44403c);
      b.box(0, 2.17, -1.0, 5.2, 0.8, 6.2, 0x16a34a); // Windswept grassy cape top
      b.box(0, 0.45, 3.3, 4.8, 0.22, 1.2, 0xf0f9ff, { opacity: 0.85 }); // Spraying cape surf
      // Crisp white cylindrical Point Salines Coastal Lighthouse tower!
      const white = 0xf8fafc;
      const red = 0xdc2626;
      b.box(0, 2.97, 0.8, 2.2, 1.8, 2.2, white); // Base masonry drum
      b.box(0, 4.77, 0.8, 1.8, 2.1, 1.8, white); // Tapered tower shaft
      b.box(0, 5.65, 0.8, 1.86, 0.55, 1.86, red); // Signature crimson maritime daymark band
      b.box(0, 6.87, 0.8, 2.15, 0.3, 2.15, 0x334155); // Lantern gallery walk
      // Glowing warm maritime beacon lens & red-domed cupola
      b.box(0, 7.17, 0.8, 1.25, 1.05, 1.25, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.0 });
      b.box(0, 8.22, 0.8, 1.4, 0.52, 1.4, red);
      b.box(0, 8.74, 0.8, 0.72, 0.45, 0.72, red);
      b.box(0, 9.19, 0.8, 0.16, 0.65, 0.16, 0xf8fafc);
      // Whitewashed lighthouse keeper's cottage with red hipped roof behind tower
      b.box(0, 2.97, -2.1, 3.6, 1.6, 2.2, white);
      b.box(0, 4.57, -2.1, 3.9, 0.62, 2.5, red);
      b.box(0, 3.45, -0.96, 0.75, 1.0, 0.14, 0x0284c7);
      return true;
    }

    case 'gd13sandyisland': {
      // Electric Grenadines aquamarine barrier reef lagoon off Carriacou
      b.box(0, 0, 0, 11.4, 0.78, 9.8, 0x0284c7);
      b.box(0, 0.78, 0, 10.6, 0.32, 9.0, 0x22d3ee, { opacity: 0.78 });
      // Shallow glowing neon-turquoise coral reef apron encircling the cay
      b.box(0, 1.05, 0, 8.8, 0.24, 6.4, 0x67e8f9, { opacity: 0.85 });
      // Dazzling blinding-white oval coral sand cay spit & sea-grape dune mound
      const ivory = 0xfffbeb;
      const sand = 0xfef9c3;
      b.box(0, 1.18, -0.2, 7.2, 0.55, 3.4, ivory);
      b.box(-1.5, 1.73, -0.3, 3.8, 0.45, 2.4, sand);
      b.box(3.0, 1.18, 0.4, 2.4, 0.38, 1.8, ivory); // Curving eastern sandbar tail
      b.box(-1.2, 2.18, -0.4, 2.2, 0.65, 1.4, 0x15803d); // Coastal sea-grape thicket
      // Wind-sculpted slender Grenadines coconut palms clustered on the sand cay!
      for (const [px, pz, ph, lean] of [
        [-2.3, -0.5, 2.9, 0.28],
        [-0.9, -0.7, 3.4, -0.22],
        [0.6, -0.3, 2.6, 0.3],
        [-1.4, 0.4, 2.3, -0.2],
      ]) {
        b.box(px, 2.1, pz, 0.26, ph * 0.55, 0.26, 0x78350f);
        b.box(px + lean, 2.1 + ph * 0.5, pz, 0.24, ph * 0.5, 0.24, 0x92400e);
        b.box(px + lean * 1.5, 2.1 + ph, pz, 1.65, 0.58, 1.65, 0x16a34a);
      }
      // Vibrant protected brain corals & lavender sea fans visible in the clear reef shallows
      for (const [cx, cz, col] of [
        [-3.8, 2.4, 0xa855f7],
        [-2.2, 3.1, 0xf97316],
        [1.4, 3.2, 0xec4899],
        [3.7, -2.5, 0xeab308],
        [-3.6, -2.7, 0xf43f5e],
      ]) {
        b.box(cx, 1.05, cz, 0.85, 0.45, 0.85, col);
      }
      // Two classic Carriacou wooden sailing sloops anchored peacefully offshore
      b.box(3.3, 1.15, 2.5, 2.4, 0.52, 0.92, 0xf8fafc);
      b.box(3.3, 1.12, 2.5, 2.44, 0.18, 0.95, 0x0284c7); // Blue hull stripe
      b.box(3.3, 1.67, 2.5, 0.16, 2.7, 0.16, 0x78350f); // Wooden mast
      b.box(3.85, 2.0, 2.5, 1.25, 1.95, 0.12, 0xfef3c7); // Cream canvas mainsail
      b.box(-3.1, 1.15, -3.1, 2.0, 0.46, 0.8, 0xfef08a);
      b.box(-3.1, 1.61, -3.1, 0.14, 2.2, 0.14, 0x78350f);
      return true;
    }

    case 'gd13petitemartinique': {
      // Crystal turquoise leeward Grenadines anchorage & golden shore
      b.box(0, 0, 0, 11.4, 0.45, 9.8, 0x0284c7);
      b.box(0, 0.44, 1.8, 10.6, 0.16, 5.8, 0x22d3ee, { opacity: 0.76 });
      // Sandy North Village boatbuilding beach & lush green island shelf
      b.box(0, 0.45, -1.6, 10.0, 0.55, 5.6, 0xfde68a);
      b.box(0, 1.0, -2.3, 9.2, 0.65, 4.0, 0x166534);
      // Iconic steep 230 m emerald volcanic Piton peak rising behind the village!
      b.box(-2.2, 1.65, -2.6, 4.6, 1.3, 3.4, 0x15803d);
      b.box(-2.2, 2.95, -2.7, 3.5, 1.35, 2.6, 0x16a34a);
      b.box(-2.2, 4.3, -2.8, 2.4, 1.3, 1.9, 0x22c55e);
      b.box(-2.2, 5.6, -2.8, 1.35, 1.05, 1.2, 0x15803d);
      b.box(-2.2, 6.65, -2.8, 0.65, 0.65, 0.65, 0x16a34a);
      // Pastel Petite Martinique hillside cottages dotting the lower green ridge
      b.box(2.2, 1.65, -2.1, 1.5, 1.1, 1.3, 0xfef08a);
      b.box(2.2, 2.75, -2.1, 1.7, 0.45, 1.5, 0xdc2626);
      b.box(3.8, 1.65, -1.8, 1.4, 1.0, 1.2, 0x38bdf8);
      b.box(3.8, 2.65, -1.8, 1.6, 0.42, 1.4, 0xf97316);
      // Traditional Shoreline Wooden Boatbuilding Yard — hand-carved white-cedar sloop ribs on keel!
      const cedar = 0xb45309;
      const paleCedar = 0xd97706;
      b.box(1.5, 1.0, 0.35, 3.6, 0.36, 0.42, 0x78350f); // Heavy timber keel on beach stocks
      // Curved wooden hull frames/ribs rising symmetrically along the keel
      for (const rx of [0.1, 0.8, 1.5, 2.2, 2.9]) {
        const span = Math.abs(rx - 1.5) < 0.8 ? 1.55 : 1.05;
        b.box(rx, 1.36, 0.35, 0.22, 0.28, span, cedar);
        b.box(rx, 1.64, 0.35 - span * 0.45, 0.22, 0.95, 0.22, paleCedar);
        b.box(rx, 1.64, 0.35 + span * 0.45, 0.22, 0.95, 0.22, paleCedar);
      }
      b.box(3.4, 1.25, 0.35, 0.35, 1.35, 0.3, 0x78350f); // Curved bow stempost
      // Finished white-and-crimson wooden sloop moored in the turquoise anchorage
      b.box(-2.4, 0.64, 2.6, 2.3, 0.45, 0.85, 0xf8fafc);
      b.box(-2.4, 0.62, 2.6, 2.34, 0.16, 0.88, 0xdc2626);
      b.box(-2.4, 1.09, 2.6, 0.14, 2.35, 0.14, 0x78350f);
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
