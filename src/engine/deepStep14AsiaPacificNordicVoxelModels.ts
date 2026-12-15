import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 14 Batch 4 — North Korea (+8), Cook Islands (+8), New Caledonia (+8), Åland Islands (+8) = 32 models
export function buildDeepStep14AsiaPacificNordicVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇰🇵 NORTH KOREA (+8)
    // ==========================================
    case 'kp14maydaystadium': {
      // Taedong River encircling lush emerald Rungna Island
      b.box(0, 0, 0, 11.0, 0.42, 9.6, 0x0369a1);
      b.box(0, 0.4, 0, 10.4, 0.12, 9.0, 0x0ea5e9, { opacity: 0.72 });
      b.box(0, 0.42, 0, 9.2, 0.45, 7.6, 0x15803d); // Rungna Island green lawn
      b.box(0, 0.87, 0, 8.2, 0.28, 6.4, 0xd6d3d1); // Stadium stone concourse plinth
      // Oval terraced concrete seating bowl & terracotta athletics track
      b.box(0, 1.15, 0, 7.2, 0.95, 5.4, 0xe2e8f0);
      b.box(0, 1.15, 0, 5.8, 1.02, 4.1, 0xc2410c); // Crimson running track oval
      b.box(0, 1.15, 0, 4.4, 1.08, 2.7, 0x16a34a); // Lush emerald football pitch
      // Crisp white midfield line, penalty boxes & twin goals
      b.box(0, 2.24, 0, 0.14, 0.06, 2.6, 0xf8fafc);
      b.box(-2.05, 2.24, 0, 0.16, 0.35, 0.95, 0xf8fafc);
      b.box(2.05, 2.24, 0, 0.16, 0.35, 0.95, 0xf8fafc);
      // Inner blue/white tiered seating stands around all 4 sides
      b.box(0, 2.1, -2.25, 6.6, 0.8, 0.85, 0x94a3b8);
      b.box(0, 2.1, 2.25, 6.6, 0.8, 0.85, 0x94a3b8);
      b.box(-3.15, 2.1, 0, 0.85, 0.8, 4.2, 0x94a3b8);
      b.box(3.15, 2.1, 0, 0.85, 0.8, 4.2, 0x94a3b8);
      // Iconic 16-arch scalloped white parachute / magnolia-petal canopy ring!
      const petals = 16;
      for (let i = 0; i < petals; i++) {
        const ang = (i / petals) * Math.PI * 2;
        const rx = Math.cos(ang) * 3.75;
        const rz = Math.sin(ang) * 2.85;
        const ix = Math.cos(ang) * 2.95;
        const iz = Math.sin(ang) * 2.18;
        // Outer white arch rib column
        b.box(rx, 1.15, rz, 0.42, 2.35, 0.42, 0xf1f5f9);
        // Billowing white scalloped magnolia roof petal crest
        b.box((rx + ix) * 0.5, 3.4, (rz + iz) * 0.5, 1.05, 0.65, 0.85, 0xffffff);
        b.box(ix, 3.85, iz, 0.68, 0.38, 0.62, 0xe2e8f0);
        // Subtle glowing stadium floodlight rim under each petal
        if (i % 2 === 0) {
          b.box(ix * 0.95, 3.62, iz * 0.95, 0.24, 0.18, 0.24, 0xfef08a, {
            emissive: 0xfbbf24,
            emissiveIntensity: 0.85,
          });
        }
      }
      return true;
    }

    case 'kp14grandstudyhouse': {
      // Broad stepped granite plaza facing Kim Il Sung Square
      b.box(0, 0, 0.4, 10.8, 0.42, 8.8, 0x94a3b8);
      b.box(0, 0.42, 0.2, 9.6, 0.35, 7.2, 0xe2e8f0);
      b.box(0, 0.77, 2.8, 4.6, 0.28, 1.6, 0xcbd5e1); // Grand ceremonial steps
      const marble = 0xf8fafc;
      const trim = 0xd6d3d1;
      const jadeRoof = 0x0f766e;
      const jadeLight = 0x14b8a6;
      // Lower wide colonnaded granite base building & symmetrical side wings
      b.box(0, 0.77, -0.4, 8.4, 2.1, 4.2, marble);
      b.box(-3.55, 0.77, 0.8, 2.1, 1.9, 2.4, marble);
      b.box(3.55, 0.77, 0.8, 2.1, 1.9, 2.4, marble);
      // Classical vertical colonnade pillars & warm illuminated library windows
      for (const px of [-2.4, -1.6, -0.8, 0.0, 0.8, 1.6, 2.4]) {
        b.box(px, 0.77, 1.72, 0.28, 2.1, 0.28, trim);
      }
      for (const wx of [-2.0, -1.2, -0.4, 0.4, 1.2, 2.0]) {
        b.box(wx, 1.35, 1.62, 0.44, 0.95, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // First tier sweeping jade-green traditional Korean giwa roofs over wings
      for (const sx of [-3.55, 3.55]) {
        b.box(sx, 2.67, 0.8, 2.65, 0.32, 2.95, jadeRoof);
        b.box(sx, 2.99, 0.8, 2.05, 0.34, 2.25, jadeLight);
        b.box(sx, 3.33, 0.8, 1.1, 0.22, 1.4, jadeRoof);
      }
      // Central mid-tier hall with curved green roof
      b.box(0, 2.87, -0.5, 6.2, 1.65, 3.4, marble);
      b.box(0, 4.52, -0.5, 7.0, 0.36, 4.0, jadeRoof);
      b.box(0, 4.88, -0.5, 5.8, 0.36, 3.1, jadeLight);
      for (const wx of [-2.1, -1.05, 0.0, 1.05, 2.1]) {
        b.box(wx, 3.35, 1.22, 0.55, 0.82, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // Uppermost grand central pavilion & crowning upturned jade-green hip-and-gable roof
      b.box(0, 5.24, -0.65, 4.2, 1.45, 2.4, marble);
      b.box(0, 6.69, -0.65, 5.1, 0.36, 3.05, jadeRoof);
      b.box(0, 7.05, -0.65, 3.9, 0.36, 2.2, jadeLight);
      b.box(0, 7.41, -0.65, 2.6, 0.32, 1.35, jadeRoof);
      b.box(0, 7.73, -0.65, 2.9, 0.22, 0.34, 0xd97706); // Golden roof ridge crest
      // Upturned eaves tips
      b.box(-2.6, 6.9, -0.65, 0.35, 0.28, 3.1, jadeLight);
      b.box(2.6, 6.9, -0.65, 0.35, 0.28, 3.1, jadeLight);
      return true;
    }

    case 'kp14taedonggate': {
      // Taedong River edge & grassy fortress embankment
      b.box(0, 0, 2.6, 10.8, 0.38, 3.6, 0x0284c7);
      b.box(0, 0.35, 2.7, 10.2, 0.12, 3.0, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -1.2, 10.8, 0.65, 5.8, 0x15803d);
      b.box(-1.2, 0.65, -0.6, 6.4, 0.28, 4.2, 0xcbd5e1); // Granite approach paving
      // Massive 1635 dressed-granite fortress gate base split by vaulted central archway
      const granite = 0xa8a29e;
      const darkStone = 0x78716c;
      b.box(-3.0, 0.93, -0.6, 1.95, 2.5, 2.9, granite);
      b.box(0.6, 0.93, -0.6, 1.95, 2.5, 2.9, granite);
      b.box(-1.2, 2.65, -0.6, 5.6, 0.95, 2.95, granite); // Vaulted arch lintel
      b.box(-1.2, 3.6, -0.6, 5.85, 0.35, 3.15, darkStone); // Granite rampart parapet
      // Flanking fortress wall wings
      b.box(-4.45, 0.93, -0.9, 1.15, 2.1, 1.4, darkStone);
      // Crimson-and-jade two-story curved Joseon timber gatehouse pavilion!
      const crimson = 0xb91c1c;
      const jade = 0x0f766e;
      const tile = 0x334155;
      // Lower wooden story with dancheong columns
      b.box(-1.2, 3.95, -0.6, 4.3, 1.25, 2.2, 0xf5f5f4);
      for (const cx of [-3.1, -2.15, -1.2, -0.25, 0.7]) {
        b.box(cx, 3.95, 0.55, 0.24, 1.25, 0.24, crimson);
        b.box(cx, 3.95, -1.75, 0.24, 1.25, 0.24, crimson);
      }
      b.box(-1.2, 5.15, -0.6, 4.7, 0.25, 2.55, jade); // Dancheong painted eaves bracket
      // First sweeping slate-tile roof tier
      b.box(-1.2, 5.4, -0.6, 5.5, 0.35, 3.25, tile);
      b.box(-1.2, 5.75, -0.6, 4.5, 0.3, 2.5, 0x475569);
      // Upper second wooden story & crowning upturned hip-and-gable roof
      b.box(-1.2, 6.05, -0.6, 3.15, 1.05, 1.65, crimson);
      b.box(-1.2, 6.25, 0.25, 1.05, 0.52, 0.14, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.45 }); // Name plaque
      b.box(-1.2, 7.1, -0.6, 4.35, 0.36, 2.65, tile);
      b.box(-1.2, 7.46, -0.6, 3.3, 0.34, 1.9, 0x475569);
      b.box(-1.2, 7.8, -0.6, 2.2, 0.28, 0.45, 0xf8fafc); // Crisp white ridge cap
      // Separate Pyongyang Bronze Bell Pavilion at right!
      b.box(3.45, 0.65, 0.1, 2.35, 0.55, 2.35, granite);
      for (const [bx, bz] of [[2.65, -0.65], [4.25, -0.65], [2.65, 0.85], [4.25, 0.85]]) {
        b.box(bx, 1.2, bz, 0.22, 1.9, 0.22, crimson);
      }
      // Iconic hanging 13.5-ton bronze Pyongyang Bell inside!
      b.box(3.45, 1.55, 0.1, 0.92, 1.15, 0.92, 0x92400e, { emissive: 0x78350f, emissiveIntensity: 0.25 });
      b.box(3.45, 3.1, 0.1, 2.8, 0.35, 2.8, tile);
      b.box(3.45, 3.45, 0.1, 1.95, 0.38, 1.95, 0x475569);
      b.box(3.45, 3.83, 0.1, 0.85, 0.35, 0.85, jade);
      // Riverfront weeping willow at far left
      b.box(-4.65, 0.65, 1.2, 0.28, 1.6, 0.28, 0x78350f);
      b.box(-4.65, 2.0, 1.2, 1.55, 1.35, 1.55, 0x22c55e);
      return true;
    }

    case 'kp14westseabarrage': {
      // Deep Yellow Sea (front) vs calmer freshwater Taedong River estuary (back)
      b.box(0, 0, 2.3, 11.4, 0.72, 4.8, 0x1d4ed8);
      b.box(0, 0.7, 2.4, 11.0, 0.14, 4.2, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -2.3, 11.4, 0.72, 4.8, 0x0f766e);
      b.box(0, 0.7, -2.3, 11.0, 0.12, 4.2, 0x14b8a6, { opacity: 0.7 });
      // Western Nampo coastal granite headland abutment anchoring the 8 km dam
      b.box(-5.15, 0.72, -0.35, 1.35, 1.85, 4.2, 0x78716c);
      b.box(-5.2, 2.57, -0.45, 1.15, 0.45, 3.4, 0x15803d);
      // Monumental 8 km concrete barrage causeway & highway-rail deck spanning across
      const conc = 0xe2e8f0;
      const darkConc = 0x94a3b8;
      b.box(-1.4, 0.72, 0, 7.6, 1.35, 1.95, darkConc);
      b.box(-1.4, 2.07, 0, 7.6, 0.28, 2.2, conc); // Highway causeway deck
      b.box(-1.4, 2.35, 0, 7.6, 0.08, 1.15, 0x475569); // Asphalt road strip
      // Five towering concrete sluice-gate piers with teal steel floodgates & foamy spillways!
      for (const sx of [-4.4, -3.2, -2.0, -0.8, 0.4]) {
        b.box(sx, 0.72, 0.1, 0.58, 2.85, 2.4, conc);
        b.box(sx, 3.57, 0.1, 0.68, 0.35, 2.15, darkConc);
      }
      for (const gx of [-3.8, -2.6, -1.4, -0.2]) {
        b.box(gx, 1.15, 0.68, 0.85, 1.1, 0.22, 0x0284c7); // Steel radial floodgate
        b.box(gx, 0.76, 1.5, 0.78, 0.18, 1.3, 0xe0f2fe, { opacity: 0.85 }); // White spillway foam
      }
      // Deep-water ship lock chamber on the right with ocean freighter gliding through!
      b.box(2.55, 0.72, 0, 0.85, 1.65, 6.4, conc); // West lock wall
      b.box(4.95, 0.72, 0, 0.85, 1.65, 6.4, conc); // East lock wall
      b.box(3.75, 2.55, -2.3, 2.8, 0.32, 0.45, 0x0284c7); // Lock lifting gantry beam
      b.box(3.75, 0.82, 0.3, 1.25, 0.7, 3.6, 0x991b1b); // Cargo freighter hull
      b.box(3.75, 1.52, 0.15, 1.05, 0.45, 2.2, 0x0369a1); // Deck containers
      b.box(3.75, 1.52, -1.0, 0.95, 0.95, 0.75, 0xf8fafc); // White bridge superstructure
      b.box(3.75, 2.47, -1.0, 0.3, 0.45, 0.3, 0xdc2626); // Funnel
      // Iconic gleaming white tiered Pido Island sea beacon & observatory tower!
      b.box(1.55, 0.72, -0.3, 2.35, 1.75, 2.8, 0x78716c); // Rocky Pido islet base
      b.box(1.55, 2.47, -0.3, 1.55, 2.85, 1.55, 0xf8fafc);
      b.box(1.55, 5.32, -0.3, 1.95, 0.55, 1.95, 0xe2e8f0); // Panoramic observation gallery
      b.box(1.55, 5.42, -0.3, 2.0, 0.3, 2.0, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.4 });
      b.box(1.55, 5.87, -0.3, 0.9, 1.25, 0.9, 0xf8fafc);
      b.box(1.55, 7.12, -0.3, 0.55, 0.55, 0.55, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.0 });
      b.box(1.55, 7.67, -0.3, 0.18, 0.95, 0.18, 0xdc2626); // Red beacon spire
      return true;
    }

    case 'kp14kingkongmin': {
      // Pine-draped Kaesong hill amphitheater & three stepped granite ceremonial terraces
      b.box(0, 0, 0, 10.6, 0.48, 9.6, 0x15803d);
      b.box(0, 0.48, -1.2, 9.8, 0.9, 6.8, 0x166534); // Middle sanctuary terrace
      b.box(0, 1.38, -2.1, 8.8, 1.05, 4.8, 0x15803d); // Upper royal tomb terrace
      // Granite retaining walls & central ceremonial staircase
      const granite = 0xd6d3d1;
      const darkGranite = 0xa8a29e;
      b.box(0, 0.48, 2.2, 9.8, 0.9, 0.35, granite);
      b.box(0, 1.38, 0.3, 8.8, 1.05, 0.35, granite);
      b.box(0, 0.5, 1.6, 1.6, 1.05, 2.2, darkGranite);
      b.box(0, 1.4, -0.1, 1.6, 1.05, 1.6, darkGranite);
      // Twin hemispherical Koryo royal burial mounds (King Kongmin & Queen Noguk)!
      for (const mx of [-2.05, 2.05]) {
        // Twelve-sided carved granite base plinth & balustrade
        b.box(mx, 2.43, -2.15, 3.0, 0.45, 3.0, granite);
        // Sculpted stepped emerald grass burial dome
        b.box(mx, 2.88, -2.15, 2.55, 0.65, 2.55, 0x22c55e);
        b.box(mx, 3.53, -2.15, 1.95, 0.58, 1.95, 0x16a34a);
        b.box(mx, 4.11, -2.15, 1.18, 0.42, 1.18, 0x22c55e);
        // Stone offering altar table in front of each tomb
        b.box(mx, 2.43, -0.25, 1.1, 0.48, 0.62, granite);
        // Carved granite guardian tigers & sheep flanking each mound
        b.box(mx - 1.55, 2.43, -1.1, 0.38, 0.65, 0.58, darkGranite);
        b.box(mx + 1.55, 2.43, -1.1, 0.38, 0.65, 0.58, darkGranite);
      }
      // Tall hexagonal carved granite spirit lantern centered between the twin tombs
      b.box(0, 2.43, -0.45, 0.48, 1.35, 0.48, granite);
      b.box(0, 3.55, -0.45, 0.38, 0.35, 0.38, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0, 3.9, -0.45, 0.68, 0.25, 0.68, darkGranite);
      // Symmetrical pairs of tall carved Koryo civil officials & military generals on the middle terrace!
      for (const gx of [-3.1, -1.8, 1.8, 3.1]) {
        b.box(gx, 1.38, 1.35, 0.48, 1.55, 0.48, granite);
        b.box(gx, 2.93, 1.35, 0.36, 0.35, 0.36, darkGranite); // Scholar hat / helmet
      }
      // Ancient gnarled Korean red pines framing the royal hill backdrop
      for (const [tx, tz] of [[-4.3, -3.5], [0.0, -4.0], [4.3, -3.5], [-4.5, 3.3], [4.5, 3.3]]) {
        b.box(tx, 1.6, tz, 0.32, 1.9, 0.32, 0x9a3412);
        b.box(tx, 3.3, tz, 1.75, 1.1, 1.75, 0x14532d);
      }
      return true;
    }

    case 'kp14mountchilbo': {
      // Deep cobalt East Sea surf & foamy turquoise coves around Sea Chilbo
      b.box(0, 0, 0, 11.2, 0.55, 9.6, 0x1e3a8a);
      b.box(0, 0.52, 0.6, 10.6, 0.14, 8.4, 0x0284c7, { opacity: 0.78 });
      const ochre = 0xc2410c;
      const rust = 0x9a3412;
      const tan = 0xd97706;
      const slate = 0x57534e;
      // Dramatic layered volcanic rhyolite coastal headland on left-back
      b.box(-2.9, 0.55, -1.6, 4.4, 2.4, 4.6, slate);
      b.box(-3.1, 2.95, -1.8, 3.5, 2.2, 3.6, rust);
      b.box(-3.3, 5.15, -2.0, 2.3, 1.9, 2.5, ochre);
      b.box(-3.2, 7.05, -2.0, 1.35, 1.3, 1.45, tan);
      // Iconic Sea Chilbo "Moon Gate" natural curved volcanic sea arch spanning cobalt water!
      b.box(-0.75, 0.55, 1.5, 1.35, 3.2, 1.6, rust); // Left arch pier
      b.box(2.35, 0.55, 1.5, 1.35, 3.1, 1.6, rust); // Right arch pier
      b.box(0.8, 3.45, 1.5, 4.5, 1.05, 1.55, ochre); // Spanning natural rock arch bridge!
      b.box(0.8, 4.5, 1.5, 3.1, 0.58, 1.25, tan);
      // White foaming breakers surging cleanly underneath the natural sea arch!
      b.box(0.8, 0.56, 1.5, 1.9, 0.18, 2.8, 0xe0f2fe, { opacity: 0.88 });
      // Freestanding jagged volcanic spire ("Piano Rock") at right-back
      b.box(3.55, 0.55, -1.7, 1.95, 2.8, 2.1, slate);
      b.box(3.55, 3.35, -1.7, 1.45, 2.4, 1.5, ochre);
      b.box(3.75, 5.75, -1.7, 0.85, 1.65, 0.9, tan);
      b.box(2.75, 3.35, -1.5, 0.65, 1.95, 0.75, rust);
      // Wind-sculpted red-barked Korean pines clinging dramatically to cliff ledges & arch top
      for (const [px, py, pz] of [[-2.9, 7.6, -1.9], [0.8, 5.05, 1.5], [3.55, 7.2, -1.7], [-1.7, 4.8, -0.4]]) {
        b.box(px, py, pz, 0.22, 0.95, 0.22, 0x7c2d12);
        b.box(px + 0.18, py + 0.85, pz, 1.25, 0.68, 1.05, 0x15803d);
      }
      return true;
    }

    case 'kp14ullimfalls': {
      // Emerald mountain canyon floor & crystal plunge basin
      b.box(0, 0, 0, 10.6, 0.52, 9.4, 0x14532d);
      b.box(-0.6, 0.52, 1.6, 6.2, 0.28, 4.4, 0x0d9488);
      b.box(-0.6, 0.78, 1.6, 5.4, 0.14, 3.6, 0x2dd4bf, { opacity: 0.84 });
      // Steep dark granite amphitheater gorge walls rising high in the rear
      const cliff = 0x44403c;
      const cliffMid = 0x57534e;
      const moss = 0x166534;
      b.box(-2.9, 0.52, -2.0, 4.2, 6.8, 4.2, cliff);
      b.box(2.1, 0.52, -2.2, 4.6, 6.2, 4.0, cliffMid);
      b.box(-0.4, 0.52, -2.8, 3.4, 7.4, 2.8, cliff);
      // Terraced cliff ledges & vivid crimson/gold Korean autumn maple groves!
      b.box(-3.2, 7.32, -2.1, 3.4, 0.75, 3.2, moss);
      b.box(2.2, 6.72, -2.2, 3.6, 0.75, 3.0, moss);
      for (const [mx, my, mz, col] of [
        [-3.5, 7.9, -1.6, 0xdc2626],
        [-2.2, 7.5, -2.8, 0xf97316],
        [2.4, 7.3, -1.8, 0xdc2626],
        [3.6, 6.9, -2.5, 0xeab308],
        [-3.8, 3.2, 0.4, 0xef4444],
        [-4.2, 1.2, 2.4, 0xf59e0b],
      ]) {
        b.box(mx, my, mz, 1.45, 1.15, 1.35, col);
      }
      // Thundering 75 m twin-tier foaming white-and-cyan Ullim "Echo" Waterfall!
      b.box(-0.55, 4.2, -1.35, 1.75, 3.5, 0.42, 0xbae6fd, { opacity: 0.9 });
      b.box(-0.55, 4.3, -1.18, 1.15, 3.3, 0.25, 0xffffff);
      // Mid-cliff granite boulder shelf splitting the cascade
      b.box(-0.55, 3.85, -1.05, 2.2, 0.55, 0.95, cliffMid);
      // Lower roaring water curtain plunging straight into white foam spray ring
      b.box(-0.55, 0.85, -0.72, 2.05, 3.1, 0.45, 0x7dd3fc, { opacity: 0.9 });
      b.box(-0.55, 0.95, -0.52, 1.35, 2.95, 0.25, 0xf8fafc);
      b.box(-0.55, 0.82, 0.15, 2.65, 0.24, 1.25, 0xf0f9ff, { opacity: 0.92 });
      // Traditional octagonal Korean curved-roof cliffside viewing pavilion perched at right!
      b.box(3.35, 0.52, 1.85, 2.5, 1.95, 2.5, cliffMid); // Stone viewing outcrop
      for (const [px, pz] of [[2.55, 1.05], [4.15, 1.05], [2.55, 2.65], [4.15, 2.65]]) {
        b.box(px, 2.47, pz, 0.2, 1.55, 0.2, 0xb91c1c);
      }
      b.box(3.35, 2.47, 1.85, 2.1, 0.22, 2.1, 0x92400e); // Timber deck
      b.box(3.35, 4.02, 1.85, 2.85, 0.34, 2.85, 0x0f766e); // Jade curved eaves
      b.box(3.35, 4.36, 1.85, 1.95, 0.38, 1.95, 0x334155);
      b.box(3.35, 4.74, 1.85, 0.85, 0.36, 0.85, 0x475569);
      return true;
    }

    case 'kp14wonsanjangdok': {
      // Deep East Sea Yonghung Bay waters
      b.box(0, 0, 0, 11.4, 0.72, 9.4, 0x0369a1);
      b.box(0, 0.7, 0, 10.8, 0.14, 8.8, 0x0ea5e9, { opacity: 0.72 });
      // Sweeping golden Songdowon Pine Beach shore & terraced pine hill on the left
      b.box(-4.1, 0.72, 0, 3.2, 0.72, 8.6, 0xfde68a);
      b.box(-4.75, 1.44, 0, 2.1, 0.95, 8.4, 0x15803d); // Pine Tree Garden park embankment
      // Traditional waterfront pavilion welcoming walkers onto the causeway
      b.box(-3.6, 1.44, -2.15, 1.65, 1.1, 1.65, 0xf8fafc);
      b.box(-3.6, 2.54, -2.15, 2.05, 0.38, 2.05, 0x0f766e);
      b.box(-3.6, 2.92, -2.15, 1.2, 0.35, 1.2, 0x14b8a6);
      // Gnarled coastal Songdowon black pines along the beach
      for (const tz of [-3.4, -0.8, 1.4, 3.2]) {
        b.box(-4.8, 2.39, tz, 0.28, 1.55, 0.28, 0x78350f);
        b.box(-4.6, 3.65, tz, 1.55, 0.98, 1.55, 0x166534);
      }
      // Long crisp white-railed stone sea causeway stretching to Jangdok Islet!
      b.box(-0.55, 1.35, 0, 5.8, 0.38, 1.35, 0xe2e8f0);
      b.box(-0.55, 1.73, -0.58, 5.8, 0.3, 0.12, 0xf8fafc); // North railing
      b.box(-0.55, 1.73, 0.58, 5.8, 0.3, 0.12, 0xf8fafc); // South railing
      for (const px of [-2.4, -1.2, 0.0, 1.2]) {
        b.box(px, 0.72, 0, 0.45, 0.68, 1.45, 0x94a3b8); // Causeway piers
        b.box(px, 2.03, -0.58, 0.14, 0.65, 0.14, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.65 }); // Pier lamps
      }
      // Rocky Jangdok Islet & outer breakwater rocks at right end of the bay causeway
      b.box(3.35, 0.72, -0.1, 3.8, 1.45, 4.2, 0x78716c);
      b.box(3.45, 2.17, -0.1, 2.85, 0.85, 3.1, 0x57534e);
      b.box(3.45, 3.02, -0.1, 2.25, 0.38, 2.35, 0x16a34a);
      b.box(3.35, 0.76, -0.1, 4.4, 0.16, 4.8, 0xe0f2fe, { opacity: 0.82 }); // Breaking islet surf
      // Crisp cylindrical white Jangdok Islet maritime lighthouse with crimson cupola!
      b.box(3.45, 3.4, -0.1, 1.45, 1.7, 1.45, 0xf8fafc);
      b.box(3.45, 5.1, -0.1, 1.2, 1.75, 1.2, 0xf1f5f9);
      b.box(3.45, 6.85, -0.1, 1.55, 0.25, 1.55, 0xdc2626); // Red gallery ring
      b.box(3.45, 7.1, -0.1, 0.85, 0.78, 0.85, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.05 }); // Glowing beacon
      b.box(3.45, 7.88, -0.1, 1.05, 0.48, 1.05, 0xdc2626); // Crimson cupola
      b.box(3.45, 8.36, -0.1, 0.2, 0.65, 0.2, 0xf8fafc);
      // Small Wonsan fishing boat gliding past the pier in Yonghung Bay
      b.box(-0.6, 0.8, 2.85, 2.1, 0.48, 0.95, 0xf8fafc);
      b.box(-0.4, 1.28, 2.85, 0.75, 0.55, 0.7, 0x0284c7);
      return true;
    }

    // ==========================================
    // 🇨🇰 COOK ISLANDS (+8)
    // ==========================================
    case 'ck14avaruachurch': {
      // Sunlit tropical Rarotonga churchyard lawn & coral gravel path
      b.box(0, 0, 0, 10.6, 0.45, 9.4, 0x16a34a);
      b.box(0, 0.45, 2.8, 2.2, 0.14, 3.2, 0xf5f5f4); // White coral gravel entry path
      // Low whitewashed coral-limestone boundary wall
      b.box(-4.9, 0.45, 0, 0.35, 0.65, 8.8, 0xf8fafc);
      b.box(4.9, 0.45, 0, 0.35, 0.65, 8.8, 0xf8fafc);
      // Iconic 1853 whitewashed coral-limestone nave
      const coralWhite = 0xf8fafc;
      const coralShade = 0xe2e8f0;
      const cobaltRoof = 0x1d4ed8;
      b.box(0, 0.45, -0.5, 4.6, 2.85, 5.4, coralWhite);
      // Vibrant cobalt-blue corrugated pitched roof
      b.box(0, 3.3, -0.5, 5.1, 0.45, 5.8, cobaltRoof);
      b.box(0, 3.75, -0.5, 3.8, 0.45, 5.6, 0x2563eb);
      b.box(0, 4.2, -0.5, 2.4, 0.42, 5.4, cobaltRoof);
      b.box(0, 4.62, -0.5, 1.05, 0.32, 5.3, 0x1e40af);
      // Arched Gothic-Polynesian stained-glass windows along nave sides
      for (const wz of [-2.1, -0.9, 0.3, 1.5]) {
        b.box(-2.34, 1.35, wz, 0.12, 1.25, 0.55, 0x93c5fd, { emissive: 0x3b82f6, emissiveIntensity: 0.45 });
        b.box(2.34, 1.35, wz, 0.12, 1.25, 0.55, 0x93c5fd, { emissive: 0x3b82f6, emissiveIntensity: 0.45 });
      }
      // Square front coral-block clock & bell tower!
      b.box(0, 0.45, 2.35, 2.15, 5.4, 1.85, coralWhite);
      b.box(0, 5.85, 2.35, 2.35, 0.28, 2.05, coralShade);
      b.box(0, 6.13, 2.35, 1.9, 1.15, 1.65, cobaltRoof); // Steep pyramidal tower roof
      b.box(0, 7.28, 2.35, 0.95, 0.72, 0.85, 0x2563eb);
      b.box(0, 8.0, 2.35, 0.18, 0.95, 0.18, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.45 }); // Golden cross
      b.box(0, 8.55, 2.35, 0.68, 0.18, 0.18, 0xfbbf24);
      // Arched timber portal, golden clock face & belfry louvers
      b.box(0, 0.55, 3.3, 1.05, 1.55, 0.16, 0x78350f);
      b.box(0, 3.45, 3.3, 0.78, 0.78, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      b.box(0, 4.75, 3.3, 0.65, 0.85, 0.14, 0x334155);
      // Historic whitewashed ariki chiefs' coral tombs & blooming frangipani trees!
      for (const [gx, gz] of [[-3.4, 1.8], [-3.4, 0.2], [3.4, 1.8], [3.4, 0.2]]) {
        b.box(gx, 0.45, gz, 0.85, 0.48, 1.15, coralShade);
        b.box(gx, 0.93, gz - 0.35, 0.42, 0.55, 0.18, coralWhite);
      }
      for (const [fx, fz] of [[-3.5, -2.5], [3.5, -2.5], [-3.7, 3.4], [3.7, 3.4]]) {
        b.box(fx, 0.45, fz, 0.28, 1.35, 0.28, 0x78350f);
        b.box(fx, 1.65, fz, 1.45, 0.95, 1.45, 0x15803d);
        b.box(fx, 2.25, fz + 0.2, 0.75, 0.38, 0.75, 0xfef08a); // Frangipani blossoms
      }
      return true;
    }

    case 'ck14araitetonga': {
      // Lush emerald inland Tupapa sanctuary & raised hillside beside ancient Ara Metua road
      b.box(0, 0, 0, 10.8, 0.62, 9.6, 0x166534);
      b.box(0, 0.62, -3.5, 10.6, 0.95, 2.4, 0x14532d); // Forested Rarotonga inland hillside
      // Ancient stone-paved Ara Metua ("Road of the Ancestors") flagstones across front
      b.box(0, 0.62, 3.65, 10.4, 0.22, 1.55, 0x78716c);
      for (let rx = -4.2; rx <= 4.2; rx += 1.4) {
        b.box(rx, 0.84, 3.65, 1.1, 0.08, 1.15, 0xa8a29e);
      }
      // Two-tiered stacked dark volcanic basalt Marae ceremonial platform & outer curb wall!
      const basalt = 0x292524;
      const darkBasalt = 0x1c1917;
      const mossStone = 0x44403c;
      b.box(0, 0.62, -0.25, 7.8, 1.05, 5.2, basalt);
      b.box(0, 1.67, -0.55, 6.0, 0.95, 3.8, mossStone);
      b.box(0, 2.62, -1.25, 3.4, 0.55, 1.85, basalt); // Upper sacred ariki dais
      // Ceremonial stone steps ascending onto the sacred court
      b.box(0, 0.62, 2.45, 2.2, 0.65, 0.75, darkBasalt);
      b.box(0, 1.27, 1.75, 1.9, 0.6, 0.7, mossStone);
      // Iconic upright Taumakeva volcanic investiture monolith for high chiefs!
      b.box(0, 3.17, -1.45, 1.15, 3.35, 0.78, darkBasalt);
      b.box(0, 6.52, -1.45, 0.78, 0.68, 0.58, basalt);
      // Flanking carved Polynesian hardwood tiki guardian posts & glowing ceremonial braziers
      for (const tx of [-2.3, 2.3]) {
        b.box(tx, 2.62, 0.45, 0.48, 1.85, 0.48, 0x78350f);
        b.box(tx, 3.8, 0.68, 0.36, 0.48, 0.14, 0xb45309); // Carved face mask relief
      }
      for (const fx of [-1.55, 1.55]) {
        b.box(fx, 2.62, -0.75, 0.38, 1.0, 0.38, darkBasalt);
        b.box(fx, 3.62, -0.75, 0.44, 0.52, 0.44, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      }
      // Towering ancestral banyan tree canopy & hanging aerial roots sheltering the rear
      b.box(-3.6, 1.45, -3.2, 1.05, 3.4, 1.05, 0x573b22);
      b.box(-2.7, 1.45, -3.4, 0.25, 3.1, 0.25, 0x78350f); // Aerial root
      b.box(-4.3, 1.45, -2.7, 0.22, 2.9, 0.22, 0x78350f);
      b.box(-2.9, 4.65, -3.0, 4.8, 1.75, 3.4, 0x15803d);
      b.box(-1.5, 5.95, -3.2, 3.6, 1.35, 2.7, 0x16a34a);
      b.box(3.8, 1.45, -3.0, 0.48, 2.8, 0.48, 0x78350f);
      b.box(3.6, 4.1, -3.0, 2.8, 1.55, 2.6, 0x15803d);
      return true;
    }

    case 'ck14avanacanoes': {
      // Sparkling Avana turquoise reef passage & open cobalt Pacific
      b.box(0, 0, 0, 11.4, 0.72, 9.6, 0x0284c7);
      b.box(1.6, 0.7, 0.4, 7.6, 0.14, 8.4, 0x22d3ee, { opacity: 0.78 });
      // White coral sand shore & verdant Ngatangiia mountain ridge on left
      b.box(-3.5, 0.72, -0.3, 4.4, 0.65, 8.8, 0xfef3c7);
      b.box(-4.1, 1.37, -0.5, 3.2, 0.72, 7.4, 0x16a34a);
      b.box(-4.8, 2.09, -2.6, 1.9, 1.65, 3.4, 0x15803d); // Lush Ngatangiia volcanic hill backdrop
      // Outer coral barrier reef ledge framing the eastern passage entrance with foaming breakers
      b.box(4.45, 0.72, -3.2, 2.35, 0.65, 2.8, 0xd6d3d1);
      b.box(4.5, 1.37, -3.25, 1.55, 0.55, 1.8, 0x16a34a); // Tiny coral reef motu cap
      b.box(4.45, 0.76, -3.2, 2.7, 0.16, 3.1, 0xe0f2fe, { opacity: 0.88 });
      // Second smaller escort outrigger canoe seeing the voyagers off from shore
      b.box(-0.65, 0.82, 2.8, 0.45, 0.42, 2.45, 0x92400e);
      b.box(-0.05, 0.84, 2.8, 0.16, 0.18, 1.85, 0x78350f); // Outrigger float
      b.box(-0.35, 1.05, 2.8, 0.75, 0.1, 0.14, 0x78350f); // Cross-boom
      // Semicircular memorial circle of 7 engraved volcanic basalt pillars (Seven Canoes to Aotearoa)!
      for (let i = 0; i < 7; i++) {
        const ang = -Math.PI * 0.58 + (i / 6) * Math.PI * 1.16;
        const sx = -3.4 + Math.cos(ang) * 1.45;
        const sz = -0.3 + Math.sin(ang) * 2.25;
        const h = 1.45 + (i === 3 ? 0.45 : (i % 2) * 0.2);
        b.box(sx, 2.09, sz, 0.44, h, 0.38, 0x27272a);
        b.box(sx + 0.18, 2.6, sz, 0.08, 0.42, 0.24, 0xd97706); // Engraved canoe plaque
      }
      // Swaying coconut palms behind the memorial stone ring
      for (const [px, pz] of [[-4.7, 2.5], [-4.5, -3.1]]) {
        b.box(px, 2.09, pz, 0.22, 2.2, 0.22, 0x92400e);
        b.box(px, 4.15, pz, 1.6, 0.65, 1.6, 0x22c55e);
      }
      // Handcrafted double-hulled Polynesian voyaging Vaka gliding out through Avana Passage!
      const wood = 0x78350f;
      const deck = 0xb45309;
      const sail = 0xfefce8;
      b.box(1.55, 0.82, 0.6, 0.62, 0.65, 5.2, wood); // Port hull
      b.box(3.25, 0.82, 0.6, 0.62, 0.65, 5.2, wood); // Starboard hull
      // Upturned carved prows
      b.box(1.55, 1.3, 3.2, 0.44, 0.62, 0.58, 0x92400e);
      b.box(3.25, 1.3, 3.2, 0.44, 0.62, 0.58, 0x92400e);
      // Cross-lashed voyaging deck platform & thatched navigator's shelter
      b.box(2.4, 1.4, 0.5, 2.35, 0.26, 3.4, deck);
      b.box(2.4, 1.66, -0.35, 1.55, 0.78, 1.45, 0xd97706);
      // Tall mast & soaring curved Polynesian crab-claw woven pandanus sail!
      b.box(2.4, 1.66, 1.15, 0.18, 5.1, 0.18, 0x573b22);
      b.box(2.4, 2.65, 0.35, 0.16, 1.65, 2.35, sail);
      b.box(2.4, 4.2, 0.65, 0.16, 1.6, 1.85, 0xfef3c7);
      b.box(2.4, 5.65, 0.95, 0.16, 1.1, 1.15, sail);
      // Swirling white wake behind the double hulls
      b.box(2.4, 0.76, -2.6, 2.0, 0.12, 1.4, 0xe0f2fe, { opacity: 0.85 });
      return true;
    }

    case 'ck14maungapu': {
      // Iconic triangular Aitutaki atoll — deep sapphire trench & glowing electric-cyan lagoon!
      b.box(0, 0, 0, 11.2, 0.52, 9.6, 0x0369a1);
      b.box(0.5, 0.5, 0.4, 9.6, 0.14, 8.2, 0x06b6d4, { opacity: 0.82 });
      b.box(1.8, 0.56, 1.3, 6.2, 0.12, 5.6, 0x67e8f9, { opacity: 0.84 }); // Luminous lagoon shallows
      // Distant outer barrier reef necklace of white coral motus
      for (const [mx, mz, mw] of [[3.8, 3.2, 1.8], [4.3, 0.6, 1.2], [2.4, -3.4, 2.1], [4.2, -2.1, 1.3]]) {
        b.box(mx, 0.62, mz, mw, 0.24, 0.95, 0xfef9c3);
        b.box(mx, 0.86, mz, mw * 0.55, 0.45, 0.55, 0x16a34a);
      }
      // Rising lush emerald volcanic massif of 124 m Maungapu on northern Aitutaki!
      b.box(-2.2, 0.52, -0.9, 5.8, 1.25, 5.6, 0xfde68a); // Coastal sand fringe
      b.box(-2.3, 1.25, -1.0, 5.2, 1.45, 4.9, 0x15803d);
      b.box(-2.45, 2.7, -1.15, 4.1, 1.45, 3.9, 0x16a34a);
      b.box(-2.6, 4.15, -1.25, 2.9, 1.35, 2.8, 0x22c55e);
      b.box(-2.7, 5.5, -1.35, 1.85, 0.95, 1.75, 0x16a34a);
      // Zig-zagging timber ridge trail stairs climbing Maungapu's emerald slope
      b.box(-0.6, 2.2, 0.65, 1.2, 0.25, 0.55, 0x92400e);
      b.box(-1.2, 3.55, 0.15, 1.15, 0.25, 0.55, 0x92400e);
      b.box(-1.85, 4.85, -0.45, 1.05, 0.25, 0.55, 0x92400e);
      // Weathered wooden Maungapu 124 m summit lookout deck & signpost
      b.box(-2.7, 6.45, -1.35, 1.35, 0.22, 1.25, 0xb45309);
      b.box(-2.4, 6.67, -1.35, 0.16, 1.2, 0.16, 0x78350f);
      b.box(-2.1, 7.35, -1.35, 0.85, 0.32, 0.12, 0xfefce8); // Summit sign arrow
      // Swaying tropical coconut palms along the white beach
      for (const [px, pz] of [[-0.2, 2.1], [-4.5, 2.2], [-4.4, -3.5]]) {
        b.box(px, 1.15, pz, 0.2, 1.55, 0.2, 0x92400e);
        b.box(px, 2.65, pz, 1.35, 0.55, 1.35, 0x22c55e);
      }
      return true;
    }

    case 'ck14arutangachurch': {
      // Elevated Arutanga coral churchyard overlooking Aitutaki's turquoise west harbour
      b.box(0, 0, 3.3, 10.6, 0.42, 2.6, 0x06b6d4);
      b.box(0, 0, -1.0, 10.6, 0.68, 6.8, 0x16a34a);
      b.box(0, 0.68, -0.6, 8.0, 0.28, 5.4, 0xf5f5f4); // Crisp coral-gravel terrace
      const coral = 0xf8fafc;
      const trim = 0xe2e8f0;
      const scarlet = 0xdc2626;
      const scarletDark = 0xb91c1c;
      // Meter-thick 1828 hand-sawn reef-coral rectangular sanctuary hall
      b.box(0, 0.96, -0.7, 6.2, 2.95, 3.8, coral);
      // Stepped white coral buttresses bracing the cyclone-proof walls
      for (const bx of [-2.4, -0.8, 0.8, 2.4]) {
        b.box(bx, 0.96, 1.3, 0.42, 2.55, 0.35, trim);
        b.box(bx, 0.96, -2.7, 0.42, 2.55, 0.35, trim);
      }
      // Tall arched sky-blue & golden stained-glass lancets
      for (const wx of [-1.6, 0.0, 1.6]) {
        b.box(wx, 1.65, 1.24, 0.65, 1.45, 0.12, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.5 });
        b.box(wx, 1.65, -2.64, 0.65, 1.45, 0.12, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.5 });
      }
      // Welcoming gabled entrance porch at east end with carved mahogany double doors
      b.box(-3.45, 0.96, -0.7, 1.05, 2.35, 1.9, coral);
      b.box(-4.0, 1.05, -0.7, 0.14, 1.65, 1.15, 0x78350f);
      b.box(-3.45, 3.31, -0.7, 1.25, 0.45, 2.2, scarlet);
      // Iconic bright scarlet corrugated pitched roof & crisp white gable pediments
      b.box(0, 3.91, -0.7, 6.7, 0.48, 4.35, scarlet);
      b.box(0, 4.39, -0.7, 6.5, 0.48, 3.2, scarletDark);
      b.box(0, 4.87, -0.7, 6.3, 0.46, 2.0, scarlet);
      b.box(0, 5.33, -0.7, 6.2, 0.35, 0.85, scarletDark);
      // White wooden belfry cupola crowning the front gable
      b.box(-2.45, 5.45, -0.7, 0.95, 1.15, 0.95, coral);
      b.box(-2.45, 6.6, -0.7, 1.1, 0.55, 1.1, scarlet);
      b.box(-2.45, 7.15, -0.7, 0.16, 0.72, 0.16, 0xfbbf24);
      // Coconut palms shading the 1828 coral sanctuary
      for (const [px, pz] of [[-4.4, 1.6], [4.3, 1.4], [4.2, -3.1], [-4.3, -3.2]]) {
        b.box(px, 0.68, pz, 0.22, 2.4, 0.22, 0x92400e);
        b.box(px, 3.05, pz, 1.65, 0.62, 1.65, 0x15803d);
      }
      return true;
    }

    case 'ck14mangaiamakatea': {
      // Coastal reef turquoise edge & flooded emerald Mangaia taro terraces in foreground
      b.box(0, 0, 2.8, 10.8, 0.45, 3.2, 0x0284c7);
      b.box(0, 0.42, 0.6, 10.6, 0.45, 3.6, 0x15803d);
      // Terraced flooded emerald taro plots fed by clear limestone spring streams
      for (const tx of [-3.2, -0.9, 1.4, 3.5]) {
        b.box(tx, 0.85, 1.0, 1.85, 0.18, 1.75, 0x22c55e);
        b.box(tx, 1.02, 1.0, 1.45, 0.12, 1.35, 0x4ade80);
      }
      // Towering 60 m uplifted fossilized-coral Makatea cliff wall (18M years old!)
      const makatea = 0xd6d3d1;
      const makateaShade = 0xa8a29e;
      const caveDark = 0x1c1917;
      b.box(-3.2, 0.45, -2.0, 4.2, 5.4, 3.8, makatea);
      b.box(3.35, 0.45, -2.0, 3.9, 5.2, 3.8, makateaShade);
      b.box(0.15, 3.85, -2.0, 4.6, 2.1, 3.8, makatea); // Vaulted cave roof arch over Te Rua Rere!
      // Deep shadowed Te Rua Rere stalactite cavern interior & glowing crystal pool
      b.box(0.15, 0.85, -2.6, 3.1, 3.1, 2.4, caveDark);
      b.box(0.15, 0.88, -1.35, 2.6, 0.18, 2.2, 0x2dd4bf, { emissive: 0x0d9488, emissiveIntensity: 0.45 });
      // Gleaming ivory limestone stalactites hanging from the vaulted cave ceiling & explorer lantern!
      for (const [sx, sh] of [[-0.85, 1.25], [-0.2, 1.55], [0.5, 1.15], [1.1, 1.4]]) {
        b.box(sx, 3.85 - sh, -1.1, 0.24, sh, 0.24, 0xfef3c7);
      }
      b.box(-0.7, 1.1, -0.75, 0.32, 0.42, 0.32, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      // Dense emerald tropical jungle crowning the uplifted Makatea rim
      b.box(-2.9, 5.85, -2.0, 4.0, 0.95, 3.5, 0x166534);
      b.box(0.2, 5.95, -2.0, 3.8, 0.85, 3.4, 0x15803d);
      b.box(3.2, 5.65, -2.0, 3.6, 0.9, 3.4, 0x16a34a);
      return true;
    }

    case 'ck14maukevaiouango': {
      // Cutaway coral-limestone grotto surrounding Mauke's luminous Vai Ouango cave pool!
      b.box(0, 0, 0, 10.6, 0.55, 9.2, 0x57534e);
      // Glowing crystal aquamarine subterranean freshwater swimming basin
      b.box(0, 0.55, 0.35, 7.2, 0.35, 6.2, 0x06b6d4);
      b.box(0, 0.88, 0.45, 6.4, 0.14, 5.4, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.55, opacity: 0.88 });
      // Sculpted warm ochre & cream coral-limestone cave walls & columns framing the cutaway front
      const ochre = 0xd6b588;
      const warmStone = 0xa88b68;
      b.box(-4.1, 0.55, -0.8, 2.2, 4.9, 6.8, warmStone);
      b.box(4.1, 0.55, -0.8, 2.2, 4.9, 6.8, warmStone);
      b.box(0, 0.55, -3.5, 7.6, 4.9, 1.9, ochre);
      // Natural limestone stalagmite columns rising beside the glowing pool
      b.box(-2.7, 0.88, 1.4, 0.72, 4.4, 0.72, ochre);
      b.box(2.7, 0.88, 1.4, 0.72, 4.4, 0.72, ochre);
      // Cracked overhead jungle-covered cave ceiling with open sunlit skylight rift in the center!
      b.box(-2.75, 5.45, -0.8, 4.4, 0.85, 6.4, ochre);
      b.box(2.75, 5.45, -0.8, 4.4, 0.85, 6.4, ochre);
      b.box(0, 5.45, -2.9, 3.2, 0.85, 2.2, warmStone);
      // Lush Mauke "Garden of the Islands" banyan canopy crowning the limestone ceiling
      b.box(-2.5, 6.3, -0.8, 4.2, 1.05, 5.6, 0x15803d);
      b.box(2.5, 6.3, -0.8, 4.2, 1.05, 5.6, 0x16a34a);
      b.box(0, 6.5, -2.8, 3.4, 1.15, 2.2, 0x22c55e);
      // Cascading gnarled brown banyan aerial roots dropping straight through the sunlit skylight into the pool!
      for (const [rx, rz] of [[-0.55, -0.35], [0.15, -0.65], [0.65, -0.15], [-0.15, 0.35]]) {
        b.box(rx, 1.0, rz, 0.16, 5.3, 0.16, 0x78350f);
      }
      // Shaft of warm golden sunlight piercing through the skylight onto the aquamarine water
      b.box(0, 1.05, 0.15, 1.4, 4.4, 1.2, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.45, opacity: 0.24 });
      return true;
    }

    case 'ck14manihikiatoll': {
      // Crystal-clear sapphire & electric-turquoise Northern Group coral atoll lagoon
      b.box(0, 0, 0, 11.4, 0.74, 9.6, 0x0284c7);
      b.box(0.4, 0.72, 0.4, 10.4, 0.14, 8.6, 0x06b6d4, { opacity: 0.8 });
      // Curved snow-white coral motu islets framing the northern atoll rim
      b.box(-3.6, 0.74, -2.6, 4.0, 0.62, 3.6, 0xfef9c3);
      b.box(-3.9, 1.36, -2.8, 2.8, 0.42, 2.4, 0x16a34a);
      b.box(3.5, 0.74, -3.5, 3.2, 0.52, 2.0, 0xfef9c3); // Second outer coral motu
      b.box(3.6, 1.26, -3.5, 2.2, 0.35, 1.3, 0x22c55e);
      for (const [px, pz] of [[-4.3, -3.1], [-2.8, -2.9], [-4.1, -1.6], [3.6, -3.5]]) {
        b.box(px, 1.65, pz, 0.22, 1.95, 0.22, 0x92400e);
        b.box(px, 3.55, pz, 1.45, 0.58, 1.45, 0x22c55e);
      }
      // Authentic over-water stilted timber Manihiki black-pearl seeding house!
      for (const sx of [-2.0, -0.8, 0.4, 1.6]) {
        for (const sz of [-1.2, 0.2, 1.4]) {
          b.box(sx, 0.74, sz, 0.22, 1.5, 0.22, 0x78350f); // Lagoon timber pilings
        }
      }
      b.box(-0.2, 2.2, 0.1, 4.5, 0.26, 3.5, 0xb45309); // Over-water wooden dock deck
      b.box(-0.5, 2.46, -0.15, 3.25, 1.9, 2.35, 0xfef3c7); // Timber pearl-seeding house walls
      b.box(-0.5, 2.95, 1.04, 1.65, 0.78, 0.12, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.4 }); // Lagoon work window
      // Classic corrugated pitched island roof
      b.box(-0.5, 4.36, -0.15, 3.7, 0.36, 2.8, 0x0f766e);
      b.box(-0.5, 4.72, -0.15, 3.5, 0.36, 1.85, 0x14b8a6);
      b.box(-0.5, 5.08, -0.15, 3.35, 0.26, 0.85, 0x0f766e);
      // Small pearl-farmer skiff moored beside the wooden dock
      b.box(-1.85, 0.82, 2.75, 2.15, 0.48, 0.95, 0xf8fafc);
      b.box(-1.85, 1.3, 2.75, 1.75, 0.14, 0.72, 0x0284c7);
      // Floating pearl-oyster buoy lines stretching neatly across the turquoise lagoon!
      for (const lz of [-1.8, -0.2, 1.4, 2.9]) {
        b.box(3.3, 0.82, lz, 3.8, 0.08, 0.08, 0xf8fafc);
        for (const bx of [1.8, 2.8, 3.8, 4.8]) {
          b.box(bx, 0.8, lz, 0.32, 0.32, 0.32, bx % 2 === 0 ? 0xf97316 : 0xf8fafc);
        }
      }
      // Signature glowing peacock-green iridescent Manihiki black pearl emblem on the dock!
      b.box(1.35, 2.46, 1.1, 0.84, 0.3, 0.84, 0xfefce8); // Giant open pearl shell cradle
      b.box(1.35, 2.76, 1.1, 0.62, 0.62, 0.62, 0x1e293b, { emissive: 0x14b8a6, emissiveIntensity: 0.75 });
      return true;
    }

    // ==========================================
    // 🇳🇨 NEW CALEDONIA (+8)
    // ==========================================
    case 'nc14stjosephcathedral': {
      // Terraced hillside plaza overlooking Nouméa Harbour with grand stone approach steps
      b.box(0, 0, 0, 10.6, 0.48, 9.6, 0x15803d);
      b.box(0, 0.48, -0.2, 8.6, 0.55, 7.6, 0xe7e5e4);
      b.box(0, 0.48, 3.75, 3.2, 0.52, 1.25, 0xd6d3d1); // Grand hillside steps
      const ochre = 0xe6ccb2;
      const ochreShade = 0xc9a982;
      const crimson = 0xb91c1c;
      const crimsonDark = 0x991b1b;
      // Cruciform Neo-Gothic ochre sandstone nave & transepts
      b.box(0, 1.03, -0.6, 3.6, 2.95, 5.6, ochre);
      b.box(0, 1.03, -1.4, 5.8, 2.65, 2.1, ochre);
      // Distinctive vivid crimson corrugated pitched roofs
      b.box(0, 3.98, -0.6, 3.9, 0.52, 5.8, crimson);
      b.box(0, 4.5, -0.6, 2.6, 0.5, 5.6, crimsonDark);
      b.box(0, 5.0, -0.6, 1.3, 0.42, 5.4, crimson);
      b.box(0, 3.68, -1.4, 6.0, 0.48, 2.3, crimson);
      b.box(0, 4.16, -1.4, 5.8, 0.42, 1.4, crimsonDark);
      // Twin iconic 25 m symmetrical square Neo-Gothic ochre bell towers!
      for (const tx of [-1.55, 1.55]) {
        b.box(tx, 1.03, 2.15, 1.65, 5.5, 1.65, ochre);
        b.box(tx, 6.53, 2.15, 1.85, 0.35, 1.85, ochreShade);
        // Tall louvered Gothic belfry openings
        b.box(tx, 4.55, 3.0, 0.62, 1.35, 0.14, 0x334155);
        // Four stone corner pinnacles atop each bell tower
        for (const cx of [-0.68, 0.68]) {
          for (const cz of [-0.68, 0.68]) {
            b.box(tx + cx, 6.88, 2.15 + cz, 0.28, 0.85, 0.28, ochre);
          }
        }
      }
      // Pointed central Gothic entrance portal & luminous stained-glass rose window
      b.box(0, 1.03, 2.25, 1.65, 3.7, 1.3, ochreShade);
      b.box(0, 1.1, 2.94, 0.95, 1.55, 0.16, 0x573b22);
      b.box(0, 3.15, 2.94, 0.98, 0.98, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.72 });
      // Tropical palms framing Nouméa's hillside cathedral
      for (const [px, pz] of [[-3.8, 3.2], [3.8, 3.2], [-3.9, -3.1], [3.9, -3.1]]) {
        b.box(px, 1.03, pz, 0.22, 2.2, 0.22, 0x92400e);
        b.box(px, 3.15, pz, 1.45, 0.6, 1.45, 0x16a34a);
      }
      return true;
    }

    case 'nc14bonhomme': {
      // Roaring turquoise Pacific surf & golden sands of Bourail's Baie des Tortues
      b.box(0, 0, 0, 11.2, 0.55, 9.4, 0x0284c7);
      b.box(0.8, 0.52, 0.6, 9.2, 0.14, 8.0, 0x22d3ee, { opacity: 0.76 });
      b.box(-3.2, 0.55, 2.1, 4.6, 0.42, 4.4, 0xfde68a); // Golden turtle-nesting beach
      // Layered ochre-and-grey coastal headland of La Roche Percée on the back-left
      b.box(-3.2, 0.55, -2.0, 4.6, 2.4, 4.4, 0x78716c);
      b.box(-3.4, 2.95, -2.1, 3.8, 1.65, 3.6, 0xb45309);
      b.box(-3.5, 4.6, -2.2, 3.2, 0.65, 3.0, 0x15803d);
      // Tall candle-slender endemic Araucaria columnar pines atop the headland!
      for (const [px, pz, ph] of [[-4.3, -2.6, 3.2], [-3.2, -1.6, 3.8], [-2.3, -2.8, 2.9]]) {
        b.box(px, 5.2, pz, 0.24, ph, 0.24, 0x573b22);
        for (let ty = 0.6; ty < ph; ty += 0.65) {
          b.box(px, 5.2 + ty, pz, 0.72, 0.42, 0.72, 0x166534);
        }
      }
      // Iconic wave-sculpted mushroom-profiled Bonhomme de la Roche Percée sea stack!
      const stone = 0xa8a29e;
      const ochre = 0xd97706;
      const quartz = 0xf1f5f9;
      // Submerged rocky reef base & foaming white breakers
      b.box(2.15, 0.55, 0.5, 3.3, 0.85, 3.1, 0x57534e);
      b.box(2.15, 0.58, 0.5, 4.2, 0.16, 3.9, 0xe0f2fe, { opacity: 0.85 });
      // Narrow wave-undercut sandstone neck
      b.box(2.15, 1.4, 0.5, 1.45, 2.1, 1.55, stone);
      // Bold overhanging sculpted "Old Man" face profile widening dramatically above!
      b.box(2.25, 3.5, 0.5, 2.55, 1.65, 2.15, ochre);
      b.box(3.55, 4.15, 0.5, 0.45, 0.58, 0.65, ochre); // Distinct jutting Bonhomme nose/brow profile!
      b.box(2.15, 5.15, 0.5, 2.85, 0.85, 2.35, quartz); // Iconic pale overhanging quartz "hat" cap!
      b.box(2.1, 6.0, 0.5, 1.95, 0.45, 1.65, 0xe2e8f0);
      return true;
    }

    case 'nc14jokincliffs': {
      // Deep cobalt coral reef drop-off transitioning to electric turquoise shallows
      b.box(0, 0, 0, 11.2, 0.52, 9.6, 0x1e3a8a);
      b.box(2.2, 0.5, 1.4, 6.2, 0.14, 6.4, 0x06b6d4, { opacity: 0.76 });
      // Sheer 40 m dramatically undercut ivory-and-tan fossilized coral cliffs of Jokin!
      const coral = 0xe7e5e4;
      const coralShade = 0xa8a29e;
      b.box(-2.0, 0.52, -1.2, 5.6, 2.1, 5.8, coralShade); // Undercut lower sea-carved notch
      b.box(-1.55, 2.62, -1.0, 6.7, 2.45, 6.4, coral); // Dramatic overhanging upper coral cliff wall!
      b.box(-1.6, 5.07, -1.0, 6.5, 0.52, 6.2, 0x15803d); // Lush emerald Lifou plateau grass
      // Carved wooden cliffside staircase zigzagging down Jokin's vertical coral drop to the snorkeling deck!
      b.box(2.05, 3.7, 0.6, 0.85, 0.2, 2.2, 0x92400e);
      b.box(2.35, 2.35, 1.5, 0.85, 0.2, 1.8, 0x92400e);
      b.box(2.15, 0.75, 2.15, 1.35, 0.24, 1.15, 0xb45309); // Snorkel jump platform above turquoise coral!
      // Authentic circular thatched conical Kanak Grand Case crowning Jokin cliff!
      const wall = 0x78350f;
      const thatch = 0xd97706;
      const thatchShade = 0xb45309;
      b.box(-2.1, 5.59, -1.35, 2.8, 1.35, 2.8, wall);
      b.box(-2.1, 5.65, 0.1, 0.72, 1.05, 0.16, 0x292524); // Low traditional carved doorway
      // Tall steep conical thatched Kanak roof
      b.box(-2.1, 6.94, -1.35, 3.5, 0.65, 3.5, thatch);
      b.box(-2.1, 7.59, -1.35, 2.65, 0.72, 2.65, thatchShade);
      b.box(-2.1, 8.31, -1.35, 1.75, 0.72, 1.75, thatch);
      b.box(-2.1, 9.03, -1.35, 0.9, 0.68, 0.9, thatchShade);
      // Iconic hand-carved wooden flèche faîtière ancestral roof spire!
      b.box(-2.1, 9.71, -1.35, 0.22, 1.45, 0.22, 0x573b22);
      b.box(-2.1, 10.35, -1.35, 0.75, 0.22, 0.22, 0xfef3c7); // Carved shell/cross ornament
      // Swaying tropical palms framing the Kanak Grand Case
      for (const [px, pz] of [[-4.2, 1.1], [0.5, -3.2]]) {
        b.box(px, 5.59, pz, 0.22, 1.9, 0.22, 0x92400e);
        b.box(px, 7.4, pz, 1.45, 0.55, 1.45, 0x22c55e);
      }
      return true;
    }

    case 'nc14marewarriorsleap': {
      // Churning cobalt ocean surging straight through Maré's iconic Saut du Guerrier chasm!
      b.box(0, 0, 0, 11.4, 0.55, 9.4, 0x1e3a8a);
      b.box(0, 0.52, 0, 10.8, 0.16, 8.8, 0x0284c7, { opacity: 0.78 });
      // White foaming ocean surge boiling directly inside the 5-meter cliff cleft!
      b.box(-0.25, 0.6, -0.3, 1.55, 0.22, 7.8, 0xe0f2fe, { opacity: 0.9 });
      const coral = 0xd6d3d1;
      const darkCoral = 0x78716c;
      // Towering sheer western coral headland (launch side of Saut du Guerrier)
      b.box(-3.2, 0.55, -0.5, 4.1, 3.85, 6.8, darkCoral);
      b.box(-3.05, 4.4, -0.5, 4.3, 1.25, 6.4, coral);
      b.box(-3.2, 5.65, -0.6, 3.9, 0.45, 5.8, 0x15803d);
      // Towering sheer eastern coral headland (landing pinnacle separated by the 5 m abyss!)
      b.box(2.75, 0.55, -1.4, 4.3, 3.7, 5.2, darkCoral);
      b.box(2.6, 4.25, -1.4, 4.4, 1.25, 4.9, coral);
      b.box(2.75, 5.5, -1.4, 3.9, 0.45, 4.4, 0x16a34a);
      // Maré's famous crystal-clear sunken Natural Aquarium coral-walled grotto in right foreground!
      b.box(2.75, 0.55, 2.7, 4.3, 1.25, 3.2, coral);
      b.box(2.75, 1.15, 2.7, 3.1, 0.72, 2.1, 0x06b6d4); // Sunken seawater pool
      b.box(2.75, 1.82, 2.7, 2.8, 0.12, 1.85, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.55, opacity: 0.88 });
      // Tiny emerald sea turtle & bright reef fish glimpsed in the Natural Aquarium
      b.box(2.55, 1.75, 2.75, 0.42, 0.14, 0.52, 0x15803d);
      b.box(3.35, 1.75, 2.45, 0.28, 0.12, 0.18, 0xfbbf24);
      // Tall slender Cook pines leaning dramatically over the Warrior's Leap cliffs
      for (const [px, py, pz] of [[-4.1, 6.1, -2.1], [-2.2, 6.1, 1.4], [3.8, 5.95, -2.3], [1.9, 5.95, -0.4]]) {
        b.box(px, py, pz, 0.24, 2.6, 0.24, 0x573b22);
        b.box(px, py + 1.1, pz, 0.78, 0.48, 0.78, 0x166534);
        b.box(px, py + 1.8, pz, 0.65, 0.48, 0.65, 0x15803d);
        b.box(px, py + 2.45, pz, 0.48, 0.42, 0.48, 0x16a34a);
      }
      return true;
    }

    case 'nc14fortteremba': {
      // Tranquil Teremba Bay turquoise waters & lush raised fortified peninsula
      b.box(0, 0, 3.2, 11.2, 0.55, 3.2, 0x0284c7);
      b.box(0, 0.52, 3.3, 10.6, 0.14, 2.5, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -1.0, 11.2, 1.05, 6.8, 0x15803d); // Raised coastal bluff
      b.box(0, 1.05, -1.0, 8.2, 0.22, 6.0, 0xd6d3d1); // Fortress stone foundation courtyard
      const wall = 0xf5f5f4;
      const trim = 0xd6d3d1;
      const roof = 0xb91c1c;
      // Square whitewashed 1871 masonry fortress perimeter walls & angled bastions
      b.box(0, 1.27, -3.55, 7.8, 2.35, 0.75, wall); // North wall
      b.box(-3.6, 1.27, -0.95, 0.75, 2.35, 5.7, wall); // West wall
      b.box(3.6, 1.27, -0.95, 0.75, 2.35, 5.7, wall); // East wall
      b.box(-2.3, 1.27, 1.6, 3.2, 2.35, 0.75, wall); // South-west wall
      b.box(2.3, 1.27, 1.6, 3.2, 2.35, 0.75, wall); // South-east wall
      // Corner sea-facing artillery bastion turrets
      b.box(-3.65, 1.27, 1.65, 1.45, 2.55, 1.45, trim);
      b.box(3.65, 1.27, 1.65, 1.45, 2.55, 1.45, trim);
      // Crenellated fortress battlements along front sea rampart
      for (const mx of [-3.3, -2.3, -1.3, 1.3, 2.3, 3.3]) {
        b.box(mx, 3.62, 1.6, 0.52, 0.35, 0.75, trim);
      }
      // Arched central fortress gatehouse & iron portcullis
      b.box(0, 1.27, 1.65, 1.95, 2.95, 1.05, trim);
      b.box(0, 1.35, 2.08, 1.05, 1.55, 0.25, 0x292524);
      // Iconic prominent corner stone watchtower with terracotta hipped roof!
      b.box(-3.6, 1.27, -3.5, 2.1, 4.6, 2.1, wall);
      b.box(-3.6, 5.87, -3.5, 2.5, 0.48, 2.5, roof);
      b.box(-3.6, 6.35, -3.5, 1.55, 0.48, 1.55, 0x991b1b);
      b.box(-3.6, 4.55, -2.4, 0.58, 0.78, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Red-roofed interior colonial barracks & second vaulted stone prison wing
      b.box(1.15, 1.27, -2.2, 3.55, 1.85, 1.85, wall);
      b.box(1.15, 3.12, -2.2, 3.85, 0.48, 2.15, roof);
      b.box(1.15, 3.6, -2.2, 3.6, 0.38, 1.2, 0x991b1b);
      b.box(-1.55, 1.27, -0.45, 1.65, 1.55, 2.25, trim);
      b.box(-1.55, 2.82, -0.45, 1.9, 0.42, 2.45, roof);
      for (const cx of [-3.65, 3.65]) {
        b.box(cx, 3.82, 2.0, 0.32, 0.32, 0.95, 0x1c1917); // Coastal iron cannon
      }
      return true;
    }

    case 'nc14stmauricetotems': {
      // Translucent turquoise Isle of Pines lagoon & snow-white crescent coral beach
      b.box(0, 0, 2.4, 11.4, 0.68, 4.6, 0x06b6d4);
      b.box(0, 0.66, 2.5, 10.8, 0.14, 4.0, 0x67e8f9, { opacity: 0.82 });
      b.box(0, 0, -1.6, 11.4, 0.85, 5.6, 0xfef9c3); // Powdery white St. Maurice sand
      b.box(0, 0.85, -3.35, 11.0, 0.85, 2.5, 0x15803d); // Elevated emerald Kunié forest terrace
      // Sculpted coastal coral-limestone boulders framing the sandy cove
      b.box(-4.6, 0.85, 0.2, 1.75, 1.05, 1.65, 0xd6d3d1);
      b.box(4.65, 0.85, 0.3, 1.65, 0.95, 1.55, 0xa8a29e);
      // Central white stone St. Maurice coastal memorial obelisk/statue on stepped plinth
      b.box(0, 0.85, -0.5, 2.05, 0.5, 2.05, 0xe2e8f0);
      b.box(0, 1.35, -0.5, 1.35, 1.55, 1.35, 0xf8fafc);
      b.box(0, 2.9, -0.5, 0.62, 1.5, 0.62, 0xffffff);
      b.box(0, 3.95, -0.5, 0.92, 0.24, 0.24, 0xfbbf24);
      // Iconic semicircular ceremonial ring of 8 tall hand-carved Kanak wooden totem poles!
      const totemWood = 0x7c2d12;
      const totemCarve = 0xb45309;
      for (let i = 0; i < 8; i++) {
        const ang = -Math.PI * 0.82 + (i / 7) * Math.PI * 1.64;
        const tx = Math.cos(ang) * 2.85;
        const tz = -0.55 + Math.sin(ang) * 2.15;
        const h = 2.75 + (i % 2) * 0.48;
        b.box(tx, 0.85, tz, 0.46, h, 0.46, totemWood);
        b.box(tx, 0.85 + h * 0.68, tz + 0.18, 0.36, 0.58, 0.16, totemCarve); // Carved ancestral face
        b.box(tx, 0.85 + h, tz, 0.28, 0.38, 0.28, 0xd97706); // Carved crown finial
      }
      // Traditional Kanak outrigger pirogue gliding peacefully across St. Maurice Bay!
      b.box(2.1, 0.78, 3.05, 3.1, 0.45, 0.72, 0x78350f);
      b.box(2.1, 1.23, 3.05, 0.14, 2.65, 0.14, 0x573b22);
      b.box(2.55, 1.85, 3.05, 1.45, 1.85, 0.12, 0xfefce8); // White triangular pirogue sail
      // Sky-scraping slender columnar Araucaria pines framing St. Maurice Bay!
      for (const [px, pz, ph] of [[-4.3, -3.2, 5.1], [-2.7, -3.6, 5.6], [2.8, -3.5, 5.4], [4.4, -3.1, 4.9]]) {
        b.box(px, 1.7, pz, 0.26, ph, 0.26, 0x573b22);
        for (let ty = 0.8; ty < ph; ty += 0.72) {
          b.box(px, 1.7 + ty, pz, 0.82, 0.44, 0.82, 0x166534);
        }
      }
      return true;
    }

    case 'nc14taocascade': {
      // Lush Gondwana cloud-forest valley floor & lower granite swimming pool
      b.box(0, 0, 0, 10.8, 0.52, 9.4, 0x14532d);
      b.box(0.2, 0.52, 2.35, 5.8, 0.28, 3.2, 0x0d9488);
      b.box(0.2, 0.78, 2.35, 5.0, 0.14, 2.5, 0x2dd4bf, { opacity: 0.85 });
      // Towering dark-slate & emerald stepped cliffs of 1,628 m Mount Panié!
      const cliff = 0x334155;
      const cliffLight = 0x475569;
      b.box(-3.1, 0.52, -1.6, 4.2, 6.4, 4.8, cliff);
      b.box(3.2, 0.52, -1.6, 4.0, 5.9, 4.8, cliffLight);
      b.box(0.1, 0.52, -2.8, 3.8, 7.6, 2.8, cliff);
      // Mid-level emerald rock shelf & glowing upper turquoise pool
      b.box(0.1, 0.52, -0.5, 3.6, 3.2, 2.0, cliffLight);
      b.box(0.1, 3.72, -0.5, 2.6, 0.16, 1.35, 0x22d3ee, { opacity: 0.85 });
      // Multi-tiered 100 m silvery ribbons of Cascade de Tao!
      b.box(0.1, 3.85, -1.35, 1.45, 3.7, 0.35, 0xbae6fd, { opacity: 0.9 });
      b.box(0.1, 3.95, -1.18, 0.85, 3.55, 0.2, 0xffffff);
      // Lower split twin waterfall curtains tumbling into the granite swimming pool
      b.box(-0.55, 0.85, 0.55, 0.95, 2.95, 0.32, 0x7dd3fc, { opacity: 0.9 });
      b.box(0.75, 0.85, 0.55, 0.95, 2.95, 0.32, 0x7dd3fc, { opacity: 0.9 });
      b.box(-0.55, 0.92, 0.72, 0.48, 2.8, 0.18, 0xffffff);
      b.box(0.75, 0.92, 0.72, 0.48, 2.8, 0.18, 0xffffff);
      b.box(0.1, 0.82, 1.25, 2.8, 0.22, 0.95, 0xf0f9ff, { opacity: 0.92 });
      // Rustic timber rainforest footbridge arching over the lower outflow stream
      b.box(0.2, 1.05, 3.85, 3.6, 0.22, 0.95, 0x92400e);
      b.box(0.2, 1.27, 3.45, 3.6, 0.32, 0.12, 0x78350f);
      b.box(0.2, 1.27, 4.25, 3.6, 0.32, 0.12, 0x78350f);
      // Giant prehistoric Gondwana tree ferns & lush tropical canopy crowning Mount Panié!
      b.box(-3.0, 6.92, -1.8, 3.8, 0.95, 4.0, 0x15803d);
      b.box(3.1, 6.42, -1.8, 3.6, 0.95, 4.0, 0x16a34a);
      for (const [fx, fy, fz] of [[-3.4, 0.52, 2.2], [3.6, 0.52, 2.0], [-2.5, 3.7, 0.6], [2.7, 3.6, 0.6]]) {
        b.box(fx, fy, fz, 0.22, 1.45, 0.22, 0x573b22);
        b.box(fx, fy + 1.45, fz, 1.55, 0.35, 1.55, 0x22c55e);
        b.box(fx, fy + 1.72, fz, 0.95, 0.28, 0.95, 0x4ade80);
      }
      return true;
    }

    case 'nc14capndua': {
      // Deep UNESCO Southern Lagoon & humpback whale migration channel below Cap N'Dua!
      b.box(0, 0, 0, 11.4, 0.55, 9.6, 0x1d4ed8);
      b.box(1.2, 0.52, 1.8, 8.6, 0.14, 5.4, 0x06b6d4, { opacity: 0.78 });
      // Breaching dark-slate humpback whale tail fluke rising in the sapphire surf!
      b.box(3.1, 0.55, 2.8, 0.55, 1.25, 0.42, 0x1e293b);
      b.box(2.55, 1.65, 2.8, 0.95, 0.32, 0.35, 0x334155);
      b.box(3.65, 1.65, 2.8, 0.95, 0.32, 0.35, 0x334155);
      b.box(3.1, 0.62, 2.8, 1.95, 0.14, 1.45, 0xe0f2fe, { opacity: 0.88 });
      // Vivid blood-red & rust-terracotta iron-rich laterite cliffs of Grande Terre's Deep South!
      const redEarth = 0xb91c1c;
      const laterite = 0x9a3412;
      const rust = 0xc2410c;
      b.box(-1.9, 0.55, -1.4, 6.4, 2.1, 5.4, laterite);
      b.box(-2.1, 2.65, -1.6, 5.4, 1.65, 4.4, redEarth);
      b.box(-2.2, 4.3, -1.8, 4.2, 0.95, 3.5, rust);
      // Cantilevered wooden whale-watching observatory deck jutting over the crimson cape!
      b.box(1.1, 3.85, -0.35, 2.6, 0.25, 2.2, 0x92400e);
      b.box(2.35, 4.1, -0.35, 0.14, 0.42, 2.2, 0xd97706); // Front railing
      b.box(1.1, 4.1, 0.7, 2.6, 0.42, 0.14, 0xd97706);
      b.box(1.9, 2.65, -0.35, 0.25, 1.25, 0.25, 0x78350f);
      // Crisp snow-white cylindrical Cap N'Dua lighthouse with bold red stripe & glowing lantern!
      b.box(-2.15, 5.25, -1.75, 1.55, 1.5, 1.55, 0xf8fafc);
      b.box(-2.15, 6.75, -1.75, 1.32, 0.95, 1.32, 0xdc2626); // Red daytime band
      b.box(-2.15, 7.7, -1.75, 1.18, 0.95, 1.18, 0xf8fafc);
      b.box(-2.15, 8.65, -1.75, 1.48, 0.22, 1.48, 0x1e293b);
      b.box(-2.15, 8.87, -1.75, 0.82, 0.75, 0.82, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.05 });
      b.box(-2.15, 9.62, -1.75, 1.02, 0.48, 1.02, 0xdc2626);
      // Hardy green maquis scrub tufts contrasting against the crimson laterite earth
      for (const [mx, my, mz] of [[-3.8, 5.25, -2.6], [-3.6, 4.3, 0.1], [-0.4, 4.3, -2.9]]) {
        b.box(mx, my, mz, 0.95, 0.65, 0.95, 0x15803d);
      }
      return true;
    }

    // ==========================================
    // 🇦🇽 ÅLAND ISLANDS (+8)
    // ==========================================
    case 'ax14salskar': {
      // Deep Sea of Åland Baltic blue swells & white skerry foam
      b.box(0, 0, 0, 11.4, 0.72, 9.6, 0x1e3a8a);
      b.box(0, 0.7, 0, 10.8, 0.14, 9.0, 0x0284c7, { opacity: 0.72 });
      // Glacier-polished smooth rosy Rapakivi red-granite outer skerry & seabird rock!
      const rapakivi = 0xc26d5a;
      const graniteShade = 0x9f4f3f;
      b.box(0, 0.72, -0.2, 8.2, 1.15, 6.6, graniteShade);
      b.box(-0.2, 1.87, -0.3, 6.6, 0.95, 5.0, rapakivi);
      b.box(-0.9, 2.82, -0.4, 3.8, 0.68, 3.4, rapakivi);
      b.box(-4.2, 0.72, 2.6, 2.0, 0.85, 1.8, graniteShade); // Outer seabird granite rock
      // Soaring slender 31 m snow-white cylindrical brick 1868 Sälskär Lighthouse!
      b.box(-1.05, 3.5, -0.45, 1.75, 2.25, 1.75, 0xf8fafc);
      b.box(-1.05, 5.75, -0.45, 1.45, 2.25, 1.45, 0xf1f5f9);
      b.box(-1.05, 8.0, -0.45, 1.18, 1.6, 1.18, 0xf8fafc);
      b.box(-1.05, 9.6, -0.45, 1.58, 0.25, 1.58, 0x1e293b); // Black iron gallery deck
      b.box(-1.05, 9.85, -0.45, 0.9, 0.84, 0.9, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.1 }); // Warm beacon
      b.box(-1.05, 10.69, -0.45, 1.12, 0.54, 1.12, 0xb91c1c); // Crimson dome cupola
      b.box(-1.05, 11.23, -0.45, 0.18, 0.65, 0.18, 0x1e293b);
      // Charming Falun-red timber lighthouse-keeper's cottage & red boathouse shed!
      b.box(2.15, 2.82, 0.25, 2.45, 1.45, 1.85, 0x991b1b);
      b.box(2.15, 4.27, 0.25, 2.7, 0.44, 2.15, 0x334155);
      b.box(2.15, 4.71, 0.25, 2.55, 0.36, 1.2, 0x475569);
      b.box(2.15, 3.25, 1.2, 0.68, 0.58, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      for (const cx of [0.98, 3.32]) {
        b.box(cx, 2.82, 1.15, 0.14, 1.45, 0.14, 0xf8fafc); // White Nordic corner boards
      }
      b.box(1.9, 2.82, -1.9, 1.65, 1.05, 1.35, 0x991b1b); // Keeper's timber outbuilding
      b.box(1.9, 3.87, -1.9, 1.85, 0.38, 1.55, 0x334155);
      // Small wooden landing jetty in the granite cove
      b.box(2.85, 1.1, 3.0, 1.05, 0.24, 2.1, 0x78350f);
      return true;
    }

    case 'ax14marketreef': {
      // Storm-washed Sea of Åland Baltic waters & foaming granite reef surf
      b.box(0, 0, 0, 11.4, 0.74, 9.6, 0x1e3a8a);
      b.box(0, 0.72, 0, 10.6, 0.14, 8.8, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0.78, 0, 8.8, 0.16, 6.8, 0xe0f2fe, { opacity: 0.85 }); // Breaking reef surf
      // Wave-scoured low pink-grey granite skerry of Märket Reef
      const reef = 0x94a3b8;
      const reefPink = 0xb88b82;
      b.box(0, 0.74, 0, 8.0, 1.05, 6.0, reef);
      b.box(-0.3, 1.79, -0.1, 6.8, 0.72, 4.8, reefPink);
      // Famous 1985 S-CURVED Sweden–Åland international border line visibly crossing the bare granite!
      const borderCol = 0xfacc15;
      b.box(-0.2, 2.52, 2.1, 0.24, 0.14, 1.45, borderCol, { emissive: 0xeab308, emissiveIntensity: 0.5 });
      b.box(0.85, 2.52, 1.35, 2.15, 0.14, 0.24, borderCol, { emissive: 0xeab308, emissiveIntensity: 0.5 });
      b.box(1.88, 2.52, 0.1, 0.24, 0.14, 2.5, borderCol, { emissive: 0xeab308, emissiveIntensity: 0.5 });
      b.box(0.85, 2.52, -1.15, 2.15, 0.14, 0.24, borderCol, { emissive: 0xeab308, emissiveIntensity: 0.5 });
      b.box(-0.2, 2.52, -1.85, 0.24, 0.14, 1.45, borderCol, { emissive: 0xeab308, emissiveIntensity: 0.5 });
      // Distinctive bold red-and-white horizontal-banded 1885 Märket Lighthouse (safely inside the S-curve!)
      b.box(-1.55, 2.51, 0.1, 1.75, 1.25, 1.75, 0xf8fafc);
      b.box(-1.55, 3.76, 0.1, 1.6, 1.25, 1.6, 0xdc2626); // Bold red horizontal band
      b.box(-1.55, 5.01, 0.1, 1.45, 1.2, 1.45, 0xf8fafc);
      b.box(-1.55, 6.21, 0.1, 1.35, 0.98, 1.35, 0xdc2626);
      b.box(-1.55, 7.19, 0.1, 1.65, 0.25, 1.65, 0x1e293b);
      b.box(-1.55, 7.44, 0.1, 0.92, 0.8, 0.92, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.05 });
      b.box(-1.55, 8.24, 0.1, 1.15, 0.5, 1.15, 0x1e293b); // Black iron lantern cupola
      // Attached whitewashed stone keeper's residential wing & red timber storehouse!
      b.box(0.35, 2.51, 0.1, 2.35, 1.65, 1.95, 0xf1f5f9);
      b.box(0.35, 4.16, 0.1, 2.55, 0.44, 2.2, 0x334155);
      b.box(0.35, 4.6, 0.1, 2.45, 0.36, 1.25, 0x475569);
      b.box(0.55, 3.05, 1.1, 0.58, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(-1.85, 2.51, -1.7, 1.55, 1.15, 1.25, 0x991b1b); // Reef storehouse outbuilding
      b.box(-1.85, 3.66, -1.7, 1.7, 0.36, 1.4, 0x334155);
      // Stone boat-landing slipway on the eastern edge
      b.box(3.55, 1.5, 0.4, 1.55, 0.42, 1.25, 0x64748b);
      return true;
    }

    case 'ax14jomalaolaf': {
      // Verdant Jomala parish churchyard ringed by low medieval dry-stone granite wall & birches
      b.box(0, 0, 0, 10.6, 0.45, 9.2, 0x15803d);
      b.box(0, 0.45, 4.15, 9.8, 0.52, 0.42, 0x78716c); // Front low stone churchyard wall
      b.box(-4.7, 0.45, 0, 0.42, 0.52, 8.6, 0x78716c);
      b.box(4.7, 0.45, 0, 0.42, 0.52, 8.6, 0x78716c);
      // Warm rosy-grey Rapakivi granite 1280s rectangular medieval nave
      const granite = 0xb87a6a;
      const darkGranite = 0x8d5b4c;
      const shingle = 0x27272a;
      b.box(1.15, 0.45, 0, 4.7, 2.65, 3.5, granite);
      // Steep traditional medieval dark-shingled Nordic pitched roof
      b.box(1.15, 3.1, 0, 5.0, 0.65, 3.85, shingle);
      b.box(1.15, 3.75, 0, 4.85, 0.65, 2.8, 0x3f3f46);
      b.box(1.15, 4.4, 0, 4.75, 0.62, 1.75, shingle);
      b.box(1.15, 5.02, 0, 4.65, 0.48, 0.72, 0x3f3f46);
      // Crisp white-framed arched medieval parish windows
      for (const wx of [0.0, 1.2, 2.4]) {
        b.box(wx, 1.25, 1.78, 0.52, 1.15, 0.14, 0xf8fafc);
        b.box(wx, 1.32, 1.82, 0.36, 0.95, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      }
      // Massive square 13th-century western Rapakivi stone tower
      b.box(-2.25, 0.45, 0, 2.35, 5.2, 2.45, darkGranite);
      b.box(-2.25, 0.55, 1.26, 0.85, 1.45, 0.14, 0x573b22); // Timber portal
      b.box(-2.25, 4.2, 1.26, 0.55, 0.78, 0.14, 0x18181b); // Belfry louver
      // Extraordinarily tall 52 m needle-sharp dark timber Gothic steeple!
      b.box(-2.25, 5.65, 0, 2.55, 0.42, 2.65, shingle);
      b.box(-2.25, 6.07, 0, 1.85, 1.25, 1.85, 0x3f3f46);
      b.box(-2.25, 7.32, 0, 1.25, 1.45, 1.25, shingle);
      b.box(-2.25, 8.77, 0, 0.72, 1.45, 0.72, 0x3f3f46);
      b.box(-2.25, 10.22, 0, 0.32, 1.25, 0.32, shingle);
      b.box(-2.25, 11.47, 0, 0.16, 0.55, 0.16, 0xfbbf24); // Golden weathervane finial
      // White-barked Nordic silver birch trees framing the churchyard
      for (const [bx, bz] of [[-3.7, 2.6], [3.6, 2.7], [3.7, -2.7], [-3.7, -2.7]]) {
        b.box(bx, 0.45, bz, 0.2, 1.85, 0.2, 0xf8fafc); // Silver birch trunk
        b.box(bx, 2.15, bz, 1.35, 1.15, 1.35, 0x22c55e);
      }
      return true;
    }

    case 'ax14jankarlsgarden': {
      // Sunlit Sund wildflower meadow & raised rear knoll fenced by Nordic split-rail timber fence
      b.box(0, 0, 0, 11.2, 0.68, 9.6, 0x16a34a);
      b.box(0, 0.68, -2.5, 10.8, 0.45, 4.4, 0x15803d); // Gentle grassy heritage farmyard rise
      b.box(0, 0.68, 4.3, 10.6, 0.58, 0.24, 0x92400e); // Rustic wooden meadow fence
      b.box(0, 1.13, -4.4, 10.6, 0.58, 0.24, 0x92400e);
      const falunRed = 0x991b1b;
      const whiteTrim = 0xf8fafc;
      const timberRoof = 0x44403c;
      // Classic Falun-red 19th-century Åland heritage log farmhouse at back-left
      b.box(-2.85, 1.13, -2.15, 3.9, 1.95, 2.45, falunRed);
      b.box(-2.85, 3.08, -2.15, 4.2, 0.52, 2.8, timberRoof);
      b.box(-2.85, 3.6, -2.15, 4.0, 0.46, 1.65, 0x57534e);
      for (const wx of [-3.95, -2.85, -1.75]) {
        b.box(wx, 1.8, -0.9, 0.54, 0.62, 0.12, whiteTrim);
        b.box(wx, 1.88, -0.86, 0.38, 0.44, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      }
      // Second Falun-red loft granary & third wooden log barn framing the farmyard
      b.box(3.15, 1.13, -2.3, 2.85, 1.75, 2.15, falunRed);
      b.box(3.15, 2.88, -2.3, 3.15, 0.48, 2.45, timberRoof);
      b.box(3.15, 3.36, -2.3, 2.95, 0.4, 1.35, 0x57534e);
      b.box(0.35, 1.13, -3.05, 1.95, 1.45, 1.65, 0x78350f); // Weathered dark-log smokehouse
      b.box(0.35, 2.58, -3.05, 2.2, 0.42, 1.9, timberRoof);
      // Iconic octagonal wooden Åland pivoting post-windmill (stubbkvarn) at front-left!
      b.box(-2.45, 0.68, 1.55, 1.45, 1.05, 1.45, 0x573b22); // Central oak pivot post & stone base
      b.box(-2.45, 1.73, 1.55, 2.15, 2.45, 2.15, 0x78350f); // Weathered wooden mill house
      b.box(-2.45, 4.18, 1.55, 2.35, 0.58, 2.35, 0x44403c);
      b.box(-2.45, 4.76, 1.55, 1.35, 0.45, 1.35, 0x292524);
      // Four broad wooden lattice windmill sails on the front axle!
      b.box(-2.45, 3.1, 2.75, 0.34, 0.34, 0.36, 0xd97706); // Hub
      b.box(-2.45, 3.2, 2.9, 0.4, 4.0, 0.14, 0xfef3c7); // Vertical sail blades
      b.box(-2.45, 3.1, 2.9, 4.0, 0.4, 0.14, 0xfef3c7); // Horizontal sail blades
      // Towering colorful Åland Midsummer Maypole (midsommarstång) at front-right!
      b.box(2.15, 0.68, 1.45, 0.28, 7.8, 0.28, 0x166534); // Leaf-wrapped tall spruce mast
      // Three festive leafy crossbars adorned with bright Åland blue, yellow & red crowns!
      for (const [cy, cw] of [[3.5, 2.7], [5.2, 2.2], [6.7, 1.6]]) {
        b.box(2.15, cy, 1.45, cw, 0.26, 0.26, 0x22c55e);
        b.box(2.15 - cw * 0.46, cy - 0.38, 1.45, 0.4, 0.54, 0.4, 0x2563eb); // Blue crown
        b.box(2.15 + cw * 0.46, cy - 0.38, 1.45, 0.4, 0.54, 0.4, 0xfacc15); // Yellow crown
        b.box(2.15, cy + 0.24, 1.45, 0.46, 0.36, 0.46, 0xdc2626); // Crimson garland
      }
      b.box(2.15, 8.48, 1.45, 1.0, 0.38, 0.26, 0xfacc15); // Topmost wooden wind-vane boat!
      // Silver birch trees framing the Sund folk village
      for (const [bx, bz] of [[-4.7, 2.8], [4.6, 2.8], [4.6, -0.3]]) {
        b.box(bx, 0.68, bz, 0.22, 1.9, 0.22, 0xf8fafc);
        b.box(bx, 2.45, bz, 1.5, 1.25, 1.5, 0x22c55e);
      }
      return true;
    }

    case 'ax14sjokvarteret': {
      // Sparkling Mariehamn East Harbour Baltic water
      b.box(0, 0, 0, 11.4, 0.72, 9.6, 0x0369a1);
      b.box(0, 0.7, 0.5, 10.8, 0.14, 8.4, 0x0ea5e9, { opacity: 0.75 });
      // Wooden boardwalk waterfront wharf & pilings along rear & right pier
      b.box(0, 0.72, -2.55, 10.8, 0.65, 3.8, 0x78350f);
      b.box(0, 1.37, -2.55, 10.8, 0.16, 3.8, 0xb45309); // Planked boardwalk
      b.box(3.45, 0.72, 1.35, 2.55, 0.65, 4.5, 0x78350f); // Outer Seafarers' Chapel pier
      b.box(3.45, 1.37, 1.35, 2.55, 0.16, 4.5, 0xb45309);
      // Row of three iconic Falun-red stilted Åland boathouses with crisp white gables!
      for (const bx of [-3.55, -1.15, 1.25]) {
        b.box(bx, 1.53, -2.45, 1.95, 1.8, 2.55, 0x991b1b);
        b.box(bx, 3.33, -2.45, 2.15, 0.48, 2.8, 0x334155);
        b.box(bx, 3.81, -2.45, 1.35, 0.48, 2.7, 0x475569);
        // White Nordic trim & double boathouse slip doors
        b.box(bx, 1.65, -1.14, 1.0, 1.2, 0.14, 0xf8fafc);
        b.box(bx, 2.95, -1.14, 0.48, 0.48, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Large red timber Shipwright's Hall (Båtbyggarhallen) at right-rear
      b.box(3.85, 1.53, -2.5, 2.25, 2.2, 2.6, 0x7f1d1d);
      b.box(3.85, 3.73, -2.5, 2.45, 0.5, 2.8, 0x334155);
      // Working traditional wooden boatyard slipway & clinker-built pine schooner hull!
      b.box(-2.2, 0.82, 1.75, 4.1, 0.28, 1.55, 0x92400e); // Timber slipway rails
      b.box(-2.2, 1.1, 1.75, 3.75, 0.78, 1.25, 0xd97706); // Honey-pine wooden sailing hull
      b.box(-2.2, 1.88, 1.75, 3.05, 0.18, 1.0, 0xfef3c7); // Planked deck
      b.box(-2.65, 2.06, 1.75, 0.16, 3.55, 0.16, 0x78350f); // Main mast
      b.box(-1.3, 2.06, 1.75, 0.14, 2.95, 0.14, 0x78350f); // Foremast
      // Charming miniature cedar Seafarers' Chapel standing right at the pier tip!
      b.box(3.45, 1.53, 2.25, 1.75, 1.55, 2.05, 0x78350f);
      b.box(3.45, 3.08, 2.25, 1.95, 0.5, 2.25, 0x44403c);
      b.box(3.45, 3.58, 2.25, 1.1, 0.5, 2.1, 0x292524);
      b.box(3.45, 4.08, 2.65, 0.52, 0.82, 0.52, 0xf8fafc); // Miniature chapel belfry
      b.box(3.45, 4.9, 2.65, 0.14, 0.55, 0.14, 0xfbbf24);
      b.box(3.45, 2.0, 3.3, 0.58, 0.82, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      return true;
    }

    case 'ax14finstromchurch': {
      // Serene Finström green parish lawn beside a calm blue archipelago inlet
      b.box(0, 0, 3.3, 10.6, 0.42, 2.6, 0x0284c7);
      b.box(0, 0, -1.0, 10.6, 0.62, 6.8, 0x15803d);
      const redGranite = 0xa85848;
      const brickRed = 0xb91c1c;
      const darkRoof = 0x27272a;
      // Substantial 15th-century rosy red-granite Gothic nave
      b.box(1.15, 0.62, -0.7, 4.8, 2.85, 3.6, redGranite);
      b.box(1.15, 3.47, -0.7, 5.1, 0.65, 3.95, darkRoof);
      b.box(1.15, 4.12, -0.7, 4.95, 0.65, 2.85, 0x3f3f46);
      b.box(1.15, 4.77, -0.7, 4.8, 0.62, 1.75, darkRoof);
      b.box(1.15, 5.39, -0.7, 4.7, 0.48, 0.72, 0x3f3f46);
      // Signature ornate stepped terracotta-red brick Gothic eastern gable with recessed white blind arches!
      b.box(3.62, 0.62, -0.7, 0.32, 3.2, 3.65, brickRed);
      b.box(3.62, 3.82, -0.7, 0.32, 1.15, 2.45, brickRed);
      b.box(3.62, 4.97, -0.7, 0.32, 0.95, 1.25, brickRed);
      for (const az of [-1.45, -0.7, 0.05]) {
        b.box(3.78, 3.45, az, 0.12, 1.35, 0.42, 0xf8fafc); // Crisp white Gothic blind arches
      }
      // Side buttresses & glowing Gothic lancet windows
      for (const wx of [0.1, 1.3, 2.5]) {
        b.box(wx, 1.35, 1.14, 0.55, 1.35, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Towering square western granite bell tower topped by Finström's iconic 5-pinnacle spire!
      b.box(-2.25, 0.62, -0.7, 2.3, 4.85, 2.4, redGranite);
      b.box(-2.25, 5.47, -0.7, 2.5, 0.38, 2.6, darkRoof);
      // Central slender Gothic needle spire
      b.box(-2.25, 5.85, -0.7, 1.35, 1.75, 1.35, 0x3f3f46);
      b.box(-2.25, 7.6, -0.7, 0.8, 1.75, 0.8, darkRoof);
      b.box(-2.25, 9.35, -0.7, 0.35, 1.35, 0.35, 0x3f3f46);
      // Four iconic miniature corner spirelets ringing the base of the central steeple!
      for (const cx of [-0.95, 0.95]) {
        for (const cz of [-1.0, 1.0]) {
          b.box(-2.25 + cx, 5.85, -0.7 + cz, 0.38, 1.35, 0.38, darkRoof);
          b.box(-2.25 + cx, 7.2, -0.7 + cz, 0.18, 0.62, 0.18, 0xfbbf24);
        }
      }
      return true;
    }

    case 'ax14foglodegerby': {
      // Sheltered cobalt Baltic sound & wooden ferry quay of Degerby on Föglö Island
      b.box(0, 0, 2.15, 11.4, 0.72, 5.1, 0x0369a1);
      b.box(0, 0.7, 2.25, 10.8, 0.14, 4.5, 0x0ea5e9, { opacity: 0.74 });
      b.box(0, 0, -2.25, 11.4, 1.05, 4.7, 0x15803d); // Lush raised Föglö waterfront bank
      b.box(0, 1.05, -0.05, 11.0, 0.28, 1.25, 0x92400e); // Timber guest harbor promenade
      // Historic 1620s Falun-red timber Enigheten Courthouse & Royal Inn at left-back!
      b.box(-2.15, 1.05, -2.35, 5.0, 2.0, 2.55, 0x991b1b);
      b.box(-2.15, 3.05, -2.35, 5.3, 0.55, 2.9, 0x334155); // Mansard slate roof
      b.box(-2.15, 3.6, -2.35, 4.55, 0.48, 1.85, 0x475569);
      b.box(-2.15, 1.05, -0.95, 1.4, 1.55, 0.58, 0xf8fafc); // Classic white columned portico porch
      for (const wx of [-4.0, -3.15, -1.15, -0.35]) {
        b.box(wx, 1.7, -1.05, 0.48, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Charming sunny pastel-yellow Nordic sea captain's veranda villa at right-back!
      b.box(3.15, 1.05, -2.25, 3.0, 2.2, 2.35, 0xfef08a);
      b.box(3.15, 3.25, -2.25, 3.3, 0.5, 2.65, 0xb91c1c);
      b.box(3.15, 3.75, -2.25, 3.1, 0.4, 1.55, 0x991b1b);
      b.box(3.15, 1.05, -0.95, 2.2, 1.1, 0.55, 0xf8fafc); // White lattice captain's veranda
      // Classic white-and-blue Åland archipelago ferry docking at Degerby timber quay!
      b.box(1.55, 0.8, 1.95, 4.6, 0.72, 1.85, 0x1d4ed8); // Blue lower hull
      b.box(1.55, 1.52, 1.95, 4.0, 0.78, 1.65, 0xf8fafc); // White passenger deck
      b.box(1.55, 2.3, 1.95, 1.55, 0.8, 1.35, 0xf1f5f9); // Upper navigation bridge
      b.box(1.55, 2.5, 2.65, 1.2, 0.38, 0.12, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.5 });
      b.box(-0.85, 1.15, 1.95, 0.9, 0.18, 1.3, 0x94a3b8); // Lowered ferry vehicle ramp
      // Stone breakwater pier & white summer sailboat
      b.box(-4.65, 0.72, 1.85, 1.35, 0.65, 3.1, 0x78716c);
      b.box(-3.0, 0.82, 2.45, 1.8, 0.46, 0.9, 0xf8fafc);
      b.box(-3.0, 1.28, 2.45, 0.12, 2.4, 0.12, 0xe2e8f0);
      // Birch trees behind the Föglö harbor villas
      for (const [bx, bz] of [[-4.8, -3.6], [0.95, -3.5], [4.85, -3.5]]) {
        b.box(bx, 1.05, bz, 0.22, 1.95, 0.22, 0xf8fafc);
        b.box(bx, 2.85, bz, 1.55, 1.25, 1.55, 0x22c55e);
      }
      return true;
    }

    case 'ax14lemstromcanal': {
      // Deep Baltic blue water flowing straight through the 1882 blasted red-granite Lemström Canal!
      b.box(0, 0, 0, 11.4, 0.52, 9.4, 0x0369a1);
      b.box(0, 0.5, 0, 3.6, 0.16, 9.2, 0x0ea5e9, { opacity: 0.82 });
      // Sheer blasted rosy Rapakivi red-granite canal embankments on both left & right!
      const rapakivi = 0xc26d5a;
      const darkGranite = 0x9f4f3f;
      b.box(-3.8, 0.52, 0, 3.8, 2.05, 9.2, darkGranite);
      b.box(-4.0, 2.57, 0, 3.4, 0.45, 9.0, 0x15803d); // Green bank turf
      b.box(3.8, 0.52, 0, 3.8, 2.05, 9.2, rapakivi);
      b.box(4.0, 2.57, 0, 3.4, 0.45, 9.0, 0x16a34a);
      // Highway approaches ending at the granite bridge abutments
      b.box(-3.9, 2.95, 0, 3.6, 0.18, 1.9, 0x475569);
      b.box(3.9, 2.95, 0, 3.6, 0.18, 1.9, 0x475569);
      // Central stone pivot pier on the west edge & iconic ROTATED OPEN white-and-blue steel swing bridge!
      b.box(-1.55, 0.52, 0, 1.15, 2.35, 1.65, 0x78716c);
      // Steel truss swing bridge pivoted parallel along the west bank to let yachts glide cleanly through!
      b.box(-1.55, 2.87, 0, 1.15, 0.32, 5.8, 0xe2e8f0); // Pivoted bridge roadway deck
      b.box(-2.05, 3.19, 0, 0.16, 0.95, 5.6, 0x0284c7); // Blue-and-white steel side truss
      b.box(-1.05, 3.19, 0, 0.16, 0.95, 5.6, 0x0284c7);
      b.box(-1.55, 4.14, 0, 1.15, 0.16, 4.2, 0xf8fafc); // Overhead white truss tie-beams
      // Crisp white Baltic sailboat with tall mast & billowing jib gliding straight down the open granite cut!
      b.box(0.55, 0.62, 0.85, 1.05, 0.52, 3.6, 0xf8fafc);
      b.box(0.55, 1.14, 0.85, 0.85, 0.14, 2.9, 0x0284c7);
      b.box(0.55, 1.28, 0.65, 0.14, 5.2, 0.14, 0xe2e8f0); // Tall mast passing cleanly past the open swing span!
      b.box(0.55, 2.65, 1.55, 0.12, 3.0, 1.55, 0xfefce8); // White triangular mainsail
      b.box(0.55, 0.56, -1.55, 0.85, 0.12, 1.35, 0xe0f2fe, { opacity: 0.85 }); // Yacht wake
      // Historic Falun-red bridge-keeper's cottage & silver birches atop the eastern granite bluff!
      b.box(3.9, 3.02, -2.6, 2.2, 1.35, 1.8, 0x991b1b);
      b.box(3.9, 4.37, -2.6, 2.45, 0.42, 2.05, 0x334155);
      b.box(3.9, 3.45, -1.68, 0.52, 0.52, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      for (const [bx, bz] of [[-4.2, 2.6], [-4.1, -2.8], [4.1, 2.8]]) {
        b.box(bx, 3.02, bz, 0.2, 1.75, 0.2, 0xf8fafc);
        b.box(bx, 4.55, bz, 1.35, 1.1, 1.35, 0x22c55e);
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
