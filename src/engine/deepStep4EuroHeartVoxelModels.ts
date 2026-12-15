import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 4 — Portugal (8), Netherlands (8), Poland (9), Austria (9) = 34 models
export function buildDeepStep4EuroHeartVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇵🇹 PORTUGAL (8)
    // ==========================================
    case 'pt4regaleira': {
      // Lush Sintra mossy forest hillside cutaway revealing the inverted 27m Initiation Well
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x1e4d2b);
      // Lower subterranean grotto pool & Templar cross chamber floor
      b.box(0.4, 0.55, 0.8, 6.4, 0.35, 5.6, 0x0f766e, { opacity: 0.9 });
      b.box(0.4, 0.9, 0.6, 2.2, 0.16, 2.2, 0xd6d3d1); // marble floor inlay
      b.box(0.4, 1.06, 0.6, 1.4, 0.08, 0.36, 0xb91c1c); // Templar cross bar
      b.box(0.4, 1.06, 0.6, 0.36, 0.08, 1.4, 0xb91c1c);
      // Cutaway limestone hillside encasing the rear & sides of the spiral well
      b.box(-3.6, 0.55, -2.0, 4.8, 6.2, 6.2, 0x57534e);
      b.box(3.8, 0.55, -2.0, 4.4, 5.4, 6.0, 0x6b7280);
      b.box(0.2, 0.55, -3.9, 6.8, 6.4, 2.6, 0x44403c);
      // Mossy Sintra terraced garden cap atop the hillside
      b.box(-3.6, 6.75, -2.0, 5.0, 0.45, 6.4, 0x15803d);
      b.box(3.8, 5.95, -2.0, 4.6, 0.45, 6.2, 0x166534);
      b.box(0.2, 6.95, -3.9, 7.0, 0.45, 2.8, 0x15803d);
      // Spiraling 9-tier stone Initiation Well colonnade descending around central shaft
      const levels = 9;
      for (let i = 0; i < levels; i++) {
        const y = 1.0 + i * 0.68;
        const angle = i * 0.72;
        const r = 2.05;
        const sx = 0.4 + Math.cos(angle) * r;
        const sz = 0.2 + Math.sin(angle) * r;
        b.box(sx, y, sz, 1.25, 0.32, 1.1, i % 2 === 0 ? 0xa8a29e : 0x78716c);
        // Mossy arcade column & stone balustrade
        b.box(sx * 0.85, y + 0.32, sz * 0.85, 0.28, 0.58, 0.28, 0x57534e);
        // Warm subterranean lantern glow at select landings
        if (i % 3 === 1) {
          b.box(sx * 0.75, y + 0.42, sz * 0.75, 0.22, 0.24, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
        }
      }
      // Upper circular stone well rim opening
      b.box(0.4, 6.95, -1.8, 4.6, 0.5, 0.65, 0xa8a29e);
      b.box(-1.6, 6.95, 0.2, 0.65, 0.5, 4.2, 0xa8a29e);
      b.box(2.4, 6.95, 0.2, 0.65, 0.5, 4.2, 0xa8a29e);
      // Neo-Manueline pinnacled Regaleira garden watchtower on the upper left terrace
      b.box(-4.1, 7.2, -2.5, 2.2, 3.6, 2.2, 0xe7e5e4);
      b.box(-4.1, 10.8, -2.5, 2.6, 0.45, 2.6, 0xd6d3d1); // corbelled parapet
      b.box(-4.1, 11.25, -2.5, 1.4, 1.4, 1.4, 0x57534e); // conical stone turret roof
      b.box(-4.1, 12.65, -2.5, 0.45, 0.8, 0.45, 0xa8a29e);
      b.box(-4.1, 8.6, -1.35, 0.55, 1.0, 0.16, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      // Grotto waterfall spilling into the emerald pond
      b.box(3.2, 1.0, 2.2, 0.75, 3.6, 0.45, 0x38bdf8, { opacity: 0.85 });
      b.box(3.2, 0.85, 2.6, 1.3, 0.25, 0.9, 0xe0f2fe);
      // Sintra cedar trees framing the estate
      for (const [tx, ty, tz] of [[-4.8, 7.2, 1.2], [4.5, 6.4, -2.8], [4.6, 6.4, 0.8]] as [number, number, number][]) {
        b.box(tx, ty, tz, 0.4, 1.9, 0.4, 0x713f12);
        b.box(tx, ty + 1.9, tz, 1.7, 1.1, 1.7, 0x166534);
        b.box(tx, ty + 3.0, tz, 1.1, 0.9, 1.1, 0x15803d);
      }
      return true;
    }

    case 'pt4obidos': {
      // Rolling Leiria green hillside base
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x3f7d3b);
      b.box(0, 0.55, -0.4, 11.2, 1.1, 9.6, 0x65a30d);
      b.box(0, 1.65, -1.1, 9.8, 1.2, 7.6, 0x84cc16);
      // Encircling crenellated medieval Óbidos stone ramparts
      const wallCol = 0xd6cfc2;
      const wallDark = 0xa89f91;
      b.box(0, 1.65, 3.8, 10.6, 2.0, 0.65, wallCol); // front wall
      b.box(-5.0, 1.65, -0.2, 0.65, 2.4, 8.2, wallCol); // west wall
      b.box(5.0, 1.65, -0.2, 0.65, 2.4, 8.2, wallCol); // east wall
      b.box(0, 2.85, -4.4, 10.4, 2.4, 0.65, wallCol); // rear wall
      // Crenellations along front rampart
      for (let x = -4.6; x <= 4.6; x += 1.15) {
        b.box(x, 3.65, 3.8, 0.55, 0.45, 0.72, wallDark);
      }
      // Porta da Vila arched gateway with blue azulejo inner niche
      b.box(0.8, 1.65, 4.1, 1.8, 2.3, 0.85, wallDark);
      b.box(0.8, 1.65, 4.5, 0.95, 1.45, 0.2, 0x1e3a8a);
      // Castelo de Óbidos hilltop stone keep & twin corner towers at the northern ridge
      b.box(0, 2.85, -2.5, 4.6, 3.4, 3.2, wallCol);
      b.box(-2.2, 2.85, -2.5, 1.4, 5.2, 1.4, wallDark); // west castle tower
      b.box(2.2, 2.85, -2.5, 1.4, 5.2, 1.4, wallDark); // east castle tower
      b.box(0, 6.25, -2.5, 2.4, 2.4, 2.2, 0xe7e5e4); // central keep
      for (const tx of [-2.2, 2.2]) {
        b.box(tx, 8.05, -2.5, 1.6, 0.45, 1.6, wallCol);
        b.box(tx, 8.5, -2.5, 0.95, 0.85, 0.95, 0xb45309);
      }
      b.box(0, 8.65, -2.5, 2.6, 0.45, 2.4, wallDark);
      // Cascading whitewashed Óbidos cottages with terracotta roofs & blue/ochre trim
      const houses: [number, number, number, number, number, number, number][] = [
        [-3.0, 2.85, 0.6, 1.9, 1.6, 1.7, 0x2563eb],
        [-0.9, 2.85, 0.3, 1.8, 1.8, 1.6, 0xeab308],
        [1.4, 2.85, 0.5, 2.0, 1.65, 1.7, 0x2563eb],
        [3.3, 2.85, 0.2, 1.6, 1.75, 1.6, 0xd97706],
        [-2.7, 1.65, 2.35, 1.8, 1.5, 1.5, 0xeab308],
        [-0.7, 1.65, 2.4, 1.6, 1.6, 1.5, 0x2563eb],
        [2.7, 1.65, 2.35, 1.9, 1.55, 1.5, 0x2563eb],
      ];
      for (const [hx, hy, hz, hw, hh, hd, trim] of houses) {
        b.box(hx, hy, hz, hw, hh, hd, 0xf8fafc); // whitewashed stucco
        b.box(hx, hy, hz + hd * 0.5 + 0.04, hw, 0.38, 0.1, trim); // blue or yellow lower stripe
        b.box(hx, hy + hh, hz, hw + 0.2, 0.55, hd + 0.2, 0xc2410c); // terracotta roof
        b.box(hx, hy + hh + 0.55, hz, hw - 0.35, 0.35, hd - 0.35, 0x9a3412);
      }
      // Vibrant magenta bougainvillea blooming along whitewashed walls
      b.box(-1.8, 2.4, 2.95, 0.75, 0.9, 0.35, 0xdb2777);
      b.box(1.9, 3.5, 1.4, 0.8, 0.85, 0.35, 0xe11d48);
      b.box(3.8, 2.5, 2.8, 0.7, 0.8, 0.35, 0xdb2777);
      return true;
    }

    case 'pt4cabodaroca': {
      // Deep Atlantic ocean base with foaming surf crashing against Cabo da Roca cliffs
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0c4a6e);
      b.box(0, 0.55, 1.6, 12.6, 0.18, 7.6, 0x0369a1);
      // Crashing white Atlantic foam along the headland base
      b.box(-1.2, 0.72, 2.9, 5.4, 0.3, 1.2, 0xe0f2fe);
      b.box(3.0, 0.72, 1.8, 3.6, 0.35, 1.4, 0xf8fafc);
      b.box(-4.2, 0.72, 1.4, 2.4, 0.3, 1.5, 0xe0f2fe);
      // Towering sheer granite Atlantic cliff headland (140m above sea)
      b.box(-0.6, 0.55, -1.6, 9.2, 2.2, 6.8, 0x57534e);
      b.box(-0.8, 2.75, -1.9, 8.2, 2.0, 5.8, 0x78716c);
      b.box(-0.8, 4.75, -2.0, 7.6, 0.55, 5.4, 0x4d7c0f); // windswept coastal scrub plateau
      b.box(2.6, 0.55, 0.2, 2.8, 3.2, 2.8, 0x57534e); // jutting western rock spur
      b.box(2.6, 3.75, 0.2, 2.2, 1.0, 2.2, 0x78716c);
      // 1772 Farol do Cabo da Roca — tiled whitewashed keeper's house
      b.box(-1.8, 5.3, -2.2, 4.8, 1.75, 2.8, 0xf8fafc);
      b.box(-1.8, 7.05, -2.2, 5.1, 0.55, 3.1, 0xc2410c); // terracotta hipped roof
      b.box(-1.8, 5.8, -0.75, 0.55, 0.65, 0.14, 0xb91c1c); // crimson shuttered windows
      b.box(-3.2, 5.8, -0.75, 0.55, 0.65, 0.14, 0xb91c1c);
      // Iconic square white lighthouse tower with scarlet cylindrical lantern dome
      b.box(-1.8, 7.6, -2.4, 1.85, 3.5, 1.85, 0xf8fafc);
      b.box(-1.8, 11.1, -2.4, 2.25, 0.35, 2.25, 0xb91c1c); // crimson gallery balcony
      b.box(-1.8, 11.45, -2.4, 1.45, 1.15, 1.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.1 }); // glowing Fresnel beacon
      b.box(-1.8, 12.6, -2.4, 1.6, 0.65, 1.6, 0xdc2626); // bright red lantern dome
      b.box(-1.8, 13.25, -2.4, 0.85, 0.45, 0.85, 0xb91c1c);
      b.box(-1.8, 13.7, -2.4, 0.24, 0.8, 0.24, 0xd4d4d8); // lightning rod
      // Cliff-edge stone monument cross with Luís de Camões plaque
      b.box(2.1, 5.3, -0.3, 1.45, 0.5, 1.45, 0xa8a29e);
      b.box(2.1, 5.8, -0.3, 0.85, 1.8, 0.85, 0xd6d3d1);
      b.box(2.1, 7.6, -0.3, 0.35, 1.25, 0.35, 0xe7e5e4);
      b.box(2.1, 8.2, -0.3, 1.05, 0.3, 0.32, 0xe7e5e4); // cross arms
      return true;
    }

    case 'pt4aveiro': {
      // Shimmering Ria de Aveiro saltwater canal framed by stone quays
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0284c7);
      b.box(0, 0.55, 0, 12.8, 0.2, 4.4, 0x38bdf8, { opacity: 0.85 }); // central canal channel
      // North & south cobbled embankments
      b.box(0, 0.55, -3.7, 12.8, 0.95, 3.6, 0xd6d3d1);
      b.box(0, 0.55, 3.7, 12.8, 0.95, 3.6, 0xd6d3d1);
      // Pastel Art Nouveau & azulejo-tiled canal townhouses on the north bank
      const facades: [number, number, number, number][] = [
        [-4.5, 2.3, 3.4, 0xfef08a], // saffron yellow
        [-2.1, 2.2, 3.9, 0x93c5fd], // azulejo sky blue
        [0.3, 2.3, 3.6, 0xfda4af], // salmon rose
        [2.7, 2.2, 4.1, 0xa7f3d0], // Art Nouveau mint
        [4.9, 2.1, 3.3, 0xf8fafc], // white with cobalt trim
      ];
      for (const [fx, fw, fh, col] of facades) {
        b.box(fx, 1.5, -4.1, fw, fh, 2.2, col);
        b.box(fx, 1.5 + fh, -4.1, fw + 0.15, 0.6, 2.4, 0xc2410c); // terracotta roof
        b.box(fx, 2.2, -2.95, fw * 0.55, 0.75, 0.14, 0x1e3a8a); // window
        b.box(fx, 3.4, -2.95, fw * 0.65, 0.25, 0.25, 0x334155); // wrought-iron balcony
      }
      // Iconic arched Aveiro pedestrian bridge draped with colorful friendship ribbons
      b.box(0, 1.5, 0, 2.0, 0.35, 4.8, 0xe7e5e4);
      b.box(0, 1.85, 0, 2.0, 0.45, 3.4, 0xd6d3d1);
      b.box(0, 2.3, 0, 2.0, 0.35, 1.8, 0xe7e5e4);
      // Colorful ribbon railings on the bridge
      const ribbonCols = [0xef4444, 0xfacc15, 0x22c55e, 0x3b82f6, 0xec4899];
      for (let i = 0; i < 5; i++) {
        const rz = -1.6 + i * 0.8;
        b.box(-0.92, 2.15 + (i === 2 ? 0.55 : i === 1 || i === 3 ? 0.25 : 0), rz, 0.14, 0.65, 0.4, ribbonCols[i]);
        b.box(0.92, 2.15 + (i === 2 ? 0.55 : i === 1 || i === 3 ? 0.25 : 0), rz, 0.14, 0.65, 0.4, ribbonCols[(i + 2) % 5]);
      }
      // Two handcrafted crescent-prowed colorful Moliceiro boats gliding on the canal
      const boats: [number, number, number, number][] = [
        [-3.4, 0.78, 0.6, 0xdc2626],
        [3.5, 0.78, -0.5, 0x1d4ed8],
      ];
      for (const [bx, by, bz, hullCol] of boats) {
        b.box(bx, by, bz, 3.4, 0.42, 0.95, hullCol); // sleek hull
        b.box(bx, by + 0.42, bz, 2.8, 0.18, 0.85, 0xfacc15); // painted gunwale stripe
        // High sweeping swan-neck prow & stern
        b.box(bx - 1.85, by + 0.35, bz, 0.5, 0.85, 0.7, 0xf8fafc);
        b.box(bx - 2.1, by + 0.95, bz, 0.4, 0.75, 0.55, hullCol);
        b.box(bx + 1.85, by + 0.35, bz, 0.5, 0.75, 0.7, 0xf8fafc);
        b.box(bx + 2.05, by + 0.85, bz, 0.35, 0.55, 0.5, 0x16a34a);
      }
      // South bank promenade palms & warm vintage canal lamps
      for (const lx of [-4.2, 4.2]) {
        b.box(lx, 1.5, 3.2, 0.2, 2.1, 0.2, 0x1e293b);
        b.box(lx, 3.6, 3.2, 0.42, 0.42, 0.42, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      return true;
    }

    case 'pt4evora': {
      // Sun-baked Alentejo limestone plaza & golden flagstones
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xd6c7a9);
      b.box(0, 0.55, 0, 11.6, 0.25, 10.0, 0xe7dec8);
      // Monumental 1st-century Roman ashlar granite podium (3.5m high)
      b.box(0, 0.8, -0.3, 6.8, 2.0, 8.2, 0x78716c);
      b.box(0, 2.8, -0.3, 7.1, 0.38, 8.5, 0xa8a29e); // projecting podium cornice
      // Wide grand southern approach stairs
      for (let s = 0; s < 5; s++) {
        b.box(0, 0.8 + s * 0.4, 4.1 + (4 - s) * 0.32, 4.6, 0.4, 0.45, 0xa8a29e);
      }
      // 14 surviving fluted granite columns crowned with white Estremoz marble Corinthian capitals
      const colCoords: [number, number][] = [
        // Front (south) hexastyle row (6 columns)
        [-2.75, 2.8], [-1.65, 2.8], [-0.55, 2.8], [0.55, 2.8], [1.65, 2.8], [2.75, 2.8],
        // West colonnade (4 surviving columns)
        [-2.75, 1.4], [-2.75, 0.0], [-2.75, -1.4], [-2.75, -2.8],
        // East colonnade (4 surviving columns)
        [2.75, 1.4], [2.75, 0.0], [2.75, -1.4], [2.75, -2.8],
      ];
      for (const [cx, cz] of colCoords) {
        b.box(cx, 3.18, cz, 0.72, 0.32, 0.72, 0xe7e5e4); // Estremoz marble base
        b.box(cx, 3.5, cz, 0.54, 4.4, 0.54, 0x8c8275); // weathered fluted granite shaft
        b.box(cx, 7.9, cz, 0.82, 0.58, 0.82, 0xf5f5f4); // carved white marble Corinthian capital
      }
      // Surviving Roman granite architrave beam uniting the colonnade
      b.box(0, 8.48, 2.8, 6.3, 0.72, 0.72, 0x9ca3af);
      b.box(-2.75, 8.48, 0.0, 0.72, 0.72, 6.2, 0x9ca3af);
      b.box(2.75, 8.48, 0.7, 0.72, 0.72, 4.8, 0x9ca3af);
      // Warm museum uplights illuminating the ancient marble capitals
      for (const ux of [-2.0, 0, 2.0]) {
        b.box(ux, 3.18, 2.1, 0.25, 0.16, 0.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      // Silver-green Alentejo olive trees flanking the plaza
      for (const [ox, oz] of [[-4.9, 2.5], [4.9, -2.6], [-4.8, -3.2]] as [number, number][]) {
        b.box(ox, 0.8, oz, 0.38, 1.8, 0.38, 0x78350f);
        b.box(ox, 2.6, oz, 1.7, 1.1, 1.7, 0x65a30d);
        b.box(ox, 3.7, oz, 1.1, 0.65, 1.1, 0x84cc16);
      }
      return true;
    }

    case 'pt4coimbra': {
      // Hilltop Paço das Escolas limestone courtyard overlooking Coimbra
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x9ca3af);
      b.box(0, 0.55, 0, 12.2, 0.85, 10.4, 0xe7e5e4);
      // Iconic cobblestone courtyard paving & King João III central statue
      b.box(0, 1.4, 0.8, 7.2, 0.15, 6.2, 0xd6d3d1);
      b.box(0, 1.55, 1.4, 0.85, 0.9, 0.85, 0x78716c);
      b.box(0, 2.45, 1.4, 0.45, 1.1, 0.45, 0x44403c);
      // Main Royal Palace Baroque wing (Via Latina colonnade on north side)
      b.box(-0.6, 1.4, -3.2, 8.6, 3.2, 2.8, 0xf8fafc);
      b.box(-0.6, 4.6, -3.2, 9.0, 0.85, 3.2, 0xb45309); // red terracotta mansard roof
      // Via Latina classical arcaded porch
      for (let cx = -3.8; cx <= 2.6; cx += 1.28) {
        b.box(cx, 1.4, -1.5, 0.35, 2.1, 0.35, 0xe7e5e4);
      }
      b.box(-0.6, 3.5, -1.5, 7.2, 0.45, 0.6, 0xd6d3d1);
      // Iconic 33.5m Baroque Clock Tower ("A Cabra") on the northeast corner
      b.box(4.2, 1.4, -2.8, 2.4, 7.4, 2.4, 0xf8fafc);
      b.box(4.2, 6.2, -2.8, 2.6, 0.35, 2.6, 0xd6d3d1); // stone cornice
      b.box(4.2, 7.1, -1.55, 1.1, 1.1, 0.14, 0x1e293b); // Baroque clock face
      b.box(4.2, 7.5, -1.48, 0.55, 0.14, 0.12, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      b.box(4.2, 8.8, -2.8, 2.0, 2.1, 2.0, 0xe7e5e4); // arched belfry stage
      b.box(4.2, 9.3, -1.75, 0.8, 1.1, 0.18, 0x451a03); // bell arch
      b.box(4.2, 10.9, -2.8, 2.2, 0.85, 2.2, 0xb45309); // Baroque pyramidal cupola
      b.box(4.2, 11.75, -2.8, 1.1, 0.9, 1.1, 0xd97706);
      b.box(4.2, 12.65, -2.8, 0.25, 0.9, 0.25, 0xfacc15); // finial
      // Gilded Biblioteca Joanina wing on the west side
      b.box(-4.4, 1.4, 0.8, 2.6, 3.6, 5.4, 0xfef3c7);
      b.box(-4.4, 5.0, 0.8, 2.9, 0.75, 5.7, 0x9a3412);
      // Ornate Baroque gold-crested library portal
      b.box(-3.05, 1.4, 0.8, 0.45, 2.9, 2.0, 0xd97706);
      b.box(-2.9, 1.8, 0.8, 0.25, 1.9, 1.1, 0x78350f);
      b.box(-2.95, 4.3, 0.8, 0.45, 0.85, 1.2, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.5 }); // royal coat of arms
      return true;
    }

    case 'pt4nazare': {
      // Roaring Atlantic deep ocean basin & Praia do Norte swell arena
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0c4a6e);
      b.box(0, 0.55, 0, 12.6, 0.3, 10.8, 0x0369a1);
      // Rugged Nazaré rocky promontory jutting from the west
      b.box(-3.6, 0.55, -1.4, 5.4, 2.6, 6.2, 0x57534e);
      b.box(-3.8, 3.15, -1.6, 4.6, 1.5, 5.0, 0x78716c);
      // Crimson-ochre Fort of São Miguel Arcanjo star bastion
      b.box(-3.6, 4.65, -1.6, 3.8, 1.8, 3.6, 0xb91c1c);
      b.box(-2.3, 4.65, -0.4, 1.7, 1.8, 1.7, 0x991b1b); // prow bastion point
      b.box(-3.6, 6.45, -1.6, 4.0, 0.3, 3.8, 0xe7e5e4); // white stone parapet coping
      // Iconic white & red Nazaré cylindrical lighthouse perched on the fort prow
      b.box(-2.3, 6.75, -0.4, 1.15, 2.5, 1.15, 0xf8fafc);
      b.box(-2.3, 9.25, -0.4, 1.35, 0.3, 1.35, 0xdc2626);
      b.box(-2.3, 9.55, -0.4, 0.85, 0.75, 0.85, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.1 });
      b.box(-2.3, 10.3, -0.4, 0.95, 0.45, 0.95, 0xdc2626);
      // MONUMENTAL 30-METER CURLING NAZARÉ CANYON GIANT WAVE!
      for (let i = 0; i < 8; i++) {
        const wy = 0.85 + i * 0.85;
        const wx = 3.8 - i * 0.22 - (i > 4 ? (i - 4) * 0.45 : 0);
        const wDepth = 8.4 - i * 0.35;
        const col = i < 3 ? 0x0284c7 : i < 6 ? 0x0ea5e9 : 0x38bdf8;
        b.box(wx, wy, 0.6, 2.1 - i * 0.08, 0.95, wDepth, col);
      }
      // Curling overhanging wave lip & roaring whitewater foam crest
      b.box(0.55, 7.2, 0.6, 1.6, 0.85, 5.6, 0xe0f2fe);
      b.box(-0.2, 6.55, 0.6, 0.9, 0.85, 4.8, 0xf8fafc);
      b.box(1.1, 7.9, 0.6, 1.4, 0.55, 5.2, 0xf8fafc);
      // Churning white spray at the wave trough
      b.box(0.8, 0.85, 1.8, 2.6, 0.45, 5.2, 0xe0f2fe);
      // Tiny brave big-wave surfer on a yellow board carving down the giant turquoise face!
      b.box(1.75, 3.0, 2.4, 0.65, 0.16, 0.32, 0xfacc15);
      b.box(1.75, 3.16, 2.4, 0.25, 0.55, 0.25, 0x0f172a);
      return true;
    }

    case 'pt4piedade': {
      // Crystal aquamarine Algarve cove & sunlit sandy floor
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0d9488);
      b.box(0, 0.55, 0, 12.6, 0.22, 10.8, 0x2dd4bf, { opacity: 0.82 });
      // Sculpted honey-gold & ochre Miocene limestone headland with soaring "Cathedral" Sea Arch
      const gold1 = 0xd97706;
      const gold2 = 0xf59e0b;
      const sandStone = 0xfbbf24;
      const rustRock = 0xb45309;
      // Left massive cliff pier
      b.box(-3.6, 0.55, -0.8, 3.4, 5.4, 5.6, gold1);
      b.box(-3.9, 5.95, -0.8, 2.8, 1.4, 4.6, gold2);
      b.box(-3.9, 7.35, -0.8, 2.6, 0.35, 4.2, 0x65a30d); // Mediterranean cliff scrub
      // Right natural arch pier
      b.box(2.4, 0.55, -0.8, 2.8, 5.2, 4.4, rustRock);
      b.box(2.4, 5.75, -0.8, 2.4, 1.4, 3.8, gold1);
      // Natural vaulted sandstone bridge spanning over the emerald grotto channel
      b.box(-0.6, 4.85, -0.8, 4.4, 1.6, 3.8, gold2);
      b.box(-0.6, 6.45, -0.8, 5.2, 0.9, 3.6, sandStone);
      b.box(-2.0, 4.1, -0.8, 1.2, 0.8, 3.6, gold1); // arch haunches
      b.box(0.8, 4.1, -0.8, 1.2, 0.8, 3.6, gold1);
      // Freestanding sculpted Algarve sea stacks in the turquoise cove
      b.box(4.6, 0.55, 2.6, 1.7, 3.8, 1.7, gold1);
      b.box(4.6, 4.35, 2.6, 1.25, 1.3, 1.25, sandStone);
      b.box(-4.2, 0.55, 3.4, 1.45, 2.8, 1.45, rustRock);
      b.box(-4.2, 3.35, 3.4, 1.0, 0.95, 1.0, gold2);
      // Famous cliffside limestone staircase descending to the sheltered boat cove
      for (let s = 0; s < 6; s++) {
        b.box(-2.4 - s * 0.22, 1.1 + s * 0.85, 2.1, 1.0, 0.35, 0.55, 0xe7e5e4);
      }
      // Wooden Algarve grotto boat gliding through the sunlit arch
      b.box(-0.6, 0.78, 1.4, 1.05, 0.42, 2.4, 0xf8fafc);
      b.box(-0.6, 1.2, 1.4, 0.95, 0.16, 2.2, 0x0284c7);
      b.box(-0.6, 1.36, 1.6, 0.5, 0.45, 0.5, 0xef4444);
      return true;
    }

    // ==========================================
    // 🇳🇱 NETHERLANDS (8)
    // ==========================================
    case 'nl4utrechtdom': {
      // Utrecht cobbled Domplein & sunken two-level Oudegracht wharf canal
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x64748b);
      // Oudegracht canal water channel running along the front-right
      b.box(0, 0.55, 3.2, 12.4, 0.35, 3.2, 0x0284c7);
      // Signature Utrecht lower wharf ledges right at water level (werfkelders)
      b.box(0, 0.55, 1.25, 12.4, 0.65, 0.9, 0x94a3b8);
      b.box(0, 0.55, 4.95, 12.4, 0.65, 0.9, 0x94a3b8);
      // Upper street quay & arched red-brick canal bridge
      b.box(0, 0.55, -2.0, 12.4, 1.55, 5.8, 0x9ca3af);
      b.box(2.8, 1.35, 3.2, 2.0, 0.75, 4.6, 0x9a3412); // brick canal bridge
      // Glowing café cellar doors along the lower wharf
      for (const wx of [-4.0, -1.6, 0.8]) {
        b.box(wx, 1.2, 0.9, 0.8, 0.7, 0.16, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.7 });
      }
      // SOARING 112.3m FREESTANDING DOM TOWER (Tallest Church Tower in the Netherlands)
      const brick = 0x9a3412;
      const brickDark = 0x7c2d12;
      const stone = 0xd6d3d1;
      // Lower massive square Gothic brick tier with central archway passage
      b.box(-1.6, 2.1, -2.2, 3.6, 4.4, 3.6, brick);
      b.box(-1.6, 2.1, -0.35, 1.2, 2.1, 0.25, 0x1e293b); // Domunder street arch
      // Corner Gothic buttresses
      for (const [bx, bz] of [[-3.3, -3.9], [0.1, -3.9], [-3.3, -0.5], [0.1, -0.5]] as [number, number][]) {
        b.box(bx, 2.1, bz, 0.55, 8.2, 0.55, brickDark);
      }
      // Second square brick belfry tier with tall Gothic lancet louvers
      b.box(-1.6, 6.5, -2.2, 3.1, 3.8, 3.1, brick);
      b.box(-1.6, 7.2, -0.6, 0.85, 2.2, 0.16, 0x334155);
      b.box(-1.6, 10.3, -2.2, 3.4, 0.4, 3.4, stone); // stone balustrade gallery
      // Open octagonal limestone lantern tower (signature Dom silhouette!)
      b.box(-1.6, 10.7, -2.2, 2.1, 3.1, 2.1, stone);
      b.box(-1.6, 11.2, -1.1, 0.85, 1.9, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(-1.6, 13.8, -2.2, 2.3, 0.35, 2.3, 0xa8a29e);
      // Tall slender dark-slate spire & gilded cross
      b.box(-1.6, 14.15, -2.2, 1.4, 1.4, 1.4, 0x334155);
      b.box(-1.6, 15.55, -2.2, 0.75, 1.4, 0.75, 0x1e293b);
      b.box(-1.6, 16.95, -2.2, 0.24, 0.9, 0.24, 0xfacc15);
      // Narrow stepped-gable Utrecht canal houses beside the tower
      for (const [hx, hw, hh, col] of [[2.8, 1.8, 3.4, 0xb45309], [4.7, 1.7, 3.8, 0x78350f]] as [number, number, number, number][]) {
        b.box(hx, 2.1, -2.2, hw, hh, 2.4, col);
        b.box(hx, 2.1 + hh, -2.2, hw - 0.5, 0.65, 2.2, col);
        b.box(hx, 2.75 + hh, -2.2, hw - 1.0, 0.5, 2.0, col);
        b.box(hx, 3.1, -0.95, 0.9, 0.75, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      }
      return true;
    }

    case 'nl4delft': {
      // Historic Delft cobblestone Markt square with Delft Blue geometric accents
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x94a3b8);
      b.box(0, 0.55, 0.8, 11.4, 0.22, 8.6, 0xe2e8f0);
      // Delft Blue ceramic mosaic plaza medallion
      b.box(0.5, 0.77, 2.2, 3.0, 0.1, 3.0, 0xf8fafc);
      b.box(0.5, 0.87, 2.2, 2.1, 0.08, 2.1, 0x1d4ed8);
      b.box(0.5, 0.95, 2.2, 1.1, 0.08, 1.1, 0xf8fafc);
      // Nieuwe Kerk — 108.75m slender Dutch Gothic tower & basilica nave
      b.box(-1.6, 0.77, -2.2, 3.2, 3.8, 3.2, 0xb45309); // brick tower base
      b.box(-1.6, 4.57, -2.2, 2.7, 3.5, 2.7, 0xd6d3d1); // pale Bentheimer sandstone mid-tier
      b.box(-1.6, 6.2, -0.8, 0.95, 0.95, 0.14, 0x1e293b); // clock face
      b.box(-1.6, 6.55, -0.72, 0.5, 0.14, 0.12, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      b.box(-1.6, 8.07, -2.2, 2.1, 2.8, 2.1, 0xe7e5e4); // slender octagonal upper belfry
      b.box(-1.6, 10.87, -2.2, 1.5, 1.6, 1.5, 0x1e293b); // signature black spire
      b.box(-1.6, 12.47, -2.2, 0.8, 1.9, 0.8, 0x0f172a);
      b.box(-1.6, 14.37, -2.2, 0.22, 1.1, 0.22, 0xfacc15);
      // Church nave extending eastward
      b.box(2.0, 0.77, -2.2, 4.4, 3.2, 3.4, 0x9a3412);
      b.box(2.0, 3.97, -2.2, 4.6, 1.1, 3.0, 0x334155);
      b.box(2.0, 5.07, -2.2, 4.4, 0.8, 1.8, 0x1e293b);
      // Delft Blue pottery market stalls along the cobblestone square
      for (const [sx, sz] of [[-3.8, 2.4], [3.8, 2.4], [4.2, 0.4]] as [number, number][]) {
        b.box(sx, 0.77, sz, 1.8, 0.95, 1.2, 0xf8fafc);
        b.box(sx, 1.72, sz, 2.0, 0.35, 1.4, 0x1d4ed8); // cobalt Delft blue canopy
        b.box(sx - 0.4, 1.72, sz + 0.55, 0.35, 0.36, 0.15, 0xf8fafc);
        b.box(sx + 0.4, 1.72, sz + 0.55, 0.35, 0.36, 0.15, 0xf8fafc);
      }
      // Classic Dutch canal-front stepped gable houses on the west edge
      b.box(-4.8, 0.77, -0.4, 1.8, 3.4, 2.2, 0x7c2d12);
      b.box(-4.8, 4.17, -0.4, 1.2, 0.7, 2.0, 0x7c2d12);
      b.box(-4.8, 2.4, 0.72, 0.9, 0.75, 0.12, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      return true;
    }

    case 'nl4haarlem': {
      // Spaarne River channel & brick embankment quay
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x0369a1);
      b.box(0, 0.55, 2.6, 12.4, 0.2, 5.2, 0x0ea5e9, { opacity: 0.85 });
      b.box(0, 0.55, -2.4, 12.4, 1.15, 5.8, 0xa8a29e); // Haarlem quay
      // Medieval circular red-brick bastion base supporting Windmill De Adriaan
      b.box(0.8, 1.7, -1.2, 4.4, 2.5, 4.4, 0x9a3412);
      b.box(0.8, 4.2, -1.2, 4.8, 0.35, 4.8, 0x78350f); // iconic wooden stelling gallery stage
      // Gallery railing posts
      for (const [rx, rz] of [[-1.5, 1.1], [3.1, 1.1], [-1.5, -3.5], [3.1, -3.5]] as [number, number][]) {
        b.box(rx, 4.55, rz, 0.22, 0.7, 0.22, 0xf8fafc);
      }
      // Tapered octagonal dark-timber smock body of Windmill De Adriaan
      b.box(0.8, 4.55, -1.2, 3.2, 2.0, 3.2, 0x451a03);
      b.box(0.8, 6.55, -1.2, 2.6, 2.0, 2.6, 0x57260b);
      b.box(0.8, 8.55, -1.2, 2.1, 1.4, 2.1, 0x451a03);
      // Rounded thatched cap & rear wooden tailpole
      b.box(0.8, 9.95, -1.2, 2.3, 1.0, 2.6, 0x78350f);
      b.box(0.8, 10.95, -1.2, 1.5, 0.55, 1.8, 0x92400e);
      b.box(0.8, 5.4, -3.6, 0.28, 4.6, 0.28, 0xf8fafc); // white wooden tailpole
      // Four giant sweeping wooden windmill sails with crimson/white lattice blades
      b.box(0.8, 9.7, 0.35, 0.55, 0.55, 0.75, 0x1e293b); // windshaft hub
      // Diagonal X-cross sails (sweeping dramatically across the riverfront)
      for (let d = -5; d <= 5; d++) {
        if (d === 0) continue;
        const step = d * 0.72;
        b.box(0.8 + step, 9.7 + step, 0.72, 0.38, 0.38, 0.22, 0x78350f);
        b.box(0.8 + step + 0.35, 9.7 + step - 0.15, 0.72, 0.55, 0.45, 0.12, 0xf8fafc); // white sail lattice
        b.box(0.8 + step, 9.7 - step, 0.72, 0.38, 0.38, 0.22, 0x78350f);
        b.box(0.8 + step - 0.35, 9.7 - step - 0.15, 0.72, 0.55, 0.45, 0.12, 0xdc2626); // red cloth accents
      }
      // Haarlem Grote Markt stepped-gable brick houses on the west quay
      for (const [hx, hh, col] of [[-4.4, 3.6, 0xb91c1c], [-2.7, 3.1, 0xd97706]] as [number, number, number][]) {
        b.box(hx, 1.7, -2.8, 1.6, hh, 2.4, col);
        b.box(hx, 1.7 + hh, -2.8, 1.1, 0.7, 2.2, col);
        b.box(hx, 2.4 + hh, -2.8, 0.65, 0.55, 2.0, col);
        b.box(hx, 2.9, -1.55, 0.75, 0.7, 0.12, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      }
      // Small wooden Spaarne riverboat moored below
      b.box(-2.4, 0.75, 2.2, 2.4, 0.45, 0.9, 0xf8fafc);
      b.box(-2.4, 1.2, 2.2, 1.2, 0.4, 0.7, 0x166534);
      return true;
    }

    case 'nl4maastricht': {
      // Broad Maas River & Limburg riverbanks
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0369a1);
      b.box(0, 0.55, 2.6, 12.6, 0.22, 5.2, 0x0284c7);
      // North bank Vrijthof plaza terrace
      b.box(0, 0.55, -2.4, 12.6, 1.25, 5.8, 0xd6d3d1);
      // Iconic 13th-century St. Servatius Bridge (Sint Servaasbrug) multi-arch limestone bridge
      const lime = 0xe7dec8;
      const limeDark = 0xc7bba0;
      b.box(0, 2.3, 2.4, 12.2, 0.55, 1.7, lime); // bridge roadway
      b.box(0, 2.85, 1.65, 12.2, 0.35, 0.2, limeDark); // stone parapets
      b.box(0, 2.85, 3.15, 12.2, 0.35, 0.2, limeDark);
      for (const px of [-4.6, -2.3, 0, 2.3, 4.6]) {
        b.box(px, 0.55, 2.4, 0.85, 1.85, 2.1, limeDark); // pointed cutwater piers
        b.box(px + 1.15, 1.85, 2.4, 1.5, 0.45, 1.65, lime); // stone arch haunches
      }
      // Unmistakable bright oxblood-red Gothic tower of Sint-Janskerk (79m!)
      const oxblood = 0xb91c1c;
      const oxDark = 0x991b1b;
      b.box(-3.2, 1.8, -2.6, 2.4, 6.2, 2.4, oxblood);
      b.box(-3.2, 8.0, -2.6, 2.6, 0.35, 2.6, oxDark);
      b.box(-3.2, 8.35, -2.6, 1.9, 2.4, 1.9, oxblood); // upper lantern belfry
      b.box(-3.2, 10.75, -2.6, 1.4, 1.4, 1.4, 0x334155); // slate spire
      b.box(-3.2, 12.15, -2.6, 0.7, 1.6, 0.7, 0x1e293b);
      b.box(-3.2, 13.75, -2.6, 0.2, 0.7, 0.2, 0xfacc15);
      // Adjacent Romanesque Basilica of Saint Servatius with twin grey towers
      b.box(0.8, 1.8, -2.6, 4.4, 3.2, 3.0, 0x9ca3af);
      b.box(0.8, 5.0, -2.6, 4.6, 0.9, 2.4, 0x475569);
      b.box(-0.7, 5.0, -2.6, 1.3, 2.6, 1.3, 0x78716c);
      b.box(2.3, 5.0, -2.6, 1.3, 2.6, 1.3, 0x78716c);
      b.box(-0.7, 7.6, -2.6, 0.9, 1.5, 0.9, 0x334155);
      b.box(2.3, 7.6, -2.6, 0.9, 1.5, 0.9, 0x334155);
      // Warm Vrijthof café terrace umbrellas & trees
      for (const [ux, uz] of [[4.2, -0.8], [4.5, -2.6]] as [number, number][]) {
        b.box(ux, 1.8, uz, 0.25, 1.3, 0.25, 0x78350f);
        b.box(ux, 3.1, uz, 1.4, 0.45, 1.4, 0x15803d);
      }
      return true;
    }

    case 'nl4texel': {
      // North Sea & Wadden Sea waves lapping Texel's northern beach
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x0369a1);
      b.box(0, 0.55, 3.6, 12.4, 0.2, 3.6, 0x38bdf8);
      b.box(0, 0.72, 2.3, 11.8, 0.16, 0.8, 0xf8fafc); // breaking North Sea surf line
      // Sweeping golden Texel sand beach & wind-sculpted marram grass dunes
      b.box(0, 0.55, -1.2, 12.4, 1.0, 7.8, 0xfde68a);
      b.box(-0.5, 1.55, -1.6, 9.6, 1.3, 5.8, 0xfcd34d);
      b.box(-0.5, 2.85, -1.8, 6.8, 1.0, 4.4, 0xfde68a);
      // Tufted green marram dune grass clusters
      for (const [gx, gy, gz] of [[-4.2, 2.85, -0.6], [3.6, 2.85, -0.4], [-3.2, 3.85, -3.2], [2.4, 3.85, -2.8], [4.4, 1.55, 1.2]] as [number, number, number][]) {
        b.box(gx, gy, gz, 1.3, 0.45, 1.1, 0x65a30d);
        b.box(gx, gy + 0.45, gz, 0.75, 0.35, 0.75, 0x4d7c0f);
      }
      // Iconic deep-crimson double-walled Eierland Lighthouse (34.7m)
      const red = 0xdc2626;
      const redDark = 0xb91c1c;
      b.box(-0.4, 3.85, -1.8, 2.6, 3.0, 2.6, red);
      b.box(-0.4, 6.85, -1.8, 2.3, 2.8, 2.3, redDark);
      b.box(-0.4, 9.65, -1.8, 2.8, 0.35, 2.8, 0xf8fafc); // first white observation gallery
      b.box(-0.4, 10.0, -1.8, 2.0, 1.6, 2.0, red);
      b.box(-0.4, 11.6, -1.8, 2.5, 0.32, 2.5, 0xf8fafc); // upper white gallery
      // Glowing glass lantern house & black cupola cap
      b.box(-0.4, 11.92, -1.8, 1.65, 1.3, 1.65, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.2 });
      b.box(-0.4, 13.22, -1.8, 1.8, 0.6, 1.8, 0x1e293b);
      b.box(-0.4, 13.82, -1.8, 0.95, 0.55, 0.95, 0x0f172a);
      b.box(-0.4, 14.37, -1.8, 0.22, 0.8, 0.22, 0xd4d4d8);
      // Red-roofed brick lighthouse keeper's cottage nestled in the dunes
      b.box(-3.6, 2.85, -1.4, 2.2, 1.35, 1.9, 0x9a3412);
      b.box(-3.6, 4.2, -1.4, 2.4, 0.65, 2.1, 0xc2410c);
      b.box(-3.6, 3.25, -0.4, 0.55, 0.55, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'nl4dehaar': {
      // Mirror-still defensive castle moat & formal English rose gardens
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x15803d);
      b.box(0, 0.55, 0, 10.8, 0.28, 9.4, 0x0284c7, { opacity: 0.88 }); // reflective moat
      // Central castle island plinth
      b.box(0, 0.55, -0.6, 7.6, 1.15, 6.6, 0x78716c);
      // Main Neo-Gothic brick fortress quadrangle (Pierre Cuypers masterpiece)
      const brick = 0x991b1b;
      const slate = 0x334155;
      b.box(0, 1.7, -0.8, 6.2, 3.6, 5.0, brick);
      b.box(0, 5.3, -0.8, 6.4, 1.2, 4.8, slate); // steep mansard slate roof
      b.box(0, 6.5, -0.8, 5.2, 0.85, 3.4, 0x1e293b);
      // Iconic red-and-white diagonal heraldic shutters across the front facade
      for (const sx of [-2.0, -0.8, 0.8, 2.0]) {
        b.box(sx, 2.8, 1.74, 0.65, 1.0, 0.12, 0xf8fafc);
        b.box(sx, 2.8, 1.8, 0.3, 1.0, 0.08, 0xdc2626);
        b.box(sx, 4.1, 1.74, 0.55, 0.8, 0.12, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      }
      // Four soaring storybook corner turrets with conical slate spires & gold finials
      const turrets: [number, number, number][] = [
        [-3.2, -3.2, 6.8], [3.2, -3.2, 6.8], [-3.2, 1.6, 5.8], [3.2, 1.6, 5.8],
      ];
      for (const [tx, tz, th] of turrets) {
        b.box(tx, 1.7, tz, 1.55, th, 1.55, brick);
        b.box(tx, 1.7 + th, tz, 1.8, 0.35, 1.8, 0xd6d3d1); // corbel collar
        b.box(tx, 2.05 + th, tz, 1.4, 1.5, 1.4, slate);
        b.box(tx, 3.55 + th, tz, 0.75, 1.5, 0.75, 0x1e293b);
        b.box(tx, 5.05 + th, tz, 0.2, 0.8, 0.2, 0xfacc15);
      }
      // Tall central Gothic keep tower rising above the courtyard
      b.box(0, 6.5, -1.2, 2.0, 3.0, 2.0, brick);
      b.box(0, 9.5, -1.2, 1.5, 2.0, 1.5, slate);
      b.box(0, 11.5, -1.2, 0.65, 1.3, 0.65, 0x1e293b);
      b.box(0, 12.8, -1.2, 0.22, 0.8, 0.22, 0xfacc15);
      // Arched wooden drawbridge & brick gatehouse crossing the southern moat
      b.box(0, 1.25, 3.5, 1.6, 0.35, 3.2, 0x78350f);
      b.box(0, 1.7, 1.9, 1.9, 2.6, 0.9, 0x7f1d1d);
      // Formal rose garden parterre accents outside the moat
      for (const rx of [-5.2, 5.2]) {
        b.box(rx, 0.55, 3.6, 1.2, 0.45, 2.4, 0x166534);
        b.box(rx, 1.0, 3.6, 0.75, 0.25, 1.8, 0xe11d48); // blooming roses
      }
      return true;
    }

    case 'nl4rotterdam': {
      // Nieuwe Maas river & sleek modern Rotterdam waterfront quay
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0c4a6e);
      b.box(0, 0.55, 1.8, 12.6, 0.22, 6.8, 0x0284c7);
      b.box(0, 0.55, -3.2, 12.6, 1.05, 4.4, 0xcbd5e1); // north waterfront esplanade
      // ERASMUS BRIDGE ("The Swan") — sleek deck & 139m angled sky-blue bent pylon
      b.box(0, 1.85, 2.0, 12.4, 0.42, 1.65, 0xe2e8f0);
      b.box(0, 2.27, 2.0, 12.4, 0.14, 1.3, 0x334155); // roadway tarmac
      // Iconic bent swan-neck asymmetric pylon (leaning dramatically over the Maas)
      const swanBlue = 0xbae6fd;
      for (let i = 0; i < 11; i++) {
        const py = 1.6 + i * 0.92;
        const px = -2.2 - (i < 5 ? i * 0.34 : 1.7 - (i - 5) * 0.28);
        b.box(px, py, 1.25, 0.65, 1.0, 0.48, swanBlue);
        b.box(px, py, 2.75, 0.65, 1.0, 0.48, swanBlue);
      }
      b.box(-2.5, 11.5, 2.0, 0.75, 0.75, 2.0, 0x7dd3fc); // apex crossbeam
      // Fanning white stay cables descending to the bridge deck
      for (let c = 1; c <= 6; c++) {
        const cx = -2.5 + c * 1.25;
        const cy = 11.2 - c * 1.35;
        b.box(cx * 0.5 - 0.8, cy * 0.5 + 2.2, 1.35, 0.14, 0.14, 0.14, 0xf8fafc);
        // Diagonal cable steps
        for (let s = 0; s < 5; s++) {
          const t = s / 4;
          const xPos = -2.5 + (cx + 2.5) * t;
          const yPos = 10.6 - (10.6 - 2.3) * t;
          b.box(xPos, yPos, 1.35, 0.18, 0.22, 0.14, 0xf8fafc);
          b.box(xPos, yPos, 2.65, 0.18, 0.22, 0.14, 0xf8fafc);
        }
      }
      // ICONIC ROTTERDAM MARKTHAL — horseshoe grey-stone apartment arch with kaleidoscopic mural vault!
      b.box(2.8, 1.6, -3.2, 1.25, 4.4, 3.6, 0x94a3b8); // left arch leg
      b.box(6.0, 1.6, -3.2, 1.25, 4.4, 3.6, 0x94a3b8); // right arch leg
      b.box(4.4, 5.4, -3.2, 4.5, 1.25, 3.6, 0x94a3b8); // curved roof crown
      b.box(4.4, 6.2, -3.2, 3.4, 0.65, 3.6, 0x64748b);
      // Vibrant "Horn of Plenty" kaleidoscopic interior ceiling mural glowing behind glass facade
      b.box(4.4, 5.05, -3.2, 2.2, 0.35, 3.3, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.7 });
      b.box(3.5, 4.3, -3.2, 0.45, 1.5, 3.3, 0xec4899, { emissive: 0xdb2777, emissiveIntensity: 0.6 });
      b.box(5.3, 4.3, -3.2, 0.45, 1.5, 3.3, 0x22c55e, { emissive: 0x16a34a, emissiveIntensity: 0.6 });
      b.box(4.4, 2.0, -1.45, 2.1, 3.0, 0.14, 0x38bdf8, { opacity: 0.45 }); // front glass curtain wall
      // Sleek Rotterdam glass waterfront high-rise accent on the northwest bank
      b.box(-4.2, 1.6, -3.4, 2.4, 5.8, 2.2, 0x475569);
      b.box(-4.2, 2.2, -2.25, 2.0, 4.6, 0.14, 0x7dd3fc, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      return true;
    }

    case 'nl4alkmaar': {
      // Cobblestone Waagplein square bordered by a picturesque Alkmaar canal
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x94a3b8);
      b.box(0, 0.55, 4.2, 12.4, 0.25, 2.6, 0x0284c7); // canal edge
      b.box(0, 0.55, -1.2, 12.4, 0.75, 8.2, 0xd6d3d1); // Waagplein brick paving
      // 1593 Waag Weigh House — red-brick Gothic/Renaissance hall with ornate clock belfry
      const brick = 0x9a3412;
      b.box(-1.8, 1.3, -2.8, 5.6, 3.4, 3.2, brick);
      b.box(-1.8, 4.7, -2.8, 5.8, 1.1, 2.8, 0x334155); // steep slate roof
      // Ornate stepped gable on the east facade facing the square
      b.box(1.0, 4.7, -2.8, 0.55, 1.5, 2.6, brick);
      b.box(1.0, 6.2, -2.8, 0.55, 0.9, 1.6, brick);
      b.box(1.0, 7.1, -2.8, 0.55, 0.6, 0.8, 0xe7e5e4);
      // Iconic green-and-gold Renaissance belfry clock spire rising from the Waag roof
      b.box(-0.6, 5.8, -2.8, 1.75, 2.4, 1.75, 0xf8fafc);
      b.box(-0.6, 6.7, -1.88, 0.85, 0.85, 0.14, 0x1e293b); // gilded clock dial
      b.box(-0.6, 8.2, -2.8, 1.95, 0.4, 1.95, 0x0d9488); // verdigris gallery
      b.box(-0.6, 8.6, -2.8, 1.3, 1.5, 1.3, 0x14b8a6); // teal Renaissance cupola
      b.box(-0.6, 10.1, -2.8, 0.7, 1.4, 0.7, 0x0f766e);
      b.box(-0.6, 11.5, -2.8, 0.22, 0.9, 0.22, 0xfacc15);
      // Iconic neat rows of bright golden-yellow Gouda & Edam cheese wheels covering Waagplein!
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 5; col++) {
          const cx = -3.8 + col * 1.35;
          const cz = 0.0 + row * 0.95;
          b.box(cx, 1.3, cz, 0.82, 0.34, 0.82, 0xfacc15); // golden waxed Gouda wheel
          b.box(cx, 1.64, cz, 0.72, 0.26, 0.72, 0xeab308); // stacked second wheel
        }
      }
      // Guild cheese carriers' wooden barrows ("berries") & color-coded straw hat teams
      const guildCols = [0xdc2626, 0x2563eb, 0x16a34a, 0xeab308];
      for (let g = 0; g < 4; g++) {
        const gx = 3.2 + (g % 2) * 1.65;
        const gz = -0.2 + Math.floor(g / 2) * 1.8;
        b.box(gx, 1.45, gz, 1.15, 0.2, 0.7, 0x92400e); // wooden carrying sled
        b.box(gx, 1.65, gz, 0.85, 0.4, 0.55, 0xfde047); // golden cheese load
        // White-clad cheese porter with colored straw hat
        b.box(gx - 0.65, 1.3, gz, 0.32, 0.75, 0.32, 0xf8fafc);
        b.box(gx - 0.65, 2.05, gz, 0.44, 0.16, 0.44, guildCols[g]);
      }
      // Traditional Dutch canal house flanking the northeast corner
      b.box(4.6, 1.3, -2.8, 2.0, 3.6, 2.4, 0x7c2d12);
      b.box(4.6, 4.9, -2.8, 1.4, 0.7, 2.2, 0x7c2d12);
      return true;
    }

    // ==========================================
    // 🇵🇱 POLAND (9)
    // ==========================================
    case 'pl4wroclaw': {
      // Wrocław vast cobbled Rynek plaza
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x94a3b8);
      b.box(0, 0.55, 0, 12.2, 0.25, 10.4, 0xd6d3d1);
      // Silesian Brick Gothic Old Town Hall (Ratusz) with ornate gabled facade & 66m clock spire
      const brick = 0xb45309;
      const stone = 0xe7dec8;
      b.box(-1.2, 0.8, -0.4, 5.4, 3.2, 3.4, brick);
      // Iconic stepped ornate Gothic eastern gable with decorative pinnacles
      b.box(1.5, 4.0, -0.4, 0.55, 1.35, 3.0, stone);
      b.box(1.5, 5.35, -0.4, 0.55, 1.1, 2.0, stone);
      b.box(1.5, 6.45, -0.4, 0.55, 0.85, 1.0, stone);
      // Steep red-clay gabled Town Hall roof
      b.box(-1.2, 4.0, -0.4, 5.2, 1.15, 3.0, 0xb91c1c);
      b.box(-1.2, 5.15, -0.4, 4.8, 0.85, 1.8, 0x991b1b);
      // Gilded 1580 astronomical clock on the eastern facade
      b.box(1.82, 2.95, -0.4, 0.14, 1.1, 1.1, 0x1e3a8a);
      b.box(1.88, 2.95, -0.4, 0.12, 0.55, 0.55, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.75 });
      // Soaring 66-meter Gothic Town Hall belfry & green copper baroque helmet spire
      b.box(-2.8, 0.8, -1.8, 2.1, 6.8, 2.1, brick);
      b.box(-2.8, 7.6, -1.8, 2.35, 0.38, 2.35, stone);
      b.box(-2.8, 7.98, -1.8, 1.6, 1.6, 1.6, 0x0d9488); // verdigris copper dome
      b.box(-2.8, 9.58, -1.8, 1.1, 1.3, 1.1, 0x14b8a6);
      b.box(-2.8, 10.88, -1.8, 0.55, 1.3, 0.55, 0x0f766e);
      b.box(-2.8, 12.18, -1.8, 0.2, 0.8, 0.2, 0xfacc15);
      // Jewel-toned pastel Rynek merchant townhouses along the north & east sides
      const tenements: [number, number, number, number, number][] = [
        [-4.6, -4.1, 1.9, 3.4, 0xfda4af], // coral rose
        [-2.6, -4.1, 1.9, 3.8, 0xfde047], // saffron yellow
        [-0.6, -4.1, 1.9, 3.5, 0x93c5fd], // sky blue
        [1.4, -4.1, 1.9, 3.9, 0x86efac], // pastel mint
        [3.4, -4.1, 1.9, 3.5, 0xfdba74], // warm apricot
        [4.8, -1.2, 1.9, 3.6, 0xf9a8d4], // pink Hansel & Gretel house
      ];
      for (const [tx, tz, tw, th, col] of tenements) {
        b.box(tx, 0.8, tz, tw, th, 1.8, col);
        b.box(tx, 0.8 + th, tz, tw - 0.5, 0.75, 1.6, col); // decorative pediment gable
        b.box(tx, 1.55 + th, tz, tw - 1.1, 0.55, 1.4, 0xc2410c);
        b.box(tx, 2.3, tz + 0.94, 0.85, 0.7, 0.12, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      }
      // Whimsical miniature bronze Wrocław Dwarfs (Krasnale) with pointed hats around the square!
      for (const [dx, dz] of [[-3.4, 3.2], [0.4, 3.5], [3.6, 2.8], [2.8, 0.8]] as [number, number][]) {
        b.box(dx, 0.8, dz, 0.45, 0.55, 0.45, 0x78350f); // bronze cloak body
        b.box(dx, 1.35, dz, 0.35, 0.35, 0.35, 0x92400e); // dwarf head
        b.box(dx, 1.7, dz, 0.24, 0.4, 0.24, 0xb45309); // pointed gnome cap
      }
      return true;
    }

    case 'pl4poznan': {
      // Poznań Stary Rynek cobblestone plaza
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x94a3b8);
      b.box(0, 0.55, 0, 12.0, 0.25, 10.2, 0xe2e8f0);
      // Iconic Italianate Renaissance Town Hall (Ratusz) by Giovanni Battista di Quadro
      const cream = 0xfef3c7;
      const ochre = 0xfde68a;
      const trim = 0xd97706;
      b.box(0, 0.8, -1.2, 6.2, 4.6, 4.0, cream);
      // Signature triple-tier Italian Renaissance arched loggia on the front facade
      for (let tier = 0; tier < 3; tier++) {
        const ty = 0.8 + tier * 1.45;
        b.box(0, ty + 1.15, 0.95, 6.2, 0.3, 0.45, ochre); // horizontal cornice
        for (const cx of [-2.4, -1.2, 0, 1.2, 2.4]) {
          b.box(cx, ty, 0.98, 0.3, 1.15, 0.32, cream); // loggia arcade piers
        }
        // Dark arched loggia shadow recesses
        for (const ax of [-1.8, -0.6, 0.6, 1.8]) {
          b.box(ax, ty + 0.1, 0.78, 0.75, 0.95, 0.16, 0x451a03);
        }
      }
      // Ornate Renaissance scalloped attic parapet wall with three decorative turrets
      b.box(0, 5.4, 0.82, 6.3, 1.25, 0.4, ochre);
      for (let ax = -2.6; ax <= 2.6; ax += 0.86) {
        b.box(ax, 6.65, 0.82, 0.45, 0.42, 0.38, trim);
      }
      // Twin flanking Renaissance attic turret towers
      for (const tx of [-2.85, 2.85]) {
        b.box(tx, 6.65, 0.8, 0.95, 1.6, 0.95, cream);
        b.box(tx, 8.25, 0.8, 0.75, 0.95, 0.75, 0x0d9488);
      }
      // Central clock & famous NOON MECHANICAL WHITE BILLY GOATS clashing horns!
      b.box(0, 6.65, 0.8, 1.75, 2.2, 1.0, cream);
      b.box(0, 6.9, 1.34, 0.9, 0.9, 0.12, 0x1e293b); // Town Hall clock face
      b.box(0, 7.25, 1.4, 0.45, 0.14, 0.1, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.7 });
      // Twin white billy goats emerging above the clock to butt heads at noon!
      b.box(-0.42, 8.2, 1.38, 0.42, 0.48, 0.3, 0xf8fafc); // left goat
      b.box(0.42, 8.2, 1.38, 0.42, 0.48, 0.3, 0xf8fafc); // right goat
      b.box(0, 8.58, 1.44, 0.45, 0.18, 0.18, 0x94a3b8); // clashing silver horns!
      // Tall green copper baroque central spire crowned with the golden Polish eagle
      b.box(0, 5.4, -1.2, 2.1, 3.6, 2.1, cream);
      b.box(0, 9.0, -1.2, 1.75, 1.8, 1.75, 0x0d9488);
      b.box(0, 10.8, -1.2, 1.15, 1.6, 1.15, 0x14b8a6);
      b.box(0, 12.4, -1.2, 0.55, 1.2, 0.55, 0x0f766e);
      b.box(0, 13.6, -1.2, 0.45, 0.55, 0.25, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.65 }); // gilded eagle
      // Colorful traditional Poznań merchants' houses (Domki Budnicze) flanking the right
      for (const [mx, col] of [[4.2, 0xef4444], [5.3, 0x3b82f6], [-4.4, 0x22c55e]] as [number, number][]) {
        b.box(mx, 0.8, 0.4, 1.05, 2.9, 2.2, col);
        b.box(mx, 3.7, 0.4, 1.1, 0.65, 2.3, 0x9a3412);
      }
      return true;
    }

    case 'pl4torun': {
      // Vistula Riverfront & cobblestone Hanseatic Old Town plaza
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0369a1);
      b.box(0, 0.55, 4.0, 12.6, 0.2, 3.0, 0x0284c7); // Vistula River edge
      b.box(0, 0.55, -1.2, 12.6, 0.85, 8.2, 0xcbd5e1);
      // Red-brick medieval Vistula defensive city wall & arched river gate
      const brick = 0x9a3412;
      const brickBright = 0xb45309;
      const brickDark = 0x7c2d12;
      b.box(-1.6, 1.4, 2.5, 8.8, 1.45, 0.55, brick);
      b.box(-1.6, 1.4, 2.5, 1.6, 2.1, 0.85, brickDark); // River Gate
      // Monumental 14th-century Gothic Red-Brick Old Town Hall (Ratusz Staromiejski)
      b.box(-1.8, 1.4, -1.6, 5.6, 3.6, 4.4, brick);
      b.box(-1.8, 5.0, -1.6, 5.8, 0.9, 4.2, 0x7f1d1d);
      // Four corner Gothic bartizan watch turrets on the Town Hall
      for (const [bx, bz] of [[-4.5, -3.7], [0.9, -3.7], [-4.5, 0.5], [0.9, 0.5]] as [number, number][]) {
        b.box(bx, 5.0, bz, 0.65, 1.3, 0.65, brickBright);
        b.box(bx, 6.3, bz, 0.45, 0.85, 0.45, 0x334155);
      }
      // Soaring 40-meter crenellated brick Town Hall Belfry Tower
      b.box(-3.4, 1.4, -2.2, 2.4, 8.2, 2.4, brickDark);
      b.box(-3.4, 9.6, -2.2, 2.7, 0.45, 2.7, brickBright); // crenellated crown
      b.box(-3.4, 10.05, -2.2, 1.5, 1.6, 1.5, 0x334155); // steep slate hip roof
      // Warm glowing Gothic pointed windows
      for (const wx of [-2.4, -1.2, 0.0]) {
        b.box(wx, 2.8, 0.65, 0.55, 1.1, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      }
      // FAMOUS LEANING TOWER OF TORUŃ (Krzywa Wieża) visibly tilting off-vertical on the east bank!
      for (let t = 0; t < 6; t++) {
        b.box(3.8 + t * 0.2, 1.4 + t * 0.88, 1.4, 1.55, 0.92, 1.55, t % 2 === 0 ? brick : brickBright);
      }
      b.box(5.0, 6.68, 1.4, 1.7, 0.85, 1.7, 0x7f1d1d); // tilted tiled roof
      // Stepped-gable Hanseatic gingerbread merchant house behind the Leaning Tower
      b.box(3.4, 1.4, -2.2, 2.4, 3.4, 2.4, 0xc2410c);
      b.box(3.4, 4.8, -2.2, 1.8, 0.75, 2.2, 0xc2410c);
      b.box(3.4, 5.55, -2.2, 1.1, 0.7, 2.0, 0x9a3412);
      // Warm bronze Nicolaus Copernicus statue in front of the Town Hall
      b.box(-0.2, 1.4, 1.4, 0.75, 0.65, 0.75, 0x78716c);
      b.box(-0.2, 2.05, 1.4, 0.38, 0.95, 0.38, 0x92400e);
      return true;
    }

    case 'pl4bialowieza': {
      // Rich mossy old-growth forest floor of Białowieża Primeval Forest
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x14532d);
      b.box(0, 0.55, 0, 12.2, 0.35, 10.4, 0x166534);
      // Clear woodland brook winding through mossy glade
      b.box(0.4, 0.75, 2.2, 11.8, 0.2, 1.8, 0x0284c7, { opacity: 0.85 });
      b.box(-1.8, 0.9, 1.0, 3.8, 0.35, 1.1, 0x4d7c0f); // lush moss bank
      // Fallen ancient moss-covered deadwood log (hallmark of untouched primeval woods)
      b.box(-3.2, 0.9, 3.5, 3.6, 0.55, 0.65, 0x573619);
      b.box(-3.0, 1.45, 3.5, 2.4, 0.18, 0.55, 0x65a30d);
      // Towering 500-Year-Old Royal Oaks (gnarled wide trunks & cathedral canopies)
      const oaks: [number, number, number][] = [
        [-3.6, -2.2, 5.4], [3.4, -2.6, 4.8], [-0.4, -3.4, 5.8],
      ];
      for (const [ox, oz, oh] of oaks) {
        b.box(ox, 0.9, oz, 1.35, 1.2, 1.35, 0x451a03); // flared root buttress
        b.box(ox, 2.1, oz, 0.95, oh - 1.2, 0.95, 0x57260b); // ancient trunk
        b.box(ox, 0.9 + oh, oz, 3.8, 1.6, 3.6, 0x15803d); // sweeping oak canopy
        b.box(ox + 0.4, 2.5 + oh, oz - 0.2, 2.8, 1.3, 2.6, 0x16a34a);
        b.box(ox - 0.3, 3.8 + oh, oz + 0.2, 1.8, 0.9, 1.8, 0x22c55e);
      }
      // Tall slender primeval Białowieża spruce conifers
      for (const [sx, sz] of [[-5.0, 1.0], [5.0, -0.2], [4.6, 3.4]] as [number, number][]) {
        b.box(sx, 0.9, sz, 0.45, 3.2, 0.45, 0x451a03);
        b.box(sx, 2.8, sz, 2.1, 1.3, 2.1, 0x14532d);
        b.box(sx, 4.1, sz, 1.6, 1.3, 1.6, 0x166534);
        b.box(sx, 5.4, sz, 1.0, 1.2, 1.0, 0x15803d);
        b.box(sx, 6.6, sz, 0.5, 0.9, 0.5, 0x166534);
      }
      // PAIR OF WILD EUROPEAN BISON (ŻUBR) — Europe's heaviest land mammals!
      const bisons: [number, number, number][] = [
        [1.4, 0.9, 0.1], // massive bull bison in sunlit clearing
        [-1.3, 0.9, 0.6], // second grazing bison
      ];
      for (const [bx, by, bz] of bisons) {
        // Four sturdy legs
        b.box(bx - 0.65, by, bz - 0.3, 0.28, 0.65, 0.28, 0x451a03);
        b.box(bx + 0.65, by, bz - 0.3, 0.28, 0.65, 0.28, 0x451a03);
        b.box(bx - 0.65, by, bz + 0.3, 0.28, 0.65, 0.28, 0x451a03);
        b.box(bx + 0.65, by, bz + 0.3, 0.28, 0.65, 0.28, 0x451a03);
        // Heavy torso & signature shaggy humped shoulders
        b.box(bx, by + 0.65, bz, 1.85, 0.88, 0.92, 0x78350f);
        b.box(bx + 0.45, by + 1.35, bz, 0.95, 0.48, 0.98, 0x57260b); // mighty shoulder hump
        // Massive shaggy head & curved ivory horns
        b.box(bx + 1.1, by + 0.8, bz, 0.65, 0.72, 0.74, 0x451a03);
        b.box(bx + 1.2, by + 1.48, bz - 0.32, 0.16, 0.3, 0.16, 0xe7e5e4);
        b.box(bx + 1.2, by + 1.48, bz + 0.32, 0.16, 0.3, 0.16, 0xe7e5e4);
      }
      return true;
    }

    case 'pl4dunajec': {
      // Emerald Lake Czorsztyn & winding Dunajec River Gorge waters
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0f766e);
      b.box(0, 0.55, 0, 12.6, 0.22, 10.8, 0x14b8a6, { opacity: 0.85 });
      // Steep white-grey Pieniny limestone gorge cliff on the east (Trzy Korony backdrop)
      b.box(4.2, 0.55, -2.0, 3.8, 4.4, 6.4, 0x9ca3af);
      b.box(4.5, 4.95, -2.2, 3.0, 2.8, 4.8, 0xd6d3d1);
      b.box(4.7, 7.75, -2.4, 2.0, 1.6, 3.0, 0xe7e5e4); // pale limestone crag peak
      b.box(3.8, 4.6, -0.2, 2.0, 0.75, 2.2, 0x15803d); // cliffside fir foliage
      // Dramatic steep rocky promontory on the west holding Niedzica Castle
      b.box(-3.2, 0.55, -1.6, 5.4, 3.4, 6.0, 0x78716c);
      b.box(-3.4, 3.95, -1.8, 4.6, 1.2, 5.0, 0x57534e);
      // 14th-century Niedzica Lake Castle — whitewashed upper & lower fortress keeps
      b.box(-3.6, 5.15, -2.2, 3.8, 2.8, 3.2, 0xf8fafc); // lower castle wing
      b.box(-3.6, 7.95, -2.2, 4.0, 0.9, 3.4, 0xb91c1c); // red terracotta hip roof
      // Elevated upper keep & corner watch bastion
      b.box(-4.4, 5.15, -2.6, 2.0, 4.8, 2.2, 0xe7e5e4);
      b.box(-4.4, 9.95, -2.6, 2.2, 1.1, 2.4, 0x991b1b);
      b.box(-1.8, 5.15, -0.8, 1.5, 3.2, 1.5, 0xf8fafc); // lakeside round bastion
      b.box(-1.8, 8.35, -0.8, 1.7, 0.9, 1.7, 0xb91c1c);
      // Castle courtyard windows
      b.box(-3.2, 6.4, -0.55, 0.55, 0.7, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Traditional Pieniny highlander wooden log raft (flisacy) gliding down the emerald gorge!
      b.box(1.0, 0.78, 2.4, 1.55, 0.22, 3.2, 0x92400e); // linked dugout log canoes
      b.box(1.0, 1.0, 2.4, 1.35, 0.14, 2.8, 0xb45309);
      // Highlander raftsman with embroidered vest & wooden poling oar
      b.box(1.0, 1.14, 3.5, 0.34, 0.65, 0.34, 0x1d4ed8);
      b.box(1.0, 1.79, 3.5, 0.38, 0.18, 0.38, 0x1e293b); // traditional black felt hat
      b.box(1.45, 1.0, 3.4, 0.12, 1.8, 0.12, 0xd6d3d1); // steering pole
      // Pine trees dotting the canyon ledges
      for (const [px, py, pz] of [[-1.0, 3.95, 0.8], [3.4, 4.95, 0.6]] as [number, number, number][]) {
        b.box(px, py, pz, 0.32, 1.2, 0.32, 0x451a03);
        b.box(px, py + 1.2, pz, 1.25, 1.4, 1.25, 0x166534);
      }
      return true;
    }

    case 'pl4slowinski': {
      // Deep Baltic Sea (north/front) & glassy Lake Łebsko (south/back) flanking the shifting sand spit
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0c4a6e);
      b.box(0, 0.55, 4.0, 12.6, 0.2, 3.0, 0x0284c7); // Baltic Sea waves
      b.box(0, 0.74, 2.8, 12.2, 0.14, 0.75, 0xf8fafc); // crisp white Baltic surf foam
      b.box(0, 0.55, -4.4, 12.6, 0.2, 2.2, 0x0369a1); // Lake Łebsko lagoon edge
      // Sweeping sculpted white-ivory quartz sand dunes of Łącka Góra (42m "Polish Sahara")
      const sandLight = 0xfefce8;
      const sandMid = 0xfef3c7;
      const sandWarm = 0xfde68a;
      b.box(0, 0.55, -0.4, 12.4, 0.9, 6.4, sandWarm);
      // Graceful curved barchan dune ridge rising toward the center-east
      for (let i = 0; i < 6; i++) {
        const dy = 1.45 + i * 0.65;
        const dx = -1.2 + i * 0.55;
        const dw = 10.4 - i * 1.15;
        const dd = 5.2 - i * 0.62;
        b.box(dx, dy, -0.5 - i * 0.12, dw, 0.72, dd, i >= 3 ? sandLight : sandMid);
      }
      // Sharp knife-edge wind-blown white crest
      b.box(2.0, 5.35, -1.2, 3.4, 0.55, 1.1, 0xffffff);
      // Ghostly silver-grey half-buried pine tree trunks swallowed by the marching dune!
      for (const [gx, gy, gz] of [[0.4, 3.4, 0.9], [2.4, 4.1, 0.2], [3.6, 2.8, 1.3]] as [number, number, number][]) {
        b.box(gx, gy, gz, 0.26, 1.55, 0.26, 0x9ca3af);
        b.box(gx + 0.25, gy + 0.9, gz, 0.45, 0.16, 0.16, 0x9ca3af);
      }
      // Surviving dark-green Baltic coastal pine forest on the western flank
      for (const [px, py, pz] of [[-4.8, 1.45, -1.6], [-4.2, 1.45, 0.4], [-3.2, 2.1, -2.2], [-5.2, 1.45, -0.2]] as [number, number, number][]) {
        b.box(px, py, pz, 0.34, 1.7, 0.34, 0x78350f);
        b.box(px, py + 1.7, pz, 1.5, 1.1, 1.5, 0x166534);
        b.box(px, py + 2.8, pz, 1.0, 0.85, 1.0, 0x15803d);
      }
      // Wooden boardwalk stairs & marram dune grass on the beach side
      b.box(-2.4, 1.45, 2.1, 1.2, 0.2, 1.5, 0x92400e);
      b.box(4.4, 1.45, 2.0, 1.6, 0.35, 0.8, 0x65a30d);
      return true;
    }

    case 'pl4ksiaz': {
      // Deep forested Pełcznica gorge & sheer granite cliff promontory
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x14532d);
      b.box(0, 0.55, -0.4, 9.6, 2.6, 7.6, 0x57534e); // lower granite cliff crag
      b.box(0, 3.15, -0.6, 8.6, 1.4, 6.4, 0x78716c);
      // Terraced Baroque Flora Gardens wrapping the cliff ledges with stone balustrades
      b.box(0, 3.15, 3.1, 7.2, 0.45, 2.0, 0xd6d3d1);
      b.box(0, 3.6, 3.1, 6.4, 0.25, 1.4, 0x16a34a);
      b.box(-1.8, 3.85, 3.1, 1.6, 0.22, 0.8, 0xec4899); // blooming terrace beds
      b.box(1.8, 3.85, 3.1, 1.6, 0.22, 0.8, 0xfacc15);
      // Książ Fairy-Tale Palace — signature rose-pink Baroque wings & steep dark slate roofs
      const rose = 0xfda4af;
      const roseDark = 0xf472b6;
      const slate = 0x334155;
      b.box(0, 4.55, -0.8, 7.4, 3.2, 4.6, rose);
      b.box(0, 7.75, -0.8, 7.6, 1.15, 4.4, slate); // mansard slate roof
      // Grand central Baroque projection & pediment
      b.box(0, 4.55, 1.6, 3.2, 3.6, 1.2, 0xfecdd3);
      b.box(0, 8.15, 1.6, 2.8, 0.85, 1.0, roseDark);
      // Warm palace ballroom windows
      for (const wx of [-2.6, -1.0, 0, 1.0, 2.6]) {
        b.box(wx, 5.7, 1.55 + (Math.abs(wx) <= 1.1 ? 0.7 : 0), 0.55, 0.9, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      }
      // Corner Neo-Renaissance cliffside turrets
      for (const [tx, tz] of [[-3.7, 1.3], [3.7, 1.3], [-3.7, -2.9], [3.7, -2.9]] as [number, number][]) {
        b.box(tx, 4.55, tz, 1.45, 4.6, 1.45, rose);
        b.box(tx, 9.15, tz, 1.25, 1.5, 1.25, slate);
        b.box(tx, 10.65, tz, 0.55, 1.0, 0.55, 0x1e293b);
      }
      // Soaring 47-meter Central Medieval Clock Keep rising above the palace
      b.box(0, 8.9, -1.0, 2.4, 3.8, 2.4, 0xe7e5e4);
      b.box(0, 10.8, 0.24, 0.9, 0.9, 0.14, 0x1e293b); // keep clock
      b.box(0, 12.7, -1.0, 2.6, 0.38, 2.6, 0x0d9488);
      b.box(0, 13.08, -1.0, 1.7, 1.8, 1.7, slate);
      b.box(0, 14.88, -1.0, 0.7, 1.2, 0.7, 0x1e293b);
      b.box(0, 16.08, -1.0, 0.2, 0.75, 0.2, 0xfacc15);
      // Lush Silesian forest encircling the ravine below
      for (const [fx, fz] of [[-5.4, 2.8], [5.4, 2.6], [-5.2, -3.4], [5.2, -3.4]] as [number, number][]) {
        b.box(fx, 0.55, fz, 0.45, 2.2, 0.45, 0x451a03);
        b.box(fx, 2.75, fz, 2.0, 1.6, 2.0, 0x15803d);
      }
      return true;
    }

    case 'pl4kazimierz': {
      // Kazimierz Dolny Vistula riverbank, cobbled Market Square & green Castle Hill
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x166534);
      b.box(0, 0.55, 4.3, 12.4, 0.2, 2.4, 0x0284c7); // Vistula River edge
      b.box(0, 0.55, 0.4, 12.0, 0.65, 5.8, 0xd6d3d1); // cobbled Rynek
      // Green Castle Hill rising behind the square with the round medieval stone Watchtower
      b.box(2.6, 0.55, -3.4, 6.8, 2.8, 3.8, 0x3f7d3b);
      b.box(3.2, 3.35, -3.6, 4.8, 1.5, 3.0, 0x4d7c0f);
      // Round limestone Baszta watchtower & castle ruin wall
      b.box(3.6, 4.85, -3.6, 2.1, 4.2, 2.1, 0xe7dec8);
      b.box(3.6, 9.05, -3.6, 2.3, 0.45, 2.3, 0xd6cfc2); // crenellated crown
      b.box(1.4, 4.85, -3.4, 2.2, 2.2, 0.65, 0xd6cfc2); // castle ruin curtain wall
      // FAMOUS PRZYBYŁA BROTHERS' RENAISSANCE MANNERIST TOWNHOUSES (1615)
      const lime = 0xf5f0e1;
      const limeCarved = 0xe7dec8;
      // Twin richly sculpted limestone houses with vaulted ground-floor arcades
      for (const [px, colRoof] of [[-3.4, 0x9a3412], [-0.9, 0xb45309]] as [number, number][]) {
        b.box(px, 1.2, -0.8, 2.35, 3.3, 2.6, lime);
        // Ground-floor Renaissance arcades
        b.box(px - 0.6, 1.2, 0.55, 0.75, 1.2, 0.22, 0x451a03);
        b.box(px + 0.6, 1.2, 0.55, 0.75, 1.2, 0.22, 0x451a03);
        // Sculpted facade reliefs & warm windows
        b.box(px, 2.9, 0.56, 1.65, 0.9, 0.14, limeCarved);
        b.box(px - 0.55, 2.95, 0.62, 0.45, 0.6, 0.1, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.5 });
        b.box(px + 0.55, 2.95, 0.62, 0.45, 0.6, 0.1, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.5 });
        // Signature tall ornate Mannerist scalloped parapet attic (higher than the roof!)
        b.box(px, 4.5, 0.35, 2.4, 1.55, 0.45, lime);
        b.box(px - 0.7, 6.05, 0.35, 0.55, 0.55, 0.4, limeCarved);
        b.box(px, 6.05, 0.35, 0.65, 0.75, 0.4, limeCarved);
        b.box(px + 0.7, 6.05, 0.35, 0.55, 0.55, 0.4, limeCarved);
        b.box(px, 4.5, -1.0, 2.2, 0.85, 2.0, colRoof);
      }
      // Iconic wooden-shingled octagonal Kazimierz Market Square Well (Studnia)
      b.box(1.8, 1.2, 1.5, 1.5, 0.75, 1.5, 0x78350f); // timber well crib
      for (const [wx, wz] of [[1.2, 0.9], [2.4, 0.9], [1.2, 2.1], [2.4, 2.1]] as [number, number][]) {
        b.box(wx, 1.95, wz, 0.18, 1.15, 0.18, 0x57260b);
      }
      b.box(1.8, 3.1, 1.5, 2.1, 0.65, 2.1, 0x78350f); // wide overhanging shingled roof
      b.box(1.8, 3.75, 1.5, 1.3, 0.65, 1.3, 0x92400e);
      b.box(1.8, 4.4, 1.5, 0.5, 0.55, 0.5, 0x57260b);
      return true;
    }

    case 'pl4masuria': {
      // Sparkling sapphire glacial lake strait of Mikołajki in the Masurian Great Lakes
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0369a1);
      b.box(0, 0.55, 0, 12.6, 0.22, 10.8, 0x0284c7);
      // Warmian lakeside promenade quay on the north & pine peninsula on the southeast
      b.box(0, 0.55, -3.8, 12.6, 1.0, 3.6, 0xd6d3d1);
      b.box(4.4, 0.55, 3.6, 3.8, 0.95, 3.6, 0x15803d); // wooded Masurian shoreline
      // Wooden timber yacht marina piers extending into the sapphire lake
      b.box(-3.6, 0.78, -0.4, 0.9, 0.24, 3.6, 0x92400e);
      b.box(-0.6, 0.78, -0.9, 0.85, 0.24, 2.8, 0x92400e);
      // Iconic white arched Mikołajki pedestrian suspension footbridge spanning the narrows
      b.box(2.8, 1.55, 0.2, 1.4, 0.3, 5.2, 0xe2e8f0);
      b.box(2.8, 1.85, 0.2, 1.4, 0.45, 3.4, 0xf8fafc);
      b.box(2.15, 2.3, 0.2, 0.16, 1.5, 2.6, 0xf8fafc); // white arch ribs
      b.box(3.45, 2.3, 0.2, 0.16, 1.5, 2.6, 0xf8fafc);
      // Three crisp white-sailed Masurian yachts gliding across the glacial lake!
      const yachts: [number, number, number][] = [
        [-2.0, 0.82, 2.6],
        [0.4, 0.82, 1.6],
        [-4.6, 0.82, 1.8],
      ];
      for (const [yx, yy, yz] of yachts) {
        b.box(yx, yy, yz, 2.2, 0.42, 0.88, 0xf8fafc); // yacht hull
        b.box(yx, yy + 0.42, yz, 1.8, 0.16, 0.78, 0x0284c7); // navy trim stripe
        b.box(yx + 0.1, yy + 0.58, yz, 0.14, 3.8, 0.14, 0x94a3b8); // tall aluminum mast
        // Stepped crisp white triangular mainsail & jib
        b.box(yx - 0.35, yy + 1.15, yz, 1.05, 0.9, 0.12, 0xffffff);
        b.box(yx - 0.22, yy + 2.05, yz, 0.75, 0.9, 0.12, 0xf8fafc);
        b.box(yx - 0.1, yy + 2.95, yz, 0.45, 0.9, 0.12, 0xffffff);
        b.box(yx + 0.55, yy + 1.05, yz, 0.55, 1.4, 0.1, 0xe0f2fe); // jib sail
      }
      // Red-roofed Warmian waterfront sailor inns along the north promenade
      for (const [hx, col] of [[-4.2, 0xfef3c7], [-1.6, 0xfda4af], [1.0, 0xf8fafc]] as [number, number][]) {
        b.box(hx, 1.55, -4.3, 2.2, 2.1, 2.0, col);
        b.box(hx, 3.65, -4.3, 2.4, 0.85, 2.2, 0xb91c1c);
        b.box(hx, 2.2, -3.25, 0.9, 0.65, 0.12, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      }
      // Masurian pine woods on the green peninsula
      for (const [px, pz] of [[4.2, 3.2], [5.2, 4.1], [3.6, 4.4]] as [number, number][]) {
        b.box(px, 1.5, pz, 0.32, 1.6, 0.32, 0x451a03);
        b.box(px, 3.1, pz, 1.35, 1.5, 1.35, 0x166534);
      }
      return true;
    }

    // ==========================================
    // 🇦🇹 AUSTRIA (9)
    // ==========================================
    case 'at4melk': {
      // Curving blue Danube River & green Wachau vineyard valley base
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0369a1);
      b.box(0, 0.55, 3.6, 12.6, 0.2, 3.8, 0x0284c7); // Danube river
      // Dramatic 60-meter rocky granite Melk bluff & terraced Wachau green vines
      b.box(0, 0.55, -1.6, 11.6, 2.4, 7.2, 0x57534e);
      b.box(0, 2.95, -1.8, 10.6, 1.4, 6.2, 0x78716c);
      b.box(-4.2, 2.95, 1.2, 3.0, 0.55, 1.6, 0x4d7c0f); // terraced Wachau vineyards
      b.box(4.2, 2.95, 1.2, 3.0, 0.55, 1.6, 0x65a30d);
      // IMPERIAL MARIA THERESA GOLD BAROQUE MELK BENEDICTINE ABBEY
      const abbeyGold = 0xfacc15;
      const abbeyOchre = 0xeab308;
      const abbeyTrim = 0xfef9c3;
      const copper = 0x0d9488;
      // Sweeping golden monastic palace wings flanking the central curved riverside terrace
      b.box(-3.2, 4.35, -1.6, 3.6, 2.8, 4.8, abbeyGold);
      b.box(3.2, 4.35, -1.6, 3.6, 2.8, 4.8, abbeyGold);
      b.box(-3.2, 7.15, -1.6, 3.8, 0.85, 5.0, 0xb91c1c); // terracotta roofs
      b.box(3.2, 7.15, -1.6, 3.8, 0.85, 5.0, 0xb91c1c);
      // Iconic curved Marble Hall & Library terrace bridge facing the Danube
      b.box(0, 4.35, 0.5, 3.2, 2.2, 1.2, abbeyTrim);
      b.box(0, 6.55, 0.5, 3.4, 0.35, 1.4, abbeyOchre);
      // Grand Abbey Church with twin Baroque bell towers & soaring octagonal copper dome
      b.box(0, 4.35, -2.4, 3.6, 4.2, 3.6, abbeyOchre);
      // Twin Baroque front bell towers crowned with verdigris copper onion helmets
      for (const tx of [-1.5, 1.5]) {
        b.box(tx, 7.15, -0.9, 1.25, 3.0, 1.25, abbeyTrim);
        b.box(tx, 10.15, -0.9, 1.4, 0.35, 1.4, abbeyOchre);
        b.box(tx, 10.5, -0.9, 1.05, 1.2, 1.05, copper);
        b.box(tx, 11.7, -0.9, 0.6, 1.1, 0.6, 0x14b8a6);
        b.box(tx, 12.8, -0.9, 0.2, 0.7, 0.2, 0xfef08a);
      }
      // High octagonal crossing dome behind the twin towers
      b.box(0, 8.55, -2.8, 2.4, 1.7, 2.4, abbeyTrim);
      b.box(0, 10.25, -2.8, 2.2, 1.4, 2.2, copper);
      b.box(0, 11.65, -2.8, 1.1, 1.0, 1.1, 0x14b8a6);
      b.box(0, 12.65, -2.8, 0.25, 0.9, 0.25, 0xfacc15);
      // Warm palace library windows glowing over the Danube
      for (const wx of [-4.0, -2.4, 2.4, 4.0]) {
        b.box(wx, 5.4, 0.85, 0.55, 0.85, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      }
      return true;
    }

    case 'at4belvedere': {
      // Symmetrical Viennese Baroque garden terrace & gravel promenades
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0xe7dec8);
      // Sculpted emerald parterre hedges framing the southern approach
      b.box(-4.2, 0.55, 2.4, 3.4, 0.45, 5.2, 0x15803d);
      b.box(4.2, 0.55, 2.4, 3.4, 0.45, 5.2, 0x15803d);
      b.box(-4.2, 1.0, 2.4, 2.2, 0.22, 3.6, 0x22c55e);
      b.box(4.2, 1.0, 2.4, 2.2, 0.22, 3.6, 0x22c55e);
      // Iconic Upper Belvedere glassy Mirror Reflection Pool & stone coping
      b.box(0, 0.55, 2.5, 4.8, 0.35, 4.8, 0xd6d3d1);
      b.box(0, 0.72, 2.5, 4.2, 0.25, 4.2, 0x38bdf8, { opacity: 0.88 });
      // Elevated Baroque terrace plinth supporting the Upper Belvedere Palace
      b.box(0, 0.55, -2.4, 12.0, 1.15, 5.4, 0xd6d3d1);
      // UPPER BELVEDERE PALACE — crisp ivory-white Baroque pavilions & verdigris copper roofs!
      const ivory = 0xf8fafc;
      const gold = 0xfacc15;
      const copper = 0x0d9488;
      const copperLight = 0x14b8a6;
      // Central ceremonial pavilion (housing Klimt's "The Kiss" & Marble Hall)
      b.box(0, 1.7, -2.4, 3.8, 3.6, 3.0, ivory);
      b.box(0, 5.3, -2.4, 4.0, 1.35, 3.2, copper); // sweeping central mansard dome
      b.box(0, 6.65, -2.4, 2.8, 0.85, 2.2, copperLight);
      b.box(0, 7.5, -2.4, 1.6, 0.45, 0.5, gold); // gilded Baroque roof crest
      // Flanking symmetrical gallery wings
      b.box(-3.4, 1.7, -2.5, 3.0, 2.8, 2.4, ivory);
      b.box(3.4, 1.7, -2.5, 3.0, 2.8, 2.4, ivory);
      b.box(-3.4, 4.5, -2.5, 3.1, 0.9, 2.5, copper);
      b.box(3.4, 4.5, -2.5, 3.1, 0.9, 2.5, copper);
      // Octagonal corner garden pavilions with curved teal copper cupolas
      for (const px of [-5.2, 5.2]) {
        b.box(px, 1.7, -2.3, 1.85, 3.1, 2.4, ivory);
        b.box(px, 4.8, -2.3, 2.0, 1.35, 2.5, copper);
        b.box(px, 6.15, -2.3, 1.2, 0.85, 1.4, copperLight);
        b.box(px, 7.0, -2.3, 0.25, 0.55, 0.25, gold);
      }
      // Tall luminous Baroque gallery windows glowing gold
      for (const wx of [-5.2, -3.4, -1.0, 0, 1.0, 3.4, 5.2]) {
        b.box(wx, 2.8, -0.88 - (Math.abs(wx) > 1.5 && Math.abs(wx) < 4.5 ? 0.38 : 0), 0.55, 1.35, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      }
      // Grand central double-flight stone entrance stair descending toward the mirror pool
      b.box(0, 1.15, -0.2, 2.8, 0.55, 1.1, 0xe7e5e4);
      return true;
    }

    case 'at4zellamsee': {
      // Crystal-clear emerald-turquoise glacial Lake Zell
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0284c7);
      b.box(0, 0.55, 2.2, 12.6, 0.22, 6.2, 0x06b6d4, { opacity: 0.85 });
      // Towering Hohe Tauern & Kitzsteinhorn Alpine glacier peaks rising behind the lake
      const peaks: [number, number, number, number][] = [
        [-3.4, -3.2, 4.8, 8.8], // snow-crowned main peak
        [0.8, -3.6, 5.2, 10.2], // Kitzsteinhorn 3,203m glacier summit
        [4.4, -3.0, 4.2, 7.6], // Schmittenhöhe eastern ridge
      ];
      for (const [mx, mz, mw, mh] of peaks) {
        // Pine-clad green Alpine lower flank
        b.box(mx, 0.55, mz, mw, mh * 0.35, 4.2, 0x166534);
        // Steep grey granite Alpine middle wall
        b.box(mx, 0.55 + mh * 0.35, mz, mw * 0.78, mh * 0.32, 3.3, 0x64748b);
        // Eternal snowfield & sharp glacier summit cap
        b.box(mx, 0.55 + mh * 0.67, mz, mw * 0.52, mh * 0.22, 2.3, 0xe2e8f0);
        b.box(mx, 0.55 + mh * 0.89, mz, mw * 0.26, mh * 0.18, 1.3, 0xffffff);
      }
      // Curving lakeside Zell am See town peninsula jutting into the emerald lake
      b.box(-1.6, 0.55, 0.6, 6.8, 0.75, 3.8, 0x84cc16);
      b.box(-1.6, 1.3, 0.6, 6.4, 0.2, 3.4, 0xd6d3d1); // lakeside promenade
      // Historic Grand Hotel & timber Tyrolean chalets on the peninsula
      b.box(-3.6, 1.5, 0.4, 2.3, 2.1, 2.0, 0xfef3c7); // Grand Hotel
      b.box(-3.6, 3.6, 0.4, 2.5, 0.8, 2.2, 0x334155);
      b.box(-1.1, 1.5, 0.7, 1.8, 1.5, 1.6, 0xf8fafc); // Alpine chalet
      b.box(-1.1, 3.0, 0.7, 2.1, 0.65, 1.9, 0x78350f);
      // Iconic Zell parish church spire with onion cupola
      b.box(0.8, 1.5, 0.2, 1.15, 3.0, 1.15, 0xf8fafc);
      b.box(0.8, 4.5, 0.2, 0.95, 1.0, 0.95, 0xb91c1c);
      b.box(0.8, 5.5, 0.2, 0.45, 0.9, 0.45, 0x991b1b);
      // Wooden ferry pier & white Alpine lake excursion boat on Lake Zell
      b.box(2.4, 0.78, 1.8, 2.2, 0.22, 0.75, 0x92400e);
      b.box(2.8, 0.8, 3.5, 2.6, 0.48, 1.05, 0xf8fafc);
      b.box(2.8, 1.28, 3.5, 1.5, 0.45, 0.85, 0x0284c7);
      // Alpine spruce trees flanking the shore
      for (const [tx, tz] of [[-5.2, 0.4], [4.8, -0.4]] as [number, number][]) {
        b.box(tx, 1.3, tz, 0.32, 1.1, 0.32, 0x451a03);
        b.box(tx, 2.4, tz, 1.3, 1.5, 1.3, 0x15803d);
      }
      return true;
    }

    case 'at4eisriesenwelt': {
      // High Alpine Tennengebirge karst limestone mountain massif cutaway
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x475569);
      b.box(0, 0.55, 0, 12.2, 0.45, 10.4, 0x64748b);
      // Massive grey limestone mountain arch forming the grand Eisriesenwelt cavern mouth!
      const rock = 0x64748b;
      const rockDark = 0x475569;
      const rockLight = 0x94a3b8;
      // Left mountain wall
      b.box(-4.4, 1.0, -0.6, 3.6, 7.6, 8.2, rock);
      b.box(-4.6, 8.6, -0.8, 3.0, 1.8, 6.8, rockLight);
      // Right mountain wall
      b.box(4.4, 1.0, -0.6, 3.6, 7.2, 8.2, rockDark);
      b.box(4.6, 8.2, -0.8, 2.8, 1.8, 6.6, rock);
      // High overarching limestone cavern vault & snowy alpine summit cap
      b.box(0, 7.6, -1.2, 9.6, 2.2, 7.6, rock);
      b.box(0, 9.8, -1.4, 7.8, 1.4, 6.0, rockLight);
      b.box(0, 11.2, -1.5, 5.4, 0.75, 4.4, 0xf8fafc); // alpine snow crest
      // Deep dark cavern back wall
      b.box(0, 1.0, -4.4, 7.4, 6.8, 1.2, 0x1e293b);
      // GREAT ICE EMBANKMENT — colossal glowing translucent sapphire frozen cascade inside the cave!
      const iceBright = 0x7dd3fc;
      const iceDeep = 0x0284c7;
      const iceGlow = 0x38bdf8;
      for (let i = 0; i < 6; i++) {
        b.box(0, 1.0 + i * 0.85, -3.4 + (5 - i) * 0.65, 5.6 - i * 0.25, 0.95, 1.2, i % 2 === 0 ? iceBright : iceGlow, {
          emissive: 0x0284c7,
          emissiveIntensity: 0.45,
          opacity: 0.92,
        });
      }
      // Towering crystalline sapphire ice stalagmites ("Hymir's Castle" & "Ice Organ")
      for (const [ix, iz, ih] of [[-1.9, 1.2, 4.4], [1.8, 0.8, 5.0], [-0.4, 2.2, 3.2], [2.2, 2.6, 2.8]] as [number, number, number][]) {
        b.box(ix, 1.0, iz, 0.95, ih, 0.95, iceGlow, { emissive: 0x0369a1, emissiveIntensity: 0.55, opacity: 0.88 });
        b.box(ix, 1.0 + ih, iz, 0.55, 0.9, 0.55, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.6 });
      }
      // Hanging shimmering icicle curtains descending from the cavern arch ceiling
      for (const icx of [-2.2, -1.0, 0.2, 1.4, 2.4]) {
        b.box(icx, 5.8, 1.8, 0.4, 1.9, 0.4, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.85 });
      }
      // Wooden tourist walkway & warm flickering amber carbide-lamp points!
      b.box(0.2, 1.0, 3.8, 2.6, 0.25, 2.4, 0x92400e);
      for (const [lx, ly, lz] of [[-0.9, 1.6, 3.4], [1.2, 2.4, 1.6], [-0.2, 3.8, -0.4]] as [number, number, number][]) {
        b.box(lx, ly, lz, 0.26, 0.32, 0.26, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.2 });
      }
      return true;
    }

    case 'at4krimml': {
      // Mossy Hohe Tauern alpine gorge base & turquoise rainbow plunge basin
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x166534);
      b.box(0.2, 0.55, 3.2, 7.6, 0.28, 4.2, 0x0ea5e9, { opacity: 0.88 }); // lower plunge basin
      // Towering three-tier dark granite Alpine gorge cliff (380m total waterfall drop!)
      const granite = 0x57534e;
      const graniteDark = 0x44403c;
      const graniteLight = 0x78716c;
      // Lower tier cliff wall
      b.box(0, 0.55, -0.2, 11.6, 3.4, 4.4, granite);
      // Middle tier cliff wall
      b.box(0, 3.95, -2.0, 10.6, 3.6, 4.0, graniteDark);
      // Upper tier summit granite wall
      b.box(0, 7.55, -3.4, 9.4, 3.8, 3.4, graniteLight);
      b.box(0, 11.35, -3.8, 8.2, 0.65, 2.8, 0x4d7c0f); // upper alpine meadow rim
      // THREE-TIER FOAMING GLACIAL WATERFALL CASCADES (Upper, Middle, Lower Krimml Falls!)
      // Upper Fall (140m)
      b.box(-0.6, 7.55, -1.65, 1.85, 4.2, 0.65, 0x38bdf8, { opacity: 0.9 });
      b.box(-0.6, 7.65, -1.45, 1.2, 4.0, 0.42, 0xf8fafc); // white glacial roar
      b.box(-0.6, 7.35, -1.1, 2.6, 0.45, 1.2, 0xe0f2fe); // upper mist pool
      // Middle Fall (100m) — stepping slightly right
      b.box(0.5, 3.95, -0.05, 2.1, 3.6, 0.65, 0x0ea5e9, { opacity: 0.9 });
      b.box(0.5, 4.05, 0.15, 1.45, 3.5, 0.42, 0xf8fafc);
      b.box(0.5, 3.85, 0.6, 2.8, 0.48, 1.25, 0xe0f2fe); // middle mist pool
      // Lower Fall (140m) — widest dramatic plunge into the valley basin
      b.box(0.0, 0.75, 1.95, 2.6, 3.3, 0.75, 0x38bdf8, { opacity: 0.9 });
      b.box(0.0, 0.85, 2.18, 1.8, 3.2, 0.48, 0xffffff);
      // Billowing sunlit mist clouds at the base
      b.box(0.0, 0.82, 2.9, 3.8, 0.6, 1.6, 0xf8fafc, { opacity: 0.82 });
      // Alpine panorama trail timber viewing bridge across the lower stream
      b.box(0.4, 1.15, 4.3, 4.4, 0.25, 0.9, 0x92400e);
      b.box(0.4, 1.4, 3.9, 4.4, 0.35, 0.14, 0x78350f);
      // Dense Hohe Tauern spruce pine trees clinging to every rock terrace
      const pines: [number, number, number][] = [
        [-4.2, 3.95, 0.8], [4.2, 3.95, 0.6], [-3.8, 7.55, -1.2], [3.8, 7.55, -1.2],
        [-4.8, 0.55, 3.6], [4.8, 0.55, 3.4], [-3.2, 11.8, -3.5], [3.0, 11.8, -3.5],
      ];
      for (const [px, py, pz] of pines) {
        b.box(px, py, pz, 0.3, 1.0, 0.3, 0x451a03);
        b.box(px, py + 1.0, pz, 1.4, 1.1, 1.4, 0x14532d);
        b.box(px, py + 2.1, pz, 0.9, 1.0, 0.9, 0x15803d);
      }
      return true;
    }

    case 'at4graz': {
      // Blue Mur River channel & Graz red-roofed Old Town embankment
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0369a1);
      b.box(0, 0.55, 3.0, 12.6, 0.22, 4.4, 0x0284c7); // rushing Mur River
      // Lush green wooded Schlossberg hill rising dramatically on the north bank
      b.box(-1.6, 0.55, -2.0, 9.2, 2.2, 6.2, 0x15803d);
      b.box(-2.0, 2.75, -2.2, 7.6, 2.0, 5.2, 0x166534);
      b.box(-2.2, 4.75, -2.4, 5.6, 1.0, 4.0, 0x78716c); // hilltop stone bastion terrace
      // ICONIC GRAZ SCHLOSSBERG UHRTURM (28m Clock Tower with overhanging timber gallery & reversed hands!)
      b.box(-2.2, 5.75, -2.4, 2.4, 4.6, 2.4, 0xf8fafc); // whitewashed masonry shaft
      b.box(-2.2, 10.35, -2.4, 3.3, 1.35, 3.3, 0x78350f); // famous overhanging dark-timber gallery!
      // Four giant gilded clock faces with signature REVERSED hands (huge hour hand, short minute hand!)
      b.box(-2.2, 8.7, -1.16, 1.45, 1.45, 0.14, 0xf8fafc);
      b.box(-2.2, 8.7, -1.08, 1.25, 0.16, 0.1, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.7 }); // huge hour hand
      b.box(-2.2, 8.95, -1.08, 0.16, 0.45, 0.1, 0xd97706); // tiny minute hand
      // Steep terracotta hipped roof & bell cupola lantern
      b.box(-2.2, 11.7, -2.4, 3.5, 1.0, 3.5, 0xb91c1c);
      b.box(-2.2, 12.7, -2.4, 2.3, 0.9, 2.3, 0x991b1b);
      b.box(-2.2, 13.6, -2.4, 1.0, 0.85, 1.0, 0x0d9488);
      b.box(-2.2, 14.45, -2.4, 0.22, 0.7, 0.22, 0xfacc15);
      // FUTURISTIC MURINSEL FLOATING GLASS & STEEL SHELL ISLAND in the Mur River (Vito Acconci, 2003)
      b.box(2.2, 0.78, 3.0, 4.2, 0.38, 2.2, 0x94a3b8); // floating steel hull platform
      b.box(2.2, 1.16, 3.0, 3.4, 1.2, 1.8, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.7, opacity: 0.8 }); // twisted glowing blue glass shell
      b.box(2.2, 2.36, 3.0, 2.2, 0.45, 1.2, 0xe2e8f0); // curved steel lattice ribs
      // Twin sleek steel footbridges linking Murinsel to both riverbanks
      b.box(2.2, 1.25, 0.8, 0.75, 0.22, 2.6, 0xcbd5e1);
      b.box(2.2, 1.25, 5.0, 0.75, 0.22, 1.8, 0xcbd5e1);
      // Graz red-tiled Old Town gables nestled at the foot of Schlossberg
      for (const [gx, col] of [[3.6, 0xfef3c7], [5.1, 0xfda4af]] as [number, number][]) {
        b.box(gx, 0.55, -1.6, 1.4, 2.6, 2.0, col);
        b.box(gx, 3.15, -1.6, 1.5, 0.8, 2.2, 0xc2410c);
      }
      return true;
    }

    case 'at4pyramidenkogel': {
      // Turquoise Carinthian Lake Wörthersee & forested Pyramidenkogel mountain ridge
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0284c7);
      b.box(0, 0.55, 3.4, 12.6, 0.22, 4.2, 0x06b6d4, { opacity: 0.85 }); // turquoise Lake Wörthersee
      // Lush forested hilltop ridge rising above the lake
      b.box(0, 0.55, -1.6, 11.4, 1.8, 7.2, 0x15803d);
      b.box(0, 2.35, -1.8, 8.2, 1.2, 5.4, 0x166534);
      b.box(0, 3.55, -1.8, 5.2, 0.45, 4.2, 0xd6d3d1); // modern visitor plaza deck
      // WORLD'S TALLEST WOODEN OBSERVATION TOWER — 100m TWISTING LAMINATED LARCH PYRAMIDENKOGEL!
      const larch = 0xd97706;
      const larchBright = 0xf59e0b;
      const steel = 0xcbd5e1;
      // Central glass-and-steel elevator core & spiraling interior slide tube
      b.box(0, 4.0, -1.8, 1.05, 10.2, 1.05, 0x94a3b8);
      // 10 twisting elliptical levels formed by spiraling golden laminated-larch columns & steel rings!
      const levels = 10;
      for (let i = 0; i < levels; i++) {
        const y = 4.0 + i * 0.96;
        const r = 2.05 - i * 0.085;
        const twist = i * 0.32;
        // 8 spiraling laminated-larch ribs twisting cleanly skyward
        for (let k = 0; k < 8; k++) {
          const angle = twist + (k * Math.PI) / 4;
          const rx = Math.cos(angle) * r;
          const rz = -1.8 + Math.sin(angle) * r;
          b.box(rx, y, rz, 0.28, 1.05, 0.28, k % 2 === 0 ? larch : larchBright);
        }
        // Horizontal elliptical silver steel bracing rings every 2 tiers
        if (i % 2 === 1) {
          b.box(0, y + 0.82, -1.8, r * 2.15, 0.18, r * 2.15, steel, { opacity: 0.82 });
        }
      }
      // Panoramic sky observation platforms (70.6m) & glowing glass skybox
      b.box(0, 13.5, -1.8, 3.2, 0.35, 3.2, steel);
      b.box(0, 13.85, -1.8, 2.3, 1.1, 2.3, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55, opacity: 0.78 });
      b.box(0, 14.95, -1.8, 2.8, 0.32, 2.8, 0xe2e8f0);
      // Tall white broadcast antenna spire reaching 100m
      b.box(0, 15.27, -1.8, 0.3, 2.6, 0.3, 0xf8fafc);
      b.box(0, 17.87, -1.8, 0.28, 0.28, 0.28, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 1.1 });
      // Carinthian conifers flanking the wooded ridge
      for (const [px, pz] of [[-4.0, -0.4], [4.0, -0.6], [-3.6, -3.8], [3.8, -3.6]] as [number, number][]) {
        b.box(px, 2.35, pz, 0.32, 1.2, 0.32, 0x451a03);
        b.box(px, 3.55, pz, 1.4, 1.5, 1.4, 0x14532d);
      }
      return true;
    }

    case 'at4hochosterwitz': {
      // Rolling emerald Carinthian valley meadows
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x3f7d3b);
      b.box(0, 0.55, 0, 12.2, 0.35, 10.4, 0x4d7c0f);
      // Towering sheer 172-meter conical dolomite rock crag rising sharply from the plain!
      b.box(0, 0.9, -0.4, 9.6, 2.2, 8.6, 0x57534e);
      b.box(0, 3.1, -0.5, 7.6, 2.4, 6.8, 0x78716c);
      b.box(0, 5.5, -0.6, 5.6, 2.2, 5.2, 0x9ca3af);
      b.box(0, 7.7, -0.7, 4.4, 1.4, 4.0, 0x78716c);
      // Iconic winding 14-GATE DEFENSIVE RAMPART ROAD spiraling up the sheer cliff face!
      const gates: [number, number, number][] = [
        [-2.8, 0.9, 3.8], [-0.4, 1.7, 3.6], [2.2, 2.5, 3.1], [3.6, 3.4, 1.4],
        [3.1, 4.5, -0.8], [1.8, 5.5, 1.8], [-0.6, 6.4, 2.1], [-2.2, 7.4, 1.2],
      ];
      for (const [gx, gy, gz] of gates) {
        // Stone defensive gatehouse with red terracotta roof & arched passage
        b.box(gx, gy, gz, 1.05, 1.0, 0.95, 0xf8fafc);
        b.box(gx, gy + 1.0, gz, 1.2, 0.45, 1.1, 0xb91c1c);
        b.box(gx, gy, gz + 0.48, 0.42, 0.62, 0.1, 0x1e293b); // arched gate portal
      }
      // Gleaming unconquered Hochosterwitz Summit Citadel crowning the peak!
      b.box(0, 9.1, -0.7, 4.2, 2.6, 3.6, 0xf8fafc);
      b.box(0, 11.7, -0.7, 4.5, 0.95, 3.8, 0xb91c1c); // steep red-clay citadel roofs
      // Tall white summit watchtower keep & corner bastion turrets
      b.box(-1.2, 9.1, -1.2, 1.6, 4.8, 1.6, 0xf8fafc);
      b.box(-1.2, 13.9, -1.2, 1.8, 1.2, 1.8, 0x991b1b);
      b.box(-1.2, 15.1, -1.2, 0.75, 0.9, 0.75, 0x7f1d1d);
      b.box(1.5, 9.1, -0.2, 1.25, 3.8, 1.25, 0xe7e5e4);
      b.box(1.5, 12.9, -0.2, 1.4, 1.0, 1.4, 0xb91c1c);
      // Warm castle keep windows
      b.box(0.2, 10.2, 1.14, 0.55, 0.75, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      // Green pine trees dotting the steep rock base
      for (const [px, pz] of [[-4.8, 3.2], [4.8, 2.8], [-4.6, -3.4], [4.6, -3.2]] as [number, number][]) {
        b.box(px, 0.9, pz, 0.34, 1.3, 0.34, 0x451a03);
        b.box(px, 2.2, pz, 1.4, 1.5, 1.4, 0x15803d);
      }
      return true;
    }

    case 'at4kitzbuehel': {
      // Fresh winter snow-blanketed Tyrolean alpine valley & Vorderstadt lane
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0xe2e8f0);
      b.box(0, 0.55, 1.8, 12.4, 0.22, 6.2, 0xf8fafc); // snowy cobblestone village square
      // Legendary Hahnenkamm snowy ski slope (the Streif!) descending from the rear-right
      b.box(1.2, 0.55, -3.2, 10.6, 2.4, 4.4, 0xe2e8f0);
      b.box(2.0, 2.95, -3.6, 8.6, 2.4, 3.4, 0xf1f5f9);
      b.box(2.8, 5.35, -4.0, 6.2, 2.2, 2.6, 0xffffff); // Hahnenkamm snowy summit ridge
      // Red & blue alpine slalom race gates zigzagging down the snowy Streif run!
      for (const [gx, gy, gz, col] of [[1.4, 5.35, -2.9, 0xef4444], [2.8, 3.2, -2.1, 0x2563eb], [0.8, 2.95, -1.6, 0xef4444]] as [number, number, number, number][]) {
        b.box(gx, gy, gz, 0.14, 0.85, 0.14, col);
        b.box(gx + 0.45, gy, gz, 0.14, 0.85, 0.14, col);
      }
      // Iconic Hahnenkamm alpine cable-car tower & crimson ski gondolas suspended in midair!
      b.box(4.2, 5.35, -3.8, 0.55, 2.8, 0.55, 0x475569); // upper pylon
      b.box(-2.8, 0.77, 0.6, 0.55, 3.2, 0.55, 0x475569); // lower village station pylon
      // Suspended crimson ski gondolas gliding above the village
      for (const [cx, cy, cz] of [[2.2, 6.6, -2.5], [-0.4, 5.0, -0.8]] as [number, number, number][]) {
        b.box(cx, cy + 0.85, cz, 0.12, 0.75, 0.12, 0x334155); // hanger arm
        b.box(cx, cy, cz, 1.05, 0.9, 0.85, 0xdc2626); // bright red Tyrolean gondola
        b.box(cx, cy + 0.35, cz + 0.44, 0.75, 0.38, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Kitzbühel's iconic PASTEL FRESCOED VORDERSTADT TYROLEAN TOWNHOUSES dusted with snow!
      const chalets: [number, number, number, number][] = [
        [-4.6, 2.0, 3.1, 0xfda4af], // Alpine rose pink
        [-2.4, 2.1, 3.5, 0xfef08a], // Tyrolean butter yellow
        [-0.2, 2.0, 3.2, 0x93c5fd], // pastel sky blue
        [2.0, 2.0, 3.4, 0xa7f3d0], // mint green
        [4.2, 2.0, 3.0, 0xfdba74], // warm apricot
      ];
      for (const [hx, hw, hh, col] of chalets) {
        b.box(hx, 0.77, 2.8, hw, hh, 2.2, col);
        // Steep snow-laden overhanging Tyrolean timber gable roofs
        b.box(hx, 0.77 + hh, 2.8, hw + 0.35, 0.75, 2.5, 0x78350f);
        b.box(hx, 1.52 + hh, 2.8, hw - 0.15, 0.45, 2.3, 0xffffff); // thick snow blanket on roof!
        // Warm glowing golden chalet windows & timber balconies
        b.box(hx, 2.1, 3.94, 0.95, 0.75, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
        b.box(hx, 1.85, 4.02, 1.25, 0.25, 0.25, 0x78350f);
      }
      // Snow-dusted Tyrolean alpine spruce trees along the ski slope
      for (const [px, py, pz] of [[-4.6, 0.77, -1.6], [-2.8, 2.95, -3.2], [4.8, 2.95, -2.0], [5.2, 0.77, 0.4]] as [number, number, number][]) {
        b.box(px, py, pz, 0.3, 1.0, 0.3, 0x451a03);
        b.box(px, py + 1.0, pz, 1.4, 1.1, 1.4, 0x166534);
        b.box(px, py + 2.1, pz, 1.0, 0.65, 1.0, 0xffffff); // fresh alpine snow on branches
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
