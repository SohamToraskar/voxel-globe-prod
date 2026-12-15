import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Final Atlas Part 1 (56 models):
// U.S. Virgin Islands, Sint Maarten, Saint Martin, Saint Barthélemy, Anguilla, Montserrat, Saint Pierre and Miquelon, Guam
export function buildFinalAtlasPart1VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // U.S. VIRGIN ISLANDS (7)
    // ==========================================
    case 'vitrunkbay': {
      b.box(0, 0, 1.8, 13.0, 0.55, 8.0, 0x22d3ee); // Luminous crystal Trunk Bay lagoon
      b.box(0, 0, -3.0, 13.0, 0.9, 4.8, 0xfef9c3); // Powder-white crescent sand
      b.box(0, 0.9, -4.6, 13.0, 2.8, 2.2, 0x15803d); // Virgin Islands National Park hillside
      // Iconic emerald Trunk Cay rising in the middle of the turquoise bay!
      b.box(2.4, 0.55, 2.0, 3.8, 1.8, 3.2, 0x16a34a);
      b.box(2.4, 2.35, 2.0, 2.4, 0.9, 2.0, 0x15803d);
      // Underwater snorkel trail corals & submerged white trail markers looping Trunk Cay!
      for (const [cx, cz, col] of [[-1.6, 2.4, 0xf97316], [0.4, 3.8, 0xf43f5e], [-3.6, 3.2, 0xa855f7]]) {
        b.box(cx, 0.55, cz, 1.3, 0.75, 1.2, col);
      }
      b.box(-0.6, 0.65, 2.2, 0.5, 0.35, 0.5, 0xf8fafc); // underwater trail plaque!
      // Swaying palms on shore
      b.box(-3.6, 0.9, -2.6, 0.36, 3.2, 0.36, 0x92400e);
      b.box(-3.6, 4.1, -2.6, 2.2, 0.65, 2.2, 0x22c55e);
      return true;
    }

    case 'vimagensbay': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Mirror-calm turquoise heart-shaped bay
      // Twin dramatic emerald St. Thomas peninsulas hugging the calm lagoon!
      b.box(-4.8, 0.55, -0.4, 3.4, 3.4, 9.6, 0x15803d);
      b.box(4.8, 0.55, -0.4, 3.4, 3.0, 9.6, 0x166534);
      // Sweeping mile-long white sand crescent & coconut palm grove at head of bay!
      b.box(0, 0.55, -3.2, 8.6, 0.6, 3.8, 0xfef9c3);
      for (const px of [-2.2, 0, 2.2]) {
        b.box(px, 1.15, -3.8, 0.34, 2.8, 0.34, 0x92400e);
        b.box(px, 3.95, -3.8, 2.0, 0.65, 2.0, 0x22c55e);
      }
      // Small sailboats & diving pelican in the glassy turquoise bay!
      b.box(0.8, 0.55, 2.6, 2.0, 0.5, 0.9, 0xf8fafc);
      b.box(0.8, 1.05, 2.6, 0.16, 2.2, 0.8, 0xe0f2fe);
      return true;
    }

    case 'vibuckisland': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Crystal Caribbean sea off St. Croix
      b.box(0, 0.55, 0, 9.8, 0.22, 8.8, 0x22d3ee); // Glowing shallow barrier reef lagoon
      // Uninhabited green Buck Island & white Turtle Beach sandspit!
      b.box(-1.8, 0.75, -1.8, 6.2, 2.0, 4.4, 0x16a34a);
      b.box(-3.6, 0.75, 1.0, 3.6, 0.45, 2.6, 0xfef9c3); // Turtle Beach!
      // Towering golden elkhorn coral barrier reef & white sailing catamaran!
      for (const [cx, cz, col] of [[2.2, 2.4, 0xf59e0b], [4.0, 0.4, 0xf97316], [0.2, 3.6, 0xfacc15]]) {
        b.box(cx, 0.75, cz, 1.6, 0.95, 1.4, col);
      }
      b.box(3.0, 0.75, -2.6, 2.4, 0.55, 1.8, 0xf8fafc); // sailing catamaran
      b.box(3.0, 1.3, -2.6, 0.18, 3.0, 1.0, 0xf8fafc);
      return true;
    }

    case 'viannaberg': {
      b.box(0, 0, 3.4, 13.0, 0.55, 4.8, 0x06b6d4); // Sir Francis Drake Channel below
      b.box(0, 0, -2.0, 13.0, 1.2, 7.2, 0x15803d); // Breezy Leinster Bay hillside
      // Iconic 18th-century conical coral-and-brick Annaberg sugar windmill tower!
      for (let i = 0; i < 5; i++) {
        const w = 3.6 - i * 0.35;
        b.box(-2.4, 1.2 + i * 1.25, -1.8, w, 1.28, w, i % 2 === 0 ? 0xd6b88d : 0xc2965c);
      }
      b.box(-2.4, 1.2, -0.05, 1.1, 2.0, 0.25, 0x1e293b); // arched stone entrance
      // Weathered stone boiling-house factory arches beside the windmill!
      b.box(2.8, 1.2, -2.0, 5.2, 3.2, 3.2, 0xd6b078);
      for (const ax of [1.2, 2.8, 4.4]) {
        b.box(ax, 1.4, -0.35, 1.0, 1.8, 0.2, 0x1e293b);
      }
      return true;
    }

    case 'vi99steps': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Charlotte Amalie Government Hill
      // Iconic steep yellow Danish ballast-brick 99 Steps ascending the hill!
      for (let s = 0; s < 7; s++) {
        b.box(0, 0.7 + s * 0.55, 4.8 - s * 0.75, 2.6, 0.55, 0.85, s % 2 === 0 ? 0xfacc15 : 0xeab308);
      }
      // Colorful hibiscus hedges flanking the historic step-street!
      for (const [hx, hz, col] of [[-2.0, 3.2, 0xef4444], [2.0, 2.4, 0xec4899], [-2.0, 0.8, 0xf97316]]) {
        b.box(hx, 1.2, hz, 1.2, 1.4, 1.2, 0x16a34a);
        b.box(hx, 2.6, hz, 0.65, 0.5, 0.65, col);
      }
      // 1679 Skytsborg ("Blackbeard's Castle") circular stone watchtower at top!
      b.box(0, 4.0, -2.4, 5.4, 1.2, 4.6, 0x78716c); // hilltop bastion
      b.box(0, 5.2, -2.4, 3.4, 5.6, 3.4, 0xa8a29e); // circular stone keep!
      b.box(0, 10.8, -2.4, 3.8, 0.75, 3.8, 0x78716c); // crenellated parapet
      return true;
    }

    case 'vichristianstedfort': {
      b.box(0, 0, 3.2, 13.0, 0.55, 5.2, 0x06b6d4); // Christiansted turquoise harbor
      b.box(0, 0, -2.0, 13.0, 0.9, 7.2, 0xd6d3d1); // Waterfront boardwalk
      // 1749 luminous buttercup-YELLOW Danish ballast-brick Fort Christiansvaern!
      b.box(0, 0.9, -2.0, 9.6, 3.6, 5.2, 0xfacc15);
      b.box(-4.6, 0.9, 0.6, 2.2, 3.6, 2.2, 0xeab308); // southwest star bastion
      b.box(4.6, 0.9, 0.6, 2.2, 3.6, 2.2, 0xeab308); // southeast star bastion
      // Iconic bright red-tile sally port roof & arched courtyard gallery!
      b.box(0, 4.5, -2.4, 6.8, 1.4, 3.2, 0xb91c1c);
      b.box(0, 1.1, 0.65, 1.6, 2.2, 0.2, 0x78350f);
      // Black iron coastal cannons pointing out over Christiansted Harbor!
      for (const cx of [-2.4, 2.4]) {
        b.box(cx, 4.5, 0.5, 0.4, 0.4, 1.2, 0x1e293b);
      }
      return true;
    }

    case 'vipointudall': {
      b.box(0, 0, 3.2, 13.0, 0.55, 5.2, 0x0369a1); // Easternmost U.S. Atlantic waves
      // Windswept rocky St. Croix eastern headland!
      b.box(0, 0, -1.8, 12.2, 2.2, 7.4, 0x78716c);
      b.box(0, 2.2, -2.0, 9.8, 0.6, 6.2, 0x65a30d);
      // Circular stone compass plaza & soaring white Millennium Sundial!
      b.box(0, 2.8, -1.6, 6.4, 0.4, 5.6, 0xe7dcc8);
      b.box(0, 3.2, -1.6, 1.6, 5.8, 0.85, 0xf8fafc); // tall white gnomon blade!
      b.box(0, 6.2, -1.6, 4.8, 0.75, 0.75, 0xe2e8f0); // curved sundial arc!
      b.box(0, 8.9, -1.6, 0.7, 0.7, 0.7, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 }); // sunrise sun orb!
      return true;
    }

    // ==========================================
    // SINT MAARTEN (7)
    // ==========================================
    case 'sxmahoplanes': {
      b.box(0, 0, 3.0, 13.0, 0.55, 5.6, 0x06b6d4); // Turquoise Maho Beach surf
      b.box(0, 0, -0.4, 13.0, 0.85, 2.6, 0xfde68a); // Famous narrow Maho sand strip
      // Princess Juliana Airport Runway 10 asphalt & chain-link fence!
      b.box(0, 0, -3.8, 13.0, 0.9, 4.2, 0x334155);
      b.box(0, 0.9, -1.8, 12.6, 1.3, 0.18, 0x94a3b8); // airport perimeter fence
      for (const rx of [-3.6, 0, 3.6]) {
        b.box(rx, 0.92, -3.8, 2.0, 0.08, 0.35, 0xf8fafc); // white runway stripes
      }
      // Dramatic low-flying widebody JUMBO JET swooping right over beachgoers!
      b.box(0, 5.4, 0.6, 2.0, 1.6, 6.6, 0xf8fafc); // widebody fuselage!
      b.box(0, 5.8, 0.6, 9.6, 0.38, 2.0, 0xe2e8f0); // massive swept wings!
      b.box(-2.8, 5.1, 0.6, 0.9, 0.9, 1.4, 0x0284c7); // jet engines
      b.box(2.8, 5.1, 0.6, 0.9, 0.9, 1.4, 0x0284c7);
      b.box(0, 6.8, -2.2, 0.35, 2.4, 1.6, 0x0ea5e9); // royal blue vertical tailfin!
      return true;
    }

    case 'sxgreatbay': {
      b.box(0, 0, 2.4, 13.0, 0.55, 6.8, 0x06b6d4); // Calm Great Bay Caribbean water
      b.box(0, 0, -2.2, 13.0, 0.9, 4.4, 0xfde68a); // Golden beach & brick boardwalk
      // Rainbow Dutch-Caribbean Philipsburg waterfront verandas!
      const bCols = [0xfacc15, 0xfb7185, 0x38bdf8, 0x6ee7b7];
      for (let i = 0; i < 4; i++) {
        const bx = -4.5 + i * 3.0;
        b.box(bx, 0.9, -3.6, 2.8, 3.4, 2.6, bCols[i]);
        b.box(bx, 4.3, -3.6, 3.0, 0.75, 2.9, 0xc2410c);
      }
      // Bright beach umbrellas & sailboats in Great Bay!
      for (const [ux, col] of [[-3.2, 0xef4444], [0, 0x2563eb], [3.2, 0xf97316]]) {
        b.box(ux, 0.9, -0.8, 0.2, 1.5, 0.2, 0xf8fafc);
        b.box(ux, 2.4, -0.8, 1.9, 0.4, 1.9, col);
      }
      b.box(1.8, 0.55, 3.2, 3.2, 0.7, 1.2, 0xf8fafc);
      return true;
    }

    case 'sxfortamsterdam': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Twin bays (Great Bay & Little Bay)
      // Rocky green peninsula headland jutting into the sea!
      b.box(0, 0.55, -0.6, 9.4, 2.4, 8.6, 0x78716c);
      b.box(0, 2.95, -0.8, 8.6, 0.65, 7.6, 0x16a34a);
      // 1631 weathered stone ramparts of Fort Amsterdam & rust cannons!
      b.box(0, 3.6, -1.0, 6.4, 2.4, 5.4, 0xa8a29e);
      for (const cx of [-2.0, 2.0]) {
        b.box(cx, 6.0, 1.6, 0.45, 0.45, 1.4, 0x44403c); // 17th-century cannon
      }
      // Soaring Sint Maarten national brown pelicans perched on cliff edge!
      b.box(3.6, 3.6, 2.8, 0.85, 0.85, 0.85, 0x78350f);
      b.box(3.6, 4.1, 3.3, 0.35, 0.35, 0.65, 0xfacc15); // pelican beak!
      return true;
    }

    case 'sxsimpsonbay': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Turquoise Simpson Bay Lagoon channel
      // Flanking bridge abutments & road decks!
      b.box(-4.8, 0.55, 0, 3.4, 1.6, 3.6, 0x94a3b8);
      b.box(4.8, 0.55, 0, 3.4, 1.6, 3.6, 0x94a3b8);
      // Iconic blue-and-white Simpson Bay Drawbridge raised OPEN for a superyacht!
      b.box(-2.4, 2.4, 0, 0.85, 4.4, 3.0, 0x2563eb); // raised bascule leaf!
      b.box(2.4, 2.4, 0, 0.85, 4.4, 3.0, 0x2563eb);
      // Gleaming multi-deck white superyacht gliding cleanly through the open bridge!
      b.box(0, 0.55, 1.2, 2.4, 1.2, 6.8, 0xf8fafc);
      b.box(0, 1.75, 1.0, 2.0, 1.1, 4.6, 0xe0f2fe);
      b.box(0, 2.85, 0.8, 1.4, 0.75, 2.6, 0xf8fafc);
      return true;
    }

    case 'sxmulletbay': {
      b.box(0, 0, 2.0, 13.0, 0.55, 7.6, 0x22d3ee); // Luminous Mullet Bay shallows
      b.box(0, 0, -2.6, 13.0, 0.9, 5.2, 0xfef9c3); // Flour-soft white sand cove
      // Sculpted pale limestone snorkeling cliffs flanking both sides!
      b.box(-4.8, 0.9, -1.6, 3.2, 3.2, 6.2, 0xd6cfc2);
      b.box(4.8, 0.9, -2.0, 3.2, 2.6, 5.4, 0xe7dfd1);
      // Shady coconut palms & colorful beach loungers!
      for (const px of [-2.2, 2.2]) {
        b.box(px, 0.9, -3.2, 0.36, 3.6, 0.36, 0x92400e);
        b.box(px, 4.5, -3.2, 2.4, 0.7, 2.4, 0x22c55e);
      }
      b.box(0, 0.9, -1.2, 0.22, 1.6, 0.22, 0xf8fafc);
      b.box(0, 2.5, -1.2, 2.0, 0.4, 2.0, 0x0ea5e9);
      return true;
    }

    case 'sxcourthouse': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6d3d1); // Brick Front Street square
      // Iconic 1793 crisp white & emerald-green Philipsburg Courthouse!
      b.box(0, 0.7, -1.4, 9.2, 4.4, 4.8, 0xf8fafc);
      // Twin grand front staircases & green louvered shutters!
      b.box(-2.0, 0.7, 1.6, 1.6, 1.4, 1.4, 0xe2e8f0);
      b.box(2.0, 0.7, 1.6, 1.6, 1.4, 1.4, 0xe2e8f0);
      for (const wx of [-3.4, -1.2, 1.2, 3.4]) {
        b.box(wx, 2.8, 1.05, 0.85, 1.2, 0.16, 0x15803d); // emerald shutters!
      }
      // Pitched slate roof, white octagonal cupola & iconic GOLDEN PINEAPPLE finial!
      b.box(0, 5.1, -1.4, 9.6, 1.2, 5.2, 0x475569);
      b.box(0, 6.3, -1.4, 2.4, 2.2, 2.4, 0xf8fafc);
      b.box(0, 8.5, -1.4, 2.6, 0.65, 2.6, 0x16a34a);
      b.box(0, 9.15, -1.4, 0.95, 1.2, 0.95, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 }); // golden pineapple!
      return true;
    }

    case 'sxemiliowilson': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Lush Cul de Sac valley
      // Steep 341 m emerald Sentry Hill ridge!
      b.box(-2.8, 0.7, -2.0, 7.6, 3.2, 7.2, 0x166534);
      b.box(-3.2, 3.9, -2.4, 5.6, 3.2, 5.4, 0x15803d);
      // Panoramic wooden 360° summit launch tower!
      b.box(-3.2, 7.1, -2.4, 3.4, 1.4, 3.0, 0x92400e);
      b.box(-3.2, 8.5, -2.4, 3.8, 0.45, 3.4, 0xfef3c7);
      // World's steepest zipline (Flying Dutchman) diving steeply across the valley!
      for (let i = 0; i < 6; i++) {
        b.box(-1.6 + i * 1.25, 7.8 - i * 1.25, -1.6 + i * 0.95, 1.15, 0.16, 0.16, 0xe2e8f0);
      }
      b.box(1.4, 4.8, 0.7, 0.85, 0.85, 0.85, 0xef4444); // Flying Dutchman zipline seat!
      return true;
    }

    // ==========================================
    // SAINT MARTIN (7)
    // ==========================================
    case 'mforientbay': {
      b.box(0, 0, 1.8, 13.0, 0.55, 8.0, 0x06b6d4); // Breezy Orient Bay turquoise surf
      b.box(0, 0, -3.2, 13.0, 0.9, 4.6, 0xfef9c3); // 2 km powdery white beach
      // Chic French beachfront bistro cabanas & turquoise parasols!
      b.box(-3.4, 0.9, -3.6, 3.2, 1.8, 2.2, 0xf8fafc);
      b.box(-3.4, 2.7, -3.6, 3.6, 0.55, 2.6, 0x0284c7);
      b.box(2.8, 0.9, -3.4, 2.8, 1.8, 2.0, 0xfef3c7);
      b.box(2.8, 2.7, -3.4, 3.2, 0.55, 2.4, 0xf43f5e);
      // Colorful airborne kitesurfing sails soaring high above the turquoise waves!
      for (const [kx, ky, kz, col] of [[-2.0, 5.4, 2.2, 0xef4444], [2.2, 6.2, 1.6, 0xfacc15], [0.2, 4.6, 3.4, 0xec4899]]) {
        b.box(kx, ky, kz, 2.2, 0.95, 0.55, col); // curved rainbow kitesail!
        b.box(kx, 0.55, kz + 0.6, 1.1, 0.25, 0.55, 0xf8fafc); // kiteboard on surf!
      }
      return true;
    }

    case 'mffortlouis': {
      b.box(0, 0, 3.4, 13.0, 0.55, 4.8, 0x0284c7); // Marigot Bay marina below
      // Lush green hilltop rising steeply behind Marigot!
      b.box(0, 0, -1.8, 12.2, 3.2, 7.6, 0x15803d);
      // 1789 French limestone ramparts of Fort Louis crowning the summit!
      b.box(0, 3.2, -1.8, 8.6, 3.0, 5.4, 0xd6cfc2);
      b.box(0, 6.2, -1.8, 8.8, 0.6, 5.6, 0xa8a29e);
      // Historic cannons & French tricolor flag!
      for (const cx of [-2.6, 2.6]) {
        b.box(cx, 6.8, 0.6, 0.45, 0.45, 1.3, 0x1e293b);
      }
      b.box(0, 6.8, -1.8, 0.22, 2.4, 0.22, 0xf8fafc);
      b.box(0.45, 8.4, -1.8, 0.45, 0.75, 0.16, 0x2563eb);
      b.box(0.9, 8.4, -1.8, 0.45, 0.75, 0.16, 0xf8fafc);
      b.box(1.35, 8.4, -1.8, 0.45, 0.75, 0.16, 0xdc2626);
      return true;
    }

    case 'mfgrandcase': {
      b.box(0, 0, 2.0, 13.0, 0.55, 7.6, 0x0369a1); // Tranquil sunset Grand Case Bay
      b.box(0, 0, -3.0, 13.0, 0.9, 4.8, 0xfde68a); // Sandy culinary boulevard shoreline
      // Pastel Creole lolo cabins & warm lantern-lit French waterfront bistros!
      const cCols = [0xf472b6, 0x38bdf8, 0xfacc15];
      for (let i = 0; i < 3; i++) {
        const hx = -3.8 + i * 3.8;
        b.box(hx, 0.9, -3.4, 3.2, 2.8, 2.6, cCols[i]);
        b.box(hx, 3.7, -3.4, 3.6, 0.8, 3.0, 0x991b1b);
        b.box(hx, 2.2, -2.0, 0.5, 0.5, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 }); // bistro glow!
      }
      // Classic wooden Grand Case sunset fishing pier extending into the bay!
      b.box(0, 0.85, 1.4, 1.8, 0.35, 6.2, 0x92400e);
      b.box(0, 1.2, 4.2, 2.6, 0.3, 1.8, 0xb45309);
      return true;
    }

    case 'mfpinelisland': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x22d3ee); // Waist-deep crystal Pinel wading lagoon
      // Uninhabited grassy Pinel Island hill & curving white sandbar!
      b.box(-2.2, 0.55, -2.0, 7.2, 2.2, 5.4, 0x16a34a);
      b.box(1.4, 0.55, 1.2, 7.2, 0.5, 4.6, 0xfef9c3); // iconic sunny sandbar!
      // Signature sunny yellow Pinel beach umbrellas!
      for (const ux of [-0.6, 1.8, 4.0]) {
        b.box(ux, 1.05, 1.4, 0.2, 1.5, 0.2, 0xf8fafc);
        b.box(ux, 2.55, 1.4, 1.8, 0.4, 1.8, 0xfacc15);
      }
      // Friendly green Caribbean iguana sunbathing on the islet!
      b.box(-3.2, 0.85, 2.4, 1.4, 0.55, 0.6, 0x22c55e);
      return true;
    }

    case 'mfloteriefarm': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x14532d); // Lush 135-acre Pic Paradis jungle
      // Spring-fed emerald jungle swimming pool in foreground!
      b.box(1.6, 0.7, 2.2, 6.2, 0.25, 4.6, 0x06b6d4);
      // Giant mahogany & mango trees supporting elevated bamboo treetop cabanas!
      for (const [tx, tz] of [[-3.6, -2.0], [2.4, -2.8], [-3.8, 2.4]]) {
        b.box(tx, 0.7, tz, 0.7, 5.2, 0.7, 0x78350f);
        b.box(tx, 5.9, tz, 3.6, 1.6, 3.6, 0x16a34a);
      }
      // Elevated wooden treehouse lounge deck nestled in the canopy!
      b.box(-2.4, 3.6, -1.6, 4.2, 0.4, 3.6, 0xd97706);
      b.box(-2.4, 4.0, -1.6, 3.6, 1.6, 3.0, 0xfef3c7);
      b.box(-2.4, 5.6, -1.6, 4.2, 0.65, 3.4, 0x92400e);
      return true;
    }

    case 'mfpicparadis': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x0284c7); // Surrounding Caribbean island horizon
      // Lush 424 m central volcanic ridge of Pic Paradis!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.7 + i * 1.15, -0.6, 10.6 - i * 1.25, 1.2, 8.8 - i * 1.0, i % 2 === 0 ? 0x15803d : 0x166534);
      }
      // Breezy wooden 360-degree summit viewing deck crowning the peak!
      b.box(0, 7.6, -0.6, 3.8, 0.45, 3.4, 0xd97706);
      b.box(0, 8.05, -0.6, 3.4, 1.4, 2.8, 0x92400e);
      b.box(0, 9.45, -0.6, 4.0, 0.5, 3.4, 0xfef3c7);
      return true;
    }

    case 'mfansemarcel': {
      b.box(0, 0, 1.6, 13.0, 0.55, 8.2, 0x0d9488); // Mirror-calm turquoise Anse Marcel cove
      // Steep lush emerald mountain amphitheater embracing three sides!
      b.box(0, 0.55, -4.0, 13.0, 4.2, 3.4, 0x15803d);
      b.box(-5.0, 0.55, -0.8, 3.0, 3.4, 6.8, 0x166534);
      b.box(5.0, 0.55, -0.8, 3.0, 3.4, 6.8, 0x166534);
      // White sand beach & intimate wooden sailboat marina pier!
      b.box(0, 0.55, -1.6, 8.4, 0.5, 2.4, 0xfef9c3);
      b.box(2.2, 0.75, 1.8, 1.2, 0.32, 5.0, 0x92400e);
      b.box(-0.6, 0.55, 2.6, 2.6, 0.65, 1.1, 0xf8fafc); // white sailboat
      b.box(-0.6, 1.2, 2.6, 0.16, 2.8, 0.16, 0x94a3b8);
      return true;
    }

    // ==========================================
    // SAINT BARTHÉLEMY (7)
    // ==========================================
    case 'blgustaviaharbor': {
      b.box(0, 0, 1.6, 13.0, 0.55, 8.2, 0x0284c7); // Deep turquoise horseshoe Gustavia Bay
      b.box(0, 0, -3.2, 13.0, 1.0, 4.8, 0xe2e8f0); // Gustavia boutique stone quay
      // Signature crisp WHITE Swedish-French harbor houses crowned with CRIMSON roofs!
      for (const hx of [-4.4, -1.4, 1.6, 4.6]) {
        b.box(hx, 1.0, -3.6, 2.6, 3.0, 2.6, 0xf8fafc);
        b.box(hx, 4.0, -3.6, 2.9, 0.95, 2.9, 0xdc2626); // unmistakable Gustavia red roof!
      }
      // Sleek multi-deck white superyachts moored stern-to along the quay!
      for (const [yx, len] of [[-2.8, 4.4], [1.4, 5.2]]) {
        b.box(yx, 0.55, 2.2, 2.1, 1.05, len, 0xf8fafc);
        b.box(yx, 1.6, 2.0, 1.7, 0.95, len * 0.72, 0xe0f2fe);
        b.box(yx, 2.55, 1.8, 1.2, 0.6, len * 0.45, 0xf8fafc);
      }
      return true;
    }

    case 'blshellbeach': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x06b6d4); // Glowing turquoise sunset cove
      // Shimmering pastel seashell-carpeted shoreline!
      b.box(0, 0, -2.2, 13.0, 0.9, 4.8, 0xfce7f3); // pastel shell-pink base!
      for (const [sx, sz, col] of [[-3.2, -1.0, 0xfda4af], [-0.4, -1.6, 0xfef3c7], [2.4, -0.8, 0xe9d5ff], [4.2, -2.0, 0xf9a8d4]]) {
        b.box(sx, 0.9, sz, 1.4, 0.25, 1.2, col);
      }
      // Dramatic dark volcanic cliff ledges framing Shell Beach!
      b.box(-4.8, 0.9, -2.4, 3.2, 4.4, 5.6, 0x57534e);
      b.box(4.8, 0.9, -2.8, 3.2, 3.8, 4.8, 0x44403c);
      // Chic wooden Shellona sunset lounge deck!
      b.box(0, 0.9, -3.6, 4.4, 1.6, 2.4, 0x92400e);
      b.box(0, 2.5, -3.6, 4.8, 0.45, 2.8, 0xfef3c7);
      return true;
    }

    case 'blcolombierbay': {
      b.box(0, 0, 1.8, 13.0, 0.55, 8.0, 0x06b6d4); // Protected marine sanctuary waters
      b.box(0, 0, -2.6, 11.4, 0.85, 4.2, 0xfef9c3); // Untouched roadless white sand crescent
      // Cactus-dotted dry-forest volcanic headlands wrapping the bay!
      b.box(-4.6, 0.85, -2.6, 3.6, 4.0, 6.2, 0x65a30d);
      b.box(4.6, 0.85, -2.6, 3.6, 3.6, 6.2, 0x15803d);
      b.box(0, 0.85, -4.6, 6.4, 2.6, 2.4, 0x16a34a);
      // Anchored white sailing catamaran & green sea turtle in clear shallows!
      b.box(-0.6, 0.55, 2.4, 2.4, 0.6, 2.2, 0xf8fafc);
      b.box(-0.6, 1.15, 2.4, 0.16, 3.2, 0.9, 0xf8fafc);
      b.box(3.0, 0.6, 3.2, 1.1, 0.35, 0.9, 0x15803d); // sea turtle!
      return true;
    }

    case 'blstjeanrunway': {
      b.box(0, 0, 2.4, 13.0, 0.55, 6.8, 0x06b6d4); // Baie de Saint-Jean turquoise waters
      b.box(0, 0, -1.6, 13.0, 0.85, 3.0, 0xfef9c3); // White St. Jean beach
      // Famous sloping 646 m Gustaf III airstrip descending straight to the beach!
      b.box(-2.0, 0.85, -3.4, 3.2, 0.35, 5.2, 0x334155);
      b.box(-2.0, 1.2, -3.4, 0.3, 0.1, 4.6, 0xf8fafc); // runway centerline
      // Nimble twin-prop commuter plane swooping low over the beach!
      b.box(-2.0, 3.6, -1.2, 1.1, 0.9, 3.2, 0xf8fafc);
      b.box(-2.0, 4.1, -1.0, 4.8, 0.25, 0.95, 0xef4444); // high red wing!
      // Iconic crimson-roofed Eden Rock coral-cliff promontory on right!
      b.box(4.0, 0.55, 0.2, 4.2, 2.8, 4.6, 0x78716c);
      b.box(4.0, 3.35, 0.2, 3.2, 1.8, 3.2, 0xf8fafc);
      b.box(4.0, 5.15, 0.2, 3.6, 0.95, 3.6, 0xdc2626); // legendary Eden Rock red roof!
      return true;
    }

    case 'blgouverneur': {
      b.box(0, 0, 1.8, 13.0, 0.55, 8.0, 0x0284c7); // Radiant sapphire-to-aqua southern bay
      b.box(0, 0.55, 0.2, 11.4, 0.18, 2.0, 0x22d3ee); // Glowing shallow aqua fringe!
      b.box(0, 0, -2.4, 12.6, 0.85, 3.8, 0xfef9c3); // Unspoiled flour-white sand arc
      // Lush green frangipani-draped hills cradling the amphitheater cove!
      b.box(0, 0.85, -4.6, 13.0, 3.6, 2.6, 0x15803d);
      b.box(-4.8, 0.85, -2.2, 3.2, 3.0, 4.4, 0x16a34a);
      b.box(4.8, 0.85, -2.2, 3.2, 3.0, 4.4, 0x16a34a);
      // Hints of blooming white-and-pink frangipani blossoms on the hillside!
      for (const [fx, fz] of [[-3.4, -3.6], [0, -3.8], [3.4, -3.6]]) {
        b.box(fx, 4.45, fz, 0.85, 0.55, 0.85, 0xfce7f3);
      }
      return true;
    }

    case 'blfortkarl': {
      b.box(0, 0, 3.4, 13.0, 0.55, 4.8, 0x0284c7); // Caribbean entrance to Gustavia
      // Windswept coastal cliff promontory!
      b.box(0, 0, -1.6, 11.6, 3.4, 7.6, 0x78716c);
      b.box(0, 3.4, -1.6, 11.0, 0.6, 7.0, 0x65a30d);
      // 1789 Swedish stone battery walls & old harbor lookout cannons!
      b.box(0, 4.0, -1.8, 7.8, 2.2, 4.6, 0xd6cfc2);
      b.box(-2.2, 6.2, 0.4, 0.45, 0.45, 1.3, 0x1e293b);
      b.box(2.2, 6.2, 0.4, 0.45, 0.45, 1.3, 0x1e293b);
      // Coastal Turk's cap cacti & sailing yacht far below!
      b.box(-4.2, 4.0, 1.0, 0.75, 0.9, 0.75, 0x16a34a);
      b.box(-4.2, 4.9, 1.0, 0.45, 0.35, 0.45, 0xef4444); // red Turk's cap!
      b.box(2.4, 0.55, 3.8, 2.2, 0.5, 0.9, 0xf8fafc);
      return true;
    }

    case 'blsalinebeach': {
      b.box(0, 0, 2.4, 13.0, 0.55, 6.8, 0x06b6d4); // Rolling aquamarine Atlantic surf
      b.box(0, 0.55, 0.6, 12.6, 0.18, 1.2, 0xe0f2fe); // White rolling ocean breakers
      // Sun-bleached white wild sand dunes separating sea from historic salt flats!
      b.box(0, 0, -1.2, 13.0, 1.3, 3.2, 0xfef9c3);
      b.box(-2.4, 1.3, -1.4, 4.6, 0.85, 2.2, 0xfde68a); // high dune crest
      // Historic rose-tinted shimmering Saline salt flats behind the dunes!
      b.box(0, 0.55, -4.2, 12.2, 0.22, 3.0, 0xfbcfe8);
      // Sea-grape bushes lining the sandy dune footpath!
      for (const sx of [-4.6, 1.8, 4.6]) {
        b.box(sx, 1.3, -1.4, 1.5, 1.1, 1.4, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // ANGUILLA (7)
    // ==========================================
    case 'aishoalbayeast': {
      b.box(0, 0, 2.0, 13.0, 0.55, 7.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.25 }); // Fluorescent Shoal Bay turquoise
      b.box(0, 0, -2.6, 13.0, 0.9, 5.2, 0xfef9c3); // 3 km blinding sugar-soft white beach!
      // Laid-back pastel wooden Caribbean beach shacks & leaning palms!
      b.box(-3.4, 0.9, -3.4, 3.0, 1.8, 2.2, 0xfb7185);
      b.box(-3.4, 2.7, -3.4, 3.4, 0.55, 2.6, 0xf8fafc);
      b.box(2.8, 0.9, -3.4, 2.8, 1.8, 2.2, 0x38bdf8);
      b.box(2.8, 2.7, -3.4, 3.2, 0.55, 2.6, 0xfef3c7);
      b.box(0, 0.9, -3.2, 0.36, 3.6, 0.36, 0x92400e);
      b.box(0, 4.5, -3.2, 2.4, 0.7, 2.4, 0x22c55e);
      // Thriving shallow coral reef heads offshore!
      for (const [cx, cz, col] of [[-2.6, 3.2, 0xf97316], [1.6, 3.6, 0xfacc15], [4.0, 2.4, 0xa855f7]]) {
        b.box(cx, 0.55, cz, 1.5, 0.75, 1.3, col);
      }
      return true;
    }

    case 'aimeadsbay': {
      b.box(0, 0, 2.0, 13.0, 0.55, 7.6, 0x06b6d4); // Neon-aqua Meads Bay swells
      b.box(0, 0, -2.4, 13.0, 0.9, 5.0, 0xf8fafc); // Wide dazzling ivory powder beach
      // Dramatic sunlit West End limestone cliff bluff & sleek white luxury pavilions!
      b.box(-4.2, 0.9, -3.2, 4.4, 3.0, 4.4, 0xe7dfd1);
      b.box(-4.2, 3.9, -3.2, 3.6, 2.0, 3.2, 0xf8fafc);
      b.box(-4.2, 5.9, -3.2, 4.0, 0.45, 3.6, 0x38bdf8); // infinity pool overhang!
      // White beach parasols & sunset sailboat!
      for (const ux of [0.6, 3.6]) {
        b.box(ux, 0.9, -1.6, 0.2, 1.5, 0.2, 0xf8fafc);
        b.box(ux, 2.4, -1.6, 1.9, 0.4, 1.9, 0xf8fafc);
      }
      b.box(2.6, 0.55, 3.2, 2.4, 0.55, 1.0, 0xf8fafc);
      return true;
    }

    case 'aisandyisland': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x22d3ee); // 360-degree turquoise coral reef halo!
      // Tiny 250 m postcard desert-island pure-white coral sandbar!
      b.box(0, 0.55, 0, 8.8, 0.65, 5.4, 0xfef9c3);
      // Iconic breezy wooden beach-grill hut & three leaning coconut palms!
      b.box(-1.6, 1.2, -0.4, 2.6, 1.6, 2.0, 0x92400e);
      b.box(-1.6, 2.8, -0.4, 3.0, 0.65, 2.4, 0xd97706);
      for (const [px, pz] of [[1.4, -0.8], [3.0, 0.6], [-3.4, 0.8]]) {
        b.box(px, 1.2, pz, 0.34, 3.2, 0.34, 0x78350f);
        b.box(px, 4.4, pz, 2.2, 0.65, 2.2, 0x22c55e);
      }
      return true;
    }

    case 'ailittlebay': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x0d9488); // Glassy emerald-blue Little Bay cove
      b.box(0, 0, -1.4, 9.4, 0.85, 3.0, 0xfef9c3); // Secret pocket crescent sand
      // Sheer honey-colored limestone cliffs enclosing the cove & cliffside rope!
      b.box(0, 0.85, -3.8, 12.6, 5.8, 3.6, 0xd6b078);
      b.box(-5.0, 0.85, -0.8, 2.8, 4.8, 6.2, 0xc2965c);
      b.box(0, 1.4, -1.9, 0.22, 5.2, 0.22, 0xfef3c7); // iconic cliff-climbing rope!
      // Famous flat-topped seaside diving boulder & sea turtle in water!
      b.box(4.2, 0.55, 1.2, 2.6, 2.2, 2.4, 0xa8a29e);
      b.box(-1.6, 0.6, 3.2, 1.2, 0.38, 0.95, 0x15803d);
      return true;
    }

    case 'aipricklypear': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Prickly Pear protected marine park
      // Twin uninhabited white coral cays divided by a bright turquoise channel!
      b.box(-3.2, 0.55, -1.2, 5.2, 0.75, 6.4, 0xfef9c3); // Prickly Pear East
      b.box(-3.2, 1.3, -1.8, 2.8, 0.2, 2.2, 0x38bdf8); // interior salt pond
      b.box(3.8, 0.55, -1.6, 4.2, 1.6, 5.0, 0xd6cfc2); // rocky Prickly Pear West
      // Wild prickly-pear cacti & sleek white catamaran anchored off the reef!
      b.box(3.8, 2.15, -1.6, 0.9, 1.4, 0.5, 0x16a34a);
      b.box(2.2, 0.55, 3.4, 2.8, 0.6, 2.2, 0xf8fafc);
      b.box(2.2, 1.15, 3.4, 0.18, 3.2, 0.9, 0xf8fafc);
      return true;
    }

    case 'airendezvousbay': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x06b6d4); // Southern Anguilla turquoise channel
      b.box(0, 0, -2.6, 13.0, 0.9, 5.2, 0xfef9c3); // 4 km sweeping white beach dunes
      // Bankie Banx's legendary hand-built driftwood & boat-hull Dune Preserve!
      b.box(-1.6, 0.9, -2.6, 5.4, 2.4, 3.2, 0x92400e); // weathered driftwood lounge!
      b.box(-1.6, 3.3, -2.6, 6.0, 0.9, 3.6, 0xb45309); // recycled boat-hull roof!
      b.box(2.2, 0.9, -2.2, 2.4, 1.6, 2.0, 0xd97706); // Moonsplash driftwood stage!
      // Glowing warm reggae stage lights & coconut palms!
      b.box(-1.6, 2.4, -0.95, 3.4, 0.35, 0.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(4.6, 0.9, -2.8, 0.36, 3.4, 0.36, 0x78350f);
      b.box(4.6, 4.3, -2.8, 2.2, 0.65, 2.2, 0x22c55e);
      return true;
    }

    case 'aiwallblakehouse': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x16a34a); // Shaded The Valley heritage grounds
      b.box(0, 0.7, 0, 10.2, 0.25, 8.8, 0xd6d3d1); // Coral-stone courtyard
      // 1787 Wallblake House — oldest surviving stone-and-timber great house on Anguilla!
      b.box(-0.8, 0.95, -1.2, 7.6, 3.4, 4.8, 0xe7dcc8); // thick coral-limestone walls
      b.box(-0.8, 4.35, -1.2, 8.2, 1.6, 5.2, 0x78350f); // traditional shingled hipped roof
      // Crisp white veranda columns & emerald-green hurricane shutters!
      for (const wx of [-3.2, -0.8, 1.6]) {
        b.box(wx, 2.1, 1.25, 0.9, 1.3, 0.16, 0x15803d);
      }
      // Iconic intact 1787 stone vaulted kitchen & outdoor bake oven on right!
      b.box(4.4, 0.95, 0.4, 2.4, 2.4, 2.6, 0xa8a29e);
      b.box(4.4, 3.35, 0.4, 0.9, 1.4, 0.9, 0x78716c); // chimney
      return true;
    }

    // ==========================================
    // MONTSERRAT (7)
    // ==========================================
    case 'mssoufrierevolcano': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Lush Emerald Isle northern ridges
      // Towering 1,050 m smoking Soufrière Hills Volcano & gray ash slopes!
      for (let i = 0; i < 6; i++) {
        b.box(-1.6, 0.7 + i * 1.2, -1.6, 8.6 - i * 1.15, 1.25, 7.6 - i * 1.0, i < 2 ? 0x166534 : i % 2 === 0 ? 0x57534e : 0x78716c);
      }
      // Glowing andesite lava dome & drifting silver steam plume!
      b.box(-1.6, 7.9, -1.6, 2.6, 0.6, 2.4, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.75 });
      b.box(-1.0, 8.8, -1.6, 3.6, 2.0, 3.0, 0xf8fafc, { opacity: 0.78 });
      // Gleaming white Montserrat Volcano Observatory perched on safe green ridge!
      b.box(4.2, 0.7, 2.6, 3.2, 2.0, 2.6, 0xf8fafc);
      b.box(4.2, 2.7, 2.6, 3.6, 0.65, 3.0, 0x0284c7);
      return true;
    }

    case 'msplymouthpompeii': {
      b.box(0, 0, 0, 13.0, 1.6, 11.8, 0x64748b); // Hardened 1997 gray volcanic ash plains!
      b.box(0, 1.6, -2.4, 12.4, 1.0, 6.2, 0x94a3b8); // Deeper pyroclastic drift
      // Iconic Plymouth War Memorial Clocktower poking half-buried out of the ash!
      b.box(-0.6, 1.6, -0.4, 2.4, 6.4, 2.4, 0xf8fafc);
      b.box(-0.6, 6.4, 0.85, 1.1, 1.1, 0.14, 0x1e293b); // frozen clock face!
      b.box(-0.6, 8.0, -0.4, 2.6, 1.2, 2.6, 0xb91c1c); // crimson spire roof!
      // Half-submerged Georgian colonial rooftops emerging from the gray ash!
      b.box(-4.2, 1.6, 1.8, 3.0, 1.4, 2.6, 0xfde68a);
      b.box(-4.2, 3.0, 1.8, 3.4, 0.9, 3.0, 0x991b1b);
      b.box(3.8, 1.6, 1.6, 3.2, 1.6, 2.8, 0xe7dcc8);
      b.box(3.8, 3.2, 1.6, 3.6, 0.85, 3.2, 0x475569);
      return true;
    }

    case 'msrendezvousbay': {
      b.box(0, 0, 2.0, 13.0, 0.55, 7.6, 0x06b6d4); // Crystal northern Montserrat cove
      // Montserrat's SOLE gleaming white coral-sand beach!
      b.box(0, 0, -2.0, 11.4, 0.85, 3.8, 0xfef9c3);
      // Towering emerald volcanic headlands framing the hidden hike-in bay!
      b.box(0, 0.85, -4.6, 13.0, 4.4, 2.6, 0x15803d);
      b.box(-4.8, 0.85, -1.6, 3.2, 3.8, 5.4, 0x166534);
      b.box(4.8, 0.85, -1.6, 3.2, 3.4, 5.4, 0x166534);
      // Bright yellow explorer kayak gliding into the untouched bay!
      b.box(1.4, 0.55, 2.6, 3.2, 0.45, 0.9, 0xfacc15);
      return true;
    }

    case 'mslittlebay': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x0284c7); // Turquoise Little Bay harbor
      // Shimmering charcoal-BLACK volcanic sand shoreline!
      b.box(0, 0, -2.2, 13.0, 0.9, 4.6, 0x334155);
      b.box(0, 0.9, -4.4, 13.0, 3.0, 2.4, 0x16a34a); // Emerald northern hills
      // Colorful resilient pastel waterfront cottages & ferry pier!
      b.box(-3.6, 0.9, -3.2, 2.6, 2.2, 2.2, 0xfacc15);
      b.box(-3.6, 3.1, -3.2, 2.9, 0.7, 2.5, 0x15803d);
      b.box(-0.4, 0.9, -3.2, 2.6, 2.2, 2.2, 0xfb7185);
      b.box(-0.4, 3.1, -3.2, 2.9, 0.7, 2.5, 0x0284c7);
      b.box(3.4, 0.85, 1.4, 1.8, 0.4, 5.8, 0x94a3b8); // Little Bay harbor pier!
      return true;
    }

    case 'msrunawayghaut': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x14532d); // Lush Centre Hills rainforest gorge
      // Mossy stone mountain wall & legendary Runaway Ghaut drinking fountain!
      b.box(0, 0.7, -2.6, 10.6, 5.4, 4.2, 0x57534e);
      b.box(0, 6.1, -2.6, 10.8, 1.0, 4.4, 0x16a34a);
      b.box(0, 0.7, 0.6, 3.8, 1.4, 2.2, 0xa8a29e); // stone catch basin!
      b.box(0, 2.1, 0.6, 2.8, 0.25, 1.6, 0x22d3ee);
      b.box(0, 2.2, -0.35, 0.65, 2.8, 0.4, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 }); // pure mountain spring!
      // Towering golden bamboo & scarlet heliconias framing the ravine!
      for (const [bx, bz] of [[-4.4, 1.8], [4.4, 1.6], [-3.8, -0.4]]) {
        b.box(bx, 0.7, bz, 0.38, 5.4, 0.38, 0x84cc16);
        b.box(bx, 6.1, bz, 2.2, 1.0, 2.2, 0x22c55e);
      }
      b.box(3.2, 0.7, 3.0, 0.75, 1.2, 0.75, 0xef4444); // scarlet heliconia!
      return true;
    }

    case 'msjackboyhill': {
      b.box(0, 0, 3.6, 13.0, 0.55, 4.4, 0x0369a1); // Wild Atlantic Ocean edge
      // Sweeping gray volcanic ash valley on right descending to sea!
      b.box(3.4, 0.55, -0.8, 6.2, 1.8, 7.6, 0x78716c);
      // Lush emerald Jack Boy Hill ridge on left!
      b.box(-3.2, 0.55, -1.6, 6.6, 4.2, 7.8, 0x15803d);
      // Breezy timber viewing pavilion & panoramic spyglass terrace!
      b.box(-3.2, 4.75, -1.4, 4.4, 2.2, 3.4, 0x92400e);
      b.box(-3.2, 6.95, -1.4, 5.0, 0.8, 4.0, 0xd97706);
      b.box(-0.6, 4.75, 0.2, 1.8, 0.4, 2.4, 0xd6a674); // cantilevered deck!
      // Distant steaming Soufrière Hills peak silhouette!
      b.box(3.6, 2.35, -3.6, 4.4, 4.4, 3.4, 0x57534e);
      b.box(3.6, 6.75, -3.6, 2.8, 1.4, 2.4, 0xf8fafc, { opacity: 0.75 });
      return true;
    }

    case 'msoriolewalkway': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x14532d); // Misty Centre Hills cloud forest
      // Raised mossy timber nature walkway winding through giant tree ferns!
      b.box(0, 0.7, 1.0, 2.2, 0.35, 9.6, 0x92400e);
      // Towering emerald gommier rainforest trees & giant scarlet heliconias!
      for (const [tx, tz] of [[-4.2, -2.2], [4.2, -2.0], [-4.0, 2.4], [4.0, 2.6]]) {
        b.box(tx, 0.7, tz, 0.65, 5.4, 0.65, 0x78350f);
        b.box(tx, 6.1, tz, 3.4, 1.6, 3.4, 0x16a34a);
      }
      // Sculpted black-and-GOLD Montserrat Oriole perched atop scarlet heliconia!
      b.box(2.0, 0.7, 0.2, 0.8, 2.6, 0.8, 0x22c55e);
      b.box(2.0, 3.3, 0.2, 0.9, 0.8, 0.9, 0xef4444); // scarlet heliconia bloom
      b.box(2.0, 4.1, 0.2, 1.1, 0.9, 1.3, 0xfacc15); // luminous golden Montserrat Oriole!
      b.box(2.0, 4.5, 0.6, 0.75, 0.65, 0.75, 0x0f172a); // glossy black head & wings!
      return true;
    }

    // ==========================================
    // SAINT PIERRE AND MIQUELON (7)
    // ==========================================
    case 'pmsaintpierreharbor': {
      b.box(0, 0, 2.4, 13.0, 0.55, 6.8, 0x0369a1); // Crisp North Atlantic harbor
      b.box(0, 0, -2.6, 13.0, 1.0, 5.8, 0x94a3b8); // Quai de la République stone wharf
      // Joyful rainbow-painted French North Atlantic wooden clapboard rowhouses!
      const pCols = [0xfacc15, 0xef4444, 0x06b6d4, 0x22c55e, 0xf97316];
      for (let i = 0; i < 5; i++) {
        const hx = -4.8 + i * 2.4;
        const hh = 3.4 + (i % 2) * 0.7;
        b.box(hx, 1.0, -3.2, 2.25, hh, 3.0, pCols[i]);
        b.box(hx, 1.0 + hh, -3.2, 2.4, 1.1, 3.2, 0x334155); // dark slate gables
      }
      // Sturdy red-and-white North Atlantic fishing trawler moored at the quay!
      b.box(0.8, 0.55, 2.4, 5.2, 1.1, 2.0, 0xb91c1c);
      b.box(-0.6, 1.65, 2.4, 2.0, 1.5, 1.6, 0xf8fafc);
      return true;
    }

    case 'pmileauxmarins': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1); // Brisk Saint-Pierre harbor sound
      b.box(0, 0.55, -0.4, 10.6, 0.9, 8.6, 0x65a30d); // Grassy windswept Sailors' Island
      // Iconic 1874 gleaming white wooden Notre-Dame-des-Marins Church!
      b.box(-1.6, 1.45, -1.6, 4.4, 3.4, 5.2, 0xf8fafc);
      b.box(-1.6, 4.85, -1.6, 4.6, 1.2, 5.4, 0x334155);
      b.box(-1.6, 6.05, 0.2, 1.6, 3.6, 1.6, 0xf8fafc); // tall white wooden church spire!
      b.box(-1.6, 9.65, 0.2, 0.9, 1.4, 0.9, 0x1e293b);
      // Crimson wooden fisherman dory shed & rusted Transpacific ship bow on shore!
      b.box(3.4, 1.45, -1.4, 2.6, 2.0, 2.4, 0xdc2626);
      b.box(3.4, 3.45, -1.4, 2.8, 0.75, 2.6, 0x475569);
      b.box(2.8, 0.8, 3.0, 3.0, 1.4, 1.6, 0x9a3412); // weathered rusted trawler bow!
      return true;
    }

    case 'pmpointeauxcanons': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1); // North Atlantic harbor entrance
      // Historic 1690 stone cannon battery breakwater pier!
      b.box(0, 0.55, -0.4, 9.2, 1.4, 6.4, 0x78716c);
      // Iconic 1862 crisp-WHITE & bold-CRIMSON Pointe aux Canons Lighthouse!
      b.box(-1.0, 1.95, -0.8, 3.0, 5.8, 3.0, 0xf8fafc); // hexagonal white tower
      b.box(-1.0, 7.75, -0.8, 3.4, 0.55, 3.4, 0xdc2626); // bold red gallery
      b.box(-1.0, 8.3, -0.8, 1.8, 1.4, 1.8, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 }); // glowing beacon!
      b.box(-1.0, 9.7, -0.8, 2.1, 1.1, 2.1, 0xdc2626); // crimson lantern dome!
      // Vintage black iron coastal cannons guarding the pier!
      for (const cx of [2.2, 3.6]) {
        b.box(cx, 1.95, 1.4, 0.45, 0.45, 1.4, 0x1e293b);
      }
      return true;
    }

    case 'pmmiquelonistmus': {
      b.box(0, 0, 3.6, 13.0, 0.55, 4.4, 0x0369a1); // Western Atlantic surf
      b.box(0, 0, -3.6, 13.0, 0.55, 4.4, 0x0284c7); // Eastern Atlantic surf
      // Sweeping 12 km golden sand-bridge tombolo uniting Miquelon & Langlade!
      b.box(0, 0.55, 0, 13.0, 0.85, 4.4, 0xfde68a);
      b.box(-2.4, 1.4, -0.4, 5.2, 0.75, 2.6, 0x84cc16); // emerald marram beach grass!
      b.box(3.4, 1.4, 0.2, 4.2, 0.65, 2.4, 0x65a30d);
      // Semi-wild Miquelon ponies grazing along the windswept dunes!
      for (const [hx, hz, col] of [[-2.0, 0.2, 0x78350f], [1.4, -0.4, 0xf8fafc]]) {
        b.box(hx, 1.4, hz, 1.6, 1.1, 0.75, col);
        b.box(hx + 0.8, 2.1, hz, 0.55, 0.85, 0.55, col);
      }
      return true;
    }

    case 'pmcapmiquelon': {
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x0369a1); // Crisp North Atlantic waters
      // Sheer rugged sub-arctic granite sea headland & purple-green boreal moor!
      b.box(0, 0.55, -2.4, 12.2, 4.8, 5.6, 0x57534e);
      b.box(0, 5.35, -2.4, 12.0, 0.9, 5.4, 0x65a30d);
      b.box(-3.2, 6.25, -2.8, 3.6, 0.55, 2.8, 0x7e22ce); // blooming boreal tundra heather!
      // Breaching dark humpback whale tail & splash below the cliffs!
      b.box(1.8, 0.55, 3.0, 2.8, 0.25, 2.2, 0xe0f2fe);
      b.box(1.8, 0.8, 3.0, 0.75, 2.2, 0.55, 0x0f172a);
      b.box(1.8, 2.7, 3.0, 2.6, 0.65, 0.45, 0x1e293b); // iconic whale fluke!
      return true;
    }

    case 'pmgrandbarachois': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Sheltered Grand Barachois estuary
      // Exposed golden tidal sandbars & coastal marsh grass!
      b.box(0, 0.55, 0.4, 9.6, 0.45, 5.6, 0xfde68a);
      b.box(-4.4, 0.55, -3.8, 4.2, 0.85, 3.0, 0x65a30d);
      b.box(4.2, 0.55, -3.6, 4.4, 0.85, 3.2, 0x16a34a);
      // Colony of sleek basking harbor & grey seals lounging on the sandbar!
      for (const [sx, sz, col] of [[-2.6, 0.8, 0x64748b], [0, -0.4, 0x475569], [2.4, 1.2, 0x94a3b8], [-0.8, 2.0, 0x64748b]]) {
        b.box(sx, 1.0, sz, 1.7, 0.65, 0.85, col);
        b.box(sx + 0.75, 1.35, sz, 0.55, 0.5, 0.55, col);
      }
      return true;
    }

    case 'pmlarchemuseum': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xcbd5e1); // Saint-Pierre historic town square
      // Modern slate-and-cedar L'Arche Museum & Maritime Archive building!
      b.box(0, 0.7, -1.6, 9.8, 4.6, 5.2, 0x334155); // sleek French slate cladding
      b.box(-2.4, 0.7, -0.4, 4.4, 4.4, 3.4, 0xd97706); // warm cedar timber accent wing!
      b.box(2.2, 1.2, 1.05, 3.4, 2.8, 0.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.4 }); // glass gallery facade
      b.box(0, 5.3, -1.6, 10.2, 1.1, 5.6, 0x1e293b);
      // Iconic stacked wooden Prohibition-era heritage crates & anchor on plaza!
      for (const [kx, kz] of [[-3.4, 3.2], [-2.2, 3.4], [3.6, 3.0]]) {
        b.box(kx, 0.7, kz, 1.1, 1.1, 1.1, 0xb45309);
      }
      return true;
    }

    // ==========================================
    // GUAM (7)
    // ==========================================
    case 'gutwoloverspoint': {
      b.box(0, 0, 2.8, 13.0, 0.55, 6.0, 0x0369a1); // Deep sapphire Philippine Sea
      // Sheer 112 m dramatic coastal limestone cliff of Puntan Dos Amantes!
      b.box(0, 0.55, -2.2, 11.6, 6.2, 5.8, 0xa8a29e);
      b.box(0, 6.75, -2.2, 11.4, 0.8, 5.6, 0x15803d); // emerald cliff rim
      // Iconic white cantilevered double-tier observation deck jutting over the sea!
      b.box(0, 7.1, 1.4, 5.4, 0.55, 2.8, 0xf8fafc);
      b.box(0, 7.65, 2.7, 5.4, 0.75, 0.22, 0xef4444); // colorful love-locks railing!
      // Bronze CHamoru Two Lovers sculpture & silver Love Bell arch!
      b.box(-2.8, 7.55, -1.4, 1.6, 2.8, 1.6, 0x78350f);
      b.box(2.8, 7.55, -1.4, 2.0, 2.6, 0.4, 0xf8fafc);
      b.box(2.8, 8.6, -1.4, 0.7, 0.8, 0.7, 0xfacc15); // golden love bell!
      return true;
    }

    case 'gutumonbay': {
      b.box(0, 0, 2.0, 13.0, 0.55, 7.6, 0x06b6d4); // Glass-clear Tumon Bay Marine Preserve
      b.box(0, 0, -2.2, 13.0, 0.85, 3.6, 0xfef9c3); // 3 km golden-white beach crescent
      // Gleaming sunlit Tumon Bay beachfront towers & leaning palms!
      b.box(-3.6, 0.85, -4.4, 3.0, 5.4, 2.4, 0xf8fafc);
      b.box(0.4, 0.85, -4.6, 3.4, 6.4, 2.4, 0xe0f2fe);
      b.box(4.2, 0.85, -4.2, 2.8, 4.6, 2.4, 0xfef3c7);
      for (const px of [-2.0, 2.4]) {
        b.box(px, 0.85, -2.2, 0.34, 3.2, 0.34, 0x92400e);
        b.box(px, 4.05, -2.2, 2.2, 0.65, 2.2, 0x22c55e);
      }
      // Traditional Micronesian outrigger sailing canoe gliding in turquoise bay!
      b.box(0, 0.55, 2.4, 4.2, 0.55, 0.9, 0xb45309);
      b.box(0, 1.1, 2.4, 0.16, 3.0, 1.2, 0xf8fafc);
      return true;
    }

    case 'gulattestones': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x16a34a); // Shady Hagåtña Latte Stone Park
      b.box(0, 0.7, 0, 10.6, 0.22, 8.8, 0xd6d3d1); // Ceremonial heritage terrace
      // Twin rows of iconic ancient CHamoru coral-limestone LATTE STONES (Haligi + Tasa)!
      for (const lx of [-3.6, -1.2, 1.2, 3.6]) {
        for (const lz of [-2.0, 2.0]) {
          b.box(lx, 0.92, lz, 1.15, 2.8, 1.15, 0xd6cfc2); // tapered haligi pillar!
          b.box(lx, 3.72, lz, 2.0, 0.95, 2.0, 0xe7dfd1); // signature hemispherical tasa capstone!
          b.box(lx, 4.67, lz, 1.4, 0.45, 1.4, 0xd6cfc2);
        }
      }
      return true;
    }

    case 'guritidianpoint': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x22d3ee); // Northern Pacific glowing turquoise reef
      b.box(0, 0, -2.0, 13.0, 0.85, 3.8, 0xf8fafc); // Blinding untouched white coral sand!
      // Towering sheer Mariana limestone cliffs hiding ancient CHamoru caves!
      b.box(0, 0.85, -4.4, 13.0, 5.2, 2.8, 0xd6cfc2);
      b.box(0, 6.05, -4.4, 13.0, 1.0, 3.0, 0x15803d);
      b.box(-2.6, 1.0, -2.95, 2.0, 2.2, 0.3, 0x1e293b); // ancient pictograph sea cave!
      // Nesting green sea turtle & coral reef patch!
      b.box(2.4, 0.85, -1.4, 1.4, 0.5, 1.1, 0x15803d);
      b.box(-2.4, 0.55, 3.2, 2.6, 0.75, 1.8, 0xf97316);
      return true;
    }

    case 'gufortsoledad': {
      b.box(0, 0, 3.4, 13.0, 0.55, 4.8, 0x0284c7); // Historic Humåtak (Umatac) Bay below
      // Lush green southern Guam volcanic headland!
      b.box(0, 0, -1.8, 12.2, 3.0, 7.6, 0x15803d);
      // 1810 stone parapet walls & iconic white domed Spanish Garita sentry box!
      b.box(0, 3.0, -1.4, 9.2, 2.2, 5.2, 0xd6cfc2);
      b.box(-2.8, 5.2, 0.8, 2.2, 3.4, 2.2, 0xf8fafc); // crisp white circular garita!
      b.box(-2.8, 8.6, 0.8, 2.4, 1.1, 2.4, 0xe2e8f0); // iconic domed cap!
      // Historic Spanish Manila-Galleon bronze cannons facing the bay!
      for (const cx of [0.8, 3.0]) {
        b.box(cx, 5.2, 1.0, 0.45, 0.45, 1.4, 0x1e293b);
      }
      return true;
    }

    case 'gutalofofofalls': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x9a3412); // Southern Guam red-earth jungle valley
      b.box(0, 0.65, 2.4, 8.6, 0.25, 5.2, 0x0d9488); // Cool emerald canyon pool
      // Twin-tier stepped limestone waterfall cliffs!
      b.box(0, 0.65, -3.0, 11.8, 5.4, 3.8, 0x78716c);
      b.box(0, 0.65, -0.8, 10.6, 2.8, 1.8, 0x57534e);
      b.box(0, 6.05, -3.0, 12.0, 1.0, 4.0, 0x16a34a);
      // Twin silver jungle cascades pouring over upper and lower tiers!
      for (const wx of [-2.4, 2.4]) {
        b.box(wx, 3.45, -1.0, 2.0, 2.6, 0.55, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
        b.box(wx, 0.9, 0.15, 2.0, 2.4, 0.55, 0xf8fafc, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      }
      // Scenic open-air cable car gliding overhead across the gorge!
      b.box(0, 8.2, 1.8, 12.2, 0.14, 0.14, 0x94a3b8);
      b.box(2.2, 6.8, 1.8, 1.3, 1.2, 1.0, 0xef4444); // bright red cable car!
      return true;
    }

    case 'gufisheye': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Crystal Piti Bomb Holes Marine Preserve
      // Long 305 m wooden boardwalk pier stretching from shore across the lagoon!
      b.box(0, 0.95, 2.8, 2.2, 0.35, 6.8, 0x92400e);
      for (const pz of [0.4, 2.8, 5.0]) {
        b.box(-0.8, 0.55, pz, 0.28, 0.45, 0.28, 0x78350f);
        b.box(0.8, 0.55, pz, 0.28, 0.45, 0.28, 0x78350f);
      }
      // Iconic circular white-and-blue Fish Eye Underwater Observatory Tower!
      b.box(0, 0.55, -2.0, 4.6, 2.6, 4.6, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.45 }); // submerged glass ring!
      b.box(0, 3.15, -2.0, 5.2, 1.8, 5.2, 0xf8fafc); // main circular deck hall
      b.box(0, 4.95, -2.0, 5.6, 1.4, 5.6, 0x2563eb); // domed blue Pacific roof!
      // Colorful reef fish & living corals surrounding the submerged observatory windows!
      for (const [cx, cz, col] of [[-3.8, -1.8, 0xfacc15], [3.8, -2.2, 0xf97316], [-3.4, 1.4, 0xec4899], [3.6, 1.8, 0xa855f7]]) {
        b.box(cx, 0.55, cz, 1.3, 0.85, 1.2, col);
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
