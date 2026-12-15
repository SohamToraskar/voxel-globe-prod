import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 9 — Lebanon (+8), Syria (+8), Tajikistan (+8) & Turkmenistan (+8) = 32 models
export function buildDeepStep9LevantStansVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇱🇧 LEBANON (+8)
    // ==========================================
    case 'lb9baataragorge': {
      // Deep Jurassic karst limestone sinkhole chasm floor & glowing subterranean pool
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x57534e);
      b.box(0, 0.55, 0.6, 7.2, 0.25, 6.4, 0x0284c7, { opacity: 0.9, emissive: 0x0369a1, emissiveIntensity: 0.25 });
      b.box(0, 0.8, 0.6, 3.6, 0.14, 3.2, 0xbae6fd, { opacity: 0.85, emissive: 0x38bdf8, emissiveIntensity: 0.4 }); // waterfall splash mist

      const karstLight = 0xd6d3d1;
      const karstMid = 0xa8a29e;
      const karstDark = 0x78716c;

      // Horseshoe vertical limestone gorge walls wrapping back, left & right (open in front to see bridges!)
      b.box(0, 0.55, -4.4, 12.2, 10.2, 2.2, karstDark);
      b.box(0, 1.2, -3.5, 9.6, 9.2, 1.2, karstMid);
      // Left cliff flank
      b.box(-5.1, 0.55, -0.4, 2.4, 10.0, 9.6, karstMid);
      b.box(-4.0, 0.55, -1.6, 1.6, 9.4, 5.4, karstLight);
      // Right cliff flank
      b.box(5.1, 0.55, -0.4, 2.4, 10.0, 9.6, karstMid);
      b.box(4.0, 0.55, -1.6, 1.6, 9.4, 5.4, karstLight);
      // Front rocky lip framing the open pothole chasm
      b.box(-4.2, 0.55, 4.4, 3.6, 3.2, 2.0, karstDark);
      b.box(4.2, 0.55, 4.4, 3.6, 3.2, 2.0, karstDark);

      // THREE ICONIC SUPERIMPOSED NATURAL LIMESTONE BRIDGES spanning across the sinkhole!
      // Bridge 1 (Lowest arch)
      b.box(0, 2.8, 1.6, 8.2, 0.85, 1.45, karstLight);
      b.box(-3.2, 2.2, 1.6, 1.8, 0.75, 1.55, karstMid);
      b.box(3.2, 2.2, 1.6, 1.8, 0.75, 1.55, karstMid);
      // Bridge 2 (Middle arch, slightly stepped back)
      b.box(0, 5.6, 0.8, 8.4, 0.9, 1.6, karstLight);
      b.box(-3.3, 5.0, 0.8, 1.9, 0.75, 1.65, karstMid);
      b.box(3.3, 5.0, 0.8, 1.9, 0.75, 1.65, karstMid);
      // Bridge 3 (Uppermost rim bridge)
      b.box(0, 8.5, 0.0, 8.8, 0.95, 1.75, karstLight);
      b.box(-3.5, 7.8, 0.0, 2.0, 0.85, 1.8, karstMid);
      b.box(3.5, 7.8, 0.0, 2.0, 0.85, 1.8, karstMid);

      // Dramatic 255 m snowmelt waterfall plunging cleanly BEHIND all three stone bridges!
      b.box(0, 10.75, -3.4, 2.4, 0.35, 3.2, 0x38bdf8, { opacity: 0.9 }); // upper stream channel
      b.box(0, 0.85, -1.65, 1.65, 10.1, 0.55, 0x38bdf8, { opacity: 0.82, emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 0.85, -1.45, 0.9, 10.0, 0.35, 0xe0f2fe, { opacity: 0.9, emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      // Cascading spray puffs behind each bridge
      for (const sy of [2.4, 5.2, 8.1]) {
        b.box(0, sy, -1.35, 2.2, 0.65, 0.5, 0xe0f2fe, { opacity: 0.72 });
      }

      // Lush green highland scrub & small Lebanese cedar tufts crowning the sinkhole rim
      b.box(-4.8, 10.55, -2.6, 2.6, 0.45, 5.2, 0x4d7c0f);
      b.box(4.8, 10.55, -2.6, 2.6, 0.45, 5.2, 0x4d7c0f);
      for (const [cx, cz] of [
        [-4.9, -3.5],
        [4.9, -3.4],
        [-5.1, 1.4],
        [5.0, 1.6],
      ] as [number, number][]) {
        b.box(cx, 11.0, cz, 0.35, 1.3, 0.35, 0x5c4033);
        b.box(cx, 12.1, cz, 1.9, 0.45, 1.9, 0x15803d);
        b.box(cx, 12.55, cz, 1.2, 0.38, 1.2, 0x166534);
      }
      return true;
    }

    case 'lb9beiteddinepalace': {
      // Terraced Chouf hillside stone plinth & cypress-lined forecourt
      b.box(0, 0, 0, 12.8, 0.65, 11.2, 0x4d7c0f);
      b.box(0, 0.65, -0.2, 11.4, 0.75, 9.6, 0xd6cfc2); // palace terrace podium
      b.box(0, 1.4, 0.4, 10.4, 0.2, 8.2, 0xe7dcc8); // paved Dar al-Wusta courtyard

      const sandstone = 0xe8cfa2;
      const ablaqOchre = 0xc99652;
      const ablaqDark = 0x92400e;
      const roofRed = 0xb91c1c;

      // Central grand rear palace wing (2 stories with alternating ablaq stone stripes)
      b.box(0, 1.6, -3.2, 9.6, 4.4, 2.6, sandstone);
      b.box(0, 3.0, -3.2, 9.75, 0.35, 2.75, ablaqOchre);
      b.box(0, 4.4, -3.2, 9.75, 0.35, 2.75, ablaqDark);
      // Central raised diwan salon with iconic Lebanese triple-arch window facade & red-tile roof
      b.box(0, 6.0, -3.2, 4.8, 1.6, 2.4, sandstone);
      b.box(0, 7.6, -3.2, 5.2, 0.45, 2.8, roofRed);
      b.box(0, 8.05, -3.2, 3.8, 0.4, 2.0, 0x991b1b);

      // Flanking east & west courtyard arcade wings
      b.box(-4.3, 1.6, 0.4, 1.8, 3.4, 6.4, sandstone);
      b.box(4.3, 1.6, 0.4, 1.8, 3.4, 6.4, sandstone);
      b.box(-4.3, 3.2, 0.4, 1.9, 0.3, 6.5, ablaqOchre);
      b.box(4.3, 3.2, 0.4, 1.9, 0.3, 6.5, ablaqOchre);
      b.box(-4.3, 5.0, 0.4, 2.0, 0.35, 6.6, roofRed);
      b.box(4.3, 5.0, 0.4, 2.0, 0.35, 6.6, roofRed);

      // Ground-floor pointed arcade columns & warm lantern-lit recesses along rear wing
      for (const px of [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6]) {
        b.box(px, 1.6, -1.75, 0.35, 2.2, 0.35, 0xf5f5f4);
      }
      for (const wx of [-3.0, -1.8, -0.6, 0.6, 1.8, 3.0]) {
        b.box(wx, 1.85, -1.9, 0.72, 1.45, 0.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(wx, 4.0, -1.85, 0.65, 1.1, 0.25, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      }
      // Triple-arch upper salon windows
      for (const tx of [-1.2, 0, 1.2]) {
        b.box(tx, 6.25, -1.95, 0.75, 1.05, 0.25, 0xfef9c3, { emissive: 0xfbbf24, emissiveIntensity: 0.55 });
      }

      // Grand octagonal marble fountain in center of the courtyard
      b.box(0, 1.6, 0.8, 3.2, 0.45, 3.2, 0xf5f5f4);
      b.box(0, 1.95, 0.8, 2.5, 0.2, 2.5, 0x0ea5e9, { opacity: 0.88, emissive: 0x0284c7, emissiveIntensity: 0.25 });
      b.box(0, 2.15, 0.8, 0.55, 1.05, 0.55, 0xe7e5e4);
      b.box(0, 3.2, 0.8, 0.35, 0.6, 0.35, 0xbae6fd, { opacity: 0.85 });

      // Slender Chouf cypress trees flanking the front palace parapet
      for (const [cx, cz] of [
        [-5.4, 4.4],
        [5.4, 4.4],
        [-5.5, -3.4],
        [5.5, -3.4],
      ] as [number, number][]) {
        b.box(cx, 1.4, cz, 0.3, 0.8, 0.3, 0x5c4033);
        b.box(cx, 2.2, cz, 0.9, 2.6, 0.9, 0x166534);
        b.box(cx, 4.8, cz, 0.55, 1.3, 0.55, 0x15803d);
      }
      return true;
    }

    case 'lb9sidonseacastle': {
      // Sparkling southern Lebanese Mediterranean harbor waters
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x0369a1);
      b.box(0, 0.5, 0, 12.6, 0.14, 11.0, 0x0ea5e9, { opacity: 0.82 });

      const sandStone = 0xd6b582;
      const darkStone = 0xa88454;
      const graniteCol = 0x78716c;

      // Mainland Sidon harbor quay on the left
      b.box(-5.3, 0.5, 2.4, 2.2, 1.1, 4.8, 0xcab08a);
      // Iconic 80 m arched limestone causeway linking mainland quay to the offshore castle islet
      b.box(-2.4, 1.35, 2.0, 4.6, 0.45, 1.35, sandStone);
      b.box(-2.4, 1.8, 2.55, 4.6, 0.32, 0.22, darkStone);
      b.box(-2.4, 1.8, 1.45, 4.6, 0.32, 0.22, darkStone);
      for (const ax of [-3.9, -2.9, -1.9, -0.9]) {
        b.box(ax, 0.5, 2.0, 0.45, 0.9, 1.35, darkStone);
      }

      // Offshore rocky Phoenician islet with white surf ring
      b.box(2.2, 0.5, -0.4, 6.8, 0.75, 6.8, 0x78716c);
      b.box(2.2, 0.55, -0.4, 7.4, 0.18, 7.4, 0xe0f2fe, { opacity: 0.75 }); // crashing white waves

      // Crusader Sea Castle curtain ramparts
      b.box(2.2, 1.25, -0.4, 5.6, 2.8, 5.4, sandStone);
      b.box(2.2, 4.05, -0.4, 4.4, 0.4, 4.2, 0xb89668); // inner courtyard deck

      // Famous horizontally embedded Roman granite column ends protruding from sea wall!
      for (const cx of [0.4, 1.4, 2.4, 3.4, 4.4]) {
        b.box(cx, 2.3, 2.35, 0.36, 0.36, 0.35, graniteCol);
        b.box(cx, 3.1, 2.35, 0.36, 0.36, 0.35, graniteCol);
      }

      // Massive Square West Keep (Donjon) rising on the islet
      b.box(1.1, 1.25, -1.2, 2.9, 5.8, 2.9, sandStone);
      b.box(1.1, 7.05, -1.2, 3.1, 0.45, 3.1, darkStone); // crenellated parapet
      for (const mx of [0.0, 1.1, 2.2]) {
        b.box(mx, 7.5, -2.55, 0.45, 0.55, 0.35, sandStone);
        b.box(mx, 7.5, 0.15, 0.45, 0.55, 0.35, sandStone);
      }
      // Small arched keep windows
      b.box(1.1, 4.6, 0.25, 0.55, 0.95, 0.22, 0x1e293b);

      // Mamluk white-domed rooftop mosque on the eastern bastion
      b.box(3.5, 4.05, 0.3, 2.2, 1.6, 2.2, 0xe7dcc8);
      b.box(3.5, 5.65, 0.3, 1.65, 0.7, 1.65, 0xf8fafc);
      b.box(3.5, 6.35, 0.3, 1.05, 0.5, 1.05, 0xf1f5f9);
      b.box(3.5, 6.85, 0.3, 0.22, 0.55, 0.22, 0xf59e0b); // golden finial

      // Traditional wooden Sidon fishing boat bobbing in the turquoise harbor
      b.box(-2.8, 0.62, -2.2, 1.9, 0.45, 0.85, 0x92400e);
      b.box(-2.8, 1.05, -2.2, 1.4, 0.25, 0.65, 0xfef3c7);
      b.box(-2.8, 1.3, -2.2, 0.14, 1.45, 0.14, 0x78350f);
      return true;
    }

    case 'lb9anjarumayyadruins': {
      // Sun-drenched Bekaa Valley golden soil base & intersecting colonnaded Roman-Umayyad avenues
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xcab082);
      // Cardo Maximus & Decumanus Maximus stone-paved crossroads
      b.box(0, 0.55, 0, 2.8, 0.14, 11.0, 0xe7dcc8);
      b.box(0, 0.55, 1.4, 12.4, 0.14, 2.4, 0xe7dcc8);

      const paleLime = 0xf0e6d2;
      const redBrick = 0xb4532a;
      const trimStone = 0xd6c3a5;

      // Iconic two-story Umayyad Grand Palace arched facade in back (alternating limestone & red-brown brick!)
      b.box(0, 0.65, -3.4, 10.6, 0.45, 2.8, trimStone);
      // Ground-story arcade piers
      for (const px of [-4.5, -3.0, -1.5, 0, 1.5, 3.0, 4.5]) {
        b.box(px, 1.1, -2.6, 0.55, 2.4, 0.7, paleLime);
      }
      // Alternating limestone & terracotta brick entablature course
      b.box(0, 3.5, -2.6, 9.8, 0.42, 0.8, redBrick);
      b.box(0, 3.92, -2.6, 9.8, 0.48, 0.8, paleLime);
      // Second-story slender arcaded colonnade
      for (const px of [-4.5, -3.0, -1.5, 0, 1.5, 3.0, 4.5]) {
        b.box(px, 4.4, -2.6, 0.42, 2.1, 0.58, paleLime);
      }
      b.box(0, 6.5, -2.6, 9.8, 0.42, 0.72, redBrick);
      b.box(0, 6.92, -2.6, 9.8, 0.45, 0.75, paleLime);
      // Recessed ruined rear palace wall with alternating stripes
      b.box(0, 1.1, -4.3, 10.2, 2.8, 0.65, paleLime);
      b.box(0, 2.6, -4.3, 10.3, 0.38, 0.7, redBrick);

      // Iconic central Tetrapylon at the crossroads intersection (4 pedestals + 4 Corinthian columns each)
      for (const [tx, tz] of [
        [-1.9, 0.1],
        [1.9, 0.1],
        [-1.9, 2.8],
        [1.9, 2.8],
      ] as [number, number][]) {
        b.box(tx, 0.65, tz, 1.35, 0.75, 1.35, trimStone);
        for (const [ox, oz] of [
          [-0.38, -0.38],
          [0.38, -0.38],
          [-0.38, 0.38],
          [0.38, 0.38],
        ] as [number, number][]) {
          b.box(tx + ox, 1.4, tz + oz, 0.24, 2.4, 0.24, paleLime);
        }
        b.box(tx, 3.8, tz, 1.3, 0.38, 1.3, trimStone);
      }

      // Colonnaded merchant street columns flanking Decumanus
      for (const cx of [-4.6, -3.6, 3.6, 4.6]) {
        b.box(cx, 0.65, 0.0, 0.34, 2.5, 0.34, paleLime);
        b.box(cx, 0.65, 2.9, 0.34, 2.1, 0.34, paleLime);
      }
      // Small cypresses & olive shrubs along the Bekaa archaeological park
      for (const [ox, oz] of [
        [-5.4, -1.2],
        [5.4, -1.2],
        [5.2, 4.4],
      ] as [number, number][]) {
        b.box(ox, 0.55, oz, 0.3, 0.7, 0.3, 0x5c4033);
        b.box(ox, 1.25, oz, 1.1, 1.1, 1.1, 0x4d7c0f);
      }
      return true;
    }

    case 'lb9batrounphoenicianwall': {
      // Mediterranean turquoise sea on front-left & historic limestone town on back-right
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x0284c7);
      b.box(0, 0.5, 1.8, 12.6, 0.15, 7.4, 0x38bdf8, { opacity: 0.78 }); // sunlit coastal surf
      // White breaking waves crashing against the Phoenician sea wall
      for (const wx of [-4.2, -1.8, 0.8, 3.2]) {
        b.box(wx, 0.62, 1.85, 1.9, 0.22, 0.65, 0xf0f9ff, { opacity: 0.85 });
      }

      // Elevated coastal bedrock terrace behind the sea wall
      b.box(0.5, 0.5, -2.2, 11.8, 1.2, 6.4, 0xd6c3a5);

      // ICONIC 225 m PHOENICIAN SANDSTONE SEA WALL — sculpted natural dune rock + stacked ashlar blocks
      const sandGold = 0xd9a86c;
      const sandWarm = 0xc68e4d;
      const sandDark = 0x9a6b35;
      b.box(-0.6, 0.5, 0.9, 10.6, 3.2, 1.35, sandGold);
      b.box(-0.6, 1.5, 1.5, 10.4, 0.45, 0.35, sandDark); // horizontal weathered ashlar strata
      b.box(-0.6, 2.5, 1.5, 10.4, 0.42, 0.32, sandWarm);
      // Stepped natural quarried silhouette along top of the ancient barrier
      b.box(-3.6, 3.7, 0.9, 3.2, 0.95, 1.25, sandGold);
      b.box(0.4, 3.7, 0.9, 3.8, 0.65, 1.25, sandWarm);
      b.box(3.5, 3.7, 0.9, 2.2, 0.45, 1.25, sandGold);
      // Carved Phoenician sea-level wave notch
      b.box(-1.5, 0.7, 1.58, 2.6, 0.65, 0.25, 0x57534e);

      // Sheltered Batroun stone harbor quay & colorful fishing boats on right cove
      b.box(4.8, 0.5, 2.6, 2.6, 0.95, 3.2, 0xcab08a);
      b.box(2.5, 0.65, 3.4, 1.8, 0.4, 0.8, 0x2563eb);
      b.box(2.5, 1.02, 3.4, 1.3, 0.24, 0.6, 0xf8fafc);
      b.box(-2.8, 0.65, 3.8, 1.6, 0.38, 0.75, 0xdc2626);
      b.box(-2.8, 1.0, 3.8, 1.15, 0.22, 0.55, 0xfef3c7);

      // Historic northern Lebanese limestone houses & St. Stephen's bell tower behind the wall
      b.box(-3.4, 1.7, -2.6, 2.8, 2.8, 2.6, 0xf0e6d2);
      b.box(-3.4, 4.5, -2.6, 3.0, 0.65, 2.8, 0xb91c1c); // red-tile roof
      b.box(0.2, 1.7, -3.0, 3.2, 3.4, 2.8, 0xe7dcc8);
      b.box(0.2, 5.1, -3.0, 1.3, 2.2, 1.3, 0xe7dcc8); // cathedral belfry tower
      b.box(0.2, 7.3, -3.0, 1.5, 0.45, 1.5, 0xd97706);
      b.box(3.6, 1.7, -2.4, 2.4, 2.4, 2.4, 0xf0e6d2);
      b.box(3.6, 4.1, -2.4, 2.6, 0.55, 2.6, 0xc2410c);
      return true;
    }

    case 'lb9moussacastle': {
      // Pine-clad terraced Chouf mountainside
      b.box(0, 0, 0, 12.6, 0.65, 11.2, 0x3f6212);
      b.box(0, 0.65, -0.4, 10.6, 1.0, 8.8, 0x4d7c0f);
      b.box(0, 1.65, -0.6, 8.8, 0.9, 7.2, 0x78716c); // rocky hilltop foundation
      // Winding stone entry stair ramp up to the castle gate
      b.box(0, 0.65, 3.8, 2.4, 0.55, 2.6, 0xd6cfc2);
      b.box(0, 1.2, 2.8, 2.2, 0.7, 1.6, 0xe7dcc8);

      const warmStone = 0xe4cca0;
      const trimStone = 0xc5a36d;
      const darkArch = 0x451a03;

      // Central hand-built neo-medieval limestone keep
      b.box(0, 2.55, -0.6, 6.2, 4.4, 4.8, warmStone);
      b.box(0, 6.95, -0.6, 6.45, 0.4, 5.05, trimStone);
      // Crenellated battlements along central roofline
      for (const mx of [-2.4, -1.2, 0, 1.2, 2.4]) {
        b.box(mx, 7.35, 1.8, 0.55, 0.55, 0.35, warmStone);
        b.box(mx, 7.35, -3.0, 0.55, 0.55, 0.35, warmStone);
      }

      // Four signature crenellated cylindrical corner turrets (approximated with stepped octagonal blocks)
      for (const [tx, tz, th] of [
        [-3.2, 1.8, 5.8],
        [3.2, 1.8, 5.8],
        [-3.2, -3.0, 6.6],
        [3.2, -3.0, 6.6],
      ] as [number, number, number][]) {
        b.box(tx, 2.55, tz, 1.9, th, 1.9, warmStone);
        b.box(tx, 2.55 + th, tz, 2.15, 0.45, 2.15, trimStone);
        b.box(tx, 3.0 + th, tz, 1.45, 0.55, 1.45, warmStone);
        // Pointed medieval turret spirelet/cap
        b.box(tx, 3.55 + th, tz, 0.9, 0.6, 0.9, 0xb91c1c);
      }

      // Upper central domed watchtower crowning the castle
      b.box(0, 7.35, -0.8, 2.6, 2.2, 2.6, warmStone);
      b.box(0, 9.55, -0.8, 2.0, 0.8, 2.0, trimStone);
      b.box(0, 10.35, -0.8, 1.2, 0.55, 1.2, 0xe7dcc8);
      // Lebanese red-and-white flag mast on the summit
      b.box(0, 10.9, -0.8, 0.14, 1.5, 0.14, 0xd4d4d8);
      b.box(0.55, 11.75, -0.8, 0.95, 0.55, 0.12, 0xdc2626);
      b.box(0.55, 11.9, -0.8, 0.95, 0.22, 0.14, 0xf8fafc);

      // Arched folk-museum entry gate & glowing arched windows
      b.box(0, 2.55, 1.85, 1.5, 2.1, 0.3, darkArch);
      b.box(0, 2.8, 1.8, 1.0, 1.6, 0.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      for (const wx of [-1.8, 1.8]) {
        b.box(wx, 4.8, 1.82, 0.65, 1.05, 0.25, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      }

      // Chouf mountain umbrella pines around base
      for (const [px, pz] of [
        [-5.2, 3.2],
        [5.2, 3.0],
        [-5.3, -2.4],
        [5.3, -2.6],
      ] as [number, number][]) {
        b.box(px, 0.65, pz, 0.35, 2.1, 0.35, 0x5c4033);
        b.box(px, 2.75, pz, 2.0, 0.65, 2.0, 0x166534);
        b.box(px, 3.4, pz, 1.3, 0.45, 1.3, 0x15803d);
      }
      return true;
    }

    case 'lb9deirelqamar': {
      // Historic terraced Mount Lebanon Midan square
      b.box(0, 0, 0, 12.8, 0.6, 11.4, 0x4d7c0f);
      b.box(0, 0.6, 0.4, 11.6, 0.55, 9.8, 0xd6cfc2); // golden-stone paved square
      b.box(0, 1.15, -2.2, 11.4, 0.85, 4.4, 0xcab89b); // elevated upper village terrace

      // Central Midan stone fountain
      b.box(0, 1.15, 2.2, 2.4, 0.45, 2.4, 0xe7dcc8);
      b.box(0, 1.5, 2.2, 1.8, 0.16, 1.8, 0x38bdf8, { opacity: 0.88 });
      b.box(0, 1.66, 2.2, 0.45, 0.95, 0.45, 0xf5f5f4);

      const goldenStone = 0xe8d2a6;
      const terracotta = 0xc2410c;
      const brightTile = 0xdc2626;

      // Iconic Red-Roofed Triple-Arched Lebanese Stone Mansions (Left & Back-Center)
      const mansions: [number, number, number, number, number, number][] = [
        [-3.6, 2.0, -2.6, 3.6, 3.0, 3.0],
        [0.1, 2.0, -3.0, 3.2, 3.4, 2.8],
        [-4.2, 1.15, 1.6, 2.8, 2.6, 3.2],
      ];
      for (const [mx, my, mz, mw, mh, md] of mansions) {
        b.box(mx, my, mz, mw, mh, md, goldenStone);
        // Pitched red terracotta tile roofs
        b.box(mx, my + mh, mz, mw + 0.35, 0.55, md + 0.35, terracotta);
        b.box(mx, my + mh + 0.55, mz, mw - 0.55, 0.55, md - 0.55, brightTile);
        b.box(mx, my + mh + 1.1, mz, mw - 1.4, 0.42, md - 1.4, terracotta);
        // Triple-arched sunlit Lebanese veranda windows
        for (const ox of [-0.85, 0, 0.85]) {
          b.box(mx + ox, my + mh - 1.2, mz + md * 0.5 + 0.04, 0.52, 0.92, 0.16, 0xfef08a, {
            emissive: 0xf59e0b,
            emissiveIntensity: 0.4,
          });
        }
      }

      // 1493 Fakhreddine Mosque & slender octagonal stone minaret on the right side of Midan
      b.box(3.8, 1.15, -0.4, 3.4, 2.8, 3.8, 0xe7dcc8);
      b.box(3.8, 3.95, -0.4, 2.2, 0.85, 2.2, 0xf5f5f4); // white dome drum
      b.box(3.8, 4.8, -0.4, 1.4, 0.55, 1.4, 0xe2e8f0);
      // Iconic octagonal minaret
      b.box(4.6, 1.15, 1.8, 1.15, 6.2, 1.15, goldenStone);
      b.box(4.6, 7.35, 1.8, 1.45, 0.38, 1.45, 0xcab08a); // sherefe balcony
      b.box(4.6, 7.73, 1.8, 0.85, 1.45, 0.85, 0xf0e6d2);
      b.box(4.6, 9.18, 1.8, 0.5, 0.65, 0.5, 0xd97706);

      // Stone arcade shops & warm lanterns along front edge
      for (const [cx, cz] of [
        [-2.0, 4.2],
        [2.4, 4.2],
      ] as [number, number][]) {
        b.box(cx, 1.15, cz, 0.28, 1.1, 0.28, 0x5c4033);
        b.box(cx, 2.25, cz, 1.2, 1.2, 1.2, 0x15803d);
      }
      return true;
    }

    case 'lb9mzaarkfardebian': {
      // High-alpine Keserwan snow base & ski piste valley
      b.box(0, 0, 0, 12.8, 0.6, 11.4, 0xe2e8f0);
      b.box(0, 0.6, 1.6, 11.8, 0.28, 7.2, 0xf8fafc); // groomed lower snow slope

      const snowBright = 0xf8fafc;
      const snowShadow = 0xcbd5e1;
      const rockSlate = 0x64748b;

      // Towering 2,465 m Mzaar snow-blanketed twin peaks in background
      b.box(-2.4, 0.6, -2.6, 7.4, 2.4, 5.4, rockSlate);
      b.box(-2.4, 3.0, -2.7, 6.2, 2.2, 4.5, snowShadow);
      b.box(-2.4, 5.2, -2.8, 4.6, 2.0, 3.5, snowBright);
      b.box(-2.4, 7.2, -2.9, 2.8, 1.6, 2.3, snowBright);
      b.box(-2.4, 8.8, -2.9, 1.3, 1.0, 1.2, 0xffffff);

      // Secondary Ouyoune el Simane snow ridge on right
      b.box(3.2, 0.6, -2.8, 5.6, 2.1, 4.8, rockSlate);
      b.box(3.2, 2.7, -2.9, 4.4, 1.9, 3.8, snowShadow);
      b.box(3.2, 4.6, -3.0, 3.0, 1.6, 2.7, snowBright);
      b.box(3.2, 6.2, -3.0, 1.6, 1.1, 1.5, 0xffffff);

      // Groomed blue-white alpine ski run cascading diagonally down the slope
      b.box(-1.0, 4.4, -0.6, 2.6, 0.45, 2.0, 0xe0f2fe);
      b.box(0.4, 2.8, 0.8, 3.0, 0.45, 2.2, 0xbae6fd);
      b.box(1.4, 1.2, 2.4, 3.6, 0.35, 2.4, 0xe0f2fe);

      // Ski chairlift steel pylons & suspended colorful lift chairs climbing Mzaar peak!
      for (const [lx, ly, lz] of [
        [-0.4, 0.88, 3.8],
        [-1.4, 2.5, 1.2],
        [-2.3, 5.2, -1.2],
      ] as [number, number, number][]) {
        b.box(lx, ly, lz, 0.25, 2.6, 0.25, 0x475569);
        b.box(lx, ly + 2.5, lz, 1.4, 0.2, 0.22, 0x334155);
      }
      // Hanging red & blue ski lift chairs
      b.box(-0.9, 3.7, 2.4, 0.55, 0.48, 0.42, 0xdc2626);
      b.box(-1.85, 5.4, 0.0, 0.55, 0.48, 0.42, 0x0284c7);

      // Cozy Kfardebian alpine timber ski chalet with pitched snowy roof & warm hearth glow
      b.box(3.6, 0.88, 2.6, 3.2, 2.0, 2.6, 0x92400e);
      b.box(3.6, 2.88, 2.6, 3.6, 0.55, 3.0, 0xf8fafc); // snow-laden eaves
      b.box(3.6, 3.43, 2.6, 2.4, 0.55, 2.2, 0xe2e8f0);
      b.box(3.6, 1.4, 3.92, 1.4, 0.85, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });

      // Iconic snow-dusted Lebanese Cedars (flat layered dark-emerald canopies with white snow caps!)
      for (const [cx, cy, cz] of [
        [-4.5, 0.88, 2.8],
        [-3.4, 0.88, 4.1],
        [4.8, 0.88, -0.2],
      ] as [number, number, number][]) {
        b.box(cx, cy, cz, 0.36, 1.8, 0.36, 0x5c4033);
        b.box(cx, cy + 1.5, cz, 2.2, 0.42, 2.2, 0x14532d);
        b.box(cx, cy + 1.92, cz, 2.0, 0.16, 2.0, 0xf8fafc);
        b.box(cx, cy + 2.25, cz, 1.5, 0.38, 1.5, 0x166534);
        b.box(cx, cy + 2.63, cz, 1.3, 0.16, 1.3, 0xffffff);
      }
      return true;
    }

    // ==========================================
    // 🇸🇾 SYRIA (+8)
    // ==========================================
    case 'sy9apameacardo': {
      // Sun-baked Orontes plateau base & grand 2 km Roman polygonal paved Cardo Maximus
      b.box(0, 0, 0, 12.8, 0.55, 11.6, 0xcab082);
      b.box(0, 0.55, 0, 4.4, 0.18, 11.4, 0xe7dcc8); // broad chariot thoroughfare
      b.box(0, 0.73, 0, 0.45, 0.06, 11.2, 0xd6c3a5); // stone curb seams
      // Raised flanking colonnade portico walkways
      b.box(-3.6, 0.55, 0, 2.8, 0.45, 11.0, 0xd6c3a5);
      b.box(3.6, 0.55, 0, 2.8, 0.45, 11.0, 0xd6c3a5);

      const travertine = 0xf0e4ce;
      const spiralShadow = 0xc9b18a;
      const capGold = 0xd6b888;

      // Iconic rows of TWISTED SPIRAL-FLUTED Corinthian columns lining both sides of the Cardo!
      const zPositions = [-4.4, -2.6, -0.8, 1.0, 2.8, 4.6];
      for (let i = 0; i < zPositions.length; i++) {
        const cz = zPositions[i];
        for (const side of [-1, 1]) {
          const cx = side * 2.85;
          // Square Roman plinth pedestal
          b.box(cx, 1.0, cz, 0.85, 0.75, 0.85, capGold);
          // Helical spiral-fluted shaft constructed from alternating offset/shaded stone rings!
          for (let s = 0; s < 6; s++) {
            const ox = (s % 2 === 0 ? 0.07 : -0.07) * side;
            const oz = s % 3 === 0 ? 0.06 : -0.05;
            b.box(cx + ox, 1.75 + s * 0.62, cz + oz, 0.56, 0.62, 0.56, s % 2 === 0 ? travertine : spiralShadow);
          }
          // Flared Corinthian capital
          b.box(cx, 5.47, cz, 0.88, 0.48, 0.88, capGold);
        }
      }

      // Continuous carved Roman stone architrave spanning the standing sections
      b.box(-2.85, 5.95, -1.7, 0.95, 0.65, 6.6, travertine);
      b.box(-2.85, 6.6, -1.7, 1.1, 0.35, 6.8, capGold);
      b.box(2.85, 5.95, 0.1, 0.95, 0.65, 6.6, travertine);
      b.box(2.85, 6.6, 0.1, 1.1, 0.35, 6.8, capGold);

      // Monumental tall votive column rising proudly near the north end of the avenue
      b.box(-4.4, 1.0, -3.5, 1.35, 1.1, 1.35, capGold);
      b.box(-4.4, 2.1, -3.5, 0.78, 5.8, 0.78, travertine);
      b.box(-4.4, 7.9, -3.5, 1.15, 0.55, 1.15, capGold);

      // Low fallen column drums & wild Mediterranean grass tufts on outer verge
      b.box(4.8, 0.55, -3.2, 1.35, 0.55, 0.55, spiralShadow);
      b.box(-5.1, 0.55, 3.6, 1.2, 0.45, 1.2, 0x65a30d);
      b.box(5.1, 0.55, 3.8, 1.4, 0.45, 1.4, 0x65a30d);
      return true;
    }

    case 'sy9saladincitadel': {
      // Dramatic deep wooded ravine base
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x365314);
      const cliffDark = 0x57534e;
      const cliffMid = 0x78716c;
      const castleStone = 0xd6c3a5;
      const keepWarm = 0xe7dcc8;

      // Foreground plateau rim (East approach side, separated by the 28 m rock-cut moat!)
      b.box(0, 0.55, 4.3, 10.6, 5.2, 2.4, cliffMid);
      b.box(0, 5.75, 4.3, 10.4, 0.35, 2.2, 0x65a30d); // forested ridge rim

      // Deep hand-carved limestone gorge floor running straight across z = 1.4
      b.box(0, 0.55, 1.4, 12.2, 0.45, 3.4, 0x44403c);

      // THE ICONIC 28-METER LIVING-ROCK NEEDLE standing isolated inside the carved chasm!
      b.box(0, 1.0, 1.4, 1.15, 5.1, 1.15, cliffDark);
      b.box(0, 1.0, 1.4, 1.45, 1.5, 1.45, cliffMid); // wider weathered base
      b.box(0, 6.1, 1.4, 0.95, 0.4, 0.95, 0xa8a29e); // carved bridge-pier cap

      // Narrow timber-and-stone drawbridge spanning from plateau over the needle to the fortress gate!
      b.box(0, 6.3, 1.4, 1.25, 0.32, 4.8, 0x92400e);
      b.box(-0.55, 6.62, 1.4, 0.14, 0.35, 4.6, 0x78350f);
      b.box(0.55, 6.62, 1.4, 0.14, 0.35, 4.6, 0x78350f);

      // Sheer limestone spur cliff on the fortress side (back half)
      b.box(0, 0.55, -2.8, 10.4, 5.6, 5.2, cliffMid);
      b.box(0, 0.55, -2.4, 11.2, 3.4, 4.4, cliffDark);

      // Massive Crusader-Byzantine-Ayyubid curtain ramparts & central rusticated East Keep!
      b.box(0, 6.15, -2.8, 9.2, 2.6, 4.2, castleStone);
      // Monumental square central Donjon (East Keep) towering directly above the needle bridge
      b.box(0, 6.15, -2.1, 3.6, 5.2, 3.2, keepWarm);
      b.box(0, 11.35, -2.1, 3.85, 0.42, 3.45, castleStone);
      for (const mx of [-1.4, -0.45, 0.45, 1.4]) {
        b.box(mx, 11.77, -0.45, 0.48, 0.5, 0.35, keepWarm);
      }
      // Flanking square bastion towers & recessed fortress gate
      b.box(-3.8, 6.15, -2.2, 2.0, 3.8, 2.4, keepWarm);
      b.box(3.8, 6.15, -2.2, 2.0, 3.8, 2.4, keepWarm);
      b.box(0, 6.6, -0.45, 1.1, 1.6, 0.25, 0x1c1917); // arched portal

      // Coastal mountain pines clinging to the ravine floor & flanks
      for (const [px, py, pz] of [
        [-4.8, 1.0, 1.6],
        [4.8, 1.0, 1.4],
        [-4.2, 6.1, 4.4],
        [4.2, 6.1, 4.4],
      ] as [number, number, number][]) {
        b.box(px, py, pz, 0.3, 1.1, 0.3, 0x5c4033);
        b.box(px, py + 1.1, pz, 1.35, 1.0, 1.35, 0x15803d);
      }
      return true;
    }

    case 'sy9stsimeonbasilica': {
      // Rocky northern Syrian limestone ridge dotted with silver-green olive trees
      b.box(0, 0, 0, 12.8, 0.6, 11.4, 0xb8ad98);
      b.box(0, 0.6, 0, 11.2, 0.45, 10.0, 0xd6cfc2); // terraced sanctuary platform

      const syrianLime = 0xe9dec8;
      const carvedGold = 0xd4be96;
      const darkStone = 0xa89678;

      // CRUCIFORM PLAN: Four radiating three-aisled basilica arms meeting at the central octagon!
      // Central Octagonal Martyrion walls & open-air court
      b.box(0, 1.05, 0, 4.0, 0.25, 4.0, 0xf5f0e6);
      for (const [ax, az] of [
        [-1.85, -1.85],
        [1.85, -1.85],
        [-1.85, 1.85],
        [1.85, 1.85],
      ] as [number, number][]) {
        b.box(ax, 1.05, az, 0.95, 4.2, 0.95, syrianLime);
        b.box(ax, 5.25, az, 1.1, 0.4, 1.1, carvedGold);
      }
      // Four grand soaring arches linking the central octagon piers
      b.box(0, 4.4, -1.9, 3.2, 0.95, 0.65, carvedGold);
      b.box(0, 4.4, 1.9, 3.2, 0.95, 0.65, carvedGold);
      b.box(-1.9, 4.4, 0, 0.65, 0.95, 3.2, carvedGold);
      b.box(1.9, 4.4, 0, 0.65, 0.95, 3.2, carvedGold);

      // LEGENDARY PILLAR OF ST. SIMEON STYLITES at the heart of the central octagon!
      b.box(0, 1.3, 0, 1.35, 0.75, 1.35, darkStone);
      b.box(0, 2.05, 0, 0.85, 2.1, 0.85, carvedGold);
      b.box(0, 4.15, 0, 0.65, 0.55, 0.65, syrianLime); // weathered sacred column stub

      // East Basilica Arm with iconic curving triple-arched apse
      b.box(3.5, 1.05, -1.35, 3.4, 3.6, 0.55, syrianLime);
      b.box(3.5, 1.05, 1.35, 3.4, 3.6, 0.55, syrianLime);
      b.box(5.1, 1.05, 0, 0.75, 4.0, 2.6, carvedGold); // semicircular apse exterior

      // West & North Basilica ruined colonnaded nave arms
      b.box(-3.5, 1.05, -1.35, 3.2, 3.2, 0.55, syrianLime);
      b.box(-3.5, 1.05, 1.35, 3.2, 3.2, 0.55, syrianLime);
      b.box(-1.35, 1.05, -3.5, 0.55, 3.1, 2.8, syrianLime);
      b.box(1.35, 1.05, -3.5, 0.55, 3.1, 2.8, syrianLime);

      // Iconic Southern Triple-Arched Carved Portal Facade (front!)
      b.box(-1.55, 1.05, 3.8, 0.65, 3.6, 0.7, syrianLime);
      b.box(-0.55, 1.05, 3.8, 0.5, 3.6, 0.7, syrianLime);
      b.box(0.55, 1.05, 3.8, 0.5, 3.6, 0.7, syrianLime);
      b.box(1.55, 1.05, 3.8, 0.65, 3.6, 0.7, syrianLime);
      b.box(0, 4.65, 3.8, 4.1, 0.75, 0.8, carvedGold);
      b.box(0, 5.4, 3.8, 2.6, 0.55, 0.7, syrianLime); // triangular carved gable pediment

      // Ancient olive trees around the hilltop ruins
      for (const [ox, oz] of [
        [-4.8, 3.8],
        [4.8, 3.8],
        [-4.8, -3.8],
        [4.8, -3.8],
      ] as [number, number][]) {
        b.box(ox, 0.6, oz, 0.3, 0.85, 0.3, 0x5c4033);
        b.box(ox, 1.45, oz, 1.25, 0.95, 1.25, 0x65a30d);
      }
      return true;
    }

    case 'sy9ugaritruins': {
      // Raised Ras Shamra Bronze Age tell mound overlooking a turquoise coastal strip
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xcab082);
      b.box(0, 0.55, 4.6, 12.4, 0.16, 1.8, 0x0ea5e9, { opacity: 0.82 }); // Mediterranean coastal horizon
      b.box(0, 0.55, -0.6, 11.2, 0.85, 8.2, 0xb89c72); // stepped archaeological tell

      const ashlar = 0xe2d2b5;
      const ashlarDark = 0xbca47d;

      // Iconic Bronze Age Corbelled Triangular Postern Stone Gate & Defensive Wall (front-left)
      b.box(-3.2, 1.4, 1.8, 3.6, 2.8, 1.8, ashlar);
      b.box(-3.2, 1.4, 2.55, 1.35, 1.9, 0.65, 0x292524); // dark corbelled postern passage
      b.box(-3.2, 3.3, 2.55, 0.85, 0.5, 0.65, 0x292524); // stepped triangular vault apex
      b.box(-3.2, 4.2, 1.8, 3.8, 0.35, 1.95, ashlarDark);

      // Excavated 65-room Royal Palace courtyard maze & columned portico (center & back)
      b.box(1.4, 1.4, -1.6, 7.6, 0.3, 5.2, 0xd6c3a5);
      // Courtyard perimeter ashlar walls
      b.box(1.4, 1.7, -4.0, 7.6, 2.0, 0.55, ashlar);
      b.box(-2.2, 1.7, -1.6, 0.55, 1.8, 4.8, ashlar);
      b.box(5.0, 1.7, -1.6, 0.55, 2.1, 4.8, ashlar);
      b.box(1.4, 1.7, 0.8, 4.4, 1.4, 0.55, ashlarDark);
      // Royal Palace twin courtyard stone pillars & archive room partitions
      b.box(0.0, 1.7, -1.4, 0.52, 2.2, 0.52, ashlar);
      b.box(2.2, 1.7, -1.4, 0.52, 2.2, 0.52, ashlar);
      b.box(3.4, 1.7, -2.6, 0.42, 1.5, 2.4, ashlarDark);

      // Monumental Sculptural Ugaritic Cuneiform Alphabet Clay Tablet Display!
      b.box(2.6, 1.7, 2.2, 3.2, 3.8, 0.75, 0xc27848); // baked terracotta clay tablet
      b.box(2.6, 1.5, 2.2, 3.6, 0.35, 1.1, 0x78350f); // stone museum plinth
      // Three rows of crisp wedge-shaped cuneiform script marks across the tablet face
      for (const ry of [4.6, 3.6, 2.6]) {
        for (const rx of [1.5, 2.15, 2.8, 3.45]) {
          b.box(rx, ry, 2.6, 0.38, 0.24, 0.14, 0x451a03);
          b.box(rx + 0.14, ry - 0.16, 2.6, 0.14, 0.28, 0.14, 0x7c2d12);
        }
      }
      return true;
    }

    case 'sy9arwadisland': {
      // Open Mediterranean Sea surrounding Syria's sole inhabited fortified island!
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x0369a1);
      b.box(0, 0.5, 0, 12.6, 0.14, 11.0, 0x0284c7, { opacity: 0.85 });
      // Ring of white Mediterranean surf wrapping the oval reef
      b.box(0, 0.58, 0, 10.4, 0.14, 8.2, 0xe0f2fe, { opacity: 0.72 });

      // Megalithic Phoenician dark-sandstone coastal sea ramparts ringing the entire island
      b.box(0, 0.55, 0, 9.4, 1.25, 7.2, 0x8f7455);
      b.box(0, 1.8, 0, 8.8, 0.35, 6.6, 0xcab08a);

      // Central Crusader-Ayyubid Island Citadel rising above the crowded old town
      const fortStone = 0xdcb987;
      const fortTrim = 0xb58d5a;
      b.box(-0.4, 2.15, -0.5, 4.2, 2.9, 3.4, fortStone);
      b.box(-2.2, 2.15, -1.9, 1.35, 3.8, 1.35, fortTrim);
      b.box(1.4, 2.15, -1.9, 1.35, 3.8, 1.35, fortTrim);
      b.box(-0.4, 5.05, -0.5, 2.2, 1.6, 2.0, fortStone); // central watch keep
      b.box(-0.4, 6.65, -0.5, 2.4, 0.35, 2.2, fortTrim);

      // Densely packed flat-roofed Mediterranean white & ochre island houses
      const houses: [number, number, number, number, number, number][] = [
        [-3.4, 2.15, 1.6, 1.5, 1.5, 1.4, ],
        [-1.6, 2.15, 2.0, 1.6, 1.35, 1.5],
        [0.4, 2.15, 2.1, 1.5, 1.6, 1.4],
        [2.6, 2.15, 1.4, 1.6, 1.45, 1.6],
        [3.1, 2.15, -1.2, 1.5, 1.7, 1.8],
        [-3.4, 2.15, -0.8, 1.4, 1.6, 1.6],
      ];
      houses.forEach(([hx, hy, hz, hw, hh, hd], idx) => {
        b.box(hx, hy, hz, hw, hh, hd, idx % 2 === 0 ? 0xf5f0e6 : 0xe7d2b0);
        b.box(hx, hy + hh, hz, hw + 0.1, 0.2, hd + 0.1, idx % 3 === 0 ? 0x0284c7 : 0xc2410c);
      });

      // Traditional Arwad wooden boatyard & hand-built sailing dhows docked in the eastern harbor
      for (const [bx, bz, col] of [
        [4.8, 2.8, 0x92400e],
        [2.4, 4.3, 0xb45309],
        [-3.6, 4.2, 0x78350f],
      ] as [number, number, number][]) {
        b.box(bx, 0.64, bz, 1.75, 0.42, 0.72, col);
        b.box(bx, 1.06, bz, 0.12, 1.45, 0.12, 0xd6cfc2);
        b.box(bx + 0.25, 1.45, bz, 0.7, 0.95, 0.1, 0xf8fafc); // lateen sail
      }
      return true;
    }

    case 'sy9serjilladeadcities': {
      // Rolling silver-gold limestone massif hills of Jabal Zawiya
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xb7aa8d);
      b.box(0, 0.55, -0.4, 11.4, 0.45, 9.6, 0xcfc4ac);

      const silverLime = 0xe7e0d0;
      const weatheredLime = 0xc9beaa;
      const darkVoid = 0x292524;

      // Iconic 473 CE Serjilla Public Bathhouse (intact gabled Byzantine stone hall on left!)
      b.box(-2.8, 1.0, 0.6, 4.2, 3.4, 3.6, silverLime);
      // Crisp triangular Syrian Byzantine stone gable pediments front & back
      b.box(-2.8, 4.4, 2.15, 3.6, 0.65, 0.45, weatheredLime);
      b.box(-2.8, 5.05, 2.15, 2.4, 0.6, 0.45, silverLime);
      b.box(-2.8, 5.65, 2.15, 1.2, 0.55, 0.45, weatheredLime);
      b.box(-2.8, 4.4, -0.95, 3.6, 0.65, 0.45, weatheredLime);
      b.box(-2.8, 5.05, -0.95, 2.4, 0.6, 0.45, silverLime);
      // Arched doorways & square carved lintel windows
      b.box(-2.8, 1.0, 2.42, 1.15, 1.9, 0.25, darkVoid);
      b.box(-4.0, 2.4, 2.42, 0.6, 0.85, 0.22, darkVoid);
      b.box(-1.6, 2.4, 2.42, 0.6, 0.85, 0.22, darkVoid);

      // Remarkably preserved 2-Story Colonnaded Portico Limestone Villa (right-back)
      b.box(2.6, 1.0, -1.6, 4.6, 4.2, 3.0, silverLime);
      b.box(2.6, 2.9, 0.25, 4.6, 0.35, 1.25, weatheredLime); // upper veranda slab
      b.box(2.6, 5.1, 0.25, 4.6, 0.4, 1.25, weatheredLime); // cornice
      // Double-story stone loggia columns
      for (const cx of [0.8, 2.0, 3.2, 4.4]) {
        b.box(cx, 1.0, 0.65, 0.36, 1.9, 0.36, silverLime);
        b.box(cx, 3.25, 0.65, 0.32, 1.85, 0.32, silverLime);
      }
      // Stone olive oil press basin in foreground courtyard
      b.box(2.4, 1.0, 2.8, 1.8, 0.75, 1.8, weatheredLime);
      b.box(2.4, 1.55, 2.8, 1.1, 0.3, 1.1, 0x57534e);

      // Ancient gnarled Syrian olive groves scattered across the Dead City
      for (const [ox, oz] of [
        [-5.1, -3.4],
        [-0.4, -3.8],
        [5.0, 3.2],
        [-4.8, 3.8],
      ] as [number, number][]) {
        b.box(ox, 0.55, oz, 0.34, 1.05, 0.34, 0x5c4033);
        b.box(ox, 1.6, oz, 1.55, 1.05, 1.55, 0x65a30d);
        b.box(ox, 2.55, oz, 1.0, 0.5, 1.0, 0x84cc16);
      }
      return true;
    }

    case 'sy9bloudanterraces': {
      // Anti-Lebanon stepped highland terraces rising from valley floor to snowy ridge
      b.box(0, 0, 0, 12.8, 0.6, 11.4, 0x65a30d);
      const wallStone = 0xd6cfc2;
      const terraceGrass = 0x4d7c0f;

      // Four stepped dry-stone agricultural orchard terraces climbing back
      const terraces: [number, number, number, number][] = [
        [0.6, 2.8, 3.2, 0.9],
        [1.5, 0.4, 3.0, 1.1],
        [2.6, -2.0, 2.8, 1.2],
        [3.8, -4.0, 2.4, 1.4],
      ];
      for (const [ty, tz, td, th] of terraces) {
        b.box(0, ty, tz, 11.8, th, td, terraceGrass);
        b.box(0, ty, tz + td * 0.5, 11.8, th, 0.45, wallStone); // dry-stone retaining wall face
      }

      // Cool mountain spring irrigation channel stepping down the center
      b.box(0.2, 1.5, 3.0, 0.9, 0.14, 3.0, 0x38bdf8, { opacity: 0.85 });
      b.box(0.2, 2.6, 0.5, 0.85, 0.14, 2.8, 0x38bdf8, { opacity: 0.85 });

      // Lush Bloudan cherry, pink-blossom apricot & apple orchard trees on terraces
      const orchardTrees: [number, number, number, number][] = [
        [-4.2, 1.5, 2.8, 0x16a34a],
        [-2.0, 1.5, 3.0, 0xf472b6], // spring cherry blossom
        [2.4, 1.5, 2.9, 0x22c55e],
        [4.5, 1.5, 2.7, 0xf9a8d4],
        [-3.8, 2.6, 0.5, 0x15803d],
        [3.6, 2.6, 0.4, 0x16a34a],
        [-4.5, 3.8, -1.8, 0xf472b6],
        [4.6, 3.8, -1.9, 0x15803d],
      ];
      for (const [tx, ty, tz, leafCol] of orchardTrees) {
        b.box(tx, ty, tz, 0.28, 0.95, 0.28, 0x5c4033);
        b.box(tx, ty + 0.95, tz, 1.35, 1.05, 1.35, leafCol);
      }

      // Traditional white-stone red-roofed Anti-Lebanon highland villas perched on terrace 3
      b.box(-1.8, 3.8, -2.0, 3.0, 2.1, 2.2, 0xf5f5f4);
      b.box(-1.8, 5.9, -2.0, 3.3, 0.55, 2.5, 0xb91c1c);
      b.box(-1.8, 4.4, -0.88, 1.4, 0.8, 0.15, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });

      b.box(2.0, 3.8, -2.1, 2.6, 1.85, 2.0, 0xf0e6d2);
      b.box(2.0, 5.65, -2.1, 2.9, 0.5, 2.3, 0xc2410c);

      // Towering snow-dusted Anti-Lebanon limestone peaks along the rear skyline
      b.box(-3.2, 5.2, -4.4, 5.4, 2.6, 2.0, 0x94a3b8);
      b.box(-3.2, 7.8, -4.4, 3.2, 1.1, 1.6, 0xf8fafc);
      b.box(2.8, 5.2, -4.4, 5.6, 3.0, 2.0, 0x78716c);
      b.box(2.8, 8.2, -4.4, 3.4, 1.25, 1.6, 0xf8fafc);
      return true;
    }

    case 'sy9azmpalace': {
      // Enclosed Old Damascus marble-paved Haremlik courtyard
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0xd6cfc2);
      b.box(0, 0.55, 0.2, 11.2, 0.2, 9.6, 0xf5f0e6); // patterned courtyard paving

      // SIGNATURE DAMASCENE ABLAQUE STRIPED MASONRY (alternating black basalt, cream limestone & ochre!)
      const basalt = 0x27272a;
      const lime = 0xf5f0e6;
      const ochre = 0xd99b52;

      // Grand rear reception wing with soaring central pointed Iwan arch
      for (let i = 0; i < 8; i++) {
        const stripeCol = i % 3 === 0 ? basalt : i % 3 === 1 ? lime : ochre;
        // Left & right wings flanking the open central iwan
        b.box(-3.5, 0.75 + i * 0.62, -3.4, 3.4, 0.62, 2.6, stripeCol);
        b.box(3.5, 0.75 + i * 0.62, -3.4, 3.4, 0.62, 2.6, stripeCol);
        // Back wall behind the recessed iwan
        b.box(0, 0.75 + i * 0.62, -4.3, 3.8, 0.62, 0.85, stripeCol);
      }
      // Soaring central Iwan upper arch spandrel & richly lit Damascus divan interior
      b.box(0, 5.2, -2.5, 3.8, 1.1, 1.2, lime);
      b.box(0, 6.3, -2.5, 4.1, 0.45, 1.35, basalt);
      b.box(0, 5.7, -3.4, 10.6, 0.45, 2.8, ochre);
      b.box(0, 0.9, -3.6, 2.8, 3.6, 0.4, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 }); // glowing iwan hall

      // Flanking striped courtyard arcades on left & right sides
      for (let i = 0; i < 5; i++) {
        const stripeCol = i % 2 === 0 ? lime : basalt;
        b.box(-4.9, 0.75 + i * 0.6, 0.8, 1.3, 0.6, 6.2, stripeCol);
        b.box(4.9, 0.75 + i * 0.6, 0.8, 1.3, 0.6, 6.2, stripeCol);
      }
      // Graceful courtyard domes rising above the palace wings
      b.box(-3.5, 6.15, -3.4, 2.0, 0.95, 2.0, 0xe7e5e4);
      b.box(3.5, 6.15, -3.4, 2.0, 0.95, 2.0, 0xe7e5e4);

      // Rectangular marble reflecting pool & bubbling fountain in center of courtyard
      b.box(0, 0.75, 1.2, 4.6, 0.42, 3.2, 0xf8fafc);
      b.box(0, 1.05, 1.2, 3.9, 0.18, 2.5, 0x06b6d4, { opacity: 0.88, emissive: 0x0891b2, emissiveIntensity: 0.25 });
      b.box(0, 1.23, 1.2, 0.42, 0.85, 0.42, 0xe0f2fe, { opacity: 0.85 });

      // Lush bitter-orange trees with bright orange citrus fruits framing the pool!
      for (const [cx, cz] of [
        [-3.0, 2.4],
        [3.0, 2.4],
        [-3.0, -0.4],
        [3.0, -0.4],
      ] as [number, number][]) {
        b.box(cx, 0.75, cz, 0.26, 1.1, 0.26, 0x5c4033);
        b.box(cx, 1.85, cz, 1.35, 1.15, 1.35, 0x15803d);
        b.box(cx + 0.35, 2.25, cz + 0.45, 0.26, 0.26, 0.26, 0xf97316);
        b.box(cx - 0.35, 2.45, cz + 0.45, 0.26, 0.26, 0.26, 0xf97316);
      }
      return true;
    }

    // ==========================================
    // 🇹🇯 TAJIKISTAN (+8)
    // ==========================================
    case 'tj9karakulcraterlake': {
      // High-altitude Pamir desert meteorite crater basin (3,914 m)
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0xa89274);
      // Deep cobalt endorheic crater lake water
      b.box(0, 0.55, 0.4, 10.6, 0.22, 8.8, 0x0369a1, { opacity: 0.92, emissive: 0x0284c7, emissiveIntensity: 0.2 });
      b.box(-0.6, 0.74, 0.6, 8.2, 0.08, 6.4, 0x0284c7, { opacity: 0.8 });

      // Circular impact-crater mountain rim rising around back, left & right with 6,000 m snow peaks!
      const rimRock = 0x8c7355;
      const rimSlate = 0x64748b;
      const snowCap = 0xf8fafc;
      const peaks: [number, number, number, number, number][] = [
        [-4.6, -3.6, 3.8, 4.6, 3.4],
        [-0.8, -4.4, 4.4, 5.8, 3.2],
        [3.4, -4.0, 4.0, 5.2, 3.2],
        [5.2, -1.0, 2.6, 3.8, 4.2],
        [-5.3, 0.2, 2.4, 3.4, 4.6],
      ];
      for (const [px, pz, pw, ph, pd] of peaks) {
        b.box(px, 0.55, pz, pw, ph * 0.55, pd, rimRock);
        b.box(px, 0.55 + ph * 0.55, pz, pw * 0.72, ph * 0.28, pd * 0.72, rimSlate);
        b.box(px, 0.55 + ph * 0.83, pz, pw * 0.46, ph * 0.24, pd * 0.46, snowCap);
      }

      // Narrow sandy meteorite-lake peninsula jutting into Karakul from the front-right shore
      b.box(2.2, 0.55, 2.6, 4.8, 0.52, 2.8, 0xd6bfa0);
      b.box(0.4, 0.55, 1.4, 2.8, 0.45, 2.0, 0xcab08a);

      // Two traditional white-felt Kyrgyz yurts with crimson doorway frames on the shore!
      for (const [yx, yz] of [
        [2.6, 2.6],
        [0.8, 1.6],
      ] as [number, number][]) {
        b.box(yx, 1.05, yz, 1.55, 0.95, 1.55, 0xf8fafc);
        b.box(yx, 2.0, yz, 1.15, 0.45, 1.15, 0xe2e8f0);
        b.box(yx, 2.45, yz, 0.55, 0.24, 0.55, 0x991b1b); // tunduk crown
        b.box(yx, 1.05, yz + 0.78, 0.42, 0.72, 0.14, 0xb91c1c); // red yurt door
      }
      // Small wooden shoreline boat
      b.box(-2.0, 0.76, 2.8, 1.4, 0.3, 0.55, 0x92400e);
      return true;
    }

    case 'tj9khorogbotanicalgarden': {
      // Deep rushing glacial-turquoise Panj & Gunt River canyon in foreground
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x64748b);
      b.box(0, 0.55, 3.8, 12.6, 0.22, 3.2, 0x06b6d4, { opacity: 0.9, emissive: 0x0891b2, emissiveIntensity: 0.28 });
      // White glacial river rapids
      for (const rx of [-3.8, -0.8, 2.6]) {
        b.box(rx, 0.75, 3.8, 2.0, 0.1, 0.65, 0xe0f2fe, { opacity: 0.85 });
      }

      // Stepped world's 2nd-highest botanical garden terraces climbing above the river (2,320 m)
      b.box(0, 0.55, 0.8, 11.6, 1.1, 3.0, 0x4d7c0f);
      b.box(0, 0.55, 2.25, 11.6, 1.1, 0.45, 0xa8a29e); // stone terrace wall
      b.box(0, 1.65, -1.4, 11.4, 1.25, 3.2, 0x3f6212);
      b.box(0, 1.65, 0.15, 11.4, 1.25, 0.45, 0xd6d3d1);
      b.box(0, 2.9, -3.6, 11.2, 1.4, 2.8, 0x4d7c0f);

      // White wooden alpine botanical pavilion & research conservatory on middle terrace
      b.box(-0.6, 2.9, -1.2, 3.2, 1.85, 2.2, 0xf8fafc);
      b.box(-0.6, 4.75, -1.2, 3.6, 0.45, 2.6, 0x0f766e); // emerald pitched roof
      b.box(-0.6, 3.4, -0.06, 2.0, 0.9, 0.14, 0xbae6fd, { opacity: 0.85 }); // glass conservatory windows

      // Diverse high-altitude arboretum flora: slender Pamir poplars, conifers & vibrant flower beds!
      for (const [px, py, pz] of [
        [-4.4, 1.65, 1.0],
        [-3.2, 1.65, 1.0],
        [4.2, 1.65, 0.9],
        [3.1, 2.9, -1.2],
        [-4.2, 4.3, -3.2],
        [4.2, 4.3, -3.2],
      ] as [number, number, number][]) {
        b.box(px, py, pz, 0.28, 0.9, 0.28, 0x5c4033);
        b.box(px, py + 0.9, pz, 0.95, 2.3, 0.95, 0x15803d);
        b.box(px, py + 3.2, pz, 0.55, 0.95, 0.55, 0x22c55e);
      }
      // Vibrant rose, lavender & marigold alpine beds
      for (const [fx, fz, col] of [
        [-1.0, 1.2, 0xec4899],
        [0.8, 1.2, 0xfacc15],
        [2.4, 1.2, 0xa855f7],
        [1.8, -1.0, 0xf43f5e],
      ] as [number, number, number][]) {
        b.box(fx, 1.65, fz, 1.35, 0.36, 1.1, col);
      }

      // Dramatic snow-capped Hindu Kush / Pamir peaks rising beyond the garden
      b.box(-3.2, 4.3, -4.7, 5.2, 3.4, 1.8, 0x64748b);
      b.box(-3.2, 7.7, -4.7, 2.8, 1.3, 1.4, 0xf8fafc);
      b.box(2.8, 4.3, -4.7, 5.4, 3.9, 1.8, 0x475569);
      b.box(2.8, 8.2, -4.7, 3.0, 1.45, 1.4, 0xf8fafc);
      return true;
    }

    case 'tj9penjikentsarazm': {
      // Sun-baked Zeravshan Valley amber earth plateau
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xc9a875);
      // Raised mud-brick Sogdian citadel acropolis (Ancient Penjikent on left & rear)
      b.box(-1.8, 0.55, -1.2, 8.2, 1.0, 7.2, 0xb88f59);

      const mudBrick = 0xd4a972;
      const mudDark = 0x9e7442;

      // Eroded fortified Sogdian mud-brick ramparts & bastion towers
      b.box(-1.8, 1.55, -4.2, 7.6, 3.2, 0.9, mudBrick);
      b.box(-5.2, 1.55, -1.2, 0.9, 2.8, 6.2, mudBrick);
      for (const bx of [-5.2, -2.0, 1.6]) {
        b.box(bx, 1.55, -4.2, 1.5, 4.1, 1.5, mudDark);
      }

      // Twin 5th-century Sogdian Temple portico & vivid Silk Road fresco hall niche!
      b.box(-2.2, 1.55, -1.4, 4.6, 2.6, 2.8, mudBrick);
      for (const cx of [-3.6, -2.2, -0.8]) {
        b.box(cx, 1.55, 0.25, 0.42, 2.3, 0.42, 0xe7dcc8);
      }
      // Famous vibrant blue & crimson Sogdian mural wall exposed inside the reception hall!
      b.box(-2.2, 2.0, -0.05, 2.6, 1.55, 0.25, 0x1d4ed8, { emissive: 0x1e40af, emissiveIntensity: 0.25 });
      b.box(-2.6, 2.3, 0.08, 0.65, 0.85, 0.14, 0xf59e0b); // golden Rustam motif
      b.box(-1.6, 2.3, 0.08, 0.65, 0.85, 0.14, 0xdc2626);

      // UNESCO 5,500-year-old Sarazm circular proto-urban mud-brick sanctuary mound (front-right!)
      b.box(3.4, 0.55, 2.4, 4.4, 0.65, 4.4, 0xb88f59);
      b.box(3.4, 1.2, 2.4, 3.4, 0.75, 3.4, mudBrick);
      b.box(3.4, 1.95, 2.4, 2.0, 0.55, 2.0, mudDark);
      b.box(3.4, 2.5, 2.4, 0.8, 0.35, 0.8, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.6 }); // ancient bronze hearth

      // Archaeological protective canopy & green Zeravshan shrubs
      b.box(-3.6, 0.55, 3.8, 1.2, 0.55, 1.2, 0x65a30d);
      b.box(4.8, 0.55, -3.2, 1.4, 0.65, 1.4, 0x4d7c0f);
      return true;
    }

    case 'tj9khujandcitadelbazaar': {
      // Syr Darya riverbank & bustling Fergana crossroads plaza
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xd6cfc2);
      b.box(-5.3, 0.55, 0, 2.0, 0.16, 11.0, 0x0284c7, { opacity: 0.88 }); // Syr Darya River

      // LEFT: Ancient Crenellated Clay Khujand Citadel (Alexandria Eschate fortress)
      const clayWall = 0xd6ad74;
      const clayTrim = 0xb5864c;
      b.box(-2.4, 0.55, -1.2, 3.4, 3.4, 5.4, clayWall);
      // Crenellated battlements & ribbed circular corner towers
      for (const [tx, tz] of [
        [-3.8, 1.4],
        [-1.0, 1.4],
        [-3.8, -3.8],
        [-1.0, -3.8],
      ] as [number, number][]) {
        b.box(tx, 0.55, tz, 1.25, 4.4, 1.25, clayTrim);
        b.box(tx, 4.95, tz, 1.45, 0.4, 1.45, clayWall);
      }
      // Pointed fortress pishtaq gate
      b.box(-2.4, 0.55, 1.6, 1.8, 3.8, 0.6, clayTrim);
      b.box(-2.4, 0.55, 1.9, 0.95, 2.0, 0.25, 0x292524);

      // RIGHT: ICONIC PANJSHANBE BAZAAR — dazzling rose-pink & turquoise vaulted 1964 grand pavilion!
      const bazaarPink = 0xf4a896;
      const bazaarTurq = 0x0d9488;
      const bazaarCream = 0xfef3c7;

      b.box(2.8, 0.55, -0.8, 5.4, 3.6, 5.6, bazaarPink);
      // Grand central arched bazaar portal with turquoise tile inlay
      b.box(2.8, 0.55, 2.05, 2.8, 4.8, 0.75, bazaarPink);
      b.box(2.8, 1.0, 2.42, 1.9, 3.2, 0.22, bazaarTurq, { emissive: 0x0f766e, emissiveIntensity: 0.25 });
      b.box(2.8, 0.55, 2.46, 1.25, 2.3, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 }); // lively lit interior
      // Flanking turquoise-framed side arches
      for (const sx of [0.9, 4.7]) {
        b.box(sx, 1.1, 2.05, 1.0, 2.1, 0.28, bazaarTurq);
        b.box(sx, 0.55, 2.1, 0.7, 1.6, 0.2, 0x1e293b);
      }
      // Vaulted central roof & turquoise cupola crest
      b.box(2.8, 4.15, -0.8, 4.8, 0.85, 4.8, bazaarCream);
      b.box(2.8, 5.0, -0.8, 3.0, 0.8, 3.0, bazaarTurq);
      b.box(2.8, 5.8, -0.8, 1.6, 0.5, 1.6, 0x14b8a6);

      // Colorful outdoor Sughd market stalls brimming with golden melons, spices & apricots!
      for (const [mx, col] of [
        [0.8, 0xfacc15],
        [2.6, 0xf97316],
        [4.4, 0xef4444],
      ] as [number, number][]) {
        b.box(mx, 0.55, 4.0, 1.35, 0.65, 1.05, 0x92400e);
        b.box(mx, 1.2, 4.0, 1.2, 0.35, 0.9, col); // pyramids of melons & spices
        b.box(mx, 2.0, 4.0, 1.45, 0.18, 1.15, 0x0d9488); // canopy
      }
      return true;
    }

    case 'tj9nurekdam': {
      // Dramatic steep Vakhsh River gorge base
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x78716c);

      // Luminous glacial turquoise Nurek Reservoir brimming high behind the dam!
      b.box(0, 0.55, -3.2, 11.4, 6.2, 4.8, 0x06b6d4, { opacity: 0.92, emissive: 0x0891b2, emissiveIntensity: 0.3 });
      b.box(0, 6.72, -3.2, 10.6, 0.12, 4.2, 0x22d3ee, { opacity: 0.85 });

      // Towering V-shaped ochre-and-slate canyon walls squeezing the gorge from left & right
      const canyonOchre = 0xb48453;
      const canyonRock = 0x78614c;
      b.box(-4.9, 0.55, 0, 3.0, 8.6, 10.8, canyonOchre);
      b.box(-3.6, 0.55, -0.4, 1.8, 7.6, 8.8, canyonRock);
      b.box(4.9, 0.55, 0, 3.0, 8.6, 10.8, canyonOchre);
      b.box(3.6, 0.55, -0.4, 1.8, 7.6, 8.8, canyonRock);

      // COLOSSAL 300 m STEPPED EARTH-FILL NUREK DAM WALL spanning the canyon!
      const damFace = 0xc9b99b;
      const damStep = 0xa8987d;
      b.box(0, 0.55, 0.6, 7.4, 1.5, 4.2, damStep);
      b.box(0, 2.05, 0.15, 7.2, 1.5, 3.4, damFace);
      b.box(0, 3.55, -0.25, 7.0, 1.5, 2.6, damStep);
      b.box(0, 5.05, -0.6, 7.0, 1.5, 1.9, damFace);
      b.box(0, 6.55, -0.85, 7.4, 0.85, 1.35, 0xe7e5e4); // concrete crest road
      b.box(0, 7.4, -0.85, 7.4, 0.18, 0.6, 0x334155); // roadway

      // Foaming twin concrete spillway chutes & roaring turquoise tailrace river below!
      b.box(-1.4, 2.0, 1.6, 0.95, 5.1, 0.65, 0xe0f2fe, { opacity: 0.88, emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      b.box(1.4, 2.0, 1.6, 0.95, 5.1, 0.65, 0xe0f2fe, { opacity: 0.88, emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      // Hydroelectric powerhouse block at dam toe
      b.box(0, 0.55, 2.7, 3.4, 1.5, 1.4, 0xd6d3d1);
      b.box(0, 1.2, 3.42, 2.4, 0.48, 0.15, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Turquoise Vakhsh tailrace river exiting canyon
      b.box(0, 0.55, 4.4, 5.6, 0.2, 2.4, 0x06b6d4, { opacity: 0.9 });
      return true;
    }

    case 'tj9yashilkulbulunkul': {
      // High-altitude Alichur Pamir lunar plateau (3,734 m)
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0xcab082);

      // LEFT: Emerald-Green Yashilkul ("Green Lake") held back by ancient rocky landslide dam!
      b.box(-3.2, 0.55, 0.2, 5.6, 0.2, 6.8, 0x10b981, { opacity: 0.92, emissive: 0x059669, emissiveIntensity: 0.25 });
      b.box(-3.2, 0.72, 0.2, 4.0, 0.08, 4.8, 0x34d399, { opacity: 0.75 });
      // Rugged prehistoric landslide boulder barrier separating the basins
      b.box(0.0, 0.55, 0.4, 1.6, 1.15, 5.8, 0x78716c);
      b.box(0.1, 1.7, -0.4, 1.1, 0.65, 2.4, 0x57534e);

      // RIGHT: Deep Sapphire Bulunkul Lake & golden marshland shore
      b.box(3.4, 0.55, -0.6, 5.0, 0.2, 5.2, 0x1d4ed8, { opacity: 0.9, emissive: 0x1e40af, emissiveIntensity: 0.2 });
      b.box(3.2, 0.55, 3.4, 5.6, 0.35, 3.2, 0xa3a63e); // alpine marsh pasture

      // Barren rust-and-ochre lunar Pamir mountain ridges rising behind both lakes
      b.box(-3.4, 0.55, -4.4, 6.0, 4.2, 2.4, 0xa16207);
      b.box(-3.4, 4.75, -4.4, 3.4, 1.35, 1.7, 0xd97706);
      b.box(-3.4, 6.1, -4.4, 1.6, 0.7, 1.2, 0xf8fafc);
      b.box(3.2, 0.55, -4.4, 6.2, 4.8, 2.4, 0x92400e);
      b.box(3.2, 5.35, -4.4, 3.6, 1.4, 1.7, 0xf8fafc);

      // Tiny whitewashed flat-roofed Bulunkul village huts (-63 °C coldest settlement!)
      for (const [hx, hz] of [
        [1.8, 3.5],
        [3.6, 3.9],
      ] as [number, number][]) {
        b.box(hx, 0.9, hz, 1.35, 0.95, 1.15, 0xf5f5f4);
        b.box(hx, 1.85, hz, 1.5, 0.22, 1.3, 0xb45309);
        b.box(hx, 1.2, hz + 0.58, 0.32, 0.38, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Shaggy black-and-white grazing Pamir yaks on the marsh!
      for (const [yx, yz] of [
        [-1.8, 4.2],
        [4.8, 2.6],
      ] as [number, number][]) {
        b.box(yx, 0.9, yz, 0.95, 0.65, 0.5, 0x1c1917);
        b.box(yx + 0.45, 1.15, yz, 0.35, 0.4, 0.38, 0x0f172a);
        b.box(yx + 0.5, 1.5, yz, 0.12, 0.18, 0.58, 0xe2e8f0); // curved yak horns
      }
      // Steaming blue geothermal hot-spring vent beside Yashilkul
      b.box(-4.8, 0.75, 3.8, 1.1, 0.16, 1.1, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.5 });
      b.box(-4.8, 1.05, 3.8, 0.45, 1.1, 0.45, 0xf1f5f9, { opacity: 0.65 });
      return true;
    }

    case 'tj9zorkullake': {
      // 4,130 m high-Pamir glacial tundra & Wakhan frontier lake basin
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x8c7b65);
      // Glassy cobalt-indigo Lake Zorkul (source of the Pamir / Oxus River)
      b.box(0.6, 0.55, 1.0, 10.6, 0.2, 6.8, 0x1e40af, { opacity: 0.92, emissive: 0x1d4ed8, emissiveIntensity: 0.2 });
      b.box(0.6, 0.72, 1.0, 8.2, 0.08, 4.8, 0x3b82f6, { opacity: 0.72 });
      // Bar-headed goose rocky nesting islet in the center of Zorkul
      b.box(1.4, 0.55, 1.2, 2.4, 0.45, 1.8, 0xa8a29e);
      b.box(1.2, 1.0, 1.1, 0.32, 0.28, 0.32, 0xf8fafc); // white bar-headed geese
      b.box(1.8, 1.0, 1.3, 0.32, 0.28, 0.32, 0xf8fafc);

      // Towering 5,400 m Concord Peak glaciated snow wall along the rear frontier
      b.box(-2.8, 0.55, -3.8, 6.4, 3.6, 3.4, 0x475569);
      b.box(-2.8, 4.15, -3.9, 4.6, 2.4, 2.6, 0xe2e8f0);
      b.box(-2.8, 6.55, -4.0, 2.6, 1.6, 1.8, 0xffffff);
      b.box(3.0, 0.55, -3.8, 6.2, 3.2, 3.4, 0x64748b);
      b.box(3.0, 3.75, -3.9, 4.4, 2.2, 2.5, 0xf1f5f9);
      b.box(3.0, 5.95, -4.0, 2.2, 1.4, 1.6, 0xffffff);
      // Shimmering glacial ice tongue flowing into Lake Zorkul
      b.box(0.2, 1.0, -2.5, 2.0, 2.2, 2.4, 0xbae6fd, { opacity: 0.9 });

      // Foreground rocky tundra promontory with iconic MARCO POLO ARGALI SHEEP!
      b.box(-3.6, 0.55, 2.6, 4.4, 1.25, 4.4, 0x9c8b70);
      b.box(-3.8, 1.8, 2.6, 3.2, 0.65, 3.0, 0x78716c);

      // Two proud sculpted Marco Polo sheep with sweeping golden spiral horns!
      for (const [sx, sy, sz] of [
        [-3.6, 2.45, 2.6],
        [-2.2, 1.8, 3.8],
      ] as [number, number, number][]) {
        b.box(sx, sy + 0.45, sz, 1.2, 0.65, 0.55, 0xd6bfa0); // sandy-brown fleece body
        b.box(sx - 0.35, sy, sz - 0.15, 0.18, 0.48, 0.18, 0xf5f5f4); // legs
        b.box(sx + 0.35, sy, sz + 0.15, 0.18, 0.48, 0.18, 0xf5f5f4);
        b.box(sx + 0.58, sy + 0.85, sz, 0.42, 0.42, 0.38, 0xe7dcc8); // head
        // Sweeping spiral Marco Polo horns (signature wide curl!)
        b.box(sx + 0.58, sy + 1.25, sz - 0.42, 0.25, 0.35, 0.35, 0xd97706);
        b.box(sx + 0.58, sy + 1.25, sz + 0.42, 0.25, 0.35, 0.35, 0xd97706);
        b.box(sx + 0.42, sy + 0.98, sz - 0.62, 0.32, 0.24, 0.24, 0xf59e0b);
        b.box(sx + 0.42, sy + 0.98, sz + 0.62, 0.32, 0.24, 0.24, 0xf59e0b);
      }
      return true;
    }

    case 'tj9hulbukpalace': {
      // Irrigated emerald Khatlon valley framing the elevated baked-brick Hulbuk tell
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x4d7c0f);
      b.box(0, 0.55, -0.2, 11.0, 0.95, 9.4, 0xc9a374); // elevated earthen citadel mound

      const bakedBrick = 0xc97b4b;
      const darkBrick = 0x9a552c;
      const ganchCream = 0xf5ebd6;

      // Imposing rectangular baked-brick Khuttal citadel ramparts
      b.box(0, 1.5, -3.6, 8.8, 3.6, 1.0, bakedBrick);
      b.box(-4.2, 1.5, -0.4, 1.0, 3.6, 7.0, bakedBrick);
      b.box(4.2, 1.5, -0.4, 1.0, 3.6, 7.0, bakedBrick);
      b.box(-2.6, 1.5, 2.8, 3.0, 3.6, 1.0, bakedBrick);
      b.box(2.6, 1.5, 2.8, 3.0, 3.6, 1.0, bakedBrick);

      // Massive buttressed corner fortress towers with crenellated brick crowns
      for (const [tx, tz] of [
        [-4.2, 2.8],
        [4.2, 2.8],
        [-4.2, -3.6],
        [4.2, -3.6],
      ] as [number, number][]) {
        b.box(tx, 1.5, tz, 1.85, 4.6, 1.85, darkBrick);
        b.box(tx, 6.1, tz, 2.05, 0.45, 2.05, bakedBrick);
      }

      // Monumental central pointed Pishtaq royal entrance gate (front center!)
      b.box(0, 1.5, 2.85, 3.2, 5.4, 1.25, bakedBrick);
      b.box(0, 6.9, 2.85, 3.4, 0.4, 1.35, darkBrick);
      b.box(0, 1.5, 3.45, 1.7, 3.5, 0.35, 0x292524); // deep pointed portal vault
      b.box(0, 5.2, 3.48, 2.4, 0.65, 0.16, ganchCream); // Kufic frieze band

      // Inner Royal Palace courtyard featuring famous carved white-stucco (ganch) arcade panels!
      b.box(0, 1.5, -0.4, 7.2, 0.22, 5.8, 0xe7dcc8);
      b.box(0, 1.72, -2.5, 6.0, 2.8, 1.2, ganchCream);
      for (const ax of [-2.0, -0.7, 0.7, 2.0]) {
        b.box(ax, 2.0, -1.85, 0.75, 1.8, 0.2, darkBrick);
      }
      // Central ceremonial water basin & Khuttal garden palms
      b.box(0, 1.72, 0.1, 2.4, 0.3, 1.8, 0x0284c7, { opacity: 0.85 });
      b.box(-2.8, 1.72, 0.6, 0.3, 1.2, 0.3, 0x5c4033);
      b.box(-2.8, 2.92, 0.6, 1.2, 1.0, 1.2, 0x15803d);
      b.box(2.8, 1.72, 0.6, 0.3, 1.2, 0.3, 0x5c4033);
      b.box(2.8, 2.92, 0.6, 1.2, 1.0, 1.2, 0x15803d);
      return true;
    }

    // ==========================================
    // 🇹🇲 TURKMENISTAN (+8)
    // ==========================================
    case 'tm9turkmenbashiruhymosque': {
      // Sweeping Ashgabat Gypjak formal white-marble plaza with turquoise pools & cypresses
      b.box(0, 0, 0, 13.0, 0.55, 11.6, 0xe2e8f0);
      b.box(0, 0.55, 0, 11.4, 0.45, 10.0, 0xf8fafc); // pristine white marble podium
      b.box(0, 0.98, 4.2, 5.4, 0.14, 1.2, 0x06b6d4, { opacity: 0.88 }); // front reflecting fountain

      const marble = 0xf8fafc;
      const marbleTrim = 0xe2e8f0;
      const gold = 0xf59e0b;
      const goldBright = 0xfbbf24;

      // Monumental square white-marble sanctuary hall with arched colonnades
      b.box(0, 1.0, -0.4, 6.8, 3.6, 6.8, marble);
      b.box(0, 4.6, -0.4, 7.1, 0.45, 7.1, gold); // gilded calligraphic frieze band
      // Ornate arched portico entrances on all sides
      for (const ax of [-2.0, 0, 2.0]) {
        b.box(ax, 1.3, 3.02, 1.15, 2.35, 0.25, 0x0f766e);
        b.box(ax, 1.3, 3.06, 0.82, 1.95, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }

      // Flanking smaller golden satellite domes
      b.corners(2.5, 5.05, 1.35, 0.75, 1.35, gold);

      // ICONIC 55-METER GLEAMING GOLDEN CENTRAL CUPOLA!
      b.box(0, 5.05, -0.4, 4.8, 1.1, 4.8, marbleTrim); // windowed circular drum
      b.box(0, 6.15, -0.4, 4.4, 1.15, 4.4, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(0, 7.3, -0.4, 3.4, 0.95, 3.4, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(0, 8.25, -0.4, 2.1, 0.75, 2.1, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      b.box(0, 9.0, -0.4, 0.3, 1.5, 0.3, goldBright, { emissive: 0xfbbf24, emissiveIntensity: 0.7 }); // golden finial spire

      // FOUR SOARING 91-METER WHITE-MARBLE & GOLD MINARETS (symbolizing 1991 independence!)
      for (const [mx, mz] of [
        [-4.5, 3.8],
        [4.5, 3.8],
        [-4.5, -4.4],
        [4.5, -4.4],
      ] as [number, number][]) {
        b.box(mx, 1.0, mz, 1.1, 1.8, 1.1, marbleTrim);
        b.box(mx, 2.8, mz, 0.72, 7.4, 0.72, marble);
        // Twin gilded balconies (sherefe)
        b.box(mx, 6.4, mz, 1.02, 0.32, 1.02, gold);
        b.box(mx, 9.2, mz, 1.02, 0.32, 1.02, gold);
        // Slender golden conical cap
        b.box(mx, 10.2, mz, 0.56, 1.35, 0.56, goldBright, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(mx, 11.55, mz, 0.22, 0.75, 0.22, goldBright);
      }
      return true;
    }

    case 'tm9awazacaspianresorts': {
      // Eastern Caspian Sea turquoise shore & golden sandy resort beach
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x0284c7);
      b.box(0, 0.5, 3.6, 12.6, 0.14, 3.8, 0x38bdf8, { opacity: 0.85 }); // Caspian Sea surf
      b.box(0, 0.5, -1.6, 12.6, 0.55, 7.4, 0xf1dca7); // golden coastal resort peninsula

      // Iconic 7 km landscaped Awaza Artificial Canal cutting through the resort zone
      b.box(0, 0.92, 0.4, 12.4, 0.2, 2.0, 0x06b6d4, { opacity: 0.92, emissive: 0x0891b2, emissiveIntensity: 0.25 });
      // White-marble arched pedestrian bridge spanning the yacht canal!
      b.box(0.4, 1.15, 0.4, 1.5, 0.28, 2.5, 0xf8fafc);
      b.box(0.4, 1.45, 0.4, 1.5, 0.4, 1.3, 0xf8fafc);
      b.box(-0.3, 1.85, 0.4, 0.14, 0.75, 1.5, 0xf59e0b); // golden arch rib
      b.box(1.1, 1.85, 0.4, 0.14, 0.75, 1.5, 0xf59e0b);

      // FUTURISTIC WHITE-MARBLE CASPIAN RESORT SKYLINE behind the canal!
      // 1. Billowing Yacht-Sail White-Marble Tower (left)
      for (let i = 0; i < 8; i++) {
        const w = 3.2 - i * 0.32;
        b.box(-3.6 + i * 0.12, 1.05 + i * 0.75, -2.8, w, 0.74, 2.2 - i * 0.14, 0xf8fafc);
        b.box(-3.6 + i * 0.12, 1.2 + i * 0.75, -1.7 + i * 0.07, w * 0.72, 0.35, 0.14, 0x38bdf8, {
          emissive: 0x0ea5e9,
          emissiveIntensity: 0.55,
        });
      }
      // 2. Stepped Pyramidal Luxury Resort Hotel (center-right)
      for (let i = 0; i < 6; i++) {
        const w = 4.2 - i * 0.55;
        b.box(1.2, 1.05 + i * 0.72, -3.2, w, 0.7, 2.6 - i * 0.28, 0xf8fafc);
        b.box(1.2, 1.2 + i * 0.72, -1.9 + i * 0.14, w * 0.78, 0.32, 0.14, 0xfef08a, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.45,
        });
      }
      // 3. Sleek Curved Crescent Spa Tower (far right)
      b.box(4.6, 1.05, -2.4, 2.0, 5.2, 2.0, 0xf1f5f9);
      b.box(4.6, 6.25, -2.4, 2.2, 0.4, 2.2, 0xf59e0b);
      b.box(4.6, 2.0, -1.38, 1.2, 3.6, 0.14, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.5 });

      // Palm promenade & white coastal yacht gliding on the Caspian Sea
      for (const px of [-4.6, -1.8, 3.4]) {
        b.box(px, 1.05, 1.9, 0.24, 1.8, 0.24, 0x78553a);
        b.box(px, 2.85, 1.9, 1.4, 0.34, 1.4, 0x16a34a);
      }
      b.box(-2.4, 0.64, 4.0, 2.1, 0.42, 0.8, 0xf8fafc); // white yacht hull
      b.box(-2.2, 1.06, 4.0, 1.0, 0.38, 0.58, 0x0284c7);
      return true;
    }

    case 'tm9nohurmountainvillage': {
      // Misty Kopet Dag terraced highland valley (1,100 m)
      b.box(0, 0, 0, 12.8, 0.6, 11.4, 0x657a44);
      b.box(-2.4, 0.6, -1.4, 7.6, 1.1, 7.8, 0x7a8a56);

      // Rugged Kopet Dag olive-and-slate mountain backdrop
      b.box(-2.6, 1.7, -4.4, 7.2, 3.8, 2.4, 0x78716c);
      b.box(-2.6, 5.5, -4.4, 4.0, 1.5, 1.6, 0xa8a29e);
      b.box(3.4, 0.6, -4.4, 5.8, 4.4, 2.4, 0x64748b);
      b.box(3.4, 5.0, -4.4, 3.2, 1.2, 1.6, 0x94a3b8);

      // Traditional terraced Nohur highland flat-roofed stone cottages (left slope)
      const stoneWall = 0xd6cfc2;
      const clayRoof = 0xb48a5c;
      for (const [cx, cy, cz] of [
        [-4.0, 1.7, -1.8],
        [-1.8, 1.7, -2.2],
        [-3.4, 1.7, 0.8],
      ] as [number, number, number][]) {
        b.box(cx, cy, cz, 2.2, 1.65, 1.9, stoneWall);
        b.box(cx, cy + 1.65, cz, 2.4, 0.28, 2.1, clayRoof);
        b.box(cx, cy + 0.55, cz + 0.96, 0.52, 0.65, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }

      // Sacred ancient hollow plane tree (Chinar) in village center
      b.box(-0.6, 0.6, 2.6, 0.95, 2.4, 0.95, 0x5c4033);
      b.box(-0.6, 3.0, 2.6, 2.8, 1.4, 2.6, 0x15803d);
      b.box(-0.6, 4.4, 2.6, 1.8, 0.85, 1.8, 0x22c55e);

      // ICONIC NOHUR HILLTOP SANCTUARY — wooden totem poles crowned with sweeping WILD MOUNTAIN-RAM HORNS!
      b.box(3.2, 0.6, 1.4, 4.8, 0.75, 5.4, 0xa8a29e); // stone-walled hillside sanctuary enclosure
      b.box(3.2, 1.35, 1.4, 4.2, 0.2, 4.8, 0xcab89b);
      const hornPoles: [number, number, number][] = [
        [2.0, 1.55, 0.2],
        [3.4, 1.55, 0.0],
        [4.6, 1.55, 0.4],
        [2.2, 1.55, 2.0],
        [3.6, 1.55, 2.2],
        [4.5, 1.55, 2.6],
        [2.8, 1.55, 3.3],
      ];
      for (const [px, py, pz] of hornPoles) {
        // Carved weathered timber post
        b.box(px, py, pz, 0.26, 2.15, 0.26, 0x78350f);
        // Signature curved sweeping wild argali ram horns mounted at the top!
        b.box(px, py + 2.15, pz, 0.95, 0.24, 0.22, 0xe7dcc8);
        b.box(px - 0.45, py + 1.92, pz, 0.24, 0.38, 0.22, 0xd6c3a5);
        b.box(px + 0.45, py + 1.92, pz, 0.24, 0.38, 0.22, 0xd6c3a5);
      }
      return true;
    }

    case 'tm9dekhistanminarets': {
      // Stark arid golden-tan Misrian desert plain of southwestern Turkmenistan
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xd6b888);
      b.box(0, 0.55, 0, 11.6, 0.25, 9.8, 0xc9a672);

      const firedBrick = 0xc98850;
      const darkBrick = 0x9a5d2e;
      const turqGlaze = 0x06b6d4;
      const turqBright = 0x22d3ee;

      // TWIN MONUMENTAL FIRED-BRICK MINARETS OF DEKHISTAN (Abu Jafar Ahmad & Mosque Minaret!)
      const minarets: [number, number, number, number][] = [
        [-3.4, 0.8, 0.4, 8.8], // Taller 20 m Abu Jafar Ahmad Minaret
        [-0.4, 0.8, -2.6, 7.2], // Second Khwarazmshah Mosque Minaret
      ];
      for (const [mx, my, mz, mh] of minarets) {
        // Octagonal brick plinth base
        b.box(mx, my, mz, 2.0, 1.4, 2.0, darkBrick);
        // Tapered cylindrical brick shaft with geometric relief & turquoise Kufic glaze bands!
        b.box(mx, my + 1.4, mz, 1.55, mh * 0.45, 1.55, firedBrick);
        b.box(mx, my + 1.4 + mh * 0.22, mz, 1.62, 0.38, 1.62, turqGlaze, {
          emissive: 0x0891b2,
          emissiveIntensity: 0.3,
        });
        b.box(mx, my + 1.4 + mh * 0.45, mz, 1.28, mh * 0.42, 1.28, firedBrick);
        b.box(mx, my + 1.4 + mh * 0.72, mz, 1.35, 0.42, 1.35, turqBright, {
          emissive: 0x06b6d4,
          emissiveIntensity: 0.35,
        });
        // Weathered medieval broken brick top rim
        b.box(mx, my + 1.4 + mh * 0.87, mz, 1.15, 0.65, 1.15, darkBrick);
      }

      // ICONIC TWIN RUINED PORTAL PYLONS OF SULTAN MUHAMMAD KHWARAZMSHAH'S MOSQUE (right!)
      b.box(2.0, 0.8, 0.8, 1.65, 5.8, 1.65, firedBrick);
      b.box(4.6, 0.8, 0.8, 1.65, 5.8, 1.65, firedBrick);
      // Shimmering turquoise glazed calligraphic tile panels framing the ruined pishtaq
      b.box(2.0, 1.6, 1.66, 1.15, 4.2, 0.16, turqGlaze, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      b.box(4.6, 1.6, 1.66, 1.15, 4.2, 0.16, turqGlaze, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      // Broken springing arch stubs reaching across the grand portal
      b.box(2.6, 5.8, 0.8, 0.9, 1.1, 1.35, darkBrick);
      b.box(4.0, 5.8, 0.8, 0.9, 1.1, 1.35, darkBrick);

      // Low eroded medieval caravan-city mud walls trailing across the desert
      b.box(3.3, 0.8, -3.2, 4.2, 1.25, 0.65, 0xb88f59);
      b.box(-4.2, 0.8, 3.6, 2.8, 0.95, 0.65, 0xb88f59);
      return true;
    }

    case 'tm9koytendagdinosaurplateau': {
      // Eastern Turkmenistan rugged mountain base
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x8c7355);

      // Rugged red-and-ochre Koytendag Mountain massif towering behind the plateau
      b.box(-3.0, 0.55, -4.2, 6.4, 5.4, 2.8, 0x9a4a32);
      b.box(-3.0, 5.95, -4.2, 3.8, 1.8, 2.0, 0xb86647);
      b.box(3.2, 0.55, -4.2, 6.2, 4.8, 2.8, 0x7c3f2c);
      b.box(3.2, 5.35, -4.2, 3.4, 1.5, 1.9, 0xa8573b);

      // ICONIC 35-DEGREE TILTED JURASSIC LIMESTONE TRACKWAY SLAB!
      const slabLight = 0xe5dec9;
      const slabMid = 0xd4cbb4;
      const trackDark = 0x44403c;
      for (let i = 0; i < 8; i++) {
        const y = 0.55 + i * 0.52;
        const z = 3.2 - i * 0.88;
        b.box(0, y, z, 9.8, 0.72, 1.15, i % 2 === 0 ? slabLight : slabMid);
      }

      // CRISP THREE-TOED JURASSIC DINOSAUR FOOTPRINT TRACKWAYS marching diagonally up the tilted slab!
      const trackA: [number, number, number][] = [
        [-2.8, 1.25, 2.9],
        [-2.0, 2.29, 1.15],
        [-1.2, 3.33, -0.6],
        [-0.4, 4.37, -2.35],
      ];
      const trackB: [number, number, number][] = [
        [1.2, 1.25, 2.9],
        [2.0, 2.29, 1.15],
        [2.8, 3.33, -0.6],
        [3.4, 4.37, -2.35],
      ];
      for (const [fx, fy, fz] of [...trackA, ...trackB]) {
        // Heel pad + three bold splayed dinosaur toes!
        b.box(fx, fy, fz + 0.12, 0.48, 0.14, 0.42, trackDark);
        b.box(fx, fy + 0.04, fz - 0.24, 0.18, 0.14, 0.42, trackDark); // center toe
        b.box(fx - 0.24, fy + 0.04, fz - 0.16, 0.18, 0.14, 0.36, trackDark); // left toe
        b.box(fx + 0.24, fy + 0.04, fz - 0.16, 0.18, 0.14, 0.36, trackDark); // right toe
      }

      // Small timber paleontologist observation deck & railing on foreground lip
      b.box(-3.6, 0.55, 4.4, 3.0, 0.45, 1.4, 0x92400e);
      b.box(-3.6, 1.0, 3.8, 2.8, 0.55, 0.14, 0xb45309);
      // Desert sage shrubs along rocky canyon margin
      b.box(4.6, 0.55, 4.2, 1.1, 0.5, 1.1, 0x65a30d);
      return true;
    }

    case 'tm9ashgabatalemwheel': {
      // Gleaming white-marble Ashgabat civic fountain plaza
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xe2e8f0);
      b.box(0, 0.55, 0, 11.6, 0.35, 10.2, 0xf8fafc);
      // Illuminating turquoise plaza fountains in front
      b.box(-3.2, 0.88, 4.1, 2.6, 0.16, 1.2, 0x06b6d4, { opacity: 0.88, emissive: 0x0891b2, emissiveIntensity: 0.3 });
      b.box(3.2, 0.88, 4.1, 2.6, 0.16, 1.2, 0x06b6d4, { opacity: 0.88, emissive: 0x0891b2, emissiveIntensity: 0.3 });

      const marble = 0xf8fafc;
      const glassBlue = 0x38bdf8;
      const gold = 0xf59e0b;
      const goldGlow = 0xfbbf24;

      // Stepped white-marble & tinted-glass monumental pyramid pavilion base
      b.box(0, 0.9, 0, 8.6, 1.2, 7.4, marble);
      b.box(0, 1.35, 3.72, 6.4, 0.55, 0.16, glassBlue, { emissive: 0x0284c7, emissiveIntensity: 0.5 });
      b.box(0, 2.1, 0, 6.8, 1.2, 5.8, marble);
      b.box(0, 2.5, 2.92, 4.8, 0.55, 0.16, glassBlue, { emissive: 0x0284c7, emissiveIntensity: 0.5 });
      b.box(0, 3.3, 0, 5.0, 1.1, 4.2, marble);
      b.box(0, 4.4, 0, 5.2, 0.3, 4.4, gold);

      // WORLD'S LARGEST ENCLOSED INDOOR FERRIS WHEEL inside an 8-POINTED GOLDEN TURKMEN STAR!
      const cy = 7.9;
      // Outer golden eight-pointed Rub el Hizb star points (vertical/horizontal + diagonal tips)
      b.box(0, cy - 3.3, 0, 1.1, 6.6, 1.1, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(0, cy - 0.55, 0, 6.6, 1.1, 1.1, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      // Diagonal star frame blocks & outer enclosed white-and-gold ring
      const ringAngles = 12;
      const rOuter = 2.65;
      for (let i = 0; i < ringAngles; i++) {
        const a = (i / ringAngles) * Math.PI * 2;
        const rx = Math.cos(a) * rOuter;
        const ry = cy + Math.sin(a) * rOuter;
        // White & gold climate-controlled ring enclosure
        b.box(rx, ry - 0.36, 0, 0.92, 0.72, 1.35, i % 2 === 0 ? marble : goldGlow, {
          emissive: i % 2 === 0 ? 0x000000 : 0xf59e0b,
          emissiveIntensity: i % 2 === 0 ? 0 : 0.45,
        });
        // Glowing glass gondola pods along the enclosed Ferris ring!
        const gx = Math.cos(a) * (rOuter - 0.62);
        const gy = cy + Math.sin(a) * (rOuter - 0.62);
        b.box(gx, gy - 0.24, 0, 0.46, 0.48, 0.72, 0x7dd3fc, {
          emissive: 0x38bdf8,
          emissiveIntensity: 0.7,
        });
      }
      // Central golden star hub & pinnacle spire
      b.box(0, cy - 0.75, 0, 1.5, 1.5, 1.5, goldGlow, {
        emissive: 0xf59e0b,
        emissiveIntensity: 0.65,
      });
      b.box(0, cy + 3.3, 0, 0.35, 1.35, 0.35, goldGlow, { emissive: 0xfbbf24, emissiveIntensity: 0.8 });
      return true;
    }

    case 'tm9gonurtepecitadel': {
      // Golden rippled Karakum Desert sands surrounding Bronze Age Ancient Margiana
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xd9b87c);
      b.box(-4.2, 0.55, 4.2, 3.8, 0.35, 2.4, 0xc9a365); // desert dune drift
      b.box(4.4, 0.55, -4.0, 3.6, 0.4, 2.4, 0xc9a365);

      const mudLight = 0xd4ad76;
      const mudDark = 0xa87e4b;

      // OUTER CONCENTRIC BRONZE AGE MUD-BRICK DEFENSIVE WALLS & SQUARE BASTIONS
      b.box(0, 0.55, -3.6, 8.8, 2.1, 0.85, mudLight);
      b.box(0, 0.55, 3.6, 8.8, 2.1, 0.85, mudLight);
      b.box(-4.0, 0.55, 0, 0.85, 2.1, 7.6, mudLight);
      b.box(4.0, 0.55, 0, 0.85, 2.1, 7.6, mudLight);
      // Projecting square BMAC Oxus-civilization bastion towers along all four walls
      for (const bx of [-4.0, -1.5, 1.5, 4.0]) {
        b.box(bx, 0.55, -3.7, 1.15, 2.7, 1.15, mudDark);
        b.box(bx, 0.55, 3.7, 1.15, 2.7, 1.15, mudDark);
      }
      for (const bz of [-1.2, 1.2]) {
        b.box(-4.1, 0.55, bz, 1.15, 2.6, 1.15, mudDark);
        b.box(4.1, 0.55, bz, 1.15, 2.6, 1.15, mudDark);
      }
      // Gateway opening in front wall
      b.box(0, 0.55, 3.6, 1.4, 1.85, 1.0, 0x5c4033);

      // INNER ROYAL KREMLIN PALACE WALLS (concentric fortified sanctuary!)
      b.box(0, 0.55, 0, 6.4, 0.65, 5.4, 0xc59b62);
      b.box(0, 1.2, -1.9, 5.4, 2.4, 0.7, mudLight);
      b.box(-2.4, 1.2, 0, 0.7, 2.4, 4.2, mudLight);
      b.box(2.4, 1.2, 0, 0.7, 2.4, 4.2, mudLight);
      b.corners(2.4, 1.2, 1.05, 3.1, 1.05, mudDark);

      // Sacred Oxus Fire-Temple Altar (glowing ember basin) & Stepped Ritual Water Pool inside!
      b.box(-1.0, 1.2, 0.2, 1.7, 0.85, 1.7, mudDark);
      b.box(-1.0, 2.05, 0.2, 0.85, 0.55, 0.85, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      b.box(1.1, 1.2, 0.2, 1.8, 0.45, 1.8, mudLight);
      b.box(1.1, 1.55, 0.2, 1.3, 0.16, 1.3, 0x0ea5e9, { opacity: 0.88, emissive: 0x0284c7, emissiveIntensity: 0.3 });
      return true;
    }

    case 'tm9balkanabatnebitdag': {
      // Vast western Karakum desert steppe foreground
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xd4b27c);
      b.box(0, 0.55, 2.6, 12.2, 0.22, 5.4, 0xc69d63);

      // TOWERING LAYERED OCHRE, TERRACOTTA & ROSE-LIMESTONE GREAT BALKAN ESCARPMENT (Nebit-Dag!)
      const roseRock = 0xc96b4b;
      const ochreCliff = 0xd98a4a;
      const sunGold = 0xe8ae68;
      const shadowSlate = 0x7c4a3a;

      // Wide lower desert mountain massif foothills
      b.box(0, 0.55, -2.6, 12.2, 2.2, 5.4, shadowSlate);
      b.box(-2.4, 2.75, -3.0, 7.2, 2.2, 4.2, roseRock);
      b.box(3.2, 2.75, -3.2, 5.8, 2.0, 4.0, ochreCliff);
      // Dramatic sculpted upper Mount Arlan (1,880 m) limestone ridges
      b.box(-2.6, 4.95, -3.4, 5.0, 2.1, 3.0, ochreCliff);
      b.box(-2.8, 7.05, -3.6, 2.8, 1.6, 2.0, sunGold);
      b.box(2.8, 4.75, -3.5, 4.2, 1.8, 2.8, roseRock);
      b.box(3.0, 6.55, -3.7, 2.2, 1.35, 1.8, sunGold);

      // Glowing golden western desert sunset disc hovering behind the escarpment pass
      b.box(0.4, 6.8, -4.6, 1.6, 1.6, 0.3, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });

      // Iconic white-marble Balkanabat Foothill Health Trail stairway & colonnaded overlook pavilion!
      b.box(0.4, 0.77, 1.4, 2.2, 0.45, 3.6, 0xf8fafc); // white-marble approach stairs
      b.box(0.4, 1.22, 0.2, 2.0, 0.55, 1.8, 0xe2e8f0);
      b.box(0.4, 1.77, -0.6, 3.4, 0.45, 2.2, 0xf8fafc); // elevated overlook terrace
      // White-marble & golden-dome foothill pavilion
      for (const [px, pz] of [
        [-0.8, -1.2],
        [1.6, -1.2],
        [-0.8, 0.0],
        [1.6, 0.0],
      ] as [number, number][]) {
        b.box(px, 2.22, pz, 0.32, 1.65, 0.32, 0xf8fafc);
      }
      b.box(0.4, 3.87, -0.6, 2.9, 0.35, 1.8, 0xf8fafc);
      b.box(0.4, 4.22, -0.6, 1.6, 0.55, 1.2, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.35 });

      // Desert steppe scrub & slender cypresses framing the Balkanabat oasis edge
      for (const [cx, cz] of [
        [-4.2, 3.4],
        [-2.8, 3.8],
        [3.8, 3.5],
        [4.8, 2.8],
      ] as [number, number][]) {
        b.box(cx, 0.77, cz, 0.26, 0.7, 0.26, 0x5c4033);
        b.box(cx, 1.47, cz, 0.85, 1.25, 0.85, 0x4d7c0f);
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
