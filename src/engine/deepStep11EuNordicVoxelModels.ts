import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 11 Batch 2 — Luxembourg (+8), Monaco (+8), Faroe Islands (+8), Belarus (+8) = 32 models
export function buildDeepStep11EuNordicVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇱🇺 LUXEMBOURG (+8)
    // ==========================================
    case 'lu11notredame': {
      // Cobblestone Ville Haute cathedral square
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x94a3b8);
      b.box(0, 0.52, 3.6, 8.6, 0.14, 3.6, 0xcbd5e1);
      // Warm Luxembourg honey-sandstone Gothic nave & transept
      const stone = 0xd6cfc2;
      const trim = 0xe7e5e4;
      const slate = 0x1e293b;
      const roof = 0x334155;
      b.box(0, 0.55, -0.8, 6.2, 4.4, 7.8, stone);
      b.box(0, 0.55, -1.2, 8.2, 4.1, 2.8, stone); // Transept cross arms
      // Steep charcoal-slate pitched Gothic roofs
      b.box(0, 4.95, -0.8, 5.6, 0.85, 7.4, roof);
      b.box(0, 5.8, -0.8, 4.0, 0.75, 7.0, slate);
      b.box(0, 4.65, -1.2, 7.8, 0.75, 2.3, roof);
      // Flying buttresses & glowing stained-glass lancet windows along nave flanks
      for (const bz of [-3.4, -1.8, 0.4, 1.8]) {
        b.box(-3.35, 0.55, bz, 0.5, 3.8, 0.45, trim);
        b.box(3.35, 0.55, bz, 0.5, 3.8, 0.45, trim);
        b.box(-3.12, 1.9, bz + 0.75, 0.16, 1.85, 0.55, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.65 });
        b.box(3.12, 1.9, bz + 0.75, 0.16, 1.85, 0.55, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      }
      // Sculpted Renaissance front portal & glowing rose window
      b.box(0, 0.55, 3.15, 5.4, 4.8, 0.55, trim);
      b.box(0, 0.75, 3.45, 1.75, 2.2, 0.22, 0x451a03);
      b.box(0, 3.65, 3.45, 1.4, 1.4, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // ICONIC TRIPLE BLACK-SLATE NEEDLE SPIRES (central western + twin eastern choir spires)!
      // Tall primary western bell tower & needle spire
      b.box(0, 5.35, 1.85, 2.35, 2.8, 2.35, stone);
      b.box(0, 8.15, 1.85, 1.85, 1.9, 1.85, slate);
      b.box(0, 10.05, 1.85, 1.15, 2.1, 1.15, slate);
      b.box(0, 12.15, 1.85, 0.55, 1.8, 0.55, 0x0f172a);
      b.box(0, 13.95, 1.85, 0.22, 0.85, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      // Twin slender eastern choir spires flanking the apse
      for (const sx of [-2.25, 2.25]) {
        b.box(sx, 5.2, -3.55, 1.65, 2.2, 1.65, stone);
        b.box(sx, 7.4, -3.55, 1.25, 1.7, 1.25, slate);
        b.box(sx, 9.1, -3.55, 0.72, 1.9, 0.72, slate);
        b.box(sx, 11.0, -3.55, 0.35, 1.4, 0.35, 0x0f172a);
        b.box(sx, 12.4, -3.55, 0.18, 0.65, 0.18, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 });
      }
      // Flanking linden trees along Boulevard Roosevelt
      for (const tx of [-5.2, 5.2]) {
        b.box(tx, 0.55, 3.6, 0.34, 1.7, 0.34, 0x78350f);
        b.box(tx, 2.15, 3.6, 1.65, 1.5, 1.65, 0x15803d);
      }
      return true;
    }

    case 'lu11philharmonie': {
      // Place de l'Europe stone esplanade on Kirchberg plateau
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0xcbd5e1);
      b.box(0, 0.55, 0, 12.2, 0.3, 9.4, 0xe2e8f0);
      // Inner luminous elliptical acoustic concert hall glowing cyan-amber behind glass
      b.box(0, 0.85, -0.1, 7.4, 4.4, 5.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.45, opacity: 0.86 });
      b.box(0, 1.15, -0.1, 5.8, 4.9, 3.8, 0xf8fafc); // Sculpted white Grand Auditorium shell
      b.box(0, 6.05, -0.1, 4.6, 0.65, 3.0, 0xe2e8f0);
      // Warm twilight foyer glow bands
      b.box(0, 1.4, 2.55, 6.6, 1.35, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.72, opacity: 0.85 });
      b.box(0, 1.4, -2.75, 6.6, 1.35, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6, opacity: 0.85 });
      // ICONIC 823-COLUMN WHITE STEEL ELLIPTICAL PERISTYLE!
      const colWhite = 0xffffff;
      const steps = 26;
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const cx = Math.cos(a) * 5.35;
        const cz = Math.sin(a) * 3.75;
        b.box(cx, 0.85, cz, 0.24, 4.85, 0.24, colWhite);
        // Second staggered inner row creating the rhythmic column forest
        const a2 = a + Math.PI / steps;
        const ix = Math.cos(a2) * 4.75;
        const iz = Math.sin(a2) * 3.25;
        b.box(ix, 0.85, iz, 0.2, 4.75, 0.2, 0xe2e8f0);
      }
      // Sculptural floating elliptical white roof canopy uniting the peristyle
      b.box(0, 5.65, 0, 11.2, 0.36, 7.9, 0xf8fafc);
      b.box(0, 5.95, 0, 9.6, 0.26, 6.6, 0xe2e8f0);
      // Architectural colored twilight uplight strips along Place de l'Europe
      for (const lx of [-4.2, -1.4, 1.4, 4.2]) {
        b.box(lx, 0.86, 4.35, 0.8, 0.14, 0.25, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.9 });
      }
      return true;
    }

    case 'lu11echternachabbey': {
      // Sûre riverbank lawn & manicured Abbey courtyard
      b.box(0, 0, 0, 13.6, 0.55, 12.2, 0x15803d);
      b.box(1.4, 0.52, 0.6, 8.2, 0.16, 7.6, 0xd6d3d1);
      // Formal Baroque garden fountain in courtyard center
      b.box(1.8, 0.68, 0.8, 1.9, 0.38, 1.9, 0xa8a29e);
      b.box(1.8, 1.0, 0.8, 1.35, 0.16, 1.35, 0x38bdf8, { opacity: 0.85 });
      // Warm Ochre-Gold Four-Wing Baroque Benedictine Abbey Quadrangle
      const ochre = 0xeab308;
      const ochreSoft = 0xfde047;
      const slate = 0x334155;
      // North, East, and South Baroque monastic wings
      b.box(1.8, 0.55, -3.5, 8.2, 3.1, 1.9, ochre);
      b.box(1.8, 3.65, -3.5, 8.5, 0.95, 2.1, slate);
      b.box(5.1, 0.55, 0.8, 1.9, 3.1, 7.0, ochreSoft);
      b.box(5.1, 3.65, 0.8, 2.1, 0.95, 7.3, slate);
      b.box(1.8, 0.55, 4.2, 8.0, 2.8, 1.6, ochre);
      b.box(1.8, 3.35, 4.2, 8.3, 0.85, 1.8, slate);
      // Warm lit Baroque abbey windows
      for (const wx of [-0.8, 0.9, 2.6, 4.3]) {
        b.box(wx, 1.8, -2.52, 0.55, 0.9, 0.14, 0xfef3c7, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(wx, 1.65, 5.02, 0.55, 0.85, 0.14, 0xfef3c7, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // SAINT WILLIBRORD ROMANESQUE BASILICA (left side of complex) with twin sandstone towers!
      const sand = 0xd6cfc2;
      b.box(-3.6, 0.55, -0.4, 3.6, 4.5, 6.8, sand);
      b.box(-3.6, 5.05, -0.4, 3.3, 1.15, 6.5, slate);
      // Twin Romanesque front bell towers flanking the arched portal
      for (const tx of [-4.75, -2.45]) {
        b.box(tx, 0.55, 2.55, 1.55, 6.8, 1.55, sand);
        b.box(tx, 7.35, 2.55, 1.35, 1.6, 1.35, 0x1e293b);
        b.box(tx, 8.95, 2.55, 0.72, 1.55, 0.72, 0x0f172a);
        b.box(tx, 10.5, 2.55, 0.18, 0.6, 0.18, 0xfacc15);
      }
      b.box(-3.6, 0.9, 3.12, 1.1, 1.8, 0.2, 0x451a03); // Basilica portal
      b.box(-3.6, 3.55, 3.12, 0.95, 0.95, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      return true;
    }

    case 'lu11clervauxcastle': {
      // Forested Ardennes rocky spur overlooking the Clerve valley
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x166534);
      b.box(0, 0.7, -0.3, 11.0, 1.0, 9.6, 0x57534e); // Rocky hilltop plinth
      b.box(0, 1.7, -0.3, 9.6, 0.65, 8.4, 0x78716c);
      // BRILLIANT SNOW-WHITE CLERVAUX CASTLE walls around central courtyard
      const white = 0xf8fafc;
      const whiteShade = 0xe2e8f0;
      const slate = 0x1e293b;
      const slateBlue = 0x334155;
      // Main Family of Man gallery palace wing (rear & right)
      b.box(0.6, 2.35, -2.6, 7.6, 3.8, 2.4, white);
      b.box(0.6, 6.15, -2.6, 7.9, 1.45, 2.7, slateBlue);
      b.box(0.6, 7.6, -2.6, 6.6, 0.75, 1.6, slate);
      // Right residential wing
      b.box(3.3, 2.35, 0.4, 2.3, 3.5, 4.8, whiteShade);
      b.box(3.3, 5.85, 0.4, 2.55, 1.3, 5.1, slateBlue);
      // Left historic keep & gatehouse bastion
      b.box(-3.1, 2.35, 0.2, 2.5, 4.6, 4.6, white);
      b.box(-3.1, 6.95, 0.2, 2.7, 1.5, 4.8, slate);
      // Front curtain wall & arched castle entrance
      b.box(0.2, 2.35, 2.8, 5.2, 2.8, 1.1, white);
      b.box(0.2, 2.55, 3.38, 1.35, 1.85, 0.2, 0x1c1917);
      // Iconic cylindrical white corner turrets with tall conical slate roofs!
      for (const [tx, tz, th] of [
        [-4.1, -3.2, 5.8],
        [4.2, -3.2, 5.2],
        [4.1, 2.9, 4.6],
      ]) {
        b.box(tx, 2.35, tz, 1.85, th, 1.85, white);
        b.box(tx, 2.35 + th, tz, 2.05, 1.25, 2.05, slate);
        b.box(tx, 3.6 + th, tz, 1.25, 1.2, 1.25, 0x0f172a);
        b.box(tx, 4.8 + th, tz, 0.5, 1.0, 0.5, 0x0f172a);
      }
      // Warm gallery windows glowing inside The Family of Man museum
      for (const wx of [-1.4, 0.2, 1.8, 3.2]) {
        b.box(wx, 4.0, -1.36, 0.55, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Ardennes pines framing the rocky spur
      for (const [px, pz] of [
        [-5.4, 3.4],
        [-5.2, -4.0],
        [5.4, 3.6],
        [5.3, -3.8],
      ]) {
        b.box(px, 0.7, pz, 0.34, 1.8, 0.34, 0x78350f);
        b.box(px, 2.3, pz, 1.5, 1.4, 1.5, 0x166534);
        b.box(px, 3.5, pz, 0.95, 1.1, 0.95, 0x15803d);
      }
      return true;
    }

    case 'lu11eschsursure': {
      // Deep emerald Sûre River horseshoe meander looping around the promontory!
      b.box(0, 0, 0, 13.6, 0.5, 12.4, 0x0f766e);
      b.box(0, 0.48, 0.4, 12.6, 0.14, 11.4, 0x14b8a6, { opacity: 0.75 });
      // Surrounding forested Upper Sûre valley ridges framing the river loop
      b.box(-5.6, 0.5, -4.4, 2.6, 2.4, 3.6, 0x166534);
      b.box(5.6, 0.5, -4.4, 2.6, 2.6, 3.6, 0x15803d);
      // Central craggy dark-slate rock promontory rising steeply inside the river bend
      const schist = 0x475569;
      const darkSlate = 0x334155;
      b.box(0, 0.5, -0.4, 7.4, 1.4, 6.8, 0x166534);
      b.box(0, 1.9, -0.5, 5.6, 1.9, 5.0, schist);
      b.box(0, 3.8, -0.6, 4.0, 1.6, 3.6, darkSlate);
      // Picturesque white-and-slate village cottages hugging the river bank below
      for (const [vx, vz] of [
        [-2.7, 2.0],
        [2.6, 1.8],
        [-3.0, -1.6],
      ]) {
        b.box(vx, 1.9, vz, 1.35, 1.05, 1.15, 0xf8fafc);
        b.box(vx, 2.95, vz, 1.5, 0.55, 1.3, 0x1e293b);
      }
      // Stone arched river footbridge crossing the emerald Sûre
      b.box(0, 0.85, 4.2, 4.4, 0.5, 1.1, 0x94a3b8);
      // 927 CE ESCH-SUR-SÛRE RUINED FORTRESS & ICONIC LOCHTURM WATCHTOWER!
      b.box(-0.6, 5.4, -0.8, 3.6, 1.8, 2.5, 0x64748b); // Ruined Gothic chapel & curtain wall
      b.box(-1.6, 7.2, -0.8, 1.1, 1.1, 1.6, 0x475569); // Jagged ruined gable
      // Cylindrical Lochturm medieval watchtower
      b.box(1.1, 5.4, -0.6, 1.95, 4.6, 1.95, 0x64748b);
      b.box(1.1, 10.0, -0.6, 2.15, 0.55, 2.15, 0x94a3b8); // Crenellated lookout crown
      // Subtle evening amber floodlight washing the medieval tower
      b.box(1.1, 6.8, 0.42, 0.45, 0.9, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'lu11schengen': {
      // Calm Moselle River tripoint waters (Luxembourg-France-Germany)
      b.box(0, 0, 2.8, 13.6, 0.55, 6.2, 0x0284c7);
      b.box(0, 0.52, 2.8, 13.0, 0.14, 5.6, 0x38bdf8, { opacity: 0.72 });
      // Stone Schengen waterfront promenade & quay
      b.box(0, 0, -1.6, 13.6, 0.95, 5.4, 0xd6d3d1);
      b.box(0, 0.95, 0.6, 12.8, 0.22, 1.8, 0xe7e5e4);
      // White MS Princesse Marie-Astrid riverboat moored at Schengen quay
      b.box(3.4, 0.62, 3.2, 4.4, 0.55, 1.35, 0xf8fafc);
      b.box(3.4, 1.17, 3.2, 3.2, 0.55, 1.1, 0x0ea5e9);
      b.box(3.4, 1.72, 3.2, 2.8, 0.25, 1.0, 0xf8fafc);
      // ICONIC SCHENGEN EUROPEAN MONUMENT: Three Brushed-Steel Columns of Nations + Golden Stars!
      const steel = 0x94a3b8;
      const gold = 0xfacc15;
      b.box(-2.4, 1.17, 0.35, 4.6, 0.35, 2.4, 0x475569); // Granite podium
      for (const [cx, ch] of [
        [-3.7, 4.8],
        [-2.4, 5.6],
        [-1.1, 4.8],
      ]) {
        b.box(cx, 1.52, 0.35, 0.55, ch, 0.55, steel);
        // Glowing golden European stars crowning each pillar
        b.box(cx, 1.52 + ch, 0.35, 0.72, 0.72, 0.28, gold, { emissive: 0xeab308, emissiveIntensity: 0.85 });
      }
      // European Union cobalt banner arch & symbolic Berlin Wall slab beside the columns
      b.box(-2.4, 3.2, -0.55, 3.4, 1.2, 0.24, 0x1d4ed8);
      b.box(1.4, 1.17, 0.35, 1.4, 2.3, 0.32, 0xa8a29e); // Berlin Wall historic piece
      // Stepped sunlit terraced Moselle Riesling vineyards rising behind Schengen!
      for (let t = 0; t < 4; t++) {
        b.box(0, 0.95 + t * 0.95, -3.2 - t * 0.85, 13.0, 0.95, 1.15, t % 2 === 0 ? 0x15803d : 0x65a30d);
        b.box(0, 1.9 + t * 0.95, -2.75 - t * 0.85, 12.6, 0.24, 0.18, 0xd6d3d1); // Retaining wall
      }
      return true;
    }

    case 'lu11belval': {
      // Minett Red-Rock industrial plaza & reflective terrace
      b.box(0, 0, 0, 13.6, 0.55, 12.2, 0x7f1d1d);
      b.box(0, 0.55, 0.3, 12.6, 0.25, 10.6, 0x64748b);
      // ICONIC CRIMSON-RUST BELVAL BLAST FURNACES A & B (Hauts Fourneaux)
      const rust = 0x991b1b;
      const iron = 0x451a03;
      const darkSteel = 0x334155;
      // Blast Furnace A (tall left industrial cathedral with panoramic catwalk)
      b.box(-3.2, 0.8, -0.8, 3.2, 3.6, 3.2, darkSteel);
      b.box(-3.2, 4.4, -0.8, 2.5, 4.2, 2.5, rust);
      b.box(-3.2, 8.6, -0.8, 1.5, 2.4, 1.5, iron);
      b.box(-3.2, 6.6, -0.8, 3.8, 0.35, 3.8, 0xb91c1c); // 40 m Visitor panoramic gantry catwalk!
      // Blast Furnace B (twin companion stack)
      b.box(0.3, 0.8, -1.2, 2.8, 3.2, 2.8, darkSteel);
      b.box(0.3, 4.0, -1.2, 2.2, 3.8, 2.2, rust);
      b.box(0.3, 7.8, -1.2, 1.35, 2.2, 1.35, iron);
      // Iconic giant overhead gas downcomer pipes & steel truss linking Furnaces A & B
      b.box(-1.45, 7.2, -1.0, 4.2, 0.65, 0.65, rust);
      b.box(-1.45, 4.8, -1.0, 3.8, 0.45, 1.2, darkSteel);
      // Cylindrical Cowper hot-blast stoves flanking Furnace A
      for (const sx of [-5.2, -4.3]) {
        b.box(sx, 0.8, -2.5, 0.95, 5.8, 0.95, 0x7c2d12);
        b.box(sx, 6.6, -2.5, 0.75, 0.5, 0.75, rust);
      }
      // Warm amber architectural accent lights inside the furnace structure
      b.box(-3.2, 2.1, 0.85, 1.2, 1.3, 0.16, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.85 });
      b.box(0.3, 2.1, 0.25, 1.0, 1.2, 0.16, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.75 });
      // Contrasting SLEEK GLASS UNIVERSITY OF LUXEMBOURG CAMPUS PAVILION (right foreground)
      b.box(4.2, 0.8, 1.6, 3.6, 3.4, 4.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.4, opacity: 0.86 });
      b.box(4.2, 4.2, 1.6, 3.8, 0.35, 4.6, 0xf8fafc);
      b.box(4.2, 2.4, 3.85, 3.2, 0.22, 0.14, 0xf8fafc);
      return true;
    }

    case 'lu11beaufortcastle': {
      // Lush Mullerthal forest hollow & tranquil reflecting castle moat pond
      b.box(0, 0, 0, 13.6, 0.5, 12.2, 0x166534);
      b.box(0.6, 0.46, 2.8, 10.6, 0.16, 5.2, 0x0d9488, { opacity: 0.85 }); // Reflecting pond
      // Golden-ochre Mullerthal sandstone outcrop rising straight from the pond
      const sand = 0xc29b61;
      const weathered = 0xa68049;
      b.box(-0.6, 0.5, -1.4, 8.6, 1.5, 5.4, weathered);
      // 11TH-CENTURY BEAUFORT MEDIEVAL CASTLE RUINS & KEEP
      b.box(-2.4, 2.0, -1.6, 3.4, 4.8, 3.0, sand); // Towering rectangular medieval keep
      b.box(-2.4, 6.8, -1.6, 3.6, 0.65, 3.2, weathered); // Ruined battlement rim
      b.box(-2.4, 3.9, -0.05, 0.75, 1.25, 0.18, 0x1c1917); // Keep arrow slit/window
      // Stepped medieval curtain ramparts & arched bridge crossing the moat
      b.box(0.6, 2.0, -0.6, 3.8, 3.1, 1.8, sand);
      b.box(1.8, 2.0, -2.0, 2.6, 3.8, 2.4, weathered);
      b.box(-0.2, 0.75, 1.8, 1.5, 0.55, 3.2, 0x78716c); // Stone moat bridge
      // Neighboring 1649 Renaissance Beaufort Manor with red terracotta roof (right rear)
      b.box(4.2, 1.4, -3.2, 3.4, 2.8, 2.8, 0xfef3c7);
      b.box(4.2, 4.2, -3.2, 3.65, 1.15, 3.05, 0xb91c1c);
      // Mossy Mullerthal beech trees framing the pond
      for (const [tx, tz] of [
        [-5.4, 1.4],
        [-5.0, -3.8],
        [5.2, 3.6],
      ]) {
        b.box(tx, 0.5, tz, 0.42, 2.2, 0.42, 0x78350f);
        b.box(tx, 2.6, tz, 2.1, 1.7, 2.1, 0x15803d);
        b.box(tx, 4.1, tz, 1.3, 1.1, 1.3, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇲🇨 MONACO (+8)
    // ==========================================
    case 'mc11cathedral': {
      // Sunlit cobblestone Place de la Cathédrale atop Monaco-Ville (Le Rocher)
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0xd6d3d1);
      b.box(0, 0.52, 3.8, 8.8, 0.16, 3.4, 0xe7e5e4);
      // LUMINOUS WHITE LA TURBIE LIMESTONE ROMAN-BYZANTINE CATHEDRAL
      const ivory = 0xf8fafc;
      const stone = 0xe2e8f0;
      const roof = 0x94a3b8;
      // Main cruciform nave & side aisles
      b.box(0, 0.55, -0.8, 6.6, 4.5, 7.6, ivory);
      b.box(0, 0.55, -1.2, 8.6, 4.2, 3.0, stone);
      b.box(0, 5.05, -0.8, 5.8, 0.95, 7.2, roof);
      // Sculpted triple-arch Roman-Byzantine front facade
      b.box(0, 0.55, 3.05, 6.8, 5.2, 0.65, ivory);
      b.box(0, 5.75, 3.05, 4.4, 1.35, 0.55, ivory); // Triangular gable pediment
      b.box(0, 7.1, 3.05, 0.25, 0.85, 0.25, 0xfacc15); // Gilded gable cross
      // Triple arched portals with glowing gold mosaic tympanums!
      for (const [px, pw, ph] of [
        [-2.0, 1.05, 1.9],
        [0.0, 1.45, 2.45],
        [2.0, 1.05, 1.9],
      ]) {
        b.box(px, 0.75, 3.42, pw, ph, 0.18, 0x451a03);
        b.box(px, 0.75 + ph, 3.42, pw, 0.48, 0.18, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      }
      // Central glowing rose window
      b.box(0, 4.35, 3.42, 1.45, 1.45, 0.18, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.7 });
      // ICONIC OCTAGONAL STEPPED BYZANTINE CROSSING CUPOLA
      b.box(0, 5.6, -1.2, 3.2, 1.5, 3.2, ivory);
      b.box(0, 7.1, -1.2, 2.6, 1.25, 2.6, stone);
      b.box(0, 8.35, -1.2, 1.75, 0.9, 1.75, 0xcbd5e1);
      b.box(0, 9.25, -1.2, 0.24, 0.9, 0.24, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      // Side Romanesque campanile bell tower
      b.box(3.85, 0.55, -3.6, 1.85, 7.6, 1.85, ivory);
      b.box(3.85, 8.15, -3.6, 1.45, 1.45, 1.45, roof);
      // Mediterranean cypresses framing the square
      for (const cx of [-5.2, 5.2]) {
        b.box(cx, 0.55, 3.6, 0.3, 0.8, 0.3, 0x78350f);
        b.box(cx, 1.35, 3.6, 0.85, 3.4, 0.85, 0x166534);
      }
      return true;
    }

    case 'mc11japanesegarden': {
      // Tranquil Zen garden base & crystal turquoise-jade koi pond
      b.box(0, 0, 0, 13.6, 0.55, 12.2, 0x0d9488);
      b.box(0, 0.52, 0.6, 12.4, 0.14, 9.4, 0x14b8a6, { opacity: 0.8 });
      // Raked white-gravel karesansui Zen court (right foreground)
      b.box(4.2, 0.55, 3.6, 4.4, 0.35, 3.8, 0xf1f5f9);
      b.box(4.2, 0.9, 3.6, 1.35, 0.85, 1.15, 0x64748b); // Meditative Zen stone
      // Lush moss-green garden banks & Riviera rock waterfall (rear right)
      b.box(-4.2, 0.55, -3.0, 5.0, 0.95, 5.4, 0x15803d);
      b.box(3.8, 0.55, -3.6, 5.4, 1.8, 4.4, 0x57534e);
      b.box(3.6, 2.35, -4.1, 3.6, 1.5, 2.8, 0x78716c);
      // Cascading whitewater Zen waterfall into the koi pond
      b.box(3.2, 0.75, -1.75, 1.35, 2.6, 0.45, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.9 });
      // ICONIC CRIMSON LACQUERED ARCHED TIMBER BRIDGE (taiko-bashi) spanning the koi pond!
      const vermilion = 0xdc2626;
      b.box(-1.8, 0.75, 1.6, 1.2, 0.45, 1.5, vermilion);
      b.box(-0.75, 1.1, 1.6, 1.25, 0.45, 1.5, vermilion);
      b.box(0.35, 1.25, 1.6, 1.3, 0.45, 1.5, vermilion);
      b.box(1.45, 1.0, 1.6, 1.2, 0.45, 1.5, vermilion);
      // Crimson bridge handrails
      b.box(-0.15, 1.7, 0.95, 4.0, 0.32, 0.16, 0xb91c1c);
      b.box(-0.15, 1.7, 2.25, 4.0, 0.32, 0.16, 0xb91c1c);
      // Bright orange koi & emerald lotus pads swimming beneath the bridge
      for (const [kx, kz] of [
        [-2.4, 3.8],
        [-0.4, 4.2],
        [1.1, -0.5],
      ]) {
        b.box(kx, 0.65, kz, 0.55, 0.12, 0.24, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.5 });
      }
      // AUTHENTIC KYOTO CEDAR TEAHOUSE PAVILION (left bank)
      b.box(-3.8, 1.5, -2.6, 3.6, 2.3, 3.0, 0x78350f);
      b.box(-3.8, 1.9, -1.05, 2.6, 1.35, 0.16, 0xfef3c7, { emissive: 0xf59e0b, emissiveIntensity: 0.55 }); // Shoji screen glow
      b.box(-3.8, 3.8, -2.6, 4.5, 0.55, 3.9, 0x334155); // Sweeping tiled eaves
      b.box(-3.8, 4.35, -2.6, 3.1, 0.55, 2.6, 0x1e293b);
      // Glowing carved stone Toro lantern & fiery red Japanese maple!
      b.box(-0.9, 0.9, -2.8, 0.5, 1.5, 0.5, 0x94a3b8);
      b.box(-0.9, 2.4, -2.8, 0.45, 0.45, 0.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(-0.9, 2.85, -2.8, 0.85, 0.28, 0.85, 0x64748b);
      b.box(-4.8, 1.5, 2.4, 0.36, 1.8, 0.36, 0x78350f);
      b.box(-4.8, 3.2, 2.4, 2.1, 1.4, 2.1, 0xef4444); // Autumn crimson Japanese maple
      return true;
    }

    case 'mc11hoteldeparis': {
      // Sunlit Place du Casino Riviera stone plaza & reflective mirror centerpiece
      b.box(0, 0, 0, 13.6, 0.55, 12.2, 0xe7e5e4);
      b.box(-2.4, 0.52, 3.6, 4.6, 0.16, 3.4, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35, opacity: 0.82 }); // Sky-mirror disc
      // BELLE ÉPOQUE HÔTEL DE PARIS GRAND PALACE FACADE
      const cream = 0xfef3c7;
      const limestone = 0xf8fafc;
      const verdigris = 0x0d9488;
      const gold = 0xfacc15;
      // Main curved grand wing & upper floors
      b.box(0.4, 0.55, -2.2, 10.6, 5.2, 4.2, cream);
      b.box(0.4, 5.75, -2.2, 10.9, 1.25, 4.4, 0x334155); // Classic slate mansard roof
      // Arched ground-floor arcade & glowing golden balconies
      for (const ax of [-3.6, -1.8, 0.0, 1.8, 3.6]) {
        b.box(ax, 0.9, -0.05, 1.05, 1.65, 0.22, 0x1e293b);
        b.box(ax, 3.3, -0.05, 1.15, 0.95, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        b.box(ax, 2.95, 0.12, 1.35, 0.24, 0.28, gold); // Gilded Belle Époque balcony rail
      }
      // ICONIC CORNER ROTUNDA TOWER & VERDIGRIS COPPER DOME!
      b.box(3.8, 0.55, 0.4, 3.6, 6.2, 3.6, limestone);
      b.box(3.8, 6.75, 0.4, 3.85, 0.4, 3.85, gold); // Gilded cornice
      b.box(3.8, 7.15, 0.4, 3.2, 1.5, 3.2, verdigris);
      b.box(3.8, 8.65, 0.4, 2.1, 1.1, 2.1, 0x14b8a6);
      b.box(3.8, 9.75, 0.4, 0.32, 1.1, 0.32, gold, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      // Twin side slate dome pavilions
      b.box(-4.2, 7.0, -2.2, 2.2, 1.2, 2.4, verdigris);
      // Iconic Riviera date palms framing Place du Casino
      for (const [px, pz] of [
        [-5.2, 3.8],
        [4.8, 4.2],
      ]) {
        b.box(px, 0.55, pz, 0.34, 3.1, 0.34, 0x78350f);
        b.box(px, 3.65, pz, 1.9, 0.55, 1.9, 0x16a34a);
        b.box(px, 4.15, pz, 1.1, 0.35, 1.1, 0x22c55e);
      }
      return true;
    }

    case 'mc11stadelouis': {
      // Mediterranean Fontvieille waterfront terrace & azure sea edge
      b.box(0, 0, 3.8, 13.6, 0.45, 4.6, 0x0284c7);
      b.box(0, 0, -1.2, 13.6, 0.85, 7.6, 0xd6d3d1);
      // Elevated stadium podium & lush green AS Monaco football pitch
      b.box(0, 0.85, 0.2, 11.8, 1.35, 8.8, 0xe7e5e4);
      b.box(0, 2.2, 0.6, 9.4, 0.2, 6.2, 0xb91c1c); // Crimson athletics track surround
      b.box(0, 2.32, 0.6, 7.4, 0.16, 4.4, 0x16a34a); // Lush grass pitch
      b.box(0, 2.42, 0.6, 0.16, 0.1, 4.3, 0xffffff); // Halfway pitch line
      // Sweeping red-and-white Mediterranean seating stands & curved canopy roofs
      b.box(0, 2.2, 3.9, 10.6, 1.85, 1.35, 0xe11d48);
      b.box(0, 4.05, 4.0, 10.8, 0.32, 1.75, 0xf8fafc);
      b.box(-5.2, 2.2, 0.6, 1.3, 1.75, 6.8, 0xf8fafc);
      b.box(5.2, 2.2, 0.6, 1.3, 1.75, 6.8, 0xf8fafc);
      // ICONIC MONUMENTAL FACADE OF NINE TALL CREAM WATERFRONT ARCHES!
      const cream = 0xfef3c7;
      b.box(0, 2.2, -3.55, 11.4, 4.8, 1.25, cream);
      b.box(0, 7.0, -3.55, 11.7, 0.45, 1.5, 0xf8fafc);
      // Nine unmistakable arched openings marching symmetrically across the facade!
      for (let i = 0; i < 9; i++) {
        const ax = -4.8 + i * 1.2;
        b.box(ax, 2.55, -2.88, 0.72, 3.65, 0.22, 0x1e293b);
        b.box(ax, 2.55, -4.22, 0.72, 3.65, 0.22, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      }
      // Corner floodlight masts glowing brightly over the pitch
      for (const fx of [-5.3, 5.3]) {
        b.box(fx, 4.0, 3.9, 0.26, 2.6, 0.26, 0x94a3b8);
        b.box(fx, 6.6, 3.9, 0.95, 0.42, 0.35, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 });
      }
      return true;
    }

    case 'mc11fortantoine': {
      // Deep Mediterranean harbor sea beneath Le Rocher's northeastern cliff prow
      b.box(0, 0, 0, 13.6, 0.5, 12.2, 0x0369a1);
      b.box(0, 0.48, 0.4, 12.8, 0.14, 11.2, 0x0ea5e9, { opacity: 0.72 });
      // Sheer stepped limestone cliff promontory of Le Rocher
      const cliff = 0xa8a29e;
      const bastion = 0xd6cfc2;
      b.box(-0.6, 0.5, -0.8, 9.6, 2.4, 8.2, cliff);
      b.box(-0.8, 2.9, -1.0, 8.6, 1.9, 7.2, bastion);
      // Crenellated 18th-century Vauban parapet wall & bronze cannons
      b.box(-0.8, 4.8, 2.4, 8.6, 0.65, 0.55, 0xe7e5e4);
      b.box(3.3, 4.8, -1.0, 0.55, 0.65, 7.2, 0xe7e5e4);
      for (const cx of [-3.2, -1.0, 1.2]) {
        b.box(cx, 5.05, 2.8, 0.36, 0.32, 0.95, 0x1e293b); // Historic bastion cannon barrels
      }
      // Open-air stepped semicircular stone summer amphitheater!
      b.box(-1.6, 4.8, -1.8, 4.6, 0.45, 3.4, 0xcbd5e1);
      b.box(-1.6, 5.25, -2.5, 4.2, 0.45, 2.2, 0xd6d3d1);
      b.box(-1.6, 5.7, -3.1, 3.6, 0.45, 1.2, 0xe7e5e4);
      // Warm evening stage footlights glowing across the amphitheater
      b.box(-1.6, 4.85, 0.4, 2.8, 0.22, 0.32, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // ICONIC CORNER CANTILEVERED STONE WATCHTOWER BARTIZAN overlooking Port Hercule!
      b.box(3.35, 3.8, 2.35, 1.75, 3.8, 1.75, 0xf8fafc);
      b.box(3.35, 7.6, 2.35, 1.95, 0.95, 1.95, 0xc2410c); // Terracotta bartizan roof cap
      b.box(3.35, 8.55, 2.35, 0.22, 0.9, 0.22, 0xfacc15);
      // Mediterranean umbrella pines crowning the cliff bastion
      for (const [px, pz] of [
        [-4.2, -3.2],
        [2.2, -3.4],
      ]) {
        b.box(px, 4.8, pz, 0.34, 2.2, 0.34, 0x78350f);
        b.box(px, 6.9, pz, 2.2, 0.75, 2.2, 0x15803d);
      }
      return true;
    }

    case 'mc11saintedevo': {
      // Dark Formula 1 Turn 1 tarmac & iconic red-and-white Sainte-Dévote racing curb!
      b.box(0, 0, 3.4, 13.6, 0.55, 5.2, 0x334155);
      for (let k = 0; k < 8; k++) {
        b.box(-5.2 + k * 1.5, 0.55, 1.25, 1.2, 0.16, 0.48, k % 2 === 0 ? 0xdc2626 : 0xffffff);
      }
      // Steep rocky limestone cliff walls of Vallon des Gaumates ravine
      const rock = 0x78716c;
      const warmRock = 0xa8a29e;
      b.box(-5.1, 0.55, -2.0, 3.4, 6.8, 7.4, rock);
      b.box(5.1, 0.55, -2.0, 3.4, 7.0, 7.4, warmRock);
      b.box(-5.1, 7.35, -2.0, 3.2, 0.65, 7.0, 0x15803d); // Green cliff rim
      b.box(5.1, 7.55, -2.0, 3.2, 0.65, 7.0, 0x166534);
      // ICONIC 1868 ARCHED LIMESTONE RAILWAY VIADUCT spanning high across the ravine!
      const bridgeStone = 0xd6d3d1;
      b.box(0, 6.2, -3.2, 12.6, 1.35, 2.0, bridgeStone);
      b.box(0, 7.55, -3.2, 12.8, 0.32, 2.2, 0x94a3b8); // Viaduct rail parapet
      // Tall stone piers framing the grand central ravine arch
      b.box(-3.2, 0.55, -3.2, 1.4, 5.65, 2.0, bridgeStone);
      b.box(3.2, 0.55, -3.2, 1.4, 5.65, 2.0, bridgeStone);
      b.box(-2.2, 4.9, -3.2, 1.1, 1.3, 1.9, bridgeStone);
      b.box(2.2, 4.9, -3.2, 1.1, 1.3, 1.9, bridgeStone);
      // BELOVED OCHRE-AND-IVORY CHURCH OF SAINTE-DÉVOTE tucked cleanly inside the gorge!
      b.box(0, 0.55, -0.35, 3.8, 3.7, 3.6, 0xfde047); // Warm Provençal yellow facade
      b.box(0, 4.25, -0.35, 3.9, 0.65, 3.8, 0xc2410c); // Terracotta gable roof
      b.box(0, 4.9, 1.25, 2.2, 1.35, 0.5, 0xfef3c7); // Ornate Baroque bell gable
      b.box(0, 6.25, 1.25, 0.22, 0.75, 0.22, 0xfacc15);
      b.box(0, 0.85, 1.5, 1.15, 1.75, 0.18, 0x451a03); // Arched chapel portal
      b.box(0, 3.1, 1.5, 0.75, 0.75, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'mc11portfontvieille': {
      // Sheltered turquoise marina waters of Port de Fontvieille
      b.box(0, 0, 1.2, 13.6, 0.5, 9.6, 0x0284c7);
      b.box(1.4, 0.48, 1.6, 10.2, 0.14, 8.2, 0x38bdf8, { opacity: 0.78 });
      // Sheer western limestone cliff of Le Rocher rising dramatically behind the port!
      b.box(-4.2, 0.5, -4.0, 5.2, 6.2, 3.8, 0xa8a29e);
      b.box(-4.2, 6.7, -4.0, 5.0, 0.65, 3.5, 0x15803d);
      // Pastel terracotta-roofed Provençal marina quays along the inner basin
      b.box(2.2, 0.5, -3.4, 7.6, 2.3, 2.6, 0xfed7aa);
      b.box(2.2, 2.8, -3.4, 7.9, 0.75, 2.85, 0xc2410c);
      // Sleek white Riviera yachts moored neatly in Fontvieille harbor
      for (const [yx, yz] of [
        [1.4, 1.2],
        [4.2, 0.4],
        [2.6, 3.6],
      ]) {
        b.box(yx, 0.58, yz, 2.3, 0.42, 0.9, 0xffffff);
        b.box(yx + 0.1, 1.0, yz, 1.3, 0.4, 0.65, 0x38bdf8);
      }
      // Breakwater pier & crisp white Port de Fontvieille harbor lighthouse!
      b.box(5.4, 0.5, 2.8, 1.8, 0.85, 5.6, 0xd6d3d1);
      b.box(5.4, 1.35, 4.9, 1.05, 3.4, 1.05, 0xf8fafc);
      b.box(5.4, 4.75, 4.9, 0.85, 0.65, 0.85, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 });
      b.box(5.4, 5.4, 4.9, 1.05, 0.35, 1.05, 0xdc2626);
      // PRINCESS GRACE ROSE GARDEN parterres blooming in pink & crimson (left foreground)!
      b.box(-3.6, 0.5, 2.2, 5.6, 0.65, 6.6, 0x15803d);
      for (const [rx, rz, col] of [
        [-4.8, 0.6, 0xf472b6],
        [-2.5, 0.6, 0xe11d48],
        [-4.8, 3.2, 0xfb7185],
        [-2.5, 3.2, 0xf43f5e],
      ]) {
        b.box(rx, 1.15, rz, 1.65, 0.42, 1.85, col);
      }
      // Central rose-garden bronze fountain
      b.box(-3.65, 1.15, 1.9, 0.65, 1.1, 0.65, 0xb45309);
      return true;
    }

    case 'mc11tourodeon': {
      // Terraced La Rousse Riviera hillside base & green podium
      b.box(0, 0, 0, 13.4, 0.6, 12.0, 0x15803d);
      b.box(0, 0.6, 0, 9.6, 1.1, 8.4, 0xe2e8f0);
      b.box(0, 1.7, 0.4, 7.8, 0.8, 6.8, 0xf8fafc);
      // 170 m TOUR ODÉON TWIN STEPPED SAPPHIRE-GLASS SKYSCRAPER WINGS!
      const glass = 0x0284c7;
      const darkGlass = 0x0369a1;
      const finWhite = 0xffffff;
      // Shorter front-left wing (stepping up elegantly)
      b.box(-1.35, 2.5, 0.65, 3.1, 7.8, 2.9, glass, { emissive: 0x0284c7, emissiveIntensity: 0.32, opacity: 0.9 });
      // Taller soaring primary 49-story Riviera wing
      b.box(1.1, 2.5, -0.55, 3.4, 11.2, 3.1, darkGlass, { emissive: 0x0369a1, emissiveIntensity: 0.35, opacity: 0.92 });
      // Central slender glass atrium spine uniting the twin wings
      b.box(-0.1, 2.5, 0.05, 1.35, 9.8, 2.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45, opacity: 0.85 });
      // Iconic crisp white horizontal Riviera curved terrace ribbons wrapping every tier!
      for (let fl = 0; fl < 7; fl++) {
        b.box(-1.35, 3.2 + fl * 1.1, 0.65, 3.55, 0.2, 3.35, finWhite);
      }
      for (let fl = 0; fl < 10; fl++) {
        b.box(1.1, 3.2 + fl * 1.1, -0.55, 3.85, 0.22, 3.55, finWhite);
      }
      // Celebrated SKY PENTHOUSE AZURE INFINITY POOL crowning the 170 m summit!
      b.box(1.1, 13.7, -0.55, 3.5, 0.55, 3.2, finWhite);
      b.box(1.1, 14.25, -0.3, 2.4, 0.22, 1.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.85 });
      b.box(1.1, 14.25, -1.45, 2.2, 0.9, 0.75, 0xf8fafc); // Sculpted roof crown
      // Riviera palm trees lining the La Rousse podium terrace
      for (const [px, pz] of [
        [-4.6, 3.6],
        [4.6, 3.6],
      ]) {
        b.box(px, 0.6, pz, 0.3, 2.5, 0.3, 0x78350f);
        b.box(px, 3.1, pz, 1.65, 0.45, 1.65, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇫🇴 FAROE ISLANDS (+8)
    // ==========================================
    case 'fo11kirkjubour': {
      // Steel-blue North Atlantic coast & emerald Streymoy meadow
      b.box(0, 0, 3.8, 13.6, 0.45, 4.6, 0x1e3a5f);
      b.box(0, 0, -1.4, 13.6, 0.75, 7.6, 0x15803d);
      b.box(0, 0.75, -1.8, 12.6, 0.45, 6.4, 0x16a34a);
      // c. 1300 CE ROOFLESS DARK-BASALT GOTHIC MAGNUS CATHEDRAL RUINS (left)
      const basalt = 0x334155;
      const darkStone = 0x1e293b;
      // Tall open-sky side walls & pointed eastern gable with lancet cutouts
      b.box(-3.2, 1.2, -3.5, 5.2, 4.4, 0.65, basalt); // North wall
      b.box(-3.2, 1.2, 0.2, 5.2, 4.2, 0.65, basalt); // South wall
      b.box(-5.5, 1.2, -1.65, 0.7, 5.6, 4.3, darkStone); // Tall Gothic west gable
      b.box(-0.9, 1.2, -1.65, 0.7, 5.2, 4.3, darkStone); // East choir gable
      // Gothic lancet window apertures framed against the Atlantic sky
      for (const wx of [-4.2, -3.2, -2.2]) {
        b.box(wx, 2.4, 0.56, 0.55, 2.1, 0.16, 0x94a3b8);
      }
      // Corner buttresses
      b.box(-5.7, 1.2, 0.4, 0.65, 4.6, 0.65, 0x475569);
      b.box(-0.7, 1.2, 0.4, 0.65, 4.6, 0.65, 0x475569);
      // 900-YEAR-OLD ROYKSTOVAN BLACK-TIMBER & LIVING GRASS-ROOFED FARMHOUSE (right)
      b.box(3.4, 1.2, -1.4, 4.8, 2.3, 3.2, 0x18181b); // Black-tarred driftwood timber walls
      // Iconic white-trimmed Faroese cottage windows glowing warmly inside
      for (const fx of [2.1, 3.4, 4.7]) {
        b.box(fx, 2.05, 0.24, 0.68, 0.75, 0.14, 0xf8fafc);
        b.box(fx, 2.05, 0.28, 0.45, 0.52, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Lush bright-green living Faroese turf roof!
      b.box(3.4, 3.5, -1.4, 5.2, 0.75, 3.6, 0x22c55e);
      b.box(3.4, 4.25, -1.4, 3.6, 0.65, 2.2, 0x4ade80);
      // Low dry-stone basalt sheep fence along the coastal edge
      b.box(0, 0.75, 1.9, 11.4, 0.5, 0.45, 0x64748b);
      return true;
    }

    case 'fo11gjogv': {
      // Foaming turquoise-indigo Atlantic sea entering the dramatic Gjógv basalt cleft!
      b.box(0, 0, 0, 13.6, 0.55, 12.2, 0x0369a1);
      b.box(0, 0.52, 1.2, 3.4, 0.16, 9.6, 0x38bdf8, { opacity: 0.85 }); // Narrow sea-filled gorge channel!
      b.box(0, 0.62, -1.4, 2.4, 0.24, 1.2, 0xf8fafc, { opacity: 0.85 }); // White ocean surf inside canyon
      // Towering sheer dark-basalt gorge walls capped with velvety Faroese green turf!
      const cliff = 0x334155;
      const turf = 0x15803d;
      b.box(-4.2, 0.55, -0.4, 4.4, 3.6, 8.8, cliff);
      b.box(4.2, 0.55, -0.4, 4.4, 3.9, 8.8, cliff);
      b.box(-4.2, 4.15, -0.4, 4.5, 0.65, 8.8, turf);
      b.box(4.2, 4.45, -0.4, 4.5, 0.65, 8.8, 0x16a34a);
      // Rising green mountain amphitheater behind the gorge head
      b.box(0, 0.55, -4.8, 11.4, 4.4, 2.0, 0x166534);
      b.box(0, 4.95, -5.0, 8.2, 1.8, 1.6, 0x15803d);
      // Historic stepped stone boat slipway descending into the sheltered gorge + wooden Faroese boat!
      for (let s = 0; s < 5; s++) {
        b.box(0, 0.65 + s * 0.55, -1.8 - s * 0.48, 1.85, 0.45, 0.65, 0x94a3b8);
      }
      b.box(0, 0.72, 1.6, 0.85, 0.35, 2.2, 0xb45309); // Traditional wooden Faroese rowboat
      // Iconic colorful Nordic timber cottages perched on Gjógv's green cliff rim!
      for (const [cx, cy, cz, wall, roof] of [
        [-4.2, 4.8, 1.8, 0xdc2626, 0x1e293b],
        [-4.5, 4.8, -1.6, 0xeab308, 0x22c55e],
        [4.2, 5.1, 1.2, 0x18181b, 0x22c55e],
        [4.4, 5.1, -2.0, 0x0284c7, 0x334155],
      ]) {
        b.box(cx, cy, cz, 2.2, 1.5, 1.8, wall);
        b.box(cx, cy + 1.5, cz, 2.45, 0.65, 2.0, roof);
        b.box(cx, cy + 0.6, cz + 0.92, 0.55, 0.55, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      return true;
    }

    case 'fo11risinkellingin': {
      // Deep churning North Atlantic waters off northern Eysturoy
      b.box(0, 0, 0, 13.6, 0.55, 12.2, 0x0c4a6e);
      b.box(0, 0.52, 0.8, 12.8, 0.14, 10.6, 0x0284c7, { opacity: 0.72 });
      // Sheer terraced basalt-and-emerald Eiði headland cliff rising in the background
      b.box(0, 0.55, -4.4, 12.8, 3.4, 3.4, 0x334155);
      b.box(0, 3.95, -4.6, 11.4, 2.6, 2.8, 0x475569);
      b.box(0, 6.55, -4.8, 10.2, 1.1, 2.4, 0x15803d);
      // ICONIC OFFSHORE SEA STACK #1: RISIN (71 m "The Giant") — massive sheer basalt monolith!
      const basalt = 0x334155;
      const darkBasalt = 0x1e293b;
      b.box(-2.8, 0.55, 1.4, 3.4, 2.4, 3.0, darkBasalt);
      b.box(-2.8, 2.95, 1.4, 2.8, 3.6, 2.4, basalt);
      b.box(-2.8, 6.55, 1.4, 2.2, 3.2, 2.0, 0x475569);
      b.box(-2.8, 9.75, 1.4, 1.5, 1.1, 1.4, 0x15803d); // Grassy wind-swept giant crown
      // Foaming white surf ring crashing around Risin
      b.box(-2.8, 0.62, 1.4, 4.6, 0.25, 4.1, 0xf8fafc, { opacity: 0.88 });
      // ICONIC OFFSHORE SEA STACK #2: KELLINGIN (68 m "The Witch") — famous twin-legged sea stack!
      b.box(2.0, 0.55, 1.8, 1.15, 3.2, 1.4, darkBasalt); // Left slender sea-carved leg
      b.box(3.55, 0.55, 1.8, 1.05, 3.2, 1.35, darkBasalt); // Right slender sea-carved leg
      b.box(2.75, 3.75, 1.8, 2.65, 2.4, 1.8, basalt); // Upper fused body
      b.box(2.75, 6.15, 1.8, 1.8, 2.7, 1.45, 0x475569);
      b.box(2.75, 8.85, 1.8, 1.0, 1.15, 1.0, 0x64748b); // Pointed craggy summit
      // Foaming white surf ring around Kellingin
      b.box(2.75, 0.62, 1.8, 4.2, 0.25, 3.2, 0xf8fafc, { opacity: 0.88 });
      return true;
    }

    case 'fo11kopakonan': {
      // Wave-lashed North Atlantic sound of Kalsoy with crashing white foam
      b.box(0, 0, 1.4, 13.6, 0.55, 9.4, 0x0369a1);
      b.box(0, 0.52, 2.4, 12.6, 0.16, 7.2, 0x38bdf8, { opacity: 0.72 });
      // Steep terraced basalt & emerald Mikladalur cliff wall & silver coastal waterfall behind!
      b.box(0, 0.55, -3.8, 13.2, 3.6, 4.4, 0x334155);
      b.box(0, 4.15, -4.2, 12.2, 3.2, 3.4, 0x166534);
      b.box(0, 7.35, -4.6, 10.6, 1.8, 2.4, 0x15803d);
      // Silver coastal waterfall plunging beside Mikladalur cliffs
      b.box(-3.6, 0.8, -1.55, 0.9, 6.4, 0.35, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5, opacity: 0.9 });
      // Wave-lashed rocky basalt platform & stepped stone walkway
      b.box(0, 0.55, 1.4, 5.4, 1.45, 4.6, 0x1e293b);
      b.box(0, 2.0, 1.4, 3.4, 1.1, 3.0, 0x475569); // Sculpted sea pedestal
      // Crashing white ocean spray washing the base of Kópakonan's ledge
      b.box(0, 0.7, 3.9, 6.2, 0.45, 1.2, 0xf8fafc, { opacity: 0.9 });
      b.box(-2.8, 0.85, 2.4, 1.1, 0.75, 1.4, 0xffffff, { opacity: 0.78 });
      // ICONIC BRONZE & STAINLESS-STEEL KÓPAKONAN (THE SEAL WOMAN) STATUE!
      const bronze = 0x92400e;
      const steel = 0xcbd5e1;
      b.box(0, 3.1, 1.4, 1.15, 2.2, 0.95, bronze); // Poised lower form
      b.box(0, 5.3, 1.4, 1.0, 1.85, 0.82, 0xb45309); // Torso & shoulders
      b.box(0, 7.15, 1.4, 0.68, 0.78, 0.68, 0xb45309); // Head gazing over Kalsoyfjord
      b.box(0.55, 6.95, 1.15, 0.65, 1.4, 0.42, bronze); // Windswept bronze hair
      // Gleaming stainless-steel shed seal skin draped dynamically over her arm & sweeping down!
      b.box(-0.95, 4.1, 1.5, 0.75, 2.6, 0.65, steel);
      b.box(-1.35, 3.1, 1.7, 0.85, 1.15, 0.75, 0x94a3b8); // Seal tail fin touching stone
      return true;
    }

    case 'fo11vestmannacliffs': {
      // Deep steel-blue Atlantic strait & echoing sea grotto channel
      b.box(0, 0, 0, 13.6, 0.55, 12.2, 0x0c4a6e);
      b.box(0.4, 0.52, 0.8, 6.2, 0.14, 10.6, 0x0284c7, { opacity: 0.78 });
      // TOWERING 500 m LAYERED DARK-BASALT VESTMANNA SEA CLIFFS & SEA ARCH GROTTO!
      const darkBasalt = 0x1e293b;
      const midBasalt = 0x334155;
      const strata = 0x475569;
      // Left massive sheer cliff wall with distinct horizontal Paleogene lava strata
      b.box(-4.2, 0.55, -0.6, 3.8, 2.9, 8.8, darkBasalt);
      b.box(-4.3, 3.45, -0.8, 3.6, 2.7, 8.2, midBasalt);
      b.box(-4.4, 6.15, -1.0, 3.3, 2.4, 7.6, strata);
      b.box(-4.4, 8.55, -1.0, 3.4, 0.75, 7.6, 0x15803d); // Emerald grassy cliff plateau
      // Right colossal freestanding sea pillar bridged by a dramatic hollow basalt sea arch!
      b.box(4.4, 0.55, -1.6, 3.2, 7.0, 5.2, darkBasalt);
      b.box(4.4, 7.55, -1.6, 3.0, 0.75, 5.0, 0x16a34a);
      b.box(0.2, 5.4, -3.2, 7.2, 2.2, 2.8, midBasalt); // High natural basalt bridge spanning the grotto!
      b.box(0.2, 7.6, -3.2, 7.0, 0.7, 2.6, 0x15803d);
      // Nesting white seabirds (fulmars & puffins) dotting the dark cliff ledges
      for (const [bx, by, bz] of [
        [-1.75, 4.2, 2.0],
        [-1.75, 4.2, 0.2],
        [-1.8, 6.8, -1.5],
        [2.45, 5.0, 0.4],
        [2.45, 6.6, -2.0],
      ]) {
        b.box(bx, by, bz, 0.3, 0.25, 0.3, 0xf8fafc);
      }
      // Colorful red-and-white wooden Vestmanna excursion boat gliding through the channel!
      b.box(0.4, 0.65, 2.6, 1.5, 0.55, 3.4, 0xf8fafc);
      b.box(0.4, 0.55, 2.6, 1.55, 0.28, 3.5, 0xdc2626);
      b.box(0.4, 1.2, 2.1, 1.1, 0.7, 1.4, 0x0284c7);
      return true;
    }

    case 'fo11slattaratindur': {
      // Winding turquoise-silver Funningsfjørður glacial fjord at the mountain's base
      b.box(0, 0, 3.4, 13.6, 0.5, 5.4, 0x0369a1);
      b.box(0, 0.48, 3.6, 12.8, 0.14, 4.6, 0x38bdf8, { opacity: 0.72 });
      // ICONIC 880 m STEPPED FLAT-TOPPED BASALT PYRAMID OF SLÆTTARATINDUR!
      const grass = 0x15803d;
      const brightTurf = 0x16a34a;
      const basalt = 0x334155;
      b.box(0, 0.5, -1.4, 12.8, 1.6, 7.6, grass);
      b.box(0, 2.1, -1.6, 10.6, 1.4, 6.6, basalt);
      b.box(0, 3.5, -1.7, 8.8, 1.6, 5.6, brightTurf);
      b.box(0, 5.1, -1.8, 6.8, 1.5, 4.6, 0x475569);
      b.box(0, 6.6, -1.9, 4.9, 1.5, 3.6, grass);
      b.box(0, 8.1, -2.0, 3.3, 1.4, 2.6, basalt);
      // Iconic tabletop flat summit ("Slættaratindur" = Flat Peak) with cairn marker
      b.box(0, 9.5, -2.0, 2.8, 0.35, 2.2, 0x64748b);
      b.box(0, 9.85, -2.0, 0.55, 0.65, 0.55, 0xd6d3d1); // Summit cairn
      // Delicate Arctic mist cloud band brushing the upper ridge
      b.box(-2.8, 7.6, -0.4, 3.6, 0.45, 1.5, 0xf8fafc, { opacity: 0.52 });
      // Tiny dark-timber Funningur village & iconic hairpin mountain road hugging the shore!
      for (const [fx, fz] of [
        [-4.2, 1.4],
        [-2.8, 1.8],
        [3.6, 1.6],
      ]) {
        b.box(fx, 0.75, fz, 1.0, 0.75, 0.85, 0x18181b);
        b.box(fx, 1.5, fz, 1.1, 0.38, 0.95, 0x22c55e);
      }
      // Winding gray mountain road climbing the lower flank
      b.box(1.4, 2.15, 1.5, 3.6, 0.16, 0.45, 0x94a3b8);
      b.box(0.4, 3.55, 0.9, 3.2, 0.16, 0.45, 0x94a3b8);
      return true;
    }

    case 'fo11enniberg': {
      // Foaming northern Arctic-edge Atlantic Ocean
      b.box(0, 0, 0, 13.6, 0.55, 12.2, 0x0c4a6e);
      b.box(-2.6, 0.6, 3.2, 7.4, 0.32, 1.4, 0xf8fafc, { opacity: 0.88 }); // Atlantic breakers at cliff foot
      // EUROPE'S HIGHEST VERTICAL SEA PROMONTORY: 754 m CAPE ENNIBERG (left massif)!
      const darkCliff = 0x1e293b;
      const basalt = 0x334155;
      b.box(-3.2, 0.55, -1.2, 6.4, 3.6, 7.6, darkCliff);
      b.box(-3.4, 4.15, -1.4, 5.8, 3.4, 7.0, basalt);
      b.box(-3.6, 7.55, -1.6, 5.0, 2.8, 6.2, 0x475569);
      b.box(-3.6, 10.35, -1.6, 4.8, 0.85, 6.0, 0x15803d); // Sheer emerald summit ridge
      // Swirling northern sea mist near the 754 m crest
      b.box(-1.6, 9.4, 0.8, 3.8, 0.55, 1.8, 0xf1f5f9, { opacity: 0.55 });
      // Green Viðareiði saddle valley sloping down to the right
      b.box(2.8, 0.55, -0.6, 6.6, 1.8, 7.8, 0x16a34a);
      b.box(3.8, 2.35, -2.6, 4.8, 1.4, 3.8, 0x15803d);
      // CRISP WHITEWASHED 1892 VIÐAREIÐI VILLAGE CHURCH nestled in the emerald saddle!
      b.box(2.9, 2.35, 0.6, 3.2, 1.9, 1.9, 0xf8fafc);
      b.box(2.9, 4.25, 0.6, 3.45, 0.85, 2.15, 0x1e293b); // Dark slate pitched roof
      b.box(1.8, 5.1, 0.6, 0.85, 1.15, 0.85, 0xf8fafc); // White bell turret
      b.box(1.8, 6.25, 0.6, 0.95, 0.55, 0.95, 0x334155);
      // Warm church windows glowing against the Atlantic twilight
      for (const wx of [2.1, 2.9, 3.7]) {
        b.box(wx, 3.05, 1.58, 0.42, 0.65, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      return true;
    }

    case 'fo11akraberg': {
      // Wild foaming southern North Atlantic currents & Munkurin skerries
      b.box(0, 0, 0, 13.6, 0.55, 12.2, 0x0c4a6e);
      b.box(0, 0.52, 2.6, 12.6, 0.16, 6.4, 0x0284c7, { opacity: 0.72 });
      // Jagged offshore basalt sea skerries with crashing white foam
      b.box(4.2, 0.55, 3.8, 2.0, 1.6, 1.8, 0x1e293b);
      b.box(4.2, 0.65, 3.8, 3.0, 0.28, 2.7, 0xf8fafc, { opacity: 0.88 });
      // Steep wind-scoured southern basalt headland of Suðuroy
      b.box(-0.6, 0.55, -1.6, 10.6, 2.4, 7.6, 0x334155);
      b.box(-0.8, 2.95, -1.8, 9.2, 1.35, 6.6, 0x15803d);
      // ICONIC 1909 AKRABERG WHITE-AND-RED LIGHTHOUSE!
      b.box(0.8, 4.3, -1.2, 2.35, 0.9, 2.35, 0x94a3b8); // Concrete storm plinth
      b.box(0.8, 5.2, -1.2, 1.75, 4.8, 1.75, 0xffffff); // Crisp white cylindrical tower
      b.box(0.8, 10.0, -1.2, 2.05, 0.35, 2.05, 0xdc2626); // Red observation gallery deck
      b.box(0.8, 10.35, -1.2, 1.35, 1.15, 1.35, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 }); // Bright revolving sea beacon!
      b.box(0.8, 11.5, -1.2, 1.55, 0.85, 1.55, 0xdc2626); // Crimson cupola roof
      b.box(0.8, 12.35, -1.2, 0.22, 0.75, 0.22, 0xf8fafc);
      // White-and-crimson keeper cottages flanking the windswept headland
      b.box(-3.2, 4.3, -1.6, 3.2, 1.8, 2.4, 0xf8fafc);
      b.box(-3.2, 6.1, -1.6, 3.45, 0.85, 2.65, 0xb91c1c);
      b.box(-3.2, 4.9, -0.35, 0.7, 0.7, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(-2.4, 4.3, 1.0, 2.0, 1.35, 1.6, 0xf1f5f9);
      b.box(-2.4, 5.65, 1.0, 2.2, 0.65, 1.8, 0xb91c1c);
      return true;
    }

    // ==========================================
    // 🇧🇾 BELARUS (+8)
    // ==========================================
    case 'by11redchurch': {
      // Broad granite Independence Square in central Minsk
      b.box(0, 0, 0, 13.6, 0.55, 12.2, 0x94a3b8);
      b.box(0, 0.52, 3.6, 9.6, 0.16, 3.8, 0xcbd5e1);
      // RICH TERRACOTTA-RED BRICK CHURCH OF SAINTS SIMON & HELENA (RED CHURCH)!
      const redBrick = 0xb91c1c;
      const darkBrick = 0x991b1b;
      const tileRoof = 0x7c2d12;
      const trim = 0xfef3c7;
      // Main Neo-Romanesque brick nave & transepts
      b.box(0, 0.55, -0.6, 6.6, 4.2, 7.6, redBrick);
      b.box(0, 0.55, -0.8, 8.6, 3.8, 2.8, darkBrick);
      b.box(0, 4.75, -0.6, 6.0, 1.05, 7.2, tileRoof);
      b.box(0, 4.35, -0.8, 8.4, 0.85, 2.5, tileRoof);
      // Sculpted Neo-Romanesque arched portal & glowing rose window
      b.box(0, 0.55, 3.3, 4.8, 4.6, 0.55, redBrick);
      b.box(0, 0.8, 3.6, 1.55, 2.0, 0.2, 0x451a03);
      b.box(0, 3.55, 3.6, 1.35, 1.35, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.78 });
      // ICONIC 50 m TALL SQUARE RED-BRICK BELFRY TOWER (symbol of parental grief)
      b.box(0, 4.8, 1.8, 2.45, 4.8, 2.45, redBrick);
      b.box(0, 9.6, 1.8, 2.65, 0.35, 2.65, trim); // Romanesque cornice band
      b.box(0, 9.95, 1.8, 2.15, 1.75, 2.15, tileRoof);
      b.box(0, 11.7, 1.8, 1.25, 1.5, 1.25, 0x451a03);
      b.box(0, 13.2, 1.8, 0.22, 0.85, 0.22, 0xfacc15);
      // TWIN SMALLER MEMORIAL APSE TOWERS symbolizing Szymon & Helena!
      for (const tx of [-2.85, 2.85]) {
        b.box(tx, 0.55, -3.55, 1.75, 6.2, 1.75, darkBrick);
        b.box(tx, 6.75, -3.55, 1.9, 0.3, 1.9, trim);
        b.box(tx, 7.05, -3.55, 1.45, 1.65, 1.45, tileRoof);
        b.box(tx, 8.7, -3.55, 0.2, 0.65, 0.2, 0xfacc15);
      }
      // Flanking linden trees along Independence Square
      for (const lx of [-5.2, 5.2]) {
        b.box(lx, 0.55, 3.6, 0.34, 1.7, 0.34, 0x78350f);
        b.box(lx, 2.2, 3.6, 1.7, 1.5, 1.7, 0x15803d);
      }
      return true;
    }

    case 'by11gomelpalace': {
      // Blue Sozh River & wooded green Gomel palace bluff
      b.box(0, 0, 3.8, 13.6, 0.45, 4.6, 0x0284c7);
      b.box(0, 0, -1.4, 13.6, 0.9, 7.6, 0x15803d);
      b.box(0, 0.9, -1.4, 12.2, 0.4, 6.6, 0xd6d3d1); // Grand palace terrace
      // BUTTER-YELLOW & WHITE NEOCLASSICAL RUMYANTSEV-PASKEVICH PALACE!
      const yellow = 0xfde047;
      const deepYellow = 0xfacc15;
      const white = 0xffffff;
      const greenRoof = 0x0f766e;
      // Central Neoclassical grand corps de logis & side gallery wings
      b.box(-0.8, 1.3, -1.8, 7.6, 3.6, 4.0, yellow);
      b.box(-0.8, 4.9, -1.8, 7.9, 0.45, 4.2, greenRoof);
      // Iconic square Neoclassical sky-lit belvedere cupola crowning the palace!
      b.box(-0.8, 5.35, -1.8, 3.8, 1.5, 3.2, white);
      b.box(-0.8, 6.85, -1.8, 3.2, 1.15, 2.6, greenRoof);
      b.box(-0.8, 8.0, -1.8, 1.6, 0.65, 1.4, white);
      // GRAND SIX-COLUMN WHITE CORINTHIAN PORTICO & PEDIMENT
      b.box(-0.8, 1.3, 0.65, 5.2, 0.4, 1.35, 0xe2e8f0);
      for (let i = 0; i < 6; i++) {
        b.box(-2.8 + i * 0.8, 1.7, 1.0, 0.3, 3.0, 0.3, white);
      }
      b.box(-0.8, 4.7, 0.75, 5.4, 0.45, 1.25, white);
      b.box(-0.8, 5.15, 0.85, 4.0, 0.75, 0.55, white); // Classical triangular pediment
      // STATELY FOUR-STORY PASKEVICH CORNER WATCHTOWER (right wing)!
      b.box(4.4, 1.3, -1.6, 2.6, 6.4, 2.6, deepYellow);
      b.box(4.4, 7.7, -1.6, 2.85, 0.35, 2.85, white);
      b.box(4.4, 8.05, -1.6, 2.2, 0.9, 2.2, greenRoof);
      // Warm glowing palace windows across tower & facade
      for (const wy of [2.5, 4.4, 6.2]) {
        b.box(4.4, wy, -0.25, 0.8, 0.85, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Park oaks flanking the Sozh bluff
      for (const tx of [-5.4, 5.6]) {
        b.box(tx, 0.9, 1.4, 0.38, 1.8, 0.38, 0x78350f);
        b.box(tx, 2.6, 1.4, 1.8, 1.6, 1.8, 0x166534);
      }
      return true;
    }

    case 'by11kalozha': {
      // Blue Neman River & steep grassy Grodno bluff
      b.box(0, 0, 3.8, 13.6, 0.45, 4.6, 0x0284c7);
      b.box(0, 0, -1.2, 13.6, 1.3, 7.8, 0x15803d);
      b.box(0, 1.3, -1.6, 11.4, 0.7, 6.6, 0x16a34a);
      // 1180 CE KALOZHA CHURCH OF SAINTS BORIS & GLEB — unmistakably half plinth-brick, half dark pine!
      const plinthBrick = 0xb45309;
      const darkTimber = 0x451a03;
      const roof = 0x334155;
      // Surviving 12th-century warm-brick north & west walls + eastern triple apses
      b.box(-1.6, 2.0, -1.6, 4.6, 4.2, 4.8, plinthBrick);
      b.box(-4.2, 2.0, -1.6, 1.2, 3.6, 3.8, 0x9a3412); // Semicircular eastern apses
      // FAMOUS POLISHED GRANITE BOULDERS & EMERALD/AMBER GLAZED CERAMIC CROSSES set into the brick!
      for (const [gx, gy, col] of [
        [-2.8, 3.2, 0x10b981], // Emerald majolica cross
        [-1.4, 4.4, 0xfacc15], // Amber glazed cross
        [-2.6, 4.8, 0x94a3b8], // Polished granite stone
        [-0.6, 3.0, 0x10b981], // Emerald ceramic tile
      ]) {
        b.box(gx, gy, 0.85, 0.55, 0.55, 0.16, col, { emissive: col, emissiveIntensity: 0.4 });
      }
      // ICONIC RESTORED 1896 DARK-PINE TIMBER SOUTH WALL (right half after the Neman cliff slide!)
      b.box(2.0, 2.0, -1.6, 2.8, 4.2, 4.8, darkTimber);
      b.box(2.0, 3.6, 0.86, 0.85, 1.3, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Steep pitched roof & modest dark Orthodox lantern cupola with gold cross
      b.box(0.0, 6.2, -1.6, 7.6, 1.15, 5.2, roof);
      b.box(-0.6, 7.35, -1.6, 1.45, 1.1, 1.45, 0x475569);
      b.box(-0.6, 8.45, -1.6, 1.15, 0.75, 1.15, 0x1e293b);
      b.box(-0.6, 9.2, -1.6, 0.2, 0.8, 0.2, 0xfacc15);
      // Wooden Neman bluff retaining steps & birches
      for (const bx of [-5.2, 5.0]) {
        b.box(bx, 1.3, 1.8, 0.26, 2.2, 0.26, 0xf8fafc); // White Belarusian birch trunk
        b.box(bx, 3.3, 1.8, 1.6, 1.4, 1.6, 0x4ade80);
      }
      return true;
    }

    case 'by11kamenetstower': {
      // Green riverside meadow beside the Lesnaya stream
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x15803d);
      b.box(0, 0.52, 4.8, 12.8, 0.14, 2.2, 0x0284c7, { opacity: 0.78 }); // Lesnaya stream
      // Raised circular medieval earthen defensive mound
      b.box(0, 0.55, -0.6, 8.8, 0.9, 8.4, 0x16a34a);
      b.box(0, 1.45, -0.6, 6.4, 0.7, 6.0, 0x15803d);
      // ICONIC 1276 30 m CYLINDRICAL RED-BRICK TOWER OF KAMYANYETS (BELAYA VEZHA)!
      const brick = 0xb45309;
      const darkBrick = 0x9a3412;
      const trim = 0xfef3c7;
      // Thick circular Volhynian brick cylinder (modeled with layered overlapping cross-blocks for roundness)
      b.box(0, 2.15, -0.6, 3.9, 9.2, 3.1, brick);
      b.box(0, 2.15, -0.6, 3.1, 9.2, 3.9, brick);
      b.box(0, 2.15, -0.6, 3.55, 9.2, 3.55, darkBrick);
      // Decorative white-lime Gothic cornice ring just beneath the battlements
      b.box(0, 10.65, -0.6, 4.05, 0.35, 3.25, trim);
      b.box(0, 10.65, -0.6, 3.25, 0.35, 4.05, trim);
      // FAMOUS 14-MERLON CRENELLATED BRICK BATTLEMENT CROWN!
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        b.box(Math.cos(a) * 1.75, 11.35, -0.6 + Math.sin(a) * 1.75, 0.52, 0.85, 0.52, brick);
      }
      // Early Gothic pointed lancet windows & warm glowing museum tiers
      for (const wy of [4.2, 6.5, 8.8]) {
        b.box(0, wy, 1.38, 0.52, 1.15, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
        b.box(1.98, wy, -0.6, 0.16, 1.15, 0.52, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // Stone arched base doorway
      b.box(0, 2.25, 1.38, 1.05, 1.45, 0.18, 0x451a03);
      // Iconic Belarusian birches flanking the mound
      for (const [bx, bz] of [
        [-4.8, 1.8],
        [4.8, -2.6],
      ]) {
        b.box(bx, 0.55, bz, 0.28, 2.4, 0.28, 0xf8fafc);
        b.box(bx, 2.8, bz, 1.65, 1.5, 1.65, 0x22c55e);
      }
      return true;
    }

    case 'by11lidacastle': {
      // Calm reflective castle moat surrounding Lida's medieval quadrangle
      b.box(0, 0, 0, 13.6, 0.5, 12.2, 0x0369a1);
      b.box(0, 0.48, 0, 12.8, 0.14, 11.4, 0x0ea5e9, { opacity: 0.72 });
      // Grassy island plinth & cobblestone jousting courtyard inside the fortress
      b.box(0, 0.5, 0, 10.2, 0.65, 9.2, 0x15803d);
      b.box(0, 1.1, 0, 7.6, 0.16, 6.8, 0xd6d3d1);
      // 1323 GEDIMINAS QUADRANGULAR BOULDER-AND-RED-BRICK CURTAIN WALLS!
      const boulderBase = 0x78716c;
      const brick = 0xb91c1c;
      const galleryWood = 0x78350f;
      const tileRoof = 0x991b1b;
      // Four stout curtain walls (boulder lower tier + red brick upper tier + covered timber battle gallery)
      for (const [wx, wz, sx, sz] of [
        [0, -3.5, 8.6, 0.95],
        [0, 3.5, 8.6, 0.95],
        [-3.9, 0, 0.95, 7.6],
        [3.9, 0, 0.95, 7.6],
      ]) {
        b.box(wx, 1.15, wz, sx, 1.3, sz, boulderBase);
        b.box(wx, 2.45, wz, sx, 2.0, sz, brick);
        b.box(wx, 4.45, wz, sx + 0.25, 0.65, sz + 0.25, galleryWood); // Timber archer gallery
      }
      // Arched entrance gatehouse & wooden bridge over the moat
      b.box(0, 1.2, 3.6, 1.65, 2.1, 1.1, 0x1c1917);
      b.box(0, 0.75, 4.9, 1.9, 0.35, 2.2, 0x92400e);
      // TWIN DIAGONALLY OPPOSITE 25 m RED-BRICK CORNER KEEPS with steep crimson tiled roofs!
      for (const [kx, kz] of [
        [-3.95, 3.55],
        [3.95, -3.55],
      ]) {
        b.box(kx, 1.15, kz, 2.45, 2.0, 2.45, boulderBase);
        b.box(kx, 3.15, kz, 2.4, 4.4, 2.4, brick);
        b.box(kx, 7.55, kz, 2.7, 1.6, 2.7, tileRoof);
        b.box(kx, 9.15, kz, 1.6, 1.25, 1.6, 0x7f1d1d);
        b.box(kx, 5.2, kz + 1.24, 0.55, 0.9, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      return true;
    }

    case 'by11kosavapalace': {
      // Estate lake & manicured green parkland of Kosava
      b.box(0, 0, 3.8, 13.6, 0.45, 4.4, 0x0284c7);
      b.box(0, 0, -1.4, 13.6, 0.85, 7.6, 0x15803d);
      // Sweeping terraced white stone garden stairway descending toward the lake
      b.box(0, 0.85, 0.4, 11.4, 0.65, 4.2, 0x16a34a);
      b.box(0, 0.85, 1.8, 3.4, 0.7, 1.8, 0xe2e8f0);
      // SNOW-WHITE NEO-GOTHIC PUSLOVSKY FAIRY-TALE PALACE with TWELVE CALENDAR TOWERS!
      const white = 0xf8fafc;
      const shade = 0xe2e8f0;
      const darkArch = 0x1e293b;
      // Central grand palace block + two symmetrical side wings
      b.box(0, 1.5, -2.0, 5.2, 4.4, 3.2, white);
      b.box(-4.2, 1.5, -1.6, 3.2, 3.3, 2.6, shade);
      b.box(4.2, 1.5, -1.6, 3.2, 3.3, 2.6, shade);
      // Neo-Gothic pointed lancet arched windows glowing warmly across the palace
      for (const wx of [-4.2, -1.5, 0.0, 1.5, 4.2]) {
        b.box(wx, 2.6, -0.35, 0.68, 1.45, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.62 });
      }
      b.box(0, 1.7, -0.35, 1.35, 1.8, 0.18, darkArch); // Grand central pointed portal
      // ICONIC TWELVE WHITE OCTAGONAL CRENELLATED CALENDAR TOWERS!
      // Four tallest central towers (May–August harvest months)
      for (const [tx, tz] of [
        [-2.4, -0.5],
        [2.4, -0.5],
        [-2.4, -3.5],
        [2.4, -3.5],
      ]) {
        b.box(tx, 1.5, tz, 1.25, 6.8, 1.25, white);
        b.box(tx, 8.3, tz, 1.45, 0.45, 1.45, 0xcbd5e1); // Crenellated fairytale crown
      }
      // Eight flanking side-wing calendar towers (four on each wing)
      for (const [tx, tz] of [
        [-5.6, -0.4],
        [-5.6, -2.8],
        [-3.0, -2.8],
        [-4.2, -0.4],
        [5.6, -0.4],
        [5.6, -2.8],
        [3.0, -2.8],
        [4.2, -0.4],
      ]) {
        b.box(tx, 1.5, tz, 0.95, 5.1, 0.95, white);
        b.box(tx, 6.6, tz, 1.12, 0.38, 1.12, 0xcbd5e1);
      }
      return true;
    }

    case 'by11vitebskcathedral': {
      // Confluence of the Western Dvina & Vitba rivers + steep green Uspenskaya Hill
      b.box(0, 0, 3.8, 13.6, 0.45, 4.4, 0x0369a1);
      b.box(0, 0, -1.4, 13.6, 1.35, 7.6, 0x15803d);
      b.box(0, 1.35, -1.6, 10.6, 1.15, 6.4, 0x16a34a);
      // Monumental white stone staircase climbing Uspenskaya Hill
      for (let s = 0; s < 4; s++) {
        b.box(0, 0.55 + s * 0.5, 2.8 - s * 0.55, 2.8, 0.5, 0.65, 0xe2e8f0);
      }
      // SNOW-WHITE VILNA BAROQUE HOLY ASSUMPTION CATHEDRAL OF VITEBSK!
      const white = 0xffffff;
      const ivory = 0xf1f5f9;
      const emerald = 0x059669;
      const gold = 0xfacc15;
      // Grand cruciform Baroque nave & sculpted front pediment
      b.box(0, 2.5, -1.8, 6.6, 4.2, 5.4, white);
      b.box(0, 6.7, -1.8, 5.8, 0.65, 5.0, emerald);
      b.box(0, 6.7, 0.75, 3.6, 1.45, 0.45, ivory); // Ornate curved Vilna Baroque pediment
      b.box(0, 2.8, 0.95, 1.35, 2.0, 0.2, 0x451a03); // Cathedral doors
      // Grand central emerald-and-gold crossing dome!
      b.box(0, 7.35, -2.4, 2.6, 1.8, 2.6, white);
      b.box(0, 9.15, -2.4, 2.2, 1.3, 2.2, emerald);
      b.box(0, 10.45, -2.4, 1.15, 0.9, 1.15, gold, { emissive: 0xeab308, emissiveIntensity: 0.65 });
      b.box(0, 11.35, -2.4, 0.2, 0.8, 0.2, gold);
      // TWIN SOARING 58 m TIERED WHITE VILNA BAROQUE BELFRIES!
      for (const tx of [-2.85, 2.85]) {
        b.box(tx, 2.5, 0.35, 1.85, 5.0, 1.85, white);
        b.box(tx, 7.5, 0.35, 1.5, 2.0, 1.5, ivory);
        b.box(tx, 9.5, 0.35, 1.1, 1.45, 1.1, emerald);
        b.box(tx, 10.95, 0.35, 0.55, 0.75, 0.55, gold, { emissive: 0xeab308, emissiveIntensity: 0.65 });
        b.box(tx, 11.7, 0.35, 0.18, 0.7, 0.18, gold);
        b.box(tx, 5.2, 1.3, 0.55, 1.0, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      return true;
    }

    case 'by11mogilevhall': {
      // Cobblestone Glory Square overlooking the broad Dnieper River valley
      b.box(0, 0, 3.8, 13.6, 0.45, 4.2, 0x0284c7);
      b.box(0, 0, -1.2, 13.6, 0.65, 7.8, 0xcbd5e1);
      b.box(0, 0.62, 1.4, 9.8, 0.16, 2.4, 0xe2e8f0);
      // WARM PASTEL-IVORY & SAGE-GREEN BAROQUE MOGILEV TOWN HALL (RATUSHA)!
      const ivory = 0xfef9c3;
      const white = 0xffffff;
      const sage = 0x059669;
      const gold = 0xfacc15;
      // Two-story Baroque civic hall base with sloped sage-green roof
      b.box(0, 0.65, -1.6, 8.8, 3.2, 4.4, ivory);
      b.box(0, 3.85, -1.6, 9.2, 0.95, 4.7, sage);
      // Warm glowing civic hall windows & grand portal
      b.box(0, 0.9, 0.65, 1.35, 1.8, 0.2, 0x78350f);
      for (const wx of [-3.2, -1.8, 1.8, 3.2]) {
        b.box(wx, 1.9, 0.65, 0.65, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // ICONIC 46 m OCTAGONAL TIERED BAROQUE CLOCK TOWER!
      b.box(0, 3.85, -0.4, 3.2, 2.8, 3.2, ivory);
      b.box(0, 6.65, -0.4, 2.6, 2.6, 2.6, white);
      // Famous Mogislav Trumpeter Panoramic Balcony + tiny gleaming bronze Mogislav figurine!
      b.box(0, 8.95, -0.4, 3.45, 0.35, 3.45, 0x334155); // Wrought-iron viewing balcony
      b.box(0, 9.3, 1.05, 0.36, 0.72, 0.36, 0xd97706, { emissive: 0xf59e0b, emissiveIntensity: 0.55 }); // Mechanical trumpeter Mogislav!
      // Glowing golden civic clock faces on the octagonal tier
      b.box(0, 7.6, 0.94, 1.15, 1.15, 0.16, gold, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      b.box(0, 7.6, 1.02, 0.16, 0.45, 0.12, 0x1e293b);
      // Upper lantern, Baroque sage-copper cupola & tall gilded weathervane spire!
      b.box(0, 9.25, -0.4, 1.85, 1.75, 1.85, ivory);
      b.box(0, 11.0, -0.4, 1.95, 1.2, 1.95, sage);
      b.box(0, 12.2, -0.4, 0.95, 0.9, 0.95, 0x10b981);
      b.box(0, 13.1, -0.4, 0.22, 1.5, 0.22, gold, { emissive: 0xeab308, emissiveIntensity: 0.75 });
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
