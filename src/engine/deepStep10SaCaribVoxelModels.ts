import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 10 — Paraguay (+8), Guyana (+8), Bahamas (+8), Puerto Rico (+8) = 32 models
export function buildDeepStep10SaCaribVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇵🇾 PARAGUAY (+8)
    // ==========================================
    case 'py10panteonheroes': {
      // Ceremonial Plaza de los Héroes granite base & stepped marble plinth
      b.box(0, 0, 0, 12.6, 0.55, 12.2, 0x94a3b8);
      b.box(0, 0.55, 0, 10.6, 0.35, 10.2, 0xe2e8f0);
      b.box(0, 0.9, 0.3, 8.8, 0.35, 8.6, 0xf1f5f9);
      // Eternal flame altar on front plaza steps
      b.box(0, 0.9, 4.4, 1.3, 0.55, 1.3, 0x64748b);
      b.box(0, 1.45, 4.4, 0.45, 0.65, 0.45, 0xf97316, { emissive: 0xf59e0b, emissiveIntensity: 1.1 });
      // Paraguayan tricolor ceremonial flagpole on side
      b.box(-4.6, 0.55, 4.2, 0.2, 5.2, 0.2, 0xcbd5e1);
      b.box(-4.0, 5.3, 4.2, 1.1, 0.24, 0.08, 0xdc2626);
      b.box(-4.0, 5.06, 4.2, 1.1, 0.24, 0.08, 0xf8fafc);
      b.box(-4.0, 4.82, 4.2, 1.1, 0.24, 0.08, 0x1d4ed8);
      // Blush-cream neoclassical cruciform mausoleum hall
      const cream = 0xfef3c7;
      const ivory = 0xfffbeb;
      const domeBlue = 0x7dd3fc;
      const domeSlate = 0x38bdf8;
      b.box(0, 1.25, -0.4, 6.8, 3.6, 6.4, cream);
      b.box(0, 4.85, -0.4, 7.2, 0.45, 6.8, ivory);
      // Grand front Corinthian 6-column portico & triangular pediment
      b.box(0, 1.25, 3.1, 5.4, 0.4, 1.3, 0xe2e8f0);
      for (const cx of [-2.2, -1.32, -0.44, 0.44, 1.32, 2.2]) {
        b.box(cx, 1.65, 3.3, 0.36, 3.1, 0.36, ivory);
      }
      b.box(0, 1.65, 2.72, 1.8, 2.5, 0.25, 0x1e293b); // Ceremonial bronze portal
      b.box(0, 4.75, 3.2, 5.8, 0.42, 1.5, ivory);
      b.box(0, 5.17, 3.2, 4.2, 0.42, 1.3, cream);
      b.box(0, 5.59, 3.2, 2.4, 0.4, 1.1, ivory);
      // Octagonal windowed drum & ribbed Invalides-inspired pale-blue dome
      b.box(0, 5.3, -0.4, 4.4, 1.7, 4.4, ivory);
      for (const wx of [-1.2, 0, 1.2]) {
        b.box(wx, 5.6, 1.84, 0.48, 0.95, 0.14, 0x334155);
        b.box(wx, 5.6, -2.64, 0.48, 0.95, 0.14, 0x334155);
      }
      b.box(0, 7.0, -0.4, 4.2, 0.9, 4.2, domeBlue);
      b.box(0, 7.9, -0.4, 3.3, 0.8, 3.3, domeSlate);
      b.box(0, 8.7, -0.4, 2.1, 0.65, 2.1, domeBlue);
      // Gilded lantern cupola & finial spire
      b.box(0, 9.35, -0.4, 1.1, 0.9, 1.1, ivory);
      b.box(0, 10.25, -0.4, 0.65, 0.55, 0.65, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      b.box(0, 10.8, -0.4, 0.22, 1.1, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      return true;
    }

    case 'py10jesustavarangue': {
      // Quiet emerald Itapúa hilltop meadow
      b.box(0, 0, 0, 13.0, 0.7, 12.4, 0x15803d);
      b.box(0, 0.68, 0, 11.4, 0.35, 10.8, 0x16a34a);
      // Carved red-sandstone Jesuit courtyard terrace
      b.box(0, 1.0, 0.2, 9.6, 0.35, 9.4, 0xd6d3d1);
      const redStone = 0xb45309;
      const warmStone = 0xd97706;
      const darkStone = 0x78350f;
      // Monumental open-sky unfinished basilica facade with THREE iconic Mudéjar trilobed (trefoil) portals!
      b.box(-3.6, 1.35, 3.4, 1.3, 5.2, 1.1, redStone);
      b.box(-1.3, 1.35, 3.4, 1.0, 5.2, 1.1, warmStone);
      b.box(1.3, 1.35, 3.4, 1.0, 5.2, 1.1, warmStone);
      b.box(3.6, 1.35, 3.4, 1.3, 5.2, 1.1, redStone);
      // Trefoil (trilobed) stepped lintels crowning all three doorways
      for (const [ax, aw] of [
        [-2.45, 1.4],
        [0.0, 1.8],
        [2.45, 1.4],
      ]) {
        b.box(ax - aw * 0.42, 3.6, 3.4, 0.42, 0.55, 1.12, darkStone);
        b.box(ax + aw * 0.42, 3.6, 3.4, 0.42, 0.55, 1.12, darkStone);
        b.box(ax, 4.25, 3.4, aw * 0.65, 0.5, 1.14, warmStone);
        b.box(ax, 4.75, 3.4, aw + 0.5, 1.4, 1.1, redStone);
      }
      // Weathered stepped upper facade crest open to the sky
      b.box(0, 6.15, 3.4, 6.2, 0.9, 1.0, warmStone);
      b.box(0, 7.05, 3.4, 3.2, 0.75, 0.9, redStone);
      // Open-sky side nave walls, rhythmic buttresses & fallen interior pillars
      b.box(-4.0, 1.35, -0.6, 0.85, 4.3, 7.4, redStone);
      b.box(4.0, 1.35, -0.6, 0.85, 4.0, 7.4, redStone);
      b.box(0, 1.35, -4.1, 8.4, 4.6, 0.9, darkStone); // Back apse wall
      for (const bz of [1.2, -0.8, -2.8]) {
        b.box(-4.65, 1.35, bz, 0.65, 3.6, 0.7, warmStone);
        b.box(4.65, 1.35, bz, 0.65, 3.4, 0.7, warmStone);
        b.box(-1.8, 1.35, bz, 0.65, 2.8, 0.65, warmStone);
        b.box(1.8, 1.35, bz, 0.65, 2.5, 0.65, warmStone);
      }
      // Ruined vaulted baptistery chamber & green subtropical vines
      b.box(2.5, 1.35, -2.5, 2.2, 2.6, 2.2, warmStone);
      b.box(2.5, 3.95, -2.5, 1.6, 0.8, 1.6, redStone);
      b.box(-4.1, 5.2, 1.5, 0.7, 0.8, 1.4, 0x22c55e);
      b.box(3.9, 4.9, -2.0, 0.7, 0.7, 1.5, 0x16a34a);
      return true;
    }

    case 'py10caacupebasilica': {
      // Grand pilgrimage esplanade in the green Cordillera hills
      b.box(0, 0, 0, 13.0, 0.6, 12.4, 0xcbd5e1);
      b.box(0, 0.6, 3.2, 8.4, 0.45, 3.6, 0xe2e8f0);
      b.box(0, 1.05, 2.4, 7.0, 0.45, 2.2, 0xf8fafc);
      const white = 0xf8fafc;
      const ivory = 0xf1f5f9;
      const cobalt = 0x1d4ed8;
      const sky = 0x3b82f6;
      const gold = 0xfbbf24;
      // Main cruciform basilica nave & portico
      b.box(0, 1.5, -1.2, 8.8, 3.8, 6.2, white);
      b.box(0, 5.3, -1.2, 9.2, 0.4, 6.6, ivory);
      // Front arched arcade & pediment
      for (const ax of [-2.2, -0.75, 0.75, 2.2]) {
        b.box(ax, 1.7, 1.94, 0.85, 2.4, 0.16, 0x1e3a8a);
      }
      b.box(0, 5.7, 1.6, 4.6, 1.1, 0.8, white);
      b.box(0, 6.8, 1.6, 2.8, 0.65, 0.7, ivory);
      // Twin symmetrical neoclassical bell towers with blue cupolas
      for (const tx of [-3.7, 3.7]) {
        b.box(tx, 1.5, 1.3, 1.7, 6.4, 1.7, white);
        b.box(tx, 6.2, 2.18, 0.75, 1.1, 0.14, 0x1e293b); // Belfry arch
        b.box(tx, 7.9, 1.3, 1.95, 0.32, 1.95, ivory);
        b.box(tx, 8.22, 1.3, 1.35, 0.95, 1.35, cobalt);
        b.box(tx, 9.17, 1.3, 0.75, 0.65, 0.75, sky);
        b.box(tx, 9.82, 1.3, 0.2, 0.8, 0.2, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      }
      // Towering central cobalt-and-white Marian pilgrimage dome
      b.box(0, 5.7, -1.5, 4.6, 1.8, 4.6, white);
      b.box(0, 7.5, -1.5, 4.3, 1.15, 4.3, cobalt);
      b.box(0, 8.65, -1.5, 3.3, 0.95, 3.3, sky);
      b.box(0, 9.6, -1.5, 2.1, 0.7, 2.1, cobalt);
      b.box(0, 10.3, -1.5, 0.95, 0.85, 0.95, white);
      b.box(0, 11.15, -1.5, 0.26, 1.25, 0.26, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Flanking Cordillera palms & warm plaza lanterns
      for (const px of [-5.2, 5.2]) {
        b.box(px, 0.6, 3.8, 0.34, 2.8, 0.34, 0x78350f);
        b.box(px, 3.4, 3.8, 1.7, 0.55, 1.7, 0x16a34a);
        b.box(px, 3.95, 3.8, 1.0, 0.35, 1.0, 0x22c55e);
      }
      b.box(-2.4, 1.05, 4.8, 0.24, 1.5, 0.24, 0x475569);
      b.box(-2.4, 2.55, 4.8, 0.36, 0.36, 0.36, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      b.box(2.4, 1.05, 4.8, 0.24, 1.5, 0.24, 0x475569);
      b.box(2.4, 2.55, 4.8, 0.36, 0.36, 0.36, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      return true;
    }

    case 'py10ybycuifalls': {
      // Subtropical emerald forest valley & cool stream pool
      b.box(0, 0, 0, 13.0, 0.6, 12.2, 0x14532d);
      b.box(-1.5, 0.55, 2.2, 7.6, 0.25, 5.8, 0x0284c7, { opacity: 0.8 });
      b.box(-1.5, 0.68, 2.2, 6.4, 0.14, 4.6, 0x38bdf8, { opacity: 0.72 });
      // Stepped basalt cliff & Salto Minas cascading waterfalls (left/back)
      b.box(-2.6, 0.6, -2.8, 6.8, 2.5, 4.4, 0x44403c);
      b.box(-2.9, 3.1, -3.4, 5.8, 2.3, 3.0, 0x57534e);
      b.box(-2.9, 5.4, -3.4, 5.6, 0.5, 2.8, 0x15803d);
      // Cascading twin white-and-cyan waterfall curtains + splash foam
      b.box(-3.6, 0.8, -0.55, 1.5, 4.7, 0.55, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.35, opacity: 0.85 });
      b.box(-1.3, 0.8, -0.55, 1.3, 4.5, 0.55, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.35, opacity: 0.85 });
      b.box(-2.4, 0.78, 0.1, 4.2, 0.32, 0.95, 0xf8fafc, { opacity: 0.88 });
      // Historic 1850 La Rosada Red-Brick Iron Foundry & Chimney (right bank)
      b.box(3.4, 0.6, 0.4, 4.4, 0.65, 5.2, 0x92400e);
      b.box(3.6, 1.25, -0.6, 3.0, 2.5, 2.8, 0xb91c1c); // Brick furnace house
      b.box(3.6, 3.75, -0.6, 3.3, 0.5, 3.1, 0x78350f); // Terracotta-timber pitched roof
      b.box(4.3, 1.25, -1.9, 1.25, 5.4, 1.25, 0x991b1b); // Tall tapered brick smelter chimney
      b.box(4.3, 6.65, -1.9, 0.95, 0.9, 0.95, 0x7f1d1d);
      b.box(3.6, 1.6, 0.82, 0.9, 1.1, 0.18, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 }); // Furnace glow
      // Iconic timber waterwheel beside the foundry stream
      b.box(1.9, 1.2, 0.6, 0.45, 2.2, 2.2, 0x78350f);
      b.box(1.9, 1.7, 0.6, 0.55, 1.2, 1.2, 0xb45309);
      // Subtropical canopy trees & shimmering electric-blue morpho butterflies!
      for (const [tx, ty, tz] of [
        [-5.0, 5.8, -3.5],
        [-1.0, 5.8, -4.0],
        [4.8, 1.25, 2.6],
      ]) {
        b.box(tx, ty, tz, 0.42, 1.8, 0.42, 0x78350f);
        b.box(tx, ty + 1.6, tz, 2.1, 1.1, 2.1, 0x16a34a);
        b.box(tx, ty + 2.5, tz, 1.3, 0.7, 1.3, 0x22c55e);
      }
      b.box(-0.6, 3.1, 2.0, 0.42, 0.25, 0.18, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.9 });
      b.box(0.8, 3.6, 2.8, 0.38, 0.24, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.9 });
      return true;
    }

    case 'py10treskandu': {
      // Red-earth Guairá base & layered Ybytyruzú emerald mountain peak (842 m)
      b.box(0, 0, 0, 13.0, 0.65, 12.4, 0x9a3412);
      b.box(0, 0.65, -0.3, 11.4, 1.25, 10.6, 0x15803d);
      b.box(-0.2, 1.9, -0.6, 9.2, 1.45, 8.4, 0x166534);
      b.box(-0.3, 3.35, -0.8, 7.0, 1.45, 6.2, 0x15803d);
      b.box(-0.3, 4.8, -1.0, 4.8, 1.35, 4.2, 0x22c55e);
      // Exposed sandstone cliff faces & timber mountain hiking steps
      b.box(-2.8, 2.4, 2.2, 2.2, 2.4, 1.5, 0x78716c);
      b.box(2.6, 2.9, 1.8, 1.9, 2.1, 1.4, 0x57534e);
      for (let s = 0; s < 6; s++) {
        b.box(1.5 - s * 0.28, 0.9 + s * 0.88, 4.6 - s * 0.8, 1.05, 0.28, 0.72, 0xb45309);
      }
      // Summit wooden viewing deck
      b.box(-0.2, 6.15, -0.2, 3.2, 0.3, 2.4, 0x92400e);
      b.box(-0.2, 6.45, 0.95, 3.2, 0.42, 0.16, 0xd97706);
      // Iconic twin red-and-white summit radio relay towers
      for (const [mx, mz, mh] of [
        [-1.1, -1.5, 4.6],
        [1.1, -1.8, 3.8],
      ]) {
        const segs = 6;
        for (let i = 0; i < segs; i++) {
          const col = i % 2 === 0 ? 0xdc2626 : 0xf8fafc;
          const w = 0.52 - i * 0.05;
          b.box(mx, 6.15 + i * (mh / segs), mz, w, mh / segs, w, col);
        }
        b.box(mx, 6.15 + mh, mz, 0.28, 0.35, 0.28, 0xef4444, { emissive: 0xef4444, emissiveIntensity: 1.0 });
      }
      // Blooming pink Paraguayan lapacho trees along the flanks
      for (const [lx, ly, lz] of [
        [-4.2, 1.9, 2.6],
        [4.2, 1.9, 2.0],
        [-3.4, 3.35, -3.0],
        [3.2, 3.35, -2.6],
      ]) {
        b.box(lx, ly, lz, 0.35, 1.3, 0.35, 0x78350f);
        b.box(lx, ly + 1.25, lz, 1.6, 0.9, 1.6, 0xec4899);
        b.box(lx, ly + 2.05, lz, 0.95, 0.5, 0.95, 0xf472b6);
      }
      // Drifting white cloud wisps encircling the ridge
      b.box(-4.2, 6.8, -2.5, 2.5, 0.55, 1.5, 0xf8fafc, { opacity: 0.78 });
      b.box(4.0, 6.4, -3.2, 2.2, 0.5, 1.4, 0xf8fafc, { opacity: 0.74 });
      return true;
    }

    case 'py10chacolagunas': {
      // Sun-baked ochre Gran Chaco plain & glistening white salt rim
      b.box(0, 0, 0, 13.0, 0.72, 12.2, 0xd97706);
      b.box(-0.6, 0.7, 0.6, 9.6, 0.22, 7.6, 0xfef3c7); // Salt crust border
      // Shimmering turquoise-and-rose Campo María saline lagoon
      b.box(-0.8, 0.78, 0.8, 8.2, 0.16, 6.2, 0x38bdf8, { opacity: 0.82 });
      b.box(-2.0, 0.86, 1.2, 4.4, 0.12, 3.6, 0xf9a8d4, { opacity: 0.55 });
      // Flock of graceful pink Chilean flamingos wading in the salt lagoon!
      for (const [fx, fz] of [
        [-3.2, 1.8],
        [-1.8, 0.4],
        [-0.4, 2.4],
        [0.8, 0.9],
        [-2.4, -0.9],
        [1.6, 2.2],
      ]) {
        b.box(fx, 0.72, fz, 0.12, 0.95, 0.12, 0xfb7185); // Slender legs
        b.box(fx, 1.65, fz, 0.55, 0.38, 0.36, 0xf43f5e); // Pink plumage body
        b.box(fx + 0.25, 2.0, fz, 0.14, 0.52, 0.14, 0xfb7185); // Curved neck
        b.box(fx + 0.34, 2.38, fz, 0.24, 0.16, 0.16, 0xfda4af); // Head & beak
      }
      // Iconic swollen green-trunked Samu'ũ (Palo Borracho) bottle trees bursting with pink blossoms!
      for (const [bx, bz, s] of [
        [4.2, -2.8, 1.0],
        [-4.6, -3.4, 0.88],
        [4.8, 2.8, 0.82],
      ]) {
        b.box(bx, 0.55, bz, 0.85 * s, 0.8, 0.85 * s, 0x4d7c0f);
        b.box(bx, 1.35, bz, 1.35 * s, 1.5, 1.35 * s, 0x65a30d); // Bulbous bottle belly!
        b.box(bx, 2.85, bz, 0.7 * s, 1.0, 0.7 * s, 0x4d7c0f);
        b.box(bx, 3.85, bz, 2.4 * s, 1.05 * s, 2.4 * s, 0x15803d);
        b.box(bx, 4.7 * s, bz, 1.7 * s, 0.65 * s, 1.7 * s, 0xf472b6); // Pink orchid blossoms
      }
      // Elevated rustic Chaco timber birdwatching blind & ladder
      b.box(4.2, 0.55, -0.2, 0.24, 2.2, 0.24, 0x78350f);
      b.box(2.8, 0.55, -0.2, 0.24, 2.2, 0.24, 0x78350f);
      b.box(4.2, 0.55, -1.6, 0.24, 2.2, 0.24, 0x78350f);
      b.box(2.8, 0.55, -1.6, 0.24, 2.2, 0.24, 0x78350f);
      b.box(3.5, 2.75, -0.9, 2.0, 1.35, 1.9, 0x92400e);
      b.box(2.5, 3.35, -0.9, 0.16, 0.42, 1.4, 0x1c1917); // Observation viewing slit
      b.box(3.5, 4.1, -0.9, 2.35, 0.35, 2.25, 0xb45309); // Slanted thatch roof
      return true;
    }

    case 'py10puenteheroeschaco': {
      // Wide shimmering Paraguay River & riverbanks
      b.box(0, 0, 0, 13.4, 0.55, 11.4, 0x0369a1);
      b.box(0, 0.52, 0, 12.8, 0.12, 10.6, 0x0ea5e9, { opacity: 0.78 });
      b.box(-6.0, 0.55, 0, 1.4, 1.5, 6.2, 0x15803d); // Asunción bank
      b.box(6.0, 0.55, 0, 1.4, 1.5, 6.2, 0x65a30d); // Chaco'i bank
      // Sleek white-and-slate 603 m highway & bikeway deck
      b.box(0, 2.2, 0, 13.0, 0.48, 2.3, 0x475569);
      b.box(0, 2.68, 0, 13.0, 0.14, 2.5, 0xe2e8f0);
      b.box(0, 2.82, 0, 12.6, 0.08, 0.16, 0xfbbf24); // Center highway stripe
      // TWIN 132 m white concrete A-frame pylons rising dramatically from river piers!
      for (const px of [-2.8, 2.8]) {
        b.box(px, 0.55, 0, 1.4, 1.7, 3.0, 0x94a3b8); // Concrete water pier
        // Tapered twin pylon legs meeting above the deck
        b.box(px, 2.2, -1.15, 0.65, 6.6, 0.55, 0xf8fafc);
        b.box(px, 2.2, 1.15, 0.65, 6.6, 0.55, 0xf8fafc);
        b.box(px, 5.6, 0, 0.58, 0.42, 2.2, 0xe2e8f0); // Crossbeam 1
        b.box(px, 8.5, 0, 0.68, 0.85, 2.6, 0xf8fafc); // Top crown beam
        b.box(px, 9.35, 0, 0.62, 0.9, 1.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 }); // LED tip
        // Glowing harp-fan cable stays stretching down to the bridge deck
        for (let c = 1; c <= 4; c++) {
          const span = c * 0.62;
          const h = 8.4 - c * 1.15;
          b.box(px - span, 2.8 + (h - 2.8) * 0.5, -1.05, 0.12, h - 2.8, 0.12, 0xfef08a, {
            emissive: 0xf59e0b,
            emissiveIntensity: 0.45,
          });
          b.box(px + span, 2.8 + (h - 2.8) * 0.5, 1.05, 0.12, h - 2.8, 0.12, 0xfef08a, {
            emissive: 0xf59e0b,
            emissiveIntensity: 0.45,
          });
        }
      }
      // River barge gliding along the Paraguay River beneath the center span
      b.box(0.0, 0.64, 3.2, 2.2, 0.38, 0.95, 0x7f1d1d);
      b.box(-0.6, 1.02, 3.2, 0.75, 0.45, 0.75, 0xf8fafc);
      return true;
    }

    case 'py10sancosmedamian': {
      // Sunlit Itapúa red-soil courtyard & stone flagstones
      b.box(0, 0, 0, 12.8, 0.6, 12.0, 0xd6d3d1);
      b.box(0, 0.58, 0, 11.4, 0.16, 10.6, 0xe7e5e4);
      const wall = 0xfef3c7;
      const tile = 0xb91c1c;
      const timber = 0x78350f;
      // 17th-century colonial Jesuit mission gallery & terracotta barrel-tile roof (left & back)
      b.box(-1.6, 0.74, -3.2, 8.2, 2.8, 2.6, wall);
      b.box(-1.6, 3.54, -3.2, 8.6, 0.55, 3.2, tile);
      b.box(-1.6, 4.09, -3.2, 8.4, 0.45, 1.8, 0x991b1b);
      // Shaded colonial arched verandah colonnade
      for (const cx of [-5.2, -3.8, -2.4, -1.0, 0.4, 1.8]) {
        b.box(cx, 0.74, -1.5, 0.34, 2.6, 0.34, timber);
      }
      b.box(-1.7, 3.3, -1.5, 7.6, 0.28, 0.4, timber);
      // Iconic 18th-century carved sandstone astronomical sundial in the courtyard!
      b.box(-2.4, 0.74, 2.2, 2.1, 0.4, 2.1, 0xa8a29e);
      b.box(-2.4, 1.14, 2.2, 0.95, 1.75, 0.95, 0xd97706);
      b.box(-2.4, 2.89, 2.2, 1.45, 0.24, 1.45, 0xf59e0b);
      b.box(-2.4, 3.13, 2.2, 0.14, 0.95, 0.55, 0x1e293b); // Angled brass gnomon
      // Modern Buenaventura Suárez starry planetarium dome (right side)
      b.box(3.4, 0.74, 1.2, 4.0, 1.5, 4.0, 0x1e293b);
      b.box(3.4, 2.24, 1.2, 3.7, 1.1, 3.7, 0xe2e8f0);
      b.box(3.4, 3.34, 1.2, 2.9, 0.95, 2.9, 0xf8fafc);
      b.box(3.4, 4.29, 1.2, 1.75, 0.65, 1.75, 0xe2e8f0);
      b.box(3.4, 3.6, 2.95, 0.55, 1.35, 0.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.7 }); // Telescope slit
      // Decorative astronomical stars glowing softly above the dome
      b.box(3.4, 5.4, 1.2, 0.32, 0.32, 0.32, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      b.box(-4.6, 0.74, 3.4, 0.36, 2.4, 0.36, 0x78350f);
      b.box(-4.6, 3.14, 3.4, 1.8, 0.85, 1.8, 0x15803d);
      return true;
    }

    // ==========================================
    // 🇬🇾 GUYANA (+8)
    // ==========================================
    case 'gy10stabroekmarket': {
      // Georgetown waterfront cobble plaza & Demerara river edge
      b.box(0, 0, 0, 13.0, 0.55, 12.2, 0x94a3b8);
      b.box(0, 0.45, -5.0, 13.0, 0.16, 2.2, 0x92400e, { opacity: 0.82 }); // Demerara River bank
      const crimson = 0xdc2626;
      const white = 0xf8fafc;
      const slate = 0x334155;
      // Sprawling 1881 Victorian prefabricated cast-iron market hall
      b.box(0, 0.55, -0.9, 9.6, 3.0, 5.4, white);
      b.box(0, 3.55, -0.9, 10.0, 0.55, 5.8, crimson);
      b.box(0, 4.1, -0.9, 8.6, 0.55, 3.8, 0xb91c1c);
      b.box(0, 4.65, -0.9, 7.2, 0.45, 2.0, 0x991b1b);
      // Arched market arcade openings & colorful tropical produce stalls
      for (const sx of [-3.6, -2.0, 2.0, 3.6]) {
        b.box(sx, 0.7, 1.84, 1.0, 2.2, 0.16, 0x1e293b);
      }
      b.box(-3.6, 0.55, 3.4, 1.6, 0.9, 1.2, 0xf59e0b); // Mango stall
      b.box(-3.6, 1.75, 3.4, 1.8, 0.22, 1.4, 0x16a34a);
      b.box(3.6, 0.55, 3.4, 1.6, 0.9, 1.2, 0xec4899); // Spice & fabric stall
      b.box(3.6, 1.75, 3.4, 1.8, 0.22, 1.4, 0x0ea5e9);
      // ICONIC 38 m crimson-and-white four-faced Victorian cast-iron clock tower!
      b.box(0, 0.55, 1.8, 2.8, 4.2, 2.6, crimson);
      b.box(0, 0.9, 3.12, 1.5, 2.5, 0.18, 0x1e293b); // Grand central entry arch
      b.box(0, 4.75, 1.8, 2.5, 2.4, 2.5, white);
      // Glowing four-sided clock faces
      b.box(0, 5.65, 3.08, 1.25, 1.25, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(0, 5.65, 0.52, 1.25, 1.25, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(-1.28, 5.65, 1.8, 0.12, 1.25, 1.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(1.28, 5.65, 1.8, 0.12, 1.25, 1.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Ornate cast-iron belfry & crimson pyramid spire
      b.box(0, 7.15, 1.8, 2.8, 0.35, 2.8, crimson);
      b.box(0, 7.5, 1.8, 1.9, 1.5, 1.9, slate);
      b.box(0, 9.0, 1.8, 2.1, 0.95, 2.1, crimson);
      b.box(0, 9.95, 1.8, 1.3, 0.95, 1.3, 0xb91c1c);
      b.box(0, 10.9, 1.8, 0.55, 0.9, 0.55, white);
      b.box(0, 11.8, 1.8, 0.18, 0.9, 0.18, 0xfbbf24);
      return true;
    }

    case 'gy10fortzeelandia': {
      // Wide amber-blue Essequibo River surrounding verdant Fort Island
      b.box(0, 0, 0, 13.4, 0.5, 12.4, 0x0e7490);
      b.box(0, 0.48, 0, 12.8, 0.12, 11.6, 0x0891b2, { opacity: 0.75 });
      b.box(0, 0.5, -0.3, 10.4, 0.55, 8.8, 0x15803d); // Lush Fort Island shore
      // Wooden Essequibo boat jetty
      b.box(0, 0.65, 4.8, 1.5, 0.25, 2.8, 0x78350f);
      // 1744 Dutch Red-Brick Lozenge Fortress (left)
      const brick = 0xb45309;
      const darkBrick = 0x92400e;
      b.box(-2.4, 1.05, 0.4, 4.4, 2.4, 4.2, brick);
      b.box(-2.4, 3.45, 0.4, 4.7, 0.38, 4.5, darkBrick); // Crenellated parapet
      b.box(-2.4, 1.05, 0.4, 2.6, 3.2, 2.4, 0x78350f); // Inner bastion blockhouse
      // Corner watch turrets & antique black iron cannons
      for (const [cx, cz] of [
        [-4.5, 2.4],
        [-0.3, 2.4],
        [-4.5, -1.6],
        [-0.3, -1.6],
      ]) {
        b.box(cx, 1.05, cz, 0.95, 2.9, 0.95, darkBrick);
      }
      b.box(-3.6, 3.85, 2.4, 0.32, 0.32, 1.05, 0x1e293b);
      b.box(-1.2, 3.85, 2.4, 0.32, 0.32, 1.05, 0x1e293b);
      // Adjoining 1752 Court of Policy colonial brick hall (right)
      b.box(2.7, 1.05, -0.8, 4.0, 2.8, 3.4, 0x9a3412);
      b.box(2.7, 3.85, -0.8, 4.4, 0.65, 3.8, 0x334155); // Steep Dutch hipped slate roof
      b.box(2.7, 4.5, -0.8, 3.2, 0.65, 2.4, 0x1e293b);
      b.box(2.7, 5.15, -0.8, 1.9, 0.45, 1.1, 0x334155);
      // White louvered colonial shutters on Court of Policy
      for (const wx of [1.5, 2.7, 3.9]) {
        b.box(wx, 2.2, 0.94, 0.55, 0.95, 0.14, 0xf8fafc);
      }
      // Tall tropical coconut palms framing the historic island
      for (const [px, pz] of [
        [-4.6, -3.5],
        [4.6, 2.5],
        [4.5, -3.5],
      ]) {
        b.box(px, 1.05, pz, 0.32, 3.2, 0.32, 0x78350f);
        b.box(px, 4.25, pz, 1.8, 0.55, 1.8, 0x22c55e);
      }
      return true;
    }

    case 'gy10demeraraharbour': {
      // Broad tidal amber-teal Demerara River
      b.box(0, 0, 0, 13.4, 0.75, 11.4, 0x0e7490);
      b.box(0, 0.7, 0, 12.8, 0.16, 10.6, 0x0284c7, { opacity: 0.72 });
      // East and West Demerara river approaches
      b.box(-6.1, 0.75, 0, 1.4, 1.25, 6.0, 0x16a34a);
      b.box(6.1, 0.75, 0, 1.4, 1.25, 6.0, 0x16a34a);
      // Rhythmic floating steel pontoons riding directly on the Demerara tides!
      for (const px of [-5.0, -3.7, -2.4, 2.4, 3.7, 5.0]) {
        b.box(px, 0.52, 0, 0.9, 0.58, 2.8, 0x1e293b);
        b.box(px, 1.1, 0, 0.75, 0.25, 2.4, 0xdc2626); // Red waterline trim
      }
      // Low floating modular truss bridge wings
      b.box(-3.8, 1.35, 0, 4.8, 0.35, 1.85, 0x64748b);
      b.box(3.8, 1.35, 0, 4.8, 0.35, 1.85, 0x64748b);
      // Elevated twin high-clearance retractor steel truss spans in the center!
      for (const sx of [-1.8, 1.8]) {
        b.box(sx, 0.55, 0, 1.1, 2.5, 2.6, 0x334155); // High truss pontoon towers
      }
      b.box(0, 2.9, 0, 4.8, 0.38, 1.9, 0x94a3b8); // Elevated center shipping span
      // Steel truss arches & red warning beacons atop the retractor span
      for (const tz of [-0.88, 0.88]) {
        b.box(0, 3.28, tz, 4.4, 0.24, 0.18, 0xe2e8f0);
        b.box(0, 4.75, tz, 3.0, 0.28, 0.22, 0xcbd5e1);
        for (const bx of [-1.7, -0.6, 0.6, 1.7]) {
          b.box(bx, 3.3, tz, 0.22, 1.55, 0.2, 0xcbd5e1);
        }
      }
      b.box(-1.6, 5.05, 0, 0.3, 0.3, 0.3, 0xef4444, { emissive: 0xef4444, emissiveIntensity: 0.9 });
      b.box(1.6, 5.05, 0, 0.3, 0.3, 0.3, 0xef4444, { emissive: 0xef4444, emissiveIntensity: 0.9 });
      // Ocean cargo ship gliding cleanly beneath the elevated central span
      b.box(0, 0.62, 3.2, 1.2, 0.52, 3.4, 0x991b1b);
      b.box(0, 1.14, 4.0, 1.0, 0.72, 0.9, 0xf8fafc);
      b.box(0, 1.14, 2.5, 0.85, 0.45, 1.1, 0xf59e0b);
      return true;
    }

    case 'gy10kanukumountains': {
      // Golden Rupununi savanna edge transitioning into emerald Kanuku Mountains
      b.box(0, 0, 0, 13.0, 0.6, 12.2, 0xca8a04);
      b.box(0, 0.58, -1.0, 11.8, 0.7, 9.6, 0x15803d);
      // Sparkling mountain creek winding out onto the savanna
      b.box(-1.6, 0.58, 3.4, 2.2, 0.14, 4.8, 0x38bdf8, { opacity: 0.82 });
      // Dramatic twin forested granite domes of the Kanuku range
      b.box(-2.4, 1.25, -1.8, 6.2, 2.4, 5.8, 0x166534);
      b.box(-2.5, 3.65, -2.0, 4.4, 2.2, 4.0, 0x64748b); // Exposed gray granite flank
      b.box(-2.5, 5.85, -2.0, 3.0, 1.2, 2.8, 0x15803d); // Forested crest
      b.box(2.5, 1.25, -1.4, 5.6, 2.1, 5.4, 0x15803d);
      b.box(2.6, 3.35, -1.5, 3.8, 1.9, 3.6, 0x475569); // Granite shoulder
      b.box(2.6, 5.25, -1.5, 2.4, 0.95, 2.4, 0x22c55e);
      // Drifting white mist wisps clinging to the Kanuku peaks
      b.box(-2.2, 6.6, -1.4, 3.2, 0.48, 1.4, 0xf8fafc, { opacity: 0.75 });
      b.box(2.8, 6.0, -2.4, 2.4, 0.45, 1.3, 0xf8fafc, { opacity: 0.72 });
      // Towering emergent silk-cotton tree with nesting Harpy Eagle (foreground right)
      b.box(3.4, 0.6, 3.0, 0.55, 3.6, 0.55, 0x78350f);
      b.box(3.4, 4.2, 3.0, 2.6, 0.85, 2.6, 0x16a34a);
      b.box(3.4, 5.05, 3.0, 1.4, 0.4, 1.4, 0x92400e); // Stick nest
      // Sculpted Harpy Eagle perched proudly atop its nest!
      b.box(3.4, 5.45, 3.0, 0.55, 0.75, 0.45, 0xf8fafc); // White breast
      b.box(3.4, 5.65, 2.85, 0.75, 0.55, 0.25, 0x334155); // Slate folded wings
      b.box(3.4, 6.2, 3.0, 0.42, 0.42, 0.42, 0xcbd5e1); // Iconic twin-feathered crown
      b.box(3.4, 6.55, 2.9, 0.5, 0.22, 0.16, 0x1e293b);
      return true;
    }

    case 'gy10kykoveral': {
      // Dramatic triple blackwater river confluence (Essequibo, Cuyuni, Mazaruni)
      b.box(0, 0, 0, 13.4, 0.52, 12.4, 0x155e75);
      b.box(-3.6, 0.48, -2.4, 5.4, 0.12, 6.6, 0x0e7490, { opacity: 0.78 });
      b.box(3.6, 0.48, -2.4, 5.4, 0.12, 6.6, 0x0369a1, { opacity: 0.78 });
      b.box(0, 0.48, 3.6, 12.0, 0.12, 4.4, 0x0891b2, { opacity: 0.75 });
      // Tiny rugged gray granite islet & golden sandbar tip
      b.box(0, 0.5, -0.3, 6.8, 0.95, 6.4, 0x64748b);
      b.box(0, 1.45, -0.3, 5.8, 0.35, 5.4, 0x15803d);
      b.box(0, 0.55, 3.2, 2.8, 0.25, 1.4, 0xfde68a); // Golden sand tip
      // ICONIC solitary 1616 Dutch red-brick arched fortress gateway!
      const brick = 0xb45309;
      const oldBrick = 0x78350f;
      b.box(-1.35, 1.8, -0.2, 1.15, 3.9, 1.15, brick);
      b.box(1.35, 1.8, -0.2, 1.15, 3.9, 1.15, brick);
      b.box(0, 4.9, -0.2, 3.85, 1.05, 1.15, oldBrick);
      b.box(0, 5.95, -0.2, 2.6, 0.65, 1.0, brick); // Weathered crown
      // Low crumbling side fort wall & moss vines
      b.box(-2.4, 1.8, -1.8, 0.75, 1.8, 2.6, oldBrick);
      b.box(2.2, 1.8, -1.6, 0.75, 1.4, 2.2, brick);
      b.box(-1.3, 5.6, -0.2, 0.9, 0.5, 0.9, 0x22c55e); // Moss growing on ruins
      // Swaying riverside palms & small wooden Bartica boat approaching
      for (const [px, pz] of [
        [-2.2, 1.2],
        [2.3, 0.9],
      ]) {
        b.box(px, 1.8, pz, 0.28, 3.2, 0.28, 0x78350f);
        b.box(px, 5.0, pz, 1.75, 0.5, 1.75, 0x16a34a);
      }
      b.box(2.8, 0.62, 4.4, 2.1, 0.36, 0.78, 0x92400e); // Wooden riverboat
      b.box(2.8, 0.98, 4.4, 1.1, 0.28, 0.58, 0xf8fafc);
      return true;
    }

    case 'gy10georgetownlighthouse': {
      // Churning Atlantic ocean & Georgetown's historic concrete Seawall
      b.box(0, 0, 3.4, 13.0, 0.55, 5.4, 0x0369a1);
      b.box(0, 0.5, 3.6, 12.6, 0.14, 4.6, 0x38bdf8, { opacity: 0.74 });
      b.box(0, 0.55, 0.7, 13.0, 1.2, 1.1, 0x94a3b8); // Concrete Atlantic Seawall
      b.box(0, 0, -3.0, 13.0, 1.2, 6.4, 0x16a34a); // Breezy green Kingston lawns
      b.box(0, 1.2, -0.4, 13.0, 0.2, 1.6, 0xe2e8f0); // Seawall promenade
      // 1830 OCTAGONAL RED-AND-WHITE VERTICALLY STRIPED GEORGETOWN LIGHTHOUSE!
      b.box(0, 1.2, -2.5, 3.6, 0.85, 3.6, 0x475569); // Greenheart-piled plinth
      // Vertical red & white stripes across all 4 visible faces using alternating ribs
      const levels: [number, number, number][] = [
        [2.05, 2.6, 2.8],
        [4.65, 2.4, 2.4],
        [7.05, 2.2, 2.0],
      ];
      for (const [ly, lh, lw] of levels) {
        b.box(0, ly, -2.5, lw, lh, lw, 0xf8fafc); // Crisp white core
        // Bold crimson vertical corner & center stripes!
        const r = lw * 0.48;
        b.box(0, ly, -2.5 + r, lw * 0.34, lh, 0.2, 0xdc2626);
        b.box(0, ly, -2.5 - r, lw * 0.34, lh, 0.2, 0xdc2626);
        b.box(r, ly, -2.5, 0.2, lh, lw * 0.34, 0xdc2626);
        b.box(-r, ly, -2.5, 0.2, lh, lw * 0.34, 0xdc2626);
      }
      // Black iron gallery deck, glowing Fresnel lantern & cupola dome
      b.box(0, 9.25, -2.5, 2.65, 0.35, 2.65, 0x1e293b);
      b.box(0, 9.6, -2.5, 1.5, 1.35, 1.5, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      b.box(0, 10.95, -2.5, 1.75, 0.65, 1.75, 0x1e293b);
      b.box(0, 11.6, -2.5, 0.85, 0.55, 0.85, 0xdc2626);
      b.box(0, 12.15, -2.5, 0.18, 0.75, 0.18, 0xfbbf24);
      // Keeper's white timber cottage & swaying coastal palms
      b.box(4.0, 1.2, -2.6, 2.4, 1.7, 2.2, 0xf8fafc);
      b.box(4.0, 2.9, -2.6, 2.7, 0.55, 2.5, 0xdc2626);
      for (const px of [-4.4, -2.6, 4.6]) {
        b.box(px, 1.2, -0.5, 0.3, 2.9, 0.3, 0x78350f);
        b.box(px, 4.1, -0.5, 1.65, 0.5, 1.65, 0x15803d);
      }
      return true;
    }

    case 'gy10rewaecolodge': {
      // Mirror-calm Amazon oxbow lagoon at Rewa & Rupununi confluence
      b.box(0, 0, 0, 13.0, 0.55, 12.2, 0x0f766e);
      b.box(0, 0.5, 1.2, 12.4, 0.12, 8.2, 0x14b8a6, { opacity: 0.72 });
      // Pristine rainforest bank along rear/left
      b.box(-1.6, 0.55, -3.4, 9.8, 0.8, 4.8, 0x14532d);
      b.box(-4.4, 0.55, 0.2, 4.0, 0.75, 6.2, 0x15803d);
      // TWO authentic indigenous Makushi palm-thatched conical Benab eco-cabins!
      for (const [bx, bz, s] of [
        [-3.4, -2.2, 1.0],
        [1.2, -3.0, 0.85],
      ]) {
        // Timber stilts & deck
        b.box(bx, 1.3, bz, 2.6 * s, 0.28, 2.6 * s, 0x78350f);
        b.box(bx - 0.9 * s, 1.58, bz + 0.9 * s, 0.24, 1.4, 0.24, 0x92400e);
        b.box(bx + 0.9 * s, 1.58, bz + 0.9 * s, 0.24, 1.4, 0.24, 0x92400e);
        b.box(bx - 0.9 * s, 1.58, bz - 0.9 * s, 0.24, 1.4, 0.24, 0x92400e);
        b.box(bx + 0.9 * s, 1.58, bz - 0.9 * s, 0.24, 1.4, 0.24, 0x92400e);
        b.box(bx, 1.58, bz, 1.7 * s, 1.2, 1.7 * s, 0xfef3c7); // Warm cabin core
        // Conical layered palm-thatch roof
        b.box(bx, 2.85, bz, 3.2 * s, 0.55, 3.2 * s, 0xb45309);
        b.box(bx, 3.4, bz, 2.3 * s, 0.55, 2.3 * s, 0xd97706);
        b.box(bx, 3.95, bz, 1.3 * s, 0.5, 1.3 * s, 0xb45309);
        b.box(bx, 4.45, bz, 0.55 * s, 0.45, 0.55 * s, 0x92400e);
      }
      // Wooden river dock & traditional Makushi dugout canoe
      b.box(-1.5, 0.8, 0.6, 1.2, 0.22, 3.2, 0x78350f);
      b.box(-0.6, 0.65, 2.8, 2.6, 0.34, 0.65, 0x92400e);
      // Giant prehistoric silver-and-crimson ARAPAIMA fish leaping in the lagoon!
      b.box(2.8, 0.85, 2.4, 2.3, 0.55, 0.62, 0x94a3b8); // Sleek silver body
      b.box(3.8, 0.9, 2.4, 0.85, 0.48, 0.52, 0xdc2626); // Iconic crimson tail scales!
      b.box(2.8, 0.62, 2.4, 3.0, 0.14, 1.3, 0xe0f2fe, { opacity: 0.85 }); // Splash ring
      // Towering rainforest trees behind the lodge
      for (const [tx, tz] of [
        [-5.2, -4.2],
        [-0.8, -4.6],
        [4.2, -3.6],
      ]) {
        b.box(tx, 1.3, tz, 0.42, 3.4, 0.42, 0x78350f);
        b.box(tx, 4.5, tz, 2.3, 1.25, 2.3, 0x16a34a);
        b.box(tx, 5.5, tz, 1.4, 0.75, 1.4, 0x22c55e);
      }
      return true;
    }

    case 'gy10fortnassau': {
      // Wide Berbice River & historic New Amsterdam waterfront plaza
      b.box(0, 0, 3.6, 13.0, 0.55, 5.0, 0x0e7490);
      b.box(0, 0.5, 3.8, 12.6, 0.12, 4.2, 0x0284c7, { opacity: 0.72 });
      b.box(0, 0, -2.2, 13.0, 1.05, 7.2, 0xd6d3d1);
      // Timber Berbice river stelling pier
      b.box(3.2, 0.75, 3.4, 2.0, 0.26, 4.2, 0x78350f);
      // Elevated circular ceremonial plaza & 1763 Bronze Freedom Monument (left-center)
      b.box(-2.2, 1.05, -0.6, 5.2, 0.45, 5.2, 0xe7e5e4);
      b.box(-2.2, 1.5, -0.6, 3.4, 0.65, 3.4, 0x94a3b8);
      b.box(-2.2, 2.15, -0.6, 1.8, 2.2, 1.8, 0x64748b); // Tall stone plinth
      // Sculpted bronze Cuffy figure raising torch/shield skyward!
      b.box(-2.2, 4.35, -0.6, 0.95, 2.2, 0.75, 0x78350f);
      b.box(-2.2, 6.55, -0.6, 0.65, 0.65, 0.65, 0x92400e);
      b.box(-1.55, 5.6, -0.6, 0.35, 1.7, 0.35, 0xb45309); // Raised right arm
      b.box(-1.55, 7.3, -0.6, 0.42, 0.52, 0.42, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.95 }); // Flame
      // Historic whitewashed colonial timber New Amsterdam Town Hall (right)
      b.box(3.2, 1.05, -2.4, 4.2, 2.9, 3.4, 0xf8fafc);
      b.box(3.2, 3.95, -2.4, 4.5, 0.65, 3.7, 0x15803d); // Green colonial pitched roof
      b.box(3.2, 4.6, -2.4, 3.3, 0.6, 2.3, 0x166534);
      b.box(3.2, 5.2, -2.4, 1.15, 1.2, 1.15, 0xf8fafc); // Rooftop belfry cupola
      b.box(3.2, 6.4, -2.4, 0.95, 0.6, 0.95, 0x15803d);
      for (const wx of [1.9, 3.2, 4.5]) {
        b.box(wx, 2.2, -0.66, 0.55, 1.05, 0.14, 0x14532d); // Louvered colonial shutters
      }
      // Royal palms framing the Berbice riverfront
      for (const px of [-5.2, 0.6]) {
        b.box(px, 1.05, 0.6, 0.3, 3.0, 0.3, 0x78350f);
        b.box(px, 4.05, 0.6, 1.7, 0.5, 1.7, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇧🇸 BAHAMAS (+8)
    // ==========================================
    case 'bs10glasswindowbridge': {
      // Dramatic TWO-TONE OCEAN SPLIT: Midnight-cobalt Atlantic (right) vs Electric-turquoise Bight (left)!
      b.box(-3.3, 0, 0, 6.6, 0.55, 12.2, 0x06b6d4); // Calm glowing turquoise Bight of Eleuthera
      b.box(-3.3, 0.52, 0, 6.2, 0.12, 11.4, 0x22d3ee, { opacity: 0.78 });
      b.box(3.3, 0, 0, 6.6, 0.55, 12.2, 0x1e3a8a); // Deep ink-blue Atlantic Ocean!
      b.box(3.3, 0.52, 0, 6.2, 0.18, 11.4, 0x1d4ed8, { opacity: 0.85 });
      // Crashing white Atlantic wave spray foaming against the dark rock chasm
      b.box(1.5, 0.7, 0.4, 1.3, 0.55, 4.2, 0xf8fafc, { opacity: 0.9 });
      b.box(2.8, 0.72, -1.8, 1.2, 0.42, 2.8, 0xe0f2fe, { opacity: 0.85 });
      // Razor-thin dark charcoal jagged limestone cliff headlands (North & South Eleuthera)
      const rockDark = 0x334155;
      const rockMed = 0x475569;
      b.box(0, 0.55, -4.1, 3.6, 2.7, 4.0, rockDark);
      b.box(-0.2, 3.25, -4.3, 2.8, 0.8, 3.4, rockMed);
      b.box(-0.2, 4.05, -4.6, 2.2, 0.4, 2.4, 0x15803d); // Coastal scrub
      b.box(0, 0.55, 4.1, 3.6, 2.7, 4.0, rockDark);
      b.box(0.2, 3.25, 4.3, 2.8, 0.8, 3.4, rockMed);
      b.box(0.2, 4.05, 4.6, 2.2, 0.4, 2.4, 0x16a34a);
      // Submerged jagged limestone teeth visible beneath the narrow 9-meter chasm
      b.box(-0.4, 0.55, -1.5, 1.4, 1.1, 1.1, rockMed);
      b.box(0.4, 0.55, 1.4, 1.5, 1.1, 1.1, rockDark);
      // Narrow coastal concrete Glass Window Bridge spanning straight over the chasm!
      b.box(0, 3.1, 0, 1.9, 0.45, 7.6, 0x94a3b8);
      b.box(0, 3.55, 0, 1.4, 0.1, 7.6, 0x334155); // Queen's Highway asphalt
      b.box(0, 3.65, 0, 0.14, 0.06, 7.4, 0xfbbf24); // Yellow highway center line
      b.box(-0.88, 3.55, 0, 0.16, 0.48, 5.0, 0xe2e8f0); // Bridge guardrail (Bight side)
      b.box(0.88, 3.55, 0, 0.16, 0.48, 5.0, 0xe2e8f0); // Bridge guardrail (Atlantic side)
      // Tiny red rental car crossing the narrowest bridge on Earth!
      b.box(0.25, 3.66, 0.2, 0.55, 0.36, 1.1, 0xef4444);
      b.box(0.25, 4.02, 0.1, 0.46, 0.26, 0.58, 0xbae6fd);
      return true;
    }

    case 'bs10lucayangoldrock': {
      // Sweeping low-tide rippled ivory sandbars of Gold Rock Beach & turquoise shallows (front/right)
      b.box(0, 0, 2.8, 13.0, 0.52, 6.4, 0x06b6d4);
      b.box(0, 0.5, 3.4, 12.6, 0.14, 4.8, 0x22d3ee, { opacity: 0.78 });
      // Signature Gold Rock Beach low-tide rippled ivory sandbars!
      b.box(1.2, 0.52, 1.6, 10.6, 0.3, 2.2, 0xfef3c7);
      b.box(2.2, 0.55, 3.2, 6.6, 0.2, 1.0, 0xfffbeb);
      b.box(-1.8, 0.55, 4.4, 5.2, 0.18, 0.9, 0xfef3c7);
      // Raised limestone karst forest shelf & sunken emerald pool of Ben's Cave (back/left)
      b.box(0, 0.5, -2.8, 13.0, 1.6, 5.4, 0xd6d3d1);
      b.box(0, 2.1, -2.8, 12.6, 0.35, 5.0, 0x15803d);
      // Sunken crystalline freshwater cavern opening (Ben's Cave)
      b.box(-2.8, 0.85, -2.6, 4.4, 0.9, 3.6, 0x0d9488, { emissive: 0x14b8a6, emissiveIntensity: 0.45, opacity: 0.88 });
      b.box(-2.8, 1.9, -4.2, 4.8, 1.6, 1.2, 0xa8a29e); // Overhanging cave limestone brow
      // Hanging limestone stalactites & wooden spiral cave steps
      for (const sx of [-4.0, -3.1, -2.2, -1.4]) {
        b.box(sx, 2.2, -3.7, 0.22, 0.85, 0.22, 0xe7e5e4);
      }
      for (let s = 0; s < 4; s++) {
        b.box(-0.9, 1.15 + s * 0.32, -1.6 + s * 0.25, 0.85, 0.16, 0.45, 0x92400e);
      }
      // Elevated timber mangrove boardwalk winding from the forest out to Gold Rock Beach!
      b.box(2.6, 0.85, -0.2, 1.15, 0.22, 4.6, 0xb45309);
      b.box(2.05, 1.07, -0.2, 0.12, 0.45, 4.6, 0x78350f);
      b.box(3.15, 1.07, -0.2, 0.12, 0.45, 4.6, 0x78350f);
      // Dense red mangroves & Bahamian casuarina pines
      for (const [mx, mz] of [
        [0.4, -0.6],
        [4.6, -0.8],
        [4.8, -3.6],
        [-5.2, -1.2],
      ]) {
        b.box(mx, 0.8, mz, 0.34, 2.3, 0.34, 0x78350f);
        b.box(mx, 3.0, mz, 2.0, 0.95, 2.0, 0x16a34a);
      }
      return true;
    }

    case 'bs10thunderballgrotto': {
      // Crystal-clear electric-cyan Exuma reef shallows
      b.box(0, 0, 0, 13.0, 0.55, 12.2, 0x06b6d4);
      b.box(0, 0.52, 0, 12.2, 0.14, 11.4, 0x38bdf8, { opacity: 0.72 });
      const rock = 0xa8a29e;
      const darkRock = 0x78716c;
      const sand = 0xfef3c7;
      // Sculpted hollow limestone sea islet dome with wide tidal snorkeling arch!
      b.box(-3.2, 0.55, -0.4, 2.6, 4.2, 6.2, darkRock); // Left grotto wall
      b.box(3.2, 0.55, -0.4, 2.6, 4.2, 6.2, darkRock); // Right grotto wall
      b.box(0, 0.55, -3.2, 6.6, 4.4, 2.2, rock); // Back grotto wall
      // Vaulted hollow ceiling pierced by natural skylight holes!
      b.box(-2.1, 4.75, -0.4, 3.0, 1.15, 5.4, rock);
      b.box(2.1, 4.75, -0.4, 3.0, 1.15, 5.4, rock);
      b.box(0, 4.75, 2.0, 3.6, 1.1, 1.4, rock); // Front arch brow
      b.box(0, 4.75, -2.6, 3.6, 1.1, 1.6, rock);
      b.box(-1.6, 5.9, -0.8, 3.6, 0.65, 3.6, 0x16a34a); // Scrub cactus & greenery on island roof
      b.box(1.9, 5.9, -1.2, 2.4, 0.55, 2.8, 0x15803d);
      // Glowing golden vertical sunbeam pouring through the central roof skylight!
      b.box(0, 0.75, -0.2, 1.55, 4.8, 1.55, 0xfef08a, {
        emissive: 0xfacc15,
        emissiveIntensity: 0.75,
        opacity: 0.34,
      });
      // Sunlit glowing underwater coral shelves & neon yellowtail fish inside the grotto!
      b.box(0, 0.62, -0.2, 3.6, 0.25, 3.6, sand);
      b.box(-1.3, 0.85, 0.8, 1.1, 0.75, 1.0, 0xf97316); // Orange coral head
      b.box(1.2, 0.85, -1.0, 1.0, 0.7, 1.0, 0xec4899); // Pink sea fan
      for (const [fx, fy, fz] of [
        [-0.4, 1.5, 1.8],
        [0.6, 1.9, 2.2],
        [0.1, 1.4, 0.5],
        [-0.8, 2.0, 0.0],
      ]) {
        b.box(fx, fy, fz, 0.42, 0.22, 0.16, 0xfde047, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      }
      // Small anchored Exuma speedboat bobbing outside the cave arch
      b.box(3.4, 0.65, 4.4, 2.1, 0.42, 0.95, 0xf8fafc);
      b.box(3.4, 1.07, 4.4, 0.85, 0.35, 0.75, 0x0284c7);
      return true;
    }

    case 'bs10androsbarrierreef': {
      // Dramatic two-tier seabed: sunlit turquoise coral shelf (left) plunging into deep-indigo Tongue of the Ocean (right)!
      b.box(-2.2, 0, 0, 8.6, 1.6, 11.8, 0xd6d3d1); // Limestone barrier reef platform
      b.box(-2.2, 1.6, 0, 8.2, 0.35, 11.2, 0xfef3c7); // Coral sand crest
      // Deep-indigo 1,800 m vertical drop-off wall (Tongue of the Ocean!)
      b.box(4.2, 0, 0, 4.4, 0.55, 11.8, 0x0f172a);
      b.box(4.2, 0.55, 0, 4.2, 0.2, 11.4, 0x1e3a8a, { opacity: 0.9 });
      // Sheer vertical reef wall ledges
      b.box(2.1, 0.55, -2.4, 0.85, 1.5, 3.6, 0x64748b);
      b.box(2.1, 0.55, 2.6, 0.85, 1.5, 3.6, 0x475569);
      // Translucent shallow turquoise water glowing over the barrier reef
      b.box(-2.2, 2.0, 0, 8.4, 0.2, 11.2, 0x22d3ee, { opacity: 0.42 });
      // Thriving vibrant golden elkhorn coral trees, purple tube sponges & magenta sea fans!
      const corals: [number, number, number, number, number][] = [
        [-4.2, -3.0, 1.6, 2.0, 0xf59e0b], // Golden elkhorn coral
        [-1.8, -1.6, 1.8, 2.3, 0xf97316], // Giant staghorn cluster
        [0.4, -3.2, 1.5, 1.8, 0xa855f7], // Purple tube sponges
        [-3.6, 1.8, 1.7, 2.1, 0xec4899], // Magenta sea fan
        [-0.8, 2.6, 1.6, 1.9, 0x10b981], // Emerald brain coral
        [0.8, 0.4, 1.5, 2.2, 0xfbbf24], // Reef rim elkhorn tower
      ];
      for (const [cx, cz, cw, ch, col] of corals) {
        b.box(cx, 1.95, cz, cw * 0.55, ch * 0.5, cw * 0.55, col);
        b.box(cx - cw * 0.25, 1.95 + ch * 0.45, cz, cw * 0.6, ch * 0.55, cw * 0.45, col);
        b.box(cx + cw * 0.25, 1.95 + ch * 0.55, cz + 0.2, cw * 0.55, ch * 0.45, cw * 0.5, col);
      }
      // Graceful spotted eagle ray soaring over the abyssal reef wall!
      b.box(3.2, 3.2, 0.4, 2.4, 0.22, 1.6, 0x1e293b);
      b.box(3.2, 3.42, 0.4, 1.4, 0.14, 0.9, 0x94a3b8); // Spotted dorsal pattern
      b.box(4.6, 3.22, 0.4, 1.4, 0.1, 0.12, 0x334155); // Long whip tail
      return true;
    }

    case 'bs10inaguaflamingos': {
      // Sun-glazed rose-tinted Lake Rosa salt flats & sparkling white salt crystals
      b.box(0, 0, 0, 13.0, 0.72, 12.2, 0xfda4af);
      b.box(0, 0.7, 0.4, 11.4, 0.16, 9.6, 0xf9a8d4, { opacity: 0.78 });
      // Crisp white crystalline salt pan banks
      b.box(-4.8, 0.72, -4.0, 3.2, 0.45, 3.4, 0xf8fafc);
      b.box(4.6, 0.72, -3.6, 3.4, 0.5, 4.0, 0xfffbeb);
      // Low scrub mangrove islet & park warden observation tower (back right)
      b.box(4.6, 0.95, -3.6, 0.24, 3.2, 0.24, 0x78350f);
      b.box(3.2, 0.95, -3.6, 0.24, 3.2, 0.24, 0x78350f);
      b.box(4.6, 0.95, -2.2, 0.24, 3.2, 0.24, 0x78350f);
      b.box(3.2, 0.95, -2.2, 0.24, 3.2, 0.24, 0x78350f);
      b.box(3.9, 4.15, -2.9, 2.0, 0.28, 2.0, 0xb45309);
      b.box(3.9, 5.5, -2.9, 2.2, 0.35, 2.2, 0x92400e); // Shade canopy roof
      b.box(-4.6, 0.9, -3.8, 2.2, 1.2, 2.0, 0x15803d); // Coastal scrub
      // VIBRANT COLONY OF WEST INDIAN FLAMINGOS (vermilion-orange & coral-crimson)!
      const flock: [number, number, number][] = [
        [-3.6, 2.2, 1.0],
        [-2.0, 0.8, 1.05],
        [-0.4, 2.8, 0.95],
        [1.2, 1.2, 1.08],
        [2.8, 2.8, 0.92],
        [-1.0, -1.6, 1.0],
        [0.8, -0.8, 0.98],
        [-3.2, -0.6, 0.95],
        [3.4, 0.6, 1.0],
      ];
      for (const [fx, fz, s] of flock) {
        b.box(fx, 0.62, fz, 0.12, 1.15 * s, 0.12, 0xfb7185);
        b.box(fx, 1.75 * s, fz, 0.65 * s, 0.45 * s, 0.42 * s, 0xf97316, {
          emissive: 0xea580c,
          emissiveIntensity: 0.25,
        }); // Fiery West Indian vermilion body!
        b.box(fx + 0.28 * s, 2.15 * s, fz, 0.15, 0.68 * s, 0.15, 0xf43f5e); // S-curve neck
        b.box(fx + 0.4 * s, 2.75 * s, fz, 0.28, 0.18, 0.18, 0xf43f5e); // Head
        b.box(fx + 0.56 * s, 2.68 * s, fz, 0.16, 0.14, 0.14, 0x1e293b); // Black-tipped beak
      }
      // Mud-mound flamingo nests along the shallow salt spit
      for (const [nx, nz] of [
        [-2.6, 3.6],
        [0.4, 4.0],
        [2.0, 3.8],
      ]) {
        b.box(nx, 0.62, nz, 0.72, 0.42, 0.72, 0xd6d3d1);
      }
      return true;
    }

    case 'bs10fortcharlotte': {
      // Green Nassau hilltop ridge & deep rock-cut dry limestone moat
      b.box(0, 0, 0, 13.0, 0.65, 12.4, 0x15803d);
      b.box(0, 0.65, -0.4, 10.6, 0.4, 9.8, 0x78716c); // Excavated moat floor
      const limestone = 0xfef3c7;
      const agedStone = 0xd6d3d1;
      const darkStone = 0xa8a29e;
      // Outer counterscarp wall & wooden drawbridge crossing the dry moat!
      b.box(-3.6, 0.65, 4.4, 3.8, 1.35, 0.9, agedStone);
      b.box(3.6, 0.65, 4.4, 3.8, 1.35, 0.9, agedStone);
      b.box(0, 1.85, 3.6, 2.1, 0.24, 3.4, 0x78350f); // Sturdy timber drawbridge
      b.box(-0.95, 2.09, 3.6, 0.14, 0.45, 3.4, 0x92400e);
      b.box(0.95, 2.09, 3.6, 0.14, 0.45, 3.4, 0x92400e);
      // Massive 1788 honey-colored coral-limestone fortress bastions!
      b.box(0, 1.05, -0.8, 8.4, 3.2, 6.2, limestone);
      b.box(0, 4.25, -0.8, 8.8, 0.5, 6.6, agedStone);
      // Angled corner triangular bastions
      b.corners(3.8, 1.05, 1.9, 3.6, 1.9, darkStone);
      // Arched fort gateway leading into subterranean dungeons
      b.box(0, 1.25, 2.34, 1.5, 2.2, 0.2, 0x1c1917);
      // Inner garrison barracks & British/Bahamian lookout flagpole
      b.box(0, 4.75, -1.6, 4.8, 1.8, 2.6, limestone);
      b.box(0, 6.55, -1.6, 5.1, 0.45, 2.9, 0x991b1b);
      b.box(-2.8, 4.75, 1.2, 0.18, 3.8, 0.18, 0xf8fafc);
      b.box(-2.1, 7.9, 1.2, 1.2, 0.7, 0.08, 0x06b6d4); // Bahamian aquamarine flag
      // Rows of antique black iron cannons guarding western Nassau Harbour!
      for (const cx of [-2.8, -1.2, 1.2, 2.8]) {
        b.box(cx, 4.75, -3.6, 0.34, 0.34, 1.15, 0x1e293b);
        b.box(cx, 4.75, 2.0, 0.34, 0.34, 1.1, 0x1e293b);
      }
      return true;
    }

    case 'bs10cloistersversailles': {
      // Shimmering turquoise Nassau Harbour edge & seven stepped emerald Versailles garden terraces
      b.box(0, 0, 4.8, 13.0, 0.5, 2.6, 0x06b6d4);
      b.box(0, 0, -1.2, 13.0, 0.75, 9.6, 0x15803d);
      b.box(0, 0.75, -1.8, 11.4, 0.65, 8.0, 0x16a34a);
      b.box(0, 1.4, -2.4, 9.8, 0.65, 6.4, 0x22c55e);
      // Central Versailles stone stairs & sky-blue reflecting pool
      b.box(0, 0.75, 1.8, 3.0, 0.16, 3.2, 0x38bdf8, { opacity: 0.85 });
      b.box(0, 0.75, 0.0, 2.8, 0.7, 0.7, 0xe7e5e4);
      b.box(0, 1.4, -0.7, 2.8, 0.7, 0.7, 0xf5f5f4);
      // White marble classical sculptures flanking the garden axis
      for (const sx of [-2.4, 2.4]) {
        b.box(sx, 0.75, 1.8, 0.7, 0.75, 0.7, 0xe2e8f0);
        b.box(sx, 1.5, 1.8, 0.42, 1.15, 0.42, 0xf8fafc);
      }
      // AUTHENTIC 14TH-CENTURY FRENCH GOTHIC LIMESTONE CLOISTERS ARCHES!
      const stone = 0xf5f5f4;
      const warmStone = 0xe7e5e4;
      b.box(0, 2.05, -2.6, 7.8, 0.35, 4.6, warmStone);
      // Four grand Gothic piers with pointed limestone arches on front & rear colonnades
      for (const px of [-3.2, -1.1, 1.1, 3.2]) {
        b.box(px, 2.4, -0.9, 0.58, 3.6, 0.58, stone);
        b.box(px, 2.4, -4.1, 0.58, 3.6, 0.58, stone);
      }
      // Pointed Gothic arch lintels & carved stone frieze
      for (const ax of [-2.15, 0, 2.15]) {
        b.box(ax, 5.75, -0.9, 1.85, 0.55, 0.52, warmStone);
        b.box(ax, 6.3, -0.9, 1.1, 0.42, 0.48, stone);
        b.box(ax, 5.75, -4.1, 1.85, 0.55, 0.52, warmStone);
        b.box(ax, 6.3, -4.1, 1.1, 0.42, 0.48, stone);
      }
      // Side Gothic arches completing the open-air cloister rectangle
      b.box(-3.2, 5.75, -2.5, 0.52, 0.55, 3.2, warmStone);
      b.box(3.2, 5.75, -2.5, 0.52, 0.55, 3.2, warmStone);
      // Tall royal palms & pink bougainvillea framing Paradise Island's terrace
      for (const [px, pz] of [
        [-4.8, 0.6],
        [4.8, 0.6],
        [-4.8, -3.4],
        [4.8, -3.4],
      ]) {
        b.box(px, 1.4, pz, 0.3, 3.8, 0.3, 0x78350f);
        b.box(px, 5.2, pz, 1.8, 0.55, 1.8, 0x15803d);
        b.box(px, 5.75, pz, 1.1, 0.35, 1.1, 0x22c55e);
      }
      return true;
    }

    case 'bs10sansalvadorlighthouse': {
      // Sparkling turquoise San Salvador coral reef & white sandy bluff
      b.box(0, 0, 0, 13.0, 0.55, 12.2, 0x06b6d4);
      b.box(0, 0.52, 0, 12.2, 0.12, 11.4, 0x22d3ee, { opacity: 0.75 });
      b.box(0, 0.55, -0.5, 9.8, 1.0, 8.8, 0xfef3c7); // Coral-sand headland
      b.box(0, 1.55, -0.8, 8.2, 0.85, 7.2, 0x16a34a); // Green Dixon Hill bluff
      // Gleaming whitewashed 1887 Dixon Hill cylindrical masonry lighthouse!
      b.box(-1.2, 2.4, -1.2, 3.0, 1.1, 3.0, 0xf8fafc);
      b.box(-1.2, 3.5, -1.2, 2.4, 2.5, 2.4, 0xf8fafc);
      b.box(-1.2, 6.0, -1.2, 2.0, 2.4, 2.0, 0xf1f5f9);
      b.box(-1.2, 8.4, -1.2, 1.7, 1.2, 1.7, 0xf8fafc);
      // Black iron gallery walkway, glowing double-flash Fresnel lens & black cupola dome
      b.box(-1.2, 9.6, -1.2, 2.45, 0.32, 2.45, 0x1e293b);
      b.box(-1.2, 9.92, -1.2, 1.35, 1.35, 1.35, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.05 });
      b.box(-1.2, 11.27, -1.2, 1.65, 0.65, 1.65, 0x1e293b);
      b.box(-1.2, 11.92, -1.2, 0.85, 0.45, 0.85, 0x334155);
      b.box(-1.2, 12.37, -1.2, 0.18, 0.75, 0.18, 0xfbbf24);
      // Traditional white Bahamian stone keeper's cottage with crimson hip roof
      b.box(2.4, 2.4, 0.4, 2.8, 1.8, 2.4, 0xf8fafc);
      b.box(2.4, 4.2, 0.4, 3.1, 0.55, 2.7, 0xdc2626);
      b.box(2.4, 4.75, 0.4, 2.0, 0.45, 1.7, 0xb91c1c);
      b.box(2.4, 3.0, 1.64, 0.65, 0.85, 0.12, 0x0284c7); // Coastal shutter
      // Commemorative white stone 1492 landfall cross overlooking the turquoise sea
      b.box(-3.6, 2.4, 2.2, 0.45, 1.8, 0.45, 0xf8fafc);
      b.box(-3.6, 3.45, 2.2, 1.15, 0.35, 0.35, 0xf8fafc);
      return true;
    }

    // ==========================================
    // 🇵🇷 PUERTO RICO (+8)
    // ==========================================
    case 'pr10parquedebombas': {
      // Sunlit Plaza Las Delicias checkerboard plaza in downtown Ponce
      b.box(0, 0, 0, 13.0, 0.58, 12.2, 0xe7e5e4);
      b.box(0, 0.56, 3.6, 9.8, 0.12, 3.4, 0xd6d3d1);
      const red = 0xdc2626;
      const black = 0x18181b;
      const gold = 0xfbbf24;
      const cream = 0xfef3c7;
      // UNMISTAKABLE 1882 RED-AND-BLACK VERTICALLY STRIPED MOORISH-VICTORIAN FIREHOUSE!
      for (let i = -4; i <= 4; i++) {
        const col = Math.abs(i) % 2 === 0 ? red : black;
        b.box(i * 0.92, 0.58, -0.6, 0.92, 4.2, 5.2, col);
      }
      // Ornate yellow-and-white Moorish fretwork arches & upper gallery balcony
      b.box(0, 2.75, 2.15, 8.6, 0.35, 0.9, cream);
      b.box(0, 3.1, 2.55, 8.6, 0.48, 0.16, gold); // Upper balcony balustrade
      for (const bx of [-3.4, -1.7, 0, 1.7, 3.4]) {
        b.box(bx, 0.58, 2.45, 0.24, 2.2, 0.24, cream);
      }
      // Central firehouse bay opening with vintage bright-red antique fire truck peeking out!
      b.box(0, 0.65, 1.98, 2.0, 1.9, 0.2, 0x09090b);
      b.box(0, 0.72, 3.1, 1.4, 0.85, 1.8, 0xef4444); // Antique Ponce fire engine
      b.box(0, 1.57, 2.8, 1.1, 0.42, 0.9, 0xfef08a);
      b.box(-0.72, 0.8, 3.4, 0.22, 0.48, 0.48, 0x18181b);
      b.box(0.72, 0.8, 3.4, 0.22, 0.48, 0.48, 0x18181b);
      // Twin pitched red-and-black gabled roofs + soaring pointed Victorian central spire!
      b.box(-2.6, 4.78, -0.6, 3.4, 0.85, 5.4, red);
      b.box(-2.6, 5.63, -0.6, 2.0, 0.75, 5.0, black);
      b.box(2.6, 4.78, -0.6, 3.4, 0.85, 5.4, red);
      b.box(2.6, 5.63, -0.6, 2.0, 0.75, 5.0, black);
      // Central watchtower belfry & pointed Moorish pinnacle
      b.box(0, 4.78, -0.4, 2.4, 2.2, 2.4, red);
      b.box(0, 5.4, 0.84, 0.9, 1.2, 0.14, gold);
      b.box(0, 6.98, -0.4, 2.7, 0.35, 2.7, black);
      b.box(0, 7.33, -0.4, 1.9, 1.2, 1.9, red);
      b.box(0, 8.53, -0.4, 1.15, 1.1, 1.15, black);
      b.box(0, 9.63, -0.4, 0.45, 0.95, 0.45, gold);
      // Royal palms framing Plaza Las Delicias
      for (const px of [-5.2, 5.2]) {
        b.box(px, 0.58, 3.4, 0.32, 3.4, 0.32, 0x78350f);
        b.box(px, 3.98, 3.4, 1.75, 0.55, 1.75, 0x16a34a);
      }
      return true;
    }

    case 'pr10caborojolighthouse': {
      // Sparkling turquoise Caribbean waters of La Playuela & Mona Passage
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0284c7);
      b.box(0, 0.52, 1.8, 12.6, 0.14, 7.6, 0x22d3ee, { opacity: 0.78 });
      // Sheer 60 m layered honey-ochre limestone coastal cliffs!
      const cliff1 = 0xd97706;
      const cliff2 = 0xf59e0b;
      const cliff3 = 0xb45309;
      b.box(0.4, 0.55, -2.0, 9.2, 2.3, 6.4, cliff3);
      b.box(0.6, 2.85, -2.2, 8.2, 2.1, 5.6, cliff1);
      b.box(0.6, 4.95, -2.2, 7.8, 0.45, 5.2, 0x65a30d); // Dry coastal grass top
      // Natural limestone sea arch (Puente de Piedra) jutting into turquoise surf!
      b.box(-4.2, 0.55, 1.2, 1.5, 2.3, 2.2, cliff1);
      b.box(-1.6, 0.55, 1.6, 1.4, 2.3, 2.0, cliff3);
      b.box(-2.9, 2.4, 1.4, 3.6, 0.75, 2.0, cliff2);
      // White crescent beach of La Playuela tucked below the cliff
      b.box(4.4, 0.55, 3.2, 3.6, 0.3, 2.6, 0xfef3c7);
      // Iconic 1882 Spanish neoclassical FARO LOS MORRILLOS atop the sheer cliff!
      b.box(0.8, 5.4, -2.2, 5.2, 1.85, 3.2, 0xf8fafc); // White stone keeper's station
      b.box(0.8, 7.25, -2.2, 5.5, 0.35, 3.5, 0x64748b); // Slate-blue cornice trim
      for (const wx of [-0.9, 0.8, 2.5]) {
        b.box(wx, 5.9, -0.56, 0.55, 0.95, 0.14, 0x3b82f6); // Spanish colonial shutters
      }
      // Central hexagonal lighthouse tower & glowing black iron lantern
      b.box(0.8, 7.6, -2.2, 1.9, 2.2, 1.9, 0xf8fafc);
      b.box(0.8, 9.8, -2.2, 2.2, 0.28, 2.2, 0x334155);
      b.box(0.8, 10.08, -2.2, 1.2, 1.15, 1.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      b.box(0.8, 11.23, -2.2, 1.45, 0.65, 1.45, 0x1e293b);
      b.box(0.8, 11.88, -2.2, 0.18, 0.65, 0.18, 0xfbbf24);
      return true;
    }

    case 'pr10lafortaleza': {
      // Blue San Juan Bay & historic Old San Juan sandstone sea bastion wall
      b.box(0, 0, 3.6, 13.0, 0.55, 4.8, 0x0284c7);
      b.box(0, 0.5, 3.8, 12.4, 0.12, 4.0, 0x38bdf8, { opacity: 0.74 });
      b.box(0, 0.55, -0.2, 11.6, 2.0, 4.2, 0xd97706); // Thick 16th-century coastal rampart
      b.box(0, 2.55, -0.2, 11.0, 0.45, 3.8, 0x16a34a); // Terraced tropical palace gardens
      const skyBlue = 0x38bdf8;
      const white = 0xf8fafc;
      const fortStone = 0xfef3c7;
      // Luminous SKY-BLUE & WHITE Neoclassical Santa Catalina's Palace!
      b.box(0, 2.55, -2.4, 8.6, 3.6, 4.4, skyBlue);
      b.box(0, 6.15, -2.4, 9.0, 0.42, 4.8, white);
      // Crisp white neoclassical arched windows & wrought-iron balconies
      for (const wx of [-3.0, -1.5, 0, 1.5, 3.0]) {
        b.box(wx, 3.1, -0.16, 0.75, 1.3, 0.16, white);
        b.box(wx, 4.75, -0.16, 0.75, 1.1, 0.16, white);
        b.box(wx, 4.55, -0.02, 0.95, 0.25, 0.24, 0x1e293b); // Iron balcony
      }
      // ICONIC TWIN 1540 MEDIEVAL CIRCULAR CRENELLATED STONE TOWERS (Torre del Homenaje & Torre Austral)!
      for (const [tx, th] of [
        [-4.2, 5.6],
        [4.2, 5.2],
      ]) {
        b.box(tx, 2.55, -2.2, 2.1, th, 2.1, fortStone);
        b.box(tx, 2.55 + th, -2.2, 2.35, 0.48, 2.35, 0xd6d3d1); // Crenellated medieval crown
        b.box(tx, 3.03 + th, -2.2, 1.5, 0.35, 1.5, 0xb45309);
      }
      // Terraced royal palms & Puerto Rican flag fluttering proudly
      for (const px of [-3.6, 3.6]) {
        b.box(px, 2.9, 1.0, 0.28, 2.4, 0.28, 0x78350f);
        b.box(px, 5.3, 1.0, 1.5, 0.45, 1.5, 0x15803d);
      }
      b.box(0, 6.57, -2.4, 0.18, 2.5, 0.18, white);
      b.box(0.55, 8.45, -2.4, 1.0, 0.62, 0.08, 0xdc2626);
      b.box(0.25, 8.45, -2.4, 0.38, 0.62, 0.1, 0x1d4ed8);
      return true;
    }

    case 'pr10riocamuycaves': {
      // Emerald mogote karst hillside sliced open to show Cueva Clara cathedral cavern!
      b.box(0, 0, 0, 13.0, 0.65, 12.2, 0x44403c);
      // Glowing subterranean turquoise Camuy River winding through the cave floor!
      b.box(0.4, 0.58, 0.8, 4.4, 0.2, 10.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.4, opacity: 0.85 });
      b.box(0.4, 0.68, 1.2, 3.2, 0.12, 9.2, 0x22d3ee, { opacity: 0.72 });
      const rock = 0x78716c;
      const warmLime = 0xa8a29e;
      const stalactite = 0xfef3c7;
      // Massive domed limestone karst cathedral walls & verdant mogote hill roof
      b.box(-4.2, 0.65, -0.6, 2.4, 5.4, 8.2, rock);
      b.box(4.2, 0.65, -0.6, 2.4, 5.4, 8.2, rock);
      b.box(0, 0.65, -4.4, 8.8, 5.8, 1.8, 0x57534e); // Deep rear cavern wall
      b.box(0, 6.05, -1.6, 10.6, 1.05, 6.8, warmLime); // Vaulted cave ceiling
      b.box(0, 7.1, -1.8, 9.6, 0.85, 5.8, 0x15803d); // Lush karst hill canopy above
      b.box(0, 7.95, -2.0, 6.6, 0.65, 4.0, 0x16a34a);
      // Dramatic hanging tropical ferns & vines draping across the sinkhole mouth!
      for (const vx of [-2.4, -1.0, 0.8, 2.2]) {
        b.box(vx, 5.4, 2.2, 0.24, 2.2, 0.24, 0x22c55e);
      }
      // Sculpted glowing limestone stalactites & rising stalagmites inside Cueva Clara!
      for (const [sx, sz, sh] of [
        [-2.0, -1.4, 2.1],
        [-0.5, -2.2, 2.5],
        [1.4, -1.6, 1.9],
        [2.2, 0.4, 1.7],
      ]) {
        b.box(sx, 6.45 - sh, sz, 0.46, sh, 0.46, stalactite);
      }
      for (const [gx, gz, gh] of [
        [-2.2, 0.8, 2.0],
        [-1.8, -2.0, 2.4],
        [2.4, -1.8, 2.2],
      ]) {
        b.box(gx, 0.65, gz, 0.68, gh, 0.68, warmLime);
        b.box(gx, 0.65 + gh, gz, 0.38, 0.65, 0.38, stalactite);
      }
      // Illuminated wooden spelunking walkway & warm cave lights along the underground gorge
      b.box(-1.6, 1.5, 2.4, 1.2, 0.22, 6.2, 0x92400e);
      b.box(-1.6, 2.0, 0.8, 0.32, 0.32, 0.32, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      b.box(2.2, 1.8, -0.6, 0.32, 0.32, 0.32, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      return true;
    }

    case 'pr10rinconlighthouse': {
      // Golden sunset surf sea & famous Domes Beach curling emerald wave!
      b.box(0, 0, 1.8, 13.0, 0.55, 8.6, 0x0284c7);
      b.box(0, 0.52, 2.0, 12.4, 0.14, 7.6, 0x06b6d4, { opacity: 0.78 });
      // Curling turquoise-and-white surf wave barrel (foreground right)
      b.box(2.8, 0.6, 3.6, 4.8, 1.25, 1.6, 0x14b8a6);
      b.box(2.8, 1.85, 3.2, 4.6, 0.5, 1.3, 0xf8fafc); // Frothing wave lip
      b.box(2.2, 1.35, 3.8, 0.32, 0.55, 0.9, 0xf97316); // Surfer & neon surfboard!
      // Breaching winter Atlantic humpback whale tail offshore (foreground left)
      b.box(-3.6, 0.65, 4.2, 0.65, 1.15, 0.55, 0x334155);
      b.box(-3.6, 1.75, 4.2, 2.0, 0.35, 0.45, 0x1e293b);
      b.box(-3.6, 0.62, 4.2, 2.2, 0.16, 1.6, 0xe0f2fe, { opacity: 0.85 });
      // Palm-fringed grassy Punta Higuero western bluff (rear)
      b.box(0, 0.55, -2.8, 12.6, 1.8, 5.8, 0xb45309);
      b.box(0, 2.35, -2.8, 12.2, 0.45, 5.4, 0x16a34a);
      // Iconic 1922 crisp white octagonal Art-Deco Punta Higuero Lighthouse!
      b.box(-0.6, 2.8, -2.8, 2.9, 1.0, 2.9, 0xe2e8f0);
      b.box(-0.6, 3.8, -2.8, 2.2, 2.8, 2.2, 0xf8fafc);
      b.box(-0.6, 6.6, -2.8, 1.85, 2.2, 1.85, 0xf1f5f9);
      b.box(-0.6, 8.8, -2.8, 2.3, 0.3, 2.3, 0x475569); // Gallery parapet
      b.box(-0.6, 9.1, -2.8, 1.25, 1.15, 1.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.05 });
      b.box(-0.6, 10.25, -2.8, 1.5, 0.65, 1.5, 0x334155);
      b.box(-0.6, 10.9, -2.8, 0.18, 0.7, 0.18, 0xfbbf24);
      // Leaning tropical coconut palms catching the western sunset
      for (const [px, pz] of [
        [-4.2, -1.2],
        [3.4, -1.6],
        [4.8, -3.4],
      ]) {
        b.box(px, 2.8, pz, 0.3, 3.2, 0.3, 0x78350f);
        b.box(px, 6.0, pz, 1.85, 0.55, 1.85, 0x15803d);
        b.box(px, 6.55, pz, 1.05, 0.32, 1.05, 0x22c55e);
      }
      return true;
    }

    case 'pr10laparguera': {
      // Glassy electric-turquoise Lajas shallow reef lagoon
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x06b6d4);
      b.box(0, 0.52, 0, 12.6, 0.14, 11.4, 0x22d3ee, { opacity: 0.78 });
      // Dense emerald red-mangrove Cayo Caracoles islet (right front)
      b.box(3.4, 0.55, 1.8, 4.2, 0.45, 3.8, 0xfef3c7); // Submerged sandbar
      for (const [mx, mz] of [
        [2.4, 1.0],
        [4.2, 1.4],
        [3.2, 2.8],
        [4.4, 2.8],
      ]) {
        b.box(mx, 0.6, mz, 0.5, 1.2, 0.5, 0x78350f); // Tangled red-mangrove prop roots
        b.box(mx, 1.8, mz, 1.7, 1.35, 1.7, 0x15803d);
        b.box(mx, 3.0, mz, 1.05, 0.55, 1.05, 0x22c55e);
      }
      // THREE colorful pastel wooden overwater STILT CASITAS hovering directly above the bay!
      const casitas: [number, number, number, number][] = [
        [-3.8, -2.4, 0xfb7185, 0x0284c7], // Coral-pink casita
        [-0.4, -3.2, 0x2dd4bf, 0xd97706], // Mint-turquoise casita
        [3.0, -2.6, 0xfde047, 0xdc2626], // Sunny yellow casita
      ];
      for (const [cx, cz, wallCol, roofCol] of casitas) {
        // Timber pilings driven into the turquoise seabed
        b.box(cx - 1.0, 0.55, cz + 0.9, 0.22, 1.5, 0.22, 0x78350f);
        b.box(cx + 1.0, 0.55, cz + 0.9, 0.22, 1.5, 0.22, 0x78350f);
        b.box(cx - 1.0, 0.55, cz - 0.9, 0.22, 1.5, 0.22, 0x78350f);
        b.box(cx + 1.0, 0.55, cz - 0.9, 0.22, 1.5, 0.22, 0x78350f);
        // Deck, colorful cottage walls, white shutter & pitched tin roof
        b.box(cx, 1.9, cz + 0.3, 2.6, 0.22, 2.8, 0xb45309);
        b.box(cx, 2.12, cz - 0.1, 2.2, 1.75, 2.0, wallCol);
        b.box(cx, 2.75, cz + 0.94, 0.65, 0.72, 0.12, 0xf8fafc);
        b.box(cx, 3.87, cz - 0.1, 2.55, 0.48, 2.35, roofCol);
        b.box(cx, 4.35, cz - 0.1, 1.65, 0.38, 1.5, roofCol);
      }
      // Connecting wooden dock & moored colorful wooden yola skiff
      b.box(-2.1, 1.7, -0.4, 5.2, 0.18, 0.85, 0x92400e);
      b.box(-2.4, 0.64, 2.8, 2.2, 0.4, 0.88, 0xf8fafc);
      b.box(-2.4, 1.04, 2.8, 1.2, 0.26, 0.7, 0xef4444);
      return true;
    }

    case 'pr10tibesceremonial': {
      // Sunlit emerald Portugués River valley north of Ponce
      b.box(0, 0, 0, 13.0, 0.6, 12.2, 0x15803d);
      b.box(4.8, 0.55, 0, 2.4, 0.16, 11.4, 0x0ea5e9, { opacity: 0.78 }); // Portugués River
      // Central pre-Columbian Taíno BATEY stone-lined ceremonial plaza!
      b.box(-0.8, 0.6, 1.0, 7.6, 0.18, 6.4, 0xd6d3d1);
      b.box(-0.8, 0.76, 1.0, 6.4, 0.1, 5.2, 0xc2410c); // Packed ceremonial earth court
      // Ring of upright carved gray Igneri & Taíno petroglyph monolith stones!
      for (const [mx, mz, mh] of [
        [-4.2, 3.6, 1.25],
        [-2.2, 3.8, 1.05],
        [0.0, 3.8, 1.4],
        [2.2, 3.6, 1.1],
        [-4.2, 1.0, 1.15],
        [2.6, 1.0, 1.25],
        [-4.2, -1.6, 1.3],
        [-2.0, -1.8, 1.05],
        [0.4, -1.8, 1.35],
        [2.4, -1.6, 1.15],
      ]) {
        b.box(mx, 0.78, mz, 0.52, mh, 0.36, 0x78716c);
        b.box(mx, 0.78 + mh * 0.55, mz + 0.18, 0.24, 0.24, 0.08, 0xfef3c7); // Carved petroglyph face
      }
      // Central solstice stone marker in the middle of the batey
      b.box(-0.8, 0.86, 1.0, 0.95, 0.45, 0.95, 0xa8a29e);
      b.box(-0.8, 1.31, 1.0, 0.42, 0.95, 0.42, 0x57534e);
      // Recreated circular conical palm-thatch TAÍNO BOHÍO huts behind the plaza!
      for (const [bx, bz, s] of [
        [-3.6, -3.6, 1.0],
        [0.4, -3.9, 1.12],
      ]) {
        b.box(bx, 0.6, bz, 2.3 * s, 1.55 * s, 2.3 * s, 0x92400e);
        b.box(bx, 0.6, bz + 1.15 * s, 0.65 * s, 1.1 * s, 0.14, 0x1c1917); // Entryway
        b.box(bx, 2.15 * s, bz, 2.9 * s, 0.65 * s, 2.9 * s, 0xb45309);
        b.box(bx, 2.8 * s, bz, 2.0 * s, 0.65 * s, 2.0 * s, 0xd97706);
        b.box(bx, 3.45 * s, bz, 1.05 * s, 0.6 * s, 1.05 * s, 0xb45309);
      }
      // Sacred spreading ceiba tree shading the indigenous ceremonial ground
      b.box(3.4, 0.6, -3.2, 0.65, 3.2, 0.65, 0x78350f);
      b.box(3.4, 3.8, -3.2, 3.2, 1.25, 3.2, 0x16a34a);
      b.box(3.4, 4.9, -3.2, 2.0, 0.7, 2.0, 0x22c55e);
      return true;
    }

    case 'pr10fajardolighthouse': {
      // Atlantic waves on left/front + glowing bioluminescent Laguna Grande on right!
      b.box(-2.4, 0, 1.2, 8.2, 0.55, 9.8, 0x0369a1);
      b.box(-2.4, 0.52, 1.6, 7.6, 0.12, 8.6, 0x38bdf8, { opacity: 0.72 });
      b.box(4.2, 0, 1.2, 4.6, 0.55, 9.8, 0x0f172a); // Laguna Grande glow side
      b.box(4.2, 0.52, 1.4, 4.0, 0.14, 8.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.65, opacity: 0.82 });
      // Rugged northeastern rocky headland cape (Las Cabezas de San Juan)
      b.box(-0.6, 0.55, -2.0, 9.2, 1.85, 6.4, 0x78716c);
      b.box(-0.6, 2.4, -2.0, 8.4, 0.55, 5.8, 0x15803d);
      // Elevated red-mangrove boardwalk stretching into Laguna Grande!
      b.box(3.6, 0.85, 2.2, 1.1, 0.2, 5.4, 0xb45309);
      for (const mz of [0.4, 2.4, 4.2]) {
        b.box(5.0, 0.6, mz, 0.35, 1.5, 0.35, 0x78350f);
        b.box(5.0, 2.0, mz, 1.45, 0.95, 1.45, 0x16a34a);
      }
      // Meticulously restored 1880 Spanish Neoclassical FARO DE LAS CABEZAS (white & golden ochre)!
      b.box(-0.8, 2.95, -2.2, 5.6, 2.0, 3.6, 0xf8fafc); // Crisp white station walls
      b.box(-0.8, 2.95, -0.36, 5.6, 0.45, 0.16, 0xd97706); // Golden ochre plinth band
      b.box(-0.8, 4.95, -2.2, 5.9, 0.42, 3.9, 0xd97706); // Ochre classical cornice
      for (const wx of [-2.4, -0.8, 0.8]) {
        b.box(wx, 3.55, -0.36, 0.65, 1.0, 0.16, 0x1e293b); // Dark iron-trimmed colonial windows
      }
      // Cylindrical white lighthouse tower topped with sleek black cast-iron cupola!
      b.box(-0.8, 5.37, -2.2, 2.1, 2.5, 2.1, 0xf8fafc);
      b.box(-0.8, 7.87, -2.2, 2.5, 0.32, 2.5, 0x1e293b);
      b.box(-0.8, 8.19, -2.2, 1.35, 1.25, 1.35, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.05 });
      b.box(-0.8, 9.44, -2.2, 1.65, 0.7, 1.65, 0x18181b);
      b.box(-0.8, 10.14, -2.2, 0.8, 0.45, 0.8, 0x334155);
      b.box(-0.8, 10.59, -2.2, 0.18, 0.75, 0.18, 0xfbbf24);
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
