import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 2 — Turkey (+10), Mexico (+10) & Brazil (+13) = 33 models
export function buildDeepStep2TrMxBrVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇹🇷 TURKEY (+10)
    // ==========================================
    case 'tr2oludeniz': {
      // Deep Mediterranean outer sea & glowing calm turquoise Blue Lagoon
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(-1.6, 0.45, 0.6, 7.6, 0.2, 6.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.22 });
      b.box(-2.2, 0.52, 0.9, 5.2, 0.16, 4.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.25 });
      // Iconic curved golden-white Belcekız sandspit embracing the lagoon
      b.box(2.8, 0.55, 4.1, 6.4, 0.35, 1.4, 0xfef3c7);
      b.box(-0.6, 0.55, 3.6, 3.2, 0.35, 1.2, 0xfde68a);
      b.box(-2.6, 0.55, 2.7, 2.2, 0.35, 1.1, 0xfef3c7);
      b.box(-3.6, 0.55, 1.3, 1.3, 0.35, 2.0, 0xfde68a);
      // Pine-covered Mount Babadağ headland rising dramatically behind the cove
      b.box(2.2, 0.55, -3.2, 8.2, 2.2, 4.6, 0x4d7c0f);
      b.box(2.6, 2.75, -3.6, 6.6, 2.4, 3.8, 0x3f6212);
      b.box(3.0, 5.15, -4.0, 4.8, 2.2, 2.8, 0x64748b);
      b.box(3.2, 7.35, -4.2, 3.0, 1.3, 1.9, 0x94a3b8);
      // Pine headland on left shore
      b.box(-4.8, 0.55, -2.4, 3.0, 1.4, 4.4, 0x15803d);
      b.box(-4.9, 1.95, -2.6, 2.1, 1.0, 3.0, 0x166534);
      // Colorful soaring Babadağ tandem paraglider canopies in the sky!
      const gliders: [number, number, number, number, number][] = [
        [0.4, 8.4, -0.6, 0xef4444, 0xfacc15],
        [-2.4, 7.2, 0.8, 0xf97316, 0x38bdf8],
        [3.1, 9.2, 1.2, 0xa855f7, 0x22c55e],
      ];
      for (const [gx, gy, gz, c1, c2] of gliders) {
        b.box(gx, gy, gz, 2.0, 0.32, 0.75, c1, { emissive: c1, emissiveIntensity: 0.25 });
        b.box(gx, gy + 0.14, gz, 1.1, 0.28, 0.78, c2);
        b.box(gx - 0.85, gy - 0.18, gz, 0.45, 0.26, 0.72, c1);
        b.box(gx + 0.85, gy - 0.18, gz, 0.45, 0.26, 0.72, c1);
        b.box(gx, gy - 0.95, gz, 0.26, 0.45, 0.26, 0x1e293b); // tiny glider pilot
      }
      return true;
    }

    case 'tr2topkapi': {
      // Bosphorus Strait turquoise water & Seraglio Point green promontory
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(-2.8, 0.55, 0.4, 6.8, 1.1, 9.4, 0x15803d);
      b.box(-2.8, 1.65, 0.2, 6.0, 0.45, 8.2, 0xd6d3d1); // fortified palace terrace wall
      // Topkapı Gate of Salutation — twin octagonal stone towers with conical slate roofs
      b.box(-2.8, 2.1, 2.8, 3.4, 2.2, 1.2, 0xe7e5e4);
      b.box(-2.8, 2.1, 3.45, 1.1, 1.6, 0.2, 0x78350f); // imperial archway
      for (const tx of [-4.2, -1.4]) {
        b.box(tx, 2.1, 2.8, 1.1, 3.2, 1.1, 0xd6d3d1);
        b.box(tx, 5.3, 2.8, 0.9, 1.0, 0.9, 0x334155);
        b.box(tx, 6.3, 2.8, 0.45, 0.9, 0.45, 0x1e293b);
      }
      // Imperial Divan & Harem domed pavilions + iconic tall Tower of Justice
      b.box(-3.2, 2.1, -0.6, 4.2, 2.0, 3.2, 0xf5f5f4);
      b.box(-3.2, 4.1, -0.6, 3.2, 0.75, 2.4, 0x64748b);
      b.box(-3.2, 4.85, -0.6, 1.8, 0.65, 1.6, 0x475569);
      b.box(-4.6, 2.1, -1.8, 1.25, 5.2, 1.25, 0xfafaf9); // Tower of Justice shaft
      b.box(-4.6, 7.3, -1.8, 1.1, 1.2, 1.1, 0x334155);
      b.box(-4.6, 8.5, -1.8, 0.5, 1.2, 0.5, 0x1e293b);
      b.box(-4.6, 9.7, -1.8, 0.18, 0.6, 0.18, 0xfacc15); // golden finial
      // Slender Ottoman cypresses along palace gardens
      for (const [cx, cz] of [[-0.6, 1.6], [-5.2, 1.8], [-1.2, -2.6]]) {
        b.box(cx, 2.1, cz, 0.55, 2.3, 0.55, 0x14532d);
        b.box(cx, 4.4, cz, 0.32, 0.9, 0.32, 0x166534);
      }
      // Bosphorus Suspension Bridge spanning the strait on right half!
      b.box(3.4, 2.6, 0, 1.4, 0.4, 11.4, 0x475569); // bridge roadway deck
      b.box(3.4, 2.95, 0, 1.5, 0.16, 11.4, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      for (const pz of [-2.8, 2.8]) {
        b.box(2.55, 0.55, pz, 0.45, 7.6, 0.55, 0xe2e8f0);
        b.box(4.25, 0.55, pz, 0.45, 7.6, 0.55, 0xe2e8f0);
        b.box(3.4, 5.0, pz, 1.8, 0.35, 0.4, 0xcbd5e1);
        b.box(3.4, 7.7, pz, 1.9, 0.42, 0.45, 0xf1f5f9);
      }
      // Graceful catenary cables between pylons
      for (let i = -2; i <= 2; i++) {
        const zPos = i * 1.1;
        const cableY = 3.8 + Math.abs(i) * 0.95 + (Math.abs(i) === 2 ? 0.8 : 0);
        b.box(2.55, cableY, zPos, 0.16, 0.22, 1.05, 0x94a3b8);
        b.box(4.25, cableY, zPos, 0.16, 0.22, 1.05, 0x94a3b8);
        b.box(2.55, 3.0, zPos, 0.08, cableY - 3.0, 0.08, 0xcbd5e1);
        b.box(4.25, 3.0, zPos, 0.08, cableY - 3.0, 0.08, 0xcbd5e1);
      }
      return true;
    }

    case 'tr2gobeklitepe': {
      // Sun-baked Şanlıurfa ochre limestone hill & excavated Enclosure D pit
      b.box(0, 0, 0, 13.0, 0.8, 11.8, 0xb45309);
      b.box(0, 0.8, 0, 11.4, 0.5, 10.2, 0xd97706);
      // Concentric dry-stone circular megalithic wall ring
      const ringAngles = 12;
      for (let i = 0; i < ringAngles; i++) {
        const a = (i / ringAngles) * Math.PI * 2;
        const rx = Math.cos(a) * 3.8;
        const rz = Math.sin(a) * 3.5;
        b.box(rx, 1.3, rz, 1.5, 1.3, 1.2, 0xd6d3d1); // curved bench wall segment
        if (i % 2 === 0) {
          // Perimeter T-shaped limestone monoliths facing inward
          b.box(rx * 0.86, 1.3, rz * 0.86, 0.55, 2.8, 0.75, 0xfef3c7);
          b.box(rx * 0.86, 4.1, rz * 0.86, 0.65, 0.75, 1.45, 0xfde68a);
        }
      }
      // Monumental central twin 5.5m anthropomorphic T-shaped limestone pillars!
      for (const px of [-1.15, 1.15]) {
        b.box(px, 1.3, -0.1, 1.2, 0.45, 1.4, 0xa8a29e); // carved socket plinth
        b.box(px, 1.75, -0.1, 0.65, 4.1, 1.05, 0xfef3c7); // tall pillar shaft
        b.box(px, 3.4, 0.45, 0.35, 0.65, 0.12, 0xb45309); // carved animal relief accent
        b.box(px, 5.85, -0.1, 0.82, 1.15, 2.15, 0xfde68a); // iconic T-head capital
      }
      // Modern sweeping translucent archaeological shade roof canopy on slender stilts
      b.corners(4.9, 1.3, 0.25, 6.2, 0.25, 0x64748b);
      b.box(0, 7.5, 0, 10.6, 0.28, 9.6, 0xf8fafc, { opacity: 0.45 });
      b.box(0, 7.8, 0, 7.6, 0.25, 6.8, 0xf1f5f9, { opacity: 0.45 });
      // Wooden tourist walkway perimeter
      b.box(0, 1.4, 4.9, 8.4, 0.25, 1.0, 0x92400e);
      return true;
    }

    case 'tr2mardin': {
      // Golden Mesopotamian plain base & stepped rocky limestone citadel ridge
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xca8a04);
      b.box(0, 0.65, -0.8, 12.2, 1.4, 9.2, 0xa16207);
      b.box(0, 2.05, -2.0, 11.4, 1.6, 6.8, 0xb45309);
      b.box(0, 3.65, -3.2, 10.4, 1.8, 4.4, 0x92400e);
      // Lower tier honey-limestone terraced houses with carved arched loggias
      const lowerHouses: [number, number, number][] = [[-3.8, 2.2, 2.6], [-0.8, 2.4, 2.4], [2.4, 2.1, 2.8], [4.6, 2.3, 2.0]];
      for (const [hx, hz, hw] of lowerHouses) {
        b.box(hx, 0.65, hz, hw, 1.8, 1.9, 0xfde68a);
        b.box(hx, 2.45, hz, hw + 0.15, 0.2, 2.0, 0xfcd34d);
        b.box(hx - 0.4, 1.1, hz + 0.95, 0.45, 0.75, 0.12, 0x78350f);
        b.box(hx + 0.4, 1.1, hz + 0.95, 0.45, 0.75, 0.12, 0x78350f);
      }
      // Mid-tier courtyard mansions stepping up the hillside
      for (const hx of [-3.4, -0.4, 2.8]) {
        b.box(hx, 2.05, 0.1, 2.7, 2.1, 2.1, 0xfef3c7);
        b.box(hx, 4.15, 0.1, 2.8, 0.22, 2.2, 0xf59e0b);
        b.box(hx, 2.6, 1.18, 1.1, 0.9, 0.12, 0x92400e); // arched eyvan recess
      }
      // Crown of Mardin: Zinciriye Madrasa with iconic twin fluted honey-stone domes!
      b.box(0.6, 5.45, -2.8, 6.2, 2.4, 3.0, 0xfde68a);
      b.box(0.6, 5.9, -1.25, 1.3, 1.6, 0.2, 0xd97706); // ornate Artuqid stone portal
      for (const dx of [-1.4, 2.6]) {
        b.box(dx, 7.85, -2.8, 2.1, 1.0, 2.1, 0xfcd34d);
        b.box(dx, 8.85, -2.8, 1.5, 0.85, 1.5, 0xfbbf24);
        b.box(dx, 9.7, -2.8, 0.8, 0.55, 0.8, 0xf59e0b);
      }
      // Slender carved Great Mosque minaret soaring on the left ridge
      b.box(-3.6, 5.45, -2.4, 1.2, 4.4, 1.2, 0xfef3c7);
      b.box(-3.6, 9.85, -2.4, 1.5, 0.35, 1.5, 0xd97706); // balcony
      b.box(-3.6, 10.2, -2.4, 0.85, 1.1, 0.85, 0xfde68a);
      b.box(-3.6, 11.3, -2.4, 0.45, 0.7, 0.45, 0xf59e0b);
      return true;
    }

    case 'tr2ararat': {
      // High eastern Anatolian steppe plateau
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0x71717a);
      b.box(0, 0.75, 0, 12.2, 0.45, 10.6, 0x854d0e);
      // Great Ararat (5,137 m) monumental dark basalt volcanic massif
      b.box(-1.4, 1.2, -0.6, 8.8, 1.8, 8.0, 0x57534e);
      b.box(-1.4, 3.0, -0.7, 7.2, 1.9, 6.6, 0x44403c);
      b.box(-1.4, 4.9, -0.8, 5.6, 1.8, 5.1, 0x64748b);
      // Eternal permanent glacier ice cap above 4,200 m snowline!
      b.box(-1.4, 6.7, -0.8, 4.4, 1.4, 4.0, 0xe0f2fe);
      b.box(-1.4, 8.1, -0.8, 3.3, 1.3, 3.0, 0xf8fafc);
      b.box(-1.4, 9.4, -0.8, 2.2, 1.0, 2.0, 0xffffff, { emissive: 0xbae6fd, emissiveIntensity: 0.25 });
      b.box(-1.4, 10.4, -0.8, 1.2, 0.6, 1.1, 0xffffff);
      // Subtle dawn alpenglow highlight on summit east flank
      b.box(-0.2, 8.2, 0.45, 1.6, 1.5, 0.35, 0xfecdd3, { emissive: 0xf43f5e, emissiveIntensity: 0.16 });
      // Sister stratovolcano Little Ararat (3,896 m) rising cleanly to the right
      b.box(3.8, 1.2, 0.8, 4.6, 1.5, 4.4, 0x57534e);
      b.box(3.8, 2.7, 0.8, 3.5, 1.6, 3.4, 0x44403c);
      b.box(3.8, 4.3, 0.8, 2.4, 1.4, 2.3, 0x78716c);
      b.box(3.8, 5.7, 0.8, 1.4, 1.0, 1.4, 0xf1f5f9); // snow-dusted cone tip
      b.box(3.8, 6.7, 0.8, 0.7, 0.55, 0.7, 0xffffff);
      // Subtle cloud ribbon encircling mid-slope
      b.box(-3.6, 4.2, 2.8, 3.6, 0.55, 1.2, 0xf8fafc, { opacity: 0.65 });
      return true;
    }

    case 'tr2kekova': {
      // Crystal clear sunken Mediterranean seabed & translucent turquoise channel
      b.box(0, 0, 0, 13.0, 0.4, 11.8, 0x0e7490);
      // Submerged ancient Lycian stone harbor walls & staircase visible below water!
      b.box(2.2, 0.4, 0.8, 4.4, 0.35, 0.65, 0xd6d3d1);
      b.box(1.4, 0.4, 2.4, 0.65, 0.35, 3.0, 0xe7e5e4);
      b.box(3.8, 0.4, 2.2, 1.8, 0.4, 1.8, 0xd6d3d1); // sunken chamber foundation
      b.box(0, 0.45, 0, 13.0, 0.55, 11.8, 0x06b6d4, { opacity: 0.62 });
      // Iconic Lycian peaked-lid limestone sarcophagus rising straight out of the bay!
      b.box(3.1, 0.55, 3.4, 1.2, 1.15, 1.8, 0xe7e5e4);
      b.box(3.1, 1.7, 3.4, 1.35, 0.45, 1.95, 0xd6d3d1);
      b.box(3.1, 2.15, 3.4, 0.75, 0.5, 1.85, 0xf5f5f4); // pointed Gothic-style Lycian lid
      // Rocky Kaleköy peninsula crowned with crenellated medieval Simena Castle
      b.box(-2.8, 0.4, -1.6, 6.4, 2.2, 6.2, 0x78716c);
      b.box(-2.8, 2.6, -2.0, 5.0, 1.8, 4.8, 0x57534e);
      // Simena Castle curtain walls & battlements
      b.box(-2.8, 4.4, -2.0, 3.8, 2.0, 3.4, 0xd6d3d1);
      for (const bx of [-4.4, -3.4, -2.4, -1.4]) {
        b.box(bx, 6.4, -0.4, 0.5, 0.45, 0.35, 0xe7e5e4);
        b.box(bx, 6.4, -3.6, 0.5, 0.45, 0.35, 0xe7e5e4);
      }
      // Castle keep & red Turkish flag
      b.box(-3.6, 6.4, -2.4, 1.5, 1.4, 1.5, 0xe7e5e4);
      b.box(-3.6, 7.8, -2.4, 0.12, 1.6, 0.12, 0xf8fafc);
      b.box(-3.15, 8.75, -2.4, 0.85, 0.55, 0.08, 0xdc2626);
      // Tiny waterfront Kaleköy white cottage & wooden kayak gliding above ruins
      b.box(-1.6, 1.0, 2.0, 1.5, 1.2, 1.3, 0xf8fafc);
      b.box(-1.6, 2.2, 2.0, 1.7, 0.35, 1.5, 0xc2410c);
      b.box(0.8, 0.98, 3.8, 0.45, 0.22, 1.6, 0xf59e0b);
      return true;
    }

    case 'tr2butterflyvalley': {
      // Crystal turquoise Aegean cove & crescent golden beach
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7);
      b.box(0, 0.52, 2.2, 5.2, 0.18, 4.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.2 });
      b.box(0, 0.6, 0.3, 4.2, 0.3, 2.6, 0xfde68a); // hidden golden beach
      b.box(0, 0.7, -2.4, 3.6, 0.5, 4.6, 0x15803d); // lush canyon valley oasis floor
      // Sheer 350m left & right vertical limestone canyon cliff walls framing the V-gorge!
      for (const side of [-1, 1]) {
        b.box(side * 4.2, 0.6, -0.6, 4.4, 3.4, 9.6, 0x78716c);
        b.box(side * 4.4, 4.0, -1.0, 3.9, 3.2, 8.6, 0xa8a29e);
        b.box(side * 4.6, 7.2, -1.4, 3.4, 2.4, 7.4, 0xd6d3d1);
        b.box(side * 4.6, 9.6, -1.6, 3.0, 0.6, 6.6, 0x3f6212); // pine canyon rim
      }
      // Back canyon headwall & silver inner spring waterfall
      b.box(0, 0.6, -4.8, 6.0, 8.2, 2.0, 0x78716c);
      b.box(0, 1.2, -3.75, 0.65, 6.4, 0.3, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      b.box(0, 1.0, -3.2, 1.6, 0.35, 1.2, 0x7dd3fc);
      // Fluttering orange-gold Jersey Tiger butterfly voxel accents inside the gorge
      for (const [bx, by, bz] of [[-0.8, 3.4, -1.8], [0.9, 4.1, -1.4], [0.1, 2.9, -0.6]]) {
        b.box(bx, by, bz, 0.42, 0.24, 0.14, 0xf97316, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Wooden Turkish gulet yacht anchored in the turquoise mouth
      b.box(0.5, 0.65, 3.9, 0.9, 0.42, 2.2, 0x78350f);
      b.box(0.5, 1.07, 3.8, 0.7, 0.25, 1.4, 0xf8fafc);
      b.box(0.5, 1.32, 3.9, 0.08, 1.7, 0.08, 0xd6d3d1);
      return true;
    }

    case 'tr2safranbolu': {
      // Cobblestone Black Sea ravine street & terraced stone base
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x64748b);
      b.box(0, 0.7, -2.0, 12.2, 1.3, 6.6, 0x78716c);
      // Main grand 3-story Ottoman Konak mansion (stone ground + cantilevered whitewashed timber upper stories)
      b.box(-1.6, 2.0, -1.2, 4.4, 2.0, 3.8, 0xd6d3d1); // masonry ground floor
      b.box(-1.6, 4.0, -1.0, 5.0, 2.0, 4.3, 0xf8fafc); // cantilevered second floor
      b.box(-1.6, 6.0, -0.8, 5.4, 1.8, 4.6, 0xffffff); // cantilevered top bay floor
      // Dark cedar Ottoman timber beams & shuttered window grids
      for (const wx of [-3.4, -2.2, -1.0, 0.2]) {
        b.box(wx, 4.5, 1.18, 0.65, 1.0, 0.15, 0x451a03);
        b.box(wx, 6.4, 1.52, 0.65, 1.0, 0.15, 0x78350f);
      }
      b.box(-1.6, 5.85, 1.25, 5.5, 0.22, 0.2, 0x451a03); // dark timber belt beam
      // Overhanging terracotta hipped clay-tile roof
      b.box(-1.6, 7.8, -0.8, 6.2, 0.7, 5.4, 0xc2410c);
      b.box(-1.6, 8.5, -0.8, 4.6, 0.65, 4.0, 0x9a3412);
      b.box(-1.6, 9.15, -0.8, 2.8, 0.5, 2.4, 0x7c2d12);
      // Second lower Ottoman konak mansion stepped down on the right
      b.box(3.4, 0.7, 1.0, 3.6, 1.9, 3.4, 0xa8a29e);
      b.box(3.4, 2.6, 1.2, 4.2, 2.0, 3.8, 0xfefce8);
      for (const wx of [2.2, 3.4, 4.6]) {
        b.box(wx, 3.1, 3.12, 0.6, 0.95, 0.14, 0x451a03);
      }
      b.box(3.4, 4.6, 1.2, 4.8, 0.65, 4.4, 0xc2410c);
      b.box(3.4, 5.25, 1.2, 3.2, 0.55, 2.8, 0x9a3412);
      // Stone garden wall & bright purple saffron crocus planters in foreground
      b.box(-2.8, 0.7, 3.6, 4.8, 0.9, 0.6, 0xd6d3d1);
      for (const sx of [-4.2, -2.8, -1.4]) {
        b.box(sx, 1.6, 3.6, 0.65, 0.4, 0.45, 0x9333ea); // saffron blossoms
      }
      return true;
    }

    case 'tr2akdamar': {
      // Vast sapphire-cobalt alkaline waters of Lake Van
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1d4ed8);
      b.box(0, 0.5, 0, 10.2, 0.16, 9.2, 0x0284c7);
      // Rocky Akdamar Island rising from the lake
      b.box(-0.4, 0.6, 0.2, 7.6, 1.0, 6.8, 0x92400e);
      b.box(-0.4, 1.6, 0.0, 6.4, 0.6, 5.6, 0x65a30d);
      // 10th-century Red-Tuff Cathedral of the Holy Cross (cruciform Armenian architecture)
      b.box(-0.4, 2.2, 0.0, 3.8, 2.9, 2.4, 0xd97706); // east-west arm
      b.box(-0.4, 2.2, 0.0, 2.4, 2.9, 3.8, 0xc2410c); // north-south arm
      // Sculpted relief frieze band & gabled roofs
      b.box(-0.4, 3.6, 0.0, 3.92, 0.35, 2.52, 0xfbbf24);
      b.box(-0.4, 3.6, 0.0, 2.52, 0.35, 3.92, 0xfbbf24);
      b.box(-0.4, 5.1, 0.0, 3.4, 0.65, 2.0, 0x9a3412);
      b.box(-0.4, 5.1, 0.0, 2.0, 0.65, 3.4, 0x9a3412);
      // Tall 16-sided cylindrical drum & iconic conical stone umbrella dome!
      b.box(-0.4, 5.75, 0.0, 2.0, 1.8, 2.0, 0xd97706);
      b.box(-0.4, 7.55, 0.0, 2.15, 0.65, 2.15, 0xb45309);
      b.box(-0.4, 8.2, 0.0, 1.5, 0.7, 1.5, 0x9a3412);
      b.box(-0.4, 8.9, 0.0, 0.85, 0.7, 0.85, 0x7c2d12);
      b.box(-0.4, 9.6, 0.0, 0.22, 0.85, 0.22, 0xfacc15); // bronze cross
      // Blooming spring pink-and-white Akdamar almond trees
      for (const [ax, az] of [[-2.9, 1.9], [2.1, 1.7], [2.0, -1.8]]) {
        b.box(ax, 2.2, az, 0.28, 0.9, 0.28, 0x78350f);
        b.box(ax, 3.0, az, 1.15, 0.95, 1.15, 0xfbcfe8);
      }
      // Distant snow-capped Artos mountain ridge across Lake Van
      b.box(3.8, 0.6, -4.4, 4.8, 3.2, 2.0, 0x64748b);
      b.box(3.8, 3.8, -4.4, 2.8, 1.5, 1.4, 0xf8fafc);
      return true;
    }

    case 'tr2pergamon': {
      // Steep rocky Bergama acropolis slope descending from back (-z) to valley floor (+z)
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x65a30d);
      b.box(0, 0.7, -1.4, 11.8, 2.0, 7.8, 0x78716c);
      b.box(0, 2.7, -2.8, 11.0, 2.4, 5.2, 0x57534e);
      b.box(0, 5.1, -4.0, 10.2, 2.4, 3.2, 0x78716c);
      // World's steepest Hellenistic marble seating bowl — 9 dramatic fan-shaped stepped tiers!
      for (let tier = 0; tier < 9; tier++) {
        const y = 1.0 + tier * 0.72;
        const z = 2.6 - tier * 0.68;
        const w = 3.2 + tier * 0.82;
        b.box(0, y, z, w, 0.62, 0.68, tier % 2 === 0 ? 0xf5f5f4 : 0xe7e5e4);
        // Radial stone aisle stair dividers
        b.box(-w * 0.28, y + 0.06, z + 0.05, 0.32, 0.6, 0.65, 0xd6d3d1);
        b.box(w * 0.28, y + 0.06, z + 0.05, 0.32, 0.6, 0.65, 0xd6d3d1);
      }
      // Lower orchestra semi-circle & long colonnaded Theatre Terrace
      b.box(0, 0.7, 3.8, 10.6, 0.55, 2.2, 0xd6d3d1);
      b.box(0, 1.25, 3.3, 3.0, 0.25, 1.4, 0xfef3c7); // orchestra floor
      b.box(-4.2, 1.25, 3.7, 2.0, 1.8, 1.6, 0xe7e5e4); // Temple of Dionysus sanctuary
      // Upper Acropolis Trajaneum white marble Corinthian colonnade crowning the summit!
      b.box(0, 7.5, -4.2, 7.4, 0.6, 2.4, 0xe7e5e4);
      for (let cx = -3.0; cx <= 3.0; cx += 1.2) {
        b.box(cx, 8.1, -3.5, 0.42, 2.3, 0.42, 0xffffff);
      }
      b.box(0, 10.4, -3.5, 6.8, 0.45, 0.85, 0xf8fafc); // marble entablature beam
      return true;
    }

    // ==========================================
    // 🇲🇽 MEXICO (+10)
    // ==========================================
    case 'mx2sanmiguel': {
      // Cobblestone El Jardín Allende plaza & manicured laurel trees
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xa8a29e);
      b.box(0, 0.65, 3.4, 7.8, 0.18, 3.4, 0xd6d3d1);
      for (const [lx, lz] of [[-4.2, 3.6], [4.2, 3.6], [-4.2, 1.2], [4.2, 1.2]]) {
        b.box(lx, 0.65, lz, 0.35, 1.2, 0.35, 0x78350f);
        b.box(lx, 1.85, lz, 1.35, 1.1, 1.35, 0x15803d); // trimmed cube laurel canopy
      }
      // Flanking warm Mexican colonial ochre & burnt-orange buildings
      b.box(-4.6, 0.65, -2.4, 3.0, 3.2, 4.4, 0xf59e0b);
      b.box(4.6, 0.65, -2.4, 3.0, 3.2, 4.4, 0xea580c);
      // Iconic Pink Cantera Neo-Gothic Parroquia de San Miguel Arcángel!
      const pink1 = 0xf472b6;
      const pink2 = 0xf9a8d4;
      const pinkDeep = 0xdb2777;
      b.box(0, 0.65, -2.4, 5.6, 4.4, 4.8, pink1); // main church nave
      b.box(0, 0.85, 0.05, 1.4, 2.3, 0.25, 0x78350f); // grand arched portal
      b.box(0, 3.55, 0.08, 1.3, 1.1, 0.22, pink2); // sculpted Gothic tympanum
      // Twin flanking pink buttress towers & delicate Neo-Gothic pinnacles
      for (const sx of [-2.2, 2.2]) {
        b.box(sx, 5.05, -0.8, 1.35, 2.6, 1.35, pink2);
        b.box(sx, 7.65, -0.8, 0.9, 1.6, 0.9, pink1);
        b.box(sx, 9.25, -0.8, 0.45, 1.1, 0.45, pinkDeep);
      }
      // Soaring central wedding-cake pink spire & illuminated clock face
      b.box(0, 5.05, -1.1, 2.5, 2.8, 2.2, pink2);
      b.box(0, 6.2, 0.05, 0.95, 0.95, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(0, 7.85, -1.1, 1.8, 2.2, 1.8, pink1);
      b.box(0, 10.05, -1.1, 1.15, 1.8, 1.15, pink2);
      b.box(0, 11.85, -1.1, 0.55, 1.3, 0.55, pinkDeep);
      b.box(0, 13.15, -1.1, 0.2, 0.75, 0.2, 0xfacc15); // gilded summit cross
      return true;
    }

    case 'mx2cenoteikkil': {
      // Deep glowing emerald freshwater karst aquifer pool at the base!
      b.box(0, 0, 0, 12.6, 0.65, 11.4, 0x065f46);
      b.box(0, 0.55, 0.4, 7.2, 0.22, 6.8, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.32 });
      b.box(0, 0.62, 0.4, 4.6, 0.18, 4.4, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 0.35 });
      // Cutaway horseshoe karst limestone cavern walls (open slightly on +z so player sees inside!)
      b.box(0, 0.65, -4.4, 12.4, 6.2, 2.6, 0x78716c); // back limestone cliff
      b.box(-4.8, 0.65, -0.4, 2.8, 6.2, 9.6, 0x57534e); // left cliff wall
      b.box(4.8, 0.65, -0.4, 2.8, 6.2, 9.6, 0x57534e); // right cliff wall
      // Mossy curved inner rim overhang & lush Yucatán jungle canopy on top
      b.box(0, 6.85, -4.4, 12.8, 0.85, 3.0, 0x15803d);
      b.box(-4.9, 6.85, -0.4, 3.2, 0.85, 10.2, 0x166534);
      b.box(4.9, 6.85, -0.4, 3.2, 0.85, 10.2, 0x166534);
      for (const [tx, tz] of [[-4.8, -3.6], [4.6, -3.4], [-4.8, 2.4], [4.8, 2.0], [0.2, -4.6]]) {
        b.box(tx, 7.7, tz, 0.35, 1.4, 0.35, 0x78350f);
        b.box(tx, 9.0, tz, 2.2, 0.55, 2.2, 0x22c55e);
      }
      // Iconic long hanging liana vines draping 25 meters down to the emerald water!
      for (const [vx, vz, len] of [
        [-2.8, -2.6, 5.8], [-1.4, -2.9, 6.1], [0.6, -2.9, 5.5],
        [2.4, -2.5, 6.0], [-3.2, 0.2, 5.4], [3.2, 0.5, 5.9],
      ]) {
        b.box(vx, 6.9 - len, vz, 0.18, len, 0.18, 0x22c55e);
      }
      // Two shimmering thin karst waterfalls & wooden swim platform
      b.box(-0.4, 0.8, -3.05, 0.32, 6.0, 0.22, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      b.box(1.9, 0.8, -3.05, 0.26, 6.0, 0.22, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      b.box(-2.6, 0.78, 2.0, 1.8, 0.35, 1.4, 0x92400e); // wooden platform
      return true;
    }

    case 'mx2hierveelagua': {
      // Rugged Oaxaca Sierra Madre canyon valley base
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x4d7c0f);
      // Steep terracotta-and-limestone mountain ledge
      b.box(0, 0.7, -2.0, 11.6, 3.2, 6.6, 0x9a3412);
      b.box(0, 3.9, -2.8, 10.4, 2.8, 5.0, 0xb45309);
      b.box(0, 6.7, -3.2, 9.2, 0.9, 4.4, 0xd6d3d1); // calcified clifftop plateau
      // Natural turquoise mineral infinity pools poised on the cliff edge!
      b.box(-2.0, 7.45, -2.5, 3.6, 0.35, 2.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.3 });
      b.box(2.2, 7.45, -2.8, 2.8, 0.35, 2.2, 0x2dd4bf, { emissive: 0x14b8a6, emissiveIntensity: 0.28 });
      // Two colossal petrified white travertine frozen waterfalls cascading down the cliff face!
      // Main left cascade drapery
      b.box(-2.2, 5.0, -0.4, 3.2, 2.4, 1.3, 0xf8fafc);
      b.box(-2.2, 2.8, 0.2, 3.8, 2.2, 1.5, 0xf1f5f9);
      b.box(-2.2, 0.7, 0.9, 4.4, 2.1, 1.7, 0xe2e8f0);
      // Ribbed mineral striations on left cascade
      for (const rx of [-3.3, -2.2, -1.1]) {
        b.box(rx, 1.2, 1.75, 0.42, 5.4, 0.3, 0xffffff);
      }
      // Second right petrified cascade ("Cascada Grande")
      b.box(2.7, 4.6, -0.5, 2.4, 2.6, 1.2, 0xfefce8);
      b.box(2.8, 2.3, 0.1, 2.9, 2.3, 1.4, 0xf5f5f4);
      b.box(2.9, 0.7, 0.7, 3.3, 1.6, 1.5, 0xe7e5e4);
      // Desert blue agaves & prickly pear accents along rim
      for (const [ax, az] of [[-4.2, -3.8], [4.2, -3.5], [0.2, -4.4]]) {
        b.box(ax, 7.6, az, 0.85, 0.85, 0.85, 0x0f766e);
      }
      return true;
    }

    case 'mx2casaazul': {
      // Coyoacán leafy cobblestone street & lush courtyard garden floor
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x78716c);
      b.box(0.8, 0.65, -0.4, 7.4, 0.22, 6.8, 0x15803d); // interior tropical patio garden
      // Iconic Frida Kahlo Cobalt Blue L-shaped courtyard mansion walls!
      const cobalt = 0x1d4ed8;
      const cobaltBright = 0x2563eb;
      const terracotta = 0xb91c1c;
      // Front street-facing cobalt wing
      b.box(-1.2, 0.65, 3.6, 9.6, 3.4, 2.2, cobalt);
      b.box(-1.2, 4.05, 3.6, 9.8, 0.4, 2.4, terracotta); // signature red parapet trim
      // Left studio wing (2 stories tall)
      b.box(-4.6, 0.65, -1.0, 2.8, 4.6, 7.6, cobaltBright);
      b.box(-4.6, 5.25, -1.0, 3.0, 0.4, 7.8, terracotta);
      // Green timber shuttered windows & red-framed doorways
      for (const wx of [-4.2, -1.8, 0.8, 2.8]) {
        b.box(wx, 1.6, 4.76, 0.9, 1.45, 0.16, 0x15803d);
        b.box(wx, 1.6, 4.82, 0.6, 1.1, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.25 });
      }
      // Large sunlit north-facing studio window on upstairs wing
      b.box(-3.16, 3.2, -1.2, 0.18, 1.6, 3.2, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      // Back garden wall in vivid cobalt
      b.box(1.2, 0.65, -4.4, 8.8, 2.4, 0.8, cobalt);
      // Diego Rivera's stepped volcanic-stone pre-Hispanic courtyard pyramid!
      b.box(1.8, 0.87, -1.6, 3.2, 0.7, 3.0, 0x44403c);
      b.box(1.8, 1.57, -1.6, 2.3, 0.65, 2.1, 0x57534e);
      b.box(1.8, 2.22, -1.6, 1.4, 0.55, 1.3, 0x78716c);
      b.box(1.8, 2.77, -1.6, 0.55, 0.65, 0.55, 0xd97706); // pre-Hispanic idol display
      // Tall green organ-pipe cacti & magenta bougainvillea
      for (const [cx, cz] of [[-1.6, -2.4], [4.2, 0.6], [4.4, -2.8]]) {
        b.box(cx, 0.87, cz, 0.38, 2.3, 0.38, 0x16a34a);
        b.box(cx + 0.32, 1.5, cz, 0.3, 1.1, 0.3, 0x22c55e);
      }
      b.box(-3.2, 4.2, 2.6, 1.3, 1.1, 0.8, 0xec4899); // bougainvillea cascade
      return true;
    }

    case 'mx2bacalar': {
      // Bacalar Lagoon of Seven Colors — 7 luminous distinct blue/turquoise water strata!
      const bands: [number, number, number][] = [
        [4.5, 2.2, 0x1e3a8a], // deep indigo cenote channel
        [2.6, 1.7, 0x1d4ed8], // royal cobalt
        [1.0, 1.6, 0x0284c7], // ocean cerulean
        [-0.5, 1.5, 0x06b6d4], // vivid turquoise
        [-1.9, 1.4, 0x22d3ee], // bright aqua
        [-3.2, 1.3, 0x67e8f9], // milky karst turquoise
        [-4.4, 1.3, 0xa5f3fc], // crystal white-sand shallow
      ];
      for (const [bz, bLen, col] of bands) {
        b.box(0, 0, bz, 13.0, 0.58, bLen, col, {
          emissive: col,
          emissiveIntensity: bz < 0 ? 0.14 : 0.06,
        });
      }
      // White limestone shoreline & lush mangrove bluff on left
      b.box(-4.8, 0.58, -1.8, 3.4, 0.9, 8.2, 0xfef3c7);
      b.box(-5.0, 1.48, -2.0, 2.8, 0.6, 6.8, 0x15803d);
      // 1733 coral-stone Fort San Felipe overlooking the lagoon
      b.box(-4.7, 2.08, -2.6, 2.4, 1.4, 2.4, 0xd6d3d1);
      b.box(-5.6, 2.08, -1.7, 0.9, 1.4, 0.9, 0xe7e5e4); // bastion corner
      b.box(-3.8, 2.08, -3.5, 0.9, 1.4, 0.9, 0xe7e5e4);
      // Iconic wooden Bacalar pier stretching across the turquoise bands with thatched palapa!
      b.box(0.4, 0.85, -1.2, 7.6, 0.22, 1.1, 0x92400e);
      for (let px = -2.4; px <= 3.6; px += 1.5) {
        b.box(px, 0.2, -1.2, 0.22, 0.7, 1.0, 0x78350f);
      }
      // Overwater palapa gazebo at end of pier
      b.box(3.8, 0.85, -1.2, 2.0, 0.25, 2.0, 0xb45309);
      b.box(3.1, 1.1, -1.9, 0.18, 1.5, 0.18, 0x78350f);
      b.box(4.5, 1.1, -1.9, 0.18, 1.5, 0.18, 0x78350f);
      b.box(3.1, 1.1, -0.5, 0.18, 1.5, 0.18, 0x78350f);
      b.box(4.5, 1.1, -0.5, 0.18, 1.5, 0.18, 0x78350f);
      b.box(3.8, 2.6, -1.2, 2.6, 0.55, 2.6, 0xd97706); // thatched roof
      b.box(3.8, 3.15, -1.2, 1.5, 0.45, 1.5, 0xf59e0b);
      // Living stromatolite reef mounds & tiny sailboat
      for (const [sx, sz] of [[-1.6, 2.8], [0.4, 3.4], [2.4, 2.5]]) {
        b.box(sx, 0.45, sz, 0.9, 0.35, 0.8, 0xa8a29e);
      }
      b.box(2.2, 0.6, 1.8, 0.65, 0.3, 1.5, 0xf8fafc);
      b.box(2.2, 0.9, 1.8, 0.1, 2.0, 1.0, 0xffffff);
      return true;
    }

    case 'mx2izamal': {
      // Ancient stepped Maya acropolis stone foundation supporting Izamal's Convent!
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xa8a29e);
      b.box(0, 0.7, -0.2, 11.2, 1.3, 9.6, 0x78716c);
      b.box(0, 2.0, -0.2, 10.4, 0.35, 8.8, 0x16a34a); // green central atrium quadrangle lawn
      // Broad ceremonial stone entry ramp in front
      b.box(0, 0.7, 4.9, 3.0, 1.3, 1.4, 0xd6d3d1);
      // Signature radiant marigold-yellow Convento de San Antonio de Padua & 75-arch colonnade!
      const izamalGold = 0xeab308;
      const izamalBright = 0xfacc15;
      // Back main church facade & twin arched bell gables
      b.box(0, 2.35, -3.2, 7.6, 3.2, 2.4, izamalGold);
      b.box(0, 5.55, -3.2, 7.8, 0.25, 2.5, 0xffffff); // crisp white cornice trim
      b.box(0, 2.4, -1.96, 1.5, 2.1, 0.18, 0xffffff); // white framed portal
      b.box(0, 2.4, -1.9, 1.1, 1.8, 0.14, 0x78350f);
      for (const bx of [-2.6, 2.6]) {
        b.box(bx, 5.8, -3.0, 1.7, 2.2, 1.2, izamalBright);
        b.box(bx, 6.4, -2.35, 0.75, 0.9, 0.2, 0x78350f); // bell arch opening
        b.box(bx, 8.0, -3.0, 1.1, 0.6, 0.9, 0xffffff);
        b.box(bx, 8.6, -3.0, 0.2, 0.7, 0.2, 0xfef08a);
      }
      // Left, right & front yellow colonnaded atrium arcades with white arch trim!
      for (const side of [-1, 1]) {
        b.box(side * 4.5, 2.35, 0.6, 1.2, 1.9, 6.6, izamalGold);
        b.box(side * 4.5, 4.25, 0.6, 1.32, 0.22, 6.7, 0xffffff);
        for (let az = -1.8; az <= 3.0; az += 1.2) {
          b.box(side * 3.88, 2.5, az, 0.16, 1.25, 0.65, 0x78350f);
        }
      }
      for (const fx of [-2.8, 2.8]) {
        b.box(fx, 2.35, 3.6, 3.2, 1.9, 1.1, izamalBright);
        b.box(fx, 4.25, 3.6, 3.3, 0.22, 1.2, 0xffffff);
      }
      return true;
    }

    case 'mx2taxco': {
      // Steep Sierra Madre emerald mountain amphitheater
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x166534);
      b.box(0, 0.7, -1.4, 12.2, 1.6, 8.8, 0x15803d);
      b.box(0, 2.3, -2.8, 11.2, 1.8, 6.0, 0x14532d);
      // Cascading tiers of Taxco whitewashed adobe houses & red terracotta roofs!
      const houses: [number, number, number, number][] = [
        [-4.2, 0.7, 3.2, 2.2], [-1.4, 0.7, 3.6, 2.0], [1.6, 0.7, 3.4, 2.3], [4.4, 0.7, 3.0, 2.1],
        [-4.4, 2.3, 0.6, 2.3], [4.4, 2.3, 0.8, 2.4], [-3.8, 4.1, -2.2, 2.2], [3.8, 4.1, -2.2, 2.2],
      ];
      for (const [hx, hy, hz, hw] of houses) {
        b.box(hx, hy, hz, hw, 1.6, 1.9, 0xf8fafc);
        b.box(hx, hy + 1.6, hz, hw + 0.25, 0.45, 2.15, 0xc2410c); // terracotta roof
        b.box(hx, hy + 0.55, hz + 0.98, 0.5, 0.7, 0.1, 0x78350f);
      }
      // Crown of Taxco: Santa Prisca Church in pink Churrigueresque stone & glazed Talavera dome!
      const cantera = 0xfda4af;
      const canteraDeep = 0xe11d48;
      b.box(0, 2.3, -1.0, 4.8, 4.2, 4.4, cantera);
      b.box(0, 2.7, 1.24, 1.6, 3.2, 0.24, 0xfecdd3); // exuberant carved Baroque retablo facade
      // Iconic vibrant blue-and-yellow glazed Talavera tile dome behind towers
      b.box(0, 6.5, -2.0, 2.8, 1.2, 2.8, 0x2563eb);
      b.box(0, 7.7, -2.0, 2.0, 0.85, 2.0, 0xfacc15);
      b.box(0, 8.55, -2.0, 0.8, 0.7, 0.8, 0xf8fafc);
      // Twin soaring pink Churrigueresque bell towers
      for (const tx of [-1.85, 1.85]) {
        b.box(tx, 6.5, 0.3, 1.3, 2.4, 1.3, cantera);
        b.box(tx, 8.9, 0.3, 1.0, 1.6, 1.0, 0xfecdd3);
        b.box(tx, 10.5, 0.3, 0.6, 1.0, 0.6, canteraDeep);
        b.box(tx, 11.5, 0.3, 0.18, 0.65, 0.18, 0xfacc15);
      }
      return true;
    }

    case 'mx2sumidero': {
      // Deep emerald Grijalva River slicing straight through the 1,000 m Chiapas gorge!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x047857);
      b.box(0, 0.5, 0, 3.8, 0.18, 11.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.22 });
      // Towering 1,000-meter sheer stratified limestone canyon walls on left & right
      for (const side of [-1, 1]) {
        b.box(side * 4.3, 0.6, 0, 4.4, 3.0, 11.2, 0x57534e);
        b.box(side * 4.4, 3.6, 0, 4.2, 2.8, 10.8, 0x78716c);
        b.box(side * 4.5, 6.4, 0, 4.0, 2.6, 10.4, 0xa8a29e);
        b.box(side * 4.6, 9.0, 0, 3.8, 1.6, 10.0, 0xd6d3d1);
        // Lush dense Chiapas rainforest canopy crowning both canyon rims
        b.box(side * 4.6, 10.6, 0, 4.0, 0.9, 10.2, 0x15803d);
        for (let tz = -3.8; tz <= 3.8; tz += 2.5) {
          b.box(side * 4.5, 11.5, tz, 1.8, 1.1, 1.8, 0x166534);
        }
      }
      // Iconic Árbol de Navidad ("Christmas Tree") tiered green mossy cliffside waterfall!
      b.box(2.15, 0.7, 1.2, 1.1, 1.8, 2.4, 0x15803d);
      b.box(2.2, 2.5, 1.2, 0.95, 1.8, 1.9, 0x16a34a);
      b.box(2.25, 4.3, 1.2, 0.8, 1.7, 1.4, 0x22c55e);
      b.box(2.3, 6.0, 1.2, 0.65, 1.5, 0.9, 0x4ade80);
      // Shimmering silver water ribbon feeding the mossy Christmas Tree
      b.box(1.9, 0.7, 1.2, 0.25, 8.6, 0.45, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      // Tiny white river expedition boat cruising deep inside the gorge
      b.box(-0.2, 0.68, 3.2, 0.55, 0.26, 1.6, 0xf8fafc);
      b.box(-0.2, 0.94, 3.0, 0.48, 0.16, 0.9, 0xef4444); // sun awning
      return true;
    }

    case 'mx2cholula': {
      // Puebla high valley floor
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      // Colossal grass-covered Great Pyramid of Cholula (Tlachihualtepetl) in foreground!
      b.box(-1.2, 0.65, 1.2, 9.4, 1.4, 7.6, 0x4d7c0f);
      b.box(-1.2, 2.05, 1.2, 7.4, 1.4, 5.8, 0x15803d);
      b.box(-1.2, 3.45, 1.2, 5.4, 1.3, 4.2, 0x16a34a);
      // Exposed ancient adobe/stone pyramid stairway & excavated terrace edge
      b.box(-1.2, 0.65, 4.7, 2.2, 3.8, 1.1, 0xd6d3d1);
      b.box(-4.6, 0.65, 2.6, 2.2, 1.5, 1.8, 0xa8a29e);
      // Bright Marigold-Yellow Sanctuary of Our Lady of Remedies crowning the pyramid!
      b.box(-1.2, 4.75, 1.1, 3.6, 2.0, 2.4, 0xfacc15);
      b.box(-1.2, 6.75, 1.1, 1.6, 1.0, 1.6, 0xea580c); // tiled dome
      b.box(-1.2, 7.75, 1.1, 0.6, 0.55, 0.6, 0xfef08a);
      for (const tx of [-2.6, 0.2]) {
        b.box(tx, 6.75, 1.8, 0.85, 1.7, 0.85, 0xeab308);
        b.box(tx, 8.45, 1.8, 0.45, 0.7, 0.45, 0xffffff);
      }
      // Towering snow-capped smoking Popocatépetl Volcano rising dramatically behind!
      b.box(3.2, 0.65, -3.2, 6.6, 2.2, 4.8, 0x57534e);
      b.box(3.2, 2.85, -3.3, 5.2, 2.4, 3.8, 0x44403c);
      b.box(3.2, 5.25, -3.4, 3.6, 2.2, 2.8, 0x94a3b8);
      b.box(3.2, 7.45, -3.4, 2.4, 1.7, 2.0, 0xf8fafc); // glacial snow cone
      b.box(3.2, 9.15, -3.4, 1.4, 0.9, 1.2, 0xffffff);
      // Soft volcanic steam plume drifting off Popocatépetl's crater
      b.box(3.6, 10.1, -3.4, 1.1, 0.85, 1.0, 0xe2e8f0, { opacity: 0.7 });
      b.box(4.5, 10.8, -3.4, 1.6, 0.75, 1.1, 0xf1f5f9, { opacity: 0.55 });
      return true;
    }

    case 'mx2islamujeres': {
      // Bright Caribbean white coral seabed beneath crystal translucent turquoise sea
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0xfef3c7);
      // MUSA Underwater Museum ("The Silent Evolution") coral-encrusted human sculptures on seabed!
      const statues: [number, number, number][] = [
        [0.6, 0.8, 0xcbd5e1], [2.1, 1.4, 0x94a3b8], [3.6, 0.6, 0xd6d3d1],
        [1.4, 2.8, 0xa8a29e], [3.1, 2.7, 0xcbd5e1], [2.2, -1.2, 0x94a3b8],
      ];
      for (const [sx, sz, scol] of statues) {
        b.box(sx, 0.45, sz, 0.65, 1.35, 0.55, scol); // torso & legs
        b.box(sx, 1.8, sz, 0.45, 0.45, 0.45, scol); // sculpted head
        // Vibrant living coral polyps blooming on statue shoulders
        b.box(sx + 0.3, 1.35, sz + 0.2, 0.32, 0.32, 0.32, 0xf43f5e);
        b.box(sx - 0.3, 0.8, sz - 0.15, 0.35, 0.4, 0.35, 0xf97316);
      }
      // Vibrant schooling reef fish & coral fans
      for (const [fx, fy, fz, fcol] of [
        [1.2, 2.1, 2.0, 0xfacc15], [3.4, 1.9, 1.8, 0x38bdf8], [2.6, 2.3, -0.4, 0xfb923c],
      ]) {
        b.box(fx, fy, fz, 0.38, 0.2, 0.14, fcol, { emissive: fcol, emissiveIntensity: 0.35 });
      }
      // Translucent crystal-turquoise Caribbean water volume enveloping the sculptures
      b.box(1.4, 0.45, 0.4, 9.8, 2.35, 10.6, 0x22d3ee, { opacity: 0.38 });
      // Playa Norte powdery white sandbar & leaning coconut palms on left side
      b.box(-4.4, 0.45, -0.8, 4.0, 2.55, 10.2, 0xfefce8);
      for (const [px, pz] of [[-4.8, -3.2], [-3.8, 1.4], [-5.2, 3.0]]) {
        b.box(px, 3.0, pz, 0.34, 2.2, 0.34, 0x92400e);
        b.box(px + 0.25, 5.0, pz, 0.3, 1.2, 0.3, 0x78350f);
        b.box(px + 0.4, 6.1, pz, 2.3, 0.35, 0.7, 0x16a34a);
        b.box(px + 0.4, 6.1, pz, 0.7, 0.35, 2.3, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇧🇷 BRAZIL (+13)
    // ==========================================
    case 'br2noronha': {
      // Crystal emerald-turquoise Baía dos Porcos Atlantic swells
      b.box(0, 0, 0, 13.0, 0.58, 11.8, 0x0284c7);
      b.box(0.4, 0.48, 0.8, 9.6, 0.2, 7.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.22 });
      // Golden basalt-framed tide pool beach & lush coastal bluff in left foreground
      b.box(-4.2, 0.58, 2.2, 4.2, 1.2, 6.4, 0xfde68a);
      b.box(-4.8, 1.78, 1.8, 3.0, 1.8, 5.2, 0x57534e);
      b.box(-4.8, 3.58, 1.8, 3.2, 0.65, 5.0, 0x15803d); // tropical cliff foliage
      // Iconic twin dark-basalt volcanic sea stacks of Morro Dois Irmãos!
      // Left sea stack (slightly taller & broader)
      b.box(0.8, 0.58, -1.6, 3.2, 0.35, 3.0, 0xe0f2fe); // white Atlantic surf ring
      b.box(0.8, 0.85, -1.6, 2.5, 2.4, 2.3, 0x44403c);
      b.box(0.8, 3.25, -1.6, 1.9, 2.4, 1.8, 0x57534e);
      b.box(0.8, 5.65, -1.6, 1.3, 1.7, 1.2, 0x78716c);
      b.box(0.8, 7.35, -1.6, 0.8, 0.65, 0.75, 0x3f6212); // scrubby green peak cap
      // Right sister sea stack rising side-by-side
      b.box(4.0, 0.58, -2.0, 2.9, 0.35, 2.7, 0xe0f2fe);
      b.box(4.0, 0.85, -2.0, 2.2, 2.1, 2.1, 0x44403c);
      b.box(4.0, 2.95, -2.0, 1.6, 2.2, 1.5, 0x57534e);
      b.box(4.0, 5.15, -2.0, 1.0, 1.4, 1.0, 0x78716c);
      b.box(4.0, 6.55, -2.0, 0.6, 0.55, 0.6, 0x4d7c0f);
      // Translucent emerald rock-pool rings along beach
      b.box(-1.6, 0.62, 3.6, 1.8, 0.3, 1.6, 0x44403c);
      b.box(-1.6, 0.72, 3.6, 1.2, 0.25, 1.0, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 0.35 });
      return true;
    }

    case 'br2pantanal': {
      // Sunlit braided Pantanal floodplain water channels
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0e7490);
      b.box(0.6, 0.48, 0.4, 10.6, 0.16, 5.2, 0x06b6d4);
      // Lush wetland grass islands & sunlit golden sandbank
      b.box(-3.6, 0.55, -2.6, 5.6, 0.65, 4.8, 0x65a30d);
      b.box(3.4, 0.55, 3.2, 5.4, 0.65, 4.4, 0x4d7c0f);
      b.box(2.8, 0.65, 1.4, 3.6, 0.35, 1.8, 0xfde68a); // sandy jaguar riverbank
      // Giant floating Victoria amazonica lily pads with pink lotus flowers!
      for (const [lx, lz] of [[-2.6, 2.6], [-1.0, 3.5], [0.4, 1.8], [-3.8, 1.2], [4.2, -1.6]]) {
        b.box(lx, 0.58, lz, 1.15, 0.14, 1.15, 0x16a34a);
        b.box(lx, 0.72, lz, 0.32, 0.22, 0.32, 0xf472b6);
      }
      // Tall slender Carandá palms & vibrant cobalt Hyacinth Macaw perch
      for (const [px, pz, h] of [[-4.4, -3.4, 4.2], [-2.2, -2.4, 4.8], [4.4, 3.6, 3.9]]) {
        b.box(px, 1.2, pz, 0.32, h, 0.32, 0x78350f);
        b.box(px, 1.2 + h, pz, 2.3, 0.32, 0.65, 0x15803d);
        b.box(px, 1.2 + h, pz, 0.65, 0.32, 2.3, 0x22c55e);
      }
      // Cobalt Hyacinth Macaw perched on palm crown
      b.box(-2.0, 6.3, -2.2, 0.45, 0.55, 0.35, 0x2563eb, { emissive: 0x3b82f6, emissiveIntensity: 0.35 });
      b.box(-2.0, 6.7, -2.0, 0.22, 0.18, 0.2, 0xfacc15); // yellow eye-ring/beak
      // Wooden Transpantaneira safari plank bridge crossing channel
      b.box(-0.6, 1.05, -0.4, 4.4, 0.24, 1.3, 0x92400e);
      for (const bx of [-2.4, -0.6, 1.2]) {
        b.box(bx, 0.4, -0.4, 0.22, 0.9, 1.2, 0x78350f);
      }
      // Golden spotted Pantanal jaguar prowling on the sunlit riverbank!
      b.box(2.6, 1.0, 1.4, 1.35, 0.6, 0.55, 0xf59e0b); // body
      b.box(1.85, 1.25, 1.4, 0.5, 0.45, 0.48, 0xd97706); // head
      b.box(3.35, 1.15, 1.4, 0.6, 0.18, 0.18, 0xb45309); // tail
      b.box(2.6, 1.35, 1.69, 0.25, 0.18, 0.08, 0x1e293b); // rosette spots
      return true;
    }

    case 'br2ouropreto': {
      // Rolling misty emerald hills of Minas Gerais & cobblestone incline
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d);
      b.box(0, 0.7, -1.2, 11.6, 1.6, 8.6, 0x166534);
      b.box(0, 2.3, -2.0, 9.6, 1.4, 6.4, 0x78716c); // stone churchyard plaza
      // Stepped colonial terracotta-roofed houses lining lower cobblestone hill
      for (const [hx, hz, col] of [[-4.2, 3.4, 0xfef3c7], [-1.6, 3.6, 0xf8fafc], [2.2, 3.4, 0xfde68a], [4.6, 2.8, 0xf8fafc]]) {
        b.box(hx, 0.7, hz, 2.1, 1.5, 1.8, col);
        b.box(hx, 2.2, hz, 2.3, 0.45, 2.0, 0xb91c1c);
      }
      // Aleijadinho's iconic Baroque Church of São Francisco de Assis!
      b.box(0, 3.7, -2.0, 4.6, 3.4, 4.4, 0xffffff);
      // Curved green-gray soapstone Baroque portal & sculpted medallion
      b.box(0, 3.85, 0.26, 1.5, 2.2, 0.24, 0x94a3b8);
      b.box(0, 4.0, 0.32, 0.9, 1.5, 0.18, 0x78350f);
      b.box(0, 6.2, 0.28, 1.2, 0.9, 0.22, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.35 }); // gilded medallion
      // Curved Baroque pediment gable & tiled nave roof
      b.box(0, 7.1, -2.0, 3.6, 0.9, 4.2, 0xc2410c);
      b.box(0, 7.1, 0.22, 2.6, 1.2, 0.3, 0xf8fafc);
      // Signature twin rounded cylindrical Mineiro Baroque bell towers!
      for (const tx of [-2.2, 2.2]) {
        b.box(tx, 3.7, -0.3, 1.5, 4.4, 1.5, 0xf8fafc);
        b.box(tx, 6.2, 0.48, 0.55, 0.95, 0.16, 0x475569); // bell arch
        b.box(tx, 8.1, -0.3, 1.3, 0.9, 1.3, 0x94a3b8); // soapstone dome cap
        b.box(tx, 9.0, -0.3, 0.65, 0.8, 0.65, 0x64748b);
        b.box(tx, 9.8, -0.3, 0.18, 0.65, 0.18, 0xfacc15); // golden cross
      }
      return true;
    }

    case 'br2lagoazul': {
      // Glowing electric-sapphire subterranean karst lake!
      b.box(0, 0, 0, 12.8, 0.65, 11.6, 0x1e3a8a);
      b.box(0.4, 0.55, 0.6, 8.6, 0.24, 7.4, 0x2563eb, { emissive: 0x3b82f6, emissiveIntensity: 0.5 });
      b.box(0.6, 0.65, 0.8, 5.4, 0.2, 4.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.6 });
      // Dramatic open-front cavernous limestone grotto arch & wooded Mato Grosso hillside
      b.box(0, 0.65, -4.4, 12.6, 6.6, 2.6, 0x44403c); // rear cavern wall
      b.box(-4.9, 0.65, -0.4, 2.8, 6.6, 9.8, 0x57534e); // left wall
      b.box(4.9, 0.65, -0.4, 2.8, 6.6, 9.8, 0x57534e); // right wall
      // Vaulted cave roof arch over back & sides (leaving skylight opening for sunbeam)
      b.box(0, 7.25, -3.2, 12.8, 1.3, 5.0, 0x78716c);
      b.box(-4.2, 7.25, 1.6, 4.4, 1.1, 5.6, 0x78716c);
      b.box(4.2, 7.25, 1.6, 4.4, 1.1, 5.6, 0x78716c);
      b.box(0, 8.55, -3.2, 12.2, 0.75, 4.6, 0x15803d); // jungle hillside atop grotto
      // Dramatic jagged limestone stalactites hanging from the cavern vault!
      for (const [sx, sz, sh] of [
        [-2.8, -1.6, 2.8], [-1.2, -2.0, 3.4], [0.8, -1.8, 2.6],
        [2.6, -1.5, 3.2], [-3.0, 1.4, 2.2], [3.0, 1.6, 2.5],
      ]) {
        b.box(sx, 7.25 - sh * 0.55, sz, 0.55, sh * 0.55, 0.55, 0xd6d3d1);
        b.box(sx, 7.25 - sh, sz, 0.28, sh * 0.45, 0.28, 0xe7e5e4);
      }
      // Translucent diagonal sunbeam igniting the sapphire underground lake!
      b.box(0.6, 0.9, 1.2, 1.6, 6.2, 1.6, 0xbae6fd, {
        emissive: 0x38bdf8,
        emissiveIntensity: 0.4,
        opacity: 0.28,
      });
      // Descending wooden/stone viewing steps hugging left cavern wall
      for (let i = 0; i < 5; i++) {
        b.box(-3.1, 4.6 - i * 0.8, -1.0 + i * 0.95, 1.1, 0.35, 0.9, 0xa8a29e);
      }
      return true;
    }

    case 'br2chapada': {
      // Verdant Bahia highland valley & ribbon canyon river
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d);
      b.box(2.6, 0.58, 2.8, 6.8, 0.2, 1.4, 0x0ea5e9);
      // Iconic Morro do Pai Inácio flat-topped red-ochre quartzite table mountain!
      b.box(-0.8, 0.7, 0.4, 7.6, 2.0, 6.4, 0x7c2d12);
      b.box(-0.8, 2.7, 0.4, 6.4, 2.2, 5.4, 0x9a3412);
      b.box(-0.8, 4.9, 0.4, 5.6, 2.2, 4.6, 0xc2410c); // sheer vertical quartzite cliff
      b.box(-0.8, 7.1, 0.4, 5.8, 0.65, 4.8, 0x4d7c0f); // unmistakable flat green mesa plateau!
      // Glowing scarlet bromeliads & lookout cairn atop the plateau
      for (const [bx, bz] of [[-2.4, 1.6], [0.8, 1.8], [-0.4, -0.8]]) {
        b.box(bx, 7.75, bz, 0.6, 0.45, 0.6, 0xef4444);
      }
      // Sister Three Brothers flat-topped mesas marching across background!
      b.box(4.0, 0.7, -3.2, 3.8, 2.8, 3.2, 0x7c2d12);
      b.box(4.0, 3.5, -3.2, 3.2, 1.8, 2.6, 0xb45309);
      b.box(4.0, 5.3, -3.2, 3.3, 0.45, 2.7, 0x3f6212);
      b.box(-4.2, 0.7, -3.8, 3.4, 2.4, 2.8, 0x78350f);
      b.box(-4.2, 3.1, -3.8, 2.8, 1.6, 2.2, 0x9a3412);
      b.box(-4.2, 4.7, -3.8, 2.9, 0.4, 2.3, 0x4d7c0f);
      return true;
    }

    case 'br2masp': {
      // Avenida Paulista urban tarmac, white crosswalk & open public MASP plaza!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x475569);
      b.box(0, 0.65, -0.8, 11.4, 0.35, 7.6, 0xcbd5e1); // elevated civic Vão Livre plaza
      b.box(0, 0.65, 4.4, 12.8, 0.14, 2.4, 0x1e293b); // Avenida Paulista roadway
      for (let cx = -4.2; cx <= 4.2; cx += 1.4) {
        b.box(cx, 0.79, 4.4, 0.75, 0.05, 1.6, 0xf8fafc); // zebra crosswalk stripes
      }
      // Four iconic bold crimson-red concrete portal pillars suspending MASP completely off the ground!
      const maspRed = 0xdc2626;
      const maspRedDeep = 0xb91c1c;
      for (const px of [-4.2, 4.2]) {
        for (const pz of [-2.6, 1.0]) {
          b.box(px, 1.0, pz, 0.95, 7.2, 0.95, maspRed);
        }
        // Heavy red connecting cross-beams
        b.box(px, 7.5, -0.8, 1.0, 0.9, 4.6, maspRedDeep);
      }
      // Twin massive 74-meter free-spanning longitudinal crimson roof girders!
      b.box(0, 7.5, -2.6, 9.6, 1.15, 0.9, maspRed);
      b.box(0, 7.5, 1.0, 9.6, 1.15, 0.9, maspRed);
      // Floating modernist concrete-and-glass museum gallery box suspended mid-air (y = 3.4 to 7.4)!
      b.box(0, 3.5, -0.8, 10.6, 0.55, 4.2, 0x94a3b8); // floating belly slab
      b.box(0, 4.05, -0.8, 10.2, 2.85, 3.8, 0x0f172a); // dark glass gallery interior
      b.box(0, 4.25, 1.14, 9.8, 2.35, 0.14, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35, opacity: 0.78 });
      b.box(0, 4.25, -2.74, 9.8, 2.35, 0.14, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.3, opacity: 0.78 });
      b.box(0, 6.9, -0.8, 10.6, 0.6, 4.2, 0xcbd5e1); // roof deck
      // Modernist trees & tiny art-fair kiosks beneath open Vão Livre plaza
      for (const kx of [-2.0, 0.2, 2.2]) {
        b.box(kx, 1.0, -0.8, 0.9, 0.7, 0.9, 0xf59e0b);
      }
      return true;
    }

    case 'br2jericoacoara': {
      // Crystal turquoise Lagoa do Paraíso & Atlantic coastal shallows
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4);
      b.box(1.8, 0.48, 2.2, 8.2, 0.16, 6.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.24 });
      // Sweeping golden Sunset Dune (Duna do Pôr do Sol) rising on back right
      b.box(3.0, 0.55, -3.2, 6.8, 1.5, 4.8, 0xfde68a);
      b.box(3.6, 2.05, -3.6, 5.2, 1.6, 3.6, 0xfcd34d);
      b.box(4.2, 3.65, -4.0, 3.4, 1.2, 2.4, 0xfbbf24);
      // Iconic wave-carved Pedra Furada coastal rock arch on left!
      b.box(-2.8, 0.55, -1.2, 6.2, 0.7, 3.8, 0xb45309); // rocky shore plinth
      b.box(-4.6, 1.25, -1.2, 1.8, 4.2, 2.2, 0xd97706); // left arch pier
      b.box(-1.0, 1.25, -1.2, 1.7, 4.2, 2.2, 0xc2410c); // right arch pier
      b.box(-2.8, 5.05, -1.2, 5.4, 1.4, 2.3, 0xea580c); // carved arch crown
      b.box(-2.8, 6.45, -1.2, 3.6, 0.65, 1.8, 0xf59e0b);
      // Glowing golden equatorial sun aligned right inside the Pedra Furada arch window!
      b.box(-2.8, 2.8, -1.2, 1.15, 1.15, 0.55, 0xfef08a, { emissive: 0xf97316, emissiveIntensity: 0.75 });
      // Signature Jericoacoara colorful hammocks slung over the turquoise lagoon!
      const hammocks: [number, number, number][] = [[1.4, 2.4, 0xef4444], [4.0, 2.8, 0xfacc15]];
      for (const [hx, hz, hcol] of hammocks) {
        b.box(hx - 1.1, 0.4, hz, 0.2, 2.0, 0.2, 0x78350f);
        b.box(hx + 1.1, 0.4, hz, 0.2, 2.0, 0.2, 0x78350f);
        b.box(hx, 1.25, hz, 2.0, 0.24, 0.65, hcol); // woven hammock fabric
        b.box(hx, 1.12, hz, 1.3, 0.2, 0.62, hcol); // dipped hammock curve
      }
      return true;
    }

    case 'br2paraty': {
      // Emerald Costa Verde bay & high-tide mirror-flooded cobblestone waterfront!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.48, 2.4, 12.6, 0.14, 5.6, 0x0ea5e9, { opacity: 0.85 });
      // Floodable colonial cobblestone street quay
      b.box(-1.2, 0.55, -0.6, 10.4, 0.45, 6.2, 0x94a3b8);
      // Lush emerald Serra da Bocaina rainforest mountain rising directly behind town
      b.box(0, 1.0, -4.6, 12.6, 4.2, 2.4, 0x15803d);
      b.box(-2.4, 5.2, -4.8, 6.2, 2.2, 1.8, 0x166534);
      // Iconic 1722 whitewashed Igreja de Santa Rita overlooking the bay
      b.box(-3.6, 1.0, -0.6, 3.0, 3.0, 3.2, 0xffffff);
      b.box(-3.6, 4.0, -0.6, 2.8, 0.9, 3.0, 0xc2410c);
      b.box(-3.6, 4.0, 1.02, 2.2, 1.2, 0.25, 0xf8fafc); // Baroque curved gable
      b.box(-2.4, 4.0, 0.4, 1.0, 2.2, 1.0, 0xf8fafc); // bell tower
      b.box(-2.4, 6.2, 0.4, 0.7, 0.7, 0.7, 0x3b82f6);
      // Row of whitewashed Portuguese colonial mansions with bright cobalt, red & yellow shutters!
      const trims = [0x2563eb, 0xdc2626, 0xeab308];
      for (let i = 0; i < 3; i++) {
        const hx = -0.2 + i * 2.15;
        b.box(hx, 1.0, -1.0, 2.0, 2.3, 2.6, 0xf8fafc);
        b.box(hx, 3.3, -1.0, 2.15, 0.55, 2.8, 0xb91c1c);
        b.box(hx - 0.45, 1.5, 0.34, 0.5, 1.2, 0.14, trims[i]);
        b.box(hx + 0.45, 1.5, 0.34, 0.5, 1.2, 0.14, trims[i]);
      }
      // Colorful wooden Paraty tourist schooner anchored in the turquoise bay
      b.box(2.2, 0.6, 3.6, 2.8, 0.55, 1.1, 0x1d4ed8);
      b.box(2.2, 1.15, 3.6, 2.4, 0.25, 0.95, 0xfef08a);
      b.box(2.0, 1.4, 3.6, 0.1, 2.2, 0.1, 0x78350f);
      b.box(2.0, 2.3, 3.6, 1.5, 0.9, 0.08, 0xef4444); // colorful canopy/sail
      return true;
    }

    case 'br2florianopolis': {
      // Deep Atlantic channel between mainland bluff and Santa Catarina Island!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      // Left mainland rocky headland
      b.box(-5.2, 0.55, 0, 2.6, 2.2, 10.6, 0x15803d);
      // Right Santa Catarina Island with golden wind-sculpted Joaquina sand dunes!
      b.box(5.0, 0.55, 0, 3.0, 1.6, 10.8, 0xfde68a);
      b.box(5.3, 2.15, -2.4, 2.2, 1.3, 4.4, 0xfcd34d); // coastal sand dunes
      b.box(5.2, 2.15, 2.6, 2.2, 1.1, 4.2, 0x16a34a);
      // Iconic 1926 steel-blue Hercílio Luz Eyebar-Chain Suspension Bridge!
      const steelBlue = 0x93c5fd;
      const steelDark = 0x3b82f6;
      b.box(0, 2.6, 0, 12.6, 0.55, 1.7, 0x475569); // bridge truss deck
      b.box(0, 3.15, 0, 12.6, 0.18, 1.75, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Twin 75m pale steel-blue lattice suspension towers
      for (const tx of [-2.8, 2.8]) {
        b.box(tx, 0.55, -0.85, 0.52, 7.6, 0.52, steelBlue);
        b.box(tx, 0.55, 0.85, 0.52, 7.6, 0.52, steelBlue);
        b.box(tx, 4.8, 0, 0.45, 0.35, 1.8, steelDark);
        b.box(tx, 6.4, 0, 0.45, 0.35, 1.8, steelDark);
        b.box(tx, 7.85, 0, 0.55, 0.42, 2.0, steelBlue);
      }
      // Signature stepped steel eyebar-chain suspension curves & vertical hangers!
      for (let i = -3; i <= 3; i++) {
        const bx = i * 0.85;
        const archY = 4.0 + Math.abs(i) * 0.85 + (Math.abs(i) === 3 ? 1.0 : 0);
        b.box(bx, archY, -0.85, 0.88, 0.28, 0.2, steelDark);
        b.box(bx, archY, 0.85, 0.88, 0.28, 0.2, steelDark);
        b.box(bx, 3.15, -0.85, 0.1, archY - 3.15, 0.1, steelBlue);
        b.box(bx, 3.15, 0.85, 0.1, archY - 3.15, 0.1, steelBlue);
      }
      // Side anchor eyebar spans descending to mainland & island abutments
      for (const side of [-1, 1]) {
        b.box(side * 4.0, 5.6, -0.85, 1.4, 0.26, 0.2, steelDark);
        b.box(side * 4.0, 5.6, 0.85, 1.4, 0.26, 0.2, steelDark);
        b.box(side * 5.0, 4.0, -0.85, 1.2, 0.26, 0.2, steelDark);
        b.box(side * 5.0, 4.0, 0.85, 1.2, 0.26, 0.2, steelDark);
      }
      return true;
    }

    case 'br2jalapao': {
      // Sun-drenched golden-savanna Cerrado & glowing burnt-orange Jalapão dunes in background
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x65a30d);
      b.box(1.8, 0.7, -3.6, 8.8, 1.6, 3.8, 0xea580c); // Jalapão burnt-orange dunes
      b.box(2.4, 2.3, -4.0, 6.4, 1.5, 2.8, 0xf97316);
      b.box(3.0, 3.8, -4.2, 4.0, 1.1, 1.9, 0xfb923c);
      // Luminous circular emerald-turquoise Fervedouro artesian spring basin!
      b.box(-0.6, 0.7, 1.0, 6.2, 0.35, 5.8, 0x059669);
      b.box(-0.6, 0.85, 1.0, 5.0, 0.25, 4.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.38 });
      b.box(-0.6, 0.94, 1.0, 3.2, 0.22, 3.0, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 0.45 });
      // Swirling pure-white pressurized buoyant quartz sand boil in center!
      b.box(-0.6, 1.02, 1.0, 1.4, 0.18, 1.3, 0xfefce8, { emissive: 0xa7f3d0, emissiveIntensity: 0.4 });
      // Dense ring of towering Buriti palms & broad wild-banana fronds encircling the spring!
      const palms: [number, number, number][] = [
        [-4.2, 0.4, 4.0], [-3.6, -2.0, 4.6], [-1.0, -2.2, 4.2],
        [2.6, -0.4, 3.8], [-3.8, 3.2, 3.5],
      ];
      for (const [px, pz, ph] of palms) {
        b.box(px, 0.7, pz, 0.34, ph, 0.34, 0x78350f);
        b.box(px, 0.7 + ph, pz, 2.2, 0.35, 0.75, 0x15803d);
        b.box(px, 0.7 + ph, pz, 0.75, 0.35, 2.2, 0x22c55e);
      }
      // Rustic wooden boardwalk entry deck on front edge
      b.box(1.4, 0.85, 4.2, 2.4, 0.25, 1.6, 0x92400e);
      return true;
    }

    case 'br2curitiba': {
      // Symmetrical French geometric Botanical Garden parterre & walkways
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, 2.6, 10.6, 0.16, 5.2, 0xe7e5e4); // gravel promenade
      // Vibrant red, gold & pink geometric floral carpet ribbons
      for (const fx of [-3.4, 3.4]) {
        b.box(fx, 0.72, 2.8, 3.0, 0.24, 3.8, 0x16a34a);
        b.box(fx, 0.96, 2.8, 2.2, 0.22, 2.6, 0xef4444);
        b.box(fx, 1.18, 2.8, 1.2, 0.18, 1.4, 0xfacc15);
      }
      // Sparkling central water fountain along the axis
      b.box(0, 0.75, 3.4, 1.8, 0.4, 1.8, 0xd6d3d1);
      b.box(0, 0.9, 3.4, 1.3, 0.3, 1.3, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 1.2, 3.4, 0.28, 1.1, 0.28, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      // Iconic Art Nouveau Triple-Vaulted White Iron & Glass Botanical Conservatory!
      b.box(0, 0.65, -2.4, 9.6, 0.5, 4.8, 0xd6d3d1); // masonry podium
      // Translucent sunlit crystal glass vaults (tall central dome + two flanking wings)
      b.box(0, 1.15, -2.4, 3.4, 3.4, 3.8, 0xe0f2fe, { opacity: 0.55, emissive: 0x38bdf8, emissiveIntensity: 0.18 });
      b.box(0, 4.55, -2.4, 2.6, 1.3, 3.2, 0xbae6fd, { opacity: 0.58 });
      b.box(0, 5.85, -2.4, 1.6, 0.85, 2.2, 0xe0f2fe, { opacity: 0.62 });
      for (const wx of [-3.1, 3.1]) {
        b.box(wx, 1.15, -2.4, 2.8, 2.4, 3.2, 0xe0f2fe, { opacity: 0.55, emissive: 0x38bdf8, emissiveIntensity: 0.15 });
        b.box(wx, 3.55, -2.4, 2.0, 0.9, 2.5, 0xbae6fd, { opacity: 0.58 });
      }
      // Crisp white Art Nouveau iron structural ribs framing the glasshouse!
      for (const rx of [-4.4, -1.7, 1.7, 4.4]) {
        b.box(rx, 1.15, -0.5, 0.22, 3.6, 0.22, 0xffffff);
        b.box(rx, 1.15, -4.3, 0.22, 3.6, 0.22, 0xffffff);
      }
      b.box(0, 6.7, -2.4, 1.9, 0.22, 2.4, 0xffffff); // ornate crest finial
      // Lush green Atlantic rainforest palms visible INSIDE the glasshouse!
      for (const px of [-2.8, 0, 2.8]) {
        b.box(px, 1.15, -2.4, 0.35, 1.8, 0.35, 0x78350f);
        b.box(px, 2.9, -2.4, 1.5, 1.1, 1.5, 0x16a34a);
      }
      return true;
    }

    case 'br2alterdochao': {
      // Clear emerald-turquoise freshwater Tapajós River & calm inner lagoon
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0891b2);
      b.box(0.4, 0.48, 0.6, 11.4, 0.16, 8.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.2 });
      // Iconic curved powdery white Ilha do Amor Amazon sandbar peninsula!
      b.box(-0.6, 0.55, 2.0, 8.4, 0.38, 2.2, 0xfefce8);
      b.box(2.4, 0.55, 0.6, 4.2, 0.38, 2.0, 0xfef3c7);
      b.box(3.8, 0.55, -0.8, 2.4, 0.38, 2.0, 0xfefce8);
      // Four charming rustic thatched straw beach palapas lining the white sandbar!
      for (const [px, pz] of [[-3.0, 2.0], [-0.4, 2.0], [2.2, 1.2], [3.8, -0.4]]) {
        b.box(px, 0.93, pz, 0.16, 1.15, 0.16, 0x78350f);
        b.box(px, 2.08, pz, 1.45, 0.4, 1.45, 0xd97706);
        b.box(px, 2.48, pz, 0.75, 0.32, 0.75, 0xf59e0b);
      }
      // Lush emerald conical Amazon rainforest bluff of Serra da Piraoca behind the river!
      b.box(-2.8, 0.55, -3.4, 6.8, 1.8, 4.0, 0x166534);
      b.box(-2.8, 2.35, -3.6, 5.2, 1.8, 3.0, 0x15803d);
      b.box(-2.8, 4.15, -3.8, 3.2, 1.5, 2.0, 0x16a34a);
      b.box(-2.8, 5.65, -3.8, 1.5, 0.9, 1.2, 0x22c55e);
      // Colorful wooden Amazon river canoes moored along the white sand
      b.box(-1.6, 0.62, 3.7, 1.7, 0.25, 0.5, 0xef4444);
      b.box(1.0, 0.62, 3.9, 1.6, 0.25, 0.5, 0x3b82f6);
      return true;
    }

    case 'br2gramado': {
      // Deep emerald-teal mirror of Lago Negro & Serra Gaúcha alpine shoreline
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      b.box(1.4, 0.45, 1.4, 8.6, 0.22, 7.6, 0x0f766e, { emissive: 0x115e59, emissiveIntensity: 0.22 });
      // Charming steep-gabled Bavarian half-timbered Gramado alpine chalet on left bank!
      b.box(-3.4, 0.55, -1.8, 4.2, 2.6, 3.6, 0xfefce8);
      // Dark Bavarian half-timber framing & warm glowing chalet windows
      b.box(-3.4, 1.8, 0.04, 4.3, 0.22, 0.12, 0x451a03);
      for (const tx of [-5.2, -3.4, -1.6]) {
        b.box(tx, 0.55, 0.04, 0.22, 2.6, 0.12, 0x451a03);
      }
      for (const wx of [-4.3, -2.5]) {
        b.box(wx, 1.0, 0.06, 0.7, 0.75, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        b.box(wx, 2.15, 0.06, 0.7, 0.65, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Steep pitched alpine red-brown roof & stone chimney
      b.box(-3.4, 3.15, -1.8, 4.8, 0.9, 4.2, 0x9a3412);
      b.box(-3.4, 4.05, -1.8, 3.4, 0.9, 3.4, 0x7c2d12);
      b.box(-3.4, 4.95, -1.8, 1.8, 0.85, 2.6, 0x7c2d12);
      b.box(-2.0, 4.5, -2.4, 0.6, 1.5, 0.6, 0x78716c);
      // Tall dark-green German Black Forest pine trees encircling Lago Negro
      for (const [px, pz, h] of [[-4.8, 2.4, 3.6], [1.4, -3.8, 4.0], [4.4, -3.2, 4.4], [5.2, -0.4, 3.8]]) {
        b.box(px, 0.55, pz, 0.35, 1.0, 0.35, 0x451a03);
        b.box(px, 1.4, pz, 1.7, h * 0.45, 1.7, 0x14532d);
        b.box(px, 1.4 + h * 0.4, pz, 1.2, h * 0.38, 1.2, 0x166534);
        b.box(px, 1.4 + h * 0.75, pz, 0.65, h * 0.3, 0.65, 0x15803d);
      }
      // Signature blooming blue & violet Gramado hydrangea bushes along the lakefront!
      for (const [hx, hz, hcol] of [[-2.4, 2.6, 0x60a5fa], [-1.2, 4.4, 0x818cf8], [4.6, 2.8, 0x3b82f6], [2.4, -2.6, 0x6366f1]]) {
        b.box(hx, 0.55, hz, 1.15, 0.75, 1.15, hcol);
      }
      // Two adorable floating white Lago Negro swan pedal boats!
      for (const [sx, sz] of [[1.0, 1.8], [3.2, 0.4]]) {
        b.box(sx, 0.65, sz, 0.7, 0.35, 1.15, 0xffffff);
        b.box(sx, 1.0, sz + 0.4, 0.24, 0.65, 0.24, 0xffffff); // swan neck
        b.box(sx, 1.55, sz + 0.55, 0.22, 0.18, 0.25, 0xf97316); // orange beak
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
