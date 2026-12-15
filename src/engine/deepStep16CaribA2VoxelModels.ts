import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 16 Grand Finale Batch 2 — Saint Barthélemy (+8), Anguilla (+8), Montserrat (+8), Saint Pierre and Miquelon (+8) = 32 models
export function buildDeepStep16CaribA2VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇧🇱 SAINT BARTHÉLEMY (+8)
    // ==========================================
    case 'bl16fortgustav': {
      // Rocky Gustavia headland & turquoise harbor edge
      b.box(0, 0, 1.9, 10.2, 0.95, 4.4, 0x0284c7);
      b.box(0, 0.95, 1.95, 9.8, 0.18, 3.8, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 0, -1.15, 10.2, 1.65, 5.4, 0x6b7280); // Volcanic cliff plinth
      b.box(0, 1.65, -1.2, 9.2, 0.45, 4.6, 0x15803d); // Grassy headland crest
      // 1787 Swedish volcanic-stone Fort Gustav bastion walls & embrasures
      const stone = 0x78716c;
      const darkStone = 0x57534e;
      b.box(0, 2.1, -0.35, 7.8, 1.15, 3.2, stone);
      b.box(0, 3.25, 1.05, 8.0, 0.48, 0.45, darkStone); // Seaward parapet wall
      for (const mx of [-3.2, -1.6, 0.0, 1.6, 3.2]) {
        b.box(mx, 3.73, 1.05, 0.85, 0.32, 0.48, stone); // Merlons
      }
      // Two antique Swedish cast-iron naval cannons peering over the harbor
      for (const cx of [-2.4, 2.4]) {
        b.box(cx, 3.25, 0.45, 0.72, 0.48, 0.75, 0x78350f); // Wooden gun carriage
        b.box(cx, 3.65, 0.85, 0.34, 0.34, 1.45, 0x1e293b); // Iron cannon barrel
      }
      // Historic stone powder magazine beside the lighthouse
      b.box(-2.45, 3.25, -1.25, 2.15, 1.35, 1.55, 0xd6d3d1);
      b.box(-2.45, 4.6, -1.25, 2.35, 0.38, 1.75, 0xb91c1c); // Signature St. Barths red roof
      // Iconic 1961 Gustavia White-and-Crimson Lighthouse!
      b.box(0.45, 3.25, -0.95, 2.3, 0.55, 2.3, 0xe2e8f0); // Octagonal base plinth
      b.box(0.45, 3.8, -0.95, 1.75, 2.75, 1.75, 0xf8fafc); // Crisp white tower shaft
      b.box(0.45, 6.55, -0.95, 1.85, 1.15, 1.85, 0xdc2626); // Bold red upper band
      b.box(0.45, 7.7, -0.95, 2.15, 0.28, 2.15, 0xf8fafc); // Gallery deck
      b.box(0.45, 7.98, -0.95, 1.25, 0.92, 1.25, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.15 }); // Glowing beacon
      b.box(0.45, 8.9, -0.95, 1.48, 0.48, 1.48, 0xdc2626); // Red dome cap
      b.box(0.45, 9.38, -0.95, 0.2, 0.65, 0.2, 0xe2e8f0); // Finial
      // Gliding white sailboat entering Gustavia Harbor below the bastion
      b.box(-2.15, 1.12, 2.75, 2.05, 0.42, 0.78, 0xf8fafc);
      b.box(-2.15, 1.54, 2.75, 0.12, 2.05, 0.12, 0xe2e8f0);
      b.box(-1.65, 1.85, 2.75, 0.95, 1.45, 0.12, 0xf8fafc);
      // Tropical palms along the bluff
      b.box(3.4, 2.1, -1.6, 0.26, 2.1, 0.26, 0x92400e);
      b.box(3.4, 4.1, -1.6, 1.55, 0.42, 1.55, 0x16a34a);
      return true;
    }

    case 'bl16clocktower': {
      // Sunlit Gustavia hillside terrace & cobblestone lane
      b.box(0, 0, 0, 9.2, 0.65, 8.2, 0x15803d);
      b.box(0, 0.65, 0.65, 7.8, 0.35, 6.2, 0xd6d3d1); // Cobblestone square
      b.box(0, 1.0, 2.1, 3.6, 0.3, 1.4, 0xa8a29e); // Entry steps
      // 1799 Swedish Belfry (Clocher Suédois): dark volcanic basalt stone lower story
      const basalt = 0x44403c;
      const mortar = 0x78716c;
      b.box(0, 1.0, -0.4, 3.85, 3.45, 3.85, basalt);
      b.corners(1.75, 1.0, 0.48, 3.45, 0.48, mortar); // Dressed corner quoins
      b.box(0, 1.0, 1.52, 1.25, 2.05, 0.22, 0x78350f); // Arched timber door
      b.box(0, 3.05, 1.54, 1.45, 0.24, 0.24, 0xe7e5e4); // Stone lintel
      // Moulded white stone cornice dividing masonry & timber belfry
      b.box(0, 4.45, -0.4, 4.25, 0.36, 4.25, 0xf1f5f9);
      // Slatted whitewashed timber upper belfry housing the 1799 Stockholm bell!
      b.box(0, 4.81, -0.4, 3.15, 2.65, 3.15, 0xf8fafc);
      // Open arched belfry openings on all 4 sides revealing the golden bronze bell
      b.box(0, 5.45, 1.14, 1.35, 1.45, 0.16, 0x1e293b);
      b.box(0, 5.45, -1.94, 1.35, 1.45, 0.16, 0x1e293b);
      b.box(1.54, 5.45, -0.4, 0.16, 1.45, 1.35, 0x1e293b);
      b.box(-1.54, 5.45, -0.4, 0.16, 1.45, 1.35, 0x1e293b);
      // Historic 1799 Stockholm bronze bell & glowing clock dial
      b.box(0, 5.55, -0.4, 0.85, 0.95, 0.85, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.4 });
      b.box(0, 3.65, 1.56, 0.92, 0.92, 0.14, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.65 }); // Illuminated clock face
      // Signature St. Barths crimson pyramidal roof & weathervane spire
      b.box(0, 7.46, -0.4, 3.65, 0.45, 3.65, 0xb91c1c);
      b.box(0, 7.91, -0.4, 2.65, 0.55, 2.65, 0xdc2626);
      b.box(0, 8.46, -0.4, 1.55, 0.55, 1.55, 0xb91c1c);
      b.box(0, 9.01, -0.4, 0.65, 0.5, 0.65, 0xdc2626);
      b.box(0, 9.51, -0.4, 0.16, 1.15, 0.16, 0xfbbf24);
      // Flanking Gustavia crimson-roofed stone garden wall & bougainvillea shrubs
      b.box(-3.15, 1.0, -0.95, 1.65, 1.35, 0.45, mortar);
      b.box(3.15, 1.0, -0.95, 1.65, 1.35, 0.45, mortar);
      b.box(-3.2, 2.1, -0.65, 1.1, 0.75, 0.95, 0xdb2777); // Bougainvillea blooms
      b.box(3.25, 1.0, 1.75, 0.25, 2.35, 0.25, 0x92400e);
      b.box(3.25, 3.25, 1.75, 1.55, 0.45, 1.55, 0x16a34a);
      return true;
    }

    case 'bl16edenrock': {
      // Crystal turquoise Baie de Saint-Jean lagoon surrounding the rocky headland
      b.box(0, 0, 0, 10.2, 0.52, 8.8, 0x06b6d4);
      b.box(0, 0.52, 0, 9.8, 0.18, 8.2, 0x67e8f9, { opacity: 0.72 });
      // Powdery white Saint-Jean sandbar joining the back edge
      b.box(0, 0.55, 3.45, 9.6, 0.42, 1.85, 0xfef3c7);
      // Dramatic multi-tiered volcanic sea crag of Eden Rock rising out of the bay!
      b.box(-0.3, 0.55, -0.45, 6.4, 1.45, 5.2, 0x57534e);
      b.box(-0.35, 2.0, -0.65, 5.2, 1.35, 4.1, 0x78716c);
      b.box(-0.4, 3.35, -0.75, 4.1, 0.85, 3.2, 0x15803d); // Cliffside garden crown
      // Iconic whitewashed cliffside suites with arches & crimson St. Barths roofs!
      const white = 0xf8fafc;
      const crimson = 0xdc2626;
      b.box(-0.65, 4.2, -0.85, 3.55, 1.65, 2.45, white); // Main summit villa
      b.box(-0.65, 5.85, -0.85, 3.95, 0.42, 2.85, crimson);
      b.box(-0.65, 6.27, -0.85, 2.65, 0.42, 1.85, 0xb91c1c);
      // Terraced lower seaside pavilion clinging to the rock face
      b.box(1.55, 2.85, 0.25, 2.15, 1.45, 1.75, white);
      b.box(1.55, 4.3, 0.25, 2.45, 0.36, 2.05, crimson);
      // Glowing arched luxury terrace windows
      for (const wx of [-1.65, -0.65, 0.35]) {
        b.box(wx, 4.75, 0.4, 0.52, 0.78, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      b.box(1.55, 3.35, 1.15, 0.72, 0.72, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Sun-bleached timber beach jetty & bright red sun umbrellas on the sandbar
      b.box(3.05, 0.75, 2.25, 1.15, 0.22, 3.1, 0xd97706);
      for (const ux of [-3.4, -1.9]) {
        b.box(ux, 0.97, 3.45, 0.14, 1.15, 0.14, 0xe2e8f0);
        b.box(ux, 2.05, 3.45, 1.15, 0.26, 1.15, 0xe11d48);
      }
      // Swaying cliff palm & anchored white motor yacht
      b.box(-2.95, 3.35, -1.25, 0.24, 2.1, 0.24, 0x92400e);
      b.box(-2.95, 5.35, -1.25, 1.45, 0.4, 1.45, 0x22c55e);
      b.box(-3.65, 0.72, 1.45, 1.85, 0.48, 0.78, 0xf8fafc); // Yacht hull
      b.box(-3.55, 1.2, 1.45, 0.92, 0.42, 0.58, 0x38bdf8); // Bridge cabin
      return true;
    }

    case 'bl16lorientchurch': {
      // Lorient coastal sandy square & turquoise north-shore surf edge
      b.box(0, 0, -2.75, 10.4, 0.95, 3.0, 0x0284c7);
      b.box(0, 0.95, -2.65, 10.0, 0.16, 2.4, 0x38bdf8, { opacity: 0.75 });
      b.box(0, 0, 1.35, 10.4, 1.25, 5.8, 0xe7e5e4); // Pale coastal churchyard & sandy lane
      b.box(0, 1.25, 1.45, 9.6, 0.28, 4.8, 0x16a34a); // Green churchyard lawn
      // 1822 Church of Notre-Dame de l'Assomption: whitewashed coral-stone nave & red roof
      const white = 0xf8fafc;
      const crimson = 0xb91c1c;
      b.box(-1.35, 1.53, 0.95, 5.05, 2.55, 3.05, white);
      b.box(-1.35, 4.08, 0.95, 5.45, 0.42, 3.45, crimson);
      b.box(-1.35, 4.5, 0.95, 5.05, 0.52, 2.35, 0xdc2626);
      b.box(-1.35, 5.02, 0.95, 4.85, 0.45, 1.25, crimson);
      // West gable facade with arched portal, oculus & white cross
      b.box(-3.88, 1.53, 0.95, 0.24, 1.65, 1.05, 0x78350f);
      b.box(-3.92, 3.65, 0.95, 0.2, 0.65, 0.65, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(-3.85, 5.47, 0.95, 0.16, 0.95, 0.16, 0xf8fafc);
      b.box(-3.85, 5.95, 0.95, 0.16, 0.16, 0.58, 0xf8fafc);
      // Warm arched nave windows along the south flank
      for (const wx of [-2.45, -1.35, -0.25]) {
        b.box(wx, 2.35, 2.5, 0.48, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Iconic detached freestanding stone bell tower across the Lorient road!
      b.box(3.15, 1.53, 1.85, 2.15, 2.85, 2.15, 0xd6d3d1); // Lower masonry shaft
      b.box(3.15, 4.38, 1.85, 2.35, 0.28, 2.35, 0xf8fafc); // Moulded cornice
      b.box(3.15, 4.66, 1.85, 1.72, 1.6, 1.72, white); // Open belfry stage
      b.box(3.15, 5.0, 1.85, 0.62, 0.72, 0.62, 0xd97706); // Bronze bell
      b.box(3.15, 6.26, 1.85, 2.05, 0.45, 2.05, crimson); // Red pyramid cap
      b.box(3.15, 6.71, 1.85, 1.15, 0.48, 1.15, 0xdc2626);
      // Seaside white stone parish wall, surf wave crest & leaning Lorient beach palms
      b.box(0, 1.25, -1.15, 8.8, 0.55, 0.35, 0xd6d3d1);
      b.box(-1.5, 1.12, -2.35, 3.6, 0.24, 0.55, 0xf8fafc); // Rolling surf line
      for (const [px, pz] of [[-4.2, -0.8], [3.9, -0.85]]) {
        b.box(px, 1.25, pz, 0.26, 2.65, 0.26, 0x92400e);
        b.box(px, 3.8, pz, 1.65, 0.42, 1.65, 0x22c55e);
      }
      return true;
    }

    case 'bl16corossol': {
      // Sheltered golden sandy cove & calm western Caribbean bay
      b.box(0, 0, 2.05, 10.2, 0.92, 4.4, 0x0d9488);
      b.box(0, 0.92, 2.1, 9.8, 0.16, 3.8, 0x2dd4bf, { opacity: 0.75 });
      b.box(0, 0, -1.45, 10.2, 1.25, 5.0, 0xfde68a); // Golden Corossol sand beach
      b.box(0, 1.25, -2.95, 10.0, 1.75, 2.15, 0x15803d); // Lush terraced green Corossol hillside
      b.box(-2.15, 3.0, -3.15, 4.65, 0.85, 1.45, 0x16a34a);
      // Two traditional St. Barths white timber fisherman's 'cases' with bright red & green roofs
      b.box(-2.45, 1.25, -1.55, 3.15, 1.85, 2.25, 0xf8fafc);
      b.box(-2.45, 3.1, -1.55, 3.55, 0.42, 2.65, 0xdc2626);
      b.box(-2.45, 3.52, -1.55, 2.25, 0.42, 1.65, 0xb91c1c);
      b.box(-2.45, 1.8, -0.4, 0.82, 0.95, 0.14, 0x0284c7); // Louvered blue shutters
      // Second smaller weaver's cottage & latania palm-straw craft display table
      b.box(2.05, 1.25, -1.65, 2.75, 1.65, 2.05, 0xfef3c7);
      b.box(2.05, 2.9, -1.65, 3.05, 0.38, 2.35, 0x15803d);
      b.box(2.05, 3.28, -1.65, 1.85, 0.35, 1.45, 0x166534);
      // Handwoven golden latania straw hats & baskets displayed on porch bench!
      b.box(-0.15, 1.25, -0.85, 1.45, 0.55, 0.75, 0x92400e);
      b.box(-0.5, 1.8, -0.85, 0.45, 0.32, 0.45, 0xfacc15); // Woven straw basket
      b.box(0.15, 1.8, -0.85, 0.52, 0.25, 0.52, 0xfde047); // Latania straw hat
      // Three brightly painted wooden Corossol 'doris' fishing skiffs pulled onto the sand & shore!
      const boats: [number, number, number, number][] = [
        [-2.65, 1.25, 0.85, 0x0284c7],
        [0.45, 1.25, 0.95, 0xe11d48],
        [3.1, 1.05, 2.15, 0xf59e0b],
      ];
      for (const [bx, by, bz, col] of boats) {
        b.box(bx, by, bz, 1.1, 0.45, 2.25, col);
        b.box(bx, by + 0.4, bz, 0.78, 0.16, 1.5, 0xf8fafc); // Inner seats & gunwale
      }
      // Stone fisherman's slipway jetty & coastal palms framing the cove
      b.box(-4.25, 0.95, 1.65, 1.35, 0.45, 2.85, 0x78716c);
      for (const [px, pz] of [[-4.25, -1.95], [4.15, -1.75]]) {
        b.box(px, 1.25, pz, 0.26, 2.75, 0.26, 0x78350f);
        b.box(px, 3.9, pz, 1.75, 0.42, 1.75, 0x22c55e);
      }
      return true;
    }

    case 'bl16flamands': {
      // Sweeping azure Atlantic swell & frothy white surf rollers
      b.box(0, 0, -1.65, 10.4, 0.95, 5.2, 0x0369a1);
      b.box(0, 0.95, -1.4, 10.0, 0.2, 4.4, 0x38bdf8, { opacity: 0.78 });
      // Rolling white foamy Atlantic breakers
      b.box(-1.6, 1.15, -0.35, 4.2, 0.24, 0.65, 0xf8fafc);
      b.box(2.3, 1.15, -0.85, 3.6, 0.24, 0.65, 0xe0f2fe);
      // Broadest flour-white sand crescent on Saint Barthélemy!
      b.box(0, 0, 2.25, 10.4, 1.32, 3.8, 0xfef9c3);
      b.box(0, 1.32, 2.65, 9.8, 0.32, 2.6, 0xfefce8); // Bright ivory dry sand
      // Verdant volcanic Flamands western headland cliff framing the beach
      b.box(-4.35, 1.32, 1.45, 1.85, 1.85, 3.65, 0x57534e);
      b.box(-4.35, 3.17, 1.45, 1.65, 0.75, 3.25, 0x15803d);
      // Offshore dark volcanic islet Île Chevreau rising on the northern horizon
      b.box(3.15, 0.95, -2.85, 2.85, 1.45, 1.85, 0x475569);
      b.box(3.15, 2.4, -2.85, 1.75, 0.95, 1.25, 0x15803d);
      // Chic pastel-pink & white St. Barths beachfront cabanas tucked behind the palms
      b.box(-2.45, 1.64, 2.95, 2.45, 1.55, 1.75, 0xf8fafc);
      b.box(-2.45, 3.19, 2.95, 2.75, 0.38, 2.05, 0xfb7185); // Coral-pink hip roof
      b.box(2.75, 1.64, 2.95, 2.25, 1.45, 1.65, 0xf8fafc);
      b.box(2.75, 3.09, 2.95, 2.55, 0.36, 1.95, 0x0284c7);
      // Iconic row of four tall leaning Flamands coconut palms!
      for (const [px, pz, h] of [
        [-3.55, 1.75, 3.2],
        [-0.95, 2.15, 3.65],
        [0.85, 2.25, 3.35],
        [4.15, 1.85, 3.0],
      ]) {
        b.box(px, 1.64, pz, 0.26, h * 0.55, 0.26, 0x92400e);
        b.box(px + 0.22, 1.64 + h * 0.52, pz - 0.22, 0.24, h * 0.48, 0.24, 0xa16207);
        b.box(px + 0.32, 1.64 + h - 0.15, pz - 0.32, 2.05, 0.38, 0.62, 0x16a34a);
        b.box(px + 0.32, 1.64 + h - 0.15, pz - 0.32, 0.62, 0.38, 2.05, 0x22c55e);
      }
      // Beach loungers & crisp turquoise sunshade
      b.box(-0.05, 1.64, 1.15, 1.15, 0.24, 0.55, 0xf8fafc);
      b.box(-0.05, 1.64, 1.65, 0.12, 1.15, 0.12, 0xe2e8f0);
      b.box(-0.05, 2.75, 1.65, 1.25, 0.24, 1.25, 0x06b6d4);
      return true;
    }

    case 'bl16culdesac': {
      // Glowing shallow electric-turquoise barrier-reef lagoon of Grand Cul-de-Sac
      b.box(0, 0, 0, 10.6, 1.25, 8.8, 0x06b6d4);
      b.box(0, 1.25, 0, 10.2, 0.18, 8.2, 0x67e8f9, { opacity: 0.72 });
      // Outer barrier coral reef ridge with breaking white Atlantic surf at the back!
      b.box(0, 1.25, -3.55, 10.2, 0.58, 1.45, 0x0e7490);
      b.box(0, 1.82, -3.35, 9.6, 0.24, 0.55, 0xf8fafc); // Reef crest foam
      // White sand shore, lush emerald eastern headland & waterfront kitesurf beach bungalow!
      b.box(-1.25, 1.25, 3.05, 7.8, 0.72, 2.55, 0xfef3c7);
      b.box(-4.05, 1.97, 3.15, 2.45, 1.75, 2.05, 0x15803d); // Coastal mangrove hillock
      b.box(0.55, 1.97, 3.25, 2.65, 1.45, 1.65, 0xf8fafc); // Beachfront kitesurf club bungalow
      b.box(0.55, 3.42, 3.25, 2.95, 0.38, 1.95, 0x0284c7);
      // Sun-bleached wooden lagoon pier & thatch palapa extending into the translucent shallows
      b.box(-2.15, 1.55, 1.05, 1.35, 0.25, 3.85, 0xb45309);
      b.box(-2.15, 1.8, -0.55, 1.65, 1.05, 1.45, 0xd97706); // Pier palapa structure
      b.box(-2.15, 2.85, -0.55, 1.95, 0.42, 1.75, 0xf59e0b); // Thatch shade roof
      // Grazing green sea turtle visible in the crystal-clear lagoon shallows!
      b.box(3.15, 1.38, 2.15, 1.05, 0.28, 1.35, 0x15803d);
      b.box(3.15, 1.42, 1.35, 0.42, 0.24, 0.42, 0x22c55e); // Turtle head
      b.box(2.45, 1.38, 2.05, 0.55, 0.14, 0.35, 0x16a34a); // Flippers
      b.box(3.85, 1.38, 2.05, 0.55, 0.14, 0.35, 0x16a34a);
      // Iconic colorful kitesurfers skimming the trade-wind lagoon!
      b.box(1.35, 1.45, 0.15, 0.95, 0.14, 0.42, 0xf8fafc); // Kiteboard
      b.box(1.35, 1.59, 0.15, 0.32, 0.78, 0.28, 0x0f172a); // Rider
      b.box(1.45, 2.35, -0.15, 0.08, 2.65, 0.08, 0xe2e8f0); // Kite tether
      b.box(1.65, 4.95, -0.55, 2.35, 0.85, 0.45, 0xe11d48); // Curved crimson kitesail
      b.box(1.65, 5.15, -0.45, 1.15, 0.45, 0.48, 0xfacc15); // Yellow wing stripe
      // Kitesurfer 2 (vibrant teal & orange wing)
      b.box(-0.15, 1.45, -1.45, 0.85, 0.14, 0.38, 0xf97316);
      b.box(-0.15, 1.59, -1.45, 0.28, 0.68, 0.26, 0x1e293b);
      b.box(-0.05, 2.25, -1.65, 0.08, 2.15, 0.08, 0xe2e8f0);
      b.box(0.05, 4.35, -1.95, 2.05, 0.72, 0.42, 0xf97316);
      return true;
    }

    case 'bl16grandfond': {
      // Deep churning windward Atlantic Ocean crashing against dark basalt shelf
      b.box(0, 0, -2.05, 10.2, 0.68, 4.4, 0x1e3a8a);
      b.box(0, 0.68, -1.95, 9.8, 0.22, 3.8, 0x0284c7, { opacity: 0.8 });
      // Sculpted dark volcanic basalt rock platform & outer lava rim
      const basalt = 0x334155;
      const darkLava = 0x1e293b;
      b.box(0, 0, 1.55, 10.2, 1.35, 5.4, darkLava);
      // Outer jagged rock rim trapping the famous Piscines Naturelles!
      b.box(-3.65, 1.35, 0.35, 2.55, 1.25, 3.85, basalt);
      b.box(3.55, 1.35, 0.55, 2.65, 1.45, 3.65, basalt);
      b.box(0, 1.35, -0.85, 5.25, 0.95, 1.05, darkLava); // Seaward basalt lip
      // Luminous emerald-turquoise natural volcanic rock pool nestled inside!
      b.box(0, 1.35, 1.25, 4.85, 0.65, 3.15, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.35 });
      b.box(0, 2.0, 1.25, 4.45, 0.14, 2.75, 0x6ee7b7, { opacity: 0.78 });
      // Frothy white Atlantic cascades pouring over the outer lava wall into the pool!
      b.box(-0.95, 1.95, -0.75, 1.45, 0.55, 0.75, 0xf8fafc);
      b.box(1.15, 2.1, -0.85, 1.65, 0.68, 0.85, 0xe0f2fe);
      b.box(0.05, 1.15, -2.25, 5.2, 0.45, 0.85, 0xf8fafc); // Crashing Atlantic roller
      // Dramatic steep coastal hill & traditional Norman dry-stone pasture wall at back
      b.box(-2.95, 1.35, 3.25, 3.85, 1.65, 1.75, 0x15803d);
      b.box(2.55, 1.35, 3.35, 4.45, 1.45, 1.55, 0x16a34a);
      b.box(0, 2.65, 3.45, 5.6, 0.65, 0.42, 0x94a3b8); // Historic Grand Fond dry-stone wall
      // Wind-sculpted coastal sea-grape & agave accents
      b.box(-3.65, 2.6, 0.45, 1.15, 0.75, 1.15, 0x16a34a);
      b.box(3.65, 2.8, 0.65, 0.95, 0.85, 0.95, 0x0d9488);
      return true;
    }

    // ==========================================
    // 🇦🇮 ANGUILLA (+8)
    // ==========================================
    case 'ai16sandyground': {
      // Shimmering pale-rose historic Road Salt Pond backed by South Hill limestone bluff!
      b.box(0, 0, -2.55, 10.6, 1.15, 3.3, 0xf9a8d4);
      b.box(0, 1.15, -2.45, 10.0, 0.16, 2.6, 0xfce7f3, { opacity: 0.78 });
      b.box(0, 1.15, -3.55, 10.4, 1.85, 1.55, 0x15803d); // Iconic green South Hill bluff behind Road Salt Pond
      // Turquoise Road Bay harbor in front
      b.box(0, 0, 2.35, 10.6, 1.15, 3.8, 0x0284c7);
      b.box(0, 1.15, 2.4, 10.2, 0.16, 3.2, 0x38bdf8, { opacity: 0.78 });
      // Slender white-sand Sandy Ground village spit dividing bay & salt pond!
      b.box(0, 0, -0.35, 10.6, 1.48, 2.85, 0xfef3c7);
      // Colorful Caribbean timber beach bars (sky-blue, coral & sunshine yellow) along the spit
      b.box(-3.2, 1.48, -0.55, 2.35, 1.65, 1.75, 0x0ea5e9);
      b.box(-3.2, 3.13, -0.55, 2.65, 0.35, 2.05, 0xf59e0b);
      b.box(-0.35, 1.48, -0.45, 2.55, 1.75, 1.85, 0xf8fafc);
      b.box(-0.35, 3.23, -0.45, 2.85, 0.38, 2.15, 0x16a34a);
      b.box(-0.35, 2.15, 0.5, 1.45, 0.45, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 }); // Warm bar sign
      b.box(2.85, 1.48, -0.55, 2.25, 1.55, 1.65, 0xfb7185);
      b.box(2.85, 3.03, -0.55, 2.55, 0.35, 1.95, 0x1d4ed8);
      // Iconic Sandy Ground timber harbor jetty extending into Road Bay
      b.box(-2.45, 1.32, 2.15, 1.35, 0.25, 3.45, 0x92400e);
      b.box(-2.45, 1.57, 3.65, 0.22, 1.15, 0.22, 0x78350f);
      b.box(-2.45, 2.72, 3.65, 0.32, 0.32, 0.32, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
      // Traditional hand-built Anguillian wooden racing sloop under crisp white sail!
      b.box(1.95, 1.28, 2.45, 2.65, 0.48, 0.92, 0x1d4ed8); // Painted racing hull
      b.box(1.95, 1.76, 2.45, 0.14, 3.25, 0.14, 0xf8fafc); // Tall spruce mast
      b.box(2.55, 2.35, 2.45, 1.25, 2.25, 0.14, 0xf8fafc); // Crisp billowing mainsail
      b.box(1.25, 2.15, 2.45, 0.85, 1.65, 0.12, 0xfef08a); // Gold jib sail
      // Coastal palms flanking the salt-pond spit
      for (const px of [-4.45, 4.35]) {
        b.box(px, 1.48, -0.35, 0.24, 2.35, 0.24, 0x78350f);
        b.box(px, 3.78, -0.35, 1.55, 0.4, 1.55, 0x22c55e);
      }
      return true;
    }

    case 'ai16islandharbour': {
      // Crystal reef-protected turquoise bay of Island Harbour
      b.box(0, 0, 0, 10.6, 1.25, 8.8, 0x06b6d4);
      b.box(0, 1.25, 0, 10.2, 0.16, 8.2, 0x67e8f9, { opacity: 0.72 });
      // Curving sandy fishing shoreline & eastern limestone point on foreground right
      b.box(0.85, 1.25, 2.85, 8.6, 0.78, 2.55, 0xfef3c7);
      b.box(-3.65, 1.25, 3.05, 2.65, 1.55, 2.25, 0xd6d3d1); // Limestone headland bluff
      b.box(-3.65, 2.8, 3.05, 2.45, 0.48, 2.05, 0x15803d);
      // Wooden Island Harbour fishing wharf & lobster-grill shacks
      b.box(2.65, 1.52, 0.85, 1.45, 0.3, 3.65, 0x92400e); // Timber pier
      b.box(3.45, 2.03, 2.95, 2.45, 1.55, 1.75, 0xfef08a); // Sunshine-yellow wharf shack
      b.box(3.45, 3.58, 2.95, 2.75, 0.36, 2.05, 0xdc2626);
      b.box(0.55, 2.03, 3.1, 2.15, 1.35, 1.55, 0x38bdf8); // Blue fisherman's hut
      b.box(0.55, 3.38, 3.1, 2.45, 0.34, 1.85, 0xf8fafc);
      // Iconic fleet of brightly painted Anguillian wooden fishing dories bobbing in the bay!
      const dories: [number, number, number][] = [
        [0.45, 0.65, 0xe11d48],
        [-1.35, 1.35, 0xfacc15],
        [1.15, -1.15, 0x16a34a],
        [-0.95, -0.35, 0x0284c7],
      ];
      for (const [dx, dz, col] of dories) {
        b.box(dx, 1.38, dz, 1.95, 0.44, 0.82, col);
        b.box(dx, 1.78, dz, 1.45, 0.16, 0.62, 0xf8fafc); // White gunwale & bench
      }
      // Iconic tiny offshore Scilly Cay coral-and-conch-shell islet guarding the bay mouth!
      b.box(-3.15, 1.25, -2.35, 3.65, 0.85, 2.85, 0xfef9c3);
      b.box(-3.15, 2.1, -2.45, 2.15, 0.55, 1.75, 0xfda4af); // Pink conch-shell mound accent
      b.box(-3.45, 2.1, -2.35, 1.55, 1.15, 1.35, 0x92400e); // Scilly Cay thatch bar
      b.box(-3.45, 3.25, -2.35, 1.95, 0.45, 1.75, 0xd97706);
      b.box(-2.05, 2.1, -2.05, 0.22, 2.25, 0.22, 0x78350f); // Scilly Cay palm
      b.box(-2.05, 4.25, -2.05, 1.45, 0.38, 1.45, 0x22c55e);
      return true;
    }

    case 'ai16crocusbay': {
      // Glassy calm teal Caribbean cove of Crocus Bay
      b.box(0, 0, 1.65, 10.4, 0.92, 5.2, 0x0d9488);
      b.box(0, 0.92, 1.75, 10.0, 0.16, 4.6, 0x2dd4bf, { opacity: 0.74 });
      // Golden sandy beach strip beneath the soaring limestone cliffs
      b.box(1.15, 0.92, 0.15, 7.8, 0.58, 2.25, 0xfde68a);
      // Towering stratified pale-gold limestone escarpment of Crocus Hill (73 m — highest point of Anguilla!)
      const limeLight = 0xe7e5e4;
      const limeGold = 0xd6c7a9;
      const limeDark = 0xa89f91;
      b.box(-2.15, 0.92, -2.05, 5.8, 1.65, 3.75, limeDark);
      b.box(-2.35, 2.57, -2.15, 5.15, 1.5, 3.35, limeGold);
      b.box(-2.55, 4.07, -2.25, 4.45, 1.35, 2.85, limeLight);
      b.box(-2.65, 5.42, -2.3, 4.15, 0.55, 2.55, 0x15803d); // Lush scrub summit of Crocus Hill
      // Stepping eastern flank cliff framing the cove
      b.box(2.55, 0.92, -2.35, 4.65, 1.95, 3.25, limeGold);
      b.box(2.75, 2.87, -2.45, 3.85, 1.2, 2.65, limeLight);
      b.box(2.85, 4.07, -2.5, 3.45, 0.45, 2.15, 0x16a34a);
      // Historic Crocus Hill timber lookout deck & balustrade overlooking the bay!
      b.box(-1.65, 5.97, -1.35, 2.35, 0.25, 1.55, 0x92400e);
      b.box(-1.65, 6.22, -0.65, 2.35, 0.55, 0.16, 0xb45309); // Overlook railing
      b.box(-2.65, 5.97, -2.15, 0.22, 1.85, 0.22, 0x78350f);
      b.box(-2.65, 7.75, -2.15, 1.45, 0.38, 1.45, 0x22c55e);
      // Seaside timber beach restaurant terrace & bright yellow kayak gliding toward Little Bay
      b.box(2.65, 1.5, 0.15, 2.55, 1.15, 1.55, 0xb45309);
      b.box(2.65, 2.65, 0.15, 2.85, 0.32, 1.85, 0xf8fafc);
      b.box(-0.65, 1.08, 2.55, 1.85, 0.26, 0.52, 0xfacc15); // Yellow sea kayak
      b.box(-0.65, 1.34, 2.55, 0.32, 0.42, 0.28, 0xe11d48); // Paddler
      return true;
    }

    case 'ai16scrubisland': {
      // Deep open cobalt whale-migration channel & foaming turquoise reef shallows
      b.box(0, 0, 0, 10.4, 0.95, 8.8, 0x0369a1);
      b.box(0, 0.95, 0, 9.8, 0.16, 8.2, 0x38bdf8, { opacity: 0.72 });
      // Uninhabited coral-limestone wilderness silhouette of Scrub Island!
      b.box(0, 0.95, -0.35, 8.4, 0.72, 5.8, 0xfef9c3); // Ivory beach & coral shelf
      b.box(-0.85, 1.67, -1.05, 6.4, 1.45, 3.85, 0xd6d3d1); // Rugged limestone plateau
      b.box(-1.15, 3.12, -1.25, 5.05, 0.95, 2.95, 0xa8a29e);
      b.box(-1.25, 4.07, -1.35, 4.65, 0.42, 2.55, 0x15803d); // Coastal scrub & wild cactus
      // Weathered stone lighthouse beacon & abandoned outpost ruins atop the coral ridge!
      b.box(-1.95, 4.49, -1.45, 1.55, 2.55, 1.55, 0xe7e5e4);
      b.box(-1.95, 7.04, -1.45, 1.75, 0.32, 1.75, 0x78716c);
      b.box(-1.95, 7.36, -1.45, 0.85, 0.72, 0.85, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(0.35, 4.49, -1.15, 1.95, 1.25, 1.45, 0xd6d3d1); // Partial roofless stone ruin walls
      b.box(0.35, 4.75, -1.15, 1.35, 0.95, 0.85, 0x57534e);
      // Iconic prickly-pear & Turk's-cap cacti dotting the wild limestone bluff
      for (const [cx, cz] of [[-3.15, -0.65], [1.65, -0.35], [-0.45, 0.15]]) {
        b.box(cx, 1.67, cz, 0.32, 1.15, 0.32, 0x15803d);
        b.box(cx + 0.25, 2.22, cz, 0.35, 0.25, 0.25, 0x22c55e);
      }
      // Breaching humpback whale fluke rising from the deep blue Scrub Island channel!
      b.box(2.75, 1.12, 2.65, 1.45, 0.45, 0.75, 0x1e293b); // Whale body crest
      b.box(3.35, 1.42, 2.65, 0.45, 0.95, 1.55, 0x334155); // Dramatic tail fluke
      b.box(2.85, 1.15, 2.65, 2.15, 0.18, 1.65, 0xf8fafc); // White splash ring
      return true;
    }

    case 'ai16stgerards': {
      // Sunlit tropical plaza of The Valley
      b.box(0, 0, 0, 9.8, 0.65, 8.4, 0x15803d);
      b.box(0, 0.65, 0.55, 8.4, 0.32, 6.6, 0xe7e5e4);
      // Hand-built Anguillian coral-and-pebble mosaic walls of St. Gerard's Church!
      const pebble = 0xa8a29e;
      const coralStone = 0xd6d3d1;
      const mahogany = 0x78350f;
      b.box(-0.75, 0.97, -0.25, 5.45, 2.85, 4.15, pebble);
      // Decorative coral-stone corner piers & horizontal stone bands
      b.box(-0.75, 1.85, 1.86, 5.55, 0.28, 0.14, coralStone);
      b.box(-0.75, 2.95, 1.86, 5.55, 0.28, 0.14, coralStone);
      // Luminous stained-glass front gable & mahogany double entrance doors
      b.box(-0.75, 0.97, 1.88, 1.45, 1.75, 0.18, mahogany);
      b.box(-0.75, 2.85, 1.88, 2.25, 0.95, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.75 });
      for (const wx of [-2.45, -1.35, -0.15, 0.95]) {
        b.box(wx, 1.95, -2.35, 0.52, 1.15, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Iconic sweeping tropical modernist butterfly-wing upturned roof!
      b.box(-0.75, 3.82, -0.25, 6.25, 0.38, 4.65, 0xf8fafc); // Central valley deck
      b.box(-2.85, 4.2, -0.25, 2.45, 0.42, 4.85, 0xe2e8f0); // Upturned west wing
      b.box(-3.65, 4.62, -0.25, 1.35, 0.36, 4.95, 0xf8fafc);
      b.box(1.35, 4.2, -0.25, 2.45, 0.42, 4.85, 0xe2e8f0); // Upturned east wing
      b.box(2.15, 4.62, -0.25, 1.35, 0.36, 4.95, 0xf8fafc);
      // Slender freestanding pebble-stone openwork bell tower crowned with a glowing cross!
      b.box(3.35, 0.97, 1.15, 1.45, 5.85, 1.45, pebble);
      b.box(3.35, 2.55, 1.88, 0.55, 2.95, 0.14, 0x1e293b); // Openwork vertical louver slit
      b.box(3.35, 6.82, 1.15, 1.75, 0.32, 1.75, coralStone);
      b.box(3.35, 7.14, 1.15, 0.24, 1.65, 0.24, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.95 });
      b.box(3.35, 8.15, 1.15, 1.05, 0.24, 0.24, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.95 });
      // Tropical Valley royal palms
      for (const [px, pz] of [[-4.15, 2.55], [3.95, -2.45]]) {
        b.box(px, 0.65, pz, 0.26, 2.85, 0.26, 0x92400e);
        b.box(px, 3.45, pz, 1.65, 0.42, 1.65, 0x22c55e);
      }
      return true;
    }

    case 'ai16fountaincavern': {
      // Cutaway karst limestone plateau revealing Anguilla's sacred Taíno cavern!
      const karst = 0xc7bfb2;
      const caveRock = 0x78716c;
      const darkCave = 0x44403c;
      b.box(0, 0, 0, 9.8, 0.85, 8.6, darkCave); // Subterranean limestone floor
      // Luminous emerald-blue subterranean freshwater spring pool!
      b.box(0.45, 0.85, 0.75, 5.85, 0.45, 4.65, 0x0d9488, { emissive: 0x14b8a6, emissiveIntensity: 0.45 });
      b.box(0.45, 1.3, 0.75, 5.35, 0.14, 4.15, 0x5eead4, { opacity: 0.78 });
      // Dramatic horseshoe cutaway limestone cave walls & overhanging domed skylight rim
      b.box(-3.55, 0.85, -0.35, 2.45, 4.15, 7.4, caveRock); // West wall
      b.box(3.65, 0.85, -1.25, 2.25, 3.65, 5.4, caveRock); // East wall
      b.box(0, 0.85, -3.15, 8.8, 4.25, 2.15, darkCave); // Back cavern dome wall
      // Overhanging limestone roof arch framing the natural sinkhole skylight!
      b.box(-1.85, 5.0, -1.55, 5.65, 0.75, 4.85, karst);
      b.box(2.55, 4.5, -2.05, 4.15, 0.75, 3.65, karst);
      b.box(-1.85, 5.75, -1.55, 5.25, 0.45, 4.45, 0x15803d); // Lush Shoal Bay scrub above cave
      b.box(2.55, 5.25, -2.05, 3.85, 0.42, 3.25, 0x16a34a);
      // Hanging limestone stalactites around the sunlit cave rim
      for (const [sx, sz, sh] of [[-2.1, 0.2, 1.15], [-0.8, -1.6, 1.35], [1.4, -1.8, 1.05], [2.4, -0.6, 0.95]]) {
        b.box(sx, 4.95 - sh, sz, 0.35, sh, 0.35, 0xd6d3d1);
      }
      // Sacred 1,000-year-old carved stalagmite effigy of Taíno creator spirit JOCAHU!
      b.box(-0.45, 1.3, -0.85, 1.45, 2.95, 1.35, 0xe7e5e4); // Sculpted limestone pillar
      b.box(-0.45, 4.25, -0.85, 0.95, 0.75, 0.95, 0xf5f5f4); // Tapered crown
      // Glowing amber-lit petroglyph eyes & ceremonial brow carved into Jocahu's face!
      b.box(-0.78, 3.15, -0.14, 0.28, 0.28, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      b.box(-0.12, 3.15, -0.14, 0.28, 0.28, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      b.box(-0.45, 2.55, -0.14, 0.65, 0.22, 0.12, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      // Wooden archaeological ladder descending from the sinkhole opening
      b.box(2.15, 1.3, 1.65, 0.16, 3.65, 0.16, 0x92400e);
      b.box(2.75, 1.3, 1.65, 0.16, 3.65, 0.16, 0x92400e);
      for (const ry of [1.8, 2.5, 3.2, 3.9, 4.6]) {
        b.box(2.45, ry, 1.65, 0.62, 0.12, 0.14, 0xb45309);
      }
      return true;
    }

    case 'ai16westendarch': {
      // Deep foaming cobalt Caribbean swells surging beneath Anguilla's natural sea arch
      b.box(0, 0, 0, 10.6, 0.62, 8.4, 0x1d4ed8);
      b.box(0, 0.62, 0, 10.2, 0.18, 7.8, 0x38bdf8, { opacity: 0.76 });
      // White frothy wave surges rushing right through the stone arch channel!
      b.box(0, 0.8, 1.35, 3.25, 0.26, 2.25, 0xf8fafc);
      b.box(-0.45, 0.8, -1.65, 2.85, 0.24, 1.65, 0xe0f2fe);
      // Massive wave-carved pale fossil-coral limestone piers on west & east sides
      const coralPale = 0xe7e5e4;
      const coralSand = 0xd6c7a9;
      const coralDark = 0x9ca3af;
      // Left headland cliff pier
      b.box(-3.65, 0.62, -0.25, 3.15, 2.45, 4.45, coralDark);
      b.box(-3.45, 3.07, -0.25, 2.85, 1.85, 3.85, coralSand);
      // Right sea-stack pier
      b.box(3.55, 0.62, 0.15, 2.65, 2.35, 3.65, coralDark);
      b.box(3.35, 2.97, 0.15, 2.35, 1.75, 3.15, coralSand);
      // Dramatic curved natural coral-limestone arch vault spanning cleanly over the surf!
      b.box(-2.05, 3.85, -0.05, 1.55, 1.35, 2.65, coralPale);
      b.box(2.05, 3.75, 0.05, 1.45, 1.35, 2.55, coralPale);
      b.box(0, 4.55, 0, 4.45, 1.25, 2.45, coralPale); // Central stone bridge keystone
      b.box(0, 5.8, 0, 7.6, 0.45, 2.25, coralSand); // Flat weathered fossil-coral top deck
      // Windswept sea-grape greenery & golden sunbeam glow under the arch
      b.box(-3.65, 4.92, -0.65, 2.45, 0.72, 2.55, 0x15803d);
      b.box(3.45, 4.72, 0.15, 1.65, 0.62, 1.85, 0x16a34a);
      b.box(0, 2.35, -0.15, 1.65, 0.35, 0.35, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.65, opacity: 0.55 });
      return true;
    }

    case 'ai16maundaysbay': {
      // Mirror-calm turquoise Maundays Bay crescent & blinding-white coral sand
      b.box(0, 0, 2.15, 10.4, 0.95, 4.2, 0x06b6d4);
      b.box(0, 0.95, 2.25, 10.0, 0.16, 3.6, 0x67e8f9, { opacity: 0.74 });
      b.box(0, 0, -1.45, 10.4, 1.25, 4.8, 0xfefce8); // Snow-white sand crescent
      b.box(0, 1.25, -3.25, 10.2, 0.85, 1.25, 0x15803d); // Lush tropical garden backdrop
      // Iconic Greco-Moorish blinding-white beachfront villas with horseshoe arches & white cupolas!
      const white = 0xffffff;
      const alabaster = 0xf1f5f9;
      const cobalt = 0x1d4ed8;
      // Central grand domed pavilion
      b.box(0, 1.25, -1.45, 3.65, 2.45, 2.95, white);
      b.box(0, 3.7, -1.45, 3.85, 0.28, 3.15, alabaster); // Parapet frieze
      // Stepped gleaming white Moorish dome & golden finial
      b.box(0, 3.98, -1.45, 2.35, 0.65, 2.35, white);
      b.box(0, 4.63, -1.45, 1.6, 0.58, 1.6, alabaster);
      b.box(0, 5.21, -1.45, 0.85, 0.42, 0.85, white);
      b.box(0, 5.63, -1.45, 0.16, 0.52, 0.16, 0xfbbf24);
      // Flanking curved beach wings with twin smaller white cupolas!
      for (const sx of [-3.25, 3.25]) {
        b.box(sx, 1.25, -1.05, 2.65, 1.95, 2.35, white);
        b.box(sx, 3.2, -1.05, 1.65, 0.52, 1.65, alabaster);
        b.box(sx, 3.72, -1.05, 0.95, 0.42, 0.95, white);
        b.box(sx, 1.75, 0.15, 0.95, 1.15, 0.14, cobalt, { emissive: 0x2563eb, emissiveIntensity: 0.45 }); // Cobalt Moorish portal
      }
      // Central illuminated horseshoe archway opening onto the white sand
      b.box(0, 1.55, 0.05, 1.35, 1.65, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Crisp white beachfront umbrellas & tall graceful palms
      for (const ux of [-1.85, 1.85]) {
        b.box(ux, 1.25, 0.75, 0.12, 1.05, 0.12, 0xcbd5e1);
        b.box(ux, 2.25, 0.75, 1.05, 0.22, 1.05, white);
      }
      for (const [px, pz] of [[-4.55, -0.35], [4.55, -0.35]]) {
        b.box(px, 1.25, pz, 0.24, 2.65, 0.24, 0x92400e);
        b.box(px, 3.85, pz, 1.55, 0.42, 1.55, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇲🇸 MONTSERRAT (+8)
    // ==========================================
    case 'ms16bradesgov': {
      // Lush emerald hills of Brades — Montserrat's resilient northern de facto capital
      b.box(0, 0, 0, 10.0, 0.72, 8.6, 0x15803d);
      b.box(0, 0.72, 0.45, 8.6, 0.32, 6.8, 0xe7e5e4); // Civic plaza
      // Emerald-and-white Montserrat Government Headquarters with wide colonnaded portico
      const cream = 0xfefce8;
      const emerald = 0x16a34a;
      const deepGreen = 0x166534;
      b.box(0, 1.04, -0.65, 7.2, 2.75, 3.45, cream);
      b.box(0, 1.04, 1.25, 3.65, 2.45, 1.15, 0xf8fafc); // Projecting entrance portico
      for (const cx of [-1.45, -0.5, 0.5, 1.45]) {
        b.box(cx, 1.04, 1.82, 0.28, 2.45, 0.28, 0xd6d3d1); // Portico columns
      }
      // Illuminated civic chamber windows
      for (const wx of [-2.55, -1.75, 1.75, 2.55]) {
        b.box(wx, 1.85, 1.12, 0.52, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Signature Emerald-Isle pitched hipped roof & central clock gable
      b.box(0, 3.79, -0.65, 7.8, 0.42, 4.05, deepGreen);
      b.box(0, 4.21, -0.65, 6.2, 0.48, 2.85, emerald);
      b.box(0, 4.69, -0.65, 4.2, 0.4, 1.55, deepGreen);
      b.box(0, 3.49, 1.35, 2.15, 0.95, 0.45, cream); // Clock pediment
      b.box(0, 3.85, 1.6, 0.65, 0.65, 0.12, 0xfef9c3, { emissive: 0xfbbf24, emissiveIntensity: 0.75 });
      // Monumental Emerald Shamrock emblem sculpture on the Brades civic forecourt!
      b.box(2.75, 1.04, 2.65, 1.25, 0.45, 1.25, 0x94a3b8); // Pedestal
      b.box(2.75, 1.49, 2.65, 0.22, 0.75, 0.22, deepGreen); // Stem
      b.box(2.75, 2.45, 2.65, 0.65, 0.65, 0.26, emerald, { emissive: 0x16a34a, emissiveIntensity: 0.45 }); // Top leaf
      b.box(2.35, 2.0, 2.65, 0.62, 0.58, 0.26, emerald, { emissive: 0x16a34a, emissiveIntensity: 0.45 }); // Left leaf
      b.box(3.15, 2.0, 2.65, 0.62, 0.58, 0.26, emerald, { emissive: 0x16a34a, emissiveIntensity: 0.45 }); // Right leaf
      // Flagpole flying Montserrat's royal blue ensign
      b.box(-2.95, 1.04, 2.65, 0.16, 3.75, 0.16, 0xe2e8f0);
      b.box(-2.3, 4.2, 2.65, 1.2, 0.65, 0.12, 0x1e3a8a);
      b.box(-2.15, 4.35, 2.72, 0.35, 0.32, 0.08, 0x22c55e); // Emerald harp emblem
      return true;
    }

    case 'ms16garibaldihill': {
      // Dramatic contrast: emerald Garibaldi Hill safe-zone ridge overlooking the pale-grey Belham ash valley!
      // Lower ash delta & coastal sea on the south-east side
      b.box(1.95, 0, -0.45, 6.2, 0.75, 8.2, 0x9ca3af); // Hardened pale-grey volcanic ash delta
      b.box(3.55, 0.75, -2.55, 2.85, 0.22, 3.65, 0x0284c7); // Caribbean edge beyond Belham Valley
      // Half-buried tiny rooftop peeking out of the distant ash valley for unmistakable scale!
      b.box(2.65, 0.75, 1.25, 1.35, 0.55, 1.15, 0xd6d3d1);
      b.box(2.65, 1.3, 1.25, 1.55, 0.32, 1.35, 0xb91c1c);
      // Steep lush emerald ridge of Garibaldi Hill rising cleanly on the left!
      b.box(-2.45, 0, 0, 5.2, 1.65, 8.2, 0x166534);
      b.box(-2.65, 1.65, -0.15, 4.45, 1.45, 6.8, 0x15803d);
      b.box(-2.75, 3.1, -0.25, 3.65, 0.95, 5.4, 0x16a34a);
      // Timber volcanic-viewing pavilion & stone balustrade on Garibaldi Hill's crest!
      b.box(-2.25, 4.05, -0.25, 2.85, 0.28, 3.45, 0x78350f); // Viewing deck
      b.box(-0.92, 4.33, -0.25, 0.2, 0.75, 3.45, 0xd6d3d1); // East-facing overlook rail
      for (const [px, pz] of [[-3.4, -1.65], [-1.1, -1.65], [-3.4, 1.15], [-1.1, 1.15]]) {
        b.box(px, 4.33, pz, 0.22, 1.85, 0.22, 0x92400e); // Timber pavilion posts
      }
      b.box(-2.25, 6.18, -0.25, 3.15, 0.38, 3.85, 0xb45309); // Shaded roof
      b.box(-2.25, 6.56, -0.25, 2.05, 0.35, 2.55, 0xd97706);
      // Mounted brass spotting telescope aimed across Belham Valley toward Soufrière Hills!
      b.box(-1.25, 4.33, 0.15, 0.18, 1.05, 0.18, 0x334155);
      b.box(-0.95, 5.38, 0.15, 0.95, 0.26, 0.26, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Distant smoking mini-peak of Soufrière Hills rising at back corner
      b.box(3.35, 0.75, 2.75, 2.65, 1.65, 2.45, 0x57534e);
      b.box(3.35, 2.4, 2.75, 1.55, 1.15, 1.45, 0x78716c);
      b.box(3.35, 3.65, 2.75, 1.15, 0.85, 1.15, 0xe2e8f0, { opacity: 0.75 }); // Steam plume
      return true;
    }

    case 'ms16airstudios': {
      // Lush green Montserrat rainforest hillside cradling Sir George Martin's legendary AIR Studios!
      b.box(0, 0, 0, 10.0, 0.95, 8.6, 0x166534);
      b.box(-0.85, 0.95, -0.75, 7.6, 0.85, 5.8, 0x15803d);
      // Iconic weathered tropical concrete-and-cedar recording studio complex (post-Hugo atmospheric shell)
      const concrete = 0x94a3b8;
      const weathered = 0x64748b;
      b.box(-1.25, 1.8, -1.25, 5.45, 2.35, 3.25, concrete);
      b.box(-1.25, 4.15, -1.25, 5.85, 0.35, 3.65, weathered); // Broad overhanging tropical eaves
      // Dramatic warm golden glow from the legendary Studio A Control Room mixing window!
      b.box(-1.25, 2.45, 0.42, 3.15, 1.05, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Iconic vine-draped emerald creepers climbing across the weathered studio walls & roofline
      b.box(-3.75, 2.15, -0.45, 0.65, 2.15, 1.65, 0x22c55e);
      b.box(1.15, 2.65, -0.15, 0.75, 1.65, 1.25, 0x16a34a);
      b.box(-2.45, 4.5, -1.55, 2.25, 0.45, 1.35, 0x15803d);
      // Famous rock-star cliffside swimming pool deck in front of the studio!
      b.box(1.35, 0.95, 2.15, 4.85, 0.85, 2.85, 0xd6d3d1); // Sun terrace
      b.box(1.35, 1.65, 2.15, 3.65, 0.25, 1.85, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 }); // Pool water
      // Commemorative giant vinyl-record & gold-disc monument honoring rock history!
      b.box(-3.15, 1.8, 2.35, 1.35, 0.55, 1.35, 0x475569); // Stone plinth
      b.box(-3.15, 2.35, 2.35, 1.45, 1.45, 0.24, 0x0f172a); // Vinyl disc
      b.box(-3.15, 2.8, 2.42, 0.55, 0.55, 0.28, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 }); // Gold label
      // Rainforest palms & banana fronds framing the mountain studio
      for (const [px, pz] of [[3.75, -2.55], [-4.15, -2.65]]) {
        b.box(px, 0.95, pz, 0.26, 2.75, 0.26, 0x78350f);
        b.box(px, 3.65, pz, 1.75, 0.45, 1.75, 0x22c55e);
      }
      return true;
    }

    case 'ms16culturalcentre': {
      // Sunlit Little Bay civic plaza & festival amphitheater grounds
      b.box(0, 0, 0, 10.2, 0.65, 8.6, 0x15803d);
      b.box(0, 0.65, 0.35, 9.0, 0.32, 7.0, 0xe7e5e4);
      // Grand curved coral-cream Sir George Martin Auditorium!
      const cream = 0xfef3c7;
      const terracotta = 0xc2410c;
      const trim = 0xf8fafc;
      b.box(0, 0.97, -0.55, 6.8, 2.85, 4.45, cream);
      b.box(0, 0.97, 1.85, 5.2, 2.15, 1.25, trim); // Curved arched entrance loggia
      // Five illuminated grand entrance arches along the festival plaza
      for (const ax of [-1.8, -0.9, 0.0, 0.9, 1.8]) {
        b.box(ax, 1.25, 2.5, 0.55, 1.35, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Distinctive vaulted terracotta-and-emerald concert hall roof & acoustic lantern dome!
      b.box(0, 3.82, -0.55, 7.4, 0.42, 4.95, terracotta);
      b.box(0, 4.24, -0.55, 5.6, 0.55, 3.65, 0xea580c);
      b.box(0, 4.79, -0.55, 3.45, 0.65, 2.45, 0x16a34a); // Emerald acoustic cupola
      b.box(0, 5.44, -0.55, 1.85, 0.42, 1.45, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      // Flanking curved staircase wings & outdoor festival banners
      for (const sx of [-3.75, 3.75]) {
        b.box(sx, 0.97, 0.55, 1.05, 1.95, 2.45, trim);
        b.box(sx, 2.92, 0.55, 1.25, 0.32, 2.65, terracotta);
        b.box(sx, 0.97, 2.85, 0.14, 2.45, 0.14, 0x94a3b8); // Banner pole
        b.box(sx, 2.55, 2.85, 0.55, 0.85, 0.12, 0x16a34a); // Green festival pennant
      }
      return true;
    }

    case 'ms16carrsbay': {
      // Crystal turquoise Caribbean water contrasting dramatically with glistening volcanic BLACK sand!
      b.box(0, 0, 1.85, 10.6, 1.15, 4.8, 0x0284c7);
      b.box(0, 1.15, 1.95, 10.2, 0.16, 4.2, 0x38bdf8, { opacity: 0.78 });
      // Bright white foaming surf line lapping the charcoal shore
      b.box(0, 1.32, 0.05, 9.4, 0.18, 0.55, 0xf8fafc);
      // Iconic glistening charcoal-black volcanic basalt sand crescent of Carr's Bay!
      b.box(0, 0, -1.85, 10.6, 1.48, 4.4, 0x1e293b);
      b.box(0, 1.48, -1.65, 10.0, 0.24, 3.5, 0x334155); // Shimmering mineral sand surface
      b.box(0, 1.72, -3.25, 10.2, 1.85, 1.75, 0x15803d); // Lush northern volcanic coastal ridge
      b.box(3.75, 1.72, -1.45, 2.25, 1.45, 2.55, 0x475569); // Volcanic rock headland on east flank
      b.box(3.75, 3.17, -1.45, 2.05, 0.55, 2.35, 0x16a34a);
      // Stone-and-timber coastal jetty extending from the left headland
      b.box(-3.45, 1.32, 1.45, 1.45, 0.42, 3.65, 0x64748b);
      b.box(-3.45, 1.74, 3.1, 0.24, 0.95, 0.24, 0xf8fafc);
      // Colorful traditional Montserrat wooden fishing boats pulled onto the black sand!
      b.box(0.55, 1.72, -1.15, 2.15, 0.45, 0.92, 0xdc2626); // Red boat
      b.box(0.55, 2.12, -1.15, 1.65, 0.16, 0.68, 0xf8fafc);
      b.box(2.55, 1.72, -0.55, 1.95, 0.45, 0.85, 0x16a34a); // Emerald boat
      b.box(2.55, 2.12, -0.55, 1.45, 0.16, 0.62, 0xfef08a);
      // Three tall leaning coconut palms silhouetted against the dark volcanic beach
      for (const [px, pz] of [[-2.15, -2.15], [1.75, -2.45], [-4.15, -2.05]]) {
        b.box(px, 1.72, pz, 0.26, 2.85, 0.26, 0x78350f);
        b.box(px + 0.18, 4.48, pz + 0.22, 1.85, 0.4, 1.85, 0x22c55e);
      }
      // Wooden beachfront picnic gazebo
      b.box(-1.65, 1.72, -1.65, 1.65, 1.35, 1.45, 0x92400e);
      b.box(-1.65, 3.07, -1.65, 1.95, 0.38, 1.75, 0xb45309);
      return true;
    }

    case 'ms16plymouthclock': {
      // Deep hardened pale-grey volcanic tephra & pyroclastic ash dunes burying downtown Plymouth!
      const ashLight = 0xa8a29e;
      const ashMid = 0x78716c;
      const ashDark = 0x57534e;
      b.box(0, 0, 0, 10.0, 1.15, 8.6, ashDark);
      b.box(-1.25, 1.15, 0.45, 6.8, 0.65, 6.4, ashMid);
      b.box(1.85, 1.15, -0.85, 5.4, 0.95, 5.2, ashLight); // Drifted ash ridge
      // Poignant 1924 Plymouth War Memorial & Ash-Buried Georgian Stone Clock Tower!
      const stone = 0xd6d3d1;
      const cream = 0xe7e5e4;
      b.box(-0.45, 1.8, -0.25, 2.55, 3.65, 2.55, stone); // Upper half of stone clock tower emerging from ash
      b.box(-0.45, 5.45, -0.25, 2.85, 0.35, 2.85, cream); // Moulded cornice
      // Frozen glowing golden clock dials on all four faces!
      b.box(-0.45, 4.15, 1.06, 1.15, 1.15, 0.14, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(-0.45, 4.15, -1.56, 1.15, 1.15, 0.14, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(0.86, 4.15, -0.25, 0.14, 1.15, 1.15, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(-1.76, 4.15, -0.25, 0.14, 1.15, 1.15, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Tapered memorial spire & cross rising into the quiet sky
      b.box(-0.45, 5.8, -0.25, 1.95, 1.35, 1.95, cream);
      b.box(-0.45, 7.15, -0.25, 1.15, 1.05, 1.15, stone);
      b.box(-0.45, 8.2, -0.25, 0.45, 0.75, 0.45, 0x94a3b8);
      // Half-buried Georgian colonial arcade storefronts & coral roof emerging from meters of ash!
      b.box(2.75, 1.8, 1.35, 2.75, 1.45, 2.15, cream);
      b.box(2.75, 3.25, 1.35, 3.05, 0.38, 2.45, 0x991b1b); // Ash-dusted crimson tin roof
      b.box(2.15, 2.15, 2.45, 0.62, 0.85, 0.14, 0x1e293b); // Empty buried arch
      b.box(3.25, 2.15, 2.45, 0.62, 0.85, 0.14, 0x1e293b);
      // Lone hardy green fern reclaiming a crack in the silent volcanic ash
      b.box(-3.35, 1.8, 2.15, 0.95, 0.75, 0.95, 0x16a34a);
      return true;
    }

    case 'ms16brambleairport': {
      // Crashing windward Atlantic Ocean at Trant's Bay meeting the 1997 pyroclastic ash delta!
      b.box(0, 0, -2.55, 10.4, 0.95, 3.4, 0x1e3a8a);
      b.box(0, 0.95, -2.45, 10.0, 0.18, 2.8, 0x0284c7, { opacity: 0.78 });
      b.box(0, 1.13, -1.25, 9.6, 0.22, 0.55, 0xf8fafc); // Atlantic surf line
      // Sweeping dark charcoal-and-grey pyroclastic ash plain engulfing the historic runway!
      b.box(0, 0, 1.65, 10.4, 1.48, 5.4, 0x44403c);
      b.box(0, 1.48, 1.75, 9.8, 0.45, 4.6, 0x78716c);
      // Faint cracked remnant of W.H. Bramble Airport's asphalt runway peeking through the ash
      b.box(0.45, 1.93, 0.75, 8.6, 0.14, 1.65, 0x334155);
      for (const rx of [-2.4, -0.4, 1.6, 3.6]) {
        b.box(rx, 2.07, 0.75, 0.85, 0.06, 0.18, 0xd6d3d1); // Faded runway stripe
      }
      // Iconic half-buried white-and-ochre W.H. Bramble Control Tower & Terminal Shell!
      b.box(-2.35, 1.93, 2.75, 4.05, 1.45, 2.15, 0xe7e5e4); // Half-submerged terminal upper story
      b.box(-2.35, 3.38, 2.75, 4.35, 0.35, 2.45, 0xb45309); // Weathered ochre terminal roof
      // Stark square air-traffic control tower rising dramatically out of the volcanic ash!
      b.box(-0.95, 3.38, 2.65, 1.55, 2.35, 1.55, 0xf8fafc);
      b.box(-0.95, 5.73, 2.65, 1.95, 0.92, 1.95, 0x334155); // Empty dark cab window frames
      b.box(-0.95, 6.65, 2.65, 2.15, 0.28, 2.15, 0x94a3b8); // Concrete roof slab
      b.box(-0.95, 6.93, 2.65, 0.16, 1.05, 0.16, 0x64748b); // Bent radio mast
      // Half-buried aircraft hangar shell & volcanic surge boulders carried down in 1997
      b.box(2.75, 1.93, 2.95, 2.65, 1.15, 1.75, 0xa8a29e);
      b.box(2.75, 3.08, 2.95, 2.85, 0.35, 1.95, 0x57534e);
      b.box(3.95, 1.93, 1.65, 1.15, 0.78, 1.05, 0x44403c);
      return true;
    }

    case 'ms16olvestonhouse': {
      // Flowering Olveston hillside & Montserrat National Trust Botanical Gardens!
      b.box(0, 0, 0, 10.0, 0.75, 8.6, 0x15803d);
      b.box(0, 0.75, 0.25, 8.8, 0.32, 7.2, 0x16a34a);
      // Historic Olveston Plantation House (Sir George Martin's Montserrat residence): stone base + white timber + crimson roof!
      b.box(-0.25, 1.07, -0.55, 5.85, 1.15, 4.15, 0x78716c); // Raised cut-stone foundation
      b.box(-0.25, 2.22, -0.55, 5.25, 1.85, 3.45, 0xfefce8); // Upper whitewashed timber house
      // Wrap-around breezy gingerbread veranda & wooden railings!
      b.box(-0.25, 2.22, 1.52, 5.85, 0.22, 1.15, 0x92400e); // Front veranda floor
      for (const px of [-2.85, -1.55, -0.25, 1.05, 2.35]) {
        b.box(px, 2.44, 1.98, 0.18, 1.65, 0.18, 0xf8fafc); // Veranda posts
      }
      b.box(-0.25, 2.75, 1.98, 5.75, 0.14, 0.14, 0xf8fafc); // Gingerbread rail
      // Warm sunlit French shutters & doors
      for (const wx of [-1.75, -0.25, 1.25]) {
        b.box(wx, 2.75, 1.22, 0.65, 1.05, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Classic steeply pitched crimson Caribbean hip roof
      b.box(-0.25, 4.07, -0.45, 6.45, 0.42, 4.95, 0xb91c1c);
      b.box(-0.25, 4.49, -0.45, 4.85, 0.48, 3.45, 0xdc2626);
      b.box(-0.25, 4.97, -0.45, 3.05, 0.42, 1.85, 0xb91c1c);
      // Stone entry steps & colorful Montserrat National Trust hibiscus & orchid beds!
      b.box(-0.25, 1.07, 2.45, 1.85, 1.15, 1.15, 0xd6d3d1);
      b.box(-3.45, 1.07, 1.85, 1.45, 0.65, 1.45, 0xe11d48); // Crimson hibiscus & heliconia
      b.box(3.35, 1.07, 1.65, 1.35, 0.65, 1.35, 0xa855f7); // Endemic Montserrat orchids
      // Flowering fiery-orange flamboyant tree shading the hillside garden
      b.box(3.65, 1.07, -1.85, 0.32, 2.45, 0.32, 0x78350f);
      b.box(3.65, 3.45, -1.85, 2.15, 0.65, 2.15, 0xf97316);
      b.box(3.65, 3.95, -1.85, 1.45, 0.45, 1.45, 0xef4444);
      return true;
    }

    // ==========================================
    // 🇵🇲 SAINT PIERRE AND MIQUELON (+8)
    // ==========================================
    case 'pm16cathedral': {
      // Cobblestone cathedral square of downtown Saint-Pierre
      b.box(0, 0, 0, 9.6, 0.65, 8.8, 0x64748b);
      b.box(0, 0.65, 0.45, 8.4, 0.32, 7.6, 0xd6d3d1);
      b.box(0, 0.97, 3.45, 3.85, 0.35, 1.15, 0xe7e5e4); // Grand granite steps
      // 1907 Basque-French sandstone & concrete nave of Cathédrale Saint-Pierre!
      const stone = 0xe7e5e4;
      const trim = 0xcbd5e1;
      const slate = 0x334155;
      b.box(0, 0.97, -0.55, 5.25, 3.35, 5.85, stone);
      // Side aisles & buttresses
      b.box(-3.15, 0.97, -0.75, 1.15, 2.15, 4.65, trim);
      b.box(3.15, 0.97, -0.75, 1.15, 2.15, 4.65, trim);
      // Steep North Atlantic slate roof over main nave
      b.box(0, 4.32, -0.55, 5.65, 0.48, 6.15, slate);
      b.box(0, 4.8, -0.55, 3.85, 0.55, 5.85, 0x475569);
      b.box(0, 5.35, -0.55, 1.95, 0.52, 5.55, slate);
      // Soaring 33 m central Basque-influenced facade bell tower!
      b.box(0, 0.97, 2.35, 2.45, 6.45, 2.15, stone);
      b.box(0, 1.0, 3.45, 1.15, 1.65, 0.18, 0x78350f); // Arched main portal
      // Luminous Charles de Gaulle stained-glass rose window & nave glass!
      b.box(0, 3.65, 3.46, 1.15, 1.15, 0.14, 0x38bdf8, { emissive: 0x2563eb, emissiveIntensity: 0.85 });
      for (const wz of [-2.25, -0.85, 0.55]) {
        b.box(2.68, 2.45, wz, 0.14, 1.25, 0.52, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
        b.box(-2.68, 2.45, wz, 0.14, 1.25, 0.52, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Belfry chamber, pyramidal slate spire & oxidized-copper cross
      b.box(0, 7.42, 2.35, 2.75, 0.32, 2.45, trim);
      b.box(0, 7.74, 2.35, 1.95, 1.35, 1.85, slate);
      b.box(0, 9.09, 2.35, 1.15, 1.05, 1.15, 0x475569);
      b.box(0, 10.14, 2.35, 0.2, 1.15, 0.2, 0x14b8a6); // Verdigris copper cross
      b.box(0, 10.9, 2.35, 0.72, 0.2, 0.2, 0x14b8a6);
      return true;
    }

    case 'pm16fronton': {
      // Place du Général de Gaulle / Fronton Zazpiak Bat Basque Pelota Square!
      b.box(0, 0, 0, 10.4, 0.95, 8.8, 0x475569);
      // Iconic painted slate-blue Basque pelota playing court floor (cancha)
      b.box(0, 0.95, 0.85, 7.8, 0.24, 6.2, 0x1d4ed8);
      b.box(0, 1.2, 0.85, 7.4, 0.06, 0.18, 0xf8fafc); // Service court line
      b.box(0, 1.2, 2.85, 7.4, 0.06, 0.18, 0xf8fafc);
      // Soaring 1906 Fronton Zazpiak Bat curved white-and-terracotta-red Basque pelota wall!
      b.box(0, 0.95, -2.55, 7.8, 5.35, 1.25, 0xf8fafc); // Main white fronton wall
      b.box(0, 6.3, -2.55, 6.4, 0.85, 1.25, 0xf8fafc); // Stepped curved crown
      b.box(0, 7.15, -2.55, 4.4, 0.55, 1.25, 0xdc2626); // Crimson Basque crest rim
      b.box(0, 0.95, -1.88, 7.8, 0.95, 0.16, 0xdc2626); // Red lower foul-line band (chapa)
      // Side return buttresses framing the pelota wall
      b.box(-3.95, 0.95, -1.95, 0.65, 4.95, 1.75, 0xe2e8f0);
      b.box(3.95, 0.95, -1.95, 0.65, 4.95, 1.75, 0xe2e8f0);
      // Iconic Basque Ikurriña cross emblem (red field, green saltire, white cross) right on the wall!
      b.box(0, 4.75, -1.88, 2.25, 1.35, 0.14, 0xdc2626);
      b.box(0, 4.75, -1.82, 2.25, 0.28, 0.12, 0xf8fafc); // White horizontal cross
      b.box(0, 4.75, -1.82, 0.28, 1.35, 0.12, 0xf8fafc); // White vertical cross
      b.box(-0.65, 5.08, -1.82, 0.42, 0.32, 0.12, 0x16a34a); // Green Basque saltire accents
      b.box(0.65, 5.08, -1.82, 0.42, 0.32, 0.12, 0x16a34a);
      b.box(-0.65, 4.42, -1.82, 0.42, 0.32, 0.12, 0x16a34a);
      b.box(0.65, 4.42, -1.82, 0.42, 0.32, 0.12, 0x16a34a);
      // Wooden Fête Basque festival bleachers & Saint-Pierre clapboard clubhouse flanking the court
      for (const bx of [-4.45, 4.45]) {
        b.box(bx, 0.95, 1.15, 1.15, 0.95, 4.95, 0x92400e);
        b.box(bx, 1.9, 1.15, 0.65, 0.65, 4.95, 0xb45309);
      }
      b.box(-4.25, 0.95, -3.55, 1.85, 2.25, 1.55, 0xfacc15); // Yellow Basque club chalet
      b.box(-4.25, 3.2, -3.55, 2.05, 0.45, 1.75, 0xdc2626);
      b.box(4.25, 0.95, -3.55, 1.85, 2.25, 1.55, 0x38bdf8); // Blue harbor townhouse
      b.box(4.25, 3.2, -3.55, 2.05, 0.45, 1.75, 0x334155);
      // Two pelota players mid-rally in white Basque shirts & red sashes!
      b.box(-1.15, 1.19, 0.85, 0.45, 1.15, 0.38, 0xf8fafc);
      b.box(-1.15, 1.65, 0.85, 0.48, 0.22, 0.42, 0xdc2626);
      b.box(1.35, 1.19, 1.95, 0.45, 1.15, 0.38, 0xf8fafc);
      b.box(1.35, 1.65, 1.95, 0.48, 0.22, 0.42, 0x16a34a);
      return true;
    }

    case 'pm16galantry': {
      // Cold foaming North Atlantic swells crashing against dark basalt headland of Pointe de Galantry!
      b.box(0, 0, 2.25, 10.2, 0.62, 4.2, 0x1e3a8a);
      b.box(0, 0.62, 2.35, 9.8, 0.18, 3.6, 0x0284c7, { opacity: 0.78 });
      b.box(0, 0.8, 0.85, 9.2, 0.24, 0.62, 0xf8fafc); // Crashing Atlantic sea spray
      // Rugged sub-Arctic dark granite & mossy headland cliff
      b.box(0, 0, -1.45, 10.2, 1.65, 5.2, 0x334155);
      b.box(0, 1.65, -1.65, 9.4, 0.75, 4.4, 0x475569);
      b.box(0, 2.4, -1.75, 8.8, 0.42, 3.8, 0x3f6212); // Mossy windswept sub-Arctic heath
      // Bold Red-and-White Tête de Galantry Lighthouse Tower!
      b.box(-1.65, 2.82, -1.45, 2.35, 0.55, 2.35, 0xe2e8f0);
      b.box(-1.65, 3.37, -1.45, 1.85, 1.85, 1.85, 0xf8fafc); // White lower tier
      b.box(-1.65, 5.22, -1.45, 1.68, 1.45, 1.68, 0xdc2626); // Bold red middle band
      b.box(-1.65, 6.67, -1.45, 1.52, 1.15, 1.52, 0xf8fafc); // White upper tier
      b.box(-1.65, 7.82, -1.45, 2.05, 0.28, 2.05, 0xdc2626); // Red gallery deck
      b.box(-1.65, 8.1, -1.45, 1.25, 0.95, 1.25, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.2 }); // Intense fog-piercing Fresnel lamp
      b.box(-1.65, 9.05, -1.45, 1.45, 0.48, 1.45, 0xdc2626); // Crimson dome
      // Iconic white-and-red Galantry Foghorn Station hall & acoustic horn trumpets!
      b.box(1.95, 2.82, -1.55, 3.35, 1.75, 2.35, 0xf8fafc);
      b.box(1.95, 4.57, -1.55, 3.65, 0.45, 2.65, 0xb91c1c);
      b.box(1.95, 5.02, -1.55, 2.45, 0.38, 1.65, 0xdc2626);
      // Twin seaward foghorn acoustic bells protruding from the station gable
      b.box(1.35, 3.75, -0.25, 0.45, 0.45, 0.72, 0x334155);
      b.box(2.55, 3.75, -0.25, 0.45, 0.45, 0.72, 0x334155);
      // Stunted wind-sculpted sub-Arctic spruce krummholz
      b.box(-3.85, 2.82, -2.35, 1.15, 0.85, 1.05, 0x166534);
      return true;
    }

    case 'pm16capblanc': {
      // Windswept northwestern tundra headland of Miquelon & turquoise North Atlantic surf
      b.box(0, 0, 2.35, 10.4, 0.95, 4.0, 0x0369a1);
      b.box(0, 0.95, 2.45, 10.0, 0.18, 3.4, 0x38bdf8, { opacity: 0.76 });
      b.box(0, 0, -1.25, 10.4, 1.65, 5.4, 0x64748b); // Coastal shingle & granite bluff
      b.box(0, 1.65, -1.35, 9.6, 0.52, 4.6, 0x4d7c0f); // Golden-green sub-Arctic tundra heath
      // Listed Monument Historique: 1883 Cast-Iron Phare du Cap Blanc!
      // Tapered crisp white cast-iron tower with its unmistakable bold crimson upper collar & black lantern!
      b.box(-1.55, 2.17, -1.15, 2.55, 0.55, 2.55, 0x475569); // Stone octagonal plinth
      b.box(-1.55, 2.72, -1.15, 2.05, 2.35, 2.05, 0xf8fafc); // White cast-iron lower shaft
      b.box(-1.55, 5.07, -1.15, 1.72, 1.85, 1.72, 0xf8fafc); // Tapered upper white shaft
      b.box(-1.55, 6.92, -1.15, 1.78, 1.15, 1.78, 0xdc2626); // Iconic crimson upper collar
      b.box(-1.55, 8.07, -1.15, 2.25, 0.28, 2.25, 0x1e293b); // Black cast-iron gallery
      b.box(-1.55, 8.35, -1.15, 1.25, 0.95, 1.25, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.15 }); // Glowing lens
      b.box(-1.55, 9.3, -1.15, 1.45, 0.52, 1.45, 0x0f172a); // Black hemispherical cupola
      // Steep-roofed French maritime keeper's cottage, fog-oil shed & white picket fence
      b.box(2.15, 2.17, -1.35, 3.35, 1.85, 2.45, 0xf8fafc);
      b.box(2.15, 4.02, -1.35, 3.65, 0.55, 2.75, 0x334155); // Steep slate roof
      b.box(2.15, 4.57, -1.35, 2.45, 0.52, 1.65, 0x475569);
      b.box(1.45, 2.85, -0.08, 0.55, 0.65, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(2.75, 2.85, -0.08, 0.55, 0.65, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(-3.85, 2.17, -1.65, 1.55, 1.35, 1.45, 0xf8fafc); // Oil storehouse
      b.box(-3.85, 3.52, -1.65, 1.75, 0.38, 1.65, 0xb91c1c);
      b.box(2.15, 2.17, 0.65, 3.85, 0.45, 0.16, 0xf8fafc); // White keeper's picket fence
      return true;
    }

    case 'pm16marinschurch': {
      // Historic cobbled cod-drying 'grève' & cold sparkling harbor channel of Île aux Marins!
      b.box(0, 0, 2.35, 10.4, 0.95, 4.0, 0x0284c7);
      b.box(0, 0.95, 2.45, 10.0, 0.16, 3.4, 0x38bdf8, { opacity: 0.76 });
      b.box(0, 0, -1.25, 10.4, 1.25, 5.4, 0x94a3b8); // Cobblestone grève shingle beach
      b.box(0, 1.25, -1.65, 9.2, 0.32, 4.0, 0x4d7c0f); // Green island turf around chapel
      // Iconic 1874 bright-white timber clapboard Chapel of Notre-Dame-des-Marins!
      const white = 0xf8fafc;
      const slate = 0x334155;
      const crimson = 0xdc2626;
      b.box(-0.65, 1.57, -1.45, 4.65, 2.55, 3.35, white);
      b.box(-0.65, 4.12, -1.45, 5.05, 0.48, 3.75, slate);
      b.box(-0.65, 4.6, -1.45, 4.65, 0.55, 2.45, 0x475569);
      b.box(-0.65, 5.15, -1.45, 4.45, 0.45, 1.25, slate);
      // Graceful front wooden steeple with crimson trim & maritime cross
      b.box(-0.65, 1.57, 0.35, 1.65, 5.25, 1.45, white);
      b.box(-0.65, 1.57, 1.1, 0.85, 1.35, 0.14, crimson); // Iconic red chapel door
      b.box(-0.65, 6.82, 0.35, 1.85, 0.35, 1.65, crimson); // Crimson belfry cornice
      b.box(-0.65, 7.17, 0.35, 1.2, 1.25, 1.1, slate); // Tapered spire
      b.box(-0.65, 8.42, 0.35, 0.18, 0.95, 0.18, 0xfbbf24);
      // Warm glowing fishermen's chapel nave windows
      for (const wx of [-2.15, -0.65, 0.85]) {
        b.box(wx, 2.45, -3.15, 0.48, 0.92, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Historic fishermen's timber 'saline' salt-shed beside the churchyard
      b.box(3.25, 1.57, -1.95, 2.15, 1.45, 1.75, 0xb91c1c);
      b.box(3.25, 3.02, -1.95, 2.35, 0.42, 1.95, 0x334155);
      // Classic yellow-and-green weathered wooden dory fishing boat resting on the pebble grève!
      b.box(3.05, 1.25, 0.55, 1.05, 0.48, 2.25, 0xfacc15);
      b.box(3.05, 1.68, 0.55, 0.78, 0.16, 1.65, 0x16a34a);
      // Wooden salt-cod drying rack ('vigneau') beside the shore
      b.box(-3.65, 1.25, 0.55, 1.65, 0.75, 1.15, 0x78350f);
      b.box(-3.65, 2.0, 0.55, 1.85, 0.16, 1.35, 0xe7e5e4);
      return true;
    }

    case 'pm16shipwreck': {
      // Cold deep North Atlantic waves crashing over dark coastal granite boulders of Île aux Marins!
      b.box(0, 0, 0, 10.4, 0.98, 8.8, 0x1e3a8a);
      b.box(0, 0.98, 0, 10.0, 0.18, 8.2, 0x0284c7, { opacity: 0.78 });
      // Dark rocky reef shoal & windswept coastal granite headland behind the wreck
      b.box(-0.45, 0.98, -2.05, 9.2, 0.95, 4.05, 0x475569);
      b.box(-1.85, 1.93, -3.15, 5.85, 1.15, 1.75, 0x3f6212); // Mossy shoreline bluff
      b.box(0.45, 0.98, 0.65, 7.6, 0.55, 2.65, 0x334155);
      b.box(0.25, 1.18, 2.25, 7.8, 0.24, 0.68, 0xf8fafc); // Crashing cold surf foam
      // Iconic rusted iron skeleton of the 1971 freighter TRANSPACIFIC!
      const rustDark = 0x7c2d12;
      const rustMid = 0x9a3412;
      const rustBright = 0xc2410c;
      // Dramatic soaring tilted iron freighter bow on the left!
      b.box(-2.85, 1.53, 0.15, 2.95, 2.55, 2.25, rustMid);
      b.box(-3.75, 2.15, 0.15, 1.75, 2.45, 1.55, rustBright); // Prow flaring upward
      b.box(-4.25, 2.95, 0.15, 0.95, 1.85, 0.85, rustDark); // Sharp iron stempost
      b.box(-2.65, 4.08, 0.15, 2.25, 0.28, 1.95, 0x44403c); // Weathered forecastle deck
      // Skeletal ribbed steel cargo hull frames stretching eastward across the granite reef!
      b.box(0.85, 1.53, 0.15, 5.15, 0.75, 2.35, rustDark); // Lower iron keel & hull bottom
      for (const rx of [-0.95, -0.15, 0.65, 1.45, 2.25, 3.05]) {
        b.box(rx, 2.28, -0.92, 0.28, 2.05, 0.26, rustBright); // Port iron ribs
        b.box(rx, 2.28, 1.22, 0.28, 1.75, 0.26, rustMid); // Starboard broken ribs
      }
      // Broken rusted winch post & tilted mast stub amidst the cargo hold
      b.box(-1.65, 4.36, 0.15, 0.26, 1.65, 0.26, rustDark);
      b.box(0.45, 2.28, 0.15, 0.95, 0.95, 0.95, 0x57534e); // Rusted engine block
      // Perched white seabirds watching from the iron ribs
      b.box(-3.85, 4.7, 0.15, 0.35, 0.28, 0.25, 0xf8fafc);
      b.box(1.45, 4.33, -0.92, 0.32, 0.26, 0.25, 0xf8fafc);
      return true;
    }

    case 'pm16miquelonvillage': {
      // Shingle harbor spit & misty North Atlantic bay of Miquelon Village
      b.box(0, 0, 2.25, 10.4, 0.95, 4.0, 0x0369a1);
      b.box(0, 0.95, 2.35, 10.0, 0.16, 3.4, 0x38bdf8, { opacity: 0.76 });
      b.box(0, 0, -1.35, 10.4, 1.28, 5.4, 0x94a3b8); // Village gravel spit
      b.box(0, 1.28, -1.75, 9.6, 0.28, 4.4, 0x4d7c0f); // Sub-Arctic meadow
      b.box(1.55, 1.56, -3.35, 6.8, 1.25, 1.35, 0x3f6212); // Misty Morne hillside behind village
      // 1865 Wooden Church of Notre-Dame-des-Ardilliers (oldest wooden church in the archipelago!)
      const white = 0xf8fafc;
      const slate = 0x334155;
      b.box(-1.85, 1.56, -1.45, 3.75, 2.55, 2.95, white);
      b.box(-1.85, 4.11, -1.45, 4.05, 0.45, 3.25, slate);
      b.box(-1.85, 4.56, -1.45, 3.65, 0.52, 2.05, 0x475569);
      // Iconic twin-tier white timber spire rising above Miquelon!
      b.box(-1.85, 1.56, 0.05, 1.45, 4.55, 1.25, white);
      b.box(-1.85, 6.11, 0.05, 1.15, 1.15, 1.05, 0xe2e8f0);
      b.box(-1.85, 7.26, 0.05, 0.78, 1.15, 0.78, slate);
      b.box(-1.85, 8.41, 0.05, 0.16, 0.75, 0.16, 0xfbbf24);
      // Row of iconic pastel Acadian-French clapboard fishermen's houses (saffron, sky-blue & coral)!
      const houses: [number, number, number, number][] = [
        [1.45, -1.25, 0xfacc15, 0x334155], // Saffron yellow clapboard
        [3.65, -1.15, 0x38bdf8, 0xb91c1c], // Sky-blue clapboard
        [-4.15, -1.35, 0xfb7185, 0x334155], // Coral-rose cottage
      ];
      for (const [hx, hz, wall, roof] of houses) {
        b.box(hx, 1.56, hz, 1.85, 1.65, 1.85, wall);
        b.box(hx, 3.21, hz, 2.05, 0.45, 2.05, roof);
        b.box(hx, 3.66, hz, 1.25, 0.4, 1.25, roof);
        b.box(hx, 2.25, hz + 0.94, 0.45, 0.52, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Harbor stone breakwater & moored cod-fishing trawler
      b.box(2.55, 1.12, 1.45, 3.75, 0.52, 0.82, 0x64748b);
      b.box(-0.85, 1.12, 2.35, 2.15, 0.52, 0.92, 0xdc2626);
      b.box(-1.25, 1.64, 2.35, 0.78, 0.65, 0.68, white); // Wheelhouse
      return true;
    }

    case 'pm16grandcolombier': {
      // Sparkling cold sub-Arctic channel north of Saint-Pierre!
      b.box(0, 0, 0, 10.4, 0.58, 8.8, 0x0369a1);
      b.box(0, 0.58, 0, 10.0, 0.16, 8.2, 0x38bdf8, { opacity: 0.76 });
      // White surf ring encircling the steep uninhabited granite sea-stack of Grand Colombier!
      b.box(0, 0.74, -0.25, 7.6, 0.18, 6.2, 0xf8fafc);
      // Dramatic 150 m steep stepped granite pyramid draped in vivid emerald seabird-burrow grass!
      const granite = 0x475569;
      const cliffDark = 0x334155;
      const mossGreen = 0x15803d;
      const brightGrass = 0x22c55e;
      b.box(0, 0.74, -0.25, 6.6, 1.35, 5.2, cliffDark);
      b.box(0, 2.09, -0.35, 5.45, 1.45, 4.25, granite);
      b.box(0, 3.54, -0.4, 4.25, 1.35, 3.35, mossGreen);
      b.box(0, 4.89, -0.45, 2.95, 1.25, 2.35, brightGrass);
      b.box(0, 6.14, -0.45, 1.75, 0.95, 1.45, mossGreen);
      b.box(0, 7.09, -0.45, 0.85, 0.55, 0.75, brightGrass); // Iconic pyramidal peak
      // Pale sea-cliff nesting ledges dotted with iconic black-and-white Atlantic PUFFINS with bright orange beaks!
      const puffins: [number, number, number][] = [
        [-2.15, 2.25, 1.65],
        [-0.45, 3.65, 1.35],
        [1.55, 2.25, 1.55],
        [0.85, 4.95, 0.78],
      ];
      for (const [px, py, pz] of puffins) {
        b.box(px, py, pz, 0.42, 0.48, 0.36, 0x0f172a); // Black puffin back
        b.box(px, py + 0.05, pz + 0.14, 0.32, 0.36, 0.18, 0xf8fafc); // Crisp white belly
        b.box(px, py + 0.32, pz + 0.25, 0.22, 0.18, 0.24, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.45 }); // Iconic orange beak!
      }
      // Summer wildlife-watching zodiac excursion boat circling the seabird cliffs!
      b.box(2.75, 0.74, 2.85, 1.95, 0.38, 0.88, 0xe11d48); // Red zodiac pontoon
      b.box(2.75, 1.05, 2.85, 1.25, 0.22, 0.48, 0x1e293b);
      b.box(2.55, 1.25, 2.85, 0.35, 0.42, 0.32, 0xfacc15); // Yellow lifejacket watcher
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
