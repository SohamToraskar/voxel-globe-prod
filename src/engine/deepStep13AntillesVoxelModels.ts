import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 13 Batch 2 — Dominica (+8), Haiti (+8), Antigua and Barbuda (+8), St. Kitts and Nevis (+8) = 32 models
export function buildDeepStep13AntillesVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇩🇲 DOMINICA (+8)
    // ==========================================
    case 'dm13fortshirley': {
      // Prince Rupert Bay turquoise water along front-right & volcanic Cabrits headland
      b.box(0, 0, 2.8, 9.6, 0.35, 3.4, 0x0284c7);
      b.box(0, 0.32, 3.0, 9.2, 0.12, 2.8, 0x22d3ee, { opacity: 0.72 });
      // Lush Cabrits peninsula green plateau & basalt cliff
      b.box(0, 0, -1.2, 9.6, 0.85, 6.4, 0x15803d);
      b.box(0, 0.85, -1.4, 8.6, 0.75, 5.4, 0x57534e);
      b.box(0, 1.6, -1.3, 8.2, 0.35, 5.0, 0x16a34a);
      // Seaward cut-stone bastion parapet & crenellations
      const stone = 0x78716c;
      const trim = 0xa8a29e;
      b.box(0, 1.95, 1.15, 7.6, 0.85, 0.65, stone);
      for (const mx of [-3.2, -1.6, 0, 1.6, 3.2]) {
        b.box(mx, 2.8, 1.15, 0.85, 0.32, 0.65, trim);
      }
      // Four 18th-century iron coastal cannons pointing over Prince Rupert Bay
      for (const cx of [-2.4, -0.8, 0.8, 2.4]) {
        b.box(cx, 2.05, 0.6, 0.45, 0.35, 0.55, 0x78350f);
        b.box(cx, 2.38, 1.05, 0.24, 0.24, 1.05, 0x1c1917);
      }
      // Restored Georgian volcanic-stone Officers' Quarters hall
      b.box(0, 1.95, -1.8, 5.8, 1.15, 2.6, stone);
      // Ground-floor arched stone arcade piers
      for (const ax of [-2.4, -1.2, 0, 1.2, 2.4]) {
        b.box(ax, 1.95, -0.45, 0.36, 1.15, 0.36, trim);
      }
      // Upper story hall & luminous Georgian windows
      b.box(0, 3.1, -1.7, 5.6, 1.3, 2.8, 0xd6d3d1);
      for (const wx of [-1.8, -0.6, 0.6, 1.8]) {
        b.box(wx, 3.45, -0.25, 0.52, 0.68, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Stepped red-shingled hipped roof
      b.box(0, 4.4, -1.7, 6.2, 0.38, 3.3, 0x991b1b);
      b.box(0, 4.78, -1.7, 5.0, 0.42, 2.3, 0xb91c1c);
      b.box(0, 5.2, -1.7, 3.6, 0.35, 1.3, 0x991b1b);
      // Garrison flagstaff & Cabrits dry-forest trees
      b.box(-3.5, 1.95, -0.8, 0.14, 3.2, 0.14, 0xe7e5e4);
      b.box(-3.05, 4.55, -0.8, 0.85, 0.45, 0.1, 0x15803d);
      for (const [tx, tz] of [[-3.7, -2.6], [3.7, -2.5], [3.6, 0.2]]) {
        b.box(tx, 1.95, tz, 0.3, 1.3, 0.3, 0x78350f);
        b.box(tx, 3.15, tz, 1.25, 0.75, 1.25, 0x15803d);
      }
      return true;
    }

    case 'dm13indianriver': {
      // Mirror-calm emerald-dark Indian River winding down the center
      b.box(0, 0, 0, 10.2, 0.55, 9.6, 0x0f766e);
      b.box(0, 0.52, 0, 4.4, 0.14, 9.4, 0x115e59, { opacity: 0.88 });
      // Lush mossy riverbanks & rainforest undergrowth on left & right
      b.box(-3.7, 0.55, 0, 2.8, 0.72, 9.4, 0x166534);
      b.box(3.7, 0.55, 0, 2.8, 0.72, 9.4, 0x166534);
      b.box(-4.2, 1.27, -2.4, 1.6, 1.2, 4.2, 0x14532d);
      b.box(4.2, 1.27, 2.2, 1.6, 1.2, 4.2, 0x14532d);
      // Sculptural bwa mang (bloodwood) buttress-root mangrove trunks & overarching tunnel canopy
      const rootBark = 0x5c3a21;
      const rootDark = 0x3f2614;
      const leaf1 = 0x15803d;
      const leaf2 = 0x16a34a;
      for (const rz of [-3.0, -0.4, 2.2]) {
        // Left giant buttress roots arching into the river
        b.box(-3.2, 0.9, rz, 0.75, 3.8, 0.75, rootBark);
        b.box(-2.45, 0.65, rz + 0.3, 0.85, 1.6, 0.32, rootDark);
        b.box(-2.55, 0.55, rz - 0.35, 0.75, 1.3, 0.3, rootBark);
        // Right giant buttress roots arching into the river
        b.box(3.2, 0.9, rz + 0.4, 0.75, 3.8, 0.75, rootBark);
        b.box(2.45, 0.65, rz + 0.1, 0.85, 1.5, 0.32, rootDark);
        // Arching upper mangrove boughs forming a living cathedral tunnel
        b.box(-1.7, 4.4, rz, 2.6, 0.55, 1.1, rootBark);
        b.box(1.7, 4.4, rz + 0.3, 2.6, 0.55, 1.1, rootBark);
        b.box(0, 4.95, rz + 0.15, 5.4, 0.85, 1.85, leaf1);
        b.box(-2.6, 4.2, rz, 2.2, 1.25, 2.1, leaf2);
        b.box(2.6, 4.2, rz + 0.3, 2.2, 1.25, 2.1, leaf2);
      }
      // Hanging liana vines dropping from the canopy arch
      for (const [vx, vz, vh] of [[-1.3, -1.6, 1.8], [1.2, 0.8, 2.1], [-0.9, 2.4, 1.5], [0.9, -2.5, 1.9]]) {
        b.box(vx, 4.8 - vh, vz, 0.12, vh, 0.12, 0x22c55e);
      }
      // Rustic stilted riverside Bush Bar hut on right bank
      for (const [px, pz] of [[2.6, -2.8], [4.2, -2.8], [2.6, -1.2], [4.2, -1.2]]) {
        b.box(px, 0.6, pz, 0.2, 1.15, 0.2, 0x78350f);
      }
      b.box(3.4, 1.75, -2.0, 2.0, 0.2, 2.0, 0x92400e);
      b.box(3.4, 1.95, -2.0, 1.7, 1.1, 1.7, 0x78350f);
      b.box(3.4, 3.05, -2.0, 2.3, 0.45, 2.3, 0xa16207);
      b.box(3.4, 3.5, -2.0, 1.4, 0.35, 1.4, 0x854d0e);
      b.box(2.5, 2.35, -2.0, 0.26, 0.32, 0.26, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Bright painted wooden rowboat gliding down the middle of the river
      b.box(-0.2, 0.44, 1.3, 0.95, 0.34, 2.4, 0xdc2626);
      b.box(-0.2, 0.65, 1.3, 0.72, 0.14, 1.9, 0xfacc15);
      b.box(-0.95, 0.68, 1.2, 0.95, 0.1, 0.12, 0xd97706); // Left oar
      b.box(0.55, 0.68, 1.2, 0.95, 0.1, 0.12, 0xd97706); // Right oar
      return true;
    }

    case 'dm13kalinagoaute': {
      // Wild Atlantic turquoise surf crashing against eastern cliffs
      b.box(3.2, 0, 0, 3.8, 0.65, 9.6, 0x0369a1);
      b.box(2.4, 0.62, 0.4, 1.4, 0.24, 8.8, 0xf0f9ff, { opacity: 0.85 });
      // Dramatic dark-basalt windward sea cliff & lush terraced Kalinago plateau
      b.box(-1.5, 0, 0, 7.0, 1.75, 9.4, 0x44403c);
      b.box(-1.7, 1.75, 0, 6.4, 0.48, 8.8, 0x15803d);
      b.box(-4.1, 2.23, -2.2, 1.8, 1.5, 4.6, 0x166534); // Forested ridge behind village
      b.box(-2.0, 2.23, -0.4, 5.0, 0.22, 6.6, 0xb45309); // Warm packed-earth village plaza
      // Grand A-frame thatched Karbet communal meeting hall
      const post = 0x78350f;
      const thatch = 0xa16207;
      const thatchDark = 0x854d0e;
      for (const [px, pz] of [[-3.6, -2.5], [-3.6, 1.1], [-0.4, -2.5], [-0.4, 1.1], [-2.0, -2.5], [-2.0, 1.1]]) {
        b.box(px, 2.45, pz, 0.28, 1.65, 0.28, post);
      }
      // Warm ceremonial hearth glow inside the open-air Karbet
      b.box(-2.0, 2.45, -0.7, 0.65, 0.38, 0.65, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.85 });
      // Steeply pitched woven palm-thatch roof tiers
      for (let i = 0; i < 6; i++) {
        const w = 4.5 - i * 0.68;
        b.box(-2.0, 4.0 + i * 0.42, -0.7, w, 0.44, 4.8 - i * 0.16, i % 2 === 0 ? thatch : thatchDark);
      }
      b.box(-2.0, 6.53, -0.7, 0.32, 0.28, 3.8, 0x451a03); // Ridge beam
      // Hand-carved gommier wooden dugout canoe on coastal trestles
      b.box(-0.6, 2.45, 2.8, 2.6, 0.38, 0.72, 0x92400e);
      b.box(-0.6, 2.73, 2.8, 2.1, 0.16, 0.44, 0x451a03);
      // Secondary small cassava hearth pavilion & swaying Atlantic palms
      b.box(-3.6, 2.45, 2.9, 1.5, 1.0, 1.5, 0x78350f);
      b.box(-3.6, 3.45, 2.9, 1.9, 0.45, 1.9, thatch);
      b.box(-3.6, 3.9, 2.9, 1.0, 0.35, 1.0, thatchDark);
      for (const [tx, tz] of [[0.7, -3.4], [0.8, 3.2]]) {
        b.box(tx, 2.23, tz, 0.26, 2.1, 0.26, 0x78350f);
        b.box(tx + 0.15, 4.25, tz, 1.5, 0.48, 1.5, 0x16a34a);
      }
      return true;
    }

    case 'dm13roseaucathedral': {
      // Elevated Roseau stone terrace & grand entry steps
      b.box(0, 0, 0, 9.4, 0.45, 9.8, 0x475569);
      b.box(0, 0.45, -0.3, 8.2, 0.55, 8.6, 0x78716c);
      b.box(0, 0.45, 4.15, 3.2, 0.38, 0.9, 0xa8a29e);
      // Volcanic gray-brown masonry cathedral nave & side buttresses
      const stone = 0x64748b;
      const darkStone = 0x475569;
      const trim = 0xcbd5e1;
      b.box(0, 1.0, -1.0, 4.8, 3.1, 6.2, stone);
      for (const bz of [-3.4, -1.6, 0.2, 1.8]) {
        b.box(-2.55, 1.0, bz, 0.42, 2.6, 0.48, darkStone);
        b.box(2.55, 1.0, bz, 0.42, 2.6, 0.48, darkStone);
      }
      // Glowing Gothic lancet stained-glass windows along both flanks
      for (const wz of [-2.5, -0.7, 1.0]) {
        b.box(-2.45, 1.85, wz, 0.12, 1.35, 0.52, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
        b.box(2.45, 1.85, wz, 0.12, 1.35, 0.52, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
      }
      // Steep crimson-red pitched nave roof
      for (let i = 0; i < 4; i++) {
        b.box(0, 4.1 + i * 0.42, -1.0, 5.2 - i * 1.05, 0.44, 6.4 - i * 0.12, i % 2 === 0 ? 0xb91c1c : 0x991b1b);
      }
      // Projecting front square volcanic-stone bell tower & Gothic portal
      b.box(0, 1.0, 2.5, 2.7, 5.6, 2.2, stone);
      b.box(0, 1.0, 3.62, 1.25, 1.65, 0.22, 0x451a03); // Arched timber portal
      b.box(0, 2.72, 3.62, 1.5, 0.25, 0.26, trim);
      // Circular stained-glass rose window glowing in the facade
      b.box(0, 3.45, 3.64, 1.1, 1.1, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(0, 3.65, 3.68, 0.55, 0.55, 0.1, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.6 });
      // Belfry louvered openings & cornice
      b.box(0, 5.25, 3.64, 0.75, 0.95, 0.14, 0x1e293b);
      b.box(0, 6.6, 2.5, 3.05, 0.32, 2.55, trim);
      // Pyramidal slate-gray spire & golden cross
      b.box(0, 6.92, 2.5, 2.1, 0.75, 2.0, 0x334155);
      b.box(0, 7.67, 2.5, 1.25, 0.85, 1.2, 0x475569);
      b.box(0, 8.52, 2.5, 0.52, 0.75, 0.52, 0x334155);
      b.box(0, 9.27, 2.5, 0.16, 0.9, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      b.box(0, 9.75, 2.5, 0.58, 0.16, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      return true;
    }

    case 'dm13middlehamfalls': {
      // Deep jade-turquoise plunge basin & wet volcanic boulder rim
      b.box(0, 0, 0, 9.4, 0.4, 9.4, 0x1e293b);
      b.box(0, 0.38, 1.2, 6.4, 0.25, 5.4, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.25, opacity: 0.88 });
      // Sheer U-shaped mossy volcanic basalt cliff amphitheater (60 m drop!)
      const basalt = 0x292524;
      const moss = 0x166534;
      b.box(0, 0.4, -3.1, 8.6, 6.8, 2.4, basalt);
      b.box(-3.6, 0.4, -1.2, 2.2, 5.8, 5.2, basalt);
      b.box(3.6, 0.4, -1.2, 2.2, 5.6, 5.2, basalt);
      // Vertical lush moss curtains clinging to wet cliff faces
      b.box(-2.4, 1.4, -1.8, 0.95, 5.4, 0.45, moss);
      b.box(2.4, 1.2, -1.8, 0.95, 5.2, 0.45, moss);
      // Towering dense UNESCO cloud-forest canopy crowning the top of the falls
      b.box(0, 7.2, -3.1, 8.8, 0.95, 2.8, 0x15803d);
      b.box(-3.4, 6.2, -1.6, 2.6, 1.15, 3.6, 0x16a34a);
      b.box(3.4, 6.0, -1.6, 2.6, 1.15, 3.6, 0x16a34a);
      // Unbroken 60 m silver-white & cyan plunge ribbon pouring from the central notch
      b.box(0, 7.1, -2.2, 1.35, 0.45, 1.1, 0x38bdf8);
      b.box(0, 0.75, -1.65, 1.25, 6.45, 0.48, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.4, opacity: 0.92 });
      b.box(0, 1.4, -1.42, 0.72, 5.6, 0.25, 0xf8fafc, { opacity: 0.95 });
      // Billowing translucent mist clouds at the impact pool
      b.box(0, 0.62, -1.1, 2.6, 0.75, 1.6, 0xf0f9ff, { opacity: 0.78 });
      b.box(-0.9, 0.95, -0.5, 1.5, 0.55, 1.2, 0xe0f2fe, { opacity: 0.62 });
      b.box(1.0, 0.85, -0.4, 1.4, 0.5, 1.1, 0xe0f2fe, { opacity: 0.62 });
      // Giant wet volcanic boulders & cedar hiker viewing deck in foreground
      b.box(-2.5, 0.45, 2.6, 1.5, 0.95, 1.4, 0x44403c);
      b.box(2.5, 0.45, 2.8, 1.8, 0.85, 1.5, 0x57534e);
      b.box(2.1, 1.3, 3.3, 2.6, 0.22, 1.4, 0x92400e); // Cedar lookout deck
      b.box(2.1, 1.52, 2.65, 2.6, 0.5, 0.14, 0x78350f); // Safety railing
      return true;
    }

    case 'dm13mornediablotins': {
      // Broad emerald rainforest foothills of northern Dominica
      b.box(0, 0, 0, 10.2, 0.55, 9.6, 0x14532d);
      b.box(0, 0.55, -0.2, 9.0, 0.95, 8.4, 0x166534);
      // Stepped stratovolcano slopes & twin dramatic radiating emerald ridges
      const tiers: [number, number, number, number, number][] = [
        [1.5, 1.1, 7.2, 6.8, 0x15803d],
        [2.6, 1.1, 5.6, 5.2, 0x16a34a],
        [3.7, 1.15, 4.2, 3.9, 0x15803d],
        [4.85, 1.15, 3.0, 2.8, 0x4d7c0f],
        [6.0, 1.1, 1.9, 1.8, 0x44403c],
        [7.1, 0.95, 1.0, 0.95, 0x57534e],
      ];
      for (const [ty, th, tw, td, col] of tiers) {
        b.box(0, ty, -0.35, tw, th, td, col);
      }
      // Dramatic diagonal spur ridges giving authentic volcanic silhouette
      b.box(-2.9, 1.5, 1.4, 2.2, 1.8, 2.6, 0x166534);
      b.box(2.8, 1.5, -1.6, 2.2, 2.2, 2.4, 0x15803d);
      // Swirling translucent silver-white trade-wind cloud halo circling upper summit
      b.box(-2.2, 5.4, 0.8, 2.4, 0.52, 1.8, 0xf8fafc, { opacity: 0.72 });
      b.box(2.1, 5.8, -0.9, 2.5, 0.52, 1.9, 0xf1f5f9, { opacity: 0.72 });
      b.box(0.4, 6.2, 1.6, 2.1, 0.45, 1.2, 0xf8fafc, { opacity: 0.65 });
      // Syndicate forest trail trees & colorful perched Sisserou (Imperial Amazon) parrot icon
      for (const [tx, tz] of [[-3.8, 3.1], [-2.2, 3.6], [3.5, 3.0], [3.9, 1.1]]) {
        b.box(tx, 0.55, tz, 0.34, 1.4, 0.34, 0x78350f);
        b.box(tx, 1.85, tz, 1.35, 0.95, 1.35, 0x15803d);
      }
      // Stylized purple-and-emerald Sisserou parrot perched on Syndicate lookout post
      b.box(0.6, 0.55, 3.6, 0.28, 1.55, 0.28, 0x78350f);
      b.box(0.6, 2.1, 3.6, 0.52, 0.62, 0.48, 0x7e22ce, { emissive: 0x6b21a8, emissiveIntensity: 0.35 }); // Purple breast
      b.box(0.6, 2.22, 3.38, 0.56, 0.52, 0.24, 0x16a34a); // Emerald wings
      b.box(0.6, 2.72, 3.65, 0.38, 0.34, 0.38, 0x15803d); // Head
      b.box(0.6, 2.82, 3.88, 0.16, 0.14, 0.22, 0xfacc15); // Beak
      return true;
    }

    case 'dm13oldmarket': {
      // Roseau Bayfront turquoise sea strip & historic cobbled Old Market Plaza
      b.box(0, 0, 3.5, 10.4, 0.55, 2.5, 0x0284c7);
      b.box(0, 0, -0.9, 10.4, 0.85, 7.0, 0x78716c);
      b.box(0, 0.85, -0.7, 9.6, 0.22, 6.2, 0xa8a29e); // Cobblestones
      // Iconic 1810 burnt-orange Georgian Dominica Museum (left-rear)
      const orange = 0xea580c;
      const white = 0xf8fafc;
      b.box(-2.0, 1.07, -1.6, 4.8, 2.8, 3.4, orange);
      // Crisp white wrap-around veranda colonnade & upper balustrade
      for (const px of [-4.0, -2.7, -1.3, 0.0]) {
        b.box(px, 1.07, 0.35, 0.24, 2.65, 0.24, white);
      }
      b.box(-2.0, 2.35, 0.35, 4.6, 0.22, 0.42, white);
      b.box(-2.0, 2.7, 0.35, 4.5, 0.32, 0.12, white);
      // Glowing museum windows & white shutters
      for (const wx of [-3.2, -2.0, -0.8]) {
        b.box(wx, 2.75, 0.12, 0.55, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      }
      // Steep dark hipped colonial roof
      b.box(-2.0, 3.87, -1.5, 5.4, 0.45, 4.0, 0x334155);
      b.box(-2.0, 4.32, -1.5, 4.0, 0.48, 2.8, 0x475569);
      b.box(-2.0, 4.8, -1.5, 2.4, 0.38, 1.5, 0x334155);
      // Adjoining pastel yellow-and-teal Roseau French-Creole heritage merchant house (right-rear)
      b.box(2.7, 1.07, -2.2, 3.4, 2.6, 2.4, 0xfde047);
      b.box(2.7, 2.25, -0.92, 3.6, 0.22, 0.45, white);
      b.box(2.7, 3.67, -2.2, 3.8, 0.55, 2.8, 0x0f766e);
      b.box(2.7, 4.22, -2.2, 2.4, 0.42, 1.8, 0x115e59);
      // Colorful Creole artisan craft stalls lining the cobblestone plaza
      const stalls: [number, number, number][] = [
        [2.6, 0.5, 0x06b6d4],
        [-2.4, 1.6, 0xdc2626],
        [0.4, 1.7, 0x16a34a],
      ];
      for (const [sx, sz, canopy] of stalls) {
        b.box(sx, 1.07, sz, 1.75, 0.65, 1.2, 0x92400e);
        b.box(sx - 0.72, 1.72, sz, 0.12, 0.95, 0.12, 0x78350f);
        b.box(sx + 0.72, 1.72, sz, 0.12, 0.95, 0.12, 0x78350f);
        b.box(sx, 2.67, sz, 2.0, 0.32, 1.4, canopy);
      }
      // Waterfront coconut palm
      b.box(4.2, 1.07, 1.8, 0.26, 2.2, 0.26, 0x78350f);
      b.box(4.2, 3.22, 1.8, 1.4, 0.48, 1.4, 0x15803d);
      return true;
    }

    case 'dm13batibouredrocks': {
      // Deep Atlantic sapphire sea & foaming surf entering Batibou Bay
      b.box(0, 0, 0, 10.6, 0.62, 9.6, 0x0369a1);
      b.box(1.8, 0.58, 1.6, 5.8, 0.18, 4.8, 0x06b6d4, { opacity: 0.8 });
      b.box(1.5, 0.7, 0.6, 4.8, 0.15, 0.85, 0xf0f9ff, { opacity: 0.88 }); // Surf line
      // Golden curving sand crescent of Batibou Bay (right/back)
      b.box(2.0, 0.62, -1.6, 5.6, 0.55, 4.4, 0xfde68a);
      b.box(3.4, 0.62, 0.5, 2.8, 0.48, 2.4, 0xfcd34d);
      // Iconic oxidized crimson-terracotta Pointe Baptiste Red Rocks headland (left)
      const redRock: [number, number, number, number, number, number, number][] = [
        [-2.6, 0.62, -0.4, 4.6, 1.15, 7.2, 0x9a3412],
        [-2.8, 1.77, -0.6, 4.0, 1.0, 6.0, 0xc2410c],
        [-3.0, 2.77, -0.9, 3.2, 0.85, 4.8, 0xd97706],
        [-3.2, 3.62, -1.2, 2.4, 0.8, 3.6, 0xb91c1c],
        [-3.3, 4.42, -1.5, 1.6, 0.65, 2.4, 0xea580c],
      ];
      for (const [rx, ry, rz, rw, rh, rd, col] of redRock) {
        b.box(rx, ry, rz, rw, rh, rd, col);
      }
      // Sculpted red lava sea-stack jutting into the surf
      b.box(-1.5, 0.62, 3.0, 1.6, 1.45, 1.5, 0xb45309);
      b.box(-1.5, 2.07, 3.0, 1.05, 0.85, 1.05, 0xdc2626);
      // Lush emerald coastal ridge rising behind Batibou Bay & leaning coconut palms
      b.box(1.6, 1.17, -3.5, 6.6, 1.85, 2.2, 0x15803d);
      b.box(2.2, 3.02, -3.7, 4.6, 1.05, 1.6, 0x16a34a);
      for (const [px, pz, lean] of [[0.8, -2.0, 0.3], [2.7, -2.1, 0.25], [3.9, -0.4, -0.25]]) {
        b.box(px, 1.17, pz, 0.26, 1.3, 0.26, 0x78350f);
        b.box(px + lean, 2.37, pz + 0.25, 0.24, 1.25, 0.24, 0x92400e);
        b.box(px + lean * 1.6, 3.57, pz + 0.45, 1.55, 0.45, 1.55, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇭🇹 HAITI (+8)
    // ==========================================
    case 'ht13ironmarket': {
      // Bustling Port-au-Prince boulevard plaza
      b.box(0, 0, 0, 11.0, 0.42, 8.6, 0x64748b);
      b.box(0, 0.42, 0.2, 10.4, 0.16, 7.6, 0xd6d3d1);
      // Twin symmetrical crimson wrought-iron market halls (left & right wings)
      const crimson = 0xdc2626;
      const darkRed = 0x991b1b;
      const emerald = 0x10b981;
      const cream = 0xfef3c7;
      for (const sx of [-3.4, 3.4]) {
        b.box(sx, 0.58, 0, 3.6, 2.3, 4.8, crimson);
        b.box(sx, 0.95, 2.42, 2.4, 1.45, 0.16, 0x1e293b); // Arched market entry
        b.box(sx, 2.88, 0, 3.9, 0.42, 5.1, darkRed);
        b.box(sx, 3.3, 0, 2.8, 0.55, 4.6, crimson); // Vaulted clerestory iron roof
        b.box(sx, 3.85, 0, 1.6, 0.32, 4.2, cream);
      }
      // Iconic central Indo-Moorish crimson iron gateway arch & soaring clocktower
      b.box(-1.1, 0.58, 0, 0.95, 3.6, 2.8, crimson);
      b.box(1.1, 0.58, 0, 0.95, 3.6, 2.8, crimson);
      b.box(0, 3.2, 0, 3.2, 1.25, 2.9, crimson);
      b.box(0, 4.45, 0, 3.4, 0.35, 3.1, cream);
      // Central clocktower shaft & glowing golden clock face
      b.box(0, 4.8, 0, 1.85, 2.1, 1.85, crimson);
      b.box(0, 5.55, 0.96, 0.92, 0.92, 0.12, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.85 });
      b.box(0, 5.55, -0.96, 0.92, 0.92, 0.12, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.85 });
      // Gleaming central emerald cupola & slender spire
      b.box(0, 6.9, 0, 1.5, 0.72, 1.5, emerald);
      b.box(0, 7.62, 0, 0.92, 0.52, 0.92, 0x059669);
      b.box(0, 8.14, 0, 0.18, 0.95, 0.18, 0xfacc15);
      // Twin flanking emerald Moorish corner turrets atop the central arch
      for (const tx of [-1.25, 1.25]) {
        b.box(tx, 4.8, 0.65, 0.85, 0.95, 0.85, darkRed);
        b.box(tx, 5.75, 0.65, 0.72, 0.6, 0.72, emerald);
        b.box(tx, 6.35, 0.65, 0.14, 0.55, 0.14, 0xfacc15);
      }
      // Colorful Haitian craft displays along the front promenade
      for (const [mx, col] of [[-4.2, 0xfacc15], [-2.5, 0x06b6d4], [2.5, 0xf97316], [4.2, 0x22c55e]]) {
        b.box(mx, 0.58, 3.0, 0.95, 0.62, 0.65, col);
      }
      return true;
    }

    case 'ht13negmaron': {
      // Champ de Mars civic green lawn & elevated travertine memorial plaza
      b.box(0, 0, 0, 10.6, 0.65, 10.2, 0x15803d);
      b.box(0, 0.65, 0, 8.6, 0.45, 8.4, 0xe7e5e4);
      // Ceremonial white stone curved backdrop memorial colonnade behind the monument
      b.box(0, 1.1, -3.6, 7.6, 2.2, 0.9, 0xf5f5f4);
      b.box(-3.7, 1.1, -2.6, 1.0, 2.2, 2.4, 0xd6d3d1);
      b.box(3.7, 1.1, -2.6, 1.0, 2.2, 2.4, 0xd6d3d1);
      b.box(0, 3.3, -3.6, 8.0, 0.36, 1.1, 0xd6d3d1);
      // Reflecting water strips flanking the Champ de Mars approach
      b.box(-2.5, 1.1, 2.9, 1.8, 0.16, 1.6, 0x38bdf8, { opacity: 0.85 });
      b.box(2.5, 1.1, 2.9, 1.8, 0.16, 1.6, 0x38bdf8, { opacity: 0.85 });
      // Stepped ivory travertine monument pedestal
      b.box(0, 1.1, -0.2, 5.6, 0.65, 4.8, 0xf5f5f4);
      b.box(0, 1.75, -0.2, 4.4, 0.85, 3.6, 0xd6d3d1);
      b.box(0, 2.6, -0.2, 3.4, 0.65, 2.7, 0xf5f5f4);
      // Eternal flame basin glowing brightly in front of the plinth
      b.box(0, 1.1, 2.85, 1.25, 0.55, 1.25, 0x57534e);
      b.box(0, 1.65, 2.85, 0.58, 0.7, 0.58, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.1 });
      b.box(0, 2.15, 2.85, 0.32, 0.45, 0.32, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      // Heroic bronze sculpture of Le Marron Inconnu (Unknown Maroon)
      const bronze = 0x3b2f2f;
      const patina = 0x4b3b34;
      // Kneeling rear leg & extended powerful forward leg with broken iron chain
      b.box(-0.75, 3.25, -0.4, 0.72, 0.72, 1.45, bronze);
      b.box(0.55, 3.25, 0.3, 0.68, 0.78, 1.28, bronze);
      b.box(0.85, 3.28, 1.15, 0.8, 0.18, 0.2, 0x94a3b8); // Broken shackle chain
      // Leaning muscular torso & head tilted skyward
      b.box(0.05, 3.95, -0.05, 1.2, 1.65, 0.98, patina);
      b.box(0.15, 5.6, 0.12, 0.78, 0.82, 0.78, bronze);
      // Left arm lifting the iconic lambi (conch shell) to his lips
      b.box(-0.65, 4.95, 0.4, 0.46, 0.98, 0.48, patina);
      b.box(-0.18, 5.82, 0.68, 0.62, 0.52, 0.76, 0xfef3c7, { emissive: 0xfde68a, emissiveIntensity: 0.3 }); // Lambi conch shell
      // Right arm gripping raised machete blade
      b.box(0.88, 4.35, -0.3, 0.46, 1.0, 0.46, bronze);
      b.box(1.18, 5.15, -0.4, 0.2, 1.65, 0.3, 0xcbd5e1); // Machete blade
      // Four royal palms framing the Champ de Mars plaza
      for (const [px, pz] of [[-4.1, -3.8], [4.1, -3.8], [-4.1, 3.8], [4.1, 3.8]]) {
        b.box(px, 0.65, pz, 0.3, 2.8, 0.3, 0x78350f);
        b.box(px, 3.4, pz, 1.55, 0.6, 1.55, 0x16a34a);
      }
      return true;
    }

    case 'ht13gingerbread': {
      // Pacot tropical garden terrace & pink bougainvillea entry wall
      b.box(0, 0, 0, 9.6, 0.42, 9.4, 0x15803d);
      b.box(0, 0.42, 3.8, 8.8, 0.65, 0.45, 0xf5f5f4);
      b.box(-2.8, 0.95, 3.8, 1.6, 0.55, 0.75, 0xdb2777); // Bougainvillea blossoms
      b.box(2.8, 0.95, 3.8, 1.6, 0.55, 0.75, 0xec4899);
      b.box(0, 0.42, 2.6, 2.4, 0.35, 1.8, 0xd6d3d1); // Entry stair
      // Raised masonry basement plinth
      b.box(0, 0.42, -0.6, 6.4, 0.75, 5.4, 0x78716c);
      // Enchanting pastel rose-cream Haitian Gingerbread timber mansion (2 stories)
      const wall = 0xfef3c7;
      const trim = 0xf8fafc;
      const shutter = 0x15803d;
      const roof = 0xbe123c;
      b.box(0.4, 1.17, -0.7, 5.2, 3.3, 4.4, wall);
      // Wrap-around lacy white wooden fretwork veranda & turned columns
      b.box(0.4, 1.17, 1.85, 5.6, 0.25, 1.15, 0x78350f);
      b.box(0.4, 2.82, 1.85, 5.6, 0.25, 1.15, trim);
      for (const vx of [-2.1, -0.8, 0.5, 1.8, 3.0]) {
        b.box(vx, 1.42, 2.3, 0.18, 3.0, 0.18, trim);
      }
      // Intricate white gingerbread fretwork fascia & railings
      b.box(0.4, 1.72, 2.3, 5.3, 0.22, 0.12, trim);
      b.box(0.4, 3.32, 2.3, 5.3, 0.26, 0.12, trim);
      b.box(0.4, 4.18, 2.3, 5.4, 0.28, 0.14, trim);
      // Tall louvered emerald jalousie shutters & glowing interior parlor windows
      for (const wx of [-0.6, 1.4]) {
        b.box(wx, 1.65, 1.54, 0.85, 1.05, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(wx, 3.25, 1.54, 0.85, 0.95, 0.14, shutter);
      }
      // Steeply pitched crimson Victorian gable roof
      for (let i = 0; i < 4; i++) {
        b.box(0.4, 4.47 + i * 0.48, -0.4, 5.8 - i * 1.1, 0.5, 5.2 - i * 0.65, i % 2 === 0 ? roof : 0x9f1239);
      }
      // Signature tall octagonal scalloped corner turret with spire (left-front!)
      b.box(-2.45, 1.17, 1.15, 2.1, 4.1, 2.1, 0xfce7f3);
      b.box(-2.45, 3.55, 2.22, 0.72, 0.95, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(-2.45, 5.27, 1.15, 2.35, 0.35, 2.35, trim);
      b.box(-2.45, 5.62, 1.15, 1.9, 0.85, 1.9, roof);
      b.box(-2.45, 6.47, 1.15, 1.25, 0.9, 1.25, 0x9f1239);
      b.box(-2.45, 7.37, 1.15, 0.62, 0.85, 0.62, roof);
      b.box(-2.45, 8.22, 1.15, 0.14, 0.85, 0.14, 0x1e293b); // Wrought-iron finial
      return true;
    }

    case 'ht13caphaitiencathedral': {
      // Place d'Armes sunlit stone terrace & grand stairway
      b.box(0, 0, 0, 10.2, 0.42, 9.6, 0x94a3b8);
      b.box(0, 0.42, -0.4, 8.8, 0.48, 8.0, 0xe7e5e4);
      b.box(0, 0.42, 3.9, 4.6, 0.36, 1.1, 0xd6d3d1);
      // Cream-white and warm-ochre neoclassical-baroque cathedral nave
      const cream = 0xfef9c3;
      const white = 0xf8fafc;
      const ochre = 0xeab308;
      b.box(0, 0.9, -1.2, 5.6, 3.3, 5.8, white);
      b.box(0, 4.2, -1.2, 5.8, 0.45, 6.0, cream);
      b.box(0, 4.65, -1.2, 4.2, 0.72, 5.4, 0xb45309); // Terracotta barrel roof
      // Front baroque facade, triple arched portals & triangular pediment
      b.box(0, 0.9, 1.9, 6.8, 3.6, 1.2, cream);
      for (const px of [-1.5, 0, 1.5]) {
        b.box(px, 0.95, 2.54, 0.95, 1.55, 0.16, 0x78350f);
      }
      b.box(0, 2.95, 2.54, 1.1, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(0, 4.5, 2.0, 3.4, 0.55, 0.85, white);
      b.box(0, 5.05, 2.0, 2.0, 0.48, 0.75, cream);
      // Iconic symmetrical twin domed bell towers flanking the facade
      for (const tx of [-2.55, 2.55]) {
        b.box(tx, 0.9, 2.0, 1.9, 4.7, 1.9, white);
        b.box(tx, 4.5, 2.98, 0.7, 0.95, 0.14, 0x334155); // Belfry arch
        b.box(tx, 5.6, 2.0, 2.15, 0.32, 2.15, cream);
        // Rounded golden-ochre baroque cupola domes
        b.box(tx, 5.92, 2.0, 1.65, 0.85, 1.65, ochre);
        b.box(tx, 6.77, 2.0, 1.1, 0.65, 1.1, 0xca8a04);
        b.box(tx, 7.42, 2.0, 0.52, 0.45, 0.52, white);
        b.box(tx, 7.87, 2.0, 0.14, 0.68, 0.14, 0xfacc15);
      }
      // Flanking Place d'Armes royal palms
      for (const px of [-4.2, 4.2]) {
        b.box(px, 0.42, 3.4, 0.26, 2.4, 0.26, 0x78350f);
        b.box(px, 2.8, 3.4, 1.4, 0.52, 1.4, 0x15803d);
      }
      return true;
    }

    case 'ht13fortpicolet': {
      // Deep Atlantic waves & white foaming surf crashing on Cap-Haïtien bay jaws
      b.box(0, 0, 0, 10.2, 0.4, 9.6, 0x0369a1);
      b.box(1.5, 0.38, 2.6, 6.6, 0.18, 2.8, 0x06b6d4, { opacity: 0.78 });
      b.box(1.8, 0.48, 1.7, 4.8, 0.15, 0.85, 0xf0f9ff, { opacity: 0.88 });
      // Steep rocky coastal promontory & emerald Point Picolet headland
      b.box(-1.6, 0.4, -1.3, 6.6, 1.55, 6.2, 0x57534e);
      b.box(-2.2, 1.95, -2.0, 5.2, 1.45, 4.6, 0x15803d);
      // Curved 1735 gray-limestone Fort Picolet seaward cannon bastion
      const fort = 0x78716c;
      const trim = 0xa8a29e;
      b.box(0.8, 0.8, 0.6, 4.2, 1.65, 2.6, fort);
      b.box(2.1, 0.8, -0.5, 1.8, 1.55, 2.8, fort);
      b.box(0.8, 2.45, 1.7, 4.0, 0.45, 0.45, trim); // Parapet
      // Arched casemate portal & three antique harbor cannons
      b.box(0.2, 1.1, 1.94, 0.9, 0.95, 0.16, 0x1c1917);
      for (const cx of [-0.4, 0.9, 2.1]) {
        b.box(cx, 2.6, 1.95, 0.24, 0.24, 0.95, 0x1c1917);
      }
      // Tall white-and-crimson striped Point Picolet coastal lighthouse rising atop the headland
      b.box(-2.2, 3.4, -2.0, 2.0, 0.55, 2.0, 0xe7e5e4);
      b.box(-2.2, 3.95, -2.0, 1.35, 1.1, 1.35, 0xf8fafc);
      b.box(-2.2, 5.05, -2.0, 1.2, 0.95, 1.2, 0xdc2626);
      b.box(-2.2, 6.0, -2.0, 1.05, 0.95, 1.05, 0xf8fafc);
      b.box(-2.2, 6.95, -2.0, 0.95, 0.7, 0.95, 0xdc2626);
      // Gallery deck, glowing golden lantern beacon & crimson cupola
      b.box(-2.2, 7.65, -2.0, 1.35, 0.22, 1.35, 0x334155);
      b.box(-2.2, 7.87, -2.0, 0.85, 0.78, 0.85, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.15 });
      b.box(-2.2, 8.65, -2.0, 0.95, 0.42, 0.95, 0xb91c1c);
      return true;
    }

    case 'ht13piclaselle': {
      // Highland valley floor of Parc National La Visite
      b.box(0, 0, 0, 10.2, 0.48, 9.6, 0x166534);
      // Dramatic terraced pale-gray karst limestone escarpment climbing to Haiti's 2,680 m peak!
      const karst = 0xcbd5e1;
      const rock = 0x94a3b8;
      const ridge = 0x15803d;
      b.box(-0.6, 0.48, -1.0, 8.2, 1.35, 6.6, rock);
      b.box(-0.8, 1.83, -1.2, 6.8, 1.45, 5.2, karst);
      b.box(-0.6, 3.28, -1.4, 5.4, 1.45, 4.0, rock);
      b.box(-0.3, 4.73, -1.5, 4.1, 1.35, 3.0, karst);
      // Iconic saddle-shaped twin crest ("La Selle" = The Saddle!)
      b.box(-1.2, 6.08, -1.5, 1.8, 1.55, 2.0, 0x64748b);
      b.box(1.1, 6.08, -1.5, 1.7, 1.95, 1.9, karst);
      b.box(1.1, 8.03, -1.5, 0.95, 0.65, 1.0, 0xe2e8f0); // 2,680 m summit pinnacle
      // Lush highland ridge shoulder & mountain stream
      b.box(2.5, 0.48, 1.4, 3.4, 1.3, 3.2, ridge);
      b.box(0.4, 0.48, 2.4, 0.9, 0.18, 3.8, 0x38bdf8, { opacity: 0.85 });
      // Conical dark-green Hispaniolan pine trees across the highland slopes
      const pines: [number, number, number][] = [
        [-3.6, 2.8, 0.48],
        [-2.1, 3.2, 0.48],
        [-3.9, 0.4, 0.48],
        [3.1, 2.1, 1.78],
        [1.8, 2.8, 0.48],
        [-2.7, 1.2, 1.83],
      ];
      for (const [px, pz, py] of pines) {
        b.box(px, py, pz, 0.22, 0.7, 0.22, 0x78350f);
        b.box(px, py + 0.65, pz, 1.05, 0.75, 1.05, 0x14532d);
        b.box(px, py + 1.4, pz, 0.7, 0.68, 0.7, 0x166534);
        b.box(px, py + 2.08, pz, 0.36, 0.48, 0.36, 0x15803d);
      }
      // Cool swirling highland cloud wisps hugging the escarpment
      b.box(-2.4, 5.1, 0.6, 2.5, 0.45, 1.3, 0xf8fafc, { opacity: 0.74 });
      b.box(2.3, 6.2, -0.3, 2.2, 0.45, 1.2, 0xf1f5f9, { opacity: 0.74 });
      return true;
    }

    case 'ht13creteapierrot': {
      // Artibonite Valley green plains & winding Artibonite River ribbon in foreground
      b.box(0, 0, 0, 10.4, 0.4, 9.6, 0x15803d);
      b.box(0, 0.38, 3.6, 10.2, 0.16, 1.7, 0x0284c7, { opacity: 0.88 });
      // Steep commanding hilltop bluff
      b.box(0, 0.4, -0.6, 8.2, 1.2, 6.8, 0x166534);
      b.box(0, 1.6, -0.6, 6.8, 0.75, 5.6, 0x57534e);
      // Polygonal star-bastioned stone-and-brick fortress (1802 Haitian Revolution)
      const wall = 0xa8a29e;
      const brick = 0xb45309;
      b.box(0, 2.35, -0.6, 5.0, 1.75, 4.2, wall);
      // Four projecting corner star-bastion redoubts
      b.corners(2.65, 2.35, 1.75, 1.85, 1.75, wall);
      b.corners(2.65, 4.2, 1.85, 0.25, 1.85, brick);
      // Hollowed inner parade court & vaulted brick powder magazine
      b.box(0, 2.65, -0.6, 3.6, 1.5, 2.8, 0xd6d3d1);
      b.box(-0.5, 4.15, -1.1, 2.0, 0.95, 1.5, brick);
      b.box(-0.5, 5.1, -1.1, 1.5, 0.45, 1.2, 0x9a3412);
      // Cannon embrasures & iron cannons guarding the Artibonite Valley
      for (const cx of [-2.6, 0, 2.6]) {
        b.box(cx, 4.25, 1.8, 0.24, 0.24, 0.95, 0x1c1917);
      }
      // Tall flagpole flying Haiti's iconic blue-and-red bicolor standard!
      b.box(1.3, 4.15, -0.4, 0.15, 2.8, 0.15, 0xe7e5e4);
      b.box(1.9, 6.45, -0.4, 1.05, 0.32, 0.1, 0x1d4ed8);
      b.box(1.9, 6.13, -0.4, 1.05, 0.32, 0.1, 0xdc2626);
      return true;
    }

    case 'ht13grottemariejeanne': {
      // Verdant Port-à-Piment hillside framing a dramatic cutaway limestone cavern cathedral
      b.box(0, 0, 0, 9.8, 0.45, 9.4, 0x166534);
      b.box(0, 0.45, 0.3, 6.6, 0.25, 6.2, 0x78350f); // Cave floor
      // Massive vaulted karst limestone hillside shell forming arched grotto mouth
      const lime = 0xd6d3d1;
      const ochre = 0xd97706;
      const darkCave = 0x292524;
      b.box(-3.6, 0.45, -0.8, 2.4, 5.4, 6.6, lime);
      b.box(3.6, 0.45, -0.8, 2.4, 5.4, 6.6, lime);
      b.box(0, 0.45, -3.4, 6.8, 5.4, 1.8, darkCave); // Deep cavern interior backdrop
      // Arched vaulted cave ceiling & lush emerald jungle crown on top of the karst hill
      b.box(0, 5.2, -0.8, 9.2, 1.25, 6.8, lime);
      b.box(0, 6.45, -0.9, 8.6, 0.85, 6.2, 0x15803d);
      b.box(-2.2, 7.3, -1.6, 2.4, 0.9, 2.2, 0x16a34a);
      b.box(2.3, 7.3, -1.3, 2.2, 0.85, 2.0, 0x15803d);
      // Glowing karst skylight shaft & warm amber cavern pathway lights
      b.box(0, 5.5, -0.6, 1.2, 1.9, 1.2, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.65, opacity: 0.42 });
      // Dramatic hanging golden calcite stalactites descending from the vaulted ceiling
      for (const [sx, sz, sh] of [
        [-1.8, 0.8, 1.9],
        [-0.7, -0.4, 2.3],
        [0.8, 0.5, 2.1],
        [1.9, -0.6, 1.7],
        [0.0, 1.7, 1.4],
      ]) {
        b.box(sx, 5.2 - sh, sz, 0.48, sh, 0.48, ochre);
        b.box(sx, 5.2 - sh - 0.45, sz, 0.24, 0.45, 0.24, 0xfde68a);
      }
      // Rising calcite stalagmites & illuminated cavern column
      for (const [gx, gz, gh] of [[-1.6, -1.2, 2.4], [1.4, -1.4, 2.6], [-0.4, 1.4, 1.3], [1.8, 1.6, 1.2]]) {
        b.box(gx, 0.7, gz, 0.62, gh, 0.62, 0xb45309);
        b.box(gx, 0.7 + gh, gz, 0.34, 0.55, 0.34, 0xfcd34d);
      }
      // Warm glowing cavern explorer lanterns along stone trail
      for (const [lx, lz] of [[-0.9, 2.8], [0.9, 2.8], [0, -1.8]]) {
        b.box(lx, 0.7, lz, 0.32, 0.38, 0.32, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }
      // Hanging rainforest vines framing the cavern mouth
      for (const vx of [-2.4, -1.1, 1.3, 2.4]) {
        b.box(vx, 3.8, 2.55, 0.14, 1.7, 0.14, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇦🇬 ANTIGUA AND BARBUDA (+8)
    // ==========================================
    case 'ag13bettyshope': {
      // Rolling emerald Saint Peter cane pasture & terraced limestone plinth
      b.box(0, 0, 0, 10.8, 0.72, 9.8, 0x15803d);
      b.box(0, 0.72, -0.4, 9.8, 0.48, 8.2, 0x16a34a);
      b.box(0, 1.2, 3.7, 9.8, 0.58, 0.46, 0xd6d3d1);
      // Restored conical cut-limestone North Windmill tower (left-front focal icon)
      const lime = 0xe7e5e4;
      const limeDark = 0xd6d3d1;
      const mx = -2.1;
      const mz = 0.4;
      b.box(mx, 1.2, mz, 3.3, 1.45, 3.3, limeDark);
      b.box(mx, 2.65, mz, 2.8, 1.45, 2.8, lime);
      b.box(mx, 4.1, mz, 2.35, 1.4, 2.35, limeDark);
      b.box(mx, 5.5, mz, 1.95, 1.2, 1.95, lime);
      b.box(mx, 1.4, mz + 1.66, 0.78, 1.2, 0.14, 0x1c1917); // Arched mill doorway
      // Domed timber rotating cap & diagonal wooden tailpole
      b.box(mx, 6.7, mz, 2.2, 0.7, 2.2, 0x78350f);
      b.box(mx, 7.4, mz, 1.4, 0.52, 1.4, 0x92400e);
      b.box(mx, 3.3, mz - 2.0, 0.18, 3.8, 0.18, 0x78350f);
      // Massive sweeping timber-and-white-canvas windmill sails (classic X cross!)
      const hubY = 7.0;
      const sailZ = mz + 1.3;
      b.box(mx, hubY, sailZ, 0.48, 0.48, 0.58, 0x451a03); // Hub axle
      b.box(mx, hubY - 2.7, sailZ + 0.18, 0.24, 5.8, 0.18, 0x78350f);
      b.box(mx, hubY, sailZ + 0.18, 5.8, 0.24, 0.18, 0x78350f);
      b.box(mx + 0.36, hubY + 0.78, sailZ + 0.2, 0.62, 2.1, 0.08, 0xf8fafc); // Top sail
      b.box(mx - 0.36, hubY - 2.4, sailZ + 0.2, 0.62, 2.1, 0.08, 0xf8fafc); // Bottom sail
      b.box(mx + 0.78, hubY - 0.36, sailZ + 0.2, 2.1, 0.62, 0.08, 0xf8fafc); // Right sail
      b.box(mx - 2.4, hubY + 0.36, sailZ + 0.2, 2.1, 0.62, 0.08, 0xf8fafc); // Left sail
      // Companion weathered twin stone windmill tower (right-back)
      const tx = 2.7;
      const tz = -1.0;
      b.box(tx, 1.2, tz, 3.1, 1.4, 3.1, limeDark);
      b.box(tx, 2.6, tz, 2.6, 1.4, 2.6, 0xa8a29e);
      b.box(tx, 4.0, tz, 2.15, 1.3, 2.15, limeDark);
      b.box(tx, 5.3, tz, 1.75, 0.72, 1.75, 0x78716c); // Open ruined rim
      // Historic cut-stone boiling house, distillery arches & chimney stack behind
      b.box(0.2, 1.2, -3.2, 4.8, 1.75, 1.9, 0xa8a29e);
      b.box(-1.6, 2.95, -3.2, 1.1, 2.4, 1.1, 0x78716c); // Boiling-house stone chimney
      b.box(2.8, 1.2, 2.4, 2.6, 0.85, 1.6, 0xd6d3d1); // Limestone rainwater cistern
      return true;
    }

    case 'ag13martellotower': {
      // Luminous translucent aquamarine Barbuda shallows & coral sandbar
      b.box(0, 0, 0, 10.0, 0.35, 9.6, 0x06b6d4);
      b.box(0, 0.33, 2.6, 9.6, 0.14, 3.8, 0x67e8f9, { opacity: 0.78 });
      // Pale sun-bleached coral sand shore & sea-grape coastal scrub
      b.box(0, 0.35, -1.4, 9.4, 0.42, 6.2, 0xfef3c7);
      // Iconic 17 m cylindrical pale coral-limestone British Martello Tower (left-center)
      const coral = 0xe7e5e4;
      const weathered = 0xd6d3d1;
      const cx = -1.4;
      const cz = -0.8;
      // Battered circular-approximated thick masonry shaft
      b.box(cx, 0.77, cz, 3.4, 1.4, 3.4, weathered);
      b.box(cx, 0.77, cz, 3.8, 1.4, 2.3, weathered);
      b.box(cx, 0.77, cz, 2.3, 1.4, 3.8, weathered);
      b.box(cx, 2.17, cz, 3.0, 2.4, 3.0, coral);
      b.box(cx, 2.17, cz, 3.4, 2.4, 2.0, coral);
      b.box(cx, 2.17, cz, 2.0, 2.4, 3.4, coral);
      b.box(cx, 4.57, cz, 2.75, 1.9, 2.75, weathered);
      // Raised defensive doorway & wooden access ladder
      b.box(cx, 2.6, cz + 1.72, 0.65, 1.05, 0.14, 0x1c1917);
      b.box(cx, 0.77, cz + 1.85, 0.42, 1.85, 0.12, 0x78350f);
      // Projecting stone machicolation cornice, parapet & rooftop swivel cannon
      b.box(cx, 6.47, cz, 3.2, 0.42, 3.2, 0xf5f5f4);
      b.box(cx, 6.89, cz, 2.85, 0.55, 2.85, weathered);
      b.box(cx, 7.15, cz, 1.9, 0.32, 1.9, 0x78716c);
      b.box(cx + 0.15, 7.45, cz + 0.55, 0.28, 0.28, 1.25, 0x1c1917); // Rooftop cannon
      // Adjoining low triangular limestone coastal gun fort (right)
      b.box(2.2, 0.77, -0.3, 3.4, 1.55, 2.8, weathered);
      b.box(2.2, 2.32, 0.9, 3.2, 0.45, 0.45, coral);
      b.box(1.5, 2.48, 1.15, 0.24, 0.24, 0.9, 0x1c1917);
      b.box(2.9, 2.48, 1.15, 0.24, 0.24, 0.9, 0x1c1917);
      // Low coastal sea-grape shrubs & small wooden Barbuda dinghy
      for (const [sx, sz] of [[-3.7, -2.5], [3.8, -2.6], [-3.6, 1.1]]) {
        b.box(sx, 0.77, sz, 1.1, 0.65, 1.1, 0x15803d);
      }
      b.box(2.4, 0.45, 3.0, 1.6, 0.32, 0.62, 0xf8fafc);
      return true;
    }

    case 'ag13greencastlehill': {
      // Sweeping grassy green-and-gold volcanic ridge of southwest Antigua
      b.box(0, 0, 0, 10.4, 0.52, 9.6, 0x15803d);
      b.box(0, 0.52, -0.1, 8.8, 0.85, 8.0, 0x65a30d);
      b.box(0, 1.37, -0.2, 7.2, 0.92, 6.4, 0x16a34a);
      b.box(0, 2.29, -0.2, 5.4, 0.85, 4.8, 0x4d7c0f);
      // Ancient Siboney/Arawak summit ceremonial earth ring
      b.box(0, 3.14, -0.2, 4.4, 0.25, 3.8, 0xa8a29e);
      // Cluster of 7 dramatic tall standing volcanic basalt monoliths ("Antigua's Stonehenge")
      const basalt1 = 0x44403c;
      const basalt2 = 0x57534e;
      const lichen = 0x78716c;
      const stones: [number, number, number, number, number, number][] = [
        [0.0, -0.4, 1.05, 4.2, 0.88, basalt1], // Central towering monolith
        [-1.45, -0.1, 0.88, 3.3, 0.78, basalt2],
        [1.55, -0.35, 0.92, 3.6, 0.82, basalt1],
        [-0.95, 1.1, 0.72, 2.4, 0.68, lichen],
        [0.95, 1.15, 0.75, 2.7, 0.72, basalt2],
        [-1.8, -1.45, 0.78, 2.2, 0.74, basalt1],
        [1.75, -1.5, 0.74, 2.1, 0.7, lichen],
      ];
      for (const [sx, sz, sw, sh, sd, col] of stones) {
        b.box(sx, 3.35, sz, sw, sh, sd, col);
        b.box(sx, 3.35 + sh, sz, sw * 0.65, 0.55, sd * 0.65, 0x78716c);
      }
      // Warm solstice sunbeam crystal accent glowing between the central standing stones
      b.box(0, 3.4, 0.45, 0.55, 0.45, 0.55, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Hillside agave & dry tropical scrub tufts
      for (const [tx, tz] of [[-3.4, 2.8], [3.5, 2.6], [-3.8, -2.5], [3.6, -2.4]]) {
        b.box(tx, 0.52, tz, 0.95, 0.72, 0.95, 0x166534);
      }
      return true;
    }

    case 'ag13fortjames': {
      // St. John's Harbour turquoise water & curving white-sand Fort James beach (right)
      b.box(0, 0, 0, 10.6, 0.58, 9.6, 0x0284c7);
      b.box(2.2, 0.54, 1.5, 5.4, 0.16, 5.8, 0x22d3ee, { opacity: 0.78 });
      b.box(2.5, 0.58, -1.6, 5.0, 0.62, 4.6, 0xfef3c7); // White-sand bay
      // Elevated 1706 tan-limestone headland bastion (left)
      const lime = 0xd6d3d1;
      const stone = 0xa8a29e;
      b.box(-2.0, 0.58, -0.4, 5.8, 1.65, 7.6, 0x78716c);
      b.box(-2.0, 2.23, -0.4, 5.4, 0.5, 7.2, 0x16a34a);
      // Long crenellated seaward limestone parapet facing St. John's Harbour
      b.box(-2.0, 2.73, 2.85, 5.2, 0.9, 0.65, lime);
      b.box(-4.45, 2.73, -0.4, 0.65, 0.9, 6.8, lime);
      // Row of six 18th-century British iron harbor cannons mounted on timber carriages
      for (const cx of [-3.6, -2.4, -1.2, 0.0]) {
        b.box(cx, 2.82, 2.35, 0.45, 0.35, 0.55, 0x78350f);
        b.box(cx, 3.15, 2.85, 0.24, 0.24, 1.05, 0x1c1917);
      }
      for (const cz of [-1.8, 0.2]) {
        b.box(-4.5, 3.15, cz, 1.05, 0.24, 0.24, 0x1c1917);
      }
      // Intact vaulted cut-stone powder magazine house (1739) & barracks guardhouse
      b.box(-2.2, 2.73, -1.8, 3.4, 1.75, 2.8, stone);
      b.box(-2.2, 4.48, -1.8, 3.0, 0.58, 2.5, lime);
      b.box(-2.2, 5.06, -1.8, 2.0, 0.45, 2.1, stone);
      b.box(-2.2, 2.82, -0.36, 0.85, 1.15, 0.14, 0x451a03); // Heavy timber door
      b.box(-2.6, 2.73, 0.8, 2.0, 1.3, 1.5, lime); // Guardhouse
      // Flagstaff & beach coconut palms
      b.box(0.0, 2.73, -2.4, 0.14, 3.2, 0.14, 0xf8fafc);
      b.box(0.45, 5.35, -2.4, 0.85, 0.48, 0.1, 0xdc2626);
      for (const [px, pz] of [[2.6, -2.8], [4.1, -1.6]]) {
        b.box(px, 1.2, pz, 0.24, 2.0, 0.24, 0x78350f);
        b.box(px, 3.15, pz, 1.35, 0.48, 1.35, 0x15803d);
      }
      return true;
    }

    case 'ag13redcliffequay': {
      // Sparkling St. John's Harbour turquoise water & Heritage Quay cruise pier
      b.box(0, 0, 2.2, 10.8, 0.58, 5.0, 0x0284c7);
      b.box(0, 0.54, 2.4, 10.4, 0.14, 4.4, 0x06b6d4, { opacity: 0.78 });
      // Stone quay seawall & sunlit wooden pier extending into harbor
      b.box(0, 0, -2.0, 10.8, 1.05, 4.8, 0xd6d3d1);
      b.box(2.4, 0.65, 2.4, 2.4, 0.38, 4.6, 0x92400e); // Timber pier
      for (const bz of [1.2, 2.6, 4.0]) {
        b.box(1.4, 1.03, bz, 0.22, 0.36, 0.22, 0xf8fafc);
        b.box(3.4, 1.03, bz, 0.22, 0.36, 0.22, 0xf8fafc);
      }
      // Vibrant pastel Georgian-Creole timber waterfront pavilions (coral, yellow, turquoise, sky)
      const shops: [number, number, number, number][] = [
        [-3.6, 2.35, 0xfb7185, 0xbe123c], // Coral pink pavilion
        [-1.1, 2.35, 0xfde047, 0x0369a1], // Sunshine yellow pavilion
        [1.4, 2.35, 0x2dd4bf, 0x0f766e], // Mint turquoise pavilion
        [3.8, 2.15, 0x38bdf8, 0xb91c1c], // Sky blue pavilion
      ];
      for (const [sx, sw, wallCol, roofCol] of shops) {
        b.box(sx, 1.05, -2.1, sw, 2.75, 3.1, wallCol);
        // Crisp white wrap-around colonial timber veranda & railing
        b.box(sx, 2.25, -0.38, sw + 0.15, 0.22, 0.58, 0xf8fafc);
        b.box(sx, 2.55, -0.15, sw, 0.28, 0.1, 0xf8fafc);
        // Warm glowing boutique windows
        b.box(sx - 0.5, 1.55, -0.52, 0.55, 0.72, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(sx + 0.5, 2.85, -0.52, 0.55, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        // Steep pitched Caribbean roofs
        b.box(sx, 3.8, -2.1, sw + 0.3, 0.45, 3.5, roofCol);
        b.box(sx, 4.25, -2.1, sw - 0.5, 0.5, 2.3, roofCol);
        b.box(sx, 4.75, -2.1, sw - 1.2, 0.38, 1.2, 0xf8fafc);
      }
      // Sleek white-and-blue island sailboat moored beside the pier
      b.box(-2.2, 0.66, 2.6, 2.4, 0.44, 0.9, 0xf8fafc);
      b.box(-2.2, 1.1, 2.6, 0.12, 2.4, 0.12, 0xe2e8f0);
      b.box(-1.65, 1.7, 2.6, 0.95, 1.6, 0.08, 0xfef3c7);
      return true;
    }

    case 'ag13fortbarrington': {
      // Deep Bay turquoise shipwreck lagoon (right-front)
      b.box(0, 0, 0, 10.4, 0.36, 9.4, 0x0284c7);
      b.box(2.2, 0.34, 1.4, 5.4, 0.14, 5.6, 0x22d3ee, { opacity: 0.78 });
      // Historic 1905 sunken wreck of the bark Andes visible in clear Deep Bay shallows!
      b.box(2.6, 0.36, 1.8, 2.2, 0.24, 0.75, 0x451a03, { opacity: 0.75 });
      b.box(2.6, 0.55, 1.8, 0.14, 1.65, 0.14, 0x78350f); // Protruding shipwreck mast!
      // Steep rocky cactus-green Goat Hill headland rising dramatically (left-back)
      b.box(-1.8, 0.36, -0.8, 6.2, 1.3, 6.6, 0x78716c);
      b.box(-2.0, 1.66, -1.0, 5.2, 1.35, 5.4, 0x4d7c0f);
      b.box(-2.1, 3.01, -1.1, 4.2, 1.2, 4.2, 0x57534e);
      // 1779 stone Fort Barrington keep, arched signal house & seaward gun battery
      const stone = 0xa8a29e;
      const dark = 0x78716c;
      b.box(-2.1, 4.21, -1.1, 3.6, 1.25, 3.4, dark);
      b.box(-2.6, 5.46, -1.4, 2.2, 1.55, 2.2, stone); // Signal station stone keep
      b.box(-2.6, 5.75, -0.26, 0.75, 0.92, 0.14, 0x1c1917); // Arched signal doorway
      b.box(-2.6, 7.01, -1.4, 2.45, 0.32, 2.45, dark); // Parapet crown
      // Signal flag mast & glowing coastal signal lantern
      b.box(-2.6, 7.33, -1.4, 0.14, 1.85, 0.14, 0xf8fafc);
      b.box(-2.2, 8.65, -1.4, 0.72, 0.42, 0.1, 0xf59e0b);
      b.box(-1.3, 5.46, 0.25, 0.24, 0.24, 0.95, 0x1c1917); // Cliffside cannon
      // Curved golden sand arc of Deep Bay beneath Goat Hill
      b.box(2.4, 0.36, -2.4, 4.8, 0.38, 2.6, 0xfde68a);
      return true;
    }

    case 'ag13pillarshercules': {
      // Crystal cobalt-and-turquoise snorkeling waters of Freeman's Bay & coral reef
      b.box(0, 0, 0, 10.4, 0.38, 9.6, 0x0369a1);
      b.box(0, 0.36, 1.8, 9.8, 0.16, 5.4, 0x06b6d4, { opacity: 0.78 });
      // Vibrant underwater coral reef shelf patches
      for (const [rx, rz, col] of [[-2.6, 3.1, 0xfb7185], [0.4, 3.4, 0xf59e0b], [2.9, 2.6, 0xec4899], [-0.9, 2.4, 0xa855f7]]) {
        b.box(rx, 0.36, rz, 1.15, 0.22, 0.95, col, { opacity: 0.85 });
      }
      // Foaming white Caribbean surf breaking at the base of the pillars
      b.box(0, 0.46, 0.35, 8.2, 0.16, 0.95, 0xf0f9ff, { opacity: 0.88 });
      // Main curved golden-limestone cliff backdrop
      b.box(0, 0.38, -2.5, 9.2, 4.4, 3.4, 0xd6c3a5);
      b.box(0, 4.78, -2.6, 8.8, 0.75, 3.2, 0x4d7c0f); // Hardy cliffside green scrub
      // Iconic colonnade of 7 towering vertically-fluted golden-ivory limestone sea pillars!
      const cols: [number, number, number, number][] = [
        [-3.6, -0.5, 1.15, 5.2],
        [-2.4, -0.2, 1.05, 5.8],
        [-1.2, 0.0, 1.12, 6.2],
        [0.0, 0.1, 1.18, 6.5],
        [1.2, 0.0, 1.1, 6.0],
        [2.4, -0.2, 1.05, 5.5],
        [3.6, -0.5, 1.12, 4.9],
      ];
      for (let i = 0; i < cols.length; i++) {
        const [px, pz, pw, ph] = cols[i];
        const tone = i % 2 === 0 ? 0xfef3c7 : 0xe7dcc8;
        b.box(px, 0.38, pz, pw, ph * 0.45, 1.2, 0xd97706); // Wave-darkened amber base
        b.box(px, 0.38 + ph * 0.45, pz, pw * 0.9, ph * 0.55, 1.1, tone); // Sunlit fluted column shaft
        b.box(px, 0.38 + ph, pz, pw * 1.05, 0.35, 1.15, 0xfde68a); // Eroded natural "capital" crown
      }
      return true;
    }

    case 'ag13darbysinkhole': {
      // Sun-bleached flat pale-limestone Barbuda Highlands rim cut open to reveal Darby Cave
      const lime = 0xe7e5e4;
      const karst = 0xd6d3d1;
      // Sunken subterranean emerald rainforest floor 21 m below rim
      b.box(0, 0, 0, 9.8, 0.45, 9.4, 0x14532d);
      b.box(0, 0.45, 0.2, 6.2, 0.25, 5.8, 0x166534);
      // Surrounding curved karst cliff walls forming the deep sinkhole bowl (cutaway in front)
      b.box(0, 0.45, -3.5, 9.6, 4.3, 2.2, karst);
      b.box(-3.8, 0.45, -0.4, 2.2, 4.3, 7.6, lime);
      b.box(3.8, 0.45, -0.4, 2.2, 4.3, 7.6, lime);
      // Dramatic 7 m overhanging karst limestone lip festooned with hanging stalactites!
      b.box(0, 4.25, -2.5, 8.8, 0.85, 2.6, 0xf5f5f4);
      b.box(-2.9, 4.25, -0.3, 2.2, 0.85, 5.4, 0xf5f5f4);
      // Arid coastal scrub bushes atop the flat limestone plateau rim
      for (const [bx, bz] of [[-3.8, -3.2], [0.2, -3.7], [3.8, -3.1], [-3.9, 2.1], [3.9, 2.1]]) {
        b.box(bx, 4.85, bz, 1.25, 0.6, 1.25, 0x65a30d);
      }
      // Long calcite stalactites hanging from the undercut overhang
      for (const [sx, sz, sh] of [
        [-2.3, -1.6, 1.8],
        [-0.9, -1.5, 2.1],
        [0.8, -1.6, 1.7],
        [2.2, -1.5, 1.9],
        [-2.2, 0.4, 1.5],
      ]) {
        b.box(sx, 4.25 - sh, sz, 0.36, sh, 0.36, 0xfef3c7);
      }
      // Secret sunken tropical rainforest of soaring palmetto palms & hanging lianas inside the sinkhole
      for (const [px, pz, ph] of [[-1.2, 0.2, 4.4], [1.3, -0.1, 4.9], [0.1, 1.6, 3.8], [-1.7, 2.2, 3.2]]) {
        b.box(px, 0.7, pz, 0.28, ph, 0.28, 0x78350f);
        b.box(px, 0.7 + ph, pz, 1.75, 0.58, 1.75, 0x16a34a);
        b.box(px, 0.7 + ph + 0.45, pz, 1.05, 0.35, 1.05, 0x22c55e);
      }
      // Hanging emerald liana vines trailing down into the shaded oasis
      for (const [vx, vz] of [[-1.6, -1.3], [0.0, -1.3], [1.6, -1.3]]) {
        b.box(vx, 1.8, vz, 0.12, 2.45, 0.12, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇰🇳 ST. KITTS AND NEVIS (+8)
    // ==========================================
    case 'kn13mountliamuiga': {
      // Lush emerald rainforest lower slopes of northern St. Kitts
      b.box(0, 0, 0, 10.4, 0.52, 9.8, 0x14532d);
      b.box(0, 0.52, 0, 9.2, 1.0, 8.6, 0x166534);
      b.box(0, 1.52, 0, 7.8, 1.1, 7.4, 0x15803d);
      b.box(0, 2.62, 0, 6.4, 1.15, 6.0, 0x16a34a);
      // Wide jagged circular stratovolcano caldera rim rising around the deep crater bowl!
      const rim = 0x15803d;
      const crag = 0x44403c;
      // Four sweeping crater walls enclosing a sunken central caldera
      b.box(0, 3.77, -2.25, 5.4, 2.2, 1.35, rim);
      b.box(0, 3.77, 2.25, 5.4, 1.55, 1.25, rim); // Slightly lower front rim so crater lake is visible!
      b.box(-2.3, 3.77, 0, 1.35, 2.0, 4.8, rim);
      b.box(2.3, 3.77, 0, 1.35, 2.1, 4.8, rim);
      // Highest 1,156 m summit crags crowning the back volcanic rim
      b.box(-0.9, 5.97, -2.25, 2.0, 1.35, 1.15, crag);
      b.box(1.2, 5.97, -2.15, 1.8, 1.65, 1.1, 0x57534e);
      b.box(1.2, 7.62, -2.15, 0.95, 0.55, 0.85, crag);
      // Luminous cerulean volcanic crater lake nested visibly inside the verdant bowl!
      b.box(0, 3.77, 0, 3.3, 0.42, 3.2, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.45, opacity: 0.9 });
      b.box(0, 4.18, 0, 2.1, 0.14, 2.0, 0x38bdf8, { opacity: 0.85 });
      // Swirling silver-white trade-wind summit clouds
      b.box(-2.6, 5.8, -0.8, 2.1, 0.46, 1.6, 0xf8fafc, { opacity: 0.74 });
      b.box(2.5, 6.4, -1.4, 2.2, 0.48, 1.5, 0xf1f5f9, { opacity: 0.74 });
      return true;
    }

    case 'kn13bathhotel': {
      // Terraced Nevis botanical hillside slope
      b.box(0, 0, 0, 10.2, 0.45, 9.6, 0x15803d);
      b.box(0, 0.45, -1.6, 9.4, 1.05, 5.8, 0x166534);
      // Grand 1778 Georgian cut-stone Bath Hotel manor perched on upper terrace
      const stone = 0xa8a29e;
      const trim = 0xe7e5e4;
      b.box(0, 1.5, -2.2, 6.8, 1.45, 3.2, stone);
      // Ground-floor Georgian arched veranda piers
      for (const ax of [-2.8, -1.4, 0, 1.4, 2.8]) {
        b.box(ax, 1.5, -0.5, 0.38, 1.45, 0.36, trim);
      }
      // Second story cut-stone facade & luminous Georgian windows
      b.box(0, 2.95, -2.1, 6.6, 1.55, 3.3, 0xd6d3d1);
      for (const wx of [-2.2, -0.75, 0.75, 2.2]) {
        b.box(wx, 3.35, -0.4, 0.58, 0.75, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // Stepped cedar-brown Georgian hipped roof
      b.box(0, 4.5, -2.1, 7.2, 0.42, 3.8, 0x7c2d12);
      b.box(0, 4.92, -2.1, 5.6, 0.45, 2.6, 0x9a3412);
      b.box(0, 5.37, -2.1, 3.8, 0.36, 1.4, 0x7c2d12);
      // Cascading foreground stone thermal bath channels & steaming 42°C turquoise pools!
      b.box(0, 0.45, 2.3, 6.4, 0.55, 3.2, 0x78716c);
      b.box(-1.6, 0.95, 2.2, 2.4, 0.2, 2.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.55, opacity: 0.9 });
      b.box(1.6, 0.95, 2.2, 2.4, 0.2, 2.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.55, opacity: 0.9 });
      // Rising translucent white geothermal mineral steam plumes
      for (const [sx, sy, sz] of [[-1.6, 1.45, 2.1], [-1.2, 2.15, 2.3], [1.6, 1.5, 2.2], [1.9, 2.25, 2.0]]) {
        b.box(sx, sy, sz, 0.95, 0.55, 0.95, 0xf8fafc, { opacity: 0.65 });
      }
      // Garden royal palms flanking the spa
      for (const px of [-4.0, 4.0]) {
        b.box(px, 0.45, 2.6, 0.26, 2.1, 0.26, 0x78350f);
        b.box(px, 2.55, 2.6, 1.35, 0.48, 1.35, 0x16a34a);
      }
      return true;
    }

    case 'kn13independencesq': {
      // Iconic Union-Jack patterned palm park lawn of Basseterre's Independence Square
      b.box(0, 0, 0, 10.6, 0.62, 10.0, 0x15803d);
      // Geometric cross & walkway paths
      b.box(0, 0.62, 1.6, 9.8, 0.14, 0.9, 0xe7e5e4);
      b.box(0, 0.62, 1.6, 0.9, 0.14, 5.4, 0xe7e5e4);
      // Central tiered colonial cast-iron water fountain with sparkling water spray
      b.box(0, 0.65, 1.6, 2.8, 0.48, 2.8, 0xd6d3d1);
      b.box(0, 1.1, 1.6, 2.1, 0.16, 2.1, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      b.box(0, 1.2, 1.6, 0.55, 1.15, 0.55, 0x334155);
      b.box(0, 1.9, 1.6, 1.2, 0.24, 1.2, 0x475569);
      b.box(0, 2.35, 1.6, 0.45, 0.72, 0.45, 0x7dd3fc, { opacity: 0.85 });
      // Twin-spired gray-limestone Immaculate Conception Co-Cathedral anchoring the back flank!
      const stone = 0x94a3b8;
      const trim = 0xe2e8f0;
      b.box(0, 0.62, -2.4, 6.6, 3.1, 3.6, stone);
      b.box(0, 0.72, -0.56, 1.25, 1.5, 0.16, 0x451a03); // Central church portal
      b.box(0, 2.45, -0.56, 0.92, 0.88, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0, 3.72, -2.4, 5.0, 0.75, 3.3, 0x334155);
      // Symmetrical twin cathedral spires with clock dials
      for (const tx of [-2.35, 2.35]) {
        b.box(tx, 0.62, -1.5, 1.75, 4.6, 1.75, stone);
        b.box(tx, 4.1, -0.58, 0.68, 0.68, 0.12, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.65 });
        b.box(tx, 5.22, -1.5, 1.95, 0.28, 1.95, trim);
        b.box(tx, 5.5, -1.5, 1.3, 1.05, 1.3, 0x475569);
        b.box(tx, 6.55, -1.5, 0.72, 0.95, 0.72, 0x334155);
        b.box(tx, 7.5, -1.5, 0.14, 0.65, 0.14, 0xfacc15);
      }
      // Flanking Georgian colonial Basseterre courthouse/townhouses bordering the square
      b.box(-4.35, 0.62, 1.6, 1.45, 2.1, 3.4, 0xfef3c7);
      b.box(-4.35, 2.72, 1.6, 1.65, 0.5, 3.6, 0x991b1b);
      b.box(4.35, 0.62, 1.6, 1.45, 2.1, 3.4, 0xe7dcc8);
      b.box(4.35, 2.72, 1.6, 1.65, 0.5, 3.6, 0x0f766e);
      // Four corner royal palms in the square
      for (const [px, pz] of [[-2.9, 0.1], [2.9, 0.1], [-2.9, 3.6], [2.9, 3.6]]) {
        b.box(px, 0.62, pz, 0.24, 2.0, 0.24, 0x78350f);
        b.box(px, 2.6, pz, 1.25, 0.45, 1.25, 0x16a34a);
      }
      return true;
    }

    case 'kn13hamiltonhouse': {
      // Charlestown turquoise waterfront strip & historic stone seawall
      b.box(0, 0, 3.5, 10.2, 0.56, 2.4, 0x0284c7);
      b.box(0, 0.54, 3.5, 9.8, 0.14, 2.0, 0x22d3ee, { opacity: 0.78 });
      // Leafy waterfront courtyard garden terrace
      b.box(0, 0, -0.9, 10.2, 0.88, 7.0, 0x15803d);
      b.box(0, 0.88, 2.35, 10.0, 0.44, 0.48, 0xa8a29e); // Low stone garden wall
      // Authentic Georgian two-story volcanic-stone birthplace of Alexander Hamilton
      const volcanic = 0x78716c;
      const cream = 0xfef3c7;
      const shutter = 0x166534;
      // Rough-hewn volcanic-stone ground story
      b.box(0, 0.88, -1.1, 6.4, 1.8, 4.0, volcanic);
      // Cream-plastered upper story with forest-green louvered shutters & glowing windows
      b.box(0, 2.68, -1.1, 6.2, 1.95, 3.8, cream);
      for (const wx of [-2.0, 2.0]) {
        b.box(wx, 3.05, 0.84, 0.95, 1.05, 0.14, shutter);
        b.box(wx, 3.18, 0.88, 0.48, 0.72, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      b.box(0, 2.95, 0.84, 0.95, 1.25, 0.16, 0x14532d); // Upper main Georgian doorway
      // Signature sweeping symmetrical double exterior stone staircase!
      b.box(0, 2.35, 1.45, 2.2, 0.42, 1.25, 0xd6d3d1); // Upper landing
      b.box(-1.55, 1.62, 1.45, 1.25, 0.75, 1.0, 0xa8a29e);
      b.box(-2.45, 0.88, 1.45, 1.05, 0.75, 1.0, 0xd6d3d1);
      b.box(1.55, 1.62, 1.45, 1.25, 0.75, 1.0, 0xa8a29e);
      b.box(2.45, 0.88, 1.45, 1.05, 0.75, 1.0, 0xd6d3d1);
      // Cedar-shingle hipped roof
      b.box(0, 4.63, -1.1, 6.8, 0.46, 4.4, 0x78350f);
      b.box(0, 5.09, -1.1, 5.4, 0.48, 3.2, 0x92400e);
      b.box(0, 5.57, -1.1, 3.6, 0.4, 1.8, 0x78350f);
      // Historic stone estate kitchen wing & flanking Charlestown palms
      b.box(-3.8, 0.88, -2.5, 1.9, 1.45, 1.8, volcanic);
      b.box(-3.8, 2.33, -2.5, 2.1, 0.45, 2.0, 0x92400e);
      for (const px of [-4.0, 4.0]) {
        b.box(px, 0.88, 0.5, 0.25, 2.4, 0.25, 0x78350f);
        b.box(px, 3.25, 0.5, 1.4, 0.5, 1.4, 0x16a34a);
      }
      return true;
    }

    case 'kn13scenicrailway': {
      // Deep tropical volcanic ravine ("ghaut") with trickling blue mountain stream below
      b.box(0, 0, 0, 10.8, 0.42, 8.8, 0x14532d);
      b.box(0, 0.4, 0, 2.2, 0.16, 8.4, 0x0284c7, { opacity: 0.85 });
      // Steep emerald sugarcane-clad canyon walls on left & right
      b.box(-4.3, 0.42, 0, 2.2, 3.2, 8.4, 0x15803d);
      b.box(4.3, 0.42, 0, 2.2, 3.2, 8.4, 0x15803d);
      b.box(-4.5, 3.62, -2.0, 1.8, 1.1, 3.4, 0x65a30d); // Sugarcane terrace
      b.box(4.5, 3.62, 2.0, 1.8, 1.1, 3.4, 0x65a30d);
      // Soaring 1912 riveted dark-steel narrow-gauge trestle viaduct!
      const iron = 0x334155;
      const ironDark = 0x1e293b;
      for (const px of [-2.1, 2.1]) {
        b.box(px, 0.42, -0.75, 0.36, 3.2, 0.36, ironDark);
        b.box(px, 0.42, 0.75, 0.36, 3.2, 0.36, ironDark);
        b.box(px, 1.8, 0, 0.32, 0.24, 1.6, iron); // Cross-brace
        b.box(px, 2.9, 0, 0.32, 0.24, 1.6, iron);
      }
      // Riveted steel plate-girder span & wooden railway sleepers
      b.box(0, 3.42, 0, 10.4, 0.52, 1.75, iron);
      b.box(0, 3.94, 0, 10.4, 0.12, 1.1, 0x78350f);
      // Iconic cobalt-blue & sunshine-yellow St. Kitts double-decker Sugar Train crossing!
      // Lead locomotive (right)
      b.box(2.7, 4.06, 0, 2.1, 1.15, 1.25, 0x1d4ed8);
      b.box(2.7, 5.21, 0, 1.75, 0.32, 1.15, 0xfacc15);
      b.box(3.78, 4.65, 0, 0.14, 0.34, 0.34, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.1 }); // Headlamp
      // Two bright open-air double-decker sightseeing coaches
      for (const cx of [-0.1, -2.85]) {
        b.box(cx, 4.06, 0, 2.35, 0.92, 1.22, 0x0284c7); // Lower blue cabin
        b.box(cx, 4.98, 0, 2.35, 0.32, 1.22, 0xfacc15); // Yellow upper railing
        for (const postX of [-0.95, 0, 0.95]) {
          b.box(cx + postX, 5.3, -0.52, 0.1, 0.65, 0.1, 0xf8fafc);
          b.box(cx + postX, 5.3, 0.52, 0.1, 0.65, 0.1, 0xf8fafc);
        }
        b.box(cx, 5.95, 0, 2.45, 0.18, 1.32, 0xf8fafc); // Breezy white sun canopy
      }
      return true;
    }

    case 'kn13cottlechurch': {
      // Peaceful northern Nevis Round Hill grassy estate terrace & stone churchyard plinth
      b.box(0, 0, 0, 10.4, 0.72, 10.0, 0x15803d);
      b.box(0, 0.72, -0.2, 8.8, 0.45, 8.6, 0x16a34a);
      b.box(0, 1.17, 0, 6.6, 0.38, 7.8, 0xa8a29e); // Raised stone sanctuary floor
      // Low volcanic-stone churchyard perimeter wall with open entry gate
      b.box(-3.8, 1.17, 4.0, 2.4, 0.62, 0.45, 0x78716c);
      b.box(3.8, 1.17, 4.0, 2.4, 0.62, 0.45, 0x78716c);
      b.box(0, 1.17, -4.15, 8.2, 0.62, 0.45, 0x78716c);
      // Open-air roofless 1824 volcanic-stone chapel walls with crisp cream corner quoins!
      const stone = 0x78716c;
      const quoin = 0xe7e5e4;
      // Left & right nave walls pierced by tall open arched Georgian lancet window bays
      for (const sx of [-2.65, 2.65]) {
        for (const pz of [-2.8, -1.0, 0.8, 2.6]) {
          b.box(sx, 1.55, pz, 0.75, 3.1, 0.8, stone);
        }
        b.box(sx, 1.55, -0.1, 0.75, 0.95, 6.2, stone); // Lower sill wall
        b.box(sx, 4.25, -0.1, 0.75, 0.52, 6.2, stone); // Upper arched lintel course
        b.box(sx, 1.55, -2.95, 0.82, 3.2, 0.52, quoin); // Corner quoins
        b.box(sx, 1.55, 2.85, 0.82, 3.2, 0.52, quoin);
      }
      // East sanctuary wall & sunlit open stone altar platform
      b.box(0, 1.55, -2.95, 5.8, 3.25, 0.75, stone);
      b.box(0, 1.55, -2.0, 2.6, 0.65, 1.25, quoin); // Stone altar
      // Soaring triangular front west gable & open arched portal
      b.box(-1.65, 1.55, 2.85, 2.3, 3.25, 0.75, stone);
      b.box(1.65, 1.55, 2.85, 2.3, 3.25, 0.75, stone);
      b.box(0, 4.15, 2.85, 5.6, 0.72, 0.75, stone);
      b.box(0, 4.87, 2.85, 4.0, 0.7, 0.68, stone);
      b.box(0, 5.57, 2.85, 2.3, 0.68, 0.62, quoin);
      b.box(0, 6.25, 2.85, 1.0, 0.48, 0.55, stone);
      // Swaying Nevis coconut palms & bright crimson hibiscus bushes around the ruins
      for (const [px, pz] of [[-4.1, -2.2], [4.1, -2.4], [-4.0, 2.9], [4.0, 2.8]]) {
        b.box(px, 0.72, pz, 0.28, 2.8, 0.28, 0x78350f);
        b.box(px, 3.5, pz, 1.55, 0.55, 1.55, 0x15803d);
      }
      b.box(-3.6, 1.17, 0.4, 0.95, 0.75, 0.95, 0xe11d48);
      b.box(3.6, 1.17, 0.4, 0.95, 0.75, 0.95, 0xe11d48);
      return true;
    }

    case 'kn13cockleshellbay': {
      // Sparkling turquoise two-mile Narrows strait stretching across the center!
      b.box(0, 0, 0, 10.8, 0.62, 9.8, 0x0284c7);
      b.box(0, 0.58, 0.4, 10.4, 0.16, 8.0, 0x06b6d4, { opacity: 0.78 });
      // Sweeping golden-sand crescent of Cockleshell Bay (foreground) & emerald peninsula bluff (left)
      b.box(-0.6, 0.62, 3.1, 9.4, 0.55, 3.0, 0xfde68a);
      b.box(-3.6, 0.62, 1.4, 3.2, 0.52, 2.2, 0xfcd34d);
      b.box(-4.2, 1.14, 2.6, 2.2, 1.65, 3.4, 0x15803d); // Southeast Peninsula green headland
      // Rustic wooden boat jetty extending into the Narrows & moored catamaran
      b.box(0.5, 0.72, 0.8, 0.9, 0.24, 3.4, 0x92400e);
      b.box(-1.6, 0.7, 0.3, 1.75, 0.36, 1.0, 0xf8fafc); // Catamaran hull
      b.box(-1.6, 1.06, 0.3, 0.12, 1.9, 0.12, 0xe2e8f0);
      b.box(-1.2, 1.45, 0.3, 0.78, 1.25, 0.08, 0x38bdf8);
      // Breezy thatched beach tiki pavilion & leaning palms on Cockleshell sands
      b.box(-2.4, 1.17, 3.2, 1.7, 1.0, 1.6, 0x78350f);
      b.box(-2.4, 2.17, 3.2, 2.1, 0.45, 2.0, 0xa16207);
      for (const [px, pz] of [[-3.6, 1.9], [2.6, 3.4], [3.8, 2.8]]) {
        b.box(px, 1.17, pz, 0.24, 1.9, 0.24, 0x78350f);
        b.box(px, 3.05, pz, 1.35, 0.46, 1.35, 0x16a34a);
      }
      // Iconic symmetrical emerald volcanic cone of Nevis Peak rising across the Narrows!
      const nx = 1.5;
      const nz = -2.9;
      b.box(nx, 0.62, nz, 6.8, 1.05, 3.6, 0x15803d);
      b.box(nx, 1.67, nz, 5.4, 1.2, 3.0, 0x16a34a);
      b.box(nx, 2.87, nz, 3.9, 1.25, 2.35, 0x15803d);
      b.box(nx, 4.12, nz, 2.6, 1.25, 1.75, 0x166534);
      b.box(nx, 5.37, nz, 1.4, 1.05, 1.2, 0x44403c);
      // Signature silver-white trade-wind cloud ring crowning Nevis Peak
      b.box(nx, 5.85, nz + 0.25, 3.0, 0.48, 1.4, 0xf8fafc, { opacity: 0.8 });
      return true;
    }

    case 'kn13oldtreasury': {
      // Basseterre Bay Road waterfront & turquoise Caribbean sea edge
      b.box(0, 0, 3.5, 10.4, 0.34, 2.2, 0x0284c7);
      b.box(0, 0, -0.8, 10.4, 0.48, 6.8, 0x64748b);
      b.box(0, 0.48, -0.6, 9.6, 0.16, 6.0, 0xd6d3d1); // Bay Road promenade
      // Dignified 1894 Victorian tan-limestone Old Treasury Building (National Museum)
      const lime = 0xe7dcc8;
      const trim = 0xf8fafc;
      const mansard = 0x334155;
      // Left & right ground wings framing the iconic central vaulted carriageway archway!
      b.box(-2.85, 0.64, -0.8, 2.9, 3.2, 3.6, lime);
      b.box(2.85, 0.64, -0.8, 2.9, 3.2, 3.6, lime);
      // Central bridging upper gallery above the open waterfront carriageway arch
      b.box(0, 2.35, -0.8, 3.1, 1.65, 3.7, lime);
      b.box(-1.15, 0.64, -0.8, 0.55, 1.75, 3.7, 0xd6c3a5); // Arch piers
      b.box(1.15, 0.64, -0.8, 0.55, 1.75, 3.7, 0xd6c3a5);
      // Crisp white wrap-around colonial timber galleries & balustrades
      b.box(0, 2.25, 1.35, 8.8, 0.22, 0.68, trim);
      b.box(0, 2.55, 1.62, 8.6, 0.34, 0.12, trim);
      for (const px of [-4.1, -2.7, -1.35, 1.35, 2.7, 4.1]) {
        b.box(px, 0.64, 1.58, 0.22, 3.1, 0.22, trim);
      }
      // Warm glowing museum windows along the upper gallery
      for (const wx of [-3.3, -2.0, 0.0, 2.0, 3.3]) {
        b.box(wx, 2.78, 1.04, 0.62, 0.78, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Steep slate-blue Victorian wing roofs & signature central French mansard dome!
      b.box(-2.85, 3.84, -0.8, 3.3, 0.75, 4.0, mansard);
      b.box(2.85, 3.84, -0.8, 3.3, 0.75, 4.0, mansard);
      // Central tall mansard pavilion dome & gilded finial
      b.box(0, 4.0, -0.8, 3.3, 1.15, 3.8, mansard);
      b.box(0, 5.15, -0.8, 2.4, 0.95, 2.8, 0x475569);
      b.box(0, 6.1, -0.8, 1.45, 0.55, 1.7, mansard);
      b.box(0, 6.65, -0.8, 1.55, 0.18, 1.8, trim); // Crest railing
      b.box(0, 6.83, -0.8, 0.16, 0.85, 0.16, 0xfacc15); // Gilded finial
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
