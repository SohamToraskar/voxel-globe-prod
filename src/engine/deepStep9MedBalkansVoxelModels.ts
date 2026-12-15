import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 9 — Cyprus (+8), Malta (+8), Montenegro (+8), North Macedonia (+8) = 32 models
export function buildDeepStep9MedBalkansVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇨🇾 CYPRUS (+8)
    // ==========================================
    case 'cy9tombsofthekings': {
      // Coastal Paphos bedrock plinth + deep Mediterranean edge
      b.box(0, 0, 0, 13.4, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 4.7, 13.0, 0.12, 2.2, 0x38bdf8, { opacity: 0.72 });
      const sandstone = 0xd9a86c;
      const warmStone = 0xe7c28e;
      const darkStone = 0xa67c52;
      const shadowRock = 0x7c5938;
      // Outer carved bedrock plateau framing the sunken peristyle courtyard
      b.box(0, 0.55, -1.0, 12.2, 0.75, 9.2, sandstone);
      b.box(0, 1.3, -4.6, 11.8, 2.45, 1.8, sandstone); // back rock wall
      b.box(-5.0, 1.3, -1.0, 1.9, 2.45, 7.8, sandstone); // west rock wall
      b.box(5.0, 1.3, -1.0, 1.9, 2.45, 7.8, sandstone); // east rock wall
      b.box(-3.1, 1.3, 2.4, 2.6, 2.2, 1.4, warmStone); // front-left rim
      b.box(3.1, 1.3, 2.4, 2.6, 2.2, 1.4, warmStone); // front-right rim
      // Recessed courtyard floor + central open-air Doric peristyle (Tomb 3!)
      b.box(0, 1.25, -1.1, 7.8, 0.18, 5.8, darkStone);
      // Rock-cut ceremonial descending stairway into the sunken atrium
      for (let i = 0; i < 6; i++) {
        b.box(0, 1.3 + i * 0.32, 1.35 + i * 0.42, 2.1, 0.34, 0.46, warmStone);
      }
      // Monolithic fluted Doric rock-cut columns ringing the sunken courtyard
      const colCoords: [number, number][] = [
        [-2.8, -3.0], [-1.0, -3.0], [1.0, -3.0], [2.8, -3.0],
        [-2.8, -1.1], [2.8, -1.1],
        [-2.8, 0.8], [-1.0, 0.8], [1.0, 0.8], [2.8, 0.8],
      ];
      for (const [cx, cz] of colCoords) {
        b.box(cx, 1.43, cz, 0.68, 0.25, 0.68, darkStone); // plinth
        b.box(cx, 1.68, cz, 0.52, 2.15, 0.52, warmStone); // monolithic shaft
        b.box(cx, 3.83, cz, 0.78, 0.24, 0.78, sandstone); // Doric abacus capital
      }
      // Carved stone entablature & triglyph frieze resting atop columns
      b.box(0, 4.07, -3.0, 6.4, 0.48, 0.85, sandstone);
      b.box(-2.8, 4.07, -1.1, 0.85, 0.48, 4.6, sandstone);
      b.box(2.8, 4.07, -1.1, 0.85, 0.48, 4.6, sandstone);
      b.box(-1.9, 4.07, 0.8, 2.5, 0.48, 0.85, sandstone);
      b.box(1.9, 4.07, 0.8, 2.5, 0.48, 0.85, sandstone);
      // Recessed shadow alcoves (burial loculi) carved in back rock face
      for (const lx of [-2.4, 0, 2.4]) {
        b.box(lx, 1.65, -3.65, 1.15, 1.65, 0.45, shadowRock);
      }
      // Coastal scrub tufts & sunlit Greek amphora relic
      b.box(-5.2, 3.75, -3.8, 1.2, 0.55, 1.1, 0x65a30d);
      b.box(5.1, 3.75, -2.6, 1.1, 0.5, 1.2, 0x4d7c0f);
      b.box(0, 1.43, -1.1, 0.45, 0.72, 0.45, 0xc2410c);
      return true;
    }

    case 'cy9halasultantekke': {
      // Shimmering pink-tinted Larnaca Salt Lake & crystallized salt crust rim
      b.box(0, 0, 0, 13.6, 0.5, 11.8, 0xf9a8d4);
      b.box(0, 0.48, 1.6, 12.8, 0.12, 7.6, 0xfbcfe8, { opacity: 0.78 });
      // Pale salt-crusted shore embankment on north side
      b.box(0, 0.5, -2.8, 12.8, 0.75, 5.4, 0xfef3c7);
      b.box(-0.6, 1.25, -2.8, 9.6, 0.28, 4.4, 0xd6d3d1);
      const honey = 0xe6c185;
      const warmStone = 0xd4a662;
      const domeLead = 0x94a3b8;
      // Main Ottoman sandstone mosque prayer hall
      b.box(-1.2, 1.53, -3.0, 4.4, 2.75, 4.0, honey);
      // Arched front portico veranda
      for (const px of [-2.9, -1.75, -0.6, 0.55]) {
        b.box(px, 1.53, -0.75, 0.36, 1.95, 0.36, warmStone);
      }
      b.box(-1.2, 3.48, -0.75, 4.2, 0.38, 0.85, honey);
      // Stepped hemispherical dome + golden crescent finial
      b.box(-1.2, 4.28, -3.0, 3.5, 0.55, 3.2, warmStone);
      b.box(-1.2, 4.83, -3.0, 2.7, 0.65, 2.5, domeLead);
      b.box(-1.2, 5.48, -3.0, 1.8, 0.55, 1.7, 0xcbd5e1);
      b.box(-1.2, 6.03, -3.0, 0.9, 0.35, 0.9, 0x94a3b8);
      b.box(-1.2, 6.38, -3.0, 0.16, 0.75, 0.16, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Graceful slender sandstone minaret with balcony & spire
      b.box(1.9, 1.53, -2.6, 1.05, 1.45, 1.05, warmStone);
      b.box(1.9, 2.98, -2.6, 0.72, 3.9, 0.72, honey);
      b.box(1.9, 5.65, -2.6, 1.15, 0.32, 1.15, warmStone); // sherefe balcony
      b.box(1.9, 6.88, -2.6, 0.52, 1.15, 0.52, 0x64748b);
      b.box(1.9, 8.03, -2.6, 0.22, 0.75, 0.22, 0xfacc15);
      // Courtyard shrine pavilion on left
      b.box(-4.4, 1.53, -2.5, 1.9, 1.65, 2.0, honey);
      b.box(-4.4, 3.18, -2.5, 1.3, 0.55, 1.3, domeLead);
      // Swaying Mediterranean date palms & dark cypresses
      for (const [tx, tz] of [[-5.6, -1.2], [3.8, -1.6], [4.9, -3.2]]) {
        b.box(tx, 1.25, tz, 0.36, 3.2, 0.36, 0x92400e);
        b.box(tx, 4.4, tz, 2.1, 0.45, 0.5, 0x16a34a);
        b.box(tx, 4.4, tz, 0.5, 0.45, 2.1, 0x15803d);
        b.box(tx, 4.8, tz, 1.1, 0.35, 1.1, 0x22c55e);
      }
      // Wintering greater flamingos wading in the pink salt lake!
      for (const [fx, fz] of [[-2.6, 2.6], [-0.4, 3.4], [2.4, 2.2], [4.1, 3.6], [0.9, 1.8]]) {
        b.box(fx, 0.6, fz, 0.1, 0.72, 0.1, 0xfb7185);
        b.box(fx, 1.3, fz, 0.42, 0.32, 0.26, 0xf43f5e);
        b.box(fx + 0.22, 1.56, fz, 0.14, 0.42, 0.14, 0xfda4af);
      }
      return true;
    }

    case 'cy9akamasbluelagoon': {
      // Deep Mediterranean outer sea transitioning to electric cyan sandy lagoon
      b.box(0, 0, 0, 13.6, 0.5, 11.8, 0x0284c7);
      b.box(1.1, 0.48, 1.2, 9.8, 0.16, 8.2, 0x22d3ee, { opacity: 0.85 });
      b.box(1.5, 0.6, 1.4, 6.8, 0.12, 5.4, 0x67e8f9, { opacity: 0.82 }); // bright sandy shelf
      // Rugged Akamas limestone headland wrapping the west & north rim
      const limestone = 0xe7e0d0;
      const rockMid = 0xcbbba0;
      const cliffDark = 0x9c8b73;
      b.box(-4.6, 0.5, -0.6, 4.2, 2.2, 10.2, limestone);
      b.box(-5.0, 2.7, -1.6, 3.4, 2.0, 7.6, rockMid);
      b.box(-1.2, 0.5, -4.4, 9.6, 2.4, 2.8, limestone);
      b.box(-2.0, 2.9, -4.6, 7.6, 1.8, 2.2, rockMid);
      b.box(-4.8, 4.7, -3.6, 3.8, 1.2, 3.2, cliffDark);
      // Aphrodite’s Baths shaded cliff spring grotto with emerald pool & overhanging wild fig tree!
      b.box(-3.6, 1.3, -2.5, 2.2, 1.65, 2.0, 0x44403c); // cool grotto recess
      b.box(-3.5, 1.25, -2.2, 1.8, 0.22, 1.8, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.35 }); // mythic spring
      b.box(-3.6, 3.3, -2.0, 2.8, 0.75, 2.2, 0x15803d); // overhanging wild fig canopy
      b.box(-4.3, 2.9, -1.4, 1.4, 0.65, 1.2, 0x22c55e); // hanging ferns
      // Sun-bleached Akamas headland scrub & wild olive bushes
      b.box(-5.2, 5.9, -3.8, 2.0, 0.65, 1.8, 0x4d7c0f);
      b.box(1.4, 2.9, -4.4, 2.2, 0.6, 1.4, 0x65a30d);
      b.box(-4.8, 2.7, 3.0, 1.8, 0.55, 1.6, 0x84cc16);
      // White wooden Latchi excursion boat anchored in the glowing turquoise lagoon
      b.box(2.2, 0.7, 1.4, 2.8, 0.45, 1.15, 0xf8fafc);
      b.box(2.0, 1.15, 1.4, 1.6, 0.48, 0.95, 0x0284c7);
      b.box(2.0, 1.63, 1.4, 1.8, 0.14, 1.05, 0xf8fafc); // shade canopy
      b.box(3.4, 0.9, 1.4, 0.55, 0.25, 0.8, 0xd97706); // teak bow deck
      // Tiny turquoise kayak paddling near the limestone rocks
      b.box(-0.6, 0.7, 2.8, 1.35, 0.18, 0.38, 0xf97316);
      return true;
    }

    case 'cy9lefkaralacevillage': {
      // Stepped chalk-limestone Troodos hillside plinth
      b.box(0, 0, 0, 13.4, 0.75, 11.4, 0x84cc16);
      b.box(0, 0.75, -1.2, 12.2, 0.9, 8.8, 0xd6d3d1); // cobbled hill terrace
      b.box(0, 1.65, -2.8, 11.6, 1.1, 5.2, 0xe7e5e4); // upper village tier
      const chalkWall = 0xf5f2eb;
      const stoneTrim = 0xd6cbb8;
      const terracotta = 0xc2410c;
      const blueShutter = 0x2563eb;
      // Stepped Lefkara limestone mansions with iconic indigo-blue shutters & red terracotta roofs
      const buildHouse = (hx: number, hy: number, hz: number, w: number, h: number, d: number) => {
        b.box(hx, hy, hz, w, h, d, chalkWall);
        b.box(hx, hy + h, hz, w + 0.35, 0.38, d + 0.35, terracotta);
        b.box(hx, hy + h + 0.38, hz, w - 0.35, 0.42, d - 0.35, 0x9a3412);
        // Blue wooden shutters on front facade
        b.box(hx - w * 0.24, hy + h * 0.45, hz + d * 0.5 + 0.06, 0.46, 0.78, 0.14, blueShutter);
        b.box(hx + w * 0.24, hy + h * 0.45, hz + d * 0.5 + 0.06, 0.46, 0.78, 0.14, blueShutter);
        // Arched stone ground doorway
        b.box(hx, hy + 0.05, hz + d * 0.5 + 0.05, 0.65, 1.05, 0.14, 0x78350f);
      };
      buildHouse(-3.4, 2.75, -3.4, 3.2, 2.8, 2.8);
      buildHouse(0.3, 2.75, -3.8, 3.4, 3.3, 3.0);
      buildHouse(3.8, 2.75, -3.2, 3.0, 2.6, 2.8);
      buildHouse(-3.8, 1.65, 0.8, 2.9, 2.3, 2.6);
      buildHouse(3.6, 1.65, 0.9, 2.8, 2.4, 2.5);
      // Village bell tower of Holy Cross Church rising in the upper center
      b.box(0.3, 6.8, -3.8, 1.05, 1.85, 1.05, stoneTrim);
      b.box(0.3, 8.65, -3.8, 0.65, 0.45, 0.65, terracotta);
      b.box(0.3, 9.1, -3.8, 0.14, 0.65, 0.14, 0xfacc15);
      // Cobblestone lace alley & sunlit Lefkaritika white-and-ivory lace display canopy!
      b.box(0.0, 1.68, 1.6, 4.0, 0.14, 4.6, 0xa8a29e);
      b.box(0.0, 1.82, 1.6, 2.4, 0.65, 1.2, 0x92400e); // wooden craft display table
      b.box(0.0, 2.48, 1.6, 2.55, 0.14, 1.35, 0xffffff, { emissive: 0xe0f2fe, emissiveIntensity: 0.25 }); // intricate white lace cloth
      // Geometric lace pattern accents on the draped tablecloth
      for (const lx of [-0.8, 0, 0.8]) {
        b.box(lx, 2.58, 1.6, 0.26, 0.08, 0.72, 0x93c5fd);
      }
      // Bougainvillea crimson vines climbing the stone walls
      b.box(-2.2, 2.4, 2.1, 0.75, 1.35, 0.35, 0xdb2777);
      b.box(2.1, 2.6, 2.1, 0.7, 1.25, 0.35, 0xe11d48);
      return true;
    }

    case 'cy9kolossicrusadertower': {
      // Sunlit Limassol vineyard & sugar-plantation plain
      b.box(0, 0, 0, 13.4, 0.65, 11.6, 0x65a30d);
      b.box(-1.5, 0.65, -0.4, 7.6, 0.38, 7.4, 0xd6d3d1); // castle courtyard paving
      const honey = 0xdfb97a;
      const darkHoney = 0xc19655;
      const shadow = 0x57422a;
      // Iconic cube-shaped 21 m Knights Hospitaller Keep (1454)
      b.box(-2.0, 1.03, -0.5, 4.8, 6.2, 4.6, honey);
      // Corner ashlar buttress bands
      b.box(-4.35, 1.03, -2.75, 0.45, 6.2, 0.45, darkHoney);
      b.box(0.35, 1.03, -2.75, 0.45, 6.2, 0.45, darkHoney);
      b.box(-4.35, 1.03, 1.75, 0.45, 6.2, 0.45, darkHoney);
      b.box(0.35, 1.03, 1.75, 0.45, 6.2, 0.45, darkHoney);
      // Crenellated battlement parapet & iconic southern machicolation box
      for (let bx = -4.2; bx <= 0.2; bx += 1.1) {
        b.box(bx, 7.23, 1.65, 0.65, 0.65, 0.45, darkHoney);
        b.box(bx, 7.23, -2.65, 0.65, 0.65, 0.45, darkHoney);
      }
      for (let bz = -1.6; bz <= 0.6; bz += 1.1) {
        b.box(-4.2, 7.23, bz, 0.45, 0.65, 0.65, darkHoney);
        b.box(0.2, 7.23, bz, 0.45, 0.65, 0.65, darkHoney);
      }
      b.box(-2.0, 6.55, 2.05, 1.5, 1.1, 0.55, darkHoney); // overhanging machicolation
      // Elevated drawbridge stone staircase leading to first-floor entry
      b.box(-2.0, 1.03, 2.6, 1.35, 1.65, 1.75, darkHoney);
      b.box(-2.0, 2.68, 2.1, 1.05, 0.25, 0.9, 0x78350f); // wooden drawbridge
      b.box(-2.0, 2.93, 1.82, 0.95, 1.45, 0.2, shadow);
      // Twin recessed Crusader gothic windows & heraldic cross plaque
      b.box(-3.2, 4.4, 1.82, 0.65, 1.1, 0.18, shadow);
      b.box(-0.8, 4.4, 1.82, 0.65, 1.1, 0.18, shadow);
      b.box(-2.0, 4.9, 1.86, 0.55, 0.55, 0.12, 0xdc2626); // Knights Hospitaller shield
      // Adjacent 14th-century medieval sugar refinery hall & water-mill aqueduct arches!
      b.box(3.4, 0.65, -1.6, 3.6, 2.55, 4.4, darkHoney);
      b.box(3.4, 3.2, -1.6, 3.2, 0.55, 4.0, 0x9a3412); // vaulted roof edge
      // Stone aqueduct channel feeding water to the mill wheel
      for (const az of [1.4, 2.8, 4.2]) {
        b.box(4.2, 0.65, az, 0.65, 2.3, 0.65, honey);
      }
      b.box(4.2, 2.95, 2.4, 0.72, 0.52, 4.4, darkHoney);
      b.box(4.2, 3.47, 2.4, 0.36, 0.12, 4.2, 0x38bdf8); // rushing mill water
      // Ancient Commandaria grapevine rows in front
      for (const vx of [-4.6, -3.2, 1.8]) {
        b.box(vx, 0.65, 4.4, 0.95, 0.75, 1.5, 0x15803d);
      }
      return true;
    }

    case 'cy9famagustaothellocathedral': {
      // Famagusta walled harbor & sunlit golden plaza
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0284c7); // harbor water along east edge
      b.box(-1.6, 0.55, 0, 10.2, 0.65, 11.0, 0xe7d9be);
      const sandstone = 0xe5be83;
      const richGold = 0xcfa05c;
      const shadow = 0x57442d;
      // SOARING RAYONNANT GOTHIC ST. NICHOLAS CATHEDRAL (Lala Mustafa Pasha Mosque)
      b.box(-2.4, 1.2, -1.4, 5.4, 4.4, 5.8, sandstone); // main vaulted nave
      // Triple French Gothic gabled portals on front facade
      for (const px of [-4.1, -2.4, -0.7]) {
        b.box(px, 1.2, 1.65, 1.3, 2.25, 0.55, richGold);
        b.box(px, 1.3, 1.9, 0.75, 1.55, 0.25, shadow);
        b.box(px, 3.45, 1.65, 0.95, 0.65, 0.45, sandstone); // pointed gable
      }
      // Large traceried Gothic rose window above central portal
      b.box(-2.4, 4.1, 1.68, 1.5, 1.5, 0.3, richGold);
      b.box(-2.4, 4.25, 1.78, 1.05, 1.05, 0.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      // Twin truncated Reims-style Gothic towers
      b.box(-4.3, 5.6, 0.5, 1.55, 2.35, 1.65, sandstone);
      b.box(-0.5, 5.6, 0.5, 1.55, 2.35, 1.65, sandstone);
      // Slender Ottoman minaret crowning the left Gothic tower (added 1571)
      b.box(-4.3, 7.95, 0.5, 0.68, 2.65, 0.68, 0xf3e8d2);
      b.box(-4.3, 9.75, 0.5, 1.05, 0.28, 1.05, richGold);
      b.box(-4.3, 10.6, 0.5, 0.45, 0.95, 0.45, 0x475569);
      // Ancient 700-year-old Sycamore Fig tree in front of the cathedral!
      b.box(-2.4, 1.2, 3.8, 0.75, 1.45, 0.75, 0x78350f);
      b.box(-2.4, 2.55, 3.8, 2.3, 1.05, 2.0, 0x15803d);
      // OTHELLO CASTLE Venetian harbor bastion on the eastern waterfront
      b.box(3.9, 0.55, 1.6, 4.2, 3.0, 4.6, richGold);
      // Cylindrical Venetian corner watch towers & battlements
      b.box(2.1, 0.55, 3.5, 1.45, 3.65, 1.45, sandstone);
      b.box(5.6, 0.55, -0.3, 1.55, 3.85, 1.55, sandstone);
      b.box(3.9, 3.55, 3.7, 3.6, 0.45, 0.45, sandstone);
      // Winged Lion of St. Mark golden relief tablet over Othello gate
      b.box(3.9, 2.3, 3.95, 1.15, 0.72, 0.16, 0xfacc15);
      b.box(3.9, 1.15, 3.92, 0.95, 1.05, 0.2, shadow);
      return true;
    }

    case 'cy9kyreniahorseshoeharbour': {
      // Sapphire Mediterranean basin enclosed by iconic horseshoe stone quay
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0284c7);
      b.box(-0.6, 0.52, 0.5, 8.2, 0.1, 7.6, 0x38bdf8, { opacity: 0.72 });
      const quayStone = 0xd6c7b2;
      const warehouse = 0xe7d2b0;
      const castleStone = 0xd4ad76;
      const roofRed = 0xb45309;
      // Curved horseshoe stone quayside wrapping south, west, and northwest
      b.box(-5.2, 0.55, 0.2, 2.8, 0.85, 9.6, quayStone); // west quay
      b.box(-0.8, 0.55, 4.6, 10.6, 0.85, 2.4, quayStone); // south crescent quay
      b.box(-3.6, 0.55, -4.4, 6.2, 0.85, 2.4, quayStone); // north breakwater mole
      b.box(-0.5, 1.4, -4.4, 0.75, 1.9, 0.75, 0xf8fafc); // white harbor entrance lighthouse
      b.box(-0.5, 3.3, -4.4, 0.45, 0.45, 0.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Historic Ottoman carob warehouses & waterfront tavernas along the crescent
      const warehouseSpots: [number, number, number, number][] = [
        [-5.4, -2.6, 2.1, 2.2], [-5.4, 0.2, 2.1, 2.4], [-5.4, 3.0, 2.1, 2.2],
        [-3.0, 4.8, 2.2, 1.8], [-0.4, 4.8, 2.2, 1.8], [2.2, 4.8, 2.0, 1.8],
      ];
      for (const [wx, wz, ww, wd] of warehouseSpots) {
        b.box(wx, 1.4, wz, ww, 2.05, wd, warehouse);
        b.box(wx, 3.45, wz, ww + 0.18, 0.42, wd + 0.18, roofRed);
        b.box(wx + (wx < -4 ? 1.02 : 0), 1.9, wz + (wz > 3.5 ? -0.92 : 0), 0.45, 0.85, 0.22, 0x0284c7);
      }
      // MIGHTY VENETIAN KYRENIA CASTLE guarding the eastern harbor promontory!
      b.box(4.2, 0.55, -1.2, 4.8, 3.8, 6.4, castleStone);
      // Massive rounded Venetian corner bastions
      b.box(2.0, 0.55, -4.1, 1.85, 4.45, 1.85, 0xc49a60);
      b.box(6.1, 0.55, -4.1, 1.85, 4.45, 1.85, 0xc49a60);
      b.box(2.0, 0.55, 1.8, 1.85, 4.35, 1.85, 0xc49a60);
      b.box(6.1, 0.55, 1.8, 1.85, 4.35, 1.85, 0xc49a60);
      // Interior castle courtyard keep & chapel dome
      b.box(4.2, 4.35, -1.2, 3.4, 1.2, 4.4, 0xe7c896);
      b.box(4.2, 5.55, -1.6, 1.6, 0.9, 1.6, 0xb45309);
      // Wooden yachts & fishing boats moored inside the calm horseshoe marina
      for (const [bx, bz, hull] of [[-2.0, 1.2, 0xf8fafc], [-1.2, -1.2, 0xfef3c7], [0.4, 1.8, 0xef4444]]) {
        b.box(bx, 0.65, bz, 1.75, 0.34, 0.68, hull);
        b.box(bx, 0.99, bz, 0.12, 1.85, 0.12, 0xe2e8f0);
      }
      return true;
    }

    case 'cy9omodoswinevillage': {
      // Terraced Troodos Krasochoria vineyard slopes & cobblestone village square
      b.box(0, 0, 0, 13.4, 0.7, 11.4, 0x4d7c0f);
      b.box(0, 0.7, 0.4, 11.8, 0.45, 9.6, 0xd6d3d1); // cobbled square
      const stone = 0xe7dfd1;
      const trim = 0xc7bba6;
      const roofTile = 0xb45309;
      // TIMIOS STAVROS MONASTERY double-arched stone cloister along the north side
      b.box(-1.2, 1.15, -2.6, 9.2, 3.6, 3.2, stone);
      b.box(-1.2, 4.75, -2.6, 9.6, 0.55, 3.6, roofTile);
      // Double-tiered stone arcade arches facing the square
      for (const ax of [-4.6, -3.0, -1.4, 0.2, 1.8]) {
        b.box(ax, 1.25, -0.95, 0.85, 1.35, 0.3, 0x57534e);
        b.box(ax, 3.05, -0.95, 0.85, 1.15, 0.3, 0x44403c);
      }
      // Ornate carved monastery bell belfry rising above the tiled roof
      b.box(-1.2, 5.3, -1.6, 1.4, 2.35, 0.85, trim);
      b.box(-1.2, 6.2, -1.6, 0.52, 0.75, 0.95, 0xfacc15); // bronze bell
      b.box(-1.2, 7.65, -1.6, 0.16, 0.65, 0.16, 0xfacc15);
      // HISTORIC LINOS WOODEN WINE-PRESS HOUSE & giant oak lever beam on the east square!
      b.box(3.8, 1.15, 1.8, 3.6, 2.35, 3.2, trim);
      b.box(3.8, 3.5, 1.8, 3.9, 0.48, 3.5, roofTile);
      // Giant oak press beam & terracotta pithoi wine jars outside the press
      b.box(2.4, 1.65, 2.0, 2.8, 0.36, 0.36, 0x78350f); // massive oak lever beam
      for (const [jx, jz] of [[1.4, 3.2], [2.2, 3.5], [3.0, 3.4]]) {
        b.box(jx, 1.15, jz, 0.52, 0.92, 0.52, 0xc2410c); // clay Commandaria wine pithoi
      }
      // Grapevine-draped stone pergola shading traditional taverna tables
      for (const [px, pz] of [[-4.6, 1.8], [-1.2, 1.8], [-4.6, 4.2], [-1.2, 4.2]]) {
        b.box(px, 1.15, pz, 0.28, 2.25, 0.28, 0x78350f);
      }
      b.box(-2.9, 3.4, 3.0, 4.1, 0.42, 3.1, 0x15803d); // lush grape canopy
      for (const [gx, gz] of [[-3.8, 2.6], [-2.2, 3.4], [-3.1, 2.2]]) {
        b.box(gx, 3.1, gz, 0.28, 0.42, 0.28, 0x7e22ce); // hanging purple grapes!
      }
      return true;
    }

    // ==========================================
    // 🇲🇹 MALTA (+8)
    // ==========================================
    case 'mt9popeyevillagecove': {
      // Crystal turquoise Anchor Bay water & coastal limestone cove cliffs
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0284c7);
      b.box(1.4, 0.52, 1.4, 8.8, 0.14, 7.6, 0x22d3ee, { opacity: 0.8 });
      const cliff = 0xd9c29c;
      const cliffTop = 0xbda47c;
      // Curved limestone cliffs cradling Sweethaven on north & west sides
      b.box(-4.6, 0.55, -0.8, 4.2, 2.1, 9.6, cliff);
      b.box(0.4, 0.55, -4.0, 11.4, 2.2, 3.4, cliff);
      b.box(-5.0, 2.65, -2.6, 3.2, 1.6, 5.4, cliffTop);
      // Stone breakwater pier jutting into Anchor Bay
      b.box(-2.2, 0.55, 3.6, 3.6, 0.65, 1.2, 0x94a3b8);
      // WHIMSICAL CROOKED PASTEL TIMBER COTTAGES OF POPEYE VILLAGE (1980 film set!)
      const cottages: [number, number, number, number, number, number, number, number][] = [
        [-4.2, 2.65, 1.8, 2.2, 2.3, 2.0, 0xfb923c, 0x0369a1], // orange timber + blue shingle
        [-3.6, 2.65, -0.6, 2.3, 2.7, 2.2, 0xfef08a, 0xdc2626], // sunlit yellow + red gable
        [-1.8, 2.75, -3.1, 2.4, 3.1, 2.3, 0x38bdf8, 0x9a3412], // sky blue + terracotta roof
        [0.8, 2.75, -3.4, 2.6, 2.6, 2.2, 0xf472b6, 0x15803d], // coral pink + green roof
        [3.5, 2.75, -3.1, 2.4, 2.9, 2.1, 0xa3e635, 0xb45309], // lime timber + cedar roof
        [5.2, 2.0, -1.6, 2.0, 2.1, 2.0, 0xf59e0b, 0x1d4ed8], // harbor lookout shack
      ];
      for (const [cx, cy, cz, w, h, d, wall, roof] of cottages) {
        b.box(cx, cy, cz, w, h, d, wall);
        b.box(cx, cy + h, cz, w + 0.35, 0.45, d + 0.35, roof);
        b.box(cx, cy + h + 0.45, cz, w - 0.5, 0.55, d - 0.5, roof);
        // Glowing warm cottage windows & wooden jetty pilings
        b.box(cx, cy + h * 0.45, cz + d * 0.5 + 0.05, 0.55, 0.65, 0.12, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Iconic wooden waterfront boardwalk & Popeye’s colorful rowboat in Anchor Bay
      b.box(0.5, 0.72, -1.8, 6.2, 0.25, 1.05, 0x92400e);
      b.box(2.2, 0.68, 2.0, 1.8, 0.36, 0.78, 0xdc2626);
      b.box(2.2, 1.04, 2.0, 0.12, 1.45, 0.12, 0x78350f);
      b.box(2.5, 1.45, 2.0, 0.65, 0.85, 0.08, 0xf8fafc);
      return true;
    }

    case 'mt9dinglisunsetcliffs': {
      // Deep sunset Mediterranean sea + distant islet of Filfla on the horizon
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x1d4ed8);
      b.box(3.4, 0.52, 1.8, 5.4, 0.12, 7.6, 0xf97316, { opacity: 0.45 }); // molten sunset shimmer on waves
      b.box(5.0, 0.55, 3.6, 1.6, 0.85, 1.1, 0x64748b); // Filfla sea-stack islet
      // SHEER 253 m LAYERED GOLDEN LIMESTONE ESCARPMENT plunging vertically!
      const baseRock = 0xa6855b;
      const midGold = 0xd6ae72;
      const topLimestone = 0xebca91;
      b.box(-2.8, 0.55, -0.4, 7.2, 2.2, 10.6, baseRock);
      b.box(-3.1, 2.75, -0.5, 6.6, 2.1, 10.2, midGold);
      b.box(-3.4, 4.85, -0.6, 6.0, 1.85, 9.8, topLimestone);
      // Terraced carob fields & dry-stone rubble walls (ħitan tas-sejjieħ) on clifftop
      b.box(-3.6, 6.7, -0.6, 5.6, 0.35, 9.4, 0x65a30d);
      b.box(-0.9, 7.05, -0.6, 0.32, 0.42, 9.0, 0xd6d3d1); // cliff-edge stone parapet
      // Tiny iconic 1646 Chapel of St. Mary Magdalene perched at the sheer cliff rim!
      b.box(-3.4, 7.05, -1.8, 2.3, 1.75, 2.9, 0xf5deb3);
      b.box(-3.4, 8.8, -1.8, 2.0, 0.45, 2.6, 0xd4a96a);
      b.box(-3.4, 9.25, -0.6, 0.65, 0.85, 0.28, 0xf5deb3); // small bell gable
      b.box(-3.4, 7.1, -0.32, 0.62, 1.05, 0.14, 0x7c2d12);
      // Golden Maltese sunset sun disc glowing above the western horizon
      b.box(5.2, 4.8, -4.6, 2.0, 2.0, 0.35, 0xfde047, { emissive: 0xf97316, emissiveIntensity: 1.0 });
      // Coastal prickly-pear & carob scrub trees
      for (const [tx, tz] of [[-4.8, 2.4], [-2.4, 3.1], [-4.6, -4.1]]) {
        b.box(tx, 7.05, tz, 1.15, 0.72, 1.15, 0x15803d);
      }
      return true;
    }

    case 'mt9gozoramlabay': {
      // Translucent turquoise Mediterranean surf lapping Gozo’s fiery red-orange sand
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 3.0, 12.6, 0.14, 4.8, 0x38bdf8, { opacity: 0.76 });
      // Signature Ramla il-Ħamra BURNT-ORANGE / TERRACOTTA SAND CRESCENT!
      b.box(0, 0.55, -0.4, 12.4, 0.58, 5.2, 0xea580c);
      b.box(0, 0.95, -2.0, 11.4, 0.55, 3.2, 0xf97316);
      // Terraced green Gozitan valley hills flanking both sides
      b.box(-4.8, 0.55, -3.2, 4.0, 3.1, 5.0, 0xd6b582);
      b.box(-4.8, 3.65, -3.2, 3.8, 0.65, 4.8, 0x65a30d);
      b.box(4.8, 0.55, -3.0, 3.8, 2.6, 5.2, 0xd6b582);
      b.box(4.8, 3.15, -3.0, 3.6, 0.55, 5.0, 0x4d7c0f);
      // Iconic Tal-Mixta / Calypso Cave arched limestone window overlooking the red sand!
      b.box(-4.4, 2.1, -1.6, 2.2, 1.45, 1.6, 0x44403c); // dark cave opening framing the bay
      b.box(-4.4, 3.55, -1.6, 2.8, 0.75, 1.9, 0xe7d2b0); // cave cliff brow
      // Famous 1881 white limestone statue of Our Lady of Hope standing in the center of the sand
      b.box(0, 1.13, -0.5, 0.95, 0.85, 0.95, 0xe7e5e4);
      b.box(0, 1.98, -0.5, 0.45, 1.25, 0.45, 0xffffff);
      // Low Roman villa ruin walls peeking from the dunes & colorful beach parasols
      b.box(1.8, 1.45, -2.6, 2.1, 0.55, 1.4, 0xc2a87e);
      for (const [ux, uz, col] of [[-2.2, 0.3, 0xef4444], [2.4, 0.4, 0x0ea5e9], [0.9, 0.8, 0xfacc15]]) {
        b.box(ux, 1.13, uz, 0.1, 1.15, 0.1, 0xe2e8f0);
        b.box(ux, 2.25, uz, 1.1, 0.22, 1.1, col);
      }
      return true;
    }

    case 'mt9vittoriosafortstangelo': {
      // Valletta Grand Harbour deep blue waters wrapping three sides of the prow
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 0, 12.8, 0.1, 10.8, 0x0ea5e9, { opacity: 0.65 });
      const honey = 0xe8c589;
      const warmStone = 0xd2a866;
      const deepStone = 0xb58a4b;
      // 4-TIERED HONEY-LIMESTONE SEA BASTIONS jutting into Grand Harbour!
      // Tier 1: massive sea-level battery deck
      b.box(-0.6, 0.55, -0.4, 9.6, 1.65, 6.8, deepStone);
      b.box(4.4, 0.55, -0.4, 2.4, 1.45, 4.2, deepStone); // pointed harbor prow
      // Tier 2: middle gun casemate bastion
      b.box(-1.2, 2.2, -0.5, 7.6, 1.75, 5.4, warmStone);
      // Tier 3: upper cavalier fortress & Grand Master’s House
      b.box(-1.8, 3.95, -0.6, 5.6, 1.85, 4.2, honey);
      b.box(-2.4, 5.8, -0.6, 3.6, 1.35, 3.0, 0xf3dca8);
      // Cannon embrasures along Tier 1 & Tier 2 harbor walls
      for (const cx of [-3.2, -1.6, 0.0, 1.6]) {
        b.box(cx, 1.45, 3.02, 0.55, 0.55, 0.18, 0x334155);
        b.box(cx - 0.5, 3.15, 2.22, 0.52, 0.52, 0.18, 0x334155);
      }
      // Iconic Maltese stone GARDJOLA watch turret perched on the prow corner!
      b.box(4.8, 2.0, 1.2, 1.05, 1.75, 1.05, honey);
      b.box(4.8, 3.75, 1.2, 1.25, 0.45, 1.25, warmStone);
      b.box(4.8, 4.2, 1.2, 0.72, 0.55, 0.72, 0xdc2626); // Knights of Malta cupola cap
      // Sovereign Order of Malta red-and-white flag fluttering atop the citadel
      b.box(-2.4, 7.15, -0.6, 0.14, 1.85, 0.14, 0xe2e8f0);
      b.box(-1.8, 8.25, -0.6, 1.15, 0.65, 0.1, 0xdc2626);
      b.box(-1.8, 8.25, -0.58, 0.25, 0.65, 0.12, 0xffffff);
      // Traditional painted Maltese dgħajsa harbor water taxis gliding in Dockyard Creek
      for (const [bx, bz, c] of [[2.8, 4.2, 0xfacc15], [-2.2, 4.6, 0x16a34a]]) {
        b.box(bx, 0.65, bz, 1.85, 0.34, 0.62, 0x1e3a8a);
        b.box(bx, 0.88, bz, 1.65, 0.16, 0.66, c);
      }
      return true;
    }

    case 'mt9mostarotundadome': {
      // Maltese limestone town square parvis
      b.box(0, 0, 0, 13.4, 0.65, 11.8, 0xe5e0d5);
      b.box(0, 0.65, 0.2, 11.4, 0.45, 9.8, 0xd6ccb8);
      const honey = 0xebd09a;
      const warm = 0xd6b170;
      const silverDome = 0x94a3b8;
      // Monumental cylindrical Pantheon drum (37.2 m unsupported dome base!)
      b.box(0, 1.1, -0.8, 7.6, 4.0, 7.6, honey);
      b.box(0, 1.1, -0.8, 8.4, 3.8, 5.2, honey);
      b.box(0, 1.1, -0.8, 5.2, 3.8, 8.4, honey);
      // Giant stepped hemispherical unsupported dome + ribs + gilded cupola lantern!
      b.box(0, 5.1, -0.8, 7.4, 0.72, 7.4, warm);
      b.box(0, 5.82, -0.8, 6.4, 0.85, 6.4, silverDome);
      b.box(0, 6.67, -0.8, 5.1, 0.82, 5.1, 0xcbd5e1);
      b.box(0, 7.49, -0.8, 3.5, 0.68, 3.5, silverDome);
      b.box(0, 8.17, -0.8, 1.8, 0.45, 1.8, 0xe2e8f0);
      // Lantern cupola & golden cross
      b.box(0, 8.62, -0.8, 1.15, 1.15, 1.15, honey);
      b.box(0, 9.77, -0.8, 0.75, 0.55, 0.75, 0xfacc15);
      b.box(0, 10.32, -0.8, 0.16, 0.75, 0.16, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Classical Pantheon six-column Ionic front portico & triangular pediment
      b.box(0, 1.1, 3.8, 6.2, 0.55, 2.2, warm); // grand entry steps
      for (let i = 0; i < 6; i++) {
        const cx = -2.5 + i * 1.0;
        b.box(cx, 1.65, 4.2, 0.44, 3.35, 0.44, 0xf5e3be);
      }
      b.box(0, 5.0, 3.8, 6.4, 0.55, 1.8, honey);
      b.box(0, 5.55, 3.8, 4.6, 0.55, 1.5, warm);
      b.box(0, 6.1, 3.8, 2.6, 0.48, 1.2, honey);
      // Twin flanking neoclassical clock & bell towers
      for (const tx of [-4.2, 4.2]) {
        b.box(tx, 1.1, 3.2, 1.65, 5.2, 1.65, honey);
        b.box(tx, 4.8, 4.06, 0.82, 0.82, 0.14, 0xf8fafc); // iconic twin clock faces
        b.box(tx, 6.3, 3.2, 1.2, 1.25, 1.2, warm);
        b.box(tx, 7.55, 3.2, 0.75, 0.55, 0.75, 0xdc2626);
      }
      return true;
    }

    case 'mt9stpeterspool': {
      // Deep emerald-and-sapphire Mediterranean marine diving pool
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0369a1);
      b.box(0.5, 0.52, 0.8, 8.6, 0.16, 7.6, 0x10b981, { opacity: 0.78 });
      b.box(0.4, 0.62, 0.6, 5.8, 0.12, 5.2, 0x2dd4bf, { opacity: 0.78 });
      const paleRock = 0xf1e8d6;
      const slabRock = 0xe2d4b7;
      const lowerRock = 0xc5b393;
      // HORSESHOE AMPHITHEATER OF SMOOTH FLAT LIMESTONE DIVING LEDGES!
      // West diving shelf
      b.box(-4.6, 0.55, -0.2, 4.0, 1.95, 9.8, lowerRock);
      b.box(-4.4, 2.5, -0.2, 3.8, 0.42, 9.4, paleRock);
      // North back amphitheater shelves (tiered smooth sun decks)
      b.box(0.2, 0.55, -4.2, 11.6, 2.1, 3.2, lowerRock);
      b.box(0.2, 2.65, -4.2, 11.2, 0.45, 3.0, paleRock);
      b.box(-1.6, 3.1, -5.0, 8.2, 1.15, 1.6, slabRock);
      // East rocky limestone headland completing the natural horseshoe
      b.box(5.0, 0.55, -0.8, 3.2, 1.65, 7.6, lowerRock);
      b.box(4.9, 2.2, -0.8, 3.0, 0.38, 7.2, paleRock);
      // Metal diving ladder descending from the flat limestone slab into emerald water
      b.box(-2.45, 0.7, 1.0, 0.12, 2.25, 0.12, 0xe2e8f0);
      b.box(-2.45, 0.7, 1.55, 0.12, 2.25, 0.12, 0xe2e8f0);
      b.box(-2.45, 1.5, 1.28, 0.12, 0.1, 0.55, 0xe2e8f0);
      // Colorful sunbather towels laid across the flat bleached rock slabs
      b.box(-4.2, 2.94, 1.8, 1.35, 0.08, 0.78, 0xf97316);
      b.box(-1.2, 3.12, -3.5, 1.35, 0.08, 0.78, 0x06b6d4);
      b.box(4.6, 2.6, 0.8, 0.78, 0.08, 1.35, 0xfacc15);
      // Vibrant Marsaxlokk luzzu boat cruising past the pool mouth!
      b.box(1.4, 0.7, 4.4, 2.1, 0.42, 0.82, 0x2563eb);
      b.box(1.4, 1.05, 4.4, 1.9, 0.16, 0.86, 0xfacc15);
      b.box(2.35, 0.9, 4.4, 0.25, 0.25, 0.88, 0xdc2626); // painted bow trim
      return true;
    }

    case 'mt9gozotapinubasilica': {
      // Quiet rural Gozo hilltop green fields & curved stone forecourt
      b.box(0, 0, 0, 13.6, 0.65, 11.8, 0x65a30d);
      b.box(0, 0.65, 0.2, 11.4, 0.5, 9.6, 0xe5e0d5);
      const gozoStone = 0xf3e5c3;
      const carvedStone = 0xdec48e;
      const roofTerracotta = 0xc2410c;
      // NEO-ROMANESQUE BASILICA NAVE & TRANSEPT
      b.box(-0.8, 1.15, -1.6, 4.8, 3.6, 6.2, gozoStone);
      b.box(-0.8, 1.15, -2.2, 7.2, 3.2, 2.6, gozoStone); // crossing transept
      b.box(-0.8, 4.75, -1.6, 5.1, 0.65, 6.5, carvedStone);
      // Triangular gable & luminous carved rose window on front facade
      b.box(-0.8, 5.4, 1.25, 3.4, 0.85, 0.65, gozoStone);
      b.box(-0.8, 6.25, 1.25, 1.8, 0.65, 0.55, carvedStone);
      b.box(-0.8, 3.9, 1.56, 1.45, 1.45, 0.22, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      b.box(-0.8, 1.35, 1.56, 1.15, 1.75, 0.2, 0x78350f); // bronze sanctuary portal
      // Central crossing dome
      b.box(-0.8, 5.4, -2.2, 2.2, 1.1, 2.2, carvedStone);
      b.box(-0.8, 6.5, -2.2, 1.4, 0.65, 1.4, roofTerracotta);
      // SOARING 61 m FREE-STANDING CAMPANILE BELL TOWER to the right!
      b.box(4.2, 1.15, -1.2, 1.85, 7.6, 1.85, gozoStone);
      b.box(4.2, 8.75, -1.2, 1.65, 1.15, 1.65, carvedStone); // belfry loggia
      b.box(4.2, 9.15, -1.2, 0.72, 0.72, 1.72, 0x475569); // bell openings
      b.box(4.2, 9.9, -1.2, 1.15, 1.1, 1.15, gozoStone);
      b.box(4.2, 11.0, -1.2, 0.16, 0.75, 0.16, 0xfacc15);
      // Grand semicircular mosaic parvis colonnade curving around the front plaza!
      for (let i = 0; i < 7; i++) {
        const a = Math.PI * 0.12 + (i / 6) * Math.PI * 0.76;
        const px = -0.8 + Math.cos(a) * 4.5;
        const pz = 1.6 + Math.sin(a) * 3.1;
        b.box(px, 1.15, pz, 0.52, 1.55, 0.52, carvedStone);
        b.box(px, 2.7, pz, 0.95, 0.35, 0.75, 0x2563eb); // blue mosaic frieze
      }
      return true;
    }

    case 'mt9marsalfornsaltpans': {
      // Northern Gozo deep blue sea lapping a hand-carved sandstone salt shelf
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 4.4, 13.2, 0.12, 2.6, 0x38bdf8, { opacity: 0.75 });
      const rockShelf = 0xdcc59a;
      const ridge = 0xc5aa7c;
      // Flat wave-planed coastal limestone bench holding the Roman/Xwejni salt pans
      b.box(0, 0.55, -0.4, 12.8, 0.62, 8.2, rockShelf);
      // GEOMETRIC CHECKERBOARD OF SHALLOW EVAPORATIVE SALT PANS (5x3 grid!)
      const panColors = [0x7dd3fc, 0xe0f2fe, 0xf8fafc, 0xbae6fd, 0xffffff];
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 5; col++) {
          const px = -4.6 + col * 2.3;
          const pz = -1.6 + row * 2.05;
          // Raised hand-cut limestone divider rim
          b.box(px, 1.17, pz, 2.15, 0.22, 1.9, ridge);
          // Shimmering brine or sparkling white sea salt crystal pool inside
          const c = panColors[(row * 2 + col) % panColors.length];
          b.box(px, 1.24, pz, 1.82, 0.18, 1.58, c, {
            emissive: c === 0xffffff ? 0xe0f2fe : 0x000000,
            emissiveIntensity: c === 0xffffff ? 0.35 : 0,
          });
        }
      }
      // Small conical pyramids of freshly swept Gozo sea salt drying on the rim!
      for (const [sx, sz] of [[-3.5, 2.5], [1.1, 0.45], [3.4, 2.5]]) {
        b.box(sx, 1.38, sz, 0.75, 0.36, 0.75, 0xffffff);
        b.box(sx, 1.74, sz, 0.42, 0.32, 0.42, 0xf8fafc);
      }
      // Wind-sculpted yellow sandstone cliff behind the pans with salt-storage caves!
      b.box(0, 1.17, -4.7, 12.4, 2.65, 2.2, 0xd4b073);
      b.box(-2.8, 3.82, -4.9, 5.8, 1.1, 1.6, 0xc29b5e);
      for (const cx of [-3.4, 0.2, 3.6]) {
        b.box(cx, 1.25, -3.65, 1.25, 1.5, 0.55, 0x44403c); // dark carved cave storage vault
      }
      return true;
    }

    // ==========================================
    // 🇲🇪 MONTENEGRO (+8)
    // ==========================================
    case 'me9lovcennjegosmausoleum': {
      // Dramatic 1,657 m Jezerski Vrh rocky peak of Mount Lovćen ("Black Mountain")
      b.box(0, 0, 0, 13.4, 0.7, 11.6, 0x475569);
      b.box(0, 0.7, -0.4, 11.4, 1.4, 9.4, 0x64748b);
      b.box(0, 2.1, -0.6, 9.2, 1.6, 7.6, 0x78716c);
      b.box(0, 3.7, -0.8, 7.4, 1.35, 6.2, 0x94a3b8);
      // 461-STEP ROCK-CUT CEREMONIAL STAIRWAY climbing the front slope!
      for (let i = 0; i < 9; i++) {
        b.box(0, 0.7 + i * 0.48, 4.9 - i * 0.44, 1.65, 0.48, 0.52, 0xd6d3d1);
      }
      // IVAN MEŠTROVIĆ MONUMENTAL GRANITE MAUSOLEUM crowning the summit
      const granite = 0xcbd5e1;
      const darkGranite = 0x334155;
      b.box(0, 5.05, -0.8, 4.6, 0.55, 5.0, granite); // summit terrace plinth
      // Main mausoleum granite chapel
      b.box(0, 5.6, -1.2, 3.4, 2.65, 3.4, granite);
      b.box(0, 8.25, -1.2, 3.7, 0.45, 3.7, 0x94a3b8);
      // Iconic glowing golden mosaic interior glimpse & twin black granite caryatids
      b.box(0, 6.1, 0.52, 1.45, 1.85, 0.25, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(-0.95, 5.6, 0.75, 0.55, 2.45, 0.55, darkGranite); // left caryatid
      b.box(0.95, 5.6, 0.75, 0.55, 2.45, 0.55, darkGranite); // right caryatid
      b.box(0, 8.05, 0.75, 2.8, 0.48, 0.75, granite); // portico lintel
      // Iconic CIRCULAR PANORAMIC OVERLOOK ("Guvno") behind the mausoleum!
      b.box(0, 5.05, -3.7, 0.95, 0.45, 1.5, granite); // ridge bridge
      b.box(0, 4.95, -4.8, 3.2, 0.55, 2.2, 0xe2e8f0);
      b.box(0, 5.5, -5.6, 2.8, 0.35, 0.35, 0x94a3b8); // overlook parapet
      // Windswept alpine pine shrubs clinging to Lovćen’s dark stone flanks
      for (const [px, pz] of [[-4.8, 2.2], [4.6, 2.0], [-4.4, -2.8], [4.4, -2.6]]) {
        b.box(px, 2.1, pz, 1.15, 0.95, 1.15, 0x166534);
      }
      return true;
    }

    case 'me9biogradskagoralake': {
      // Mirror-like emerald glacial Lake Biograd nestled inside Europe’s virgin forest!
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0f766e);
      b.box(0.4, 0.52, 0.8, 9.2, 0.14, 7.6, 0x10b981, { opacity: 0.8 });
      b.box(0.6, 0.62, 0.8, 6.2, 0.1, 4.8, 0x34d399, { opacity: 0.65 });
      // Lush mossy forest shoreline banks framing north, west, and east
      b.box(0, 0.55, -4.4, 13.2, 1.15, 2.8, 0x15803d);
      b.box(-5.2, 0.55, -0.4, 3.0, 1.25, 9.8, 0x166534);
      b.box(5.4, 0.55, -1.6, 2.6, 1.05, 6.8, 0x15803d);
      // Bjelasica mountain ridge rising gently behind the forest
      b.box(0, 1.7, -4.8, 12.2, 1.65, 2.0, 0x14532d);
      // TOWERING 500-YEAR-OLD PRIMEVAL BEECH, MAPLE & FIR TREES!
      const primevalTrees: [number, number, number, number][] = [
        [-5.2, -3.6, 4.2, 0x16a34a], [-3.2, -4.4, 4.6, 0x22c55e], [-0.8, -4.6, 4.9, 0x15803d],
        [1.8, -4.5, 4.5, 0x84cc16], [4.4, -4.2, 4.4, 0x16a34a], [-5.4, -0.6, 3.8, 0x15803d],
        [-5.0, 2.2, 3.6, 0x22c55e], [5.4, -1.2, 3.9, 0x166534], [5.2, 1.4, 3.2, 0x65a30d],
      ];
      for (const [tx, tz, h, leaf] of primevalTrees) {
        const base = tz < -3.8 ? 2.4 : 1.65;
        b.box(tx, base, tz, 0.42, h, 0.42, 0x713f12);
        b.box(tx, base + h * 0.55, tz, 2.0, 1.35, 2.0, leaf);
        b.box(tx, base + h * 0.85, tz, 1.35, 1.15, 1.35, 0x4ade80);
      }
      // Wooden boardwalk pier & traditional timber rowboats moored on emerald glass
      b.box(-2.4, 0.72, 2.8, 3.4, 0.24, 0.95, 0x92400e);
      b.box(-3.6, 0.55, 2.8, 0.22, 0.45, 0.22, 0x78350f);
      b.box(-1.0, 0.55, 2.8, 0.22, 0.45, 0.22, 0x78350f);
      // Pair of classic Biogradska wooden rowboats
      for (const [bx, bz] of [[0.6, 2.2], [2.4, 0.6]]) {
        b.box(bx, 0.68, bz, 1.85, 0.34, 0.78, 0xb45309);
        b.box(bx, 0.86, bz, 1.5, 0.16, 0.54, 0xd97706);
      }
      return true;
    }

    case 'me9ulcinjadabojana': {
      // River-meets-sea delta: emerald Bojana River channels meeting deep Adriatic surf
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0284c7); // Adriatic Sea along south
      b.box(0, 0.52, -1.6, 12.8, 0.14, 7.6, 0x0d9488, { opacity: 0.82 }); // emerald Bojana River
      // Triangular sandy tip of Ada Bojana Island & golden dunes!
      b.box(0.4, 0.55, 2.8, 7.6, 0.52, 3.8, 0xfcd34d);
      b.box(0.6, 0.95, 2.4, 5.2, 0.38, 2.4, 0xfde68a);
      // Marsh reed banks along the northern river bend
      b.box(-4.6, 0.55, -4.4, 4.2, 0.75, 2.4, 0x4d7c0f);
      b.box(4.6, 0.55, -4.4, 4.2, 0.75, 2.4, 0x65a30d);
      // ICONIC WOODEN STILT HOUSES ("SOJENICE") cantilevered over the Bojana River!
      const stiltHouses: [number, number, number][] = [
        [-4.2, -1.4, 0xb45309], [-1.2, -2.2, 0xd97706], [2.0, -2.2, 0x92400e],
      ];
      for (const [hx, hz, wood] of stiltHouses) {
        // Timber pilings standing straight in the river
        for (const [dx, dz] of [[-1.0, -0.8], [1.0, -0.8], [-1.0, 0.8], [1.0, 0.8]]) {
          b.box(hx + dx, 0.55, hz + dz, 0.22, 1.35, 0.22, 0x573b26);
        }
        // Overwater timber deck & cozy pitched-roof river cottage
        b.box(hx, 1.9, hz, 2.5, 0.22, 2.3, 0x78350f);
        b.box(hx, 2.12, hz - 0.15, 2.0, 1.55, 1.65, wood);
        b.box(hx, 3.67, hz - 0.15, 2.35, 0.45, 2.0, 0xdc2626);
        b.box(hx, 4.12, hz - 0.15, 1.45, 0.42, 1.4, 0x991b1b);
        b.box(hx, 2.65, hz + 0.72, 0.65, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Wooden connecting boardwalk linking the stilt cottages
      b.box(-1.1, 1.92, -3.3, 8.6, 0.2, 0.75, 0x92400e);
      // Traditional counterbalanced "KALIMERA" fishing dip-net rig on east bank!
      b.box(4.8, 0.55, -0.6, 1.4, 1.5, 1.4, 0x78350f);
      b.box(4.8, 2.05, -0.6, 1.2, 1.2, 1.2, 0xb45309);
      b.box(3.8, 2.9, 0.2, 2.6, 0.16, 0.16, 0x573b26); // cantilevered boom pole
      b.box(2.7, 1.15, 0.2, 1.65, 0.12, 1.65, 0xe2e8f0, { opacity: 0.6 }); // suspended square net
      // Colorful kitesurfing wing soaring over the Adriatic sandbar!
      b.box(2.8, 3.6, 3.6, 1.6, 0.55, 0.35, 0xec4899);
      b.box(2.8, 3.6, 3.6, 0.85, 0.62, 0.38, 0xfacc15);
      return true;
    }

    case 'me9oldbarcitadelolive': {
      // Rocky foothills below Mount Rumija & Mediterranean olive grove
      b.box(0, 0, 0, 13.4, 0.65, 11.6, 0x65a30d);
      // Stepped limestone hilltop spur supporting Old Bar’s ruined ghost-town citadel
      b.box(-1.6, 0.65, -1.2, 8.8, 1.45, 7.6, 0xa8a29e);
      b.box(-2.0, 2.1, -1.8, 7.4, 1.4, 5.8, 0xb8b2a6);
      const ruinStone = 0xd6d3d1;
      const weathered = 0xa8a29e;
      // Fortified citadel curtain walls & ruined archways
      b.box(-2.0, 3.5, 0.9, 7.0, 1.65, 0.55, ruinStone);
      b.box(-5.3, 3.5, -1.8, 0.55, 1.85, 5.6, weathered);
      b.box(-2.0, 3.5, -4.4, 7.0, 2.1, 0.55, ruinStone);
      // Iconic Venetian Clock Tower (Sahat Kula) rising above the stone ruins
      b.box(-3.6, 3.5, -2.4, 1.75, 4.45, 1.75, ruinStone);
      b.box(-3.6, 6.7, -1.48, 0.72, 0.72, 0.14, 0xf8fafc); // clock face
      b.box(-3.6, 7.95, -2.4, 1.95, 0.45, 1.95, 0xb45309);
      // Ruined Byzantine church nave & Ottoman hammam domes
      b.box(-0.6, 3.5, -2.4, 2.6, 1.85, 2.2, weathered);
      b.box(-0.6, 5.35, -2.4, 1.45, 0.65, 1.45, 0x94a3b8);
      // Iconic multi-arched OTTOMAN STONE AQUEDUCT spanning the ravine on the north-east!
      for (const ax of [1.6, 3.0, 4.4]) {
        b.box(ax, 0.65, -3.2, 0.65, 3.45, 0.72, ruinStone);
      }
      b.box(3.0, 4.1, -3.2, 4.2, 0.55, 0.78, weathered);
      // STARA MASLINA — Legendary 2,200-year-old ancient olive tree in the foreground!
      b.box(4.2, 0.65, 2.4, 3.4, 0.45, 3.4, 0x78716c); // circular stone memorial ring
      // Massive gnarled ancient trunk (10 m circumference!)
      b.box(4.2, 1.1, 2.4, 1.45, 1.85, 1.35, 0x57534e);
      b.box(3.7, 2.55, 2.1, 0.75, 0.95, 0.65, 0x78716c);
      b.box(4.7, 2.55, 2.7, 0.75, 0.95, 0.65, 0x78716c);
      // Silvery-green ancient olive canopy
      b.box(4.2, 3.3, 2.4, 3.4, 1.15, 3.2, 0x4d7c0f);
      b.box(4.2, 4.25, 2.4, 2.4, 0.85, 2.3, 0x84cc16);
      return true;
    }

    case 'me9cetinjeroyalmonastery': {
      // Cetinje valley limestone courtyard backed by Orlov Krš (Eagle’s Rock) bluff
      b.box(0, 0, 0, 13.4, 0.65, 11.6, 0x65a30d);
      b.box(0, 0.65, 0.8, 11.8, 0.42, 8.8, 0xe2e8f0); // pale stone square
      // Dramatic limestone cliff of Orlov Krš rising behind the monastery
      b.box(-0.6, 0.65, -4.0, 12.2, 4.6, 3.0, 0x94a3b8);
      b.box(-2.4, 5.25, -4.4, 7.6, 1.9, 2.2, 0xcbd5e1);
      // White memorial pavilion of Vladika Danilo perched atop Eagle’s Rock!
      b.box(-3.2, 7.15, -4.4, 1.65, 1.35, 1.65, 0xf8fafc);
      b.box(-3.2, 8.5, -4.4, 1.25, 0.45, 1.25, 0x94a3b8);
      // CETINJE MONASTERY fortified stone wings & iconic double-arched white balconies!
      const stone = 0xe7e5e4;
      const trim = 0xd6d3d1;
      const redRoof = 0xc2410c;
      // Main cloister L-wing
      b.box(0.4, 1.07, -1.2, 8.4, 3.45, 3.2, stone);
      b.box(0.4, 4.52, -1.2, 8.8, 0.65, 3.6, redRoof);
      b.box(0.4, 5.17, -1.2, 7.8, 0.45, 2.4, 0x9a3412);
      // Graceful double-tiered white limestone arcades across front facade
      for (const ax of [-2.8, -1.2, 0.4, 2.0, 3.6]) {
        b.box(ax, 1.15, 0.45, 0.88, 1.25, 0.25, 0x475569); // lower arcade arches
        b.box(ax, 2.85, 0.45, 0.88, 1.15, 0.25, 0x334155); // upper balcony arches
      }
      // Small vaulted Church of the Nativity of the Virgin & stone bell gable
      b.box(-3.4, 1.07, 1.2, 2.6, 2.95, 3.2, trim);
      b.box(-3.4, 4.02, 1.2, 2.8, 0.55, 3.4, redRoof);
      b.box(-3.4, 4.57, 2.55, 1.05, 1.35, 0.35, stone); // triple bell gable
      b.box(-3.4, 5.92, 2.55, 0.14, 0.55, 0.14, 0xfacc15);
      // Historic stone defensive perimeter wall & tall cypresses flanking the royal courtyard
      b.box(1.4, 1.07, 3.8, 7.6, 1.15, 0.45, trim);
      b.box(1.4, 1.07, 3.8, 1.45, 1.45, 0.52, 0x78350f); // arched wooden gate
      for (const [cx, cz] of [[-5.2, 2.8], [5.2, 1.6], [5.0, -2.0]]) {
        b.box(cx, 1.07, cz, 0.68, 3.2, 0.68, 0x166534);
        b.box(cx, 4.27, cz, 0.4, 1.1, 0.4, 0x15803d);
      }
      return true;
    }

    case 'me9prokletijelimestonespires': {
      // Emerald Grebaje alpine glacial valley meadow
      b.box(0, 0, 0, 13.6, 0.7, 11.8, 0x15803d);
      b.box(0, 0.68, 2.2, 12.0, 0.18, 6.2, 0x4d7c0f);
      // Icy aquamarine Eye of Skakavica (Oko Skakavice) karst spring pool!
      b.box(2.4, 0.78, 3.0, 3.6, 0.18, 2.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.4 });
      b.box(2.4, 0.86, 3.0, 2.2, 0.12, 1.5, 0x67e8f9, { opacity: 0.85 });
      // JAGGED "BALKAN DOLOMITES" KARANFILI & ZLA KOLATA LIMESTONE SPIRES!
      const darkRock = 0x64748b;
      const lightKarst = 0xcbd5e1;
      const snowCap = 0xf8fafc;
      const buildSpire = (sx: number, sz: number, w: number, h: number) => {
        b.box(sx, 0.7, sz, w, h * 0.35, w * 0.9, darkRock);
        b.box(sx, 0.7 + h * 0.35, sz, w * 0.72, h * 0.35, w * 0.68, 0x94a3b8);
        b.box(sx, 0.7 + h * 0.7, sz, w * 0.42, h * 0.22, w * 0.4, lightKarst);
        b.box(sx, 0.7 + h * 0.92, sz, w * 0.22, h * 0.14, w * 0.22, snowCap);
      };
      buildSpire(-4.2, -2.4, 3.8, 7.2);
      buildSpire(-1.4, -3.2, 4.2, 9.6); // towering Karanfili razor pinnacle!
      buildSpire(1.8, -3.0, 4.0, 8.8);
      buildSpire(4.5, -2.2, 3.4, 6.8);
      // Sharp jagged foreground scree & snow couloirs
      b.box(-0.1, 0.7, -0.8, 1.4, 2.8, 1.6, 0xf1f5f9);
      b.box(-3.0, 0.7, -0.2, 2.2, 2.2, 1.8, 0x94a3b8);
      // Alpine spruce forest & rustic shepherd’s katun wooden A-frame hut in Grebaje Valley
      for (const [tx, tz] of [[-4.8, 2.2], [-3.4, 3.6], [-1.4, 3.8], [5.2, 1.6], [4.8, 3.6]]) {
        b.box(tx, 0.7, tz, 0.26, 0.85, 0.26, 0x713f12);
        b.box(tx, 1.45, tz, 1.2, 0.85, 1.2, 0x14532d);
        b.box(tx, 2.25, tz, 0.75, 0.8, 0.75, 0x166534);
      }
      // Wooden hiker katun hut
      b.box(-2.4, 0.7, 2.0, 1.8, 1.15, 1.5, 0x92400e);
      b.box(-2.4, 1.85, 2.0, 2.1, 0.75, 1.75, 0x78350f);
      return true;
    }

    case 'me9hercegnovifortemare': {
      // Sparkling Adriatic Sea at the entrance to Boka Bay
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 3.8, 13.0, 0.14, 3.6, 0x38bdf8, { opacity: 0.72 });
      const seaStone = 0xd6cfc2;
      const fortDark = 0xa8a29e;
      const terracotta = 0xc2410c;
      // Steep coastal hillside rising behind Herceg Novi’s sea promenade
      b.box(0, 0.55, -2.6, 13.0, 2.2, 5.8, 0x94a3b8);
      b.box(0, 2.75, -3.8, 12.6, 2.2, 3.6, 0x65a30d);
      // FORTE MARE ("Sea Fortress") crenellated bastions rising straight from breaking waves!
      b.box(-2.0, 0.55, 0.8, 5.8, 3.6, 4.4, seaStone);
      b.box(-2.0, 4.15, 0.8, 5.4, 0.45, 4.0, fortDark); // open-air summer cinema deck
      // Battlement merlons along the sea-facing rampart
      for (let mx = -4.5; mx <= 0.5; mx += 1.0) {
        b.box(mx, 4.6, 2.8, 0.58, 0.55, 0.36, seaStone);
      }
      // Fort corner watchtower & arched sea-wall tunnel gate
      b.box(-4.4, 4.6, -0.8, 1.5, 1.85, 1.5, fortDark);
      b.box(-2.0, 1.1, 3.02, 1.05, 1.35, 0.2, 0x334155);
      // "CITY OF A THOUSAND STEPS" cascading limestone stairway climbing beside Forte Mare!
      for (let i = 0; i < 8; i++) {
        b.box(2.4, 0.65 + i * 0.5, 2.2 - i * 0.68, 1.85, 0.52, 0.72, 0xf1f5f9);
      }
      // Terraced Adriatic Old-Town stone houses with red tile roofs & vivid pink bougainvillea
      b.box(-3.6, 4.95, -4.0, 3.0, 2.2, 2.4, 0xfef3c7);
      b.box(-3.6, 7.15, -4.0, 3.2, 0.52, 2.6, terracotta);
      b.box(0.4, 4.95, -4.2, 2.8, 2.5, 2.4, 0xf5f5f4);
      b.box(0.4, 7.45, -4.2, 3.0, 0.52, 2.6, terracotta);
      b.box(4.6, 2.75, -1.8, 2.8, 2.3, 2.6, 0xfef3c7);
      b.box(4.6, 5.05, -1.8, 3.0, 0.52, 2.8, terracotta);
      // Cascading magenta bougainvillea & Mediterranean palm trees on promenade
      b.box(3.5, 2.6, 0.6, 0.85, 1.45, 0.55, 0xdb2777);
      b.box(4.8, 0.55, 1.6, 0.32, 2.4, 0.32, 0x78350f);
      b.box(4.8, 2.95, 1.6, 1.8, 0.42, 1.8, 0x16a34a);
      return true;
    }

    case 'me9durmitorsedlopass': {
      // High-alpine 1,907 m emerald Durmitor highland meadows
      b.box(0, 0, 0, 13.6, 0.8, 11.8, 0x4d7c0f);
      b.box(0, 0.8, 0.4, 12.6, 0.65, 9.6, 0x65a30d);
      // TOWERING FOLDED-STRATA LIMESTONE MASSIFS flanking Sedlo ("Saddle") Pass!
      const grayRock = 0x94a3b8;
      const paleStrata = 0xe2e8f0;
      const darkStrata = 0x64748b;
      // Left iconic Sedlena Greda folded saddle peak
      b.box(-4.2, 1.45, -1.6, 4.6, 2.6, 6.4, darkStrata);
      b.box(-4.4, 4.05, -2.0, 3.8, 2.2, 5.0, grayRock);
      b.box(-4.6, 6.25, -2.4, 2.4, 1.85, 3.4, paleStrata);
      b.box(-4.6, 8.1, -2.4, 1.2, 0.95, 1.6, 0xf8fafc); // crisp ridge crest
      // Diagonal folded geological rock bands (signature Durmitor strata!)
      b.box(-2.8, 2.8, -0.2, 1.6, 0.55, 4.4, paleStrata);
      b.box(-3.2, 4.8, -0.8, 1.8, 0.55, 3.8, darkStrata);
      // Right Bobotov Kuk / Uvita Greda shoulder peak
      b.box(4.6, 1.45, -2.2, 4.2, 2.4, 5.4, darkStrata);
      b.box(4.8, 3.85, -2.6, 3.2, 2.0, 4.0, grayRock);
      b.box(5.0, 5.85, -2.8, 1.8, 1.35, 2.4, paleStrata);
      // ICONIC 1,907 m PAVED ALPINE SWITCHBACK ROAD threading through the saddle!
      for (let i = 0; i < 8; i++) {
        const t = i / 7;
        const rx = -0.8 + Math.sin(t * Math.PI * 1.4) * 2.1;
        const rz = 4.6 - t * 8.6;
        const ry = 1.45 + Math.sin(t * Math.PI) * 1.15;
        b.box(rx, ry, rz, 1.55, 0.24, 1.45, 0x334155);
        b.box(rx, ry + 0.24, rz, 0.16, 0.04, 0.72, 0xfef08a); // center road stripe
      }
      // Iconic wooden "SEDLO 1907 m" mountain pass elevation signpost & wooden bench!
      b.box(1.7, 2.3, 0.6, 0.18, 1.65, 0.18, 0x78350f);
      b.box(1.7, 3.55, 0.6, 1.45, 0.62, 0.16, 0xfef3c7);
      // Grazing white mountain sheep dots across the emerald highland meadow
      for (const [sx, sz] of [[-1.6, 3.4], [-0.8, 3.8], [3.2, 2.6], [3.9, 3.1]]) {
        b.box(sx, 1.45, sz, 0.45, 0.34, 0.3, 0xf8fafc);
      }
      return true;
    }

    // ==========================================
    // 🇲🇰 NORTH MACEDONIA (+8)
    // ==========================================
    case 'mk9ohridancienttheatre': {
      // Sapphire Lake Ohrid edge & terraced Old Town hill
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 4.5, 13.0, 0.12, 2.4, 0x38bdf8, { opacity: 0.75 });
      b.box(0, 0.55, -1.0, 12.6, 0.85, 8.8, 0x65a30d);
      const marble = 0xf1ece1;
      const tierStone = 0xd6cfc2;
      // Circular performance orchestra floor (c. 200 BCE Hellenistic Theatre!)
      b.box(0, 1.4, 0.8, 4.4, 0.22, 3.2, 0xe7dfd1);
      // Stepped semicircular limestone CAVEA tiers curving around the orchestra!
      const tierRadii = [2.6, 3.35, 4.1, 4.85, 5.55];
      tierRadii.forEach((r, idx) => {
        const segs = 11;
        for (let i = 0; i < segs; i++) {
          const a = Math.PI + (i / (segs - 1)) * Math.PI; // back semicircle
          const sx = Math.cos(a) * r;
          const sz = 0.8 + Math.sin(a) * (r * 0.88);
          b.box(sx, 1.55 + idx * 0.56, sz, 1.05, 0.56, 0.95, idx % 2 === 0 ? marble : tierStone);
        }
      });
      // Ancient stone stage skene foundation along the southern rim
      b.box(0, 1.4, 2.8, 5.6, 0.78, 0.75, tierStone);
      // Iconic whitewashed Ohrid Ottoman bay-window houses & red tile roofs perched above the theatre!
      for (const [hx, hz] of [[-4.8, -3.6], [0.0, -4.6], [4.8, -3.6]]) {
        b.box(hx, 3.6, hz, 2.4, 1.55, 2.1, 0xf8fafc);
        b.box(hx, 5.15, hz, 2.8, 1.15, 2.4, 0xffffff); // cantilevered upper floor
        b.box(hx, 6.3, hz, 3.0, 0.5, 2.6, 0xc2410c); // terracotta roof
      }
      // Glowing summer-festival stage lights along the ancient orchestra rim
      for (const lx of [-2.0, 0, 2.0]) {
        b.box(lx, 2.18, 2.8, 0.28, 0.28, 0.28, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      }
      return true;
    }

    case 'mk9pelisterglacialeyes': {
      // High-alpine Baba Mountain granite ridge & endemic Molika pine slopes
      b.box(0, 0, 0, 13.6, 0.75, 11.8, 0x4d7c0f);
      // Rugged granite mountain cirque embracing the twin glacial lakes ("Pelisterski Oči")
      const granite = 0x78716c;
      const paleGranite = 0xa8a29e;
      b.box(0, 0.75, -2.8, 12.6, 2.4, 5.4, granite);
      b.box(-2.8, 3.15, -3.8, 6.8, 2.6, 3.4, paleGranite);
      b.box(-3.2, 5.75, -4.2, 4.2, 1.85, 2.4, 0xcbd5e1);
      b.box(-3.2, 7.6, -4.2, 2.2, 0.65, 1.4, 0xf8fafc); // snow crest on Baba summit
      b.box(3.4, 3.15, -3.6, 5.0, 2.1, 3.2, granite);
      b.box(3.6, 5.25, -4.0, 3.2, 1.35, 2.0, paleGranite);
      // TWIN SAPPHIRE GLACIAL CIRQUE LAKES — Golemo Ezero (Big Eye) & Malo Ezero (Small Eye)!
      b.box(-2.1, 1.55, 1.2, 4.8, 0.45, 4.2, 0x1d4ed8); // Big Eye (2,218 m)
      b.box(-2.1, 1.98, 1.2, 4.2, 0.14, 3.6, 0x38bdf8, { opacity: 0.78 });
      b.box(3.4, 1.35, 1.6, 3.2, 0.42, 2.9, 0x0284c7); // Small Eye (2,180 m)
      b.box(3.4, 1.75, 1.6, 2.6, 0.14, 2.3, 0x67e8f9, { opacity: 0.78 });
      // Signature Pelister periglacial GRANITE BOULDER RIVERS ("Stone Seas")!
      for (const [bx, bz, s] of [[0.6, 0.4, 0.95], [1.1, 1.6, 0.8], [0.4, 2.9, 1.05], [1.4, 3.8, 0.85], [-4.8, 3.2, 0.9]]) {
        b.box(bx, 0.75, bz, s, s * 0.72, s, paleGranite);
      }
      // Beloved stone mountain hut beside Golemo Ezero
      b.box(-5.2, 1.35, 0.4, 1.65, 1.15, 1.35, 0xd6d3d1);
      b.box(-5.2, 2.5, 0.4, 1.9, 0.52, 1.6, 0xdc2626);
      // Endemic five-needle Balkan MOLIKA PINES along lower alpine slopes
      for (const [tx, tz] of [[-5.4, 4.4], [-2.8, 4.6], [3.6, 4.4], [5.4, 3.2]]) {
        b.box(tx, 0.75, tz, 0.28, 1.0, 0.28, 0x713f12);
        b.box(tx, 1.65, tz, 1.35, 0.95, 1.35, 0x15803d);
        b.box(tx, 2.55, tz, 0.85, 0.85, 0.85, 0x16a34a);
      }
      return true;
    }

    case 'mk9bitolaheracleamosaics': {
      // Sunlit Pelagonian archaeological park & Bitola consular terrace
      b.box(0, 0, 0, 13.4, 0.65, 11.6, 0x65a30d);
      b.box(0, 0.65, 0.4, 11.6, 0.42, 9.6, 0xd6cbb8);
      // FAMOUS 5TH-CENTURY GREAT BASILICA FLOOR MOSAIC (100 m² colorful tesserae!)
      b.box(0.6, 1.07, 1.4, 6.8, 0.24, 5.2, 0xf5f2eb);
      const mosaicPalette = [0x0284c7, 0xd97706, 0x16a34a, 0xdc2626, 0xfacc15, 0x0d9488];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 6; c++) {
          const col = mosaicPalette[(r * 3 + c) % mosaicPalette.length];
          b.box(-2.0 + c * 1.04, 1.31, -0.2 + r * 1.04, 0.88, 0.1, 0.88, col);
        }
      }
      // Protective wooden archaeological pergola posts framing the floor mosaic
      for (const [px, pz] of [[-2.9, -1.3], [4.1, -1.3], [-2.9, 4.1], [4.1, 4.1]]) {
        b.box(px, 1.07, pz, 0.34, 2.8, 0.34, 0x78350f);
      }
      // Classical Greco-Roman MARBLE COLONNADE of Heraclea Lyncestis (founded by Philip II!)
      for (const cx of [-4.4, -2.4, -0.4, 1.6, 3.6]) {
        const h = cx === -0.4 ? 2.6 : 3.7;
        b.box(cx, 1.07, -2.4, 0.72, 0.32, 0.72, 0xd6d3d1);
        b.box(cx, 1.39, -2.4, 0.52, h, 0.52, 0xf8fafc);
        if (h > 3.0) {
          b.box(cx, 1.39 + h, -2.4, 0.82, 0.32, 0.82, 0xe7e5e4); // Corinthian capital
        }
      }
      b.box(2.6, 5.41, -2.4, 2.8, 0.45, 0.72, 0xf1f5f9); // broken stone architrave
      // Elegant pastel neoclassical Širok Sokak consular townhouse facade along back edge
      b.box(-3.8, 1.07, -4.4, 4.6, 3.4, 1.8, 0xfde68a); // butter-yellow consular facade
      b.box(-3.8, 4.47, -4.4, 4.9, 0.48, 2.0, 0xc2410c);
      b.box(1.8, 1.07, -4.4, 4.8, 3.6, 1.8, 0xfecdd3); // rose neoclassical facade
      b.box(1.8, 4.67, -4.4, 5.1, 0.48, 2.0, 0xb45309);
      return true;
    }

    case 'mk9kratovostonebridges': {
      // Deep extinct volcanic crater ravine with rushing Kratovska River!
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 0, 3.6, 0.14, 11.2, 0x38bdf8, { opacity: 0.75 });
      const rock = 0x78716c;
      const stone = 0xc7c2b8;
      const towerStone = 0xb8b1a3;
      // Steep volcanic crater canyon walls on east & west sides
      b.box(-4.6, 0.55, 0, 4.4, 3.2, 11.2, rock);
      b.box(4.6, 0.55, 0, 4.4, 3.2, 11.2, rock);
      b.box(-5.2, 3.75, -1.8, 3.2, 1.6, 7.2, 0x57534e);
      b.box(5.2, 3.75, -1.8, 3.2, 1.6, 7.2, 0x57534e);
      // ICONIC HUMPED MEDIEVAL KRATOVO STONE BRIDGE (Grofčanski / Radin Bridge) vaulting the gorge!
      b.box(-2.4, 0.55, 1.4, 1.25, 3.2, 2.0, stone);
      b.box(2.4, 0.55, 1.4, 1.25, 3.2, 2.0, stone);
      // Stepped arched stone vault across the river
      b.box(-1.5, 3.45, 1.4, 1.2, 0.75, 1.9, stone);
      b.box(1.5, 3.45, 1.4, 1.2, 0.75, 1.9, stone);
      b.box(0, 3.95, 1.4, 2.2, 0.65, 1.9, stone);
      // Low stone bridge parapets
      b.box(0, 4.6, 2.22, 4.8, 0.45, 0.25, 0xe7e5e4);
      b.box(0, 4.6, 0.58, 4.8, 0.45, 0.25, 0xe7e5e4);
      // PAIR OF TALL MEDIEVAL SILVER-MINING STONE WATCHTOWERS ("KULI") & Saat Kula!
      // West tall watchtower with timber upper bay gallery
      b.box(-4.2, 3.75, -1.8, 2.3, 5.1, 2.3, towerStone);
      b.box(-4.2, 7.45, -1.8, 2.65, 1.15, 2.65, 0x78350f); // overhanging wooden chardak bay
      b.box(-4.2, 8.6, -1.8, 2.9, 0.65, 2.9, 0x9a3412); // pyramidal tiled roof
      b.box(-4.2, 9.25, -1.8, 1.55, 0.55, 1.55, 0x7c2d12);
      // East medieval stone tower-house
      b.box(4.4, 3.75, -1.2, 2.1, 4.3, 2.1, stone);
      b.box(4.4, 8.05, -1.2, 2.4, 0.55, 2.4, 0xb45309);
      b.box(4.4, 8.6, -1.2, 1.3, 0.5, 1.3, 0x9a3412);
      // Traditional bay-windowed stone town houses clinging to the gorge rim
      b.box(-4.4, 3.75, 2.8, 2.4, 2.1, 2.2, 0xf5f5f4);
      b.box(-4.4, 5.85, 2.8, 2.6, 0.45, 2.4, 0xc2410c);
      b.box(4.4, 3.75, 2.8, 2.3, 2.0, 2.2, 0xfef3c7);
      b.box(4.4, 5.75, 2.8, 2.5, 0.45, 2.4, 0xc2410c);
      return true;
    }

    case 'mk9prilepmarkovikuli': {
      // Sun-baked Pelagonian hillside & stepped rocky ridge
      b.box(0, 0, 0, 13.6, 0.7, 11.8, 0x84cc16);
      b.box(0, 0.7, -0.4, 11.8, 1.35, 9.6, 0xa8a29e);
      b.box(0, 2.05, -0.8, 9.8, 1.35, 7.8, 0x9c9286);
      const granite = 0xb8a99a;
      const warmGranite = 0xcabaa8;
      const darkGranite = 0x7c7065;
      // SURREAL WIND-SCULPTED PRECAMBRIAN GRANITE TORS & BALANCING MONOLITHS!
      // Giant "Elephant / Mushroom" boulder tower on west crest
      b.box(-3.6, 3.4, -1.2, 2.4, 2.8, 2.2, darkGranite);
      b.box(-3.6, 6.2, -1.2, 3.1, 1.9, 2.7, warmGranite); // overhanging rounded tor cap
      b.box(-3.6, 8.1, -1.2, 1.8, 0.9, 1.6, granite);
      // Tall twin granite rock spires in center
      b.box(-0.6, 3.4, -2.4, 2.2, 4.8, 2.0, granite);
      b.box(-0.6, 8.2, -2.4, 1.3, 1.4, 1.2, warmGranite);
      b.box(-2.4, 3.4, 1.8, 1.9, 2.3, 1.8, warmGranite);
      b.box(-2.2, 5.7, 1.8, 1.4, 1.2, 1.4, granite);
      // 14TH-CENTURY MEDIEVAL CITADEL WALLS & WATCHTOWER OF LEGENDARY PRINCE MARKO!
      b.box(2.8, 3.4, -0.6, 4.2, 2.6, 3.8, 0xd6d3d1); // fortress stone keep wall
      b.box(3.8, 3.4, -1.6, 1.9, 4.9, 1.9, 0xe7e5e4); // Prince Marko’s main stone citadel tower
      // Crenellated medieval battlements atop the citadel tower
      for (const [bx, bz] of [[3.1, -2.3], [4.5, -2.3], [3.1, -0.9], [4.5, -0.9]]) {
        b.box(bx, 8.3, bz, 0.5, 0.52, 0.5, 0xd6d3d1);
      }
      // Stone curtain wall bridging the natural granite monoliths to the medieval fortress
      b.box(0.8, 3.4, 0.6, 3.0, 1.65, 0.65, 0xd6d3d1);
      // Dry Mediterranean scrub & hiking trail cairns
      for (const [sx, sz] of [[-4.8, 3.2], [1.4, 3.6], [4.8, 2.8]]) {
        b.box(sx, 0.7, sz, 1.1, 0.72, 1.1, 0x4d7c0f);
      }
      return true;
    }

    case 'mk9krusevomakedonium': {
      // Hilltop memorial park above Kruševo (1,320 m highest Balkan town!)
      b.box(0, 0, 0, 13.6, 0.7, 11.8, 0x4d7c0f);
      b.box(0, 0.7, 0, 10.6, 0.55, 9.6, 0xd6d3d1); // grand geometric memorial plaza
      b.box(0, 1.25, 0, 8.2, 0.45, 7.6, 0xe2e8f0);
      const white = 0xf8fafc;
      const offWhite = 0xe2e8f0;
      // ICONIC 1974 FUTURISTIC WHITE CONCRETE DOME OF THE MAKEDONIUM (Spomenik!)
      // Stepped spherical white sculptural shell
      b.box(0, 1.7, 0, 5.4, 1.15, 5.4, offWhite);
      b.box(0, 2.85, 0, 6.2, 2.1, 6.2, white);
      b.box(0, 4.95, 0, 5.4, 1.35, 5.4, white);
      b.box(0, 6.3, 0, 3.8, 0.95, 3.8, offWhite);
      b.box(0, 7.25, 0, 2.0, 0.55, 2.0, white);
      // SIGNATURE PROTRUDING CYLINDRICAL STAINED-GLASS SKYLIGHTS ("Mace spikes" / 4 Seasons!)
      const glassColors: [number, number][] = [
        [0xef4444, 0xdc2626], // ruby red
        [0xf59e0b, 0xd97706], // glowing amber
        [0x3b82f6, 0x2563eb], // cobalt blue
        [0x10b981, 0x059669], // emerald green
      ];
      const bayDirs: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      bayDirs.forEach(([dx, dz], i) => {
        const [col, em] = glassColors[i];
        // Lower protruding cylindrical bay
        b.box(dx * 3.3, 3.1, dz * 3.3, 1.65, 1.65, 1.65, white);
        b.box(dx * 4.18, 3.35, dz * 4.18, dx !== 0 ? 0.22 : 1.15, 1.15, dz !== 0 ? 0.22 : 1.15, col, {
          emissive: em,
          emissiveIntensity: 0.9,
        });
        // Upper angled turret skylight spike
        b.box(dx * 2.2, 5.85, dz * 2.2, 1.25, 1.35, 1.25, offWhite);
        b.box(dx * 2.55, 6.45, dz * 2.55, 0.72, 0.72, 0.72, col, {
          emissive: em,
          emissiveIntensity: 0.85,
        });
      });
      // Top central skylight oculus glowing over the eternal flame
      b.box(0, 7.8, 0, 1.25, 0.65, 1.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Sculptural modernist approach pylons ("Crypt & Amphitheatre" walkway)
      for (const px of [-2.4, 2.4]) {
        b.box(px, 1.25, 4.6, 0.85, 1.65, 0.55, white);
      }
      return true;
    }

    case 'mk9galichicatwinlakes': {
      // RARE GEOGRAPHIC SPECTACLE: Sapphire Lake Ohrid (west) & Higher Lake Prespa (east)!
      // West basin: Lower ancient Lake Ohrid
      b.box(-4.2, 0, 0, 5.2, 0.55, 11.8, 0x0369a1);
      b.box(-4.4, 0.52, 0, 4.4, 0.14, 10.8, 0x38bdf8, { opacity: 0.76 });
      // East basin: 150 m higher Lake Prespa!
      b.box(4.2, 0, 0, 5.2, 1.15, 11.8, 0x0d9488);
      b.box(4.4, 1.12, 0, 4.4, 0.14, 10.8, 0x2dd4bf, { opacity: 0.76 });
      // CENTRAL VERDANT KARST LIMESTONE SPINE OF MOUNT GALICHICA (2,254 m Magaro Peak!)
      b.box(0, 0, 0, 5.2, 1.85, 11.6, 0x15803d);
      b.box(0, 1.85, -0.2, 4.2, 1.8, 10.6, 0x4d7c0f);
      b.box(0, 3.65, -0.4, 3.2, 1.75, 8.8, 0x94a3b8); // karst limestone ridge
      b.box(0, 5.4, -0.6, 2.2, 1.65, 6.2, 0xcbd5e1);
      b.box(0, 7.05, -1.0, 1.35, 1.25, 3.2, 0xf1f5f9); // Magaro summit crest
      // Winding mountain panoramic pass road traversing the ridge
      for (let i = 0; i < 6; i++) {
        b.box(-0.6 + (i % 2) * 1.1, 3.8 + i * 0.25, 4.2 - i * 1.1, 0.75, 0.18, 0.95, 0x475569);
      }
      // Colorful paraglider wing launching off Galichica ridge toward Lake Ohrid!
      b.box(-2.8, 6.2, 1.4, 2.0, 0.42, 0.75, 0xef4444);
      b.box(-2.8, 6.24, 1.4, 1.05, 0.44, 0.78, 0xfacc15);
      // Tiny wooden boat on Ohrid & karst St. Naum turquoise spring emerging at base
      b.box(-4.2, 0.68, 2.4, 1.35, 0.26, 0.52, 0xf8fafc);
      b.box(-2.2, 0.68, -2.4, 1.2, 0.2, 1.4, 0x67e8f9, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      return true;
    }

    case 'mk9tetovosarenadzamija': {
      // Flower-filled Tetovo courtyard beside the gentle Pena River
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x15803d);
      b.box(0, 0.55, 4.8, 13.2, 0.18, 2.0, 0x0ea5e9); // Pena River stream edge
      b.box(0, 0.55, -0.8, 11.8, 0.45, 9.2, 0xe7e5e4); // stone courtyard plaza
      // ŠARENA DŽAMIJA ("PAINTED MOSQUE") — EVERY WALL COVERED IN BRIGHT GEOMETRIC ART!
      b.box(-1.2, 1.0, -1.2, 5.4, 4.4, 5.2, 0xfef3c7);
      // Polychrome Ottoman Baroque diamond & floral painted panels on front, sides, and back!
      const artColors = [0xe11d48, 0x2563eb, 0xf59e0b, 0x0d9488, 0x7c3aed, 0x16a34a];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          const col = artColors[(r * 2 + c) % artColors.length];
          const px = -3.1 + c * 1.26;
          const py = 1.45 + r * 1.22;
          // Front painted facade tiles
          b.box(px, py, 1.44, 0.92, 0.92, 0.12, col);
          // Back painted facade tiles
          b.box(px, py, -3.84, 0.92, 0.92, 0.12, artColors[(r + c + 2) % artColors.length]);
        }
        for (let c = 0; c < 4; c++) {
          const col = artColors[(r * 3 + c + 1) % artColors.length];
          const pz = -3.1 + c * 1.26;
          const py = 1.45 + r * 1.22;
          b.box(-3.94, py, pz, 0.12, 0.92, 0.92, col); // west painted wall
          b.box(1.54, py, pz, 0.12, 0.92, 0.92, artColors[(r + c) % artColors.length]); // east painted wall
        }
      }
      // Graceful wooden-eaved pitched hipped roof crowned with golden finial (signature Tetovo silhouette!)
      b.box(-1.2, 5.4, -1.2, 6.2, 0.48, 6.0, 0x9a3412);
      b.box(-1.2, 5.88, -1.2, 4.8, 0.65, 4.6, 0xb45309);
      b.box(-1.2, 6.53, -1.2, 3.0, 0.65, 2.8, 0xc2410c);
      b.box(-1.2, 7.18, -1.2, 1.2, 0.45, 1.2, 0x9a3412);
      b.box(-1.2, 7.63, -1.2, 0.16, 0.72, 0.16, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Slender Ottoman stone minaret beside the Painted Mosque
      b.box(2.4, 1.0, -0.4, 1.05, 1.65, 1.05, 0xd6d3d1);
      b.box(2.4, 2.65, -0.4, 0.72, 4.8, 0.72, 0xf5f5f4);
      b.box(2.4, 6.25, -0.4, 1.15, 0.34, 1.15, 0xe11d48); // painted sherefe balcony
      b.box(2.4, 7.45, -0.4, 0.52, 1.35, 0.52, 0x475569);
      b.box(2.4, 8.8, -0.4, 0.18, 0.65, 0.18, 0xfacc15);
      // Octagonal stone Türbe tomb of founding sisters Hurshida & Mensure + garden fountain!
      b.box(4.2, 1.0, 1.4, 1.9, 1.75, 1.9, 0xe7dfd1);
      b.box(4.2, 2.75, 1.4, 1.6, 0.55, 1.6, 0x64748b);
      b.box(4.2, 3.3, 1.4, 0.85, 0.35, 0.85, 0x94a3b8);
      // Bright blooming rose beds in the courtyard
      for (const [fx, fz, col] of [[-4.8, 2.4, 0xf43f5e], [-3.2, 2.8, 0xfacc15], [1.4, 2.6, 0xec4899]]) {
        b.box(fx, 1.0, fz, 0.9, 0.42, 0.9, 0x16a34a);
        b.box(fx, 1.42, fz, 0.45, 0.25, 0.45, col);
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
