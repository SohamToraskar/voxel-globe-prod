import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 1 — USA (+16) & China (+14) = 30 models
export function buildDeepStep1UsaChinaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇺🇸 UNITED STATES (+16)
    // ==========================================
    case 'us2yosemite': {
      // Yosemite Valley meadow floor & winding crystal Merced River
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d);
      b.box(-1.6, 0.55, 3.6, 12.8, 0.25, 2.0, 0x0ea5e9); // Merced River
      b.box(2.2, 0.55, 1.8, 3.6, 0.25, 2.2, 0x38bdf8);
      // Iconic Half Dome granite monolith — rounded back, sheer vertical northwest face!
      b.box(0.4, 0.7, -1.8, 8.2, 2.8, 5.4, 0x64748b);
      b.box(0.6, 3.5, -2.0, 7.2, 2.6, 4.6, 0x94a3b8);
      b.box(0.8, 6.1, -2.3, 6.2, 2.4, 3.8, 0xcbd5e1); // sheer pale granite face on +z
      b.box(1.0, 8.5, -2.7, 5.0, 1.5, 2.8, 0xe2e8f0); // curved dome crown
      b.box(1.1, 10.0, -3.0, 3.4, 0.8, 1.9, 0xf1f5f9); // sunlit summit cap
      // Warm sunset alpenglow sheen along sheer northwest cliff face
      b.box(0.8, 4.6, -0.35, 5.8, 4.8, 0.35, 0xfda4af, { emissive: 0xf43f5e, emissiveIntensity: 0.18 });
      // Cascading Bridalveil/Yosemite waterfall mist off left shoulder cliff
      b.box(-4.2, 0.7, -2.2, 2.8, 5.8, 3.6, 0x475569);
      b.box(-3.6, 0.9, -0.3, 0.7, 5.4, 0.4, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      b.box(-3.6, 0.75, 0.3, 1.6, 0.45, 1.2, 0xf0f9ff); // waterfall mist pool
      // Ponderosa pine trees across the valley floor
      for (const [px, pz, h] of [[-4.8, 2.2, 2.2], [-2.4, 1.6, 2.6], [3.6, 2.8, 2.4], [5.0, 0.8, 2.8], [-0.4, 4.4, 1.9]]) {
        b.box(px, 0.7, pz, 0.35, 0.9, 0.35, 0x78350f);
        b.box(px, 1.4, pz, 1.4, h * 0.55, 1.4, 0x166534);
        b.box(px, 1.4 + h * 0.48, pz, 0.9, h * 0.42, 0.9, 0x15803d);
      }
      return true;
    }

    case 'us2delicatearch': {
      // Sweeping Utah Entrada slickrock sandstone rim
      b.box(0, 0, 0, 13.0, 0.8, 11.8, 0xc2410c);
      b.box(0, 0.8, -0.6, 11.4, 0.9, 9.6, 0xd97706);
      b.box(0, 1.7, -1.2, 9.2, 0.8, 7.6, 0xea580c); // elevated slickrock dome
      // Iconic freestanding Delicate Arch — thick left leg, slender right leg, dramatic weathered span!
      // Left buttress leg
      b.box(-2.9, 2.5, -0.8, 2.4, 2.6, 2.2, 0xea580c);
      b.box(-2.5, 5.1, -0.8, 2.0, 2.4, 1.9, 0xf97316);
      b.box(-1.9, 7.5, -0.8, 1.8, 1.6, 1.6, 0xfb923c);
      // Right slender carved leg
      b.box(2.9, 2.5, -0.8, 1.9, 2.4, 1.8, 0xd97706);
      b.box(2.6, 4.9, -0.8, 1.5, 2.5, 1.5, 0xea580c);
      b.box(2.0, 7.4, -0.8, 1.6, 1.7, 1.5, 0xf97316);
      // Sweeping glowing sandstone lintel arch span
      b.box(0, 8.6, -0.8, 4.4, 1.5, 1.5, 0xfb923c, { emissive: 0xea580c, emissiveIntensity: 0.2 });
      b.box(0, 9.9, -0.8, 2.8, 0.7, 1.2, 0xfdba74);
      // Distant snowy La Sal Mountain silhouette & desert sagebrush
      b.box(-4.2, 1.7, -4.6, 3.2, 2.2, 1.4, 0x94a3b8);
      b.box(-4.2, 3.7, -4.6, 1.6, 0.9, 1.0, 0xf8fafc);
      for (const [sx, sz] of [[-4.4, 3.2], [4.2, 2.8], [1.4, 4.0]]) {
        b.box(sx, 0.8, sz, 0.9, 0.6, 0.9, 0x65a30d);
      }
      return true;
    }

    case 'us2frenchquarter': {
      // Jackson Square flagstones & courtyard lawn
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8);
      b.box(0, 0.65, 3.2, 7.2, 0.18, 4.2, 0x16a34a); // Jackson Square garden
      b.box(0, 0.83, 3.2, 1.1, 1.1, 1.1, 0x475569); // equestrian bronze statue plinth
      b.box(0, 1.93, 3.2, 0.65, 0.95, 1.0, 0x1e293b);
      // St. Louis Cathedral — gleaming white triple-steeple Spanish Colonial facade!
      b.box(0, 0.65, -2.2, 6.2, 4.6, 4.4, 0xf8fafc);
      // Arched doors & tall arched windows
      for (const wx of [-1.7, 0, 1.7]) {
        b.box(wx, 0.85, 0.05, 0.9, 1.8, 0.25, 0x78350f);
        b.box(wx, 3.1, 0.05, 0.85, 1.3, 0.25, 0x38bdf8);
      }
      // Central clock belfry & tall slate spire
      b.box(0, 5.25, -1.4, 2.4, 2.3, 2.2, 0xf1f5f9);
      b.box(0, 6.1, -0.25, 0.9, 0.9, 0.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.4 }); // cathedral clock
      b.box(0, 7.55, -1.4, 1.6, 1.6, 1.6, 0x334155);
      b.box(0, 9.15, -1.4, 0.9, 1.5, 0.9, 0x1e293b);
      b.box(0, 10.65, -1.4, 0.28, 1.0, 0.28, 0xfacc15); // golden cross
      // Twin flanking slate steeples
      for (const tx of [-2.4, 2.4]) {
        b.box(tx, 5.25, -1.4, 1.5, 1.7, 1.5, 0xf8fafc);
        b.box(tx, 6.95, -1.4, 1.1, 1.4, 1.1, 0x334155);
        b.box(tx, 8.35, -1.4, 0.55, 1.2, 0.55, 0x1e293b);
      }
      // Flanking pastel Creole townhouses (Cabildo & Presbytère) with wrought-iron balconies!
      b.box(-4.8, 0.65, -1.8, 3.0, 3.8, 3.6, 0xfef08a); // butter-yellow Creole facade
      b.box(4.8, 0.65, -1.8, 3.0, 3.8, 3.6, 0xfda4af); // coral-pink Creole facade
      for (const bx of [-4.8, 4.8]) {
        b.box(bx, 2.3, 0.25, 3.1, 0.25, 0.85, 0x1e293b); // iron balcony deck
        b.box(bx, 2.55, 0.6, 3.1, 0.65, 0.14, 0x0f172a); // wrought-iron railing
        b.box(bx, 4.45, -1.8, 3.2, 0.6, 3.8, 0x991b1b); // pitched red slate roof
      }
      return true;
    }

    case 'us2bassharbor': {
      // Crashing deep-blue North Atlantic & foamy surf
      b.box(0, 0, 2.6, 13.0, 0.55, 6.6, 0x0369a1);
      b.box(0, 0.55, 1.2, 12.6, 0.22, 1.4, 0xe0f2fe); // foaming Atlantic surf
      // Iconic pink Acadia granite cliffs!
      b.box(0, 0, -2.2, 13.0, 2.2, 6.4, 0xd6a5a5);
      b.box(-1.6, 2.2, -1.6, 8.8, 1.6, 5.0, 0xc99383);
      b.box(-2.0, 3.8, -1.4, 5.8, 0.9, 3.8, 0xb8867a);
      // White cylindrical brick Bass Harbor Head Lighthouse perched on cliff edge!
      b.box(-2.4, 4.7, -0.6, 2.2, 3.8, 2.2, 0xf8fafc);
      b.box(-2.4, 8.5, -0.6, 2.6, 0.35, 2.6, 0x1e293b); // black iron gallery deck
      b.box(-2.4, 8.85, -0.6, 1.6, 1.2, 1.6, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.9 }); // crimson Fresnel beacon!
      b.box(-2.4, 10.05, -0.6, 1.9, 0.7, 1.9, 0x1e293b); // conical black lantern cap
      b.box(-2.4, 10.75, -0.6, 0.25, 0.7, 0.25, 0xef4444);
      // Connected white wooden Keeper's House with crisp red gable roof
      b.box(1.6, 3.8, -2.2, 4.6, 2.4, 3.2, 0xf8fafc);
      b.box(-0.7, 4.7, -1.5, 1.8, 1.4, 1.4, 0xf1f5f9); // covered walkway
      b.box(1.6, 6.2, -2.2, 5.0, 1.1, 3.5, 0xb91c1c); // pitched red shingle roof
      b.box(1.6, 7.3, -2.2, 4.2, 0.65, 2.2, 0x991b1b);
      // Dark Maine spruce trees framing the cliffside
      for (const [tx, tz] of [[4.8, -1.4], [5.2, -3.6], [-5.0, -3.2], [-4.6, -0.8]]) {
        b.box(tx, 2.2, tz, 0.35, 1.2, 0.35, 0x78350f);
        b.box(tx, 3.2, tz, 1.5, 2.0, 1.5, 0x14532d);
        b.box(tx, 5.0, tz, 0.9, 1.4, 0.9, 0x166534);
      }
      return true;
    }

    case 'us2faneuilhall': {
      // Cobblestone plaza with iconic red-brick Boston Freedom Trail stripe!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8);
      b.box(0, 0.65, 3.6, 12.8, 0.12, 0.65, 0xb91c1c); // red-brick Freedom Trail path!
      b.box(-3.6, 0.65, 1.8, 0.65, 0.12, 3.8, 0xb91c1c);
      // Georgian Red-Brick Faneuil Hall main block
      b.box(0, 0.65, -1.4, 9.4, 4.6, 5.4, 0x991b1b);
      // White stone cornice & Georgian pediment roof
      b.box(0, 5.25, -1.4, 9.8, 0.4, 5.8, 0xf8fafc);
      b.box(0, 5.65, -1.4, 9.2, 1.1, 5.0, 0x334155);
      b.box(0, 6.75, -1.4, 7.8, 0.85, 3.6, 0x1e293b);
      // Ground-floor arched market arcade & upper multi-pane windows
      for (const ax of [-3.2, -1.6, 0, 1.6, 3.2]) {
        b.box(ax, 0.85, 1.35, 0.95, 1.65, 0.25, 0xfef3c7, { emissive: 0xf59e0b, emissiveIntensity: 0.25 });
        b.box(ax, 3.1, 1.35, 0.85, 1.35, 0.22, 0xe0f2fe);
      }
      // Iconic white Georgian timber cupola & gilded copper grasshopper weathervane!
      b.box(0, 7.5, -1.4, 2.2, 1.4, 2.2, 0xf8fafc);
      b.box(0, 8.9, -1.4, 1.7, 1.1, 1.7, 0xf1f5f9);
      b.box(0, 10.0, -1.4, 1.2, 0.75, 1.2, 0xd97706); // gilded dome cap
      b.box(0, 10.75, -1.4, 0.22, 0.9, 0.22, 0xfacc15);
      b.box(0.15, 11.5, -1.4, 1.25, 0.35, 0.35, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 }); // gilded grasshopper!
      // Samuel Adams bronze statue in front plaza
      b.box(-2.4, 0.65, 2.4, 1.1, 1.1, 1.1, 0x64748b);
      b.box(-2.4, 1.75, 2.4, 0.55, 1.15, 0.55, 0x1e293b);
      return true;
    }

    case 'us2independencehall': {
      // Philadelphia brick square & Independence Mall lawn
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, 0.6, 11.4, 0.16, 8.8, 0xb45309); // colonial red-brick plaza
      // Central Georgian State House + two flanking wing arcades
      b.box(0, 0.8, -1.8, 6.8, 4.2, 3.8, 0x991b1b);
      for (const wx of [-4.6, 4.6]) {
        b.box(wx, 0.8, -1.8, 2.4, 2.6, 2.8, 0x991b1b);
        b.box(wx, 3.4, -1.8, 2.6, 0.65, 3.0, 0x334155);
      }
      // White Georgian trim, balustrade & pitched slate roof
      b.box(0, 5.0, -1.8, 7.2, 0.35, 4.2, 0xf8fafc);
      b.box(0, 5.35, -1.8, 6.6, 1.0, 3.6, 0x334155);
      // Iconic white Georgian clock tower & steeple rising high above the center!
      b.box(0, 5.0, -2.0, 2.5, 2.4, 2.5, 0x991b1b);
      b.box(0, 7.4, -2.0, 2.3, 1.8, 2.3, 0xf8fafc); // white clock stage
      b.box(0, 8.1, -0.8, 0.9, 0.9, 0.2, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.45 }); // clock face
      b.box(0, 9.2, -2.0, 1.6, 1.5, 1.6, 0xf1f5f9); // octagonal belfry
      b.box(0, 10.7, -2.0, 0.9, 1.6, 0.9, 0x475569); // tall spire
      b.box(0, 12.3, -2.0, 0.22, 0.85, 0.22, 0xfacc15);
      // Windows across front facade
      for (const fx of [-2.2, -1.1, 0, 1.1, 2.2]) {
        b.box(fx, 1.4, 0.15, 0.65, 1.15, 0.18, 0xe0f2fe);
        b.box(fx, 3.1, 0.15, 0.65, 1.15, 0.18, 0xe0f2fe);
      }
      // Glass Liberty Bell display pavilion in front plaza with bronze cracked bell!
      b.box(2.8, 0.8, 2.9, 2.8, 2.1, 2.2, 0xbae6fd, { opacity: 0.42 });
      b.box(2.8, 2.9, 2.9, 3.0, 0.25, 2.4, 0x475569);
      b.box(2.8, 2.1, 2.9, 1.5, 0.35, 0.35, 0x78350f); // wooden yoke
      b.box(2.8, 1.15, 2.9, 1.0, 0.95, 1.0, 0xb45309, { emissive: 0xd97706, emissiveIntensity: 0.25 }); // Liberty Bell!
      return true;
    }

    case 'us2rainbowrow': {
      // Charleston East Bay brick sidewalk & harbor roadway
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b);
      b.box(0, 0.65, 2.4, 13.0, 0.18, 2.6, 0xd6a58d); // historic brick sidewalk
      // Iconic row of 6 vibrant Caribbean-pastel Georgian Charleston townhouses!
      const houses: [number, number, number][] = [
        [-5.0, 4.8, 0xfda4af], // Coral pink
        [-3.0, 4.4, 0xfef08a], // Buttercup yellow
        [-1.0, 5.1, 0x86efac], // Seafoam mint
        [1.0, 4.6, 0x93c5fd],  // Powder blue
        [3.0, 5.0, 0xd8b4fe],  // Soft lavender
        [5.0, 4.5, 0xfdba74],  // Warm peach
      ];
      for (const [hx, hh, col] of houses) {
        b.box(hx, 0.65, -1.8, 1.96, hh, 4.2, col);
        b.box(hx, 0.65 + hh, -1.8, 2.02, 0.55, 4.3, 0x334155); // slate roof + cornice
        // White shuttered Georgian windows & front door
        b.box(hx, 0.85, 0.35, 0.62, 1.3, 0.16, 0x1e293b);
        b.box(hx, 2.65, 0.35, 0.82, 0.95, 0.16, 0xf8fafc);
        b.box(hx, 3.9, 0.35, 0.82, 0.85, 0.16, 0xf8fafc);
        // Brick chimney
        b.box(hx + 0.5, 0.65 + hh + 0.55, -2.8, 0.45, 0.95, 0.45, 0x991b1b);
      }
      // Swaying South Carolina Sabal palmetto trees & glowing gas lanterns!
      for (const px of [-4.0, 0.0, 4.0]) {
        b.box(px, 0.83, 2.4, 0.34, 3.0, 0.34, 0x78350f);
        b.box(px, 3.8, 2.4, 1.8, 0.8, 1.8, 0x15803d);
        b.box(px, 4.45, 2.4, 1.1, 0.5, 1.1, 0x22c55e);
      }
      for (const lx of [-2.0, 2.0]) {
        b.box(lx, 0.83, 1.7, 0.18, 1.7, 0.18, 0x0f172a);
        b.box(lx, 2.53, 1.7, 0.4, 0.45, 0.4, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.7 });
      }
      return true;
    }

    case 'us2smokymountains': {
      // Layered blue-hazed Appalachian mountain ridges!
      b.box(0, 0, 0, 13.0, 0.9, 11.8, 0x1e3a5f);
      b.box(-2.8, 0.9, -2.6, 7.2, 2.4, 5.8, 0x1d4ed8); // distant misty blue ridge
      b.box(3.0, 0.9, -2.0, 6.8, 2.1, 5.4, 0x2563eb);
      b.box(0, 0.9, 0.4, 11.6, 2.4, 8.2, 0x166534); // forested Clingmans Dome slopes
      b.box(0, 3.3, 0.2, 8.4, 2.0, 6.2, 0x15803d);
      b.box(0, 5.3, 0, 5.4, 1.2, 4.4, 0x14532d); // spruce-fir summit crest (2,025 m)
      // Ethereal translucent Appalachian blue haze layers drifting over the slopes!
      b.box(-3.4, 3.5, 2.8, 5.6, 0.65, 3.0, 0x93c5fd, { opacity: 0.42 });
      b.box(3.4, 2.9, 3.2, 5.4, 0.65, 2.8, 0xbfdbfe, { opacity: 0.4 });
      // Iconic 1959 modernist Clingmans Dome concrete spiral observation tower & ramp!
      b.box(0, 6.5, 0, 1.1, 3.6, 1.1, 0xcbd5e1); // central support pillar
      b.box(0, 10.1, 0, 3.2, 0.45, 3.2, 0xe2e8f0); // circular concrete observation deck
      b.box(0, 10.55, 0, 3.3, 0.35, 3.3, 0x94a3b8); // safety parapet
      // Sweeping helical concrete ramp climbing to the deck
      b.box(-2.1, 6.5, 1.4, 1.2, 0.35, 2.4, 0xd1d5db);
      b.box(-2.4, 7.5, -0.5, 1.2, 0.35, 2.2, 0xe2e8f0);
      b.box(-1.0, 8.6, -2.0, 2.4, 0.35, 1.1, 0xe2e8f0);
      b.box(1.2, 9.5, -1.6, 1.8, 0.35, 1.2, 0xf1f5f9);
      // Dark Appalachian spruce trees around summit
      for (const [tx, tz] of [[-3.4, 1.8], [3.2, 1.6], [2.6, -2.2], [-2.8, -2.4]]) {
        b.box(tx, 3.3, tz, 1.2, 2.4, 1.2, 0x14532d);
      }
      return true;
    }

    case 'us2maroonbells': {
      // Alpine meadow & glassy reflective Maroon Lake
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.55, 2.8, 11.4, 0.25, 5.4, 0x0284c7); // Maroon Lake
      // Subtle mirror reflection of crimson peaks on the lake surface
      b.box(-2.4, 0.72, 2.8, 3.2, 0.14, 2.4, 0x881337, { opacity: 0.65 });
      b.box(2.4, 0.72, 2.6, 2.8, 0.14, 2.2, 0x9f1239, { opacity: 0.65 });
      // Twin iconic bell-shaped Maroon Peak & North Maroon Peak (red-purple stratified mudstone!)
      // Left: Maroon Peak (4,317 m)
      b.box(-2.8, 0.65, -2.6, 6.2, 2.6, 5.0, 0x7f1d1d);
      b.box(-2.8, 3.25, -2.6, 5.0, 2.5, 4.0, 0x9f1239);
      b.box(-2.8, 5.75, -2.6, 3.6, 2.3, 3.0, 0x881337);
      b.box(-2.8, 8.05, -2.6, 2.1, 1.8, 2.0, 0xf8fafc); // snowy alpine peak
      b.box(-2.8, 9.85, -2.6, 1.0, 0.9, 1.0, 0xf8fafc);
      // Right: North Maroon Peak (4,273 m)
      b.box(2.8, 0.65, -2.8, 5.8, 2.5, 4.8, 0x881337);
      b.box(2.8, 3.15, -2.8, 4.6, 2.3, 3.8, 0x9f1239);
      b.box(2.8, 5.45, -2.8, 3.2, 2.1, 2.8, 0x7f1d1d);
      b.box(2.8, 7.55, -2.8, 1.9, 1.6, 1.8, 0xf8fafc);
      // Diagonal snow couloirs streaking down the maroon rock
      b.box(-2.2, 5.0, -0.9, 0.65, 2.6, 0.4, 0xf1f5f9);
      b.box(2.2, 4.6, -1.1, 0.65, 2.4, 0.4, 0xf1f5f9);
      // Shimmering autumn-gold Colorado quaking aspens lining Maroon Lake!
      for (const [ax, az, col] of [[-5.0, 1.2, 0xfacc15], [-4.2, 3.8, 0xeab308], [4.8, 1.4, 0xfacc15], [4.2, 4.0, 0xf59e0b], [0.2, 0.4, 0xfde047]]) {
        b.box(ax, 0.65, az, 0.26, 1.4, 0.26, 0xf8fafc); // white aspen bark!
        b.box(ax, 1.8, az, 1.5, 1.7, 1.5, col);
      }
      return true;
    }

    case 'us2glaciermcdonald': {
      // Crystal-clear Lake McDonald water over iconic rainbow-colored glacial pebbles!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      // Kaleidoscopic shallow shoreline pebbles (red, jade, ochre, slate, teal)
      const pebbleCols = [0xef4444, 0x22c55e, 0xf59e0b, 0x38bdf8, 0xa855f7, 0xd97706, 0x14b8a6, 0xf43f5e];
      for (let i = 0; i < 16; i++) {
        const px = -5.2 + (i % 8) * 1.45;
        const pz = 2.6 + Math.floor(i / 8) * 1.55;
        b.box(px, 0.55, pz, 0.95, 0.24, 0.85, pebbleCols[i % pebbleCols.length]);
      }
      b.box(0, 0.72, 3.4, 12.4, 0.14, 3.8, 0x7dd3fc, { opacity: 0.42 }); // glassy clear water sheen
      // Rustic wooden Apgar boat pier jutting into Lake McDonald
      b.box(3.4, 0.7, 3.2, 1.6, 0.25, 4.4, 0x92400e);
      b.box(3.4, 0.95, 1.4, 1.3, 0.45, 0.7, 0xdc2626); // red canoe!
      // Towering snow-crowned Lewis Range Rocky Mountain peaks behind the lake!
      b.box(0, 0.55, -3.2, 13.0, 2.4, 4.8, 0x166534); // forested lower slopes
      b.box(-3.2, 2.95, -3.4, 5.2, 3.2, 3.8, 0x475569);
      b.box(-3.2, 6.15, -3.4, 3.0, 2.4, 2.4, 0xe2e8f0);
      b.box(-3.2, 8.55, -3.4, 1.4, 1.1, 1.2, 0xf8fafc);
      b.box(1.8, 2.95, -3.6, 6.0, 3.8, 4.0, 0x334155);
      b.box(1.8, 6.75, -3.6, 3.6, 2.6, 2.6, 0xf1f5f9);
      b.box(1.8, 9.35, -3.6, 1.5, 1.2, 1.4, 0xf8fafc);
      // Montana pine silhouettes along the far shore
      for (const tx of [-5.2, -1.6, 0.6, 5.2]) {
        b.box(tx, 1.4, -0.8, 1.2, 2.2, 1.2, 0x14532d);
      }
      return true;
    }

    case 'us2gatewayarch': {
      // St. Louis riverfront park plinth & Mississippi River edge
      b.box(0, 0, -1.0, 13.0, 0.65, 9.4, 0x16a34a);
      b.box(0, 0, 4.6, 13.0, 0.5, 2.4, 0x0284c7); // Mississippi River!
      b.box(0, 0.65, 1.2, 10.6, 0.2, 5.2, 0xe2e8f0); // reflection plaza & walkways
      // Eero Saarinen's gleaming 192 m stainless-steel weighted catenary Gateway Arch!
      const archSegs: [number, number, number, number][] = [
        [-4.5, 0.85, 1.35, 1.6],
        [-4.2, 2.45, 1.25, 1.6],
        [-3.7, 4.05, 1.15, 1.6],
        [-3.0, 5.65, 1.05, 1.5],
        [-2.2, 7.15, 0.95, 1.4],
        [-1.2, 8.45, 0.95, 1.1],
        [0.0, 9.25, 1.8, 0.95], // Apex observation deck!
        [1.2, 8.45, 0.95, 1.1],
        [2.2, 7.15, 0.95, 1.4],
        [3.0, 5.65, 1.05, 1.5],
        [3.7, 4.05, 1.15, 1.6],
        [4.2, 2.45, 1.25, 1.6],
        [4.5, 0.85, 1.35, 1.6],
      ];
      for (const [ax, ay, aw, ah] of archSegs) {
        b.box(ax, ay, -0.4, aw, ah, 1.15, 0xe2e8f0, { emissive: 0x94a3b8, emissiveIntensity: 0.22 });
      }
      // Subtle observation slit windows at the top apex
      b.box(0, 9.6, 0.22, 1.2, 0.28, 0.16, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.6 });
      // Historic domed Old Courthouse behind the arch
      b.box(0, 0.85, -3.9, 3.6, 1.8, 2.2, 0xf8fafc);
      b.box(0, 2.65, -3.9, 1.5, 1.3, 1.5, 0x94a3b8);
      return true;
    }

    case 'us2niagarafalls': {
      // Lower Niagara Gorge emerald rapids
      b.box(0, 0, 2.6, 13.0, 0.55, 6.6, 0x0284c7);
      // Upper Niagara River escarpment cliff
      b.box(0, 0, -2.8, 13.0, 4.8, 5.4, 0x475569);
      b.box(0, 4.8, -3.0, 12.8, 0.45, 4.8, 0x0ea5e9); // upper river rushing to crest
      // Forested Luna Island separating American Falls & Bridal Veil Falls!
      b.box(2.4, 4.8, -0.6, 2.0, 0.9, 2.6, 0x15803d);
      b.box(2.4, 5.7, -0.6, 1.4, 1.1, 1.4, 0x16a34a);
      // Thundering American Falls curtain (left) & Bridal Veil Falls (right)!
      for (const fx of [-4.6, -3.2, -1.8, -0.4, 0.8]) {
        b.box(fx, 0.55, -0.05, 1.25, 4.55, 0.65, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      }
      b.box(4.4, 0.55, -0.05, 1.9, 4.55, 0.65, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.4 }); // Bridal Veil Falls
      // Talus rocks & billowing white mist clouds at base of falls
      b.box(-1.8, 0.55, 0.8, 7.6, 1.2, 1.8, 0xf0f9ff, { opacity: 0.82 });
      b.box(4.4, 0.55, 0.8, 2.8, 1.1, 1.6, 0xf0f9ff, { opacity: 0.82 });
      // Rainbow arc shimmering in the mist!
      b.box(-0.6, 2.3, 1.8, 4.4, 0.25, 0.25, 0xef4444, { opacity: 0.75 });
      b.box(-0.6, 2.05, 1.8, 4.0, 0.25, 0.25, 0xfacc15, { opacity: 0.75 });
      b.box(-0.6, 1.8, 1.8, 3.6, 0.25, 0.25, 0x22c55e, { opacity: 0.75 });
      // Prospect Point Observation Tower & Maid of the Mist tour boat!
      b.box(-5.4, 4.8, 0.6, 1.4, 3.2, 1.6, 0x94a3b8);
      b.box(-4.6, 7.2, 1.8, 2.4, 0.5, 3.2, 0xe2e8f0);
      b.box(1.4, 0.55, 4.0, 2.6, 0.65, 1.1, 0xf8fafc); // Maid of the Mist boat
      b.box(1.4, 1.2, 4.0, 1.6, 0.45, 0.8, 0x2563eb); // blue ponchos on deck!
      return true;
    }

    case 'us2forsythpark': {
      // Savannah Forsyth Park manicured lawn & intersecting historic brick walkways
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a);
      b.box(0, 0.65, 0, 2.4, 0.14, 11.6, 0xd6d3d1);
      b.box(0, 0.65, 0, 12.8, 0.14, 2.4, 0xd6d3d1);
      // Iconic 1858 white cast-iron Parisian Forsyth Park Fountain!
      b.box(0, 0.78, 0, 5.4, 0.75, 5.4, 0xf8fafc); // circular-style outer stone rim
      b.box(0, 0.95, 0, 4.6, 0.62, 4.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.28 }); // sparkling water basin
      b.box(0, 1.55, 0, 1.6, 1.5, 1.6, 0xf1f5f9); // sculpted central pedestal
      b.box(0, 3.05, 0, 3.2, 0.45, 3.2, 0xf8fafc); // lower cast-iron saucer
      b.box(0, 3.5, 0, 1.0, 1.4, 1.0, 0xf8fafc);
      b.box(0, 4.9, 0, 1.8, 0.4, 1.8, 0xf8fafc); // upper tier
      b.box(0, 5.3, 0, 0.45, 1.45, 0.45, 0xbae6fd, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 }); // crowning water jet!
      // Four ancient Southern Live Oaks draped with silvery hanging Spanish moss!
      for (const [ox, oz] of [[-4.4, -3.6], [4.4, -3.6], [-4.4, 3.6], [4.4, 3.6]]) {
        b.box(ox, 0.65, oz, 0.75, 2.8, 0.75, 0x78350f);
        b.box(ox, 3.45, oz, 3.4, 1.8, 3.4, 0x15803d);
        b.box(ox, 5.0, oz, 2.2, 0.9, 2.2, 0x166534);
        // Hanging silvery-grey Spanish moss curtains!
        b.box(ox - 1.1, 1.9, oz + 0.9, 0.35, 1.7, 0.35, 0xcbd5e1);
        b.box(ox + 1.0, 2.1, oz - 0.8, 0.35, 1.5, 0.35, 0x94a3b8);
      }
      return true;
    }

    case 'us2cathedralrock': {
      // Red Arizona desert floor & shimmering Oak Creek (Red Rock Crossing)
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xb45309);
      b.box(0, 0.55, 3.6, 12.8, 0.24, 2.8, 0x0ea5e9); // Oak Creek!
      // Colossal vermilion Permian sandstone Cathedral Rock massif & fluted spires!
      b.box(0, 0.65, -1.6, 10.6, 2.2, 6.2, 0x9a3412); // broad crimson pedestal
      b.box(0, 2.85, -1.8, 9.0, 1.9, 5.0, 0xc2410c);
      b.box(0, 4.75, -2.0, 7.6, 0.55, 4.2, 0xfdba74); // pale Permian sandstone stripe!
      // Three soaring cathedral-like red spires!
      b.box(-2.8, 5.3, -2.0, 2.3, 3.6, 2.4, 0xea580c);
      b.box(-2.8, 8.9, -2.0, 1.3, 1.6, 1.4, 0xf97316);
      b.box(0.0, 5.3, -2.2, 2.6, 4.5, 2.6, 0xc2410c);
      b.box(0.0, 9.8, -2.2, 1.5, 1.8, 1.5, 0xea580c);
      b.box(2.7, 5.3, -1.9, 2.2, 3.4, 2.3, 0xd97706);
      b.box(2.7, 8.7, -1.9, 1.2, 1.5, 1.2, 0xf97316);
      // Desert junipers & cottonwoods lining Oak Creek
      for (const [tx, tz] of [[-4.8, 1.8], [-2.2, 2.0], [3.6, 1.9], [5.0, 2.2]]) {
        b.box(tx, 0.65, tz, 0.35, 1.0, 0.35, 0x78350f);
        b.box(tx, 1.55, tz, 1.5, 1.3, 1.5, 0x4d7c0f);
      }
      return true;
    }

    case 'us2craterlake': {
      // Outer volcanic slopes of ancient Mount Mazama
      b.box(0, 0, 0, 13.0, 1.1, 11.8, 0x334155);
      // Steep volcanic caldera rim walls framing the ultra-deep cobalt lake!
      b.box(0, 1.1, -4.6, 12.6, 2.8, 2.4, 0x475569); // north rim
      b.box(0, 1.1, 4.6, 12.6, 2.2, 2.2, 0x475569);  // south rim
      b.box(-5.2, 1.1, 0, 2.4, 2.6, 8.0, 0x3f4e63);  // west rim
      b.box(5.2, 1.1, 0, 2.4, 2.4, 8.0, 0x475569);   // east rim
      // Snow-dusted Cascade rim crests & alpine evergreens
      b.box(0, 3.9, -4.7, 11.4, 0.55, 1.6, 0xf1f5f9);
      b.box(-5.2, 3.7, -1.2, 1.8, 0.5, 5.2, 0xe2e8f0);
      // Unreal deep cobalt-sapphire rainwater lake (deepest in USA!)
      b.box(0, 1.1, 0, 8.8, 0.55, 7.6, 0x1d4ed8, { emissive: 0x1e40af, emissiveIntensity: 0.32 });
      // Iconic forested cinder cone: Wizard Island rising from the cobalt depths!
      b.box(-1.2, 1.65, 0.4, 3.6, 1.2, 3.6, 0x14532d);
      b.box(-1.2, 2.85, 0.4, 2.4, 1.2, 2.4, 0x334155);
      b.box(-1.2, 4.05, 0.4, 1.4, 0.75, 1.4, 0x1e293b); // mini crater rim on Wizard Island!
      // Tiny Phantom Ship volcanic rock spire on east side
      b.box(2.8, 1.65, -1.6, 1.1, 1.4, 0.8, 0x64748b);
      return true;
    }

    case 'us2everglades': {
      // Subtropical River of Grass — shallow turquoise-tea marsh water
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0d9488);
      // Expansive golden-green sawgrass beds swaying across the slough
      for (const [gx, gz, gw, gd] of [[-4.0, 2.6, 4.2, 3.6], [3.8, -2.4, 4.4, 4.0], [-4.2, -2.8, 3.8, 3.6], [4.2, 3.4, 3.4, 3.0]]) {
        b.box(gx, 0.55, gz, gw, 0.75, gd, 0x65a30d);
        b.box(gx, 1.3, gz, gw * 0.7, 0.45, gd * 0.7, 0x84cc16);
      }
      // Bald Cypress tree hammock island
      b.box(-3.8, 0.55, -2.6, 3.6, 0.65, 3.2, 0x15803d);
      for (const [cx, cz] of [[-4.4, -2.8], [-2.8, -2.2]]) {
        b.box(cx, 1.2, cz, 0.55, 3.2, 0.55, 0x78350f);
        b.box(cx, 4.2, cz, 2.4, 1.4, 2.4, 0x15803d);
        b.box(cx + 0.8, 2.8, cz + 0.6, 0.25, 1.5, 0.25, 0xcbd5e1); // Spanish moss
      }
      // Iconic flat-bottomed Everglades Airboat with rear caged fan propeller!
      b.box(1.2, 0.55, 1.0, 3.4, 0.55, 1.9, 0xe2e8f0); // aluminum flat hull
      b.box(1.8, 1.1, 1.0, 1.1, 0.75, 1.2, 0xf97316); // elevated driver seat
      b.box(-0.1, 1.1, 1.0, 0.5, 2.2, 1.7, 0x334155); // giant rear fan cage
      b.box(-0.2, 2.1, 1.0, 0.25, 1.5, 0.35, 0xfacc15); // spinning propeller blade
      // Stealthy green American Alligator gliding nearby + pink roseate spoonbill!
      b.box(-1.2, 0.55, 3.8, 2.6, 0.38, 0.7, 0x166534);
      b.box(0.2, 0.62, 3.8, 0.7, 0.32, 0.55, 0x14532d); // gator snout
      b.box(3.4, 1.3, -1.6, 0.45, 0.9, 0.45, 0xf472b6); // pink roseate spoonbill!
      return true;
    }

    // ==========================================
    // 🇨🇳 CHINA (+14)
    // ==========================================
    case 'cn2potalapalace': {
      // Marpo Ri ("Red Hill") granite crag rising above Lhasa
      b.box(0, 0, 0, 13.0, 1.4, 11.8, 0x78716c);
      b.box(0, 1.4, -0.4, 11.4, 1.8, 9.6, 0x57534e);
      // Monumental battered White Palace (Potrang Karpo) fortress terraces!
      b.box(0, 3.2, -0.6, 10.2, 2.6, 7.6, 0xf8fafc);
      b.box(0, 5.8, -0.9, 8.6, 2.2, 6.2, 0xf1f5f9);
      // Zigzag ceremonial stone staircases climbing the front cliff!
      b.box(-2.4, 1.6, 3.8, 4.6, 0.45, 1.0, 0xe2e8f0);
      b.box(1.2, 2.5, 3.4, 4.6, 0.45, 0.9, 0xe2e8f0);
      // Sacred central Red Palace (Potrang Marpo) soaring above the white wings!
      b.box(0, 8.0, -1.0, 5.2, 3.0, 4.4, 0x991b1b);
      b.box(0, 11.0, -1.0, 5.5, 0.45, 4.7, 0x7f1d1d); // traditional dark frieze band
      // Gleaming gilded Tibetan pagoda & stupa roofs crowning the summit!
      for (const gx of [-1.6, 0, 1.6]) {
        b.box(gx, 11.45, -1.0, 1.35, 0.7, 1.35, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
        b.box(gx, 12.15, -1.0, 0.55, 0.65, 0.55, 0xfde047);
      }
      // Rows of narrow dark Tibetan trapezoidal windows across white & red walls
      for (const wx of [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6]) {
        b.box(wx, 4.3, 3.25, 0.45, 0.65, 0.16, 0x1e293b);
        b.box(wx, 6.6, 2.25, 0.45, 0.65, 0.16, 0x1e293b);
      }
      return true;
    }

    case 'cn2westlakeleifeng': {
      // Tranquil Hangzhou West Lake waters & blooming lotus pads
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0ea5e9);
      for (const [lx, lz] of [[-3.8, 3.8], [-2.2, 4.4], [3.6, 3.8]]) {
        b.box(lx, 0.55, lz, 1.2, 0.14, 1.2, 0x22c55e);
        b.box(lx, 0.69, lz, 0.45, 0.28, 0.45, 0xf472b6); // pink lotus blossom
      }
      // Sunset Hill green promontory
      b.box(-0.8, 0.55, -1.6, 8.2, 1.6, 6.8, 0x15803d);
      b.box(-0.8, 2.15, -1.6, 5.6, 0.9, 5.0, 0x78716c); // excavated Song stone base
      // Iconic 5-Story Octagonal Bronze-Clad Leifeng Pagoda!
      for (let tier = 0; tier < 5; tier++) {
        const y = 3.05 + tier * 1.65;
        const bodyW = 3.8 - tier * 0.42;
        const eaveW = bodyW + 1.45;
        b.box(-0.8, y, -1.6, bodyW, 1.2, bodyW, 0x92400e); // bronze-timber walls
        b.box(-0.8, y + 0.35, -1.6 + bodyW * 0.5 + 0.06, bodyW * 0.45, 0.55, 0.14, 0xfef08a, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.45,
        }); // warm dusk lanterns
        b.box(-0.8, y + 1.2, -1.6, eaveW, 0.42, eaveW, 0xb45309); // upturned bronze eaves
      }
      b.box(-0.8, 11.3, -1.6, 0.35, 1.35, 0.35, 0xfacc15); // golden spire finial
      // Classic arched Song stone bridge & weeping willows across West Lake!
      b.box(3.8, 0.55, 1.8, 1.5, 0.7, 4.2, 0xe2e8f0);
      b.box(3.8, 1.25, 1.8, 1.5, 0.45, 2.0, 0xf1f5f9); // humped bridge crest
      b.box(-4.8, 0.55, 0.8, 0.4, 2.6, 0.4, 0x78350f);
      b.box(-4.8, 2.8, 0.8, 2.0, 1.4, 2.0, 0x4ade80); // weeping willow
      return true;
    }

    case 'cn2harbinice': {
      // Frozen snow-covered Songhua River ice park floor
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xe0f2fe);
      // Translucent luminous cyan-and-violet Ice Castle base ramparts!
      b.box(0, 0.7, -1.2, 10.4, 2.6, 6.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55, opacity: 0.88 });
      // Central glowing magenta-cyan Crystal Crown Spire!
      b.box(0, 3.3, -1.2, 4.4, 3.2, 4.2, 0x67e8f9, { emissive: 0x06b6d4, emissiveIntensity: 0.65, opacity: 0.9 });
      b.box(0, 6.5, -1.2, 3.0, 2.8, 2.8, 0xc084fc, { emissive: 0xa855f7, emissiveIntensity: 0.75, opacity: 0.9 });
      b.box(0, 9.3, -1.2, 1.6, 2.2, 1.6, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.85, opacity: 0.92 });
      b.box(0, 11.5, -1.2, 0.55, 1.4, 0.55, 0xf8fafc, { emissive: 0x38bdf8, emissiveIntensity: 0.9 });
      // Flanking illuminated ice turrets with neon alternating glows!
      for (const [tx, col, em] of [[-4.0, 0xec4899, 0xdb2777], [4.0, 0x818cf8, 0x4f46e5]] as [number, number, number][]) {
        b.box(tx, 3.3, -1.2, 2.4, 3.6, 2.4, col, { emissive: em, emissiveIntensity: 0.7, opacity: 0.88 });
        b.box(tx, 6.9, -1.2, 1.4, 2.0, 1.4, 0x7dd3fc, { emissive: 0x0ea5e9, emissiveIntensity: 0.75, opacity: 0.9 });
      }
      // Glowing arched crystal ice bridge & front plaza ice lanterns
      b.box(0, 0.7, 3.4, 5.4, 0.8, 2.2, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.6, opacity: 0.85 });
      b.box(0, 1.5, 3.4, 2.8, 0.5, 2.2, 0xc084fc, { emissive: 0xa855f7, emissiveIntensity: 0.7 });
      return true;
    }

    case 'cn2huangshan': {
      // Swirling sea of white clouds at the base of Huangshan!
      b.box(0, 0, 0, 13.0, 0.85, 11.8, 0xf1f5f9);
      b.box(-2.4, 0.85, 2.2, 7.6, 0.75, 4.8, 0xf8fafc, { opacity: 0.85 });
      b.box(2.8, 1.2, -1.8, 6.8, 0.7, 4.4, 0xe2e8f0, { opacity: 0.82 });
      // Towering vertical granite needles (Lotus Peak & Celestial Capital Peak)!
      b.box(-3.2, 0.85, -1.8, 3.2, 7.8, 3.2, 0x64748b);
      b.box(-3.2, 8.65, -1.8, 1.9, 2.4, 1.9, 0x94a3b8);
      b.box(0.6, 0.85, -2.4, 3.8, 9.2, 3.4, 0x475569); // highest central spire
      b.box(0.6, 10.05, -2.4, 2.2, 2.1, 2.0, 0x94a3b8);
      b.box(4.2, 0.85, 0.4, 2.8, 6.4, 2.8, 0x64748b);
      b.box(4.2, 7.25, 0.4, 1.5, 1.8, 1.5, 0xcbd5e1);
      // Iconic horizontal gnarled Welcoming-Guest Pine clinging to sheer rock!
      b.box(-1.6, 6.6, 0.1, 2.4, 0.42, 0.42, 0x78350f); // horizontal trunk
      b.box(-0.2, 6.9, 0.1, 2.6, 0.75, 1.4, 0x15803d); // tiered green pine needles
      b.box(-1.1, 7.6, 0.1, 1.7, 0.6, 1.1, 0x166534);
      // Tiny classical red-roofed cliffside pavilion & carved stone steps!
      b.box(0.6, 12.15, -2.4, 1.4, 0.9, 1.4, 0x991b1b);
      b.box(0.6, 13.05, -2.4, 1.9, 0.45, 1.9, 0xd97706);
      return true;
    }

    case 'cn2jiuzhaigou': {
      // Multi-tiered Sichuan karst travertine valley & Five-Flower Lake!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6d3d1); // pale mineral travertine base
      // Kaleidoscopic jewel-toned pools: turquoise, emerald, sapphire & amber!
      b.box(-2.4, 0.65, 2.2, 6.6, 0.45, 5.2, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.3 });
      b.box(3.2, 0.65, 2.4, 5.0, 0.45, 4.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      b.box(0.2, 1.1, 0.8, 4.2, 0.25, 2.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      // Calcified submerged golden logs gleaming through crystal water!
      b.box(-2.6, 0.95, 2.8, 2.8, 0.22, 0.35, 0xfde68a);
      b.box(2.4, 0.95, 2.2, 0.35, 0.22, 2.4, 0xfcd34d);
      // Upper travertine terrace & foaming white Pearl Shoal waterfall curtain!
      b.box(0, 0.65, -3.2, 12.6, 2.8, 4.4, 0xe7e5e4);
      b.box(0, 3.45, -3.4, 11.8, 0.45, 3.4, 0x2dd4bf); // upper turquoise pool
      for (const wx of [-3.6, -1.6, 0.4, 2.4, 4.2]) {
        b.box(wx, 1.0, -0.95, 1.35, 2.6, 0.45, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      }
      // Vibrant Sichuan autumn maples & golden larches framing the gorge!
      for (const [tx, tz, col] of [[-5.0, -3.2, 0xef4444], [-2.8, -4.0, 0xf59e0b], [0.2, -4.4, 0xfacc15], [3.2, -3.8, 0xf97316], [5.2, -2.8, 0x16a34a]]) {
        b.box(tx, 3.45, tz, 0.35, 1.1, 0.35, 0x78350f);
        b.box(tx, 4.4, tz, 1.9, 1.9, 1.9, col);
      }
      return true;
    }

    case 'cn2lijiang': {
      // Cobblestone Lijiang Old Town bisected by a sparkling glacial snowmelt canal!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8);
      b.box(0, 0.55, 2.6, 12.8, 0.22, 2.2, 0x38bdf8); // snowmelt canal
      // Iconic arched Naxi stone footbridge & wooden waterwheel!
      b.box(-0.6, 0.7, 2.6, 2.2, 0.55, 2.8, 0xd6d3d1);
      b.box(-3.6, 0.65, 2.4, 0.4, 2.6, 2.6, 0x92400e); // wooden waterwheel!
      b.box(-3.6, 1.95, 2.4, 0.55, 0.55, 0.55, 0x78350f);
      // Sweeping Naxi timber courtyard houses with curved grey tiles & glowing red lanterns!
      for (const [hx, hw, hh] of [[-3.8, 4.0, 2.4], [0.6, 3.8, 2.9], [4.4, 3.4, 2.3]]) {
        b.box(hx, 0.65, -0.4, hw, hh, 3.4, 0x78350f);
        b.box(hx, 0.65 + hh, -0.4, hw + 0.5, 0.55, 3.9, 0x334155); // curved Naxi grey tile roof
        b.box(hx, 1.2 + hh, -0.4, hw - 0.5, 0.55, 2.6, 0x1e293b);
        // Glowing red Naxi lanterns under eaves!
        b.box(hx - 0.8, 0.65 + hh - 0.45, 1.45, 0.42, 0.5, 0.42, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.8 });
        b.box(hx + 0.8, 0.65 + hh - 0.45, 1.45, 0.42, 0.5, 0.42, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.8 });
      }
      // Soaring snow-white Jade Dragon Snow Mountain glacier backdrop (5,596 m)!
      b.box(0, 0.65, -4.2, 12.6, 4.2, 3.0, 0x475569);
      b.box(-2.4, 4.85, -4.4, 4.6, 3.8, 2.4, 0xf8fafc);
      b.box(2.6, 4.85, -4.4, 5.0, 4.6, 2.4, 0xf8fafc);
      b.box(2.6, 9.45, -4.4, 2.2, 1.6, 1.4, 0xe0f2fe);
      return true;
    }

    case 'cn2mogaocaves': {
      // Golden Gobi Desert sand & oasis poplars at Dunhuang
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xf59e0b);
      b.box(0, 0.65, 3.4, 12.6, 0.16, 2.6, 0xd6d3d1); // paved grotto promenade
      // Towering golden-ochre sandstone cliff honeycombed with painted Buddhist caves!
      b.box(0, 0.65, -2.4, 12.8, 8.2, 5.2, 0xd97706);
      b.box(0, 8.85, -2.8, 12.2, 1.2, 4.2, 0xb45309);
      // Honeycomb carved cave entrances & wooden cliff walkways on left & right wings
      for (const cx of [-4.8, -3.4, 3.4, 4.8]) {
        for (const cy of [1.4, 3.8, 6.2]) {
          b.box(cx, cy, 0.22, 0.95, 1.35, 0.35, 0x1e293b);
        }
        b.box(cx, 3.5, 0.55, 1.4, 0.2, 0.7, 0x78350f);
      }
      // Iconic Nine-Story Red-Timbered Tang Sanctuary clinging to the center cliff!
      b.box(0, 0.65, 0.35, 4.2, 8.4, 1.8, 0x991b1b);
      for (let tier = 0; tier < 6; tier++) {
        const ty = 1.8 + tier * 1.32;
        const tw = 4.8 - tier * 0.38;
        b.box(0, ty, 0.65, tw, 0.34, 1.9, 0x1e293b); // upturned dark ceramic eaves
        b.box(0, ty - 0.55, 1.28, tw * 0.45, 0.45, 0.16, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      }
      b.box(0, 9.65, 0.65, 2.2, 0.85, 1.4, 0x1e293b); // crowning temple ridge roof
      // Golden oasis poplar trees in front courtyard
      for (const px of [-4.8, 4.8]) {
        b.box(px, 0.65, 3.8, 0.34, 1.6, 0.34, 0x78350f);
        b.box(px, 2.1, 3.8, 1.5, 1.6, 1.5, 0x65a30d);
      }
      return true;
    }

    case 'cn2fujiantulou': {
      // Emerald Fujian terraced tea valley
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d);
      b.box(0, 0.7, 0, 10.6, 0.2, 10.2, 0xca8a04); // packed earthen village plaza
      // Monumental Round Hakka Earth Fortress (Tulou) — 8-sided voxel ring!
      const ringSegments: [number, number, number, number][] = [
        [0, -4.1, 5.2, 1.5], // north wall
        [0, 4.1, 5.2, 1.5],  // south wall
        [-4.1, 0, 1.5, 5.2], // west wall
        [4.1, 0, 1.5, 5.2],  // east wall
        [-3.0, -3.0, 2.2, 2.2],
        [3.0, -3.0, 2.2, 2.2],
        [-3.0, 3.0, 2.2, 2.2],
        [3.0, 3.0, 2.2, 2.2],
      ];
      for (const [rx, rz, rw, rd] of ringSegments) {
        b.box(rx, 0.9, rz, rw, 4.2, rd, 0xd6b078); // thick ochre rammed-earth outer walls!
        b.box(rx, 5.1, rz, rw + 0.55, 0.75, rd + 0.55, 0x334155); // overhanging black-tile ring roof!
      }
      // Single fortified front gate & high defensive fourth-floor windows
      b.box(0, 0.9, 4.85, 1.35, 1.75, 0.25, 0x78350f);
      for (const wx of [-1.8, 0, 1.8]) {
        b.box(wx, 4.1, 4.88, 0.45, 0.45, 0.16, 0x1e293b);
      }
      // Inner concentric wooden gallery ring & central ancestral hall!
      b.box(0, 0.9, 0, 3.2, 2.3, 3.2, 0x92400e);
      b.box(0, 3.2, 0, 3.8, 0.65, 3.8, 0x1e293b);
      b.box(0, 2.0, 1.65, 0.75, 0.75, 0.18, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.65 }); // ancestral red lantern
      return true;
    }

    case 'cn2longmengrottoes': {
      // Tranquil Yi River flowing past the Luoyang limestone cliffs
      b.box(0, 0, 3.8, 13.0, 0.55, 4.2, 0x0284c7);
      b.box(0, 0.55, 1.2, 13.0, 0.45, 1.8, 0xd6d3d1); // riverfront stone terrace
      // Dramatic grey-tan limestone cliff face of Fengxian Temple!
      b.box(0, 0.55, -2.4, 13.0, 8.8, 5.4, 0x78716c);
      b.box(0, 9.35, -2.8, 12.2, 1.0, 4.2, 0x15803d); // wooded hilltop crest
      // Deep recessed amphitheater niche carved into the cliff
      b.box(0, 1.2, -0.1, 6.2, 7.2, 1.0, 0x57534e);
      // Serene 17.1 m Seated Tang Dynasty Vairocana Buddha!
      b.box(0, 1.2, 0.35, 4.6, 1.5, 2.0, 0xd6d3d1); // crossed-leg lotus throne
      b.box(0, 2.7, 0.25, 3.4, 3.2, 1.6, 0xe7e5e4); // draped sandstone torso
      b.box(0, 5.9, 0.3, 1.9, 1.9, 1.5, 0xf5f5f4);  // serene carved face
      b.box(0, 7.8, 0.3, 1.3, 0.65, 1.2, 0xa8a29e); // topknot ushnisha
      // Flanking Bodhisattva & Heavenly King guardian reliefs
      for (const gx of [-3.9, 3.9]) {
        b.box(gx, 1.2, 0.4, 1.4, 4.8, 1.1, 0xcbd5e1);
        b.box(gx, 6.0, 0.4, 0.9, 0.9, 0.9, 0xe2e8f0);
      }
      // Small honeycombed Buddha niches across outer cliffs
      for (const nx of [-5.4, 5.4]) {
        for (const ny of [2.0, 4.4, 6.8]) {
          b.box(nx, ny, 0.32, 0.9, 1.2, 0.35, 0x292524);
        }
      }
      return true;
    }

    case 'cn2pingyao': {
      // Ancient Shanxi stone avenue & courtyard blocks
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8);
      // Iconic 12 m Ming Dynasty crenellated brick perimeter walls & corner watchtowers!
      b.box(0, 0.65, -4.6, 12.2, 2.8, 1.6, 0x64748b);
      b.box(-5.4, 0.65, 0, 1.5, 2.8, 10.6, 0x64748b);
      b.box(5.4, 0.65, 0, 1.5, 2.8, 10.6, 0x64748b);
      b.box(-3.6, 0.65, 4.6, 4.4, 2.8, 1.5, 0x64748b);
      b.box(3.6, 0.65, 4.6, 4.4, 2.8, 1.5, 0x64748b);
      // Fortified South Gatehouse arch straddling the entry
      b.box(0, 2.5, 4.6, 3.4, 1.3, 1.8, 0x475569);
      b.box(0, 3.8, 4.6, 3.8, 0.75, 2.2, 0x1e293b);
      // Crenellations along front battlements
      for (const bx of [-5.0, -3.6, -2.2, 2.2, 3.6, 5.0]) {
        b.box(bx, 3.45, 5.2, 0.65, 0.45, 0.35, 0x94a3b8);
      }
      // Iconic 3-story yellow-and-green glazed Market Tower (Shilou) in the center!
      b.box(0, 0.65, -0.4, 3.8, 2.2, 3.6, 0x475569); // stone archway base
      b.box(0, 0.65, 1.45, 1.4, 1.7, 0.25, 0x1e293b); // central arched passage
      b.box(0, 2.85, -0.4, 3.4, 2.0, 3.2, 0x991b1b); // vermilion timber second tier
      b.box(0, 4.85, -0.4, 4.4, 0.55, 4.2, 0x15803d); // green glazed eaves
      b.box(0, 5.4, -0.4, 2.6, 1.7, 2.4, 0x991b1b); // third tier
      b.box(0, 7.1, -0.4, 3.6, 0.65, 3.4, 0xeab308, { emissive: 0xca8a04, emissiveIntensity: 0.3 }); // golden glazed crown roof!
      // Glowing red lanterns lining Ming-Qing South Street
      for (const [lx, lz] of [[-2.4, 2.2], [2.4, 2.2], [-2.4, -2.4], [2.4, -2.4]]) {
        b.box(lx, 1.8, lz, 0.45, 0.5, 0.45, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.75 });
      }
      return true;
    }

    case 'cn2yellowcrane': {
      // Snake Hill emerald slopes & Yangtze River edge below Wuhan
      b.box(0, 0, 4.2, 13.0, 0.5, 3.2, 0x0284c7); // Yangtze River
      b.box(0, 0, -1.0, 13.0, 1.4, 9.4, 0x15803d); // Snake Hill
      b.box(0, 1.4, -1.0, 8.6, 1.0, 7.4, 0xe2e8f0); // marble terrace plinth & balustrade
      // Iconic 5-Story Yellow Crane Tower with cascading upturned golden glazed roofs!
      for (let tier = 0; tier < 5; tier++) {
        const y = 2.4 + tier * 1.85;
        const wallW = 5.4 - tier * 0.68;
        const eaveW = wallW + 1.95;
        b.box(0, y, -1.0, wallW, 1.35, wallW, 0xb91c1c); // vermilion colonnaded walls
        b.box(0, y + 0.35, -1.0 + wallW * 0.5 + 0.06, wallW * 0.6, 0.65, 0.14, 0xfef08a, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.38,
        });
        b.box(0, y + 1.35, -1.0, eaveW, 0.48, eaveW, 0xeab308, { emissive: 0xca8a04, emissiveIntensity: 0.25 }); // golden tiles!
      }
      // Steep crowning golden spire roof & finial
      b.box(0, 11.65, -1.0, 2.2, 1.1, 2.2, 0xfacc15);
      b.box(0, 12.75, -1.0, 0.38, 1.1, 0.38, 0xfde047);
      // Golden crane sculpture in front courtyard
      b.box(3.0, 2.4, 2.0, 0.75, 1.3, 0.75, 0xfacc15);
      return true;
    }

    case 'cn2hongyadong': {
      // Dark Jialing River at night reflecting glowing amber ripples!
      b.box(0, 0, 3.6, 13.0, 0.55, 4.4, 0x0f172a);
      for (const rx of [-3.6, -1.2, 1.2, 3.6]) {
        b.box(rx, 0.55, 3.6, 1.5, 0.12, 2.8, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.65, opacity: 0.7 });
      }
      // Steep Chongqing cliff backing behind the 11-story stilt complex
      b.box(0, 0.55, -3.4, 13.0, 10.6, 4.2, 0x1e293b);
      // Stacked 11-story Bayu wooden stilt complex blazing in warm golden-amber night lights!
      const levels = 6;
      for (let lv = 0; lv < levels; lv++) {
        const y = 0.65 + lv * 1.65;
        const zOff = 0.7 - lv * 0.28;
        const w = 11.4 - lv * 0.55;
        b.box(0, y, zOff, w, 1.25, 2.2, 0x451a03); // dark Bayu timber frame
        // Glowing golden lantern windows & eaves spanning each stacked story!
        b.box(0, y + 0.28, zOff + 1.15, w - 0.6, 0.7, 0.16, 0xfef08a, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.95,
        });
        b.box(0, y + 1.25, zOff + 0.25, w + 0.65, 0.34, 2.5, 0x991b1b); // upturned eaves
        b.box(0, y + 1.22, zOff + 1.5, w + 0.6, 0.18, 0.18, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.9 }); // neon gold rim!
      }
      // Steep traditional pitched Bayu crowning pavilions on top 11th-floor plaza
      for (const px of [-3.0, 0, 3.0]) {
        b.box(px, 10.55, -0.8, 2.4, 1.2, 2.2, 0x7c2d12);
        b.box(px, 11.75, -0.8, 3.0, 0.6, 2.6, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      }
      return true;
    }

    case 'cn2leshanbuddha': {
      // Confluence of the Min, Qingyi, and Dadu rivers below Leshan
      b.box(0, 0, 3.8, 13.0, 0.55, 4.2, 0x0e7490);
      // Towering red-sandstone Lingyun Cliff framing the 71-meter Buddha!
      b.box(-4.4, 0.55, -1.6, 4.0, 10.4, 6.2, 0x9a3412);
      b.box(4.4, 0.55, -1.6, 4.0, 10.4, 6.2, 0x9a3412);
      b.box(0, 0.55, -3.4, 5.4, 10.6, 3.2, 0x7c2d12);
      // Lush emerald Sichuan forest crowning the cliff top!
      b.box(0, 10.95, -2.0, 12.6, 1.1, 5.2, 0x15803d);
      // Colossal 71-meter Seated Stone Maitreya Buddha!
      b.box(0, 0.55, 0.8, 4.4, 1.4, 2.8, 0xb45309); // giant stone feet & river plinth
      b.box(0, 1.95, 0.4, 4.8, 2.5, 2.4, 0xc2410c); // massive seated knees & hands
      b.box(0, 4.45, -0.3, 4.4, 3.5, 2.0, 0xd97706); // broad sandstone shoulders & chest
      b.box(0, 7.95, -0.2, 2.4, 2.3, 2.0, 0xea580c); // serene monumental head & long ears
      b.box(0, 10.25, -0.2, 2.5, 0.7, 2.1, 0x451a03); // 1,021 sculpted coiled stone hair buns!
      // Nine-turn zigzag cliffside plankway descending the right cliff!
      for (let s = 0; s < 5; s++) {
        b.box(3.2, 1.5 + s * 1.8, 1.65, 2.0, 0.25, 0.65, 0xfef3c7);
      }
      return true;
    }

    case 'cn2zhangyedanxia': {
      // Hexi Corridor desert badlands floor
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd97706);
      // Iconic Rainbow Mountains — tilted multicolored Cretaceous mineral strata!
      const layers: [number, number][] = [
        [0.7, 0xb91c1c],  // deep crimson iron oxide
        [1.7, 0xf97316],  // vivid tangerine
        [2.7, 0xfacc15],  // saffron gold
        [3.6, 0xfef3c7],  // pale cream siltstone
        [4.5, 0x0d9488],  // cool slate-teal mineral band
        [5.4, 0xdc2626],  // bright vermilion
        [6.3, 0xf59e0b],  // ochre amber
        [7.2, 0xfda4af],  // coral rose crest
      ];
      // Three sweeping serrated Danxia ridges stepping higher across the landscape!
      for (let i = 0; i < layers.length; i++) {
        const [ly, col] = layers[i];
        const shrink = i * 0.55;
        // Main central rainbow peak
        b.box(-0.6 + i * 0.14, ly, -1.4, Math.max(1.4, 6.2 - shrink), 1.02, Math.max(1.2, 5.0 - shrink * 0.8), col);
        // Left stepped ridge
        if (i < 6) {
          b.box(-4.2 + i * 0.15, ly, 0.8, Math.max(1.2, 4.0 - shrink * 0.6), 1.02, Math.max(1.2, 4.2 - shrink * 0.6), col);
        }
        // Right stepped ridge
        if (i < 7) {
          b.box(3.8 - i * 0.12, ly, -0.4, Math.max(1.2, 4.6 - shrink * 0.65), 1.02, Math.max(1.2, 4.4 - shrink * 0.65), col);
        }
      }
      // Wooden tourist viewing boardwalk & Hexi overlook deck in foreground
      b.box(1.2, 0.7, 3.8, 5.4, 0.35, 1.3, 0x92400e);
      b.box(3.4, 1.05, 3.8, 2.0, 0.25, 2.0, 0xb45309);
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
