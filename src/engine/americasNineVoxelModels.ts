import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for 9 Americas & Caribbean countries:
// Costa Rica, Ecuador (Galápagos), Bolivia, Cuba, Dominican Republic,
// Jamaica, Guatemala, Panama, and Bahamas (41 models)
export function buildAmericasNineVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇨🇷 COSTA RICA
    // ==========================================
    case 'arenalvolcano': {
      b.box(0, 0, 0, 12.6, 0.8, 11.6, 0x15803d); // Lush Costa Rican rainforest
      // Steep emerald-and-basalt conical Arenal Volcano!
      const layers = [
        { w: 9.0, h: 1.8, col: 0x166534 },
        { w: 7.0, h: 1.8, col: 0x334155 },
        { w: 5.0, h: 1.8, col: 0x475569 },
        { w: 3.0, h: 1.7, col: 0x57534e },
        { w: 1.5, h: 1.2, col: 0x44403c },
      ];
      let y = 0.8;
      for (const l of layers) {
        b.box(-1.0, y, -1.6, l.w, l.h, l.w, l.col);
        y += l.h;
      }
      b.box(-1.0, y, -1.6, 1.0, 0.45, 1.0, 0xf97316, { emissive: 0xef4444, emissiveIntensity: 0.9 });
      b.box(-0.4, y + 0.75, -1.6, 2.2, 0.9, 1.8, 0xf8fafc, { opacity: 0.75 });
      // Steaming turquoise Tabacón rainforest geothermal hot springs in front!
      b.box(1.8, 0.8, 3.2, 6.2, 0.35, 3.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.55 });
      b.box(2.0, 1.6, 3.2, 2.4, 0.5, 1.6, 0xf0f9ff, { opacity: 0.6 });
      return true;
    }

    case 'monteverde': {
      b.box(0, 0, 0, 12.6, 0.85, 11.4, 0x14532d); // Cloud forest ravine
      // Giant mossy cloud-forest oak trees on left & right ridges!
      for (const [tx, tz, h] of [[-4.2, -0.6, 6.2], [4.2, -0.6, 6.2], [-3.2, -3.2, 7.2], [3.2, -3.2, 6.8]]) {
        b.box(tx, 0.85, tz, 1.3, h, 1.3, 0x78350f);
        b.box(tx, 0.85 + h, tz, 3.8, 2.2, 3.8, 0x15803d);
        b.box(tx, 2.8 + h, tz, 2.4, 1.0, 2.4, 0x22c55e);
      }
      // Hanging steel canopy suspension bridge weaving through the misty treetops!
      b.box(0, 5.2, 0.6, 8.8, 0.35, 1.5, 0x94a3b8);
      b.box(-3.6, 5.2, 0.6, 0.45, 2.4, 1.7, 0x475569);
      b.box(3.6, 5.2, 0.6, 0.45, 2.4, 1.7, 0x475569);
      // Drifting white cloud mist & jewel emerald-crimson Resplendent Quetzal!
      b.box(0, 3.2, 2.6, 6.4, 0.65, 2.0, 0xf8fafc, { opacity: 0.68 });
      b.box(2.6, 8.4, -0.2, 0.9, 0.8, 0.7, 0x10b981);
      b.box(2.6, 7.8, -0.2, 0.7, 0.65, 0.6, 0xef4444); // crimson quetzal breast!
      return true;
    }

    case 'manuelantonio': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4); // Twin turquoise Pacific bays
      // Mainland emerald rainforest shore at back
      b.box(0, 0.55, -4.2, 11.6, 1.8, 3.2, 0x15803d);
      // Iconic twin-sided white-sand tombolo beach connecting Punta Catedral!
      b.box(0, 0.55, -1.2, 2.6, 0.5, 4.4, 0xfef9c3);
      // Lush volcanic Punta Catedral jungle promontory dividing both bays!
      b.box(0, 0.55, 2.4, 5.8, 2.4, 4.8, 0x57534e);
      b.box(0, 2.95, 2.4, 5.2, 1.8, 4.2, 0x16a34a);
      b.box(-0.6, 4.75, 2.4, 3.0, 1.1, 2.6, 0x22c55e);
      // White crescent foam arcs on both beaches
      b.box(-3.4, 0.55, -1.2, 2.6, 0.18, 3.4, 0xe0f2fe);
      b.box(3.4, 0.55, -1.2, 2.6, 0.18, 3.4, 0xe0f2fe);
      return true;
    }

    case 'rioceleste': {
      // Surreal opaque electric sky-blue volcanic lagoon!
      b.box(0, 0, 1.8, 12.6, 0.55, 7.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.75 });
      // Volcanic dark jungle cliff walls framing the glowing waterfall
      b.box(0, 0.55, -3.2, 12.2, 6.8, 4.2, 0x475569);
      b.box(-4.2, 0.55, -0.4, 3.8, 5.4, 4.0, 0x15803d);
      b.box(4.2, 0.55, -0.4, 3.8, 5.4, 4.0, 0x166534);
      b.box(0, 7.35, -3.2, 11.8, 1.2, 4.4, 0x16a34a); // dense Tenorio rainforest crown
      // Iconic 30 m luminous sky-blue waterfall plunging straight into the lagoon!
      b.box(0, 0.55, -0.9, 2.2, 6.8, 0.65, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.95 });
      b.box(0, 0.55, -0.2, 3.6, 0.45, 2.2, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.85 });
      return true;
    }

    case 'tortuguero': {
      b.box(0, 0, -2.4, 12.8, 0.55, 5.6, 0x0f766e); // Mirror-calm jungle canals
      b.box(0, 0, 3.4, 12.8, 0.55, 4.0, 0x0284c7); // Caribbean sea
      // Dark sandy sea-turtle nesting beach strip dividing canal & ocean!
      b.box(0, 0.55, 0.8, 12.4, 0.7, 3.0, 0xd4a96a);
      // Lush raffia palm canopy bordering canal
      for (const px of [-4.4, -1.2, 3.6]) {
        b.box(px, 0.55, -3.6, 0.7, 3.2, 0.7, 0x78350f);
        b.box(px, 3.75, -3.6, 3.2, 1.4, 3.2, 0x15803d);
      }
      // Giant green sea turtles crawling ashore onto Tortuguero beach!
      for (const [tx, tz] of [[-2.0, 1.0], [2.4, 1.6]]) {
        b.box(tx, 1.25, tz, 1.8, 0.65, 2.2, 0x15803d); // domed turtle shell
        b.box(tx, 1.35, tz - 1.2, 0.65, 0.45, 0.65, 0x22c55e); // turtle head
        b.box(tx - 1.1, 1.25, tz - 0.3, 0.75, 0.2, 0.6, 0x16a34a); // flippers
        b.box(tx + 1.1, 1.25, tz - 0.3, 0.75, 0.2, 0.6, 0x16a34a);
      }
      // Quiet rainforest canoe gliding down the canal
      b.box(0.8, 0.55, -2.4, 3.6, 0.45, 0.95, 0xb45309);
      return true;
    }

    // ==========================================
    // 🇪🇨 ECUADOR (GALÁPAGOS)
    // ==========================================
    case 'galapagos': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4); // Crystal Galápagos turquoise bay
      // Volcanic Bartolomé Island golden sand cove & dark basalt rocks
      b.box(1.4, 0.55, 1.4, 7.6, 0.9, 6.8, 0xe8c78b);
      b.box(-3.6, 0.55, -2.2, 3.6, 1.6, 3.6, 0x44403c);
      // Iconic sharp tilting volcanic Pinnacle Rock spire!
      b.box(-3.6, 2.15, -2.2, 2.8, 3.2, 2.6, 0x57534e);
      b.box(-3.2, 5.35, -2.2, 1.8, 3.2, 1.8, 0x78716c);
      b.box(-2.8, 8.55, -2.2, 1.0, 1.6, 1.0, 0x57534e);
      // Iconic Giant Domed Galápagos Tortoise roaming the island!
      b.box(1.8, 1.45, 1.2, 3.4, 2.0, 4.2, 0x44403c); // giant tortoise dome shell
      b.box(1.8, 3.45, 1.2, 2.4, 0.75, 3.0, 0x57534e);
      b.box(1.8, 1.8, 3.7, 0.95, 0.95, 1.4, 0x65a30d); // long tortoise neck & head
      // Tiny Blue-Footed Booby standing nearby with electric blue feet!
      b.box(-1.4, 1.45, 3.2, 0.9, 0.25, 0.7, 0x0ea5e9, { emissive: 0x38bdf8, emissiveIntensity: 0.7 }); // blue feet!
      b.box(-1.4, 1.7, 3.2, 0.9, 1.4, 0.9, 0xf8fafc);
      return true;
    }

    case 'kickerrock': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0369a1); // Deep cobalt Galápagos Pacific
      b.box(0, 0.55, 0, 4.0, 0.18, 10.6, 0x38bdf8, { opacity: 0.65 }); // glowing swim-through channel!
      const tuff = 0x57534e;
      const pale = 0x78716c;
      // Dramatic 140 m split twin volcanic spires of Kicker Rock (León Dormido)!
      b.box(-2.8, 0.55, -0.4, 3.6, 8.4, 5.2, tuff);
      b.box(-2.8, 8.95, -0.4, 2.4, 2.2, 3.4, pale);
      b.box(2.6, 0.55, 0.2, 2.6, 6.8, 4.2, pale);
      b.box(2.6, 7.35, 0.2, 1.6, 2.0, 2.6, tuff);
      // Black volcanic shelf with basking Galápagos Marine Iguana!
      b.box(4.6, 0.55, 3.4, 2.6, 0.9, 2.6, 0x292524);
      b.box(4.6, 1.45, 3.4, 1.8, 0.55, 0.65, 0x16a34a);
      return true;
    }

    case 'mitaddelmundo': {
      b.box(0, 0, 0, 12.4, 0.7, 12.4, 0x94a3b8); // Equator Plaza
      // Glowing 0°00′00″ Equator Latitude Line dividing North & South Hemispheres!
      b.box(0, 0.7, 0, 12.2, 0.22, 0.75, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      const stone = 0xd6cfc2;
      const red = 0x991b1b;
      // Iconic 30 m stepped trapezoid Equator Monument!
      b.box(0, 0.7, 0, 6.2, 1.6, 6.2, stone);
      b.box(0, 2.3, 0, 4.4, 3.4, 4.4, 0xe7dfd1);
      b.box(0, 5.7, 0, 3.2, 2.8, 3.2, stone);
      b.box(0, 4.0, 2.25, 1.2, 2.4, 0.14, red); // cardinal accent band
      // Gleaming 5-tonne brass terrestrial globe & equatorial ring crowning the top!
      b.box(0, 8.5, 0, 2.6, 2.6, 2.6, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 9.6, 0, 3.4, 0.35, 3.4, 0xfef08a);
      return true;
    }

    case 'cotopaxi': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0xa16207); // Golden Andean páramo plateau
      // Glassy highland Laguna Limpiopungo mirroring the snow cone!
      b.box(0, 0.8, 3.4, 8.8, 0.25, 3.6, 0x0ea5e9);
      // Majestic 5,897 m equatorial glacier cone of Cotopaxi!
      b.box(0, 0.8, -1.8, 10.6, 2.2, 7.6, 0x57534e);
      b.box(0, 3.0, -2.0, 8.2, 2.2, 6.0, 0x475569);
      b.box(0, 5.2, -2.2, 5.8, 2.4, 4.4, 0xe2e8f0); // bright equatorial glacier!
      b.box(0, 7.6, -2.2, 3.6, 2.2, 3.0, 0xf8fafc);
      b.box(0, 9.8, -2.2, 2.0, 0.9, 1.8, 0xf8fafc); // flat-rimmed crater summit
      return true;
    }

    case 'banosswing': {
      b.box(0, 0, 0, 12.6, 0.85, 11.4, 0x15803d);
      // Sheer emerald cliff ridge & wooden Casa del Árbol treehouse on left!
      b.box(-3.6, 0.85, 1.6, 4.6, 4.8, 4.6, 0x16a34a);
      b.box(-3.6, 5.65, 1.6, 1.0, 3.8, 1.0, 0x78350f); // giant tree trunk
      b.box(-3.6, 7.0, 1.6, 2.6, 2.0, 2.6, 0xb45309); // Casa del Árbol wooden house
      b.box(-3.6, 9.0, 1.6, 3.6, 1.4, 3.6, 0x15803d); // tree crown
      // Famous Swing at the End of the World jutting straight out over the abyss!
      b.box(-1.2, 8.8, 1.6, 3.6, 0.35, 0.35, 0x78350f); // swing branch
      b.box(0.0, 6.0, 1.6, 0.14, 2.8, 0.14, 0xf8fafc); // swing rope 1
      b.box(0.6, 6.0, 1.6, 0.14, 2.8, 0.14, 0xf8fafc); // swing rope 2
      b.box(0.3, 5.8, 1.6, 1.1, 0.22, 0.65, 0xf97316); // wooden swing seat!
      // Smoking Tungurahua Volcano across the cloud valley on right!
      b.box(3.4, 0.85, -2.6, 5.6, 6.6, 5.2, 0x475569);
      b.box(3.4, 7.45, -2.6, 2.4, 2.0, 2.4, 0x64748b);
      b.box(3.4, 9.6, -2.6, 2.0, 1.2, 1.8, 0xf8fafc, { opacity: 0.78 });
      return true;
    }

    // ==========================================
    // 🇧🇴 BOLIVIA
    // ==========================================
    case 'salardeuyuni': {
      // Infinite mirror-bright white & sky-reflecting Salar de Uyuni!
      b.box(0, 0, 0, 13.0, 0.65, 12.0, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.55 });
      // Geometric crisp white salt-crust ridge hexagons
      b.box(0, 0.65, 2.4, 8.8, 0.14, 0.25, 0xf8fafc);
      b.box(0, 0.65, -2.0, 8.8, 0.14, 0.25, 0xf8fafc);
      // Ancient coral Incahuasi Island bristling with towering giant Andean cacti!
      b.box(-3.0, 0.65, -1.6, 4.8, 1.8, 4.4, 0xb8ad9e);
      for (const [cx, cz, h] of [[-3.6, -1.2, 3.8], [-2.0, -2.2, 4.4], [-3.0, -2.8, 3.2]]) {
        b.box(cx, 2.45, cz, 0.6, h, 0.6, 0x15803d);
        b.box(cx + 0.5, 2.45 + h * 0.5, cz, 0.6, 0.45, 0.45, 0x16a34a);
      }
      // Famous Dakar Salt Monument & red 4x4 expedition cruiser mirroring on salt!
      b.box(3.4, 0.65, 1.4, 2.2, 2.2, 1.8, 0xf8fafc); // salt monument
      b.box(1.4, 0.65, 3.4, 2.4, 1.1, 1.3, 0xdc2626); // Uyuni 4x4 expedition SUV!
      // Floating reflected clouds overhead
      b.box(1.6, 6.8, -2.4, 4.6, 1.1, 2.2, 0xf8fafc, { opacity: 0.85 });
      return true;
    }

    case 'lapazcablecar': {
      b.box(0, 0, 0, 12.6, 0.8, 11.6, 0x9a3412); // Dramatic terracotta La Paz canyon floor
      // Tiered red-brick canyon neighborhoods climbing steeply on both sides!
      for (const [bx, by, bz, col] of [[-4.2, 0.8, 1.6, 0xc2410c], [-4.2, 2.6, -1.2, 0xb45309], [4.2, 0.8, 1.8, 0xd97706], [4.2, 2.8, -1.0, 0xc2410c]]) {
        b.box(bx, by, bz, 3.4, 2.4, 3.6, col);
      }
      // Iconic triple snow-capped guardian peak — 6,438 m Mount Illimani!
      b.box(0, 0.8, -3.8, 11.4, 4.4, 3.6, 0x64748b);
      b.box(-2.4, 5.2, -3.8, 3.2, 3.2, 2.6, 0xf8fafc);
      b.box(0.4, 5.2, -3.8, 3.6, 4.0, 2.8, 0xf8fafc);
      b.box(3.0, 5.2, -3.8, 2.8, 2.8, 2.4, 0xe2e8f0);
      // Colorful Mi Teleférico aerial cableway gliding high over the canyon!
      b.box(0, 6.4, 1.6, 10.6, 0.16, 0.16, 0x1e293b); // steel cable
      b.box(-2.4, 5.0, 1.6, 1.4, 1.3, 1.1, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.45 }); // Red Line!
      b.box(2.2, 5.0, 1.6, 1.4, 1.3, 1.1, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 }); // Yellow Line!
      return true;
    }

    case 'lagunacolorada': {
      // Surreal deep crimson-red mineral salt lagoon!
      b.box(0, 0, 1.4, 12.8, 0.55, 8.6, 0xbe123c, { emissive: 0x9f1239, emissiveIntensity: 0.35 });
      // Gleaming white borax mineral salt islands floating in red water
      b.box(-2.8, 0.55, 2.2, 3.4, 0.3, 2.4, 0xf8fafc);
      b.box(2.8, 0.55, 0.6, 3.2, 0.3, 2.2, 0xf8fafc);
      // Ochre volcanic Altiplano ridge behind
      b.box(0, 0.55, -3.6, 12.4, 3.6, 3.8, 0xb45309);
      b.box(-2.0, 4.15, -3.8, 5.2, 2.4, 2.8, 0x92400e);
      b.box(3.2, 4.15, -3.8, 4.6, 2.0, 2.6, 0xd97706);
      // Flock of bright pink Andean James's Flamingos wading in the crimson shallows!
      for (const [fx, fz] of [[-1.6, 3.6], [0.6, 2.8], [3.0, 3.2], [1.6, 1.4]]) {
        b.box(fx, 0.55, fz, 0.18, 1.1, 0.18, 0xfda4af);
        b.box(fx, 1.65, fz, 0.9, 0.75, 0.6, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.35 });
        b.box(fx + 0.4, 2.15, fz, 0.35, 0.75, 0.35, 0xf9a8d4);
      }
      return true;
    }

    case 'isladelsol': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x1d4ed8); // Deep sapphire Lake Titicaca at 3,812 m!
      // Stepped Inca stone agricultural terraces of sacred Isla del Sol
      b.box(-2.0, 0.55, -1.6, 7.2, 1.8, 6.2, 0xa16207);
      b.box(-2.0, 2.35, -1.8, 5.4, 1.6, 4.6, 0x65a30d);
      b.box(-2.0, 3.95, -2.0, 3.4, 1.8, 3.0, 0xd6cfc2); // Pilkokaina Inca Sun Palace!
      b.box(-2.0, 5.75, -2.0, 3.6, 0.65, 3.2, 0x92400e);
      // Golden hand-woven curved Totora-reed boat gliding across sapphire Titicaca!
      b.box(2.6, 0.55, 2.6, 4.6, 0.9, 1.6, 0xeab308);
      b.box(4.8, 1.45, 2.6, 0.7, 1.2, 1.2, 0xfacc15); // upturned reed prow
      b.box(0.4, 1.45, 2.6, 0.7, 1.2, 1.2, 0xfacc15);
      b.box(2.6, 1.45, 2.6, 0.25, 3.4, 0.25, 0x78350f);
      b.box(2.6, 2.6, 2.6, 2.2, 2.0, 0.22, 0xfef08a); // woven reed sail!
      return true;
    }

    case 'tiwanaku': {
      b.box(0, 0, 0, 12.4, 0.85, 11.4, 0xb45309); // High Andean Altiplano earth
      b.box(0, 0.85, 0, 9.6, 0.65, 8.6, 0xa8a29e); // Kalasasaya temple courtyard
      const andesite = 0x78716c;
      // Colossal single-block 10-tonne carved Gate of the Sun (Puerta del Sol)!
      b.box(-2.4, 1.5, 0.4, 1.8, 4.8, 1.4, andesite);
      b.box(2.4, 1.5, 0.4, 1.8, 4.8, 1.4, andesite);
      b.box(0, 6.3, 0.4, 6.6, 2.2, 1.5, 0x94a3b8); // sculpted solar frieze lintel!
      b.box(0, 7.1, 1.2, 1.6, 1.2, 0.2, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.65 }); // Staff God Viracocha!
      // Ancient standing Ponce Monolith statue behind
      b.box(-3.6, 1.5, -2.6, 1.4, 4.2, 1.2, 0xa8a29e);
      b.box(3.6, 1.5, -2.6, 1.4, 3.6, 1.2, 0x78716c);
      return true;
    }

    // ==========================================
    // 🇨🇺 CUBA
    // ==========================================
    case 'havanacapitolio': {
      b.box(0, 0, 0, 12.8, 0.7, 11.6, 0x475569); // Paseo del Prado boulevard
      const stone = 0xf5f0e4;
      // Monumental 1929 Neoclassical El Capitolio with gleaming 92 m golden dome!
      b.box(0, 0.7, -2.2, 10.6, 3.6, 4.4, stone);
      b.box(0, 4.3, -2.2, 3.4, 2.6, 3.4, 0xe7dfd1); // drum
      b.box(0, 6.9, -2.2, 3.0, 2.2, 3.0, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 }); // golden cupola!
      b.box(0, 9.1, -2.2, 0.75, 1.3, 0.75, 0xfef08a);
      // Two unmistakable 1950s pastel classic Cuban convertibles cruising out front!
      for (const [cx, col] of [[-2.6, 0x22d3ee], [2.6, 0xf472b6]]) {
        b.box(cx, 0.7, 3.2, 3.4, 0.9, 1.6, col);
        b.box(cx, 1.6, 3.2, 1.6, 0.45, 1.3, 0xf8fafc); // whitewall windshield
        b.box(cx - 1.1, 0.7, 4.05, 0.65, 0.65, 0.2, 0x1e293b);
        b.box(cx + 1.1, 0.7, 4.05, 0.65, 0.65, 0.2, 0x1e293b);
      }
      return true;
    }

    case 'vinales': {
      b.box(0, 0, 0, 12.8, 0.85, 11.8, 0xb91c1c); // Iconic crimson Viñales tobacco soil!
      b.box(0, 0.85, 2.8, 10.6, 0.3, 4.0, 0x15803d); // emerald tobacco field rows
      // Dramatic rounded 300 m Jurassic emerald karst Mogote domes!
      for (const [mx, mz, w, h] of [[-3.4, -2.4, 4.8, 6.2], [2.4, -2.8, 5.4, 7.2], [4.6, -0.8, 3.2, 4.8]]) {
        b.box(mx, 0.85, mz, w, h * 0.7, w * 0.8, 0x166534);
        b.box(mx, 0.85 + h * 0.7, mz, w * 0.75, h * 0.3, w * 0.6, 0x15803d);
      }
      // Rustic thatched wooden Cuban tobacco drying barn & slender Royal Palms!
      b.box(-2.4, 1.15, 2.6, 3.4, 1.4, 2.6, 0x78350f);
      b.box(-2.4, 2.55, 2.6, 3.8, 1.8, 3.0, 0xa16207);
      for (const px of [1.8, 3.8]) {
        b.box(px, 1.15, 3.0, 0.4, 4.0, 0.4, 0xe2e8f0); // signature white Royal Palm trunks!
        b.box(px, 5.15, 3.0, 2.2, 0.8, 2.2, 0x22c55e);
      }
      return true;
    }

    case 'trinidadcuba': {
      b.box(0, 0, 0, 12.6, 0.75, 11.4, 0x64748b); // Sunlit UNESCO cobblestones
      // Iconic pastel colonial townhouses of Trinidad (coral, sky-blue, ochre)
      for (const [hx, hz, col] of [[-3.8, 1.6, 0xfb7185], [3.6, 1.8, 0x38bdf8], [3.6, -2.0, 0xfef08a]]) {
        b.box(hx, 0.75, hz, 3.2, 2.8, 3.0, col);
        b.box(hx, 3.55, hz, 3.4, 0.85, 3.2, 0xc2410c);
      }
      // Unmistakable ochre-yellow & white Convento de San Francisco Bell Tower!
      b.box(-0.6, 0.75, -1.6, 3.4, 4.4, 3.4, 0xf59e0b);
      b.box(-0.6, 5.15, -1.6, 2.6, 2.8, 2.6, 0xfacc15);
      b.box(-0.6, 7.95, -1.6, 2.0, 1.8, 2.0, 0xf8fafc); // white arched belfry
      b.box(-0.6, 9.75, -1.6, 1.4, 1.2, 1.4, 0xc2410c); // terracotta cupola
      return true;
    }

    case 'varadero': {
      b.box(0, 0, 2.2, 12.8, 0.55, 7.0, 0x06b6d4); // Crystal gradient turquoise bay
      b.box(0, 0.55, 0.4, 12.4, 0.16, 2.6, 0x22d3ee, { opacity: 0.72 });
      b.box(0, 0, -3.0, 12.8, 0.85, 4.8, 0xf8fafc); // 20 km blinding white Varadero sand!
      // Thatched Caribbean beach palapa umbrellas & leaning coconut palms
      for (const px of [-3.4, 0.6]) {
        b.box(px, 0.85, -2.4, 0.35, 2.2, 0.35, 0x78350f);
        b.box(px, 3.05, -2.4, 2.6, 0.9, 2.6, 0xa16207);
      }
      b.box(4.2, 0.85, -3.2, 0.45, 3.8, 0.45, 0x78350f);
      b.box(4.2, 4.65, -3.0, 2.8, 0.8, 2.6, 0x16a34a);
      // White catamaran sailing smoothly across Varadero shallows
      b.box(-1.6, 0.55, 2.8, 2.4, 0.45, 2.8, 0xf8fafc);
      b.box(-1.6, 1.0, 2.8, 0.2, 3.0, 1.6, 0xef4444);
      return true;
    }

    // ==========================================
    // 🇩🇴 DOMINICAN REPUBLIC
    // ==========================================
    case 'puntacana': {
      b.box(0, 0, 2.2, 12.8, 0.55, 7.0, 0x0ea5e9); // Reef-protected aquamarine bay
      b.box(0, 0, -2.8, 12.8, 0.85, 5.0, 0xfef9c3); // Bávaro golden-white sand
      // Dense Coconut Coast canopy of tall swaying palms!
      for (const [px, pz, h] of [[-4.4, -3.4, 4.4], [-2.0, -3.8, 5.0], [0.8, -3.2, 4.6], [3.6, -3.8, 4.8]]) {
        b.box(px, 0.85, pz, 0.45, h, 0.45, 0x78350f);
        b.box(px, 0.85 + h, pz, 2.6, 0.8, 2.6, 0x16a34a);
      }
      // Large breezy thatched Dominican resort palapa on the beach
      b.box(0, 0.85, -1.0, 4.2, 1.8, 3.0, 0x92400e);
      b.box(0, 2.65, -1.0, 5.2, 1.6, 3.8, 0xb45309);
      b.box(0, 4.25, -1.0, 3.0, 0.85, 2.2, 0xa16207);
      return true;
    }

    case 'santodomingo': {
      b.box(0, 0, 0, 12.6, 0.7, 11.4, 0x94a3b8); // Plaza de España cobblestones
      const coral = 0xe7dfd1;
      const shade = 0xd6c8b2;
      // 1514 Alcázar de Colón — oldest European coral-limestone palace in the Americas!
      b.box(0, 0.7, -1.0, 10.4, 4.4, 4.8, coral);
      b.box(-4.0, 0.7, -0.6, 2.8, 5.2, 5.4, shade); // left flank wing
      b.box(4.0, 0.7, -0.6, 2.8, 5.2, 5.4, shade); // right flank wing
      // Signature twin-tiered Gothic-Mudéjar colonnaded loggia arches!
      for (const ax of [-2.0, -0.7, 0.7, 2.0]) {
        b.box(ax, 0.9, 1.45, 0.85, 1.7, 0.25, 0x44403c); // lower loggia
        b.box(ax, 3.0, 1.45, 0.85, 1.6, 0.25, 0x44403c); // upper loggia
      }
      b.box(0, 5.1, -1.0, 10.8, 0.7, 5.2, 0xb45309); // terracotta cornice
      return true;
    }

    case 'saonaisland': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4); // Crystal aquamarine Caribbean
      // Waist-deep white Natural Swimming Pool sandbar glowing brightly!
      b.box(0, 0.55, 1.4, 9.6, 0.2, 6.8, 0x67e8f9, { opacity: 0.78 });
      b.box(-2.4, 0.55, -3.4, 7.6, 0.85, 3.6, 0xf8fafc); // Saona beach strip
      // Iconic steeply leaning curved Saona coconut palm arching over water!
      b.box(-2.6, 1.4, -2.6, 0.5, 2.0, 0.5, 0x78350f);
      b.box(-1.6, 2.8, -1.4, 0.5, 1.8, 0.5, 0x92400e);
      b.box(-0.6, 4.2, -0.2, 3.2, 0.85, 2.8, 0x16a34a);
      // Bright orange Caribbean cushion sea stars glowing on the shallow sandbar!
      for (const [sx, sz] of [[-2.4, 2.6], [0.8, 3.4], [3.2, 1.8], [2.0, 4.2]]) {
        b.box(sx, 0.75, sz, 1.1, 0.22, 0.4, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.6 });
        b.box(sx, 0.75, sz, 0.4, 0.22, 1.1, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.6 });
      }
      return true;
    }

    case 'samanawhales': {
      b.box(0, 0, 2.2, 12.8, 0.55, 6.8, 0x0369a1); // Deep blue Samaná Whale Bay
      // Mossy emerald 40 m El Limón jungle cliff & waterfall behind!
      b.box(-2.2, 0.55, -2.8, 7.8, 6.4, 4.2, 0x15803d);
      b.box(-2.2, 0.55, -0.6, 1.8, 6.2, 0.55, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.65 });
      b.box(-2.2, 0.55, 0.4, 3.6, 0.3, 2.2, 0x22d3ee); // emerald plunge pool
      // Dramatic breaching Humpback Whale leaping out of Samaná Bay!
      b.box(2.6, 0.55, 2.8, 4.4, 0.35, 3.4, 0xf0f9ff); // white breach splash ring!
      b.box(2.6, 1.0, 2.8, 2.2, 3.8, 1.8, 0x1e293b); // whale torso leaping skyward
      b.box(2.6, 4.8, 2.8, 1.8, 1.4, 1.4, 0x334155); // whale head
      b.box(4.0, 2.4, 2.8, 1.6, 0.55, 0.9, 0x475569); // long pectoral flipper!
      b.box(1.2, 2.4, 2.8, 1.6, 0.55, 0.9, 0x475569);
      return true;
    }

    // ==========================================
    // 🇯🇲 JAMAICA
    // ==========================================
    case 'dunnsriver': {
      b.box(0, 0, 3.8, 12.8, 0.55, 3.8, 0x06b6d4); // Ocho Rios Caribbean surf
      b.box(0, 0.55, 1.8, 12.4, 0.45, 1.8, 0xfde68a); // golden beach where river meets sea!
      // Living wedding-cake stepped travertine limestone waterfall terraces!
      for (let i = 0; i < 4; i++) {
        b.box(0, 0.8 + i * 1.35, 0.4 - i * 1.45, 7.6 - i * 0.4, 1.35, 1.8, 0xd6cfc2);
        b.box(0, 1.0 + i * 1.35, 1.25 - i * 1.45, 5.2 - i * 0.4, 1.25, 0.45, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.55 });
      }
      // Lush Jamaican rainforest flanking both sides of the cascade
      for (const sx of [-4.8, 4.8]) {
        b.box(sx, 0.55, -2.0, 2.8, 5.4, 6.2, 0x15803d);
        b.box(sx, 5.95, -2.0, 2.4, 1.4, 5.4, 0x22c55e);
      }
      return true;
    }

    case 'negrilcliffs': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x0284c7); // Glowing cobalt West End cove
      // Dramatic weathered coral-limestone cliffs with sunset cliff-diving ledge!
      b.box(0, 0.55, -2.4, 11.6, 3.8, 5.0, 0xd4b483);
      b.box(2.6, 4.35, -0.2, 2.6, 0.35, 2.2, 0x92400e); // wooden cliff-diving platform!
      // Crisp white 1894 Negril Point Lighthouse with crimson lantern top!
      b.box(-2.8, 4.35, -2.6, 1.8, 5.8, 1.8, 0xf8fafc);
      b.box(-2.8, 10.15, -2.6, 2.0, 0.9, 2.0, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      b.box(-2.8, 11.05, -2.6, 1.6, 0.85, 1.6, 0xdc2626);
      // Warm Caribbean sunset lounge hut & palm
      b.box(3.4, 4.35, -2.6, 3.0, 1.6, 2.6, 0xf59e0b);
      b.box(3.4, 5.95, -2.6, 3.4, 0.85, 3.0, 0x16a34a);
      return true;
    }

    case 'bluemountains': {
      b.box(0, 0, 0, 12.6, 0.9, 11.6, 0x15803d); // Lush Arabica coffee hills
      // Signature sapphire-blue misted ridges of 2,256 m Blue Mountain Peak!
      b.box(-1.0, 0.9, -2.2, 10.6, 3.6, 6.4, 0x1e40af);
      b.box(-1.6, 4.5, -2.8, 7.2, 3.4, 4.4, 0x2563eb);
      b.box(-1.8, 7.9, -3.0, 3.6, 2.2, 2.6, 0x3b82f6);
      // Drifting cool silver-blue highland mist
      b.box(0, 5.2, 0.2, 9.6, 0.65, 2.0, 0xbae6fd, { opacity: 0.65 });
      // Historic Jamaican timber Blue Mountain coffee estate house & red-cherry terraces!
      b.box(3.0, 0.9, 2.8, 3.8, 2.2, 3.0, 0xfef3c7);
      b.box(3.0, 3.1, 2.8, 4.2, 0.9, 3.4, 0xb91c1c);
      b.box(-2.6, 0.9, 3.2, 4.4, 0.7, 2.8, 0x16a34a);
      return true;
    }

    case 'jamaicabluelagoon': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x1e3a8a); // Deep 60 m sapphire Blue Lagoon!
      b.box(0, 0.55, 0.6, 7.8, 0.16, 7.2, 0x0ea5e9, { opacity: 0.72 }); // turquoise spring swirl
      // Dense overhanging tropical emerald Portland jungle ring
      b.box(-4.6, 0.55, -1.6, 3.4, 3.8, 8.2, 0x15803d);
      b.box(4.6, 0.55, -1.6, 3.4, 3.8, 8.2, 0x166534);
      b.box(0, 0.55, -4.4, 10.4, 4.2, 3.0, 0x16a34a);
      // Classic hand-tied Jamaican bamboo raft gliding gently across the lagoon!
      b.box(0.4, 0.55, 2.2, 1.6, 0.35, 5.0, 0xd97706);
      b.box(0.4, 0.9, 1.4, 1.3, 0.85, 1.1, 0xfacc15); // woven seat canopy
      b.box(1.1, 0.9, 3.2, 0.16, 2.8, 0.16, 0x92400e); // bamboo steering pole
      return true;
    }

    // ==========================================
    // 🇬🇹 GUATEMALA
    // ==========================================
    case 'tikal': {
      b.box(0, 0, 0, 12.6, 0.85, 11.6, 0x14532d); // Petén Maya rainforest canopy
      const lime = 0xe7dfd1;
      const aged = 0xd6cbb8;
      // Steep iconic nine-tiered Classic Maya Temple of the Great Jaguar (Temple I)!
      for (let i = 0; i < 6; i++) {
        const w = 7.4 - i * 0.9;
        b.box(0, 0.85 + i * 1.15, 0, w, 1.15, w, i % 2 === 0 ? lime : aged);
      }
      // Steep central ceremonial limestone staircase!
      b.box(0, 4.2, 2.2, 1.8, 6.8, 1.8, 0xc9bda6);
      // Soaring carved summit sanctuary & ornate Maya roof comb!
      b.box(0, 7.75, 0, 2.6, 1.8, 2.4, lime);
      b.box(0, 9.55, 0, 2.2, 2.2, 0.9, 0xd6cbb8); // iconic tall Maya roof comb!
      // Surrounding emerald jungle treetops
      for (const [tx, tz] of [[-4.8, -3.6], [4.8, -3.6], [-4.8, 3.6], [4.8, 3.6]]) {
        b.box(tx, 0.85, tz, 2.4, 3.4, 2.4, 0x16a34a);
      }
      return true;
    }

    case 'antiguaarch': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x64748b); // Antigua Calle del Arco cobbles
      // Towering conical 3,760 m Volcán de Agua perfectly framed behind the arch!
      b.box(0, 0.7, -3.6, 10.6, 3.6, 3.6, 0x15803d);
      b.box(0, 4.3, -3.8, 7.2, 3.2, 2.8, 0x166534);
      b.box(0, 7.5, -3.8, 3.8, 2.6, 2.2, 0x475569);
      // Iconic canary-yellow 1694 Baroque Santa Catalina Arch spanning the street!
      const yellow = 0xfacc15;
      b.box(-4.2, 0.7, 1.8, 3.2, 4.8, 2.8, yellow);
      b.box(4.2, 0.7, 1.8, 3.2, 4.8, 2.8, yellow);
      b.box(0, 4.0, 1.8, 5.6, 1.8, 2.4, yellow); // arch bridge span!
      // Crisp white French clock cupola atop the golden arch
      b.box(0, 5.8, 1.8, 2.0, 1.6, 2.0, 0xf8fafc);
      b.box(0, 6.4, 2.85, 0.85, 0.85, 0.14, 0x1e293b); // clock face
      b.box(0, 7.4, 1.8, 1.4, 1.0, 1.4, 0xdc2626);
      return true;
    }

    case 'lakeatitlan': {
      b.box(0, 0, 1.8, 12.8, 0.55, 7.8, 0x1d4ed8); // Deep sapphire caldera Lake Atitlán!
      // Iconic triple volcanic cones ringing the caldera (San Pedro, Tolimán, Atitlán)!
      const peaks = [
        { x: -4.2, w: 4.4, h: 6.4, col: 0x15803d },
        { x: 0.2, w: 5.0, h: 7.8, col: 0x166534 },
        { x: 4.4, w: 4.4, h: 7.0, col: 0x14532d },
      ];
      for (const p of peaks) {
        b.box(p.x, 0.55, -3.0, p.w, p.h * 0.55, 3.8, p.col);
        b.box(p.x, 0.55 + p.h * 0.55, -3.2, p.w * 0.55, p.h * 0.45, 2.4, 0x475569);
      }
      // Colorful Mayan wooden lakeside dock & bright lancha boats!
      b.box(0, 0.9, 4.0, 1.6, 0.3, 3.4, 0x92400e);
      b.box(-2.4, 0.55, 3.4, 2.4, 0.5, 1.0, 0xef4444);
      b.box(2.6, 0.55, 2.8, 2.4, 0.5, 1.0, 0xfacc15);
      return true;
    }

    case 'semucchampey': {
      // Steep emerald Alta Verapaz jungle gorge walls!
      b.box(-4.8, 0, 0, 3.2, 6.2, 11.4, 0x15803d);
      b.box(4.8, 0, 0, 3.2, 6.2, 11.4, 0x166534);
      // Subterranean dark river tunnel passing underneath the natural stone bridge!
      b.box(0, 0, 0, 6.6, 1.4, 11.4, 0x0f172a);
      // 300 m natural limestone bridge holding stepped glowing turquoise pools!
      for (let i = 0; i < 4; i++) {
        const y = 1.4 + i * 0.7;
        const z = 3.6 - i * 2.4;
        b.box(0, y, z, 6.8, 0.7, 2.5, 0xd6cfc2); // natural travertine rim
        b.box(0, y + 0.55, z, 5.8, 0.25, 1.9, i % 2 === 0 ? 0x22d3ee : 0x06b6d4, {
          emissive: 0x06b6d4,
          emissiveIntensity: 0.55,
        });
      }
      return true;
    }

    case 'fuegovolcano': {
      b.box(0, 0, 0, 12.6, 0.85, 11.6, 0x1e293b); // Starry highland volcanic night!
      // Acatenango hiker camp ridge on left
      b.box(-3.8, 0.85, 1.6, 4.6, 4.0, 4.8, 0x334155);
      b.box(-4.0, 4.85, 1.8, 1.6, 1.1, 1.6, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.9 }); // glowing tent!
      // Dramatic erupting 3,763 m Volcán de Fuego on right!
      b.box(2.2, 0.85, -1.2, 7.6, 3.2, 6.6, 0x292524);
      b.box(2.2, 4.05, -1.2, 5.2, 2.8, 4.8, 0x1c1917);
      b.box(2.2, 6.85, -1.2, 2.8, 2.0, 2.8, 0x292524);
      // Molten orange-red lava fountain & glowing volcanic embers!
      b.box(2.2, 8.85, -1.2, 1.8, 2.4, 1.8, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.2 });
      b.box(2.2, 11.25, -1.2, 2.6, 1.2, 2.4, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 1.1 });
      b.box(3.4, 6.4, 0.2, 0.55, 2.8, 0.55, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.0 }); // lava cascade!
      return true;
    }

    // ==========================================
    // 🇵🇦 PANAMA
    // ==========================================
    case 'panamacanal': {
      // Stepped concrete lock walls & two-level Atlantic-to-Pacific water chambers!
      b.box(0, 0, 2.8, 12.6, 0.7, 5.6, 0x0284c7); // lower lock water
      b.box(0, 0, -2.8, 12.6, 2.2, 5.6, 0x0ea5e9); // higher Gatun Lake water!
      // Massive concrete Miraflores lock walls & control tower
      b.box(-4.6, 0, 0, 3.4, 3.4, 11.2, 0x94a3b8);
      b.box(4.6, 0, 0, 3.4, 3.4, 11.2, 0x94a3b8);
      b.box(4.8, 3.4, -1.2, 2.6, 3.2, 3.4, 0xf8fafc); // Miraflores Visitor Pavilion
      // Towering steel V-shaped Mitre Lock Gates dividing the water levels!
      b.box(0, 0.7, 0.0, 5.8, 2.6, 0.65, 0x334155);
      // Giant colorful Panamax container ship transiting the canal!
      b.box(0, 2.2, -3.2, 2.8, 1.1, 4.6, 0x991b1b); // freighter hull
      b.box(0, 3.3, -4.6, 2.4, 1.8, 1.2, 0xf8fafc); // ship bridge
      b.box(-0.6, 3.3, -2.6, 1.1, 1.1, 2.2, 0xf97316); // bright shipping containers!
      b.box(0.6, 3.3, -2.6, 1.1, 1.1, 2.2, 0x22c55e);
      return true;
    }

    case 'panamaskyline': {
      b.box(0, 0, 3.2, 12.4, 0.55, 4.4, 0x0284c7); // Panama Bay
      b.box(0, 0, -1.8, 12.4, 0.85, 5.8, 0x475569); // Cinta Costera waterfront
      // Iconic 243 m 360°-twisting emerald glass F&F Spiral Tower ("El Tornillo")!
      const colors = [0x14b8a6, 0x2dd4bf, 0x0d9488, 0x5eead4, 0x14b8a6, 0x2dd4bf];
      for (let i = 0; i < 6; i++) {
        const offset = Math.sin(i * 1.05) * 0.55;
        const zoff = Math.cos(i * 1.05) * 0.55;
        b.box(offset, 0.85 + i * 1.6, -1.8 + zoff, 2.6, 1.55, 2.6, colors[i], {
          emissive: 0x0d9488,
          emissiveIntensity: 0.35,
        });
      }
      b.box(0, 10.45, -1.8, 0.6, 1.8, 0.6, 0xf8fafc, { emissive: 0x5eead4, emissiveIntensity: 0.8 });
      // Neighboring modern glass Panama Bay skyscrapers
      b.box(-4.0, 0.85, -2.2, 2.2, 6.4, 2.2, 0xbae6fd);
      b.box(4.0, 0.85, -2.2, 2.2, 5.8, 2.2, 0x93c5fd);
      return true;
    }

    case 'sanblasislands': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4); // Crystal San Blas Caribbean!
      b.box(0, 0.55, 0, 9.8, 0.16, 9.2, 0x67e8f9, { opacity: 0.72 });
      // Miniature circular desert-island white coral cay!
      b.box(0, 0.55, 0, 6.8, 0.65, 6.4, 0xf8fafc);
      // Guna Yala thatched bamboo hut right on the white sand
      b.box(1.0, 1.2, 0.4, 2.4, 1.4, 2.2, 0x92400e);
      b.box(1.0, 2.6, 0.4, 3.0, 1.2, 2.8, 0xa16207);
      // Three iconic leaning coconut palms crowning the tiny cay!
      for (const [px, pz, h] of [[-2.0, -1.2, 4.2], [-1.2, 1.6, 3.6], [1.6, -1.8, 3.8]]) {
        b.box(px, 1.2, pz, 0.42, h, 0.42, 0x78350f);
        b.box(px, 1.2 + h, pz, 2.4, 0.75, 2.4, 0x16a34a);
      }
      return true;
    }

    case 'bocasdeltoro': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4); // Warm Bocas del Toro lagoon
      b.box(0, 0.9, 1.4, 11.4, 0.25, 1.4, 0x92400e); // wooden village boardwalk
      // Vibrant Afro-Caribbean overwater clapboard bungalows on stilts!
      const huts = [
        { x: -3.6, col: 0xfacc15, roof: 0xdc2626 },
        { x: 0.0, col: 0xfb7185, roof: 0x0284c7 },
        { x: 3.6, col: 0x2dd4bf, roof: 0xf97316 },
      ];
      for (const h of huts) {
        b.box(h.x, 0.55, -1.4, 2.8, 0.85, 3.0, 0x78350f); // wooden stilts
        b.box(h.x, 1.4, -1.4, 2.6, 2.2, 2.6, h.col);
        b.box(h.x, 3.6, -1.4, 3.1, 1.1, 3.1, h.roof);
      }
      // Bright yellow Caribbean water taxi zipping along the dock
      b.box(-1.2, 0.55, 3.6, 3.0, 0.55, 1.2, 0xfacc15);
      b.box(-1.2, 1.1, 3.6, 1.8, 0.5, 1.0, 0xf8fafc);
      return true;
    }

    // ==========================================
    // 🇧🇸 BAHAMAS
    // ==========================================
    case 'exumapigs': {
      // Electric space-visible cyan Exuma sandbars!
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.55 });
      b.box(0, 0.55, -3.2, 11.4, 0.85, 4.4, 0xf8fafc); // Big Major Cay white beach
      b.box(-3.6, 1.4, -3.6, 0.45, 3.6, 0.45, 0x78350f);
      b.box(-3.6, 5.0, -3.6, 2.8, 0.8, 2.6, 0x16a34a);
      // Cheerful rosy-pink Bahamian Swimming Pigs paddling in the crystal shallows!
      for (const [px, pz, s] of [[-2.0, 1.6, 1.0], [1.4, 2.6, 1.15], [3.6, 0.8, 0.85]]) {
        b.box(px, 0.65, pz, 1.6 * s, 1.0 * s, 1.1 * s, 0xf472b6); // round pink pig body
        b.box(px + 0.9 * s, 0.85, pz, 0.6 * s, 0.6 * s, 0.7 * s, 0xf9a8d4); // cute pig snout!
        b.box(px, 1.65 * s, pz - 0.35 * s, 0.35 * s, 0.35 * s, 0.25 * s, 0xec4899); // pig ears
        b.box(px, 0.55, pz, 2.2 * s, 0.16, 1.8 * s, 0xf0f9ff); // water ripple
      }
      return true;
    }

    case 'atlantisbahamas': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.4, 0x06b6d4); // Paradise Island turquoise lagoon
      b.box(0, 0, -1.8, 12.8, 0.85, 5.6, 0xfef3c7);
      const coral = 0xfb7185;
      const peach = 0xfda4af;
      // Iconic coral-pink twin domed Royal Towers linked by the Bridge Suite!
      for (const tx of [-3.4, 3.4]) {
        b.box(tx, 0.85, -1.8, 3.2, 6.8, 2.8, coral);
        b.box(tx, 7.65, -1.8, 2.4, 1.8, 2.2, peach);
        b.box(tx, 9.45, -1.8, 1.2, 1.6, 1.2, 0x22d3ee); // turquoise turret crown!
      }
      b.box(0, 5.2, -1.8, 4.2, 2.2, 2.2, peach); // Famous Bridge Suite arch!
      // Stepped Mayan Temple shark-tank waterslide on front right!
      b.box(2.4, 0.85, 2.8, 3.2, 1.6, 2.8, 0xd4a96a);
      b.box(2.4, 2.45, 2.8, 2.0, 1.4, 1.8, 0xe8c78b);
      b.box(2.4, 1.6, 4.0, 0.65, 2.2, 1.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.7 });
      return true;
    }

    case 'pinksandsbahamas': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x06b6d4); // Electric turquoise Atlantic waves
      b.box(0, 0.55, -0.4, 12.6, 0.2, 1.4, 0xf0f9ff); // crisp white surf line
      // Iconic 5 km blush-rose coral Pink Sands Beach!
      b.box(0, 0, -2.6, 12.8, 0.9, 5.6, 0xf9a8d4);
      // Pastel Harbour Island Loyalist cottage & beach umbrellas!
      b.box(-2.4, 0.9, -3.4, 3.8, 2.4, 3.0, 0x7dd3fc);
      b.box(-2.4, 3.3, -3.4, 4.2, 1.0, 3.4, 0xf8fafc);
      b.box(2.4, 0.9, -2.2, 0.35, 2.2, 0.35, 0xf8fafc);
      b.box(2.4, 3.1, -2.2, 2.6, 0.65, 2.6, 0xf43f5e); // striped beach umbrella
      b.box(4.6, 0.9, -3.6, 0.45, 3.8, 0.45, 0x78350f);
      b.box(4.6, 4.7, -3.4, 2.6, 0.75, 2.4, 0x16a34a);
      return true;
    }

    case 'deansbluehole': {
      // Glowing shallow electric-turquoise Long Island cove
      b.box(0, 0, 0, 12.8, 0.65, 11.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      // Dramatic 202 m deep midnight-navy circular Dean's Blue Hole sinkhole!
      b.box(0, 0.66, 0.8, 5.4, 0.14, 5.4, 0x1e3a8a);
      b.box(0, 0.68, 0.8, 4.0, 0.14, 4.0, 0x0f172a);
      // White Bahamian limestone coastal cliffs amphitheater curving around the cove!
      b.box(0, 0.65, -4.2, 11.6, 3.2, 3.2, 0xe7dfd1);
      b.box(-4.8, 0.65, -0.8, 2.8, 2.6, 6.2, 0xd6cfc2);
      b.box(4.8, 0.65, -0.8, 2.8, 2.6, 6.2, 0xd6cfc2);
      b.box(0, 3.85, -4.2, 11.2, 0.75, 3.0, 0x22c55e); // coastal scrub crown
      return true;
    }

    case 'hopetownlighthouse': {
      b.box(0, 0, 2.2, 12.6, 0.55, 6.8, 0x06b6d4); // Sheltered Hope Town Harbour
      b.box(0, 0, -2.4, 12.6, 0.95, 5.2, 0x22c55e); // Elbow Cay grassy shore
      // Iconic 1864 candy-striped red-and-white Elbow Reef Lighthouse!
      const stripes = [0xf8fafc, 0xdc2626, 0xf8fafc, 0xdc2626, 0xf8fafc];
      stripes.forEach((col, i) => {
        b.box(-0.6, 0.95 + i * 1.5, -2.0, 2.2 - i * 0.12, 1.5, 2.2 - i * 0.12, col);
      });
      // Glowing hand-wound Fresnel kerosene lantern top!
      b.box(-0.6, 8.45, -2.0, 1.9, 1.0, 1.9, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      b.box(-0.6, 9.45, -2.0, 1.5, 0.9, 1.5, 0x1e293b);
      // Keeper's crisp white Bahamian cottage & moored sailboat
      b.box(2.8, 0.95, -2.4, 3.0, 1.8, 2.6, 0xf8fafc);
      b.box(2.8, 2.75, -2.4, 3.2, 0.8, 2.8, 0xdc2626);
      b.box(1.8, 0.55, 2.8, 2.4, 0.5, 1.0, 0xf8fafc);
      b.box(1.8, 1.05, 2.8, 0.18, 2.8, 1.4, 0xf8fafc);
      return true;
    }

    default:
      return false;
  }
}

// Ensure Vite reloads active WebGL scenes cleanly if voxel builders are edited
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    window.location.reload();
  });
}
