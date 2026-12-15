import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 14 Batch 1 — Benin (+8), Gabon (+8), Republic of the Congo (+8), Equatorial Guinea (+8) = 32 models
export function buildDeepStep14GulfGuineaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇧🇯 BENIN (+8)
    // ==========================================
    case 'bj14portonovomosque': {
      // Porto-Novo sunlit courtyard plinth
      b.box(0, 0, 0, 10.2, 0.45, 9.0, 0xd6d3d1);
      b.box(0, 0.45, 0.2, 8.8, 0.25, 7.6, 0xe7e5e4);
      const yellow = 0xfef08a;
      const goldTrim = 0xfacc15;
      const mint = 0x86efac;
      const white = 0xf8fafc;
      const roof = 0xb91c1c;
      // Main Afro-Brazilian Baroque prayer hall body
      b.box(0, 0.7, -0.8, 6.2, 3.2, 4.6, yellow);
      b.box(0, 3.9, -0.8, 6.5, 0.32, 4.9, white);
      b.box(0, 4.22, -0.8, 5.4, 0.55, 4.1, roof);
      b.box(0, 4.77, -0.8, 3.6, 0.45, 3.4, 0x991b1b);
      // Ornate Bahian church-style Baroque front facade with mint-green & white trim
      b.box(0, 0.7, 1.65, 6.4, 3.4, 0.65, yellow);
      for (const px of [-2.85, -1.35, 1.35, 2.85]) {
        b.box(px, 0.7, 2.0, 0.36, 3.5, 0.24, white);
      }
      // Triple arched entrance portals glowing warmly
      for (const ax of [-2.1, 0, 2.1]) {
        b.box(ax, 0.85, 2.02, 0.85, 1.45, 0.16, 0x15803d);
        b.box(ax, 1.0, 2.08, 0.58, 1.1, 0.12, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      }
      // Upper mint-green louvered gallery windows
      for (const wx of [-2.1, 0, 2.1]) {
        b.box(wx, 2.75, 2.02, 0.72, 0.82, 0.16, mint);
      }
      // Iconic scrolled Baroque central pediment gable
      b.box(0, 4.1, 1.75, 4.1, 0.68, 0.52, yellow);
      b.box(0, 4.78, 1.75, 3.0, 0.65, 0.48, mint);
      b.box(0, 5.43, 1.75, 1.85, 0.58, 0.44, white);
      b.box(0, 6.01, 1.75, 0.9, 0.45, 0.38, goldTrim);
      b.box(0, 6.46, 1.75, 0.24, 0.58, 0.24, 0xf59e0b, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Symmetrical twin Aguda Baroque minaret-belfry towers
      for (const tx of [-3.35, 3.35]) {
        b.box(tx, 0.7, 1.45, 1.45, 3.6, 1.45, yellow);
        b.box(tx, 4.3, 1.45, 1.62, 0.28, 1.62, white);
        b.box(tx, 4.58, 1.45, 1.25, 1.55, 1.25, mint);
        b.box(tx, 5.15, 2.1, 0.48, 0.75, 0.14, 0x14532d);
        b.box(tx, 6.13, 1.45, 1.42, 0.26, 1.42, white);
        b.box(tx, 6.39, 1.45, 0.95, 0.85, 0.95, goldTrim);
        b.box(tx, 7.24, 1.45, 0.52, 0.55, 0.52, white);
        b.box(tx, 7.79, 1.45, 0.18, 0.55, 0.18, 0xf59e0b);
      }
      // Courtyard tropical palms
      for (const [px, pz] of [
        [-4.2, 3.5],
        [4.2, 3.5],
      ]) {
        b.box(px, 0.45, pz, 0.26, 2.2, 0.26, 0x78350f);
        b.box(px, 2.6, pz, 1.45, 0.48, 1.45, 0x15803d);
      }
      return true;
    }

    case 'bj14honmepalace': {
      // Porto-Novo ochre earth base & royal ceremonial plaza
      b.box(0, 0, 0, 10.4, 0.45, 9.4, 0xb45309);
      b.box(0, 0.45, 0.2, 9.0, 0.22, 8.0, 0xd97706);
      const laterite = 0xc2410c;
      const ochre = 0xea580c;
      const cream = 0xfef3c7;
      const thatch = 0xa16207;
      // Perimeter laterite palace compound walls
      b.box(-4.2, 0.67, -0.1, 0.55, 1.55, 7.6, laterite);
      b.box(4.2, 0.67, -0.1, 0.55, 1.55, 7.6, laterite);
      b.box(0, 0.67, -3.75, 8.95, 1.65, 0.55, laterite);
      b.box(-2.75, 0.67, 3.45, 3.4, 1.55, 0.55, laterite);
      b.box(2.75, 0.67, 3.45, 3.4, 1.55, 0.55, laterite);
      // Grand Honmè ("Inside the Doorway") front entrance gatehouse
      b.box(0, 0.67, 3.45, 2.5, 2.25, 1.25, ochre);
      b.box(0, 0.85, 3.95, 1.1, 1.45, 0.45, 0x451a03);
      b.box(0, 2.92, 3.45, 2.85, 0.5, 1.55, thatch);
      b.box(0, 3.42, 3.45, 1.85, 0.42, 1.05, 0x854d0e);
      // King Toffa I's two-story colonial-veranda audience hall at back of courtyard
      b.box(0, 0.67, -1.95, 6.2, 1.55, 2.55, cream);
      b.box(0, 2.22, -1.95, 6.5, 0.28, 2.9, 0x78350f); // Upper timber balcony deck
      b.box(0, 2.5, -2.05, 5.8, 1.45, 2.2, cream);
      // Veranda pillars along both tiers
      for (const vx of [-2.6, -1.3, 0, 1.3, 2.6]) {
        b.box(vx, 0.67, -0.58, 0.22, 1.55, 0.22, 0xf8fafc);
        b.box(vx, 2.5, -0.68, 0.22, 1.45, 0.22, 0xf8fafc);
      }
      // Glowing interior doors & royal crimson pitched roof
      for (const wx of [-1.8, 0, 1.8]) {
        b.box(wx, 2.75, -0.92, 0.62, 0.88, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      }
      b.box(0, 3.95, -1.95, 6.8, 0.48, 3.15, 0x991b1b);
      b.box(0, 4.43, -1.95, 5.5, 0.45, 2.35, 0xb91c1c);
      b.box(0, 4.88, -1.95, 3.8, 0.36, 1.45, 0x7f1d1d);
      // Circular thatched Vodoun ancestral shrine pavilion on left courtyard
      b.box(-2.45, 0.67, 1.1, 1.9, 1.35, 1.9, ochre);
      b.box(-2.45, 2.02, 1.1, 2.3, 0.55, 2.3, thatch);
      b.box(-2.45, 2.57, 1.1, 1.5, 0.48, 1.5, 0x854d0e);
      b.box(-2.45, 3.05, 1.1, 0.72, 0.38, 0.72, 0x713f12);
      // Ceremonial royal drum altar & courtyard shade tree on right
      b.box(0.1, 0.67, 0.95, 1.1, 0.65, 1.1, 0x78350f);
      b.box(0.1, 1.32, 0.95, 0.42, 0.75, 0.42, 0xfacc15);
      b.box(2.65, 0.67, 1.15, 0.42, 2.35, 0.42, 0x78350f);
      b.box(2.65, 2.95, 1.15, 2.1, 0.95, 2.1, 0x15803d);
      return true;
    }

    case 'bj14pythontemple': {
      // Ouidah sandy red-earth sacred courtyard
      b.box(0, 0, 0, 10.2, 0.48, 9.2, 0xd97706);
      b.box(0, 0.48, 0.1, 8.8, 0.22, 7.8, 0xfde68a);
      // Painted Vodoun perimeter mural walls with vibrant red/blue/yellow reliefs
      b.box(0, 0.7, -3.6, 8.8, 1.45, 0.48, 0xfef3c7);
      b.box(-4.2, 0.7, 0, 0.48, 1.45, 7.6, 0xfef3c7);
      b.box(4.2, 0.7, 0, 0.48, 1.45, 7.6, 0xfef3c7);
      b.box(-2.7, 0.7, 3.6, 3.4, 1.45, 0.48, 0xfef3c7);
      b.box(2.7, 0.7, 3.6, 3.4, 1.45, 0.48, 0xfef3c7);
      // Vivid Vodoun mural stripes on front wall
      for (const [mx, col] of [
        [-3.2, 0xdc2626],
        [-2.1, 0x2563eb],
        [2.1, 0x16a34a],
        [3.2, 0xeab308],
      ]) {
        b.box(mx, 1.05, 3.86, 0.72, 0.72, 0.12, col);
      }
      // Arched entry gateway
      b.box(0, 0.7, 3.6, 2.1, 2.05, 0.65, 0xea580c);
      b.box(0, 0.7, 3.65, 1.15, 1.5, 0.75, 0x451a03);
      // Iconic circular thatched Python Sanctuary house (left-center)
      b.box(-1.35, 0.7, -0.35, 3.4, 1.85, 3.4, 0xfef3c7);
      b.box(-1.35, 0.7, -0.35, 3.8, 1.85, 2.4, 0xfef3c7);
      b.box(-1.35, 0.7, -0.35, 2.4, 1.85, 3.8, 0xfef3c7);
      b.box(-1.35, 0.85, 1.55, 0.95, 1.35, 0.18, 0x7c2d12); // Sacred portal
      b.box(-1.35, 1.0, 1.62, 0.65, 1.0, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Multi-tiered golden conical thatch roof over python house
      b.box(-1.35, 2.55, -0.35, 4.35, 0.6, 4.35, 0xca8a04);
      b.box(-1.35, 3.15, -0.35, 3.4, 0.62, 3.4, 0xa16207);
      b.box(-1.35, 3.77, -0.35, 2.35, 0.6, 2.35, 0x854d0e);
      b.box(-1.35, 4.37, -0.35, 1.35, 0.55, 1.35, 0x713f12);
      b.box(-1.35, 4.92, -0.35, 0.55, 0.45, 0.55, 0xca8a04);
      // Giant coiled sacred royal python (Dangbé) sculpted in emerald & gold in the courtyard!
      b.box(0.65, 0.7, 1.55, 1.65, 0.36, 0.42, 0x15803d);
      b.box(1.3, 0.7, 0.9, 0.42, 0.36, 1.35, 0x16a34a);
      b.box(0.6, 0.7, 0.45, 1.35, 0.36, 0.42, 0xca8a04);
      b.box(0.15, 0.88, 1.05, 0.42, 0.52, 0.48, 0x15803d); // Raised royal python head
      b.box(0.15, 1.25, 1.25, 0.34, 0.26, 0.45, 0xfacc15);
      // Towering sacred iroko tree wrapped in white ritual cloth (right side)
      b.box(2.45, 0.7, -1.25, 1.05, 1.25, 1.05, 0x78350f);
      b.box(2.45, 1.95, -1.25, 1.15, 0.95, 1.15, 0xf8fafc); // White sacred cloth wrap
      b.box(2.45, 2.9, -1.25, 0.82, 1.35, 0.82, 0x78350f);
      b.box(2.45, 4.15, -1.25, 3.2, 1.25, 3.0, 0x15803d);
      b.box(2.35, 5.4, -1.25, 2.25, 0.85, 2.15, 0x16a34a);
      b.box(2.35, 6.25, -1.25, 1.25, 0.5, 1.25, 0x22c55e);
      return true;
    }

    case 'bj14cotonoucathedral': {
      // Cotonou lagoon channel in front & paved cathedral square
      b.box(0, 0, 3.6, 10.6, 0.38, 2.4, 0x0284c7);
      b.box(0, 0.38, 3.3, 10.2, 0.12, 1.6, 0x38bdf8, { opacity: 0.75 });
      b.box(0, 0, -0.8, 10.6, 0.65, 6.8, 0xd6d3d1);
      const red = 0xdc2626;
      const white = 0xf8fafc;
      const tile = 0x991b1b;
      // Iconic horizontal candy-striped red-and-white Romanesque cathedral nave!
      const stripeColors = [red, white, red, white, red, white, red, white];
      for (let i = 0; i < stripeColors.length; i++) {
        b.box(0.85, 0.65 + i * 0.46, -0.65, 5.2, 0.46, 5.4, stripeColors[i]);
      }
      // Pitched terracotta gable roof & striped triangular front pediment
      b.box(0.85, 4.33, -0.65, 5.6, 0.52, 5.7, tile);
      b.box(0.85, 4.85, -0.65, 4.2, 0.5, 5.4, 0xb91c1c);
      b.box(0.85, 5.35, -0.65, 2.6, 0.46, 5.1, tile);
      b.box(0.85, 5.81, -0.65, 1.1, 0.42, 4.9, white);
      // Front Romanesque entrance porch & glowing rose window
      b.box(0.85, 0.65, 2.25, 3.2, 1.85, 0.75, white);
      b.box(0.85, 2.5, 2.25, 3.4, 0.36, 0.88, red);
      b.box(0.85, 0.85, 2.62, 1.05, 1.35, 0.16, 0x78350f);
      b.box(0.85, 3.45, 2.1, 1.1, 1.1, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.65 });
      // Soaring red-and-white striped campanile bell tower on the left!
      for (let i = 0; i < 12; i++) {
        b.box(-2.65, 0.65 + i * 0.46, 0.95, 1.85, 0.46, 1.85, i % 2 === 0 ? red : white);
      }
      // Arched belfry gallery & pyramidal red spire
      b.box(-2.65, 6.17, 0.95, 2.02, 0.32, 2.02, white);
      b.box(-2.65, 6.49, 0.95, 1.55, 1.25, 1.55, red);
      b.box(-2.65, 6.75, 1.74, 0.68, 0.78, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(-2.65, 7.74, 0.95, 1.75, 0.42, 1.75, tile);
      b.box(-2.65, 8.16, 0.95, 1.1, 0.68, 1.1, 0xb91c1c);
      b.box(-2.65, 8.84, 0.95, 0.48, 0.55, 0.48, white);
      b.box(-2.65, 9.39, 0.95, 0.18, 0.72, 0.18, 0xfacc15);
      // Waterfront palm trees
      for (const px of [-4.2, 4.2]) {
        b.box(px, 0.65, 2.1, 0.25, 2.0, 0.25, 0x78350f);
        b.box(px, 2.6, 2.1, 1.35, 0.48, 1.35, 0x16a34a);
      }
      return true;
    }

    case 'bj14kotafalls': {
      // Emerald natural swimming plunge pool & Atakora gallery forest basin
      b.box(0, 0, 1.8, 10.6, 0.55, 5.4, 0x0d9488);
      b.box(0, 0.55, 2.1, 9.4, 0.14, 4.4, 0x2dd4bf, { opacity: 0.75 });
      // Stepped terracotta-red Atakora quartzite escarpment cliffs
      const rock = 0x9a3412;
      const rockLight = 0xb45309;
      const rockDark = 0x7c2d12;
      b.box(0, 0, -2.5, 10.6, 2.0, 3.6, rockDark);
      b.box(-2.8, 2.0, -2.2, 4.6, 1.4, 3.2, rock);
      b.box(2.8, 2.0, -2.2, 4.6, 1.4, 3.2, rock);
      b.box(0, 2.0, -2.8, 4.2, 1.35, 2.2, rockLight);
      b.box(0, 3.35, -3.2, 9.6, 1.55, 2.2, rock);
      b.box(0, 4.9, -3.5, 8.6, 0.95, 1.8, rockLight);
      // Upper river channel feeding the twin Kota cascades
      b.box(0, 5.75, -3.3, 3.8, 0.22, 1.5, 0x38bdf8);
      // Twin shimmering tiered silver-white & cyan waterfall curtains plunging down 3 ledges!
      for (const wx of [-1.25, 1.25]) {
        b.box(wx, 3.55, -2.15, 1.35, 2.2, 0.42, 0x7dd3fc, { opacity: 0.85 });
        b.box(wx, 3.35, -1.9, 1.15, 0.35, 0.55, 0xf0f9ff); // Mid-ledge splash foam
        b.box(wx, 1.85, -1.45, 1.5, 1.65, 0.44, 0x38bdf8, { opacity: 0.82 });
        b.box(wx, 1.65, -1.15, 1.4, 0.32, 0.55, 0xe0f2fe);
        b.box(wx, 0.55, -0.7, 1.65, 1.25, 0.48, 0xbae6fd, { opacity: 0.86 });
        b.box(wx, 0.58, -0.2, 2.05, 0.24, 1.1, 0xf8fafc, { opacity: 0.88 }); // Plunge foam pool
      }
      // Wooden eco-footbridge crossing the emerald stream in front
      b.box(0, 0.95, 3.35, 5.2, 0.22, 0.95, 0x78350f);
      b.box(-2.4, 0.55, 3.35, 0.4, 0.8, 0.95, 0x57534e);
      b.box(2.4, 0.55, 3.35, 0.4, 0.8, 0.95, 0x57534e);
      for (const rx of [-1.8, -0.6, 0.6, 1.8]) {
        b.box(rx, 1.17, 3.78, 0.14, 0.52, 0.14, 0xa16207);
        b.box(rx, 1.17, 2.92, 0.14, 0.52, 0.14, 0xa16207);
      }
      // Lush Atakora gallery forest & wild mango trees framing cliffs and pools
      for (const [tx, ty, tz, s] of [
        [-4.2, 3.4, -2.0, 2.1],
        [4.2, 3.4, -2.0, 2.2],
        [-3.1, 5.85, -3.5, 2.0],
        [3.1, 5.85, -3.5, 2.0],
        [-4.3, 0.55, 1.8, 1.8],
        [4.3, 0.55, 1.8, 1.9],
      ]) {
        b.box(tx, ty, tz, 0.42, 1.6, 0.42, 0x78350f);
        b.box(tx, ty + 1.45, tz, s, 0.95, s, 0x15803d);
        b.box(tx, ty + 2.3, tz, s * 0.68, 0.55, s * 0.68, 0x22c55e);
      }
      return true;
    }

    case 'bj14dassagrotto': {
      // Collines savanna highland base
      b.box(0, 0, 0, 10.6, 0.55, 9.4, 0x4d7c0f);
      b.box(0, 0.55, 0.6, 9.4, 0.25, 7.8, 0x65a30d);
      const granite = 0x78716c;
      const graniteDark = 0x57534e;
      const graniteLight = 0xa8a29e;
      // Colossal sculpted Dassa-Zoumé granite inselberg domes (41 Hills silhouette)
      // Central giant overhanging grotto boulder cliff!
      b.box(-0.6, 0.8, -1.9, 6.2, 2.8, 4.2, graniteDark);
      b.box(-0.5, 3.6, -1.4, 5.6, 1.8, 4.6, granite); // Dramatic rocky overhang roof above grotto!
      b.box(-0.6, 5.4, -1.7, 4.2, 1.5, 3.5, graniteLight);
      b.box(-0.6, 6.9, -1.8, 2.5, 0.95, 2.2, granite);
      // Secondary flanking granite boulder tors
      b.box(-3.8, 0.8, -0.4, 2.6, 2.4, 2.8, granite);
      b.box(-3.9, 3.2, -0.5, 1.9, 1.45, 2.0, graniteLight);
      b.box(3.5, 0.8, -1.2, 2.9, 3.1, 3.0, graniteDark);
      b.box(3.6, 3.9, -1.3, 2.1, 1.65, 2.1, granite);
      b.box(3.6, 5.55, -1.3, 1.2, 0.8, 1.2, graniteLight);
      // Candlelit Notre-Dame d'Arigbo pilgrimage cave sanctuary tucked under the boulder overhang
      b.box(-0.4, 0.8, 0.35, 3.1, 2.5, 1.25, 0x1c1917);
      b.box(-0.4, 0.95, 0.6, 2.2, 0.45, 0.85, 0xf8fafc); // White stone altar
      b.box(-0.4, 1.4, 0.45, 0.58, 1.25, 0.45, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.45 }); // Marian statue
      // Warm glowing pilgrim candle banks inside the grotto
      for (const cx of [-1.35, 0.55]) {
        b.box(cx, 1.05, 0.72, 0.55, 0.42, 0.35, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      // Winding carved stone pilgrimage staircase climbing up to the grotto plaza
      for (let s = 0; s < 4; s++) {
        b.box(-0.4, 0.8 + s * 0.22, 3.2 - s * 0.55, 2.6, 0.22, 0.6, 0xd6d3d1);
      }
      // Illuminated hilltop Way-of-the-Cross beacon atop the tallest granite dome
      b.box(-0.6, 7.85, -1.8, 0.28, 2.15, 0.28, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.5 });
      b.box(-0.6, 9.15, -1.8, 1.25, 0.26, 0.26, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.5 });
      // Savanna woodland trees nestled between boulders
      for (const [tx, tz] of [
        [-3.6, 2.6],
        [3.4, 2.3],
      ]) {
        b.box(tx, 0.8, tz, 0.32, 1.6, 0.32, 0x78350f);
        b.box(tx, 2.35, tz, 1.55, 0.78, 1.55, 0x15803d);
      }
      return true;
    }

    case 'bj14agongointo': {
      // Ingenious cutaway geological diorama of the 10m-deep Agongointo Underground Village!
      const deepEarth = 0x7c2d12;
      const laterite = 0x9a3412;
      const clayLight = 0xc2410c;
      const grass = 0x4d7c0f;
      // Subterranean laterite bedrock slab (cut open along front face so bunkers are visible!)
      b.box(0, 0, -0.7, 10.2, 3.2, 6.2, deepEarth);
      b.box(-4.35, 0, 2.7, 1.5, 3.2, 1.4, laterite);
      b.box(4.35, 0, 2.7, 1.5, 3.2, 1.4, laterite);
      b.box(-1.55, 0, 2.7, 0.9, 3.2, 1.4, laterite);
      b.box(1.55, 0, 2.7, 0.9, 3.2, 1.4, laterite);
      b.box(0, 0, 2.7, 10.2, 0.45, 1.6, clayLight); // Subterranean floor ledge
      b.box(0, 2.75, 2.7, 10.2, 0.45, 1.5, clayLight); // Underground ceiling layer
      // Three hand-carved subterranean warrior chambers glowing with warm torchlight!
      for (const cx of [-2.95, 0, 2.95]) {
        b.box(cx, 0.45, 2.45, 1.95, 2.15, 0.9, 0x1c1917);
        b.box(cx, 0.55, 2.65, 0.65, 0.45, 0.45, 0xb45309); // Clay storage pots
        b.box(cx + 0.55, 1.25, 2.6, 0.25, 0.45, 0.25, 0xfef08a, { emissive: 0xf97316, emissiveIntensity: 0.9 });
      }
      // Connecting subterranean tunnel corridor & vertical ladder chimney shafts
      b.box(0, 0.95, 2.25, 6.2, 0.9, 0.35, 0x292524);
      for (const sx of [-2.95, 0, 2.95]) {
        b.box(sx, 2.55, 2.55, 0.55, 1.25, 0.55, 0x1c1917);
      }
      // Grassy Zou Plateau surface ground atop the red laterite bedrock
      b.box(0, 3.2, -0.35, 10.4, 0.5, 7.6, grass);
      b.box(0, 3.7, -0.45, 9.6, 0.2, 6.8, 0x65a30d);
      // Three traditional round thatched Dahomey surface huts concealing the underground entry shafts!
      for (const [hx, hz, hs] of [
        [-2.95, 1.15, 1.75],
        [0.0, -1.45, 2.2],
        [2.95, 1.15, 1.75],
      ]) {
        b.box(hx, 3.9, hz, hs, 1.25, hs, 0xd97706);
        b.box(hx, 5.15, hz, hs + 0.55, 0.52, hs + 0.55, 0xa16207);
        b.box(hx, 5.67, hz, hs, 0.48, hs, 0x854d0e);
        b.box(hx, 6.15, hz, hs * 0.55, 0.42, hs * 0.55, 0x713f12);
      }
      // Savanna palm & archaeological timber shade canopy
      b.box(-3.6, 3.9, -2.2, 0.32, 2.2, 0.32, 0x78350f);
      b.box(-3.6, 6.05, -2.2, 1.7, 0.65, 1.7, 0x15803d);
      b.box(3.5, 3.9, -2.0, 2.0, 1.3, 1.6, 0xe7e5e4);
      b.box(3.5, 5.2, -2.0, 2.35, 0.35, 1.9, 0x991b1b);
      return true;
    }

    case 'bj14bioguera': {
      // Grand circular Cotonou roundabout plaza with manicured lawns & stepped terraces
      b.box(0, 0, 0, 10.6, 0.72, 10.6, 0x15803d);
      b.box(0, 0.72, 0, 8.8, 0.36, 8.8, 0xd6d3d1);
      b.box(0, 1.08, 0, 6.8, 0.38, 6.8, 0xe7e5e4);
      // Four Beninese tricolor ceremonial pylons & corner garden palms around the square
      for (const [fx, fz] of [
        [-3.7, -3.7],
        [3.7, -3.7],
        [-3.7, 3.7],
        [3.7, 3.7],
      ]) {
        b.box(fx, 1.08, fz, 0.75, 0.45, 0.75, 0x57534e);
        b.box(fx, 1.53, fz, 0.22, 2.5, 0.22, 0x94a3b8);
        b.box(fx + 0.32, 3.45, fz, 0.65, 0.22, 0.12, 0x16a34a);
        b.box(fx + 0.32, 3.23, fz, 0.65, 0.22, 0.12, 0xfacc15);
        b.box(fx + 0.32, 3.01, fz, 0.65, 0.22, 0.12, 0xdc2626);
      }
      // Tall monumental stepped granite & gold-trimmed pedestal
      b.box(0, 1.46, 0, 4.8, 0.72, 4.0, 0x44403c);
      b.box(0, 2.18, 0, 3.8, 1.75, 3.0, 0x57534e);
      b.box(0, 2.85, 1.54, 2.1, 0.7, 0.12, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.35 }); // Plaque
      b.box(0, 3.93, 0, 4.2, 0.42, 3.4, 0x78716c);
      // Heroic 10m rearing bronze warhorse & Bariba warrior Bio Guéra!
      const bronze = 0x92400e;
      const bronzeDark = 0x78350f;
      const bronzeGold = 0xd97706;
      // Rearing horse hind legs & muscular angled torso
      b.box(-0.95, 4.35, -0.45, 0.58, 1.7, 0.54, bronzeDark);
      b.box(-0.95, 4.35, 0.45, 0.58, 1.7, 0.54, bronzeDark);
      b.box(-1.68, 4.8, 0, 0.68, 1.4, 0.45, bronze); // Sweeping tail
      b.box(-0.25, 5.6, 0, 2.25, 1.2, 1.3, bronze); // Angled barrel torso
      b.box(0.88, 6.2, 0, 1.3, 1.1, 1.2, bronzeGold); // Raised chest
      // Rearing forelegs kicking forward in mid-air
      b.box(1.58, 5.9, -0.42, 0.44, 1.25, 0.4, bronzeDark);
      b.box(1.78, 6.1, 0.42, 0.44, 1.15, 0.4, bronzeDark);
      // Arched stallion neck & sculpted head
      b.box(1.18, 7.1, 0, 0.82, 1.4, 0.76, bronze);
      b.box(1.68, 7.9, 0, 0.98, 0.65, 0.58, bronzeGold);
      // Heroic rider Bio Guéra seated upright in flowing Bariba warrior tunic
      b.box(-0.15, 6.75, 0, 1.0, 1.6, 0.95, bronzeGold);
      b.box(-0.15, 8.35, 0, 0.68, 0.74, 0.68, bronze); // Head & Bariba warrior cap
      b.box(-0.15, 9.09, 0, 0.82, 0.3, 0.82, bronzeDark);
      // Raised right arm lifting gleaming bronze saber high to the sky!
      b.box(0.25, 8.0, 0.56, 0.38, 1.3, 0.38, bronzeGold);
      b.box(0.45, 9.25, 0.56, 0.22, 2.0, 0.18, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      return true;
    }

    // ==========================================
    // 🇬🇦 GABON (+8)
    // ==========================================
    case 'ga14schweitzer': {
      // Broad shimmering Ogooué River & tropical riverbank slope
      b.box(0, 0, 2.9, 10.8, 0.45, 3.8, 0x0369a1);
      b.box(0, 0.45, 2.7, 10.4, 0.12, 2.9, 0x0ea5e9, { opacity: 0.72 });
      b.box(0, 0, -1.6, 10.8, 1.05, 5.4, 0x15803d);
      b.box(0, 1.05, -2.0, 9.8, 0.55, 4.4, 0x166534);
      // Historic Ogooué wooden pirogue landing jetty & dugout canoe
      b.box(-1.8, 0.65, 2.35, 1.25, 0.22, 2.6, 0x78350f);
      b.box(1.4, 0.5, 3.1, 2.8, 0.35, 0.68, 0x92400e); // Carved wooden pirogue
      b.box(1.4, 0.85, 3.1, 0.42, 0.45, 0.42, 0xf8fafc); // River boatman
      // Main 1926 Albert Schweitzer Hospital timber ward raised on wooden stilts!
      const wood = 0x78350f;
      const wall = 0xfef3c7;
      const redRoof = 0xb91c1c;
      for (const sx of [-3.2, -1.6, 0.0, 1.6, 3.2]) {
        b.box(sx, 1.4, -0.55, 0.26, 0.95, 0.26, wood);
        b.box(sx, 1.4, -2.85, 0.26, 0.95, 0.26, wood);
      }
      b.box(0, 2.25, -1.7, 7.2, 0.28, 2.85, wood); // Raised timber veranda deck
      b.box(0, 2.53, -1.85, 6.4, 1.75, 2.15, wall);
      // Shaded front colonial veranda posts & glowing ward windows
      for (const vx of [-3.1, -1.55, 0, 1.55, 3.1]) {
        b.box(vx, 2.53, -0.4, 0.2, 1.75, 0.2, 0xf8fafc);
      }
      for (const wx of [-2.2, -0.75, 0.75, 2.2]) {
        b.box(wx, 2.95, -0.76, 0.62, 0.78, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Steep corrugated red-terracotta equatorial hospital roof with ventilated ridge
      b.box(0, 4.28, -1.7, 7.8, 0.46, 3.35, redRoof);
      b.box(0, 4.74, -1.7, 6.4, 0.44, 2.4, 0x991b1b);
      b.box(0, 5.18, -1.7, 4.6, 0.36, 1.45, 0x7f1d1d);
      // Iconic wooden staircase descending from the veranda to the riverbank path
      b.box(-1.8, 1.4, 0.25, 1.1, 0.95, 1.25, wood);
      // Towering equatorial riverside palms & breadfruit trees
      for (const [px, pz, h] of [
        [-4.2, -0.1, 3.2],
        [4.2, -0.3, 3.4],
        [3.7, -3.2, 2.9],
      ]) {
        b.box(px, 1.1, pz, 0.3, h, 0.3, 0x78350f);
        b.box(px, 1.1 + h, pz, 1.85, 0.68, 1.85, 0x16a34a);
      }
      return true;
    }

    case 'ga14poubarabridge': {
      // Swirling amber-blue Ogooué River rapids flowing cleanly under the bridge
      b.box(0, 0, 0, 5.4, 0.65, 9.6, 0x0369a1);
      b.box(0, 0.65, 0.2, 4.6, 0.14, 8.8, 0x38bdf8, { opacity: 0.75 });
      // White foaming rapids rocks & crests
      for (const [rx, rz] of [
        [-1.1, -2.4],
        [0.9, -0.6],
        [-0.7, 1.8],
        [1.2, 3.1],
      ]) {
        b.box(rx, 0.68, rz, 0.95, 0.35, 0.75, 0x57534e);
        b.box(rx + 0.3, 0.75, rz + 0.55, 1.15, 0.16, 0.55, 0xf8fafc, { opacity: 0.88 });
      }
      // Steep lush emerald Haut-Ogooué riverbanks left and right
      b.box(-3.8, 0, 0, 3.4, 2.2, 9.6, 0x15803d);
      b.box(3.8, 0, 0, 3.4, 2.2, 9.6, 0x15803d);
      b.box(-4.0, 2.2, 0, 2.8, 0.85, 8.6, 0x166534);
      b.box(4.0, 2.2, 0, 2.8, 0.85, 8.6, 0x166534);
      // Colossal buttress-rooted giant rainforest trees acting as living bridge pylons!
      for (const [tx, tz, th] of [
        [-3.5, -1.65, 4.8],
        [-3.5, 1.65, 4.6],
        [3.5, -1.65, 4.8],
        [3.5, 1.65, 4.6],
      ]) {
        b.box(tx, 2.8, tz, 0.92, th, 0.92, 0x5c3a21);
        b.box(tx, 2.8 + th, tz, 2.9, 1.25, 2.9, 0x15803d);
        b.box(tx, 3.9 + th, tz, 1.95, 0.75, 1.95, 0x22c55e);
      }
      // Iconic hand-woven drooping catenary liana vine suspension bridge spanning the river!
      const vine = 0x92400e;
      const vineLight = 0xa16207;
      const greenVine = 0x65a30d;
      const steps = [-3.0, -2.2, -1.4, -0.6, 0.2, 1.0, 1.8, 2.6, 3.2];
      for (let i = 0; i < steps.length; i++) {
        const x = steps[i];
        const sag = 1.05 * (1 - (x / 3.4) * (x / 3.4));
        const yDeck = 3.55 - sag;
        // Woven timber-and-liana footway deck planks
        b.box(x, yDeck, 0, 0.72, 0.2, 1.45, vineLight);
        // Upper sweeping handrail liana cables
        b.box(x, yDeck + 1.35, -0.82, 0.82, 0.2, 0.2, vine);
        b.box(x, yDeck + 1.35, 0.82, 0.82, 0.2, 0.2, vine);
        // Diagonal/vertical woven liana side netting struts
        b.box(x, yDeck + 0.18, -0.78, 0.16, 1.22, 0.16, i % 2 === 0 ? vine : greenVine);
        b.box(x, yDeck + 0.18, 0.78, 0.16, 1.22, 0.16, i % 2 === 0 ? vine : greenVine);
      }
      // High anchor lianas lashed up into the giant rainforest trunks
      for (const sx of [-3.3, 3.3]) {
        b.box(sx, 4.9, -1.1, 0.24, 1.35, 0.85, vine);
        b.box(sx, 4.9, 1.1, 0.24, 1.35, 0.85, vine);
      }
      return true;
    }

    case 'ga14borddemer': {
      // Breezy Gulf of Guinea Atlantic surf in front of Libreville's seawall
      b.box(0, 0, 3.0, 11.0, 0.68, 3.8, 0x0284c7);
      b.box(0, 0.68, 2.4, 10.6, 0.16, 1.9, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 0.72, 1.55, 10.6, 0.18, 0.5, 0xf8fafc, { opacity: 0.88 }); // Atlantic surf crest
      // Stone seawall & sweeping Bord de Mer promenade plaza
      b.box(0, 0, -1.6, 11.0, 1.35, 5.8, 0xd6d3d1);
      b.box(0, 1.35, -1.6, 10.4, 0.28, 5.2, 0xe7e5e4);
      // Sculptural waterfront civic gallery wall behind the promenade
      b.box(0, 1.63, -3.75, 9.6, 1.35, 0.95, 0xf8fafc);
      b.box(0, 2.98, -3.75, 9.9, 0.26, 1.15, 0x0284c7);
      // Contemporary white ocean-wave shade pavilions flanking the plaza
      for (const wx of [-3.55, 3.55]) {
        b.box(wx, 1.63, -2.15, 0.36, 2.4, 0.36, 0x94a3b8);
        b.box(wx, 3.95, -2.0, 2.65, 0.32, 2.2, 0xf8fafc);
        b.box(wx, 4.27, -2.25, 1.95, 0.28, 1.35, 0xe0f2fe);
      }
      // Grand stepped Gabonese civic pedestal (green-yellow-blue flag trim)
      b.box(0, 1.63, -0.45, 3.9, 0.6, 3.9, 0x16a34a);
      b.box(0, 2.23, -0.45, 3.1, 0.6, 3.1, 0xfacc15);
      b.box(0, 2.83, -0.45, 2.35, 1.3, 2.35, 0x0284c7);
      b.box(0, 4.13, -0.45, 2.6, 0.34, 2.6, 0xf8fafc);
      // Iconic Libreville golden-bronze Statue of Liberty ("La Liberté") breaking chains!
      const bronze = 0xd97706;
      const gold = 0xf59e0b;
      b.box(0, 4.47, -0.45, 1.1, 1.9, 0.86, bronze); // Flowing lower robe & stance
      b.box(0, 6.37, -0.45, 1.2, 1.4, 0.82, gold); // Torso
      b.box(0, 7.77, -0.45, 0.74, 0.8, 0.74, bronze); // Sculpted head
      // Raised triumphant arms holding broken iron shackles overhead
      b.box(-0.95, 7.35, -0.45, 0.4, 1.6, 0.4, gold);
      b.box(0.95, 7.35, -0.45, 0.4, 1.6, 0.4, gold);
      b.box(-1.18, 8.72, -0.45, 0.58, 0.38, 0.34, 0x1c1917); // Snapped dark iron chain left
      b.box(1.18, 8.72, -0.45, 0.58, 0.38, 0.34, 0x1c1917); // Snapped dark iron chain right
      // Leaning Libreville estuary coconut palms
      for (const [px, pz] of [
        [-4.2, 0.45],
        [-2.3, 0.55],
        [2.3, 0.55],
        [4.2, 0.45],
      ]) {
        b.box(px, 1.63, pz, 0.26, 2.3, 0.26, 0x78350f);
        b.box(px, 3.88, pz, 1.45, 0.52, 1.45, 0x16a34a);
      }
      return true;
    }

    case 'ga14crystalmtns': {
      // Misty emerald ravine & turquoise Tchimbélé plunge stream
      b.box(0, 0, 1.5, 10.6, 0.55, 6.0, 0x0f766e);
      b.box(0, 0.55, 1.8, 6.4, 0.16, 5.2, 0x2dd4bf, { opacity: 0.75 });
      // Steep dark-granite Monts de Cristal massif streaked with bright crystalline quartz veins!
      const cliff = 0x334155;
      const cliffDark = 0x1e293b;
      const quartz = 0xf8fafc;
      const crystalBlue = 0xbae6fd;
      b.box(-2.8, 0, -1.8, 5.2, 3.4, 5.0, cliffDark);
      b.box(2.8, 0, -1.8, 5.2, 2.9, 5.0, cliff);
      b.box(-2.6, 3.4, -2.2, 4.2, 2.3, 3.8, cliff);
      b.box(-2.4, 5.7, -2.4, 2.8, 1.65, 2.6, cliffDark);
      b.box(2.9, 2.9, -2.3, 3.8, 2.1, 3.4, cliffDark);
      b.box(3.0, 5.0, -2.5, 2.4, 1.35, 2.2, cliff);
      // Glittering crystalline quartz veins flashing across the dark cliff faces!
      for (const [qx, qy, qz] of [
        [-3.4, 2.2, 0.75],
        [-2.5, 3.6, 0.25],
        [-1.8, 5.0, -0.35],
        [3.3, 2.4, 0.72],
        [2.6, 4.1, -0.45],
      ]) {
        b.box(qx, qy, qz, 0.65, 1.05, 0.32, quartz, { emissive: crystalBlue, emissiveIntensity: 0.45 });
      }
      // Roaring Tchimbélé cloud-forest waterfall plunging through the central gorge
      b.box(0.15, 0.55, -2.6, 2.6, 4.4, 2.6, cliffDark);
      b.box(0.15, 2.45, -1.15, 1.65, 2.6, 0.42, 0x7dd3fc, { opacity: 0.85 });
      b.box(0.15, 2.15, -0.85, 1.85, 0.38, 0.6, 0xf8fafc);
      b.box(0.15, 0.65, -0.55, 1.85, 1.55, 0.45, 0x38bdf8, { opacity: 0.85 });
      b.box(0.15, 0.62, 0.2, 2.5, 0.26, 1.25, 0xf8fafc, { opacity: 0.88 });
      // Dense mossy equatorial cloud-forest canopies & colorful rare orchids
      for (const [tx, ty, tz, s] of [
        [-3.9, 3.4, 0.1, 2.2],
        [-2.2, 7.35, -2.4, 2.3],
        [3.1, 6.35, -2.5, 2.2],
        [4.1, 2.9, 0.2, 2.1],
        [-4.2, 0.55, 2.6, 2.0],
        [4.1, 0.55, 2.8, 2.0],
      ]) {
        b.box(tx, ty, tz, s, 0.95, s, 0x15803d);
        b.box(tx, ty + 0.85, tz, s * 0.68, 0.55, s * 0.68, 0x22c55e);
      }
      // Vivid wild Monts de Cristal orchids blooming in magenta & gold
      for (const [ox, oy, oz, col] of [
        [-3.8, 1.65, 2.8, 0xec4899],
        [3.8, 1.65, 2.9, 0xfacc15],
        [-1.8, 4.5, 0.2, 0xf43f5e],
        [2.2, 3.9, 0.3, 0xe879f9],
      ]) {
        b.box(ox, oy, oz, 0.42, 0.36, 0.42, col, { emissive: col, emissiveIntensity: 0.35 });
      }
      // Drifting translucent cloud-forest mist bands
      b.box(-2.1, 5.4, 0.45, 3.2, 0.42, 1.15, 0xf8fafc, { opacity: 0.72 });
      b.box(2.3, 4.8, 0.5, 2.8, 0.38, 1.05, 0xf1f5f9, { opacity: 0.7 });
      return true;
    }

    case 'ga14mayumba': {
      // Twin-water Mayumba coast: deep South Atlantic Ocean (front-left) + calm Banio Lagoon (back-right)
      b.box(-2.2, 0, 1.6, 7.6, 1.15, 6.8, 0x1d4ed8);
      b.box(2.4, 0, -1.6, 7.0, 1.15, 6.8, 0x0d9488);
      b.box(-2.4, 1.15, 2.3, 6.4, 0.16, 0.8, 0xf0f9ff, { opacity: 0.85 }); // Rolling Atlantic surf
      // Iconic 60 km diagonal golden leatherback-nesting sandspit separating sea and lagoon!
      const sand = 0xfde68a;
      const sandWarm = 0xfcd34d;
      b.box(-3.6, 1.15, -2.9, 3.8, 0.78, 3.4, sand);
      b.box(-1.6, 1.15, -1.2, 3.6, 0.82, 3.2, sandWarm);
      b.box(0.4, 1.15, 0.5, 3.6, 0.82, 3.2, sand);
      b.box(2.5, 1.15, 2.3, 3.8, 0.78, 3.4, sandWarm);
      // Lush emerald coastal bush ridge & windswept palms crowning the barrier peninsula
      b.box(-3.5, 1.93, -3.0, 2.8, 0.95, 2.4, 0x15803d);
      b.box(2.6, 1.93, 2.4, 2.8, 0.85, 2.4, 0x15803d);
      for (const [px, pz, h] of [
        [-3.4, -2.8, 2.4],
        [-1.3, -1.1, 2.6],
        [0.8, 0.7, 2.3],
        [2.8, 2.4, 2.5],
      ]) {
        b.box(px, 1.95, pz, 0.28, h, 0.28, 0x78350f);
        b.box(px - 0.18, 1.95 + h, pz + 0.12, 1.65, 0.55, 1.65, 0x16a34a);
      }
      // Two sculpted giant dark-ridged leatherback sea turtles nesting on the golden sandspit!
      for (const [tx, tz] of [
        [-1.9, 0.1],
        [0.15, 1.7],
      ]) {
        b.box(tx, 1.97, tz, 1.3, 0.48, 0.96, 0x1e293b); // Ridged dark leatherback carapace
        b.box(tx, 2.42, tz, 0.98, 0.14, 0.66, 0x475569); // Dorsal shell ridges
        b.box(tx + 0.75, 2.04, tz, 0.42, 0.32, 0.38, 0x334155); // Head
        b.box(tx + 0.2, 1.97, tz - 0.68, 0.44, 0.16, 0.58, 0x1e293b); // Front flippers
        b.box(tx + 0.2, 1.97, tz + 0.68, 0.44, 0.16, 0.58, 0x1e293b);
      }
      // Breaching humpback whale tail fluke rising in the protected South Atlantic offshore!
      b.box(-3.5, 1.15, 2.8, 0.82, 1.55, 0.6, 0x1e293b);
      b.box(-3.5, 2.55, 2.8, 2.25, 0.6, 0.3, 0x334155); // Sweeping whale tail flukes
      b.box(-3.5, 1.22, 2.8, 1.95, 0.2, 1.45, 0xe0f2fe, { opacity: 0.85 }); // Splash ring
      // Calm Banio Lagoon mangrove headland in the back-right corner
      b.box(3.5, 1.15, -2.9, 3.2, 1.05, 2.8, 0x14532d);
      b.box(3.5, 2.2, -2.9, 2.6, 1.25, 2.2, 0x15803d);
      b.box(3.5, 3.45, -2.9, 1.7, 0.65, 1.5, 0x22c55e);
      return true;
    }

    case 'ga14bateke': {
      // Gallery-forest canyon floor & clear turquoise Mpassa valley stream
      b.box(0, 0, 0.8, 10.6, 0.55, 8.2, 0x15803d);
      b.box(0.2, 0.55, 1.8, 2.6, 0.14, 6.2, 0x06b6d4, { opacity: 0.85 });
      // Dramatic U-shaped Cirque de Lékoni red/apricot/ivory fluted sandstone canyon walls!
      const crimson = 0xe11d48;
      const terra = 0xea580c;
      const apricot = 0xfb923c;
      const ivory = 0xfef3c7;
      const savanna = 0x65a30d;
      // Back amphitheater curved cliff layers (vivid horizontal geological strata)
      b.box(0, 0.55, -2.9, 10.2, 1.15, 2.8, terra);
      b.box(0, 1.7, -3.1, 9.8, 0.95, 2.5, apricot);
      b.box(0, 2.65, -3.25, 9.6, 0.85, 2.2, ivory);
      b.box(0, 3.5, -3.35, 9.4, 1.05, 2.0, crimson);
      b.box(0, 4.55, -3.45, 9.8, 0.65, 2.2, savanna); // Emerald savanna plateau top!
      // Left & right sweeping fluted sandstone amphitheater arms
      for (const sx of [-4.15, 4.15]) {
        b.box(sx, 0.55, 0.2, 2.3, 1.15, 5.2, crimson);
        b.box(sx, 1.7, 0.0, 2.1, 0.95, 4.6, ivory);
        b.box(sx, 2.65, -0.2, 2.0, 0.9, 4.0, terra);
        b.box(sx, 3.55, -0.4, 1.9, 0.85, 3.4, apricot);
        b.box(sx, 4.4, -0.5, 2.1, 0.58, 3.6, savanna);
      }
      // Sculpted vertical eroded sandstone hoodoo ribs jutting from the canyon walls
      for (const [fx, fz, h, col] of [
        [-2.7, -1.5, 3.2, terra],
        [-1.1, -1.7, 3.5, crimson],
        [0.9, -1.7, 3.3, apricot],
        [2.6, -1.5, 3.1, terra],
        [-2.8, 1.0, 2.4, ivory],
        [2.8, 1.1, 2.5, crimson],
      ]) {
        b.box(fx, 0.55, fz, 0.85, h, 0.95, col);
        b.box(fx, 0.55 + h, fz, 0.62, 0.45, 0.72, ivory);
      }
      // Emerald gallery-forest trees clustered along the canyon floor stream
      for (const [tx, tz] of [
        [-1.6, 2.8],
        [1.9, 2.5],
        [-1.4, 0.4],
        [1.7, 0.2],
      ]) {
        b.box(tx, 0.55, tz, 0.28, 1.25, 0.28, 0x78350f);
        b.box(tx, 1.75, tz, 1.25, 0.65, 1.25, 0x16a34a);
      }
      return true;
    }

    case 'ga14nationalmuseum': {
      // Libreville contemporary cultural forecourt & reflecting pool
      b.box(0, 0, 0, 10.6, 0.45, 9.4, 0xd6d3d1);
      b.box(0, 0.45, 2.8, 7.6, 0.14, 2.2, 0x0ea5e9, { opacity: 0.78 }); // Forecourt reflecting pool
      const limestone = 0xf8fafc;
      const okoume = 0xb45309;
      const okoumeDark = 0x78350f;
      // Sleek contemporary Gabonese National Museum gallery pavilion
      b.box(0, 0.45, -1.6, 8.8, 0.35, 4.6, 0x57534e);
      b.box(0, 0.8, -1.8, 8.2, 2.85, 3.8, limestone);
      // Warm vertical Gabonese okoumé-wood architectural louver screens flanking the glass atrium
      for (const lx of [-3.6, -2.9, -2.2, 2.2, 2.9, 3.6]) {
        b.box(lx, 0.8, 0.18, 0.28, 2.85, 0.32, okoume);
      }
      // Illuminated glass central museum atrium entrance
      b.box(0, 0.95, 0.15, 3.1, 2.35, 0.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.5 });
      b.box(0, 1.35, 0.26, 2.2, 1.45, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.35 });
      // Bold cantilevered floating contemporary roof slab & clerestory skylight
      b.box(0, 3.65, -1.4, 9.6, 0.42, 4.9, okoumeDark);
      b.box(0, 4.07, -1.4, 9.8, 0.25, 5.1, limestone);
      b.box(0, 4.32, -1.8, 5.6, 0.65, 2.4, 0xe2e8f0);
      // Monumental sculpted white-faced Punu ceremonial mask stele in the forecourt!
      b.box(0, 0.45, 2.8, 2.1, 0.85, 1.5, 0x44403c); // Pedestal rising out of reflecting pool
      b.box(0, 1.3, 2.8, 1.45, 2.15, 0.55, 0xf8fafc); // Iconic kaolin-white Punu mask face
      b.box(0, 3.45, 2.8, 1.75, 0.72, 0.68, 0x1c1917); // High sculpted black Punu coiffure crest
      b.box(0, 4.17, 2.8, 0.92, 0.45, 0.58, 0x1c1917);
      // Carved brows, slit eyes, forehead diamond scarification & red lips
      b.box(-0.36, 2.55, 3.1, 0.36, 0.16, 0.1, 0x1c1917);
      b.box(0.36, 2.55, 3.1, 0.36, 0.16, 0.1, 0x1c1917);
      b.box(0, 2.95, 3.1, 0.28, 0.28, 0.1, 0xdc2626); // Traditional 9-dot diamond mark
      b.box(0, 1.75, 3.1, 0.44, 0.18, 0.1, 0xdc2626);
      // Courtyard tropical palms
      for (const px of [-4.4, 4.4]) {
        b.box(px, 0.45, 2.7, 0.26, 2.3, 0.26, 0x78350f);
        b.box(px, 2.7, 2.7, 1.45, 0.5, 1.45, 0x15803d);
      }
      return true;
    }

    case 'ga14minkebe': {
      // Vast Minkébé virgin rainforest floor & forest-elephant river clearing (bai)
      b.box(0, 0, 0, 10.8, 0.62, 9.6, 0x14532d);
      b.box(1.5, 0.62, 2.3, 5.4, 0.16, 3.2, 0x0d9488, { opacity: 0.8 }); // Mineral river glade
      b.box(1.5, 0.62, 3.4, 4.6, 0.12, 1.2, 0xb45309); // Muddy mineral lick bank
      // Colossal bald dark-Precambrian granite inselberg dome bursting above the canopy!
      const stoneDark = 0x292524;
      const stone = 0x44403c;
      const stoneLight = 0x57534e;
      b.box(-1.2, 0.62, -1.6, 6.8, 2.15, 5.0, stoneDark);
      b.box(-1.2, 2.77, -1.7, 5.6, 1.95, 4.1, stone);
      b.box(-1.1, 4.72, -1.8, 4.1, 1.45, 3.1, stoneLight);
      b.box(-1.1, 6.17, -1.8, 2.4, 0.82, 1.9, stone);
      // Sun-loving yellow lichen & pale granite exfoliation streaks on dome face
      b.box(-2.4, 3.5, 0.4, 0.72, 1.4, 0.16, 0xa8a29e);
      b.box(0.2, 4.2, 0.15, 0.65, 1.2, 0.16, 0xd6d3d1);
      // Sea of towering 40m emerald equatorial rainforest canopies ringing the inselberg
      for (const [tx, tz, th, s, col] of [
        [-4.2, 1.8, 2.4, 2.1, 0x15803d],
        [-3.8, 3.5, 2.0, 1.9, 0x16a34a],
        [-4.3, -2.8, 2.8, 2.2, 0x166534],
        [3.6, -2.5, 2.9, 2.4, 0x15803d],
        [4.1, -0.2, 2.5, 2.1, 0x16a34a],
        [4.2, 2.4, 2.1, 1.8, 0x166534],
      ]) {
        b.box(tx, 0.62, tz, 0.45, th, 0.45, 0x5c3a21);
        b.box(tx, 0.62 + th, tz, s, 0.95, s, col);
        b.box(tx, 1.52 + th, tz, s * 0.65, 0.52, s * 0.65, 0x22c55e);
      }
      // Two Congo Basin forest elephants with slender straight tusks in the river clearing!
      for (const [ex, ez, sc] of [
        [0.4, 2.5, 1.0],
        [2.4, 2.8, 0.75],
      ]) {
        b.box(ex, 0.75, ez, 1.35 * sc, 0.95 * sc, 0.78 * sc, 0x64748b);
        b.box(ex + 0.72 * sc, 0.95, ez, 0.55 * sc, 0.62 * sc, 0.65 * sc, 0x475569);
        b.box(ex + 1.05 * sc, 0.82, ez, 0.22 * sc, 0.68 * sc, 0.22 * sc, 0x64748b); // Trunk
        b.box(ex + 1.12 * sc, 0.98, ez - 0.16 * sc, 0.45 * sc, 0.12 * sc, 0.12 * sc, 0xfef3c7); // Ivory tusk
        b.box(ex + 1.12 * sc, 0.98, ez + 0.16 * sc, 0.45 * sc, 0.12 * sc, 0.12 * sc, 0xfef3c7);
      }
      // Drifting canopy mist ribbon
      b.box(-1.5, 4.9, 0.65, 3.6, 0.36, 0.95, 0xf8fafc, { opacity: 0.7 });
      return true;
    }

    // ==========================================
    // 🇨🇬 REPUBLIC OF THE CONGO (+8)
    // ==========================================
    case 'cg14debrazza': {
      // Congo River Malebo Pool blue waterfront & white marble ceremonial esplanade
      b.box(0, 0, 3.6, 10.6, 0.38, 2.2, 0x0284c7);
      b.box(0, 0.38, 3.3, 10.2, 0.12, 1.4, 0x38bdf8, { opacity: 0.75 });
      b.box(0, 0, -0.7, 10.6, 0.65, 6.8, 0xe2e8f0);
      const marble = 0xf8fafc;
      const marbleShade = 0xe2e8f0;
      const gold = 0xfacc15;
      // Grand stepped circular Carrara marble plinth
      b.box(0, 0.65, -1.1, 6.8, 0.38, 6.0, marbleShade);
      b.box(0, 1.03, -1.1, 5.8, 0.35, 5.2, marble);
      // Inner recessed classical fresco drum
      b.box(0, 1.38, -1.1, 3.8, 2.85, 3.8, 0x1e3a8a);
      b.box(0, 1.55, 0.82, 1.15, 1.75, 0.16, 0x92400e); // Grand bronze mausoleum doors
      // Twelve tall white marble Corinthian columns encircling the rotunda!
      const colRadius = 2.45;
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const cx = Math.cos(angle) * colRadius;
        const cz = -1.1 + Math.sin(angle) * colRadius;
        b.box(cx, 1.38, cz, 0.36, 2.85, 0.36, marble);
      }
      // Classical entablature frieze & soaring white Carrara marble dome cupola!
      b.box(0, 4.23, -1.1, 5.4, 0.55, 5.4, marble);
      b.box(0, 4.78, -1.1, 5.7, 0.25, 5.7, gold);
      b.box(0, 5.03, -1.1, 4.4, 0.95, 4.4, marbleShade);
      b.box(0, 5.98, -1.1, 3.5, 0.9, 3.5, marble);
      b.box(0, 6.88, -1.1, 2.3, 0.72, 2.3, marbleShade);
      b.box(0, 7.6, -1.1, 1.1, 0.55, 1.1, marble);
      b.box(0, 8.15, -1.1, 0.32, 0.75, 0.32, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      // Monumental 6m bronze statue of Pierre Savorgnan de Brazza on front river plaza
      b.box(0, 0.65, 2.15, 1.45, 1.15, 1.45, marble);
      b.box(0, 1.8, 2.15, 0.65, 1.55, 0.55, 0x78350f); // Bronze explorer figure
      b.box(0, 3.35, 2.15, 0.44, 0.46, 0.44, 0x92400e); // Head & pith helmet silhouette
      b.box(0, 3.72, 2.15, 0.62, 0.22, 0.62, 0xb45309);
      // Flanking Brazzaville riverfront palms
      for (const px of [-4.2, 4.2]) {
        b.box(px, 0.65, 1.7, 0.26, 2.3, 0.26, 0x78350f);
        b.box(px, 2.9, 1.7, 1.45, 0.48, 1.45, 0x16a34a);
      }
      return true;
    }

    case 'cg14cornichebridge': {
      // Roaring foaming Congo River rapids surging below Brazzaville's Corniche
      b.box(0, 0, 0.4, 11.2, 0.55, 8.4, 0x0369a1);
      b.box(0, 0.55, 0.8, 10.6, 0.14, 7.2, 0x0ea5e9, { opacity: 0.78 });
      // Turbulent whitewater cataract streaks & dark river boulders
      for (const [rx, rz] of [
        [-3.4, 2.0],
        [-0.8, 2.6],
        [2.2, 1.8],
        [3.9, 2.9],
        [-2.0, -1.6],
        [1.8, -1.8],
      ]) {
        b.box(rx, 0.58, rz, 1.45, 0.18, 0.55, 0xf8fafc, { opacity: 0.88 });
      }
      // Steep lush emerald Brazzaville Corniche rocky bluff along rear bank
      b.box(0, 0, -3.5, 11.2, 1.75, 2.2, 0x15803d);
      b.box(0, 1.75, -3.7, 10.4, 0.75, 1.6, 0x166534);
      // Concrete viaduct bridge piers rising from the river
      for (const px of [-4.1, 0, 4.1]) {
        b.box(px, 0.55, 0.15, 0.85, 2.15, 1.9, 0x94a3b8);
      }
      // Sleek curved modern concrete roadway viaduct deck & glowing Corniche lamps
      b.box(0, 2.7, 0.15, 11.0, 0.44, 2.3, 0x475569);
      b.box(0, 3.14, 0.15, 11.0, 0.1, 2.0, 0x334155);
      b.box(0, 3.14, 1.24, 11.0, 0.24, 0.16, 0xf8fafc); // Promenade railing
      b.box(0, 3.14, -0.94, 11.0, 0.24, 0.16, 0xf8fafc);
      for (const lx of [-4.4, -2.2, 2.2, 4.4]) {
        b.box(lx, 3.38, 1.18, 0.12, 0.78, 0.12, 0xe2e8f0);
        b.box(lx, 4.16, 1.18, 0.26, 0.16, 0.26, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 });
      }
      // Iconic soaring white twin-leg A-frame pylon of the 15 August 1960 Bridge!
      const white = 0xf8fafc;
      b.box(0, 2.7, -1.05, 0.78, 3.4, 0.65, white);
      b.box(0, 2.7, 1.35, 0.78, 3.4, 0.65, white);
      b.box(0, 6.1, -0.62, 0.72, 2.2, 0.58, white);
      b.box(0, 6.1, 0.92, 0.72, 2.2, 0.58, white);
      b.box(0, 8.2, 0.15, 0.75, 2.1, 1.05, white); // Joined pinnacle mast
      b.box(0, 5.7, 0.15, 0.55, 0.45, 2.2, 0xe2e8f0); // Cross-strut
      b.box(0, 10.3, 0.15, 0.25, 0.65, 0.25, 0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 0.85 });
      // Graceful harp-like fan of silver-white stay cables sweeping to both sides of deck!
      const cableOffsets = [1.2, 2.2, 3.2, 4.2, 4.9];
      for (let i = 0; i < cableOffsets.length; i++) {
        const dx = cableOffsets[i];
        const anchorY = 9.4 - i * 0.75;
        const midY = (anchorY + 3.2) * 0.5;
        // Left & right stepped diagonal cable segments
        b.box(-dx * 0.35, midY + (anchorY - midY) * 0.4, 0.15, 0.14, (anchorY - midY) * 0.9, 0.14, 0xe0f2fe);
        b.box(-dx * 0.78, 3.2, 0.15, 0.14, (midY - 3.2) * 1.1, 0.14, 0xe0f2fe);
        b.box(dx * 0.35, midY + (anchorY - midY) * 0.4, 0.15, 0.14, (anchorY - midY) * 0.9, 0.14, 0xe0f2fe);
        b.box(dx * 0.78, 3.2, 0.15, 0.14, (midY - 3.2) * 1.1, 0.14, 0xe0f2fe);
      }
      return true;
    }

    case 'cg14lesiolouna': {
      // Rolling velvety emerald Batéké savanna basin & sparkling electric-cobalt Lac Bleu!
      b.box(0, 0, 0, 10.8, 0.92, 9.8, 0x15803d);
      // Iconic jewel-like electric-blue Lac Bleu nestled in the left-front amphitheater
      b.box(-1.6, 0.92, 1.1, 5.4, 0.22, 5.0, 0x1d4ed8);
      b.box(-1.6, 1.08, 1.1, 3.9, 0.14, 3.5, 0x2563eb);
      b.box(-1.6, 1.18, 1.1, 2.3, 0.1, 2.0, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      // Surrounding curved velvety Batéké savanna amphitheater hills
      b.box(-2.2, 0.92, -2.7, 6.6, 2.35, 3.0, 0x65a30d);
      b.box(-2.4, 3.27, -3.1, 4.8, 1.55, 2.1, 0x84cc16);
      b.box(2.5, 0.92, -3.2, 4.4, 1.85, 2.4, 0x4d7c0f);
      b.box(-4.3, 0.92, 0.6, 2.0, 1.95, 6.0, 0x65a30d);
      b.box(-4.5, 2.87, 0.2, 1.4, 1.15, 4.0, 0x84cc16);
      // Shaded Louna River channel & wooded Gorilla Sanctuary Island on right side!
      b.box(3.1, 0.92, 0.8, 3.8, 0.2, 6.4, 0x0ea5e9, { opacity: 0.82 });
      b.box(3.0, 1.08, 0.5, 2.9, 0.72, 4.0, 0x166534); // Sanctuary island
      // Dense gallery-forest trees sheltering the gorilla island
      for (const [tx, tz, th] of [
        [2.2, -0.7, 2.6],
        [3.7, -0.5, 2.9],
        [3.6, 1.7, 2.4],
      ]) {
        b.box(tx, 1.8, tz, 0.36, th, 0.36, 0x78350f);
        b.box(tx, 1.8 + th, tz, 1.9, 0.95, 1.9, 0x15803d);
        b.box(tx, 2.7 + th, tz, 1.25, 0.52, 1.25, 0x22c55e);
      }
      // Sculpted western lowland silverback gorilla resting proudly on the sanctuary island!
      b.box(2.55, 1.8, 1.2, 0.98, 1.1, 0.88, 0x1c1917); // Muscular charcoal torso
      b.box(2.55, 2.2, 0.95, 0.84, 0.6, 0.44, 0x94a3b8); // Iconic silverback saddle!
      b.box(2.55, 2.9, 1.32, 0.6, 0.58, 0.58, 0x292524); // Head & brow crest
      b.box(2.05, 1.8, 1.38, 0.32, 0.98, 0.32, 0x1c1917); // Knuckle-walking arms
      b.box(3.05, 1.8, 1.38, 0.32, 0.98, 0.32, 0x1c1917);
      // Small wooden eco-observation boat on the Louna River
      b.box(1.75, 1.12, 3.3, 1.65, 0.32, 0.6, 0xf8fafc);
      return true;
    }

    case 'cg14pointenoirestation': {
      // Station forecourt plaza & parallel CFCO railway track bed in front
      b.box(0, 0, 0, 10.8, 0.45, 9.2, 0xd6d3d1);
      b.box(0, 0.45, 3.1, 10.6, 0.22, 2.2, 0x78716c); // Gravel rail bed
      b.box(0, 0.67, 2.65, 10.6, 0.1, 0.14, 0x94a3b8); // Steel rail 1
      b.box(0, 0.67, 3.45, 10.6, 0.1, 0.14, 0x94a3b8); // Steel rail 2
      // Vintage crimson-and-gold CFCO passenger locomotive & carriage at Kilometer Zero!
      b.box(-2.1, 0.77, 3.05, 3.2, 1.25, 1.1, 0xb91c1c);
      b.box(-2.1, 1.25, 3.62, 2.8, 0.22, 0.08, 0xfacc15); // Gold stripe
      b.box(-3.6, 1.05, 3.05, 0.35, 0.55, 0.85, 0x1c1917);
      b.box(1.5, 0.77, 3.05, 3.4, 1.18, 1.05, 0x1e3a8a);
      for (const wx of [0.3, 1.2, 2.1, 2.8]) {
        b.box(wx, 1.22, 3.59, 0.52, 0.45, 0.08, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Iconic 1934 Anglo-Norman half-timbered Pointe-Noire Station building (inspired by Deauville)!
      const cream = 0xfef3c7;
      const timber = 0x451a03;
      const roof = 0xb91c1c;
      b.box(0, 0.45, -1.35, 8.6, 2.35, 3.6, cream);
      // Covered concourse platform canopy overhang
      b.box(0, 2.05, 0.95, 8.8, 0.24, 1.35, roof);
      for (const px of [-3.8, -1.9, 0, 1.9, 3.8]) {
        b.box(px, 0.45, 1.5, 0.2, 1.6, 0.2, timber);
      }
      // Signature dark half-timbered cross-beams across cream stucco facade
      for (const tx of [-3.9, -2.5, -1.1, 1.1, 2.5, 3.9]) {
        b.box(tx, 0.45, 0.48, 0.18, 2.35, 0.12, timber);
      }
      b.box(0, 1.65, 0.48, 8.6, 0.18, 0.12, timber);
      // Twin projecting Norman side gables & steep pitched terracotta roofs
      for (const gx of [-3.1, 3.1]) {
        b.box(gx, 0.45, -1.1, 2.5, 2.85, 4.1, cream);
        b.box(gx, 3.3, -1.1, 2.8, 0.65, 4.4, roof);
        b.box(gx, 3.95, -1.1, 1.95, 0.6, 4.2, 0x991b1b);
        b.box(gx, 4.55, -1.1, 1.05, 0.55, 4.0, roof);
      }
      // Central pitched main roof & charming tall Norman clock-tower cupola spire!
      b.box(0, 2.8, -1.35, 4.2, 0.68, 3.9, roof);
      b.box(0, 3.48, -1.35, 3.4, 0.58, 2.8, 0x991b1b);
      b.box(0, 4.06, -1.35, 1.85, 1.65, 1.85, cream);
      b.box(0, 4.8, -0.4, 0.95, 0.95, 0.14, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.65 }); // Glowing station clock
      b.box(0, 5.71, -1.35, 2.05, 0.42, 2.05, roof);
      b.box(0, 6.13, -1.35, 1.35, 0.95, 1.35, 0x7f1d1d);
      b.box(0, 7.08, -1.35, 0.65, 0.85, 0.65, timber);
      b.box(0, 7.93, -1.35, 0.18, 0.65, 0.18, 0xfacc15);
      return true;
    }

    case 'cg14loangomuseum': {
      // Windswept Kouilou coastal bluff overlooking sparkling Loango Bay
      b.box(0, 0, 3.2, 10.8, 0.58, 3.2, 0x0284c7);
      b.box(0, 0.58, 2.8, 10.4, 0.16, 2.1, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 0, -1.2, 10.8, 1.35, 6.2, 0xd97706); // Golden-ochre Loango coastal bluff
      b.box(0, 1.35, -1.4, 10.0, 0.32, 5.6, 0x65a30d); // Grassy royal grounds
      // Former Royal Residence of King Moe Poaty III (Ma Loango Regional Museum) on left-center
      const ochre = 0xfef3c7;
      const white = 0xf8fafc;
      const roof = 0xb91c1c;
      b.box(-1.35, 1.67, -1.5, 5.8, 0.4, 3.8, 0x78716c);
      b.box(-1.35, 2.07, -1.65, 5.0, 2.15, 2.9, ochre);
      // Graceful colonnaded wraparound veranda
      for (const vx of [-3.95, -2.65, -1.35, -0.05, 1.25]) {
        b.box(vx, 2.07, 0.15, 0.24, 2.15, 0.24, white);
      }
      b.box(-1.35, 2.48, 0.15, 5.3, 0.24, 0.16, white); // Veranda balustrade
      for (const wx of [-2.8, -1.35, 0.1]) {
        b.box(wx, 2.68, -0.18, 0.68, 0.96, 0.14, 0x78350f);
      }
      // Wide hipped crimson colonial-royal roof
      b.box(-1.35, 4.22, -1.4, 6.3, 0.52, 4.1, roof);
      b.box(-1.35, 4.74, -1.4, 4.9, 0.48, 3.0, 0x991b1b);
      b.box(-1.35, 5.22, -1.4, 3.2, 0.4, 1.8, 0x7f1d1d);
      // Famous three giant ancestral mango trees & coastal memorial stele overlooking Loango Bay!
      for (const [mx, mz, h] of [
        [2.75, -2.1, 2.6],
        [3.85, -0.5, 2.8],
        [2.55, 0.85, 2.3],
      ]) {
        b.box(mx, 1.67, mz, 0.48, h, 0.48, 0x5c3a21);
        b.box(mx, 1.62 + h, mz, 2.25, 1.15, 2.25, 0x15803d);
        b.box(mx, 2.68 + h, mz, 1.45, 0.62, 1.45, 0x16a34a);
      }
      // Tall white-and-bronze Loango Bay historic memorial stele
      b.box(0.75, 1.67, 1.35, 1.35, 0.48, 1.35, 0xe7e5e4);
      b.box(0.75, 2.15, 1.35, 0.62, 2.35, 0.62, white);
      b.box(0.75, 4.5, 1.35, 0.46, 0.46, 0.46, 0xd97706);
      return true;
    }

    case 'cg14potopoto': {
      // Sunlit ochre-brick Brazzaville courtyard of the 1951 Poto-Poto School of Painting
      b.box(0, 0, 0, 10.6, 0.72, 9.4, 0xd97706);
      b.box(0, 0.72, 0.1, 9.4, 0.28, 8.2, 0xfef3c7);
      // Vibrant painted studio compound perimeter walls on left & right
      b.box(-4.45, 1.0, -0.4, 0.45, 1.35, 7.2, 0xf8fafc);
      b.box(4.45, 1.0, -0.4, 0.45, 1.35, 7.2, 0xf8fafc);
      // Twin signature circular whitewashed studio pavilions crowned with tall conical thatch roofs!
      for (const [ax, az, r] of [
        [-2.35, -1.35, 3.0],
        [2.35, -1.35, 2.75],
      ]) {
        b.box(ax, 1.0, az, r, 2.1, r, 0xf8fafc);
        b.box(ax, 1.15, az + r * 0.5 + 0.04, 0.9, 1.45, 0.14, 0x78350f);
        // Steep pointed conical thatch roof
        b.box(ax, 3.1, az, r + 0.85, 0.68, r + 0.85, 0xca8a04);
        b.box(ax, 3.78, az, r + 0.15, 0.7, r + 0.15, 0xa16207);
        b.box(ax, 4.48, az, r * 0.74, 0.68, r * 0.74, 0x854d0e);
        b.box(ax, 5.16, az, r * 0.45, 0.65, r * 0.45, 0x713f12);
        b.box(ax, 5.81, az, 0.5, 0.55, 0.5, 0xca8a04);
      }
      // Connecting vibrant open-air gallery wall bursting with colorful "miké" modernist canvases!
      b.box(0, 1.0, -2.65, 3.9, 2.25, 0.48, 0xf8fafc);
      const muralColors = [0xec4899, 0x2563eb, 0xfacc15, 0x16a34a, 0xea580c];
      for (let i = 0; i < muralColors.length; i++) {
        b.box(-1.2 + i * 0.6, 1.5, -2.36, 0.48, 1.25, 0.14, muralColors[i], {
          emissive: muralColors[i],
          emissiveIntensity: 0.25,
        });
      }
      // Three outdoor artist easels displaying vivid geometric Poto-Poto paintings in the courtyard!
      for (const [ex, ez, c1, c2] of [
        [-2.3, 2.1, 0xdc2626, 0xfacc15],
        [0.0, 2.3, 0x2563eb, 0xec4899],
        [2.3, 2.1, 0x16a34a, 0xf97316],
      ]) {
        b.box(ex, 1.0, ez - 0.12, 0.18, 1.7, 0.18, 0x78350f);
        b.box(ex, 1.5, ez + 0.08, 1.32, 1.1, 0.14, 0x1c1917); // Framed canvas
        b.box(ex - 0.25, 1.64, ez + 0.17, 0.44, 0.82, 0.08, c1);
        b.box(ex + 0.25, 1.64, ez + 0.17, 0.44, 0.82, 0.08, c2);
      }
      // Shady courtyard mango & palm trees
      for (const [px, pz] of [
        [-3.85, 2.2],
        [3.85, 2.2],
      ]) {
        b.box(px, 1.0, pz, 0.34, 2.4, 0.34, 0x78350f);
        b.box(px, 3.35, pz, 1.9, 0.85, 1.9, 0x15803d);
        b.box(px, 4.15, pz, 1.2, 0.48, 1.2, 0x22c55e);
      }
      return true;
    }

    case 'cg14lactele': {
      // Flooded Cuvette Centrale peat-swamp base encircling the circular mirror of Lac Télé!
      b.box(0, 0, 0, 10.8, 0.95, 9.8, 0x14532d);
      // Nearly circular sapphire-teal freshwater lake in the heart of the swamp forest
      b.box(0, 0.95, 0.2, 6.0, 0.2, 5.6, 0x0f766e);
      b.box(0, 1.1, 0.2, 4.7, 0.14, 4.3, 0x0284c7);
      b.box(0, 1.2, 0.2, 2.9, 0.1, 2.7, 0x38bdf8, { opacity: 0.82 });
      // Dense ring of buttress-rooted flooded swamp hardwoods & towering raffia palms around the lake!
      const ringTrees: [number, number, number, number][] = [
        [-3.8, -3.2, 3.5, 2.4],
        [-1.3, -3.7, 3.9, 2.6],
        [1.5, -3.6, 3.7, 2.5],
        [3.9, -3.0, 3.4, 2.4],
        [-4.2, -0.5, 3.2, 2.3],
        [4.2, -0.2, 3.4, 2.3],
        [-3.9, 2.6, 2.9, 2.2],
        [3.9, 2.8, 3.0, 2.2],
        [-1.8, 3.8, 2.6, 2.0],
        [2.0, 3.8, 2.7, 2.0],
      ];
      for (const [tx, tz, th, s] of ringTrees) {
        // Flared dark-wood swamp stilt/buttress roots
        b.box(tx, 0.95, tz, 0.92, 0.85, 0.92, 0x5c3a21);
        b.box(tx, 1.8, tz, 0.48, th - 0.85, 0.48, 0x78350f);
        b.box(tx, 0.95 + th, tz, s, 1.05, s, 0x15803d);
        b.box(tx, 1.95 + th, tz, s * 0.65, 0.56, s * 0.65, 0x22c55e);
      }
      // Narrow carved Congolese dugout pirogue paddling silently across Lac Télé's mirror!
      b.box(-0.15, 1.26, 0.35, 2.6, 0.3, 0.58, 0x78350f);
      b.box(-0.35, 1.56, 0.35, 0.4, 0.58, 0.4, 0xfacc15); // Local guide
      b.box(0.55, 1.56, 0.35, 0.38, 0.52, 0.38, 0xf8fafc); // Explorer
      // Soft atmospheric mist wisps hovering above the remote northern swamp lake
      b.box(-1.6, 3.3, -1.8, 3.0, 0.38, 1.05, 0xf8fafc, { opacity: 0.65 });
      b.box(1.9, 3.7, -1.4, 2.6, 0.36, 0.95, 0xf1f5f9, { opacity: 0.65 });
      return true;
    }

    case 'cg14mountnabemba': {
      // Endless northern Sangha emerald rainforest canopy sea at the base
      b.box(0, 0, 0, 10.8, 0.95, 9.6, 0x14532d);
      b.box(0, 0.95, 0, 9.6, 0.85, 8.4, 0x15803d);
      // Towering 1,020 m crimson-ironstone massif of Mount Nabemba (highest peak in Republic of the Congo)!
      const ironDark = 0x44403c;
      const hematite = 0x991b1b;
      const rust = 0xb45309;
      const moss = 0x166534;
      // Lower montane forest shoulders
      b.box(-0.3, 1.8, -0.4, 7.6, 1.45, 6.2, moss);
      b.box(0.2, 3.25, -0.5, 6.2, 1.5, 4.8, ironDark);
      // Exposed rust-red banded iron-ore escarpments & jagged summit ridge
      b.box(-0.2, 4.75, -0.6, 4.8, 1.45, 3.6, hematite);
      b.box(-0.3, 6.2, -0.7, 3.4, 1.35, 2.5, rust);
      b.box(-0.4, 7.55, -0.7, 2.1, 1.15, 1.7, ironDark);
      b.box(-0.4, 8.7, -0.7, 1.15, 0.72, 1.05, hematite); // 1,020 m ironstone apex!
      // Secondary eastern sub-peak spur
      b.box(2.7, 3.25, 0.4, 2.4, 1.75, 2.2, rust);
      b.box(2.8, 5.0, 0.4, 1.4, 1.1, 1.3, ironDark);
      // Swirling translucent silver-white equatorial cloud belts wrapping Mount Nabemba!
      b.box(-2.9, 4.9, 1.3, 3.4, 0.48, 1.35, 0xf8fafc, { opacity: 0.74 });
      b.box(2.6, 5.8, -1.6, 3.2, 0.44, 1.25, 0xf1f5f9, { opacity: 0.72 });
      b.box(0.4, 4.1, 2.1, 3.6, 0.42, 1.15, 0xe2e8f0, { opacity: 0.7 });
      // Surrounding Sangha treetop clusters
      for (const [tx, tz] of [
        [-4.1, 3.1],
        [-1.8, 3.6],
        [1.9, 3.5],
        [4.2, 2.9],
        [-4.2, -3.2],
        [4.1, -3.1],
      ]) {
        b.box(tx, 0.95, tz, 1.85, 0.95, 1.85, 0x16a34a);
        b.box(tx, 1.85, tz, 1.15, 0.48, 1.15, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇬🇶 EQUATORIAL GUINEA (+8)
    // ==========================================
    case 'gq14malabopark': {
      // Manicured emerald Malabo National Park lawns, stone terrace & winding turquoise koi lagoon
      b.box(0, 0, 0, 10.8, 0.92, 9.6, 0x16a34a);
      b.box(0, 0.92, 2.2, 8.8, 0.22, 3.4, 0x06b6d4, { opacity: 0.82 }); // Turquoise park lagoon
      b.box(0, 0.92, -2.0, 9.6, 0.35, 4.8, 0x15803d); // Raised botanical amphitheater lawn
      // Graceful arched warm-timber & white-railed pedestrian footbridge over the lagoon!
      b.box(-2.6, 1.14, 2.2, 1.45, 0.42, 1.45, 0x92400e);
      b.box(-1.3, 1.48, 2.2, 1.45, 0.38, 1.45, 0xb45309);
      b.box(0.0, 1.76, 2.2, 1.65, 0.35, 1.45, 0xb45309); // Arched bridge crest
      b.box(1.3, 1.48, 2.2, 1.45, 0.38, 1.45, 0xb45309);
      b.box(2.6, 1.14, 2.2, 1.45, 0.42, 1.45, 0x92400e);
      for (const bx of [-1.8, 0, 1.8]) {
        b.box(bx, 2.02, 2.85, 0.18, 0.55, 0.16, 0xf8fafc);
        b.box(bx, 2.02, 1.55, 0.18, 0.55, 0.16, 0xf8fafc);
      }
      // Iconic futuristic sweeping white wing-like tensile sail amphitheater canopy!
      const white = 0xf8fafc;
      b.box(-0.7, 1.27, -1.85, 5.8, 0.72, 3.8, 0xd6d3d1); // Stepped semicircular amphitheater plinth
      b.box(-0.7, 1.99, -1.65, 4.2, 0.26, 2.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 }); // Lit stage
      b.box(-0.7, 1.99, -3.25, 5.2, 1.75, 0.85, 0xe2e8f0); // Curved acoustic stage shell wall
      // Sweeping angled sail masts & tiered tensile white roof wings
      b.box(-3.3, 1.99, -2.6, 0.3, 3.6, 0.3, 0x94a3b8);
      b.box(1.9, 1.99, -2.6, 0.3, 3.6, 0.3, 0x94a3b8);
      b.box(-0.7, 1.99, -3.45, 0.34, 4.7, 0.34, 0x94a3b8);
      b.box(-0.7, 4.45, -2.1, 6.0, 0.32, 3.1, white);
      b.box(-0.7, 5.05, -2.45, 4.7, 0.32, 2.35, 0xe0f2fe);
      b.box(-0.7, 5.7, -2.85, 3.1, 0.3, 1.55, white);
      // Traditional conical cultural pavilion (Fang/Bubi hut) on right garden lawn
      b.box(3.55, 1.27, -1.55, 2.15, 1.4, 2.15, 0xd97706);
      b.box(3.55, 2.67, -1.55, 2.65, 0.62, 2.65, 0xa16207);
      b.box(3.55, 3.29, -1.55, 1.65, 0.56, 1.65, 0x854d0e);
      b.box(3.55, 3.85, -1.55, 0.75, 0.45, 0.75, 0x713f12);
      // Lush park royal palms & tropical garden clusters
      for (const [px, pz] of [
        [-4.2, -0.3],
        [-4.1, 3.4],
        [4.2, 3.2],
        [4.2, -3.5],
      ]) {
        b.box(px, 0.95, pz, 0.28, 2.4, 0.28, 0x78350f);
        b.box(px, 3.3, pz, 1.65, 0.62, 1.65, 0x15803d);
        b.box(px, 3.85, pz, 1.05, 0.38, 1.05, 0x22c55e);
      }
      return true;
    }

    case 'gq14casaverde': {
      // Historic Malabo cobblestone colonial plaza
      b.box(0, 0, 0, 10.2, 0.45, 9.0, 0xd6d3d1);
      b.box(0, 0.45, 0, 8.8, 0.28, 7.6, 0xe7e5e4);
      const mint = 0x6ee7b7;
      const seafoam = 0x34d399;
      const white = 0xf8fafc;
      const shutter = 0x065f46;
      const redRoof = 0xb91c1c;
      // 1902 Casa Verde two-story seafoam-green Spanish-colonial mansion core
      b.box(0, 0.73, -0.3, 6.6, 2.05, 4.6, seafoam);
      b.box(0, 2.78, -0.3, 7.2, 0.28, 5.2, white); // Second-floor veranda deck cornice
      b.box(0, 3.06, -0.3, 6.4, 2.0, 4.4, mint);
      // Iconic lacy white wrought-iron wraparound veranda columns & balustrades on BOTH stories!
      for (const vx of [-3.35, -2.0, -0.65, 0.65, 2.0, 3.35]) {
        b.box(vx, 0.73, 2.2, 0.2, 2.05, 0.2, white);
        b.box(vx, 3.06, 2.2, 0.2, 2.0, 0.2, white);
      }
      b.box(0, 1.35, 2.2, 6.9, 0.18, 0.14, white); // Ground railing
      b.box(0, 3.68, 2.2, 6.9, 0.22, 0.14, white); // Upper lacy wrought-iron balcony railing
      // Louvered dark-green colonial shutters & warm glowing arched windows
      for (const wx of [-2.0, 0, 2.0]) {
        b.box(wx, 1.35, 2.02, 0.92, 1.15, 0.14, shutter);
        b.box(wx, 1.45, 2.08, 0.56, 0.85, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(wx, 3.65, 1.92, 0.92, 1.15, 0.14, shutter);
        b.box(wx, 3.75, 1.98, 0.56, 0.85, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // Steep terracotta-red hipped colonial roof with white ventilated cupola crest!
      b.box(0, 5.06, -0.25, 7.8, 0.5, 5.6, redRoof);
      b.box(0, 5.56, -0.25, 6.4, 0.52, 4.3, 0x991b1b);
      b.box(0, 6.08, -0.25, 4.6, 0.48, 2.9, redRoof);
      b.box(0, 6.56, -0.25, 2.5, 0.55, 1.35, white); // Ventilated roof cupola
      b.box(0, 7.11, -0.25, 2.75, 0.3, 1.55, 0x7f1d1d);
      // Tropical palms flanking Malabo's colonial square
      for (const [px, pz] of [
        [-4.1, 3.1],
        [4.1, 3.1],
      ]) {
        b.box(px, 0.45, pz, 0.26, 2.4, 0.26, 0x78350f);
        b.box(px, 2.8, pz, 1.45, 0.5, 1.45, 0x16a34a);
      }
      return true;
    }

    case 'gq14lagobiao': {
      // Moka volcanic highland base & deep mirror-calm emerald crater lake Lago Biao
      b.box(0, 0, 0, 10.6, 0.85, 9.6, 0x14532d);
      b.box(0, 0.85, 0.15, 5.4, 0.22, 5.0, 0x059669); // Sunken emerald crater lake
      b.box(0, 1.0, 0.15, 3.8, 0.12, 3.4, 0x10b981, { emissive: 0x047857, emissiveIntensity: 0.35 });
      // Steep circular volcanic maar crater rim rising steeply on all sides around Lago Biao!
      const rimDark = 0x166534;
      const rimBright = 0x4d7c0f;
      const rock = 0x44403c;
      // Back high crater rim wall
      b.box(0, 0.85, -3.2, 9.6, 2.45, 2.6, rimDark);
      b.box(0, 3.3, -3.5, 8.2, 1.65, 1.9, rimBright);
      b.box(-1.6, 4.95, -3.6, 3.8, 0.95, 1.35, rock);
      // Left & right sweeping volcanic crater amphitheater walls
      b.box(-3.8, 0.85, 0.2, 2.6, 2.25, 6.0, rimDark);
      b.box(-4.1, 3.1, 0.0, 1.9, 1.35, 4.6, rimBright);
      b.box(3.8, 0.85, 0.2, 2.6, 2.25, 6.0, rimDark);
      b.box(4.1, 3.1, 0.0, 1.9, 1.35, 4.6, rimBright);
      // Lower front crater lip so the viewer looks right down into the glowing emerald mirror!
      b.box(0, 0.85, 3.55, 8.4, 0.95, 1.8, rimBright);
      // Prehistoric giant umbrella tree ferns ringing the misty Moka crater rim!
      for (const [fx, fy, fz] of [
        [-3.4, 4.45, -1.6],
        [3.4, 4.45, -1.5],
        [-3.6, 4.45, 1.6],
        [3.6, 4.45, 1.5],
        [2.2, 4.95, -3.4],
      ]) {
        b.box(fx, fy, fz, 0.26, 1.35, 0.26, 0x5c3a21);
        b.box(fx, fy + 1.3, fz, 1.55, 0.34, 1.55, 0x22c55e);
        b.box(fx, fy + 1.55, fz, 0.85, 0.24, 0.85, 0x84cc16);
      }
      // Cool translucent silver highland cloud wisps drifting across Moka's rim
      b.box(-2.2, 4.65, -1.4, 3.0, 0.38, 1.05, 0xf8fafc, { opacity: 0.72 });
      b.box(2.1, 5.15, -2.0, 2.6, 0.36, 0.95, 0xf1f5f9, { opacity: 0.72 });
      return true;
    }

    case 'gq14lubacaldera': {
      // Untouched lost-world primary rainforest caldera floor
      b.box(0, 0, 0.4, 10.6, 0.65, 8.8, 0x14532d);
      // Winding caldera-floor jungle river cutting out the open front of the horseshoe
      b.box(0.2, 0.65, 1.6, 2.2, 0.14, 5.8, 0x0284c7, { opacity: 0.85 });
      // Towering sheer 2,261 m horseshoe volcanic caldera walls (dark basalt + mossy vertical ribs)!
      const basalt = 0x292524;
      const cliff = 0x44403c;
      const jungle = 0x15803d;
      // Back sheer volcanic cliff amphitheater
      b.box(0, 0.65, -3.1, 10.0, 3.6, 2.6, basalt);
      b.box(0, 4.25, -3.3, 9.2, 2.45, 2.1, cliff);
      b.box(-2.4, 6.7, -3.4, 3.6, 1.25, 1.6, jungle);
      b.box(2.4, 6.7, -3.4, 3.6, 1.15, 1.6, jungle);
      // Left & right sheer inward-facing caldera arms plunging 1,000 m to the valley floor
      for (const sx of [-4.15, 4.15]) {
        b.box(sx, 0.65, 0.2, 2.3, 3.2, 5.8, basalt);
        b.box(sx, 3.85, -0.2, 2.1, 2.15, 4.8, cliff);
        b.box(sx, 6.0, -0.6, 1.9, 0.85, 3.6, jungle);
      }
      // Tall silver ribbon jungle waterfall plunging straight down the sheer back caldera cliff!
      b.box(0.15, 0.72, -1.72, 0.95, 5.65, 0.28, 0x7dd3fc, { opacity: 0.86 });
      b.box(0.15, 0.72, -1.2, 1.65, 0.24, 0.95, 0xf8fafc, { opacity: 0.88 });
      // Pristine virgin rainforest canopies filling the protected caldera floor
      for (const [tx, tz, th, s] of [
        [-2.0, -0.6, 1.75, 1.85],
        [2.0, -0.5, 1.85, 1.9],
        [-2.1, 2.2, 1.6, 1.75],
        [2.2, 2.1, 1.65, 1.8],
      ]) {
        b.box(tx, 0.65, tz, 0.36, th, 0.36, 0x5c3a21);
        b.box(tx, 0.65 + th, tz, s, 0.82, s, 0x16a34a);
        b.box(tx, 1.42 + th, tz, s * 0.62, 0.45, s * 0.62, 0x22c55e);
      }
      // Swirling cloud mist cascading over the high 2,261 m jagged caldera rim
      b.box(-2.8, 6.4, -2.0, 2.8, 0.42, 1.15, 0xf8fafc, { opacity: 0.72 });
      b.box(2.5, 6.2, -1.9, 2.6, 0.4, 1.1, 0xf1f5f9, { opacity: 0.72 });
      return true;
    }

    case 'gq14estadiobata': {
      // Bata national stadium concrete apron & glowing emerald AFCON pitch
      b.box(0, 0, 0, 11.0, 0.45, 9.6, 0x64748b);
      b.box(0, 0.45, 0, 5.8, 0.14, 3.8, 0x16a34a); // Lush football pitch
      b.box(0, 0.59, 0, 0.12, 0.04, 3.6, 0xf8fafc); // Halfway line
      b.box(-2.5, 0.59, 0, 0.85, 0.04, 1.8, 0xf8fafc); // Left penalty box outline
      b.box(2.5, 0.59, 0, 0.85, 0.04, 1.8, 0xf8fafc); // Right penalty box outline
      const white = 0xf8fafc;
      const crimson = 0xdc2626;
      const seatBlue = 0x2563eb;
      // Stepped stadium seating bowl enclosing all four sides
      b.box(0, 0.45, -3.15, 8.6, 1.45, 1.85, seatBlue);
      b.box(0, 0.45, 3.15, 8.6, 1.45, 1.85, seatBlue);
      b.box(-3.85, 0.45, 0, 1.65, 1.25, 5.6, crimson);
      b.box(3.85, 0.45, 0, 1.65, 1.25, 5.6, crimson);
      // Outer sculpted white-and-crimson stadium bowl walls
      b.box(0, 0.45, -4.15, 9.2, 2.35, 0.45, white);
      b.box(0, 0.45, 4.15, 9.2, 2.35, 0.45, white);
      b.box(-4.65, 0.45, 0, 0.45, 1.95, 7.6, white);
      b.box(4.65, 0.45, 0, 0.45, 1.95, 7.6, white);
      // Signature sweeping double-wave white cantilevered roof canopies with bold crimson ribs!
      for (const sz of [-3.35, 3.35]) {
        b.box(0, 2.95, sz, 9.4, 0.28, 2.35, white);
        b.box(0, 3.23, sz, 6.2, 0.36, 2.15, 0xe2e8f0); // Curved arch rise in center
        b.box(0, 3.59, sz, 3.4, 0.26, 1.85, white);
        for (const rx of [-3.6, -1.8, 0, 1.8, 3.6]) {
          b.box(rx, 3.08, sz, 0.24, 0.65, 2.45, crimson);
        }
      }
      // Four soaring corner stadium floodlight towers blazing brightly!
      for (const [fx, fz] of [
        [-4.55, -3.85],
        [4.55, -3.85],
        [-4.55, 3.85],
        [4.55, 3.85],
      ]) {
        b.box(fx, 0.45, fz, 0.34, 5.2, 0.34, 0x94a3b8);
        b.box(fx, 5.65, fz, 0.95, 0.58, 0.45, 0xfef9c3, { emissive: 0xfef08a, emissiveIntensity: 1.0 });
      }
      return true;
    }

    case 'gq14ciudaddelapaz': {
      // Dense emerald Río Muni rainforest clearing & winding blue Wele River
      b.box(0, 0, 0, 11.0, 0.55, 9.6, 0x15803d);
      b.box(0, 0.55, 1.9, 11.0, 0.16, 3.2, 0x0284c7, { opacity: 0.85 }); // Wele River corridor
      b.box(0, 0.65, 1.9, 10.6, 0.08, 2.2, 0x38bdf8, { opacity: 0.72 });
      // Sleek modern planned-capital roadway crossing the Wele River
      b.box(0, 1.15, 1.9, 8.8, 0.32, 2.0, 0x475569);
      b.box(-4.2, 0.55, 1.9, 1.1, 0.9, 2.2, 0xd6d3d1); // Left abutment
      b.box(4.2, 0.55, 1.9, 1.1, 0.9, 2.2, 0xd6d3d1); // Right abutment
      // Iconic twin sculptural white steel bowstring tied-arch bridges!
      const white = 0xf8fafc;
      const archXs = [-3.4, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.4];
      for (const az of [1.0, 2.8]) {
        for (const ax of archXs) {
          const archH = 2.65 * (1 - (ax / 4.0) * (ax / 4.0));
          b.box(ax, 1.47 + archH, az, 1.05, 0.28, 0.24, white); // Smooth stepped steel bowstring arch
          b.box(ax, 1.47, az, 0.12, archH, 0.12, 0xe0f2fe); // Vertical suspender cable
        }
      }
      // Cross-bracing struts linking the twin arches over the roadway
      for (const bx of [-1.8, 0, 1.8]) {
        b.box(bx, 3.65, 1.9, 0.2, 0.2, 1.9, 0xe2e8f0);
      }
      // Gleaming futuristic ivory-marble & blue-glass Capitol civic towers rising from the jungle behind!
      b.box(0, 0.55, -2.25, 7.6, 0.45, 3.2, 0xe7e5e4);
      // Central tall marble-and-glass Capitol tower
      b.box(0, 1.0, -2.4, 2.5, 5.2, 2.0, white);
      b.box(0, 1.45, -1.36, 1.65, 4.2, 0.14, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.5 });
      b.box(0, 6.2, -2.4, 2.1, 0.55, 1.7, 0xfacc15);
      b.box(0, 6.75, -2.4, 1.25, 0.65, 1.25, white);
      // Flanking modern symmetrical ministry towers
      for (const mx of [-2.8, 2.8]) {
        b.box(mx, 1.0, -2.3, 1.75, 3.55, 1.65, 0xe2e8f0);
        b.box(mx, 1.35, -1.44, 1.15, 2.85, 0.14, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.4 });
        b.box(mx, 4.55, -2.3, 1.9, 0.28, 1.8, white);
      }
      // Dense untouched Río Muni jungle canopy framing the planned capital
      for (const [tx, tz] of [
        [-4.5, -2.4],
        [4.5, -2.4],
        [-4.3, 3.8],
        [4.3, 3.8],
      ]) {
        b.box(tx, 0.55, tz, 1.75, 1.35, 1.75, 0x166534);
        b.box(tx, 1.85, tz, 1.25, 0.62, 1.25, 0x22c55e);
      }
      return true;
    }

    case 'gq14mongomobasilica': {
      // Grand Mongomo hilltop marble piazza & lush green Wele-Nzas lawn rim
      b.box(0, 0, 0, 10.8, 0.45, 9.6, 0x15803d);
      b.box(0, 0.45, 0.1, 9.4, 0.32, 8.2, 0xe7e5e4);
      const ivory = 0xfef3c7;
      const white = 0xf8fafc;
      const gold = 0xfacc15;
      const goldDark = 0xd97706;
      // Monumental cruciform Renaissance basilica body (2nd largest Catholic church in Africa!)
      b.box(0, 0.77, -0.75, 6.8, 2.95, 5.2, ivory);
      b.box(0, 0.77, -0.75, 8.0, 2.65, 2.8, ivory); // Wide transept arms
      b.box(0, 3.72, -0.75, 7.1, 0.34, 5.5, white);
      // Classical pedimented front marble portico & bronze doors
      b.box(0, 0.77, 2.25, 4.2, 2.8, 1.1, white);
      for (const cx of [-1.75, -0.85, 0.85, 1.75]) {
        b.box(cx, 0.77, 2.82, 0.28, 2.75, 0.28, ivory);
      }
      b.box(0, 1.0, 2.72, 1.15, 1.65, 0.18, 0x92400e); // Grand bronze portal
      b.box(0, 3.57, 2.35, 4.5, 0.45, 1.25, gold);
      b.box(0, 4.02, 2.35, 3.1, 0.45, 1.1, white);
      b.box(0, 4.47, 2.35, 1.65, 0.38, 1.0, ivory);
      // Twin symmetrical Neo-Renaissance bell towers flanking the facade
      for (const tx of [-3.05, 3.05]) {
        b.box(tx, 0.77, 1.55, 1.45, 4.1, 1.45, ivory);
        b.box(tx, 4.87, 1.55, 1.62, 0.28, 1.62, white);
        b.box(tx, 5.15, 1.55, 1.15, 1.1, 1.15, white);
        b.box(tx, 6.25, 1.55, 0.95, 0.65, 0.95, gold);
        b.box(tx, 6.9, 1.55, 0.2, 0.58, 0.2, goldDark);
      }
      // Soaring St. Peter's-inspired 60 m central drum, ribbed ivory-gold dome & lantern!
      b.box(0, 4.06, -0.95, 3.9, 1.65, 3.9, white);
      for (const [wx, wz] of [
        [-1.98, -0.95],
        [1.98, -0.95],
        [0, 1.02],
        [0, -2.92],
      ]) {
        b.box(wx, 4.55, wz, 0.52, 0.78, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      b.box(0, 5.71, -0.95, 4.15, 0.32, 4.15, gold);
      b.box(0, 6.03, -0.95, 3.65, 0.95, 3.65, ivory);
      b.box(0, 6.98, -0.95, 2.85, 0.85, 2.85, white);
      b.box(0, 7.83, -0.95, 1.85, 0.65, 1.85, gold);
      b.box(0, 8.48, -0.95, 0.92, 0.85, 0.92, white); // Dome lantern
      b.box(0, 9.33, -0.95, 0.22, 0.82, 0.22, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Semicircular piazza colonnade arms welcoming pilgrims
      b.box(-3.65, 0.77, 3.35, 1.85, 1.25, 0.65, white);
      b.box(3.65, 0.77, 3.35, 1.85, 1.25, 0.65, white);
      return true;
    }

    case 'gq14annobon': {
      // Deep South Atlantic Ocean surrounding remote Annobón Island
      b.box(0, 0, 0, 11.0, 0.55, 9.8, 0x1d4ed8);
      b.box(0, 0.55, 0, 9.6, 0.14, 8.4, 0x0284c7, { opacity: 0.8 });
      // Ring of white South Atlantic surf breaking around the volcanic island coast
      b.box(0, 0.58, 0, 7.6, 0.14, 6.8, 0xe0f2fe, { opacity: 0.82 });
      // Lush green volcanic island platform of Annobón
      b.box(0, 0.65, -0.1, 6.8, 0.95, 6.0, 0x15803d);
      b.box(0, 1.6, -0.2, 5.6, 0.85, 4.8, 0x166534);
      // Iconic jagged dark-basalt spire of 598 m Quioveo Peak (left) & Santa Mina ridge (back-right)!
      const basalt = 0x292524;
      const basaltLight = 0x44403c;
      b.box(-1.85, 2.45, -0.5, 2.45, 1.85, 2.55, basalt);
      b.box(-1.95, 4.3, -0.55, 1.75, 1.65, 1.85, basaltLight);
      b.box(-2.0, 5.95, -0.6, 1.1, 1.35, 1.15, basalt); // Dramatic needle-like volcanic spire!
      b.box(-2.0, 7.3, -0.6, 0.55, 0.72, 0.55, basaltLight);
      b.box(1.5, 2.45, -1.65, 2.6, 1.55, 1.9, basaltLight);
      b.box(1.65, 4.0, -1.75, 1.55, 1.25, 1.25, basalt);
      // Deep sapphire circular volcanic crater lake of Lago A Pot nestled high in the island's heart!
      b.box(0.85, 2.35, 0.45, 2.45, 0.25, 2.25, 0x0284c7);
      b.box(0.85, 2.52, 0.45, 1.65, 0.12, 1.55, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      // Sleepy coastal village of San Antonio de Palé tucked along the northern palm cove!
      b.box(-0.2, 0.72, 2.75, 3.2, 0.35, 1.25, 0xfde68a); // Sandy cove beach
      for (const [hx, hz, roofCol] of [
        [-1.1, 2.65, 0xdc2626],
        [-0.2, 2.75, 0x2563eb],
        [0.7, 2.65, 0xea580c],
      ]) {
        b.box(hx, 1.07, hz, 0.62, 0.55, 0.55, 0xf8fafc);
        b.box(hx, 1.62, hz, 0.72, 0.24, 0.65, roofCol);
      }
      // Palm trees & tiny wooden fishing canoe floating offshore
      for (const [px, pz] of [
        [-1.8, 2.5],
        [1.5, 2.5],
      ]) {
        b.box(px, 1.05, pz, 0.2, 1.25, 0.2, 0x78350f);
        b.box(px, 2.25, pz, 1.05, 0.36, 1.05, 0x22c55e);
      }
      b.box(2.9, 0.65, 3.6, 1.35, 0.24, 0.45, 0xf8fafc);
      // Translucent mist band kissing Quioveo Peak
      b.box(-1.5, 5.2, 0.55, 2.4, 0.34, 0.85, 0xf8fafc, { opacity: 0.72 });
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
