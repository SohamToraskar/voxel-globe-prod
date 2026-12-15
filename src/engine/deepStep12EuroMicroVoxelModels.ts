import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 12 Batch 1 — Vatican City (+8), Andorra (+8), San Marino (+8), Liechtenstein (+8) = 32 models
export function buildDeepStep12EuroMicroVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇻🇦 VATICAN CITY (+8)
    // ==========================================
    case 'va12pigna': {
      // Sunlit travertine Cortile della Pigna courtyard terrace & manicured grass parterre
      b.box(0, 0, 0, 12.0, 0.5, 11.0, 0xd6cfc2);
      b.box(0, 0.5, 1.8, 8.6, 0.14, 5.4, 0x15803d);
      b.box(0, 0.52, 1.8, 2.8, 0.16, 5.4, 0xe7e5e4);
      // PIRRO LIGORIO'S MONUMENTAL NICCHIONE EXEDRA (rear wall & curved dome niche)
      const travertine = 0xe7dcc8;
      const shade = 0xc9bba3;
      const terracotta = 0xb45309;
      b.box(0, 0.5, -4.1, 11.4, 5.4, 1.2, travertine);
      b.box(-4.3, 0.5, -2.9, 2.2, 5.4, 1.8, shade);
      b.box(4.3, 0.5, -2.9, 2.2, 5.4, 1.8, shade);
      // Semi-domed exedra vault & pediment cornice
      b.box(0, 5.9, -3.5, 11.8, 0.55, 2.6, travertine);
      b.box(0, 6.45, -3.8, 7.6, 1.4, 1.8, shade);
      b.box(0, 7.85, -4.0, 5.2, 0.75, 1.4, terracotta);
      // Bramante double-flight marble staircase ascending to the Pinecone
      b.box(0, 0.5, -2.5, 5.0, 0.9, 1.8, travertine);
      b.box(0, 1.4, -2.8, 3.6, 0.75, 1.4, 0xf5f5f4);
      // COLOSSAL 4 m ANCIENT ROMAN BRONZE PINECONE (FONTANA DELLA PIGNA) & TWIN PEACOCKS
      const bronze = 0x57534e;
      const patina = 0x0f766e;
      b.box(0, 2.15, -3.0, 1.5, 0.7, 1.5, 0xf8fafc); // Roman marble capital base
      b.box(0, 2.85, -3.0, 1.4, 0.9, 1.4, patina);
      b.box(0, 3.75, -3.0, 1.75, 1.2, 1.75, bronze);
      b.box(0, 4.95, -3.0, 1.25, 0.85, 1.25, patina);
      b.box(0, 5.8, -3.0, 0.65, 0.55, 0.65, 0xd97706);
      // Twin flanking bronze peacocks
      for (const px of [-2.05, 2.05]) {
        b.box(px, 2.15, -2.6, 0.65, 0.9, 0.65, travertine);
        b.box(px, 3.05, -2.6, 0.55, 0.95, 0.75, patina);
        b.box(px, 3.85, -2.4, 0.3, 0.45, 0.35, 0xf59e0b);
      }
      // ARNALDO POMODORO'S GLEAMING GOLDEN CRACKED "SFERA CON SFERA" IN FOREGROUND!
      const gold = 0xfacc15;
      const goldDark = 0xca8a04;
      b.box(0, 0.65, 2.1, 2.1, 0.55, 2.1, 0x78716c); // Stone pedestal
      b.box(0, 1.2, 2.1, 1.2, 0.35, 1.2, 0x334155); // Rotating axis collar
      // Outer golden sphere shell (fractured open in front)
      b.box(0, 1.55, 2.1, 2.1, 0.65, 2.1, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 2.2, 2.1, 2.9, 1.75, 2.9, gold, { emissive: 0xeab308, emissiveIntensity: 0.5 });
      b.box(0, 3.95, 2.1, 2.1, 0.65, 2.1, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Recessed dark-bronze geometric fracture & inner kinetic gear sphere
      b.box(0, 2.45, 3.35, 1.45, 1.25, 0.55, 0x292524);
      b.box(0, 2.65, 3.45, 0.85, 0.85, 0.42, goldDark, { emissive: 0xb45309, emissiveIntensity: 0.55 });
      b.box(0.55, 2.95, 3.45, 0.25, 0.25, 0.35, 0x1c1917);
      b.box(-0.55, 2.55, 3.45, 0.25, 0.25, 0.35, 0x1c1917);
      return true;
    }

    case 'va12raphaelrooms': {
      // Stanza della Segnatura cutaway chamber & polychrome Cosmatesque marble floor
      b.box(0, 0, 0, 11.4, 0.5, 10.2, 0xd6cfc2);
      b.box(0, 0.5, 0.2, 9.6, 0.16, 8.4, 0xfef3c7);
      // Geometric Cosmatesque porphyry-and-serpentine floor medallions
      b.box(0, 0.54, 0.6, 3.4, 0.16, 3.4, 0x991b1b);
      b.box(0, 0.58, 0.6, 1.8, 0.16, 1.8, 0x0f766e);
      b.box(0, 0.62, 0.6, 0.85, 0.16, 0.85, 0xfacc15);
      // High Renaissance Apostolic Palace chamber walls (back + left/right wings)
      const cream = 0xf5efe6;
      const wainscot = 0x78350f;
      const gold = 0xeab308;
      b.box(0, 0.65, -3.6, 9.8, 6.2, 0.9, cream);
      b.box(-4.6, 0.65, -0.2, 0.85, 6.0, 7.6, cream);
      b.box(4.6, 0.65, -0.2, 0.85, 6.0, 7.6, cream);
      // Carved walnut wooden dado wainscot around lower walls
      b.box(0, 0.65, -3.05, 9.0, 1.5, 0.25, wainscot);
      b.box(-4.1, 0.65, -0.2, 0.22, 1.5, 6.8, wainscot);
      b.box(4.1, 0.65, -0.2, 0.22, 1.5, 6.8, wainscot);
      // ICONIC "SCHOOL OF ATHENS" ILLUSIONISTIC FRESCO LUNETTE ON REAR WALL!
      b.box(0, 2.2, -3.12, 7.8, 3.9, 0.18, 0xe7dcc8); // Painted classical temple frame
      b.box(0, 3.55, -3.04, 5.4, 2.4, 0.16, 0xd6cfc2); // Receding coffered barrel vault
      b.box(0, 3.8, -2.96, 2.9, 1.9, 0.15, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 }); // Luminous blue Renaissance sky arch
      // Central Plato (crimson toga) & Aristotle (cobalt-blue robe) strolling through the arch!
      b.box(-0.55, 2.45, -2.92, 0.52, 1.35, 0.22, 0xdc2626);
      b.box(0.55, 2.45, -2.92, 0.52, 1.35, 0.22, 0x2563eb);
      // Flanking classical scholar clusters (Euclid, Heraclitus, Pythagoras)
      b.box(-2.4, 2.35, -2.96, 1.2, 1.1, 0.18, 0xd97706);
      b.box(2.4, 2.35, -2.96, 1.2, 1.1, 0.18, 0x059669);
      // Side fresco panels (Disputa & Parnassus) with glowing golden highlights
      b.box(-4.08, 2.6, -0.2, 0.16, 3.1, 4.6, 0x60a5fa, { emissive: 0x2563eb, emissiveIntensity: 0.3 });
      b.box(-4.02, 4.1, -0.2, 0.16, 0.9, 1.4, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(4.08, 2.6, -0.2, 0.16, 3.1, 4.6, 0x4ade80, { emissive: 0x16a34a, emissiveIntensity: 0.28 });
      // Gilded Renaissance pilasters & groin-vaulted coffered ceiling ribs
      for (const px of [-4.4, 4.4]) {
        b.box(px, 0.65, 3.6, 0.95, 6.2, 0.95, 0xe7dcc8);
        b.box(px, 6.65, 3.6, 1.15, 0.45, 1.15, gold);
      }
      b.box(0, 6.85, -3.4, 10.2, 0.65, 1.5, gold, { emissive: 0xb45309, emissiveIntensity: 0.35 });
      b.box(0, 7.5, -1.6, 9.4, 0.55, 4.8, 0x1e3a8a); // Starry blue vaulted ceiling canopy
      b.box(0, 8.05, -1.6, 7.2, 0.45, 3.2, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      return true;
    }

    case 'va12baldachin': {
      // Polychrome St. Peter's Basilica crossing marble pavement
      b.box(0, 0, 0, 11.4, 0.55, 11.4, 0xe7dcc8);
      b.box(0, 0.55, 0, 8.4, 0.4, 8.4, 0xf8fafc); // Raised papal altar platform
      b.box(0, 0.95, 0, 6.6, 0.35, 6.6, 0xd6cfc2);
      // Sunken marble Confessio niche in front lined with glowing perpetual oil lamps!
      b.box(0, 0.55, 4.1, 3.8, 0.45, 1.8, 0x991b1b);
      for (const lx of [-1.4, -0.7, 0, 0.7, 1.4]) {
        b.box(lx, 1.02, 4.75, 0.24, 0.34, 0.24, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }
      // Central Papal High Altar beneath the canopy
      b.box(0, 1.3, 0, 2.8, 1.1, 1.7, 0xfafaf9);
      b.box(0, 2.4, 0, 2.5, 0.22, 1.4, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      // FOUR COLOSSAL SOLOMONIC SPIRAL BRONZE COLUMNS ON BARBERINI MARBLE PEDESTALS!
      const bronze = 0x292524;
      const bronzeLight = 0x44403c;
      const gold = 0xfacc15;
      const colDist = 2.65;
      b.corners(colDist, 1.3, 1.35, 1.55, 1.35, 0xf5f5f4); // White marble pedestals
      b.corners(colDist, 1.75, 1.42, 0.48, 1.42, 0x991b1b); // Red porphyry Barberini inlays
      // Helical twisting segments climbing upward for each of the 4 Solomonic shafts!
      const signs: [number, number][] = [
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ];
      for (const [sx, sz] of signs) {
        const bx = sx * colDist;
        const bz = sz * colDist;
        for (let step = 0; step < 7; step++) {
          const ang = step * 1.05;
          const ox = Math.cos(ang) * 0.2;
          const oz = Math.sin(ang) * 0.2;
          const isGoldBand = step % 2 === 1;
          b.box(bx + ox, 2.85 + step * 0.78, bz + oz, 0.76, 0.78, 0.76, isGoldBand ? bronzeLight : bronze);
          if (isGoldBand) {
            b.box(bx + ox, 3.05 + step * 0.78, bz + oz, 0.86, 0.22, 0.86, gold, {
              emissive: 0xd97706,
              emissiveIntensity: 0.45,
            });
          }
        }
        // Corinthian gilded bronze capital
        b.box(bx, 8.3, bz, 1.15, 0.55, 1.15, gold, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      }
      // BAROQUE TASSELED FRINGED BRONZE CANOPY & PELMETS
      b.box(0, 8.85, 0, 6.8, 0.9, 6.8, bronze);
      b.box(0, 8.45, 3.3, 5.6, 0.55, 0.24, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 8.45, -3.3, 5.6, 0.55, 0.24, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(3.3, 8.45, 0, 0.24, 0.55, 5.6, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(-3.3, 8.45, 0, 0.24, 0.55, 5.6, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Four corner golden cherub finials
      b.corners(2.9, 9.75, 0.55, 0.85, 0.55, gold, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      // FOUR SWEEPING S-CURVE BAROQUE VOLUTES CONVERGING TO THE GOLDEN ORB & CROSS!
      for (const [sx, sz] of signs) {
        b.box(sx * 2.15, 9.75, sz * 2.15, 0.55, 1.15, 0.55, bronze);
        b.box(sx * 1.45, 10.65, sz * 1.45, 0.52, 1.05, 0.52, bronzeLight);
        b.box(sx * 0.78, 11.45, sz * 0.78, 0.48, 0.85, 0.48, gold, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      }
      // Crown dais, gleaming golden orb, and papal cross!
      b.box(0, 12.15, 0, 1.4, 0.55, 1.4, bronze);
      b.box(0, 12.7, 0, 1.1, 1.1, 1.1, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(0, 13.8, 0, 0.26, 1.45, 0.26, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      b.box(0, 14.65, 0, 0.95, 0.24, 0.24, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      return true;
    }

    case 'va12casinapio': {
      // Lush Vatican Gardens lawn & cypress hillside
      b.box(0, 0, 0, 12.2, 0.5, 11.4, 0x15803d);
      // Elliptical travertine mosaic courtyard connecting villa & loggia
      b.box(0, 0.5, 0, 8.2, 0.25, 7.6, 0xe7dcc8);
      b.box(0, 0.54, 0, 6.2, 0.25, 5.6, 0xfef3c7);
      // Tranquil nymphaeum water basin in foreground
      b.box(0, 0.5, 4.1, 5.6, 0.28, 1.9, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35, opacity: 0.88 });
      // MANNERIST PAPAL CASINO VILLA (rear) with cream stucco & ochre relief niches
      const cream = 0xf5efe6;
      const ochre = 0xd97706;
      const roof = 0xb45309;
      b.box(0, 0.75, -3.2, 6.8, 3.6, 2.4, cream);
      b.box(0, 4.35, -3.2, 7.1, 0.45, 2.6, 0xd6cfc2);
      b.box(0, 4.8, -3.2, 5.8, 1.15, 2.0, roof);
      // Ornate Mannerist stucco windows & central balcony pediment
      b.box(0, 2.2, -1.95, 1.6, 2.1, 0.22, ochre);
      b.box(0, 2.4, -1.86, 1.0, 1.5, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      for (const wx of [-2.1, 2.1]) {
        b.box(wx, 2.15, -1.95, 0.9, 1.35, 0.16, 0xfef3c7, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      }
      // WATERSIDE ARCHED LOGGIA PAVILION (front over the nymphaeum pool)
      b.box(0, 0.75, 2.55, 5.2, 2.45, 1.4, cream);
      b.box(0, 0.85, 2.65, 3.6, 1.55, 1.55, 0x44403c); // Shaded vaulted loggia opening
      for (const cx of [-1.2, 0, 1.2]) {
        b.box(cx, 0.85, 3.15, 0.32, 1.65, 0.32, 0xfafaf9); // Slender white columns
      }
      b.box(0, 3.2, 2.55, 5.5, 0.75, 1.7, roof);
      // TWIN CLASSICAL PORTAL ARCHWAYS framing the elliptical courtyard left & right
      for (const sx of [-4.2, 4.2]) {
        b.box(sx, 0.75, -0.3, 1.2, 2.7, 2.8, cream);
        b.box(sx, 0.85, -0.3, 1.3, 1.65, 1.1, 0x292524);
        b.box(sx, 3.45, -0.3, 1.4, 0.55, 3.0, ochre);
      }
      // Tall slender dark-green Italian cypress trees framing the Mannerist garden
      for (const [cx, cz] of [
        [-5.1, -3.8],
        [5.1, -3.8],
        [-5.2, 3.4],
        [5.2, 3.4],
      ]) {
        b.box(cx, 0.5, cz, 0.35, 1.1, 0.35, 0x78350f);
        b.box(cx, 1.5, cz, 0.95, 2.6, 0.95, 0x14532d);
        b.box(cx, 4.1, cz, 0.55, 1.2, 0.55, 0x166534);
      }
      return true;
    }

    case 'va12station': {
      // Stazione Vaticana travertine forecourt & railbed
      b.box(0, 0, 0, 12.6, 0.5, 10.6, 0x94a3b8);
      b.box(0, 0.5, -1.8, 11.4, 0.35, 5.2, 0xe7dcc8); // Passenger platform
      // GIUSEPPE MOMO'S 1933 GLEAMING WHITE TRAVERTINE TERMINAL PAVILION
      const trav = 0xf8fafc;
      const trim = 0xd6cfc2;
      const gold = 0xfacc15;
      b.box(0, 0.85, -2.9, 9.6, 3.3, 2.6, trav);
      b.box(0, 0.85, -2.8, 4.2, 4.4, 2.9, trav); // Monumental central block
      b.box(0, 5.25, -2.8, 4.6, 0.45, 3.2, trim);
      // Central grand arched portal & golden Papal Coat-of-Arms crest
      b.box(0, 1.1, -1.32, 1.85, 2.3, 0.22, 0x1e293b);
      b.box(0, 3.9, -1.3, 1.25, 0.95, 0.24, gold, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      // Classical colonnade bays & glowing arched waiting-hall windows
      for (const wx of [-3.6, -2.5, 2.5, 3.6]) {
        b.box(wx, 1.65, -1.56, 0.65, 1.5, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Glass-and-iron platform awning canopy
      b.box(0, 3.45, -0.5, 8.8, 0.25, 1.9, 0x38bdf8, { opacity: 0.72 });
      // Fortified Leonine Wall rail gateway arch at right edge of station
      b.box(5.3, 0.5, 2.1, 1.5, 4.3, 3.4, 0xb45309);
      b.box(5.3, 0.6, 2.1, 1.65, 2.5, 1.9, 0x1c1917); // Tunnel portal through Vatican wall
      // 300 m CEREMONIAL RAIL TRACK & VINTAGE BURGUNDY-GOLD PAPAL CARRIAGE!
      b.box(0, 0.52, 2.1, 12.2, 0.14, 1.9, 0x57534e); // Gravel ballast
      b.box(0, 0.66, 1.55, 12.2, 0.14, 0.16, 0x94a3b8); // Steel rail 1
      b.box(0, 0.66, 2.65, 12.2, 0.14, 0.16, 0x94a3b8); // Steel rail 2
      // Classic burgundy-and-ivory papal train coach on tracks
      b.box(-1.3, 0.85, 2.1, 6.4, 0.45, 1.55, 0x1e293b); // Chassis & bogies
      b.box(-1.3, 1.3, 2.1, 6.1, 1.65, 1.5, 0x991b1b); // Burgundy coach body
      b.box(-1.3, 2.1, 2.1, 6.15, 0.32, 1.56, gold); // Gold livery stripe
      b.box(-1.3, 2.95, 2.1, 5.8, 0.42, 1.42, 0x334155); // Rounded coach roof
      for (const cx of [-3.3, -2.0, -0.7, 0.6]) {
        b.box(cx, 1.75, 2.86, 0.85, 0.72, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      return true;
    }

    case 'va12torresangiovanni': {
      // Wooded western slope of Vatican Hill & Leonine ramparts
      b.box(0, 0, 0, 12.0, 0.6, 11.4, 0x166534);
      b.box(0, 0.6, -0.4, 9.4, 0.9, 8.6, 0x15803d);
      // Sloping Roman brick Leonine Wall fortress bastion flanking the tower
      const brick = 0x9a3412;
      const brickWarm = 0xb45309;
      const stone = 0xd6cfc2;
      b.box(-3.6, 1.3, 1.8, 4.4, 3.0, 1.4, brick);
      b.box(3.7, 1.3, 1.2, 4.2, 2.8, 1.4, brick);
      b.box(-3.6, 4.3, 1.8, 4.6, 0.35, 1.6, stone);
      b.box(3.7, 4.1, 1.2, 4.4, 0.35, 1.6, stone);
      // ICONIC CYLINDRICAL 16TH-CENTURY BRICK WATCHTOWER (TORRE SAN GIOVANNI)!
      // Overlapping crossed square shafts forming a crisp round voxel cylinder
      b.box(0, 1.3, -0.5, 4.2, 6.8, 3.2, brick);
      b.box(0, 1.3, -0.5, 3.2, 6.8, 4.2, brickWarm);
      // Stone stringcourse rings & battered circular base
      b.box(0, 1.3, -0.5, 4.7, 1.2, 3.6, stone);
      b.box(0, 1.3, -0.5, 3.6, 1.2, 4.7, stone);
      b.box(0, 5.2, -0.5, 4.4, 0.3, 3.4, stone);
      b.box(0, 5.2, -0.5, 3.4, 0.3, 4.4, stone);
      // Glowing arched Renaissance papal apartment windows
      b.box(0, 6.1, 1.62, 0.75, 1.15, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(2.12, 6.1, -0.5, 0.16, 1.15, 0.75, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Stone corbel machicolated parapet & crowning terracotta conical roof
      b.box(0, 8.1, -0.5, 4.8, 0.55, 3.8, stone);
      b.box(0, 8.1, -0.5, 3.8, 0.55, 4.8, stone);
      b.box(0, 8.65, -0.5, 4.5, 0.9, 3.5, brickWarm);
      b.box(0, 8.65, -0.5, 3.5, 0.9, 4.5, brick);
      b.box(0, 9.55, -0.5, 3.4, 0.75, 3.4, 0xc2410c);
      b.box(0, 10.3, -0.5, 1.9, 0.65, 1.9, 0x9a3412);
      b.box(0, 10.95, -0.5, 0.25, 0.95, 0.25, 0xfacc15);
      // Iconic Roman umbrella stone pines flanking the Vatican Hill garden
      for (const [px, pz] of [
        [-4.4, -3.2],
        [4.5, -2.8],
        [-3.4, 3.9],
      ]) {
        b.box(px, 0.6, pz, 0.38, 2.8, 0.38, 0x78350f);
        b.box(px, 3.3, pz, 2.3, 0.85, 2.3, 0x15803d);
        b.box(px, 4.05, pz, 1.6, 0.5, 1.6, 0x16a34a);
      }
      return true;
    }

    case 'va12paulvihall': {
      // Modernist white travertine piazza south of St. Peter's
      b.box(0, 0, 0, 12.4, 0.5, 11.4, 0xcbd5e1);
      b.box(0, 0.5, 0.3, 10.6, 0.25, 9.4, 0xe2e8f0);
      // PIER LUIGI NERVI'S FAN-SHAPED PARABOLIC RIBBED CONCRETE AUDITORIUM!
      const concrete = 0xf8fafc;
      const ribShade = 0xe2e8f0;
      const solarBlue = 0x1d4ed8;
      // Wide front entrance porch tapering smoothly back toward the papal stage
      b.box(0, 0.75, 2.4, 8.8, 3.8, 3.2, concrete);
      b.box(0, 0.75, -0.6, 7.6, 4.3, 3.2, ribShade);
      b.box(0, 0.75, -3.3, 6.2, 4.7, 2.6, concrete);
      // Dramatic recessed glass atrium & warm glowing golden backdrop (La Resurrezione)
      b.box(0, 0.9, 4.02, 7.2, 2.4, 0.22, 0x0f172a);
      b.box(0, 1.25, 4.08, 6.4, 1.65, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Signature sculpted parabolic concrete shell ribs curving overhead!
      for (const rx of [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6]) {
        const lift = Math.cos((rx / 4.2) * (Math.PI / 2)) * 1.6;
        b.box(rx, 4.55 + lift * 0.45, 0.0, 0.45, 1.15 + lift * 0.55, 8.8, concrete);
      }
      // Curved arching upper crest topped with 2,400 gleaming blue photovoltaic solar panels!
      b.box(0, 5.7, -0.4, 6.4, 0.85, 8.2, ribShade);
      b.box(0, 6.55, -0.4, 4.6, 0.45, 7.6, solarBlue, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
      // Grid accent strips across the solar array
      for (const sz of [-3.0, -1.2, 0.6, 2.4]) {
        b.box(0, 6.95, sz, 4.7, 0.12, 0.18, 0x93c5fd);
      }
      // Iconic glowing elliptical stained-glass side eyes on left & right walls!
      for (const sx of [-4.42, 4.42]) {
        b.box(sx, 2.4, 1.2, 0.2, 1.45, 2.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.75 });
        b.box(sx, 2.65, 1.2, 0.24, 0.8, 1.5, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      }
      return true;
    }

    case 'va12library': {
      // Belvedere garden terrace spanning between Vatican wings
      b.box(0, 0, 0, 12.6, 0.55, 10.4, 0x15803d);
      b.box(0, 0.55, 0, 11.4, 0.3, 7.6, 0xd6cfc2);
      // DOMENICO FONTANA'S 70 m SALONE SISTINO LIBRARY WING!
      const stucco = 0xfef3c7;
      const trav = 0xe7dcc8;
      const tile = 0xb45309;
      const gold = 0xfacc15;
      // Monumental long bridge-like Renaissance library hall with rusticated ground arcade
      b.box(0, 0.85, -0.8, 10.6, 2.0, 4.6, trav);
      for (const ax of [-3.6, -1.2, 1.2, 3.6]) {
        b.box(ax, 0.9, 1.45, 1.45, 1.55, 0.35, 0x44403c); // Ground courtyard arches
      }
      // Upper Salone Sistino double-aisled frescoed reading hall
      b.box(0, 2.85, -0.8, 10.4, 3.3, 4.4, stucco);
      // Rhythmic glowing Renaissance tall library windows & crimson-gold manuscript cutaway view!
      for (const wx of [-4.0, -2.0, 0, 2.0, 4.0]) {
        b.box(wx, 3.65, 1.42, 0.9, 1.75, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
        b.box(wx, 3.65, -3.02, 0.9, 1.75, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Ornamental gilded pediment frieze & twin frescoed gable pavilions
      b.box(0, 6.15, -0.8, 10.8, 0.45, 4.8, trav);
      b.box(0, 6.6, -0.8, 10.2, 1.05, 4.0, tile);
      b.box(0, 7.65, -0.8, 8.8, 0.65, 2.4, 0x9a3412);
      // Central illuminated Papal Library crest & rooftop cupola skylight
      b.box(0, 8.3, -0.8, 2.4, 0.95, 2.0, stucco);
      b.box(0, 8.5, 0.22, 1.1, 0.65, 0.18, gold, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      b.box(0, 9.25, -0.8, 1.5, 0.55, 1.5, tile);
      // Foreground gilded Codex Vaticanus display plinth & garden hedges
      b.box(0, 0.85, 3.1, 2.4, 0.75, 1.4, trav);
      b.box(0, 1.6, 3.1, 1.4, 0.35, 0.9, 0x991b1b);
      b.box(0, 1.88, 3.1, 1.1, 0.18, 0.7, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      return true;
    }

    // ==========================================
    // 🇦🇩 ANDORRA (+8)
    // ==========================================
    case 'ad12santcliment': {
      // Snow-dusted La Massana Pyrenean meadow & stone village path
      b.box(0, 0, 0, 12.0, 0.55, 10.8, 0x166534);
      b.box(-2.8, 0.55, -2.6, 5.4, 0.65, 4.8, 0xf1f5f9); // Alpine snow patch
      b.box(0.8, 0.52, 2.8, 6.4, 0.18, 2.4, 0x94a3b8); // Village granite cobble path
      // PYRENEAN GRANITE NAVE & SEMICIRCULAR APSE OF SANT CLIMENT DE PAL
      const granite = 0x78716c;
      const graniteDark = 0x57534e;
      const slate = 0x1e293b;
      b.box(1.1, 0.55, 0.0, 6.2, 3.2, 4.2, granite);
      b.box(4.4, 0.55, 0.0, 1.6, 2.5, 2.8, graniteDark); // Semicircular Lombard apse
      b.box(1.1, 3.75, 0.0, 6.6, 0.95, 4.6, slate);
      b.box(1.1, 4.7, 0.0, 5.8, 0.8, 2.8, 0x334155);
      // Snow lining along slate eaves & timber entry porch
      b.box(1.1, 5.45, 0.0, 5.2, 0.25, 1.3, 0xf8fafc);
      b.box(1.2, 0.55, 2.4, 2.6, 1.9, 1.1, 0x78350f);
      b.box(1.2, 2.45, 2.4, 2.9, 0.45, 1.3, slate);
      b.box(1.2, 0.75, 2.98, 0.95, 1.45, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // ICONIC 3-STORY SQUARE LOMBARD-ROMANESQUE BELL TOWER WITH GEMINADES!
      b.box(-2.6, 0.55, -0.6, 2.7, 8.2, 2.7, granite);
      // Three vertical stories of twin arched mullioned belfry windows
      for (const wy of [3.2, 5.1, 6.95]) {
        b.box(-2.6, wy, 0.78, 0.55, 0.95, 0.18, 0x0f172a);
        b.box(-3.25, wy, 0.78, 0.45, 0.95, 0.18, 0x0f172a);
        b.box(-1.95, wy, 0.78, 0.45, 0.95, 0.18, 0x0f172a);
        b.box(-2.6, wy + 1.05, 0.78, 2.8, 0.2, 2.8, graniteDark); // Lombard frieze band
      }
      // Steep pyramidal blue-black slate tower cap
      b.box(-2.6, 8.75, -0.6, 2.9, 0.85, 2.9, slate);
      b.box(-2.6, 9.6, -0.6, 1.85, 0.9, 1.85, 0x0f172a);
      b.box(-2.6, 10.5, -0.6, 0.85, 0.75, 0.85, slate);
      b.box(-2.6, 11.25, -0.6, 0.2, 0.75, 0.2, 0xfacc15);
      return true;
    }

    case 'ad12comapedrosa': {
      // High-altitude glacial cirque base in Coma Pedrosa Natural Park
      b.box(0, 0, 0, 12.4, 0.55, 11.6, 0x334155);
      // Crystal-blue glacial Estany Negre tarn cradled in the foreground cirque!
      b.box(-1.5, 0.55, 2.7, 6.2, 0.26, 3.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.4, opacity: 0.9 });
      b.box(-1.5, 0.65, 2.7, 3.8, 0.18, 2.1, 0x38bdf8, { opacity: 0.78 });
      // DRAMATIC 2,942 m PYRAMIDAL SLATE-AND-SNOW SUMMIT OF PIC DE COMA PEDROSA!
      const slate = 0x475569;
      const slateDark = 0x1e293b;
      const snow = 0xf8fafc;
      // Broad stepped glacial massif base & shoulder ridges
      b.box(0.0, 0.55, -1.7, 10.6, 2.0, 6.2, slateDark);
      b.box(-0.3, 2.55, -1.9, 8.4, 2.1, 4.9, slate);
      b.box(-0.2, 4.65, -2.1, 6.0, 2.1, 3.8, slateDark);
      b.box(-0.1, 6.75, -2.2, 4.0, 2.0, 2.7, snow);
      b.box(0.0, 8.75, -2.2, 2.3, 1.85, 1.8, snow);
      b.box(0.0, 10.6, -2.2, 1.0, 1.15, 0.95, 0xffffff); // Highest point in Andorra!
      // Secondary jagged western arête ridge & snow couloirs
      b.box(-4.1, 2.55, -0.4, 2.8, 2.8, 3.0, slate);
      b.box(-4.1, 5.35, -0.4, 1.7, 1.4, 1.8, snow);
      b.box(3.8, 2.55, -1.0, 2.6, 2.3, 2.8, slate);
      b.box(0.8, 4.2, -0.2, 1.4, 2.6, 0.65, snow); // Sunlit snow couloir streak
      // COZY STONE REFUGI DE COMAPEDROSA WITH BRIGHT RED ROOF!
      b.box(3.4, 0.55, 2.9, 2.9, 1.65, 2.2, 0x94a3b8);
      b.box(3.4, 2.2, 2.9, 3.3, 0.85, 2.5, 0xdc2626); // Iconic red alpine refuge roof
      b.box(3.4, 1.1, 4.04, 0.85, 0.72, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(2.3, 0.55, 3.4, 0.2, 1.2, 0.2, 0xd6d3d1); // Trail sign post
      return true;
    }

    case 'ad12tristaina': {
      // Razor-edged Peyreguils alpine summit ridge at 2,701 m & Tristaina Lake far below
      b.box(0, 0, 0, 12.2, 0.55, 11.2, 0x1e293b);
      b.box(3.4, 0.55, 3.0, 4.0, 0.22, 3.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.45, opacity: 0.88 });
      // Steep rocky alpine summit peak anchoring the cantilevered ring
      b.box(-1.6, 0.55, -1.4, 7.6, 2.4, 6.2, 0x475569);
      b.box(-2.0, 2.95, -1.6, 5.6, 2.2, 4.6, 0x64748b);
      b.box(-2.4, 5.15, -1.8, 3.4, 1.4, 3.0, 0xf1f5f9); // Snow crest on Peyreguils
      // Steel cliffside support piers anchoring the floating ring
      b.box(-0.6, 4.8, 0.4, 0.7, 1.6, 0.7, 0x334155);
      b.box(-2.3, 5.1, -0.4, 0.7, 1.3, 0.7, 0x334155);
      // ICONIC 25 m SUSPENDED CIRCULAR STEEL RING OF MIRADOR SOLAR DE TRISTAINA!
      const steel = 0xcbd5e1;
      const rail = 0xf59e0b;
      const ringRadius = 3.7;
      const cx = 0.6;
      const cz = 0.4;
      const ringY = 6.2;
      const segs = 16;
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const rx = cx + Math.cos(a) * ringRadius;
        const rz = cz + Math.sin(a) * ringRadius;
        b.box(rx, ringY, rz, 1.25, 0.45, 1.25, steel);
        b.box(rx, ringY + 0.45, rz, 1.05, 0.22, 1.05, i % 4 === 0 ? rail : 0x94a3b8);
      }
      // Suspended interior observation grid beams
      b.box(cx, ringY + 0.1, cz, 7.0, 0.24, 0.42, 0x64748b);
      b.box(cx, ringY + 0.1, cz, 0.42, 0.24, 7.0, 0x64748b);
      // TOWERING 27 m ANGLED SOLAR GNOMON NEEDLE RISING THROUGH THE RING!
      for (let s = 0; s < 10; s++) {
        b.box(cx - 0.5 + s * 0.28, ringY + 0.35 + s * 0.62, cz - 0.3 + s * 0.12, 0.42, 0.75, 0.42, s === 9 ? 0xfacc15 : 0xe2e8f0,
          s === 9 ? { emissive: 0xf59e0b, emissiveIntensity: 0.9 } : undefined
        );
      }
      return true;
    }

    case 'ad12santacoloma': {
      // Sunlit Valira Valley terraced green lawn & stone church yard
      b.box(0, 0, 0, 12.0, 0.55, 10.8, 0x15803d);
      b.box(0, 0.55, 0.4, 9.6, 0.35, 7.8, 0xa8a29e);
      // 9TH-CENTURY PRE-ROMANESQUE FIELDSTONE NAVE & RECTANGULAR APSE
      const stone = 0x78716c;
      const stoneWarm = 0xa8a29e;
      const slate = 0x1e293b;
      b.box(-1.5, 0.9, 0.0, 5.6, 3.1, 4.0, stone);
      b.box(-4.6, 0.9, 0.0, 1.5, 2.4, 2.4, stoneWarm); // Pre-Romanesque square apse
      b.box(-1.5, 4.0, 0.0, 6.0, 1.0, 4.4, slate);
      b.box(-1.5, 5.0, 0.0, 5.2, 0.75, 2.4, 0x334155);
      // Warm glowing horseshoe-arched portal & backlit video-mapped fresco glow
      b.box(-1.5, 1.1, 2.02, 1.2, 1.75, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(-4.6, 1.75, 1.22, 0.55, 0.85, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
      // ANDORRA'S ONLY CYLINDRICAL 4-STORY ROMANESQUE BELL TOWER!
      const tx = 2.6;
      const tz = -0.3;
      // Stacked crossed shafts forming a clean round tower cylinder
      b.box(tx, 0.9, tz, 2.7, 7.8, 2.0, stoneWarm);
      b.box(tx, 0.9, tz, 2.0, 7.8, 2.7, stone);
      // Four graceful vertical tiers of paired arched Lombard windows
      for (const wy of [2.7, 4.2, 5.7, 7.2]) {
        b.box(tx - 0.35, wy, tz + 1.36, 0.38, 0.75, 0.15, 0x0f172a);
        b.box(tx + 0.35, wy, tz + 1.36, 0.38, 0.75, 0.15, 0x0f172a);
        b.box(tx + 1.36, wy, tz, 0.15, 0.75, 0.55, 0x0f172a);
      }
      // Conical dark-slate tower cap
      b.box(tx, 8.7, tz, 2.8, 0.8, 2.8, slate);
      b.box(tx, 9.5, tz, 1.9, 0.85, 1.9, 0x0f172a);
      b.box(tx, 10.35, tz, 0.95, 0.8, 0.95, slate);
      b.box(tx, 11.15, tz, 0.22, 0.75, 0.22, 0xfacc15);
      // Pyrenean cypress trees framing the churchyard
      for (const [cx, cz] of [
        [-4.8, 3.4],
        [4.8, 3.2],
      ]) {
        b.box(cx, 0.55, cz, 0.32, 1.2, 0.32, 0x78350f);
        b.box(cx, 1.6, cz, 1.15, 2.3, 1.15, 0x166534);
      }
      return true;
    }

    case 'ad12margineda': {
      // Rushing turquoise Gran Valira river gorge between mossy Pyrenean banks
      b.box(0, 0, 0, 12.6, 0.45, 10.4, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.35 });
      b.box(0, 0.45, 1.8, 4.2, 0.16, 6.2, 0xbae6fd, { opacity: 0.75 }); // Frothy whitewater rapids
      // Rocky granite riverbanks on left & right
      b.box(-4.8, 0.45, 0, 3.2, 1.5, 9.8, 0x57534e);
      b.box(4.8, 0.45, 0, 3.2, 1.5, 9.8, 0x57534e);
      b.box(-4.8, 1.95, -2.5, 3.0, 0.5, 4.2, 0x15803d);
      b.box(4.8, 1.95, -2.5, 3.0, 0.5, 4.2, 0x15803d);
      // ICONIC 14TH-CENTURY HUMPED SINGLE-ARCH STONE BRIDGE (PONT DE LA MARGINEDA)!
      const granite = 0xa8a29e;
      const tuff = 0xd6cfc2;
      const parapet = 0x78716c;
      // Stepped semicircular arch vault & sloped donkey-back roadway
      const cols: [number, number, number][] = [
        [-4.5, 1.8, 2.6],
        [-3.4, 1.6, 3.5],
        [-2.3, 2.9, 4.4],
        [-1.2, 3.9, 5.1],
        [0.0, 4.3, 5.4],
        [1.2, 3.9, 5.1],
        [2.3, 2.9, 4.4],
        [3.4, 1.6, 3.5],
        [4.5, 1.8, 2.6],
      ];
      for (const [bx, archBottom, deckTop] of cols) {
        const h = deckTop - archBottom;
        b.box(bx, archBottom, 0, 1.18, h, 2.5, Math.abs(bx) < 2.6 ? tuff : granite);
        // Low stone bridge parapets on front & back edges
        b.box(bx, deckTop, 1.1, 1.18, 0.68, 0.28, parapet);
        b.box(bx, deckTop, -1.1, 1.18, 0.68, 0.28, parapet);
      }
      // Solid abutment piers rooted in the rocky banks
      b.box(-3.6, 0.45, 0, 1.6, 1.8, 2.8, parapet);
      b.box(3.6, 0.45, 0, 1.6, 1.8, 2.8, parapet);
      // Commemorative mountain sculpture & tall Pyrenean pines
      b.box(4.8, 2.45, 2.8, 0.7, 1.8, 0.7, 0xd6d3d1);
      for (const [tx, tz] of [
        [-5.1, -3.4],
        [5.0, -3.2],
        [-4.9, 3.2],
      ]) {
        b.box(tx, 1.95, tz, 0.34, 1.4, 0.34, 0x78350f);
        b.box(tx, 3.1, tz, 1.6, 2.1, 1.6, 0x166534);
      }
      return true;
    }

    case 'ad12meritxell': {
      // Rugged Canillo mountain terrace & Bofill's signature black-and-white checkered cloister plaza
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x334155);
      b.box(0, 0.55, 1.4, 9.6, 0.25, 6.8, 0xf8fafc);
      for (const cx of [-3.2, -1.0, 1.2, 3.4]) {
        b.box(cx, 0.58, 2.6, 1.0, 0.24, 1.2, 0x1e293b);
        b.box(cx - 0.8, 0.58, 0.8, 1.0, 0.24, 1.2, 0x1e293b);
      }
      // Reflective cloister mirror pool
      b.box(0.5, 0.62, 3.8, 4.4, 0.22, 1.5, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.4, opacity: 0.88 });
      // RICARDO BOFILL'S POSTMODERN SANCTUARY OF MERITXELL!
      const slate = 0x1e293b;
      const white = 0xffffff;
      const copper = 0x0d9488; // Oxidized verdigris-copper roofs
      const copperBright = 0x14b8a6;
      // Dark-slate main sanctuary nave & soaring verdigris-copper gable roof
      b.box(-0.6, 0.8, -2.5, 7.8, 3.9, 3.6, slate);
      b.box(-0.6, 4.7, -2.5, 8.2, 1.25, 4.0, copper);
      b.box(-0.6, 5.95, -2.5, 6.8, 0.9, 2.4, copperBright);
      // Tall white-trimmed copper-capped bell tower (campanile)
      b.box(-3.6, 0.8, -2.6, 2.3, 7.2, 2.3, slate);
      b.box(-3.6, 2.2, -1.42, 0.9, 4.6, 0.2, white); // Bold vertical white modernist rib
      b.box(-3.6, 8.0, -2.6, 2.6, 1.15, 2.6, copper);
      b.box(-3.6, 9.15, -2.6, 1.5, 0.95, 1.5, copperBright);
      b.box(-3.6, 10.1, -2.6, 0.22, 0.85, 0.22, 0xfacc15);
      // SCULPTURAL WHITE GEOMETRIC POSTMODERN CLOISTER ARCHES framing the courtyard!
      for (const ax of [-2.8, -0.8, 1.2, 3.2]) {
        b.box(ax, 0.8, 0.4, 0.55, 2.8, 0.55, white);
      }
      b.box(0.2, 3.6, 0.4, 6.8, 0.55, 0.7, white);
      // Right white cloister gallery wing with glowing arched sanctuaries
      b.box(4.2, 0.8, 0.2, 1.4, 3.4, 5.8, white);
      b.box(4.2, 4.2, 0.2, 1.65, 0.85, 6.1, copper);
      b.box(-0.4, 1.6, -0.66, 1.8, 2.1, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'ad12tibetanbridge': {
      // Deep pine-forested V-shaped Vall del Riu mountain gorge!
      b.box(0, 0, 0, 12.6, 0.45, 9.6, 0x14532d);
      b.box(0, 0.45, 0, 2.6, 0.2, 9.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35 }); // Alpine stream at gorge floor
      // Steep opposing rocky mountain cliffs on left & right
      const rock = 0x57534e;
      const rockLight = 0x78716c;
      b.box(-4.8, 0.45, 0, 3.2, 5.2, 8.6, rock);
      b.box(-5.2, 5.65, 0, 2.4, 1.2, 7.6, 0x15803d);
      b.box(4.8, 0.45, 0, 3.2, 5.2, 8.6, rock);
      b.box(5.2, 5.65, 0, 2.4, 1.2, 7.6, 0x15803d);
      b.box(-3.2, 0.45, -1.8, 1.4, 3.2, 4.2, rockLight);
      b.box(3.2, 0.45, 1.8, 1.4, 3.2, 4.2, rockLight);
      // TWIN DARK-STEEL A-FRAME ANCHOR PYLONS AT BOTH CLIFF EDGES!
      const steel = 0x1e293b;
      const cable = 0xcbd5e1;
      for (const px of [-4.1, 4.1]) {
        b.box(px, 5.65, -1.1, 0.48, 3.6, 0.48, steel);
        b.box(px, 5.65, 1.1, 0.48, 3.6, 0.48, steel);
        b.box(px, 8.95, 0, 0.55, 0.45, 2.7, 0xea580c); // High-visibility alpine safety crossbeam
      }
      // SWEEPING 603 m CATENARY SUSPENSION DECK & HIGH-TENSION CABLES ACROSS THE CHASM!
      for (let i = -4; i <= 4; i++) {
        const bx = i * 0.92;
        const sag = (1 - (i * i) / 16) * 1.15;
        const deckY = 6.2 - sag;
        // Narrow grated steel pedestrian skywalk
        b.box(bx, deckY, 0, 0.94, 0.22, 1.15, 0x94a3b8);
        // Glowing safety LED handrail strips & upper catenary suspension cables
        b.box(bx, deckY + 0.72, 0.62, 0.94, 0.16, 0.14, cable);
        b.box(bx, deckY + 0.72, -0.62, 0.94, 0.16, 0.14, cable);
        // Upper sweeping main cables dropping from the 9.1 m pylon peaks
        const cableY = 8.95 - (1 - (i * i) / 16) * 2.05;
        b.box(bx, cableY, 0.85, 0.95, 0.16, 0.16, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.45 });
        b.box(bx, cableY, -0.85, 0.95, 0.16, 0.16, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.45 });
        if (i % 2 === 0) {
          // Vertical suspender rods
          b.box(bx, deckY + 0.22, 0.72, 0.12, Math.max(0.4, cableY - deckY), 0.12, cable);
          b.box(bx, deckY + 0.22, -0.72, 0.12, Math.max(0.4, cableY - deckY), 0.12, cable);
        }
      }
      // Alpine pines clinging to the gorge slopes
      for (const [tx, ty, tz] of [
        [-4.9, 6.85, -2.8],
        [4.9, 6.85, -2.5],
        [-2.0, 0.45, 3.2],
        [2.2, 0.45, -3.1],
      ]) {
        b.box(tx, ty, tz, 0.3, 1.0, 0.3, 0x78350f);
        b.box(tx, ty + 0.85, tz, 1.25, 1.75, 1.25, 0x166534);
      }
      return true;
    }

    case 'ad12santcerni': {
      // Steep Valira Valley green lower slope & dramatic sheer rocky limestone bluff!
      b.box(0, 0, 0, 12.0, 0.55, 11.2, 0x15803d);
      const cliff = 0x78716c;
      const cliffLight = 0xa8a29e;
      // Stepped cantilevered crag rising dramatically above Sant Julià de Lòria
      b.box(-0.6, 0.55, -0.8, 8.8, 2.0, 7.6, cliff);
      b.box(-0.8, 2.55, -1.1, 7.2, 1.8, 6.2, cliffLight);
      b.box(-1.0, 4.35, -1.3, 5.8, 1.1, 5.0, cliff);
      // 1050 CE ROMANESQUE CLIFFSIDE CHAPEL OF SANT CERNI DE NAGOL!
      const fieldstone = 0xb8a996;
      const slate = 0x1e293b;
      b.box(-1.1, 5.45, -1.4, 4.4, 2.4, 3.0, fieldstone);
      b.box(1.4, 5.45, -1.4, 1.15, 1.9, 2.0, 0xa8a29e); // Semicircular apse cantilevered over edge
      b.box(-1.1, 7.85, -1.4, 4.8, 0.75, 3.4, slate);
      b.box(-1.1, 8.6, -1.4, 4.2, 0.55, 1.8, 0x334155);
      // SIGNATURE TWIN-ARCHED PYRENEAN BELL-GABLE (ESPADANYA) ON WESTERN GABLE!
      b.box(-3.1, 7.85, -1.4, 0.65, 2.5, 2.3, fieldstone);
      b.box(-3.1, 8.5, -1.9, 0.72, 0.95, 0.55, 0x0f172a); // Bell arch 1
      b.box(-3.1, 8.5, -0.9, 0.72, 0.95, 0.55, 0x0f172a); // Bell arch 2
      b.box(-3.1, 8.75, -1.9, 0.35, 0.35, 0.3, 0xd97706); // Hanging bronze bell 1
      b.box(-3.1, 8.75, -0.9, 0.35, 0.35, 0.3, 0xd97706); // Hanging bronze bell 2
      b.box(-3.1, 10.35, -1.4, 0.75, 0.45, 2.5, slate);
      // Warm arched entrance door & hillside trail steps
      b.box(-1.1, 5.65, 0.14, 0.95, 1.4, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(2.5, 0.55, 3.2, 2.2, 0.85, 2.4, 0x94a3b8);
      b.box(3.8, 0.55, -2.5, 0.35, 1.5, 0.35, 0x78350f);
      b.box(3.8, 2.0, -2.5, 1.6, 2.2, 1.6, 0x166534);
      return true;
    }

    // ==========================================
    // 🇸🇲 SAN MARINO (+8)
    // ==========================================
    case 'sm12portasf': {
      // Sloped cobbled approach ramp climbing into UNESCO Città di San Marino
      b.box(0, 0, 0, 12.2, 0.55, 10.6, 0x94a3b8);
      b.box(0, 0.55, 2.4, 4.4, 0.25, 4.4, 0xcbd5e1);
      // FORTIFIED 1361 LIMESTONE GATEHOUSE OF PORTA SAN FRANCESCO!
      const stone = 0xd6cfc2;
      const stoneWarm = 0xe7dcc8;
      const roof = 0xb45309;
      // Stepped flanking defensive curtain rampart walls
      b.box(-4.2, 0.55, -0.4, 3.6, 4.2, 2.4, stone);
      b.box(4.2, 0.55, -0.4, 3.6, 4.9, 2.4, stone);
      // Rampart crenellations
      for (const mx of [-5.4, -4.2, -3.0, 3.0, 4.2, 5.4]) {
        const my = mx < 0 ? 4.75 : 5.45;
        b.box(mx, my, 0.5, 0.65, 0.65, 0.5, stoneWarm);
      }
      // Central monumental fortified gatehouse tower with deep vaulted portal!
      b.box(-1.9, 0.55, -0.3, 1.7, 6.4, 3.4, stoneWarm);
      b.box(1.9, 0.55, -0.3, 1.7, 6.4, 3.4, stoneWarm);
      b.box(0, 4.15, -0.3, 5.6, 3.1, 3.5, stoneWarm);
      b.box(0, 0.6, -0.3, 2.1, 3.55, 3.1, 0x1c1917); // Deep shadowed medieval vaulted arch
      // Carved Sammarinese sky-blue & white heraldic coat of arms above the gate arch
      b.box(0, 4.75, 1.48, 1.25, 1.35, 0.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.4 });
      b.box(0, 5.05, 1.56, 0.85, 0.55, 0.14, 0xfacc15);
      // Glowing wrought-iron medieval wall lanterns flanking the portal
      for (const lx of [-1.55, 1.55]) {
        b.box(lx, 2.6, 1.5, 0.34, 0.55, 0.34, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      // Upper guardhouse battlements & terracotta tile cap
      for (const cx of [-2.1, -0.7, 0.7, 2.1]) {
        b.box(cx, 7.25, 1.2, 0.75, 0.75, 0.5, stone);
      }
      b.box(0, 7.25, -0.5, 4.6, 1.15, 2.8, roof);
      // Historic San Francesco chapel roof peeking behind the city gate
      b.box(3.5, 0.55, -3.5, 3.4, 3.6, 2.6, stoneWarm);
      b.box(3.5, 4.15, -3.5, 3.7, 0.9, 2.9, 0x9a3412);
      return true;
    }

    case 'sm12balestrieri': {
      // Sandy medieval tournament floor of Cava dei Balestrieri
      b.box(0, 0, 0, 12.2, 0.55, 11.2, 0xd6cfc2);
      b.box(0, 0.55, 1.2, 8.6, 0.2, 6.6, 0xfef3c7);
      // SHEER 24 m CARVED GOLDEN-CREAM MOUNT TITANO QUARRY CLIFF!
      const cliff = 0xe7dcc8;
      const cliffShade = 0xc9bba3;
      const cliffDark = 0xa8a29e;
      // U-shaped dramatic vertical carved quarry walls enclosing the arena
      b.box(0, 0.55, -3.7, 11.2, 7.4, 2.2, cliff);
      b.box(-4.8, 0.55, -1.0, 2.2, 6.2, 5.2, cliffShade);
      b.box(4.8, 0.55, -1.0, 2.2, 5.6, 5.2, cliffShade);
      // Chiseled horizontal rock strata & green scrub crowning the quarry rim
      b.box(0, 3.2, -2.55, 10.0, 0.55, 0.45, cliffDark);
      b.box(0, 5.6, -2.55, 9.4, 0.55, 0.45, cliffShade);
      b.box(0, 7.95, -3.8, 10.6, 0.85, 2.4, 0x15803d);
      b.box(-4.8, 6.75, -1.0, 2.0, 0.75, 4.8, 0x166534);
      // Stepped wooden spectator bleachers along right flank
      b.box(3.1, 0.75, 1.4, 1.4, 0.7, 4.6, 0x92400e);
      b.box(3.9, 1.45, 1.4, 1.0, 0.7, 4.6, 0x78350f);
      // TRADITIONAL CROSSBOW ARCHERY TARGET (CORNIOLO) & BULLSEYE!
      b.box(-0.3, 0.75, -1.7, 1.7, 2.1, 0.65, 0x78350f); // Wooden target stand
      b.box(-0.3, 1.25, -1.32, 1.3, 1.3, 0.22, 0xfef3c7);
      b.box(-0.3, 1.5, -1.24, 0.75, 0.75, 0.16, 0xdc2626);
      b.box(-0.3, 1.72, -1.18, 0.32, 0.32, 0.14, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Crossbowmen's shooting bench in foreground
      b.box(-0.3, 0.75, 3.4, 3.8, 0.75, 0.85, 0x92400e);
      // FLUTTERING SKY-BLUE & WHITE SAMMARINESE MEDIEVAL BANNERS!
      for (const [fx, fz] of [
        [-3.2, 2.8],
        [-3.2, -0.4],
        [2.6, -1.6],
      ]) {
        b.box(fx, 0.75, fz, 0.18, 4.6, 0.18, 0xd6d3d1);
        b.box(fx + 0.55, 4.2, fz, 1.05, 0.6, 0.12, 0xffffff);
        b.box(fx + 0.55, 3.6, fz, 1.05, 0.6, 0.12, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      }
      return true;
    }

    case 'sm12serravalle': {
      // Green Romagna hilltop rising above northern Serravalle
      b.box(0, 0, 0, 12.2, 0.55, 11.2, 0x15803d);
      b.box(0, 0.55, -0.2, 9.8, 1.15, 8.8, 0x57534e); // Stone hilltop plinth
      // MALATESTA POLYGONAL RED-BRICK BASTION FORTRESS OF SERRAVALLE!
      const brick = 0xb91c1c;
      const brickWarm = 0xc2410c;
      const stone = 0xd6cfc2;
      // Battered sloped lower defensive curtain walls
      b.box(0.4, 1.7, 0.2, 7.6, 1.6, 6.2, brick);
      b.box(0.4, 3.3, 0.2, 6.8, 1.8, 5.4, brickWarm);
      // Courtyard interior & arched fortified drawbridge entrance portal
      b.box(0.4, 3.8, 0.2, 5.2, 0.35, 3.8, stone);
      b.box(0.8, 1.8, 3.2, 1.65, 2.25, 0.45, 0x1c1917);
      b.box(0.8, 1.2, 4.2, 1.75, 0.5, 2.2, 0x78350f); // Timber bridge ramp
      // Corner polygonal Malatesta bastion turret
      b.box(3.8, 1.7, 2.8, 2.2, 3.6, 2.2, brick);
      b.box(3.8, 5.3, 2.8, 2.4, 0.55, 2.4, stone);
      // TALL SQUARE GHIBELLINE WATCHTOWER KEEP WITH DOVETAIL CRENELLATIONS!
      b.box(-2.4, 1.7, -1.2, 3.1, 7.4, 3.1, brickWarm);
      b.box(-2.4, 8.75, -1.2, 3.45, 0.45, 3.45, stone); // Corbel gallery ledge
      // Ghibelline battlements crowning the watchtower
      for (const ox of [-1.25, 0, 1.25]) {
        b.box(-2.4 + ox, 9.2, 0.35, 0.65, 0.85, 0.45, brick);
        b.box(-2.4 + ox, 9.2, -2.75, 0.65, 0.85, 0.45, brick);
      }
      b.box(-2.4, 5.8, 0.38, 0.65, 1.1, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Slender Italian cypresses along the fortress slope
      for (const [cx, cz] of [
        [-4.9, 3.6],
        [4.9, -3.4],
      ]) {
        b.box(cx, 0.55, cz, 0.32, 1.0, 0.32, 0x78350f);
        b.box(cx, 1.5, cz, 0.9, 2.8, 0.9, 0x14532d);
      }
      return true;
    }

    case 'sm12stadium': {
      // Serravalle valley stadium grounds
      b.box(0, 0, 0, 13.0, 0.5, 10.6, 0x334155);
      // Sky-blue athletics oval track surrounding the vibrant emerald UEFA pitch!
      b.box(0, 0.5, 0, 10.4, 0.18, 6.8, 0x0284c7);
      b.box(0, 0.56, 0, 8.6, 0.2, 5.2, 0x16a34a);
      // Crisp white touchlines, halfway line & penalty boxes
      b.box(0, 0.66, 0, 0.16, 0.12, 5.0, 0xffffff);
      b.box(0, 0.66, 0, 1.2, 0.12, 1.2, 0xffffff);
      b.box(0, 0.68, 0, 0.85, 0.12, 0.85, 0x16a34a);
      b.box(-3.6, 0.66, 0, 1.1, 0.12, 2.4, 0xffffff);
      b.box(3.6, 0.66, 0, 1.1, 0.12, 2.4, 0xffffff);
      // SWEEPING CURVED WHITE CANTILEVERED ROOF GRANDSTANDS (North & South)!
      const white = 0xf8fafc;
      const blueSeat = 0x2563eb;
      for (const side of [-1, 1]) {
        const gz = side * 3.7;
        // Tiered blue-and-white national seating bowl
        b.box(0, 0.65, gz, 9.2, 1.15, 2.0, 0xcbd5e1);
        b.box(0, 1.8, gz + side * 0.35, 9.0, 1.15, 1.35, blueSeat);
        b.box(0, 2.95, gz + side * 0.65, 8.8, 0.85, 0.85, white);
        // Sculpted cantilevered white canopy roof curving out over spectators
        b.box(0, 3.85, gz + side * 0.1, 9.8, 0.38, 2.6, white);
        b.box(0, 4.23, gz + side * 0.25, 8.0, 0.3, 1.9, 0xe2e8f0);
      }
      // East & West end seating banks & glowing international LED scoreboard!
      b.box(-5.3, 0.65, 0, 1.35, 1.55, 5.4, 0xcbd5e1);
      b.box(5.3, 0.65, 0, 1.35, 1.55, 5.4, 0xcbd5e1);
      b.box(5.3, 2.2, 0, 0.45, 1.35, 3.2, 0x0f172a);
      b.box(5.05, 2.35, 0, 0.14, 0.95, 2.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.75 });
      // FOUR TOWERING CORNER FLOODLIGHT PYLONS BLAZING BRIGHT WHITE-GOLD!
      for (const [fx, fz] of [
        [-5.4, -3.9],
        [5.4, -3.9],
        [-5.4, 3.9],
        [5.4, 3.9],
      ]) {
        b.box(fx, 0.5, fz, 0.42, 6.8, 0.42, 0x94a3b8);
        b.box(fx, 7.3, fz, 1.25, 0.85, 0.55, 0xfef9c3, { emissive: 0xfef08a, emissiveIntensity: 1.1 });
      }
      return true;
    }

    case 'sm12montegiardino': {
      // Sunlit terraced Romagna ridge rising steeply toward Montegiardino village
      b.box(0, 0, 0, 12.2, 0.55, 11.2, 0x15803d);
      b.box(0, 0.55, -0.5, 9.8, 1.1, 8.6, 0x166534);
      b.box(-0.4, 1.65, -1.2, 7.8, 1.1, 6.4, 0x78716c); // Medieval stone hilltown retaining wall
      // ARCHED MEDIEVAL VILLAGE STONE GATEWAY IN FOREGROUND
      const honey = 0xe7dcc8;
      const warm = 0xfef3c7;
      const terra = 0xc2410c;
      const terraDark = 0x9a3412;
      b.box(1.4, 1.65, 2.2, 3.2, 2.4, 1.1, honey);
      b.box(1.4, 1.75, 2.2, 1.15, 1.55, 1.25, 0x1c1917);
      // CLUSTERED HONEY-LIMESTONE TERRACED COTTAGES WITH TERRACOTTA ROOFS!
      b.box(-2.8, 2.75, 0.8, 2.8, 2.2, 2.4, warm);
      b.box(-2.8, 4.95, 0.8, 3.1, 0.85, 2.7, terra);
      b.box(2.2, 2.75, -0.4, 3.0, 2.5, 2.6, honey);
      b.box(2.2, 5.25, -0.4, 3.3, 0.9, 2.9, terraDark);
      b.box(0.2, 2.75, -2.6, 3.6, 2.9, 2.4, warm);
      b.box(0.2, 5.65, -2.6, 3.9, 1.0, 2.7, terra);
      // Warm glowing village cottage windows
      b.box(-2.8, 3.55, 2.02, 0.6, 0.65, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(2.2, 3.85, 0.92, 0.65, 0.7, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // GRACEFUL SAN LORENZO PARISH BELL TOWER CROWNING THE VILLAGE!
      b.box(-1.6, 2.75, -2.3, 1.85, 6.2, 1.85, honey);
      b.box(-1.6, 7.5, -1.35, 0.75, 0.95, 0.18, 0x1e293b); // Belfry arch
      b.box(-1.6, 8.95, -2.3, 2.1, 0.85, 2.1, terra);
      b.box(-1.6, 9.8, -2.3, 1.15, 0.8, 1.15, terraDark);
      b.box(-1.6, 10.6, -2.3, 0.2, 0.75, 0.2, 0xfacc15);
      // Olive & cypress trees framing Montegiardino's ridge
      for (const [cx, cz] of [
        [-4.9, 2.8],
        [4.8, 2.6],
        [4.7, -3.2],
      ]) {
        b.box(cx, 0.55, cz, 0.3, 1.1, 0.3, 0x78350f);
        b.box(cx, 1.55, cz, 1.1, 2.4, 1.1, 0x14532d);
      }
      return true;
    }

    case 'sm12torraccia': {
      // Domagnano olive-grove ridge & drystone terrace facing the Adriatic
      b.box(0, 0, 0, 12.0, 0.55, 11.0, 0x4d7c0f);
      b.box(0, 0.55, -0.3, 8.6, 1.0, 7.8, 0x78716c);
      b.box(0, 1.55, -0.3, 7.2, 0.5, 6.4, 0xa8a29e);
      // 11TH-CENTURY TAPERED LIMESTONE FRONTIER WATCHTOWER (TORRACCIA / MONTELUPO)!
      const stone = 0xd6cfc2;
      const stoneWeathered = 0xa8a29e;
      // Stepped battered frontier keep tapering gracefully upward
      b.box(-0.6, 2.05, -0.4, 3.8, 2.5, 3.8, stoneWeathered);
      b.box(-0.6, 4.55, -0.4, 3.3, 2.8, 3.3, stone);
      b.box(-0.6, 7.35, -0.4, 3.0, 2.2, 3.0, stoneWeathered);
      // Arrow-slit embrasures & glowing signal-beacon hearth at top
      b.box(-0.6, 5.4, 1.28, 0.34, 1.0, 0.16, 0x1c1917);
      b.box(1.08, 6.2, -0.4, 0.16, 0.9, 0.34, 0x1c1917);
      // Weathered medieval crenellations & warning beacon brazier
      for (const ox of [-1.15, 0, 1.15]) {
        b.box(-0.6 + ox, 9.55, 0.9, 0.65, 0.72, 0.45, stone);
        b.box(-0.6 + ox, 9.55, -1.7, 0.65, 0.72, 0.45, stone);
      }
      b.box(-0.6, 9.6, -0.4, 0.75, 0.65, 0.75, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 }); // Signal fire!
      // Attached medieval stone guardhouse with terracotta roof
      b.box(2.1, 2.05, 0.5, 2.3, 2.3, 2.6, stone);
      b.box(2.1, 4.35, 0.5, 2.6, 0.75, 2.9, 0xb45309);
      b.box(2.1, 2.4, 1.84, 0.65, 1.1, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Silver-green Domagnano olive trees around the terrace
      for (const [ox, oz] of [
        [-4.2, 3.2],
        [4.2, 3.0],
        [-4.4, -2.8],
        [4.3, -2.6],
      ]) {
        b.box(ox, 0.55, oz, 0.34, 1.25, 0.34, 0x78350f);
        b.box(ox, 1.7, oz, 1.75, 1.35, 1.75, 0x65a30d);
      }
      return true;
    }

    case 'sm12faetano': {
      // Verdant Marano Valley basin cradling San Marino's sole lake (Lago di Faetano)!
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x15803d);
      // Shimmering emerald-turquoise freshwater lake
      b.box(0.4, 0.45, 0.8, 8.6, 0.25, 6.6, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.35, opacity: 0.92 });
      b.box(0.6, 0.54, 0.9, 6.2, 0.2, 4.4, 0x38bdf8, { opacity: 0.72 });
      // Rolling green Apennine foothill bank along the back shore
      b.box(-0.5, 0.55, -3.7, 11.2, 1.5, 2.8, 0x166534);
      b.box(-3.6, 2.05, -4.0, 4.8, 1.1, 2.2, 0x15803d);
      // RUSTIC TIMBER FISHING PIER EXTENDING OVER THE LAKE!
      const timber = 0x92400e;
      const woodLight = 0xb45309;
      b.box(-2.4, 0.82, 1.0, 4.8, 0.25, 1.35, woodLight);
      for (const px of [-4.0, -2.4, -0.8]) {
        b.box(px, 0.45, 0.45, 0.24, 0.65, 0.24, timber);
        b.box(px, 0.45, 1.55, 0.24, 0.65, 0.24, timber);
      }
      // CHARMING SHINGLED WOODEN LAKESIDE GAZEBO PAVILION
      b.box(-3.6, 0.55, -1.9, 3.0, 0.4, 3.0, 0xa8a29e);
      for (const [gx, gz] of [
        [-4.8, -3.1],
        [-2.4, -3.1],
        [-4.8, -0.7],
        [-2.4, -0.7],
      ]) {
        b.box(gx, 0.95, gz, 0.26, 2.1, 0.26, timber);
      }
      b.box(-3.6, 3.05, -1.9, 3.6, 0.65, 3.6, 0xb45309);
      b.box(-3.6, 3.7, -1.9, 2.2, 0.55, 2.2, 0x9a3412);
      b.box(-3.6, 2.5, -1.9, 0.45, 0.45, 0.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 }); // Warm lantern
      // Tiny wooden rowboat floating on the mirror-calm water
      b.box(2.3, 0.72, 1.7, 1.85, 0.35, 0.85, 0xd97706);
      b.box(2.3, 0.9, 1.7, 1.3, 0.22, 0.55, 0xfef3c7);
      // Swaying weeping willows trailing over the shoreline
      for (const [wx, wz] of [
        [4.5, -2.6],
        [4.4, 3.4],
        [-4.6, 3.5],
      ]) {
        b.box(wx, 0.55, wz, 0.4, 1.7, 0.4, 0x78350f);
        b.box(wx, 2.1, wz, 2.2, 1.8, 2.2, 0x22c55e);
        b.box(wx, 1.35, wz, 2.4, 0.9, 2.4, 0x16a34a);
      }
      return true;
    }

    case 'sm12acquaviva': {
      // Wooded Monte Cerreto western reserve & crystal spring basin
      b.box(0, 0, 0, 12.2, 0.55, 11.2, 0x14532d);
      b.box(0.5, 0.48, 2.8, 5.2, 0.26, 3.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.4, opacity: 0.9 });
      // TIERED PALE LIMESTONE CLIFF BLUFF OF RUPE DI ACQUAVIVA!
      const limestone = 0xe7dcc8;
      const cliffShade = 0xc9bba3;
      const cliffDark = 0x78716c;
      b.box(-0.3, 0.55, -2.2, 9.6, 2.6, 5.0, cliffDark);
      b.box(-0.5, 3.15, -2.6, 8.0, 2.5, 4.0, cliffShade);
      b.box(-0.6, 5.65, -2.9, 6.2, 2.0, 3.0, limestone);
      b.box(-0.6, 7.65, -3.1, 5.2, 0.75, 2.6, 0x15803d); // Forested bluff crest
      // FOAMING SACRED "LIVING WATER" SPRING CASCADE TUMBLING DOWN THE CLIFF!
      b.box(0.6, 4.2, -0.6, 1.25, 2.2, 0.5, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.5, opacity: 0.88 });
      b.box(0.6, 2.0, 0.1, 1.45, 2.3, 0.55, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.55, opacity: 0.88 });
      b.box(0.6, 0.72, 1.0, 1.9, 0.42, 1.1, 0xe0f2fe, { opacity: 0.85 }); // White splash foam!
      // STONE SAINT MARINUS VOTIVE SHRINE NESTLED BESIDE THE SPRING!
      b.box(-2.4, 0.55, 1.6, 2.4, 2.5, 2.0, limestone);
      b.box(-2.4, 3.05, 1.6, 2.7, 0.7, 2.3, 0xb45309);
      b.box(-2.4, 1.1, 2.62, 0.95, 1.35, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 }); // Votive candle glow
      b.box(-2.4, 3.75, 1.6, 0.2, 0.75, 0.2, 0xfacc15);
      // Tall Monte Cerreto pine trees crowning and flanking the bluff
      for (const [px, py, pz] of [
        [-2.4, 8.4, -3.0],
        [1.2, 8.4, -3.2],
        [4.5, 0.55, 1.6],
        [-4.8, 0.55, 3.2],
      ]) {
        b.box(px, py, pz, 0.34, 1.3, 0.34, 0x78350f);
        b.box(px, py + 1.15, pz, 1.55, 2.1, 1.55, 0x166534);
      }
      return true;
    }

    // ==========================================
    // 🇱🇮 LIECHTENSTEIN (+8)
    // ==========================================
    case 'li12stflorin': {
      // Vaduz pedestrian Städtle cathedral plaza
      b.box(0, 0, 0, 12.2, 0.5, 11.4, 0x94a3b8);
      b.box(0, 0.5, 2.6, 8.4, 0.18, 3.6, 0xcbd5e1);
      // FRIEDRICH VON SCHMIDT'S NEO-GOTHIC CATHEDRAL OF ST. FLORIN!
      const sandstone = 0xd6cfc2;
      const trim = 0xe7e5e4;
      const slate = 0x334155;
      const copper = 0x10b981; // Iconic oxidized green-copper spire!
      const copperDark = 0x059669;
      // Pointed Neo-Gothic nave & choir
      b.box(0, 0.5, -1.2, 5.2, 4.1, 7.2, sandstone);
      b.box(0, 4.6, -1.2, 5.6, 1.1, 7.5, slate);
      b.box(0, 5.7, -1.2, 4.0, 0.85, 7.0, 0x1e293b);
      // Buttresses & glowing stained-glass Gothic lancets
      for (const bz of [-3.6, -1.8, 0.0, 1.6]) {
        b.box(-2.85, 0.5, bz, 0.5, 3.6, 0.45, trim);
        b.box(2.85, 0.5, bz, 0.5, 3.6, 0.45, trim);
        b.box(-2.62, 1.75, bz + 0.7, 0.16, 1.7, 0.5, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.6 });
        b.box(2.62, 1.75, bz + 0.7, 0.16, 1.7, 0.5, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // SOARING 60 m SANDSTONE WEST BELFRY & SLENDER GREEN-COPPER NEEDLE SPIRE!
      b.box(0, 0.5, 2.75, 2.6, 7.4, 2.6, sandstone);
      b.box(0, 0.75, 4.08, 1.15, 1.85, 0.18, 0x451a03); // Pointed Gothic main portal
      b.box(0, 3.5, 4.08, 1.15, 1.15, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 }); // Rose window
      b.box(0, 6.2, 4.08, 0.85, 0.85, 0.16, 0x1e293b); // Golden-rimmed tower clock
      b.box(0, 6.35, 4.14, 0.5, 0.5, 0.12, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      // Slender green-copper needle spire piercing the sky!
      b.box(0, 7.9, 2.75, 2.2, 1.4, 2.2, copperDark);
      b.box(0, 9.3, 2.75, 1.45, 1.8, 1.45, copper);
      b.box(0, 11.1, 2.75, 0.78, 1.85, 0.78, copperDark);
      b.box(0, 12.95, 2.75, 0.35, 1.25, 0.35, copper);
      b.box(0, 14.2, 2.75, 0.18, 0.85, 0.18, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      // Adjacent Princely Crypt pavilion & green hedges
      b.box(4.2, 0.5, -1.8, 2.0, 2.1, 2.4, trim);
      b.box(4.2, 2.6, -1.8, 2.2, 0.65, 2.6, slate);
      return true;
    }

    case 'li12roteshaus': {
      // Sunlit terraced Pinot Noir vineyard hillside of Vaduz Mitteldorf!
      b.box(0, 0, 0, 12.2, 0.55, 11.2, 0x15803d);
      b.box(0, 0.55, -1.2, 10.6, 1.1, 7.4, 0x166534);
      // Rows of lush green Pinot Noir vineyard trellises stepping down the front slope
      for (const vz of [2.4, 3.4, 4.4]) {
        b.box(-2.4, 0.55, vz, 5.4, 0.68, 0.42, 0x22c55e);
        b.box(3.2, 0.55, vz, 4.2, 0.68, 0.42, 0x16a34a);
      }
      // ICONIC OXBLOOD-RED MEDIEVAL MANOR ("DAS ROTE HAUS") WITH CROW-STEPPED GABLES!
      const redHouse = 0x991b1b;
      const redBright = 0xb91c1c;
      const roof = 0x7c2d12;
      const white = 0xf8fafc;
      b.box(-1.6, 1.65, -0.8, 5.4, 3.6, 4.0, redHouse);
      b.box(-1.6, 5.25, -0.8, 4.8, 1.2, 3.2, roof);
      b.box(-1.6, 6.45, -0.8, 3.4, 0.9, 1.8, 0x57534e);
      // Iconic medieval crow-stepped gables on both side ends of the Red House!
      for (const gx of [-4.2, 1.0]) {
        b.box(gx, 5.25, -0.8, 0.45, 0.9, 3.7, redBright);
        b.box(gx, 6.15, -0.8, 0.45, 0.85, 2.5, redHouse);
        b.box(gx, 7.0, -0.8, 0.45, 0.75, 1.3, redBright);
      }
      // Crisp white-framed Alpine windows glowing warmly on the red facade
      for (const wx of [-3.1, -1.6, -0.1]) {
        b.box(wx, 2.65, 1.24, 0.72, 0.88, 0.14, white);
        b.box(wx, 2.65, 1.3, 0.48, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
        b.box(wx, 4.05, 1.24, 0.72, 0.82, 0.14, white);
        b.box(wx, 4.05, 1.3, 0.48, 0.6, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // TALL 16TH-CENTURY SQUARE STONE VINEYARD KEEP TOWER!
      b.box(2.7, 1.65, -1.3, 3.0, 6.8, 3.0, 0xa8a29e);
      b.box(2.7, 4.8, 0.24, 0.65, 0.95, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(2.7, 8.45, -1.3, 3.5, 0.95, 3.5, 0xb45309);
      b.box(2.7, 9.4, -1.3, 2.0, 0.8, 2.0, 0x9a3412);
      return true;
    }

    case 'li12schaan': {
      // Schaan village plaza & excavated 4th-century Roman fort Kastell Schaan!
      b.box(0, 0, 0, 12.4, 0.5, 11.4, 0xcbd5e1);
      // Preserved low grey-limestone perimeter walls of Roman Kastell Schaan in foreground!
      b.box(2.9, 0.5, 3.1, 4.4, 0.85, 0.55, 0x78716c);
      b.box(4.8, 0.5, 1.2, 0.55, 0.85, 4.2, 0x78716c);
      b.box(1.0, 0.5, 2.2, 0.55, 0.85, 2.2, 0xa8a29e);
      b.box(2.9, 0.52, 1.5, 3.4, 0.16, 2.8, 0x15803d); // Grass inside excavated Roman fort
      // NEO-GOTHIC ST. LAURENTIUS PARISH CHURCH & 81 m TALLEST SPIRE IN LIECHTENSTEIN!
      const redStone = 0xb45309;
      const warmSand = 0xd97706;
      const roof = 0x334155;
      // Church nave & transept
      b.box(-1.6, 0.5, -1.6, 5.0, 3.9, 6.4, redStone);
      b.box(-1.6, 4.4, -1.6, 5.4, 1.2, 6.8, roof);
      b.box(-1.6, 5.6, -1.6, 3.6, 0.9, 6.2, 0x1e293b);
      for (const wz of [-3.4, -1.6, 0.2]) {
        b.box(0.92, 1.75, wz, 0.18, 1.65, 0.55, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // TOWERING 81 m RED-SANDSTONE PIERCED SPIRE (TALLEST STRUCTURE IN LIECHTENSTEIN)!
      b.box(-1.6, 0.5, 2.2, 2.5, 7.6, 2.5, redStone);
      b.box(-1.6, 0.8, 3.48, 1.05, 1.75, 0.18, 0x451a03); // Arched main portal
      b.box(-1.6, 4.4, 3.48, 0.9, 1.3, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.65 });
      b.box(-1.6, 6.6, 3.48, 0.85, 0.85, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 }); // Clock
      // Pierced soaring sandstone octagonal spire reaching skyward!
      b.box(-1.6, 8.1, 2.2, 2.0, 2.0, 2.0, warmSand);
      b.box(-1.6, 10.1, 2.2, 1.35, 2.2, 1.35, redStone);
      b.box(-1.6, 12.3, 2.2, 0.75, 2.1, 0.75, warmSand);
      b.box(-1.6, 14.4, 2.2, 0.35, 1.35, 0.35, redStone);
      b.box(-1.6, 15.75, 2.2, 0.18, 0.8, 0.18, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.85 });
      return true;
    }

    case 'li12schellenberg': {
      // Forested Eschnerberg limestone ridge in northern Unterland
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x14532d);
      b.box(0, 0.55, -0.3, 9.6, 1.25, 8.6, 0x57534e); // Rocky hilltop base
      b.box(0, 1.8, -0.3, 8.4, 0.5, 7.4, 0x15803d); // Grassy open-air ruin courtyard
      // WEATHERED 13TH-CENTURY RING WALLS & ARCHED GATE OF OBERE BURG SCHELLENBERG!
      const ruin = 0x94a3b8;
      const ruinDark = 0x64748b;
      const moss = 0x16a34a;
      // Broken jagged outer curtain walls enclosing the hilltop
      b.box(-3.6, 2.3, 0.0, 1.0, 3.0, 6.4, ruinDark);
      b.box(3.6, 2.3, -0.6, 1.0, 2.4, 5.2, ruin);
      b.box(0.0, 2.3, 3.0, 6.6, 2.2, 0.9, ruin);
      b.box(0.8, 2.35, 3.0, 1.35, 1.65, 1.05, 0x1c1917); // Ruined medieval entrance gate
      // HOLLOWED 13TH-CENTURY RESIDENTIAL PALACE KEEP (jagged broken roofline!)
      b.box(-0.9, 2.3, -2.5, 5.2, 4.6, 1.1, ruin); // Tall rear wall standing proud
      b.box(-3.2, 2.3, -1.2, 1.0, 3.9, 3.4, ruinDark);
      b.box(1.4, 2.3, -1.2, 1.0, 3.2, 3.2, ruin);
      // Jagged stepped ruin tops & moss patches clinging to medieval masonry
      b.box(-2.4, 6.9, -2.5, 1.6, 0.95, 1.1, ruinDark);
      b.box(0.5, 6.9, -2.5, 1.4, 0.65, 1.1, ruin);
      b.box(-0.8, 4.2, -2.42, 0.95, 1.25, 1.25, 0x1e293b); // Open hollow window embrasure
      b.box(-3.6, 5.3, 1.2, 1.05, 0.35, 1.6, moss);
      // Warm larch-wood visitor viewing deck & walkways inside the castle ruins
      b.box(0.2, 2.3, 0.5, 3.8, 0.3, 2.8, 0xb45309);
      b.box(0.2, 2.6, 1.75, 3.8, 0.55, 0.18, 0x92400e);
      // Tall Unterland Alpine spruces framing the Eschnerberg ridge
      for (const [tx, tz] of [
        [-4.9, 3.8],
        [4.9, 3.4],
        [4.8, -3.5],
        [-4.9, -3.6],
      ]) {
        b.box(tx, 0.55, tz, 0.34, 1.4, 0.34, 0x78350f);
        b.box(tx, 1.8, tz, 1.5, 2.5, 1.5, 0x166534);
        b.box(tx, 4.1, tz, 0.9, 1.3, 0.9, 0x15803d);
      }
      return true;
    }

    case 'li12ruggell': {
      // Flat lowland alpine peat fen of Ruggeller Riet (430 m, northernmost Liechtenstein)
      b.box(0, 0, 0, 12.6, 0.65, 11.4, 0x15803d);
      // Distant snow-dusted Alpine foothill ridge framing the northern moorland
      b.box(-2.8, 0.65, -4.4, 6.4, 1.75, 2.2, 0x475569);
      b.box(-3.2, 2.4, -4.5, 4.2, 1.35, 1.6, 0x64748b);
      b.box(-3.4, 3.75, -4.5, 2.2, 0.95, 1.2, 0xf8fafc);
      // Shallow reflective wetland marsh pools
      b.box(-2.2, 0.56, -1.2, 5.2, 0.24, 3.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.35, opacity: 0.88 });
      b.box(2.6, 0.56, 2.8, 4.4, 0.24, 3.2, 0x0ea5e9, { opacity: 0.85 });
      // VIBRANT BLOOMING MAY MEADOWS OF VIOLET-PURPLE SIBERIAN IRISES!
      const irisViolet = 0x7c3aed;
      const irisBright = 0xa855f7;
      for (const [ix, iz] of [
        [-4.2, 2.2],
        [-3.0, 3.4],
        [-1.6, 2.6],
        [-0.4, 3.8],
        [1.4, -2.6],
        [4.2, -0.4],
        [-4.8, -1.6],
      ]) {
        b.box(ix, 0.65, iz, 1.55, 0.45, 1.35, 0x22c55e);
        b.box(ix, 1.1, iz, 1.05, 0.48, 0.95, ix < 0 ? irisViolet : irisBright, {
          emissive: 0x6d28d9,
          emissiveIntensity: 0.35,
        });
      }
      // ELEVATED LARCH-WOOD WETLAND BOARDWALK WINDING ACROSS THE FEN!
      const larch = 0xd97706;
      const timber = 0x92400e;
      b.box(-2.0, 1.0, 0.9, 7.8, 0.26, 1.35, larch);
      b.box(1.8, 1.0, -0.3, 1.4, 0.26, 3.8, larch);
      for (const px of [-5.2, -3.0, -0.8, 1.4]) {
        b.box(px, 0.65, 0.35, 0.22, 0.55, 0.22, timber);
        b.box(px, 0.65, 1.45, 0.22, 0.55, 0.22, timber);
      }
      // TWO-STORY LARCH-WOOD BIRDWATCHING OBSERVATION TOWER & SHELTER!
      const tx = 3.2;
      const tz = -2.4;
      b.box(tx, 0.65, tz, 3.4, 0.5, 3.4, 0x78716c); // Gravel pad
      b.box(tx - 1.2, 1.15, tz - 1.2, 0.36, 5.4, 0.36, timber);
      b.box(tx + 1.2, 1.15, tz - 1.2, 0.36, 5.4, 0.36, timber);
      b.box(tx - 1.2, 1.15, tz + 1.2, 0.36, 5.4, 0.36, timber);
      b.box(tx + 1.2, 1.15, tz + 1.2, 0.36, 5.4, 0.36, timber);
      b.box(tx, 3.1, tz, 3.0, 0.35, 3.0, larch); // Mid landing
      b.box(tx, 5.0, tz, 3.4, 0.4, 3.4, larch); // Upper viewing platform
      b.box(tx, 5.4, tz, 3.2, 1.25, 3.2, 0xb45309); // Wooden hide rail
      b.box(tx, 6.75, tz, 3.9, 0.85, 3.9, 0x78350f); // Sloped shingled shelter roof
      b.box(tx, 7.6, tz, 2.3, 0.65, 2.3, 0x451a03);
      // Tall white stork nest & birch trees along the marsh bank
      b.box(-4.8, 0.65, 3.8, 0.32, 1.8, 0.32, 0xe2e8f0);
      b.box(-4.8, 2.35, 3.8, 1.65, 1.85, 1.65, 0x22c55e);
      return true;
    }

    case 'li12bendern': {
      // Dramatic steep rocky Kirchhügel bluff in Gamprin-Bendern above the Rhine!
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x15803d);
      b.box(0, 0.55, -0.6, 9.6, 1.5, 8.6, 0x57534e);
      b.box(0, 2.05, -0.8, 8.2, 1.2, 7.2, 0x78716c);
      // Sweeping stone stairway & historic 1699 Oath Memorial monument on the forecourt!
      b.box(0, 0.55, 4.1, 2.4, 1.4, 1.6, 0xd6cfc2);
      b.box(0, 1.95, 3.2, 2.4, 1.3, 1.2, 0xe7e5e4);
      b.box(2.7, 3.25, 1.8, 1.1, 1.55, 1.1, 0xd6cfc2); // 1699 Oath stone memorial
      b.box(2.7, 4.8, 1.8, 0.55, 0.55, 0.55, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      // GLEAMING WHITE STUCCO BAROQUE PARISH CHURCH OF MARIÄ HIMMELFAHRT!
      const white = 0xf8fafc;
      const terra = 0xc2410c;
      const copper = 0x10b981;
      const copperDark = 0x059669;
      b.box(-0.6, 3.25, -1.2, 5.2, 3.2, 4.4, white);
      b.box(-0.6, 6.45, -1.2, 5.6, 1.1, 4.8, terra);
      b.box(-0.6, 7.55, -1.2, 4.8, 0.75, 2.6, 0x9a3412);
      // Warm arched church windows & portal
      b.box(-0.6, 3.5, 1.04, 1.1, 1.65, 0.16, 0x78350f);
      for (const wx of [-2.2, 1.0]) {
        b.box(wx, 4.5, 1.04, 0.65, 1.05, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // TALL WHITE HILLTOP BELFRY WITH GREEN-COPPER BAROQUE ONION DOME!
      b.box(-2.9, 3.25, -2.2, 2.1, 6.0, 2.1, white);
      b.box(-2.9, 7.6, -1.12, 0.75, 0.95, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 }); // Clock
      b.box(-2.9, 9.25, -2.2, 2.35, 0.95, 2.35, copperDark); // Onion bulb base
      b.box(-2.9, 10.2, -2.2, 1.75, 0.9, 1.75, copper);
      b.box(-2.9, 11.1, -2.2, 0.85, 1.25, 0.85, copperDark);
      b.box(-2.9, 12.35, -2.2, 0.2, 0.85, 0.2, 0xfacc15);
      return true;
    }

    case 'li12eschen': {
      // Charming cobbled village square of Eschen in sunlit Unterland
      b.box(0, 0, 0, 12.2, 0.5, 11.2, 0x94a3b8);
      b.box(0, 0.5, 1.2, 9.8, 0.18, 7.6, 0xcbd5e1);
      // HISTORIC 16TH-CENTURY WHITEWASHED PFRUNDHAUS MANOR!
      const white = 0xfafaf9;
      const stoneBase = 0xa8a29e;
      const shutterGreen = 0x15803d;
      const terra = 0xc2410c;
      const terraDark = 0x9a3412;
      // Rusticated vaulted wine-cellar stone base & upper whitewashed timber stories
      b.box(-0.6, 0.5, -1.6, 7.4, 1.5, 4.8, stoneBase);
      b.box(-0.6, 2.0, -1.6, 7.2, 3.4, 4.6, white);
      // Arched stone cellar portal & timber half-frame beams
      b.box(-0.6, 0.65, 0.84, 1.35, 1.35, 0.18, 0x451a03);
      b.box(-0.6, 2.0, 0.74, 7.3, 0.22, 0.14, 0x78350f);
      // Classic Alpine windows flanked by signature forest-green wooden shutters!
      for (const wx of [-2.8, -1.3, 0.2, 1.7]) {
        for (const wy of [2.65, 4.05]) {
          b.box(wx, wy, 0.74, 0.65, 0.85, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
          b.box(wx - 0.45, wy, 0.76, 0.26, 0.88, 0.14, shutterGreen);
          b.box(wx + 0.45, wy, 0.76, 0.26, 0.88, 0.14, shutterGreen);
        }
      }
      // SOARING STEEP TERRACOTTA HIPPED ALPINE ROOF WITH DORMERS!
      b.box(-0.6, 5.4, -1.6, 8.0, 1.2, 5.4, terra);
      b.box(-0.6, 6.6, -1.6, 6.4, 1.1, 4.0, terraDark);
      b.box(-0.6, 7.7, -1.6, 4.6, 0.9, 2.4, terra);
      b.box(-0.6, 8.6, -1.6, 2.8, 0.55, 1.2, terraDark);
      b.box(-0.6, 6.2, 1.1, 1.35, 1.0, 0.8, white); // Central attic dormer
      // Bubbling historic stone village fountain trough & green linden tree in foreground!
      b.box(1.8, 0.68, 3.1, 2.6, 0.75, 1.4, 0x78716c);
      b.box(1.8, 1.32, 3.1, 2.1, 0.2, 0.95, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45, opacity: 0.9 });
      b.box(0.8, 0.68, 3.1, 0.45, 1.65, 0.45, 0xa8a29e); // Fountain pillar
      b.box(-3.8, 0.68, 3.2, 0.42, 1.8, 0.42, 0x78350f);
      b.box(-3.8, 2.4, 3.2, 2.4, 2.0, 2.4, 0x16a34a);
      return true;
    }

    case 'li12grauspitz': {
      // Wild southern Rätikon alpine valley floor & turquoise glacial stream
      b.box(0, 0, 0, 12.4, 0.55, 11.4, 0x15803d);
      b.box(-2.4, 0.5, 2.8, 4.6, 0.22, 3.0, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35, opacity: 0.88 });
      // TOWERING 2,599 m TWIN-HORNED RÄTIKON PYRAMID OF VORDER GRAUSPITZ!
      const dolomite = 0x64748b;
      const darkRock = 0x334155;
      const snow = 0xf8fafc;
      // Broad rugged limestone massif rising steeply from the green saddle
      b.box(-0.2, 0.55, -1.6, 10.6, 2.1, 6.4, darkRock);
      b.box(-0.4, 2.65, -1.9, 8.6, 2.2, 5.0, dolomite);
      b.box(-0.6, 4.85, -2.1, 6.2, 2.2, 3.8, darkRock);
      // Primary snow-draped Vorder Grauspitz summit horn (2,599 m)
      b.box(-1.0, 7.05, -2.2, 3.8, 2.1, 2.6, snow);
      b.box(-1.1, 9.15, -2.2, 2.1, 1.85, 1.7, snow);
      b.box(-1.1, 11.0, -2.2, 0.95, 1.15, 0.9, 0xffffff);
      // Secondary jagged Hinter Grauspitz twin limestone horn to the right
      b.box(2.8, 4.85, -1.9, 3.2, 2.6, 2.6, dolomite);
      b.box(2.9, 7.45, -1.9, 1.9, 1.75, 1.7, snow);
      b.box(2.9, 9.2, -1.9, 0.85, 0.95, 0.85, 0xffffff);
      // Sunlit glacial snowfields streaming down the limestone saddle
      b.box(0.5, 3.8, 0.0, 1.6, 2.4, 0.85, snow);
      // COZY STONE-AND-LARCH PFÄLZERHÜTTE MOUNTAINEERS' REFUGE ON THE SADDLE!
      b.box(3.2, 0.55, 2.6, 3.2, 1.1, 2.4, 0x78716c); // Stone base
      b.box(3.2, 1.65, 2.6, 3.0, 1.15, 2.2, 0x92400e); // Dark alpine larch upper story
      b.box(3.2, 2.8, 2.6, 3.5, 0.85, 2.6, 0x1e293b); // Snow-dusted chalet roof
      b.box(3.2, 3.6, 2.6, 2.8, 0.25, 1.8, snow);
      for (const wx of [2.5, 3.9]) {
        b.box(wx, 1.95, 3.74, 0.58, 0.58, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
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
