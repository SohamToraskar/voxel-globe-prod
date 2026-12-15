import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 6 — Belgium (+8), Denmark (+8), Finland (+8), Slovenia (+8) = 32 models
export function buildDeepStep6EuropeVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇧🇪 BELGIUM (+8)
    // ==========================================
    case 'be6ghentgraslei': {
      // Leie River shimmering canal foreground
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x0284c7);
      b.box(0, 0.52, 2.6, 12.2, 0.1, 5.4, 0x38bdf8, { opacity: 0.72 });
      // Historic cobbled Graslei stone harbor quay wall
      b.box(0, 0, -2.5, 13.0, 1.05, 5.8, 0x64748b);
      b.box(0, 1.05, -0.4, 12.6, 0.18, 2.2, 0xcbd5e1);
      // Iconic row of 5 Flemish stepped-gable medieval guildhouses along Graslei
      const guilds: [number, number, number, number, number][] = [
        [-4.6, 2.1, 4.4, 0x94a3b8, 0x334155], // Romanesque Grain Warehouse (grey stone)
        [-2.35, 1.9, 4.9, 0xd97706, 0x7c2d12], // Toll House / Grain Measurers ochre
        [-0.25, 2.0, 5.4, 0xeab308, 0x475569], // Gilded Free Boatmen Guildhouse
        [1.95, 1.95, 4.7, 0xb91c1c, 0x1e293b], // Red-brick Renaissance Guildhouse
        [4.2, 2.2, 5.1, 0xe7dcc8, 0x334155], // Cream Brabantine Gothic house
      ];
      for (const [gx, gw, gh, wall, roof] of guilds) {
        b.box(gx, 1.05, -3.1, gw, gh, 3.6, wall);
        // Stepped Flemish gable tiers rising above facade
        b.box(gx, 1.05 + gh, -3.1, gw * 0.78, 0.85, 3.3, wall);
        b.box(gx, 1.9 + gh, -3.1, gw * 0.52, 0.8, 2.8, wall);
        b.box(gx, 2.7 + gh, -3.1, gw * 0.28, 0.75, 2.2, wall);
        // Steep pitched slate roof behind stepped gable
        b.box(gx, 1.05 + gh, -3.3, gw * 0.72, 1.9, 2.6, roof);
        // Warm glowing guildhouse mullion windows
        b.box(gx - gw * 0.22, 2.5, -1.24, 0.42, 0.9, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
        b.box(gx + gw * 0.22, 2.5, -1.24, 0.42, 0.9, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
        b.box(gx, 4.1, -1.24, 0.55, 0.8, 0.14, 0xfde047, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      }
      // Gilded ship finial crowning the Free Boatmen Guildhouse
      b.box(-0.25, 9.9, -2.1, 0.45, 0.65, 0.45, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Moored Flemish river tour barge & canal lantern posts
      b.box(-1.6, 0.55, 3.0, 3.8, 0.55, 1.35, 0x78350f);
      b.box(-1.6, 1.1, 3.0, 2.4, 0.45, 1.05, 0xf8fafc);
      for (const lx of [-4.2, 0.0, 4.2]) {
        b.box(lx, 1.23, 0.45, 0.18, 1.45, 0.18, 0x1e293b);
        b.box(lx, 2.68, 0.45, 0.34, 0.34, 0.34, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      }
      return true;
    }

    case 'be6antwerpcathedral': {
      // Handschoenmarkt cobbled plaza base
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b);
      b.box(0, 0.65, 0.4, 11.6, 0.18, 10.2, 0x94a3b8);
      const sandstone = 0xe7dcc8;
      const trim = 0xd6c3a5;
      const slate = 0x334155;
      // Seven-aisled Brabantine Gothic cathedral nave & transept
      b.box(0.8, 0.83, -0.4, 7.6, 3.4, 6.0, sandstone);
      b.box(0.8, 4.23, -0.4, 7.0, 1.4, 3.6, slate); // pitched nave roof
      // Transept & central crossing lantern dome
      b.box(1.4, 0.83, -0.4, 2.8, 4.2, 7.6, trim);
      b.box(1.4, 5.03, -0.4, 1.8, 2.2, 1.8, sandstone);
      b.box(1.4, 7.23, -0.4, 1.35, 1.1, 1.35, 0x0f766e); // bulbous copper crossing cupola
      // Flying buttresses & stained-glass lancets along south side
      for (const bx of [-0.6, 0.8, 2.2, 3.6]) {
        b.box(bx, 0.83, 2.8, 0.45, 3.6, 0.65, trim);
        b.box(bx + 0.7, 1.9, 2.64, 0.55, 1.65, 0.14, 0x60a5fa, { emissive: 0x3b82f6, emissiveIntensity: 0.55 });
      }
      // West front shorter South Tower (unfinished partner)
      b.box(-3.2, 0.83, 1.65, 2.1, 5.0, 2.1, trim);
      b.box(-3.2, 5.83, 1.65, 2.25, 0.45, 2.25, slate);
      // Iconic 123 m Brabantine Gothic North Lace Spire!
      b.box(-3.2, 0.83, -1.65, 2.55, 5.6, 2.55, sandstone);
      b.box(-3.2, 6.43, -1.65, 2.15, 2.6, 2.15, trim);
      // Gilded clock faces on the iconic tower
      b.box(-3.2, 7.4, -0.52, 0.85, 0.85, 0.14, 0x1e293b);
      b.box(-3.2, 7.4, -0.46, 0.58, 0.58, 0.12, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Octagonal filigreed upper belfry & tapered stone-lace spire
      b.box(-3.2, 9.03, -1.65, 1.6, 2.2, 1.6, sandstone);
      b.box(-3.2, 11.23, -1.65, 1.05, 1.9, 1.05, trim);
      b.box(-3.2, 13.13, -1.65, 0.55, 1.4, 0.55, sandstone);
      b.box(-3.2, 14.53, -1.65, 0.22, 0.9, 0.22, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Grand pointed West Portal
      b.box(-4.3, 0.83, 0.0, 0.65, 3.0, 1.85, 0x78350f);
      b.box(-4.35, 3.6, 0.0, 0.35, 1.2, 1.4, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      return true;
    }

    case 'be6leuventownhall': {
      // Leuven Grote Markt cobbled square
      b.box(0, 0, 0, 13.0, 0.65, 11.6, 0x64748b);
      b.box(0, 0.65, 0.4, 11.4, 0.16, 9.8, 0x94a3b8);
      const limestone = 0xe7dcc8;
      const carve = 0xd6c3a5;
      const slate = 0x334155;
      // Ornate reliquary-like 3-story Brabantine Gothic main hall
      b.box(0, 0.81, -0.6, 8.8, 4.6, 4.2, limestone);
      // Grand stone ceremonial double stair at entrance
      b.box(0, 0.81, 1.85, 3.6, 0.95, 0.9, carve);
      b.box(0, 0.81, 2.45, 2.4, 0.5, 0.55, limestone);
      // Three horizontal galleries of Gothic lancet windows & 236 stone statue niches!
      for (const wx of [-3.4, -2.25, -1.1, 0, 1.1, 2.25, 3.4]) {
        // Vertical carved buttress-niche piers between windows
        b.box(wx - 0.55, 0.81, 1.56, 0.34, 4.75, 0.32, carve);
        // Glowing Gothic lancet windows on 3 stories
        b.box(wx, 1.45, 1.54, 0.52, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        b.box(wx, 2.75, 1.54, 0.52, 1.0, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
        b.box(wx, 4.05, 1.54, 0.52, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        // Tiny golden-ochre sculpted niche figures accenting the stonework
        b.box(wx - 0.55, 3.1, 1.74, 0.18, 0.42, 0.14, 0xfde68a);
      }
      // Steeply pitched slate roof with dormer tiers
      b.box(0, 5.41, -0.6, 8.6, 1.4, 3.7, slate);
      b.box(0, 6.81, -0.6, 8.2, 1.2, 2.4, 0x1e293b);
      b.box(0, 8.01, -0.6, 7.8, 0.75, 1.1, slate);
      // Perforated stone roof balustrade & dormer accents
      for (const dx of [-2.8, -1.0, 1.0, 2.8]) {
        b.box(dx, 5.55, 1.25, 0.55, 0.75, 0.4, limestone);
      }
      // Signature SIX slender octagonal turrets (4 corners + 2 tall gable-ridge spires!)
      const turrets: [number, number, number][] = [
        [-4.45, 1.45, 8.6],
        [4.45, 1.45, 8.6],
        [-4.45, -2.65, 8.6],
        [4.45, -2.65, 8.6],
        [-4.45, -0.6, 10.6],
        [4.45, -0.6, 10.6],
      ];
      for (const [tx, tz, th] of turrets) {
        b.box(tx, 0.81, tz, 0.92, th, 0.92, carve);
        b.box(tx, 0.81 + th, tz, 0.62, 1.15, 0.62, limestone);
        b.box(tx, 1.96 + th, tz, 0.24, 0.85, 0.24, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      return true;
    }

    case 'be6waterloolionsmound': {
      // Rolling green Walloon Brabant battlefield meadow
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, 0, 11.6, 0.2, 10.6, 0x16a34a);
      // Colossal 43 m stepped grass-covered Butte du Lion earthen cone!
      const tiers: [number, number, number][] = [
        [9.4, 0.85, 1.05],
        [8.0, 1.9, 1.05],
        [6.7, 2.95, 1.05],
        [5.4, 4.0, 1.05],
        [4.2, 5.05, 1.05],
        [3.1, 6.1, 0.95],
      ];
      for (let i = 0; i < tiers.length; i++) {
        const [w, y, h] = tiers[i];
        b.box(0, y, -0.2, w, h, w, i % 2 === 0 ? 0x16a34a : 0x22c55e);
      }
      // Iconic straight 226-step stone staircase ascending the front slope
      for (let s = 0; s < 6; s++) {
        b.box(0, 0.85 + s * 1.02, 4.6 - s * 0.62, 1.35, 1.08, 0.85, 0xcbd5e1);
        b.box(-0.78, 1.05 + s * 1.02, 4.6 - s * 0.62, 0.16, 1.08, 0.85, 0x64748b);
        b.box(0.78, 1.05 + s * 1.02, 4.6 - s * 0.62, 0.16, 1.08, 0.85, 0x64748b);
      }
      // Summit viewing terrace & tall Neoclassical stone pedestal
      b.box(0, 7.05, -0.2, 2.8, 0.45, 2.8, 0x94a3b8);
      b.box(0, 7.5, -0.2, 1.75, 2.55, 1.35, 0xd6d3d1);
      b.box(0, 10.05, -0.2, 2.0, 0.35, 1.55, 0xa8a29e);
      // 28-tonne cast-iron Lion gazing defiantly south toward France with paw on globe!
      const iron = 0x334155;
      const darkIron = 0x1e293b;
      b.box(-0.1, 10.4, -0.2, 1.65, 0.9, 0.78, iron); // lion torso
      b.box(0.65, 10.75, -0.2, 0.72, 0.92, 0.86, darkIron); // sculpted mane & head
      b.box(1.05, 10.95, -0.2, 0.32, 0.42, 0.48, iron); // roaring muzzle
      b.box(0.92, 10.4, 0.08, 0.36, 0.36, 0.36, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 }); // globe beneath paw
      b.box(-0.85, 10.75, -0.2, 0.22, 0.65, 0.22, darkIron); // arched tail
      // Neoclassical Rotunda Panorama building tucked at the mound's base
      b.box(-4.2, 0.85, 3.6, 2.4, 1.45, 2.4, 0xf8fafc);
      b.box(-4.2, 2.3, 3.6, 2.0, 0.55, 2.0, 0x94a3b8);
      return true;
    }

    case 'be6hallerbosbluebells': {
      // Undulating dark-soil woodland floor blanketed in vibrant purple wild bluebells!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x3b0764);
      b.box(0, 0.65, 0, 12.2, 0.38, 11.0, 0x6d28d9);
      // Undulating violet-indigo bluebell hills & glowing flower clusters
      b.box(-3.2, 1.03, -2.0, 5.4, 0.65, 5.6, 0x7c3aed);
      b.box(3.2, 1.03, -1.8, 5.2, 0.75, 5.8, 0x8b5cf6);
      b.box(0, 1.03, 2.6, 10.8, 0.4, 4.4, 0x7c3aed);
      // Winding earthy woodland walking trail through the purple carpet
      b.box(-0.2, 1.05, 3.8, 1.6, 0.22, 3.6, 0x92400e);
      b.box(0.4, 1.05, 0.6, 1.5, 0.24, 3.6, 0xa16207);
      b.box(-0.5, 1.05, -2.6, 1.5, 0.26, 3.8, 0x92400e);
      // Luminous lavender-bluebell blossom tufts across the forest floor
      for (const [fx, fy, fz] of [
        [-4.2, 1.68, -2.8], [-2.2, 1.68, -0.6], [-3.8, 1.43, 2.4],
        [2.6, 1.78, -2.4], [4.2, 1.78, 0.4], [2.8, 1.43, 3.2],
        [-1.4, 1.43, 3.8], [1.4, 1.43, 1.8],
      ]) {
        b.box(fx, fy, fz, 1.45, 0.28, 1.35, 0xa78bfa, { emissive: 0x7c3aed, emissiveIntensity: 0.45 });
      }
      // Soaring silver-gray Cathedral Beech trunks & golden-lit spring green canopy!
      const trees: [number, number, number, number][] = [
        [-4.4, 1.68, -3.2, 6.2],
        [-2.2, 1.68, -1.6, 7.0],
        [-4.0, 1.43, 2.2, 5.8],
        [2.4, 1.78, -2.8, 6.8],
        [4.5, 1.78, -0.6, 6.4],
        [3.2, 1.43, 2.8, 5.9],
      ];
      for (const [tx, ty, tz, th] of trees) {
        b.box(tx, ty, tz, 0.65, th, 0.65, 0x94a3b8); // silver-gray beech bark
        b.box(tx, ty + th * 0.82, tz, 2.8, 1.4, 2.8, 0x15803d);
        b.box(tx, ty + th + 0.2, tz, 2.1, 1.15, 2.1, 0x4ade80); // fresh April beech leaf glow
      }
      // Ethereal golden spring sunbeam shaft filtering through the beech cathedral
      b.box(0.2, 1.4, -0.4, 1.1, 7.2, 1.1, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.4, opacity: 0.24 });
      return true;
    }

    case 'be6ypresmeningate': {
      // Ypres cobbled avenue & moat rampart base
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b);
      b.box(0, 0.65, 2.2, 12.2, 0.16, 4.4, 0x94a3b8);
      // Red poppy remembrance flowerbeds along the avenue
      for (const px of [-4.6, -2.8, 2.8, 4.6]) {
        b.box(px, 0.81, 4.0, 1.2, 0.28, 0.85, 0x15803d);
        b.box(px, 1.09, 4.0, 0.85, 0.22, 0.55, 0xdc2626, { emissive: 0xef4444, emissiveIntensity: 0.45 });
      }
      // Left-Foreground: Sir Reginald Blomfield's Portland-stone MENIN GATE Memorial Arch!
      const portland = 0xf1f5f9;
      const trim = 0xcbd5e1;
      b.box(-3.2, 0.81, 1.2, 1.65, 3.8, 3.6, portland); // left pier
      b.box(-0.2, 0.81, 1.2, 1.65, 3.8, 3.6, portland); // right pier
      b.box(-1.7, 3.9, 1.2, 4.85, 1.35, 3.8, portland); // monumental entablature
      b.box(-1.7, 5.25, 1.2, 4.2, 0.55, 3.2, trim); // sarcophagus pediment
      // Glowing carved name panels & Last Post memorial lamps inside the barrel vault
      b.box(-2.34, 2.0, 1.2, 0.12, 1.8, 2.6, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(-1.06, 2.0, 1.2, 0.12, 1.8, 2.6, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Stone Lion of Flanders atop Menin Gate attic
      b.box(-1.7, 5.8, 2.55, 0.95, 0.72, 0.65, 0xd6c3a5);
      // Right-Background: Rebuilt UNESCO 70 m Ypres CLOTH HALL & BELFRY!
      const brick = 0xd6c3a5;
      const slate = 0x334155;
      b.box(3.1, 0.81, -2.4, 5.4, 3.1, 3.2, brick); // Cloth Hall wing
      b.box(3.1, 3.91, -2.4, 5.5, 1.35, 3.0, slate);
      // Towering 70 m Belfry rising straight from Cloth Hall center
      b.box(3.1, 3.91, -2.4, 2.25, 5.2, 2.25, brick);
      // Four corner belfry turrets & tall central slate spire + golden dragon
      for (const [cx, cz] of [[2.0, -1.3], [4.2, -1.3], [2.0, -3.5], [4.2, -3.5]]) {
        b.box(cx, 8.6, cz, 0.55, 1.75, 0.55, brick);
        b.box(cx, 10.35, cz, 0.45, 0.95, 0.45, slate);
      }
      b.box(3.1, 9.11, -2.4, 1.3, 2.3, 1.3, slate);
      b.box(3.1, 11.41, -2.4, 0.65, 1.4, 0.65, 0x1e293b);
      b.box(3.1, 12.81, -2.4, 0.32, 0.75, 0.32, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      return true;
    }

    case 'be6bouilloncastle': {
      // Deep emerald Semois River horseshoe bend wrapping around the fortress ridge!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0f766e);
      b.box(0, 0.5, 3.6, 12.2, 0.1, 3.4, 0x14b8a6, { opacity: 0.78 });
      // Steep dark Ardennes schist rock ridge rising dramatically above the river
      b.box(0, 0.55, -0.8, 10.6, 2.1, 5.8, 0x475569);
      b.box(-0.2, 2.65, -0.8, 9.4, 1.85, 4.4, 0x334155);
      // Wooded Ardennes pine slopes flanking the cliff base
      for (const [px, pz] of [[-4.8, 1.6], [-2.6, 2.1], [2.4, 2.0], [4.8, 1.5], [-4.6, -3.6], [4.6, -3.6]]) {
        b.box(px, 0.55, pz, 1.15, 1.65, 1.15, 0x14532d);
        b.box(px, 2.2, pz, 0.72, 1.0, 0.72, 0x15803d);
      }
      // Three-section elongated medieval fortress spine of Godfrey of Bouillon
      const stone = 0x64748b;
      const darkSlate = 0x1e293b;
      // West curtain wall & bastion
      b.box(-3.1, 4.5, -0.8, 3.0, 2.4, 3.0, stone);
      b.box(-3.1, 6.9, -0.8, 3.1, 0.9, 2.6, darkSlate);
      // Drawbridge wooden viaduct spanning rock-cut moat
      b.box(-1.05, 5.1, -0.8, 1.35, 0.35, 1.35, 0x78350f);
      // Central medieval keep & 1551 Austria Tower crowning the spur!
      b.box(0.8, 4.5, -0.8, 3.2, 3.2, 3.2, 0x94a3b8);
      b.box(0.8, 7.7, -0.8, 2.2, 2.6, 2.2, stone);
      b.box(0.8, 10.3, -0.8, 2.45, 1.15, 2.45, darkSlate);
      b.box(0.8, 11.45, -0.8, 1.4, 0.95, 1.4, 0x0f172a);
      b.box(0.8, 12.4, -0.8, 0.16, 1.2, 0.16, 0xe2e8f0);
      b.box(1.15, 13.15, -0.8, 0.65, 0.42, 0.1, 0xdc2626); // Walloon banner
      // East Vauban bastion & arrow-slit glowing torch windows
      b.box(3.5, 4.5, -0.8, 2.4, 2.1, 2.8, stone);
      for (const wx of [-3.1, 0.2, 1.4, 3.5]) {
        b.box(wx, 5.7, 0.85, 0.38, 0.68, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      return true;
    }

    case 'be6durbuyvillage': {
      // Ourthe River curving past the "smallest city in the world"
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      b.box(0, 0.48, 3.4, 12.8, 0.18, 3.2, 0x0284c7);
      // Stone arch bridge over the Ourthe
      b.box(0.4, 0.55, 3.4, 2.2, 0.85, 3.6, 0x94a3b8);
      b.box(0.4, 0.55, 3.4, 1.2, 0.5, 3.7, 0x0369a1);
      // Right side: Dramatic 300-million-year-old Rocher de la Falize folded anticline cliff!
      b.box(4.3, 0.55, -0.6, 3.4, 4.8, 4.6, 0x64748b);
      b.box(4.3, 5.35, -0.6, 2.6, 1.6, 3.8, 0x94a3b8);
      b.box(4.3, 6.95, -0.6, 2.8, 0.75, 3.4, 0x166534); // forest crest
      // Anticline U-fold limestone stripe accent
      b.box(4.3, 3.2, 1.74, 2.2, 0.55, 0.18, 0xcbd5e1);
      b.box(3.4, 1.8, 1.74, 0.55, 1.8, 0.18, 0xcbd5e1);
      b.box(5.2, 1.8, 1.74, 0.55, 1.8, 0.18, 0xcbd5e1);
      // Left hilltop: Storybook turreted Durbuy Castle perched on rocky crag!
      b.box(-3.2, 0.55, -2.4, 4.6, 2.3, 4.2, 0x475569);
      b.box(-3.2, 2.85, -2.4, 3.8, 2.9, 3.2, 0xd6d3d1);
      b.box(-3.2, 5.75, -2.4, 4.0, 1.25, 3.4, 0x1e293b); // blue-slate castle roof
      // Twin conical corner turrets
      for (const tx of [-4.9, -1.5]) {
        b.box(tx, 2.85, -0.9, 1.05, 4.2, 1.05, 0xcbd5e1);
        b.box(tx, 7.05, -0.9, 1.15, 1.2, 1.15, 0x334155);
        b.box(tx, 8.25, -0.9, 0.55, 0.9, 0.55, 0x1e293b);
      }
      // Cluster of Walloon cobblestone limestone cottages with blue-slate roofs below
      const cottages: [number, number, number, number][] = [
        [-3.6, 0.6, 2.1, 2.1],
        [-1.3, 0.9, 1.9, 2.3],
        [1.0, -0.4, 2.0, 2.2],
        [-0.4, -2.4, 2.1, 2.5],
      ];
      for (const [cx, cz, cw, ch] of cottages) {
        b.box(cx, 0.55, cz, cw, ch, 1.85, 0xe2e8f0);
        b.box(cx, 0.55 + ch, cz, cw + 0.18, 0.95, 2.0, 0x334155);
        b.box(cx, 1.35, cz + 0.95, 0.45, 0.55, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      return true;
    }

    // ==========================================
    // 🇩🇰 DENMARK (+8)
    // ==========================================
    case 'dk6aarhusarosrainbow': {
      // Aarhus urban plaza base
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x475569);
      b.box(0, 0.65, 0, 11.6, 0.18, 10.4, 0x94a3b8);
      // Iconic 10-story red-brick ARoS Aarhus Art Museum cube
      const brick = 0x991b1b;
      const darkBrick = 0x7f1d1d;
      b.box(0, 0.83, 0, 8.4, 5.6, 7.2, brick);
      // Deep vertical recessed glass gallery atrium slit on front facade
      b.box(0, 0.83, 3.64, 2.2, 5.4, 0.16, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      // Crisp Nordic horizontal window bands
      for (const wy of [2.1, 3.6, 5.1]) {
        b.box(-2.6, wy, 3.64, 2.1, 0.45, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(2.6, wy, 3.64, 2.1, 0.45, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Roof terrace deck & slender structural support pillars
      b.box(0, 6.43, 0, 8.6, 0.32, 7.4, darkBrick);
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        b.box(Math.cos(ang) * 3.0, 6.75, Math.sin(ang) * 3.0, 0.28, 1.25, 0.28, 0xe2e8f0);
      }
      // Olafur Eliasson's glowing 360° "Your rainbow panorama" glass skywalk ring!
      const spectrum = [
        0xef4444, 0xf97316, 0xf59e0b, 0xeab308,
        0x84cc16, 0x22c55e, 0x10b981, 0x06b6d4,
        0x0ea5e9, 0x3b82f6, 0x6366f1, 0x8b5cf6,
        0xa855f7, 0xd946ef, 0xec4899, 0xf43f5e,
      ];
      for (let i = 0; i < spectrum.length; i++) {
        const ang = (i / spectrum.length) * Math.PI * 2;
        const rx = Math.cos(ang) * 3.15;
        const rz = Math.sin(ang) * 3.15;
        const col = spectrum[i];
        b.box(rx, 8.0, rz, 1.35, 1.75, 1.35, col, { emissive: col, emissiveIntensity: 0.58, opacity: 0.88 });
      }
      // Inner white circular walkway deck & roof rim of the skywalk
      b.box(0, 7.9, 0, 4.2, 0.24, 4.2, 0xf8fafc);
      return true;
    }

    case 'dk6frederiksborgpalace': {
      // Mirror-like Slotssøen Lake surrounding the three palace islets!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.5, 0, 12.2, 0.1, 11.0, 0x38bdf8, { opacity: 0.74 });
      // Stone island foundation walls rising directly out of the lake
      b.box(0, 0.55, -1.2, 9.4, 1.1, 6.2, 0x94a3b8);
      // Arched stone entry bridge & Neptune Fountain courtyard in foreground
      b.box(0, 0.55, 3.3, 2.4, 1.0, 3.2, 0xcbd5e1);
      b.box(0, 1.65, 1.25, 1.4, 0.65, 1.4, 0x0ea5e9);
      b.box(0, 2.3, 1.25, 0.38, 1.15, 0.38, 0x0f766e); // bronze Neptune statue
      // Grand U-shaped Dutch Renaissance red-brick palace with sandstone trim!
      const brick = 0xb91c1c;
      const sandstone = 0xe7dcc8;
      const copper = 0x10b981;
      const darkCopper = 0x047857;
      // Main King's Wing (back center)
      b.box(0, 1.65, -2.8, 8.6, 3.6, 2.3, brick);
      b.box(0, 5.25, -2.8, 8.8, 1.3, 2.1, 0x334155);
      // Left Chapel Wing & Right Princess Wing enclosing courtyard
      b.box(-3.65, 1.65, -0.2, 1.85, 3.4, 3.6, brick);
      b.box(-3.65, 5.05, -0.2, 1.95, 1.15, 3.5, 0x334155);
      b.box(3.65, 1.65, -0.2, 1.85, 3.4, 3.6, brick);
      b.box(3.65, 5.05, -0.2, 1.95, 1.15, 3.5, 0x334155);
      // Ornate sandstone Renaissance gables & glowing palace windows
      for (const wx of [-2.4, -0.8, 0.8, 2.4]) {
        b.box(wx, 2.7, -1.62, 0.62, 1.25, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
        b.box(wx, 4.3, -1.62, 0.62, 0.7, 0.14, sandstone);
      }
      // Towering 58 m Chapel Bell Spire (left rear) & corner verdigris copper spires!
      b.box(-3.65, 1.65, -3.1, 1.75, 5.8, 1.75, brick);
      b.box(-3.65, 7.45, -3.1, 1.45, 1.5, 1.45, copper);
      b.box(-3.65, 8.95, -3.1, 0.9, 1.65, 0.9, darkCopper);
      b.box(-3.65, 10.6, -3.1, 0.35, 1.4, 0.35, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Three slender Dutch Renaissance copper turrets
      for (const [tx, tz] of [[3.65, -3.1], [-3.65, 1.6], [3.65, 1.6]]) {
        b.box(tx, 1.65, tz, 1.35, 4.6, 1.35, brick);
        b.box(tx, 6.25, tz, 1.15, 1.25, 1.15, copper);
        b.box(tx, 7.5, tz, 0.55, 1.35, 0.55, darkCopper);
      }
      return true;
    }

    case 'dk6monsklint': {
      // Milky-turquoise chalky Baltic Sea shallows & pebble beach
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x0284c7);
      b.box(0, 0.52, 2.1, 12.4, 0.12, 4.8, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0.55, 0.1, 12.6, 0.32, 1.9, 0xd6d3d1); // flint pebble beach
      // Dramatic 128 m sheer dazzling-white Cretaceous chalk cliffs of Møns Klint!
      const chalk = 0xf8fafc;
      const shadowChalk = 0xe2e8f0;
      const flint = 0xcbd5e1;
      // Left tall headland (Dronningestolen)
      b.box(-3.6, 0.6, -2.5, 5.2, 6.8, 5.0, chalk);
      b.box(-3.4, 7.4, -2.7, 4.6, 1.8, 4.2, shadowChalk);
      // Central jagged chalk buttress plunging forward
      b.box(0.4, 0.6, -1.9, 3.6, 5.8, 4.6, shadowChalk);
      b.box(0.5, 6.4, -2.3, 3.2, 1.7, 3.8, chalk);
      // Right chalk cliff promontory
      b.box(4.0, 0.6, -2.4, 4.2, 5.2, 4.6, chalk);
      b.box(4.1, 5.8, -2.6, 3.6, 1.5, 3.8, flint);
      // Dark horizontal Cretaceous flint strata lines etched across the white walls
      b.box(-3.6, 3.4, 0.04, 4.8, 0.24, 0.14, 0x475569);
      b.box(0.4, 2.6, 0.44, 3.2, 0.22, 0.14, 0x64748b);
      b.box(4.0, 2.9, -0.06, 3.6, 0.22, 0.14, 0x475569);
      // Lush ancient emerald Danish beech forest crowning the cliff rim
      b.box(-3.5, 9.2, -2.8, 4.6, 0.8, 4.0, 0x15803d);
      b.box(0.4, 8.1, -2.4, 3.2, 0.75, 3.6, 0x16a34a);
      b.box(4.0, 7.3, -2.7, 3.6, 0.7, 3.6, 0x15803d);
      for (const [bx, by, bz] of [[-4.6, 10.0, -3.2], [-2.2, 10.0, -2.2], [0.4, 8.85, -2.6], [3.6, 8.0, -2.8], [5.0, 8.0, -2.0]]) {
        b.box(bx, by, bz, 1.35, 1.35, 1.35, 0x166534);
        b.box(bx, by + 1.1, bz, 0.95, 0.9, 0.95, 0x22c55e);
      }
      // Famous 497-step wooden zigzag staircase descending the cliff toward the sea
      for (let i = 0; i < 6; i++) {
        b.box(2.0 + (i % 2) * 0.45, 0.9 + i * 1.1, 0.6 - i * 0.12, 0.95, 0.25, 0.6, 0x92400e);
      }
      return true;
    }

    case 'dk6copenhagenrosenborg': {
      // King's Garden lawn & castle moat / harbor waterfront foreground
      b.box(0, 0, -0.6, 13.0, 0.65, 10.4, 0x15803d);
      b.box(0, 0, 3.2, 13.0, 0.55, 4.8, 0x0284c7);
      b.box(0, 0.52, 3.3, 12.2, 0.1, 4.2, 0x38bdf8, { opacity: 0.72 });
      // Left-Center: King Christian IV's Dutch Renaissance ROSENBORG CASTLE!
      const brick = 0xb91c1c;
      const sandstone = 0xe7dcc8;
      const copper = 0x10b981;
      b.box(-1.6, 0.65, -2.2, 6.2, 4.1, 3.2, brick);
      b.box(-1.6, 4.75, -2.2, 6.4, 1.2, 2.8, 0x334155);
      // Sandstone Dutch stepped gables & glowing Crown Jewel gallery windows
      b.box(-4.65, 4.75, -2.2, 0.35, 1.65, 2.6, sandstone);
      b.box(1.45, 4.75, -2.2, 0.35, 1.65, 2.6, sandstone);
      for (const wx of [-3.4, -2.2, -1.0, 0.2]) {
        b.box(wx, 1.85, -0.56, 0.55, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
        b.box(wx, 3.35, -0.56, 0.55, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Tall central 45 m octagonal green copper spire & flanking corner turrets
      b.box(-1.6, 4.75, -1.0, 1.65, 3.6, 1.65, brick);
      b.box(-1.6, 8.35, -1.0, 1.3, 1.65, 1.3, copper);
      b.box(-1.6, 10.0, -1.0, 0.65, 1.85, 0.65, 0x047857);
      b.box(-1.6, 11.85, -1.0, 0.22, 0.9, 0.22, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      for (const tx of [-4.65, 1.45]) {
        b.box(tx, 0.65, -0.8, 1.15, 5.2, 1.15, brick);
        b.box(tx, 5.85, -0.8, 0.95, 1.5, 0.95, copper);
        b.box(tx, 7.35, -0.8, 0.42, 1.1, 0.42, 0x047857);
      }
      // Right-Foreground: Iconic bronze LITTLE MERMAID seated on her Langelinie harbor boulder!
      b.box(3.8, 0.55, 2.8, 2.3, 1.05, 2.0, 0x64748b); // granite harbor boulder
      b.box(3.8, 1.6, 2.8, 1.45, 0.45, 1.35, 0x94a3b8);
      // Graceful bronze silhouette (tail + seated torso + bowed head)
      b.box(3.45, 2.05, 2.9, 0.95, 0.38, 0.5, 0x0f766e); // curved tail
      b.box(4.0, 2.05, 2.75, 0.55, 1.05, 0.48, 0x14b8a6); // bronze torso
      b.box(4.05, 3.1, 2.75, 0.42, 0.45, 0.42, 0x0d9488); // head gazing over Øresund
      return true;
    }

    case 'dk6odenseandersenquarter': {
      // Crooked Odense cobblestone lane & sunken fairytale garden
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8);
      b.box(0, 0.65, 2.2, 12.2, 0.14, 4.2, 0xcbd5e1);
      // Row of pastel half-timbered 18th-century Hans Christian Andersen cottages!
      const houses: [number, number, number, number, number][] = [
        [-4.2, 2.8, 2.4, 0xfacc15, 0xb91c1c], // Iconic Yellow Birthplace Corner Cottage!
        [-1.4, 2.5, 2.6, 0xf9a8d4, 0x991b1b], // Rose pink timber cottage
        [1.2, 2.4, 2.3, 0x93c5fd, 0xb91c1c], // Robin's-egg blue cottage
      ];
      for (const [hx, hw, hh, wall, roof] of houses) {
        b.box(hx, 0.65, -2.0, hw, hh, 3.1, wall);
        // Dark brown half-timbering beam grid accents
        b.box(hx, 0.65 + hh * 0.5, -0.43, hw + 0.06, 0.16, 0.1, 0x451a03);
        b.box(hx - hw * 0.38, 0.65, -0.43, 0.16, hh, 0.1, 0x451a03);
        b.box(hx + hw * 0.38, 0.65, -0.43, 0.16, hh, 0.1, 0x451a03);
        // Steep red Danish clay-tile roof + white chimney
        b.box(hx, 0.65 + hh, -2.0, hw + 0.2, 1.1, 3.3, roof);
        b.box(hx, 1.75 + hh, -2.0, hw + 0.1, 0.9, 2.1, 0x7f1d1d);
        b.box(hx + 0.5, 2.45 + hh, -2.2, 0.45, 0.85, 0.45, 0xf8fafc);
        // Glowing mullion cottage windows
        b.box(hx, 1.65, -0.42, 0.68, 0.72, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Colorful hollyhock flower boxes along the cobblestones
      for (const fx of [-4.6, -2.6, -0.4, 1.4]) {
        b.box(fx, 0.79, 0.0, 0.55, 0.85, 0.45, 0x16a34a);
        b.box(fx, 1.45, 0.0, 0.45, 0.45, 0.4, 0xf43f5e);
      }
      // Right side: Kengo Kuma's circular timber-trellis H.C. Andersen Museum & labyrinth hedge!
      b.box(4.2, 0.65, 1.2, 3.8, 0.3, 4.4, 0x15803d);
      b.box(4.2, 0.95, -0.2, 3.0, 2.2, 3.0, 0xd97706); // curved timber-slat rotunda
      b.box(4.2, 1.25, -0.2, 3.15, 0.85, 3.15, 0xbae6fd, { opacity: 0.72 });
      b.box(4.2, 3.15, -0.2, 3.3, 0.65, 3.3, 0x16a34a); // living green roof
      b.box(4.2, 0.95, 2.6, 2.6, 0.65, 1.4, 0x166534); // sculpted fairytale hedges
      return true;
    }

    case 'dk6bornholmhammershus': {
      // Crashing Baltic Sea & granite sea-stack base
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 2.4, 12.4, 0.1, 6.2, 0x38bdf8, { opacity: 0.65 });
      // Sheer 74 m Bornholm granite headland rising from the sea!
      b.box(0, 0.55, -1.6, 10.4, 3.1, 6.6, 0x475569);
      b.box(-0.2, 3.65, -2.0, 8.8, 1.9, 5.4, 0x64748b);
      b.box(-0.2, 5.55, -2.0, 8.4, 0.35, 5.0, 0x3f6212); // grassy windswept clifftop
      // Triple-arched medieval stone entry bridge crossing the rocky gorge
      b.box(2.4, 1.2, 2.2, 1.65, 3.8, 3.6, 0x78716c);
      b.box(2.4, 1.4, 2.2, 1.75, 1.7, 1.1, 0x0369a1); // open stone bridge arch
      // Northern Europe's largest medieval castle ruins: weathered brick & granite curtain walls
      const ruinStone = 0x78716c;
      const weatheredBrick = 0x9a3412;
      b.box(-3.6, 5.9, -1.8, 1.1, 2.2, 4.2, ruinStone); // broken west curtain wall
      b.box(3.4, 5.9, -1.8, 1.1, 2.6, 4.0, ruinStone); // jagged east rampart
      b.box(0.0, 5.9, 0.2, 6.6, 1.85, 0.95, ruinStone); // front battlement wall with breach
      // Iconic square 6-story Manteltårnet Central Keep crowning the summit!
      b.box(-0.4, 5.9, -2.2, 3.2, 4.6, 2.8, weatheredBrick);
      b.box(-0.4, 10.5, -2.2, 3.3, 0.65, 2.9, ruinStone); // crenellated ruin rim
      b.box(-1.6, 11.15, -2.2, 0.9, 0.85, 2.5, weatheredBrick); // jagged ruined top corner
      b.box(-0.4, 7.8, -0.76, 0.65, 1.1, 0.14, 0x1e293b); // dark medieval window embrasure
      // Dramatic granite sea stacks (Camel Heads) jutting out of the Baltic surf
      b.box(-4.2, 0.55, 3.6, 1.6, 2.2, 1.5, 0x475569);
      b.box(-4.0, 2.75, 3.6, 0.95, 0.95, 0.95, 0x64748b);
      return true;
    }

    case 'dk6rubjergknude': {
      // North Sea Skagerrak foamy surf in foreground
      b.box(0, 0, 3.0, 13.0, 0.55, 5.6, 0x0369a1);
      b.box(0, 0.52, 2.4, 12.2, 0.12, 3.4, 0x7dd3fc, { opacity: 0.72 });
      // Towering 60 m wind-sculpted golden coastal sand dunes!
      b.box(0, 0.55, -1.6, 12.4, 2.0, 7.6, 0xd97706);
      b.box(-0.4, 2.55, -2.0, 10.6, 1.8, 6.2, 0xf59e0b);
      b.box(-0.6, 4.35, -2.2, 8.2, 1.45, 4.8, 0xfbbf24);
      b.box(-0.2, 5.8, -2.4, 5.4, 0.9, 3.4, 0xfde68a); // wind-swept dune crest
      // Marram coastal dune grass tufts clinging to the shifting sand
      for (const [gx, gy, gz] of [[-4.4, 2.55, 1.4], [-3.0, 4.35, 0.6], [3.6, 2.55, 1.2], [2.8, 4.35, -0.2]]) {
        b.box(gx, gy, gz, 0.9, 0.55, 0.8, 0x65a30d);
      }
      // Steel relocation rail tracks visible behind the lighthouse (2019 70 m inland move!)
      b.box(1.9, 6.72, -2.4, 3.6, 0.16, 0.25, 0x475569);
      b.box(1.9, 6.72, -1.6, 3.6, 0.16, 0.25, 0x475569);
      // Iconic 23 m crisp white square-tapered Rubjerg Knude Brick Lighthouse!
      const white = 0xf8fafc;
      b.box(-0.4, 6.7, -2.1, 2.1, 2.6, 2.1, white);
      b.box(-0.4, 9.3, -2.1, 1.75, 2.4, 1.75, 0xf1f5f9);
      b.box(-0.4, 11.7, -2.1, 2.05, 0.38, 2.05, 0x334155); // iron observation gallery
      // Kaleidoscopic glowing glass lantern room & dark cupola
      b.box(-0.4, 12.08, -2.1, 1.3, 1.25, 1.3, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.05, opacity: 0.9 });
      b.box(-0.4, 13.33, -2.1, 1.45, 0.55, 1.45, 0x1e293b);
      b.box(-0.4, 13.88, -2.1, 0.25, 0.75, 0.25, 0x94a3b8);
      // Half-buried sand-drifted keeper's ruin wall beside the dune slope
      b.box(-3.6, 4.35, -1.6, 1.8, 1.35, 1.5, 0xe2e8f0);
      return true;
    }

    case 'dk6roskildecathedral': {
      // Roskilde Fjord waterfront foreground + Cathedral hill terrace
      b.box(0, 0, 2.8, 13.0, 0.55, 5.8, 0x0369a1);
      b.box(0, 0.52, 3.0, 12.2, 0.1, 4.6, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -2.2, 13.0, 1.15, 6.8, 0x15803d);
      b.box(0, 1.15, -2.0, 11.4, 0.22, 5.6, 0xcbd5e1);
      // UNESCO Red-Brick Gothic Roskilde Royal Cathedral!
      const brick = 0x991b1b;
      const copper = 0x10b981;
      const darkCopper = 0x047857;
      // Main brick Gothic nave & radiating royal mausoleum chapels
      b.box(-0.8, 1.37, -2.2, 7.6, 3.4, 3.4, brick);
      b.box(-0.8, 4.77, -2.2, 7.4, 1.35, 2.9, 0x334155);
      // Royal side chapels (Christian IV & Frederick V)
      b.box(0.6, 1.37, -0.1, 2.4, 2.7, 1.4, 0xb91c1c);
      b.box(0.6, 4.07, -0.1, 2.0, 0.85, 1.2, copper);
      // Iconic 75 m TWIN VERDIGRIS COPPER SPIRES rising from West Front!
      for (const tz of [-3.3, -1.1]) {
        b.box(-4.0, 1.37, tz, 1.65, 5.6, 1.65, brick);
        b.box(-4.0, 6.97, tz, 1.25, 1.6, 1.25, copper);
        b.box(-4.0, 8.57, tz, 0.75, 2.2, 0.75, darkCopper);
        b.box(-4.0, 10.77, tz, 0.28, 1.65, 0.28, copper);
        b.box(-4.0, 12.42, tz, 0.18, 0.65, 0.18, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      }
      // Slender central crossing flèche spire
      b.box(0.4, 6.12, -2.2, 0.55, 2.4, 0.55, darkCopper);
      // Foreground on Roskilde Fjord: Authentic clinker-built SKULDELEV VIKING LONGSHIP!
      b.box(1.8, 0.55, 3.2, 4.8, 0.62, 1.45, 0x78350f); // oak hull
      b.box(-0.7, 1.17, 3.2, 0.55, 1.05, 0.45, 0x451a03); // curved dragon prow
      b.box(4.3, 1.17, 3.2, 0.55, 0.95, 0.45, 0x451a03); // sternpost
      b.box(1.8, 1.17, 3.2, 0.24, 3.4, 0.24, 0x92400e); // mast
      // Red-and-white striped square Viking wool sail
      b.box(1.8, 2.2, 3.35, 2.4, 1.8, 0.18, 0xf8fafc);
      b.box(1.1, 2.2, 3.42, 0.55, 1.8, 0.14, 0xdc2626);
      b.box(2.5, 2.2, 3.42, 0.55, 1.8, 0.14, 0xdc2626);
      return true;
    }

    // ==========================================
    // 🇫🇮 FINLAND (+8)
    // ==========================================
    case 'fi6porvoowarehouses': {
      // Calm mirror-like Porvoonjoki River foreground
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x0369a1);
      b.box(0, 0.52, 2.8, 12.2, 0.1, 4.8, 0x38bdf8, { opacity: 0.72 });
      // Grassy Old Porvoo hillside rising behind the wooden harbor quay
      b.box(0, 0, -2.4, 13.0, 1.3, 6.4, 0x15803d);
      b.box(0, 1.3, -3.4, 12.2, 1.5, 4.2, 0x166534);
      // Finland's iconic row of 5 RED-OCHRE WOODEN SHORE WAREHOUSES standing on pilings!
      const redOchre = 0x991b1b;
      const darkRed = 0x7f1d1d;
      const roof = 0x1e293b;
      const xs = [-4.6, -2.3, 0.0, 2.3, 4.6];
      for (let i = 0; i < xs.length; i++) {
        const wx = xs[i];
        const wh = 2.45 + (i % 2) * 0.45;
        // Wooden harbor pilings dipping into the river
        b.box(wx - 0.75, 0.55, 0.75, 0.28, 0.85, 0.28, 0x451a03);
        b.box(wx + 0.75, 0.55, 0.75, 0.28, 0.85, 0.28, 0x451a03);
        b.box(wx, 1.25, -0.35, 2.05, wh, 2.6, i % 2 === 0 ? redOchre : darkRed);
        // Steep pitched dark Nordic shingle roof
        b.box(wx, 1.25 + wh, -0.35, 2.2, 0.95, 2.8, roof);
        b.box(wx, 2.2 + wh, -0.35, 1.3, 0.75, 2.6, 0x334155);
        // Crisp white-trimmed merchant loft windows & loading shutters
        b.box(wx, 2.2, 0.98, 0.55, 0.65, 0.14, 0xf8fafc);
        b.box(wx, 2.2, 1.03, 0.36, 0.45, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // 15th-century white-gabled PORVOO CATHEDRAL crowning the hill behind!
      b.box(0.4, 2.8, -3.8, 4.8, 2.8, 3.0, 0xf8fafc);
      b.box(0.4, 5.6, -3.8, 5.0, 2.1, 3.2, 0x1e293b); // signature ultra-steep black pitched roof
      b.box(0.4, 7.7, -3.8, 3.8, 1.1, 1.9, 0x0f172a);
      // Brick Gothic decorative blind arches on white gable
      b.box(0.4, 4.3, -2.26, 0.45, 1.1, 0.14, 0xb91c1c);
      b.box(-0.6, 4.0, -2.26, 0.35, 0.85, 0.14, 0xb91c1c);
      b.box(1.4, 4.0, -2.26, 0.35, 0.85, 0.14, 0xb91c1c);
      // Wooden rowing boat gliding gently down the Porvoonjoki
      b.box(-1.8, 0.55, 3.4, 2.2, 0.38, 0.85, 0x92400e);
      return true;
    }

    case 'fi6leviarcticfells': {
      // Deep Lapland winter snowfields & rounded subarctic Levi Fell slopes
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0xe0f2fe);
      b.box(0, 0.75, -1.6, 11.4, 1.75, 7.6, 0xf8fafc);
      b.box(-1.4, 2.5, -2.8, 7.8, 2.1, 4.6, 0xe2e8f0);
      b.box(-1.8, 4.6, -3.2, 4.6, 1.5, 3.0, 0xf8fafc); // rounded snowy Arctic fell summit
      // Sculpted "TYKKY" crown-snow Lapland spruce trees (heavy white rime encasing pines!)
      const tykkyTrees: [number, number, number, number][] = [
        [-4.5, 2.5, -1.2, 3.2],
        [-3.0, 4.6, -2.8, 2.9],
        [-1.0, 4.6, -3.6, 3.4],
        [1.8, 2.5, -2.0, 3.0],
        [4.2, 0.75, -1.0, 3.1],
        [-4.4, 0.75, 2.8, 2.7],
      ];
      for (const [tx, ty, tz, th] of tykkyTrees) {
        b.box(tx, ty, tz, 1.05, th * 0.55, 1.05, 0xf8fafc);
        b.box(tx, ty + th * 0.55, tz, 0.78, th * 0.45, 0.78, 0xe0f2fe);
        b.box(tx, ty + th, tz, 0.45, 0.55, 0.45, 0xffffff);
        b.box(tx, ty + 0.35, tz + 0.54, 0.38, 0.45, 0.12, 0x166534); // dark pine hint peeking out
      }
      // Three warmly glowing panoramic ARCTIC GLASS IGLOOS nestled in the snow glade!
      for (const [ix, iz] of [[0.6, 2.6], [3.2, 3.0], [-1.8, 3.4]]) {
        b.box(ix, 0.75, iz, 2.0, 0.55, 2.0, 0x94a3b8);
        b.box(ix, 1.3, iz, 1.75, 0.95, 1.75, 0xbae6fd, { emissive: 0xf59e0b, emissiveIntensity: 0.7, opacity: 0.85 });
        b.box(ix, 2.25, iz, 1.1, 0.45, 1.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85, opacity: 0.88 });
      }
      // Shimmering emerald & violet AURORA BOREALIS ribbons floating above the Arctic fells!
      const aurora: [number, number, number, number][] = [
        [-4.2, 8.2, -3.4, 0x22c55e],
        [-2.2, 8.8, -3.8, 0x4ade80],
        [-0.2, 9.2, -3.2, 0x10b981],
        [1.8, 8.7, -2.8, 0x2dd4bf],
        [3.8, 8.3, -3.4, 0xa855f7],
      ];
      for (const [ax, ay, az, col] of aurora) {
        b.box(ax, ay, az, 2.15, 1.85, 0.45, col, { emissive: col, emissiveIntensity: 1.0, opacity: 0.72 });
      }
      return true;
    }

    case 'fi6oulankakiutakongas': {
      // Wild Oulankajoki whitewater canyon floor & roaring churned foam
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      // Stepped roaring white-water rapids plunging down the narrow red gorge!
      b.box(0, 0.55, -3.6, 3.8, 1.9, 3.2, 0x0284c7);
      b.box(0, 2.45, -3.6, 3.2, 0.35, 2.6, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(0, 0.55, -0.4, 3.4, 1.2, 3.4, 0x0ea5e9);
      b.box(0, 1.75, -0.4, 2.8, 0.35, 3.0, 0xf8fafc, { emissive: 0xe0f2fe, emissiveIntensity: 0.5 });
      b.box(0, 0.55, 3.2, 4.4, 0.55, 4.2, 0x0284c7);
      b.box(0, 1.1, 2.6, 3.2, 0.25, 2.6, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      // Signature fiery RED-GRANITE & RUST DOLOMITE cliff walls pinching Kiutaköngäs!
      const redRock = 0xb91c1c;
      const rustGranite = 0xc2410c;
      const pinkDolomite = 0xea580c;
      // Left sheer red dolomite gorge wall
      b.box(-4.2, 0.55, -0.8, 4.4, 4.4, 9.2, redRock);
      b.box(-3.8, 4.95, -1.0, 3.8, 2.1, 7.6, rustGranite);
      b.box(-3.4, 7.05, -1.4, 3.0, 0.85, 6.0, pinkDolomite);
      // Right sculpted red-granite canyon shoulder
      b.box(4.2, 0.55, -0.6, 4.4, 4.0, 9.0, rustGranite);
      b.box(3.9, 4.55, -0.8, 3.6, 2.0, 7.4, redRock);
      b.box(3.6, 6.55, -1.0, 2.8, 0.8, 5.8, pinkDolomite);
      // Karhunkierros (Bear's Trail) timber suspension footbridge spanning the roaring rapids!
      b.box(0, 4.8, 1.6, 6.8, 0.25, 0.95, 0x92400e);
      b.box(-2.9, 4.8, 1.6, 0.35, 1.65, 1.15, 0x78350f);
      b.box(2.9, 4.8, 1.6, 0.35, 1.65, 1.15, 0x78350f);
      // Fragrant Lapland taiga spruce pines lining both red canyon rims
      for (const [px, py, pz] of [[-4.4, 7.9, -2.6], [-3.4, 7.9, 0.6], [4.2, 7.35, -2.4], [3.6, 7.35, 0.8], [-4.8, 4.95, 3.2]]) {
        b.box(px, py, pz, 1.1, 1.55, 1.1, 0x14532d);
        b.box(px, py + 1.55, pz, 0.65, 1.0, 0.65, 0x16a34a);
      }
      return true;
    }

    case 'fi6tamperenasinneula': {
      // Sparkling Lake Näsijärvi shore & Särkänniemi peninsula headland
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 2.8, 12.2, 0.1, 5.4, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0.55, -1.2, 8.6, 0.85, 7.2, 0x15803d);
      b.box(0, 1.4, -1.2, 6.2, 0.35, 5.4, 0xcbd5e1); // plaza & aquarium base building
      // Modernist pavilion base at the foot of the tower
      b.box(0, 1.75, -1.2, 4.6, 1.25, 4.2, 0xf8fafc);
      b.box(0, 2.05, 0.94, 3.6, 0.65, 0.12, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      // Sleek 168 m fluted slip-formed concrete shaft of Näsinneula!
      b.box(0, 3.0, -1.2, 1.55, 7.4, 1.55, 0xf1f5f9);
      // Expressive vertical elevator-core ribs on all 4 sides
      b.box(0, 3.0, -0.38, 0.55, 7.4, 0.22, 0xcbd5e1);
      b.box(0, 3.0, -2.02, 0.55, 7.4, 0.22, 0xcbd5e1);
      // Iconic 124 m circular REVOLVING NORDIC SKY POD & Observation Deck!
      b.box(0, 10.4, -1.2, 3.8, 0.65, 3.8, 0xe2e8f0); // lower observation bowl
      b.box(0, 11.05, -1.2, 4.5, 1.15, 4.5, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.6, opacity: 0.88 }); // panoramic glass
      b.box(0, 12.2, -1.2, 4.75, 0.55, 4.75, 0xf8fafc); // crisp white saucer crown
      b.box(0, 12.75, -1.2, 2.6, 0.55, 2.6, 0x94a3b8);
      // Tall 168 m weather-beacon antenna spire with iconic yellow sunshine lights!
      b.box(0, 13.3, -1.2, 0.32, 3.2, 0.32, 0xe2e8f0);
      for (const ly of [14.0, 14.8, 15.6]) {
        b.box(0, ly, -1.2, 0.55, 0.36, 0.55, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.05 });
      }
      // Tampere lakeside pine silhouettes & red-brick Finlayson mill hint on left shore
      b.box(-4.4, 0.55, -3.4, 2.4, 1.75, 2.0, 0x991b1b);
      return true;
    }

    case 'fi6kolilakelands': {
      // Sweeping island-studded Lake Pielinen National Landscape!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x1d4ed8);
      b.box(0, 0.52, 1.4, 12.2, 0.1, 8.2, 0x3b82f6, { opacity: 0.72 });
      // Emerald forested Karelian islands scattered across Lake Pielinen
      for (const [ix, iz, iw, id] of [[2.8, 2.4, 2.8, 1.8], [-1.2, 3.8, 2.4, 1.5], [4.4, -1.2, 2.2, 2.4], [1.4, -2.8, 2.6, 1.6]]) {
        b.box(ix, 0.55, iz, iw, 0.45, id, 0x15803d);
        b.box(ix, 1.0, iz, iw * 0.72, 0.65, id * 0.72, 0x166534);
      }
      // Left-Rear: Iconic pale glacially-polished WHITE QUARTZITE crest of Ukko-Koli (347 m)!
      b.box(-3.6, 0.55, -1.8, 5.8, 2.6, 6.8, 0x166534); // dense taiga lower ridge
      b.box(-3.8, 3.15, -2.0, 5.0, 2.1, 5.4, 0x94a3b8); // granite cliff base
      b.box(-3.6, 5.25, -2.0, 4.4, 1.65, 4.2, 0xe2e8f0); // gleaming white quartzite rock dome
      b.box(-3.2, 6.9, -2.0, 3.2, 0.95, 3.0, 0xf8fafc); // sunlit Ukko-Koli viewpoint boulders!
      // Wind-sculpted Karelian Scots pines framing the Sibelius vista on the summit!
      for (const [tx, ty, tz] of [[-4.8, 6.9, -3.2], [-2.0, 6.9, -3.4], [-4.8, 5.25, -0.2]]) {
        b.box(tx, ty, tz, 0.35, 2.1, 0.35, 0x92400e); // warm reddish-brown pine trunk
        b.box(tx, ty + 1.85, tz, 1.55, 0.95, 1.55, 0x15803d);
        b.box(tx, ty + 2.65, tz, 1.0, 0.65, 1.0, 0x22c55e);
      }
      // Warm golden Karelian sunset glow reflected along the horizon
      b.box(3.4, 0.62, 4.2, 3.8, 0.08, 1.2, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.45, opacity: 0.6 });
      return true;
    }

    case 'fi6oldrauma': {
      // UNESCO Old Rauma cobbled Market Square & narrow medieval lanes
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8);
      b.box(0, 0.65, 0.8, 11.6, 0.14, 9.6, 0xcbd5e1);
      // Charming cluster of colorful Nordic Neo-Renaissance wooden townhouses!
      const timberHomes: [number, number, number, number, number, number][] = [
        [-4.2, 2.4, 2.5, 2.3, 0xfde047, 0xb91c1c], // sunny yellow timber house
        [-1.3, 2.7, 2.4, 2.5, 0x6ee7b7, 0x334155], // mint green wooden house
        [-3.8, -2.2, 2.8, 2.4, 0xfda4af, 0x7f1d1d], // Nordic rose wooden house
        [4.1, 2.2, 2.5, 2.4, 0x93c5fd, 0x334155], // pastel sky-blue merchant house
      ];
      for (const [hx, hz, hw, hh, wall, roof] of timberHomes) {
        b.box(hx, 0.79, hz, hw, hh, 2.5, wall);
        b.box(hx, 0.79 + hh, hz, hw + 0.2, 1.0, 2.7, roof);
        b.box(hx, 1.79 + hh, hz, hw * 0.85, 0.7, 1.6, 0x1e293b);
        // Ornate crisp white carved Neo-Renaissance window frames
        b.box(hx - 0.55, 1.8, hz + 1.28, 0.52, 0.72, 0.12, 0xf8fafc);
        b.box(hx + 0.55, 1.8, hz + 1.28, 0.52, 0.72, 0.12, 0xf8fafc);
        b.box(hx - 0.55, 1.8, hz + 1.34, 0.34, 0.5, 0.08, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
        b.box(hx + 0.55, 1.8, hz + 1.34, 0.34, 0.5, 0.08, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Iconic 1776 OLD TOWN HALL (Vanha Raatihuone) with Baroque clock spire!
      b.box(1.8, 0.79, -2.2, 4.4, 3.2, 3.0, 0xfef08a); // warm pale-yellow masonry & timber hall
      b.box(1.8, 3.99, -2.2, 4.6, 1.25, 3.2, 0x991b1b); // mansard red roof
      b.box(1.8, 5.24, -2.2, 1.5, 1.85, 1.5, 0xf8fafc); // white wooden clock lantern
      b.box(1.8, 7.09, -2.2, 1.25, 1.1, 1.25, 0x334155); // Baroque spire cupola
      b.box(1.8, 8.19, -2.2, 0.3, 1.15, 0.3, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Decorative wooden courtyard gate arch connecting two houses
      b.box(-2.7, 0.79, 2.6, 0.9, 1.55, 0.25, 0x78350f);
      return true;
    }

    case 'fi6petajavesichurch': {
      // Quiet Central Finland lake peninsula & church-boat dock
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 2.8, 12.2, 0.1, 4.8, 0x38bdf8, { opacity: 0.7 });
      b.box(-0.6, 0.55, -1.2, 9.8, 0.75, 7.6, 0x15803d); // grassy birch peninsula
      // Wooden footbridge & lakeside church boat moored at shore
      b.box(4.8, 0.6, 2.4, 2.4, 0.35, 1.4, 0x92400e);
      b.box(-3.6, 0.55, 3.8, 2.8, 0.42, 0.95, 0x78350f);
      // UNESCO 1765 PETÄJÄVESI OLD CHURCH — hand-hewn Greek-cross Scots pine log masterpiece!
      const pineLog = 0x92400e;
      const agedTimber = 0x78350f;
      const darkShingle = 0x1e293b;
      // Equal-armed Greek cross pine log sanctuary
      b.box(-1.0, 1.3, -1.4, 5.8, 2.7, 2.8, pineLog);
      b.box(-1.0, 1.3, -1.4, 2.8, 2.7, 5.8, pineLog);
      // Signature ultra-steep Gothic dark wood-shingle pitched cross roofs!
      b.box(-1.0, 4.0, -1.4, 6.2, 1.45, 3.1, darkShingle);
      b.box(-1.0, 5.45, -1.4, 5.6, 1.25, 1.7, 0x0f172a);
      b.box(-1.0, 4.0, -1.4, 3.1, 1.45, 6.2, darkShingle);
      b.box(-1.0, 5.45, -1.4, 1.7, 1.25, 5.6, 0x0f172a);
      // Central octagonal pine-shingle lantern cupola & wooden cross
      b.box(-1.0, 6.7, -1.4, 1.4, 1.45, 1.4, agedTimber);
      b.box(-1.0, 8.15, -1.4, 1.15, 1.15, 1.15, darkShingle);
      b.box(-1.0, 9.3, -1.4, 0.24, 1.2, 0.24, 0xd97706);
      // 1821 freestanding lakeside BELFRY joined by covered timber corridor!
      b.box(2.8, 1.3, 0.2, 1.8, 1.75, 1.2, agedTimber);
      b.box(3.8, 1.3, 0.2, 1.9, 3.8, 1.9, pineLog);
      b.box(3.8, 5.1, 0.2, 2.1, 1.1, 2.1, darkShingle);
      b.box(3.8, 6.2, 0.2, 1.3, 1.0, 1.3, agedTimber);
      b.box(3.8, 7.2, 0.2, 0.95, 1.05, 0.95, darkShingle);
      // Warm candlelit log-church windows & silver birch trees
      b.box(-1.0, 2.2, 1.54, 0.65, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      for (const [bx, bz] of [[-4.6, -3.4], [-4.4, 1.2], [2.4, -3.6]]) {
        b.box(bx, 1.3, bz, 0.34, 2.2, 0.34, 0xf8fafc); // white birch trunk
        b.box(bx, 3.3, bz, 1.35, 1.45, 1.35, 0x22c55e);
      }
      return true;
    }

    case 'fi6kemisnowcastle': {
      // Frozen white sea-ice expanse of the Gulf of Bothnia + dark open icebreaker channel!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe0f2fe);
      b.box(2.6, 0.48, 2.2, 4.4, 0.16, 7.2, 0x0c4a6e); // cracked open polar sea channel
      // Broken jagged ice floes floating beside the ship
      for (const [fx, fz] of [[0.8, 3.8], [4.6, 3.6], [1.2, 1.2], [4.8, 0.6]]) {
        b.box(fx, 0.55, fz, 0.95, 0.22, 0.85, 0xf8fafc);
      }
      // Left-Rear: Luminous blue-lit KEMI SNOWCASTLE crystalline ice fortress!
      const snow = 0xf8fafc;
      const ice = 0x7dd3fc;
      const glowIce = 0x38bdf8;
      b.box(-3.0, 0.55, -1.6, 5.2, 2.8, 4.6, snow);
      // Crenellated translucent cyan ice curtain wall & glowing arched portal
      b.box(-3.0, 3.35, 0.6, 5.0, 0.55, 0.45, ice, { emissive: glowIce, emissiveIntensity: 0.55 });
      b.box(-3.0, 0.55, 0.74, 1.45, 2.1, 0.2, 0x0ea5e9, { emissive: 0x38bdf8, emissiveIntensity: 0.95, opacity: 0.85 });
      // Four sculpted glowing crystalline ice turrets + central snow-dome hall
      for (const [tx, tz, th] of [[-5.2, 0.4, 4.8], [-0.8, 0.4, 4.8], [-5.2, -3.6, 5.4], [-0.8, -3.6, 5.4]]) {
        b.box(tx, 0.55, tz, 1.25, th, 1.25, ice, { emissive: glowIce, emissiveIntensity: 0.5, opacity: 0.9 });
        b.box(tx, 0.55 + th, tz, 0.85, 1.1, 0.85, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.75 });
      }
      b.box(-3.0, 3.35, -1.8, 2.6, 2.4, 2.6, snow);
      b.box(-3.0, 5.75, -1.8, 1.8, 1.15, 1.8, 0x7dd3fc, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 });
      // Right-Foreground: Legendary 1961 POLAR ICEBREAKER SAMPO smashing through sea ice!
      b.box(2.6, 0.62, 1.6, 2.2, 1.35, 6.2, 0x1e293b); // heavy reinforced black steel hull
      b.box(2.6, 0.62, 4.9, 1.5, 1.15, 1.1, 0xb91c1c); // angled red ice-crushing bow
      b.box(2.6, 1.97, 0.8, 1.85, 1.5, 3.2, 0xf8fafc); // white superstructure & bridge
      b.box(2.6, 2.7, 2.44, 1.55, 0.45, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Iconic yellow-and-black polar funnel & radar mast
      b.box(2.6, 3.47, 0.2, 0.95, 1.45, 1.25, 0xfacc15);
      b.box(2.6, 4.65, 0.2, 1.0, 0.35, 1.3, 0x1e293b);
      b.box(2.6, 3.47, 1.8, 0.22, 2.2, 0.22, 0xcbd5e1);
      return true;
    }

    // ==========================================
    // 🇸🇮 SLOVENIA (+8)
    // ==========================================
    case 'si6lakebohinjsavica': {
      // Crystal emerald-turquoise glacial mirror of Lake Bohinj!
      b.box(0, 0, 1.8, 13.0, 0.55, 8.0, 0x0f766e);
      b.box(0, 0.52, 2.0, 12.2, 0.1, 6.8, 0x2dd4bf, { opacity: 0.72 });
      // Sheer Julian Alps Komarča limestone cliff wall rising at the lake head!
      b.box(-1.6, 0.55, -3.2, 9.6, 4.8, 4.2, 0x64748b);
      b.box(-2.4, 5.35, -3.4, 7.6, 2.6, 3.4, 0x94a3b8);
      b.box(-3.2, 7.95, -3.6, 4.6, 1.45, 2.4, 0xe2e8f0); // alpine karst peak
      // Forested emerald alpine pine slopes
      b.box(-5.0, 0.55, -0.4, 2.8, 2.2, 3.6, 0x15803d);
      b.box(4.2, 0.55, -1.6, 4.2, 1.5, 4.8, 0x16a34a);
      // Iconic 78 m A-shaped twin karst cascade of SAVICA WATERFALL bursting from cliff cave!
      b.box(-2.2, 5.8, -1.04, 1.35, 1.1, 0.45, 0x1e293b); // dark karst cave mouth
      b.box(-2.55, 1.2, -1.0, 0.55, 5.1, 0.28, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.65 }); // main plume
      b.box(-1.75, 1.2, -1.0, 0.42, 4.4, 0.25, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.55 }); // secondary A-plume
      b.box(-2.15, 0.62, -0.4, 2.4, 0.35, 1.6, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.5, opacity: 0.85 }); // misty plunge pool
      // Right-Foreground: Iconic 13th-century ST. JOHN THE BAPTIST CHURCH & Medieval Stone Bridge!
      b.box(3.4, 0.55, 2.6, 4.4, 0.72, 1.25, 0xcbd5e1); // arched stone bridge over Sava Bohinjka
      b.box(2.6, 0.55, 2.6, 1.0, 0.42, 1.35, 0x0f766e);
      b.box(4.2, 0.55, 2.6, 1.0, 0.42, 1.35, 0x0f766e);
      b.box(4.2, 1.9, -0.4, 2.6, 1.9, 1.9, 0xf8fafc); // white frescoed church nave
      b.box(4.2, 3.8, -0.4, 2.8, 0.9, 2.1, 0xb91c1c); // steep red-tile alpine roof
      b.box(2.9, 1.9, -0.4, 1.15, 3.6, 1.15, 0xf8fafc); // church belfry
      b.box(2.9, 5.5, -0.4, 1.1, 1.15, 1.1, 0x0f766e); // Baroque onion spire
      return true;
    }

    case 'si6mounttriglav': {
      // High-alpine Julian Alps cloud-sea & emerald valley base
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x1e3a5f);
      b.box(0, 0.65, 1.8, 12.0, 0.35, 7.6, 0x38bdf8, { opacity: 0.45 });
      // Signature THREE-HEADED ("Triglav") Triassic white-gray limestone massif!
      const darkRock = 0x475569;
      const karst = 0x94a3b8;
      const palePeak = 0xe2e8f0;
      const snow = 0xf8fafc;
      // Massive broad mountain pedestal
      b.box(0, 0.65, -0.6, 11.2, 2.4, 7.8, darkRock);
      b.box(0, 3.05, -0.8, 9.6, 2.1, 6.2, karst);
      // Left shoulder peak (Mali Triglav)
      b.box(-3.1, 5.15, -0.8, 3.4, 2.4, 3.8, karst);
      b.box(-3.1, 7.55, -0.8, 2.0, 1.4, 2.4, palePeak);
      b.box(-3.1, 8.95, -0.8, 1.1, 0.65, 1.2, snow);
      // Right shoulder peak (Rž / Western shoulder)
      b.box(3.3, 5.15, -0.8, 3.2, 2.1, 3.6, karst);
      b.box(3.3, 7.25, -0.8, 1.85, 1.25, 2.2, palePeak);
      b.box(3.3, 8.5, -0.8, 0.95, 0.55, 1.1, snow);
      // Towering central 2,864 m VELIKI TRIGLAV SUMMIT!
      b.box(0, 5.15, -0.9, 4.2, 2.9, 4.4, palePeak);
      b.box(0, 8.05, -0.9, 2.9, 2.1, 3.2, 0xcbd5e1);
      b.box(0, 10.15, -0.9, 1.8, 1.35, 2.0, snow);
      // Iconic 1895 cylindrical galvanized-metal ALJAŽ TOWER (Aljažev stolp) on the summit!
      b.box(0, 11.5, -0.9, 1.05, 1.55, 1.05, 0x94a3b8);
      b.box(0, 13.05, -0.9, 1.2, 0.55, 1.2, 0x64748b); // conical metal turret roof
      b.box(0, 13.6, -0.9, 0.22, 0.95, 0.22, 0xe2e8f0);
      b.box(0.35, 14.1, -0.9, 0.62, 0.42, 0.1, 0x2563eb); // Slovenian summit pennant
      // Snow couloirs & alpine clouds floating beneath the knife-edge ridge
      for (const [cx, cy, cz] of [[-4.2, 2.8, 3.2], [3.8, 3.1, 3.0], [0.2, 2.4, 3.8]]) {
        b.box(cx, cy, cz, 2.8, 0.55, 1.6, 0xf8fafc, { opacity: 0.78 });
      }
      return true;
    }

    case 'si6skocjancanyon': {
      // Roaring emerald subterranean Reka River rushing through the cavern abyss!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0f172a);
      b.box(0, 0.52, 0.2, 4.6, 0.22, 11.0, 0x0f766e, { emissive: 0x14b8a6, emissiveIntensity: 0.5 });
      b.box(0, 0.74, 1.4, 2.6, 0.12, 7.6, 0x5eead4, { emissive: 0x2dd4bf, emissiveIntensity: 0.65, opacity: 0.8 });
      // Colossal overhanging limestone cavern walls framing the 146 m underground canyon!
      const darkCavern = 0x334155;
      const limestone = 0x64748b;
      const ochreCalc = 0xb45309;
      // Left cavernous wall & giant stalagmites
      b.box(-4.2, 0.55, -0.6, 4.4, 6.4, 9.8, darkCavern);
      b.box(-3.4, 6.95, -0.8, 5.2, 2.1, 8.6, limestone);
      // Right cavernous wall & stepped sinter calcite rimstone pools
      b.box(4.2, 0.55, -0.6, 4.4, 6.2, 9.8, darkCavern);
      b.box(3.4, 6.75, -0.8, 5.2, 2.1, 8.6, limestone);
      // Enormous vaulted natural karst cave arch ceiling spanning high above!
      b.box(0, 8.4, -1.6, 8.8, 1.55, 6.8, 0x475569);
      b.box(0, 9.95, -1.6, 10.6, 0.75, 7.2, 0x15803d); // green Karst plateau & village roof on top!
      // Tiny white hilltop Škocjan village church perched directly above the collapse doline!
      b.box(2.6, 10.7, -2.0, 1.65, 1.15, 1.35, 0xf8fafc);
      b.box(2.6, 11.85, -2.0, 1.75, 0.55, 1.45, 0xb91c1c);
      b.box(1.9, 10.7, -2.0, 0.6, 2.2, 0.6, 0xf8fafc);
      // Iconic 1933 CERKVENIK BRIDGE suspended 45 m above the roaring underground river!
      b.box(0, 4.4, 1.8, 6.2, 0.32, 1.05, 0xe2e8f0);
      b.box(0, 4.72, 2.28, 6.2, 0.42, 0.12, 0x94a3b8);
      b.box(0, 4.72, 1.32, 6.2, 0.42, 0.12, 0x94a3b8);
      // Warm golden cavern path lanterns & towering illuminated stalagmite ("The Giant")!
      b.box(-2.4, 0.75, 2.2, 1.1, 3.2, 1.1, ochreCalc, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(-2.4, 3.95, 2.2, 0.65, 1.5, 0.65, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      // Hanging limestone stalactites from the cavern ceiling
      for (const [sx, sz, sl] of [[-1.6, -0.4, 1.6], [0.2, -1.2, 2.0], [1.8, -0.2, 1.5]]) {
        b.box(sx, 8.4 - sl, sz, 0.48, sl, 0.48, 0xd97706);
      }
      // Subtle glowing cave walkway lamps along the right canyon ledge
      for (const lz of [-2.4, 0.0, 2.6]) {
        b.box(1.95, 4.75, lz, 0.28, 0.32, 0.28, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      }
      return true;
    }

    case 'si6velikaplanina': {
      // Rolling emerald 1,666 m Velika Planina alpine pasture dotted with spring crocuses!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, -1.2, 11.6, 1.1, 8.6, 0x16a34a);
      b.box(1.8, 1.75, -2.6, 6.8, 1.2, 4.8, 0x22c55e); // sunlit upper shepherd knoll
      // Purple wild alpine crocus clusters across the pasture
      for (const [cx, cy, cz] of [[-4.2, 0.65, 3.4], [-1.2, 0.65, 3.8], [3.6, 0.65, 3.2], [0.6, 1.75, 1.8]]) {
        b.box(cx, cy, cz, 1.2, 0.18, 1.0, 0xa855f7, { emissive: 0x9333ea, emissiveIntensity: 0.35 });
      }
      // Four iconic OVAL SPRUCE-SHINGLE HERDSMEN HUTS with swooping ground-grazing roofs!
      const huts: [number, number, number, number][] = [
        [-3.4, 1.75, -1.6, 1.1],
        [-0.4, 1.75, 0.6, 1.0],
        [3.4, 1.75, 1.2, 0.95],
        [-3.2, 0.65, 2.4, 0.9],
      ];
      for (const [hx, hy, hz, sc] of huts) {
        // Low timber wall base peeking under eaves
        b.box(hx, hy, hz, 2.1 * sc, 0.75 * sc, 2.5 * sc, 0x92400e);
        // Signature oval tiered dark-silver spruce-shingle roof curving down!
        b.box(hx, hy + 0.55 * sc, hz, 2.6 * sc, 0.85 * sc, 3.0 * sc, 0x64748b);
        b.box(hx, hy + 1.4 * sc, hz, 2.0 * sc, 0.85 * sc, 2.4 * sc, 0x475569);
        b.box(hx, hy + 2.25 * sc, hz, 1.25 * sc, 0.7 * sc, 1.6 * sc, 0x334155);
        // Warm herdsman hearth window & tiny timber chimney
        b.box(hx, hy + 0.35 * sc, hz + 1.28 * sc, 0.45 * sc, 0.45 * sc, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Hilltop wooden CHAPEL OF OUR LADY OF THE SNOWS (Marija Snežna) on the knoll!
      b.box(2.4, 2.95, -2.8, 2.2, 1.3, 2.8, 0x78350f);
      b.box(2.4, 4.25, -2.8, 2.5, 1.35, 3.1, 0x475569);
      b.box(2.4, 5.6, -2.8, 1.4, 0.9, 2.2, 0x334155);
      b.box(2.4, 6.5, -2.2, 0.65, 1.45, 0.65, 0x78350f); // slender shingled bell turret
      b.box(2.4, 7.95, -2.2, 0.55, 0.8, 0.55, 0x1e293b);
      // Alpine spruce trees & rustic timber pasture fence
      for (const [tx, ty, tz] of [[-5.0, 1.75, -3.6], [4.8, 2.95, -3.4], [5.0, 1.75, -0.6]]) {
        b.box(tx, ty, tz, 1.0, 1.6, 1.0, 0x14532d);
        b.box(tx, ty + 1.6, tz, 0.55, 0.95, 0.55, 0x166534);
      }
      return true;
    }

    case 'si6mariboroldestvine': {
      // Drava River flowing past Maribor's sunny Lent waterfront promenade
      b.box(0, 0, 2.8, 13.0, 0.55, 5.8, 0x0369a1);
      b.box(0, 0.52, 3.0, 12.2, 0.1, 4.4, 0x38bdf8, { opacity: 0.72 });
      // Cobbled Lent riverfront quay wall
      b.box(0, 0, -2.2, 13.0, 1.15, 6.6, 0x94a3b8);
      b.box(0, 1.15, -0.2, 12.4, 0.16, 2.6, 0xcbd5e1);
      // Left-Center: Historic whitewashed OLDEST VINE HOUSE (Hiša Stare trte)!
      b.box(-2.0, 1.31, -2.6, 5.6, 3.3, 3.4, 0xf8fafc);
      b.box(-2.0, 4.61, -2.6, 5.8, 1.25, 3.6, 0xb91c1c); // terracotta Styrian roof
      b.box(-2.0, 5.86, -2.6, 4.4, 0.8, 2.2, 0x991b1b);
      // Glowing timber-framed windows across the white house
      for (const wx of [-3.6, -2.0, -0.4]) {
        b.box(wx, 3.2, -0.86, 0.65, 0.85, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Iconic 400+ YEAR-OLD LIVING GRAPEVINE (Stara Trta) climbing & draping the entire facade!
      b.box(-2.0, 1.31, -0.78, 0.42, 1.9, 0.3, 0x78350f); // gnarled ancient trunk
      b.box(-2.0, 2.65, -0.78, 4.9, 0.58, 0.28, 0x16a34a); // lush horizontal green vine trellis
      b.box(-3.6, 2.15, -0.76, 1.4, 0.85, 0.28, 0x22c55e);
      b.box(-0.4, 2.15, -0.76, 1.4, 0.85, 0.28, 0x15803d);
      // Deep-purple Žametovka grape clusters hanging beneath the vine!
      for (const gx of [-4.0, -3.0, -2.0, -1.0, 0.0]) {
        b.box(gx, 2.25, -0.62, 0.34, 0.42, 0.24, 0x7e22ce, { emissive: 0x9333ea, emissiveIntensity: 0.45 });
      }
      // Right side: Iconic 1555 pentagonal MEDIEVAL WATER TOWER (Vodni stolp) jutting into the Drava!
      b.box(3.8, 0.55, -0.6, 3.1, 3.8, 3.1, 0xd6d3d1);
      b.box(3.8, 4.35, -0.6, 3.4, 1.2, 3.4, 0x991b1b); // steep conical red roof
      b.box(3.8, 5.55, -0.6, 2.0, 1.0, 2.0, 0x7f1d1d);
      b.box(3.8, 6.55, -0.6, 0.8, 0.75, 0.8, 0x450a0a);
      // Traditional timber Drava logging raft moored along Lent
      b.box(0.6, 0.55, 2.8, 3.4, 0.35, 1.35, 0x92400e);
      return true;
    }

    case 'si6ptujcastle': {
      // Broad Drava River reflecting Slovenia's oldest city
      b.box(0, 0, 3.2, 13.0, 0.55, 5.0, 0x0369a1);
      b.box(0, 0.52, 3.4, 12.2, 0.1, 3.8, 0x38bdf8, { opacity: 0.72 });
      // Steep vine-clad Styrian Castle Hill rising behind the medieval terracotta town
      b.box(0, 0, -2.0, 13.0, 1.25, 7.2, 0x15803d);
      b.box(0, 1.25, -3.0, 9.8, 2.35, 4.8, 0x166534);
      b.box(0, 3.6, -3.2, 7.6, 1.15, 3.8, 0x22c55e);
      // Gleaming white Baroque-Renaissance PTUJ CASTLE crowning the hill!
      const white = 0xf8fafc;
      const terracotta = 0xc2410c;
      const darkTile = 0x9a3412;
      b.box(0, 4.75, -3.2, 6.4, 2.8, 3.0, white);
      b.box(0, 7.55, -3.2, 6.6, 1.1, 3.2, terracotta);
      b.box(0, 8.65, -3.2, 5.4, 0.7, 2.0, darkTile);
      // Tall white medieval Castle Keep & corner bastion tower
      b.box(-2.8, 4.75, -3.0, 1.65, 4.3, 1.65, 0xf1f5f9);
      b.box(-2.8, 9.05, -3.0, 1.8, 1.25, 1.8, darkTile);
      b.box(2.9, 4.75, -2.5, 1.35, 3.6, 1.35, white);
      b.box(2.9, 8.35, -2.5, 1.45, 0.95, 1.45, terracotta);
      // Warm glowing castle palace windows
      for (const wx of [-1.2, 0.0, 1.2]) {
        b.box(wx, 5.85, -1.66, 0.55, 0.85, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Sea of steep red terracotta roofs of Old Town Ptuj & iconic City Tower below!
      const townHouses: [number, number, number, number][] = [
        [-4.2, -0.1, 2.1, 1.9],
        [-1.8, 0.2, 2.0, 1.75],
        [0.6, 0.1, 2.1, 2.0],
        [3.8, -0.1, 2.2, 1.85],
      ];
      for (const [hx, hz, hw, hh] of townHouses) {
        b.box(hx, 1.25, hz, hw, hh, 2.0, 0xfef3c7);
        b.box(hx, 1.25 + hh, hz, hw + 0.15, 0.95, 2.15, terracotta);
      }
      // Iconic white Ptuj City Tower (Mestni stolp) with green Baroque onion spire!
      b.box(2.2, 1.25, 0.3, 1.2, 3.8, 1.2, 0xf8fafc);
      b.box(2.2, 5.05, 0.3, 1.1, 1.15, 1.1, 0x0f766e);
      b.box(2.2, 6.2, 0.3, 0.35, 0.95, 0.35, 0xfacc15);
      // Pedestrian bridge arcing over the Drava
      b.box(0, 0.62, 3.2, 1.8, 0.45, 4.4, 0xe2e8f0);
      return true;
    }

    case 'si6logarvalleyrinka': {
      // Lush emerald U-shaped glacial meadow floor of Logar Valley (Logarska dolina)!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, 2.4, 10.4, 0.22, 6.4, 0x22c55e);
      // Towering sheer Savinja Alps limestone amphitheater headwall enclosing the valley!
      b.box(0, 0.65, -3.4, 12.2, 5.4, 4.4, 0x64748b);
      b.box(-3.6, 6.05, -3.6, 4.8, 3.0, 3.6, 0x94a3b8); // Planjava peak shoulder
      b.box(3.6, 6.05, -3.6, 4.8, 3.4, 3.6, 0x94a3b8); // Ojstrica peak shoulder
      b.box(0, 6.05, -3.8, 4.2, 2.4, 3.2, 0xcbd5e1); // high central waterfall notch
      b.box(-3.8, 9.05, -3.8, 2.6, 1.15, 2.2, 0xf8fafc); // snow-dusted Alpine crest
      b.box(3.8, 9.45, -3.8, 2.4, 1.25, 2.2, 0xf8fafc);
      // Steep forested side moraines framing the U-shaped valley
      b.box(-5.2, 0.65, 0.4, 2.4, 2.6, 5.4, 0x166534);
      b.box(5.2, 0.65, 0.4, 2.4, 2.4, 5.4, 0x166534);
      // Iconic 90 m free-falling silver ribbon of RINKA WATERFALL!
      b.box(0, 0.85, -1.15, 0.95, 7.55, 0.32, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.75 });
      b.box(0, 0.65, -0.2, 3.2, 0.42, 2.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45, opacity: 0.82 }); // misty plunge pool
      b.box(0, 0.65, 2.8, 1.4, 0.25, 4.8, 0x0284c7); // young Savinja River winding through meadow
      // Iconic timber "ORLOVO GNEZDO" (Eagle's Nest) viewing hut bolted onto a boulder!
      b.box(3.0, 0.65, 0.8, 2.4, 1.85, 2.2, 0x64748b); // perched rock outcrop
      b.box(3.0, 2.5, 0.8, 2.1, 1.45, 1.8, 0x92400e); // wooden Eagle's Nest chalet
      b.box(3.0, 3.95, 0.8, 2.35, 0.85, 2.0, 0x451a03); // pitched Alpine roof
      b.box(2.2, 3.0, 0.8, 0.55, 0.6, 0.9, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Alpine spruce pines along the glacial valley floor
      for (const [px, pz] of [[-4.2, 2.2], [-2.8, 3.8], [3.6, 3.6], [4.6, 2.0]]) {
        b.box(px, 0.85, pz, 1.0, 1.65, 1.0, 0x14532d);
        b.box(px, 2.5, pz, 0.58, 0.95, 0.58, 0x16a34a);
      }
      return true;
    }

    case 'si6goriskabrdasmartno': {
      // Sun-drenched Mediterranean terraced hills of Goriška Brda ("Slovenia's Tuscany")!
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0x65a30d);
      // Stepped sunlit Rebula vineyard terraces climbing toward the fortified acropolis
      b.box(0, 0.75, -0.4, 11.2, 1.05, 9.8, 0x84cc16);
      b.box(0, 1.8, -0.6, 9.2, 1.15, 7.8, 0x65a30d);
      b.box(0, 2.95, -0.8, 7.0, 1.2, 5.8, 0x4d7c0f);
      // Neat golden-green vineyard rows etched across the front hillside terraces
      for (const [vy, vz] of [[1.8, 3.8], [2.95, 2.6], [4.15, 1.6]]) {
        b.box(-2.2, vy, vz, 3.4, 0.28, 0.45, 0x15803d);
        b.box(2.2, vy, vz, 3.4, 0.28, 0.45, 0x16a34a);
      }
      // Slender dark-green Mediterranean cypress trees lining the winding hilltop lane
      for (const [cx, cy, cz] of [[-4.8, 1.8, 2.2], [-3.8, 2.95, 1.6], [4.6, 1.8, 2.4], [3.6, 2.95, 1.4], [-4.2, 1.8, -2.6]]) {
        b.box(cx, cy, cz, 0.58, 2.55, 0.58, 0x14532d);
        b.box(cx, cy + 2.55, cz, 0.34, 0.85, 0.34, 0x166534);
      }
      // Intact 16th-century WALLED STONE VILLAGE OF ŠMARTNO crowning the summit!
      const wallStone = 0xd6d3d1;
      const terracotta = 0xc2410c;
      // Perimeter defensive stone curtain walls + 4 corner bastion watchtowers
      b.box(0, 4.15, -0.8, 6.2, 1.75, 5.0, wallStone);
      for (const [bx, bz] of [[-3.0, 1.6], [3.0, 1.6], [-3.0, -3.2], [3.0, -3.2]]) {
        b.box(bx, 4.15, bz, 1.35, 2.55, 1.35, 0xa8a29e);
        b.box(bx, 6.7, bz, 1.45, 0.8, 1.45, terracotta);
      }
      // Clustered ochre & cream Venetian-Slovenian terracotta-roofed stone cottages inside walls
      for (const [hx, hz, col] of [[-1.6, 0.3, 0xfef3c7], [1.6, 0.3, 0xfde68a], [-1.5, -1.9, 0xf8fafc], [1.6, -1.9, 0xfef3c7]]) {
        b.box(hx, 5.4, hz, 1.8, 1.5, 1.6, col);
        b.box(hx, 6.9, hz, 1.95, 0.72, 1.75, terracotta);
      }
      // Soaring white Baroque Campanile of ST. MARTIN'S CHURCH anchoring Šmartno's heart!
      b.box(0, 5.4, -0.8, 1.35, 4.4, 1.35, 0xf8fafc);
      b.box(0, 9.8, -0.8, 1.15, 1.0, 1.15, 0x0f766e); // Venetian green bell cupola
      b.box(0, 10.8, -0.8, 0.45, 0.95, 0.45, 0x115e59);
      b.box(0, 8.6, -0.1, 0.45, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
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
