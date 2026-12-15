import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 7 — Bosnia & Herzegovina (+8), Albania (+8), Estonia (+8), Latvia (+8) = 32 models
export function buildDeepStep7BalkansBalticsVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇧🇦 BOSNIA AND HERZEGOVINA (+8)
    // ==========================================
    case 'ba7visegradbridge': {
      // Deep emerald-green Drina River flowing across the scene
      b.box(0, 0, 0, 13.4, 0.55, 11.4, 0x0f766e);
      b.box(0, 0.52, 0.2, 12.6, 0.12, 9.6, 0x14b8a6, { opacity: 0.72 });
      // Forested Drina riverbanks on both ends
      b.box(-5.8, 0.55, -0.4, 2.0, 2.2, 10.6, 0x15803d);
      b.box(5.8, 0.55, -0.4, 2.0, 2.1, 10.6, 0x166534);
      // Pine slopes rising behind the bridge
      b.box(-5.6, 2.75, -3.4, 2.2, 1.8, 3.8, 0x14532d);
      b.box(5.6, 2.65, -3.4, 2.2, 1.6, 3.8, 0x14532d);
      const tufa = 0xe7dcc8;
      const warmStone = 0xd6c3a5;
      const parapet = 0xcbb89d;
      // Continuous bridge roadway deck spanning bank to bank
      b.box(0, 2.55, 0.0, 12.6, 0.52, 1.85, tufa);
      // Stone parapets along both edges of the Ottoman bridge
      b.box(0, 3.07, 0.84, 12.6, 0.42, 0.18, parapet);
      b.box(0, 3.07, -0.84, 12.6, 0.42, 0.18, parapet);
      // Iconic 11-arch Ottoman rhythm: 10 triangular cutwater piers forming 11 pointed arch bays!
      const pierXs = [-4.6, -3.6, -2.6, -1.6, -0.6, 0.4, 1.4, 2.4, 3.4, 4.4];
      for (const px of pierXs) {
        b.box(px, 0.55, 0.0, 0.44, 2.0, 2.05, warmStone);
        // Pointed upstream triangular cutwater nose
        b.box(px, 0.55, -1.15, 0.34, 1.5, 0.45, tufa);
        // Arch spandrel shoulders flanking each bay
        b.box(px, 2.15, 0.0, 0.72, 0.42, 1.88, tufa);
      }
      // Iconic central KAPIJA (widened riverside stone sofa terrace & inscribed portal tablet)!
      b.box(-0.1, 0.55, -1.45, 1.75, 2.52, 1.25, warmStone); // projecting stone balcony
      b.box(-0.1, 3.07, -1.95, 1.75, 0.45, 0.22, parapet); // Kapija stone bench backrest
      b.box(-0.1, 3.07, 1.05, 1.45, 1.65, 0.38, tufa); // tall Ottoman inscribed portal stele
      b.box(-0.1, 4.72, 1.05, 1.65, 0.28, 0.46, warmStone); // carved stone cornice cap
      b.box(-0.1, 3.7, 0.84, 0.85, 0.7, 0.08, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 }); // gilded Ottoman inscription tablet
      // Warm evening bridge lanterns at the Kapija & approaches
      for (const lx of [-4.6, -0.1, 4.4]) {
        b.box(lx, 3.49, 0.84, 0.16, 0.75, 0.16, 0x1e293b);
        b.box(lx, 4.24, 0.84, 0.3, 0.3, 0.3, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      // Wooden Drina riverboat gliding beneath the central arches
      b.box(1.9, 0.62, 3.1, 2.4, 0.38, 0.9, 0x78350f);
      return true;
    }

    case 'ba7travnikmosquefortress': {
      // Lush Travnik valley & sparkling turquoise Plava Voda stream
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d);
      b.box(-4.0, 0.55, 2.8, 4.8, 0.16, 2.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(0, 0.6, 2.2, 12.0, 0.18, 4.4, 0x94a3b8); // Travnik bazaar stone street
      // Steep rocky spur rising on the back-right for medieval STARI GRAD FORTRESS!
      b.box(3.2, 0.6, -2.6, 6.2, 2.8, 5.4, 0x64748b);
      b.box(3.4, 3.4, -2.8, 5.2, 1.6, 4.4, 0x475569);
      // Stari Grad limestone curtain walls, battlements & circular watchtower
      b.box(3.4, 5.0, -2.8, 4.6, 2.2, 3.6, 0xd6d3d1);
      b.box(1.4, 5.0, -1.6, 1.55, 3.6, 1.55, 0xe7e5e4); // main Bosnian royal donjon
      b.box(1.4, 8.6, -1.6, 1.75, 1.1, 1.75, 0x7c2d12); // steep dark-shingle tower cap
      b.box(5.1, 5.0, -3.5, 1.3, 3.0, 1.3, 0xcbd5e1);
      b.box(5.1, 8.0, -3.5, 1.45, 0.85, 1.45, 0x7c2d12);
      // Foreground-Left: Iconic ŠARENA DŽAMIJA (Colorful Painted Mosque) over vaulted bezistan!
      const cream = 0xfef3c7;
      b.box(-2.4, 0.78, 0.6, 4.4, 1.5, 3.8, 0xd6d3d1); // ground-floor covered stone bazaar arcade
      for (const ax of [-3.6, -2.4, -1.2]) {
        b.box(ax, 0.85, 2.52, 0.7, 1.1, 0.16, 0x451a03); // arched bazaar shop bays
      }
      // Upper Painted Mosque hall blooming with botanical fresco panels!
      b.box(-2.4, 2.28, 0.6, 4.5, 2.35, 3.9, cream);
      // Vivid floral fresco ribbons in teal, crimson, ochre, and cobalt across the walls
      b.box(-2.4, 3.2, 2.58, 4.1, 0.45, 0.12, 0x0d9488);
      b.box(-2.4, 3.85, 2.58, 4.1, 0.35, 0.12, 0xe11d48);
      b.box(-2.4, 2.6, 2.58, 4.1, 0.32, 0.12, 0xd97706);
      b.box(-0.12, 3.2, 0.6, 0.12, 0.5, 3.4, 0x0284c7);
      // Steep pyramidal Ottoman Bosnian hip roof
      b.box(-2.4, 4.63, 0.6, 4.85, 0.85, 4.25, 0x9a3412);
      b.box(-2.4, 5.48, 0.6, 3.4, 0.75, 2.8, 0x7c2d12);
      b.box(-2.4, 6.23, 0.6, 1.6, 0.55, 1.3, 0x451a03);
      // Signature LEFT-SIDE slender white Ottoman minaret with turquoise balcony & copper spire!
      b.box(-4.85, 0.78, 1.6, 0.85, 5.4, 0.85, 0xf8fafc);
      b.box(-4.85, 6.18, 1.6, 1.15, 0.42, 1.15, 0x0d9488); // painted sherefe balcony
      b.box(-4.85, 6.6, 1.6, 0.72, 1.85, 0.72, 0xf8fafc);
      b.box(-4.85, 8.45, 1.6, 0.55, 1.35, 0.55, 0x334155); // pointed lead cone
      b.box(-4.85, 9.8, 1.6, 0.18, 0.6, 0.18, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Stone bridge linking bazaar to fortress trail
      b.box(0.6, 0.78, 2.9, 2.6, 0.45, 1.2, 0xcbd5e1);
      return true;
    }

    case 'ba7sutjeskatjentiste': {
      // Sweeping emerald Sutjeska Valley meadow & stepped memorial hillside
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, -0.6, 10.6, 0.9, 8.6, 0x16a34a);
      b.box(0, 1.55, -1.0, 8.4, 0.85, 6.4, 0x22c55e);
      // Stepped white stone memorial amphitheater stairs climbing from foreground
      b.box(0, 0.65, 4.1, 3.8, 0.45, 2.2, 0xcbd5e1);
      b.box(0, 1.1, 3.0, 4.4, 0.55, 1.8, 0xe2e8f0);
      b.box(0, 1.65, 2.0, 5.2, 0.75, 1.8, 0xcbd5e1);
      // Central circular granite ossuary plaza platform
      b.box(0, 2.4, -0.8, 7.2, 0.35, 5.2, 0xe2e8f0);
      b.box(0, 2.75, -0.8, 5.4, 0.25, 3.6, 0xcbd5e1);
      // ICONIC 19 m TWIN FRACTAL WHITE CONCRETE WINGS OF TJENTIŠTE SPOMENIK!
      const whiteConcrete = 0xf8fafc;
      const shadowFacet = 0xe2e8f0;
      const deepFold = 0xcbd5e1;
      for (const side of [-1, 1]) {
        // Dramatic sweeping inner breakthrough canyon edge
        b.box(side * 1.15, 3.0, -0.8, 1.3, 2.6, 1.4, whiteConcrete);
        b.box(side * 1.85, 4.6, -0.8, 1.8, 2.4, 1.25, shadowFacet);
        b.box(side * 2.55, 6.2, -0.8, 2.1, 2.2, 1.1, whiteConcrete);
        // Sculpted jagged fractal wing ridges soaring outward & upward!
        b.box(side * 3.35, 7.6, -0.8, 2.2, 2.0, 0.95, shadowFacet);
        b.box(side * 4.1, 8.9, -0.8, 1.6, 1.7, 0.8, whiteConcrete);
        b.box(side * 4.65, 10.1, -0.8, 0.95, 1.2, 0.65, whiteConcrete);
        // Inner crystalline relief facets catching sunlight
        b.box(side * 1.4, 5.6, -0.25, 1.0, 2.2, 0.4, deepFold);
        b.box(side * 2.4, 7.4, -0.28, 1.2, 1.8, 0.38, whiteConcrete);
      }
      // Subtle eternal memorial glow between the split wings
      b.box(0, 3.0, -0.8, 0.7, 0.22, 0.7, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Dense primeval Perućica beech & Dinaric spruce pines framing the back ridge
      for (const [tx, ty, tz, th] of [
        [-5.2, 1.55, -3.6, 2.8], [-3.6, 1.55, -4.4, 3.1], [3.6, 1.55, -4.4, 3.0],
        [5.2, 1.55, -3.6, 2.7], [-5.4, 0.65, 1.4, 2.2], [5.4, 0.65, 1.6, 2.4],
      ]) {
        b.box(tx, ty, tz, 1.15, th, 1.15, 0x14532d);
        b.box(tx, ty + th, tz, 0.68, 1.15, 0.68, 0x166534);
      }
      return true;
    }

    case 'ba7lukomirvillage': {
      // Dramatic 800 m Rakitnica Canyon drop-off on the front-right edge!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x1e293b);
      b.box(2.4, 0.55, 3.6, 7.6, 0.25, 4.0, 0x0f766e, { opacity: 0.7 }); // distant canyon river far below
      // Sheer stepped Bjelašnica limestone cliff face supporting the 1,495 m village rim!
      b.box(-0.6, 0.55, -1.6, 11.8, 2.8, 8.2, 0x64748b);
      b.box(-1.2, 3.35, -2.0, 10.6, 1.45, 7.2, 0x94a3b8);
      b.box(-1.2, 4.8, -2.0, 10.4, 0.55, 7.0, 0x65a30d); // high-alpine sunlit grassy plateau
      // Four traditional LUKOMIR DRY-STONE COTTAGES with steep dark cherry-wood shingle roofs!
      const cottages: [number, number, number, number][] = [
        [-4.2, -3.4, 2.2, 1.5],
        [-1.3, -3.6, 2.5, 1.65],
        [1.9, -2.8, 2.3, 1.55],
        [-3.2, -0.4, 2.1, 1.45],
      ];
      for (const [cx, cz, cw, ch] of cottages) {
        // Thick gray dry-stone highland walls
        b.box(cx, 5.35, cz, cw, ch, 2.0, 0xa8a29e);
        b.box(cx, 5.35, cz + 1.02, 0.48, 0.6, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        // Steep weathered cherry-wood shingle pitched roof designed for 4 m snowdrifts!
        b.box(cx, 5.35 + ch, cz, cw + 0.35, 0.85, 2.3, 0x78350f);
        b.box(cx, 6.2 + ch, cz, cw * 0.65, 0.85, 1.55, 0x451a03);
        b.box(cx, 7.05 + ch, cz, cw * 0.32, 0.6, 0.85, 0x292524);
      }
      // Slender highland village stone mosque minaret rising behind the roofs
      b.box(0.3, 5.35, -4.4, 1.6, 1.8, 1.6, 0xd6d3d1);
      b.box(0.3, 7.15, -4.4, 1.75, 0.8, 1.75, 0x475569);
      b.box(1.1, 5.35, -4.1, 0.55, 4.4, 0.55, 0xe7e5e4);
      b.box(1.1, 9.75, -4.1, 0.45, 0.9, 0.45, 0x334155);
      // Medieval Bosnian STEĆCI carved white limestone tombstones lining the canyon rim!
      for (const [sx, sz] of [[1.2, 0.6], [2.4, 0.2], [3.3, -0.4]]) {
        b.box(sx, 5.35, sz, 0.62, 0.95, 1.05, 0xe2e8f0);
        b.box(sx, 6.3, sz, 0.48, 0.32, 0.95, 0xf8fafc); // gabled stećak roof ridge
      }
      // Highland grazing sheep dots & stone pasture wall
      b.box(-0.6, 5.35, 0.6, 2.4, 0.35, 0.32, 0x78716c);
      for (const [ox, oz] of [[-1.6, 1.1], [-0.9, 1.3], [0.2, 0.9]]) {
        b.box(ox, 5.35, oz, 0.42, 0.32, 0.28, 0xf8fafc);
      }
      return true;
    }

    case 'ba7trebinjearslanagic': {
      // Crystal turquoise Trebišnjica River gleaming in the foreground
      b.box(0, 0, 2.2, 13.0, 0.55, 7.4, 0x0d9488);
      b.box(0, 0.52, 2.4, 12.2, 0.12, 6.2, 0x2dd4bf, { opacity: 0.72 });
      // Sun-drenched Herzegovinian Crkvina Hill rising behind the river
      b.box(0, 0.55, -2.8, 13.0, 2.2, 5.8, 0x65a30d);
      b.box(2.2, 2.75, -3.4, 7.6, 2.1, 4.2, 0x4d7c0f);
      // Iconic HERCEGOVAČKA GRAČANICA HILLTOP ABBEY crowning Crkvina Ridge!
      const warmStone = 0xfef3c7;
      const terracotta = 0xc2410c;
      b.box(2.4, 4.85, -3.4, 4.2, 2.1, 2.8, warmStone);
      b.box(2.4, 6.95, -3.4, 4.35, 0.6, 2.95, terracotta);
      // Central Byzantine octagonal drum & golden-rimmed terracotta cupola + 4 corner domes
      b.box(2.4, 7.55, -3.4, 1.5, 1.5, 1.5, warmStone);
      b.box(2.4, 9.05, -3.4, 1.65, 0.75, 1.65, terracotta);
      b.box(2.4, 9.8, -3.4, 0.2, 0.75, 0.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      for (const [dx, dz] of [[1.1, -2.5], [3.7, -2.5], [1.1, -4.3], [3.7, -4.3]]) {
        b.box(dx, 7.55, dz, 0.78, 0.95, 0.78, warmStone);
        b.box(dx, 8.5, dz, 0.85, 0.42, 0.85, terracotta);
      }
      // Slender dark-green Mediterranean cypresses flanking Crkvina Hill
      for (const [cx, cy, cz] of [[-4.8, 2.75, -2.4], [-3.4, 2.75, -3.0], [-0.4, 4.85, -3.2], [5.4, 4.85, -3.4]]) {
        b.box(cx, cy, cz, 0.55, 2.4, 0.55, 0x14532d);
        b.box(cx, cy + 2.4, cz, 0.32, 0.8, 0.32, 0x166534);
      }
      // Foreground centerpiece: 1574 ARSLANAGIĆ ASYMMETRIC ARCHED STONE BRIDGE!
      const bridgeStone = 0xe7dcc8;
      const pierStone = 0xcbd5e1;
      // Left & right bank approaches
      b.box(-5.2, 0.55, 2.0, 2.2, 2.2, 2.0, bridgeStone);
      b.box(5.2, 0.55, 2.0, 2.2, 1.95, 2.0, bridgeStone);
      // Central massive pier with flood-relief opening & twin tall semicircular Ottoman spans
      b.box(-1.6, 0.55, 2.0, 1.15, 3.1, 2.2, pierStone);
      b.box(1.9, 0.55, 2.0, 1.05, 2.8, 2.2, pierStone);
      // Asymmetric sweeping humped stone deck rising highest over the main central twin arches!
      b.box(-3.4, 2.55, 2.0, 2.4, 0.65, 1.7, bridgeStone);
      b.box(-1.6, 3.35, 2.0, 2.2, 0.72, 1.7, bridgeStone);
      b.box(0.2, 3.65, 2.0, 2.6, 0.75, 1.7, bridgeStone); // dramatic peak arch crown
      b.box(2.2, 3.15, 2.0, 2.2, 0.68, 1.7, bridgeStone);
      b.box(4.0, 2.35, 2.0, 2.0, 0.62, 1.7, bridgeStone);
      // Stone parapets tracing the asymmetric humped bridge skyline
      b.box(0.2, 4.4, 2.75, 2.6, 0.36, 0.16, pierStone);
      b.box(0.2, 4.4, 1.25, 2.6, 0.36, 0.16, pierStone);
      return true;
    }

    case 'ba7sarajevovijecnica': {
      // Stone-embanked Miljacka River flowing across the front of Sarajevo
      b.box(0, 0, 3.2, 13.0, 0.55, 5.2, 0x0369a1);
      b.box(0, 0.52, 3.4, 12.2, 0.1, 4.0, 0x38bdf8, { opacity: 0.72 });
      // Stone river quay wall & Obala Kulina bana boulevard
      b.box(0, 0, -2.0, 13.0, 1.2, 6.8, 0x94a3b8);
      b.box(0, 1.2, -0.2, 12.4, 0.16, 2.6, 0xcbd5e1);
      // Left-Foreground: Historic 4-arched Ottoman LATIN BRIDGE crossing the Miljacka!
      b.box(-3.2, 1.35, 3.2, 1.9, 0.45, 5.0, 0xe7dcc8);
      b.box(-4.05, 1.8, 3.2, 0.18, 0.35, 5.0, 0xd6c3a5);
      b.box(-2.35, 1.8, 3.2, 0.18, 0.35, 5.0, 0xd6c3a5);
      for (const pz of [1.8, 3.2, 4.6]) {
        b.box(-3.2, 0.55, pz, 2.05, 0.85, 0.45, 0xcbd5e1);
      }
      // Center-Right: Iconic 1896 MOORISH-REVIVAL VIJEĆNICA (Sarajevo City Hall)!
      const ochre = 0xf59e0b;
      const crimson = 0xb91c1c;
      const cream = 0xfef3c7;
      // Alternating bold ochre & crimson horizontal Moorish stripes!
      b.box(1.5, 1.36, -2.6, 7.6, 0.9, 4.8, ochre);
      b.box(1.5, 2.26, -2.6, 7.6, 0.75, 4.8, crimson);
      b.box(1.5, 3.01, -2.6, 7.6, 0.85, 4.8, ochre);
      b.box(1.5, 3.86, -2.6, 7.6, 0.75, 4.8, crimson);
      b.box(1.5, 4.61, -2.6, 7.6, 0.85, 4.8, ochre);
      b.box(1.5, 5.46, -2.6, 7.8, 0.42, 5.0, cream); // ornate crenellated Mamluk parapet
      // Glowing horseshoe-arch Moorish gallery windows along front facade
      for (const wx of [-1.2, 0.1, 1.5, 2.9, 4.2]) {
        b.box(wx, 2.4, -0.16, 0.58, 1.05, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
        b.box(wx, 4.0, -0.16, 0.58, 1.15, 0.14, 0xfde047, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      }
      // Projecting grand central triangular portal & glowing stained-glass hexagonal atrium dome!
      b.box(1.5, 1.36, -0.05, 2.4, 4.8, 0.9, crimson);
      b.box(1.5, 1.8, 0.42, 1.4, 2.4, 0.14, 0x1e293b);
      b.box(1.5, 5.88, -2.6, 3.6, 1.15, 3.2, 0x0f766e); // copper-green roof drum
      b.box(1.5, 7.03, -2.6, 2.6, 1.1, 2.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.65, opacity: 0.85 }); // luminous stained-glass dome
      b.box(1.5, 8.13, -2.6, 0.45, 0.85, 0.45, 0xfacc15);
      // Warm Austro-Hungarian quay streetlamps
      for (const lx of [-5.2, -1.2, 2.8, 5.4]) {
        b.box(lx, 1.36, 0.6, 0.16, 1.35, 0.16, 0x1e293b);
        b.box(lx, 2.71, 0.6, 0.3, 0.3, 0.3, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      return true;
    }

    case 'ba7prokoskolake': {
      // Crystal emerald-blue 1,636 m glacial mirror of Prokoško Lake!
      b.box(0, 0, 1.8, 13.0, 0.55, 7.8, 0x0369a1);
      b.box(0, 0.52, 2.0, 11.4, 0.12, 6.2, 0x2dd4bf, { opacity: 0.72 });
      // Sweeping Mount Vranica emerald glacial cirque slopes cradling the tarn
      b.box(0, 0.55, -2.6, 13.0, 1.6, 6.2, 0x15803d);
      b.box(-2.0, 2.15, -3.4, 9.6, 1.6, 4.4, 0x16a34a);
      b.box(2.6, 2.15, -3.8, 6.4, 2.4, 3.8, 0x22c55e);
      b.box(3.4, 4.55, -4.4, 4.4, 1.6, 2.6, 0x94a3b8); // high Vranica alpine peak crest
      // Cluster of five traditional dark-timber Bosnian KATUN SHEPHERDS' CABINS!
      const katuni: [number, number, number, number][] = [
        [-4.2, 2.15, -1.8, 1.0],
        [-1.6, 2.15, -2.4, 1.05],
        [1.1, 2.15, -1.9, 0.95],
        [-3.4, 0.55, 0.6, 0.9],
        [3.6, 2.15, -1.6, 0.9],
      ];
      for (const [kx, ky, kz, sc] of katuni) {
        // Dark weathered Bosnian spruce plank walls
        b.box(kx, ky, kz, 1.8 * sc, 1.0 * sc, 2.1 * sc, 0x78350f);
        // Signature tall A-frame steep timber shingle roof!
        b.box(kx, ky + 1.0 * sc, kz, 2.15 * sc, 0.85 * sc, 2.4 * sc, 0x451a03);
        b.box(kx, ky + 1.85 * sc, kz, 1.35 * sc, 0.85 * sc, 2.1 * sc, 0x292524);
        b.box(kx, ky + 2.7 * sc, kz, 0.6 * sc, 0.65 * sc, 1.8 * sc, 0x1c1917);
        // Warm glowing hearth window
        b.box(kx, ky + 0.45 * sc, kz + 1.08 * sc, 0.42 * sc, 0.42 * sc, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // Small wooden lakeside fishing jetty & glacial pine tufts
      b.box(-0.2, 0.65, 1.4, 1.2, 0.22, 2.4, 0x92400e);
      for (const [px, py, pz] of [[-5.2, 2.15, -3.6], [0.2, 3.75, -4.4], [5.2, 2.15, -2.8]]) {
        b.box(px, py, pz, 1.0, 1.7, 1.0, 0x14532d);
        b.box(px, py + 1.7, pz, 0.55, 0.95, 0.55, 0x166534);
      }
      return true;
    }

    case 'ba7ramskolake': {
      // Shimmering emerald-turquoise mirror of Ramsko Lake spanning the entire scene!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0f766e);
      b.box(0, 0.52, 0.2, 12.2, 0.12, 10.6, 0x2dd4bf, { opacity: 0.74 });
      // Iconic narrow green ŠĆIT PENINSULA stretching into the center of the lake!
      b.box(-3.6, 0.55, -2.4, 5.2, 0.65, 2.0, 0x15803d); // slender causeway isthmus
      b.box(0.4, 0.55, -0.8, 6.2, 0.95, 5.4, 0x16a34a); // lush Šćit island headland
      b.box(0.4, 1.5, -0.8, 4.8, 0.65, 4.0, 0x22c55e);
      // White stone FRANCISCAN MONASTERY OF RAMA & bell tower crowning Šćit!
      const white = 0xf8fafc;
      const terracotta = 0xc2410c;
      b.box(0.2, 2.15, -1.2, 3.4, 1.9, 2.4, white);
      b.box(0.2, 4.05, -1.2, 3.6, 0.85, 2.6, terracotta);
      // Monastery church wing & slender white stone bell tower
      b.box(2.1, 2.15, -0.2, 1.5, 2.2, 1.8, 0xf1f5f9);
      b.box(2.1, 4.35, -0.2, 1.6, 0.7, 1.9, terracotta);
      b.box(-1.3, 2.15, -0.4, 1.05, 4.4, 1.05, white);
      b.box(-1.3, 6.55, -0.4, 1.15, 0.95, 1.15, terracotta);
      b.box(-1.3, 7.5, -0.4, 0.2, 0.65, 0.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Surrounding drowned karst islets tufted with dark pines!
      const islets: [number, number, number, number][] = [
        [-4.2, 3.4, 2.4, 1.1],
        [4.4, 3.2, 2.6, 1.0],
        [4.8, -3.6, 2.4, 1.2],
        [-0.4, 4.0, 1.8, 0.85],
      ];
      for (const [ix, iz, iw, ih] of islets) {
        b.box(ix, 0.55, iz, iw, ih, iw * 0.85, 0x15803d);
        b.box(ix, 0.55 + ih, iz, 0.85, 1.35, 0.85, 0x14532d);
        b.box(ix, 1.9 + ih, iz, 0.45, 0.75, 0.45, 0x166534);
      }
      // Small kayak & sailboat drifting across the turquoise coves
      b.box(-2.4, 0.65, 2.4, 1.5, 0.26, 0.55, 0xf97316);
      return true;
    }

    // ==========================================
    // 🇦🇱 ALBANIA (+8)
    // ==========================================
    case 'al7syriikalter': {
      // Shaded mossy karst forest terrain framing the electric-blue Blue Eye pool!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x14532d);
      // Concentric glowing karst water rings: shallow lime-turquoise -> electric cyan -> deep indigo pupil!
      b.box(0, 0.52, 0.6, 8.6, 0.25, 7.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.45, opacity: 0.88 });
      b.box(0, 0.64, 0.6, 6.2, 0.22, 5.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.72, opacity: 0.9 });
      b.box(0, 0.74, 0.6, 3.8, 0.2, 3.4, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.6 });
      // The mesmerizing 50 m deep dark-cobalt/indigo "Pupil" of Syri i Kaltër!
      b.box(0, 0.82, 0.6, 1.95, 0.16, 1.8, 0x1e1b4b, { emissive: 0x1d4ed8, emissiveIntensity: 0.35 });
      // Bubbling white karst upwelling ripples at the eye center
      b.box(0, 0.96, 0.6, 0.85, 0.12, 0.85, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.9, opacity: 0.85 });
      // Mossy white-gray limestone ledges ringing the spring
      b.box(-4.8, 0.55, -2.6, 3.4, 1.9, 5.2, 0x94a3b8);
      b.box(4.8, 0.55, -2.4, 3.2, 1.7, 5.4, 0x94a3b8);
      b.box(0, 0.55, -4.4, 11.6, 2.1, 2.8, 0x64748b);
      b.box(0, 2.65, -4.4, 11.4, 0.45, 2.6, 0x16a34a);
      // Iconic cantilevered timber viewing deck overlooking the Blue Eye!
      b.box(3.4, 1.4, 0.8, 3.6, 0.28, 1.5, 0x92400e);
      b.box(2.0, 0.55, 0.3, 0.28, 1.0, 0.28, 0x78350f);
      b.box(2.0, 0.55, 1.3, 0.28, 1.0, 0.28, 0x78350f);
      b.box(3.4, 1.68, 0.12, 3.6, 0.52, 0.12, 0x78350f);
      b.box(3.4, 1.68, 1.48, 3.6, 0.52, 0.12, 0x78350f);
      // Towering shaded ancient plane & oak trees surrounding the oasis
      for (const [tx, ty, tz, th] of [
        [-4.6, 2.45, -3.2, 3.4], [-1.8, 3.1, -4.6, 3.8], [2.4, 3.1, -4.4, 3.6],
        [5.0, 2.25, -2.4, 3.2], [-5.2, 0.55, 2.6, 3.0],
      ]) {
        b.box(tx, ty, tz, 0.55, th * 0.55, 0.55, 0x78350f);
        b.box(tx, ty + th * 0.5, tz, 2.4, th * 0.55, 2.2, 0x15803d);
        b.box(tx, ty + th * 0.95, tz, 1.6, 0.85, 1.5, 0x22c55e);
      }
      return true;
    }

    case 'al7shkoderrozafa': {
      // Shimmering Lake Shkodër & Buna-Drin river confluence wrapping around the hill!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 2.4, 12.2, 0.12, 6.2, 0x38bdf8, { opacity: 0.72 });
      // Sheer 130 m pale limestone crag of Rozafa Citadel rising out of the valley!
      b.box(0, 0.55, -0.8, 10.6, 2.4, 8.0, 0x64748b);
      b.box(0, 2.95, -1.0, 9.2, 1.85, 6.6, 0x94a3b8);
      b.box(0, 4.8, -1.0, 8.2, 0.55, 5.6, 0x65a30d); // grassy upper fortress courtyards
      const castleStone = 0xd6d3d1;
      const weathered = 0xa8a29e;
      // Sweeping Illyrian-Venetian crenellated perimeter ramparts
      b.box(0, 5.35, 1.5, 7.6, 1.75, 0.65, castleStone);
      b.box(0, 5.35, -3.4, 7.6, 1.95, 0.65, castleStone);
      b.box(-3.6, 5.35, -1.0, 0.65, 1.85, 5.0, weathered);
      b.box(3.6, 5.35, -1.0, 0.65, 1.85, 5.0, weathered);
      // Grand vaulted Venetian Barbican Entrance Gate on the eastern bastion
      b.box(3.4, 5.35, 0.8, 1.65, 2.75, 1.85, castleStone);
      b.box(3.4, 5.6, 1.75, 0.75, 1.25, 0.16, 0x1e293b);
      // Iconic 13th-century ST. STEPHEN CHURCH-MOSQUE RUIN & slender stone minaret stump inside!
      b.box(-1.2, 5.35, -1.2, 2.8, 2.35, 2.1, weathered);
      b.box(-1.2, 7.7, -1.2, 2.4, 0.45, 1.8, 0x78716c); // ruined open-sky nave crest
      b.box(-2.4, 5.35, -0.2, 0.85, 4.35, 0.85, castleStone); // surviving Ottoman stone minaret shaft
      // Venetian Captaincy ("Kapitaneria") vaulted hall on the western summit
      b.box(1.4, 5.35, -1.8, 2.4, 2.25, 1.8, castleStone);
      b.box(1.4, 7.6, -1.8, 2.55, 0.85, 1.95, 0xb91c1c); // terracotta museum roof
      // Winding white cobblestone approach road climbing the front cliff
      b.box(2.2, 2.8, 2.5, 4.8, 0.35, 0.85, 0xe2e8f0);
      b.box(-0.6, 1.6, 3.2, 4.2, 0.35, 0.85, 0xcbd5e1);
      return true;
    }

    case 'al7lakekomanfjord': {
      // Narrow glowing jade-emerald fjord channel of Lake Koman slicing through the center!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0f766e);
      b.box(0, 0.52, 0, 4.8, 0.14, 11.4, 0x2dd4bf, { emissive: 0x0d9488, emissiveIntensity: 0.45, opacity: 0.82 });
      // Towering 400 m vertical Accursed Mountains (Prokletije) karst walls pinching both sides!
      const darkCliff = 0x475569;
      const paleKarst = 0x94a3b8;
      const scrub = 0x15803d;
      // Left canyon massif climbing straight from the fjord water
      b.box(-4.4, 0.55, -0.4, 4.2, 4.8, 10.6, darkCliff);
      b.box(-4.8, 5.35, -1.0, 3.6, 3.0, 9.0, paleKarst);
      b.box(-5.0, 8.35, -1.8, 2.8, 1.8, 6.4, 0xcbd5e1);
      b.box(-3.6, 3.2, 1.4, 2.6, 1.1, 4.6, scrub); // Mediterranean greenery clinging to ledges
      // Right canyon massif creating dramatic S-bend fjord jaws!
      b.box(4.4, 0.55, -0.6, 4.2, 5.2, 10.4, darkCliff);
      b.box(4.8, 5.75, -1.2, 3.6, 3.2, 8.6, paleKarst);
      b.box(5.0, 8.95, -2.2, 2.6, 1.65, 5.6, 0xe2e8f0);
      b.box(3.5, 3.6, -0.6, 2.4, 1.15, 5.2, 0x166534);
      // Distant alpine mountain ridge closing the northern horizon of the fjord
      b.box(0, 0.55, -5.2, 6.2, 4.6, 1.8, 0x64748b);
      b.box(0, 5.15, -5.4, 4.2, 2.2, 1.4, 0xcbd5e1);
      // Iconic LAKE KOMAN CAR & PASSENGER FERRY ("Berisha") gliding down the emerald gorge!
      b.box(0, 0.62, 1.8, 1.85, 0.65, 4.2, 0x1d4ed8); // blue steel hull
      b.box(0, 1.27, 1.5, 1.65, 0.85, 2.8, 0xf8fafc); // white passenger cabin
      b.box(0, 2.12, 0.8, 1.4, 0.65, 1.2, 0xf8fafc); // upper wheelhouse bridge
      b.box(0, 1.65, 2.94, 1.2, 0.35, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 }); // ferry bow lamps
      b.box(0, 0.64, 4.4, 1.2, 0.1, 1.6, 0xe0f2fe, { opacity: 0.78 }); // foaming white wake
      return true;
    }

    case 'al7apolloniatemple': {
      // Sun-drenched olive-clad acropolis hill overlooking Fier coastal plain
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      b.box(0, 0.65, -0.8, 10.6, 1.15, 8.6, 0x4d7c0f);
      // Stepped classical Greek limestone stylobate platform of the MONUMENT OF AGONOTHETES!
      const marble = 0xe7dcc8;
      const trim = 0xd6c3a5;
      b.box(-0.8, 1.8, -1.6, 7.6, 0.48, 5.2, trim);
      b.box(-0.8, 2.28, -1.6, 6.9, 0.42, 4.5, marble);
      // Iconic SIX FLUTED CORINTHIAN COLUMNS across the reconstructed Bouleuterion facade!
      for (const cx of [-3.5, -2.4, -1.3, -0.2, 0.9, 2.0]) {
        b.box(cx, 2.7, 0.25, 0.48, 3.9, 0.48, marble);
        b.box(cx, 6.6, 0.25, 0.68, 0.38, 0.68, trim); // ornate Corinthian capital
      }
      // Side sanctuary columns & carved stone cella wall ruins behind portico
      for (const cz of [-1.0, -2.4, -3.5]) {
        b.box(-3.5, 2.7, cz, 0.48, 3.6, 0.48, trim);
        b.box(2.0, 2.7, cz, 0.48, 2.6, 0.48, trim); // picturesque weathered half-columns
      }
      b.box(-0.8, 2.7, -3.6, 5.2, 2.5, 0.55, trim);
      // Iconic classical architrave & triangular Greek temple PEDIMENT crowning the six columns!
      b.box(-0.75, 6.98, 0.25, 6.6, 0.55, 0.85, marble);
      b.box(-0.75, 7.53, 0.25, 5.4, 0.52, 0.78, trim);
      b.box(-0.75, 8.05, 0.25, 3.6, 0.48, 0.72, marble);
      b.box(-0.75, 8.53, 0.25, 1.8, 0.42, 0.68, trim);
      // Right-Foreground: Semicircular stepped stone benches of the ROMAN ODEON!
      b.box(4.2, 0.65, 2.0, 3.2, 0.55, 3.0, trim);
      b.box(4.4, 1.2, 2.0, 2.5, 0.55, 2.4, marble);
      b.box(4.6, 1.75, 2.0, 1.6, 0.55, 1.6, trim);
      // Ancient Mediterranean olive trees & tall dark cypresses framing the acropolis
      for (const [cx, cy, cz] of [[-5.0, 1.8, 1.8], [-4.8, 1.8, -3.6], [4.6, 1.8, -3.0]]) {
        b.box(cx, cy, cz, 0.55, 2.6, 0.55, 0x14532d);
        b.box(cx, cy + 2.6, cz, 0.32, 0.85, 0.32, 0x166534);
      }
      return true;
    }

    case 'al7llogarapass': {
      // Dazzling cobalt & turquoise Ionian Sea Riviera cove gleaming far below!
      b.box(0, 0, 3.2, 13.0, 0.55, 5.4, 0x0284c7);
      b.box(0, 0.52, 3.4, 12.2, 0.12, 4.2, 0x22d3ee, { opacity: 0.75 });
      // Blinding white Palasë pebble beach curving at the foot of the cliffs!
      b.box(0, 0.55, 1.2, 12.4, 0.28, 1.6, 0xf8fafc);
      // Colossal sheer white-gray Ceraunian Mountain face soaring 1,027 m above the coast!
      b.box(0, 0.55, -2.4, 13.0, 2.4, 6.4, 0x94a3b8);
      b.box(-0.8, 2.95, -3.2, 11.4, 2.4, 4.8, 0xcbd5e1);
      b.box(-1.6, 5.35, -4.0, 9.2, 2.4, 3.4, 0x64748b);
      b.box(-2.4, 7.75, -4.4, 5.6, 1.65, 2.4, 0xe2e8f0); // high Çika mountain peak
      // Dramatic stacked ZIGZAG HAIRPIN SWITCHBACKS of Llogara Pass etched down the cliff!
      const road = 0x334155;
      const stripe = 0xfef08a;
      b.box(-1.2, 6.2, -2.2, 6.8, 0.32, 0.95, road); // upper pass rim road
      b.box(0.8, 4.6, -1.2, 7.6, 0.32, 0.95, road); // middle dramatic hairpin tier
      b.box(-1.4, 3.0, -0.2, 7.4, 0.32, 0.95, road); // lower cliffside switchback
      b.box(1.2, 1.5, 0.5, 6.8, 0.32, 0.95, road); // descent toward Palasë beach
      // Bright hairpin turn markers & tiny red tour car descending the pass!
      b.box(2.2, 4.92, -1.2, 0.85, 0.42, 0.52, 0xe11d48);
      b.box(-2.8, 6.52, -2.2, 0.6, 0.14, 0.14, stripe, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Signature wind-sculpted "PISHA FLAMUR" (Flag Pines) leaning along the top ridge!
      for (const [px, py, pz] of [[-4.8, 7.75, -4.2], [-2.0, 7.75, -3.6], [1.6, 5.35, -3.2], [4.6, 2.95, -2.4]]) {
        b.box(px, py, pz, 0.36, 1.5, 0.36, 0x78350f);
        b.box(px + 0.45, py + 1.35, pz, 1.45, 0.55, 0.85, 0x15803d); // wind-bent flag canopy
      }
      // Small white yacht anchored off the Ionian pebble beach
      b.box(3.6, 0.64, 4.2, 1.5, 0.32, 0.6, 0xf8fafc);
      b.box(3.6, 0.96, 4.2, 0.15, 1.0, 0.15, 0xe2e8f0);
      return true;
    }

    case 'al7korcecathedral': {
      // Korçë pedestrian cobbled boulevard & Old Bazaar plaza
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b);
      b.box(0, 0.65, 1.0, 11.8, 0.18, 9.4, 0x94a3b8);
      // Iconic pink-and-cream Neo-Byzantine RESURRECTION OF CHRIST CATHEDRAL!
      const roseStone = 0xfecdd3;
      const warmCream = 0xfef3c7;
      const terracotta = 0xc2410c;
      const copper = 0xb45309;
      // Monumental cruciform rose-stone cathedral nave
      b.box(0.6, 0.83, -1.6, 7.2, 3.6, 5.2, roseStone);
      b.box(0.6, 4.43, -1.6, 7.4, 0.55, 5.4, terracotta);
      // Arched entrance portico with warm golden interior glow
      b.box(0.6, 0.83, 1.2, 3.8, 2.8, 0.85, warmCream);
      for (const ax of [-0.4, 0.6, 1.6]) {
        b.box(ax, 1.1, 1.64, 0.62, 1.5, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Grand central Neo-Byzantine drum & gilded-terracotta dome!
      b.box(0.6, 4.98, -1.6, 3.1, 2.2, 3.1, warmCream);
      b.box(0.6, 7.18, -1.6, 3.3, 1.15, 3.3, terracotta);
      b.box(0.6, 8.33, -1.6, 2.1, 0.75, 2.1, copper);
      b.box(0.6, 9.08, -1.6, 0.22, 0.95, 0.22, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Symmetrical TWIN FRONT BELL TOWERS flanking the facade!
      for (const tx of [-2.4, 3.6]) {
        b.box(tx, 0.83, 0.75, 1.45, 5.6, 1.45, roseStone);
        b.box(tx, 6.43, 0.75, 1.55, 1.2, 1.55, warmCream);
        b.box(tx, 7.63, 0.75, 1.35, 0.95, 1.35, copper);
        b.box(tx, 8.58, 0.75, 0.18, 0.65, 0.18, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      }
      // Left-Foreground: Restored PAZARI I VJETËR (Old Cobblestone Bazaar) stone artisan inns!
      for (const [bx, bz, col] of [[-4.4, 2.6, 0xe7dcc8], [-4.4, 0.2, 0xfef3c7]]) {
        b.box(bx, 0.83, bz, 2.4, 2.1, 2.0, col);
        b.box(bx, 2.93, bz, 2.6, 0.85, 2.2, terracotta);
        b.box(bx + 1.22, 1.55, bz, 0.12, 0.7, 0.7, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Warm Ottoman bazaar boulevard lanterns
      for (const lx of [-2.2, 0.6, 3.4]) {
        b.box(lx, 0.83, 3.8, 0.16, 1.3, 0.16, 0x1e293b);
        b.box(lx, 2.13, 3.8, 0.3, 0.3, 0.3, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      return true;
    }

    case 'al7permetbenjabridge': {
      // Steaming milky-turquoise Lengarica River & geothermal mineral basin!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0d9488);
      b.box(0, 0.52, 0.6, 11.4, 0.14, 9.6, 0x5eead4, { emissive: 0x2dd4bf, emissiveIntensity: 0.45, opacity: 0.82 });
      // Sheer white-gray limestone walls of LENGARICA CANYON framing the background!
      b.box(-4.8, 0.55, -2.6, 3.6, 5.2, 6.2, 0x94a3b8);
      b.box(4.8, 0.55, -2.6, 3.6, 5.4, 6.2, 0x94a3b8);
      b.box(-5.0, 5.75, -3.2, 3.0, 1.8, 4.6, 0xcbd5e1);
      b.box(5.0, 5.75, -3.2, 3.0, 2.0, 4.6, 0xcbd5e1);
      b.box(-4.6, 0.55, 1.2, 2.6, 1.8, 3.2, 0x64748b);
      b.box(4.6, 0.55, 1.2, 2.6, 1.8, 3.2, 0x64748b);
      // Iconic 18th-century KATIU (BENJA) HUMPED SINGLE-ARCH OTTOMAN STONE BRIDGE!
      const stone = 0xe7dcc8;
      const archStone = 0xd6c3a5;
      // Left & right cobbled stone approaches
      b.box(-4.2, 2.0, 0.2, 2.2, 0.65, 1.4, stone);
      b.box(4.2, 2.0, 0.2, 2.2, 0.65, 1.4, stone);
      // Soaring slender humped arch rising gracefully over the canyon mouth!
      b.box(-2.4, 2.8, 0.2, 1.8, 0.68, 1.35, archStone);
      b.box(2.4, 2.8, 0.2, 1.8, 0.68, 1.35, archStone);
      b.box(-1.1, 3.55, 0.2, 1.5, 0.68, 1.35, stone);
      b.box(1.1, 3.55, 0.2, 1.5, 0.68, 1.35, stone);
      b.box(0, 3.95, 0.2, 1.6, 0.72, 1.35, stone); // sleek pointed Ottoman keystone crown
      // Low cobbled stone bridge abutments anchoring into canyon boulders
      b.box(-3.5, 0.55, 0.2, 1.2, 1.65, 1.65, archStone);
      b.box(3.5, 0.55, 0.2, 1.2, 1.65, 1.65, archStone);
      // Natural stacked river-boulder BENJA GEOTHERMAL THERMAL POOLS glowing cyan in foreground!
      for (const [px, pz, pw] of [[-1.8, 3.4, 3.2], [2.4, 3.2, 3.0]]) {
        b.box(px, 0.55, pz, pw, 0.52, 2.4, 0xa8a29e); // circular stacked boulder rim
        b.box(px, 0.85, pz, pw - 0.6, 0.28, 1.8, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.78, opacity: 0.9 });
        // Floating translucent geothermal mist wisps rising above the warm 28°C pools!
        b.box(px, 1.45, pz, pw * 0.55, 0.42, 0.85, 0xf0f9ff, { opacity: 0.55 });
      }
      return true;
    }

    case 'al7portopalermo': {
      // Crystal-clear cobalt & turquoise waters of Porto Palermo Bay on the Ionian Riviera!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 0.2, 12.2, 0.12, 10.6, 0x22d3ee, { opacity: 0.72 });
      // Narrow stone causeway spit linking the mainland headland to the peninsula island
      b.box(0, 0.55, 4.4, 1.8, 0.45, 3.2, 0xcbd5e1);
      // Rocky olive-dotted peninsula island cradling Ali Pasha's fortress
      b.box(0, 0.55, -0.4, 8.6, 1.35, 7.6, 0x94a3b8);
      b.box(0, 1.9, -0.4, 7.4, 0.42, 6.4, 0x65a30d);
      // ICONIC TRIANGULAR LIMESTONE SEA FORTRESS OF PORTO PALERMO!
      const fortStone = 0xe7dcc8;
      const bastion = 0xd6c3a5;
      // Stepped equilateral-triangle main citadel body (broad south base narrowing to north point)
      b.box(0, 2.32, 0.6, 5.8, 2.6, 2.2, fortStone);
      b.box(0, 2.32, -1.1, 4.0, 2.6, 1.6, fortStone);
      b.box(0, 2.32, -2.5, 2.2, 2.6, 1.4, fortStone);
      // Three signature projecting PENTAGONAL CORNER ARTILLERY BASTIONS!
      b.box(-2.9, 2.32, 1.4, 1.85, 2.75, 1.85, bastion); // southwest sea bastion
      b.box(2.9, 2.32, 1.4, 1.85, 2.75, 1.85, bastion); // southeast sea bastion
      b.box(0, 2.32, -3.4, 1.95, 2.75, 1.85, bastion); // northern apex sea bastion
      // Rooftop defensive parapet & central raised hexagonal skylight watch-terrace
      b.box(0, 4.92, -0.2, 3.0, 0.85, 2.6, 0xcbd5e1);
      b.box(0, 5.77, -0.2, 1.8, 0.45, 1.6, 0x94a3b8);
      // Dark artillery cannon embrasures along the thick walls
      for (const ex of [-1.6, 0.0, 1.6]) {
        b.box(ex, 3.8, 1.74, 0.42, 0.48, 0.14, 0x1e293b);
      }
      // Mediterranean olive trees on the peninsula & white sailboat in the sheltered bay
      for (const [tx, tz] of [[-3.4, -1.4], [3.5, -1.2], [2.4, -2.8]]) {
        b.box(tx, 2.32, tz, 0.95, 1.15, 0.95, 0x4d7c0f);
      }
      b.box(-4.6, 0.64, 3.6, 1.6, 0.35, 0.65, 0xf8fafc);
      b.box(-4.6, 0.99, 3.6, 0.14, 1.35, 0.14, 0xe2e8f0);
      return true;
    }

    // ==========================================
    // 🇪🇪 ESTONIA (+8)
    // ==========================================
    case 'ee7haapsalukuursaal': {
      // Calm shimmering Baltic water of Haapsalu Bay in foreground
      b.box(0, 0, 2.8, 13.0, 0.55, 5.8, 0x0284c7);
      b.box(0, 0.52, 3.0, 12.2, 0.1, 4.6, 0x38bdf8, { opacity: 0.72 });
      // Seaside stone & timber promenade quay
      b.box(0, 0, -2.0, 13.0, 1.05, 6.8, 0x64748b);
      b.box(0, 1.05, -0.4, 12.4, 0.18, 3.2, 0xe2e8f0);
      // Foreground-Left: Iconic 1898 HAAPSALU WOODEN KUURSAAL PAVILION in cream & mint timber lace!
      const cream = 0xfef3c7;
      const mint = 0x5eead4;
      const darkRoof = 0x334155;
      b.box(-2.2, 1.23, 0.6, 5.4, 2.25, 3.0, cream);
      // Tall glowing veranda glass panes & lacy mint fretwork trim facing the sea
      for (const gx of [-4.0, -2.8, -1.6, -0.4]) {
        b.box(gx, 1.65, 2.12, 0.85, 1.35, 0.14, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      }
      b.box(-2.2, 3.48, 0.6, 5.7, 0.32, 3.3, mint); // ornate wooden lace frieze
      b.box(-2.2, 3.8, 0.6, 5.2, 1.15, 2.8, darkRoof);
      // Central ornate fretwork resort cupola & turret spire crowning the Kuursaal!
      b.box(-2.2, 4.95, 0.6, 2.2, 1.25, 1.8, cream);
      b.box(-2.2, 6.2, 0.6, 2.35, 0.75, 1.95, mint);
      b.box(-2.2, 6.95, 0.6, 0.25, 0.9, 0.25, 0xfacc15);
      // Back-Right: 13th-century HAAPSALU EPISCOPAL CASTLE limestone ruins & 38 m Watchtower!
      b.box(3.2, 1.23, -3.0, 5.4, 2.6, 4.0, 0xa8a29e);
      b.box(3.2, 3.83, -3.0, 4.8, 1.4, 3.2, 0xcbd5e1); // cathedral nave wall
      b.box(4.6, 1.23, -2.4, 1.65, 6.4, 1.65, 0xd6d3d1); // iconic tall Episcopal Castle Watchtower
      b.box(4.6, 7.63, -2.4, 1.85, 1.15, 1.85, 0x991b1b); // conical red-tile belfry roof
      // Tchaikovsky's seaside stone bench & wooden spa pier
      b.box(2.6, 1.23, 0.8, 1.4, 0.55, 0.6, 0xf8fafc);
      b.box(-4.8, 0.65, 3.8, 1.2, 0.35, 2.8, 0x92400e);
      return true;
    }

    case 'ee7rummuquarry': {
      // Crystal-clear electric turquoise groundwater lagoon of Rummu Quarry!
      b.box(0, 0, 1.2, 13.0, 0.55, 9.2, 0x0891b2);
      b.box(0, 0.52, 1.4, 12.2, 0.14, 8.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.55, opacity: 0.8 });
      // Back-Right: Iconic surreal fluted chalk-white 70 m LIMESTONE SPOIL MOUNTAIN ("Ash Hill")!
      const chalk = 0xe2e8f0;
      const paleAsh = 0xcbd5e1;
      const shadowAsh = 0x94a3b8;
      b.box(2.6, 0.55, -3.0, 7.8, 2.2, 5.4, shadowAsh);
      b.box(2.8, 2.75, -3.2, 6.4, 2.1, 4.4, paleAsh);
      b.box(3.0, 4.85, -3.4, 4.8, 2.0, 3.4, chalk);
      b.box(3.2, 6.85, -3.6, 3.0, 1.6, 2.2, 0xf8fafc);
      // Eroded rain-carved flutes streaking down the bright quarry mountain face
      for (const fx of [0.6, 2.0, 3.4, 4.8]) {
        b.box(fx, 1.4, -0.9, 0.45, 3.6, 0.55, shadowAsh);
      }
      // Left-Foreground: Iconic HALF-SUBMERGED CONCRETE QUARRY RUINS rising straight out of the lagoon!
      b.box(-2.4, 0.45, 1.2, 4.4, 2.1, 2.8, 0x94a3b8); // flooded main workshop block
      b.box(-2.4, 2.55, 1.2, 4.5, 0.32, 2.9, 0x64748b); // weathered concrete roof slab
      // Empty dark hollow window bays just above the turquoise water surface
      for (const wx of [-3.6, -2.4, -1.2]) {
        b.box(wx, 1.25, 2.62, 0.72, 0.85, 0.16, 0x1e293b);
      }
      // Secondary half-drowned guard watchtower & protruding concrete wall posts in the water!
      b.box(-4.6, 0.45, -1.2, 1.6, 2.8, 1.6, 0x64748b);
      b.box(-4.6, 3.25, -1.2, 1.75, 0.35, 1.75, 0x475569);
      for (const [px, pz] of [[0.6, 2.6], [1.8, 3.2], [3.0, 3.6]]) {
        b.box(px, 0.55, pz, 0.32, 1.15, 0.32, 0x94a3b8); // drowned fence pilings
      }
      // Bright yellow kayak gliding beside the sunken quarry ruins
      b.box(1.4, 0.65, 1.2, 1.65, 0.25, 0.55, 0xfacc15);
      return true;
    }

    case 'ee7viljandibridge': {
      // Deep maple-shaded green castle moat ravine & distant glimmer of Lake Viljandi
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      b.box(-4.2, 0.52, 4.0, 4.4, 0.12, 3.2, 0x0284c7); // Lake Viljandi shoreline peek
      // Two steep emerald Castle Hills separated by the dramatic medieval moat valley!
      b.box(-4.4, 0.55, -0.4, 4.0, 3.4, 9.2, 0x16a34a); // western hill abutment
      b.box(4.2, 0.55, -0.6, 4.4, 3.6, 9.4, 0x16a34a); // eastern Livonian Ordensburg hill
      // Right Hilltop: Dramatic red-brick & fieldstone ruins of 1224 VILJANDI LIVONIAN CASTLE!
      b.box(4.2, 4.15, -2.0, 3.6, 2.8, 3.4, 0x991b1b); // weathered brick Ordensburg bastion
      b.box(4.2, 6.95, -2.0, 2.2, 1.1, 2.4, 0xb91c1c); // jagged medieval gable ruin
      b.box(2.8, 4.15, -0.6, 1.1, 3.2, 1.1, 0xa8a29e); // fieldstone gate turret
      // Centerpiece: Iconic 1879 BRIGHT CRIMSON VILJANDI SUSPENSION BRIDGE spanning the ravine!
      const crimson = 0xdc2626;
      const darkSteel = 0x7f1d1d;
      const deckWood = 0x92400e;
      // Twin tall crimson iron portal pylons standing on opposite hill crests
      for (const px of [-2.8, 2.6]) {
        b.box(px, 3.95, 1.8, 0.42, 3.6, 0.42, crimson);
        b.box(px, 3.95, 0.2, 0.42, 3.6, 0.42, crimson);
        b.box(px, 7.2, 1.0, 0.45, 0.45, 2.1, crimson); // ornate arched portal lintel
        b.box(px, 7.65, 1.0, 0.35, 0.45, 0.35, 0xfacc15); // decorative portal finial
      }
      // Suspended timber walkway deck & crimson railings crossing 15 m above the ravine
      b.box(-0.1, 3.95, 1.0, 6.2, 0.32, 1.45, deckWood);
      b.box(-0.1, 4.27, 1.68, 6.2, 0.55, 0.14, crimson);
      b.box(-0.1, 4.27, 0.32, 6.2, 0.55, 0.14, crimson);
      // Graceful catenary suspension cable stepping down toward bridge midpoint + vertical hangers!
      for (const [cx, cy] of [[-1.9, 6.2], [-1.0, 5.4], [-0.1, 5.05], [0.8, 5.4], [1.7, 6.2]]) {
        b.box(cx, cy, 1.72, 0.92, 0.18, 0.14, darkSteel);
        b.box(cx, cy, 0.28, 0.92, 0.18, 0.14, darkSteel);
        b.box(cx, 4.27, 1.72, 0.1, cy - 4.27, 0.1, darkSteel);
        b.box(cx, 4.27, 0.28, 0.1, cy - 4.27, 0.1, darkSteel);
      }
      // Autumn golden maple & oak trees growing up from the deep moat floor
      for (const [tx, tz, col] of [[-0.6, -2.6, 0xf59e0b], [0.8, 3.4, 0xd97706], [-4.8, -3.2, 0x15803d]]) {
        b.box(tx, 0.55, tz, 0.45, 1.8, 0.45, 0x78350f);
        b.box(tx, 2.35, tz, 1.9, 1.5, 1.9, col);
      }
      return true;
    }

    case 'ee7hiiumaakopu': {
      // Highest forested sand dune of Hiiumaa Island rising above Baltic pine canopy
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, 0, 9.6, 1.35, 8.8, 0x166534);
      b.box(0, 2.0, 0, 6.8, 0.75, 6.2, 0x65a30d);
      // ICONIC 1531 KÕPU ANCIENT STONE LIGHTHOUSE — square prism with 4 massive stepped buttresses!
      const whiteLime = 0xf8fafc;
      const trim = 0xe2e8f0;
      const darkRed = 0xb91c1c;
      // Central massive solid square limestone shaft
      b.box(0, 2.75, 0, 2.75, 8.2, 2.75, whiteLime);
      // Four gigantic cross-shaped stepped masonry buttresses anchoring all 4 sides!
      for (const [bx, bz, sx, sz] of [
        [2.05, 0, 1.45, 1.35],
        [-2.05, 0, 1.45, 1.35],
        [0, 2.05, 1.35, 1.45],
        [0, -2.05, 1.35, 1.45],
      ]) {
        b.box(bx, 2.75, bz, sx, 4.2, sz, trim); // lower wide buttress tier
        b.box(bx * 0.85, 6.95, bz * 0.85, sx * 0.78, 2.6, sz * 0.78, whiteLime); // stepped upper buttress tier
      }
      // Historic exterior climbing stair landing along front buttress
      b.box(0.8, 2.75, 2.45, 0.7, 2.2, 0.5, 0x94a3b8);
      // Upper observation deck gallery & blazing crimson-capped maritime lantern room!
      b.box(0, 10.95, 0, 3.1, 0.45, 3.1, 0x1e293b); // iron parapet gallery
      b.box(0, 11.4, 0, 1.95, 1.55, 1.95, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 }); // glowing Fresnel beacon
      b.box(0, 12.95, 0, 2.2, 0.85, 2.2, darkRed); // iconic red-painted lantern cupola
      b.box(0, 13.8, 0, 1.2, 0.6, 1.2, darkRed);
      b.box(0, 14.4, 0, 0.2, 0.8, 0.2, 0xe2e8f0);
      // Fragrant Hiiumaa island Scots pines ringing the hilltop
      for (const [px, pz] of [[-4.8, -3.4], [-4.4, 3.6], [4.8, -3.2], [4.6, 3.4], [-5.2, 0.4], [5.2, 0.2]]) {
        b.box(px, 0.65, pz, 0.42, 1.6, 0.42, 0x92400e);
        b.box(px, 2.25, pz, 1.45, 1.65, 1.45, 0x14532d);
        b.box(px, 3.9, pz, 0.85, 0.95, 0.85, 0x166534);
      }
      return true;
    }

    case 'ee7soomaafloodforest': {
      // Mirror-still Fifth-Season spring meltwater flooding the entire Soomaa forest floor!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 0, 12.4, 0.14, 11.0, 0x38bdf8, { opacity: 0.72 });
      // Floating dark peat-moss bog hummocks peeking above the glassy floodwater
      b.box(-3.6, 0.55, -2.6, 4.2, 0.48, 3.6, 0x65a30d);
      b.box(3.8, 0.55, -2.4, 3.8, 0.45, 3.4, 0x854d0e); // golden peat bog moss
      // Iconic flooded silver BIRCH & ALDER TREES rising directly out of the mirror water!
      for (const [tx, tz, th, leafCol] of [
        [-4.4, 1.6, 4.2, 0x22c55e],
        [-2.8, -2.8, 4.6, 0x16a34a],
        [-0.4, -3.6, 4.0, 0x4ade80],
        [3.6, -2.6, 4.4, 0x15803d],
        [4.8, 1.4, 3.8, 0x22c55e],
      ]) {
        b.box(tx, 0.55, tz, 0.36, th, 0.36, 0xf1f5f9); // pale white silver-birch trunk
        b.box(tx, 0.55 + th * 0.65, tz, 1.9, 1.65, 1.8, leafCol);
        b.box(tx, 0.55 + th * 0.95, tz, 1.15, 0.9, 1.15, 0x86efac);
      }
      // Raised wooden Soomaa bog boardwalk curving above the flooded meadow & rustic timber sauna cabin!
      b.box(-3.4, 1.1, 3.6, 4.4, 0.22, 1.05, 0xa16207);
      b.box(-1.6, 1.1, 1.8, 1.05, 0.22, 4.2, 0xa16207);
      b.box(3.8, 1.0, -2.4, 2.4, 1.45, 2.0, 0x78350f); // flooded riverside wooden shelter cabin
      b.box(3.8, 2.45, -2.4, 2.65, 0.85, 2.25, 0x451a03);
      b.box(3.8, 1.55, -1.36, 0.5, 0.5, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Centerpiece: Hand-carved UNESCO aspen HAABJAS DUGOUT CANOE gliding between the trunks!
      b.box(0.8, 0.66, 2.2, 3.4, 0.38, 0.85, 0x92400e); // flared dugout hull
      b.box(0.8, 0.82, 2.2, 2.4, 0.22, 0.58, 0xd97706); // hollow carved interior
      b.box(0.8, 1.04, 2.2, 0.45, 0.72, 0.42, 0xe11d48); // paddler in bright red jacket
      b.box(1.1, 0.95, 2.68, 0.14, 0.95, 0.14, 0xfef3c7); // wooden canoe paddle dipping in water
      return true;
    }

    case 'ee7taevaskojacliffs': {
      // Winding glassy amber-blue Ahja River slicing beneath Suur Taevaskoda!
      b.box(0, 0, 1.8, 13.0, 0.55, 7.8, 0x0369a1);
      b.box(0, 0.52, 2.2, 12.2, 0.12, 6.2, 0x38bdf8, { opacity: 0.72 });
      // Foreground emerald riverside meadow bank
      b.box(0, 0.55, 4.6, 13.0, 0.65, 2.4, 0x15803d);
      // ICONIC 22.5 m SUUR TAEVASKODA ("Great Hall of Heaven") RED DEVONIAN SANDSTONE CLIFF!
      const sandstoneRed = 0xc2410c;
      const sandstoneOchre = 0xd97706;
      const sandstonePale = 0xf59e0b;
      b.box(0, 0.55, -2.6, 12.2, 2.4, 5.4, sandstoneRed); // lower warm terracotta stratum
      b.box(-0.2, 2.95, -2.8, 11.6, 2.2, 5.0, sandstoneOchre); // middle glowing golden stratum
      b.box(0.2, 5.15, -3.0, 11.2, 1.8, 4.6, sandstonePale); // upper sunlit sandstone ledge
      b.box(0, 6.95, -3.2, 11.8, 0.65, 4.8, 0x15803d); // mossy forest floor atop the precipice
      // Carved sandstone overhang & sacred EMALÄTE ("Mother Spring") cave gushing silver water!
      b.box(3.4, 0.85, -0.05, 1.8, 1.65, 0.85, 0x1e293b); // dark cave mouth
      b.box(3.4, 0.62, 0.85, 1.15, 0.25, 1.6, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.75 }); // sparkling spring outflow
      // Tall straight Estonian Scots pines crowning the top of the red sandstone cliff!
      for (const [px, pz, ph] of [[-4.4, -3.2, 3.0], [-2.0, -3.6, 3.4], [0.6, -3.2, 3.2], [3.2, -3.5, 2.9], [4.8, -2.8, 2.7]]) {
        b.box(px, 7.6, pz, 0.36, ph, 0.36, 0x92400e);
        b.box(px, 7.6 + ph * 0.65, pz, 1.55, 1.4, 1.55, 0x14532d);
        b.box(px, 7.6 + ph * 1.0, pz, 0.9, 0.85, 0.9, 0x166534);
      }
      // Rustic arched timber footbridge crossing the Ahja River in the foreground
      b.box(-1.8, 1.15, 2.4, 1.45, 0.28, 5.2, 0x92400e);
      b.box(-2.45, 1.43, 2.4, 0.14, 0.55, 5.2, 0x78350f);
      b.box(-1.15, 1.43, 2.4, 0.14, 0.55, 5.2, 0x78350f);
      return true;
    }

    case 'ee7kihnulighthouse': {
      // Sparkling Gulf of Riga waters framing Pitkänä Cape on Kihnu Island
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 2.2, 12.2, 0.12, 7.0, 0x38bdf8, { opacity: 0.72 });
      // Narrow sandy & pine-dotted Pitkänä Cape spit
      b.box(0, 0.55, -1.0, 9.6, 0.85, 7.8, 0xfde68a); // pale Baltic sand rim
      b.box(0, 1.4, -1.2, 8.2, 0.45, 6.4, 0x16a34a); // green island pasture
      // ICONIC 1865 KIHNU WHITE CAST-IRON LIGHTHOUSE (tapered Gordon-system cylinder)!
      const white = 0xf8fafc;
      const trim = 0xe2e8f0;
      b.box(-1.2, 1.85, -1.4, 2.35, 1.2, 2.35, 0x94a3b8); // granite octagonal plinth
      b.box(-1.2, 3.05, -1.4, 1.9, 3.2, 1.9, white); // lower tapered cast-iron shaft
      b.box(-1.2, 6.25, -1.4, 1.55, 3.0, 1.55, trim); // middle tapered shaft
      b.box(-1.2, 9.25, -1.4, 1.25, 2.4, 1.25, white); // upper tapered shaft
      b.box(-1.2, 11.65, -1.4, 1.95, 0.35, 1.95, 0x1e293b); // black cast-iron watch gallery
      b.box(-1.2, 12.0, -1.4, 1.15, 1.25, 1.15, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 }); // glowing lantern
      b.box(-1.2, 13.25, -1.4, 1.35, 0.75, 1.35, 0xe11d48); // crisp crimson dome cap
      b.box(-1.2, 14.0, -1.4, 0.2, 0.65, 0.2, 0xf8fafc);
      // Right side: Traditional KIHNU UNESCO FOLK ISLAND HOMESTEAD & vibrant striped skirt textile banners!
      b.box(2.6, 1.85, 0.2, 2.8, 1.65, 2.2, 0xb91c1c); // traditional Baltic red timber cottage
      b.box(2.6, 3.5, 0.2, 3.1, 0.95, 2.45, 0x334155); // steep dark shingle roof
      b.box(2.6, 2.45, 1.32, 0.7, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Vibrant red-yellow-blue Kihnu kördid (striped folk skirt) drying rack celebrating UNESCO heritage!
      b.box(2.6, 1.85, 2.2, 1.8, 0.25, 0.22, 0x78350f);
      b.box(2.1, 1.95, 2.2, 0.45, 0.8, 0.16, 0xe11d48);
      b.box(2.6, 1.95, 2.2, 0.45, 0.8, 0.16, 0xf59e0b);
      b.box(3.1, 1.95, 2.2, 0.45, 0.8, 0.16, 0x2563eb);
      // Coastal island pines
      for (const [px, pz] of [[-4.0, -3.0], [3.6, -3.0], [-3.8, 1.2]]) {
        b.box(px, 1.85, pz, 0.95, 1.65, 0.95, 0x14532d);
        b.box(px, 3.5, pz, 0.55, 0.85, 0.55, 0x166534);
      }
      return true;
    }

    case 'ee7rakverefortress': {
      // Long green glacial esker ridge of Vallimägi Hill rising over Rakvere!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, -0.4, 11.2, 1.65, 8.2, 0x16a34a);
      b.box(0, 2.3, -0.6, 9.6, 0.95, 6.4, 0x22c55e);
      // Left-Center: 13th-century RAKVERE MEDIEVAL LIMESTONE CONVENT FORTRESS!
      const lime = 0xd6d3d1;
      const darkLime = 0xa8a29e;
      const tileRed = 0x991b1b;
      // Outer limestone curtain walls & courtyard enclosure
      b.box(-1.6, 3.25, -0.8, 6.2, 2.5, 4.8, lime);
      b.box(-1.6, 3.45, -0.8, 4.6, 2.35, 3.2, 0x78716c); // recessed cobbled medieval courtyard
      // Main restored northern convent hall with steep terracotta gable roof
      b.box(-1.6, 5.75, -2.5, 5.4, 1.5, 1.7, darkLime);
      b.box(-1.6, 7.25, -2.5, 5.6, 1.05, 1.85, tileRed);
      // Twin iconic corner watchtowers crowned with conical red-tile roofs!
      b.box(-4.4, 3.25, 1.2, 1.65, 4.6, 1.65, lime);
      b.box(-4.4, 7.85, 1.2, 1.85, 1.35, 1.85, tileRed);
      b.box(-4.4, 9.2, 1.2, 0.9, 0.75, 0.9, 0x7f1d1d);
      b.box(1.2, 3.25, -2.8, 1.55, 4.2, 1.55, darkLime);
      b.box(1.2, 7.45, -2.8, 1.75, 1.2, 1.75, tileRed);
      // Medieval courtyard banner flag flying from the keep
      b.box(-4.4, 9.95, 1.2, 0.16, 1.15, 0.16, 0xf8fafc);
      b.box(-4.0, 10.65, 1.2, 0.72, 0.42, 0.1, 0x2563eb);
      // Right-Foreground Ridge: Monumental 7-meter bronze TARVAS (WILD AUROCHS) STATUE on granite plinth!
      b.box(3.8, 3.25, 1.4, 2.8, 0.85, 1.6, 0x64748b); // granite pedestal
      b.box(3.8, 4.1, 1.4, 2.2, 1.35, 0.95, 0x451a03); // powerful bronze aurochs torso
      b.box(2.9, 4.5, 1.4, 0.9, 1.15, 0.85, 0x78350f); // massive bronze shoulders & head
      b.box(2.45, 5.4, 1.05, 0.32, 0.75, 0.18, 0xd97706); // swept bronze left horn
      b.box(2.45, 5.4, 1.75, 0.32, 0.75, 0.18, 0xd97706); // swept bronze right horn
      return true;
    }

    // ==========================================
    // 🇱🇻 LATVIA (+8)
    // ==========================================
    case 'lv7capekolka': {
      // Dramatic meeting of TWO SEAS: Deep sapphire Baltic Sea (left) colliding with teal Gulf of Riga (right)!
      b.box(-3.25, 0, 0, 6.5, 0.55, 11.8, 0x1d4ed8); // open Baltic Sea
      b.box(3.25, 0, 0, 6.5, 0.55, 11.8, 0x0d9488); // Gulf of Riga
      // Foaming white cross-sea collision line curling out along the submerged reef!
      for (const [fx, fz] of [[0, 1.8], [0.2, 2.8], [-0.2, 3.8], [0.1, 4.8]]) {
        b.box(fx, 0.56, fz, 1.35, 0.2, 0.85, 0xf8fafc, { opacity: 0.88 });
      }
      // Iconic sharp triangular golden SANDSPIT HORN of Cape Kolka pointing into the waves!
      const sand = 0xfde68a;
      b.box(0, 0.55, -3.4, 8.8, 0.58, 4.4, sand);
      b.box(0, 0.55, -0.6, 5.4, 0.52, 2.2, sand);
      b.box(0, 0.55, 0.9, 2.6, 0.46, 1.4, sand);
      b.box(0, 0.55, 1.8, 1.1, 0.38, 0.9, sand); // sharp sandspit tip
      // Slītere National Park windswept coastal pine forest crowning the sandspit base
      b.box(0, 1.13, -3.6, 7.6, 0.38, 3.4, 0x15803d);
      for (const [px, pz, ph] of [[-3.2, -3.8, 2.6], [-1.4, -4.2, 3.0], [1.4, -3.8, 2.8], [3.2, -3.4, 2.4], [-2.0, -2.0, 2.2]]) {
        b.box(px, 1.5, pz, 0.34, ph, 0.34, 0x92400e);
        b.box(px + 0.25, 1.5 + ph * 0.7, pz, 1.5, 1.25, 1.4, 0x14532d);
      }
      // Wooden coastal birdwatching tower on the dunes
      b.box(2.0, 1.5, -1.8, 1.15, 2.6, 1.15, 0x92400e);
      b.box(2.0, 4.1, -1.8, 1.45, 0.45, 1.45, 0x78350f);
      // Iconic 1884 OFFSHORE KOLKA LIGHTHOUSE standing on its artificial stone island out in the reef!
      b.box(0, 0.55, 4.8, 2.1, 0.65, 2.1, 0x64748b);
      b.box(0, 1.2, 4.8, 0.95, 2.4, 0.95, 0xdc2626); // bright red octagonal iron tower
      b.box(0, 3.6, 4.8, 1.15, 0.35, 1.15, 0xf8fafc);
      b.box(0, 3.95, 4.8, 0.75, 0.75, 0.75, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      return true;
    }

    case 'lv7liepajakarosta': {
      // Rolling Baltic surf crashing onto Liepāja's powdery amber dune beach!
      b.box(0, 0, 2.6, 13.0, 0.55, 6.2, 0x0369a1);
      b.box(0, 0.52, 3.0, 12.2, 0.14, 4.8, 0x38bdf8, { opacity: 0.74 });
      b.box(0, 0.56, 0.6, 12.6, 0.14, 0.95, 0xf0f9ff, { opacity: 0.85 }); // foaming Baltic wave line
      // Golden sandy dune bluff & pine-topped coast behind the forts
      b.box(0, 0.55, -2.6, 13.0, 1.35, 5.8, 0xfde68a);
      b.box(0, 1.9, -3.8, 13.0, 1.05, 3.4, 0x15803d);
      // Iconic TILTED & SEA-ERODED 1906 TSARIST CONCRETE SEA FORTS sliding into the Baltic!
      const concrete = 0x64748b;
      const darkConc = 0x475569;
      // Colossal main artillery casemate bunker sitting dramatically on the waterline
      b.box(-2.2, 0.65, 0.6, 4.6, 2.65, 3.2, concrete);
      b.box(-2.2, 3.3, 0.6, 4.8, 0.45, 3.4, darkConc); // reinforced concrete blast roof
      b.box(-3.2, 1.3, 2.24, 1.2, 1.15, 0.2, 0x0f172a); // dark sea-facing casemate embrasure
      b.box(-1.2, 1.3, 2.24, 1.2, 1.15, 0.2, 0x0f172a);
      // Collapsed stepped sea-battered concrete monoliths jutting straight out of the foaming surf!
      b.box(2.6, 0.45, 2.6, 3.2, 1.95, 2.4, darkConc);
      b.box(3.4, 2.4, 2.2, 2.2, 0.95, 1.8, concrete); // tilted upper slab
      b.box(-4.6, 0.45, 3.4, 2.2, 1.35, 1.9, darkConc);
      // Glowing golden BALTIC AMBER nuggets sparkling along the sandy shoreline!
      for (const [ax, az] of [[0.6, 0.4], [1.8, 0.2], [4.4, 0.5], [-0.4, -0.4]]) {
        b.box(ax, 1.9, az - 1.2, 0.35, 0.22, 0.35, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.75 });
      }
      // Wind-bent Baltic pines along the upper dune ridge
      for (const [px, pz] of [[-4.8, -4.0], [-1.8, -4.2], [1.6, -3.8], [4.8, -4.0]]) {
        b.box(px, 2.95, pz, 0.36, 1.65, 0.36, 0x78350f);
        b.box(px, 4.6, pz, 1.55, 1.25, 1.45, 0x14532d);
      }
      return true;
    }

    case 'lv7siguldacablecar': {
      // Winding Gauja River cutting through the golden-autumn primeval valley!
      b.box(0, 0, 1.8, 13.0, 0.55, 7.6, 0x0369a1);
      b.box(0, 0.52, 2.0, 12.2, 0.12, 6.0, 0x38bdf8, { opacity: 0.72 });
      // Left & Right steep forested valley bluffs (Sigulda & Krimulda) glowing with autumn foliage!
      b.box(-4.6, 0.55, -1.0, 3.8, 4.4, 9.6, 0x15803d);
      b.box(4.6, 0.55, -1.0, 3.8, 4.6, 9.6, 0x166534);
      // Center-Back: Iconic red-sandstone cliff & cavern arch of GUTMANIS CAVE!
      b.box(-1.6, 0.55, -3.2, 5.4, 4.2, 4.0, 0xc2410c); // warm Devonian red sandstone outcrop
      b.box(-1.6, 4.75, -3.4, 5.6, 0.85, 4.2, 0xd97706); // golden autumn trees atop the cave
      b.box(-1.6, 0.65, -1.15, 2.6, 2.25, 0.9, 0x1e293b); // deep wide grotto mouth of Gutmanis Cave
      b.box(-1.6, 0.6, -0.1, 1.2, 0.18, 2.0, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.65 }); // clear spring stream
      // Twin Mid-Century 1969 CABLE CAR STATIONS perched on opposite valley rims!
      b.box(-4.6, 4.95, 1.0, 2.2, 2.2, 2.4, 0xe2e8f0);
      b.box(-4.6, 7.15, 1.0, 2.4, 0.45, 2.6, 0x1d4ed8);
      b.box(4.6, 5.15, 1.0, 2.2, 2.2, 2.4, 0xe2e8f0);
      b.box(4.6, 7.35, 1.0, 2.4, 0.45, 2.6, 0x1d4ed8);
      // High-altitude steel traction cable spanning 43 m above the Gauja canyon!
      b.box(0, 6.85, 1.0, 8.8, 0.16, 0.16, 0x334155);
      // Iconic bright YELLOW-AND-BLUE SIGULDA AERIAL CABLE CAR suspended mid-valley!
      b.box(0.4, 6.1, 1.0, 0.24, 0.8, 0.24, 0x1e293b); // suspension hanger arm
      b.box(0.4, 4.95, 1.0, 2.0, 1.15, 1.15, 0xfacc15); // cheerful yellow gondola body
      b.box(0.4, 4.95, 1.0, 2.05, 0.35, 1.2, 0x2563eb); // blue stripe
      b.box(0.4, 5.45, 1.58, 1.45, 0.45, 0.12, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.55 });
      // Golden-autumn Vidzeme maple & birch crowns across both slopes
      for (const [tx, ty, tz, col] of [
        [-4.8, 4.95, -2.6, 0xf59e0b], [4.6, 5.15, -2.8, 0xea580c],
        [-3.4, 4.95, 3.2, 0xfacc15], [3.6, 5.15, 3.2, 0xd97706],
      ]) {
        b.box(tx, ty, tz, 1.65, 1.55, 1.65, col);
      }
      return true;
    }

    case 'lv7bauskacastle': {
      // Dramatic V-shaped confluence of the Mūsa (front) and Mēmele (back) rivers meeting to form Lielupe!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 0, 12.2, 0.12, 10.6, 0x38bdf8, { opacity: 0.72 });
      // Razor-narrow elevated rocky peninsula wedged straight between the two rivers!
      b.box(0.4, 0.55, 0.0, 11.4, 1.55, 5.0, 0x15803d);
      b.box(0.8, 2.1, 0.0, 9.8, 0.65, 4.2, 0x65a30d);
      // Left Half: Rugged 1443 LIVONIAN ORDER MEDIEVAL STONE CASTLE RUINS & tall watchtower!
      const ruinStone = 0xa8a29e;
      const darkStone = 0x78716c;
      b.box(-2.4, 2.75, 0.0, 3.6, 2.4, 3.2, ruinStone);
      b.box(-3.8, 2.75, 0.0, 1.55, 4.8, 1.55, darkStone); // tall western medieval lookout tower
      b.box(-3.8, 7.55, 0.0, 1.7, 0.45, 1.7, ruinStone); // open crenellated lookout terrace
      b.box(-1.8, 5.15, -1.1, 2.2, 1.05, 0.55, darkStone); // jagged medieval ruin silhouette
      // Right Half: Gleaming white 1596 COURLAND DUCAL RENAISSANCE PALACE with steep terracotta roofs!
      const white = 0xf8fafc;
      const terracotta = 0xb91c1c;
      b.box(2.2, 2.75, 0.0, 5.2, 2.9, 3.4, white);
      // Signature black-and-white Mannerist sgraffito band & glowing Renaissance windows
      b.box(2.2, 5.3, 1.72, 5.1, 0.32, 0.12, 0x334155);
      for (const wx of [0.4, 1.6, 2.8, 4.0]) {
        b.box(wx, 3.85, 1.72, 0.52, 0.9, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Steep red-tile Renaissance roof & ornate Dutch-Mannerist stepped gables!
      b.box(2.2, 5.65, 0.0, 5.4, 1.35, 3.6, terracotta);
      b.box(2.2, 7.0, 0.0, 4.2, 0.85, 2.1, 0x991b1b);
      b.box(4.85, 5.65, 0.0, 0.35, 1.9, 2.4, white); // eastern Renaissance gable pediment
      // Slender riverside trees framing the two-river point
      b.box(-5.2, 0.55, 0.0, 1.1, 1.8, 1.1, 0x14532d);
      return true;
    }

    case 'lv7ventspilscastle': {
      // Broad Venta River estuary pouring into the Baltic Sea across the front-right!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 1.4, 12.2, 0.12, 8.6, 0x38bdf8, { opacity: 0.72 });
      // Stone harbor quay & green riverfront embankment on the left-back
      b.box(-2.4, 0.55, -2.0, 8.0, 1.05, 6.8, 0x64748b);
      b.box(-2.4, 1.6, -2.2, 7.2, 0.25, 5.8, 0x16a34a);
      // Left-Center: Latvia's oldest surviving 1290 VENTSPILS LIVONIAN ORDER CASTLE!
      const white = 0xf8fafc;
      const terracotta = 0xb91c1c;
      const trim = 0xe2e8f0;
      b.box(-2.6, 1.85, -2.0, 5.0, 3.0, 4.2, white); // square fortified convent quadrangle
      b.box(-2.6, 4.85, -2.0, 5.2, 1.15, 4.4, terracotta); // steep red-tile roof
      b.box(-2.6, 6.0, -2.0, 3.8, 0.65, 2.8, 0x991b1b);
      // Iconic tall square Livonian watchtower rising from the south corner!
      b.box(-0.6, 1.85, -0.4, 1.75, 5.8, 1.75, trim);
      b.box(-0.6, 7.65, -0.4, 1.95, 1.25, 1.95, 0x334155); // pyramidal slate spire
      b.box(-0.6, 8.9, -0.4, 0.22, 0.85, 0.22, 0xfacc15);
      // Glowing arched medieval chapel windows
      for (const wx of [-4.0, -2.6]) {
        b.box(wx, 3.1, 0.14, 0.6, 1.05, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Right-Foreground: Long granite SOUTH PIER BREAKWATER & crimson-accented COASTAL LIGHTHOUSE!
      b.box(3.6, 0.55, 1.2, 2.2, 0.85, 7.8, 0x94a3b8); // concrete & boulder pier promenade
      b.box(3.6, 1.4, 4.4, 1.45, 3.6, 1.45, 0xf8fafc); // white harbor lighthouse shaft
      b.box(3.6, 2.8, 4.4, 1.52, 0.9, 1.52, 0xdc2626); // bright red maritime signal band
      b.box(3.6, 5.0, 4.4, 1.15, 0.95, 1.15, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 }); // glowing port beacon
      b.box(3.6, 5.95, 4.4, 1.25, 0.55, 1.25, 0xdc2626);
      // Baltic cargo boat entering the Venta River harbor
      b.box(-1.6, 0.62, 3.6, 2.6, 0.45, 0.95, 0x1e293b);
      b.box(-2.1, 1.07, 3.6, 1.1, 0.55, 0.75, 0xf8fafc);
      return true;
    }

    case 'lv7daugavpilsfortress': {
      // Wide Daugava River edge & emerald defensive moat surrounding the star citadel!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 3.6, 12.2, 0.12, 4.0, 0x38bdf8, { opacity: 0.72 });
      // MASSIVE 1810 GEOMETRIC RED-BRICK & EARTHWORK STAR BASTION FORTIFICATIONS!
      const grassWall = 0x15803d;
      const brick = 0xb91c1c;
      const darkBrick = 0x991b1b;
      const empireCream = 0xfef3c7;
      // Central octagonal fortress plateau
      b.box(0, 0.55, -0.4, 8.6, 1.65, 7.6, brick);
      b.box(0, 2.2, -0.4, 8.2, 0.35, 7.2, grassWall);
      // Iconic projecting angular STAR BASTION POINTS jutting out symmetrically at all 4 corners + sides!
      for (const [bx, bz] of [
        [-4.2, 3.0], [4.2, 3.0], [-4.2, -3.8], [4.2, -3.8],
        [0, -4.6], [-5.2, -0.4], [5.2, -0.4],
      ]) {
        b.box(bx, 0.55, bz, 2.35, 1.6, 2.35, darkBrick);
        b.box(bx, 2.15, bz, 1.95, 0.35, 1.95, 0x16a34a);
      }
      // Monumental front NICHOLAS GATE (Nikolaja vārti) opening onto the Daugava embankment!
      b.box(0, 0.55, 3.4, 2.6, 2.45, 1.4, brick);
      b.box(0, 3.0, 3.4, 2.8, 0.45, 1.5, empireCream); // Classical Empire pediment
      b.box(0, 0.85, 4.12, 1.15, 1.55, 0.16, 0x1e293b); // vaulted gateway arch
      // Centerpiece inside ramparts: Grand Classical ARTILLERY ARSENAL (Mark Rothko Museum)!
      b.box(0, 2.55, -1.4, 6.2, 2.2, 2.4, empireCream);
      b.box(0, 4.75, -1.4, 6.4, 0.85, 2.6, 0x15803d); // traditional Latgale green metal Empire roof
      // Warm luminous abstract color-field gallery windows paying tribute to native son Mark Rothko!
      b.box(-1.8, 3.35, -0.16, 0.85, 0.95, 0.12, 0xe11d48, { emissive: 0xbe123c, emissiveIntensity: 0.7 });
      b.box(0.0, 3.35, -0.16, 0.85, 0.95, 0.12, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.75 });
      b.box(1.8, 3.35, -0.16, 0.85, 0.95, 0.12, 0x2563eb, { emissive: 0x1d4ed8, emissiveIntensity: 0.7 });
      // Classical garrison barracks wings lining the central parade square
      b.box(-2.8, 2.55, 1.2, 1.8, 1.45, 2.2, 0xe7dcc8);
      b.box(2.8, 2.55, 1.2, 1.8, 1.45, 2.2, 0xe7dcc8);
      return true;
    }

    case 'lv7aglonabasilica': {
      // Serene Latgale lakes & lush manicured pilgrimage park framing Aglona Basilica!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      b.box(-5.2, 0.52, -1.2, 2.4, 0.12, 9.2, 0x0284c7); // Lake Cirišs blue gleam
      b.box(5.2, 0.52, -1.2, 2.4, 0.12, 9.2, 0x0284c7); // Lake Egles blue gleam
      // Vast bright ceremonial PILGRIMAGE ESPLANADE plaza stretching before the facade!
      b.box(0, 0.55, 2.4, 7.6, 0.25, 6.2, 0xe2e8f0);
      b.box(0, 0.8, 2.6, 2.2, 0.12, 5.4, 0xcbd5e1); // central ceremonial walkway
      // ICONIC SNOW-WHITE LATE BAROQUE BASILICA OF THE ASSUMPTION IN AGLONA!
      const snowWhite = 0xf8fafc;
      const alabaster = 0xf1f5f9;
      const slateRoof = 0x334155;
      const gold = 0xfacc15;
      // Wide white Baroque monastery wings & arched colonnade embracing the esplanade
      b.box(0, 0.55, -2.2, 7.8, 2.8, 4.4, alabaster);
      b.box(0, 3.35, -2.2, 8.0, 0.85, 4.6, slateRoof);
      // Grand ornate sculpted Baroque central nave pediment
      b.box(0, 0.8, -0.4, 4.4, 4.4, 2.4, snowWhite);
      b.box(0, 5.2, -0.4, 3.2, 1.35, 1.2, snowWhite);
      b.box(0, 6.55, -0.4, 1.6, 0.85, 0.9, alabaster);
      // Glowing arched basilica entrance portal
      b.box(0, 1.2, 0.84, 1.3, 2.1, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Signature 60 m TWIN SNOW-WHITE BAROQUE BELL SPIRES!
      for (const tx of [-2.4, 2.4]) {
        b.box(tx, 0.8, -0.1, 1.65, 5.4, 1.65, snowWhite);
        b.box(tx, 6.2, -0.1, 1.35, 2.4, 1.35, alabaster);
        b.box(tx, 8.6, -0.1, 1.05, 1.8, 1.05, snowWhite);
        // Sculpted Baroque spire helmets & gleaming gilded crosses!
        b.box(tx, 10.4, -0.1, 1.15, 1.25, 1.15, slateRoof);
        b.box(tx, 11.65, -0.1, 0.55, 1.15, 0.55, 0x1e293b);
        b.box(tx, 12.8, -0.1, 0.18, 0.95, 0.18, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
        b.box(tx, 13.35, -0.1, 0.58, 0.16, 0.16, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      // Symmetrical green garden shrubs flanking the esplanade
      for (const [gx, gz] of [[-2.8, 2.2], [2.8, 2.2], [-2.8, 4.2], [2.8, 4.2]]) {
        b.box(gx, 0.8, gz, 0.85, 0.75, 0.85, 0x16a34a);
      }
      return true;
    }

    case 'lv7sabilewinehill': {
      // Winding emerald meadows of the Abava Valley ("Courland's Switzerland") & sparkling Abava River!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.62, 3.8, 12.4, 0.14, 2.4, 0x0284c7); // meandering Abava River in foreground
      b.box(0, 0.72, 3.8, 11.8, 0.08, 1.6, 0x38bdf8, { opacity: 0.72 });
      // ICONIC 34 m SOUTH-FACING TERRACED SABILE WINE HILL rising dramatically behind town!
      b.box(0, 0.65, -1.6, 11.8, 1.45, 7.6, 0x65a30d);
      b.box(0, 2.1, -2.2, 10.2, 1.45, 6.2, 0x84cc16);
      b.box(0, 3.55, -2.8, 8.4, 1.45, 4.8, 0x65a30d);
      b.box(0, 5.0, -3.4, 6.4, 1.25, 3.4, 0x4d7c0f);
      // Neat lush vineyard trellis rows studded with deep-purple Latvian ZILGA GRAPE CLUSTERS!
      for (const [vy, vz, vw] of [[2.1, 1.5, 9.0], [3.55, 0.2, 7.6], [5.0, -1.0, 5.8]]) {
        b.box(0, vy, vz, vw, 0.48, 0.45, 0x15803d);
        for (let gx = -vw * 0.36; gx <= vw * 0.36; gx += 1.45) {
          b.box(gx, vy + 0.14, vz + 0.26, 0.32, 0.32, 0.2, 0x7e22ce, { emissive: 0x9333ea, emissiveIntensity: 0.45 });
        }
      }
      // Wooden Wine Hill viewing gazebo & vintner's gate crowning the summit!
      b.box(0, 6.25, -3.4, 2.4, 1.65, 2.0, 0x92400e);
      b.box(0, 7.9, -3.4, 2.8, 0.9, 2.4, 0x7c2d12);
      b.box(-2.8, 6.25, -3.4, 0.45, 1.6, 0.45, 0x78350f);
      b.box(2.8, 6.25, -3.4, 0.45, 1.6, 0.45, 0x78350f);
      // Charming terracotta-roofed cottages of historic Sabile town nestled at the foot of Wine Hill!
      for (const [hx, hz, col] of [[-4.0, 2.0, 0xfef3c7], [-1.2, 2.2, 0xf8fafc], [2.2, 2.0, 0xfde68a], [4.5, 2.1, 0xfef3c7]]) {
        b.box(hx, 0.65, hz, 1.85, 1.25, 1.55, col);
        b.box(hx, 1.9, hz, 2.0, 0.72, 1.7, 0xc2410c);
        b.box(hx, 1.2, hz + 0.8, 0.45, 0.45, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Blooming yellow-and-white Courland valley meadow tufts
      for (const [mx, mz] of [[-5.0, 4.8], [-1.8, 5.0], [2.6, 4.9], [4.8, 4.8]]) {
        b.box(mx, 0.65, mz, 1.1, 0.22, 0.85, 0xfacc15);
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
