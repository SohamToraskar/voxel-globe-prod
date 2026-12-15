import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 5 — Saudi Arabia (+8), Jordan (+8), Sri Lanka (+8) & Nepal (+8) = 32 models
export function buildDeepStep5MenaSouthAsiaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇸🇦 SAUDI ARABIA (+8)
    // ==========================================
    case 'sa5maraya': {
      // Warm golden-ochre Ashar Valley desert sand plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd9a066);
      b.box(0, 0.55, 0, 11.8, 0.16, 10.6, 0xe6b88a);
      // Iconic sculpted AlUla red-sandstone desert cliffs framing the rear & flanks
      b.box(-4.6, 0.55, -3.4, 3.4, 3.6, 3.8, 0xb45309);
      b.box(-4.8, 4.15, -3.5, 2.5, 2.2, 2.8, 0xc26d3a);
      b.box(-4.9, 6.35, -3.6, 1.5, 1.1, 1.8, 0xd97706);
      b.box(4.6, 0.55, -3.2, 3.2, 3.2, 3.6, 0xa16207);
      b.box(4.8, 3.75, -3.3, 2.3, 2.1, 2.6, 0xca8a04);
      b.box(4.7, 5.85, -3.4, 1.4, 1.0, 1.7, 0xd97706);
      // Foreground red-sandstone monolith boulder
      b.box(-4.8, 0.55, 3.2, 2.0, 1.8, 1.8, 0xb45309);
      b.box(-4.8, 2.35, 3.2, 1.3, 0.9, 1.2, 0xc26d3a);
      // MARAYA MIRRORED CUBE CONCERT HALL — reflective banded glass facade mirroring sky & cliffs!
      b.box(0, 0.7, 0.3, 6.8, 0.35, 5.6, 0x334155); // sleek dark plinth
      // Lower reflective band mirroring golden desert sands
      b.box(0, 1.05, 0.3, 6.6, 1.35, 5.4, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.22 });
      // Mid reflective band mirroring ochre canyon silhouettes
      b.box(0, 2.4, 0.3, 6.6, 1.35, 5.4, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.25 });
      // Upper reflective band mirroring bright Arabian azure sky
      b.box(0, 3.75, 0.3, 6.6, 1.35, 5.4, 0x7dd3fc, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      // Crisp silver-chrome vertical mirror panel seams across front facade
      for (const mx of [-2.4, -1.2, 0, 1.2, 2.4]) {
        b.box(mx, 1.05, 3.04, 0.08, 4.05, 0.08, 0xe2e8f0);
      }
      // Subtle mirror-frame roof trim
      b.box(0, 5.1, 0.3, 6.72, 0.18, 5.52, 0xe2e8f0);
      // Recessed warm-lit grand concert hall portal in front face
      b.box(0, 1.05, 2.98, 2.1, 1.45, 0.22, 0x1e293b);
      b.box(0, 1.15, 3.05, 1.5, 1.05, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Red desert approach promenade & glowing bollards
      b.box(0, 0.71, 4.1, 2.4, 0.08, 2.2, 0x9a3412);
      for (const bx of [-1.3, 1.3]) {
        b.box(bx, 0.72, 4.6, 0.18, 0.45, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      }
      return true;
    }

    case 'sa5albalad': {
      // Historic Jeddah Al-Balad sunlit limestone souq plaza
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd6c7b2);
      b.box(0, 0.55, 2.6, 11.4, 0.14, 4.6, 0xe7dcc8);
      // Three iconic tall Red Sea coral-stone Hejazi tower houses (Nassif House style)
      const coral = 0xf3ead8;
      const coralShade = 0xe5d5bc;
      const timber = 0x5c3a21;
      const roshan = 0x7c4a25;
      const roshanTrim = 0x3b2314;

      // Central grand 5-story coral-stone tower house
      b.box(0, 0.55, -0.6, 4.2, 6.2, 3.8, coral);
      // Horizontal mangrove timber tie-beams embedded in coral masonry
      for (const ty of [1.9, 3.3, 4.7, 6.1]) {
        b.box(0, ty, -0.6, 4.3, 0.16, 3.9, timber);
      }
      // Scalloped parapet crown
      b.box(0, 6.75, -0.6, 4.35, 0.45, 3.95, coralShade);
      for (const px of [-1.6, -0.6, 0.6, 1.6]) {
        b.box(px, 7.2, 1.25, 0.55, 0.38, 0.25, coral);
      }
      // Projecting intricately carved teakwood ROSHAN bay windows on central facade
      b.box(-1.05, 2.3, 1.55, 1.35, 1.4, 0.75, roshan);
      b.box(1.05, 2.3, 1.55, 1.35, 1.4, 0.75, roshan);
      b.box(0, 4.2, 1.6, 2.6, 1.55, 0.85, roshan);
      // Warm amber interior glow behind roshan lattice screens
      b.box(-1.05, 2.55, 1.92, 0.95, 0.85, 0.08, 0xfde047, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      b.box(1.05, 2.55, 1.92, 0.95, 0.85, 0.08, 0xfde047, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      b.box(0, 4.5, 2.02, 2.1, 0.95, 0.08, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Ornate carved wood portal
      b.box(0, 0.55, 1.35, 1.4, 1.6, 0.3, roshanTrim);

      // Left 4-story Hejazi coral tower with green-painted roshan shutters
      b.box(-4.0, 0.55, -0.2, 3.2, 5.1, 3.4, coralShade);
      b.box(-4.0, 5.65, -0.2, 3.35, 0.4, 3.55, coral);
      b.box(-4.0, 2.4, 1.72, 1.7, 1.55, 0.7, 0x0f766e);
      b.box(-4.0, 4.1, 1.68, 1.4, 1.1, 0.6, 0x115e59);
      b.box(-4.0, 0.55, 1.52, 1.1, 1.35, 0.25, timber);

      // Right 4.5-story coral tower with warm teak roshans
      b.box(3.9, 0.55, -0.4, 3.1, 5.6, 3.4, coral);
      b.box(3.9, 6.15, -0.4, 3.25, 0.4, 3.55, coralShade);
      b.box(3.9, 2.2, 1.5, 1.65, 1.5, 0.72, roshan);
      b.box(3.9, 4.1, 1.5, 1.65, 1.3, 0.72, roshan);
      b.box(3.9, 4.35, 1.85, 1.1, 0.75, 0.08, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.55 });

      // Foreground traditional Al-Balad souq awning & glowing brass lanterns
      b.box(-2.8, 0.65, 3.6, 2.4, 1.3, 1.4, 0x9a3412);
      b.box(-2.8, 1.95, 3.6, 2.7, 0.22, 1.7, 0xdc2626);
      b.box(2.8, 0.65, 3.8, 0.28, 2.2, 0.28, 0x78350f);
      b.box(2.8, 2.85, 3.8, 1.3, 0.45, 1.3, 0x15803d); // Nassif courtyard neem tree
      b.box(0, 1.4, 2.4, 0.28, 0.35, 0.28, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      return true;
    }

    case 'sa5rijalalmaa': {
      // Lush emerald Sarawat mountain ridge plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x365314);
      // Stepped green mountain terraces rising steeply toward rear
      b.box(0, 0.55, -1.6, 11.8, 1.25, 8.2, 0x3f6212);
      b.box(0, 1.8, -2.9, 10.6, 1.45, 5.4, 0x4d7c0f);
      b.box(0, 3.25, -4.1, 9.2, 1.65, 2.9, 0x365314);

      // Cluster of dark Asir basalt-slate multi-story towers trimmed in bright WHITE QUARTZ & colorful Al-Qatt shutters!
      const slate = 0x44403c;
      const slateDark = 0x292524;
      const quartz = 0xf8fafc;
      const shutterColors = [0x2563eb, 0xeab308, 0xdc2626, 0x10b981, 0x06b6d4];

      const towers: [number, number, number, number, number, number, number][] = [
        [-3.4, 1.8, -1.6, 2.2, 4.4, 2.2, 0],
        [-1.0, 3.25, -3.1, 2.4, 5.2, 2.3, 1],
        [1.5, 3.25, -2.9, 2.3, 4.8, 2.2, 2],
        [3.6, 1.8, -1.4, 2.1, 4.1, 2.1, 3],
        [-1.8, 0.55, 0.8, 2.3, 3.8, 2.2, 4],
        [0.9, 0.55, 1.1, 2.4, 4.2, 2.2, 0],
        [3.2, 0.55, 1.6, 2.0, 3.2, 1.9, 2],
      ];

      for (const [tx, ty, tz, tw, th, td, ci] of towers) {
        b.box(tx, ty, tz, tw, th, td, ci % 2 === 0 ? slate : slateDark);
        // Luminous white quartz upper parapet band (signature of Rijal Almaa!)
        b.box(tx, ty + th - 0.55, tz, tw + 0.14, 0.55, td + 0.14, quartz);
        // White quartz roof battlements
        b.box(tx - tw * 0.32, ty + th, tz + td * 0.32, 0.36, 0.3, 0.36, quartz);
        b.box(tx + tw * 0.32, ty + th, tz + td * 0.32, 0.36, 0.3, 0.36, quartz);
        // White quartz window frames with bright Al-Qatt colored shutters
        const winY1 = ty + th * 0.35;
        const winY2 = ty + th * 0.65;
        const sc = shutterColors[ci % shutterColors.length];
        b.box(tx - 0.45, winY1, tz + td * 0.52, 0.55, 0.58, 0.14, quartz);
        b.box(tx - 0.45, winY1 + 0.1, tz + td * 0.56, 0.34, 0.38, 0.1, sc);
        b.box(tx + 0.45, winY2, tz + td * 0.52, 0.55, 0.58, 0.14, quartz);
        b.box(tx + 0.45, winY2 + 0.1, tz + td * 0.56, 0.34, 0.38, 0.1, shutterColors[(ci + 2) % shutterColors.length]);
      }

      // Winding stone mountain footpath & lush juniper shrubs in foreground
      b.box(-0.4, 0.55, 3.5, 4.4, 0.25, 1.4, 0xa8a29e);
      for (const [sx, sz] of [
        [-4.5, 3.4],
        [-3.6, 4.2],
        [4.5, 3.6],
        [-4.8, 1.2],
      ] as [number, number][]) {
        b.box(sx, 0.55, sz, 1.1, 0.85, 1.1, 0x15803d);
        b.box(sx, 1.4, sz, 0.7, 0.55, 0.7, 0x22c55e);
      }
      return true;
    }

    case 'sa5nabawi': {
      // Radiant white-and-cream Medina marble piazza plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe2e8f0);
      b.box(0, 0.55, 0, 12.2, 0.16, 11.0, 0xf8fafc);

      // Main sanctuary prayer hall with arched marble colonnade
      b.box(0, 0.7, -2.2, 10.4, 2.35, 5.2, 0xf1f5f9);
      b.box(0, 3.05, -2.2, 10.6, 0.32, 5.4, 0xd4af37); // gilded cornice trim
      for (const ax of [-4.0, -2.4, -0.8, 0.8, 2.4, 4.0]) {
        b.box(ax, 0.72, 0.42, 0.9, 1.65, 0.22, 0x334155); // arched colonnade shadows
      }

      // ICONIC EMERALD GREEN DOME above the Sacred Chamber (rear-right section)
      b.box(2.2, 3.35, -2.0, 3.2, 0.65, 3.2, 0x166534);
      b.box(2.2, 4.0, -2.0, 2.7, 0.95, 2.7, 0x15803d, { emissive: 0x15803d, emissiveIntensity: 0.22 });
      b.box(2.2, 4.95, -2.0, 1.9, 0.75, 1.9, 0x16a34a, { emissive: 0x16a34a, emissiveIntensity: 0.25 });
      b.box(2.2, 5.7, -2.0, 1.0, 0.45, 1.0, 0x22c55e);
      // Golden crescent finial atop Green Dome
      b.box(2.2, 6.15, -2.0, 0.22, 0.95, 0.22, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.65 });

      // Smaller decorative sliding silver-gold domes across sanctuary roof
      for (const dx of [-3.2, -1.0]) {
        b.box(dx, 3.35, -2.3, 1.6, 0.55, 1.6, 0xe2e8f0);
        b.box(dx, 3.9, -2.3, 1.0, 0.4, 1.0, 0xf59e0b);
      }

      // Four soaring white-marble & gilded Medina minarets at corners
      for (const [mx, mz] of [
        [-4.9, -4.4],
        [4.9, -4.4],
        [-4.9, 0.4],
        [4.9, 0.4],
      ] as [number, number][]) {
        b.box(mx, 0.7, mz, 0.9, 3.4, 0.9, 0xf1f5f9);
        b.box(mx, 4.1, mz, 1.15, 0.35, 1.15, 0xd4af37); // balcony 1
        b.box(mx, 4.45, mz, 0.7, 2.2, 0.7, 0xf8fafc);
        b.box(mx, 6.65, mz, 0.92, 0.3, 0.92, 0xd4af37); // balcony 2
        b.box(mx, 6.95, mz, 0.48, 1.25, 0.48, 0x475569);
        b.box(mx, 8.2, mz, 0.2, 0.95, 0.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }

      // SIX ICONIC MOTORIZED PIAZZA SHADE UMBRELLAS unfurled across the front courtyard!
      for (const ux of [-3.4, 0, 3.4]) {
        for (const uz of [2.2, 4.3]) {
          // Slender marble-clad column
          b.box(ux, 0.7, uz, 0.32, 2.1, 0.32, 0xe2e8f0);
          b.box(ux, 2.4, uz, 0.42, 0.28, 0.42, 0xd4af37); // gold capital collar
          // Inverted pleated alabaster shade canopy
          b.box(ux, 2.65, uz, 1.4, 0.28, 1.4, 0xf8fafc);
          b.box(ux, 2.93, uz, 2.65, 0.22, 2.05, 0xffffff, { emissive: 0x38bdf8, emissiveIntensity: 0.08 });
          b.box(ux, 3.12, uz, 2.75, 0.1, 2.15, 0xd4af37); // delicate gold trim edge
        }
      }
      return true;
    }

    case 'sa5alahsa': {
      // Golden Arabian dune rim meeting fertile Al-Ahsa oasis floor
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd4a373);
      b.box(0, 0.55, 0.4, 11.4, 0.2, 9.8, 0x3f6212);
      // Shimmering turquoise artesian spring pool & branching stone irrigation canals
      b.box(0, 0.65, -0.5, 2.4, 0.16, 2.4, 0x06b6d4, { opacity: 0.9 });
      b.box(0, 0.65, 2.6, 1.15, 0.16, 4.8, 0x0891b2, { opacity: 0.9 });
      b.box(-2.8, 0.65, 1.8, 4.4, 0.15, 0.85, 0x06b6d4, { opacity: 0.88 });
      b.box(2.8, 0.65, 1.2, 4.2, 0.15, 0.85, 0x06b6d4, { opacity: 0.88 });
      // Stone canal retaining walls
      b.box(-0.72, 0.68, 2.6, 0.24, 0.24, 4.6, 0xc2b280);
      b.box(0.72, 0.68, 2.6, 0.24, 0.24, 4.6, 0xc2b280);

      // Historic Qasr Ibrahim mudbrick oasis fort & whitewashed Ottoman dome at rear-left
      b.box(-3.2, 0.72, -2.8, 4.4, 2.35, 3.6, 0xc9a276);
      b.box(-5.2, 0.72, -1.2, 1.15, 3.3, 1.15, 0xb88b5a); // corner watchtower
      b.box(-1.2, 0.72, -1.2, 1.15, 3.1, 1.15, 0xb88b5a);
      b.box(-3.2, 3.07, -3.0, 2.2, 0.75, 2.2, 0xf1f5f9); // iconic white dome
      b.box(-3.2, 3.82, -3.0, 1.35, 0.55, 1.35, 0xffffff);
      // Crenellations along mudbrick parapet
      for (const cx of [-4.4, -3.6, -2.8, -2.0]) {
        b.box(cx, 3.07, -1.08, 0.42, 0.32, 0.24, 0xd6b488);
      }

      // Sweeping golden desert sand dune ridge along far rear-right
      b.box(3.8, 0.55, -3.9, 4.8, 1.6, 3.0, 0xe9c46a);
      b.box(4.2, 2.15, -4.2, 3.4, 1.0, 2.0, 0xf4a261);

      // LUSH MILLION-PALM DATE GROVE with golden Khalas date clusters!
      const palms: [number, number, number][] = [
        [2.6, -1.4, 2.8],
        [4.4, -0.6, 2.4],
        [1.8, 0.1, 2.6],
        [3.7, 2.8, 2.9],
        [2.1, 3.8, 2.3],
        [4.8, 3.6, 2.5],
        [-2.2, 0.4, 2.7],
        [-4.5, 0.9, 2.4],
        [-3.4, 3.2, 2.8],
        [-1.8, 4.1, 2.3],
        [-4.9, 3.7, 2.5],
      ];
      for (const [px, pz, ph] of palms) {
        b.box(px, 0.72, pz, 0.26, ph, 0.26, 0x78350f);
        b.box(px, 0.72 + ph - 0.15, pz, 0.45, 0.25, 0.45, 0xf59e0b); // golden date clusters
        b.box(px, 0.72 + ph + 0.05, pz, 1.7, 0.3, 0.55, 0x15803d);
        b.box(px, 0.72 + ph + 0.05, pz, 0.55, 0.3, 1.7, 0x16a34a);
        b.box(px, 0.72 + ph + 0.3, pz, 1.05, 0.24, 1.05, 0x22c55e);
      }
      return true;
    }

    case 'sa5umluj': {
      // Deep Red Sea sapphire water plinth
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0369a1);
      // Glowing shallow aquamarine atoll lagoon layer
      b.box(0, 0.38, 0.2, 11.4, 0.22, 10.0, 0x06b6d4, { opacity: 0.85 });
      b.box(-0.6, 0.48, 0.0, 8.8, 0.18, 7.6, 0x22d3ee, { opacity: 0.8 });

      // POWDEY WHITE CORAL CAYS ("Saudi Maldives" sandbars)
      // Main curved ivory cay
      b.box(-1.6, 0.52, -0.4, 5.2, 0.34, 3.6, 0xfefce8);
      b.box(-1.8, 0.86, -0.5, 3.8, 0.26, 2.4, 0xffffff);
      // Delicate trailing white sandspit tail
      b.box(1.8, 0.52, -1.4, 2.8, 0.24, 1.2, 0xfef9c3);
      // Secondary tiny outer sandbar cay
      b.box(3.4, 0.52, 2.6, 2.6, 0.28, 2.0, 0xfefce8);
      b.box(3.4, 0.8, 2.6, 1.5, 0.2, 1.1, 0xffffff);

      // Coastal palm trees & traditional woven beach shade pergola on main cay
      for (const [px, pz, ph] of [
        [-2.8, -0.8, 2.3],
        [-1.9, -1.2, 2.8],
        [-2.4, 0.3, 1.9],
      ] as [number, number, number][]) {
        b.box(px, 1.05, pz, 0.22, ph, 0.22, 0x92400e);
        b.box(px, 1.05 + ph, pz, 1.45, 0.26, 0.48, 0x16a34a);
        b.box(px, 1.05 + ph, pz, 0.48, 0.26, 1.45, 0x22c55e);
      }
      // Wooden sun cabana
      b.box(-0.2, 1.05, -0.4, 1.35, 0.85, 1.1, 0xd97706);
      b.box(-0.2, 1.9, -0.4, 1.65, 0.24, 1.35, 0xfef3c7);

      // Vibrant Red Sea underwater coral gardens glowing beneath the shallows
      const corals: [number, number, number][] = [
        [2.4, 0.4, 0xf43f5e],
        [3.0, -0.3, 0xfb923c],
        [1.8, 1.6, 0xa855f7],
        [0.4, 3.2, 0xfacc15],
        [-3.8, 2.8, 0xf43f5e],
        [-4.4, 2.1, 0xf97316],
      ];
      for (const [cx, cz, cc] of corals) {
        b.box(cx, 0.52, cz, 0.72, 0.28, 0.72, cc);
      }

      // Traditional white-sailed Red Sea fishing boat gliding across lagoon
      b.box(0.5, 0.58, 2.5, 1.9, 0.34, 0.72, 0xf8fafc);
      b.box(0.5, 0.92, 2.5, 0.12, 1.95, 0.12, 0x78350f);
      b.box(0.75, 1.35, 2.5, 1.1, 1.2, 0.14, 0xffffff);
      // Tiny green sea turtle swimming near reef
      b.box(-2.2, 0.58, 3.3, 0.55, 0.16, 0.44, 0x15803d);
      b.box(-1.85, 0.58, 3.3, 0.2, 0.14, 0.18, 0x4ade80);
      return true;
    }

    case 'sa5alqarah': {
      // Eastern Province limestone desert & oasis-edge plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd6b488);
      // Lush date palm border hugging the base of Jabal Al-Qarah
      for (const [px, pz] of [
        [-4.9, 4.2],
        [-3.4, 4.5],
        [4.7, 4.1],
      ] as [number, number][]) {
        b.box(px, 0.55, pz, 0.24, 1.6, 0.24, 0x78350f);
        b.box(px, 2.15, pz, 1.15, 0.32, 1.15, 0x15803d);
      }

      // JABAL AL-QARAH SCULPTED LIMESTONE MESA split by tall cathedral slot caves!
      const lime = 0xe7d3b0;
      const limeWarm = 0xd4b483;
      const limeDark = 0xa68a64;

      // Left sculpted massif wall
      b.box(-3.6, 0.55, -0.4, 4.4, 5.2, 7.6, limeWarm);
      b.box(-3.8, 5.75, -0.6, 4.0, 1.6, 6.8, lime);
      // Right sculpted massif wall
      b.box(3.6, 0.55, -0.4, 4.4, 5.2, 7.6, limeWarm);
      b.box(3.8, 5.75, -0.6, 4.0, 1.6, 6.8, lime);
      // Dark cool interior cave chamber behind the central cathedral cleft
      b.box(0, 0.55, -2.8, 3.4, 4.4, 3.4, 0x292524);
      // Overhead sculpted natural limestone cave arch / ceiling bridge spanning the canyon!
      b.box(0, 4.65, -0.8, 3.6, 1.3, 5.2, limeDark);
      b.box(0, 5.95, -0.9, 4.2, 1.35, 5.8, lime);
      // Narrow sunlit cathedral skylight gap cutting across top mesa
      b.box(0, 5.95, 1.8, 2.2, 1.2, 1.8, limeWarm);

      // Sculpted mushroom weathering pillars along the mesa rim
      for (const [mx, mz] of [
        [-4.2, 1.4],
        [4.1, 1.2],
        [-2.2, -2.6],
        [2.4, -2.4],
      ] as [number, number][]) {
        b.box(mx, 7.3, mz, 0.9, 0.85, 0.9, limeDark);
        b.box(mx, 8.15, mz, 1.5, 0.55, 1.5, lime);
      }

      // Warm illuminated visitor walkway entering the cool cathedral cavern
      b.box(0, 0.58, 1.5, 1.9, 0.14, 6.4, 0xa8a29e);
      for (const lz of [-0.8, 0.9, 2.6]) {
        b.box(-0.85, 0.72, lz, 0.18, 0.35, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
        b.box(0.85, 0.72, lz, 0.18, 0.35, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      }
      return true;
    }

    case 'sa5theeain': {
      // Emerald banana-orchard valley floor of Al-Baha
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x3f6212);
      // Perennial spring stream cascading past terraced banana groves
      b.box(3.4, 0.52, 1.8, 1.15, 0.18, 7.4, 0x38bdf8, { opacity: 0.9 });
      b.box(1.8, 0.52, 4.4, 4.4, 0.16, 1.0, 0x38bdf8, { opacity: 0.9 });
      // Lush broad-leaved banana clusters around the base
      for (const [bx, bz] of [
        [4.8, 3.6],
        [4.6, 1.4],
        [1.8, 3.5],
        [-3.8, 3.8],
        [-4.8, 2.2],
      ] as [number, number][]) {
        b.box(bx, 0.55, bz, 0.24, 1.1, 0.24, 0x65a30d);
        b.box(bx, 1.65, bz, 1.3, 0.32, 1.3, 0x22c55e);
        b.box(bx, 1.95, bz, 0.8, 0.22, 0.8, 0x4ade80);
      }

      // GLEAMING WHITE-MARBLE MOUNTAIN OUTCROP rising in the center!
      b.box(-0.4, 0.55, -0.6, 8.2, 1.5, 7.2, 0xe2e8f0);
      b.box(-0.4, 2.05, -0.8, 6.8, 1.45, 5.8, 0xf1f5f9);
      b.box(-0.5, 3.5, -1.0, 5.0, 1.25, 4.2, 0xf8fafc);

      // STACKED ANCIENT SLATE & WHITE-MARBLE HOUSES climbing the marble ridge!
      const stone = 0xcbd5e1;
      const slate = 0x94a3b8;
      const marbleTrim = 0xffffff;
      const houses: [number, number, number, number, number, number][] = [
        [-2.8, 2.05, 1.2, 1.8, 1.8, 1.7],
        [-0.6, 2.05, 1.5, 1.9, 1.9, 1.7],
        [1.6, 2.05, 1.1, 1.8, 1.7, 1.7],
        [-2.2, 3.5, -0.4, 1.8, 2.1, 1.8],
        [0.0, 3.5, 0.0, 2.0, 2.3, 1.8],
        [1.8, 3.5, -0.6, 1.7, 1.9, 1.7],
        [-1.2, 4.75, -1.4, 1.9, 2.2, 1.8],
        [0.9, 4.75, -1.5, 1.8, 2.0, 1.7],
      ];
      for (const [hx, hy, hz, hw, hh, hd] of houses) {
        b.box(hx, hy, hz, hw, hh, hd, (hx + hz) > 0 ? stone : slate);
        b.box(hx, hy + hh - 0.28, hz, hw + 0.1, 0.28, hd + 0.1, marbleTrim);
        // Dark narrow window slits
        b.box(hx - 0.35, hy + hh * 0.5, hz + hd * 0.52, 0.26, 0.42, 0.08, 0x1e293b);
        b.box(hx + 0.35, hy + hh * 0.5, hz + hd * 0.52, 0.26, 0.42, 0.08, 0x1e293b);
      }

      // Crown stone watchtower at the highest marble crest
      b.box(-0.4, 4.75, -1.8, 1.7, 3.4, 1.7, 0xd6d3d1);
      b.box(-0.4, 8.15, -1.8, 1.85, 0.32, 1.85, marbleTrim);
      b.box(-0.4, 8.47, -1.8, 0.5, 0.35, 0.5, marbleTrim);
      return true;
    }

    // ==========================================
    // 🇯🇴 JORDAN (+8)
    // ==========================================
    case 'jo5wadimujib': {
      // Dead Sea rift sandstone canyon floor
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xc27849);
      // Sparkling turquoise rushing Wadi Mujib Siq river filling the canyon slot
      b.box(0, 0.45, 0.5, 3.4, 0.25, 10.6, 0x06b6d4, { opacity: 0.9 });
      b.box(0, 0.58, 1.5, 2.1, 0.16, 7.6, 0x22d3ee, { opacity: 0.85 });
      // White rapid foam streaks
      b.box(-0.4, 0.68, 2.8, 0.75, 0.12, 1.8, 0xf0f9ff);
      b.box(0.5, 0.68, 0.2, 0.8, 0.12, 1.5, 0xf0f9ff);

      // Towering striated amber, terracotta, and rose sandstone slot canyon walls
      // Left wall
      b.box(-4.1, 0.55, 0, 4.6, 3.2, 11.2, 0xb45309);
      b.box(-4.2, 3.75, -0.2, 4.4, 2.6, 10.6, 0xd97706);
      b.box(-4.4, 6.35, -0.5, 3.9, 2.2, 9.6, 0xc26d5a);
      // Overhanging sculpted lip pinching inward
      b.box(-2.2, 5.4, -1.0, 1.2, 2.4, 7.2, 0xea580c);

      // Right wall
      b.box(4.1, 0.55, 0, 4.6, 3.2, 11.2, 0xa16207);
      b.box(4.2, 3.75, -0.2, 4.4, 2.6, 10.6, 0xc26d5a);
      b.box(4.4, 6.35, -0.5, 3.9, 2.2, 9.6, 0xd97706);
      b.box(2.2, 5.2, -0.8, 1.2, 2.3, 6.8, 0xc2410c);

      // Dramatic rear sandstone cliff ledge & 18 m white plunging SIQ WATERFALL!
      b.box(0, 0.55, -4.4, 5.2, 5.6, 2.6, 0x9a3412);
      b.box(0, 0.72, -3.05, 1.8, 5.2, 0.48, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.25, opacity: 0.92 });
      b.box(0, 0.72, -2.6, 2.6, 0.6, 1.4, 0xffffff, { opacity: 0.85 }); // misty splash pool

      // Stepped boulders & adventure rope/ladder accents in the canyon
      b.box(-1.2, 0.65, 3.8, 1.0, 0.65, 0.9, 0x92400e);
      b.box(1.3, 0.65, 1.6, 0.9, 0.55, 0.8, 0x78350f);
      b.box(1.4, 0.72, -2.5, 0.14, 3.2, 0.14, 0xe2e8f0); // adventure rope guide
      return true;
    }

    case 'jo5mountnebo': {
      // Sunlit Moabite limestone mountain summit plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd6c7b2);
      // Distant shimmering pale-blue Dead Sea & Jordan Valley horizon along front edge
      b.box(0, 0.48, 4.6, 12.2, 0.2, 2.2, 0x38bdf8, { opacity: 0.82 });
      // Stepped golden rocky summit terrace overlooking the valley
      b.box(0, 0.55, -0.9, 11.4, 1.45, 8.4, 0xc9b99b);
      b.box(0, 2.0, -1.2, 9.6, 0.95, 6.8, 0xe7dcc8);

      // Semicircular panoramic stone overlook terrace with low parapet wall
      b.box(0.8, 2.95, 1.2, 5.4, 0.28, 2.6, 0xf1f5f9);
      b.box(0.8, 3.23, 2.38, 5.4, 0.35, 0.26, 0xd6c7b2);

      // ICONIC BRONZE BRAZEN SERPENTINE CROSS (Giovanni Fantoni sculpture)!
      const bronze = 0x78350f;
      const bronzeGold = 0xb45309;
      b.box(1.1, 3.2, 1.2, 1.35, 0.45, 1.35, 0xa8a29e); // stone pedestal
      b.box(1.1, 3.65, 1.2, 0.36, 4.4, 0.36, bronze); // vertical bronze staff
      b.box(1.1, 6.75, 1.2, 2.4, 0.34, 0.34, bronze); // horizontal crossbeam
      // Stylized coiled bronze serpent wrapping upward around the staff
      b.box(0.82, 4.4, 1.38, 0.55, 0.32, 0.32, bronzeGold);
      b.box(1.38, 5.15, 1.05, 0.55, 0.32, 0.32, bronzeGold);
      b.box(0.82, 5.9, 1.38, 0.55, 0.32, 0.32, bronzeGold);
      b.box(1.35, 7.15, 1.2, 0.48, 0.36, 0.36, 0xd97706); // serpent head crowning top

      // Memorial Church of Moses (Byzantine basilica) & colorful mosaic courtyard at rear-left
      b.box(-2.4, 2.95, -2.0, 4.6, 2.1, 3.4, 0xe7dcc8);
      b.box(-2.4, 5.05, -2.0, 4.9, 0.35, 3.7, 0x9a3412); // terracotta roof
      b.box(-2.4, 5.4, -2.0, 3.2, 0.45, 2.4, 0xb45309);
      // Exposed 6th-century Byzantine mosaic floor panel beside church
      b.box(-2.4, 2.96, 0.6, 2.6, 0.14, 1.6, 0xfef3c7);
      b.box(-2.9, 3.04, 0.6, 0.65, 0.08, 0.65, 0x2563eb);
      b.box(-2.1, 3.04, 0.6, 0.65, 0.08, 0.65, 0xdc2626);
      b.box(-1.5, 3.04, 0.6, 0.5, 0.08, 0.5, 0x16a34a);

      // Silvery Mediterranean olive trees flanking the sanctuary
      for (const [ox, oz] of [
        [-4.8, 0.8],
        [4.4, -1.6],
      ] as [number, number][]) {
        b.box(ox, 2.95, oz, 0.28, 1.2, 0.28, 0x78350f);
        b.box(ox, 4.15, oz, 1.35, 0.85, 1.35, 0x65a30d);
      }
      return true;
    }

    case 'jo5karakcastle': {
      // Dramatic King's Highway limestone ravine plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x9c8b75);
      // Precipitous stepped rocky hill spur
      b.box(0, 0.55, -0.3, 11.0, 1.6, 9.2, 0xa8967e);
      b.box(0, 2.15, -0.4, 9.6, 1.3, 7.6, 0xb8a68e);
      // Deep rock-cut defensive dry moat along front approach
      b.box(0, 2.15, 3.7, 9.4, 0.65, 1.1, 0x44403c);
      b.box(0, 2.75, 3.7, 1.6, 0.24, 1.3, 0xd6c7b2); // entrance bridge

      // KARAK TOWERING CRUSADER & MAMLUK CITADEL!
      const stone = 0xd6c7b2;
      const darkStone = 0xb8a68e;
      const shadow = 0x292524;

      // Massive steeply battered sloped stone glacis base
      b.box(0, 3.45, -0.4, 8.8, 1.4, 6.8, darkStone);
      // Main fortress curtain walls & upper courtyard
      b.box(0, 4.85, -0.4, 7.8, 2.3, 5.8, stone);
      // Vaulted Crusader gallery arches recessed along front wall
      for (const ax of [-2.4, -0.8, 0.8, 2.4]) {
        b.box(ax, 4.95, 2.52, 0.95, 1.45, 0.22, shadow);
      }

      // Commanding Mamluk Southern Keep tower (Baybars' bastion)
      b.box(0, 4.85, -1.8, 3.4, 4.4, 3.2, stone);
      b.box(0, 9.25, -1.8, 3.65, 0.45, 3.45, darkStone);
      // Corner square Crusader bastions
      for (const [bx, bz] of [
        [-3.7, 2.2],
        [3.7, 2.2],
        [-3.7, -3.0],
        [3.7, -3.0],
      ] as [number, number][]) {
        b.box(bx, 4.85, bz, 1.75, 3.3, 1.75, darkStone);
        // Battlement merlons
        b.box(bx - 0.5, 8.15, bz + 0.5, 0.4, 0.35, 0.4, stone);
        b.box(bx + 0.5, 8.15, bz + 0.5, 0.4, 0.35, 0.4, stone);
      }
      // Crenellations along main front parapet
      for (const cx of [-2.4, -1.2, 0, 1.2, 2.4]) {
        b.box(cx, 7.15, 2.42, 0.55, 0.4, 0.32, stone);
      }
      // Warm torchlight glowing inside vaulted Crusader gate
      b.box(0, 3.55, 2.88, 1.1, 1.25, 0.25, shadow);
      b.box(0, 4.1, 2.95, 0.24, 0.3, 0.24, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      return true;
    }

    case 'jo5ajlouncastle': {
      // Lush emerald pine-and-oak hills of Jabal Auf in northern Jordan
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x365314);
      b.box(0, 0.55, 0, 10.6, 1.45, 9.4, 0x3f6212);
      b.box(0, 2.0, 0, 8.4, 1.2, 7.6, 0x4d7c0f);

      // Rock-cut dry moat ringing the hilltop fortress
      b.box(0, 3.15, 0, 7.6, 0.25, 6.8, 0x57534e);
      // Stone arched entrance drawbridge on front
      b.box(0, 3.25, 3.35, 1.5, 0.28, 1.8, 0xd6c7b2);

      // AJLOUN 12TH-CENTURY AYYUBID CITADEL (compact square stone keep + 4 bold square watchtowers)
      const limestone = 0xe7dcc8;
      const trim = 0xc9b99b;
      b.box(0, 3.35, -0.1, 5.8, 2.8, 5.2, limestone);
      b.box(0, 6.15, -0.1, 6.0, 0.32, 5.4, trim);

      // Four iconic Ayyubid square corner watchtowers
      for (const [tx, tz] of [
        [-2.7, -2.4],
        [2.7, -2.4],
        [-2.7, 2.2],
        [2.7, 2.2],
      ] as [number, number][]) {
        b.box(tx, 3.35, tz, 1.9, 4.4, 1.9, limestone);
        b.box(tx, 7.75, tz, 2.05, 0.35, 2.05, trim);
        // Battlement merlons
        b.box(tx - 0.65, 8.1, tz + 0.65, 0.42, 0.35, 0.42, limestone);
        b.box(tx + 0.65, 8.1, tz + 0.65, 0.42, 0.35, 0.42, limestone);
        b.box(tx - 0.65, 8.1, tz - 0.65, 0.42, 0.35, 0.42, limestone);
        b.box(tx + 0.65, 8.1, tz - 0.65, 0.42, 0.35, 0.42, limestone);
      }
      // Central elevated Ayyubid command keep & glowing night signal-fire beacon brazier!
      b.box(0, 6.45, -0.2, 2.8, 1.9, 2.6, trim);
      b.box(0, 8.35, -0.2, 0.72, 0.55, 0.72, 0xf97316, { emissive: 0xf97316, emissiveIntensity: 1.15 });
      b.box(0, 8.9, -0.2, 0.42, 0.45, 0.42, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.2 });

      // Dense Mediterranean pine & evergreen oak trees carpeting the slopes
      for (const [px, pz, py] of [
        [-4.9, 3.6, 0.55],
        [-3.8, 4.4, 0.55],
        [4.7, 3.5, 0.55],
        [3.6, 4.5, 0.55],
        [-5.1, -2.8, 0.55],
        [5.0, -2.5, 0.55],
        [-4.2, 0.6, 2.0],
        [4.2, 0.4, 2.0],
      ] as [number, number, number][]) {
        b.box(px, py, pz, 0.24, 0.9, 0.24, 0x5c3a21);
        b.box(px, py + 0.9, pz, 1.25, 0.75, 1.25, 0x166534);
        b.box(px, py + 1.65, pz, 0.85, 0.6, 0.85, 0x15803d);
        b.box(px, py + 2.25, pz, 0.45, 0.45, 0.45, 0x22c55e);
      }
      return true;
    }

    case 'jo5danagorge': {
      // Sun-baked Wadi Araba desert canyon floor in front
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd4a373);
      // Winding dry wadi trail threading down Dana gorge
      b.box(0.4, 0.55, 1.4, 2.2, 0.14, 8.6, 0xe9c46a);

      // Dramatic multi-biome terraced RED, CORAL & IVORY SANDSTONE ESCARPMENT!
      // Left gorge massif rising high to Dana Village plateau
      b.box(-3.8, 0.55, -1.4, 5.2, 2.2, 8.4, 0xc2410c);
      b.box(-4.0, 2.75, -1.8, 4.8, 2.1, 7.2, 0xea580c);
      b.box(-4.2, 4.85, -2.4, 4.4, 1.75, 5.8, 0xf3ead8); // pale limestone highland cap

      // Right terraced flaming red-sandstone gorge walls
      b.box(4.2, 0.55, -1.0, 4.4, 2.0, 8.8, 0x9a3412);
      b.box(4.4, 2.55, -1.5, 3.8, 2.0, 7.6, 0xc2410c);
      b.box(4.6, 4.55, -2.1, 3.2, 1.65, 6.0, 0xea580c);

      // Steep rear amphitheater sandstone headwall linking the gorge
      b.box(0, 0.55, -4.4, 6.2, 2.4, 2.6, 0xb45309);
      b.box(0, 2.95, -4.7, 5.6, 2.1, 2.0, 0xd97706);

      // Restored 15th-century Ottoman stone village of OLD DANA perched on upper-left rim!
      for (const [hx, hz, hh] of [
        [-4.8, -3.2, 1.2],
        [-3.4, -3.5, 1.45],
        [-4.2, -1.6, 1.15],
        [-2.7, -2.0, 1.1],
      ] as [number, number, number][]) {
        b.box(hx, 6.6, hz, 1.25, hh, 1.15, 0xe7dcc8);
        b.box(hx, 6.6 + hh, hz, 1.32, 0.18, 1.22, 0xc2b280);
        b.box(hx, 6.6 + hh * 0.45, hz + 0.6, 0.28, 0.38, 0.08, 0x2563eb); // traditional painted shutters
      }

      // Hardy Phoenician juniper & desert acacia trees dotting the slopes
      for (const [tx, ty, tz] of [
        [-2.1, 2.75, 1.2],
        [2.6, 2.55, 1.8],
        [3.6, 4.55, -0.4],
        [-1.8, 0.55, 3.8],
        [2.4, 0.55, 4.0],
      ] as [number, number, number][]) {
        b.box(tx, ty, tz, 0.2, 0.65, 0.2, 0x78350f);
        b.box(tx, ty + 0.65, tz, 0.95, 0.55, 0.95, 0x4d7c0f);
      }
      return true;
    }

    case 'jo5madabachurch': {
      // Madaba sunlit honey-limestone courtyard plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd6c7b2);

      // ICONIC 560 CE BYZANTINE MOSAIC MAP OF THE HOLY LAND displayed in front sanctuary plaza!
      b.box(0, 0.55, 2.7, 7.6, 0.24, 4.6, 0xfef3c7); // warm stone tesserae bed
      // Decorative Greek border
      b.box(0, 0.78, 4.92, 7.6, 0.08, 0.22, 0x991b1b);
      b.box(0, 0.78, 0.48, 7.6, 0.08, 0.22, 0x991b1b);
      // Blue Dead Sea & winding Jordan River tesserae
      b.box(1.4, 0.79, 2.6, 2.6, 0.08, 1.4, 0x1d4ed8);
      b.box(0.0, 0.79, 2.6, 0.6, 0.08, 3.4, 0x3b82f6);
      // Oval walled city of Jerusalem in crimson, ochre & gold tesserae
      b.box(-1.9, 0.79, 2.6, 2.1, 0.1, 1.5, 0xdc2626);
      b.box(-1.9, 0.85, 2.6, 1.4, 0.08, 0.85, 0xfacc15);
      // Green palm & boat motifs on the map
      b.box(2.0, 0.84, 2.7, 0.45, 0.08, 0.28, 0xfef08a);
      b.box(-0.6, 0.8, 3.8, 0.65, 0.08, 0.55, 0x16a34a);
      b.box(2.8, 0.8, 1.4, 0.75, 0.08, 0.65, 0xd97706);

      // GREEK ORTHODOX CHURCH OF ST. GEORGE rising behind the mosaic floor!
      const stone = 0xe7dcc8;
      const stoneTrim = 0xc9b99b;
      b.box(0, 0.55, -2.4, 8.2, 3.4, 4.8, stone);
      b.box(0, 3.95, -2.4, 8.5, 0.35, 5.1, stoneTrim);
      // Pitched terracotta sanctuary roof
      b.box(0, 4.3, -2.4, 7.4, 0.65, 4.2, 0xb45309);
      b.box(0, 4.95, -2.4, 5.8, 0.5, 3.0, 0xc2410c);
      // Central Byzantine drum & red-tiled cupola with gilded Orthodox cross
      b.box(0, 5.45, -2.4, 2.3, 0.85, 2.3, stone);
      b.box(0, 6.3, -2.4, 2.1, 0.75, 2.1, 0xdc2626);
      b.box(0, 7.05, -2.4, 1.25, 0.45, 1.25, 0xb91c1c);
      b.box(0, 7.5, -2.4, 0.18, 0.95, 0.18, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.7 });
      b.box(0, 8.1, -2.4, 0.65, 0.16, 0.16, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.7 });

      // Stone bell tower flanking right corner
      b.box(3.5, 4.3, -0.6, 1.45, 2.7, 1.45, stone);
      b.box(3.5, 5.5, -0.6, 0.55, 0.8, 1.52, 0x334155); // arched belfry opening
      b.box(3.5, 7.0, -0.6, 1.25, 0.65, 1.25, 0xb91c1c);
      // Triple arched front church portal
      for (const px of [-2.2, 0, 2.2]) {
        b.box(px, 0.65, 0.04, 1.15, 1.9, 0.2, 0x3b2314);
      }
      return true;
    }

    case 'jo5ummqais': {
      // Olive-green northern Jordan ridge plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x65a30d);
      // Distant shimmering blue Sea of Galilee vista strip along the rear overlook
      b.box(0, 0.46, -4.6, 12.2, 0.22, 2.4, 0x0284c7, { opacity: 0.88 });
      // Stone Acropolis terrace
      b.box(0, 0.55, 0.9, 11.6, 0.75, 8.8, 0xc9b99b);

      // ICONIC JET-BLACK VOLCANIC BASALT ROMAN WEST THEATRE (left/center)!
      const basalt = 0x1c1917;
      const basaltMid = 0x292524;
      const basaltLight = 0x44403c;
      // Orchestra semicircle floor
      b.box(-1.6, 1.3, 1.8, 3.6, 0.18, 2.6, basaltLight);
      // Tiered curving black-basalt cavea seating rising in 5 dramatic steps!
      for (let t = 0; t < 5; t++) {
        const y = 1.45 + t * 0.65;
        const r = 2.4 + t * 0.7;
        // Back wall of semicircle
        b.box(-1.6, y, 1.8 - r * 0.82, r * 2.0, 0.65, 0.85, t % 2 === 0 ? basalt : basaltMid);
        // Left & right angled wing tiers
        b.box(-1.6 - r * 0.85, y, 1.8 - r * 0.32, 0.85, 0.65, r * 1.1, basaltMid);
        b.box(-1.6 + r * 0.85, y, 1.8 - r * 0.32, 0.85, 0.65, r * 1.1, basaltMid);
      }
      // Sculpted seated Roman Tyche statue accent on stage edge
      b.box(-1.6, 1.48, 2.8, 0.75, 0.95, 0.75, 0xe2e8f0);

      // CONTRASTING PALE CREAM LIMESTONE DECAPOLIS COLONNADE (right side!)
      b.box(3.7, 1.3, 1.1, 3.4, 0.45, 7.6, 0xe7dcc8); // stylobate pavement
      for (const cz of [-2.0, -0.4, 1.2, 2.8, 4.4]) {
        b.box(2.6, 1.75, cz, 0.52, 2.9, 0.52, 0xf5f5f4);
        b.box(2.6, 4.65, cz, 0.72, 0.28, 0.72, 0xe7dcc8);
        if (cz < 3.0) {
          b.box(4.8, 1.75, cz, 0.52, 2.6, 0.52, 0xf5f5f4);
        }
      }
      // Broken Greco-Roman architrave spanning three columns
      b.box(2.6, 4.93, -0.4, 0.68, 0.42, 4.0, 0xe7dcc8);

      // Silvery Galilean olive trees framing the ruin ridge
      for (const [ox, oz] of [
        [4.8, 4.2],
        [-5.2, 4.0],
        [4.9, -2.8],
      ] as [number, number][]) {
        b.box(ox, 1.3, oz, 0.26, 1.1, 0.26, 0x5c3a21);
        b.box(ox, 2.4, oz, 1.3, 0.85, 1.3, 0x84cc16);
      }
      return true;
    }

    case 'jo5littlepetra': {
      // Cool sandy floor of Siq al-Barid ("Cold Canyon")
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd4a373);
      b.box(0, 0.55, 1.6, 4.6, 0.14, 7.8, 0xe9c46a);

      // Flanking rose-gold and honey Nabataean sandstone canyon cliffs
      const rose = 0xc26d5a;
      const sandstone = 0xd98a6c;
      const ochre = 0xe2a47e;

      // Left canyon massif (with narrow Siq al-Barid cleft entry)
      b.box(-4.2, 0.55, 0.2, 4.2, 5.4, 9.8, rose);
      b.box(-4.4, 5.95, -0.2, 3.8, 2.1, 8.8, sandstone);
      // Right canyon massif housing the carved Nabataean temple facade!
      b.box(4.2, 0.55, -0.4, 4.2, 5.8, 9.8, sandstone);
      b.box(4.4, 6.35, -0.6, 3.8, 2.0, 8.8, ochre);

      // Rear sculpted Nabataean cliff & ROCK-CUT TRICLINIUM TEMPLE FACADE!
      b.box(0, 0.55, -3.2, 7.6, 6.8, 3.6, rose);
      b.box(0, 7.35, -3.4, 7.0, 1.35, 3.0, ochre);

      // Carved classical Nabataean columns, doorway & stepped crow-step frieze
      const carved = 0xf2bfa0;
      b.box(0, 0.65, -1.25, 4.8, 0.45, 0.65, carved); // carved stylobate steps
      for (const cx of [-1.9, -0.95, 0.95, 1.9]) {
        b.box(cx, 1.1, -1.32, 0.42, 3.1, 0.42, carved);
        b.box(cx, 4.2, -1.32, 0.58, 0.28, 0.58, 0xe2a47e);
      }
      // Dark carved sanctuary triclinium portal
      b.box(0, 1.1, -1.38, 1.25, 2.45, 0.35, 0x1c1917);
      // Entablature & Nabataean double crow-stepped attic pediment
      b.box(0, 4.48, -1.3, 4.8, 0.52, 0.55, carved);
      b.box(-1.2, 5.0, -1.32, 1.8, 0.55, 0.45, sandstone);
      b.box(1.2, 5.0, -1.32, 1.8, 0.55, 0.45, sandstone);
      b.box(-1.45, 5.55, -1.32, 1.0, 0.45, 0.45, carved);
      b.box(1.45, 5.55, -1.32, 1.0, 0.45, 0.45, carved);
      b.box(0, 5.1, -1.32, 0.72, 1.1, 0.45, 0xf59e0b); // central Nabataean urn motif

      // Rock-cut stone staircase climbing right cliff toward the Painted House alcove
      for (let s = 0; s < 5; s++) {
        b.box(1.85, 0.65 + s * 0.42, 2.8 - s * 0.62, 1.1, 0.42, 0.65, ochre);
      }
      // Painted House dark alcove with hint of vibrant fresco glow
      b.box(2.05, 2.75, 0.2, 0.6, 1.35, 1.25, 0x1c1917);
      b.box(2.25, 3.15, 0.2, 0.22, 0.65, 0.75, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      return true;
    }

    // ==========================================
    // 🇱🇰 SRI LANKA (+8)
    // ==========================================
    case 'lk5dambulla': {
      // Lush Central Province tropical jungle base
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      // Sweeping pale granite terrace & pilgrimage stairs
      b.box(0, 0.55, 1.4, 11.2, 0.45, 7.6, 0xcbd5e1);

      // MASSIVE OVERHANGING GRANITE ROCK OUTCROP OF DAMBULLA!
      const granite = 0x57534e;
      const graniteTop = 0x78716c;
      b.box(0, 0.95, -2.6, 11.6, 3.4, 4.6, granite);
      // Iconic sweeping overhanging granite boulder hood sheltering the cave sanctuaries!
      b.box(0, 4.15, -1.1, 11.8, 2.2, 6.8, graniteTop);
      b.box(0, 6.35, -1.6, 9.8, 1.5, 5.2, granite);
      b.box(0, 7.85, -2.0, 6.8, 0.95, 3.4, graniteTop);

      // WHITEWASHED COLONNADED CAVE TEMPLE VERANDAH tucked under the granite overhang!
      b.box(0, 1.0, 0.2, 9.6, 2.95, 2.2, 0xf8fafc);
      b.box(0, 3.7, 0.3, 9.9, 0.45, 2.45, 0xb91c1c); // Kandyan tiled overhang roof
      // Arched cave portals & warm candlelit saffron-crimson mural glow inside
      for (const px of [-3.2, -1.1, 1.1, 3.2]) {
        b.box(px, 1.05, 1.32, 1.25, 1.95, 0.22, 0x7f1d1d);
        b.box(px, 1.25, 1.38, 0.85, 1.35, 0.14, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }

      // COLOSSAL 30 m GOLDEN SEATED BUDDHA welcoming pilgrims in foreground!
      const gold = 0xfacc15;
      const goldDeep = 0xd97706;
      b.box(-2.8, 1.0, 3.6, 2.8, 0.65, 2.4, 0xfef3c7); // lotus pedestal
      b.box(-2.8, 1.65, 3.6, 2.2, 0.72, 1.6, goldDeep); // crossed legs
      b.box(-2.8, 2.37, 3.6, 1.55, 1.55, 1.1, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 }); // torso
      b.box(-2.8, 3.92, 3.6, 0.88, 0.88, 0.88, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.4 }); // head
      b.box(-2.8, 4.8, 3.6, 0.34, 0.36, 0.34, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.8 }); // ushnisha flame

      // White lotus stupa & tropical frangipani trees on right terrace
      b.box(3.4, 1.0, 3.5, 1.8, 1.2, 1.8, 0xf8fafc);
      b.box(3.4, 2.2, 3.5, 1.1, 0.75, 1.1, 0xffffff);
      b.box(3.4, 2.95, 3.5, 0.24, 0.8, 0.24, gold);
      return true;
    }

    case 'lk5galvihara': {
      // Sacred pale-sand Polonnaruwa monastery plaza plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe7dcc8);
      // Decorative reflecting lotus pool in foreground
      b.box(0, 0.45, 3.8, 8.8, 0.18, 2.2, 0x0ea5e9, { opacity: 0.85 });
      for (const lx of [-2.8, 0.4, 3.0]) {
        b.box(lx, 0.62, 3.8, 0.55, 0.14, 0.55, 0x22c55e);
        b.box(lx, 0.74, 3.8, 0.26, 0.18, 0.26, 0xf472b6); // pink lotus bloom
      }

      // SWEEPING BANDED GRAY-AND-ROSE LIVING GRANITE ROCK FACE OF GAL VIHARA!
      const granite = 0x78716c;
      const graniteBand = 0x9ca3af;
      const sculpture = 0xd6d3d1;
      b.box(0, 0.55, -2.2, 12.2, 4.8, 4.4, granite);
      b.box(0, 2.4, -2.15, 12.24, 0.65, 4.45, graniteBand); // natural swirling gneiss band
      b.box(0, 5.35, -2.5, 11.2, 1.65, 3.6, 0x57534e);

      // Low carved stone offering platform running along rock face
      b.box(0, 0.55, 0.5, 11.4, 0.42, 1.4, 0xa8a29e);

      // 1) Seated Meditation Buddha on lotus throne (far left)
      b.box(-4.4, 0.97, 0.1, 1.9, 0.55, 1.2, 0xb8a68e);
      b.box(-4.4, 1.52, 0.1, 1.65, 0.52, 0.95, sculpture);
      b.box(-4.4, 2.04, 0.1, 1.15, 1.25, 0.75, sculpture);
      b.box(-4.4, 3.29, 0.1, 0.68, 0.68, 0.68, sculpture);

      // 2) Tall 7 m Crossed-Arm Standing Buddha (center-left)
      b.box(-1.5, 0.97, 0.15, 1.35, 0.42, 1.0, 0xb8a68e); // lotus pedestal
      b.box(-1.5, 1.39, 0.15, 1.05, 2.85, 0.75, sculpture);
      b.box(-1.5, 3.1, 0.48, 1.1, 0.45, 0.25, 0xe7e5e4); // iconic crossed arms
      b.box(-1.5, 4.24, 0.15, 0.68, 0.72, 0.68, sculpture);

      // 3) MONUMENTAL 14 m RECLINING PARINIRVANA BUDDHA (right half — centerpiece!)
      b.box(2.7, 0.97, 0.35, 5.4, 0.55, 1.5, 0xb8a68e); // carved bolster plinth
      b.box(0.55, 1.52, 0.35, 0.88, 0.85, 0.95, 0xe5e7eb); // carved stone pillow
      b.box(0.75, 1.85, 0.35, 0.78, 0.75, 0.78, sculpture); // serene resting head
      b.box(2.85, 1.52, 0.35, 3.6, 1.15, 1.05, sculpture); // flowing granite robed body
      b.box(4.85, 1.52, 0.35, 0.65, 0.82, 0.9, 0xe7e5e4); // slightly offset feet

      // Offering marigold garlands along the stone ledge
      for (const gx of [-4.4, -1.5, 2.6]) {
        b.box(gx, 0.98, 1.05, 0.65, 0.18, 0.32, 0xf97316);
      }
      return true;
    }

    case 'lk5adamspeak': {
      // Deep highland cloud-forest base
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x14532d);
      // Swirling translucent silver-white SEA OF CLOUDS ringing the base of Sri Pada!
      for (const [cx, cz, cw, cd] of [
        [-3.8, 3.4, 4.2, 3.2],
        [3.8, 3.2, 4.4, 3.4],
        [-4.2, -3.0, 3.8, 3.4],
        [4.0, -3.2, 4.0, 3.2],
        [0, 4.4, 4.6, 2.4],
      ] as [number, number, number, number][]) {
        b.box(cx, 0.55, cz, cw, 0.65, cd, 0xf8fafc, { opacity: 0.72 });
      }

      // UNMISTAKABLE SYMMETRICAL EMERALD CONICAL PEAK OF ADAM'S PEAK (2,243 m)!
      const coneSteps: [number, number, number][] = [
        [9.4, 1.3, 0x166534],
        [7.6, 1.35, 0x15803d],
        [5.8, 1.35, 0x16a34a],
        [4.1, 1.3, 0x15803d],
        [2.6, 1.2, 0x4d7c0f],
      ];
      let curY = 0.55;
      for (const [w, h, col] of coneSteps) {
        b.box(0, curY, 0, w, h, w, col);
        curY += h;
      }

      // GLOWING RIBBON OF 5,500 LANTERN-LIT PILGRIMAGE STAIRS spiraling up the cone!
      const stairLights: [number, number, number][] = [
        [-3.9, 1.3, 3.9],
        [-2.8, 1.85, 3.5],
        [-1.6, 2.4, 3.1],
        [-0.3, 3.05, 2.75],
        [1.1, 3.7, 2.35],
        [2.1, 4.35, 1.6],
        [1.7, 5.0, 0.8],
        [1.1, 5.65, 0.9],
        [0.4, 6.3, 0.95],
      ];
      for (const [lx, ly, lz] of stairLights) {
        b.box(lx, ly - 0.16, lz, 0.62, 0.24, 0.62, 0xe2e8f0);
        b.box(lx, ly + 0.08, lz, 0.24, 0.26, 0.24, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.15 });
      }

      // SACRED SRI PADA SUMMIT FOOTPRINT TEMPLE crowning the apex
      b.box(0, curY, 0, 1.95, 0.45, 1.95, 0xf8fafc); // summit walled terrace
      b.box(0, curY + 0.45, 0, 1.2, 0.9, 1.2, 0xffffff);
      b.box(0, curY + 1.35, 0, 1.5, 0.35, 1.5, 0xdc2626); // crimson-gold pagoda roof
      b.box(0, curY + 1.7, 0, 0.42, 0.55, 0.42, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });

      // Golden dawn sunrise orb hovering behind summit rim
      b.box(-3.6, 6.8, -3.8, 1.25, 1.25, 0.35, 0xfde047, { emissive: 0xf97316, emissiveIntensity: 1.1 });
      return true;
    }

    case 'lk5worldsend': {
      // Distant lowland emerald tea valley floor far below the 880 m cliff
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x166534);
      // Swirling silver valley mist banking up against the vertical precipice!
      b.box(0, 0.65, 3.2, 12.2, 1.15, 4.6, 0xf1f5f9, { opacity: 0.68 });
      b.box(0, 1.8, 3.6, 11.2, 0.85, 3.4, 0xffffff, { opacity: 0.52 });

      // SHEER 880 m VERTICAL GRANITE PRECIPICE OF WORLD'S END (rear half towering straight up!)
      b.box(0, 0.55, -2.1, 12.4, 5.2, 6.8, 0x44403c);
      b.box(0, 1.8, 1.35, 11.6, 3.6, 0.45, 0x57534e); // sheer cliff vertical rock ribs
      for (const rx of [-4.2, -1.6, 1.8, 4.4]) {
        b.box(rx, 0.8, 1.55, 1.1, 4.8, 0.45, 0x292524);
      }
      // Dramatic jutting rocky World's End viewpoint prow!
      b.box(0.4, 4.4, 1.7, 2.8, 1.35, 1.5, 0x57534e);

      // LUSH MONTANE GRASSLAND & CLOUD-FOREST PLATEAU atop the sheer lip
      b.box(0, 5.75, -2.1, 12.4, 0.45, 6.8, 0x65a30d);
      b.box(0.4, 5.75, 1.7, 2.8, 0.38, 1.5, 0x84cc16);
      // Golden patana highland grass patches
      b.box(-2.8, 6.18, -1.2, 4.2, 0.16, 3.2, 0xa3e635);
      b.box(3.4, 6.18, -0.6, 3.6, 0.16, 2.6, 0xbef264);

      // Gnarled moss-draped dwarf cloud-forest trees with endemic red rhododendrons
      for (const [tx, tz] of [
        [-4.4, -3.4],
        [-2.2, -3.8],
        [3.8, -3.2],
        [4.8, -1.4],
      ] as [number, number][]) {
        b.box(tx, 6.2, tz, 0.3, 1.25, 0.3, 0x5c3a21);
        b.box(tx, 7.45, tz, 1.65, 0.65, 1.65, 0x15803d);
        b.box(tx + 0.35, 7.75, tz + 0.35, 0.42, 0.32, 0.42, 0xdc2626); // crimson rhododendron bloom
      }

      // Grazing Sri Lankan Sambar Deer on the misty plateau!
      b.box(-1.6, 6.2, -0.5, 0.95, 0.65, 0.45, 0x78350f);
      b.box(-1.1, 6.7, -0.5, 0.32, 0.55, 0.32, 0x92400e);
      b.box(-1.05, 7.25, -0.5, 0.16, 0.38, 0.42, 0xd6d3d1); // antlers
      // Wooden safety rail at the sheer World's End viewpoint
      b.box(0.4, 6.15, 2.32, 2.2, 0.45, 0.12, 0x92400e);
      return true;
    }

    case 'lk5udawalawe': {
      // Golden dry-zone savanna plain & red-earth safari track
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x84cc16);
      b.box(-2.4, 0.55, 0.4, 6.8, 0.16, 10.6, 0xa3e635);
      b.box(-4.2, 0.58, 2.2, 2.4, 0.14, 6.8, 0xc27849); // red safari jeep track

      // Shimmering turquoise WALAWE RESERVOIR across the right half
      b.box(3.0, 0.46, 0.2, 6.4, 0.24, 10.6, 0x0284c7, { opacity: 0.9 });
      b.box(2.4, 0.56, 0.8, 4.6, 0.16, 8.6, 0x38bdf8, { opacity: 0.85 });

      // Distant blue-green southern highland hills framing the rear horizon
      b.box(0, 0.55, -4.6, 12.2, 1.9, 2.2, 0x15803d);
      b.box(-2.4, 2.45, -4.8, 5.2, 1.25, 1.6, 0x166534);
      b.box(3.2, 2.45, -4.9, 4.6, 1.05, 1.5, 0x0f766e);

      // Iconic weathered SILVER DEAD-TEAK SNAGS rising from the reservoir with perched white storks!
      for (const [sx, sz, sh] of [
        [3.8, -1.6, 2.5],
        [4.8, 1.8, 2.0],
        [2.6, 3.6, 1.8],
      ] as [number, number, number][]) {
        b.box(sx, 0.65, sz, 0.26, sh, 0.26, 0xd6d3d1);
        b.box(sx + 0.35, 0.65 + sh * 0.7, sz, 0.6, 0.18, 0.18, 0xe7e5e4);
        b.box(sx, 0.65 + sh, sz, 0.28, 0.42, 0.28, 0xffffff); // perched white waterbird
      }

      // HERD OF THREE HANDCRAFTED WILD SRI LANKAN ASIAN ELEPHANTS along the shoreline!
      const ele = 0x57534e;
      const eleDark = 0x44403c;
      // Bull elephant facing water
      b.box(-0.6, 0.7, -0.4, 2.1, 1.5, 1.25, ele);
      b.box(0.65, 1.25, -0.4, 0.95, 1.0, 1.0, eleDark); // head
      b.box(1.22, 0.85, -0.4, 0.32, 0.95, 0.32, ele); // curved trunk
      b.box(1.15, 1.22, -0.1, 0.55, 0.18, 0.14, 0xfefce8); // ivory tusk
      b.box(1.15, 1.22, -0.7, 0.55, 0.18, 0.14, 0xfefce8);

      // Mother elephant
      b.box(-1.6, 0.7, 2.2, 1.85, 1.35, 1.1, eleDark);
      b.box(-0.5, 1.2, 2.2, 0.82, 0.88, 0.88, ele);
      b.box(-0.02, 0.82, 2.2, 0.28, 0.82, 0.28, eleDark);

      // Playful baby elephant calf splashing beside mother
      b.box(0.45, 0.68, 2.9, 1.05, 0.78, 0.68, 0x78716c);
      b.box(1.05, 0.95, 2.9, 0.45, 0.48, 0.48, 0x57534e);

      // Open-top forest-green safari jeep parked on the red track
      b.box(-4.2, 0.72, 2.6, 1.35, 0.75, 2.3, 0x15803d);
      b.box(-4.2, 1.47, 2.6, 1.25, 0.55, 1.8, 0xfef3c7); // canvas safari canopy
      return true;
    }

    case 'lk5koneswaram': {
      // Deep sapphire Indian Ocean plinth
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0369a1);
      b.box(0, 0.4, 1.6, 12.4, 0.18, 8.2, 0x0ea5e9, { opacity: 0.88 });
      // White crashing surf rings around the base of Swami Rock
      b.box(0, 0.54, 1.8, 8.6, 0.16, 4.6, 0xe0f2fe, { opacity: 0.85 });

      // SHEER 130 m DARK CRAGGY PROMONTORY OF SWAMI ROCK jutting into Trincomalee Bay!
      b.box(0, 0.5, -1.0, 8.4, 2.8, 6.8, 0x44403c);
      b.box(0, 3.3, -1.2, 7.6, 1.3, 5.8, 0x57534e);
      b.box(0, 4.6, -1.2, 7.2, 0.35, 5.4, 0xd6c7b2); // sacred paved temple cliff terrace

      // VIBRANT CRIMSON, SAFFRON & GOLD DRAVIDIAN KONESWARAM GOPURAM (left-center)!
      const crimson = 0xdc2626;
      const saffron = 0xf59e0b;
      const gold = 0xfacc15;
      b.box(-1.5, 4.95, -1.0, 3.2, 1.4, 2.4, 0xfef3c7); // temple hall base
      b.box(-1.5, 5.05, 0.25, 1.0, 1.2, 0.2, 0x7f1d1d); // shrine doorway
      // Tiered sculpted Dravidian gopuram pyramid
      b.box(-1.5, 6.35, -1.0, 2.8, 0.85, 2.1, crimson);
      b.box(-1.5, 7.2, -1.0, 2.25, 0.78, 1.7, saffron);
      b.box(-1.5, 7.98, -1.0, 1.7, 0.72, 1.3, crimson);
      b.box(-1.5, 8.7, -1.0, 1.2, 0.55, 0.95, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      // Golden kalasam finials across roof ridge
      for (const kx of [-1.85, -1.5, -1.15]) {
        b.box(kx, 9.25, -1.0, 0.18, 0.42, 0.18, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.85 });
      }

      // COLOSSAL GOLDEN SEATED STATUE OF LORD SHIVA gazing over Trincomalee Bay (right cliff edge)!
      b.box(2.1, 4.95, -0.4, 2.2, 0.75, 2.2, 0xf8fafc); // white cliffside pedestal
      b.box(2.1, 5.7, -0.4, 1.7, 0.65, 1.35, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 }); // seated lotus base
      b.box(2.1, 6.35, -0.4, 1.15, 1.35, 0.88, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.4 }); // torso
      b.box(2.1, 7.7, -0.4, 0.68, 0.72, 0.68, gold); // head & topknot
      b.box(2.95, 5.7, -0.4, 0.14, 2.65, 0.14, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.75 }); // golden Trishul trident
      return true;
    }

    case 'lk5nuwaraeliya': {
      // Rolling terraced emerald Ceylon highland tea hills plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      // Manicured terraced emerald tea slopes rising behind the Post Office
      b.box(0, 0.55, -2.6, 12.2, 1.45, 5.8, 0x16a34a);
      b.box(-1.4, 2.0, -3.6, 9.8, 1.4, 3.8, 0x22c55e);
      b.box(2.2, 3.4, -4.3, 5.8, 1.15, 2.2, 0x16a34a);
      // Crisp sculpted horizontal Ceylon tea-bush hedgerow bands
      for (const ty of [0.95, 1.65, 2.45, 3.15]) {
        b.box(-2.4, ty, -2.2 - (ty - 0.95) * 0.75, 6.4, 0.22, 0.65, 0x15803d);
      }

      // Neat lawn & gravel drive for the 1894 Tudor Post Office
      b.box(0, 0.55, 2.2, 9.2, 0.2, 5.4, 0x4d7c0f);
      b.box(0, 0.72, 3.6, 4.4, 0.12, 2.2, 0xd6d3d1);

      // ICONIC 1894 NUWARA ELIYA RED-BRICK TUDOR POST OFFICE!
      const brick = 0xb91c1c;
      const brickDark = 0x991b1b;
      const cream = 0xfefce8;
      const roof = 0x7f1d1d;

      // Main two-story red-brick Tudor wing
      b.box(0, 0.75, 1.0, 6.8, 2.35, 3.4, brick);
      // Crisp white Tudor half-timber trim & pitched steep gables
      b.box(-2.4, 3.1, 1.0, 2.2, 0.85, 3.6, cream);
      b.box(-2.4, 3.95, 1.0, 1.4, 0.55, 3.6, roof);
      b.box(2.4, 3.1, 1.0, 2.2, 0.85, 3.6, cream);
      b.box(2.4, 3.95, 1.0, 1.4, 0.55, 3.6, roof);
      b.box(0, 3.1, 1.0, 3.0, 0.75, 3.5, roof);

      // Central soaring TUDOR CLOCK TOWER & steep crimson spire!
      b.box(0, 0.75, 1.35, 1.85, 4.6, 1.85, brickDark);
      b.box(0, 4.2, 2.3, 0.95, 0.95, 0.12, 0xffffff, { emissive: 0xfef08a, emissiveIntensity: 0.45 }); // white clock dial
      b.box(0, 5.35, 1.35, 2.05, 0.45, 2.05, cream); // white timber belfry trim
      b.box(0, 5.8, 1.35, 1.5, 0.9, 1.5, roof);
      b.box(0, 6.7, 1.35, 0.9, 0.85, 0.9, brick);
      b.box(0, 7.55, 1.35, 0.35, 0.75, 0.35, 0xfacc15); // spire finial

      // White Tudor porch & iconic bright red colonial pillar postbox!
      b.box(0, 0.75, 2.85, 1.6, 1.35, 0.75, cream);
      b.box(2.1, 0.75, 3.4, 0.38, 0.95, 0.38, 0xef4444);
      b.box(2.1, 1.7, 3.4, 0.46, 0.18, 0.46, 0x991b1b);
      return true;
    }

    case 'lk5unawatuna': {
      // Deep Indian Ocean turquoise-to-sapphire water plinth
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7);
      // Calm reef-protected Dalawella turquoise lagoon
      b.box(0.8, 0.4, 0.6, 9.6, 0.2, 8.8, 0x06b6d4, { opacity: 0.86 });
      // Outer coral reef shelf & white breaking Indian Ocean surf along front-right edge
      b.box(2.2, 0.5, 4.5, 7.8, 0.24, 1.15, 0x78716c);
      b.box(2.2, 0.66, 4.3, 7.6, 0.16, 0.65, 0xffffff, { opacity: 0.88 });

      // Golden crescent sand beach of Unawatuna & Dalawella curving around left & rear
      b.box(-3.6, 0.5, -0.4, 5.2, 0.42, 9.4, 0xfde68a);
      b.box(0.8, 0.5, -3.6, 8.2, 0.42, 3.6, 0xfef3c7);
      // Lush emerald coastal palm fringe behind beach
      for (const [bx, bz] of [
        [-4.6, -3.8],
        [-2.4, -4.2],
        [0.4, -4.3],
        [3.2, -4.1],
      ] as [number, number][]) {
        b.box(bx, 0.9, bz, 0.26, 2.4, 0.26, 0x78350f);
        b.box(bx, 3.3, bz, 1.65, 0.32, 1.65, 0x16a34a);
      }

      // Iconic rounded FROG ROCK coastal boulder jutting into the reef lagoon
      b.box(3.8, 0.55, -0.8, 2.6, 1.45, 2.2, 0x57534e);
      b.box(3.8, 2.0, -0.8, 1.6, 0.65, 1.4, 0x78716c);

      // WORLD-FAMOUS LEANING DALAWELA COCONUT PALM ROPE SWING arching out over the water!
      for (let i = 0; i < 9; i++) {
        const px = -2.6 + i * 0.48;
        const py = 0.9 + i * 0.52;
        const pz = 0.6 + i * 0.14;
        b.box(px, py, pz, 0.36, 0.58, 0.36, 0x92400e);
      }
      // Sunlit tropical coconut palm crown high above the turquoise lagoon
      b.box(1.4, 5.55, 1.75, 2.6, 0.35, 0.72, 0x15803d);
      b.box(1.4, 5.55, 1.75, 0.72, 0.35, 2.6, 0x22c55e);
      b.box(1.4, 5.9, 1.75, 1.5, 0.3, 1.5, 0x4ade80);
      // Hanging rope swing & wooden seat soaring above the gentle waves!
      b.box(0.85, 2.45, 1.75, 0.08, 3.1, 0.08, 0xfef3c7);
      b.box(0.85, 2.35, 1.75, 0.72, 0.14, 0.36, 0x78350f);

      // Two friendly green sea turtles gliding inside the calm turtle reef lagoon!
      b.box(0.6, 0.58, 2.8, 0.65, 0.18, 0.52, 0x15803d);
      b.box(2.6, 0.58, 1.8, 0.58, 0.16, 0.46, 0x16a34a);
      return true;
    }

    // ==========================================
    // 🇳🇵 NEPAL (+8)
    // ==========================================
    case 'np5annapurna': {
      // Glacial moraine & alpine meadow basin plinth (4,130 m)
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x64748b);
      b.box(0, 0.55, 0.8, 8.2, 0.28, 6.8, 0x94a3b8); // Annapurna glacier moraine floor
      // Milky-blue glacial meltwater stream carving through the sanctuary bowl
      b.box(0.3, 0.75, 2.2, 1.4, 0.16, 5.4, 0x7dd3fc, { opacity: 0.9 });

      // 360-DEGREE HIMALAYAN SNOW AMPHITHEATRE!
      const rock = 0x334155;
      const ice = 0xbae6fd;
      const snow = 0xffffff;

      // Colossal Annapurna I (8,091 m) snow wall dominating rear-left
      b.box(-3.6, 0.55, -3.2, 5.6, 3.2, 4.6, rock);
      b.box(-3.6, 3.75, -3.4, 4.6, 2.6, 3.6, ice);
      b.box(-3.7, 6.35, -3.6, 3.2, 2.1, 2.5, snow);
      b.box(-3.8, 8.45, -3.7, 1.6, 1.2, 1.4, snow);

      // Annapurna South snow ridge curving along left rim
      b.box(-4.6, 0.55, 1.0, 3.2, 2.6, 4.8, rock);
      b.box(-4.7, 3.15, 0.8, 2.4, 2.1, 3.8, snow);

      // Iconic SACRED FISHTAIL SPIRE OF MACHAPUCHARE (6,993 m) on right!
      b.box(3.8, 0.55, -2.6, 4.8, 2.9, 4.6, rock);
      b.box(3.8, 3.45, -2.7, 3.4, 2.3, 3.2, ice);
      b.box(3.8, 5.75, -2.8, 2.0, 1.8, 1.9, snow);
      // Signature twin "fishtail" summit horns
      b.box(3.35, 7.55, -2.8, 0.75, 1.25, 0.85, snow);
      b.box(4.25, 7.55, -2.8, 0.75, 1.05, 0.85, snow);

      // High connecting glacial saddle wall at rear center
      b.box(0.4, 0.55, -4.4, 4.2, 3.6, 2.6, rock);
      b.box(0.4, 4.15, -4.5, 3.6, 2.1, 2.0, snow);

      // Annapurna Base Camp (4,130 m) stone teahouses with bright blue tin roofs!
      for (const [lx, lz] of [
        [-1.6, 1.6],
        [2.2, 2.0],
      ] as [number, number][]) {
        b.box(lx, 0.82, lz, 1.8, 0.85, 1.2, 0xd6d3d1);
        b.box(lx, 1.67, lz, 2.0, 0.25, 1.4, 0x0284c7);
      }
      // Colorful 5-element Tibetan prayer flag line strung across Base Camp cairn
      b.box(-0.6, 0.82, 0.4, 0.65, 0.95, 0.65, 0x78716c); // stone chorten cairn
      const flagColors = [0x2563eb, 0xffffff, 0xdc2626, 0x16a34a, 0xfacc15];
      for (let i = 0; i < 5; i++) {
        b.box(-1.6 + i * 0.8, 2.25, 0.8, 0.45, 0.32, 0.1, flagColors[i]);
      }
      return true;
    }

    case 'np5patandurbar': {
      // Warm terracotta-brick Patan Durbar Square royal courtyard plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xb45309);
      b.box(0, 0.55, 0, 12.2, 0.14, 11.0, 0xc26d3a);

      // EXQUISITE 1637 CARVED DARK-STONE KRISHNA MANDIR (21-pinnacle shikhara masterpiece)!
      const stone = 0x57534e;
      const stoneLight = 0x78716c;
      const gold = 0xfacc15;

      // Stepped carved stone plinth
      b.box(-1.6, 0.68, 0.4, 5.6, 0.65, 5.6, stoneLight);
      b.box(-1.6, 1.33, 0.4, 4.6, 0.5, 4.6, stone);

      // Tier 1 open pillared colonnade with corner pavilions
      b.box(-1.6, 1.83, 0.4, 3.8, 1.45, 3.8, stoneLight);
      for (const px of [-3.2, -2.1, -1.1, 0.0]) {
        b.box(px, 1.85, 2.32, 0.26, 1.4, 0.26, 0x292524);
      }
      // 8 corner & mid stone pavilion pinnacles on Tier 1
      for (const [dx, dz] of [
        [-1.8, -1.8],
        [1.8, -1.8],
        [-1.8, 1.8],
        [1.8, 1.8],
        [0, 1.8],
        [0, -1.8],
      ] as [number, number][]) {
        b.box(-1.6 + dx, 3.28, 0.4 + dz, 0.65, 0.85, 0.65, stone);
        b.box(-1.6 + dx, 4.13, 0.4 + dz, 0.2, 0.35, 0.2, gold);
      }

      // Tier 2 colonnade & inner miniature shikharas
      b.box(-1.6, 3.28, 0.4, 2.7, 1.35, 2.7, stone);
      for (const [dx, dz] of [
        [-1.1, -1.1],
        [1.1, -1.1],
        [-1.1, 1.1],
        [1.1, 1.1],
      ] as [number, number][]) {
        b.box(-1.6 + dx, 4.63, 0.4 + dz, 0.55, 0.75, 0.55, stoneLight);
        b.box(-1.6 + dx, 5.38, 0.4 + dz, 0.18, 0.32, 0.18, gold);
      }

      // Tall central curving stone Shikhara spire crowned with golden Gajur finial!
      b.box(-1.6, 4.63, 0.4, 1.65, 1.55, 1.65, stoneLight);
      b.box(-1.6, 6.18, 0.4, 1.15, 1.25, 1.15, stone);
      b.box(-1.6, 7.43, 0.4, 0.68, 0.65, 0.68, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(-1.6, 8.08, 0.4, 0.24, 0.72, 0.24, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 });

      // TALL STONE GARUDA PILLAR with gleaming gilded kneeling Garuda facing the temple
      b.box(2.0, 0.68, 2.6, 0.95, 0.55, 0.95, stone);
      b.box(2.0, 1.23, 2.6, 0.42, 2.65, 0.42, stoneLight);
      b.box(2.0, 3.88, 2.6, 0.75, 0.28, 0.75, stone);
      b.box(2.0, 4.16, 2.6, 0.58, 0.72, 0.58, gold, { emissive: 0xd97706, emissiveIntensity: 0.5 });

      // Flanking red-brick Malla Royal Palace facade with dark carved Newari timber windows
      b.box(4.2, 0.68, -1.6, 3.2, 3.8, 6.4, 0x991b1b);
      b.box(4.2, 4.48, -1.6, 3.7, 0.55, 6.8, 0x78350f); // overhanging pagoda palace roof
      for (const wz of [-3.4, -1.6, 0.2]) {
        b.box(2.58, 2.35, wz, 0.24, 1.1, 1.15, 0x3b2314);
      }
      return true;
    }

    case 'np5pashupatinath': {
      // Sacred Kathmandu riverbank plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xa8a29e);
      // Flowing SACRED BAGMATI RIVER bisecting the scene along the right-front side
      b.box(2.4, 0.46, 0.2, 3.4, 0.22, 11.2, 0x0284c7, { opacity: 0.88 });
      // Stone arched pilgrimage footbridge crossing the Bagmati
      b.box(2.4, 0.95, -2.6, 3.8, 0.35, 1.35, 0xd6d3d1);

      // Stepped stone BAGMATI GHATS & glowing evening Sandhya Aarati oil lamps!
      b.box(0.2, 0.55, 0.4, 1.4, 0.45, 10.6, 0xd6d3d1);
      b.box(-0.7, 0.55, 0.4, 1.2, 0.9, 10.6, 0xcbd5e1);
      // Glowing saffron Aarati lamps along the ghat steps
      for (const gz of [-1.2, 0.8, 2.8, 4.2]) {
        b.box(0.55, 1.0, gz, 0.32, 0.32, 0.32, 0xf97316, { emissive: 0xf97316, emissiveIntensity: 1.15 });
      }

      // GRAND TWO-TIERED GILDED PASHUPATINATH PAGODA rising on the western bank!
      b.box(-3.6, 0.55, -0.4, 5.2, 1.1, 6.8, 0xd6d3d1); // elevated temple courtyard
      // Red-brick & silver-door sanctuary base
      b.box(-3.6, 1.65, -0.4, 3.6, 2.1, 3.6, 0x991b1b);
      b.box(-1.78, 1.75, -0.4, 0.18, 1.45, 1.1, 0xe2e8f0); // silver sanctuary doorway
      // Lower sweeping GOLD-PLATED COPPER PAGODA ROOF
      b.box(-3.6, 3.75, -0.4, 5.2, 0.48, 5.2, 0xd97706);
      b.box(-3.6, 4.23, -0.4, 4.4, 0.42, 4.4, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Upper timber sanctum & second gleaming golden roof!
      b.box(-3.6, 4.65, -0.4, 2.5, 1.35, 2.5, 0x7c2d12);
      b.box(-3.6, 6.0, -0.4, 3.8, 0.45, 3.8, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      b.box(-3.6, 6.45, -0.4, 2.6, 0.42, 2.6, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Soaring golden Gajur spire pinnacle
      b.box(-3.6, 6.87, -0.4, 0.85, 0.65, 0.85, 0xfacc15);
      b.box(-3.6, 7.52, -0.4, 0.28, 0.95, 0.28, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });

      // Row of iconic domed stone Shiva Chaitya shrines along the opposite eastern bank!
      b.box(5.0, 0.55, 0.6, 2.2, 0.85, 9.8, 0xb8a68e);
      for (const cz of [-2.4, 0.0, 2.4, 4.4]) {
        b.box(5.0, 1.4, cz, 1.35, 1.25, 1.35, 0xd6d3d1);
        b.box(5.0, 2.65, cz, 0.95, 0.65, 0.95, 0xa8a29e);
        b.box(5.0, 3.3, cz, 0.28, 0.45, 0.28, 0xf59e0b);
      }
      return true;
    }

    case 'np5lomangthang': {
      // High-altitude arid ochre Mustang plateau plinth (3,840 m)
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd4a373);
      // Wind-fluted ochre, terracotta, and snow-dusted Mustang badland cliffs behind the city
      b.box(-3.6, 0.55, -4.4, 5.2, 3.6, 2.6, 0xc26d3a);
      b.box(-3.6, 4.15, -4.5, 4.0, 1.8, 2.0, 0xe9c46a);
      b.box(3.4, 0.55, -4.4, 5.4, 3.9, 2.6, 0xb45309);
      b.box(3.4, 4.45, -4.5, 4.2, 1.9, 2.0, 0xf1f5f9); // snow-dusted high Mustang crest

      // ICONIC 14TH-CENTURY RAMMED-EARTH WALLED CAPITAL OF LO MANTHANG!
      const wall = 0xf1e8dc;
      const wallTrim = 0xd6c7b2;
      // Perimeter whitewashed earthen ramparts
      b.box(0, 0.55, 3.6, 9.6, 1.85, 0.65, wall); // front wall
      b.box(-4.5, 0.55, 0.2, 0.65, 1.85, 7.2, wall); // left wall
      b.box(4.5, 0.55, 0.2, 0.65, 1.85, 7.2, wall); // right wall
      b.box(0, 0.55, -3.1, 9.6, 1.85, 0.65, wall); // rear wall
      // Sole arched northern/front earthen city gateway & corner watchtowers
      b.box(0, 0.55, 3.62, 1.4, 1.35, 0.8, 0x44403c);
      for (const [tx, tz] of [
        [-4.5, 3.6],
        [4.5, 3.6],
        [-4.5, -3.1],
        [4.5, -3.1],
      ] as [number, number][]) {
        b.box(tx, 0.55, tz, 1.25, 2.55, 1.25, wallTrim);
      }

      // 4-story whitewashed ROYAL PALACE OF LO in the heart of the walled city!
      b.box(0.2, 0.55, 0.2, 3.4, 3.9, 2.8, 0xf8fafc);
      b.box(0.2, 4.45, 0.2, 3.55, 0.32, 2.95, 0x991b1b); // sacred crimson monastery roof frieze
      for (const wx of [-0.9, 0.2, 1.3]) {
        b.box(wx, 2.9, 1.62, 0.42, 0.58, 0.1, 0x1c1917);
        b.box(wx, 1.75, 1.62, 0.42, 0.52, 0.1, 0x1c1917);
      }

      // BOLD CRIMSON 15TH-CENTURY THUBCHEN & JAMPA GOMPAS (signature of Lo Manthang!)
      b.box(-2.8, 0.55, -1.2, 2.4, 3.2, 2.5, 0x991b1b);
      b.box(-2.8, 3.75, -1.2, 2.55, 0.28, 2.65, 0xfacc15); // gilded gompa cornice
      b.box(2.9, 0.55, -1.0, 2.2, 2.8, 2.2, 0xb91c1c);
      b.box(2.9, 3.35, -1.0, 2.35, 0.24, 2.35, 0xf59e0b);

      // Cluster of white flat-roofed Mustangi houses & whitewashed Chorten stupa
      b.box(-2.6, 0.55, 1.8, 1.9, 1.7, 1.8, 0xf5f5f4);
      b.box(2.7, 0.55, 1.8, 1.8, 1.6, 1.7, 0xf5f5f4);
      b.box(-3.6, 0.55, 4.8, 0.95, 1.1, 0.95, 0xffffff); // entrance chorten stupa
      b.box(-3.6, 1.65, 4.8, 0.45, 0.75, 0.45, 0xfacc15);
      return true;
    }

    case 'np5nagarkot': {
      // Soft glowing silver-white morning Kathmandu Valley cloud sea at front base
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x365314);
      b.box(0, 0.52, 4.2, 12.4, 0.65, 3.0, 0xf8fafc, { opacity: 0.72 });

      // Stepped emerald pine forest & golden mustard terraces climbing to 2,175 m Nagarkot ridge
      b.box(0, 0.55, 1.4, 11.8, 1.0, 4.4, 0xeab308); // golden terraced mustard fields
      b.box(0, 1.55, 0.4, 11.0, 1.1, 4.2, 0x3f6212); // pine ridge
      b.box(0, 2.65, 0.2, 9.6, 0.85, 3.2, 0x4d7c0f);

      // ICONIC NAGARKOT SUNRISE VIEW TOWER & wooden prayer-flag ridge deck!
      b.box(2.2, 3.5, 0.5, 2.4, 0.28, 2.2, 0xd6d3d1);
      // Steel lattice lookout tower legs
      for (const [lx, lz] of [
        [1.5, -0.1],
        [2.9, -0.1],
        [1.5, 1.1],
        [2.9, 1.1],
      ] as [number, number][]) {
        b.box(lx, 3.78, lz, 0.22, 2.8, 0.22, 0x94a3b8);
      }
      b.box(2.2, 6.58, 0.5, 2.2, 0.28, 2.0, 0xdc2626); // elevated panoramic deck
      b.box(2.2, 6.86, 0.5, 1.8, 0.45, 1.6, 0xfef3c7, { opacity: 0.7 });

      // Pine forest grove on left half of the ridge
      for (const [px, pz] of [
        [-3.8, 0.8],
        [-2.2, 1.2],
        [-4.2, -0.4],
        [-1.0, 0.2],
      ] as [number, number][]) {
        b.box(px, 3.5, pz, 0.24, 0.8, 0.24, 0x5c3a21);
        b.box(px, 4.3, pz, 1.15, 0.75, 1.15, 0x166534);
        b.box(px, 5.05, pz, 0.72, 0.65, 0.72, 0x15803d);
      }

      // SWEEPING 300 km HIMALAYAN SUNRISE HORIZON bathed in warm peach-gold alpenglow!
      const peaks: [number, number, number, number][] = [
        [-4.4, -3.8, 3.2, 5.8],
        [-1.6, -4.1, 3.6, 7.2],
        [1.6, -4.2, 3.4, 6.6],
        [4.4, -3.9, 3.0, 5.6],
      ];
      for (const [px, pz, pw, ph] of peaks) {
        b.box(px, 0.55, pz, pw, ph * 0.52, 2.4, 0x475569);
        b.box(px, 0.55 + ph * 0.52, pz, pw * 0.72, ph * 0.28, 1.8, 0xf8fafc);
        // Alpenglow sunlit rose-gold summits!
        b.box(px, 0.55 + ph * 0.8, pz, pw * 0.42, ph * 0.22, 1.2, 0xfda4af, {
          emissive: 0xfb923c,
          emissiveIntensity: 0.45,
        });
      }
      // Rising golden Himalayan sunrise orb
      b.box(-0.2, 6.9, -4.8, 1.35, 1.35, 0.25, 0xfef08a, { emissive: 0xf97316, emissiveIntensity: 1.2 });
      return true;
    }

    case 'np5bandipur': {
      // Emerald hilltop saddle ridge plinth (1,030 m)
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x3f6212);
      // Iconic gleaming car-free GRAY FLAGSTONE BAZAAR PROMENADE running down the center!
      b.box(0, 0.55, 0.2, 11.8, 0.35, 10.2, 0x94a3b8);
      b.box(0, 0.9, 0.6, 3.6, 0.14, 9.4, 0xcbd5e1);

      // Symmetrical rows of 18TH-CENTURY NEWARI TERRACOTTA-BRICK MERCHANT TOWNHOUSES!
      const brick = 0xb45309;
      const brickRed = 0x9a3412;
      const timber = 0x3b2314;
      const slate = 0x475569;

      for (const side of [-1, 1]) {
        const bx = side * 3.7;
        for (let i = 0; i < 3; i++) {
          const bz = -2.0 + i * 2.8;
          const h = i === 1 ? 3.1 : 2.75;
          b.box(bx, 0.9, bz, 3.2, h, 2.55, i % 2 === 0 ? brick : brickRed);
          // Overhanging gray slate pitched Newari roofs
          b.box(bx, 0.9 + h, bz, 3.85, 0.45, 2.75, slate);
          b.box(bx, 0.9 + h + 0.45, bz, 2.4, 0.38, 2.55, 0x334155);
          // Carved dark-timber projecting balconies facing the pedestrian bazaar
          b.box(bx - side * 1.72, 2.15, bz, 0.42, 0.85, 1.65, timber);
          b.box(bx - side * 1.68, 2.35, bz, 0.16, 0.42, 1.1, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.45 });
        }
      }

      // Vibrant crimson-magenta BOUGAINVILLEA blossoms cascading along the wooden eaves!
      for (const [fx, fy, fz] of [
        [-2.0, 3.35, 0.8],
        [2.0, 3.1, -1.8],
        [2.0, 3.2, 3.4],
      ] as [number, number, number][]) {
        b.box(fx, fy, fz, 0.75, 0.65, 1.15, 0xdb2777);
        b.box(fx, fy + 0.35, fz, 0.48, 0.38, 0.72, 0xf472b6);
      }

      // Small white-and-gold Bindabasini pagoda temple anchoring the far end of the bazaar
      b.box(0, 0.9, -3.9, 2.2, 1.6, 2.0, 0xf8fafc);
      b.box(0, 2.5, -3.9, 2.8, 0.42, 2.5, 0x991b1b);
      b.box(0, 2.92, -3.9, 1.6, 0.8, 1.5, 0xfef3c7);
      b.box(0, 3.72, -3.9, 2.1, 0.38, 1.9, 0xd97706);
      b.box(0, 4.1, -3.9, 0.25, 0.65, 0.25, 0xfacc15);

      // Sunlit pedestrian café umbrellas along the car-free flagstone bazaar
      for (const [ux, uz] of [
        [-1.0, 3.2],
        [1.0, 1.4],
      ] as [number, number][]) {
        b.box(ux, 1.04, uz, 0.14, 0.95, 0.14, 0x78350f);
        b.box(ux, 1.99, uz, 1.05, 0.2, 1.05, 0xdc2626);
      }
      return true;
    }

    case 'np5raralake': {
      // Remote Karnali alpine valley plinth (2,990 m)
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x14532d);
      // MIRROR-CLEAR SAPPHIRE & TURQUOISE 167 m DEEP RARA LAKE BASIN!
      b.box(0, 0.44, 0.9, 10.6, 0.25, 7.8, 0x1d4ed8, { opacity: 0.92 });
      b.box(0, 0.56, 1.2, 8.2, 0.18, 5.6, 0x0284c7, { opacity: 0.88 });
      b.box(-0.6, 0.64, 1.6, 5.4, 0.12, 3.2, 0x06b6d4, { opacity: 0.82 });

      // Encircling emerald alpine meadows & distant snow-dusted Karnali mountain ridges
      b.box(0, 0.55, -4.1, 12.4, 2.2, 3.2, 0x166534);
      b.box(-3.2, 2.75, -4.4, 5.4, 2.1, 2.4, 0x334155);
      b.box(-3.2, 4.85, -4.5, 3.6, 1.35, 1.8, 0xf8fafc); // snow-capped Karnali crest
      b.box(3.4, 2.75, -4.5, 5.2, 1.85, 2.2, 0x475569);
      b.box(3.4, 4.6, -4.6, 3.4, 1.1, 1.6, 0xe2e8f0);

      // Left & right blue-pine and spruce conifer wooded promontories hugging the lake
      b.box(-5.3, 0.55, 0.6, 2.2, 1.15, 7.6, 0x15803d);
      b.box(5.3, 0.55, 0.6, 2.2, 1.15, 7.6, 0x15803d);
      for (const [cx, cy, cz] of [
        [-5.2, 1.7, -1.6],
        [-5.1, 1.7, 0.8],
        [-5.2, 1.7, 3.0],
        [5.2, 1.7, -1.2],
        [5.1, 1.7, 1.4],
        [5.2, 1.7, 3.4],
        [-2.2, 2.75, -3.0],
        [1.8, 2.75, -3.1],
      ] as [number, number, number][]) {
        b.box(cx, cy, cz, 0.22, 0.65, 0.22, 0x5c3a21);
        b.box(cx, cy + 0.65, cz, 1.1, 0.7, 1.1, 0x065f46);
        b.box(cx, cy + 1.35, cz, 0.7, 0.65, 0.7, 0x047857);
        b.box(cx, cy + 2.0, cz, 0.36, 0.5, 0.36, 0x10b981);
      }

      // Rustic timber viewing jetty & tiny wooden rowboat gliding on the sapphire mirror!
      b.box(-1.6, 0.72, 4.6, 1.1, 0.22, 2.6, 0x92400e);
      b.box(1.4, 0.7, 2.2, 1.45, 0.28, 0.62, 0xb45309); // wooden boat
      b.box(1.4, 0.98, 2.2, 0.38, 0.32, 0.38, 0xef4444); // rower accent
      return true;
    }

    case 'np5gosaikunda': {
      // High-alpine 4,380 m dark Langtang granite cirque plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x475569);
      // SACRED TURQUOISE & ICE-RIMMED GLACIAL TARN OF GOSAIKUNDA!
      b.box(-0.2, 0.44, 1.0, 8.6, 0.25, 6.8, 0x0891b2, { opacity: 0.92 });
      b.box(-0.2, 0.56, 1.0, 6.2, 0.16, 4.6, 0x22d3ee, { opacity: 0.85 });
      // Crisp frozen translucent alpine ice-shelf collars hugging the shoreline!
      b.box(-3.6, 0.64, 1.4, 1.8, 0.14, 4.8, 0xe0f2fe, { opacity: 0.82 });
      b.box(3.2, 0.64, 0.6, 1.6, 0.14, 4.2, 0xf0f9ff, { opacity: 0.82 });
      b.box(-0.4, 0.64, 3.9, 5.4, 0.14, 1.1, 0xe0f2fe, { opacity: 0.82 });

      // Jagged snow-streaked Langtang granite crags encircling the sacred basin
      const crag = 0x334155;
      const snow = 0xf8fafc;
      b.box(-3.8, 0.55, -3.6, 4.8, 3.6, 3.6, crag);
      b.box(-3.9, 4.15, -3.8, 3.2, 2.1, 2.4, snow);
      b.box(0.6, 0.55, -4.1, 4.6, 4.4, 3.0, 0x1e293b);
      b.box(0.6, 4.95, -4.2, 3.0, 2.3, 2.1, snow);
      b.box(4.4, 0.55, -3.2, 3.8, 3.2, 3.8, crag);
      b.box(4.5, 3.75, -3.4, 2.4, 1.8, 2.5, snow);

      // Rocky boulder shoreline & sacred STONE TRISHUL (SHIVA TRIDENT) SHRINE on right promontory!
      b.box(4.2, 0.55, 1.8, 2.8, 1.25, 3.4, 0x64748b);
      b.box(4.0, 1.8, 1.6, 1.35, 0.65, 1.35, 0xd6d3d1); // rock altar
      // Gleaming golden Trishul (Lord Shiva's three-pronged trident)
      b.box(4.0, 2.45, 1.6, 0.18, 2.25, 0.18, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.7 });
      b.box(4.0, 3.85, 1.6, 1.05, 0.18, 0.18, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.7 });
      b.box(3.52, 4.03, 1.6, 0.16, 0.65, 0.16, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.85 });
      b.box(4.48, 4.03, 1.6, 0.16, 0.65, 0.16, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.85 });
      b.box(4.0, 4.7, 1.6, 0.18, 0.45, 0.18, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 });

      // Fluttering multicolored Tibetan prayer-flag string spanning granite boulders across the lake rim!
      const flagColors = [0x2563eb, 0xffffff, 0xdc2626, 0x16a34a, 0xfacc15];
      b.box(-4.6, 0.55, 2.4, 1.4, 1.4, 1.4, 0x64748b);
      for (let i = 0; i < 7; i++) {
        b.box(-3.6 + i * 1.15, 2.55 + Math.sin(i * 0.5) * 0.25, -1.6 + i * 0.45, 0.52, 0.36, 0.1, flagColors[i % 5]);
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
