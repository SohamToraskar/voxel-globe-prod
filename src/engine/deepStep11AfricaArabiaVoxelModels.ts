import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 11 Batch 3 — Mali (+8), DR Congo (+8), Cameroon (+8), Yemen (+8) = 32 models
export function buildDeepStep11AfricaArabiaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇲🇱 MALI (+8)
    // ==========================================
    case 'ml11bamakomosque': {
      // Sunlit Bamako marble courtyard plinth
      const marble = 0xf1f5f9;
      const cream = 0xfef3c7;
      const sage = 0x10b981;
      const deepGreen = 0x047857;
      const gold = 0xf59e0b;
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0xd6d3d1);
      b.box(0, 0.55, 0.8, 11.2, 0.2, 9.6, marble);
      // Courtyard perimeter arched colonnades
      b.box(-4.8, 0.75, 1.4, 0.9, 1.9, 6.2, cream);
      b.box(4.8, 0.75, 1.4, 0.9, 1.9, 6.2, cream);
      b.box(0, 0.75, 4.6, 9.6, 1.6, 0.75, cream);
      b.box(0, 0.75, 4.95, 2.2, 1.35, 0.16, 0x065f46); // Main entrance arch
      // Central ablution fountain in the sunlit courtyard
      b.box(0, 0.75, 2.3, 1.8, 0.45, 1.8, 0xcbd5e1);
      b.box(0, 1.15, 2.3, 1.3, 0.14, 1.3, 0x38bdf8, { opacity: 0.85 });
      // Main vaulted concrete prayer hall
      b.box(0, 0.75, -1.9, 8.6, 3.3, 5.2, marble);
      b.box(0, 4.05, -1.9, 8.9, 0.35, 5.5, cream);
      // Front arched arcade recesses on prayer hall facade
      for (const ax of [-3.0, -1.5, 0, 1.5, 3.0]) {
        b.box(ax, 1.15, 0.75, 0.92, 1.9, 0.16, 0x1e293b);
        b.box(ax, 3.25, 0.75, 0.75, 0.45, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Ribbed sage-green central dome on octagonal drum
      b.box(0, 4.4, -2.0, 4.1, 0.9, 4.1, cream);
      b.box(0, 5.3, -2.0, 3.6, 1.1, 3.6, sage);
      b.box(0, 6.4, -2.0, 2.5, 0.85, 2.5, deepGreen);
      b.box(0, 7.25, -2.0, 1.2, 0.55, 1.2, sage);
      b.box(0, 7.8, -2.0, 0.24, 1.0, 0.24, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Twin 60 m soaring square-to-octagonal minarets flanking the mosque
      for (const mx of [-4.45, 4.45]) {
        b.box(mx, 0.75, -3.5, 1.75, 4.6, 1.75, marble);
        b.box(mx, 5.35, -3.5, 2.0, 0.35, 2.0, deepGreen);
        b.box(mx, 5.7, -3.5, 1.35, 3.2, 1.35, cream);
        b.box(mx, 8.9, -3.5, 1.65, 0.32, 1.65, deepGreen);
        b.box(mx, 9.22, -3.5, 1.05, 1.5, 1.05, marble);
        b.box(mx, 10.72, -3.5, 0.85, 0.75, 0.85, sage);
        b.box(mx, 11.47, -3.5, 0.22, 0.95, 0.22, gold, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      }
      // Flanking Sahelian palms
      for (const px of [-5.5, 5.5]) {
        b.box(px, 0.55, 4.5, 0.32, 2.5, 0.32, 0x78350f);
        b.box(px, 3.05, 4.5, 1.5, 0.45, 1.5, 0x16a34a);
      }
      return true;
    }

    case 'ml11bceaotower': {
      // Bamako Niger riverfront boulevard plinth
      const ochre = 0xd97706;
      const sand = 0xf59e0b;
      const terracotta = 0xb45309;
      const glass = 0x0284c7;
      b.box(0, 0, 0, 12.4, 0.5, 11.2, 0x475569);
      b.box(0, 0.48, 3.7, 11.8, 0.14, 3.0, 0x0369a1, { opacity: 0.85 }); // Niger River edge
      b.box(0, 0.5, -1.4, 9.4, 0.55, 6.8, 0xe7e5e4); // Terraced civic podium
      // Grand modern Neo-Sudano-Sahelian base podium
      b.box(0, 1.05, -1.6, 6.6, 1.9, 5.0, 0xfef3c7);
      b.box(0, 1.25, 0.95, 2.4, 1.45, 0.16, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      // 20-story core shaft with recessed blue-glass bands
      b.box(0, 2.95, -1.6, 4.4, 6.8, 3.6, ochre);
      b.box(0, 9.75, -1.6, 3.6, 2.1, 2.9, terracotta);
      b.box(0, 11.85, -1.6, 2.5, 1.15, 2.1, sand);
      // Iconic vertical Djenné-inspired Neo-Sahelian stepped concrete buttress fins!
      for (const fx of [-2.1, -1.05, 0, 1.05, 2.1]) {
        const finH = Math.abs(fx) < 0.5 ? 9.6 : Math.abs(fx) < 1.5 ? 8.8 : 7.8;
        b.box(fx, 2.95, 0.28, 0.42, finH, 0.42, 0xfde68a);
        b.box(fx, 2.95, -3.48, 0.42, finH, 0.42, 0xfde68a);
      }
      // Recessed shimmering glass window strips between fins
      for (let wy = 3.6; wy <= 9.2; wy += 1.1) {
        b.box(0, wy, 0.22, 3.7, 0.52, 0.14, glass, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
        b.box(0, wy, -3.42, 3.7, 0.52, 0.14, glass, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      }
      // Side buttress ribs
      for (const fz of [-2.6, -1.6, -0.6]) {
        b.box(-2.28, 2.95, fz, 0.4, 8.2, 0.4, 0xfde68a);
        b.box(2.28, 2.95, fz, 0.4, 8.2, 0.4, 0xfde68a);
      }
      // Rooftop Sahelian stepped pinnacles & antenna mast
      b.box(0, 13.0, -1.6, 0.24, 1.4, 0.24, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.65 });
      // Boulevard palms & glowing street lamps
      for (const px of [-4.6, 4.6]) {
        b.box(px, 0.5, 1.6, 0.3, 2.2, 0.3, 0x78350f);
        b.box(px, 2.7, 1.6, 1.45, 0.42, 1.45, 0x15803d);
      }
      return true;
    }

    case 'ml11djinguereber': {
      // Golden Sahara desert sand plinth of Timbuktu
      const mud = 0xb47b47;
      const darkMud = 0x925f34;
      const lightMud = 0xc9935b;
      const wood = 0x451a03;
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xe5c08b);
      b.box(-4.2, 0.55, 3.8, 3.8, 0.55, 2.6, 0xd9a86c); // Sahara sand drift
      b.box(4.4, 0.55, -3.6, 3.4, 0.65, 2.8, 0xd9a86c);
      // Low fortress-like 1327 CE banco prayer hall & walled courtyard
      b.box(0, 0.55, -0.4, 8.8, 2.7, 6.8, mud);
      b.box(0, 3.25, -0.4, 8.4, 0.35, 6.4, darkMud);
      // Crenellated adobe parapet pinnacles around roofline
      for (let px = -3.8; px <= 3.8; px += 1.52) {
        b.box(px, 3.6, 2.8, 0.55, 0.65, 0.55, lightMud);
        b.box(px, 3.6, -3.6, 0.55, 0.65, 0.55, lightMud);
      }
      // Sculpted earthen facade buttresses & recessed doorways
      for (const bx of [-3.4, -1.7, 0, 1.7, 3.4]) {
        b.box(bx, 0.55, 3.1, 0.62, 3.2, 0.45, darkMud);
      }
      b.box(-0.85, 0.75, 3.05, 0.9, 1.5, 0.16, 0x291509);
      b.box(0.85, 0.75, 3.05, 0.9, 1.5, 0.16, 0x291509);
      // ICONIC 14th-century tapered pyramidal central minaret bristling with toron poles!
      b.box(-0.6, 3.25, -0.8, 3.2, 2.2, 3.2, mud);
      b.box(-0.6, 5.45, -0.8, 2.5, 2.0, 2.5, lightMud);
      b.box(-0.6, 7.45, -0.8, 1.75, 1.75, 1.75, mud);
      b.box(-0.6, 9.2, -0.8, 1.0, 1.15, 1.0, lightMud);
      b.box(-0.6, 10.35, -0.8, 0.45, 0.55, 0.45, 0xfef3c7); // Earthen summit finial
      // Protruding wooden toron scaffolding poles
      for (const ty of [4.2, 5.2, 6.3, 7.3, 8.3]) {
        b.box(-0.6, ty, -0.8, 3.6 - (ty - 4.2) * 0.4, 0.16, 0.16, wood);
        b.box(-0.6, ty, -0.8, 0.16, 0.16, 3.6 - (ty - 4.2) * 0.4, wood);
      }
      // Secondary smaller eastern earthen minaret
      b.box(2.7, 3.25, -1.6, 1.7, 2.4, 1.7, darkMud);
      b.box(2.7, 5.65, -1.6, 1.1, 1.35, 1.1, mud);
      // Lone desert acacia & salt-caravan packs
      b.box(4.8, 0.55, 3.4, 0.34, 1.8, 0.34, 0x78350f);
      b.box(4.8, 2.35, 3.4, 1.9, 0.45, 1.5, 0x4d7c0f);
      return true;
    }

    case 'ml11segoukoro': {
      // Tranquil Niger River bend & warm terracotta riverbank of Ségou-Koro
      const bank = 0xc27c44;
      const mud = 0xb45309;
      const lightClay = 0xd97706;
      b.box(0, 0, 0, 12.6, 0.5, 11.4, 0x0369a1);
      b.box(0, 0.48, 3.4, 12.0, 0.14, 4.2, 0x0ea5e9, { opacity: 0.8 }); // Shimmering Niger River
      b.box(0, 0.5, -1.8, 12.2, 0.85, 6.8, bank); // Elevated riverside clay bank
      // 18th-century Bambara Royal Clay Mosque of Biton Coulibaly
      b.box(-1.6, 1.35, -2.0, 5.6, 2.6, 4.6, mud);
      b.box(-1.6, 3.95, -2.0, 5.2, 0.35, 4.2, lightClay);
      // Rounded conical earthen buttress columns & pinnacles
      for (const bx of [-4.1, -2.85, -1.6, -0.35, 0.9]) {
        b.box(bx, 1.35, 0.4, 0.65, 3.3, 0.55, lightClay);
        b.box(bx, 4.65, 0.4, 0.42, 0.65, 0.42, 0xfde68a);
      }
      b.box(-1.6, 1.5, 0.42, 1.0, 1.55, 0.18, 0x451a03); // Low arched doorway
      // Central tapered Bambara earthen mihrab tower
      b.box(-1.6, 4.3, -2.2, 2.1, 2.4, 2.1, mud);
      b.box(-1.6, 6.7, -2.2, 1.35, 1.3, 1.35, lightClay);
      b.box(-1.6, 8.0, -2.2, 0.45, 0.55, 0.45, 0xfef3c7);
      // Giant gnarled silver-barked ancient Ségou Baobab trees!
      for (const [bx, bz, bh] of [
        [3.7, -1.5, 3.6],
        [4.5, -3.5, 2.9],
      ]) {
        b.box(bx, 1.35, bz, 1.65, bh, 1.65, 0x78716c); // Massive bottle trunk
        b.box(bx, 1.35 + bh, bz, 2.4, 0.65, 2.2, 0x57534e); // Gnarled spreading limbs
        b.box(bx, 1.9 + bh, bz, 3.2, 0.95, 2.9, 0x15803d);
        b.box(bx, 2.75 + bh, bz, 2.1, 0.75, 2.0, 0x22c55e);
      }
      // Wooden Niger fishing pirogue gliding past Ségou-Koro
      b.box(-2.4, 0.62, 3.5, 3.2, 0.32, 0.75, 0x78350f);
      b.box(-1.7, 0.94, 3.5, 0.42, 0.65, 0.42, 0xfef3c7);
      return true;
    }

    case 'ml11gouinafalls': {
      // Broad jade-turquoise Sénégal River basin below Gouina Falls
      const rock = 0x9a3412;
      const warmRock = 0xc2410c;
      const darkRock = 0x7c2d12;
      b.box(0, 0, 0, 13.0, 0.5, 11.6, 0x0f766e);
      b.box(0, 0.48, 2.2, 12.4, 0.14, 6.4, 0x14b8a6, { opacity: 0.82 });
      // Upper 500 m wide curved red-sandstone horseshoe river shelf
      b.box(0, 0.5, -3.6, 12.6, 3.2, 4.0, rock);
      b.box(-4.8, 0.5, -1.2, 3.0, 2.8, 3.8, warmRock);
      b.box(4.8, 0.5, -1.2, 3.0, 2.8, 3.8, warmRock);
      // Upper flowing Sénégal River sheet atop the sandstone lip
      b.box(0, 3.7, -3.7, 11.4, 0.25, 3.4, 0x0284c7, { opacity: 0.85 });
      // Sculpted red sandstone islands splitting the roaring cataract into multiple curtains
      b.box(-2.1, 3.1, -1.9, 1.5, 1.25, 1.4, darkRock);
      b.box(2.0, 3.1, -1.8, 1.6, 1.35, 1.4, darkRock);
      // Multi-ribbon roaring whitewater curtains plunging 16 m down the horseshoe!
      for (const [cx, cw] of [
        [-3.6, 1.45],
        [-0.2, 2.3],
        [3.5, 1.45],
      ]) {
        b.box(cx, 0.75, -1.45, cw, 3.1, 0.52, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.9 });
        b.box(cx, 0.65, -0.75, cw + 0.7, 0.48, 1.15, 0xf8fafc, { opacity: 0.9 });
      }
      // Side waterfall cascades tumbling off the curved wings
      b.box(-3.2, 0.75, 0.2, 0.5, 2.55, 1.9, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.45, opacity: 0.88 });
      b.box(3.2, 0.75, 0.2, 0.5, 2.55, 1.9, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.45, opacity: 0.88 });
      // Sun-warmed river boulders & Kayes savanna palms on cliffs
      b.box(-1.6, 0.5, 3.1, 1.7, 0.9, 1.5, warmRock);
      b.box(2.4, 0.5, 3.6, 1.9, 0.8, 1.4, rock);
      for (const [px, pz] of [
        [-5.2, -4.4],
        [5.2, -4.4],
        [-5.4, 0.1],
        [5.4, 0.1],
      ]) {
        b.box(px, 3.3, pz, 0.34, 2.1, 0.34, 0x78350f);
        b.box(px, 5.4, pz, 1.7, 0.55, 1.7, 0x15803d);
      }
      return true;
    }

    case 'ml11fortmedine': {
      // Red laterite bluff overlooking the Sénégal River near Kayes
      const laterite = 0x9a3412;
      const stone = 0xb45309;
      const lightStone = 0xd6d3d1;
      const roof = 0xc2410c;
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0xa16207);
      b.box(0, 0.52, 4.1, 12.0, 0.14, 2.6, 0x0284c7, { opacity: 0.85 }); // Sénégal River front
      b.box(0, 0.55, -1.2, 10.6, 1.15, 7.8, laterite); // Elevated red rocky bluff
      // 1855 Quadrangular stone fortress rampart walls
      b.box(0, 1.7, -4.2, 8.6, 2.6, 0.7, stone);
      b.box(-4.1, 1.7, -1.2, 0.7, 2.6, 6.2, stone);
      b.box(4.1, 1.7, -1.2, 0.7, 2.6, 6.2, stone);
      b.box(-2.5, 1.7, 1.8, 3.4, 2.6, 0.7, stone);
      b.box(2.5, 1.7, 1.8, 3.4, 2.6, 0.7, stone);
      // Four cylindrical corner defense bastions with battlements
      for (const [bx, bz] of [
        [-4.3, -4.3],
        [4.3, -4.3],
        [-4.3, 1.9],
        [4.3, 1.9],
      ]) {
        b.box(bx, 1.7, bz, 1.9, 3.3, 1.9, laterite);
        b.box(bx, 5.0, bz, 2.1, 0.4, 2.1, lightStone);
      }
      // Monumental central arched citadel gatehouse
      b.box(0, 1.7, 1.85, 2.4, 3.7, 1.15, lightStone);
      b.box(0, 1.9, 2.46, 1.25, 1.8, 0.16, 0x1c1917); // Arched gate opening
      b.box(0, 5.4, 1.85, 2.65, 0.45, 1.35, stone);
      // Interior officer barracks with terracotta pitched roof
      b.box(0, 1.7, -1.8, 5.2, 2.3, 2.6, 0xfef3c7);
      b.box(0, 4.0, -1.8, 5.6, 0.65, 3.0, roof);
      b.box(0, 4.65, -1.8, 4.2, 0.45, 2.0, 0x9a3412);
      // Historic bronze cannons & Sahel acacia trees
      b.box(-2.2, 4.35, 2.1, 0.45, 0.35, 1.1, 0x334155);
      b.box(2.2, 4.35, 2.1, 0.45, 0.35, 1.1, 0x334155);
      b.box(5.4, 0.55, 2.0, 0.35, 2.1, 0.35, 0x78350f);
      b.box(5.4, 2.65, 2.0, 1.75, 0.55, 1.75, 0x15803d);
      return true;
    }

    case 'ml11sikassotata': {
      // Lush green Sikasso southern Mali plateau & rich red earth
      const redClay = 0xb91c1c;
      const ochreClay = 0xc2410c;
      const darkClay = 0x7f1d1d;
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x166534);
      b.box(0, 0.55, -0.3, 11.2, 0.4, 9.8, 0xa16207);
      // Outer concentric massive 6 m thick Tata fortress wall
      b.box(-3.6, 0.95, 2.8, 3.8, 2.9, 1.15, ochreClay);
      b.box(3.6, 0.95, 2.8, 3.8, 2.9, 1.15, ochreClay);
      b.box(-4.8, 0.95, -0.6, 1.15, 2.9, 6.8, redClay);
      b.box(4.8, 0.95, -0.6, 1.15, 2.9, 6.8, redClay);
      b.box(0, 0.95, -3.9, 10.6, 3.1, 1.15, redClay);
      // Inner royal citadel rampart ring (Kénédougou Kings Tiéba & Babemba)
      b.box(0, 0.95, -1.2, 5.8, 3.6, 4.2, darkClay);
      b.box(0, 4.55, -1.2, 4.2, 1.15, 2.8, ochreClay);
      // Monumental central arched Tata gateway flanked by tapered earthen watchtowers
      b.box(-1.55, 0.95, 2.9, 1.75, 4.2, 1.75, redClay);
      b.box(-1.55, 5.15, 2.9, 1.15, 1.25, 1.15, ochreClay);
      b.box(1.55, 0.95, 2.9, 1.75, 4.2, 1.75, redClay);
      b.box(1.55, 5.15, 2.9, 1.15, 1.25, 1.15, ochreClay);
      b.box(0, 3.15, 2.9, 2.4, 1.35, 1.3, ochreClay); // Gateway lintel bridge
      b.box(0, 0.95, 2.9, 1.5, 2.2, 0.35, 0x291509); // Deep shadowed gateway portal
      // Corner tapered mud defense turrets
      for (const [tx, tz] of [
        [-4.9, 2.9],
        [4.9, 2.9],
        [-4.9, -4.0],
        [4.9, -4.0],
      ]) {
        b.box(tx, 0.95, tz, 1.65, 3.8, 1.65, darkClay);
        b.box(tx, 4.75, tz, 1.05, 0.9, 1.05, ochreClay);
      }
      // Famous lush green mango trees of Sikasso framing the earthen ramparts
      for (const [mx, mz] of [
        [-5.6, 4.4],
        [5.6, 4.4],
        [-3.0, 4.6],
        [3.1, 4.6],
      ]) {
        b.box(mx, 0.55, mz, 0.38, 1.5, 0.38, 0x78350f);
        b.box(mx, 2.05, mz, 1.7, 1.15, 1.7, 0x15803d);
        b.box(mx, 3.1, mz, 1.15, 0.65, 1.15, 0x22c55e);
      }
      return true;
    }

    case 'ml11koymadune': {
      // Cobalt-blue Niger River curving past the glowing Dune Rose de Koyma
      const roseBase = 0xf43f5e;
      const roseMid = 0xfb7185;
      const roseCrest = 0xfda4af;
      const warmSand = 0xfdba74;
      b.box(0, 0, 0, 12.8, 0.5, 11.4, 0x0369a1);
      b.box(0, 0.48, 2.6, 12.2, 0.14, 5.4, 0x0ea5e9, { opacity: 0.85 });
      // Green Niger floodplain fringe at foot of dune
      b.box(-2.4, 0.5, -0.3, 7.6, 0.45, 2.2, 0x15803d);
      // Towering wind-sculpted salmon-pink Saharan dune rising directly from the river!
      b.box(0.5, 0.5, -2.5, 11.4, 1.3, 6.2, warmSand);
      b.box(0.8, 1.8, -2.8, 9.6, 1.5, 5.0, roseBase);
      b.box(1.1, 3.3, -3.1, 7.6, 1.6, 3.9, roseMid);
      b.box(1.5, 4.9, -3.4, 5.4, 1.5, 2.8, roseCrest);
      b.box(1.9, 6.4, -3.6, 3.2, 1.15, 1.7, 0xfecdd3, { emissive: 0xf43f5e, emissiveIntensity: 0.25 });
      // Sculpted sweeping secondary pink dune shoulder
      b.box(-3.6, 1.8, -2.2, 3.8, 1.2, 3.6, roseMid);
      b.box(-3.9, 3.0, -2.6, 2.4, 1.0, 2.4, roseCrest);
      // Glowing sunset orb tinting the desert skyline
      b.box(4.6, 7.4, -4.6, 1.5, 1.5, 0.35, 0xfef08a, { emissive: 0xf97316, emissiveIntensity: 0.9 });
      // Wooden Gao river pirogues gliding across the cobalt Niger
      b.box(-2.6, 0.62, 3.1, 3.4, 0.32, 0.8, 0x78350f);
      b.box(-2.1, 0.94, 3.1, 0.4, 0.65, 0.4, 0xf8fafc);
      b.box(2.5, 0.62, 3.8, 2.6, 0.28, 0.7, 0x92400e);
      // Floodplain desert palms along the shoreline
      for (const [px, pz] of [
        [-4.8, 0.1],
        [-1.8, 0.2],
        [4.8, -0.1],
      ]) {
        b.box(px, 0.95, pz, 0.3, 2.2, 0.3, 0x78350f);
        b.box(px, 3.15, pz, 1.5, 0.45, 1.5, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇨🇩 DR CONGO (+8)
    // ==========================================
    case 'cd11limetetower': {
      // Grand octagonal Independence Esplanade on Kinshasa's Boulevard Lumumba
      const concrete = 0xe2e8f0;
      const darkConc = 0x94a3b8;
      const gold = 0xf59e0b;
      b.box(0, 0, 0, 12.4, 0.55, 11.4, 0x475569);
      b.box(0, 0.55, 0, 9.6, 0.5, 8.8, 0xcbd5e1);
      b.box(0, 1.05, 0, 6.8, 0.65, 6.4, concrete);
      // Grand approach steps & Patrice Lumumba memorial plinth in foreground
      b.box(0, 0.55, 4.7, 3.0, 0.5, 1.4, 0xd6d3d1);
      b.box(0, 1.05, 4.6, 0.95, 1.25, 0.95, 0x78350f); // Bronze statue pedestal
      b.box(0, 2.3, 4.6, 0.52, 1.1, 0.52, 0xb45309); // Bronze figure
      // ICONIC FOUR SOARING CONCRETE PYLONS of the 210 m Tour de l'Échangeur!
      for (const [px, pz] of [
        [-1.55, -1.55],
        [1.55, -1.55],
        [-1.55, 1.55],
        [1.55, 1.55],
      ]) {
        b.box(px, 1.7, pz, 0.72, 10.6, 0.72, concrete);
      }
      // Central elevator core shaft
      b.box(0, 1.7, 0, 1.55, 10.2, 1.55, darkConc);
      // FOUR BOLD CANTILEVERED GEOMETRIC VIEWING RINGS wrapping the pylons!
      for (const [ry, rw] of [
        [4.2, 4.5],
        [6.4, 4.9],
        [8.6, 4.5],
        [10.6, 3.8],
      ]) {
        b.box(0, ry, 0, rw, 0.62, rw, 0xf8fafc);
        b.box(0, ry + 0.16, 0, rw + 0.16, 0.24, rw + 0.16, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      }
      // Crown beacon & golden national spire
      b.box(0, 12.3, 0, 2.2, 0.85, 2.2, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 13.15, 0, 0.34, 1.9, 0.34, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Tropical palms lining the Kinshasa esplanade
      for (const [tx, tz] of [
        [-4.9, 3.6],
        [4.9, 3.6],
        [-4.9, -3.6],
        [4.9, -3.6],
      ]) {
        b.box(tx, 0.55, tz, 0.32, 2.4, 0.32, 0x78350f);
        b.box(tx, 2.95, tz, 1.5, 0.45, 1.5, 0x16a34a);
      }
      return true;
    }

    case 'cd11palaispeuple': {
      // Boulevard Triomphal manicured palm esplanade of Kinshasa
      const marble = 0xf8fafc;
      const cream = 0xfef3c7;
      const stone = 0xcbd5e1;
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x15803d);
      b.box(0, 0.55, 1.0, 11.4, 0.22, 9.2, 0xe2e8f0);
      // Broad ceremonial stairs with red carpet runner
      for (let s = 0; s < 4; s++) {
        b.box(0, 0.77 + s * 0.28, 3.9 - s * 0.48, 7.6, 0.28, 0.55, stone);
        b.box(0, 0.8 + s * 0.28, 3.9 - s * 0.48, 2.0, 0.29, 0.57, 0xdc2626);
      }
      // Monumental horizontal modernist Palais du Peuple main assembly block
      b.box(0, 1.85, -1.6, 10.6, 3.8, 5.2, cream);
      b.box(0, 5.65, -1.6, 11.2, 0.65, 5.8, marble); // Deep overhanging modernist cornice roof
      b.box(0, 6.3, -1.8, 6.4, 1.0, 3.8, stone); // Upper auditorium clerestory volume
      // Rhythmic vertical ivory colonnade across the grand front facade
      for (let cx = -4.6; cx <= 4.6; cx += 1.15) {
        b.box(cx, 1.85, 1.25, 0.45, 3.8, 0.55, marble);
      }
      // Recessed warm-lit parliamentary glazing behind colonnade
      b.box(0, 2.2, 0.95, 9.4, 2.8, 0.16, 0x1e293b);
      b.box(0, 2.6, 0.98, 7.6, 1.8, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      // Golden national crest medallion above central portico
      b.box(0, 5.95, 1.38, 1.35, 0.9, 0.2, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      // Ceremonial Congo flagpoles & royal palms
      for (const fx of [-4.6, 4.6]) {
        b.box(fx, 0.77, 4.2, 0.16, 3.2, 0.16, 0xf8fafc);
        b.box(fx + 0.45, 3.3, 4.2, 0.9, 0.55, 0.12, 0x0284c7);
      }
      for (const px of [-5.5, 5.5]) {
        b.box(px, 0.55, 1.8, 0.34, 2.6, 0.34, 0x78350f);
        b.box(px, 3.15, 1.8, 1.6, 0.45, 1.6, 0x16a34a);
      }
      return true;
    }

    case 'cd11matadibridge': {
      // Rushing deep-blue lower Congo River surging through steep Matadi granite canyon
      const cliff = 0x57534e;
      const darkCliff = 0x44403c;
      const crimson = 0xdc2626;
      const steel = 0xcbd5e1;
      b.box(0, 0, 0, 13.4, 0.5, 10.6, 0x0c4a6e);
      b.box(0, 0.48, 0, 12.8, 0.14, 9.4, 0x0284c7, { opacity: 0.85 });
      // Steep green-capped granite river cliffs on left and right banks
      b.box(-5.5, 0.5, 0, 2.6, 3.8, 9.6, cliff);
      b.box(-5.6, 4.3, 0, 2.4, 0.55, 9.2, 0x15803d);
      b.box(5.5, 0.5, 0, 2.6, 3.8, 9.6, darkCliff);
      b.box(5.6, 4.3, 0, 2.4, 0.55, 9.2, 0x166534);
      // Twin 105 m crimson-and-silver suspension bridge towers!
      for (const tx of [-3.3, 3.3]) {
        b.box(tx, 0.5, -1.25, 0.72, 8.8, 0.72, crimson);
        b.box(tx, 0.5, 1.25, 0.72, 8.8, 0.72, crimson);
        b.box(tx, 8.6, 0, 0.65, 0.6, 2.9, steel);
        b.box(tx, 6.2, 0, 0.55, 0.5, 2.6, steel);
        b.box(tx, 3.2, 0, 0.55, 0.5, 2.6, steel);
      }
      // High-clearance 520 m steel truss deck spanning the Congo gorge
      b.box(0, 3.7, 0, 12.8, 0.65, 2.3, 0x334155);
      b.box(0, 4.35, 0, 12.8, 0.16, 1.9, 0x94a3b8);
      // Sweeping parabolic catenary main cables & vertical suspender rods
      for (let i = -5; i <= 5; i++) {
        const x = i * 0.62;
        const cableY = 4.9 + (x * x) / 3.1;
        b.box(x, cableY, -1.25, 0.52, 0.26, 0.24, steel);
        b.box(x, cableY, 1.25, 0.52, 0.26, 0.24, steel);
        const dropH = Math.max(0.3, cableY - 4.3);
        b.box(x, 4.3, -1.25, 0.12, dropH, 0.12, 0xe2e8f0);
        b.box(x, 4.3, 1.25, 0.12, dropH, 0.12, 0xe2e8f0);
      }
      // Backstay cables descending from towers to granite cliffs
      for (const side of [-1, 1]) {
        for (let k = 1; k <= 3; k++) {
          const bx = side * (3.3 + k * 0.7);
          const by = 8.9 - k * 1.45;
          b.box(bx, by, -1.25, 0.55, 0.24, 0.22, steel);
          b.box(bx, by, 1.25, 0.55, 0.24, 0.22, steel);
        }
      }
      // Ocean cargo vessel sailing cleanly beneath the high Matadi span!
      b.box(0, 0.62, 2.6, 1.4, 0.55, 3.4, 0x991b1b);
      b.box(0, 1.17, 2.2, 1.1, 0.55, 1.8, 0xf59e0b);
      b.box(0, 1.17, 3.5, 1.0, 0.95, 0.8, 0xf8fafc);
      return true;
    }

    case 'cd11zongofalls': {
      // Emerald Inkisi rainforest plunge pool & canyon floor
      const basalt = 0x292524;
      const darkBasalt = 0x1c1917;
      const moss = 0x15803d;
      b.box(0, 0, 0, 12.8, 0.55, 11.6, 0x0f766e);
      b.box(0, 0.52, 2.0, 11.8, 0.14, 6.2, 0x14b8a6, { opacity: 0.82 });
      // Sheer 65 m black basalt amphitheater cliffs
      b.box(0, 0.55, -3.5, 11.6, 7.6, 3.6, basalt);
      b.box(-4.8, 0.55, 0.4, 2.8, 6.2, 5.8, darkBasalt);
      b.box(4.8, 0.55, 0.4, 2.8, 5.8, 5.8, darkBasalt);
      // Lush emerald rainforest canopy crowning the cliff rim
      b.box(0, 8.15, -3.6, 11.8, 0.7, 3.8, moss);
      b.box(-4.8, 6.75, 0.4, 3.0, 0.65, 5.8, 0x166534);
      b.box(4.8, 6.35, 0.4, 3.0, 0.65, 5.8, 0x166534);
      // Roaring 65 m double-veil whitewater cataracts plunging off the basalt lip!
      b.box(-1.5, 0.75, -1.45, 2.3, 7.5, 0.62, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.92 });
      b.box(1.6, 0.75, -1.45, 1.85, 7.5, 0.58, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5, opacity: 0.9 });
      // Billowing misty spray clouds & shimmering canyon rainbow arc
      b.box(0, 0.7, -0.5, 5.8, 0.85, 2.0, 0xf8fafc, { opacity: 0.88 });
      b.box(0, 1.5, -0.3, 4.2, 0.75, 1.4, 0xffffff, { opacity: 0.6 });
      b.box(1.5, 2.9, 0.8, 2.8, 0.22, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75, opacity: 0.75 });
      b.box(1.5, 3.12, 0.8, 2.5, 0.2, 0.16, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.75, opacity: 0.75 });
      // Scenic wooden cliffside suspension footbridge across the canyon
      b.box(0, 4.3, 2.4, 7.4, 0.28, 0.95, 0x92400e);
      b.box(0, 4.85, 1.98, 7.4, 0.14, 0.14, 0xd97706);
      b.box(0, 4.85, 2.82, 7.4, 0.14, 0.14, 0xd97706);
      // Emergent rainforest trees along canyon rim
      for (const [tx, ty, tz] of [
        [-4.2, 8.85, -3.6],
        [4.2, 8.85, -3.6],
        [-4.8, 7.4, 1.4],
        [4.8, 7.0, 1.4],
      ]) {
        b.box(tx, ty, tz, 0.42, 1.9, 0.42, 0x78350f);
        b.box(tx, ty + 1.8, tz, 2.1, 0.9, 2.1, 0x22c55e);
      }
      return true;
    }

    case 'cd11okapiituri': {
      // Primeval Ituri equatorial forest floor & amber Epulu River
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x14532d);
      b.box(0, 0.52, -0.4, 12.2, 0.14, 2.6, 0x0f766e, { opacity: 0.85 }); // Epulu River channel
      b.box(0, 0.55, 3.2, 11.8, 0.4, 4.4, 0x166534); // Sunlit okapi forest clearing
      // Wooden Mbuti-inspired Epulu conservation shelter on right bank
      b.box(3.8, 0.95, 2.8, 2.6, 1.6, 2.2, 0x92400e);
      b.box(3.8, 2.55, 2.8, 3.1, 0.65, 2.7, 0xd97706);
      b.box(3.8, 3.2, 2.8, 1.9, 0.55, 1.7, 0xb45309);
      // HANDCRAFTED VOXEL OKAPIS (velvet chocolate bodies + unmistakable crisp zebra-striped legs!)
      for (const [ox, oz, scale] of [
        [-2.2, 3.1, 1.0],
        [0.4, 3.8, 0.85],
      ]) {
        // Striped white-and-black okapi legs
        for (const [lx, lz] of [
          [-0.65, -0.32],
          [0.65, -0.32],
          [-0.65, 0.32],
          [0.65, 0.32],
        ]) {
          b.box(ox + lx * scale, 0.95, oz + lz * scale, 0.26 * scale, 0.65 * scale, 0.26 * scale, 0xf8fafc);
          b.box(ox + lx * scale, 0.95 + 0.65 * scale, oz + lz * scale, 0.28 * scale, 0.32 * scale, 0.28 * scale, 0x1c1917);
          b.box(ox + lx * scale, 0.95 + 0.97 * scale, oz + lz * scale, 0.28 * scale, 0.28 * scale, 0.28 * scale, 0xf8fafc);
        }
        // Rich velvety chocolate-mahogany okapi torso, sloped back & giraffe neck
        b.box(ox, 0.95 + 1.25 * scale, oz, 1.85 * scale, 0.95 * scale, 0.92 * scale, 0x5c2c16);
        b.box(ox + 0.85 * scale, 0.95 + 1.95 * scale, oz, 0.52 * scale, 1.15 * scale, 0.5 * scale, 0x5c2c16);
        b.box(ox + 1.1 * scale, 0.95 + 2.95 * scale, oz, 0.72 * scale, 0.46 * scale, 0.48 * scale, 0x78350f);
        b.box(ox + 0.95 * scale, 0.95 + 3.4 * scale, oz - 0.16, 0.14, 0.36, 0.14, 0x451a03); // Ears
        b.box(ox + 0.95 * scale, 0.95 + 3.4 * scale, oz + 0.16, 0.14, 0.36, 0.14, 0x451a03);
      }
      // Cathedral-like towering buttressed Ituri Mbau rainforest giants!
      for (const [tx, tz, th] of [
        [-4.6, -3.5, 5.2],
        [-1.0, -3.8, 5.8],
        [2.6, -3.4, 5.4],
        [5.0, -2.8, 4.6],
        [-5.1, 3.6, 4.4],
      ]) {
        b.box(tx, 0.55, tz, 1.2, 1.2, 1.2, 0x57534e); // Buttress roots
        b.box(tx, 1.75, tz, 0.65, th, 0.65, 0x78350f);
        b.box(tx, 1.75 + th, tz, 3.2, 1.1, 3.0, 0x15803d);
        b.box(tx, 2.75 + th, tz, 2.2, 0.85, 2.1, 0x22c55e);
      }
      return true;
    }

    case 'cd11salongabasin': {
      // Mirror-blackwater Salonga River winding through Africa's largest rainforest
      b.box(0, 0, 0, 12.8, 0.5, 11.4, 0x0f172a);
      b.box(0, 0.48, 0.8, 12.2, 0.14, 5.2, 0x0e7490, { opacity: 0.78 });
      // Sunlit marshy mineral clearing (bai) & surrounding dense Congo Basin banks
      b.box(-3.8, 0.5, -3.2, 5.4, 0.9, 4.4, 0x14532d);
      b.box(3.4, 0.5, -3.0, 6.0, 0.9, 4.8, 0x166534);
      b.box(2.8, 0.55, 2.8, 5.2, 0.55, 4.0, 0x4d7c0f); // Marshy golden-green bai
      // Handcrafted African forest elephant wading in the Salonga marsh bai!
      const ele = 0x64748b;
      b.box(2.5, 1.1, 2.7, 0.38, 1.0, 0.38, ele);
      b.box(3.6, 1.1, 2.7, 0.38, 1.0, 0.38, ele);
      b.box(2.5, 1.1, 3.5, 0.38, 1.0, 0.38, ele);
      b.box(3.6, 1.1, 3.5, 0.38, 1.0, 0.38, ele);
      b.box(3.05, 2.1, 3.1, 1.8, 1.2, 1.25, ele);
      b.box(1.9, 2.4, 3.1, 0.85, 0.95, 1.0, ele); // Head & rounded ears
      b.box(1.35, 1.5, 3.1, 0.32, 1.25, 0.32, 0x475569); // Trunk
      b.box(1.5, 2.0, 2.78, 0.65, 0.16, 0.16, 0xfef3c7); // Ivory tusks
      b.box(1.5, 2.0, 3.42, 0.65, 0.16, 0.16, 0xfef3c7);
      // Hand-carved dugout pirogue gliding down the blackwater Salonga River
      b.box(-2.8, 0.62, 2.4, 3.6, 0.34, 0.82, 0x78350f);
      b.box(-3.6, 0.96, 2.4, 0.42, 0.72, 0.42, 0xfef3c7);
      b.box(-1.8, 0.96, 2.4, 0.42, 0.62, 0.42, 0x38bdf8);
      // Soaring multi-layered Congo Basin equatorial canopy with misty emergent crowns
      for (const [tx, tz, th] of [
        [-4.8, -3.4, 4.6],
        [-2.0, -3.8, 5.2],
        [1.4, -3.6, 5.0],
        [4.6, -3.2, 4.8],
        [5.2, 2.4, 4.0],
      ]) {
        b.box(tx, 1.4, tz, 0.56, th, 0.56, 0x78350f);
        b.box(tx, 1.4 + th, tz, 3.0, 1.1, 2.8, 0x15803d);
        b.box(tx, 2.4 + th, tz, 2.0, 0.8, 1.9, 0x22c55e);
      }
      // Drifting equatorial rainforest mist ribbons
      b.box(-1.5, 5.6, -2.5, 4.5, 0.35, 1.2, 0xf8fafc, { opacity: 0.45 });
      return true;
    }

    case 'cd11lubumbashicathedral': {
      // Sunlit Katanga plaza & blossoming purple jacaranda avenues of Lubumbashi
      const brick = 0xb91c1c;
      const warmBrick = 0xc2410c;
      const ivory = 0xfef3c7;
      const copper = 0x10b981;
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0xd6d3d1);
      b.box(0, 0.55, 0.4, 10.6, 0.22, 9.6, 0xe7e5e4);
      // Neo-Romanesque Katangan red-brick cathedral nave & pitched roof
      b.box(-0.7, 0.77, -1.2, 6.8, 4.2, 6.6, brick);
      b.box(-0.7, 4.97, -1.2, 7.2, 0.75, 7.0, 0x7c2d12);
      b.box(-0.7, 5.72, -1.2, 5.2, 0.75, 6.6, 0x9a3412);
      // Ivory limestone horizontal Neo-Romanesque banding & gable front
      b.box(-0.7, 2.5, 2.15, 6.9, 0.32, 0.24, ivory);
      b.box(-0.7, 4.6, 2.15, 6.9, 0.35, 0.24, ivory);
      b.box(-0.7, 5.0, 2.1, 4.6, 1.65, 0.45, warmBrick);
      b.box(-0.7, 6.65, 2.1, 2.4, 0.95, 0.45, ivory);
      // Arched entrance portal & glowing stained-glass rose window
      b.box(-0.7, 0.95, 2.22, 1.65, 2.1, 0.22, 0x451a03);
      b.box(-0.7, 3.6, 2.22, 1.35, 1.35, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Soaring 36 m asymmetrical brick bell tower topped by verdigris Katanga copper spire!
      b.box(3.65, 0.77, 1.15, 2.35, 6.6, 2.35, warmBrick);
      b.box(3.65, 4.6, 1.15, 2.5, 0.35, 2.5, ivory);
      b.box(3.65, 7.37, 1.15, 2.55, 0.4, 2.55, ivory);
      b.box(3.65, 5.8, 2.36, 0.85, 1.3, 0.16, 0x1e293b); // Belfry louver
      b.box(3.65, 7.77, 1.15, 1.9, 1.45, 1.9, copper); // Patina copper steeple base
      b.box(3.65, 9.22, 1.15, 1.15, 1.45, 1.15, 0x059669);
      b.box(3.65, 10.67, 1.15, 0.45, 1.2, 0.45, copper);
      b.box(3.65, 11.87, 1.15, 0.22, 0.85, 0.22, 0xf59e0b); // Golden cross
      // Blossoming purple jacaranda trees framing Lubumbashi square
      for (const [jx, jz] of [
        [-4.9, 3.6],
        [4.9, 3.6],
        [-5.1, -2.5],
      ]) {
        b.box(jx, 0.55, jz, 0.34, 1.9, 0.34, 0x78350f);
        b.box(jx, 2.45, jz, 1.9, 1.0, 1.9, 0x9333ea);
        b.box(jx, 3.35, jz, 1.25, 0.65, 1.25, 0xc084fc);
      }
      return true;
    }

    case 'cd11mountstanley': {
      // Surreal Afro-alpine heather & moss slopes of the Rwenzori Mountains
      const granite = 0x334155;
      const darkRock = 0x1e293b;
      const ice = 0xbae6fd;
      const snow = 0xf8fafc;
      b.box(0, 0, 0, 12.8, 0.6, 11.6, 0x14532d);
      b.box(0, 0.6, -0.4, 11.4, 1.3, 10.0, 0x166534);
      // Uplifted Precambrian crystalline granite massif
      b.box(0, 1.9, -0.6, 9.8, 2.0, 8.2, darkRock);
      b.box(-0.6, 3.9, -0.8, 7.6, 2.2, 6.2, granite);
      // Twin jagged alpine horns — Margherita Peak (5,109 m) & Alexandra Peak!
      b.box(-1.6, 6.1, -0.9, 3.8, 2.6, 3.4, darkRock);
      b.box(-1.7, 8.7, -0.9, 2.4, 2.1, 2.2, snow); // Margherita equatorial glacier cap
      b.box(-1.7, 10.8, -0.9, 1.2, 1.2, 1.1, ice, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      b.box(2.1, 6.1, -1.2, 3.2, 2.1, 3.0, granite);
      b.box(2.2, 8.2, -1.2, 2.0, 1.5, 1.9, snow); // Alexandra snow peak
      // Hanging blue-white equatorial glacier tongue spilling down the saddle
      b.box(0.2, 5.2, 0.8, 2.4, 2.6, 1.5, ice, { emissive: 0x7dd3fc, emissiveIntensity: 0.3 });
      b.box(0.2, 4.1, 1.8, 1.8, 1.2, 1.2, snow);
      // Swirling silver equatorial cloud collar ("Mountains of the Moon")
      b.box(-4.2, 4.6, 2.2, 3.4, 0.55, 1.8, 0xf8fafc, { opacity: 0.65 });
      b.box(3.9, 5.0, 2.4, 3.2, 0.55, 1.8, 0xf8fafc, { opacity: 0.65 });
      // Surreal Afro-alpine Giant Lobelia spires in foreground
      for (const [lx, lz] of [
        [-4.2, 3.6],
        [-2.5, 4.2],
        [2.6, 4.0],
        [4.5, 3.3],
      ]) {
        b.box(lx, 0.6, lz, 0.9, 0.55, 0.9, 0x4d7c0f);
        b.box(lx, 1.15, lz, 0.34, 1.9, 0.34, 0x84cc16);
      }
      return true;
    }

    // ==========================================
    // 🇨🇲 CAMEROON (+8)
    // ==========================================
    case 'cm11reunification': {
      // Verdant Plateau Atemengue fountain plaza in Yaoundé
      const beige = 0xe7e5e4;
      const warmStone = 0xd6d3d1;
      const bronze = 0x92400e;
      const gold = 0xf59e0b;
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x15803d);
      b.box(0, 0.55, 0, 10.2, 0.35, 9.2, 0xcbd5e1);
      // Circular fountain basin beneath the spiral monument
      b.box(1.1, 0.9, -0.4, 5.4, 0.55, 5.4, warmStone);
      b.box(1.1, 1.4, -0.4, 4.6, 0.14, 4.6, 0x38bdf8, { opacity: 0.85 });
      // ICONIC SPIRALING TWIN-HELIX REUNIFICATION TOWER rising in ascending coils!
      b.box(1.1, 1.45, -0.4, 2.2, 1.3, 2.2, warmStone);
      for (let i = 0; i < 10; i++) {
        const angle = i * 0.65;
        const r = Math.max(0.35, 1.35 - i * 0.09);
        const y = 2.7 + i * 0.78;
        const hx1 = 1.1 + Math.cos(angle) * r;
        const hz1 = -0.4 + Math.sin(angle) * r;
        const hx2 = 1.1 + Math.cos(angle + Math.PI) * r;
        const hz2 = -0.4 + Math.sin(angle + Math.PI) * r;
        b.box(hx1, y, hz1, 0.88, 0.95, 0.88, i % 2 === 0 ? beige : warmStone);
        b.box(hx2, y, hz2, 0.88, 0.95, 0.88, i % 2 === 0 ? warmStone : 0xfef3c7);
      }
      // Unified golden twin-flame crown atop the spiral tower
      b.box(1.1, 10.5, -0.4, 1.25, 1.15, 1.25, gold, { emissive: 0xd97706, emissiveIntensity: 0.75 });
      b.box(1.1, 11.65, -0.4, 0.52, 1.1, 0.52, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Stepped ceremonial plinth & bronze statue of the Elder holding five children
      b.box(-3.1, 0.9, 1.2, 2.8, 1.45, 2.8, warmStone);
      b.box(-3.1, 2.35, 1.2, 1.35, 2.6, 1.15, bronze);
      b.box(-3.1, 4.95, 1.2, 0.85, 0.85, 0.85, 0xb45309);
      b.box(-3.1, 4.1, 1.2, 2.4, 0.45, 0.5, bronze); // Outstretched arms holding torch
      b.box(-3.1, 5.75, 1.2, 0.42, 0.75, 0.42, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Yaoundé tropical garden trees
      for (const [tx, tz] of [
        [-4.8, -3.5],
        [4.9, -3.5],
        [4.8, 3.6],
      ]) {
        b.box(tx, 0.55, tz, 0.34, 2.1, 0.34, 0x78350f);
        b.box(tx, 2.65, tz, 1.75, 0.9, 1.75, 0x16a34a);
      }
      return true;
    }

    case 'cm11basilicamvole': {
      // Verdant Mvolyé Hilltop overlooking Yaoundé
      const white = 0xf8fafc;
      const terra = 0xc2410c;
      const copper = 0xd97706;
      const darkRoof = 0x7c2d12;
      b.box(0, 0, 0, 12.6, 0.6, 11.4, 0x15803d);
      b.box(0, 0.6, 0, 10.6, 0.65, 9.6, 0xd6d3d1); // Hilltop stone parvis
      b.box(0, 1.25, 0, 8.6, 0.45, 8.6, 0xe7e5e4);
      // Circular modernist African basilica drum
      b.box(0, 1.7, 0, 6.2, 3.2, 6.2, 0xfef3c7);
      b.box(0, 1.7, 0, 7.2, 2.8, 4.4, 0xfef3c7);
      b.box(0, 1.7, 0, 4.4, 2.8, 7.2, 0xfef3c7);
      // Warm stained-glass sanctuary portals
      b.box(0, 1.9, 3.65, 1.8, 2.1, 0.16, 0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      // TWELVE MONUMENTAL WHITE EXTERIOR PILLARS symbolizing the Twelve Apostles!
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const px = Math.cos(ang) * 4.05;
        const pz = Math.sin(ang) * 4.05;
        b.box(px, 1.7, pz, 0.46, 4.4, 0.46, white);
      }
      // Dramatic steep ribbed conical royal-hut Basilica roof!
      b.box(0, 4.9, 0, 8.8, 0.75, 8.8, terra);
      b.box(0, 5.65, 0, 7.2, 1.15, 7.2, darkRoof);
      b.box(0, 6.8, 0, 5.4, 1.35, 5.4, terra);
      b.box(0, 8.15, 0, 3.6, 1.35, 3.6, darkRoof);
      b.box(0, 9.5, 0, 2.0, 1.15, 2.0, copper);
      // Glowing lantern crown & summit cross
      b.box(0, 10.65, 0, 1.15, 0.85, 1.15, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      b.box(0, 11.5, 0, 0.24, 1.45, 0.24, 0xf59e0b);
      b.box(0, 12.25, 0, 0.95, 0.22, 0.22, 0xf59e0b);
      return true;
    }

    case 'cm11doualapagoda': {
      // Shaded Bonanjo tropical courtyard of Douala's historic Bell Kings Palace ("La Pagode")
      const cream = 0xfef3c7;
      const white = 0xf8fafc;
      const roof = 0xb91c1c;
      const darkRoof = 0x7f1d1d;
      const teak = 0x78350f;
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x166534);
      b.box(0, 0.55, 0.5, 10.4, 0.3, 9.2, 0xe7e5e4);
      // Ground-floor arched Afro-German colonial colonnade base
      b.box(0, 0.85, -0.4, 7.8, 2.6, 5.6, cream);
      for (const ax of [-2.8, -1.4, 0, 1.4, 2.8]) {
        b.box(ax, 1.05, 2.45, 0.88, 1.85, 0.16, 0x1e293b);
      }
      // First wide overhanging upturned Pagoda roof eaves!
      b.box(0, 3.45, -0.4, 9.2, 0.55, 7.0, roof);
      b.box(0, 3.85, -0.4, 9.6, 0.25, 7.4, darkRoof); // Upturned outer eave flare
      // Second story teak wrap-around veranda & carved balconies
      b.box(0, 4.1, -0.4, 6.2, 2.2, 4.4, white);
      b.box(0, 4.1, 1.9, 6.6, 0.7, 0.22, teak); // Carved wooden balustrade
      for (const bx of [-2.1, 0, 2.1]) {
        b.box(bx, 4.7, 1.85, 0.9, 1.15, 0.16, 0x451a03);
      }
      // Second overhanging upturned Pagoda roof tier
      b.box(0, 6.3, -0.4, 7.8, 0.55, 5.8, roof);
      b.box(0, 6.7, -0.4, 8.2, 0.25, 6.2, darkRoof);
      // Third upper royal belvedere pavilion & steep pagoda crown!
      b.box(0, 6.95, -0.4, 4.2, 1.65, 3.2, cream);
      b.box(0, 8.6, -0.4, 5.4, 0.55, 4.2, roof);
      b.box(0, 9.15, -0.4, 3.2, 0.75, 2.6, darkRoof);
      b.box(0, 9.9, -0.4, 1.4, 0.7, 1.2, roof);
      b.box(0, 10.6, -0.4, 0.26, 0.85, 0.26, 0xf59e0b); // Royal spire finial
      // Coastal Douala royal palms
      for (const [px, pz] of [
        [-4.9, 3.6],
        [4.9, 3.6],
      ]) {
        b.box(px, 0.55, pz, 0.34, 2.8, 0.34, teak);
        b.box(px, 3.35, pz, 1.75, 0.5, 1.75, 0x16a34a);
      }
      return true;
    }

    case 'cm11bafutpalace': {
      // Ceremonial stone plaza of the Fon of Bafut in the emerald Grassfields
      const thatch = 0xd97706;
      const darkThatch = 0x92400e;
      const bamboo = 0x78350f;
      const brick = 0xb91c1c;
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x15803d);
      b.box(0, 0.55, 0.2, 10.8, 0.35, 9.4, 0xa8a29e); // Sacred cobbled plaza
      // SACRED ACHUM SHRINE: stone plinth, carved totemic pillars & towering pyramidal thatch roof!
      b.box(-1.8, 0.9, -0.8, 5.2, 0.7, 5.2, 0x78716c);
      b.box(-1.8, 1.6, -0.8, 3.6, 2.2, 3.6, bamboo);
      // Carved wooden Grassfields totemic porch columns
      for (const tx of [-3.3, -2.3, -1.3, -0.3]) {
        b.box(tx, 1.6, 1.15, 0.32, 2.2, 0.32, 0x451a03);
      }
      // Towering multi-stepped pyramidal bamboo-and-grass Achum roof!
      b.box(-1.8, 3.8, -0.8, 5.8, 0.95, 5.8, thatch);
      b.box(-1.8, 4.75, -0.8, 4.9, 1.15, 4.9, darkThatch);
      b.box(-1.8, 5.9, -0.8, 3.9, 1.25, 3.9, thatch);
      b.box(-1.8, 7.15, -0.8, 2.9, 1.25, 2.9, darkThatch);
      b.box(-1.8, 8.4, -0.8, 1.9, 1.2, 1.9, thatch);
      b.box(-1.8, 9.6, -0.8, 0.95, 1.0, 0.95, darkThatch);
      b.box(-1.8, 10.6, -0.8, 0.42, 0.65, 0.42, 0xfef3c7); // Sacred woven finial
      // Historic early-1900s red-brick Royal Palace Guest Lodge / Museum on right
      b.box(3.4, 0.9, 1.1, 3.6, 2.5, 4.4, brick);
      b.box(3.4, 3.4, 1.1, 4.0, 0.6, 4.8, 0x475569); // Steep corrugated gable roof
      b.box(3.4, 4.0, 1.1, 2.6, 0.65, 4.4, 0x334155);
      for (const wz of [-0.1, 1.1, 2.3]) {
        b.box(1.56, 1.6, wz, 0.16, 1.15, 0.72, 0xfef3c7);
      }
      // Sacred forest trees behind the Achum
      for (const [sx, sz] of [
        [-4.8, -4.2],
        [1.8, -4.2],
      ]) {
        b.box(sx, 0.55, sz, 0.45, 2.6, 0.45, bamboo);
        b.box(sx, 3.15, sz, 2.3, 1.2, 2.3, 0x166534);
      }
      return true;
    }

    case 'cm11ekomnkam': {
      // Turquoise mist-filled volcanic gorge below Cameroon's 80 m Ekom-Nkam Twin Falls
      const basalt = 0x292524;
      const darkBasalt = 0x1c1917;
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x0f766e);
      b.box(0, 0.52, 2.2, 12.0, 0.14, 5.8, 0x14b8a6, { opacity: 0.85 });
      // Sheer mossy dark volcanic basalt cliffs split by a central rock spur
      b.box(0, 0.55, -3.5, 11.8, 7.8, 3.6, basalt);
      b.box(0.2, 0.55, -1.6, 1.8, 7.5, 1.6, darkBasalt); // Central rock divider between twin falls!
      b.box(-5.0, 0.55, 0.2, 2.4, 6.2, 5.4, darkBasalt);
      b.box(5.0, 0.55, 0.2, 2.4, 6.0, 5.4, darkBasalt);
      b.box(0, 8.35, -3.6, 12.0, 0.65, 3.8, 0x15803d); // Lush highland jungle top
      // TWIN 80 m WATERFALLS — broader "male" cascade on left, slender "female" veil on right!
      b.box(-2.2, 0.75, -1.5, 2.6, 7.7, 0.62, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.92 });
      b.box(2.35, 0.75, -1.5, 1.35, 7.7, 0.58, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5, opacity: 0.92 });
      // Foaming twin plunge splashes & floating jungle mist
      b.box(-2.2, 0.7, -0.5, 3.6, 0.75, 1.8, 0xf8fafc, { opacity: 0.9 });
      b.box(2.35, 0.7, -0.5, 2.5, 0.65, 1.5, 0xf8fafc, { opacity: 0.9 });
      b.box(0, 1.45, 0.2, 5.4, 0.6, 1.2, 0xffffff, { opacity: 0.55 });
      // Towering emerald bamboo groves framing the Melong jungle amphitheater!
      for (const [bx, bz, bh] of [
        [-4.6, 3.4, 4.4],
        [-3.8, 4.0, 3.8],
        [4.5, 3.2, 4.5],
        [3.7, 3.9, 3.9],
        [-4.2, -4.0, 3.2],
        [4.2, -4.0, 3.4],
      ]) {
        const baseY = bz < 0 ? 8.95 : 0.55;
        b.box(bx, baseY, bz, 0.22, bh, 0.22, 0x4d7c0f);
        b.box(bx + 0.32, baseY, bz, 0.2, bh * 0.9, 0.2, 0x65a30d);
        b.box(bx, baseY + bh, bz, 1.35, 0.65, 1.35, 0x22c55e);
      }
      return true;
    }

    case 'cm11oudjila': {
      // Sun-baked Mandara Mountains granite boulder ridge of Oudjila (Far North Cameroon)
      const granite = 0x78716c;
      const warmRock = 0xa8a29e;
      const dryStone = 0xb45309;
      const straw = 0xf59e0b;
      const darkStraw = 0xd97706;
      b.box(0, 0, 0, 12.8, 0.6, 11.4, 0xa16207);
      b.box(0, 0.6, -0.5, 11.0, 1.25, 9.6, granite);
      b.box(0, 1.85, -1.0, 8.8, 1.35, 7.6, warmRock);
      b.box(0, 3.2, -1.5, 6.4, 1.15, 5.4, granite);
      // Winding defensive dry-stone terrace walls hugging the hillside
      b.box(0, 1.85, 3.4, 9.4, 0.95, 0.55, dryStone);
      b.box(-4.2, 3.2, 1.4, 0.55, 0.95, 4.4, dryStone);
      b.box(4.2, 3.2, 1.4, 0.55, 0.95, 4.4, dryStone);
      // CLUSTER OF PODOKO ROYAL CIRCULAR DRY-STONE HUTS WITH STEEP CONICAL STRAW ROOFS!
      for (const [hx, hy, hz, hw, hh] of [
        [0.0, 4.35, -1.6, 2.5, 1.7], // Chief's central summit hut
        [-2.7, 3.2, -1.1, 2.0, 1.5],
        [2.7, 3.2, -1.1, 2.0, 1.5],
        [-2.3, 1.85, 1.5, 1.9, 1.4],
        [2.4, 1.85, 1.4, 1.9, 1.4],
        [0.1, 1.85, 1.9, 1.6, 1.3],
      ]) {
        b.box(hx, hy, hz, hw, hh, hw, dryStone);
        b.box(hx, hy + hh, hz, hw + 0.55, 0.75, hw + 0.55, straw);
        b.box(hx, hy + hh + 0.75, hz, hw - 0.15, 0.85, hw - 0.15, darkStraw);
        b.box(hx, hy + hh + 1.6, hz, Math.max(0.55, hw - 0.95), 0.75, Math.max(0.55, hw - 0.95), straw);
      }
      // Sculpted clay millet granary dome & Mandara mountain boulder accents
      b.box(-4.6, 0.6, 3.6, 1.6, 1.25, 1.5, warmRock);
      b.box(4.8, 0.6, 3.5, 1.8, 1.35, 1.6, granite);
      return true;
    }

    case 'cm11lamidat': {
      // Cool Adamaoua highland red-earth plaza of the Ngaoundéré Lamidat Royal Palace
      const ochre = 0xd97706;
      const mud = 0xb45309;
      const cream = 0xfef3c7;
      const thatch = 0xca8a04;
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xa16207);
      b.box(0, 0.55, 0.3, 11.2, 0.25, 9.6, 0xd6d3d1);
      // Encircling Fulani Lamidat ochre clay palace walls with crenellated peaks
      b.box(0, 0.8, -3.6, 9.8, 2.3, 0.7, ochre);
      b.box(-4.6, 0.8, -0.4, 0.7, 2.3, 6.4, ochre);
      b.box(4.6, 0.8, -0.4, 0.7, 2.3, 6.4, ochre);
      b.box(-2.9, 0.8, 2.6, 3.6, 2.3, 0.7, ochre);
      b.box(2.9, 0.8, 2.6, 3.6, 2.3, 0.7, ochre);
      // Monumental sculpted earthen front entrance gatehouse!
      b.box(0, 0.8, 2.65, 2.8, 3.6, 1.3, mud);
      b.box(0, 1.0, 3.32, 1.35, 1.9, 0.16, 0x291509);
      b.box(-1.2, 4.4, 2.65, 0.55, 0.75, 0.55, cream);
      b.box(1.2, 4.4, 2.65, 0.55, 0.75, 0.55, cream);
      // ICONIC GIANT CONICAL THATCHED JAWLERU ROYAL AUDIENCE DOME!
      b.box(-1.3, 0.8, -0.7, 4.6, 2.4, 4.6, mud);
      b.box(-1.3, 3.2, -0.7, 5.4, 0.95, 5.4, thatch);
      b.box(-1.3, 4.15, -0.7, 4.3, 1.15, 4.3, 0xa16207);
      b.box(-1.3, 5.3, -0.7, 3.0, 1.2, 3.0, thatch);
      b.box(-1.3, 6.5, -0.7, 1.65, 1.1, 1.65, 0xa16207);
      b.box(-1.3, 7.6, -0.7, 0.55, 0.75, 0.55, cream);
      // Adjacent white-and-ochre Ngaoundéré Lamidat Grand Mosque minaret on right
      b.box(3.1, 0.8, -1.6, 2.1, 5.2, 2.1, cream);
      b.box(3.1, 6.0, -1.6, 2.35, 0.35, 2.35, ochre);
      b.box(3.1, 6.35, -1.6, 1.5, 2.1, 1.5, cream);
      b.box(3.1, 8.45, -1.6, 1.1, 0.85, 1.1, 0x10b981);
      b.box(3.1, 9.3, -1.6, 0.22, 0.85, 0.22, 0xf59e0b);
      return true;
    }

    case 'cm11lobekebai': {
      // Sunlit mineral-rich marshy forest clearing (bai) inside Cameroon's UNESCO Lobéké Rainforest
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x14532d);
      b.box(0.8, 0.55, 1.2, 7.8, 0.25, 6.2, 0x84cc16); // Sunlit marsh grass bai
      b.box(1.1, 0.72, 1.5, 5.4, 0.14, 3.2, 0x0ea5e9, { opacity: 0.82 }); // Sparkling salt-lick stream
      // ELEVATED TIMBER CANOPY VIEWING MIRADOR (WATCHTOWER) overlooking the bai!
      const timber = 0x92400e;
      const wood = 0xb45309;
      for (const [px, pz] of [
        [-4.6, -1.6],
        [-2.8, -1.6],
        [-4.6, 0.2],
        [-2.8, 0.2],
      ]) {
        b.box(px, 0.55, pz, 0.3, 4.4, 0.3, timber);
      }
      b.box(-3.7, 4.95, -0.7, 2.6, 0.32, 2.6, wood); // Observation deck floor
      b.box(-3.7, 5.27, 0.55, 2.6, 0.65, 0.16, 0xd97706); // Viewing rail
      b.box(-3.7, 6.85, -0.7, 3.0, 0.45, 3.0, 0xca8a04); // Thatched mirador roof
      // Handcrafted Western Lowland Silverback Gorilla & Forest Elephant in the bai!
      // Silverback Gorilla on foreground marsh bank
      b.box(-0.9, 0.8, 3.5, 1.05, 1.15, 0.85, 0x1e293b);
      b.box(-0.9, 1.25, 3.15, 0.95, 0.72, 0.35, 0xcbd5e1); // Silver saddle back!
      b.box(-0.9, 1.95, 3.65, 0.65, 0.6, 0.6, 0x0f172a);
      // Forest Elephant drinking at the mineral stream
      const ele = 0x64748b;
      b.box(2.3, 0.8, 1.3, 1.75, 1.35, 1.15, ele);
      b.box(1.2, 1.1, 1.3, 0.75, 0.9, 0.9, ele);
      b.box(0.75, 0.75, 1.3, 0.28, 0.95, 0.28, 0x475569);
      b.box(0.85, 1.05, 1.05, 0.55, 0.14, 0.14, 0xfef3c7);
      // Towering Sangha Trinational rainforest perimeter canopy
      for (const [tx, tz, th] of [
        [-4.6, -4.0, 5.2],
        [-1.0, -4.1, 5.6],
        [2.6, -3.9, 5.2],
        [5.1, -2.5, 4.8],
        [5.1, 3.4, 4.4],
      ]) {
        b.box(tx, 0.55, tz, 0.55, th, 0.55, 0x78350f);
        b.box(tx, 0.55 + th, tz, 3.1, 1.15, 2.9, 0x15803d);
        b.box(tx, 1.65 + th, tz, 2.0, 0.8, 1.9, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇾🇪 YEMEN (+8)
    // ==========================================
    case 'ye11seiyunpalace': {
      // Golden Wadi Hadhramaut desert oasis & emerald date palm base
      const white = 0xf8fafc;
      const cream = 0xfef3c7;
      const sand = 0xd97706;
      const win = 0x1e293b;
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xe5c08b);
      b.box(0, 0.55, -0.6, 10.6, 0.65, 8.2, 0xd6d3d1); // Stepped citadel terrace
      // ICONIC FIVE-STORY SNOW-WHITE LIMEWASHED HADHRAMI MUD-BRICK PALACE!
      b.box(0, 1.2, -0.8, 8.8, 3.6, 5.6, white);
      b.box(0, 4.8, -0.8, 7.6, 2.2, 4.8, cream);
      b.box(0, 7.0, -0.8, 5.2, 1.4, 3.6, white); // Upper royal pavilion
      // Four sweeping tapered snow-white corner fortress towers!
      for (const [tx, tz] of [
        [-4.4, 1.9],
        [4.4, 1.9],
        [-4.4, -3.5],
        [4.4, -3.5],
      ]) {
        b.box(tx, 1.2, tz, 2.1, 4.4, 2.1, white);
        b.box(tx, 5.6, tz, 1.75, 2.4, 1.75, cream);
        b.box(tx, 8.0, tz, 1.45, 0.65, 1.45, white);
        b.box(tx, 8.65, tz, 0.42, 0.55, 0.42, 0xf59e0b); // Corner merlon finial
      }
      // Rhythmic tiers of arched Hadhrami palace windows & turquoise-trimmed portal
      for (const wy of [2.1, 3.6, 5.4]) {
        for (const wx of [-2.8, -1.4, 0, 1.4, 2.8]) {
          b.box(wx, wy, 2.04, 0.62, 0.85, 0.14, win);
        }
      }
      b.box(0, 1.35, 2.1, 1.65, 1.85, 0.18, 0x0284c7); // Royal painted wooden doorway
      // Stepped white parapet merlons along upper roofline
      for (let mx = -2.2; mx <= 2.2; mx += 1.1) {
        b.box(mx, 8.4, 1.0, 0.42, 0.52, 0.42, white);
      }
      // Hadhramaut oasis date palms & sandstone mesa backdrop accent
      for (const [px, pz] of [
        [-5.2, 4.1],
        [5.2, 4.1],
        [-2.8, 4.4],
      ]) {
        b.box(px, 0.55, pz, 0.3, 2.4, 0.3, sand);
        b.box(px, 2.95, pz, 1.65, 0.5, 1.65, 0x15803d);
      }
      return true;
    }

    case 'ye11almuhdhar': {
      // Oasis town of Tarim in Wadi Hadhramaut
      const white = 0xf8fafc;
      const lime = 0xf1f5f9;
      const ochre = 0xd97706;
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0xe5c08b);
      b.box(0, 0.55, 0.2, 10.6, 0.35, 9.4, 0xd6d3d1);
      // Tranquil whitewashed Hadhrami courtyard mosque & fluted white domes
      b.box(-1.6, 0.9, 0.2, 6.8, 2.5, 6.2, lime);
      for (const ax of [-3.8, -2.4, -1.0, 0.4]) {
        b.box(ax, 1.1, 3.35, 0.85, 1.5, 0.16, 0x1e293b);
      }
      b.box(-2.4, 3.4, -0.4, 2.4, 1.35, 2.4, white);
      b.box(-2.4, 4.75, -0.4, 1.4, 0.8, 1.4, lime);
      b.box(0.2, 3.4, 1.2, 1.8, 1.0, 1.8, white);
      // WORLD'S TALLEST MUD-BRICK MINARET (53 m Al-Muhdhar Square Tapered White Tower)!
      b.box(2.8, 0.9, -1.1, 2.9, 3.2, 2.9, white);
      b.box(2.8, 4.1, -1.1, 3.15, 0.32, 3.15, ochre); // Terracotta string course
      b.box(2.8, 4.42, -1.1, 2.45, 3.2, 2.45, lime);
      b.box(2.8, 7.62, -1.1, 2.7, 0.32, 2.7, ochre);
      b.box(2.8, 7.94, -1.1, 1.95, 2.9, 1.95, white);
      b.box(2.8, 10.84, -1.1, 2.2, 0.32, 2.2, ochre);
      b.box(2.8, 11.16, -1.1, 1.45, 1.65, 1.45, lime);
      b.box(2.8, 12.81, -1.1, 1.1, 0.9, 1.1, white); // Domed summit cap
      b.box(2.8, 13.71, -1.1, 0.22, 0.95, 0.22, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      // Narrow dark ventilation slits climbing the square adobe shaft
      for (const sy of [2.5, 5.6, 9.0, 11.6]) {
        b.box(2.8, sy, 0.38 - (sy - 2.5) * 0.06, 0.34, 0.85, 0.16, 0x1e293b);
      }
      // Tarim oasis date palms
      for (const [px, pz] of [
        [-4.9, 4.0],
        [4.9, 3.6],
      ]) {
        b.box(px, 0.55, pz, 0.3, 2.3, 0.3, 0x78350f);
        b.box(px, 2.85, pz, 1.6, 0.45, 1.6, 0x15803d);
      }
      return true;
    }

    case 'ye11adencisterns': {
      // Dramatic black volcanic crater ravine of Jabal Shamsan in Aden
      const basalt = 0x1c1917;
      const darkRock = 0x292524;
      const qadad = 0xf8fafc;
      const water = 0x0284c7;
      b.box(0, 0, 0, 12.8, 0.55, 11.4, darkRock);
      // Towering jagged black volcanic ravine walls enclosing the cisterns
      b.box(0, 0.55, -4.1, 12.4, 7.6, 2.8, basalt);
      b.box(-2.4, 8.15, -4.2, 5.6, 2.0, 2.2, darkRock);
      b.box(3.0, 8.15, -4.2, 4.8, 1.5, 2.2, basalt);
      b.box(-5.2, 0.55, -0.4, 2.4, 5.8, 7.4, darkRock);
      b.box(5.2, 0.55, -0.4, 2.4, 5.2, 7.4, basalt);
      // CASCADING WHITE QADAD LIME-PLASTERED HIMYARITE WATER TANKS!
      // Upper circular canyon reservoir
      b.box(0, 3.8, -2.0, 5.6, 1.4, 2.6, qadad);
      b.box(0, 4.95, -2.0, 4.8, 0.25, 1.9, water, { opacity: 0.88 });
      // Middle grand stepped cistern tank
      b.box(-0.6, 2.2, 0.6, 6.8, 1.6, 3.0, qadad);
      b.box(-0.6, 3.55, 0.6, 5.8, 0.25, 2.2, 0x0ea5e9, { opacity: 0.88 });
      // Lower wide terraced collection basin
      b.box(0.4, 0.55, 3.4, 7.6, 1.55, 3.2, qadad);
      b.box(0.4, 1.85, 3.4, 6.6, 0.25, 2.4, 0x38bdf8, { opacity: 0.88 });
      // White stone spillway chutes & cliffside arched footbridge + stairs
      b.box(-0.3, 3.1, -0.7, 1.2, 1.9, 0.55, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      b.box(0.4, 1.6, 2.0, 1.3, 1.8, 0.55, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      b.box(3.3, 2.1, 1.4, 1.2, 1.6, 3.4, 0xe7e5e4); // Stone stairway buttress
      // Rare shade trees thriving beside Aden's ancient reservoirs
      for (const [tx, ty, tz] of [
        [-4.2, 2.1, 3.8],
        [4.2, 2.1, 3.6],
      ]) {
        b.box(tx, ty, tz, 0.34, 1.9, 0.34, 0x78350f);
        b.box(tx, ty + 1.85, tz, 1.8, 0.9, 1.8, 0x15803d);
      }
      return true;
    }

    case 'ye11ashrafiya': {
      // Green terraced highland foothills of Jabal Sabir overlooking Taiz
      const stone = 0xd6d3d1;
      const ochre = 0xd97706;
      const white = 0xf8fafc;
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x166534);
      b.box(0, 0.55, -0.8, 11.4, 0.95, 9.2, 0x15803d);
      b.box(0, 1.5, -0.4, 9.6, 0.65, 7.6, stone); // Terraced mosque podium
      // 13th-century Rasulid stone prayer hall & madrasa walls
      b.box(0, 2.15, -1.2, 8.2, 3.2, 5.2, 0xfef3c7);
      b.box(0, 2.15, 1.45, 8.4, 0.45, 0.22, ochre);
      b.box(0, 5.1, 1.45, 8.4, 0.35, 0.22, ochre);
      for (const ax of [-2.8, -1.4, 0, 1.4, 2.8]) {
        b.box(ax, 2.4, 1.45, 0.85, 1.7, 0.16, 0x1e293b);
      }
      // ICONIC CLUSTER OF FLUTED WHITE RASULID DOMES!
      b.box(0, 5.35, -1.4, 3.4, 1.35, 3.4, white);
      b.box(0, 6.7, -1.4, 2.2, 1.0, 2.2, 0xf1f5f9);
      b.box(0, 7.7, -1.4, 0.22, 0.75, 0.22, 0xf59e0b);
      for (const dx of [-2.8, 2.8]) {
        b.box(dx, 5.35, -1.4, 2.0, 1.0, 2.0, white);
        b.box(dx, 6.35, -1.4, 1.15, 0.65, 1.15, 0xf1f5f9);
      }
      // TWIN GRACEFUL OCTAGONAL RASULID MINARETS with ochre geometric bands!
      for (const mx of [-3.8, 3.8]) {
        b.box(mx, 2.15, 1.2, 1.45, 4.4, 1.45, 0xfef3c7);
        b.box(mx, 6.55, 1.2, 1.75, 0.35, 1.75, ochre);
        b.box(mx, 6.9, 1.2, 1.15, 2.8, 1.15, white);
        b.box(mx, 9.7, 1.2, 1.4, 0.3, 1.4, ochre);
        b.box(mx, 10.0, 1.2, 0.9, 1.0, 0.9, white);
        b.box(mx, 11.0, 1.2, 0.2, 0.8, 0.2, 0xf59e0b);
      }
      return true;
    }

    case 'ye11queenarwa': {
      // Lush emerald rain-fed basalt spur of Jibla between two sparkling Ibb streams!
      const stone = 0xc29b61;
      const darkStone = 0x926c3b;
      const white = 0xf8fafc;
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x15803d);
      b.box(-5.2, 0.52, 0.5, 1.6, 0.14, 10.6, 0x0ea5e9, { opacity: 0.85 }); // Left mountain brook
      b.box(5.2, 0.52, 0.5, 1.6, 0.14, 10.6, 0x0ea5e9, { opacity: 0.85 }); // Right mountain brook
      // Stepped emerald mountain terraces & basalt ridge spur
      b.box(0, 0.55, -0.4, 8.6, 1.3, 9.2, 0x166534);
      b.box(0, 1.85, -0.8, 7.6, 1.25, 7.8, 0x57534e);
      // 1088 CE QUEEN ARWA STONE MOSQUE with twin asymmetric striped minarets!
      b.box(-0.6, 3.1, -1.2, 5.4, 2.8, 4.6, stone);
      b.box(-0.6, 5.9, -1.2, 2.2, 1.1, 2.2, white); // Fluted royal tomb dome
      b.box(-0.6, 7.0, -1.2, 1.15, 0.65, 1.15, 0xf1f5f9);
      // Taller eastern minaret (banded ochre & white stone)
      b.box(2.3, 3.1, -2.6, 1.45, 5.6, 1.45, stone);
      b.box(2.3, 6.6, -2.6, 1.6, 0.35, 1.6, white);
      b.box(2.3, 8.7, -2.6, 1.1, 1.1, 1.1, white);
      b.box(2.3, 9.8, -2.6, 0.2, 0.75, 0.2, 0xf59e0b);
      // Secondary western Sulayhid minaret
      b.box(-3.2, 3.1, 0.7, 1.25, 4.2, 1.25, darkStone);
      b.box(-3.2, 7.3, 0.7, 0.95, 0.85, 0.95, white);
      // Clustered Jibla golden stone tower-houses clinging to the spur
      for (const [hx, hz, hh] of [
        [-2.8, 2.7, 2.5],
        [1.9, 2.3, 2.9],
        [3.1, 0.2, 2.4],
      ]) {
        b.box(hx, 1.85, hz, 1.8, hh, 1.8, stone);
        b.box(hx, 1.85 + hh, hz, 1.9, 0.26, 1.9, white); // White qamariya trim
        b.box(hx, 2.4 + hh * 0.45, hz + 0.92, 0.65, 0.55, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      }
      return true;
    }

    case 'ye11zabidtown': {
      // Sun-baked Tihamah Red Sea coastal plain of UNESCO Zabid
      const brick = 0xb45309;
      const white = 0xf8fafc;
      const stucco = 0xfef3c7;
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xe5c08b);
      b.box(0, 0.55, 0, 11.2, 0.25, 9.8, 0xd6d3d1);
      // 7th-century Al-Asha'ir Mosque with distinctive bulbous whitewashed minaret!
      b.box(-2.2, 0.8, -1.4, 5.6, 2.6, 5.0, brick);
      b.box(-2.2, 3.4, -1.4, 5.8, 0.35, 5.2, white); // Lacelike white stucco frieze
      b.box(-2.8, 3.75, -1.8, 2.2, 1.15, 2.2, white); // Main mosque dome
      // Bulbous Tihamah domed minaret
      b.box(-4.2, 0.8, -3.0, 1.65, 4.6, 1.65, brick);
      b.box(-4.2, 5.4, -3.0, 1.9, 0.35, 1.9, white);
      b.box(-4.2, 5.75, -3.0, 1.45, 1.5, 1.45, white);
      b.box(-4.2, 7.25, -3.0, 1.7, 1.0, 1.7, 0xf1f5f9); // Bulbous dome crown
      b.box(-4.2, 8.25, -3.0, 0.85, 0.75, 0.85, white);
      // Intricate white-stucco Tihamah courtyard houses
      b.box(3.1, 0.8, -1.6, 3.4, 2.5, 4.2, stucco);
      b.box(3.1, 3.3, -1.6, 3.6, 0.45, 4.4, white);
      b.box(3.1, 1.5, 0.56, 2.4, 1.1, 0.14, white); // Carved stucco relief screen
      // Grand arched brick city portal (Bab al-Qurtub) in foreground!
      b.box(1.2, 0.8, 3.2, 5.8, 3.1, 1.35, brick);
      b.box(1.2, 0.9, 3.9, 1.85, 2.0, 0.18, 0x1c1917); // Arched city gate
      for (let cx = -1.2; cx <= 3.6; cx += 1.2) {
        b.box(cx, 3.9, 3.2, 0.55, 0.65, 0.55, white); // Crenellated stucco merlons
      }
      // Coastal Tihamah date palms
      b.box(-4.8, 0.8, 3.4, 0.32, 2.5, 0.32, 0x78350f);
      b.box(-4.8, 3.3, 3.4, 1.7, 0.5, 1.7, 0x15803d);
      return true;
    }

    case 'ye11maribdam': {
      // Sun-scorched Wadi Dhana canyon of the Ancient Kingdom of Saba (Great Dam of Marib)
      const sand = 0xd9a86c;
      const ashlar = 0xd97706;
      const darkAshlar = 0xb45309;
      const goldStone = 0xf59e0b;
      b.box(0, 0, 0, 12.8, 0.55, 11.4, sand);
      // Ancient seasonal wadi river channel & oasis irrigation canal
      b.box(0, 0.52, 0.5, 3.2, 0.14, 10.6, 0x0ea5e9, { opacity: 0.8 });
      // Earthen-and-stone ancient Sabaean embankment dike wings
      b.box(-4.4, 0.55, -2.0, 3.8, 3.2, 3.2, 0xa16207);
      b.box(4.4, 0.55, -2.0, 3.8, 3.2, 3.2, 0xa16207);
      // COLOSSAL 15 m CYCLOPEAN SABAEAN ASHLAR SLUICE GATES (North & South Towers)!
      b.box(-2.4, 0.55, -0.4, 2.6, 6.2, 4.4, ashlar);
      b.box(-2.4, 6.75, -0.4, 2.2, 1.4, 3.8, goldStone);
      b.box(2.4, 0.55, -0.4, 2.6, 5.8, 4.4, darkAshlar);
      b.box(2.4, 6.35, -0.4, 2.2, 1.25, 3.8, ashlar);
      // Precision-fitted projecting Sabaean buttress piers & stone spillway weir
      b.box(-1.05, 0.55, 0.5, 0.85, 5.2, 1.6, goldStone);
      b.box(1.05, 0.55, 0.5, 0.85, 5.0, 1.6, goldStone);
      b.box(0, 0.55, -1.6, 2.4, 2.2, 1.4, darkAshlar); // Ancient weir sill
      b.box(0, 0.7, -0.6, 2.0, 2.1, 0.45, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.4, opacity: 0.85 });
      // Carved South Arabian Musnad Royal Inscription Stele in foreground!
      b.box(4.1, 0.55, 3.2, 1.15, 2.8, 0.65, goldStone);
      b.box(4.1, 1.8, 3.55, 0.75, 1.4, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      // Legendary emerald Sabaean oasis date palms fed by the dam!
      for (const [px, pz] of [
        [-4.8, 3.4],
        [-3.2, 4.1],
        [5.1, 2.8],
      ]) {
        b.box(px, 0.55, pz, 0.3, 2.4, 0.3, 0x78350f);
        b.box(px, 2.95, pz, 1.65, 0.5, 1.65, 0x15803d);
      }
      return true;
    }

    case 'ye11arherdunes': {
      // Luminous turquoise Arabian Sea surf & snow-white beach of Arher, Socotra!
      const redCliff = 0x9a3412;
      const darkCliff = 0x7c2d12;
      const whiteSand = 0xf8fafc;
      const creamSand = 0xf1f5f9;
      b.box(0, 0, 0, 13.0, 0.5, 11.6, 0x0369a1);
      b.box(0, 0.48, 3.2, 12.4, 0.14, 4.8, 0x06b6d4, { opacity: 0.88 }); // Glowing turquoise surf
      b.box(0, 0.5, 0.8, 12.4, 0.35, 3.6, whiteSand); // Blinding-white coastal beach
      // Sheer rust-red granite coastal cliffs of northeast Socotra
      b.box(0, 0.5, -3.8, 12.4, 7.4, 3.2, redCliff);
      b.box(-3.6, 7.9, -4.0, 5.0, 1.6, 2.6, darkCliff);
      b.box(3.4, 7.9, -4.0, 5.2, 1.9, 2.6, redCliff);
      // COLOSSAL 150 m MONSOON-SCULPTED SNOW-WHITE SAND DUNES climbing straight up the red cliffs!
      b.box(1.9, 0.85, -1.0, 7.2, 1.5, 4.2, whiteSand);
      b.box(2.3, 2.35, -1.6, 5.8, 1.75, 3.4, creamSand);
      b.box(2.7, 4.1, -2.1, 4.4, 1.85, 2.6, whiteSand);
      b.box(3.1, 5.95, -2.6, 3.0, 1.7, 1.9, 0xffffff);
      // Secondary sweeping snow-white sand ridge on the left cliff
      b.box(-3.8, 0.85, -1.5, 4.2, 1.6, 3.2, creamSand);
      b.box(-4.0, 2.45, -2.0, 3.0, 1.75, 2.4, whiteSand);
      b.box(-4.2, 4.2, -2.4, 1.8, 1.5, 1.6, 0xffffff);
      // Crystal freshwater cave spring emerging from the cliff & meandering to the turquoise sea!
      b.box(-1.2, 0.85, -2.2, 1.5, 1.5, 0.45, 0x1c1917); // Dark freshwater cavern mouth
      b.box(-1.2, 0.82, 0.4, 1.35, 0.16, 4.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45, opacity: 0.9 });
      // White foaming Arabian Sea wave line & Socotra desert shrubs
      b.box(0, 0.62, 2.6, 11.8, 0.16, 0.55, 0xf8fafc, { opacity: 0.9 });
      b.box(-4.8, 0.85, 0.9, 0.95, 0.65, 0.95, 0x15803d);
      b.box(5.0, 0.85, 0.8, 0.85, 0.6, 0.85, 0x16a34a);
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
