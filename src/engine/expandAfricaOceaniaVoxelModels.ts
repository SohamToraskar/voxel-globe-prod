import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for the 32 real-world Africa & Oceania + South Africa hotspots!
export function buildExpandAfricaOceaniaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // MOROCCO
    case 'festanneries': {
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0xd4a96a); // Stone tannery courtyard
      // Ochre Fes el-Bali Medina viewing balconies surrounding back & left!
      b.box(0, 0.75, -4.4, 12.2, 4.8, 2.8, 0xc2935b);
      b.box(-4.8, 0.75, 0.4, 2.6, 4.2, 8.8, 0xd4a359);
      // Iconic colorful honeycomb stone dye vats (saffron, poppy red, indigo, emerald, cream)!
      const vats: [number, number, number][] = [
        [-2.0, -1.2, 0xfacc15], [0.2, -1.2, 0xdc2626], [2.4, -1.2, 0x1d4ed8], [4.4, -1.2, 0xf8fafc],
        [-2.0, 1.2, 0xf97316], [0.2, 1.2, 0x16a34a], [2.4, 1.2, 0xfacc15], [4.4, 1.2, 0xb91c1c],
        [-1.0, 3.6, 0x2563eb], [1.4, 3.6, 0xf59e0b], [3.6, 3.6, 0xf8fafc],
      ];
      for (const [vx, vz, col] of vats) {
        b.box(vx, 0.75, vz, 1.8, 0.85, 1.8, 0xe7dfd1); // stone vat rim
        b.box(vx, 1.55, vz, 1.35, 0.16, 1.35, col); // vivid natural dye!
      }
      return true;
    }

    case 'essaouira': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x0284c7); // Breezy Atlantic harbor
      // 1760s honey-stone Skala sea ramparts & circular brass-cannon turret!
      b.box(0, 0.55, -2.4, 11.8, 3.6, 5.0, 0xe8c78b);
      b.box(-4.0, 4.15, -2.4, 2.8, 2.8, 2.8, 0xd4a96a); // circular Skala bastion!
      for (const cx of [-1.0, 1.4, 3.8]) {
        b.box(cx, 4.15, 0.1, 0.45, 0.45, 1.4, 0x334155); // bronze sea cannons
      }
      // Iconic sea of bright cobalt-blue Moroccan wooden fishing boats!
      for (const [bx, bz] of [[-3.2, 2.6], [-0.4, 3.2], [2.4, 2.2], [4.4, 3.4]]) {
        b.box(bx, 0.55, bz, 1.5, 0.65, 3.0, 0x2563eb);
        b.box(bx, 1.2, bz, 1.2, 0.2, 2.4, 0xf8fafc);
      }
      return true;
    }

    case 'jardinmajorelle': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x15803d); // Lush Marrakesh botanical garden
      b.box(0, 0.7, 2.6, 5.2, 0.25, 3.6, 0x0ea5e9); // serene lily reflecting basin
      // Trademark electric Majorelle-Blue Art Deco cubist villa!
      b.box(0, 0.7, -2.2, 8.2, 4.8, 4.4, 0x1d4ed8, { emissive: 0x1e40af, emissiveIntensity: 0.45 });
      b.box(0, 5.5, -2.2, 4.4, 1.6, 3.2, 0x2563eb);
      // Iconic sunny canary-yellow Moroccan terracotta urns & giant cacti!
      for (const ux of [-3.6, 3.6]) {
        b.box(ux, 0.7, 2.4, 1.4, 1.6, 1.4, 0xfacc15);
      }
      for (const cx of [-4.6, 4.6]) {
        b.box(cx, 0.7, -0.4, 0.75, 4.2, 0.75, 0x16a34a);
      }
      return true;
    }

    // NEW ZEALAND
    case 'waitomocaves': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x0f172a); // Dark subterranean river
      // Dark limestone vaulted cavern walls & roof!
      b.box(-5.0, 0.55, 0, 2.4, 7.2, 11.2, 0x1e293b);
      b.box(5.0, 0.55, 0, 2.4, 7.2, 11.2, 0x1e293b);
      b.box(0, 6.8, -0.6, 11.6, 1.6, 10.4, 0x0f172a);
      // Tens of thousands of neon-blue bioluminescent Glowworm threads lighting the ceiling!
      const dots = [[-3.2, -2.6], [-1.2, -1.8], [1.4, -2.4], [3.2, -1.4], [-2.4, 1.6], [0, 0.8], [2.6, 1.8], [-0.8, 3.2], [1.6, 3.4]];
      for (const [gx, gz] of dots) {
        b.box(gx, 6.2, gz, 0.55, 0.85, 0.55, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 1.3 });
      }
      // Silent wooden grotto skiff drifting underneath the starry ceiling!
      b.box(0, 0.55, 1.6, 1.6, 0.55, 4.4, 0x92400e);
      return true;
    }

    case 'franzjosef': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0x14532d); // Temperate emerald rainforest valley!
      // Flanking steep jungle-carpeted Southern Alps canyon cliffs
      b.box(-4.6, 0.8, -0.8, 3.6, 6.4, 9.6, 0x15803d);
      b.box(4.6, 0.8, -0.8, 3.6, 6.4, 9.6, 0x166534);
      // Colossal electric-blue crevassed Franz Josef Glacier tongue descending down center!
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.8 + i * 1.1, 3.4 - i * 1.8, 5.6 - i * 0.2, 1.4, 2.2, i % 2 === 0 ? 0xbae6fd : 0x38bdf8, {
          emissive: 0x0ea5e9,
          emissiveIntensity: 0.35,
        });
      }
      // Red scenic glacier-landing helicopter!
      b.box(1.2, 6.6, -2.0, 2.2, 1.0, 1.2, 0xef4444);
      b.box(1.2, 7.65, -2.0, 3.4, 0.14, 0.35, 0x1e293b);
      return true;
    }

    case 'aucklandsky': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.4, 0x0284c7); // Waitematā City of Sails Harbour
      b.box(0, 0, -2.0, 12.8, 0.85, 5.6, 0x475569); // Auckland downtown waterfront
      // Southern Hemisphere's tallest 328 m Auckland Sky Tower needle spire!
      b.box(0, 0.85, -2.0, 1.8, 7.4, 1.8, 0xe2e8f0);
      b.box(0, 7.0, -2.0, 3.4, 1.8, 3.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 }); // SkyWalk pod!
      b.box(0, 8.8, -2.0, 0.45, 3.8, 0.45, 0xf8fafc); // broadcast needle
      // Crisp white sailboats skimming Waitematā Harbour!
      for (const [bx, bz] of [[-3.2, 2.8], [2.8, 3.2]]) {
        b.box(bx, 0.55, bz, 2.4, 0.45, 0.95, 0xf8fafc);
        b.box(bx, 1.0, bz, 0.18, 2.6, 1.4, 0xf8fafc);
      }
      return true;
    }

    // KENYA
    case 'giraffemanor': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0x16a34a); // Leafy Lang'ata lawn
      // 1932 red-brick & ivy-clad Scottish-style Giraffe Manor!
      b.box(-1.6, 0.75, -1.8, 7.4, 4.4, 4.6, 0x991b1b);
      b.box(-1.6, 5.15, -1.8, 7.8, 1.6, 5.0, 0x334155);
      b.box(-4.2, 1.4, 0.55, 2.4, 3.0, 0.16, 0x15803d); // lush climbing green ivy!
      b.box(0.8, 2.8, 0.55, 1.4, 1.4, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 }); // open manor window!
      // Tall friendly Rothschild's Giraffes peeking straight up to the manor windows!
      for (const [gx, gz] of [[1.6, 2.0], [4.0, 2.8]]) {
        b.box(gx, 0.75, gz, 1.4, 1.8, 1.0, 0xf59e0b);
        b.box(gx - 0.3, 2.55, gz - 0.2, 0.5, 3.0, 0.5, 0xfacc15); // long neck reaching window!
        b.box(gx - 0.6, 5.2, gz - 0.4, 0.95, 0.55, 0.55, 0xb45309);
      }
      return true;
    }

    case 'mombasafort': {
      b.box(0, 0, 3.2, 12.8, 0.55, 4.4, 0x0284c7); // Mombasa Indian Ocean harbor
      b.box(0, 0, -1.8, 12.8, 0.85, 6.0, 0xd4b483);
      // 1593 UNESCO coral-stone Fort Jesus on left
      b.box(-2.8, 0.85, -2.0, 6.2, 3.8, 4.8, 0xd99b66);
      b.box(-5.2, 0.85, 0.2, 2.0, 4.4, 2.0, 0xc2855a);
      // Iconic giant crisscrossed white aluminum Mombasa Tusks ("M") on right!
      b.box(2.2, 0.85, 0.6, 0.7, 5.4, 0.7, 0xf8fafc);
      b.box(4.8, 0.85, 0.6, 0.7, 5.4, 0.7, 0xf8fafc);
      b.box(3.5, 5.2, 0.6, 3.6, 0.75, 0.75, 0xf8fafc); // iconic crossed white arch!
      return true;
    }

    // TANZANIA
    case 'nungwibeach': {
      b.box(0, 0, 2.0, 12.8, 0.55, 7.6, 0x22d3ee); // Non-tidal electric turquoise Nungwi Bay!
      b.box(0, 0, -3.0, 12.8, 0.85, 4.6, 0xf8fafc); // Sugar-white coral sand
      // Makuti-thatched Zanzibar beach bungalow & leaning palms
      b.box(-2.8, 0.85, -3.2, 3.6, 1.8, 3.0, 0xfef3c7);
      b.box(-2.8, 2.65, -3.2, 4.4, 1.5, 3.6, 0xa16207);
      b.box(2.6, 0.85, -3.4, 0.45, 4.0, 0.45, 0x78350f);
      b.box(2.6, 4.85, -3.2, 2.8, 0.8, 2.6, 0x16a34a);
      // Pair of traditional Swahili wooden dhows with billowing sunset sails!
      for (const [dx, dz] of [[-1.6, 2.8], [2.6, 2.0]]) {
        b.box(dx, 0.55, dz, 3.4, 0.65, 1.2, 0x78350f);
        b.box(dx, 1.2, dz, 2.2, 2.8, 0.2, 0xfef3c7);
      }
      return true;
    }

    case 'lakemanyara': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.6, 0x38bdf8); // Alkaline Lake Manyara shore
      b.box(2.4, 0.55, 2.6, 3.8, 0.2, 2.6, 0xf472b6); // pink flamingos
      b.box(0, 0, -2.2, 12.8, 0.9, 5.6, 0x65a30d); // Lush groundwater forest
      // Towering flat-top Umbrella Acacia with iconic Tree-Climbing Manyara Lion!
      b.box(-1.6, 0.9, -1.6, 0.85, 4.6, 0.85, 0x78350f);
      b.box(-1.6, 5.5, -1.6, 6.2, 0.85, 4.8, 0x15803d); // wide leafy canopy!
      b.box(-1.6, 6.35, -1.2, 2.6, 1.2, 1.2, 0xf59e0b); // golden lion lounging in tree!
      b.box(-0.1, 6.65, -1.2, 1.1, 1.1, 1.1, 0xb45309); // shaggy lion mane!
      return true;
    }

    // NAMIBIA
    case 'swakopmund': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x0284c7); // Atlantic surf
      b.box(0, 0, -2.6, 12.8, 0.9, 5.2, 0xe8b974); // Golden Namib dune beach!
      // 1902 candy-striped red-and-white Swakopmund Lighthouse on left!
      const bands = [0xf8fafc, 0xdc2626, 0xf8fafc, 0xdc2626];
      bands.forEach((col, i) => {
        b.box(-3.2, 0.9 + i * 1.8, -2.4, 2.0, 1.8, 2.0, col);
      });
      b.box(-3.2, 8.1, -2.4, 2.1, 1.0, 2.1, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      // Historic 1905 Swakopmund Jetty stretching straight into crashing ocean waves!
      b.box(2.0, 1.4, 1.6, 1.8, 0.4, 8.0, 0x78350f);
      b.box(2.0, 1.8, 4.6, 3.2, 1.4, 2.4, 0xf8fafc); // iconic over-ocean pier restaurant!
      return true;
    }

    case 'spitzkoppe': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0xd4a359); // Golden Damaraland plain
      // Jagged 1,728 m burnt-gold granite "Matterhorn of Namibia" on left!
      b.box(-2.8, 0.8, -1.8, 6.4, 4.2, 5.2, 0xc2410c);
      b.box(-2.8, 5.0, -1.8, 4.2, 3.4, 3.6, 0xea580c);
      b.box(-2.8, 8.4, -1.8, 1.8, 2.4, 1.8, 0xf97316);
      // Iconic glowing natural granite Rock Arch bridge on right!
      b.box(1.4, 0.8, 2.0, 1.8, 4.4, 2.2, 0xd97706);
      b.box(5.0, 0.8, 2.0, 1.8, 4.4, 2.2, 0xd97706);
      b.box(3.2, 4.4, 2.0, 5.4, 1.2, 2.2, 0xea580c); // natural stargazing bridge!
      return true;
    }

    // MADAGASCAR
    case 'saintemarie': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7); // Warm Humpback Whale Channel
      // Palm-fringed Île aux Nattes white beach cove on left!
      b.box(-3.6, 0.55, -2.4, 5.2, 0.9, 5.2, 0xf8fafc);
      b.box(-4.2, 1.45, -2.8, 0.45, 3.6, 0.45, 0x78350f);
      b.box(-4.2, 5.05, -2.8, 2.8, 0.85, 2.6, 0x16a34a);
      // Breaching Antarctic Humpback Whale leaping out of emerald-blue water!
      b.box(2.4, 0.55, 2.0, 4.6, 0.35, 3.6, 0xf0f9ff);
      b.box(2.4, 1.0, 2.0, 2.2, 3.8, 1.8, 0x1e293b);
      b.box(2.4, 4.8, 2.0, 1.6, 1.2, 1.4, 0x334155);
      b.box(3.8, 2.4, 2.0, 1.6, 0.55, 0.9, 0x475569);
      return true;
    }

    case 'andasibe': {
      b.box(0, 0, 0, 12.6, 0.85, 11.6, 0x14532d); // Lush eastern cloud jungle
      // Towering misty rainforest trees & giant emerald tree ferns!
      for (const [tx, tz, h] of [[-3.8, -2.2, 6.8], [3.6, -2.4, 7.2], [0, -0.6, 6.2]]) {
        b.box(tx, 0.85, tz, 1.0, h, 1.0, 0x78350f);
        b.box(tx, 0.85 + h, tz, 3.6, 2.0, 3.6, 0x15803d);
      }
      // Giant black-and-white Singing Indri Lemur perched upright in central canopy!
      b.box(0, 4.4, 0.4, 1.4, 2.2, 1.2, 0x0f172a);
      b.box(0, 5.0, 1.05, 1.0, 1.1, 0.2, 0xf8fafc); // signature panda-like white Indri patches!
      b.box(0, 6.6, 0.4, 1.1, 1.0, 1.0, 0x0f172a);
      return true;
    }

    // TUNISIA
    case 'djerbaisland': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.2, 0x06b6d4); // Mediterranean Flamingo beach
      b.box(0, 0, -2.0, 12.8, 0.85, 5.8, 0xfef9c3);
      // Iconic UNESCO whitewashed vaulted Djerba Menzel dome houses + colorful Djerbahood murals!
      b.box(-2.4, 0.85, -2.2, 5.2, 3.2, 4.0, 0xf8fafc);
      b.box(-2.4, 4.05, -2.2, 3.2, 1.8, 3.0, 0xf1f5f9); // vaulted dome
      b.box(-2.4, 1.6, -0.15, 3.0, 1.8, 0.16, 0xec4899); // vibrant Djerbahood street mural!
      b.box(3.2, 0.85, -2.2, 3.6, 2.8, 3.4, 0xf8fafc);
      b.box(3.2, 3.65, -2.2, 2.2, 1.4, 2.2, 0x38bdf8);
      // Pink flamingos wading in the warm shallows
      b.box(2.6, 0.55, 2.8, 0.85, 1.4, 0.65, 0xf472b6);
      return true;
    }

    case 'kairouan': {
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0xe7dfd1); // Sun-drenched marble courtyard
      const ochre = 0xd4b483;
      // Surrounding 414-column cloister arcades
      b.box(-4.8, 0.75, 0, 2.2, 2.8, 10.6, ochre);
      b.box(4.8, 0.75, 0, 2.2, 2.8, 10.6, ochre);
      // World's oldest still-standing square 3-tier Minaret (836 CE)!
      b.box(0, 0.75, -3.4, 4.0, 4.4, 4.0, 0xe8c78b);
      b.box(0, 5.15, -3.4, 2.8, 2.8, 2.8, ochre);
      b.box(0, 7.95, -3.4, 1.8, 1.8, 1.8, 0xf3ddb0); // ribbed dome crown!
      // Ribbed ochre Aghlabid sanctuary dome at front
      b.box(0, 0.75, 4.0, 4.2, 2.8, 2.6, ochre);
      b.box(0, 3.55, 4.0, 2.4, 1.6, 2.4, 0xe8c78b);
      return true;
    }

    case 'dougga': {
      b.box(0, 0, 0, 12.8, 0.85, 11.6, 0x65a30d); // Silvery Tunisian olive plateau
      const gold = 0xe8c78b;
      // 166 CE Capitol Temple with six soaring 10 m Corinthian columns & pediment!
      b.box(-2.0, 0.85, -1.4, 6.2, 1.4, 5.8, 0xd4b483); // temple podium
      for (const cx of [-4.2, -2.8, -1.2, 0.2]) {
        b.box(cx, 2.25, 1.0, 0.65, 5.2, 0.65, gold);
      }
      b.box(-2.0, 7.45, 1.0, 6.0, 1.4, 1.4, 0xf3ddb0); // triangular carved pediment!
      b.box(-2.0, 2.25, -2.6, 4.8, 5.0, 3.2, 0xd4b483); // cella sanctuary
      // Hilltop Roman semicircular stone theatre on right
      b.box(3.8, 0.85, 2.2, 4.2, 2.2, 3.8, 0xe7dfd1);
      return true;
    }

    // ETHIOPIA
    case 'bluenilefalls': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x0284c7); // Rushing Blue Nile Gorge
      // Wide basalt highland cliff & multi-curtain 45 m "Great Smoke" Tis Abay waterfall!
      b.box(0, 0.55, -2.6, 12.4, 5.8, 5.0, 0x44403c);
      b.box(0, 6.35, -2.6, 12.0, 0.75, 4.6, 0x15803d);
      for (const wx of [-4.2, -1.4, 1.4, 4.2]) {
        b.box(wx, 0.55, 0.1, 2.2, 5.8, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.75 });
      }
      // Historic 1626 stone arched Portuguese Bridge crossing the canyon right!
      b.box(3.0, 2.6, 3.4, 5.6, 0.7, 1.6, 0xb8ad9e);
      b.box(1.0, 0.55, 3.4, 1.0, 2.2, 1.6, 0x9c9284);
      b.box(5.0, 0.55, 3.4, 1.0, 2.2, 1.6, 0x9c9284);
      return true;
    }

    case 'addisababa': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0x15803d); // Entoto eucalyptus highlands
      const stone = 0xe7dfd1;
      // 1942 Copper-domed Holy Trinity Cathedral of Addis Ababa!
      b.box(0, 0.75, -0.8, 8.6, 4.2, 6.4, stone);
      b.box(0, 4.95, -0.8, 3.8, 2.4, 3.8, 0xd6cfc2);
      b.box(0, 7.35, -0.8, 3.2, 2.2, 3.2, 0x10b981); // oxidized copper dome!
      b.box(0, 9.55, -0.8, 0.55, 1.4, 0.55, 0xfacc15);
      // Flanking statues & traditional black clay Ethiopian coffee jebena pot monument!
      b.box(4.4, 0.75, 3.4, 1.4, 1.4, 1.4, 0x1e293b);
      b.box(4.4, 2.15, 3.4, 0.5, 1.4, 0.5, 0x1e293b);
      return true;
    }

    // BOTSWANA
    case 'moremicamp': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.6, 0x06b6d4); // Chief's Island Okavango lagoon
      b.box(0, 0, -2.2, 12.8, 0.9, 5.6, 0x15803d); // emerald island bush
      // Elevated luxury lantern-lit canvas safari tent on timber deck!
      b.box(-1.6, 0.9, -2.0, 6.4, 1.2, 4.6, 0x78350f); // raised teak deck
      b.box(-1.6, 2.1, -2.0, 5.2, 2.6, 3.8, 0xfef3c7); // cream safari canvas
      b.box(-1.6, 4.7, -2.0, 6.0, 1.2, 4.4, 0xa16207); // thatched flysheet roof
      b.box(-1.6, 2.8, -0.05, 2.2, 1.4, 0.16, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Open-top 4x4 safari cruiser splashing across the shallow lagoon!
      b.box(2.8, 0.65, 2.6, 3.6, 1.4, 1.8, 0xd4a96a);
      return true;
    }

    case 'kazungulabridge': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // 4-Nation Zambezi–Chobe confluence!
      // Gracefully curved white 2021 Kazungula Bridge deck!
      b.box(-4.2, 2.2, 1.2, 4.4, 0.55, 2.0, 0xe2e8f0);
      b.box(0, 2.2, 0.0, 4.8, 0.55, 2.0, 0xf8fafc);
      b.box(4.2, 2.2, -1.2, 4.4, 0.55, 2.0, 0xe2e8f0);
      // Sleek white diamond-shaped cable-stayed pylons!
      for (const [px, pz] of [[-2.4, 0.6], [2.4, -0.6]]) {
        b.box(px, 0.55, pz, 0.9, 8.2, 0.9, 0xf8fafc);
        b.box(px, 5.8, pz, 0.18, 3.4, 3.4, 0xbae6fd);
      }
      return true;
    }

    case 'kalaharilion': {
      b.box(0, 0, 0, 12.8, 0.85, 11.8, 0xd99b52); // Golden Deception Valley fossil riverbed!
      // Silhouetted desert acacia tree on left
      b.box(-3.8, 0.85, -2.6, 0.55, 3.8, 0.55, 0x78350f);
      b.box(-3.8, 4.65, -2.6, 4.2, 0.7, 3.0, 0x15803d);
      // Majestic iconic Black-Maned Kalahari Lion striding proudly in foreground!
      b.box(0.8, 0.85, 1.2, 4.4, 2.2, 1.8, 0xd97706); // muscular tawny torso
      b.box(3.0, 1.8, 1.2, 2.0, 2.6, 2.2, 0x1e293b); // signature thick jet-black Kalahari mane!
      b.box(3.8, 2.4, 1.2, 1.0, 1.1, 1.0, 0xf59e0b); // proud lion muzzle
      return true;
    }

    // SEYCHELLES
    case 'anselazio': {
      b.box(0, 0, 2.0, 12.8, 0.55, 7.6, 0x0284c7); // Crystal sapphire swimming bay
      b.box(0, 0, -3.0, 12.8, 0.85, 4.6, 0xf8fafc); // Flour-soft white sand crescent
      // Smooth sculpted granite boulders bookending both ends of the bay!
      b.box(-4.6, 0.85, -0.4, 3.4, 3.6, 4.2, 0xcbd5e1);
      b.box(4.6, 0.85, 0.2, 3.4, 3.0, 3.8, 0xd6c7c2);
      // Wide shady emerald Takamaka beach trees!
      for (const tx of [-1.4, 1.8]) {
        b.box(tx, 0.85, -3.4, 0.65, 2.4, 0.65, 0x78350f);
        b.box(tx, 3.25, -3.2, 3.8, 1.6, 3.2, 0x15803d);
      }
      return true;
    }

    case 'beauvallon': {
      b.box(0, 0, 2.2, 12.8, 0.55, 7.0, 0x06b6d4); // Beau Vallon sunset bay
      // Dramatic misty Silhouette Island peak rising on the bay horizon!
      b.box(3.4, 0.55, 3.6, 4.4, 3.2, 3.0, 0x15803d);
      b.box(0, 0, -2.8, 12.8, 0.85, 4.8, 0xfde68a); // Golden 3 km sunset beach
      // Lively colorful Bazar Labrin Creole sunset barbecue stalls!
      for (const [sx, col] of [[-3.6, 0xef4444], [-1.0, 0xfacc15], [1.6, 0x38bdf8]]) {
        b.box(sx, 0.85, -3.2, 2.2, 2.0, 2.2, col);
        b.box(sx, 2.85, -3.2, 2.6, 0.7, 2.6, 0xf8fafc);
      }
      return true;
    }

    case 'curieuseisle': {
      b.box(0, 0, 2.2, 12.8, 0.55, 6.8, 0x0d9488); // Emerald mangrove lagoon
      b.box(0, 0, -2.8, 12.8, 1.1, 4.8, 0xb91c1c); // Striking rust-red Curieuse iron earth!
      // Elevated wooden mangrove boardwalk winding over the water!
      b.box(-2.4, 1.2, 1.6, 2.0, 0.3, 6.8, 0x92400e);
      b.box(0.6, 1.2, 3.2, 5.2, 0.3, 1.8, 0x92400e);
      // Free-roaming friendly giant tortoises greeting visitors!
      for (const [tx, tz] of [[2.2, -1.8], [-2.2, -2.6]]) {
        b.box(tx, 1.1, tz, 2.2, 1.3, 1.8, 0x44403c);
        b.box(tx + 1.3, 1.4, tz, 0.7, 0.6, 0.6, 0x57534e);
      }
      return true;
    }

    // MAURITIUS
    case 'caudanwaterfront': {
      b.box(0, 0, 3.4, 12.8, 0.55, 4.0, 0x0284c7); // Port Louis Harbour
      b.box(0, 0, -1.8, 12.8, 0.85, 6.2, 0x64748b); // Caudan Promenade
      // Flanking pastel waterfront arcades
      b.box(-4.4, 0.85, -1.8, 3.0, 4.0, 5.6, 0xfef3c7);
      b.box(4.4, 0.85, -1.8, 3.0, 4.0, 5.6, 0xfde68a);
      // Iconic floating Rainbow Umbrella Sky hovering across Caudan Alley!
      const cols = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x38bdf8, 0xec4899];
      cols.forEach((col, i) => {
        b.box(-2.0 + (i % 3) * 2.0, 5.4, -3.0 + Math.floor(i / 3) * 2.6, 1.6, 0.65, 1.6, col, {
          emissive: col,
          emissiveIntensity: 0.35,
        });
      });
      return true;
    }

    case 'capmalheureux': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x22d3ee); // Glowing northern turquoise bay
      // Dramatic wedge-shaped Coin de Mire offshore islet!
      b.box(3.8, 0.55, 3.4, 3.8, 2.8, 2.4, 0x475569);
      b.box(0, 0, -2.6, 12.8, 0.9, 5.2, 0x16a34a); // green lawn shore
      // Iconic snow-white 1938 Notre-Dame Auxiliatrice Chapel with bright cherry-red roof!
      b.box(-1.6, 0.9, -2.2, 4.6, 2.8, 4.8, 0xf8fafc);
      b.box(-1.6, 3.7, -2.2, 5.2, 2.2, 5.2, 0xdc2626); // signature bright red pitched roof!
      b.box(-1.6, 5.9, -2.2, 1.2, 1.2, 1.2, 0xf8fafc);
      return true;
    }

    // FIJI
    case 'portdenarau': {
      b.box(0, 0, 1.6, 12.8, 0.55, 8.2, 0x06b6d4); // Port Denarau yacht marina
      b.box(0, 0, -3.4, 12.8, 0.85, 4.2, 0xe2e8f0); // marina village plaza
      // Thatched Fijian marina terminal & boardwalk piers!
      b.box(0, 0.85, -3.4, 6.8, 2.2, 3.0, 0xfef3c7);
      b.box(0, 3.05, -3.4, 7.4, 1.4, 3.4, 0xa16207);
      b.box(0, 0.9, 1.8, 1.4, 0.25, 6.4, 0x78350f); // central timber yacht pier
      // Bright yellow & white island-hopping Mamanuca/Yasawa catamarans!
      b.box(-3.2, 0.55, 2.2, 2.4, 0.85, 4.2, 0xfacc15);
      b.box(3.2, 0.55, 2.6, 2.4, 0.85, 4.2, 0xf8fafc);
      return true;
    }

    case 'sigatokadunes': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.8, 0x0284c7); // Coral Coast South Pacific surf
      b.box(0, 0.55, 0.2, 12.6, 0.2, 1.4, 0xf0f9ff); // foaming coral surf
      // Sweeping 60 m golden coastal ridges of Sigatoka Sand Dunes National Park!
      b.box(0, 0.55, -2.6, 12.4, 2.6, 5.2, 0xe8b974);
      b.box(-2.4, 3.15, -3.4, 7.8, 2.8, 3.4, 0xd99b52);
      b.box(3.2, 3.15, -3.2, 5.2, 2.2, 3.2, 0xf59e0b);
      // Ancient Lapita terracotta pottery vessel display marker & coastal palm
      b.box(4.2, 3.15, -1.2, 1.4, 1.6, 1.4, 0xb45309);
      return true;
    }

    case 'suvaharb': {
      b.box(0, 0, 3.2, 12.8, 0.55, 4.4, 0x0369a1); // Suva Harbour
      b.box(0, 0, -1.8, 12.8, 0.85, 6.0, 0x15803d); // Lush Colo-i-Suva hills
      // Stately 1914 snow-white colonial Grand Pacific Hotel with wide verandas!
      b.box(0, 0.85, -1.6, 9.8, 3.8, 4.2, 0xf8fafc);
      b.box(0, 4.65, -1.6, 10.2, 1.0, 4.6, 0x991b1b); // classic colonial red roof
      b.box(0, 2.4, 0.55, 8.6, 0.45, 0.4, 0xe2e8f0); // upper balcony veranda!
      // Misty emerald Colo-i-Suva rainforest waterfall hill behind
      b.box(3.2, 0.85, -4.4, 5.4, 5.4, 2.4, 0x166534);
      b.box(3.2, 0.85, -3.1, 1.2, 5.0, 0.4, 0xe0f2fe);
      return true;
    }

    // SOUTH AFRICA
    case 'capetownbokaap': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.2, 0x0284c7); // Table Bay V&A Harbour
      b.box(0, 0, -2.0, 12.8, 0.85, 5.8, 0x475569);
      // Iconic candy-colored rainbow Cape Malay townhouses of Bo-Kaap on left!
      const cols = [0xec4899, 0x4ade80, 0x38bdf8, 0xfacc15];
      cols.forEach((col, i) => {
        b.box(-4.6 + i * 2.1, 0.85, -2.4, 1.95, 3.2 + (i % 2) * 0.5, 3.2, col);
      });
      // Glowing white V&A Waterfront Cape Wheel & crimson Victorian Clock Tower on right!
      b.box(3.8, 0.85, -1.8, 2.0, 4.6, 2.0, 0xdc2626); // Red Clock Tower
      b.box(3.8, 5.45, -1.8, 1.6, 1.4, 1.6, 0x1e293b);
      b.box(3.8, 4.6, 2.2, 0.8, 4.8, 4.8, 0xf8fafc, { emissive: 0x38bdf8, emissiveIntensity: 0.55 }); // Cape Wheel!
      return true;
    }

    case 'stellenbosch': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0x15803d); // Rolling emerald Winelands!
      // Jagged purple Simonsberg mountain backdrop
      b.box(0, 0.8, -4.0, 12.2, 5.4, 3.0, 0x6d28d9);
      // Snow-white Cape Dutch manor with iconic ornate scalloped central gable!
      b.box(-1.0, 0.8, -1.0, 8.6, 3.2, 4.0, 0xf8fafc);
      b.box(-1.0, 4.0, -1.0, 9.0, 1.2, 4.4, 0x334155); // dark thatch roof
      b.box(-1.0, 4.0, 1.15, 2.8, 2.4, 0.35, 0xf8fafc); // iconic curved white Cape Dutch gable!
      // Charming vintage open-air green & cream Franschhoek Wine Tram!
      b.box(2.2, 0.8, 3.2, 4.8, 2.0, 1.6, 0x15803d);
      b.box(2.2, 2.8, 3.2, 4.8, 0.45, 1.7, 0xfef3c7);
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
