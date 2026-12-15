import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 13 Batch 3 — Bermuda (+8), Turks and Caicos (+8), Cayman Islands (+8), Falkland Islands (+8) = 32 models
export function buildDeepStep13AtlanticIslesVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇧🇲 BERMUDA (+8)
    // ==========================================
    case 'bm13fortstcatherine': {
      // Turquoise St. Catherine's Bay surf & limestone coastal headland
      b.box(0, 0, 0, 10.8, 0.45, 9.6, 0x0284c7);
      b.box(0, 0.42, 3.1, 10.2, 0.14, 3.2, 0x22d3ee, { opacity: 0.78 });
      // Rocky coral-limestone headland terrace & recessed dry moat
      b.box(0, 0.45, -0.8, 9.2, 0.7, 7.2, 0xd6d3d1);
      b.box(0, 1.15, -1.2, 7.6, 0.35, 5.6, 0x57534e); // Deep dry moat floor
      // Timber drawbridge spanning the dry moat into the citadel gate
      b.box(0, 1.48, 2.0, 1.4, 0.22, 2.2, 0x92400e);
      b.box(-0.72, 1.65, 2.0, 0.14, 0.35, 2.0, 0x78350f);
      b.box(0.72, 1.65, 2.0, 0.14, 0.35, 2.0, 0x78350f);
      // Thick beveled Bermuda coral-limestone star-bastion ramparts
      const lime = 0xe7e5e4;
      const limeShade = 0xc7c2ba;
      b.box(0, 1.5, -1.3, 5.8, 1.9, 4.2, lime);
      b.box(0, 3.4, -1.3, 6.1, 0.32, 4.5, limeShade);
      // Angular forward corner bastions guarding the sea approaches
      for (const bx of [-2.85, 2.85]) {
        b.box(bx, 1.5, 0.55, 1.85, 2.05, 1.85, limeShade);
        b.box(bx, 3.55, 0.55, 2.05, 0.28, 2.05, lime);
        // Crenellated gun merlons & Victorian iron coastal cannon
        b.box(bx, 3.83, 1.35, 0.45, 0.32, 1.15, 0x1c1917);
        b.box(bx, 3.83, 0.55, 0.65, 0.35, 0.55, 0x44403c);
      }
      // Central vaulted casemate barracks & stone gatehouse arch
      b.box(0, 3.72, -2.0, 3.6, 1.35, 2.1, 0xf5f5f4);
      b.box(0, 5.07, -2.0, 3.9, 0.45, 2.4, 0xb91c1c); // Terracotta-red magazine roof
      b.box(0, 1.65, 0.85, 1.2, 1.25, 0.22, 0x292524); // Arched sally port
      for (const wx of [-1.0, 0.0, 1.0]) {
        b.box(wx, 4.15, -0.92, 0.42, 0.55, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Flagstaff crowning the coastal bastion
      b.box(1.9, 3.72, -2.1, 0.16, 3.1, 0.16, 0xf8fafc);
      b.box(2.45, 6.25, -2.1, 1.05, 0.58, 0.1, 0xdc2626);
      b.box(2.25, 6.42, -2.06, 0.45, 0.26, 0.1, 0x1d4ed8);
      return true;
    }

    case 'bm13somersetbridge': {
      // Sparkling turquoise tidal channel between Ely's Harbour & Great Sound
      b.box(0, 0, 0, 11.4, 0.72, 9.6, 0x0284c7);
      b.box(0, 0.7, 0, 10.8, 0.16, 8.8, 0x06b6d4, { opacity: 0.78 });
      // Lush emerald Sandys Parish & Somerset Island terraced banks
      b.box(-4.35, 0.72, 0, 2.7, 1.55, 8.2, 0x15803d);
      b.box(-4.65, 2.27, -1.8, 2.0, 0.85, 3.6, 0x16a34a);
      b.box(4.35, 0.72, 0, 2.7, 1.55, 8.2, 0x15803d);
      b.box(4.65, 2.27, 1.8, 2.0, 0.85, 3.6, 0x16a34a);
      b.box(-3.1, 0.72, 0, 1.0, 1.25, 3.4, 0xd6d3d1); // Limestone shore abutments
      b.box(3.1, 0.72, 0, 1.0, 1.25, 3.4, 0xd6d3d1);
      // Historic creamy Bermuda-limestone twin bridge halves with narrow 56 cm center mast slit!
      const stone = 0xe7e5e4;
      const parapet = 0xd6d3d1;
      // Left & Right arched masonry spans stopping cleanly on either side of the mast slot
      b.box(-2.15, 1.85, 0, 3.55, 0.72, 2.6, stone);
      b.box(2.15, 1.85, 0, 3.55, 0.72, 2.6, stone);
      // Stone bridge piers descending into turquoise water
      b.box(-0.75, 0.72, 0, 0.7, 1.15, 2.7, parapet);
      b.box(0.75, 0.72, 0, 0.7, 1.15, 2.7, parapet);
      // Low limestone roadside parapets & warm asphalt road
      for (const pz of [-1.14, 1.14]) {
        b.box(-2.2, 2.57, pz, 3.5, 0.62, 0.3, parapet);
        b.box(2.2, 2.57, pz, 3.5, 0.62, 0.3, parapet);
      }
      b.box(-2.15, 2.57, 0, 3.5, 0.14, 1.9, 0x475569);
      b.box(2.15, 2.57, 0, 3.5, 0.14, 1.9, 0x475569);
      // Iconic raised cedar hand-operated drawbridge plank lifted vertically beside the narrow mast slit
      b.box(-0.46, 2.62, 0, 0.24, 1.6, 1.9, 0x92400e);
      b.box(-0.46, 2.62, 1.05, 0.28, 1.65, 0.18, 0x78350f);
      // Classic white Bermudian sailboat gliding straight through the 56 cm mast slot!
      b.box(0.0, 0.86, 0.6, 1.25, 0.55, 4.4, 0xf8fafc); // Hull
      b.box(0.0, 1.41, 0.6, 0.95, 0.16, 3.6, 0x0284c7); // Deck trim
      b.box(0.0, 1.57, 0.15, 0.16, 5.4, 0.16, 0xe2e8f0); // Tall mast slipping right through the bridge gap!
      b.box(0.0, 3.25, 1.15, 0.12, 2.8, 1.85, 0xfefce8); // Furled white Bermudian triangular sail
      // Coastal Bermuda cedars framing the banks
      for (const [tx, tz] of [[-4.6, -2.5], [4.6, 2.4], [-4.5, 2.6], [4.5, -2.5]]) {
        b.box(tx, 2.25, tz, 0.3, 1.35, 0.3, 0x78350f);
        b.box(tx, 3.5, tz, 1.65, 1.05, 1.65, 0x166534);
      }
      return true;
    }

    case 'bm13hamiltoncathedral': {
      // Palm-bordered Pembroke Parish lawn & limestone terrace
      b.box(0, 0, 0, 10.6, 0.45, 9.8, 0x15803d);
      b.box(0, 0.45, 0.2, 8.6, 0.35, 8.0, 0xe7e5e4);
      const stone = 0xf5f5f4;
      const trim = 0xd6d3d1;
      const slate = 0x475569;
      // Cruciform Neo-Gothic nave & transepts
      b.box(0, 0.8, 0, 3.4, 2.8, 6.8, stone);
      b.box(0, 0.8, -0.4, 6.2, 2.55, 2.5, stone);
      // Pitched slate Gothic roofs over nave & transepts
      b.box(0, 3.6, 0, 3.7, 0.6, 7.0, slate);
      b.box(0, 4.2, 0, 2.5, 0.6, 6.8, slate);
      b.box(0, 4.8, 0, 1.3, 0.5, 6.6, slate);
      b.box(0, 3.35, -0.4, 6.4, 0.55, 2.7, slate);
      b.box(0, 3.9, -0.4, 6.2, 0.5, 1.7, slate);
      // Flying buttresses & glowing lancet stained-glass windows along nave
      for (const bz of [-2.4, 1.4, 2.6]) {
        for (const sx of [-1.95, 1.95]) {
          b.box(sx, 0.8, bz, 0.42, 2.4, 0.42, trim);
          b.box(sx * 0.9, 2.1, bz, 0.16, 1.15, 0.48, 0x93c5fd, { emissive: 0x3b82f6, emissiveIntensity: 0.5 });
        }
      }
      // Pointed western portal & luminous stained-glass rose window
      b.box(0, 0.8, 3.5, 1.45, 1.75, 0.35, 0x57534e);
      b.box(0, 2.95, 3.45, 1.25, 1.25, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(0, 3.15, 3.55, 0.65, 0.65, 0.14, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.55 });
      // Soaring 44 m central Neo-Gothic bell tower with four corner pinnacles
      b.box(0, 3.6, -0.4, 2.6, 3.8, 2.6, stone);
      b.box(0, 7.4, -0.4, 2.85, 0.45, 2.85, trim);
      // Tall louvered belfry windows on all 4 tower faces
      for (const ox of [-0.55, 0.55]) {
        b.box(ox, 5.4, 0.95, 0.42, 1.45, 0.14, 0x334155);
        b.box(ox, 5.4, -1.75, 0.42, 1.45, 0.14, 0x334155);
      }
      // Four iconic corner Neo-Gothic stone pinnacles & central lantern spirelet
      for (const px of [-1.15, 1.15]) {
        for (const pz of [-1.55, 0.75]) {
          b.box(px, 7.85, pz, 0.42, 1.55, 0.42, stone);
          b.box(px, 9.4, pz, 0.22, 0.65, 0.22, trim);
        }
      }
      b.box(0, 7.85, -0.4, 0.55, 0.85, 0.55, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.6 });
      return true;
    }

    case 'bm13spittalpond': {
      // Cobalt Atlantic swells along Smith's Parish South Shore
      b.box(0, 0, 0, 11.2, 0.72, 9.8, 0x0369a1);
      b.box(0, 0.7, 3.0, 10.8, 0.16, 3.2, 0x38bdf8, { opacity: 0.75 });
      // Brackish emerald Spittal Pond wetland lagoon nestled behind coastal bluff
      b.box(0.5, 0.72, -2.3, 9.2, 0.5, 4.4, 0x0d9488);
      b.box(0.6, 1.2, -2.3, 7.0, 0.14, 3.2, 0x2dd4bf, { opacity: 0.82 });
      // Geometric naturally fractured "Checkerboard" limestone pavement along the eastern shore!
      for (let gx = 0; gx < 4; gx++) {
        for (let gz = 0; gz < 3; gz++) {
          const tileCol = (gx + gz) % 2 === 0 ? 0xd6d3d1 : 0xa8a29e;
          b.box(0.9 + gx * 1.15, 0.85, 0.65 + gz * 1.1, 0.98, 0.45, 0.94, tileCol);
        }
      }
      // Dramatic Portuguese Rock limestone coastal headland (1543 shipwreck cliff)
      b.box(-3.2, 0.72, 0.6, 4.1, 2.2, 4.6, 0xa8a29e);
      b.box(-3.4, 2.92, 0.4, 3.3, 1.55, 3.6, 0xd6d3d1);
      b.box(-3.5, 4.47, 0.3, 2.6, 0.85, 2.8, 0x16a34a); // Green coastal turf crown
      // Bronze historical plaque marking the 1543 Portuguese mariner inscription
      b.box(-2.2, 3.35, 2.25, 0.88, 0.65, 0.14, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.35 });
      // Green reed embankment & rosy flamingos wading in Spittal Pond
      b.box(-3.8, 1.15, -2.6, 2.2, 1.15, 3.8, 0x15803d);
      b.box(4.6, 1.15, -2.6, 1.4, 0.95, 3.6, 0x166534);
      for (const [fx, fz] of [[-0.8, -2.1], [0.5, -2.7], [1.9, -1.9], [3.0, -2.6]]) {
        b.box(fx, 1.32, fz, 0.14, 0.75, 0.14, 0xfda4af);
        b.box(fx, 2.06, fz, 0.48, 0.34, 0.36, 0xf43f5e);
        b.box(fx + 0.18, 2.38, fz, 0.18, 0.45, 0.18, 0xfb7185);
      }
      // Wind-sculpted Bermuda cedar trees atop the sanctuary ridge
      for (const [cx, cz] of [[-4.1, 0.1], [-2.8, -0.3], [-4.2, -2.8]]) {
        b.box(cx, 5.25 - (cz < -1 ? 3.0 : 0), cz, 0.28, 1.2, 0.28, 0x78350f);
        b.box(cx, 6.35 - (cz < -1 ? 3.0 : 0), cz, 1.55, 0.95, 1.45, 0x166534);
      }
      return true;
    }

    case 'bm13forthamilton': {
      // Grassy Hamilton ridge outer rampart perimeter
      b.box(0, 0, 0, 10.6, 0.5, 9.8, 0x15803d);
      // Outer rock-cut limestone walls encircling the dramatic sunken tropical moat canyon!
      const lime = 0xd6d3d1;
      const limeLight = 0xe7e5e4;
      b.box(0, 0.5, -4.2, 9.6, 2.2, 1.1, lime);
      b.box(-4.35, 0.5, 0, 1.1, 2.2, 8.8, lime);
      b.box(4.35, 0.5, 0, 1.1, 2.2, 8.8, lime);
      b.box(-2.6, 0.5, 4.2, 4.1, 2.2, 1.1, lime);
      b.box(2.6, 0.5, 4.2, 4.1, 2.2, 1.1, lime);
      // Lush sunken botanical canyon garden floor brimming with ferns, bamboo & scarlet hibiscus!
      b.box(0, 0.5, 0, 7.6, 0.22, 7.4, 0x14532d);
      for (const [gx, gz, col] of [
        [-3.0, 2.8, 0x16a34a],
        [-2.8, -2.8, 0x22c55e],
        [3.0, 2.7, 0x16a34a],
        [2.9, -2.7, 0x22c55e],
        [-3.1, 0.0, 0x15803d],
        [3.1, 0.0, 0x15803d],
        [-1.3, 2.9, 0xef4444], // Scarlet hibiscus blooms
        [1.4, 2.9, 0xf43f5e],
        [0.0, -3.0, 0xfacc15], // Golden tropical blooms
      ] as const) {
        b.box(gx, 0.72, gz, 1.15, 0.85, 1.05, col);
      }
      // Inner octagonal Victorian limestone hill fort citadel rising from the sunken garden
      b.box(0, 0.72, -0.3, 4.4, 2.55, 4.2, limeLight);
      b.box(0, 3.27, -0.3, 4.7, 0.35, 4.5, lime);
      b.box(0, 3.62, -0.3, 3.4, 0.45, 3.2, 0x16a34a); // Grassy gun deck
      // Brick-trimmed vaulted casemate doors facing the moat garden
      for (const cx of [-1.2, 0.0, 1.2]) {
        b.box(cx, 1.05, 1.85, 0.72, 1.2, 0.18, 0x991b1b);
        b.box(cx, 1.1, 1.92, 0.48, 0.95, 0.14, 0x1c1917);
      }
      // Wooden footbridge spanning dramatically straight over the sunken fern canyon!
      b.box(0, 2.7, 3.05, 1.35, 0.22, 2.8, 0x92400e);
      b.box(-0.65, 2.92, 3.05, 0.14, 0.45, 2.8, 0x78350f);
      b.box(0.65, 2.92, 3.05, 0.14, 0.45, 2.8, 0x78350f);
      // Heavy Victorian 10-inch iron rifled cannons atop the harbour rampart
      for (const ax of [-1.15, 1.15]) {
        b.box(ax, 4.07, -0.9, 0.55, 0.4, 0.7, 0x44403c);
        b.box(ax, 4.35, -1.65, 0.32, 0.32, 1.55, 0x1c1917);
      }
      return true;
    }

    case 'bm13stdavidslighthouse': {
      // Emerald Mount Hill headland overlooking eastern Bermuda reefs
      b.box(0, 0, 0, 11.0, 0.72, 9.8, 0x15803d);
      b.box(0, 0.72, -0.2, 9.0, 0.95, 7.8, 0x16a34a);
      b.box(0, 1.67, -0.2, 6.8, 0.55, 6.0, 0xd6d3d1); // Limestone plinth plaza
      // Iconic 1879 octagonal whitewashed Bermuda-limestone tower with bold crimson central belt!
      const white = 0xf8fafc;
      const crimson = 0xdc2626;
      b.box(-0.8, 2.22, -0.3, 2.6, 2.1, 2.6, white); // Lower white base
      b.box(-0.8, 4.32, -0.3, 2.35, 2.25, 2.35, crimson); // Signature broad crimson band
      b.box(-0.8, 6.57, -0.3, 2.05, 2.1, 2.05, white); // Upper white shaft
      // Tower entry portico & stair windows
      b.box(-0.8, 2.22, 1.1, 1.15, 1.4, 0.58, 0xe2e8f0);
      b.box(-0.8, 2.27, 1.4, 0.54, 0.95, 0.12, 0x78350f);
      b.box(-0.8, 5.05, 0.9, 0.36, 0.58, 0.12, 0x1e293b);
      b.box(-0.8, 7.25, 0.76, 0.34, 0.52, 0.12, 0x1e293b);
      // Cantilevered cast-iron watch gallery, glowing Fresnel lantern & crimson dome
      b.box(-0.8, 8.67, -0.3, 2.75, 0.38, 2.75, 0x334155);
      b.box(-0.8, 9.05, -0.3, 1.6, 1.15, 1.6, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.05 });
      b.box(-0.8, 10.2, -0.3, 1.8, 0.48, 1.8, crimson);
      b.box(-0.8, 10.68, -0.3, 1.1, 0.44, 1.1, crimson);
      b.box(-0.8, 11.12, -0.3, 0.22, 0.85, 0.22, 0xf8fafc);
      // Classic Bermudian whitewashed stepped-roof keeper's cottage beside the tower
      b.box(2.35, 2.22, 0.5, 2.9, 1.85, 2.5, white);
      b.box(2.35, 4.07, 0.5, 3.15, 0.36, 2.75, 0xf1f5f9);
      b.box(2.35, 4.43, 0.5, 2.5, 0.34, 2.1, 0xe2e8f0);
      b.box(2.35, 4.77, 0.5, 1.7, 0.3, 1.4, white);
      b.box(2.35, 2.75, 1.79, 0.58, 0.72, 0.12, 0x15803d); // Green Bermuda shutters
      b.box(3.2, 2.75, 1.79, 0.48, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      return true;
    }

    case 'bm13warwicklongbay': {
      // Deep South Shore Atlantic turquoise swells & foaming surf
      b.box(0, 0, 0, 11.4, 0.72, 9.8, 0x0284c7);
      b.box(0, 0.7, 1.8, 11.0, 0.18, 5.4, 0x22d3ee, { opacity: 0.76 });
      // Signature blush-pink coral foraminifera sand crescent of Warwick Long Bay!
      const pinkSand = 0xfbcfe8;
      const warmPink = 0xf9a8d4;
      b.box(0.5, 0.74, -1.6, 10.2, 0.62, 4.6, pinkSand);
      b.box(-0.8, 0.84, 0.3, 6.6, 0.4, 2.2, warmPink);
      // Calm translucent emerald amphitheater lagoon of Jobson's Cove
      b.box(-2.2, 0.82, -0.5, 3.8, 0.28, 3.4, 0x10b981, { opacity: 0.85 });
      // Ring of sculpted cream-grey aeolianite coastal limestone cliffs framing Jobson's Cove
      const rock = 0xd6d3d1;
      const rockDark = 0xa8a29e;
      b.box(-4.2, 0.85, -0.6, 2.1, 3.0, 5.8, rockDark);
      b.box(-4.3, 3.85, -0.9, 1.7, 1.05, 4.4, 0x15803d); // Green coastal scrub crest
      b.box(-1.6, 0.85, -3.2, 5.8, 2.85, 2.4, rock);
      b.box(-1.4, 3.7, -3.4, 4.9, 0.95, 1.9, 0x16a34a);
      b.box(0.3, 0.85, 0.4, 1.7, 2.4, 2.4, rockDark); // Cove mouth rock pillar
      b.box(0.3, 3.25, 0.4, 1.25, 0.72, 1.6, rock);
      // Iconic jagged offshore coral-limestone sea stack rising amid foaming surf!
      b.box(3.4, 0.72, 2.4, 2.3, 1.7, 2.0, rockDark);
      b.box(3.3, 2.42, 2.35, 1.65, 1.4, 1.5, rock);
      b.box(3.35, 3.82, 2.35, 0.95, 0.8, 0.95, 0xe7e5e4);
      b.box(3.4, 0.84, 2.4, 3.1, 0.12, 2.7, 0xf0f9ff, { opacity: 0.85 }); // Surf foam ring
      // Coastal sea-grape dunes along the eastern pink beach
      for (const [dx, dz] of [[2.8, -2.7], [4.1, -2.2], [-3.2, -3.5]]) {
        b.box(dx, 1.35, dz, 1.4, 1.05, 1.3, 0x166534);
      }
      return true;
    }

    case 'bm13stpeterschurch': {
      // York Street historic cobbles & walled St. George's churchyard
      b.box(0, 0, 0, 10.6, 0.45, 9.6, 0x78716c);
      b.box(0, 0.45, -1.0, 9.4, 0.75, 7.0, 0x15803d); // Elevated churchyard terrace
      const white = 0xf8fafc;
      const cream = 0xf1f5f9;
      const slateWhite = 0xe2e8f0;
      // Iconic broad whitewashed limestone fan of entrance stairs rising from York Street!
      b.box(0.4, 0.45, 3.5, 4.4, 0.28, 1.3, white);
      b.box(0.4, 0.73, 2.8, 3.6, 0.28, 1.1, cream);
      b.box(0.4, 1.01, 2.2, 2.8, 0.28, 0.9, white);
      // 1713 whitewashed coral-limestone nave & cedar-trimmed arched windows
      b.box(0.5, 1.2, -0.6, 5.4, 2.4, 3.6, white);
      for (const wx of [-0.9, 0.5, 1.9]) {
        b.box(wx, 1.95, 1.24, 0.58, 1.15, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(wx, 1.95, -2.44, 0.58, 1.15, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Signature Bermudian stepped rainwater-catching white limestone roof!
      b.box(0.5, 3.6, -0.6, 5.7, 0.42, 3.9, slateWhite);
      b.box(0.5, 4.02, -0.6, 5.4, 0.42, 3.0, white);
      b.box(0.5, 4.44, -0.6, 5.1, 0.42, 2.1, slateWhite);
      b.box(0.5, 4.86, -0.6, 4.8, 0.4, 1.15, white);
      // 1814 square whitewashed bell tower with clock dial & red-cedar entry door
      b.box(-2.9, 1.2, -0.6, 2.1, 4.6, 2.2, white);
      b.box(-2.9, 5.8, -0.6, 2.35, 0.35, 2.45, slateWhite);
      b.box(-2.9, 6.15, -0.6, 1.6, 0.45, 1.6, white);
      b.box(-2.9, 6.6, -0.6, 0.22, 0.95, 0.22, 0xf59e0b); // Gilded cross finial
      b.box(-2.9, 4.6, 0.54, 0.72, 0.72, 0.12, 0x1e293b); // Clock dial
      b.box(-2.9, 1.4, 0.54, 0.75, 1.25, 0.14, 0x78350f); // Bermuda cedar door
      // Historic weathered limestone table tombs & blooming frangipani tree
      for (const [tx, tz] of [[3.8, -1.8], [3.8, 0.4], [-3.8, 1.6]]) {
        b.box(tx, 1.2, tz, 0.95, 0.55, 0.65, 0xd6d3d1);
      }
      b.box(3.8, 1.2, -3.2, 0.26, 1.45, 0.26, 0x78350f);
      b.box(3.8, 2.6, -3.2, 1.5, 0.85, 1.4, 0xf9a8d4); // Pink frangipani canopy
      return true;
    }

    // ==========================================
    // 🇹🇨 TURKS AND CAICOS (+8)
    // ==========================================
    case 'tc13cockburntown': {
      // Grand Turk translucent western turquoise beachfront & sandy Duke Street
      b.box(0, 0, 0, 11.4, 0.72, 9.6, 0x06b6d4);
      b.box(0, 0.72, -1.4, 11.0, 0.72, 6.6, 0xfef3c7); // Warm coral-sand street terrace
      b.box(0, 1.44, 1.35, 10.6, 0.2, 1.2, 0xd6d3d1); // Duke Street coastal lane
      // Guinep House (Turks & Caicos National Museum) — whitewashed coral stone & green shutters
      b.box(-2.5, 1.44, -1.6, 3.9, 2.95, 3.3, 0xf8fafc);
      b.box(-2.5, 4.39, -1.6, 4.2, 0.5, 3.6, 0x475569); // Hipped dark shingle roof
      b.box(-2.5, 4.89, -1.6, 2.9, 0.52, 2.3, 0x334155);
      // Timber colonial veranda & green louvered Bermuda shutters
      b.box(-2.5, 1.44, 0.35, 3.9, 0.3, 0.92, 0x92400e);
      b.box(-2.5, 2.85, 0.35, 3.9, 0.24, 0.96, 0xf1f5f9);
      for (const px of [-4.1, -2.5, -0.9]) {
        b.box(px, 1.74, 0.65, 0.2, 2.55, 0.2, 0xf8fafc);
      }
      for (const wx of [-3.4, -1.6]) {
        b.box(wx, 3.35, 0.08, 0.7, 0.74, 0.14, 0x15803d);
        b.box(wx, 2.02, 0.08, 0.64, 0.78, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Adjacent pastel coral-pink & butter-yellow Bermudian-colonial Duke Street townhouses!
      b.box(1.5, 1.44, -1.6, 2.7, 2.65, 3.0, 0xfda4af); // Coral-pink colonial facade
      b.box(1.5, 4.09, -1.6, 2.95, 0.52, 3.2, 0x0f766e); // Teal hipped roof
      b.box(1.5, 2.68, -0.06, 1.15, 0.78, 0.14, 0xf8fafc);
      b.box(4.05, 1.44, -1.7, 2.3, 2.35, 2.8, 0xfde047); // Butter-yellow merchant cottage
      b.box(4.05, 3.79, -1.7, 2.55, 0.48, 3.0, 0xb91c1c); // Terracotta roof
      b.box(4.05, 2.42, -0.26, 0.88, 0.74, 0.14, 0x0284c7);
      // Moored wooden Caribbean sloop bobbing off Duke Street & leaning palm
      b.box(1.6, 0.78, 3.3, 2.4, 0.46, 0.9, 0xf8fafc);
      b.box(1.6, 1.24, 3.3, 0.16, 2.25, 0.16, 0x78350f);
      b.box(2.1, 1.75, 3.3, 0.95, 1.4, 0.12, 0xfef08a);
      b.box(-4.7, 1.44, 1.2, 0.28, 2.3, 0.28, 0x78350f);
      b.box(-4.7, 3.7, 1.2, 1.65, 0.65, 1.65, 0x16a34a);
      return true;
    }

    case 'tc13saltcaysalinas': {
      // Shallow turquoise Salt Cay shoreline & sun-bleached limestone flat
      b.box(0, 0, 0, 11.4, 0.75, 9.8, 0x0284c7);
      b.box(0, 0.75, -0.3, 10.8, 0.65, 8.8, 0xe7e5e4);
      // Iconic geometric coral-stone walled sea-salt evaporation salinas in rose, cyan & snow-white!
      const wall = 0xa8a29e;
      // Outer & divider dry-laid coral-stone salina dikes
      b.box(-2.0, 1.4, 1.3, 6.4, 0.48, 0.36, wall);
      b.box(-2.0, 1.4, -1.8, 6.4, 0.48, 0.36, wall);
      b.box(-2.0, 1.4, 3.8, 6.4, 0.48, 0.36, wall);
      b.box(-5.0, 1.4, 1.0, 0.36, 0.48, 5.8, wall);
      b.box(-2.0, 1.4, 1.0, 0.36, 0.48, 5.8, wall);
      b.box(1.0, 1.4, 1.0, 0.36, 0.48, 5.8, wall);
      // Brine evaporation pan colors: rose-pink hypersaline, aquamarine feed & crystal white pans
      b.box(-3.5, 1.4, 2.55, 2.7, 0.25, 2.2, 0xf9a8d4); // Rose brine pan
      b.box(-0.5, 1.4, 2.55, 2.7, 0.25, 2.2, 0x67e8f9); // Cyan feed pan
      b.box(-3.5, 1.4, -0.25, 2.7, 0.25, 2.8, 0xf8fafc); // Crystallized salt bed
      b.box(-0.5, 1.4, -0.25, 2.7, 0.25, 2.8, 0xfda4af); // Warm pink brine pan
      // Glittering pyramidal harvested "White Gold" sea-salt mounds!
      b.box(-3.5, 1.65, -0.3, 1.9, 0.75, 1.9, 0xffffff);
      b.box(-3.5, 2.4, -0.3, 1.15, 0.58, 1.15, 0xf8fafc);
      // Traditional timber salt-sluice windmill pumping seawater between pans
      b.box(0.95, 1.4, -2.5, 1.25, 2.8, 1.25, 0x92400e);
      b.box(0.95, 4.2, -2.5, 0.72, 0.72, 0.72, 0x78350f);
      // 4-blade timber windmill sail cross
      b.box(0.95, 4.45, -1.85, 3.2, 0.3, 0.16, 0xfef3c7);
      b.box(0.95, 4.45, -1.85, 0.3, 3.2, 0.16, 0xfef3c7);
      // The stately 1835 White House (Harriott salt-baron limestone manor)
      b.box(3.35, 1.4, -0.9, 3.4, 2.95, 3.5, 0xf8fafc);
      b.box(3.35, 4.35, -0.9, 3.7, 0.5, 3.8, 0x334155);
      b.box(3.35, 4.85, -0.9, 2.6, 0.45, 2.7, 0x475569);
      b.box(1.6, 2.25, -0.9, 0.38, 1.85, 2.9, 0xf1f5f9); // Veranda gallery
      for (const wz of [-1.7, -0.1]) {
        b.box(1.52, 3.2, wz, 0.16, 0.74, 0.58, 0x166534); // Green shutters
      }
      return true;
    }

    case 'tc13wadesgreen': {
      // Lush North Caicos tropical woodland plateau & dry-laid estate walls
      b.box(0, 0, 0, 11.2, 0.75, 10.0, 0x15803d);
      b.box(0, 0.75, 0, 9.8, 0.65, 8.6, 0x65a30d);
      // Dry-laid coral-limestone perimeter walls of the 1789 plantation
      const stone = 0xd6d3d1;
      const weathered = 0xa8a29e;
      b.box(0, 1.4, 3.7, 8.4, 0.8, 0.44, weathered);
      b.box(-4.25, 1.4, 0, 0.44, 0.8, 7.8, weathered);
      b.box(4.25, 1.4, 0, 0.44, 0.8, 7.8, weathered);
      // Open-sky ruined 1789 coral-limestone Great House walls with Georgian arched window bays!
      b.box(-1.1, 1.4, -0.9, 5.0, 0.65, 4.0, stone); // Raised stone plinth
      // Back & side broken limestone walls (roofless silhouette)
      b.box(-1.1, 2.05, -2.65, 5.0, 2.85, 0.48, stone);
      b.box(-3.35, 2.05, -0.9, 0.48, 2.65, 3.6, weathered);
      b.box(1.15, 2.05, -0.9, 0.48, 2.35, 3.6, weathered);
      // Front ruined facade columns flanking arched entry & window openings
      for (const fx of [-3.1, -1.9, -0.3, 0.9]) {
        b.box(fx, 2.05, 0.88, 0.68, 2.6, 0.46, stone);
      }
      b.box(-1.1, 4.1, 0.88, 4.8, 0.56, 0.46, weathered); // Broken cornice lintel
      b.box(-1.1, 1.4, 1.75, 1.9, 0.58, 1.25, stone); // Ceremonial front limestone steps
      // Preserved arched outdoor stone kitchen hearth & tall tapered colonial chimney!
      b.box(2.75, 1.4, 0.35, 2.05, 1.95, 1.95, weathered);
      b.box(2.75, 1.58, 1.35, 0.88, 0.98, 0.18, 0x292524); // Hearth firebox arch
      b.box(2.75, 3.35, 0.35, 1.18, 1.5, 1.18, stone);
      b.box(2.75, 4.85, 0.35, 0.78, 0.9, 0.78, weathered); // Chimney crown
      // Circular stone plantation well & towering mahogany trees
      b.box(2.5, 1.4, 2.5, 1.15, 0.82, 1.15, stone);
      b.box(2.5, 2.1, 2.5, 0.7, 0.16, 0.7, 0x0369a1);
      for (const [tx, tz] of [[-3.7, -3.1], [3.5, -2.9], [-3.6, 2.7]]) {
        b.box(tx, 1.4, tz, 0.36, 2.2, 0.36, 0x78350f);
        b.box(tx, 3.5, tz, 2.25, 1.45, 2.15, 0x166534);
      }
      return true;
    }

    case 'tc13flamingopond': {
      // Shimmering turquoise-and-rose North Caicos Ramsar wetland flats
      b.box(0, 0, 0, 11.4, 0.78, 9.8, 0x0d9488);
      b.box(0.6, 0.75, -0.2, 9.4, 0.18, 8.4, 0x2dd4bf, { opacity: 0.76 });
      b.box(1.5, 0.8, -0.5, 6.4, 0.14, 5.6, 0xfbcfe8, { opacity: 0.55 }); // Sunlit rose salt sheen
      // Mangrove-fringed shore embankment on left & distant low island ridge
      b.box(-4.2, 0.78, 0.4, 2.9, 1.1, 8.6, 0x166534);
      b.box(3.8, 0.78, -3.8, 4.4, 0.85, 2.1, 0x15803d); // Back mangrove cay
      for (const mz of [-2.8, 0.2, 3.0]) {
        b.box(-4.5, 1.85, mz, 1.75, 1.25, 1.75, 0x15803d);
      }
      // Elevated cedar-shingled wildlife viewing pavilion & timber boardwalk on stilts!
      b.box(-2.5, 1.22, 2.1, 2.3, 0.24, 1.45, 0x92400e); // Access boardwalk
      b.box(-1.6, 1.32, 2.1, 3.0, 0.28, 3.0, 0xb45309); // Elevated viewing deck
      for (const [px, pz] of [[-2.9, 0.8], [-0.3, 0.8], [-2.9, 3.4], [-0.3, 3.4]]) {
        b.box(px, 0.78, pz, 0.22, 2.65, 0.22, 0x78350f); // Timber corner posts
      }
      // Pitched cedar-shingle pavilion roof
      b.box(-1.6, 3.4, 2.1, 3.6, 0.5, 3.6, 0x78350f);
      b.box(-1.6, 3.9, 2.1, 2.4, 0.48, 2.4, 0x92400e);
      b.box(-1.6, 4.38, 2.1, 1.15, 0.38, 1.15, 0xb45309);
      // Flock of 7 sculpted brilliant coral-pink American flamingos wading across the flats!
      const flock: [number, number, number][] = [
        [0.8, -0.6, 1.0],
        [2.0, -1.8, 0.95],
        [3.1, -0.3, 1.05],
        [1.4, 1.3, 0.92],
        [2.8, 1.9, 1.0],
        [0.3, -2.5, 0.9],
        [3.8, -2.1, 1.0],
      ];
      for (const [fx, fz, sc] of flock) {
        b.box(fx, 0.86, fz, 0.14, 0.98 * sc, 0.14, 0xfda4af); // Slender stilt legs
        b.box(fx, 1.84 * sc, fz, 0.58, 0.38, 0.4, 0xf43f5e); // Vivid coral-pink body
        b.box(fx + 0.22, 2.18 * sc, fz, 0.18, 0.56, 0.18, 0xfb7185); // Graceful curved neck
        b.box(fx + 0.32, 2.64 * sc, fz, 0.26, 0.22, 0.18, 0x1c1917); // Black-tipped beak
      }
      return true;
    }

    case 'tc13boilinghole': {
      // South Caicos coastal limestone shelf & deep sapphire harbour
      b.box(0, 0, 0, 11.4, 0.78, 9.8, 0x0369a1);
      b.box(-1.8, 0.78, -0.5, 7.6, 1.05, 8.2, 0xd6d3d1); // Karst limestone plateau
      // Dramatic recessed circular Boiling Hole karst sinkhole swirling with bubbling turquoise surf!
      b.box(-2.0, 1.05, 0.3, 4.3, 0.82, 4.3, 0x0284c7);
      b.box(-2.0, 1.85, 0.3, 3.4, 0.22, 3.4, 0x22d3ee, { opacity: 0.85 });
      b.box(-2.0, 2.05, 0.3, 2.0, 0.24, 2.0, 0xe0f2fe, { opacity: 0.92 }); // Bubbling central upwelling foam!
      b.box(-2.0, 2.28, 0.3, 0.95, 0.26, 0.95, 0xffffff);
      // Historic coral-stone salt-sluice canal wall & gate leading out from the Boiling Hole
      b.box(-2.0, 1.83, -2.5, 1.45, 0.28, 2.0, 0x06b6d4);
      b.box(-2.85, 1.83, -2.5, 0.38, 0.72, 2.2, 0xa8a29e);
      b.box(-1.15, 1.83, -2.5, 0.38, 0.72, 2.2, 0xa8a29e);
      b.box(-2.0, 2.22, -2.1, 1.85, 0.38, 0.26, 0x78350f); // Wooden sluice gate beam
      // Cockburn Harbour red-roofed salt-era stone warehouse & timber fishing pier
      b.box(2.2, 0.78, -2.2, 3.1, 2.5, 2.6, 0xf8fafc);
      b.box(2.2, 3.28, -2.2, 3.4, 0.58, 2.9, 0xdc2626);
      b.box(2.2, 3.86, -2.2, 2.2, 0.45, 1.9, 0xb91c1c);
      b.box(2.75, 1.12, 1.3, 1.5, 0.28, 4.4, 0x92400e); // Timber harbour quay
      for (const pz of [0.0, 1.5, 3.0]) {
        b.box(2.15, 0.75, pz, 0.22, 0.65, 0.22, 0x78350f);
        b.box(3.35, 0.75, pz, 0.22, 0.65, 0.22, 0x78350f);
      }
      // Colourful blue-and-yellow South Caicos conch fishing boat moored at pier
      b.box(4.45, 0.86, 1.8, 1.15, 0.48, 2.9, 0x0ea5e9);
      b.box(4.45, 1.34, 1.8, 0.88, 0.2, 2.4, 0xfacc15);
      b.box(4.45, 1.54, 1.4, 0.65, 0.55, 0.75, 0xf8fafc);
      return true;
    }

    case 'tc13bambarrabeach': {
      // Gin-clear aquamarine Middle Caicos shallow lagoon
      b.box(0, 0, 0, 11.6, 0.96, 9.8, 0x06b6d4);
      b.box(0, 0.94, 0, 11.2, 0.16, 9.2, 0x67e8f9, { opacity: 0.72 });
      // Powdery white Bambarra Beach crescent & sweeping low-tide ivory sandbar to Pelican Cay!
      const sand = 0xfefce8;
      b.box(-3.6, 0.98, 2.2, 4.6, 0.85, 4.8, sand);
      b.box(-4.2, 1.83, 3.2, 3.4, 0.58, 2.6, 0xfef3c7); // Coastal dune terrace
      // Graceful diagonal walkable tidal sandbar ribbon stretching out across turquoise water
      b.box(-1.3, 1.0, 1.1, 2.7, 0.36, 1.5, sand);
      b.box(0.5, 1.0, -0.1, 2.6, 0.34, 1.35, sand);
      b.box(2.2, 1.0, -1.2, 2.3, 0.36, 1.45, sand);
      // Tiny green-crowned limestone Pelican Cay rising at the tip of the sandbar!
      b.box(3.75, 1.0, -2.3, 3.1, 1.45, 2.8, 0xd6d3d1);
      b.box(3.75, 2.45, -2.3, 2.4, 0.95, 2.1, 0x15803d);
      b.box(3.45, 3.4, -2.1, 1.25, 0.7, 1.15, 0x16a34a);
      // Two iconic palm-thatched Bambarra beach palapas lining the white shore
      for (const [px, pz] of [[-4.1, 1.4], [-2.3, 3.1]]) {
        b.box(px, 1.83, pz, 0.26, 1.55, 0.26, 0x78350f);
        b.box(px, 3.38, pz, 1.95, 0.48, 1.95, 0xa16207);
        b.box(px, 3.86, pz, 1.2, 0.42, 1.2, 0xca8a04);
      }
      // Whispering slender casuarina pine trees along the Bambarra backshore
      for (const [cx, cz] of [[-4.8, 3.6], [-4.5, 0.2], [-3.4, 3.9]]) {
        b.box(cx, 2.25, cz, 0.24, 2.5, 0.24, 0x78350f);
        b.box(cx, 4.45, cz, 1.45, 1.65, 1.45, 0x166534);
        b.box(cx, 6.05, cz, 0.85, 0.85, 0.85, 0x15803d);
      }
      return true;
    }

    case 'tc13cheshirehall': {
      // Sunlit stepped limestone hilltop ridge of central Providenciales
      b.box(0, 0, 0, 11.2, 0.78, 9.8, 0x65a30d);
      b.box(0, 0.78, -0.3, 9.4, 0.9, 8.0, 0xd6d3d1);
      b.box(-0.5, 1.68, -0.6, 7.6, 0.6, 6.6, 0xe7e5e4);
      // Ruined 1790s cut-limestone Cheshire Hall Great House walls (dramatic roofless silhouette)
      const lime = 0xf5f5f4;
      const aged = 0xc7c2ba;
      b.box(-1.5, 2.28, -2.5, 4.6, 2.75, 0.48, lime); // Tall north manor wall
      b.box(-3.55, 2.28, -0.8, 0.48, 2.45, 3.5, aged); // West flank wall
      b.box(0.55, 2.28, -0.8, 0.48, 2.05, 3.5, aged); // East flank wall
      // Ruined front facade piers & limestone stair landing
      for (const fx of [-3.3, -2.0, -0.8, 0.3]) {
        b.box(fx, 2.28, 0.88, 0.58, 2.35, 0.44, lime);
      }
      b.box(-1.5, 1.68, 1.6, 1.75, 0.58, 1.15, aged);
      // Iconic intact barrel-vaulted limestone rainwater cistern beside the Great House!
      b.box(2.55, 1.68, -1.2, 2.35, 1.6, 3.0, aged);
      b.box(2.55, 3.28, -1.2, 1.9, 0.58, 2.9, lime);
      b.box(2.55, 3.86, -1.2, 1.15, 0.42, 2.8, aged);
      // Circular cut-stone cotton-press base in the foreground courtyard
      b.box(2.35, 1.68, 1.95, 1.85, 0.75, 1.85, lime);
      b.box(2.35, 2.43, 1.95, 0.8, 0.62, 0.8, 0x78716c);
      // Iconic native Turk's Head barrel cacti crowned with bright crimson fez caps!
      for (const [cx, cz] of [[-3.7, 2.5], [0.4, 2.8], [3.9, 1.9]]) {
        b.box(cx, 1.68, cz, 0.6, 0.72, 0.6, 0x15803d);
        b.box(cx, 2.4, cz, 0.4, 0.3, 0.4, 0xdc2626); // Crimson Turk's Head cephalium!
      }
      return true;
    }

    case 'tc13gibbscay': {
      // Deep Turks Island Passage cobalt edge transitioning to luminous turquoise reef flats
      b.box(0, 0, 0, 11.4, 0.82, 9.8, 0x0369a1);
      b.box(0, 0.8, 0.4, 11.0, 0.18, 8.6, 0x22d3ee, { opacity: 0.78 });
      // Crescent 7-acre ivory coral-sand islet of Gibbs Cay curving across the upper half
      const ivory = 0xfefce8;
      b.box(-0.6, 0.86, -1.8, 8.2, 0.78, 3.8, ivory);
      b.box(-3.6, 0.86, 0.2, 3.0, 0.62, 2.9, ivory);
      b.box(3.1, 0.86, -0.2, 2.6, 0.58, 2.5, ivory);
      // Emerald coastal sea-grape dunes & leaning island palms crowning the cay
      b.box(-0.8, 1.64, -2.2, 6.0, 1.1, 2.3, 0x15803d);
      b.box(-1.2, 2.74, -2.3, 3.6, 0.75, 1.6, 0x16a34a);
      for (const [px, pz] of [[-2.6, -2.1], [0.9, -2.3]]) {
        b.box(px, 2.6, pz, 0.28, 2.1, 0.28, 0x78350f);
        b.box(px + 0.2, 4.65, pz, 2.0, 0.68, 1.85, 0x16a34a);
      }
      // Three velvety dark-slate southern stingrays gliding through the crystal shallows!
      for (const [rx, rz] of [[-0.6, 1.6], [1.9, 2.4], [-2.2, 2.8]]) {
        b.box(rx, 0.98, rz, 1.45, 0.16, 1.25, 0x475569); // Diamond wing disk
        b.box(rx, 1.12, rz, 0.78, 0.14, 0.78, 0x64748b);
        b.box(rx - 1.0, 0.98, rz, 0.95, 0.08, 0.14, 0x334155); // Slender whip tail
      }
      // Colourful offshore brain & elkhorn coral heads along the outer reef rim
      for (const [kx, kz, col] of [[3.8, 2.2, 0xf97316], [4.3, 0.8, 0xa855f7], [2.9, 3.5, 0xfacc15]] as const) {
        b.box(kx, 0.92, kz, 0.95, 0.68, 0.95, col);
      }
      return true;
    }

    // ==========================================
    // 🇰🇾 CAYMAN ISLANDS (+8)
    // ==========================================
    case 'ky13botanicpark': {
      // Lush Frank Sound tropical botanical garden & swept white coral-sand yard
      b.box(0, 0, 0, 11.4, 0.78, 9.8, 0x15803d);
      b.box(-1.2, 0.78, 0.2, 6.8, 0.34, 6.6, 0xfefce8); // Traditional swept white coral-sand yard
      b.box(3.4, 0.78, -2.8, 3.8, 0.55, 3.6, 0x16a34a); // Woodland floral terrace
      // Restored early-1900s Caymanian wattle-and-daub wooden Heritage Cottage!
      b.box(-1.6, 1.12, -1.2, 4.1, 2.35, 3.2, 0xf8fafc); // Whitewashed lime-plaster walls
      b.box(-1.6, 3.47, -1.2, 4.5, 0.52, 3.6, 0x94a3b8); // Bright pitched silver-zinc roof
      b.box(-1.6, 3.99, -1.2, 3.2, 0.52, 2.5, 0xcbd5e1);
      b.box(-1.6, 4.51, -1.2, 1.8, 0.4, 1.4, 0x94a3b8);
      // Iconic pastel Cayman turquoise wooden shutters & veranda porch
      b.box(-1.6, 1.12, 0.65, 4.1, 0.28, 0.92, 0x92400e);
      for (const px of [-3.3, -1.6, 0.1]) {
        b.box(px, 1.4, 0.92, 0.18, 2.05, 0.18, 0x06b6d4);
      }
      b.box(-2.5, 2.0, 0.44, 0.65, 0.78, 0.14, 0x06b6d4);
      b.box(-0.7, 2.0, 0.44, 0.65, 0.78, 0.14, 0x06b6d4);
      // Orchid boardwalk & vibrant tropical colour-garden beds
      b.box(2.8, 0.78, 0.8, 1.45, 0.34, 6.8, 0x92400e);
      for (const [fx, fz, col] of [
        [4.15, -2.0, 0xec4899],
        [4.15, 0.0, 0xfacc15],
        [4.15, 2.0, 0xa855f7],
        [-4.3, 2.4, 0xf43f5e],
      ] as const) {
        b.box(fx, 0.88, fz, 1.35, 0.95, 1.5, col);
      }
      // Radiant sculpted turquoise Grand Cayman Blue Iguana basking on a warm limestone slab!
      b.box(0.8, 1.12, 2.2, 2.3, 0.52, 1.8, 0xd6d3d1); // Warm basking rock
      b.box(0.8, 1.64, 2.2, 1.65, 0.48, 0.68, 0x0284c7); // Vibrant cobalt-turquoise torso
      b.box(1.8, 1.82, 2.2, 0.56, 0.48, 0.52, 0x38bdf8); // Uplifted blue head
      b.box(-0.4, 1.64, 2.2, 1.2, 0.24, 0.24, 0x0369a1); // Tapered ridged tail
      b.box(0.8, 2.12, 2.2, 1.3, 0.2, 0.16, 0x7dd3fc); // Dorsal crest spines
      // Royal palm framing the heritage garden
      b.box(-4.3, 0.78, -2.8, 0.3, 2.5, 0.3, 0x78350f);
      b.box(-4.3, 3.25, -2.8, 1.9, 0.8, 1.8, 0x166534);
      return true;
    }

    case 'ky13bracbluff': {
      // Deep cobalt Caribbean swells crashing against the easternmost headland of Cayman Brac
      b.box(0, 0, 0, 11.0, 0.45, 9.6, 0x0369a1);
      b.box(0, 0.42, 2.7, 10.6, 0.18, 3.6, 0x38bdf8, { opacity: 0.78 });
      b.box(0.2, 0.54, 1.7, 7.6, 0.16, 1.2, 0xf0f9ff, { opacity: 0.88 }); // Crashing surf foam
      // Monumental 43-meter sheer stratified dolomitic-limestone cliff of The Bluff!
      const bluff1 = 0x78716c;
      const bluff2 = 0xa8a29e;
      const bluff3 = 0xd6d3d1;
      b.box(-0.6, 0.45, -1.2, 7.8, 1.35, 5.2, bluff1);
      b.box(-0.7, 1.8, -1.3, 7.4, 1.3, 4.9, bluff2);
      b.box(-0.8, 3.1, -1.4, 7.1, 1.35, 4.7, bluff3);
      b.box(-0.8, 4.45, -1.4, 6.9, 1.15, 4.5, bluff2);
      // Dark wave-carved sea cave undercut in the cliff face
      b.box(-1.6, 0.55, 1.32, 1.75, 1.35, 0.42, 0x1c1917);
      // Lush emerald coastal scrub plateau crowning the sheer cliff top
      b.box(-0.8, 5.6, -1.4, 7.0, 0.45, 4.6, 0x15803d);
      // Crisp white Cayman Brac East End Lighthouse rising dramatically from the cliff rim!
      b.box(0.9, 6.05, -0.8, 1.55, 2.75, 1.55, 0xf8fafc);
      b.box(0.9, 8.8, -0.8, 1.95, 0.28, 1.95, 0x334155); // Gallery deck
      b.box(0.9, 9.08, -0.8, 1.1, 0.9, 1.1, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.05 });
      b.box(0.9, 9.98, -0.8, 1.25, 0.45, 1.25, 0xdc2626); // Red lantern cap
      // Soaring brown booby seabirds riding updrafts past the Bluff!
      for (const [bx, by, bz] of [[-3.3, 6.6, 2.1], [3.6, 5.8, 1.9]]) {
        b.box(bx, by, bz, 1.15, 0.14, 0.32, 0x78350f);
        b.box(bx, by - 0.04, bz, 0.35, 0.18, 0.55, 0xf8fafc);
      }
      return true;
    }

    case 'ky13georgetownclock': {
      // George Town sunlit civic square & azure Hog Sty Bay harbour edge
      b.box(0, 0, 0, 11.2, 0.75, 9.8, 0x0284c7);
      b.box(0, 0.75, -0.8, 10.8, 0.68, 7.6, 0xe7e5e4); // Coral-stone town plaza
      // Iconic 1937 whitewashed Art Deco King George V Memorial Clock Tower!
      const white = 0xf8fafc;
      const trim = 0xe2e8f0;
      b.box(-1.6, 1.43, -0.6, 2.9, 0.85, 2.9, trim); // Stepped Art Deco pedestal
      b.box(-1.6, 2.28, -0.6, 2.35, 2.9, 2.35, white); // Lower whitewashed shaft
      b.box(-1.6, 5.18, -0.6, 2.55, 0.34, 2.55, trim); // Cornice band
      b.box(-1.6, 5.52, -0.6, 2.05, 2.15, 2.05, white); // Clock chamber
      // Four luminous golden clock faces!
      b.box(-1.6, 6.25, 0.46, 1.1, 1.1, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(-1.6, 6.25, -1.66, 1.1, 1.1, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(-0.54, 6.25, -0.6, 0.12, 1.1, 1.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(-2.66, 6.25, -0.6, 0.12, 1.1, 1.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Stepped Art Deco ziggurat crown & gilded spire
      b.box(-1.6, 7.67, -0.6, 1.65, 0.68, 1.65, trim);
      b.box(-1.6, 8.35, -0.6, 1.0, 0.58, 1.0, white);
      b.box(-1.6, 8.93, -0.6, 0.24, 0.95, 0.24, 0xf59e0b);
      // Adjacent 1790 Fort George coral-rock oval bastion wall & cannon overlooking the harbour
      b.box(2.55, 1.43, 0.5, 3.4, 1.8, 2.8, 0xa8a29e);
      b.box(2.55, 3.23, 0.5, 3.6, 0.38, 3.0, 0xd6d3d1);
      b.box(2.55, 3.61, 1.5, 0.4, 0.38, 1.3, 0x1c1917); // Harbour cannon
      // Historic spreading silk-cotton watch tree rising behind Fort George
      b.box(2.7, 1.43, -2.3, 0.5, 2.5, 0.5, 0x78350f);
      b.box(2.7, 3.8, -2.3, 3.0, 1.65, 2.7, 0x15803d);
      return true;
    }

    case 'ky13camanabay': {
      // Sunlit contemporary Camana Bay travertine plaza & turquoise reflecting fountain
      b.box(0, 0, 0, 11.2, 0.78, 9.8, 0xe7e5e4);
      b.box(0, 0.78, 2.9, 7.2, 0.28, 2.4, 0x06b6d4, { opacity: 0.82 }); // Reflecting pool
      b.box(0, 0.78, -0.4, 6.2, 0.45, 5.4, 0xd6d3d1); // Stepped tower podium
      // Sculptural 23 m Venetian glass mosaic core shifting upward from deep ocean cobalt to sky azure!
      const mosaicBands: [number, number][] = [
        [1.23, 0x1e3a8a], // Deep abyssal wall cobalt
        [2.33, 0x1d4ed8], // Royal ocean blue
        [3.43, 0x0284c7], // Reef azure
        [4.53, 0x0ea5e9], // Bright Caribbean blue
        [5.63, 0x06b6d4], // Shimmering lagoon cyan
        [6.73, 0x22d3ee], // Sunlit turquoise
        [7.83, 0x7dd3fc], // Bright sky mosaic top
      ];
      for (const [my, col] of mosaicBands) {
        b.box(0, my, -0.4, 2.65, 1.1, 2.65, col, { emissive: col, emissiveIntensity: 0.18 });
      }
      // Twin sculptural white double-helix spiral staircases wrapping cleanly around the mosaic core!
      const steps = 14;
      for (let i = 0; i < steps; i++) {
        const y = 1.48 + i * 0.52;
        const a1 = (i / steps) * Math.PI * 2;
        const a2 = a1 + Math.PI;
        const r = 1.95;
        b.box(Math.cos(a1) * r, y, -0.4 + Math.sin(a1) * r, 0.9, 0.26, 0.9, 0xf8fafc);
        b.box(Math.cos(a2) * r, y, -0.4 + Math.sin(a2) * r, 0.9, 0.26, 0.9, 0xe2e8f0);
      }
      // Cantilevered panoramic sky viewing deck & slatted warm-timber shade canopy
      b.box(0, 8.93, -0.4, 5.1, 0.42, 5.1, 0xf8fafc);
      for (const [cx, cz] of [[-2.1, -2.5], [2.1, -2.5], [-2.1, 1.7], [2.1, 1.7]]) {
        b.box(cx, 9.35, cz, 0.2, 1.3, 0.2, 0x94a3b8);
      }
      b.box(0, 10.65, -0.4, 5.4, 0.34, 5.4, 0xb45309); // Warm timber louvered roof
      b.box(0, 9.38, -0.4, 1.5, 0.5, 1.5, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.55 });
      // Sleek royal palms framing the Camana Bay crescent
      for (const [px, pz] of [[-4.2, 2.4], [4.2, 2.4], [-4.2, -3.2], [4.2, -3.2]]) {
        b.box(px, 0.78, pz, 0.28, 2.3, 0.28, 0x78350f);
        b.box(px, 3.05, pz, 1.65, 0.65, 1.65, 0x15803d);
      }
      return true;
    }

    case 'ky13blowholes': {
      // Surging turquoise East End Caribbean rollers & white wave crests
      b.box(0, 0, 0, 11.2, 0.45, 9.6, 0x0284c7);
      b.box(0, 0.42, 2.3, 10.8, 0.2, 4.4, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0.58, 1.1, 9.6, 0.22, 1.1, 0xf0f9ff, { opacity: 0.88 });
      // Sculpted jagged dark-weathered black ironshore karst shelf with booming sea caverns!
      const ironDark = 0x292524;
      const ironMid = 0x44403c;
      b.box(0, 0.45, -1.6, 9.8, 1.45, 4.8, ironDark);
      b.box(-3.1, 1.9, -1.7, 3.0, 0.85, 3.4, ironMid);
      b.box(2.9, 1.9, -1.9, 3.4, 0.95, 3.2, ironMid);
      b.box(0.0, 1.9, -2.5, 3.6, 0.72, 2.4, ironDark);
      // Submerged sea-cavern arches cut into the ironshore face
      b.box(-2.2, 0.55, 0.85, 1.4, 1.15, 0.45, 0x0c4a6e);
      b.box(1.8, 0.55, 0.85, 1.4, 1.15, 0.45, 0x0c4a6e);
      // THREE dramatic towering white saltwater blowhole geyser plumes blasting skyward!
      const geysers: [number, number, number][] = [
        [0.0, -0.5, 6.4],   // Main 12 m central eruption
        [-2.7, -0.7, 4.4],  // Left secondary jet
        [2.6, -0.6, 5.1],   // Right pressurized spout
      ];
      for (const [gx, gz, gh] of geysers) {
        b.box(gx, 2.0, gz, 0.85, gh * 0.45, 0.85, 0xe0f2fe, { opacity: 0.92 });
        b.box(gx, 2.0 + gh * 0.42, gz, 1.25, gh * 0.35, 1.25, 0xf8fafc, { opacity: 0.88 });
        b.box(gx, 2.0 + gh * 0.72, gz, 1.75, gh * 0.28, 1.75, 0xffffff, { opacity: 0.78 });
        // Shimmering sunlit mist droplets drifting off the peak
        b.box(gx + 0.7, 2.0 + gh * 0.82, gz - 0.5, 0.75, 0.65, 0.75, 0xbae6fd, { opacity: 0.65 });
      }
      // Windswept coastal palms clinging to the back green ridge
      for (const [px, pz] of [[-4.1, -3.4], [3.9, -3.5]]) {
        b.box(px, 2.6, pz, 0.26, 1.85, 0.26, 0x78350f);
        b.box(px - 0.35, 4.4, pz, 1.55, 0.55, 1.35, 0x15803d);
      }
      return true;
    }

    case 'ky13rumpoint': {
      // Crystal aquamarine North Sound shallows
      b.box(0, 0, 0, 11.6, 0.82, 9.8, 0x06b6d4);
      b.box(0, 0.8, 0.4, 11.2, 0.16, 8.8, 0x67e8f9, { opacity: 0.75 });
      // Sugar-white Rum Point peninsula curving across the back-left shore
      b.box(-2.4, 0.84, -2.0, 6.6, 0.76, 5.4, 0xfefce8);
      b.box(-3.5, 1.6, -3.2, 4.2, 0.5, 2.6, 0x15803d); // Coastal green dune ridge
      // Iconic pastel coral-pink & turquoise Rum Point beach cabanas!
      b.box(-3.6, 1.6, -2.6, 2.7, 1.75, 2.3, 0xfda4af); // Coral-pink cabana
      b.box(-3.6, 3.35, -2.6, 3.0, 0.55, 2.6, 0x0f766e);
      b.box(-0.6, 1.6, -2.8, 2.4, 1.65, 2.1, 0x22d3ee); // Turquoise beach bar hut
      b.box(-0.6, 3.25, -2.8, 2.7, 0.52, 2.4, 0xca8a04); // Thatched roof
      // Tall casuarina pines with a colourful hammock slung between two trunks!
      b.box(-4.4, 1.6, -0.2, 0.26, 2.8, 0.26, 0x78350f);
      b.box(-4.4, 4.2, -0.2, 1.65, 1.55, 1.65, 0x166534);
      b.box(-2.0, 1.6, 0.0, 0.26, 2.6, 0.26, 0x78350f);
      b.box(-2.0, 4.0, 0.0, 1.55, 1.55, 1.55, 0x15803d);
      b.box(-3.2, 2.2, -0.1, 2.1, 0.18, 0.52, 0xf97316); // Vibrant orange beach hammock
      // Classic long weathered timber Rum Point Pier projecting straight out into North Sound!
      b.box(1.5, 1.25, 0.8, 1.55, 0.26, 6.4, 0x92400e);
      b.box(1.5, 1.25, 3.7, 3.0, 0.26, 1.45, 0xb45309); // T-head boat landing
      for (const pz of [-1.4, 0.4, 2.2, 3.8]) {
        b.box(0.82, 0.8, pz, 0.2, 1.0, 0.2, 0x78350f);
        b.box(2.18, 0.8, pz, 0.2, 1.0, 0.2, 0x78350f);
      }
      // Sleek white North Sound catamaran moored beside the pier tip
      b.box(3.8, 0.92, 2.1, 0.38, 0.42, 2.9, 0xf8fafc);
      b.box(4.8, 0.92, 2.1, 0.38, 0.42, 2.9, 0xf8fafc);
      b.box(4.3, 1.28, 2.1, 1.4, 0.2, 1.9, 0x0284c7);
      b.box(4.3, 1.48, 2.1, 0.14, 2.7, 0.14, 0xe2e8f0);
      return true;
    }

    case 'ky13peterscave': {
      // Lush Spot Bay green coastal talus & turquoise Caribbean edge
      b.box(0, 0, 0, 10.8, 0.42, 9.6, 0x0284c7);
      b.box(0, 0.42, -0.5, 10.4, 0.72, 7.6, 0x15803d);
      // Towering vertical honey-grey Cayman Brac Bluff limestone cliff wall cradling Peter's Cave!
      const bluff = 0xd6d3d1;
      const bluffMid = 0xa8a29e;
      const bluffDark = 0x78716c;
      // Solid lower cliff apron
      b.box(0, 1.14, -1.8, 8.8, 1.65, 4.4, bluffMid);
      // Left & right massive cliff pillars framing the open cathedral cavern mouth!
      b.box(-3.2, 2.79, -1.7, 2.6, 3.6, 4.2, bluff);
      b.box(3.2, 2.79, -1.7, 2.6, 3.6, 4.2, bluff);
      // Deep shadowed inner cave sanctuary chamber
      b.box(0, 2.79, -3.2, 4.2, 3.4, 1.2, 0x1c1917);
      b.box(0, 2.79, -1.5, 3.8, 0.25, 3.4, bluffDark); // Cavern rock floor
      // Vaulted overhanging limestone Bluff roof & lush emerald cliff-top crown
      b.box(0, 6.15, -1.6, 9.0, 1.25, 4.6, bluffMid);
      b.box(0, 7.4, -1.7, 8.6, 0.65, 4.2, 0x16a34a);
      // Hanging honey-cream stalactites & warm cave lantern glow inside the 1932 hurricane refuge
      for (const sx of [-1.2, -0.2, 0.85]) {
        b.box(sx, 5.15, -0.35, 0.34, 1.05, 0.34, 0xfef3c7);
        b.box(sx, 4.55, -0.35, 0.18, 0.62, 0.18, 0xe7e5e4);
      }
      b.box(-0.6, 3.05, -1.9, 0.55, 0.55, 0.55, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Zigzagging timber cliffside stairway ascending the Bluff into Peter's Cave!
      b.box(2.3, 1.2, 1.35, 2.2, 0.22, 1.05, 0x92400e);
      b.box(1.3, 1.75, 0.95, 1.6, 0.22, 1.05, 0xb45309);
      b.box(0.4, 2.3, 0.55, 1.4, 0.22, 1.05, 0x92400e);
      b.box(3.3, 1.14, 1.35, 0.18, 1.2, 0.18, 0x78350f);
      b.box(1.1, 1.14, 0.85, 0.18, 1.85, 0.18, 0x78350f);
      return true;
    }

    case 'ky13pointofsand': {
      // Shimmering azure channel separating Little Cayman from Cayman Brac
      b.box(0, 0, 0, 11.6, 0.98, 9.8, 0x0284c7);
      b.box(0, 0.95, 0, 11.2, 0.18, 9.2, 0x22d3ee, { opacity: 0.76 });
      // Gracefully tapering blush-gold & ivory coral-sand spit of Point of Sand!
      const blushSand = 0xfef3c7;
      const roseTint = 0xfde68a;
      b.box(-3.2, 1.0, -0.6, 5.0, 0.85, 5.6, blushSand);
      b.box(-0.2, 1.0, -0.2, 3.8, 0.62, 3.8, roseTint);
      b.box(2.2, 1.0, 0.4, 2.8, 0.44, 2.3, blushSand);
      b.box(3.9, 1.0, 0.9, 1.6, 0.3, 1.2, 0xfefce8); // Tapered eastern point tip
      // Rustic shaded timber & palm-thatch Point of Sand beach cabana
      b.box(-2.9, 1.85, -0.8, 2.5, 0.26, 2.2, 0x92400e);
      for (const [px, pz] of [[-3.9, -1.7], [-1.9, -1.7], [-3.9, 0.1], [-1.9, 0.1]]) {
        b.box(px, 2.11, pz, 0.2, 1.65, 0.2, 0x78350f);
      }
      b.box(-2.9, 3.75, -0.8, 3.0, 0.48, 2.8, 0xa16207);
      b.box(-2.9, 4.23, -0.8, 1.9, 0.44, 1.7, 0xca8a04);
      // Swaying Little Cayman sea palms & coastal scrub
      for (const [tx, tz] of [[-4.4, -2.2], [-1.3, -2.0], [-4.5, 1.3]]) {
        b.box(tx, 1.85, tz, 0.26, 2.4, 0.26, 0x78350f);
        b.box(tx + 0.25, 4.17, tz, 1.85, 0.65, 1.75, 0x16a34a);
      }
      // Vibrant walk-in coral reef garden heads & tiny offshore Owen-style palm islet
      for (const [kx, kz, col] of [
        [2.6, 2.8, 0xf97316],
        [4.1, 2.5, 0xa855f7],
        [1.1, 3.2, 0xfacc15],
        [3.4, -2.3, 0xf43f5e],
      ] as const) {
        b.box(kx, 1.04, kz, 1.05, 0.68, 1.05, col);
      }
      b.box(3.8, 1.0, -3.1, 2.5, 0.82, 2.1, 0xfefce8);
      b.box(3.8, 1.82, -3.1, 1.7, 0.98, 1.45, 0x15803d);
      return true;
    }

    // ==========================================
    // 🇫🇰 FALKLAND ISLANDS (+8)
    // ==========================================
    case 'fk13capepembroke': {
      // Windswept dark South Atlantic swells & pale quartz headland of Cape Pembroke
      b.box(0, 0, 0, 11.4, 0.75, 9.8, 0x1e3a8a);
      b.box(0, 0.72, 2.8, 11.0, 0.18, 3.4, 0x38bdf8, { opacity: 0.7 });
      b.box(0, 0.75, -0.8, 9.6, 0.95, 7.2, 0xe7e5e4); // Pale quartz dunes & gravel
      b.box(-0.6, 1.7, -1.0, 7.2, 0.65, 5.4, 0x65a30d); // Sub-Antarctic coastal turf
      // Iconic 1855/1906 Cape Pembroke cylindrical cast-iron lighthouse with bold crimson belt!
      const white = 0xf8fafc;
      const crimson = 0xdc2626;
      const ironBlack = 0x1e293b;
      b.box(-1.0, 2.35, -0.7, 2.45, 2.45, 2.45, white); // Lower white cast-iron drum
      b.box(-1.0, 4.8, -0.7, 2.25, 2.5, 2.25, crimson); // Unmistakable wide crimson central band!
      b.box(-1.0, 7.3, -0.7, 2.05, 1.9, 2.05, white); // Upper white tower neck
      // Cantilevered black iron gallery, glowing Cape Horn beacon & matte-black dome
      b.box(-1.0, 9.2, -0.7, 2.7, 0.36, 2.7, ironBlack);
      b.box(-1.0, 9.56, -0.7, 1.5, 1.15, 1.5, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.1 });
      b.box(-1.0, 10.71, -0.7, 1.7, 0.52, 1.7, ironBlack);
      b.box(-1.0, 11.23, -0.7, 0.95, 0.44, 0.95, ironBlack);
      b.box(-1.0, 11.67, -0.7, 0.2, 0.75, 0.2, 0xf8fafc);
      // Keeper's whitewashed cottage with Falklands red corrugated-iron roof
      b.box(2.25, 2.35, -0.2, 2.9, 1.75, 2.4, white);
      b.box(2.25, 4.1, -0.2, 3.15, 0.48, 2.65, crimson);
      b.box(2.25, 4.58, -0.2, 2.05, 0.42, 1.75, 0xb91c1c);
      b.box(2.25, 2.9, 1.04, 0.58, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Two tiny Magellanic penguins waddling across the pale sand near the headland
      for (const [px, pz] of [[-3.2, 1.6], [-2.5, 2.0]]) {
        b.box(px, 1.7, pz, 0.36, 0.65, 0.36, 0x1e293b);
        b.box(px, 1.78, pz + 0.15, 0.24, 0.48, 0.12, 0xf8fafc);
      }
      return true;
    }

    case 'fk13sealionisland': {
      // Deep sapphire South Atlantic Orca Pool & kelp-strewn golden beach
      b.box(0, 0, 0, 11.4, 0.78, 9.8, 0x1e3a8a);
      b.box(0, 0.75, 2.0, 11.0, 0.18, 4.8, 0x0284c7, { opacity: 0.78 });
      // Golden sub-Antarctic sand shore & tall olive-gold tussac grass cliff bluffs
      b.box(0, 0.8, -1.6, 10.6, 0.82, 5.4, 0xeab308);
      b.box(-1.8, 1.62, -2.9, 7.2, 1.85, 3.2, 0x78716c); // Coastal peat bluff
      // Towering golden-olive Falklands tussac grass tufts crowning the cliff rim!
      for (const [tx, tz] of [[-4.2, -2.8], [-2.5, -3.1], [-0.8, -2.9], [0.8, -3.0], [-3.4, -2.0]]) {
        b.box(tx, 3.47, tz, 1.45, 1.35, 1.35, 0x65a30d);
        b.box(tx, 4.65, tz, 0.95, 0.55, 0.95, 0xa16207);
      }
      // Three hefty warm-brown southern elephant seals lounging along the golden beach!
      for (const [sx, sz, szLen] of [[-3.1, 0.1, 2.2], [-0.4, -0.3, 1.95], [2.4, -0.7, 1.8]]) {
        b.box(sx, 1.62, sz, szLen, 0.85, 1.05, 0x78350f);
        b.box(sx + szLen * 0.4, 1.95, sz, 0.68, 0.72, 0.76, 0x92400e); // Raised bull head
        b.box(sx - szLen * 0.45, 1.62, sz, 0.58, 0.45, 0.68, 0x57534e); // Flippers
      }
      // Iconic patrolling Orca (killer whale) slicing through Orca Pool with towering dorsal fin!
      b.box(2.0, 0.88, 2.5, 3.4, 0.62, 1.25, 0x0f172a);
      b.box(2.6, 1.05, 3.1, 0.76, 0.26, 0.14, 0xf8fafc); // White eye patch
      b.box(1.9, 1.5, 2.5, 0.52, 1.75, 0.24, 0x0f172a); // Towering black orca dorsal fin!
      b.box(0.4, 0.94, 2.5, 0.9, 0.2, 1.45, 0x1e293b); // Tail fluke
      b.box(2.0, 0.92, 2.5, 4.2, 0.12, 1.9, 0xf0f9ff, { opacity: 0.85 }); // White wake foam
      // Two gentoo penguins watching from the sandy spit
      for (const [px, pz] of [[3.8, -1.8], [4.3, -1.4]]) {
        b.box(px, 1.62, pz, 0.38, 0.68, 0.38, 0x0f172a);
        b.box(px, 1.7, pz + 0.16, 0.26, 0.5, 0.1, 0xf8fafc);
      }
      return true;
    }

    case 'fk13mountusborne': {
      // Sweeping olive-green & russet diddle-dee moorland plateau of Wickham Heights
      b.box(0, 0, 0, 11.0, 0.55, 9.8, 0x4d7c0f);
      b.box(-0.6, 0.55, -0.5, 9.4, 0.8, 8.2, 0x65a30d);
      b.box(2.4, 0.55, 2.2, 3.8, 0.65, 3.2, 0x9a3412); // Russet diddle-dee heath patch
      // Monumental 705 m Devonian pale-grey quartzite massif of Mount Usborne!
      const qDark = 0x64748b;
      const qMid = 0x94a3b8;
      const qLight = 0xcbd5e1;
      const snow = 0xf8fafc;
      b.box(-0.8, 1.35, -1.0, 7.6, 1.55, 5.8, qDark);
      b.box(-1.0, 2.9, -1.2, 5.8, 1.55, 4.4, qMid);
      b.box(-1.2, 4.45, -1.3, 4.2, 1.5, 3.2, qLight);
      // Twin jagged frost-shattered quartzite summit crags & sub-Antarctic snow pockets
      b.box(-1.5, 5.95, -1.4, 2.4, 1.65, 2.1, qMid);
      b.box(-1.6, 7.6, -1.4, 1.35, 1.15, 1.3, qLight);
      b.box(-1.6, 8.75, -1.4, 0.72, 0.45, 0.72, snow); // Summit snow cap
      b.box(1.1, 4.45, -1.1, 2.1, 1.85, 2.0, qDark); // East shoulder ridge
      b.box(1.1, 6.3, -1.1, 1.2, 0.95, 1.2, qLight);
      // Sparkling sapphire Ice Age glacial cirque tarn nestled high on the southern flank!
      b.box(1.4, 1.38, 1.75, 3.3, 0.35, 2.4, 0x0284c7);
      b.box(1.4, 1.72, 1.75, 2.7, 0.12, 1.85, 0x38bdf8, { opacity: 0.85 });
      // Cascading pale stone-scree river spilling down the western shoulder
      b.box(-3.6, 1.35, 1.5, 1.6, 0.45, 2.6, qLight);
      b.box(-4.1, 0.55, 3.2, 1.8, 0.35, 1.8, qMid);
      return true;
    }

    case 'fk13ladyelizabeth': {
      // Translucent emerald-teal Whalebone Cove shallows & dark pebble beach edge
      b.box(0, 0, 0, 11.6, 0.8, 9.6, 0x0f766e);
      b.box(0, 0.78, 0.4, 11.2, 0.18, 8.2, 0x14b8a6, { opacity: 0.72 });
      b.box(0, 0.8, -3.5, 11.4, 1.05, 2.4, 0x78716c); // Pebble foreshore
      b.box(0, 1.85, -3.9, 10.8, 0.85, 1.6, 0x65a30d); // Grassy Stanley coastal bank
      // Iconic 1879 three-masted riveted iron sailing barque Lady Elizabeth resting upright!
      const rustDark = 0x7c2d12;
      const rustRed = 0x9a3412;
      const ironHull = 0x44403c;
      // Sleek tapered riveted iron ship hull
      b.box(0.0, 0.82, 0.55, 7.2, 1.55, 2.45, rustDark);
      b.box(0.0, 2.37, 0.55, 7.6, 0.52, 2.6, rustRed); // Upper bulwark rim
      b.box(-4.0, 1.05, 0.55, 1.45, 1.7, 1.55, rustRed); // Pointed bow prow
      b.box(4.0, 1.05, 0.55, 1.25, 1.65, 2.0, ironHull); // Rounded stern poop deck
      // Projecting angled iron bowsprit spear jutting forward!
      b.box(-4.9, 2.75, 0.55, 1.7, 0.26, 0.26, ironHull);
      b.box(-5.7, 3.15, 0.55, 1.15, 0.2, 0.2, rustRed);
      // Weathered midship deckhouse & hatchways
      b.box(0.6, 2.65, 0.55, 2.25, 0.82, 1.45, ironHull);
      b.box(3.2, 2.75, 0.55, 1.5, 0.72, 1.65, rustDark);
      // Three tall skeletal weathered iron Cape Horn masts & cross-yards!
      const masts: [number, number][] = [
        [-2.2, 5.4], // Foremast
        [0.2, 6.2],  // Mainmast
        [2.5, 4.8],  // Mizzenmast
      ];
      for (const [mx, mh] of masts) {
        b.box(mx, 2.75, 0.55, 0.26, mh, 0.26, ironHull);
        b.box(mx, 2.75 + mh * 0.48, 0.55, 0.18, 0.2, 2.7, rustRed); // Lower cross-yard
        b.box(mx, 2.75 + mh * 0.76, 0.55, 0.16, 0.18, 1.95, ironHull); // Upper yard
      }
      return true;
    }

    case 'fk13governmenthouse': {
      // Stanley Harbour blue waterfront & sheltered gorse-hedged Ross Road grounds
      b.box(0, 0, 0, 11.2, 0.75, 9.8, 0x1d4ed8);
      b.box(0, 0.75, -0.7, 10.8, 0.72, 7.8, 0x15803d); // Lush lawn terrace
      b.box(0, 1.47, 2.65, 10.4, 0.18, 1.0, 0x94a3b8); // Ross Road lane
      // Sheltered quartzite stone garden wall & blooming purple Falkland lupins
      b.box(0, 1.47, 1.95, 8.8, 0.62, 0.32, 0xd6d3d1);
      for (const lx of [-3.6, -2.5, 2.8, 3.8]) {
        b.box(lx, 1.47, 1.35, 0.85, 0.65, 0.75, 0x9333ea); // Purple lupin beds
      }
      // Iconic 1845 whitewashed stone Government House manor with vivid crimson corrugated-iron roofs!
      const white = 0xf8fafc;
      const crimson = 0xdc2626;
      const crimsonDark = 0xb91c1c;
      b.box(-0.6, 1.47, -1.3, 6.4, 2.4, 3.4, white);
      // Triple-gabled vivid crimson corrugated-iron pitched roofs
      b.box(-0.6, 3.87, -1.3, 6.7, 0.54, 3.7, crimson);
      b.box(-0.6, 4.41, -1.3, 5.6, 0.52, 2.6, crimsonDark);
      b.box(-0.6, 4.93, -1.3, 4.6, 0.46, 1.4, crimson);
      // Projecting front gabled wing & warm illuminated colonial sash windows
      b.box(-2.2, 1.47, 0.55, 2.4, 2.4, 1.3, white);
      b.box(-2.2, 3.87, 0.55, 2.65, 0.58, 1.5, crimson);
      b.box(-2.2, 4.45, 0.55, 1.6, 0.5, 1.4, crimsonDark);
      for (const wx of [-2.2, -0.3, 1.1]) {
        b.box(wx, 2.25, wx < -1.5 ? 1.24 : 0.44, 0.68, 0.88, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.48 });
      }
      // Tall stone hearth chimneys rising through the crimson roof
      b.box(-2.6, 4.9, -1.6, 0.58, 1.3, 0.58, 0xe7e5e4);
      b.box(1.4, 4.9, -1.6, 0.58, 1.3, 0.58, 0xe7e5e4);
      // Sunlit glass conservatory garden wing on the right side
      b.box(3.45, 1.47, -1.1, 1.85, 1.75, 2.35, 0xbae6fd, { opacity: 0.82 });
      b.box(3.45, 3.22, -1.1, 1.95, 0.45, 2.45, 0xe0f2fe, { opacity: 0.85 });
      // Ceremonial white flagstaff flying the flag on the front lawn
      b.box(1.4, 1.47, 1.15, 0.16, 4.5, 0.16, 0xf8fafc);
      b.box(1.98, 5.4, 1.15, 1.08, 0.58, 0.1, 0x1d4ed8);
      b.box(1.78, 5.56, 1.19, 0.46, 0.28, 0.1, 0xdc2626);
      return true;
    }

    case 'fk13bodiecreek': {
      // Winding dark peat-blue Lafonia tidal creek between golden-olive moorland banks
      b.box(0, 0, 0, 11.6, 0.78, 9.6, 0x1e3a8a);
      b.box(0, 0.75, 0, 11.2, 0.16, 8.8, 0x0369a1, { opacity: 0.72 });
      // Rolling Lafonia grassy peat embankments on left & right shores
      b.box(-4.6, 0.78, 0, 2.5, 1.75, 8.8, 0x65a30d);
      b.box(4.6, 0.78, 0, 2.5, 1.75, 8.8, 0x65a30d);
      // Concrete bridge piers & 1925 prefabricated dark-steel A-frame suspension portals!
      const steel = 0x334155;
      const concrete = 0xcbd5e1;
      for (const tx of [-3.1, 3.1]) {
        b.box(tx, 0.78, 0, 1.15, 1.75, 2.6, concrete);
        // Twin steel portal legs + cross-bracing
        b.box(tx, 2.53, -0.95, 0.36, 4.45, 0.36, steel);
        b.box(tx, 2.53, 0.95, 0.36, 4.45, 0.36, steel);
        b.box(tx, 6.55, 0, 0.34, 0.36, 2.25, steel);
        b.box(tx, 4.9, 0, 0.26, 0.26, 2.05, steel);
      }
      // Weathered timber plank sheep-drive bridge deck spanning 120 meters across the creek!
      b.box(0, 2.45, 0, 10.8, 0.36, 1.85, 0x92400e);
      b.box(0, 2.81, -0.86, 10.4, 0.44, 0.14, 0xb45309); // Wooden side sheep rails
      b.box(0, 2.81, 0.86, 10.4, 0.44, 0.14, 0xb45309);
      // Sweeping parabolic catenary suspension cables & vertical steel hanger rods!
      const spanPts = [-2.4, -1.6, -0.8, 0.0, 0.8, 1.6, 2.4];
      for (const sx of spanPts) {
        const sagY = 3.65 + (sx * sx) * 0.44;
        for (const sz of [-0.94, 0.94]) {
          b.box(sx, sagY, sz, 0.84, 0.15, 0.15, 0x94a3b8); // Parabolic main cable
          const hangerH = Math.max(0.35, sagY - 2.75);
          b.box(sx, 2.75, sz, 0.1, hangerH, 0.1, 0xcbd5e1); // Vertical hanger rod
        }
      }
      // Backstay anchor cables descending to Lafonia anchor blocks
      for (const side of [-1, 1]) {
        b.box(side * 4.55, 2.53, 0, 1.05, 0.78, 2.2, concrete);
        for (const sz of [-0.94, 0.94]) {
          b.box(side * 3.8, 4.4, sz, 1.5, 0.15, 0.15, 0x94a3b8);
        }
      }
      // Three woolly white Falkland sheep trotting across the timber deck!
      for (const shx of [-1.2, 0.1, 1.3]) {
        b.box(shx, 2.84, 0.0, 0.55, 0.42, 0.36, 0xf8fafc);
        b.box(shx + 0.28, 3.0, 0.0, 0.22, 0.26, 0.22, 0x1e293b);
      }
      return true;
    }

    case 'fk13porthoward': {
      // Sheltered deep-blue Port Howard Sound on West Falkland
      b.box(0, 0, 0, 11.2, 0.42, 9.6, 0x1d4ed8);
      b.box(0, 0.4, 2.5, 10.8, 0.14, 3.8, 0x0284c7, { opacity: 0.75 });
      // Coastal green Camp pasture terrace & towering Mount Maria quartzite ridge behind!
      b.box(0, 0.42, -1.3, 10.6, 0.65, 6.2, 0x4d7c0f);
      b.box(0.8, 1.07, -3.1, 8.8, 2.15, 2.8, 0x65a30d);
      b.box(1.4, 3.22, -3.4, 6.4, 1.95, 2.2, 0x78716c); // Steep Mount Maria rock shoulder
      b.box(1.8, 5.17, -3.5, 3.8, 1.35, 1.6, 0x94a3b8); // Quartzite ridge crest
      // Iconic Port Howard crimson-roofed corrugated-iron wool shearing shed!
      b.box(-2.4, 1.07, -0.5, 4.2, 1.75, 2.4, 0xe2e8f0);
      b.box(-2.4, 2.82, -0.5, 4.5, 0.52, 2.7, 0xdc2626);
      b.box(-2.4, 3.34, -0.5, 3.6, 0.42, 1.7, 0xb91c1c);
      // Emerald-roofed whitewashed Camp shearers' cottage beside the wool shed
      b.box(2.2, 1.07, -0.3, 2.5, 1.45, 2.0, 0xf8fafc);
      b.box(2.2, 2.52, -0.3, 2.75, 0.48, 2.25, 0x15803d);
      b.box(2.2, 1.55, 0.74, 0.65, 0.62, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Weathered timber Concordia Bay ferry jetty extending into the calm sound
      b.box(-0.6, 0.78, 2.3, 1.35, 0.24, 3.4, 0x92400e);
      for (const pz of [1.2, 2.5, 3.7]) {
        b.box(-1.15, 0.42, pz, 0.18, 0.6, 0.18, 0x78350f);
        b.box(-0.05, 0.42, pz, 0.18, 0.6, 0.18, 0x78350f);
      }
      // Red-and-white coastal inter-island ferry docked beside Port Howard jetty
      b.box(1.7, 0.52, 3.1, 2.8, 0.55, 1.15, 0xb91c1c);
      b.box(1.9, 1.07, 3.1, 1.45, 0.65, 0.9, 0xf8fafc);
      b.box(2.2, 1.72, 3.1, 0.42, 0.45, 0.42, 0x1e293b);
      // Dotted white sheep grazing in the hillside paddocks
      for (const [sx, sz] of [[-4.1, -2.2], [-3.2, -2.5], [4.0, -0.8]]) {
        b.box(sx, 1.12, sz, 0.48, 0.35, 0.32, 0xf8fafc);
      }
      return true;
    }

    case 'fk13stoneruns': {
      // Sweeping olive-green & russet diddle-dee moorland valley of East Falkland
      b.box(0, 0, 0, 11.2, 0.55, 9.8, 0x4d7c0f);
      // Flanking heather-and-russet rounded moorland hills framing the stone-run valley
      b.box(-3.6, 0.55, -1.6, 3.8, 1.85, 6.2, 0x65a30d);
      b.box(-3.9, 2.4, -2.3, 2.8, 1.25, 4.4, 0x9a3412); // Russet diddle-dee ridge
      b.box(3.7, 0.55, -1.8, 3.6, 1.65, 5.8, 0x65a30d);
      b.box(3.9, 2.2, -2.5, 2.6, 1.15, 4.0, 0x4d7c0f);
      // High quartzite source outcrop at the head of the valley
      b.box(0.0, 1.1, -3.5, 5.6, 2.1, 2.4, 0x94a3b8);
      b.box(-0.4, 3.2, -3.8, 3.4, 1.1, 1.6, 0xcbd5e1);
      // Extraordinary sinuous S-curved periglacial "River of Stone" — cascading pale-grey angular quartzite boulders!
      const boulders: [number, number, number, number, number, number, number][] = [
        [-0.3, 2.15, -2.2, 1.5, 0.85, 1.3, 0xe2e8f0],
        [0.9, 1.95, -1.9, 1.35, 0.78, 1.2, 0xcbd5e1],
        [-1.1, 1.65, -1.1, 1.45, 0.8, 1.35, 0x94a3b8],
        [0.3, 1.55, -0.8, 1.6, 0.85, 1.25, 0xe2e8f0],
        [1.5, 1.35, -0.3, 1.3, 0.72, 1.2, 0xd6d3d1],
        [-0.6, 1.2, 0.3, 1.65, 0.78, 1.35, 0xcbd5e1],
        [0.8, 1.05, 0.8, 1.5, 0.75, 1.3, 0xf1f5f9],
        [-1.5, 0.95, 1.2, 1.4, 0.72, 1.25, 0x94a3b8],
        [-0.2, 0.82, 1.9, 1.75, 0.72, 1.4, 0xe2e8f0],
        [1.2, 0.72, 2.4, 1.55, 0.68, 1.3, 0xcbd5e1],
        [-1.1, 0.65, 2.9, 1.45, 0.65, 1.35, 0xd6d3d1],
        [0.3, 0.58, 3.5, 1.85, 0.62, 1.4, 0xf1f5f9],
        [-2.0, 0.58, 3.7, 1.35, 0.58, 1.2, 0x94a3b8],
        [1.9, 0.58, 3.6, 1.35, 0.58, 1.2, 0xcbd5e1],
      ];
      for (const [bx, by, bz, bw, bh, bd, col] of boulders) {
        b.box(bx, by, bz, bw, bh, bd, col);
      }
      // Subtle crystalline blue sub-boulder meltwater stream emerging at the foot of the stone run
      b.box(0.2, 0.52, 4.45, 2.2, 0.16, 0.9, 0x38bdf8, { opacity: 0.85 });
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
