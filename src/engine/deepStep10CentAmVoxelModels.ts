import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 10 Batch 1 — Honduras (+8), Nicaragua (+8), El Salvador (+8), Belize (+8) = 32 models
export function buildDeepStep10CentAmVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇭🇳 HONDURAS (+8)
    // ==========================================
    case 'hn10cristoelpicacho': {
      // Pine-clad El Picacho summit hill overlooking Tegucigalpa valley
      b.box(0, 0, 0, 13.4, 0.75, 12.2, 0x166534);
      b.box(0, 0.75, -0.3, 11.4, 0.9, 10.2, 0x15803d);
      b.box(0, 1.65, -0.5, 9.2, 0.85, 8.2, 0x166534);
      // Terraced stone mirador plaza & grand ceremonial staircase
      b.box(0, 2.5, -0.5, 6.8, 0.45, 6.2, 0xd6d3d1);
      b.box(0, 2.95, -0.5, 5.2, 0.4, 4.8, 0xe7e5e4);
      for (let s = 0; s < 5; s++) {
        b.box(0, 0.75 + s * 0.44, 4.5 - s * 0.52, 2.8, 0.44, 0.6, 0xd6d3d1);
      }
      // Sculpted 11 m arched concrete pedestal base
      b.box(0, 3.35, -0.5, 3.2, 2.5, 2.6, 0xe2e8f0);
      b.box(0, 3.7, 0.82, 1.45, 1.65, 0.16, 0x334155); // Pedestal recess arch
      b.box(0, 5.85, -0.5, 3.5, 0.38, 2.9, 0xf8fafc); // Pedestal cornice
      // Warm evening floodlights illuminating the monument
      for (const fx of [-1.7, 1.7]) {
        b.box(fx, 3.35, 1.4, 0.35, 0.35, 0.35, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      }
      // Iconic 20 m radiant white Cristo del Picacho statue with outstretched arms
      const marble = 0xf8fafc;
      const robeShade = 0xe2e8f0;
      b.box(0, 6.23, -0.5, 1.55, 2.4, 1.35, robeShade); // Lower draped robe
      b.box(0, 8.63, -0.5, 1.35, 2.1, 1.15, marble); // Upper torso
      b.box(0, 10.73, -0.5, 0.88, 0.98, 0.88, marble); // Head
      b.box(0, 11.71, -0.5, 0.62, 0.2, 0.62, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.55 }); // Golden crown glow
      // Wide outstretched welcoming arms
      b.box(0, 9.75, -0.5, 6.2, 0.62, 0.62, marble);
      b.box(-2.1, 9.35, -0.5, 2.2, 0.42, 0.45, robeShade); // Draped sleeve folds
      b.box(2.1, 9.35, -0.5, 2.2, 0.42, 0.45, robeShade);
      // Highland pine trees framing United Nations Park
      for (const [px, pz, py] of [
        [-4.9, 2.8, 0.75],
        [-5.2, -2.5, 0.75],
        [4.9, 2.6, 0.75],
        [5.1, -2.6, 0.75],
        [-3.9, -4.1, 1.65],
        [3.9, -4.1, 1.65],
      ]) {
        b.box(px, py, pz, 0.34, 1.6, 0.34, 0x78350f);
        b.box(px, py + 1.35, pz, 1.5, 1.1, 1.5, 0x166534);
        b.box(px, py + 2.35, pz, 1.05, 0.95, 1.05, 0x15803d);
        b.box(px, py + 3.2, pz, 0.55, 0.75, 0.55, 0x22c55e);
      }
      return true;
    }

    case 'hn10comayaguacathedral': {
      // Sunlit colonial cobblestone Parque Central of Comayagua
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0xd6d3d1);
      b.box(0, 0.62, 3.4, 8.8, 0.14, 4.4, 0xe7e5e4);
      // Central plaza fountain & royal palms
      b.box(0, 0.76, 4.3, 1.8, 0.45, 1.8, 0xa8a29e);
      b.box(0, 1.15, 4.3, 1.3, 0.18, 1.3, 0x38bdf8, { opacity: 0.8 });
      for (const [px, pz] of [
        [-4.8, 3.8],
        [4.8, 3.8],
      ]) {
        b.box(px, 0.65, pz, 0.34, 3.0, 0.34, 0x78350f);
        b.box(px, 3.65, pz, 1.7, 0.45, 1.7, 0x16a34a);
        b.box(px, 4.08, pz, 1.0, 0.32, 1.0, 0x22c55e);
      }
      // Grand whitewashed colonial nave & terracotta pitched roof
      const white = 0xf8fafc;
      const cream = 0xfef3c7;
      const terra = 0xc2410c;
      b.box(-0.6, 0.65, -1.6, 7.6, 4.4, 6.8, white);
      b.box(-0.6, 5.05, -1.6, 7.9, 0.55, 7.1, terra);
      b.box(-0.6, 5.6, -1.6, 6.2, 0.5, 6.6, 0x9a3412);
      // Colonial cupola dome over crossing
      b.box(-0.6, 6.1, -3.1, 2.5, 1.1, 2.5, cream);
      b.box(-0.6, 7.2, -3.1, 2.1, 0.9, 2.1, terra);
      b.box(-0.6, 8.1, -3.1, 0.3, 0.85, 0.3, 0xf59e0b);
      // Sculpted Baroque retablo front facade with niches & arched doorway
      b.box(-0.6, 0.65, 1.85, 7.2, 5.6, 0.65, cream);
      b.box(-0.6, 6.25, 1.85, 4.8, 1.2, 0.55, white);
      b.box(-0.6, 7.45, 1.85, 2.6, 0.85, 0.5, cream);
      b.box(-0.6, 8.3, 1.85, 0.26, 0.9, 0.26, 0xf59e0b); // Roof cross
      b.box(-0.6, 0.95, 2.2, 1.55, 2.35, 0.2, 0x451a03); // Carved cedar portal
      // Baroque saint niches & upper window
      for (const nx of [-2.5, -1.55, 0.35, 1.3]) {
        b.box(nx, 2.4, 2.2, 0.5, 1.25, 0.16, 0xd6d3d1);
        b.box(nx, 4.3, 2.2, 0.46, 1.05, 0.16, 0xd6d3d1);
      }
      b.box(-0.6, 4.5, 2.2, 0.9, 1.0, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      // ICONIC RIGHT-SIDE BELL TOWER housing the 12th-century Moorish Alhambra Clock!
      b.box(3.85, 0.65, 1.15, 2.45, 5.4, 2.45, white);
      b.box(3.85, 6.05, 1.15, 2.65, 0.35, 2.65, cream);
      // Famous Moorish Clock Face glowing gold on the belfry front!
      b.box(3.85, 4.2, 2.4, 1.35, 1.35, 0.2, 0xfef3c7);
      b.box(3.85, 4.2, 2.46, 1.05, 1.05, 0.14, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      b.box(3.85, 4.2, 2.52, 0.16, 0.55, 0.12, 0x1c1917); // Clock hand
      // Open arched belfry tier & terracotta dome
      b.box(3.85, 6.4, 1.15, 2.15, 2.2, 2.15, cream);
      b.box(3.85, 6.85, 2.25, 0.9, 1.25, 0.18, 0x1e293b);
      b.box(3.85, 6.85, 0.05, 0.9, 1.25, 0.18, 0x1e293b);
      b.box(3.85, 7.2, 1.15, 0.65, 0.75, 0.65, 0xb45309); // Bronze bell
      b.box(3.85, 8.6, 1.15, 1.9, 0.95, 1.9, terra);
      b.box(3.85, 9.55, 1.15, 0.26, 0.85, 0.26, 0xf59e0b);
      return true;
    }

    case 'hn10rioplatano': {
      // Winding emerald Río Plátano jungle river & whitewater riffles
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0f766e);
      b.box(0, 0.52, 0.4, 12.6, 0.14, 5.2, 0x14b8a6, { opacity: 0.76 });
      // Virgin Mosquitia rainforest riverbanks rising into Punta Piedra hills
      b.box(-3.6, 0.55, -3.5, 6.2, 1.3, 5.2, 0x14532d);
      b.box(3.4, 0.55, -3.8, 6.6, 1.8, 4.8, 0x166534);
      b.box(3.8, 2.35, -4.2, 5.0, 1.5, 3.6, 0x15803d);
      b.box(4.2, 3.85, -4.5, 3.2, 1.2, 2.4, 0x166534);
      // Foreground mossy jungle bank with Walpaulbansirpe carved petroglyph boulders!
      b.box(-4.2, 0.55, 3.6, 4.8, 1.05, 4.2, 0x166534);
      b.box(-3.1, 1.05, 2.5, 2.3, 1.45, 1.9, 0x78716c); // Giant granite boulder
      b.box(-3.1, 1.65, 3.48, 1.3, 0.75, 0.14, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.45 }); // Ancient carved petroglyph spiral
      b.box(-1.5, 0.85, 3.7, 1.4, 1.05, 1.3, 0x57534e);
      b.box(-1.5, 1.25, 4.38, 0.75, 0.45, 0.14, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      // Hand-carved cedar pipante dugout canoe gliding down the emerald river
      b.box(1.4, 0.66, 1.1, 3.4, 0.34, 0.85, 0x78350f);
      b.box(1.4, 0.92, 1.1, 2.4, 0.18, 0.6, 0x92400e);
      b.box(2.1, 1.0, 1.1, 0.42, 0.72, 0.42, 0xfef3c7); // Indigenous river guide
      b.box(0.5, 1.0, 1.1, 0.42, 0.65, 0.42, 0x38bdf8); // Explorer
      // Towering emergent Ceiba rainforest trees with lush layered canopies
      for (const [tx, ty, tz, th] of [
        [-4.8, 1.85, -3.6, 4.2],
        [-1.8, 1.85, -4.0, 3.8],
        [1.6, 2.35, -3.4, 4.0],
        [4.8, 3.85, -4.2, 3.6],
        [-5.0, 1.6, 4.2, 3.4],
        [4.9, 0.55, 3.8, 3.6],
      ]) {
        b.box(tx, ty, tz, 0.52, th, 0.52, 0x78350f);
        b.box(tx, ty + th, tz, 2.5, 1.05, 2.5, 0x15803d);
        b.box(tx, ty + th + 0.95, tz, 1.7, 0.7, 1.7, 0x22c55e);
      }
      // Vibrant scarlet macaws perched/flying across the canopy
      for (const [mx, my, mz] of [
        [-1.4, 7.2, -3.5],
        [1.2, 7.6, -2.6],
      ]) {
        b.box(mx, my, mz, 0.65, 0.32, 0.34, 0xdc2626);
        b.box(mx + 0.38, my - 0.04, mz, 0.36, 0.2, 0.22, 0xfacc15);
        b.box(mx + 0.65, my - 0.08, mz, 0.32, 0.16, 0.18, 0x2563eb);
      }
      // Rising morning rainforest mist bands
      b.box(0.5, 5.2, -3.5, 4.2, 0.45, 1.4, 0xf1f5f9, { opacity: 0.42 });
      return true;
    }

    case 'hn10lakeyojoa': {
      // Mirror-calm cobalt-blue volcanic waters of Lake Yojoa
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0369a1);
      b.box(0, 0.52, 1.0, 12.8, 0.14, 9.6, 0x0ea5e9, { opacity: 0.78 });
      // Misty Santa Bárbara volcanic mountain massif rising behind the lake
      b.box(0, 0.55, -4.4, 13.0, 2.1, 3.4, 0x14532d);
      b.box(-2.2, 2.65, -4.6, 6.8, 2.0, 2.8, 0x166534);
      b.box(-2.6, 4.65, -4.8, 4.4, 1.8, 2.2, 0x15803d);
      b.box(-2.8, 6.45, -4.9, 2.4, 1.2, 1.6, 0x166534);
      b.box(3.4, 2.65, -4.6, 5.4, 1.6, 2.6, 0x15803d);
      b.box(3.8, 4.25, -4.8, 3.2, 1.2, 1.9, 0x166534);
      // Drifting white highland cloud ribbons hugging Santa Bárbara peak
      b.box(-1.8, 5.8, -3.9, 4.8, 0.55, 1.1, 0xf8fafc, { opacity: 0.65 });
      b.box(3.2, 4.8, -4.0, 3.4, 0.45, 1.0, 0xf1f5f9, { opacity: 0.58 });
      // Reedy marshy foreground shore & wooden stilt boat pier
      b.box(0, 0.55, 4.6, 13.0, 0.65, 2.4, 0x15803d);
      // Rustic timber pier jutting deep into Lake Yojoa
      for (let pz = 3.2; pz >= -0.8; pz -= 1.0) {
        b.box(-0.75, 0.4, pz, 0.22, 0.95, 0.22, 0x78350f);
        b.box(0.75, 0.4, pz, 0.22, 0.95, 0.22, 0x78350f);
      }
      b.box(0, 1.22, 1.2, 1.95, 0.22, 5.2, 0xb45309); // Wooden planks
      // Thatched lakeside fishing palapa shelter at pier end
      b.box(0, 1.44, -0.7, 2.8, 0.2, 2.6, 0x92400e);
      for (const [cx, cz] of [
        [-1.1, -1.7],
        [1.1, -1.7],
        [-1.1, 0.3],
        [1.1, 0.3],
      ]) {
        b.box(cx, 1.64, cz, 0.2, 2.0, 0.2, 0x78350f);
      }
      b.box(0, 3.64, -0.7, 3.2, 0.55, 3.0, 0xd97706);
      b.box(0, 4.19, -0.7, 2.2, 0.45, 2.0, 0xb45309);
      b.box(0, 4.64, -0.7, 1.1, 0.32, 1.0, 0x92400e);
      b.box(0, 3.35, -0.7, 0.35, 0.35, 0.35, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 }); // Warm lantern
      // Painted wooden fishing skiffs moored beside the pier & lily pads
      b.box(-2.8, 0.68, 1.4, 2.2, 0.36, 0.9, 0xef4444);
      b.box(-2.8, 0.94, 1.4, 1.5, 0.16, 0.65, 0xfef3c7);
      b.box(3.1, 0.68, 0.6, 2.1, 0.36, 0.85, 0xfacc15);
      b.box(3.1, 0.94, 0.6, 1.4, 0.16, 0.6, 0x0284c7);
      for (const [lx, lz] of [
        [-4.5, 2.2],
        [-3.6, 2.8],
        [4.2, 2.4],
        [3.4, 3.0],
      ]) {
        b.box(lx, 0.66, lz, 0.8, 0.1, 0.8, 0x16a34a);
        b.box(lx, 0.76, lz, 0.28, 0.18, 0.28, 0xf472b6);
      }
      return true;
    }

    case 'hn10talguacaves': {
      // Subterranean turquoise cave river flowing out of Sierra de Agalta karst cliffs
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0e7490);
      b.box(0, 0.52, 2.8, 6.2, 0.14, 6.2, 0x22d3ee, { opacity: 0.8 });
      // Towering dark limestone karst cliff arch enveloping the cave cathedral
      const rock = 0x57534e;
      const darkRock = 0x44403c;
      const lightRock = 0x78716c;
      b.box(-4.4, 0.55, -0.6, 4.6, 7.2, 9.6, rock);
      b.box(4.4, 0.55, -0.6, 4.6, 7.2, 9.6, rock);
      b.box(0, 0.55, -4.6, 7.2, 7.4, 2.6, darkRock); // Deep rear cavern wall
      b.box(0, 6.9, -0.8, 12.8, 1.85, 8.8, lightRock); // Massive arched cave roof
      b.box(0, 8.75, -1.0, 11.4, 0.9, 7.6, 0x166534); // Emerald jungle canopy atop the cliff
      // Sparkling crystal-calcite stalactites hanging from the cavern ceiling!
      for (const [sx, sz, sh] of [
        [-1.8, 1.8, 2.1],
        [-0.4, 2.2, 1.8],
        [1.1, 1.9, 2.3],
        [2.1, 1.1, 1.9],
        [-1.4, -0.4, 2.5],
        [0.4, -0.8, 2.2],
        [1.6, -1.2, 2.0],
      ]) {
        b.box(sx, 6.9 - sh, sz, 0.42, sh, 0.42, 0xfef3c7, { emissive: 0xfde68a, emissiveIntensity: 0.45 });
        b.box(sx, 6.9 - sh - 0.35, sz, 0.22, 0.4, 0.22, 0xffffff, { emissive: 0xfef08a, emissiveIntensity: 0.7 });
      }
      // Upper sacred funerary ossuary ledge with glowing calcite-crusted relics!
      b.box(0, 2.6, -2.5, 5.4, 0.9, 2.8, 0x78716c);
      b.box(0, 3.5, -2.4, 4.8, 0.35, 2.3, 0xd6d3d1);
      // Shimmering crystal-coated ancient ceremonial artifacts & calcite mounds
      for (const [rx, rz] of [
        [-1.4, -2.2],
        [-0.2, -2.0],
        [1.0, -2.3],
        [0.4, -1.6],
      ]) {
        b.box(rx, 3.85, rz, 0.65, 0.65, 0.65, 0xf8fafc, { emissive: 0xc084fc, emissiveIntensity: 0.85 });
        b.box(rx, 4.5, rz, 0.35, 0.3, 0.35, 0xfef08a, { emissive: 0xe879f9, emissiveIntensity: 0.95 });
      }
      // Illuminated wooden cave walkway entering the cavern portal
      b.box(-1.6, 0.85, 3.2, 1.25, 0.25, 5.2, 0xb45309);
      for (const lz of [4.8, 2.8, 1.0]) {
        b.box(-2.1, 1.2, lz, 0.22, 0.22, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }
      // Rainforest trees crowning the limestone ridge
      for (const [tx, tz] of [
        [-4.2, -1.6],
        [0.0, -2.2],
        [4.2, -1.4],
      ]) {
        b.box(tx, 9.65, tz, 0.45, 1.8, 0.45, 0x78350f);
        b.box(tx, 11.3, tz, 2.2, 0.95, 2.2, 0x15803d);
        b.box(tx, 12.1, tz, 1.4, 0.6, 1.4, 0x22c55e);
      }
      return true;
    }

    case 'hn10graciascelaque': {
      // Highland foothills of Gracias & towering Celaque massif behind
      b.box(0, 0, 0, 13.4, 0.75, 12.2, 0x15803d);
      // Towering 2,870 m Cerro Las Minas (Celaque) cloud-forest mountain backdrop
      b.box(0, 0.75, -4.2, 12.8, 2.8, 3.8, 0x14532d);
      b.box(-1.2, 3.55, -4.5, 8.6, 2.6, 3.0, 0x166534);
      b.box(-1.6, 6.15, -4.7, 5.4, 2.1, 2.2, 0x15803d);
      b.box(-1.8, 8.25, -4.8, 2.8, 1.2, 1.5, 0x22c55e);
      b.box(0.5, 7.2, -3.7, 5.2, 0.6, 1.2, 0xf8fafc, { opacity: 0.68 }); // Cloud forest mist
      // Grassy central hill supporting Fort San Cristóbal (1850)
      b.box(0, 0.75, 0.2, 8.2, 1.65, 6.4, 0x16a34a);
      b.box(0, 2.4, 0.2, 6.8, 0.65, 5.2, 0xa8a29e); // Stone bastion terrace
      // Iconic whitewashed crenellated stone fortress walls & corner turrets
      const fortWall = 0xf5f5f4;
      const trim = 0xd6d3d1;
      b.box(0, 3.05, 0.2, 5.8, 2.15, 4.4, fortWall);
      b.box(0, 3.25, 0.2, 4.6, 2.0, 3.2, 0x78716c); // Inner open stone courtyard
      // Crenellations along front parapet
      for (const mx of [-2.4, -1.2, 0, 1.2, 2.4]) {
        b.box(mx, 5.2, 2.3, 0.62, 0.42, 0.36, trim);
      }
      // Four cylindrical-style stone corner watch turrets with terracotta caps
      for (const [tx, tz] of [
        [-2.8, 2.3],
        [2.8, 2.3],
        [-2.8, -1.9],
        [2.8, -1.9],
      ]) {
        b.box(tx, 3.05, tz, 1.15, 3.1, 1.15, fortWall);
        b.box(tx, 6.15, tz, 1.32, 0.45, 1.32, 0xb91c1c);
        b.box(tx, 6.6, tz, 0.85, 0.38, 0.85, 0x991b1b);
      }
      // Historic black iron cannons pointing out over Gracias valley
      b.box(-1.1, 5.25, 2.55, 0.34, 0.34, 1.1, 0x1c1917);
      b.box(1.1, 5.25, 2.55, 0.34, 0.34, 1.1, 0x1c1917);
      // Red-tiled colonial houses of Gracias nestled along the foreground base
      for (const [hx, hz, wcol] of [
        [-4.5, 4.2, 0xfef3c7],
        [-1.8, 4.6, 0xfde68a],
        [1.8, 4.6, 0xf8fafc],
        [4.5, 4.2, 0xfed7aa],
      ]) {
        b.box(hx, 0.75, hz, 2.0, 1.35, 1.7, wcol);
        b.box(hx, 2.1, hz, 2.2, 0.45, 1.9, 0xc2410c);
        b.box(hx, 1.05, hz + 0.86, 0.45, 0.75, 0.12, 0x451a03);
      }
      return true;
    }

    case 'hn10guanajabonacca': {
      // Crystal turquoise Caribbean shallows & winding Bonacca boat canals
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0284c7);
      b.box(0, 0.52, 0.8, 12.8, 0.14, 9.8, 0x22d3ee, { opacity: 0.82 });
      // Pine-clad emerald ridge of main Guanaja island across the rear channel
      b.box(0, 0.55, -4.6, 12.8, 1.8, 3.0, 0x15803d);
      b.box(-2.0, 2.35, -4.8, 7.6, 1.7, 2.3, 0x166534);
      b.box(2.8, 2.35, -4.8, 4.8, 1.3, 2.1, 0x15803d);
      for (const [px, py] of [
        [-4.6, 2.35],
        [-2.2, 4.05],
        [0.4, 4.05],
        [3.2, 3.65],
        [5.0, 2.35],
      ]) {
        b.box(px, py, -4.6, 0.28, 1.1, 0.28, 0x78350f);
        b.box(px, py + 1.0, -4.6, 1.1, 1.35, 1.1, 0x14532d);
      }
      // Car-free Bonacca Cay coral sand base split by a bright turquoise main boat canal!
      b.box(-3.6, 0.55, 1.6, 5.0, 0.55, 6.2, 0xfef3c7);
      b.box(3.6, 0.55, 1.6, 5.0, 0.55, 6.2, 0xfef3c7);
      // Wooden footbridges arcing over the central canal
      b.box(0, 1.35, 0.6, 2.6, 0.22, 0.85, 0xb45309);
      b.box(0, 1.35, 3.2, 2.6, 0.22, 0.85, 0xb45309);
      // Cluster of vibrant pastel Caribbean wooden stilt houses overhanging the water!
      const stiltHouses: [number, number, number, number, number][] = [
        [-4.3, 0.1, 0xfb7185, 0x0284c7, 2.2], // Coral
        [-2.0, 0.3, 0xfde047, 0x15803d, 2.4], // Lemon
        [-4.2, 3.0, 0x38bdf8, 0x991b1b, 2.0], // Sky blue
        [-1.9, 3.1, 0x4ade80, 0x1e3a8a, 2.1], // Mint
        [2.0, 0.2, 0xf97316, 0x0f766e, 2.3], // Tangerine
        [4.3, 0.3, 0xc084fc, 0x312e81, 2.1], // Lavender
        [1.9, 3.0, 0x2dd4bf, 0xb91c1c, 2.2], // Aqua
        [4.2, 3.1, 0xfef08a, 0x0369a1, 1.9], // Cream yellow
      ];
      for (const [hx, hz, wall, roof, hh] of stiltHouses) {
        // Timber stilts
        b.box(hx - 0.75, 0.55, hz - 0.75, 0.18, 0.9, 0.18, 0x78350f);
        b.box(hx + 0.75, 0.55, hz - 0.75, 0.18, 0.9, 0.18, 0x78350f);
        b.box(hx - 0.75, 0.55, hz + 0.75, 0.18, 0.9, 0.18, 0x78350f);
        b.box(hx + 0.75, 0.55, hz + 0.75, 0.18, 0.9, 0.18, 0x78350f);
        // Painted timber cabin & gabled tin roof
        b.box(hx, 1.35, hz, 1.9, hh, 1.9, wall);
        b.box(hx, 1.35 + hh, hz, 2.15, 0.42, 2.15, roof);
        b.box(hx, 1.77 + hh, hz, 1.35, 0.35, 1.35, roof);
        b.box(hx, 2.1, hz + 0.96, 0.55, 0.65, 0.12, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.35 });
      }
      // Water taxi skiff cruising right down the central Bonacca canal!
      b.box(0, 0.68, 2.0, 0.78, 0.32, 1.75, 0xf8fafc);
      b.box(0, 0.94, 2.0, 0.56, 0.18, 1.15, 0xef4444);
      return true;
    }

    case 'hn10amapalatigre': {
      // Warm Pacific Gulf of Fonseca waters glowing with golden sunset reflection
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0369a1);
      b.box(0, 0.52, 0.8, 12.6, 0.14, 10.8, 0x0284c7, { opacity: 0.78 });
      b.box(0, 0.58, 4.4, 5.2, 0.08, 1.8, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.7, opacity: 0.75 });
      // Dark volcanic black-sand shoreline of Isla del Tigre
      b.box(0, 0.55, -0.6, 9.6, 0.65, 8.0, 0x292524);
      // Iconic symmetrical emerald volcanic cone of Isla del Tigre (783 m)
      const cone: [number, number, number, number, number, number, number][] = [
        [0, 1.2, -1.2, 8.4, 1.3, 6.8, 0x166534],
        [0, 2.5, -1.3, 6.8, 1.35, 5.5, 0x15803d],
        [0, 3.85, -1.4, 5.2, 1.35, 4.3, 0x166534],
        [0, 5.2, -1.45, 3.7, 1.3, 3.1, 0x15803d],
        [0, 6.5, -1.5, 2.3, 1.15, 2.0, 0x22c55e],
        [0, 7.65, -1.5, 1.2, 0.75, 1.1, 0x16a34a],
      ];
      for (const [x, y, z, sx, sy, sz, c] of cone) {
        b.box(x, y, z, sx, sy, sz, c);
      }
      // Summit lookout pavilion & white beacon mast atop Isla del Tigre
      b.box(0, 8.4, -1.5, 0.75, 0.55, 0.75, 0xf8fafc);
      b.box(0, 8.95, -1.5, 0.18, 0.85, 0.18, 0xd4d4d8);
      // Pastel historic port town of Amapala hugging the volcanic base
      for (const [hx, hz, col] of [
        [-2.8, 2.2, 0xfef3c7],
        [-1.2, 2.5, 0xfb7185],
        [1.4, 2.5, 0x38bdf8],
        [2.9, 2.2, 0xfde047],
      ]) {
        b.box(hx, 1.2, hz, 1.35, 1.05, 1.15, col);
        b.box(hx, 2.25, hz, 1.5, 0.35, 1.3, 0xb91c1c);
      }
      // Classic Amapala wooden harbor pier extending into the Gulf of Fonseca
      for (let pz = 3.2; pz <= 5.4; pz += 0.8) {
        b.box(-0.5, 0.45, pz, 0.18, 0.9, 0.18, 0x78350f);
        b.box(0.5, 0.45, pz, 0.18, 0.9, 0.18, 0x78350f);
      }
      b.box(0, 1.25, 4.3, 1.35, 0.2, 2.8, 0xb45309);
      // Iconic white harbor pier beacon lantern
      b.box(0, 1.45, 5.4, 0.55, 1.15, 0.55, 0xf8fafc);
      b.box(0, 2.6, 5.4, 0.42, 0.42, 0.42, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      // Coastal launch boat moored beside the pier
      b.box(2.1, 0.68, 4.5, 1.9, 0.36, 0.85, 0xf8fafc);
      b.box(2.1, 1.04, 4.5, 1.1, 0.25, 0.65, 0x0284c7);
      return true;
    }

    // ==========================================
    // 🇳🇮 NICARAGUA (+8)
    // ==========================================
    case 'ni10apoyolagoon': {
      // Deep sapphire-cobalt caldera basin of Laguna de Apoyo
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x1e3a8a);
      b.box(0, 0.62, 0.4, 9.4, 0.18, 8.2, 0x0284c7, { opacity: 0.88 });
      b.box(0, 0.74, 0.4, 6.2, 0.14, 5.2, 0x0ea5e9, { opacity: 0.82 });
      // Steep semicircular forested caldera crater walls encircling the lake!
      b.box(0, 0.65, -4.6, 13.0, 3.6, 3.0, 0x14532d);
      b.box(0, 4.25, -4.9, 11.4, 2.4, 2.2, 0x166534);
      b.box(-5.2, 0.65, -0.4, 3.0, 3.2, 9.2, 0x15803d);
      b.box(-5.5, 3.85, -1.2, 2.2, 2.1, 7.2, 0x166534);
      b.box(5.2, 0.65, -0.4, 3.0, 3.0, 9.2, 0x15803d);
      b.box(5.5, 3.65, -1.2, 2.2, 1.9, 7.0, 0x166534);
      // Lower lakeside shoreline terrace in foreground with wooden swim dock
      b.box(0, 0.65, 4.9, 12.8, 0.85, 2.2, 0x16a34a);
      b.box(0, 1.1, 3.2, 1.4, 0.22, 2.8, 0xb45309); // Wooden swim pier
      b.box(-0.55, 0.55, 2.2, 0.18, 0.65, 0.18, 0x78350f);
      b.box(0.55, 0.55, 2.2, 0.18, 0.65, 0.18, 0x78350f);
      // Iconic Mirador de Catarina cliffside gazebo perched high on the back rim!
      b.box(0, 6.65, -4.6, 3.4, 0.45, 2.0, 0xd6d3d1); // Stone terrace
      for (const cx of [-1.2, 1.2]) {
        b.box(cx, 7.1, -4.6, 0.22, 1.45, 0.22, 0xf8fafc);
      }
      b.box(0, 8.55, -4.6, 3.2, 0.5, 2.2, 0xc2410c); // Terracotta mirador roof
      b.box(0, 9.05, -4.6, 2.0, 0.35, 1.3, 0x9a3412);
      // Colorful silent kayaks gliding across the glassy crater lake
      b.box(-1.8, 0.9, 0.6, 1.5, 0.22, 0.48, 0xfacc15);
      b.box(1.9, 0.9, -0.5, 1.5, 0.22, 0.48, 0xf97316);
      // Lush rim rainforest trees & tropical blossoms
      for (const [tx, ty, tz] of [
        [-4.5, 5.95, -3.2],
        [4.5, 5.55, -3.2],
        [-5.1, 3.85, 2.4],
        [5.1, 3.65, 2.4],
      ]) {
        b.box(tx, ty, tz, 0.35, 1.4, 0.35, 0x78350f);
        b.box(tx, ty + 1.35, tz, 1.8, 0.85, 1.8, 0x22c55e);
      }
      return true;
    }

    case 'ni10isletasgranada': {
      // Sparkling freshwater channels of Lake Nicaragua
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0284c7);
      b.box(0, 0.52, 0, 12.8, 0.14, 11.4, 0x38bdf8, { opacity: 0.72 });
      // MAIN ISLET — 1748 Whitewashed Colonial Fort San Pablo Bastion!
      b.box(-2.4, 0.55, -1.2, 5.8, 0.95, 5.4, 0x44403c); // Dark volcanic basalt rock base
      b.box(-2.4, 1.5, -1.2, 5.0, 0.55, 4.6, 0x15803d); // Grassy islet crown
      // Star-like white fortress walls & iconic corner sentry turret (garita)
      b.box(-2.4, 2.05, -1.2, 3.9, 2.1, 3.5, 0xf8fafc);
      b.box(-2.4, 2.25, -1.2, 2.9, 1.95, 2.5, 0xd6d3d1); // Courtyard
      b.box(-2.4, 4.15, -1.2, 4.15, 0.28, 3.75, 0xe2e8f0);
      // Iconic cylindrical-style garita sentry dome overlooking the channel
      b.box(-0.55, 3.6, 0.45, 1.05, 2.15, 1.05, 0xf8fafc);
      b.box(-0.55, 5.75, 0.45, 1.15, 0.55, 1.15, 0xb91c1c);
      b.box(-0.55, 6.3, 0.45, 0.6, 0.35, 0.6, 0x991b1b);
      // Black cannon guarding the approach to Granada
      b.box(-2.4, 4.2, 0.75, 0.32, 0.32, 0.95, 0x1c1917);
      // SECOND ISLET — Pastel colonial lakeside villa & mango palms
      b.box(3.8, 0.55, 1.8, 4.2, 0.85, 3.8, 0x57534e);
      b.box(3.8, 1.4, 1.8, 3.6, 0.45, 3.2, 0x16a34a);
      b.box(3.9, 1.85, 1.6, 2.1, 1.45, 1.8, 0xfde047); // Sunny yellow villa
      b.box(3.9, 3.3, 1.6, 2.35, 0.45, 2.05, 0xc2410c); // Terracotta roof
      // THIRD & FOURTH ISLETS — Miniature basalt volcanic stepping-stone islets with palms
      for (const [ix, iz, iw] of [
        [3.6, -3.4, 3.2],
        [-3.6, 3.8, 2.8],
        [0.4, 4.2, 2.0],
      ]) {
        b.box(ix, 0.55, iz, iw, 0.75, iw * 0.85, 0x44403c);
        b.box(ix, 1.3, iz, iw * 0.82, 0.42, iw * 0.7, 0x15803d);
        b.box(ix, 1.72, iz, 0.28, 2.2, 0.28, 0x78350f);
        b.box(ix, 3.9, iz, 1.55, 0.48, 1.55, 0x22c55e);
        b.box(ix, 4.35, iz, 0.95, 0.3, 0.95, 0x16a34a);
      }
      // Wooden sightseeing launch weaving through the island channel
      b.box(0.8, 0.68, 0.8, 2.2, 0.38, 0.95, 0xf8fafc);
      b.box(0.8, 1.06, 0.8, 1.5, 0.55, 0.82, 0x0ea5e9);
      b.box(0.8, 1.6, 0.8, 1.7, 0.14, 0.9, 0xfef3c7); // Sun canopy
      return true;
    }

    case 'ni10elcastillofort': {
      // Rushing turquoise-and-whitewater Santa Cruz rapids of Río San Juan
      b.box(0, 0, 3.2, 13.4, 0.55, 5.8, 0x0e7490);
      b.box(0, 0.52, 3.6, 12.6, 0.14, 4.6, 0x06b6d4, { opacity: 0.76 });
      // Foaming white rapids streaks
      for (const [rx, rz] of [
        [-3.8, 4.4],
        [-1.2, 3.8],
        [1.8, 4.6],
        [4.2, 3.9],
      ]) {
        b.box(rx, 0.62, rz, 1.9, 0.14, 0.55, 0xf8fafc, { opacity: 0.85 });
      }
      // Steep emerald rainforest hill rising abruptly above the river bend
      b.box(0, 0.55, -2.2, 13.0, 2.2, 7.2, 0x15803d);
      b.box(0, 2.75, -2.5, 9.8, 1.85, 5.6, 0x166534);
      // MASSIVE 1675 SPANISH STONE FORTRESS OF THE IMMACULATE CONCEPTION!
      const stone = 0x78716c;
      const darkStone = 0x57534e;
      const warmStone = 0xa8a29e;
      b.box(0, 4.6, -2.6, 7.6, 2.5, 4.4, stone); // Massive battered bastion base
      b.box(0, 7.1, -2.6, 7.9, 0.38, 4.7, warmStone); // Stone parapet cordon
      // Corner cannon bastions & iconic domed watchtower
      for (const [bx, bz] of [
        [-3.5, -0.5],
        [3.5, -0.5],
        [-3.5, -4.6],
        [3.5, -4.6],
      ]) {
        b.box(bx, 4.6, bz, 1.55, 2.85, 1.55, darkStone);
      }
      // Central barracks & terracotta roof inside the fort
      b.box(-0.6, 7.45, -2.8, 4.2, 1.5, 2.4, 0xe7e5e4);
      b.box(-0.6, 8.95, -2.8, 4.5, 0.55, 2.7, 0xb91c1c);
      // Iconic sentry turret & waving red-and-gold/blue banner pole
      b.box(3.4, 7.45, -0.5, 1.0, 1.7, 1.0, warmStone);
      b.box(3.4, 9.15, -0.5, 0.8, 0.45, 0.8, 0xb91c1c);
      b.box(-2.8, 7.45, -0.6, 0.16, 2.4, 0.16, 0xd4d4d8);
      b.box(-2.2, 9.2, -0.6, 1.1, 0.6, 0.12, 0x2563eb);
      // Cannons overlooking the river rapids
      b.box(-1.6, 7.45, -0.2, 0.34, 0.34, 1.1, 0x1c1917);
      b.box(1.4, 7.45, -0.2, 0.34, 0.34, 1.1, 0x1c1917);
      // Colorful car-free timber stilt village hugging the Río San Juan shoreline!
      for (const [hx, col] of [
        [-4.6, 0x38bdf8],
        [-2.3, 0xfde047],
        [0.0, 0xfb7185],
        [2.3, 0x4ade80],
        [4.6, 0xf97316],
      ]) {
        b.box(hx - 0.6, 0.55, 1.6, 0.18, 1.2, 0.18, 0x78350f);
        b.box(hx + 0.6, 0.55, 1.6, 0.18, 1.2, 0.18, 0x78350f);
        b.box(hx, 1.65, 1.15, 1.85, 1.35, 1.75, col);
        b.box(hx, 3.0, 1.15, 2.05, 0.4, 1.95, 0x991b1b);
      }
      return true;
    }

    case 'ni10leonviejo': {
      // Lake Managua blue shoreline along right/rear edge & volcanic ash plain
      b.box(0, 0, 0, 13.4, 0.6, 12.2, 0xd6c7a9);
      b.box(4.6, 0.1, 0.2, 4.2, 0.55, 11.8, 0x0284c7);
      b.box(4.6, 0.58, 0.2, 3.8, 0.12, 11.2, 0x38bdf8, { opacity: 0.72 });
      // ICONIC SYMMETRICAL SMOKING CONE OF VOLCÁN MOMOTOMBO (1,297 m) towering behind!
      const cone: [number, number, number, number, number, number, number][] = [
        [-0.8, 0.6, -3.2, 8.6, 1.5, 5.4, 0x3f6212],
        [-0.8, 2.1, -3.4, 6.8, 1.6, 4.4, 0x44403c],
        [-0.8, 3.7, -3.5, 5.1, 1.65, 3.4, 0x292524],
        [-0.8, 5.35, -3.6, 3.5, 1.6, 2.5, 0x1c1917],
        [-0.8, 6.95, -3.65, 2.1, 1.45, 1.7, 0x27272a],
        [-0.8, 8.4, -3.7, 1.2, 0.9, 1.1, 0x18181b],
      ];
      for (const [x, y, z, sx, sy, sz, c] of cone) {
        b.box(x, y, z, sx, sy, sz, c);
      }
      // Subtle volcanic glow & drifting white fumarole steam plume from Momotombo's peak!
      b.box(-0.8, 9.25, -3.7, 0.75, 0.28, 0.7, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.85 });
      b.box(-0.5, 9.75, -3.7, 1.3, 0.9, 1.1, 0xe2e8f0, { opacity: 0.72 });
      b.box(0.4, 10.65, -3.9, 1.8, 0.95, 1.4, 0xf1f5f9, { opacity: 0.58 });
      // EXCAVATED 1524 UNESCO BRICK & TAPIA RUINS OF LEÓN VIEJO in foreground!
      const brick = 0xb45309;
      const oldBrick = 0x92400e;
      const plaster = 0xe7e5e4;
      // Excavated Cathedral of Santa María de la Gracia footprint & broken arches
      b.box(-1.6, 0.6, 2.4, 5.6, 0.38, 4.2, 0xa8a29e); // Excavated floor tiles
      b.box(-4.2, 0.98, 2.4, 0.45, 2.0, 3.8, brick); // Left nave wall (ruined height)
      b.box(1.0, 0.98, 2.4, 0.45, 1.6, 3.8, oldBrick); // Right nave wall
      b.box(-1.6, 0.98, 0.55, 5.2, 2.35, 0.48, brick); // Altar apse wall
      // Ruined colonial facade archway & stone columns
      b.box(-3.1, 0.98, 4.3, 1.5, 2.5, 0.48, plaster);
      b.box(-0.1, 0.98, 4.3, 1.5, 2.1, 0.48, plaster);
      b.box(-1.6, 3.1, 4.3, 3.2, 0.52, 0.46, brick); // Broken arch lintel
      for (const cx of [-2.8, -1.6, -0.4]) {
        b.box(cx, 0.98, 2.3, 0.45, 1.5, 0.45, plaster);
      }
      // Adjacent Governor's Palace low excavated walls & protective shade thatch
      b.box(-5.3, 0.6, 0.4, 2.2, 1.0, 2.4, oldBrick);
      b.box(-5.3, 0.95, 0.4, 1.5, 0.75, 1.7, 0xd6c7a9);
      return true;
    }

    case 'ni10somotocanyon': {
      // Crystal emerald-turquoise Coco River carving straight through Somoto Gorge!
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0d9488);
      b.box(0, 0.52, 0, 5.2, 0.14, 11.8, 0x2dd4bf, { opacity: 0.82 });
      // TOWERING 150 m SHEER VOLCANIC BASALT CANYON WALLS squeezing inward!
      const basalt = 0x57534e;
      const darkBasalt = 0x44403c;
      const warmCliff = 0x78716c;
      // Left canyon monolith wall (multi-tiered sheer volcanic strata)
      b.box(-4.6, 0.55, -0.2, 4.2, 3.2, 11.4, darkBasalt);
      b.box(-4.4, 3.75, -0.4, 4.4, 3.0, 10.6, basalt);
      b.box(-4.0, 6.75, -0.6, 4.6, 2.5, 9.6, warmCliff); // Overhanging slot rim!
      b.box(-4.3, 9.25, -0.6, 4.0, 0.65, 8.8, 0x15803d); // Highland grass & cacti on rim
      // Right canyon monolith wall (sheer opposing cliff)
      b.box(4.6, 0.55, -0.2, 4.2, 3.2, 11.4, darkBasalt);
      b.box(4.4, 3.75, -0.4, 4.4, 3.0, 10.6, warmCliff);
      b.box(4.0, 6.75, -0.6, 4.6, 2.5, 9.6, basalt); // Overhanging slot rim!
      b.box(4.3, 9.25, -0.6, 4.0, 0.65, 8.8, 0x166534);
      // Dramatic rear canyon bend closing the sunlit corridor
      b.box(0, 0.55, -5.2, 6.4, 6.8, 1.8, darkBasalt);
      b.box(0.8, 7.35, -5.2, 4.6, 1.6, 1.6, warmCliff);
      // Sunbeam ribbon slicing down through the narrow basalt chasm
      b.box(0, 0.7, 0.8, 1.6, 0.1, 7.8, 0x5eead4, { emissive: 0x14b8a6, emissiveIntensity: 0.45, opacity: 0.72 });
      // Water-sculpted smooth boulders & swimmers/inner-tube adventurers floating downriver!
      b.box(-1.8, 0.55, 3.4, 1.6, 1.25, 1.5, 0xa8a29e);
      b.box(1.9, 0.55, -1.8, 1.4, 1.1, 1.4, 0x78716c);
      b.box(0.2, 0.72, 2.4, 0.9, 0.28, 0.9, 0xfacc15); // Bright yellow floating inner tube
      b.box(-0.6, 0.72, -0.4, 0.85, 0.28, 0.85, 0xf97316); // Orange explorer tube
      // Cliff-clinging agave, bromeliads & highland pines crowning both walls
      for (const [tx, tz] of [
        [-4.5, 2.2],
        [-4.2, -2.5],
        [4.5, 2.0],
        [4.2, -2.8],
      ]) {
        b.box(tx, 9.9, tz, 0.35, 1.4, 0.35, 0x78350f);
        b.box(tx, 11.2, tz, 1.55, 0.95, 1.55, 0x15803d);
      }
      return true;
    }

    case 'ni10managuacathedral': {
      // Historic stone paving of Managua's Plaza de la Revolución
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0xd6d3d1);
      b.box(0, 0.62, 3.4, 11.6, 0.14, 4.4, 0xe7e5e4);
      // Grand Neoclassical base podium & wide entry steps
      b.box(-0.8, 0.65, -1.2, 9.0, 0.75, 7.4, 0xa8a29e);
      b.box(-0.8, 0.65, 2.8, 5.2, 0.5, 1.1, 0xd6d3d1);
      // Weathered stone shell of Managua's Old Cathedral of Santiago (1928)
      const stone = 0xd6cfc2;
      const weathered = 0xa8a29e;
      const shadow = 0x292524;
      b.box(-0.8, 1.4, -1.4, 8.0, 4.2, 6.2, stone);
      // Open-to-sky nave interior (hollow dramatic ruin after 1972 quake)
      b.box(-0.8, 1.9, -1.6, 6.2, 3.8, 4.6, 0x44403c);
      // Classical columned facade & three dark arched portals
      for (const px of [-3.4, -2.1, -0.8, 0.5, 1.8]) {
        b.box(px, 1.4, 1.85, 0.45, 4.2, 0.45, 0xe7e5e4);
      }
      for (const ax of [-2.75, -0.8, 1.15]) {
        b.box(ax, 1.4, 1.72, 0.95, 2.25, 0.25, shadow);
      }
      // Classical pediment & stopped 12:35 clock medallion
      b.box(-0.8, 5.6, 1.72, 4.6, 0.95, 0.55, weathered);
      b.box(-0.8, 6.1, 2.02, 0.85, 0.85, 0.14, 0xf8fafc); // Historic stopped clock face
      b.box(-0.8, 6.1, 2.1, 0.12, 0.38, 0.1, 0x1c1917);
      // TWIN PARISIAN-INSPIRED NEOCLASSICAL BELL TOWERS!
      for (const tx of [-3.7, 2.1]) {
        b.box(tx, 1.4, 1.25, 2.05, 6.4, 2.05, stone);
        b.box(tx, 7.8, 1.25, 2.25, 0.35, 2.25, weathered);
        b.box(tx, 8.15, 1.25, 1.65, 1.55, 1.65, 0xe7e5e4);
        b.box(tx, 8.5, 2.1, 0.7, 0.95, 0.14, shadow);
        b.box(tx, 9.7, 1.25, 1.35, 0.85, 1.35, weathered); // Cupola cap
      }
      // Exposed central Belgian-steel open dome ribs behind facade
      b.box(-0.8, 5.6, -1.8, 2.6, 1.4, 2.6, weathered);
      b.box(-0.8, 7.0, -1.8, 1.9, 1.1, 1.9, 0x57534e);
      // SIGNATURE GLOWING GOLDEN "TREE OF LIFE" (Árbol de la Vida) sculpture on right boulevard!
      b.box(4.8, 0.65, 2.8, 0.55, 4.2, 0.55, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.95 });
      b.box(4.8, 4.85, 2.8, 3.2, 1.1, 0.55, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      b.box(4.8, 5.95, 2.8, 2.3, 0.9, 0.5, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      b.box(4.8, 6.85, 2.8, 1.3, 0.7, 0.45, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 1.0 });
      return true;
    }

    case 'ni10selvanegra': {
      // Misty emerald Matagalpa highland lake & cloud-forest slope
      b.box(0, 0, 2.6, 13.4, 0.55, 6.8, 0x0e7490);
      b.box(0, 0.52, 3.0, 12.6, 0.14, 5.4, 0x14b8a6, { opacity: 0.75 });
      // Terraced coffee-estate hillside behind the lagoon
      b.box(0, 0.55, -2.6, 13.4, 1.45, 6.8, 0x15803d);
      b.box(0, 2.0, -4.4, 13.0, 1.6, 3.4, 0x14532d);
      // STORYBOOK BAVARIAN HALF-TIMBERED SELVA NEGRA CHALET!
      const stucco = 0xfef9c3;
      const timber = 0x451a03;
      const roofCol = 0x991b1b;
      b.box(-1.6, 2.0, -1.6, 5.2, 3.0, 3.8, stucco);
      // Crisp dark half-timber crossbeams on chalet facade
      b.box(-1.6, 3.4, 0.34, 5.25, 0.24, 0.12, timber);
      b.box(-1.6, 4.85, 0.34, 5.25, 0.24, 0.12, timber);
      for (const bx of [-4.0, -2.4, -0.8, 0.8]) {
        b.box(bx, 2.0, 0.34, 0.24, 3.0, 0.12, timber);
      }
      // Warm glowing cozy chalet windows & lakeside terrace
      for (const wx of [-3.2, -1.6, 0.0]) {
        b.box(wx, 2.5, 0.35, 0.75, 0.72, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
        b.box(wx, 3.85, 0.35, 0.75, 0.72, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Steep Bavarian A-frame pitched roof tiers
      b.box(-1.6, 5.0, -1.6, 5.8, 0.75, 4.3, roofCol);
      b.box(-1.6, 5.75, -1.6, 4.4, 0.75, 3.2, 0x7f1d1d);
      b.box(-1.6, 6.5, -1.6, 2.9, 0.75, 2.1, roofCol);
      b.box(-1.6, 7.25, -1.6, 1.4, 0.65, 1.1, 0x7f1d1d);
      // Iconic tiny stone highland chapel on the right bank
      b.box(3.8, 2.0, -1.4, 2.4, 2.3, 2.6, 0xa8a29e);
      b.box(3.8, 4.3, -1.4, 2.7, 0.65, 2.9, 0x78350f);
      b.box(3.8, 4.95, -1.4, 1.6, 0.55, 1.8, 0x451a03);
      b.box(3.8, 5.5, -1.4, 0.22, 0.9, 0.22, 0xf59e0b);
      // Lakeside wooden coffee dock & graceful white swans on the misty lake
      b.box(-1.6, 1.1, 1.4, 2.4, 0.24, 2.2, 0x92400e);
      b.box(1.5, 0.72, 3.2, 0.55, 0.38, 0.4, 0xffffff);
      b.box(2.5, 0.72, 3.8, 0.5, 0.34, 0.38, 0xffffff);
      // Lush shade-grown coffee bushes & tall cloud-forest pines
      for (const [tx, ty, tz] of [
        [-5.2, 3.6, -4.4],
        [-2.2, 3.6, -4.6],
        [1.6, 3.6, -4.6],
        [5.0, 3.6, -4.3],
      ]) {
        b.box(tx, ty, tz, 0.36, 2.2, 0.36, 0x78350f);
        b.box(tx, ty + 2.0, tz, 1.9, 1.1, 1.9, 0x15803d);
        b.box(tx, ty + 3.0, tz, 1.1, 0.85, 1.1, 0x22c55e);
      }
      b.box(0.5, 6.2, -4.0, 5.8, 0.55, 1.3, 0xf8fafc, { opacity: 0.6 }); // Cloud-forest mist
      return true;
    }

    case 'ni10popoyosurf': {
      // Pacific Emerald Coast water & sandy golden surf beach
      b.box(0, 0, 1.8, 13.4, 0.55, 8.6, 0x0284c7);
      b.box(0, 0.52, 2.4, 12.8, 0.14, 7.2, 0x06b6d4, { opacity: 0.78 });
      b.box(0, 0.55, -3.6, 13.4, 0.85, 4.8, 0xfde68a); // Golden sand dunes
      // Dramatic curling offshore turquoise Pacific barrel wave!
      for (let wx = -4.2; wx <= 4.2; wx += 1.4) {
        const hBoost = Math.max(0, 1.2 - Math.abs(wx) * 0.2);
        b.box(wx, 0.65, 2.6, 1.5, 1.45 + hBoost * 0.5, 1.6, 0x0ea5e9, { opacity: 0.84 });
        b.box(wx, 2.1 + hBoost * 0.5, 2.1, 1.5, 1.15, 1.2, 0x22d3ee, { opacity: 0.82 });
        b.box(wx, 3.1 + hBoost * 0.5, 1.4, 1.5, 0.55, 1.1, 0x67e8f9, { opacity: 0.85 });
        b.box(wx, 3.45 + hBoost * 0.5, 0.75, 1.5, 0.34, 0.75, 0xf8fafc, { opacity: 0.92 }); // White crest foam!
      }
      // Surfer carving inside the glassy Popoyo barrel!
      b.box(0.2, 1.15, 1.8, 1.1, 0.14, 0.42, 0xfacc15); // Bright surfboard
      b.box(0.2, 1.3, 1.8, 0.32, 0.68, 0.32, 0xef4444);
      // Dark volcanic basalt coastal sea stacks & warm tide pool on left
      b.box(-4.6, 0.65, -0.8, 2.6, 3.4, 2.4, 0x292524);
      b.box(-4.4, 4.05, -0.9, 1.6, 1.65, 1.5, 0x44403c);
      b.box(-4.3, 5.7, -0.9, 1.1, 0.45, 1.1, 0x15803d); // Grass tuft on sea stack
      b.box(4.5, 0.65, 0.2, 2.2, 2.1, 2.0, 0x44403c);
      b.box(4.5, 0.72, -1.6, 2.4, 0.35, 1.8, 0x2dd4bf, { opacity: 0.85 }); // Natural tide pool
      // Palm-thatched surf lookout palapa on the sunny dunes
      b.box(-1.2, 1.4, -4.0, 3.2, 0.3, 2.6, 0xb45309);
      for (const [cx, cz] of [
        [-2.5, -5.0],
        [0.1, -5.0],
        [-2.5, -3.0],
        [0.1, -3.0],
      ]) {
        b.box(cx, 1.7, cz, 0.22, 2.1, 0.22, 0x78350f);
      }
      b.box(-1.2, 3.8, -4.0, 3.8, 0.55, 3.2, 0xd97706);
      b.box(-1.2, 4.35, -4.0, 2.5, 0.45, 2.0, 0xb45309);
      // Leaning tropical coconut palms along the surf beach
      for (const [px, pz] of [
        [2.6, -4.2],
        [4.8, -4.4],
      ]) {
        b.box(px, 1.4, pz, 0.32, 3.1, 0.32, 0x78350f);
        b.box(px, 4.5, pz, 1.9, 0.45, 1.9, 0x16a34a);
        b.box(px, 4.92, pz, 1.1, 0.32, 1.1, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇸🇻 EL SALVADOR (+8)
    // ==========================================
    case 'sv10izalcovolcano': {
      // Dark volcanic ash plains & neighboring emerald Cerro Verde cloud-forest ridge
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x292524);
      // Lush green Cerro Verde forest ridge framing the left foreground
      b.box(-4.4, 0.7, 3.0, 4.6, 1.45, 5.2, 0x15803d);
      b.box(-4.8, 2.15, 3.4, 3.4, 1.15, 3.8, 0x166534);
      // Iconic Cerro Verde scenic viewing terrace looking straight at Izalco!
      b.box(-3.6, 3.3, 3.4, 2.0, 0.35, 1.8, 0xd6d3d1);
      // RAZOR-SHARP JET-BLACK SYMMETRICAL CINDER CONE OF VOLCÁN DE IZALCO (1,950 m)!
      const cone: [number, number, number, number, number, number, number][] = [
        [1.1, 0.7, -0.8, 10.2, 1.4, 9.4, 0x1c1917],
        [1.1, 2.1, -0.9, 8.6, 1.5, 8.0, 0x27272a],
        [1.1, 3.6, -1.0, 7.0, 1.55, 6.5, 0x18181b],
        [1.1, 5.15, -1.05, 5.4, 1.55, 5.1, 0x27272a],
        [1.1, 6.7, -1.1, 3.9, 1.5, 3.7, 0x1c1917],
        [1.1, 8.2, -1.1, 2.5, 1.3, 2.4, 0x18181b],
      ];
      for (const [x, y, z, sx, sy, sz, c] of cone) {
        b.box(x, y, z, sx, sy, sz, c);
      }
      // "Lighthouse of the Pacific" incandescent red-amber summit beacon crater!
      b.box(1.1, 9.3, -1.1, 1.65, 0.48, 1.55, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 1.0 });
      b.box(1.1, 9.6, -1.1, 1.0, 0.38, 0.95, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      // Subtle cooled crimson-glowing cinder streaks down the stark black flank
      b.box(1.4, 7.8, 0.25, 0.45, 1.4, 0.35, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.75 });
      b.box(1.8, 6.3, 1.05, 0.5, 1.4, 0.38, 0xdc2626, { emissive: 0xb91c1c, emissiveIntensity: 0.65 });
      // Drifting volcanic plume curling into the Pacific sky
      b.box(1.3, 10.2, -1.1, 1.35, 0.95, 1.25, 0xe2e8f0, { opacity: 0.72 });
      b.box(2.1, 11.15, -1.3, 1.9, 1.05, 1.6, 0xf1f5f9, { opacity: 0.56 });
      // Cloud-forest cedar & cypress trees on Cerro Verde ridge
      for (const [px, py, pz] of [
        [-5.6, 3.3, 4.4],
        [-5.2, 3.3, 2.2],
        [-4.2, 2.15, 0.8],
      ]) {
        b.box(px, py, pz, 0.3, 1.1, 0.3, 0x78350f);
        b.box(px, py + 1.0, pz, 1.2, 1.4, 1.2, 0x15803d);
      }
      return true;
    }

    case 'sv10elrosario': {
      // Historic Plaza Libertad paved forecourt in downtown San Salvador
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0xd6d3d1);
      b.box(0, 0.65, 3.8, 7.6, 0.38, 3.6, 0xe7e5e4);
      // Iconic mid-century raw-concrete parabolic vault of Iglesia El Rosario (1971)!
      const concrete = 0x94a3b8;
      const darkConc = 0x64748b;
      const lightConc = 0xcbd5e1;
      // Stepped curved concrete hangar ribs creating an unmistakable arched silhouette!
      const archTiers: [number, number, number][] = [
        [0.65, 9.4, 1.4],
        [2.05, 8.8, 1.35],
        [3.4, 7.8, 1.25],
        [4.65, 6.4, 1.15],
        [5.8, 4.6, 1.05],
        [6.85, 2.6, 0.85],
      ];
      for (let i = 0; i < archTiers.length; i++) {
        const [ay, aw, ah] = archTiers[i];
        b.box(0, ay, -0.8, aw, ah, 7.8, i % 2 === 0 ? concrete : lightConc);
      }
      // Sculptural iron-and-concrete entrance portal & brutalist bell tower on right
      b.box(0, 0.65, 3.18, 2.2, 2.3, 0.3, 0x1e293b);
      b.box(5.4, 0.65, 2.4, 1.25, 6.8, 1.25, darkConc);
      b.box(5.4, 7.45, 2.4, 0.25, 1.65, 0.25, 0x1e293b); // Slender steel cross
      b.box(5.4, 8.4, 2.4, 0.95, 0.2, 0.2, 0x1e293b);
      // BREATHTAKING RAINBOW PRISMATIC STAINED-GLASS BANDS slicing the concrete facade & roof!
      const rainbow = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x06b6d4, 0x3b82f6, 0xa855f7];
      for (let i = 0; i < rainbow.length; i++) {
        const col = rainbow[i];
        const rx = -3.0 + i * 1.0;
        const rh = 4.8 - Math.abs(rx) * 0.65;
        // Front prismatic stained-glass ribs
        b.box(rx, 1.4, 3.16, 0.42, rh, 0.18, col, { emissive: col, emissiveIntensity: 1.0 });
        // Roof-ridge skylight louvers glowing in rainbow progression along the vault!
        const rz = -3.8 + i * 1.05;
        b.box(0, 7.72, rz, 2.4, 0.24, 0.46, col, { emissive: col, emissiveIntensity: 1.0 });
        // Glowing rainbow light pools spilling out onto the forecourt!
        b.box(rx, 1.04, 4.4, 0.72, 0.08, 1.6, col, { emissive: col, emissiveIntensity: 0.7, opacity: 0.72 });
      }
      // Side concrete eye-shaped stained-glass clerestory windows
      for (let i = 0; i < 5; i++) {
        const col = rainbow[i + 1];
        b.box(-4.65, 2.6, -3.2 + i * 1.4, 0.2, 1.15, 0.75, col, { emissive: col, emissiveIntensity: 0.95 });
        b.box(4.65, 2.6, -3.2 + i * 1.4, 0.2, 1.15, 0.75, col, { emissive: col, emissiveIntensity: 0.95 });
      }
      return true;
    }

    case 'sv10puertadeldiablo': {
      // Verdant Panchimalco mountain crest & emerald valley slopes
      b.box(0, 0, 0, 13.4, 0.85, 12.2, 0x15803d);
      b.box(0, 0.85, -0.4, 11.4, 1.25, 9.4, 0x166534);
      // TWIN TOWERING BASALT MONOLITHS (El Chulo & El Chulón) framing the Devil's Door cleft!
      const basalt = 0x44403c;
      const darkRock = 0x292524;
      const cliffAccent = 0x57534e;
      // Left giant pinnacle (El Chulo)
      b.box(-3.6, 2.1, -0.8, 4.6, 3.2, 5.2, darkRock);
      b.box(-3.4, 5.3, -0.9, 3.9, 3.0, 4.4, basalt);
      b.box(-3.2, 8.3, -1.0, 3.0, 2.3, 3.4, cliffAccent);
      b.box(-3.1, 10.6, -1.0, 1.8, 1.1, 2.0, darkRock);
      b.box(-3.1, 11.7, -1.0, 1.5, 0.4, 1.7, 0x15803d); // Moss & shrub cap
      // Right giant pinnacle (El Chulón)
      b.box(3.6, 2.1, -0.8, 4.6, 3.2, 5.2, darkRock);
      b.box(3.4, 5.3, -0.9, 3.8, 2.9, 4.4, cliffAccent);
      b.box(3.2, 8.2, -1.0, 2.8, 2.1, 3.2, basalt);
      b.box(3.1, 10.3, -1.0, 1.6, 0.9, 1.8, darkRock);
      // Dramatic open central cleft ("Devil's Door") with stone steps climbing through!
      for (let s = 0; s < 6; s++) {
        b.box(0, 1.1 + s * 0.42, 3.4 - s * 0.65, 2.3, 0.42, 0.7, 0xd6d3d1);
      }
      // Modern cantilevered glass & steel panoramic skywalk mirador jutting out front!
      b.box(0, 2.65, 2.9, 3.4, 0.25, 2.6, 0x7dd3fc, { emissive: 0x0ea5e9, emissiveIntensity: 0.45, opacity: 0.78 });
      b.box(-1.65, 2.9, 2.9, 0.14, 0.75, 2.6, 0xe2e8f0);
      b.box(1.65, 2.9, 2.9, 0.14, 0.75, 2.6, 0xe2e8f0);
      b.box(0, 2.9, 4.18, 3.4, 0.75, 0.14, 0xbae6fd, { opacity: 0.7 });
      // Golden sunlit mist glowing straight through the natural basalt portal!
      b.box(0, 5.5, -2.8, 2.6, 2.8, 0.8, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55, opacity: 0.48 });
      // Highland trees clinging to the lower ridge
      for (const [tx, tz] of [
        [-5.2, 3.2],
        [5.2, 3.0],
        [-5.1, -3.6],
        [5.1, -3.5],
      ]) {
        b.box(tx, 1.4, tz, 0.38, 1.8, 0.38, 0x78350f);
        b.box(tx, 3.1, tz, 1.8, 0.95, 1.8, 0x22c55e);
      }
      return true;
    }

    case 'sv10conchaguagulf': {
      // Sapphire Gulf of Fonseca Pacific bay dotted with emerald volcanic islands!
      b.box(0, 0, 1.6, 13.4, 0.55, 8.8, 0x0369a1);
      b.box(0, 0.52, 2.2, 12.8, 0.14, 7.6, 0x0ea5e9, { opacity: 0.78 });
      // Golden sunrise reflection shimmering across the Gulf waters
      b.box(2.2, 0.58, 3.8, 5.6, 0.1, 2.2, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.85, opacity: 0.8 });
      // Scattered volcanic islands of the Gulf (Meanguera, Zacatillo, Isla del Tigre)
      for (const [ix, iz, iw, ih] of [
        [3.8, 3.4, 2.4, 1.35],
        [-2.8, 4.2, 1.9, 1.05],
        [0.8, 4.8, 1.6, 0.85],
      ]) {
        b.box(ix, 0.55, iz, iw, ih * 0.55, iw * 0.85, 0x166534);
        b.box(ix, 0.55 + ih * 0.55, iz, iw * 0.55, ih * 0.45, iw * 0.5, 0x22c55e);
      }
      // TWIN-PEAKED COASTAL VOLCÁN DE CONCHAGUA (1,225 m) rising dramatically behind!
      b.box(0, 0.55, -2.6, 13.0, 2.2, 6.2, 0x14532d);
      // Left summit (Cerro de la Bandera)
      b.box(-2.4, 2.75, -2.9, 6.6, 2.1, 4.8, 0x166534);
      b.box(-2.6, 4.85, -3.1, 4.6, 1.85, 3.5, 0x15803d);
      b.box(-2.7, 6.7, -3.2, 2.8, 1.25, 2.4, 0x16a34a);
      // Right summit (Cerro Ocotal)
      b.box(3.4, 2.75, -3.1, 5.4, 1.9, 4.4, 0x15803d);
      b.box(3.6, 4.65, -3.3, 3.4, 1.5, 3.0, 0x166534);
      // Iconic wooden Espíritu de la Montaña sunrise viewing deck & camp tent!
      b.box(-2.7, 7.95, -2.2, 3.0, 0.28, 2.4, 0xb45309); // Cantilevered timber deck
      b.box(-2.7, 8.23, -1.05, 3.0, 0.55, 0.14, 0x78350f); // Front wooden railing
      b.box(-3.4, 8.23, -2.8, 1.0, 0.72, 1.0, 0xf97316); // Bright sunrise camping tent
      // Glowing golden-pink dawn clouds hovering around the volcano flanks
      b.box(0.4, 5.4, -1.2, 5.2, 0.65, 1.4, 0xfde68a, { emissive: 0xf59e0b, emissiveIntensity: 0.45, opacity: 0.7 });
      b.box(-4.2, 4.4, -0.5, 3.4, 0.55, 1.3, 0xfecdd3, { opacity: 0.65 });
      return true;
    }

    case 'sv10sanandres': {
      // Verdant Zapotitán Valley Maya archaeological park lawn
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x15803d);
      b.box(0, 0.65, 0, 11.8, 0.24, 10.6, 0x22c55e);
      // Raised Classic Maya South Acropolis ceremonial platform
      b.box(-1.4, 0.89, -0.8, 7.8, 1.2, 7.2, 0xb49a78);
      b.box(-1.4, 2.09, -0.8, 7.0, 0.24, 6.4, 0xd6c7a9);
      // ICONIC STEPPED LA CAMPANA PYRAMID (Adobe & Volcanic Tuff)
      const tuff = 0xc2a878;
      const adobe = 0xa8895e;
      for (let i = 0; i < 6; i++) {
        b.box(-1.6, 2.33 + i * 0.78, -1.3, 4.8 - i * 0.62, 0.78, 4.4 - i * 0.56, i % 2 === 0 ? tuff : adobe);
      }
      // Central grand Maya staircase ascending La Campana
      for (let s = 0; s < 8; s++) {
        b.box(-1.6, 2.35 + s * 0.58, 1.15 - s * 0.2, 1.35, 0.48, 0.52, 0xe7dcc8);
      }
      // Summit masonry sanctuary ruin
      b.box(-1.6, 7.0, -1.3, 1.35, 0.85, 1.15, 0xd6c7a9);
      // Companion Structure 2 stepped platform on Acropolis plaza
      for (let i = 0; i < 3; i++) {
        b.box(-4.4, 2.33 + i * 0.6, 1.4, 2.0 - i * 0.4, 0.6, 2.0 - i * 0.4, i % 2 === 0 ? adobe : tuff);
      }
      // FAMOUS COLONIAL INDIGO OBRAJE (Stone soaking vats buried by 1658 El Playón eruption!)
      b.box(4.0, 0.89, 2.0, 3.4, 1.05, 4.0, 0x78716c);
      // Glowing deep royal-blue indigo dye pools inside the stone vats!
      b.box(4.0, 1.85, 1.1, 2.4, 0.22, 1.35, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.65 });
      b.box(4.0, 1.85, 2.9, 2.4, 0.22, 1.35, 0x312e81, { emissive: 0x4338ca, emissiveIntensity: 0.6 });
      // Tropical trees framing the Zapotitán Valley ruins
      for (const [tx, tz] of [
        [-5.2, -4.2],
        [4.6, -4.0],
        [-5.0, 4.4],
      ]) {
        b.box(tx, 0.89, tz, 0.42, 2.5, 0.42, 0x78350f);
        b.box(tx, 3.3, tz, 2.0, 1.0, 2.0, 0x166534);
      }
      return true;
    }

    case 'sv10santaanacathedral': {
      // Sunlit Parque Libertad plaza with royal palms
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0xd6d3d1);
      b.box(0, 0.62, 3.8, 9.4, 0.14, 3.8, 0xe7e5e4);
      for (const px of [-4.9, 4.9]) {
        b.box(px, 0.65, 4.2, 0.34, 3.0, 0.34, 0x78350f);
        b.box(px, 3.65, 4.2, 1.7, 0.45, 1.7, 0x16a34a);
        b.box(px, 4.08, 4.2, 1.0, 0.32, 1.0, 0x22c55e);
      }
      // DAZZLING CHALK-WHITE NEO-GOTHIC CATHEDRAL OF SANTA ANA (1906)!
      const chalk = 0xf8fafc;
      const ivory = 0xe2e8f0;
      const portalDark = 0x1e293b;
      // Stepped white cathedral base & vaulted cruciform nave
      b.box(0, 0.65, -1.2, 8.8, 0.55, 7.6, ivory);
      b.box(0, 1.2, -1.6, 6.8, 4.8, 6.4, chalk);
      b.box(0, 6.0, -1.6, 5.2, 1.2, 6.0, ivory); // High pitched Gothic roof
      b.box(0, 7.2, -1.6, 3.2, 0.85, 5.6, chalk);
      // Central Neo-Gothic gable facade with triple pointed lancet portals & rose window
      b.box(0, 1.2, 1.75, 4.2, 5.8, 0.85, chalk);
      b.box(0, 7.0, 1.75, 2.8, 1.5, 0.72, chalk);
      b.box(0, 8.5, 1.75, 1.4, 1.15, 0.6, ivory);
      b.box(0, 9.65, 1.75, 0.22, 0.9, 0.22, 0xf59e0b); // Central cross
      // Triple Gothic lancet doors
      for (const dx of [-1.25, 0.0, 1.25]) {
        const dh = dx === 0 ? 2.5 : 1.95;
        b.box(dx, 1.2, 2.2, 0.72, dh, 0.16, portalDark);
        b.box(dx, 1.2 + dh, 2.2, 0.42, 0.42, 0.16, portalDark); // Pointed arch tip
      }
      // Illuminated stained-glass Gothic rose window
      b.box(0, 5.15, 2.2, 1.35, 1.35, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.85 });
      b.box(0, 5.15, 2.25, 0.72, 0.72, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // TWIN LACY 45 m NEO-GOTHIC WHITE SPIRES!
      for (const tx of [-3.1, 3.1]) {
        b.box(tx, 1.2, 1.55, 2.1, 5.8, 2.1, chalk);
        b.box(tx, 7.0, 1.55, 2.25, 0.35, 2.25, ivory);
        b.box(tx, 7.35, 1.55, 1.65, 2.2, 1.65, chalk); // Open Gothic belfry
        b.box(tx, 7.75, 2.4, 0.65, 1.35, 0.16, portalDark);
        // Tapered spire needle & corner Gothic pinnacles
        b.box(tx, 9.55, 1.55, 1.2, 1.3, 1.2, ivory);
        b.box(tx, 10.85, 1.55, 0.72, 1.25, 0.72, chalk);
        b.box(tx, 12.1, 1.55, 0.34, 1.1, 0.34, chalk);
        b.box(tx, 13.2, 1.55, 0.18, 0.65, 0.18, 0xf59e0b); // Spire finial cross
        // Delicate corner pinnacles
        b.box(tx - 0.88, 7.35, 2.4, 0.24, 1.2, 0.24, chalk);
        b.box(tx + 0.88, 7.35, 2.4, 0.24, 1.2, 0.24, chalk);
      }
      return true;
    }

    case 'sv10alegrialagoon': {
      // Surreal luminous neon-jade / chartreuse sulfur crater waters of Laguna de Alegría!
      b.box(0, 0, 0, 13.4, 0.6, 12.2, 0x047857);
      b.box(0, 0.56, 0.3, 8.8, 0.18, 7.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.45, opacity: 0.88 });
      b.box(0, 0.68, 0.3, 5.8, 0.14, 4.8, 0x84cc16, { emissive: 0x65a30d, emissiveIntensity: 0.55, opacity: 0.85 });
      // Forested Volcán Tecapa crater walls cradling the "Emerald of America"
      b.box(0, 0.6, -4.5, 13.0, 3.4, 3.2, 0x14532d);
      b.box(0, 4.0, -4.9, 11.2, 2.2, 2.2, 0x166534);
      b.box(-5.1, 0.6, -0.2, 3.2, 2.9, 9.6, 0x15803d);
      b.box(5.1, 0.6, -0.2, 3.2, 2.8, 9.6, 0x15803d);
      b.box(0, 0.6, 4.8, 12.8, 1.15, 2.4, 0x16a34a);
      // Yellow-ochre geothermal sulfur banks & steaming volcanic fumaroles along shore!
      for (const [fx, fz] of [
        [-2.8, -2.1],
        [2.6, -1.9],
        [-2.2, 2.6],
      ]) {
        b.box(fx, 0.68, fz, 1.8, 0.55, 1.4, 0xd6d3d1);
        b.box(fx, 1.18, fz, 1.1, 0.25, 0.9, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.4 }); // Sulfur crust
        // Rising translucent geothermal steam wisps
        b.box(fx, 1.6, fz, 0.85, 1.2, 0.85, 0xf8fafc, { opacity: 0.65 });
        b.box(fx + 0.3, 2.8, fz, 1.15, 1.0, 1.0, 0xf1f5f9, { opacity: 0.5 });
      }
      // Winding cobblestone path & rustic lakeside stone lookout deck
      b.box(0, 1.75, 4.4, 3.0, 0.3, 1.4, 0xd6d3d1);
      // Coffee-highland pines & flower bushes crowning Tecapa's rim
      for (const [tx, ty, tz] of [
        [-4.5, 3.5, -3.8],
        [-1.6, 6.2, -4.6],
        [1.8, 6.2, -4.6],
        [4.6, 3.4, -3.8],
      ]) {
        b.box(tx, ty, tz, 0.34, 1.5, 0.34, 0x78350f);
        b.box(tx, ty + 1.4, tz, 1.7, 1.1, 1.7, 0x15803d);
        b.box(tx, ty + 2.4, tz, 1.0, 0.75, 1.0, 0x22c55e);
      }
      return true;
    }

    case 'sv10elpital': {
      // High-altitude 2,730 m Chalatenango cloud-forest ridge of Cerro El Pital
      b.box(0, 0, 0, 13.4, 0.9, 12.2, 0x14532d);
      b.box(0, 0.9, -0.4, 11.4, 1.5, 9.6, 0x166534);
      b.box(-0.8, 2.4, -0.8, 8.4, 1.8, 7.0, 0x15803d);
      b.box(-1.2, 4.2, -1.2, 5.4, 1.55, 4.6, 0x166534);
      // Iconic El Salvador–Honduras whitewashed stone border summit cairn (2,730 m)!
      b.box(-1.2, 5.75, -1.2, 1.65, 0.6, 1.65, 0xa8a29e);
      b.box(-1.2, 6.35, -1.2, 1.05, 1.85, 1.05, 0xf8fafc);
      b.box(-1.2, 8.2, -1.2, 0.7, 0.45, 0.7, 0x2563eb); // Blue summit marker cap
      // Iconic Peña Rajada ("Split Rock") twin jagged granite boulders on the right cliff!
      b.box(3.4, 2.4, 0.8, 2.1, 4.2, 2.6, 0x57534e);
      b.box(5.6, 2.4, 0.8, 1.8, 3.7, 2.4, 0x78716c);
      b.box(4.5, 2.4, 0.8, 0.65, 0.9, 2.2, 0xd6d3d1); // Narrow cleft stone trail
      // Colorful La Palma folk-art painted trail welcome arch in foreground!
      b.box(-1.8, 2.4, 2.8, 0.3, 2.2, 0.3, 0x78350f);
      b.box(0.6, 2.4, 2.8, 0.3, 2.2, 0.3, 0x78350f);
      b.box(-0.6, 4.45, 2.8, 2.9, 0.7, 0.32, 0xfef9c3);
      b.box(-1.4, 4.65, 2.98, 0.55, 0.35, 0.1, 0xef4444); // Folk-art colors
      b.box(-0.6, 4.65, 2.98, 0.55, 0.35, 0.1, 0xfacc15);
      b.box(0.2, 4.65, 2.98, 0.55, 0.35, 0.1, 0x0ea5e9);
      // Towering cool-climate conifer pines & cypresses blanketing El Pital!
      for (const [px, py, pz, ph] of [
        [-4.8, 2.4, -2.6, 3.6],
        [-3.6, 4.2, -3.2, 3.2],
        [1.4, 4.2, -3.2, 3.4],
        [-5.2, 0.9, 2.6, 3.8],
        [3.6, 0.9, -3.6, 3.5],
      ]) {
        b.box(px, py, pz, 0.34, ph * 0.55, 0.34, 0x78350f);
        b.box(px, py + ph * 0.35, pz, 1.7, 1.2, 1.7, 0x14532d);
        b.box(px, py + ph * 0.68, pz, 1.2, 1.1, 1.2, 0x166534);
        b.box(px, py + ph * 0.95, pz, 0.65, 0.9, 0.65, 0x15803d);
      }
      // Drifting white high-altitude cloud seas hugging the summit!
      b.box(-3.8, 6.4, 1.8, 3.8, 0.6, 1.8, 0xf8fafc, { opacity: 0.68 });
      b.box(2.8, 7.2, -1.6, 4.2, 0.65, 1.8, 0xf1f5f9, { opacity: 0.62 });
      return true;
    }

    // ==========================================
    // 🇧🇿 BELIZE (+8)
    // ==========================================
    case 'bz10altunha': {
      // Sunlit emerald ceremonial lawns of Altun Ha Plaza B
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x15803d);
      b.box(0, 0.65, 0.4, 11.4, 0.24, 10.2, 0x22c55e);
      // Ancient Maya limestone plaza floor & low altar platforms
      b.box(0, 0.89, 1.6, 9.6, 0.22, 6.2, 0xd6d3d1);
      // ICONIC TEMPLE OF THE MASONRY ALTARS (Structure B-4, 16 m — Belize's national emblem!)
      const limestone = 0xe7e5e4;
      const warmStone = 0xd6d3d1;
      const agedStone = 0xa8a29e;
      for (let i = 0; i < 7; i++) {
        b.box(0, 1.11 + i * 0.86, -1.4, 7.2 - i * 0.72, 0.86, 5.4 - i * 0.54, i % 2 === 0 ? limestone : warmStone);
      }
      // Signature wide split-tier central staircase ascending the sunlit facade
      for (let s = 0; s < 10; s++) {
        b.box(0, 1.15 + s * 0.6, 1.45 - s * 0.2, 2.35, 0.52, 0.58, 0xf5f5f4);
      }
      // Iconic masonry summit sacrificial altar & gleaming emerald JADE KINICH AHAU relic glow!
      b.box(0, 7.13, -1.4, 2.4, 0.95, 2.0, agedStone);
      b.box(0, 8.08, -1.4, 1.1, 0.65, 1.1, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.9 }); // Giant Jade Sun God emblem!
      b.box(0, 8.73, -1.4, 0.55, 0.35, 0.55, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 1.0 });
      // Flanking Plaza B stepped stone range platforms
      b.box(-4.6, 1.11, 2.6, 2.2, 1.45, 3.8, warmStone);
      b.box(-4.6, 2.56, 2.6, 1.5, 0.65, 2.8, limestone);
      b.box(4.6, 1.11, 2.6, 2.2, 1.45, 3.8, warmStone);
      b.box(4.6, 2.56, 2.6, 1.5, 0.65, 2.8, limestone);
      // Surrounding Belize broadleaf jungle trees framing the plazas
      for (const [tx, tz] of [
        [-5.3, -4.0],
        [5.3, -4.0],
        [-5.2, -1.2],
        [5.2, -1.2],
      ]) {
        b.box(tx, 0.89, tz, 0.44, 3.2, 0.44, 0x78350f);
        b.box(tx, 4.0, tz, 2.1, 1.1, 2.1, 0x166534);
        b.box(tx, 5.0, tz, 1.3, 0.65, 1.3, 0x22c55e);
      }
      return true;
    }

    case 'bz10atmcave': {
      // Crystal turquoise subterranean Xibalba river emerging from Tapir Mountain!
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0284c7);
      b.box(0, 0.52, 2.2, 7.6, 0.14, 7.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35, opacity: 0.84 });
      // Iconic hourglass limestone cavern portal of Actun Tunichil Muknal (ATM)!
      const karst = 0x57534e;
      const darkKarst = 0x44403c;
      const calcite = 0xe7e5e4;
      b.box(-4.6, 0.55, -0.8, 4.2, 7.0, 9.2, karst);
      b.box(4.6, 0.55, -0.8, 4.2, 7.0, 9.2, karst);
      // Pinching hourglass stone buttresses at cave entrance
      b.box(-2.4, 2.4, 2.6, 1.6, 3.2, 2.2, darkKarst);
      b.box(2.4, 2.4, 2.6, 1.6, 3.2, 2.2, darkKarst);
      b.box(0, 0.55, -4.7, 7.6, 7.2, 2.4, darkKarst); // Deep interior Cathedral wall
      b.box(0, 6.9, -0.9, 13.0, 1.75, 8.6, 0x78716c); // Massive karst roof
      b.box(0, 8.65, -1.0, 11.6, 0.85, 7.4, 0x166534); // Tapir Mountain jungle atop cavern
      // Glittering crystal-calcite stalactite curtains & cathedral columns
      for (const [sx, sz, sh] of [
        [-1.6, 0.8, 2.6],
        [0.0, 1.2, 2.2],
        [1.7, 0.6, 2.7],
        [-1.1, -1.4, 2.8],
        [1.2, -1.6, 2.5],
      ]) {
        b.box(sx, 6.9 - sh, sz, 0.44, sh, 0.44, calcite, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
        b.box(sx, 6.9 - sh - 0.38, sz, 0.22, 0.42, 0.22, 0xffffff, { emissive: 0x7dd3fc, emissiveIntensity: 0.75 });
      }
      // Interior dry Cathedral ritual ledge with calcified Classic Maya ceramic vessels!
      b.box(0, 1.55, -2.5, 5.4, 1.0, 3.0, 0x78716c);
      b.box(0, 2.55, -2.4, 4.6, 0.28, 2.4, 0xd6d3d1);
      for (const [px, pz, col] of [
        [-1.4, -2.2, 0xb45309],
        [-0.3, -1.9, 0xf8fafc],
        [0.9, -2.3, 0xc2410c],
        [1.7, -1.8, 0xfef3c7],
      ]) {
        b.box(px, 2.83, pz, 0.62, 0.65, 0.62, col, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
        b.box(px, 3.48, pz, 0.36, 0.26, 0.36, 0xf8fafc, { emissive: 0x7dd3fc, emissiveIntensity: 0.7 });
      }
      // Explorer wading into the illuminated emerald cave portal with bright headlamp beam!
      b.box(0, 0.8, 4.1, 0.45, 0.7, 0.45, 0xf97316);
      b.box(0, 1.5, 4.1, 0.38, 0.3, 0.38, 0xfacc15); // Helmet
      b.box(0, 1.6, 3.85, 0.24, 0.22, 0.24, 0xffffff, { emissive: 0xfef08a, emissiveIntensity: 1.0 });
      // Tapir Mountain rainforest trees on the karst roof
      for (const [tx, tz] of [
        [-4.0, -1.6],
        [0.2, -2.4],
        [4.0, -1.5],
      ]) {
        b.box(tx, 9.5, tz, 0.42, 1.8, 0.42, 0x78350f);
        b.box(tx, 11.2, tz, 2.1, 0.95, 2.1, 0x15803d);
      }
      return true;
    }

    case 'bz10baronbliss': {
      // Sparkling Caribbean harbor waters of Belize City & Haulover Creek mouth
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0284c7);
      b.box(0, 0.52, 0.8, 12.8, 0.14, 10.6, 0x22d3ee, { opacity: 0.78 });
      // Stone seawall promenade of Fort George Point jutting into the bay
      b.box(-0.8, 0.55, -1.2, 8.8, 0.95, 7.4, 0x94a3b8);
      b.box(-0.8, 1.5, -1.2, 8.2, 0.24, 6.8, 0xe2e8f0);
      b.box(-3.6, 1.74, -2.2, 2.6, 0.2, 4.2, 0x16a34a); // Seaside park lawn
      // ICONIC RED-AND-WHITE BARON BLISS LIGHTHOUSE (1885)!
      const red = 0xdc2626;
      const white = 0xf8fafc;
      b.box(-1.2, 1.74, -1.4, 2.6, 1.55, 2.6, white); // Octagonal-style base
      b.box(-1.2, 2.0, -0.08, 0.65, 1.15, 0.14, 0x1e293b); // Entry doorway
      b.box(-1.2, 3.29, -1.4, 2.1, 1.85, 2.1, red); // Bold crimson band
      b.box(-1.2, 5.14, -1.4, 1.75, 1.9, 1.75, white); // Crisp white band
      b.box(-1.2, 7.04, -1.4, 1.45, 1.55, 1.45, red); // Upper red collar
      // Gallery deck, glowing glass lantern room & crimson dome finial
      b.box(-1.2, 8.59, -1.4, 2.15, 0.32, 2.15, white);
      b.box(-1.2, 8.91, -1.4, 1.25, 1.3, 1.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0, opacity: 0.92 });
      b.box(-1.2, 10.21, -1.4, 1.45, 0.55, 1.45, red);
      b.box(-1.2, 10.76, -1.4, 0.3, 0.85, 0.3, white);
      // Iconic white granite seafront Tomb Monument of Baron Bliss facing the harbor!
      b.box(2.1, 1.74, 0.8, 2.2, 0.55, 1.8, 0xd6d3d1);
      b.box(2.1, 2.29, 0.8, 1.45, 1.15, 1.15, 0xf8fafc);
      b.box(2.1, 3.44, 0.8, 0.85, 0.45, 0.85, 0xe2e8f0);
      // Colorful seafront "BELIZE" rainbow landmark blocks along the seawall!
      const signCols = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x0ea5e9, 0xa855f7];
      for (let i = 0; i < signCols.length; i++) {
        b.box(-3.6 + i * 0.72, 1.74, 1.75, 0.54, 0.95, 0.28, signCols[i]);
      }
      // Caribbean sailboat gliding past Fort George Point
      b.box(3.8, 0.68, 4.1, 2.4, 0.42, 0.95, 0xf8fafc);
      b.box(3.8, 1.1, 4.1, 0.16, 2.6, 0.16, 0x78350f);
      b.box(4.35, 1.45, 4.1, 1.1, 1.9, 0.14, 0xfef3c7);
      return true;
    }

    case 'bz10cockscomb': {
      // Broadleaf rainforest floor & clear turquoise Ben's Bluff creek pool
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x14532d);
      b.box(1.4, 0.58, 3.4, 6.2, 0.16, 4.6, 0x06b6d4, { opacity: 0.84 });
      b.box(1.4, 0.66, 3.4, 4.2, 0.12, 3.0, 0x22d3ee, { opacity: 0.82 });
      // DRAMATIC JAGGED GRANITE MASSIF OF VICTORIA PEAK (1,120 m) & COCKSCOMB CREST!
      b.box(0, 0.65, -2.8, 12.8, 2.4, 6.0, 0x166534);
      b.box(-0.6, 3.05, -3.4, 9.6, 2.2, 4.4, 0x15803d);
      // Iconic sawtooth granitic twin spires piercing the emerald rainforest!
      b.box(-2.4, 5.25, -3.8, 3.6, 2.6, 2.8, 0x57534e);
      b.box(-2.6, 7.85, -3.9, 2.2, 2.1, 2.0, 0x78716c);
      b.box(-2.7, 9.95, -4.0, 1.1, 1.25, 1.1, 0xa8a29e); // Victoria Peak summit tooth
      b.box(1.6, 5.25, -3.7, 3.2, 2.1, 2.6, 0x44403c);
      b.box(1.7, 7.35, -3.8, 1.8, 1.5, 1.8, 0x78716c);
      // Cascading Ben's Bluff whitewater waterfall tumbling down mossy granite ledges!
      b.box(1.4, 0.65, 0.2, 3.6, 3.6, 2.6, 0x57534e);
      b.box(1.4, 1.0, 1.52, 1.35, 3.2, 0.34, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.88 });
      b.box(1.4, 0.72, 1.85, 2.2, 0.35, 0.85, 0xf8fafc, { opacity: 0.9 }); // Waterfall mist spray
      // Iconic golden-spotted Belizean Jaguar poised atop a mossy creek boulder!
      b.box(-3.1, 0.65, 2.8, 2.2, 1.15, 1.9, 0x78716c); // Mossy granite boulder
      b.box(-3.1, 1.8, 2.8, 1.35, 0.62, 0.58, 0xd97706); // Jaguar body
      b.box(-2.35, 2.05, 2.8, 0.48, 0.45, 0.46, 0xf59e0b); // Jaguar head
      b.box(-3.8, 1.9, 2.8, 0.55, 0.16, 0.16, 0xb45309); // Tail
      b.box(-3.2, 2.1, 3.1, 0.2, 0.2, 0.08, 0x1c1917); // Rosette spot
      b.box(-2.8, 2.0, 3.1, 0.2, 0.2, 0.08, 0x1c1917);
      // Towering rainforest mahogany & ceiba trees framing the sanctuary
      for (const [tx, ty, tz] of [
        [-5.2, 0.65, 0.8],
        [-5.0, 0.65, 4.2],
        [5.0, 0.65, 1.0],
        [5.1, 0.65, 4.4],
      ]) {
        b.box(tx, ty, tz, 0.46, 3.6, 0.46, 0x78350f);
        b.box(tx, ty + 3.5, tz, 2.3, 1.15, 2.3, 0x15803d);
        b.box(tx, ty + 4.5, tz, 1.4, 0.7, 1.4, 0x22c55e);
      }
      return true;
    }

    case 'bz10cerrospyramid': {
      // Shimmering turquoise waters of Corozal Bay wrapping the ancient peninsula!
      b.box(0, 0, 1.4, 13.4, 0.55, 9.2, 0x0284c7);
      b.box(0, 0.52, 2.0, 12.8, 0.14, 8.0, 0x22d3ee, { opacity: 0.82 });
      // Sandy palm-lined coastal peninsula of Cerros
      b.box(0, 0.55, -2.4, 11.4, 0.85, 6.8, 0xfde68a);
      b.box(0, 1.4, -2.6, 9.8, 0.45, 5.8, 0x16a34a);
      // ICONIC 22 m LATE PRECLASSIC WATERSIDE PYRAMID (Structure 4 & Solar Mask Temple 5C)!
      const limestone = 0xe7e5e4;
      const warmStone = 0xd6cfc2;
      for (let i = 0; i < 7; i++) {
        b.box(-0.6, 1.85 + i * 0.9, -2.6, 6.4 - i * 0.68, 0.9, 4.8 - i * 0.5, i % 2 === 0 ? limestone : warmStone);
      }
      // Steep waterside central Maya staircase facing Corozal Bay
      for (let s = 0; s < 10; s++) {
        b.box(-0.6, 1.9 + s * 0.62, -0.05 - s * 0.18, 1.6, 0.5, 0.54, 0xf5f5f4);
      }
      // Carved golden-ochre Late Preclassic Solar Stucco Masks flanking the lower stairs!
      for (const mx of [-2.15, 0.95]) {
        b.box(mx, 2.4, -0.25, 1.15, 1.25, 0.34, 0xd97706);
        b.box(mx, 2.65, -0.06, 0.72, 0.55, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(mx, 4.2, -0.85, 0.95, 1.05, 0.3, 0xb45309);
      }
      // Summit Preclassic sanctuary temple & panoramic viewing terrace
      b.box(-0.6, 8.15, -2.6, 1.85, 1.05, 1.55, limestone);
      b.box(-0.6, 8.35, -1.8, 0.55, 0.68, 0.16, 0x1c1917);
      // Ancient Maya coastal canoe dock & hand-carved jade-trading dugout canoe on Corozal Bay!
      b.box(3.4, 0.9, 1.6, 1.2, 0.22, 2.6, 0x92400e);
      b.box(-1.6, 0.68, 3.6, 3.2, 0.36, 0.85, 0x78350f);
      b.box(-1.6, 1.0, 3.6, 0.55, 0.55, 0.55, 0x10b981); // Jade trade cargo
      // Swaying coconut palms framing the bayfront ruins
      for (const [px, pz] of [
        [-4.9, 0.2],
        [4.5, -0.4],
        [4.2, -4.4],
      ]) {
        b.box(px, 1.4, pz, 0.32, 3.1, 0.32, 0x78350f);
        b.box(px, 4.5, pz, 1.85, 0.45, 1.85, 0x16a34a);
        b.box(px, 4.92, pz, 1.1, 0.3, 1.1, 0x22c55e);
      }
      return true;
    }

    case 'bz10lubaantun': {
      // Lush emerald Toledo cacao-belt hilltop ridge in southern Belize
      b.box(0, 0, 0, 13.4, 0.75, 12.2, 0x14532d);
      b.box(0, 0.75, -0.4, 11.4, 0.95, 9.8, 0x15803d);
      b.box(0, 1.7, -0.4, 9.6, 0.35, 8.2, 0x16a34a);
      // UNIQUE MORTARLESS DRY-FITTED SLATE & LIMESTONE ROUNDED-CORNER TEMPLES!
      const slate = 0x64748b;
      const dryLimestone = 0x94a3b8;
      const mossStone = 0x4d7c0f;
      // Main Structure 10 rounded-corner stepped pyramid (achieved with recessed corner chamfer layers)
      for (let i = 0; i < 6; i++) {
        const w = 5.4 - i * 0.65;
        const d = 4.6 - i * 0.55;
        const col = i % 2 === 0 ? slate : dryLimestone;
        b.box(-1.6, 2.05 + i * 0.78, -1.5, w, 0.78, d - 0.65, col);
        b.box(-1.6, 2.05 + i * 0.78, -1.5, w - 0.65, 0.78, d, col);
      }
      // Subtle mossy ledges & mysterious glowing crystal relic emblem at summit!
      b.box(-1.6, 6.73, -1.5, 1.7, 0.35, 1.5, mossStone);
      b.box(-1.6, 7.08, -1.5, 0.62, 0.65, 0.62, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.95, opacity: 0.88 });
      // Companion Structure 12 dry-stone terraced platform on right
      for (let i = 0; i < 4; i++) {
        const w = 3.6 - i * 0.55;
        const d = 3.4 - i * 0.5;
        b.box(3.0, 2.05 + i * 0.72, -1.2, w, 0.72, d - 0.45, i % 2 === 0 ? dryLimestone : slate);
        b.box(3.0, 2.05 + i * 0.72, -1.2, w - 0.45, 0.72, d, i % 2 === 0 ? dryLimestone : slate);
      }
      // Famous Toledo Classic Maya Ballcourt in foreground plaza
      b.box(0.5, 2.05, 2.4, 5.2, 0.25, 2.6, 0xcbd5e1);
      b.box(-1.8, 2.3, 2.4, 1.15, 1.25, 2.5, slate);
      b.box(2.8, 2.3, 2.4, 1.15, 1.25, 2.5, slate);
      b.box(0.5, 2.3, 2.4, 0.6, 0.14, 0.6, 0xd97706); // Carved ballcourt center marker
      // Towering Toledo rainforest & cacao trees framing the hilltop
      for (const [tx, tz] of [
        [-5.2, -3.6],
        [5.2, -3.6],
        [-5.1, 3.6],
        [5.1, 3.6],
      ]) {
        b.box(tx, 1.7, tz, 0.42, 3.0, 0.42, 0x78350f);
        b.box(tx, 4.6, tz, 2.2, 1.05, 2.2, 0x166534);
        b.box(tx, 5.5, tz, 1.3, 0.65, 1.3, 0x22c55e);
      }
      return true;
    }

    case 'bz10tobaccocaye': {
      // Deep cobalt reef drop-off on front/left & electric-cyan UNESCO Barrier Reef shallows!
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0369a1);
      b.box(0.8, 0.52, -0.6, 11.4, 0.14, 10.4, 0x22d3ee, { opacity: 0.84 });
      b.box(1.0, 0.58, -0.6, 8.8, 0.12, 8.0, 0x67e8f9, { opacity: 0.78 });
      // Living brain-coral & elkhorn coral barrier reef gardens along the turquoise drop-off!
      for (const [cx, cz, col] of [
        [-4.6, 3.8, 0xf97316],
        [-3.2, 4.5, 0xec4899],
        [-1.4, 4.6, 0xfacc15],
        [-5.0, 1.6, 0xa855f7],
        [1.8, 4.5, 0xf43f5e],
      ]) {
        b.box(cx, 0.58, cz, 1.35, 0.48, 1.15, col);
      }
      // Graceful sea turtle gliding beside the coral wall!
      b.box(-3.6, 0.72, 2.8, 0.82, 0.24, 0.68, 0x15803d);
      b.box(-3.1, 0.7, 2.8, 0.28, 0.18, 0.24, 0x22c55e);
      // Powdery white 5-acre egg-shaped sand cay of Tobacco Caye!
      b.box(-0.6, 0.55, -1.0, 6.8, 0.65, 5.8, 0xfef3c7);
      b.box(-0.6, 1.2, -1.0, 5.4, 0.28, 4.4, 0xfffbeb);
      // Colorful wooden overwater timber cabanas cantilevered right over the turquoise reef!
      b.box(3.4, 1.15, 0.4, 4.2, 0.22, 1.2, 0xb45309); // Wooden pier walkway
      for (const [hx, hz, wall, roof] of [
        [4.2, -1.5, 0x38bdf8, 0xef4444], // Sky blue cabana
        [4.4, 1.8, 0xfde047, 0x0f766e], // Lemon yellow cabana
        [-1.8, -1.8, 0xfb7185, 0x1d4ed8], // Coral beach cabin
      ]) {
        b.box(hx - 0.75, 0.55, hz - 0.75, 0.18, 0.95, 0.18, 0x78350f);
        b.box(hx + 0.75, 0.55, hz - 0.75, 0.18, 0.95, 0.18, 0x78350f);
        b.box(hx - 0.75, 0.55, hz + 0.75, 0.18, 0.95, 0.18, 0x78350f);
        b.box(hx + 0.75, 0.55, hz + 0.75, 0.18, 0.95, 0.18, 0x78350f);
        b.box(hx, 1.4, hz, 2.1, 1.65, 1.9, wall);
        b.box(hx, 3.05, hz, 2.45, 0.48, 2.2, roof);
        b.box(hx, 3.53, hz, 1.5, 0.36, 1.35, roof);
        b.box(hx, 2.1, hz + 0.96, 0.6, 0.65, 0.12, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Leaning coconut palms & colorful woven hammock on the tiny sand islet
      for (const [px, pz] of [
        [-2.8, 0.6],
        [0.4, -2.6],
        [1.1, 0.7],
      ]) {
        b.box(px, 1.48, pz, 0.3, 3.2, 0.3, 0x78350f);
        b.box(px, 4.65, pz, 1.95, 0.45, 1.95, 0x16a34a);
        b.box(px, 5.08, pz, 1.15, 0.32, 1.15, 0x22c55e);
      }
      b.box(-0.9, 2.1, 0.65, 2.8, 0.22, 0.55, 0xf97316); // Bright beach hammock
      return true;
    }

    case 'bz10bigrockfalls': {
      // Crystal emerald plunge basin & river gorge of Mountain Pine Ridge!
      b.box(0, 0, 1.6, 13.4, 0.55, 8.8, 0x0f766e);
      b.box(0, 0.52, 2.2, 10.6, 0.14, 7.2, 0x14b8a6, { opacity: 0.84 });
      b.box(0, 0.6, 2.0, 6.2, 0.12, 4.4, 0x2dd4bf, { opacity: 0.8 });
      // Ancient Paleozoic copper-bronze stepped granite gorge cliffs (46 m falls)!
      const bronzeGranite = 0x92400e;
      const warmGranite = 0xb45309;
      const darkGranite = 0x78350f;
      // Rear towering stepped granite waterfall cliff
      b.box(0, 0.55, -3.4, 13.0, 3.0, 5.0, darkGranite);
      b.box(0, 3.55, -4.0, 12.2, 2.6, 3.8, bronzeGranite);
      b.box(0, 6.15, -4.5, 11.4, 2.1, 2.8, warmGranite);
      b.box(0, 8.25, -4.6, 11.0, 0.65, 2.6, 0x15803d); // Highland pine plateau rim
      // Side granite gorge walls framing the amphitheater
      b.box(-5.2, 0.55, 0.8, 3.0, 4.4, 6.8, bronzeGranite);
      b.box(5.2, 0.55, 0.8, 3.0, 4.0, 6.8, darkGranite);
      // DRAMATIC 46 m MULTI-TIERED WHITEWATER WATERFALL plunging down bronze granite ledges!
      b.box(0, 6.4, -2.9, 2.4, 1.9, 0.55, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.9 });
      b.box(0, 3.7, -2.0, 2.8, 2.75, 0.58, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5, opacity: 0.9 });
      b.box(0, 0.75, -0.85, 3.2, 3.0, 0.65, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.55, opacity: 0.92 });
      // Foaming white plunge pool splash & misty spray clouds
      b.box(0, 0.7, -0.1, 4.2, 0.48, 1.5, 0xf8fafc, { opacity: 0.9 });
      b.box(0, 1.25, 0.1, 3.0, 0.55, 1.0, 0xffffff, { opacity: 0.65 });
      // Colossal sun-warmed granite sunbathing boulders inside the emerald pool!
      b.box(-2.8, 0.55, 3.4, 2.2, 1.25, 1.9, warmGranite);
      b.box(2.9, 0.55, 2.8, 2.0, 1.15, 1.8, bronzeGranite);
      b.box(1.4, 0.55, 4.5, 1.5, 0.85, 1.4, 0xa8a29e);
      // Iconic wooden descent stairs clinging to the left granite gorge wall
      for (let s = 0; s < 5; s++) {
        b.box(-3.6, 1.4 + s * 0.65, 2.2 - s * 0.6, 1.1, 0.25, 0.75, 0xd97706);
      }
      // Tall Caribbean highland pines crowning Mountain Pine Ridge!
      for (const [px, py, pz] of [
        [-4.6, 8.9, -4.6],
        [-2.0, 8.9, -4.8],
        [2.2, 8.9, -4.8],
        [4.6, 8.9, -4.6],
        [-5.2, 4.95, 1.6],
        [5.2, 4.55, 1.8],
      ]) {
        b.box(px, py, pz, 0.32, 1.8, 0.32, 0x78350f);
        b.box(px, py + 1.5, pz, 1.6, 1.1, 1.6, 0x166534);
        b.box(px, py + 2.45, pz, 1.1, 0.95, 1.1, 0x15803d);
        b.box(px, py + 3.25, pz, 0.55, 0.75, 0.55, 0x22c55e);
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
