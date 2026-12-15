import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 14 Batch 3 — Eritrea (+8), Burundi (+8), Comoros (+8), Palestine (+8) = 32 models
export function buildDeepStep14EastAfLevantVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇪🇷 ERITREA (+8)
    // ==========================================
    case 'er14stjosephcathedral': {
      // Harnet Avenue stone plaza & palm promenade base
      b.box(0, 0, 0, 10.4, 0.45, 9.4, 0xd6d3d1);
      b.box(0, 0.45, 0.2, 8.8, 0.28, 7.6, 0xe7e5e4);
      const brick = 0xb91c1c;
      const brickDark = 0x991b1b;
      const travertine = 0xfef3c7;
      // Lombard Romanesque red-brick nave with pale travertine striping
      b.box(-0.7, 0.73, -0.4, 4.6, 3.15, 5.4, brick);
      b.box(-0.7, 1.55, -0.4, 4.72, 0.24, 5.5, travertine);
      b.box(-0.7, 2.75, -0.4, 4.72, 0.24, 5.5, travertine);
      // Stepped terracotta pitched nave roof & glowing rose window gable
      b.box(-0.7, 3.88, -0.4, 4.1, 0.58, 5.1, brickDark);
      b.box(-0.7, 4.46, -0.4, 2.8, 0.55, 4.9, 0xc2410c);
      b.box(-0.7, 5.01, -0.4, 1.35, 0.48, 4.7, travertine);
      // Arched colonnaded front portico & glowing stained-glass rose window
      b.box(-0.7, 0.73, 2.6, 3.2, 1.55, 0.9, travertine);
      b.box(-0.7, 0.9, 3.08, 1.05, 1.15, 0.16, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(-0.7, 2.95, 2.35, 1.15, 1.15, 0.18, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.7 });
      b.box(-0.7, 3.15, 2.4, 0.52, 0.52, 0.16, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.75 });
      // Side aisle arcades
      b.box(-3.35, 0.73, -0.5, 1.0, 2.0, 4.6, brickDark);
      b.box(-3.35, 2.73, -0.5, 1.15, 0.35, 4.75, 0xc2410c);
      // Iconic 52-meter square red-brick campanile bell tower (right-back)
      b.box(2.65, 0.73, -0.9, 1.9, 2.6, 1.9, brick);
      b.box(2.65, 3.33, -0.9, 2.02, 0.28, 2.02, travertine);
      b.box(2.65, 3.61, -0.9, 1.72, 2.45, 1.72, brick);
      b.box(2.65, 6.06, -0.9, 1.88, 0.3, 1.88, travertine);
      // Clock faces on campanile
      b.box(2.65, 4.85, 0.0, 0.78, 0.78, 0.16, 0xfef9c3, { emissive: 0xfde047, emissiveIntensity: 0.65 });
      b.box(3.54, 4.85, -0.9, 0.16, 0.78, 0.78, 0xfef9c3, { emissive: 0xfde047, emissiveIntensity: 0.65 });
      // Arched belfry gallery & verdigris copper spire
      b.box(2.65, 6.36, -0.9, 1.5, 1.35, 1.5, travertine);
      b.box(2.65, 6.6, -0.12, 0.75, 0.85, 0.16, 0x292524);
      b.box(2.65, 7.71, -0.9, 1.65, 0.32, 1.65, 0x0f766e);
      b.box(2.65, 8.03, -0.9, 1.05, 0.95, 1.05, 0x14b8a6);
      b.box(2.65, 8.98, -0.9, 0.52, 0.9, 0.52, 0x0d9488);
      b.box(2.65, 9.88, -0.9, 0.16, 0.72, 0.16, 0xfacc15);
      // Harnet Avenue front royal palms
      for (const px of [-3.9, 3.9]) {
        b.box(px, 0.45, 3.7, 0.28, 2.15, 0.28, 0x78350f);
        b.box(px, 2.55, 3.7, 1.38, 0.48, 1.38, 0x15803d);
      }
      return true;
    }

    case 'er14alkhulafamosque': {
      // Black-and-white geometric marble courtyard plaza of Asmara
      b.box(0, 0, 0, 10.6, 0.42, 9.6, 0xf1f5f9);
      for (const gx of [-3.6, -1.2, 1.2, 3.6]) {
        for (const gz of [2.6, 3.9]) {
          b.box(gx, 0.42, gz, 0.92, 0.08, 0.92, 0x1e293b);
        }
      }
      const travertine = 0xfef3c7;
      const ochre = 0xe7d4b5;
      const emerald = 0x15803d;
      // Raised marble sanctuary terrace & steps
      b.box(0, 0.42, -1.0, 8.4, 0.52, 5.8, ochre);
      b.box(0, 0.42, 2.1, 4.6, 0.26, 0.85, 0xf8fafc);
      // Main Rationalist-Islamic prayer hall in warm Carrara travertine
      b.box(-0.6, 0.94, -1.5, 6.2, 3.1, 4.2, travertine);
      b.box(-0.6, 4.04, -1.5, 6.45, 0.34, 4.45, ochre);
      // Triple-arched open front loggia veranda
      for (const px of [-3.1, -1.45, 0.2, 1.85]) {
        b.box(px, 0.94, 0.95, 0.42, 2.75, 0.42, 0xf8fafc);
      }
      b.box(-0.6, 3.69, 0.95, 5.55, 0.55, 0.55, travertine);
      // Glowing arched sanctuary portals inside loggia
      for (const dx of [-2.28, -0.62, 1.02]) {
        b.box(dx, 1.2, 0.62, 0.88, 1.65, 0.16, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      }
      // Low stepped modernist central dome with emerald trim
      b.box(-0.6, 4.38, -1.5, 3.2, 0.72, 3.2, travertine);
      b.box(-0.6, 5.1, -1.5, 2.35, 0.75, 2.35, emerald);
      b.box(-0.6, 5.85, -1.5, 1.35, 0.52, 1.35, 0x16a34a);
      b.box(-0.6, 6.37, -1.5, 0.18, 0.65, 0.18, 0xfacc15);
      // Iconic fluted Roman-column minaret (right side) with dual balconies & green cupola
      b.box(3.2, 0.94, -0.2, 1.5, 1.85, 1.5, ochre);
      b.box(3.2, 2.79, -0.2, 1.15, 2.55, 1.15, travertine);
      b.box(3.2, 5.34, -0.2, 1.55, 0.28, 1.55, 0xf8fafc); // First balcony
      b.box(3.2, 5.62, -0.2, 0.92, 1.75, 0.92, travertine);
      b.box(3.2, 7.37, -0.2, 1.3, 0.26, 1.3, 0xf8fafc); // Second balcony
      b.box(3.2, 7.63, -0.2, 0.82, 0.88, 0.82, emerald);
      b.box(3.2, 8.51, -0.2, 0.45, 0.55, 0.45, 0x22c55e);
      b.box(3.2, 9.06, -0.2, 0.14, 0.55, 0.14, 0xfacc15);
      // Flanking courtyard cypresses & olive trees
      for (const cx of [-4.4, 4.4]) {
        b.box(cx, 0.42, 2.9, 0.3, 1.9, 0.3, 0x166534);
        b.box(cx, 1.65, 2.9, 0.88, 1.65, 0.88, 0x15803d);
      }
      return true;
    }

    case 'er14steamrailway': {
      // Steep terraced emerald Red Sea escarpment gorge & valley floor
      b.box(0, 0, 0, 11.2, 0.65, 8.4, 0x166534);
      b.box(-4.2, 0.65, -0.4, 3.0, 2.95, 7.0, 0x15803d);
      b.box(4.2, 0.65, -0.4, 3.0, 2.95, 7.0, 0x15803d);
      b.box(-4.5, 3.6, -1.6, 2.6, 2.0, 4.4, 0x16a34a);
      b.box(4.5, 3.6, -1.6, 2.6, 2.0, 4.4, 0x16a34a);
      b.box(0, 0.65, -3.1, 6.2, 3.35, 2.0, 0x57534e); // Escarpment rock cliff behind viaduct
      b.box(0, 4.0, -3.3, 5.4, 1.45, 1.6, 0x78716c);
      // Graceful 4-pier stone multi-arch mountain viaduct (Arbaroba / Nefasit)
      const stone = 0xa8a29e;
      const stoneDark = 0x78716c;
      for (const px of [-2.7, -0.9, 0.9, 2.7]) {
        b.box(px, 0.65, 0.9, 0.85, 3.35, 1.85, stone);
        b.box(px, 0.65, 0.9, 1.02, 0.65, 2.02, stoneDark);
      }
      // Arched spandrel deck & stone parapet walls
      b.box(0, 3.7, 0.9, 10.6, 0.72, 1.95, stone);
      b.box(0, 4.42, 1.78, 10.6, 0.34, 0.22, stoneDark);
      b.box(0, 4.42, 0.02, 10.6, 0.34, 0.22, stoneDark);
      // Narrow-gauge steel railway ties & rails
      b.box(0, 4.42, 0.9, 10.8, 0.16, 1.15, 0x44403c);
      // Authentic 1938 black-and-brass Mallet Steam Locomotive chugging left-to-right!
      b.box(1.5, 4.58, 0.9, 3.1, 0.42, 1.05, 0x991b1b); // Red chassis & wheels
      b.box(1.9, 5.0, 0.9, 2.1, 1.05, 0.95, 0x1c1917); // Cylindrical boiler
      b.box(0.55, 5.0, 0.9, 1.15, 1.55, 1.12, 0x292524); // Engineer cab
      b.box(0.55, 6.55, 0.9, 1.28, 0.2, 1.22, 0xb91c1c); // Cab roof
      b.box(2.55, 6.05, 0.9, 0.38, 0.88, 0.38, 0x1c1917); // Smokestack
      b.box(1.7, 6.05, 0.9, 0.48, 0.48, 0.48, 0xd97706); // Brass steam dome
      b.box(3.05, 5.35, 0.9, 0.16, 0.35, 0.35, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.8 }); // Headlamp
      // Terracotta vintage passenger coach trailing behind
      b.box(-2.25, 4.58, 0.9, 3.3, 0.35, 1.0, 0x44403c);
      b.box(-2.25, 4.93, 0.9, 3.2, 1.25, 1.05, 0xc2410c);
      b.box(-2.25, 6.18, 0.9, 3.35, 0.24, 1.15, 0xe7e5e4);
      for (const wx of [-3.2, -2.25, -1.3]) {
        b.box(wx, 5.35, 1.44, 0.52, 0.52, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Billowing white voxel steam plumes drifting back over the escarpment
      b.box(2.4, 7.05, 0.9, 0.78, 0.65, 0.78, 0xf8fafc, { opacity: 0.9 });
      b.box(1.65, 7.55, 0.75, 1.1, 0.72, 0.95, 0xf1f5f9, { opacity: 0.85 });
      b.box(0.5, 7.9, 0.55, 1.35, 0.68, 1.05, 0xe2e8f0, { opacity: 0.75 });
      return true;
    }

    case 'er14debrebizen': {
      // Swirling white cloud sea shrouding the base of 2,460 m Mount Bizen
      b.box(0, 0, 0, 10.8, 0.52, 9.6, 0xe2e8f0, { opacity: 0.82 });
      b.box(-3.2, 0.52, 2.8, 3.6, 0.45, 2.8, 0xf8fafc, { opacity: 0.85 });
      b.box(3.4, 0.52, 2.4, 3.4, 0.48, 3.0, 0xf8fafc, { opacity: 0.85 });
      // Steep jagged granite pinnacle rising above the clouds
      b.box(0, 0.52, -0.5, 7.8, 1.55, 6.8, 0x57534e);
      b.box(0, 2.07, -0.7, 6.4, 1.45, 5.6, 0x78716c);
      b.box(0, 3.52, -0.8, 5.2, 0.95, 4.6, 0x65a30d); // High mountain olive-grass plateau
      // Winding cliffside pilgrimage stone steps ascending from front-right
      for (let i = 0; i < 6; i++) {
        b.box(2.6 - i * 0.42, 0.75 + i * 0.62, 2.7 - i * 0.35, 1.25, 0.42, 0.82, 0xd6d3d1);
      }
      // Circular highland Eritrean Orthodox stone church at summit
      const stone = 0xe7e5e4;
      const roof = 0xb91c1c;
      b.box(-0.2, 4.47, -0.9, 3.3, 1.75, 3.3, stone);
      b.box(-0.2, 4.47, -0.9, 3.8, 1.55, 2.2, stone);
      b.box(-0.2, 4.47, -0.9, 2.2, 1.55, 3.8, stone);
      // Conical stepped crimson-and-ochre drum roof & ornate gilded Eritrean cross
      b.box(-0.2, 6.22, -0.9, 3.6, 0.48, 3.6, roof);
      b.box(-0.2, 6.7, -0.9, 2.5, 0.55, 2.5, 0x991b1b);
      b.box(-0.2, 7.25, -0.9, 1.45, 0.55, 1.45, 0xb45309);
      b.box(-0.2, 7.8, -0.9, 0.22, 1.25, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      b.box(-0.2, 8.55, -0.9, 0.92, 0.22, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      // Glowing sanctuary portal & stone monastic cells hugging the ridge
      b.box(-0.2, 4.7, 0.98, 0.72, 1.1, 0.18, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      b.box(-2.95, 3.65, -0.4, 1.35, 1.25, 1.55, 0xd6d3d1);
      b.box(-2.95, 4.9, -0.4, 1.5, 0.32, 1.7, 0x78350f);
      b.box(2.55, 3.65, -1.9, 1.35, 1.2, 1.45, 0xd6d3d1);
      b.box(2.55, 4.85, -1.9, 1.5, 0.3, 1.6, 0x78350f);
      // Wild highland olive trees on the monastery rim
      for (const [ox, oz] of [
        [-2.4, 1.5],
        [2.2, 0.4],
      ]) {
        b.box(ox, 4.4, oz, 0.24, 1.05, 0.24, 0x78350f);
        b.box(ox, 5.3, oz, 1.1, 0.72, 1.1, 0x4d7c0f);
      }
      return true;
    }

    case 'er14meteraobelisk': {
      // Sun-baked Debub highland plateau & archaeological excavation terrace
      b.box(0, 0, 0, 10.6, 0.52, 9.6, 0xd6b88d);
      b.box(0, 0.52, 0.5, 8.4, 0.38, 6.8, 0xc2a072);
      // Dramatic soaring volcanic crag of Amba Metera rising behind the ruins
      b.box(-2.6, 0.52, -2.7, 4.8, 2.8, 3.0, 0x78716c);
      b.box(-2.9, 3.32, -2.9, 3.4, 2.35, 2.3, 0x57534e);
      b.box(-3.1, 5.67, -3.0, 2.0, 1.75, 1.6, 0x44403c);
      b.box(2.2, 0.52, -3.0, 3.8, 1.95, 2.5, 0x856d55);
      // Excavated Aksumite stone palace foundations & low stepped ruins
      const ruin = 0xa8a29e;
      b.box(-2.8, 0.9, 1.4, 2.4, 0.95, 2.2, ruin);
      b.box(-2.8, 1.85, 1.4, 1.8, 0.45, 1.6, 0x78716c);
      b.box(2.9, 0.9, 0.8, 2.3, 1.1, 2.6, ruin);
      b.box(2.9, 2.0, 0.2, 0.55, 1.35, 0.55, 0xd6d3d1); // Broken stone column
      b.box(2.9, 2.0, 1.5, 0.55, 0.85, 0.55, 0xd6d3d1);
      // Iconic 5-meter Metera Hawulti Stele on stepped stone pedestal (center foreground)
      b.box(0.2, 0.9, 1.2, 2.4, 0.55, 2.4, 0x78716c);
      b.box(0.2, 1.45, 1.2, 1.75, 0.42, 1.75, 0xa8a29e);
      // Tall slender carved granite obelisk shaft
      b.box(0.2, 1.87, 1.2, 0.95, 2.5, 0.52, 0xd6d3d1);
      b.box(0.2, 4.37, 1.2, 0.82, 2.25, 0.46, 0xe7e5e4);
      b.box(0.2, 6.62, 1.2, 0.68, 0.95, 0.42, 0xd6d3d1);
      // Carved ancient Ge'ez inscription band & golden sun-disc / crescent emblem
      b.box(0.2, 3.85, 1.48, 0.58, 1.05, 0.12, 0x57534e);
      b.box(0.2, 5.75, 1.45, 0.42, 0.42, 0.14, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 }); // Sun disc
      b.box(0.2, 5.32, 1.45, 0.58, 0.22, 0.14, 0xfde047, { emissive: 0xeab308, emissiveIntensity: 0.5 }); // Crescent
      // Highland prickly-pear / acacia shrubs
      for (const [ax, az] of [
        [-4.0, 3.3],
        [4.0, 3.2],
      ]) {
        b.box(ax, 0.52, az, 0.28, 1.2, 0.28, 0x78350f);
        b.box(ax, 1.65, az, 1.55, 0.45, 1.45, 0x4d7c0f);
      }
      return true;
    }

    case 'er14adulisport': {
      // Turquoise Gulf of Zula water (front) & golden coastal archaeological tell (back)
      b.box(0, 0, 2.8, 10.8, 0.95, 4.2, 0x0284c7);
      b.box(0, 0.95, 2.4, 10.2, 0.16, 2.8, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -1.6, 10.8, 1.45, 5.6, 0xd4b483);
      b.box(-0.6, 1.45, -2.0, 8.6, 0.92, 4.4, 0xc29b61);
      // Excavated Aksumite basalt-and-alabaster Byzantine basilica colonnade
      b.box(-1.1, 2.37, -2.1, 6.2, 0.55, 3.4, 0x57534e);
      for (const cx of [-3.4, -1.9, -0.4, 1.1]) {
        b.box(cx, 2.92, -1.0, 0.55, 2.45, 0.55, 0xf5f5f4); // Pale alabaster columns
        b.box(cx, 5.37, -1.0, 0.72, 0.28, 0.72, 0xe7e5e4);
      }
      b.box(-1.1, 2.92, -3.3, 5.6, 1.95, 0.68, 0x78716c); // Basalt apse wall
      b.box(-1.1, 4.87, -3.3, 2.4, 0.78, 0.72, 0xf5f5f4); // Central broken pediment
      // Ancient stepped stone Red Sea trade quay jutting into Gulf of Zula
      b.box(-2.8, 0.95, 1.75, 2.5, 0.85, 2.9, 0xa8a29e);
      // Terracotta Roman/Aksumite amphorae cargo jars clustered on the quay
      for (const [jx, jz] of [
        [-3.4, 2.2],
        [-2.7, 2.4],
        [-2.1, 2.0],
      ]) {
        b.box(jx, 1.8, jz, 0.38, 0.68, 0.38, 0xc2410c);
      }
      // Wooden Red Sea merchant dhow with sweeping white lateen sail in harbor
      b.box(2.3, 1.0, 2.5, 3.0, 0.58, 1.1, 0x78350f);
      b.box(2.5, 1.58, 2.5, 0.16, 2.8, 0.16, 0x92400e);
      b.box(1.95, 2.5, 2.5, 1.6, 1.7, 0.14, 0xf8fafc);
      b.box(1.3, 3.15, 2.5, 0.95, 0.95, 0.14, 0xfef3c7);
      // Coastal date palms beside archaeological ridge
      for (const [px, pz] of [
        [3.8, -1.6],
        [4.2, -3.1],
      ]) {
        b.box(px, 1.45, pz, 0.28, 2.25, 0.28, 0x78350f);
        b.box(px, 3.65, pz, 1.5, 0.52, 1.5, 0x15803d);
      }
      return true;
    }

    case 'er14massawapalace': {
      // Shimmering turquoise Massawa lagoon & stone Taulud Causeway (front-right)
      b.box(0, 0, 1.4, 11.0, 0.55, 6.8, 0x06b6d4);
      b.box(0, 0.55, 2.6, 10.6, 0.12, 3.4, 0x38bdf8, { opacity: 0.72 });
      // Stone causeway gliding from Taulud Island across the lagoon
      b.box(2.4, 0.55, 2.6, 1.65, 0.42, 4.4, 0xd6d3d1);
      b.box(0, 0.55, -1.4, 9.8, 0.75, 5.2, 0xe7d4b5); // Coral-rock peninsula of Taulud tip
      const coral = 0xf5efe6;
      const coralWarm = 0xe7d4b5;
      // Grand Ottoman-Moorish coral-stone Imperial Palace main block
      b.box(-0.4, 1.3, -1.6, 6.6, 2.65, 3.4, coral);
      b.box(-0.4, 3.95, -1.6, 6.9, 0.35, 3.65, coralWarm);
      // Arched Moorish colonnade openings along the seaside facade
      for (const ax of [-2.8, -1.6, -0.4, 0.8, 2.0]) {
        b.box(ax, 1.7, 0.15, 0.68, 1.45, 0.16, 0x292524);
        b.box(ax, 2.95, 0.15, 0.55, 0.62, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Symmetrical sweeping twin exterior ceremonial staircases
      b.box(-1.6, 1.3, 0.65, 1.35, 0.95, 1.05, coralWarm);
      b.box(-2.2, 1.3, 1.25, 0.95, 0.48, 0.85, coral);
      b.box(0.8, 1.3, 0.65, 1.35, 0.95, 1.05, coralWarm);
      b.box(1.4, 1.3, 1.25, 0.95, 0.48, 0.85, coral);
      // Central domed pavilion & two flanking corner whitewashed cupolas
      b.box(-0.4, 4.3, -1.6, 2.4, 0.88, 2.4, coral);
      b.box(-0.4, 5.18, -1.6, 1.65, 0.82, 1.65, 0xf8fafc);
      b.box(-0.4, 6.0, -1.6, 0.82, 0.52, 0.82, 0xd97706);
      for (const dx of [-3.1, 2.3]) {
        b.box(dx, 4.3, -1.6, 1.25, 0.72, 1.25, coralWarm);
        b.box(dx, 5.02, -1.6, 0.82, 0.55, 0.82, 0xf8fafc);
      }
      // Palm trees framing the Taulud waterfront
      for (const [px, pz] of [
        [-4.2, 0.6],
        [4.1, -0.5],
      ]) {
        b.box(px, 1.3, pz, 0.26, 2.1, 0.26, 0x78350f);
        b.box(px, 3.35, pz, 1.4, 0.48, 1.4, 0x16a34a);
      }
      return true;
    }

    case 'er14assabbay': {
      // Deep Red Sea bay & luminous turquoise coral shallows near Bab el-Mandeb
      b.box(0, 0, 0.6, 11.0, 1.05, 9.0, 0x0369a1);
      b.box(-0.6, 1.05, 1.4, 9.6, 0.18, 6.6, 0x06b6d4, { opacity: 0.76 });
      // Terraced rose-gold and white evaporative salt pans along Assab shoreline (back-right)
      b.box(2.0, 1.05, -2.2, 6.2, 0.85, 3.6, 0xfde68a);
      b.box(1.1, 1.9, -2.3, 2.0, 0.2, 2.2, 0xfbcfe8); // Rose salt pan
      b.box(3.45, 1.9, -2.3, 2.0, 0.2, 2.2, 0xf8fafc); // Pure white salt crystal pan
      // Dark volcanic Danakil basalt islets emerging in Assab Bay (front-left & back-left)
      b.box(-3.2, 1.05, 1.2, 3.1, 1.55, 2.6, 0x292524);
      b.box(-3.3, 2.6, 1.1, 2.0, 1.15, 1.85, 0x44403c);
      b.box(-3.4, 3.75, 1.0, 1.1, 0.65, 1.1, 0x57534e);
      b.box(-0.4, 1.05, 2.9, 2.1, 0.95, 1.75, 0x292524);
      b.box(-0.4, 2.0, 2.9, 1.2, 0.55, 1.05, 0x57534e);
      // Golden sandy headland & red-and-white Assab harbor lighthouse
      b.box(3.3, 1.05, 1.5, 3.1, 0.92, 2.8, 0xfef3c7);
      b.box(3.4, 1.97, 1.4, 1.25, 1.05, 1.25, 0xdc2626);
      b.box(3.4, 3.02, 1.4, 1.05, 1.0, 1.05, 0xf8fafc);
      b.box(3.4, 4.02, 1.4, 0.9, 0.95, 0.9, 0xdc2626);
      b.box(3.4, 4.97, 1.4, 1.18, 0.26, 1.18, 0x1e293b);
      b.box(3.4, 5.23, 1.4, 0.72, 0.72, 0.72, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 });
      b.box(3.4, 5.95, 1.4, 0.88, 0.38, 0.88, 0xb91c1c);
      // Swaying coastal date palms on western sandbar & red-sea fishing skiff
      b.box(-2.4, 1.05, -2.5, 3.4, 0.75, 2.2, 0xfef3c7);
      for (const [px, pz] of [
        [-3.2, -2.6],
        [-1.5, -2.2],
      ]) {
        b.box(px, 1.8, pz, 0.26, 2.05, 0.26, 0x78350f);
        b.box(px, 3.8, pz, 1.45, 0.5, 1.45, 0x16a34a);
      }
      b.box(0.8, 1.15, 0.8, 1.85, 0.42, 0.72, 0xf8fafc);
      b.box(0.8, 1.57, 0.8, 0.14, 1.55, 0.14, 0x78350f);
      b.box(0.42, 2.15, 0.8, 0.95, 0.95, 0.12, 0xef4444);
      return true;
    }

    // ==========================================
    // 🇧🇮 BURUNDI (+8)
    // ==========================================
    case 'bi14livingstonestone': {
      // Sparkling cobalt Lake Tanganyika shore (front) & leafy Mugere promontory (back)
      b.box(0, 0, 2.7, 10.8, 0.55, 4.2, 0x0284c7);
      b.box(0, 0.55, 2.2, 10.2, 0.14, 2.6, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -1.6, 10.8, 1.05, 5.4, 0x15803d);
      b.box(0, 1.05, -1.3, 7.6, 0.45, 4.2, 0xd6d3d1); // Paved stone monument viewing terrace
      b.box(0, 1.5, 0.72, 7.6, 0.38, 0.28, 0xa8a29e); // Lakeside stone balustrade
      // Iconic massive sculpted granite Livingstone-Stanley Boulder (centerpiece)
      b.box(0, 1.5, -1.2, 4.4, 2.15, 3.4, 0x78716c);
      b.box(0.15, 3.65, -1.3, 3.6, 1.55, 2.7, 0x57534e);
      b.box(-0.2, 5.2, -1.4, 2.25, 0.88, 1.85, 0x78716c);
      b.box(-1.85, 1.5, -0.8, 1.4, 1.35, 1.8, 0x57534e);
      b.box(1.9, 1.5, -1.4, 1.35, 1.6, 1.9, 0x6b7280);
      // Carved pale historic inscription panel ("LIVINGSTONE STANLEY 25-XI-1871")
      b.box(0, 2.35, 0.55, 2.45, 1.25, 0.2, 0xfef3c7);
      b.box(0, 2.95, 0.66, 1.85, 0.2, 0.08, 0x1c1917);
      b.box(0, 2.55, 0.66, 1.55, 0.18, 0.08, 0x991b1b);
      b.box(0, 2.15, 0.66, 1.3, 0.16, 0.08, 0x1c1917);
      // Shady tropical mango trees flanking the Mugere headland
      for (const [tx, tz] of [
        [-3.9, -1.8],
        [3.9, -1.5],
      ]) {
        b.box(tx, 1.05, tz, 0.42, 2.25, 0.42, 0x78350f);
        b.box(tx, 3.1, tz, 2.35, 1.45, 2.25, 0x16a34a);
        b.box(tx, 4.55, tz, 1.55, 0.65, 1.5, 0x22c55e);
      }
      // Small wooden Lake Tanganyika fishing canoe offshore
      b.box(-2.4, 0.58, 3.1, 2.2, 0.34, 0.62, 0x92400e);
      return true;
    }

    case 'bi14reginamundi': {
      // Bujumbura paved tropical cathedral courtyard
      b.box(0, 0, 0, 10.6, 0.45, 9.6, 0xd6d3d1);
      b.box(0, 0.45, 0.2, 9.2, 0.28, 8.0, 0xf5f5f4);
      const brick = 0xc2410c;
      const concrete = 0xf8fafc;
      // Bold mid-century modernist basilica nave (warm ochre-red brick + white concrete ribs)
      b.box(-0.7, 0.73, -0.5, 5.6, 2.85, 5.8, brick);
      // Rhythmic folded-plate triangular modernist roof gables along both sides!
      for (const gz of [-2.4, -0.5, 1.4]) {
        b.box(-0.7, 3.58, gz, 5.9, 0.62, 1.35, concrete);
        b.box(-0.7, 4.2, gz, 4.4, 0.58, 1.05, 0xe2e8f0);
        b.box(-0.7, 4.78, gz, 2.6, 0.48, 0.75, concrete);
      }
      // Dramatic front facade with tall glowing stained-glass lancet bays
      b.box(-0.7, 0.73, 2.55, 4.8, 3.55, 0.45, concrete);
      for (const wx of [-2.1, -1.15, -0.2, 0.75]) {
        b.box(wx, 1.45, 2.8, 0.58, 2.25, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.65 });
      }
      b.box(-0.7, 0.85, 2.82, 1.4, 1.15, 0.16, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Soaring detached geometric modernist campanile bell tower (right)
      b.box(3.35, 0.73, 0.6, 1.65, 7.6, 1.65, concrete);
      b.box(3.35, 1.6, 0.6, 1.75, 5.2, 1.05, brick);
      for (const ly of [2.2, 3.5, 4.8, 6.1]) {
        b.box(3.35, ly, 1.45, 1.05, 0.42, 0.16, 0x1e293b); // Louvered belfry slits
      }
      b.box(3.35, 8.33, 0.6, 1.9, 0.35, 1.9, 0x475569);
      b.box(3.35, 8.68, 0.6, 0.22, 1.45, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      b.box(3.35, 9.55, 0.6, 0.95, 0.22, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      // Tropical palms lining the Bujumbura plaza
      for (const px of [-4.2, 4.2]) {
        b.box(px, 0.45, 3.7, 0.26, 2.1, 0.26, 0x78350f);
        b.box(px, 2.5, 3.7, 1.35, 0.48, 1.35, 0x16a34a);
      }
      return true;
    }

    case 'bi14independencemonument': {
      // Lush emerald terraced Kiriri Hill base overlooking Bujumbura
      b.box(0, 0, 0, 10.8, 0.95, 9.8, 0x15803d);
      b.box(0, 0.95, -0.3, 9.2, 0.85, 8.2, 0x16a34a);
      // Ceremonial white stone steps & circular memorial esplanade
      b.box(0, 1.8, -0.4, 7.2, 0.42, 6.4, 0xe2e8f0);
      b.box(0, 1.2, 3.15, 3.6, 0.62, 1.85, 0xf1f5f9);
      b.box(0, 0.65, 4.1, 3.6, 0.55, 0.95, 0xd6d3d1);
      // Polished black granite mausoleum sarcophagus of Prince Louis Rwagasore
      b.box(0, 2.22, -0.5, 2.6, 0.95, 1.85, 0x1e293b);
      b.box(0, 3.17, -0.5, 1.9, 0.32, 1.35, 0xfacc15); // Gilded wreath & plaque
      // Iconic TRIPLE soaring white concrete modernist parabolic arches!
      const archWhite = 0xf8fafc;
      for (const az of [-2.2, -0.5, 1.2]) {
        b.box(-2.85, 2.22, az, 0.58, 3.4, 0.58, archWhite);
        b.box(2.85, 2.22, az, 0.58, 3.4, 0.58, archWhite);
        b.box(-2.2, 5.4, az, 1.25, 0.72, 0.58, archWhite);
        b.box(2.2, 5.4, az, 1.25, 0.72, 0.58, archWhite);
        b.box(0, 6.0, az, 3.65, 0.68, 0.62, archWhite);
      }
      // Connecting crest rib & glowing central unity star above the arches
      b.box(0, 6.68, -0.5, 0.65, 0.45, 4.2, 0xe2e8f0);
      b.box(0, 7.13, -0.5, 0.75, 0.75, 0.75, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.5 });
      // Burundian red-white-green ceremonial flagpole beside the esplanade
      b.box(3.85, 1.8, 2.2, 0.18, 4.2, 0.18, 0xcbd5e1);
      b.box(4.5, 5.2, 2.2, 1.15, 0.72, 0.12, 0x16a34a);
      b.box(4.5, 5.2, 2.24, 0.55, 0.72, 0.14, 0xdc2626);
      b.box(4.5, 5.42, 2.26, 0.32, 0.28, 0.16, 0xf8fafc);
      // Manicured Kiriri cypress & flower beds
      for (const [fx, fz] of [
        [-3.9, 2.1],
        [-3.9, -2.5],
        [3.9, -2.5],
      ]) {
        b.box(fx, 1.8, fz, 0.95, 1.45, 0.95, 0x14532d);
      }
      return true;
    }

    case 'bi14gitegamuseum': {
      // Red-earth highland garden & paved courtyard in Gitega
      b.box(0, 0, 0, 10.6, 0.48, 9.6, 0xb45309);
      b.box(0, 0.48, 0.2, 9.2, 0.28, 8.0, 0xe7d4b5);
      // 1955 Arched Highland Museum Gallery (back-left)
      const cream = 0xfef3c7;
      const tile = 0xb91c1c;
      b.box(-1.0, 0.76, -1.6, 7.4, 2.45, 3.4, cream);
      // Front rhythmic colonial-highland colonnade arches
      for (const ax of [-3.9, -2.45, -1.0, 0.45, 1.9]) {
        b.box(ax, 1.0, 0.14, 0.72, 1.55, 0.16, 0x44403c);
      }
      // Hipped terracotta clay-tile roof
      b.box(-1.0, 3.21, -1.6, 7.9, 0.52, 3.9, tile);
      b.box(-1.0, 3.73, -1.6, 6.4, 0.52, 2.8, 0x991b1b);
      b.box(-1.0, 4.25, -1.6, 4.6, 0.42, 1.6, 0x7f1d1d);
      // Circular thatched Royal Mwami Heritage Pavilion (front-right courtyard)
      b.box(2.75, 0.76, 2.1, 3.2, 0.36, 3.2, 0xa8a29e);
      for (const [px, pz] of [
        [1.6, 1.0],
        [3.9, 1.0],
        [1.6, 3.2],
        [3.9, 3.2],
      ]) {
        b.box(px, 1.12, pz, 0.28, 1.65, 0.28, 0x78350f);
      }
      b.box(2.75, 2.77, 2.1, 3.6, 0.55, 3.6, 0xd97706); // Golden conical thatch roof
      b.box(2.75, 3.32, 2.1, 2.5, 0.58, 2.5, 0xb45309);
      b.box(2.75, 3.9, 2.1, 1.25, 0.55, 1.25, 0x92400e);
      // Three sacred Karyenda / Ingoma royal ceremonial drums displayed under pavilion!
      for (const [dx, dz] of [
        [2.25, 2.1],
        [2.95, 1.7],
        [3.15, 2.45],
      ]) {
        b.box(dx, 1.12, dz, 0.55, 0.85, 0.55, 0x7c2d12);
        b.box(dx, 1.97, dz, 0.62, 0.16, 0.62, 0xfef3c7); // Tightened hide drumhead
      }
      // Highland eucalyptus & bougainvillea garden
      b.box(-3.8, 0.76, 2.5, 0.34, 2.15, 0.34, 0x78350f);
      b.box(-3.8, 2.8, 2.5, 1.75, 1.05, 1.65, 0x15803d);
      b.box(-3.3, 3.1, 3.1, 0.72, 0.55, 0.72, 0xec4899); // Bright bougainvillea bloom
      return true;
    }

    case 'bi14ruvubupark': {
      // Undulating golden East African savanna & winding Nile-headwater Ruvubu River!
      b.box(0, 0, 0, 11.0, 1.05, 9.6, 0xca8a04);
      // Winding sapphire-and-emerald Ruvubu River curving diagonally through the park
      b.box(-3.2, 0.95, 2.6, 4.4, 0.28, 2.6, 0x0284c7);
      b.box(-0.2, 0.95, 0.9, 3.8, 0.28, 2.7, 0x0369a1);
      b.box(2.8, 0.95, -1.2, 4.6, 0.28, 2.8, 0x0284c7);
      b.box(0.0, 1.23, 1.0, 3.0, 0.08, 2.0, 0x38bdf8, { opacity: 0.65 });
      // Rolling golden savanna hills & lush green papyrus riverbanks
      b.box(-3.2, 1.05, -2.4, 5.0, 1.75, 4.4, 0xa16207);
      b.box(-3.4, 2.8, -2.8, 3.4, 1.15, 3.0, 0x854d0e);
      b.box(3.4, 1.05, 2.6, 4.2, 1.35, 3.8, 0x65a30d);
      // Papyrus reed marsh tufts lining river bends
      for (const [rx, rz] of [
        [-1.8, 2.1],
        [1.1, 2.2],
        [1.4, -0.3],
        [4.1, -2.5],
      ]) {
        b.box(rx, 1.05, rz, 0.92, 1.05, 0.92, 0x15803d);
      }
      // Iconic flat-topped umbrella acacia trees on the savanna hills
      for (const [ax, ay, az] of [
        [-3.4, 3.95, -2.5],
        [3.6, 2.4, 2.5],
        [-4.2, 1.6, 0.2],
      ]) {
        b.box(ax, ay, az, 0.3, 1.75, 0.3, 0x78350f);
        b.box(ax, ay + 1.65, az, 2.65, 0.48, 2.15, 0x166534);
        b.box(ax, ay + 2.08, az, 1.8, 0.3, 1.5, 0x15803d);
      }
      // Timber wildlife safari overlook deck perched on the western bluff
      b.box(-1.6, 2.8, -1.2, 2.35, 0.38, 1.9, 0x92400e);
      b.box(-1.6, 3.85, -1.2, 2.5, 0.35, 2.05, 0xd97706); // Thatch shade roof
      for (const [px, pz] of [
        [-2.5, -1.9],
        [-0.7, -1.9],
        [-2.5, -0.5],
        [-0.7, -0.5],
      ]) {
        b.box(px, 1.8, pz, 0.2, 2.05, 0.2, 0x78350f);
      }
      // Voxel Cape buffalo grazing by the riverbank & hippo emerging in the water
      b.box(2.3, 1.4, 2.0, 1.2, 0.75, 0.68, 0x292524);
      b.box(1.62, 1.75, 2.0, 0.44, 0.44, 0.54, 0x1c1917);
      b.box(-0.6, 1.12, 1.1, 0.98, 0.48, 0.65, 0x6b7280); // Hippo back & snout
      return true;
    }

    case 'bi14lakerwihinda': {
      // Mirror-calm deep-teal northern Kirundo highland lake ("Lac aux Oiseaux")
      b.box(0, 0, 0, 11.0, 1.05, 9.8, 0x0f766e);
      b.box(0, 1.05, 0.2, 10.2, 0.16, 8.8, 0x14b8a6, { opacity: 0.74 });
      // Floating emerald papyrus & water-lily islets drifting across the lake
      b.box(-3.6, 1.05, 2.2, 2.5, 0.55, 2.0, 0x15803d);
      b.box(3.5, 1.05, -2.4, 2.6, 0.58, 2.2, 0x16a34a);
      b.box(3.8, 1.05, 1.8, 1.8, 0.45, 1.6, 0x4d7c0f);
      // Gentle green northern Kirundo shoreline ridge behind the lagoon
      b.box(0, 1.05, -4.1, 10.6, 1.15, 1.6, 0x166534);
      // Famous central tree-crowned "Bird Island" sanctuary!
      b.box(-0.3, 1.05, -0.5, 4.6, 0.95, 4.0, 0x166534);
      b.box(-0.3, 2.0, -0.5, 3.4, 0.82, 3.0, 0x15803d);
      // Lush nesting canopy trees atop Bird Island
      for (const [tx, tz, th] of [
        [-1.1, -0.9, 2.2],
        [0.6, -0.7, 2.55],
        [-0.2, 0.4, 1.95],
      ]) {
        b.box(tx, 2.6, tz, 0.36, th, 0.36, 0x78350f);
        b.box(tx, 2.6 + th, tz, 2.05, 1.1, 1.95, 0x16a34a);
        b.box(tx, 3.6 + th, tz, 1.35, 0.58, 1.25, 0x22c55e);
      }
      // Flocks of snowy white herons, egrets & ibises perched across the island & gliding above!
      for (const [bx, by, bz] of [
        [-1.3, 5.9, -0.8],
        [0.7, 6.4, -0.6],
        [0.1, 5.6, 0.5],
        [-0.6, 6.9, -1.1],
        [1.5, 7.1, 0.2],
      ]) {
        b.box(bx, by, bz, 0.38, 0.35, 0.48, 0xf8fafc);
        b.box(bx + 0.16, by + 0.22, bz, 0.18, 0.25, 0.18, 0xf59e0b); // Golden beak
      }
      // Traditional silent carved wooden dugout pirogue gliding across calm water
      b.box(1.9, 1.15, 2.95, 3.2, 0.4, 0.74, 0x78350f);
      b.box(2.6, 1.55, 2.95, 0.38, 0.68, 0.38, 0x0284c7); // Local guide paddler
      b.box(2.4, 1.3, 3.45, 0.14, 0.95, 0.14, 0xd97706); // Wooden paddle
      // Pink water lilies blooming near the shore
      for (const [lx, lz] of [
        [-2.8, 3.3],
        [-1.9, 3.6],
      ]) {
        b.box(lx, 1.2, lz, 0.58, 0.1, 0.58, 0x22c55e);
        b.box(lx, 1.3, lz, 0.24, 0.16, 0.24, 0xf472b6);
      }
      return true;
    }

    case 'bi14nyakazufault': {
      // Deep Kumoso valley basin below the sheer tectonic fault chasm
      b.box(0, 0, 0, 11.0, 0.65, 9.6, 0x15803d);
      b.box(0, 0.65, 2.4, 4.2, 0.18, 4.6, 0x0ea5e9, { opacity: 0.78 }); // Valley rift stream
      // Dramatic TWIN sheer rust-red sandstone & ochre cliff walls split by the fault gorge!
      const redRock = 0xb45309;
      const rustDark = 0x9a3412;
      const moss = 0x166534;
      // Left towering cliff massif
      b.box(-3.4, 0.65, -0.6, 4.0, 3.2, 6.8, rustDark);
      b.box(-3.6, 3.85, -0.9, 3.6, 2.35, 5.8, redRock);
      b.box(-3.6, 6.2, -0.9, 3.7, 0.55, 5.9, moss); // Lush emerald plateau cap
      // Right towering cliff massif
      b.box(3.4, 0.65, -0.6, 4.0, 3.2, 6.8, rustDark);
      b.box(3.6, 3.85, -0.9, 3.6, 2.25, 5.8, redRock);
      b.box(3.6, 6.1, -0.9, 3.7, 0.55, 5.9, moss);
      // Connecting back saddle ridge & cascading seasonal rift waterfall pouring down the cleft!
      b.box(0, 0.65, -3.5, 3.4, 4.2, 2.2, 0x7c2d12);
      b.box(0, 0.8, -2.35, 1.05, 4.1, 0.35, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      b.box(0, 0.72, -1.8, 1.85, 0.35, 1.2, 0xe0f2fe, { opacity: 0.85 }); // Waterfall mist spray
      // Historic late-19th-century stone lookout parapet & wall atop right cliff rim
      b.box(2.75, 6.65, 1.2, 1.75, 0.95, 1.75, 0xd6d3d1);
      b.box(2.75, 7.6, 1.2, 1.95, 0.28, 1.95, 0xa8a29e);
      // Highland trees framing both cliff rims
      for (const [tx, ty, tz] of [
        [-4.2, 6.75, -1.5],
        [-2.7, 6.75, 1.2],
        [4.4, 6.65, -2.0],
      ]) {
        b.box(tx, ty, tz, 0.28, 1.25, 0.28, 0x78350f);
        b.box(tx, ty + 1.15, tz, 1.4, 0.78, 1.4, 0x16a34a);
      }
      return true;
    }

    case 'bi14tezatea': {
      // Sculpted rolling Congo-Nile crest hills carpeted in vivid chartreuse & emerald tea terraces!
      b.box(0, 0, 0, 11.0, 0.72, 9.6, 0x15803d);
      // Layered undulating contoured tea terraces stepping up toward the back-left ridge
      const teaBright = 0x84cc16;
      const teaMid = 0x65a30d;
      const teaDeep = 0x16a34a;
      b.box(-1.8, 0.72, 1.8, 7.2, 0.78, 4.8, teaMid);
      b.box(-2.2, 1.5, 0.4, 6.6, 0.82, 4.6, teaBright);
      b.box(-2.5, 2.32, -1.0, 5.8, 0.88, 4.2, teaDeep);
      b.box(-2.8, 3.2, -2.1, 4.4, 0.95, 3.2, teaBright);
      b.box(-3.0, 4.15, -2.6, 2.8, 0.78, 2.2, teaMid);
      // Sweeping right ridge & winding red-earth tea-harvester path
      b.box(3.2, 0.72, -1.2, 4.4, 1.65, 5.4, teaDeep);
      b.box(3.4, 2.37, -1.8, 3.6, 0.85, 3.8, teaBright);
      for (let i = 0; i < 6; i++) {
        b.box(-0.6 + i * 0.65, 0.8 + i * 0.28, 3.5 - i * 0.75, 0.72, 0.18, 0.85, 0xb45309);
      }
      // Classic Teza Highland Tea Drying Factory perched on eastern plateau
      b.box(2.9, 3.22, -1.9, 2.85, 1.45, 2.2, 0xf8fafc);
      b.box(2.9, 4.67, -1.9, 3.15, 0.42, 2.5, 0x0f766e); // Corrugated teal-green roof
      b.box(2.9, 5.09, -1.9, 2.1, 0.35, 1.6, 0x115e59);
      b.box(4.0, 4.67, -2.5, 0.38, 1.65, 0.38, 0x64748b); // Factory steam flue
      // Slender highland silver-oak shade trees & drifting cool mountain mist
      for (const [sx, sy, sz] of [
        [-3.9, 2.32, 1.4],
        [-1.0, 3.2, -1.8],
        [2.6, 0.72, 2.9],
      ]) {
        b.box(sx, sy, sz, 0.24, 1.75, 0.24, 0x78350f);
        b.box(sx, sy + 1.65, sz, 1.25, 0.85, 1.25, 0x14532d);
      }
      b.box(-2.4, 5.6, -2.6, 2.8, 0.55, 1.35, 0xf8fafc, { opacity: 0.72 });
      b.box(3.8, 6.45, -2.5, 1.35, 0.48, 0.95, 0xf1f5f9, { opacity: 0.72 });
      return true;
    }

    // ==========================================
    // 🇰🇲 COMOROS (+8)
    // ==========================================
    case 'km14moronimedina': {
      // Shaded volcanic-stone cobbled medina alleyway in historic Badjanani
      b.box(0, 0, 0, 10.6, 0.48, 9.6, 0x57534e);
      b.box(0, 0.48, 0, 3.4, 0.14, 9.2, 0xa8a29e); // Central stepped stone lane
      const whitewash = 0xf5efe6;
      const coralWarm = 0xe7d4b5;
      // Left & right two-story Swahili-Arab coral-stone medina houses
      b.box(-3.4, 0.48, -0.5, 3.6, 3.85, 7.6, whitewash);
      b.box(-3.4, 4.33, -0.5, 3.8, 0.42, 7.8, coralWarm);
      b.box(3.4, 0.48, -0.5, 3.6, 3.65, 7.6, coralWarm);
      b.box(3.4, 4.13, -0.5, 3.8, 0.42, 7.8, whitewash);
      // Iconic whitewashed Swahili pointed-arch gateway bridging the narrow alley!
      b.box(0, 3.1, 0.4, 3.5, 1.45, 2.4, whitewash);
      b.box(0, 4.55, 0.4, 3.65, 0.42, 2.55, 0xd6d3d1);
      // Carved dark-teak studded Zanzibari doorway on left house facade
      b.box(-1.56, 0.62, 1.85, 0.22, 2.15, 1.35, 0x451a03);
      b.box(-1.46, 2.55, 1.85, 0.24, 0.42, 1.55, 0x78350f); // Carved lintel
      for (const sy of [1.1, 1.7, 2.2]) {
        b.box(-1.44, sy, 1.55, 0.1, 0.14, 0.14, 0xfacc15); // Brass studs
        b.box(-1.44, sy, 2.15, 0.1, 0.14, 0.14, 0xfacc15);
      }
      // Overhanging carved wooden balconies & glowing warm mashrabiya windows
      b.box(1.55, 2.65, -1.8, 0.72, 1.15, 2.35, 0x78350f);
      b.box(-1.55, 2.85, -2.0, 0.65, 1.05, 2.1, 0x78350f);
      b.box(0, 3.6, 1.65, 0.75, 0.72, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Fragrant spice-bazaar stalls (cloves, vanilla, saffron, colorful shiwani fabrics)
      b.box(2.1, 0.48, 2.5, 1.55, 0.95, 1.9, 0x92400e);
      b.box(2.05, 1.43, 2.1, 0.58, 0.35, 0.58, 0xf59e0b); // Turmeric & ylang-ylang basket
      b.box(2.05, 1.43, 2.85, 0.58, 0.35, 0.58, 0xb91c1c); // Cloves & spice mound
      b.box(2.1, 2.25, 2.5, 1.85, 0.18, 2.2, 0x0284c7); // Striped shade awning
      return true;
    }

    case 'km14iconicliffs': {
      // Rolling cobalt Indian Ocean surf (front-right) & dark lava shelf
      b.box(0, 0, 1.2, 11.0, 0.62, 7.6, 0x0369a1);
      b.box(1.8, 0.62, 2.4, 7.2, 0.16, 2.2, 0xe0f2fe, { opacity: 0.82 }); // Ocean surf foam
      // Dramatic towering golden-ochre & black volcanic tuff crater cliff of Iconi!
      b.box(-2.9, 0.62, -1.4, 5.2, 2.6, 5.6, 0x292524); // Black basalt sea base
      b.box(-3.1, 3.22, -1.6, 4.6, 2.2, 4.8, 0xb45309); // Golden volcanic tuff strata
      b.box(-3.3, 5.42, -1.8, 3.4, 1.35, 3.8, 0x92400e);
      b.box(-3.3, 6.77, -1.8, 3.5, 0.48, 3.9, 0x15803d); // Lush green crater rim cap
      // Historic coral-stone Kaviridjeo cliff-top rampart ruins
      b.box(-2.4, 7.25, -0.6, 1.65, 0.95, 1.45, 0xd6d3d1);
      b.box(-2.4, 8.2, -0.2, 0.45, 0.45, 0.45, 0xe7e5e4);
      // Sultan of Bambao's waterfront coral-stone ruins & whitewashed Iconi coastal mosque (right)
      b.box(2.4, 0.62, -1.5, 4.6, 0.85, 4.6, 0xa8a29e);
      b.box(2.1, 1.47, -1.7, 3.2, 2.1, 2.6, 0xf8fafc);
      b.box(2.1, 3.57, -1.7, 3.4, 0.34, 2.8, 0xe2e8f0);
      b.box(2.1, 3.91, -1.7, 1.45, 0.72, 1.45, 0x0f766e); // Teal mosque dome
      b.box(3.55, 1.47, -0.6, 0.85, 3.35, 0.85, 0xf8fafc); // Coastal minaret
      b.box(3.55, 4.82, -0.6, 0.65, 0.55, 0.65, 0x14b8a6);
      // Swaying shoreline coconut palms
      for (const [px, pz] of [
        [0.4, -0.3],
        [4.1, -2.5],
      ]) {
        b.box(px, 1.47, pz, 0.24, 2.15, 0.24, 0x78350f);
        b.box(px, 3.55, pz, 1.4, 0.48, 1.4, 0x16a34a);
      }
      return true;
    }

    case 'km14mitsamiouli': {
      // Luminous aquamarine reef lagoon (center) & outer deep-blue Indian Ocean break (back)
      b.box(0, 0, -2.8, 11.2, 1.05, 3.8, 0x0369a1);
      b.box(0, 1.05, -1.4, 10.6, 0.18, 0.78, 0xf0f9ff, { opacity: 0.88 }); // Outer coral barrier reef foam
      b.box(0, 0, 1.6, 11.2, 1.08, 6.2, 0x06b6d4);
      b.box(0, 1.08, 1.4, 10.4, 0.16, 5.2, 0x22d3ee, { opacity: 0.75 });
      // Powdery ivory coral-sand peninsula curving smoothly into Mitsamiouli Bay!
      const sand = 0xfef9c3;
      b.box(-2.8, 1.08, 2.6, 5.6, 0.75, 3.6, sand);
      b.box(-0.5, 1.08, 1.6, 3.6, 0.62, 2.5, 0xfef3c7);
      b.box(-3.8, 1.83, 2.9, 3.6, 1.15, 2.9, 0x15803d); // Tropical palm hillside backing beach
      b.box(-4.1, 2.98, 3.2, 2.4, 0.85, 2.0, 0x16a34a);
      // Seaside whitewashed thatch beach pavilion on the peninsula
      b.box(-1.8, 1.83, 2.7, 1.75, 1.05, 1.55, 0xf8fafc);
      b.box(-1.8, 2.88, 2.7, 2.1, 0.45, 1.9, 0xd97706);
      // Leaning coconut palms along the coral peninsula
      for (const [px, pz] of [
        [-4.2, 1.8],
        [-2.7, 3.5],
        [-0.7, 2.4],
      ]) {
        b.box(px, 1.7, pz, 0.26, 2.45, 0.26, 0x78350f);
        b.box(px + 0.25, 4.1, pz - 0.1, 1.55, 0.52, 1.55, 0x16a34a);
      }
      // Two authentic Comorian carved outrigger fishing pirogues (galawa) under billowing white sails!
      for (const [gx, gz, hull] of [
        [2.4, 1.5, 0xdc2626],
        [0.4, -0.1, 0x2563eb],
      ]) {
        b.box(gx, 1.18, gz, 2.75, 0.4, 0.58, hull); // Carved hull
        b.box(gx, 1.22, gz + 0.78, 1.95, 0.18, 0.24, 0x78350f); // Outrigger float
        b.box(gx, 1.35, gz + 0.36, 0.16, 0.12, 0.88, 0x92400e); // Crossbeam
        b.box(gx, 1.58, gz, 0.14, 2.55, 0.14, 0x78350f); // Mast
        b.box(gx - 0.45, 2.5, gz, 1.4, 1.6, 0.12, 0xf8fafc); // Crisp white lateen sail
      }
      return true;
    }

    case 'km14domoni': {
      // Breezy terraced hillside of historic eastern Anjouan (Domoni)
      b.box(0, 0, 0, 10.6, 0.52, 9.6, 0x15803d);
      b.box(0, 0.52, 0.4, 9.2, 0.45, 7.6, 0xd6d3d1); // Coral-stone sultanate plaza
      const coral = 0xf5efe6;
      const coralAged = 0xd6cfc2;
      // 15th-century Shirazi Royal Domed Mausoleum (left) with fluted dome & stepped corner pinnacles
      b.box(-2.4, 0.97, -0.4, 3.4, 2.55, 3.4, coralAged);
      b.box(-2.4, 3.52, -0.4, 3.6, 0.35, 3.6, coral);
      // Four corner Shirazi stepped pinnacles
      for (const [px, pz] of [
        [-3.85, -1.85],
        [-0.95, -1.85],
        [-3.85, 1.05],
        [-0.95, 1.05],
      ]) {
        b.box(px, 3.87, pz, 0.48, 0.95, 0.48, coral);
      }
      // Fluted Shirazi dome
      b.box(-2.4, 3.87, -0.4, 2.45, 0.95, 2.45, coral);
      b.box(-2.4, 4.82, -0.4, 1.65, 0.85, 1.65, 0xf8fafc);
      b.box(-2.4, 5.67, -0.4, 0.72, 0.65, 0.72, 0xd97706);
      b.box(-2.4, 1.25, 1.35, 0.92, 1.45, 0.16, 0x451a03); // Carved clove-wood door
      // Historic multi-arched whitewashed Friday Mosque of Domoni (right)
      b.box(2.2, 0.97, -0.6, 4.2, 2.45, 3.8, coral);
      b.box(2.2, 3.42, -0.6, 4.45, 0.32, 4.05, coralAged);
      for (const ax of [0.85, 2.2, 3.55]) {
        b.box(ax, 1.25, 1.34, 0.72, 1.45, 0.16, 0x1c1917);
      }
      // Slender stepped Swahili minaret tower
      b.box(3.75, 3.74, -1.8, 1.15, 2.45, 1.15, coral);
      b.box(3.75, 6.19, -1.8, 0.82, 0.65, 0.82, 0x0f766e);
      // Fragrant clove-tree terraced ridge rising behind Domoni
      b.box(0, 0.97, -3.6, 9.6, 1.65, 2.0, 0x166534);
      for (const tx of [-3.4, 0.0, 3.2]) {
        b.box(tx, 2.62, -3.6, 0.3, 1.25, 0.3, 0x78350f);
        b.box(tx, 3.75, -3.6, 1.55, 1.05, 1.45, 0x16a34a);
      }
      return true;
    }

    case 'km14dzialandze': {
      // Dramatic 900 m highland volcanic crater bowl of Anjouan beneath Mount Ntringui!
      b.box(0, 0, 0, 11.0, 0.95, 9.8, 0x14532d);
      // Mirror-calm jade-emerald crater lake nestled deep in the basin
      b.box(0, 0.95, 0.4, 6.4, 0.38, 5.4, 0x059669);
      b.box(0, 1.33, 0.5, 5.4, 0.14, 4.4, 0x10b981, { opacity: 0.78 });
      // Steep amphitheater cloud-forest crater walls encircling the lake (back, left, right)
      b.box(0, 0.95, -3.4, 10.6, 3.2, 2.8, 0x15803d);
      b.box(-0.6, 4.15, -3.7, 7.6, 2.25, 2.1, 0x166534); // Mount Ntringui misty summit ridge
      b.box(-1.0, 6.4, -3.8, 4.4, 1.45, 1.55, 0x15803d);
      b.box(-4.2, 0.95, 0.2, 2.5, 2.45, 7.0, 0x166534);
      b.box(-4.5, 3.4, -0.4, 1.9, 1.45, 5.4, 0x15803d);
      b.box(4.2, 0.95, 0.2, 2.5, 2.25, 7.0, 0x166534);
      b.box(4.5, 3.2, -0.4, 1.85, 1.3, 5.2, 0x16a34a);
      // Low mossy front crater lip opening the view onto the emerald water
      b.box(0, 0.95, 3.9, 8.6, 0.72, 1.65, 0x4d7c0f);
      // Giant cloud-forest tree ferns & fragrant golden ylang-ylang trees around the rim
      for (const [fx, fy, fz] of [
        [-3.6, 3.4, 1.8],
        [3.6, 3.2, 1.5],
        [-2.8, 4.2, -2.5],
        [2.6, 4.1, -2.4],
      ]) {
        b.box(fx, fy, fz, 0.28, 1.35, 0.28, 0x78350f);
        b.box(fx, fy + 1.25, fz, 1.65, 0.65, 1.65, 0x22c55e);
        b.box(fx, fy + 1.75, fz, 0.65, 0.28, 0.65, 0xfacc15); // Golden ylang-ylang blossoms
      }
      // Drifting highland mist clouds caressing Mount Ntringui peak
      b.box(-1.4, 7.55, -3.4, 3.4, 0.58, 1.45, 0xf8fafc, { opacity: 0.76 });
      b.box(2.2, 6.2, -3.2, 2.4, 0.5, 1.25, 0xf1f5f9, { opacity: 0.72 });
      return true;
    }

    case 'km14tratringa': {
      // Glowing turquoise forest plunge pool (foreground) & mossy basalt gorge walls
      b.box(0, 0, 1.8, 10.8, 0.68, 6.2, 0x0284c7);
      b.box(0, 0.68, 2.0, 7.8, 0.16, 4.8, 0x22d3ee, { opacity: 0.78 });
      // Sheer dark volcanic basalt waterfall cliff (back) & flanking rainforest gorge walls
      b.box(0, 0.68, -2.4, 10.6, 5.4, 3.2, 0x292524);
      b.box(0, 6.08, -2.6, 10.4, 0.72, 3.0, 0x15803d); // Lush jungle crest above falls
      b.box(-4.2, 0.68, 0.6, 2.4, 3.6, 4.4, 0x44403c);
      b.box(-4.3, 4.28, 0.4, 2.5, 0.65, 4.2, 0x166534);
      b.box(4.2, 0.68, 0.6, 2.4, 3.4, 4.4, 0x44403c);
      b.box(4.3, 4.08, 0.4, 2.5, 0.65, 4.2, 0x166534);
      // Iconic tall silver-and-cyan ribbon cascade plunging down the basalt cliff!
      b.box(0, 6.2, -1.6, 1.9, 0.35, 1.45, 0x38bdf8);
      b.box(0, 0.85, -0.78, 1.75, 5.45, 0.42, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      b.box(0, 1.0, -0.62, 0.95, 5.2, 0.24, 0xf0f9ff, { opacity: 0.9 });
      // Foaming splash plume & mossy river boulders in the turquoise pool
      b.box(0, 0.75, -0.2, 2.8, 0.65, 1.35, 0xf8fafc, { opacity: 0.86 });
      b.box(-2.4, 0.68, 1.4, 1.35, 0.85, 1.25, 0x57534e);
      b.box(2.5, 0.68, 1.1, 1.25, 0.78, 1.15, 0x57534e);
      // Rustic arched bamboo footbridge crossing the turquoise outflow (front)
      b.box(0, 1.1, 3.4, 6.2, 0.28, 0.95, 0xb45309);
      b.box(0, 1.65, 3.85, 6.2, 0.16, 0.14, 0xd97706);
      b.box(0, 1.65, 2.95, 6.2, 0.16, 0.14, 0xd97706);
      // Golden ylang-ylang & giant fern canopies crowning the gorge rim
      for (const [tx, tz] of [
        [-3.2, -2.5],
        [3.1, -2.5],
        [-4.2, 1.2],
        [4.2, 1.0],
      ]) {
        const ty = tz < 0 ? 6.8 : 4.75;
        b.box(tx, ty, tz, 0.3, 1.25, 0.3, 0x78350f);
        b.box(tx, ty + 1.15, tz, 1.75, 0.85, 1.65, 0x16a34a);
        b.box(tx, ty + 1.85, tz, 0.72, 0.28, 0.72, 0xfacc15);
      }
      return true;
    }

    case 'km14fomboni': {
      // Tranquil teal bay of Fomboni (front) & coral-stone waterfront seawall
      b.box(0, 0, 2.8, 10.8, 0.55, 4.0, 0x0d9488);
      b.box(0, 0.55, 2.5, 10.2, 0.14, 2.8, 0x2dd4bf, { opacity: 0.72 });
      b.box(0, 0, -1.6, 10.8, 1.05, 5.4, 0xd6d3d1); // Coral-stone seawall & promenade
      b.box(0, 1.05, 0.95, 10.6, 0.38, 0.32, 0xe7e5e4); // Seawall parapet
      // Lush emerald Mohéli hills rising directly behind Fomboni town
      b.box(0, 1.05, -3.5, 10.6, 2.25, 1.8, 0x15803d);
      b.box(-2.4, 3.3, -3.7, 4.6, 1.45, 1.4, 0x16a34a);
      // Queen Djoumbé Fatima Royal Heritage Pavilion (whitewashed & ochre Swahili-Creole verandas)
      const cream = 0xfef3c7;
      const white = 0xf8fafc;
      const roofRed = 0xc2410c;
      b.box(-0.9, 1.05, -1.0, 5.4, 2.55, 2.8, white);
      b.box(-0.9, 1.05, 0.45, 5.4, 0.35, 0.72, cream); // Arched front gallery floor
      for (const px of [-3.2, -2.05, -0.9, 0.25, 1.4]) {
        b.box(px, 1.4, 0.72, 0.28, 1.95, 0.28, cream);
      }
      b.box(-0.9, 3.6, -0.8, 5.9, 0.48, 3.4, roofRed); // Terracotta hipped roof
      b.box(-0.9, 4.08, -0.8, 4.4, 0.48, 2.3, 0x9a3412);
      // Charming harbor clock pavilion & belvedere (right)
      b.box(3.3, 1.05, -0.9, 2.0, 3.25, 2.0, cream);
      b.box(3.3, 4.3, -0.9, 2.25, 0.42, 2.25, roofRed);
      b.box(3.3, 4.72, -0.9, 1.25, 0.55, 1.25, 0x9a3412);
      b.box(3.3, 3.15, 0.14, 0.72, 0.72, 0.14, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.65 });
      // Moored wooden Comorian dhow resting gently in Fomboni harbor
      b.box(1.5, 0.62, 3.0, 2.7, 0.48, 0.92, 0x78350f);
      b.box(1.7, 1.1, 3.0, 0.14, 2.2, 0.14, 0x92400e);
      b.box(1.25, 1.85, 3.0, 1.25, 1.35, 0.12, 0xf8fafc);
      return true;
    }

    case 'km14itsamiabeach': {
      // Starlit/sunset turquoise turtle-nesting cove of Itsamia (Mohéli)
      b.box(0, 0, 1.6, 11.0, 1.0, 6.4, 0x0284c7);
      b.box(0, 1.0, 1.9, 10.2, 0.16, 4.4, 0x22d3ee, { opacity: 0.75 });
      // Golden crescent turtle-nesting sand beach (back-center to right)
      b.box(0.8, 1.0, -1.6, 8.6, 0.82, 4.8, 0xfde68a);
      b.box(1.4, 1.82, -2.9, 7.2, 1.15, 2.6, 0x15803d); // Coastal vegetation ridge
      // Dramatic sculpted BLACK VOLCANIC BASALT SEA ARCH jutting into the waves (left)!
      b.box(-4.1, 1.0, -1.2, 2.6, 3.45, 3.8, 0x1c1917);
      b.box(-4.1, 1.0, 2.7, 1.95, 2.8, 1.85, 0x292524); // Outer sea pillar of arch
      b.box(-4.1, 3.25, 1.1, 2.05, 1.25, 2.9, 0x292524); // Natural basalt arch span!
      b.box(-4.1, 4.5, -0.3, 2.2, 0.45, 3.4, 0x166534); // Green tuft on arch crest
      // Community-conserved timber eco-watchtower on the eastern dune
      for (const [px, pz] of [
        [2.7, -1.7],
        [4.1, -1.7],
        [2.7, -0.3],
        [4.1, -0.3],
      ]) {
        b.box(px, 1.82, pz, 0.24, 2.25, 0.24, 0x78350f);
      }
      b.box(3.4, 4.07, -1.0, 1.95, 0.35, 1.95, 0x92400e);
      b.box(3.4, 5.15, -1.0, 2.15, 0.48, 2.15, 0xd97706); // Thatched watchtower roof
      b.box(3.4, 4.47, -1.0, 0.45, 0.45, 0.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 }); // Eco lantern
      // Three charming voxel GREEN SEA TURTLES gliding onto golden nesting sand!
      for (const [tx, ty, tz] of [
        [-0.4, 1.82, -0.2],
        [1.1, 1.82, 0.2],
        [0.4, 1.12, 2.3],
      ]) {
        b.box(tx, ty, tz, 0.85, 0.28, 0.65, 0x15803d); // Carapace
        b.box(tx + 0.48, ty + 0.04, tz, 0.28, 0.2, 0.24, 0x4ade80); // Head
        b.box(tx + 0.1, ty, tz + 0.42, 0.35, 0.12, 0.28, 0x22c55e); // Flipper
        b.box(tx + 0.1, ty, tz - 0.42, 0.35, 0.12, 0.28, 0x22c55e);
      }
      // Coastal palms behind the nesting beach
      for (const px of [-0.6, 1.5]) {
        b.box(px, 2.97, -3.1, 0.24, 2.1, 0.24, 0x78350f);
        b.box(px, 5.0, -3.1, 1.45, 0.48, 1.45, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇵🇸 PALESTINE (+8)
    // ==========================================
    case 'ps14tellsultan': {
      // Sunlit Jordan Valley desert earth & multi-layered Neolithic archaeological tell!
      b.box(0, 0, 0, 10.8, 0.65, 9.6, 0xd6b88d);
      // Stepped multi-millennium earthen tell strata (showing 20+ settlement layers)
      b.box(-0.6, 0.65, -0.5, 8.2, 0.95, 7.2, 0xc29b61);
      b.box(-0.8, 1.6, -0.7, 6.6, 0.95, 5.6, 0xb08952);
      // Excavated ancient mudbrick & stone perimeter wall trenches
      b.box(-3.2, 2.55, 0.8, 2.2, 0.72, 2.6, 0xa8a29e);
      b.box(1.9, 2.55, -2.1, 2.6, 0.82, 2.0, 0x9c7a4c);
      // Iconic 8000 BCE circular dry-stone NEOLITHIC TOWER OF JERICHO (centerpiece)!
      const stone = 0xa8a29e;
      const stoneLight = 0xd6d3d1;
      b.box(-0.6, 2.55, -0.6, 3.2, 2.65, 3.2, stone);
      b.box(-0.6, 2.55, -0.6, 3.65, 2.5, 2.1, stoneLight);
      b.box(-0.6, 2.55, -0.6, 2.1, 2.5, 3.65, stoneLight);
      b.box(-0.6, 5.2, -0.6, 2.85, 0.65, 2.85, 0x78716c); // Ancient weathered top rim
      b.box(-0.6, 5.4, -0.6, 1.35, 0.5, 1.35, 0x292524); // Famous internal 22-step staircase shaft!
      b.box(-0.6, 2.8, 1.25, 0.68, 1.05, 0.22, 0x1c1917); // Ancient basal entrance doorway
      // Life-giving freshwater spring of Ein es-Sultan & lush Jericho date palm oasis (front-right)
      b.box(3.3, 0.65, 2.6, 3.4, 0.24, 3.2, 0x06b6d4);
      b.box(3.3, 0.89, 2.6, 2.6, 0.1, 2.4, 0x38bdf8, { opacity: 0.78 });
      for (const [px, pz] of [
        [4.1, 0.6],
        [2.6, 3.8],
        [4.3, 3.4],
      ]) {
        b.box(px, 0.65, pz, 0.28, 2.55, 0.28, 0x78350f);
        b.box(px, 3.15, pz, 1.55, 0.55, 1.55, 0x15803d);
      }
      return true;
    }

    case 'ps14nablusclock': {
      // Historic Bab al-Saha limestone plaza in Nablus Old City
      b.box(0, 0, 0, 10.6, 0.45, 9.6, 0xe7d4b5);
      b.box(0, 0.45, 0, 9.0, 0.28, 8.0, 0xf5efe6);
      const honey = 0xfde68a;
      const limestone = 0xe7d4b5;
      const stoneWarm = 0xd4b483;
      // Surrounding historic vaulted stone souk & Mamluk khan arcades (back & left/right wings)
      b.box(-3.5, 0.73, -1.6, 2.8, 2.65, 5.2, limestone);
      b.box(3.5, 0.73, -1.6, 2.8, 2.65, 5.2, limestone);
      for (const sz of [-3.0, -1.6, -0.2]) {
        b.box(-2.06, 1.0, sz, 0.16, 1.35, 0.82, 0x44403c);
        b.box(2.06, 1.0, sz, 0.16, 1.35, 0.82, 0x44403c);
      }
      // Small vaulted stone souk domes atop the flanking khans
      b.box(-3.5, 3.38, -2.5, 1.55, 0.72, 1.55, 0xf5efe6);
      b.box(3.5, 3.38, -2.5, 1.55, 0.72, 1.55, 0xf5efe6);
      // Iconic FIVE-TIERED 1906 Ottoman Al-Manara Limestone Clock Tower (center)!
      b.box(0, 0.73, 0.3, 2.55, 1.95, 2.55, stoneWarm); // Tier 1 stone base
      b.box(0, 1.0, 1.6, 0.92, 1.35, 0.16, 0x78350f); // Arched wooden door
      b.box(0, 2.68, 0.3, 2.72, 0.26, 2.72, honey);
      b.box(0, 2.94, 0.3, 2.15, 1.85, 2.15, limestone); // Tier 2
      b.box(0, 4.79, 0.3, 2.65, 0.34, 2.65, honey); // Ornate cantilevered stone balcony!
      b.box(0, 5.13, 0.3, 1.88, 1.95, 1.88, honey); // Tier 3 Clock Chamber
      // Four luminous Ottoman circular clock dials!
      b.box(0, 6.1, 1.28, 0.92, 0.92, 0.16, 0xfef9c3, { emissive: 0xfacc15, emissiveIntensity: 0.75 });
      b.box(0, 6.1, -0.68, 0.92, 0.92, 0.16, 0xfef9c3, { emissive: 0xfacc15, emissiveIntensity: 0.75 });
      b.box(0.98, 6.1, 0.3, 0.16, 0.92, 0.92, 0xfef9c3, { emissive: 0xfacc15, emissiveIntensity: 0.75 });
      b.box(-0.98, 6.1, 0.3, 0.16, 0.92, 0.92, 0xfef9c3, { emissive: 0xfacc15, emissiveIntensity: 0.75 });
      // Tier 4 & 5 arched belfry lantern & domed copper finial spire
      b.box(0, 7.08, 0.3, 2.08, 0.28, 2.08, stoneWarm);
      b.box(0, 7.36, 0.3, 1.35, 1.05, 1.35, limestone);
      b.box(0, 8.41, 0.3, 1.15, 0.68, 1.15, 0x0f766e);
      b.box(0, 9.09, 0.3, 0.2, 0.82, 0.2, 0xfacc15);
      return true;
    }

    case 'ps14ramallahmanara': {
      // Iconic circular pale Jerusalem-stone civic roundabout of Ramallah Al-Manara!
      b.box(0, 0, 0, 10.6, 0.62, 9.6, 0x64748b); // Surrounding city avenue
      b.box(0, 0.62, 0, 8.0, 0.55, 8.0, 0xf5efe6); // Pale stone circular plaza
      b.box(0, 0.62, 0, 8.6, 0.45, 5.6, 0xf5efe6);
      b.box(0, 0.62, 0, 5.6, 0.45, 8.6, 0xf5efe6);
      // Sparkling circular turquoise fountain basin
      b.box(0, 1.17, 0, 5.6, 0.42, 5.6, 0x0284c7);
      b.box(0, 1.59, 0, 5.0, 0.14, 5.0, 0x38bdf8, { opacity: 0.8 });
      // Stepped white limestone central pedestal & tiered Al-Manara obelisk column
      const whiteStone = 0xfaf7f0;
      const warmStone = 0xe7d4b5;
      b.box(0, 1.17, 0, 3.0, 1.35, 3.0, warmStone);
      b.box(0, 2.52, 0, 2.25, 1.15, 2.25, whiteStone);
      b.box(0, 3.67, 0, 1.35, 3.25, 1.35, whiteStone);
      b.box(0, 6.92, 0, 1.55, 0.4, 1.55, warmStone);
      b.box(0, 7.32, 0, 0.9, 0.9, 0.9, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.8 }); // Beacon lantern ("Al-Manara")
      // FIVE sculpted pale-stone guardian LIONS encircling the column (symbolizing 5 founding families)!
      for (const [lx, lz] of [
        [0, 2.05],
        [1.95, 0.65],
        [-1.95, 0.65],
        [1.25, -1.7],
        [-1.25, -1.7],
      ]) {
        b.box(lx, 1.59, lz, 0.78, 0.68, 0.98, whiteStone); // Lion body
        b.box(lx, 2.27, lz, 0.6, 0.6, 0.6, warmStone); // Sculpted lion mane & head
      }
      // Pale Jerusalem-stone cultural quarter terrace backdrop & Mediterranean cypresses
      b.box(0, 0.62, -4.3, 9.2, 1.45, 1.2, warmStone);
      for (const [fx, fz] of [
        [3.7, 3.4],
        [-3.7, 3.4],
        [3.7, -3.3],
        [-3.7, -3.3],
      ]) {
        b.box(fx, 0.62, fz, 1.15, 0.58, 1.15, warmStone);
        b.box(fx, 1.2, fz, 0.72, 2.45, 0.72, 0x166534);
        b.box(fx, 3.65, fz, 0.45, 0.78, 0.45, 0x15803d);
      }
      return true;
    }

    case 'ps14solomonspools': {
      // Fragrant Aleppo-pine valley floor descending southwest of Bethlehem
      b.box(0, 0, 0, 11.2, 0.65, 9.6, 0x65a30d);
      const stone = 0xe7d4b5;
      const stoneDark = 0xc29b61;
      // THREE monumental stepped stone-lined ancient reservoirs descending left-to-right!
      // Upper pool (back-left)
      b.box(-2.4, 1.35, 2.2, 3.6, 0.78, 2.8, stone);
      b.box(-2.4, 1.95, 2.2, 2.9, 0.25, 2.15, 0x0d9488);
      // Middle pool (center)
      b.box(0.6, 0.95, 2.2, 3.2, 0.72, 2.8, stone);
      b.box(0.6, 1.48, 2.2, 2.55, 0.24, 2.15, 0x0284c7);
      // Lower pool (right)
      b.box(3.4, 0.65, 2.2, 3.2, 0.65, 2.8, stone);
      b.box(3.4, 1.12, 2.2, 2.55, 0.24, 2.15, 0x06b6d4);
      // Stone aqueduct channel linking the springs along the upper hillside
      b.box(2.2, 1.75, -1.2, 5.4, 0.95, 0.82, stoneDark);
      b.box(2.2, 2.7, -1.2, 5.4, 0.22, 0.45, 0x38bdf8);
      // 1617 Ottoman Qal'at al-Burak Square Stone Fortress guarding the pools (back-left)
      b.box(-2.6, 1.6, -2.0, 4.4, 2.55, 3.8, stone);
      b.box(-2.6, 4.15, -2.0, 4.6, 0.35, 4.0, stoneDark);
      // Four sturdy crenellated corner watchtowers
      for (const [tx, tz] of [
        [-4.55, -3.65],
        [-0.65, -3.65],
        [-4.55, -0.35],
        [-0.65, -0.35],
      ]) {
        b.box(tx, 1.6, tz, 1.05, 3.45, 1.05, stoneDark);
        b.box(tx, 5.05, tz, 1.18, 0.38, 1.18, stone);
      }
      b.box(-2.6, 1.85, -0.05, 0.95, 1.45, 0.18, 0x451a03); // Fortified Ottoman gate
      // Aleppo pine grove dotting the Bethlehem-Artas valley
      for (const [px, pz] of [
        [2.2, -3.2],
        [4.1, -2.8],
        [3.6, -0.2],
      ]) {
        b.box(px, 0.65, pz, 0.28, 1.95, 0.28, 0x78350f);
        b.box(px, 2.5, pz, 1.65, 1.15, 1.55, 0x166534);
      }
      return true;
    }

    case 'ps14gazaomari': {
      // Historic Daraj Quarter warm sandstone courtyard of Gaza Old City
      b.box(0, 0, 0, 10.6, 0.48, 9.6, 0xd4b483);
      b.box(0, 0.48, 0.2, 9.2, 0.28, 8.2, 0xe7d4b5);
      const sandstone = 0xdec295;
      const ablaqDark = 0xb45309;
      const cream = 0xfaf3e0;
      // Monumental sandstone basilica-mosque prayer hall (back) with Mamluk ablaq stripes
      b.box(-0.7, 0.76, -1.7, 6.8, 3.25, 3.6, sandstone);
      b.box(-0.7, 1.65, -1.7, 6.9, 0.28, 3.7, ablaqDark);
      b.box(-0.7, 2.75, -1.7, 6.9, 0.28, 3.7, cream);
      // Vaulted triple-arched front portal & glowing sanctuary interior
      for (const ax of [-2.4, -0.7, 1.0]) {
        b.box(ax, 1.0, 0.14, 1.05, 1.85, 0.18, 0x44403c);
        b.box(ax, 1.15, 0.02, 0.72, 1.35, 0.12, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      }
      // Three serene domed sandstone roof bays
      for (const dx of [-2.5, -0.7, 1.1]) {
        b.box(dx, 4.01, -1.7, 1.55, 0.72, 1.55, cream);
        b.box(dx, 4.73, -1.7, 0.95, 0.48, 0.95, sandstone);
      }
      // Vaulted side courtyard cloister arcade (left) & central marble ablution fountain
      b.box(-4.0, 0.76, 1.6, 1.45, 2.15, 4.4, cream);
      for (const cz of [0.5, 1.7, 2.9]) {
        b.box(-3.24, 1.0, cz, 0.16, 1.35, 0.75, 0x292524);
      }
      b.box(-0.7, 0.76, 2.3, 1.85, 0.62, 1.85, cream);
      b.box(-0.7, 1.38, 2.3, 1.35, 0.18, 1.35, 0x0ea5e9);
      // Iconic slender OCTAGONAL MAMLUK SANDSTONE MINARET rising on the right!
      b.box(3.45, 0.76, -0.8, 1.75, 2.8, 1.75, sandstone); // Square base
      b.box(3.45, 3.56, -0.8, 1.4, 2.55, 1.4, cream); // Octagonal shaft
      b.box(3.45, 6.11, -0.8, 1.85, 0.34, 1.85, ablaqDark); // Carved stone muqarnas balcony
      b.box(3.45, 6.45, -0.8, 1.12, 1.55, 1.12, sandstone);
      b.box(3.45, 8.0, -0.8, 0.95, 0.82, 0.95, cream);
      b.box(3.45, 8.82, -0.8, 0.18, 0.85, 0.18, 0xfacc15);
      return true;
    }

    case 'ps14gazaport': {
      // Sparkling sapphire Mediterranean Sea (front & right) + golden Levantine beach (back-left)
      b.box(0, 0, 0.6, 11.2, 1.05, 9.0, 0x0369a1);
      b.box(1.2, 1.05, 1.2, 8.6, 0.16, 6.8, 0x0ea5e9, { opacity: 0.74 });
      b.box(-3.1, 1.05, -2.7, 5.2, 0.95, 3.6, 0xfde68a); // Golden Al-Rimal shoreline
      // Charming waterfront stone harbor customs house on the beach promenade
      b.box(-3.6, 2.0, -3.1, 2.8, 1.65, 1.9, 0xf5efe6);
      b.box(-3.6, 3.65, -3.1, 3.0, 0.35, 2.1, 0xd4b483);
      // Iconic curving stone breakwater jetty protecting the fishing basin!
      const jetty = 0xa8a29e;
      b.box(-3.4, 1.05, 0.4, 2.0, 1.05, 5.4, jetty);
      b.box(-1.0, 1.05, 2.6, 5.8, 1.05, 1.7, jetty);
      b.box(1.8, 1.05, 2.6, 2.0, 1.05, 2.0, 0xd6d3d1); // Pier head
      // Gleaming whitewashed Mediterranean Harbor Lighthouse at the breakwater elbow!
      b.box(-3.4, 2.1, 2.4, 1.55, 1.75, 1.55, 0xf8fafc);
      b.box(-3.4, 3.85, 2.4, 1.2, 2.35, 1.2, 0xf8fafc);
      b.box(-3.4, 4.7, 2.4, 1.28, 0.48, 1.28, 0x0284c7); // Blue nautical stripe
      b.box(-3.4, 6.2, 2.4, 1.52, 0.28, 1.52, 0x334155);
      b.box(-3.4, 6.48, 2.4, 0.92, 0.88, 0.92, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.92 });
      b.box(-3.4, 7.36, 2.4, 1.1, 0.45, 1.1, 0xdc2626);
      // Three colorful painted wooden Mediterranean fishing trawlers & hasakeh boats in the basin!
      for (const [bx, bz, c1, c2] of [
        [0.4, 0.1, 0x2563eb, 0xf8fafc],
        [2.8, -0.7, 0xdc2626, 0xfef3c7],
        [0.6, -2.0, 0x16a34a, 0xf8fafc],
      ]) {
        b.box(bx, 1.15, bz, 2.45, 0.5, 0.92, c1);
        b.box(bx - 0.35, 1.65, bz, 0.92, 0.78, 0.76, c2); // Wheelhouse
        b.box(bx + 0.5, 1.65, bz, 0.14, 1.65, 0.14, 0x78350f); // Mast
      }
      // Waterfront date palms along the sandy promenade
      for (const px of [-1.4, -4.8]) {
        b.box(px, 2.0, -3.2, 0.24, 2.1, 0.24, 0x78350f);
        b.box(px, 4.05, -3.2, 1.42, 0.48, 1.42, 0x16a34a);
      }
      return true;
    }

    case 'ps14hebronglass': {
      // Sun-warmed Hebron limestone courtyard & terraced artisan gallery
      b.box(0, 0, 0, 10.6, 0.48, 9.6, 0xd4b483);
      b.box(0, 0.48, 0.2, 9.2, 0.32, 8.2, 0xf5efe6);
      const stone = 0xe7d4b5;
      const stoneLight = 0xfaf3e0;
      // Traditional domed Mamluk vaulted limestone glassblowing workshop (back-left)
      b.box(-1.6, 0.8, -1.5, 5.6, 2.95, 4.2, stone);
      b.box(-1.6, 3.75, -1.5, 5.85, 0.34, 4.45, stoneLight);
      // Twin traditional shallow Palestinian stone domes crowning the workshop
      b.box(-2.9, 4.09, -1.5, 2.1, 0.92, 2.1, stoneLight);
      b.box(-0.3, 4.09, -1.5, 2.1, 0.92, 2.1, stoneLight);
      b.box(-2.9, 5.01, -1.5, 0.65, 0.95, 0.65, 0x78716c); // Kiln chimney vent
      // Glowing roaring amber brick glassblowing furnace visible inside the arched doorway!
      b.box(-1.6, 1.0, 0.65, 2.15, 1.95, 0.22, 0x292524);
      b.box(-1.6, 1.15, 0.45, 1.35, 1.15, 0.55, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      b.box(-1.6, 1.45, 0.52, 0.72, 0.55, 0.22, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 });
      // Stepped limestone courtyard display terraces glittering with famous "HEBRON BLUE" cobalt glass & ceramics!
      b.box(2.8, 0.8, 0.2, 2.8, 0.78, 5.6, stoneLight);
      b.box(3.3, 1.58, 0.2, 1.65, 0.68, 5.0, stone);
      // Luminous hand-blown cobalt-blue, turquoise, emerald & amber glass vessels!
      const glassColors = [
        [2.2, 1.58, -1.6, 0x1d4ed8, 0x2563eb],
        [2.2, 1.58, -0.3, 0x06b6d4, 0x0891b2],
        [2.2, 1.58, 1.0, 0x10b981, 0x059669],
        [2.2, 1.58, 2.2, 0x1d4ed8, 0x3b82f6],
        [3.3, 2.26, -1.2, 0x2563eb, 0x1d4ed8],
        [3.3, 2.26, 0.2, 0xf59e0b, 0xd97706],
        [3.3, 2.26, 1.6, 0x0ea5e9, 0x0284c7],
      ];
      for (const [gx, gy, gz, col, em] of glassColors) {
        b.box(gx, gy, gz, 0.52, 0.85, 0.52, col, { emissive: em, emissiveIntensity: 0.45 });
        b.box(gx, gy + 0.85, gz, 0.26, 0.32, 0.26, col, { emissive: em, emissiveIntensity: 0.45 });
      }
      // Vine-draped wooden pergola shading the artisan courtyard
      b.box(-1.6, 0.8, 3.0, 0.24, 2.35, 0.24, 0x78350f);
      b.box(-3.9, 0.8, 3.0, 0.24, 2.35, 0.24, 0x78350f);
      b.box(-2.75, 3.15, 2.1, 2.9, 0.22, 2.4, 0x15803d);
      return true;
    }

    case 'ps14mountgerizim': {
      // Dramatic 881 m terraced limestone summit of Mount Gerizim overlooking Nablus valley!
      b.box(0, 0, 0, 11.0, 0.85, 9.8, 0x65a30d);
      b.box(0, 0.85, -0.2, 9.4, 0.95, 8.4, 0xc2a072);
      b.box(0, 1.8, -0.3, 8.0, 0.85, 7.0, 0xd4b483);
      // Emperor Justinian's fortified ashlar perimeter precinct walls & corner bastions
      const ashlar = 0xe7d4b5;
      const ashlarDark = 0xb89c72;
      b.box(0, 2.65, -3.3, 7.4, 1.45, 0.62, ashlar);
      b.box(-3.4, 2.65, -0.3, 0.62, 1.45, 6.2, ashlar);
      b.box(3.4, 2.65, -0.3, 0.62, 1.45, 6.2, ashlar);
      b.box(-2.0, 2.65, 2.65, 3.2, 1.45, 0.62, ashlar);
      b.box(2.0, 2.65, 2.65, 3.2, 1.45, 0.62, ashlar);
      // Monumental ancient stone summit gatehouse (front center)
      b.box(0, 2.65, 2.65, 1.85, 2.25, 1.05, ashlarDark);
      b.box(0, 2.75, 2.65, 0.95, 1.45, 1.15, 0x44403c); // Open arched stone passage
      // Iconic OCTAGONAL BYZANTINE SANCTUARY RUINS (484 CE Church of Mary Theotokos) at center!
      const ruinLight = 0xf5efe6;
      b.box(0, 2.65, -0.5, 4.1, 1.25, 2.6, ruinLight);
      b.box(0, 2.65, -0.5, 2.6, 1.25, 4.1, ruinLight);
      b.box(0, 2.65, -0.5, 3.45, 1.1, 3.45, ashlar);
      // Inner octagonal colonnade pillars rising from the sacred summit sanctuary
      for (const [cx, cz] of [
        [-1.1, -1.5],
        [1.1, -1.5],
        [-1.5, -0.5],
        [1.5, -0.5],
        [-1.1, 0.5],
        [1.1, 0.5],
      ]) {
        b.box(cx, 3.9, cz, 0.42, 1.85, 0.42, ruinLight);
        b.box(cx, 5.75, cz, 0.58, 0.25, 0.58, ashlarDark);
      }
      // Ancient olive trees gracing the terraced Nablus highland slopes
      for (const [ox, oz] of [
        [-4.4, 3.5],
        [4.4, 3.5],
        [-4.4, -3.5],
        [4.4, -3.5],
      ]) {
        b.box(ox, 0.85, oz, 0.28, 1.2, 0.28, 0x78350f);
        b.box(ox, 1.95, oz, 1.35, 0.85, 1.35, 0x4d7c0f);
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
