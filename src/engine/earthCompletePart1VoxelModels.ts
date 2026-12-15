import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Earth Complete Part 1 (77 models):
// Suriname, Mauritania, Chad, Niger, São Tomé and Príncipe, Micronesia, Haiti, Malawi, Cameroon, Côte d’Ivoire, Djibouti
export function buildEarthCompletePart1VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // SURINAME (7)
    // ==========================================
    case 'srparamaribocathedral': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Paramaribo grassy square
      b.box(0, 0.7, 0.4, 9.8, 0.25, 9.6, 0xe2e8f0); // Paved forecourt
      // Largest wooden cathedral in the Americas — warm ochre & cream clapboard!
      b.box(0, 0.95, -1.2, 7.6, 4.8, 6.8, 0xfde68a);
      b.box(0, 5.75, -1.2, 6.8, 1.8, 6.6, 0x94a3b8); // steep pitched roof
      // Arched Neo-Gothic red doors & rose window!
      b.box(0, 1.1, 2.25, 1.8, 2.6, 0.2, 0x991b1b);
      b.box(0, 4.3, 2.25, 1.3, 1.3, 0.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      // Iconic twin 44 m Neo-Gothic wooden bell towers & sharp spires!
      for (const tx of [-2.8, 2.8]) {
        b.box(tx, 0.95, 1.6, 2.1, 7.2, 2.1, 0xfef3c7);
        b.box(tx, 8.15, 1.6, 1.8, 2.2, 1.8, 0xd97706);
        b.box(tx, 10.35, 1.6, 1.0, 2.4, 1.0, 0x475569); // tall Neo-Gothic spire!
        b.box(tx, 12.75, 1.6, 0.26, 0.9, 0.26, 0xfacc15); // golden cross
      }
      return true;
    }

    case 'srbrownsberg': {
      b.box(0, 0, 2.8, 13.0, 0.55, 6.0, 0x0369a1); // Vast Brokopondo Reservoir below
      // Tiny emerald rainforest islands dotting the reservoir!
      b.box(-3.6, 0.55, 3.6, 2.0, 0.75, 1.8, 0x16a34a);
      b.box(3.4, 0.55, 3.2, 2.2, 0.85, 1.8, 0x15803d);
      // Towering 500 m laterite & Amazonian rainforest Brownsberg Plateau!
      b.box(0, 0, -2.4, 13.0, 3.2, 6.4, 0x9a3412);
      b.box(0, 3.2, -2.6, 12.2, 2.4, 5.6, 0x15803d);
      b.box(0, 5.6, -2.8, 10.4, 1.2, 4.4, 0x166534);
      // Cascading Irene & Leo silver jungle waterfall plunging down mossy rock!
      b.box(2.2, 0.8, 0.75, 1.4, 4.8, 0.5, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      // Wooden Mazaroni observation hut & mist cloud atop ridge!
      b.box(-3.0, 6.8, -2.2, 2.6, 1.4, 2.0, 0x92400e);
      b.box(-3.0, 8.2, -2.2, 3.0, 0.55, 2.4, 0xd97706);
      b.box(1.4, 7.6, -3.2, 4.4, 0.8, 2.2, 0xf8fafc, { opacity: 0.72 });
      return true;
    }

    case 'srfortzeelandia': {
      b.box(0, 0, 3.0, 13.0, 0.55, 5.6, 0x0284c7); // Broad Suriname River
      b.box(0, 0, -2.0, 13.0, 0.9, 7.2, 0x16a34a); // Waterfront lawn
      // 1667 pentagonal red-brick Fort Zeelandia ramparts!
      b.box(-2.4, 0.9, -1.6, 6.6, 3.2, 5.2, 0xb91c1c);
      b.box(-5.2, 0.9, 0.8, 2.0, 3.2, 2.0, 0x991b1b); // corner brick bastion
      b.box(0.4, 0.9, 0.8, 2.0, 3.2, 2.0, 0x991b1b);
      b.box(-2.4, 4.1, -1.8, 4.4, 1.8, 3.2, 0xf8fafc); // white wooden museum wing
      b.box(-2.4, 5.9, -1.8, 4.8, 0.75, 3.5, 0x78350f);
      // Iconic white Dutch colonial officers' house with emerald shutters on right!
      b.box(3.8, 0.9, -2.2, 3.8, 3.6, 3.2, 0xf8fafc);
      b.box(3.8, 4.5, -2.2, 4.2, 0.9, 3.6, 0xb91c1c);
      b.box(3.0, 2.2, -0.55, 0.75, 1.1, 0.16, 0x15803d);
      b.box(4.6, 2.2, -0.55, 0.75, 1.1, 0.16, 0x15803d);
      return true;
    }

    case 'srcommewijne': {
      b.box(0, 0, 2.0, 13.0, 0.55, 7.6, 0x0d9488); // Tranquil Commewijne estuary
      b.box(0, 0, -3.2, 13.0, 0.9, 4.8, 0x15803d); // Lush plantation riverbank
      // Restored 18th-century white-and-green Frederiksdorp wooden heritage houses!
      for (const hx of [-3.6, 1.0]) {
        b.box(hx, 0.9, -3.4, 3.4, 2.8, 2.8, 0xf8fafc);
        b.box(hx, 3.7, -3.4, 3.8, 0.8, 3.2, 0x166534);
      }
      // Wooden heritage pier extending out over the river!
      b.box(-2.0, 0.85, 0.8, 1.8, 0.32, 4.4, 0x92400e);
      // Playful pink-bellied Guiana river dolphins (profosu) leaping in the waves!
      for (const [dx, dz, dy] of [[1.8, 2.2, 1.2], [4.2, 3.2, 1.6]]) {
        b.box(dx, dy, dz, 1.8, 0.55, 0.7, 0x94a3b8);
        b.box(dx, dy - 0.18, dz, 1.6, 0.25, 0.65, 0xf472b6); // iconic pink belly!
        b.box(dx, 0.55, dz, 1.5, 0.16, 1.2, 0xe0f2fe);
      }
      return true;
    }

    case 'srvoltzberg': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x14532d); // Unbroken UNESCO Amazon canopy
      b.box(0, 0.7, 3.8, 12.6, 0.22, 2.8, 0x0284c7); // Foaming Raleighvallen Coppename rapids
      b.box(0, 0.92, 3.8, 10.6, 0.18, 0.8, 0xe0f2fe);
      // Colossal 240 m bald smooth granite dome of Voltzberg!
      b.box(0, 0.7, -1.4, 9.6, 2.4, 6.6, 0x57534e);
      b.box(0, 3.1, -1.6, 7.8, 2.6, 5.4, 0x78716c);
      b.box(0, 5.7, -1.8, 5.6, 2.0, 4.0, 0xa8a29e); // smooth bald granite crown!
      // Tall emerald jungle trees & scarlet cock-of-the-rock accent!
      for (const [tx, tz] of [[-4.8, 1.4], [4.8, 1.2]]) {
        b.box(tx, 0.7, tz, 0.55, 3.0, 0.55, 0x78350f);
        b.box(tx, 3.7, tz, 2.4, 1.2, 2.4, 0x16a34a);
      }
      b.box(4.8, 4.9, 1.2, 0.55, 0.55, 0.55, 0xf97316); // bright orange cock-of-the-rock!
      return true;
    }

    case 'srgalibiturtles': {
      b.box(0, 0, 2.8, 13.0, 0.55, 6.0, 0x0f172a); // Starlit Atlantic Ocean surf
      b.box(0, 0.55, 0.8, 12.6, 0.16, 1.0, 0x38bdf8); // Moonlit surf line
      b.box(0, 0, -2.4, 13.0, 0.9, 6.2, 0xeab308); // Warm golden Galibi nesting sand
      // Giant 2-meter Leatherback Sea Turtle nesting on the golden beach!
      b.box(0.4, 0.9, -0.4, 3.2, 0.9, 2.4, 0x1e293b); // ridged dark leatherback carapace
      b.box(0.4, 1.8, -0.4, 2.6, 0.22, 0.3, 0x475569); // longitudinal shell ridge
      b.box(0.4, 1.0, 1.1, 1.0, 0.65, 0.9, 0x334155); // turtle head
      b.box(-1.6, 0.95, 0.2, 1.4, 0.25, 0.85, 0x334155); // giant front flippers
      b.box(2.4, 0.95, 0.2, 1.4, 0.25, 0.85, 0x334155);
      // Shady Kalina indigenous palm hut & coconut palms behind!
      b.box(-4.2, 0.9, -3.6, 2.8, 1.6, 2.2, 0x92400e);
      b.box(-4.2, 2.5, -3.6, 3.2, 0.75, 2.6, 0xd97706);
      b.box(4.2, 0.9, -3.6, 0.38, 3.6, 0.38, 0x78350f);
      b.box(4.2, 4.5, -3.6, 2.4, 0.7, 2.4, 0x16a34a);
      return true;
    }

    case 'srtafelberg': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Pristine Central Suriname Amazon canopy
      // Flat-topped 1,026 m sheer rose-sandstone Guiana Shield Tepui!
      b.box(0, 0.7, -0.8, 10.6, 2.0, 7.6, 0x166534); // forested talus skirt
      b.box(0, 2.7, -0.8, 8.6, 5.2, 6.0, 0xb45309); // sheer rose-ochre sandstone cliff!
      b.box(0, 7.9, -0.8, 8.8, 0.85, 6.2, 0x22c55e); // flat emerald lost-world plateau top!
      // Slender misty silver ribbon waterfall plunging straight off the mesa cliff!
      b.box(2.2, 1.2, 2.35, 0.95, 6.8, 0.4, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(2.2, 0.7, 3.2, 2.8, 0.25, 2.2, 0x06b6d4); // jungle plunge pool
      b.box(-2.4, 8.6, -1.0, 4.2, 0.8, 2.4, 0xf8fafc, { opacity: 0.72 });
      return true;
    }

    // ==========================================
    // MAURITANIA (7)
    // ==========================================
    case 'mrrichateye': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xeab308); // Adrar golden Sahara floor
      // Iconic 40 km concentric bullseye rings of the Eye of the Sahara!
      b.box(0, 0.65, 0, 11.4, 0.45, 10.6, 0x3b82f6); // Outer blue-gray quartzite ring!
      b.box(0, 1.1, 0, 9.6, 0.35, 8.8, 0xfde68a); // Golden sand trough
      b.box(0, 1.45, 0, 7.6, 0.55, 7.0, 0x1d4ed8); // Second deep blue-slate rock ridge!
      b.box(0, 2.0, 0, 5.6, 0.4, 5.2, 0xd97706); // Ochre sandstone ring
      b.box(0, 2.4, 0, 3.8, 0.65, 3.6, 0x0ea5e9); // Inner luminous quartzite eye ring!
      b.box(0, 3.05, 0, 1.9, 0.55, 1.8, 0xfef3c7); // Central eroded dome core!
      return true;
    }

    case 'mrchinguetti': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xeab308); // Shifting golden Sahara dunes
      // Sweeping golden dune encroaching on right!
      b.box(4.6, 0.7, -2.4, 3.8, 2.6, 6.4, 0xf59e0b);
      // 13th-century UNESCO Chinguetti dry-stone mosque & manuscript library courtyard!
      b.box(-1.0, 0.7, -0.6, 8.2, 3.2, 6.4, 0xb45309);
      b.box(-1.0, 0.7, 2.65, 1.4, 2.0, 0.25, 0x451a03); // wooden desert library door
      // Iconic square dry-stone minaret crowned with five white ostrich eggs!
      b.box(-1.6, 3.9, -1.2, 2.8, 5.6, 2.8, 0xa16207);
      b.box(-1.6, 9.5, -1.2, 3.0, 0.55, 3.0, 0x92400e);
      for (const [ex, ez] of [[-2.6, -2.2], [-0.6, -2.2], [-2.6, -0.2], [-0.6, -0.2], [-1.6, -1.2]]) {
        b.box(ex, 10.05, ez, 0.45, 0.6, 0.45, 0xf8fafc); // iconic five white ostrich eggs!
      }
      return true;
    }

    case 'mrbancdarguin': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x06b6d4); // Shallow turquoise Banc d'Arguin flats
      // Towering golden Sahara sand dunes rolling straight into the Atlantic Ocean!
      b.box(0, 0, -3.2, 13.0, 1.4, 5.2, 0xeab308);
      b.box(-2.4, 1.4, -3.8, 8.6, 2.0, 3.8, 0xf59e0b);
      // Traditional wind-powered Imraguen wooden lanche sailboat with white lateen sail!
      b.box(2.6, 0.55, 2.6, 4.4, 0.85, 1.4, 0x78350f);
      b.box(2.6, 1.4, 2.6, 0.2, 4.4, 0.2, 0x451a03);
      b.box(3.2, 2.4, 2.6, 2.6, 3.2, 0.22, 0xf8fafc);
      // Flock of rose-pink Greater Flamingos wading in the crystal shallows!
      for (const [fx, fz] of [[-3.8, 2.0], [-2.4, 3.2], [-1.2, 1.6], [-4.4, 3.4]]) {
        b.box(fx, 0.55, fz, 0.2, 1.2, 0.2, 0xfb7185);
        b.box(fx, 1.75, fz, 0.85, 0.65, 0.55, 0xf472b6);
      }
      return true;
    }

    case 'mrouadane': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Saharan wadi floor
      // Stepped terraced hillside of 12th-century Old Ouadane dry-stone ruins!
      b.box(0, 0.7, -3.2, 12.2, 2.6, 4.8, 0x78350f);
      b.box(0, 3.3, -3.8, 10.6, 2.4, 3.6, 0x92400e);
      // Stacked rose-brown stone merchant houses cascading down the escarpment!
      for (const [hx, hy, hz] of [[-3.8, 3.3, -1.8], [0, 5.7, -3.4], [3.6, 3.3, -1.8], [-1.8, 0.7, 0.2], [2.0, 0.7, 0.4]]) {
        b.box(hx, hy, hz, 2.6, 2.2, 2.2, 0xb45309);
        b.box(hx, hy + 0.5, hz + 1.12, 0.7, 1.0, 0.14, 0x1e293b);
      }
      // Verdant date-palm caravan oasis wadi at foot of ruins!
      for (const [px, pz] of [[-4.0, 3.8], [0, 4.2], [4.2, 3.6]]) {
        b.box(px, 0.7, pz, 0.36, 3.0, 0.36, 0x78350f);
        b.box(px, 3.7, pz, 2.2, 0.7, 2.2, 0x16a34a);
      }
      return true;
    }

    case 'mrterjitoasis': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd97706); // Adrar canyon floor
      // Narrow glowing red sandstone gorge walls hiding the secret oasis!
      b.box(-4.6, 0.7, -1.2, 3.8, 6.8, 8.8, 0xb91c1c);
      b.box(4.6, 0.7, -1.2, 3.8, 6.8, 8.8, 0xc2410c);
      b.box(0, 0.7, -4.6, 6.4, 6.4, 2.4, 0x9a3412);
      // Crystal-clear turquoise spring pool & dripping moss cliff!
      b.box(0, 0.7, 1.2, 5.4, 0.25, 7.6, 0x06b6d4);
      b.box(0, 1.0, -3.3, 1.6, 4.4, 0.45, 0x67e8f9);
      // Dense rustling roof of tall green date palms inside the narrow gorge!
      for (const [px, pz] of [[-1.6, -1.2], [1.6, -0.4], [-1.4, 2.4], [1.6, 3.2]]) {
        b.box(px, 0.7, pz, 0.36, 4.2, 0.36, 0x78350f);
        b.box(px, 4.9, pz, 2.4, 0.8, 2.4, 0x16a34a);
      }
      return true;
    }

    case 'mrbenamera': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xeab308); // Open Tiris Zemmour gravel plains
      // Colossal 633 m smooth dark-ochre Ben Amera monolith (Africa's largest)!
      b.box(-0.6, 0.7, -1.4, 10.0, 3.0, 6.6, 0x78716c);
      b.box(-0.6, 3.7, -1.6, 8.4, 3.2, 5.4, 0x57534e);
      b.box(-0.6, 6.9, -1.8, 6.2, 2.0, 4.2, 0x78716c); // rounded granite dome crown!
      // Legendary 2.5-kilometer Sahara Iron Ore Train rumbling past in front!
      b.box(0, 0.7, 3.8, 13.0, 0.16, 1.0, 0x334155); // iron-ore rail tracks
      b.box(-4.2, 0.86, 3.8, 2.6, 1.35, 1.2, 0xf59e0b); // diesel locomotive
      for (const cx of [-1.2, 1.4, 4.0]) {
        b.box(cx, 0.86, 3.8, 2.2, 1.05, 1.15, 0x475569); // iron-ore hopper wagons!
        b.box(cx, 1.91, 3.8, 1.8, 0.35, 0.9, 0x991b1b); // dark red iron ore mounds!
      }
      return true;
    }

    case 'mrnouakchottboats': {
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x0284c7); // Rolling Atlantic Ocean surf
      b.box(0, 0.55, 0.8, 12.6, 0.18, 1.1, 0xe0f2fe); // White breaking wave
      b.box(0, 0, -2.6, 13.0, 0.9, 6.2, 0xfde68a); // Golden Sahara shoreline
      // Kaleidoscope of brightly hand-painted Mauritanian wooden pirogues!
      const boatColors = [0xef4444, 0x06b6d4, 0xfacc15, 0x2563eb, 0x22c55e];
      for (let i = 0; i < 5; i++) {
        const bx = -4.6 + i * 2.3;
        const bz = -1.2 + (i % 2) * 1.4;
        b.box(bx, 0.9, bz, 1.35, 0.85, 4.4, boatColors[i]);
        b.box(bx, 1.75, bz + 2.0, 0.45, 0.9, 0.45, 0xf8fafc); // iconic sweeping curved prow!
        b.box(bx, 1.75, bz - 0.6, 0.2, 2.2, 0.2, 0x78350f); // flag mast
        b.box(bx + 0.4, 3.4, bz - 0.6, 0.75, 0.45, 0.14, boatColors[(i + 2) % 5]);
      }
      return true;
    }

    // ==========================================
    // CHAD (7)
    // ==========================================
    case 'tdennediarch': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd97706); // Ennedi golden-red desert floor
      // World-famous 120 m tall Aloba Sandstone Arch!
      b.box(-4.2, 0.7, -0.8, 3.0, 8.6, 3.8, 0x9a3412);
      b.box(4.2, 0.7, -0.8, 3.0, 8.6, 3.8, 0x9a3412);
      b.box(0, 8.0, -0.8, 11.4, 1.8, 3.6, 0xb45309); // soaring 120 m sandstone span!
      // Dark Guelta d'Archei canyon waterhole & Saharan camel below!
      b.box(0.8, 0.7, 2.6, 5.2, 0.22, 3.4, 0x0f172a);
      b.box(-2.4, 0.7, 2.8, 1.4, 1.5, 0.85, 0xfde68a); // desert camel silhouette
      b.box(-2.4, 2.2, 2.8, 0.65, 0.5, 0.65, 0xeab308); // camel hump
      return true;
    }

    case 'tdouniangalakes': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xeab308); // Hyper-arid Sahara plateau
      // Iconic multi-colored parallel Lakes of Ounianga separated by golden dune fingers!
      b.box(-3.6, 0.7, 0.4, 2.8, 0.22, 9.4, 0x0284c7); // Sapphire Lake
      b.box(-1.6, 0.7, -0.4, 1.4, 1.6, 9.6, 0xf59e0b); // Sweeping golden sand tongue!
      b.box(0.4, 0.7, 0.4, 2.6, 0.22, 9.4, 0x10b981); // Emerald Lake!
      b.box(2.4, 0.7, -0.4, 1.4, 1.8, 9.6, 0xeab308); // Second golden sand finger!
      b.box(4.4, 0.7, 0.4, 2.4, 0.22, 9.4, 0xf43f5e); // Mineral rose-pink Lake Yoan!
      // Date-palm clusters fringing the oasis shore!
      for (const [px, pz] of [[-1.6, 3.8], [2.4, -3.6], [-5.2, -2.4]]) {
        b.box(px, 2.2, pz, 0.32, 2.2, 0.32, 0x78350f);
        b.box(px, 4.4, pz, 1.8, 0.6, 1.8, 0x16a34a);
      }
      return true;
    }

    case 'tdzakouma': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xca8a04); // Golden Salamat dry-season floodplain
      b.box(-1.0, 0.7, 2.2, 7.6, 0.2, 4.2, 0x0284c7); // Rigueik Pan watering hole
      // Tightly bonded Zakouma elephant herd drinking beside the pan!
      for (const [ex, ez] of [[-3.4, -1.2], [-0.8, -1.8], [1.6, -1.0]]) {
        b.box(ex, 0.7, ez, 1.8, 1.8, 2.4, 0x64748b);
        b.box(ex, 1.0, ez + 1.4, 0.45, 1.4, 0.45, 0x64748b); // trunk
        b.box(ex - 0.35, 1.3, ez + 1.3, 0.16, 0.18, 0.75, 0xf8fafc); // white tusk
        b.box(ex + 0.35, 1.3, ez + 1.3, 0.16, 0.18, 0.75, 0xf8fafc);
      }
      // Tall Kordofan giraffe & acacia tree on right!
      b.box(4.4, 0.7, 0.6, 1.2, 1.6, 1.6, 0xd97706);
      b.box(4.4, 2.3, 1.1, 0.55, 2.6, 0.55, 0xf59e0b); // long giraffe neck!
      b.box(4.2, 0.7, -3.2, 0.45, 3.6, 0.45, 0x78350f);
      b.box(4.2, 4.3, -3.2, 3.2, 0.75, 2.8, 0x15803d);
      return true;
    }

    case 'tdemikoussi': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd97706); // Tibesti Saharan desert floor
      // Massive 3,445 m dark-basalt shield volcano cone of Emi Koussi!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.7 + i * 1.1, 0, 11.8 - i * 1.0, 1.15, 10.6 - i * 0.9, i % 2 === 0 ? 0x334155 : 0x475569);
      }
      // Dazzling chalk-WHITE Era Kohor volcanic natron salt floor inside the dark caldera!
      b.box(0, 7.3, 0, 5.4, 0.4, 4.8, 0xf8fafc, { emissive: 0xe2e8f0, emissiveIntensity: 0.35 });
      b.box(0, 7.7, 0, 2.4, 0.25, 2.2, 0xe0f2fe);
      return true;
    }

    case 'tdlakechad': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0d9488); // Shallow emerald Lake Chad channels
      // Floating green papyrus islands & woven Buduma village huts!
      b.box(-2.8, 0.55, -1.8, 5.4, 0.5, 4.6, 0x16a34a);
      b.box(3.4, 0.55, -2.6, 4.4, 0.5, 4.0, 0x15803d);
      for (const [hx, hz] of [[-3.6, -2.0], [-1.4, -1.6], [3.2, -2.6]]) {
        b.box(hx, 1.05, hz, 1.7, 1.5, 1.7, 0xd97706);
        b.box(hx, 2.55, hz, 1.9, 0.85, 1.9, 0xfacc15); // conical reed hut roof
      }
      // Graceful curved golden papyrus kadei reed boats gliding down the channel!
      for (const [bx, bz] of [[-1.2, 3.0], [2.8, 2.2]]) {
        b.box(bx, 0.55, bz, 4.2, 0.65, 1.15, 0xeab308);
        b.box(bx - 1.9, 1.2, bz, 0.55, 0.85, 0.65, 0xfacc15); // curved upturned papyrus prow!
      }
      return true;
    }

    case 'tdgaouivillage': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Sunlit Gaoui village plaza
      // Hand-painted geometric Sao-heritage adobe courtyard houses!
      b.box(-2.4, 0.7, -1.8, 5.6, 3.8, 4.4, 0xc2965c);
      b.box(3.2, 0.7, -2.0, 4.4, 3.2, 4.0, 0xb45309);
      // Vibrant crimson, white & cobalt geometric mural bands across clay walls!
      b.box(-2.4, 2.6, 0.45, 5.2, 0.65, 0.16, 0xdc2626);
      b.box(-2.4, 1.9, 0.45, 5.2, 0.45, 0.16, 0xf8fafc);
      b.box(3.2, 2.4, 0.05, 4.0, 0.65, 0.16, 0x2563eb);
      b.box(3.2, 1.7, 0.05, 4.0, 0.45, 0.16, 0xfacc15);
      // Giant handcrafted ancient-style Sao terracotta pottery jars in front!
      for (const [jx, jz, jh] of [[-3.6, 3.2, 1.6], [-1.6, 3.6, 1.2], [2.4, 3.0, 1.8], [4.2, 3.4, 1.3]]) {
        b.box(jx, 0.7, jz, 1.1, jh, 1.1, 0xb91c1c);
        b.box(jx, 0.7 + jh, jz, 0.65, 0.45, 0.65, 0x991b1b);
      }
      return true;
    }

    case 'tdndjamenamosque': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xe2e8f0); // Marble N'Djamena plaza
      // Luminous cream-stone Grand Mosque sanctuary & arched courtyard!
      b.box(0, 0.7, -1.2, 9.6, 4.0, 6.2, 0xf8fafc);
      for (const ax of [-3.2, -1.6, 0, 1.6, 3.2]) {
        b.box(ax, 1.1, 1.95, 0.9, 2.2, 0.18, 0x15803d); // emerald arched portals
      }
      // Bright emerald-green central dome!
      b.box(0, 4.7, -1.2, 4.8, 1.6, 4.8, 0xf1f5f9);
      b.box(0, 6.3, -1.2, 4.0, 2.2, 4.0, 0x16a34a);
      b.box(0, 8.5, -1.2, 0.4, 1.1, 0.4, 0xfacc15);
      // Twin slender ivory minarets flanking the facade!
      for (const mx of [-4.6, 4.6]) {
        b.box(mx, 0.7, 2.0, 1.4, 8.6, 1.4, 0xf8fafc);
        b.box(mx, 9.3, 2.0, 1.6, 0.7, 1.6, 0x16a34a);
        b.box(mx, 10.0, 2.0, 0.8, 1.5, 0.8, 0x15803d);
      }
      return true;
    }

    // ==========================================
    // NIGER (7)
    // ==========================================
    case 'neagadezmosque': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Historic Agadez desert plaza
      b.box(0, 0.7, -0.4, 10.2, 2.6, 7.4, 0xc2965c); // 1515 mudbrick prayer hall
      // World's tallest sun-dried mudbrick minaret (27 m tapered pyramid)!
      for (let i = 0; i < 8; i++) {
        const w = 4.6 - i * 0.44;
        b.box(0, 3.3 + i * 1.25, -0.6, w, 1.28, w, i % 2 === 0 ? 0xb45309 : 0xa16207);
        // Iconic bristling acacia-wood porcupine beams protruding on all 4 sides!
        if (i < 7) {
          b.box(0, 3.8 + i * 1.25, -0.6, w + 1.6, 0.22, 0.22, 0x451a03);
          b.box(0, 3.8 + i * 1.25, -0.6, 0.22, 0.22, w + 1.6, 0x451a03);
        }
      }
      b.box(0, 13.3, -0.6, 0.8, 0.8, 0.8, 0x92400e); // earthen summit crown
      return true;
    }

    case 'neairtenere': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xeab308); // Vast golden Ténéré Sand Sea
      // Dark volcanic granite Aïr Mountains rising behind on left!
      for (let i = 0; i < 5; i++) {
        b.box(-3.2, 0.7 + i * 1.2, -2.6, 6.2 - i * 0.9, 1.25, 5.4 - i * 0.8, i % 2 === 0 ? 0x1e293b : 0x334155);
      }
      // Sweeping 300 m golden Temet singing sand dune curving right!
      b.box(3.0, 0.7, -1.6, 6.4, 2.4, 6.6, 0xf59e0b);
      b.box(3.6, 3.1, -2.2, 4.4, 2.0, 4.6, 0xfacc15);
      // Iconic Azalai Tuareg salt camel caravan crossing the golden sand!
      for (const [cx, cz] of [[-2.6, 3.4], [0, 3.0], [2.6, 3.6]]) {
        b.box(cx, 0.7, cz, 1.4, 1.3, 0.8, 0xfef3c7);
        b.box(cx, 2.0, cz, 0.7, 0.65, 0.7, 0x2563eb); // indigo-robed Tuareg rider!
      }
      return true;
    }

    case 'nedabousgiraffes': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xeab308); // Aïr desert sand plain
      // Sloping dark-varnished desert sandstone outcrop!
      b.box(0, 0.7, -1.0, 10.6, 2.6, 7.2, 0x78350f);
      b.box(0, 3.3, -1.6, 9.2, 2.8, 5.4, 0x57534e);
      // World's largest life-sized animal petroglyph — twin carved golden giraffes!
      // Tall 6.35 m bull giraffe relief
      b.box(-1.2, 3.4, 1.15, 2.2, 1.4, 0.25, 0xfde68a); // body
      b.box(-0.6, 4.8, 1.15, 0.75, 2.6, 0.25, 0xfde68a); // tall carved neck!
      b.box(-0.2, 7.2, 1.15, 1.1, 0.6, 0.25, 0xfde68a); // head & ossicones
      b.box(-2.0, 2.0, 1.15, 0.45, 1.4, 0.25, 0xfde68a); // hind legs
      b.box(-0.4, 2.0, 1.15, 0.45, 1.4, 0.25, 0xfde68a); // front legs
      // Companion female giraffe carving right beside it!
      b.box(2.4, 2.8, 1.15, 1.8, 1.1, 0.25, 0xfacc15);
      b.box(2.8, 3.9, 1.15, 0.6, 2.0, 0.25, 0xfacc15);
      return true;
    }

    case 'newnationalpark': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x65a30d); // West African savanna plateau
      // Iconic giant W-shaped Niger River double-loop meander!
      b.box(-4.2, 0.7, -0.6, 1.8, 0.22, 8.2, 0x0284c7);
      b.box(-2.4, 0.7, 2.6, 2.8, 0.22, 1.8, 0x0284c7);
      b.box(-0.8, 0.7, 0.2, 1.8, 0.22, 6.2, 0x0284c7);
      b.box(1.0, 0.7, -2.4, 2.8, 0.22, 1.8, 0x0284c7);
      b.box(2.8, 0.7, 0.4, 1.8, 0.22, 7.2, 0x0284c7);
      // Red Tapoa cliff ridge & West African savanna elephants!
      b.box(-4.6, 0.7, -4.4, 3.4, 2.6, 2.6, 0xb45309);
      b.box(4.6, 0.7, 2.4, 1.8, 1.8, 2.4, 0x64748b); // elephant
      b.box(4.6, 0.7, -2.8, 0.45, 3.2, 0.45, 0x78350f);
      b.box(4.6, 3.9, -2.8, 2.6, 0.75, 2.4, 0x15803d);
      return true;
    }

    case 'nekouregiraffes': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd97706); // Sun-dappled Kouré laterite plateau
      // Lush green tiger-bush acacia trees!
      for (const [tx, tz] of [[-4.4, -2.4], [4.2, -2.6], [-3.8, 2.8]]) {
        b.box(tx, 0.7, tz, 0.45, 4.2, 0.45, 0x78350f);
        b.box(tx, 4.9, tz, 3.2, 0.85, 2.8, 0x15803d);
      }
      // Three luminous pale-honey West African Giraffes (world's last wild herd)!
      for (const [gx, gz, gh] of [[-1.6, 0.4, 3.4], [1.4, -0.4, 4.0], [3.6, 2.4, 2.6]]) {
        b.box(gx, 0.7, gz, 0.32, 1.8, 0.32, 0xf8fafc); // iconic pure-white legs!
        b.box(gx + 0.8, 0.7, gz, 0.32, 1.8, 0.32, 0xf8fafc);
        b.box(gx + 0.4, 2.5, gz, 1.6, 1.1, 0.9, 0xfde68a); // pale-honey spotted body!
        b.box(gx + 0.9, 3.6, gz, 0.55, gh, 0.55, 0xfef08a); // tall graceful neck!
        b.box(gx + 1.2, 3.6 + gh, gz, 0.95, 0.5, 0.55, 0xfde68a);
      }
      return true;
    }

    case 'nezinderpalace': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Historic Birni quarter plaza
      // 1852 Sultan of Damagaram embossed Hausa mudbrick palace!
      b.box(0, 0.7, -1.4, 10.4, 4.4, 5.4, 0xc2410c);
      // Iconic horned Sahelian pinnacles along the roofline!
      for (const px of [-4.8, -2.4, 0, 2.4, 4.8]) {
        b.box(px, 5.1, 1.0, 0.85, 1.8, 0.85, 0xb45309);
      }
      // Boldly embossed white-and-ochre Hausa tubali relief facade around portal!
      b.box(0, 0.7, 1.35, 3.2, 4.2, 0.35, 0xfef3c7);
      b.box(0, 0.7, 1.55, 1.6, 2.6, 0.25, 0x1e293b);
      // Colorful neighboring Birni courtyard walls in turquoise & gold!
      b.box(-4.6, 0.7, 3.4, 2.8, 2.2, 2.4, 0x06b6d4);
      b.box(4.6, 0.7, 3.4, 2.8, 2.2, 2.4, 0xfacc15);
      return true;
    }

    case 'neniameymosque': {
      b.box(0, 0, 3.6, 13.0, 0.55, 4.4, 0x0284c7); // Broad sunset Niger River
      b.box(0, 0, -2.0, 13.0, 0.85, 7.6, 0xe2e8f0); // Niamey Grand Mosque courtyard
      // White stone & emerald-green ceramic tile sanctuary!
      b.box(-0.6, 0.85, -2.2, 8.6, 3.8, 5.4, 0xf8fafc);
      b.box(-0.6, 4.65, -2.2, 4.4, 2.4, 4.4, 0x16a34a); // bright emerald central dome!
      b.box(-3.6, 4.65, -2.2, 2.0, 1.4, 2.0, 0x22c55e);
      b.box(2.4, 4.65, -2.2, 2.0, 1.4, 2.0, 0x22c55e);
      // Famous 171-step green-and-white panoramic minaret on right!
      b.box(4.4, 0.85, -1.6, 1.8, 9.2, 1.8, 0xf8fafc);
      b.box(4.4, 7.6, -1.6, 2.1, 0.6, 2.1, 0x16a34a);
      b.box(4.4, 10.05, -1.6, 1.2, 1.6, 1.2, 0x15803d);
      return true;
    }

    // ==========================================
    // SÃO TOMÉ AND PRÍNCIPE (7)
    // ==========================================
    case 'stpicocaogrande': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x14532d); // Dense equatorial Obô rainforest
      // Lush undulating emerald foothills!
      b.box(0, 0.7, -0.6, 10.8, 2.2, 8.8, 0x15803d);
      b.box(0, 2.9, -0.8, 8.2, 1.6, 6.8, 0x166534);
      // Jaw-dropping 370 m sheer needle-sharp phonolite volcanic plug Pico Cão Grande!
      b.box(0, 4.5, -0.8, 3.4, 3.4, 3.2, 0x334155);
      b.box(0, 7.9, -0.8, 2.4, 3.6, 2.3, 0x475569);
      b.box(0, 11.5, -0.8, 1.5, 3.2, 1.4, 0x57534e); // razor-thin volcanic fang!
      b.box(0, 14.7, -0.8, 0.85, 1.4, 0.85, 0x15803d); // mossy jungle tip!
      // Dramatic swirling silver cloud collar wrapping the spire!
      b.box(0, 9.4, -0.8, 6.4, 0.9, 4.4, 0xf8fafc, { opacity: 0.72 });
      return true;
    }

    case 'strolasequator': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Equatorial Gulf of Guinea waters
      b.box(0, 0.55, 0, 9.8, 1.2, 8.8, 0x16a34a); // Palm-covered volcanic Ilhéu das Rolas
      // Iconic circular stone World-Map Mosaic Plaza & bright golden 0°00′ Equator line!
      b.box(0, 1.75, 0, 7.2, 0.35, 6.4, 0xe7dcc8);
      b.box(0, 2.1, 0, 7.4, 0.14, 0.42, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.65 }); // 0°00′ Equator line!
      // 1936 Gago Coutinho Equator obelisk monument!
      b.box(0, 2.1, -1.6, 1.6, 4.4, 1.6, 0xf8fafc);
      b.box(0, 6.5, -1.6, 1.2, 1.2, 1.2, 0x0284c7); // globe finial
      // Equatorial palms framing both hemispheres!
      for (const [px, pz] of [[-4.0, -2.6], [4.0, 2.6]]) {
        b.box(px, 1.75, pz, 0.36, 3.2, 0.36, 0x78350f);
        b.box(px, 4.95, pz, 2.2, 0.65, 2.2, 0x22c55e);
      }
      return true;
    }

    case 'strocaagostinho': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Fragrant São Tomé cacao hills
      // Symmetrical grand palm-lined central estate avenue!
      b.box(0, 0.7, 2.4, 3.4, 0.18, 6.8, 0xd6d3d1);
      // Flanking cacao drying pavilions along the avenue!
      b.box(-4.2, 0.7, 2.2, 2.8, 2.0, 4.4, 0xfef3c7);
      b.box(-4.2, 2.7, 2.2, 3.1, 0.6, 4.6, 0xb91c1c);
      b.box(4.2, 0.7, 2.2, 2.8, 2.0, 4.4, 0xfef3c7);
      b.box(4.2, 2.7, 2.2, 3.1, 0.6, 4.6, 0xb91c1c);
      // Sweeping grand stair ascending to stately hilltop ochre colonial hospital!
      b.box(0, 0.7, -2.8, 10.6, 2.0, 4.4, 0x166534);
      b.box(0, 2.7, -3.0, 8.8, 3.8, 3.2, 0xfde68a);
      b.box(0, 6.5, -3.0, 9.2, 0.9, 3.5, 0xc2410c);
      return true;
    }

    case 'stbananabeach': {
      b.box(0, 0, 2.0, 13.0, 0.55, 7.6, 0x0d9488); // Crystal-clear jade Príncipe waters
      // Sweeping banana-shaped golden sand crescent!
      b.box(0, 0, -1.6, 11.8, 0.85, 3.8, 0xfde68a);
      // Steep virgin UNESCO volcanic jungle cliffs hugging the crescent!
      b.box(0, 0.85, -4.4, 13.0, 4.2, 2.8, 0x15803d);
      b.box(-4.8, 0.85, -1.6, 3.4, 3.6, 5.4, 0x166534);
      // Leaning equatorial coconut palms overarching the golden sand!
      for (const [px, pz] of [[-2.0, -2.2], [1.4, -2.4], [4.2, -1.6]]) {
        b.box(px, 0.85, pz, 0.36, 3.6, 0.36, 0x92400e);
        b.box(px + 0.4, 4.45, pz + 0.5, 2.4, 0.7, 2.4, 0x22c55e);
      }
      return true;
    }

    case 'stlagoaamelia': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x14532d); // Obô cloud-forest canopy
      // Circular volcanic crater rim walls enclosing Lagoa Amélia!
      b.box(0, 0.7, -4.4, 12.2, 3.6, 2.8, 0x166534);
      b.box(-4.8, 0.7, 0, 2.8, 3.2, 9.2, 0x15803d);
      b.box(4.8, 0.7, 0, 2.8, 3.2, 9.2, 0x15803d);
      // Springy emerald sphagnum peat-bog crater floor with shimmering water eye!
      b.box(0, 0.7, 0.6, 7.2, 0.35, 6.8, 0x84cc16);
      b.box(0, 1.05, 0.6, 3.2, 0.16, 3.0, 0x0d9488);
      // Giant wild pink begonias & misty rainforest ferns!
      for (const [bx, bz] of [[-2.8, 2.8], [2.6, 2.6], [-2.4, -2.2]]) {
        b.box(bx, 1.05, bz, 0.85, 1.2, 0.85, 0x22c55e);
        b.box(bx, 2.25, bz, 0.65, 0.6, 0.65, 0xec4899);
      }
      return true;
    }

    case 'stbocadoinferno': {
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x0369a1); // Deep Atlantic swells
      // Jagged jet-black volcanic basalt sea chasm walls!
      b.box(-3.6, 0.55, -1.6, 5.4, 3.8, 7.2, 0x1e293b);
      b.box(3.6, 0.55, -1.6, 5.4, 3.8, 7.2, 0x1e293b);
      b.box(0, 3.2, -3.4, 12.4, 1.4, 3.2, 0x0f172a); // basalt sea tunnel arch!
      // Exploding white ocean spray geyser bursting out of Hell's Mouth!
      b.box(0, 0.9, -0.6, 1.8, 6.2, 1.8, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(0, 7.1, -0.6, 3.2, 1.4, 2.8, 0xf8fafc, { opacity: 0.82 });
      // Coastal palms crowning the black basalt cliffs!
      for (const px of [-4.4, 4.4]) {
        b.box(px, 4.35, -2.6, 0.36, 3.0, 0.36, 0x78350f);
        b.box(px, 7.35, -2.6, 2.2, 0.65, 2.2, 0x22c55e);
      }
      return true;
    }

    case 'stfortsaosebastiao': {
      b.box(0, 0, 3.0, 13.0, 0.55, 5.6, 0x06b6d4); // Ana Chaves Bay
      b.box(0, 0, -2.0, 13.0, 0.9, 7.2, 0xd6d3d1); // Seaside stone quay
      // 1575 sunny buttercup-YELLOW Fort São Sebastião ramparts!
      b.box(-0.8, 0.9, -1.6, 8.8, 3.4, 5.2, 0xfacc15);
      b.box(-4.8, 0.9, 0.8, 2.2, 3.4, 2.2, 0xeab308);
      b.box(3.2, 0.9, 0.8, 2.2, 3.4, 2.2, 0xeab308);
      // Terracotta-roofed National Museum hall inside!
      b.box(-1.6, 4.3, -2.2, 5.4, 2.0, 3.0, 0xfef3c7);
      b.box(-1.6, 6.3, -2.2, 5.8, 0.85, 3.4, 0xc2410c);
      // Iconic red-and-white striped coastal lighthouse rising on right bastion!
      for (let i = 0; i < 4; i++) {
        b.box(3.4, 4.3 + i * 1.1, 0.6, 1.3, 1.1, 1.3, i % 2 === 0 ? 0xf8fafc : 0xdc2626);
      }
      b.box(3.4, 8.7, 0.6, 0.9, 0.9, 0.9, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      return true;
    }

    // ==========================================
    // MICRONESIA (7)
    // ==========================================
    case 'fmnanmadol': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Turquoise Pohnpei tidal lagoon canals
      // Artificial megalithic basalt islet platform of Nandauwas!
      b.box(0, 0.55, -0.6, 9.2, 1.2, 7.8, 0x475569);
      // Towering 8-meter megalithic stacked black hexagonal basalt log-cabin walls!
      b.box(0, 1.75, -3.6, 8.8, 4.6, 1.4, 0x1e293b); // rear outer wall
      b.box(-3.8, 1.75, -0.6, 1.4, 4.4, 6.8, 0x334155); // west wall
      b.box(3.8, 1.75, -0.6, 1.4, 4.4, 6.8, 0x334155); // east wall
      b.box(-2.4, 1.75, 2.6, 3.0, 4.2, 1.2, 0x1e293b); // front entrance flanking walls
      b.box(2.4, 1.75, 2.6, 3.0, 4.2, 1.2, 0x1e293b);
      // Horizontal basalt log striping texture + inner royal burial vault!
      b.box(0, 1.75, -0.6, 3.6, 2.6, 3.2, 0x475569);
      b.box(0, 4.35, -0.6, 4.2, 0.5, 3.6, 0x15803d); // tropical moss crowning ancient stones
      // Outrigger canoe gliding into the turquoise canal!
      b.box(0, 0.55, 4.6, 3.6, 0.45, 0.85, 0x92400e);
      return true;
    }

    case 'fmchuuklagoon': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Crystal-clear Chuuk barrier lagoon
      // Volcanic emerald lagoon islet rising behind!
      b.box(3.2, 0.55, -3.6, 5.4, 2.8, 3.6, 0x15803d);
      b.box(3.2, 3.35, -3.6, 3.6, 1.2, 2.4, 0x166534);
      // Coral-draped sunken 1944 ship sanctuary blooming with rainbow sea fans!
      b.box(-1.2, 0.55, 1.4, 7.0, 1.5, 2.4, 0x475569);
      b.box(-2.2, 2.05, 1.4, 2.2, 1.3, 1.8, 0x64748b);
      b.box(0.8, 2.05, 1.4, 0.28, 3.0, 0.28, 0x334155); // coral-encrusted mast!
      // Vibrant pink soft corals & orange gorgonian fans blooming atop the hull!
      for (const [cx, cy, cz, col] of [[-3.4, 2.05, 1.8, 0xec4899], [1.4, 2.05, 1.0, 0xf97316], [-0.4, 2.05, 2.0, 0xa855f7], [0.8, 3.4, 1.4, 0xf43f5e]]) {
        b.box(cx, cy, cz, 1.0, 0.85, 0.9, col);
      }
      return true;
    }

    case 'fmyapraimoney': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Lush Yapese tropical village
      b.box(0, 0.7, 1.6, 11.6, 0.22, 3.4, 0xa8a29e); // Traditional stone-paved village path
      // High-gabled thatched Yapese pebaey community meeting house behind!
      b.box(1.8, 0.7, -2.6, 6.2, 2.2, 4.0, 0x78350f);
      b.box(1.8, 2.9, -2.6, 6.8, 2.2, 4.4, 0xd97706); // tall steep thatch roof!
      b.box(1.8, 5.1, -2.6, 4.2, 1.4, 4.4, 0xb45309);
      // Iconic giant pierced circular calcite RAI STONE MONEY disks leaning along path!
      for (const [rx, rz, rw] of [[-4.2, 1.4, 2.4], [-1.6, 2.2, 3.0], [1.6, 2.4, 2.2], [4.2, 1.6, 2.6]]) {
        b.box(rx, 0.9, rz, rw, rw, 0.65, 0xe7dcc8); // carved circular limestone wheel!
        b.box(rx, 0.9 + rw * 0.35, rz, rw * 0.3, rw * 0.3, 0.75, 0x14532d); // central carrying hole!
      }
      return true;
    }

    case 'fmkepirohifalls': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0d9488); // Clear emerald Pohnpei plunge pool
      // Stepped natural staircase of dark hexagonal basalt rock!
      b.box(0, 0.65, -3.4, 12.2, 5.4, 3.6, 0x334155);
      b.box(0, 0.65, -1.2, 11.4, 3.2, 2.0, 0x475569);
      b.box(0, 0.65, 0.2, 10.6, 1.6, 1.4, 0x334155);
      // Wide 30 m cascading white curtains tumbling down the volcanic steps!
      b.box(0, 3.85, -1.4, 8.8, 2.2, 0.6, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(0, 2.25, -0.1, 8.8, 1.8, 0.6, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(0, 0.85, 0.9, 8.8, 1.6, 0.6, 0xf8fafc, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      // Lush rainforest canopy & bright red hibiscus blooms!
      b.box(0, 6.05, -3.4, 12.4, 1.0, 3.8, 0x16a34a);
      b.box(-4.8, 0.65, 3.6, 1.6, 1.8, 1.6, 0x15803d);
      b.box(-4.8, 2.45, 3.6, 0.75, 0.7, 0.75, 0xef4444);
      return true;
    }

    case 'fmkosraelelu': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Lush Kosrae island forest
      // Iconic "Sleeping Lady" emerald volcanic ridge rising behind!
      b.box(0, 0.7, -4.4, 12.6, 4.8, 2.8, 0x166534);
      b.box(-2.0, 5.5, -4.4, 5.2, 1.6, 2.4, 0x14532d);
      // Ancient 6-meter mossy stacked basalt & white sea-coral royal compound walls!
      b.box(-3.4, 0.7, 0.6, 1.6, 4.6, 6.2, 0x475569);
      b.box(3.4, 0.7, 0.6, 1.6, 4.6, 6.2, 0x475569);
      b.box(0, 0.7, -1.8, 7.6, 4.6, 1.6, 0x334155);
      // White sea-coral accents & stepped royal funerary pyramid in center!
      b.box(0, 0.7, 1.4, 3.8, 1.6, 3.4, 0xe7e5e4);
      b.box(0, 2.3, 1.4, 2.4, 1.4, 2.2, 0xd6d3d1);
      b.box(-3.4, 5.3, 0.6, 1.8, 0.55, 6.2, 0x22c55e); // lush moss cap
      return true;
    }

    case 'fmsokehsrock': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Kolonia Bay turquoise lagoon
      // Sheer flat-faced 280 m dark basalt Sokehs Rock prow!
      b.box(0, 0.55, -1.6, 9.6, 2.4, 6.4, 0x15803d); // wooded lower base
      b.box(0, 2.95, -1.8, 7.6, 5.8, 4.8, 0x334155); // sheer dark basalt cliff wall!
      b.box(0, 8.75, -1.8, 7.8, 1.1, 5.0, 0x16a34a); // lush green summit cap!
      // Foaming outer barrier reef & tiny Micronesian lagoon boat!
      b.box(0, 0.55, 4.8, 12.2, 0.22, 0.9, 0xe0f2fe);
      b.box(-2.4, 0.55, 2.8, 2.2, 0.45, 0.9, 0xf8fafc);
      return true;
    }

    case 'fmantatoll': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Deep Pacific Ocean
      // Electric-cyan Ant Atoll interior lagoon!
      b.box(0, 0.55, 0, 9.4, 0.22, 8.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.25 });
      // Curving ring of uninhabited blinding-white coral-sand palm motus!
      for (const [ix, iz, iw, id] of [[-3.8, -2.6, 3.6, 2.4], [2.4, -3.4, 4.4, 2.2], [4.2, 1.8, 2.4, 3.8], [-2.6, 3.4, 4.2, 2.0]]) {
        b.box(ix, 0.75, iz, iw, 0.55, id, 0xfef9c3);
        b.box(ix, 1.3, iz, 0.32, 2.6, 0.32, 0x78350f);
        b.box(ix, 3.9, iz, 2.0, 0.65, 2.0, 0x22c55e);
      }
      // Graceful eagle ray gliding through Tauenai Reef Pass!
      b.box(0, 0.8, 0.4, 1.8, 0.2, 1.6, 0x1e293b);
      return true;
    }

    // ==========================================
    // HAITI (7)
    // ==========================================
    case 'htcitadelle': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Misty northern Bonnet à l'Évêque mountains
      b.box(0, 0.7, -0.4, 10.6, 2.2, 8.6, 0x166534); // Steep jungle mountain crest
      // Iconic 1820 colossal stone warship-prow Citadelle Laferrière!
      b.box(0, 2.9, -1.2, 7.6, 5.4, 5.4, 0xb45309); // Main fortress keep walls
      // Dramatic sharp triangular ship-prow bastion jutting forward!
      b.box(0, 2.9, 2.4, 4.4, 5.8, 2.2, 0xc2410c);
      b.box(0, 2.9, 3.8, 2.4, 6.0, 1.4, 0xd97706); // towering 40 m prow edge!
      b.box(0, 8.3, -1.2, 7.8, 0.55, 5.6, 0x78350f); // terracotta parapet rim
      // Row of historic bronze fortress cannons & Haitian flag!
      for (const cx of [-2.4, 0, 2.4]) {
        b.box(cx, 8.85, 1.2, 0.4, 0.4, 1.2, 0x1e293b);
      }
      b.box(0, 8.85, -1.2, 0.24, 2.6, 0.24, 0xf8fafc);
      b.box(0.7, 10.7, -1.2, 1.3, 0.4, 0.16, 0x2563eb);
      b.box(0.7, 10.3, -1.2, 1.3, 0.4, 0.16, 0xdc2626);
      return true;
    }

    case 'htsanssouci': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x16a34a); // Lush Milot royal gardens
      // Sweeping Baroque grand double-horseshoe staircase in front!
      b.box(0, 0.7, 3.2, 7.2, 1.2, 2.4, 0xd6b078);
      b.box(-2.8, 1.9, 2.2, 2.0, 1.4, 1.6, 0xe7cca0);
      b.box(2.8, 1.9, 2.2, 2.0, 1.4, 1.6, 0xe7cca0);
      // Romantic 1813 terracotta-gold ruined palace facade of King Henri Christophe!
      b.box(0, 0.7, -1.6, 10.4, 5.2, 4.4, 0xd97706);
      for (const wx of [-3.6, -1.8, 0, 1.8, 3.6]) {
        b.box(wx, 1.8, 0.65, 0.9, 1.4, 0.2, 0x1e293b);
        b.box(wx, 3.8, 0.65, 0.9, 1.3, 0.2, 0x1e293b);
      }
      // Central triangular royal pediment & domed circular church beside!
      b.box(0, 5.9, -0.4, 4.4, 1.4, 1.6, 0xeab308);
      b.box(4.6, 0.7, 2.8, 2.4, 2.6, 2.4, 0xfef3c7);
      b.box(4.6, 3.3, 2.8, 2.0, 1.2, 2.0, 0x94a3b8); // royal chapel dome
      return true;
    }

    case 'htbassinbleu': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Lush Jacmel jungle canyon
      // Luminous milky COBALT-BLUE limestone swimming grotto pool!
      b.box(0, 0.65, 1.8, 8.6, 0.3, 6.6, 0x0ea5e9, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      b.box(0, 0.95, 1.8, 5.6, 0.14, 4.2, 0x67e8f9); // glowing mineral center!
      // Chalk-white mossy limestone cliffs framing Bassin Clair!
      b.box(0, 0.65, -3.2, 11.8, 5.6, 3.8, 0xe7e5e4);
      b.box(-4.8, 0.65, -0.2, 2.8, 4.6, 6.2, 0xd6d3d1);
      b.box(4.8, 0.65, -0.2, 2.8, 4.6, 6.2, 0xd6d3d1);
      b.box(0, 6.25, -3.2, 12.0, 1.1, 4.0, 0x16a34a); // overhanging jungle canopy
      // Silver mountain waterfall plunging straight into the cobalt basin!
      b.box(0, 0.95, -1.1, 1.9, 5.4, 0.55, 0xf8fafc, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      // Hanging emerald jungle vines draping the cliff face!
      for (const vx of [-2.4, 2.6]) {
        b.box(vx, 3.2, -1.2, 0.3, 3.2, 0.25, 0x22c55e);
      }
      return true;
    }

    case 'htlabadee': {
      b.box(0, 0, 2.0, 13.0, 0.55, 7.6, 0x06b6d4); // Luminous turquoise Labadee Bay
      b.box(0, 0, -2.0, 11.4, 0.85, 3.8, 0xfde68a); // Golden palm crescent beach
      // Steep emerald coastal mountain headland on left!
      b.box(-4.2, 0.85, -3.2, 4.6, 6.2, 4.6, 0x15803d);
      b.box(-4.2, 7.05, -3.2, 3.2, 1.4, 3.2, 0x166534);
      // Iconic 800 m over-water Dragon's Breath Flight Line zipline cable!
      for (let i = 0; i < 6; i++) {
        b.box(-2.2 + i * 1.3, 6.8 - i * 0.95, -1.8 + i * 0.95, 1.2, 0.16, 0.16, 0xe2e8f0);
      }
      b.box(1.4, 4.1, 0.9, 0.75, 0.75, 0.75, 0xef4444); // zipline flyer mid-air over turquoise waves!
      // Swaying coconut palms along the sunlit beach!
      for (const px of [1.2, 4.2]) {
        b.box(px, 0.85, -2.6, 0.36, 3.2, 0.36, 0x92400e);
        b.box(px, 4.05, -2.6, 2.2, 0.65, 2.2, 0x22c55e);
      }
      return true;
    }

    case 'htjacmel': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xe2e8f0); // Jacmel colorful mosaic art promenade!
      // Rainbow mosaic tiles along the waterfront foreground!
      const tileCols = [0xef4444, 0xfacc15, 0x06b6d4, 0xec4899, 0x22c55e];
      for (let i = 0; i < 5; i++) {
        b.box(-4.4 + i * 2.2, 0.7, 3.6, 1.9, 0.16, 2.6, tileCols[i]);
      }
      // 1890s pastel Victorian coffee-merchant mansions with lacy black cast-iron balconies!
      const hCols = [0xfef08a, 0x6ee7b7, 0xfda4af];
      for (let i = 0; i < 3; i++) {
        const hx = -3.8 + i * 3.8;
        b.box(hx, 0.7, -2.0, 3.5, 4.6, 3.8, hCols[i]);
        b.box(hx, 3.0, 0.15, 3.6, 0.7, 0.75, 0x1e293b); // ornate wrought-iron balcony!
        b.box(hx, 5.3, -2.0, 3.8, 1.1, 4.2, 0xb91c1c); // pitched gingerbread tin roof
      }
      return true;
    }

    case 'htileavache': {
      b.box(0, 0, 2.0, 13.0, 0.55, 7.6, 0x06b6d4); // Tranquil Port Morgan turquoise bay
      b.box(0, 0, -2.6, 13.0, 0.9, 5.2, 0xfef9c3); // White untouched crescent sand
      b.box(0, 0.9, -4.4, 13.0, 3.0, 2.6, 0x15803d); // Car-free lush island hills
      // Bright pastel wooden Haitian sailboats bobbing peacefully in the bay!
      for (const [bx, bz, col] of [[-2.6, 2.4, 0xef4444], [2.4, 3.0, 0xfacc15]]) {
        b.box(bx, 0.55, bz, 3.2, 0.65, 1.1, col);
        b.box(bx, 1.2, bz, 0.18, 3.2, 0.18, 0x78350f);
        b.box(bx + 0.65, 1.8, bz, 1.5, 2.2, 0.18, 0xf8fafc);
      }
      // Leaning coconut palms & tranquil island beach hut!
      b.box(-3.6, 0.9, -2.4, 2.4, 1.6, 1.8, 0xfef3c7);
      b.box(-3.6, 2.5, -2.4, 2.8, 0.65, 2.2, 0xd97706);
      b.box(3.8, 0.9, -2.6, 0.36, 3.4, 0.36, 0x92400e);
      b.box(3.8, 4.3, -2.6, 2.4, 0.7, 2.4, 0x22c55e);
      return true;
    }

    case 'htsautdeau': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Verdant central Haitian mountains
      // Sacred emerald plunge pool below!
      b.box(0, 0.65, 2.4, 8.6, 0.25, 5.2, 0x0d9488);
      // Mossy stepped limestone cliffs & twin braided 30 m waterfalls!
      b.box(0, 0.65, -2.8, 11.8, 6.2, 4.0, 0x78716c);
      b.box(0, 6.85, -2.8, 12.0, 1.0, 4.2, 0x16a34a);
      for (const wx of [-2.4, 2.4]) {
        b.box(wx, 0.9, -0.6, 2.2, 6.0, 0.55, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
        b.box(wx, 0.65, 0.4, 2.6, 0.4, 1.4, 0xf8fafc, { opacity: 0.8 });
      }
      // Tall royal palms flanking the sacred waterfall sanctuary!
      for (const px of [-4.8, 4.8]) {
        b.box(px, 0.65, 2.4, 0.42, 4.4, 0.42, 0x78350f);
        b.box(px, 5.05, 2.4, 2.4, 0.75, 2.4, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // MALAWI (7)
    // ==========================================
    case 'mwlakekapemaclear': {
      b.box(0, 0, 2.0, 13.0, 0.55, 7.6, 0x06b6d4); // Crystal-clear Lake Malawi shallows
      b.box(0, 0, -2.8, 13.0, 0.9, 5.2, 0xfde68a); // Golden Cape Maclear beach
      // Smooth warm granite boulders & giant baobab overlooking the bay!
      b.box(-4.2, 0.9, -2.6, 3.8, 3.0, 3.4, 0x78716c);
      b.box(-3.6, 3.9, -3.0, 2.4, 1.4, 2.4, 0xa8a29e);
      b.box(4.2, 0.9, -3.2, 1.3, 3.0, 1.3, 0x78716c); // baobab trunk
      b.box(4.2, 3.9, -3.2, 3.0, 1.2, 2.8, 0x16a34a);
      // Hand-carved wooden dugout canoe & dazzling rainbow cichlid fish visible in clear water!
      b.box(-0.6, 0.55, 2.0, 4.2, 0.55, 0.95, 0x78350f);
      for (const [fx, fz, col] of [[-2.6, 3.8, 0xfacc15], [1.4, 3.6, 0x2563eb], [3.4, 2.4, 0xf97316], [0, 4.4, 0xec4899]]) {
        b.box(fx, 0.65, fz, 0.75, 0.35, 0.4, col); // vivid Lake Malawi cichlids!
      }
      return true;
    }

    case 'mwmountmulanje': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x22c55e); // Velvety emerald Mulanje tea plantations!
      // Neat terraced emerald tea rows in foreground!
      for (const tz of [3.2, 4.4]) {
        b.box(0, 0.7, tz, 11.8, 0.35, 0.7, 0x16a34a);
      }
      // Sheer 3,002 m syenite granite "Island in the Sky" massif & Sapitwa Peak!
      b.box(0, 0.7, -1.6, 10.8, 3.4, 6.2, 0x57534e);
      b.box(-1.2, 4.1, -2.0, 8.2, 3.2, 4.8, 0x78716c);
      b.box(-1.6, 7.3, -2.2, 4.6, 2.6, 3.4, 0x44403c); // 3,002 m Sapitwa summit crag!
      b.box(2.8, 4.1, -1.4, 2.4, 1.4, 2.0, 0x92400e); // cozy Mulanje timber mountain hut
      b.box(0.6, 8.6, -2.0, 5.2, 0.9, 2.6, 0xf8fafc, { opacity: 0.72 }); // misty summit cloud!
      return true;
    }

    case 'mwliwonde': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Broad Shire River
      b.box(0, 0, -3.0, 13.0, 0.85, 5.6, 0x65a30d); // Lush riverine floodplains
      // Tall borassus palms & colossal baobab along the river bank!
      b.box(-4.6, 0.85, -3.8, 1.2, 2.8, 1.2, 0x78716c);
      b.box(-4.6, 3.65, -3.8, 2.8, 1.1, 2.6, 0x15803d);
      b.box(4.6, 0.85, -3.6, 0.38, 4.0, 0.38, 0x78350f);
      b.box(4.6, 4.85, -3.6, 2.2, 0.7, 2.2, 0x16a34a);
      // Liwonde elephants bathing by the grassy bank & hippo surfacing in water!
      for (const [ex, ez] of [[-1.6, -1.4], [1.4, -1.8]]) {
        b.box(ex, 0.85, ez, 1.8, 1.8, 2.4, 0x64748b);
        b.box(ex, 1.1, ez + 1.4, 0.42, 1.4, 0.42, 0x64748b);
      }
      b.box(-2.8, 0.55, 2.6, 1.8, 0.9, 1.3, 0x475569); // surfacing Shire hippo!
      // White covered river safari boat cruising calmly!
      b.box(2.4, 0.55, 3.0, 3.8, 0.75, 1.6, 0xf8fafc);
      b.box(2.4, 1.3, 3.0, 3.2, 0.85, 1.5, 0x166534);
      return true;
    }

    case 'mwnyikaplateau': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x84cc16); // Sweeping golden-green highland downs
      // Rolling velvet 2,600 m Scottish-Highlands-style hills!
      b.box(-3.2, 0.7, -2.6, 7.6, 2.6, 5.8, 0x65a30d);
      b.box(3.0, 0.7, -3.0, 6.8, 3.4, 5.4, 0x16a34a);
      b.box(3.0, 4.1, -3.4, 4.4, 1.4, 3.6, 0x15803d);
      // Cozy Chelinda alpine pine chalet overlooking the valley!
      b.box(2.8, 0.7, 1.4, 2.8, 1.8, 2.4, 0x92400e);
      b.box(2.8, 2.5, 1.4, 3.2, 1.0, 2.8, 0x475569);
      // Vivid wild highland orchids & grazing zebra in foreground!
      for (const [ox, oz] of [[-4.0, 2.8], [-2.2, 3.8], [0.2, 3.2]]) {
        b.box(ox, 0.7, oz, 0.65, 0.75, 0.65, 0xa855f7); // wild Nyika orchid!
      }
      b.box(-1.6, 0.7, 1.0, 1.6, 1.2, 0.85, 0xf8fafc); // zebra body
      b.box(-1.6, 0.8, 1.0, 0.3, 1.1, 0.9, 0x0f172a); // zebra stripe!
      return true;
    }

    case 'mwlikomacathedral': {
      b.box(0, 0, 3.4, 13.0, 0.55, 4.8, 0x06b6d4); // Turquoise Lake Malawi waters
      b.box(0, 0, -2.0, 13.0, 0.9, 7.4, 0xd6b078); // Baobab-dotted Likoma Island shore
      // Monumental 1911 hand-quarried warm granite St. Peter's Cathedral!
      b.box(0, 0.9, -2.2, 8.8, 4.2, 5.4, 0xa8a29e); // massive granite nave
      b.box(0, 5.1, -2.2, 8.2, 1.5, 5.0, 0x78350f); // pitched roof
      // Iconic twin granite bell towers flanking arched entrance!
      for (const tx of [-3.4, 3.4]) {
        b.box(tx, 0.9, 0.2, 2.2, 7.2, 2.2, 0x78716c);
        b.box(tx, 8.1, 0.2, 2.4, 0.8, 2.4, 0x57534e);
      }
      b.box(0, 1.1, 0.6, 1.8, 2.4, 0.2, 0x1e293b); // arched cathedral portal
      // Historic white MV Ilala lake ferry approaching Likoma bay!
      b.box(2.2, 0.55, 3.4, 4.6, 1.0, 1.5, 0xf8fafc);
      b.box(2.2, 1.55, 3.4, 2.4, 0.95, 1.2, 0x0284c7);
      return true;
    }

    case 'mwzombaplateau': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x16a34a); // Lush Shire Valley far below
      // Dramatic 2,087 m sheer forested cliff of Zomba Plateau & Emperor's View!
      b.box(-1.0, 0.7, -2.0, 10.6, 5.6, 6.4, 0x57534e);
      b.box(-1.0, 6.3, -2.0, 10.8, 1.0, 6.6, 0x15803d); // emerald plateau top
      // Scenic Emperor's View stone overlook platform jutting off cliff!
      b.box(-2.4, 6.8, 1.8, 3.2, 0.5, 2.4, 0xd6d3d1);
      // Sparkling Williams Falls plunging down forested slope!
      b.box(2.8, 0.9, 1.4, 1.5, 5.6, 0.5, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(2.8, 0.7, 3.0, 3.4, 0.22, 2.6, 0x06b6d4);
      // Tall cool highland pine trees crowning the plateau!
      for (const [px, pz] of [[-4.4, -2.4], [0.4, -3.2], [3.6, -2.6]]) {
        b.box(px, 7.3, pz, 0.42, 2.2, 0.42, 0x78350f);
        b.box(px, 9.5, pz, 1.8, 1.8, 1.8, 0x14532d);
      }
      return true;
    }

    case 'mwchongoniart': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x65a30d); // Dedza miombo woodland floor
      // Overhanging granite inselberg rock shelter of UNESCO Chongoni!
      b.box(0, 0.7, -2.2, 10.6, 6.4, 5.0, 0x78716c);
      b.box(0, 5.8, 0.4, 10.0, 1.8, 3.4, 0x57534e); // dramatic protective rock overhang!
      // Vivid ancient red Stone Age symbols & expressive white Chewa clay paintings!
      b.box(-2.6, 2.4, 0.35, 2.4, 2.0, 0.16, 0xb91c1c); // crimson Batwa sun motif
      b.box(-2.6, 2.9, 0.45, 0.9, 0.9, 0.12, 0xfef3c7);
      b.box(2.2, 2.6, 0.35, 3.0, 2.2, 0.16, 0xf8fafc); // white Chewa Nyau painted mask motif!
      b.box(2.2, 2.8, 0.45, 1.4, 1.2, 0.12, 0x44403c);
      // Miombo forest trees framing the granite shelter!
      for (const [tx, tz] of [[-5.0, 3.0], [5.0, 2.8]]) {
        b.box(tx, 0.7, tz, 0.45, 3.0, 0.45, 0x78350f);
        b.box(tx, 3.7, tz, 2.4, 1.2, 2.4, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // CAMEROON (7)
    // ==========================================
    case 'cmmountcameroon': {
      b.box(0, 0, 4.2, 13.0, 0.55, 3.4, 0x0284c7); // Gulf of Guinea coastal edge
      b.box(0, 0, -1.6, 13.0, 0.9, 8.4, 0x15803d); // Lush equatorial Buea rainforest skirt
      // Colossal 4,040 m active stratovolcano Mount Cameroon ("Chariot of the Gods")!
      for (let i = 0; i < 7; i++) {
        b.box(0, 0.9 + i * 1.15, -1.4, 11.4 - i * 1.25, 1.2, 8.0 - i * 0.85, i < 2 ? 0x166534 : i % 2 === 0 ? 0x334155 : 0x1e293b);
      }
      // Glowing crimson summit volcanic vent & fiery rift stripe!
      b.box(0, 8.95, -1.4, 2.6, 0.45, 2.2, 0xdc2626, { emissive: 0xef4444, emissiveIntensity: 0.9 });
      b.box(0.8, 6.2, 0.8, 0.65, 2.8, 0.45, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.75 });
      b.box(-0.6, 9.8, -1.4, 2.4, 1.4, 2.0, 0xf8fafc, { opacity: 0.72 });
      return true;
    }

    case 'cmwazapark': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xeab308); // Golden Far North Sahelian savanna
      // Shaded dry-season Waza wildlife waterhole!
      b.box(0, 0.7, 2.2, 7.6, 0.22, 4.4, 0x0284c7);
      // Iconic flat-topped acacia trees flanking the waterhole!
      for (const [ax, az] of [[-4.4, -2.6], [4.4, -2.4]]) {
        b.box(ax, 0.7, az, 0.45, 3.8, 0.45, 0x78350f);
        b.box(ax, 4.5, az, 3.4, 0.8, 2.8, 0x15803d);
      }
      // Tall West African giraffe, golden lion & elephant gathered near the water!
      b.box(-2.4, 0.7, -1.4, 1.6, 1.5, 1.0, 0xd97706);
      b.box(-2.0, 2.2, -1.4, 0.55, 2.8, 0.55, 0xf59e0b); // giraffe neck!
      b.box(1.8, 0.7, -1.6, 1.8, 1.7, 2.4, 0x64748b); // savanna elephant
      b.box(4.2, 0.7, 2.6, 1.5, 1.1, 0.9, 0xb45309); // black-maned lion!
      return true;
    }

    case 'cmfoumbanpalace': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Historic Foumban royal square
      // 1917 three-story red-brick Bamum Sultan's Palace!
      b.box(-0.6, 0.7, -1.6, 9.6, 5.2, 4.8, 0xb91c1c);
      // Rhythmic arched royal galleries across facade!
      for (const ax of [-3.6, -1.8, 0, 1.8, 3.6]) {
        b.box(ax - 0.6, 1.1, 0.85, 1.0, 1.8, 0.2, 0xfef3c7);
        b.box(ax - 0.6, 3.4, 0.85, 1.0, 1.5, 0.2, 0x1e293b);
      }
      // Iconic stepped central royal tower & steep terracotta roof!
      b.box(-0.6, 5.9, -1.6, 9.8, 1.4, 5.2, 0x78350f);
      b.box(-0.6, 7.3, -0.8, 3.2, 2.0, 2.8, 0x991b1b);
      // Iconic Bamum golden double-headed serpent emblem & museum pavilion in front!
      b.box(3.4, 0.7, 3.2, 3.2, 2.0, 2.4, 0xfacc15);
      b.box(3.4, 2.7, 3.2, 2.4, 0.9, 1.8, 0x1e293b);
      return true;
    }

    case 'cmkribilobefalls': {
      b.box(0, 0, 2.4, 13.0, 0.55, 6.8, 0x06b6d4); // Foaming turquoise Atlantic Ocean!
      b.box(0, 0.55, 0.8, 12.2, 0.2, 1.4, 0xe0f2fe); // Ocean surf meeting waterfall spray!
      b.box(0, 0, -2.8, 13.0, 0.9, 5.2, 0xfde68a); // Golden Kribi palm shoreline
      // Stepped dark coastal rocks pouring freshwater cascades straight into the ocean!
      b.box(-1.0, 0.9, -2.4, 8.8, 4.2, 4.2, 0x44403c);
      b.box(-1.0, 5.1, -2.6, 8.8, 0.9, 3.8, 0x15803d);
      for (const wx of [-3.6, -1.0, 1.6]) {
        b.box(wx, 0.8, -0.2, 1.8, 4.4, 0.6, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      }
      // Leaning coconut palm & wooden dugout canoe paddling below the ocean falls!
      b.box(4.6, 0.9, -2.2, 0.36, 3.8, 0.36, 0x92400e);
      b.box(4.2, 4.7, -1.8, 2.4, 0.7, 2.4, 0x22c55e);
      b.box(2.6, 0.55, 3.4, 3.4, 0.5, 0.9, 0x78350f);
      return true;
    }

    case 'cmlimbebeach': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x0284c7); // Atlantic surf off Limbe
      b.box(0, 0.55, 0.8, 12.4, 0.18, 1.0, 0xe0f2fe); // Frothy white breakers
      // Iconic shimmering jet-BLACK volcanic basalt sand beach!
      b.box(0, 0, -2.2, 13.0, 0.9, 4.8, 0x1e293b);
      b.box(0, 0.9, -4.4, 13.0, 3.4, 2.6, 0x15803d); // Lush Mount Cameroon jungle backdrop
      // Offshore dark volcanic Bota rock islet!
      b.box(-3.6, 0.55, 3.4, 2.6, 2.0, 2.4, 0x334155);
      b.box(-3.6, 2.55, 3.4, 1.8, 0.65, 1.6, 0x16a34a);
      // Swaying tropical palms & thatched sunset beach cabana on the black sand!
      for (const px of [-3.4, 4.0]) {
        b.box(px, 0.9, -2.2, 0.36, 3.6, 0.36, 0x78350f);
        b.box(px, 4.5, -2.2, 2.4, 0.7, 2.4, 0x22c55e);
      }
      b.box(1.0, 0.9, -2.4, 2.4, 1.5, 1.8, 0xfef3c7);
      b.box(1.0, 2.4, -2.4, 2.8, 0.65, 2.2, 0xd97706);
      return true;
    }

    case 'cmrhumsiki': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xc2965c); // Rugged Mandara Mountain plateau
      // Dramatic surreal volcanic basalt chimneys — towering 1,224 m Kapsiki Peak!
      b.box(0, 0.7, -2.4, 3.0, 9.6, 2.8, 0x57534e); // iconic Kapsiki volcanic chimney!
      b.box(0, 10.3, -2.4, 2.0, 1.6, 1.8, 0x44403c);
      b.box(-4.2, 0.7, -2.8, 2.6, 6.2, 2.4, 0x78716c);
      b.box(4.2, 0.7, -2.6, 2.8, 7.0, 2.6, 0x57534e);
      // Charming round stone Kapsiki village huts crowned with pointed straw roofs!
      for (const [hx, hz] of [[-3.4, 2.6], [0.4, 3.2], [3.6, 2.2]]) {
        b.box(hx, 0.7, hz, 2.0, 1.7, 2.0, 0xa8a29e);
        b.box(hx, 2.4, hz, 2.4, 1.0, 2.4, 0xfacc15); // conical straw hat roof!
        b.box(hx, 3.4, hz, 1.2, 0.9, 1.2, 0xeab308);
      }
      return true;
    }

    case 'cmdjarainforest': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0d9488); // Encircling Dja River natural fortress moat!
      // Primary emerald Congo Basin island enclosed by the winding Dja River!
      b.box(0, 0.6, -0.4, 9.4, 0.9, 8.2, 0x15803d);
      // Towering 40 m emergent jungle canopy trees!
      for (const [tx, tz, th] of [[-2.6, -2.2, 5.2], [2.4, -2.0, 5.8], [0, -0.4, 6.4], [-3.0, 1.6, 4.4]]) {
        b.box(tx, 1.5, tz, 0.75, th, 0.75, 0x78350f);
        b.box(tx, 1.5 + th, tz, 3.4, 1.6, 3.4, 0x16a34a);
      }
      // Western lowland gorilla & forest elephant sheltered beneath the canopy!
      b.box(2.6, 1.5, 1.8, 1.6, 1.7, 1.4, 0x1e293b);
      b.box(-0.6, 1.5, 2.4, 1.5, 1.5, 2.0, 0x64748b);
      return true;
    }

    // ==========================================
    // CÔTE D’IVOIRE (7)
    // ==========================================
    case 'ciyamoussoukrobasilica': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x16a34a); // Emerald Yamoussoukro gardens
      b.box(0, 0.7, 0.4, 11.2, 0.3, 10.0, 0xf1f5f9); // Sweeping Italian-marble plaza
      // Iconic sweeping twin curved colonnade arms embracing the plaza!
      b.box(-4.8, 1.0, 1.8, 1.4, 2.4, 5.6, 0xf8fafc);
      b.box(4.8, 1.0, 1.8, 1.4, 2.4, 5.6, 0xf8fafc);
      // Grand neoclassical marble basilica portico & world's largest church dome (158 m)!
      b.box(0, 1.0, -2.0, 8.6, 3.6, 5.8, 0xfef3c7);
      for (const cx of [-3.0, -1.5, 0, 1.5, 3.0]) {
        b.box(cx, 1.0, 1.0, 0.45, 3.6, 0.45, 0xf8fafc);
      }
      b.box(0, 4.6, -2.0, 5.8, 2.4, 5.8, 0xf8fafc); // grand drum
      b.box(0, 7.0, -2.0, 5.0, 2.8, 5.0, 0xe7dcc8); // monumental marble dome!
      b.box(0, 9.8, -2.0, 1.6, 2.0, 1.6, 0xf8fafc); // lantern cupola
      b.box(0, 11.8, -2.0, 0.35, 1.8, 0.35, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 }); // golden cross!
      b.box(0, 12.8, -2.0, 1.1, 0.3, 0.3, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      return true;
    }

    case 'ciabidjancathedral': {
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x0284c7); // Glittering Ébrié Lagoon
      b.box(0, 0, -1.8, 13.0, 0.9, 7.8, 0xe2e8f0); // Le Plateau skyline terrace
      // Iconic 1985 Aldo Spirito 66 m sculptural white concrete CROSS tower!
      b.box(-2.8, 0.9, -1.6, 2.0, 10.6, 2.0, 0xf8fafc);
      b.box(-2.8, 8.6, -1.6, 5.6, 1.2, 1.4, 0xf8fafc); // giant architectural cross arms!
      // Sweeping cable-stayed triangular sail sanctuary roof & colorful stained glass!
      for (let i = 0; i < 6; i++) {
        b.box(-1.6 + i * 1.15, 0.9, -1.6, 1.2, 7.4 - i * 1.0, 5.4, i % 2 === 0 ? 0xe0f2fe : 0xf8fafc);
      }
      b.box(1.4, 2.2, 1.15, 4.6, 2.4, 0.16, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.5 }); // stained glass!
      return true;
    }

    case 'cigrandbassam': {
      b.box(0, 0, 2.8, 13.0, 0.55, 6.0, 0x06b6d4); // Rolling Atlantic surf
      b.box(0, 0, -2.4, 13.0, 0.9, 6.2, 0xfde68a); // Golden sandbar beach
      // Restored pastel colonnaded 1893 Governor's Palace (National Costume Museum)!
      b.box(-1.4, 0.9, -2.8, 7.8, 4.0, 3.6, 0xfef3c7);
      for (const ax of [-4.2, -2.8, -1.4, 0, 1.4]) {
        b.box(ax, 1.1, -0.95, 0.8, 1.6, 0.2, 0x1e293b);
        b.box(ax, 3.1, -0.95, 0.8, 1.4, 0.2, 0x0284c7);
      }
      b.box(-1.4, 4.9, -2.8, 8.2, 0.9, 4.0, 0xc2410c); // terracotta roof
      // Historic white coastal lighthouse & swaying palms on right!
      b.box(4.6, 0.9, -1.6, 1.6, 5.2, 1.6, 0xf8fafc);
      b.box(4.6, 6.1, -1.6, 1.2, 0.9, 1.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(-4.6, 0.9, 0.2, 0.36, 3.2, 0.36, 0x92400e);
      b.box(-4.6, 4.1, 0.2, 2.2, 0.65, 2.2, 0x22c55e);
      return true;
    }

    case 'citairainforest': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x14532d); // Primary UNESCO Taï Rainforest floor
      b.box(0, 0.7, 3.2, 12.6, 0.18, 2.6, 0x0d9488); // Clear forest stream
      // Colossal 50 m buttress-rooted primary rainforest giants!
      for (const [tx, tz, th] of [[-3.4, -2.4, 6.2], [3.2, -2.2, 5.8], [0, -3.4, 6.8]]) {
        b.box(tx, 0.7, tz, 1.8, 1.8, 1.8, 0x78350f); // flared buttress roots!
        b.box(tx, 2.5, tz, 0.9, th, 0.9, 0x92400e);
        b.box(tx, 2.5 + th, tz, 4.2, 1.8, 4.2, 0x16a34a);
      }
      // Famous nut-cracking Taï chimpanzees & elusive pygmy hippo by the stream!
      b.box(-1.6, 0.7, 0.8, 1.2, 1.5, 1.1, 0x1e293b); // chimpanzee
      b.box(-0.6, 0.7, 1.0, 0.75, 0.5, 0.75, 0x78716c); // stone nut-cracking anvil!
      b.box(2.8, 0.7, 2.0, 1.7, 1.0, 1.1, 0x334155); // shy pygmy hippo!
      return true;
    }

    case 'cimancascade': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Lush Tonkpi Mountain gorge
      b.box(0, 0.65, 2.0, 8.8, 0.25, 5.8, 0x06b6d4); // Sparkling mountain cascade river
      // Steep emerald cliffs & 20 m La Cascade waterfall behind!
      b.box(0, 0.65, -3.4, 12.2, 6.0, 3.6, 0x57534e);
      b.box(0, 6.65, -3.4, 12.4, 1.0, 3.8, 0x16a34a);
      b.box(0, 0.9, -1.4, 2.4, 5.8, 0.55, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      // Iconic hand-woven Dan Liana Vine Suspension Bridge arching across the river!
      b.box(-4.6, 0.65, 2.0, 0.85, 5.4, 0.85, 0x78350f); // left anchor tree
      b.box(4.6, 0.65, 2.0, 0.85, 5.4, 0.85, 0x78350f); // right anchor tree
      for (let i = -3; i <= 3; i++) {
        const sag = 2.6 + (i * i) * 0.14;
        b.box(i * 1.25, sag, 2.0, 1.25, 0.28, 1.1, 0xd97706); // woven vine walkway!
        b.box(i * 1.25, sag + 1.0, 2.55, 1.25, 0.18, 0.14, 0x65a30d); // vine handrails!
      }
      return true;
    }

    case 'ciassiniemafia': {
      b.box(0, 0, 3.6, 13.0, 0.55, 4.4, 0x0284c7); // Rolling Atlantic Ocean surf
      b.box(0, 0, -3.6, 13.0, 0.55, 4.4, 0x0d9488); // Mirror-calm Aby Lagoon!
      // Slender golden 20 km sandspit ribbon separating lagoon and sea!
      b.box(0, 0.55, 0, 13.0, 0.55, 4.0, 0xfde68a);
      // Breezy thatched overwater lagoon lodge on wooden stilts!
      b.box(-2.4, 0.55, -2.4, 3.6, 0.65, 2.6, 0x78350f);
      b.box(-2.4, 1.2, -2.4, 3.2, 1.5, 2.2, 0xfef3c7);
      b.box(-2.4, 2.7, -2.4, 3.8, 0.8, 2.8, 0xd97706);
      // Swaying Riviera coconut palms & sunset boat!
      for (const px of [1.2, 4.4, -4.8]) {
        b.box(px, 1.1, 0.2, 0.36, 3.4, 0.36, 0x92400e);
        b.box(px, 4.5, 0.2, 2.4, 0.7, 2.4, 0x22c55e);
      }
      b.box(3.4, 0.55, -3.6, 2.8, 0.5, 1.0, 0xf8fafc);
      return true;
    }

    case 'cikongmosque': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Northern Savanes courtyard
      // UNESCO Sudanese-style Great Mosque of Kong with rhythmic earthen buttresses!
      b.box(0, 0.7, -0.6, 9.6, 3.8, 6.8, 0xc2965c);
      for (const bx of [-4.4, -2.2, 0, 2.2, 4.4]) {
        b.box(bx, 0.7, 2.9, 0.95, 4.8, 0.85, 0xb45309); // tapering clay buttress finials!
      }
      // Iconic conical adobe minaret bristling with wooden scaffolding beams!
      for (let i = 0; i < 5; i++) {
        const w = 3.2 - i * 0.45;
        b.box(-2.6, 4.5 + i * 1.1, -1.6, w, 1.12, w, i % 2 === 0 ? 0xb45309 : 0xa16207);
        b.box(-2.6, 4.9 + i * 1.1, -1.6, w + 1.2, 0.18, 0.18, 0x451a03);
      }
      b.box(-2.6, 10.0, -1.6, 0.5, 0.55, 0.5, 0xf8fafc); // white egg finial
      return true;
    }

    // ==========================================
    // DJIBOUTI (7)
    // ==========================================
    case 'djlakeassal': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xf8fafc); // Blinding snow-white crystalline salt flats!
      // Electric-turquoise hyper-saline Lake Assal brine (-155 m below sea level)!
      b.box(0.8, 0.7, 1.2, 9.4, 0.24, 7.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      b.box(0.8, 0.94, 1.2, 6.2, 0.14, 4.8, 0x0284c7); // deeper sapphire salt basin
      // Jet-black volcanic basalt Rift mountains towering behind!
      for (let i = 0; i < 4; i++) {
        b.box(-3.0, 0.7 + i * 1.2, -3.8, 6.4 - i * 1.1, 1.25, 3.6 - i * 0.5, i % 2 === 0 ? 0x1e293b : 0x334155);
      }
      b.box(3.4, 0.7, -4.2, 5.2, 3.2, 2.8, 0x1e293b);
      // White salt-pearl crystal mounds along the dazzling beach!
      for (const [sx, sz] of [[-4.4, 2.6], [-4.8, 0.4], [-3.8, 4.2]]) {
        b.box(sx, 0.7, sz, 1.2, 0.55, 1.2, 0xe0f2fe);
      }
      return true;
    }

    case 'djlacabbe': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Windswept lunar salt-plain floor
      b.box(3.4, 0.7, 3.4, 5.8, 0.18, 4.4, 0x38bdf8); // Alkaline shallow Lac Abbé shore
      // Rose-pink flamingos wading in the dawn lake!
      for (const [fx, fz] of [[2.2, 3.4], [4.0, 4.0], [5.0, 2.8]]) {
        b.box(fx, 0.88, fz, 0.18, 1.1, 0.18, 0xfb7185);
        b.box(fx, 1.98, fz, 0.7, 0.55, 0.5, 0xf472b6);
      }
      // Surreal alien skyline of smoking 50 m travertine limestone chimneys!
      const chimneys: [number, number, number, number][] = [
        [-4.2, -2.0, 7.6, 2.0],
        [-1.6, -2.8, 9.4, 2.2],
        [1.4, -2.2, 8.2, 2.0],
        [4.2, -2.6, 6.6, 1.8],
        [-2.8, 1.6, 5.8, 1.8],
      ];
      for (const [cx, cz, ch, cw] of chimneys) {
        b.box(cx, 0.7, cz, cw, ch * 0.65, cw, 0xa8a29e);
        b.box(cx, 0.7 + ch * 0.65, cz, cw * 0.6, ch * 0.35, cw * 0.6, 0xd6d3d1);
        // Silver geothermal steam wisps rising from chimney tips!
        b.box(cx, 0.9 + ch, cz, 1.4, 1.6, 1.4, 0xf8fafc, { opacity: 0.72 });
      }
      return true;
    }

    case 'djghoubbetbay': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1); // Deep volcanic Ghoubbet-el-Kharab Bay
      // Symmetrical dark volcanic cone of Devil's Island rising straight from waves!
      for (let i = 0; i < 6; i++) {
        b.box(-2.4, 0.55 + i * 1.1, -2.0, 6.2 - i * 0.9, 1.15, 5.6 - i * 0.8, i % 2 === 0 ? 0x334155 : 0x475569);
      }
      // Gentle spotted juvenile Whale Shark gliding near the clear surface!
      b.box(2.0, 0.65, 2.4, 5.0, 0.95, 1.9, 0x1e293b);
      b.box(4.6, 0.75, 2.4, 1.1, 1.2, 0.3, 0x1e293b); // tall tail fin
      for (const [sx, sz] of [[0.6, 2.7], [1.8, 2.1], [3.0, 2.6]]) {
        b.box(sx, 1.62, sz, 0.35, 0.1, 0.35, 0xf8fafc); // iconic white whale-shark spots!
      }
      return true;
    }

    case 'djmouchaisland': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x22d3ee); // Luminous Gulf of Tadjoura shallows
      // Sunlit white coral-sand island & shaded beachfront cabanas!
      b.box(-1.0, 0.55, -1.6, 8.4, 0.65, 6.2, 0xfef9c3);
      b.box(-2.8, 1.2, -2.0, 2.4, 1.5, 1.8, 0xfef3c7);
      b.box(-2.8, 2.7, -2.0, 2.8, 0.65, 2.2, 0xd97706);
      b.box(1.4, 1.2, -2.2, 2.2, 1.4, 2.0, 0x15803d); // sheltered island mangroves!
      // Vibrant Red Sea coral heads blooming in foreground shallows!
      for (const [cx, cz, col] of [[-3.4, 3.0, 0xf43f5e], [0.4, 3.4, 0xf97316], [3.6, 2.2, 0xa855f7], [4.2, -0.8, 0xfacc15]]) {
        b.box(cx, 0.55, cz, 1.6, 0.85, 1.4, col);
      }
      return true;
    }

    case 'djdayforest': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xb45309); // Arid Tadjoura volcanic plains below
      // 1,783 m cloud-trapping Goda Mountain emerald plateau!
      b.box(0, 0.7, -1.0, 10.8, 2.8, 8.2, 0x57534e);
      b.box(0, 3.5, -1.2, 9.6, 1.2, 7.2, 0x15803d); // miraculous emerald mountain oasis!
      // Ancient 1,000-year-old East African juniper & dragon trees!
      for (const [tx, tz, th] of [[-3.0, -1.8, 3.4], [0.2, -2.4, 4.0], [3.2, -1.2, 3.2], [-1.4, 0.8, 2.8]]) {
        b.box(tx, 4.7, tz, 0.55, th, 0.55, 0x78350f);
        b.box(tx, 4.7 + th, tz, 2.8, 1.4, 2.8, 0x166534);
      }
      // Cool sea-mist clouds curling across the green summit!
      b.box(1.2, 8.6, -2.2, 5.2, 0.9, 2.6, 0xf8fafc, { opacity: 0.74 });
      return true;
    }

    case 'djgodoria': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Crystal saltwater Bab el-Mandeb channels
      b.box(0, 0, -4.4, 13.0, 2.2, 2.8, 0xd6b078); // Arid Obock desert dunes behind!
      // Dense emerald coastal mangrove islands tangled on prop roots!
      for (const [mx, mz, mw] of [[-3.8, -0.6, 4.0], [3.6, -1.0, 4.2], [-3.4, 3.2, 3.4], [3.8, 3.0, 3.6]]) {
        b.box(mx, 0.55, mz, mw * 0.8, 0.85, 2.4, 0x78350f); // tangled mangrove roots
        b.box(mx, 1.4, mz, mw, 1.8, 2.8, 0x15803d); // dense emerald canopy!
      }
      // Peaceful kayak gliding down the central turquoise mangrove creek!
      b.box(0, 0.55, 1.8, 1.0, 0.45, 3.4, 0xfacc15);
      // Graceful white coastal heron perched atop a mangrove!
      b.box(-3.6, 3.2, -0.4, 0.45, 1.0, 0.45, 0xf8fafc);
      return true;
    }

    case 'djardoukoba': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x1e293b); // Fresh 1978 jet-black basalt lava plains
      // Gaping tectonic continental split fissure glowing deep beneath Earth's crust!
      b.box(-4.0, 0.7, 0.4, 4.6, 2.0, 10.6, 0x334155); // African Plate cliff side!
      b.box(4.0, 0.7, 0.4, 4.6, 2.0, 10.6, 0x334155); // Arabian/Danakil Plate side!
      b.box(0, 0.7, 0.4, 2.8, 0.35, 10.6, 0xdc2626, { emissive: 0xef4444, emissiveIntensity: 0.9 }); // glowing tectonic crack!
      // 1978 Ardoukoba fresh volcanic cinder cone rising in back!
      for (let i = 0; i < 5; i++) {
        b.box(-2.8, 2.7 + i * 1.0, -2.6, 5.2 - i * 0.8, 1.05, 4.6 - i * 0.7, i % 2 === 0 ? 0x0f172a : 0x1e293b);
      }
      b.box(-2.8, 7.7, -2.6, 1.6, 0.4, 1.4, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.9 });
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
