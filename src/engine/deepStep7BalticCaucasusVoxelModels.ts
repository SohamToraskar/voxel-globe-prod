import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 7 — Lithuania (+8), Israel (+8), Azerbaijan (+8) & Armenia (+8) = 32 models
export function buildDeepStep7BalticCaucasusVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇱🇹 LITHUANIA (+8)
    // ==========================================
    case 'lt7gateofdawn': {
      // Cobblestone Aušros Vartų Street & medieval city base
      b.box(0, 0, 0, 12.6, 0.55, 10.6, 0x64748b);
      b.box(0, 0.55, 0, 4.6, 0.12, 10.4, 0x94a3b8); // central cobblestone passage

      const ochrePlaster = 0xf5deb3;
      const creamTrim = 0xfef3c7;
      const terracotta = 0xb45309;
      const roofTile = 0x9a3412;
      const gold = 0xfbbf24;

      // Flanking medieval brick-and-plaster defensive city walls & Old Town facades
      b.box(-4.6, 0.55, -0.4, 3.2, 5.2, 4.6, 0xe7c697);
      b.box(4.6, 0.55, -0.4, 3.2, 5.2, 4.6, 0xd9b382);
      b.box(-4.6, 5.75, -0.4, 3.5, 0.75, 4.9, roofTile);
      b.box(4.6, 5.75, -0.4, 3.5, 0.75, 4.9, roofTile);

      // Central Gate of Dawn vaulted archway piers
      b.box(-2.15, 0.55, -0.4, 1.55, 4.0, 4.4, ochrePlaster);
      b.box(2.15, 0.55, -0.4, 1.55, 4.0, 4.4, ochrePlaster);
      // Curved stepped stone arch vault over the cobblestone street
      b.box(-1.25, 3.5, -0.4, 0.65, 0.75, 4.4, creamTrim);
      b.box(1.25, 3.5, -0.4, 0.65, 0.75, 4.4, creamTrim);
      b.box(0, 4.1, -0.4, 5.8, 0.75, 4.5, creamTrim);

      // Iconic upper Neoclassical GOLDEN-ICON CHAPEL directly over the gate arch!
      b.box(0, 4.85, -0.4, 5.6, 3.05, 4.3, ochrePlaster);
      // Open wooden chapel shutters & recessed glowing golden Our Lady of Mercy shrine!
      b.box(0, 5.35, 1.65, 2.35, 2.05, 0.35, 0x3b2f2f);
      b.box(0, 5.55, 1.72, 1.45, 1.65, 0.18, gold, { emissive: 0xf59e0b, emissiveIntensity: 1.05 });
      b.box(0, 6.25, 1.85, 0.55, 0.55, 0.12, 0xfef08a, { emissive: 0xfef08a, emissiveIntensity: 1.3 });
      // Classical pilasters flanking the chapel window
      for (const px of [-1.85, -1.2, 1.2, 1.85]) {
        b.box(px, 4.9, 1.78, 0.28, 2.9, 0.25, 0xffffff);
      }

      // Renaissance defensive attic with Vytis crest & terracotta tiled roof
      b.box(0, 7.9, -0.4, 6.0, 0.42, 4.6, 0xffffff);
      b.box(0, 8.32, -0.4, 5.4, 1.15, 4.1, terracotta);
      b.box(0, 8.5, 1.68, 1.35, 0.85, 0.18, 0xdc2626); // Vytis crimson heraldic shield
      b.box(0, 8.68, 1.78, 0.55, 0.45, 0.12, 0xf8fafc); // white mounted knight crest
      b.box(0, 9.47, -0.4, 4.6, 0.65, 3.4, roofTile);
      // Gilded cross crowning the chapel gable
      b.box(0, 10.12, 1.35, 0.18, 1.15, 0.18, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(0, 10.72, 1.35, 0.68, 0.16, 0.18, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });

      // Warm cobblestone street lanterns below the arch
      for (const lx of [-2.4, 2.4]) {
        b.box(lx, 0.55, 3.1, 0.2, 2.2, 0.2, 0x1e293b);
        b.box(lx, 2.75, 3.1, 0.42, 0.48, 0.42, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      return true;
    }

    case 'lt7palangapier': {
      // Baltic Sea waves on the right/front & golden white-sand dunes on the left/rear
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x0369a1, { opacity: 0.9 });
      b.box(1.5, 0.38, 1.5, 9.6, 0.2, 8.0, 0x0284c7, { opacity: 0.82 });
      // White Palanga sandy beach & pine-park dunes
      b.box(-3.6, 0.45, -1.2, 5.8, 0.75, 9.0, 0xfde68a);
      b.box(-4.2, 1.2, -2.0, 4.6, 0.55, 7.2, 0x15803d); // Botanical Park lawn

      // Neo-Renaissance Count Tiškevičius AMBER PALACE (warm coral-brick & cream stone)
      b.box(-4.2, 1.75, -2.2, 3.8, 2.4, 4.6, 0xc2410c);
      b.box(-4.2, 1.75, 0.15, 2.4, 2.55, 0.55, 0xfef3c7); // projecting neoclassical portico
      b.box(-4.2, 4.15, -2.2, 4.0, 0.42, 4.8, 0xf8fafc); // white cornice
      b.box(-4.2, 4.57, -2.2, 3.2, 0.85, 3.8, 0x334155); // slate mansard roof
      // Glowing honey-amber Sun Stone emblem in palace window
      b.box(-4.2, 2.55, 0.45, 0.95, 0.95, 0.18, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.95 });

      // Iconic 470 m L-SHAPED PALANGA TIMBER SUNSET PIER jutting into the Baltic!
      for (let px = -1.2; px <= 4.6; px += 1.15) {
        b.box(px, 0.35, 1.4, 0.25, 1.15, 0.25, 0x451a03);
        b.box(px, 0.35, 2.5, 0.25, 1.15, 0.25, 0x451a03);
      }
      b.box(1.7, 1.45, 1.95, 6.8, 0.26, 1.45, 0xb45309); // main wooden deck
      // L-shaped seaward bend at pier tip
      b.box(4.6, 0.35, 3.6, 0.25, 1.15, 0.25, 0x451a03);
      b.box(4.6, 1.45, 3.25, 1.5, 0.26, 2.4, 0xb45309);
      // White wooden pier railings & warm sunset lamps
      b.box(1.7, 1.71, 1.3, 6.8, 0.35, 0.12, 0xf8fafc);
      b.box(1.7, 1.71, 2.6, 6.8, 0.35, 0.12, 0xf8fafc);
      for (const lx of [0.2, 2.4, 4.6]) {
        b.box(lx, 1.71, 1.35, 0.16, 1.1, 0.16, 0x1e293b);
        b.box(lx, 2.81, 1.35, 0.35, 0.35, 0.35, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }

      // Glowing Baltic amber sunset orb floating over the horizon!
      b.box(4.9, 4.2, -3.6, 1.85, 1.85, 0.25, 0xfb923c, { emissive: 0xf97316, emissiveIntensity: 1.15 });
      b.box(4.9, 4.55, -3.5, 1.15, 1.15, 0.28, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.3 });

      // Baltic Scots pines framing the palace park
      for (const [tx, tz] of [
        [-5.6, 2.2],
        [-2.4, -4.4],
        [-5.4, -4.6],
      ] as [number, number][]) {
        b.box(tx, 1.2, tz, 0.35, 1.7, 0.35, 0x78350f);
        b.box(tx, 2.9, tz, 1.45, 0.85, 1.45, 0x166534);
        b.box(tx, 3.75, tz, 0.95, 0.65, 0.95, 0x15803d);
      }
      return true;
    }

    case 'lt7kernave': {
      // Pajauta meadow valley & meandering sapphire Neris River bend
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x16a34a);
      b.box(0, 0.35, 3.8, 12.8, 0.22, 2.5, 0x0284c7, { opacity: 0.88 });
      b.box(3.8, 0.35, 1.6, 3.2, 0.22, 4.4, 0x0284c7, { opacity: 0.88 });

      const grassDark = 0x15803d;
      const grassMid = 0x22c55e;
      const grassLight = 0x4ade80;

      // FIVE ICONIC STEPPED EMERALD MEDIEVAL HILLFORTS (Altar, Mindaugas Throne, Lizdeika, Castle, Kriveikiškis)!
      const mounds: [number, number, number, number][] = [
        [-0.4, -1.6, 3.6, 4.2], // Altar Hill (tallest central hillfort)
        [-4.0, -0.6, 3.0, 3.3], // Mindaugas Throne Hill
        [3.3, -1.9, 2.9, 3.4], // Castle Mound
        [-2.8, -3.9, 2.5, 2.6], // Lizdeika Hill
        [1.4, -4.2, 2.3, 2.3], // Kriveikiškis Hill
      ];

      for (const [mx, mz, baseW, h] of mounds) {
        const layers = 5;
        for (let i = 0; i < layers; i++) {
          const frac = i / layers;
          const w = baseW * (1 - frac * 0.55);
          const ly = 0.5 + frac * h;
          const lh = h / layers + 0.08;
          const col = i < 2 ? grassDark : i < 4 ? grassMid : grassLight;
          b.box(mx, ly, mz, w, lh, w * 0.88, col);
        }
      }

      // Medieval Lithuanian timber palisade watchtower crowning Altar Hill
      b.box(-0.4, 4.7, -1.6, 1.7, 0.75, 1.5, 0x78350f);
      b.box(-0.4, 5.45, -1.6, 1.15, 1.25, 1.15, 0x92400e);
      b.box(-0.4, 6.7, -1.6, 1.45, 0.55, 1.45, 0x451a03);
      // Wooden footbridge & stairways winding up Mindaugas Throne & Altar Hill
      for (let s = 0; s < 5; s++) {
        b.box(-0.4, 0.75 + s * 0.78, 0.4 - s * 0.28, 0.65, 0.22, 0.45, 0xd6b88d);
      }
      // Reconstructed medieval timber craft cottages in the Pajauta valley
      for (const [cx, cz] of [
        [-3.4, 2.1],
        [-1.6, 2.2],
      ] as [number, number][]) {
        b.box(cx, 0.5, cz, 1.15, 0.72, 0.9, 0x92400e);
        b.box(cx, 1.22, cz, 1.32, 0.42, 1.05, 0xca8a04);
      }
      return true;
    }

    case 'lt7klaipeda': {
      // Danė River water on the front/right & cobblestone brick quay on the rear/left
      b.box(0, 0, 0, 13.0, 0.5, 11.2, 0x0369a1, { opacity: 0.9 });
      b.box(0, 0.5, -2.8, 13.0, 1.0, 5.4, 0x78716c); // cobblestone Danė embankment
      b.box(0, 1.45, -0.1, 13.0, 0.2, 0.45, 0x475569); // stone quay edge

      // Historic Klaipėda HALF-TIMBERED FACHWERK OLD TOWN WAREHOUSES along the quay!
      const houses: [number, number, number, number][] = [
        [-4.2, 2.6, 3.2, 0xfef3c7],
        [-1.1, 2.8, 3.8, 0xfde68a],
        [2.2, 2.7, 3.4, 0xfed7aa],
        [4.9, 2.2, 2.9, 0xe7e5e4],
      ];
      for (const [hx, hw, hh, wallCol] of houses) {
        b.box(hx, 1.5, -3.2, hw, hh, 3.0, wallCol);
        // Dark oak Fachwerk timber beams (horizontal & vertical)
        b.box(hx, 1.5 + hh * 0.45, -1.68, hw + 0.08, 0.16, 0.14, 0x3b2314);
        b.box(hx, 1.5 + hh * 0.88, -1.68, hw + 0.08, 0.16, 0.14, 0x3b2314);
        b.box(hx - hw * 0.34, 1.5, -1.68, 0.16, hh, 0.14, 0x3b2314);
        b.box(hx + hw * 0.34, 1.5, -1.68, 0.16, hh, 0.14, 0x3b2314);
        // Steep Baltic red-terracotta pitched gable roof
        b.box(hx, 1.5 + hh, -3.2, hw + 0.25, 0.65, 3.25, 0xb91c1c);
        b.box(hx, 2.15 + hh, -3.2, hw * 0.62, 0.6, 3.1, 0x991b1b);
        // Warm glowing Old Town windows
        b.box(hx, 2.3, -1.65, 0.55, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }

      // ICONIC WHITE THREE-MASTED BARKENTINE TALL SHIP "MERIDIANAS" moored on the Danė River!
      b.box(0.4, 0.42, 2.6, 8.2, 0.75, 2.0, 0xf8fafc); // white wooden hull
      b.box(0.4, 0.42, 2.6, 8.3, 0.25, 2.08, 0x991b1b); // crimson waterline stripe
      b.box(4.8, 0.8, 2.6, 1.8, 0.45, 1.1, 0xf8fafc); // graceful bow
      b.box(6.0, 1.25, 2.6, 1.6, 0.18, 0.18, 0x92400e); // bowsprit
      b.box(0.4, 1.17, 2.6, 7.6, 0.18, 1.75, 0xb45309); // warm teak deck
      b.box(-2.4, 1.35, 2.6, 1.8, 0.65, 1.3, 0xf8fafc); // aft deckhouse

      // Three towering masts with crisp white furled sails & yardarms
      for (const [mx, mh] of [
        [-1.8, 4.6],
        [0.6, 5.5],
        [2.9, 5.0],
      ] as [number, number][]) {
        b.box(mx, 1.35, 2.6, 0.22, mh, 0.22, 0xd6b88d);
        // Horizontal yardarms & billowed sails
        b.box(mx, 1.35 + mh * 0.42, 2.6, 0.28, 1.15, 2.35, 0xf1f5f9);
        b.box(mx, 1.35 + mh * 0.74, 2.6, 0.24, 0.9, 1.75, 0xf8fafc);
        // Lithuanian yellow-green-red tricolor pennant at main masthead
        if (mx === 0.6) {
          b.box(mx - 0.45, 1.35 + mh - 0.15, 2.6, 0.75, 0.28, 0.08, 0xfacc15);
        }
      }
      return true;
    }

    case 'lt7pazaislis': {
      // Kaunas Lagoon shimmering water & pine peninsula garden
      b.box(0, 0, 0, 13.0, 0.48, 11.6, 0x0284c7, { opacity: 0.88 });
      b.box(0, 0.48, -0.5, 10.6, 0.55, 9.2, 0x16a34a); // green monastery peninsula
      b.box(0, 1.03, 0.8, 5.8, 0.12, 4.6, 0xe7e5e4); // stone ceremonial forecourt

      const pinkMarble = 0xf4b6c2;
      const roseStone = 0xe88ca5;
      const creamBaroque = 0xfef3c7;
      const copper = 0x0d9488;
      const gold = 0xfbbf24;

      // Symmetrical monastic cloister wings framing the courtyard
      b.box(-3.6, 1.03, -0.8, 2.1, 2.3, 6.2, creamBaroque);
      b.box(3.6, 1.03, -0.8, 2.1, 2.3, 6.2, creamBaroque);
      b.box(-3.6, 3.33, -0.8, 2.3, 0.45, 6.4, 0x9a3412);
      b.box(3.6, 3.33, -0.8, 2.3, 0.45, 6.4, 0x9a3412);

      // Central HEXAGONAL BAROQUE CHURCH clad in iconic pink marble & cream stucco!
      b.box(0, 1.03, -1.6, 4.8, 3.8, 4.4, pinkMarble);
      b.box(0, 1.03, -1.6, 5.4, 3.8, 2.8, pinkMarble);
      // Concave Baroque entrance portal with rose-marble columns
      b.box(0, 1.03, 0.65, 3.4, 3.55, 0.65, creamBaroque);
      b.box(0, 1.1, 1.0, 1.25, 2.25, 0.25, 0x451a03); // arched wooden doorway
      for (const cx of [-1.2, -0.75, 0.75, 1.2]) {
        b.box(cx, 1.05, 1.02, 0.24, 3.1, 0.24, roseStone);
      }

      // TWIN CURVING BAROQUE BELL TOWERS flanking the concave facade!
      for (const tx of [-2.35, 2.35]) {
        b.box(tx, 1.03, 0.65, 1.45, 4.7, 1.45, creamBaroque);
        b.box(tx, 5.73, 0.65, 1.2, 1.55, 1.2, pinkMarble);
        b.box(tx, 7.28, 0.65, 1.05, 0.9, 1.05, copper);
        b.box(tx, 8.18, 0.65, 0.55, 0.75, 0.55, copper);
        b.box(tx, 8.93, 0.65, 0.16, 0.65, 0.16, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }

      // SOARING 54 m HEXAGONAL DRUM & COPPER-GREEN CUPOLA!
      b.box(0, 4.83, -1.6, 3.3, 2.15, 3.3, creamBaroque);
      b.box(0, 5.3, -1.6, 3.45, 1.0, 1.4, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 }); // drum windows
      b.box(0, 6.98, -1.6, 3.1, 1.0, 3.1, copper);
      b.box(0, 7.98, -1.6, 2.3, 0.9, 2.3, copper);
      b.box(0, 8.88, -1.6, 1.3, 0.85, 1.3, creamBaroque); // lantern
      b.box(0, 9.73, -1.6, 0.85, 0.55, 0.85, copper);
      b.box(0, 10.28, -1.6, 0.2, 0.95, 0.2, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      return true;
    }

    case 'lt7ladakalnis': {
      // Aukštaitija National Park: SIX INTERCONNECTED SAPPHIRE GLACIAL LAKES winding through pinewoods!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0284c7, { opacity: 0.92 });
      // Six sparkling turquoise-blue lake basins around the central moraine hill
      for (const [lx, lz, lw, ld] of [
        [-4.2, -3.4, 3.6, 3.2],
        [4.0, -3.6, 3.8, 3.0],
        [-4.6, 2.6, 3.4, 3.6],
        [4.2, 2.8, 3.6, 3.4],
        [0.0, 4.4, 4.0, 2.4],
        [0.2, -4.6, 3.6, 2.0],
      ] as [number, number, number, number][]) {
        b.box(lx, 0.35, lz, lw, 0.18, ld, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.2, opacity: 0.85 });
      }

      // Forested emerald peninsulas separating the six lakes
      b.box(-2.4, 0.45, -1.2, 4.2, 0.55, 3.4, 0x15803d);
      b.box(2.6, 0.45, -0.6, 3.8, 0.55, 3.6, 0x166534);
      b.box(0.0, 0.45, 1.6, 4.6, 0.55, 3.0, 0x15803d);

      // CENTRAL 176 m SACRED GLACIAL MORAINE HILL OF LADAKALNIS!
      b.box(0, 0.9, 0, 6.4, 1.15, 5.8, 0x15803d);
      b.box(0, 2.05, -0.1, 4.8, 1.15, 4.4, 0x16a34a);
      b.box(0, 3.2, -0.15, 3.4, 1.05, 3.1, 0x22c55e);
      b.box(0, 4.25, -0.15, 2.2, 0.6, 2.0, 0x4ade80);

      // Wooden panoramic stair trail climbing up Ladakalnis slope
      for (let s = 0; s < 5; s++) {
        b.box(0, 1.1 + s * 0.72, 2.6 - s * 0.45, 0.72, 0.2, 0.45, 0xb45309);
      }

      // SACRED SUMMIT OAK TREE ringed with pilgrim offering pebbles for goddess Lada!
      b.box(0, 4.85, -0.15, 0.52, 2.1, 0.52, 0x5c3a21);
      b.box(0, 6.65, -0.15, 2.6, 1.15, 2.4, 0x166534);
      b.box(0, 7.65, -0.15, 1.9, 0.95, 1.8, 0x15803d);
      b.box(0.3, 8.4, -0.1, 1.1, 0.55, 1.1, 0x22c55e);
      // Circle of pale pilgrim stones around the oak base
      for (const [sx, sz] of [
        [-0.75, 0.4],
        [0.75, 0.4],
        [-0.65, -0.7],
        [0.65, -0.7],
        [0, 0.75],
      ] as [number, number][]) {
        b.box(sx, 4.85, sz, 0.34, 0.28, 0.34, 0xd6d3d1);
      }

      // Surrounding Aukštaitija pine tree clusters along the lake islands
      for (const [px, pz] of [
        [-4.2, -0.6],
        [4.2, -0.4],
        [-2.8, 3.2],
        [3.0, 3.4],
        [-3.4, -3.0],
        [3.4, -3.2],
      ] as [number, number][]) {
        b.box(px, 0.9, pz, 0.25, 1.2, 0.25, 0x78350f);
        b.box(px, 1.9, pz, 0.95, 1.15, 0.95, 0x14532d);
        b.box(px, 2.95, pz, 0.55, 0.75, 0.55, 0x166534);
      }
      return true;
    }

    case 'lt7rumsiskes': {
      // Sunlit ethnographic meadow, dirt village lane & wooden rail fence
      b.box(0, 0, 0, 12.8, 0.5, 11.4, 0x4d7c0f);
      b.box(0, 0.5, 1.6, 12.6, 0.14, 2.0, 0xd6b88d); // sandy village lane
      // Split-rail timber fence along the homestead front
      b.box(2.2, 0.5, 0.4, 6.2, 0.16, 0.16, 0x78350f);
      b.box(2.2, 0.85, 0.4, 6.2, 0.16, 0.16, 0x78350f);
      for (const fx of [-0.6, 1.2, 3.0, 4.8]) {
        b.box(fx, 0.5, 0.4, 0.2, 0.65, 0.2, 0x5c3a21);
      }

      // AUTHENTIC 19TH-CENTURY LITHUANIAN TIMBER POST WINDMILL (left side)
      b.box(-3.6, 0.5, -1.4, 2.6, 0.9, 2.6, 0x78716c); // fieldstone plinth
      b.box(-3.6, 1.4, -1.4, 2.1, 3.8, 2.1, 0x92400e); // weathered pine body
      b.box(-3.6, 5.2, -1.4, 2.35, 0.85, 2.35, 0x451a03); // shingled cap roof
      b.box(-3.6, 6.05, -1.4, 1.45, 0.7, 1.45, 0x451a03);
      // Four grand timber lattice windmill sails on the front axle!
      b.box(-3.6, 4.6, -0.2, 0.48, 0.48, 0.65, 0x292524); // hub
      b.box(-3.6, 1.85, 0.15, 0.35, 5.9, 0.14, 0xfef3c7); // vertical sail spar
      b.box(-3.6, 4.65, 0.15, 5.9, 0.35, 0.14, 0xfef3c7); // horizontal sail spar
      b.box(-3.15, 2.35, 0.16, 0.55, 2.0, 0.08, 0xd6b88d);
      b.box(-4.05, 5.25, 0.16, 0.55, 2.0, 0.08, 0xd6b88d);
      b.box(-1.6, 5.0, 0.16, 2.0, 0.55, 0.08, 0xd6b88d);
      b.box(-5.6, 4.3, 0.16, 2.0, 0.55, 0.08, 0xd6b88d);

      // TRADITIONAL THATCHED LOG HOMESTEAD (right side) with carved shutters
      b.box(2.6, 0.5, -2.0, 5.2, 2.3, 3.4, 0x78350f);
      // Warm hand-notched pine log corner ends
      b.box(0.0, 0.65, -0.35, 0.4, 2.0, 0.4, 0x92400e);
      b.box(5.2, 0.65, -0.35, 0.4, 2.0, 0.4, 0x92400e);
      // Steep golden reed-thatched hipped roof
      b.box(2.6, 2.8, -2.0, 5.8, 0.95, 4.0, 0xca8a04);
      b.box(2.6, 3.75, -2.0, 4.5, 0.85, 3.0, 0xa16207);
      b.box(2.6, 4.6, -2.0, 3.2, 0.65, 1.9, 0x854d0e);
      b.box(3.8, 4.6, -2.0, 0.75, 1.25, 0.75, 0xb91c1c); // brick chimney
      // Bright painted folk blue window shutters & glowing interior panes
      for (const wx of [1.2, 2.8, 4.2]) {
        b.box(wx, 1.25, -0.26, 0.85, 0.85, 0.14, 0x0284c7);
        b.box(wx, 1.35, -0.2, 0.48, 0.58, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }

      // UNESCO-recognized Lithuanian carved wooden roof-pillar cross (Stogastulpis) by the road!
      b.box(0.3, 0.5, 3.4, 0.28, 3.2, 0.28, 0x5c3a21);
      b.box(0.3, 2.75, 3.4, 1.1, 0.22, 1.1, 0x92400e);
      b.box(0.3, 3.4, 3.4, 0.9, 0.22, 0.9, 0x92400e);
      b.box(0.3, 3.7, 3.4, 0.18, 0.7, 0.18, 0xfbbf24);
      b.box(0.3, 4.05, 3.4, 0.55, 0.15, 0.15, 0xfbbf24);
      return true;
    }

    case 'lt7druskininkai': {
      // Broad sweeping Nemunas River & lush Dzūkija pine resort riverbanks
      b.box(0, 0, 0, 13.0, 0.45, 11.4, 0x0284c7, { opacity: 0.9 });
      b.box(-4.2, 0.45, 0, 4.6, 0.75, 11.2, 0x15803d); // West Spa Bank
      b.box(4.4, 0.45, 0, 4.2, 1.05, 11.2, 0x166534); // East Snow Arena hillside

      // Historic Druskininkai wooden Royal Mineral Spa Pavilion on the West Bank
      b.box(-4.4, 1.2, 2.4, 3.4, 2.1, 3.2, 0xfef3c7);
      b.box(-4.4, 3.3, 2.4, 3.8, 0.65, 3.6, 0x0f766e); // emerald spa roof
      b.box(-4.4, 3.95, 2.4, 2.2, 0.6, 2.2, 0x0d9488);
      b.box(-4.4, 1.8, 4.05, 1.8, 0.95, 0.16, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 }); // glowing mineral spring facade

      // Tall silver steel cableway pylons on both sides of the Nemunas River!
      for (const [px, py, ph] of [
        [-3.4, 1.2, 6.2],
        [3.6, 1.5, 6.5],
      ] as [number, number, number][]) {
        b.box(px, py, -0.8, 0.55, ph, 0.55, 0x94a3b8);
        b.box(px, py + ph - 0.3, -0.8, 2.2, 0.32, 0.55, 0xe2e8f0); // pylon cross-arm
      }

      // Twin suspended steel haul cables spanning high over the river
      for (let i = 0; i <= 14; i++) {
        const cx = -3.4 + i * 0.5;
        const cy = 7.25 + (i / 14) * 0.55 - Math.sin((i / 14) * Math.PI) * 0.45;
        b.box(cx, cy, -0.8, 0.52, 0.1, 0.1, 0x334155);
      }

      // ICONIC PANORAMIC GLASS CABLE CAR GONDOLA gliding 45 m over the Nemunas!
      b.box(0.0, 6.3, -0.8, 0.18, 0.9, 0.18, 0x475569); // hanger arm
      b.box(0.0, 5.1, -0.8, 1.85, 1.25, 1.35, 0x0284c7); // bright blue cabin shell
      b.box(0.0, 5.35, -0.8, 1.92, 0.68, 1.42, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.55, opacity: 0.85 }); // panoramic glass!
      b.box(0.0, 6.35, -0.8, 1.55, 0.2, 1.15, 0xf8fafc); // white roof cap

      // Sleek white Snow Arena ski dome peeking on the East Bank
      b.box(4.6, 1.5, -3.2, 3.2, 1.8, 3.8, 0xf1f5f9);
      b.box(4.6, 3.3, -3.2, 2.2, 0.8, 3.0, 0xe0f2fe);

      // Tall healing Dzūkija Scots pine trees dotting both banks
      for (const [tx, ty, tz] of [
        [-5.2, 1.2, -3.2],
        [-3.0, 1.2, -3.8],
        [-2.8, 1.2, 3.8],
        [4.8, 1.5, 2.4],
        [3.2, 1.5, 3.6],
      ] as [number, number, number][]) {
        b.box(tx, ty, tz, 0.28, 1.8, 0.28, 0x78350f);
        b.box(tx, ty + 1.6, tz, 1.25, 0.95, 1.25, 0x14532d);
        b.box(tx, ty + 2.45, tz, 0.8, 0.75, 0.8, 0x166534);
      }
      return true;
    }

    // ==========================================
    // 🇮🇱 ISRAEL (+8)
    // ==========================================
    case 'il7acre': {
      // Turquoise Mediterranean Sea surging around Acre's fortified promontory!
      b.box(0, 0, 0, 13.0, 0.5, 11.6, 0x0284c7, { opacity: 0.92 });
      b.box(0, 0.35, 3.2, 12.6, 0.22, 4.2, 0x06b6d4, { opacity: 0.82 });

      const sandstone = 0xd6b88d;
      const honeyStone = 0xe7c89c;
      const darkStone = 0xa68a64;
      const domeGreen = 0x0d9488;

      // MASSIVE HONEY-SANDSTONE SEA RAMPARTS & CRUSADER BASTIONS
      b.box(0, 0.5, -1.0, 10.6, 2.8, 7.6, sandstone);
      // Exposed cutaway SUBTERRANEAN CRUSADER KNIGHT HALLS vaulted arches along front wall!
      for (const ax of [-3.2, -1.1, 1.1, 3.2]) {
        b.box(ax, 0.75, 2.65, 1.45, 1.85, 0.55, 0x3f2e21); // deep Gothic arch opening
        b.box(ax, 1.05, 2.72, 0.9, 1.25, 0.2, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.55 }); // warm torchlit Crusader vault!
      }
      // Corner cannon bastions & crenellated sea battlements
      for (const bx of [-5.1, 5.1]) {
        b.box(bx, 0.5, 2.4, 2.1, 3.3, 2.2, darkStone);
      }
      for (let cx = -4.6; cx <= 4.6; cx += 1.15) {
        b.box(cx, 3.3, 2.7, 0.55, 0.45, 0.4, honeyStone);
      }

      // OTTOMAN OLD CITY & ICONIC GREEN-DOMED AL-JAZZAR MOSQUE rising atop the Crusader base!
      b.box(0, 3.3, -1.4, 8.8, 2.1, 5.6, honeyStone);
      b.box(1.4, 5.4, -1.8, 4.2, 1.5, 4.0, 0xf5ecd7);
      // Luminous turquoise-emerald mosque dome
      b.box(1.4, 6.9, -1.8, 3.2, 1.05, 3.2, domeGreen);
      b.box(1.4, 7.95, -1.8, 2.2, 0.8, 2.2, domeGreen);
      b.box(1.4, 8.75, -1.8, 1.0, 0.45, 1.0, 0x14b8a6);
      b.box(1.4, 9.2, -1.8, 0.2, 0.75, 0.2, 0xfbbf24);
      // Slender Ottoman pencil minaret
      b.box(3.9, 5.4, -0.2, 0.85, 4.4, 0.85, 0xf5ecd7);
      b.box(3.9, 9.8, -0.2, 1.05, 0.3, 1.05, domeGreen);
      b.box(3.9, 10.1, -0.2, 0.55, 1.05, 0.55, domeGreen);

      // Hospitaller Citadel square watchtower on the west flank
      b.box(-3.1, 5.4, -1.8, 2.8, 2.6, 2.8, darkStone);
      b.box(-3.1, 8.0, -1.8, 3.0, 0.45, 3.0, sandstone);
      return true;
    }

    case 'il7mitzperamon': {
      // Giant Makhtesh Ramon rainbow-layered erosion desert crater floor!
      b.box(0, 0, 0, 13.0, 0.5, 11.6, 0xd97706);
      // Striped rainbow sandstone desert floor strata (crimson, ochre, violet, pale sand)
      b.box(1.0, 0.5, 1.2, 8.8, 0.22, 6.8, 0xc2410c);
      b.box(1.6, 0.72, 1.8, 6.6, 0.18, 4.8, 0xea580c);
      b.box(2.2, 0.9, 2.0, 4.2, 0.16, 3.2, 0xf59e0b);

      // HaMinsara ("The Carpentry") dark volcanic basalt prism hill inside the crater!
      b.box(2.2, 0.9, 1.6, 2.8, 1.1, 2.4, 0x334155);
      b.box(2.2, 2.0, 1.6, 1.7, 0.85, 1.5, 0x1e293b);
      b.box(2.2, 2.85, 1.6, 0.85, 0.55, 0.85, 0x475569);

      // TOWERING 500 m MITZPE RAMON SHEER STRATIFIED CLIFF WALLS wrapping rear & left!
      const strata: [number, number, number][] = [
        [0.5, 1.2, 0x9a3412],
        [1.7, 1.2, 0xb45309],
        [2.9, 1.15, 0x7c2d12],
        [4.05, 1.05, 0xd97706],
        [5.1, 0.85, 0xe7c89c],
      ];
      for (const [sy, sh, scol] of strata) {
        b.box(-4.4, sy, -0.4, 3.9, sh, 10.6, scol); // towering west cliff rim
        b.box(0.5, sy, -4.3, 11.4, sh, 2.8, scol); // sheer north crater wall
      }

      // Dramatic CANTILEVERED MITZPE RAMON OVERLOOK PROMENADE & Visitor Observatory!
      b.box(-2.1, 5.95, 1.4, 2.2, 0.28, 2.4, 0xf8fafc); // cantilevered viewing deck
      b.box(-1.05, 6.23, 1.4, 0.12, 0.45, 2.3, 0x38bdf8, { opacity: 0.7 }); // glass safety rail
      b.box(-4.6, 5.95, -1.6, 2.4, 1.2, 3.0, 0xf5ecd7); // Ramon Visitor Center
      b.box(-4.6, 7.15, -1.6, 2.6, 0.35, 3.2, 0x94a3b8);

      // Silhouette of a wild Nubian Ibex standing proudly on the cliff edge!
      b.box(-2.4, 6.23, 2.2, 0.65, 0.38, 0.28, 0x92400e);
      b.box(-2.05, 6.61, 2.2, 0.25, 0.35, 0.22, 0x92400e);
      b.box(-2.15, 6.96, 2.2, 0.38, 0.16, 0.12, 0x451a03); // sweeping curved ibex horns!
      return true;
    }

    case 'il7capernaum': {
      // Blue Sea of Galilee shoreline along the front & olive-green lakeside terrace
      b.box(0, 0, 0, 13.0, 0.45, 11.4, 0x0284c7, { opacity: 0.9 });
      b.box(0, 0.45, -1.3, 12.6, 0.65, 8.6, 0x84a98c);

      const basalt = 0x27272a;
      const darkBasalt = 0x18181b;
      const whiteLimestone = 0xf5f5f4;
      const warmLimestone = 0xe7e5e4;

      // 1ST-CENTURY DARK VOLCANIC BLACK-BASALT FOUNDATION & FISHING VILLAGE RUINS!
      b.box(0, 1.1, -1.4, 9.4, 1.15, 6.6, basalt);
      // Surrounding dark basalt village walls on right flank
      b.box(4.8, 1.1, 1.0, 2.2, 1.1, 2.6, darkBasalt);
      b.box(-4.8, 1.1, 1.0, 2.2, 1.0, 2.4, darkBasalt);

      // MONUMENTAL 4TH-CENTURY WHITE LIMESTONE SYNAGOGUE rising atop the black basalt!
      b.box(-0.6, 2.25, -1.4, 7.2, 0.45, 5.4, warmLimestone); // raised white sanctuary podium
      // Rear & side carved ashlar limestone sanctuary walls
      b.box(-0.6, 2.7, -3.8, 7.0, 3.6, 0.65, whiteLimestone);
      b.box(-3.85, 2.7, -1.4, 0.65, 3.6, 5.0, whiteLimestone);
      // Iconic grand south triple-portal facade facing Jerusalem
      b.box(-2.5, 2.7, 1.0, 1.8, 3.5, 0.6, whiteLimestone);
      b.box(1.3, 2.7, 1.0, 1.8, 3.5, 0.6, whiteLimestone);
      b.box(-0.6, 5.2, 1.0, 5.6, 0.95, 0.68, whiteLimestone); // carved arched lintel frieze
      b.box(-0.6, 6.15, 1.0, 3.8, 0.65, 0.72, warmLimestone); // classical pediment

      // Rows of graceful Corinthian white limestone columns & stone architraves!
      for (const cx of [-2.4, -1.0, 0.4, 1.8]) {
        for (const cz of [-2.6, -0.5]) {
          b.box(cx, 2.7, cz, 0.52, 3.2, 0.52, whiteLimestone);
          b.box(cx, 5.9, cz, 0.72, 0.35, 0.72, warmLimestone); // Corinthian capital
        }
      }
      // Stone lintel beams linking the interior colonnade
      b.box(-0.3, 6.25, -2.6, 5.0, 0.42, 0.55, whiteLimestone);
      b.box(-0.3, 6.25, -0.5, 5.0, 0.42, 0.55, whiteLimestone);

      // Galilee date palms beside the blue shoreline
      for (const [px, pz] of [
        [-5.2, -3.6],
        [4.8, -3.2],
      ] as [number, number][]) {
        b.box(px, 1.1, pz, 0.35, 3.2, 0.35, 0x78350f);
        b.box(px, 4.3, pz, 2.1, 0.55, 2.1, 0x15803d);
        b.box(px, 4.7, pz, 1.3, 0.45, 1.3, 0x22c55e);
      }
      return true;
    }

    case 'il7oldjaffa': {
      // Sparkling Mediterranean Sea & legendary offshore Andromeda Reef rocks
      b.box(0, 0, 0, 13.0, 0.48, 11.4, 0x0284c7, { opacity: 0.92 });
      b.box(4.4, 0.35, 3.8, 1.9, 0.95, 1.5, 0x78716c); // Andromeda's Rocks reef
      b.box(3.0, 0.35, 4.2, 1.2, 0.65, 1.1, 0xa8a29e);

      const kurkar = 0xd6b88d;
      const honey = 0xe7c89c;
      const terracotta = 0xc2410c;
      const copper = 0x0f766e;

      // Terraced golden KURKAR-SANDSTONE Old Jaffa promontory & ancient harbor quay
      b.box(-1.0, 0.48, -1.2, 10.6, 1.35, 7.6, kurkar);
      b.box(-1.6, 1.83, -2.0, 8.8, 1.65, 5.8, honey);

      // Stepped Old Jaffa terracotta-roofed stone houses & St. Peter's red belfry
      b.box(1.8, 3.48, -2.4, 3.2, 2.2, 3.0, 0xef4444); // St. Peter's Franciscan terracotta nave
      b.box(1.8, 5.68, -2.4, 1.35, 2.4, 1.35, 0xdc2626); // tall church bell tower
      b.box(1.8, 8.08, -2.4, 0.95, 0.95, 0.95, 0x475569); // conical spire
      b.box(1.8, 9.03, -2.4, 0.16, 0.65, 0.16, 0xfbbf24);

      // ICONIC 1903 OTTOMAN LIMESTONE CLOCK TOWER (left-center prominence)!
      b.box(-3.4, 1.83, 0.6, 2.2, 3.0, 2.2, honey);
      b.box(-3.4, 4.83, 0.6, 1.85, 2.4, 1.85, 0xf5ecd7);
      // Four luminous white-and-gold clock faces!
      b.box(-3.4, 5.85, 1.56, 0.92, 0.92, 0.14, 0xffffff, { emissive: 0xfef08a, emissiveIntensity: 0.65 });
      b.box(-3.4, 5.85, -0.36, 0.92, 0.92, 0.14, 0xffffff, { emissive: 0xfef08a, emissiveIntensity: 0.65 });
      b.box(-2.44, 5.85, 0.6, 0.14, 0.92, 0.92, 0xffffff, { emissive: 0xfef08a, emissiveIntensity: 0.65 });
      b.box(-4.36, 5.85, 0.6, 0.14, 0.92, 0.92, 0xffffff, { emissive: 0xfef08a, emissiveIntensity: 0.65 });
      // Copper-sheathed Ottoman cupola & crescent finial
      b.box(-3.4, 7.23, 0.6, 2.05, 0.32, 2.05, terracotta);
      b.box(-3.4, 7.55, 0.6, 1.45, 1.0, 1.45, copper);
      b.box(-3.4, 8.55, 0.6, 0.75, 0.65, 0.75, copper);
      b.box(-3.4, 9.2, 0.6, 0.18, 0.8, 0.18, 0xfbbf24);

      // Old Jaffa arched waterfront warehouses & moored fishing boat
      b.box(1.4, 1.83, 1.5, 4.2, 1.5, 1.8, kurkar);
      b.box(1.4, 3.33, 1.5, 4.4, 0.35, 2.0, terracotta);
      b.box(0.2, 0.45, 4.1, 2.2, 0.52, 0.95, 0xf8fafc); // white harbor boat
      b.box(0.2, 0.97, 4.1, 0.16, 1.4, 0.16, 0x92400e); // mast
      return true;
    }

    case 'il7timna': {
      // Sun-baked Arava desert sand & turquoise malachite copper-ore veins!
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0xe7c89c);
      b.box(0, 0.52, 1.4, 9.6, 0.18, 6.2, 0xd97706);
      // Exposed green-turquoise ancient malachite copper ore beds at pillar base
      b.box(2.4, 0.65, 2.8, 2.1, 0.35, 1.6, 0x0d9488);
      b.box(-3.2, 0.65, 2.4, 1.6, 0.28, 1.4, 0x10b981);

      const redDeep = 0x7f1d1d;
      const crimson = 0xb91c1c;
      const terracotta = 0xc2410c;
      const rustOrange = 0xea580c;

      // COLOSSAL 40 m SOLOMON'S PILLARS — towering organ-pipe crimson Nubian sandstone columns!
      const pillars: [number, number, number, number, number][] = [
        [-3.4, -2.0, 2.6, 7.6, crimson],
        [-0.8, -2.4, 2.9, 9.4, terracotta],
        [1.9, -2.1, 2.7, 8.6, crimson],
        [4.2, -1.6, 2.2, 6.5, rustOrange],
        [-2.0, -3.4, 3.4, 8.4, redDeep],
        [0.8, -3.5, 3.6, 8.9, redDeep],
      ];
      for (const [px, pz, pw, ph, col] of pillars) {
        b.box(px, 0.55, pz, pw, ph * 0.45, pw * 0.9, redDeep);
        b.box(px, 0.55 + ph * 0.45, pz, pw * 0.88, ph * 0.35, pw * 0.82, col);
        b.box(px, 0.55 + ph * 0.8, pz, pw * 0.72, ph * 0.2, pw * 0.68, rustOrange);
      }

      // Dramatic sandstone wind-carved arch/cleft between central pillars
      b.box(-0.8, 5.2, -0.9, 1.6, 1.2, 1.2, terracotta);

      // 13TH-CENTURY BCE EGYPTIAN HATHOR ROCK-CUT SHRINE at the cliff base!
      b.box(0.5, 0.55, 0.9, 3.4, 0.45, 2.4, 0xd6b88d); // paved temple court
      for (const hx of [-0.6, 0.5, 1.6]) {
        b.box(hx, 1.0, 0.3, 0.42, 1.65, 0.42, 0xf5deb3); // Hathor shrine pillars
      }
      b.box(0.5, 2.65, 0.3, 2.8, 0.38, 0.65, 0xd6b88d); // carved Egyptian lintel
      b.box(0.5, 1.5, -0.35, 1.2, 1.35, 0.22, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.45 }); // gilded Ramesses III stele!
      return true;
    }

    case 'il7roshhanikra': {
      // Surging electric-turquoise Mediterranean Sea & glowing cavern water!
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x0284c7, { opacity: 0.92 });
      b.box(1.5, 0.38, 1.2, 8.6, 0.24, 7.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.4, opacity: 0.85 });

      const chalkBright = 0xf8fafc;
      const chalkCream = 0xe2e8f0;
      const chalkWarm = 0xcbd5e1;

      // GLEAMING SNOW-WHITE CHALK PROMONTORY with carved marine GROTTO ARCHWAYS!
      // Rear massive 70 m chalk headland
      b.box(-2.8, 0.5, -2.6, 6.8, 6.8, 5.2, chalkBright);
      b.box(-3.6, 7.3, -2.8, 5.4, 1.2, 4.6, chalkCream);
      // Right-hand sea cliff arch framing the glowing turquoise grottos!
      b.box(3.8, 0.5, -1.6, 3.4, 4.6, 4.8, chalkBright);
      b.box(1.2, 3.3, -1.8, 4.8, 2.1, 4.4, chalkBright); // overarching grotto roof bridge!
      b.box(1.2, 5.4, -2.0, 4.0, 1.0, 3.8, chalkCream);
      // Glowing electric-cyan water reflection pulsing inside the white chalk grotto cavern!
      b.box(1.2, 0.48, -1.4, 3.6, 0.35, 4.6, 0x67e8f9, { emissive: 0x06b6d4, emissiveIntensity: 0.85, opacity: 0.9 });
      // White chalk sea-stack jutting out of the waves
      b.box(4.6, 0.5, 3.4, 1.8, 2.2, 1.6, chalkWarm);

      // WORLD'S STEEPEST 60° CLIFF CABLE CAR descending straight from cliff top to sea grottos!
      b.box(-3.8, 8.5, -1.8, 2.6, 1.15, 2.4, 0x94a3b8); // upper cliff station
      b.box(-0.6, 1.4, 2.4, 2.4, 0.95, 2.0, 0x94a3b8); // lower sea-level grotto station
      // Steep 60-degree diagonal cables
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        b.box(-3.2 + t * 2.6, 8.7 - t * 6.5, -0.8 + t * 2.8, 0.18, 0.22, 0.18, 0x334155);
      }
      // Bright yellow & red Rosh HaNikra cable car cabin mid-descent!
      b.box(-1.9, 4.75, 0.65, 1.45, 1.35, 1.25, 0xfacc15);
      b.box(-1.9, 5.05, 0.65, 1.52, 0.65, 1.32, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.85 });
      b.box(-1.9, 6.1, 0.65, 1.2, 0.25, 1.0, 0xdc2626);
      return true;
    }

    case 'il7banias': {
      // Shaded emerald Golan basalt pool & mossy river bed
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x0f766e, { opacity: 0.9 });
      b.box(0.6, 0.42, 2.2, 7.6, 0.24, 5.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.35, opacity: 0.85 });

      const basaltDark = 0x292524;
      const basaltMid = 0x44403c;
      const moss = 0x15803d;
      const fern = 0x22c55e;

      // Sheer dark volcanic BASALT CANYON CLIFFS enclosing the waterfall amphitheater
      b.box(0, 0.5, -3.4, 11.8, 6.2, 3.8, basaltDark);
      b.box(-4.8, 0.5, 0.4, 3.0, 5.6, 7.2, basaltMid);
      b.box(4.8, 0.5, 0.2, 2.8, 4.8, 6.6, basaltMid);
      // Lush moss & fern carpets draping the top of the Golan basalt gorge
      b.box(0, 6.7, -3.4, 12.0, 0.65, 4.0, moss);
      b.box(-4.8, 6.1, 0.4, 3.2, 0.55, 7.4, moss);
      b.box(4.8, 5.3, 0.2, 3.0, 0.5, 6.8, fern);

      // THUNDERING 10 m BANIAS WATERFALL cascading in twin white-and-cyan plumes!
      b.box(0.8, 0.55, -1.25, 2.8, 6.1, 0.65, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45, opacity: 0.88 });
      b.box(0.3, 0.6, -1.05, 0.9, 6.0, 0.45, 0xf0f9ff, { emissive: 0xe0f2fe, emissiveIntensity: 0.55, opacity: 0.92 });
      b.box(1.5, 0.6, -1.05, 0.85, 6.0, 0.45, 0xf0f9ff, { emissive: 0xe0f2fe, emissiveIntensity: 0.55, opacity: 0.92 });
      // Foaming splash mist pool at waterfall foot
      b.box(0.8, 0.55, -0.35, 3.8, 0.48, 1.55, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.5, opacity: 0.85 });

      // ANCIENT GROTTO OF PAN (Caesarea Philippi) carved rock-cut niches on left cliff!
      b.box(-2.6, 2.8, -1.4, 2.2, 2.6, 0.6, 0x1c1917); // dark cavern mouth
      for (const nx of [-4.0, -1.2]) {
        b.box(nx, 3.8, -1.42, 0.72, 1.15, 0.32, 0xd6b88d); // carved Roman-Hellenistic votive niche
      }

      // Suspended wooden gorge boardwalk hugging the canyon wall!
      b.box(-3.1, 2.1, 2.0, 1.15, 0.22, 5.4, 0xb45309);
      b.box(-2.55, 2.32, 2.0, 0.14, 0.55, 5.4, 0x78350f);
      // Hanging willow & sycamore trees framing the canyon rim
      for (const [tx, ty, tz] of [
        [-4.6, 6.6, -1.8],
        [4.2, 5.8, -1.6],
        [-1.8, 7.3, -3.8],
      ] as [number, number, number][]) {
        b.box(tx, ty, tz, 0.38, 1.3, 0.38, 0x5c3a21);
        b.box(tx, ty + 1.1, tz, 1.9, 1.1, 1.9, 0x166534);
      }
      return true;
    }

    case 'il7safed': {
      // Stepped Galilean mountain hillside at 900 m elevation
      b.box(0, 0, 0, 12.6, 0.55, 11.2, 0xd6d3d1);

      const galileeStone = 0xf5f0e6;
      const warmStone = 0xe7dfd3;
      const cobalt = 0x2563eb;
      const skyBlue = 0x38bdf8;
      const deepBlue = 0x1d4ed8;

      // Three cascading terraced levels of 16th-century Safed stone alley houses!
      b.box(0, 0.55, -3.4, 11.6, 2.8, 3.8, warmStone); // upper mountain terrace
      b.box(0, 0.55, 0.2, 11.6, 1.65, 3.4, galileeStone); // middle terrace
      // Central stepped stone mystic stairway climbing between the vaulted houses
      for (let s = 0; s < 6; s++) {
        b.box(0, 0.55 + s * 0.45, 4.4 - s * 1.15, 2.4, 0.45, 1.25, 0xd6d3d1);
      }

      // LEFT & RIGHT KABBALISTIC STONE MANSIONS & ABBOAV SYNAGOGUE WITH COBALT-BLUE PORTALS!
      // Left stepped cluster
      b.box(-3.6, 2.2, 0.2, 4.0, 3.4, 3.6, galileeStone);
      b.box(-3.6, 5.6, 0.2, 2.4, 1.25, 2.4, skyBlue); // heavenly sky-blue domed roof!
      b.box(-3.6, 6.85, 0.2, 1.35, 0.65, 1.35, cobalt);
      // Right stepped cluster
      b.box(3.6, 2.2, 0.2, 4.0, 3.2, 3.6, warmStone);
      b.box(3.6, 5.4, 0.2, 2.2, 1.1, 2.2, cobalt);
      // Rear higher hillside synagogue & artist gallery
      b.box(-2.8, 3.35, -3.4, 4.4, 3.8, 3.2, galileeStone);
      b.box(2.8, 3.35, -3.4, 4.4, 3.6, 3.2, warmStone);
      b.box(0, 5.4, -1.8, 3.6, 0.85, 1.4, galileeStone); // stone flying arch spanning the alley!

      // SIGNATURE LUMINOUS COBALT-BLUE ARCHED DOORS, WINDOW SHUTTERS & RAILINGS!
      for (const [dx, dy, dz] of [
        [-3.6, 2.35, 2.04],
        [3.6, 2.35, 2.04],
        [-2.8, 3.85, -1.76],
        [2.8, 3.85, -1.76],
      ] as [number, number, number][]) {
        b.box(dx, dy, dz, 1.25, 1.85, 0.18, cobalt, { emissive: 0x1d4ed8, emissiveIntensity: 0.45 });
        b.box(dx, dy + 1.85, dz, 1.0, 0.38, 0.18, skyBlue); // arched cobalt door lintel
      }
      // Cobalt window frames & glowing warm interior lanterns
      for (const [wx, wy, wz] of [
        [-4.8, 3.8, 2.04],
        [-2.3, 3.8, 2.04],
        [2.3, 3.8, 2.04],
        [4.8, 3.8, 2.04],
      ] as [number, number, number][]) {
        b.box(wx, wy, wz, 0.88, 0.95, 0.16, deepBlue);
        b.box(wx, wy + 0.14, wz + 0.05, 0.48, 0.62, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // Blue iron alley balustrade & potted bougainvillea
      b.box(-1.25, 1.4, 2.6, 0.14, 0.9, 3.2, cobalt);
      b.box(1.25, 1.4, 2.6, 0.14, 0.9, 3.2, cobalt);
      b.box(-1.8, 2.2, 2.5, 0.7, 0.75, 0.7, 0xdb2777); // vibrant magenta bougainvillea
      return true;
    }

    // ==========================================
    // 🇦🇿 AZERBAIJAN (+8)
    // ==========================================
    case 'az7ateshgah': {
      // Sun-bleached Absheron limestone desert floor & paved courtyard
      b.box(0, 0, 0, 12.8, 0.5, 11.8, 0xd6c7b2);
      b.box(0, 0.5, 0, 9.6, 0.18, 8.8, 0xe7dfd3);

      const limestone = 0xe8d5b5;
      const stoneDark = 0xc2ab88;
      const fireOrange = 0xf97316;
      const fireYellow = 0xfef08a;

      // PENTAGONAL FORTRESS COURTYARD OF 24 VAULTED PILGRIM CELLS!
      // Rear & angled back walls
      b.box(0, 0.5, -4.6, 7.6, 2.4, 1.6, limestone);
      b.box(-4.6, 0.5, -1.6, 1.7, 2.4, 6.2, limestone);
      b.box(4.6, 0.5, -1.6, 1.7, 2.4, 6.2, limestone);
      b.box(-3.1, 0.5, 3.4, 3.8, 2.4, 1.6, limestone);
      b.box(3.1, 0.5, 3.4, 3.8, 2.4, 1.6, limestone);
      // Monumental crenellated portal entrance gate at front
      b.box(0, 0.5, 4.1, 3.0, 3.6, 1.7, stoneDark);
      b.box(0, 0.6, 4.15, 1.5, 2.2, 1.8, 0x3b2f2f); // deep arched gateway
      // Small vaulted pilgrim cell doors facing inward around the courtyard
      for (const cz of [-2.8, -0.8, 1.2]) {
        b.box(-3.72, 0.65, cz, 0.2, 1.35, 0.95, 0x451a03);
        b.box(3.72, 0.65, cz, 0.2, 1.35, 0.95, 0x451a03);
      }
      // Crenellations along perimeter roofline
      for (let cx = -4.6; cx <= 4.6; cx += 1.15) {
        b.box(cx, 2.9, -4.6, 0.55, 0.35, 0.45, stoneDark);
      }

      // ICONIC CENTRAL FOUR-ARCHED ETERNAL FIRE PAVILION!
      b.box(0, 0.65, -0.3, 4.2, 0.65, 4.2, stoneDark); // stepped ceremonial plinth
      b.corners(1.35, 1.3, 0.82, 2.8, 0.82, limestone); // 4 corner piers
      // Four pointed stone arches & vaulted canopy roof
      b.box(0, 4.1, -0.3, 3.8, 0.65, 3.8, limestone);
      b.box(0, 4.75, -0.3, 2.8, 0.8, 2.8, stoneDark);
      b.box(0, 5.55, -0.3, 1.65, 0.65, 1.65, limestone);

      // FIVE BLAZING SACRED ETERNAL FLAMES (central hearth + 4 rooftop corner chimneys)!
      b.box(0, 1.3, -0.3, 1.25, 0.45, 1.25, 0x292524); // central fire pit
      b.box(0, 1.75, -0.3, 0.85, 1.45, 0.85, fireOrange, { emissive: 0xea580c, emissiveIntensity: 1.2 });
      b.box(0, 2.25, -0.3, 0.45, 1.25, 0.45, fireYellow, { emissive: 0xfbbf24, emissiveIntensity: 1.5 });

      // Central summit flame & 4 rooftop chimney flames!
      b.box(0, 6.2, -0.3, 0.62, 1.25, 0.62, fireOrange, { emissive: 0xea580c, emissiveIntensity: 1.25 });
      b.box(0, 6.65, -0.3, 0.34, 1.0, 0.34, fireYellow, { emissive: 0xfbbf24, emissiveIntensity: 1.5 });
      for (const [fx, fz] of [
        [-1.45, -1.75],
        [1.45, -1.75],
        [-1.45, 1.15],
        [1.45, 1.15],
      ] as [number, number][]) {
        b.box(fx, 4.75, fz, 0.48, 0.55, 0.48, stoneDark);
        b.box(fx, 5.3, fz, 0.38, 0.85, 0.38, fireOrange, { emissive: 0xf97316, emissiveIntensity: 1.2 });
        b.box(fx, 5.65, fz, 0.2, 0.65, 0.2, fireYellow, { emissive: 0xfef08a, emissiveIntensity: 1.4 });
      }
      return true;
    }

    case 'az7lahij': {
      // Greater Caucasus mountain canyon backdrop & famous 1,000-year cobblestone lane!
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x78716c);
      b.box(0, 0.55, 0.4, 3.6, 0.14, 10.8, 0xa8a29e); // river-cobble pedestrian street
      // Steep green Caucasus gorge peaks rising behind the village
      b.box(0, 0.55, -4.4, 12.2, 5.4, 2.4, 0x3f6212);
      b.box(-2.8, 5.95, -4.6, 5.2, 2.0, 2.0, 0x4d7c0f);
      b.box(3.2, 5.95, -4.6, 4.8, 1.6, 2.0, 0x365314);

      const riverStone = 0xa8a29e;
      const darkCobble = 0x78716c;
      const oakBeam = 0x5c3a21;
      const copper = 0xd97706;
      const brightCopper = 0xf59e0b;

      // Iconic SEISMIC RIVER-STONE & HORIZONTAL TIMBER-TIE HOUSES lining both sides of the lane!
      for (const [hx, hz, hw, hh] of [
        [-3.8, -1.6, 3.6, 3.8],
        [-3.8, 2.4, 3.6, 3.2],
        [3.8, -1.6, 3.6, 3.6],
        [3.8, 2.4, 3.6, 3.3],
      ] as [number, number, number, number][]) {
        b.box(hx, 0.55, hz, hw, hh, 3.4, riverStone);
        // Horizontal anti-seismic oak beams striped through the river-stone masonry!
        for (let by = 1.4; by < hh; by += 1.05) {
          b.box(hx, by, hz, hw + 0.12, 0.18, 3.52, oakBeam);
        }
        // Carved wooden cantilevered balcony overhanging the cobblestone street
        const bx = hx < 0 ? hx + hw * 0.5 + 0.42 : hx - hw * 0.5 - 0.42;
        b.box(bx, 2.35, hz, 0.85, 0.22, 2.4, oakBeam);
        b.box(bx, 2.57, hz, 0.78, 0.65, 2.3, 0x92400e);
        // Pitched crimson-rust metal roof
        b.box(hx, 0.55 + hh, hz, hw + 0.3, 0.55, 3.7, 0x9a3412);
        b.box(hx, 1.1 + hh, hz, hw * 0.65, 0.48, 3.5, 0x7c2d12);
      }

      // GLEAMING COPPERSMITH WORKSHOPS displaying engraved trays, pitchers & glowing forge!
      b.box(-2.0, 0.65, 2.4, 0.45, 1.2, 2.2, darkCobble); // shop display counter
      for (const tz of [1.7, 2.4, 3.1]) {
        b.box(-1.95, 1.9, tz, 0.18, 0.68, 0.62, brightCopper, { emissive: 0xd97706, emissiveIntensity: 0.5 }); // gleaming copper trays!
      }
      // Tall copper samovar & charcoal forge glow on the opposite smithy!
      b.box(2.0, 0.65, 2.1, 0.55, 1.15, 0.55, copper, { emissive: 0xb45309, emissiveIntensity: 0.4 });
      b.box(2.0, 1.8, 2.1, 0.3, 0.45, 0.3, brightCopper);
      b.box(2.1, 0.7, -1.2, 0.85, 0.75, 0.95, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.1 }); // glowing coppersmith charcoal hearth!
      return true;
    }

    case 'az7shahdag': {
      // Snow-carpeted Greater Caucasus alpine valley & groomed ski piste
      b.box(0, 0, 0, 13.0, 0.55, 11.6, 0xf1f5f9);
      b.box(0, 0.52, 2.4, 11.8, 0.18, 5.2, 0xe0f2fe); // groomed snow ski slope

      const rockSlate = 0x475569;
      const rockDark = 0x334155;
      const snow = 0xf8fafc;

      // TOWERING 4,243 m MOUNT SHAHDAG ("King Mountain") flat-topped snow massif!
      b.box(0, 0.55, -2.8, 11.8, 2.4, 5.2, rockDark);
      b.box(-0.4, 2.95, -3.1, 9.8, 2.2, 4.4, rockSlate);
      b.box(-0.6, 5.15, -3.4, 7.6, 2.0, 3.6, rockDark);
      b.box(-0.6, 7.15, -3.6, 5.6, 1.4, 2.8, snow); // dramatic snow-capped King Mountain plateau crown!
      b.box(2.6, 5.15, -3.2, 3.4, 2.4, 3.0, snow); // eastern snow pinnacle
      // Glazed snow chutes streaking down the sheer mountain wall
      b.box(-2.4, 2.6, -0.5, 1.8, 4.5, 0.55, snow);
      b.box(1.4, 2.2, -0.6, 2.1, 5.2, 0.55, snow);

      // MODERN GLASS-AND-TIMBER SHAHDAG ALPINE RESORT CHALETS at the mountain foot!
      for (const [cx, cz, cw] of [
        [-3.6, 2.4, 3.4],
        [3.4, 2.8, 3.2],
      ] as [number, number, number][]) {
        b.box(cx, 0.55, cz, cw, 2.1, 2.6, 0x78350f);
        b.box(cx, 1.0, cz + 1.32, cw - 0.5, 1.15, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 }); // warm glowing alpine windows
        b.box(cx, 2.65, cz, cw + 0.45, 0.65, 3.0, 0x1e293b);
        b.box(cx, 3.3, cz, cw * 0.72, 0.45, 2.8, snow); // fresh snow on chalet roof
      }

      // HIGH-ALTITUDE SKI GONDOLA LIFT climbing up the snowy slope!
      b.box(0.0, 0.55, 3.8, 0.35, 3.4, 0.35, 0x64748b);
      b.box(0.0, 3.8, -0.2, 0.35, 3.6, 0.35, 0x64748b);
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        b.box(0.0, 3.8 + t * 3.4, 3.8 - t * 4.0, 0.14, 0.14, 0.45, 0x1e293b);
      }
      // Bright crimson-red Shahdag ski gondola cabin!
      b.box(0.0, 4.35, 1.8, 1.15, 1.05, 1.2, 0xdc2626);
      b.box(0.0, 4.6, 1.8, 1.2, 0.48, 1.26, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.85 });

      // Snow-dusted alpine evergreens
      for (const [tx, tz] of [
        [-5.4, 0.4],
        [5.4, 0.8],
        [-1.8, 4.2],
      ] as [number, number][]) {
        b.box(tx, 0.55, tz, 0.25, 0.9, 0.25, 0x5c3a21);
        b.box(tx, 1.35, tz, 1.1, 1.05, 1.1, 0x14532d);
        b.box(tx, 2.35, tz, 0.7, 0.55, 0.7, snow);
      }
      return true;
    }

    case 'az7qubaafurja': {
      // Gudiyalchay mountain river & lush Quba apple-orchard gorge floor
      b.box(0, 0, 0, 12.8, 0.5, 11.4, 0x15803d);
      b.box(0.2, 0.35, 2.2, 12.6, 0.24, 2.4, 0x0284c7, { opacity: 0.88 });

      // RIGHT SIDE: Towering 75 m AFURJA LIMESTONE CLIFF & SILVER CASCADE in Tengealti Gorge!
      b.box(3.4, 0.5, -2.2, 5.2, 7.2, 4.8, 0x78716c);
      b.box(3.6, 7.7, -2.4, 4.6, 0.75, 4.2, 0x166534); // forested gorge rim
      // Shimmering 75 m silver-white ribbon of Afurja Waterfall!
      b.box(2.6, 0.55, 0.32, 1.35, 7.1, 0.55, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45, opacity: 0.88 });
      b.box(2.6, 0.6, 0.48, 0.68, 7.0, 0.35, 0xf8fafc, { emissive: 0xe0f2fe, emissiveIntensity: 0.6, opacity: 0.94 });
      b.box(2.6, 0.55, 1.1, 2.4, 0.45, 1.3, 0xe0f2fe, { opacity: 0.85 }); // misty splash pool

      // LEFT SIDE: QUBA RED VILLAGE (Qırmızı Qəsəbə) crimson-roofed mansions & Six-Dome Synagogue!
      const redRoof = 0xb91c1c;
      const creamWall = 0xfef3c7;
      b.box(-3.2, 0.5, -1.6, 5.4, 0.9, 5.8, 0x4d7c0f); // terraced hillside

      // Historic Six-Dome Synagogue of Red Village
      b.box(-3.4, 1.4, -2.0, 3.8, 2.4, 3.2, creamWall);
      b.box(-3.4, 3.8, -2.0, 4.0, 0.45, 3.4, redRoof);
      // Iconic miniature crimson-and-silver cupolas crowning the synagogue roof!
      for (const [dx, dz] of [
        [-4.5, -2.7],
        [-3.4, -2.7],
        [-2.3, -2.7],
        [-4.5, -1.3],
        [-3.4, -1.3],
        [-2.3, -1.3],
      ] as [number, number][]) {
        b.box(dx, 4.25, dz, 0.68, 0.58, 0.68, 0xdc2626);
        b.box(dx, 4.83, dz, 0.25, 0.3, 0.25, 0xfbbf24);
      }

      // Red-roofed hillside village houses
      b.box(-4.4, 0.5, 4.0, 2.4, 1.8, 2.0, 0xf5ecd7);
      b.box(-4.4, 2.3, 4.0, 2.7, 0.65, 2.3, redRoof);
      b.box(-1.6, 0.5, 4.1, 2.2, 1.6, 1.9, 0xfde68a);
      b.box(-1.6, 2.1, 4.1, 2.5, 0.6, 2.2, 0xdc2626);

      // Arched stone Gudiyalchay footbridge linking Red Village to Quba
      b.box(-1.2, 0.85, 2.2, 1.5, 0.35, 2.8, 0xd6d3d1);
      b.box(-1.95, 1.2, 2.2, 0.14, 0.42, 2.8, 0x78716c);
      b.box(-0.45, 1.2, 2.2, 0.14, 0.42, 2.8, 0x78716c);
      return true;
    }

    case 'az7goygol': {
      // Deep emerald-sapphire earthquake-dammed LAKE GOYGOL ("Blue Lake")!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x0f766e, { opacity: 0.94 });
      b.box(0, 0.38, 1.4, 9.4, 0.22, 6.8, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.35, opacity: 0.88 });
      b.box(0.2, 0.52, 1.8, 6.4, 0.16, 4.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.4, opacity: 0.82 });

      // Lush emerald-and-amber Lesser Caucasus beech & hornbeam forested slopes ringing the lake!
      b.box(-4.8, 0.45, 0.4, 3.2, 1.4, 9.6, 0x15803d);
      b.box(4.8, 0.45, 0.4, 3.2, 1.5, 9.6, 0x166534);
      b.box(0, 0.45, -3.6, 12.4, 1.8, 3.8, 0x15803d);

      // DRAMATIC SHEARED MASSIF OF 3,066 m MOUNT KAPAZ (shattered in the 1139 CE earthquake)!
      b.box(0, 2.25, -3.8, 10.6, 2.4, 3.2, 0x57534e);
      b.box(-0.6, 4.65, -4.0, 8.2, 2.1, 2.6, 0x78716c);
      b.box(-1.2, 6.75, -4.1, 4.8, 1.5, 2.1, 0xa8a29e); // sheared flat cliff summit
      b.box(2.4, 6.75, -4.1, 2.8, 1.15, 2.0, 0xf1f5f9); // snow-flecked eastern crag

      // Massive 1139 CE earthquake rockslide boulders damming the lakeside shore
      for (const [bx, bz, bs] of [
        [-3.4, 4.2, 1.15],
        [-2.2, 4.6, 0.85],
        [3.2, 4.1, 1.05],
      ] as [number, number, number][]) {
        b.box(bx, 0.45, bz, bs, bs * 0.72, bs, 0x78716c);
      }

      // Wooden lakeside viewing pier jutting out over the mirror water
      b.box(0.0, 0.65, 4.4, 1.4, 0.22, 2.6, 0xb45309);
      b.box(-0.65, 0.87, 4.4, 0.12, 0.42, 2.6, 0x78350f);
      b.box(0.65, 0.87, 4.4, 0.12, 0.42, 2.6, 0x78350f);

      // Dense autumn-gold & emerald Caucasian beech tree canopy flanking the mirror basin
      for (const [tx, ty, tz, col] of [
        [-4.6, 1.85, -1.6, 0x16a34a],
        [-4.4, 1.85, 1.6, 0xd97706],
        [-4.8, 1.85, 3.4, 0x15803d],
        [4.6, 1.95, -1.4, 0x16a34a],
        [4.4, 1.95, 1.8, 0xea580c],
        [4.8, 1.95, 3.6, 0x15803d],
      ] as [number, number, number, number][]) {
        b.box(tx, ty, tz, 0.28, 0.9, 0.28, 0x5c3a21);
        b.box(tx, ty + 0.8, tz, 1.55, 1.15, 1.55, col);
      }
      return true;
    }

    case 'az7alinja': {
      // Sun-baked Nakhchivan Araz valley plain
      b.box(0, 0, 0, 12.8, 0.5, 11.4, 0xd6b88d);

      const cragDark = 0x78350f;
      const cragMid = 0x92400e;
      const cragLight = 0xb45309;
      const fortWall = 0xe7c89c;
      const fortDark = 0xc29b6c;

      // RAZOR-SHARP 1,810 m VOLCANIC SPIRE OF MOUNT ALINJA ("Machu Picchu of Azerbaijan")!
      b.box(0, 0.5, -0.4, 9.8, 1.6, 8.2, cragDark);
      b.box(0, 2.1, -0.5, 7.6, 1.8, 6.4, cragMid);
      b.box(0, 3.9, -0.6, 5.6, 1.9, 4.8, cragLight);
      b.box(0, 5.8, -0.7, 4.2, 1.7, 3.6, cragMid);

      // THREE CONCENTRIC TIERS OF CRENELLATED SKY FORTRESS WALLS & WATCHTOWERS!
      // Lower defensive bastion ring
      b.box(0, 3.85, 2.5, 5.4, 1.15, 0.55, fortWall);
      b.box(-2.7, 3.85, 2.5, 0.95, 1.55, 0.95, fortDark);
      b.box(2.7, 3.85, 2.5, 0.95, 1.55, 0.95, fortDark);
      // Middle terrace fortification
      b.box(0, 5.75, 1.55, 4.2, 1.15, 0.55, fortWall);
      // SUMMIT CITADEL KEEP crowning the sheer volcanic needle!
      b.box(0, 7.5, -0.7, 3.8, 1.5, 3.2, fortWall);
      for (const [tx, tz] of [
        [-1.85, 0.85],
        [1.85, 0.85],
        [-1.85, -2.25],
        [1.85, -2.25],
      ] as [number, number][]) {
        b.box(tx, 7.5, tz, 0.85, 2.1, 0.85, fortDark);
      }
      // Central royal command tower & banner
      b.box(0, 9.0, -0.7, 1.85, 1.35, 1.65, fortWall);
      b.box(0, 10.35, -0.7, 0.14, 1.1, 0.14, 0x334155);
      b.box(0.45, 11.0, -0.7, 0.78, 0.36, 0.08, 0x0ea5e9);

      // ICONIC 1,700-STEP ZIGZAGGING STONE STAIRWAY climbing up the cliffside!
      for (let s = 0; s < 8; s++) {
        const sx = s < 4 ? -1.8 + s * 1.1 : 2.2 - (s - 4) * 1.05;
        b.box(sx, 0.7 + s * 0.88, 3.8 - s * 0.42, 1.1, 0.25, 0.65, 0xf5ecd7);
      }
      return true;
    }

    case 'az7khizi': {
      // Khizi badlands steppe floor
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0xd6b88d);

      // SURREAL CANDY CANE MOUNTAINS — vivid alternating crimson, coral-pink, cream & white Cretaceous shale ribbons!
      const stripeColors = [0xdc2626, 0xf8fafc, 0xfb7185, 0xfef3c7, 0xb91c1c, 0xf8fafc, 0xf97316, 0xfef3c7];

      // Sculpted undulating left, central & right polychrome badland ridges
      const ridges: [number, number, number, number, number][] = [
        [-3.4, -1.2, 4.4, 5.2, 0],
        [0.4, -2.0, 5.2, 6.8, 2],
        [3.8, -0.8, 4.2, 4.8, 4],
        [-1.6, 2.0, 4.6, 3.4, 1],
        [2.6, 2.4, 4.0, 2.8, 5],
      ];

      for (const [rx, rz, rw, rh, phase] of ridges) {
        const layers = 8;
        for (let i = 0; i < layers; i++) {
          const frac = i / layers;
          const w = rw * (1 - frac * 0.72);
          const d = rw * 0.85 * (1 - frac * 0.68);
          const ly = 0.5 + frac * rh;
          const lh = rh / layers + 0.06;
          // Shift x slightly per layer to create swirling diagonal candy-cane waves!
          const waveShift = Math.sin(frac * Math.PI * 1.5 + phase) * 0.35;
          b.box(rx + waveShift, ly, rz, w, lh, d, stripeColors[(i + phase) % stripeColors.length]);
        }
      }

      // Winding dusty Caucasus trail & explorer overlook post
      b.box(-0.2, 0.52, 4.5, 2.2, 0.12, 2.2, 0xe7c89c);
      b.box(-0.8, 0.64, 4.6, 0.16, 0.9, 0.16, 0x78350f);
      b.box(-0.8, 1.45, 4.6, 0.75, 0.4, 0.12, 0xf8fafc);
      return true;
    }

    case 'az7lankaran': {
      // Subtropical Talysh foothills & Caspian breeze emerald tea valley
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x166534);
      // Caspian Sea edge shimmering along front-left corner
      b.box(-4.2, 0.42, 4.4, 4.4, 0.18, 2.4, 0x0284c7, { opacity: 0.85 });

      // RIGHT SIDE: Lush terraced SUBTROPICAL LANKARAN TEA PLANTATION HILLS!
      const teaLight = 0x4ade80;
      const teaMid = 0x22c55e;
      const teaDeep = 0x15803d;
      for (let t = 0; t < 5; t++) {
        const ty = 0.5 + t * 0.85;
        b.box(2.4, ty, -3.6 + t * 1.45, 7.6, 0.85, 1.5, t % 2 === 0 ? teaDeep : teaMid);
        // Sculpted manicured tea bush rows running across each terrace!
        for (let bx = -0.8; bx <= 5.4; bx += 1.05) {
          b.box(bx, ty + 0.85, -3.6 + t * 1.45, 0.78, 0.42, 0.95, teaLight);
        }
      }
      // Traditional Azerbaijani brass tea samovar monument / tasting pavilion on the hillside
      b.box(3.6, 4.75, -3.4, 2.2, 1.45, 2.0, 0xfef3c7);
      b.box(3.6, 6.2, -3.4, 2.6, 0.5, 2.4, 0xb91c1c);

      // LEFT SIDE: 18TH-CENTURY CYLINDRICAL RED-BRICK LANKARAN ROUND TOWER (Zindan / Dairəvi Qala)!
      const brick = 0xb45309;
      const brickRed = 0xc2410c;
      const brickDark = 0x9a3412;
      b.box(-3.6, 0.5, -0.6, 4.4, 0.75, 4.4, 0x78716c); // stone fortress plinth
      // Octagonal-voxelized cylindrical red-brick drum!
      b.box(-3.6, 1.25, -0.6, 3.6, 5.2, 2.6, brickRed);
      b.box(-3.6, 1.25, -0.6, 2.6, 5.2, 3.6, brick);
      // Decorative brick belt courses & narrow fortress embrasures
      b.box(-3.6, 3.8, -0.6, 3.75, 0.28, 2.75, brickDark);
      b.box(-3.6, 3.8, -0.6, 2.75, 0.28, 3.75, brickDark);
      b.box(-3.6, 2.2, 1.25, 0.78, 1.35, 0.2, 0x292524); // arched iron door
      b.box(-3.6, 4.7, 1.25, 0.52, 0.85, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Crenellated battlements & conical terracotta-tiled tower roof
      b.box(-3.6, 6.45, -0.6, 3.85, 0.55, 2.85, brickDark);
      b.box(-3.6, 6.45, -0.6, 2.85, 0.55, 3.85, brickDark);
      b.box(-3.6, 7.0, -0.6, 2.7, 0.95, 2.7, 0x991b1b);
      b.box(-3.6, 7.95, -0.6, 1.65, 0.85, 1.65, 0x991b1b);
      b.box(-3.6, 8.8, -0.6, 0.65, 0.7, 0.65, 0x7f1d1d);
      return true;
    }

    // ==========================================
    // 🇦🇲 ARMENIA (+8)
    // ==========================================
    case 'am7etchmiadzin': {
      // Sacred Vagharshapat apricot-stone cathedral courtyard
      b.box(0, 0, 0, 12.8, 0.55, 11.6, 0xe7dfd3);
      b.box(0, 0.55, 0, 10.6, 0.35, 9.6, 0xd6c7b2);

      const apricotTuff = 0xd99b66;
      const roseTuff = 0xc97b5d;
      const warmStone = 0xe8c39e;
      const darkTuff = 0x8c563c;
      const gold = 0xfbbf24;

      // CRUCIFORM 301 CE MOTHER CATHEDRAL NAVE & FOUR PROJECTING APSES!
      b.box(0, 0.9, -0.8, 6.8, 4.0, 4.2, apricotTuff);
      b.box(0, 0.9, -0.8, 4.2, 4.0, 6.8, apricotTuff);
      // Pitched stone gable roofs over the four cross arms
      b.box(0, 4.9, -0.8, 7.1, 0.75, 3.2, darkTuff);
      b.box(0, 4.9, -0.8, 3.2, 0.75, 7.1, darkTuff);
      b.box(0, 5.65, -0.8, 6.6, 0.55, 1.8, roseTuff);
      b.box(0, 5.65, -0.8, 1.8, 0.55, 6.6, roseTuff);

      // CLASSIC ARMENIAN CENTRAL POLYGONAL DRUM & CONICAL UMBRELLA DOME!
      b.box(0, 5.2, -0.8, 3.3, 2.5, 3.3, warmStone);
      // Warm arched drum windows
      b.box(0, 6.1, 0.88, 1.6, 1.0, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(0, 6.1, -2.48, 1.6, 1.0, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Conical pointed Armenian stone dome
      b.box(0, 7.7, -0.8, 3.6, 0.65, 3.6, darkTuff);
      b.box(0, 8.35, -0.8, 2.7, 0.75, 2.7, roseTuff);
      b.box(0, 9.1, -0.8, 1.8, 0.75, 1.8, darkTuff);
      b.box(0, 9.85, -0.8, 0.95, 0.7, 0.95, roseTuff);
      b.box(0, 10.55, -0.8, 0.2, 0.95, 0.2, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      b.box(0, 11.05, -0.8, 0.65, 0.16, 0.18, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });

      // ORNATE 1654 THREE-TIERED CARVED STONE WESTERN BELFRY!
      b.box(0, 0.9, 3.3, 2.5, 3.4, 2.2, warmStone);
      b.box(0, 1.0, 4.42, 1.15, 2.0, 0.2, 0x3b2314); // grand carved cathedral entrance
      b.box(0, 4.3, 3.3, 2.0, 2.1, 1.8, apricotTuff);
      b.box(0, 6.4, 3.3, 1.45, 1.25, 1.45, warmStone); // open bell rotunda
      b.box(0, 7.65, 3.3, 1.2, 0.85, 1.2, darkTuff); // pointed belfry spire
      b.box(0, 8.5, 3.3, 0.16, 0.65, 0.16, gold);

      // Miniature carved basalt khachkar cross-stones standing in the courtyard
      for (const kx of [-4.4, 4.4]) {
        b.box(kx, 0.9, 3.4, 0.75, 1.8, 0.28, roseTuff);
        b.box(kx, 1.4, 3.56, 0.18, 0.95, 0.08, warmStone);
        b.box(kx, 1.9, 3.56, 0.5, 0.18, 0.08, warmStone);
      }
      return true;
    }

    case 'am7haghpat': {
      // Dramatic emerald Debed River Canyon drop at front & monastic plateau behind!
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x14532d);
      b.box(0, 0.42, 4.2, 12.8, 0.2, 2.2, 0x0369a1, { opacity: 0.88 }); // Debed River below gorge
      // Steep rocky green Lori plateau cliff supporting Haghpat Monastery
      b.box(0, 0.5, -1.2, 12.4, 2.1, 8.4, 0x3f6212);
      b.box(0, 2.6, -1.4, 11.4, 0.55, 7.4, 0x57534e);

      const basalt = 0x57534e;
      const darkBasalt = 0x44403c;
      const mossStone = 0x6b705c;
      const lightStone = 0xa8a29e;

      // SURB NSHAN CATHEDRAL (976 CE by Architect Trdat) & vaulted medieval gavit hall!
      b.box(-1.6, 3.15, -1.6, 5.4, 3.4, 4.6, basalt);
      b.box(-1.6, 6.55, -1.6, 5.7, 0.65, 3.6, darkBasalt);
      // Iconic cylindrical basalt drum & conical mossy stone dome
      b.box(-1.6, 6.8, -1.6, 2.6, 1.9, 2.6, mossStone);
      b.box(-1.6, 8.7, -1.6, 2.8, 0.65, 2.8, darkBasalt);
      b.box(-1.6, 9.35, -1.6, 1.9, 0.7, 1.9, basalt);
      b.box(-1.6, 10.05, -1.6, 0.95, 0.65, 0.95, darkBasalt);
      b.box(-1.6, 10.7, -1.6, 0.16, 0.65, 0.16, 0xfbbf24);

      // Warm candlelit arched monastery portal
      b.box(-1.6, 3.3, 0.75, 1.35, 1.9, 0.25, 0x1c1917);
      b.box(-1.6, 3.65, 0.82, 0.7, 1.15, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });

      // FAMOUS 1245 FREESTANDING THREE-STORY HAGHPAT BELL TOWER (right flank)!
      b.box(3.4, 3.15, -0.6, 2.6, 2.8, 2.6, darkBasalt);
      b.box(3.4, 5.95, -0.6, 2.1, 2.0, 2.1, basalt);
      // Open columned top bell rotunda
      b.box(2.75, 7.95, 0.05, 0.35, 1.35, 0.35, lightStone);
      b.box(4.05, 7.95, 0.05, 0.35, 1.35, 0.35, lightStone);
      b.box(2.75, 7.95, -1.25, 0.35, 1.35, 0.35, lightStone);
      b.box(4.05, 7.95, -1.25, 0.35, 1.35, 0.35, lightStone);
      b.box(3.4, 9.3, -0.6, 2.0, 0.65, 2.0, darkBasalt);
      b.box(3.4, 9.95, -0.6, 1.2, 0.7, 1.2, basalt);
      b.box(3.4, 10.65, -0.6, 0.55, 0.55, 0.55, darkBasalt);

      // Low perimeter monastic stone rampart overlooking Debed Canyon
      b.box(0, 3.15, 2.15, 10.8, 0.75, 0.45, mossStone);
      return true;
    }

    case 'am7dilijan': {
      // Forested emerald Tavush valley floor & glassy green PARZ LAKE ("Clear Lake")!
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x15803d);
      // Right-front: Mirror-like emerald Parz Lake tarn
      b.box(2.6, 0.38, 1.6, 6.8, 0.24, 6.4, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.3, opacity: 0.9 });
      b.box(2.6, 0.5, 1.6, 4.6, 0.16, 4.2, 0x10b981, { opacity: 0.82 });
      // Wooden boat jetty & rowboat gliding across Parz Lake
      b.box(0.2, 0.65, 1.6, 2.2, 0.2, 1.0, 0x92400e);
      b.box(3.4, 0.62, 2.2, 1.45, 0.35, 0.68, 0xd97706);

      // LEFT SIDE: Historic SHARAMBEYAN STREET 19th-century Carved Wooden Balcony Mansions!
      b.box(-3.6, 0.5, -1.2, 5.2, 0.9, 8.2, 0x78716c); // cobblestone stepped hillside
      for (const [hz, wallCol, balcCol] of [
        [-3.0, 0xf5ecd7, 0x92400e],
        [1.2, 0xe7dfd3, 0x0284c7],
      ] as [number, number, number][]) {
        b.box(-3.6, 1.4, hz, 3.8, 3.2, 3.4, wallCol);
        // Intricate cantilevered carved wooden balcony facing the lake & lane!
        b.box(-1.3, 2.75, hz, 0.95, 0.24, 3.2, 0x5c3a21);
        b.box(-1.25, 2.99, hz, 0.85, 0.85, 3.1, balcCol);
        // Warm glowing artisan workshop windows
        b.box(-1.68, 3.25, hz, 0.14, 0.78, 1.6, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
        // Terracotta-tiled Dilijan overhanging roof
        b.box(-3.4, 4.6, hz, 4.8, 0.58, 3.8, 0xb45309);
        b.box(-3.4, 5.18, hz, 3.4, 0.55, 3.5, 0x9a3412);
      }

      // Dense "Little Switzerland" beech & autumn-gold forest wrapping Parz Lake!
      for (const [tx, tz, col] of [
        [0.4, -3.6, 0x16a34a],
        [2.6, -3.8, 0x22c55e],
        [4.8, -3.2, 0xd97706],
        [5.4, -0.6, 0x15803d],
        [5.2, 3.8, 0xea580c],
        [-4.8, 4.2, 0x166534],
      ] as [number, number, number][]) {
        b.box(tx, 0.5, tz, 0.3, 1.3, 0.3, 0x5c3a21);
        b.box(tx, 1.65, tz, 1.65, 1.45, 1.65, col);
        b.box(tx, 2.95, tz, 1.05, 0.85, 1.05, col);
      }
      return true;
    }

    case 'am7aragats': {
      // Armenian Highlands volcanic plateau base & alpine wildflower slopes
      b.box(0, 0, 0, 13.0, 0.55, 11.6, 0x4d7c0f);
      b.box(0, 0.55, 0, 11.4, 1.15, 10.2, 0x57534e);

      const basaltDark = 0x3f3f46;
      const basaltMid = 0x52525b;
      const scree = 0x71717a;
      const snow = 0xf8fafc;

      // MASSIVE VOLCANIC CALDERA BASE RING with sunken 400 m central glacial crater!
      b.box(0, 1.7, -2.6, 8.8, 2.2, 3.0, basaltDark); // North wall
      b.box(0, 1.7, 2.4, 8.2, 1.8, 2.6, basaltMid); // South wall
      b.box(-3.2, 1.7, -0.1, 3.0, 2.0, 5.6, basaltDark); // West wall
      b.box(3.2, 1.7, -0.1, 3.0, 2.0, 5.6, basaltMid); // East wall
      // Sunken icy snowfield inside the central volcanic crater floor!
      b.box(0, 1.65, -0.1, 4.2, 0.5, 3.6, 0xe0f2fe);

      // FOUR ICONIC SNOW-CAPPED VOLCANIC SUMMIT PEAKS (North 4,090 m, West, East, South)!
      const peaks: [number, number, number, number][] = [
        [0.0, -3.0, 3.6, 4.7], // North Peak — 4,090 m (tallest in Armenia!)
        [-3.4, -0.2, 3.1, 3.9], // West Peak — 3,995 m
        [3.4, -0.2, 3.0, 3.6], // East Peak — 3,908 m
        [-0.4, 2.4, 2.8, 3.2], // South Peak — 3,888 m
      ];
      for (const [px, pz, pw, ph] of peaks) {
        b.box(px, 3.7, pz, pw, ph * 0.45, pw * 0.9, scree);
        b.box(px, 3.7 + ph * 0.45, pz, pw * 0.68, ph * 0.35, pw * 0.65, snow);
        b.box(px, 3.7 + ph * 0.8, pz, pw * 0.36, ph * 0.25, pw * 0.36, snow);
      }

      // SAPPHIRE ALPINE LAKE KARI ("Stone Lake", 3,200 m) & Cosmic Ray Station on southern shoulder!
      b.box(3.6, 1.55, 3.8, 3.4, 0.24, 2.6, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.35, opacity: 0.92 });
      b.box(3.6, 1.72, 3.8, 2.2, 0.14, 1.6, 0x38bdf8, { opacity: 0.85 });
      // White Cosmic Ray Observatory dome beside Lake Kari
      b.box(1.5, 1.7, 4.3, 1.15, 0.85, 1.15, 0xf8fafc);
      b.box(1.5, 2.55, 4.3, 0.78, 0.45, 0.78, 0xe2e8f0);
      return true;
    }

    case 'am7amberd': {
      // Twin plunging river gorges (Arkashen & Amberd) carving a dramatic triangular lava promontory!
      b.box(0, 0, 0, 13.0, 0.45, 11.4, 0x3f6212);
      b.box(-4.6, 0.38, 0.4, 2.4, 0.2, 10.6, 0x0284c7, { opacity: 0.85 }); // Arkashen gorge river
      b.box(4.6, 0.38, 0.4, 2.4, 0.2, 10.6, 0x0284c7, { opacity: 0.85 }); // Amberd gorge river

      // Sheer 2,300 m volcanic basalt promontory rising between the twin canyons
      b.box(0, 0.45, -0.4, 8.6, 2.2, 9.6, 0x44403c);
      b.box(0, 2.65, -0.6, 7.6, 1.3, 8.4, 0x57534e);
      b.box(0, 3.95, -0.6, 7.2, 0.45, 8.0, 0x65a30d); // windswept alpine meadow crest

      const darkBasalt = 0x3f3f46;
      const warmBasalt = 0x57534e;
      const tuffAccent = 0x9a3412;

      // 7TH-CENTURY THREE-STORY AMBERD ROYAL BASALT FORTRESS KEEP (rear-left)!
      b.box(-1.2, 4.4, -2.0, 4.6, 3.6, 3.6, darkBasalt);
      b.box(-3.2, 4.4, -0.2, 1.25, 4.2, 1.25, warmBasalt); // corner semicircular bastion
      b.box(0.8, 4.4, -3.5, 1.25, 4.1, 1.25, warmBasalt);
      // Weathered crenellated upper citadel ruins
      b.box(-1.2, 8.0, -2.0, 3.4, 1.0, 2.8, warmBasalt);
      b.box(-2.4, 9.0, -2.6, 1.4, 0.75, 1.4, darkBasalt);
      // Defensive curtain wall guarding the promontory edge
      b.box(-3.2, 4.4, 1.6, 0.65, 1.5, 3.6, warmBasalt);

      // INTACT 1026 CE VAHRAMASHEN CHURCH standing proudly on the southern cliff tip!
      b.box(1.8, 4.4, 1.8, 2.6, 2.2, 2.6, warmBasalt);
      b.box(1.8, 4.4, 1.8, 3.0, 2.2, 1.5, warmBasalt);
      b.box(1.8, 4.4, 1.8, 1.5, 2.2, 3.0, warmBasalt);
      // Classic Armenian conical umbrella dome in warm volcanic stone
      b.box(1.8, 6.6, 1.8, 1.75, 1.25, 1.75, tuffAccent);
      b.box(1.8, 7.85, 1.8, 1.9, 0.55, 1.9, darkBasalt);
      b.box(1.8, 8.4, 1.8, 1.2, 0.6, 1.2, warmBasalt);
      b.box(1.8, 9.0, 1.8, 0.55, 0.55, 0.55, darkBasalt);
      b.box(1.8, 9.55, 1.8, 0.14, 0.5, 0.14, 0xfbbf24);
      return true;
    }

    case 'am7jermuk': {
      // Arpa River gorge pool & dark volcanic columnar basalt canyon walls
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x0369a1, { opacity: 0.9 });
      b.box(1.8, 0.42, 2.4, 7.6, 0.22, 4.8, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35, opacity: 0.85 });

      const basaltDark = 0x27272a;
      const basaltCol = 0x3f3f46;
      const pinkTuff = 0xe8a598;
      const roseTuff = 0xd97d70;

      // CURVED 68 m BASALT CLIFF WALLS supporting the Mermaid-Hair Waterfall (right-center)!
      b.box(1.8, 0.5, -2.6, 8.6, 7.2, 4.0, basaltDark);
      for (let bx = -1.8; bx <= 5.4; bx += 0.9) {
        b.box(bx, 0.5, -0.5, 0.62, 6.8, 0.72, basaltCol); // columnar basalt flutes!
      }
      b.box(1.8, 7.7, -2.6, 8.8, 0.55, 4.2, 0x15803d); // highland alpine meadow rim

      // ICONIC 68 m FAN-SHAPED "MERMAID'S HAIR" BRAIDED SILVER WATERFALL!
      // Narrower at the crest, fanning dramatically wider as it descends the curved basalt!
      b.box(1.8, 5.6, -0.05, 1.5, 2.1, 0.55, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.55, opacity: 0.92 });
      b.box(1.8, 3.2, 0.12, 2.9, 2.4, 0.55, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.5, opacity: 0.88 });
      b.box(1.8, 0.65, 0.32, 4.5, 2.55, 0.58, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.55, opacity: 0.9 });
      // Braided white-foam veil highlights
      for (const fx of [0.4, 1.3, 2.3, 3.2]) {
        b.box(fx, 0.8, 0.62, 0.34, 4.4, 0.2, 0xffffff, { emissive: 0xe0f2fe, emissiveIntensity: 0.6 });
      }
      b.box(1.8, 0.55, 1.25, 5.2, 0.48, 1.5, 0xf0f9ff, { opacity: 0.85 });

      // LEFT PLATEAU: ICONIC 1956 PINK-TUFF JERMUK MINERAL WATER COLONNADE GALLERY!
      b.box(-4.2, 0.5, -0.6, 4.2, 3.8, 8.6, 0x57534e);
      b.box(-4.2, 4.3, -0.6, 4.4, 0.45, 8.8, 0x65a30d);
      b.box(-4.2, 4.75, -0.6, 3.2, 0.45, 6.4, roseTuff); // colonnade podium
      // Graceful arched pink-tuff mineral gallery columns
      for (const cz of [-3.2, -1.6, 0.0, 1.6, 3.2]) {
        b.box(-3.0, 5.2, cz, 0.42, 2.2, 0.42, pinkTuff);
        b.box(-5.2, 5.2, cz, 0.42, 2.2, 0.42, pinkTuff);
      }
      b.box(-4.1, 7.4, -0.6, 3.4, 0.65, 6.8, roseTuff); // carved Neo-Armenian entablature roof
      // Warm steaming hot-spring basins inside the colonnade
      b.box(-4.1, 5.2, -0.6, 0.9, 0.55, 4.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 });
      return true;
    }

    case 'am7khndzoresk': {
      // Deep 63 m lush emerald Syunik gorge canyon floor
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x15803d);
      b.box(0, 0.42, 0, 2.4, 0.18, 11.2, 0x0284c7, { opacity: 0.85 }); // gorge stream far below

      const tuffHoney = 0xd6b88d;
      const tuffWarm = 0xc29b6c;
      const tuffDark = 0x8c6d46;

      // LEFT CLIFF (New Khndzoresk approach) & RIGHT CLIFF (OLD KHNDZORESK CARVED CAVE CITY!)
      b.box(-4.8, 0.5, 0, 3.2, 5.4, 10.6, tuffWarm);
      b.box(-4.8, 5.9, 0, 3.4, 0.5, 10.8, 0x4d7c0f);

      b.box(4.6, 0.5, 0, 3.6, 6.2, 10.8, tuffHoney);
      b.box(4.8, 6.7, 0, 3.4, 0.55, 10.8, 0x65a30d);

      // DOZENS OF STACKED MEDIEVAL ROCK-HEWN CAVE DWELLINGS punched into the honey-tuff right cliff!
      for (const [cy, cz] of [
        [1.4, -3.4],
        [1.5, -1.0],
        [1.4, 1.8],
        [1.6, 3.8],
        [3.1, -2.6],
        [3.2, -0.2],
        [3.0, 2.4],
        [4.7, -3.2],
        [4.8, 0.6],
        [4.7, 3.2],
      ] as [number, number][]) {
        b.box(2.78, cy, cz, 0.55, 1.15, 1.35, 0x292524); // dark carved cave interior
        // Occasional warm hearth glow inside historic rock-cut chambers
        if (Math.abs(cz) < 1.5) {
          b.box(2.85, cy + 0.15, cz, 0.25, 0.65, 0.72, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.55 });
        }
      }
      // Steep stone rock-carved hillside cave church on the right ridge
      b.box(4.6, 7.25, -2.2, 1.9, 1.6, 1.9, tuffDark);
      b.box(4.6, 8.85, -2.2, 1.2, 0.85, 1.2, tuffWarm);

      // ICONIC 160 m KHNDZORESK SWINGING SUSPENSION FOOTBRIDGE soaring 63 m over the gorge!
      // Twin twin-leg steel suspension towers on opposite cliffs
      for (const tx of [-3.35, 2.95]) {
        b.box(tx, 5.9, -0.85, 0.32, 2.6, 0.32, 0x475569);
        b.box(tx, 5.9, 0.85, 0.32, 2.6, 0.32, 0x475569);
        b.box(tx, 8.2, 0, 0.32, 0.28, 1.9, 0x475569);
      }
      // Gently sagging catenary walkway & sweeping suspension cables across the abyss!
      for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const bx = -3.35 + t * 6.3;
        const sag = Math.sin(t * Math.PI) * 0.85;
        const deckY = 5.8 - sag * 0.45;
        b.box(bx, deckY, 0, 0.56, 0.18, 1.35, 0xb45309); // timber-and-steel footway planks
        // Twin graceful parabolic suspension cables & vertical hanger rods
        const cableY = 8.2 - Math.sin(t * Math.PI) * 1.9;
        b.box(bx, cableY, -0.82, 0.56, 0.12, 0.12, 0x94a3b8);
        b.box(bx, cableY, 0.82, 0.56, 0.12, 0.12, 0x94a3b8);
        if (i % 2 === 1) {
          const rodH = Math.max(0.2, cableY - deckY);
          b.box(bx, deckY + 0.18, -0.82, 0.08, rodH, 0.08, 0xcbd5e1);
          b.box(bx, deckY + 0.18, 0.82, 0.08, rodH, 0.08, 0xcbd5e1);
        }
      }
      return true;
    }

    case 'am7areni1': {
      // Sun-drenched Arpa River Gorge floor & emerald Areni vineyards!
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0xd6b88d);
      b.box(0, 0.42, 4.4, 12.8, 0.2, 2.2, 0x0284c7, { opacity: 0.86 }); // Arpa River
      // Terraced Areni red-grape vineyard rows at the foot of the red cliffs
      for (const vx of [-4.4, -2.6, 2.8, 4.6]) {
        b.box(vx, 0.5, 2.4, 1.2, 0.65, 1.4, 0x15803d);
        b.box(vx, 1.15, 2.4, 0.9, 0.35, 0.9, 0x881337); // deep burgundy Areni grapes!
      }

      const redCliff = 0x9a3412;
      const crimsonRock = 0xb91c1c;
      const rustCliff = 0xc2410c;
      const terracotta = 0xd97706;

      // TOWERING FIERY-RED LIMESTONE KARST OVERHANG OF ARENI-1 CAVE!
      // Deep shadowed cavern rear wall
      b.box(0, 0.5, -3.6, 11.8, 7.0, 2.8, 0x451a03);
      // Massive left & right crimson karst rock jambs framing the yawning cave arch
      b.box(-4.5, 0.5, -1.0, 3.4, 6.4, 5.2, redCliff);
      b.box(4.5, 0.5, -1.0, 3.4, 6.4, 5.2, redCliff);
      // Sweeping stratified red-and-rust cave ceiling arch overhanging the ancient winery!
      b.box(0, 5.4, -1.2, 11.4, 1.85, 5.2, crimsonRock);
      b.box(0, 7.25, -1.5, 9.6, 1.25, 4.4, rustCliff);
      b.box(0, 8.5, -1.8, 6.8, 0.85, 3.6, terracotta);

      // WORLD'S OLDEST COMPLETE WINERY (4100 BCE) INSIDE THE CAVE CHAMBER!
      b.box(0, 0.5, -0.8, 6.2, 0.38, 4.8, 0xe7c89c); // dry clay archaeological floor
      // Shallow tilted Chalcolithic clay grape-stomping press basin!
      b.box(-0.9, 0.88, -0.6, 2.4, 0.45, 2.2, 0xb45309);
      b.box(-0.9, 1.28, -0.6, 1.9, 0.14, 1.7, 0x9f1239, { emissive: 0x881337, emissiveIntensity: 0.45 }); // crushed red grape must!

      // Buried terracotta KARAS fermentation amphorae jars lined up in the cave floor!
      for (const [kx, kz] of [
        [1.4, -1.2],
        [2.3, -0.4],
        [1.3, 0.4],
        [-2.0, 0.9],
      ] as [number, number][]) {
        b.box(kx, 0.88, kz, 0.78, 1.05, 0.78, terracotta);
        b.box(kx, 1.93, kz, 0.52, 0.25, 0.52, 0x9a3412);
        b.box(kx, 2.15, kz, 0.38, 0.08, 0.38, 0x881337); // aged dark wine inside jar
      }

      // Warm archaeological cave lighting illuminating the 6,100-year-old wine jars & wooden walkway!
      b.box(0, 0.88, 1.65, 5.6, 0.18, 0.85, 0x92400e); // visitor timber catwalk
      b.box(-2.4, 3.4, -1.6, 0.45, 0.45, 0.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      b.box(2.4, 3.4, -1.6, 0.45, 0.45, 0.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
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
