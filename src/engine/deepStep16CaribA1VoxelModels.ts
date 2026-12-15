import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 16 Batch 1 —
// U.S. Virgin Islands (+8), British Virgin Islands (+8), Sint Maarten (+8), Saint Martin (+8) = 32 unique models
export function buildDeepStep16CaribA1VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇻🇮 U.S. VIRGIN ISLANDS (+8)
    // ==========================================
    case 'vi16fortchristian': {
      // Charlotte Amalie harbor edge & paved cobbled waterfront apron
      b.box(0, 0, 2.9, 10.6, 0.7, 2.8, 0x0284c7);
      b.box(0, 0.68, 2.9, 10.2, 0.16, 2.4, 0x38bdf8, { opacity: 0.75 });
      b.box(0, 0, -0.75, 10.6, 0.9, 6.2, 0xcbd5e1);
      // Iconic terracotta-red 1672 Danish bastion walls & angled corner projections
      const brick = 0xb91c1c;
      const brickDark = 0x991b1b;
      const trim = 0xf8fafc;
      b.box(0, 0.9, -0.85, 6.8, 2.55, 4.4, brick);
      // Four projecting bastion corners
      for (const [bx, bz] of [[-3.55, 1.35], [3.55, 1.35], [-3.55, -3.05], [3.55, -3.05]]) {
        b.box(bx, 0.9, bz, 1.85, 2.75, 1.85, brickDark);
        b.box(bx, 3.65, bz, 1.98, 0.24, 1.98, trim);
      }
      // White-trimmed rampart cornice & crenellated battlements
      b.box(0, 3.45, -0.85, 7.1, 0.24, 4.65, trim);
      for (const mx of [-2.4, -1.2, 1.2, 2.4]) {
        b.box(mx, 3.69, 1.32, 0.55, 0.45, 0.35, brick);
      }
      // Arched harbor entrance gate & antique black cannons
      b.box(0, 0.9, 1.38, 1.25, 1.65, 0.24, 0x451a03);
      b.box(0, 2.55, 1.4, 1.48, 0.26, 0.28, trim);
      for (const cx of [-2.45, 2.45]) {
        b.box(cx, 3.68, 1.45, 0.36, 0.36, 1.05, 0x1e293b);
      }
      // Central 1874 Gothic Revival red-brick clock tower with glowing white clock dial
      b.box(0, 3.45, -0.15, 2.45, 3.15, 2.35, brick);
      b.box(0, 6.6, -0.15, 2.65, 0.28, 2.55, trim);
      for (const [tx, tz] of [[-1.08, 0.92], [1.08, 0.92], [-1.08, -1.22], [1.08, -1.22]]) {
        b.box(tx, 6.88, tz, 0.48, 0.72, 0.48, brickDark);
        b.box(tx, 7.6, tz, 0.32, 0.25, 0.32, trim);
      }
      b.box(0, 5.25, 1.04, 1.15, 1.15, 0.16, 0xfef9c3, { emissive: 0xfde047, emissiveIntensity: 0.65 });
      b.box(0, 5.25, 1.14, 0.14, 0.45, 0.08, 0x0f172a);
      b.box(0.18, 5.15, 1.14, 0.38, 0.12, 0.08, 0x0f172a);
      // Slender flagpole & swaying tropical harbor palm
      b.box(0, 6.88, -0.15, 0.14, 1.85, 0.14, 0xe2e8f0);
      b.box(0.45, 8.2, -0.15, 0.85, 0.48, 0.1, 0x1d4ed8);
      b.box(-4.35, 0.9, 1.75, 0.26, 2.45, 0.26, 0x92400e);
      b.box(-4.35, 3.25, 1.75, 1.65, 0.48, 1.65, 0x16a34a);
      return true;
    }

    case 'vi16synagogue': {
      // Crystal Gade hillside terrace & cobblestone steps
      b.box(0, 0, 0, 10.4, 0.85, 8.6, 0x4d7c0f);
      b.box(0, 0.85, 0.2, 8.8, 0.42, 6.8, 0xd6d3d1);
      b.box(0, 1.27, 2.95, 3.6, 0.32, 1.35, 0xe7e5e4); // Entry stairs
      const stone = 0xa8a29e;
      const stoneWarm = 0xd6cfc2;
      const white = 0xf8fafc;
      const redRoof = 0xb91c1c;
      // Cutaway courtyard & iconic sacred pure-white Caribbean SAND FLOOR sanctuary!
      b.box(0, 1.27, 0.75, 5.6, 0.22, 3.6, 0xfef3c7); // Fine white beach sand floor
      // Hand-cut volcanic fieldstone walls with crisp white quoins
      b.box(0, 1.27, -1.65, 6.4, 2.95, 2.65, stone);
      b.box(-3.05, 1.27, 0.55, 0.55, 2.75, 2.85, stoneWarm);
      b.box(3.05, 1.27, 0.55, 0.55, 2.75, 2.85, stoneWarm);
      for (const qx of [-3.22, 3.22]) {
        for (const qy of [1.45, 2.25, 3.05, 3.85]) {
          b.box(qx, qy, -0.35, 0.34, 0.42, 0.34, white);
          b.box(qx, qy, -2.95, 0.34, 0.42, 0.34, white);
        }
      }
      // Mahogany Ark (Aron Kodesh) & glowing golden Star of David sanctuary window
      b.box(0, 1.49, -0.32, 1.45, 2.05, 0.45, 0x78350f);
      b.box(0, 2.45, -0.08, 0.92, 0.92, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Mahogany pews & glowing brass menorahs standing on the sand floor
      for (const px of [-1.75, 1.75]) {
        b.box(px, 1.49, 0.45, 1.35, 0.55, 0.48, 0x92400e);
        b.box(px, 1.49, 1.35, 1.35, 0.55, 0.48, 0x92400e);
      }
      b.box(0, 1.49, 0.95, 0.85, 0.68, 0.65, 0x78350f); // Central reading bimah
      b.box(0, 2.17, 0.95, 0.32, 0.42, 0.18, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Four-column classical stone portico at front
      for (const cx of [-2.15, -0.78, 0.78, 2.15]) {
        b.box(cx, 1.27, 2.15, 0.32, 2.75, 0.32, white);
      }
      b.box(0, 4.02, 2.15, 5.4, 0.38, 0.55, white);
      // Distinctive Caribbean terracotta-red stepped hipped roof
      b.box(0, 4.22, -1.55, 7.1, 0.48, 3.45, redRoof);
      b.box(0, 4.7, -1.55, 5.6, 0.48, 2.45, 0xdc2626);
      b.box(0, 5.18, -1.55, 3.8, 0.42, 1.45, redRoof);
      // Tropical bougainvillea & hillside palms framing Synagogue Hill
      for (const [tx, tz] of [[-4.1, 2.25], [4.1, 2.25]]) {
        b.box(tx, 1.27, tz, 0.95, 0.75, 0.95, 0xbe185d);
        b.box(tx, 2.02, tz, 0.65, 0.55, 0.65, 0xec4899);
      }
      return true;
    }

    case 'vi16coralworld': {
      // Clear reef seabed & vibrant living coral garden beneath translucent turquoise sea
      b.box(0, 0, 0, 10.8, 0.55, 8.8, 0xfde68a); // Sandy coral seafloor
      // Colorful living brain & staghorn coral heads on seabed
      for (const [cx, cz, col] of [
        [-0.8, 2.35, 0xf97316], [1.85, 2.15, 0xec4899], [3.35, -1.65, 0xa855f7],
        [0.45, -2.55, 0xfacc15], [3.25, 1.45, 0x14b8a6], [-0.45, -1.95, 0xf43f5e],
      ]) {
        b.box(cx, 0.55, cz, 0.78, 0.65, 0.78, col);
        b.box(cx, 1.2, cz, 0.45, 0.38, 0.45, col);
      }
      // Translucent turquoise Caribbean water column around the tower
      b.box(1.15, 0.55, 0, 8.5, 1.95, 8.6, 0x06b6d4, { opacity: 0.52 });
      b.box(1.15, 2.42, 0, 8.3, 0.14, 8.4, 0x38bdf8, { opacity: 0.72 });
      // Rocky Coki Point headland on left edge
      b.box(-4.15, 0.55, 0, 2.5, 2.45, 5.8, 0x78716c);
      b.box(-4.25, 3.0, -0.4, 2.15, 0.55, 4.6, 0x15803d);
      // Offshore pedestrian bridge linking Coki Point to the Undersea Observatory Tower!
      b.box(-1.65, 2.75, 0, 3.65, 0.32, 1.35, 0xd6d3d1);
      b.box(-1.65, 3.07, 0.58, 3.65, 0.38, 0.14, 0xf8fafc);
      b.box(-1.65, 3.07, -0.58, 3.65, 0.38, 0.14, 0xf8fafc);
      b.box(-2.25, 0.55, 0, 0.48, 2.2, 0.95, 0x94a3b8); // Bridge pier
      // Iconic 3-story cylindrical Undersea Observatory Tower extending 15 ft underwater!
      const white = 0xf8fafc;
      const teal = 0x0d9488;
      // Submerged base & glowing 360-degree underwater glass viewing gallery
      b.box(1.45, 0.55, 0, 2.85, 0.55, 2.85, 0x94a3b8);
      b.box(1.45, 1.1, 0, 2.55, 1.25, 2.55, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.75 });
      b.box(1.45, 1.1, 0, 2.72, 1.25, 0.32, white); // Vertical glass mullions
      b.box(1.45, 1.1, 0, 0.32, 1.25, 2.72, white);
      // Sea-level mid entrance deck & upper open-air panoramic observatory ring
      b.box(1.45, 2.35, 0, 3.15, 0.45, 3.15, white);
      b.box(1.45, 2.8, 0, 2.35, 1.65, 2.35, white);
      b.box(1.45, 4.45, 0, 3.45, 0.42, 3.45, 0xe2e8f0); // Upper panoramic walkway deck
      b.box(1.45, 4.87, 0, 2.65, 1.35, 2.65, 0x7dd3fc, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      // Stepped conical teal observatory roof & beacon mast
      b.box(1.45, 6.22, 0, 3.65, 0.42, 3.65, teal);
      b.box(1.45, 6.64, 0, 2.65, 0.42, 2.65, 0x14b8a6);
      b.box(1.45, 7.06, 0, 1.45, 0.42, 1.45, teal);
      b.box(1.45, 7.48, 0, 0.24, 1.15, 0.24, white);
      // Tiny golden & blue reef fish swimming right outside the submerged windows!
      b.box(3.45, 1.55, 0.65, 0.48, 0.22, 0.16, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      b.box(0.05, 1.65, 1.85, 0.46, 0.22, 0.16, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.5 });
      return true;
    }

    case 'vi16paradisepoint': {
      // Havensight azure harbor edge at base & steep stepped emerald Flag Hill rising to 700 ft!
      b.box(-3.65, 0, 0, 3.5, 0.65, 8.6, 0x0284c7);
      b.box(-3.65, 0.63, 0, 3.2, 0.14, 8.2, 0x38bdf8, { opacity: 0.72 });
      // Lower boarding station at Havensight foot
      b.box(-3.45, 0.65, 0.2, 2.25, 1.35, 2.65, 0xf8fafc);
      b.box(-3.45, 2.0, 0.2, 2.55, 0.38, 2.95, 0xdc2626);
      // Rising green slopes of Flag Hill
      b.box(-0.75, 0, 0, 3.2, 1.55, 8.2, 0x15803d);
      b.box(1.55, 0, 0, 3.2, 3.15, 7.8, 0x16a34a);
      b.box(3.55, 0, 0, 3.4, 4.75, 7.2, 0x15803d);
      // Tall mid-slope steel Skyride cableway support pylon
      b.box(0.15, 1.55, 0.2, 0.58, 4.55, 0.58, 0x64748b);
      b.box(0.15, 5.75, 0.2, 0.45, 0.35, 2.55, 0x94a3b8); // Crossarm cable sheaves
      // Stepped aerial steel haul cables climbing diagonally from Havensight to Paradise Point!
      for (let i = 0; i < 9; i++) {
        const cx = -3.0 + i * 0.78;
        const cy = 2.4 + i * 0.46;
        b.box(cx, cy, 0.85, 0.84, 0.12, 0.12, 0x334155);
        b.box(cx, cy, -0.45, 0.84, 0.12, 0.12, 0x334155);
      }
      // Vibrant red-and-gold suspended aerial tramway gondola cabins gliding mid-air!
      b.box(-1.45, 2.55, 0.85, 1.05, 0.82, 0.78, 0xdc2626);
      b.box(-1.45, 2.85, 0.85, 1.1, 0.36, 0.82, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(-1.45, 3.37, 0.85, 0.16, 0.42, 0.16, 0x475569);
      b.box(1.45, 4.18, -0.45, 1.05, 0.82, 0.78, 0xeab308);
      b.box(1.45, 4.48, -0.45, 1.1, 0.36, 0.82, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      b.box(1.45, 5.0, -0.45, 0.16, 0.42, 0.16, 0x475569);
      // 700-foot Paradise Point timber summit overlook terrace & Bushwacker pavilion
      b.box(3.45, 4.75, 0.15, 3.65, 0.42, 5.6, 0x92400e); // Cantilevered timber viewing deck
      b.box(1.72, 5.17, 0.15, 0.18, 0.55, 5.4, 0xf8fafc); // Panoramic white safety railing
      b.box(3.85, 5.17, -1.25, 2.35, 1.55, 2.35, 0xfef3c7); // Summit pavilion
      b.box(3.85, 6.72, -1.25, 2.75, 0.48, 2.75, 0xdc2626); // Red Caribbean pavilion roof
      b.box(3.85, 7.2, -1.25, 1.75, 0.38, 1.75, 0xb91c1c);
      // Flamboyant crimson-orange hillside trees dotting Flag Hill
      for (const [tx, ty, tz] of [[-0.65, 1.55, -2.5], [1.65, 3.15, 2.65], [3.65, 4.75, 2.55]]) {
        b.box(tx, ty, tz, 0.28, 1.15, 0.28, 0x78350f);
        b.box(tx, ty + 1.05, tz, 1.35, 0.65, 1.35, 0xea580c);
      }
      return true;
    }

    case 'vi16fortfrederik': {
      // St. Croix sunset western sea & Frederiksted deepwater cruise pier extending outward
      b.box(0, 0, 2.55, 10.8, 0.68, 3.6, 0x0284c7);
      b.box(0, 0.66, 2.55, 10.4, 0.16, 3.2, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -1.35, 10.8, 0.95, 4.6, 0x65a30d); // Waterfront lawn
      // Frederiksted white concrete deepwater pier jutting into azure sea
      b.box(2.85, 0.68, 2.65, 1.85, 0.45, 3.7, 0xe2e8f0);
      for (const pz of [1.45, 2.75, 4.05]) {
        b.box(2.1, 1.13, pz, 0.16, 0.65, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // Iconic bright CRIMSON-RED 1760 Fort Frederik with crisp white corner pilasters!
      const crimson = 0xdc2626;
      const crimsonDark = 0x991b1b;
      const white = 0xf8fafc;
      b.box(-1.05, 0.95, -1.25, 6.2, 2.45, 3.65, crimson);
      // Forward angular sea bastion & flanking corner bastions with white quoins
      b.box(-3.85, 0.95, 0.45, 1.95, 2.65, 1.85, crimsonDark);
      b.box(1.55, 0.95, 0.45, 1.95, 2.65, 1.85, crimsonDark);
      for (const px of [-4.78, -2.92, 0.62, 2.48]) {
        b.box(px, 0.95, 1.32, 0.28, 2.68, 0.28, white);
      }
      // Crisp white top parapet molding & red battlements
      b.box(-1.05, 3.4, -1.25, 6.45, 0.25, 3.88, white);
      // Central iconic Emancipation Bell Archway & inner courtyard monument
      b.box(-1.05, 0.95, 0.62, 1.55, 1.85, 0.26, 0x451a03);
      b.box(-1.05, 3.65, 0.42, 2.15, 1.65, 0.72, crimson);
      b.box(-1.05, 4.15, 0.42, 0.78, 0.85, 0.78, 0xf8fafc); // Open arched belfry silhouette
      b.box(-1.05, 4.35, 0.42, 0.42, 0.42, 0.42, 0xd97706); // Brass fort bell
      b.box(-1.05, 5.3, 0.42, 2.35, 0.28, 0.85, white);
      // Emancipation 1848 bronze freedom memorial & palms on the seafront promenade
      b.box(-1.05, 0.95, 1.95, 0.95, 0.62, 0.95, 0xd6d3d1);
      b.box(-1.05, 1.57, 1.95, 0.38, 1.15, 0.38, 0xb45309);
      b.box(-4.35, 0.95, -2.65, 0.26, 2.65, 0.26, 0x92400e);
      b.box(-4.35, 3.55, -2.65, 1.75, 0.52, 1.75, 0x16a34a);
      return true;
    }

    case 'vi16whimwindmill': {
      // Sunlit St. Croix pastoral estate lawn & raised terrace
      b.box(0, 0, 0, 10.8, 0.95, 8.8, 0x4d7c0f);
      b.box(0, 0.95, -0.45, 9.8, 0.35, 7.2, 0x65a30d);
      const coral = 0xe7e5e4;
      const coralWarm = 0xd6d3d1;
      const roof = 0x7c2d12;
      // LEFT: Towering tapered coral-stone St. Croix SUGAR WINDMILL with 4 sweeping lattice sails!
      b.box(-2.75, 1.3, -0.85, 2.75, 1.55, 2.75, coralWarm);
      b.box(-2.75, 2.85, -0.85, 2.35, 1.55, 2.35, coral);
      b.box(-2.75, 4.4, -0.85, 1.95, 1.55, 1.95, coralWarm);
      b.box(-2.75, 5.95, -0.85, 1.65, 0.95, 1.65, coral);
      b.box(-2.75, 6.9, -0.85, 1.85, 0.75, 1.85, 0x57534e); // Conical timber mill cap
      b.box(-2.75, 7.65, -0.85, 1.15, 0.52, 1.15, 0x44403c);
      // Four sweeping wooden lattice sails mounted to front hub
      b.box(-2.75, 6.7, 0.25, 0.48, 0.48, 0.65, 0x78350f);
      b.box(-2.75, 6.7, 0.55, 0.32, 4.95, 0.16, 0x92400e); // Vertical sail spar
      b.box(-2.75, 6.7, 0.55, 4.95, 0.32, 0.16, 0x92400e); // Horizontal sail spar
      b.box(-2.45, 8.2, 0.58, 0.58, 1.65, 0.1, 0xfef3c7); // Sail canvas panels
      b.box(-3.05, 5.2, 0.58, 0.58, 1.65, 0.1, 0xfef3c7);
      b.box(-1.25, 7.0, 0.58, 1.65, 0.58, 0.1, 0xfef3c7);
      b.box(-4.25, 6.4, 0.58, 1.65, 0.58, 0.1, 0xfef3c7);
      // Historic coral-stone rum boiling-house wing & black stone chimney behind windmill
      b.box(-3.85, 1.3, -2.85, 2.85, 1.65, 1.85, coralWarm);
      b.box(-3.85, 2.95, -2.85, 3.05, 0.38, 2.05, roof);
      b.box(-4.55, 1.3, -2.85, 1.15, 4.15, 1.15, 0x44403c);
      // RIGHT: Iconic oval-ended Neo-Classical Estate Whim Great House ringed by a dry moat!
      b.box(2.05, 1.3, 0.85, 5.45, 0.32, 4.45, 0x57534e); // Recessed dry moat perimeter
      b.box(2.05, 1.5, 0.85, 4.45, 1.95, 2.85, coral); // Main Neo-Classical coral-stone body
      b.box(-0.18, 1.5, 0.85, 0.85, 1.95, 2.15, coralWarm); // Curved west apse end
      b.box(4.28, 1.5, 0.85, 0.85, 1.95, 2.15, coralWarm); // Curved east apse end
      for (const wx of [0.85, 1.65, 2.45, 3.25]) {
        b.box(wx, 2.1, 2.3, 0.45, 0.95, 0.12, 0x1e293b); // Arched shuttered openings
      }
      b.box(2.05, 3.45, 0.85, 5.15, 0.35, 3.25, 0xf8fafc); // White parapet balustrade
      b.box(2.05, 3.8, 0.85, 4.55, 0.65, 2.65, roof);
      b.box(2.05, 4.45, 0.85, 3.25, 0.45, 1.65, 0x9a3412);
      // Stone entrance bridge crossing dry moat + framing Crucian flamboyant trees
      b.box(2.05, 1.5, 2.65, 1.25, 0.35, 1.25, 0xe7e5e4);
      for (const [tx, tz] of [[-4.35, 2.55], [4.35, -2.55]]) {
        b.box(tx, 1.3, tz, 0.34, 1.65, 0.34, 0x78350f);
        b.box(tx, 2.85, tz, 1.65, 0.85, 1.65, 0xea580c);
      }
      return true;
    }

    case 'vi16reefbay': {
      // Lush St. John Reef Bay rainforest canyon floor & sacred emerald reflecting pool
      b.box(0, 0, 0, 10.6, 0.75, 8.8, 0x14532d);
      b.box(0.25, 0.58, 1.65, 6.2, 0.35, 4.2, 0x0d9488); // Sacred emerald reflecting pool
      b.box(0.25, 0.86, 1.65, 5.6, 0.12, 3.6, 0x2dd4bf, { opacity: 0.78 });
      // Steep dark blue-grey volcanic basalt canyon cliff rising behind the pool
      const basalt = 0x334155;
      const basaltDark = 0x1e293b;
      b.box(0, 0.75, -2.05, 9.6, 4.45, 3.4, basalt);
      b.box(-2.85, 0.75, -0.85, 3.2, 3.65, 2.8, basaltDark);
      b.box(3.25, 0.75, -0.95, 2.8, 3.95, 2.8, basaltDark);
      b.box(0, 5.2, -2.25, 8.4, 1.35, 2.6, 0x15803d); // Mossy canyon crest
      // Smooth wet basalt petroglyph shelf overhanging the pool with GLOWING Taino faces & spirals!
      b.box(-0.55, 0.95, -0.25, 4.2, 2.35, 0.95, basaltDark);
      // Three distinct pale carved pre-Columbian Taino faces/spirals etched in relief
      for (const fx of [-1.85, -0.55, 0.75]) {
        b.box(fx, 1.65, 0.26, 0.88, 1.05, 0.12, 0xe2e8f0, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
        b.box(fx - 0.18, 2.15, 0.34, 0.16, 0.16, 0.08, 0x0f172a); // Carved Taino eyes
        b.box(fx + 0.18, 2.15, 0.34, 0.16, 0.16, 0.08, 0x0f172a);
        b.box(fx, 1.82, 0.34, 0.36, 0.12, 0.08, 0x0f172a); // Carved Taino mouth
      }
      // Shimmering silver mountain waterfall plunging down right flank into pool!
      b.box(2.15, 0.95, -0.28, 1.15, 4.35, 0.45, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.65 });
      b.box(2.15, 0.92, 0.25, 1.65, 0.42, 0.95, 0xf8fafc); // Foaming white splash
      // Towering St. John kapok tree & arching rainforest ferns overhanging the shrine
      b.box(-3.65, 4.4, -1.65, 0.58, 2.85, 0.58, 0x78350f);
      b.box(-2.85, 6.75, -1.25, 4.45, 0.88, 3.2, 0x16a34a);
      b.box(3.45, 4.7, -1.45, 0.52, 2.45, 0.52, 0x78350f);
      b.box(2.95, 6.65, -1.15, 3.65, 0.82, 2.8, 0x22c55e);
      // Mossy viewing stones along foreground hiking trail
      b.box(-3.45, 0.75, 2.75, 1.45, 0.72, 1.25, 0x64748b);
      b.box(3.65, 0.75, 2.95, 1.25, 0.58, 1.15, 0x475569);
      return true;
    }

    case 'vi16waterisland': {
      // Crystal turquoise Druif Bay & powdery curving white crescent of Honeymoon Beach
      b.box(0, 0, 1.85, 10.8, 0.95, 5.2, 0x06b6d4);
      b.box(0, 0.92, 1.85, 10.4, 0.18, 4.8, 0x22d3ee, { opacity: 0.75 });
      b.box(0, 0, -1.85, 10.8, 1.25, 4.2, 0xfef3c7); // Powdery white sand crescent
      b.box(-3.65, 0.95, 0.45, 3.2, 0.48, 2.2, 0xfef3c7); // Curved west sandbar tip
      // Verdant Carolina Point hillside rising on right flank crowned by WWII Fort Segarra!
      b.box(3.15, 1.25, -1.85, 4.45, 2.65, 4.15, 0x15803d);
      b.box(3.35, 3.9, -1.95, 3.45, 1.25, 3.05, 0x16a34a);
      // Concrete 1944 WWII observation bunker & subterranean casemate terrace of Fort Segarra
      b.box(3.35, 5.15, -1.85, 2.65, 1.35, 2.15, 0x94a3b8);
      b.box(3.35, 5.82, -0.76, 1.75, 0.3, 0.14, 0x0f172a); // Slotted observation slit
      b.box(3.35, 6.5, -1.85, 2.85, 0.32, 2.35, 0x64748b);
      b.box(1.55, 2.65, -2.55, 1.65, 1.15, 1.45, 0x94a3b8); // Lower WWII battery bunker
      // Colorful Honeymoon Beach shack bar & picnic umbrellas on the crescent sand
      b.box(-1.65, 1.25, -1.55, 2.75, 1.45, 1.75, 0x0ea5e9);
      b.box(-1.65, 2.7, -1.55, 3.15, 0.45, 2.15, 0xf59e0b);
      b.box(-3.45, 1.25, -0.25, 0.14, 1.25, 0.14, 0xe2e8f0);
      b.box(-3.45, 2.38, -0.25, 1.35, 0.26, 1.35, 0xf43f5e); // Bright coral beach umbrella
      // Leaning coconut palms shading Honeymoon Beach
      for (const [px, pz] of [[-4.25, -1.85], [0.25, -2.15], [-0.45, -2.55], [-3.25, -2.65]]) {
        b.box(px, 1.25, pz, 0.26, 2.75, 0.26, 0x92400e);
        b.box(px, 3.88, pz, 1.85, 0.48, 1.85, 0x22c55e);
      }
      // White catamaran sailboat & cruising sloop anchored in glassy Druif Bay
      b.box(0.45, 0.98, 2.25, 2.55, 0.44, 0.44, 0xf8fafc); // Twin catamaran hulls
      b.box(0.45, 0.98, 3.15, 2.55, 0.44, 0.44, 0xf8fafc);
      b.box(0.45, 1.42, 2.7, 1.95, 0.24, 1.25, 0xe2e8f0); // Catamaran deck
      b.box(0.45, 1.66, 2.7, 0.14, 2.65, 0.14, 0x64748b); // Mast
      b.box(1.05, 2.2, 2.7, 1.15, 1.85, 0.12, 0xffffff); // Crisp white mainsail
      b.box(-2.95, 0.98, 2.85, 2.05, 0.45, 0.78, 0xfef08a); // Second anchored sloop
      b.box(-2.95, 1.43, 2.85, 0.12, 2.15, 0.12, 0x64748b);
      return true;
    }

    // ==========================================
    // 🇻🇬 BRITISH VIRGIN ISLANDS (+8)
    // ==========================================
    case 'vg16coppermine': {
      // Crashing Atlantic waves below rugged dark volcanic headland of Copper Mine Point
      b.box(0, 0, 2.75, 10.8, 0.72, 3.2, 0x0369a1);
      b.box(0, 0.7, 1.45, 10.2, 0.28, 0.95, 0xf8fafc); // Breaking white surf spray
      b.box(0, 0, -1.15, 10.8, 1.75, 5.4, 0x57534e); // Volcanic sea cliff
      b.box(0, 1.75, -1.35, 9.6, 0.68, 4.6, 0x65a30d); // Dry windswept headland turf
      const stone = 0x78716c;
      const stoneLight = 0xa8a29e;
      const rust = 0x9a3412;
      // Iconic towering tapered 1838 CORNISH STONE ENGINE-HOUSE CHIMNEY!
      b.box(-2.15, 2.43, -1.15, 2.05, 2.05, 2.05, stone);
      b.box(-2.15, 4.48, -1.15, 1.68, 1.95, 1.68, stoneLight);
      b.box(-2.15, 6.43, -1.15, 1.32, 1.85, 1.32, stone);
      b.box(-2.15, 8.28, -1.15, 1.05, 0.95, 1.05, 0x9a3412); // Red-brick chimney crown
      // Ruined arched masonry boiler house & engine walls beside chimney
      b.box(1.25, 2.43, -1.35, 3.65, 2.65, 0.55, stoneLight); // Back wall
      b.box(-0.35, 2.43, -0.15, 0.55, 2.35, 2.45, stone);
      b.box(2.85, 2.43, -0.25, 0.55, 2.05, 2.25, stone);
      // Weathered stone arched doorway & rusted copper-ore flywheel
      b.box(1.25, 2.43, 0.85, 0.72, 1.85, 0.52, stoneLight);
      b.box(2.65, 2.43, 0.85, 0.72, 1.65, 0.52, stoneLight);
      b.box(1.95, 4.15, 0.85, 2.05, 0.42, 0.52, stone);
      b.box(1.05, 2.75, -0.35, 1.35, 1.35, 0.24, rust); // Rusted mine engine wheel
      // Dark timber-framed mine shaft entrance & emerald copper-oxide mineral rocks
      b.box(-3.65, 2.43, 0.45, 1.35, 1.45, 1.15, 0x1e293b);
      b.box(-3.65, 3.88, 0.45, 1.65, 0.28, 1.25, 0x78350f);
      b.box(3.85, 2.43, 0.55, 0.85, 0.62, 0.85, 0x0d9488); // Malachite copper-green ore boulders
      // Wild coastal barrel cacti along Copper Mine Point
      for (const [cx, cz] of [[4.25, -1.45], [-4.35, -2.35]]) {
        b.box(cx, 2.43, cz, 0.42, 1.25, 0.42, 0x15803d);
        b.box(cx + 0.35, 2.95, cz, 0.32, 0.55, 0.32, 0x16a34a);
      }
      return true;
    }

    case 'vg16gordapeak': {
      // Layered 414 m Virgin Gorda dry-forest mountain peak overlooking North Sound
      b.box(0, 0, 0, 10.6, 1.05, 8.8, 0x14532d);
      b.box(0, 1.05, 0, 8.6, 1.15, 7.2, 0x15803d);
      b.box(0, 2.2, 0, 6.4, 1.15, 5.4, 0x16a34a);
      b.box(0, 3.35, 0, 4.4, 0.72, 3.8, 0x22c55e); // Summit clearing
      // Tall elevated timber-and-steel Gorda Peak National Park Observation Tower!
      const timber = 0x92400e;
      const timberDark = 0x78350f;
      const steel = 0x475569;
      for (const [tx, tz] of [[-1.15, -1.05], [1.15, -1.05], [-1.15, 1.05], [1.15, 1.05]]) {
        b.box(tx, 4.07, tz, 0.32, 4.15, 0.32, timberDark);
      }
      // Mid-level landing deck & zig-zag climbing stairs
      b.box(0, 5.95, 0, 2.75, 0.28, 2.55, timber);
      b.box(-1.55, 4.95, 0.35, 0.78, 0.22, 1.55, timber);
      b.box(1.55, 6.85, -0.35, 0.78, 0.22, 1.55, timber);
      // Cross-bracing struts
      b.box(0, 5.0, 1.05, 2.2, 0.18, 0.16, steel);
      b.box(0, 5.0, -1.05, 2.2, 0.18, 0.16, steel);
      b.box(0, 7.1, 1.05, 2.2, 0.18, 0.16, steel);
      // Upper 360-degree panoramic timber observation deck & protective shelter roof
      b.box(0, 8.15, 0, 3.55, 0.35, 3.35, timber);
      b.box(0, 8.5, 1.58, 3.55, 0.58, 0.16, 0xd97706); // Front railing
      b.box(0, 8.5, -1.58, 3.55, 0.58, 0.16, 0xd97706);
      b.box(-1.68, 8.5, 0, 0.16, 0.58, 3.1, 0xd97706);
      b.box(1.68, 8.5, 0, 0.16, 0.58, 3.1, 0xd97706);
      // Shaded canopy lookout hip roof over upper deck
      b.box(0, 9.75, 0, 3.85, 0.36, 3.65, 0x15803d);
      b.box(0, 10.11, 0, 2.45, 0.36, 2.25, 0x166534);
      // Surrounding mahogany & white cedar dry-forest canopy trees + wild pink orchids
      for (const [cx, cy, cz] of [[-3.35, 2.2, 1.85], [3.35, 2.2, -1.65], [-2.95, 2.2, -2.05], [3.15, 2.2, 1.95]]) {
        b.box(cx, cy, cz, 0.35, 1.95, 0.35, 0x78350f);
        b.box(cx, cy + 1.85, cz, 1.95, 1.15, 1.95, 0x15803d);
      }
      b.box(-0.65, 4.07, 2.25, 0.85, 0.65, 0.85, 0x78716c); // Stone trailhead cairn
      b.box(1.85, 3.35, 2.05, 0.55, 0.55, 0.55, 0xec4899); // Rare Virgin Gorda orchid bloom
      return true;
    }

    case 'vg16callwoodrum': {
      // Cane Garden Bay sandy yard & verdant Tortola hillside backdrop
      b.box(0, 0, 0, 10.6, 0.78, 8.8, 0xe7dcc8);
      b.box(0, 0.78, -2.95, 10.6, 0.65, 2.6, 0x15803d);
      // 400-year-old rough coral-stone Callwood Rum Distillery building!
      const stone = 0xa8a29e;
      const stoneDark = 0x78716c;
      const tin = 0x64748b;
      const rustTin = 0x9a3412;
      b.box(-0.65, 0.78, -0.75, 6.2, 2.65, 3.65, stone);
      // Open arched stone tasting doorway & glowing copper pot still visible inside
      b.box(-0.65, 0.78, 1.1, 1.65, 1.75, 0.25, 0x451a03);
      b.box(-0.65, 1.25, 1.18, 0.88, 1.05, 0.32, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.6 }); // Glowing copper still
      // Weathered corrugated tin & rust-patina gabled roof
      b.box(-0.65, 3.43, -0.75, 6.75, 0.42, 4.15, tin);
      b.box(-0.65, 3.85, -0.75, 5.45, 0.45, 2.85, rustTin);
      b.box(-0.65, 4.3, -0.75, 3.85, 0.42, 1.55, tin);
      // Iconic tall coral-stone boiler smokestack chimney on left flank
      b.box(-3.65, 0.78, -1.65, 1.35, 5.45, 1.35, stoneDark);
      b.box(-3.65, 6.23, -1.65, 1.52, 0.32, 1.52, 0x44403c);
      // Aged charred-oak Arundel Rum barrels stacked in the sunlit courtyard!
      for (const [bx, by, bz] of [
        [2.75, 0.78, 1.25], [3.65, 0.78, 1.25], [3.2, 1.68, 1.25],
        [2.95, 0.78, 2.35], [3.85, 0.78, 2.35],
      ]) {
        b.box(bx, by, bz, 0.78, 0.9, 0.78, 0x78350f);
        b.box(bx, by + 0.22, bz, 0.84, 0.12, 0.84, 0x1e293b); // Iron barrel hoops
        b.box(bx, by + 0.62, bz, 0.84, 0.12, 0.84, 0x1e293b);
      }
      // Freshly harvested green sugarcane bundle cart in front yard
      b.box(-2.85, 0.78, 2.45, 1.85, 0.55, 1.15, 0x92400e);
      b.box(-2.85, 1.33, 2.45, 1.65, 0.52, 0.92, 0x65a30d);
      // Swaying Cane Garden Bay coconut palms
      for (const [px, pz] of [[-4.35, 2.45], [4.25, -1.85]]) {
        b.box(px, 0.78, pz, 0.28, 3.05, 0.28, 0x92400e);
        b.box(px, 3.72, pz, 1.95, 0.52, 1.95, 0x16a34a);
      }
      return true;
    }

    case 'vg16qebridge': {
      // Luminous aquamarine Beef Island Channel flowing north-south under the span!
      b.box(0, 0, 0, 10.8, 0.65, 8.8, 0x0284c7);
      b.box(0, 0.62, 0, 10.4, 0.16, 8.4, 0x22d3ee, { opacity: 0.78 });
      // Twin sandy coastal abutments: Tortola East End (left) & Beef Island (right)
      b.box(-4.25, 0.65, 0, 2.45, 1.55, 5.2, 0xfef3c7);
      b.box(-4.35, 2.2, -1.45, 2.15, 0.55, 2.15, 0x16a34a);
      b.box(4.25, 0.65, 0, 2.45, 1.55, 5.2, 0xfef3c7);
      b.box(4.35, 2.2, 1.45, 2.15, 0.55, 2.15, 0x16a34a);
      // Concrete bridge piers flanking the navigation channel
      b.box(-2.75, 0.65, 0, 0.85, 1.75, 2.55, 0x94a3b8);
      b.box(2.75, 0.65, 0, 0.85, 1.75, 2.55, 0x94a3b8);
      // Sleek two-lane Queen Elizabeth II Bridge roadway deck spanning the channel
      b.box(0, 2.25, 0, 10.4, 0.42, 2.25, 0x475569);
      b.box(0, 2.67, 1.05, 10.4, 0.35, 0.14, 0xf8fafc); // Crisp white bridge guardrails
      b.box(0, 2.67, -1.05, 10.4, 0.35, 0.14, 0xf8fafc);
      for (const dx of [-3.6, -1.8, 0, 1.8, 3.6]) {
        b.box(dx, 2.68, 0, 0.85, 0.06, 0.14, 0xfacc15); // Road centerline
      }
      // Iconic twin white coastal tied-arch steel ribs curving cleanly above the deck!
      const archPts: [number, number][] = [
        [-2.4, 2.7], [-1.7, 3.55], [-0.9, 4.25], [0.0, 4.55], [0.9, 4.25], [1.7, 3.55], [2.4, 2.7],
      ];
      for (const [ax, ay] of archPts) {
        b.box(ax, ay, 1.05, 0.82, 0.36, 0.24, 0xf8fafc);
        b.box(ax, ay, -1.05, 0.82, 0.36, 0.24, 0xf8fafc);
        // Vertical suspender rods down to roadway
        b.box(ax, 2.67, 1.05, 0.1, ay - 2.67, 0.1, 0xcbd5e1);
        b.box(ax, 2.67, -1.05, 0.1, ay - 2.67, 0.1, 0xcbd5e1);
      }
      // Top cross-bracing struts between the twin arches
      for (const bx of [-0.9, 0.0, 0.9]) {
        b.box(bx, 4.45, 0, 0.24, 0.22, 2.1, 0xe2e8f0);
      }
      // White BVI sailing skiff gliding through the turquoise channel right beside the bridge!
      b.box(0.25, 0.68, 2.85, 0.72, 0.42, 1.95, 0xf8fafc);
      b.box(0.25, 1.1, 2.85, 0.12, 1.85, 0.12, 0x64748b);
      b.box(0.25, 1.45, 3.25, 0.1, 1.35, 0.88, 0xffffff);
      return true;
    }

    case 'vg16willyt': {
      // Calm crystal-turquoise anchorage of The Bight & Norman Island green hillside backdrop!
      b.box(0, 0, 0.45, 10.8, 0.95, 8.0, 0x0284c7);
      b.box(0, 0.92, 0.45, 10.4, 0.18, 7.6, 0x06b6d4, { opacity: 0.76 });
      b.box(0, 0, -3.55, 10.8, 2.15, 1.85, 0x15803d); // Lush Norman Island shoreline ridge
      b.box(-2.45, 2.15, -3.65, 4.4, 1.05, 1.45, 0x16a34a);
      // Legendary 100-foot mahogany two-deck floating schooner "The Willy T"!
      const hull = 0x451a03;
      const teak = 0x92400e;
      const cream = 0xfef3c7;
      b.box(0, 0.95, 0.35, 6.8, 1.25, 2.65, hull); // Deep wooden schooner hull
      b.box(3.75, 1.18, 0.35, 1.35, 0.98, 1.75, hull); // Tapered bow
      b.box(4.85, 2.08, 0.35, 1.65, 0.24, 0.24, teak); // Long projecting bowsprit
      b.box(-3.65, 1.18, 0.35, 1.15, 1.25, 2.25, hull); // Transom stern
      b.box(0, 2.2, 0.35, 7.1, 0.26, 2.85, teak); // Main teak walkaround deck
      // Main saloon tavern cabin with warm glowing bar windows
      b.box(-0.35, 2.46, 0.35, 4.65, 1.45, 2.25, cream);
      for (const wx of [-1.85, -0.85, 0.15, 1.15]) {
        b.box(wx, 2.95, 1.5, 0.58, 0.55, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
        b.box(wx, 2.95, -0.8, 0.58, 0.55, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Famous UPPER SUN-DECK & top-deck plunge diving platform!
      b.box(-0.35, 3.91, 0.35, 5.05, 0.3, 2.55, teak);
      b.box(-0.35, 4.21, 1.55, 4.85, 0.45, 0.14, 0xf8fafc); // Upper jump rail
      b.box(-0.35, 4.21, -0.85, 4.85, 0.45, 0.14, 0xf8fafc);
      b.box(-2.45, 4.12, 1.95, 0.82, 0.18, 0.98, 0xd97706); // Famous leaping plank!
      // Twin tall rigged schooner masts, cross-yards & glowing festive deck string lights!
      b.box(-1.55, 4.21, 0.35, 0.24, 4.05, 0.24, 0x78350f);
      b.box(1.75, 2.2, 0.35, 0.24, 5.45, 0.24, 0x78350f);
      b.box(1.75, 5.75, 0.35, 0.18, 0.18, 2.45, teak);
      b.box(-1.55, 7.2, 0.35, 0.95, 0.55, 0.12, 0x0f172a); // Iconic pirate flag pennant
      b.box(-1.55, 7.4, 0.43, 0.28, 0.22, 0.08, 0xf8fafc);
      // Warm glowing string lights strung between the schooner masts
      for (const lx of [-0.95, -0.25, 0.45, 1.15]) {
        b.box(lx, 6.2, 0.35, 0.24, 0.24, 0.24, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.0 });
      }
      // Bobbing bareboat sailor dinghies & moored sloop in The Bight
      b.box(-2.25, 0.98, 2.95, 1.55, 0.42, 0.85, 0xe2e8f0);
      b.box(1.95, 0.98, 3.05, 2.15, 0.48, 0.92, 0x38bdf8);
      return true;
    }

    case 'vg16foxysbar': {
      // Great Harbour turquoise water (front), golden beach & emerald Jost Van Dyke hillside (back)
      b.box(0, 0, 2.35, 10.6, 0.95, 4.0, 0x0284c7);
      b.box(0, 0.92, 2.35, 10.2, 0.16, 3.6, 0x38bdf8, { opacity: 0.74 });
      b.box(0, 0, -1.75, 10.6, 1.25, 4.4, 0xfde68a);
      b.box(0, 1.25, -3.55, 10.6, 1.55, 1.45, 0x15803d); // Jost Van Dyke green hillside backdrop
      // Iconic open-air timber Foxy's Tamarind Bar pavilion & weathered cedar shingle roof!
      const cedar = 0x78350f;
      const deck = 0x92400e;
      b.box(-1.05, 1.25, -1.35, 5.85, 0.38, 3.55, deck); // Open-air plank floor
      for (const [px, pz] of [[-3.65, 0.15], [-1.05, 0.15], [1.55, 0.15], [-3.65, -2.85], [1.55, -2.85]]) {
        b.box(px, 1.63, pz, 0.28, 2.15, 0.28, cedar);
      }
      b.box(-1.05, 1.63, -1.95, 3.95, 1.25, 1.05, 0x451a03); // Legendary wooden bar counter
      // Stepped cedar-shingle Caribbean tavern roof
      b.box(-1.05, 3.78, -1.35, 6.45, 0.48, 4.05, cedar);
      b.box(-1.05, 4.26, -1.35, 5.05, 0.48, 2.85, 0x92400e);
      b.box(-1.05, 4.74, -1.35, 3.35, 0.42, 1.55, cedar);
      // Colorful rainbow banner of international yacht club burgees strung across front eaves!
      const burgeeCols = [0xdc2626, 0xfacc15, 0x2563eb, 0x16a34a, 0xf97316, 0xec4899, 0x06b6d4];
      for (let i = 0; i < burgeeCols.length; i++) {
        b.box(-3.25 + i * 0.72, 3.35, 0.48, 0.48, 0.42, 0.12, burgeeCols[i]);
      }
      // Sprawling shade TAMARIND TREE beside the tavern (namesake of Foxy's Tamarind Bar!)
      b.box(3.45, 1.25, -1.45, 0.68, 2.85, 0.68, 0x78350f);
      b.box(3.35, 3.95, -1.45, 3.45, 1.25, 3.15, 0x15803d);
      b.box(3.15, 5.05, -1.45, 2.35, 0.82, 2.15, 0x16a34a);
      // Great Harbour weathered wooden dinghy pier jutting into turquoise harbor + moored yachts
      b.box(1.45, 0.95, 2.15, 1.45, 0.62, 3.65, 0x92400e);
      b.box(3.45, 1.0, 2.55, 1.05, 0.52, 2.35, 0xf8fafc); // Moored sailboat
      b.box(3.45, 1.52, 2.55, 0.14, 2.45, 0.14, 0x64748b);
      b.box(-2.45, 1.0, 2.45, 1.75, 0.45, 0.95, 0xf59e0b); // Sailor dinghy & runabout
      return true;
    }

    case 'vg16loblollybay': {
      // Flat coral-atoll Anegada shoreline & glowing neon-turquoise Horseshoe Reef shallows
      b.box(0, 0, 0, 10.8, 0.88, 8.8, 0x06b6d4);
      b.box(0, 0.85, 0, 10.4, 0.18, 8.4, 0x22d3ee, { opacity: 0.78 });
      // Low bleached coral-sand north shore strip of Loblolly Bay & coral reef ridge
      b.box(-1.35, 0.85, -2.05, 8.2, 0.65, 4.3, 0xfef9c3);
      for (const [rx, rz, col] of [[-3.85, 3.25, 0xf97316], [-1.85, 3.55, 0xfacc15], [3.65, 3.25, 0x14b8a6]]) {
        b.box(rx, 0.65, rz, 1.35, 0.45, 1.15, col);
      }
      // Breezy thatched driftwood beach cabana & lobster-grill deck facing Loblolly reef
      b.box(-2.85, 1.5, -2.05, 2.95, 0.32, 2.45, 0x92400e);
      for (const [px, pz] of [[-4.05, -1.15], [-1.65, -1.15], [-4.05, -2.95], [-1.65, -2.95]]) {
        b.box(px, 1.82, pz, 0.24, 1.65, 0.24, 0x78350f);
      }
      b.box(-2.85, 3.47, -2.05, 3.45, 0.52, 2.85, 0xd97706); // Palm-thatch roof
      b.box(-2.85, 3.99, -2.05, 2.35, 0.45, 1.85, 0xb45309);
      // ICONIC ANEGADA PINK CONCH SHELL MOUNDS rising dramatically out of the shallow turquoise flats!
      const conchPink = 0xf472b6;
      const conchCream = 0xfce7f3;
      const conchCoral = 0xfb7185;
      // Primary towering Conch Shell Island
      b.box(2.35, 0.88, 1.15, 4.25, 0.98, 3.75, conchCream);
      b.box(2.35, 1.86, 1.15, 3.35, 0.92, 2.95, conchPink);
      b.box(2.25, 2.78, 1.15, 2.35, 0.85, 2.05, conchCoral);
      b.box(2.15, 3.63, 1.15, 1.45, 0.65, 1.25, conchCream);
      // Secondary twin pink conch mound along the eastern flats
      b.box(-0.75, 0.88, 2.25, 2.55, 0.82, 2.25, conchPink);
      b.box(-0.75, 1.7, 2.25, 1.65, 0.68, 1.45, conchCream);
      // Wooden Anegada lobster-fisherman skiff anchored beside the mounds
      b.box(-3.05, 0.94, 1.75, 2.25, 0.48, 0.95, 0xf8fafc);
      b.box(-3.05, 1.24, 1.75, 2.05, 0.18, 0.98, 0x0284c7);
      // Coastal sea-grape shrubs & solitary atoll coconut palms
      for (const [px, pz] of [[-0.15, -2.55], [2.45, -2.85]]) {
        b.box(px, 1.5, pz, 0.26, 2.65, 0.26, 0x92400e);
        b.box(px, 4.05, pz, 1.85, 0.52, 1.85, 0x22c55e);
      }
      b.box(1.35, 1.5, -2.85, 1.75, 0.85, 1.45, 0x16a34a);
      return true;
    }

    case 'vg16deadmansbay': {
      // Luminous Sir Francis Drake Channel waters & sweeping golden Deadman's Bay crescent
      b.box(0, 0, 1.65, 10.8, 0.95, 5.4, 0x0284c7);
      b.box(0, 0.92, 1.65, 10.4, 0.18, 5.0, 0x38bdf8, { opacity: 0.74 });
      // Mile-long curved golden sand crescent embraced by twin emerald Peter Island headlands
      b.box(0, 0, -1.75, 10.6, 1.25, 3.8, 0xfde68a);
      b.box(-4.15, 1.25, -0.95, 2.65, 2.55, 4.6, 0x15803d); // West emerald headland
      b.box(-4.35, 3.8, -1.45, 2.05, 1.25, 3.0, 0x16a34a);
      b.box(4.25, 1.25, -1.45, 2.45, 2.15, 3.8, 0x15803d); // East rocky point
      b.box(4.35, 3.4, -1.85, 1.85, 0.95, 2.4, 0x16a34a);
      // Solar-powered Cooper/Peter Island timber eco-pavilion & rum-bar pier!
      b.box(2.05, 1.25, -1.65, 3.25, 1.55, 2.25, 0xfef3c7);
      b.box(2.05, 2.8, -1.65, 3.65, 0.45, 2.65, 0x1e3a8a); // Dark-blue solar panel eco-roof!
      b.box(2.05, 3.25, -1.65, 2.85, 0.14, 1.95, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.4 });
      b.box(2.05, 0.95, 1.15, 1.35, 0.62, 2.95, 0x92400e); // Waterfront eco-dock
      // Arching grove of tall coconut palms curving along Deadman's Bay sandbar
      for (const [px, pz] of [[-2.45, -1.45], [-1.35, -1.95], [-0.25, -2.15], [-2.05, -2.45], [-0.95, -2.75]]) {
        b.box(px, 1.25, pz, 0.24, 2.55, 0.24, 0x92400e);
        b.box(px, 3.75, pz, 1.65, 0.45, 1.65, 0x22c55e);
      }
      // Two bright white sailing sloops anchored serenely in Sir Francis Drake Channel
      for (const [sx, sz, sailCol] of [[-1.65, 2.35, 0xffffff], [0.85, 3.05, 0xfef08a]]) {
        b.box(sx, 0.98, sz, 2.25, 0.48, 0.85, 0xf8fafc);
        b.box(sx, 1.46, sz, 0.14, 2.45, 0.14, 0x64748b);
        b.box(sx + 0.52, 1.92, sz, 1.12, 1.75, 0.12, sailCol);
      }
      return true;
    }

    // ==========================================
    // 🇸🇽 SINT MAARTEN (+8)
    // ==========================================
    case 'sx16fortwillem': {
      // Steep emerald Fort Hill rising dramatically above Philipsburg & Great Bay
      b.box(0, 0, 0, 10.6, 1.05, 8.8, 0x15803d);
      b.box(0, 1.05, 0, 8.4, 1.25, 7.0, 0x16a34a);
      b.box(0, 2.3, 0, 6.4, 1.05, 5.4, 0x4d7c0f);
      // 1801 octagonal coral-stone masonry bastion walls of Fort Willem I!
      const stone = 0xa8a29e;
      const stoneDark = 0x78716c;
      b.box(0, 3.35, 0, 5.45, 1.75, 4.15, stone);
      b.box(0, 3.35, 0, 4.15, 1.75, 5.15, stoneDark);
      b.box(0, 3.55, 0, 4.45, 1.65, 3.35, 0x65a30d); // Open grassy inner parade
      // Historic stone cannon embrasures & twin black harbor cannons
      for (const cx of [-1.45, 1.45]) {
        b.box(cx, 4.85, 2.35, 0.34, 0.34, 0.95, 0x1e293b);
      }
      // Whitewashed hilltop Fort Willem signal lookout tower & glowing maritime beacon!
      b.box(0.85, 3.35, -0.65, 2.05, 3.65, 2.05, 0xf8fafc);
      b.box(0.85, 7.0, -0.65, 2.35, 0.35, 2.35, 0x1d4ed8);
      b.box(0.85, 7.35, -0.65, 1.45, 0.95, 1.45, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.7 });
      b.box(0.85, 8.3, -0.65, 1.65, 0.35, 1.65, 0xdc2626);
      b.box(0.85, 8.65, -0.65, 0.16, 1.45, 0.16, 0x94a3b8); // Signal radio mast
      // Sint Maarten red-white-blue flag fluttering proudly from the west rampart
      b.box(-1.85, 5.1, 0.45, 0.16, 2.95, 0.16, 0xe2e8f0);
      b.box(-1.25, 7.55, 0.45, 1.15, 0.35, 0.12, 0xdc2626);
      b.box(-1.25, 7.2, 0.45, 1.15, 0.35, 0.12, 0x1d4ed8);
      b.box(-1.62, 7.35, 0.48, 0.38, 0.55, 0.1, 0xf8fafc);
      return true;
    }

    case 'sx16cupecoycliffs': {
      // Deep cobalt-turquoise Caribbean swells crashing against Cupecoy's golden sandstone coast!
      b.box(0, 0, 2.05, 10.8, 0.68, 4.8, 0x0369a1);
      b.box(0, 0.66, 2.05, 10.4, 0.16, 4.4, 0x38bdf8, { opacity: 0.76 });
      b.box(0, 0.72, 0.15, 9.6, 0.25, 1.25, 0xfef3c7); // Pocket white sand cove
      // Stratified honey-gold & sunset-ochre Cupecoy limestone cliffs!
      const ochre = 0xd97706;
      const honey = 0xf59e0b;
      const sandstone = 0xfbbf24;
      const caveDark = 0x451a03;
      // Left massive terraced sunset cliff
      b.box(-2.85, 0.68, -2.05, 5.2, 1.75, 4.1, ochre);
      b.box(-2.95, 2.43, -2.15, 4.85, 1.55, 3.85, honey);
      b.box(-3.05, 3.98, -2.25, 4.45, 1.35, 3.55, sandstone);
      b.box(-3.05, 5.33, -2.35, 4.25, 0.55, 3.25, 0x65a30d); // Dry green cliff-top scrub
      // Carved shadowy Cupecoy beach cave grotto under overhanging golden ledge
      b.box(-2.15, 0.85, -0.05, 2.15, 1.65, 1.05, caveDark);
      b.box(-2.15, 2.5, 0.15, 2.75, 0.95, 1.45, honey); // Overhanging sandstone brow
      // Right sculpted sea-cliff arch jutting out into turquoise waves!
      b.box(1.35, 0.68, -1.65, 2.15, 3.65, 3.15, ochre);
      b.box(4.05, 0.68, -0.55, 1.65, 3.35, 2.45, honey);
      b.box(2.75, 3.35, -0.95, 3.65, 1.15, 2.35, sandstone); // Natural sandstone arch bridge
      b.box(2.65, 4.5, -1.15, 3.15, 0.52, 1.95, 0x65a30d);
      // Glowing amber sunset light bounce & foaming surf around the sea arch
      b.box(2.75, 0.72, 0.45, 2.45, 0.22, 1.25, 0xf8fafc);
      b.box(-0.15, 0.95, 0.45, 0.14, 1.15, 0.14, 0xe2e8f0);
      b.box(-0.15, 1.95, 0.45, 1.25, 0.24, 1.25, 0x0ea5e9); // Pocket-cove sun umbrella
      return true;
    }

    case 'sx16drawbridge': {
      // Narrow stone-lined Simpson Bay Lagoon entrance channel flowing north-south!
      b.box(0, 0, 0, 10.8, 0.92, 8.8, 0x0284c7);
      b.box(0, 0.88, 0, 10.4, 0.18, 8.4, 0x38bdf8, { opacity: 0.75 });
      // Twin stone channel jetties & asphalt road approaches on left and right banks
      b.box(-3.85, 0.92, 0, 3.25, 1.55, 6.2, 0x94a3b8);
      b.box(3.85, 0.92, 0, 3.25, 1.55, 6.2, 0x94a3b8);
      b.box(-3.85, 2.47, 0, 3.25, 0.28, 2.35, 0x334155);
      b.box(3.85, 2.47, 0, 3.25, 0.28, 2.35, 0x334155);
      // Waiting vibrant island car paused at the drawbridge gate & east waterfront cafe!
      b.box(-4.05, 2.75, 0.35, 1.25, 0.65, 0.85, 0xf59e0b);
      b.box(3.85, 2.47, 2.15, 2.05, 1.35, 1.55, 0xfef3c7);
      b.box(3.85, 3.82, 2.15, 2.35, 0.38, 1.85, 0xdc2626);
      // Flashing red-and-white Dutch traffic boom gates halting cars during bridge opening
      b.box(-2.65, 2.75, 1.15, 0.22, 1.25, 0.22, 0xf8fafc);
      b.box(-2.65, 3.39, 0, 0.18, 0.18, 2.25, 0xdc2626);
      b.box(-2.65, 4.06, 1.15, 0.28, 0.28, 0.28, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      // Elevated blue-and-white Simpson Bay bridge operator control tower on left bank!
      b.box(-3.65, 2.47, -2.05, 1.75, 2.35, 1.65, 0xf8fafc);
      b.box(-3.65, 4.82, -2.05, 2.05, 1.05, 1.95, 0x7dd3fc, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
      b.box(-3.65, 5.87, -2.05, 2.25, 0.38, 2.15, 0x1d4ed8);
      // ICONIC LIFTED BASCULE DRAWBRIDGE LEAF raised steeply skyward (~55 deg) in stepped steel segments!
      const bridgeBlue = 0x1d4ed8;
      for (let i = 0; i < 6; i++) {
        const bx = -2.25 + i * 0.42;
        const by = 2.55 + i * 0.68;
        b.box(bx, by, 0, 0.58, 0.72, 2.15, bridgeBlue);
        b.box(bx + 0.12, by + 0.1, 0, 0.46, 0.58, 1.85, 0x475569);
      }
      // Tall white superyacht gliding smoothly right through the opened lagoon channel!
      b.box(0.95, 0.96, 0.35, 1.55, 0.92, 4.85, 0xf8fafc); // Sleek mega-yacht hull
      b.box(0.95, 1.88, 0.15, 1.35, 0.85, 2.85, 0xe2e8f0); // Upper yacht saloon
      b.box(0.95, 2.18, 0.15, 1.42, 0.35, 1.95, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.4 });
      b.box(0.95, 2.73, 0.45, 0.18, 4.25, 0.18, 0xcbd5e1); // Towering white superyacht mast!
      b.box(0.95, 6.05, 0.45, 0.12, 0.12, 1.15, 0xe2e8f0);
      return true;
    }

    case 'sx16saltpond': {
      // Shimmering rose-pink & silvery-white 1631 Great Salt Pond evaporation basins!
      b.box(0, 0, 0, 10.8, 0.95, 8.8, 0xfbcfe8); // Rose-pink mineral brine
      b.box(-2.55, 0.88, -1.75, 4.6, 0.18, 3.6, 0xf472b6, { opacity: 0.72 });
      b.box(2.55, 0.88, 1.75, 4.6, 0.18, 3.6, 0xe0f2fe, { opacity: 0.78 });
      // Geometric historic hand-built coral-stone dikes dividing the salt pans
      const dike = 0xa8a29e;
      b.box(0, 0.95, 0, 10.6, 0.55, 0.85, dike); // Central east-west dike
      b.box(0, 0.95, 0, 0.85, 0.55, 8.6, dike); // Central north-south dike
      b.box(0, 0.95, -4.05, 10.6, 0.68, 0.75, 0x78716c);
      // Gleaming stepped crystalline WHITE SEA-SALT PYRAMIDS piled along the harvest platforms!
      const salt = 0xffffff;
      const saltShade = 0xf1f5f9;
      for (const [sx, sz, h] of [[-2.75, 1.95, 1.15], [-0.95, 2.45, 0.85], [2.45, -1.65, 1.2]]) {
        b.box(sx, 0.95, sz, 2.25 * h, 0.68 * h, 2.25 * h, saltShade);
        b.box(sx, 0.95 + 0.68 * h, sz, 1.55 * h, 0.68 * h, 1.55 * h, salt);
        b.box(sx, 0.95 + 1.36 * h, sz, 0.85 * h, 0.62 * h, 0.85 * h, salt);
      }
      // Historic Dutch salt-weighing stone shed on the central dike & wooden harvest cart
      b.box(-3.65, 0.95, -1.45, 2.15, 1.55, 1.85, 0xe7dcc8);
      b.box(-3.65, 2.5, -1.45, 2.45, 0.45, 2.15, 0xb91c1c);
      b.box(-1.55, 1.5, 0, 4.25, 0.18, 0.68, 0x92400e);
      b.box(-1.35, 1.68, 0, 0.95, 0.48, 0.58, 0x78350f);
      b.box(-1.35, 2.12, 0, 0.68, 0.28, 0.42, salt); // Mound of salt in cart
      // Slender white egrets wading gracefully in the shimmering pink pond
      for (const [ex, ez] of [[2.65, 2.15], [3.55, 1.35]]) {
        b.box(ex, 0.95, ez, 0.14, 0.72, 0.14, 0x475569);
        b.box(ex, 1.67, ez, 0.48, 0.36, 0.3, 0xffffff);
        b.box(ex + 0.26, 1.9, ez, 0.26, 0.14, 0.12, 0xf59e0b);
      }
      // Green Philipsburg hills rising along back rim
      b.box(-3.55, 0.95, -3.55, 3.6, 2.25, 1.75, 0x15803d);
      b.box(3.25, 0.95, -3.55, 4.0, 2.55, 1.75, 0x16a34a);
      return true;
    }

    case 'sx16oysterpond': {
      // Sheltered turquoise Oyster Pond lagoon encircled by outer Atlantic barrier reef!
      b.box(0, 0, 0, 10.8, 0.95, 8.8, 0x0284c7);
      b.box(-0.65, 0.92, 0, 8.2, 0.18, 7.6, 0x14b8a6, { opacity: 0.78 }); // Calm emerald-turquoise basin
      // Outer foaming coral barrier reef & narrow reef-cut entrance on right (east) side
      b.box(4.45, 0.95, -2.55, 1.75, 0.68, 3.55, 0xf8fafc); // Foaming reef north arm
      b.box(4.45, 0.95, 2.75, 1.75, 0.68, 3.15, 0xf8fafc); // Foaming reef south arm
      // Golden Dawn Beach curve & lush green headland on left flank
      b.box(-3.45, 0.95, 0, 3.95, 0.95, 8.4, 0xfde68a);
      b.box(-4.25, 1.9, -1.95, 2.45, 2.05, 4.6, 0x15803d);
      b.box(-4.35, 3.95, -2.35, 1.95, 0.95, 3.2, 0x16a34a);
      // Iconic red-roofed Dutch-Caribbean Oyster Pond marina pavilions along waterfront!
      for (const [mx, mz, wallCol] of [[-2.75, 2.35, 0xfef3c7], [-2.75, 0.05, 0xe0f2fe], [-2.75, -2.25, 0xfecdd3]]) {
        b.box(mx, 1.9, mz, 2.05, 1.45, 1.75, wallCol);
        b.box(mx, 3.35, mz, 2.35, 0.45, 2.05, 0xdc2626); // Crisp red Caribbean hip roof
        b.box(mx, 3.8, mz, 1.45, 0.38, 1.15, 0xb91c1c);
      }
      // Timber marina finger piers reaching out into the calm basin
      b.box(-0.25, 0.95, 1.55, 3.55, 0.48, 0.85, 0x92400e);
      b.box(-0.45, 0.95, -0.95, 3.05, 0.48, 0.85, 0x92400e);
      // Sleek cruising sailboats moored cleanly along the Oyster Pond piers
      for (const [bx, bz, hullCol] of [[0.85, 0.35, 0xf8fafc], [0.55, -2.15, 0xfef08a], [2.45, 2.35, 0xf8fafc]]) {
        b.box(bx, 0.98, bz, 2.15, 0.48, 0.82, hullCol);
        b.box(bx, 1.46, bz, 0.14, 2.55, 0.14, 0x64748b);
        b.box(bx + 0.48, 1.95, bz, 0.98, 1.65, 0.1, 0xffffff);
      }
      return true;
    }

    case 'sx16guanabay': {
      // Rugged windward Atlantic ocean & wild Guana Bay sandy curve
      b.box(0, 0, 2.35, 10.8, 0.72, 4.0, 0x0369a1);
      b.box(0, 0.7, 2.35, 10.4, 0.16, 3.6, 0x0ea5e9, { opacity: 0.75 });
      b.box(-3.65, 0, -1.75, 3.45, 1.05, 4.6, 0xfde68a); // Wild windward sand beach
      // Dramatic dark black-basalt volcanic ledges enclosing DEVIL'S CUPPER NATURAL POOL!
      const basalt = 0x1e293b;
      const basaltLight = 0x334155;
      b.box(1.45, 0, -1.35, 7.2, 1.95, 5.4, basalt);
      // Raised volcanic rim framing the sunken emerald-turquoise tidal cauldron
      b.box(1.45, 1.95, -3.55, 6.8, 1.55, 1.35, basaltLight);
      b.box(-1.55, 1.95, -1.15, 1.45, 1.15, 3.65, basalt);
      b.box(4.45, 1.95, -1.15, 1.35, 1.35, 3.65, basaltLight);
      b.box(1.45, 1.95, 0.95, 6.2, 0.65, 0.95, basalt); // Lower seaward splash lip
      // Sunken glowing emerald-turquoise Devil's Cupper tidal swimming basin!
      b.box(1.45, 1.75, -1.15, 4.45, 0.45, 3.15, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.45 });
      b.box(1.45, 2.15, -1.15, 4.15, 0.12, 2.85, 0x2dd4bf, { opacity: 0.8 });
      // Dramatic soaring white Atlantic sea-spray plumes cascading over the basalt rim!
      b.box(2.35, 2.45, 1.15, 1.25, 1.55, 0.75, 0xf8fafc, { opacity: 0.9 });
      b.box(0.45, 2.25, 1.15, 0.95, 1.15, 0.65, 0xe0f2fe, { opacity: 0.85 });
      // Wind-swept green headland scrub & prickly-pear cacti perched atop the cliff
      b.box(1.45, 3.5, -3.65, 6.2, 0.55, 1.15, 0x15803d);
      for (const [cx, cz] of [[-0.65, -3.55], [3.55, -3.55], [4.55, -2.15]]) {
        b.box(cx, 4.05, cz, 0.38, 1.15, 0.38, 0x16a34a);
        b.box(cx + 0.3, 4.45, cz, 0.28, 0.48, 0.28, 0x22c55e);
      }
      return true;
    }

    case 'sx16colebay': {
      // Shimmering turquoise Simpson Bay Lagoon far below steep Cole Bay Hill!
      b.box(0, 0, 2.85, 10.8, 0.62, 3.1, 0x0284c7);
      b.box(0, 0.6, 2.85, 10.4, 0.16, 2.7, 0x22d3ee, { opacity: 0.78 });
      // Steep terraced emerald Cole Bay Hill mountain ridge
      b.box(0, 0, -1.15, 10.8, 2.15, 5.6, 0x15803d);
      b.box(0, 2.15, -1.65, 9.6, 1.45, 4.4, 0x16a34a);
      // Winding asphalt Cole Bay switchback highway climbing past the overlook
      b.box(-3.15, 2.15, 0.55, 4.2, 0.25, 1.65, 0x475569);
      b.box(2.95, 3.6, -2.55, 4.6, 0.25, 1.65, 0x475569);
      b.box(-0.35, 3.6, -2.55, 2.8, 0.25, 1.65, 0x475569);
      // Iconic Harold Jack Panorama Terrace with crisp white stone balustrade parapet!
      b.box(0, 3.6, -0.35, 7.2, 0.45, 2.95, 0xe7e5e4);
      b.box(0, 4.05, 1.05, 7.2, 0.62, 0.26, 0xf8fafc); // Panoramic white parapet wall
      for (const px of [-3.2, -1.6, 0, 1.6, 3.2]) {
        b.box(px, 4.05, 1.05, 0.36, 0.78, 0.36, 0xd6d3d1); // Balustrade stone posts
      }
      // Twin colorful Dutch-Caribbean viewing pergolas flanking the terrace
      for (const [gx, roofCol] of [[-2.35, 0x0ea5e9], [2.35, 0xf59e0b]]) {
        b.box(gx - 0.75, 4.05, -0.95, 0.22, 1.85, 0.22, 0xf8fafc);
        b.box(gx + 0.75, 4.05, -0.95, 0.22, 1.85, 0.22, 0xf8fafc);
        b.box(gx - 0.75, 4.05, 0.25, 0.22, 1.85, 0.22, 0xf8fafc);
        b.box(gx + 0.75, 4.05, 0.25, 0.22, 1.85, 0.22, 0xf8fafc);
        b.box(gx, 5.9, -0.35, 2.15, 0.36, 1.85, roofCol);
        b.box(gx, 6.26, -0.35, 1.35, 0.32, 1.15, roofCol);
      }
      // Central brass four-island compass rose orientation pedestal
      b.box(0, 4.05, 0.15, 0.85, 0.92, 0.85, 0x78716c);
      b.box(0, 4.97, 0.15, 1.05, 0.16, 1.05, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      return true;
    }

    case 'sx16cruiseterminal': {
      // Sparkling cobalt Great Bay waters around Pointe Blanche deepwater cruise pier
      b.box(0, 0, 0, 10.8, 0.68, 8.8, 0x0369a1);
      b.box(0, 0.66, 0, 10.4, 0.16, 8.4, 0x0ea5e9, { opacity: 0.72 });
      // Concrete Dr. Wathey deepwater cruise quay & Harbor Village promenade (left-back)
      b.box(-2.45, 0.68, -1.65, 5.8, 0.65, 5.2, 0xd6d3d1);
      b.box(2.25, 0.68, -0.95, 3.65, 0.55, 1.65, 0xcbd5e1); // Deepwater pier finger
      // Pastel Dutch-gabled Harbor Village waterfront shops (canary yellow, coral pink, mint)!
      for (const [hx, col, roofCol] of [[-4.05, 0xfde047, 0xdc2626], [-2.25, 0xfb7185, 0x1d4ed8], [-0.45, 0x6ee7b7, 0xd97706]]) {
        b.box(hx, 1.33, -2.75, 1.55, 1.55, 1.65, col);
        b.box(hx, 2.88, -2.75, 1.65, 0.45, 1.75, roofCol);
        b.box(hx, 3.33, -2.75, 1.05, 0.42, 1.15, roofCol); // Stepped Dutch gable peak
      }
      // MASSIVE multi-deck white-and-navy Caribbean mega-cruise liner docked right at the pier!
      const white = 0xf8fafc;
      const navy = 0x1e3a8a;
      b.box(1.35, 0.72, 1.65, 7.6, 1.25, 2.25, navy); // Deep-blue ocean-liner hull
      b.box(5.35, 0.88, 1.65, 1.25, 1.05, 1.35, navy); // Sharp sculpted bow
      b.box(1.15, 1.97, 1.65, 7.2, 1.15, 2.35, white); // Promenade & balcony decks 1-2
      b.box(0.85, 3.12, 1.65, 6.2, 1.05, 2.15, white); // Upper balcony decks 3-4
      b.box(0.55, 4.17, 1.65, 4.45, 0.78, 1.85, 0xe2e8f0); // Lido sun deck & bridge
      // Glowing rows of passenger cabin & promenade lights along the ship's side!
      for (const wx of [-1.85, -0.65, 0.55, 1.75, 2.95, 4.15]) {
        b.box(wx, 2.35, 2.85, 0.75, 0.35, 0.08, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
        b.box(wx - 0.35, 3.45, 2.75, 0.65, 0.32, 0.08, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.55 });
      }
      // Iconic sculpted cruise-liner funnel stack with cobalt & crimson stripes
      b.box(-0.75, 4.95, 1.65, 1.35, 1.45, 1.05, 0x1d4ed8);
      b.box(-0.75, 6.4, 1.65, 1.55, 0.38, 1.15, 0xdc2626);
      // Colorful Great Bay water-taxi ferry departing from left jetty toward Philipsburg
      b.box(-3.85, 0.72, 2.15, 1.85, 0.52, 0.92, 0xf59e0b);
      b.box(-3.85, 1.24, 2.15, 1.35, 0.38, 0.78, 0xf8fafc);
      return true;
    }

    // ==========================================
    // 🇲🇫 SAINT MARTIN (+8)
    // ==========================================
    case 'mf16baierouge': {
      // Luminous turquoise Anguilla Channel water & signature blush-rose coral sand crescent!
      b.box(0, 0, 1.55, 10.8, 0.95, 5.6, 0x06b6d4);
      b.box(0, 0.92, 1.55, 10.4, 0.18, 5.2, 0x22d3ee, { opacity: 0.78 });
      // Blush rose-tinted coral sand beach & lush Terres Basses headland behind
      b.box(-1.65, 0, -2.05, 7.6, 1.25, 4.2, 0xfecdd3);
      b.box(-2.45, 1.18, -0.55, 5.4, 0.26, 1.45, 0xfda4af);
      b.box(-2.75, 1.25, -3.55, 5.2, 1.65, 1.45, 0x15803d); // Terres Basses hillside
      // Iconic towering wave-carved Baie Rouge NATURAL LIMESTONE SEA ARCH!
      const lime = 0xe7e5e4;
      const limeWarm = 0xd6d3d1;
      b.box(1.35, 0.95, -1.65, 2.65, 3.85, 3.65, limeWarm); // Landward cliff pier
      b.box(4.15, 0.95, 1.15, 1.85, 3.65, 2.35, lime); // Seaward limestone pillar standing in water
      // High curved natural stone arch bridge spanning cleanly over turquoise water!
      b.box(2.75, 3.95, -0.25, 3.15, 1.25, 4.45, lime);
      b.box(2.75, 5.2, -0.45, 2.55, 0.62, 3.65, 0x16a34a); // Lush green scrub crowning the sea arch
      // Devil's Hole dark coastal cavern cleft behind arch
      b.box(2.85, 1.05, -3.05, 1.75, 1.95, 1.45, 0x1e293b);
      // Sea-grape trees, snorkel reef shelf & moored sailboat
      for (const [tx, tz] of [[-4.15, -2.25], [-1.95, -2.65]]) {
        b.box(tx, 1.25, tz, 0.35, 1.65, 0.35, 0x78350f);
        b.box(tx, 2.75, tz, 1.85, 0.98, 1.85, 0x15803d);
      }
      b.box(0.45, 0.85, 2.35, 1.75, 0.38, 1.35, 0xf43f5e); // Shallow living coral patch
      b.box(-2.65, 1.25, -1.45, 0.14, 1.15, 0.14, 0xf8fafc);
      b.box(-2.65, 2.25, -1.45, 1.35, 0.25, 1.35, 0xf43f5e); // Rose-red French beach parasol
      b.box(-2.45, 0.98, 2.55, 2.25, 0.46, 0.85, 0xf8fafc); // Anchored yacht
      b.box(-2.45, 1.44, 2.55, 0.12, 2.35, 0.12, 0x64748b);
      return true;
    }

    case 'mf16tintamarre': {
      // Crystal Saint Martin Marine Reserve waters surrounding uninhabited Tintamarre Island
      b.box(0, 0, 0, 10.8, 0.62, 8.8, 0x0284c7);
      b.box(0, 0.6, 0, 10.4, 0.16, 8.4, 0x22d3ee, { opacity: 0.76 });
      // Gleaming chalk-white stratified limestone cliffs along windward northern edge!
      const chalk = 0xf8fafc;
      const chalkShade = 0xe2e8f0;
      b.box(-2.15, 0.62, -2.05, 5.85, 2.45, 3.45, chalk);
      b.box(-2.35, 3.07, -2.25, 5.15, 1.15, 2.95, chalkShade);
      b.box(-2.35, 4.22, -2.35, 4.85, 0.52, 2.65, 0x4d7c0f); // Flat green plateau top ("Flat Island")
      // Famous mineral-rich ochre therapeutic mud bluff along eastern shore!
      b.box(1.95, 0.62, -1.95, 2.65, 1.95, 2.85, 0xd97706);
      b.box(2.15, 2.57, -2.15, 2.15, 0.52, 2.25, 0x65a30d);
      // Powdery untouched white sand crescent of Baie Blanche
      b.box(-0.65, 0.62, 0.25, 6.85, 0.45, 2.15, 0xfef9c3);
      // Submerged green sea-turtle silhouettes gliding over emerald seagrass beds!
      b.box(2.55, 0.52, 2.15, 2.45, 0.14, 2.25, 0x15803d, { opacity: 0.65 }); // Seagrass bed
      for (const [tx, tz] of [[2.15, 1.85], [3.15, 2.65]]) {
        b.box(tx, 0.68, tz, 0.55, 0.16, 0.68, 0x22c55e); // Green sea turtle shell
        b.box(tx, 0.68, tz + 0.42, 0.22, 0.14, 0.22, 0x86efac);
      }
      // White day-sail catamaran anchored peacefully off Baie Blanche
      b.box(-2.15, 0.68, 2.45, 2.45, 0.38, 0.42, 0xf8fafc);
      b.box(-2.15, 0.68, 3.35, 2.45, 0.38, 0.42, 0xf8fafc);
      b.box(-2.15, 1.06, 2.9, 1.85, 0.22, 1.25, 0xe2e8f0);
      b.box(-2.15, 1.28, 2.9, 0.12, 2.65, 0.12, 0x64748b);
      b.box(-1.55, 1.85, 2.9, 1.15, 1.85, 0.1, 0xffffff);
      return true;
    }

    case 'mf16marigotmarket': {
      // Marigot Bay azure marina edge & historic stone waterfront market plaza
      b.box(0, 0, 2.95, 10.6, 0.92, 2.8, 0x0284c7);
      b.box(0, 0.88, 2.95, 10.2, 0.18, 2.4, 0x38bdf8, { opacity: 0.74 });
      b.box(0, 0, -0.75, 10.6, 1.18, 6.0, 0xd6d3d1); // Cobblestone market square
      b.box(0, 1.18, 1.55, 10.6, 0.35, 0.45, 0x94a3b8); // Harbor stone seawall
      // Vibrant striped open-air Creole Market awning stalls packed with spices & tropical fruit!
      const stalls: [number, number, number, number][] = [
        [-3.55, 0.15, 0xf43f5e, 0xfacc15],
        [-1.15, 0.15, 0x06b6d4, 0xf8fafc],
        [1.25, 0.15, 0xf59e0b, 0x16a34a],
        [3.65, 0.15, 0xec4899, 0xfef08a],
      ];
      for (const [sx, sz, colA, colB] of stalls) {
        b.box(sx - 0.82, 1.18, sz - 0.65, 0.16, 1.55, 0.16, 0x78350f);
        b.box(sx + 0.82, 1.18, sz - 0.65, 0.16, 1.55, 0.16, 0x78350f);
        b.box(sx - 0.82, 1.18, sz + 0.65, 0.16, 1.55, 0.16, 0x78350f);
        b.box(sx + 0.82, 1.18, sz + 0.65, 0.16, 1.55, 0.16, 0x78350f);
        b.box(sx, 2.73, sz, 2.05, 0.28, 1.65, colA); // Striped tent canopy
        b.box(sx, 3.01, sz, 1.25, 0.22, 1.45, colB);
        b.box(sx, 1.18, sz, 1.45, 0.68, 0.85, 0x92400e); // Market counter
        b.box(sx - 0.35, 1.86, sz, 0.48, 0.32, 0.48, 0xea580c); // Mangoes & spices
        b.box(sx + 0.35, 1.86, sz, 0.48, 0.32, 0.48, 0x22c55e); // Limes & crafts
      }
      // Classic French-Creole gallery house & Marina Royale pastel patisserie behind plaza!
      b.box(-1.95, 1.18, -2.55, 5.45, 2.95, 2.35, 0xfef3c7);
      b.box(-1.95, 2.55, -1.32, 5.45, 0.26, 0.72, 0xf8fafc); // Second-story Creole balcony
      for (const wx of [-3.75, -2.55, -1.35, -0.15]) {
        b.box(wx, 2.85, -1.38, 0.58, 0.88, 0.14, 0x1d4ed8); // Iconic blue Creole shutters
      }
      b.box(-1.95, 4.13, -2.55, 5.85, 0.48, 2.75, 0xb91c1c); // Terracotta French hip roof
      b.box(-1.95, 4.61, -2.55, 4.25, 0.42, 1.75, 0xdc2626);
      // Adjacent pastel mint Marina Royale bakery & gallery
      b.box(2.75, 1.18, -2.55, 3.25, 2.45, 2.15, 0xa7f3d0);
      b.box(2.75, 3.63, -2.55, 3.55, 0.45, 2.45, 0x0284c7);
      // Marina Royale yacht masts & white hulls moored along Marigot seafront
      b.box(3.25, 0.96, 2.65, 2.25, 0.52, 0.92, 0xf8fafc);
      b.box(3.25, 1.48, 2.65, 0.14, 2.75, 0.14, 0x64748b);
      b.box(-2.45, 0.96, 2.75, 2.15, 0.48, 0.85, 0xfef08a);
      b.box(-2.45, 1.44, 2.75, 0.12, 2.45, 0.12, 0x64748b);
      return true;
    }

    case 'mf16borderobelisk': {
      // Open peaceful international highway crossing & Bellevue hillside border plaza
      b.box(0, 0, 0, 10.6, 1.05, 8.8, 0x15803d);
      b.box(0, 1.05, -3.45, 10.6, 1.65, 1.75, 0x16a34a); // Lush Bellevue hillside backdrop
      b.box(0, 1.05, 2.65, 10.6, 0.25, 2.45, 0x475569); // Open border highway (zero customs gates!)
      for (const rx of [-3.6, -1.8, 0, 1.8, 3.6]) {
        b.box(rx, 1.31, 2.65, 0.88, 0.06, 0.16, 0xf8fafc);
      }
      // Colorful island car driving freely across the open Franco-Dutch border!
      b.box(-1.65, 1.31, 2.95, 1.45, 0.62, 0.85, 0x0ea5e9);
      b.box(-1.65, 1.93, 2.95, 0.92, 0.42, 0.78, 0xe0f2fe);
      // Circular stepped limestone plaza of the 1648 Treaty of Concordia Monument
      b.box(0, 1.05, -0.85, 6.6, 0.48, 4.7, 0xd6d3d1);
      b.box(0, 1.53, -0.85, 4.6, 0.48, 3.4, 0xe7e5e4);
      // Tall stepped white-and-stone 1948 Tricentennial Commemorative Obelisk!
      const white = 0xf8fafc;
      const stone = 0xcbd5e1;
      b.box(0, 2.01, -0.85, 2.05, 1.25, 2.05, stone);
      b.box(0, 3.26, -0.85, 1.55, 2.25, 1.55, white);
      b.box(0, 5.51, -0.85, 1.12, 1.95, 1.12, white);
      b.box(0, 7.46, -0.85, 0.72, 1.05, 0.72, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 2.65, 0.18, 1.05, 0.62, 0.14, 0x1e3a8a); // Inscribed "1648" bronze/blue plaque
      // Twin curved welcoming stone wing walls flanking the obelisk
      b.box(-2.65, 1.53, -1.25, 1.85, 1.55, 0.65, stone);
      b.box(2.65, 1.53, -1.25, 1.85, 1.55, 0.65, stone);
      // LEFT FLAGPOLE: French Tricolore (Saint Martin)
      b.box(-3.65, 1.05, -0.55, 0.16, 4.65, 0.16, 0xe2e8f0);
      b.box(-3.35, 5.08, -0.55, 0.42, 0.72, 0.12, 0x1d4ed8);
      b.box(-2.93, 5.08, -0.55, 0.42, 0.72, 0.12, 0xffffff);
      b.box(-2.51, 5.08, -0.55, 0.42, 0.72, 0.12, 0xdc2626);
      // RIGHT FLAGPOLE: Sint Maarten banner
      b.box(3.65, 1.05, -0.55, 0.16, 4.65, 0.16, 0xe2e8f0);
      b.box(4.25, 5.45, -0.55, 1.15, 0.36, 0.12, 0xdc2626);
      b.box(4.25, 5.09, -0.55, 1.15, 0.36, 0.12, 0x1d4ed8);
      b.box(3.85, 5.27, -0.52, 0.38, 0.56, 0.1, 0xffffff);
      // Vibrant magenta bougainvillea planters & royal palms framing the peaceful border
      for (const [bx, bz] of [[-2.45, 0.85], [2.45, 0.85]]) {
        b.box(bx, 1.53, bz, 1.05, 0.82, 0.92, 0xbe185d);
        b.box(bx, 2.35, bz, 0.72, 0.52, 0.72, 0xec4899);
      }
      for (const [px, pz] of [[-4.45, -2.15], [4.45, -2.15]]) {
        b.box(px, 1.05, pz, 0.28, 3.15, 0.28, 0x92400e);
        b.box(px, 4.15, pz, 1.85, 0.52, 1.85, 0x22c55e);
      }
      return true;
    }

    case 'mf16amuseum': {
      // Breezy Quartier d'Orléans ridge & dry-stone botanical heritage garden terrace
      b.box(0, 0, 0, 10.6, 0.95, 8.8, 0x15803d);
      b.box(0, 0.95, -0.45, 8.6, 0.68, 6.2, 0x65a30d);
      b.box(0, 0.95, 2.75, 8.6, 0.65, 0.55, 0xa8a29e); // Hand-laid dry-stone garden wall
      // Restored 18th-century coral-stone estate house ("The Old House" / Amuseum Naturalis)!
      const stone = 0xe7dcc8;
      const white = 0xf8fafc;
      const shutter = 0x166534;
      const roof = 0xb91c1c;
      b.box(0, 1.63, -0.85, 5.85, 2.45, 3.65, stone);
      // Crisp white wraparound wooden Creole gallery veranda & balustrades
      b.box(0, 1.63, 1.25, 6.45, 0.32, 1.15, 0x92400e); // Veranda porch floor
      b.box(0, 1.95, 1.75, 6.45, 0.55, 0.14, white); // White railing
      for (const px of [-3.05, -1.55, 0.0, 1.55, 3.05]) {
        b.box(px, 1.95, 1.75, 0.22, 2.15, 0.22, white);
      }
      // Forest-green louvered Creole jalousie shutters & central arched entrance door
      b.box(0, 1.95, 1.0, 0.92, 1.65, 0.16, 0x78350f);
      for (const wx of [-2.15, -1.15, 1.15, 2.15]) {
        b.box(wx, 2.45, 1.0, 0.58, 0.98, 0.14, shutter);
      }
      // Steep crimson-red French-colonial hipped roof with central dormer window
      b.box(0, 4.08, -0.45, 6.95, 0.48, 4.85, roof);
      b.box(0, 4.56, -0.65, 5.45, 0.52, 3.65, 0xdc2626);
      b.box(0, 5.08, -0.75, 3.65, 0.48, 2.35, roof);
      b.box(0, 5.56, -0.85, 2.15, 0.36, 1.15, 0x991b1b);
      b.box(0, 4.65, 1.22, 1.15, 0.85, 0.65, white); // Front attic dormer
      // Native medicinal bush-tea garden beds & blossoming island flora in front yard
      for (const [gx, col] of [[-2.55, 0xf59e0b], [-0.85, 0xec4899], [1.45, 0xa855f7], [2.85, 0xfacc15]]) {
        b.box(gx, 1.63, 2.15, 1.15, 0.42, 0.85, 0x22c55e);
        b.box(gx, 2.05, 2.15, 0.65, 0.28, 0.55, col);
      }
      b.box(4.25, 0.95, -2.25, 0.32, 2.85, 0.32, 0x92400e);
      b.box(4.25, 3.7, -2.25, 1.95, 0.65, 1.95, 0x16a34a);
      return true;
    }

    case 'mf16happybay': {
      // Glassy emerald-turquoise cove of secluded, road-free Happy Bay!
      b.box(0, 0, 1.85, 10.8, 0.95, 5.0, 0x06b6d4);
      b.box(0, 0.92, 1.85, 10.4, 0.18, 4.6, 0x22d3ee, { opacity: 0.76 });
      // Golden curving sand crescent framed by twin steep emerald coastal headlands
      b.box(-1.15, 0, -1.75, 8.4, 1.25, 4.2, 0xfde68a);
      b.box(3.45, 0, -1.25, 3.85, 2.95, 5.6, 0x15803d); // Friar's Bay headland ridge
      b.box(3.65, 2.95, -1.65, 2.95, 1.35, 4.2, 0x16a34a);
      b.box(-4.45, 1.25, -2.25, 2.15, 1.85, 3.15, 0x15803d); // West green point
      // Scenic winding wooden-railed coastal hiking trail descending from Friar's Bay!
      b.box(2.45, 2.95, 0.15, 1.15, 0.24, 2.45, 0xd6d3d1);
      b.box(1.65, 2.05, 0.55, 1.15, 0.24, 1.65, 0xd6d3d1);
      b.box(1.95, 3.19, 0.15, 0.14, 0.62, 2.35, 0x92400e); // Timber trail handrail
      // Dense curving amphitheater of tall arching coconut palms (Happy Bay's signature!)
      const palms: [number, number, number][] = [
        [-4.15, -1.05, 2.85], [-3.15, -2.05, 3.15], [-1.95, -2.45, 2.95],
        [-0.75, -2.55, 3.25], [0.45, -2.35, 2.85], [-2.75, -3.15, 2.65],
      ];
      for (const [px, pz, ph] of palms) {
        b.box(px, 1.25, pz, 0.24, ph, 0.24, 0x92400e);
        b.box(px, 1.25 + ph, pz, 1.65, 0.45, 1.65, 0x22c55e);
        b.box(px, 1.65 + ph, pz, 0.92, 0.32, 0.92, 0x16a34a);
      }
      // Quiet cruising sloop & catamaran anchored peacefully in road-free Happy Bay
      b.box(-1.65, 0.98, 2.45, 2.35, 0.48, 0.85, 0xf8fafc);
      b.box(-1.65, 1.46, 2.45, 0.14, 2.65, 0.14, 0x64748b);
      b.box(-1.08, 1.98, 2.45, 1.12, 1.85, 0.1, 0xffffff);
      b.box(1.45, 0.98, 3.05, 2.15, 0.42, 1.15, 0xfef08a); // Catamaran deck
      return true;
    }

    case 'mf16creolerock': {
      // Crystal Grand Case Marine Reserve waters & shallow living coral reef shelf
      b.box(0, 0, 0, 10.8, 0.92, 8.8, 0x0284c7);
      b.box(0, 0.88, 0, 10.4, 0.18, 8.4, 0x06b6d4, { opacity: 0.72 });
      // Vibrant protected elkhorn & brain coral gardens ringing the rock underwater!
      for (const [cx, cz, col] of [
        [-2.85, 2.15, 0xf97316], [-1.15, 2.75, 0xec4899], [1.45, 2.45, 0xfacc15],
        [3.15, 1.35, 0xa855f7], [2.85, -1.95, 0xf43f5e], [-3.25, -1.45, 0x14b8a6],
      ]) {
        b.box(cx, 0.65, cz, 1.15, 0.55, 1.15, col);
      }
      // UNMISTAKABLE ROCHER CRÉOLE (Creole Rock) — jagged dark volcanic sea stack!
      const rock = 0x334155;
      const rockDark = 0x1e293b;
      const guano = 0xe2e8f0;
      b.box(-0.35, 0.92, -0.45, 5.65, 1.65, 4.45, rockDark);
      b.box(-0.65, 2.57, -0.55, 4.45, 1.75, 3.55, rock);
      b.box(-1.15, 4.32, -0.65, 2.85, 1.75, 2.45, rockDark); // Main dramatic crag pinnacle
      b.box(-1.25, 6.07, -0.65, 1.65, 1.35, 1.55, guano); // Pale white-streaked seabird peak!
      b.box(1.45, 2.57, -0.25, 1.95, 2.35, 2.05, rock); // Secondary volcanic spire
      b.box(1.55, 4.92, -0.25, 1.15, 0.95, 1.15, guano);
      // Nesting brown pelicans perched atop Creole Rock!
      for (const [px, py, pz] of [[-1.25, 7.42, -0.65], [1.55, 5.87, -0.25]]) {
        b.box(px, py, pz, 0.54, 0.44, 0.38, 0x78350f);
        b.box(px + 0.35, py + 0.14, pz, 0.34, 0.14, 0.14, 0xf59e0b);
      }
      // Eco-mooring buoy & twin Grand Case dive snorkel boats on the leeward side
      b.box(2.35, 0.96, 2.65, 2.45, 0.55, 1.15, 0xf8fafc);
      b.box(2.35, 1.51, 2.65, 1.65, 0.48, 0.98, 0x0ea5e9);
      b.box(-2.85, 0.96, 2.75, 2.15, 0.46, 0.92, 0xfef08a);
      b.box(0.55, 0.96, 2.35, 0.34, 0.34, 0.34, 0xfacc15); // Eco mooring buoy
      return true;
    }

    case 'mf16sandyground': {
      // Narrow emerald waterway linking Marigot Bay to Simpson Bay Lagoon!
      b.box(0, 0, 0, 10.8, 0.95, 8.8, 0x0284c7);
      b.box(0, 0.92, 0, 10.4, 0.18, 8.4, 0x14b8a6, { opacity: 0.78 });
      // Sandy Ground spit (left) & Marigot side embankment (right)
      b.box(-3.85, 0.95, 0, 3.25, 1.48, 7.2, 0xfde68a);
      b.box(3.85, 0.95, 0, 3.25, 1.48, 7.2, 0xd6d3d1);
      // Roadway approaches on both sides
      b.box(-3.85, 2.43, 0, 3.25, 0.28, 2.25, 0x475569);
      b.box(3.85, 2.43, 0, 3.25, 0.28, 2.25, 0x475569);
      // Iconic modernized Pont de Sandy Ground sky-blue steel lifting portals & counterweight frames!
      const steelBlue = 0x0284c7;
      const steelLight = 0x38bdf8;
      for (const sx of [-2.15, 2.15]) {
        b.box(sx, 0.95, -1.25, 0.62, 5.15, 0.62, steelBlue);
        b.box(sx, 0.95, 1.25, 0.62, 5.15, 0.62, steelBlue);
        b.box(sx, 5.8, 0, 0.65, 0.52, 3.15, steelLight); // Overhead portal crossbeam
      }
      // Elevated central vertical-lift / bascule roadway span raised cleanly above the channel!
      b.box(0, 4.55, 0, 4.35, 0.42, 2.25, 0x475569);
      b.box(0, 4.97, 1.05, 4.35, 0.45, 0.14, steelLight);
      b.box(0, 4.97, -1.05, 4.35, 0.45, 0.14, steelLight);
      // Pastel turquoise, coral & canary-yellow Creole shoreline cottages along both banks!
      b.box(-3.95, 2.43, -2.35, 2.15, 1.55, 1.75, 0x2dd4bf);
      b.box(-3.95, 3.98, -2.35, 2.45, 0.45, 2.05, 0xdc2626);
      b.box(-3.95, 2.43, 2.35, 2.15, 1.45, 1.75, 0xfb7185);
      b.box(-3.95, 3.88, 2.35, 2.45, 0.45, 2.05, 0x1d4ed8);
      b.box(3.95, 2.43, -2.35, 2.05, 1.45, 1.65, 0xfde047);
      b.box(3.95, 3.88, -2.35, 2.35, 0.42, 1.95, 0x0284c7);
      // Graceful white sailing sloop gliding right under the lifted bridge deck!
      b.box(0, 0.98, 0.85, 1.25, 0.58, 3.35, 0xf8fafc);
      b.box(0, 1.56, 0.85, 0.14, 2.65, 0.14, 0x64748b);
      b.box(0, 2.05, 1.45, 0.12, 1.85, 1.15, 0xfef08a);
      // French Tricolore pennant on east portal
      b.box(2.15, 6.32, -1.25, 0.14, 1.15, 0.14, 0xe2e8f0);
      b.box(2.55, 7.05, -1.25, 0.72, 0.42, 0.1, 0x1d4ed8);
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
