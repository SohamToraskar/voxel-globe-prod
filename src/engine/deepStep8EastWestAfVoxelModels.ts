import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 8 — Zambia (+8), Uganda (+8), Rwanda (+8) & Ghana (+8) = 32 models
export function buildDeepStep8EastWestAfVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇿🇲 ZAMBIA (+8)
    // ==========================================
    case 'zm8liuwaplain': {
      // Vast Barotse seasonal floodplain grass & shallow sky-mirroring pan
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x84a948);
      b.box(0.8, 0.55, 1.4, 7.6, 0.14, 5.2, 0x38bdf8, { opacity: 0.88 }); // shimmering flooded pan
      b.box(0.8, 0.65, 1.4, 5.8, 0.06, 3.8, 0x7dd3fc, { opacity: 0.7 });
      // Golden dry grass patches
      b.box(-3.6, 0.55, 2.2, 3.8, 0.2, 4.4, 0xd4a348);
      b.box(4.2, 0.55, -2.8, 3.6, 0.2, 3.6, 0xcab053);

      // Raised woodland island with flat-topped acacia & hyphaene palms
      b.box(-3.4, 0.55, -2.5, 4.8, 0.55, 4.2, 0x658334);
      b.box(-3.4, 1.1, -2.5, 3.6, 0.35, 3.0, 0x4d7c0f);
      // Flat-topped acacia tree
      b.box(-3.8, 1.45, -2.6, 0.45, 2.7, 0.45, 0x5c4033);
      b.box(-3.8, 4.15, -2.6, 3.4, 0.55, 2.6, 0x2e7d32);
      b.box(-3.5, 4.65, -2.4, 2.4, 0.38, 1.8, 0x43a047);
      // Fan palm beside acacia
      b.box(-2.0, 1.45, -1.9, 0.32, 3.1, 0.32, 0x78553a);
      b.box(-2.0, 4.55, -1.9, 1.6, 0.42, 1.6, 0x15803d);

      // Sweeping migrating herd of blue wildebeest crossing the plain
      const wildebeestCoords: [number, number][] = [
        [-2.2, 2.4],
        [-0.6, 2.9],
        [1.1, 2.1],
        [2.7, 2.8],
        [4.1, 1.7],
        [0.4, 0.3],
        [2.4, -0.4],
        [4.0, -1.5],
      ];
      for (const [wx, wz] of wildebeestCoords) {
        // Dark slate body, shoulders, legs & curved horns
        b.box(wx, 0.72, wz, 0.95, 0.58, 0.42, 0x334155);
        b.box(wx + 0.32, 0.96, wz, 0.4, 0.46, 0.44, 0x1e293b); // humped forequarters
        b.box(wx + 0.56, 1.08, wz, 0.26, 0.32, 0.28, 0x0f172a); // head & beard
        b.box(wx + 0.58, 1.38, wz, 0.14, 0.14, 0.48, 0xe2e8f0); // curved horns
        b.box(wx - 0.32, 0.55, wz - 0.12, 0.14, 0.28, 0.14, 0x1e293b);
        b.box(wx + 0.32, 0.55, wz + 0.12, 0.14, 0.28, 0.14, 0x1e293b);
      }

      // Dramatic glowing Barotse horizon sunset anvil cloud backdrop
      b.box(1.5, 5.2, -4.4, 6.2, 0.9, 1.2, 0xfef3c7, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(2.0, 6.1, -4.4, 4.4, 0.75, 1.0, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(-1.5, 5.6, -4.5, 1.2, 1.2, 0.3, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 1.05 }); // setting sun
      return true;
    }

    case 'zm8shiwangandu': {
      // Miombo estate grounds, terraced English lawn & distant Lake Shiwa Ng'andu strip
      b.box(0, 0, 0, 12.8, 0.55, 11.0, 0x4d7c0f);
      b.box(0, 0.55, 3.8, 12.4, 0.18, 2.2, 0x0284c7, { opacity: 0.85 }); // Lake of the Royal Crocodiles edge
      b.box(0, 0.55, -0.4, 10.6, 0.45, 6.8, 0xd6d3d1); // stone terrace podium
      b.box(0, 0.55, 1.8, 3.0, 0.28, 2.0, 0xe7e5e4); // grand garden approach stairs

      const brickRed = 0xb94a34;
      const darkBrick = 0x8f3422;
      const roofTile = 0x9a3412;
      const creamTrim = 0xfef3c7;

      // Central 2-story Shiwa House main red-brick manor block
      b.box(0, 1.0, -0.8, 6.4, 4.2, 3.8, brickRed);
      // Flanking projecting Tuscan-English wings
      b.box(-3.8, 1.0, -0.1, 2.2, 4.0, 4.4, brickRed);
      b.box(3.8, 1.0, -0.1, 2.2, 4.0, 4.4, brickRed);

      // Iconic front arched brick loggia arcade
      for (const px of [-2.4, -1.2, 0.0, 1.2, 2.4]) {
        b.box(px, 1.0, 1.25, 0.42, 2.1, 0.45, darkBrick);
      }
      b.box(0, 3.0, 1.25, 5.4, 0.45, 0.52, creamTrim);
      // Recessed warm lantern-lit veranda & tall arched mullioned windows
      b.box(0, 1.2, 0.95, 4.8, 1.8, 0.25, 0x451a03);
      for (const wx of [-1.8, -0.6, 0.6, 1.8]) {
        b.box(wx, 1.5, 1.02, 0.55, 1.1, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
        b.box(wx, 3.6, 1.12, 0.62, 1.05, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Wing arched windows
      for (const wx of [-3.8, 3.8]) {
        b.box(wx, 1.7, 2.12, 0.9, 1.35, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
        b.box(wx, 3.55, 2.12, 0.9, 1.05, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }

      // Stepped estate-kiln terracotta hipped roofs & twin wing gables
      b.box(0, 5.2, -0.8, 7.0, 0.65, 4.4, roofTile);
      b.box(0, 5.85, -0.8, 5.4, 0.65, 3.2, 0x7c2d12);
      b.box(0, 6.5, -0.8, 3.8, 0.45, 1.8, roofTile);
      for (const gx of [-3.8, 3.8]) {
        b.box(gx, 5.0, -0.1, 2.6, 0.75, 4.9, roofTile);
        b.box(gx, 5.75, -0.1, 1.6, 0.65, 4.5, 0x7c2d12);
      }

      // Tall estate brick chimney stacks
      b.box(-2.2, 6.2, -1.6, 0.72, 2.2, 0.72, darkBrick);
      b.box(2.2, 6.2, -1.6, 0.72, 2.2, 0.72, darkBrick);
      b.box(-2.2, 8.4, -1.6, 0.88, 0.25, 0.88, creamTrim);
      b.box(2.2, 8.4, -1.6, 0.88, 0.25, 0.88, creamTrim);

      // Formal cypress trees flanking the front garden terrace
      for (const cx of [-5.2, -2.5, 2.5, 5.2]) {
        b.box(cx, 0.55, 2.5, 0.35, 0.55, 0.35, 0x5c4033);
        b.box(cx, 1.1, 2.5, 0.88, 2.2, 0.88, 0x14532d);
        b.box(cx, 3.3, 2.5, 0.52, 0.9, 0.52, 0x166534);
      }
      return true;
    }

    case 'zm8bangweulushoebill': {
      // Shimmering flooded Bangweulu wetland lagoon
      b.box(0, 0, 0, 12.6, 0.5, 11.0, 0x0369a1);
      b.box(0, 0.5, 0, 12.2, 0.14, 10.6, 0x38bdf8, { opacity: 0.78 });

      // Floating papyrus marsh islands
      b.box(-0.6, 0.52, -0.4, 5.4, 0.42, 4.6, 0x3f6212);
      b.box(-4.2, 0.52, -2.8, 3.2, 0.38, 3.2, 0x4d7c0f);
      b.box(4.2, 0.52, -2.6, 3.0, 0.38, 3.0, 0x4d7c0f);

      // Tall feathery papyrus reed clusters
      const reedClusters: [number, number, number][] = [
        [-4.4, -2.8, 3.6],
        [-3.4, -3.4, 3.1],
        [-2.4, -1.8, 2.8],
        [4.2, -2.5, 3.5],
        [3.4, -3.2, 2.9],
        [-4.0, 2.4, 2.6],
        [1.8, -2.4, 2.9],
      ];
      for (const [rx, rz, rh] of reedClusters) {
        b.box(rx, 0.75, rz, 0.24, rh, 0.24, 0x65a30d);
        b.box(rx, 0.75 + rh, rz, 1.05, 0.45, 1.05, 0x84cc16);
        b.box(rx + 0.4, 0.75, rz + 0.35, 0.2, rh * 0.85, 0.2, 0x4d7c0f);
        b.box(rx + 0.4, 0.75 + rh * 0.85, rz + 0.35, 0.82, 0.35, 0.82, 0xa3e635);
      }

      // Heroic statue-still RARE BLUE-GREY SHOEBILL STORK at center island!
      const slateBlue = 0x64748b;
      const wingGrey = 0x475569;
      const billTan = 0xd6b588;
      // Long dark wading legs
      b.box(-0.9, 0.94, -0.2, 0.24, 2.5, 0.24, 0x1e293b);
      b.box(-0.2, 0.94, -0.2, 0.24, 2.5, 0.24, 0x1e293b);
      // Plump upright blue-grey torso & folded wings
      b.box(-0.55, 3.25, -0.35, 1.75, 2.15, 2.25, slateBlue);
      b.box(-0.55, 3.55, -0.55, 2.05, 1.65, 1.95, wingGrey);
      b.box(-0.55, 3.05, -1.6, 1.1, 0.9, 0.85, 0x334155); // tail feathers
      // Thick neck & broad head with signature feathery crest
      b.box(-0.55, 5.3, 0.15, 0.95, 1.15, 0.95, slateBlue);
      b.box(-0.55, 6.25, 0.25, 1.28, 1.05, 1.25, slateBlue);
      b.box(-0.55, 7.25, -0.25, 0.65, 0.48, 0.68, 0x94a3b8); // spiky occipital crest!
      // Golden staring eyes
      b.box(-1.18, 6.72, 0.55, 0.16, 0.24, 0.24, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(0.08, 6.72, 0.55, 0.16, 0.24, 0.24, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // MASSIVE iconic wooden-shoe-shaped hooked bill!
      b.box(-0.55, 6.15, 1.45, 1.18, 0.82, 1.55, billTan);
      b.box(-0.55, 6.32, 2.22, 0.85, 0.55, 0.42, 0xc29b68);
      b.box(-0.55, 5.9, 2.38, 0.35, 0.42, 0.24, 0x451a03); // sharp nail hook tip

      // Traditional wooden mokoro dugout canoe gliding in the foreground channel
      b.box(3.2, 0.58, 2.6, 3.8, 0.42, 1.05, 0x78350f);
      b.box(3.2, 0.85, 2.6, 2.9, 0.22, 0.68, 0x451a03);
      b.box(4.4, 0.85, 2.6, 0.38, 1.25, 0.38, 0xf59e0b); // canoe poler
      b.box(4.85, 0.6, 2.4, 0.12, 2.6, 0.12, 0xd6b588); // long wooden pole
      return true;
    }

    case 'zm8nsumbutanganyika': {
      // Crystal-clear deep sapphire Lake Tanganyika waters & golden bay sand
      b.box(0, 0, 0, 12.8, 0.5, 11.2, 0x0369a1);
      b.box(1.5, 0.5, 1.8, 9.2, 0.14, 7.2, 0x0ea5e9, { opacity: 0.85 });
      b.box(2.4, 0.58, 2.4, 5.8, 0.08, 4.4, 0x38bdf8, { opacity: 0.75 });

      // Curved golden Kasaba Bay sand beach
      b.box(-1.8, 0.5, 0.4, 7.2, 0.42, 6.6, 0xfde68a);
      b.box(1.4, 0.5, -2.0, 5.4, 0.36, 3.8, 0xfcd34d);

      // Steep rugged granite Rift Valley headland rising on the northwest flank
      b.box(-3.8, 0.9, -2.8, 4.8, 2.4, 4.6, 0x64748b);
      b.box(-4.1, 3.3, -3.0, 3.8, 2.2, 3.6, 0x78716c);
      b.box(-4.2, 5.5, -3.2, 2.5, 1.5, 2.5, 0x94a3b8);
      // Lush green escarpment trees crowning the granite promontory
      b.box(-3.8, 7.0, -3.1, 2.8, 0.85, 2.4, 0x15803d);
      b.box(-1.6, 1.2, -3.4, 2.2, 1.6, 2.0, 0x166534);

      // African Elephant strolling right onto the golden Tanganyika beach!
      const eleGrey = 0x6b7280;
      b.box(0.8, 1.4, -0.5, 1.9, 1.35, 1.2, eleGrey); // body
      b.box(1.75, 1.75, -0.5, 0.85, 0.95, 0.95, eleGrey); // head
      b.box(1.65, 1.75, -1.15, 0.35, 0.95, 0.55, 0x4b5563); // left ear
      b.box(1.65, 1.75, 0.15, 0.35, 0.95, 0.55, 0x4b5563); // right ear
      b.box(2.25, 1.1, -0.5, 0.32, 1.05, 0.32, eleGrey); // curved trunk reaching toward water
      b.box(2.25, 1.55, -0.78, 0.55, 0.16, 0.16, 0xfefce8); // ivory tusks
      b.box(2.25, 1.55, -0.22, 0.55, 0.16, 0.16, 0xfefce8);
      // Four sturdy legs
      for (const [lx, lz] of [
        [0.15, -0.9],
        [0.15, -0.1],
        [1.35, -0.9],
        [1.35, -0.1],
      ] as [number, number][]) {
        b.box(lx, 0.85, lz, 0.36, 0.65, 0.36, 0x4b5563);
      }

      // White lake fishing/safari launch anchored in sapphire bay + glowing cichlid shimmer
      b.box(3.4, 0.68, 2.8, 3.0, 0.52, 1.35, 0xf8fafc);
      b.box(3.2, 1.2, 2.8, 1.4, 0.72, 1.15, 0x0284c7);
      b.box(3.2, 1.92, 2.8, 1.6, 0.18, 1.25, 0xffffff);
      // Glowing cichlid shimmer spots in the clear shallows
      b.box(1.2, 0.62, 2.6, 0.38, 0.12, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      b.box(1.9, 0.62, 1.8, 0.35, 0.12, 0.22, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.7 });
      return true;
    }

    case 'zm8siomangonyefalls': {
      // Lower roaring turquoise Zambezi plunge basin
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x0e7490);
      b.box(0, 0.55, 1.6, 10.4, 0.2, 6.8, 0x06b6d4, { opacity: 0.85 });

      const basalt = 0x1e293b;
      const darkBasalt = 0x0f172a;
      const foam = 0xe0f2fe;

      // Iconic HORSESHOE BLACK BASALT LEDGE wrapping the upper Zambezi!
      // Back central rim
      b.box(0, 0.55, -3.4, 9.6, 3.6, 3.2, darkBasalt);
      // Left horseshoe arm
      b.box(-4.4, 0.55, -0.4, 3.2, 3.5, 6.0, basalt);
      // Right horseshoe arm
      b.box(4.4, 0.55, -0.4, 3.2, 3.5, 6.0, basalt);
      // Upper wide Zambezi river shelf behind the crescent lip
      b.box(0, 4.15, -3.8, 11.4, 0.35, 2.6, 0x0284c7, { opacity: 0.9 });
      b.box(-4.4, 4.05, -0.6, 2.4, 0.3, 4.8, 0x0284c7, { opacity: 0.9 });
      b.box(4.4, 4.05, -0.6, 2.4, 0.3, 4.8, 0x0284c7, { opacity: 0.9 });

      // Sweeping horseshoe curtains of foaming whitewater plunging into the canyon!
      // Rear main curtain chutes
      for (const cx of [-2.4, -0.8, 0.8, 2.4]) {
        b.box(cx, 0.75, -1.65, 1.25, 3.55, 0.52, 0x38bdf8, { opacity: 0.88 });
        b.box(cx, 0.8, -1.45, 0.85, 3.4, 0.22, foam, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      }
      // Left & right inward-facing horseshoe chutes
      for (const cz of [-0.6, 1.1]) {
        b.box(-2.65, 0.75, cz, 0.5, 3.45, 1.25, 0x38bdf8, { opacity: 0.88 });
        b.box(-2.45, 0.8, cz, 0.22, 3.3, 0.85, foam, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
        b.box(2.65, 0.75, cz, 0.5, 3.45, 1.25, 0x38bdf8, { opacity: 0.88 });
        b.box(2.45, 0.8, cz, 0.22, 3.3, 0.85, foam, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      }

      // Billowing mist & whitewater rapids around dry-season mid-stream lava boulders
      b.box(0, 0.75, -0.5, 4.8, 0.55, 2.4, foam, { emissive: 0xe0f2fe, emissiveIntensity: 0.45, opacity: 0.88 });
      b.box(-1.2, 0.55, 2.4, 1.4, 1.15, 1.2, basalt);
      b.box(1.5, 0.55, 3.0, 1.6, 0.95, 1.3, darkBasalt);
      b.box(0.2, 0.72, 2.8, 2.2, 0.32, 1.4, foam, { opacity: 0.82 });

      // Dry-season rocky riverbanks & green Zambezi woodland tufts on rim
      for (const [tx, tz] of [
        [-5.2, -3.8],
        [-5.0, 1.8],
        [5.2, -3.8],
        [5.0, 1.8],
      ] as [number, number][]) {
        b.box(tx, 4.05, tz, 0.42, 1.1, 0.42, 0x5c4033);
        b.box(tx, 5.15, tz, 1.65, 0.95, 1.65, 0x15803d);
      }
      return true;
    }

    case 'zm8mutinondodomes': {
      // Muchinga Escarpment grassy dambo valley & crystal mountain stream
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x65a30d);
      b.box(1.2, 0.55, 3.2, 9.6, 0.16, 1.6, 0x38bdf8, { opacity: 0.85 }); // clear meandering stream
      b.box(-2.8, 0.55, 3.8, 2.6, 0.18, 2.0, 0x0ea5e9, { opacity: 0.85 }); // crystal swimming pool

      // Massive rounded Precambrian GRANITE WHALEBACK INSELBERG DOMES (dwalas)!
      const granite = 0x78716c;
      const warmGranite = 0xa8a29e;
      const lichen = 0xd97706;
      // Primary whaleback dome (long smooth stepped ellipsoid silhouette)
      b.box(-0.6, 0.55, -1.2, 9.2, 1.6, 6.2, granite);
      b.box(-0.6, 2.15, -1.2, 7.8, 1.5, 5.0, warmGranite);
      b.box(-0.6, 3.65, -1.2, 6.0, 1.35, 3.8, granite);
      b.box(-0.6, 5.0, -1.2, 4.0, 1.0, 2.5, warmGranite);
      b.box(-0.6, 6.0, -1.2, 2.2, 0.55, 1.4, 0xd6d3d1); // sunlit exfoliated summit spine
      // Orange-gold rock lichen streaks painted across the dome
      b.box(-2.2, 3.7, 0.72, 1.6, 0.9, 0.18, lichen);
      b.box(1.2, 5.05, 0.12, 1.5, 0.65, 0.18, 0xeab308);

      // Secondary flanking granite dome to the northeast
      b.box(4.0, 0.55, -3.2, 3.8, 1.8, 3.4, 0x57534e);
      b.box(4.0, 2.35, -3.2, 2.6, 1.35, 2.4, warmGranite);
      b.box(4.0, 3.7, -3.2, 1.5, 0.75, 1.4, 0xd6d3d1);

      // Fiery spring MIOMBO WOODLAND canopy in crimson, copper, bronze & emerald!
      const miomboTrees: [number, number, number][] = [
        [-4.8, 2.2, 0xb91c1c],
        [-3.4, 2.6, 0xd97706],
        [2.6, 1.9, 0x15803d],
        [4.5, 1.6, 0xc2410c],
        [-5.1, -3.6, 0xea580c],
        [0.4, 2.4, 0x16a34a],
        [5.0, -0.4, 0xb45309],
      ];
      for (const [tx, tz, col] of miomboTrees) {
        b.box(tx, 0.55, tz, 0.32, 1.35, 0.32, 0x5c4033);
        b.box(tx, 1.9, tz, 1.65, 0.85, 1.55, col);
        b.box(tx, 2.75, tz, 1.05, 0.42, 1.05, col);
      }
      return true;
    }

    case 'zm8lusakafreedomlilayi': {
      // Split civic Independence Plaza (left) & leafy Lilayi Acacia Sanctuary (right)
      b.box(0, 0, 0, 12.8, 0.55, 11.0, 0x64748b);
      b.box(-3.0, 0.55, 0, 6.2, 0.18, 10.2, 0x94a3b8); // Independence Ave stone plaza
      b.box(3.2, 0.55, 0, 6.0, 0.22, 10.2, 0x65a30d); // Lilayi savanna grounds

      // --- LEFT: LUSAKA FREEDOM STATUE (Snapping Chains!) ---
      b.box(-3.0, 0.73, -0.4, 4.2, 0.55, 4.2, 0xd6d3d1);
      b.box(-3.0, 1.28, -0.4, 3.2, 0.65, 3.2, 0xe7e5e4);
      b.box(-3.0, 1.93, -0.4, 2.1, 2.1, 2.1, 0x475569); // dark granite pedestal
      b.box(-3.0, 2.55, 0.68, 1.3, 0.72, 0.14, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.45 }); // bronze plaque

      // Iconic bronze freedom fighter figure breaking chains overhead
      const bronze = 0x78350f;
      const hiBronze = 0x92400e;
      b.box(-3.35, 4.03, -0.4, 0.44, 1.55, 0.48, bronze); // left leg
      b.box(-2.65, 4.03, -0.4, 0.44, 1.55, 0.48, bronze); // right leg
      b.box(-3.0, 5.58, -0.4, 1.15, 1.55, 0.68, hiBronze); // muscular torso
      b.box(-3.0, 7.13, -0.4, 0.68, 0.72, 0.68, hiBronze); // head
      // Raised triumphant arms snapping iron chain links!
      b.box(-3.85, 6.7, -0.4, 0.42, 1.55, 0.42, bronze);
      b.box(-2.15, 6.7, -0.4, 0.42, 1.55, 0.42, bronze);
      // Snapped glowing chain halves dangling from raised wrists!
      b.box(-3.85, 8.25, -0.4, 0.55, 0.25, 0.25, 0xe2e8f0, { emissive: 0xfef08a, emissiveIntensity: 0.5 });
      b.box(-2.15, 8.25, -0.4, 0.55, 0.25, 0.25, 0xe2e8f0, { emissive: 0xfef08a, emissiveIntensity: 0.5 });
      // Zambian flag colors accent ribbon at plaza base
      b.box(-3.0, 0.75, 2.8, 4.2, 0.16, 0.5, 0x16a34a);
      b.box(-1.6, 0.75, 2.8, 0.45, 0.18, 0.52, 0xdc2626);
      b.box(-1.15, 0.75, 2.8, 0.45, 0.18, 0.52, 0x0f172a);
      b.box(-0.7, 0.75, 2.8, 0.45, 0.18, 0.52, 0xf97316);

      // --- RIGHT: LILAYI ELEPHANT NURSERY (Orphaned Calves + Shade Boma!) ---
      // Thatched milk-feeding boma shelter & acacia tree
      b.box(3.4, 0.77, -2.8, 0.32, 2.4, 0.32, 0x78350f);
      b.box(5.4, 0.77, -2.8, 0.32, 2.4, 0.32, 0x78350f);
      b.box(4.4, 3.17, -2.8, 3.2, 0.85, 2.4, 0xca8a04); // thatched roof
      b.box(1.5, 0.77, -3.2, 0.38, 2.8, 0.38, 0x5c4033);
      b.box(1.5, 3.57, -3.2, 2.8, 0.55, 2.4, 0x15803d); // umbrella acacia

      // Two adorable orphaned baby elephants trotting toward keeper
      for (const [ex, ez, sc] of [
        [2.4, 1.1, 1.0],
        [4.2, 2.4, 0.82],
      ] as [number, number, number][]) {
        b.box(ex, 1.15, ez, 1.35 * sc, 0.95 * sc, 0.88 * sc, 0x6b7280);
        b.box(ex - 0.65 * sc, 1.4, ez, 0.62 * sc, 0.68 * sc, 0.68 * sc, 0x6b7280);
        b.box(ex - 0.55 * sc, 1.4, ez - 0.45 * sc, 0.22 * sc, 0.65 * sc, 0.38 * sc, 0x4b5563);
        b.box(ex - 0.55 * sc, 1.4, ez + 0.45 * sc, 0.22 * sc, 0.65 * sc, 0.38 * sc, 0x4b5563);
        b.box(ex - 1.0 * sc, 1.0, ez, 0.22 * sc, 0.68 * sc, 0.22 * sc, 0x6b7280);
        b.box(ex - 0.4 * sc, 0.77, ez - 0.25 * sc, 0.24 * sc, 0.45 * sc, 0.24 * sc, 0x4b5563);
        b.box(ex + 0.4 * sc, 0.77, ez + 0.25 * sc, 0.24 * sc, 0.45 * sc, 0.24 * sc, 0x4b5563);
      }
      // Keeper in green ranger shirt holding white milk bottle
      b.box(1.1, 0.77, 1.2, 0.42, 1.15, 0.42, 0x166534);
      b.box(1.1, 1.92, 1.2, 0.38, 0.38, 0.38, 0x451a03);
      b.box(1.42, 1.35, 1.2, 0.22, 0.42, 0.22, 0xffffff);
      return true;
    }

    case 'zm8lumangwefalls': {
      // Foaming emerald Kalungwishi plunge gorge
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x0f766e);
      b.box(0, 0.55, 2.2, 11.6, 0.2, 5.6, 0x14b8a6, { opacity: 0.85 });

      // Wide 160m-style sandstone escarpment amphitheater cliff
      const sandstone = 0x92400e;
      const cliffRock = 0x78350f;
      b.box(0, 0.55, -2.8, 12.2, 5.2, 4.4, cliffRock);
      b.box(-5.2, 0.55, 0.4, 2.4, 4.6, 4.4, sandstone);
      b.box(5.2, 0.55, 0.4, 2.4, 4.6, 4.4, sandstone);
      // Upper broad Kalungwishi river flowing to the rim
      b.box(0, 5.75, -3.2, 11.6, 0.32, 3.6, 0x0284c7, { opacity: 0.9 });

      // BROAD CURTAIN WATERFALL plunging 40 m across nearly the entire cliff!
      b.box(0, 0.75, -0.45, 9.2, 5.15, 0.55, 0x38bdf8, { opacity: 0.88 });
      for (const fx of [-3.6, -2.0, -0.4, 1.2, 2.8, 3.9]) {
        b.box(fx, 0.8, -0.18, 0.92, 5.0, 0.24, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.38 });
      }

      // Billowing mist cloud & sunlit rainbow shimmer at waterfall base!
      b.box(0, 0.75, 0.65, 9.6, 0.95, 2.1, 0xf0f9ff, { emissive: 0xe0f2fe, emissiveIntensity: 0.5, opacity: 0.85 });
      b.box(-2.2, 1.65, 1.2, 3.2, 0.35, 0.5, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.55, opacity: 0.65 });

      // Spray-fed POCKET RAINFOREST clinging densely to the wet cliff rims & banks
      const lushSpots: [number, number, number][] = [
        [-5.2, 5.15, -1.6],
        [-5.1, 5.15, 0.8],
        [-4.9, 5.15, 2.4],
        [5.2, 5.15, -1.6],
        [5.1, 5.15, 0.8],
        [4.9, 5.15, 2.4],
        [-4.6, 5.75, -4.4],
        [4.6, 5.75, -4.4],
      ];
      for (const [lx, ly, lz] of lushSpots) {
        b.box(lx, ly, lz, 1.7, 1.2, 1.7, 0x15803d);
        b.box(lx, ly + 1.2, lz, 1.2, 0.85, 1.2, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇺🇬 UGANDA (+8)
    // ==========================================
    case 'ug8kibalechimpanzees': {
      // Rich mossy equatorial rainforest floor & Bigodi streamlet
      b.box(0, 0, 0, 12.6, 0.55, 11.0, 0x14532d);
      b.box(2.2, 0.55, 2.8, 5.6, 0.14, 1.8, 0x0284c7, { opacity: 0.8 });
      b.box(-2.6, 0.55, 2.2, 4.6, 0.22, 3.2, 0x365314); // fern undergrowth

      // Massive 55 m BUTTRESS-ROOTED STRANGLER FIG & MAHOGANY GIANTS!
      const bark = 0x5c4033;
      const darkBark = 0x3f2a1d;
      // Central giant buttress fig tree
      b.box(-1.6, 0.55, -1.4, 2.2, 6.4, 2.2, bark);
      // Flared triangular buttress roots radiating outward
      b.box(-3.1, 0.55, -1.4, 1.2, 2.4, 0.65, darkBark);
      b.box(-0.1, 0.55, -1.4, 1.2, 2.4, 0.65, darkBark);
      b.box(-1.6, 0.55, 0.1, 0.65, 2.4, 1.2, darkBark);
      b.box(-1.6, 0.55, -2.9, 0.65, 2.4, 1.2, darkBark);
      // Soaring emerald vaulted canopy layers
      b.box(-1.6, 6.8, -1.4, 6.8, 1.45, 5.8, 0x15803d);
      b.box(-1.6, 8.25, -1.4, 4.8, 1.1, 4.2, 0x22c55e);
      b.box(-1.6, 9.35, -1.4, 2.8, 0.65, 2.4, 0x4ade80);

      // Second mahogany tree on right linked by sweeping mossy fig bough
      b.box(3.4, 0.55, -1.8, 1.5, 5.8, 1.5, darkBark);
      b.box(3.4, 6.35, -1.8, 4.6, 1.35, 4.4, 0x166534);
      b.box(3.4, 7.7, -1.8, 3.0, 0.9, 2.8, 0x16a34a);
      // Horizontal foraging bough & hanging liana vines
      b.box(0.9, 4.3, -1.5, 4.4, 0.52, 0.55, bark);
      for (const vx of [-0.2, 1.4, 2.6]) {
        b.box(vx, 2.0, -1.5, 0.16, 2.4, 0.16, 0x4d7c0f);
      }

      // WILD EASTERN CHIMPANZEE TROOP foraging on the bough & forest floor!
      const chimpLocations: [number, number, number][] = [
        [0.8, 4.82, -1.5], // chimp sitting on high fig branch
        [2.2, 4.82, -1.45], // chimp reaching for figs
        [-0.4, 0.77, 1.6], // alpha male knuckle-walking on trail
        [1.4, 0.77, 0.8], // juvenile chimp
      ];
      for (const [cx, cy, cz] of chimpLocations) {
        b.box(cx, cy, cz, 0.85, 0.75, 0.68, 0x18181b); // black furry body
        b.box(cx + 0.18, cy + 0.72, cz + 0.08, 0.55, 0.55, 0.55, 0x27272a); // head
        b.box(cx + 0.44, cy + 0.78, cz + 0.1, 0.18, 0.34, 0.36, 0xd6b588); // pale tan face
        b.box(cx + 0.2, cy + 0.92, cz - 0.26, 0.14, 0.22, 0.14, 0xd6b588); // ears
        b.box(cx + 0.2, cy + 0.92, cz + 0.42, 0.14, 0.22, 0.14, 0xd6b588);
      }
      // Bright ripe red-orange figs glowing in canopy
      for (const [fx, fy, fz] of [
        [1.5, 6.5, -0.6],
        [-0.4, 6.6, -0.2],
        [2.6, 6.2, -1.2],
      ] as [number, number, number][]) {
        b.box(fx, fy, fz, 0.28, 0.28, 0.28, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.5 });
      }
      return true;
    }

    case 'ug8kideponarusvalley': {
      // Sun-baked golden Karamoja savanna & meandering Narus River watering pool
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0xca8a04);
      b.box(0, 0.55, 2.2, 11.4, 0.16, 3.6, 0xa16207);
      b.box(1.4, 0.65, 2.6, 6.4, 0.14, 2.3, 0x0284c7, { opacity: 0.85 }); // perennial Narus pool

      // Dramatic rugged KARAMOJA / MOUNT MORUNGOLE volcanic mountain skyline!
      b.box(-3.0, 0.55, -3.6, 6.4, 3.6, 3.4, 0x475569);
      b.box(-3.2, 4.15, -3.8, 4.4, 2.6, 2.6, 0x64748b);
      b.box(-3.2, 6.75, -3.8, 2.2, 1.5, 1.6, 0x94a3b8);
      b.box(3.2, 0.55, -3.5, 5.8, 3.2, 3.2, 0x334155);
      b.box(3.4, 3.75, -3.7, 3.8, 2.2, 2.4, 0x475569);
      b.box(3.5, 5.95, -3.7, 1.8, 1.2, 1.4, 0x64748b);

      // Iconic granite KOPJE boulder outcrop with golden pride lion perched on top!
      b.box(-3.6, 0.55, 1.6, 3.4, 1.6, 2.8, 0x78716c);
      b.box(-3.8, 2.15, 1.5, 2.4, 1.0, 2.0, 0xa8a29e);
      // Reclining savanna lion surveying Narus Valley
      b.box(-3.6, 3.15, 1.5, 1.15, 0.55, 0.58, 0xd97706);
      b.box(-2.95, 3.35, 1.5, 0.58, 0.68, 0.68, 0x78350f); // dark lion mane

      // Tall Borassus fan palms & flat acacias
      for (const [px, pz] of [
        [-0.4, -0.8],
        [4.8, -0.4],
      ] as [number, number][]) {
        b.box(px, 0.55, pz, 0.38, 3.8, 0.38, 0x78553a);
        b.box(px, 4.35, pz, 1.85, 0.72, 1.85, 0x15803d);
      }

      // Massive Cape buffalo herd drinking by the Narus River pools
      for (const [bx, bz] of [
        [0.4, 1.2],
        [2.0, 1.0],
        [3.4, 1.5],
        [1.2, 3.8],
        [3.0, 3.9],
      ] as [number, number][]) {
        b.box(bx, 0.75, bz, 1.05, 0.68, 0.55, 0x1e293b);
        b.box(bx - 0.52, 0.95, bz, 0.36, 0.42, 0.42, 0x0f172a);
        b.box(bx - 0.56, 1.32, bz, 0.16, 0.14, 0.64, 0xd6d3d1); // heavy boss horns
      }
      return true;
    }

    case 'ug8ziwarhinosanctuary': {
      // Tranquil Nakasongola golden-green savanna & dusty walking-trek trail
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x65a30d);
      b.box(0, 0.55, 2.8, 12.0, 0.12, 2.2, 0xd6b588); // sandy foot-tracking path
      b.box(-3.8, 0.55, -2.6, 3.6, 0.16, 2.6, 0x0ea5e9, { opacity: 0.75 }); // Lugogo swamp wallow

      // Flat-topped whistling-thorn umbrella acacia trees
      for (const [ax, az, h] of [
        [-4.2, -1.8, 3.4],
        [3.8, -2.6, 3.8],
      ] as [number, number, number][]) {
        b.box(ax, 0.55, az, 0.44, h, 0.44, 0x5c4033);
        b.box(ax, 0.55 + h, az, 4.2, 0.58, 3.4, 0x15803d);
        b.box(ax, 1.1 + h, az, 2.8, 0.4, 2.2, 0x22c55e);
      }

      // Heroic SOUTHERN WHITE RHINOCEROS + Calf grazing calmly in center!
      const rhinoGrey = 0x71717a;
      const darkGrey = 0x52525b;
      const hornCream = 0xe7e5e4;
      // Adult White Rhino
      b.box(-0.6, 1.25, 0.0, 3.1, 1.65, 1.55, rhinoGrey); // massive barrel torso
      b.box(0.55, 1.85, 0.0, 1.2, 1.25, 1.48, darkGrey); // iconic shoulder hump
      b.box(1.55, 1.25, 0.0, 1.25, 1.15, 1.12, rhinoGrey); // broad square-lipped head
      b.box(1.3, 2.35, -0.42, 0.25, 0.35, 0.22, darkGrey); // alert ears
      b.box(1.3, 2.35, 0.42, 0.25, 0.35, 0.22, darkGrey);
      // Iconic long curved anterior horn + shorter rear horn!
      b.box(2.25, 2.25, 0.0, 0.36, 1.15, 0.32, hornCream);
      b.box(2.42, 3.15, 0.0, 0.22, 0.45, 0.22, 0xfefce8);
      b.box(1.78, 2.25, 0.0, 0.28, 0.55, 0.26, hornCream);
      // Four sturdy pillar legs
      for (const [lx, lz] of [
        [-1.7, -0.52],
        [-1.7, 0.52],
        [0.45, -0.52],
        [0.45, 0.52],
      ] as [number, number][]) {
        b.box(lx, 0.55, lz, 0.48, 0.78, 0.48, darkGrey);
      }

      // Adorable White Rhino Calf walking beside its mother
      b.box(-1.6, 0.95, 2.1, 1.55, 0.9, 0.85, 0x94a3b8);
      b.box(-0.7, 1.0, 2.1, 0.65, 0.65, 0.62, 0x94a3b8);
      b.box(-0.35, 1.55, 2.1, 0.18, 0.35, 0.18, hornCream);
      b.box(-2.1, 0.55, 1.85, 0.26, 0.45, 0.26, darkGrey);
      b.box(-1.1, 0.55, 2.35, 0.26, 0.45, 0.26, darkGrey);

      // Uganda Wildlife Authority ranger on foot at respectful distance
      b.box(4.2, 0.67, 2.9, 0.45, 1.25, 0.45, 0x166534);
      b.box(4.2, 1.92, 2.9, 0.4, 0.4, 0.4, 0x451a03);
      b.box(4.2, 2.32, 2.9, 0.58, 0.16, 0.58, 0x365314); // ranger bush hat
      return true;
    }

    case 'ug8lakemburozebras': {
      // Split rolling Ankole savanna hills (left/back) & shimmering Lake Mburo (front/right)
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x0369a1);
      b.box(1.6, 0.55, 1.8, 9.2, 0.14, 7.2, 0x0ea5e9, { opacity: 0.85 });

      // Rolling golden-green Ankole shoreline hill
      b.box(-3.0, 0.55, -1.6, 6.8, 1.15, 7.6, 0x65a30d);
      b.box(-3.6, 1.7, -2.8, 5.2, 1.1, 4.6, 0x84cc16);
      b.box(-4.0, 2.8, -3.4, 3.2, 0.75, 2.8, 0xa3e635);

      // Whistling-thorn acacia & overhanging shoreline fig tree
      b.box(-4.2, 3.55, -3.2, 0.38, 2.3, 0.38, 0x5c4033);
      b.box(-4.2, 5.85, -3.2, 3.2, 0.55, 2.6, 0x15803d);

      // Crisp black-and-white PLAINS ZEBRA HERD grazing on the Ankole slope!
      const zebras: [number, number, number][] = [
        [-3.4, 1.7, 0.4],
        [-1.6, 1.7, -0.9],
        [-3.8, 2.8, -1.6],
      ];
      for (const [zx, zy, zz] of zebras) {
        // Striped body built with alternating white & jet-black voxel bands
        b.box(zx - 0.38, zy + 0.45, zz, 0.28, 0.62, 0.46, 0xf8fafc);
        b.box(zx - 0.1, zy + 0.45, zz, 0.24, 0.62, 0.46, 0x0f172a);
        b.box(zx + 0.16, zy + 0.45, zz, 0.26, 0.62, 0.46, 0xf8fafc);
        b.box(zx + 0.42, zy + 0.45, zz, 0.22, 0.62, 0.46, 0x0f172a);
        // Neck, upright striped mane & head
        b.box(zx + 0.56, zy + 0.92, zz, 0.32, 0.65, 0.32, 0xf8fafc);
        b.box(zx + 0.44, zy + 1.0, zz, 0.14, 0.6, 0.16, 0x0f172a);
        b.box(zx + 0.82, zy + 1.25, zz, 0.42, 0.32, 0.3, 0x0f172a);
        // Legs
        b.box(zx - 0.35, zy, zz - 0.14, 0.15, 0.48, 0.15, 0xf8fafc);
        b.box(zx + 0.35, zy, zz + 0.14, 0.15, 0.48, 0.15, 0xf8fafc);
      }

      // Shaded Lake Mburo SAFARI BOAT gliding past surfacing hippos & papyrus!
      b.box(2.6, 0.65, 2.2, 3.6, 0.52, 1.55, 0xf8fafc);
      b.box(2.6, 0.85, 2.2, 3.7, 0.16, 1.6, 0x0284c7);
      // Canopy posts & shaded roof
      b.box(1.3, 1.15, 1.6, 0.14, 1.2, 0.14, 0x334155);
      b.box(3.8, 1.15, 1.6, 0.14, 1.2, 0.14, 0x334155);
      b.box(1.3, 1.15, 2.8, 0.14, 1.2, 0.14, 0x334155);
      b.box(3.8, 1.15, 2.8, 0.14, 1.2, 0.14, 0x334155);
      b.box(2.55, 2.35, 2.2, 3.0, 0.18, 1.55, 0xd97706);

      // Surfacing hippo head & papyrus reed fringe
      b.box(3.8, 0.62, -0.8, 1.1, 0.55, 0.85, 0x6b5b6e);
      b.box(4.2, 1.05, -0.8, 0.42, 0.22, 0.65, 0x58495c);
      b.box(5.0, 0.55, -2.8, 1.4, 1.9, 1.4, 0x65a30d);
      return true;
    }

    case 'ug8semulikisempaya': {
      // Dense lowland Semuliki rainforest perimeter & pale geothermal mineral sinter flats
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x14532d);
      b.box(0, 0.55, 0, 8.8, 0.35, 7.6, 0xe7e5e4); // pale sulfur-encrusted travertine mineral flat
      b.box(0, 0.88, -0.2, 6.2, 0.18, 5.4, 0xfef3c7); // sulfur-ochre rim

      // Boiling 103°C NYANSIMBI "FEMALE" HOT SPRING cauldron!
      b.box(0, 0.96, -0.2, 4.4, 0.18, 3.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.55 });
      b.box(0, 1.06, -0.2, 2.8, 0.15, 2.4, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.75 });
      // Erupting bubbling geyser column!
      b.box(0, 1.2, -0.2, 1.15, 2.6, 1.15, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.6, opacity: 0.9 });
      b.box(0, 3.6, -0.2, 1.65, 0.85, 1.65, 0xf8fafc, { emissive: 0xffffff, emissiveIntensity: 0.45, opacity: 0.82 });

      // Swirling rising columns of fragrant white geothermal STEAM!
      const steamPuffs: [number, number, number, number][] = [
        [-0.7, 4.4, -0.4, 1.7],
        [0.8, 5.1, 0.2, 2.0],
        [-0.3, 6.1, -0.2, 2.3],
        [0.9, 7.0, -0.5, 1.8],
        [-1.4, 2.8, 0.6, 1.1],
      ];
      for (const [sx, sy, sz, szDim] of steamPuffs) {
        b.box(sx, sy, sz, szDim, 0.95, szDim * 0.9, 0xf1f5f9, { opacity: 0.62 });
      }

      // Elevated timber observation BOARDWALK curving to the boiling rim!
      b.box(3.4, 0.9, 3.4, 4.8, 0.24, 1.35, 0x92400e);
      b.box(1.5, 0.9, 2.4, 1.4, 0.24, 1.8, 0x92400e);
      for (const rx of [1.4, 2.8, 4.2, 5.4]) {
        b.box(rx, 1.14, 4.0, 0.16, 0.85, 0.16, 0x78350f);
      }
      b.box(3.4, 1.85, 4.0, 4.4, 0.14, 0.14, 0xb45309); // handrail

      // Towering lowland Congo-basin oil palms & jungle trees ringing the clearing
      for (const [tx, tz] of [
        [-5.0, -3.8],
        [-4.8, 2.4],
        [4.8, -3.6],
        [0.0, -4.6],
        [-5.2, -0.6],
      ] as [number, number][]) {
        b.box(tx, 0.55, tz, 0.52, 4.4, 0.52, 0x5c4033);
        b.box(tx, 4.95, tz, 2.6, 1.1, 2.6, 0x15803d);
        b.box(tx, 6.05, tz, 1.8, 0.72, 1.8, 0x22c55e);
      }
      return true;
    }

    case 'ug8kampalagaddafikasubi': {
      // Twin Kampala Hilltops: Old Kampala Mosque (left) & UNESCO Kasubi Royal Tombs (right)
      b.box(0, 0, 0, 12.8, 0.55, 11.0, 0x4d7c0f);
      b.box(-2.8, 0.55, -0.6, 6.4, 0.85, 8.2, 0xe7e5e4); // Old Kampala Mosque terrace
      b.box(3.4, 0.55, 0.4, 5.4, 0.65, 7.2, 0xa16207); // Kasubi ochre courtyard

      // --- LEFT: UGANDA NATIONAL (GADDAFI) MOSQUE ---
      const cream = 0xfef3c7;
      const gold = 0xfbbf24;
      const emerald = 0x15803d;
      b.box(-2.8, 1.4, -0.6, 4.8, 2.8, 4.6, cream);
      // Arched facade portals
      for (const ax of [-4.0, -2.8, -1.6]) {
        b.box(ax, 1.6, 1.75, 0.75, 1.65, 0.22, 0x1e293b);
        b.box(ax, 3.25, 1.75, 0.75, 0.35, 0.22, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      }
      // Grand central tiered golden-trimmed prayer dome
      b.box(-2.8, 4.2, -0.6, 3.6, 0.75, 3.6, 0xfde68a);
      b.box(-2.8, 4.95, -0.6, 2.8, 0.95, 2.8, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(-2.8, 5.9, -0.6, 1.7, 0.68, 1.7, 0xfef08a);
      b.box(-2.8, 6.58, -0.6, 0.25, 0.85, 0.25, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });

      // Towering 50.5 m panoramic minaret on the mosque corner!
      b.box(-5.3, 1.4, -2.6, 1.15, 6.2, 1.15, cream);
      b.box(-5.3, 6.2, -2.6, 1.55, 0.42, 1.55, emerald); // panoramic balcony
      b.box(-5.3, 7.6, -2.6, 0.88, 1.25, 0.88, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(-5.3, 8.85, -2.6, 0.35, 0.95, 0.35, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });

      // --- RIGHT: UNESCO KASUBI ROYAL TOMBS (Muzibu Azaala Mpanga Dome!) ---
      const thatch = 0x854d0e;
      const darkThatch = 0x713f12;
      // Colossal organic grass-thatched royal dome descending right to the ground
      b.box(3.4, 1.2, 0.4, 4.4, 1.1, 4.4, darkThatch);
      b.box(3.4, 2.3, 0.4, 3.8, 1.0, 3.8, thatch);
      b.box(3.4, 3.3, 0.4, 2.9, 0.9, 2.9, darkThatch);
      b.box(3.4, 4.2, 0.4, 1.8, 0.75, 1.8, thatch);
      b.box(3.4, 4.95, 0.4, 0.85, 0.65, 0.85, 0xca8a04); // woven finial peak
      // Iconic low hooded reed entrance portico
      b.box(3.4, 1.2, 2.65, 1.45, 1.2, 0.9, 0x451a03);
      b.box(3.4, 2.2, 2.75, 1.75, 0.42, 1.1, 0xa16207);
      // Woven reed royal courtyard fence
      b.box(3.4, 1.2, 3.8, 5.2, 0.72, 0.25, 0x92400e);
      return true;
    }

    case 'ug8ssesekalangalapalms': {
      // Sparkling equatorial Lake Victoria turquoise bay & Lutoboka golden sand crescent
      b.box(0, 0, 0, 12.8, 0.5, 11.2, 0x0284c7);
      b.box(1.2, 0.5, 1.6, 9.6, 0.14, 7.6, 0x06b6d4, { opacity: 0.85 });
      b.box(1.8, 0.58, 2.0, 6.2, 0.08, 4.6, 0x67e8f9, { opacity: 0.72 });

      // Curved Bugala Island golden sand beach & emerald rainforest hill
      b.box(-2.4, 0.5, -1.6, 7.6, 0.48, 7.4, 0xfde68a);
      b.box(-3.4, 0.98, -2.6, 5.6, 0.85, 5.2, 0x15803d);
      b.box(-4.0, 1.83, -3.2, 3.8, 1.1, 3.6, 0x166534);

      // Graceful curved swaying coconut PALMS lining Kalangala Beach!
      const palms: [number, number, number, number][] = [
        [-4.2, 0.98, 1.2, 0.3],
        [-1.6, 0.98, -0.4, 0.35],
        [0.4, 0.98, -2.4, 0.28],
        [-2.8, 1.83, -1.8, 0.25],
      ];
      for (const [px, py, pz, lean] of palms) {
        b.box(px, py, pz, 0.34, 1.2, 0.34, 0x78553a);
        b.box(px + lean, py + 1.2, pz + lean, 0.3, 1.25, 0.3, 0x8d6346);
        b.box(px + lean * 2, py + 2.45, pz + lean * 2, 0.28, 1.2, 0.28, 0x78553a);
        const cx = px + lean * 2.1;
        const cy = py + 3.65;
        const cz = pz + lean * 2.1;
        // Radiating palm fronds
        b.box(cx, cy, cz, 2.5, 0.28, 0.65, 0x22c55e);
        b.box(cx, cy, cz, 0.65, 0.28, 2.5, 0x16a34a);
        b.box(cx, cy + 0.25, cz, 1.2, 0.32, 1.2, 0x4ade80);
      }

      // Thatched island beach banda pavilion on the sand
      b.box(-2.8, 0.98, 0.2, 1.6, 1.15, 1.6, 0x92400e);
      b.box(-2.8, 2.13, 0.2, 2.2, 0.72, 2.2, 0xca8a04);
      b.box(-2.8, 2.85, 0.2, 1.1, 0.45, 1.1, 0xa16207);

      // Wooden timber jetty pier & brightly painted Lake Victoria fishing canoe
      b.box(1.4, 0.65, 2.6, 4.6, 0.25, 1.25, 0x92400e);
      for (const jx of [-0.4, 1.2, 2.8]) {
        b.box(jx, 0.1, 2.1, 0.22, 0.65, 0.22, 0x451a03);
        b.box(jx, 0.1, 3.1, 0.22, 0.65, 0.22, 0x451a03);
      }
      // Painted red-and-yellow wooden ssese canoe
      b.box(4.2, 0.62, 0.6, 2.8, 0.42, 0.95, 0xeab308);
      b.box(4.2, 0.95, 0.6, 2.9, 0.18, 1.0, 0xdc2626);
      return true;
    }

    case 'ug8mgahingagoldenmonkeys': {
      // Virunga highlands emerald bamboo forest floor
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x166534);
      b.box(0, 0.55, 2.0, 12.0, 0.25, 6.2, 0x3f6212);

      // Iconic TRIPLE VIRUNGA VOLCANIC CONE SKYLINE: Sabyinyo (jagged), Gahinga, Muhabura (tallest)!
      // Mount Muhabura (4,127 m symmetrical majestic cone on right-back)
      b.box(2.8, 0.55, -3.0, 5.8, 2.4, 4.8, 0x1e3a2f);
      b.box(2.8, 2.95, -3.0, 4.4, 2.2, 3.6, 0x334155);
      b.box(2.8, 5.15, -3.0, 2.8, 2.0, 2.4, 0x475569);
      b.box(2.8, 7.15, -3.0, 1.4, 1.4, 1.4, 0x64748b);
      b.box(2.8, 8.55, -3.0, 0.72, 0.45, 0.72, 0xe2e8f0); // mist-ringed summit lip

      // Mount Gahinga (middle cone)
      b.box(-1.2, 0.55, -3.4, 4.0, 2.4, 3.8, 0x14532d);
      b.box(-1.2, 2.95, -3.4, 2.6, 2.0, 2.6, 0x3f6212);
      b.box(-1.2, 4.95, -3.4, 1.4, 1.1, 1.4, 0x475569);

      // Mount Sabyinyo ("Old Man's Teeth" jagged triple-toothed peak on left-back)
      b.box(-4.4, 0.55, -3.2, 3.8, 2.8, 3.8, 0x334155);
      b.box(-5.3, 3.35, -3.2, 1.1, 2.1, 1.4, 0x475569);
      b.box(-4.2, 3.35, -3.2, 1.1, 2.7, 1.4, 0x64748b);
      b.box(-3.1, 3.35, -3.2, 1.1, 1.8, 1.4, 0x475569);

      // Dense glowing-green MONTANE BAMBOO GROVE in foreground
      const bambooStalks: [number, number, number][] = [
        [-4.4, 2.2, 4.6],
        [-3.4, 1.4, 5.1],
        [-2.2, 3.0, 4.2],
        [-0.6, 1.8, 4.8],
        [0.8, 2.8, 4.5],
        [2.2, 1.6, 5.0],
        [3.8, 2.6, 4.4],
        [4.8, 1.2, 4.8],
      ];
      for (const [bx, bz, bh] of bambooStalks) {
        b.box(bx, 0.8, bz, 0.24, bh, 0.24, 0x84cc16);
        b.box(bx, 0.8 + bh * 0.65, bz, 0.95, 0.35, 0.95, 0x4ade80);
        b.box(bx, 0.8 + bh, bz, 1.25, 0.42, 1.25, 0x22c55e);
      }

      // Flashing AMBER-GOLD ENDEMIC GOLDEN MONKEYS leaping among the bamboo shoots!
      const monkeys: [number, number, number][] = [
        [-1.8, 2.6, 2.6],
        [1.4, 3.2, 2.3],
        [3.1, 1.4, 3.2],
      ];
      for (const [mx, my, mz] of monkeys) {
        b.box(mx, my, mz, 0.72, 0.52, 0.45, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.4 }); // golden amber back!
        b.box(mx + 0.38, my + 0.28, mz, 0.38, 0.38, 0.38, 0x1e293b); // dark face
        b.box(mx + 0.34, my + 0.56, mz, 0.42, 0.16, 0.42, 0xfbbf24); // golden crown
        b.box(mx - 0.58, my + 0.18, mz, 0.65, 0.14, 0.14, 0x1e293b); // long tail
      }
      return true;
    }

    // ==========================================
    // 🇷🇼 RWANDA (+8)
    // ==========================================
    case 'rw8kigalipeacememorial': {
      // Terraced Gisozi Hill green slopes & contemplative memorial stone plazas
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x15803d);
      b.box(0, 0.55, -0.4, 10.6, 0.5, 8.8, 0xd6d3d1); // lower terraced walkway
      b.box(0, 1.05, -1.2, 8.4, 0.55, 6.4, 0xe7e5e4); // upper memorial terrace

      // Contemporary UNESCO Kigali Memorial Pavilion with clean vertical stonework & pitched roof
      const creamWall = 0xf5f5f4;
      const slateRoof = 0x334155;
      b.box(-0.6, 1.6, -2.2, 6.8, 3.2, 3.6, creamWall);
      // Warm glass gallery clerestory & entrance colonnade
      b.box(-0.6, 1.8, -0.32, 4.6, 2.2, 0.22, 0x1e293b);
      b.box(-0.6, 2.0, -0.26, 3.8, 1.8, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      for (const px of [-3.4, -1.6, 0.2, 2.0]) {
        b.box(px, 1.6, 0.1, 0.34, 3.2, 0.34, 0xd6d3d1);
      }
      // Graceful floating overhanging contemporary roof canopy
      b.box(-0.6, 4.8, -1.8, 7.8, 0.48, 4.8, slateRoof);
      b.box(-0.6, 5.28, -2.0, 5.4, 0.55, 3.2, 0x475569);

      // ETERNAL FLAME OF REMEMBRANCE glowing atop stepped circular plinth in front plaza!
      b.box(0.0, 1.05, 2.5, 2.8, 0.45, 2.8, 0x64748b);
      b.box(0.0, 1.5, 2.5, 1.8, 0.55, 1.8, 0x475569);
      b.box(0.0, 2.05, 2.5, 0.95, 0.65, 0.95, 0x1e293b); // bronze flame bowl
      b.box(0.0, 2.7, 2.5, 0.58, 1.15, 0.58, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.15 });
      b.box(0.0, 3.2, 2.5, 0.32, 0.72, 0.32, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.4 });

      // Fragrant TERRACED ROSE GARDENS (Garden of Unity & Reconciliation) in vibrant pink, white & crimson!
      const roseBeds: [number, number, number][] = [
        [-4.4, 1.05, 1.8],
        [-4.4, 1.05, 3.2],
        [4.4, 1.05, 1.8],
        [4.4, 1.05, 3.2],
        [-3.2, 1.6, 0.9],
        [3.4, 1.6, -1.2],
      ];
      for (const [rx, ry, rz] of roseBeds) {
        b.box(rx, ry, rz, 1.85, 0.45, 1.15, 0x166534);
        b.box(rx - 0.45, ry + 0.45, rz, 0.34, 0.24, 0.34, 0xec4899, { emissive: 0xdb2777, emissiveIntensity: 0.4 });
        b.box(rx + 0.05, ry + 0.45, rz + 0.15, 0.32, 0.24, 0.32, 0xf8fafc);
        b.box(rx + 0.5, ry + 0.45, rz - 0.1, 0.34, 0.24, 0.34, 0xe11d48, { emissive: 0xbe123c, emissiveIntensity: 0.4 });
      }
      return true;
    }

    case 'rw8gishwatimukura': {
      // Congo-Nile Divide misty restored highland cloud-forest slope
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x14532d);
      b.box(-1.8, 0.55, -1.4, 8.8, 1.8, 7.6, 0x166534);
      b.box(-2.8, 2.35, -2.4, 6.2, 1.8, 5.2, 0x15803d);

      // KAZENEZA WATERFALL cascading down mossy cliff into emerald forest pool!
      b.box(3.4, 0.55, -1.8, 3.2, 4.4, 3.6, 0x475569);
      b.box(3.4, 0.75, 0.05, 1.35, 4.1, 0.42, 0x38bdf8, { opacity: 0.88 });
      b.box(3.4, 0.8, 0.25, 0.78, 3.9, 0.18, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(3.4, 0.55, 2.2, 3.8, 0.2, 3.4, 0x0ea5e9, { opacity: 0.85 });
      b.box(3.4, 0.75, 0.9, 1.9, 0.45, 0.95, 0xf0f9ff, { opacity: 0.85 });

      // Regenerated towering indigenous mahogany & giant tree ferns
      for (const [tx, ty, tz, h] of [
        [-3.4, 4.15, -2.6, 3.4],
        [-1.0, 2.35, -1.8, 3.8],
        [-4.2, 2.35, 0.8, 3.2],
        [-0.4, 0.55, 2.4, 2.8],
      ] as [number, number, number, number][]) {
        b.box(tx, ty, tz, 0.58, h, 0.58, 0x5c4033);
        b.box(tx, ty + h, tz, 3.0, 1.15, 2.8, 0x22c55e);
        b.box(tx, ty + h + 1.15, tz, 1.8, 0.72, 1.8, 0x4ade80);
      }

      // Restored Chimpanzee family perched on the mossy trail & branches
      b.box(-1.6, 2.35, 1.2, 0.78, 0.72, 0.65, 0x18181b);
      b.box(-1.4, 3.05, 1.25, 0.48, 0.48, 0.48, 0x27272a);
      b.box(-2.8, 4.15, -0.8, 0.72, 0.65, 0.58, 0x18181b);
      // Floating cloud-forest mist veil
      b.box(-2.0, 7.6, -2.6, 5.4, 0.55, 2.0, 0xf8fafc, { opacity: 0.55 });
      return true;
    }

    case 'rw8musanzelavacaves': {
      // Virunga volcanic foothills & deep subterranean dark-basalt lava tube!
      b.box(0, 0, 0, 12.8, 0.6, 11.2, 0x1e293b);
      b.box(0, 0.6, 0, 6.2, 0.25, 10.6, 0x334155); // illuminated cavern floor

      const basalt = 0x1e293b;
      const darkLava = 0x0f172a;
      const mossGreen = 0x15803d;

      // Towering arching volcanic basalt walls flanking the lava tube
      b.box(-4.4, 0.6, 0, 3.6, 6.2, 10.2, darkLava);
      b.box(4.4, 0.6, 0, 3.6, 6.2, 10.2, darkLava);
      // Rear & front arched lava-tube roof bridges leaving a dramatic COLLAPSED SKYLIGHT in center!
      b.box(0, 5.6, -3.6, 12.0, 1.6, 3.2, basalt);
      b.box(0, 5.6, 3.8, 12.0, 1.4, 2.4, basalt);
      // Stepped interior basalt arch ribs
      b.box(-2.6, 4.6, -3.6, 1.4, 1.2, 3.2, 0x334155);
      b.box(2.6, 4.6, -3.6, 1.4, 1.2, 3.2, 0x334155);

      // Lush emerald rainforest & hanging vines draping around the collapsed roof skylight!
      b.box(-4.2, 6.8, 0, 4.2, 1.2, 10.0, mossGreen);
      b.box(4.2, 6.8, 0, 4.2, 1.2, 10.0, mossGreen);
      b.box(0, 7.2, -3.6, 11.6, 1.1, 3.2, 0x22c55e);
      b.box(0, 7.0, 3.8, 11.6, 0.9, 2.4, 0x16a34a);
      // Hanging green vines curtains framing the skylight opening
      for (const [vx, vz, vh] of [
        [-2.2, -1.8, 2.6],
        [2.2, -1.6, 2.8],
        [-2.1, 2.2, 2.2],
        [2.0, 2.1, 2.5],
      ] as [number, number, number][]) {
        b.box(vx, 6.6 - vh, vz, 0.25, vh, 0.25, 0x4ade80);
      }

      // Dramatic GOLDEN SUNBEAM shaft pouring straight down through the collapsed skylight!
      b.box(0, 0.85, 0.2, 2.6, 6.4, 2.4, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.72, opacity: 0.34 });
      b.box(0, 0.85, 0.2, 1.8, 0.25, 1.8, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });

      // Stone visitor stairway & glowing warm cavern trail lamps
      for (let s = 0; s < 4; s++) {
        b.box(0, 0.85 + s * 0.28, 3.6 - s * 0.65, 2.8, 0.28, 0.7, 0x64748b);
      }
      for (const [lx, lz] of [
        [-2.2, 2.6],
        [2.2, -0.8],
        [-2.2, -2.4],
      ] as [number, number][]) {
        b.box(lx, 1.0, lz, 0.42, 0.42, 0.42, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.05 });
      }
      return true;
    }

    case 'rw8bureraruhondolakes': {
      // Lower shimmering sapphire LAKE RUHONDO (right, 100 m lower!)
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x1e3a8a);
      b.box(3.4, 0.55, 0.6, 5.8, 0.22, 9.6, 0x2563eb, { opacity: 0.88 });
      b.box(3.8, 0.72, 1.0, 4.2, 0.1, 7.6, 0x60a5fa, { opacity: 0.7 });

      // Elevated sapphire LAKE BURERA (left, sitting dramatically higher!)
      b.box(-3.8, 0.55, 0.6, 5.2, 1.35, 9.6, 0x14532d);
      b.box(-3.8, 1.9, 0.6, 4.8, 0.24, 9.0, 0x1d4ed8, { opacity: 0.9 });
      b.box(-3.8, 2.08, 1.0, 3.4, 0.1, 7.2, 0x38bdf8, { opacity: 0.75 });

      // Knife-edge terraced EMERALD DIVIDING RIDGE between the Twin Lakes!
      b.box(-0.2, 0.55, 0.2, 3.2, 2.2, 10.4, 0x15803d);
      b.box(-0.2, 2.75, 0.2, 2.2, 1.3, 9.8, 0x22c55e);
      b.box(-0.2, 4.05, 0.2, 1.25, 0.85, 8.8, 0x4ade80);
      // Charming hilltop Virunga viewpoint lodge banda crowning the narrow ridge!
      b.box(-0.2, 4.9, 0.4, 1.45, 0.95, 1.65, 0xfef3c7);
      b.box(-0.2, 5.85, 0.4, 1.95, 0.65, 2.1, 0xb45309);

      // Spillway cascade tumbling from higher Lake Burera down into lower Lake Ruhondo
      b.box(1.1, 0.75, 3.6, 0.65, 1.4, 0.85, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });

      // Distant volcanic cone backdrop mirrored in the twin basins
      b.box(-2.4, 2.1, -4.4, 4.4, 3.2, 2.2, 0x334155);
      b.box(-2.4, 5.3, -4.4, 2.2, 1.8, 1.4, 0x475569);
      b.box(2.8, 0.75, -4.4, 4.0, 3.0, 2.2, 0x1e293b);
      b.box(2.8, 3.75, -4.4, 2.0, 1.6, 1.4, 0x475569);

      // Tiny wooden fishing boats on both lakes
      b.box(-3.6, 2.16, 2.2, 1.3, 0.25, 0.48, 0x92400e);
      b.box(3.6, 0.8, 2.4, 1.3, 0.25, 0.48, 0x92400e);
      return true;
    }

    case 'rw8rusumokagerafalls': {
      // Lower roaring Kagera River (Nile headwater) granite canyon
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x0f766e);
      b.box(0, 0.55, 2.6, 6.2, 0.22, 5.6, 0x06b6d4, { opacity: 0.88 });

      // Flanking Rwandan (left) & Tanzanian (right) stepped granite gorge cliffs
      const rock = 0x57534e;
      const lush = 0x15803d;
      b.box(-4.6, 0.55, 0, 3.4, 4.4, 10.6, rock);
      b.box(4.6, 0.55, 0, 3.4, 4.4, 10.6, rock);
      b.box(-4.6, 4.95, 0, 3.6, 0.75, 10.6, lush);
      b.box(4.6, 4.95, 0, 3.6, 0.75, 10.6, lush);

      // Stepped mid-river granite falls shelf & upper Kagera river
      b.box(0, 0.55, -2.8, 6.2, 3.0, 4.6, 0x44403c);
      b.box(0, 3.55, -3.2, 6.0, 0.3, 3.8, 0x0284c7, { opacity: 0.9 });

      // Multi-tiered RUSUMO WATERFALLS leaping down stepped boulders!
      b.box(0, 2.0, -0.5, 5.4, 1.65, 0.65, 0x38bdf8, { opacity: 0.88 });
      b.box(0, 0.75, 0.4, 5.2, 1.55, 0.65, 0x38bdf8, { opacity: 0.88 });
      for (const fx of [-1.8, -0.4, 1.0, 2.0]) {
        b.box(fx, 0.85, 0.68, 0.68, 2.75, 0.22, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.42 });
      }
      b.box(0, 0.78, 1.35, 5.6, 0.58, 1.45, 0xf0f9ff, { opacity: 0.85 });

      // Historic RWANDA–TANZANIA INTERNATIONAL BORDER BRIDGE spanning right over the misty gorge!
      b.box(0, 5.3, -0.4, 11.8, 0.55, 2.2, 0x64748b); // highway deck
      b.box(0, 5.85, -0.4, 11.8, 0.14, 1.6, 0x334155); // asphalt roadway
      // Steel truss arch ribs above the deck
      b.box(0, 6.85, -1.35, 7.2, 0.38, 0.3, 0xe2e8f0);
      b.box(0, 6.85, 0.55, 7.2, 0.38, 0.3, 0xe2e8f0);
      for (const bx of [-3.2, -1.6, 0, 1.6, 3.2]) {
        b.box(bx, 5.85, -1.35, 0.24, 1.15, 0.24, 0xcbd5e1);
        b.box(bx, 5.85, 0.55, 0.24, 1.15, 0.24, 0xcbd5e1);
      }
      // Small border flag markers at both bridgeheads (Rwanda blue/yellow/green & Tanzania green/yellow/blue)
      b.box(-5.2, 5.7, 0.9, 0.14, 2.0, 0.14, 0xe2e8f0);
      b.box(-4.8, 7.2, 0.9, 0.72, 0.45, 0.1, 0x0ea5e9);
      b.box(5.2, 5.7, 0.9, 0.14, 2.0, 0.14, 0xe2e8f0);
      b.box(4.8, 7.2, 0.9, 0.72, 0.45, 0.1, 0x16a34a);
      return true;
    }

    case 'rw8pfundateaestates': {
      // Rolling volcanic hills transformed into velvety NEON-EMERALD TEA TERRACES!
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x14532d);

      // Sweeping contour tiers of sculpted highland tea bushes in vibrant alternating greens
      const tierColors = [0x16a34a, 0x22c55e, 0x4ade80, 0x15803d, 0x22c55e];
      for (let t = 0; t < 5; t++) {
        const y = 0.55 + t * 0.72;
        const w = 12.2 - t * 1.1;
        const d = 10.4 - t * 1.35;
        b.box(-0.6, y, -0.4 - t * 0.55, w, 0.72, d, tierColors[t]);
        // Neatly pruned tea-row grooves across each contour terrace
        b.box(-0.6, y + 0.72, 3.6 - t * 1.2, w * 0.92, 0.2, 0.45, 0x86efac);
      }

      // Historic white hilltop PFUNDA TEA FACTORY nestled among windbreak eucalyptus trees!
      b.box(2.6, 3.43, -2.8, 4.2, 1.9, 2.8, 0xf8fafc);
      b.box(2.6, 5.33, -2.8, 4.6, 0.58, 3.2, 0xb91c1c); // red corrugated estate roof
      b.box(4.0, 5.9, -3.4, 0.55, 1.65, 0.55, 0x64748b); // drying-kiln chimney
      b.box(4.0, 7.65, -3.4, 0.8, 0.55, 0.8, 0xf1f5f9, { opacity: 0.65 }); // fragrant tea steam

      // Tall silver-barked eucalyptus windbreak trees along the estate road
      for (const [ex, ey, ez] of [
        [-4.8, 2.71, -2.6],
        [-3.4, 3.43, -3.4],
        [5.2, 2.71, -1.4],
        [-5.0, 1.27, 2.4],
      ] as [number, number, number][]) {
        b.box(ex, ey, ez, 0.3, 2.8, 0.3, 0xd6d3d1);
        b.box(ex, ey + 2.8, ez, 1.45, 1.35, 1.45, 0x166534);
      }

      // Tea harvesters with woven reed baskets plucking tender leaves on the sunlit slopes!
      for (const [hx, hy, hz, shirt] of [
        [-2.8, 1.27, 2.4, 0xeab308],
        [-0.6, 1.99, 1.3, 0xec4899],
        [1.4, 1.27, 2.9, 0x3b82f6],
      ] as [number, number, number, number][]) {
        b.box(hx, hy, hz, 0.42, 0.92, 0.42, shirt);
        b.box(hx, hy + 0.92, hz, 0.36, 0.36, 0.36, 0x451a03);
        b.box(hx - 0.36, hy + 0.45, hz, 0.44, 0.62, 0.44, 0xd6b588); // woven tea basket
        b.box(hx - 0.36, hy + 1.07, hz, 0.4, 0.16, 0.4, 0x4ade80); // fresh green tea leaves
      }
      return true;
    }

    case 'rw8mountkarisimbi': {
      // Base emerald Virunga bamboo & Hagenia forest foothills
      b.box(0, 0, 0, 12.8, 0.6, 11.2, 0x14532d);

      // Towering 4,507 m STRATOVOLCANO rising through 4 distinct ecological zones!
      // Zone 1: Lush emerald bamboo forest belt
      b.box(0, 0.6, -0.3, 11.2, 1.7, 9.8, 0x15803d);
      // Zone 2: Dark Hagenia-Hypericum cloud forest belt
      b.box(0, 2.3, -0.3, 9.2, 1.7, 8.0, 0x1e3a2f);
      // Zone 3: Heather & giant lobelia afro-alpine moorland
      b.box(0, 4.0, -0.3, 7.2, 1.7, 6.2, 0x4d7c0f);
      // Zone 4: Steep dark volcanic basalt upper cone
      b.box(0, 5.7, -0.3, 5.2, 1.8, 4.6, 0x334155);
      b.box(0, 7.5, -0.3, 3.6, 1.6, 3.2, 0x475569);

      // Shimmering SNOW-DUSTED "WHITE SHELL" (Karisimbi) 4,507 m summit cap!
      b.box(0, 9.1, -0.3, 2.5, 1.15, 2.2, 0xe2e8f0, { emissive: 0xcbd5e1, emissiveIntensity: 0.3 });
      b.box(0, 10.25, -0.3, 1.45, 0.85, 1.35, 0xffffff, { emissive: 0xf8fafc, emissiveIntensity: 0.4 });
      // White snow-dusted gullies streaking down the dark volcanic ribs
      b.box(-1.6, 7.7, 1.1, 0.55, 1.5, 0.35, 0xf8fafc);
      b.box(1.5, 7.8, 1.0, 0.5, 1.4, 0.35, 0xe2e8f0);
      b.box(0.0, 7.4, -1.7, 0.65, 1.7, 0.35, 0xf8fafc);

      // Iconic equatorial GIANT LOBELIA spires & floating cloud collar on the lower slopes!
      for (const [lx, ly, lz] of [
        [-3.4, 4.0, 2.2],
        [3.2, 4.0, 2.1],
        [-2.8, 2.3, 3.4],
        [2.6, 2.3, 3.5],
      ] as [number, number, number][]) {
        b.box(lx, ly, lz, 0.52, 0.55, 0.52, 0x65a30d);
        b.box(lx, ly + 0.55, lz, 0.24, 1.35, 0.24, 0x84cc16); // tall obelisk lobelia flower spire
      }
      // Ring of alpine mist clouds hugging the mountain waist
      b.box(-4.2, 5.6, 1.8, 3.2, 0.55, 1.8, 0xf8fafc, { opacity: 0.62 });
      b.box(4.4, 6.2, -1.6, 3.0, 0.55, 1.8, 0xf8fafc, { opacity: 0.62 });
      return true;
    }

    case 'rw8buhangacoronation': {
      // Primeval sacred forest floor & moss-lined lava-stone royal coronation pathway!
      b.box(0, 0, 0, 12.6, 0.55, 11.0, 0x14532d);
      // Ceremonial dark volcanic-stone Mwami walkway winding through the grove
      for (let i = 0; i < 6; i++) {
        const px = -1.6 + i * 0.72;
        const pz = 4.2 - i * 1.35;
        b.box(px, 0.55, pz, 2.2, 0.26, 1.2, 0x334155);
        b.box(px - 1.15, 0.55, pz, 0.32, 0.45, 1.1, 0x4d7c0f); // mossy border stones
        b.box(px + 1.15, 0.55, pz, 0.32, 0.45, 1.1, 0x4d7c0f);
      }

      // Sacred "Fortune Spring" (Iriba rya Gihanga) stone-rimmed ceremonial bathing pool!
      b.box(3.2, 0.55, 1.8, 3.6, 0.52, 3.4, 0x475569);
      b.box(3.2, 0.92, 1.8, 2.6, 0.2, 2.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 });

      // Legendary "INYABUTATU" (Three-in-One) FUSED SACRED CORONATION TREE!
      // Three distinct intertwined trunks (Ficus, Dragon Tree, Umuvumu) merging into one monumental canopy!
      b.box(-2.8, 0.55, -1.6, 0.95, 5.4, 0.95, 0x5c4033); // dark ficus trunk
      b.box(-1.7, 0.55, -2.0, 0.88, 5.6, 0.88, 0x78553a); // dragon tree trunk
      b.box(-2.2, 0.55, -0.7, 0.85, 5.2, 0.85, 0x6b4f35); // umuvumu trunk
      // Twisting fused mid-trunk collar & vast sacred canopy
      b.box(-2.25, 3.4, -1.45, 2.35, 2.2, 2.35, 0x5c4033);
      b.box(-2.25, 5.6, -1.45, 6.4, 1.5, 5.6, 0x15803d);
      b.box(-2.25, 7.1, -1.45, 4.6, 1.1, 4.0, 0x22c55e);
      b.box(-2.25, 8.2, -1.45, 2.4, 0.65, 2.2, 0x84cc16);

      // Ancient lava-rock coronation throne dais & vibrant forest butterflies!
      b.box(2.4, 0.55, -2.6, 2.4, 0.95, 2.0, 0x334155);
      b.box(2.4, 1.5, -3.2, 1.6, 1.15, 0.45, 0x475569);
      for (const [bx, by, bz, col] of [
        [-0.2, 2.8, 1.6, 0xfacc15],
        [1.4, 3.2, 0.4, 0x38bdf8],
        [3.6, 2.4, 2.2, 0xf97316],
      ] as [number, number, number, number][]) {
        b.box(bx, by, bz, 0.34, 0.14, 0.24, col, { emissive: col, emissiveIntensity: 0.7 });
      }
      return true;
    }

    // ==========================================
    // 🇬🇭 GHANA (+8)
    // ==========================================
    case 'gh8kumasimanhyiapalace': {
      // Ceremonial Ashanti palace courtyard & red-gold-green royal forecourt walkway
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0xd6d3d1);
      b.box(0, 0.55, 2.6, 4.4, 0.16, 4.8, 0xfef3c7);
      // Vibrant kente ceremonial runner stripes on forecourt
      b.box(0, 0.71, 2.6, 2.4, 0.06, 4.4, 0xeab308);
      b.box(0, 0.72, 2.6, 1.2, 0.06, 4.4, 0x15803d);
      b.box(0, 0.73, 2.6, 0.45, 0.06, 4.4, 0xdc2626);

      // Historic 2-story MANHYIA ASHANTI ROYAL PALACE with white wraparound colonnaded verandas!
      const whitePlaster = 0xf8fafc;
      const ochreAccent = 0xd97706;
      const roofRed = 0x991b1b;
      const gold = 0xfbbf24;

      // Ground & upper palace core
      b.box(0, 0.55, -1.6, 8.6, 4.6, 4.6, 0xfef3c7);
      // Iconic symmetrical wraparound white veranda colonnade (2 stories!)
      for (const px of [-3.9, -2.4, -0.9, 0.9, 2.4, 3.9]) {
        b.box(px, 0.55, 0.95, 0.36, 4.6, 0.36, whitePlaster);
      }
      // Mid-level balcony balustrade & frieze
      b.box(0, 2.65, 0.95, 8.6, 0.62, 0.42, whitePlaster);
      b.box(0, 2.85, 1.18, 8.2, 0.22, 0.08, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      // Grand central entrance portico & warm royal doors
      b.box(0, 0.55, 0.7, 1.55, 2.1, 0.25, 0x78350f);
      b.box(0, 3.3, 0.7, 1.6, 1.4, 0.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Steep red-tiled hipped royal palace roof & gilded central crest
      b.box(0, 5.15, -1.3, 9.6, 0.72, 5.6, roofRed);
      b.box(0, 5.87, -1.3, 7.6, 0.72, 4.2, 0x7f1d1d);
      b.box(0, 6.59, -1.3, 5.2, 0.55, 2.6, roofRed);
      b.box(0, 7.14, -1.3, 1.2, 0.65, 0.85, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.8 }); // Golden Stool emblem!

      // Vibrant AKWASIDAE ROYAL CEREMONIAL UMBRELLAS (Parasols) in the courtyard!
      for (const [ux, uz, c1, c2] of [
        [-3.6, 2.8, 0xdc2626, 0xfbbf24],
        [3.6, 2.8, 0x15803d, 0xfbbf24],
      ] as [number, number, number, number][]) {
        b.box(ux, 0.55, uz, 0.18, 2.6, 0.18, 0x78350f);
        b.box(ux, 3.15, uz, 2.2, 0.52, 2.2, c1);
        b.box(ux, 3.67, uz, 1.4, 0.35, 1.4, c2);
        b.box(ux, 4.02, uz, 0.38, 0.45, 0.38, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.75 }); // gilded finial
      }
      // Ornamental courtyard palms
      for (const tx of [-5.2, 5.2]) {
        b.box(tx, 0.55, -0.4, 0.35, 3.2, 0.35, 0x78553a);
        b.box(tx, 3.75, -0.4, 1.8, 0.75, 1.8, 0x16a34a);
      }
      return true;
    }

    case 'gh8nzulezostiltvillage': {
      // Tranquil dark-mirror waters of Lake Tadane & lush Amansuri mangrove edge
      b.box(0, 0, 0, 12.8, 0.5, 11.2, 0x0c4a6e);
      b.box(0, 0.5, 0, 12.4, 0.14, 10.8, 0x0369a1, { opacity: 0.85 });

      const stiltWood = 0x78350f;
      const bambooWall = 0xc29b68;
      const thatchRoof = 0x854d0e;

      // Iconic central ELEVATED TIMBER MAIN STREET BOARDWALK running on stilts!
      b.box(0, 1.65, 0.4, 11.4, 0.24, 1.5, 0x92400e);
      for (let sx = -5.2; sx <= 5.2; sx += 1.7) {
        b.box(sx, 0.5, -0.2, 0.22, 1.2, 0.22, stiltWood);
        b.box(sx, 0.5, 1.0, 0.22, 1.2, 0.22, stiltWood);
      }

      // Cluster of authentic NZULEZO STILTED BAMBOO & RAFFIA HOUSES floating over water!
      const houses: [number, number, number, number][] = [
        [-3.4, -2.2, 3.0, 2.5],
        [0.4, -2.4, 3.2, 2.6],
        [4.0, -2.0, 2.6, 2.3],
        [-3.0, 3.0, 2.8, 2.2],
        [1.2, 3.0, 2.8, 2.3],
      ];
      for (const [hx, hz, hw, hd] of houses) {
        // Raffia stilt legs plunging into Lake Tadane
        b.box(hx - hw * 0.42, 0.5, hz - hd * 0.4, 0.2, 1.25, 0.2, stiltWood);
        b.box(hx + hw * 0.42, 0.5, hz - hd * 0.4, 0.2, 1.25, 0.2, stiltWood);
        b.box(hx - hw * 0.42, 0.5, hz + hd * 0.4, 0.2, 1.25, 0.2, stiltWood);
        b.box(hx + hw * 0.42, 0.5, hz + hd * 0.4, 0.2, 1.25, 0.2, stiltWood);
        // Raised timber veranda deck
        b.box(hx, 1.68, hz, hw + 0.4, 0.2, hd + 0.4, 0x92400e);
        // Woven raffia/bamboo walls & warm doorway
        b.box(hx, 1.88, hz, hw, 1.65, hd, bambooWall);
        b.box(hx, 1.95, hz + (hz < 0 ? hd * 0.51 : -hd * 0.51), 0.65, 1.15, 0.12, 0x451a03);
        // Stepped pitched palm-thatch roof
        b.box(hx, 3.53, hz, hw + 0.55, 0.55, hd + 0.55, thatchRoof);
        b.box(hx, 4.08, hz, hw * 0.68, 0.48, hd * 0.68, 0xa16207);
        // Short connecting footbridge to the main boardwalk
        b.box(hx, 1.65, hz < 0 ? -0.6 : 1.5, 0.9, 0.2, 1.2, 0x92400e);
      }

      // Traditional wooden dugout canoes moored along the village water lane
      b.box(4.2, 0.6, 2.8, 2.8, 0.36, 0.82, 0x78350f);
      b.box(4.2, 0.85, 2.8, 1.9, 0.16, 0.5, 0x451a03);
      b.box(-5.2, 0.6, 2.6, 0.82, 0.36, 2.4, 0x92400e);
      // Warm evening lantern glowing on the central community deck
      b.box(0.4, 2.8, -0.95, 0.38, 0.42, 0.38, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      return true;
    }

    case 'gh8boabengfiemamonkeys': {
      // Sacred Bono East forest grove & village shrine edge
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x166534);
      b.box(1.8, 0.55, 2.6, 7.6, 0.18, 4.6, 0xc29b68); // warm ochre village edge clearing

      // Towering ancient SILK-COTTON (Ceiba) buttress giants!
      b.box(-2.4, 0.55, -1.6, 2.0, 6.2, 2.0, 0x78716c); // pale grey ceiba trunk
      b.box(-3.6, 0.55, -1.6, 1.1, 2.0, 0.6, 0x57534e);
      b.box(-1.2, 0.55, -1.6, 1.1, 2.0, 0.6, 0x57534e);
      b.box(-2.4, 6.75, -1.6, 6.8, 1.4, 5.8, 0x15803d);
      b.box(-2.4, 8.15, -1.6, 4.6, 1.0, 4.0, 0x22c55e);

      // Second canopy tree & linking high branch for black-and-white colobus!
      b.box(3.4, 0.55, -2.4, 1.35, 5.6, 1.35, 0x5c4033);
      b.box(3.4, 6.15, -2.4, 4.6, 1.3, 4.2, 0x166534);
      b.box(0.6, 4.6, -2.0, 4.8, 0.48, 0.52, 0x78716c);

      // Geoffroy's PIED BLACK-AND-WHITE COLOBUS leaping on the high branch!
      for (const [cx, cy, cz] of [
        [-0.2, 5.08, -2.0],
        [1.8, 5.08, -2.0],
      ] as [number, number, number][]) {
        b.box(cx, cy, cz, 0.78, 0.55, 0.48, 0x0f172a); // black body
        b.box(cx + 0.35, cy + 0.25, cz, 0.42, 0.42, 0.42, 0xf8fafc); // white facial ruff!
        b.box(cx - 0.68, cy + 0.1, cz, 0.85, 0.18, 0.18, 0xf8fafc); // flowing white tail!
      }

      // Playful MONA MONKEYS perched around the traditional sacred shrine & banana offering!
      b.box(2.4, 0.73, 2.2, 2.2, 1.1, 1.8, 0xf5f5f4); // whitewashed sacred village shrine
      b.box(2.4, 1.83, 2.2, 2.6, 0.55, 2.2, 0xb45309); // pitched roof
      for (const [mx, my, mz] of [
        [2.2, 2.38, 2.2], // mona monkey perched right on the shrine roof
        [-0.4, 0.73, 2.6], // mona monkey on ground
        [4.2, 0.73, 1.8], // mona monkey near offering
      ] as [number, number, number][]) {
        b.box(mx, my, mz, 0.68, 0.48, 0.42, 0x92400e); // chestnut-brown back
        b.box(mx, my - 0.02, mz + 0.14, 0.55, 0.24, 0.2, 0xfefce8); // white belly
        b.box(mx + 0.36, my + 0.24, mz, 0.34, 0.34, 0.34, 0x451a03);
        b.box(mx + 0.36, my + 0.44, mz, 0.36, 0.12, 0.36, 0xfef08a); // pale brow band
      }
      // Yellow banana bunch offering on stone marker
      b.box(0.8, 0.73, 3.0, 0.65, 0.38, 0.65, 0x78716c);
      b.box(0.8, 1.11, 3.0, 0.45, 0.22, 0.35, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      return true;
    }

    case 'gh8lakebosumtwicrater': {
      // Deep circular Ashanti METEORITE IMPACT CRATER LAKE!
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x14532d);
      // Circular sapphire impact lake basin nested inside the crater walls
      b.box(0, 0.55, 0, 7.6, 0.35, 6.8, 0x1d4ed8, { opacity: 0.92 });
      b.box(0, 0.85, 0, 5.8, 0.14, 5.0, 0x0284c7, { opacity: 0.85 });
      b.box(0, 0.95, 0, 3.6, 0.08, 3.2, 0x38bdf8, { opacity: 0.75 });

      // Steep continuous EMERALD FORESTED CRATER RIM RING enclosing the circular lake!
      const rimDark = 0x166534;
      const rimBright = 0x15803d;
      const rimTop = 0x22c55e;
      // North rim
      b.box(0, 0.55, -4.4, 11.2, 2.8, 2.4, rimDark);
      b.box(0, 3.35, -4.6, 9.2, 1.5, 1.6, rimTop);
      // West rim
      b.box(-5.0, 0.55, 0, 2.4, 2.7, 9.6, rimBright);
      b.box(-5.2, 3.25, 0, 1.6, 1.4, 7.8, rimTop);
      // East rim
      b.box(5.0, 0.55, 0, 2.4, 2.7, 9.6, rimBright);
      b.box(5.2, 3.25, 0, 1.6, 1.4, 7.8, rimTop);
      // South rim (lowered slightly for dramatic viewing cut-in into the crater!)
      b.box(0, 0.55, 4.5, 11.0, 1.45, 2.0, rimDark);
      b.box(-3.6, 2.0, 4.6, 3.6, 1.1, 1.4, rimTop);
      b.box(3.6, 2.0, 4.6, 3.6, 1.1, 1.4, rimTop);

      // Ashanti lakeside fishing village huts tucked on the shoreline shelf
      for (const [vx, vz] of [
        [-3.2, -2.5],
        [-1.8, -2.8],
        [3.1, -2.4],
      ] as [number, number][]) {
        b.box(vx, 0.9, vz, 0.95, 0.75, 0.85, 0xfef3c7);
        b.box(vx, 1.65, vz, 1.15, 0.32, 1.05, 0xb91c1c);
      }

      // Traditional carved wooden PADUA FISHING PLANKS gliding across sacred Lake Bosumtwi!
      for (const [px, pz] of [
        [-0.8, 0.6],
        [1.4, -0.5],
      ] as [number, number][]) {
        b.box(px, 0.98, pz, 1.85, 0.16, 0.52, 0x92400e); // flat carved wooden plank
        b.box(px, 1.14, pz, 0.36, 0.65, 0.36, 0xf59e0b); // seated fisherman paddling by hand
      }
      return true;
    }

    case 'gh8shaihillsoutcrops': {
      // Golden Accra Plains savanna grass & dry forest floor
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0xca8a04);
      b.box(-1.2, 0.55, 1.4, 9.8, 0.2, 7.2, 0x65a30d);

      // Sculpted granite MOGO & SAYU INSELBERG ROCK OUTCROPS + OBONU TEM BABOON CAVE!
      const granite = 0x78716c;
      const darkRock = 0x44403c;
      const sunRock = 0xa8a29e;
      // Left & Right giant stacked granite crag piers forming an echoing rock overhang cave!
      b.box(-2.8, 0.55, -1.2, 3.6, 4.4, 4.4, granite);
      b.box(2.2, 0.55, -1.2, 3.2, 4.2, 4.2, darkRock);
      // Massive balancing granite boulder roof bridging over the dark cave chamber!
      b.box(-0.4, 3.8, -1.2, 7.8, 2.1, 4.8, sunRock);
      b.box(-0.6, 5.9, -1.4, 5.2, 1.45, 3.4, granite);
      b.box(-1.2, 7.35, -1.5, 2.8, 0.95, 2.2, 0xd6d3d1);
      // Deep shadowed Obonu Tem ancestral cave cavity & pottery artifacts
      b.box(-0.2, 0.75, -1.4, 2.6, 3.05, 3.2, 0x0f172a);
      b.box(-0.3, 0.75, 0.4, 0.55, 0.65, 0.55, 0xb45309); // ancestral Shai clay pot!
      b.box(0.5, 0.75, 0.6, 0.45, 0.52, 0.45, 0x9a3412);

      // Watchful OLIVE BABOON TROOP perched atop the sunlit granite ledges!
      for (const [bx, by, bz] of [
        [2.2, 5.9, 0.3],
        [-2.8, 5.9, 0.4],
        [3.8, 0.75, 2.4],
      ] as [number, number, number][]) {
        b.box(bx, by, bz, 0.78, 0.62, 0.52, 0x57534e); // olive-grey body
        b.box(bx + 0.36, by + 0.42, bz, 0.42, 0.42, 0.38, 0x3f3f46); // dog-like muzzle head
        b.box(bx - 0.48, by + 0.32, bz, 0.35, 0.52, 0.14, 0x44403c); // arched tail
      }

      // Dry savanna shrubs & red-earthed walking path
      for (const [tx, tz] of [
        [-4.8, 2.6],
        [4.8, -2.4],
        [4.4, 3.0],
      ] as [number, number][]) {
        b.box(tx, 0.55, tz, 0.34, 1.5, 0.34, 0x5c4033);
        b.box(tx, 2.05, tz, 1.75, 0.95, 1.75, 0x15803d);
      }
      return true;
    }

    case 'gh8aburipalmavenue': {
      // Cool manicured Akwapim Ridge botanical lawns & grand central promenade
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x16a34a);
      b.box(0, 0.55, 0.6, 3.6, 0.16, 10.4, 0xd6d3d1); // iconic straight gravel-stone royal palm drive!
      b.box(0, 0.71, 0.6, 2.4, 0.06, 10.0, 0xe7e5e4);

      // Symmetrical cathedral-like COLONNADE OF CUBAN ROYAL PALMS lining both sides!
      for (const pz of [3.8, 1.4, -1.0, -3.4]) {
        for (const px of [-2.8, 2.8]) {
          // Smooth silver-grey swollen royal palm trunk + vibrant green crownshaft
          b.box(px, 0.55, pz, 0.52, 3.4, 0.52, 0xcbd5e1);
          b.box(px, 3.95, pz, 0.42, 1.0, 0.42, 0x22c55e); // signature emerald crownshaft!
          // Lush arching feathery royal palm crown
          b.box(px, 4.95, pz, 2.6, 0.42, 0.85, 0x15803d);
          b.box(px, 4.95, pz, 0.85, 0.42, 2.6, 0x16a34a);
          b.box(px, 5.35, pz, 1.5, 0.45, 1.5, 0x4ade80);
        }
      }

      // Historic 1890 Victorian Botanical Pavilion crowning the far end of the avenue!
      b.box(0, 0.55, -4.4, 4.4, 0.52, 2.8, 0xe7e5e4);
      for (const cx of [-1.7, -0.6, 0.6, 1.7]) {
        b.box(cx, 1.07, -3.3, 0.24, 2.0, 0.24, 0xf8fafc);
      }
      b.box(0, 1.07, -4.6, 3.6, 2.0, 1.8, 0xfef3c7);
      b.box(0, 3.07, -4.4, 4.8, 0.55, 3.2, 0x991b1b); // terracotta Victorian roof
      b.box(0, 3.62, -4.4, 3.0, 0.52, 1.8, 0x7f1d1d);

      // Famous hand-carved Ghanaian "TREE OF LIFE" cedar sculpture in the side lawn!
      b.box(4.9, 0.55, 1.8, 1.35, 0.45, 1.35, 0x78716c);
      b.box(4.9, 1.0, 1.8, 0.92, 3.4, 0.92, 0x92400e);
      b.box(4.9, 1.8, 1.8, 1.1, 0.35, 1.1, 0xb45309); // spiral carved human figures motif
      b.box(4.9, 3.0, 1.8, 1.1, 0.35, 1.1, 0xd97706);

      // Bright tropical orchid & hibiscus flowerbeds
      for (const [fx, fz, col] of [
        [-4.8, 2.4, 0xec4899],
        [-4.8, -0.2, 0xfacc15],
        [4.9, -1.2, 0xf97316],
      ] as [number, number, number][]) {
        b.box(fx, 0.55, fz, 1.6, 0.42, 1.6, 0x14532d);
        b.box(fx, 0.97, fz, 1.0, 0.26, 1.0, col, { emissive: col, emissiveIntensity: 0.35 });
      }
      return true;
    }

    case 'gh8kintampowaterfalls': {
      // Cool emerald Pumpum River swimming basin inside the gallery-forest gorge
      b.box(0, 0, 0, 12.8, 0.55, 11.2, 0x0f766e);
      b.box(0, 0.55, 2.8, 7.6, 0.22, 4.8, 0x14b8a6, { opacity: 0.88 });

      // Steep flanking jungle sandstone canyon walls
      const rock = 0x57534e;
      const moss = 0x15803d;
      b.box(-4.6, 0.55, -0.6, 3.4, 6.2, 9.6, rock);
      b.box(4.6, 0.55, -0.6, 3.4, 6.2, 9.6, rock);
      b.box(-4.6, 6.75, -0.6, 3.6, 1.1, 9.6, moss);
      b.box(4.6, 6.75, -0.6, 3.6, 1.1, 9.6, moss);

      // Dramatic THREE-TIER STEPPED SANDSTONE WATERFALL plunging 70 m!
      // Tier 1 (topmost step)
      b.box(0, 4.4, -3.6, 6.2, 2.0, 3.0, 0x44403c);
      b.box(0, 4.5, -2.0, 3.8, 1.9, 0.48, 0x38bdf8, { opacity: 0.9 });
      b.box(0, 4.6, -1.8, 2.2, 1.8, 0.2, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      // Tier 2 (middle sandstone ledge)
      b.box(0, 2.4, -2.2, 6.2, 2.1, 2.6, 0x57534e);
      b.box(0, 2.5, -0.8, 4.4, 2.0, 0.5, 0x38bdf8, { opacity: 0.9 });
      b.box(0, 2.6, -0.6, 2.8, 1.9, 0.2, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.42 });
      // Tier 3 (broad final 25 m plunge into emerald pool!)
      b.box(0, 0.55, -1.0, 6.2, 2.0, 1.8, 0x44403c);
      b.box(0, 0.75, 0.05, 5.0, 1.9, 0.55, 0x38bdf8, { opacity: 0.9 });
      b.box(0, 0.85, 0.3, 3.4, 1.8, 0.22, 0xf0f9ff, { emissive: 0xe0f2fe, emissiveIntensity: 0.48 });
      // Foaming spray pool cloud
      b.box(0, 0.75, 1.25, 5.4, 0.58, 1.5, 0xf0f9ff, { opacity: 0.85 });

      // Suspended TREETOP CANOPY WALKWAY spanning dramatically across the misty gorge!
      b.box(0, 6.6, 1.4, 9.6, 0.24, 1.1, 0x92400e); // wooden plank walkway
      b.box(0, 7.35, 0.88, 9.6, 0.14, 0.14, 0xfef3c7); // suspension cable handrails
      b.box(0, 7.35, 1.92, 9.6, 0.14, 0.14, 0xfef3c7);
      for (const tx of [-4.4, 4.4]) {
        b.box(tx, 7.85, 1.4, 2.4, 1.4, 2.4, 0x22c55e); // gorge rim canopy trees
      }
      return true;
    }

    case 'gh8busuafortmetalcross': {
      // Atlantic turquoise surf swells & golden Busua Beach crescent!
      b.box(0, 0, 0, 12.8, 0.5, 11.2, 0x0369a1);
      b.box(1.4, 0.5, 2.2, 9.6, 0.16, 6.4, 0x06b6d4, { opacity: 0.88 });
      // Rolling white Atlantic surf break lines!
      b.box(1.8, 0.66, 2.2, 6.8, 0.12, 0.45, 0xf0f9ff, { emissive: 0xe0f2fe, emissiveIntensity: 0.35 });
      b.box(2.2, 0.66, 3.8, 6.2, 0.12, 0.42, 0xf0f9ff, { emissive: 0xe0f2fe, emissiveIntensity: 0.35 });

      // Golden Busua curved sandy surf beach
      b.box(1.2, 0.5, -1.8, 9.8, 0.48, 5.2, 0xfcd34d);
      b.box(2.2, 0.5, 0.6, 7.2, 0.36, 2.4, 0xfde68a);

      // Rocky Dixcove headland crowned by UNESCO WHITEWASHED FORT METAL CROSS (1692)!
      b.box(-3.6, 0.5, -1.8, 5.2, 2.4, 6.2, 0x57534e);
      b.box(-3.6, 2.9, -1.8, 4.4, 0.65, 5.2, 0x15803d); // green grassy headland crest
      // Fort Metal Cross whitewashed bastions & central courtyard
      const limeWhite = 0xf8fafc;
      const fortRoof = 0xb91c1c;
      b.box(-3.6, 3.55, -1.8, 3.8, 1.85, 3.8, limeWhite);
      b.box(-3.6, 5.4, -1.8, 2.4, 0.95, 2.2, 0xfef3c7); // governor's upper quarters
      b.box(-3.6, 6.35, -1.8, 2.7, 0.45, 2.5, fortRoof);
      // Four projecting coastal corner bastions & crenellations
      for (const [bx, bz] of [
        [-5.3, -3.5],
        [-1.9, -3.5],
        [-5.3, -0.1],
        [-1.9, -0.1],
      ] as [number, number][]) {
        b.box(bx, 3.55, bz, 0.95, 2.05, 0.95, limeWhite);
        b.box(bx, 5.6, bz, 0.4, 0.25, 0.4, 0x1e293b); // historic coastal cannons
      }

      // Swaying golden-beach coconut palms & colorful Ghanaian surfboards!
      for (const [px, pz] of [
        [1.2, -3.0],
        [3.4, -2.6],
        [5.0, -1.6],
      ] as [number, number][]) {
        b.box(px, 0.98, pz, 0.32, 3.2, 0.32, 0x78553a);
        b.box(px, 4.18, pz, 2.2, 0.35, 0.72, 0x22c55e);
        b.box(px, 4.18, pz, 0.72, 0.35, 2.2, 0x16a34a);
      }
      // Colorful surfboards standing on Busua Beach & surfer riding the wave!
      b.box(2.4, 0.98, -0.4, 0.24, 1.45, 0.48, 0xfacc15);
      b.box(3.0, 0.98, -0.3, 0.24, 1.45, 0.48, 0xdc2626);
      b.box(3.6, 0.98, -0.4, 0.24, 1.45, 0.48, 0x16a34a);
      b.box(2.8, 0.74, 2.2, 1.25, 0.14, 0.45, 0xf97316); // surfboard on wave
      b.box(2.8, 0.88, 2.2, 0.32, 0.65, 0.32, 0x1e293b); // surfer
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
