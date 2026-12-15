import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 15 Batch 3 — Tonga (+8), Solomon Islands (+8), Kiribati (+8), Marshall Islands (+8) = 32 models
export function buildDeepStep15PacificVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇹🇴 TONGA (+8)
    // ==========================================
    case 'to15centenarychurch': {
      // Manicured emerald Nuku'alofa royal lawn & coral-white approach pathway
      b.box(0, 0, 0, 10.6, 0.42, 9.2, 0x15803d);
      b.box(0, 0.42, 2.8, 2.4, 0.14, 3.4, 0xf1f5f9);
      b.box(0, 0.42, -0.5, 6.8, 0.32, 6.4, 0xe2e8f0);
      const cream = 0xf8fafc;
      const trim = 0xd6d3d1;
      const crimson = 0xb91c1c;
      const redBright = 0xdc2626;
      // Grand whitewashed royal chapel nave
      b.box(0, 0.74, -0.8, 4.8, 3.1, 4.8, cream);
      // Steep pitched crimson sanctuary roof
      b.box(0, 3.84, -0.8, 5.2, 0.42, 5.2, crimson);
      b.box(0, 4.26, -0.8, 4.1, 0.42, 5.0, redBright);
      b.box(0, 4.68, -0.8, 2.9, 0.42, 4.8, crimson);
      b.box(0, 5.1, -0.8, 1.6, 0.38, 4.6, redBright);
      b.box(0, 5.48, -0.8, 0.55, 0.28, 4.5, 0xf8fafc);
      // Warm glowing arched side sanctuary windows
      for (const wz of [-2.1, -0.8, 0.5]) {
        b.box(-2.42, 1.5, wz, 0.12, 1.45, 0.62, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        b.box(2.42, 1.5, wz, 0.12, 1.45, 0.62, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Twin crenellated square royal bell towers flanking the front facade
      for (const tx of [-2.35, 2.35]) {
        b.box(tx, 0.74, 1.85, 1.65, 5.1, 1.65, cream);
        b.box(tx, 5.84, 1.85, 1.82, 0.28, 1.82, trim);
        // Crenellated corner battlements atop each tower
        for (const [cx, cz] of [[-0.65, -0.65], [0.65, -0.65], [-0.65, 0.65], [0.65, 0.65]]) {
          b.box(tx + cx, 6.12, 1.85 + cz, 0.36, 0.42, 0.36, cream);
        }
        // Dark louvered belfry slits & crimson pinnacle cap
        b.box(tx, 4.45, 2.7, 0.55, 0.95, 0.12, 0x334155);
        b.box(tx, 6.12, 1.85, 0.85, 0.42, 0.85, crimson);
        b.box(tx, 6.54, 1.85, 0.14, 0.72, 0.14, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      }
      // Grand arched front portal & central glowing rose window
      b.box(0, 0.74, 1.75, 1.65, 1.75, 0.32, 0x7c2d12);
      b.box(0, 2.85, 1.72, 1.1, 1.1, 0.16, 0xfef08a, { emissive: 0xeab308, emissiveIntensity: 0.65 });
      b.box(0, 4.25, 1.72, 2.6, 0.32, 0.32, trim);
      // Four royal palms framing the church lawn
      for (const [px, pz] of [[-4.2, 3.1], [4.2, 3.1], [-4.3, -2.8], [4.3, -2.8]]) {
        b.box(px, 0.42, pz, 0.32, 3.2, 0.32, 0x78350f);
        b.box(px, 3.55, pz, 1.75, 0.45, 1.75, 0x22c55e);
        b.box(px, 3.95, pz, 1.05, 0.35, 1.05, 0x16a34a);
      }
      return true;
    }

    case 'to15mualangi': {
      // Tranquil Fanga'uta Lagoon shoreline & lush sacred emerald turf of ancient Mu'a
      b.box(0, 0, 3.2, 11.0, 0.68, 3.0, 0x0284c7);
      b.box(0, 0.66, 3.1, 10.6, 0.14, 2.5, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -1.0, 11.0, 0.88, 6.4, 0x15803d);
      b.box(0, 0.88, -0.8, 9.8, 0.28, 5.4, 0x16a34a);
      // Main 4-tier megalithic fitted coral-limestone royal tomb (Langi Paepae 'o Tele'a)
      const coralLight = 0xe7e5e4;
      const coralMid = 0xd6d3d1;
      const coralDark = 0xa8a29e;
      b.box(-1.0, 1.16, -0.6, 6.4, 0.92, 4.6, coralDark);
      b.box(-1.0, 2.08, -0.6, 5.2, 0.85, 3.7, coralMid);
      b.box(-1.0, 2.93, -0.6, 4.0, 0.78, 2.8, coralLight);
      b.box(-1.0, 3.71, -0.6, 2.9, 0.45, 2.0, 0x4d7c0f); // Grass-covered royal burial summit
      // Precision megalithic L-corner slab accents
      for (const [cx, cz] of [[-4.15, 1.65], [2.15, 1.65], [-4.15, -2.85], [2.15, -2.85]]) {
        b.box(cx, 1.16, cz, 0.52, 1.05, 0.52, coralLight);
      }
      // Ceremonial stone approach steps
      b.box(-1.0, 1.16, 1.85, 1.55, 0.45, 0.75, coralLight);
      b.box(-1.0, 1.61, 1.4, 1.25, 0.45, 0.62, coralMid);
      // Secondary sibling tomb (Langi Namoala) to the right
      b.box(3.55, 1.16, -1.1, 2.9, 0.82, 3.1, coralDark);
      b.box(3.55, 1.98, -1.1, 2.1, 0.68, 2.3, coralLight);
      b.box(3.55, 2.66, -1.1, 1.45, 0.32, 1.6, 0x16a34a);
      // Ancient gnarled sacred toa/banyan tree crowning the burial terrace
      b.box(-1.6, 4.12, -0.8, 0.62, 2.25, 0.62, 0x573b26);
      b.box(-1.0, 4.12, -0.4, 0.42, 1.65, 0.42, 0x573b26);
      b.box(-1.4, 6.0, -0.6, 3.3, 1.25, 2.7, 0x166534);
      b.box(-1.5, 7.0, -0.6, 2.25, 0.85, 1.9, 0x22c55e);
      // Ceremonial upright standing coral monolith & lagoon dugout canoe
      b.box(2.55, 1.16, 1.15, 0.36, 1.55, 0.26, coralLight);
      b.box(1.8, 0.74, 3.2, 2.45, 0.32, 0.62, 0x78350f);
      b.box(1.8, 0.74, 3.82, 1.85, 0.16, 0.16, 0x92400e);
      return true;
    }

    case 'to15anahulucave': {
      // Golden crescent Anahulu Beach & Pacific turquoise surf in front
      b.box(0, 0, 3.1, 10.6, 0.36, 2.8, 0x0284c7);
      b.box(0, 0.34, 3.0, 10.2, 0.12, 2.3, 0x38bdf8, { opacity: 0.75 });
      b.box(0, 0, 0.9, 10.6, 0.52, 2.2, 0xfde68a); // Golden sand beach
      // Dramatic cutaway raised-reef coral-limestone cliff & arched cavern behind beach
      const cliffDark = 0x78716c;
      const cliffMid = 0xa8a29e;
      const limestone = 0xe7e5e4;
      // Left, right & back cavern walls framing open cutaway view
      b.box(-4.1, 0.52, -1.6, 2.4, 4.6, 4.8, cliffDark);
      b.box(4.1, 0.52, -1.6, 2.4, 4.6, 4.8, cliffMid);
      b.box(0, 0.52, -3.5, 6.2, 4.6, 1.2, cliffDark);
      // Vaulted karst roof slab & lush green Tongatapu coastal forest atop the cliff
      b.box(0, 4.65, -1.6, 10.4, 0.82, 4.8, cliffMid);
      b.box(0, 5.47, -1.6, 9.6, 0.65, 4.2, 0x15803d);
      b.box(-2.4, 6.1, -1.8, 2.8, 0.95, 2.2, 0x16a34a);
      b.box(2.2, 6.1, -1.4, 2.5, 0.85, 2.0, 0x22c55e);
      // Glowing subterranean crystal-cyan freshwater swimming pool inside the cave!
      b.box(0, 0.15, -1.35, 5.8, 0.45, 3.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.6 });
      b.box(0, 0.6, -1.35, 5.4, 0.14, 2.9, 0x67e8f9, { opacity: 0.8 });
      // Dramatic curtains of cream-white hanging stalactites from cave ceiling!
      const stalactites: [number, number, number][] = [
        [-2.3, -1.2, 1.85], [-1.5, -2.2, 2.25], [-0.5, -1.4, 1.65],
        [0.6, -2.3, 2.35], [1.6, -1.5, 1.9], [2.4, -2.1, 1.7],
        [-0.9, -0.3, 1.25], [1.1, -0.2, 1.35],
      ];
      for (const [sx, sz, len] of stalactites) {
        b.box(sx, 4.65 - len, sz, 0.34, len, 0.34, limestone);
        b.box(sx, 4.65 - len - 0.32, sz, 0.18, 0.32, 0.18, 0xfef3c7);
      }
      // Rising travertine stalagmites & wooden boardwalk stairs descending to the pool
      for (const [gx, gz, h] of [[-2.4, -2.4, 1.55], [2.4, -2.4, 1.75], [-2.1, -0.3, 0.95]]) {
        b.box(gx, 0.65, gz, 0.42, h, 0.42, 0xd6d3d1);
        b.box(gx, 0.65 + h, gz, 0.22, 0.35, 0.22, limestone);
      }
      // Timber walkway deck & railing
      b.box(2.05, 0.85, 0.65, 1.25, 0.18, 2.2, 0x92400e);
      b.box(1.5, 1.03, 0.65, 0.12, 0.55, 2.1, 0xb45309);
      return true;
    }

    case 'to15euanaturalbridge': {
      // Crashing cobalt Pacific surf surging through the bottom of the limestone chasm
      b.box(0, 0, 0, 10.8, 0.45, 9.0, 0x0369a1);
      b.box(0, 0.45, 0, 4.2, 0.16, 8.6, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 0.55, 1.4, 3.1, 0.14, 1.2, 0xf8fafc, { opacity: 0.85 }); // White ocean foam
      const stoneDark = 0x57534e;
      const stoneMid = 0x78716c;
      const coralStone = 0xa8a29e;
      // Twin massive rugged limestone cliff buttresses on left & right of the chasm
      b.box(-3.65, 0.45, 0, 3.3, 5.2, 6.8, stoneDark);
      b.box(-3.2, 0.45, 0.3, 2.2, 4.8, 5.6, stoneMid);
      b.box(3.65, 0.45, 0, 3.3, 5.2, 6.8, stoneDark);
      b.box(3.2, 0.45, -0.2, 2.2, 4.8, 5.6, stoneMid);
      // Sweeping natural coral-limestone land bridge (Li'anga Huo 'a Maui) arching high overhead!
      b.box(-1.85, 3.6, 0, 1.55, 1.85, 3.8, coralStone);
      b.box(1.85, 3.6, 0, 1.55, 1.85, 3.8, coralStone);
      b.box(0, 4.45, 0, 3.4, 1.25, 3.4, coralStone);
      b.box(0, 5.35, 0, 5.8, 0.62, 3.2, stoneMid);
      // Lush ancient 'Eua National Park primary rainforest carpeting the cliffs & arch crest!
      b.box(-3.75, 5.65, 0, 3.2, 0.52, 6.4, 0x15803d);
      b.box(3.75, 5.65, 0, 3.2, 0.52, 6.4, 0x15803d);
      b.box(0, 5.97, 0, 5.2, 0.38, 2.8, 0x22c55e);
      // Towering rainforest canopy trees & hanging fern vines under the arch
      for (const [tx, tz, h] of [[-4.1, -1.8, 2.2], [-3.5, 1.6, 1.9], [4.0, -1.4, 2.3], [3.6, 1.8, 1.75]]) {
        b.box(tx, 6.15, tz, 0.38, h, 0.38, 0x713f12);
        b.box(tx, 6.15 + h - 0.3, tz, 1.85, 1.05, 1.85, 0x166534);
        b.box(tx, 6.15 + h + 0.55, tz, 1.25, 0.55, 1.25, 0x22c55e);
      }
      for (const vx of [-1.1, -0.35, 0.45, 1.15]) {
        b.box(vx, 3.35, 1.65, 0.16, 1.35, 0.16, 0x16a34a);
      }
      // Endemic red-shining 'Eua koki parrot perched on the bridge ridge
      b.box(0.55, 6.35, 0.35, 0.35, 0.32, 0.35, 0xdc2626, { emissive: 0x991b1b, emissiveIntensity: 0.35 });
      return true;
    }

    case 'to15marinerscave': {
      // Deep sapphire Vava'u ocean cutaway showing submerged tunnel into Nuapapu's vaulted grotto!
      b.box(0, 0, 0, 10.6, 1.35, 8.8, 0x0c4a6e); // Deep seabed ocean block
      b.box(0, 1.35, 0, 10.4, 0.85, 8.6, 0x0284c7, { opacity: 0.65 }); // Translucent water layer
      // Glowing electric-cyan underwater swim tunnel opening!
      b.box(0.4, 0.55, 1.85, 2.6, 1.25, 2.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.95 });
      b.box(-0.5, 1.35, -0.9, 4.2, 0.82, 3.6, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
      // Sheer vertical Nuapapu Island coral-limestone cliff walls (cut away on front-right for interior view)
      const limestone = 0x78716c;
      const cliffTop = 0xa8a29e;
      b.box(-3.65, 0.4, -0.8, 2.6, 6.2, 6.4, limestone); // West sheer cliff
      b.box(-0.4, 0.4, -3.45, 7.6, 6.2, 1.5, 0x57534e); // Rear grotto cliff wall
      b.box(2.75, 2.15, -0.9, 1.65, 4.45, 5.2, cliffTop); // Overhanging seaward cliff above the submerged dive arch!
      // Domed limestone ceiling sealing the pressure-mist cavern
      b.box(-0.4, 5.95, -1.0, 7.6, 0.88, 5.6, cliffTop);
      b.box(-0.4, 6.83, -1.0, 6.8, 0.55, 4.8, 0x15803d); // Tropical Vava'u scrub crowning the cliff
      b.box(-2.2, 7.38, -1.4, 2.2, 0.95, 2.0, 0x16a34a);
      b.box(1.4, 7.38, -1.1, 2.0, 0.78, 1.8, 0x22c55e);
      // Ethereal translucent white pneumatic mist clouds hovering inside the secret dome!
      b.box(-0.8, 3.25, -0.9, 2.6, 1.15, 2.2, 0xf0f9ff, { opacity: 0.58 });
      b.box(0.2, 4.35, -1.1, 2.1, 0.85, 1.8, 0xe0f2fe, { opacity: 0.48 });
      // Small wooden Vava'u dive boat bobbing outside on the cobalt ocean swell
      b.box(3.35, 2.15, 2.65, 2.2, 0.48, 1.05, 0xf8fafc);
      b.box(3.35, 2.63, 2.65, 1.65, 0.16, 0.85, 0x0284c7);
      b.box(3.15, 2.78, 2.65, 0.95, 0.55, 0.78, 0xdc2626);
      return true;
    }

    case 'to15neiafuharbor': {
      // Sheltered deep-sapphire fjord waters of Neiafu's Port of Refuge
      b.box(0, 0, 0, 11.2, 0.72, 9.6, 0x0369a1);
      b.box(0, 0.7, 0.8, 10.6, 0.14, 7.2, 0x0ea5e9, { opacity: 0.72 });
      // Iconic flat-topped 131 m emerald table mountain of Mount Talau rising on back-left!
      b.box(-2.4, 0.72, -1.8, 6.2, 1.55, 5.0, 0x166534);
      b.box(-2.5, 2.27, -1.9, 5.0, 1.75, 4.0, 0x15803d);
      b.box(-2.6, 4.02, -2.0, 4.0, 1.65, 3.1, 0x16a34a);
      b.box(-2.6, 5.67, -2.0, 3.4, 0.55, 2.6, 0x22c55e); // Signature razor-flat summit plateau!
      b.box(-2.6, 3.1, -0.05, 2.4, 1.95, 0.55, 0xd6d3d1); // Limestone cliff band
      // Colorful Neiafu harbor waterfront embankment & timber yacht-club jetty
      b.box(2.4, 0.72, -2.6, 5.2, 0.78, 3.0, 0x78716c);
      b.box(2.4, 1.5, -2.6, 4.8, 0.22, 2.6, 0xd6d3d1);
      // Red & blue-roofed waterfront town cafes/warehouses
      b.box(1.1, 1.72, -2.7, 1.65, 1.15, 1.5, 0xfef3c7);
      b.box(1.1, 2.87, -2.7, 1.85, 0.38, 1.7, 0xdc2626);
      b.box(3.15, 1.72, -2.5, 1.9, 1.25, 1.6, 0xf8fafc);
      b.box(3.15, 2.97, -2.5, 2.1, 0.38, 1.8, 0x1d4ed8);
      // Timber yacht pier extending into Port of Refuge
      b.box(1.85, 0.72, -0.3, 1.05, 0.48, 3.4, 0x78350f);
      // Fleet of 3 crisp white Pacific ocean-cruising sailboats anchored in the calm harbor!
      const yachts: [number, number, number][] = [[-2.1, 2.45, 3.2], [0.55, 2.75, 3.8], [3.55, 1.45, 2.9]];
      for (const [yx, yz, mastH] of yachts) {
        b.box(yx, 0.78, yz, 0.78, 0.4, 2.05, 0xf8fafc);
        b.box(yx, 1.18, yz, 0.58, 0.24, 0.92, 0xe2e8f0);
        b.box(yx, 1.42, yz - 0.1, 0.12, mastH, 0.12, 0xcbd5e1); // Tall aluminum mast
        b.box(yx, 1.8, yz + 0.38, 0.1, mastH * 0.62, 0.72, 0xfefce8); // Furled/partial jib sail
      }
      return true;
    }

    case 'to15kaovolcano': {
      // Deep cobalt Ha'apai ocean base & foaming coral-free volcanic surf ring
      b.box(0, 0, 0, 11.0, 0.42, 11.0, 0x0c4a6e);
      b.box(0, 0.4, 0, 9.4, 0.14, 9.4, 0x0284c7, { opacity: 0.75 });
      b.box(0, 0.46, 0, 8.2, 0.12, 8.2, 0xe0f2fe, { opacity: 0.7 });
      // Razor-symmetrical 1,030 m Kao Island stratovolcano pyramid (Tonga's highest peak!)
      const layers: [number, number, number, number][] = [
        [0.52, 7.6, 0.88, 0x44403c], // Dark volcanic basalt shoreline ring
        [1.4, 6.6, 0.92, 0x166534],
        [2.32, 5.5, 0.92, 0x15803d],
        [3.24, 4.4, 0.95, 0x16a34a],
        [4.19, 3.35, 0.95, 0x15803d],
        [5.14, 2.45, 0.92, 0x4d7c0f],
        [6.06, 1.75, 0.78, 0x57534e], // Rocky volcanic summit rim
      ];
      for (const [y, size, h, col] of layers) {
        b.box(0, y, 0, size, h, size, col);
      }
      // Subtle diagonal volcanic radial ribs for authentic fluted stratovolcano silhouette
      for (const [rx, rz] of [[-2.5, 0], [2.5, 0], [0, -2.5], [0, 2.5]]) {
        b.box(rx, 1.15, rz, 1.15, 2.4, 1.15, 0x14532d);
      }
      // Recessed summit crater walls cradling Kao's sparkling sapphire crater lake!
      b.box(0, 6.84, -0.78, 1.75, 0.48, 0.34, 0x78716c);
      b.box(0, 6.84, 0.78, 1.75, 0.48, 0.34, 0x78716c);
      b.box(-0.78, 6.84, 0, 0.34, 0.48, 1.3, 0x78716c);
      b.box(0.78, 6.84, 0, 0.34, 0.48, 1.3, 0x78716c);
      b.box(0, 6.86, 0, 1.2, 0.25, 1.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.75 });
      // Drifting trade-wind white cloud halo encircling the upper peak
      b.box(-2.4, 5.55, 1.6, 2.0, 0.52, 1.15, 0xf8fafc, { opacity: 0.82 });
      b.box(2.35, 5.85, -1.5, 1.85, 0.48, 1.1, 0xf8fafc, { opacity: 0.82 });
      b.box(1.5, 6.3, 1.9, 1.45, 0.42, 0.95, 0xf0f9ff, { opacity: 0.75 });
      return true;
    }

    case 'to15lifukapangai': {
      // Luminous Ha'apai turquoise reef lagoon & bright coral-sand Lifuka beach
      b.box(0, 0, 0, 11.2, 0.85, 9.4, 0x0284c7);
      b.box(0, 0.82, 1.2, 10.6, 0.16, 6.4, 0x22d3ee, { opacity: 0.75 });
      b.box(-1.6, 0.85, -1.6, 7.8, 0.68, 5.4, 0xfef3c7); // White coral shoreline
      b.box(-1.8, 1.53, -2.0, 7.0, 0.36, 4.2, 0x16a34a); // Green Lifuka town turf
      // Coral-stone harbor jetty projecting right across the turquoise shallows!
      b.box(2.6, 0.85, 1.45, 5.4, 0.85, 1.65, 0xd6d3d1);
      b.box(2.6, 1.7, 1.45, 5.1, 0.18, 1.35, 0xf5f5f4);
      // Iconic white-and-crimson striped Pangai reef beacon tower at the jetty tip!
      const bx = 4.45;
      const bz = 1.45;
      b.box(bx, 1.88, bz, 1.5, 1.05, 1.5, 0xf8fafc);
      b.box(bx, 2.93, bz, 1.25, 1.05, 1.25, 0xdc2626);
      b.box(bx, 3.98, bz, 1.05, 1.05, 1.05, 0xf8fafc);
      b.box(bx, 5.03, bz, 0.88, 0.92, 0.88, 0xdc2626);
      b.box(bx, 5.95, bz, 1.15, 0.24, 1.15, 0x334155); // Gallery deck
      b.box(bx, 6.19, bz, 0.72, 0.78, 0.72, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.1 });
      b.box(bx, 6.97, bz, 0.9, 0.38, 0.9, 0xb91c1c);
      // Historic white timber colonial veranda church on shore
      b.box(-2.9, 1.89, -2.1, 2.8, 1.75, 2.4, 0xf8fafc);
      b.box(-2.9, 3.64, -2.1, 3.1, 0.45, 2.7, 0xb91c1c);
      b.box(-2.9, 4.09, -2.1, 2.0, 0.42, 2.25, 0xdc2626);
      b.box(-2.9, 1.89, -0.75, 2.6, 0.26, 0.65, 0xe2e8f0); // Veranda porch
      // Classic oval thatched Tongan fale & swaying coconut palms
      b.box(0.45, 1.89, -1.9, 2.3, 0.42, 1.8, 0xd6d3d1);
      for (const [fx, fz] of [[-0.4, -2.55], [1.3, -2.55], [-0.4, -1.25], [1.3, -1.25]]) {
        b.box(fx, 2.31, fz, 0.18, 1.05, 0.18, 0x78350f);
      }
      b.box(0.45, 3.3, -1.9, 2.65, 0.5, 2.1, 0xb45309);
      b.box(0.45, 3.8, -1.9, 1.9, 0.48, 1.45, 0xd97706);
      // Inter-island supply boat moored beside Pangai jetty
      b.box(1.65, 0.92, 3.15, 2.4, 0.55, 1.05, 0xf8fafc);
      b.box(1.65, 1.47, 3.15, 1.15, 0.62, 0.85, 0x0284c7);
      for (const [px, pz] of [[-4.7, -0.5], [-0.8, -3.4], [1.9, -2.9]]) {
        b.box(px, 1.75, pz, 0.3, 3.0, 0.3, 0x78350f);
        b.box(px, 4.65, pz, 1.85, 0.52, 1.85, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇸🇧 SOLOMON ISLANDS (+8)
    // ==========================================
    case 'sb15americanmemorial': {
      // Blue strip of Iron Bottom Sound along front vista & terraced green Skyline Ridge hill!
      b.box(0, 0, 3.6, 10.8, 0.65, 2.4, 0x0284c7);
      b.box(0, 0, -0.8, 10.8, 1.35, 7.0, 0x15803d);
      b.box(0, 1.35, -0.8, 8.8, 0.85, 6.0, 0x16a34a);
      // Stepped white marble circular-octagonal memorial plaza
      b.box(0, 2.2, -0.8, 6.8, 0.45, 5.4, 0xe2e8f0);
      b.box(0, 2.65, -0.8, 5.4, 0.38, 4.2, 0xf8fafc);
      // Soaring fluted white marble central memorial obelisk!
      b.box(0, 3.03, -0.8, 1.65, 0.85, 1.65, 0xcbd5e1);
      b.box(0, 3.88, -0.8, 1.25, 3.45, 1.25, 0xf8fafc);
      b.box(0, 7.33, -0.8, 0.95, 1.75, 0.95, 0xffffff);
      b.box(0, 9.08, -0.8, 0.56, 0.68, 0.56, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Four radial engraved granite battle-map pylon walls around the obelisk
      const pylons: [number, number, number, number][] = [
        [-2.35, -0.8, 0.48, 2.1],
        [2.35, -0.8, 0.48, 2.1],
        [0, -2.75, 2.2, 0.48],
        [0, 1.15, 2.2, 0.48],
      ];
      for (const [px, pz, sx, sz] of pylons) {
        b.box(px, 3.03, pz, sx, 1.65, sz, 0x64748b);
        b.box(px, 4.68, pz, sx + 0.14, 0.18, sz + 0.14, 0xf8fafc);
      }
      // Twin commemorative flagpoles (Solomon Islands & US tribute flags)
      b.box(-3.6, 2.2, 1.15, 0.14, 3.8, 0.14, 0xe2e8f0);
      b.box(-3.12, 5.35, 1.15, 0.9, 0.56, 0.08, 0x16a34a);
      b.box(3.6, 2.2, 1.15, 0.14, 3.8, 0.14, 0xe2e8f0);
      b.box(4.08, 5.35, 1.15, 0.9, 0.56, 0.08, 0x1d4ed8);
      // Tropical ridge palms flanking the approach stairs
      b.box(0, 1.35, 2.25, 2.8, 0.85, 1.2, 0xcbd5e1);
      for (const [tx, tz] of [[-4.2, -3.0], [4.2, -3.0]]) {
        b.box(tx, 1.35, tz, 0.36, 2.75, 0.36, 0x78350f);
        b.box(tx, 4.0, tz, 1.9, 0.72, 1.9, 0x22c55e);
      }
      return true;
    }

    case 'sb15parliament': {
      // Lush emerald Vavaya Ridge terrace with red hibiscus gardens & ceremonial entrance steps
      b.box(0, 0, 0, 10.8, 0.52, 9.4, 0x15803d);
      b.box(0, 0.52, -0.2, 8.8, 0.45, 7.6, 0x16a34a);
      b.box(0, 0.97, -0.3, 6.8, 0.42, 6.2, 0xe2e8f0);
      b.box(0, 0.52, 3.35, 3.2, 0.45, 1.45, 0xcbd5e1); // Ceremonial entrance staircase
      // Circular/octagonal open colonnaded legislative chamber base
      b.box(0, 1.39, -0.3, 5.2, 1.75, 5.2, 0xf8fafc);
      b.box(0, 1.39, -0.3, 4.4, 1.75, 5.7, 0xf8fafc);
      b.box(0, 1.39, -0.3, 5.7, 1.75, 4.4, 0xf8fafc);
      // Warm illuminated parliamentary gallery windows & 12 radial outer white pillars
      b.box(0, 1.85, -0.3, 4.75, 0.88, 4.75, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.48 });
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const px = Math.cos(ang) * 2.95;
        const pz = -0.3 + Math.sin(ang) * 2.95;
        b.box(px, 1.39, pz, 0.28, 1.85, 0.28, 0xf1f5f9);
      }
      // Iconic sweeping scalloped conical Melanesian leaf-house roof!
      const roofTerracotta = 0xc2410c;
      const roofWarm = 0xea580c;
      const eaveTrim = 0xfef3c7;
      b.box(0, 3.14, -0.3, 6.8, 0.36, 6.8, eaveTrim);
      b.box(0, 3.5, -0.3, 6.2, 0.55, 6.2, roofTerracotta);
      b.box(0, 4.05, -0.3, 5.0, 0.58, 5.0, roofWarm);
      b.box(0, 4.63, -0.3, 3.8, 0.58, 3.8, roofTerracotta);
      b.box(0, 5.21, -0.3, 2.6, 0.58, 2.6, roofWarm);
      b.box(0, 5.79, -0.3, 1.5, 0.55, 1.5, roofTerracotta);
      // Crowning circular skylight cupola & golden finial spire
      b.box(0, 6.34, -0.3, 1.05, 0.45, 1.05, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0, 6.79, -0.3, 0.65, 0.35, 0.65, 0x9a3412);
      b.box(0, 7.14, -0.3, 0.16, 0.95, 0.16, 0xfacc15);
      // Hibiscus garden accent shrubs along front plaza
      for (const hx of [-2.8, -1.9, 1.9, 2.8]) {
        b.box(hx, 0.97, 3.15, 0.65, 0.45, 0.65, 0x15803d);
        b.box(hx, 1.42, 3.15, 0.32, 0.22, 0.32, 0xf43f5e);
      }
      return true;
    }

    case 'sb15bonegiwreck': {
      // Dark volcanic Guadalcanal sand beach sloping into crystal turquoise-to-indigo reef water!
      b.box(-3.6, 0, 0, 4.0, 1.15, 9.2, 0x57534e); // Volcanic black-sand beach
      b.box(-4.2, 1.15, 0, 2.6, 0.45, 8.8, 0x15803d); // Coastal grass fringe
      b.box(1.9, 0, 0, 7.4, 0.72, 9.2, 0x0369a1); // Reef seabed
      b.box(1.8, 0.72, 0, 7.2, 0.82, 9.0, 0x06b6d4, { opacity: 0.58 }); // Translucent shallow lagoon water
      // Dramatic weathered rust-and-iron WWII freighter Hirokawa Maru sloping from surf into reef!
      const rustDark = 0x7c2d12;
      const rustMid = 0x9a3412;
      const steel = 0x475569;
      // Emergent shallow rusted bow & forecastle right off Bonegi Beach
      b.box(-1.35, 0.85, -0.4, 2.4, 1.85, 2.45, rustDark);
      b.box(-2.45, 1.12, -0.4, 1.05, 1.75, 1.65, rustMid); // Pointed prow
      // Sloping midship cargo deck & submerged stern descending into deeper blue water
      b.box(0.85, 0.68, -0.2, 2.8, 1.55, 2.55, rustMid);
      b.box(3.25, 0.55, 0.0, 2.4, 1.1, 2.3, steel);
      // Iconic tilted cargo mast, kingposts & superstructure bridge rising above the waves!
      b.box(-0.65, 2.7, -0.4, 0.36, 2.85, 0.36, rustDark);
      b.box(-0.65, 4.35, -0.4, 1.85, 0.24, 0.24, steel); // Cross-yard derrick boom
      b.box(0.65, 2.22, -0.2, 1.55, 1.35, 1.75, steel); // Weathered deckhouse
      b.box(0.65, 3.57, -0.2, 0.55, 1.05, 0.55, rustDark); // Rusted funnel stack
      // Vibrant living coral garden blooming across the sunken hull & seabed!
      const corals: [number, number, number, number, number, number, number][] = [
        [1.8, 1.65, 0.5, 0.78, 0.65, 0.78, 0xf43f5e],
        [2.7, 1.45, -0.6, 0.78, 0.65, 0.78, 0xf97316],
        [3.6, 1.3, 0.75, 0.78, 0.65, 0.78, 0xa855f7],
        [0.4, 1.35, 1.45, 0.78, 0.65, 0.78, 0x10b981],
        [2.2, 0.95, 2.2, 0.78, 0.65, 0.78, 0xfacc15],
        [-0.3, 1.05, -2.0, 0.78, 0.65, 0.78, 0xec4899],
      ];
      for (const [cx, cy, cz, sx, sy, sz, col] of corals) {
        b.box(cx, cy, cz, sx, sy, sz, col);
      }
      // Leaning coconut palms along Bonegi beach
      for (const [px, pz] of [[-4.4, -2.5], [-4.3, 2.2]]) {
        b.box(px, 1.55, pz, 0.3, 3.2, 0.3, 0x78350f);
        b.box(px + 0.3, 4.65, pz, 1.9, 0.52, 1.9, 0x22c55e);
      }
      return true;
    }

    case 'sb15vilumuseum': {
      // Rich Guadalcanal emerald rainforest clearing & stone walkways
      b.box(0, 0, 0, 11.0, 0.92, 9.4, 0x14532d);
      b.box(0, 0.92, 0, 9.8, 0.38, 8.2, 0x15803d);
      b.box(-0.6, 1.3, 0.2, 6.0, 0.24, 4.8, 0xa8a29e); // Gravel exhibit clearing
      // Iconic weathered olive-drab twin-boom WWII fighter aircraft (P-38 Lightning silhouette)!
      const olive = 0x4d7c0f;
      const oliveDark = 0x365314;
      const metal = 0x94a3b8;
      // Central pilot nacelle & glazed canopy
      b.box(-0.9, 1.85, 0.2, 2.65, 0.72, 0.92, olive);
      b.box(-0.7, 2.57, 0.2, 1.15, 0.46, 0.68, 0x38bdf8, { opacity: 0.82 });
      // Wide main aircraft wing spanning across the clearing
      b.box(-0.85, 1.98, 0.2, 1.35, 0.26, 5.4, oliveDark);
      // Twin distinctive engine nacelles, silver propellers & tail booms!
      for (const bz of [-1.25, 1.65]) {
        b.box(-0.25, 1.95, bz, 3.9, 0.46, 0.46, olive);
        b.box(-2.28, 1.95, bz, 0.16, 1.05, 0.2, metal); // Propeller blade
        b.box(1.6, 2.15, bz, 0.48, 1.05, 0.16, oliveDark); // Vertical tail fin
      }
      b.box(1.6, 2.28, 0.2, 0.46, 0.18, 3.2, olive); // Horizontal stabilizer bar
      // Coastal artillery gun mounted on a concrete plinth at front-right
      b.box(3.15, 1.3, 2.25, 1.7, 0.68, 1.7, 0x78716c);
      b.box(3.15, 1.98, 2.25, 0.92, 0.74, 0.92, 0x3f6212);
      b.box(2.3, 2.48, 2.25, 2.05, 0.26, 0.26, 0x334155); // Gun barrel
      // Thatched island memorial shelter & white peace plaque at back-right
      b.box(3.25, 1.3, -2.35, 2.55, 0.35, 2.25, 0xd6d3d1);
      for (const [sx, sz] of [[2.3, -3.2], [4.2, -3.2], [2.3, -1.5], [4.2, -1.5]]) {
        b.box(sx, 1.65, sz, 0.2, 1.55, 0.2, 0x78350f);
      }
      b.box(3.25, 3.2, -2.35, 2.95, 0.52, 2.65, 0xb45309);
      b.box(3.25, 3.72, -2.35, 2.0, 0.48, 1.8, 0xd97706);
      // Vibrant tropical purple & gold Vilu orchid garden beds + towering rainforest rain-trees
      for (const [ox, oz, col] of [[-3.3, 2.8, 0xc026d3], [-2.1, 3.1, 0xfacc15], [0.4, 3.1, 0xa855f7], [1.4, 2.9, 0xf43f5e]]) {
        b.box(ox, 1.3, oz, 0.95, 0.42, 0.82, 0x166534);
        b.box(ox, 1.72, oz, 0.52, 0.34, 0.48, col);
      }
      for (const [tx, tz] of [[-4.3, -3.2], [-0.4, -3.5], [-4.4, 0.6]]) {
        b.box(tx, 1.3, tz, 0.52, 3.4, 0.52, 0x573b26);
        b.box(tx, 4.45, tz, 2.8, 1.25, 2.6, 0x16a34a);
        b.box(tx, 5.55, tz, 1.8, 0.72, 1.7, 0x22c55e);
      }
      return true;
    }

    case 'sb15langalanga': {
      // Shallow jade-and-turquoise Malaitan coastal lagoon
      b.box(0, 0, 0, 11.2, 0.78, 9.6, 0x0f766e);
      b.box(0, 0.76, 0, 10.6, 0.16, 9.0, 0x14b8a6, { opacity: 0.78 });
      // Hand-built artificial island constructed from stepped stacked white/gray reef-coral seawalls!
      b.box(-0.3, 0.78, -0.3, 7.8, 0.78, 6.4, 0x94a3b8);
      b.box(-0.3, 1.56, -0.3, 7.0, 0.58, 5.6, 0xd6d3d1); // Stacked coral rock platform
      b.box(-0.3, 2.14, -0.3, 6.3, 0.24, 4.9, 0xe7e5e4); // Crushed coral village yard
      // Three authentic stilt-mounted sago-palm thatched Malaitan leaf houses!
      const huts: [number, number, number, number][] = [
        [-1.85, -1.25, 2.45, 2.05],
        [1.35, -1.35, 2.25, 1.95],
        [-1.55, 1.15, 2.15, 1.75],
      ];
      for (const [hx, hz, w, d] of huts) {
        // Raised timber stilts
        for (const [dx, dz] of [[-w * 0.38, -d * 0.35], [w * 0.38, -d * 0.35], [-w * 0.38, d * 0.35], [w * 0.38, d * 0.35]]) {
          b.box(hx + dx, 2.36, hz + dz, 0.18, 0.62, 0.18, 0x78350f);
        }
        // Woven bamboo walls & steep pitched sago-thatch roof
        b.box(hx, 2.95, hz, w * 0.88, 1.05, d * 0.85, 0xd97706);
        b.box(hx, 4.0, hz, w * 1.15, 0.42, d * 1.15, 0x92400e);
        b.box(hx, 4.42, hz, w * 0.82, 0.46, d * 1.0, 0xb45309);
        b.box(hx, 4.88, hz, w * 0.42, 0.36, d * 0.88, 0x78350f);
      }
      // Iconic Malaitan red-and-white shell-money (tafuli'ae) craft display rack in village square!
      b.box(1.55, 2.38, 1.05, 1.65, 1.35, 0.24, 0x78350f);
      b.box(1.12, 2.75, 1.2, 0.24, 0.85, 0.12, 0xdc2626, { emissive: 0x991b1b, emissiveIntensity: 0.35 });
      b.box(1.55, 2.75, 1.2, 0.24, 0.85, 0.12, 0xf8fafc);
      b.box(1.98, 2.75, 1.2, 0.24, 0.85, 0.12, 0xdc2626, { emissive: 0x991b1b, emissiveIntensity: 0.35 });
      // Two carved Melanesian wooden dugout canoes moored along the coral seawall!
      b.box(4.35, 0.88, 0.65, 0.68, 0.36, 2.7, 0x573b26);
      b.box(4.35, 1.24, 1.9, 0.24, 0.6, 0.24, 0xf8fafc); // Carved prow ornament
      b.box(0.85, 0.88, 3.6, 2.55, 0.36, 0.64, 0x78350f);
      return true;
    }

    case 'sb15kolombangara': {
      // Deep New Georgia Sound ocean encircling a glowing aqua fringing coral reef ring!
      b.box(0, 0, 0, 11.0, 0.42, 11.0, 0x0c4a6e);
      b.box(0, 0.4, 0, 9.6, 0.14, 9.6, 0x06b6d4, { opacity: 0.72 });
      // Circular volcanic island base of Kolombangara ("Lord of the Waters")
      b.box(0, 0.5, 0, 8.2, 0.85, 8.2, 0x166534);
      b.box(0, 1.35, 0, 7.0, 1.05, 7.0, 0x15803d);
      // Iconic hollow caldera walls split on the front-right by the dramatic U-shaped river gorge!
      b.box(-1.5, 2.4, -0.5, 3.2, 2.55, 5.4, 0x16a34a); // West Mount Veve ridge
      b.box(0.5, 2.4, -2.0, 4.6, 2.75, 2.4, 0x15803d); // North summit wall
      b.box(2.35, 2.4, 0.4, 1.8, 2.15, 3.6, 0x16a34a); // East rim wall
      b.box(-1.1, 2.4, 2.15, 2.6, 1.85, 1.75, 0x15803d); // South-west shoulder
      // Cloud-forest summit crests of 1,768 m Mount Veve
      b.box(-1.6, 4.95, -1.2, 2.35, 1.25, 2.5, 0x166534);
      b.box(0.95, 5.15, -2.1, 2.45, 1.15, 1.75, 0x14532d);
      // Cascading sparkling blue mountain river pouring out of the caldera down the U-gorge!
      b.box(0.45, 2.45, 0.0, 1.35, 0.35, 2.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
      b.box(0.65, 1.45, 1.85, 1.05, 1.15, 1.55, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
      b.box(0.75, 0.55, 3.35, 1.15, 0.92, 1.65, 0x67e8f9, { opacity: 0.85 });
      // Swirling mossy cloud-forest mist clouds clinging to Mount Veve's caldera rim
      b.box(-0.4, 6.0, -1.1, 2.9, 0.62, 1.75, 0xf8fafc, { opacity: 0.8 });
      b.box(1.9, 5.45, -0.5, 1.95, 0.52, 1.35, 0xf0f9ff, { opacity: 0.76 });
      return true;
    }

    case 'sb15savovolcano': {
      // Deep blue Iron Bottom Sound surrounding geothermal Savo Island
      b.box(0, 0, 0, 10.8, 0.42, 9.6, 0x0369a1);
      b.box(0, 0.4, 0, 9.6, 0.12, 8.6, 0x0ea5e9, { opacity: 0.72 });
      // Warm dark volcanic-sand megapode nesting beach along the front apron
      b.box(0, 0.45, 1.8, 7.6, 0.45, 4.2, 0x44403c);
      b.box(0, 0.45, -1.1, 8.2, 0.75, 5.4, 0x15803d);
      // Conical green Savo volcanic dome
      b.box(-0.3, 1.2, -1.2, 6.4, 1.25, 4.5, 0x166534);
      b.box(-0.4, 2.45, -1.3, 4.7, 1.35, 3.4, 0x16a34a);
      b.box(-0.4, 3.8, -1.3, 3.1, 1.15, 2.4, 0x57534e); // Rocky summit vent
      // Glowing golden-yellow sulfur fumarole vents & steaming hot-spring pools!
      b.box(-0.9, 4.95, -1.2, 1.15, 0.42, 0.95, 0xfacc15, { emissive: 0xca8a04, emissiveIntensity: 0.65 });
      b.box(0.35, 4.95, -1.45, 0.95, 0.38, 0.85, 0xeab308, { emissive: 0xca8a04, emissiveIntensity: 0.55 });
      b.box(-0.3, 2.55, 0.55, 1.65, 0.35, 1.05, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.7 }); // Bubbling hot spring
      // Rising translucent white geothermal steam plumes
      b.box(-0.9, 5.45, -1.2, 0.75, 0.85, 0.75, 0xf8fafc, { opacity: 0.72 });
      b.box(-0.6, 6.3, -1.0, 1.05, 0.75, 0.95, 0xf0f9ff, { opacity: 0.58 });
      b.box(0.45, 5.4, -1.4, 0.65, 0.72, 0.65, 0xf8fafc, { opacity: 0.68 });
      // Warm-sand megapode nest burrows & rare dark-plumage Melanesian scrubfowl on front beach!
      for (const [mx, mz] of [[-2.1, 2.55], [0.2, 2.85], [2.15, 2.45]]) {
        b.box(mx, 0.9, mz, 0.95, 0.28, 0.95, 0x78716c); // Warm sand nest mound
        b.box(mx + 0.15, 1.18, mz, 0.36, 0.38, 0.45, 0x292524); // Megapode bird body
        b.box(mx + 0.15, 1.48, mz + 0.22, 0.22, 0.22, 0.22, 0xd97706); // Bright beak/head
      }
      return true;
    }

    case 'sb15arnavonislands': {
      // Radiant Manning Strait aqua reef flats & crystal turtle pass!
      b.box(0, 0, 0, 11.4, 0.88, 9.6, 0x0284c7);
      b.box(0, 0.86, 0, 10.8, 0.24, 9.0, 0x22d3ee, { opacity: 0.8 });
      // Two curving powdery-white coral sandbar islets framing the central hawksbill channel
      b.box(-2.9, 1.05, -1.2, 4.6, 0.68, 5.8, 0xfef3c7);
      b.box(-3.1, 1.73, -1.4, 3.4, 0.38, 4.4, 0x16a34a);
      b.box(3.3, 1.05, -1.9, 3.6, 0.65, 4.4, 0xfef3c7);
      b.box(3.4, 1.7, -2.0, 2.6, 0.34, 3.3, 0x22c55e);
      // Timber community marine-ranger stilt watchtower with solar roof panel!
      const rx = -2.2;
      const rz = -0.2;
      for (const [dx, dz] of [[-0.65, -0.65], [0.65, -0.65], [-0.65, 0.65], [0.65, 0.65]]) {
        b.box(rx + dx, 2.05, rz + dz, 0.2, 2.05, 0.2, 0x78350f);
      }
      b.box(rx, 4.1, rz, 2.1, 0.28, 2.1, 0xb45309); // Observation deck
      b.box(rx, 4.38, rz, 1.55, 1.35, 1.55, 0xfef3c7); // Ranger cabin
      b.box(rx, 5.73, rz, 1.95, 0.38, 1.95, 0x0f766e);
      b.box(rx, 6.11, rz + 0.15, 1.35, 0.2, 1.05, 0x1d4ed8, { emissive: 0x0284c7, emissiveIntensity: 0.45 }); // Solar panel
      // Casuarina coastal pines on both nesting islets
      for (const [cx, cz, h] of [[-4.1, -2.8, 2.8], [-3.6, 0.8, 2.4], [3.5, -2.6, 2.7], [4.1, -0.8, 2.2]]) {
        b.box(cx, 1.95, cz, 0.24, h, 0.24, 0x713f12);
        b.box(cx, 1.95 + h * 0.55, cz, 1.45, h * 0.68, 1.45, 0x15803d);
      }
      // Signature handcrafted voxel Hawksbill Sea Turtle gliding smoothly through the luminous aqua channel!
      const tx = 1.15;
      const tz = 1.95;
      b.box(tx, 1.12, tz, 1.65, 0.52, 2.05, 0x92400e); // Sculpted amber carapace
      b.box(tx, 1.62, tz, 1.15, 0.28, 1.45, 0xd97706); // Patterned shell crest
      b.box(tx, 1.24, tz + 1.28, 0.56, 0.38, 0.66, 0xb45309); // Turtle head
      // Four graceful swimming flippers
      b.box(tx - 1.22, 1.18, tz + 0.45, 1.02, 0.18, 0.56, 0xa16207);
      b.box(tx + 1.22, 1.18, tz + 0.45, 1.02, 0.18, 0.56, 0xa16207);
      b.box(tx - 0.9, 1.14, tz - 0.88, 0.68, 0.16, 0.46, 0xa16207);
      b.box(tx + 0.9, 1.14, tz - 0.88, 0.68, 0.16, 0.46, 0xa16207);
      return true;
    }

    // ==========================================
    // 🇰🇮 KIRIBATI (+8)
    // ==========================================
    case 'ki15amboparliament': {
      // Luminous turquoise Tarawa Lagoon wrapping three sides of the reclaimed Ambo promontory!
      b.box(0, 0, 0, 11.2, 0.42, 9.6, 0x0284c7);
      b.box(0, 0.4, 0, 10.6, 0.14, 9.0, 0x22d3ee, { opacity: 0.76 });
      // Reclaimed coral-stone causeway & civic promontory pier
      b.box(0, 0.42, -3.5, 3.4, 0.52, 2.4, 0xd6d3d1);
      b.box(0, 0.42, 0.3, 8.0, 0.65, 5.8, 0xcbd5e1);
      b.box(0, 1.07, 0.3, 7.2, 0.24, 5.0, 0xf1f5f9);
      // Open-sided modern Maneaba colonnade base & warm sunlit parliamentary chamber
      b.box(0, 1.31, 0.3, 5.2, 1.65, 3.4, 0xf8fafc);
      b.box(0, 1.65, 0.3, 4.6, 0.95, 3.52, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      for (const px of [-2.85, -1.9, -0.95, 0, 0.95, 1.9, 2.85]) {
        b.box(px, 1.31, 2.15, 0.24, 1.75, 0.24, 0xe2e8f0);
        b.box(px, 1.31, -1.55, 0.24, 1.75, 0.24, 0xe2e8f0);
      }
      // Iconic sweeping snow-white vaulted sail-wing roof of Maneaba ni Maungatabu!
      b.box(0, 2.96, 0.3, 6.6, 0.38, 4.4, 0xf1f5f9);
      b.box(0, 3.34, 0.3, 5.6, 0.48, 3.6, 0xffffff);
      b.box(0, 3.82, 0.3, 4.4, 0.52, 2.7, 0xf8fafc);
      b.box(0, 4.34, 0.3, 3.2, 0.55, 1.85, 0xffffff);
      // Dramatic upturned prow & stern sail-wing peaks!
      b.box(-2.45, 4.55, 0.3, 1.25, 1.05, 1.45, 0xffffff);
      b.box(2.45, 4.55, 0.3, 1.25, 1.05, 1.45, 0xffffff);
      b.box(-3.1, 5.25, 0.3, 0.68, 0.82, 0.85, 0xe2e8f0);
      b.box(3.1, 5.25, 0.3, 0.68, 0.82, 0.85, 0xe2e8f0);
      // Kiribati national flag (crimson sky, gold frigatebird & blue-white waves) on forecourt pole
      b.box(0, 1.31, 2.65, 0.12, 3.8, 0.12, 0xe2e8f0);
      b.box(0.55, 4.55, 2.65, 0.95, 0.34, 0.08, 0xdc2626);
      b.box(0.55, 4.22, 2.65, 0.95, 0.3, 0.08, 0x1d4ed8);
      b.box(0.55, 4.65, 2.68, 0.34, 0.16, 0.06, 0xfacc15);
      return true;
    }

    case 'ki15betiomemorial': {
      // Gentle turquoise Tarawa reef flat meeting warm cream-white coral sand of Betio Red Beach
      b.box(0, 0, 2.8, 11.0, 0.92, 3.6, 0x0284c7);
      b.box(0, 0.9, 2.6, 10.6, 0.18, 2.9, 0x38bdf8, { opacity: 0.76 });
      b.box(0, 0, -1.1, 11.0, 1.25, 6.0, 0xfef3c7); // Coral sand shoreline
      b.box(0, 1.25, -2.2, 10.4, 0.52, 3.4, 0x4d7c0f); // Coastal scrub ridge
      // Historic weathered reinforced-concrete WWII casemate bunker & circular gun barbette on left!
      const concrete = 0x78716c;
      const concreteLight = 0xa8a29e;
      b.box(-2.4, 1.25, -0.9, 3.9, 2.05, 3.5, concrete);
      b.box(-2.4, 3.3, -0.9, 4.2, 0.45, 3.8, concreteLight);
      b.box(-2.4, 2.05, 0.86, 1.75, 0.48, 0.2, 0x1e293b); // Observation firing slit
      // Preserved 8-inch Vickers coastal defense gun turret pointing out across the reef!
      b.box(-2.4, 3.75, -0.9, 2.1, 1.15, 2.1, 0x475569);
      b.box(-2.4, 4.25, 1.05, 0.38, 0.38, 2.9, 0x334155); // Long naval gun barrel
      // Moss patches softening the historic bunker & secondary ammo pillbox
      b.box(-3.65, 3.75, -1.65, 1.05, 0.28, 1.05, 0x15803d);
      b.box(0.25, 1.25, -2.1, 1.85, 1.25, 1.75, concrete);
      // Gleaming white stepped Betio Peace Memorial Obelisk on right!
      b.box(2.75, 1.25, -0.6, 2.55, 0.55, 2.55, 0xd6d3d1);
      b.box(2.75, 1.8, -0.6, 1.65, 0.55, 1.65, 0xe2e8f0);
      b.box(2.75, 2.35, -0.6, 1.08, 3.7, 1.08, 0xf8fafc);
      b.box(2.75, 6.05, -0.6, 0.68, 0.62, 0.68, 0xffffff);
      // Leaning equatorial coconut palms framing Red Beach
      for (const [px, pz] of [[-4.5, -2.5], [0.4, -2.8], [4.5, -1.9]]) {
        b.box(px, 1.6, pz, 0.3, 3.3, 0.3, 0x78350f);
        b.box(px + 0.25, 4.8, pz + 0.2, 1.95, 0.54, 1.95, 0x22c55e);
      }
      return true;
    }

    case 'ki15bairikicathedral': {
      // Narrow South Tarawa lagoon edge & bright coral-gravel cathedral forecourt
      b.box(0, 0, -3.6, 10.8, 0.62, 2.2, 0x0284c7);
      b.box(0, 0.6, -3.5, 10.4, 0.12, 1.7, 0x38bdf8, { opacity: 0.75 });
      b.box(0, 0, 0.6, 10.8, 0.82, 7.0, 0xf5f5f4); // Bright crushed coral yard
      b.box(0, 0.82, 0.4, 8.4, 0.36, 6.0, 0xe2e8f0);
      const white = 0xf8fafc;
      const skyBlue = 0x0284c7;
      const royalBlue = 0x1d4ed8;
      // Open-colonnade trade-wind cathedral nave
      b.box(0, 1.18, -0.35, 4.8, 2.75, 4.8, white);
      // Breeze-cooled arched side galleries & warm glowing sanctuary windows
      for (const gz of [-1.8, -0.6, 0.6]) {
        b.box(-2.75, 1.18, gz, 0.3, 2.65, 0.3, white);
        b.box(2.75, 1.18, gz, 0.3, 2.65, 0.3, white);
        b.box(-2.42, 1.78, gz, 0.14, 1.45, 0.72, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
        b.box(2.42, 1.78, gz, 0.14, 1.45, 0.72, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      b.box(-2.75, 3.68, -0.5, 0.72, 0.28, 4.4, skyBlue);
      b.box(2.75, 3.68, -0.5, 0.72, 0.28, 4.4, skyBlue);
      // Vibrant sky-blue steeply pitched cathedral roof
      b.box(0, 3.93, -0.35, 5.4, 0.46, 5.2, royalBlue);
      b.box(0, 4.39, -0.35, 4.1, 0.46, 5.0, skyBlue);
      b.box(0, 4.85, -0.35, 2.6, 0.46, 4.8, royalBlue);
      b.box(0, 5.31, -0.35, 1.25, 0.38, 4.6, 0x38bdf8);
      // Tall slender white-and-blue louvered front bell tower topped with golden cross!
      b.box(0, 1.18, 2.2, 1.85, 5.5, 1.75, white);
      b.box(0, 1.18, 3.08, 1.0, 1.65, 0.14, 0x1d4ed8); // Blue arched front doorway
      b.box(0, 5.0, 3.08, 0.72, 1.2, 0.14, skyBlue); // Louvered belfry opening
      b.box(0, 6.68, 2.2, 2.05, 0.32, 1.95, royalBlue);
      b.box(0, 7.0, 2.2, 1.25, 0.68, 1.25, skyBlue);
      b.box(0, 7.68, 2.2, 0.18, 1.2, 0.18, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 8.36, 2.2, 0.72, 0.18, 0.18, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Palms lining South Tarawa courtyard
      for (const [px, pz] of [[-4.1, 2.5], [4.1, 2.5]]) {
        b.box(px, 0.82, pz, 0.3, 3.2, 0.3, 0x78350f);
        b.box(px, 3.92, pz, 1.85, 0.48, 1.85, 0x22c55e);
      }
      return true;
    }

    case 'ki15northtarawa': {
      // Split equatorial palette: deep Pacific rollers on back, snowy sandbar islet in middle, luminous shallow teal lagoon in front!
      b.box(0, 0, -3.3, 11.4, 1.15, 3.2, 0x1e3a8a); // Deep cobalt Pacific
      b.box(0, 1.12, -2.15, 11.0, 0.18, 0.9, 0xf8fafc, { opacity: 0.85 }); // Reef surf line
      b.box(0, 0, 2.1, 11.4, 1.1, 5.6, 0x06b6d4); // Glassy shallow teal lagoon
      b.box(0, 1.08, 2.1, 10.8, 0.28, 5.0, 0x67e8f9, { opacity: 0.72 });
      // Narrow powdery white coral-sand islet strip of Abatao
      b.box(-0.6, 1.12, -0.95, 10.0, 0.88, 2.9, 0xfef3c7);
      b.box(-1.2, 2.0, -1.05, 8.2, 0.38, 2.15, 0x22c55e);
      // Two airy open-sided pandanus-thatched overwater stilt buia platforms!
      for (const [bx, bz] of [[-2.9, 1.35], [-0.45, 1.55]]) {
        for (const [dx, dz] of [[-0.78, -0.68], [0.78, -0.68], [-0.78, 0.68], [0.78, 0.68]]) {
          b.box(bx + dx, 1.2, bz + dz, 0.18, 1.55, 0.18, 0x78350f);
        }
        b.box(bx, 2.05, bz, 2.1, 0.26, 1.8, 0xd97706); // Elevated sleeping deck
        b.box(bx, 2.75, bz, 2.5, 0.48, 2.1, 0x92400e); // Steep pandanus thatch roof
        b.box(bx, 3.23, bz, 1.8, 0.5, 1.55, 0xb45309);
        b.box(bx, 3.73, bz, 0.98, 0.38, 1.08, 0x78350f);
      }
      // Timber footwalk linking islet beach to the buia platforms + third village maneaba on shore
      b.box(-1.7, 2.05, 0.45, 3.0, 0.18, 0.68, 0x92400e);
      b.box(-3.6, 2.38, -1.1, 2.6, 0.72, 1.65, 0xb45309);
      b.box(-3.6, 3.1, -1.1, 1.85, 0.52, 1.2, 0x92400e);
      // Sleek traditional lashed-wood Kiribati baurua outrigger canoe with towering lateen sail!
      const cx = 3.15;
      const cz = 2.05;
      b.box(cx, 1.28, cz, 0.68, 0.48, 3.65, 0x78350f); // Main canoe hull
      b.box(cx - 1.32, 1.28, cz, 0.28, 0.28, 2.65, 0xb45309); // Outrigger ama float
      b.box(cx - 0.66, 1.58, cz - 0.68, 1.32, 0.14, 0.16, 0x92400e); // Cross beams
      b.box(cx - 0.66, 1.58, cz + 0.68, 1.32, 0.14, 0.16, 0x92400e);
      // Tall sweeping triangular lateen sail catching equatorial trade winds!
      b.box(cx, 1.72, cz, 0.14, 4.55, 0.14, 0xd97706);
      b.box(cx + 0.1, 2.7, cz + 0.78, 0.14, 2.85, 1.6, 0xfefce8);
      b.box(cx + 0.1, 4.0, cz + 0.48, 0.14, 1.6, 1.0, 0xfef3c7);
      // Swaying coconut palms along the coral ribbon
      for (const [px, pz] of [[-4.3, -1.1], [-1.2, -1.2], [2.4, -1.0]]) {
        b.box(px, 2.25, pz, 0.3, 3.2, 0.3, 0x78350f);
        b.box(px, 5.35, pz, 1.85, 0.52, 1.85, 0x16a34a);
      }
      return true;
    }

    case 'ki15abemamaroyal': {
      // Equatorial emerald Abemama Lagoon shore & coral-walled chiefly compound of King Tem Binoka
      b.box(0, 0, 3.2, 11.0, 0.72, 2.8, 0x0d9488);
      b.box(0, 0.7, 3.1, 10.6, 0.14, 2.2, 0x2dd4bf, { opacity: 0.75 });
      b.box(0, 0, -1.0, 11.0, 0.98, 6.4, 0xfef3c7);
      b.box(0, 0.98, -1.2, 10.0, 0.3, 5.4, 0x4d7c0f);
      // Hand-cut white coral-limestone royal enclosure walls
      const coralWall = 0xe7e5e4;
      b.box(-1.5, 1.28, -3.55, 7.0, 1.05, 0.44, coralWall);
      b.box(-4.85, 1.28, -1.2, 0.44, 1.05, 4.8, coralWall);
      b.box(-3.6, 1.28, 1.05, 2.5, 1.05, 0.44, coralWall);
      b.box(0.4, 1.28, 1.05, 2.7, 1.05, 0.44, coralWall);
      // Grand steeply pitched royal maneaba pavilion resting on massive coral stone pillars!
      const mx = -1.6;
      const mz = -1.3;
      b.box(mx, 1.28, mz, 4.8, 0.42, 3.7, 0xd6d3d1);
      for (const px of [-3.55, -2.2, -1.0, 0.35]) {
        b.box(px, 1.7, mz - 1.5, 0.36, 1.25, 0.36, coralWall);
        b.box(px, 1.7, mz + 1.5, 0.36, 1.25, 0.36, coralWall);
      }
      // Monumental sweeping multi-stepped pandanus thatched maneaba roof
      b.box(mx, 2.85, mz, 5.6, 0.56, 4.4, 0x78350f);
      b.box(mx, 3.41, mz, 4.7, 0.6, 3.5, 0x92400e);
      b.box(mx, 4.01, mz, 3.8, 0.6, 2.6, 0xb45309);
      b.box(mx, 4.61, mz, 2.9, 0.6, 1.65, 0x92400e);
      b.box(mx, 5.21, mz, 2.25, 0.42, 0.72, 0x78350f);
      // Robert Louis Stevenson's 1889 "Equator Town" whitewashed timber veranda cottage at right!
      b.box(3.3, 1.28, -1.2, 2.6, 1.55, 2.4, 0xf8fafc);
      b.box(3.3, 1.28, 0.2, 2.6, 0.32, 0.72, 0xb45309); // Wooden veranda deck
      b.box(3.3, 1.88, -0.02, 0.62, 0.72, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(3.3, 2.83, -1.2, 3.0, 0.46, 2.95, 0x0f766e);
      b.box(3.3, 3.29, -1.2, 2.05, 0.42, 2.15, 0x14b8a6);
      // Towering Abemama coconut palms
      for (const [px, pz] of [[-4.3, 1.85], [1.4, -3.1], [4.5, 1.4]]) {
        b.box(px, 1.22, pz, 0.3, 3.4, 0.3, 0x78350f);
        b.box(px, 4.5, pz, 1.85, 0.52, 1.85, 0x22c55e);
      }
      return true;
    }

    case 'ki15cookislandsanctuary': {
      // Swirling multi-tone aqua & cobalt tidal currents of Kiritimati's lagoon entrance!
      b.box(0, 0, 0, 11.4, 0.88, 9.8, 0x0369a1);
      b.box(0, 0.86, 0, 10.6, 0.24, 9.0, 0x06b6d4, { opacity: 0.78 });
      b.box(0, 1.05, 0, 8.6, 0.22, 7.2, 0x67e8f9, { opacity: 0.72 });
      // Low blinding-white oval coral sandbank of Cook Island Sanctuary
      b.box(-0.4, 1.15, 0, 7.0, 0.68, 4.8, 0xfefce8);
      b.box(-0.4, 1.83, 0, 5.6, 0.45, 3.6, 0xfef3c7);
      // Low coastal green scrub clumps & wooden ornithologist observation platform
      for (const [sx, sz] of [[-2.4, -0.9], [-1.2, 0.85], [0.5, -1.0], [1.8, 0.55], [-0.4, -0.1]]) {
        b.box(sx, 2.28, sz, 1.3, 0.58, 1.1, 0x16a34a);
      }
      // Elevated timber wildlife viewing blind at right edge + small research skiff in the channel
      const ox = 2.75;
      const oz = 1.55;
      for (const [dx, dz] of [[-0.58, -0.58], [0.58, -0.58], [-0.58, 0.58], [0.58, 0.58]]) {
        b.box(ox + dx, 1.15, oz + dz, 0.16, 1.65, 0.16, 0x78350f);
      }
      b.box(ox, 2.8, oz, 1.85, 0.24, 1.85, 0xb45309);
      b.box(ox, 3.04, oz - 0.82, 1.85, 0.65, 0.14, 0x92400e);
      b.box(-3.6, 1.15, 3.05, 2.2, 0.42, 0.92, 0xf8fafc); // Wildlife ranger boat
      // Nesting snow-white red-tailed tropicbirds & masked boobies across the sandbar!
      for (const [nx, nz] of [[-1.9, 0.45], [-0.8, -0.85], [0.85, 0.35], [1.6, -0.75], [-2.5, -0.15]]) {
        b.box(nx, 2.28, nz, 0.38, 0.32, 0.48, 0xffffff);
        b.box(nx, 2.54, nz + 0.2, 0.2, 0.18, 0.2, 0xdc2626); // Red beak/tail accent
      }
      // Graceful soaring flock of frigatebirds & tropicbirds wheeling overhead!
      const birds: [number, number, number, number][] = [
        [-2.2, 4.45, -0.8, 0xffffff],
        [-0.3, 5.15, 0.25, 0x1e293b], // Great frigatebird
        [1.75, 4.7, -0.55, 0xffffff],
        [0.45, 5.75, -1.25, 0x1e293b],
        [-1.15, 5.35, 1.2, 0xffffff],
      ];
      for (const [fx, fy, fz, col] of birds) {
        b.box(fx, fy, fz, 0.36, 0.2, 0.72, col);
        b.box(fx - 0.6, fy + 0.08, fz, 0.92, 0.12, 0.28, col); // Left sweeping wing
        b.box(fx + 0.6, fy + 0.08, fz, 0.92, 0.12, 0.28, col); // Right sweeping wing
      }
      return true;
    }

    case 'ki15polandchurch': {
      // Western Kiritimati sunset Pacific surf & sunlit white coral shore
      b.box(0, 0, 3.4, 11.0, 0.72, 2.6, 0x1d4ed8);
      b.box(0, 0.7, 2.8, 10.6, 0.14, 1.3, 0x60a5fa, { opacity: 0.78 });
      b.box(0, 0, -0.8, 11.0, 0.96, 6.6, 0xfef3c7);
      b.box(0, 0.96, -1.2, 10.2, 0.28, 5.4, 0x22c55e);
      // Engineer Stanisław Pełczyński's straight blue freshwater palm-irrigation canal & footbridge!
      b.box(2.05, 1.08, -0.6, 1.25, 0.22, 6.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.4 });
      b.box(2.05, 1.32, 0.65, 1.65, 0.22, 1.25, 0x92400e); // Wooden canal footbridge
      // Crisp snow-white coral-brick St. Stanislas Village Church with vivid royal-blue pitched roof!
      const cx = -1.75;
      const cz = -1.1;
      b.box(cx, 1.24, cz, 3.6, 2.45, 4.4, 0xffffff);
      // Vivid royal-blue pitched roof
      b.box(cx, 3.69, cz, 4.05, 0.42, 4.75, 0x1d4ed8);
      b.box(cx, 4.11, cz, 2.95, 0.42, 4.55, 0x2563eb);
      b.box(cx, 4.53, cz, 1.7, 0.42, 4.4, 0x1d4ed8);
      // Stepped white front bell-cote gable & cross
      b.box(cx, 3.69, cz + 2.25, 1.45, 1.65, 0.4, 0xffffff);
      b.box(cx, 5.34, cz + 2.25, 0.78, 0.6, 0.4, 0xffffff);
      b.box(cx, 5.94, cz + 2.25, 0.16, 1.0, 0.16, 0x1d4ed8);
      b.box(cx, 6.52, cz + 2.25, 0.68, 0.16, 0.16, 0x1d4ed8);
      // Arched blue sanctuary door & warm sunlit windows
      b.box(cx, 1.24, cz + 2.22, 0.98, 1.45, 0.16, 0x1e40af);
      for (const wz of [-2.1, -1.1, -0.1]) {
        b.box(cx - 1.82, 1.9, wz, 0.14, 0.98, 0.56, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(cx + 1.82, 1.9, wz, 0.14, 0.98, 0.56, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Two neat whitewashed Poland village cottages & thriving irrigated coconut grove!
      b.box(3.85, 1.24, -2.1, 2.0, 1.25, 1.8, 0xf8fafc);
      b.box(3.85, 2.49, -2.1, 2.25, 0.38, 2.0, 0x2563eb);
      b.box(3.85, 1.24, 0.65, 1.9, 1.2, 1.7, 0xf8fafc);
      b.box(3.85, 2.44, 0.65, 2.15, 0.38, 1.9, 0x0284c7);
      for (const [px, pz] of [[-4.3, -2.4], [-4.2, 1.2], [0.85, -3.1], [3.6, -0.6]]) {
        b.box(px, 1.24, pz, 0.28, 3.15, 0.28, 0x78350f);
        b.box(px, 4.3, pz, 1.75, 0.48, 1.75, 0x16a34a);
      }
      return true;
    }

    case 'ki15banabaruins': {
      // Deep cobalt Pacific drop-off rising steeply into uplifted 81 m makatea limestone island Banaba!
      b.box(0, 0, 0, 11.2, 0.48, 9.2, 0x0c4a6e);
      b.box(0, 0.46, 0, 10.6, 0.12, 8.6, 0x0284c7, { opacity: 0.7 });
      // Sheer raised fossil-reef limestone cliff plateau on left/center
      b.box(-2.0, 0.48, 0, 6.8, 2.35, 7.2, 0x78716c);
      b.box(-2.1, 2.83, 0, 6.2, 0.45, 6.6, 0x15803d); // Lush jungle regrowth floor
      // Dramatic forest of jagged sculpted ancient coral-limestone karren pinnacles!
      const pinnacles: [number, number, number, number][] = [
        [-4.2, -2.1, 1.1, 3.1],
        [-2.7, -1.6, 1.25, 3.8],
        [-1.0, -2.2, 1.05, 2.85],
        [-3.9, 0.3, 1.15, 3.45],
        [-2.3, 0.6, 1.35, 4.15],
        [-0.7, 0.2, 1.0, 2.95],
        [-3.6, 2.2, 1.05, 2.65],
        [-1.8, 2.3, 1.15, 3.25],
      ];
      for (const [px, pz, w, h] of pinnacles) {
        b.box(px, 3.25, pz, w, h * 0.65, w, 0xd6d3d1);
        b.box(px, 3.25 + h * 0.65, pz, w * 0.65, h * 0.35, w * 0.65, 0xf5f5f4);
        // Emerald jungle vines draping the limestone spires
        b.box(px + w * 0.32, 3.25 + h * 0.25, pz, 0.22, h * 0.45, 0.28, 0x16a34a);
      }
      // Iconic rusted steel cantilever loading jetty projecting dramatically out over the deep blue sea!
      const rust = 0x9a3412;
      const darkSteel = 0x475569;
      // Concrete shore abutment & tall steel gantry tower at cliff rim
      b.box(1.15, 0.48, 0.2, 1.45, 3.35, 2.2, 0xa8a29e);
      b.box(1.25, 3.83, 0.2, 1.35, 2.45, 1.55, rust);
      // Long cantilevered truss arm extending boldly over dark Pacific swells!
      b.box(3.35, 4.25, 0.2, 3.8, 0.55, 1.15, rust);
      b.box(3.35, 4.8, 0.2, 3.2, 0.28, 0.85, darkSteel);
      b.box(4.85, 3.15, 0.2, 0.26, 1.15, 0.26, darkSteel); // Hanging loading chute
      // Diagonal support strut anchored back to cliff face
      b.box(2.35, 3.1, 0.2, 1.65, 0.35, 0.85, darkSteel);
      return true;
    }

    // ==========================================
    // 🇲🇭 MARSHALL ISLANDS (+8)
    // ==========================================
    case 'mh15majurocapitol': {
      // Turquoise Majuro waterfront strip & formal Delap capitol reflecting pool plaza
      b.box(0, 0, -3.5, 11.0, 0.38, 2.2, 0x0284c7);
      b.box(0, 0.36, -3.4, 10.6, 0.1, 1.8, 0x38bdf8, { opacity: 0.76 });
      b.box(0, 0, 0.7, 11.0, 0.52, 6.6, 0xd6d3d1);
      b.box(0, 0.52, 2.85, 4.6, 0.14, 1.55, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 }); // Reflecting pool
      const white = 0xf8fafc;
      const cobalt = 0x1d4ed8;
      const glass = 0x0ea5e9;
      // Four-story coral-white & cobalt-blue modern Pacific capitol complex with cantilevered sun balconies!
      b.box(0, 0.52, -0.45, 8.2, 3.45, 3.4, white);
      // Deep horizontal cantilevered cobalt-trimmed sun-shade tiers
      for (const ty of [1.45, 2.35, 3.25]) {
        b.box(0, ty, -0.45, 8.65, 0.24, 3.85, cobalt);
        b.box(0, ty - 0.52, 1.28, 7.6, 0.48, 0.14, glass, { emissive: 0x0369a1, emissiveIntensity: 0.4 });
      }
      // Symmetrical forward civic wing pavilions
      b.box(-3.35, 0.52, 0.85, 1.75, 2.85, 1.85, white);
      b.box(3.35, 0.52, 0.85, 1.75, 2.85, 1.85, white);
      b.box(-3.35, 3.37, 0.85, 1.95, 0.28, 2.05, cobalt);
      b.box(3.35, 3.37, 0.85, 1.95, 0.28, 2.05, cobalt);
      // Central vaulted Nitijela legislative dome chamber crowning the capitol!
      b.box(0, 3.97, -0.45, 4.2, 0.85, 2.75, white);
      b.box(0, 4.82, -0.45, 3.2, 0.65, 2.15, cobalt);
      b.box(0, 5.47, -0.45, 2.0, 0.48, 1.45, 0xf1f5f9);
      // Marshall Islands flag (cobalt blue with orange & white diagonal stripes + 24-point white star!)
      b.box(-3.9, 0.52, 2.95, 0.12, 3.9, 0.12, 0xe2e8f0);
      b.box(-3.35, 3.8, 2.95, 1.0, 0.62, 0.08, 0x1d4ed8);
      b.box(-3.35, 4.02, 2.98, 0.82, 0.16, 0.06, 0xf97316);
      b.box(-3.65, 4.18, 2.99, 0.22, 0.22, 0.06, 0xffffff);
      // Coastal palms flanking the plaza
      for (const px of [-4.6, 4.6]) {
        b.box(px, 0.52, 2.6, 0.26, 2.8, 0.26, 0x78350f);
        b.box(px, 3.25, 2.6, 1.55, 0.45, 1.55, 0x22c55e);
      }
      return true;
    }

    case 'mh15majurobridge': {
      // Sparkling sapphire-and-turquoise Majuro tidal pass streaming beneath the iconic high-arch bridge!
      b.box(0, 0, 0, 11.4, 0.72, 9.4, 0x0369a1);
      b.box(0, 0.7, 0, 5.0, 0.18, 9.0, 0x22d3ee, { opacity: 0.82 });
      // Palm-lined coral causeway embankments on left (Delap) & right (Rairok)
      b.box(-4.1, 0.72, 0, 3.2, 1.35, 7.8, 0xfef3c7);
      b.box(-4.2, 2.07, 0, 2.8, 0.34, 7.2, 0x22c55e);
      b.box(4.1, 0.72, 0, 3.2, 1.35, 7.8, 0xfef3c7);
      b.box(4.2, 2.07, 0, 2.8, 0.34, 7.2, 0x22c55e);
      // Graceful rising white concrete high-arch box-girder Majuro Bridge!
      const bridgeWhite = 0xf8fafc;
      const roadGray = 0x475569;
      // Twin concrete channel piers
      b.box(-1.85, 0.72, 0, 0.82, 2.65, 2.25, 0xcbd5e1);
      b.box(1.85, 0.72, 0, 0.82, 2.65, 2.25, 0xcbd5e1);
      // Stepped arching roadway & box-girder underside sweeping smoothly up to central crest
      b.box(-4.1, 2.4, 0, 2.9, 0.4, 2.2, bridgeWhite);
      b.box(-4.1, 2.8, 0, 2.9, 0.16, 1.7, roadGray);
      b.box(-2.35, 2.9, 0, 1.45, 0.58, 2.2, bridgeWhite);
      b.box(-2.35, 3.48, 0, 1.45, 0.16, 1.7, roadGray);
      b.box(0, 3.55, 0, 3.55, 0.65, 2.2, bridgeWhite); // High central arch crest!
      b.box(0, 4.2, 0, 3.55, 0.16, 1.7, roadGray);
      b.box(2.35, 2.9, 0, 1.45, 0.58, 2.2, bridgeWhite);
      b.box(2.35, 3.48, 0, 1.45, 0.16, 1.7, roadGray);
      b.box(4.1, 2.4, 0, 2.9, 0.4, 2.2, bridgeWhite);
      b.box(4.1, 2.8, 0, 2.9, 0.16, 1.7, roadGray);
      // Crisp white bridge guardrails & warm golden sunset streetlamps along the crest!
      b.box(0, 4.36, 1.02, 3.55, 0.3, 0.14, 0xffffff);
      b.box(0, 4.36, -1.02, 3.55, 0.3, 0.14, 0xffffff);
      for (const lx of [-1.25, 0, 1.25]) {
        b.box(lx, 4.66, -0.98, 0.14, 1.0, 0.14, 0xe2e8f0);
        b.box(lx, 5.66, -0.98, 0.28, 0.24, 0.28, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.95 });
      }
      // Sleek island skipjack fishing boat gliding cleanly beneath the tall bridge arch!
      b.box(0.0, 0.88, 1.65, 0.98, 0.46, 2.65, 0xf8fafc);
      b.box(0.0, 1.34, 1.45, 0.78, 0.56, 1.0, 0x0284c7);
      b.box(0.0, 0.84, -0.35, 0.72, 0.12, 1.35, 0xe0f2fe, { opacity: 0.82 }); // Boat wake
      // Leaning palms on both Delap & Rairok banks
      for (const [px, pz] of [[-4.4, -2.5], [-4.2, 2.6], [4.4, -2.5], [4.2, 2.6]]) {
        b.box(px, 2.4, pz, 0.28, 2.8, 0.28, 0x78350f);
        b.box(px, 5.1, pz, 1.7, 0.48, 1.7, 0x16a34a);
      }
      return true;
    }

    case 'mh15kwajalein': {
      // Vast bright turquoise expanse of Kwajalein Atoll — the largest coral lagoon on Earth!
      b.box(0, 0, 0, 11.4, 0.88, 9.8, 0x0284c7);
      b.box(0, 0.86, 0, 10.8, 0.24, 9.2, 0x06b6d4, { opacity: 0.78 });
      // Left islet: Lively Ebeye Island coral ribbon with colorful pastel roofs & concrete ferry pier!
      b.box(-3.7, 1.02, 0.3, 3.4, 0.75, 7.8, 0xfef3c7);
      b.box(-3.8, 1.77, 0.3, 2.9, 0.28, 7.0, 0x22c55e);
      const ebeyeHomes: [number, number, number][] = [
        [-4.1, -2.1, 0x0ea5e9],
        [-3.1, -1.3, 0xf97316],
        [-4.2, -0.2, 0x14b8a6],
        [-3.2, 0.9, 0xeab308],
        [-4.1, 2.2, 0xec4899],
      ];
      for (const [hx, hz, roofCol] of ebeyeHomes) {
        b.box(hx, 2.05, hz, 1.25, 0.95, 1.15, 0xf8fafc);
        b.box(hx, 3.0, hz, 1.38, 0.32, 1.28, roofCol);
      }
      // Concrete Ebeye ferry pier jutting into the lagoon
      b.box(-1.2, 1.02, 1.65, 2.4, 0.68, 1.1, 0xcbd5e1);
      // Right islet: Kwajalein coral point crowned by iconic gleaming white spherical space-tracking radomes!
      b.box(3.6, 1.02, -1.4, 3.6, 0.78, 5.4, 0xfef3c7);
      b.box(3.6, 1.8, -1.4, 3.0, 0.32, 4.6, 0x94a3b8);
      // Primary monumental white geodesic tracking radome sphere
      b.box(3.65, 2.12, -2.0, 1.75, 1.1, 1.75, 0x64748b); // Concrete radar pedestal
      b.box(3.65, 3.22, -2.0, 2.45, 1.7, 2.45, 0xffffff);
      b.box(3.65, 4.92, -2.0, 1.8, 0.62, 1.8, 0xf1f5f9);
      b.box(3.65, 5.54, -2.0, 0.95, 0.32, 0.95, 0xffffff);
      // Secondary smaller white telemetry dome beside it
      b.box(3.35, 2.12, 0.2, 1.4, 1.2, 1.4, 0xf8fafc);
      b.box(3.35, 3.32, 0.2, 0.95, 0.42, 0.95, 0xffffff);
      // Crisp white & blue inter-island Kwajalein-Ebeye passenger ferry crossing the turquoise pass!
      b.box(0.75, 1.1, 1.75, 2.6, 0.58, 1.15, 0x1d4ed8);
      b.box(0.75, 1.68, 1.75, 1.95, 0.68, 0.96, 0xf8fafc);
      b.box(0.75, 2.36, 1.75, 1.05, 0.48, 0.78, 0xe2e8f0);
      b.box(-0.78, 1.06, 1.75, 1.05, 0.12, 0.82, 0xe0f2fe, { opacity: 0.85 });
      return true;
    }

    case 'mh15jaluitatoll': {
      // Luminous Jaluit Ramsar Wetland lagoon with giant-clam turquoise coral flats
      b.box(0, 0, 0, 11.2, 0.82, 9.6, 0x0f766e);
      b.box(0, 0.8, 0, 10.6, 0.18, 9.0, 0x14b8a6, { opacity: 0.78 });
      // Historic Jabor shoreline embankment & colonial coral-stone harbor seawall pier on left!
      b.box(-2.5, 0.82, -0.8, 5.6, 0.95, 6.6, 0xd6d3d1);
      b.box(-2.8, 1.77, -1.0, 4.6, 0.34, 5.6, 0x15803d);
      b.box(0.85, 0.82, 0.85, 2.6, 0.85, 1.5, 0xa8a29e); // Old colonial stone jetty
      // Atmospheric red-brick & concrete historic 1900s powerhouse/beacon ruins softened by jungle vines!
      b.box(-2.7, 2.11, -1.2, 3.0, 2.35, 2.7, 0x9a3412); // Weathered brick walls
      b.box(-2.7, 4.46, -1.2, 2.6, 0.48, 2.35, 0x78716c); // Ruined parapet roofline
      b.box(-2.7, 2.65, 0.18, 0.78, 1.25, 0.16, 0x1e293b); // Arched dark ruin doorway
      b.box(-1.55, 2.11, -2.15, 1.05, 4.15, 1.05, 0x78716c); // Historic brick-and-concrete chimney/beacon tower
      b.box(-1.55, 6.26, -2.15, 1.25, 0.36, 1.25, 0xa8a29e);
      // Trailing emerald vines climbing the colonial ruins
      b.box(-4.0, 2.8, -0.2, 0.36, 1.8, 0.78, 0x22c55e);
      b.box(-2.1, 4.2, 0.1, 1.25, 0.62, 0.28, 0x16a34a);
      // Thriving Ramsar coastal stilt-rooted emerald mangroves on right!
      for (const [mx, mz, h] of [[2.8, -2.1, 2.2], [3.9, -0.8, 2.05], [2.7, 2.4, 1.9], [4.1, 1.4, 2.3]]) {
        b.box(mx - 0.26, 0.82, mz, 0.16, 1.05, 0.16, 0x78350f);
        b.box(mx + 0.26, 0.82, mz, 0.16, 1.05, 0.16, 0x78350f);
        b.box(mx, 1.75, mz, 1.75, h * 0.68, 1.75, 0x166534);
        b.box(mx, 1.75 + h * 0.62, mz, 1.2, 0.62, 1.2, 0x22c55e);
      }
      // Glowing electric-blue & purple giant tridacna clams visible in the shallow lagoon!
      for (const [cx, cz, col] of [[0.85, 2.85, 0x38bdf8], [2.1, 0.15, 0xa855f7], [1.45, -2.2, 0x22d3ee]]) {
        b.box(cx, 0.92, cz, 0.78, 0.4, 0.62, 0xe7e5e4);
        b.box(cx, 1.2, cz, 0.56, 0.22, 0.38, col, { emissive: col, emissiveIntensity: 0.6 });
      }
      return true;
    }

    case 'mh15wotjeatoll': {
      // Wide bright aqua Ratak Chain lagoon & crescent coral-sand island of Wotje
      b.box(0, 0, 0, 11.4, 0.78, 9.6, 0x0284c7);
      b.box(0, 0.76, 0, 10.8, 0.18, 9.0, 0x22d3ee, { opacity: 0.75 });
      b.box(0, 0.92, -0.5, 9.4, 0.72, 6.4, 0xfef3c7);
      b.box(-0.2, 1.64, -0.7, 8.4, 0.32, 5.4, 0x16a34a);
      // Pale crushed-coral island airstrip running along the back edge
      b.box(0.4, 1.94, -2.55, 7.8, 0.18, 1.45, 0xe7e5e4);
      // Tall moss-draped 1940s concrete command observation tower & coastal gun pit on left!
      const conc = 0x78716c;
      const concLight = 0xa8a29e;
      b.box(-2.6, 1.96, 0.35, 2.65, 3.1, 2.55, conc);
      b.box(-2.6, 5.06, 0.35, 3.05, 0.5, 2.95, concLight); // Cantilevered observation bridge
      b.box(-2.6, 4.3, 1.65, 1.95, 0.46, 0.18, 0x1e293b); // Horizontal lookout slit
      b.box(-2.6, 5.56, 0.35, 1.8, 0.95, 1.8, conc);
      b.box(-3.7, 3.25, 1.45, 0.48, 1.8, 0.38, 0x22c55e); // Jungle moss draping wall
      // Flanked coastal gun emplacement pit pointing seaward
      b.box(-0.25, 1.96, 1.55, 1.8, 0.78, 1.8, concLight);
      b.box(-0.25, 2.74, 1.55, 0.78, 0.62, 0.78, 0x475569);
      b.box(-0.25, 3.08, 2.72, 0.26, 0.26, 1.85, 0x334155);
      // Cheerful bright blue-roofed Wotje island schoolhouse & palms at right!
      b.box(2.55, 1.96, 0.45, 2.95, 1.4, 2.0, 0xf8fafc);
      b.box(2.55, 3.36, 0.45, 3.3, 0.42, 2.3, 0x0284c7);
      b.box(2.55, 3.78, 0.45, 2.25, 0.36, 1.6, 0x0ea5e9);
      for (const [px, pz] of [[-4.1, -1.6], [1.2, -1.1], [4.1, 1.4]]) {
        b.box(px, 1.96, pz, 0.28, 3.1, 0.28, 0x78350f);
        b.box(px, 4.95, pz, 1.8, 0.5, 1.8, 0x22c55e);
      }
      return true;
    }

    case 'mh15miliatoll': {
      // Deep indigo outer Pacific drop-off encircling Mili Atoll's radiant aqua coral ring!
      b.box(0, 0, 0, 11.4, 0.88, 9.8, 0x1e3a8a);
      b.box(0, 0.86, 0, 9.8, 0.24, 8.4, 0x06b6d4, { opacity: 0.85 });
      b.box(0.4, 1.05, 0.5, 6.4, 0.22, 5.4, 0x67e8f9, { opacity: 0.8 }); // Glass-clear inner lagoon
      // Sweeping horseshoe chain of 4 lush palm-tufted emerald coral motu islets!
      const motus: [number, number, number, number][] = [
        [-3.1, -1.5, 3.2, 5.0], // Main western Mili islet
        [0.4, -3.2, 4.8, 2.1],  // Northern reef arc islet
        [3.6, -1.4, 2.3, 3.6],  // Eastern motu
        [-2.8, 2.6, 3.4, 2.1],  // Southern point islet
      ];
      for (const [mx, mz, sx, sz] of motus) {
        b.box(mx, 1.15, mz, sx, 0.65, sz, 0xfef3c7);
        b.box(mx, 1.8, mz, sx * 0.8, 0.48, sz * 0.8, 0x15803d);
      }
      // Iconic sloping historic concrete seaplane slipway ramp descending cleanly into Mili's aqua lagoon!
      b.box(-1.45, 1.72, -0.5, 1.55, 0.42, 2.4, 0xcbd5e1);
      b.box(-0.3, 1.48, -0.5, 1.35, 0.36, 2.25, 0xd6d3d1);
      b.box(0.82, 1.24, -0.5, 1.35, 0.3, 2.15, 0xe2e8f0);
      // Vintage moored island seaplane / pontoon float silhouette resting near the ramp!
      b.box(2.15, 1.32, 1.25, 1.8, 0.48, 0.68, 0xf8fafc); // Fuselage
      b.box(2.15, 1.8, 1.25, 0.72, 0.18, 2.65, 0xe2e8f0); // High wing
      b.box(2.15, 1.22, 0.72, 1.35, 0.22, 0.26, 0x94a3b8); // Left float pontoon
      b.box(2.15, 1.22, 1.78, 1.35, 0.22, 0.26, 0x94a3b8); // Right float pontoon
      // Palm tufts crowning the motu ring
      for (const [px, pz] of [[-3.5, -2.5], [-3.2, -0.2], [0.2, -3.3], [3.6, -1.6], [-3.1, 2.5]]) {
        b.box(px, 2.22, pz, 0.28, 2.45, 0.28, 0x78350f);
        b.box(px, 4.55, pz, 1.65, 0.52, 1.65, 0x22c55e);
      }
      return true;
    }

    case 'mh15maloelaptaroa': {
      // Calm turquoise Maloelap lagoon & powdery white coral beach of Taroa Island
      b.box(0, 0, 3.1, 11.2, 0.78, 3.0, 0x06b6d4);
      b.box(0, 0.76, 2.9, 10.8, 0.16, 2.3, 0x67e8f9, { opacity: 0.76 });
      b.box(0, 0, -1.0, 11.2, 1.05, 6.2, 0xfef3c7);
      b.box(0, 1.05, -1.4, 10.4, 0.34, 5.0, 0x15803d);
      // Four dramatic weathered iron arched hangar ribs forming a jungle-reclaimed vaulted cathedral!
      const rustIron = 0x7c2d12;
      const ironDark = 0x57534e;
      b.box(-1.3, 1.39, -1.35, 5.6, 0.36, 4.6, 0xa8a29e); // Cracked concrete hangar slab
      for (const rz of [-3.1, -1.9, -0.7, 0.5]) {
        // Left & right steel arch legs
        b.box(-3.7, 1.75, rz, 0.4, 3.0, 0.4, rustIron);
        b.box(1.1, 1.75, rz, 0.4, 3.0, 0.4, rustIron);
        // Stepped curving steel hangar vault ribs
        b.box(-3.0, 4.55, rz, 1.35, 0.48, 0.4, ironDark);
        b.box(0.4, 4.55, rz, 1.35, 0.48, 0.4, ironDark);
        b.box(-1.3, 5.1, rz, 2.6, 0.48, 0.4, rustIron);
      }
      // Longitudinal steel purlins & lush trailing coastal vines draping the iron ribs!
      b.box(-1.3, 5.34, -1.3, 0.28, 0.26, 4.0, ironDark);
      b.box(-3.45, 3.4, -1.5, 0.52, 2.1, 2.8, 0x22c55e);
      b.box(-0.9, 4.88, -2.5, 1.8, 0.72, 1.3, 0x16a34a);
      // Squat weathered concrete communications bunker at right
      b.box(3.45, 1.39, -1.65, 2.65, 1.65, 2.55, 0x78716c);
      b.box(3.45, 3.04, -1.65, 2.9, 0.38, 2.8, 0xa8a29e);
      b.box(3.45, 1.95, -0.35, 1.05, 0.58, 0.16, 0x1e293b);
      // Traditional wooden Marshallese sailing outrigger drawn up on Taroa's white coral sand!
      b.box(2.55, 1.08, 1.95, 2.95, 0.38, 0.68, 0x92400e);
      b.box(2.55, 1.08, 2.78, 2.15, 0.18, 0.24, 0xb45309);
      // Towering palms reclaiming Taroa Island
      for (const [px, pz] of [[-4.5, 0.8], [-4.3, -3.2], [1.9, -3.2], [4.4, 0.5]]) {
        b.box(px, 1.38, pz, 0.3, 3.45, 0.3, 0x78350f);
        b.box(px, 4.72, pz, 1.85, 0.54, 1.85, 0x22c55e);
      }
      return true;
    }

    case 'mh15peacepark': {
      // Bright turquoise western Majuro Lagoon edge & manicured emerald Peace Park lawn
      b.box(0, 0, -3.3, 11.2, 0.82, 2.8, 0x0284c7);
      b.box(0, 0.8, -3.2, 10.8, 0.16, 2.2, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0, 0.9, 11.2, 1.05, 6.4, 0x16a34a);
      b.box(0, 1.05, 0.9, 9.8, 0.42, 5.2, 0xf1f5f9); // Crisp white coral stone promenade
      // Twin soaring white-marble curved memorial peace arches framing dark granite cenotaph on left-center!
      const mx = -2.1;
      const mz = 0.2;
      b.box(mx, 1.47, mz, 4.1, 0.62, 3.5, 0xd6d3d1);
      // Left & right soaring curved white-marble arch wings
      b.box(mx - 1.4, 2.09, mz, 0.78, 4.0, 0.98, 0xf8fafc);
      b.box(mx + 1.4, 2.09, mz, 0.78, 4.0, 0.98, 0xf8fafc);
      b.box(mx - 0.98, 6.09, mz, 0.78, 1.25, 0.92, 0xffffff);
      b.box(mx + 0.98, 6.09, mz, 0.78, 1.25, 0.92, 0xffffff);
      b.box(mx, 7.12, mz, 2.4, 0.72, 0.88, 0xffffff); // Crown arch keystone
      // Dark polished granite peace cenotaph & golden eternal flame accent inside the arch!
      b.box(mx, 2.09, mz, 1.4, 1.5, 0.88, 0x334155);
      b.box(mx, 3.59, mz, 0.48, 0.62, 0.48, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      // Monumental woven-wood Marshallese Rebbelib wave-navigation stick-chart sculpture on right!
      const sx = 2.65;
      const sz = 0.45;
      b.box(sx, 1.47, sz, 3.5, 0.65, 3.1, 0xcbd5e1); // Sculptural plinth
      const wood = 0x92400e;
      const cane = 0xd97706;
      // Outer diamond/square coconut-rib frame
      b.box(sx - 1.25, 2.12, sz, 0.22, 3.65, 0.22, wood);
      b.box(sx + 1.25, 2.12, sz, 0.22, 3.65, 0.22, wood);
      b.box(sx, 2.12, sz, 2.7, 0.22, 0.22, wood);
      b.box(sx, 5.6, sz, 2.7, 0.22, 0.22, wood);
      // Sweeping internal wave-swell refraction ribs!
      b.box(sx, 3.88, sz, 2.55, 0.16, 0.16, cane);
      b.box(sx, 2.12, sz, 0.16, 3.55, 0.16, cane);
      b.box(sx - 0.62, 3.0, sz, 1.05, 0.16, 0.16, cane);
      b.box(sx + 0.62, 4.72, sz, 1.05, 0.16, 0.16, cane);
      // Glowing snow-white cowrie-shell atoll island markers pinned at lattice intersections!
      for (const [cx, cy] of [[0, 3.88], [-0.88, 3.0], [0.88, 4.72], [-0.88, 4.72], [0.88, 3.0]]) {
        b.box(sx + cx, cy - 0.14, sz + 0.14, 0.38, 0.38, 0.28, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.45 });
      }
      // Pandanus coastal palms framing the Peace Park shoreline
      for (const [px, pz] of [[-4.5, -1.5], [4.5, -1.5], [-4.5, 2.7], [4.5, 2.7]]) {
        b.box(px, 1.45, pz, 0.28, 2.9, 0.28, 0x78350f);
        b.box(px, 4.25, pz, 1.7, 0.52, 1.7, 0x22c55e);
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
