import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 12 Batch 2 — Mauritania (+8), Chad (+8), Niger (+8), Côte d’Ivoire (+8) = 32 models
export function buildDeepStep12SaharaWestAfVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇲🇷 MAURITANIA (+8)
    // ==========================================
    case 'mr12oualata': {
      // Oualata Painted Caravan Ksar — hillside crimson clay mansions & chalk-white doorway frescoes
      const sand = 0xe5be83;
      const crimson = 0x991b1b;
      const terracotta = 0xb91c1c;
      const clayLight = 0xd97706;
      const chalk = 0xf8fafc;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, sand);
      // Terraced sandstone hillside rising toward the back
      b.box(0, 0.55, -2.4, 10.6, 1.35, 5.2, 0xc28a52);
      b.box(0, 1.9, -3.4, 9.2, 1.2, 3.2, 0xb0753f);
      // Lower foreground courtyard residence in vivid Oualata crimson clay
      b.box(-2.4, 0.55, 1.8, 4.4, 2.7, 3.4, crimson);
      b.box(2.5, 0.55, 2.0, 4.0, 2.4, 3.0, terracotta);
      // Connecting arched alleyway bridge
      b.box(0.1, 2.05, 1.9, 1.5, 0.85, 1.8, crimson);
      // ICONIC chalk-white geometric doorway fresco reliefs painted by Oualata women!
      b.box(-2.4, 0.7, 3.55, 1.45, 1.85, 0.16, 0x291509);
      b.box(-2.4, 2.62, 3.56, 2.2, 0.32, 0.16, chalk);
      b.box(-3.28, 1.62, 3.56, 0.28, 1.85, 0.16, chalk);
      b.box(-1.52, 1.62, 3.56, 0.28, 1.85, 0.16, chalk);
      for (const fx of [-3.6, -2.4, -1.2]) {
        b.box(fx, 2.95, 3.56, 0.35, 0.28, 0.16, chalk);
      }
      // Second doorway fresco on right courtyard wall
      b.box(2.5, 0.7, 3.55, 1.25, 1.65, 0.16, 0x291509);
      b.box(2.5, 2.42, 3.56, 1.95, 0.28, 0.16, chalk);
      b.box(1.65, 1.55, 3.56, 0.24, 1.65, 0.16, chalk);
      b.box(3.35, 1.55, 3.56, 0.24, 1.65, 0.16, chalk);
      // Upper hillside ksar mansions & square watch-minaret
      b.box(-1.8, 3.1, -2.8, 4.6, 2.8, 3.0, terracotta);
      b.box(2.6, 3.1, -2.6, 3.6, 2.3, 2.6, crimson);
      b.box(-3.2, 5.9, -3.1, 1.8, 2.5, 1.8, clayLight);
      b.box(-3.2, 8.4, -3.1, 1.2, 0.85, 1.2, crimson);
      // White fresco roof parapet horns
      for (const px of [-3.9, -2.2, -0.4, 1.4, 3.2, 4.2]) {
        b.box(px, 5.9, -1.35, 0.42, 0.55, 0.42, chalk);
      }
      // Warm interior lantern glow & oasis date palm
      b.box(-1.8, 4.0, -1.25, 0.7, 0.85, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(4.8, 0.55, 3.6, 0.32, 2.6, 0.32, 0x78350f);
      b.box(4.8, 3.15, 3.6, 1.75, 0.48, 1.75, 0x15803d);
      b.box(4.8, 3.63, 3.6, 1.0, 0.36, 1.0, 0x22c55e);
      return true;
    }

    case 'mr12tichitt': {
      // Tichitt Dry-Stone Ksar & Dhar Tichitt Sandstone Escarpment
      const sand = 0xe7c68e;
      const cliffRed = 0x9a4a2a;
      const cliffOchre = 0xb86e3c;
      const greenShale = 0x4b5e4a;
      const slateStone = 0x6b7280;
      const ochreStone = 0xb48a54;
      b.box(0, 0, 0, 12.2, 0.55, 11.2, sand);
      // Towering banded Dhar Tichitt sandstone escarpment behind the oasis
      b.box(0, 0.55, -3.7, 11.8, 3.4, 3.2, cliffRed);
      b.box(-1.2, 3.95, -4.0, 9.2, 2.6, 2.5, cliffOchre);
      b.box(0.6, 6.55, -4.2, 6.8, 1.8, 2.0, cliffRed);
      b.box(1.2, 8.35, -4.3, 4.2, 0.9, 1.5, 0xd49b6a);
      // Clustered green-and-ochre mortarless stacked-shale ksar houses
      b.box(-3.2, 0.55, 0.6, 3.6, 2.4, 3.0, greenShale);
      b.box(0.4, 0.55, 0.2, 3.4, 2.7, 3.2, ochreStone);
      b.box(3.6, 0.55, 0.9, 3.0, 2.1, 2.6, slateStone);
      b.box(-2.8, 2.95, -0.2, 2.6, 1.3, 2.2, ochreStone);
      b.box(3.4, 2.65, 0.6, 2.1, 1.15, 1.8, greenShale);
      // Iconic Tichitt dry-stone square minaret with triangular decorative niches
      b.box(-0.5, 0.55, 0.4, 2.2, 5.4, 2.2, greenShale);
      b.box(-0.5, 5.95, 0.4, 1.7, 2.1, 1.7, ochreStone);
      b.box(-0.5, 8.05, 0.4, 1.15, 0.95, 1.15, slateStone);
      // Corner rooftop stone pinnacles on minaret
      for (const [dx, dz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) {
        b.box(-0.5 + dx, 9.0, 0.4 + dz, 0.26, 0.48, 0.26, 0xe7e5e4);
      }
      // Decorative triangular/stepped stone wall niches across facade
      for (const nx of [-3.8, -2.6, 0.8, 2.2, 3.8]) {
        b.box(nx, 1.8, 2.18, 0.42, 0.48, 0.14, 0x1c1917);
      }
      b.box(-0.5, 3.6, 1.55, 0.48, 0.55, 0.14, 0x1c1917);
      b.box(-0.5, 5.0, 1.55, 0.42, 0.48, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Date-palm ribbon & wadi spring in front of the ksar
      b.box(0, 0.52, 3.7, 8.4, 0.14, 1.6, 0x166534);
      for (const px of [-3.6, -1.2, 1.4, 3.8]) {
        b.box(px, 0.66, 3.8, 0.28, 2.2, 0.28, 0x78350f);
        b.box(px, 2.86, 3.8, 1.5, 0.42, 1.5, 0x15803d);
      }
      return true;
    }

    case 'mr12saudimosque': {
      // Saudi Mosque of Nouakchott — warm sandstone portico, golden ribbed dome & twin lofty minarets
      const plaza = 0xd6cfc2;
      const sandstone = 0xe7c89b;
      const paleStone = 0xf5e6cc;
      const gold = 0xf59e0b;
      const deepGold = 0xb45309;
      b.box(0, 0, 0, 12.2, 0.55, 11.2, plaza);
      b.box(0, 0.55, 0.5, 10.6, 0.28, 9.2, paleStone);
      // Main sandstone prayer hall
      b.box(0, 0.83, -1.2, 8.2, 3.4, 5.2, sandstone);
      b.box(0, 4.23, -1.2, 8.6, 0.36, 5.6, paleStone);
      // Graceful front triple-arched entrance portico
      b.box(0, 0.83, 2.1, 6.2, 2.8, 1.6, paleStone);
      for (const ax of [-2.0, 0, 2.0]) {
        b.box(ax, 1.05, 2.92, 1.15, 2.05, 0.16, 0x1e293b);
        b.box(ax, 3.2, 2.92, 0.85, 0.38, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // Luminous ribbed golden central dome
      b.box(0, 4.59, -1.2, 4.0, 0.85, 4.0, paleStone);
      b.box(0, 5.44, -1.2, 3.4, 1.1, 3.4, gold, { emissive: 0xd97706, emissiveIntensity: 0.3 });
      b.box(0, 6.54, -1.2, 2.3, 0.85, 2.3, deepGold);
      b.box(0, 7.39, -1.2, 1.1, 0.52, 1.1, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(0, 7.91, -1.2, 0.22, 1.0, 0.22, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.75 });
      // Twin slender 45 m Hijazi-Mauritanian minarets
      for (const mx of [-4.4, 4.4]) {
        b.box(mx, 0.83, -3.1, 1.65, 4.5, 1.65, sandstone);
        b.box(mx, 5.33, -3.1, 1.95, 0.34, 1.95, deepGold);
        b.box(mx, 5.67, -3.1, 1.25, 3.3, 1.25, paleStone);
        b.box(mx, 8.97, -3.1, 1.55, 0.3, 1.55, deepGold);
        b.box(mx, 9.27, -3.1, 0.92, 1.6, 0.92, sandstone);
        b.box(mx, 10.87, -3.1, 0.76, 0.72, 0.76, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
        b.box(mx, 11.59, -3.1, 0.2, 0.95, 0.2, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.8 });
      }
      // Decorative desert palms & courtyard lamps
      for (const px of [-4.8, 4.8]) {
        b.box(px, 0.55, 4.1, 0.28, 2.3, 0.28, 0x78350f);
        b.box(px, 2.85, 4.1, 1.5, 0.42, 1.5, 0x15803d);
      }
      b.box(0, 0.83, 4.1, 2.0, 0.35, 2.0, 0x0284c7, { opacity: 0.85 });
      return true;
    }

    case 'mr12capblanc': {
      // Cap Blanc Peninsula & Ras Nouadhibou Lighthouse + Atlantic Cliff & Shipwreck Hull
      const ocean = 0x0369a1;
      const shallows = 0x0ea5e9;
      const chalkCliff = 0xf1f5f9;
      const limestone = 0xd6d3d1;
      const beaconRed = 0xdc2626;
      const rust = 0x9a3412;
      b.box(0, 0, 0, 12.2, 0.45, 11.0, ocean);
      b.box(2.2, 0.42, 2.0, 6.8, 0.14, 6.0, shallows, { opacity: 0.82 });
      // White foaming Atlantic surf around headland
      b.box(-0.6, 0.46, 0.8, 4.8, 0.14, 5.2, 0xf8fafc, { opacity: 0.88 });
      // Jutting Cap Blanc chalk-white limestone sea cliff
      b.box(-2.4, 0.45, -1.6, 5.8, 2.4, 6.4, limestone);
      b.box(-2.6, 2.85, -1.8, 5.0, 1.8, 5.4, chalkCliff);
      b.box(-2.8, 4.65, -2.0, 4.0, 0.65, 4.2, 0xe7e5e4);
      // Iconic Red-and-White Banded Ras Nouadhibou Lighthouse
      b.box(-2.8, 5.3, -2.0, 1.7, 1.3, 1.7, chalkCliff);
      b.box(-2.8, 6.6, -2.0, 1.55, 1.15, 1.55, beaconRed);
      b.box(-2.8, 7.75, -2.0, 1.4, 1.15, 1.4, chalkCliff);
      b.box(-2.8, 8.9, -2.0, 1.25, 1.1, 1.25, beaconRed);
      b.box(-2.8, 10.0, -2.0, 1.55, 0.28, 1.55, 0x1e293b);
      b.box(-2.8, 10.28, -2.0, 1.0, 0.95, 1.0, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.0 });
      b.box(-2.8, 11.23, -2.0, 1.15, 0.55, 1.15, beaconRed);
      // Keeper's whitewashed coastal station beside lighthouse
      b.box(-0.9, 5.3, -2.6, 1.9, 1.25, 1.7, chalkCliff);
      b.box(-0.9, 6.55, -2.6, 2.05, 0.22, 1.85, 0x991b1b);
      // Dramatic weathered trawler shipwreck hull resting on Baie du Lévrier sandbar!
      b.box(3.1, 0.48, 2.4, 4.2, 0.25, 2.0, 0xe5c08b);
      b.box(3.0, 0.73, 2.3, 3.4, 0.95, 1.25, rust);
      b.box(4.4, 0.95, 2.3, 0.95, 0.85, 1.0, 0x7c2d12); // Tilted bow prow
      b.box(2.2, 1.68, 2.3, 1.25, 1.0, 0.95, 0xd6d3d1); // Weathered ship wheelhouse
      b.box(2.6, 2.68, 2.3, 0.22, 1.25, 0.22, 0x44403c); // Mast
      // Rare Mediterranean monk seals resting on flat coastal ledge
      b.box(-0.2, 0.65, 2.6, 1.7, 0.4, 1.4, limestone);
      b.box(-0.4, 1.05, 2.5, 0.65, 0.26, 0.32, 0x57534e);
      b.box(0.25, 1.05, 2.75, 0.58, 0.24, 0.28, 0x78716c);
      return true;
    }

    case 'mr12matmata': {
      // Guelta de Matmata — red Tagant sandstone gorge, emerald pool & relict desert crocodiles
      const canyonRed = 0x9a3412;
      const sandstone = 0xc26938;
      const darkRock = 0x7c2d12;
      const pool = 0x0d9488;
      const deepPool = 0x115e59;
      const croc = 0x365314;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, 0xd9a86c);
      // Shaded emerald desert guelta water basin winding down the gorge
      b.box(0, 0.52, 0.8, 4.4, 0.16, 8.6, deepPool);
      b.box(0, 0.64, 1.4, 3.4, 0.12, 7.2, pool, { emissive: 0x0d9488, emissiveIntensity: 0.28, opacity: 0.88 });
      // Steep left & right sculpted red sandstone canyon walls
      b.box(-4.2, 0.55, -0.6, 3.6, 4.8, 9.2, canyonRed);
      b.box(-4.5, 5.35, -1.2, 3.0, 2.6, 7.6, sandstone);
      b.box(-4.8, 7.95, -1.8, 2.2, 1.3, 5.4, darkRock);
      b.box(4.2, 0.55, -0.4, 3.6, 4.4, 9.0, sandstone);
      b.box(4.5, 4.95, -1.0, 3.0, 2.5, 7.2, canyonRed);
      b.box(4.8, 7.45, -1.6, 2.1, 1.25, 5.0, darkRock);
      // Dramatic rear canyon headwall & overhanging boulder shelf
      b.box(0, 0.55, -4.2, 6.2, 5.6, 2.4, darkRock);
      b.box(0, 6.15, -4.4, 5.2, 1.8, 2.0, canyonRed);
      b.box(-1.6, 3.6, -2.5, 2.8, 1.1, 2.2, sandstone); // Overhanging cavern rock ledge
      // Warm sunlit rock ledges along water edge
      b.box(-1.9, 0.55, 2.2, 1.6, 0.55, 2.6, 0xd97706);
      b.box(1.9, 0.55, 0.6, 1.7, 0.5, 2.8, 0xd97706);
      // Relict West African desert crocodiles basking on Matmata ledges!
      b.box(-1.7, 1.1, 2.1, 0.45, 0.25, 1.55, croc);
      b.box(-1.7, 1.18, 2.95, 0.34, 0.2, 0.55, 0x4d7c0f);
      b.box(1.75, 1.05, 0.6, 0.48, 0.26, 1.65, croc);
      b.box(1.75, 1.14, 1.52, 0.34, 0.2, 0.55, 0x4d7c0f);
      // Rim & canyon date palms
      for (const [px, py, pz] of [[-4.0, 7.95, 1.2], [4.0, 7.45, 1.4], [-2.0, 1.1, 4.2], [2.2, 0.55, 4.0]]) {
        b.box(px, py, pz, 0.28, 2.1, 0.28, 0x78350f);
        b.box(px, py + 2.1, pz, 1.45, 0.42, 1.45, 0x15803d);
      }
      return true;
    }

    case 'mr12kumbisaleh': {
      // Kumbi Saleh Ruins — Ancient Ghana (Wagadu) Empire schist-stone city & hypostyle Great Mosque
      const tellSand = 0xd9a86c;
      const ochreEarth = 0xb47b47;
      const schist = 0x64748b;
      const darkSchist = 0x475569;
      const yellowPlaster = 0xeab308;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, tellSand);
      // Elevated archaeological tell mound
      b.box(0, 0.55, -0.4, 10.4, 0.85, 8.8, ochreEarth);
      // Excavated Hypostyle Great Mosque colonnade on the left (regular rows of stone piers!)
      b.box(-2.6, 1.4, 0.2, 4.6, 0.4, 5.8, 0xc2935b);
      for (const px of [-4.2, -3.1, -2.0, -0.9]) {
        for (const pz of [-1.8, -0.4, 1.0, 2.4]) {
          const h = ((px + pz) % 2 === 0) ? 2.1 : 1.55;
          b.box(px, 1.8, pz, 0.48, h, 0.48, schist);
        }
      }
      // Surviving mihrab wall of Kumbi Saleh Great Mosque
      b.box(-2.6, 1.8, -2.5, 4.2, 2.9, 0.55, darkSchist);
      b.box(-2.6, 2.0, -2.2, 0.95, 1.8, 0.22, 0x1e293b);
      // Excavated double-story merchant house ruins with surviving pointed stone archways on the right
      b.box(2.7, 1.4, -0.8, 4.2, 3.2, 3.8, schist);
      b.box(2.7, 1.6, -0.6, 3.1, 3.1, 2.7, ochreEarth); // Open roofless interior
      // Standing yellow-plastered merchant walls & pointed caravan arches
      b.box(0.8, 1.4, -0.8, 0.55, 3.8, 3.8, darkSchist);
      b.box(4.6, 1.4, -0.8, 0.55, 3.5, 3.8, schist);
      b.box(2.7, 1.4, -2.5, 4.2, 4.1, 0.55, darkSchist);
      b.box(2.7, 3.6, 0.95, 3.8, 0.75, 0.52, yellowPlaster); // Iconic yellow plaster lintel band
      // Lower standing stone arch columns framing the caravan avenue
      b.box(1.5, 1.4, 2.5, 0.65, 2.8, 0.65, schist);
      b.box(3.8, 1.4, 2.5, 0.65, 2.5, 0.65, darkSchist);
      b.box(2.65, 3.65, 2.5, 2.9, 0.55, 0.58, schist);
      // Sahelian umbrella acacia & fallen stone blocks
      b.box(-4.6, 1.4, 3.8, 0.3, 1.9, 0.3, 0x78350f);
      b.box(-4.6, 3.3, 3.8, 2.2, 0.42, 1.6, 0x4d7c0f);
      b.box(4.5, 1.4, 3.5, 0.9, 0.45, 0.7, darkSchist);
      return true;
    }

    case 'mr12amogjar': {
      // Amogjar Pass & Fort Saganne — steep Adrar red-rock cliff switchback crowned by mud fortress
      const desert = 0xd99b66;
      const redCliff = 0x9a3412;
      const darkCliff = 0x7c2d12;
      const fortMud = 0xd4a373;
      const fortDark = 0xb07d4f;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, desert);
      // Steep stepped red Adrar canyon escarpment
      b.box(0, 0.55, -1.6, 11.2, 2.2, 6.8, redCliff);
      b.box(-0.6, 2.75, -2.1, 9.4, 2.0, 5.4, darkCliff);
      b.box(-0.2, 4.75, -2.4, 7.6, 1.4, 4.4, redCliff);
      // Winding switchback mountain pass road climbing the front cliff face
      b.box(-2.4, 0.65, 3.0, 6.4, 0.3, 1.3, 0xe7c68e);
      b.box(2.4, 1.85, 2.2, 4.4, 0.35, 1.1, 0xe7c68e);
      b.box(-1.2, 3.35, 1.1, 5.2, 0.35, 1.0, 0xe7c68e);
      // Iconic crenellated Fort Saganne mud-brick citadel crowning the plateau
      b.box(-0.2, 6.15, -2.4, 6.2, 2.4, 3.6, fortMud);
      // Four stout corner bastion watchtowers
      for (const [fx, fz] of [[-3.1, -0.7], [2.7, -0.7], [-3.1, -4.1], [2.7, -4.1]]) {
        b.box(fx, 6.15, fz, 1.35, 3.4, 1.35, fortDark);
        b.box(fx, 9.55, fz, 1.5, 0.35, 1.5, fortMud);
      }
      // Fortress crenellations & arched desert entrance gateway
      for (let cx = -2.2; cx <= 1.8; cx += 0.95) {
        b.box(cx, 8.55, -0.7, 0.45, 0.42, 0.42, fortDark);
      }
      b.box(-0.2, 6.35, -0.55, 1.3, 1.65, 0.2, 0x291509);
      // Central watch-flagpole & fluttering crimson-gold desert pennant
      b.box(-0.2, 8.55, -2.4, 0.2, 2.4, 0.2, 0xe2e8f0);
      b.box(0.55, 10.35, -2.4, 1.3, 0.55, 0.14, 0xdc2626);
      // Agrour prehistoric rock-art shelter boulder at lower canyon edge
      b.box(4.0, 0.55, 3.6, 2.2, 1.5, 1.8, darkCliff);
      b.box(4.0, 1.15, 4.55, 1.1, 0.55, 0.12, 0xfef3c7);
      return true;
    }

    case 'mr12diawling': {
      // Diawling National Park & Senegal Delta — tidal blue channels, mangroves, bird hide & flamingos
      const deepWater = 0x0284c7;
      const shallowWater = 0x38bdf8;
      const sandbar = 0xe5c08b;
      const mangrove = 0x15803d;
      const darkGreen = 0x166534;
      const flamingo = 0xf472b6;
      b.box(0, 0, 0, 12.2, 0.48, 11.0, deepWater);
      // Shimmering turquoise tidal lagoon flats
      b.box(0, 0.46, 0.4, 11.4, 0.12, 9.6, shallowWater, { opacity: 0.82 });
      // Braided golden coastal dune bars bordering the estuary
      b.box(-3.5, 0.48, -3.2, 5.4, 1.35, 3.8, sandbar);
      b.box(-4.0, 1.83, -3.6, 3.8, 1.15, 2.6, 0xfde68a);
      b.box(-4.2, 2.98, -3.9, 2.2, 0.75, 1.6, sandbar);
      b.box(3.8, 0.48, 2.8, 4.6, 1.05, 3.2, sandbar);
      b.box(4.2, 1.53, 3.2, 3.0, 0.85, 2.1, 0xfde68a);
      // Central emerald mangrove islands rising from tidal channels
      b.box(0.4, 0.48, -0.8, 4.4, 0.75, 3.6, 0x92400e);
      b.box(3.8, 0.48, -2.6, 2.8, 0.65, 2.6, 0x92400e);
      for (const [mx, mz, h] of [[-0.6, -1.2, 1.75], [0.8, -0.4, 2.15], [1.8, -1.4, 1.65], [-0.2, 0.2, 1.55], [3.6, -2.8, 1.95]]) {
        b.box(mx, 1.15, mz, 0.34, h * 0.5, 0.34, 0x78350f);
        b.box(mx, 1.15 + h * 0.5, mz, 1.7, h * 0.65, 1.7, mx > 0 ? mangrove : darkGreen);
      }
      // Stilted timber Diawling ranger bird-watching hide
      b.box(-3.2, 0.55, 2.0, 2.6, 0.3, 2.2, 0x92400e);
      for (const [sx, sz] of [[-4.2, 1.2], [-2.2, 1.2], [-4.2, 2.8], [-2.2, 2.8]]) {
        b.box(sx, 0.48, sz, 0.24, 1.6, 0.24, 0x78350f);
      }
      b.box(-3.2, 2.05, 2.0, 2.4, 1.5, 2.0, 0xb45309);
      b.box(-3.2, 2.75, 3.04, 1.8, 0.45, 0.14, 0x0f172a); // Panoramic viewing slit
      b.box(-3.2, 3.55, 2.0, 2.8, 0.42, 2.4, 0xd97706); // Thatched observation roof
      // Flocks of rose-pink flamingos & white pelicans wading across the estuary
      for (const [fx, fz] of [[0.6, 2.4], [1.3, 2.9], [0.1, 3.4], [2.4, 1.2], [-1.4, -2.8], [2.2, -3.5]]) {
        b.box(fx, 0.58, fz, 0.14, 0.65, 0.14, 0xf9a8d4);
        b.box(fx, 1.23, fz, 0.45, 0.34, 0.32, flamingo, { emissive: 0xec4899, emissiveIntensity: 0.25 });
      }
      // Great white pelicans gliding on the water
      for (const [px, pz] of [[-0.8, 2.8], [3.0, -0.4]]) {
        b.box(px, 0.6, pz, 0.55, 0.32, 0.4, 0xf8fafc);
        b.box(px + 0.3, 0.72, pz, 0.28, 0.18, 0.18, 0xf59e0b);
      }
      return true;
    }

    // ==========================================
    // 🇹🇩 CHAD (+8)
    // ==========================================
    case 'td12placenation': {
      // Place de la Nation & Independence Monument of N'Djamena
      const plaza = 0xd6d3d1;
      const ivory = 0xf8fafc;
      const cream = 0xfef3c7;
      const gold = 0xf59e0b;
      b.box(0, 0, 0, 12.2, 0.55, 11.2, plaza);
      // Elevated ceremonial esplanade steps
      b.box(0, 0.55, -0.6, 10.0, 0.42, 7.6, cream);
      b.box(0, 0.97, -1.2, 8.4, 0.38, 5.4, ivory);
      // Soaring Twin Triumphal Monument Piers framing the central ceremonial archway
      b.box(-2.5, 1.35, -1.6, 1.9, 6.2, 2.1, ivory);
      b.box(2.5, 1.35, -1.6, 1.9, 6.2, 2.1, ivory);
      // Golden decorative relief vertical ribs on the piers
      b.box(-2.5, 1.8, -0.5, 0.75, 5.1, 0.18, gold, { emissive: 0xd97706, emissiveIntensity: 0.3 });
      b.box(2.5, 1.8, -0.5, 0.75, 5.1, 0.18, gold, { emissive: 0xd97706, emissiveIntensity: 0.3 });
      // Sweeping curved Jubilee Triumphal Arch entablature & golden sunburst crest
      b.box(0, 6.9, -1.6, 7.6, 1.4, 2.3, ivory);
      b.box(0, 8.3, -1.6, 8.2, 0.55, 2.6, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      b.box(0, 8.85, -1.6, 5.2, 0.85, 1.9, cream);
      b.box(0, 9.7, -1.6, 2.2, 1.1, 1.2, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(0, 10.8, -1.6, 0.35, 1.2, 0.35, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.85 });
      // Tiered turquoise ceremonial fountain in the foreground plaza
      b.box(0, 0.55, 3.2, 3.8, 0.45, 3.2, ivory);
      b.box(0, 1.0, 3.2, 3.1, 0.16, 2.5, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.4, opacity: 0.88 });
      b.box(0, 1.1, 3.2, 0.75, 1.1, 0.75, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5, opacity: 0.85 });
      // Chad National Tricolor Flagpoles (Blue, Gold, Crimson) flanking the esplanade!
      const flags: [number, number][] = [[-4.6, 0x1d4ed8], [-3.8, 0xfacc15], [-3.0, 0xdc2626], [3.0, 0x1d4ed8], [3.8, 0xfacc15], [4.6, 0xdc2626]];
      for (const [fx, col] of flags) {
        b.box(fx, 0.55, 3.2, 0.16, 3.8, 0.16, 0xe2e8f0);
        b.box(fx + 0.35, 3.55, 3.2, 0.65, 0.65, 0.12, col);
      }
      return true;
    }

    case 'td12hadjerhamis': {
      // Rocher de Hadjer el Hamis (Elephant Rock) — jagged dark rhyolite spires above Lake Chad plain
      const plain = 0xd9a86c;
      const marsh = 0x15803d;
      const rhyolite = 0x3f3f46;
      const violetRock = 0x4c1d95;
      const darkCrag = 0x27272a;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, plain);
      // Shimmering Lake Chad seasonal marsh rim on one corner
      b.box(3.4, 0.52, 3.1, 5.0, 0.14, 4.2, 0x0284c7, { opacity: 0.82 });
      b.box(1.8, 0.55, 2.2, 2.6, 0.25, 2.8, marsh);
      // Colossal arched volcanic Elephant Rock main monolith massif!
      b.box(-0.6, 0.55, -0.8, 6.8, 2.6, 5.2, rhyolite);
      b.box(-1.2, 3.15, -1.0, 5.2, 2.8, 4.0, darkCrag);
      b.box(-1.8, 5.95, -1.2, 3.2, 2.9, 2.8, violetRock);
      b.box(-2.0, 8.85, -1.3, 1.8, 2.2, 1.8, darkCrag);
      b.box(-2.1, 11.05, -1.3, 0.9, 1.15, 0.9, rhyolite);
      // Secondary twin spire (Elephant's head & trunk ridge)
      b.box(1.9, 3.15, -0.5, 2.5, 3.8, 2.6, rhyolite);
      b.box(2.2, 6.95, -0.5, 1.5, 2.3, 1.6, violetRock);
      b.box(3.1, 0.55, -1.8, 2.0, 3.2, 2.2, darkCrag);
      // Small Kotoko-Sao clay huts & acacia at the foot of the sacred monoliths
      for (const [hx, hz] of [[-4.4, 2.8], [-3.0, 3.6], [-1.8, 3.1]]) {
        b.box(hx, 0.55, hz, 1.1, 0.95, 1.1, 0xb47b47);
        b.box(hx, 1.5, hz, 1.25, 0.55, 1.25, 0xd97706);
      }
      b.box(-4.6, 0.55, -3.2, 0.3, 1.9, 0.3, 0x78350f);
      b.box(-4.6, 2.45, -3.2, 2.0, 0.45, 1.6, 0x4d7c0f);
      return true;
    }

    case 'td12natron': {
      // Trou au Natron Volcanic Salt Caldera — dark Tibesti rim encircling snow-white salt floor & black cinder cones
      const basalt = 0x292524;
      const darkTuff = 0x44403c;
      const rustRim = 0x7c2d12;
      const snowSalt = 0xf8fafc;
      const iceSalt = 0xe0f2fe;
      b.box(0, 0, 0, 12.2, 0.65, 11.2, basalt);
      // Dazzling snow-white evaporated natron salt caldera floor
      b.box(0, 0.65, 0, 8.2, 0.25, 7.6, snowSalt, { emissive: 0xe0f2fe, emissiveIntensity: 0.25 });
      b.box(0.4, 0.88, 0.3, 5.8, 0.14, 5.4, iceSalt);
      // Steep volcanic caldera crater rim walls enclosing all four sides
      b.box(0, 0.65, -4.5, 11.8, 4.4, 2.2, darkTuff);
      b.box(-4.9, 0.65, 0, 2.4, 3.9, 9.2, basalt);
      b.box(4.9, 0.65, 0, 2.4, 4.2, 9.2, rustRim);
      b.box(0, 0.65, 4.6, 11.8, 2.3, 1.8, darkTuff); // Lower front rim for dramatic crater view!
      // Upper jagged Tibesti volcanic summit crests along back & side rims
      b.box(-3.2, 5.05, -4.7, 3.8, 1.8, 1.8, rustRim);
      b.box(2.8, 5.05, -4.6, 4.2, 2.3, 1.9, basalt);
      b.box(5.0, 4.85, -1.6, 1.9, 1.6, 3.6, darkTuff);
      // THREE dramatic jet-black basalt cinder cones rising straight through the white salt sea!
      b.box(-1.2, 0.9, -0.8, 2.2, 1.2, 2.2, basalt);
      b.box(-1.2, 2.1, -0.8, 1.35, 1.05, 1.35, 0x1c1917);
      b.box(-1.2, 3.15, -0.8, 0.65, 0.45, 0.65, rustRim);
      b.box(1.9, 0.9, 0.6, 1.7, 0.95, 1.7, 0x1c1917);
      b.box(1.9, 1.85, 0.6, 0.95, 0.8, 0.95, basalt);
      b.box(0.5, 0.9, -2.0, 1.3, 0.75, 1.3, darkTuff);
      // Steaming luminous turquoise thermal mineral vent on salt crust
      b.box(-1.8, 0.92, 1.8, 1.4, 0.16, 1.3, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 });
      b.box(-1.8, 1.45, 1.8, 0.85, 0.9, 0.85, 0xf8fafc, { opacity: 0.55 });
      return true;
    }

    case 'td12bichagara': {
      // Bichagara Labyrinth & Ennedi Hoodoos — wind-carved sandstone spires, mushroom hoodoos & window arch
      const sand = 0xe7b97c;
      const ochre = 0xd97706;
      const roseRock = 0xb45309;
      const deepRust = 0x9a3412;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, sand);
      // Sweeping golden Ennedi sand drifts
      b.box(-3.6, 0.55, 3.2, 4.4, 0.55, 2.8, 0xfde68a);
      b.box(3.8, 0.55, -3.0, 4.2, 0.65, 2.8, 0xf5c26b);
      // Tallest sculpted cathedral sandstone hoodoo pillar (left-center)
      b.box(-2.4, 0.55, -1.0, 2.6, 2.4, 2.6, deepRust);
      b.box(-2.4, 2.95, -1.0, 1.65, 3.2, 1.65, roseRock);
      b.box(-2.4, 6.15, -1.0, 2.8, 1.5, 2.6, ochre); // Dramatic top-heavy mushroom capstone!
      b.box(-2.4, 7.65, -1.0, 1.9, 0.85, 1.8, roseRock);
      // Slender twin labyrinth chimney spires (back center)
      b.box(0.5, 0.55, -2.5, 2.0, 5.2, 1.9, roseRock);
      b.box(0.5, 5.75, -2.5, 1.2, 3.4, 1.2, deepRust);
      b.box(0.5, 9.15, -2.5, 0.8, 1.1, 0.8, ochre);
      b.box(-0.7, 0.55, -3.1, 1.5, 6.4, 1.5, ochre);
      // Sculpted natural sandstone window arch on the right
      b.box(2.0, 0.55, 0.6, 1.4, 4.2, 1.6, deepRust);
      b.box(4.5, 0.55, 0.6, 1.4, 3.9, 1.6, roseRock);
      b.box(3.25, 4.1, 0.6, 4.2, 1.15, 1.6, ochre);
      b.box(3.25, 5.25, 0.6, 2.8, 0.8, 1.3, deepRust);
      // Second balanced mushroom hoodoo in foreground left
      b.box(-4.2, 0.55, 1.4, 1.3, 2.2, 1.3, roseRock);
      b.box(-4.2, 2.75, 1.4, 2.1, 0.95, 2.1, ochre);
      // Shaded rock-art panel glowing warmly under the window pillar
      b.box(2.0, 1.6, 1.44, 0.9, 0.85, 0.12, 0xfef3c7);
      b.box(2.0, 1.65, 1.52, 0.5, 0.35, 0.08, 0xb91c1c);
      return true;
    }

    case 'td12ouara': {
      // Ruins of Ouara (Wadai Sultanate Capital) — 17th-c red-brick palace, circular bastions & ruined minaret
      const ground = 0xd6b07c;
      const brick = 0x9a3412;
      const darkBrick = 0x7c2d12;
      const weathered = 0xb45309;
      const granite = 0xa8a29e;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, ground);
      // Pale eastern Chadian granite hills framing the rear of the valley
      b.box(-4.2, 0.55, -3.9, 3.6, 3.1, 2.6, granite);
      b.box(4.0, 0.55, -3.8, 3.8, 3.6, 2.6, 0x78716c);
      // Circular defensive Wadai perimeter fortress rampart & corner bastions
      b.box(0, 0.55, -2.5, 8.2, 2.2, 0.65, darkBrick);
      b.box(-4.0, 0.55, 0.4, 0.65, 2.0, 6.0, brick);
      b.box(4.0, 0.55, 0.4, 0.65, 1.9, 6.0, brick);
      b.box(-2.4, 0.55, 3.4, 3.2, 1.8, 0.65, weathered);
      b.box(2.4, 0.55, 3.4, 3.2, 1.7, 0.65, weathered);
      // Circular brick bastion turrets
      for (const [bx, bz] of [[-4.0, 3.4], [4.0, 3.4], [-4.0, -2.5]]) {
        b.box(bx, 0.55, bz, 1.5, 2.9, 1.5, darkBrick);
      }
      // 17th-century Fired-Red-Brick Sultan's Palace facade & arched audience loggia
      b.box(-0.6, 0.55, -0.4, 5.4, 3.4, 3.2, brick);
      b.box(-0.6, 3.95, -0.4, 4.8, 0.7, 2.6, weathered);
      // Recessed royal brick arches
      for (const ax of [-2.0, -0.6, 0.8]) {
        b.box(ax, 1.0, 1.25, 0.85, 1.8, 0.18, 0x291509);
      }
      // Iconic weathered square-to-tapered brick minaret of Ouara Royal Mosque!
      b.box(3.4, 0.55, -2.2, 1.85, 4.2, 1.85, darkBrick);
      b.box(3.4, 4.75, -2.2, 1.35, 2.4, 1.35, brick);
      b.box(3.4, 7.15, -2.2, 0.9, 1.15, 0.9, weathered);
      // Courtyard acacia & crumbling brick ruins
      b.box(-1.6, 0.55, 2.0, 0.28, 1.75, 0.28, 0x78350f);
      b.box(-1.6, 2.3, 2.0, 1.7, 0.42, 1.4, 0x4d7c0f);
      return true;
    }

    case 'td12guera': {
      // Guéra Granite Massif & Mount Guéra — pink-granite inselberg peaks & Hadjerai terraced village
      const savanna = 0x4d7c0f;
      const millet = 0x65a30d;
      const pinkGranite = 0xc08474;
      const roseStone = 0xa86b5c;
      const grayGranite = 0x78716c;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, savanna);
      b.box(0, 0.55, 2.2, 11.2, 0.22, 5.2, millet);
      // Massive sheer central Mount Guéra pink-granite inselberg dome!
      b.box(-1.2, 0.55, -1.6, 6.2, 3.2, 5.0, grayGranite);
      b.box(-1.4, 3.75, -1.8, 4.8, 3.1, 3.8, pinkGranite);
      b.box(-1.6, 6.85, -2.0, 3.2, 2.6, 2.6, roseStone);
      b.box(-1.6, 9.45, -2.0, 1.8, 1.35, 1.6, pinkGranite);
      // Flanking granite boulder peak on the right
      b.box(3.4, 0.55, -2.2, 3.6, 2.8, 3.6, roseStone);
      b.box(3.6, 3.35, -2.4, 2.5, 2.5, 2.5, pinkGranite);
      b.box(3.7, 5.85, -2.5, 1.4, 1.5, 1.4, grayGranite);
      // Cascading seasonal mountain stream down the granite saddle
      b.box(1.3, 0.65, -0.4, 0.65, 3.6, 1.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35, opacity: 0.85 });
      b.box(1.3, 0.68, 2.4, 0.95, 0.14, 4.2, 0x0ea5e9, { opacity: 0.85 });
      // Hadjerai round stone-terrace thatched mountain huts nestled along the lower saddle
      b.box(2.4, 0.77, 1.6, 3.8, 0.55, 2.8, grayGranite);
      for (const [hx, hz] of [[1.4, 1.4], [3.2, 1.2], [2.4, 2.5], [-3.2, 2.8]]) {
        const by = hx > 0 ? 1.32 : 0.77;
        b.box(hx, by, hz, 1.05, 0.95, 1.05, 0xd6b07c);
        b.box(hx, by + 0.95, hz, 1.25, 0.45, 1.25, 0xca8a04);
        b.box(hx, by + 1.4, hz, 0.65, 0.38, 0.65, 0xa16207);
      }
      return true;
    }

    case 'td12fayalargeau': {
      // Faya-Largeau Palm Oasis & Borkou Red Barchan Dunes
      const duneGold = 0xe5a95e;
      const duneRed = 0xd97706;
      const mud = 0xd4a373;
      const whitewash = 0xf5f5f4;
      const palmGreen = 0x15803d;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, duneGold);
      // Sweeping crescent Saharan barchan dune ridge curving behind the oasis
      b.box(0.8, 0.55, -3.5, 9.6, 1.6, 3.2, duneRed);
      b.box(1.6, 2.15, -3.8, 7.2, 1.5, 2.4, duneGold);
      b.box(2.4, 3.65, -4.0, 4.6, 1.25, 1.6, 0xfde68a);
      b.box(4.6, 0.55, -0.8, 2.6, 1.3, 4.4, duneRed); // Curved barchan horn
      // Glistening artesian oasis spring pool
      b.box(1.2, 0.54, 0.6, 3.6, 0.16, 2.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35, opacity: 0.88 });
      // Dense Faya-Largeau emerald date-palm grove surrounding the spring
      for (const [px, pz, h] of [[-0.4, -1.2, 2.6], [1.4, -1.3, 3.0], [3.0, -0.4, 2.7], [3.2, 1.8, 2.4], [0.8, 2.7, 2.5], [2.4, 3.2, 2.2]]) {
        b.box(px, 0.55, pz, 0.28, h, 0.28, 0x78350f);
        b.box(px, 0.55 + h, pz, 1.55, 0.45, 1.55, palmGreen);
        b.box(px, 1.0 + h, pz, 0.9, 0.35, 0.9, 0x22c55e);
      }
      // Sun-baked Borkou desert market mud arcades & flat-roofed town houses
      b.box(-3.2, 0.55, 1.4, 4.2, 2.4, 4.4, mud);
      b.box(-3.2, 2.95, 1.4, 4.4, 0.35, 4.6, whitewash);
      b.box(-3.8, 3.3, 0.4, 2.2, 1.4, 2.2, whitewash);
      // Shaded arched colonnade openings facing the oasis square
      for (const az of [0.0, 1.4, 2.8]) {
        b.box(-1.05, 0.85, az, 0.18, 1.55, 0.92, 0x291509);
      }
      // Bright Berber/Toubou market fabric awnings
      b.box(-0.7, 2.15, 0.7, 0.75, 0.18, 1.2, 0xdc2626);
      b.box(-0.7, 2.15, 2.2, 0.75, 0.18, 1.2, 0x2563eb);
      return true;
    }

    case 'td12gauthiot': {
      // Gauthiot Falls & Mayo-Kebbi Gorge — multi-tiered dark basalt cascades & misty plunge pool
      const gorge = 0x166534;
      const basalt = 0x3f3f46;
      const darkCliff = 0x292524;
      const water = 0x0284c7;
      const foam = 0xe0f2fe;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, gorge);
      // Deep swirling turquoise plunge pool & downstream gorge river
      b.box(0, 0.52, 2.2, 6.2, 0.18, 5.8, water);
      b.box(0, 0.66, 2.5, 4.8, 0.12, 4.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35, opacity: 0.88 });
      // Multi-tiered dark basalt cataract cliff shelves
      b.box(0, 0.55, -3.6, 11.4, 5.6, 3.4, darkCliff);
      b.box(-3.8, 0.55, -0.6, 3.8, 4.5, 4.8, basalt);
      b.box(3.8, 0.55, -0.6, 3.8, 4.3, 4.8, basalt);
      // Intermediate stepped basalt ledges for the triple-stage waterfall
      b.box(0, 0.55, -1.6, 4.4, 3.2, 1.4, basalt);
      b.box(0, 0.55, -0.5, 4.2, 1.6, 1.1, darkCliff);
      // Upper river channel feeding the falls
      b.box(0, 6.1, -3.6, 4.2, 0.22, 3.4, 0x0ea5e9, { opacity: 0.9 });
      // Luminous cascading white-water waterfall curtains plunging down all three tiers!
      b.box(0, 3.6, -1.9, 3.4, 2.65, 0.45, foam, { emissive: 0xbae6fd, emissiveIntensity: 0.5, opacity: 0.92 });
      b.box(0, 2.0, -0.9, 3.6, 1.75, 0.48, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.9 });
      b.box(0, 0.65, 0.05, 3.8, 1.5, 0.52, foam, { emissive: 0xe0f2fe, emissiveIntensity: 0.6, opacity: 0.92 });
      // Translucent rising mist plume at the foot of the cataract
      b.box(0, 0.85, 0.85, 4.4, 0.85, 1.2, 0xf8fafc, { opacity: 0.6 });
      // Lush savanna canopy trees crowning the basalt canyon rims
      for (const [tx, ty, tz] of [[-4.4, 6.15, -3.4], [4.4, 6.15, -3.4], [-4.2, 5.05, 0.4], [4.2, 4.85, 0.4]]) {
        b.box(tx, ty, tz, 0.34, 1.3, 0.34, 0x78350f);
        b.box(tx, ty + 1.3, tz, 2.1, 0.95, 2.1, 0x15803d);
      }
      return true;
    }

    // ==========================================
    // 🇳🇪 NIGER (+8)
    // ==========================================
    case 'ne12museum': {
      // Boubou Hama National Museum & Dinosaur Pavilion — Hausa gallery + towering Jobaria fossil skeleton!
      const park = 0x3f6212;
      const path = 0xe7c68e;
      const ivory = 0xf8fafc;
      const ochre = 0xd97706;
      const indigo = 0x1e3a8a;
      const fossil = 0xfef3c7;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, park);
      b.box(0, 0.55, 0.6, 10.6, 0.24, 8.8, path);
      // Left: Iconic Neo-Hausa Museum Gallery Pavilion with geometric indigo & ochre reliefs
      b.box(-2.8, 0.79, -1.0, 4.8, 3.2, 4.4, ivory);
      b.box(-2.8, 3.99, -1.0, 5.1, 0.4, 4.7, ochre);
      // Horned Sahelian roof pinnacles
      for (const [px, pz] of [[-5.1, 1.1], [-2.8, 1.1], [-0.5, 1.1], [-5.1, -3.1], [-0.5, -3.1]]) {
        b.box(px, 4.39, pz, 0.45, 0.95, 0.45, ochre);
      }
      // Geometric indigo Hausa facade portal
      b.box(-2.8, 1.1, 1.24, 1.8, 2.2, 0.18, indigo);
      b.box(-2.8, 1.1, 1.32, 1.1, 1.65, 0.14, 0x1e293b);
      b.box(-2.8, 3.45, 1.25, 2.8, 0.3, 0.16, ochre);
      // Right: Open-air Terracotta Paleontology Pavilion housing Niger's towering Jobaria Dinosaur Skeleton!
      b.box(2.9, 0.79, -0.4, 4.4, 0.45, 5.2, 0xb45309);
      // Four slender corner columns supporting an open canopy frame
      for (const [cx, cz] of [[1.0, -2.7], [4.8, -2.7], [1.0, 1.9], [4.8, 1.9]]) {
        b.box(cx, 1.24, cz, 0.32, 4.2, 0.32, ochre);
      }
      b.box(2.9, 5.44, -0.4, 4.3, 0.28, 5.0, 0xc2410c, { opacity: 0.88 });
      // Sculpted Ivory Jobaria Sauropod Fossil Skeleton inside the Dinosaur Pavilion!
      b.box(2.9, 1.24, 0.4, 0.35, 1.85, 0.35, fossil); // Front leg
      b.box(2.9, 1.24, -1.2, 0.38, 1.85, 0.38, fossil); // Hind leg
      b.box(2.9, 3.0, -0.4, 0.9, 1.0, 2.2, fossil, { emissive: 0xfde68a, emissiveIntensity: 0.25 }); // Ribcage
      b.box(2.9, 3.6, 1.1, 0.42, 2.1, 0.42, fossil); // Rising long sauropod neck!
      b.box(2.9, 5.65, 1.45, 0.48, 0.42, 0.75, fossil, { emissive: 0xfef08a, emissiveIntensity: 0.35 }); // Skull
      b.box(2.9, 2.8, -2.2, 0.32, 0.35, 1.7, fossil); // Sweeping fossil tail
      // Shaded Neem tree in museum garden
      b.box(-4.2, 0.79, 3.6, 0.34, 2.1, 0.34, 0x78350f);
      b.box(-4.2, 2.89, 3.6, 2.2, 1.0, 2.0, 0x15803d);
      return true;
    }

    case 'ne12ayorou': {
      // Ayorou Island & Niger River Hippo Channel — lush sandy island, Songhai dome huts & pinasse canoes
      const river = 0x0284c7;
      const shallow = 0x38bdf8;
      const sand = 0xe7c68e;
      const grass = 0x4d7c0f;
      const thatch = 0xd97706;
      b.box(0, 0, 0, 12.2, 0.48, 11.0, river);
      b.box(0, 0.46, 0, 11.4, 0.12, 9.8, shallow, { opacity: 0.78 });
      // Lush green sandy Ayorou river island in center-left + elevated Sahel market bank at back right
      b.box(-1.3, 0.48, -0.5, 7.6, 0.95, 5.8, sand);
      b.box(-1.3, 1.43, -0.7, 6.4, 0.42, 4.6, grass);
      b.box(3.6, 0.48, -3.5, 4.4, 1.45, 3.4, 0xd9a86c); // Sunday market golden riverbank
      b.box(3.8, 1.93, -3.7, 3.2, 0.95, 2.2, 0xb47b47);
      b.box(3.6, 2.88, -3.7, 2.2, 1.05, 1.6, 0x991b1b); // Tuareg crimson leather market tent
      // Woven Songhai dome huts & conical straw granaries on the island
      for (const [hx, hz, s] of [[-2.7, -1.2, 1.65], [-0.4, -1.6, 1.5], [-1.6, 0.6, 1.4]]) {
        b.box(hx, 1.85, hz, s, 1.0, s, 0xc2935b);
        b.box(hx, 2.85, hz, s * 0.85, 0.75, s * 0.85, thatch);
        b.box(hx, 3.6, hz, s * 0.5, 0.45, s * 0.5, 0xb45309);
      }
      // Graceful Sahelian doum palms branching on the island
      for (const [px, pz] of [[-3.5, 0.8], [0.9, -0.4], [-2.2, -2.3]]) {
        b.box(px, 1.85, pz, 0.3, 2.6, 0.3, 0x78350f);
        b.box(px, 4.45, pz, 1.75, 0.55, 1.75, 0x15803d);
      }
      // Two colorful painted wooden Niger River pinasse canoes gliding in the foreground channel
      b.box(2.2, 0.56, 2.8, 3.6, 0.42, 0.95, 0x92400e);
      b.box(2.2, 0.82, 2.8, 3.2, 0.2, 0.8, 0xf97316); // Painted stripe
      b.box(2.0, 1.0, 2.8, 1.25, 0.65, 0.82, 0xfef3c7); // Woven canopy arch on pinasse
      b.box(-3.2, 0.56, 3.6, 2.8, 0.36, 0.82, 0x0f766e);
      b.box(-3.2, 0.92, 3.6, 0.8, 0.32, 0.65, 0xeab308);
      // Basking Niger River hippos surfacing in the right channel!
      for (const [bx, bz] of [[3.8, -0.6], [4.4, -1.9]]) {
        b.box(bx, 0.55, bz, 1.2, 0.52, 0.72, 0x57534e);
        b.box(bx - 0.55, 0.68, bz, 0.45, 0.36, 0.5, 0x44403c);
      }
      return true;
    }

    case 'ne12dosso': {
      // Palace of the Djermakoy of Dosso — whitewashed Zarma royal compound & twin-towered gatehouse
      const courtyard = 0xe5c08b;
      const white = 0xf8fafc;
      const cream = 0xfef3c7;
      const crimson = 0xb91c1c;
      const gold = 0xf59e0b;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, courtyard);
      // Crenellated whitewashed perimeter walls with crimson top band
      b.box(-4.8, 0.55, -0.2, 0.75, 2.2, 7.6, white);
      b.box(4.8, 0.55, -0.2, 0.75, 2.2, 7.6, white);
      b.box(0, 0.55, -3.9, 10.2, 2.4, 0.75, white);
      b.box(-4.8, 2.75, -0.2, 0.82, 0.24, 7.6, crimson);
      b.box(4.8, 2.75, -0.2, 0.82, 0.24, 7.6, crimson);
      // Monumental Twin-Towered Ceremonial Gatehouse at front entrance!
      b.box(-2.4, 0.55, 3.4, 2.0, 4.4, 1.9, white);
      b.box(2.4, 0.55, 3.4, 2.0, 4.4, 1.9, white);
      b.box(0, 2.55, 3.4, 3.4, 1.8, 1.6, white);
      b.box(0, 4.35, 3.4, 7.2, 0.32, 2.0, crimson);
      // Stepped Zarma merlon battlements crowning gatehouse towers
      for (const gx of [-3.1, -1.7, 0, 1.7, 3.1]) {
        b.box(gx, 4.95, 3.4, 0.52, 0.72, 0.52, white);
        b.box(gx, 5.67, 3.4, 0.28, 0.32, 0.28, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      }
      // Deep arched royal passage
      b.box(0, 0.55, 3.4, 2.2, 2.0, 1.7, 0x1e293b);
      // Inner Djermakoy Reception Palace & arched veranda
      b.box(0, 0.55, -1.4, 6.8, 3.6, 3.6, cream);
      b.box(0, 4.15, -1.4, 7.1, 0.35, 3.9, crimson);
      b.box(0, 4.5, -1.4, 3.2, 1.2, 2.2, white);
      for (const ax of [-2.2, -0.75, 0.75, 2.2]) {
        b.box(ax, 1.0, 0.46, 0.9, 1.9, 0.16, 0x334155);
      }
      // Glowing royal lanterns flanking the gate
      b.box(-1.55, 2.1, 4.42, 0.3, 0.45, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(1.55, 2.1, 4.42, 0.3, 0.45, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      return true;
    }

    case 'ne12yaama': {
      // Yaama Aga Khan Award Mud Mosque — 4 tapered corner minarets & central scalloped earthen dome!
      const sand = 0xe5be83;
      const mud = 0xc28144;
      const lightMud = 0xd99b56;
      const darkMud = 0x925a2b;
      const wood = 0x451a03;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, sand);
      // Low adobe walled compound & sunlit plaza
      b.box(0, 0.55, 0.2, 9.8, 0.32, 8.6, 0xd4a373);
      // Main sculpted Hausa mud-brick prayer hall
      b.box(0, 0.87, -0.3, 6.8, 3.3, 6.0, mud);
      b.box(0, 4.17, -0.3, 7.1, 0.35, 6.3, lightMud);
      // Rhythmic vertical rounded adobe wall buttresses
      for (const bx of [-2.4, -1.2, 0, 1.2, 2.4]) {
        b.box(bx, 0.87, 2.8, 0.55, 3.85, 0.42, lightMud);
        b.box(bx, 0.87, -3.4, 0.55, 3.85, 0.42, darkMud);
      }
      b.box(0, 1.0, 2.85, 1.15, 1.75, 0.18, 0x291509);
      // FOUR iconic tapered corner minarets bristling with timber toron beams!
      for (const [mx, mz] of [[-3.3, 2.6], [3.3, 2.6], [-3.3, -3.2], [3.3, -3.2]]) {
        b.box(mx, 0.87, mz, 1.65, 3.9, 1.65, darkMud);
        b.box(mx, 4.77, mz, 1.25, 2.4, 1.25, mud);
        b.box(mx, 7.17, mz, 0.85, 1.35, 0.85, lightMud);
        b.box(mx, 8.52, mz, 0.42, 0.52, 0.42, 0xfef3c7);
        // Protruding acacia toron scaffolding poles
        b.box(mx, 5.4, mz, 2.0, 0.14, 0.14, wood);
        b.box(mx, 6.5, mz, 0.14, 0.14, 1.7, wood);
      }
      // Celebrated central scalloped earthen dome on stepped square drum!
      b.box(0, 4.52, -0.3, 3.8, 1.1, 3.8, darkMud);
      b.box(0, 5.62, -0.3, 3.2, 1.25, 3.2, lightMud);
      b.box(0, 6.87, -0.3, 2.25, 1.05, 2.25, mud);
      b.box(0, 7.92, -0.3, 1.2, 0.72, 1.2, lightMud);
      b.box(0, 8.64, -0.3, 0.38, 0.65, 0.38, 0xfef3c7);
      // Warm desert acacia beside the sanctuary
      b.box(-5.0, 0.55, 3.6, 0.28, 1.85, 0.28, 0x78350f);
      b.box(-5.0, 2.4, 3.6, 1.9, 0.45, 1.5, 0x4d7c0f);
      return true;
    }

    case 'ne12maradi': {
      // Katsina Sultan's Palace of Maradi — bold burnt-ochre, cream & deep indigo Hausa relief palace
      const plaza = 0xd9a86c;
      const ochre = 0xc26938;
      const cream = 0xfef3c7;
      const indigo = 0x312e81;
      const deepIndigo = 0x1e1b4b;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, plaza);
      // Broad outer Hausa royal mud palace facade
      b.box(0, 0.55, -0.8, 9.6, 3.4, 5.6, ochre);
      b.box(0, 3.95, -0.8, 9.9, 0.38, 5.9, cream);
      // Iconic projecting Twin-Turret Hausa Relief Entrance Gatehouse
      b.box(0, 0.55, 2.6, 5.2, 4.2, 2.0, ochre);
      b.box(-2.4, 0.55, 2.7, 1.5, 5.1, 1.7, 0xb45309);
      b.box(2.4, 0.55, 2.7, 1.5, 5.1, 1.7, 0xb45309);
      // Bold Indigo & Cream Hausa Geometric Relief Motifs across gatehouse!
      b.box(0, 0.75, 3.65, 1.85, 2.45, 0.22, deepIndigo);
      b.box(0, 3.4, 3.65, 3.4, 0.45, 0.18, indigo);
      b.box(0, 4.05, 3.65, 2.4, 0.35, 0.18, cream);
      for (const rx of [-2.4, 2.4]) {
        b.box(rx, 2.3, 3.6, 0.9, 0.9, 0.16, indigo);
        b.box(rx, 2.3, 3.68, 0.45, 0.45, 0.12, cream);
        b.box(rx, 3.8, 3.6, 0.85, 0.4, 0.16, cream);
      }
      // Sculpted horned Zankwaye roof pinnacles all along the skyline!
      for (const px of [-4.5, -2.4, 0, 2.4, 4.5]) {
        const py = Math.abs(px) === 2.4 ? 5.65 : 4.33;
        const pz = Math.abs(px) === 2.4 ? 2.7 : 1.9;
        b.box(px, py, pz, 0.55, 1.15, 0.55, cream);
        b.box(px, py + 1.15, pz, 0.3, 0.52, 0.3, indigo);
      }
      // Central royal audience pavilion dome rising behind the gatehouse
      b.box(0, 4.33, -1.2, 4.2, 1.7, 3.4, cream);
      b.box(0, 6.03, -1.2, 2.8, 0.95, 2.4, indigo);
      // Royal ceremonial drums & shade palm on forecourt
      b.box(-4.2, 0.55, 3.8, 0.65, 0.75, 0.65, 0x92400e);
      b.box(4.4, 0.55, 3.8, 0.28, 2.2, 0.28, 0x78350f);
      b.box(4.4, 2.75, 3.8, 1.6, 0.45, 1.6, 0x15803d);
      return true;
    }

    case 'ne12timia': {
      // Timia Oasis & Fort Massu — jet-black Aïr volcanic canyon, terraced citrus/palm valley & hilltop fort
      const basalt = 0x27272a;
      const darkLava = 0x3f3f46;
      const green = 0x15803d;
      const brightGreen = 0x22c55e;
      const fortStone = 0xd6b07c;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, darkLava);
      // Towering jet-black Aïr volcanic canyon ridge on left & back
      b.box(-3.6, 0.55, -2.0, 4.8, 4.6, 6.8, basalt);
      b.box(-3.9, 5.15, -2.6, 3.6, 2.0, 5.0, darkLava);
      b.box(2.2, 0.55, -3.8, 6.8, 4.2, 3.0, basalt);
      b.box(3.4, 4.75, -4.0, 4.0, 2.1, 2.4, darkLava);
      // Hilltop Stone Fort Massu crowning the black volcanic summit!
      b.box(-3.9, 7.15, -2.6, 2.9, 1.65, 3.2, fortStone);
      b.box(-5.1, 7.15, -1.2, 0.85, 2.25, 0.85, 0xb47b47);
      b.box(-2.7, 7.15, -1.2, 0.85, 2.25, 0.85, 0xb47b47);
      b.box(-3.9, 7.35, -0.95, 0.75, 1.1, 0.16, 0x1c1917);
      // Seasonal mountain cascade feeding the emerald Timia gorge spring
      b.box(1.2, 1.1, -2.2, 0.9, 3.6, 0.45, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.5, opacity: 0.9 });
      b.box(1.2, 0.55, -0.2, 2.2, 0.18, 3.6, 0x0ea5e9, { opacity: 0.88 });
      // Unexpected lush terraced citrus & date-palm gardens carpeting the canyon floor!
      b.box(1.6, 0.55, 2.2, 6.8, 0.45, 4.6, 0x4d7c0f);
      b.box(-1.6, 0.55, 2.8, 3.2, 0.35, 3.4, 0x3f6212);
      // Orange trees dotted with bright citrus fruits + tall oasis date palms
      for (const [ox, oz] of [[-1.2, 2.5], [0.4, 3.4], [2.4, 2.6], [3.8, 1.4]]) {
        b.box(ox, 1.0, oz, 0.25, 0.95, 0.25, 0x78350f);
        b.box(ox, 1.95, oz, 1.15, 0.85, 1.15, brightGreen);
        b.box(ox + 0.3, 2.15, oz + 0.45, 0.24, 0.24, 0.24, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.35 });
      }
      for (const [px, pz] of [[3.6, 3.5], [-0.4, 1.1], [4.4, -0.5]]) {
        b.box(px, 1.0, pz, 0.26, 2.4, 0.26, 0x78350f);
        b.box(px, 3.4, pz, 1.5, 0.42, 1.5, green);
      }
      return true;
    }

    case 'ne12djado': {
      // Djado Abandoned Mud-Brick Citadel — eerie stacked salt-clay watchtowers on a desert plateau
      const saltFlat = 0xe7d5b8;
      const mesa = 0xb47b47;
      const saltClay = 0xc99a62;
      const weathered = 0xa67340;
      const darkHollow = 0x291509;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, saltFlat);
      // Rugged sandstone mesa platform lifting the ghost citadel above desert palms
      b.box(0, 0.55, -0.6, 9.2, 1.85, 6.8, mesa);
      b.box(0, 2.4, -0.8, 8.2, 0.75, 5.8, weathered);
      // Labyrinthine crumbling fortress outer walls
      b.box(0, 3.15, 1.8, 7.6, 1.9, 0.65, saltClay);
      b.box(-3.6, 3.15, -0.8, 0.65, 2.2, 5.4, weathered);
      b.box(3.6, 3.15, -0.8, 0.65, 2.0, 5.4, weathered);
      // Tightly packed multi-story weathered salt-clay citadel watchtowers!
      b.box(-2.0, 3.15, -1.6, 2.1, 4.6, 2.0, saltClay);
      b.box(-2.0, 7.75, -1.6, 1.5, 1.8, 1.4, weathered);
      b.box(0.5, 3.15, -0.8, 2.3, 5.4, 2.2, weathered);
      b.box(0.5, 8.55, -0.8, 1.6, 2.1, 1.5, saltClay);
      b.box(2.5, 3.15, -1.9, 1.8, 3.8, 1.8, saltClay);
      b.box(-0.9, 3.15, 0.4, 1.7, 3.1, 1.5, weathered);
      b.box(2.2, 3.15, 0.5, 1.5, 2.7, 1.4, saltClay);
      // Hollow eerie dark window openings across the ghost towers
      for (const [wx, wy, wz] of [[-2.0, 5.2, -0.56], [-2.0, 6.8, -0.56], [0.5, 5.6, 0.34], [0.5, 7.4, 0.34], [0.5, 9.3, 0.0], [2.5, 5.3, -0.96]]) {
        b.box(wx, wy, wz, 0.48, 0.75, 0.14, darkHollow);
      }
      // Lonely wind-swept oasis palms below the abandoned plateau
      for (const [px, pz] of [[-4.4, 3.8], [3.6, 3.9], [4.9, 2.8]]) {
        b.box(px, 0.55, pz, 0.26, 2.1, 0.26, 0x78350f);
        b.box(px, 2.65, pz, 1.4, 0.4, 1.4, 0x3f6212);
      }
      return true;
    }

    case 'ne12termit': {
      // Termit & Tin-Toumma Massif Sanctuary — black sandstone mesas, golden star dunes & snow-white addax!
      const duneGold = 0xeab308;
      const warmSand = 0xe5b96e;
      const blackMesa = 0x1c1917;
      const charcoal = 0x292524;
      const addaxWhite = 0xf8fafc;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, warmSand);
      // Towering flat-topped jet-black Termit sandstone tableland mesas!
      b.box(-2.4, 0.55, -2.2, 5.8, 4.4, 4.6, blackMesa);
      b.box(-2.6, 4.95, -2.4, 4.6, 2.1, 3.6, charcoal);
      b.box(-2.7, 7.05, -2.5, 3.8, 0.65, 2.8, 0x44403c); // Crisp flat table-mountain summit
      b.box(3.4, 0.55, -2.9, 3.8, 3.5, 3.2, charcoal);
      b.box(3.5, 4.05, -3.0, 2.8, 1.45, 2.4, blackMesa);
      // Sweeping golden Tin-Toumma star dunes lapping right against the dark rock!
      b.box(2.2, 0.55, 1.4, 6.2, 1.25, 3.8, duneGold);
      b.box(2.8, 1.8, 1.2, 4.4, 1.15, 2.6, 0xfde047);
      b.box(-3.6, 0.55, 2.8, 4.6, 0.95, 2.8, 0xf59e0b);
      // Desert acacia wadi & snow-white Addax antelopes (with curved dark horns!)
      b.box(-1.2, 0.55, 3.2, 0.28, 1.7, 0.28, 0x78350f);
      b.box(-1.2, 2.25, 3.2, 1.85, 0.42, 1.45, 0x4d7c0f);
      for (const [ax, az] of [[0.6, 2.9], [1.9, 3.7], [-2.4, 3.9]]) {
        b.box(ax, 0.55, az, 0.28, 0.45, 0.72, addaxWhite, { emissive: 0xe2e8f0, emissiveIntensity: 0.25 });
        b.box(ax, 0.98, az + 0.32, 0.22, 0.36, 0.22, addaxWhite);
        b.box(ax, 1.32, az + 0.22, 0.26, 0.34, 0.14, 0x44403c); // Spiral horns
      }
      return true;
    }

    // ==========================================
    // 🇨🇮 CÔTE D’IVOIRE (+8)
    // ==========================================
    case 'ci12pyramide': {
      // La Pyramide of Abidjan — 1973 Brutalist stepped concrete pyramid tower in Le Plateau
      const plaza = 0x64748b;
      const concrete = 0xd6d3d1;
      const paleConcrete = 0xe7e5e4;
      const darkConcrete = 0x78716c;
      const amberGlass = 0xd97706;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, plaza);
      // Terraced Le Plateau concrete market podium
      b.box(0, 0.55, 0.2, 9.6, 0.75, 8.4, paleConcrete);
      b.box(0, 1.3, 0.2, 8.2, 1.25, 7.0, concrete);
      // Recessed lively ground-floor market portico arches
      for (const ax of [-2.8, -1.4, 0, 1.4, 2.8]) {
        b.box(ax, 1.4, 3.75, 0.9, 1.05, 0.16, 0x1e293b);
      }
      // ICONIC 15-story Brutalist stepped triangular concrete pyramid with brise-soleil overhangs!
      for (let i = 0; i < 8; i++) {
        const w = 7.4 - i * 0.82;
        const d = 6.2 - i * 0.68;
        const y = 2.55 + i * 1.15;
        // Recessed amber-glass tropical office floor
        b.box(0, y, -0.2, w - 0.55, 0.78, d - 0.55, amberGlass, { emissive: 0xf59e0b, emissiveIntensity: 0.35 });
        // Bold overhanging sculptural Brutalist concrete brise-soleil ledge
        b.box(0, y + 0.78, -0.2, w, 0.37, d, i % 2 === 0 ? paleConcrete : concrete);
      }
      // Sharp modernist concrete apex crown
      b.box(0, 11.75, -0.2, 1.25, 1.15, 1.15, darkConcrete);
      b.box(0, 12.9, -0.2, 0.24, 1.1, 0.24, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.65 });
      // Signature vertical sculptural Brutalist stair-core shaft anchored on the right flank
      b.box(3.75, 1.3, 1.4, 1.4, 6.2, 1.4, darkConcrete);
      b.box(3.75, 7.5, 1.4, 1.55, 0.38, 1.55, paleConcrete);
      // Tropical Plateau boulevard palms
      for (const px of [-4.8, 4.8]) {
        b.box(px, 0.55, 4.2, 0.28, 2.2, 0.28, 0x78350f);
        b.box(px, 2.75, 4.2, 1.5, 0.42, 1.5, 0x15803d);
      }
      return true;
    }

    case 'ci12cocodybridge': {
      // Alassane Ouattara Cable-Stayed Bridge (Cocody Bridge) — 108 m tilted white pylon & illuminated stay-cable harp!
      const lagoon = 0x0369a1;
      const turquoise = 0x0ea5e9;
      const white = 0xf8fafc;
      const road = 0x334155;
      const orange = 0xf97316;
      const green = 0x22c55e;
      b.box(0, 0, 0, 12.6, 0.48, 11.0, lagoon);
      b.box(0, 0.46, 0, 12.0, 0.12, 9.8, turquoise, { opacity: 0.8 });
      // Green embankments of Le Plateau (left) and Cocody (right)
      b.box(-5.4, 0.48, 0, 1.8, 1.55, 9.4, 0x15803d);
      b.box(5.4, 0.48, 0, 1.8, 1.55, 9.4, 0x15803d);
      // Sleek white curved highway bridge deck spanning Cocody Bay
      b.box(0, 2.05, 0.3, 12.2, 0.42, 2.3, white);
      b.box(0, 2.47, 0.3, 12.0, 0.14, 1.8, road);
      // Luminous Côte d'Ivoire tricolor LED deck accents (Orange, White, Green)
      b.box(-3.8, 2.15, 1.5, 3.6, 0.16, 0.12, orange, { emissive: orange, emissiveIntensity: 0.85 });
      b.box(0, 2.15, 1.5, 3.6, 0.16, 0.12, white, { emissive: 0xe2e8f0, emissiveIntensity: 0.7 });
      b.box(3.8, 2.15, 1.5, 3.6, 0.16, 0.12, green, { emissive: green, emissiveIntensity: 0.85 });
      // Concrete lagoon support piers
      for (const px of [-4.0, -0.6, 3.8]) {
        b.box(px, 0.48, 0.3, 0.85, 1.6, 1.8, 0xcbd5e1);
      }
      // ICONIC 108 m Tilted White Steel Pylon leaning dynamically above the lagoon!
      for (let s = 0; s < 10; s++) {
        const y = 2.05 + s * 0.92;
        const leanX = -0.6 - s * 0.16;
        const spreadZ = Math.max(0.25, 1.55 - s * 0.13);
        b.box(leanX, y, 0.3 + spreadZ, 0.58, 0.95, 0.45, white, { emissive: 0xe2e8f0, emissiveIntensity: 0.2 });
        b.box(leanX, y, 0.3 - spreadZ, 0.58, 0.95, 0.45, white, { emissive: 0xe2e8f0, emissiveIntensity: 0.2 });
      }
      b.box(-2.2, 11.25, 0.3, 0.65, 1.1, 0.75, white, { emissive: 0xfef08a, emissiveIntensity: 0.7 });
      // Harp-like fan of shimmering stay cables descending from pylon to bridge deck!
      const cables: [number, number, number][] = [
        [0.4, 7.6, 2.6], [1.4, 6.2, 3.6], [2.4, 4.8, 4.4], [3.3, 3.6, 4.8],
        [-3.0, 6.4, 2.4], [-3.8, 4.6, 2.2],
      ];
      for (const [cx, cy, h] of cables) {
        b.box(cx, 2.55, 0.3, 0.12, Math.max(1.2, cy - 2.4), 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Small lagoon boat gliding under the span
      b.box(1.8, 0.54, 3.2, 1.5, 0.32, 0.65, 0xf8fafc);
      return true;
    }

    case 'ci12croclake': {
      // Yamoussoukro Presidential Palace & Crocodile Lake — gilded ram-horn gates, crocodile moat & marble palace
      const lawn = 0x15803d;
      const lake = 0x0369a1;
      const marble = 0xf8fafc;
      const cream = 0xfef3c7;
      const gold = 0xf59e0b;
      const croc = 0x365314;
      b.box(0, 0, 0, 12.2, 0.5, 11.0, lawn);
      // Broad shimmering Lac aux Caïmans (Crocodile Moat Lake) across the front!
      b.box(0, 0.48, 3.2, 11.6, 0.16, 4.0, lake);
      b.box(0, 0.58, 3.2, 10.8, 0.12, 3.3, 0x0ea5e9, { opacity: 0.78 });
      // Stone lakeside balustrade & gilded ram-horn perimeter fence
      b.box(0, 0.5, 1.1, 11.6, 0.75, 0.55, marble);
      for (let gx = -5.0; gx <= 5.0; gx += 1.0) {
        if (Math.abs(gx) < 1.2) continue;
        b.box(gx, 1.25, 1.1, 0.14, 1.35, 0.14, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      }
      // Ornate Gilded Royal Entrance Gate honoring the Baule Ram emblem
      b.box(-1.3, 0.5, 1.1, 0.75, 2.7, 0.75, marble);
      b.box(1.3, 0.5, 1.1, 0.75, 2.7, 0.75, marble);
      b.box(0, 2.75, 1.1, 3.3, 0.65, 0.35, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0, 3.4, 1.1, 1.1, 0.65, 0.28, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.75 });
      // Symmetrical Neoclassical Yamoussoukro Presidential Palace beyond the palms
      b.box(0, 0.5, -2.5, 8.8, 3.2, 3.8, cream);
      b.box(0, 3.7, -2.5, 9.2, 0.42, 4.2, marble);
      b.box(0, 4.12, -2.5, 4.6, 1.15, 2.8, marble);
      // Classical marble portico columns
      for (const cx of [-2.4, -1.2, 0, 1.2, 2.4]) {
        b.box(cx, 0.5, -0.45, 0.38, 3.2, 0.38, marble);
      }
      // Sacred Nile crocodiles gliding & basking in Crocodile Lake!
      for (const [bx, bz] of [[-2.6, 3.0], [1.8, 3.6], [3.6, 2.5]]) {
        b.box(bx, 0.64, bz, 1.45, 0.24, 0.44, croc);
        b.box(bx + 0.85, 0.7, bz, 0.48, 0.2, 0.32, 0x4d7c0f);
      }
      // Royal palm boulevard flanking the palace
      for (const px of [-4.8, 4.8]) {
        b.box(px, 0.5, -0.6, 0.28, 2.4, 0.28, 0x78350f);
        b.box(px, 2.9, -0.6, 1.5, 0.42, 1.5, 0x16a34a);
      }
      return true;
    }

    case 'ci12comoe': {
      // Comoé National Park River Savanna — meandering gallery-forest river & red clay termite cathedrals!
      const savanna = 0xca8a04;
      const grass = 0x65a30d;
      const river = 0x0284c7;
      const gallery = 0x14532d;
      const termite = 0xb45309;
      const rust = 0x9a3412;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, savanna);
      // Terraced golden savanna plateau & red-laterite Comoé escarpment bluff
      b.box(-3.0, 0.55, -2.2, 6.2, 0.95, 6.0, grass);
      b.box(-3.6, 1.5, -3.4, 4.6, 1.35, 3.2, 0xb45309);
      b.box(4.2, 0.55, -2.8, 3.4, 1.1, 4.8, 0x4d7c0f);
      // Meandering S-curve Comoé River cutting across the savanna
      b.box(1.8, 0.52, -3.2, 3.2, 0.16, 4.2, river);
      b.box(0.6, 0.52, 0.2, 3.4, 0.16, 3.4, 0x0ea5e9, { opacity: 0.86 });
      b.box(-1.6, 0.52, 3.2, 3.8, 0.16, 3.6, river);
      // Dense dark-emerald gallery forest trees hugging the Comoé River banks!
      for (const [gx, gz, h] of [[3.8, -3.0, 2.7], [3.5, -0.3, 3.1], [2.6, 2.2, 2.6], [-0.4, -2.8, 2.8], [-1.5, -0.2, 2.4], [-4.2, 2.6, 2.7]]) {
        b.box(gx, 0.55, gz, 0.36, h * 0.55, 0.36, 0x78350f);
        b.box(gx, 0.55 + h * 0.55, gz, 2.1, h * 0.65, 2.1, gx > 0 ? gallery : 0x15803d);
      }
      // ICONIC towering sculpted terracotta Termite Cathedrals on the savanna plain!
      b.box(-3.4, 1.5, -0.6, 2.1, 1.9, 2.1, termite);
      b.box(-3.4, 3.4, -0.6, 1.45, 2.0, 1.45, rust);
      b.box(-3.4, 5.4, -0.6, 0.8, 1.65, 0.8, termite);
      b.box(-4.3, 1.5, 0.1, 0.95, 2.8, 0.95, rust);
      // Secondary termite spire on right savanna bank
      b.box(4.2, 0.55, 3.4, 1.55, 1.75, 1.55, rust);
      b.box(4.2, 2.3, 3.4, 0.95, 1.75, 0.95, termite);
      // Flat-topped West African umbrella acacia & wading hippos in the bend
      b.box(1.8, 0.55, 3.8, 0.3, 2.2, 0.3, 0x78350f);
      b.box(1.8, 2.75, 3.8, 2.4, 0.42, 1.8, 0x4d7c0f);
      b.box(0.5, 0.6, 0.2, 1.05, 0.45, 0.65, 0x57534e);
      b.box(-1.2, 0.6, 3.1, 0.95, 0.42, 0.6, 0x44403c);
      return true;
    }

    case 'ci12korhogo': {
      // Mount Korhogo & Senufo Painted Village — smooth granite dome, conical thatched huts & Korhogo cloth!
      const redEarth = 0xb45309;
      const granite = 0x78716c;
      const paleGranite = 0xa8a29e;
      const clay = 0xd6b07c;
      const thatch = 0xd97706;
      const cream = 0xfef3c7;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, redEarth);
      b.box(0, 0.55, 1.8, 10.6, 0.22, 6.2, 0xc27c44);
      // Smooth whaleback granite inselberg dome of Mount Korhogo rising behind the village!
      b.box(-1.0, 0.55, -2.5, 8.6, 2.4, 4.6, granite);
      b.box(-1.0, 2.95, -2.7, 7.0, 2.2, 3.6, paleGranite);
      b.box(-1.0, 5.15, -2.9, 5.0, 1.75, 2.6, granite);
      b.box(-1.0, 6.9, -3.0, 3.0, 1.0, 1.7, paleGranite);
      // Cluster of Senufo round clay huts with steep conical golden-thatch roofs
      const huts: [number, number, number][] = [[-3.4, 2.2, 1.85], [0.4, 1.8, 2.05], [3.6, 2.4, 1.75]];
      for (const [hx, hz, s] of huts) {
        b.box(hx, 0.77, hz, s, 1.55, s, clay);
        b.box(hx, 2.32, hz, s + 0.35, 0.65, s + 0.35, thatch);
        b.box(hx, 2.97, hz, s * 0.72, 0.68, s * 0.72, 0xb45309);
        b.box(hx, 3.65, hz, s * 0.36, 0.55, s * 0.36, thatch);
        b.box(hx, 0.95, hz + s * 0.52, 0.55, 0.95, 0.14, 0x291509);
      }
      // Signature black-and-white hand-painted Korhogo Cloth tapestries drying on courtyard frame!
      b.box(-1.5, 0.77, 3.6, 2.2, 1.45, 0.16, cream);
      b.box(-1.5, 1.45, 3.7, 1.55, 0.22, 0.08, 0x1c1917);
      b.box(-1.5, 1.05, 3.7, 1.55, 0.22, 0.08, 0x1c1917);
      b.box(-1.5, 1.85, 3.7, 0.65, 0.26, 0.08, 0x991b1b);
      // Sacred Senufo carved-clay courtyard granary & mango shade tree
      b.box(2.1, 0.77, 3.8, 0.95, 1.35, 0.95, 0xc26938);
      b.box(2.1, 2.12, 3.8, 1.15, 0.52, 1.15, thatch);
      b.box(4.6, 0.77, -0.2, 0.32, 1.8, 0.32, 0x78350f);
      b.box(4.6, 2.57, -0.2, 2.0, 1.1, 2.0, 0x15803d);
      return true;
    }

    case 'ci12dentdeman': {
      // La Dent de Man Granite Peak — razor-sharp crooked 881 m canine granite fang piercing tropical mist!
      const forest = 0x14532d;
      const lush = 0x15803d;
      const granite = 0x64748b;
      const darkRock = 0x475569;
      const paleRock = 0x94a3b8;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, forest);
      // Emerald Tonkpi forested foothills & ridges
      b.box(0, 0.55, -0.4, 10.6, 2.0, 8.6, lush);
      b.box(-2.8, 2.55, -1.0, 4.8, 1.9, 5.4, forest);
      b.box(2.8, 2.55, -1.2, 4.6, 1.65, 5.0, 0x166534);
      // ICONIC crooked razor-sharp granite fang of La Dent de Man erupting skyward!
      b.box(-0.2, 2.55, -1.2, 4.8, 2.6, 4.0, darkRock);
      b.box(0.0, 5.15, -1.2, 3.6, 2.3, 3.0, granite);
      b.box(0.35, 7.45, -1.2, 2.4, 2.1, 2.2, paleRock);
      b.box(0.75, 9.55, -1.2, 1.45, 1.8, 1.45, granite); // Signature crooked tooth curve!
      b.box(1.1, 11.35, -1.2, 0.78, 1.25, 0.85, paleRock);
      // Secondary jagged granite shoulder buttress
      b.box(-2.4, 4.45, -1.5, 2.2, 2.4, 2.2, darkRock);
      b.box(-2.6, 6.85, -1.5, 1.2, 1.35, 1.2, granite);
      // Floating translucent white tropical cloud-mist wisps wrapping the granite fang!
      b.box(-2.2, 5.8, 1.2, 4.4, 0.55, 1.6, 0xf8fafc, { opacity: 0.68 });
      b.box(2.8, 7.2, 0.4, 3.8, 0.5, 1.5, 0xf8fafc, { opacity: 0.65 });
      b.box(-0.5, 8.8, -3.0, 4.2, 0.5, 1.4, 0xe2e8f0, { opacity: 0.62 });
      // Winding highland trail & lush coffee-slope canopy trees in foreground
      b.box(0.2, 0.56, 3.4, 1.4, 0.2, 3.4, 0xc28a52);
      for (const [tx, tz] of [[-3.8, 3.2], [-1.8, 3.8], [2.4, 3.5], [4.2, 2.6]]) {
        b.box(tx, 0.55, tz, 0.3, 1.1, 0.3, 0x78350f);
        b.box(tx, 1.65, tz, 1.6, 0.9, 1.6, 0x22c55e);
      }
      return true;
    }

    case 'ci12sanpedro': {
      // San-Pédro Bay & Cocoa Port Lighthouse — crescent golden bay, white-orange beacon & timber cocoa pier
      const atlantic = 0x0369a1;
      const surf = 0x0ea5e9;
      const sand = 0xfde68a;
      const headland = 0x15803d;
      const white = 0xf8fafc;
      const orange = 0xea580c;
      b.box(0, 0, 0, 12.2, 0.48, 11.0, atlantic);
      b.box(1.4, 0.46, 1.8, 8.6, 0.14, 6.6, surf, { opacity: 0.84 });
      // White foaming Atlantic crescent surf line
      b.box(-0.4, 0.5, 1.8, 7.6, 0.14, 0.85, white, { opacity: 0.9 });
      // Sweeping golden crescent beach & lush green coastal headland
      b.box(-1.2, 0.48, -1.8, 9.8, 0.62, 5.4, sand);
      b.box(-3.4, 1.1, -2.4, 5.4, 1.8, 4.4, headland);
      b.box(-3.8, 2.9, -2.6, 3.8, 1.0, 3.2, 0x166534);
      // Crisp White-and-Tangerine Octagonal San-Pédro Harbor Lighthouse!
      b.box(-3.8, 3.9, -2.6, 1.85, 2.2, 1.85, white);
      b.box(-3.8, 6.1, -2.6, 1.6, 1.65, 1.6, orange);
      b.box(-3.8, 7.75, -2.6, 1.4, 1.5, 1.4, white);
      b.box(-3.8, 9.25, -2.6, 1.65, 0.28, 1.65, 0x1e293b);
      b.box(-3.8, 9.53, -2.6, 1.05, 0.95, 1.05, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.05 });
      b.box(-3.8, 10.48, -2.6, 1.2, 0.55, 1.2, orange);
      // Timber cocoa-export port jetty & colorful stacked export containers on right
      b.box(3.4, 0.48, 0.2, 1.5, 0.72, 6.4, 0x78350f);
      b.box(3.4, 1.2, -1.8, 1.1, 0.65, 1.4, 0x92400e); // Cocoa warehouse crate
      b.box(3.4, 1.2, 0.0, 1.1, 0.65, 1.4, 0x16a34a);
      b.box(3.4, 1.85, -1.0, 1.0, 0.6, 1.3, orange);
      // Colorful Gulf of Guinea fishing pirogue & beach coconut palms
      b.box(0.4, 0.54, 3.4, 2.6, 0.38, 0.82, 0x2563eb);
      b.box(0.4, 0.82, 3.4, 2.2, 0.16, 0.7, 0xfacc15);
      for (const [px, pz] of [[0.6, -2.6], [2.4, -3.2], [-1.2, 0.1]]) {
        b.box(px, 1.1, pz, 0.26, 2.4, 0.26, 0x78350f);
        b.box(px, 3.5, pz, 1.5, 0.42, 1.5, 0x22c55e);
      }
      return true;
    }

    case 'ci12mountnimba': {
      // Mount Nimba Strict Nature Reserve — 1,752 m iron-red rock knife-edge crest, emerald cloud forest & mist!
      const rainforest = 0x14532d;
      const canopy = 0x15803d;
      const highlandGrass = 0x4ade80;
      const ironRock = 0x9a3412;
      const redCrest = 0xb45309;
      b.box(0, 0, 0, 12.2, 0.55, 11.0, rainforest);
      // Dense multi-layered lower UNESCO tropical rainforest slopes
      b.box(0, 0.55, -0.4, 10.8, 1.9, 8.8, canopy);
      b.box(-0.2, 2.45, -0.8, 9.2, 1.9, 6.8, rainforest);
      // Steep iron-rich red-rock mountain flank rising above the tree line
      b.box(0, 4.35, -1.2, 7.8, 2.1, 4.6, ironRock);
      b.box(0.2, 6.45, -1.4, 6.4, 1.85, 3.2, redCrest);
      // ICONIC knife-edge 1,752 m Mount Nimba ridge carpeted in bright high-altitude emerald meadows!
      b.box(0.2, 8.3, -1.5, 5.4, 1.35, 2.0, ironRock);
      b.box(0.2, 9.65, -1.5, 5.6, 0.45, 2.1, highlandGrass, { emissive: 0x22c55e, emissiveIntensity: 0.25 });
      b.box(-0.6, 10.1, -1.5, 2.6, 0.95, 1.4, redCrest);
      b.box(-0.6, 11.05, -1.5, 2.7, 0.35, 1.5, highlandGrass);
      // Sparkling highland cascade tumbling down the iron-red cliff into the rainforest
      b.box(1.8, 2.45, 1.4, 0.65, 5.8, 0.42, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.5, opacity: 0.9 });
      b.box(1.8, 0.56, 3.4, 1.5, 0.16, 3.2, 0x0ea5e9, { opacity: 0.88 });
      // Floating cloud-forest mist banks wrapping the mid-elevation ridge
      b.box(-3.2, 5.4, 1.8, 4.6, 0.52, 1.8, 0xf8fafc, { opacity: 0.68 });
      b.box(3.4, 7.1, 0.8, 4.0, 0.5, 1.6, 0xf8fafc, { opacity: 0.65 });
      // Giant buttress-root rainforest canopy domes at the valley base
      for (const [tx, tz] of [[-4.2, 3.2], [-2.0, 3.9], [4.0, 3.0], [-4.6, -2.8]]) {
        b.box(tx, 0.55, tz, 0.35, 1.2, 0.35, 0x78350f);
        b.box(tx, 1.75, tz, 1.9, 1.0, 1.9, 0x16a34a);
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
