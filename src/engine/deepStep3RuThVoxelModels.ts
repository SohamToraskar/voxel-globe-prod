import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 3 — Russia (+14) & Thailand (+12) = 26 models
export function buildDeepStep3RuThVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇷🇺 RUSSIA (+14)
    // ==========================================
    case 'ru3kazankremlin': {
      // Volga-Kazanka river band & lush emerald Kazan Citadel hill
      b.box(0, 0, 3.8, 13.0, 0.5, 4.2, 0x0284c7);
      b.box(0, 0, -1.6, 13.0, 1.2, 7.6, 0x15803d);
      b.box(0, 1.2, -1.6, 11.8, 0.55, 6.8, 0xe2e8f0); // Kremlin plaza
      // White-limestone Kazan Kremlin fortress perimeter walls & corner green-spired watchtowers
      b.box(0, 1.75, 1.7, 11.4, 1.35, 0.55, 0xf8fafc);
      b.box(-5.5, 1.75, -1.5, 0.55, 1.35, 6.4, 0xf8fafc);
      b.box(5.5, 1.75, -1.5, 0.55, 1.35, 6.4, 0xf8fafc);
      for (const [tx, tz] of [[-5.4, 1.7], [5.4, 1.7], [-5.4, -4.5], [5.4, -4.5]]) {
        b.box(tx, 1.75, tz, 1.35, 2.4, 1.35, 0xf1f5f9);
        b.box(tx, 4.15, tz, 1.1, 0.9, 1.1, 0x047857); // emerald Tatar watchtower roof
        b.box(tx, 5.05, tz, 0.55, 0.8, 0.55, 0x065f46);
      }
      // Iconic KUL SHARIF MOSQUE — gleaming white marble cubic hall & soaring turquoise ribbed dome!
      const mx = -1.0;
      const mz = -1.6;
      b.box(mx, 1.75, mz, 5.2, 2.9, 4.8, 0xffffff);
      b.box(mx, 2.35, mz + 2.44, 1.8, 1.8, 0.14, 0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.45 }); // grand arched portal
      b.box(mx, 4.65, mz, 4.2, 0.8, 4.0, 0xe2e8f0); // octagonal drum
      // Iconic ribbed turquoise-blue central dome + golden crescent finial
      b.box(mx, 5.45, mz, 3.2, 1.2, 3.2, 0x0ea5e9);
      b.box(mx, 6.65, mz, 2.3, 1.1, 2.3, 0x0284c7);
      b.box(mx, 7.75, mz, 1.2, 0.75, 1.2, 0x38bdf8);
      b.box(mx, 8.5, mz, 0.25, 0.95, 0.25, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 });
      // Four soaring white marble minarets with twin turquoise conical spires
      for (const [dx, dz] of [[-2.5, 2.2], [2.5, 2.2], [-2.5, -2.2], [2.5, -2.2]]) {
        b.box(mx + dx, 1.75, mz + dz, 0.75, 5.6, 0.75, 0xf8fafc);
        b.box(mx + dx, 6.8, mz + dz, 1.05, 0.3, 1.05, 0x0284c7); // balcony collar
        b.box(mx + dx, 7.35, mz + dz, 0.6, 1.25, 0.6, 0x0ea5e9);
        b.box(mx + dx, 8.6, mz + dz, 0.28, 1.0, 0.28, 0x38bdf8);
        b.box(mx + dx, 9.6, mz + dz, 0.16, 0.55, 0.16, 0xfacc15);
      }
      // Famous leaning terracotta-red Söyembikä tiered watchtower on the right!
      const sx = 3.6;
      const sz = -2.0;
      b.box(sx, 1.75, sz, 1.8, 1.8, 1.8, 0xb91c1c);
      b.box(sx + 0.12, 3.55, sz, 1.45, 1.5, 1.45, 0xc2410c);
      b.box(sx + 0.24, 5.05, sz, 1.1, 1.35, 1.1, 0xb91c1c);
      b.box(sx + 0.34, 6.4, sz, 0.75, 1.25, 0.75, 0x047857); // green spire
      b.box(sx + 0.38, 7.65, sz, 0.2, 0.65, 0.2, 0xfacc15);
      return true;
    }

    case 'ru3mountelbrus': {
      // Deep emerald Baksan Caucasus alpine foothills & pine valley floor
      b.box(0, 0, 0, 13.0, 0.8, 11.8, 0x166534);
      // Dark volcanic basalt base massif of Mount Elbrus
      b.box(0, 0.8, -0.6, 11.6, 1.8, 9.4, 0x475569);
      b.box(0, 2.6, -0.9, 9.8, 1.8, 7.8, 0x64748b);
      // Gleaming blue-white Caucasus glacial aprons sweeping down both flanks
      b.box(-2.4, 3.6, 1.6, 3.8, 1.1, 3.2, 0xbae6fd);
      b.box(2.2, 3.5, 1.8, 3.4, 1.0, 3.0, 0x7dd3fc);
      b.box(0, 4.4, -1.0, 8.6, 1.5, 6.4, 0xe2e8f0);
      // Iconic TWIN SNOW VOLCANIC SUMMITS separated by the high glacial saddle!
      // West Peak (5,642 m — taller, left)
      b.box(-2.3, 5.9, -1.0, 4.0, 1.6, 4.2, 0xf1f5f9);
      b.box(-2.4, 7.5, -1.0, 2.9, 1.5, 3.1, 0xf8fafc);
      b.box(-2.5, 9.0, -1.0, 1.9, 1.2, 2.0, 0xffffff);
      b.box(-2.5, 10.2, -1.0, 1.0, 0.75, 1.1, 0xffffff, { emissive: 0xbae6fd, emissiveIntensity: 0.2 });
      // High snowy saddle connecting the twin cones
      b.box(0.0, 5.9, -1.0, 2.0, 1.15, 2.6, 0xe0f2fe);
      // East Peak (5,621 m — slightly lower, right)
      b.box(2.3, 5.9, -0.9, 3.7, 1.5, 3.9, 0xf1f5f9);
      b.box(2.4, 7.4, -0.9, 2.6, 1.35, 2.8, 0xf8fafc);
      b.box(2.5, 8.75, -0.9, 1.6, 1.05, 1.7, 0xffffff);
      b.box(2.5, 9.8, -0.9, 0.85, 0.6, 0.9, 0xffffff);
      // High-altitude Garabashi barrel-hut refuge camp & cableway cabin glowing warm amber!
      b.box(1.8, 4.5, 2.4, 1.8, 0.85, 1.2, 0xdc2626); // bright red mountain refuge barrels
      b.box(1.8, 4.7, 3.04, 1.2, 0.4, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(-0.6, 2.6, 3.4, 0.8, 0.65, 0.7, 0xeab308); // alpine gondola car
      // Caucasus pine trees along the foreground valley
      for (const [tx, tz] of [[-5.0, 4.0], [-3.2, 4.4], [-1.0, 4.5], [2.4, 4.2], [4.8, 3.8]]) {
        b.box(tx, 0.8, tz, 0.3, 0.65, 0.3, 0x451a03);
        b.box(tx, 1.4, tz, 1.15, 1.35, 1.15, 0x064e3b);
        b.box(tx, 2.75, tz, 0.65, 0.75, 0.65, 0xf8fafc);
      }
      return true;
    }

    case 'ru3moscowkremlin': {
      // Moskva River embankment in front & stone Red Square plaza
      b.box(0, 0, 3.8, 13.0, 0.5, 4.0, 0x1d4ed8);
      b.box(0, 0.5, 2.0, 13.0, 0.55, 1.2, 0x94a3b8); // granite river quay
      b.box(0, 0, -1.6, 13.0, 1.1, 6.8, 0x64748b);
      // Iconic terracotta-red Moscow Kremlin fortress wall with swallowtail battlements!
      b.box(0, 1.1, 1.2, 12.6, 2.2, 0.75, 0xb91c1c);
      for (let mx = -5.6; mx <= 5.6; mx += 1.12) {
        b.box(mx, 3.3, 1.2, 0.62, 0.55, 0.78, 0x991b1b); // swallowtail merlons
      }
      // GRAND KREMLIN PALACE rising in sunlit imperial ochre & white behind the wall
      const px = -1.6;
      const pz = -2.2;
      b.box(px, 1.1, pz, 7.6, 3.4, 3.8, 0xfef3c7); // warm imperial cream-ochre facade
      b.box(px, 1.1, pz + 1.94, 7.6, 0.8, 0.14, 0xf8fafc); // white ground arcade
      // Two grand rows of golden-arched palace windows glowing softly
      for (let wx = -4.6; wx <= 1.4; wx += 1.2) {
        b.box(wx, 2.15, pz + 1.94, 0.65, 0.9, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        b.box(wx, 3.35, pz + 1.94, 0.65, 0.85, 0.12, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      }
      // Pale-emerald imperial mansard roof & gleaming golden central cupola + Russian tricolor flag
      b.box(px, 4.5, pz, 7.8, 0.9, 4.0, 0x10b981);
      b.box(px, 5.4, pz, 2.4, 1.0, 2.4, 0xfef3c7);
      b.box(px, 6.4, pz, 1.8, 1.0, 1.8, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      b.box(px, 7.4, pz, 0.18, 1.4, 0.18, 0xfde047);
      // Iconic SPASSKAYA CLOCK TOWER on the right!
      const sx = 4.0;
      const sz = 0.8;
      b.box(sx, 1.1, sz, 2.5, 4.2, 2.5, 0xb91c1c); // red-brick tower shaft
      b.box(sx, 1.1, sz + 1.28, 1.1, 1.8, 0.16, 0x1e293b); // ceremonial Spassky archway
      b.box(sx, 5.3, sz, 2.8, 0.55, 2.8, 0xf8fafc); // white stone Gothic collar
      // Iconic black-and-gold Spasskaya Clock Tier!
      b.box(sx, 5.85, sz, 2.2, 1.8, 2.2, 0x991b1b);
      b.box(sx, 6.25, sz + 1.13, 1.25, 1.25, 0.12, 0x0f172a);
      b.box(sx, 6.35, sz + 1.18, 0.95, 0.95, 0.1, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.8 }); // glowing clock dial
      b.box(sx, 6.25, sz - 1.13, 1.25, 1.25, 0.12, 0x0f172a);
      b.box(sx, 6.35, sz - 1.18, 0.95, 0.95, 0.1, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Soaring emerald tent-roof spire & glowing CRIMSON RUBY STAR!
      b.box(sx, 7.65, sz, 1.65, 1.4, 1.65, 0x065f46);
      b.box(sx, 9.05, sz, 1.0, 1.35, 1.0, 0x047857);
      b.box(sx, 10.4, sz, 0.45, 0.95, 0.45, 0x065f46);
      b.box(sx, 11.35, sz, 0.85, 0.85, 0.35, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 1.0 }); // glowing ruby Kremlin star
      return true;
    }

    case 'ru3spilledblood': {
      // Griboedov Canal turquoise water, granite embankment & cast-iron Saint Petersburg bridge
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x0e7490);
      b.box(0, 0.55, 2.0, 13.0, 0.45, 1.0, 0x94a3b8); // granite quay
      b.box(-3.6, 0.75, 3.8, 2.2, 0.35, 3.8, 0x334155); // iron canal bridge
      b.box(0, 0, -1.6, 13.0, 1.0, 6.8, 0xcbd5e1);
      // Warm terracotta-brick Russian Revival cathedral cube with white & turquoise kokoshnik trim
      b.box(0, 1.0, -1.4, 6.4, 3.6, 5.8, 0x9a3412);
      b.box(0, 4.6, -1.4, 6.7, 0.45, 6.1, 0xf8fafc); // decorative white kokoshnik cornice
      b.box(0, 5.05, -1.4, 5.6, 0.55, 5.0, 0x0ea5e9); // turquoise enamel frieze
      // Ornate western porch & mosaic gable portal facing the canal
      b.box(0, 1.0, 1.8, 2.8, 2.6, 1.4, 0xb45309);
      b.box(0, 1.4, 2.54, 1.35, 1.65, 0.14, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 }); // mosaic icon panel
      b.box(0, 3.6, 1.8, 2.0, 1.4, 1.2, 0x047857);
      b.box(0, 5.0, 1.8, 1.1, 1.2, 1.1, 0xfacc15); // golden porch cupola
      // Central tall octagonal tent spire & iconic swirling multi-colored enamel ONION DOMES!
      b.box(0, 5.6, -1.4, 2.6, 1.9, 2.6, 0xb91c1c);
      b.box(0, 7.5, -1.4, 1.85, 1.4, 1.85, 0x16a34a); // green-and-gold central tent
      b.box(0, 8.9, -1.4, 1.55, 1.25, 1.55, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 }); // radiant gold crown dome
      b.box(0, 10.15, -1.4, 0.2, 1.0, 0.2, 0xfde047);
      // Four dazzling polychrome swirling corner onion domes (cobalt, emerald, crimson-white, turquoise-gold)!
      const domes: [number, number, number, number][] = [
        [-2.2, 0.4, 0x2563eb, 0xfacc15],  // cobalt & gold
        [2.2, 0.4, 0x10b981, 0xffffff],   // emerald & white
        [-2.2, -3.2, 0xe11d48, 0xfef08a], // crimson & cream
        [2.2, -3.2, 0x06b6d4, 0xf59e0b],  // turquoise & amber
      ];
      for (const [dx, dz, c1, c2] of domes) {
        b.box(dx, 5.6, dz, 1.35, 1.35, 1.35, 0xf8fafc); // white drum
        b.box(dx, 6.95, dz, 1.75, 0.7, 1.75, c1);       // bulbous lower onion
        b.box(dx, 7.65, dz, 1.5, 0.65, 1.5, c2);        // bright spiral band
        b.box(dx, 8.3, dz, 1.0, 0.65, 1.0, c1);         // onion taper
        b.box(dx, 8.95, dz, 0.18, 0.85, 0.18, 0xfacc15); // Orthodox cross
      }
      return true;
    }

    case 'ru3altaibelukha': {
      // Mirror-like glacier-fed turquoise Akkem Lake in foreground & Altai rocky shore
      b.box(0, 0, 2.8, 13.0, 0.55, 5.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.22 });
      b.box(0, 0.52, 2.6, 5.6, 0.1, 3.0, 0xe0f2fe, { opacity: 0.55 }); // snow-peak lake reflection!
      b.box(0, 0, -2.6, 13.0, 0.95, 5.8, 0x475569);
      // Towering razor-edged granite & glacial massif of MOUNT BELUKHA (4,506 m)!
      b.box(0, 0.95, -2.4, 11.4, 2.2, 5.2, 0x334155);
      b.box(-2.4, 3.15, -2.4, 5.6, 2.0, 4.2, 0x64748b);
      b.box(2.4, 3.15, -2.5, 5.6, 2.2, 4.2, 0x475569);
      // Cascading glacial Ak-Kem Wall ice tongue plunging toward the lake
      b.box(0.0, 1.2, -0.3, 3.4, 3.6, 2.0, 0xbae6fd);
      b.box(0.0, 4.8, -1.6, 5.2, 1.6, 3.0, 0xe0f2fe);
      // Twin razor-sharp pyramidal snow summits (East Peak 4,506 m right, West Peak 4,435 m left)!
      // West Peak
      b.box(-2.6, 5.15, -2.4, 3.6, 1.8, 3.2, 0xf1f5f9);
      b.box(-2.7, 6.95, -2.4, 2.3, 1.5, 2.2, 0xffffff);
      b.box(-2.7, 8.45, -2.4, 1.1, 1.2, 1.2, 0xfef9c3); // golden-hour alpine summit glow
      // East Peak (tallest summit of Siberia!)
      b.box(2.2, 5.35, -2.5, 4.0, 2.0, 3.4, 0xf1f5f9);
      b.box(2.3, 7.35, -2.5, 2.6, 1.7, 2.4, 0xffffff);
      b.box(2.3, 9.05, -2.5, 1.3, 1.35, 1.3, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.25 });
      // Golden autumn Siberian larch & emerald taiga spruce framing Akkem Lake!
      const trees: [number, number, number][] = [
        [-5.2, 1.6, 0xeab308], [-4.1, 2.8, 0xca8a04], [-5.4, 3.8, 0x15803d],
        [4.8, 1.8, 0xf59e0b], [5.4, 3.2, 0xeab308], [3.8, 3.9, 0x166534],
      ];
      for (const [tx, tz, col] of trees) {
        b.box(tx, 0.55, tz, 0.3, 0.8, 0.3, 0x78350f);
        b.box(tx, 1.25, tz, 1.25, 1.5, 1.25, col);
        b.box(tx, 2.75, tz, 0.7, 0.9, 0.7, col);
      }
      return true;
    }

    case 'ru3suzdalkremlin': {
      // Gentle Kamenka River bend & grassy medieval Golden Ring rampart mound
      b.box(0, 0, 3.6, 13.0, 0.5, 4.2, 0x0284c7);
      b.box(0, 0, -1.6, 13.0, 1.35, 7.4, 0x16a34a); // green medieval earthen ramparts
      b.box(0, 1.35, -1.6, 11.2, 0.35, 6.2, 0xe7e5e4);
      // Iconic white-stone CATHEDRAL OF THE NATIVITY OF THE VIRGIN!
      const cx = -1.6;
      const cz = -1.4;
      b.box(cx, 1.7, cz, 4.8, 3.6, 4.6, 0xf8fafc); // carved white-stone walls
      b.box(cx, 3.2, cz + 2.34, 4.9, 0.35, 0.14, 0xd6d3d1); // carved arcade belt
      b.box(cx, 1.7, cz + 2.34, 1.2, 1.7, 0.16, 0xfacc15); // famed 13th-c Golden Gates portal
      // Five royal-blue onion domes speckled with glittering GOLDEN STARS!
      const blueDomes: [number, number, number][] = [
        [cx, cz, 1.75],
        [cx - 1.6, cz + 1.5, 1.15],
        [cx + 1.6, cz + 1.5, 1.15],
        [cx - 1.6, cz - 1.5, 1.15],
        [cx + 1.6, cz - 1.5, 1.15],
      ];
      for (const [dx, dz, s] of blueDomes) {
        b.box(dx, 5.3, dz, s * 0.78, 1.25, s * 0.78, 0xf1f5f9); // white drum
        b.box(dx, 6.55, dz, s * 1.08, s * 0.85, s * 1.08, 0x1e3a8a); // midnight-blue onion dome
        b.box(dx, 6.85, dz + s * 0.56, 0.25, 0.25, 0.1, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 }); // golden star!
        b.box(dx, 6.55 + s * 0.85, dz, s * 0.62, s * 0.5, s * 0.62, 0x1d4ed8);
        b.box(dx, 6.55 + s * 1.35, dz, 0.16, 0.75, 0.16, 0xfacc15); // golden cross
      }
      // Archbishop's Chambers white-and-ochre gallery wing & octagonal tent-roofed Bell Tower!
      b.box(2.6, 1.7, -2.6, 4.2, 2.2, 2.2, 0xfef3c7);
      b.box(2.6, 3.9, -2.6, 4.5, 0.85, 2.5, 0x15803d); // sloped green roof
      const bx = 3.4;
      const bz = 0.6;
      b.box(bx, 1.7, bz, 1.9, 3.8, 1.9, 0xf8fafc); // octagonal white belfry
      b.box(bx, 4.3, bz + 0.98, 0.85, 0.85, 0.1, 0x1e3a8a); // Cyrillic clock face
      b.box(bx, 5.5, bz, 1.5, 1.6, 1.5, 0x047857); // emerald tent spire
      b.box(bx, 7.1, bz, 0.85, 1.4, 0.85, 0x065f46);
      b.box(bx, 8.5, bz, 0.2, 0.8, 0.2, 0xfacc15);
      // Traditional dark-timber Golden Ring wooden chapel beside the rampart
      b.box(-4.6, 1.7, 1.2, 1.4, 1.3, 1.4, 0x78350f);
      b.box(-4.6, 3.0, 1.2, 1.0, 1.2, 1.0, 0x451a03);
      return true;
    }

    case 'ru3russkybridge': {
      // Deep Pacific waters of the Eastern Bosphorus Strait
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      // Rocky Vladivostok mainland & Russky Island headlands on left and right
      b.box(-5.8, 0.55, 0, 1.6, 2.2, 6.2, 0x475569);
      b.box(-5.8, 2.75, 0, 1.5, 0.5, 5.8, 0x15803d);
      b.box(5.8, 0.55, 0, 1.6, 2.2, 6.2, 0x475569);
      b.box(5.8, 2.75, 0, 1.5, 0.5, 5.8, 0x15803d);
      // Sleek steel cable-stayed roadway deck spanning across the strait!
      b.box(0, 2.75, 0, 12.6, 0.48, 2.2, 0x334155);
      b.box(0, 3.23, 0, 12.6, 0.1, 1.8, 0x94a3b8); // asphalt roadway deck
      // Glowing bridge deck streetlights along both guardrails
      for (let lx = -5.2; lx <= 5.2; lx += 1.3) {
        b.box(lx, 3.33, 0.92, 0.16, 0.35, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
        b.box(lx, 3.33, -0.92, 0.16, 0.35, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Twin colossal 321-meter white concrete A-FRAME PYLONS rising from marine piers!
      for (const px of [-3.3, 3.3]) {
        b.box(px, 0.55, 0, 1.5, 0.8, 3.8, 0x94a3b8); // concrete sea pier
        // Lower slanted A-frame legs tapering inward as they rise!
        b.box(px, 1.35, 1.4, 0.75, 3.2, 0.75, 0xf8fafc);
        b.box(px, 1.35, -1.4, 0.75, 3.2, 0.75, 0xf8fafc);
        b.box(px, 4.55, 1.0, 0.68, 2.8, 0.68, 0xffffff);
        b.box(px, 4.55, -1.0, 0.68, 2.8, 0.68, 0xffffff);
        b.box(px, 5.8, 0, 0.55, 0.45, 2.0, 0xe2e8f0); // upper crossbar
        b.box(px, 7.35, 0.45, 0.6, 2.4, 0.6, 0xffffff);
        b.box(px, 7.35, -0.45, 0.6, 2.4, 0.6, 0xffffff);
        b.box(px, 9.75, 0, 0.75, 1.65, 0.95, 0xf8fafc); // apex anchor crown
        // Russian-tricolor fan arrays of stay cables (white, cobalt blue, crimson red)!
        const cableColors = [0xffffff, 0x2563eb, 0xdc2626];
        for (let ci = 0; ci < 3; ci++) {
          const offset = 0.95 + ci * 0.85;
          const topY = 9.4 - ci * 0.7;
          const col = cableColors[ci];
          // Inner & outer diagonal voxel cable steps
          for (const dir of [-1, 1]) {
            const targetX = px + dir * offset;
            if (Math.abs(targetX) > 5.8) continue;
            for (let s = 1; s <= 4; s++) {
              const t = s / 5;
              const cx = px + dir * offset * t;
              const cy = topY - (topY - 3.25) * t;
              b.box(cx, cy, 0.85, 0.22, 0.22, 0.14, col, { emissive: col, emissiveIntensity: 0.2 });
              b.box(cx, cy, -0.85, 0.22, 0.22, 0.14, col, { emissive: col, emissiveIntensity: 0.2 });
            }
          }
        }
      }
      // Pacific cargo vessel sailing under the record main span
      b.box(0.2, 0.55, 3.2, 1.1, 0.55, 2.8, 0xb91c1c);
      b.box(0.2, 1.1, 2.8, 0.85, 0.55, 1.4, 0xf8fafc);
      return true;
    }

    case 'ru3teriberkaarctic': {
      // Dark Barents Sea Arctic surf & frosty sub-Arctic granite coast
      b.box(0, 0, 2.8, 13.0, 0.55, 5.8, 0x0f172a);
      b.box(0, 0.52, 0.8, 13.0, 0.16, 1.2, 0xbae6fd); // icy surf foam
      b.box(0, 0, -2.4, 13.0, 0.95, 5.6, 0xe2e8f0); // snow-blanketed tundra shore
      // Dramatic black Kola Peninsula granite headland & snowy cliffs on the right
      b.box(3.8, 0.95, -2.8, 4.8, 2.8, 4.4, 0x334155);
      b.box(4.0, 3.75, -3.0, 4.2, 0.75, 3.8, 0xf8fafc); // thick snow cornice
      // Famous "Dragon Eggs" beach — giant smooth oval granite boulders dusted with frost!
      for (const [bx, bz, s] of [[-4.8, 1.2, 0.95], [-3.6, 1.6, 0.85], [-2.5, 1.1, 0.9], [1.4, 1.4, 0.8], [2.6, 1.1, 0.95]]) {
        b.box(bx, 0.55, bz, s, s * 0.65, s * 0.85, 0x64748b);
        b.box(bx, 0.55 + s * 0.62, bz, s * 0.72, 0.2, s * 0.62, 0xf1f5f9);
      }
      // Iconic weathered wooden Arctic fishing trawler shipwreck resting half in the Barents surf!
      b.box(-2.4, 0.55, 2.6, 4.0, 0.95, 1.5, 0x78350f);
      b.box(-3.4, 1.5, 2.6, 1.4, 0.85, 1.25, 0x451a03); // tilting weathered wheelhouse
      b.box(-1.0, 1.45, 2.6, 0.25, 1.85, 0.25, 0x92400e); // listing timber mast
      // Cozy snow-roofed Arctic Pomor timber hut glowing warm amber against the polar night
      b.box(-3.6, 0.95, -2.6, 2.8, 1.65, 2.2, 0x9a3412);
      b.box(-3.6, 2.6, -2.6, 3.2, 0.65, 2.6, 0xf8fafc);
      b.box(-3.6, 1.45, -1.46, 1.0, 0.7, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Giant wooden Arctic Throne landmark overlooking the sea
      b.box(0.2, 0.95, -1.6, 1.1, 0.55, 0.95, 0x92400e);
      b.box(0.2, 1.5, -1.95, 1.1, 1.55, 0.28, 0x78350f);
      // Sweeping translucent luminous AURORA BOREALIS ribbons dancing over the Arctic Ocean!
      const rxList = [-4.6, -2.8, -1.0, 0.8, 2.6, 4.4];
      for (let i = 0; i < rxList.length; i++) {
        const rx = rxList[i];
        const rz = -2.2 + Math.sin(i * 0.95) * 1.5;
        const ry = 5.8 + Math.cos(i * 0.85) * 0.75;
        b.box(rx, ry, rz, 1.9, 2.1, 0.42, 0x10b981, { emissive: 0x34d399, emissiveIntensity: 0.95, opacity: 0.82 });
        b.box(rx, ry + 2.1, rz, 1.8, 1.1, 0.36, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.85, opacity: 0.7 });
        b.box(rx, ry + 3.2, rz, 1.6, 0.8, 0.32, 0xa855f7, { emissive: 0x9333ea, emissiveIntensity: 0.75, opacity: 0.62 });
      }
      return true;
    }

    case 'ru3solovetsky': {
      // Deep slate-blue White Sea surrounding Solovetsky Island
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x1e3a8a);
      // Island rocky shoreline & grassy monastic quadrangle
      b.box(0, 0.55, -0.3, 10.2, 0.75, 8.8, 0x64748b);
      b.box(0, 1.3, -0.3, 9.2, 0.28, 7.8, 0x15803d);
      // Formidable cyclopean GLACIAL-BOULDER fortress walls with sloped grey granite masonry!
      b.box(0, 1.3, 3.2, 8.8, 2.1, 0.9, 0x475569);
      b.box(0, 1.3, -3.8, 8.8, 2.1, 0.9, 0x475569);
      b.box(-4.2, 1.3, -0.3, 0.9, 2.1, 7.0, 0x475569);
      b.box(4.2, 1.3, -0.3, 0.9, 2.1, 7.0, 0x475569);
      // White wooden covered rampart galleries along wall tops
      b.box(0, 3.4, 3.2, 8.4, 0.45, 0.95, 0x78350f);
      // Massive rounded glacial-boulder corner bastions crowned by dark conical shingle roofs!
      for (const [tx, tz] of [[-4.3, 3.3], [4.3, 3.3], [-4.3, -3.8], [4.3, -3.8]]) {
        b.box(tx, 1.3, tz, 2.1, 2.7, 2.1, 0x334155);
        b.box(tx, 4.0, tz, 2.3, 0.55, 2.3, 0x64748b); // flared stone parapet
        b.box(tx, 4.55, tz, 1.8, 1.25, 1.8, 0x451a03); // dark northern timber cone roof
        b.box(tx, 5.8, tz, 0.95, 1.1, 0.95, 0x292524);
      }
      // White-walled TRANSFIGURATION CATHEDRAL inside the fortress with dark emerald cupolas!
      b.box(-0.6, 1.58, -0.6, 4.2, 3.6, 4.0, 0xf8fafc);
      b.box(-0.6, 5.18, -0.6, 2.8, 1.4, 2.8, 0xf1f5f9); // stepped northern gables
      for (const [dx, dz, s] of [[-0.6, -0.6, 1.35], [-1.9, 0.6, 0.85], [0.7, 0.6, 0.85], [-1.9, -1.8, 0.85], [0.7, -1.8, 0.85]]) {
        b.box(dx, 6.58, dz, s * 0.7, 0.95, s * 0.7, 0xe2e8f0);
        b.box(dx, 7.53, dz, s, s * 0.85, s, 0x065f46); // dark emerald northern dome
        b.box(dx, 7.53 + s * 0.85, dz, 0.16, 0.65, 0.16, 0xfacc15);
      }
      // Tall white northern Bell Tower spire beside the cathedral
      b.box(2.2, 1.58, 0.2, 1.55, 5.4, 1.55, 0xffffff);
      b.box(2.2, 6.98, 0.2, 1.1, 1.4, 1.1, 0x065f46);
      b.box(2.2, 8.38, 0.2, 0.3, 1.1, 0.3, 0xfacc15);
      return true;
    }

    case 'ru3lenapillars': {
      // Wide icy-blue Siberian Lena River flowing across foreground + frost-pale river shoal
      b.box(0, 0, 2.6, 13.0, 0.55, 6.2, 0x0284c7);
      b.box(0, 0.52, 0.5, 13.0, 0.2, 1.4, 0xd6d3d1); // pebbly riverbank
      // Taiga forested scree slope backing the sheer Cambrian stone forest
      b.box(0, 0, -2.8, 13.0, 1.6, 5.4, 0x166534);
      // Cathedral-like vertical palisade of CAMBRIAN LIMESTONE PILLARS rising sheer above the river!
      const pillars: [number, number, number, number, number][] = [
        [-5.2, -1.4, 1.5, 6.6, 0xd97706],
        [-3.7, -1.0, 1.35, 8.2, 0xf59e0b],
        [-2.3, -1.5, 1.45, 7.4, 0xb45309],
        [-0.9, -0.9, 1.4, 9.4, 0xe7e5e4], // tallest fluted central crag
        [0.5, -1.3, 1.5, 8.8, 0xd6b37c],
        [1.9, -0.8, 1.3, 7.8, 0xb45309],
        [3.3, -1.4, 1.45, 8.5, 0xd97706],
        [4.8, -1.1, 1.55, 6.9, 0x9a3412],
      ];
      for (const [px, pz, pw, ph, col] of pillars) {
        // Broad stratified stone base
        b.box(px, 0.72, pz, pw + 0.3, ph * 0.38, 2.3, 0x78716c);
        // Tall fluted vertical Cambrian limestone shaft
        b.box(px, 0.72 + ph * 0.38, pz, pw, ph * 0.44, 1.85, col);
        // Weathered jagged pinnacle tooth & frost-pale crown
        b.box(px, 0.72 + ph * 0.82, pz, pw * 0.68, ph * 0.18, 1.25, 0xfef3c7);
        b.box(px, 0.72 + ph, pz, pw * 0.36, 0.75, 0.75, 0xf8fafc);
      }
      // Siberian larch & spruce pines clinging atop the cliff plateau behind
      for (const [tx, tz] of [[-4.4, -3.6], [-1.8, -3.8], [1.2, -3.6], [4.0, -3.8]]) {
        b.box(tx, 1.6, tz, 0.4, 1.6, 0.4, 0x451a03);
        b.box(tx, 2.8, tz, 1.6, 2.0, 1.6, 0x064e3b);
      }
      // Small Yakutian river launch cruising along the Lena River
      b.box(1.4, 0.55, 3.4, 2.4, 0.45, 0.85, 0xf8fafc);
      b.box(1.8, 1.0, 3.4, 0.9, 0.45, 0.7, 0xdc2626);
      return true;
    }

    case 'ru3motherlandcalls': {
      // Stepped emerald Mamayev Kurgan memorial hill rising above Volgograd
      b.box(0, 0, 0, 13.0, 0.85, 11.8, 0x15803d);
      b.box(0, 0.85, -0.6, 10.2, 1.0, 8.8, 0x16a34a);
      b.box(0, 1.85, -1.1, 7.6, 1.0, 6.6, 0x15803d);
      // Ceremonial white-granite 200-step staircase climbing the front slope!
      b.box(0, 0.85, 3.6, 3.6, 0.35, 3.2, 0xe2e8f0);
      b.box(0, 1.4, 2.3, 3.2, 0.5, 2.0, 0xf1f5f9);
      b.box(0, 2.15, 1.1, 2.8, 0.65, 1.6, 0xe2e8f0);
      // Twin eternal-flame memorial braziers flanking the ceremonial approach
      for (const fx of [-2.4, 2.4]) {
        b.box(fx, 0.85, 3.2, 1.0, 0.7, 1.0, 0x991b1b);
        b.box(fx, 1.55, 3.2, 0.55, 0.65, 0.55, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      }
      // Broad circular granite plinth atop the summit
      b.box(0, 2.85, -1.2, 4.4, 0.8, 4.2, 0x94a3b8);
      // THE MOTHERLAND CALLS — iconic 85-meter striding pale-limestone colossus!
      const sx = 0.0;
      const sz = -1.2;
      // Sweeping lower sculpted skirt & dramatic striding base
      b.box(sx, 3.65, sz, 2.5, 2.2, 2.2, 0xe2e8f0);
      b.box(sx - 0.5, 5.85, sz, 1.9, 1.9, 1.7, 0xf1f5f9);
      // Billowing limestone shawl streaming dynamically to the left!
      b.box(sx - 1.9, 6.4, sz - 0.1, 2.0, 1.15, 0.9, 0xd6d3d1);
      b.box(sx - 3.0, 5.9, sz - 0.2, 1.4, 0.95, 0.75, 0xcbd5e1);
      // Left arm extended outward rallying the defenders
      b.box(sx - 1.8, 7.35, sz + 0.35, 1.9, 0.55, 0.55, 0xf8fafc);
      // Sculpted torso, fierce uplifted head & crown of flowing stone hair
      b.box(sx, 7.2, sz, 1.35, 1.1, 1.1, 0xf8fafc);
      b.box(sx - 0.05, 8.3, sz, 0.95, 1.05, 0.95, 0xffffff);
      // Right arm thrust straight up holding the monumental 33-meter gleaming STEEL SWORD!
      b.box(sx + 1.05, 7.6, sz + 0.1, 0.55, 1.95, 0.55, 0xf8fafc);
      b.box(sx + 1.15, 9.45, sz + 0.1, 0.95, 0.25, 0.32, 0x64748b); // sword crossguard
      b.box(sx + 1.15, 9.7, sz + 0.1, 0.34, 3.4, 0.18, 0xe2e8f0, { emissive: 0x94a3b8, emissiveIntensity: 0.45 }); // soaring steel blade!
      return true;
    }

    case 'ru3kaliningrad': {
      // Pregolya River flowing around leafy Kant Island & golden Baltic Curonian sand dune corner
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(-1.0, 0.55, -0.4, 8.8, 0.65, 8.0, 0x15803d); // leafy Kant Island park
      // Golden Baltic amber sand dune ridge on the right edge (Curonian Spit tribute)
      b.box(4.6, 0.55, 1.6, 3.2, 1.15, 5.2, 0xf59e0b);
      b.box(4.9, 1.7, 1.8, 2.2, 0.9, 3.8, 0xfbbf24);
      b.box(4.4, 0.85, 3.8, 0.55, 0.35, 0.55, 0xd97706, { emissive: 0xf59e0b, emissiveIntensity: 0.55 }); // Baltic amber glint
      // 14th-century Brick Gothic KÖNIGSBERG CATHEDRAL!
      const kx = -1.2;
      const kz = -0.6;
      // Deep burnt-red Gothic brick nave & choir hall
      b.box(kx, 1.2, kz, 6.2, 3.6, 3.2, 0x9a3412);
      // Tall pointed stained-glass Gothic lancet windows along the nave
      for (let wx = -3.4; wx <= 1.0; wx += 1.1) {
        b.box(wx, 2.0, kz + 1.64, 0.45, 1.9, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // Soaring steep terracotta pitched Gothic roof & stepped brick east gable
      b.box(kx, 4.8, kz, 6.4, 1.2, 2.8, 0xb91c1c);
      b.box(kx, 6.0, kz, 6.2, 1.0, 1.6, 0x991b1b);
      b.box(kx + 3.0, 4.8, kz, 0.45, 2.6, 3.0, 0x9a3412); // stepped Brick Gothic east gable
      // Twin western Brick Gothic towers with verdigris copper-green spire!
      b.box(kx - 3.1, 1.2, kz + 1.1, 1.8, 6.0, 1.8, 0x9a3412);
      b.box(kx - 3.1, 7.2, kz + 1.1, 1.4, 1.6, 1.4, 0x0f766e); // oxidized green copper spire
      b.box(kx - 3.1, 8.8, kz + 1.1, 0.65, 1.5, 0.65, 0x115e59);
      b.box(kx - 3.1, 1.2, kz - 1.1, 1.6, 5.0, 1.6, 0x7c2d12);
      b.box(kx - 3.1, 6.2, kz - 1.1, 1.2, 1.2, 1.2, 0x0f766e);
      // Immanuel Kant's classical colonnaded corner mausoleum on the northeast corner
      b.box(kx + 2.4, 1.2, kz - 2.2, 2.0, 1.5, 1.4, 0xd6d3d1);
      b.box(kx + 2.4, 2.7, kz - 2.2, 2.2, 0.35, 1.6, 0x94a3b8);
      return true;
    }

    case 'ru3uralobelisk': {
      // Wooded Ural mountain clearing cleanly bisected into EUROPE (west/left) & ASIA (east/right)!
      b.box(-3.25, 0, 0, 6.5, 0.7, 11.8, 0x166534);
      b.box(3.25, 0, 0, 6.5, 0.7, 11.8, 0x15803d);
      // Dual-colored continental stone plaza divided by a luminous golden border strip!
      b.box(-2.4, 0.7, 0.2, 4.6, 0.35, 6.8, 0x3b82f6); // cool cobalt European terrace
      b.box(2.4, 0.7, 0.2, 4.6, 0.35, 6.8, 0xd97706);  // warm amber Asian terrace
      b.box(0, 0.74, 0.2, 0.45, 0.38, 10.6, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 }); // exact continental divide line!
      // Tiered circular burgundy-granite & white marble ceremonial pedestal at the center
      b.box(0, 1.05, -0.2, 4.4, 0.65, 4.4, 0x7f1d1d);
      b.box(0, 1.7, -0.2, 3.2, 0.75, 3.2, 0xf8fafc);
      b.box(0, 2.45, -0.2, 2.2, 0.8, 2.2, 0x991b1b);
      // Soaring Yekaterinburg burgundy-marble & white Ural Obelisk!
      b.box(0, 3.25, -0.2, 1.45, 3.2, 1.45, 0x881337);
      b.box(0, 6.45, -0.2, 1.1, 2.8, 1.1, 0x9f1239);
      b.box(0, 9.25, -0.2, 0.75, 1.4, 0.75, 0xf8fafc);
      // Gleaming gilded double-headed imperial eagle crown atop the spire!
      b.box(0, 10.65, -0.2, 1.65, 0.85, 0.45, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      b.box(0, 11.5, -0.2, 0.65, 0.45, 0.45, 0xfde047);
      // Two symbolic continental stone markers (Cabo da Roca West & Cape Dezhnev East)
      b.box(-3.6, 1.05, 2.2, 1.0, 1.1, 0.75, 0x1d4ed8);
      b.box(3.6, 1.05, 2.2, 1.0, 1.1, 0.75, 0xb45309);
      // Iconic Russian silver-birch trees with crisp white trunks framing the Ural clearing!
      for (const [bx, bz] of [[-5.0, -3.6], [-3.2, -4.4], [3.2, -4.4], [5.0, -3.6], [-5.2, 2.8], [5.2, 2.8]]) {
        b.box(bx, 0.7, bz, 0.35, 1.8, 0.35, 0xf8fafc); // white birch trunk
        b.box(bx, 2.3, bz, 1.5, 1.7, 1.5, 0x22c55e);
      }
      return true;
    }

    case 'ru3nizhnykremlin': {
      // Dramatic "Strelka" confluence where deep-blue Volga & teal Oka rivers merge!
      b.box(-3.2, 0, 3.0, 6.6, 0.55, 5.8, 0x1d4ed8); // Volga River
      b.box(3.2, 0, 3.0, 6.6, 0.55, 5.8, 0x0d9488);  // Oka River
      // Steep emerald Nizhny Novgorod riverbank hill rising behind the confluence
      b.box(0, 0.55, -2.0, 12.8, 1.6, 6.6, 0x15803d);
      b.box(0, 2.15, -2.6, 11.6, 1.4, 5.2, 0x16a34a);
      // Sweeping iconic figure-8 white CHKALOV STAIRCASE climbing from the Volga quay!
      b.box(1.2, 0.55, 1.6, 2.4, 0.55, 1.6, 0xe2e8f0);
      b.box(1.2, 1.1, 0.5, 3.0, 0.95, 1.4, 0xf8fafc); // lower circular terrace
      b.box(1.2, 2.05, -0.6, 2.2, 1.5, 1.2, 0xf1f5f9); // upper climb to Kremlin
      // Stepped terracotta-red brick NIZHNY NOVGOROD KREMLIN ramparts hugging the bluff!
      b.box(-2.4, 2.15, -0.6, 5.2, 1.85, 0.7, 0xb91c1c);
      b.box(0, 3.55, -3.2, 10.6, 1.9, 0.7, 0xb91c1c);
      b.box(-5.0, 2.55, -2.0, 0.7, 2.4, 3.4, 0x991b1b);
      b.box(5.0, 3.55, -2.0, 0.7, 1.9, 3.0, 0x991b1b);
      // Prominent red-brick fortress watchtowers (including tall Dmitrievskaya Gate Tower)!
      const towers: [number, number, number, number][] = [
        [-4.8, -0.6, 2.15, 2.8],
        [-0.4, -0.6, 2.15, 3.1],
        [1.2, -2.2, 3.55, 3.6], // tall Dmitrievskaya Gate Tower atop Chkalov Stairs!
        [4.8, -3.2, 3.55, 2.9],
        [-4.8, -3.4, 3.55, 2.9],
      ];
      for (const [tx, tz, baseY, h] of towers) {
        b.box(tx, baseY, tz, 1.55, h, 1.55, 0xb91c1c);
        b.box(tx, baseY + h, tz, 1.85, 0.9, 1.85, 0x1e293b); // pitched dark-iron tent roof
        b.box(tx, baseY + h + 0.9, tz, 0.85, 0.95, 0.85, 0x334155);
      }
      // White-stone Archangel Cathedral with golden dome inside the upper Kremlin
      b.box(-2.4, 3.55, -2.4, 2.2, 2.4, 2.2, 0xf8fafc);
      b.box(-2.4, 5.95, -2.4, 1.35, 1.4, 1.35, 0x047857);
      b.box(-2.4, 7.35, -2.4, 0.85, 0.95, 0.85, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      return true;
    }

    // ==========================================
    // 🇹🇭 THAILAND (+12)
    // ==========================================
    case 'th3doisuthep': {
      // Lush emerald Doi Suthep mountain terrace above Chiang Mai
      b.box(0, 0, 0, 13.0, 0.9, 11.8, 0x14532d);
      b.box(0, 0.9, -1.2, 10.6, 1.5, 8.6, 0x15803d);
      // Iconic 306-step steep staircase guarded by twin EMERALD & GOLD NAGA SERPENTS!
      b.box(0, 0.9, 4.2, 2.8, 0.45, 2.4, 0xe2e8f0);
      b.box(0, 1.35, 3.2, 2.6, 0.55, 1.4, 0xf1f5f9);
      b.box(0, 1.9, 2.4, 2.4, 0.55, 1.0, 0xe2e8f0);
      for (const nx of [-1.45, 1.45]) {
        b.box(nx, 0.9, 4.6, 0.65, 1.4, 0.85, 0x10b981); // fierce raised Naga serpent heads!
        b.box(nx, 2.3, 4.6, 0.45, 0.55, 0.45, 0xfacc15); // golden Naga crest
        b.box(nx, 1.35, 3.1, 0.45, 0.75, 2.8, 0x059669); // undulating emerald serpent bodies
      }
      // Elevated marble temple courtyard & crimson-gold Lanna cloister pavilions
      b.box(0, 2.4, -1.2, 9.2, 0.45, 7.2, 0xfef3c7);
      for (const [cx, cz, sx, sz] of [[-4.1, -1.2, 0.9, 6.2], [4.1, -1.2, 0.9, 6.2], [0, -4.3, 8.2, 0.9]]) {
        b.box(cx, 2.85, cz, sx, 1.55, sz, 0xf8fafc);
        b.box(cx, 4.4, cz, sx + 0.35, 0.65, sz + 0.35, 0xb91c1c); // crimson Lanna tiled roof
      }
      // Dazzling 24-meter PURE-GOLD LANNA CHEDI (stupa) blazing at the sanctuary center!
      const gx = 0;
      const gz = -1.2;
      b.box(gx, 2.85, gz, 4.4, 1.2, 4.4, 0xeab308, { emissive: 0xca8a04, emissiveIntensity: 0.35 });
      b.box(gx, 4.05, gz, 3.4, 1.4, 3.4, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      b.box(gx, 5.45, gz, 2.4, 1.5, 2.4, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(gx, 6.95, gz, 1.45, 1.5, 1.45, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      b.box(gx, 8.45, gz, 0.7, 1.5, 0.7, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.75 });
      b.box(gx, 9.95, gz, 0.25, 1.25, 0.25, 0xfef9c3, { emissive: 0xfde047, emissiveIntensity: 0.9 }); // jeweled chatra pinnacle
      // Four ornate tiered golden ceremonial umbrellas (chatras) at the chedi corners!
      for (const [ux, uz] of [[-2.5, 1.1], [2.5, 1.1], [-2.5, -3.5], [2.5, -3.5]]) {
        b.box(ux, 2.85, uz, 0.2, 2.4, 0.2, 0xd97706);
        b.box(ux, 4.3, uz, 0.9, 0.25, 0.9, 0xfacc15);
        b.box(ux, 4.8, uz, 0.65, 0.25, 0.65, 0xfde047);
        b.box(ux, 5.25, uz, 0.4, 0.25, 0.4, 0xfef08a);
      }
      return true;
    }

    case 'th3sukhothai': {
      // Tranquil reflective lotus-pond moat encircling Wat Mahathat
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0e7490);
      // Floating emerald lily pads & bright pink Sukhothai lotus blooms!
      for (const [lx, lz] of [[-4.8, 4.2], [-2.2, 4.6], [2.4, 4.4], [4.8, 3.8], [-5.2, -3.6], [5.0, -3.8]]) {
        b.box(lx, 0.55, lz, 0.95, 0.08, 0.95, 0x16a34a);
        b.box(lx, 0.63, lz, 0.38, 0.26, 0.38, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.35 });
      }
      // Ancient weathered warm-laterite sanctuary island terrace
      b.box(0, 0.55, -0.4, 9.6, 0.9, 7.6, 0x9a3412);
      b.box(0, 1.45, -0.4, 8.6, 0.55, 6.6, 0xb45309);
      // Iconic rows of ancient ruined brick-and-laterite viharn colonnade pillars in foreground
      for (const px of [-2.8, -1.6, 1.6, 2.8]) {
        for (const pz of [1.6, 0.3]) {
          b.box(px, 2.0, pz, 0.55, 2.7, 0.55, 0x9a3412);
          b.box(px, 4.7, pz, 0.68, 0.25, 0.68, 0xb45309);
        }
      }
      // Serene colossal seated SUKHOTHAI BUDDHA meditating between the laterite pillars!
      b.box(0, 2.0, 0.6, 2.6, 0.75, 1.8, 0xd97706); // lotus throne
      b.box(0, 2.75, 0.6, 2.2, 0.85, 1.4, 0xfef3c7); // crossed meditative legs
      b.box(0, 3.6, 0.6, 1.45, 1.55, 1.0, 0xfef3c7); // serene slender torso
      b.box(0, 5.15, 0.6, 0.85, 0.9, 0.85, 0xfef9c3); // head
      b.box(0, 6.05, 0.6, 0.28, 0.55, 0.28, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 }); // sacred flame ushnisha
      // Signature soaring LOTUS-BUD CENTRAL CHEDI (Phum Khao Bin) behind the Buddha!
      b.box(0, 2.0, -2.0, 4.0, 2.0, 4.0, 0x9a3412);
      b.box(0, 4.0, -2.0, 2.8, 2.2, 2.8, 0xb45309);
      b.box(0, 6.2, -2.0, 1.9, 1.4, 1.9, 0xd97706); // bulbous lotus-bud swell
      b.box(0, 7.6, -2.0, 1.3, 1.3, 1.3, 0xb45309);
      b.box(0, 8.9, -2.0, 0.55, 1.3, 0.55, 0xd6b37c);
      // Four flanking weathered Khmer-style corner prang towers
      for (const [cx, cz] of [[-2.6, -1.8], [2.6, -1.8], [-2.6, -3.2], [2.6, -3.2]]) {
        b.box(cx, 2.0, cz, 1.25, 3.4, 1.25, 0x78350f);
        b.box(cx, 5.4, cz, 0.8, 1.2, 0.8, 0x9a3412);
      }
      return true;
    }

    case 'th3khaosok': {
      // Mirror-still emerald-jade waters of Cheow Lan Lake
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x047857, { emissive: 0x065f46, emissiveIntensity: 0.2 });
      // Sheer prehistoric karst limestone spires shrouded in dense mossy rainforest!
      const cliffs: [number, number, number, number][] = [
        [-4.4, -3.2, 3.2, 8.2],
        [-0.8, -3.8, 3.8, 9.6],
        [3.4, -3.0, 3.4, 7.6],
        [5.2, -0.4, 2.2, 5.4],
      ];
      for (const [cx, cz, cw, ch] of cliffs) {
        b.box(cx, 0.55, cz, cw, ch * 0.55, 3.0, 0x334155); // charcoal vertical limestone
        b.box(cx, 0.55 + ch * 0.55, cz, cw * 0.82, ch * 0.35, 2.5, 0x475569);
        b.box(cx, 0.55 + ch * 0.85, cz, cw * 0.9, 1.35, 2.7, 0x15803d); // prehistoric jungle cap!
        b.box(cx, 0.55 + ch * 0.96, cz, cw * 0.55, 0.85, 1.8, 0x16a34a);
      }
      // Floating buoyant bamboo boardwalk stretching along the foreground lagoon!
      b.box(-0.6, 0.55, 2.0, 9.4, 0.22, 1.2, 0xd6b37c);
      // Four charming floating thatched-roof teak raft bungalows glowing warm amber!
      for (const bx of [-4.0, -1.7, 0.6, 2.9]) {
        b.box(bx, 0.55, 0.5, 1.9, 0.22, 2.0, 0x92400e); // buoyant bamboo raft deck
        b.box(bx, 0.77, 0.4, 1.55, 1.2, 1.55, 0xb45309); // woven teak hut walls
        b.box(bx, 1.1, 1.2, 0.7, 0.65, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 }); // warm lantern glow
        b.box(bx, 1.97, 0.4, 2.05, 0.65, 2.0, 0xd97706); // sloped palm-thatch roof
        b.box(bx, 2.62, 0.4, 1.2, 0.45, 1.5, 0xca8a04);
      }
      // Classic wooden Thai longtail boat with colorful silk ribbons moored beside the pier!
      b.box(3.4, 0.55, 3.8, 3.4, 0.45, 0.95, 0x78350f);
      b.box(5.0, 0.95, 3.8, 0.55, 0.95, 0.35, 0x92400e); // soaring curved Thai prow
      b.box(5.0, 1.7, 3.8, 0.35, 0.45, 0.45, 0xf43f5e); // bright colorful prow ribbons!
      b.box(2.8, 1.0, 3.8, 1.6, 0.55, 0.85, 0x0284c7); // blue canopy
      return true;
    }

    case 'th3jamesbond': {
      // Translucent jade-turquoise Phang Nga Bay water
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0d9488);
      b.box(-2.2, 0.52, 1.4, 4.4, 0.1, 4.4, 0x2dd4bf, { opacity: 0.55 }); // glowing shallow reef halo
      // World-famous KO TA PU ("James Bond Rock Needle") — narrow wave-undercut base & wide jungle crown!
      const nx = -2.6;
      const nz = 1.4;
      b.box(nx, 0.55, nz, 1.15, 2.2, 1.15, 0x475569); // slender undercut stem!
      b.box(nx, 2.75, nz, 1.75, 1.8, 1.65, 0x64748b); // widening limestone belly
      b.box(nx, 4.55, nz, 2.45, 2.0, 2.25, 0x78716c); // dramatic top-heavy overhanging rock head!
      b.box(nx, 6.55, nz, 2.65, 0.95, 2.45, 0x15803d); // dense tropical shrub tuft crowning the needle
      b.box(nx, 7.5, nz, 1.7, 0.65, 1.55, 0x16a34a);
      // KHAO PHING KAN ("Leaning Split Cliff") island & sandy cove on the right!
      b.box(3.4, 0.55, -1.6, 5.4, 0.55, 5.6, 0xfef3c7); // golden crescent cove sand
      b.box(3.6, 1.1, -2.2, 4.6, 2.8, 4.2, 0x57534e);
      // Signature diagonally leaning split rock slab resting against the cliff
      b.box(2.2, 1.1, -0.8, 1.8, 3.2, 2.8, 0x64748b);
      b.box(3.0, 3.9, -2.0, 3.6, 2.6, 3.4, 0x475569);
      b.box(3.2, 6.5, -2.2, 3.4, 1.25, 3.2, 0x166534); // jungle canopy
      // Colorful Thai longtail boat cruising across the bay between the rock needle & cove
      b.box(0.4, 0.55, 3.6, 2.8, 0.42, 0.9, 0x78350f);
      b.box(-1.0, 0.95, 3.6, 0.45, 0.85, 0.3, 0xfacc15); // yellow bow & flower garland
      b.box(0.6, 0.95, 3.6, 1.4, 0.55, 0.8, 0xe11d48);   // crimson boat awning
      return true;
    }

    case 'th3kohsamuibuddha': {
      // Sparkling turquoise Gulf of Thailand surrounding Ko Fan islet
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, -1.4, 8.6, 0.1, 7.6, 0x38bdf8, { opacity: 0.45 });
      // Narrow stone CAUSEWAY linking Koh Samui across the turquoise water to Ko Fan!
      b.box(0, 0.55, 3.9, 2.2, 0.45, 4.0, 0xe2e8f0);
      b.box(-1.05, 1.0, 3.9, 0.18, 0.35, 3.8, 0xfacc15); // golden causeway posts
      b.box(1.05, 1.0, 3.9, 0.18, 0.35, 3.8, 0xfacc15);
      // Rocky Ko Fan islet & tiered crimson-and-white circular temple sanctuary
      b.box(0, 0.55, -1.4, 7.4, 1.35, 6.8, 0x64748b);
      b.box(0, 1.9, -1.4, 6.4, 0.85, 5.8, 0xf8fafc); // white terrace
      b.box(0, 2.75, -1.4, 5.4, 0.65, 4.8, 0xb91c1c); // crimson sacred platform
      // Dragon-balustrade stairs rising from the causeway
      b.box(0, 1.0, 1.9, 1.9, 1.7, 1.4, 0xf1f5f9);
      b.box(-1.05, 1.2, 1.9, 0.35, 1.7, 1.5, 0xdc2626);
      b.box(1.05, 1.2, 1.9, 0.35, 1.7, 1.5, 0xdc2626);
      // Radiant 12-meter GOLDEN BIG BUDDHA (Wat Phra Yai) & giant golden Dharma wheel halo!
      const bz = -1.6;
      b.box(0, 3.4, bz - 1.0, 4.8, 4.8, 0.3, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.5 }); // golden Dharma wheel aura!
      b.box(0, 3.4, bz, 3.8, 1.15, 2.4, 0xfacc15, { emissive: 0xca8a04, emissiveIntensity: 0.35 }); // crossed golden knees
      b.box(0, 4.55, bz, 2.35, 2.4, 1.65, 0xfde047, { emissive: 0xeab308, emissiveIntensity: 0.45 }); // torso & Mara right arm
      b.box(0, 6.95, bz, 1.35, 1.45, 1.35, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 }); // serene golden head
      b.box(0, 8.4, bz, 0.55, 0.95, 0.55, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.8 }); // golden flame crown
      // Palm trees framing the rocky shores of Ko Fan
      for (const [px, pz] of [[-3.2, 0.6], [3.2, 0.6], [-3.2, -3.4], [3.2, -3.4]]) {
        b.box(px, 1.9, pz, 0.3, 1.8, 0.3, 0x92400e);
        b.box(px, 3.6, pz, 1.5, 0.55, 1.5, 0x16a34a);
      }
      return true;
    }

    case 'th3similan': {
      // Crystal-clear Andaman Sea grading from deep sapphire to electric-turquoise lagoon
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.25 });
      b.box(0, 0, 5.0, 13.0, 0.5, 1.8, 0x0369a1);
      // Glowing vibrant Andaman coral-reef garden visible beneath shallow crystal waters!
      for (const [rx, rz, col] of [
        [-4.2, 3.4, 0xf43f5e], [-2.0, 4.2, 0xf59e0b], [0.6, 3.6, 0xa855f7],
        [3.0, 4.0, 0xec4899], [4.6, 2.8, 0xfacc15], [-0.8, 2.8, 0x22c55e],
      ]) {
        b.box(rx, 0.45, rz, 1.1, 0.35, 0.95, col, { emissive: col, emissiveIntensity: 0.35 });
      }
      // Blinding snow-white crescent beach of Donald Duck Bay & emerald island hillside
      b.box(0, 0.55, -0.4, 11.4, 0.45, 3.6, 0xfefce8);
      b.box(0, 0.55, -3.2, 12.2, 2.2, 4.8, 0x15803d);
      // Colossal smooth-weathered pale-grey GRANITE MONOLITHS stacked along the headland!
      b.box(-3.6, 1.0, -1.8, 3.8, 2.8, 3.2, 0x94a3b8);
      b.box(-4.2, 3.8, -2.0, 2.8, 2.0, 2.5, 0xcbd5e1);
      // Iconic balanced SAIL ROCK (Hin Bai) perched dramatically upright above the bay!
      b.box(-3.4, 5.8, -2.0, 1.5, 3.4, 2.1, 0xe2e8f0);
      b.box(-3.4, 9.2, -2.0, 1.0, 0.9, 1.4, 0xf1f5f9);
      // Giant rounded granite boulders framing the right side of the bay
      b.box(3.8, 1.0, -1.2, 3.2, 2.5, 2.8, 0x94a3b8);
      b.box(4.4, 3.5, -1.6, 2.2, 1.8, 2.0, 0xcbd5e1);
      b.box(1.4, 0.8, -1.8, 2.0, 1.4, 1.8, 0x94a3b8);
      // Lush tropical rainforest trees & leaning beach palms
      for (const [tx, tz] of [[-0.6, -2.4], [1.6, -3.6], [3.6, -3.4], [-1.4, -3.8]]) {
        b.box(tx, 2.75, tz, 0.35, 1.2, 0.35, 0x78350f);
        b.box(tx, 3.8, tz, 1.8, 1.35, 1.8, 0x16a34a);
      }
      return true;
    }

    case 'th3watpho': {
      // Rattanakosin temple courtyard marble floor & ornate crimson-and-gold cutaway Viharn hall!
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xe2e8f0);
      // Grand crimson back sanctuary wall with golden mural panels & ornate Thai columns
      b.box(0, 0.7, -3.6, 12.2, 6.4, 0.8, 0x7f1d1d);
      for (let mx = -4.8; mx <= 4.8; mx += 2.4) {
        b.box(mx, 2.2, -3.14, 1.4, 3.8, 0.12, 0xfacc15, { emissive: 0xca8a04, emissiveIntensity: 0.3 });
      }
      // Four grand ivory-and-gold temple columns framing the cutaway ordination hall
      for (const [cx, cz] of [[-5.6, 2.8], [5.6, 2.8], [-5.6, -2.8], [5.6, -2.8]]) {
        b.box(cx, 0.7, cz, 0.85, 6.4, 0.85, 0xf8fafc);
        b.box(cx, 6.6, cz, 1.1, 0.55, 1.1, 0xfacc15); // lotus capital
      }
      // Multi-tiered orange-and-emerald Siamese temple roof crowning the back of the hall
      b.box(0, 7.1, -3.2, 12.6, 1.1, 2.8, 0xea580c);
      b.box(0, 8.2, -3.2, 11.4, 1.0, 2.0, 0x15803d); // emerald glazed ceramic border
      b.box(0, 9.2, -3.2, 10.6, 0.55, 1.0, 0xfacc15); // gilded roof ridge & chofah finials
      // Richly carved crimson-and-gold ceremonial pedestal stretching the entire length of the hall
      b.box(0, 0.7, 0.2, 10.6, 1.55, 3.6, 0x991b1b);
      b.box(0, 2.25, 0.2, 10.8, 0.38, 3.8, 0xfacc15);
      // COLOSSAL 46-METER RECLINING GOLDEN BUDDHA resting majestically across the hall!
      // Reclining golden body & folded gilded monastic robe
      b.box(-0.2, 2.63, 0.2, 7.6, 2.25, 2.2, 0xfacc15, { emissive: 0xca8a04, emissiveIntensity: 0.45 });
      b.box(-1.6, 4.88, 0.2, 3.6, 0.9, 1.9, 0xfde047, { emissive: 0xeab308, emissiveIntensity: 0.45 }); // elevated shoulder contour
      // Stacked ornate golden lotus cushions & serene golden head propped on right hand (left end)
      b.box(-4.2, 2.63, 0.2, 1.8, 1.65, 2.1, 0xdc2626); // jewel-red silk bolster pillows
      b.box(-4.2, 4.28, 0.2, 1.6, 0.28, 1.9, 0xfacc15);
      b.box(-4.0, 4.56, 0.2, 1.75, 1.75, 1.75, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.55 }); // golden head
      b.box(-5.1, 5.1, 0.2, 0.8, 0.85, 0.85, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 }); // ushnisha topknot
      // Iconic towering MOTHER-OF-PEARL-INLAID FEET at the right end!
      b.box(4.2, 2.63, 0.2, 1.15, 2.75, 2.1, 0xfacc15, { emissive: 0xca8a04, emissiveIntensity: 0.45 });
      b.box(4.82, 2.85, 0.2, 0.14, 2.35, 1.85, 0x0f172a); // dark lacquered sole
      b.box(4.92, 3.15, 0.2, 0.1, 1.75, 1.35, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.7 }); // iridescent mother-of-pearl symbols!
      return true;
    }

    case 'th3paicanyon': {
      // Lush emerald Mae Hong Son mountain valley & stepped rice paddy terraces in foreground!
      b.box(0, 0, 2.2, 13.0, 0.65, 7.2, 0x16a34a);
      b.box(0, 0.65, 3.4, 12.6, 0.35, 4.2, 0x22c55e); // glowing young emerald rice paddies
      b.box(0, 0.98, 4.4, 12.2, 0.12, 2.0, 0x4ade80);
      // Dramatic eroded burnt-terracotta & sunlit ochre knife-edge ridges of PAI CANYON (Kong Lan)!
      b.box(-2.4, 0.65, -2.8, 8.2, 2.4, 5.2, 0xb45309);
      b.box(-3.2, 3.05, -2.6, 5.8, 2.2, 3.8, 0xc2410c);
      b.box(-4.2, 5.25, -3.2, 3.2, 1.8, 2.4, 0xea580c); // sunset-lit terracotta pinnacle
      // Signature razor-narrow canyon ridge spine extending forward over steep drops!
      b.box(-2.2, 3.05, 0.0, 1.25, 2.1, 3.0, 0xd97706);
      b.box(2.8, 0.65, -3.4, 5.2, 3.4, 4.2, 0x15803d); // misty northern Thai mountain hills
      b.box(3.4, 4.05, -3.8, 3.6, 2.0, 3.0, 0x166534);
      // Iconic KHO KU SO BAMBOO BRIDGE meandering gracefully on stilts over the emerald rice paddies!
      const spans: [number, number, number, number][] = [
        [-4.4, 3.8, 2.8, 0.9],
        [-1.8, 3.0, 2.8, 0.9],
        [0.8, 2.4, 2.8, 0.9],
        [3.4, 3.2, 2.8, 0.9],
      ];
      for (const [sx, sz, sw, sd] of spans) {
        b.box(sx - 0.9, 1.0, sz, 0.22, 1.15, 0.22, 0x92400e); // bamboo stilts
        b.box(sx + 0.9, 1.0, sz, 0.22, 1.15, 0.22, 0x92400e);
        b.box(sx, 2.15, sz, sw, 0.22, sd, 0xfde68a); // woven golden bamboo deck!
        b.box(sx, 2.37, sz + 0.4, sw, 0.32, 0.1, 0xd97706); // bamboo railings
        b.box(sx, 2.37, sz - 0.4, sw, 0.32, 0.1, 0xd97706);
      }
      // Charming thatched bamboo rest pavilion (sala) perched along the bridge
      b.box(0.8, 2.37, 2.4, 1.5, 1.15, 1.4, 0x92400e);
      b.box(0.8, 3.52, 2.4, 2.1, 0.65, 1.9, 0xca8a04);
      // Northern mountain pine trees perched on the red canyon crests
      for (const [px, pz, py] of [[-4.4, -3.2, 7.05], [-1.2, -2.8, 5.25], [3.6, -3.6, 6.05]]) {
        b.box(px, py, pz, 0.28, 0.8, 0.28, 0x451a03);
        b.box(px, py + 0.7, pz, 1.25, 1.1, 1.25, 0x166534);
      }
      return true;
    }

    case 'th3kohnangyuan': {
      // Dazzling shallow electric-turquoise Gulf of Thailand lagoon
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.25 });
      b.box(0, 0.5, 0, 9.6, 0.1, 8.8, 0x67e8f9, { opacity: 0.55 }); // glowing shallow reef halo
      // World-famous Y-SHAPED BLINDING-WHITE TRIPLE SANDBAR ("Thale Waek") stitching all 3 islets!
      b.box(0, 0.55, 0.2, 2.4, 0.26, 2.4, 0xfefce8); // central white sand junction
      b.box(-1.9, 0.55, -1.4, 3.2, 0.26, 1.45, 0xfefce8); // northwest sandbar arm
      b.box(1.9, 0.55, -1.4, 3.2, 0.26, 1.45, 0xfefce8);  // northeast sandbar arm
      b.box(0.0, 0.55, 2.2, 1.65, 0.26, 3.4, 0xfefce8);   // southern sandbar arm
      // ISLET 1 (Northwest — tallest dramatic granite viewpoint peak!)
      b.box(-3.8, 0.55, -3.0, 4.0, 2.4, 3.8, 0x64748b);
      b.box(-4.0, 2.95, -3.2, 3.0, 2.2, 2.8, 0x94a3b8);
      b.box(-4.1, 5.15, -3.2, 2.2, 1.3, 2.2, 0x15803d); // jungle peak
      b.box(-3.4, 5.6, -2.2, 1.1, 0.65, 1.1, 0xd6d3d1); // iconic postcard viewpoint boulders!
      // ISLET 2 (Northeast — mid-sized lush jungle rock island)
      b.box(3.8, 0.55, -2.8, 3.6, 2.0, 3.4, 0x64748b);
      b.box(3.8, 2.55, -2.8, 3.2, 1.5, 3.0, 0x16a34a);
      b.box(3.8, 4.05, -2.8, 1.8, 0.9, 1.8, 0x15803d);
      // ISLET 3 (South — rocky palm islet with wooden arrival snorkel pier)
      b.box(0.0, 0.55, 4.2, 3.4, 1.6, 2.6, 0x64748b);
      b.box(0.0, 2.15, 4.2, 3.0, 1.2, 2.2, 0x16a34a);
      b.box(2.8, 0.65, 3.6, 2.8, 0.2, 0.75, 0x92400e); // wooden snorkel pier
      // Tiny colorful beach umbrellas & moored dive boat in the crystal bay
      b.box(-0.6, 0.81, 0.4, 0.75, 0.65, 0.75, 0x0284c7);
      b.box(-3.8, 0.55, 2.4, 2.0, 0.4, 0.8, 0xffffff);
      return true;
    }

    case 'th3samphanbok': {
      // Shimmering Mekong River channel sweeping through Ubon Ratchathani's "Grand Canyon of Thailand"!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      // Broad sun-bleached golden-sandstone river reef slabs rising from the Mekong
      b.box(-1.2, 0.55, -0.6, 9.8, 1.45, 9.2, 0xd6b37c);
      b.box(-2.2, 2.0, -2.2, 7.6, 1.15, 5.2, 0xe7d3b0);
      b.box(-3.6, 3.15, -3.4, 4.8, 1.4, 3.0, 0xc2955d); // upper sculpted canyon bluff
      b.box(4.4, 0.55, -3.0, 3.2, 2.2, 4.6, 0xb45309);  // opposite river gorge cliff
      // Iconic swirling WHIRLPOOL POTHOLES (3,000 Bok) filled with sparkling emerald-teal rock pools!
      const potholes: [number, number, number, number][] = [
        [-3.8, 1.8, 2.0, 1.5],
        [-1.2, 2.2, 2.0, 1.8], // iconic Mickey-shaped central rock pool!
        [1.4, 1.4, 2.0, 1.4],
        [-3.4, -0.6, 3.15, 1.35],
        [-0.8, -1.2, 3.15, 1.6],
        [1.6, -1.6, 2.0, 1.35],
        [-2.2, 0.4, 2.0, 1.2],
      ];
      for (const [px, pz, py, s] of potholes) {
        // Raised eroded sandstone rim surrounding dark sunken emerald pool
        b.box(px, py, pz, s + 0.45, 0.25, s + 0.45, 0xa87943);
        b.box(px, py + 0.16, pz, s, 0.16, s, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.45 });
      }
      // Sculpted "Dog Head Rock" pinnacle landmark overlooking the reef
      b.box(-4.2, 4.55, -3.2, 1.4, 1.75, 1.35, 0xd97706);
      b.box(-3.5, 5.4, -3.2, 1.1, 0.75, 0.95, 0xe7d3b0);
      // Traditional Mekong wooden river skiff cruising along the right channel
      b.box(4.6, 0.55, 2.8, 1.0, 0.4, 3.2, 0x78350f);
      b.box(4.6, 0.95, 2.8, 0.75, 0.45, 1.4, 0x2563eb);
      return true;
    }

    case 'th3kohlipe': {
      // Electric-aquamarine Maldivian coral shallows & glowing Andaman horizon!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.25 });
      b.box(0, 0.5, 0.8, 11.6, 0.1, 6.2, 0x67e8f9, { opacity: 0.55 });
      // Powdery snow-white crescent of Sunrise Beach curving along the foreground
      b.box(0, 0.55, 3.8, 12.6, 0.45, 4.0, 0xfefce8);
      b.box(-4.6, 0.55, 1.6, 3.4, 0.45, 3.2, 0xfefce8);
      // Vibrant underwater coral reef heads glowing in the shallow aquamarine bay
      for (const [cx, cz, col] of [[-1.6, 0.6, 0xf43f5e], [1.4, 1.0, 0xf59e0b], [3.6, 0.2, 0xa855f7], [0.2, -0.8, 0xec4899]]) {
        b.box(cx, 0.48, cz, 0.95, 0.28, 0.95, col, { emissive: col, emissiveIntensity: 0.35 });
      }
      // Three colorful Thai longtail boats anchored neatly along Sunrise Beach!
      const boats: [number, number, number][] = [
        [-2.4, 2.0, 0xe11d48],
        [0.4, 2.2, 0xfacc15],
        [3.2, 1.8, 0x2563eb],
      ];
      for (const [bx, bz, accent] of boats) {
        b.box(bx, 0.55, bz, 0.8, 0.38, 2.4, 0x78350f);
        b.box(bx, 0.93, bz - 1.1, 0.3, 0.7, 0.35, accent); // colorful silk prow ribbons
        b.box(bx, 0.93, bz + 0.1, 0.72, 0.42, 1.1, accent);
      }
      // Leaning tropical coconut palms & cozy wooden Sunrise Beach cabanas
      for (const [px, pz] of [[-4.8, 4.2], [-2.2, 4.8], [2.2, 4.8], [4.8, 4.2]]) {
        b.box(px, 1.0, pz, 0.3, 2.2, 0.3, 0x92400e);
        b.box(px, 3.1, pz - 0.3, 1.85, 0.45, 1.85, 0x16a34a);
      }
      b.box(-4.2, 1.0, 2.8, 1.7, 1.1, 1.5, 0xb45309);
      b.box(-4.2, 2.1, 2.8, 2.1, 0.55, 1.9, 0xd97706);
      // Twin offshore Andaman silhouette islets (Koh Usen & Koh Kra) framing a glowing GOLDEN SUNRISE ORB!
      b.box(-3.6, 0.55, -4.4, 3.4, 2.2, 2.2, 0x166534);
      b.box(3.8, 0.55, -4.4, 2.8, 1.8, 2.0, 0x15803d);
      b.box(0.2, 3.6, -5.0, 2.8, 2.8, 0.45, 0xfb7185, { emissive: 0xf59e0b, emissiveIntensity: 0.95 }); // glowing sunrise orb!
      return true;
    }

    case 'th3bluetemple': {
      // Polished sapphire-and-ivory temple courtyard of Chiang Rai's Wat Rong Suea Ten!
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x1e3a8a);
      b.box(0, 0.7, 0, 11.4, 0.35, 10.2, 0x1d4ed8);
      // Fierce sculpted cobalt-and-gold twin NAGA SERPENT guardians flanking the grand entrance steps!
      b.box(0, 1.05, 3.4, 2.4, 0.75, 2.6, 0xf8fafc);
      for (const nx of [-1.65, 1.65]) {
        b.box(nx, 1.05, 4.2, 0.85, 2.1, 1.0, 0x2563eb, { emissive: 0x1d4ed8, emissiveIntensity: 0.35 }); // electric-sapphire Naga hood
        b.box(nx, 3.15, 4.2, 0.95, 0.45, 0.55, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 }); // gold serpent crown
        b.box(nx, 1.25, 2.8, 0.55, 1.0, 2.4, 0x1e40af);
      }
      // Main electric-sapphire & gold filigree Lanna ordination hall (Viharn)!
      const vx = 0;
      const vz = -0.2;
      b.box(vx, 1.05, vz, 5.4, 3.4, 5.2, 0x1d4ed8, { emissive: 0x1e40af, emissiveIntensity: 0.25 });
      // Intricate gold-leaf trim columns along the glowing cobalt facade
      for (const cx of [-2.4, -1.2, 1.2, 2.4]) {
        b.box(cx, 1.05, vz + 2.64, 0.35, 3.4, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.5 });
      }
      // Luminous pearl-white SANCTUARY BUDDHA glowing serenely inside the sapphire portico!
      b.box(vx, 1.5, vz + 2.58, 1.75, 2.25, 0.25, 0x0f172a); // recessed sanctuary archway
      b.box(vx, 1.65, vz + 2.62, 1.2, 1.7, 0.3, 0xffffff, { emissive: 0xe0f2fe, emissiveIntensity: 0.85 }); // radiant white Buddha!
      // Multi-tiered overlapping royal-cobalt Lanna roofs with sweeping golden chofah gables!
      b.box(vx, 4.45, vz, 6.2, 1.0, 5.8, 0x1e3a8a);
      b.box(vx, 4.45, vz + 2.94, 6.3, 0.28, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      b.box(vx, 5.45, vz, 4.8, 1.05, 5.2, 0x2563eb);
      b.box(vx, 6.5, vz, 3.2, 1.0, 4.6, 0x1d4ed8);
      b.box(vx, 7.5, vz, 1.4, 0.85, 4.2, 0x1e3a8a);
      b.box(vx, 8.35, vz + 2.0, 0.32, 1.35, 0.32, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.8 }); // golden chofah finial!
      b.box(vx, 8.35, vz - 2.0, 0.32, 1.35, 0.32, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Matching electric-sapphire & gold rear chedi spire rising behind the hall!
      b.box(0, 1.05, -4.0, 2.8, 2.2, 2.8, 0x1e40af);
      b.box(0, 3.25, -4.0, 2.0, 2.0, 2.0, 0x2563eb);
      b.box(0, 5.25, -4.0, 1.2, 1.8, 1.2, 0x3b82f6);
      b.box(0, 7.05, -4.0, 0.45, 2.1, 0.45, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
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
