import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 13 Batch 4 — St. Vincent & Grenadines (+8), São Tomé & Príncipe (+8), Djibouti (+8), Micronesia (+8) = 32 models
export function buildDeepStep13AfPacificVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇻🇨 ST. VINCENT AND THE GRENADINES (+8)
    // ==========================================
    case 'vc13fortcharlotte': {
      // Turquoise Kingstown Bay below & steep emerald volcanic bluff
      b.box(0, 0, 3.3, 10.6, 0.35, 3.0, 0x0284c7);
      b.box(0, 0.35, 2.9, 10.2, 0.12, 2.2, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -1.0, 10.6, 1.4, 6.2, 0x15803d);
      b.box(0, 1.4, -1.2, 9.2, 1.35, 5.4, 0x166534);
      b.box(0, 2.75, -1.3, 8.2, 0.75, 4.6, 0x44403c); // Cliff-crest basalt plinth
      // 1806 volcanic-stone bastions & crenelated parapet walls
      const stone = 0x57534e;
      const stoneLight = 0x78716c;
      b.box(0, 3.5, 0.75, 7.6, 1.15, 0.65, stone);
      b.box(-3.6, 3.5, -1.3, 0.65, 1.15, 4.2, stone);
      b.box(3.6, 3.5, -1.3, 0.65, 1.15, 4.2, stone);
      b.box(0, 3.5, -3.2, 7.6, 1.15, 0.65, stoneLight);
      // Crenelations along front harbor wall
      for (const mx of [-3.2, -2.0, -0.8, 0.4, 1.6, 2.8]) {
        b.box(mx, 4.65, 0.75, 0.65, 0.42, 0.68, stoneLight);
      }
      // Three historic iron cannons aiming out over Kingstown Bay
      for (const cx of [-2.4, 0.0, 2.4]) {
        b.box(cx, 3.85, 0.25, 0.52, 0.38, 0.65, 0x78350f); // Wooden gun carriage
        b.box(cx, 4.2, 0.75, 0.28, 0.28, 1.25, 0x1c1917); // Iron barrel
      }
      // Terracotta-roofed stone officers' barracks (Garifuna mural hall)
      b.box(0.5, 3.5, -1.75, 4.8, 1.75, 2.1, 0xd6d3d1);
      b.box(0.5, 5.25, -1.75, 5.2, 0.42, 2.45, 0xb91c1c);
      b.box(0.5, 5.67, -1.75, 4.1, 0.38, 1.75, 0x991b1b);
      b.box(0.5, 6.05, -1.75, 2.8, 0.28, 1.0, 0x7f1d1d);
      for (const wx of [-0.9, 0.5, 1.9]) {
        b.box(wx, 4.05, -0.68, 0.52, 0.75, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Corner watchtower & Vincentian flagpole
      b.box(-2.8, 3.5, -2.3, 1.35, 2.5, 1.35, stoneLight);
      b.box(-2.8, 6.0, -2.3, 1.55, 0.35, 1.55, 0xb91c1c);
      b.box(-2.8, 6.35, -2.3, 0.16, 1.85, 0.16, 0xe2e8f0);
      b.box(-2.25, 7.65, -2.3, 0.95, 0.55, 0.12, 0x16a34a);
      b.box(-2.45, 7.65, -2.28, 0.38, 0.55, 0.14, 0xfacc15);
      return true;
    }

    case 'vc13stmaryscathedral': {
      // Kingstown cobblestone cathedral courtyard
      b.box(0, 0, 0, 10.6, 0.42, 9.6, 0xd6d3d1);
      b.box(0, 0.42, 0, 9.4, 0.25, 8.2, 0xe7e5e4);
      const basalt = 0x292524;
      const coral = 0xfef3c7;
      const slate = 0x44403c;
      // Main dark volcanic-stone sanctuary nave with pale coral quoining
      b.box(0, 0.67, -0.6, 5.2, 3.3, 5.6, basalt);
      b.box(0, 3.97, -0.6, 4.6, 0.65, 5.2, slate);
      b.box(0, 4.62, -0.6, 3.2, 0.55, 4.8, 0x57534e);
      b.box(0, 5.17, -0.6, 1.6, 0.45, 4.5, coral);
      // Iconic Flemish-Gothic central belfry tower (dark stone banded with pale coral)
      b.box(0, 0.67, 2.35, 2.4, 1.6, 2.1, basalt);
      b.box(0, 2.27, 2.35, 2.5, 0.32, 2.2, coral);
      b.box(0, 2.59, 2.35, 2.1, 1.8, 1.9, basalt);
      b.box(0, 4.39, 2.35, 2.25, 0.32, 2.0, coral);
      b.box(0, 4.71, 2.35, 1.75, 1.65, 1.65, slate);
      b.box(0, 6.36, 2.35, 1.9, 0.3, 1.8, coral);
      // Four corner Gothic pinnacles & soaring central spire
      for (const [px, pz] of [
        [-0.75, 1.65],
        [0.75, 1.65],
        [-0.75, 3.05],
        [0.75, 3.05],
      ]) {
        b.box(px, 6.66, pz, 0.32, 0.95, 0.32, coral);
      }
      b.box(0, 6.66, 2.35, 1.1, 1.1, 1.1, basalt);
      b.box(0, 7.76, 2.35, 0.62, 0.95, 0.62, coral);
      b.box(0, 8.71, 2.35, 0.16, 0.65, 0.16, 0xfacc15);
      // Glowing arched entry portal & stained-glass rose window
      b.box(0, 0.9, 3.45, 0.95, 1.25, 0.16, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 3.1, 3.35, 0.85, 0.85, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.65 });
      // Eclectic Moorish domed side turret (left) & arched Romanesque cloister wing (right)
      b.box(-3.35, 0.67, 0.4, 1.65, 2.8, 2.4, basalt);
      b.box(-3.35, 3.47, 0.4, 1.8, 0.32, 2.5, coral);
      b.box(-3.35, 3.79, 0.4, 1.25, 0.95, 1.25, coral);
      b.box(-3.35, 4.74, 0.4, 0.72, 0.55, 0.72, 0xf59e0b);
      b.box(3.35, 0.67, 0.2, 1.7, 2.1, 3.8, coral);
      for (const az of [-0.9, 0.2, 1.3]) {
        b.box(4.22, 1.15, az, 0.16, 1.15, 0.62, 0x1c1917);
      }
      b.box(3.35, 2.77, 0.2, 1.85, 0.35, 4.0, basalt);
      // Courtyard royal palms
      for (const [px, pz] of [
        [-4.1, 3.6],
        [4.1, 3.6],
      ]) {
        b.box(px, 0.42, pz, 0.26, 2.2, 0.26, 0x78350f);
        b.box(px, 2.55, pz, 1.4, 0.48, 1.4, 0x15803d);
      }
      return true;
    }

    case 'vc13saltwhistlebay': {
      // Twin-ocean sea base: glassy turquoise Caribbean lagoon (front-left) + deep Atlantic (back-right)
      b.box(-1.8, 0, 1.4, 7.8, 0.95, 7.0, 0x06b6d4);
      b.box(2.9, 0, -1.8, 5.8, 0.95, 6.4, 0x0369a1);
      b.box(3.2, 0.95, -2.5, 4.4, 0.16, 0.85, 0xe0f2fe, { opacity: 0.85 }); // Atlantic surf crest
      b.box(3.6, 0.95, -1.1, 3.6, 0.14, 0.65, 0xf0f9ff, { opacity: 0.8 });
      // Iconic semicircular powdery white sand isthmus curving around Saltwhistle Bay
      const sand = 0xfef3c7;
      const sandWarm = 0xfde68a;
      b.box(-3.6, 0.95, -2.2, 3.8, 0.72, 3.8, sand);
      b.box(-1.2, 0.95, -2.4, 3.0, 0.68, 2.6, sandWarm);
      b.box(0.8, 0.95, -1.3, 2.6, 0.64, 2.8, sand);
      b.box(1.5, 0.95, 0.9, 2.5, 0.62, 3.0, sandWarm);
      b.box(0.4, 0.95, 2.8, 3.2, 0.58, 2.3, sand);
      // Lush emerald Mayreau headland hillside rising behind the northern spit
      b.box(-3.9, 1.67, -2.8, 3.8, 2.05, 3.5, 0x15803d);
      b.box(-4.1, 3.72, -3.0, 2.7, 1.45, 2.4, 0x16a34a);
      b.box(-4.2, 5.17, -3.0, 1.25, 0.75, 1.25, 0xd6d3d1); // Old Wall stone hilltop church
      b.box(-4.2, 5.92, -3.0, 1.35, 0.32, 1.35, 0xb91c1c);
      // Southern green headland anchoring the far end of the horseshoe bay
      b.box(0.5, 1.53, 3.6, 3.2, 1.45, 2.0, 0x15803d);
      b.box(0.7, 2.98, 3.8, 1.9, 0.85, 1.3, 0x16a34a);
      // Grove of leaning coconut palms along the slender twin-sea isthmus
      for (const [px, pz, h] of [
        [-1.3, -2.2, 2.1],
        [0.4, -1.5, 2.3],
        [1.4, -0.1, 1.9],
        [1.6, 1.5, 2.2],
        [0.5, 2.9, 1.8],
      ]) {
        b.box(px, 1.55, pz, 0.26, h * 0.55, 0.26, 0x78350f);
        b.box(px - 0.15, 1.55 + h * 0.55, pz + 0.12, 0.22, h * 0.45, 0.22, 0x92400e);
        b.box(px - 0.25, 1.55 + h, pz + 0.2, 1.45, 0.46, 1.45, 0x16a34a);
      }
      // Two graceful cruising sailboats anchored inside the glassy horseshoe bay
      b.box(-2.2, 0.98, 1.6, 2.1, 0.42, 0.78, 0xf8fafc);
      b.box(-2.2, 1.4, 1.6, 0.9, 0.3, 0.58, 0x0284c7);
      b.box(-2.1, 1.4, 1.6, 0.12, 2.8, 0.12, 0xd6d3d1);
      b.box(-2.55, 1.78, 1.6, 1.0, 1.85, 0.1, 0xf8fafc);
      b.box(-1.65, 1.88, 1.6, 0.75, 1.5, 0.1, 0xfef3c7);
      b.box(-3.6, 0.98, 3.2, 1.5, 0.34, 0.62, 0xf8fafc);
      b.box(-3.6, 1.32, 3.2, 0.1, 2.0, 0.1, 0xd6d3d1);
      b.box(-3.3, 1.6, 3.2, 0.72, 1.25, 0.1, 0x38bdf8);
      return true;
    }

    case 'vc13happyisland': {
      // Luminous shallow Clifton Harbour turquoise reef
      b.box(0, 0, 0, 11.0, 0.68, 9.8, 0x06b6d4);
      b.box(0, 0.68, 0.6, 9.8, 0.16, 7.8, 0x22d3ee, { opacity: 0.72 });
      // Dramatic jagged Union Island Mount Taboi skyline silhouette along far back edge
      b.box(-3.3, 0.68, -3.6, 3.8, 2.45, 2.2, 0x166534);
      b.box(-3.4, 3.13, -3.7, 2.2, 1.65, 1.5, 0x15803d);
      b.box(-3.5, 4.78, -3.7, 1.0, 1.05, 0.95, 0x44403c);
      b.box(0.4, 0.68, -3.8, 3.4, 1.65, 1.9, 0x15803d);
      b.box(3.4, 0.68, -3.7, 3.4, 2.05, 2.0, 0x166534);
      b.box(3.5, 2.73, -3.8, 1.8, 1.25, 1.3, 0x16a34a);
      // Handcrafted Happy Island base built from thousands of pink queen conch shells!
      b.box(0, 0.68, 0.4, 5.8, 0.75, 4.9, 0xfda4af); // Blush-pink conch shell mound
      b.box(0, 1.43, 0.4, 4.9, 0.38, 4.1, 0xfecdd3); // Pale conch-shell terrace
      for (const [cx, cz] of [
        [-2.5, 2.0],
        [2.5, 2.0],
        [-2.6, -0.8],
        [2.6, -0.8],
        [0.0, 2.65],
      ]) {
        b.box(cx, 0.78, cz, 0.85, 0.62, 0.78, 0xf43f5e); // Clustered bright pink conch shells
      }
      // Colorful tropical thatched reef bar pavilion
      b.box(-1.5, 1.81, -0.5, 0.3, 1.95, 0.3, 0xfacc15); // Yellow post
      b.box(1.5, 1.81, -0.5, 0.3, 1.95, 0.3, 0x22c55e); // Green post
      b.box(-1.5, 1.81, 1.3, 0.3, 1.95, 0.3, 0x3b82f6); // Blue post
      b.box(1.5, 1.81, 1.3, 0.3, 1.95, 0.3, 0xf43f5e); // Coral post
      b.box(0, 1.81, 0.4, 2.45, 0.96, 1.45, 0x92400e); // Timber reef bar counter
      b.box(0, 2.77, 0.4, 2.65, 0.18, 1.65, 0xfef3c7);
      // Layered golden palm-thatch roof
      b.box(0, 3.65, 0.4, 4.1, 0.62, 3.1, 0xa16207);
      b.box(0, 4.27, 0.4, 3.2, 0.56, 2.35, 0xca8a04);
      b.box(0, 4.83, 0.4, 2.0, 0.48, 1.45, 0x854d0e);
      b.box(0, 5.31, 0.4, 0.95, 0.38, 0.72, 0xfacc15);
      // Wooden dinghy jetty & bobbing skiff
      b.box(0, 1.05, 3.4, 1.2, 0.24, 2.0, 0x78350f);
      b.box(-1.9, 0.74, 3.5, 1.5, 0.36, 0.68, 0xf8fafc);
      // Vibrant curved kitesurfer sail skimming across Clifton Harbour!
      b.box(3.9, 0.78, 2.5, 0.7, 0.14, 0.3, 0xfacc15);
      b.box(3.9, 0.92, 2.5, 0.24, 0.68, 0.24, 0x1e293b);
      b.box(4.2, 3.45, 2.1, 1.45, 0.72, 0.32, 0xec4899, { emissive: 0xdb2777, emissiveIntensity: 0.3 });
      return true;
    }

    case 'vc13fortduvernette': {
      // Sparkling cobalt Young Island Channel with foaming white ring around rock base
      b.box(0, 0, 0, 10.6, 0.4, 9.6, 0x0369a1);
      b.box(0, 0.4, 0, 7.2, 0.14, 6.4, 0xe0f2fe, { opacity: 0.8 });
      // Dramatic 60 m sheer basalt sugarloaf sea stack tapering steeply skyward
      const darkRock = 0x292524;
      const basalt = 0x44403c;
      const moss = 0x15803d;
      b.box(0, 0.4, 0, 5.8, 1.2, 5.2, darkRock);
      b.box(0, 1.6, -0.1, 5.1, 1.25, 4.6, basalt);
      b.box(-2.2, 1.6, 0.6, 1.2, 0.9, 1.8, moss);
      b.box(2.1, 1.9, -0.8, 1.1, 0.85, 1.6, moss);
      b.box(0, 2.85, -0.15, 4.4, 1.25, 4.0, darkRock);
      b.box(0, 4.1, -0.2, 3.8, 1.2, 3.4, basalt);
      b.box(0, 5.3, -0.2, 3.3, 0.95, 3.0, 0x57534e);
      // Iconic 255 carved stone zig-zag stairs ascending the front volcanic face
      b.box(-1.5, 0.75, 2.55, 0.95, 0.45, 0.55, 0xd6d3d1);
      b.box(-0.6, 1.35, 2.35, 1.25, 0.4, 0.5, 0xa8a29e);
      b.box(0.6, 2.05, 2.15, 1.35, 0.4, 0.48, 0xd6d3d1);
      b.box(1.3, 2.8, 1.95, 1.0, 0.4, 0.48, 0xa8a29e);
      b.box(0.4, 3.55, 1.75, 1.3, 0.4, 0.45, 0xd6d3d1);
      b.box(-0.7, 4.3, 1.6, 1.25, 0.4, 0.45, 0xa8a29e);
      b.box(-0.1, 5.1, 1.45, 1.05, 0.4, 0.42, 0xd6d3d1);
      // 1800 weathered red-brick summit battery, powder magazine & bronze cannons
      b.box(0, 6.25, -0.2, 3.2, 0.72, 2.9, 0x9a3412); // Brick parapet wall
      b.box(-0.55, 6.97, -0.55, 1.45, 0.95, 1.35, 0xb45309); // Brick powder magazine
      b.box(-0.55, 7.92, -0.55, 1.6, 0.28, 1.5, 0x7c2d12);
      // Pair of George III summit cannons & signal mast
      b.box(0.85, 6.97, 0.75, 0.26, 0.26, 1.05, 0x1c1917);
      b.box(-1.1, 6.97, 0.75, 0.26, 0.26, 1.05, 0x1c1917);
      b.box(1.0, 6.97, -0.6, 0.14, 1.95, 0.14, 0xe2e8f0);
      b.box(1.45, 8.35, -0.6, 0.78, 0.45, 0.1, 0xfacc15);
      return true;
    }

    case 'vc13canouanbay': {
      // Multi-layered turquoise barrier reef lagoon & foaming outer Atlantic crest
      b.box(0, 0, 0, 11.4, 0.68, 9.8, 0x06b6d4);
      b.box(3.8, 0.68, 0, 3.5, 0.18, 9.4, 0x0284c7, { opacity: 0.75 });
      b.box(4.6, 0.76, 0, 0.9, 0.28, 8.8, 0xf0f9ff, { opacity: 0.9 }); // Offshore coral barrier reef surf
      // Sweeping ivory white-sand crescent of Carenage Bay
      b.box(-1.8, 0.68, 0, 4.6, 0.55, 8.6, 0xfef3c7);
      b.box(-0.4, 0.68, 2.8, 2.6, 0.45, 2.6, 0xfde68a);
      b.box(-0.5, 0.68, -2.8, 2.4, 0.45, 2.6, 0xfde68a);
      // Lush emerald terraced ridge of Mount Royal rising on the left
      b.box(-3.6, 1.23, -0.3, 3.8, 1.85, 7.8, 0x15803d);
      b.box(-4.0, 3.08, -0.6, 3.0, 1.55, 6.0, 0x16a34a);
      b.box(-4.3, 4.63, -0.9, 2.1, 1.2, 3.8, 0x22c55e);
      b.box(-4.4, 5.83, -1.0, 1.2, 0.72, 1.9, 0x15803d);
      // Charming Charlestown stone chapel tucked on the green slope
      b.box(-2.4, 3.08, 2.3, 1.25, 1.05, 1.55, 0xe7e5e4);
      b.box(-2.4, 4.13, 2.3, 1.35, 0.42, 1.65, 0xb91c1c);
      // Timber jetty extending into glowing aquamarine Carenage lagoon
      b.box(0.8, 0.95, 0.2, 2.9, 0.22, 0.92, 0x92400e);
      // Sleek white twin-hull Grenadine sailing catamaran anchored in the lagoon
      b.box(2.5, 0.74, 2.1, 1.95, 0.34, 0.38, 0xf8fafc);
      b.box(2.5, 0.74, 2.9, 1.95, 0.34, 0.38, 0xf8fafc);
      b.box(2.5, 0.98, 2.5, 1.35, 0.3, 1.0, 0xe2e8f0);
      b.box(2.5, 1.28, 2.5, 0.12, 2.55, 0.12, 0x94a3b8);
      b.box(2.15, 1.58, 2.5, 0.92, 1.8, 0.1, 0xf8fafc);
      // Shoreline palms
      for (const [px, pz] of [
        [-1.3, -2.5],
        [-1.1, -0.9],
        [-1.2, 1.6],
        [-0.9, 3.3],
      ]) {
        b.box(px, 1.23, pz, 0.26, 1.75, 0.26, 0x78350f);
        b.box(px, 2.9, pz, 1.3, 0.48, 1.3, 0x16a34a);
      }
      return true;
    }

    case 'vc13oldheggturtle': {
      // Sunlit Park Bay golden shore & sparkling Atlantic surf on Bequia
      b.box(0, 0, 2.9, 10.8, 0.65, 3.9, 0x0284c7);
      b.box(0, 0.65, 2.3, 10.4, 0.18, 1.5, 0xe0f2fe, { opacity: 0.85 });
      b.box(0, 0, -1.6, 10.8, 0.98, 6.0, 0xfde68a); // Golden Park Bay beach
      b.box(0, 0.98, -3.5, 10.6, 1.35, 2.2, 0x15803d); // Lush coastal sea-grape hillside
      b.box(0, 2.33, -4.0, 8.8, 0.95, 1.2, 0x166534);
      // Breezy coastal hatchery timber pavilion
      b.box(0, 0.98, -2.0, 5.8, 0.42, 3.0, 0x92400e);
      for (const [px, pz] of [
        [-2.5, -3.2],
        [2.5, -3.2],
        [-2.5, -0.8],
        [2.5, -0.8],
      ]) {
        b.box(px, 1.4, pz, 0.3, 2.15, 0.3, 0x78350f);
      }
      b.box(0, 3.55, -2.0, 6.4, 0.52, 3.5, 0x0284c7); // Bright ocean-blue sloped metal roof
      b.box(0, 4.07, -2.0, 4.9, 0.44, 2.4, 0x0369a1);
      b.box(0, 1.95, -2.9, 3.9, 1.15, 0.28, 0xfef3c7); // Conservation info mural wall
      // Three raised stone-and-concrete seawater nursery tanks for hawksbill hatchlings!
      for (const tx of [-3.1, 0.0, 3.1]) {
        b.box(tx, 0.98, 0.55, 2.45, 0.95, 2.0, 0xe7e5e4);
        b.box(tx, 1.65, 0.55, 2.0, 0.34, 1.55, 0x06b6d4); // Crystal seawater basin
        // Cute voxel hawksbill sea turtles swimming inside each nursery tank
        b.box(tx - 0.3, 1.92, 0.42, 0.58, 0.22, 0.45, 0x92400e); // Amber-brown patterned shell
        b.box(tx + 0.05, 1.92, 0.42, 0.22, 0.18, 0.18, 0x65a30d); // Head
        b.box(tx + 0.38, 1.92, 0.72, 0.45, 0.2, 0.36, 0x78350f); // Second juvenile turtle
      }
      // Swaying Park Bay palms flanking the sanctuary
      for (const [px, pz] of [
        [-4.5, -2.5],
        [4.5, -2.5],
        [4.6, 0.6],
      ]) {
        b.box(px, 0.98, pz, 0.28, 2.45, 0.28, 0x78350f);
        b.box(px, 3.35, pz, 1.55, 0.54, 1.55, 0x16a34a);
      }
      return true;
    }

    case 'vc13vermonttrail': {
      // Lush emerald Buccament Valley interior rainforest slope
      b.box(0, 0, 0, 10.6, 0.55, 9.8, 0x14532d);
      b.box(0, 0.55, -1.6, 9.8, 0.95, 6.2, 0x166534);
      b.box(0, 1.5, -2.8, 8.8, 1.05, 3.8, 0x15803d);
      // Winding earthen & timber boardwalk nature trail
      b.box(-1.8, 0.55, 3.2, 1.6, 0.18, 2.8, 0x92400e);
      b.box(-0.6, 0.72, 1.5, 1.8, 0.18, 1.8, 0xa16207);
      // Towering elevated timber canopy lookout deck!
      const wood = 0x78350f;
      const deck = 0xb45309;
      for (const [px, pz] of [
        [-1.3, -0.8],
        [1.3, -0.8],
        [-1.3, 1.4],
        [1.3, 1.4],
      ]) {
        b.box(px, 0.55, pz, 0.32, 4.4, 0.32, wood);
      }
      // Mid-level landing & upper observation platform with rustic timber railings
      b.box(0, 2.6, 0.3, 2.9, 0.24, 2.5, deck);
      b.box(0, 4.95, 0.3, 3.4, 0.28, 2.9, deck);
      b.box(0, 5.23, 1.65, 3.4, 0.72, 0.18, wood);
      b.box(0, 5.23, -1.05, 3.4, 0.72, 0.18, wood);
      b.box(-1.6, 5.23, 0.3, 0.18, 0.72, 2.7, wood);
      b.box(1.6, 5.23, 0.3, 0.18, 0.72, 2.7, wood);
      // Sheltered forest shingle canopy roof over lookout
      b.box(0, 6.65, 0.3, 3.6, 0.35, 3.1, 0x166534);
      b.box(0, 7.0, 0.3, 2.4, 0.32, 2.0, 0x15803d);
      for (const [px, pz] of [
        [-1.4, -0.85],
        [1.4, -0.85],
        [-1.4, 1.45],
        [1.4, 1.45],
      ]) {
        b.box(px, 5.23, pz, 0.2, 1.45, 0.2, wood);
      }
      // Giant buttressed gommier rainforest trees flanking the valley
      for (const [tx, tz, th] of [
        [-3.9, -1.6, 4.8],
        [3.8, -1.9, 5.2],
        [-3.6, 2.2, 3.8],
        [3.7, 2.0, 4.1],
      ]) {
        b.box(tx, 0.55, tz, 0.72, th, 0.72, 0x57534e);
        b.box(tx, 0.55 + th, tz, 2.45, 1.15, 2.35, 0x16a34a);
        b.box(tx, 1.7 + th, tz, 1.55, 0.72, 1.55, 0x22c55e);
      }
      // Iconic vivid golden-emerald-cobalt St. Vincent Parrots (Amazona guildingii) gliding above canopy!
      for (const [bx, by, bz] of [
        [-2.3, 6.9, -1.8],
        [2.6, 7.4, -1.2],
      ]) {
        b.box(bx, by, bz, 0.45, 0.32, 0.65, 0x16a34a); // Emerald body
        b.box(bx, by + 0.15, bz + 0.32, 0.3, 0.28, 0.28, 0xfacc15); // Golden head
        b.box(bx - 0.55, by + 0.12, bz, 0.68, 0.14, 0.45, 0x0284c7); // Cobalt-turquoise left wing
        b.box(bx + 0.55, by + 0.12, bz, 0.68, 0.14, 0.45, 0x0284c7); // Cobalt-turquoise right wing
      }
      return true;
    }

    // ==========================================
    // 🇸🇹 SÃO TOMÉ AND PRÍNCIPE (+8)
    // ==========================================
    case 'st13lagoaazul': {
      // Luminous electric-sapphire & turquoise Lagoa Azul snorkeling cove
      b.box(0, 0, 1.0, 11.2, 0.72, 7.8, 0x0284c7);
      b.box(0.4, 0.72, 1.6, 8.8, 0.18, 5.6, 0x06b6d4, { opacity: 0.78 });
      // Sun-baked ochre & dark basalt northern savanna headlands embracing the bay
      b.box(-3.6, 0.72, -1.9, 4.3, 1.95, 5.2, 0x78716c);
      b.box(-3.8, 2.67, -2.3, 3.5, 1.45, 4.0, 0x65a30d); // Dry savanna grass ridge
      b.box(3.4, 0.72, -2.1, 4.4, 1.65, 4.8, 0x57534e);
      b.box(3.6, 2.37, -2.3, 3.6, 1.15, 3.8, 0x84cc16);
      b.box(0, 0.72, -3.5, 4.6, 1.15, 2.4, 0xd6d3d1); // Rocky horseshoe cove backshore
      // Crisp white Lagoa Azul coastal lighthouse crowning the left headland
      b.box(-3.8, 4.12, -2.4, 1.55, 0.68, 1.55, 0xe2e8f0);
      b.box(-3.8, 4.8, -2.4, 1.15, 2.55, 1.15, 0xf8fafc);
      b.box(-3.8, 7.35, -2.4, 1.35, 0.3, 1.35, 0xdc2626);
      b.box(-3.8, 7.65, -2.4, 0.9, 0.8, 0.9, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.85 });
      b.box(-3.8, 8.45, -2.4, 1.0, 0.48, 1.0, 0xb91c1c);
      // Monumental sculpted African baobab trees on the dry northern headland!
      for (const [bx, by, bz, bh] of [
        [3.2, 3.52, -2.3, 2.35],
        [4.5, 3.52, -1.1, 1.9],
      ]) {
        b.box(bx, by, bz, 1.15, bh, 1.15, 0x78350f); // Massive bottle-shaped baobab trunk
        b.box(bx - 0.78, by + bh, bz, 1.0, 0.44, 0.44, 0x92400e); // Spreading limbs
        b.box(bx + 0.78, by + bh, bz, 1.0, 0.44, 0.44, 0x92400e);
        b.box(bx, by + bh + 0.35, bz, 2.75, 0.85, 2.35, 0x4d7c0f); // Wide umbrella baobab crown
        b.box(bx, by + bh + 1.2, bz, 1.7, 0.52, 1.5, 0x65a30d);
      }
      // Small colorful São Toméan dugout fishing pirogue floating on the sapphire bay
      b.box(0.5, 0.78, 2.2, 2.2, 0.36, 0.62, 0xfacc15);
      b.box(0.5, 0.88, 2.2, 1.6, 0.26, 0.44, 0x16a34a);
      return true;
    }

    case 'st13saonicolau': {
      // Misty Mé-Zóchi coffee-highland gorge & emerald plunge pool
      b.box(0, 0, 1.5, 10.6, 0.4, 6.2, 0x0d9488);
      b.box(0, 0.4, 1.4, 7.4, 0.16, 4.6, 0x2dd4bf, { opacity: 0.72 });
      // Towering dark fern-draped basalt amphitheater cliff behind
      const cliff = 0x292524;
      const cliffMid = 0x44403c;
      b.box(0, 0, -2.8, 10.6, 6.8, 3.4, cliff);
      b.box(-3.8, 0.4, -0.6, 2.8, 5.4, 4.2, cliffMid);
      b.box(3.8, 0.4, -0.6, 2.8, 5.4, 4.2, cliffMid);
      // Lush highland moss, ferns & wild shade-coffee canopy crowning the cliffs
      b.box(0, 6.8, -2.8, 10.4, 0.75, 3.2, 0x15803d);
      b.box(-3.8, 5.8, -0.6, 2.9, 0.75, 4.0, 0x16a34a);
      b.box(3.8, 5.8, -0.6, 2.9, 0.75, 4.0, 0x16a34a);
      // 30 m twin silver-white waterfall cascades pouring down the dark cliff!
      b.box(-1.05, 0.45, -0.95, 1.35, 6.45, 0.48, 0xe0f2fe, { opacity: 0.9 });
      b.box(1.15, 0.45, -0.95, 1.1, 6.45, 0.48, 0xf0f9ff, { opacity: 0.9 });
      b.box(-1.05, 0.55, -0.7, 0.72, 6.3, 0.25, 0x38bdf8, { opacity: 0.75 });
      b.box(1.15, 0.55, -0.7, 0.58, 6.3, 0.25, 0x38bdf8, { opacity: 0.75 });
      // Foaming mist cloud at the waterfall base
      b.box(0.05, 0.45, -0.35, 4.2, 0.65, 1.55, 0xf8fafc, { opacity: 0.86 });
      // Picturesque mossy stone-arch viewing footbridge spanning the foreground stream
      b.box(-3.4, 0.4, 2.6, 2.0, 1.65, 1.45, 0x78716c);
      b.box(3.4, 0.4, 2.6, 2.0, 1.65, 1.45, 0x78716c);
      b.box(0, 1.85, 2.6, 5.6, 0.48, 1.35, 0xa8a29e);
      b.box(0, 2.33, 3.2, 6.2, 0.45, 0.22, 0x57534e); // Stone bridge parapet
      b.box(0, 2.33, 2.0, 6.2, 0.45, 0.22, 0x57534e);
      b.box(-1.8, 2.3, 3.22, 0.9, 0.22, 0.26, 0x22c55e); // Moss patches
      // Tropical red-and-gold wild highland blooms
      for (const [fx, fz] of [
        [-3.2, 1.4],
        [3.1, 1.5],
      ]) {
        b.box(fx, 0.75, fz, 0.52, 0.52, 0.52, 0xf43f5e);
      }
      return true;
    }

    case 'st13cathedral': {
      // Praça da Independência paved square in São Tomé City
      b.box(0, 0, 0, 10.6, 0.42, 9.6, 0xd6d3d1);
      b.box(0, 0.42, 0.5, 8.8, 0.22, 7.6, 0xe7e5e4);
      const skyBlue = 0x7dd3fc;
      const blueTrim = 0x38bdf8;
      const white = 0xf8fafc;
      const terracotta = 0xc2410c;
      // Main cathedral nave extending behind the facade
      b.box(0, 0.64, -1.4, 5.4, 3.3, 4.6, skyBlue);
      b.box(0, 3.94, -1.4, 5.6, 0.55, 4.8, terracotta);
      b.box(0, 4.49, -1.4, 3.8, 0.5, 4.5, 0x9a3412);
      // Iconic pastel sky-blue & ivory twin-tower Portuguese colonial facade
      b.box(0, 0.64, 1.35, 3.6, 3.8, 1.15, skyBlue);
      b.box(0, 4.44, 1.35, 3.75, 0.32, 1.25, white);
      b.box(0, 4.76, 1.35, 2.6, 0.68, 1.1, skyBlue); // Central triangular pediment gable
      b.box(0, 5.44, 1.35, 1.45, 0.55, 1.05, white);
      b.box(0, 5.99, 1.35, 0.16, 0.72, 0.16, 0xfacc15); // Golden cross
      // Cobalt azulejo central rose window & grand arched timber doorway
      b.box(0, 1.05, 1.98, 1.15, 1.55, 0.18, 0x78350f);
      b.box(0, 2.75, 1.98, 0.95, 0.95, 0.18, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.5 });
      // Twin symmetrical sky-blue & white bell towers with red pyramidal spires
      for (const sx of [-2.45, 2.45]) {
        b.box(sx, 0.64, 1.35, 1.55, 4.95, 1.55, skyBlue);
        b.box(sx, 2.6, 1.35, 1.68, 0.26, 1.68, white);
        b.box(sx, 4.45, 1.35, 1.68, 0.26, 1.68, white);
        b.box(sx, 5.59, 1.35, 1.45, 1.25, 1.45, white); // Belfry lantern tier
        b.box(sx, 5.85, 2.1, 0.55, 0.75, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
        b.box(sx, 6.84, 1.35, 1.35, 0.55, 1.35, terracotta);
        b.box(sx, 7.39, 1.35, 0.78, 0.62, 0.78, blueTrim);
        b.box(sx, 8.01, 1.35, 0.14, 0.55, 0.14, 0xfacc15);
      }
      // Square palms flanking Praça da Independência
      for (const [px, pz] of [
        [-4.1, 3.6],
        [4.1, 3.6],
      ]) {
        b.box(px, 0.42, pz, 0.26, 2.25, 0.26, 0x78350f);
        b.box(px, 2.6, pz, 1.35, 0.48, 1.35, 0x16a34a);
      }
      return true;
    }

    case 'st13santoantonio': {
      // Emerald Papagaio River flowing out to Santo António Bay on Príncipe
      b.box(0, 0, 0.6, 11.0, 0.36, 8.4, 0x0d9488);
      b.box(0, 0.36, 1.8, 9.6, 0.12, 4.4, 0x2dd4bf, { opacity: 0.7 });
      // Stone quayside embankments on left and right banks
      b.box(-3.6, 0.36, -0.4, 3.8, 0.72, 6.8, 0xd6d3d1);
      b.box(3.6, 0.36, -0.4, 3.8, 0.72, 6.8, 0xd6d3d1);
      // Iconic Papagaio River arched colonial bridge linking the two pastel banks!
      b.box(0, 1.15, 1.15, 4.2, 0.38, 1.45, 0xe7e5e4);
      b.box(-1.55, 0.36, 1.15, 0.65, 0.9, 1.35, 0x78716c);
      b.box(1.55, 0.36, 1.15, 0.65, 0.9, 1.35, 0x78716c);
      b.box(0, 1.53, 1.78, 4.2, 0.38, 0.16, 0x0284c7); // Painted iron bridge railings
      b.box(0, 1.53, 0.52, 4.2, 0.38, 0.16, 0x0284c7);
      // Colorful Portuguese Luso-tropical pastel colonial townhouses along both riverbanks
      const houses: [number, number, number, number, number][] = [
        [-4.1, -1.6, 1.85, 2.1, 0xfbbf24], // Warm ochre
        [-3.9, 0.6, 1.75, 1.85, 0xfb7185], // Coral rose
        [-3.8, 2.4, 1.65, 1.65, 0x38bdf8], // Sky blue
        [3.9, -1.5, 1.9, 2.2, 0x4ade80], // Mint green
        [3.8, 0.7, 1.75, 1.95, 0xfde047], // Buttercup yellow
        [3.7, 2.5, 1.65, 1.7, 0xfdba74], // Peach apricot
      ];
      for (const [hx, hz, hw, hh, col] of houses) {
        b.box(hx, 1.08, hz, hw, hh, 1.65, col);
        b.box(hx, 1.08 + hh, hz, hw + 0.18, 0.42, 1.82, 0xb91c1c); // Terracotta roofs
        b.box(hx > 0 ? hx - hw * 0.52 : hx + hw * 0.52, 1.75, hz, 0.12, 0.65, 0.55, 0xfef08a, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.4,
        });
      }
      // Dramatic Príncipe UNESCO jungle volcanic peaks rising behind the town
      b.box(0, 0.36, -3.7, 10.6, 2.2, 2.0, 0x15803d);
      b.box(-1.6, 2.56, -3.8, 3.6, 2.0, 1.6, 0x166534);
      b.box(-1.4, 4.56, -3.8, 1.8, 1.4, 1.1, 0x15803d);
      b.box(2.2, 2.56, -3.8, 2.8, 1.5, 1.4, 0x16a34a);
      return true;
    }

    case 'st13rocasundy': {
      // Lush Príncipe UNESCO rainforest terrace & manicured estate lawn
      b.box(0, 0, 0, 11.0, 0.88, 10.0, 0x15803d);
      b.box(0, 0.88, 0.3, 9.4, 0.35, 8.4, 0x16a34a);
      b.box(0, 1.23, 1.9, 5.2, 0.24, 4.0, 0xe7e5e4); // Commemorative terrace plaza
      // Historic Roça Sundy colonial veranda cacao mansion in the background
      b.box(-0.5, 1.23, -2.0, 7.2, 2.65, 3.1, 0xfef3c7);
      b.box(-0.5, 2.45, -0.38, 7.0, 0.28, 0.72, 0x78350f); // Upper wooden colonial veranda
      for (const cx of [-3.4, -2.0, -0.6, 0.8, 2.2]) {
        b.box(cx, 1.23, -0.25, 0.28, 2.65, 0.28, 0xf8fafc); // Veranda columns
      }
      b.box(-0.5, 3.88, -1.9, 7.6, 0.62, 3.6, 0xb91c1c); // Terracotta hipped roof
      b.box(-0.5, 4.5, -1.9, 5.6, 0.52, 2.4, 0x991b1b);
      for (const wx of [-2.4, -0.6, 1.2]) {
        b.box(wx, 1.9, -0.4, 0.6, 0.85, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Iconic 1919 Einstein General Relativity Total Solar Eclipse Monument!
      b.box(1.6, 1.47, 2.0, 2.4, 0.52, 2.4, 0x78716c); // Stepped stone plinth
      b.box(1.6, 1.99, 2.0, 1.55, 1.65, 1.15, 0xd6d3d1); // Inscribed commemorative stele
      // Glowing golden solar corona ring eclipsed by a black moon disk!
      b.box(1.6, 3.64, 2.0, 1.65, 1.65, 0.34, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(1.6, 3.86, 2.06, 1.12, 1.12, 0.4, 0x0f172a); // Dark eclipsed Sun/Moon disk
      // Vintage Sir Arthur Eddington brass observatory telescope on tripod beside monument!
      b.box(-1.7, 1.47, 2.1, 0.24, 1.5, 0.24, 0x78350f);
      b.box(-2.1, 1.47, 2.4, 0.18, 1.35, 0.18, 0x78350f);
      b.box(-1.3, 1.47, 2.4, 0.18, 1.35, 0.18, 0x78350f);
      b.box(-1.7, 2.9, 2.1, 0.45, 0.45, 1.75, 0xd97706); // Brass telescope tube
      // Equatorial palms & cacao trees
      for (const [px, pz] of [
        [-4.4, 2.8],
        [4.4, 2.8],
        [4.3, -2.4],
      ]) {
        b.box(px, 0.88, pz, 0.28, 2.35, 0.28, 0x78350f);
        b.box(px, 3.15, pz, 1.65, 0.58, 1.65, 0x16a34a);
      }
      return true;
    }

    case 'st13picosaotome': {
      // Primeval Obô National Park emerald mountain base rising to 2,024 m volcanic crag
      b.box(0, 0, 0, 11.0, 0.75, 10.0, 0x14532d);
      b.box(0, 0.75, -0.2, 9.4, 1.15, 8.6, 0x166534);
      b.box(-0.2, 1.9, -0.3, 7.6, 1.35, 6.8, 0x15803d);
      b.box(-0.1, 3.25, -0.3, 5.6, 1.35, 5.2, 0x16a34a);
      // Exposed dark basalt volcanic upper ridges & towering 2,024 m summit crag
      b.box(0, 4.6, -0.3, 3.8, 1.4, 3.6, 0x44403c);
      b.box(0.1, 6.0, -0.3, 2.3, 1.25, 2.2, 0x292524);
      b.box(0.1, 7.25, -0.3, 1.25, 0.95, 1.25, 0x57534e);
      // White-and-gold summit marker cairn crowning the roof of São Tomé
      b.box(0.1, 8.2, -0.3, 0.52, 0.65, 0.52, 0xf8fafc);
      b.box(0.1, 8.85, -0.3, 0.24, 0.35, 0.24, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Swirling silver-white equatorial cloud-forest mist collars encircling the peak!
      b.box(-2.4, 4.2, 2.2, 3.4, 0.55, 1.6, 0xf8fafc, { opacity: 0.72 });
      b.box(2.6, 5.1, -1.8, 3.1, 0.55, 1.8, 0xf1f5f9, { opacity: 0.72 });
      b.box(-1.8, 6.1, -2.1, 2.4, 0.45, 1.4, 0xf8fafc, { opacity: 0.68 });
      // Giant elfin cloud-forest tree ferns on lower slopes
      for (const [fx, fy, fz] of [
        [-3.6, 1.9, 2.6],
        [3.6, 1.9, 2.4],
        [3.4, 1.9, -2.8],
        [-3.5, 1.9, -2.5],
      ]) {
        b.box(fx, fy, fz, 0.3, 1.15, 0.3, 0x78350f);
        b.box(fx, fy + 1.1, fz, 1.45, 0.45, 1.45, 0x22c55e);
      }
      return true;
    }

    case 'st13presidentialpalace': {
      // Manicured Ana Chaves Bay coastal garden forecourt & stone boulevard
      b.box(0, 0, 0, 11.2, 0.42, 9.8, 0x15803d);
      b.box(0, 0.42, 2.3, 9.6, 0.22, 4.4, 0xe7e5e4); // Ceremonial entrance courtyard
      b.box(0, 0.42, 4.5, 10.6, 0.42, 0.24, 0x1e293b); // Wrought-iron perimeter railing
      // Iconic blush-pink neoclassical São Tomé Presidential Palace
      const pink = 0xfda4af;
      const pinkDeep = 0xfb7185;
      const white = 0xf8fafc;
      const roof = 0xb91c1c;
      // Central stately two-story main block
      b.box(0, 0.64, -1.4, 5.6, 3.1, 3.4, pink);
      b.box(0, 3.74, -1.4, 5.9, 0.35, 3.7, white);
      b.box(0, 4.09, -1.4, 5.3, 0.65, 3.2, roof);
      b.box(0, 4.74, -1.4, 3.6, 0.45, 2.0, 0x991b1b);
      // Crisp white neoclassical pediment portico & grand front colonnade
      for (const px of [-2.0, -1.0, 0.0, 1.0, 2.0]) {
        b.box(px, 0.64, 0.55, 0.28, 3.05, 0.28, white);
      }
      b.box(0, 3.7, 0.55, 4.6, 0.32, 0.55, white);
      b.box(0, 4.02, 0.55, 3.2, 0.52, 0.48, pinkDeep);
      b.box(0, 4.54, 0.55, 1.6, 0.38, 0.45, white);
      // Grand central entry staircase & glowing arched veranda windows
      b.box(0, 0.64, 1.25, 2.2, 0.42, 1.05, 0xd6d3d1);
      for (const wx of [-1.5, 0.0, 1.5]) {
        b.box(wx, 2.25, 0.32, 0.58, 0.92, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Symmetrical flanking blush-pink colonnaded palace wings
      for (const sx of [-3.85, 3.85]) {
        b.box(sx, 0.64, -0.5, 2.1, 2.45, 3.8, pink);
        b.box(sx, 3.09, -0.5, 2.3, 0.3, 4.0, white);
        b.box(sx, 3.39, -0.5, 1.9, 0.52, 3.4, roof);
        b.box(sx, 1.55, 1.44, 0.85, 0.88, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      }
      // Flagpole with São Tomé & Príncipe colors & royal courtyard palms
      b.box(0, 0.64, 3.2, 0.14, 2.6, 0.14, white);
      b.box(0.5, 2.75, 3.2, 0.9, 0.45, 0.1, 0x16a34a);
      b.box(0.5, 2.88, 3.22, 0.9, 0.16, 0.12, 0xfacc15);
      for (const [px, pz] of [
        [-4.4, 3.5],
        [4.4, 3.5],
      ]) {
        b.box(px, 0.42, pz, 0.28, 2.35, 0.28, 0x78350f);
        b.box(px, 2.7, pz, 1.45, 0.5, 1.45, 0x16a34a);
      }
      return true;
    }

    case 'st13praiajale': {
      // Wild equatorial Atlantic surf & golden Praia Jalé turtle-nesting beach
      b.box(0, 0, 2.6, 11.2, 0.68, 4.5, 0x0284c7);
      b.box(0, 0.68, 1.7, 10.8, 0.18, 1.6, 0xe0f2fe, { opacity: 0.86 }); // Foaming Atlantic surf
      b.box(0, 0, -1.7, 11.2, 0.96, 5.8, 0xfde68a); // Golden equatorial sand
      b.box(0, 0.96, -3.7, 11.0, 1.55, 2.2, 0x15803d); // Virgin coastal jungle ridge
      b.box(0, 2.51, -4.1, 9.2, 1.05, 1.35, 0x166534);
      // Dark volcanic headland boulders guarding left side of the cove
      b.box(-4.4, 0.96, 0.2, 2.2, 1.75, 2.6, 0x292524);
      b.box(-4.6, 2.71, -0.3, 1.5, 1.1, 1.8, 0x44403c);
      // Two charming raised stilted wooden eco-bungalows tucked under swaying palms
      for (const [bx, bz] of [
        [-1.8, -1.9],
        [2.3, -1.7],
      ]) {
        b.box(bx - 0.85, 0.96, bz - 0.72, 0.24, 0.9, 0.24, 0x78350f);
        b.box(bx + 0.85, 0.96, bz - 0.72, 0.24, 0.9, 0.24, 0x78350f);
        b.box(bx - 0.85, 0.96, bz + 0.72, 0.24, 0.9, 0.24, 0x78350f);
        b.box(bx + 0.85, 0.96, bz + 0.72, 0.24, 0.9, 0.24, 0x78350f);
        b.box(bx, 1.86, bz, 2.35, 0.26, 2.0, 0x92400e); // Timber veranda deck
        b.box(bx, 2.12, bz - 0.15, 1.95, 1.35, 1.55, 0xb45309); // Wooden cabin
        b.box(bx, 2.5, bz + 0.65, 0.68, 0.68, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(bx, 3.47, bz, 2.65, 0.54, 2.35, 0x854d0e); // Sloped palm-thatch roof
        b.box(bx, 4.01, bz, 1.75, 0.46, 1.48, 0xa16207);
      }
      // Sculpted nesting leatherback & green sea turtles crawling across golden sand!
      for (const [tx, tz, col] of [
        [-0.4, 0.45, 0x1e293b], // Giant dark leatherback
        [1.4, 0.75, 0x166534], // Green sea turtle
        [3.5, 0.35, 0x92400e], // Hawksbill turtle
      ]) {
        b.box(tx, 0.96, tz, 0.78, 0.3, 0.96, col);
        b.box(tx - 0.5, 0.98, tz + 0.1, 0.36, 0.14, 0.24, 0x475569); // Flippers
        b.box(tx + 0.5, 0.98, tz + 0.1, 0.36, 0.14, 0.24, 0x475569);
        b.box(tx, 1.0, tz + 0.58, 0.26, 0.2, 0.26, 0x64748b); // Head facing surf
      }
      // Tall equatorial coconut palms
      for (const [px, pz] of [
        [-3.7, -2.7],
        [0.3, -3.0],
        [4.3, -2.4],
      ]) {
        b.box(px, 0.96, pz, 0.28, 2.85, 0.28, 0x78350f);
        b.box(px, 3.72, pz, 1.65, 0.56, 1.65, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇩🇯 DJIBOUTI (+8)
    // ==========================================
    case 'dj13hamoudimosque': {
      // Sun-baked downtown Djibouti City stone plaza
      b.box(0, 0, 0, 10.6, 0.42, 9.6, 0xd6d3d1);
      b.box(0, 0.42, 0, 9.2, 0.22, 8.2, 0xf5f5f4);
      const ivory = 0xfef3c7;
      const ochre = 0xd97706;
      const sand = 0xfde68a;
      // Historic 1906 coral-stone prayer hall with Red Sea crenelated parapets
      b.box(-0.6, 0.64, -0.4, 6.2, 2.95, 5.4, ivory);
      b.box(-0.6, 3.59, -0.4, 6.4, 0.32, 5.6, sand);
      // Stepped Red Sea merlon crenelations around roofline
      for (const mx of [-3.3, -2.2, -1.1, 0.0, 1.1, 2.2]) {
        b.box(mx, 3.91, 2.25, 0.55, 0.42, 0.28, ivory);
        b.box(mx, 3.91, -3.05, 0.55, 0.42, 0.28, ivory);
      }
      // Shaded horseshoe arched entry colonnade along the front facade
      for (const ax of [-2.4, -1.2, 0.0, 1.2]) {
        b.box(ax, 1.15, 2.34, 0.72, 1.45, 0.16, 0x78350f);
        b.box(ax, 2.65, 2.34, 0.55, 0.35, 0.18, ochre);
      }
      // Ribbed ivory central dome crowned with golden crescent finial
      b.box(-0.6, 3.91, -0.4, 2.9, 0.75, 2.9, sand);
      b.box(-0.6, 4.66, -0.4, 2.2, 0.85, 2.2, ivory);
      b.box(-0.6, 5.51, -0.4, 1.25, 0.62, 1.25, 0xf8fafc);
      b.box(-0.6, 6.13, -0.4, 0.18, 0.75, 0.18, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Iconic slender 1906 Hamoudi corner minaret with double ochre balconies
      b.box(3.35, 0.64, -1.9, 1.45, 3.3, 1.45, ivory);
      b.box(3.35, 3.94, -1.9, 1.75, 0.32, 1.75, ochre); // Lower balcony
      b.box(3.35, 4.26, -1.9, 1.15, 2.3, 1.15, ivory);
      b.box(3.35, 6.56, -1.9, 1.45, 0.3, 1.45, ochre); // Upper balcony
      b.box(3.35, 6.86, -1.9, 0.85, 1.05, 0.85, 0xf8fafc);
      b.box(3.35, 7.91, -1.9, 0.52, 0.68, 0.52, 0xfacc15);
      b.box(3.35, 8.59, -1.9, 0.14, 0.55, 0.14, 0xf59e0b);
      // Courtyard date palms
      for (const [px, pz] of [
        [-4.2, 3.4],
        [3.8, 3.4],
      ]) {
        b.box(px, 0.42, pz, 0.28, 2.15, 0.28, 0x78350f);
        b.box(px, 2.5, pz, 1.35, 0.48, 1.35, 0x15803d);
      }
      return true;
    }

    case 'dj13abdulhamid': {
      // Turquoise Gulf of Tadjoura waterfront & reclaimed white marble promenade
      b.box(0, 0, 2.8, 11.4, 0.36, 4.0, 0x0284c7);
      b.box(0, 0.36, 2.6, 10.6, 0.12, 2.6, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -0.8, 10.8, 0.65, 7.6, 0xf1f5f9); // Marble sea terrace
      const marble = 0xf8fafc;
      const domeGrey = 0x94a3b8;
      const domeLight = 0xcbd5e1;
      // Monumental Ottoman-Revival white marble prayer hall
      b.box(0, 0.65, -0.9, 6.4, 2.7, 5.4, marble);
      for (const wx of [-2.1, -0.7, 0.7, 2.1]) {
        b.box(wx, 1.35, 1.84, 0.65, 1.15, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.48 });
      }
      // Four symmetrical Ottoman half-domes surrounding the soaring 27 m central dome
      for (const [dx, dz] of [
        [-2.2, -0.9],
        [2.2, -0.9],
        [0, 1.1],
        [0, -2.9],
      ]) {
        b.box(dx, 3.35, dz, 2.1, 0.85, 2.1, domeLight);
        b.box(dx, 4.2, dz, 1.35, 0.55, 1.35, domeGrey);
      }
      // Cascading central 27 m Ottoman dome with golden finial
      b.box(0, 3.35, -0.9, 3.9, 1.05, 3.9, marble);
      b.box(0, 4.4, -0.9, 3.4, 1.05, 3.4, domeLight);
      b.box(0, 5.45, -0.9, 2.4, 0.85, 2.4, domeGrey);
      b.box(0, 6.3, -0.9, 1.25, 0.55, 1.25, domeLight);
      b.box(0, 6.85, -0.9, 0.18, 0.78, 0.18, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Twin soaring 46 m pencil minarets with double balconies & gilded conical spires!
      for (const mx of [-4.15, 4.15]) {
        b.box(mx, 0.65, 1.35, 0.95, 2.8, 0.95, marble);
        b.box(mx, 3.45, 1.35, 0.72, 3.6, 0.72, marble);
        b.box(mx, 4.65, 1.35, 1.05, 0.25, 1.05, domeLight); // Balcony 1
        b.box(mx, 6.35, 1.35, 1.05, 0.25, 1.05, domeLight); // Balcony 2
        b.box(mx, 7.05, 1.35, 0.55, 1.15, 0.55, domeGrey); // Pencil cone
        b.box(mx, 8.2, 1.35, 0.25, 0.75, 0.25, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      return true;
    }

    case 'dj13tadjouratown': {
      // Shimmering Gulf of Tadjoura bayfront & sandy harbor quay
      b.box(0, 0, 2.4, 11.0, 0.36, 4.8, 0x06b6d4);
      b.box(0, 0.36, 2.1, 10.4, 0.12, 3.4, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -1.6, 11.0, 0.65, 5.2, 0xfef3c7); // Coastal limestone quay
      // Brooding dark volcanic Goda Mountains rising behind La Ville Blanche
      b.box(0, 0.65, -3.7, 10.8, 2.35, 1.8, 0x57534e);
      b.box(-2.4, 3.0, -3.8, 4.2, 1.45, 1.35, 0x44403c);
      b.box(2.5, 3.0, -3.8, 3.8, 1.25, 1.35, 0x78716c);
      // Clustered chalk-white coral-stone Tadjoura houses with bright turquoise shutters!
      const chalk = 0xf8fafc;
      const shutter = 0x0284c7;
      for (const [hx, hz, hw, hh] of [
        [-3.6, -1.4, 2.1, 1.9],
        [-1.3, -1.8, 2.0, 2.15],
        [3.3, -1.5, 2.2, 1.85],
        [3.6, 0.1, 1.75, 1.45],
        [-3.5, 0.1, 1.8, 1.45],
      ]) {
        b.box(hx, 0.65, hz, hw, hh, 1.55, chalk);
        b.box(hx, 0.65 + hh, hz, hw + 0.12, 0.2, 1.65, 0xe2e8f0);
        b.box(hx, 1.25, hz + 0.8, 0.55, 0.65, 0.12, shutter);
      }
      // Iconic whitewashed Sultanate Mosque (City of Seven Mosques) at center
      b.box(0.85, 0.65, -1.35, 2.4, 2.2, 2.1, chalk);
      b.box(0.85, 2.85, -1.35, 1.45, 0.9, 1.45, chalk);
      b.box(0.85, 3.75, -1.35, 0.78, 0.55, 0.78, 0xf1f5f9);
      b.box(1.95, 0.65, -0.5, 0.72, 4.1, 0.72, chalk); // Whitewashed minaret
      b.box(1.95, 4.75, -0.5, 0.45, 0.62, 0.45, 0xfacc15);
      // Traditional wooden Red Sea dhow sailboat moored in Tadjoura harbor
      b.box(-0.6, 0.42, 2.5, 2.4, 0.42, 0.78, 0x92400e);
      b.box(-0.5, 0.84, 2.5, 0.12, 2.45, 0.12, 0x78350f);
      b.box(-0.1, 1.35, 2.5, 1.45, 1.65, 0.1, 0xfef3c7); // Classic lateen sail
      // Coastal date palms
      for (const [px, pz] of [
        [-2.2, 0.3],
        [2.2, 0.4],
      ]) {
        b.box(px, 0.65, pz, 0.24, 1.85, 0.24, 0x78350f);
        b.box(px, 2.45, pz, 1.25, 0.45, 1.25, 0x15803d);
      }
      return true;
    }

    case 'dj13rasbirlighthouse': {
      // Deep blue Bab el-Mandeb Red Sea strait & sunlit coral Ras Bir headland
      b.box(0, 0, 1.8, 11.0, 0.38, 6.4, 0x0369a1);
      b.box(0, 0.38, 0.9, 9.8, 0.14, 2.2, 0xe0f2fe, { opacity: 0.75 });
      b.box(0, 0, -1.8, 10.6, 1.45, 5.8, 0xd6d3d1); // Arid coral-limestone cliff
      b.box(0, 1.45, -2.0, 8.6, 0.95, 4.8, 0xe7e5e4);
      // Whitewashed lighthouse keeper's coastal station beside tower
      b.box(-2.5, 2.4, -2.0, 2.8, 1.45, 2.2, 0xf8fafc);
      b.box(-2.5, 3.85, -2.0, 3.0, 0.32, 2.4, 0xb91c1c);
      b.box(-2.5, 2.85, -0.88, 0.72, 0.72, 0.12, 0x0284c7);
      // Towering 50 m Ras Bir white-and-crimson cylindrical lighthouse!
      b.box(1.1, 2.4, -1.8, 2.1, 0.72, 2.1, 0xd6d3d1); // Octagonal plinth
      const bands: [number, number, number, number][] = [
        [3.12, 1.15, 1.55, 0xf8fafc], // White
        [4.27, 1.05, 1.42, 0xdc2626], // Crimson red
        [5.32, 1.05, 1.32, 0xf8fafc], // White
        [6.37, 1.0, 1.22, 0xdc2626], // Crimson red
        [7.37, 0.85, 1.12, 0xf8fafc], // White
      ];
      for (const [by, bh, bw, col] of bands) {
        b.box(1.1, by, -1.8, bw, bh, bw, col);
      }
      // Gallery deck, bright glowing Red Sea beacon lantern & red cupola
      b.box(1.1, 8.22, -1.8, 1.55, 0.25, 1.55, 0x334155);
      b.box(1.1, 8.47, -1.8, 0.95, 0.85, 0.95, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.95 });
      b.box(1.1, 9.32, -1.8, 1.05, 0.45, 1.05, 0x991b1b);
      b.box(1.1, 9.77, -1.8, 0.16, 0.48, 0.16, 0xf8fafc);
      // Passing cargo/fishing vessel gliding through the Bab el-Mandeb strait
      b.box(-2.4, 0.42, 3.0, 2.5, 0.42, 0.85, 0x1e293b);
      b.box(-3.0, 0.84, 3.0, 0.95, 0.55, 0.72, 0xf8fafc);
      b.box(-1.7, 0.84, 3.0, 0.85, 0.38, 0.65, 0xdc2626);
      return true;
    }

    case 'dj13grandbara': {
      // Vast mirror-flat golden-ochre sun-baked Grand Bara clay lakebed
      b.box(0, 0, 0, 11.4, 0.85, 10.0, 0xd97706);
      b.box(0, 0.85, 0.8, 10.8, 0.22, 7.8, 0xfde68a); // Sun-cracked pale clay playa
      b.box(-1.8, 1.07, 1.6, 4.0, 0.08, 2.5, 0xfef3c7); // Shimmering heat-mirage sheen
      b.box(2.4, 1.07, 2.2, 3.4, 0.08, 2.1, 0xfef3c7);
      // Jagged rust-crimson & charcoal basalt rift mountains ringing the far horizon
      b.box(-3.2, 0.85, -3.4, 4.8, 2.25, 2.8, 0x7c2d12);
      b.box(-3.5, 3.1, -3.7, 3.0, 1.55, 1.8, 0x44403c);
      b.box(1.8, 0.85, -3.5, 5.6, 1.95, 2.6, 0x9a3412);
      b.box(2.5, 2.8, -3.8, 3.4, 1.35, 1.7, 0x292524);
      // Two dynamic colorful three-wheeled desert land yachts racing across the clay plain!
      const yachts: [number, number, number, number][] = [
        [-1.8, 1.3, 0x06b6d4, 0xf97316],
        [2.2, 0.1, 0xef4444, 0xfacc15],
      ];
      for (const [yx, yz, sailA, sailB] of yachts) {
        b.box(yx, 1.15, yz, 2.0, 0.24, 0.52, 0x334155); // Chassis fuselage
        b.box(yx - 0.55, 1.12, yz, 0.24, 0.24, 1.75, 0x475569); // Rear axle
        b.box(yx - 0.55, 1.1, yz - 0.88, 0.48, 0.48, 0.22, 0x0f172a); // Wheels
        b.box(yx - 0.55, 1.1, yz + 0.88, 0.48, 0.48, 0.22, 0x0f172a);
        b.box(yx + 0.88, 1.1, yz, 0.45, 0.45, 0.22, 0x0f172a);
        b.box(yx + 0.15, 1.39, yz, 0.14, 3.75, 0.14, 0xe2e8f0); // Tall mast
        // Tall bright wind-filled triangular land-yacht sail!
        b.box(yx - 0.35, 1.75, yz, 1.25, 1.2, 0.14, sailA);
        b.box(yx - 0.2, 2.95, yz, 0.92, 1.1, 0.14, sailB);
        b.box(yx - 0.05, 4.05, yz, 0.52, 1.0, 0.14, sailA);
      }
      // Sparse desert acacia shrub near rocky foothills
      b.box(-4.2, 1.07, -1.5, 0.28, 1.1, 0.28, 0x78350f);
      b.box(-4.2, 2.15, -1.5, 1.65, 0.45, 1.55, 0x4d7c0f);
      return true;
    }

    case 'dj13alisabieh': {
      // Arid highland valley basin & historic Addis–Djibouti railway corridor below
      b.box(0, 0, 0, 11.2, 0.45, 9.8, 0xd97706);
      b.box(0, 0.45, 3.3, 11.0, 0.16, 1.1, 0x78716c); // Railway ballast bed
      b.box(0, 0.61, 3.05, 10.8, 0.1, 0.14, 0x1e293b); // Steel rails
      b.box(0, 0.61, 3.55, 10.8, 0.1, 0.14, 0x1e293b);
      // Small Ali Sabieh whitewashed desert town & station cottages in foreground
      for (const [hx, hz] of [
        [-3.6, 1.6],
        [-1.8, 1.8],
        [3.4, 1.7],
      ]) {
        b.box(hx, 0.45, hz, 1.45, 1.05, 1.25, 0xfef3c7);
        b.box(hx, 1.5, hz, 1.55, 0.25, 1.35, 0xb45309);
      }
      // Dramatic twin-peaked stepped red-ochre Mount Arrey desert mesa rising behind!
      b.box(0, 0.45, -1.6, 9.8, 1.65, 5.2, 0x9a3412);
      b.box(0, 2.1, -1.9, 8.2, 1.65, 4.2, 0xb45309);
      b.box(-2.2, 3.75, -2.1, 3.4, 1.65, 3.0, 0x7c2d12); // West peak of Mount Arrey
      b.box(-2.2, 5.4, -2.1, 1.8, 0.95, 1.8, 0x9a3412);
      b.box(2.3, 3.75, -2.1, 3.2, 1.45, 2.8, 0x7c2d12); // East peak
      b.box(2.3, 5.2, -2.1, 1.6, 0.8, 1.6, 0x9a3412);
      // Iconic giant Djibouti National Flag emblem painted across Mount Arrey's front slope!
      b.box(0, 2.75, 0.3, 5.4, 1.05, 0.22, 0x38bdf8); // Sky-blue upper band
      b.box(0, 1.7, 0.3, 5.4, 1.05, 0.22, 0x16a34a); // Emerald green lower band
      b.box(-2.05, 1.7, 0.42, 1.35, 2.1, 0.16, 0xf8fafc); // White hoist chevron base
      b.box(-1.25, 2.05, 0.42, 0.72, 1.4, 0.16, 0xf8fafc); // White chevron mid
      b.box(-0.75, 2.4, 0.42, 0.45, 0.7, 0.16, 0xf8fafc); // White chevron tip
      b.box(-1.75, 2.48, 0.54, 0.52, 0.52, 0.14, 0xdc2626, { emissive: 0xef4444, emissiveIntensity: 0.65 }); // Red star!
      return true;
    }

    case 'dj13placemenelik': {
      // Geometric tiled pedestrian square of Place du 27 Juin (Place Ménélik)
      b.box(0, 0, 0, 11.0, 0.42, 9.8, 0xe7e5e4);
      b.box(0, 0.42, 0.8, 7.2, 0.16, 6.2, 0xfef3c7);
      const white = 0xf8fafc;
      const trim = 0xe2e8f0;
      const shade = 0x1e293b;
      // L-shaped luminous whitewashed Moorish-French colonial arcade buildings framing back & left!
      // Back arcade wing
      b.box(0.5, 0.42, -3.1, 9.4, 3.25, 2.6, white);
      b.box(0.5, 3.67, -3.1, 9.6, 0.35, 2.8, trim);
      for (const ax of [-3.2, -1.6, 0.0, 1.6, 3.2, 4.4]) {
        b.box(ax, 0.65, -1.75, 0.92, 1.45, 0.2, shade); // Shaded Moorish ground arcades
        b.box(ax, 2.45, -1.75, 0.72, 0.82, 0.16, 0x0284c7); // Louvered upper shutters
      }
      // Left arcade wing
      b.box(-3.9, 0.42, 0.4, 2.6, 3.15, 5.2, white);
      b.box(-3.9, 3.57, 0.4, 2.8, 0.35, 5.4, trim);
      for (const az of [-0.9, 0.6, 2.1]) {
        b.box(-2.55, 0.65, az, 0.2, 1.45, 0.92, shade);
        b.box(-2.55, 2.45, az, 0.16, 0.82, 0.72, 0x0284c7);
      }
      // Central 27 Juin Independence Monument obelisk & stepped fountain plinth
      b.box(1.1, 0.58, 1.2, 2.4, 0.45, 2.4, 0xd6d3d1);
      b.box(1.1, 1.03, 1.2, 1.55, 0.55, 1.55, white);
      b.box(1.1, 1.58, 1.2, 0.88, 3.35, 0.88, white);
      b.box(1.1, 4.93, 1.2, 0.52, 0.62, 0.52, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Bustling Red Sea café umbrellas & plaza date palms
      for (const [ux, uz, col] of [
        [-1.1, 2.6, 0xdc2626],
        [3.6, 2.6, 0x0284c7],
        [3.6, 0.2, 0x16a34a],
      ]) {
        b.box(ux, 0.58, uz, 0.14, 1.25, 0.14, 0x78350f);
        b.box(ux, 1.82, uz, 1.15, 0.24, 1.15, col);
      }
      for (const [px, pz] of [
        [4.5, 3.6],
        [-1.8, -0.5],
      ]) {
        b.box(px, 0.42, pz, 0.26, 2.35, 0.26, 0x78350f);
        b.box(px, 2.72, pz, 1.4, 0.48, 1.4, 0x15803d);
      }
      return true;
    }

    case 'dj13sablesblancs': {
      // Crystal-clear cobalt & electric-turquoise Gulf of Tadjoura reef waters
      b.box(0, 0, 2.0, 11.2, 0.68, 6.0, 0x0284c7);
      b.box(0, 0.68, 1.6, 10.6, 0.18, 4.4, 0x06b6d4, { opacity: 0.72 });
      // Visible vibrant Red Sea coral garden heads glowing just offshore!
      for (const [cx, cz, col] of [
        [-3.2, 2.8, 0xf43f5e],
        [-1.2, 3.4, 0xf97316],
        [1.1, 3.1, 0xa855f7],
        [3.3, 2.7, 0xfacc15],
        [0.0, 2.3, 0xec4899],
      ]) {
        b.box(cx, 0.7, cz, 0.92, 0.38, 0.85, col);
      }
      // Brilliant snow-white coral-sand crescent of Plage des Sables Blancs
      b.box(0, 0.68, -0.9, 10.8, 0.58, 3.6, 0xf8fafc);
      b.box(0, 0.68, 0.4, 8.4, 0.3, 1.5, 0xf1f5f9);
      // Dramatic rust-crimson arid Tadjoura volcanic foothills plunging behind the beach
      b.box(0, 0.68, -3.5, 11.0, 2.45, 2.8, 0x9a3412);
      b.box(-2.8, 3.13, -3.7, 4.6, 1.8, 2.2, 0x7c2d12);
      b.box(2.6, 3.13, -3.7, 4.8, 2.05, 2.2, 0xb45309);
      b.box(2.8, 5.18, -3.8, 2.4, 1.2, 1.45, 0x7c2d12);
      // Two breezy thatched seaside ecolodge huts on the white coral shore
      for (const bx of [-2.4, 2.2]) {
        b.box(bx - 0.75, 1.26, -0.9, 0.22, 1.3, 0.22, 0x78350f);
        b.box(bx + 0.75, 1.26, -0.9, 0.22, 1.3, 0.22, 0x78350f);
        b.box(bx, 2.56, -0.9, 2.35, 0.54, 2.0, 0xa16207);
        b.box(bx, 3.1, -0.9, 1.45, 0.46, 1.25, 0xca8a04);
      }
      // Desert palms along the white beach
      for (const px of [-4.4, 0.0, 4.4]) {
        b.box(px, 1.26, -1.6, 0.26, 2.0, 0.26, 0x78350f);
        b.box(px, 3.2, -1.6, 1.35, 0.48, 1.35, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇫🇲 MICRONESIA (+8)
    // ==========================================
    case 'fm13palikircapitol': {
      // Lush emerald Palikir valley & ceremonial four-state plaza
      b.box(0, 0, 0, 11.4, 0.45, 10.0, 0x15803d);
      b.box(0, 0.45, 0.5, 9.4, 0.22, 7.8, 0xe7e5e4);
      // Misty green Pohnpei valley mountains rising behind the capitol
      b.box(-3.6, 0.45, -3.9, 3.8, 2.1, 1.8, 0x166534);
      b.box(3.6, 0.45, -3.9, 3.8, 1.85, 1.8, 0x166534);
      // Central FSM Congress Hall with sweeping upswept Micronesian saddle roof!
      const cream = 0xfef3c7;
      const wood = 0x78350f;
      const roof = 0x334155;
      b.box(0, 0.67, -1.2, 4.4, 2.1, 3.2, cream);
      for (const cx of [-1.8, -0.6, 0.6, 1.8]) {
        b.box(cx, 0.67, 0.55, 0.24, 2.05, 0.24, wood);
      }
      b.box(0, 1.35, 0.42, 2.6, 0.85, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Signature upswept Micronesian saddle-pitched roof (higher flaring gable tips!)
      b.box(0, 2.77, -1.2, 5.2, 0.55, 3.8, roof);
      b.box(0, 3.32, -1.2, 4.6, 0.55, 2.7, 0x475569);
      b.box(0, 3.87, -1.2, 4.2, 0.48, 1.5, roof);
      b.box(-2.1, 4.35, -1.2, 1.15, 0.55, 1.35, 0x1e293b); // Flared left saddle peak
      b.box(2.1, 4.35, -1.2, 1.15, 0.55, 1.35, 0x1e293b); // Flared right saddle peak
      // Symmetrical Executive (left) & Supreme Court (right) pavilions
      for (const sx of [-3.55, 3.55]) {
        b.box(sx, 0.67, 1.15, 2.2, 1.65, 2.9, cream);
        b.box(sx, 2.32, 1.15, 2.6, 0.45, 3.3, roof);
        b.box(sx, 2.77, 1.15, 1.85, 0.4, 2.4, 0x475569);
      }
      // Four-star sky-blue FSM ceremonial emblem in the foreground courtyard!
      b.box(0, 0.67, 2.75, 2.4, 0.18, 2.4, 0x38bdf8);
      for (const [fx, fz] of [
        [0, 2.0],
        [0, 3.5],
        [-0.75, 2.75],
        [0.75, 2.75],
      ]) {
        b.box(fx, 0.85, fz, 0.32, 0.14, 0.32, 0xf8fafc, { emissive: 0xffffff, emissiveIntensity: 0.5 });
      }
      return true;
    }

    case 'fm13liduduhniap': {
      // Deep emerald Nett rainforest basin & sapphire bathing lagoon
      b.box(0, 0, 1.8, 10.6, 0.42, 5.8, 0x0284c7);
      b.box(0, 0.42, 1.9, 8.2, 0.16, 4.4, 0x06b6d4, { opacity: 0.78 });
      // Stepped two-tier dark volcanic basalt cliff walls
      const rock = 0x292524;
      const rockMid = 0x44403c;
      // Lower rock cliff tier
      b.box(0, 0, -0.7, 10.4, 2.85, 3.2, rockMid);
      // Upper rock cliff tier recessed further back
      b.box(0, 2.85, -2.7, 10.4, 3.35, 3.2, rock);
      // Lush emerald jungle canopy & giant rainforest ferns clothing both ledges
      b.box(0, 6.2, -2.7, 10.2, 0.75, 3.0, 0x15803d);
      b.box(-3.6, 2.85, -0.4, 3.0, 0.65, 2.8, 0x16a34a);
      b.box(3.6, 2.85, -0.4, 3.0, 0.65, 2.8, 0x16a34a);
      // Upper silver waterfall curtain dropping onto a glowing turquoise mid-ledge pool!
      b.box(0, 2.95, -1.0, 2.4, 3.35, 0.45, 0xe0f2fe, { opacity: 0.9 });
      b.box(0, 2.85, -0.25, 3.8, 0.24, 1.5, 0x22d3ee); // Mid-ledge rock pool
      // Broad lower double-stream waterfall plunging into the deep bathing lagoon
      b.box(-0.7, 0.42, 0.95, 1.45, 2.55, 0.45, 0xf0f9ff, { opacity: 0.9 });
      b.box(0.85, 0.42, 0.95, 1.25, 2.55, 0.45, 0xe0f2fe, { opacity: 0.9 });
      b.box(0.05, 0.45, 1.35, 3.8, 0.48, 1.15, 0xf8fafc, { opacity: 0.85 }); // Splash foam
      // Vivid crimson wild ginger & hibiscus blooms framing the bathing pool banks
      for (const [fx, fz, col] of [
        [-4.0, 2.4, 0xe11d48],
        [-3.4, 3.3, 0xf43f5e],
        [3.9, 2.5, 0xe11d48],
        [3.3, 3.4, 0xfacc15],
      ]) {
        b.box(fx, 0.42, fz, 1.35, 0.65, 1.35, 0x166534);
        b.box(fx, 1.07, fz, 0.48, 0.45, 0.48, col);
      }
      return true;
    }

    case 'fm13spanishwall': {
      // Leafy Kolonia heritage park lawn & stone walk
      b.box(0, 0, 0, 11.2, 0.85, 9.8, 0x15803d);
      b.box(0, 0.85, 0.6, 9.6, 0.26, 2.8, 0xd6d3d1); // Heritage pathway
      // 1887 mossy dark volcanic basalt Spanish Wall fortification & arched gate (left)
      const basalt = 0x44403c;
      const darkBasalt = 0x292524;
      b.box(-3.6, 0.85, 0.6, 2.5, 2.65, 1.35, basalt);
      b.box(-4.6, 0.85, -1.2, 1.35, 2.45, 3.6, basalt); // Flanking fort bastion return wall
      b.box(-0.2, 0.85, 0.6, 1.95, 2.65, 1.35, basalt);
      b.box(-1.85, 2.65, 0.6, 2.1, 0.92, 1.38, darkBasalt); // Arch lintel over open gateway
      // Crenelated wall battlements & lush tropical moss patches
      for (const mx of [-4.4, -3.3, -2.1, -1.0, 0.2]) {
        b.box(mx, 3.5, 0.6, 0.68, 0.48, 1.38, darkBasalt);
      }
      b.box(-3.8, 3.56, 0.6, 0.78, 0.28, 1.44, 0x22c55e); // Growing moss
      b.box(-2.0, 3.66, 0.6, 0.62, 0.25, 1.42, 0x16a34a);
      // Iconic 1909 German Catholic Bell Tower standing proudly on the right!
      b.box(2.9, 0.85, -0.8, 2.5, 2.55, 2.5, 0xd6d3d1); // Stone lower tower
      b.box(2.9, 3.4, -0.8, 2.65, 0.32, 2.65, 0xf8fafc);
      b.box(2.9, 3.72, -0.8, 2.15, 2.25, 2.15, 0xf8fafc); // Whitewashed upper shaft
      b.box(2.9, 5.97, -0.8, 2.25, 1.45, 2.25, 0xe7e5e4); // Louvered belfry tier
      for (const [bx, bz] of [
        [2.9, 0.36],
        [2.9, -1.96],
      ]) {
        b.box(bx, 6.2, bz, 0.85, 0.98, 0.16, 0x78350f); // Dark timber bell louvers
      }
      // Steep crimson gabled spire & golden cross
      b.box(2.9, 7.42, -0.8, 2.25, 0.72, 2.25, 0xb91c1c);
      b.box(2.9, 8.14, -0.8, 1.35, 0.82, 1.35, 0x991b1b);
      b.box(2.9, 8.96, -0.8, 0.62, 0.65, 0.62, 0x7f1d1d);
      b.box(2.9, 9.61, -0.8, 0.16, 0.68, 0.16, 0xfacc15);
      // Plumeria & breadfruit trees framing Kolonia Park
      for (const [px, pz] of [
        [-3.4, -3.1],
        [4.2, 2.8],
      ]) {
        b.box(px, 0.85, pz, 0.3, 1.95, 0.3, 0x78350f);
        b.box(px, 2.75, pz, 1.7, 0.72, 1.7, 0x16a34a);
      }
      return true;
    }

    case 'fm13yapfaluw': {
      // Tranquil turquoise Yap Island coral lagoon
      b.box(0, 0, 0, 11.2, 0.68, 10.0, 0x06b6d4);
      b.box(0, 0.68, 0.4, 10.4, 0.16, 8.6, 0x22d3ee, { opacity: 0.72 });
      // Hand-laid grey coral-stone jetty jutting directly out over the lagoon
      b.box(0, 0.68, -0.8, 6.8, 0.85, 7.0, 0x78716c);
      b.box(0, 1.53, -0.8, 6.0, 0.38, 6.2, 0xa8a29e);
      b.box(0, 0.68, -4.3, 3.2, 0.88, 1.6, 0x57534e); // Stone causeway to shore
      // Stout carved hardwood posts supporting the open-sided Yapese faluw canoe hall
      const wood = 0x78350f;
      const thatch = 0x854d0e;
      const thatchLight = 0xa16207;
      for (const [px, pz] of [
        [-2.0, -2.6],
        [2.0, -2.6],
        [-2.0, 0.8],
        [2.0, 0.8],
        [-2.0, -0.9],
        [2.0, -0.9],
      ]) {
        b.box(px, 1.91, pz, 0.34, 1.85, 0.34, wood);
      }
      // Iconic soaring double-prowed Yapese nipa-thatch roof (dramatic high upturned front & back gables!)
      b.box(0, 3.65, -0.9, 5.6, 0.78, 5.4, thatch);
      b.box(0, 4.43, -0.9, 4.6, 0.76, 5.8, thatchLight);
      b.box(0, 5.19, -0.9, 3.4, 0.76, 6.2, thatch);
      b.box(0, 5.95, -0.9, 2.2, 0.72, 6.6, thatchLight);
      b.box(0, 6.67, -0.9, 1.25, 0.66, 7.1, thatch);
      // Sweeping upturned prow ridge peaks at both front and rear ends!
      b.box(0, 7.33, 2.4, 0.78, 0.82, 1.0, 0x451a03);
      b.box(0, 7.33, -4.2, 0.78, 0.82, 1.0, 0x451a03);
      // Carved geometric sennit-lashed gable triangles
      b.box(0, 4.0, 2.0, 3.8, 1.65, 0.18, 0x451a03);
      b.box(0, 5.65, 2.2, 2.0, 1.2, 0.18, 0xfef3c7);
      // Traditional Yapese carved wooden voyaging outrigger canoe (popow) floating beside the faluw!
      b.box(0.2, 0.76, 3.6, 4.4, 0.42, 0.68, 0xb45309); // Main hull
      b.box(-1.95, 1.18, 3.6, 0.45, 0.52, 0.45, 0xdc2626); // Carved prow finial
      b.box(2.35, 1.18, 3.6, 0.45, 0.52, 0.45, 0xdc2626);
      b.box(0.2, 0.76, 4.65, 2.9, 0.28, 0.32, 0xd97706); // Outrigger float (ama)
      b.box(-0.6, 0.98, 4.12, 0.2, 0.16, 1.05, wood); // Outrigger booms
      b.box(1.0, 0.98, 4.12, 0.2, 0.16, 1.05, wood);
      return true;
    }

    case 'fm13yapmantas': {
      // Luminous translucent Mi'l Channel reef pass & sandy seabed
      b.box(0, 0, 0, 11.4, 0.82, 10.0, 0xfde68a); // Sun-dappled white coral sand channel floor
      b.box(0, 0.82, 0, 11.2, 0.34, 9.6, 0x06b6d4, { opacity: 0.48 }); // Shimmering water layer
      // Submerged outer barrier reef walls flanking Mi'l Channel pass on left and right
      b.box(-4.6, 0.82, -0.8, 2.2, 2.15, 7.6, 0x44403c);
      b.box(4.6, 0.82, -0.6, 2.2, 1.85, 7.2, 0x57534e);
      // Vibrant Pacific coral cleaning-station bommie pinnacles rising from seabed
      b.box(-2.5, 0.82, -1.6, 3.0, 2.05, 2.8, 0x57534e);
      b.box(-2.5, 2.87, -1.6, 2.2, 0.92, 2.0, 0xec4899); // Pink soft corals
      b.box(-3.4, 2.15, -0.4, 1.05, 0.92, 1.05, 0xf97316); // Orange coral fans
      b.box(2.7, 0.82, 1.7, 2.8, 1.85, 2.6, 0x78716c);
      b.box(2.7, 2.67, 1.7, 2.0, 0.85, 1.9, 0xfacc15); // Golden brain corals
      b.box(1.6, 1.95, 2.5, 0.92, 0.78, 0.92, 0xa855f7); // Violet sea fan
      b.box(-0.4, 0.82, 2.9, 2.0, 1.25, 1.8, 0x10b981); // Sea-green reef coral
      // Two majestic giant Yapese reef manta rays gliding gracefully above the coral bommies!
      const mantas: [number, number, number, number][] = [
        [-0.3, 4.9, -0.3, 1.05],
        [2.1, 6.4, -2.0, 0.8],
      ];
      for (const [mx, my, mz, s] of mantas) {
        // Sleek dark-indigo diamond back & luminous white belly
        b.box(mx, my, mz, 1.9 * s, 0.38 * s, 2.15 * s, 0x0f172a);
        b.box(mx, my - 0.14 * s, mz, 1.65 * s, 0.18 * s, 1.85 * s, 0xf8fafc);
        // Sweeping wingtips!
        b.box(mx - 1.55 * s, my + 0.12 * s, mz - 0.1 * s, 1.5 * s, 0.26 * s, 1.4 * s, 0x1e293b);
        b.box(mx + 1.55 * s, my + 0.12 * s, mz - 0.1 * s, 1.5 * s, 0.26 * s, 1.4 * s, 0x1e293b);
        b.box(mx - 2.65 * s, my + 0.28 * s, mz - 0.2 * s, 0.95 * s, 0.18 * s, 0.76 * s, 0x334155);
        b.box(mx + 2.65 * s, my + 0.28 * s, mz - 0.2 * s, 0.95 * s, 0.18 * s, 0.76 * s, 0x334155);
        // Iconic forward cephalic feeding lobes & long trailing whip tail
        b.box(mx - 0.55 * s, my - 0.05 * s, mz + 1.25 * s, 0.26 * s, 0.24 * s, 0.68 * s, 0x0f172a);
        b.box(mx + 0.55 * s, my - 0.05 * s, mz + 1.25 * s, 0.26 * s, 0.24 * s, 0.68 * s, 0x0f172a);
        b.box(mx, my, mz - 2.0 * s, 0.16 * s, 0.16 * s, 2.15 * s, 0x1e293b);
      }
      // Schools of bright neon-yellow cleaner wrasse hovering above the coral pinnacle
      for (const [fx, fy, fz] of [
        [-2.2, 3.9, -1.2],
        [-1.7, 4.1, -1.7],
        [2.3, 3.7, 1.4],
      ]) {
        b.box(fx, fy, fz, 0.32, 0.2, 0.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      return true;
    }

    case 'fm13sapuklighthouse': {
      // Expansive turquoise Chuuk Lagoon & foaming outer Pacific barrier reef strip
      b.box(0, 0, 1.6, 11.2, 0.36, 6.6, 0x06b6d4);
      b.box(0, 0.36, 4.2, 10.8, 0.18, 0.75, 0xf0f9ff, { opacity: 0.88 }); // Outer barrier reef breakers
      // Lush emerald jungle headland of Sapuk Point on eastern Weno Island
      b.box(0, 0, -1.7, 9.6, 1.6, 5.8, 0x15803d);
      b.box(0, 1.6, -2.0, 7.6, 1.35, 4.6, 0x16a34a);
      b.box(0, 2.95, -2.1, 5.2, 0.72, 3.6, 0x22c55e);
      // Winding concrete hilltop approach steps
      b.box(-1.5, 1.75, 0.25, 1.15, 0.35, 0.85, 0xd6d3d1);
      b.box(-1.2, 2.35, -0.35, 1.15, 0.35, 0.85, 0xe7e5e4);
      b.box(-0.7, 3.05, -0.85, 1.15, 0.35, 0.85, 0xd6d3d1);
      // Historic 1930s cylindrical concrete Sapuk Point Lighthouse!
      b.box(0, 3.67, -2.1, 2.3, 0.78, 2.3, 0xd6d3d1); // Stepped concrete base
      b.box(0, 4.45, -2.1, 1.65, 3.15, 1.65, 0xf1f5f9); // Cylindrical weathered white tower
      b.box(0, 5.65, -1.25, 0.45, 0.75, 0.14, 0x334155); // Small tower slit window
      b.box(0, 7.6, -2.1, 2.05, 0.28, 2.05, 0x94a3b8); // Circular observation gallery
      b.box(0, 7.88, -2.1, 1.25, 0.92, 1.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 }); // Glowing beacon lantern
      b.box(0, 8.8, -2.1, 1.35, 0.48, 1.35, 0x475569); // Domed lantern cap
      b.box(0, 9.28, -2.1, 0.16, 0.55, 0.16, 0xf8fafc);
      // Tropical palms crowning Sapuk Ridge
      for (const [px, pz] of [
        [-3.2, -2.4],
        [3.1, -2.3],
        [2.8, -0.5],
      ]) {
        b.box(px, 1.6, pz, 0.26, 2.25, 0.26, 0x78350f);
        b.box(px, 3.75, pz, 1.45, 0.52, 1.45, 0x15803d);
      }
      return true;
    }

    case 'fm13tonaachaw': {
      // Sparkling Weno turquoise harbor & sandy palm-lined Chuuk shoreline
      b.box(0, 0, 2.7, 11.2, 0.36, 4.4, 0x0284c7);
      b.box(0, 0.36, 2.3, 10.6, 0.12, 3.0, 0x06b6d4, { opacity: 0.75 });
      b.box(0, 0, -1.2, 11.0, 0.75, 6.4, 0xfde68a); // Coastal strip
      // Iconic sheer 230 m volcanic silhouette of sacred Mount Tonaachaw!
      b.box(0, 0.75, -1.6, 9.4, 1.65, 5.4, 0x15803d);
      b.box(-0.2, 2.4, -1.8, 7.4, 1.75, 4.4, 0x166534);
      // Dramatic steep exposed basalt summit cliff prow facing Weno harbor
      b.box(-0.2, 4.15, -1.9, 5.2, 1.85, 3.4, 0x44403c);
      b.box(-0.1, 6.0, -2.0, 3.6, 1.45, 2.5, 0x292524);
      b.box(-0.1, 7.45, -2.0, 3.3, 0.55, 2.3, 0x16a34a); // Lush emerald sacred summit plateau
      // Symbolic traditional Chuukese ancestral summit house (wuut of Soukachaw) atop the peak!
      b.box(-0.1, 8.0, -2.0, 1.55, 0.65, 1.15, 0x78350f);
      b.box(-0.1, 8.65, -2.0, 1.9, 0.48, 1.45, 0xa16207);
      b.box(-0.1, 9.13, -2.0, 1.1, 0.38, 0.95, 0x854d0e);
      // Translucent tropical mist wisps drifting across Tonaachaw's cliff face
      b.box(-2.8, 5.3, -0.3, 2.6, 0.42, 1.1, 0xf8fafc, { opacity: 0.72 });
      b.box(2.6, 6.2, -0.6, 2.2, 0.38, 1.0, 0xf1f5f9, { opacity: 0.72 });
      // Coastal wooden outrigger pier & palm trees on Weno waterfront below
      b.box(1.8, 0.65, 2.5, 1.0, 0.18, 2.4, 0x78350f);
      b.box(0.4, 0.44, 3.2, 1.8, 0.3, 0.52, 0xf8fafc);
      for (const px of [-3.6, -1.6, 3.8]) {
        b.box(px, 0.75, 1.2, 0.26, 2.0, 0.26, 0x78350f);
        b.box(px, 2.7, 1.2, 1.35, 0.48, 1.35, 0x16a34a);
      }
      return true;
    }

    case 'fm13utwebiosphere': {
      // Mirror-calm emerald Utwe UNESCO Biosphere mangrove channel
      b.box(0, 0, 0.8, 11.4, 0.72, 8.4, 0x0d9488);
      b.box(0, 0.72, 1.0, 4.8, 0.16, 7.8, 0x2dd4bf, { opacity: 0.76 }); // Glowing central kayak waterway
      // Iconic undulating green "Sleeping Lady" mountain silhouette of Kosrae in the distance!
      b.box(0, 0.72, -3.6, 11.2, 2.15, 2.2, 0x15803d);
      b.box(-2.8, 2.87, -3.8, 3.6, 1.75, 1.65, 0x166534); // Sleeping Lady brow & crown
      b.box(0.4, 2.87, -3.8, 3.0, 1.4, 1.55, 0x15803d); // Sweeping ridge
      b.box(3.3, 2.87, -3.8, 3.4, 1.95, 1.65, 0x16a34a); // Mount Finkol crest
      // Dense cathedral-like ancient ka-tree & mangrove banks lining both sides of the channel!
      b.box(-4.0, 0.72, 0.6, 3.4, 0.85, 7.0, 0x14532d);
      b.box(4.0, 0.72, 0.6, 3.4, 0.85, 7.0, 0x14532d);
      // Tangled arching mangrove prop roots & towering cathedral ka-tree canopies
      for (const [tx, tz, th] of [
        [-3.6, -1.4, 3.3],
        [-3.4, 1.1, 3.6],
        [-3.8, 3.2, 2.9],
        [3.6, -1.2, 3.5],
        [3.4, 1.3, 3.2],
        [3.8, 3.1, 3.0],
      ]) {
        b.box(tx, 1.05, tz, 0.48, th, 0.48, 0x78350f);
        b.box(tx + (tx < 0 ? 0.68 : -0.68), 0.78, tz, 1.0, 0.62, 0.46, 0x92400e); // Arching prop roots into water
        b.box(tx + (tx < 0 ? 0.55 : -0.55), 1.05 + th, tz, 2.55, 1.0, 2.35, 0x16a34a); // Towering overhanging canopy
        b.box(tx + (tx < 0 ? 0.45 : -0.45), 2.05 + th, tz, 1.65, 0.58, 1.55, 0x22c55e);
      }
      // Bright yellow-and-white outrigger eco-kayak gliding serenely down the mangrove tunnel
      b.box(0.0, 0.8, 2.2, 0.66, 0.34, 2.55, 0xfacc15);
      b.box(0.0, 1.14, 2.1, 0.38, 0.5, 0.38, 0x0284c7); // Paddler
      b.box(0.0, 1.3, 2.1, 1.5, 0.12, 0.14, 0xf8fafc); // Double-blade kayak paddle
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
