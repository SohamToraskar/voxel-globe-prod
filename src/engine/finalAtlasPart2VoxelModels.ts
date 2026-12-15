import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Final Atlas Part 2 (56 models):
// Northern Mariana Islands, American Samoa, Niue, Norfolk Island,
// Wallis & Futuna, Pitcairn Islands, Jersey, Guernsey
export function buildFinalAtlasPart2VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // NORTHERN MARIANA ISLANDS (7)
    // ==========================================
    case 'mpsaipangrotto': {
      // World-famous Saipan Grotto — glowing electric-cobalt limestone sea-cave cavern fed by three underwater tunnels!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Jungle coral plateau
      // Rugged limestone sinkhole cliffs encircling the luminous cavern opening!
      b.box(0, 0.6, -3.8, 11.8, 3.8, 3.2, 0x78716c);
      b.box(-4.4, 0.6, 0, 3.2, 3.6, 7.6, 0x57534e);
      b.box(4.4, 0.6, 0, 3.2, 3.6, 7.6, 0x57534e);
      b.box(0, 4.4, -3.8, 11.6, 0.75, 3.0, 0x16a34a);
      // Glowing incandescent electric-sapphire seawater gleaming inside the deep grotto!
      b.box(0, 0.6, 1.2, 6.2, 1.1, 6.6, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.75 });
      b.box(0, 1.7, 1.2, 4.4, 0.16, 4.8, 0x38bdf8, { emissive: 0x22d3ee, emissiveIntensity: 0.85, opacity: 0.85 });
      // Steep concrete diver staircase descending down into the cavern!
      for (let s = 0; s < 5; s++) {
        b.box(-2.4 + s * 0.4, 3.6 - s * 0.45, -1.8 + s * 0.4, 1.1, 0.35, 0.8, 0xd6d3d1);
      }
      return true;
    }

    case 'mpmanagaha': {
      // Jewel-like Managaha Island — tiny circular white-sand coral cay inside Saipan's glowing turquoise lagoon!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Luminous Saipan lagoon
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x67e8f9, { opacity: 0.74 });
      // Tiny oval ivory-white sandbar ring & lush palm-crowned heart!
      b.box(0, 0.6, 0, 7.4, 0.65, 6.6, 0xffffff);
      b.box(0, 1.25, -0.4, 4.6, 0.75, 4.0, 0x16a34a);
      for (const [px, pz] of [[-1.6, -0.8], [1.4, -0.4], [0, 1.0]]) {
        b.box(px, 2.0, pz, 0.38, 2.8, 0.38, 0x78350f);
        b.box(px, 4.8, pz, 2.2, 0.75, 2.2, 0x22c55e);
      }
      // Colorful yellow parasail drifting high above the coral islet!
      b.box(3.4, 6.4, 2.2, 2.4, 1.0, 1.6, 0xfacc15);
      b.box(3.4, 0.8, 3.8, 2.0, 0.45, 0.9, 0xf8fafc); // tow boat
      return true;
    }

    case 'mptiniantaga': {
      // House of Taga on Tinian — colossal 4.5 m ancient Chamorro coral-limestone Latte Stone pillars & capstones!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a); // Lush tropical Tinian park lawn
      // Standing iconic 12-ton ancient Chamorro Latte Stone (haligi shaft + hemispherical tasa capstone!)
      b.box(-2.8, 0.65, 0, 1.5, 4.6, 1.1, 0xd6cfc2); // tapered limestone haligi shaft!
      b.box(-2.8, 5.25, 0, 2.8, 1.4, 2.2, 0xe7dcc8); // monumental curved tasa capstone!
      // Second standing Latte pillar & dramatic fallen ancient stone shafts resting in the grass!
      b.box(1.4, 0.65, -1.6, 1.4, 4.2, 1.1, 0xd6cfc2);
      b.box(1.4, 4.85, -1.6, 2.6, 1.3, 2.1, 0xe7dcc8);
      b.box(3.2, 0.65, 1.8, 3.8, 1.1, 1.2, 0xa8a29e); // fallen ancient haligi!
      b.box(0.6, 0.65, 2.6, 2.0, 1.2, 1.8, 0xd6cfc2); // fallen capstone
      return true;
    }

    case 'mpbirdisland': {
      // Dramatic crescent sanctuary cove enclosing rugged green-capped limestone Bird Island & turquoise reef!
      b.box(0, 0, 1.8, 13.0, 0.55, 8.2, 0x06b6d4); // Protected marine reserve lagoon
      b.box(0, 0.55, 1.8, 11.8, 0.16, 7.0, 0x67e8f9, { opacity: 0.72 });
      // Steep emerald overlooking headland cliff behind!
      b.box(0, 0.55, -4.0, 12.2, 3.4, 3.4, 0x15803d);
      // Iconic perforated limestone Bird Island rising in the turquoise cove with white noddy seabirds!
      b.box(0, 0.55, 1.2, 5.2, 3.2, 3.6, 0xd6cfc2);
      b.box(0, 3.75, 1.2, 4.6, 0.9, 3.0, 0x16a34a);
      b.box(-0.8, 1.0, 2.95, 1.4, 1.2, 0.3, 0x0f172a); // sea-level cave grotto!
      for (const [bx, by, bz] of [[-2.4, 5.6, 0.8], [1.8, 6.0, 1.4], [0, 6.6, -0.4]]) {
        b.box(bx, by, bz, 1.1, 0.25, 0.45, 0xffffff); // wheeling white seabirds!
      }
      return true;
    }

    case 'mptapochau': {
      // 474 m Mount Tapochau — Saipan's 360° green volcanic summit crowned by white Christ the King statue!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Panoramic Pacific horizon ring
      // Tiered lush emerald volcanic peak rising straight above the Mariana Trench!
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.6 + i * 1.25, 0, 10.6 - i * 1.6, 1.3, 9.4 - i * 1.4, i % 2 === 0 ? 0x15803d : 0x16a34a);
      }
      // Circular stone summit viewing platform & white outstretched Christ statue!
      b.box(0, 6.85, 0, 3.2, 0.55, 3.2, 0xd6d3d1);
      b.box(0, 7.4, 0, 0.85, 2.4, 0.85, 0xf8fafc);
      b.box(0, 9.0, 0, 2.8, 0.45, 0.55, 0xf8fafc); // outstretched arms!
      b.box(0, 9.8, 0, 0.65, 0.65, 0.65, 0xf8fafc);
      return true;
    }

    case 'mpbanzaicliff': {
      // Solemn 80 m sheer coastal limestone cliff of Banzai Cliff overlooking cobalt Philippine Sea & white Peace Memorials!
      b.box(0, 0, 3.2, 13.0, 0.55, 5.2, 0x1e3a8a); // Deep sapphire ocean swells
      b.box(0, 0.55, 1.0, 12.2, 0.4, 1.4, 0xe0f2fe, { opacity: 0.82 }); // crashing white cliff spray!
      // Sheer vertical grey-cream limestone precipice topped with peaceful green coastal grass!
      b.box(0, 0.55, -2.4, 12.2, 5.2, 6.0, 0x78716c);
      b.box(0, 5.75, -2.4, 12.2, 0.65, 6.0, 0x16a34a);
      // Serene white granite Peace Memorial obelisk & stone remembrance plaques along the clifftop!
      b.box(0, 6.4, -1.8, 2.4, 0.6, 2.4, 0xd6d3d1);
      b.box(0, 7.0, -1.8, 1.0, 3.6, 1.0, 0xf8fafc);
      b.box(-3.6, 6.4, -1.6, 1.6, 1.8, 0.6, 0xe2e8f0);
      b.box(3.6, 6.4, -1.6, 1.6, 1.8, 0.6, 0xe2e8f0);
      return true;
    }

    case 'mprotapool': {
      // Rota's magical Swimming Hole — crystal turquoise natural reef amphitheater shielded by rugged coral walls!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1); // Open Pacific surf outside
      // Ring of rugged pitted pale-coral reef boulders enclosing a glassy neon-turquoise pool!
      b.box(0, 0.6, -3.6, 11.2, 2.2, 3.0, 0xd6cfc2);
      b.box(0, 0.6, 3.6, 10.6, 1.9, 2.6, 0xa8a29e);
      b.box(-4.4, 0.6, 0, 2.8, 2.1, 6.4, 0xd6cfc2);
      b.box(4.4, 0.6, 0, 2.8, 2.1, 6.4, 0xd6cfc2);
      // Translucent neon-cyan swimming pool gleaming cleanly inside!
      b.box(0, 0.6, 0, 6.2, 0.95, 4.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      b.box(-4.2, 2.8, -3.6, 0.4, 2.8, 0.4, 0x78350f);
      b.box(-4.2, 5.6, -3.6, 2.2, 0.8, 2.2, 0x22c55e);
      return true;
    }

    // ==========================================
    // AMERICAN SAMOA (7)
    // ==========================================
    case 'astutuilapark': {
      // National Park of American Samoa — sheer emerald rainforest cliffs plunging into turquoise coral sea & flying foxes!
      b.box(0, 0, 3.4, 13.0, 0.55, 4.8, 0x06b6d4); // Vibrant Indo-Pacific coral reef
      // Towering steep volcanic emerald ridges of Tutuila dropping vertically to the surf!
      b.box(-2.4, 0.55, -2.0, 7.6, 6.4, 6.4, 0x15803d);
      b.box(3.4, 0.55, -2.4, 5.4, 4.8, 5.8, 0x166534);
      b.box(-2.4, 6.95, -2.2, 5.4, 2.2, 4.6, 0x16a34a);
      // Giant Samoan Fruit Bat ("Flying Fox") soaring gracefully over the emerald canopy!
      b.box(1.8, 7.6, 0.4, 2.8, 0.3, 1.1, 0x78350f);
      b.box(1.8, 7.7, 0.4, 0.7, 0.5, 0.7, 0x92400e);
      // Vibrant underwater coral reef bommies along the clear shoreline
      b.box(-2.6, 0.6, 3.6, 2.4, 0.6, 1.8, 0xf43f5e);
      b.box(2.4, 0.6, 3.2, 2.4, 0.6, 1.8, 0xfacc15);
      return true;
    }

    case 'aspagopago': {
      // Dramatic drowned volcanic caldera fjord of Pago Pago Harbour watched over by flat-topped Rainmaker Mountain (Pioa)!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Deep natural volcanic fjord harbour
      // Iconic sheer-sided 523 m Rainmaker Mountain (Mount Pioa) towering on the right with drifting rain cloud!
      b.box(3.8, 0.6, -1.2, 4.8, 6.4, 8.8, 0x15803d);
      b.box(3.8, 7.0, -1.2, 3.8, 1.8, 6.4, 0x166534);
      b.box(3.6, 8.9, -1.2, 4.6, 1.1, 3.8, 0xf8fafc, { opacity: 0.82 }); // Rainmaker cloud cap!
      // Opposite green harbor headland & historic Samoan waterfront fales!
      b.box(-4.4, 0.6, -1.6, 3.6, 4.2, 8.4, 0x16a34a);
      b.box(-2.4, 0.6, 3.0, 2.2, 1.4, 1.8, 0xd97706); // harborfront fale
      // Cruise ship & fishing boat gliding peacefully inside the dramatic fjord!
      b.box(-0.2, 0.75, 1.0, 1.4, 1.2, 4.2, 0xf8fafc);
      return true;
    }

    case 'asofubeach': {
      // Ofu Island Beach — widely hailed as the most pristine white coral beach in the entire U.S. National Park System!
      b.box(0, 0, 2.4, 13.0, 0.55, 6.6, 0x06b6d4); // Glass-clear living coral lagoon!
      b.box(0, 0.55, 2.4, 11.8, 0.16, 5.4, 0x67e8f9, { opacity: 0.76 });
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xffffff); // Unspoiled blinding-white Ofu coral sand!
      // Steep emerald-draped volcanic cliff of Sunu'itao Peak rising straight behind the palms!
      b.box(-3.0, 0.65, -4.0, 6.4, 5.2, 3.2, 0x15803d);
      b.box(3.4, 0.65, -4.2, 5.2, 3.8, 2.8, 0x166534);
      for (const px of [-4.0, -0.4, 3.4]) {
        b.box(px, 0.65, -2.0, 0.42, 3.6, 0.42, 0x78350f);
        b.box(px, 4.25, -2.0, 2.4, 0.8, 2.4, 0x22c55e);
      }
      // Thriving heat-resistant Ofu super-corals glowing beneath the shallows!
      b.box(-2.0, 0.6, 3.0, 2.2, 0.65, 2.0, 0xf97316);
      b.box(2.6, 0.6, 2.8, 2.4, 0.65, 2.0, 0xa855f7);
      return true;
    }

    case 'aspolaisland': {
      // Monumental 120 m vertical volcanic sea-stack fin of Pola Island (Cockscomb Point) rising from turquoise surf!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1); // North-shore Tutuila swells
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x38bdf8, { opacity: 0.68 });
      // Razor-narrow towering volcanic fin with natural sea-arch opening & emerald jungle crest!
      b.box(-2.4, 0.6, 0, 2.6, 7.6, 2.4, 0x44403c);
      b.box(2.4, 0.6, 0, 2.6, 6.6, 2.4, 0x44403c);
      b.box(0, 5.8, 0, 7.6, 2.2, 2.4, 0x57534e); // dramatic towering stone bridge span!
      b.box(0, 8.0, 0, 7.2, 0.9, 2.2, 0x15803d); // emerald forest crown!
      // White foaming ocean surge & red-footed boobies circling the cliffs!
      b.box(0, 0.7, 0, 2.6, 0.45, 3.6, 0xe0f2fe, { opacity: 0.82 });
      b.box(-3.6, 9.6, 1.4, 1.1, 0.25, 0.45, 0xffffff);
      return true;
    }

    case 'astiaseulupe': {
      // Ancient 500-year-old Polynesian Star Mound (Tia Seu Lupe) — eight-pointed basalt stone ritual pigeon-snaring mound!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Lush Tutuila ridgetop clearing
      // Iconic raised eight-rayed dark volcanic basalt star platform!
      b.box(0, 0.65, 0, 8.8, 1.8, 2.4, 0x57534e); // East-West star rays
      b.box(0, 0.65, 0, 2.4, 1.8, 8.8, 0x57534e); // North-South star rays
      b.box(0, 0.65, 0, 6.4, 1.8, 6.4, 0x44403c); // Central octagonal basalt core!
      b.box(0, 2.45, 0, 5.2, 0.4, 5.2, 0x78716c); // flat ritual chief's terrace
      // Pacific Imperial Pigeon perched on ancient wooden ceremonial pole
      b.box(0, 2.85, 0, 0.28, 2.4, 0.28, 0x78350f);
      b.box(0, 5.25, 0, 0.9, 0.65, 0.65, 0x38bdf8);
      return true;
    }

    case 'astwodollarbeach': {
      // Charming family-run Two Dollar Beach (Avaio) — swaying palms, red beach fales & gentle turquoise surf!
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x06b6d4); // Calm coral cove
      b.box(0, 0.55, 2.6, 11.8, 0.16, 5.2, 0x67e8f9, { opacity: 0.72 });
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xfef3c7); // Golden-white Avaio sand
      // Colorful painted Samoan beach fales & towering leaning coconut palms!
      for (const [fx, fc] of [[-3.4, 0xdc2626], [3.4, 0x0284c7]]) {
        b.box(fx, 0.65, -2.6, 2.8, 1.6, 2.4, 0x92400e, { opacity: 0.25 });
        b.box(fx, 2.25, -2.6, 3.2, 1.0, 2.8, fc);
      }
      for (const px of [-0.6, 0.8]) {
        b.box(px, 0.65, -3.2, 0.42, 3.8, 0.42, 0x78350f);
        b.box(px, 4.45, -3.2, 2.4, 0.8, 2.4, 0x22c55e);
      }
      return true;
    }

    case 'asmountalava': {
      // Thrilling 491 m Mount Alava Ridge Trail — emerald volcanic spine with 56 wooden ladders overlooking Pago Pago Bay!
      b.box(0, 0, 3.6, 13.0, 0.55, 4.4, 0x0284c7); // Pago Pago Fjord far below
      // Dramatic razor-backed emerald volcanic mountain spine!
      b.box(0, 0.55, -1.8, 12.2, 3.8, 6.6, 0x15803d);
      b.box(0, 4.35, -1.8, 9.6, 2.6, 4.2, 0x16a34a);
      // Iconic steep wooden hiker ladder trail climbing up the green crest to the historic summit tower!
      for (let s = 0; s < 5; s++) {
        b.box(-3.6 + s * 1.1, 4.5 + s * 0.5, 0.4, 0.9, 0.25, 0.6, 0x92400e);
      }
      b.box(1.8, 6.95, -1.8, 2.2, 2.8, 2.2, 0xd6d3d1); // historic summit TV/cable-car station!
      b.box(1.8, 9.75, -1.8, 0.3, 2.0, 0.3, 0xdc2626);
      return true;
    }

    // ==========================================
    // NIUE (7)
    // ==========================================
    case 'numatapachasm': {
      // Matapa Chasm — Niue's royal narrow coral-limestone gorge holding crystal glowing turquoise swimming water!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Crystalline spring-fed ocean channel
      b.box(0, 0.6, 0, 4.4, 0.16, 11.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45, opacity: 0.82 });
      // Towering sheer pale coral-limestone vertical canyon walls topped with dense emerald island palms!
      b.box(-4.2, 0.6, 0, 4.4, 6.4, 10.6, 0xd6cfc2);
      b.box(4.2, 0.6, 0, 4.4, 6.4, 10.6, 0xd6cfc2);
      b.box(-4.2, 7.0, 0, 4.4, 0.85, 10.6, 0x15803d);
      b.box(4.2, 7.0, 0, 4.4, 0.85, 10.6, 0x16a34a);
      // Giant boulders blocking ocean swells at the outer mouth, keeping the royal chasm mirror-calm!
      b.box(0, 0.6, -4.6, 3.8, 2.8, 1.8, 0xa8a29e);
      return true;
    }

    case 'nutalavaarches': {
      // Talava Arches — colossal triple sculpted coral-limestone sea bridges soaring 35 m above crystal turquoise reef flats!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Crystal coral reef flats
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x67e8f9, { opacity: 0.72 });
      // Monumental multi-span stalactite-hung natural coral-limestone sea arch!
      b.box(-4.2, 0.6, 0, 2.4, 5.6, 3.4, 0xd6cfc2);
      b.box(0.4, 0.6, 0, 2.0, 5.4, 3.0, 0xc2b59b);
      b.box(4.4, 0.6, 0, 2.2, 5.6, 3.4, 0xd6cfc2);
      b.box(0, 5.4, 0, 11.2, 1.8, 3.4, 0xe7dcc8); // sweeping twin-arch natural bridge!
      b.box(0, 7.2, 0, 10.8, 0.75, 3.0, 0x15803d); // emerald coastal scrub atop arch
      // Hanging limestone stalactites dripping from the arch underside!
      b.box(-2.0, 4.4, 0, 0.5, 1.1, 0.5, 0xf5f0e6);
      b.box(2.4, 4.4, 0, 0.5, 1.1, 0.5, 0xf5f0e6);
      return true;
    }

    case 'nuavaikicave': {
      // Avaiki Cave — majestic cathedral coral sea-cave opening directly onto glowing turquoise swimming pools!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Glowing turquoise coral reef pool
      b.box(0, 0.6, 0.8, 10.4, 0.16, 8.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45, opacity: 0.8 });
      // Dramatic vaulted coral-limestone sea cavern arch with golden-cream stalactites!
      b.box(-4.4, 0.6, -1.0, 3.8, 6.4, 8.8, 0xd6cfc2);
      b.box(4.4, 0.6, -1.0, 3.8, 6.4, 8.8, 0xd6cfc2);
      b.box(0, 5.8, -1.8, 12.2, 1.8, 7.2, 0xa8a29e);
      b.box(0, 7.6, -1.8, 12.2, 0.8, 7.2, 0x15803d);
      for (const sx of [-2.0, 0, 2.0]) {
        b.box(sx, 4.2, -1.6, 0.6, 1.6, 0.6, 0xfef3c7); // cave stalactites!
      }
      return true;
    }

    case 'nulimupools': {
      // Limu Pools — world-famous translucent turquoise reef rock basins teeming with neon tropical fish!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Pacific reef rim
      // Natural raised-coral rock walls dividing twin crystal-clear snorkeling pools!
      b.box(0, 0.6, -4.0, 12.0, 1.8, 2.8, 0xd6cfc2);
      b.box(-4.6, 0.6, 0, 2.8, 1.8, 8.8, 0xd6cfc2);
      b.box(4.6, 0.6, 0, 2.8, 1.8, 8.8, 0xd6cfc2);
      b.box(0, 0.6, 0.4, 1.4, 1.5, 6.4, 0xe7dcc8); // central natural coral rock arch divider!
      // Glowing translucent aquamarine & turquoise snorkeling basins!
      b.box(-2.2, 0.65, 0.4, 3.2, 0.6, 6.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.5 });
      b.box(2.2, 0.65, 0.4, 3.2, 0.6, 6.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      // Tiny neon-yellow butterflyfish & banded sea krait!
      b.box(-2.2, 1.35, 1.6, 0.65, 0.45, 0.3, 0xfacc15);
      b.box(2.2, 1.35, -1.2, 0.65, 0.45, 0.3, 0xf97316);
      return true;
    }

    case 'nutogochasm': {
      // Surreal Togo Chasm — razor-jagged black limestone pinnacle field concealing a hidden white-sand palm oasis!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x475569); // Jagged fossil coral karst!
      // Encircling forest of razor-sharp dark fossilized coral pinnacles!
      for (const [px, pz, ph] of [[-4.4, -3.4, 4.2], [-4.4, 2.8, 3.8], [4.4, -3.2, 4.4], [4.4, 3.0, 3.6], [0, -4.4, 4.6]]) {
        b.box(px, 0.6, pz, 2.2, ph, 2.2, 0x334155);
      }
      // Hidden sunlit golden-white sand floor deep inside the chasm sprouting tall emerald coconut palms!
      b.box(0, 0.6, 0.4, 6.4, 0.5, 6.4, 0xfef3c7);
      b.box(0, 1.1, 2.0, 3.6, 0.25, 2.2, 0x06b6d4); // hidden emerald cave pool!
      for (const [tx, tz] of [[-1.6, -1.0], [1.6, -0.6]]) {
        b.box(tx, 1.1, tz, 0.42, 4.8, 0.42, 0x78350f);
        b.box(tx, 5.9, tz, 2.4, 0.85, 2.4, 0x22c55e);
      }
      return true;
    }

    case 'nuhuvaluforest': {
      // Huvalu Forest Conservation Area — ancient dense tropical rainforest thriving atop Niue's raised coral atoll!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6cfc2); // Raised coral-limestone bedrock
      b.box(0, 0.6, 0, 11.8, 0.45, 10.6, 0x14532d); // Mossy jungle floor
      // Towering buttress-rooted Kafika & Banyan giants shielding rare Polynesian pigeons!
      for (const [tx, tz, th] of [[-3.6, -2.2, 5.4], [0, -1.6, 6.4], [3.6, -2.0, 5.0], [-2.2, 2.2, 4.6], [2.4, 2.4, 4.8]]) {
        b.box(tx, 1.05, tz, 0.9, th, 0.9, 0x78350f);
        b.box(tx, 1.05 + th, tz, 3.4, 1.6, 3.4, 0x15803d);
      }
      // Rare giant cobalt-blue Coconut Crab (Uga) resting beside coral rocks!
      b.box(0, 1.1, 3.4, 1.4, 0.65, 1.2, 0x1d4ed8);
      return true;
    }

    case 'nuopaahicove': {
      // Historic Opaahi Landing Cove — turquoise limestone terrace where Captain James Cook stepped ashore in 1774!
      b.box(0, 0, 3.0, 13.0, 0.55, 5.6, 0x0284c7); // Deep clear Alofi reef water
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xd6cfc2); // Stepped raised-coral limestone shelf
      b.box(0, 0.65, -3.4, 11.8, 2.6, 4.2, 0x15803d); // Lush emerald coastal terrace
      // Carved limestone Captain Cook 1774 Landing Monument & wooden sea-track steps!
      b.box(0, 3.25, -2.8, 2.2, 2.6, 1.4, 0xf8fafc);
      b.box(0, 4.2, -2.05, 1.2, 0.9, 0.14, 0x78350f); // bronze plaque
      for (let s = 0; s < 4; s++) {
        b.box(-2.8, 0.65 + s * 0.65, 0.4 - s * 0.6, 1.4, 0.65, 0.7, 0xe7dcc8);
      }
      // Traditional Niuean wooden outrigger vaka canoe floating in the crystal cove!
      b.box(2.0, 0.72, 2.8, 3.0, 0.45, 0.75, 0x92400e);
      return true;
    }

    // ==========================================
    // NORFOLK ISLAND (7)
    // ==========================================
    case 'nfkingstonruins': {
      // UNESCO Kingston & Arthur's Vale Historic Area — golden Georgian convict stone ruins right beside turquoise Emily Bay!
      b.box(0, 0, 3.2, 13.0, 0.55, 5.2, 0x06b6d4); // Crystal reef-sheltered Emily Bay Lagoon!
      b.box(0, 0.55, 1.0, 12.2, 0.35, 1.8, 0xfef3c7); // Golden Emily Bay sand crescent
      b.box(0, 0, -2.6, 13.0, 0.65, 6.2, 0x16a34a); // Lush green Kingston commons
      // Warm golden coral-sandstone 1830s Georgian New Military Barracks & Gaol arches!
      b.box(-2.2, 0.65, -2.8, 6.8, 3.2, 3.8, 0xe7dcc8);
      b.box(-2.2, 3.85, -2.8, 7.2, 1.1, 4.2, 0x92400e);
      // Iconic tall tiered Norfolk Island Pine towering beside the stone ruins!
      b.box(4.2, 0.65, -2.4, 0.55, 7.8, 0.55, 0x78350f);
      for (let t = 0; t < 4; t++) {
        b.box(4.2, 2.4 + t * 1.5, -2.4, 3.4 - t * 0.65, 0.65, 3.4 - t * 0.65, 0x15803d);
      }
      return true;
    }

    case 'nfpinesavenue': {
      // Iconic Avenue of Pines — towering symmetrical tiered Araucaria heterophylla (Norfolk Island Pines) lining a red-earth lane!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a); // Rolling emerald island hills
      b.box(0, 0.6, 0, 2.8, 0.16, 11.4, 0xb45309); // Winding rustic red-earth road!
      // Six unmistakable symmetrical candelabra-tiered Norfolk Island Pine giants framing both sides!
      for (const [px, pz] of [[-3.4, -3.4], [3.4, -3.4], [-3.4, 0], [3.4, 0], [-3.4, 3.4], [3.4, 3.4]]) {
        b.box(px, 0.6, pz, 0.55, 7.4, 0.55, 0x78350f);
        for (let tier = 0; tier < 4; tier++) {
          const w = 2.8 - tier * 0.5;
          b.box(px, 2.2 + tier * 1.45, pz, w, 0.5, w, tier % 2 === 0 ? 0x15803d : 0x166534);
        }
      }
      return true;
    }

    case 'nfmountpitt': {
      // 318 m Mount Pitt & Mount Bates twin cloud-forest summits offering 360° panoramas over emerald Norfolk Island!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // South Pacific ocean rim
      // Lush twin forested volcanic domes of Mount Pitt & Mount Bates!
      for (let i = 0; i < 5; i++) {
        b.box(-1.6, 0.6 + i * 1.2, -0.6, 8.2 - i * 1.3, 1.25, 7.6 - i * 1.2, 0x15803d);
        b.box(2.8, 0.6 + i * 1.05, 0.4, 6.2 - i * 1.0, 1.1, 6.0 - i * 1.0, 0x166534);
      }
      // Crown of native giant tree ferns & Norfolk Pines around the timber 360° summit deck!
      b.box(-1.6, 6.6, -0.6, 2.8, 0.5, 2.8, 0x92400e);
      b.box(-1.6, 7.1, -0.6, 0.4, 2.6, 0.4, 0x78350f);
      b.box(-1.6, 8.8, -0.6, 1.8, 0.5, 1.8, 0x22c55e);
      return true;
    }

    case 'nfstbarnabas': {
      // 1880 St. Barnabas Melanesian Mission Chapel — Gothic stone church famed for mother-of-pearl inlaid pews & stained glass!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a); // Tranquil pine-shaded churchyard
      // Warm local sandstone Gothic Revival nave & steep pitched shingle roof!
      b.box(0, 0.6, -0.4, 6.0, 3.6, 8.2, 0xd6cfc2);
      b.box(0, 4.2, -0.4, 6.6, 2.2, 8.6, 0x78350f); // steep pitched wooden roof!
      // Glowing Burne-Jones & William Morris jewel-toned rose window on the facade!
      b.box(0, 3.2, 3.75, 2.0, 2.0, 0.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 });
      b.box(0, 3.2, 3.85, 0.9, 0.9, 0.14, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Slender wooden bell flèche spire crowning the roof ridge!
      b.box(0, 6.4, 2.0, 1.2, 2.6, 1.2, 0x92400e);
      b.box(0, 9.0, 2.0, 0.22, 1.1, 0.22, 0xfacc15);
      return true;
    }

    case 'nfansonbay': {
      // Dramatic cliff-ringed golden cove of Anson Bay reached down a lush zigzagging red-cliff path!
      b.box(0, 0, 2.8, 13.0, 0.55, 5.8, 0x0284c7); // Deep rolling Tasman Sea surf
      b.box(0, 0.55, 0.4, 11.4, 0.4, 1.6, 0xfde68a); // Secluded golden Anson Bay beach
      // Towering sheer emerald-and-red-volcanic amphitheater cliffs embracing the cove!
      b.box(0, 0.55, -3.2, 12.2, 5.6, 5.0, 0xb45309);
      b.box(0, 6.15, -3.2, 12.2, 0.8, 5.0, 0x15803d);
      // Iconic Norfolk Pines silhouetted high along the dramatic cliff edge!
      for (const px of [-4.2, 0, 4.2]) {
        b.box(px, 6.95, -3.4, 0.4, 3.2, 0.4, 0x78350f);
        b.box(px, 8.8, -3.4, 1.8, 0.5, 1.8, 0x16a34a);
      }
      return true;
    }

    case 'nfcaptaincook': {
      // Captain Cook Monument atop dramatic Duncombe Bay basalt cliffs gazing out at Bird Rock & Cathedral Rock sea stacks!
      b.box(0, 0, 2.8, 13.0, 0.55, 6.0, 0x0369a1); // Foaming northern Pacific
      // High green coastal bluff on back-left crowned by white stone 1774 Cook Obelisk!
      b.box(-2.4, 0.55, -2.4, 7.6, 4.2, 5.8, 0x15803d);
      b.box(-2.8, 4.75, -2.4, 1.6, 3.8, 1.6, 0xf8fafc); // white stone obelisk!
      // Towering Cathedral Rock & Bird Rock volcanic basalt sea stacks rising off the shore!
      b.box(3.6, 0.55, 2.2, 3.2, 5.2, 2.6, 0x44403c);
      b.box(3.6, 5.75, 2.2, 2.0, 1.4, 1.8, 0x57534e);
      b.box(-3.6, 0.55, 3.4, 2.4, 2.6, 2.2, 0x57534e);
      return true;
    }

    case 'nfslaughterbay': {
      // Crystal Slaughter Bay coral reef & iconic round Cyclorama pavilion beside Kingston's historic stone sea wall!
      b.box(0, 0, 2.4, 13.0, 0.55, 6.6, 0x06b6d4); // Vibrant Slaughter Bay coral garden
      b.box(0, 0.55, 2.4, 11.8, 0.16, 5.4, 0x67e8f9, { opacity: 0.72 });
      b.box(0, 0, -2.6, 13.0, 0.65, 6.2, 0xfef3c7); // Golden reef beach & grassy bank
      // Historic convict-built golden stone sea wall & HMS Sirius heritage marker!
      b.box(0, 0.65, -0.4, 11.8, 1.1, 1.0, 0xd6cfc2);
      // Iconic cylindrical rotunda of Norfolk's 360° Fletcher's Mutiny Cyclorama!
      b.box(0, 0.65, -3.4, 5.6, 3.2, 4.4, 0xf8fafc);
      b.box(0, 3.85, -3.4, 6.0, 1.1, 4.8, 0x0f766e);
      // Vibrant underwater reef corals & HMS Sirius anchor relic!
      b.box(-2.6, 0.6, 3.2, 2.4, 0.75, 1.8, 0xf43f5e);
      b.box(2.6, 0.6, 3.0, 2.4, 0.75, 1.8, 0xfacc15);
      return true;
    }

    // ==========================================
    // WALLIS AND FUTUNA (7)
    // ==========================================
    case 'wflalolalo': {
      // Lake Lalolalo — awe-inspiring perfectly circular 80 m deep volcanic crater lake ringed by 30 m sheer jungle cliffs!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x14532d); // Dense Uvea tropical jungle
      // Dramatic vertical circular volcanic cliff rim rising straight up around the dark emerald abyss!
      b.box(0, 0.6, -4.2, 12.2, 3.8, 3.2, 0x44403c);
      b.box(0, 0.6, 4.2, 12.2, 3.8, 3.2, 0x44403c);
      b.box(-4.6, 0.6, 0, 3.2, 3.8, 5.6, 0x44403c);
      b.box(4.6, 0.6, 0, 3.2, 3.8, 5.6, 0x44403c);
      b.box(0, 4.4, -4.2, 12.2, 0.9, 3.2, 0x15803d); // overhanging emerald jungle brow!
      b.box(-4.6, 4.4, 0, 3.2, 0.9, 5.6, 0x16a34a);
      b.box(4.6, 4.4, 0, 3.2, 0.9, 5.6, 0x16a34a);
      // Deep mysterious mirror-dark cobalt-emerald volcanic crater water inside!
      b.box(0, 0.6, 0, 6.2, 0.9, 5.4, 0x0f766e, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      return true;
    }

    case 'wfmatautu': {
      // Mata-Utu Royal Palace of the King of Uvea & imposing twin-towered volcanic basalt Cathedral of Our Lady of the Assumption!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x06b6d4); // Uvea Lagoon waterfront
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0xd6cfc2); // Royal Mala'e Sagato Soane plaza
      // Iconic blue-grey volcanic stone & white-trimmed twin-towered Mata-Utu Cathedral!
      b.box(-2.0, 0.65, -2.2, 6.0, 3.8, 4.4, 0x64748b);
      b.box(-4.2, 4.45, -0.8, 1.8, 3.4, 1.8, 0x94a3b8); // twin basalt bell towers!
      b.box(0.2, 4.45, -0.8, 1.8, 3.4, 1.8, 0x94a3b8);
      b.box(-2.0, 4.45, -2.4, 4.8, 1.2, 3.6, 0xb91c1c);
      // Neighboring white-veranda Royal Palace of Uvea!
      b.box(4.0, 0.65, -2.0, 3.4, 2.8, 3.6, 0xf8fafc);
      b.box(4.0, 3.45, -2.0, 3.8, 0.9, 4.0, 0x0284c7);
      return true;
    }

    case 'wftalietumu': {
      // 15th-century Talietumu (Kolo Nui) — monumental ancient Tongan Empire basalt fortress walls & ceremonial stone platform!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Lush southern Uvea forest clearing
      // Thick defensive dark-basalt boulder perimeter walls enclosing the ancient citadel!
      b.box(0, 0.6, -4.0, 11.0, 2.2, 1.2, 0x44403c);
      b.box(-4.8, 0.6, 0, 1.2, 2.2, 8.6, 0x44403c);
      b.box(4.8, 0.6, 0, 1.2, 2.2, 8.6, 0x44403c);
      b.box(-3.0, 0.6, 4.0, 4.2, 2.2, 1.2, 0x44403c); // grand stone gateway!
      b.box(3.0, 0.6, 4.0, 4.2, 2.2, 1.2, 0x44403c);
      // Central raised stepped basalt ceremonial mound (Mala'e) & thatched chief's shelter!
      b.box(0, 0.6, -0.4, 5.6, 1.6, 4.6, 0x57534e);
      b.box(0, 2.2, -0.4, 3.6, 1.6, 2.8, 0x92400e, { opacity: 0.3 });
      b.box(0, 3.8, -0.4, 4.0, 1.2, 3.2, 0xa16207);
      return true;
    }

    case 'wffaioalagoon': {
      // Sparkling barrier-reef motus of Faioa & Nukuhifala — powdery white coral sandspits & coconut palms in neon lagoon!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Vast Wallis barrier-reef lagoon
      b.box(0, 0.6, 0, 12.0, 0.16, 10.6, 0x67e8f9, { opacity: 0.74 });
      // Sweeping slender snow-white Faioa sandspit & emerald coconut palm grove!
      b.box(-1.2, 0.6, -0.6, 8.2, 0.55, 3.4, 0xffffff);
      b.box(3.4, 0.6, 2.2, 4.2, 0.45, 2.2, 0xfef3c7);
      for (const [px, pz] of [[-3.6, -0.8], [-1.2, -1.0], [1.4, -0.6]]) {
        b.box(px, 1.15, pz, 0.38, 3.4, 0.38, 0x78350f);
        b.box(px, 4.55, pz, 2.2, 0.8, 2.2, 0x22c55e);
      }
      // Traditional Polynesian outrigger & lagoon reef fish!
      b.box(-3.2, 0.72, 3.4, 2.8, 0.45, 0.8, 0x92400e);
      return true;
    }

    case 'wfmountpuke': {
      // 524 m Mount Puke (Singavi) — emerald volcanic summit of Futuna Island rising sheer above taro valleys & clouds!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Deep South Pacific rim
      // Steep emerald terraced rainforest pyramid of Mount Puke!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.6 + i * 1.3, 0, 10.6 - i * 1.5, 1.35, 9.4 - i * 1.3, i % 2 === 0 ? 0x15803d : 0x166534);
      }
      // Misty tropical cloud ribbons drifting across Futuna's high volcanic ridge!
      b.box(-2.4, 6.8, 0.6, 4.0, 0.85, 2.2, 0xf8fafc, { opacity: 0.78 });
      b.box(2.4, 7.6, -0.6, 3.6, 0.8, 2.0, 0xf8fafc, { opacity: 0.76 });
      return true;
    }

    case 'wfpeterchanel': {
      // Iconic white coral-stone Basilica of St. Peter Chanel at Poi on Futuna — Oceania's patron saint pilgrimage shrine!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x06b6d4); // Poi coastal bay
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0x16a34a); // Palm-shaded pilgrimage lawn
      // Gleaming snow-white coral-limestone Basilica crowned with striking crimson roof & bell tower!
      b.box(0, 0.65, -2.0, 8.6, 3.4, 4.8, 0xf8fafc);
      b.box(0, 4.05, -2.0, 9.0, 1.2, 5.2, 0xb91c1c); // bold red roof!
      // Central stepped white bell tower & golden cross facing the Pacific!
      b.box(0, 4.05, 0.2, 2.4, 3.8, 2.2, 0xffffff);
      b.box(0, 7.85, 0.2, 2.0, 1.2, 1.8, 0xdc2626);
      b.box(0, 9.05, 0.2, 0.24, 1.2, 0.24, 0xfacc15);
      return true;
    }

    case 'wfalofiisland': {
      // Untouched uninhabited emerald jewel of Alofi Island across a narrow turquoise channel from Futuna!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Crystal Chenal Sain channel
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x67e8f9, { opacity: 0.72 });
      // Powdery white crescent beach & lush hilly untouched rainforest interior of Alofi!
      b.box(0, 0.6, -0.4, 9.2, 0.6, 7.6, 0xfef3c7);
      b.box(0, 1.2, -1.2, 7.2, 2.8, 5.2, 0x15803d);
      b.box(0, 4.0, -1.4, 4.6, 1.8, 3.4, 0x16a34a);
      // Lone traditional wooden fishing hut & leaning beachfront palms!
      b.box(-2.4, 1.2, 2.2, 2.0, 1.2, 1.6, 0x92400e);
      b.box(2.6, 1.2, 2.2, 0.38, 3.2, 0.38, 0x78350f);
      b.box(2.6, 4.4, 2.2, 2.2, 0.75, 2.2, 0x22c55e);
      return true;
    }

    // ==========================================
    // PITCAIRN ISLANDS (7)
    // ==========================================
    case 'pnbountybay': {
      // Dramatic steep volcanic cliff landing of Bounty Bay where HMS Bounty was burned in 1790 & longboats brave swells!
      b.box(0, 0, 2.8, 13.0, 0.55, 6.0, 0x0369a1); // Surging remote South Pacific
      b.box(0, 0.55, 0.4, 12.2, 0.35, 1.6, 0xe0f2fe, { opacity: 0.84 }); // foaming landing surf
      // Steep volcanic basalt cliffs & legendary "Hill of Difficulty" climbing straight up from the jetty!
      b.box(0, 0.55, -2.6, 12.4, 5.4, 5.6, 0x44403c);
      b.box(0, 5.95, -2.6, 12.4, 0.8, 5.6, 0x15803d);
      // Iconic wooden Bounty Bay longboat jetty, boathouse & submerged HMS Bounty iron anchor monument!
      b.box(-2.0, 0.75, 0.6, 4.4, 0.45, 2.2, 0xd6cfc2);
      b.box(-2.6, 1.2, -0.4, 3.0, 1.8, 2.0, 0xb91c1c); // red-roofed boathouse
      b.box(2.4, 0.75, 2.6, 3.2, 0.65, 1.2, 0xf8fafc); // Pitcairn aluminum longboat!
      return true;
    }

    case 'pnadamstown': {
      // Adamstown — world's smallest capital (~45 residents) with charming hilltop Public Square & HMS Bounty Bell!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Lush hibiscus-draped hilltop plateau
      b.box(0, 0.6, 0, 9.6, 0.25, 8.4, 0xd6cfc2); // Adamstown Public Square
      // Historic white wooden Courthouse, Church & Post Office framing the tiny square!
      b.box(-2.6, 0.85, -2.4, 4.4, 2.6, 3.0, 0xf8fafc);
      b.box(-2.6, 3.45, -2.4, 4.8, 0.9, 3.4, 0xb91c1c);
      b.box(2.8, 0.85, -2.2, 3.8, 2.4, 2.8, 0xfef3c7);
      b.box(2.8, 3.25, -2.2, 4.2, 0.85, 3.2, 0x0284c7);
      // Iconic wooden bell-post hanging the real 1790 brass HMS Bounty Ship's Bell & cannon!
      b.box(0, 0.85, 1.8, 0.45, 3.4, 0.45, 0x78350f);
      b.box(0, 3.6, 1.8, 1.6, 0.35, 0.45, 0x78350f);
      b.box(0, 2.9, 1.8, 0.75, 0.85, 0.75, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.45 }); // brass ship's bell!
      return true;
    }

    case 'pnhenderson': {
      // UNESCO Henderson Island — one of Earth's last pristine raised coral atolls with 30 m undercut limestone sea cliffs!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Vast empty South Pacific
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x38bdf8, { opacity: 0.7 });
      // Raised flat-topped coral-limestone plateau rising sheer out of turquoise reef surf!
      b.box(0, 0.6, -0.4, 8.6, 3.2, 7.2, 0xd6cfc2);
      b.box(0, 3.8, -0.4, 9.2, 1.1, 7.8, 0x15803d); // dense untouched endemic jungle canopy!
      // Powdery white North Beach crescent & rare endemic crimson-and-green Henderson Lorikeet!
      b.box(0, 0.65, 3.8, 6.4, 0.4, 1.8, 0xffffff);
      b.box(0, 4.9, 0.4, 0.9, 0.9, 0.75, 0x22c55e);
      b.box(0, 5.2, 0.82, 0.55, 0.45, 0.2, 0xef4444); // rare Henderson Lorikeet!
      return true;
    }

    case 'pnstpaulspool': {
      // St. Paul's Pool — breathtaking natural volcanic rock tidal swimming lagoon on Pitcairn's wild southeastern coast!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1); // Thundering South Pacific whitecaps
      // Towering cathedral-like volcanic basalt boulders ringing a crystal emerald tidal basin!
      b.box(0, 0.6, -3.6, 11.4, 3.4, 3.0, 0x44403c);
      b.box(0, 0.6, 3.6, 10.2, 2.2, 2.4, 0x57534e);
      b.box(-4.4, 0.6, 0, 3.0, 3.2, 6.2, 0x44403c);
      b.box(4.4, 0.6, 0, 3.0, 3.0, 6.2, 0x44403c);
      // Glowing crystal emerald-turquoise tidal swimming bowl inside!
      b.box(0, 0.6, 0, 6.0, 1.0, 4.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      b.box(0, 2.8, 4.6, 7.2, 1.1, 1.2, 0xf8fafc, { opacity: 0.84 }); // crashing spray over outer rock!
      return true;
    }

    case 'pnchristianscave': {
      // High cliffside rock-shelter lookout of Christian's Cave where mutineer Fletcher Christian scanned the endless Pacific!
      b.box(0, 0, 3.4, 13.0, 0.55, 4.8, 0x0284c7); // Infinite South Pacific horizon
      // Towering volcanic emerald-and-basalt cliff ridge high above Adamstown!
      b.box(0, 0.55, -2.0, 12.2, 6.6, 6.4, 0x57534e);
      b.box(0, 7.15, -2.0, 12.2, 0.85, 6.4, 0x15803d);
      // Dramatic recessed rocky cave opening overlooking the vast blue sea!
      b.box(0, 3.4, 0.6, 4.8, 3.0, 2.2, 0x1c1917);
      // Brass spyglass silhouette & red volcanic earth cliff trail
      b.box(0, 3.6, 1.5, 0.55, 0.55, 1.4, 0xfacc15);
      return true;
    }

    case 'pndownrope': {
      // Pitcairn's only sandy beach (Down Rope) reached down a steep cliff beside ancient Polynesian rock petroglyphs!
      b.box(0, 0, 3.0, 13.0, 0.55, 5.6, 0x06b6d4); // Sparkling turquoise cove
      b.box(0, 0.55, 0.6, 11.4, 0.4, 2.4, 0xfde68a); // Secluded golden Down Rope beach!
      // Towering sheer ochre-and-basalt cliff wall with ancient carved Polynesian petroglyphs & climbing rope!
      b.box(0, 0.55, -2.8, 12.2, 6.4, 4.8, 0x78716c);
      b.box(0, 6.95, -2.8, 12.2, 0.75, 4.8, 0x15803d);
      // Carved prehistoric Polynesian bird & canoe rock glyphs glowing softly on the cliff!
      b.box(-2.4, 2.4, -0.35, 1.8, 1.6, 0.14, 0xfde68a);
      b.box(2.4, 2.2, -0.35, 1.8, 1.4, 0.14, 0xfde68a);
      // Famous thick climbing rope hanging down the steep volcanic face!
      b.box(0, 1.2, -0.3, 0.22, 5.8, 0.22, 0xd97706);
      return true;
    }

    case 'pnoenoatoll': {
      // Remote Oeno Island — blinding-white circular coral sandbar ring enclosing a glowing empty turquoise lagoon!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Deep sapphire ocean outside reef
      // Outer circular white barrier reef ring & radiant turquoise inner lagoon!
      b.box(0, 0.6, 0, 10.6, 0.35, 9.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.4 });
      // Tiny central uninhabited snow-white coral sand cay topped with green palms!
      b.box(0, 0.95, 0, 5.2, 0.55, 4.4, 0xffffff);
      b.box(0, 1.5, 0, 3.2, 0.7, 2.6, 0x16a34a);
      b.box(-0.8, 2.2, 0, 0.35, 2.6, 0.35, 0x78350f);
      b.box(-0.8, 4.8, 0, 2.0, 0.7, 2.0, 0x22c55e);
      return true;
    }

    // ==========================================
    // JERSEY (7)
    // ==========================================
    case 'jemontorgueil': {
      // Iconic 1204 Mont Orgueil Castle ("Gorey Castle") rising sheer in terraced golden granite above Gorey Harbor!
      b.box(0, 0, 3.6, 13.0, 0.55, 4.4, 0x0284c7); // Gorey fishing harbour
      // Steep rocky coastal promontory climbing straight up into medieval ramparts!
      b.box(0, 0.55, -2.0, 11.4, 2.6, 6.8, 0x57534e);
      // Multi-tiered golden-pink Jersey granite medieval curtain walls, drum towers & soaring Tudor keep!
      b.box(0, 3.15, -2.0, 9.2, 2.8, 5.4, 0xd6cfc2);
      b.box(-3.6, 3.15, 0.2, 2.2, 4.8, 2.2, 0xc2b59b);
      b.box(3.6, 3.15, 0.2, 2.2, 4.4, 2.2, 0xc2b59b);
      b.box(0, 5.95, -2.4, 4.6, 3.6, 3.6, 0xe7dcc8); // towering medieval upper keep!
      // Pastel Gorey harbour cottages tucked neatly below the castle wall!
      b.box(-3.4, 0.55, 2.4, 2.4, 1.4, 1.6, 0xfef3c7);
      b.box(3.4, 0.55, 2.4, 2.4, 1.4, 1.6, 0xfbcfe8);
      return true;
    }

    case 'jelacorbiere': {
      // Iconic 1874 La Corbière Lighthouse — world's first concrete lighthouse linked by a dramatic low-tide sea causeway!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1); // Swirling English Channel tides
      // Rugged granite tidal islet crowned by gleaming snow-white 19 m La Corbière Lighthouse!
      b.box(0, 0.6, -2.0, 6.2, 2.6, 5.4, 0x57534e);
      b.box(0, 3.2, -2.0, 2.2, 5.4, 2.2, 0xf8fafc); // iconic white concrete tower!
      b.box(0, 8.6, -2.0, 2.5, 0.4, 2.5, 0x1e293b);
      b.box(0, 9.0, -2.0, 1.6, 1.2, 1.6, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      b.box(0, 10.2, -2.0, 1.8, 0.75, 1.8, 0xb91c1c);
      // Famous sweeping concrete low-tide pedestrian causeway emerging from the turquoise surf!
      b.box(0, 0.85, 3.0, 1.6, 0.4, 5.6, 0xd6d3d1);
      return true;
    }

    case 'jeelizabethcastle': {
      // 1590s Elizabeth Castle guarding St. Aubin's Bay on its own tidal granite island — reachable on foot or amphibious ferry!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // St. Aubin's Bay tide
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x38bdf8, { opacity: 0.7 });
      // Granite tidal island & sweeping star-fortress outer walls of Elizabeth Castle!
      b.box(0, 0.6, -1.2, 9.2, 1.4, 7.2, 0x64748b);
      b.box(0, 2.0, -1.2, 7.8, 2.4, 5.8, 0xd6cfc2);
      b.box(0, 4.4, -2.0, 4.4, 2.4, 3.2, 0xe7dcc8); // Governor's House & Upper Ward!
      b.box(0, 6.8, -2.0, 4.8, 0.9, 3.6, 0x475569);
      // Iconic yellow-and-blue amphibious "Castle Ferry" duck splashing across the bay!
      b.box(0, 0.8, 4.0, 2.8, 1.0, 1.4, 0xfacc15);
      return true;
    }

    case 'jelahouguebie': {
      // La Hougue Bie — 6,000-year-old Neolithic passage grave (older than the Pyramids!) crowned by two medieval chapels!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a); // Serene Jersey woodland park
      // Monumental 12 m high grass-covered Neolithic earthen tumulus mound!
      b.box(0, 0.6, 0, 10.6, 2.2, 9.2, 0x15803d);
      b.box(0, 2.8, 0, 8.4, 2.0, 7.2, 0x16a34a);
      b.box(0, 4.8, 0, 6.0, 1.4, 5.2, 0x22c55e);
      // Dark stone megalithic entrance tunnel leading straight into the 4000 BCE equinox chamber!
      b.box(0, 0.8, 4.5, 2.2, 1.8, 0.8, 0x57534e);
      b.box(0, 0.8, 4.7, 1.1, 1.3, 0.5, 0x0f172a);
      // Charming 12th-century medieval stone Notre Dame de la Clarté chapel crowning the ancient mound!
      b.box(0, 6.2, -0.4, 4.4, 2.4, 2.8, 0xd6cfc2);
      b.box(0, 8.6, -0.4, 4.8, 1.1, 3.2, 0x475569);
      return true;
    }

    case 'jestbrelades': {
      // Golden sunlit crescent of St. Brelade's Bay framed by palm-lined promenade & 11th-century Fisherman's Chapel!
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x06b6d4); // Sparkling southern Jersey bay
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xfde68a); // Soft golden St. Brelade's sand
      // Green southern cliff headlands & quaint granite St. Brelade's Parish Church right by the beach!
      b.box(-4.6, 0.65, -3.2, 3.8, 2.6, 4.2, 0x15803d);
      b.box(3.4, 0.65, -3.0, 4.2, 2.6, 3.0, 0xd6cfc2); // medieval granite beachside church!
      b.box(3.4, 3.25, -3.0, 4.6, 1.2, 3.4, 0x475569);
      // Colorful beach deckchairs & seaside palm trees
      b.box(-1.6, 0.65, -2.6, 0.35, 2.8, 0.35, 0x78350f);
      b.box(-1.6, 3.45, -2.6, 2.0, 0.7, 2.0, 0x22c55e);
      return true;
    }

    case 'jeplemontcaves': {
      // Wild northern bay of Plemont — towering granite cliff caves, golden tide sand & foaming waterfall tumbling onto beach!
      b.box(0, 0, 3.0, 13.0, 0.55, 5.6, 0x0369a1); // Atlantic surf
      b.box(0, 0.55, 0.6, 12.0, 0.35, 2.6, 0xfde68a); // Low-tide golden cove beach
      // Dramatic dark granite north-coast cliffs pierced by deep sea-cave arches & cliff waterfall!
      b.box(0, 0.55, -2.8, 12.4, 5.8, 5.0, 0x57534e);
      b.box(0, 6.35, -2.8, 12.4, 0.8, 5.0, 0x15803d);
      b.box(-3.0, 0.8, -0.25, 2.6, 3.0, 1.0, 0x0f172a); // vaulted sea cave arch!
      b.box(2.8, 0.8, -0.25, 2.4, 2.8, 1.0, 0x0f172a);
      // Silver stream waterfall dropping right down the cliff onto the golden sand!
      b.box(0, 0.7, -0.2, 1.0, 5.8, 0.5, 0xe0f2fe, { opacity: 0.85 });
      return true;
    }

    case 'jesthelier': {
      // St. Helier Maritime Harbor — sleek yacht marina, Victorian Liberation Square & iconic granite harbour piers!
      b.box(0, 0, 2.8, 13.0, 0.55, 6.0, 0x0284c7); // St. Helier yacht basin
      b.box(0, 0, -2.4, 13.0, 0.65, 6.4, 0x94a3b8); // Historic granite harborfront
      // Classic pastel-and-granite Channel Islands maritime warehouses & Liberation Monument!
      b.box(-3.4, 0.65, -2.8, 4.8, 3.4, 3.8, 0xe7dcc8);
      b.box(-3.4, 4.05, -2.8, 5.2, 1.1, 4.2, 0x475569);
      b.box(2.6, 0.65, -2.8, 4.8, 3.6, 3.8, 0xf8fafc);
      b.box(2.6, 4.25, -2.8, 5.2, 1.1, 4.2, 0x0284c7);
      // Twin sleek sailing yachts moored cleanly inside the harbour!
      b.box(-2.4, 0.75, 2.8, 3.0, 0.55, 1.2, 0xf8fafc);
      b.box(2.4, 0.75, 3.4, 3.0, 0.55, 1.2, 0xf8fafc);
      return true;
    }

    // ==========================================
    // GUERNSEY (7)
    // ==========================================
    case 'ggcastlecornet': {
      // 800-year-old Castle Cornet — mighty granite island fortress guarding St. Peter Port harbor since 1206!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // St. Peter Port harbor waters
      // Historic stone harbor breakwater linking straight to the towering fortified granite rock!
      b.box(0, 0.6, 4.0, 2.2, 0.8, 4.4, 0x94a3b8);
      b.box(0, 0.6, -1.0, 9.6, 2.0, 7.4, 0x57534e); // fortified granite islet
      // Multi-bastion 13th-to-18th-century granite ramparts, red-roofed citadel & noon-day cannon!
      b.box(0, 2.6, -1.0, 8.2, 2.8, 5.8, 0xa8a29e);
      b.box(0, 5.4, -1.6, 4.6, 2.6, 3.6, 0xd6cfc2);
      b.box(0, 8.0, -1.6, 5.0, 1.1, 4.0, 0xb91c1c); // signature terracotta citadel roof!
      b.box(0, 9.1, -1.6, 0.2, 1.8, 0.2, 0xf8fafc); // castle flagpole
      return true;
    }

    case 'gghauteville': {
      // Hauteville House — Victor Hugo's dramatic hillside white Georgian mansion crowned by his glass rooftop Lookout Study!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a); // Lush terraced St. Peter Port garden
      // Tall 4-story crisp white Georgian townhouse where Les Misérables was written!
      b.box(0, 0.6, -0.6, 7.6, 6.2, 5.8, 0xf8fafc);
      for (const wx of [-2.4, 0, 2.4]) {
        b.box(wx, 2.0, 2.35, 1.0, 1.4, 0.14, 0x1e293b);
        b.box(wx, 4.4, 2.35, 1.0, 1.4, 0.14, 0x1e293b);
      }
      b.box(0, 6.8, -0.6, 8.0, 1.2, 6.2, 0x475569);
      // Iconic sunlit glass-walled rooftop "Lookout" conservatory where Hugo wrote standing up facing France!
      b.box(0, 8.0, 0.4, 4.2, 2.0, 2.6, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.55, opacity: 0.82 });
      b.box(0, 10.0, 0.4, 4.4, 0.4, 2.8, 0x334155);
      return true;
    }

    case 'gglittlechapel': {
      // The Little Chapel — world's smallest functioning church covered head-to-toe in shimmering seashells & broken china mosaic!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Enchanting Les Vauxbelets valley garden
      // Charming miniature fairytale chapel encrusted in colorful blue-white-gold china, pebbles & mother-of-pearl shells!
      b.box(0, 0.6, -0.6, 5.6, 4.2, 6.4, 0xf5f0e6);
      // Colorful twinkling broken-porcelain mosaic patches across every wall!
      const tiles: [number, number, number, number][] = [
        [-1.8, 2.2, 2.65, 0x2563eb], [1.8, 2.2, 2.65, 0x06b6d4],
        [-1.4, 3.6, 2.65, 0xfacc15], [1.4, 3.6, 2.65, 0xf472b6],
        [0, 4.2, 2.65, 0x38bdf8],
      ];
      for (const [tx, ty, tz, tc] of tiles) {
        b.box(tx, ty, tz, 0.8, 0.8, 0.14, tc, { emissive: tc, emissiveIntensity: 0.25 });
      }
      b.box(0, 1.0, 2.65, 1.3, 2.2, 0.2, 0x451a03); // arched miniature doorway
      // Pointed fairytale mosaic spire & bell gable!
      b.box(0, 4.8, -0.6, 5.8, 1.6, 6.6, 0xe7dcc8);
      b.box(0, 6.4, 1.4, 2.0, 3.2, 2.0, 0x38bdf8);
      b.box(0, 9.6, 1.4, 0.25, 1.1, 0.25, 0xfacc15);
      return true;
    }

    case 'gglacoupee': {
      // Sark's jaw-dropping car-free La Coupée — 90 m razor-thin concrete cliff causeway high above two crashing turquoise bays!
      b.box(-3.6, 0, 0, 5.8, 0.55, 11.8, 0x0284c7); // La Grande Grève Bay (left)
      b.box(3.6, 0, 0, 5.8, 0.55, 11.8, 0x06b6d4); // Baleine Bay (right)
      // Twin massive green-topped granite islands (Big Sark & Little Sark) connected by a knife-edge sky ridge!
      b.box(0, 0.55, -4.4, 10.6, 6.2, 3.0, 0x57534e);
      b.box(0, 6.75, -4.4, 10.6, 0.75, 3.0, 0x15803d);
      b.box(0, 0.55, 4.4, 10.6, 6.0, 3.0, 0x57534e);
      b.box(0, 6.55, 4.4, 10.6, 0.75, 3.0, 0x16a34a);
      // Iconic dizzying narrow sheer wall & white-railed road bridging the 90 m ocean drop!
      b.box(0, 0.55, 0, 2.2, 6.0, 6.4, 0x78716c);
      b.box(0, 6.55, 0, 2.4, 0.35, 6.6, 0xe2e8f0); // narrow car-free lane!
      b.box(-1.1, 6.9, 0, 0.16, 0.65, 6.6, 0xf8fafc); // iconic railings!
      b.box(1.1, 6.9, 0, 0.16, 0.65, 6.6, 0xf8fafc);
      return true;
    }

    case 'gghermbeach': {
      // Car-free Herm Island's dazzling Shell Beach — millions of tiny pearlescent seashells washed ashore by the Gulf Stream!
      b.box(0, 0, 2.4, 13.0, 0.55, 6.6, 0x06b6d4); // Crystal turquoise Channel lagoon
      b.box(0, 0.55, 2.4, 11.8, 0.16, 5.4, 0x67e8f9, { opacity: 0.74 });
      // Shimmering white-and-blush crushed-seashell shore & rolling green gorse dunes!
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xf8fafc);
      b.box(0, 0.65, -4.2, 12.0, 2.0, 2.8, 0x16a34a);
      // Sparkling decorative pearlescent scallop shells & colorful summer beach kiosk!
      for (const sx of [-3.6, -1.0, 1.8, 4.2]) {
        b.box(sx, 0.7, -0.6, 0.7, 0.24, 0.65, 0xfbcfe8);
      }
      b.box(0, 0.65, -3.0, 2.8, 1.6, 2.0, 0x38bdf8);
      b.box(0, 2.25, -3.0, 3.1, 0.65, 2.3, 0xf8fafc);
      return true;
    }

    case 'ggpetitbot': {
      // Picture-postcard southern cliff cove of Petit Bot Bay — dramatic green valleys & 1779 round stone Loophole Tower!
      b.box(0, 0, 2.8, 13.0, 0.55, 5.8, 0x0284c7); // Crystal southern bay
      b.box(0, 0.55, 0.2, 10.6, 0.4, 2.0, 0xfde68a); // Cozy golden horseshoe beach
      // Towering steep emerald wooded cliff headlands hugging both flanks of the narrow cove!
      b.box(-4.4, 0.55, -2.4, 4.2, 5.4, 6.4, 0x15803d);
      b.box(4.4, 0.55, -2.4, 4.2, 5.4, 6.4, 0x166534);
      // Historic 1779 round granite Loophole Coastal Watchtower guarding the golden cove!
      b.box(0, 0.65, -2.2, 2.6, 4.2, 2.6, 0xa8a29e);
      b.box(0, 4.85, -2.2, 2.9, 0.65, 2.9, 0x78716c);
      return true;
    }

    case 'ggfortgrey': {
      // Iconic 1804 Fort Grey ("Cup and Saucer") — stark white round Martello tower inside a circular stone saucer at Rocquaine Bay!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Rocquaine Bay tidal reef
      // Causeway linking shore to the unmistakable "Cup and Saucer" tidal rock fort!
      b.box(0, 0.6, 3.8, 1.8, 0.65, 4.4, 0x94a3b8);
      // Circular stone outer bastion wall ("The Saucer")!
      b.box(0, 0.6, -1.0, 8.4, 2.2, 7.6, 0xd6cfc2);
      b.box(0, 2.8, -1.0, 7.2, 0.35, 6.4, 0xa8a29e);
      // Gleaming crisp-white cylindrical 1804 Martello Keep ("The Cup") rising cleanly from the center!
      b.box(0, 3.15, -1.0, 4.0, 4.6, 4.0, 0xf8fafc);
      b.box(0, 7.75, -1.0, 4.3, 0.55, 4.3, 0x64748b);
      b.box(0, 8.3, -1.0, 0.22, 1.6, 0.22, 0xe2e8f0);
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
