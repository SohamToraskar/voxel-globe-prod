import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 16 Grand Finale Batch 4
// Norfolk Island (+8), Wallis and Futuna (+8), Pitcairn Islands (+8), Saint Helena (+8) = 32 models
export function buildDeepStep16PacificAtlVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇳🇫 NORFOLK ISLAND (+8)
    // ==========================================
    case 'nf16govhouse': {
      // Elevated emerald Dove's Plot mound & coral-stone retaining wall above Kingston
      b.box(0, 0, 0, 10.6, 0.55, 9.0, 0x15803d);
      b.box(0, 0.55, -0.4, 9.2, 0.65, 7.2, 0x16a34a);
      b.box(0, 0.55, 3.25, 9.2, 0.58, 0.35, 0xd6d3d1); // Front Georgian stone retaining wall
      b.box(0, 0.55, 3.65, 2.2, 0.16, 1.5, 0xfef3c7); // Approach gravel carriage drive
      b.box(0, 1.2, 2.15, 5.4, 0.14, 1.85, 0xfde68a); // Front ceremonial gravel court
      // Whitewashed 1829 Georgian coral-calcarenite residence
      const wall = 0xf8fafc;
      const trim = 0xe7dcc8;
      const slate = 0x334155;
      const slateDark = 0x1e293b;
      b.box(0, 1.2, -0.8, 6.2, 2.35, 3.8, wall);
      b.box(0, 1.2, 1.3, 6.4, 0.24, 1.0, trim); // Verandah stone terrace
      // Six slender Georgian verandah columns
      for (const cx of [-2.85, -1.7, -0.58, 0.58, 1.7, 2.85]) {
        b.box(cx, 1.44, 1.68, 0.2, 1.9, 0.2, wall);
      }
      // Verandah cornice & hipped dark-slate Georgian roof
      b.box(0, 3.34, 0.3, 6.8, 0.28, 5.1, slateDark);
      b.box(0, 3.62, -0.2, 5.9, 0.45, 4.1, slate);
      b.box(0, 4.07, -0.4, 4.6, 0.45, 3.0, slateDark);
      b.box(0, 4.52, -0.5, 3.1, 0.38, 1.9, slate);
      // Twin Georgian masonry chimneys
      b.box(-1.65, 4.45, -0.6, 0.62, 1.15, 0.62, trim);
      b.box(1.65, 4.45, -0.6, 0.62, 1.15, 0.62, trim);
      // Glowing Georgian windows & panelled main entrance
      b.box(0, 1.44, 1.12, 0.85, 1.55, 0.14, 0x7c2d12);
      for (const wx of [-2.2, -1.15, 1.15, 2.2]) {
        b.box(wx, 1.85, 1.12, 0.55, 0.92, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Ceremonial signal flagstaff & twin brass-trimmed battery cannons on the lawn
      b.box(3.35, 1.2, 2.35, 0.16, 4.4, 0.16, 0xf8fafc);
      b.box(3.9, 4.95, 2.35, 0.95, 0.55, 0.08, 0x1d4ed8);
      b.box(3.9, 5.05, 2.38, 0.95, 0.16, 0.08, 0xdc2626);
      for (const kx of [-3.1, -1.8]) {
        b.box(kx, 1.2, 2.55, 0.48, 0.32, 0.62, 0x78350f);
        b.box(kx, 1.52, 2.72, 0.24, 0.24, 0.95, 0x1e293b);
      }
      // Iconic candelabra-tiered Norfolk Island pines framing the mansion
      for (const [px, pz] of [[-4.2, -2.5], [4.2, -2.4]]) {
        b.box(px, 1.2, pz, 0.3, 4.8, 0.3, 0x5c3a21);
        b.box(px, 2.8, pz, 2.1, 0.32, 2.1, 0x14532d);
        b.box(px, 3.85, pz, 1.7, 0.3, 1.7, 0x166534);
        b.box(px, 4.85, pz, 1.25, 0.28, 1.25, 0x15803d);
        b.box(px, 5.75, pz, 0.72, 0.32, 0.72, 0x22c55e);
      }
      return true;
    }

    case 'nf16kingstonpier': {
      // Rolling turquoise Sydney Bay surf & white reef foam
      b.box(0, 0, 0.8, 11.0, 0.92, 7.6, 0x0284c7);
      b.box(0, 0.9, 1.2, 10.6, 0.14, 6.2, 0x38bdf8, { opacity: 0.76 });
      // White surf lines breaking beside the coral jetty
      b.box(2.4, 0.98, 2.9, 4.8, 0.1, 0.45, 0xf8fafc, { opacity: 0.88 });
      b.box(-2.9, 0.98, 3.4, 3.2, 0.1, 0.38, 0xf8fafc, { opacity: 0.82 });
      // Landward golden shore & grassy Kingston flat
      b.box(0, 0, -3.2, 11.0, 1.45, 2.8, 0x15803d);
      b.box(0, 1.45, -2.1, 10.6, 0.25, 1.1, 0xfde68a);
      // Hand-cut 1840s convict coral-limestone breakwater jetty extending out into the surf
      const coral = 0xe7dcc8;
      const coralDark = 0xc7b698;
      b.box(-0.2, 0.92, 0.5, 2.75, 1.25, 6.8, coralDark);
      b.box(-0.2, 2.17, 0.5, 2.45, 0.28, 6.6, coral);
      b.box(-1.4, 2.45, 0.5, 0.38, 0.58, 6.6, coral); // Wave-deflecting stone parapet
      // Mooring bollards along the eastern edge
      for (const bz of [-1.2, 0.4, 2.0, 3.4]) {
        b.box(0.88, 2.45, bz, 0.28, 0.42, 0.28, 0x1e293b);
      }
      // Historic 1825 Georgian Pier Store (HMS Sirius Museum) & annex at pier head
      b.box(-3.2, 1.45, -2.5, 3.6, 2.25, 2.7, coral);
      b.box(-3.2, 3.7, -2.5, 3.9, 0.38, 3.0, 0x7c2d12);
      b.box(-3.2, 4.08, -2.5, 2.8, 0.38, 2.8, 0x9a3412);
      b.box(-3.2, 4.46, -2.5, 1.5, 0.32, 2.6, 0x7c2d12);
      b.box(-3.2, 1.7, -1.13, 0.95, 1.35, 0.14, 0x451a03);
      b.box(-4.2, 2.2, -1.13, 0.55, 0.72, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(3.1, 1.45, -2.6, 2.4, 1.45, 2.0, coralDark); // Boat shed beside slipway
      b.box(3.1, 2.9, -2.6, 2.65, 0.32, 2.2, 0x475569);
      // Tall wooden lighterage derrick crane hoisting cargo crate
      b.box(0.1, 2.45, 1.7, 0.32, 3.4, 0.32, 0x78350f);
      b.box(-0.55, 2.45, 1.15, 0.24, 2.7, 0.24, 0x92400e);
      b.box(1.1, 5.15, 1.7, 2.3, 0.24, 0.24, 0x92400e);
      b.box(2.1, 3.15, 1.7, 0.1, 2.0, 0.1, 0x334155); // Hoist cable
      b.box(2.1, 2.55, 1.7, 0.72, 0.62, 0.72, 0xd97706); // Suspended cargo crate
      // Traditional dark-hulled wooden Norfolk cargo lighter boat floating beside pier
      b.box(2.65, 0.98, 1.7, 1.5, 0.58, 3.3, 0x1e3a8a);
      b.box(2.65, 1.48, 1.7, 1.3, 0.2, 2.95, 0xf8fafc);
      b.box(2.65, 1.68, 1.1, 0.78, 0.5, 0.88, 0xb45309);
      return true;
    }

    case 'nf16cemetery': {
      // Cemetery Bay turquoise lagoon & golden sandy crescent in front
      b.box(0, 0, 3.1, 10.8, 0.85, 2.8, 0x0284c7);
      b.box(0, 0.83, 3.0, 10.4, 0.14, 2.3, 0x22d3ee, { opacity: 0.75 });
      b.box(0, 0, 1.2, 10.8, 1.05, 1.6, 0xfde68a); // Golden Cemetery Bay sand
      // Undulating emerald coastal bluff & rolling grass dunes behind beach
      b.box(0, 0, -1.6, 10.8, 1.55, 4.4, 0x15803d);
      b.box(-1.2, 1.55, -2.2, 7.8, 0.85, 3.2, 0x16a34a);
      b.box(2.7, 1.55, -2.5, 3.8, 1.15, 3.0, 0x15803d); // Eastern dune knoll
      b.box(-3.6, 1.55, -2.6, 3.0, 1.05, 2.4, 0x14532d); // Western pine rise
      // Whitewashed coral-stone perimeter wall & arched cemetery gateway
      const whiteWall = 0xf1f5f9;
      b.box(-3.1, 1.55, 0.35, 3.6, 0.78, 0.34, whiteWall);
      b.box(2.5, 1.55, 0.35, 4.2, 0.78, 0.34, whiteWall);
      b.box(-1.05, 1.55, 0.35, 0.5, 1.5, 0.5, 0xe7dcc8);
      b.box(0.45, 1.55, 0.35, 0.5, 1.5, 0.5, 0xe7dcc8);
      b.box(-0.3, 2.85, 0.35, 2.0, 0.36, 0.46, whiteWall); // Entrance arch lintel
      // Weathered Georgian & Pitcairn sandstone headstones, altar tomb & obelisk
      const stoneA = 0xd6d3d1;
      const stoneB = 0xa8a29e;
      const graves: [number, number, number, number][] = [
        [-3.6, -1.1, 0.52, 1.05], [-2.5, -1.4, 0.48, 0.95], [-1.5, -1.0, 0.54, 1.15],
        [-3.2, -2.4, 0.5, 0.98], [-2.1, -2.6, 0.56, 1.2], [-0.9, -2.3, 0.48, 0.9],
        [0.4, -1.3, 0.52, 1.08], [1.4, -1.6, 0.46, 0.92], [0.9, -2.7, 0.52, 1.02],
      ];
      for (const [gx, gz, gw, gh] of graves) {
        const baseY = gz < -0.9 && gx < 2.2 ? 2.4 : 1.55;
        b.box(gx, baseY, gz, gw, gh, 0.24, gx % 2 === 0 ? stoneA : stoneB);
      }
      // Notable Georgian box altar tomb & tall white marble obelisk
      b.box(-0.15, 2.4, -1.75, 1.4, 0.65, 0.82, 0xe7e5e4);
      b.box(-0.15, 3.05, -1.75, 1.55, 0.16, 0.94, 0xf8fafc);
      b.box(2.15, 2.4, -2.2, 0.75, 0.58, 0.75, stoneB);
      b.box(2.15, 2.98, -2.2, 0.44, 2.0, 0.44, 0xf8fafc);
      // Iconic windswept Lone Norfolk Island Pine crowning the eastern bluff & companion pine
      b.box(3.5, 2.7, -2.6, 0.36, 4.9, 0.36, 0x5c3a21);
      b.box(3.5, 4.25, -2.6, 2.4, 0.34, 2.4, 0x14532d);
      b.box(3.5, 5.3, -2.6, 1.9, 0.32, 1.9, 0x166534);
      b.box(3.5, 6.3, -2.6, 1.35, 0.3, 1.35, 0x15803d);
      b.box(3.5, 7.2, -2.6, 0.75, 0.32, 0.75, 0x22c55e);
      b.box(-4.2, 2.6, -2.8, 0.3, 3.6, 0.3, 0x5c3a21);
      b.box(-4.2, 4.2, -2.8, 1.85, 0.3, 1.85, 0x14532d);
      b.box(-4.2, 5.3, -2.8, 1.25, 0.28, 1.25, 0x16a34a);
      return true;
    }

    case 'nf16cascadepier': {
      // Deep cobalt northeast Cascade Bay water
      b.box(0, 0, 0.8, 11.0, 0.48, 7.8, 0x0369a1);
      b.box(0, 0.46, 1.2, 10.6, 0.12, 6.8, 0x0ea5e9, { opacity: 0.72 });
      // Towering dark volcanic basalt headland cliffs rising on the left-back
      const basalt = 0x334155;
      const basaltDark = 0x1e293b;
      const cliffWarm = 0x57534e;
      b.box(-3.6, 0.48, -1.8, 3.8, 3.6, 4.8, basaltDark);
      b.box(-3.9, 4.08, -2.2, 3.2, 2.1, 3.8, basalt);
      b.box(-0.8, 0.48, -2.8, 4.4, 2.6, 2.6, cliffWarm);
      b.box(-1.0, 3.08, -3.0, 3.8, 1.45, 2.1, basalt);
      // Lush emerald coastal flax & cliff-top Norfolk pine
      b.box(-3.8, 6.18, -2.2, 3.1, 0.55, 3.6, 0x15803d);
      b.box(-1.0, 4.53, -3.0, 3.6, 0.48, 2.0, 0x16a34a);
      b.box(-4.2, 6.73, -2.4, 0.28, 3.1, 0.28, 0x5c3a21);
      b.box(-4.2, 7.9, -2.4, 1.65, 0.28, 1.65, 0x166534);
      b.box(-4.2, 8.85, -2.4, 1.15, 0.26, 1.15, 0x22c55e);
      // Modern wave-deflecting concrete Cascade Pier jutting into the cobalt bay
      b.box(0.6, 0.48, 0.4, 3.1, 1.15, 6.4, 0x94a3b8);
      b.box(0.6, 1.63, 0.4, 2.9, 0.24, 6.2, 0xe2e8f0);
      b.box(-0.75, 1.87, 0.4, 0.36, 0.62, 6.2, 0xcbd5e1); // Concrete sea wall
      // Bright yellow-and-orange Norfolk heavy cargo crane on the pier deck!
      b.box(0.85, 1.87, 0.6, 1.25, 0.85, 1.35, 0xeab308);
      b.box(0.85, 2.72, 0.55, 0.95, 0.82, 0.95, 0xfacc15);
      b.box(0.85, 2.95, 1.05, 0.72, 0.42, 0.1, 0x0f172a); // Cab glass
      // Stepped angled crane boom reaching out over the water
      b.box(1.55, 3.35, 0.6, 1.35, 0.32, 0.36, 0xf97316);
      b.box(2.55, 3.95, 0.6, 1.35, 0.28, 0.32, 0xeab308);
      b.box(3.4, 4.5, 0.6, 0.95, 0.26, 0.28, 0xf97316);
      b.box(3.75, 2.35, 0.6, 0.1, 2.15, 0.1, 0x1e293b); // Steel hoist cable
      // Blue-and-white island fishing launch floating beside the pier
      b.box(3.55, 0.52, 1.1, 1.35, 0.58, 3.1, 0x1d4ed8);
      b.box(3.55, 1.1, 1.0, 1.15, 0.24, 2.7, 0xf8fafc);
      b.box(3.55, 1.34, 0.45, 0.82, 0.68, 0.95, 0xf8fafc);
      b.box(3.55, 1.62, 0.95, 0.65, 0.28, 0.08, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      return true;
    }

    case 'nf16phillipisland': {
      // Deep sapphire Tasman Sea with crisp white foaming reef ring
      b.box(0, 0, 0, 11.0, 0.42, 9.6, 0x0369a1);
      b.box(0, 0.4, 0, 9.6, 0.12, 8.2, 0x0ea5e9, { opacity: 0.75 });
      b.box(0, 0.48, 0, 7.9, 0.1, 6.7, 0xf8fafc, { opacity: 0.75 });
      // Martian-hued striated volcanic badlands rising to 280 m Jacky Jacky Peak!
      const crimson = 0xb91c1c;
      const terra = 0xc2410c;
      const ochre = 0xd97706;
      const goldClay = 0xf59e0b;
      const plumRock = 0x6b3a5b;
      const rustDark = 0x7c2d12;
      // Lower eroded cliff plinth
      b.box(0, 0.52, 0, 7.2, 1.05, 5.8, rustDark);
      b.box(-0.3, 1.57, -0.2, 6.4, 0.92, 5.0, terra);
      b.box(-0.5, 2.49, -0.3, 5.4, 0.88, 4.2, ochre);
      b.box(-0.8, 3.37, -0.4, 4.3, 0.82, 3.3, crimson);
      b.box(-1.0, 4.19, -0.45, 3.2, 0.85, 2.4, plumRock);
      // Dramatic twin eroded summit ridge (Jacky Jacky Peak)
      b.box(-1.3, 5.04, -0.5, 2.1, 1.05, 1.65, goldClay);
      b.box(-1.5, 6.09, -0.55, 1.25, 0.82, 1.05, crimson);
      // Secondary eastern jagged ochre crag
      b.box(2.1, 1.57, 0.65, 2.3, 1.35, 2.1, goldClay);
      b.box(2.25, 2.92, 0.7, 1.5, 0.95, 1.4, terra);
      b.box(2.35, 3.87, 0.72, 0.85, 0.65, 0.85, ochre);
      // Vivid recovering pockets of emerald Norfolk flax & young endemic pines
      b.box(0.5, 2.52, 1.4, 1.55, 0.42, 1.15, 0x16a34a);
      b.box(-2.4, 2.52, 1.2, 1.25, 0.38, 1.1, 0x15803d);
      b.box(0.95, 3.35, -1.35, 1.1, 0.45, 0.95, 0x22c55e);
      b.box(-0.2, 5.0, 0.35, 0.24, 1.35, 0.24, 0x5c3a21);
      b.box(-0.2, 6.0, 0.35, 0.95, 0.32, 0.95, 0x16a34a);
      // Bright white masked booby seabirds nesting & soaring over the red cliffs
      for (const [bx, by, bz] of [[2.4, 4.65, 0.7], [-2.5, 5.6, -1.2], [0.8, 6.3, -0.4], [1.9, 5.3, 1.4]]) {
        b.box(bx, by, bz, 0.48, 0.16, 0.22, 0xffffff);
        b.box(bx + 0.15, by + 0.04, bz, 0.14, 0.14, 0.14, 0x1e293b);
      }
      return true;
    }

    case 'nf16nepeanisland': {
      // Crystal turquoise reef channel surrounding Nepean Island
      b.box(0, 0, 0, 11.0, 0.92, 9.6, 0x0284c7);
      b.box(0, 0.9, 0, 9.8, 0.14, 8.4, 0x22d3ee, { opacity: 0.75 });
      b.box(0, 0.98, 0, 8.4, 0.12, 6.8, 0xf8fafc, { opacity: 0.78 }); // Reef breaker ring
      // Undercut pale golden Pleistocene calcarenite limestone table-island!
      const limeLight = 0xfef3c7;
      const limeMid = 0xe7dcc8;
      const limeDark = 0xc7b698;
      // Narrower wave-undercut base pillars creating visible sea-cave shadows!
      b.box(-1.6, 1.0, -0.2, 2.9, 1.45, 4.0, limeDark);
      b.box(1.9, 1.0, -0.3, 2.3, 1.45, 3.8, limeDark);
      b.box(0.2, 1.0, -1.4, 1.7, 1.45, 1.6, 0x78716c); // Shadowed sea-cave backwall
      // Dramatic natural calcarenite sea arch bridge on the right flank
      b.box(3.55, 1.0, 1.4, 0.95, 1.65, 1.05, limeMid);
      b.box(2.8, 2.25, 1.15, 2.05, 0.56, 1.2, limeLight);
      // Overhanging flat-topped limestone plateau slab
      b.box(0, 2.45, -0.1, 7.6, 1.35, 5.4, limeMid);
      b.box(0, 3.8, -0.1, 7.1, 0.46, 4.9, limeLight);
      // Stepped 1830s convict limestone quarry cuts & low green coastal tussocks
      b.box(-1.8, 4.26, -0.8, 2.6, 0.55, 2.2, limeLight);
      b.box(1.5, 4.26, -0.5, 2.9, 0.42, 2.6, 0x65a30d);
      b.box(-1.5, 4.81, -0.9, 1.7, 0.34, 1.5, 0x4d7c0f);
      b.box(0.4, 4.26, 1.3, 1.9, 0.3, 1.2, 0x84cc16);
      // Wheeling snow-white terns hovering over the uninhabited bird sanctuary
      for (const [tx, ty, tz] of [[-2.4, 6.0, 0.6], [0.5, 6.6, -1.0], [2.6, 5.9, 0.9], [-0.4, 5.7, 1.8]]) {
        b.box(tx, ty, tz, 0.52, 0.14, 0.2, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.3 });
      }
      return true;
    }

    case 'nf16victoriagarden': {
      // Rich subtropical rainforest ravine floor & winding turquoise-emerald lily stream
      b.box(0, 0, 0, 10.8, 1.05, 9.2, 0x14532d);
      b.box(-3.6, 1.05, -2.2, 3.4, 0.95, 4.4, 0x166534); // Terraced ravine fern bank
      b.box(3.5, 1.05, -2.4, 3.6, 0.85, 4.0, 0x15803d);
      b.box(0, 1.05, 2.4, 10.2, 0.38, 3.8, 0x15803d);
      // Crystal lily stream curving beneath the boardwalk
      b.box(0.2, 1.08, 0.3, 2.6, 0.32, 8.4, 0x06b6d4, { opacity: 0.82 });
      for (const [lx, lz] of [[-0.4, 2.6], [0.7, 1.4], [-0.3, -1.8], [0.6, -2.9]]) {
        b.box(lx, 1.42, lz, 0.68, 0.08, 0.68, 0x22c55e);
        b.box(lx, 1.5, lz, 0.24, 0.14, 0.24, 0xf472b6); // Waterlily blossom
      }
      // Elevated warm-cedar rainforest boardwalk crossing the stream
      const cedar = 0x92400e;
      const plank = 0xb45309;
      b.box(0, 1.75, 0.35, 8.8, 0.24, 1.7, plank);
      for (const px of [-3.6, -1.8, 0.0, 1.8, 3.6]) {
        b.box(px, 1.2, 1.18, 0.2, 1.3, 0.2, cedar);
        b.box(px, 1.2, -0.48, 0.2, 1.3, 0.2, cedar);
      }
      b.box(0, 2.4, 1.18, 8.6, 0.14, 0.14, cedar);
      b.box(0, 2.4, -0.48, 8.6, 0.14, 0.14, cedar);
      // Queen Victoria hibiscus garden archway pergola on the right side
      b.box(2.9, 1.98, 1.18, 0.28, 2.75, 0.28, 0xf8fafc);
      b.box(2.9, 1.98, -0.48, 0.28, 2.75, 0.28, 0xf8fafc);
      b.box(2.9, 4.73, 0.35, 1.15, 0.3, 2.45, 0xf8fafc);
      // Bright hibiscus blooms cascading over the pergola
      for (const [hx, hy, hz, col] of [
        [2.9, 5.03, 1.1, 0xe11d48], [2.9, 5.03, 0.35, 0xf43f5e], [2.9, 5.03, -0.4, 0xec4899],
        [3.35, 4.35, 1.15, 0xe11d48], [2.45, 4.15, -0.45, 0xfbbf24],
      ] as [number, number, number, number][]) {
        b.box(hx, hy, hz, 0.45, 0.38, 0.45, col);
      }
      // Four giant towering Cyathea brownii tree ferns (tallest tree ferns on Earth!)
      const ferns: [number, number, number][] = [
        [-3.3, -2.5, 4.9], [-0.9, -2.8, 5.5], [-3.5, 2.6, 4.3], [2.6, -2.6, 4.6],
      ];
      for (const [fx, fz, fh] of ferns) {
        b.box(fx, 1.4, fz, 0.34, fh, 0.34, 0x451a03);
        // Starburst spreading palm-fern frond crown
        b.box(fx, 1.4 + fh, fz, 2.9, 0.26, 0.78, 0x16a34a);
        b.box(fx, 1.4 + fh, fz, 0.78, 0.26, 2.9, 0x22c55e);
        b.box(fx, 1.4 + fh + 0.26, fz, 1.75, 0.24, 1.75, 0x4ade80);
      }
      return true;
    }

    case 'nf16bloodybridge': {
      // Coastal Ball Bay emerald ravine sloping down to turquoise surf in front
      b.box(0, 0, 3.3, 10.8, 0.45, 2.4, 0x0284c7);
      b.box(0, 0.43, 3.2, 10.4, 0.12, 1.9, 0x38bdf8, { opacity: 0.75 });
      // Steep green gully banks left & right with deep central creek ravine
      b.box(-3.6, 0, -0.8, 3.6, 2.65, 6.2, 0x15803d);
      b.box(3.6, 0, -0.8, 3.6, 2.65, 6.2, 0x16a34a);
      b.box(0, 0, -0.8, 3.6, 0.55, 6.0, 0x14532d); // Ravine floor
      b.box(0, 0.55, -0.6, 1.4, 0.16, 5.8, 0x0ea5e9, { opacity: 0.78 }); // Creek flowing to Ball Bay
      // Honey-gold 1830s convict-built coral-sandstone arch bridge spanning the gully!
      const honey = 0xe7dcc8;
      const honeyWarm = 0xd6c3a5;
      const mortar = 0xb8a382;
      // Left & right massive bridge abutments
      b.box(-1.95, 0.55, 0.1, 1.7, 2.35, 3.2, honeyWarm);
      b.box(1.95, 0.55, 0.1, 1.7, 2.35, 3.2, honeyWarm);
      // Curved arched culvert vault & roadway deck
      b.box(-1.05, 1.95, 0.1, 0.65, 0.95, 3.2, mortar);
      b.box(1.05, 1.95, 0.1, 0.65, 0.95, 3.2, mortar);
      b.box(0, 2.45, 0.1, 2.2, 0.48, 3.2, honey); // Keystone arch crown
      b.box(0, 2.93, 0.1, 10.4, 0.28, 3.0, 0xd6d3d1); // Sandy Georgian carriage road
      // Low convict-hewn stone parapet walls along both sides of the bridge
      b.box(0, 3.21, 1.5, 6.8, 0.68, 0.38, honey);
      b.box(0, 3.21, -1.3, 6.8, 0.68, 0.38, honey);
      // End buttress piers
      for (const [bx, bz] of [[-3.3, 1.5], [3.3, 1.5], [-3.3, -1.3], [3.3, -1.3]]) {
        b.box(bx, 3.21, bz, 0.58, 0.88, 0.58, honeyWarm);
      }
      // Tall Norfolk Island pines & ravine palm-ferns framing the storied crossing
      for (const [px, pz] of [[-4.1, -2.7], [4.0, -2.5]]) {
        b.box(px, 2.65, pz, 0.32, 4.4, 0.32, 0x5c3a21);
        b.box(px, 4.15, pz, 2.1, 0.32, 2.1, 0x14532d);
        b.box(px, 5.15, pz, 1.65, 0.3, 1.65, 0x166534);
        b.box(px, 6.1, pz, 1.15, 0.28, 1.15, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇼🇫 WALLIS AND FUTUNA (+8)
    // ==========================================
    case 'wf16stjosephmua': {
      // Southern Wallis turquoise lagoon strip & palm-bordered coral courtyard
      b.box(0, 0, 3.3, 10.8, 0.44, 2.6, 0x0284c7);
      b.box(0, 0.42, 3.2, 10.4, 0.12, 2.1, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0, -0.8, 10.8, 0.72, 6.2, 0x15803d);
      b.box(0, 0.72, -0.6, 7.6, 0.22, 5.2, 0xf1f5f9); // Crisp coral gravel plaza
      // Low whitewashed lagoonfront wall
      b.box(-3.2, 0.72, 2.05, 3.4, 0.55, 0.28, 0xf8fafc);
      b.box(3.2, 0.72, 2.05, 3.4, 0.55, 0.28, 0xf8fafc);
      // 1859 Church of St. Joseph coral-limestone nave
      const white = 0xf8fafc;
      const crimson = 0xb91c1c;
      const ochre = 0xd97706;
      b.box(0, 0.94, -1.1, 4.5, 2.85, 4.4, white);
      // Traditional Wallisian tapa-inspired geometric frieze band along the eaves
      b.box(0, 3.45, -1.1, 4.66, 0.34, 4.56, ochre);
      // Steep crimson pitched roof
      b.box(0, 3.79, -1.1, 4.9, 0.42, 4.8, crimson);
      b.box(0, 4.21, -1.1, 3.6, 0.42, 4.6, 0xdc2626);
      b.box(0, 4.63, -1.1, 2.2, 0.4, 4.4, crimson);
      b.box(0, 5.03, -1.1, 0.9, 0.32, 4.3, 0xdc2626);
      // Glowing arched side sanctuary windows
      for (const wz of [-2.3, -1.1, 0.1]) {
        b.box(-2.28, 1.65, wz, 0.12, 1.25, 0.55, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        b.box(2.28, 1.65, wz, 0.12, 1.25, 0.55, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Tall square central front coral-stone bell tower (signature silhouette of Mu'a!)
      b.box(0, 0.94, 1.35, 1.85, 4.85, 1.65, white);
      b.box(0, 1.0, 2.2, 0.85, 1.55, 0.14, 0x7c2d12); // Front doorway
      b.box(0, 3.1, 2.2, 0.72, 0.72, 0.14, 0xfef08a, { emissive: 0xeab308, emissiveIntensity: 0.65 });
      b.box(0, 4.65, 2.2, 0.62, 0.85, 0.12, 0x334155); // Belfry louver
      b.box(0, 5.79, 1.35, 2.1, 0.34, 1.9, ochre);
      b.box(0, 6.13, 1.35, 1.5, 0.65, 1.4, crimson);
      b.box(0, 6.78, 1.35, 0.85, 0.65, 0.85, 0xdc2626);
      b.box(0, 7.43, 1.35, 0.16, 1.05, 0.16, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      b.box(0, 8.05, 1.35, 0.68, 0.16, 0.16, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      // Tropical palms flanking the churchyard
      for (const [px, pz] of [[-4.2, 1.2], [4.2, 1.2], [-4.1, -2.8], [4.1, -2.8]]) {
        b.box(px, 0.72, pz, 0.28, 3.1, 0.28, 0x78350f);
        b.box(px, 3.75, pz, 1.75, 0.45, 1.75, 0x22c55e);
      }
      return true;
    }

    case 'wf16mountlulu': {
      // Blue Uvea lagoon-view outer base rim + rising emerald volcanic cone of Mount Lulu Fakahega (151 m)
      b.box(0, 0, 0, 10.8, 0.38, 9.6, 0x0284c7);
      b.box(0, 0.38, 0, 9.2, 0.92, 8.0, 0x14532d);
      b.box(0, 1.3, -0.1, 7.6, 0.95, 6.6, 0x15803d);
      b.box(0, 2.25, -0.2, 6.0, 0.95, 5.2, 0x16a34a);
      b.box(0, 3.2, -0.2, 4.5, 0.85, 3.9, 0x15803d);
      // Winding white stone pilgrimage steps ascending the hillside
      b.box(0.1, 1.3, 3.4, 1.1, 0.25, 0.8, 0xe2e8f0);
      b.box(0.5, 2.25, 2.65, 1.05, 0.25, 0.8, 0xe2e8f0);
      b.box(0.2, 3.2, 1.9, 1.0, 0.25, 0.8, 0xf1f5f9);
      // Gleaming whitewashed hilltop sanctuary chapel crowning the summit plateau
      b.box(-0.55, 4.05, -0.35, 2.45, 1.75, 2.25, 0xf8fafc);
      b.box(-0.55, 5.8, -0.35, 2.75, 0.34, 2.55, 0x1d4ed8); // Royal blue sanctuary roof
      b.box(-0.55, 6.14, -0.35, 1.9, 0.36, 2.35, 0x2563eb);
      b.box(-0.55, 6.5, -0.35, 0.95, 0.3, 2.15, 0x1d4ed8);
      b.box(-0.55, 4.25, 0.8, 0.65, 1.15, 0.12, 0x7c2d12);
      b.box(-1.8, 4.7, -0.35, 0.1, 0.68, 0.62, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Towering luminous white panoramic memorial cross beside the chapel
      b.box(1.35, 4.05, 0.35, 0.78, 0.45, 0.78, 0xcbd5e1);
      b.box(1.35, 4.5, 0.35, 0.26, 2.95, 0.26, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.45 });
      b.box(1.35, 6.45, 0.35, 1.35, 0.24, 0.24, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.45 });
      // Tropical breadfruit & hibiscus trees clinging to the lower slopes
      for (const [tx, ty, tz, col] of [
        [-3.4, 1.3, 2.1, 0x22c55e], [3.3, 1.3, 1.8, 0x16a34a], [-2.9, 2.25, -2.0, 0x22c55e], [2.7, 2.25, -1.9, 0xe11d48],
      ] as [number, number, number, number][]) {
        b.box(tx, ty, tz, 0.26, 1.35, 0.26, 0x78350f);
        b.box(tx, ty + 1.25, tz, 1.35, 0.75, 1.35, col);
      }
      return true;
    }

    case 'wf16nukuhifala': {
      // Split outer barrier-reef Pacific (cobalt + white surf) & neon-turquoise inner lagoon!
      b.box(0, 0, -2.6, 11.2, 1.05, 3.8, 0x1e3a8a); // Deep outer Pacific ocean
      b.box(0, 1.03, -1.2, 11.0, 0.18, 0.9, 0xf8fafc, { opacity: 0.9 }); // Booming outer reef white rollers
      b.box(0, 0, 2.0, 11.2, 1.0, 5.8, 0x06b6d4); // Luminous inner Wallis lagoon
      b.box(0, 0.98, 2.2, 10.8, 0.14, 5.0, 0x67e8f9, { opacity: 0.72 });
      // Underwater coral heads & outer reef shelf visible through crystal lagoon water
      b.box(-3.6, 0.95, 3.2, 1.8, 0.35, 1.4, 0x0d9488);
      b.box(3.4, 0.95, 3.6, 1.9, 0.35, 1.3, 0x14b8a6);
      b.box(-0.6, 0.95, 3.9, 2.2, 0.32, 1.2, 0x0891b2);
      // Slender curved blinding-ivory coral sandspit of Île Nukuhifala
      b.box(-0.6, 1.0, 0.55, 8.2, 0.78, 3.6, 0xfef9c3);
      b.box(-1.2, 1.78, 0.45, 6.4, 0.48, 2.5, 0xfef3c7);
      b.box(3.4, 1.0, 1.55, 2.9, 0.44, 1.7, 0xfef9c3); // Trailing sandbar tail
      // Traditional Polynesian thatched-roof fishing fale raised on dark timber stilts!
      const post = 0x78350f;
      const thatch = 0xb45309;
      const thatchLight = 0xd97706;
      b.box(-1.4, 2.07, 0.5, 3.6, 0.28, 2.6, 0x92400e); // Raised timber deck
      for (const [px, pz] of [[-2.9, 1.6], [0.1, 1.6], [-2.9, -0.6], [0.1, -0.6]]) {
        b.box(px, 1.55, pz, 0.24, 2.35, 0.24, post);
      }
      // Steep layered pandanus thatch roof
      b.box(-1.4, 3.7, 0.5, 4.2, 0.48, 3.2, thatch);
      b.box(-1.4, 4.18, 0.5, 3.3, 0.46, 2.4, thatchLight);
      b.box(-1.4, 4.64, 0.5, 2.2, 0.42, 1.6, thatch);
      b.box(-1.4, 5.06, 0.5, 1.2, 0.3, 0.85, thatchLight);
      // Hanging warm lantern inside the open fale
      b.box(-1.4, 3.35, 0.5, 0.34, 0.36, 0.34, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Leaning coconut palms swaying over the coral cay
      b.box(1.5, 1.95, 0.2, 0.28, 2.3, 0.28, 0x78350f);
      b.box(1.85, 3.95, 0.3, 0.24, 1.5, 0.24, 0x78350f);
      b.box(2.0, 5.3, 0.35, 2.2, 0.46, 2.2, 0x22c55e);
      b.box(-3.6, 1.65, 0.1, 0.26, 3.0, 0.26, 0x78350f);
      b.box(-3.6, 4.5, 0.1, 1.95, 0.44, 1.95, 0x16a34a);
      b.box(3.4, 1.38, 1.4, 0.24, 2.4, 0.24, 0x78350f);
      b.box(3.4, 3.65, 1.4, 1.65, 0.42, 1.65, 0x22c55e);
      // Wooden Wallisian outrigger canoe tethered in the turquoise shallows
      b.box(1.9, 1.08, 3.15, 2.7, 0.36, 0.62, 0x92400e);
      b.box(1.9, 1.08, 3.9, 2.0, 0.18, 0.2, 0xb45309);
      return true;
    }

    case 'wf16lakekikila': {
      // Lush emerald interior hills encircling mirror-calm sky-blue Lake Kikila
      b.box(0, 0, 0, 11.0, 0.55, 9.4, 0x15803d);
      // Reflective freshwater lake basin in center-front
      b.box(0.4, 0.38, 0.8, 6.8, 0.32, 5.4, 0x0284c7);
      b.box(0.4, 0.68, 0.8, 6.4, 0.12, 5.0, 0x38bdf8, { opacity: 0.78 });
      // Rolling wooded volcanic banks cradling the north & west shores
      b.box(-3.9, 0.55, -0.4, 3.0, 1.65, 7.8, 0x166534);
      b.box(-4.2, 2.2, -1.2, 2.4, 1.15, 5.4, 0x15803d);
      b.box(0.4, 0.55, -3.2, 9.8, 1.55, 2.6, 0x16a34a);
      b.box(0.6, 2.1, -3.5, 7.6, 1.05, 1.9, 0x15803d);
      b.box(4.4, 0.55, 0.2, 2.0, 1.15, 6.2, 0x16a34a);
      // Weathered wooden lakeside pier & resting canoe
      b.box(-1.6, 0.92, 1.5, 2.4, 0.18, 0.95, 0x92400e);
      for (const px of [-2.4, -1.4, -0.6]) {
        b.box(px, 0.55, 1.9, 0.16, 0.52, 0.16, 0x78350f);
        b.box(px, 0.55, 1.1, 0.16, 0.52, 0.16, 0x78350f);
      }
      b.box(0.9, 0.76, 1.65, 2.1, 0.28, 0.55, 0x7c2d12);
      // Small white lakeside wayside St. Pierre Chanel shrine on the western rise
      b.box(-3.3, 2.2, 0.8, 1.3, 1.45, 1.2, 0xf8fafc);
      b.box(-3.3, 3.65, 0.8, 1.55, 0.38, 1.45, 0xdc2626);
      b.box(-3.3, 4.03, 0.8, 0.14, 0.65, 0.14, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Three blazing scarlet-orange flamboyant (flame) trees lining the calm shore!
      for (const [fx, fy, fz] of [[-3.1, 2.2, -2.5], [1.4, 2.1, -3.1], [4.3, 1.7, -1.6]]) {
        b.box(fx, fy, fz, 0.3, 1.85, 0.3, 0x5c3a21);
        b.box(fx, fy + 1.7, fz, 2.2, 0.68, 2.2, 0xdc2626);
        b.box(fx, fy + 2.25, fz, 1.45, 0.45, 1.45, 0xf97316);
      }
      return true;
    }

    case 'wf16tongatoto': {
      // Dense dark-emerald mossy Wallis interior jungle floor
      b.box(0, 0, 0, 10.8, 0.55, 9.4, 0x14532d);
      b.box(0, 0.55, 0, 9.6, 0.28, 8.2, 0x166534);
      // Monumental 15th-century dry-stacked dark volcanic basalt fortress ramparts!
      const basalt = 0x334155;
      const basaltDark = 0x1e293b;
      const mossStone = 0x475569;
      // Outer thick battered defensive perimeter with dramatic front stepped entryway gap
      b.box(0, 0.83, -2.8, 7.6, 1.95, 1.35, basaltDark);
      b.box(-3.3, 0.83, 0.1, 1.35, 1.95, 6.2, basalt);
      b.box(3.3, 0.83, 0.1, 1.35, 1.95, 6.2, basalt);
      b.box(-2.15, 0.83, 2.8, 2.8, 1.95, 1.35, mossStone);
      b.box(2.15, 0.83, 2.8, 2.8, 1.95, 1.35, mossStone);
      // Stepped stone gateway threshold & guardian bastion pillars
      b.box(0, 0.83, 2.8, 1.55, 0.48, 1.45, mossStone);
      b.box(-0.95, 2.78, 2.8, 0.72, 0.65, 0.72, basalt);
      b.box(0.95, 2.78, 2.8, 0.72, 0.65, 0.72, basalt);
      // Moss patches clinging to top of ancient basalt walls
      b.box(-3.3, 2.78, -0.6, 1.15, 0.24, 3.2, 0x4d7c0f);
      b.box(0.4, 2.78, -2.8, 4.2, 0.24, 1.05, 0x65a30d);
      // Raised inner ceremonial basalt kava mound & upright monolith slab
      b.box(-0.5, 0.83, -0.35, 3.8, 0.85, 3.1, basalt);
      b.box(-0.5, 1.68, -0.35, 2.9, 0.55, 2.3, mossStone);
      b.box(-0.5, 2.23, -0.85, 0.42, 1.55, 0.28, 0x64748b); // Sacred standing basalt backrest
      // Massive ancient gnarled banyan tree gripping the eastern fortress bastion!
      b.box(2.9, 2.6, -1.6, 0.72, 3.1, 0.72, 0x573b26);
      b.box(3.55, 0.83, -1.3, 0.28, 2.4, 0.28, 0x573b26); // Cascading aerial roots
      b.box(2.25, 0.83, -2.0, 0.26, 2.2, 0.26, 0x573b26);
      b.box(2.9, 5.4, -1.5, 3.8, 1.35, 3.4, 0x166534);
      b.box(2.7, 6.55, -1.5, 2.6, 0.85, 2.3, 0x22c55e);
      return true;
    }

    case 'wf16leavawharf': {
      // Deep sapphire Leava Bay in front + emerald coastal shelf + steep Futuna cliffs behind
      b.box(0, 0, 2.2, 11.0, 0.45, 5.2, 0x0369a1);
      b.box(0, 0.43, 2.3, 10.6, 0.12, 4.5, 0x0ea5e9, { opacity: 0.75 });
      b.box(0, 0, -1.6, 11.0, 0.95, 3.6, 0x15803d);
      // Dramatic steep Futuna volcanic ridge backdrop
      b.box(0, 0.95, -3.2, 10.6, 2.8, 1.9, 0x166534);
      b.box(-1.6, 3.75, -3.5, 6.2, 1.85, 1.4, 0x15803d);
      b.box(2.8, 3.75, -3.4, 3.8, 1.35, 1.3, 0x16a34a);
      // White coral breakwater wharf jutting into Leava Bay
      b.box(2.1, 0.45, 1.5, 2.2, 0.95, 4.6, 0xe2e8f0);
      b.box(2.1, 1.4, 1.5, 2.0, 0.18, 4.4, 0xf8fafc);
      // Inter-island red-and-white supply schooner docked beside Leava Pier
      b.box(4.2, 0.5, 1.9, 1.45, 0.65, 3.4, 0xb91c1c);
      b.box(4.2, 1.15, 1.9, 1.3, 0.25, 3.1, 0xf8fafc);
      b.box(4.2, 1.4, 1.2, 0.92, 0.82, 1.1, 0xf8fafc);
      b.box(4.2, 2.22, 2.4, 0.14, 1.55, 0.14, 0xeab308); // Cargo derrick mast
      // Iconic arched-roof oval royal Fale Fono of the Kingdom of Sigave on the left terrace!
      const fx = -2.2;
      const fz = -0.8;
      b.box(fx, 0.95, fz, 4.4, 0.42, 3.1, 0xe7dcc8); // Coral-stone royal terrace
      b.box(fx, 1.37, fz, 3.4, 0.12, 2.1, 0xdc2626); // Crimson ceremonial tapa floor mat
      // Open ring of carved ironwood posts
      for (const [px, pz] of [[-1.7, 1.1], [0, 1.2], [1.7, 1.1], [-1.7, -1.1], [0, -1.2], [1.7, -1.1]]) {
        b.box(fx + px, 1.37, fz + pz, 0.22, 1.55, 0.22, 0x5c3a21);
      }
      // Graceful tiered oval Futunan thatched roof
      b.box(fx, 2.92, fz, 4.8, 0.42, 3.4, 0x92400e);
      b.box(fx, 3.34, fz, 4.0, 0.44, 2.7, 0xb45309);
      b.box(fx, 3.78, fz, 2.9, 0.42, 1.85, 0xd97706);
      b.box(fx, 4.2, fz, 1.7, 0.34, 0.95, 0xb45309);
      return true;
    }

    case 'wf16velepalace': {
      // Southern Futuna emerald lawn overlooking the sparkling blue Sain Channel
      b.box(0, 0, 3.2, 10.8, 0.85, 2.6, 0x0284c7);
      b.box(0, 0.83, 3.1, 10.4, 0.14, 2.1, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 0, -0.9, 10.8, 1.25, 6.2, 0x16a34a);
      b.box(0, 1.25, -0.7, 9.6, 0.22, 5.2, 0x15803d);
      // Left: Grand Royal Ceremonial Fale of the Kingdom of Alo
      const ax = -2.3;
      const az = -0.3;
      b.box(ax, 1.47, az, 4.5, 0.45, 3.6, 0xd6d3d1);
      b.box(ax, 1.92, az, 3.4, 0.14, 2.4, 0xf59e0b); // Woven gold pandanus mat
      b.box(ax, 2.06, az, 0.68, 0.36, 0.68, 0x5c3a21); // Carved wooden kava tanoa bowl
      for (const [px, pz] of [[-1.75, 1.3], [1.75, 1.3], [-1.75, -1.3], [1.75, -1.3], [0, 1.4], [0, -1.4]]) {
        b.box(ax + px, 1.92, az + pz, 0.24, 1.7, 0.24, 0x78350f);
      }
      b.box(ax, 3.62, az, 4.9, 0.48, 3.9, 0x78350f);
      b.box(ax, 4.1, az, 3.9, 0.48, 3.0, 0x92400e);
      b.box(ax, 4.58, az, 2.6, 0.44, 2.0, 0xb45309);
      b.box(ax, 5.02, az, 1.4, 0.36, 1.0, 0x92400e);
      // Right: Gleaming whitewashed Ono Coastal Coral Church with cobalt roof
      const cx = 2.65;
      const cz = -0.8;
      b.box(cx, 1.47, cz, 3.25, 2.45, 3.5, 0xf8fafc);
      b.box(cx, 3.92, cz, 3.55, 0.42, 3.8, 0x1d4ed8);
      b.box(cx, 4.34, cz, 2.4, 0.42, 3.6, 0x2563eb);
      b.box(cx, 4.76, cz, 1.2, 0.38, 3.4, 0x1d4ed8);
      // Slender white belfry steeple & glowing windows
      b.box(cx, 1.47, cz + 1.7, 1.3, 4.0, 1.0, 0xf8fafc);
      b.box(cx, 5.47, cz + 1.7, 1.0, 0.75, 0.82, 0x2563eb);
      b.box(cx, 6.22, cz + 1.7, 0.14, 0.85, 0.14, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(cx, 1.75, cz + 2.22, 0.64, 1.18, 0.1, 0x7c2d12);
      b.box(cx - 1.65, 2.25, cz, 0.1, 0.98, 0.58, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Flowering frangipani trees flanking the royal courtyard
      for (const [tx, tz] of [[-4.5, 1.6], [0.4, 1.5], [4.5, 1.4]]) {
        b.box(tx, 1.47, tz, 0.24, 1.85, 0.24, 0x78350f);
        b.box(tx, 3.2, tz, 1.4, 0.68, 1.4, 0x22c55e);
        b.box(tx, 3.75, tz, 0.82, 0.3, 0.82, 0xfef9c3);
      }
      return true;
    }

    case 'wf16alofisain': {
      // Sparkling cobalt-to-turquoise Sain Channel separating Futuna and Alofi
      b.box(0, 0, 2.4, 11.0, 0.9, 4.4, 0x0284c7);
      b.box(0, 0.88, 2.3, 10.6, 0.14, 3.6, 0x22d3ee, { opacity: 0.78 });
      // Blinding white ivory sand crescent of Alofitai & lush terraced hillside taro slopes behind
      b.box(0, 0, -0.35, 10.8, 1.15, 2.2, 0xfef9c3);
      b.box(0, 0, -2.7, 10.8, 1.75, 3.0, 0x15803d);
      b.box(0, 1.75, -3.3, 9.8, 1.25, 2.0, 0x16a34a);
      b.box(-1.5, 3.0, -3.6, 6.4, 1.05, 1.35, 0x15803d);
      // Miniature snow-white Alofitai seaside chapel with crimson pitched roof!
      b.box(-2.4, 1.15, -0.9, 2.4, 1.75, 2.3, 0xf8fafc);
      b.box(-2.4, 2.9, -0.9, 2.75, 0.38, 2.6, 0xdc2626);
      b.box(-2.4, 3.28, -0.9, 1.85, 0.36, 2.4, 0xb91c1c);
      b.box(-2.4, 3.64, -0.9, 0.9, 0.3, 2.2, 0xdc2626);
      b.box(-2.4, 3.94, 0.1, 0.14, 0.72, 0.14, 0xf8fafc);
      b.box(-2.4, 1.35, 0.28, 0.6, 1.08, 0.1, 0x1d4ed8);
      // Monumental spreading sacred banyan grove with aerial roots on the right shore
      b.box(2.3, 1.15, -1.2, 0.78, 2.8, 0.78, 0x5c3a21);
      b.box(1.3, 1.15, -0.8, 0.28, 2.4, 0.28, 0x5c3a21);
      b.box(3.3, 1.15, -0.9, 0.28, 2.5, 0.28, 0x5c3a21);
      b.box(2.3, 3.8, -1.1, 4.6, 1.45, 3.5, 0x14532d);
      b.box(2.2, 5.05, -1.1, 3.4, 0.98, 2.5, 0x16a34a);
      b.box(2.1, 5.9, -1.1, 2.0, 0.62, 1.6, 0x22c55e);
      // Two colorful Futunan outrigger skiffs pulled onto the ivory sand & drifting in the channel
      b.box(0.5, 1.15, 0.65, 2.1, 0.34, 0.6, 0xeab308);
      b.box(0.5, 1.15, 1.28, 1.55, 0.16, 0.18, 0x92400e);
      b.box(-2.4, 0.96, 2.65, 2.4, 0.38, 0.64, 0xef4444);
      b.box(-2.4, 0.96, 3.38, 1.8, 0.18, 0.18, 0xf8fafc);
      return true;
    }

    // ==========================================
    // 🇵🇳 PITCAIRN ISLANDS (+8)
    // ==========================================
    case 'pn16adamsgrave': {
      // Terraced Adamstown red-earth path & lush emerald hibiscus hillside
      b.box(0, 0, 0, 10.6, 1.05, 9.0, 0x15803d);
      b.box(0, 1.05, -0.8, 9.8, 0.65, 6.8, 0x16a34a);
      b.box(0, 1.7, -3.1, 9.4, 0.95, 2.2, 0x14532d); // Rising Adamstown hillside behind
      b.box(0, 1.05, 3.1, 9.2, 0.18, 1.65, 0x9a3412); // Iconic Pitcairn red-earth lane
      // Low dark volcanic-stone rectangular enclosure around John Adams's 1829 grave
      const basalt = 0x475569;
      b.box(-1.6, 1.7, -0.4, 4.2, 0.36, 3.6, 0x14532d);
      b.box(-1.6, 2.06, 1.28, 4.2, 0.48, 0.3, basalt);
      b.box(-1.6, 2.06, -2.08, 4.2, 0.48, 0.3, basalt);
      b.box(-3.58, 2.06, -0.4, 0.3, 0.48, 3.6, basalt);
      b.box(0.38, 2.06, -0.4, 0.3, 0.48, 3.6, basalt);
      // Crisp white upright memorial headstone & ledger slab of John Adams
      b.box(-1.6, 2.06, -0.25, 1.4, 0.38, 2.2, 0xe2e8f0);
      b.box(-1.6, 2.44, -1.15, 1.3, 1.8, 0.34, 0xf8fafc);
      b.box(-1.6, 4.24, -1.15, 0.88, 0.3, 0.34, 0xf8fafc); // Rounded arch top
      b.box(-1.6, 3.05, -0.95, 0.85, 0.74, 0.08, 0x64748b); // Inscribed lead tablet accent
      // Salvaged 1790 HMS Bounty iron naval cannon on a timber carriage on the right lawn!
      const cx = 2.65;
      const cz = 0.25;
      b.box(cx, 1.7, cz, 2.5, 0.28, 2.3, 0xd6d3d1); // Display plinth
      b.box(cx, 1.98, cz, 1.4, 0.58, 1.1, 0x78350f); // Oak gun carriage
      for (const [wx, wz] of [[-0.55, 0.64], [0.55, 0.64], [-0.55, -0.64], [0.55, -0.64]]) {
        b.box(cx + wx, 1.98, cz + wz, 0.44, 0.44, 0.18, 0x451a03);
      }
      b.box(cx + 0.25, 2.52, cz, 2.25, 0.44, 0.44, 0x1e293b); // Iron barrel
      b.box(cx - 0.85, 2.57, cz, 0.34, 0.34, 0.34, 0x334155); // Breech knob
      // Fragrant white-gold frangipani tree & crimson hibiscus shrubs shading the grave
      b.box(-3.6, 2.65, -2.7, 0.34, 2.4, 0.34, 0x78350f);
      b.box(-3.4, 4.9, -2.5, 2.7, 0.92, 2.5, 0x22c55e);
      b.box(-3.2, 5.65, -2.3, 1.9, 0.45, 1.75, 0xfef9c3); // Frangipani blossoms
      for (const [hx, hz] of [[1.4, -2.6], [3.8, -2.4], [-3.8, 1.9]]) {
        b.box(hx, 1.7, hz, 1.0, 0.78, 1.0, 0x15803d);
        b.box(hx, 2.45, hz, 0.58, 0.3, 0.58, 0xe11d48);
      }
      return true;
    }

    case 'pn16garnetsridge': {
      // Deep Pacific horizon rim surrounding Pitcairn's steep 347 m emerald volcanic spine!
      b.box(0, 0, 0, 11.0, 0.36, 9.6, 0x0369a1);
      // Dramatic stepped central volcanic ridge rising sharply above Pawala Valley
      b.box(0, 0.36, 0, 9.4, 1.05, 7.8, 0x14532d);
      b.box(-0.2, 1.41, -0.2, 7.6, 1.15, 5.8, 0x15803d);
      b.box(-0.3, 2.56, -0.3, 5.8, 1.15, 4.1, 0x16a34a);
      b.box(-0.3, 3.71, -0.35, 4.0, 0.95, 2.6, 0x15803d);
      // Signature terracotta red-clay Pitcairn ridge footpath winding to the summit
      b.box(-2.8, 1.45, 2.2, 1.4, 0.22, 1.1, 0xb45309);
      b.box(-1.6, 2.6, 1.4, 1.3, 0.22, 1.0, 0xc2410c);
      b.box(-0.3, 3.75, 0.85, 1.4, 0.22, 0.95, 0xb45309);
      b.box(0.0, 4.66, -0.35, 3.4, 0.18, 2.1, 0xc2410c);
      // Timber Garnet's Ridge panoramic lookout pavilion on the summit crest
      b.box(-0.65, 4.84, -0.45, 2.1, 0.22, 1.65, 0x92400e);
      for (const [px, pz] of [[-1.55, 0.25], [0.25, 0.25], [-1.55, -1.15], [0.25, -1.15]]) {
        b.box(px, 5.06, pz, 0.16, 1.45, 0.16, 0x78350f);
      }
      b.box(-0.65, 6.51, -0.45, 2.5, 0.32, 2.0, 0x166534); // Forest-green roof
      b.box(-0.65, 6.83, -0.45, 1.6, 0.26, 1.3, 0x15803d);
      // Slender white Pitcairn island radio/weather relay mast beside the shelter
      b.box(1.1, 4.84, -0.5, 0.42, 0.45, 0.42, 0xcbd5e1);
      b.box(1.1, 5.29, -0.5, 0.16, 2.85, 0.16, 0xf8fafc);
      b.box(1.1, 7.65, -0.5, 0.65, 0.14, 0.14, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.7 });
      // Lush miro-wood & tree-fern clusters on the plunging valley flanks
      for (const [tx, ty, tz] of [[-3.3, 1.4, -1.6], [3.2, 1.4, 1.5], [2.4, 2.55, -1.5], [-2.5, 2.55, -1.2]]) {
        b.box(tx, ty, tz, 0.24, 1.25, 0.24, 0x5c3a21);
        b.box(tx, ty + 1.15, tz, 1.4, 0.45, 1.4, 0x22c55e);
      }
      return true;
    }

    case 'pn16ducieatoll': {
      // Deep South Pacific midnight-blue ocean surrounding the world's southernmost coral atoll!
      b.box(0, 0, 0, 11.2, 1.05, 10.0, 0x1e3a8a);
      // Outer foaming coral reef ring shelf
      b.box(0, 1.0, 0, 9.4, 0.28, 8.4, 0x38bdf8, { opacity: 0.72 });
      // Luminous glassy turquoise central Ducie lagoon
      b.box(0, 1.15, 0, 6.4, 0.24, 5.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.28 });
      b.box(0, 1.32, 0, 5.4, 0.14, 4.6, 0x67e8f9, { opacity: 0.78 });
      // Four iconic coral motus forming Ducie's unbroken ring: Acadia (North), Pandora (South), Edwards & Westward!
      const sand = 0xfef9c3;
      const bush = 0x15803d;
      const bushBright = 0x22c55e;
      // Acadia Island (largest crescent motu along the north & east rim)
      b.box(0.0, 1.25, -3.15, 6.6, 0.65, 1.65, sand);
      b.box(3.4, 1.25, -0.8, 1.65, 0.65, 4.8, sand);
      b.box(0.0, 1.9, -3.15, 5.6, 0.85, 1.15, bush);
      b.box(3.4, 1.9, -0.8, 1.15, 0.85, 4.0, bushBright);
      // Pandora Island (southern crescent motu)
      b.box(0.5, 1.25, 3.15, 5.0, 0.6, 1.55, sand);
      b.box(0.5, 1.85, 3.15, 4.0, 0.72, 1.05, bush);
      // Edwards Islet (southeast) & Westward Islet (west)
      b.box(2.9, 1.25, 2.25, 1.65, 0.55, 1.4, sand);
      b.box(2.9, 1.8, 2.25, 1.15, 0.62, 0.92, bushBright);
      b.box(-3.55, 1.25, 0.15, 1.55, 0.6, 3.8, sand);
      b.box(-3.55, 1.85, 0.15, 1.05, 0.7, 2.9, bush);
      // 1881 Acadia iron barque shipwreck ribs resting on the southern outer reef!
      b.box(-2.1, 1.28, 3.65, 1.75, 0.36, 0.62, 0x7c2d12);
      b.box(-2.4, 1.64, 3.65, 0.16, 0.92, 0.16, 0x9a3412);
      // Dense wheeling cloud of snow-white Murphy's petrels & tropicbirds over the sanctuary!
      for (const [bx, by, bz] of [
        [-1.8, 4.1, -2.5], [1.6, 4.5, -2.8], [3.2, 4.0, 0.2], [0.4, 4.8, 0.5],
        [-2.8, 3.8, 0.8], [1.2, 4.2, 2.6], [-0.8, 5.1, -0.9], [2.4, 4.9, -1.6],
      ]) {
        b.box(bx, by, bz, 0.48, 0.14, 0.22, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.35 });
      }
      return true;
    }

    case 'pn16museum': {
      // Lush Adamstown hillside lawn & red-earth lane
      b.box(0, 0, 0, 10.6, 0.52, 9.0, 0x15803d);
      b.box(0, 0.52, 3.2, 9.6, 0.14, 1.5, 0xb45309); // Red-earth Adamstown lane
      b.box(0, 0.52, 1.4, 2.0, 0.16, 2.1, 0xd6d3d1); // Entry stone path
      // Raised timber foundation piers & wide shaded Pitcairn island verandah
      const cedar = 0xb45309;
      const timber = 0xd97706;
      const roofGreen = 0x166534;
      const roofBright = 0x15803d;
      b.box(-0.3, 0.52, -0.7, 6.8, 0.48, 4.8, 0x78350f);
      b.box(-0.3, 1.0, -0.7, 7.1, 0.24, 5.1, cedar);
      // Museum timber gallery hall
      b.box(-0.3, 1.24, -1.0, 5.6, 2.35, 3.5, timber);
      // Warm glowing exhibition windows showing Bounty & Polynesian galleries
      for (const wx of [-2.1, -0.9, 0.3, 1.5]) {
        b.box(wx, 1.85, 0.78, 0.72, 0.92, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Crisp white verandah railing & posts
      for (const px of [-3.5, -2.1, -0.7, 0.7, 2.1, 2.9]) {
        b.box(px, 1.24, 1.65, 0.16, 2.2, 0.16, 0xf8fafc);
      }
      b.box(-0.3, 1.95, 1.65, 6.6, 0.14, 0.14, 0xf8fafc);
      // Signature Pitcairn forest-green corrugated gable roof
      b.box(-0.3, 3.59, -0.6, 7.6, 0.38, 5.6, roofGreen);
      b.box(-0.3, 3.97, -0.6, 6.1, 0.42, 5.4, roofBright);
      b.box(-0.3, 4.39, -0.6, 4.2, 0.42, 5.2, roofGreen);
      b.box(-0.3, 4.81, -0.6, 2.1, 0.34, 5.0, roofBright);
      // Outdoor maritime relics display: giant dark-iron HMS Bounty anchor & wooden signpost
      b.box(3.55, 0.52, 1.15, 1.55, 0.32, 1.55, 0xd6d3d1);
      b.box(3.55, 0.84, 1.15, 0.24, 1.85, 0.24, 0x1e293b); // Anchor shank
      b.box(3.55, 2.35, 1.15, 1.15, 0.22, 0.22, 0x78350f); // Wooden anchor stock
      b.box(3.55, 0.98, 1.15, 1.25, 0.24, 0.24, 0x1e293b); // Fluke arms
      // Tropical banana & hibiscus garden borders
      for (const [gx, gz] of [[-4.3, 1.8], [-4.2, -2.5], [4.1, -2.4]]) {
        b.box(gx, 0.52, gz, 0.28, 2.2, 0.28, 0x16a34a);
        b.box(gx, 2.6, gz, 1.65, 0.48, 1.65, 0x22c55e);
      }
      return true;
    }

    case 'pn16shiplanding': {
      // Deep starry-night-accented Bounty Bay surf beneath sheer dark volcanic promontory!
      b.box(0, 0, 2.1, 10.8, 0.88, 5.2, 0x0c4a6e);
      b.box(0, 0.86, 2.3, 10.4, 0.14, 4.4, 0x0284c7, { opacity: 0.78 });
      // Subtle submerged HMS Bounty timber keel silhouette visible in turquoise shallows!
      b.box(2.3, 0.84, 2.8, 2.4, 0.18, 0.82, 0x78350f, { opacity: 0.65 });
      b.box(2.3, 0.94, 2.1, 3.2, 0.1, 0.38, 0xf8fafc, { opacity: 0.82 }); // Surf line
      // Sheer dark basalt cliff headland rising dramatically at Ship Landing Point
      const basalt = 0x334155;
      const basaltDark = 0x1e293b;
      b.box(-1.2, 0.88, -1.6, 7.8, 2.65, 4.4, basaltDark);
      b.box(-1.5, 3.53, -1.8, 6.6, 1.9, 3.8, basalt);
      b.box(-1.6, 5.43, -1.9, 6.0, 0.52, 3.4, 0x15803d); // Emerald headland turf
      // Elevated cedar-timber International Dark Sky Sanctuary observatory deck cantilevered over cliff!
      b.box(-0.6, 5.95, -0.7, 4.3, 0.26, 3.3, 0x92400e);
      b.box(0.95, 4.5, 0.55, 0.24, 1.45, 0.24, 0x78350f); // Cliff support struts
      b.box(-2.1, 4.5, 0.55, 0.24, 1.45, 0.24, 0x78350f);
      // Deck railing posts & wooden lookout bench
      b.box(-0.6, 6.75, 0.85, 4.2, 0.12, 0.12, 0xb45309);
      b.box(1.45, 6.75, -0.7, 0.12, 0.12, 3.2, 0xb45309);
      // Gleaming brass astronomical telescope aimed upward toward Pitcairn's Dark Sky!
      b.box(-0.3, 6.21, -0.5, 0.24, 1.25, 0.24, 0x334155); // Tripod mount
      b.box(-0.3, 7.46, -0.3, 0.36, 0.36, 1.68, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(-0.3, 7.68, 0.35, 0.42, 0.42, 0.35, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.7 });
      // Glowing indigo-and-gold Dark Sky Sanctuary celestial emblem stele
      b.box(-2.05, 6.21, -1.35, 0.98, 1.5, 0.28, 0x312e81);
      b.box(-2.05, 7.08, -1.18, 0.36, 0.36, 0.08, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 });
      return true;
    }

    case 'pn16tedside': {
      // Crystal cobalt western Pacific cove water at Tedside
      b.box(0, 0, 1.6, 11.0, 0.48, 6.2, 0x0369a1);
      b.box(0, 0.46, 1.8, 10.6, 0.12, 5.4, 0x0ea5e9, { opacity: 0.76 });
      // Towering dark basalt cliffs curving around the left & back of Tedside Harbour
      const basalt = 0x334155;
      const basaltDark = 0x1e293b;
      b.box(-3.6, 0.48, -1.2, 3.6, 3.5, 5.8, basaltDark);
      b.box(-3.9, 3.98, -1.6, 3.0, 1.85, 4.4, basalt);
      b.box(-0.2, 0.48, -2.9, 6.2, 2.85, 2.5, basalt);
      b.box(-3.8, 5.83, -1.6, 2.8, 0.5, 4.1, 0x15803d);
      b.box(-0.2, 3.33, -2.9, 5.8, 0.48, 2.2, 0x16a34a);
      // Dramatic western volcanic sea arch headland on the right flank!
      b.box(3.4, 0.48, -1.9, 2.2, 2.9, 2.2, basaltDark);
      b.box(4.2, 0.48, 1.5, 1.45, 2.7, 1.45, basalt);
      b.box(3.85, 2.55, -0.2, 1.75, 0.95, 4.6, basalt); // Sea arch span
      b.box(3.85, 3.5, -0.2, 1.5, 0.42, 4.1, 0x16a34a);
      // Carved pale-concrete Pitcairn landing slipway sloping cleanly into the water!
      b.box(-1.2, 0.48, 0.65, 2.3, 0.68, 3.6, 0xcbd5e1);
      b.box(-1.2, 1.16, -0.65, 2.3, 0.58, 2.2, 0xe2e8f0);
      b.box(-1.2, 1.74, -1.7, 2.1, 0.48, 1.6, 0xb45309); // Steep red-clay quad road climbing inland
      // Signature bright-orange aluminum Pitcairn supply longboat approaching the ramp!
      b.box(0.9, 0.52, 2.35, 1.55, 0.55, 3.3, 0xf97316);
      b.box(0.9, 1.07, 2.35, 1.35, 0.18, 2.95, 0xf8fafc);
      b.box(0.9, 1.25, 1.55, 0.92, 0.62, 0.95, 0xf8fafc); // Wheelhouse cabin
      b.box(0.9, 1.5, 2.05, 0.72, 0.28, 0.08, 0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      return true;
    }

    case 'pn16hendersoncaves': {
      // Crystal turquoise UNESCO reef flats & blinding white crescent North Beach strand
      b.box(0, 0, 2.9, 11.0, 0.42, 3.0, 0x0284c7);
      b.box(0, 0.4, 2.8, 10.6, 0.12, 2.5, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0, 0.75, 11.0, 0.58, 2.2, 0xfef9c3); // Snow-white coral strand
      // Two endangered Pacific green sea turtles resting on untouched North Beach!
      for (const [tx, tz] of [[-2.3, 1.25], [2.4, 1.05]]) {
        b.box(tx, 0.58, tz, 0.78, 0.24, 0.95, 0x166534);
        b.box(tx, 0.6, tz - 0.58, 0.28, 0.18, 0.28, 0x15803d);
        b.box(tx - 0.48, 0.58, tz - 0.1, 0.34, 0.1, 0.45, 0x15803d);
        b.box(tx + 0.48, 0.58, tz - 0.1, 0.34, 0.1, 0.45, 0x15803d);
      }
      // Towering raised fossilized coral-limestone cliffs with twin undercut Polynesian habitation caves!
      const fossil = 0xe7dcc8;
      const fossilMid = 0xd6d3d1;
      const caveDark = 0x57534e;
      // Three cliff piers framing twin recessed habitation sea caves
      b.box(-4.1, 0.58, -1.9, 2.4, 3.8, 3.6, fossilMid);
      b.box(0.0, 0.58, -1.9, 1.8, 3.8, 3.6, fossil);
      b.box(4.1, 0.58, -1.9, 2.4, 3.8, 3.6, fossilMid);
      b.box(0, 0.58, -3.45, 8.8, 3.8, 0.75, caveDark); // Deep recessed cave back walls
      // Overhanging flat fossil-reef cliff top crowned with dense endemic Henderson jungle
      b.box(0, 4.15, -1.9, 10.6, 0.95, 3.9, fossil);
      b.box(0, 5.1, -1.9, 10.0, 0.65, 3.5, 0x14532d);
      b.box(-2.6, 5.75, -2.0, 3.2, 0.95, 2.4, 0x166534);
      b.box(2.2, 5.75, -1.8, 3.4, 1.05, 2.4, 0x15803d);
      // Glowing ancient Polynesian campfire hearth inside the left sea cave & limestone stalactites!
      b.box(-2.0, 0.62, -1.8, 0.72, 0.34, 0.72, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      b.box(-2.0, 0.96, -1.8, 0.38, 0.36, 0.38, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      for (const sx of [-2.6, -1.3, 1.4, 2.5]) {
        b.box(sx, 3.15, -1.2, 0.24, 1.05, 0.24, 0xfef3c7);
      }
      return true;
    }

    case 'pn16tautama': {
      // Wild foaming southern Pitcairn surf beneath steep dark Tautama basalt quarry cliffs
      b.box(0, 0, 2.9, 10.8, 0.46, 2.8, 0x0c4a6e);
      b.box(0, 0.44, 2.3, 10.4, 0.12, 0.85, 0xf8fafc, { opacity: 0.85 });
      // Stepped fine-grained dark-slate volcanic basalt quarry face!
      const obsidian = 0x0f172a;
      const slateDark = 0x1e293b;
      const slateMid = 0x334155;
      const flakeGrey = 0x64748b;
      b.box(0, 0.46, -0.7, 10.2, 1.35, 5.2, slateDark);
      b.box(-0.6, 1.81, -1.4, 8.6, 1.45, 3.8, slateMid);
      b.box(-1.0, 3.26, -2.0, 6.8, 1.55, 2.6, slateDark);
      // Gleaming exposed blue-black fine-grained adze-stone vein cut cleanly into the cliff!
      b.box(-1.4, 2.0, -0.1, 3.4, 2.3, 0.95, obsidian);
      b.box(2.1, 1.81, -0.2, 2.2, 1.25, 1.4, obsidian);
      // Sculpted ancient Polynesian stone adze roughouts & chipped basalt flake mounds on terrace
      b.box(-0.4, 1.81, 0.95, 1.25, 0.42, 0.95, flakeGrey);
      b.box(1.5, 1.81, 1.15, 0.85, 0.35, 0.45, obsidian);
      b.box(1.5, 2.16, 1.15, 0.48, 0.22, 0.85, slateMid); // Carved stone adze blade silhouette
      b.box(-2.8, 1.81, 1.05, 0.95, 0.55, 0.85, flakeGrey);
      // Emerald coastal ridge cap & wind-sculpted stilt-rooted pandanus trees
      b.box(-1.0, 4.81, -2.1, 6.6, 0.55, 2.5, 0x15803d);
      for (const [px, pz] of [[-3.4, -2.0], [1.4, -2.2]]) {
        b.box(px, 5.36, pz, 0.26, 1.65, 0.26, 0x78350f);
        b.box(px - 0.3, 5.36, pz + 0.2, 0.14, 0.72, 0.14, 0x92400e); // Stilt roots
        b.box(px + 0.3, 5.36, pz - 0.2, 0.14, 0.72, 0.14, 0x92400e);
        b.box(px, 6.9, pz, 1.85, 0.55, 1.85, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇸🇭 SAINT HELENA (+8)
    // ==========================================
    case 'sh16stjames': {
      // Narrow sunlit Jamestown canyon floor, cobalt Atlantic waterfront & sheer volcanic valley walls!
      b.box(0, 0, 3.2, 11.0, 0.42, 2.4, 0x0369a1);
      b.box(0, 0.4, 3.1, 10.6, 0.12, 1.9, 0x38bdf8, { opacity: 0.75 });
      b.box(0, 0, -0.8, 11.0, 0.72, 6.2, 0xd6d3d1); // Georgian cobblestone square
      // Flanking russet-brown James Valley cliff shoulders
      b.box(-4.7, 0.72, -1.6, 1.6, 3.4, 4.8, 0x78716c);
      b.box(4.7, 0.72, -1.6, 1.6, 3.4, 4.8, 0x57534e);
      // Iconic 1774 St. James' Church (Oldest Anglican church in Southern Hemisphere!) on left-center
      const cream = 0xfef3c7;
      const white = 0xf8fafc;
      const slate = 0x334155;
      const cx = -1.35;
      const cz = -1.2;
      b.box(cx, 0.72, cz, 3.4, 2.55, 3.8, cream);
      b.box(cx, 3.27, cz, 3.65, 0.38, 4.05, slate);
      b.box(cx, 3.65, cz, 2.5, 0.38, 3.85, 0x475569);
      b.box(cx, 4.03, cz, 1.25, 0.34, 3.65, slate);
      // Square Georgian clock tower & soaring slender white needle spire!
      b.box(cx, 0.72, cz + 1.95, 1.65, 4.3, 1.55, white);
      b.box(cx, 3.75, cz + 2.75, 0.65, 0.65, 0.08, 0x1e293b); // Clock face
      b.box(cx, 3.75, cz + 2.78, 0.42, 0.42, 0.06, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(cx, 5.02, cz + 1.95, 1.35, 0.85, 1.35, white);
      b.box(cx, 5.87, cz + 1.95, 0.92, 1.25, 0.92, 0xf1f5f9);
      b.box(cx, 7.12, cz + 1.95, 0.52, 1.35, 0.52, white);
      b.box(cx, 8.47, cz + 1.95, 0.22, 1.15, 0.22, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Warm arched church windows
      for (const wz of [-2.2, -1.2, -0.2]) {
        b.box(cx - 1.72, 1.45, wz, 0.1, 1.05, 0.48, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // Fortified Jamestown Castle Sea Gate & Moat Archway on the right!
      const gx = 2.35;
      const gz = 1.25;
      b.box(gx - 1.15, 0.72, gz, 0.95, 2.35, 1.15, 0xe7dcc8);
      b.box(gx + 1.15, 0.72, gz, 0.95, 2.35, 1.15, 0xe7dcc8);
      b.box(gx, 2.38, gz, 3.35, 0.82, 1.25, 0xd6c3a5); // Arched Sea Gate lintel
      for (const mx of [-1.35, -0.45, 0.45, 1.35]) {
        b.box(gx + mx, 3.2, gz, 0.45, 0.36, 0.95, 0xe7dcc8); // Crenellated battlements
      }
      // Castle Gardens palm behind the Sea Gate
      b.box(2.35, 0.72, -1.6, 0.28, 2.9, 0.28, 0x78350f);
      b.box(2.35, 3.55, -1.6, 1.75, 0.5, 1.75, 0x22c55e);
      return true;
    }

    case 'sh16napoleontomb': {
      // Hushed sunken emerald amphitheater of Sane Valley (Geranium Valley)
      b.box(0, 0, 0, 10.8, 0.55, 9.4, 0x15803d);
      // Rising green valley walls cradling the tranquil memorial hollow
      b.box(0, 0.55, -3.5, 10.6, 1.65, 2.2, 0x166534);
      b.box(-4.3, 0.55, -0.4, 2.2, 1.45, 7.6, 0x166534);
      b.box(4.3, 0.55, -0.4, 2.2, 1.45, 7.6, 0x15803d);
      // Napoleon's clear freshwater spring trickling across the foreground
      b.box(0, 0.52, 3.4, 8.6, 0.16, 0.95, 0x38bdf8, { opacity: 0.78 });
      // Crisp stone-paved memorial circle in the heart of the glen
      b.box(0, 0.55, 0.1, 4.6, 0.22, 4.2, 0xe2e8f0);
      b.box(0, 0.77, 0.1, 3.8, 0.14, 3.4, 0xf1f5f9);
      // Iconic three plain unmarked grey stone slabs of Emperor Napoleon's 1821–1840 tomb!
      b.box(0, 0.91, 0.1, 1.45, 0.32, 2.35, 0x94a3b8);
      b.box(0, 1.23, -0.65, 1.32, 0.12, 0.68, 0xcbd5e1);
      b.box(0, 1.23, 0.1, 1.32, 0.12, 0.68, 0xd6d3d1);
      b.box(0, 1.23, 0.85, 1.32, 0.12, 0.68, 0xcbd5e1);
      // Black wrought-iron picket fence encircling the tomb slabs
      const iron = 0x1e293b;
      for (const fx of [-1.5, -0.75, 0, 0.75, 1.5]) {
        b.box(fx, 0.91, 1.65, 0.1, 0.95, 0.1, iron);
        b.box(fx, 0.91, -1.45, 0.1, 0.95, 0.1, iron);
      }
      for (const fz of [-0.7, 0.1, 0.9]) {
        b.box(-1.5, 0.91, fz, 0.1, 0.95, 0.1, iron);
        b.box(1.5, 0.91, fz, 0.1, 0.95, 0.1, iron);
      }
      b.box(0, 1.75, 1.65, 3.1, 0.1, 0.1, iron);
      b.box(0, 1.75, -1.45, 3.1, 0.1, 0.1, iron);
      b.box(-1.5, 1.75, 0.1, 0.1, 0.1, 3.2, iron);
      b.box(1.5, 1.75, 0.1, 0.1, 0.1, 3.2, iron);
      // Iconic weeping willows & slender dark-green cypresses shading the French domain!
      for (const [wx, wz] of [[-2.7, -1.6], [2.7, -1.4]]) {
        b.box(wx, 0.55, wz, 0.38, 3.4, 0.38, 0x5c3a21);
        b.box(wx, 3.65, wz, 2.6, 1.1, 2.5, 0x22c55e);
        b.box(wx - 0.85, 2.4, wz + 0.6, 0.45, 1.4, 0.45, 0x4ade80); // Drooping willow boughs
        b.box(wx + 0.85, 2.5, wz + 0.5, 0.45, 1.3, 0.45, 0x4ade80);
      }
      for (const [cx, cz] of [[-3.8, -3.1], [0.0, -3.4], [3.8, -3.1]]) {
        b.box(cx, 2.2, cz, 0.72, 3.2, 0.72, 0x14532d);
        b.box(cx, 5.4, cz, 0.42, 1.45, 0.42, 0x166534);
      }
      return true;
    }

    case 'sh16briarspavilion': {
      // Terraced floral Saint Helena hillside garden & gravel path
      b.box(0, 0, 0, 10.6, 0.55, 9.2, 0x15803d);
      b.box(0, 0.55, -0.5, 9.2, 0.65, 7.2, 0x16a34a);
      b.box(0, 0.55, 3.15, 9.2, 0.6, 0.36, 0xa8a29e); // Stone garden terrace wall
      b.box(0, 1.2, 2.1, 2.1, 0.14, 2.0, 0xfef3c7); // Approach walk
      // Enchanting white-and-cream Regency Briars Pavilion with delicate trellised verandah!
      const white = 0xf8fafc;
      const cream = 0xfef3c7;
      const slate = 0x334155;
      const slateDark = 0x1e293b;
      b.box(0, 1.2, -0.5, 5.4, 0.32, 4.8, 0xe2e8f0); // Raised veranda plinth
      b.box(0, 1.52, -0.7, 3.9, 2.35, 3.3, cream); // Main Regency salon
      // Slender white trellised colonnade verandah all around the front & sides
      for (const cx of [-2.45, -1.25, 0, 1.25, 2.45]) {
        b.box(cx, 1.52, 1.68, 0.16, 2.2, 0.16, white);
      }
      for (const cz of [0.55, -0.65, -1.85]) {
        b.box(-2.45, 1.52, cz, 0.16, 2.2, 0.16, white);
        b.box(2.45, 1.52, cz, 0.16, 2.2, 0.16, white);
      }
      // Warm glowing Regency French doors & green louvered shutters
      b.box(0, 1.65, 0.98, 1.05, 1.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(-1.15, 1.85, 0.98, 0.55, 1.15, 0.12, 0x166534);
      b.box(1.15, 1.85, 0.98, 0.55, 1.15, 0.12, 0x166534);
      // Iconic upturned flared Regency pagoda-style roof with finial!
      b.box(0, 3.75, -0.5, 6.2, 0.34, 5.4, slateDark); // Wide flaring eaves
      b.box(0, 4.09, -0.5, 4.9, 0.45, 4.2, slate);
      b.box(0, 4.54, -0.5, 3.5, 0.52, 3.0, slateDark);
      b.box(0, 5.06, -0.5, 2.1, 0.55, 1.8, slate);
      b.box(0, 5.61, -0.5, 0.95, 0.48, 0.85, slateDark);
      b.box(0, 6.09, -0.5, 0.18, 0.72, 0.18, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Blooming scarlet bougainvillea & slender cypresses framing the Balcombe garden
      for (const [bx, bz, col] of [[-3.5, 1.8, 0xe11d48], [3.5, 1.8, 0xec4899], [-3.7, -2.5, 0x14532d], [3.7, -2.5, 0x14532d]] as [number, number, number][]) {
        if (col === 0x14532d) {
          b.box(bx, 1.2, bz, 0.78, 3.6, 0.78, col);
          b.box(bx, 4.8, bz, 0.45, 1.4, 0.45, 0x166534);
        } else {
          b.box(bx, 1.2, bz, 1.25, 1.05, 1.15, 0x15803d);
          b.box(bx, 2.15, bz, 0.95, 0.45, 0.9, col);
        }
      }
      return true;
    }

    case 'sh16sandybay': {
      // Wild foaming South Atlantic turquoise rollers pounding black volcanic Sandy Bay!
      b.box(0, 0, 3.1, 11.0, 0.44, 2.8, 0x0369a1);
      b.box(0, 0.42, 2.5, 10.6, 0.14, 0.95, 0xf8fafc, { opacity: 0.88 }); // Crashing surf foam
      // Glittering charcoal-black volcanic sand crescent strand!
      b.box(0, 0, 0.85, 11.0, 0.58, 2.5, 0x1e293b);
      b.box(0, 0.56, 0.95, 10.4, 0.12, 1.9, 0x334155);
      // Multicolored red-ochre & dark basalt southern caldera cliff amphitheater behind beach
      b.box(-3.8, 0.58, -2.2, 3.2, 3.6, 3.6, 0x7c2d12);
      b.box(-3.8, 4.18, -2.4, 2.8, 1.35, 3.0, 0xb45309);
      b.box(3.8, 0.58, -2.2, 3.2, 3.9, 3.6, 0x57534e);
      b.box(3.8, 4.48, -2.4, 2.6, 1.45, 2.9, 0x9a3412);
      b.box(0, 0.58, -3.2, 4.8, 2.6, 1.8, 0x78716c);
      // Iconic sharp vertical black volcanic basalt dyke slicing straight through the right cliff!
      b.box(2.55, 0.58, -1.6, 0.65, 5.2, 2.2, 0x0f172a);
      // 18th-century Georgian stone coastal defense wall with cannon embrasures
      b.box(-0.6, 0.58, -0.55, 5.8, 1.15, 0.52, 0xa8a29e);
      for (const mx of [-2.9, -1.7, -0.5, 0.7, 1.9]) {
        b.box(mx, 1.73, -0.55, 0.62, 0.36, 0.52, 0xd6d3d1);
      }
      // Historic rounded stone vaulted coastal lime kiln on the left valley floor
      b.box(-2.4, 0.58, -1.5, 1.85, 1.75, 1.85, 0xd6d3d1);
      b.box(-2.4, 2.33, -1.5, 1.45, 0.65, 1.45, 0xe7dcc8);
      b.box(-2.4, 0.78, -0.54, 0.68, 0.92, 0.14, 0x1e293b); // Kiln firebox arch
      return true;
    }

    case 'sh16rupertsbay': {
      // Crystalline turquoise Rupert's Bay inlet framed by arid rust-brown volcanic gorge cliffs
      b.box(0, 0, 1.6, 11.0, 0.9, 6.0, 0x0284c7);
      b.box(0, 0.88, 1.8, 10.6, 0.14, 5.2, 0x22d3ee, { opacity: 0.74 });
      // Arid volcanic valley floor & sheer rust-ochre cliff wall behind
      b.box(0, 0, -2.5, 11.0, 1.4, 2.8, 0x92400e);
      b.box(-3.6, 1.4, -3.2, 3.8, 3.1, 1.9, 0x7c2d12);
      b.box(3.4, 1.4, -3.2, 4.0, 2.8, 1.9, 0x78716c);
      b.box(-4.8, 0.9, -0.8, 1.4, 2.2, 3.2, 0x7c2d12); // Western gorge flank
      // Modern 2016 pale-grey concrete deepwater cargo jetty on the right!
      b.box(2.35, 0.9, 0.85, 3.0, 1.15, 5.3, 0x94a3b8);
      b.box(2.35, 2.05, 0.85, 2.8, 0.22, 5.1, 0xe2e8f0);
      // Colorful stacked shipping containers & tall crimson maritime cargo crane!
      b.box(1.7, 2.27, -0.5, 1.08, 0.82, 1.9, 0x2563eb);
      b.box(1.7, 3.09, -0.5, 1.08, 0.78, 1.9, 0xf59e0b);
      b.box(3.05, 2.27, 1.6, 0.98, 0.88, 1.18, 0xdc2626);
      b.box(3.05, 3.15, 1.6, 0.36, 2.4, 0.36, 0xb91c1c); // Crane tower
      b.box(2.35, 5.15, 2.25, 0.34, 0.3, 2.65, 0xdc2626); // Crane jib
      // Left coastal terrace: Solemn Liberated African Memorial cairn & white remembrance wall!
      const mx = -2.45;
      const mz = -0.75;
      b.box(mx, 0.9, mz, 3.7, 0.85, 3.5, 0x57534e);
      b.box(mx, 1.75, mz, 3.3, 0.24, 3.1, 0xd6d3d1); // Remembrance terrace
      b.box(mx, 1.99, mz - 0.85, 2.65, 1.3, 0.34, 0xf8fafc); // White inscription wall
      b.box(mx, 1.99, mz + 0.35, 1.2, 0.86, 1.2, 0x334155); // Basalt memorial cairn
      b.box(mx, 2.85, mz + 0.35, 0.76, 0.58, 0.76, 0x475569);
      b.box(mx, 3.43, mz + 0.35, 0.26, 0.44, 0.26, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Solitary coastal remembrance tree beside the terrace
      b.box(-4.1, 1.4, -0.2, 0.26, 1.9, 0.26, 0x5c3a21);
      b.box(-4.1, 3.2, -0.2, 1.4, 0.68, 1.4, 0x16a34a);
      return true;
    }

    case 'sh16greenmountain': {
      // Stark jet-black & dark-rust volcanic lava plains of Ascension Island forming the arid base!
      b.box(0, 0, 0, 11.0, 0.52, 9.6, 0x1e293b);
      b.box(0, 0.52, 0, 9.8, 0.55, 8.4, 0x292524);
      // Barren cinder cones on the lower desert flanks
      b.box(-3.6, 1.07, 2.4, 2.0, 0.95, 1.9, 0x57534e);
      b.box(3.5, 1.07, 2.2, 2.1, 1.15, 2.0, 0x7c2d12);
      // Lower volcanic slopes transitioning sharply upward into Darwin & Hooker's terraformed cloud forest!
      b.box(0, 1.07, -0.4, 7.8, 1.15, 6.4, 0x44403c);
      b.box(0, 2.22, -0.5, 6.4, 1.15, 5.2, 0x166534); // Lush green cloud-belt begins!
      b.box(0, 3.37, -0.55, 5.0, 1.15, 4.1, 0x15803d);
      b.box(0, 4.52, -0.6, 3.6, 1.05, 3.0, 0x16a34a);
      b.box(0, 5.57, -0.6, 2.4, 0.85, 2.1, 0x22c55e); // 859 m Peak Summit
      // Hand-cut Elliot's Path stone tunnel arch carved along the mid-mountain cliff
      b.box(1.9, 2.22, 1.75, 1.35, 1.05, 0.95, 0x78716c);
      b.box(1.9, 2.28, 2.25, 0.65, 0.72, 0.14, 0x0f172a); // Tunnel portal
      // Tall emerald bamboo groves & tree ferns crowning the summit
      for (const [bx, bz] of [[-1.2, -1.0], [1.1, -0.9], [-0.4, -1.3], [0.8, 0.1]]) {
        b.box(bx, 5.57, bz, 0.22, 1.85, 0.22, 0x4ade80);
        b.box(bx, 7.25, bz, 1.05, 0.42, 1.05, 0x16a34a);
      }
      // Iconic glistening blue rainwater Dew Pond cistern right near the summit!
      b.box(-0.1, 6.38, -0.35, 1.25, 0.18, 1.05, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      // Misty white trade-wind cloud wisps drifting around the 859 m peak!
      b.box(-2.8, 5.3, 0.8, 2.2, 0.42, 1.1, 0xf8fafc, { opacity: 0.78 });
      b.box(2.7, 5.9, -1.2, 2.4, 0.42, 1.2, 0xf8fafc, { opacity: 0.75 });
      return true;
    }

    case 'sh16edinburghseas': {
      // Stormy South Atlantic water & tiny rock-armored Calshot Harbour breakwater in front!
      b.box(0, 0, 2.8, 11.0, 0.46, 3.6, 0x0c4a6e);
      b.box(0, 0.44, 2.9, 10.6, 0.12, 2.9, 0x0284c7, { opacity: 0.76 });
      // Calshot Harbour curved grey basalt breakwater & red Tristan lobster boat
      b.box(1.6, 0.46, 2.2, 0.85, 0.68, 2.4, 0x475569);
      b.box(2.75, 0.46, 3.15, 2.6, 0.68, 0.75, 0x334155);
      b.box(2.9, 0.52, 2.15, 1.25, 0.44, 0.62, 0xdc2626);
      b.box(2.9, 0.96, 2.15, 0.55, 0.36, 0.48, 0xf8fafc);
      // Lush emerald coastal settlement plateau of Edinburgh of the Seven Seas
      b.box(0, 0, -0.35, 11.0, 0.95, 3.8, 0x16a34a);
      b.box(0, 0.95, -0.35, 10.4, 0.18, 3.2, 0x22c55e);
      // Towering sheer dark-grey 600 m volcanic escarpment cliff rising right behind the village!
      b.box(0, 0.95, -3.15, 10.8, 4.4, 2.4, 0x334155);
      b.box(-1.2, 5.35, -3.35, 7.6, 1.55, 1.9, 0x475569);
      b.box(0, 5.35, -3.1, 10.4, 0.35, 2.1, 0x166534); // Green mossy mountain shelf
      // Five cheerful whitewashed stone Tristan cottages with signature red & blue roofs!
      const cottages: [number, number, number][] = [
        [-3.6, -0.1, 0xdc2626], [-1.7, 0.35, 0x2563eb], [0.2, -0.25, 0xdc2626],
        [2.2, -0.45, 0x16a34a], [-2.5, -1.25, 0xdc2626],
      ];
      for (const [cx, cz, roofCol] of cottages) {
        b.box(cx, 1.13, cz, 1.35, 0.92, 1.05, 0xf8fafc);
        b.box(cx, 2.05, cz, 1.52, 0.32, 1.22, roofCol);
        b.box(cx, 2.37, cz, 0.92, 0.24, 1.08, roofCol);
        b.box(cx, 1.48, cz + 0.54, 0.36, 0.36, 0.08, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // White St. Mary's Anglican Church with red roof & cross on the eastern terrace
      b.box(3.85, 1.13, -0.95, 1.45, 1.25, 1.55, 0xf8fafc);
      b.box(3.85, 2.38, -0.95, 1.65, 0.38, 1.75, 0xb91c1c);
      b.box(3.85, 2.76, -0.25, 0.14, 0.65, 0.14, 0xf8fafc);
      // Traditional dry-stone potato-patch walls on the western shelf
      b.box(-3.8, 1.13, 0.95, 1.9, 0.32, 0.18, 0x64748b);
      b.box(-3.8, 1.13, -0.95, 1.9, 0.32, 0.18, 0x64748b);
      return true;
    }

    case 'sh16queenmarypeak': {
      // Deep slate-blue Roaring Forties South Atlantic ocean & white surf ring
      b.box(0, 0, 0, 11.2, 0.42, 10.0, 0x0c4a6e);
      b.box(0, 0.4, 0, 9.6, 0.12, 8.6, 0xf8fafc, { opacity: 0.72 });
      // Majestic 2,062 m symmetrical shield stratovolcano rising in bold stepped geological strata!
      // Lower emerald tree-fern & albatross slopes
      b.box(0, 0.46, 0, 8.8, 1.15, 7.8, 0x15803d);
      b.box(0, 1.61, 0, 7.4, 1.15, 6.6, 0x166534);
      // Dramatic dark charcoal 1961 basalt lava & scoria mid-flanks
      b.box(0, 2.76, 0, 6.0, 1.25, 5.4, 0x334155);
      b.box(0, 4.01, 0, 4.7, 1.25, 4.2, 0x1e293b);
      // Gleaming snow-dusted winter summit cone & sculpted caldera rim!
      b.box(0, 5.26, 0, 3.5, 1.15, 3.2, 0xcbd5e1);
      b.box(0, 6.41, 0, 2.6, 0.72, 2.4, 0xf8fafc);
      // Hollowed summit crater rim walls framing the iconic heart-shaped icy crater lake!
      b.box(0, 7.13, -0.95, 2.3, 0.58, 0.52, 0xffffff);
      b.box(0, 7.13, 0.95, 2.3, 0.48, 0.48, 0xe2e8f0);
      b.box(-0.95, 7.13, 0, 0.52, 0.55, 1.6, 0xffffff);
      b.box(0.95, 7.13, 0, 0.52, 0.55, 1.6, 0xf8fafc);
      // Luminous cobalt-cyan heart-shaped summit crater lake inside the 2,062 m caldera!
      b.box(0, 7.05, 0, 1.35, 0.22, 1.35, 0x06b6d4, { emissive: 0x0284c7, emissiveIntensity: 0.65 });
      b.box(-0.28, 7.22, -0.18, 0.55, 0.1, 0.55, 0x67e8f9, { emissive: 0x38bdf8, emissiveIntensity: 0.55 });
      b.box(0.28, 7.22, -0.18, 0.55, 0.1, 0.55, 0x67e8f9, { emissive: 0x38bdf8, emissiveIntensity: 0.55 });
      b.box(0, 7.22, 0.28, 0.65, 0.1, 0.55, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
      // Dark black 1961 lava flow tongue spilling down the northeast slope
      b.box(2.7, 1.61, 1.6, 1.45, 1.25, 1.45, 0x0f172a);
      b.box(3.5, 0.46, 2.3, 1.65, 0.95, 1.55, 0x0f172a);
      // Sweeping snow-white mist cloud rings hovering around the mid-volcano
      b.box(-3.6, 4.3, 1.5, 2.2, 0.38, 1.2, 0xf8fafc, { opacity: 0.75 });
      b.box(3.4, 4.9, -1.6, 2.3, 0.38, 1.2, 0xf8fafc, { opacity: 0.72 });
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
