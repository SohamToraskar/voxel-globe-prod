import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Earth Complete Part 5 (70 models):
// Somalia, South Sudan, Togo, North Korea, Palestine, Timor-Leste, Solomon Islands, Marshall Islands, Kiribati, Nauru
export function buildEarthCompletePart5VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // SOMALIA (7)
    // ==========================================
    case 'solaasgeel': {
      // Laas Geel 5,000-Year Vivid Neolithic Cave Paintings under warm granite shelter overhangs
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd97706); // Warm Somaliland desert sand base
      // Sculpted granite kopje boulders & sweeping overhang shelter
      b.box(-2.8, 0.7, -2.4, 6.2, 5.4, 4.4, 0x9a3412);
      b.box(2.6, 0.7, -2.6, 5.4, 4.8, 4.2, 0xb45309);
      b.box(0.0, 4.6, -0.8, 9.8, 1.5, 4.8, 0xc2410c); // Deep rock overhang roof
      b.box(0.0, 6.1, -1.6, 7.6, 1.2, 3.6, 0x7c2d12);
      // Recessed pale granite cave wall panel with vivid Neolithic cattle & herder pictographs
      b.box(0.0, 1.4, -0.4, 7.4, 3.2, 0.4, 0xfef3c7);
      // Vivid ochre, crimson, white & purple painted ceremonial cattle motifs
      b.box(-2.2, 2.3, -0.15, 1.5, 0.9, 0.16, 0xdc2626, { emissive: 0x991b1b, emissiveIntensity: 0.35 });
      b.box(-2.8, 3.1, -0.15, 0.35, 0.65, 0.16, 0xffffff); // Lyre horns
      b.box(-1.6, 3.1, -0.15, 0.35, 0.65, 0.16, 0xffffff);
      b.box(0.4, 2.2, -0.15, 1.7, 1.0, 0.16, 0x7e22ce, { emissive: 0x6b21a8, emissiveIntensity: 0.35 });
      b.box(0.4, 2.5, -0.1, 0.9, 0.45, 0.12, 0xfacc15); // Ceremonial neck robe
      b.box(2.4, 2.0, -0.15, 0.55, 1.5, 0.16, 0xea580c); // Worshipping herder figure with raised arms
      b.box(2.4, 3.2, -0.15, 1.2, 0.28, 0.16, 0xea580c);
      // Acacia desert shrubs & sandy walkway
      b.box(-4.6, 0.7, 3.0, 0.4, 1.3, 0.4, 0x78350f);
      b.box(-4.6, 2.0, 3.0, 2.2, 0.55, 1.8, 0x4d7c0f);
      b.box(4.6, 0.7, 3.4, 0.4, 1.1, 0.4, 0x78350f);
      b.box(4.6, 1.8, 3.4, 1.9, 0.5, 1.6, 0x65a30d);
      return true;
    }

    case 'solidobeach': {
      // Mogadishu Lido White Beach — powdery white Indian Ocean crescent, turquoise surf & whitewashed promenade
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      b.box(0, 0.55, 2.4, 13.0, 0.25, 6.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      // White surf foam line & powdery coral-white sand beach
      b.box(0, 0.78, -0.4, 13.0, 0.14, 0.7, 0xf8fafc);
      b.box(0, 0.65, -3.2, 13.0, 0.5, 5.2, 0xfef9c3);
      // Whitewashed coastal cafes & arched colonnade along Lido promenade
      b.box(-3.8, 1.15, -4.4, 3.4, 1.8, 2.2, 0xf8fafc);
      b.box(-3.8, 2.95, -4.4, 3.6, 0.35, 2.4, 0x0ea5e9);
      b.box(3.4, 1.15, -4.3, 3.6, 2.0, 2.2, 0xf1f5f9);
      b.box(3.4, 3.15, -4.3, 3.8, 0.35, 2.4, 0xf97316);
      // Colorful wooden fishing boats resting on shore & sailing on Indian Ocean
      b.box(-1.6, 0.9, 1.8, 2.2, 0.45, 0.85, 0x2563eb);
      b.box(-1.6, 1.35, 1.8, 0.16, 1.9, 0.16, 0x78350f);
      b.box(-1.0, 2.1, 1.8, 1.2, 1.1, 0.12, 0xf8fafc);
      b.box(2.8, 1.15, -1.5, 1.8, 0.4, 0.75, 0xef4444);
      // Leaning coastal coconut palms
      for (const px of [-5.2, 0.4, 5.4]) {
        b.box(px, 1.15, -2.5, 0.35, 2.4, 0.35, 0x92400e);
        b.box(px, 3.55, -2.5, 2.0, 0.5, 2.0, 0x16a34a);
      }
      return true;
    }

    case 'soarbaarukun': {
      // Arba'a Rukun & Shangani Historic Mosque (1269 CE) — white coral-stone Swahili-Somali sanctuary & cylindrical minaret
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xe7e5e4);
      // Coral-rag stone courtyard walls & stepped entry
      b.box(0, 0.65, 0.6, 10.2, 0.55, 8.8, 0xf5f5f4);
      // Main whitewashed prayer hall with iconic four central pillars visible through arched arcade
      b.box(0, 1.2, -1.0, 7.6, 3.8, 5.4, 0xfafaf9);
      b.box(0, 5.0, -1.0, 8.0, 0.45, 5.8, 0xd6d3d1);
      // Pointed Swahili coral-stone arches along front facade
      for (const ax of [-2.4, -0.8, 0.8, 2.4]) {
        b.box(ax, 1.2, 1.75, 0.95, 2.4, 0.3, 0x334155);
        b.box(ax, 3.4, 1.75, 0.65, 0.55, 0.3, 0x334155);
      }
      // Signature white ribbed coral dome & tall cylindrical Shangani minaret
      b.box(0, 5.45, -1.0, 3.2, 1.3, 3.2, 0xf8fafc);
      b.box(0, 6.75, -1.0, 1.9, 0.9, 1.9, 0xffffff);
      b.box(0, 7.65, -1.0, 0.25, 0.75, 0.25, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      // Tapered cylindrical minaret on the east corner
      b.box(4.6, 1.2, 1.6, 1.9, 6.4, 1.9, 0xf8fafc);
      b.box(4.6, 7.6, 1.6, 2.2, 0.45, 2.2, 0x0d9488); // Turquoise balcony band
      b.box(4.6, 8.05, 1.6, 1.3, 1.4, 1.3, 0xffffff);
      b.box(4.6, 9.45, 1.6, 0.25, 0.8, 0.25, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      return true;
    }

    case 'soberberaport': {
      // Berbera Ottoman Port & Reef — historic coral-limestone arcaded quay, lighthouse, dhow & Red Sea coral reef
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.25 });
      // Underwater vibrant coral reef shelf
      b.box(-3.6, 0.45, 3.4, 4.4, 0.35, 3.4, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.3 });
      b.box(-4.2, 0.75, 3.6, 1.1, 0.55, 1.1, 0xf43f5e); // Pink reef coral
      b.box(-2.6, 0.75, 3.0, 1.2, 0.45, 1.0, 0xf59e0b); // Amber brain coral
      // Historic Ottoman coral-stone sea wall & pier
      b.box(0, 0.6, -2.8, 12.6, 1.2, 5.4, 0xd6d3d1);
      b.box(1.8, 0.6, 1.6, 2.4, 1.0, 4.6, 0xa8a29e); // Stone jetty
      // Ottoman customhouse & arcaded merchants' quarter
      b.box(-2.4, 1.8, -3.2, 5.4, 2.8, 3.0, 0xfef3c7);
      b.box(-2.4, 4.6, -3.2, 5.7, 0.45, 3.3, 0xb45309);
      for (const wx of [-4.0, -2.4, -0.8]) {
        b.box(wx, 2.3, -1.65, 0.85, 1.6, 0.2, 0x78350f);
      }
      // Red-and-white Gulf of Aden lighthouse at pier head
      b.box(1.8, 1.6, 3.1, 1.4, 4.2, 1.4, 0xf8fafc);
      b.box(1.8, 3.4, 3.1, 1.46, 0.9, 1.46, 0xdc2626);
      b.box(1.8, 5.8, 3.1, 1.0, 0.9, 1.0, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.8 });
      // Traditional lateen-sail Arabian dhow anchored beside pier
      b.box(4.6, 0.75, 1.4, 1.3, 0.6, 3.2, 0x92400e);
      b.box(4.6, 1.35, 1.4, 0.18, 3.0, 0.18, 0x78350f);
      b.box(4.6, 2.9, 1.7, 0.14, 1.8, 2.2, 0xfef9c3);
      return true;
    }

    case 'socalmadow': {
      // Cal Madow Frankincense Mountains — misty 2,400m limestone escarpment with gnarled Boswellia frankincense trees & resin
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x78716c);
      // Stepped pale-limestone escarpment rising to misty green juniper plateau
      b.box(-2.2, 0.65, -2.6, 7.8, 3.2, 5.6, 0xa8a29e);
      b.box(-2.6, 3.85, -3.0, 5.8, 3.0, 4.2, 0x78716c);
      b.box(-2.6, 6.85, -3.0, 6.0, 0.75, 4.4, 0x15803d); // Cloud-forest plateau crest
      b.box(3.4, 0.65, -1.8, 4.8, 2.6, 5.0, 0xb45309);
      b.box(3.4, 3.25, -1.8, 5.0, 0.6, 5.2, 0x4d7c0f);
      // Gnarled Boswellia sacra frankincense trees clinging to cliffs with golden resin tears
      for (const [tx, ty, tz] of [[-4.0, 7.6, -2.2], [-1.2, 7.6, -2.8], [3.2, 3.85, -1.2], [-0.4, 0.65, 2.6], [3.8, 0.65, 2.8]] as [number, number, number][]) {
        b.box(tx, ty, tz, 0.45, 1.4, 0.45, 0x92400e);
        b.box(tx, ty + 1.4, tz, 1.8, 0.75, 1.8, 0x166534);
        b.box(tx + 0.25, ty + 0.7, tz + 0.25, 0.25, 0.3, 0.25, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Drifting mountain cloud mist ribbon over the escarpment
      b.box(-1.6, 8.6, -1.0, 5.4, 0.55, 2.2, 0xf1f5f9, { opacity: 0.72 });
      return true;
    }

    case 'sogezirasalt': {
      // Gezira Beach Salt Flats — pink & turquoise evaporation salt pans beside Indian Ocean dunes and white salt pyramids
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xfde68a);
      // Indian Ocean shoreline strip on front edge
      b.box(0, 0.6, 4.4, 13.0, 0.25, 2.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      // Geometric artisanal salt evaporation pans (rose pink, turquoise, white brine)
      b.box(-3.6, 0.65, -0.6, 4.2, 0.22, 4.6, 0xf9a8d4, { emissive: 0xf472b6, emissiveIntensity: 0.25 });
      b.box(1.4, 0.65, -0.6, 4.2, 0.22, 4.6, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.25 });
      b.box(-1.1, 0.65, -4.0, 9.2, 0.22, 2.2, 0xfef9c3);
      // Clay dividing bunds between pans
      b.box(-1.1, 0.7, -0.6, 0.55, 0.45, 5.2, 0xd6d3d1);
      b.box(3.8, 0.7, -0.6, 0.55, 0.45, 5.2, 0xd6d3d1);
      // Sparkling harvested conical white salt pyramids stacked along the dikes
      for (const [sx, sz] of [[-4.4, -3.6], [-2.2, -3.6], [0.2, -3.6], [4.8, -1.6], [4.8, 1.0]] as [number, number][]) {
        b.box(sx, 0.9, sz, 1.5, 0.7, 1.5, 0xf8fafc);
        b.box(sx, 1.6, sz, 1.0, 0.6, 1.0, 0xffffff);
        b.box(sx, 2.2, sz, 0.5, 0.45, 0.5, 0xffffff);
      }
      return true;
    }

    case 'sobosasocliffs': {
      // Bosaso Red Sea Cliffs — ochre terraced Golis canyon cliffs plunging into deep Gulf of Aden azure waters
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Sun-baked ochre and terracotta coastal cliffs rising abruptly behind the bay
      b.box(-2.4, 0.6, -2.6, 8.2, 3.4, 5.4, 0xd97706);
      b.box(-3.0, 4.0, -3.2, 6.4, 2.8, 4.0, 0xb45309);
      b.box(-3.2, 6.8, -3.4, 4.4, 1.5, 2.8, 0x92400e);
      b.box(3.6, 0.6, -2.8, 4.4, 4.4, 4.6, 0xc2410c);
      b.box(3.8, 5.0, -3.0, 2.8, 2.0, 3.0, 0x9a3412);
      // Golden sand cove & turquoise shallow shelf
      b.box(0.4, 0.65, 1.2, 8.6, 0.25, 3.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      b.box(0.2, 0.72, -0.3, 6.2, 0.3, 1.4, 0xfde68a);
      // White maritime watchtower & fishing skiff in the Gulf of Aden
      b.box(3.8, 7.0, -3.0, 1.1, 1.8, 1.1, 0xf8fafc);
      b.box(3.8, 8.8, -3.0, 1.3, 0.35, 1.3, 0x0ea5e9);
      b.box(-1.6, 0.85, 3.2, 2.1, 0.45, 0.85, 0xf8fafc);
      b.box(-1.6, 1.3, 3.2, 0.8, 0.35, 0.6, 0xea580c);
      return true;
    }

    // ==========================================
    // SOUTH SUDAN (7)
    // ==========================================
    case 'sssudd': {
      // Sudd Vast Nile Papyrus Wetlands — emerald labyrinth of floating papyrus channels, shoebill stork & fishing canoe
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Winding White Nile turquoise water channels woven between floating papyrus islands
      b.box(0, 0.6, 0, 12.6, 0.2, 11.4, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.25 });
      // Lush floating papyrus sedge mats
      b.box(-3.6, 0.8, -2.4, 4.8, 0.55, 5.2, 0x15803d);
      b.box(3.4, 0.8, 2.2, 5.0, 0.55, 5.2, 0x16a34a);
      b.box(3.6, 0.8, -3.4, 4.0, 0.55, 3.4, 0x4d7c0f);
      b.box(-3.8, 0.8, 3.4, 3.8, 0.55, 3.2, 0x22c55e);
      // Tall golden-crowned papyrus reed clusters
      for (const [rx, rz] of [[-4.8, -3.0], [-2.6, -1.6], [3.6, 2.4], [4.8, 0.8], [3.4, -3.4], [-4.2, 3.4]] as [number, number][]) {
        b.box(rx, 1.35, rz, 0.3, 1.8, 0.3, 0x166534);
        b.box(rx, 3.15, rz, 1.1, 0.55, 1.1, 0x84cc16);
      }
      // Iconic slate-blue Shoebill stork standing on a papyrus tussock
      b.box(-2.2, 1.35, -3.2, 0.55, 1.5, 0.55, 0x64748b);
      b.box(-2.2, 2.85, -3.0, 0.65, 0.55, 0.9, 0x94a3b8);
      b.box(-2.2, 2.8, -2.4, 0.45, 0.35, 0.7, 0xd97706); // Distinctive broad bill
      // Dugout wooden fishing canoe gliding down the central Nile channel
      b.box(0.0, 0.82, 0.4, 0.9, 0.4, 3.2, 0x78350f);
      b.box(0.0, 1.22, 0.2, 0.55, 0.95, 0.55, 0xfef3c7);
      return true;
    }

    case 'ssbomanational': {
      // Boma National Park White-Eared Kob Migration — golden savanna plain crossed by vast running antelope herds & flat-top acacias
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706);
      b.box(0, 0.65, 0, 12.6, 0.25, 11.4, 0xeab308); // Sunlit golden savanna grass
      // Winding seasonal watering stream
      b.box(0.2, 0.85, 2.8, 12.2, 0.14, 1.9, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      // Dramatic Boma highland escarpment hills on the northern horizon
      b.box(-3.2, 0.9, -3.8, 5.6, 2.6, 3.2, 0x92400e);
      b.box(2.8, 0.9, -4.0, 5.2, 2.1, 2.8, 0xa16207);
      // Iconic umbrella acacia trees framing the migration corridor
      for (const [ax, az] of [[-4.8, -0.6], [4.6, -1.0]] as [number, number][]) {
        b.box(ax, 0.9, az, 0.45, 2.4, 0.45, 0x78350f);
        b.box(ax, 3.3, az, 3.0, 0.55, 2.6, 0x15803d);
      }
      // Great migration herd of white-eared kob antelope bounding across the plains
      for (const [kx, kz] of [[-3.2, 1.0], [-1.6, 0.2], [0.0, 0.9], [1.6, 0.0], [3.0, 0.8], [-0.8, -1.6], [1.2, -1.4]] as [number, number][]) {
        b.box(kx, 0.9, kz, 0.95, 0.65, 0.42, 0x9a3412); // Chestnut body
        b.box(kx + 0.45, 1.45, kz, 0.36, 0.55, 0.32, 0xf8fafc); // White throat & ear patch
        b.box(kx + 0.48, 2.0, kz, 0.18, 0.55, 0.38, 0x292524); // Curved lyre horns
      }
      return true;
    }

    case 'ssbandingilo': {
      // Bandingilo Savanna Plains — termite cathedral mounds, watering hole & golden marshland wildlife sanctuary
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xca8a04);
      // Central sparkling watering pan surrounded by green sedge ring
      b.box(0.0, 0.65, 0.6, 5.8, 0.22, 4.4, 0x15803d);
      b.box(0.0, 0.82, 0.6, 4.2, 0.14, 3.0, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.32 });
      // Sculpted red-clay cathedral termite mounds characteristic of South Sudan's plains
      for (const [mx, mz, mh] of [[-4.4, -2.6, 3.4], [4.2, -2.2, 2.9], [-4.6, 2.8, 2.2]] as [number, number, number][]) {
        b.box(mx, 0.65, mz, 1.8, mh * 0.55, 1.8, 0xb45309);
        b.box(mx, 0.65 + mh * 0.55, mz, 1.1, mh * 0.45, 1.1, 0xc2410c);
        b.box(mx, 0.65 + mh, mz, 0.55, 0.65, 0.55, 0x9a3412);
      }
      // Graceful Nubian giraffes browsing beside tall acacia trees
      b.box(3.8, 0.65, 2.6, 0.42, 2.6, 0.42, 0x78350f);
      b.box(3.8, 3.25, 2.6, 2.8, 0.6, 2.4, 0x16a34a);
      b.box(2.0, 0.65, 2.2, 0.85, 1.1, 0.45, 0xf59e0b);
      b.box(2.3, 1.75, 2.2, 0.35, 1.7, 0.35, 0xd97706); // Long giraffe neck
      b.box(2.45, 3.45, 2.2, 0.55, 0.35, 0.35, 0xf59e0b);
      return true;
    }

    case 'ssnimulerapids': {
      // Nimule White Nile Fula Rapids — roaring white-water Nile gorge framed by granite boulders & river elephants
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Granite gorge walls funneling the White Nile
      b.box(-4.4, 0.65, -0.4, 3.8, 3.2, 10.6, 0x78716c);
      b.box(-4.4, 3.85, -0.4, 4.0, 0.65, 10.8, 0x16a34a);
      b.box(4.4, 0.65, -0.4, 3.8, 3.0, 10.6, 0x57534e);
      b.box(4.4, 3.65, -0.4, 4.0, 0.65, 10.8, 0x15803d);
      // Stepped roaring Fula Rapids dropping down the center channel
      b.box(0, 1.8, -3.6, 4.8, 0.6, 3.4, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.3 });
      b.box(0, 1.2, -0.6, 4.8, 0.7, 2.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      b.box(0, 0.8, 2.8, 5.2, 0.55, 4.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      // White frothy rapids crests & mid-stream granite boulders
      b.box(-0.9, 1.85, -1.6, 1.8, 0.35, 0.9, 0xf8fafc);
      b.box(1.0, 1.45, 0.6, 1.9, 0.35, 1.0, 0xf0f9ff);
      b.box(-0.2, 1.2, 1.8, 1.2, 1.0, 1.2, 0x57534e);
      // Savanna elephant drinking on the grassy riverbank ledge
      b.box(-3.6, 4.5, 2.0, 1.5, 1.2, 0.95, 0x64748b);
      b.box(-2.7, 4.8, 2.0, 0.65, 0.75, 0.75, 0x64748b);
      b.box(-2.3, 4.4, 2.0, 0.25, 0.7, 0.25, 0x64748b);
      b.box(-2.4, 4.7, 2.3, 0.45, 0.16, 0.16, 0xfef9c3);
      return true;
    }

    case 'sskinyeti': {
      // Mount Kinyeti Imatong Peaks (3,187 m) — South Sudan's highest emerald-forested alpine massif & cloud summit
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Multi-tiered Imatong montane rainforest foothills
      b.box(0, 0.65, -0.6, 10.6, 2.4, 9.2, 0x15803d);
      b.box(-0.4, 3.05, -1.0, 8.0, 2.4, 7.0, 0x4d7c0f);
      // Exposed granite summit ridge & rocky 3,187 m Kinyeti peak
      b.box(-0.6, 5.45, -1.2, 5.2, 2.4, 4.6, 0x78716c);
      b.box(-0.6, 7.85, -1.2, 2.8, 1.8, 2.6, 0x94a3b8);
      b.box(-0.6, 9.65, -1.2, 1.0, 0.65, 1.0, 0xe2e8f0);
      // Sparkling mountain stream cascading down the southern flank
      b.box(1.4, 1.2, 2.6, 0.85, 4.2, 0.5, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      b.box(1.6, 0.72, 4.2, 2.6, 0.22, 2.0, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      // Misty cloud halo floating around the upper Imatong slopes
      b.box(-3.4, 7.0, 0.8, 3.8, 0.6, 2.0, 0xf8fafc, { opacity: 0.75 });
      b.box(3.2, 6.2, -2.4, 3.4, 0.55, 1.8, 0xf1f5f9, { opacity: 0.72 });
      return true;
    }

    case 'ssjubabridge': {
      // Juba Freedom Bridge & White Nile — gleaming modern cable-stayed twin-pylon bridge spanning the wide Bahr al-Jabal Nile
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Lush green Juba riverbanks on east and west sides
      b.box(-5.3, 0.6, 0, 2.4, 0.8, 11.4, 0x15803d);
      b.box(5.3, 0.6, 0, 2.4, 0.8, 11.4, 0x16a34a);
      // Elevated sleek grey-and-white roadway deck spanning the White Nile
      b.box(0, 2.4, 0, 12.8, 0.55, 2.6, 0x475569);
      b.box(0, 2.95, 0, 12.8, 0.1, 0.22, 0xfacc15); // Center road line
      // Two soaring white concrete A-frame cable-stayed pylons
      for (const px of [-2.8, 2.8]) {
        b.box(px, 0.6, -1.2, 0.65, 6.8, 0.65, 0xf8fafc);
        b.box(px, 0.6, 1.2, 0.65, 6.8, 0.65, 0xf8fafc);
        b.box(px, 7.1, 0, 0.7, 0.6, 3.0, 0xf8fafc);
        b.box(px, 7.7, 0, 0.5, 0.6, 0.5, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.6 });
        // Fan of bright stay cables anchoring deck to pylon crown
        for (const dx of [-1.4, -0.7, 0.7, 1.4]) {
          b.box(px + dx, 4.7, -1.1, 0.14, 3.4, 0.14, 0xe2e8f0);
          b.box(px + dx, 4.7, 1.1, 0.14, 3.4, 0.14, 0xe2e8f0);
        }
      }
      // Nile river barge gliding beneath the central span
      b.box(0, 0.72, 3.2, 1.2, 0.45, 2.6, 0xd97706);
      b.box(0, 1.17, 2.8, 0.9, 0.5, 0.8, 0xf8fafc);
      return true;
    }

    case 'sswaucathedral': {
      // Wau Colonial Cathedral (St. Mary Help of Christians, 1956) — red-brick Romanesque basilica with twin belfry towers
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706);
      b.box(0, 0.65, 0.4, 10.6, 0.45, 9.2, 0xfef3c7); // Warm laterite stone plaza
      // Red-brick basilica nave & terracotta pitched roof
      b.box(0, 1.1, -0.8, 6.8, 3.6, 6.8, 0xb91c1c);
      b.box(0, 4.7, -0.8, 7.2, 0.7, 7.2, 0x991b1b);
      b.box(0, 5.4, -0.8, 5.2, 0.65, 6.8, 0x7f1d1d);
      // Cream-trimmed arched portico & rose window on the grand facade
      b.box(0, 1.1, 2.75, 4.2, 2.8, 0.55, 0xfef3c7);
      b.box(0, 1.1, 3.0, 1.4, 2.0, 0.25, 0x451a03);
      b.box(0, 4.1, 2.65, 1.3, 1.3, 0.25, 0xfde047, { emissive: 0xfacc15, emissiveIntensity: 0.45 });
      // Twin symmetrical red-brick Romanesque bell towers with cream arches & golden crosses
      for (const tx of [-3.4, 3.4]) {
        b.box(tx, 1.1, 2.2, 2.0, 6.2, 2.0, 0xb91c1c);
        b.box(tx, 5.8, 2.2, 2.15, 0.9, 2.15, 0xfef3c7);
        b.box(tx, 7.3, 2.2, 1.5, 1.4, 1.5, 0x7f1d1d);
        b.box(tx, 8.7, 2.2, 0.22, 1.0, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
        b.box(tx, 9.2, 2.2, 0.7, 0.2, 0.2, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      }
      return true;
    }

    // ==========================================
    // TOGO (7)
    // ==========================================
    case 'tgkoutammakou': {
      // Koutammakou UNESCO Takienta Mud Tower-Houses — sculpted two-story Batammariba earthen fortresses with conical thatched granary roofs
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xca8a04);
      // Warm terracotta courtyard compound wall linking the cylindrical mud towers
      b.box(0, 0.65, 0.2, 8.6, 2.4, 7.2, 0xc2410c);
      b.box(0, 3.05, 0.2, 8.8, 0.35, 7.4, 0xd97706); // Upper flat mud terrace floor
      // Four iconic sculptural cylindrical mud granary towers with pointed straw hats
      for (const [tx, tz, th] of [[-3.4, -2.4, 4.4], [3.4, -2.4, 4.6], [-3.4, 2.6, 3.9], [3.4, 2.6, 4.1]] as [number, number, number][]) {
        b.box(tx, 0.65, tz, 2.3, th, 2.3, 0xb45309);
        b.box(tx, 0.65 + th, tz, 2.7, 0.75, 2.7, 0xeab308); // Conical straw thatch eave
        b.box(tx, 1.4 + th, tz, 1.8, 0.8, 1.8, 0xca8a04);
        b.box(tx, 2.2 + th, tz, 0.9, 0.7, 0.9, 0xa16207);
      }
      // Sculpted earthen entrance portal & ancestral shrines in front
      b.box(0, 0.65, 3.9, 1.5, 1.7, 0.6, 0x451a03);
      b.box(-1.6, 0.65, 4.6, 0.75, 1.2, 0.75, 0x9a3412);
      b.box(1.6, 0.65, 4.6, 0.75, 1.2, 0.75, 0x9a3412);
      // Baobab tree overlooking the UNESCO landscape
      b.box(-5.2, 0.65, -4.0, 1.1, 2.6, 1.1, 0x78716c);
      b.box(-5.2, 3.25, -4.0, 2.8, 1.1, 2.6, 0x15803d);
      return true;
    }

    case 'tglomemonument': {
      // Lomé Grand Marché & Independence Monument — iconic soaring white concrete monument silhouette in manicured palm gardens
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Circular stone plaza & stepped reflection pool
      b.box(0, 0.65, 0, 9.6, 0.35, 8.8, 0xe2e8f0);
      b.box(0, 1.0, 2.6, 5.4, 0.25, 2.0, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      // Stepped white marble dais & dramatic tapered white concrete Independence Monument
      b.box(0, 1.0, -0.6, 5.2, 0.8, 4.6, 0xf1f5f9);
      b.box(-1.1, 1.8, -0.6, 1.2, 6.2, 1.5, 0xf8fafc); // Left wing pylon
      b.box(1.1, 1.8, -0.6, 1.2, 6.2, 1.5, 0xf8fafc); // Right wing pylon
      b.box(0, 7.6, -0.6, 3.4, 0.75, 1.5, 0xf8fafc); // Crown arch
      // Golden human silhouette freed from chains inside the central cutout + eternal flame
      b.box(0, 2.4, -0.6, 0.75, 3.2, 0.55, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      b.box(0, 8.35, -0.6, 0.65, 0.9, 0.65, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.8 });
      // Vibrant Grand Marché textile market stalls flanking the plaza
      b.box(-4.8, 1.0, 2.6, 2.0, 1.5, 2.0, 0xdc2626);
      b.box(4.8, 1.0, 2.6, 2.0, 1.5, 2.0, 0xeab308);
      return true;
    }

    case 'tglaketogo': {
      // Lake Togo & Togoville Pirogues — calm shimmering lagoon, wooden pole-punted pirogues & historic Togoville cathedral shore
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.28 });
      b.box(0, 0.6, 1.2, 12.6, 0.18, 8.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.25 });
      // Palm-fringed Togoville northern shoreline & historic twin-tower white church
      b.box(0, 0.6, -3.6, 12.8, 0.9, 4.2, 0x15803d);
      b.box(-1.6, 1.5, -4.0, 4.2, 2.2, 2.4, 0xf8fafc);
      b.box(-1.6, 3.7, -4.0, 4.5, 0.45, 2.7, 0xdc2626); // Red roof
      b.box(-3.2, 1.5, -3.2, 1.1, 3.6, 1.1, 0xf8fafc);
      b.box(0.0, 1.5, -3.2, 1.1, 3.6, 1.1, 0xf8fafc);
      // Swaying coconut palms along the Togoville landing
      for (const px of [-5.2, 2.4, 4.6]) {
        b.box(px, 1.5, -2.6, 0.35, 2.3, 0.35, 0x78350f);
        b.box(px, 3.8, -2.6, 1.9, 0.55, 1.9, 0x22c55e);
      }
      // Colorful painted wooden pirogue canoes poled across Lake Togo
      for (const [cx, cz, col] of [[-2.6, 1.4, 0xd97706], [1.8, 2.6, 0x2563eb], [3.6, 0.2, 0xef4444]] as [number, number, number][]) {
        b.box(cx, 0.8, cz, 3.0, 0.45, 0.9, col);
        b.box(cx + 0.8, 1.25, cz, 0.14, 2.1, 0.14, 0x92400e); // Bamboo punting pole
      }
      return true;
    }

    case 'tgwomefalls': {
      // Kpalimé Cascade de Womé Waterfall — lush tropical jungle amphitheater, emerald plunge pool & soaring twin veil cascade
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Moss-draped dark basalt canyon cliffs
      b.box(-4.2, 0.65, -2.2, 4.2, 5.8, 6.2, 0x44403c);
      b.box(4.2, 0.65, -2.2, 4.2, 5.6, 6.2, 0x57534e);
      b.box(0, 0.65, -3.8, 5.2, 6.2, 3.2, 0x292524);
      // Dense tropical rainforest canopy crowning the cliff rim
      b.box(-4.2, 6.45, -2.2, 4.5, 1.1, 6.5, 0x15803d);
      b.box(4.2, 6.25, -2.2, 4.5, 1.1, 6.5, 0x16a34a);
      b.box(0, 6.85, -3.8, 5.5, 1.0, 3.5, 0x166534);
      // Sparkling white Cascade de Womé curtain plunging into an aquamarine pool
      b.box(-0.7, 0.9, -2.0, 1.2, 5.8, 0.5, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.55 });
      b.box(0.8, 0.9, -2.0, 1.1, 5.8, 0.5, 0xf0f9ff, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      b.box(0, 0.65, 1.4, 6.2, 0.35, 6.0, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.38 });
      b.box(0, 1.0, -1.3, 3.4, 0.32, 1.4, 0xf8fafc); // Foaming mist pool
      return true;
    }

    case 'tgmountagou': {
      // Mount Agou Green Peak (986 m) — Togo's highest misty rainforest summit crowned by its iconic hilltop radio tower
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Lush coffee & cocoa forested volcanic tiers climbing to the summit
      b.box(0, 0.65, -0.4, 10.6, 2.1, 9.2, 0x16a34a);
      b.box(0, 2.75, -0.6, 8.2, 2.1, 7.0, 0x15803d);
      b.box(0, 4.85, -0.8, 5.4, 2.0, 4.8, 0x166534);
      b.box(0, 6.85, -0.8, 3.2, 1.2, 3.0, 0x4d7c0f);
      // Iconic red-and-white summit communications mast crowning Mount Agou
      b.box(0, 8.05, -0.8, 0.55, 1.3, 0.55, 0xdc2626);
      b.box(0, 9.35, -0.8, 0.4, 1.2, 0.4, 0xf8fafc);
      b.box(0, 10.55, -0.8, 0.25, 0.9, 0.25, 0xef4444, { emissive: 0xef4444, emissiveIntensity: 0.7 });
      // Winding mountain trail & mist ribbon
      b.box(-2.4, 2.8, 2.8, 4.2, 0.2, 1.0, 0xd97706);
      b.box(3.4, 6.2, 0.8, 3.4, 0.5, 1.8, 0xf8fafc, { opacity: 0.72 });
      return true;
    }

    case 'tgfazaoforest': {
      // Fazao-Malfakassa Forest — Togo's premier protected highland jungle, rocky cliffs, cascading brook & forest elephant
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Rugged Fazao mountain ridge rising behind the valley
      b.box(-2.6, 0.65, -3.2, 6.6, 4.2, 4.4, 0x57534e);
      b.box(-2.6, 4.85, -3.2, 6.8, 0.9, 4.6, 0x15803d);
      b.box(3.2, 0.65, -3.0, 4.8, 3.4, 4.2, 0x44403c);
      b.box(3.2, 4.05, -3.0, 5.0, 0.85, 4.4, 0x16a34a);
      // Clear forest river winding across the valley floor
      b.box(0.4, 0.68, 1.6, 12.2, 0.16, 2.0, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      // Towering mahogany & kapok rainforest trees
      for (const [tx, tz] of [[-4.8, 3.4], [-1.8, 3.8], [3.6, 3.6], [5.0, -0.2]] as [number, number][]) {
        b.box(tx, 0.65, tz, 0.55, 2.4, 0.55, 0x78350f);
        b.box(tx, 3.05, tz, 2.4, 1.3, 2.4, 0x166534);
      }
      // West African forest elephant stepping beside the clear creek
      b.box(0.4, 0.85, -0.4, 1.6, 1.25, 1.0, 0x64748b);
      b.box(1.3, 1.15, -0.4, 0.7, 0.8, 0.8, 0x64748b);
      b.box(1.75, 0.75, -0.4, 0.25, 0.75, 0.25, 0x64748b);
      return true;
    }

    case 'tganehocoast': {
      // Aného Twin-Water Coast — dramatic golden sandspit separating the tranquil lagoon from Atlantic surf & colonial pastel houses
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1, { emissive: 0x0284c7, emissiveIntensity: 0.26 });
      // Tranquil emerald-turquoise coastal lagoon behind the spit
      b.box(0, 0.6, -3.4, 12.8, 0.22, 4.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.32 });
      // Narrow golden Aného barrier sandbar dividing lagoon and ocean
      b.box(0, 0.65, 0.2, 12.8, 0.55, 3.2, 0xfde68a);
      // Atlantic white breaking surf along the southern shore
      b.box(0, 0.72, 2.2, 12.8, 0.14, 0.75, 0xf8fafc);
      // Historic German-colonial pastel buildings & whitewashed bridge at the river mouth
      b.box(-3.6, 1.2, 0.0, 2.6, 1.7, 1.8, 0xfef3c7);
      b.box(-3.6, 2.9, 0.0, 2.8, 0.4, 2.0, 0xb91c1c);
      b.box(2.8, 1.2, 0.2, 2.8, 1.6, 1.8, 0xfecdd3);
      b.box(2.8, 2.8, 0.2, 3.0, 0.4, 2.0, 0x991b1b);
      // Coastal palms swaying in the Gulf of Guinea breeze
      for (const px of [-0.6, 0.8, 5.2]) {
        b.box(px, 1.2, -0.2, 0.32, 2.1, 0.32, 0x78350f);
        b.box(px, 3.3, -0.2, 1.7, 0.45, 1.7, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // NORTH KOREA (7)
    // ==========================================
    case 'kppaektu': {
      // Mount Paektu Heaven Crater Lake (Chonji, 2,744 m) — jagged snow-dusted volcanic caldera rim cradling a sapphire crater lake
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x475569);
      // Outer volcanic slopes rising to a dramatic circular jagged caldera rim
      b.box(0, 0.65, 0, 11.4, 2.2, 10.4, 0x64748b);
      // Four jagged snow-crowned crater rim walls around Heaven Lake
      b.box(0, 2.85, -3.8, 9.6, 3.4, 2.4, 0x475569);
      b.box(0, 6.25, -3.8, 8.0, 1.2, 1.8, 0xf8fafc);
      b.box(-4.2, 2.85, 0, 2.4, 3.1, 8.6, 0x57534e);
      b.box(-4.2, 5.95, 0, 1.8, 1.1, 6.8, 0xf1f5f9);
      b.box(4.2, 2.85, 0, 2.4, 2.9, 8.6, 0x57534e);
      b.box(4.2, 5.75, 0, 1.8, 1.0, 6.8, 0xf8fafc);
      b.box(0, 2.85, 3.8, 9.6, 2.2, 2.2, 0x64748b);
      b.box(0, 5.05, 3.8, 6.6, 0.85, 1.6, 0xe2e8f0);
      // Deep luminous cobalt-sapphire Heaven Lake (Chonji) deep inside the caldera
      b.box(0, 2.75, 0, 6.4, 0.5, 5.8, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.45 });
      b.box(0, 3.2, 0, 4.8, 0.14, 4.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      return true;
    }

    case 'kpjuchetower': {
      // Pyongyang Juche Tower & Taedong River (170 m) — tapered white granite obelisk crowned with glowing crimson torch & twin river fountains
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Stone embankment promenade on the east bank of the Taedong River
      b.box(0, 0.65, -1.8, 12.4, 0.9, 7.6, 0xd6d3d1);
      // Broad stepped granite plaza & monumental bronze front pedestal
      b.box(0, 1.55, -2.0, 5.4, 0.9, 4.6, 0xe7e5e4);
      b.box(0, 2.45, 0.1, 2.2, 1.8, 1.1, 0x92400e); // Foreground bronze worker/peasant/intellectual sculpture
      // Soaring 170 m tapered white granite shaft
      b.box(0, 2.45, -2.2, 2.0, 3.2, 2.0, 0xf8fafc);
      b.box(0, 5.65, -2.2, 1.55, 3.0, 1.55, 0xf1f5f9);
      b.box(0, 8.65, -2.2, 1.15, 2.0, 1.15, 0xf8fafc);
      // Iconic glowing 20-meter red illuminated torch crown!
      b.box(0, 10.65, -2.2, 1.35, 1.6, 1.35, 0xdc2626, { emissive: 0xef4444, emissiveIntensity: 0.85 });
      b.box(0, 12.25, -2.2, 0.75, 0.9, 0.75, 0xf97316, { emissive: 0xf97316, emissiveIntensity: 0.9 });
      // Twin soaring Taedong River water fountains
      for (const fx of [-3.8, 3.8]) {
        b.box(fx, 0.75, 3.8, 0.65, 3.4, 0.65, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.55 });
      }
      return true;
    }

    case 'kpryugyong': {
      // Ryugyong 105-Story Pyramid Skyscraper (330 m) — unmistakable three-winged stepped blue-glass futuristic pyramid monolith
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x334155);
      b.box(0, 0.65, 0, 10.6, 0.4, 9.8, 0x475569); // Concrete podium plaza
      // Iconic tri-wing steep 75-degree stepped reflective blue-glass pyramid rising 105 stories
      const tiers: [number, number, number][] = [
        [8.4, 1.6, 0x1e3a8a],
        [7.0, 1.6, 0x1d4ed8],
        [5.6, 1.6, 0x2563eb],
        [4.3, 1.6, 0x3b82f6],
        [3.1, 1.6, 0x2563eb],
        [2.0, 1.5, 0x1d4ed8],
      ];
      let cy = 1.05;
      for (const [w, h, col] of tiers) {
        b.box(0, cy, 0, w, h, w * 0.42, col, { emissive: 0x1e40af, emissiveIntensity: 0.35 });
        b.box(0, cy, 0, w * 0.42, h, w, col, { emissive: 0x1e40af, emissiveIntensity: 0.35 });
        // Horizontal LED light stripes
        b.box(0, cy + h - 0.16, 0, w + 0.08, 0.14, w * 0.44, 0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 0.65 });
        cy += h;
      }
      // Signature circular 8-story truncated cone crown & spire
      b.box(0, cy, 0, 1.6, 1.3, 1.6, 0x60a5fa, { emissive: 0x38bdf8, emissiveIntensity: 0.6 });
      b.box(0, cy + 1.3, 0, 0.45, 1.2, 0.45, 0xe2e8f0);
      return true;
    }

    case 'kpkumgang': {
      // Mount Kumgang Diamond Granite Peaks — jagged silver-white sawtooth granite spires, red autumn maples & Kuryong waterfall
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x475569);
      // Iconic sawtooth cluster of twelve thousand pale silver-granite needles
      b.box(-3.6, 0.65, -2.4, 3.0, 5.8, 3.0, 0xcbd5e1);
      b.box(-3.6, 6.45, -2.4, 1.8, 2.4, 1.8, 0xf1f5f9);
      b.box(0.0, 0.65, -3.2, 3.6, 7.2, 3.4, 0x94a3b8);
      b.box(0.0, 7.85, -3.2, 2.0, 2.6, 2.0, 0xf8fafc);
      b.box(3.6, 0.65, -2.0, 3.0, 5.2, 3.0, 0xcbd5e1);
      b.box(3.6, 5.85, -2.0, 1.6, 2.2, 1.6, 0xe2e8f0);
      // Kuryong (Nine Dragons) waterfall ribbon plunging into an emerald gorge pool
      b.box(0.0, 1.0, -1.4, 0.9, 5.4, 0.45, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(0.0, 0.65, 2.0, 4.8, 0.3, 4.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      // Crimson Korean autumn maples & pine groves clinging to the granite ledges
      for (const [tx, tz, col] of [[-4.4, 2.4, 0xdc2626], [-2.8, 3.4, 0xf97316], [3.6, 2.8, 0x15803d], [4.8, 1.4, 0xdc2626]] as [number, number, number][]) {
        b.box(tx, 0.65, tz, 0.35, 1.0, 0.35, 0x78350f);
        b.box(tx, 1.65, tz, 1.5, 1.1, 1.5, col);
      }
      return true;
    }

    case 'kpkaesongwalls': {
      // Kaesong Koryo Ancient Walls & Namdaemun Gate (UNESCO) — sturdy stone fortress ramparts & traditional swept-eave Korean gatehouse
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4d7c0f);
      // Cyclopean granite fortress wall & arched Namdaemun South Gate portal
      b.box(-4.0, 0.65, 0.0, 4.4, 3.2, 3.4, 0x78716c);
      b.box(4.0, 0.65, 0.0, 4.4, 3.2, 3.4, 0x78716c);
      b.box(0, 2.65, 0.0, 3.8, 1.2, 3.4, 0x78716c); // Bridge over arched carriageway
      b.box(0, 0.65, 0.0, 3.6, 0.25, 8.6, 0xa8a29e); // Flagstone royal road
      // Crenellated stone parapet along the ramparts
      for (const cx of [-5.4, -3.6, 3.6, 5.4]) {
        b.box(cx, 3.85, 1.4, 1.1, 0.75, 0.55, 0xa8a29e);
      }
      // Traditional dancheong-painted wooden Korean pavilion gatehouse atop the arch
      b.box(0, 3.85, 0.0, 5.2, 1.9, 2.8, 0x991b1b); // Vermilion timber pillars & walls
      b.box(0, 5.2, 0.0, 5.4, 0.45, 3.0, 0x15803d); // Dancheong jade eaves trim
      b.box(0, 5.65, 0.0, 6.4, 0.85, 3.8, 0x334155); // Sweeping tiled Korean hip-and-gable roof
      b.box(0, 6.5, 0.0, 4.6, 0.75, 2.4, 0x1e293b);
      b.box(0, 7.25, 0.0, 3.8, 0.35, 0.55, 0x64748b); // Ridge crest
      return true;
    }

    case 'kparchtriumph': {
      // Arch of Triumph Pyongyang (60 m) — monumental pale white granite triumphal arch with terraced Korean-style roof eaves
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b);
      b.box(0, 0.65, 0, 11.4, 0.35, 10.2, 0x94a3b8); // Grand boulevard roundabout
      // Four massive white-granite corner piers forming the 27-meter high central archway
      b.box(-3.2, 1.0, 0, 2.6, 6.4, 4.0, 0xf1f5f9);
      b.box(3.2, 1.0, 0, 2.6, 6.4, 4.0, 0xf1f5f9);
      b.box(0, 5.2, 0, 4.2, 2.2, 4.0, 0xe2e8f0); // Arch crown lintel
      // Bronze relief panels & date numerals 1925–1945
      b.box(-3.2, 2.4, 2.08, 1.8, 1.8, 0.16, 0x92400e);
      b.box(3.2, 2.4, 2.08, 1.8, 1.8, 0.16, 0x92400e);
      b.box(0, 6.0, 2.08, 3.0, 0.7, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.4 });
      // Signature multi-tiered Korean-inspired overhanging attic roof eaves
      b.box(0, 7.4, 0, 9.8, 0.8, 4.8, 0xe2e8f0);
      b.box(0, 8.2, 0, 8.2, 1.1, 3.8, 0xf8fafc);
      b.box(0, 9.3, 0, 9.2, 0.6, 4.4, 0xcbd5e1);
      b.box(0, 9.9, 0, 6.8, 0.7, 3.2, 0xf8fafc);
      return true;
    }

    case 'kppohyontemple': {
      // Mount Myohyang Pohyon Temple (1042 CE) — historic Korean Buddhist sanctuary with 13-story octagonal stone pagoda & pine peaks
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, 0.6, 10.6, 0.45, 9.4, 0xd6d3d1); // Temple gravel courtyard
      // Main Taeung Hall with vivid red timber columns, jade dancheong eaves & double-tiered curved tiled roof
      b.box(-1.6, 1.1, -1.6, 6.6, 2.6, 4.4, 0xb91c1c);
      b.box(-1.6, 3.4, -1.6, 6.9, 0.4, 4.7, 0x16a34a);
      b.box(-1.6, 3.8, -1.6, 7.8, 0.8, 5.4, 0x334155);
      b.box(-1.6, 4.6, -1.6, 5.6, 1.2, 3.6, 0x991b1b);
      b.box(-1.6, 5.8, -1.6, 6.4, 0.85, 4.2, 0x1e293b);
      // Famous 13-story octagonal stone Sokka Pagoda standing beside the hall
      b.box(3.8, 1.1, 1.0, 2.2, 1.0, 2.2, 0xe7e5e4);
      let py = 2.1;
      for (let i = 0; i < 6; i++) {
        const pw = 1.8 - i * 0.2;
        b.box(3.8, py, 1.0, pw, 0.55, pw, 0xd6d3d1);
        b.box(3.8, py + 0.55, 1.0, pw + 0.35, 0.18, pw + 0.35, 0x94a3b8);
        py += 0.73;
      }
      b.box(3.8, py, 1.0, 0.3, 1.0, 0.3, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      return true;
    }

    // ==========================================
    // PALESTINE (7)
    // ==========================================
    case 'psbethlehem': {
      // Bethlehem Church of the Nativity (UNESCO, 339 CE) — fortress-like honey-limestone basilica, Door of Humility & Manger Square
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xe7e5e4);
      // Sunlit honey-colored limestone Manger Square courtyard
      b.box(0, 0.65, 2.4, 11.4, 0.35, 5.8, 0xfef3c7);
      // Massive fortified golden-limestone basilica nave & Crusader buttresses
      b.box(0, 1.0, -1.8, 9.4, 4.6, 5.6, 0xfde68a);
      b.box(-3.6, 1.0, 1.1, 1.6, 4.0, 1.2, 0xd6d3d1); // Massive sloped Crusader buttress
      b.box(3.6, 1.0, 1.1, 1.6, 4.0, 1.2, 0xd6d3d1);
      // Iconic tiny low Door of Humility entrance inset in the ancient walled-up portal
      b.box(0, 1.0, 1.05, 2.4, 2.8, 0.25, 0xd97706);
      b.box(0, 1.0, 1.15, 0.85, 1.15, 0.22, 0x292524);
      // Pitched timber roof & golden Star of Bethlehem emblem glowing above the apse
      b.box(0, 5.6, -1.8, 9.6, 0.9, 5.0, 0xb45309);
      b.box(0, 6.5, -1.8, 7.6, 0.75, 3.2, 0x92400e);
      b.box(3.6, 5.6, -2.6, 1.8, 2.4, 1.8, 0xfef3c7); // Bell tower
      b.box(3.6, 8.0, -2.6, 0.25, 1.0, 0.25, 0xfacc15, { emissive: 0xfacc15, emissiveIntensity: 0.7 });
      b.box(0, 3.6, 1.12, 0.9, 0.9, 0.16, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      return true;
    }

    case 'psjerichotemptation': {
      // Jericho Mount of Temptation Cliff Monastery & Hisham's Palace — monastery clinging to vertical desert cliff above green oasis palms
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706);
      // Towering sun-baked vertical limestone cliff of Mount Quarantal (Temptation)
      b.box(0, 0.65, -2.8, 11.2, 7.6, 4.8, 0xfde68a);
      b.box(-2.4, 8.25, -3.2, 6.4, 1.4, 3.8, 0xd97706);
      // Dramatic Qarantal Greek Orthodox Monastery perched directly onto the mid-cliff rock ledge!
      b.box(-0.6, 3.6, -0.1, 6.8, 2.4, 1.6, 0xf8fafc);
      b.box(-0.6, 6.0, -0.1, 7.0, 0.45, 1.8, 0xdc2626); // Terracotta tiled roof eaves
      b.box(2.2, 6.45, -0.1, 1.2, 1.1, 1.2, 0x0ea5e9); // Blue monastery dome
      for (const ax of [-2.8, -1.6, -0.4, 0.8]) {
        b.box(ax, 4.1, 0.75, 0.65, 1.1, 0.18, 0x1e293b); // Cliffside arched windows
      }
      // Ancient Jericho palm oasis & Hisham's Palace star-window arch in foreground valley
      b.box(2.8, 0.65, 3.2, 3.2, 2.4, 1.2, 0xfef3c7);
      b.box(2.8, 1.8, 3.85, 0.95, 0.95, 0.2, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      for (const px of [-4.4, -2.2, -0.2]) {
        b.box(px, 0.65, 3.4, 0.35, 1.9, 0.35, 0x78350f);
        b.box(px, 2.55, 3.4, 1.7, 0.5, 1.7, 0x16a34a);
      }
      return true;
    }

    case 'pshebronoldcity': {
      // Hebron Cave of the Patriarchs (Ibrahimi Mosque) Old City (UNESCO) — monumental Herodian ashlar stone enclosure & twin Mamluk minarets
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6d3d1);
      // Ancient stepped stone Old City souq terraces
      b.box(0, 0.65, 0, 11.2, 0.6, 9.6, 0xfef3c7);
      // Monumental 2,000-year-old Herodian golden-limestone rectangular precinct with signature recessed pilasters
      b.box(0, 1.25, -0.6, 8.8, 4.2, 6.4, 0xfde68a);
      for (const px of [-3.6, -2.4, -1.2, 0.0, 1.2, 2.4, 3.6]) {
        b.box(px, 1.25, 2.65, 0.45, 4.2, 0.28, 0xd97706); // Herodian stone pilasters
      }
      // Mamluk crenellated upper parapet & vaulted domes inside the sanctuary
      b.box(0, 5.45, -0.6, 9.1, 0.55, 6.7, 0xf5f5f4);
      b.box(-1.6, 6.0, -0.6, 2.4, 1.2, 2.4, 0xe7e5e4);
      b.box(1.6, 6.0, -0.6, 2.4, 1.2, 2.4, 0xe7e5e4);
      // Twin square limestone Mamluk minarets on diagonal corners
      for (const [mx, mz] of [[-4.0, 2.2], [4.0, -3.4]] as [number, number][]) {
        b.box(mx, 1.25, mz, 1.6, 6.6, 1.6, 0xfef3c7);
        b.box(mx, 7.85, mz, 1.85, 0.4, 1.85, 0xd97706);
        b.box(mx, 8.25, mz, 1.1, 1.0, 1.1, 0xf8fafc);
        b.box(mx, 9.25, mz, 0.22, 0.75, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      }
      return true;
    }

    case 'psmarsaba': {
      // Mar Saba Judean Desert Cliff Monastery (483 CE) — dramatic terraced fortress monastery with bright turquoise domes hanging above Kidron gorge
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xb45309);
      // Deep arid Kidron Valley gorge cut along front right
      b.box(3.4, 0.65, 2.4, 6.0, 0.3, 6.6, 0x92400e);
      // Steep golden-ochre Judean desert cliff walls
      b.box(-2.0, 0.65, -2.0, 8.6, 4.6, 7.2, 0xd97706);
      b.box(-3.2, 5.25, -2.8, 6.2, 2.4, 5.4, 0xb45309);
      // Terraced buttressed limestone fortress monastery cascading down the canyon cliffside!
      b.box(-0.4, 1.2, 0.4, 6.4, 3.2, 3.2, 0xfef3c7);
      b.box(-1.2, 4.4, -0.6, 5.6, 2.4, 3.4, 0xfde68a);
      b.box(-2.4, 6.8, -1.6, 3.6, 1.8, 2.6, 0xf8fafc);
      // Signature gleaming turquoise-blue Orthodox monastery domes & watchtower
      b.box(0.6, 4.4, 0.6, 1.8, 1.2, 1.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.4 });
      b.box(-1.6, 6.8, -0.4, 2.1, 1.35, 2.1, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.4 });
      b.box(-3.6, 6.8, -2.2, 1.4, 2.6, 1.4, 0xfef3c7); // Watchtower of Justinian
      return true;
    }

    case 'psbattir': {
      // Battir UNESCO Ancient Olive Terraces — sweeping dry-stone hillside agricultural steps, Roman irrigation channels & gnarled silver olive trees
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4d7c0f);
      // Four sweeping curved dry-stone limestone terrace walls climbing the hillside
      b.box(0, 0.65, 2.4, 12.2, 1.2, 3.2, 0xd6d3d1);
      b.box(0, 1.85, 2.4, 12.0, 0.28, 3.0, 0x65a30d);
      b.box(0, 1.85, -0.2, 11.2, 1.4, 3.0, 0xe7e5e4);
      b.box(0, 3.25, -0.2, 11.0, 0.28, 2.8, 0x4d7c0f);
      b.box(0, 3.25, -2.6, 9.6, 1.5, 2.8, 0xd6d3d1);
      b.box(0, 4.75, -2.6, 9.4, 0.28, 2.6, 0x65a30d);
      b.box(0, 4.75, -4.4, 7.4, 1.3, 2.2, 0xe7e5e4);
      // Ancient Roman-era spring-fed stone water pool & narrow sparkling irrigation aqueduct
      b.box(-3.2, 4.9, -4.2, 2.4, 0.35, 1.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      b.box(-2.4, 3.5, -1.6, 0.5, 1.5, 4.4, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      // Ancient gnarled silvery-green olive trees dotting each terrace
      for (const [ox, oy, oz] of [[-4.2, 2.1, 2.4], [0.4, 2.1, 2.4], [4.2, 2.1, 2.2], [-2.8, 3.5, -0.2], [2.6, 3.5, -0.2], [0.2, 5.0, -2.6]] as [number, number, number][]) {
        b.box(ox, oy, oz, 0.4, 1.1, 0.4, 0x78350f);
        b.box(ox, oy + 1.1, oz, 1.7, 1.0, 1.7, 0x84cc16);
      }
      return true;
    }

    case 'pssebastia': {
      // Sebastia Roman Columns — hilltop ancient Samaria colonnaded forum, Roman basilica plinth & arched stone theater
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      // Terraced golden stone hilltop acropolis platform
      b.box(0, 0.65, 0, 11.0, 1.3, 9.4, 0xd6d3d1);
      b.box(0, 1.95, 0, 9.8, 0.35, 8.2, 0xfef3c7);
      // Iconic row of towering weathered Corinthian limestone columns lining the Roman forum
      for (const cx of [-3.6, -1.8, 0.0, 1.8, 3.6]) {
        b.box(cx, 2.3, -2.2, 0.72, 4.2, 0.72, 0xfde68a);
        b.box(cx, 6.5, -2.2, 0.98, 0.42, 0.98, 0xfef3c7); // Corinthian capital
      }
      // Surviving carved architrave linking the central three columns
      b.box(0.0, 6.92, -2.2, 4.8, 0.6, 0.95, 0xe7e5e4);
      // Foreground colonnade pillars & semicircular Roman theater seating steps
      for (const cx of [-3.6, 3.6]) {
        b.box(cx, 2.3, 1.8, 0.72, 3.2, 0.72, 0xfde68a);
      }
      b.box(0, 2.3, 2.6, 5.2, 0.6, 1.8, 0xd6d3d1);
      b.box(0, 2.9, 3.1, 4.0, 0.6, 1.0, 0xe7e5e4);
      return true;
    }

    case 'pswadiqelt': {
      // Wadi Qelt Desert Oasis — dramatic deep golden desert canyon, St. George cliff monastery & turquoise spring-fed stream
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706);
      // Steep parallel golden limestone desert gorge walls
      b.box(-4.2, 0.65, -0.4, 4.2, 5.4, 10.6, 0xfde68a);
      b.box(-4.4, 6.05, -0.4, 3.4, 1.4, 9.6, 0xd97706);
      b.box(4.2, 0.65, -0.4, 4.2, 4.8, 10.6, 0xf59e0b);
      b.box(4.4, 5.45, -0.4, 3.4, 1.2, 9.6, 0xb45309);
      // Lush emerald palm ribbon & crystal-clear turquoise desert oasis stream along the gorge floor
      b.box(0, 0.65, 0, 4.4, 0.25, 11.2, 0x15803d);
      b.box(0, 0.85, 0, 2.4, 0.16, 11.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.4 });
      // Iconic St. George of Choziba Monastery clinging to the sheer left cliff face
      b.box(-2.2, 3.2, -1.6, 1.6, 2.2, 4.2, 0xf8fafc);
      b.box(-2.1, 5.4, -1.6, 1.1, 0.9, 1.1, 0x0284c7); // Blue dome
      // Oasis date palms rising beside the clear stream
      for (const pz of [-2.4, 1.4, 4.0]) {
        b.box(1.5, 0.9, pz, 0.3, 1.8, 0.3, 0x78350f);
        b.box(1.5, 2.7, pz, 1.5, 0.45, 1.5, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // TIMOR-LESTE (7)
    // ==========================================
    case 'tlcristorei': {
      // Dili Cristo Rei Cape Fatucama Statue (27 m) — hilltop bronze Christ statue standing atop a globe overlooking turquoise Timor Sea beaches
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Crescent golden-sand Cape Fatucama cove & emerald peninsula ridge
      b.box(0, 0.6, 3.0, 10.4, 0.25, 3.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.3 });
      b.box(0, 0.65, -1.0, 9.8, 2.2, 6.8, 0x15803d);
      b.box(0, 2.85, -1.6, 6.4, 2.0, 4.6, 0x16a34a);
      // Winding white 590-step staircase climbing the headland
      b.box(0, 2.1, 1.4, 1.5, 0.45, 3.0, 0xf8fafc);
      b.box(0, 3.8, 0.1, 1.5, 0.45, 2.0, 0xf8fafc);
      // Iconic copper-clad globe pedestal & soaring 27-meter outstretched Cristo Rei statue
      b.box(0, 4.85, -1.8, 2.4, 1.8, 2.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      b.box(0, 6.65, -1.8, 1.25, 3.4, 1.0, 0xd97706); // Copper-gold robed figure
      b.box(0, 9.0, -1.8, 5.2, 0.65, 0.65, 0xf59e0b); // Wide outstretched arms welcoming Dili Bay
      b.box(0, 10.05, -1.8, 0.9, 0.9, 0.9, 0xfbbf24); // Head crowned in golden sunlight
      return true;
    }

    case 'tlatauroreef': {
      // Atauro Island World's Richest Coral Reef — vibrant biodiverse coral garden drop-off beneath crystal-clear turquoise Timor Sea
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.3 });
      // Volcanic green Atauro island ridge on the back rim with white-sand beach
      b.box(0, 0.65, -4.0, 12.2, 2.6, 3.2, 0x15803d);
      b.box(0, 0.72, -1.8, 12.0, 0.35, 1.6, 0xfef9c3);
      // Translucent crystal reef lagoon shelf showcasing rainbow corals
      b.box(0, 0.65, 2.0, 12.4, 0.3, 6.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35, opacity: 0.78 });
      // Spectacular Coral Triangle coral bommies (magenta staghorn, orange brain, lime table, gold sea fans)
      b.box(-3.8, 0.85, 1.8, 2.2, 1.3, 2.0, 0xec4899, { emissive: 0xdb2777, emissiveIntensity: 0.35 });
      b.box(-1.0, 0.85, 3.0, 2.4, 1.1, 2.2, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.35 });
      b.box(2.0, 0.85, 1.4, 2.5, 1.5, 2.2, 0xa855f7, { emissive: 0x9333ea, emissiveIntensity: 0.35 });
      b.box(4.4, 0.85, 3.4, 2.0, 1.0, 1.8, 0x84cc16, { emissive: 0x65a30d, emissiveIntensity: 0.35 });
      // Snorkeler outrigger boat gliding overhead
      b.box(-0.6, 1.15, -0.2, 2.8, 0.45, 0.85, 0xf8fafc);
      b.box(-0.6, 1.25, 0.7, 2.2, 0.16, 0.25, 0x92400e); // Outrigger float
      return true;
    }

    case 'tlramelau': {
      // Mount Ramelau Sunrise Peak (Tatamailau, 2,963 m) — Timor-Leste's highest cloud-piercing summit crowned by the Virgin Mary sanctuary
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Rugged terraced central Timor highland slopes
      b.box(0, 0.65, -0.4, 10.8, 2.2, 9.2, 0x15803d);
      b.box(0, 2.85, -0.6, 8.2, 2.2, 7.0, 0x4d7c0f);
      b.box(0, 5.05, -0.8, 5.4, 2.1, 4.8, 0x78716c);
      b.box(0, 7.15, -0.8, 3.4, 1.3, 3.2, 0xa8a29e);
      // Iconic white pilgrimage Virgin Mary statue atop the 2,963 m summit
      b.box(0, 8.45, -0.8, 1.5, 0.9, 1.5, 0xe2e8f0);
      b.box(0, 9.35, -0.8, 0.85, 1.8, 0.85, 0xf8fafc);
      b.box(0, 11.15, -0.8, 0.6, 0.6, 0.6, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.7 });
      // Glowing golden-amber sunrise cloud sea ringing the summit
      b.box(-4.2, 5.6, 2.0, 4.2, 0.65, 2.6, 0xfde68a, { emissive: 0xf59e0b, emissiveIntensity: 0.45, opacity: 0.78 });
      b.box(4.2, 5.2, -1.8, 4.0, 0.65, 2.4, 0xfecdd3, { emissive: 0xf43f5e, emissiveIntensity: 0.4, opacity: 0.78 });
      return true;
    }

    case 'tljacoisland': {
      // Jaco Uninhabited White-Sand Island — sacred pristine emerald forest cay ringed by blinding white sand & glowing cyan reef
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Glowing electric-turquoise reef halo around the island
      b.box(0, 0.6, 0, 10.6, 0.25, 9.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.4 });
      // Crescent of powdery bright-white coral sand beach
      b.box(0, 0.85, 0.2, 8.4, 0.4, 6.8, 0xf8fafc);
      // Lush uninhabited dry tropical forest dome crowning Jaco Island
      b.box(0.2, 1.25, -0.4, 6.4, 1.8, 4.8, 0x15803d);
      b.box(0.2, 3.05, -0.4, 4.6, 1.2, 3.4, 0x16a34a);
      // Narrow channel & traditional wooden Valu Beach fisherman's boat arriving from mainland tip
      b.box(-4.8, 0.88, 3.6, 2.2, 0.4, 0.85, 0x2563eb);
      b.box(-4.8, 1.28, 3.6, 0.14, 1.6, 0.14, 0x78350f);
      // Coastal palms tipping over the white sand spit
      for (const [px, pz] of [[-2.6, 2.4], [3.0, 2.0]] as [number, number][]) {
        b.box(px, 1.25, pz, 0.3, 1.8, 0.3, 0x78350f);
        b.box(px, 3.05, pz, 1.6, 0.45, 1.6, 0x22c55e);
      }
      return true;
    }

    case 'tliralalaro': {
      // Nino Konis Santana Lake Ira Lalaro — Timor-Leste's largest freshwater highland lake ringed by Paichau jungle hills & sacred Uma Lulik stilt house
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Vast shimmering freshwater Lake Ira Lalaro nestled in the karst plateau
      b.box(-0.6, 0.65, 0.8, 9.2, 0.28, 7.6, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.32 });
      b.box(-0.8, 0.9, 0.8, 6.8, 0.12, 5.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      // Forested limestone Paichau Range hills on the rear rim
      b.box(-2.4, 0.65, -4.0, 7.6, 2.8, 3.0, 0x166534);
      b.box(3.4, 0.65, -3.6, 4.6, 2.2, 3.4, 0x15803d);
      // Iconic Fataluku sacred tall-roofed Uma Lulik stilt totem house on the lakeside shore!
      b.box(4.2, 0.65, 2.4, 2.4, 1.4, 2.2, 0x78350f); // Carved wooden stilts
      b.box(4.2, 2.05, 2.4, 2.8, 1.5, 2.6, 0x92400e); // Woven walls
      b.box(4.2, 3.55, 2.4, 3.2, 1.6, 3.0, 0xd97706); // Steep soaring thatched pyramid roof
      b.box(4.2, 5.15, 2.4, 2.0, 1.6, 1.8, 0xb45309);
      b.box(4.2, 6.75, 2.4, 0.9, 1.4, 0.9, 0x78350f);
      // Freshwater crocodile gliding in the wetland reeds
      b.box(-2.6, 0.95, 2.4, 2.2, 0.3, 0.65, 0x3f6212);
      return true;
    }

    case 'tlbaucaupousada': {
      // Baucau Colonial Pousada & Springs — vibrant coral-pink Portuguese colonial manor overlooking terraced limestone pools & sea
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Terraced limestone plateau & crystal-clear natural spring-fed swimming pool (Piscina de Baucau)
      b.box(0, 0.65, 2.8, 9.8, 0.55, 4.4, 0xe7e5e4);
      b.box(0, 1.0, 2.8, 7.6, 0.3, 3.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.42 });
      // Iconic bright coral-pink Portuguese colonial Pousada de Baucau with white colonnade veranda
      b.box(0, 0.65, -2.2, 9.2, 3.6, 4.4, 0xf43f5e); // Vivid Portuguese coral-pink facade
      b.box(0, 4.25, -2.2, 9.8, 0.9, 4.9, 0xb91c1c); // Terracotta clay-tile hipped roof
      b.box(0, 5.15, -2.2, 7.4, 0.7, 3.2, 0x991b1b);
      // White arched colonial arcade along the front terrace
      b.box(0, 0.65, 0.15, 9.2, 0.5, 0.7, 0xf8fafc);
      for (const cx of [-3.6, -1.8, 0.0, 1.8, 3.6]) {
        b.box(cx, 1.15, 0.15, 0.42, 2.6, 0.42, 0xf8fafc);
      }
      b.box(0, 3.75, 0.15, 9.2, 0.45, 0.55, 0xf8fafc);
      // Flowering tropical bougainvillea & banyan trees
      b.box(-5.2, 0.65, 2.4, 1.4, 2.2, 1.4, 0xd946ef);
      b.box(5.2, 0.65, 2.4, 1.4, 2.2, 1.4, 0x16a34a);
      return true;
    }

    case 'tlcombay': {
      // Com Coastal Fishing Bay — tranquil Banda Sea turquoise bay, thatched beachside bungalows, wooden pier & coral reef
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.25 });
      b.box(0, 0.6, 1.8, 12.6, 0.22, 6.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.32 });
      // Golden curving sand beach & steep green forested coastal hill behind
      b.box(0, 0.65, -2.4, 12.6, 0.55, 3.6, 0xfde68a);
      b.box(0, 1.2, -4.4, 12.6, 2.2, 2.4, 0x15803d);
      // Long weathered timber fishing jetty jutting into the turquoise bay
      b.box(0.4, 1.0, 1.4, 1.5, 0.35, 6.6, 0x92400e);
      for (const pz of [-0.6, 1.4, 3.4]) {
        b.box(-0.2, 0.6, pz, 0.25, 0.8, 0.25, 0x78350f);
        b.box(1.0, 0.6, pz, 0.25, 0.8, 0.25, 0x78350f);
      }
      // Thatched coastal resort bungalow & colorful Timorese fishing skiff
      b.box(-3.8, 1.2, -2.4, 2.8, 1.5, 2.2, 0xfef3c7);
      b.box(-3.8, 2.7, -2.4, 3.4, 1.1, 2.8, 0xb45309);
      b.box(3.8, 0.85, 2.2, 2.4, 0.45, 0.9, 0xef4444);
      b.box(3.8, 1.3, 2.2, 0.14, 1.7, 0.14, 0x78350f);
      return true;
    }

    // ==========================================
    // SOLOMON ISLANDS (7)
    // ==========================================
    case 'sbmarovo': {
      // Marovo World's Largest Saltwater Lagoon — double barrier coral reef archipelago, emerald rainforest islets & traditional carved war canoe
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.28 });
      // Luminous turquoise double-barrier lagoon basin
      b.box(0, 0.6, 0, 11.2, 0.24, 9.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.36 });
      // Cluster of lush dome-shaped green volcanic coral islets scattered across the lagoon
      for (const [ix, iz, w, h] of [[-3.6, -2.6, 3.8, 2.2], [3.4, -2.2, 3.4, 1.9], [-4.0, 2.8, 2.8, 1.5], [3.8, 3.0, 3.0, 1.6]] as [number, number, number, number][]) {
        b.box(ix, 0.84, iz, w + 0.6, 0.28, w + 0.4, 0xfef9c3);
        b.box(ix, 1.12, iz, w, h, w * 0.85, 0x15803d);
        b.box(ix, 1.12 + h, iz, w * 0.65, h * 0.55, w * 0.55, 0x16a34a);
      }
      // Iconic inlaid-shell Solomon Islands Tomoko high-prow war canoe gliding across the center
      b.box(0, 0.88, 0.2, 4.2, 0.5, 0.95, 0x1e293b);
      b.box(-2.0, 1.38, 0.2, 0.45, 1.5, 0.45, 0x1e293b); // Soaring curved prow
      b.box(2.0, 1.38, 0.2, 0.45, 1.5, 0.45, 0x1e293b); // Soaring stern
      b.box(0, 1.12, 0.72, 3.4, 0.14, 0.08, 0xf8fafc); // Mother-of-pearl shell inlay stripe
      return true;
    }

    case 'sbkennedyisland': {
      // Kennedy Island (Kasolo) & Gizo Coral Reef — historic tiny palm-crowned sand cay surrounded by vibrant coral gardens
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      b.box(0, 0.6, 0, 10.2, 0.24, 9.0, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      // Surrounding vibrant Gizo coral reef ring
      for (const [rx, rz, col] of [[-4.2, 2.2, 0xf43f5e], [4.2, -2.0, 0xf59e0b], [-3.8, -2.8, 0xa855f7], [3.6, 2.8, 0x14b8a6]] as [number, number, number][]) {
        b.box(rx, 0.78, rz, 1.8, 0.45, 1.6, col, { emissive: col, emissiveIntensity: 0.25 });
      }
      // Tiny oval powdery-white Kennedy Island sandbar & swaying coconut grove
      b.box(0, 0.84, 0, 5.4, 0.5, 4.2, 0xfef9c3);
      b.box(0, 1.34, -0.2, 3.8, 0.7, 2.8, 0x16a34a);
      for (const [px, pz, ph] of [[-1.2, -0.4, 2.6], [0.4, 0.4, 3.1], [1.4, -0.5, 2.4]] as [number, number, number][]) {
        b.box(px, 2.0, pz, 0.32, ph, 0.32, 0x92400e);
        b.box(px, 2.0 + ph, pz, 1.9, 0.5, 1.9, 0x22c55e);
      }
      // Historic coconut-shell memorial marker plaque on the beach
      b.box(-1.6, 1.34, 1.2, 0.75, 0.9, 0.35, 0xd6d3d1);
      return true;
    }

    case 'sbtenarufalls': {
      // Guadalcanal Tenaru Waterfall — soaring 60-meter tropical rainforest curtain cascading down dark volcanic basalt cliffs into an emerald pool
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Towering dark mossy basalt gorge walls
      b.box(-4.2, 0.65, -2.0, 4.2, 6.4, 6.4, 0x44403c);
      b.box(4.2, 0.65, -2.0, 4.2, 6.0, 6.4, 0x292524);
      b.box(0, 0.65, -3.8, 5.2, 7.2, 3.0, 0x1c1917);
      // Dense Solomons jungle canopy & hanging vines
      b.box(-4.2, 7.05, -2.0, 4.6, 1.1, 6.8, 0x15803d);
      b.box(4.2, 6.65, -2.0, 4.6, 1.1, 6.8, 0x16a34a);
      b.box(0, 7.85, -3.8, 5.6, 1.0, 3.4, 0x166534);
      // Dramatic 60 m ribbon of white water plunging straight into a luminous turquoise basin
      b.box(0, 1.0, -2.2, 1.8, 6.8, 0.55, 0xf0f9ff, { emissive: 0x7dd3fc, emissiveIntensity: 0.58 });
      b.box(0, 0.65, 1.4, 6.4, 0.35, 6.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.38 });
      b.box(0, 1.0, -1.5, 3.4, 0.35, 1.5, 0xf8fafc); // Frothing white spray cushion
      return true;
    }

    case 'sbkavachi': {
      // Kavachi Underwater Active Volcano ("Sharkcano") — glowing submarine magma cone erupting through Pacific swells with steam plume & sharks
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1e3a8a, { emissive: 0x1d4ed8, emissiveIntensity: 0.25 });
      // Swirling bright turquoise-emerald sulfur-mineral water halo around the submerged vent
      b.box(0, 0.6, 0, 8.6, 0.26, 8.2, 0x06b6d4, { emissive: 0x14b8a6, emissiveIntensity: 0.42 });
      // Dark jagged basalt volcanic crater breaching the ocean surface
      b.box(0, 0.86, 0, 5.4, 1.8, 5.4, 0x292524);
      b.box(0, 2.66, 0, 3.8, 1.4, 3.8, 0x1c1917);
      // Glowing incandescent orange-red volcanic magma caldera & erupting lava fountain
      b.box(0, 3.8, 0, 2.4, 0.55, 2.4, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      b.box(0, 4.35, 0, 1.2, 1.5, 1.2, 0xfef08a, { emissive: 0xf97316, emissiveIntensity: 0.9 });
      // Billowing white-grey submarine steam & ash plume rising into the Pacific sky
      b.box(0.4, 6.0, -0.3, 2.6, 1.6, 2.4, 0xe2e8f0, { opacity: 0.78 });
      b.box(1.2, 7.6, -0.6, 3.4, 1.5, 2.8, 0xf8fafc, { opacity: 0.7 });
      // Iconic hammerhead & silky sharks patrolling the warm "Sharkcano" waters!
      for (const [sx, sz] of [[-4.4, 2.6], [4.2, -2.4]] as [number, number][]) {
        b.box(sx, 0.72, sz, 1.6, 0.35, 0.55, 0x475569);
        b.box(sx, 1.07, sz, 0.35, 0.55, 0.16, 0x334155); // Dorsal fin
      }
      return true;
    }

    case 'sbrennellatoll': {
      // Rennell Island UNESCO Lake Tegano Atoll — world's largest raised coral atoll cliffs enclosing brackish Lake Tegano & tiny limestone islets
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.25 });
      // Raised 120-meter vegetated coral-limestone outer atoll rim
      b.box(0, 0.6, -4.2, 11.2, 2.6, 2.6, 0x15803d);
      b.box(0, 0.6, 4.2, 11.2, 2.2, 2.6, 0x16a34a);
      b.box(-4.6, 0.6, 0, 2.4, 2.4, 8.6, 0x166534);
      b.box(4.6, 0.6, 0, 2.4, 2.5, 8.6, 0x15803d);
      // Exposed pale raised coral-limestone cliff walls lining the inner lake
      b.box(0, 0.6, -2.8, 7.2, 1.4, 0.5, 0xd6d3d1);
      // Serene inland emerald-blue brackish Lake Tegano studded with forested karst islets
      b.box(0, 0.65, 0, 7.2, 0.35, 6.2, 0x0d9488, { emissive: 0x14b8a6, emissiveIntensity: 0.35 });
      for (const [ix, iz] of [[-1.6, -0.8], [1.4, 0.6], [-0.4, 1.6]] as [number, number][]) {
        b.box(ix, 1.0, iz, 1.5, 0.6, 1.3, 0xd6d3d1);
        b.box(ix, 1.6, iz, 1.7, 0.85, 1.5, 0x22c55e);
      }
      return true;
    }

    case 'sbskullisland': {
      // Skull Island Shrine (Vona Vona Lagoon) — sacred coral-stone ancestral shrine islet beneath towering tropical banyan trees
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      b.box(0, 0.6, 0, 9.6, 0.22, 8.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      // Mossy coral-rock islet rising from the tranquil Vona Vona lagoon
      b.box(0, 0.82, 0, 6.8, 1.2, 5.8, 0x78716c);
      b.box(0, 2.02, 0, 6.4, 0.45, 5.4, 0x15803d);
      // Sacred stacked coral-stone shrine cairn & woven shelter housing carved shell-ring artifacts
      b.box(0, 2.47, -0.2, 3.0, 1.6, 2.4, 0xd6d3d1);
      b.box(0, 4.07, -0.2, 3.6, 0.9, 3.0, 0x92400e); // Leaf-thatched shrine canopy
      b.box(-0.7, 2.8, 1.05, 0.55, 0.55, 0.45, 0xf8fafc); // Carved white shell ring & stone relic
      b.box(0.7, 2.8, 1.05, 0.55, 0.55, 0.45, 0xfef3c7);
      // Towering ancient tropical canopy tree shading the sanctuary
      b.box(-2.4, 2.47, -1.6, 0.7, 3.2, 0.7, 0x78350f);
      b.box(-1.6, 5.67, -1.4, 4.4, 1.4, 3.8, 0x166534);
      return true;
    }

    case 'sbmatanikocaves': {
      // Mataniko River Caves — dramatic jungle limestone river canyon, natural stone archway & stalactite cave waterfall
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Towering limestone karst cliff & natural arched cave entrance spanning the river
      b.box(-4.2, 0.65, -1.4, 4.4, 6.0, 6.6, 0xa8a29e);
      b.box(4.2, 0.65, -1.4, 4.4, 5.6, 6.6, 0x78716c);
      b.box(0, 4.45, -1.4, 4.8, 2.2, 5.6, 0xa8a29e); // Massive limestone cave bridge roof
      b.box(0, 6.65, -1.4, 12.6, 1.0, 6.8, 0x15803d); // Jungle canopy overhead
      // Glowing dark cave grotto & hanging limestone stalactites
      b.box(0, 0.65, -3.4, 4.6, 3.8, 1.8, 0x1e293b);
      for (const sx of [-1.2, 0.0, 1.2]) {
        b.box(sx, 3.45, -0.6, 0.35, 1.1, 0.35, 0xe7e5e4);
      }
      // Clear emerald Mataniko River emerging from the cave mouth with side waterfall
      b.box(0, 0.65, 1.4, 4.4, 0.3, 9.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.38 });
      b.box(2.0, 1.0, -0.6, 0.85, 3.6, 0.45, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      return true;
    }

    // ==========================================
    // MARSHALL ISLANDS (7)
    // ==========================================
    case 'mhbikini': {
      // Bikini Atoll UNESCO Lagoon — sweeping crescent coral atoll rim, translucent cyan lagoon & historic sunken reef memorial silhouette
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.25 });
      // Broad luminous turquoise coral lagoon interior
      b.box(0, 0.6, 0, 10.6, 0.22, 9.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.36 });
      // Sweeping low coral-sand atoll motu islands forming a crescent ring
      b.box(-2.4, 0.82, -3.8, 7.6, 0.55, 2.0, 0xfef9c3);
      b.box(3.8, 0.82, -1.2, 2.0, 0.55, 6.4, 0xfef9c3);
      b.box(-4.2, 0.82, 1.8, 1.8, 0.55, 4.6, 0xfef9c3);
      // Coconut palms crowning the sandy coral rim
      for (const [px, pz] of [[-4.4, -3.8], [-1.2, -3.8], [3.8, -2.4], [3.8, 0.6], [-4.2, 2.2]] as [number, number][]) {
        b.box(px, 1.37, pz, 0.3, 1.8, 0.3, 0x78350f);
        b.box(px, 3.17, pz, 1.6, 0.45, 1.6, 0x16a34a);
      }
      // Historic sunken naval reef wreck silhouette visible beneath the crystal-clear lagoon
      b.box(-0.2, 0.72, 0.6, 4.4, 0.45, 1.3, 0x475569, { opacity: 0.72 });
      b.box(0.6, 1.17, 0.6, 1.1, 0.65, 0.8, 0x64748b, { opacity: 0.75 });
      return true;
    }

    case 'mhmajurolaura': {
      // Majuro Laura Palm Beach & Ribbon Atoll — razor-thin palm-lined coral sand ribbon dividing deep blue Pacific from cyan lagoon
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1d4ed8, { emissive: 0x1e40af, emissiveIntensity: 0.25 });
      // Calm glowing turquoise Majuro Lagoon on the front half
      b.box(0, 0.6, 2.8, 12.8, 0.22, 5.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.38 });
      // Famous ultra-narrow curving ribbon coral sandbar widening into Laura Beach
      b.box(0, 0.82, -0.4, 12.8, 0.5, 2.8, 0xf8fafc);
      b.box(3.4, 0.82, -0.4, 5.0, 0.55, 4.2, 0xfef9c3); // Wide sandy Laura Point tip
      // Coastal road ribbon running down the thin atoll neck
      b.box(-2.8, 1.32, -0.4, 6.8, 0.1, 0.85, 0x475569);
      // Lush swaying coconut palm grove on Laura Point
      for (const [px, pz] of [[2.2, -1.2], [4.2, -0.8], [3.4, 0.8], [5.2, 0.4], [-3.8, -0.4]] as [number, number][]) {
        b.box(px, 1.37, pz, 0.3, 2.0, 0.3, 0x92400e);
        b.box(px, 3.37, pz, 1.7, 0.48, 1.7, 0x22c55e);
      }
      return true;
    }

    case 'mharnoatoll': {
      // Arno Atoll Turquoise Lagoon — idyllic outer-island ring of emerald motus, sandspits & traditional lateen-sail Marshallese outrigger
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.26 });
      b.box(0, 0.6, 0, 10.8, 0.24, 9.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.38 });
      // Pair of curved white-sand emerald coral islets with shallow sandbar bridge
      b.box(-3.6, 0.84, -2.4, 4.4, 0.5, 3.4, 0xfef9c3);
      b.box(-3.6, 1.34, -2.4, 3.2, 0.65, 2.2, 0x15803d);
      b.box(3.6, 0.84, 2.2, 4.2, 0.5, 3.4, 0xfef9c3);
      b.box(3.6, 1.34, 2.2, 3.0, 0.65, 2.2, 0x16a34a);
      b.box(0, 0.82, 0, 4.6, 0.16, 1.4, 0xfef3c7, { opacity: 0.72 }); // Submerged sandbar spit
      // Traditional swift Marshallese walap outrigger sailing across Arno's lagoon
      b.box(-0.6, 0.88, 2.6, 3.0, 0.42, 0.75, 0x92400e);
      b.box(-0.6, 1.3, 2.6, 0.14, 2.6, 0.14, 0x78350f);
      b.box(0.2, 2.3, 2.6, 1.8, 1.6, 0.14, 0xf8fafc); // Triangular pandanus sail
      // Palm trees on both islets
      for (const [px, pz] of [[-4.0, -2.4], [-2.8, -2.0], [3.6, 2.2]] as [number, number][]) {
        b.box(px, 1.99, pz, 0.3, 1.9, 0.3, 0x78350f);
        b.box(px, 3.89, pz, 1.7, 0.45, 1.7, 0x22c55e);
      }
      return true;
    }

    case 'mhenekoisland': {
      // Eneko Private Coral Island — castaway palm cay with thatched beachside cabanas, picnic jetty & glowing azure snorkel shallows
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.28 });
      b.box(0, 0.6, 0, 10.4, 0.22, 9.2, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.4 });
      // White coral-sand oval island oasis
      b.box(0, 0.82, -0.4, 7.6, 0.55, 6.2, 0xf8fafc);
      b.box(0, 1.37, -0.8, 5.8, 0.3, 4.2, 0x4d7c0f);
      // Pair of cozy pandanus-thatched island cabanas facing the turquoise lagoon
      for (const cx of [-1.8, 1.8]) {
        b.box(cx, 1.67, -1.2, 2.0, 1.3, 1.8, 0xfef3c7);
        b.box(cx, 2.97, -1.2, 2.5, 0.9, 2.3, 0xb45309);
      }
      // Wooden floating snorkel dock extending from the beach
      b.box(0, 1.0, 3.4, 1.4, 0.3, 3.4, 0x92400e);
      // Tall tropical coconut palms arching around the beach
      for (const [px, pz] of [[-3.2, 1.2], [3.2, 1.0], [0.0, -2.6]] as [number, number][]) {
        b.box(px, 1.37, pz, 0.32, 2.3, 0.32, 0x78350f);
        b.box(px, 3.67, pz, 1.9, 0.5, 1.9, 0x16a34a);
      }
      return true;
    }

    case 'mhrongelapreef': {
      // Rongelap Pristine Reef Wall — dramatic vertical Pacific coral drop-off bursting with sea fans, glowing reef fish & manta ray
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1e3a8a, { emissive: 0x1e40af, emissiveIntensity: 0.3 });
      // Steep terraced coral reef shelf dropping off into the deep indigo Pacific abyss
      b.box(-2.8, 0.6, -1.8, 7.2, 2.8, 7.6, 0x0d9488);
      b.box(-3.6, 3.4, -2.4, 5.4, 0.35, 6.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.38 });
      // Rich vertical reef-wall coral gardens clinging to the drop-off edge
      b.box(0.8, 2.2, -3.2, 1.4, 1.5, 1.4, 0xf43f5e, { emissive: 0xe11d48, emissiveIntensity: 0.35 });
      b.box(0.8, 1.6, -0.4, 1.5, 1.6, 1.5, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(-0.6, 2.0, 2.0, 1.8, 1.2, 1.4, 0xa855f7, { emissive: 0x9333ea, emissiveIntensity: 0.35 });
      b.box(-3.6, 3.75, -1.8, 2.0, 1.0, 1.8, 0xec4899);
      // Graceful giant oceanic manta ray gliding over the deep blue drop-off!
      b.box(3.4, 2.8, 1.4, 3.4, 0.3, 1.9, 0x1e293b);
      b.box(3.4, 2.75, 1.4, 2.0, 0.2, 1.2, 0xe2e8f0);
      b.box(3.4, 2.8, 2.8, 0.16, 0.16, 1.6, 0x1e293b); // Whip tail
      return true;
    }

    case 'mhalelecanoes': {
      // Alele Museum & Outrigger Canoes — Marshallese cultural hall, woven stick-chart wave navigation frame & master-carved outrigger canoe
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xfef3c7);
      b.box(0, 0.65, 0, 11.2, 0.4, 9.8, 0xe7e5e4);
      // Modern tropical Alele Museum pavilion with wide overhanging timber roof
      b.box(-2.2, 1.05, -2.0, 6.8, 2.8, 4.4, 0xf8fafc);
      b.box(-2.2, 3.85, -2.0, 7.6, 0.85, 5.2, 0x0f766e); // Teal-green tropical roof
      b.box(-2.2, 4.7, -2.0, 5.2, 0.6, 3.2, 0x115e59);
      // Iconic Marshallese Mattang Stick-Chart wave-navigation sculpture displayed on a bright pedestal!
      b.box(3.8, 1.05, -1.8, 2.6, 0.8, 2.6, 0xd97706);
      b.box(3.8, 1.85, -1.8, 2.4, 2.6, 0.25, 0x92400e); // Intersecting coconut-frond ribs
      b.box(3.8, 3.15, -1.8, 0.6, 0.6, 0.45, 0xf8fafc, { emissive: 0xfef9c3, emissiveIntensity: 0.45 }); // Cowrie shell island node
      // Master-crafted breadfruit-wood Marshallese racing outrigger canoe (korkor) displayed in courtyard
      b.box(0.4, 1.05, 2.6, 5.6, 0.65, 1.1, 0xb45309);
      b.box(0.4, 1.7, 2.6, 0.18, 2.8, 0.18, 0x78350f);
      b.box(1.4, 2.8, 2.6, 2.4, 1.8, 0.16, 0xfef9c3);
      b.box(0.4, 1.15, 4.0, 3.4, 0.25, 0.35, 0x78350f); // Outrigger ama float
      return true;
    }

    case 'mhlikiepvillage': {
      // Likiep Historic German-Era Village — charming 19th-century coral-plaster colonial homesteads, red roofs & whitewashed church beside palm lagoon
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xfef9c3);
      // Shimmering turquoise Likiep Lagoon shoreline along front edge
      b.box(0, 0.65, 4.2, 12.8, 0.22, 3.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      // Historic DeBrum plantation house (1888) with wide wrap-around colonial veranda & crimson roof
      b.box(-2.4, 0.65, -1.6, 5.6, 2.4, 4.2, 0xf8fafc);
      b.box(-2.4, 3.05, -1.6, 6.2, 1.1, 4.8, 0xb91c1c);
      b.box(-2.4, 4.15, -1.6, 4.0, 0.65, 2.8, 0x991b1b);
      for (const vx of [-4.6, -2.4, -0.2]) {
        b.box(vx, 0.65, 0.65, 0.3, 2.4, 0.3, 0x78350f);
      }
      // Historic Holy Rosary whitewashed German-era coral chapel with pitched steeple
      b.box(3.8, 0.65, -1.8, 3.2, 2.6, 3.8, 0xf1f5f9);
      b.box(3.8, 3.25, -1.8, 3.5, 0.9, 4.1, 0x0284c7);
      b.box(3.8, 4.15, -0.4, 1.1, 1.8, 1.1, 0xf8fafc);
      b.box(3.8, 5.95, -0.4, 0.2, 0.75, 0.2, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.5 });
      // Coastal palms framing the sandy heritage lane
      for (const px of [-5.4, 1.0, 5.4]) {
        b.box(px, 0.65, 1.8, 0.3, 2.1, 0.3, 0x78350f);
        b.box(px, 2.75, 1.8, 1.7, 0.45, 1.7, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // KIRIBATI (7)
    // ==========================================
    case 'kikiritimati': {
      // Kiritimati (Christmas Island) World's Largest Coral Atoll — vast turquoise salt-flat & lagoon flats famous for bonefish and seabirds
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Expansive blinding-bright turquoise & mint coral flats lacing the world's largest coral atoll landmass
      b.box(0, 0.6, 0, 11.4, 0.22, 10.2, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.38 });
      // Interlocking coral-sand peninsulas & emerald coconut islets surrounding the central lagoon
      b.box(-3.6, 0.82, -2.6, 4.6, 0.55, 4.2, 0xfef9c3);
      b.box(3.2, 0.82, -3.2, 5.2, 0.55, 2.8, 0xfef9c3);
      b.box(3.8, 0.82, 2.2, 4.0, 0.55, 4.4, 0xfef9c3);
      b.box(-3.8, 0.82, 3.0, 4.2, 0.55, 3.0, 0xfef9c3);
      // Iconic Kiritimati coconut palms & red-tailed tropicbird nesting scrub
      for (const [px, pz] of [[-4.2, -3.0], [-2.2, -2.2], [3.6, -3.2], [4.2, 2.4], [-3.8, 3.0]] as [number, number][]) {
        b.box(px, 1.37, pz, 0.3, 1.8, 0.3, 0x78350f);
        b.box(px, 3.17, pz, 1.7, 0.48, 1.7, 0x16a34a);
      }
      // Angler skiff drifting over the glowing bonefish flats
      b.box(0.0, 0.88, 0.6, 2.4, 0.38, 0.9, 0xf8fafc);
      b.box(0.0, 1.26, 0.6, 0.7, 0.35, 0.65, 0x0284c7);
      return true;
    }

    case 'kitarawacauseway': {
      // Tarawa South Lagoon Causeways — sweeping Nippon Causeway bridge linking palm-lined Bairiki & Betio coral islets across glowing lagoon
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.26 });
      b.box(0, 0.6, 0, 12.6, 0.22, 11.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.34 });
      // Pair of sandy palm-covered South Tarawa islets (Betio & Bairiki)
      b.box(-4.8, 0.82, 0, 3.0, 0.65, 7.6, 0xfef9c3);
      b.box(4.8, 0.82, 0, 3.0, 0.65, 7.6, 0xfef9c3);
      // Iconic 3.4 km elevated Nippon Causeway road & central boat-channel arch bridge linking the islets
      b.box(0, 1.15, 0, 10.6, 0.45, 2.2, 0x64748b);
      b.box(0, 1.6, 0, 10.6, 0.1, 0.22, 0xfacc15);
      b.box(0, 1.7, 0, 3.4, 0.5, 2.3, 0x94a3b8); // Arched bridge span over lagoon passage
      // Colorful island minibus crossing the causeway & palms on both islets
      b.box(-1.6, 1.65, 0.4, 1.4, 0.7, 0.75, 0xf97316);
      for (const [px, pz] of [[-5.0, -2.4], [-4.8, 2.4], [5.0, -2.2], [4.8, 2.6]] as [number, number][]) {
        b.box(px, 1.47, pz, 0.32, 2.0, 0.32, 0x78350f);
        b.box(px, 3.47, pz, 1.8, 0.48, 1.8, 0x16a34a);
      }
      return true;
    }

    case 'kiphoenixatoll': {
      // Phoenix Islands UNESCO Marine Protected Atoll (PIPA) — remote untouched turquoise ring atoll teeming with coral reefs & sea turtles
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1e3a8a, { emissive: 0x1d4ed8, emissiveIntensity: 0.28 });
      // Glowing outer coral reef ring & sapphire-cyan protected inner atoll lagoon
      b.box(0, 0.6, 0, 10.2, 0.25, 9.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.4 });
      b.box(0, 0.82, 0, 6.2, 0.18, 5.4, 0x22d3ee, { emissive: 0x38bdf8, emissiveIntensity: 0.38 });
      // Pristine uninhabited white-sand coral ring (Kanton/Nikumaroro style)
      b.box(0, 0.85, -3.4, 6.8, 0.45, 1.6, 0xf8fafc);
      b.box(-3.8, 0.85, 0, 1.6, 0.45, 6.4, 0xf8fafc);
      b.box(3.8, 0.85, 0, 1.6, 0.45, 6.4, 0xf8fafc);
      b.box(0, 0.85, 3.4, 5.2, 0.45, 1.4, 0xf8fafc);
      // Wild seabird scrub & bright coral bommies inside the UNESCO marine sanctuary
      b.box(-3.8, 1.3, -1.6, 1.2, 0.7, 2.6, 0x15803d);
      b.box(3.8, 1.3, 1.2, 1.2, 0.7, 2.6, 0x16a34a);
      b.box(-1.2, 0.9, -0.8, 1.3, 0.55, 1.3, 0xf43f5e, { emissive: 0xe11d48, emissiveIntensity: 0.35 });
      b.box(1.4, 0.9, 0.8, 1.2, 0.5, 1.2, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      // Green sea turtle swimming through the lagoon pass
      b.box(0.0, 0.95, 2.2, 0.95, 0.28, 1.1, 0x15803d);
      return true;
    }

    case 'kiabaiangmaneaba': {
      // Abaiang Maneaba Traditional Meeting House — monumental low-eaved I-Kiribati pandanus-thatched civic hall on coral-stone pillars
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xfef9c3);
      // Clean coral-gravel village ceremonial ground (marae)
      b.box(0, 0.65, 0, 10.6, 0.35, 9.2, 0xf8fafc);
      // Signature carved coral-limestone perimeter pillars supporting the gigantic low-hanging Maneaba roof
      for (const mx of [-4.2, -1.4, 1.4, 4.2]) {
        b.box(mx, 1.0, -2.6, 0.55, 1.6, 0.55, 0xd6d3d1);
        b.box(mx, 1.0, 2.6, 0.55, 1.6, 0.55, 0xd6d3d1);
      }
      // Woven pandanus floor mats inside the open-air community hall
      b.box(0, 1.0, 0, 8.2, 0.16, 4.8, 0xfde68a);
      // Monumental steeply pitched tiered coconut-and-pandanus thatched Maneaba roof
      b.box(0, 2.5, 0, 10.0, 1.2, 6.8, 0xb45309);
      b.box(0, 3.7, 0, 8.4, 1.2, 5.2, 0x92400e);
      b.box(0, 4.9, 0, 6.6, 1.1, 3.6, 0x78350f);
      b.box(0, 6.0, 0, 5.2, 0.85, 2.0, 0x92400e);
      b.box(0, 6.85, 0, 4.6, 0.45, 0.65, 0xd97706); // Woven ridge beam
      // Flanking coconut palms
      b.box(-5.2, 0.65, 4.2, 0.32, 2.4, 0.32, 0x78350f);
      b.box(-5.2, 3.05, 4.2, 1.8, 0.5, 1.8, 0x16a34a);
      return true;
    }

    case 'kimillenniumisland': {
      // Millennium (Caroline) Island First Sunrise on Earth — UTC+14 coral atoll bathed in glowing golden-crimson dawn sunbeams
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1d4ed8, { emissive: 0x1e40af, emissiveIntensity: 0.25 });
      b.box(0, 0.6, 0.8, 10.6, 0.22, 8.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      // Crescent coral islets of Caroline Atoll
      b.box(-2.8, 0.82, 1.4, 4.4, 0.5, 3.8, 0xfef9c3);
      b.box(2.8, 0.82, 1.8, 4.2, 0.5, 3.6, 0xfef9c3);
      for (const [px, pz] of [[-3.4, 1.4], [-1.8, 1.0], [2.6, 1.6], [3.8, 2.2]] as [number, number][]) {
        b.box(px, 1.32, pz, 0.3, 1.9, 0.3, 0x78350f);
        b.box(px, 3.22, pz, 1.7, 0.48, 1.7, 0x15803d);
      }
      // Radiant First Sunrise on Earth golden-orange solar disc rising over the eastern Pacific horizon!
      b.box(0, 1.6, -4.4, 4.8, 3.6, 0.65, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.85 });
      b.box(0, 2.4, -4.1, 3.2, 2.4, 0.65, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 });
      // Golden sunrise reflection path shimmering across the central lagoon
      b.box(0, 0.84, -0.8, 2.4, 0.12, 6.2, 0xfde047, { emissive: 0xfacc15, emissiveIntensity: 0.65 });
      return true;
    }

    case 'kitabuaeran': {
      // Tabuaeran (Fanning) Atoll Lagoon — jewel-ring atoll with turquoise entrance pass, emerald palms & traditional woven outrigger boats
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.26 });
      b.box(0, 0.6, 0, 10.6, 0.24, 9.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.38 });
      // Lush emerald-fringed oval ring of Fanning Atoll with iconic English Harbor opening on front
      b.box(0, 0.84, -3.6, 8.8, 0.55, 2.2, 0xfef9c3);
      b.box(-4.0, 0.84, 0.2, 2.2, 0.55, 6.6, 0xfef9c3);
      b.box(4.0, 0.84, 0.2, 2.2, 0.55, 6.6, 0xfef9c3);
      b.box(-2.4, 0.84, 3.6, 3.2, 0.55, 1.8, 0xfef9c3);
      b.box(2.4, 0.84, 3.6, 3.2, 0.55, 1.8, 0xfef9c3);
      // Dense Fanning Island palm groves
      for (const [px, pz] of [[-3.6, -3.6], [0.0, -3.6], [3.6, -3.6], [-4.0, 0.6], [4.0, 0.6]] as [number, number][]) {
        b.box(px, 1.39, pz, 0.32, 2.0, 0.32, 0x78350f);
        b.box(px, 3.39, pz, 1.8, 0.5, 1.8, 0x16a34a);
      }
      // Sailboat entering the sparkling turquoise English Harbor pass
      b.box(0, 0.88, 2.2, 1.0, 0.45, 2.6, 0xf8fafc);
      b.box(0, 1.33, 2.2, 0.14, 2.4, 0.14, 0xd6d3d1);
      b.box(0, 2.4, 1.6, 0.12, 1.7, 1.4, 0xfef9c3);
      return true;
    }

    case 'kibutaritari': {
      // Butaritari Palm Beaches — Kiribati's lush "green island" atoll with breadfruit trees, golden crescent beach & wooden stilted fishing huts
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.26 });
      b.box(0, 0.6, 2.2, 12.6, 0.24, 6.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.34 });
      // Wide sunlit golden-white sandy beach & lush emerald breadfruit-and-taro interior
      b.box(0, 0.65, -2.4, 12.6, 0.55, 4.6, 0xfef9c3);
      b.box(0, 1.2, -3.8, 12.6, 0.65, 2.8, 0x15803d);
      // Traditional over-water stilted thatched fishing hut (buia) standing in the turquoise shallows
      b.box(2.8, 0.6, 1.8, 2.6, 1.2, 2.4, 0x78350f); // Stilts
      b.box(2.8, 1.8, 1.8, 2.8, 1.1, 2.6, 0xfef3c7);
      b.box(2.8, 2.9, 1.8, 3.4, 1.2, 3.2, 0xb45309); // Steep thatched roof
      // Lush rain-fed palms & breadfruit trees framing Butaritari's shore
      for (const [px, pz] of [[-4.4, -2.2], [-1.4, -2.6], [1.8, -2.8], [4.8, -2.0]] as [number, number][]) {
        b.box(px, 1.2, pz, 0.36, 2.4, 0.36, 0x78350f);
        b.box(px, 3.6, pz, 2.1, 0.65, 2.1, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // NAURU (7)
    // ==========================================
    case 'nranibare': {
      // Anibare Bay Coral Pinnacles & Beach — Nauru's iconic white-sand crescent framed by towering jagged coral-limestone sea spires!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      b.box(0, 0.6, 2.0, 12.6, 0.24, 6.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.36 });
      // White surf foam & sweeping sandy Anibare Bay crescent
      b.box(0, 0.84, -0.4, 12.6, 0.14, 0.8, 0xf8fafc);
      b.box(0, 0.65, -3.2, 12.6, 0.65, 4.8, 0xfef9c3);
      // Signature Nauru jagged ancient coral-limestone pinnacles jutting dramatically out of the turquoise surf!
      for (const [rx, rz, rh] of [[-4.4, 2.4, 3.4], [-2.0, 3.2, 2.6], [1.4, 2.8, 3.8], [4.2, 2.0, 3.1], [3.2, 3.8, 2.2]] as [number, number, number][]) {
        b.box(rx, 0.8, rz, 1.2, rh * 0.6, 1.2, 0xa8a29e);
        b.box(rx, 0.8 + rh * 0.6, rz, 0.72, rh * 0.4, 0.72, 0xd6d3d1);
        b.box(rx, 0.8 + rh, rz, 0.38, 0.45, 0.38, 0xe7e5e4);
      }
      // Coastal pandanus & coconut palms along the white beach
      for (const px of [-4.2, -0.4, 4.2]) {
        b.box(px, 1.3, -3.6, 0.32, 2.2, 0.32, 0x78350f);
        b.box(px, 3.5, -3.6, 1.8, 0.5, 1.8, 0x16a34a);
      }
      return true;
    }

    case 'nrcommandridge': {
      // Command Ridge Scenic Overlook (71 m) — Nauru's highest central limestone plateau summit with historic WWII relics & panoramic Pacific views
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Stepped coral-limestone plateau rising to the 71-meter Command Ridge crest
      b.box(0, 0.65, -0.4, 10.6, 2.0, 9.0, 0x78716c);
      b.box(0, 2.65, -0.6, 7.8, 2.0, 6.8, 0xa8a29e);
      b.box(0, 4.65, -0.8, 5.6, 0.6, 4.8, 0x4d7c0f);
      // Historic weathered concrete bunker lookout & WWII twin coastal defense relic
      b.box(-1.2, 5.25, -1.2, 2.6, 1.5, 2.2, 0x64748b);
      b.box(1.4, 5.25, -0.2, 1.6, 0.8, 1.6, 0x57534e);
      b.box(2.2, 5.75, 0.4, 2.0, 0.28, 0.28, 0x44403c); // Weathered historic turret barrel
      // Summit communications mast & overlook viewing rail
      b.box(-1.6, 6.75, -1.6, 0.35, 2.8, 0.35, 0xe2e8f0);
      b.box(-1.6, 9.55, -1.6, 0.45, 0.45, 0.45, 0xef4444, { emissive: 0xef4444, emissiveIntensity: 0.7 });
      // Tropical noddy-bird trees clinging to the limestone ridge
      for (const [tx, tz] of [[-4.2, 2.6], [4.0, 2.2]] as [number, number][]) {
        b.box(tx, 2.65, tz, 0.4, 1.5, 0.4, 0x78350f);
        b.box(tx, 4.15, tz, 1.8, 0.9, 1.8, 0x16a34a);
      }
      return true;
    }

    case 'nrbuadalagoon': {
      // Buada Inland Freshwater Palm Lagoon — lush sunken emerald amphitheater cradling Nauru's serene freshwater lake & ringed by palms
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Elevated verdant limestone bowl rim encircling the tranquil inland lagoon
      b.box(0, 0.65, -4.4, 12.2, 2.0, 2.6, 0x16a34a);
      b.box(-4.8, 0.65, 0, 2.6, 1.8, 9.4, 0x15803d);
      b.box(4.8, 0.65, 0, 2.6, 1.8, 9.4, 0x15803d);
      b.box(0, 0.65, 4.4, 12.2, 1.4, 2.4, 0x4d7c0f);
      // Serene landlocked emerald-turquoise Buada Lagoon basin
      b.box(0, 0.68, 0, 7.6, 0.35, 6.8, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.36 });
      b.box(0, 0.98, 0, 5.4, 0.14, 4.6, 0x2dd4bf, { emissive: 0x14b8a6, emissiveIntensity: 0.35 });
      // Charming lakeside wooden stilt gazebo & dense ring of banana & coconut palms
      b.box(2.2, 1.0, -2.0, 1.8, 1.2, 1.6, 0xfef3c7);
      b.box(2.2, 2.2, -2.0, 2.2, 0.7, 2.0, 0xb45309);
      for (const [px, pz] of [[-4.4, -3.2], [-4.6, 1.8], [4.6, -2.8], [4.4, 2.2], [0.0, -4.2]] as [number, number][]) {
        b.box(px, 2.45, pz, 0.32, 1.9, 0.32, 0x78350f);
        b.box(px, 4.35, pz, 1.8, 0.55, 1.8, 0x22c55e);
      }
      return true;
    }

    case 'nrmoquawell': {
      // Moqua Underground Limestone Well — mystical subterranean karst cavern illuminated by sunbeam over a glowing crystal freshwater pool
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x44403c);
      // Dramatic cutaway limestone cave chamber with overhanging karst roof & skylight opening
      b.box(-4.4, 0.65, -0.6, 3.8, 5.8, 9.6, 0x78716c);
      b.box(4.4, 0.65, -0.6, 3.8, 5.8, 9.6, 0x57534e);
      b.box(0, 0.65, -4.4, 6.2, 5.8, 2.6, 0x44403c);
      b.box(0, 5.45, -1.6, 6.6, 1.2, 6.6, 0xa8a29e);
      b.box(0, 6.65, -1.6, 12.6, 0.75, 7.6, 0x15803d); // Tropical surface canopy above cave
      // Hanging limestone stalactites framing the subterranean grotto
      for (const [sx, sz] of [[-1.6, -2.2], [0.0, -2.6], [1.6, -2.0], [-1.2, 0.6], [1.4, 0.8]] as [number, number][]) {
        b.box(sx, 3.8, sz, 0.42, 1.7, 0.42, 0xe7e5e4);
      }
      // Luminous crystal-clear subterranean turquoise freshwater well pool & descending light shaft
      b.box(0, 0.65, 0.8, 5.4, 0.45, 7.6, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.55 });
      b.box(0, 1.1, 0.4, 1.8, 4.4, 1.8, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.5, opacity: 0.32 });
      return true;
    }

    case 'nrpinnacles': {
      // Nauru Phosphate Limestone Pinnacle Fields ("Topside") — surreal lunar forest of towering jagged pale-grey fossil coral monoliths
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x92400e); // Rust-ochre Topside mineral earth
      b.box(0, 0.65, 0, 12.2, 0.25, 11.0, 0xb45309);
      // Iconic surreal labyrinth of towering jagged ancient coral-limestone spires left behind on Topside!
      const spires: [number, number, number, number][] = [
        [-4.2, -3.2, 1.4, 5.4],
        [-1.6, -3.6, 1.6, 6.6],
        [1.8, -3.0, 1.5, 5.8],
        [4.4, -2.4, 1.3, 4.8],
        [-3.4, 0.2, 1.5, 6.0],
        [-0.2, 0.0, 1.7, 7.2],
        [3.0, 0.6, 1.5, 5.5],
        [-4.0, 3.2, 1.3, 4.4],
        [-0.8, 3.4, 1.4, 5.0],
        [2.6, 3.4, 1.4, 4.6],
      ];
      for (const [sx, sz, sw, sh] of spires) {
        b.box(sx, 0.9, sz, sw, sh * 0.6, sw, 0xa8a29e);
        b.box(sx, 0.9 + sh * 0.6, sz, sw * 0.65, sh * 0.4, sw * 0.65, 0xd6d3d1);
        b.box(sx, 0.9 + sh, sz, sw * 0.35, 0.65, sw * 0.35, 0xf5f5f4);
      }
      // Resilient green tropical ferns regenerating between the ancient coral monoliths
      for (const [fx, fz] of [[-2.0, 1.8], [1.2, -1.4], [4.2, 2.2]] as [number, number][]) {
        b.box(fx, 0.9, fz, 1.4, 0.75, 1.4, 0x16a34a);
      }
      return true;
    }

    case 'nrmenengreef': {
      // Meneng Coastal Reefs — dramatic turquoise tide pools, coral reef flat shelf & historic cantilever marine overlook
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.28 });
      // Shallow flat intertidal reef platform with glowing aquamarine tide pools
      b.box(0, 0.6, 1.2, 12.6, 0.35, 7.6, 0xd6d3d1);
      b.box(-2.8, 0.95, 1.6, 3.8, 0.16, 3.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.42 });
      b.box(2.8, 0.95, 1.8, 3.8, 0.16, 3.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.42 });
      // Breaking Pacific white surf line along the outer reef edge
      b.box(0, 0.85, 5.0, 12.6, 0.22, 0.85, 0xf8fafc);
      // Elevated green Meneng coastal headland & white seaside hotel terrace
      b.box(0, 0.6, -3.6, 12.6, 1.6, 3.8, 0x15803d);
      b.box(-1.2, 2.2, -3.8, 5.4, 2.0, 2.4, 0xf8fafc);
      b.box(-1.2, 4.2, -3.8, 5.8, 0.45, 2.7, 0x0284c7);
      // Weathered coral rock outcrops dotting the reef shelf
      b.box(-0.2, 0.95, 2.4, 1.2, 1.6, 1.2, 0xa8a29e);
      b.box(4.8, 0.95, 0.4, 1.1, 1.4, 1.1, 0x78716c);
      return true;
    }

    case 'nrciviccentre': {
      // Civic Centre & Coastal Ring (Aiwo / Yaren) — modern tropical Pacific civic pavilion, coastal ring road & iconic Nauru phosphate cantilever pier
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.26 });
      // Coastal strip & Nauru's famous 19 km island ring road hugging the shore
      b.box(0, 0.6, -1.8, 12.8, 0.65, 7.6, 0x15803d);
      b.box(0, 1.25, 0.4, 12.8, 0.14, 1.5, 0x475569);
      b.box(0, 1.39, 0.4, 12.8, 0.06, 0.18, 0xfacc15);
      // Modern Yaren / Aiwo Civic Centre with sweeping white tropical wave roof & Nauru 12-point star emblem
      b.box(-2.4, 1.25, -2.8, 6.2, 2.4, 3.8, 0xf8fafc);
      b.box(-2.4, 3.65, -2.8, 6.8, 0.6, 4.4, 0x1d4ed8); // Deep Pacific blue roof
      b.box(-2.4, 2.5, -0.85, 1.1, 1.1, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 }); // Star emblem
      // Iconic towering steel Aiwo Cantilever marine pier jutting straight out over the deep blue Pacific
      b.box(3.4, 1.25, -1.8, 1.8, 4.2, 1.8, 0x64748b);
      b.box(3.4, 4.6, 1.2, 1.2, 0.75, 6.4, 0x94a3b8); // Dramatic overhanging steel cantilever arm!
      b.box(3.4, 3.4, 4.0, 0.85, 1.2, 0.85, 0xf97316); // Loading chute head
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
