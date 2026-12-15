import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 5 — Czechia (+8), Hungary (+8), Ireland (+8), Romania (+8) = 32 models
export function buildDeepStep5EuropeVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇨🇿 CZECHIA (+8)
    // ==========================================
    case 'cz5pravcickabrana': {
      // Forested Bohemian Switzerland sandstone gorge floor
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      b.box(0, 0.65, 1.4, 11.4, 0.35, 8.6, 0x166534);
      // Towering golden-ochre Elbe sandstone cliff pillars forming Europe's largest natural arch!
      // Left cliff massif
      b.box(-4.2, 0.65, -0.6, 3.8, 4.4, 4.6, 0xb45309);
      b.box(-3.8, 5.05, -0.6, 3.2, 2.2, 3.8, 0xd97706);
      b.box(-3.2, 7.25, -0.6, 2.4, 1.0, 3.0, 0xca8a04);
      // Right cliff massif
      b.box(3.8, 0.65, -0.6, 4.2, 4.6, 4.8, 0xa16207);
      b.box(3.4, 5.25, -0.6, 3.4, 2.1, 3.9, 0xd97706);
      b.box(2.8, 7.35, -0.6, 2.6, 1.0, 3.0, 0xeab308);
      // Sweeping natural sandstone arch bridge span (26.5 m wide x 16 m high!)
      b.box(-1.6, 6.4, -0.6, 2.4, 1.65, 2.6, 0xd97706);
      b.box(1.4, 6.4, -0.6, 2.4, 1.65, 2.6, 0xd97706);
      b.box(-0.1, 7.05, -0.6, 3.4, 1.45, 2.4, 0xeab308);
      b.box(-0.1, 8.5, -0.6, 5.2, 0.45, 2.2, 0xca8a04);
      // Sparse pine tufts clinging to rocky outcrops & canyon floor
      for (const [tx, ty, tz] of [[-4.6, 5.05, 1.6], [-2.8, 1.0, 3.4], [0.2, 1.0, 3.9], [4.6, 5.25, -2.2], [-0.4, 8.95, -0.6]]) {
        b.box(tx, ty, tz, 0.95, 1.15, 0.95, 0x15803d);
        b.box(tx, ty + 1.15, tz, 0.55, 0.75, 0.55, 0x22c55e);
      }
      // Sokolí hnízdo (Falcon's Nest) 1881 timber alpine chateau tucked on right terrace!
      b.box(3.6, 1.0, 2.5, 3.0, 1.75, 2.3, 0x78350f);
      b.box(3.6, 2.75, 2.5, 3.3, 0.95, 2.6, 0x991b1b);
      b.box(3.6, 3.7, 2.5, 2.2, 0.65, 1.9, 0x7f1d1d);
      b.box(3.0, 1.65, 3.68, 0.55, 0.55, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(4.2, 1.65, 3.68, 0.55, 0.55, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Stone cliff viewpoint railing in foreground
      b.box(-1.2, 1.0, 2.8, 3.2, 0.4, 0.3, 0x94a3b8);
      return true;
    }

    case 'cz5hlubokacastle': {
      // Manicured South Bohemian English landscape park hill & Vltava bluff
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, -0.2, 11.2, 0.75, 9.6, 0x22c55e);
      // Formal parterre garden paths in front
      b.box(0, 1.4, 3.6, 6.2, 0.14, 2.0, 0xe2e8f0);
      b.box(0, 1.44, 3.6, 4.6, 0.12, 1.2, 0x16a34a);
      // Gleaming snow-white Neo-Gothic Windsor-style Hluboká Palace wings!
      const whiteStone = 0xf8fafc;
      const creamStone = 0xf1f5f9;
      const slateRoof = 0x334155;
      // Main castle quadrangle walls
      b.box(0, 1.4, -0.4, 8.2, 3.1, 5.4, whiteStone);
      b.box(0, 4.5, -0.4, 8.4, 0.45, 5.6, creamStone); // crenellated cornice
      // Crenellations along front parapet
      for (const cx of [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6]) {
        b.box(cx, 4.95, 2.25, 0.55, 0.4, 0.3, whiteStone);
      }
      // Pointed Tudor Gothic glowing lancet windows across the white facade
      for (const wx of [-3.0, -1.6, 1.6, 3.0]) {
        b.box(wx, 2.45, 2.34, 0.55, 1.35, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Central grand arched entry gatehouse
      b.box(0, 1.4, 2.45, 2.1, 3.6, 0.9, creamStone);
      b.box(0, 1.4, 2.94, 1.15, 1.75, 0.16, 0x1e293b);
      // Soaring 58 m central crenellated Windsor Watchtower!
      b.box(-0.3, 4.5, -0.6, 2.5, 5.4, 2.5, whiteStone);
      b.box(-0.3, 9.9, -0.6, 2.75, 0.5, 2.75, creamStone);
      for (const [bx, bz] of [[-1.4, 0.5], [0.8, 0.5], [-1.4, -1.7], [0.8, -1.7]]) {
        b.box(bx, 10.4, bz, 0.45, 0.5, 0.45, whiteStone);
      }
      b.box(-0.3, 10.4, -0.6, 0.16, 1.4, 0.16, 0xfacc15); // flagpole
      // Four slender pinnacled corner turrets
      for (const [tx, tz, th] of [[-4.0, 2.1, 5.2], [4.0, 2.1, 5.2], [-4.0, -2.9, 5.6], [4.0, -2.9, 5.6]]) {
        b.box(tx, 1.4, tz, 1.35, th, 1.35, whiteStone);
        b.box(tx, 1.4 + th, tz, 1.5, 0.45, 1.5, slateRoof);
        b.box(tx, 1.85 + th, tz, 0.85, 0.8, 0.85, 0x475569);
      }
      // Iconic cast-iron & glass Winter Garden conservatory on east wing
      b.box(5.0, 1.4, 0.2, 2.0, 2.1, 3.4, 0xbae6fd, { opacity: 0.78 });
      b.box(5.0, 3.5, 0.2, 1.8, 0.55, 3.2, 0x0284c7, { opacity: 0.75 });
      return true;
    }

    case 'cz5telcsquare': {
      // Medieval defensive fishpond moat along the rear edge of Telč
      b.box(0, 0, -4.4, 13.0, 0.55, 3.0, 0x0284c7);
      // Elongated cobbled Zachariáš of Hradec Renaissance square
      b.box(0, 0, 1.4, 13.0, 0.65, 8.8, 0x94a3b8);
      b.box(0, 0.65, 1.8, 11.4, 0.16, 7.2, 0xcbd5e1);
      // Continuous row of PASTEL RENAISSANCE BURGHER HOUSES with unique ornate gables & vaulted arcades!
      const houses: [number, number, number, number][] = [
        [-4.5, 0xf9a8d4, 3.8, 1.6], // rose pink
        [-2.7, 0xfde047, 4.1, 1.9], // buttercup yellow
        [-0.9, 0x6ee7b7, 3.9, 1.7], // mint green
        [0.9, 0x93c5fd, 4.2, 2.0], // sky blue
        [2.7, 0xfdba74, 3.8, 1.6], // warm peach
        [4.5, 0xfef3c7, 4.0, 1.8], // ivory sgraffito
      ];
      for (const [hx, col, h, gh] of houses) {
        // Ground-floor continuous vaulted arcade shadows
        b.box(hx, 0.81, -1.2, 1.76, 1.45, 2.8, col);
        b.box(hx, 0.81, 0.22, 1.15, 1.15, 0.2, 0x1e293b); // arched arcade opening
        // Upper burgher floor
        b.box(hx, 2.26, -1.2, 1.76, h - 1.45, 2.8, col);
        // Sculpted stepped Renaissance gable crest!
        b.box(hx, 0.81 + h, -0.35, 1.55, gh * 0.55, 0.6, col);
        b.box(hx, 0.81 + h + gh * 0.55, -0.35, 0.95, gh * 0.45, 0.55, col);
        b.box(hx, 0.81 + h + gh, -0.35, 0.35, 0.35, 0.35, 0xfacc15); // finial
        // Pitched terracotta roof behind gable
        b.box(hx, 0.81 + h, -1.5, 1.65, 1.15, 2.1, 0xb91c1c);
        // Warm illuminated townhouse windows
        b.box(hx - 0.35, 3.1, 0.22, 0.36, 0.55, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(hx + 0.35, 3.1, 0.22, 0.36, 0.55, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Tall St. James church belfry peeking behind the west gable
      b.box(-4.8, 0.81, -2.8, 1.8, 7.6, 1.8, 0xf8fafc);
      b.box(-4.8, 8.41, -2.8, 1.5, 1.2, 1.5, 0x0f766e);
      b.box(-4.8, 9.61, -2.8, 0.65, 1.3, 0.65, 0x0d9488);
      // Central Baroque Marian Column & octagonal stone fountain on the cobbled square
      b.box(-1.6, 0.81, 3.2, 1.8, 0.55, 1.8, 0xe2e8f0);
      b.box(-1.6, 1.36, 3.2, 1.2, 0.2, 1.2, 0x38bdf8);
      b.box(1.8, 0.81, 3.1, 1.6, 0.8, 1.6, 0xf5f5f4);
      b.box(1.8, 1.61, 3.1, 0.65, 2.8, 0.65, 0xfef3c7);
      b.box(1.8, 4.41, 3.1, 0.5, 0.7, 0.5, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 });
      return true;
    }

    case 'cz5olomouctrinitycolumn': {
      // Olomouc Upper Square cobbled Baroque plaza & flanking pastel townhouses
      b.box(0, 0, 0, 12.8, 0.65, 11.8, 0x64748b);
      b.box(0, 0.65, 0, 11.2, 0.2, 10.2, 0x94a3b8);
      // Background Moravian Baroque facade silhouette along rear edge
      b.box(-3.6, 0.85, -4.4, 4.2, 3.8, 1.8, 0xfde68a);
      b.box(-3.6, 4.65, -4.4, 4.4, 1.1, 2.0, 0xb91c1c);
      b.box(3.6, 0.85, -4.4, 4.2, 4.0, 1.8, 0xfecdd3);
      b.box(3.6, 4.85, -4.4, 4.4, 1.1, 2.0, 0x991b1b);
      // Iconic 35 m HOLY TRINITY BAROQUE COLUMN!
      const sandstone = 0xe7e5e4;
      const warmStone = 0xd6d3d1;
      const gold = 0xfacc15;
      // Wide stepped circular/octagonal plinth with stone balustrade & inner chapel door
      b.box(0, 0.85, 0.4, 6.2, 0.65, 6.2, warmStone);
      b.box(0, 1.5, 0.4, 5.2, 1.8, 5.2, sandstone);
      b.box(0, 1.5, 3.04, 1.0, 1.45, 0.16, 0x451a03); // tiny inner chapel portal!
      // Second sculptural terrace ringed with Baroque saint statues
      b.box(0, 3.3, 0.4, 4.0, 1.65, 4.0, warmStone);
      b.corners(2.1, 3.3, 0.45, 1.35, 0.45, 0xf5f5f4); // lower ring of saint figures
      // Third sculpted tier with gilded saint accents
      b.box(0, 4.95, 0.4, 2.8, 1.55, 2.8, sandstone);
      b.corners(1.45, 4.95, 0.4, 1.25, 0.4, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      // Soaring Baroque obelisk shaft wrapped in gilded clouds & angels
      b.box(0, 6.5, 0.4, 1.65, 2.8, 1.65, warmStone);
      b.box(0, 9.3, 0.4, 1.15, 2.6, 1.15, sandstone);
      // Gleaming GILDED COPPER HOLY TRINITY SCULPTURAL CROWN & STARBURST!
      b.box(0, 11.9, 0.4, 1.55, 1.3, 1.55, gold, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      b.box(0, 13.2, 0.4, 0.95, 1.1, 0.95, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(0, 14.3, 0.4, 0.25, 1.25, 0.25, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      b.box(0, 14.95, 0.4, 0.9, 0.22, 0.22, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      return true;
    }

    case 'cz5brnospilberkpetrov': {
      // Brno twin forested hills rising above the historic Moravian town
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x3f6212);
      // Left ridge: Špilberk Castle Hill
      b.box(-3.2, 0.65, -0.6, 5.6, 2.1, 6.6, 0x15803d);
      b.box(-3.2, 2.75, -0.6, 4.6, 1.15, 5.4, 0x166534);
      // Špilberk Baroque Bastion Fortress in warm ochre & terracotta roofs
      b.box(-3.2, 3.9, -0.6, 4.2, 1.3, 4.6, 0x78716c); // angled stone bastions
      b.box(-3.2, 5.2, -0.6, 3.5, 1.9, 3.6, 0xfef3c7); // yellow-ochre palace wings
      b.box(-3.2, 7.1, -0.6, 3.7, 0.85, 3.8, 0xb91c1c); // terracotta hipped roof
      // Špilberk central clock & lookout tower
      b.box(-3.2, 7.1, 0.9, 1.15, 2.4, 1.15, 0xfde68a);
      b.box(-3.2, 9.5, 0.9, 1.25, 0.75, 1.25, 0x0f766e);
      // Right ridge: Petrov Hill crowned by St. Peter & Paul Cathedral!
      b.box(3.3, 0.65, 0.2, 5.2, 1.85, 6.2, 0x64748b); // terraced stone bastion walls
      b.box(3.3, 2.5, 0.2, 4.4, 1.0, 5.2, 0x15803d);
      // Cathedral Gothic sandstone nave
      b.box(3.3, 3.5, -0.4, 3.2, 3.2, 4.4, 0xd6cfc2);
      b.box(3.3, 6.7, -0.4, 2.8, 1.0, 4.2, 0x334155);
      // Iconic 84 m RAZOR-SHARP TWIN NEO-GOTHIC PETROV SPIRES!
      for (const tx of [2.35, 4.25]) {
        b.box(tx, 3.5, 1.5, 1.15, 5.2, 1.15, 0xe7e5e4);
        b.box(tx, 8.7, 1.5, 0.9, 2.1, 0.9, 0x334155);
        b.box(tx, 10.8, 1.5, 0.52, 2.2, 0.52, 0x475569);
        b.box(tx, 13.0, 1.5, 0.22, 1.5, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 });
      }
      // Illuminated Gothic rose window between the spires
      b.box(3.3, 5.1, 1.86, 0.85, 0.85, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Charming Brno Old Town rooftops in the saddle between the hills
      for (const [ox, col] of [[-0.5, 0xfdba74], [0.5, 0xfef08a]]) {
        b.box(ox, 0.65, 3.6, 1.2, 1.2, 1.4, col);
        b.box(ox, 1.85, 3.6, 1.3, 0.5, 1.5, 0xb91c1c);
      }
      return true;
    }

    case 'cz5mikulovwinehills': {
      // Sun-drenched rolling Pálava green & golden vineyard valley
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4d7c0f);
      // Striped terraced Moravian grapevine rows sweeping across the foreground!
      for (const rz of [4.2, 2.8, 1.4, 0.0]) {
        b.box(0, 0.65, rz, 11.6, 0.45, 0.65, 0x65a30d);
        b.box(0, 1.1, rz, 11.2, 0.28, 0.32, 0x84cc16);
      }
      // Left: Pale Pálava limestone crag topped by Mikulov Baroque Chateau!
      b.box(-3.2, 0.65, -1.6, 5.4, 2.6, 4.8, 0xe2e8f0);
      b.box(-3.2, 3.25, -1.6, 4.6, 1.2, 4.0, 0xcbd5e1);
      // Cream-and-terracotta Baroque Chateau wings & slender clock spire
      b.box(-3.2, 4.45, -1.6, 4.4, 2.4, 3.4, 0xfef3c7);
      b.box(-3.2, 6.85, -1.6, 4.6, 0.95, 3.6, 0xb91c1c);
      b.box(-4.6, 4.45, -0.4, 1.5, 4.4, 1.5, 0xfde68a); // chateau watchtower
      b.box(-4.6, 8.85, -0.4, 1.3, 1.15, 1.3, 0x0f766e);
      b.box(-4.6, 10.0, -0.4, 0.35, 0.9, 0.35, 0xfacc15);
      for (const wx of [-4.0, -2.8, -1.7]) {
        b.box(wx, 5.4, 0.14, 0.42, 0.65, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Right: Svatý kopeček (Holy Hill) limestone ridge with white St. Sebastian Chapel & Campanile!
      b.box(3.6, 0.65, -1.4, 4.6, 2.2, 4.6, 0x65a30d);
      b.box(3.8, 2.85, -1.6, 3.6, 2.0, 3.8, 0xd6d3d1);
      b.box(3.8, 4.85, -1.6, 3.0, 0.7, 3.0, 0x4d7c0f);
      // White pilgrimage chapel + red dome + freestanding bell tower
      b.box(3.2, 5.55, -1.6, 1.65, 1.6, 1.65, 0xf8fafc);
      b.box(3.2, 7.15, -1.6, 1.35, 0.85, 1.35, 0xb91c1c);
      b.box(3.2, 8.0, -1.6, 0.3, 0.7, 0.3, 0xfacc15);
      b.box(4.8, 5.55, -1.6, 0.95, 2.6, 0.95, 0xf8fafc); // white bell tower
      b.box(4.8, 8.15, -1.6, 1.05, 0.65, 1.05, 0x991b1b);
      return true;
    }

    case 'cz5adrspachrockcity': {
      // Crystal-clear turquoise flooded quarry lake in the foreground!
      b.box(0, 0, 2.2, 13.0, 0.6, 7.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.32 });
      b.box(0, 0.56, 2.8, 10.6, 0.1, 5.4, 0x22d3ee, { opacity: 0.75 });
      // Mossy pine-covered sandstone canyon base behind the lake
      b.box(0, 0, -2.6, 13.0, 1.4, 5.8, 0x14532d);
      // Wooden rowboat drifting on the emerald quarry lake
      b.box(1.4, 0.62, 3.4, 1.6, 0.35, 0.75, 0x92400e);
      // Towering needle-thin sculpted SANDSTONE ROCK CITY SPIRES!
      // 1) "The Lovers" (Milenci — 81 m twin kissing monoliths!)
      b.box(-2.4, 1.4, -2.2, 1.75, 8.8, 1.75, 0xb45309);
      b.box(-1.6, 7.2, -2.2, 1.2, 2.4, 1.5, 0xd97706); // leaning embrace
      b.box(-0.7, 1.4, -2.2, 1.65, 8.2, 1.65, 0xca8a04);
      // 2) "The Sugar Loaf" (Homole cukru — iconic inverted balancing cone!)
      b.box(2.6, 1.4, -1.4, 0.95, 2.2, 0.95, 0x92400e); // narrow stem
      b.box(2.6, 3.6, -1.4, 1.85, 2.4, 1.85, 0xd97706);
      b.box(2.6, 6.0, -1.4, 2.55, 2.1, 2.55, 0xeab308); // wide overhanging cap!
      // 3) Flanking sheer vertical rock canyon pillars & Gothic stone gate
      b.box(-4.8, 1.4, -0.4, 2.1, 6.6, 2.4, 0x78716c);
      b.box(-4.8, 8.0, -0.4, 1.6, 1.8, 1.8, 0xb45309);
      b.box(4.8, 1.4, -2.6, 2.2, 7.4, 2.6, 0xa16207);
      // Gothic Rock Gate wedged between boulders on the left trail
      b.box(-3.6, 1.4, 1.4, 1.8, 2.5, 1.2, 0x92400e);
      b.box(-3.6, 1.4, 1.4, 0.85, 1.7, 1.3, 0x1e293b);
      // Emerald spruce trees tucked between chasms
      for (const [px, pz] of [[-4.8, 2.4], [-0.4, 0.2], [4.5, 1.2], [0.6, -3.6]]) {
        b.box(px, 1.2, pz, 1.0, 1.4, 1.0, 0x15803d);
        b.box(px, 2.6, pz, 0.6, 0.9, 0.6, 0x22c55e);
      }
      return true;
    }

    case 'cz5lednicevaltice': {
      // Tranquil willow-lined Dyje park lagoon & emerald lawn
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(-2.8, 0.55, 0.6, 7.0, 0.55, 8.6, 0x16a34a); // chateau park bank
      b.box(3.8, 0.55, -2.0, 4.4, 0.6, 4.8, 0x15803d); // minaret island
      // Cream-stone English Neo-Gothic LEDNICE CHATEAU on the left bank!
      b.box(-3.0, 1.1, 0.2, 5.4, 2.8, 3.8, 0xfef3c7);
      b.box(-3.0, 3.9, 0.2, 5.6, 0.45, 4.0, 0xfde68a); // Gothic battlements
      for (const tx of [-5.2, -3.0, -0.8]) {
        b.box(tx, 1.1, 2.05, 0.95, 4.2, 0.95, 0xfef9c3);
        b.box(tx, 5.3, 2.05, 0.55, 0.8, 0.55, 0xfacc15);
      }
      // Illuminated arched windows & glass Palm House conservatory wing
      for (const wx of [-4.1, -1.9]) {
        b.box(wx, 2.1, 2.14, 0.7, 1.1, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      b.box(-3.2, 1.1, -2.6, 4.4, 1.65, 1.6, 0xbae6fd, { opacity: 0.78 }); // cast-iron palm conservatory
      // Iconic 62 m MOORISH PARK MINARET soaring across the water on the right island!
      // Square Moorish arcade pavilion base
      b.box(3.8, 1.15, -2.0, 3.2, 2.2, 3.2, 0xfef3c7);
      b.box(3.8, 1.15, -0.36, 1.6, 1.4, 0.16, 0x1e293b); // horseshoe arch shadow
      // Tall cylindrical/octagonal minaret shaft with twin cantilevered balconies!
      b.box(3.8, 3.35, -2.0, 1.65, 3.4, 1.65, 0xfde68a);
      b.box(3.8, 6.75, -2.0, 2.25, 0.45, 2.25, 0xd97706); // first observation gallery
      b.box(3.8, 7.2, -2.0, 1.35, 2.8, 1.35, 0xfef3c7);
      b.box(3.8, 10.0, -2.0, 1.9, 0.4, 1.9, 0xd97706); // second gallery
      b.box(3.8, 10.4, -2.0, 1.0, 1.6, 1.0, 0x0f766e); // copper cupola
      b.box(3.8, 12.0, -2.0, 0.25, 1.2, 0.25, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      // Graceful park bridge & weeping willows
      b.box(0.8, 0.7, 1.6, 2.2, 0.3, 1.0, 0xe2e8f0);
      for (const [wx, wz] of [[1.8, -3.4], [-5.2, 3.6], [4.6, 3.2]]) {
        b.box(wx, 0.85, wz, 1.1, 1.35, 1.1, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇭🇺 HUNGARY (+8)
    // ==========================================
    case 'hu5esztergombasilica': {
      // Sweeping sapphire Danube Bend curving across the foreground
      b.box(0, 0, 2.4, 13.0, 0.55, 6.8, 0x0369a1);
      b.box(0, 0.52, 3.2, 11.4, 0.08, 4.6, 0x38bdf8, { opacity: 0.7 });
      // Steep Castle Hill fortified limestone bluff rising above the Danube
      b.box(0, 0.55, -1.6, 11.6, 2.4, 6.8, 0x78716c);
      b.box(0, 2.95, -1.6, 10.6, 0.9, 5.8, 0x15803d);
      // Monumental Neoclassical ESZTERGOM BASILICA (100 m tall!)
      const limestone = 0xf5f5f4;
      const cream = 0xe7e5e4;
      const copper = 0x0f766e;
      const darkCopper = 0x115e59;
      // Main cathedral nave & flanking twin bell towers
      b.box(0, 3.85, -1.6, 8.4, 3.0, 4.8, cream);
      for (const bx of [-3.7, 3.7]) {
        b.box(bx, 6.85, -1.6, 1.6, 2.2, 1.6, limestone);
        b.box(bx, 9.05, -1.6, 1.35, 0.9, 1.35, copper);
      }
      // Grand 8-column Corinthian front portico & pediment facing the Danube!
      b.box(0, 3.85, 1.1, 4.6, 0.45, 1.3, limestone);
      for (const cx of [-1.8, -1.08, -0.36, 0.36, 1.08, 1.8]) {
        b.box(cx, 4.3, 1.45, 0.32, 2.55, 0.32, limestone);
      }
      b.box(0, 6.85, 1.15, 4.8, 0.65, 1.3, cream);
      b.box(0, 7.5, 1.15, 3.2, 0.65, 1.1, limestone); // triangular pediment
      // Colossal circular colonnaded drum & giant patinated green-copper DOME!
      b.box(0, 6.85, -1.6, 4.8, 2.3, 4.8, limestone);
      // Vertical drum ribs / Corinthian colonnade shadows
      for (const rx of [-1.8, -0.9, 0, 0.9, 1.8]) {
        b.box(rx, 7.1, 0.82, 0.3, 1.8, 0.14, 0x94a3b8);
      }
      b.box(0, 9.15, -1.6, 4.6, 1.45, 4.6, copper);
      b.box(0, 10.6, -1.6, 3.4, 1.15, 3.4, darkCopper);
      b.box(0, 11.75, -1.6, 1.9, 0.85, 1.9, copper);
      // Lantern & golden cross at 100 m summit!
      b.box(0, 12.6, -1.6, 0.95, 1.1, 0.95, limestone);
      b.box(0, 13.7, -1.6, 0.24, 1.25, 0.24, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      b.box(0, 14.35, -1.6, 0.85, 0.22, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      return true;
    }

    case 'hu5szentendrebaroque': {
      // Danube waterfront edge & winding cobbled Szentendre Main Square (Fő tér)
      b.box(0, 0, 4.4, 13.0, 0.5, 3.0, 0x0284c7);
      b.box(0, 0, -1.2, 13.0, 0.75, 8.6, 0x94a3b8);
      b.box(0, 0.75, 0.6, 11.2, 0.18, 5.4, 0xcbd5e1);
      // Colorful Mediterranean-hued Hungarian Baroque artists' townhouses stepping up the hillside!
      const houses: [number, number, number, number][] = [
        [-4.2, -1.4, 0xf59e0b, 3.2], // sunlit ochre
        [-2.0, -1.9, 0xfb7185, 3.6], // coral rose
        [0.4, -2.2, 0xfef08a, 3.3], // canary yellow
        [3.6, -1.6, 0xfdba74, 3.5], // apricot terracotta
      ];
      for (const [hx, hz, col, h] of houses) {
        b.box(hx, 0.93, hz, 2.2, h, 2.6, col);
        b.box(hx, 0.93 + h, hz, 2.4, 0.95, 2.8, 0xb91c1c); // terracotta pitched roof
        b.box(hx, 1.88 + h, hz, 1.5, 0.6, 2.2, 0x991b1b);
        b.box(hx - 0.45, 2.3, hz + 1.32, 0.45, 0.65, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(hx + 0.45, 2.3, hz + 1.32, 0.45, 0.65, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Graceful Serbian Orthodox BLAGOVEŠTENSKA ROCOCO CHURCH & COPPER ONION SPIRE!
      b.box(1.9, 0.93, -2.4, 2.3, 4.4, 2.4, 0xfef3c7);
      b.box(1.9, 5.33, -2.4, 1.45, 2.8, 1.45, 0xfde68a); // belfry tower
      b.box(1.9, 8.13, -2.4, 1.65, 0.95, 1.65, 0x0f766e); // bulbous verdigris Baroque cupola!
      b.box(1.9, 9.08, -2.4, 0.95, 1.15, 0.95, 0x0d9488);
      b.box(1.9, 10.23, -2.4, 0.22, 1.15, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      // Iconic colorful overhead artists' umbrella canopy strung across the cobbled lane!
      const umbrellas: [number, number][] = [[-2.6, 0xef4444], [-1.4, 0xfacc15], [-0.2, 0x22c55e], [1.0, 0x3b82f6], [2.2, 0xec4899]];
      for (const [ux, ucol] of umbrellas) {
        b.box(ux, 3.65, 1.2, 0.85, 0.28, 0.85, ucol);
      }
      // Ornate wrought-iron Merchants' Memorial Cross centerpiece in Fő tér
      b.box(-0.6, 0.93, 2.1, 1.15, 0.95, 1.15, 0xd6d3d1);
      b.box(-0.6, 1.88, 2.1, 0.22, 2.2, 0.22, 0x1e293b);
      b.box(-0.6, 3.35, 2.1, 0.9, 0.2, 0.2, 0xfacc15);
      return true;
    }

    case 'hu5pecsmosquechurch': {
      // Sloping limestone Széchenyi Square in sunlit southern Hungary
      b.box(0, 0, 0, 12.8, 0.65, 11.8, 0x94a3b8);
      b.box(0, 0.65, -0.4, 11.4, 0.45, 9.8, 0xe2e8f0);
      b.box(0, 1.1, -1.2, 9.8, 0.55, 7.6, 0xcbd5e1);
      // Warm cream-stone cubic body of the MOSQUE OF PASHA QASIM (Belvárosi templom)!
      const stone = 0xfef3c7;
      const trim = 0xd6d3d1;
      const copper = 0x10b981;
      const darkCopper = 0x047857;
      b.box(0, 1.65, -0.8, 6.6, 4.4, 6.2, stone);
      b.box(0, 6.05, -0.8, 6.85, 0.4, 6.45, trim);
      // Iconic double tiers of pointed Ottoman ogee-arched windows glowing warmly!
      for (const wx of [-2.0, 0.0, 2.0]) {
        b.box(wx, 2.5, 2.34, 0.72, 1.2, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        b.box(wx, 4.35, 2.34, 0.62, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // Side ogee windows
      for (const wz of [-2.2, -0.8, 0.6]) {
        b.box(3.34, 3.6, wz, 0.14, 1.25, 0.65, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(-3.34, 3.6, wz, 0.14, 1.25, 0.65, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Octagonal limestone transitional drum with corner buttresses
      b.box(0, 6.45, -0.8, 5.2, 1.55, 5.2, trim);
      // Giant gleaming VERDIGRIS GREEN OTTOMAN DOME!
      b.box(0, 8.0, -0.8, 4.8, 1.45, 4.8, copper);
      b.box(0, 9.45, -0.8, 3.6, 1.15, 3.6, darkCopper);
      b.box(0, 10.6, -0.8, 2.1, 0.85, 2.1, copper);
      // Famous merged CRESCENT & CHRISTIAN CROSS golden finial atop the dome!
      b.box(0, 11.45, -0.8, 0.24, 1.75, 0.24, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.8 });
      b.box(0, 11.95, -0.8, 0.95, 0.22, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.8 }); // crescent base
      b.box(0, 12.75, -0.8, 0.72, 0.2, 0.2, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.8 }); // cross bar
      // Baroque Holy Trinity statue & Zsolnay turquoise fountain on the sunny front plaza
      b.box(-3.6, 1.1, 3.6, 1.2, 2.4, 1.2, 0xf5f5f4);
      b.box(-3.6, 3.5, 3.6, 0.45, 0.65, 0.45, 0xfacc15);
      b.box(3.4, 1.1, 3.6, 1.8, 0.7, 1.8, 0x059669);
      b.box(3.4, 1.8, 3.6, 1.0, 0.45, 1.0, 0x38bdf8);
      return true;
    }

    case 'hu5tokajwinehills': {
      // Confluence of the Bodrog and Tisza rivers shimmering in the valley foreground
      b.box(0, 0, 3.4, 13.0, 0.55, 5.0, 0x0284c7);
      b.box(-2.0, 0.52, 3.8, 9.2, 0.08, 3.2, 0x38bdf8, { opacity: 0.72 });
      // Extinct volcanic cone of MOUNT KOPASZ rising in stepped autumn-gold terraced vineyards!
      b.box(0, 0.55, -1.6, 12.2, 1.8, 6.8, 0x4d7c0f);
      b.box(-0.4, 2.35, -2.0, 10.2, 1.65, 5.6, 0xca8a04);
      b.box(-0.6, 4.0, -2.4, 8.0, 1.65, 4.6, 0x65a30d);
      b.box(-0.8, 5.65, -2.8, 5.6, 1.55, 3.6, 0xeab308);
      b.box(-0.8, 7.2, -3.0, 3.2, 1.25, 2.6, 0x84cc16);
      // Golden autumn Furmint vine rows striping the terraced hillsides
      for (const [vy, vz, vw, vcol] of [
        [2.35, 1.2, 10.8, 0xfacc15],
        [4.0, 0.3, 8.8, 0xf59e0b],
        [5.65, -0.5, 6.6, 0xfde047],
      ]) {
        b.box(-0.4, vy, vz, vw, 0.35, 0.55, vcol);
      }
      // Iconic whitewashed vaulted Tokaj RHYOLITE WINE CELLARS (pincék) carved into the hillside!
      for (const [cx, cz] of [[-3.4, 1.6], [0.2, 1.4], [3.6, 1.5]]) {
        b.box(cx, 0.55, cz, 2.1, 1.75, 1.8, 0xf8fafc);
        b.box(cx, 2.3, cz, 2.25, 0.75, 1.95, 0xb91c1c);
        b.box(cx, 0.55, cz + 0.94, 0.9, 1.15, 0.14, 0x451a03); // dark timber cellar gate
      }
      // Giant golden Tokaji Aszú oak wine barrel & autumn sun-kissed press house on right slope
      b.box(4.2, 2.35, -0.4, 1.65, 1.4, 1.4, 0x92400e);
      b.box(4.2, 2.6, -0.4, 1.72, 0.18, 1.48, 0xfacc15);
      b.box(4.2, 3.25, -0.4, 1.72, 0.18, 1.48, 0xfacc15);
      return true;
    }

    case 'hu5hortobagynineholebridge': {
      // Boundless golden-green Great Hungarian Plain (Puszta) & tranquil Hortobágy River!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x65a30d);
      // Wide calm reflective Hortobágy River flowing horizontally under the bridge
      b.box(0, 0.52, 0.0, 13.0, 0.12, 4.6, 0x0284c7);
      b.box(0, 0.62, 0.4, 12.2, 0.06, 3.4, 0x38bdf8, { opacity: 0.7 });
      // Iconic 167 m NINE-HOLE STONE BRIDGE (Kilenclyukú híd) spanning across the river!
      const bridgeWhite = 0xf5f5f4;
      const bridgeStone = 0xd6d3d1;
      // Gently arched whitewashed masonry roadway deck
      b.box(0, 2.35, 0.0, 11.4, 0.65, 2.0, bridgeWhite);
      b.box(0, 2.75, 0.0, 6.4, 0.35, 2.0, bridgeWhite); // slight crown at center
      b.box(0, 3.0, 0.9, 11.4, 0.42, 0.22, bridgeStone); // front stone parapet
      b.box(0, 3.0, -0.9, 11.4, 0.42, 0.22, bridgeStone); // rear stone parapet
      // Ten limestone masonry piers creating the famous NINE SEMICIRCULAR ARCH OPENINGS!
      for (let i = 0; i < 10; i++) {
        const px = -5.4 + i * 1.2;
        const archLift = i >= 3 && i <= 6 ? 0.3 : 0;
        b.box(px, 0.55, 0.0, 0.46, 1.85 + archLift, 2.15, bridgeStone);
      }
      // Widened stone approach embankments at both ends
      b.box(-5.9, 0.55, 0.0, 1.2, 2.1, 2.8, bridgeStone);
      b.box(5.9, 0.55, 0.0, 1.2, 2.1, 2.8, bridgeStone);
      // Iconic Hungarian Puszta SWEEP-POLE WELL (Gémeskút) on the far bank!
      b.box(4.2, 0.55, -3.6, 1.2, 0.75, 1.2, 0x78350f); // wooden well box
      b.box(3.4, 0.55, -3.6, 0.3, 3.6, 0.3, 0x92400e); // vertical Y-post
      b.box(2.8, 3.9, -3.6, 3.4, 0.22, 0.22, 0x78350f); // long tilted counterweighted balance beam!
      b.box(4.2, 1.9, -3.6, 0.14, 2.0, 0.14, 0x451a03); // hanging bucket pole
      // Traditional thatched Hortobágy Csárda inn on left steppe bank
      b.box(-4.2, 0.55, -3.8, 2.8, 1.45, 2.0, 0xf8fafc);
      b.box(-4.2, 2.0, -3.8, 3.0, 0.95, 2.2, 0xa16207); // golden reed thatch roof
      // Grazing pale Hungarian Grey cattle dots on the front meadow
      for (const [cx, cz] of [[-3.2, 3.9], [-1.8, 4.3], [2.4, 4.0]]) {
        b.box(cx, 0.55, cz, 0.75, 0.5, 0.4, 0xe2e8f0);
      }
      return true;
    }

    case 'hu5hollokovillage': {
      // Wooded Cserhát valley floor & rising volcanic basalt castle ridge
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x3f6212);
      // Winding cobbled village street in the foreground valley
      b.box(-0.6, 0.65, 2.2, 10.6, 0.16, 2.2, 0x94a3b8);
      // Living UNESCO Palóc whitewashed folk cottages with dark carved timber porches & hipped shingle roofs!
      const cottages: [number, number, number][] = [
        [-4.2, 0.2, 2.0],
        [-1.8, 0.2, 2.0],
        [0.6, 0.4, 2.0],
        [-3.4, 4.0, 2.0],
        [-0.8, 4.0, 2.0],
      ];
      for (const [cx, cz, cw] of cottages) {
        b.box(cx, 0.65, cz, cw, 1.45, 1.75, 0xf8fafc); // whitewashed adobe walls
        b.box(cx, 0.65, cz + 0.92, cw * 0.92, 1.3, 0.22, 0x78350f); // carved dark timber veranda
        b.box(cx, 2.1, cz, cw + 0.3, 0.85, 2.05, 0x991b1b); // steeped shingle hipped roof
        b.box(cx, 2.95, cz, cw - 0.5, 0.45, 1.35, 0x7f1d1d);
      }
      // Beloved Hollókő wooden-shingled ST. MARTIN CHURCH with slender dark timber spire!
      b.box(2.4, 0.65, 2.6, 1.85, 2.1, 2.6, 0xf8fafc);
      b.box(2.4, 2.75, 2.6, 2.0, 0.9, 2.75, 0x451a03); // dark timber shingles
      b.box(2.4, 3.65, 3.2, 0.95, 2.1, 0.95, 0x78350f);
      b.box(2.4, 5.75, 3.2, 0.55, 1.4, 0.55, 0x451a03);
      b.box(2.4, 7.15, 3.2, 0.18, 0.7, 0.18, 0xfacc15);
      // Craggy basalt mountain ridge rising behind the village crowned by 13th-c. HOLLÓKŐ CASTLE!
      b.box(2.4, 0.65, -3.2, 6.8, 3.1, 4.4, 0x15803d);
      b.box(2.8, 3.75, -3.4, 5.2, 1.6, 3.4, 0x64748b); // volcanic stone bluff
      b.box(2.8, 5.35, -3.4, 4.2, 1.8, 2.6, 0x94a3b8); // medieval outer fortress walls
      b.box(3.4, 5.35, -3.5, 1.8, 4.4, 1.8, 0xcbd5e1); // pentagonal Raven Stone central keep!
      b.box(3.4, 9.75, -3.5, 1.95, 0.4, 1.95, 0x475569);
      return true;
    }

    case 'hu5aggtelekbaradlacaves': {
      // Subterranean emerald-turquoise karst stream winding through Baradla Cavern!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x1e293b);
      b.box(0.4, 0.5, 1.8, 9.6, 0.14, 5.4, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.45 });
      // Cutaway dark Triassic limestone cavern walls & vaulted ceiling arch
      b.box(-5.2, 0.55, -0.8, 2.4, 8.2, 9.6, 0x334155);
      b.box(5.2, 0.55, -0.8, 2.4, 8.2, 9.6, 0x334155);
      b.box(0, 0.55, -4.6, 12.6, 8.2, 2.2, 0x1e293b);
      b.box(0, 8.5, -1.0, 12.6, 1.4, 9.2, 0x475569); // cavern ceiling slab
      // Lush forested Aggtelek karst hilltop grass on the ceiling exterior!
      b.box(0, 9.9, -1.0, 12.4, 0.55, 9.0, 0x15803d);
      for (const [tx, tz] of [[-3.6, -2.0], [0.4, -2.4], [3.8, -1.8]]) {
        b.box(tx, 10.45, tz, 1.1, 1.2, 1.1, 0x16a34a);
      }
      // Illuminated Concert Hall walkway & golden spotlight plinths
      b.box(-2.2, 0.55, 2.4, 3.6, 0.5, 1.6, 0x64748b);
      // Iconic 19 m "OBSERVATORY" RIBBED STALAGMITE COLUMN rising center-left!
      b.box(-0.8, 0.55, -1.4, 2.2, 2.2, 2.2, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.35 });
      b.box(-0.8, 2.75, -1.4, 1.65, 2.5, 1.65, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(-0.8, 5.25, -1.4, 1.15, 2.6, 1.15, 0xfde047, { emissive: 0xeab308, emissiveIntensity: 0.5 });
      // Glowing amber dripstone STALACTITES hanging down from the limestone vault!
      const stalactites: [number, number, number][] = [
        [-3.2, -1.2, 2.8],
        [-2.0, 1.0, 2.2],
        [0.8, -2.4, 3.2],
        [1.8, 0.4, 2.6],
        [3.1, -1.4, 3.0],
        [3.2, 1.6, 2.1],
      ];
      for (const [sx, sz, sh] of stalactites) {
        b.box(sx, 8.5 - sh * 0.55, sz, 0.72, sh * 0.55, 0.72, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
        b.box(sx, 8.5 - sh, sz, 0.36, sh * 0.45, 0.36, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Glowing amber stalagmite spires rising beside the subterranean stream
      for (const [gx, gz, gh] of [[2.2, -1.2, 3.4], [3.3, 1.4, 2.2], [-3.2, -1.4, 2.6]]) {
        b.box(gx, 0.55, gz, 0.85, gh, 0.85, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.4 });
        b.box(gx, 0.55 + gh, gz, 0.45, 0.75, 0.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      return true;
    }

    case 'hu5gyorbaroqueconfluence': {
      // Three-river confluence (Mosoni-Danube & Rába) wrapping the Baroque peninsula!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 3.4, 11.8, 0.08, 3.6, 0x38bdf8, { opacity: 0.72 });
      // Stone quay embankments & landscaped Városház tér plaza
      b.box(0, 0.55, -1.2, 11.2, 0.85, 7.6, 0x94a3b8);
      b.box(0, 1.4, 1.8, 8.6, 0.18, 2.0, 0x16a34a); // green boulevard strip
      // Palatial Neo-Baroque GYŐR TOWN HALL (Városháza) with soaring 59 m clock tower!
      const cream = 0xfef3c7;
      const ochre = 0xfde68a;
      const copper = 0x0f766e;
      // Wide U-shaped Neo-Baroque palace facade
      b.box(0, 1.4, -1.6, 9.2, 3.2, 3.4, cream);
      b.box(0, 4.6, -1.6, 9.4, 0.95, 3.6, 0x334155); // mansard slate roof
      // Flanking pavilions with bulbous green-copper Baroque cupolas
      for (const px of [-4.0, 4.0]) {
        b.box(px, 1.4, -1.2, 2.1, 3.8, 3.8, ochre);
        b.box(px, 5.2, -1.2, 2.0, 1.15, 2.0, copper);
        b.box(px, 6.35, -1.2, 1.1, 0.9, 1.1, 0x0d9488);
        b.box(px, 7.25, -1.2, 0.25, 0.8, 0.25, 0xfacc15);
      }
      // Illuminated Neo-Baroque arched windows along the grand facade
      for (const wx of [-2.4, -1.2, 1.2, 2.4]) {
        b.box(wx, 2.75, 0.14, 0.55, 1.1, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Soaring 59 m Central Neo-Baroque CLOCK TOWER!
      b.box(0, 1.4, -1.4, 2.3, 6.6, 2.3, cream);
      b.box(0, 6.35, -0.22, 1.05, 1.05, 0.16, 0xf8fafc); // clock face
      b.box(0, 6.55, -0.1, 0.55, 0.55, 0.1, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      b.box(0, 8.0, -1.4, 2.5, 0.45, 2.5, ochre); // balcony gallery
      b.box(0, 8.45, -1.4, 1.75, 1.5, 1.75, copper); // Baroque onion lantern dome
      b.box(0, 9.95, -1.4, 1.0, 1.45, 1.0, 0x0d9488);
      b.box(0, 11.4, -1.4, 0.25, 1.35, 0.25, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      // Graceful steel arch bridge crossing the Rába river confluence in front
      b.box(3.8, 0.85, 3.8, 3.6, 0.35, 1.0, 0xe2e8f0);
      b.box(3.8, 1.2, 3.8, 2.4, 0.65, 0.16, 0x94a3b8);
      return true;
    }

    // ==========================================
    // 🇮🇪 IRELAND (+8)
    // ==========================================
    case 'ie5trinitycollegelongroom': {
      // Cutaway architectural diorama of TRINITY COLLEGE'S 65 m LONG ROOM LIBRARY!
      // Dark polished Georgian oak floor & stone colonnade base
      b.box(0, 0, 0, 12.6, 0.7, 11.4, 0x451a03);
      b.box(0, 0.7, 0, 5.2, 0.12, 10.6, 0x78350f); // central oak promenade aisle
      // Double-tiered dark oak book alcoves lining BOTH sides of the Long Room!
      const bookColors = [0x991b1b, 0x1e3a8a, 0x166534, 0xb45309, 0x7c2d12, 0x4c1d95];
      for (const side of [-1, 1]) {
        const bx = side * 4.4;
        // Outer Georgian stone library wall
        b.box(side * 5.6, 0.7, -0.2, 0.9, 6.2, 10.6, 0xd6cfc2);
        // Five perpendicular timber bookcase bays on each side
        for (let i = 0; i < 5; i++) {
          const bz = -4.0 + i * 2.0;
          b.box(bx, 0.7, bz, 2.2, 5.6, 0.48, 0x451a03); // dark oak shelf divider
          // Colorful antique leather-bound book rows tucked between bays!
          b.box(bx, 1.2, bz + 0.3, 1.9, 1.9, 0.16, bookColors[i % bookColors.length]);
          b.box(bx, 3.8, bz + 0.3, 1.9, 1.8, 0.16, bookColors[(i + 2) % bookColors.length]);
        }
        // Upper gallery walkway balustrade running the length of the hall
        b.box(side * 3.1, 3.35, -0.2, 0.35, 0.75, 10.2, 0x78350f);
        // Iconic row of WHITE MARBLE SCHOLAR BUSTS (Swift, Burke, Shakespeare) on pedestals!
        for (const mz of [-3.0, -1.0, 1.0, 3.0]) {
          b.box(side * 2.5, 0.7, mz, 0.55, 1.25, 0.55, 0x78350f);
          b.box(side * 2.5, 1.95, mz, 0.45, 0.6, 0.45, 0xf8fafc); // marble bust
        }
      }
      // Soaring 1860 DARK OAK BARREL-VAULTED CEILING arching overhead (cutaway front for visibility)!
      b.box(-4.6, 6.9, -1.2, 2.6, 1.2, 8.6, 0x78350f);
      b.box(4.6, 6.9, -1.2, 2.6, 1.2, 8.6, 0x78350f);
      b.box(-2.8, 8.1, -1.2, 2.8, 1.0, 8.6, 0x92400e);
      b.box(2.8, 8.1, -1.2, 2.8, 1.0, 8.6, 0x92400e);
      b.box(0, 8.9, -1.2, 4.4, 0.85, 8.6, 0x78350f);
      // Warm arched library clerestory back window glowing softly
      b.box(0, 1.4, -5.2, 3.2, 5.2, 0.3, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Centerpiece illuminated glass display case holding the BOOK OF KELLS & BRIAN BORU HARP!
      b.box(0, 0.82, 2.2, 1.8, 0.95, 1.4, 0x1e293b);
      b.box(0, 1.77, 2.2, 1.35, 0.22, 0.9, 0xfef08a, { emissive: 0xeab308, emissiveIntensity: 0.9 }); // illuminated folio!
      b.box(0, 1.77, 2.2, 1.6, 0.7, 1.2, 0xbae6fd, { opacity: 0.45 }); // museum glass hood
      // Medieval Brian Boru golden oak harp beside the central case
      b.box(0, 0.82, -1.4, 0.9, 0.8, 0.9, 0x1e293b);
      b.box(0, 1.62, -1.4, 0.25, 1.25, 0.75, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.4 });
      return true;
    }

    case 'ie5kylemoreabbey': {
      // Glassy dark mirror waters of Pollacapall Lough in foreground!
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x0c4a6e);
      b.box(0, 0.52, 3.0, 11.2, 0.08, 4.8, 0x0284c7, { opacity: 0.72 });
      // Subtle pale reflection shimmer of Kylemore Castle on the water surface
      b.box(0, 0.56, 3.2, 6.2, 0.05, 1.8, 0xcbd5e1, { opacity: 0.35 });
      // Emerald forested slopes of Duchruach Mountain rising behind the abbey!
      b.box(0, 0.55, -2.4, 13.0, 1.6, 6.6, 0x14532d);
      b.box(-1.6, 2.15, -3.6, 8.8, 3.4, 4.0, 0x166534);
      b.box(-2.4, 5.55, -4.2, 5.8, 2.6, 2.8, 0x15803d);
      b.box(3.4, 2.15, -3.8, 5.4, 2.8, 3.6, 0x166534);
      // Pale Dalkey-granite Victorian Baronial Neo-Gothic KYLEMORE ABBEY CASTLE!
      const granite = 0xe2e8f0;
      const brightGranite = 0xf8fafc;
      const slate = 0x334155;
      // Stone lakeside terrace lawn
      b.box(0, 0.55, 0.1, 9.6, 0.65, 3.2, 0x22c55e);
      // Main symmetrical castle facade with projecting wings
      b.box(0, 1.2, -0.4, 7.8, 2.9, 2.8, granite);
      b.box(0, 4.1, -0.4, 8.0, 0.4, 3.0, brightGranite); // battlements
      for (const cx of [-3.4, -2.2, -1.0, 1.0, 2.2, 3.4]) {
        b.box(cx, 4.5, 1.0, 0.5, 0.35, 0.25, brightGranite);
      }
      // Central crenellated entrance tower & porte-cochère
      b.box(0, 1.2, -0.2, 2.2, 4.6, 3.3, brightGranite);
      b.box(0, 5.8, -0.2, 2.4, 0.45, 3.5, granite);
      b.box(0, 1.2, 1.48, 1.05, 1.5, 0.16, 0x1e293b); // arched Gothic doorway
      // Pointed corner castle turrets & steep slate roofs
      for (const tx of [-3.8, 3.8]) {
        b.box(tx, 1.2, 0.7, 1.25, 4.4, 1.25, brightGranite);
        b.box(tx, 5.6, 0.7, 1.35, 0.9, 1.35, slate);
        b.box(tx, 6.5, 0.7, 0.75, 0.75, 0.75, 0x475569);
      }
      // Warm glowing Neo-Gothic facade windows
      for (const wx of [-2.5, -1.5, 1.5, 2.5]) {
        b.box(wx, 2.25, 1.04, 0.5, 1.1, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Pine grove framing the lakeside shoreline
      for (const [px, pz] of [[-5.0, 0.4], [5.0, 0.2], [4.6, -1.6]]) {
        b.box(px, 1.1, pz, 1.1, 1.6, 1.1, 0x15803d);
        b.box(px, 2.7, pz, 0.65, 1.0, 0.65, 0x22c55e);
      }
      return true;
    }

    case 'ie5dunaonghasa': {
      // Roaring deep-Atlantic waves & white foam crashing at the foot of the 100 m sheer cliff!
      b.box(0, 0, 2.4, 13.0, 0.6, 6.8, 0x0369a1);
      b.box(0, 0.56, 1.8, 12.2, 0.16, 1.4, 0xe0f2fe, { opacity: 0.85 }); // foaming Atlantic surf line
      // Colossal 100 m sheer layered Inishmore karst limestone cliff plunging straight down!
      b.box(0, 0.6, -2.0, 12.4, 4.6, 6.4, 0x64748b);
      b.box(0, 2.2, 1.22, 12.0, 0.35, 0.2, 0x475569); // horizontal limestone strata
      b.box(0, 3.8, 1.22, 12.0, 0.35, 0.2, 0x94a3b8);
      b.box(0, 5.2, -2.0, 12.4, 0.65, 6.4, 0x65a30d); // windswept Aran emerald turf top
      // Iconic SEMICIRCULAR CONCENTRIC DRY-STONE RAMPARTS of DÚN AONGHASA (c. 1100 BC)!
      const stoneWall = 0xcbd5e1;
      const darkStone = 0x94a3b8;
      // Innermost massive terraced stone citadel wall curving back from the sheer cliff edge
      b.box(0, 5.85, -2.6, 4.8, 1.95, 0.85, stoneWall);
      b.box(-2.4, 5.85, -1.0, 0.85, 1.95, 3.6, stoneWall);
      b.box(2.4, 5.85, -1.0, 0.85, 1.95, 3.6, stoneWall);
      // Inner cliff-edge rectangular ritual platform stone!
      b.box(0, 5.85, 0.15, 2.0, 0.45, 1.2, darkStone);
      // Middle concentric dry-stone ring wall
      b.box(0, 5.85, -4.1, 7.6, 1.45, 0.72, darkStone);
      b.box(-3.9, 5.85, -1.8, 0.72, 1.45, 4.8, darkStone);
      b.box(3.9, 5.85, -1.8, 0.72, 1.45, 4.8, darkStone);
      // Famous defensive CHEVAUX-DE-FRISE band of jagged upright limestone spikes!
      const spikes: [number, number][] = [
        [-5.1, -0.4], [-5.2, -1.8], [-5.0, -3.2], [-4.4, -4.6],
        [5.1, -0.4], [5.2, -1.8], [5.0, -3.2], [4.4, -4.6],
        [-2.2, -4.9], [0.0, -5.0], [2.2, -4.9],
      ];
      for (const [sx, sz] of spikes) {
        b.box(sx, 5.85, sz, 0.32, 0.95, 0.32, 0xe2e8f0);
      }
      return true;
    }

    case 'ie5newgrangetomb': {
      // Lush green Boyne Valley meadow surrounding the 5,200-year Neolithic sanctuary!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Outer ring of Great Standing Megaliths encircling the tomb
      for (const [mx, mz] of [[-5.0, 3.4], [-2.8, 4.6], [2.8, 4.6], [5.0, 3.4], [-5.4, -0.8], [5.4, -0.8]]) {
        b.box(mx, 0.65, mz, 0.62, 1.95, 0.55, 0x94a3b8);
      }
      // Gleaming WHITE WICKLOW QUARTZ RETAINING WALL of NEWGRANGE!
      b.box(0, 0.65, -0.4, 8.8, 2.45, 7.8, 0xf8fafc);
      b.box(0, 0.65, -0.4, 9.6, 2.15, 6.2, 0xf1f5f9);
      b.box(0, 0.65, -0.4, 6.6, 2.35, 8.8, 0xf8fafc);
      // Dark granite kerbstone base band encircling the quartz facade
      b.box(0, 0.65, 4.05, 6.8, 0.85, 0.35, 0x64748b);
      // Lush dome-shaped EMERALD NEOLITHIC GRASS MOUND crowning the quartz wall!
      b.box(0, 3.1, -0.4, 8.4, 1.35, 7.6, 0x16a34a);
      b.box(0, 4.45, -0.4, 6.6, 1.2, 6.0, 0x22c55e);
      b.box(0, 5.65, -0.4, 4.4, 0.85, 4.0, 0x4ade80);
      // Iconic recessed stone entrance passage, Triple-Spiral Entrance Stone & WINTER SOLSTICE ROOF-BOX!
      b.box(0, 0.65, 4.15, 2.0, 2.1, 0.75, 0x94a3b8);
      b.box(0, 0.65, 4.35, 0.95, 1.35, 0.5, 0x1e293b); // tomb passage entrance
      // Glowing Winter Solstice Roof-Box directly above the doorway!
      b.box(0, 2.15, 4.38, 0.85, 0.42, 0.35, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      // Golden Winter Solstice dawn light beam projecting across the entry stone!
      b.box(0, 1.45, 5.0, 0.35, 0.35, 1.1, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.75, opacity: 0.65 });
      // Celebrated spiral-carved horizontal Entrance Kerbstone in front of portal
      b.box(0, 0.65, 4.78, 2.2, 0.75, 0.52, 0xcbd5e1);
      return true;
    }

    case 'ie5glendaloughtower': {
      // Glacial Wicklow Mountains valley floor & dark sapphire Twin Lakes!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Dark tranquil Upper & Lower Glendalough Lakes along the right/front edge
      b.box(3.4, 0.62, 2.2, 5.6, 0.1, 6.4, 0x0c4a6e);
      b.box(3.4, 0.68, 2.4, 4.6, 0.06, 5.2, 0x0369a1, { opacity: 0.72 });
      // Steep heather-and-pine Wicklow glacial valley walls rising in the background!
      b.box(-2.8, 0.65, -4.0, 7.2, 3.6, 3.4, 0x166534);
      b.box(-3.6, 4.25, -4.4, 4.8, 2.2, 2.4, 0x4d7c0f);
      b.box(3.6, 0.65, -4.2, 5.6, 3.1, 3.2, 0x14532d);
      // Iconic 30 m GLENDALOUGH MONASTIC ROUND TOWER with conical stone cap!
      const micaStone = 0x94a3b8;
      const darkSlate = 0x64748b;
      b.box(-1.6, 0.65, 0.0, 2.1, 2.6, 2.1, darkSlate);
      b.box(-1.6, 3.25, 0.0, 1.85, 3.4, 1.85, micaStone);
      b.box(-1.6, 6.65, 0.0, 1.6, 3.2, 1.6, darkSlate);
      // Famous raised refuge doorway 3.5 m above the ground!
      b.box(-1.6, 2.75, 1.02, 0.55, 0.95, 0.16, 0x1e293b);
      // Four tiny cardinal lookout windows near the belfry crown
      b.box(-1.6, 9.0, 0.84, 0.34, 0.55, 0.14, 0x1e293b);
      // Iconic conical granite cap roof
      b.box(-1.6, 9.85, 0.0, 1.75, 0.85, 1.75, 0x475569);
      b.box(-1.6, 10.7, 0.0, 1.15, 0.85, 1.15, 0x64748b);
      b.box(-1.6, 11.55, 0.0, 0.55, 0.8, 0.55, 0x94a3b8);
      // St. Kevin's Church ("St. Kevin's Kitchen") with steep stone roof & mini belfry!
      b.box(1.4, 0.65, -0.8, 2.4, 1.8, 1.9, 0x94a3b8);
      b.box(1.4, 2.45, -0.8, 2.0, 0.9, 1.6, 0x64748b);
      b.box(1.4, 3.35, -0.8, 1.1, 0.65, 1.4, 0x475569);
      b.box(0.6, 3.5, -0.8, 0.55, 1.45, 0.55, 0x94a3b8); // miniature round bell turret
      // Weathered stone Celtic High Crosses standing in the mossy churchyard!
      for (const [cx, cz] of [[-3.8, 2.6], [-0.2, 2.8]]) {
        b.box(cx, 0.65, cz, 0.32, 1.85, 0.25, 0xcbd5e1);
        b.box(cx, 1.85, cz, 0.95, 0.28, 0.25, 0xcbd5e1);
      }
      return true;
    }

    case 'ie5dinglesleahead': {
      // Sparkling sapphire & turquoise Atlantic surf around Coumeenoole Bay!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(2.2, 0.52, 2.4, 7.6, 0.08, 6.2, 0x06b6d4, { opacity: 0.72 });
      // Sweeping emerald-green SLEA HEAD DEVONIAN SANDSTONE HEADLAND jutting from the left!
      b.box(-2.4, 0.55, -0.6, 7.8, 2.4, 8.8, 0x475569); // sheer dark coastal rock base
      b.box(-2.8, 2.95, -1.0, 7.0, 2.0, 7.4, 0x15803d); // emerald Kerry cliff slopes
      b.box(-3.6, 4.95, -1.8, 5.2, 1.65, 5.2, 0x16a34a);
      b.box(-4.0, 6.6, -2.4, 3.4, 1.1, 3.4, 0x22c55e);
      // Narrow iconic Wild Atlantic Way Slea Head cliffside road ribbon hugging the cliff!
      b.box(-0.6, 2.95, 0.4, 1.1, 0.22, 6.6, 0x94a3b8);
      b.box(-2.4, 2.95, 3.2, 4.4, 0.22, 1.0, 0x94a3b8);
      // Ancient dry-stone Irish BEEHIVE HUTS (clocháns) perched above the cliff road!
      for (const [bx, bz] of [[-2.6, 0.4], [-3.8, -0.6]]) {
        b.box(bx, 4.95, bz, 1.15, 0.75, 1.15, 0x94a3b8);
        b.box(bx, 5.7, bz, 0.75, 0.5, 0.75, 0xcbd5e1);
      }
      // Golden sandy crescent of Coumeenoole Cove tucked at cliff base
      b.box(0.9, 0.56, 2.6, 1.6, 0.25, 2.2, 0xfde68a);
      // Jagged offshore BLASKET ISLANDS & SEA STACKS piercing the sapphire Atlantic!
      b.box(4.2, 0.55, -2.6, 2.8, 2.8, 2.4, 0x334155);
      b.box(4.2, 3.35, -2.6, 1.6, 1.5, 1.4, 0x15803d); // Great Blasket sleeping-giant peak
      b.box(3.4, 0.55, 1.6, 1.35, 2.4, 1.35, 0x475569); // dramatic offshore sea stack
      b.box(4.8, 0.55, 3.4, 1.0, 1.6, 1.0, 0x64748b);
      return true;
    }

    case 'ie5slieveleaguecliffs': {
      // Deep foaming North Atlantic swells of Donegal Bay along the front!
      b.box(0, 0, 2.8, 13.0, 0.55, 6.2, 0x0c4a6e);
      b.box(0, 0.52, 1.2, 12.6, 0.16, 1.4, 0xe0f2fe, { opacity: 0.82 }); // crashing white surf
      // Colossal 601 m striated quartzite & slate cliff massif of SLIEVE LEAGUE!
      b.box(0, 0.55, -2.4, 12.6, 3.2, 5.8, 0x334155); // dark lower sea-carved slate
      b.box(-0.4, 3.75, -2.6, 11.4, 2.6, 5.2, 0x9a3412); // dramatic iron-russet quartzite stratum!
      b.box(-0.6, 6.35, -2.8, 9.6, 2.2, 4.6, 0x64748b); // silver-gray upper rock face
      b.box(-0.8, 8.55, -3.0, 7.8, 1.5, 4.0, 0x15803d); // emerald summit heather crown
      // Razor-thin One Man's Pass ridge & peak crest at 601 m!
      b.box(-1.2, 10.05, -3.2, 4.8, 1.15, 2.2, 0x16a34a);
      b.box(-1.6, 11.2, -3.3, 2.6, 0.75, 1.4, 0x22c55e);
      // Bunglas stone viewing wall & trail on the right cliff shoulder
      b.box(4.2, 6.35, -0.4, 2.6, 0.55, 1.6, 0x94a3b8);
      // Iconic "Giant's Desk and Chair" offshore sea stacks rising from Donegal Bay!
      b.box(2.6, 0.55, 3.2, 1.5, 2.2, 1.4, 0x475569);
      b.box(4.4, 0.55, 3.6, 1.1, 1.4, 1.1, 0x64748b);
      b.box(-3.8, 0.55, 2.6, 1.35, 1.85, 1.2, 0x334155);
      return true;
    }

    case 'ie5cobhdeckofcards': {
      // Sparkling blue Cork Harbour waters along the waterfront edge
      b.box(0, 0, 4.2, 13.0, 0.55, 3.4, 0x0284c7);
      // Steep West View hillside stepping dramatically upward from left to right!
      b.box(0, 0, -1.2, 13.0, 1.1, 8.2, 0x475569);
      b.box(0.8, 1.1, -2.4, 11.2, 1.4, 5.8, 0x15803d);
      // Famous RAINBOW "DECK OF CARDS" stepped Victorian townhouses marching uphill!
      const cards: [number, number, number][] = [
        [-4.5, 1.1, 0xfb7185], // coral pink
        [-3.0, 1.5, 0xfacc15], // sunny saffron
        [-1.5, 1.9, 0x34d399], // fresh mint
        [0.0, 2.3, 0x60a5fa], // sky blue
        [1.5, 2.7, 0xc084fc], // soft lavender
        [3.0, 3.1, 0xfb923c], // warm tangerine
        [4.5, 3.5, 0xfef08a], // butter yellow
      ];
      for (const [cx, cy, col] of cards) {
        b.box(cx, cy, 1.6, 1.45, 2.7, 2.2, col);
        b.box(cx, cy + 2.7, 1.6, 1.5, 0.65, 2.3, 0x334155); // dark slate roof
        b.box(cx, cy + 3.35, 1.4, 0.35, 0.55, 0.35, 0x78716c); // Victorian chimney
        // Warm bright townhouse windows
        b.box(cx - 0.3, cy + 1.6, 2.74, 0.32, 0.55, 0.1, 0xf8fafc);
        b.box(cx + 0.3, cy + 1.6, 2.74, 0.32, 0.55, 0.1, 0xf8fafc);
      }
      // Soaring 91 m Neo-Gothic ST. COLMAN'S CATHEDRAL & GRANITE SPIRE crowning the hill behind!
      b.box(1.8, 2.5, -2.6, 5.6, 3.4, 3.2, 0xcbd5e1); // cathedral nave
      b.box(1.8, 5.9, -2.6, 5.2, 1.2, 2.8, 0x475569); // pitched slate nave roof
      b.box(3.4, 2.5, -1.6, 2.0, 5.8, 2.0, 0xe2e8f0); // massive bell tower shaft
      b.box(3.4, 8.3, -1.6, 1.45, 2.3, 1.45, 0xcbd5e1); // tapered granite spire
      b.box(3.4, 10.6, -1.6, 0.9, 2.2, 0.9, 0x94a3b8);
      b.box(3.4, 12.8, -1.6, 0.35, 1.6, 0.35, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      // Illuminated Gothic rose window on cathedral facade
      b.box(0.8, 4.3, -0.96, 1.0, 1.0, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    // ==========================================
    // 🇷🇴 ROMANIA (+8)
    // ==========================================
    case 'ro5corvincastle': {
      // Deep Zlaști River gorge cutting across the foreground below the rocky fortress bluff!
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x0369a1);
      // Sheer gray-limestone rocky outcrop supporting CORVIN (HUNYAD) CASTLE!
      b.box(0, 0.55, -1.8, 10.6, 2.6, 6.4, 0x64748b);
      b.box(0, 3.15, -1.8, 9.6, 0.9, 5.4, 0x94a3b8);
      // Iconic towering STONE-PILLARED TIMBER DRAWBRIDGE spanning the gorge!
      b.box(0, 3.35, 2.6, 1.7, 0.45, 5.4, 0x78350f);
      b.box(-0.78, 3.8, 2.6, 0.18, 0.55, 5.4, 0x92400e); // wooden bridge railings
      b.box(0.78, 3.8, 2.6, 0.18, 0.55, 5.4, 0x92400e);
      for (const pz of [1.6, 3.4, 4.9]) {
        b.box(0, 0.55, pz, 1.25, 2.8, 0.85, 0x94a3b8); // tall stone bridge piers
      }
      // Pale limestone Transylvanian High Gothic castle walls & steep red-tiled roofs!
      const wall = 0xe7e5e4;
      const redRoof = 0xb91c1c;
      const darkRoof = 0x7f1d1d;
      b.box(0, 4.05, -1.8, 8.2, 3.4, 4.4, wall);
      b.box(0, 7.45, -1.8, 8.4, 1.15, 4.6, redRoof);
      b.box(0, 8.6, -1.8, 6.8, 0.85, 3.4, darkRoof);
      // Fortified Gothic gatehouse facing the drawbridge
      b.box(0, 4.05, 0.4, 2.2, 4.6, 1.6, 0xd6d3d1);
      b.box(0, 4.05, 1.24, 1.05, 1.75, 0.16, 0x1e293b);
      b.box(0, 8.65, 0.4, 2.3, 1.35, 1.7, redRoof);
      // Iconic cylindrical corner turrets (Capistrano, Painted, Buzdugan) with steep conical spires!
      for (const [tx, tz, th] of [[-4.1, 0.2, 5.2], [4.1, 0.2, 5.6], [-3.8, -3.6, 6.2], [3.8, -3.6, 5.4]]) {
        b.box(tx, 4.05, tz, 1.6, th, 1.6, wall);
        b.box(tx, 4.05 + th, tz, 1.85, 1.15, 1.85, redRoof);
        b.box(tx, 5.2 + th, tz, 1.15, 1.2, 1.15, darkRoof);
        b.box(tx, 6.4 + th, tz, 0.4, 1.2, 0.4, 0xfacc15);
      }
      // Brooding detached NE BOISA ("Fear Not") defensive keep connected by stone gallery on left!
      b.box(-5.2, 1.6, -1.2, 1.8, 6.2, 1.8, 0xd6d3d1);
      b.box(-5.2, 7.8, -1.2, 2.0, 1.1, 2.0, darkRoof);
      // Warm Gothic Knights' Hall windows
      for (const wx of [-2.4, 2.4]) {
        b.box(wx, 5.6, 0.44, 0.65, 1.15, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      return true;
    }

    case 'ro5sibiueyessquare': {
      // Split-level Sibiu cobblestone plaza: Lower Town passage & Upper Town Piața Mare!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b);
      b.box(-2.4, 0.65, -0.8, 7.8, 1.25, 9.2, 0x94a3b8); // Upper Town plateau
      // Charming Transylvanian Saxon houses with the famous "EYES OF SIBIU" dormer roofs!
      const saxonHouses: [number, number, number][] = [
        [-4.5, -2.4, 0xfde68a],
        [-2.0, -2.4, 0xfdba74],
        [0.5, -2.4, 0xfecdd3],
      ];
      for (const [hx, hz, col] of saxonHouses) {
        b.box(hx, 1.9, hz, 2.4, 2.6, 3.0, col);
        // Steep terracotta Saxon roof
        b.box(hx, 4.5, hz, 2.5, 1.35, 3.1, 0xb91c1c);
        b.box(hx, 5.85, hz, 2.4, 1.0, 2.1, 0x991b1b);
        // Iconic almond-shaped "EYES ON THE ROOF" attic dormers peering out!
        b.box(hx - 0.55, 4.95, hz + 1.58, 0.68, 0.34, 0.18, 0x1e293b); // dark half-closed eye slit
        b.box(hx - 0.55, 5.29, hz + 1.56, 0.78, 0.14, 0.22, 0x7f1d1d); // curved eyelid tile brow!
        b.box(hx + 0.55, 4.95, hz + 1.58, 0.68, 0.34, 0.18, 0x1e293b);
        b.box(hx + 0.55, 5.29, hz + 1.56, 0.78, 0.14, 0.22, 0x7f1d1d);
      }
      // Medieval whitewashed SIBIU COUNCIL TOWER (Turnul Sfatului) guarding the archway!
      b.box(2.6, 1.9, -2.4, 2.3, 6.2, 2.3, 0xf8fafc);
      b.box(2.6, 6.4, -1.22, 0.9, 0.9, 0.14, 0xfef08a, { emissive: 0xeab308, emissiveIntensity: 0.6 }); // tower clock
      b.box(2.6, 8.1, -2.4, 2.55, 1.05, 2.55, 0x334155);
      b.box(2.6, 9.15, -2.4, 1.65, 1.35, 1.65, 0x0f766e);
      b.box(2.6, 10.5, -2.4, 0.35, 1.15, 0.35, 0xfacc15);
      // Iconic 1859 ornate cast-iron BRIDGE OF LIES (Podul Minciunilor) arching over the Lower Town street!
      b.box(3.2, 2.15, 2.0, 4.8, 0.38, 1.85, 0x1e293b); // dark wrought-iron bridge deck
      b.box(3.2, 2.53, 2.86, 4.8, 0.65, 0.14, 0x334155); // lacy iron front parapet
      b.box(3.2, 2.53, 1.14, 4.8, 0.65, 0.14, 0x334155); // rear parapet
      b.box(1.1, 0.65, 2.0, 0.7, 1.5, 2.0, 0x94a3b8); // stone abutment
      b.box(5.3, 0.65, 2.0, 0.7, 1.5, 2.0, 0x94a3b8);
      // Glowing vintage iron bridge streetlamps
      for (const lx of [1.8, 4.6]) {
        b.box(lx, 3.18, 2.86, 0.16, 0.9, 0.16, 0x1e293b);
        b.box(lx, 4.08, 2.86, 0.32, 0.36, 0.32, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      }
      return true;
    }

    case 'ro5salinaturda': {
      // Cutaway 120 m underground salt cavern of SALINA TURDA!
      // Deep luminous emerald-teal subterranean Terezia brine lake
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0f172a);
      b.box(1.8, 0.56, 2.0, 7.6, 0.14, 6.2, 0x0d9488, { emissive: 0x06b6d4, emissiveIntensity: 0.42 });
      // Zebra-striped Miocene salt cavern walls (cutaway front for dramatic sci-fi interior view!)
      const stripes = [0x475569, 0x94a3b8, 0x334155, 0xcbd5e1, 0x475569];
      for (let i = 0; i < 5; i++) {
        const sy = 0.6 + i * 1.5;
        b.box(-5.3, sy, -0.6, 2.0, 1.5, 10.2, stripes[i]);
        b.box(5.3, sy, -0.6, 2.0, 1.5, 10.2, stripes[i]);
        b.box(0, sy, -4.8, 12.2, 1.5, 2.0, stripes[i]);
      }
      // Cavern ceiling with glowing FUTURISTIC LED LIGHT RINGS suspended in mid-air!
      b.box(0, 8.1, -1.2, 12.6, 1.1, 8.8, 0x1e293b);
      for (const [lx, lz] of [[-2.0, -1.4], [2.2, -1.4], [0.2, 1.8]]) {
        b.box(lx, 7.1, lz, 2.2, 0.18, 2.2, 0x38bdf8, { emissive: 0x22d3ee, emissiveIntensity: 0.9 });
      }
      // Rudolf Hall raised wooden deck & iconic GLOWING SUBTERRANEAN FERRIS WHEEL!
      b.box(-2.2, 0.6, -1.4, 4.8, 0.85, 5.2, 0x78350f);
      // Ferris wheel A-frame supports
      b.box(-2.4, 1.45, -1.6, 0.3, 3.2, 1.6, 0xe2e8f0);
      // Glowing circular voxel wheel rim & gondolas
      const wheelPts: [number, number][] = [
        [0, 2.0], [1.4, 1.4], [2.0, 0], [1.4, -1.4],
        [0, -2.0], [-1.4, -1.4], [-2.0, 0], [-1.4, 1.4],
      ];
      for (const [dy, dz] of wheelPts) {
        b.box(-2.4, 4.35 + dy, -1.6 + dz, 0.45, 0.55, 0.55, 0x38bdf8, { emissive: 0x06b6d4, emissiveIntensity: 0.85 });
      }
      b.box(-2.4, 4.35, -1.6, 0.5, 0.5, 0.5, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.9 });
      // Futuristic wooden UFO-like DOME PAVILIONS & glowing walkways on the Terezia salt island!
      b.box(2.2, 0.65, 1.8, 3.6, 0.5, 3.4, 0x92400e); // wooden salt island dock
      b.box(2.2, 1.15, 1.8, 2.4, 1.35, 2.4, 0xd97706); // ribbed timber spaceship pod
      b.box(2.2, 2.5, 1.8, 1.6, 0.65, 1.6, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Tiny dark wooden rowboat floating on the glowing underground lake
      b.box(0.2, 0.68, 3.8, 1.3, 0.28, 0.65, 0x78350f);
      return true;
    }

    case 'ro5voronetmonastery': {
      // Peaceful green Bucovina monastery garden enclosed by white stone walls
      b.box(0, 0, 0, 12.8, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, 0, 10.6, 0.16, 9.6, 0x94a3b8); // flagstone monastery path
      // Low whitewashed enclosure perimeter walls with wooden shingle caps
      b.box(0, 0.65, -4.6, 11.4, 1.3, 0.65, 0xf8fafc);
      b.box(0, 1.95, -4.6, 11.6, 0.4, 0.85, 0x78350f);
      // Iconic VIVID "VORONEȚ BLUE" PAINTED UNESCO CHURCH ("Sistine Chapel of the East")!
      const voronetBlue = 0x1d4ed8;
      const brightBlue = 0x2563eb;
      const goldFresco = 0xfacc15;
      const shingle = 0x451a03;
      // Triconch Moldavian church body drenched in legendary Voroneț Blue exterior frescoes!
      b.box(0, 0.81, -0.4, 4.4, 3.6, 6.2, voronetBlue);
      // Side semicircular apses painted in luminous blue
      b.box(-2.4, 0.81, -0.8, 1.1, 3.4, 2.2, brightBlue);
      b.box(2.4, 0.81, -0.8, 1.1, 3.4, 2.2, brightBlue);
      // Famous 1547 Last Judgment golden-and-crimson fresco horizontal bands on the west facade!
      b.box(0, 1.4, 2.74, 3.8, 0.55, 0.12, goldFresco, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 2.35, 2.74, 3.8, 0.55, 0.12, 0xfef08a, { emissive: 0xeab308, emissiveIntensity: 0.4 });
      b.box(0, 3.3, 2.74, 3.8, 0.55, 0.12, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.35 });
      // Deep sweeping Moldavian dark-timber shingle roof & wide protective eaves!
      b.box(0, 4.41, -0.4, 6.2, 0.95, 7.8, shingle);
      b.box(0, 5.36, -0.4, 4.6, 1.2, 6.4, 0x78350f);
      b.box(0, 6.56, -0.4, 2.8, 1.1, 4.8, shingle);
      // Slender octagonal Moldavian belfry tower soaring from the roof ridge!
      b.box(0, 7.66, -0.8, 1.75, 2.5, 1.75, brightBlue);
      b.box(0, 10.16, -0.8, 2.1, 0.9, 2.1, shingle);
      b.box(0, 11.06, -0.8, 1.2, 1.15, 1.2, 0x78350f);
      b.box(0, 12.21, -0.8, 0.22, 1.15, 0.22, goldFresco, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      // Traditional timber bell-gate pavilion in the foreground corner
      b.box(-4.2, 0.65, 3.4, 1.8, 2.1, 1.6, 0xf8fafc);
      b.box(-4.2, 2.75, 3.4, 2.1, 1.1, 1.9, shingle);
      return true;
    }

    case 'ro5timisoaravictorysquare': {
      // Timișoara's grand floral Victory Square promenade & Secessionist boulevard!
      b.box(0, 0, 0, 12.8, 0.65, 11.8, 0x94a3b8);
      b.box(0, 0.65, 3.0, 4.6, 0.16, 4.8, 0x16a34a); // rose garden central strip
      b.box(0, 0.81, 3.6, 2.4, 0.35, 2.0, 0x38bdf8); // Fish Fountain basin
      // Flanking pastel Art Nouveau Secessionist palace facades framing Victory Square
      b.box(-4.8, 0.65, 2.4, 2.2, 3.2, 5.4, 0xfde68a);
      b.box(-4.8, 3.85, 2.4, 2.3, 0.85, 5.5, 0xb91c1c);
      b.box(4.8, 0.65, 2.4, 2.2, 3.2, 5.4, 0xfecdd3);
      b.box(4.8, 3.85, 2.4, 2.3, 0.85, 5.5, 0x0f766e);
      // Soaring 90.5 m METROPOLITAN ORTHODOX CATHEDRAL with EMERALD-AND-GOLD GLAZED TILE SPIRES!
      const brickCream = 0xf5d0a9;
      const brickRed = 0xc2410c;
      const tileGreen = 0x059669;
      const tileGold = 0xfacc15;
      // Main Neo-Moldavian cathedral body & arched triple entrance portico
      b.box(0, 0.65, -2.0, 6.2, 4.4, 5.2, brickCream);
      b.box(0, 0.65, 0.85, 3.6, 3.2, 1.2, brickRed);
      for (const ax of [-1.0, 0, 1.0]) {
        b.box(ax, 0.65, 1.48, 0.65, 1.9, 0.16, 0x1e293b); // triple arched portal
      }
      // Dazzling diamond-patterned emerald-and-gold tiled nave roof
      b.box(0, 5.05, -2.0, 6.4, 0.9, 5.4, tileGreen);
      b.box(0, 5.5, -2.0, 6.45, 0.22, 5.45, tileGold);
      // Towering 90.5 m CENTRAL PANTOCRATOR TOWER & flanking Neo-Moldavian spires!
      b.box(0, 5.95, -2.2, 2.2, 3.8, 2.2, brickCream);
      b.box(0, 9.75, -2.2, 2.4, 1.2, 2.4, tileGreen);
      b.box(0, 10.95, -2.2, 1.5, 1.35, 1.5, tileGold, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      b.box(0, 12.3, -2.2, 0.8, 1.2, 0.8, tileGreen);
      b.box(0, 13.5, -2.2, 0.24, 1.25, 0.24, tileGold, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Four slender corner emerald-and-gold glazed-tile towers
      for (const [tx, tz] of [[-2.4, 0.0], [2.4, 0.0], [-2.4, -4.0], [2.4, -4.0]]) {
        b.box(tx, 5.05, tz, 1.25, 3.2, 1.25, brickCream);
        b.box(tx, 8.25, tz, 1.4, 1.1, 1.4, tileGreen);
        b.box(tx, 9.35, tz, 0.75, 1.1, 0.75, tileGold);
        b.box(tx, 10.45, tz, 0.2, 0.85, 0.2, tileGold);
      }
      return true;
    }

    case 'ro5albacarolinacitadel': {
      // Lush Transylvanian green moat park surrounding the 7-POINTED VAUBAN STAR CITADEL!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Iconic symmetrical RED-BRICK VAUBAN STAR FORTRESS BASTIONS!
      const brick = 0xb91c1c;
      const stoneTrim = 0xe7e5e4;
      const grassTop = 0x22c55e;
      // Central citadel raised plateau
      b.box(0, 0.65, 0, 7.6, 1.55, 7.6, brick);
      b.box(0, 2.2, 0, 7.2, 0.22, 7.2, grassTop);
      // Seven protruding triangular/pointed Vauban bastion wedges around the perimeter!
      const bastions: [number, number, number, number][] = [
        [0, 4.6, 2.8, 2.2],      // south bastion
        [4.2, 2.6, 2.4, 2.4],    // southeast
        [4.5, -1.6, 2.4, 2.4],   // northeast
        [2.2, -4.5, 2.4, 2.2],   // north-east-top
        [-2.2, -4.5, 2.4, 2.2],  // north-west-top
        [-4.5, -1.6, 2.4, 2.4],  // northwest
        [-4.2, 2.6, 2.4, 2.4],   // southwest
      ];
      for (const [bx, bz, bw, bd] of bastions) {
        b.box(bx, 0.65, bz, bw, 1.45, bd, brick);
        b.box(bx, 2.1, bz, bw - 0.35, 0.25, bd - 0.35, grassTop);
        b.box(bx, 2.15, bz, bw * 0.45, 0.3, bd * 0.45, stoneTrim);
      }
      // Monumental Baroque THIRD GATE (Poarta a III-a) triumphal arch on east rampart!
      b.box(3.8, 0.65, 0.4, 1.3, 3.2, 2.4, stoneTrim);
      b.box(3.8, 0.65, 0.4, 1.4, 1.5, 0.9, 0x1e293b); // vaulted gateway
      b.box(3.8, 3.85, 0.4, 0.85, 0.85, 0.95, 0xfacc15); // Emperor Charles VI equestrian crest
      // Inside the star citadel: White 1918 CORONATION CATHEDRAL & soaring bell tower!
      b.box(-0.6, 2.42, -0.4, 3.4, 2.4, 3.2, 0xf8fafc);
      b.box(-0.6, 4.82, -0.4, 2.0, 1.4, 2.0, 0x0f766e); // copper dome
      b.box(-0.6, 6.22, -0.4, 0.25, 0.9, 0.25, 0xfacc15);
      // Tall slender white Coronation Bell Tower
      b.box(1.6, 2.42, -0.4, 1.3, 5.2, 1.3, 0xf8fafc);
      b.box(1.6, 7.62, -0.4, 1.4, 0.95, 1.4, 0x0f766e);
      b.box(1.6, 8.57, -0.4, 0.24, 0.95, 0.24, 0xfacc15);
      return true;
    }

    case 'ro5maramuresmerrycemetery': {
      // Lush green Săpânța village churchyard meadow in Maramureș!
      b.box(0, 0, 0, 12.8, 0.65, 11.8, 0x16a34a);
      b.box(0, 0.65, 1.6, 10.6, 0.15, 7.6, 0x22c55e);
      // Iconic UNESCO-tradition MARAMUREȘ TALL-SPIRED WOODEN CHURCH rising in the rear-left!
      const darkOak = 0x451a03;
      const warmOak = 0x78350f;
      b.box(-2.4, 0.65, -2.0, 3.4, 2.4, 4.4, warmOak);
      // Steep double-tiered Maramureș hand-split timber shingle roofs!
      b.box(-2.4, 3.05, -2.0, 4.4, 0.95, 5.4, darkOak);
      b.box(-2.4, 4.0, -2.0, 3.4, 1.05, 4.4, warmOak);
      b.box(-2.4, 5.05, -2.0, 2.4, 0.95, 3.2, darkOak);
      // Soaring needle-thin MARAMUREȘ OAK SPIRE (modeled after 78 m Săpânța-Peri!)
      b.box(-2.4, 6.0, -1.2, 1.45, 2.5, 1.45, warmOak);
      b.box(-2.4, 8.5, -1.2, 1.75, 0.55, 1.75, darkOak); // gallery eaves
      b.box(-2.4, 9.05, -1.2, 1.05, 2.2, 1.05, darkOak);
      b.box(-2.4, 11.25, -1.2, 0.55, 2.1, 0.55, warmOak);
      b.box(-2.4, 13.35, -1.2, 0.22, 1.3, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      // Rows of joyful vivid "SĂPÂNȚA BLUE" PAINTED OAK CROSSES in the Merry Cemetery!
      const sapantaBlue = 0x0284c7;
      const accentColors = [0xfacc15, 0xef4444, 0x22c55e, 0xf97316, 0xec4899];
      let idx = 0;
      for (const gz of [1.2, 3.0, 4.6]) {
        for (const gx of [-3.4, -1.4, 0.8, 2.8, 4.4]) {
          // Carved cerulean-blue oak headstone + tiny pitched shingle rooflet + colorful folk portrait panel!
          b.box(gx, 0.8, gz, 0.65, 1.55, 0.24, sapantaBlue);
          b.box(gx, 1.65, gz + 0.14, 0.45, 0.55, 0.08, accentColors[idx % accentColors.length]);
          b.box(gx, 2.35, gz, 0.9, 0.28, 0.4, 0x78350f); // tiny wooden cross rooflet
          idx++;
        }
      }
      // Carved traditional Maramureș wooden entrance gate on front right
      b.box(3.8, 0.65, -2.4, 2.6, 2.5, 0.7, warmOak);
      b.box(3.8, 0.65, -2.4, 1.4, 1.8, 0.8, 0x15803d);
      b.box(3.8, 3.15, -2.4, 3.0, 0.85, 1.1, darkOak);
      return true;
    }

    case 'ro5bicazgorgeredlake': {
      // Dramatic dual Carpathian wonder: BICAZ SHEER LIMESTONE GORGE + RED LAKE (LACU ROȘU)!
      // Front-right: Eerie emerald-and-amber Red Lake (Lacu Roșu) formed by the 1837 landslide
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0f766e);
      b.box(2.2, 0.56, 2.2, 7.2, 0.12, 6.0, 0x14b8a6, { opacity: 0.78 });
      // Upright PETRIFIED SPRUCE TRUNKS jutting straight out of the mystical Red Lake waters!
      for (const [tx, tz, th] of [[1.4, 2.4, 1.45], [2.8, 3.6, 1.2], [4.0, 1.8, 1.6], [0.6, 4.1, 1.1], [3.6, 4.2, 1.35]]) {
        b.box(tx, 0.6, tz, 0.24, th, 0.24, 0x78350f);
      }
      // Left & Rear: Colossal 300 m overhanging JURASSIC LIMESTONE CLIFFS of "Hell's Neck" (Bicaz Gorge)!
      // Left towering cliff massif
      b.box(-4.2, 0.6, -1.0, 4.2, 5.2, 8.6, 0x94a3b8);
      b.box(-3.8, 5.8, -1.2, 4.4, 3.6, 7.2, 0xcbd5e1); // overhanging canyon wall!
      b.box(-4.2, 9.4, -1.4, 3.6, 0.85, 6.2, 0x15803d); // Carpathian pine summit
      // Right rear Piatra Altarului sheer cliff spire pinching the gorge!
      b.box(2.6, 0.6, -3.2, 6.8, 4.8, 4.6, 0x64748b);
      b.box(2.2, 5.4, -3.2, 6.2, 3.4, 3.8, 0x94a3b8);
      b.box(2.6, 8.8, -3.2, 4.8, 0.8, 3.0, 0x15803d);
      // Narrow serpentine Bicaz Gorge mountain road & rushing canyon stream threading between the cliffs!
      b.box(-1.3, 0.6, -0.4, 1.8, 0.35, 9.6, 0x475569); // winding asphalt gorge road
      b.box(-1.3, 0.96, -0.4, 0.2, 0.06, 9.2, 0xfacc15); // road centerline
      // Lush Carpathian spruce pines clinging to ledges & canyon rim
      for (const [px, py, pz] of [[-4.4, 10.25, -2.0], [-3.8, 10.25, 1.0], [1.6, 9.6, -3.4], [4.2, 9.6, -2.8]]) {
        b.box(px, py, pz, 1.05, 1.45, 1.05, 0x166534);
        b.box(px, py + 1.45, pz, 0.6, 0.9, 0.6, 0x22c55e);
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
