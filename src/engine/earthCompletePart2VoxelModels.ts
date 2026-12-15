import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Earth Complete Part 2 (77 models):
// Lesotho, Trinidad & Tobago, Dominica, Afghanistan, Bermuda, Turks & Caicos,
// Cayman Islands, Antigua & Barbuda, Grenada, St. Kitts & Nevis, St. Vincent & the Grenadines
export function buildEarthCompletePart2VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // LESOTHO (7)
    // ==========================================
    case 'lsmaletsunyane': {
      // Dramatic 192 m single-drop Maletsunyane Falls plunging straight down a dark basalt amphitheater gorge!
      b.box(0, 0, 3.6, 13.0, 0.6, 4.4, 0x0369a1); // Misty plunge pool
      b.box(0, 0.6, -2.0, 12.2, 7.6, 6.4, 0x44403c); // Sheer Triassic basalt gorge wall
      b.box(0, 8.2, -2.0, 12.2, 0.75, 6.4, 0x65a30d); // Highland Maluti grass rim
      // Tall razor-straight 192 m white single-drop waterfall plunging into smoking mist!
      b.box(0, 8.5, -1.8, 1.4, 0.5, 6.0, 0x38bdf8);
      b.box(0, 0.7, 1.35, 1.5, 8.0, 0.85, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(0, 0.65, 2.3, 4.8, 1.2, 2.4, 0xf8fafc, { opacity: 0.86 }); // billowing "Place of Smoke" mist!
      // Tiny Basotho rondavel stone hut perched on the clifftop!
      b.box(-3.8, 8.95, -1.6, 2.0, 1.2, 2.0, 0xa8a29e);
      b.box(-3.8, 10.15, -1.6, 2.4, 1.0, 2.4, 0xa16207);
      return true;
    }

    case 'lssanipass': {
      // Dramatic 2,876 m Sani Pass alpine hairpin switchbacks climbing Drakensberg escarpment to Africa's highest pub!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x4d7c0f);
      // Towering stepped Drakensberg basalt cliff tiers
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.6 + i * 1.4, -3.6 + i * 0.25, 11.8, 1.45, 7.6 - i * 0.9, i % 2 === 0 ? 0x57534e : 0x78716c);
      }
      // Zigzagging grey gravel 4x4 switchback hairpins climbing the sheer face!
      b.box(-2.4, 1.6, 2.2, 5.4, 0.35, 1.1, 0xd6cfc2);
      b.box(2.0, 3.2, 1.2, 5.4, 0.35, 1.1, 0xd6cfc2);
      b.box(-1.8, 4.8, 0.2, 5.4, 0.35, 1.1, 0xd6cfc2);
      b.box(1.4, 6.4, -0.8, 5.4, 0.35, 1.1, 0xd6cfc2);
      // Famous whitewashed Sani Mountain Lodge ("Highest Pub in Africa") crowning the 2,876 m pass!
      b.box(-2.2, 7.8, -2.6, 4.2, 1.8, 2.6, 0xf8fafc);
      b.box(-2.2, 9.6, -2.6, 4.6, 0.85, 3.0, 0xb91c1c);
      return true;
    }

    case 'lskatsedam': {
      // 185 m double-curvature concrete arch Katse Dam holding back a cobalt Maluti alpine reservoir!
      b.box(0, 0, -2.8, 13.0, 6.2, 6.0, 0x0284c7); // Deep sapphire highland reservoir behind dam
      b.box(0, 0, 3.6, 13.0, 0.6, 4.4, 0x0ea5e9); // Tailrace valley stream below
      // Flanking steep emerald-and-basalt Maluti canyon shoulders
      b.box(-4.8, 0.6, 1.4, 3.4, 6.6, 6.4, 0x57534e);
      b.box(4.8, 0.6, 1.4, 3.4, 6.6, 6.4, 0x57534e);
      // Iconic sweeping curved white-concrete arch dam wall with spillways!
      b.box(0, 0.6, 0.4, 7.2, 6.4, 1.4, 0xe2e8f0);
      b.box(-2.6, 0.6, 0.8, 2.2, 6.4, 1.2, 0xcbd5e1);
      b.box(2.6, 0.6, 0.8, 2.2, 6.4, 1.2, 0xcbd5e1);
      // White foaming spillway jets pouring from upper sluice gates
      b.box(-1.2, 0.7, 1.35, 1.0, 4.8, 0.55, 0xe0f2fe, { opacity: 0.84 });
      b.box(1.2, 0.7, 1.35, 1.0, 4.8, 0.55, 0xe0f2fe, { opacity: 0.84 });
      return true;
    }

    case 'lssehlabathebe': {
      // UNESCO Sehlabathebe National Park — golden sculpted sandstone rock arches, crystal rock pools & rare alpine flowers!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x65a30d); // 2,400 m alpine highland plateau
      b.box(0, 0.6, 2.8, 7.6, 0.25, 3.8, 0x0ea5e9); // Crystal sandstone rock pool reflecting the sky!
      // Monumental weathered golden-ochre sandstone natural arch!
      b.box(-3.4, 0.6, -1.2, 2.4, 5.2, 3.0, 0xd97706);
      b.box(3.4, 0.6, -1.2, 2.4, 5.2, 3.0, 0xd97706);
      b.box(0, 5.2, -1.2, 9.6, 1.8, 3.0, 0xf59e0b);
      b.box(0, 7.0, -1.2, 6.4, 1.0, 2.4, 0xb45309);
      // Rare pink-white Maluti water-lily blooms & grazing highland pony
      b.box(-1.6, 0.88, 2.8, 0.6, 0.22, 0.6, 0xf472b6);
      b.box(1.8, 0.88, 3.2, 0.6, 0.22, 0.6, 0xf8fafc);
      return true;
    }

    case 'lsafriski': {
      // Afriski Mountain Resort at 3,050 m — gleaming white snow ski slope & timber A-frame chalet in Southern Africa!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x78716c); // Maluti highlands
      // Steep crisp white snow-blanketed ski run descending the mountain!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.6 + i * 1.15, -3.4 + i * 0.15, 11.4 - i * 0.7, 1.2, 7.6 - i * 0.9, i % 2 === 0 ? 0xf8fafc : 0xe0f2fe);
      }
      // Red ski-lift pylons & cable ascending the snowy Maluti slope!
      for (const [lx, ly, lz] of [[-2.6, 1.8, 2.4], [-2.6, 4.2, 0.2], [-2.6, 6.6, -2.0]]) {
        b.box(lx, ly, lz, 0.35, 2.4, 0.35, 0xdc2626);
        b.box(lx, ly + 2.2, lz, 1.2, 0.22, 0.22, 0x334155);
      }
      // Cozy wooden alpine ski chalet at the snow base!
      b.box(3.2, 0.6, 3.2, 3.6, 2.0, 2.8, 0x92400e);
      b.box(3.2, 2.6, 3.2, 4.0, 1.1, 3.2, 0xf8fafc); // snow-capped chalet roof!
      return true;
    }

    case 'lsthababosiu': {
      // Iconic flat-topped sandstone mesa fortress of Thaba Bosiu ("Mountain at Night") — birthplace of the Basotho nation!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x65a30d); // Phutiatsana Valley
      // Steep conical talus foothills rising to vertical golden sandstone fortress cliffs!
      b.box(0, 0.6, 0, 10.6, 2.2, 8.8, 0x4d7c0f);
      b.box(0, 2.8, 0, 8.8, 2.8, 6.8, 0xb45309); // impregnable sheer cliff belt!
      b.box(0, 5.6, 0, 8.6, 0.6, 6.6, 0x16a34a); // wide flat hilltop citadel plateau
      // King Moshoeshoe I's royal stone kraals & traditional conical Mokorotlo hat monument!
      b.box(-2.0, 6.2, -0.8, 2.4, 1.2, 2.4, 0xd6cfc2);
      b.box(-2.0, 7.4, -0.8, 2.6, 1.1, 2.6, 0xa16207);
      b.box(2.2, 6.2, 0.6, 2.2, 1.4, 2.2, 0xf59e0b); // conical Basotho Mokorotlo pavilion!
      b.box(2.2, 7.6, 0.6, 1.0, 1.1, 1.0, 0xd97706);
      return true;
    }

    case 'lskomecaves': {
      // 19th-century Kome Cave Village — sculpted mud-and-cow-dung dome dwellings tucked beneath a huge sandstone overhang!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x65a30d);
      // Massive sweeping sandstone cliff cave overhang sheltering the secret valley dwellings!
      b.box(0, 0.6, -2.6, 12.0, 6.4, 5.2, 0xb45309);
      b.box(0, 5.0, 0.4, 11.6, 2.2, 4.2, 0xd97706); // jutting protective rock brow!
      b.box(0, 7.2, -1.0, 11.8, 0.7, 7.4, 0x4d7c0f);
      // Three rounded warm-ochre mud-plaster cave igloo dwellings tucked safely inside the shadow!
      for (const hx of [-3.4, 0, 3.4]) {
        b.box(hx, 0.6, 0.6, 2.6, 2.2, 2.6, 0xc26d3a);
        b.box(hx, 2.8, 0.6, 2.0, 1.1, 2.0, 0xa16207);
        b.box(hx, 0.8, 1.95, 0.85, 1.3, 0.2, 0x292524); // low arched doorway!
      }
      return true;
    }

    // ==========================================
    // TRINIDAD AND TOBAGO (7)
    // ==========================================
    case 'ttlabreapitch': {
      // World's largest natural asphalt deposit — surreal dark rippled bitumen lake with glowing rainwater pools!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Lush tropical perimeter
      // Vast undulating jet-black & slate-grey natural liquid-solid asphalt lake!
      b.box(0, 0.6, 0, 10.6, 0.55, 9.2, 0x1e293b);
      b.box(-2.4, 1.15, -1.4, 4.2, 0.25, 3.4, 0x334155); // elephant-skin asphalt folds!
      b.box(2.6, 1.15, 1.2, 4.4, 0.25, 3.6, 0x0f172a);
      // Translucent turquoise-blue sulfur rainwater pools gleaming inside the black asphalt fissures!
      b.box(-0.6, 1.18, 1.8, 3.0, 0.14, 1.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(2.2, 1.18, -2.2, 2.4, 0.14, 1.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      // Swirling yellow sulfur-gas bubbles & green marsh reeds along the rim!
      b.box(-4.8, 0.6, -3.4, 0.5, 3.4, 0.5, 0x78350f);
      b.box(-4.8, 4.0, -3.4, 2.6, 0.9, 2.6, 0x16a34a);
      return true;
    }

    case 'ttmaracasbay': {
      // Sweeping horseshoe golden Maracas Bay framed by misty emerald Northern Range rainforest peaks & coconut palms!
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x0284c7); // Sparkling Caribbean surf
      b.box(0, 0.55, 0.4, 12.2, 0.3, 1.4, 0xe0f2fe, { opacity: 0.82 }); // white surf foam
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xfde68a); // Golden Maracas Bay sand
      // Steep mist-draped Northern Range rainforest cliffs hugging both sides of the cove!
      b.box(-4.4, 0.65, -3.2, 4.2, 4.6, 4.6, 0x15803d);
      b.box(4.4, 0.65, -3.2, 4.2, 4.2, 4.6, 0x166534);
      // Iconic colorful "Bake & Shark" beach hut & leaning coconut palms!
      b.box(0, 0.65, -3.2, 3.4, 1.8, 2.4, 0xfacc15);
      b.box(0, 2.45, -3.2, 3.8, 0.7, 2.8, 0xdc2626);
      for (const px of [-2.4, 2.6]) {
        b.box(px, 0.65, -1.6, 0.42, 3.6, 0.42, 0x92400e);
        b.box(px, 4.25, -1.6, 2.4, 0.8, 2.4, 0x22c55e);
      }
      return true;
    }

    case 'ttfortkinggeorge': {
      // 1779 hilltop British stone fortress overlooking Scarborough Bay with red-brick lighthouse & iron cannons!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x06b6d4); // Scarborough Bay
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0x15803d); // Breezy hilltop bluff
      b.box(0, 0.65, -1.8, 10.6, 1.6, 6.2, 0x16a34a);
      // Warm coral-stone bastion ramparts & white-and-brick colonial officers' barrack
      b.box(0, 2.25, -1.8, 9.0, 1.8, 4.8, 0xd6cfc2);
      b.box(-2.0, 4.05, -2.4, 4.2, 2.2, 2.6, 0xf8fafc);
      b.box(-2.0, 6.25, -2.4, 4.6, 0.8, 3.0, 0xb91c1c);
      // Iconic 1842 whitewashed Fort King George Lighthouse tower on right!
      b.box(3.2, 4.05, -2.0, 1.8, 4.2, 1.8, 0xf8fafc);
      b.box(3.2, 8.25, -2.0, 1.4, 1.1, 1.4, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.85 });
      // Row of black 18th-century iron cannons aiming over Tobago's turquoise bay!
      for (const cx of [-3.2, 0, 2.8]) {
        b.box(cx, 4.05, 0.6, 0.45, 0.45, 1.4, 0x1e293b);
      }
      return true;
    }

    case 'ttpigeonpoint': {
      // Tobago's world-famous iconic Thatched Wooden Jetty stretching into turquoise Nylon Pool sandbar!
      b.box(0, 0, 1.8, 13.0, 0.55, 8.0, 0x06b6d4); // Crystal turquoise lagoon
      b.box(0, 0.55, 2.6, 9.6, 0.16, 4.4, 0x67e8f9, { opacity: 0.78 }); // Shallow waist-deep Nylon Pool!
      b.box(0, 0, -3.6, 13.0, 0.65, 4.4, 0xfef3c7); // Ivory white sand point
      // Iconic long wooden pier extending straight out to its trademark thatched-roof gazebo!
      b.box(0, 1.1, 0.4, 1.6, 0.32, 6.6, 0x92400e);
      for (const pz of [-1.4, 0.4, 2.2, 3.6]) {
        b.box(-0.7, 0.55, pz, 0.24, 0.65, 0.24, 0x78350f);
        b.box(0.7, 0.55, pz, 0.24, 0.65, 0.24, 0x78350f);
      }
      b.box(0, 1.4, 3.4, 3.0, 1.8, 2.8, 0x78350f, { opacity: 0.2 }); // open frame
      b.box(0, 3.2, 3.4, 3.4, 1.1, 3.2, 0xd97706); // iconic thatched roof pavilion!
      // Leaning palms framing the beach behind
      for (const px of [-4.0, 4.0]) {
        b.box(px, 0.65, -3.6, 0.42, 3.6, 0.42, 0x78350f);
        b.box(px, 4.25, -3.6, 2.4, 0.8, 2.4, 0x22c55e);
      }
      return true;
    }

    case 'ttasawright': {
      // World-renowned Asa Wright Nature Centre — colonial rainforest veranda surrounded by jewel-toned Hummingbirds & Toucans!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x14532d); // Lush Arima Valley cloud forest
      // Historic cream-and-green colonial plantation verandah overlooking the emerald gorge!
      b.box(-2.2, 0.6, -2.0, 6.8, 3.4, 4.6, 0xfef3c7);
      b.box(-2.2, 4.0, -2.0, 7.4, 1.0, 5.2, 0x15803d); // heritage green roof
      // Towering blossoming red heliconia & immortelle canopy tree
      b.box(3.8, 0.6, -1.2, 0.85, 5.2, 0.85, 0x78350f);
      b.box(3.8, 5.8, -1.2, 4.0, 1.8, 4.0, 0xf97316); // blazing orange Immortelle blooms!
      // Giant iridescent emerald-and-ruby voxel Hummingbird hovering right beside the veranda feeder!
      b.box(1.4, 4.2, 2.2, 1.8, 1.0, 0.9, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.45 });
      b.box(2.7, 4.4, 2.2, 1.4, 0.2, 0.2, 0x1e293b); // needle hummingbird beak!
      b.box(1.2, 5.0, 2.2, 0.7, 0.9, 2.4, 0x38bdf8, { opacity: 0.82 }); // fluttering iridescent wings!
      return true;
    }

    case 'ttcaroniibis': {
      // Magical Caroni Swamp mangrove lagoon glowing crimson at dusk as thousands of Scarlet Ibis roost!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1); // Tranquil sunset estuary lagoon
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0xfb923c, { opacity: 0.35 }); // golden dusk reflection!
      // Lush central emerald red-mangrove roosting island!
      b.box(0, 0.6, -1.2, 7.6, 1.0, 5.8, 0x14532d);
      b.box(0, 1.6, -1.2, 6.4, 2.6, 4.8, 0x15803d);
      // Dazzling flock of glowing neon-scarlet Trinidad National Bird Scarlet Ibis blanketing the green canopy!
      const ibisPos: [number, number, number][] = [
        [-2.2, 4.2, -1.8], [0, 4.4, -0.6], [2.4, 4.2, -1.6],
        [-1.0, 4.3, 0.6], [1.6, 4.3, 0.4], [-3.2, 6.4, 1.4], [2.8, 6.8, 1.6],
      ];
      for (const [ix, iy, iz] of ibisPos) {
        b.box(ix, iy, iz, 0.95, 0.8, 0.75, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.6 });
        b.box(ix + 0.6, iy + 0.2, iz, 0.5, 0.2, 0.2, 0x0f172a); // curved ibis bill
      }
      // Flat-bottomed birdwatching tour boat drifting quietly across the canal!
      b.box(0, 0.75, 3.8, 3.6, 0.5, 1.2, 0xf8fafc);
      return true;
    }

    case 'ttmagnificent7': {
      // Port of Spain's iconic 1904 Stollmeyer's Castle (Scottish Baronial turret gem of the Magnificent Seven)!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a); // Queen's Park Savannah lawn
      // Ornate yellow-and-red brick & limestone Scottish Baronial fairy-tale mansion ("Killarney")!
      b.box(0, 0.6, -0.8, 8.8, 4.0, 5.6, 0xfef3c7);
      b.box(0, 0.6, 2.05, 8.8, 3.8, 0.3, 0xdc2626); // bold red-brick decorative trim
      b.box(0, 4.6, -0.8, 9.2, 1.4, 6.0, 0xb91c1c); // pitched terracotta-red gables
      // Signature fairy-tale corner castle turret with conical spire & wrought-iron balconies!
      b.box(-3.8, 0.6, 1.6, 2.4, 6.4, 2.4, 0xfde68a);
      b.box(-3.8, 7.0, 1.6, 2.7, 2.2, 2.7, 0x991b1b); // conical turret roof!
      b.box(-3.8, 9.2, 1.6, 0.25, 1.2, 0.25, 0xfacc15);
      b.box(3.4, 4.6, 1.4, 2.0, 2.4, 2.0, 0xfef3c7);
      return true;
    }

    // ==========================================
    // DOMINICA (7)
    // ==========================================
    case 'dmboilinglake': {
      // World's second-largest hot spring — steaming 90°C flooded volcanic fumarole crater in Valley of Desolation!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x44403c); // Sulfur-stained Valley of Desolation
      // Steep steaming volcanic crater basin walls
      b.box(0, 0.6, -3.8, 11.6, 3.4, 3.2, 0x57534e);
      b.box(0, 0.6, 3.8, 11.6, 2.6, 3.2, 0x57534e);
      b.box(-4.4, 0.6, 0, 3.0, 3.2, 5.8, 0x78716c);
      b.box(4.4, 0.6, 0, 3.0, 3.2, 5.8, 0x78716c);
      // Bubbling greyish-turquoise boiling geothermal lake!
      b.box(0, 0.6, 0, 6.2, 1.1, 5.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 });
      // Billowing towering white geothermal steam clouds rising perpetually from the water!
      b.box(-1.0, 2.6, -0.4, 3.6, 2.4, 3.0, 0xf8fafc, { opacity: 0.78 });
      b.box(1.4, 4.8, 0.4, 4.4, 2.2, 3.4, 0xe2e8f0, { opacity: 0.72 });
      b.box(0, 7.0, 0, 3.8, 1.8, 3.0, 0xf8fafc, { opacity: 0.65 });
      return true;
    }

    case 'dmemeraldpool': {
      // UNESCO Emerald Pool — sun-dappled rainforest stone grotto glowing vibrant emerald beneath a 12 m waterfall!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x14532d);
      // Mossy volcanic rock grotto cliff wrapping behind the luminous pool
      b.box(0, 0.6, -2.6, 11.4, 5.6, 5.2, 0x44403c);
      b.box(0, 6.2, -2.6, 11.4, 1.0, 5.2, 0x15803d); // overhanging tropical fern roof!
      // Glowing emerald-jade jungle pool reflecting overhead canopy sunlight!
      b.box(0, 0.6, 2.2, 8.6, 0.65, 5.4, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.55 });
      // Sparkling white 12-meter cascade pouring cleanly into the emerald grotto!
      b.box(0, 0.75, 0.15, 1.6, 5.8, 0.7, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(0, 0.7, 0.9, 3.2, 0.45, 1.4, 0xf8fafc, { opacity: 0.85 });
      return true;
    }

    case 'dmtrafalgarfalls': {
      // Dominica's iconic side-by-side Twin Waterfalls — tall 38 m "Father" & broad 23 m "Mother" Falls!
      b.box(0, 0, 3.6, 13.0, 0.6, 4.4, 0x0284c7); // Boulder-strewn hot-spring plunge river
      // Steep emerald rainforest escarpment with two distinct tiers!
      b.box(-3.0, 0.6, -2.0, 6.2, 7.2, 6.2, 0x44403c); // taller left "Father" cliff
      b.box(-3.0, 7.8, -2.0, 6.2, 0.8, 6.2, 0x15803d);
      b.box(3.2, 0.6, -2.0, 6.0, 5.0, 6.2, 0x44403c); // broader right "Mother" cliff
      b.box(3.2, 5.6, -2.0, 6.0, 0.8, 6.2, 0x16a34a);
      // Twin plunging white cascades ("Father" narrow & tall; "Mother" wide & triple-streamed!)
      b.box(-2.8, 0.7, 1.25, 1.4, 7.3, 0.75, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(3.0, 0.7, 1.25, 3.0, 5.1, 0.75, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      // Warm orange mineral-rich hot spring pool tucked beside the boulders!
      b.box(-4.2, 0.7, 3.6, 2.4, 0.35, 2.0, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.4 });
      return true;
    }

    case 'dmchampagnereef': {
      // Surreal underwater geothermal reef where thousands of shimmering warm volcanic gas bubbles stream past corals!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Clear Caribbean reef waters
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x38bdf8, { opacity: 0.72 });
      // Dark volcanic seafloor boulders encrusted with vivid yellow & magenta sponges!
      b.box(-2.6, 0.6, -1.0, 4.2, 1.6, 4.0, 0x44403c);
      b.box(2.6, 0.6, 1.2, 4.4, 1.5, 3.8, 0x57534e);
      b.box(-2.6, 2.2, -1.0, 2.0, 1.1, 1.8, 0xfacc15); // neon yellow tube sponge
      b.box(2.6, 2.1, 1.2, 2.2, 1.0, 2.0, 0xf43f5e); // scarlet reef sponge
      // Rising curtains of sparkling warm white geothermal "champagne" bubbles!
      const bubbles: [number, number, number][] = [
        [-1.0, 2.4, 1.2], [-0.8, 4.0, 1.0], [-1.2, 5.6, 1.2],
        [1.2, 2.8, -0.8], [1.4, 4.6, -0.6], [1.0, 6.2, -0.8],
        [0, 3.4, 0.2], [0.2, 5.2, 0.0],
      ];
      for (const [bx, by, bz] of bubbles) {
        b.box(bx, by, bz, 0.55, 0.55, 0.55, 0xffffff, { emissive: 0xe0f2fe, emissiveIntensity: 0.75, opacity: 0.85 });
      }
      return true;
    }

    case 'dmtitougorge': {
      // Narrow emerald cathedral lava-canyon (Titou Gorge) where swimmers enter a secret sunlit cave waterfall!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0d9488); // Deep emerald swim channel
      // Towering sheer dark-mossy canyon walls squeezing dramatically inward!
      b.box(-3.8, 0.6, 0, 4.8, 7.6, 10.6, 0x334155);
      b.box(3.8, 0.6, 0, 4.8, 7.6, 10.6, 0x334155);
      b.box(-3.8, 8.2, 0, 4.8, 0.9, 10.6, 0x15803d); // jungle vines draping down!
      b.box(3.8, 8.2, 0, 4.8, 0.9, 10.6, 0x15803d);
      // Glowing hidden waterfall sparkling at the sunlit back end of the narrow chasm!
      b.box(0, 0.6, -4.4, 3.0, 6.4, 1.2, 0x44403c);
      b.box(0, 0.7, -3.65, 1.5, 6.2, 0.65, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.5 });
      return true;
    }

    case 'dmtroispitons': {
      // UNESCO Morne Trois Pitons — iconic triple-peaked emerald cloud-forest volcanic massif crowned in silver mist!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x14532d);
      // Three distinct jagged rainforest volcanic spires ("Three Peaks") side by side!
      for (let i = 0; i < 5; i++) {
        b.box(-3.6, 0.6 + i * 1.15, -0.6, 4.4 - i * 0.75, 1.2, 4.4 - i * 0.75, 0x15803d);
        b.box(0, 0.6 + i * 1.45, -1.4, 5.2 - i * 0.85, 1.5, 5.2 - i * 0.85, 0x166534);
        b.box(3.6, 0.6 + i * 1.25, -0.4, 4.6 - i * 0.78, 1.3, 4.6 - i * 0.78, 0x15803d);
      }
      // Floating glowing white cloud-forest halo drifting through the triple peaks!
      b.box(-2.2, 6.0, 0.4, 4.6, 0.85, 2.4, 0xf8fafc, { opacity: 0.78 });
      b.box(2.4, 6.8, -1.0, 4.4, 0.85, 2.4, 0xf8fafc, { opacity: 0.76 });
      return true;
    }

    case 'dmscottshead': {
      // Dramatic narrow green isthmus of Scotts Head separating calm turquoise Caribbean Sea from rough Atlantic surf!
      b.box(-3.4, 0, 0, 6.2, 0.55, 11.8, 0x06b6d4); // Calm glassy turquoise Caribbean Sea (left)
      b.box(3.4, 0, 0, 6.2, 0.55, 11.8, 0x0369a1); // Deep crashing Atlantic Ocean (right)
      // Narrow sandy stone tombolo curving straight out to the emerald headland peak!
      b.box(0, 0.55, -2.6, 2.4, 0.55, 5.8, 0xd6cfc2);
      // Iconic emerald-green cone headland of Cachacrou (Scotts Head) jutting dramatically into twin seas!
      b.box(0, 0.55, 2.4, 5.4, 2.6, 4.8, 0x15803d);
      b.box(0, 3.15, 2.4, 3.6, 1.8, 3.4, 0x16a34a);
      b.box(0, 4.95, 2.4, 1.8, 1.2, 1.8, 0x44403c); // historic fort lookout ruin!
      // Colorful fishing canoes pulled up on the calm Caribbean side
      b.box(-1.6, 0.72, -3.2, 0.75, 0.35, 1.8, 0xfacc15);
      return true;
    }

    // ==========================================
    // AFGHANISTAN (7)
    // ==========================================
    case 'afbandeamir': {
      // Band-e-Amir — six surreal electric-sapphire lakes dammed by natural creamy-white travertine waterfalls in Hindu Kush!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd97706); // Arid golden-pink Hindu Kush canyon
      // Towering flat-topped rosy-ochre sandstone mesas rising behind the lakes!
      b.box(0, 0.6, -4.2, 12.2, 4.6, 3.2, 0xc26d3a);
      b.box(0, 5.2, -4.4, 10.6, 1.6, 2.4, 0xe7dcc8);
      // Three stepped dazzling cobalt-and-sapphire lakes separated by gleaming white travertine mineral dams!
      b.box(0, 0.6, -1.2, 10.6, 2.2, 3.0, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.45 });
      b.box(0, 0.6, 0.5, 10.8, 2.3, 0.65, 0xf8fafc); // white travertine mineral dam #1!
      b.box(0, 0.6, 2.2, 10.6, 1.2, 2.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.4 });
      b.box(0, 0.6, 3.8, 10.8, 1.3, 0.65, 0xf8fafc); // white travertine mineral dam #2!
      // Tiny turquoise-domed shrine overlooking Band-e-Haibat
      b.box(-4.0, 2.8, -1.6, 1.8, 1.4, 1.8, 0xf5f0e6);
      b.box(-4.0, 4.2, -1.6, 1.4, 0.9, 1.4, 0x06b6d4);
      return true;
    }

    case 'afminaretjam': {
      // UNESCO 1190 Minaret of Jam — astonishing 65 m baked-brick Ghurid spire with turquoise Kufic glaze in mountain gorge!
      b.box(0, 0, 3.6, 13.0, 0.55, 4.2, 0x0ea5e9); // Hari Rud & Jam Rud confluence
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0xa8a29e); // Rocky Ghor gorge floor
      // Steep arid flanking mountain valley cliffs
      b.box(-5.0, 0.65, -2.4, 2.8, 4.8, 6.2, 0x78716c);
      b.box(5.0, 0.65, -2.4, 2.8, 5.2, 6.2, 0x78716c);
      // Iconic octagonal base & tapering 65 m terracotta-brick cylindrical minaret with gleaming turquoise inscription band!
      b.box(0, 0.65, -1.0, 3.2, 2.4, 3.2, 0xb45309);
      b.box(0, 3.05, -1.0, 2.5, 3.4, 2.5, 0xc26d3a);
      b.box(0, 6.45, -1.0, 2.65, 0.75, 2.65, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 }); // turquoise Kufic frieze!
      b.box(0, 7.2, -1.0, 2.0, 3.2, 2.0, 0xd97706);
      b.box(0, 10.4, -1.0, 1.4, 2.2, 1.4, 0xb45309); // crowning lantern pavilion!
      return true;
    }

    case 'afbamiyan': {
      // UNESCO Bamiyan Valley — soaring rosy-ochre cliff wall honeycombed with monastic caves & twin monumental niches!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x65a30d); // Lush green Bamiyan poplar valley
      // Colossal sheer golden-sandstone cliff wall!
      b.box(0, 0.6, -2.4, 12.2, 7.8, 5.2, 0xd97706);
      b.box(0, 8.4, -2.4, 11.6, 0.85, 4.6, 0xb45309);
      // Iconic monumental 55 m Western & 38 m Eastern recessed arched cliff niches!
      b.box(-2.8, 1.2, 0.1, 2.8, 6.0, 1.1, 0x44403c);
      b.box(2.8, 1.6, 0.1, 2.2, 4.6, 1.1, 0x44403c);
      // Honeycombed Silk Road Buddhist monk cave openings across the cliff face!
      for (const [cx, cy] of [[-5.0, 2.4], [0, 3.2], [0, 5.4], [5.0, 2.6], [-5.0, 4.8]]) {
        b.box(cx, cy, 0.25, 0.75, 0.9, 0.4, 0x292524);
      }
      // Golden Silk Road poplars lining the tranquil valley floor
      for (const px of [-4.4, -0.4, 4.2]) {
        b.box(px, 0.6, 3.4, 0.35, 1.8, 0.35, 0x78350f);
        b.box(px, 2.4, 3.4, 1.0, 2.4, 1.0, 0x16a34a);
      }
      return true;
    }

    case 'afmazarmosque': {
      // Radiant Shrine of Hazrat Ali ("Blue Mosque") of Mazar-i-Sharif — dazzling cobalt-turquoise tilework & snow-white doves!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xe7e5e4); // Sunlit marble courtyard
      // Ornate turquoise-and-cobalt glazed Timurid facade & grand central pishtaq arch!
      b.box(0, 0.6, -1.0, 9.6, 3.8, 6.2, 0x0284c7);
      b.box(0, 0.6, 2.15, 4.2, 5.2, 0.6, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 }); // grand iwan!
      b.box(0, 0.8, 2.35, 2.2, 3.2, 0.35, 0x1e3a8a);
      // Twin dazzling glowing turquoise-blue bulbous Timurid domes!
      b.box(-2.2, 4.4, -1.2, 3.2, 2.6, 3.2, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.45 });
      b.box(2.2, 4.4, -1.2, 3.2, 2.6, 3.2, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.45 });
      // Flanking slender cobalt minarets!
      for (const mx of [-4.6, 4.6]) {
        b.box(mx, 0.6, 2.0, 1.1, 6.8, 1.1, 0x0ea5e9);
        b.box(mx, 7.4, 2.0, 0.9, 1.0, 0.9, 0xfacc15);
      }
      // Famous flock of sacred snow-white doves gathering in the sunlit marble plaza!
      for (const [dx, dz] of [[-2.6, 3.8], [-0.8, 4.4], [1.4, 4.0], [3.0, 3.6]]) {
        b.box(dx, 0.65, dz, 0.55, 0.45, 0.55, 0xffffff);
      }
      return true;
    }

    case 'afheratmosque': {
      // Great Friday Mosque of Herat (Masjid-i Jami) — 800-year-old masterwork of Timurid mosaic tilework & four minarets!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6cfc2); // Courtyard paving
      // Four-iwan walled courtyard lined in dazzling sapphire, gold & turquoise geometric tile mosaics!
      b.box(0, 0.6, -3.4, 10.6, 3.6, 2.6, 0x1d4ed8);
      b.box(-4.6, 0.6, 0.4, 2.0, 3.2, 6.2, 0x0284c7);
      b.box(4.6, 0.6, 0.4, 2.0, 3.2, 6.2, 0x0284c7);
      // Soaring central Timurid pishtaq portal framed by twin tall mosaic minarets!
      b.box(0, 0.6, -2.0, 4.4, 5.8, 1.2, 0x0ea5e9);
      b.box(0, 1.0, -1.5, 2.4, 3.8, 0.6, 0x1e3a8a);
      b.box(-2.6, 0.6, -2.2, 1.2, 8.2, 1.2, 0x2563eb);
      b.box(2.6, 0.6, -2.2, 1.2, 8.2, 1.2, 0x2563eb);
      // Giant historic bronze cauldron centerpiece in the marble courtyard!
      b.box(0, 0.6, 1.6, 2.0, 1.3, 2.0, 0x78350f);
      return true;
    }

    case 'afpanjshir': {
      // Dramatic emerald Panjshir Valley — rushing glacier-turquoise river threading between soaring snow-streaked Hindu Kush peaks!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0ea5e9); // Rushing emerald-blue Panjshir River
      // Towering sheer twin Hindu Kush granite mountain walls!
      b.box(-4.4, 0.6, 0, 4.2, 5.6, 11.2, 0x57534e);
      b.box(-4.6, 6.2, -1.0, 3.6, 2.2, 8.6, 0xf8fafc); // crisp snow-capped ridge!
      b.box(4.4, 0.6, 0, 4.2, 6.0, 11.2, 0x44403c);
      b.box(4.6, 6.6, -0.8, 3.6, 2.2, 8.6, 0xf8fafc);
      // Lush green mulberry terraces & traditional stone mountain houses lining the riverbed
      b.box(-2.2, 0.6, 1.4, 1.8, 1.2, 6.4, 0x16a34a);
      b.box(2.2, 0.6, -1.2, 1.8, 1.2, 6.4, 0x15803d);
      b.box(-2.2, 1.8, 2.2, 1.3, 1.1, 1.6, 0xd6cfc2);
      return true;
    }

    case 'afwakhanpeaks': {
      // Remote 4,500 m Wakhan Corridor — soaring Pamir-Hindu Kush snow giants & Silk Road nomad yurts!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xca8a04); // High-altitude golden alpine steppe
      b.box(0, 0.6, 3.2, 12.2, 0.2, 2.6, 0x0284c7); // Glacial Wakhan River
      // Towering jagged snow-blanketed Pamir peaks (Noshaq 7,492 m backdrop!)
      for (let i = 0; i < 6; i++) {
        b.box(-2.4, 0.6 + i * 1.45, -2.6, 7.6 - i * 1.1, 1.5, 5.2 - i * 0.7, i < 3 ? 0x57534e : 0xf8fafc);
        b.box(3.2, 0.6 + i * 1.25, -2.8, 6.4 - i * 0.95, 1.3, 4.6 - i * 0.65, i < 3 ? 0x64748b : 0xf1f5f9);
      }
      // Twin traditional white felt Kyrgyz/Wakhi nomad yurts & grazing shaggy yak!
      b.box(-3.2, 0.6, 1.2, 2.2, 1.2, 2.2, 0xf8fafc);
      b.box(-3.2, 1.8, 1.2, 1.8, 0.65, 1.8, 0xdc2626);
      b.box(2.2, 0.6, 1.6, 2.0, 1.1, 2.0, 0xf5f5f4);
      b.box(0.2, 0.6, 1.8, 1.3, 0.95, 0.7, 0x1c1917); // shaggy highland yak!
      return true;
    }

    // ==========================================
    // BERMUDA (7)
    // ==========================================
    case 'bmhorseshoebay': {
      // Bermuda's signature blush-pink Horseshoe Bay beach curving between rugged limestone sea arches & turquoise cove!
      b.box(0, 0, 2.4, 13.0, 0.55, 6.6, 0x06b6d4); // Crystal Atlantic turquoise
      b.box(0, 0.55, 2.4, 11.8, 0.16, 5.2, 0x67e8f9, { opacity: 0.72 });
      // Signature powdery blush-pink coral-foraminifera sand crescent!
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xfbcfe8);
      b.box(-4.6, 0.65, 0.8, 3.2, 0.6, 4.2, 0xf9a8d4);
      b.box(4.6, 0.65, 0.8, 3.2, 0.6, 4.2, 0xf9a8d4);
      // Iconic jagged limestone cove boulders & tucked-away Baby Cove!
      b.box(-4.2, 1.2, 2.6, 2.8, 2.4, 2.4, 0xd6cfc2);
      b.box(4.4, 1.2, 2.4, 2.4, 2.0, 2.2, 0xd6cfc2);
      // Green coastal palmettos & pastel pink beach umbrella
      b.box(0, 0.65, -3.4, 0.22, 2.0, 0.22, 0xf8fafc);
      b.box(0, 2.65, -3.4, 2.2, 0.5, 2.2, 0xf472b6);
      return true;
    }

    case 'bmgibbshill': {
      // 1846 Gibb's Hill Lighthouse — one of the world's oldest cast-iron lighthouses gleaming stark white atop Southampton!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Lush emerald hill overlooking Atlantic
      b.box(0, 0.6, 0, 8.6, 1.8, 7.6, 0x16a34a);
      // Classic snow-white tapered 36 m cast-iron cylinder tower!
      b.box(0, 2.4, 0, 2.4, 3.4, 2.4, 0xf8fafc);
      b.box(0, 5.8, 0, 1.9, 3.4, 1.9, 0xffffff);
      b.box(0, 9.2, 0, 2.5, 0.45, 2.5, 0x1e293b); // dark iron observation deck
      b.box(0, 9.65, 0, 1.6, 1.3, 1.6, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 }); // dazzling Fresnel lens!
      b.box(0, 10.95, 0, 1.8, 0.9, 1.8, 0xb91c1c); // crimson dome cap
      // Traditional Bermudian stepped white-limestone-roof keeper cottage beside tower!
      b.box(-3.6, 2.4, 1.4, 3.0, 1.6, 2.4, 0xfbcfe8); // pastel pink walls
      b.box(-3.6, 4.0, 1.4, 3.3, 0.85, 2.7, 0xf8fafc); // iconic white stepped rainwater roof!
      return true;
    }

    case 'bmcrystalcaves': {
      // Bermuda's enchanting Crystal Caves — floating pontoon walkway gliding over glowing turquoise pool & white stalactites!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Crystal-clear 17 m subterranean tidal lake!
      b.box(0, 0.6, 0, 11.6, 0.16, 10.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45, opacity: 0.78 });
      // Cavernous limestone grotto walls & vaulted ceiling dripping with white crystalline icicle stalactites!
      b.box(-4.8, 0.6, 0, 2.8, 6.8, 10.4, 0x78716c);
      b.box(4.8, 0.6, 0, 2.8, 6.8, 10.4, 0x78716c);
      b.box(0, 6.6, -1.8, 12.2, 1.4, 6.8, 0x57534e);
      // Gleaming ivory crystalline stalactite chandeliers hanging down toward the glowing water!
      for (const [sx, sz, sh] of [[-2.4, -2.2, 2.8], [0, -1.8, 3.4], [2.4, -2.0, 2.6], [-1.2, 0.6, 2.2], [1.4, 0.8, 2.4]]) {
        b.box(sx, 6.6 - sh, sz, 0.65, sh, 0.65, 0xf8fafc, { emissive: 0xfef3c7, emissiveIntensity: 0.35 });
      }
      // Iconic wooden floating pontoon bridge stretching right through the cave!
      b.box(0, 0.9, 1.2, 1.8, 0.3, 9.2, 0x92400e);
      return true;
    }

    case 'bmstgeorges': {
      // UNESCO 1612 Historic Town of St. George's — King's Square whitewashed Town Hall, stepped coral roofs & wooden stocks!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x06b6d4); // St. George's Harbour
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0xd6cfc2); // King's Square cobblestones
      // Iconic pastel-yellow & white 1782 Town Hall with Bermudian white stepped limestone roof!
      b.box(0, 0.65, -2.4, 6.2, 3.6, 4.0, 0xfef08a);
      b.box(0, 4.25, -2.4, 6.6, 1.3, 4.4, 0xf8fafc); // white stepped lime roof!
      b.box(0, 0.65, 0.0, 2.6, 1.6, 1.2, 0xe7e5e4); // welcoming stone steps
      // Flanking blush-pink & mint-green colonial cottages with white roofs
      b.box(-4.6, 0.65, -1.8, 2.6, 2.8, 3.4, 0xf472b6);
      b.box(-4.6, 3.45, -1.8, 2.9, 0.9, 3.7, 0xffffff);
      b.box(4.6, 0.65, -1.8, 2.6, 2.8, 3.4, 0x4ade80);
      b.box(4.6, 3.45, -1.8, 2.9, 0.9, 3.7, 0xffffff);
      // Historic replica wooden ship Deliverance moored beside the quay
      b.box(2.4, 0.72, 3.6, 3.6, 0.85, 1.4, 0x78350f);
      return true;
    }

    case 'bmdockyard': {
      // Historic Royal Naval Dockyard — iconic twin-towered 1856 limestone Clocktower Mall & Bermuda's West End fort!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x0284c7); // Great Sound harbour
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0x94a3b8); // Stone dockyard quay
      // Grand arched limestone Victorian Naval Warehouse flanked by twin signature clock towers!
      b.box(0, 0.65, -1.8, 10.2, 3.4, 4.4, 0xe7dcc8);
      b.box(0, 4.05, -1.8, 10.6, 0.95, 4.8, 0x475569);
      // Iconic twin 100-foot limestone Clock Towers (one keeping time, one showing high tide!)
      for (const tx of [-4.2, 4.2]) {
        b.box(tx, 4.05, -1.8, 2.0, 4.6, 2.0, 0xd6cfc2);
        b.box(tx, 7.2, -0.75, 1.2, 1.2, 0.14, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.45 }); // clock face!
        b.box(tx, 8.65, -1.8, 2.2, 1.2, 2.2, 0x334155);
      }
      return true;
    }

    case 'bmhamiltonfront': {
      // Hamilton's famous pastel rainbow Front Street — veranda-trimmed Georgian shops & iconic white Birdcage!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x06b6d4); // Hamilton Harbour
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0xd6d3d1); // Front Street boulevard
      // Rainbow row of pastel Bermudian Front Street facades with crisp white colonnade balconies!
      const shops: [number, number][] = [[-4.2, 0xf472b6], [-1.4, 0x38bdf8], [1.4, 0xfacc15], [4.2, 0x4ade80]];
      for (const [sx, sc] of shops) {
        b.box(sx, 0.65, -2.4, 2.6, 4.2, 3.6, sc);
        b.box(sx, 2.6, -0.5, 2.6, 0.35, 0.7, 0xf8fafc); // white balcony!
        b.box(sx, 4.85, -2.4, 2.8, 0.85, 3.8, 0xffffff); // stepped white Bermudian roof!
      }
      // Famous white octagonal police traffic "Birdcage" booth standing right on Front Street!
      b.box(0, 0.65, 1.2, 1.2, 1.6, 1.2, 0x0f172a);
      b.box(0, 2.25, 1.2, 1.5, 1.4, 1.5, 0xf8fafc);
      b.box(0, 3.65, 1.2, 1.8, 0.55, 1.8, 0x15803d);
      return true;
    }

    case 'bmunfinishedchurch': {
      // Haunting romantic 1874 Gothic Revival Unfinished Church of St. George's — open-air limestone arches to the sky!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a); // Green grassy hilltop churchyard
      // Weathered creamy Bermuda-limestone Gothic nave walls with NO roof — open straight to the blue sky!
      b.box(0, 0.6, -3.4, 7.6, 5.4, 0.85, 0xe7dcc8); // tall gabled chancel wall
      b.box(0, 6.0, -3.4, 4.2, 2.4, 0.85, 0xd6cfc2); // pointed Gothic gable!
      b.box(-3.6, 0.6, 0, 0.85, 4.4, 7.6, 0xe7dcc8);
      b.box(3.6, 0.6, 0, 0.85, 4.4, 7.6, 0xe7dcc8);
      // Graceful freestanding interior Gothic stone pillars & flying arches!
      for (const pz of [-1.4, 1.2]) {
        b.box(-1.8, 0.6, pz, 0.7, 5.2, 0.7, 0xf5f0e6);
        b.box(1.8, 0.6, pz, 0.7, 5.2, 0.7, 0xf5f0e6);
        b.box(0, 5.2, pz, 4.2, 0.65, 0.6, 0xd6cfc2); // open-sky nave arch!
      }
      // Bright emerald lawn growing naturally across the roofless nave floor!
      b.box(0, 0.62, 0, 6.2, 0.14, 6.4, 0x22c55e);
      return true;
    }

    // ==========================================
    // TURKS & CAICOS (7)
    // ==========================================
    case 'tcgracebay': {
      // Grace Bay Beach — 5 km of blinding snow-white powdery sand & luminous baby-blue Caribbean reef water!
      b.box(0, 0, 2.4, 13.0, 0.55, 6.6, 0x06b6d4); // World-famous Grace Bay turquoise
      b.box(0, 0.55, 2.4, 11.8, 0.16, 5.4, 0x67e8f9, { opacity: 0.76 });
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xffffff); // Ultra-soft powdery snow-white sand!
      // Bright turquoise beach umbrellas & white luxury catamaran sailing off the reef!
      for (const ux of [-3.6, 0, 3.6]) {
        b.box(ux, 0.65, -2.6, 0.18, 2.0, 0.18, 0xf8fafc);
        b.box(ux, 2.65, -2.6, 2.2, 0.45, 2.2, 0x0ea5e9);
      }
      b.box(1.6, 0.78, 3.2, 2.8, 0.5, 1.4, 0xf8fafc);
      b.box(1.6, 1.28, 3.2, 0.16, 3.0, 0.16, 0xe2e8f0);
      b.box(1.6, 2.5, 3.2, 1.8, 2.0, 0.14, 0xffffff); // crisp white sailboat sail!
      return true;
    }

    case 'tcchalksound': {
      // Surreal Chalk Sound National Park — glowing electric neon-cyan shallow lagoon dotted with tiny mushroom limestone cays!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x22d3ee); // Glowing neon-cyan lagoon!
      b.box(0, 0.6, 0, 12.0, 0.16, 10.8, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.45, opacity: 0.8 });
      // Cluster of tiny rugged green-capped limestone mushroom cays!
      for (const [cx, cz, s] of [[-3.4, -2.2, 1.15], [2.8, -2.4, 1.0], [-1.8, 2.2, 0.95], [3.6, 1.8, 1.1], [0.2, -0.4, 0.85]]) {
        b.box(cx, 0.6, cz, 1.8 * s, 0.9 * s, 1.6 * s, 0xd6cfc2);
        b.box(cx, 0.6 + 0.9 * s, cz, 2.2 * s, 1.0 * s, 2.0 * s, 0x16a34a);
      }
      // Clear-bottom paddleboard gliding smoothly across the glowing neon water!
      b.box(-0.6, 0.78, 3.6, 2.0, 0.25, 0.75, 0xf97316);
      return true;
    }

    case 'tcmudjinharbour': {
      // Dramatic Middle Caicos coastline — towering limestone cliffs & iconic sculpted Dragon Cay rock sea bridge!
      b.box(0, 0, 2.4, 13.0, 0.55, 6.6, 0x06b6d4); // Electric turquoise surf
      b.box(0, 0, -3.2, 13.0, 0.65, 5.2, 0xfef3c7); // Secluded white-sand beach
      // Dramatic overhanging limestone cliff promontory on left!
      b.box(-3.8, 0.65, -2.6, 5.0, 4.4, 5.0, 0xd6cfc2);
      b.box(-3.8, 5.05, -2.6, 5.0, 0.75, 5.0, 0x16a34a);
      // Iconic Dragon Cay — sculpted limestone island shaped like a crouching sea dragon with jagged dorsal ridge!
      b.box(2.0, 0.6, 1.8, 5.2, 2.4, 2.6, 0xa8a29e);
      b.box(0.6, 3.0, 1.8, 1.8, 1.6, 2.0, 0x78716c); // dragon head!
      b.box(3.4, 3.0, 1.8, 1.6, 1.1, 1.8, 0x15803d); // green-tufted dragon back!
      b.box(-0.6, 0.6, -0.2, 2.2, 0.4, 2.6, 0xf8fafc); // low-tide connecting white sandbar!
      return true;
    }

    case 'tcgrandturk': {
      // Historic 1852 snow-white cast-iron Grand Turk Lighthouse atop northern coral cliffs above the 7,000-ft Coral Wall!
      b.box(0, 0, 3.6, 13.0, 0.55, 4.4, 0x1e3a8a); // 7,000-foot Grand Turk deep reef wall!
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0xd6cfc2); // Limestone coastal headland
      b.box(0, 0.65, -2.0, 9.6, 1.4, 6.2, 0x65a30d);
      // Iconic 1852 white cast-iron Grand Turk Lighthouse tower with crisp red-topped lantern!
      b.box(0, 2.05, -1.8, 2.2, 6.2, 2.2, 0xf8fafc);
      b.box(0, 8.25, -1.8, 2.6, 0.4, 2.6, 0x334155);
      b.box(0, 8.65, -1.8, 1.6, 1.2, 1.6, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 });
      b.box(0, 9.85, -1.8, 1.8, 0.85, 1.8, 0xdc2626);
      // Friendly free-roaming Grand Turk wild donkey grazing near the historic stone keeper's cottage!
      b.box(-3.6, 2.05, 0.2, 1.4, 1.0, 0.65, 0x78716c);
      b.box(3.6, 2.05, -2.6, 2.8, 1.8, 2.2, 0xfef3c7);
      return true;
    }

    case 'tctaylorbay': {
      // Calm, ankle-deep crescent of Taylor Bay — crystal translucent turquoise sandbar stretching hundreds of meters!
      b.box(0, 0, 1.8, 13.0, 0.55, 8.0, 0x22d3ee); // Ultra-shallow glassy turquoise water
      b.box(0, 0.55, 1.8, 11.8, 0.16, 6.8, 0xa5f3fc, { opacity: 0.78 });
      // Smooth curving white coral sand beach & low coastal sea-grape palms!
      b.box(0, 0, -3.4, 13.0, 0.65, 4.8, 0xffffff);
      b.box(-4.8, 0.65, -1.2, 3.2, 0.6, 4.8, 0xf8fafc);
      b.box(4.8, 0.65, -1.2, 3.2, 0.6, 4.8, 0xf8fafc);
      // Pastel turquoise hillside villa overlooking the calm crescent bay
      b.box(-3.6, 0.65, -3.6, 3.6, 2.2, 2.6, 0xf8fafc);
      b.box(-3.6, 2.85, -3.6, 3.9, 0.7, 2.9, 0x0ea5e9);
      b.box(3.8, 0.65, -3.4, 0.4, 3.0, 0.4, 0x78350f);
      b.box(3.8, 3.65, -3.4, 2.4, 0.8, 2.4, 0x22c55e);
      return true;
    }

    case 'tcconchbar': {
      // Largest above-ground karst limestone cave system in the Bahamas-Turks archipelago with sunlit skylights & stalagmites!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6cfc2); // Limestone cavern floor
      b.box(0, 0.6, 1.4, 6.8, 0.25, 4.4, 0x06b6d4); // Tidal turquoise subterranean pool
      // Massive vaulted karst cave chambers with open sunlit skylight sinkhole overhead!
      b.box(-4.4, 0.6, -1.2, 3.8, 6.4, 8.6, 0xa8a29e);
      b.box(4.4, 0.6, -1.2, 3.8, 6.4, 8.6, 0xa8a29e);
      b.box(0, 6.0, -3.8, 12.2, 1.4, 3.4, 0x78716c);
      b.box(0, 7.4, -3.8, 12.0, 0.7, 3.2, 0x15803d); // tropical scrub atop cave!
      // Tall sculpted cream-and-amber stalagmite columns rising from the cave floor!
      for (const [sx, sz, sh] of [[-2.0, -1.6, 3.8], [0.2, -2.4, 4.6], [2.2, -1.2, 3.4]]) {
        b.box(sx, 0.6, sz, 1.1, sh, 1.1, 0xe7dcc8);
      }
      return true;
    }

    case 'tciguanaisland': {
      // Little Water Cay ("Iguana Island") — elevated wooden boardwalk winding over golden dunes & rare Rock Iguanas!
      b.box(0, 0, 3.2, 13.0, 0.55, 5.2, 0x06b6d4); // Crystal Caicos shallows
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0xfef3c7); // Soft white sand dunes
      b.box(0, 0.65, -3.6, 11.4, 1.4, 3.6, 0x16a34a); // Coastal palmetto scrub
      // Elevated wooden conservation boardwalk protecting the sandy nesting dunes!
      b.box(0, 1.25, -0.4, 10.6, 0.28, 1.6, 0xa16207);
      // Two charming endangered Turks & Caicos Rock Iguanas basking warmly on the white sand!
      for (const [ix, iz] of [[-2.4, 1.4], [2.4, -1.8]]) {
        b.box(ix, 0.7, iz, 2.2, 0.75, 0.9, 0x65a30d); // scaly olive-green body!
        b.box(ix + 1.3, 0.9, iz, 0.75, 0.55, 0.65, 0x84cc16); // iguana head & crest
        b.box(ix - 1.6, 0.72, iz, 1.6, 0.35, 0.35, 0x4d7c0f); // long ringed tail!
      }
      return true;
    }

    // ==========================================
    // CAYMAN ISLANDS (7)
    // ==========================================
    case 'kysevenmile': {
      // Grand Cayman's legendary Seven Mile Beach — crystalline coral shallows, casuarina pines & pastel beachfront cabanas!
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x06b6d4); // Crystal turquoise Caribbean
      b.box(0, 0.55, 2.6, 11.8, 0.16, 5.2, 0x67e8f9, { opacity: 0.74 });
      b.box(0, 0, -2.6, 13.0, 0.65, 6.4, 0xffffff); // Powdery Seven Mile coral sand
      // Swaying beachfront casuarina palms & colorful striped resort cabanas!
      for (const [cx, cc] of [[-3.6, 0x38bdf8], [0, 0xfacc15], [3.6, 0xf472b6]]) {
        b.box(cx, 0.65, -3.2, 2.4, 1.8, 2.0, 0xf8fafc);
        b.box(cx, 2.45, -3.2, 2.7, 0.65, 2.3, cc);
      }
      for (const px of [-5.2, 5.2]) {
        b.box(px, 0.65, -1.4, 0.4, 3.6, 0.4, 0x78350f);
        b.box(px, 4.25, -1.4, 2.4, 0.85, 2.4, 0x16a34a);
      }
      // Sleek white sailboat gliding past the calm shoreline
      b.box(-1.6, 0.75, 3.2, 2.6, 0.5, 1.2, 0xf8fafc);
      b.box(-1.6, 2.2, 3.2, 1.6, 1.8, 0.14, 0xffffff);
      return true;
    }

    case 'kystingraycity': {
      // World-famous Stingray City shallow turquoise sandbar in North Sound where friendly Southern Stingrays glide!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x22d3ee); // Waist-deep crystal North Sound sandbar!
      b.box(0, 0.6, 0, 11.6, 0.16, 10.4, 0x67e8f9, { opacity: 0.72 });
      b.box(0, 0.6, 0, 9.4, 0.25, 8.2, 0xfef3c7); // Glowing submerged white sandbar!
      // Three graceful diamond-winged Southern Stingrays gliding smoothly around swimmers!
      for (const [rx, rz, s] of [[-2.6, -1.4, 1.1], [2.4, 1.2, 1.2], [-0.4, 2.4, 0.95]]) {
        b.box(rx, 0.95, rz, 2.4 * s, 0.28, 2.2 * s, 0x64748b); // graceful diamond wing disc!
        b.box(rx, 1.2, rz, 1.0 * s, 0.2, 1.0 * s, 0x94a3b8);
        b.box(rx - 1.8 * s, 1.0, rz, 1.8 * s, 0.16, 0.18, 0x475569); // slender whip tail!
      }
      // Snorkel excursion catamaran anchored on the sandbar edge!
      b.box(3.4, 1.0, -3.4, 3.2, 0.65, 1.6, 0xf8fafc);
      b.box(3.4, 1.65, -3.4, 2.0, 0.55, 1.2, 0x0ea5e9);
      return true;
    }

    case 'kyhellspires': {
      // Surreal jagged pitch-black ironshore limestone pinnacles of "Hell" beside its iconic bright-red Post Office!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x334155); // Black dolomite ironshore bed
      // Forest of razor-jagged pitch-black eroded limestone stalagmite spires!
      const spires: [number, number, number][] = [
        [-4.0, -2.0, 3.8], [-2.2, -1.0, 4.6], [-0.4, -2.6, 4.2],
        [1.4, -1.4, 5.0], [3.6, -2.2, 3.6], [-3.0, 1.6, 3.2], [2.4, 1.4, 3.8],
      ];
      for (const [sx, sz, sh] of spires) {
        b.box(sx, 0.6, sz, 1.4, sh, 1.4, 0x1e293b);
        b.box(sx, 0.6 + sh, sz, 0.75, 1.1, 0.75, 0x0f172a);
      }
      // Iconic wooden viewing deck & tiny fiery-red "Postcards from Hell" post office hut!
      b.box(-1.6, 1.4, 3.8, 5.2, 0.3, 2.0, 0x92400e);
      b.box(3.6, 0.6, 3.8, 2.8, 2.2, 2.2, 0xdc2626);
      b.box(3.6, 2.8, 3.8, 3.1, 0.8, 2.5, 0xfacc15);
      return true;
    }

    case 'kypedrostjames': {
      // Historic 1780 Pedro St. James ("Birthplace of Democracy in the Cayman Islands") — 3-story limestone Great House!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x0284c7); // Dramatic southern limestone cliff sea
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0x15803d); // Lush Savannah bluff lawn
      // Imposing 3-story coral-stone & mahogany-veranda 1780 Great House!
      b.box(0, 0.65, -2.0, 8.2, 4.6, 5.0, 0xe7dcc8);
      b.box(0, 2.6, 0.6, 8.4, 0.3, 0.9, 0x78350f); // wide timber colonial veranda!
      for (const px of [-3.4, -1.7, 0, 1.7, 3.4]) {
        b.box(px, 0.65, 0.95, 0.25, 4.6, 0.25, 0x92400e);
      }
      b.box(0, 5.25, -2.0, 8.8, 1.6, 5.6, 0x78350f); // steep shingle hipped roof!
      // Sweeping stone entry stairs & tropical royal palms
      b.box(0, 0.65, 1.6, 2.6, 1.4, 1.2, 0xd6cfc2);
      return true;
    }

    case 'kycrystalcaves': {
      // Cayman Crystal Caves — rainforest banyan roots cascading into a sunlit limestone cave with emerald lake & stalactites!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // North Side tropical forest
      b.box(0, 0.6, 1.2, 7.6, 0.35, 5.6, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 }); // Glowing Lake Cave pool!
      // Vaulted warm-limestone cave dome draped in hanging emerald strangler-fig roots!
      b.box(-4.6, 0.6, -0.6, 3.2, 6.2, 9.2, 0x78716c);
      b.box(4.6, 0.6, -0.6, 3.2, 6.2, 9.2, 0x78716c);
      b.box(0, 6.0, -2.4, 12.2, 1.5, 5.8, 0x57534e);
      b.box(0, 7.5, -2.4, 12.2, 0.9, 5.8, 0x16a34a); // lush jungle canopy overhead!
      // Golden crystalline stalactites & hanging banyan roots reaching down to the crystal water!
      for (const [sx, sz, sh] of [[-2.0, -1.8, 3.0], [0.4, -2.2, 3.6], [2.4, -1.4, 2.6]]) {
        b.box(sx, 6.0 - sh, sz, 0.65, sh, 0.65, 0xfde68a);
      }
      b.box(-1.0, 1.4, 0.6, 0.25, 4.6, 0.25, 0x78350f); // strangler-fig root curtain!
      return true;
    }

    case 'kybloodybay': {
      // Legendary Bloody Bay Marine Park Wall off Little Cayman — sheer 1,800 m coral drop-off bursting with yellow sponges!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1e3a8a); // Deep sapphire Cayman Trench abyss
      // Vertical living coral shelf plunging sheer into infinite cobalt blue!
      b.box(-3.0, 0.6, -1.0, 6.6, 4.2, 8.6, 0x0d9488);
      // Iconic vivid yellow tube sponges, red rope sponges & giant purple barrel corals!
      b.box(-1.4, 4.8, 1.4, 1.6, 1.8, 1.6, 0xfacc15);
      b.box(-3.8, 4.8, -1.2, 2.0, 1.4, 2.0, 0xf43f5e);
      b.box(-1.6, 4.8, -3.0, 1.8, 1.6, 1.8, 0xa855f7);
      // Graceful spotted Eagle Ray & Hawksbill Sea Turtle soaring off the vertical wall!
      b.box(3.0, 4.6, 0.6, 3.0, 0.3, 2.6, 0x1e293b);
      b.box(3.0, 4.92, 0.6, 0.35, 0.1, 0.35, 0xf8fafc); // white spots
      b.box(2.2, 2.4, -2.2, 1.8, 0.7, 1.4, 0x15803d); // sea turtle!
      return true;
    }

    case 'kystarfishpoint': {
      // Tranquil palm-lined sandspit of Starfish Point glowing with vibrant orange-red Cushion Sea Stars in crystal shallows!
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x06b6d4); // Crystal shallow cove
      b.box(0, 0.55, 2.2, 11.8, 0.16, 6.0, 0x67e8f9, { opacity: 0.72 });
      // White curving sandspit peninsula with leaning casuarinas & shade palms!
      b.box(0, 0, -2.8, 13.0, 0.65, 5.8, 0xfef3c7);
      for (const px of [-3.8, 0.6, 4.0]) {
        b.box(px, 0.65, -3.2, 0.4, 3.4, 0.4, 0x78350f);
        b.box(px, 4.05, -3.2, 2.4, 0.8, 2.4, 0x22c55e);
      }
      // Iconic vivid bright-orange & crimson Cushion Sea Stars resting cleanly on the submerged white sand!
      for (const [sx, sz] of [[-3.0, 1.6], [0, 2.8], [3.2, 1.4], [-1.2, 4.0]]) {
        b.box(sx, 0.72, sz, 1.5, 0.25, 0.45, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.4 });
        b.box(sx, 0.72, sz, 0.45, 0.25, 1.5, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.4 });
      }
      return true;
    }

    // ==========================================
    // ANTIGUA & BARBUDA (7)
    // ==========================================
    case 'agnelsonsdock': {
      // UNESCO 1745 Nelson's Dockyard at English Harbour — world's only continuously working Georgian Naval Dockyard!
      b.box(0, 0, 3.6, 13.0, 0.55, 4.4, 0x0284c7); // Sheltered English Harbour
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0xd6cfc2); // Stone naval quay
      // Iconic Georgian brick-and-stone Copper & Lumber Store & Boat House colonnade pillars!
      b.box(-2.8, 0.65, -2.4, 5.4, 3.6, 4.2, 0xb91c1c); // Georgian red-brick Admiral's Inn!
      b.box(-2.8, 4.25, -2.4, 5.8, 1.2, 4.6, 0x78350f);
      // Iconic freestanding weathered brick Sail Loft Pillars standing right beside moored superyachts!
      for (const px of [1.6, 3.2, 4.8]) {
        b.box(px, 0.65, -2.0, 0.9, 3.8, 0.9, 0xd97706);
      }
      // Tall-masted classic white Caribbean racing yacht docked at the stone quay!
      b.box(2.0, 0.75, 3.4, 4.4, 0.65, 1.4, 0xf8fafc);
      b.box(2.0, 1.4, 3.4, 0.16, 4.4, 0.16, 0xe2e8f0);
      return true;
    }

    case 'agshirleyheights': {
      // Iconic 18th-century stone lookout of Shirley Heights gazing straight down over crescent English & Falmouth Harbours!
      b.box(0, 0, 2.8, 13.0, 0.55, 5.8, 0x0284c7); // Twin turquoise harbours far below!
      // Dramatic steep green cliff headland rising 150 meters above the bay!
      b.box(0, 0.55, -2.2, 12.2, 4.4, 6.4, 0x15803d);
      b.box(0, 4.95, -2.4, 10.6, 0.7, 5.4, 0x4d7c0f);
      // Arched Georgian stone Guardhouse & famous Sunday steel-pan sunset pavilion!
      b.box(0, 5.65, -2.6, 7.6, 2.4, 3.4, 0xe7dcc8);
      for (const ax of [-2.4, 0, 2.4]) {
        b.box(ax, 5.8, -0.85, 1.1, 1.8, 0.25, 0x292524); // Georgian arches!
      }
      // Blazing golden sunset horizon orb glowing above the twin harbour sails!
      b.box(-3.8, 7.6, 3.4, 1.8, 1.8, 1.8, 0xfacc15, { emissive: 0xf97316, emissiveIntensity: 0.95 });
      b.box(2.2, 0.75, 3.4, 2.0, 0.45, 0.9, 0xf8fafc);
      return true;
    }

    case 'agdevilsbridge': {
      // Dramatic Atlantic-carved natural limestone arch of Devil's Bridge with booming ocean geyser blowholes!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1); // Churning eastern Atlantic surf
      // Rugged pale-coral limestone headland split by a dramatic wave-carved natural rock arch!
      b.box(-4.0, 0.6, 0, 4.2, 4.2, 6.2, 0xd6cfc2);
      b.box(4.0, 0.6, 0, 4.2, 4.2, 6.2, 0xd6cfc2);
      b.box(0, 3.8, 0, 6.2, 1.5, 4.4, 0xe7dcc8); // iconic natural limestone bridge span!
      // Booming white Atlantic ocean geyser blasting up through rock blowholes beside the arch!
      b.box(-3.6, 4.8, 1.6, 1.0, 3.6, 1.0, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4, opacity: 0.85 });
      b.box(0, 0.7, 0, 3.6, 0.55, 5.8, 0xf8fafc, { opacity: 0.8 }); // foaming surge rushing under arch!
      return true;
    }

    case 'agbarbudapink': {
      // Untouched blush-pink coral sands of Barbuda beside Codrington Lagoon's giant Magnificent Frigate Bird colony!
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x06b6d4); // Pristine Codrington Lagoon
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xfbcfe8); // Famous miles-long blush-pink Barbuda sand!
      // Emerald mangrove sanctuary island hosting the Western Hemisphere's largest Frigate Bird colony!
      b.box(-3.4, 0.65, -2.8, 5.2, 2.2, 4.2, 0x15803d);
      // Iconic black-winged Magnificent Frigate Birds inflating glowing scarlet-red throat pouches!
      for (const [fx, fy, fz] of [[-3.6, 2.9, -2.2], [-1.8, 2.9, -3.0], [2.4, 5.2, 0.4]]) {
        b.box(fx, fy, fz, 1.6, 0.65, 0.75, 0x0f172a); // sleek black frigate bird
        b.box(fx + 0.55, fy + 0.1, fz + 0.4, 0.65, 0.65, 0.65, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.55 }); // crimson throat pouch!
      }
      return true;
    }

    case 'aghalfmoonbay': {
      // Sweeping mile-long blush-white crescent of Half Moon Bay National Park framed by turquoise surf & emerald hills!
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x06b6d4); // Vibrant turquoise crescent bay
      b.box(0, 0.55, 0.6, 11.4, 0.28, 1.5, 0xe0f2fe, { opacity: 0.82 }); // rolling white bodysurfing waves
      // Graceful half-moon ivory-blush sand arc wrapping around the bay!
      b.box(0, 0, -3.2, 13.0, 0.65, 5.2, 0xfef3c7);
      b.box(-4.8, 0.65, -0.4, 3.2, 1.4, 5.4, 0x15803d); // emerald embracing headland
      b.box(4.8, 0.65, -0.4, 3.2, 1.4, 5.4, 0x16a34a);
      // Swaying beachfront palms & vibrant coral reef patch in the center!
      b.box(0, 0.65, -3.4, 0.42, 3.6, 0.42, 0x78350f);
      b.box(0, 4.25, -3.4, 2.4, 0.8, 2.4, 0x22c55e);
      b.box(0, 0.6, 3.6, 3.4, 0.45, 2.2, 0xf43f5e);
      return true;
    }

    case 'agstjohnscathedral': {
      // Majestic 1845 white twin-towered Baroque Cathedral of St. John the Divine crowning Antigua's capital skyline!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Hilltop churchyard
      b.box(0, 0.6, -0.6, 7.4, 4.4, 8.2, 0xf8fafc); // Crisp white stucco stone nave
      b.box(0, 5.0, -0.6, 7.8, 1.4, 8.4, 0x64748b);
      // Iconic twin 21 m Baroque bell towers topped by gleaming metallic silver-grey domes!
      for (const tx of [-2.8, 2.8]) {
        b.box(tx, 5.0, 2.4, 2.2, 3.2, 2.2, 0xffffff);
        b.box(tx, 8.2, 2.4, 1.8, 1.4, 1.8, 0x94a3b8); // signature silver baroque cupolas!
        b.box(tx, 9.6, 2.4, 0.24, 1.1, 0.24, 0xfacc15);
      }
      // Classic wrought-iron gates & stone steps leading into the sanctuary
      b.box(0, 0.6, 4.0, 3.4, 1.2, 1.4, 0xd6cfc2);
      return true;
    }

    case 'agstingrayreef': {
      // Antigua's bright shallow coral-ringed lagoon platform surrounded by gentle gliding Southern Stingrays!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Vivid turquoise Mercers Creek reef
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x67e8f9, { opacity: 0.74 });
      // Floating wooden reef raft pavilion moored right inside the shallow sandy ring!
      b.box(-2.8, 0.85, -2.6, 4.2, 0.45, 3.6, 0x92400e);
      b.box(-2.8, 2.8, -2.6, 4.4, 0.6, 3.8, 0xfacc15); // sunny shade canopy!
      // Vibrant coral heads & pair of friendly gliding Caribbean Stingrays!
      b.box(3.4, 0.65, -2.4, 2.4, 1.1, 2.2, 0xf97316);
      for (const [rx, rz] of [[1.6, 1.8], [-2.2, 2.4]]) {
        b.box(rx, 0.9, rz, 2.4, 0.28, 2.2, 0x475569);
        b.box(rx - 1.7, 0.95, rz, 1.6, 0.15, 0.18, 0x334155);
      }
      return true;
    }

    // ==========================================
    // GRENADA (7)
    // ==========================================
    case 'gdunderwaterpark': {
      // World's FIRST Underwater Sculpture Park (Molinere Bay) — iconic circular ring of 26 life-size coral-encrusted Vicissitudes statues!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Crystal Molinere Bay seafloor
      b.box(0, 0.6, 0, 11.8, 0.18, 10.6, 0x38bdf8, { opacity: 0.68 });
      b.box(0, 0.6, 0, 9.6, 0.35, 8.8, 0xd6cfc2); // Submerged sandy coral plateau
      // Iconic Vicissitudes circle of hand-holding concrete reef figures blooming with colorful corals!
      const count = 8;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2;
        const sx = Math.cos(ang) * 3.0;
        const sz = Math.sin(ang) * 3.0;
        b.box(sx, 0.95, sz, 0.85, 2.6, 0.85, 0x94a3b8); // standing concrete sculpture!
        b.box(sx, 3.55, sz, 0.65, 0.65, 0.65, 0xcbd5e1); // head
        // Bright living coral encrusting the submerged art!
        b.box(sx * 1.15, 1.8, sz * 1.15, 0.45, 0.55, 0.45, i % 2 === 0 ? 0xf43f5e : 0xfacc15);
      }
      // Graceful tropical reef fish darting above the submerged ring!
      b.box(0, 4.6, 0, 1.1, 0.6, 0.35, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.4 });
      return true;
    }

    case 'gdgrandanse': {
      // Grenada's dazzling 3 km Grand Anse Beach — golden-white sands, calm blue bay & hillside Fort George backdrop!
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x06b6d4); // Calm glassy Grand Anse Bay
      b.box(0, 0.55, 2.6, 11.8, 0.16, 5.2, 0x67e8f9, { opacity: 0.72 });
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xfef3c7); // Golden-white Grand Anse curve
      // Emerald spice-island hills & leaning sea-grape and coconut palms!
      b.box(0, 0.65, -4.4, 12.2, 2.6, 2.6, 0x15803d);
      for (const px of [-4.2, -1.2, 2.2, 4.6]) {
        b.box(px, 0.65, -2.4, 0.42, 3.6, 0.42, 0x78350f);
        b.box(px, 4.25, -2.4, 2.4, 0.8, 2.4, 0x22c55e);
      }
      // Colorful wooden Spice Market stall & sailing dinghy on the bay!
      b.box(0.4, 0.65, -3.4, 2.6, 1.5, 1.8, 0xf97316);
      b.box(-2.4, 0.75, 3.2, 2.4, 0.5, 1.1, 0xf8fafc);
      return true;
    }

    case 'gdcarenage': {
      // Picture-postcard horseshoe Carenage harbour of St. George's — tiered pastel Georgian houses & red-tile roofs!
      b.box(0, 0, 3.4, 13.0, 0.55, 4.8, 0x0284c7); // Horseshoe Carenage harbor
      // Steep volcanic crater hillside climbing straight up from the waterfront!
      b.box(0, 0.55, -2.2, 12.4, 3.4, 6.4, 0x15803d);
      // Tiered candy-pastel Georgian hillside homes with classic terracotta Dutch-ballast roofs!
      const cottages: [number, number, number, number][] = [
        [-4.0, 0.6, -0.4, 0xfacc15], [-1.2, 0.6, -0.4, 0xf472b6], [1.6, 0.6, -0.4, 0x38bdf8], [4.2, 0.6, -0.4, 0x4ade80],
        [-2.8, 3.95, -3.0, 0xfb923c], [0.4, 3.95, -3.0, 0xf8fafc], [3.4, 3.95, -3.0, 0xfde047],
      ];
      for (const [cx, cy, cz, cc] of cottages) {
        b.box(cx, cy, cz, 2.4, 2.2, 2.4, cc);
        b.box(cx, cy + 2.2, cz, 2.7, 0.85, 2.7, 0xb91c1c); // signature red fish-scale tile roofs!
      }
      // Colorful Caribbean wooden schooner anchored in the Carenage
      b.box(0.6, 0.72, 3.4, 3.6, 0.65, 1.2, 0xf8fafc);
      return true;
    }

    case 'gdgrandetang': {
      // Misty sapphire Grand Etang volcanic crater lake tucked 530 m high inside Grenada's lush nutmeg rainforest!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x14532d); // Rainforest reserve
      // Encircling emerald volcanic caldera walls!
      b.box(0, 0.6, -4.4, 12.2, 3.6, 2.8, 0x15803d);
      b.box(-4.8, 0.6, 0, 2.6, 3.2, 9.2, 0x166534);
      b.box(4.8, 0.6, 0, 2.6, 3.2, 9.2, 0x166534);
      // Deep cobalt-emerald crater lake shimmering inside the volcano cone!
      b.box(0, 0.6, 0.4, 7.6, 0.45, 7.2, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      // Charming wooden lakeside lookout & playful Mona Monkey perched on a tree!
      b.box(0, 1.05, 4.2, 3.2, 1.4, 2.0, 0x92400e);
      b.box(0, 2.45, 4.2, 3.6, 0.75, 2.4, 0xb45309);
      b.box(-3.6, 3.8, -3.2, 0.85, 0.9, 0.85, 0x78350f); // friendly Mona monkey!
      return true;
    }

    case 'gdannandale': {
      // Lush 10 m Annandale Waterfall plunging into an emerald botanical garden grotto wrapped in elephant-ear ferns!
      b.box(0, 0, 3.2, 13.0, 0.6, 5.2, 0x0d9488); // Deep emerald swimming pool
      b.box(0, 0.6, -2.4, 12.2, 5.4, 5.6, 0x44403c); // Mossy jungle cliff
      b.box(0, 6.0, -2.4, 12.2, 0.9, 5.6, 0x15803d); // Giant tropical fern & nutmeg canopy
      // Gleaming white curtain cascade falling straight into the turquoise swimming hole!
      b.box(0, 0.7, 0.6, 2.6, 5.5, 0.75, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(0, 0.65, 1.4, 4.2, 0.5, 1.6, 0xf8fafc, { opacity: 0.85 });
      // Bright scarlet ginger lilies & stone footpath framing the grotto
      b.box(-4.2, 0.6, 3.4, 2.6, 0.8, 2.6, 0x16a34a);
      b.box(-4.0, 1.4, 3.4, 0.65, 0.9, 0.65, 0xef4444);
      return true;
    }

    case 'gdconcordfalls': {
      // Three-tiered rainforest cascade of Concord Falls tumbling through Grenada's fertile western spice valley!
      b.box(0, 0, 3.8, 13.0, 0.6, 4.0, 0x0ea5e9); // Lower swimming pool
      // Three stepped dark-basalt rainforest ledges!
      b.box(0, 0.6, -3.2, 12.0, 6.2, 3.4, 0x44403c);
      b.box(0, 0.6, -0.6, 12.0, 3.8, 2.6, 0x57534e);
      b.box(0, 0.6, 1.4, 12.0, 1.8, 2.0, 0x44403c);
      // Triple-stepped white cascading ribbons plunging down all three jungle tiers!
      b.box(0, 4.4, -1.6, 2.2, 2.6, 0.7, 0xe0f2fe);
      b.box(0, 2.4, 0.4, 2.6, 2.2, 0.7, 0xe0f2fe);
      b.box(0, 0.7, 2.2, 3.0, 1.8, 0.7, 0xf8fafc);
      // Lush emerald rainforest slopes framing both sides
      b.box(-4.6, 6.8, -3.2, 2.8, 1.8, 3.0, 0x15803d);
      b.box(4.6, 6.8, -3.2, 2.8, 1.8, 3.0, 0x16a34a);
      return true;
    }

    case 'gdbelmontcocoa': {
      // Historic 17th-century Belmont Estate — sun-drying wooden cocoa-bean trays ("boucans") & nutmeg spice groves!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Lush northern spice hills
      // Colonial stone-and-timber Cocoa Plantation House with crimson veranda roof!
      b.box(-2.8, 0.6, -2.2, 6.2, 3.4, 4.6, 0xfef3c7);
      b.box(-2.8, 4.0, -2.2, 6.8, 1.2, 5.2, 0xb91c1c);
      // Iconic sliding wooden Boucan sun-drying decks filled with rich chocolate-brown cocoa beans & golden nutmegs!
      b.box(3.2, 0.6, 1.4, 4.8, 0.85, 4.6, 0x92400e);
      b.box(3.2, 1.45, 1.4, 4.2, 0.3, 4.0, 0x451a03); // rich roasted Grenada cocoa beans!
      // Fruiting cacao tree hung with colorful yellow & crimson cacao pods!
      b.box(-4.4, 0.6, 2.6, 0.6, 3.2, 0.6, 0x78350f);
      b.box(-4.4, 3.8, 2.6, 2.6, 1.4, 2.6, 0x16a34a);
      b.box(-4.1, 2.4, 2.95, 0.45, 0.65, 0.45, 0xfacc15); // golden cacao pod!
      return true;
    }

    // ==========================================
    // ST. KITTS & NEVIS (7)
    // ==========================================
    case 'knbrimstonehill': {
      // UNESCO Brimstone Hill Fortress ("Gibraltar of the West Indies") — black volcanic stone citadel 244 m above the sea!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x0284c7); // Caribbean horizon
      // Steep emerald volcanic hill rising beneath the impregnable fortress!
      b.box(0, 0.55, -1.8, 11.4, 2.6, 7.4, 0x15803d);
      b.box(0, 3.15, -1.8, 9.6, 1.4, 6.2, 0x166534);
      // Imposing Fort George polygonal citadel built from dark hand-cut volcanic stone with white lime mortar!
      b.box(0, 4.55, -1.8, 8.2, 3.0, 5.2, 0x44403c);
      b.box(0, 7.55, -1.8, 8.4, 0.4, 5.4, 0xe7dcc8); // crisp white limestone coping!
      // Star-shaped corner bastions & British red-roofed officers' barrack!
      b.corners(3.8, 4.55, 1.8, 3.4, 1.8, 0x57534e);
      b.box(0, 7.55, -2.4, 4.0, 1.6, 2.2, 0xf8fafc);
      b.box(0, 9.15, -2.4, 4.3, 0.65, 2.5, 0xb91c1c);
      return true;
    }

    case 'knnevispeak': {
      // Iconic 985 m symmetrical volcanic cone of Nevis Peak permanently crowned in a dramatic floating white cloud cap!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Sparkling Nevis channel
      // Lush emerald island skirt & symmetrical rainforest stratovolcano rising smoothly to the clouds!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.6 + i * 1.25, 0, 10.6 - i * 1.55, 1.3, 9.6 - i * 1.35, i % 2 === 0 ? 0x15803d : 0x16a34a);
      }
      // Iconic fluffy white cloud halo ("Nuestra Señora de las Nieves" — Our Lady of the Snows!) crowning the summit!
      b.box(0, 7.8, 0, 5.6, 1.4, 4.8, 0xffffff, { opacity: 0.86 });
      b.box(-1.6, 8.6, 0.6, 3.2, 1.1, 3.0, 0xf8fafc, { opacity: 0.82 });
      b.box(1.8, 8.4, -0.4, 3.0, 1.0, 2.8, 0xf1f5f9, { opacity: 0.8 });
      return true;
    }

    case 'kntimothyhill': {
      // Jaw-dropping narrow green peninsula of Timothy Hill where the deep Atlantic meets the calm turquoise Caribbean!
      b.box(-3.6, 0, 0, 5.8, 0.55, 11.8, 0x0369a1); // Deep crashing Atlantic Ocean (left)
      b.box(3.6, 0, 0, 5.8, 0.55, 11.8, 0x06b6d4); // Calm glassy Caribbean Sea (right)
      // Dramatic slender emerald-and-golden sand isthmus ribboning down the center!
      b.box(0, 0.55, 0, 3.2, 0.7, 11.2, 0xfde68a);
      b.box(0, 1.25, -3.4, 4.4, 2.6, 4.4, 0x15803d); // Timothy Hill emerald summit overlook!
      b.box(0, 1.25, 3.4, 4.0, 1.8, 4.2, 0x16a34a); // Southeastern peninsula hills
      // Winding scenic paved coastal road hugging the razor-thin twin-ocean ridge!
      b.box(0, 1.28, 0, 0.9, 0.14, 10.6, 0x334155);
      return true;
    }

    case 'knpinneysbeach': {
      // 6 km golden palm-fringed Pinney's Beach on Nevis — leaning coconut groves, beachfront tiki bars & sunset sail!
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x06b6d4); // Calm turquoise Nevis shore
      b.box(0, 0.55, 2.6, 11.8, 0.16, 5.2, 0x67e8f9, { opacity: 0.72 });
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xfde68a); // Soft golden Pinney's sand
      // Dense grove of swaying tall Nevis coconut palms & colorful Sunshine's beach bar shack!
      for (const px of [-4.6, -2.2, 1.6, 4.4]) {
        b.box(px, 0.65, -2.4, 0.42, 3.8, 0.42, 0x92400e);
        b.box(px, 4.45, -2.4, 2.4, 0.8, 2.4, 0x22c55e);
      }
      b.box(-0.2, 0.65, -3.4, 3.2, 1.8, 2.4, 0xfacc15); // vibrant yellow beach bar!
      b.box(-0.2, 2.45, -3.4, 3.6, 0.8, 2.8, 0xdc2626);
      return true;
    }

    case 'knromneymanor': {
      // Historic 1625 Romney Manor & Wingfield Sugar Estate — 400-year-old giant Saman Rain Tree & Caribelle Batik stone house!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a); // Lush 10-acre botanical gardens
      // Historic stone Wingfield sugar-mill aqueduct & Caribelle Batik manor house!
      b.box(-2.8, 0.6, -2.2, 6.0, 3.2, 4.4, 0xe7dcc8);
      b.box(-2.8, 3.8, -2.2, 6.4, 1.1, 4.8, 0x15803d);
      // Colossal 400-year-old umbrella Saman (Rain) Tree spanning half an acre!
      b.box(3.2, 0.6, 0.8, 1.6, 3.0, 1.6, 0x78350f);
      b.box(3.2, 3.6, 0.8, 6.6, 1.8, 5.8, 0x15803d);
      b.box(3.2, 5.4, 0.8, 4.6, 1.1, 4.2, 0x22c55e);
      // Hanging vibrant hand-dyed Caribbean batik silk banners!
      b.box(-3.6, 1.4, 0.1, 1.2, 1.6, 0.14, 0xec4899);
      b.box(-1.8, 1.4, 0.1, 1.2, 1.6, 0.14, 0x38bdf8);
      return true;
    }

    case 'knbasseterreclock': {
      // Basseterre's iconic 1883 Victorian green cast-iron Berkeley Memorial Clocktower at the heart of The Circus!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x94a3b8); // Circular Basseterre Circus plaza
      b.box(0, 0.6, 0, 8.2, 0.35, 8.2, 0xd6cfc2); // Octagonal fountain plinth
      // Ornate Victorian dark-emerald cast-iron drinking fountain & four-faced Berkeley Clocktower!
      b.box(0, 0.95, 0, 3.4, 2.2, 3.4, 0x065f46);
      b.box(0, 3.15, 0, 2.4, 3.6, 2.4, 0x047857);
      // Four glowing white Victorian clock dials facing every direction!
      b.box(0, 5.4, 1.25, 1.3, 1.3, 0.14, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.5 });
      b.box(0, 5.4, -1.25, 1.3, 1.3, 0.14, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.5 });
      b.box(1.25, 5.4, 0, 0.14, 1.3, 1.3, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.5 });
      b.box(-1.25, 5.4, 0, 0.14, 1.3, 1.3, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.5 });
      // Ornate green cupola dome & gilded weathervane spire!
      b.box(0, 6.75, 0, 2.6, 1.4, 2.6, 0x065f46);
      b.box(0, 8.15, 0, 1.4, 1.2, 1.4, 0x047857);
      b.box(0, 9.35, 0, 0.25, 1.6, 0.25, 0xfacc15);
      return true;
    }

    case 'knblackrocks': {
      // Dramatic pitch-black volcanic basalt lava cliffs & natural arches jutting straight into foaming Atlantic surf!
      b.box(0, 0, 2.4, 13.0, 0.55, 6.8, 0x0369a1); // Foaming Atlantic surf
      b.box(0, 0.55, 0.6, 12.2, 0.45, 2.2, 0xe0f2fe, { opacity: 0.84 }); // dramatic white wave spray!
      // Jagged sculpted pitch-black basalt lava formations from Mount Liamuiga's ancient eruption!
      b.box(0, 0, -2.6, 13.0, 0.65, 6.0, 0x15803d); // Green coastal bluff
      b.box(-3.6, 0.6, 0.6, 3.6, 3.8, 4.2, 0x1c1917);
      b.box(0.6, 0.6, 1.4, 3.2, 4.6, 3.8, 0x292524);
      b.box(4.2, 0.6, 0.4, 3.4, 3.2, 4.0, 0x1e293b);
      b.box(0.6, 5.2, 1.4, 2.2, 0.8, 2.4, 0x16a34a); // hardy green sea-grass cap
      return true;
    }

    // ==========================================
    // ST. VINCENT & THE GRENADINES (7)
    // ==========================================
    case 'vctobagocays': {
      // Crown jewel of the Grenadines — five uninhabited palm cays inside a glowing turquoise Horseshoe Reef with Sea Turtles!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Luminous Tobago Cays Marine Park
      b.box(0, 0.6, 0, 12.0, 0.16, 10.6, 0x67e8f9, { opacity: 0.74 });
      // Three tiny powdery-white palm cays ringed by glowing coral Horseshoe Reef!
      for (const [cx, cz, s] of [[-3.4, -2.2, 1.05], [3.2, -2.0, 1.0], [0, -3.6, 0.9]]) {
        b.box(cx, 0.6, cz, 3.2 * s, 0.55, 2.8 * s, 0xfef3c7);
        b.box(cx, 1.15, cz, 2.0 * s, 0.85, 1.8 * s, 0x16a34a);
      }
      // Protected Green Sea Turtle swimming peacefully in Baradal Turtle Sanctuary!
      b.box(-1.6, 0.85, 2.2, 2.0, 0.6, 1.5, 0x15803d);
      b.box(-0.4, 0.95, 2.2, 0.65, 0.45, 0.55, 0x22c55e);
      // Graceful white sailing yacht anchored in the crystal turquoise lagoon!
      b.box(2.6, 0.78, 2.2, 3.0, 0.55, 1.2, 0xf8fafc);
      b.box(2.6, 2.4, 2.2, 1.8, 2.2, 0.14, 0xffffff);
      return true;
    }

    case 'vcbequiabay': {
      // Enchanting Admiralty Bay of Bequia — emerald amphitheater hills, Belmont Walkway & classic wooden sailboats!
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x0284c7); // Deep turquoise Admiralty Bay
      b.box(0, 0, -3.0, 13.0, 0.65, 5.4, 0xfde68a); // Princess Margaret golden shore
      // Lush forested amphitheater hills framing pastel Port Elizabeth waterfront cottages!
      b.box(0, 0.65, -4.4, 12.4, 3.4, 2.8, 0x15803d);
      b.box(-3.6, 0.65, -2.8, 2.6, 1.8, 2.0, 0xfacc15);
      b.box(0, 0.65, -2.8, 2.6, 2.0, 2.0, 0xf472b6);
      b.box(3.6, 0.65, -2.8, 2.6, 1.8, 2.0, 0x38bdf8);
      // Trio of classic Bequia handcrafted wooden sailboats moored in the calm horseshoe bay!
      for (const [bx, bz] of [[-3.0, 2.4], [0.4, 3.6], [3.6, 1.8]]) {
        b.box(bx, 0.72, bz, 2.2, 0.5, 1.0, 0xf8fafc);
        b.box(bx, 1.22, bz, 0.14, 2.8, 0.14, 0x78350f);
        b.box(bx, 2.4, bz, 1.5, 1.8, 0.12, 0xffffff);
      }
      return true;
    }

    case 'vclasoufriere': {
      // Dramatic 1,234 m La Soufrière Active Volcano on St. Vincent — steep ridged ash crater & steaming lava dome!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Lush volcanic foothills
      // Steep blackened-and-emerald caldera cone walls rising dramatically!
      b.box(0, 0.6, 0, 11.2, 2.8, 10.0, 0x44403c);
      b.box(0, 3.4, -3.6, 9.6, 2.6, 2.2, 0x57534e);
      b.box(0, 3.4, 3.6, 9.6, 2.2, 2.2, 0x57534e);
      b.box(-4.2, 3.4, 0, 2.2, 2.6, 6.2, 0x57534e);
      b.box(4.2, 3.4, 0, 2.2, 2.6, 6.2, 0x57534e);
      // Smoldering dark lava dome & glowing volcanic sulfur vent inside the massive 1.6 km crater!
      b.box(0, 3.4, 0, 4.6, 1.8, 4.2, 0x292524);
      b.box(0, 5.2, 0, 2.0, 0.45, 1.8, 0xea580c, { emissive: 0xf97316, emissiveIntensity: 0.9 });
      b.box(0.4, 6.0, -0.4, 3.2, 1.6, 2.6, 0xe2e8f0, { opacity: 0.78 }); // rising steam cloud!
      return true;
    }

    case 'vcmustique': {
      // Glamorous secluded Macaroni Beach on Mustique — dramatic rolling turquoise surf, white sand & thatched picnic pavilions!
      b.box(0, 0, 2.4, 13.0, 0.55, 6.6, 0x06b6d4); // Sparkling Atlantic-Caribbean surf
      b.box(0, 0.55, 0.6, 12.2, 0.35, 1.6, 0xe0f2fe, { opacity: 0.85 }); // foaming white rollers
      b.box(0, 0, -2.6, 13.0, 0.65, 6.2, 0xffffff); // Powdery pristine Macaroni white sand!
      // Elegant open-sided Mustique timber-and-thatch beach picnic pavilions & lush palms!
      for (const px of [-3.4, 3.4]) {
        b.box(px, 0.65, -3.0, 2.8, 1.8, 2.4, 0x92400e, { opacity: 0.25 });
        b.box(px, 2.45, -3.0, 3.2, 1.1, 2.8, 0xd97706); // iconic chic thatch roof!
      }
      for (const tx of [-0.4, 0.8]) {
        b.box(tx, 0.65, -3.2, 0.42, 3.8, 0.42, 0x78350f);
        b.box(tx, 4.45, -3.2, 2.4, 0.85, 2.4, 0x22c55e);
      }
      return true;
    }

    case 'vcdarkviewfalls': {
      // Dramatic twin-tiered Dark View Falls reached across a swaying hand-lashed bamboo footbridge over the Richmond River!
      b.box(0, 0, 3.4, 13.0, 0.6, 4.8, 0x0d9488); // Emerald river & plunge basin
      // Towering dark-basalt jungle cliff draped in tropical ferns & bamboo groves!
      b.box(0, 0.6, -2.2, 12.2, 6.6, 5.8, 0x44403c);
      b.box(0, 7.2, -2.2, 12.2, 0.9, 5.8, 0x15803d);
      // Tall shimmering white cascade plunging straight down the dark rock cliff!
      b.box(0, 0.7, 0.95, 2.2, 6.7, 0.75, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      // Signature green-gold hand-lashed Bamboo Suspension Bridge spanning the crystal river foreground!
      b.box(0, 1.8, 3.4, 8.6, 0.35, 1.3, 0x84cc16);
      b.box(0, 2.6, 2.8, 8.6, 0.18, 0.18, 0x65a30d); // bamboo railings!
      b.box(0, 2.6, 4.0, 8.6, 0.18, 0.18, 0x65a30d);
      return true;
    }

    case 'vcbotanical': {
      // 1765 St. Vincent Botanical Gardens — oldest botanical garden in the Western Hemisphere & Captain Bligh's Breadfruit Tree!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a); // Lush 1765 tropical garden lawn
      b.box(0, 0.6, 0, 2.2, 0.15, 11.2, 0xe7dcc8); // Sweeping garden walkway
      // Iconic historic 1793 Breadfruit Tree clone planted by Captain William Bligh (HMS Providence)!
      b.box(-3.2, 0.6, -1.6, 1.2, 3.6, 1.2, 0x78350f);
      b.box(-3.2, 4.2, -1.6, 4.6, 2.2, 4.4, 0x15803d);
      b.box(-2.4, 3.8, -0.4, 0.6, 0.6, 0.6, 0x84cc16); // green breadfruit!
      // Ornate Victorian white wooden garden pavilion & rare colorful St. Vincent Amazona Parrot!
      b.box(3.4, 0.6, -1.8, 4.0, 2.6, 3.6, 0xf8fafc);
      b.box(3.4, 3.2, -1.8, 4.4, 1.2, 4.0, 0x15803d);
      b.box(3.4, 4.4, -1.8, 0.9, 1.0, 0.8, 0xfacc15); // rare golden-green St. Vincent Parrot!
      // Bright hibiscus & lotus lily pond in front
      b.box(0, 0.6, 3.2, 4.6, 0.22, 2.8, 0x0ea5e9);
      return true;
    }

    case 'vcwallilabou': {
      // Famous Wallilabou Bay — dramatic volcanic black-sand cove, natural stone arch & Pirates of the Caribbean movie quay!
      b.box(0, 0, 2.4, 13.0, 0.55, 6.6, 0x0284c7); // Deep sheltered pirate cove
      b.box(0, 0, -2.6, 13.0, 0.65, 6.2, 0x292524); // Volcanic dark sand shore
      // Iconic weathered colonial stone-and-timber Port Royal pirate movie piers & tavern set!
      b.box(-3.0, 0.65, -2.4, 4.4, 2.8, 3.4, 0xd6cfc2);
      b.box(-3.0, 3.45, -2.4, 4.8, 1.0, 3.8, 0x78350f);
      b.box(-2.6, 0.9, 1.4, 1.8, 0.3, 4.6, 0x92400e); // wooden pirate jetty!
      // Dramatic natural coastal basalt rock arch on right side of the bay!
      b.box(3.4, 0.6, 0.4, 4.2, 3.8, 2.8, 0x44403c);
      b.box(3.4, 4.4, 0.4, 4.0, 0.7, 2.6, 0x15803d);
      // Classic wooden tall-ship silhouette anchored in the cove!
      b.box(1.4, 0.75, 3.6, 3.6, 0.85, 1.4, 0x78350f);
      b.box(1.4, 1.6, 3.6, 0.18, 3.4, 0.18, 0x451a03);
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
