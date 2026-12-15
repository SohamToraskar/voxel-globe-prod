import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for World Complete Part 1 (70 models):
// Paraguay, Nigeria, Sudan, Mali, DR Congo, Angola, Mozambique, Libya, Iraq, Turkmenistan
export function buildWorldCompletePart1VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // PARAGUAY (7)
    // ==========================================
    case 'pyitaipudam': {
      b.box(0, 0, 2.8, 13.0, 0.55, 6.2, 0x0284c7); // Lower Paraná tailrace river
      b.box(0, 0, -4.4, 13.0, 5.2, 3.0, 0x0369a1); // High upstream Itaipú reservoir!
      // Colossal 196 m concrete hydroelectric wall & buttresses!
      b.box(0, 0.55, -1.6, 12.6, 5.6, 2.8, 0xd6d3d1);
      b.box(0, 6.15, -1.6, 12.6, 0.55, 3.0, 0x94a3b8); // crest roadway
      // Iconic white giant turbine penstock pipes angling down the concrete face!
      for (const px of [-4.4, -3.0, -1.6, -0.2, 1.2]) {
        b.box(px, 1.8, 0.1, 0.72, 4.2, 0.72, 0xf8fafc);
      }
      // Powerhouse turbine hall at base
      b.box(-1.6, 0.55, 1.2, 7.6, 1.8, 1.8, 0x64748b);
      // Thunderous roaring white concrete spillway cascade on right!
      b.box(4.2, 0.9, 0.4, 3.2, 5.0, 1.2, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(4.2, 0.55, 2.4, 3.8, 0.45, 2.6, 0xf8fafc, { opacity: 0.85 }); // foaming plunge spray!
      return true;
    }

    case 'pytrinidadmissions': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Grassy Itapúa mission hillside
      b.box(0, 0.7, 0.4, 10.6, 0.3, 9.2, 0xd6cfc2); // Sunlit mission courtyard
      // Red-sandstone 18th-century Guaraní-Baroque church ruin walls!
      b.box(-1.2, 1.0, -2.0, 7.6, 4.4, 1.2, 0xb45309); // ornate front sanctuary wall
      b.box(-4.6, 1.0, -0.2, 1.1, 3.8, 5.0, 0xc2410c); // left nave arcade
      b.box(2.2, 1.0, -0.2, 1.1, 3.6, 5.0, 0xc2410c); // right nave arcade
      // Carved sandstone baroque arches & golden frieze!
      b.box(-1.2, 5.4, -2.0, 5.2, 1.4, 1.1, 0xd97706);
      b.box(-1.2, 1.0, -1.35, 1.8, 2.6, 0.25, 0x1e293b); // arched church portal
      // Iconic free-standing red-sandstone mission watchtower!
      b.box(4.4, 1.0, 1.6, 2.4, 6.2, 2.4, 0xb45309);
      b.box(4.4, 7.2, 1.6, 2.6, 0.5, 2.6, 0x92400e);
      return true;
    }

    case 'pypalaciolopez': {
      b.box(0, 0, 3.8, 13.0, 0.55, 4.2, 0x0284c7); // Bay of Asunción waterfront
      b.box(0, 0, -1.8, 13.0, 0.85, 7.8, 0x16a34a); // Manicured presidential lawns
      b.box(0, 0.85, -1.0, 10.8, 0.25, 5.8, 0xe7e5e4); // Courtyard plaza
      // U-shaped luminous cream-and-terracotta Neoclassical Palacio de López!
      b.box(0, 1.1, -2.8, 10.4, 3.8, 2.8, 0xfef3c7); // main central wing
      b.box(-4.2, 1.1, -0.2, 2.2, 3.4, 3.2, 0xfde68a); // west river wing
      b.box(4.2, 1.1, -0.2, 2.2, 3.4, 3.2, 0xfde68a); // east river wing
      // Graceful arched colonnades
      for (const cx of [-2.4, -1.2, 0, 1.2, 2.4]) {
        b.box(cx, 1.4, -1.35, 0.65, 1.8, 0.2, 0xb45309);
      }
      // Iconic square central Belvedere watchtower & Paraguayan flag!
      b.box(0, 4.9, -2.8, 3.0, 3.2, 2.8, 0xfef3c7);
      b.box(0, 8.1, -2.8, 3.3, 0.55, 3.1, 0xd97706);
      b.box(0, 8.65, -2.8, 0.24, 2.2, 0.24, 0xf8fafc);
      b.box(0.65, 10.1, -2.8, 1.2, 0.3, 0.14, 0xdc2626);
      b.box(0.65, 9.8, -2.8, 1.2, 0.3, 0.14, 0xf8fafc);
      b.box(0.65, 9.5, -2.8, 1.2, 0.3, 0.14, 0x2563eb);
      return true;
    }

    case 'pysaltosmonday': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0d9488); // Emerald canyon plunge pool
      // Dark fractured basalt canyon cliff wall draped in Atlantic rainforest!
      b.box(0, 0.65, -3.0, 12.6, 6.2, 4.4, 0x44403c);
      b.box(0, 6.85, -3.0, 12.6, 1.0, 4.4, 0x15803d); // lush jungle cliff top
      // Three roaring 45 m white waterfall curtains plunging down the basalt!
      for (const wx of [-3.4, 0, 3.4]) {
        b.box(wx, 0.85, -0.65, 2.2, 6.0, 0.55, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
        b.box(wx, 0.65, 0.6, 2.6, 0.45, 1.6, 0xf8fafc, { opacity: 0.8 }); // swirling mist!
      }
      // Timber cliffside viewing balcony jutting out on the right!
      b.box(4.6, 3.2, 2.2, 2.6, 0.4, 3.2, 0x92400e);
      b.box(4.6, 0.65, 3.4, 0.4, 2.6, 0.4, 0x78350f);
      return true;
    }

    case 'pycerrocora': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xb45309); // Red Cerrado savanna soil
      b.box(0, 0.7, 2.8, 12.6, 0.18, 2.2, 0x0284c7); // Aquidabán River winding through valley
      // Ring of flat-topped emerald-draped sandstone hills ("corral of hills")!
      b.box(-4.2, 0.7, -2.6, 4.4, 4.6, 4.6, 0x15803d);
      b.box(-4.2, 5.3, -2.6, 3.6, 1.2, 3.8, 0x166534);
      b.box(0.6, 0.7, -3.8, 4.8, 5.4, 4.2, 0x16a34a);
      b.box(4.6, 0.7, -2.2, 3.8, 4.0, 4.4, 0x15803d);
      // White historical Cerro Corá memorial obelisk & pink lapacho blossom tree!
      b.box(1.8, 0.7, 0.6, 1.2, 4.4, 1.2, 0xf8fafc);
      b.box(1.8, 5.1, 0.6, 0.7, 0.7, 0.7, 0xe2e8f0);
      b.box(-3.0, 0.7, 0.8, 0.5, 2.2, 0.5, 0x78350f);
      b.box(-3.0, 2.9, 0.8, 2.6, 1.4, 2.6, 0xec4899); // blooming pink lapacho tree!
      return true;
    }

    case 'pyencarnacionbeach': {
      b.box(0, 0, 2.4, 13.0, 0.55, 6.8, 0x0284c7); // Wide sea-like Paraná River
      b.box(0, 0, -2.2, 13.0, 0.9, 5.4, 0xfde68a); // Golden Playa San José sand!
      b.box(0, 0.9, -4.4, 13.0, 0.35, 2.4, 0xcbd5e1); // Costanera boulevard
      // Iconic preserved twin white cylindrical San José Grain Silo & flour mill!
      b.box(-3.8, 1.25, -4.0, 2.2, 5.8, 2.2, 0xf8fafc);
      b.box(-1.4, 1.25, -4.0, 2.2, 5.8, 2.2, 0xe2e8f0);
      b.box(-2.6, 7.05, -4.0, 4.6, 0.8, 2.4, 0x94a3b8);
      // Colorful summer beach umbrellas & swaying Costanera palms!
      for (const [ux, col] of [[-1.6, 0xef4444], [1.4, 0x06b6d4], [4.2, 0xfacc15]]) {
        b.box(ux, 0.9, -1.0, 0.22, 1.6, 0.22, 0xf8fafc);
        b.box(ux, 2.5, -1.0, 2.0, 0.45, 2.0, col);
      }
      b.box(3.8, 1.25, -4.2, 0.36, 3.2, 0.36, 0x92400e);
      b.box(3.8, 4.45, -4.2, 2.2, 0.65, 2.2, 0x22c55e);
      return true;
    }

    case 'pylakeypacarai': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x0369a1); // Shimmering blue Lake Ypacaraí
      b.box(0, 0, -2.6, 13.0, 1.2, 5.8, 0x15803d); // Emerald Areguá hillside
      // White colonial hilltop Church of La Candelaria!
      b.box(-2.6, 1.2, -3.2, 4.2, 3.4, 3.4, 0xf8fafc);
      b.box(-2.6, 4.6, -3.2, 4.5, 0.8, 3.7, 0xc2410c); // terracotta roof
      b.box(-2.6, 5.4, -2.2, 1.6, 2.4, 1.6, 0xf8fafc); // white bell tower
      // Colorful Areguá clay pottery market stalls!
      for (const [px, col] of [[2.2, 0xc2410c], [3.6, 0xd97706], [4.8, 0xef4444]]) {
        b.box(px, 1.2, -2.2, 0.9, 1.1, 0.9, col); // handcrafted terracotta vases!
      }
      // Wooden sunset jetty extending out into Lake Ypacaraí!
      b.box(1.4, 0.85, 2.0, 1.8, 0.32, 6.2, 0x92400e);
      b.box(1.4, 1.17, 4.6, 2.6, 0.3, 1.8, 0xb45309);
      return true;
    }

    // ==========================================
    // NIGERIA (7)
    // ==========================================
    case 'ngzumarock': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x16a34a); // Lush North Central Nigerian savanna
      b.box(0, 0.7, 4.4, 13.0, 0.16, 1.6, 0x334155); // Abuja-Kaduna Gateway highway
      // Colossal 300 m sheer vertical dark-gray igneous Zuma Rock monolith!
      b.box(0, 0.7, -1.2, 9.6, 2.6, 6.8, 0x57534e);
      b.box(0, 3.3, -1.2, 8.8, 5.6, 5.8, 0x44403c);
      b.box(0, 8.9, -1.2, 7.6, 1.8, 4.8, 0x57534e); // domed granite summit
      // Famous eerie natural carved human face on southern cliff wall!
      b.box(-1.5, 6.4, 1.75, 1.1, 0.85, 0.18, 0x1e293b); // left eye
      b.box(1.5, 6.4, 1.75, 1.1, 0.85, 0.18, 0x1e293b); // right eye
      b.box(0, 5.0, 1.8, 0.75, 1.6, 0.25, 0x78716c); // nose bridge
      b.box(0, 3.6, 1.75, 2.0, 0.45, 0.18, 0x1e293b); // mouth line
      // Misty summit raincloud wisps!
      b.box(-2.4, 10.6, -1.2, 3.6, 0.75, 2.2, 0xf8fafc, { opacity: 0.72 });
      return true;
    }

    case 'ngolumorock': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Ogun Valley hills
      // Surrounding red-roofed historic Abeokuta homes at base!
      for (const [hx, hz] of [[-4.6, 3.4], [4.4, 3.6], [4.6, -3.4]]) {
        b.box(hx, 0.7, hz, 2.2, 1.4, 2.0, 0xfef3c7);
        b.box(hx, 2.1, hz, 2.4, 0.45, 2.2, 0x9a3412);
      }
      // Monumental stacked giant granite boulders & dark 1830 Egba refuge caves!
      b.box(0, 0.7, -0.6, 7.8, 2.8, 6.2, 0x78716c);
      b.box(-0.6, 0.7, 2.55, 2.6, 1.8, 0.35, 0x1e293b); // historic cave refuge opening!
      b.box(-1.0, 3.5, -1.0, 6.4, 3.0, 5.0, 0xa8a29e); // massive overhanging boulder
      b.box(1.4, 6.5, -1.2, 4.4, 2.2, 3.8, 0x78716c); // summit granite capstone
      // Modern metal stairway & summit viewing platform!
      for (let s = 0; s < 5; s++) {
        b.box(2.8, 1.2 + s * 1.1, 2.6 - s * 0.7, 1.2, 0.35, 0.9, 0xd97706);
      }
      return true;
    }

    case 'nglekkicanopy': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0d9488); // Coastal Lagos mangrove wetland
      // Lush emerald swamp palm canopy below!
      for (const [tx, tz] of [[-4.4, -2.6], [-1.4, 3.0], [2.0, -3.0], [4.6, 2.6], [0, -1.4]]) {
        b.box(tx, 0.65, tz, 0.55, 3.4, 0.55, 0x78350f);
        b.box(tx, 4.05, tz, 2.8, 1.2, 2.8, 0x16a34a);
      }
      // Three tall 22-meter steel suspension towers rising above the treetops!
      for (const [px, pz] of [[-4.6, 1.2], [0, -1.2], [4.6, 1.2]]) {
        b.box(px, 0.65, pz, 1.4, 7.4, 1.4, 0x94a3b8);
        b.box(px, 8.05, pz, 1.9, 0.5, 1.9, 0xd97706); // viewing deck
      }
      // Africa's longest swaying cable canopy bridges connecting the towers!
      b.box(-2.3, 6.8, 0, 4.8, 0.35, 0.9, 0xfacc15);
      b.box(2.3, 6.8, 0, 4.8, 0.35, 0.9, 0xfacc15);
      b.box(-2.3, 7.6, 0.4, 4.8, 0.16, 0.12, 0xe2e8f0); // suspension cables
      b.box(2.3, 7.6, 0.4, 4.8, 0.16, 0.12, 0xe2e8f0);
      return true;
    }

    case 'ngyankarisprings': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x65a30d); // Bauchi savanna woodland
      // Warm 31°C sparkling crystal-turquoise Wikki Warm Spring lagoon!
      b.box(-0.6, 0.7, 1.8, 8.4, 0.25, 5.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.3 });
      // Warm golden sandstone grotto cliff overlooking the spring!
      b.box(-1.6, 0.7, -3.2, 9.2, 4.4, 4.0, 0xd97706);
      b.box(-1.6, 5.1, -3.2, 9.4, 0.85, 4.2, 0x15803d); // forest crest
      b.box(-1.6, 0.9, -1.1, 3.6, 2.0, 0.4, 0x1e293b); // spring cave source
      // Graceful savanna elephant strolling beside the shaded palm oasis!
      b.box(4.2, 0.7, 0.8, 1.8, 1.7, 2.6, 0x64748b); // elephant body
      b.box(4.2, 1.8, 2.2, 1.3, 1.2, 1.2, 0x64748b); // head & ears
      b.box(4.2, 0.9, 3.0, 0.4, 1.4, 0.4, 0x64748b); // trunk
      b.box(3.8, 1.4, 2.8, 0.18, 0.2, 0.85, 0xf8fafc); // white ivory tusk!
      b.box(4.6, 1.4, 2.8, 0.18, 0.2, 0.85, 0xf8fafc);
      return true;
    }

    case 'ngobuducable': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Lush Cross River valley
      // Towering 1,576 m emerald Sankwala Mountain plateau!
      b.box(-2.8, 0.7, -2.0, 7.6, 3.2, 7.6, 0x166534);
      b.box(-3.2, 3.9, -2.4, 6.2, 2.8, 6.0, 0x14532d);
      // Alpine-style mountain chalets perched on the misty plateau!
      b.box(-3.6, 6.7, -2.6, 2.6, 1.6, 2.2, 0xfef3c7);
      b.box(-3.6, 8.3, -2.6, 3.0, 0.75, 2.6, 0xb91c1c);
      // Tall white cableway pylons & diagonal 4 km steel cable line!
      b.box(-0.6, 6.7, -1.6, 0.65, 2.6, 0.65, 0xe2e8f0);
      b.box(4.6, 0.7, 2.8, 0.65, 4.4, 0.65, 0xe2e8f0);
      for (let i = 0; i < 6; i++) {
        b.box(-0.4 + i * 0.95, 8.8 - i * 0.72, -1.4 + i * 0.8, 0.9, 0.16, 0.16, 0x94a3b8);
      }
      // Suspended bright yellow Obudu cable car gondola mid-flight!
      b.box(2.0, 6.2, 0.6, 1.3, 1.2, 1.1, 0xfacc15);
      b.box(0.6, 7.8, -3.0, 4.4, 0.85, 2.2, 0xf8fafc, { opacity: 0.72 }); // highland mist cloud!
      return true;
    }

    case 'ngosungrove': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d); // Primary Yoruba sacred rainforest
      // Winding Osun River & historic footbridge!
      b.box(0, 0.65, 2.8, 13.0, 0.2, 2.8, 0x0d9488);
      b.box(2.4, 0.9, 2.8, 1.8, 0.3, 3.6, 0x92400e);
      // Expressive organic Susanne Wenger terracotta-clay shrines & spirit towers!
      b.box(-2.2, 0.65, -1.4, 4.6, 3.2, 3.8, 0xb45309); // sculpted mud wall courtyard
      b.box(-3.4, 3.85, -1.6, 1.6, 4.2, 1.6, 0xc2410c); // biomorphic terracotta spirit tower!
      b.box(-0.8, 3.85, -1.2, 1.8, 3.4, 1.8, 0xd97706);
      b.box(-2.2, 1.0, 0.55, 1.5, 2.0, 0.25, 0x1e293b); // organic arched portal
      // Giant ancient sacred rainforest canopy trees overarching the grove!
      for (const [tx, tz] of [[-4.8, -3.2], [3.8, -2.6], [4.6, 0.2]]) {
        b.box(tx, 0.65, tz, 0.75, 5.2, 0.75, 0x78350f);
        b.box(tx, 5.85, tz, 3.6, 1.8, 3.6, 0x16a34a);
      }
      return true;
    }

    case 'ngidanrehills': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Lush Ondo cocoa valley
      // Towering rounded granite domes of Oke Idanre!
      b.box(-3.0, 0.7, -2.0, 6.2, 5.8, 6.4, 0x57534e);
      b.box(-3.0, 6.5, -2.0, 4.8, 1.8, 5.0, 0x78716c);
      b.box(3.4, 0.7, -2.6, 5.6, 4.8, 5.6, 0x44403c);
      // Famous 660 ancient stone steps climbing steep hillside!
      for (let s = 0; s < 6; s++) {
        b.box(0.4, 0.7 + s * 0.75, 4.4 - s * 0.85, 2.0, 0.5, 0.9, 0xd6d3d1);
      }
      // 800-year-old hilltop Yoruba palace ruins nestled in the saddle!
      b.box(0.4, 4.8, -1.6, 3.6, 2.0, 2.8, 0xb45309);
      b.box(0.4, 6.8, -1.6, 3.9, 0.55, 3.1, 0x78350f);
      return true;
    }

    // ==========================================
    // SUDAN (7)
    // ==========================================
    case 'sdmeroepyramids': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xeab308); // Golden Sahara wind-rippled dunes
      // Cluster of iconic steep-angled 70-degree Nubian black-sandstone pyramids!
      const pyrs: [number, number, number, number][] = [
        [-3.0, -1.4, 3.6, 7],
        [1.4, -2.0, 4.2, 8],
        [4.4, 1.0, 3.0, 6],
        [-0.4, 2.4, 2.8, 5],
      ];
      for (const [px, pz, base, tiers] of pyrs) {
        for (let t = 0; t < tiers; t++) {
          const w = base - t * (base / (tiers + 1));
          b.box(px, 0.7 + t * 0.95, pz, w, 0.98, w, t % 2 === 0 ? 0x78350f : 0x92400e);
        }
        // Carved eastern offering chapel pylon in front of each pyramid!
        b.box(px + base * 0.55, 0.7, pz, 1.1, 1.8, 1.4, 0xb45309);
      }
      return true;
    }

    case 'sdjebelbarkal': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd97706); // Golden Nubian desert plain
      // Towering 98 m flat-topped red-sandstone sacred mesa of Jebel Barkal!
      b.box(-1.2, 0.7, -2.4, 9.6, 5.8, 5.2, 0x9a3412);
      b.box(-1.2, 6.5, -2.4, 9.2, 0.8, 4.8, 0xb45309); // sheer flat table top
      // Iconic 75 m free-standing rearing Uraeus Cobra rock pinnacle!
      b.box(4.6, 0.7, -1.6, 1.8, 6.8, 1.8, 0xb45309);
      b.box(4.6, 7.5, -1.6, 2.2, 1.2, 1.8, 0xc2410c); // cobra crown hood!
      // Ruined Great Temple of Amun pillars & tiny royal pyramids at cliff base!
      for (const cx of [-3.6, -1.8, 0, 1.8]) {
        b.box(cx, 0.7, 2.6, 0.7, 3.2, 0.7, 0xe7cca0);
      }
      b.box(-1.0, 3.9, 2.6, 6.4, 0.55, 0.85, 0xd6b88d);
      return true;
    }

    case 'sdkhartoumnile': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6b88d); // Khartoum & Omdurman riverbanks
      // Iconic Y-shaped confluence: Indigo Blue Nile (right) + Silvery-Turquoise White Nile (left)!
      b.box(-3.0, 0.65, 2.8, 3.4, 0.22, 6.4, 0x38bdf8); // White Nile stream
      b.box(3.0, 0.65, 2.8, 3.4, 0.22, 6.4, 0x1d4ed8); // Blue Nile stream
      // Merged twin-colored main Nile flowing north!
      b.box(-1.4, 0.65, -3.0, 2.8, 0.22, 6.2, 0x38bdf8);
      b.box(1.4, 0.65, -3.0, 2.8, 0.22, 6.2, 0x1d4ed8);
      // Lush green Tuti Island nestled right inside the confluence!
      b.box(0, 0.75, 2.0, 2.8, 0.55, 3.8, 0x16a34a);
      // Graceful white Tuti Suspension Bridge spanning the Blue Nile!
      b.box(2.4, 1.2, 1.6, 4.6, 0.3, 1.1, 0xf8fafc);
      b.box(2.4, 0.8, 1.6, 0.45, 3.6, 1.4, 0xe2e8f0);
      // Iconic curved glass sail-shaped Corinthia Khartoum tower on bank!
      b.box(5.0, 0.65, -2.6, 1.8, 5.4, 2.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      return true;
    }

    case 'sdnaqatemple': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xeab308); // Serene Butana desert sands
      // Carved Kushite Lion Temple of Apedemak (left)!
      b.box(-2.8, 0.7, -0.8, 4.8, 4.4, 3.8, 0xd6b078);
      b.box(-2.8, 0.7, 1.2, 5.4, 5.0, 1.0, 0xe7cca0); // grand relief pylon
      b.box(-2.8, 0.7, 1.75, 1.4, 2.6, 0.25, 0x1e293b); // temple entrance
      // Graceful arched Greco-Roman Hathor Kiosk right beside it (right)!
      b.box(3.2, 0.7, 0.4, 4.2, 0.8, 3.4, 0xd6b078); // podium
      for (const [kx, kz] of [[1.5, -1.0], [4.9, -1.0], [1.5, 1.8], [4.9, 1.8], [3.2, -1.0], [3.2, 1.8]]) {
        b.box(kx, 1.5, kz, 0.55, 3.2, 0.55, 0xfef3c7); // classical columns
      }
      b.box(3.2, 4.7, 0.4, 4.4, 0.75, 3.6, 0xe7cca0); // classical entablature
      return true;
    }

    case 'sdsanganeblight': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1); // Deep Red Sea waters
      // Glowing turquoise coral atoll ring & vibrant reef patches!
      b.box(0, 0.55, 0, 9.2, 0.22, 8.6, 0x22d3ee);
      for (const [cx, cz, col] of [[-3.6, 2.6, 0xf43f5e], [3.4, -2.4, 0xf97316], [-3.0, -2.8, 0xa855f7], [3.2, 2.8, 0xfacc15]]) {
        b.box(cx, 0.6, cz, 1.5, 0.45, 1.5, col);
      }
      // Concrete atoll platform & wooden divers' jetty!
      b.box(0, 0.75, -0.6, 4.4, 0.65, 4.0, 0xe2e8f0);
      b.box(0, 0.8, 2.8, 1.2, 0.25, 3.6, 0x92400e);
      // Towering 50 m red-and-white Sanganeb Lighthouse!
      for (let i = 0; i < 6; i++) {
        b.box(0, 1.4 + i * 1.45, -0.6, 2.0 - i * 0.14, 1.45, 2.0 - i * 0.14, i % 2 === 0 ? 0xf8fafc : 0xdc2626);
      }
      b.box(0, 10.1, -0.6, 1.8, 0.45, 1.8, 0x334155);
      b.box(0, 10.55, -0.6, 1.1, 1.1, 1.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      return true;
    }

    case 'sdsuakinruins': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Shallow turquoise Red Sea lagoon
      // Oval island of Old Suakin & historic stone causeway!
      b.box(0, 0.55, -0.6, 9.8, 0.7, 7.6, 0xe7e5e4);
      b.box(0, 0.65, 4.2, 2.4, 0.55, 3.2, 0xd6d3d1); // Kitchener Gate causeway
      // Luminous white sea-coral Ottoman merchant palace ruins with arches!
      b.box(-2.4, 1.25, -1.6, 3.8, 4.2, 3.2, 0xf8fafc);
      b.box(-2.4, 2.2, 0.05, 1.2, 1.6, 0.2, 0x0f172a);
      b.box(2.4, 1.25, -1.2, 4.0, 3.4, 3.4, 0xf1f5f9);
      b.box(2.4, 2.8, 0.55, 1.8, 1.1, 0.4, 0x92400e); // carved wooden roshan balcony!
      // White coastal mosque minaret rising above the coral ruins!
      b.box(-0.2, 1.25, -3.0, 1.5, 6.2, 1.5, 0xf8fafc);
      b.box(-0.2, 7.45, -3.0, 1.2, 1.0, 1.2, 0xe2e8f0);
      return true;
    }

    case 'sdkermadeffufa': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Ancient Upper Nubia plain
      // Colossal 4,000-year-old 19 m sun-dried mudbrick Western Deffufa monolith!
      b.box(0, 0.7, -0.4, 7.4, 2.4, 5.4, 0xb45309);
      b.box(0, 3.1, -0.4, 6.6, 3.4, 4.8, 0xa16207);
      b.box(0, 6.5, -0.4, 5.6, 2.8, 4.0, 0x92400e); // weathered eroded brick crown
      // Ceremonial side entrance stair & ancient circular Kerma hut foundations!
      b.box(4.0, 0.7, 0.2, 1.6, 3.8, 2.4, 0xb45309);
      b.box(-4.2, 0.7, 3.2, 2.4, 0.9, 2.4, 0xc2965c);
      b.box(3.4, 0.7, 3.6, 2.2, 0.8, 2.2, 0xc2965c);
      return true;
    }

    // ==========================================
    // MALI (7)
    // ==========================================
    case 'mldjennemosque': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Djenné market square
      b.box(0, 0.7, -0.4, 10.6, 1.1, 8.2, 0xc2965c); // Raised adobe prayer platform
      // World's largest mudbrick building — iconic three-tower qibla facade!
      b.box(0, 1.8, -0.8, 9.2, 4.6, 6.2, 0xb45309);
      // Three soaring conical earthen minarets crowned with white ostrich eggs!
      for (const [tx, th] of [[-3.4, 3.4], [0, 4.6], [3.4, 3.4]]) {
        b.box(tx, 6.4, 1.4, 2.0, th, 2.0, 0xa16207);
        b.box(tx, 6.4 + th, 1.4, 1.2, 1.0, 1.2, 0xb45309);
        b.box(tx, 7.4 + th, 1.4, 0.45, 0.55, 0.45, 0xf8fafc); // white ostrich-egg finial!
      }
      // Iconic protruding palm-wood toron scaffolding timbers across the clay wall!
      for (let y = 2.8; y <= 5.8; y += 1.4) {
        for (const bx of [-3.6, -1.8, 0, 1.8, 3.6]) {
          b.box(bx, y, 2.45, 0.28, 0.24, 0.7, 0x451a03);
        }
      }
      // Colorful Monday market umbrellas in front!
      b.box(-3.2, 0.7, 4.4, 1.8, 1.4, 1.6, 0x2563eb);
      b.box(3.0, 0.7, 4.4, 1.8, 1.4, 1.6, 0xef4444);
      return true;
    }

    case 'mltimbuktusankore': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xeab308); // Golden Saharan edge of Timbuktu
      // Mud-walled Sankore University sanctuary & courtyard!
      b.box(0, 0.7, -0.6, 9.6, 3.4, 7.2, 0xc2965c);
      // Iconic stepped pyramidal Sahelian adobe minaret!
      for (let i = 0; i < 6; i++) {
        b.box(0, 4.1 + i * 1.0, -1.2, 4.8 - i * 0.65, 1.02, 4.8 - i * 0.65, i % 2 === 0 ? 0xb45309 : 0xa16207);
      }
      // Protruding acacia timber crossbeams along the pyramid!
      for (let y = 4.6; y <= 8.6; y += 1.3) {
        b.box(0, y, 1.1, 3.2 - (y - 4.6) * 0.4, 0.2, 0.55, 0x451a03);
      }
      // Wooden studded Saharan entrance doorway
      b.box(0, 0.7, 3.1, 1.6, 2.2, 0.25, 0x451a03);
      return true;
    }

    case 'mlbandiagaracliffs': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd97706); // Golden millet plains below escarpment
      // Sheer 500 m red-sandstone Bandiagara Escarpment wall!
      b.box(0, 0.7, -3.4, 12.6, 8.2, 4.4, 0x9a3412);
      // Ancient Tellem cave granaries tucked high inside cliff niches!
      for (const gx of [-3.6, -0.8, 2.4]) {
        b.box(gx, 5.2, -1.1, 1.8, 1.6, 1.2, 0xd6b078);
      }
      // Iconic Dogon village mudbrick granaries with conical straw hats on scree slope!
      b.box(0, 0.7, 0.6, 11.4, 1.6, 3.8, 0xb45309); // rocky scree terrace
      for (const [dx, dz] of [[-4.0, 1.2], [-1.2, 1.6], [1.8, 1.2], [4.2, 1.6]]) {
        b.box(dx, 2.3, dz, 1.8, 2.0, 1.8, 0xc2965c);
        b.box(dx, 4.3, dz, 2.2, 0.9, 2.2, 0xfacc15); // conical straw thatch roof!
        b.box(dx, 5.2, dz, 1.2, 0.8, 1.2, 0xeab308);
      }
      return true;
    }

    case 'mltombaskia': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Gao Saharan plaza
      // Surrounding flat-roofed prayer hall courtyard!
      b.box(0, 0.7, 0, 10.8, 1.4, 9.6, 0xc2965c);
      // Iconic 1495 17 m stepped Songhai mudbrick pyramid!
      b.box(0, 2.1, -0.4, 7.6, 2.4, 7.2, 0xb45309);
      b.box(0, 4.5, -0.4, 5.6, 2.4, 5.4, 0xa16207);
      b.box(0, 6.9, -0.4, 3.6, 2.4, 3.6, 0xb45309);
      b.box(0, 9.3, -0.4, 2.2, 1.6, 2.2, 0x92400e);
      // External sculpted clay staircase climbing the front face & bristling timbers!
      b.box(0, 2.1, 3.4, 1.8, 4.6, 1.2, 0xc2965c);
      for (let y = 3.0; y <= 8.4; y += 1.8) {
        for (const tx of [-2.4, 0, 2.4]) {
          b.box(tx, y, 2.6 - (y - 3.0) * 0.25, 0.24, 0.24, 1.2, 0x451a03);
        }
      }
      return true;
    }

    case 'mlhandoffatima': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xeab308); // Flat golden Sahel plain
      // Five dramatic colossal vertical red-sandstone desert spires ("Main de Fatma")!
      const fingers: [number, number, number, number][] = [
        [-4.4, -0.4, 6.2, 1.8],
        [-2.2, -1.2, 8.8, 2.0],
        [0.2, -1.6, 10.6, 2.2],
        [2.6, -1.0, 8.4, 1.9],
        [4.6, 0.2, 5.6, 1.6],
      ];
      for (const [fx, fz, fh, fw] of fingers) {
        b.box(fx, 0.7, fz, fw, fh, fw, 0xb91c1c);
        b.box(fx, 0.7 + fh, fz, fw * 0.65, 1.1, fw * 0.65, 0x9a3412);
      }
      // Flat-topped Sahelian acacia trees at base!
      for (const [ax, az] of [[-3.2, 3.6], [3.0, 3.8]]) {
        b.box(ax, 0.7, az, 0.35, 1.8, 0.35, 0x78350f);
        b.box(ax, 2.5, az, 2.4, 0.55, 2.0, 0x15803d);
      }
      return true;
    }

    case 'mlsibyarch': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x65a30d); // Manding Hills savanna
      // Monumental natural red-ochre Kamandjan sandstone arch!
      b.box(-4.2, 0.7, -0.8, 3.8, 6.2, 4.4, 0xc2410c); // left rock pier
      b.box(4.2, 0.7, -0.8, 3.8, 6.2, 4.4, 0xc2410c); // right rock pier
      b.box(0, 5.8, -0.8, 12.2, 2.0, 4.2, 0xb45309); // soaring stone bridge span!
      b.box(0, 7.8, -0.8, 10.6, 0.7, 3.4, 0x16a34a); // green hilltop brush
      // Iconic bottle-trunked ancient baobab trees flanking the valley!
      for (const [bx, bz] of [[-4.0, 3.6], [3.8, 3.4]]) {
        b.box(bx, 0.7, bz, 1.35, 2.6, 1.35, 0x78716c); // wide baobab trunk
        b.box(bx, 3.3, bz, 2.8, 1.1, 2.6, 0x15803d);
      }
      return true;
    }

    case 'mlmoptipinasses': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x0284c7); // Broad Niger & Bani River confluence
      b.box(0, 0, -3.2, 13.0, 1.0, 4.6, 0xc2965c); // Mopti earthen harbor quay
      // Adobe waterfront granaries & stacks of white Saharan salt slabs!
      b.box(-3.2, 1.0, -3.6, 3.8, 3.0, 2.8, 0xb45309);
      b.box(2.8, 1.0, -3.6, 3.6, 2.6, 2.8, 0xa16207);
      b.box(0, 1.0, -2.2, 2.2, 0.9, 1.4, 0xf8fafc); // white Taoudenni salt slabs!
      // Slender handcrafted wooden Niger pinasses with curved woven-mat roofs!
      for (const [px, pz, len] of [[-3.2, 2.0, 4.8], [1.4, 3.4, 5.2], [4.2, 1.4, 3.8]]) {
        b.box(px, 0.55, pz, len, 0.75, 1.35, 0x78350f);
        b.box(px, 1.3, pz, len * 0.55, 0.95, 1.25, 0xfde68a); // arched straw canopy!
      }
      return true;
    }

    // ==========================================
    // DR CONGO (7)
    // ==========================================
    case 'cdnyiragongolava': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x14532d); // Lush Virunga volcanic foothills
      // Steep dark basalt 3,470 m Mount Nyiragongo volcanic cone!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.7 + i * 1.2, 0, 11.2 - i * 1.15, 1.25, 10.2 - i * 1.05, i % 2 === 0 ? 0x1e293b : 0x334155);
      }
      // World's largest churning molten crimson-and-gold LAVA LAKE inside summit caldera!
      b.box(0, 7.9, 0, 4.4, 0.45, 4.0, 0xdc2626, { emissive: 0xef4444, emissiveIntensity: 0.95 });
      b.box(0, 8.35, 0, 2.6, 0.25, 2.2, 0xfacc15, { emissive: 0xf97316, emissiveIntensity: 1.0 });
      // Tiny Virunga A-frame explorer shelter on crater rim & volcanic glow plume!
      b.box(3.0, 7.9, 1.8, 1.1, 1.0, 1.1, 0xf8fafc);
      b.box(-0.6, 9.2, -0.4, 2.8, 1.6, 2.6, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.4, opacity: 0.55 });
      return true;
    }

    case 'cdvirungagorillas': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x14532d); // Misty Virunga rainforest floor
      b.box(0, 0.7, -3.6, 12.6, 4.8, 4.0, 0x166534); // Virunga volcanic ridge behind
      // Tall bamboo stalks & mossy cloud-forest canopy!
      for (const [bx, bz] of [[-4.8, 0.4], [-3.8, -1.6], [4.4, 0.2], [3.6, -2.0]]) {
        b.box(bx, 0.7, bz, 0.36, 5.4, 0.36, 0x65a30d);
        b.box(bx, 6.1, bz, 2.0, 1.0, 2.0, 0x22c55e);
      }
      // Majestic Silverback Mountain Gorilla & baby gorilla in the clearing!
      b.box(-0.6, 0.7, 1.4, 2.4, 2.6, 2.0, 0x0f172a); // broad torso
      b.box(-0.6, 1.6, 0.35, 2.0, 1.4, 0.4, 0xcbd5e1); // iconic silver saddle back!
      b.box(-0.6, 3.3, 1.8, 1.4, 1.3, 1.3, 0x1e293b); // noble head
      b.box(2.2, 0.7, 2.6, 1.2, 1.3, 1.1, 0x1e293b); // playful baby gorilla
      b.box(0, 6.6, -3.0, 5.8, 0.85, 2.2, 0xf8fafc, { opacity: 0.7 }); // mist band
      return true;
    }

    case 'cdlivingstonerapids': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0369a1); // Mighty Congo River channel
      // Steep equatorial green basalt canyon walls squeezing the torrent!
      b.box(-5.0, 0.65, 0, 3.0, 5.4, 11.4, 0x15803d);
      b.box(5.0, 0.65, 0, 3.0, 5.4, 11.4, 0x166534);
      // Stepped roaring whitewater cataracts cascading down dark river boulders!
      for (let i = 0; i < 4; i++) {
        b.box(0, 0.65 + (3 - i) * 0.85, -3.6 + i * 2.4, 7.2, 0.85, 2.4, i % 2 === 0 ? 0x0284c7 : 0x38bdf8);
        b.box(0, 1.5 + (3 - i) * 0.85, -2.5 + i * 2.4, 6.8, 0.35, 0.75, 0xf8fafc); // foaming rapid crest!
      }
      // Colossal dark boulders splitting the whitewater!
      b.box(-1.8, 1.6, 0.8, 1.8, 1.8, 1.8, 0x44403c);
      b.box(2.0, 2.2, -1.6, 1.6, 1.8, 1.6, 0x57534e);
      return true;
    }

    case 'cdkahuzibiega': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // South Kivu montane forest
      // Twin extinct emerald volcanoes: Mount Kahuzi (left, 3,308 m) & Mount Biega (right)!
      for (let i = 0; i < 6; i++) {
        b.box(-2.8, 0.7 + i * 1.1, -2.0, 6.4 - i * 0.85, 1.15, 5.6 - i * 0.75, i % 2 === 0 ? 0x166534 : 0x14532d);
      }
      for (let i = 0; i < 5; i++) {
        b.box(3.4, 0.7 + i * 1.0, -2.2, 5.2 - i * 0.8, 1.05, 4.8 - i * 0.75, i % 2 === 0 ? 0x15803d : 0x166534);
      }
      // Grauer's Eastern Lowland Gorilla (Earth's largest primate) in foreground!
      b.box(0.4, 0.7, 2.6, 2.5, 2.5, 2.0, 0x0f172a);
      b.box(0.4, 1.7, 1.55, 2.1, 1.3, 0.4, 0x94a3b8);
      b.box(0.4, 3.2, 3.0, 1.4, 1.25, 1.25, 0x1e293b);
      return true;
    }

    case 'cdboyomawagenia': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7); // Roaring Boyoma Falls equatorial rapids
      // White foaming ledges across the wide river!
      b.box(0, 0.65, -2.0, 12.6, 0.85, 4.4, 0x0369a1);
      b.box(0, 1.45, 0.2, 12.4, 0.4, 1.2, 0xe0f2fe);
      // Iconic hand-lashed wooden Wagenia tripod fishing scaffolds planted in the rapids!
      for (const sx of [-3.6, 0, 3.6]) {
        b.box(sx - 0.8, 0.65, 0.4, 0.28, 4.8, 0.28, 0x78350f);
        b.box(sx + 0.8, 0.65, 0.4, 0.28, 4.8, 0.28, 0x78350f);
        b.box(sx, 0.65, -0.8, 0.28, 4.8, 0.28, 0x78350f);
        b.box(sx, 4.4, 0, 2.2, 0.35, 1.6, 0x92400e); // upper timber cross-beam
        // Conical woven fish basket suspended into foaming water!
        b.box(sx, 1.4, 1.0, 1.1, 1.8, 1.1, 0xd97706);
      }
      // Dugout wooden pirogue navigating below the falls!
      b.box(-1.6, 0.65, 3.8, 4.2, 0.55, 1.0, 0x78350f);
      return true;
    }

    case 'cdlakekivuidjwi': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1); // Sapphire 1,460 m Rift Lake Kivu
      // Lush emerald terraced hills of Idjwi Island rising at center!
      b.box(0, 0.55, -1.2, 8.8, 1.6, 6.2, 0x16a34a);
      b.box(0, 2.15, -1.4, 6.6, 1.6, 4.6, 0x15803d);
      b.box(0, 3.75, -1.6, 4.2, 1.4, 3.0, 0x166534);
      // Bright lakeside coffee-village huts & singing wooden fishing boats!
      b.box(-2.4, 1.0, 1.6, 1.4, 1.1, 1.2, 0xfef3c7);
      b.box(2.2, 1.0, 1.6, 1.4, 1.1, 1.2, 0xfde68a);
      for (const [bx, bz, col] of [[-2.4, 4.0, 0xef4444], [2.4, 3.6, 0xfacc15]]) {
        b.box(bx, 0.55, bz, 2.8, 0.5, 0.9, col);
      }
      return true;
    }

    case 'cdkinshasabonobo': {
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x0284c7); // Broad Congo Riverfront
      b.box(0, 0, -2.4, 13.0, 0.9, 6.4, 0x15803d); // Kinshasa green bank & Lukaya forest
      // Modern Kinshasa riverfront skyline towers on left!
      b.box(-4.2, 0.9, -2.8, 2.0, 6.6, 2.0, 0x0ea5e9);
      b.box(-1.8, 0.9, -3.2, 2.2, 5.2, 2.0, 0xf8fafc);
      b.box(-4.2, 7.5, -2.8, 1.4, 0.8, 1.4, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      // Lush Lola ya Bonobo rainforest sanctuary & gentle bonobos on right!
      for (const [tx, tz] of [[2.4, -3.2], [4.6, -2.0]]) {
        b.box(tx, 0.9, tz, 0.55, 3.8, 0.55, 0x78350f);
        b.box(tx, 4.7, tz, 2.8, 1.4, 2.8, 0x22c55e);
      }
      b.box(2.6, 0.9, -0.6, 1.3, 1.5, 1.1, 0x1e293b); // gentle bonobo
      b.box(4.2, 0.9, -0.4, 1.1, 1.2, 1.0, 0x1e293b);
      return true;
    }

    // ==========================================
    // ANGOLA (7)
    // ==========================================
    case 'aokalandulafalls': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7); // Lucala River canyon pool
      // Sweeping green-crowned horseshoe cliff amphitheater!
      b.box(0, 0.65, -3.6, 12.6, 6.4, 3.6, 0x57534e);
      b.box(-5.2, 0.65, -1.2, 2.4, 6.4, 5.2, 0x57534e);
      b.box(5.2, 0.65, -1.2, 2.4, 6.4, 5.2, 0x57534e);
      b.box(0, 7.05, -3.6, 12.6, 1.1, 3.6, 0x15803d); // emerald jungle rim
      // Roaring 400 m wide 105 m tall white waterfall curtain!
      b.box(0, 0.9, -1.5, 8.8, 6.2, 0.65, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(-3.8, 0.9, 0.2, 0.65, 6.0, 3.0, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(3.8, 0.9, 0.2, 0.65, 6.0, 3.0, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      // Swirling mist clouds & bright rainbow arch above plunge pool!
      b.box(0, 0.65, 0.8, 8.6, 0.65, 2.4, 0xf8fafc, { opacity: 0.8 });
      b.box(0, 2.8, 2.6, 5.2, 0.3, 0.25, 0xef4444, { opacity: 0.7 });
      b.box(0, 2.5, 2.6, 4.6, 0.3, 0.25, 0xfacc15, { opacity: 0.7 });
      b.box(0, 2.2, 2.6, 4.0, 0.3, 0.25, 0x38bdf8, { opacity: 0.7 });
      return true;
    }

    case 'aomiradourolua': {
      b.box(0, 0, 3.4, 13.0, 0.55, 4.8, 0x0369a1); // Deep Atlantic Ocean horizon
      b.box(0, 0, -1.8, 13.0, 1.2, 7.6, 0xb45309); // Eroded terracotta coastal floor
      // Surreal lunar-like wind-carved striped clay spires & badlands pinnacles!
      const spires: [number, number, number, number][] = [
        [-4.4, -2.0, 5.8, 2.2],
        [-2.0, -0.8, 7.2, 2.0],
        [0.4, -2.6, 8.2, 2.4],
        [2.6, -1.0, 6.6, 2.0],
        [4.6, -2.2, 5.2, 2.0],
      ];
      for (const [sx, sz, sh, sw] of spires) {
        b.box(sx, 1.2, sz, sw, sh * 0.4, sw, 0xc2410c); // deep crimson base
        b.box(sx, 1.2 + sh * 0.4, sz, sw * 0.75, sh * 0.3, sw * 0.75, 0xf59e0b); // golden band
        b.box(sx, 1.2 + sh * 0.7, sz, sw * 0.45, sh * 0.3, sw * 0.45, 0xfef3c7); // ivory peak!
      }
      return true;
    }

    case 'aotundavalagap': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706); // Distant Namibe desert plains 1 km below!
      // Dizzying 2,200 m twin Serra da Chela cliff walls framing the dramatic V-gap!
      b.box(-4.4, 0.65, -0.8, 4.4, 7.4, 8.8, 0x57534e);
      b.box(4.4, 0.65, -0.8, 4.4, 7.4, 8.8, 0x57534e);
      b.box(-4.4, 8.05, -0.8, 4.4, 0.8, 8.8, 0x16a34a); // green highland plateau top
      b.box(4.4, 8.05, -0.8, 4.4, 0.8, 8.8, 0x16a34a);
      // Stone viewing ledge jutting over the dizzying 1,000 m abyss!
      b.box(-2.0, 7.6, 2.2, 2.2, 0.45, 2.2, 0xd6d3d1);
      // Drifting white mist clouds spilling right through the gap!
      b.box(0, 4.6, -0.6, 4.6, 1.1, 3.6, 0xf8fafc, { opacity: 0.72 });
      b.box(0.4, 2.6, 2.2, 3.8, 0.9, 2.6, 0xf1f5f9, { opacity: 0.68 });
      return true;
    }

    case 'aoserradaleba': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Lush emerald escarpment valley
      // Steep stepped green Serra da Chela mountain wall!
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.7 + i * 1.4, -4.2 + i * 0.6, 12.6, 1.45, 3.4, i % 2 === 0 ? 0x166534 : 0x15803d);
      }
      // Iconic stacked ribbon-like S-curve hairpin asphalt highway!
      for (let r = 0; r < 5; r++) {
        const y = 1.0 + r * 1.35;
        const z = 3.6 - r * 1.35;
        b.box(0, y, z, 9.6 - r * 0.6, 0.28, 1.1, 0x334155); // asphalt switchback tier
        b.box(0, y + 0.28, z + 0.5, 9.4 - r * 0.6, 0.16, 0.16, 0xf8fafc); // white guardrail
        // Hairpin turn connectors alternating left & right!
        const turnX = r % 2 === 0 ? 4.6 - r * 0.3 : -(4.6 - r * 0.3);
        b.box(turnX, y + 0.6, z - 0.65, 1.4, 0.65, 1.4, 0x475569);
      }
      // Tiny bright car descending the iconic switchbacks!
      b.box(1.4, 3.98, 0.9, 1.1, 0.55, 0.75, 0xef4444);
      return true;
    }

    case 'aopungoandongo': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x65a30d); // Flat Malanje green savanna
      // Colossal dark prehistoric conglomerate "Black Stones" rising 200 m!
      const rocks: [number, number, number, number][] = [
        [-4.0, -1.8, 7.2, 2.8],
        [-1.0, -2.6, 9.0, 3.2],
        [2.6, -1.6, 7.6, 3.0],
        [4.4, 1.6, 5.4, 2.4],
        [-2.8, 2.0, 4.8, 2.4],
      ];
      for (const [rx, rz, rh, rw] of rocks) {
        b.box(rx, 0.7, rz, rw, rh, rw * 0.9, 0x334155);
        b.box(rx, 0.7 + rh, rz, rw * 0.7, 1.1, rw * 0.65, 0x1e293b);
      }
      // Small village road winding through Queen Njinga's stone fortress!
      b.box(0.6, 0.7, 2.6, 1.4, 0.16, 6.2, 0xc2410c);
      return true;
    }

    case 'aosaomiguel': {
      b.box(0, 0, 3.2, 13.0, 0.55, 5.2, 0x0284c7); // Sweeping Luanda Bay
      b.box(0, 0, -2.0, 13.0, 1.6, 7.4, 0x16a34a); // Morro de São Paulo headland
      // 1576 warm ochre-and-white star-shaped Fortress of São Miguel!
      b.box(0, 1.6, -1.6, 9.2, 3.4, 5.6, 0xeab308);
      b.box(-4.6, 1.6, 1.2, 2.4, 3.4, 2.4, 0xd97706); // southwest bastion
      b.box(4.6, 1.6, 1.2, 2.4, 3.4, 2.4, 0xd97706); // southeast bastion
      // White-and-blue azulejo inner courtyard building & red terracotta roof!
      b.box(0, 5.0, -2.2, 6.4, 2.4, 3.2, 0xf8fafc);
      b.box(0, 5.4, -0.55, 4.2, 1.4, 0.16, 0x2563eb); // iconic blue Portuguese azulejo tile mural!
      b.box(0, 7.4, -2.2, 6.8, 0.85, 3.5, 0xc2410c);
      return true;
    }

    case 'aocaboledo': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x06b6d4); // Glassy Cabo Ledo surf bay
      // Iconic 500 m peeling whitewater left-hand wave crest!
      b.box(1.2, 0.65, 2.6, 8.6, 0.45, 0.85, 0xe0f2fe);
      b.box(0, 0, -2.2, 13.0, 0.9, 4.4, 0xfde68a); // Golden crescent beach
      // Dramatic rust-red coastal cliff headland on left!
      b.box(-3.8, 0.9, -3.4, 5.4, 4.6, 4.2, 0xb91c1c);
      b.box(-3.8, 5.5, -3.4, 5.2, 0.7, 4.0, 0x16a34a);
      // Thatched coastal surf cabanas & giant baobab on right!
      b.box(2.4, 0.9, -2.6, 2.2, 1.5, 1.8, 0xfef3c7);
      b.box(2.4, 2.4, -2.6, 2.6, 0.65, 2.2, 0xd97706);
      b.box(4.8, 0.9, -3.2, 1.2, 2.6, 1.2, 0x78716c);
      b.box(4.8, 3.5, -3.2, 2.6, 1.0, 2.4, 0x15803d);
      return true;
    }

    // ==========================================
    // MOZAMBIQUE (7)
    // ==========================================
    case 'mzbazarutodunes': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x22d3ee); // Electric-turquoise Indian Ocean lagoon
      // Swirling white underwater sandbars & towering 100 m ivory coastal dunes!
      b.box(-2.4, 0.55, -2.0, 7.6, 1.2, 6.2, 0xfef9c3);
      b.box(-3.2, 1.75, -2.8, 5.4, 1.8, 4.4, 0xfef3c7);
      b.box(-3.6, 3.55, -3.2, 3.6, 1.5, 3.0, 0xf8fafc); // sweeping dune crest!
      b.box(2.2, 0.55, -1.6, 4.4, 0.25, 2.4, 0xfef9c3); // curved sandbar tongue!
      // Iconic wooden Swahili-coast dhow with billowing white triangular lateen sail!
      b.box(2.6, 0.55, 2.8, 4.2, 0.85, 1.4, 0x78350f);
      b.box(2.6, 1.4, 2.8, 0.2, 4.6, 0.2, 0x451a03);
      b.box(3.2, 2.4, 2.8, 2.8, 3.4, 0.22, 0xf8fafc);
      return true;
    }

    case 'mzilhamocambique': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Indian Ocean coral shallows
      // Coral-stone island tip & 3.8 km slender mainland bridge!
      b.box(0, 0.55, -0.6, 10.6, 0.8, 7.6, 0xfde68a);
      b.box(0, 0.65, 4.4, 1.8, 0.45, 3.0, 0xcbd5e1);
      // Massive 1558 Fort São Sebastião coral-lime bastions!
      b.box(-1.6, 1.35, -1.4, 6.8, 3.6, 5.2, 0xe7cca0);
      b.box(-4.6, 1.35, 1.0, 2.2, 3.6, 2.2, 0xd6b88d);
      b.box(1.4, 1.35, 1.0, 2.2, 3.6, 2.2, 0xd6b88d);
      // Iconic 1522 whitewashed Chapel of Nossa Senhora de Baluarte on eastern point!
      b.box(3.8, 1.35, 0.2, 2.4, 2.6, 2.6, 0xf8fafc);
      b.box(3.8, 3.95, 0.2, 2.6, 0.65, 2.8, 0xd6d3d1);
      b.box(3.8, 4.6, 0.2, 0.3, 1.1, 0.3, 0x78350f); // cross
      return true;
    }

    case 'mztofobeach': {
      b.box(0, 0, 1.8, 13.0, 0.55, 8.0, 0x0284c7); // Plankton-rich Tofo Indian Ocean
      b.box(0, 0, -3.4, 13.0, 0.9, 4.4, 0xfde68a); // Golden Praia do Tofo beach
      // Swaying coconut palms & thatched diver casita!
      b.box(3.4, 0.9, -3.6, 2.6, 1.6, 2.0, 0xfef3c7);
      b.box(3.4, 2.5, -3.6, 3.0, 0.65, 2.4, 0xd97706);
      for (const px of [-3.8, -1.2]) {
        b.box(px, 0.9, -3.6, 0.38, 3.6, 0.38, 0x92400e);
        b.box(px, 4.5, -3.6, 2.4, 0.7, 2.4, 0x22c55e);
      }
      // Giant star-spotted Whale Shark gliding just beneath the clear surface!
      b.box(-1.6, 0.65, 2.2, 5.4, 0.95, 2.0, 0x334155);
      b.box(-4.4, 0.75, 2.2, 1.2, 1.3, 0.35, 0x334155); // tall caudal fin
      b.box(-1.0, 0.75, 3.5, 1.2, 0.22, 1.1, 0x475569); // pectoral fin
      b.box(-1.0, 0.75, 0.9, 1.2, 0.22, 1.1, 0x475569);
      // Iconic white checkerboard whale-shark spots!
      for (const [sx, sz] of [[-2.6, 2.5], [-1.4, 1.9], [-0.2, 2.4], [0.4, 1.8]]) {
        b.box(sx, 1.62, sz, 0.35, 0.1, 0.35, 0xf8fafc);
      }
      // Graceful soaring manta ray gliding nearby!
      b.box(3.6, 0.7, 3.2, 2.4, 0.26, 2.6, 0x0f172a);
      return true;
    }

    case 'mzgorongosa': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x65a30d); // Lush Great Rift floodplain
      b.box(0, 0.7, 2.8, 7.2, 0.18, 3.4, 0x06b6d4); // Lake Urema watering hole
      // Towering 1,863 m rainforest-crowned Mount Gorongosa inselberg behind!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.7 + i * 1.1, -3.0, 10.8 - i * 1.2, 1.15, 4.6 - i * 0.45, i % 2 === 0 ? 0x166534 : 0x15803d);
      }
      // Iconic yellow-barked fever trees flanking the plains!
      for (const [tx, tz] of [[-4.4, 1.4], [4.4, 1.2]]) {
        b.box(tx, 0.7, tz, 0.42, 3.0, 0.42, 0xeab308); // yellow fever-tree bark!
        b.box(tx, 3.7, tz, 2.6, 0.7, 2.4, 0x22c55e);
      }
      // Rebounding Gorongosa elephant & golden lion silhouette by the lagoon!
      b.box(-2.4, 0.7, 2.6, 1.7, 1.6, 2.2, 0x64748b);
      b.box(2.6, 0.7, 3.4, 1.4, 1.1, 0.9, 0xd97706); // golden lion
      return true;
    }

    case 'mzmaputostation': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6d3d1); // Maputo central station plaza
      // Iconic 1916 pastel mint-green & white Beaux-Arts Central Railway Station!
      b.box(0, 0.7, -1.8, 11.4, 4.2, 4.4, 0x6ee7b7); // mint green stucco facade!
      b.box(0, 4.9, -1.8, 11.6, 0.45, 4.6, 0xf8fafc); // crisp white cornice
      // Grand white arched entrance colonnade
      for (const cx of [-4.2, -2.1, 0, 2.1, 4.2]) {
        b.box(cx, 0.7, 0.5, 0.65, 4.2, 0.35, 0xf8fafc);
      }
      // Soaring central Beaux-Arts verdigris wrought-iron dome!
      b.box(0, 5.35, -1.8, 4.6, 1.8, 4.2, 0xf8fafc);
      b.box(0, 7.15, -1.8, 4.0, 2.2, 3.6, 0x0d9488); // verdigris copper dome!
      b.box(0, 9.35, -1.8, 1.2, 1.2, 1.2, 0xf8fafc); // lantern cupola
      // Preserved vintage black steam locomotive on the platform in front!
      b.box(0, 0.7, 3.4, 11.6, 0.18, 1.2, 0x475569);
      b.box(0, 0.88, 3.4, 4.4, 1.4, 1.4, 0x1e293b);
      b.box(-1.5, 2.28, 3.4, 0.55, 1.0, 0.55, 0x0f172a);
      return true;
    }

    case 'mzquirimbasibo': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Warm turquoise Quirimbas waters
      // White emergent coral sandbank & Ibo island shore!
      b.box(-1.4, 0.55, -1.0, 8.6, 0.7, 7.4, 0xfef9c3);
      // 1791 whitewashed star-shaped Fort of São João Baptista!
      b.box(-1.4, 1.25, -1.0, 5.8, 2.6, 5.2, 0xf8fafc);
      b.corners(2.6, 1.25, 1.8, 2.6, 1.8, 0xe2e8f0); // protruding star bastions
      b.box(-1.4, 3.85, -1.0, 3.6, 1.4, 3.0, 0xc2410c); // inner red-tile artisan hall
      // Glowing silver filigree monument emblem & sailing dhow!
      b.box(4.2, 0.55, 3.0, 3.4, 0.65, 1.2, 0x78350f);
      b.box(4.2, 1.2, 3.0, 1.8, 2.8, 0.2, 0xf8fafc);
      return true;
    }

    case 'mzpontadoouro': {
      b.box(0, 0, 1.8, 13.0, 0.55, 8.0, 0x06b6d4); // Warm turquoise Ponta do Ouro bay
      b.box(0, 0, -2.8, 13.0, 0.9, 4.8, 0xfacc15); // "Point of Gold" sunlit sand crescent!
      // Forested coastal dune headland on left!
      b.box(-4.0, 0.9, -3.4, 5.0, 3.4, 4.2, 0x16a34a);
      b.box(-4.0, 4.3, -3.4, 3.6, 1.2, 3.0, 0x15803d);
      // Pod of playful bottlenose dolphins leaping through turquoise waves!
      for (const [dx, dz, dy] of [[-1.6, 2.4, 1.2], [1.4, 1.8, 1.8], [3.8, 3.2, 1.0]]) {
        b.box(dx, dy, dz, 1.8, 0.65, 0.75, 0x64748b); // sleek leaping dolphin!
        b.box(dx, dy + 0.55, dz, 0.35, 0.45, 0.25, 0x475569); // dorsal fin
        b.box(dx, 0.55, dz, 1.6, 0.16, 1.2, 0xe0f2fe); // splash ring!
      }
      return true;
    }

    // ==========================================
    // LIBYA (7)
    // ==========================================
    case 'lyleptismagna': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xe7cca0); // Sunlit Mediterranean limestone forum
      // Iconic four-way Arch of Septimius Severus (203 AD) on left!
      b.box(-3.6, 0.7, -2.0, 1.4, 4.6, 1.4, 0xf5efe4);
      b.box(-0.6, 0.7, -2.0, 1.4, 4.6, 1.4, 0xf5efe4);
      b.box(-3.6, 0.7, 1.0, 1.4, 4.6, 1.4, 0xf5efe4);
      b.box(-0.6, 0.7, 1.0, 1.4, 4.6, 1.4, 0xf5efe4);
      b.box(-2.1, 5.3, -0.5, 4.8, 1.6, 4.8, 0xe7dcc8); // carved Severan attic
      b.box(-2.1, 6.9, -0.5, 3.2, 0.9, 3.2, 0xd6c3a5); // broken pediment crown
      // Towering marble Corinthian colonnade of the Severan Basilica on right!
      for (const [cx, cz] of [[3.0, -3.2], [3.0, -1.0], [3.0, 1.2], [3.0, 3.4]]) {
        b.box(cx, 0.7, cz, 0.75, 5.2, 0.75, 0xf8fafc);
      }
      b.box(3.0, 5.9, 0.1, 1.2, 0.8, 7.8, 0xe7dcc8); // classical entablature beam!
      return true;
    }

    case 'lyubarilakes': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xeab308); // Sweeping Ubari Sand Sea floor
      // Towering 100 m golden Sahara dunes curving around the hidden oasis!
      b.box(0, 0.7, -3.6, 12.6, 4.4, 4.2, 0xd97706);
      b.box(-4.8, 0.7, -0.4, 3.2, 3.4, 7.8, 0xeab308);
      b.box(4.8, 0.7, -0.4, 3.2, 3.0, 7.8, 0xd97706);
      // Shimmering mirage-like emerald-turquoise Umm al-Maa salt lagoon!
      b.box(0, 0.7, 1.4, 6.8, 0.25, 6.2, 0x06b6d4, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      // Feathery green date-palm ring fringing the oasis shore!
      for (const [px, pz] of [[-2.8, -0.6], [0, -1.2], [2.8, -0.4], [-3.2, 3.2], [3.0, 3.4]]) {
        b.box(px, 0.7, pz, 0.36, 3.0, 0.36, 0x78350f);
        b.box(px, 3.7, pz, 2.0, 0.7, 2.0, 0x16a34a);
      }
      return true;
    }

    case 'lysabrathatheatre': {
      b.box(0, 0, -4.4, 13.0, 0.55, 3.0, 0x0284c7); // Sparkling Mediterranean Sea backdrop!
      b.box(0, 0, 1.4, 13.0, 0.75, 8.8, 0xe7cca0); // Coastal golden limestone terrace
      // Majestic 23 m three-story marble columned stage wall (scaenae frons)!
      b.box(0, 0.75, -2.4, 10.6, 1.2, 1.8, 0xd6b88d); // raised stage podium
      for (let tier = 0; tier < 3; tier++) {
        const y = 1.95 + tier * 2.4;
        for (const cx of [-4.4, -2.6, -0.9, 0.9, 2.6, 4.4]) {
          b.box(cx, y, -2.4, 0.45, 2.1, 0.45, 0xf8fafc); // 108 marble columns!
        }
        b.box(0, y + 2.1, -2.4, 10.4, 0.35, 0.9, 0xe7dcc8); // carved entablature
      }
      // Semi-circular stepped Roman stone seating tiers in front!
      for (let s = 0; s < 4; s++) {
        b.box(0, 0.75 + s * 0.65, 1.4 + s * 1.1, 9.6 - s * 0.4, 0.65, 1.0, s % 2 === 0 ? 0xd6c3a5 : 0xe7dcc8);
      }
      return true;
    }

    case 'lyghadamesoasis': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xeab308); // Western Sahara golden sands
      // Dense dazzling whitewashed mud-and-lime covered oasis labyrinth!
      b.box(-1.0, 0.7, -0.4, 9.2, 3.8, 7.8, 0xf8fafc);
      // Iconic whitewashed rooftop terrace walls with pointed horned Saharan crenellations!
      for (let x = -5.0; x <= 3.0; x += 2.0) {
        b.box(x, 4.5, 3.2, 0.65, 0.9, 0.65, 0xf8fafc);
        b.box(x, 4.5, -4.0, 0.65, 0.9, 0.65, 0xf8fafc);
      }
      b.box(-1.2, 4.5, -0.8, 3.4, 1.8, 3.4, 0xf1f5f9); // upper white mosque cupola
      b.box(-1.2, 0.7, 3.55, 1.5, 2.2, 0.25, 0x0f172a); // cool shaded vaulted alley portal
      // Oasis spring pool & tall green date palms on right!
      b.box(4.6, 0.7, 2.4, 2.4, 0.22, 4.2, 0x06b6d4);
      for (const pz of [-2.4, 0.8]) {
        b.box(4.6, 0.7, pz, 0.38, 4.2, 0.38, 0x78350f);
        b.box(4.6, 4.9, pz, 2.4, 0.75, 2.4, 0x16a34a);
      }
      return true;
    }

    case 'lycyrenezeus': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Lush Jebel Akhdar "Green Mountain"
      // Monumental stepped Greek limestone stylobate platform!
      b.box(0, 0.7, 0, 10.6, 1.2, 7.6, 0xd6c3a5);
      // Colossal 5th-century BC golden Doric columns rivaling Athens's Parthenon!
      for (const cx of [-4.2, -2.1, 0, 2.1, 4.2]) {
        b.box(cx, 1.9, 2.8, 0.85, 5.4, 0.85, 0xe7cca0);
        b.box(cx, 1.9, -2.8, 0.85, 5.4, 0.85, 0xe7cca0);
      }
      b.box(-4.2, 1.9, 0, 0.85, 5.4, 0.85, 0xe7cca0);
      b.box(4.2, 1.9, 0, 0.85, 5.4, 0.85, 0xe7cca0);
      // Surviving monumental Greek architrave beams across the pillars!
      b.box(-1.0, 7.3, 2.8, 7.8, 0.95, 1.1, 0xd6b88d);
      b.box(1.0, 7.3, -2.8, 7.8, 0.95, 1.1, 0xd6b88d);
      // Dark green Mediterranean cypresses flanking the ancient terrace!
      for (const [tx, tz] of [[-5.6, -4.2], [5.6, -4.2]]) {
        b.box(tx, 0.7, tz, 1.2, 4.8, 1.2, 0x14532d);
      }
      return true;
    }

    case 'lytripoliredcastle': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xe2e8f0); // Martyrs' Square marble promenade
      // Towering rose-terracotta Assaraya al-Hamra (Red Castle) ramparts!
      b.box(-1.6, 0.7, -1.8, 8.8, 5.0, 5.4, 0xb91c1c);
      b.box(-5.2, 5.7, 0.2, 2.2, 2.2, 2.2, 0x991b1b); // battlement watchtower
      b.box(1.8, 5.7, -1.8, 2.4, 1.8, 2.4, 0xf8fafc); // white Ottoman courtyard dome
      // Gleaming white Pentelic marble 163 AD Arch of Marcus Aurelius on right!
      b.box(3.4, 0.7, 2.4, 1.0, 3.6, 1.0, 0xf8fafc);
      b.box(5.4, 0.7, 2.4, 1.0, 3.6, 1.0, 0xf8fafc);
      b.box(4.4, 4.3, 2.4, 3.2, 1.2, 2.4, 0xf1f5f9);
      // Tall Mediterranean palms along Tripoli's square!
      b.box(-4.2, 0.7, 3.8, 0.36, 3.4, 0.36, 0x78350f);
      b.box(-4.2, 4.1, 3.8, 2.2, 0.65, 2.2, 0x16a34a);
      return true;
    }

    case 'lyacacusarches': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xea580c); // Glowing scarlet-orange Sahara dunes!
      // Colossal 150 m wind-sculpted sandstone Afzejare Arch!
      b.box(-4.4, 0.7, -0.6, 3.4, 7.6, 4.2, 0x9a3412);
      b.box(4.4, 0.7, -0.6, 3.4, 7.6, 4.2, 0x9a3412);
      b.box(0, 7.0, -0.6, 12.0, 1.9, 3.8, 0xb45309); // soaring natural bridge!
      // Sculpted dark rock shelter with warm ochre 12,000-year rock-art frieze!
      b.box(-4.0, 2.4, 1.6, 2.2, 1.8, 0.25, 0xfef3c7);
      b.box(-4.0, 2.9, 1.75, 0.45, 1.1, 0.14, 0xdc2626); // ancient giraffe petroglyph motif!
      // Sweeping golden sand dune crest curving beneath the arch!
      b.box(0.6, 0.7, 2.6, 6.2, 1.2, 3.8, 0xf59e0b);
      return true;
    }

    // ==========================================
    // IRAQ (7)
    // ==========================================
    case 'iqzigguratur': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Flat Mesopotamian desert plain
      // Colossal 2100 BC Neo-Sumerian stepped ochre-brick Ziggurat of Ur!
      b.box(0, 0.7, -0.8, 10.6, 3.2, 7.6, 0xc2965c); // Massive first terrace
      b.box(0, 3.9, -1.0, 7.8, 2.2, 5.4, 0xb45309); // Second terrace
      b.box(0, 6.1, -1.2, 4.8, 1.6, 3.6, 0xa16207); // Third summit sanctuary platform
      // Iconic TRIPLE converging ceremonial grand brick staircases on front!
      b.box(0, 0.7, 3.8, 2.0, 3.6, 2.6, 0xd6b88d); // central flight
      b.box(-2.8, 0.7, 3.4, 3.6, 2.4, 1.2, 0xd6b88d); // left flanking flight
      b.box(2.8, 0.7, 3.4, 3.6, 2.4, 1.2, 0xd6b88d); // right flanking flight
      b.box(0, 4.0, 2.8, 2.2, 1.8, 1.4, 0xc2965c); // domed landing gateway
      return true;
    }

    case 'iqbabylonishtar': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Ancient Babylon Processional Way
      b.box(0, 0.7, 0.8, 3.8, 0.16, 10.2, 0xe7dcc8); // Ceremonial paved avenue
      // Iconic 575 BC dazzling lapis-lazuli COBALT-BLUE glazed brick Ishtar Gate!
      b.box(-3.6, 0.7, -0.8, 3.8, 7.2, 4.0, 0x1d4ed8); // Left twin tower
      b.box(3.6, 0.7, -0.8, 3.8, 7.2, 4.0, 0x1d4ed8); // Right twin tower
      b.box(0, 4.8, -0.8, 4.4, 3.1, 3.8, 0x2563eb); // Arched central gate bridge
      // Stepped cobalt crenellations & glowing gold dragon/bull relief bands!
      for (const cx of [-4.6, -2.6, 0, 2.6, 4.6]) {
        b.box(cx, 7.9, 0.8, 0.9, 0.9, 0.9, 0x1d4ed8);
      }
      for (const y of [2.2, 4.2, 6.2]) {
        b.box(-3.6, y, 1.25, 2.8, 0.55, 0.16, 0xfacc15); // golden dragon reliefs!
        b.box(3.6, y, 1.25, 2.8, 0.55, 0.16, 0xfacc15);
      }
      b.box(0, 6.6, 1.15, 3.4, 0.45, 0.16, 0xf59e0b);
      return true;
    }

    case 'iqsamarramalwiya': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Samarra Tigris plain
      // Massive square Abbasid baked-brick plinth!
      b.box(0, 0.7, 0, 8.8, 1.6, 8.8, 0xc2965c);
      // Iconic 851 AD 52-meter helical spiral snail-shell cone!
      for (let i = 0; i < 8; i++) {
        const w = 6.6 - i * 0.68;
        b.box(0, 2.3 + i * 1.15, 0, w, 1.15, w, i % 2 === 0 ? 0xb45309 : 0xd6b078);
        // External spiral ramp step spiraling around the tower!
        const ang = i * 1.2;
        const rx = Math.cos(ang) * (w * 0.52);
        const rz = Math.sin(ang) * (w * 0.52);
        b.box(rx, 2.5 + i * 1.15, rz, 1.1, 0.45, 1.1, 0xe7cca0);
      }
      // Summit cylindrical lantern pavilion!
      b.box(0, 11.5, 0, 1.4, 1.5, 1.4, 0xd6b078);
      return true;
    }

    case 'iqerbilcitadel': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x94a3b8); // Modern Erbil ring boulevard & fountain
      // Dramatic 32-meter oval earthen tell mound (6,000 years of stacked cities)!
      b.box(0, 0.7, -0.4, 11.4, 2.0, 8.8, 0xa16207);
      b.box(0, 2.7, -0.4, 10.0, 1.8, 7.6, 0xb45309);
      // Continuous fortified perimeter wall of 19th-century ochre-brick Kurdish mansions!
      b.box(0, 4.5, -0.4, 9.2, 2.8, 6.8, 0xd6b88d);
      b.box(0, 4.5, 3.15, 3.0, 3.4, 0.9, 0xe7cca0); // Grand Citadel Arch Gate!
      b.box(0, 4.5, 3.65, 1.4, 2.2, 0.2, 0x1e293b);
      // Grand stone ramp descending from the citadel gate to the plaza!
      for (let s = 0; s < 4; s++) {
        b.box(0, 0.7 + s * 0.9, 4.8 - s * 0.4, 2.4, 0.9, 0.65, 0xd6d3d1);
      }
      return true;
    }

    case 'iqmarshlandsmudhif': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0d9488); // Shimmering Mesopotamian marsh waterways
      // Woven golden reed island platform!
      b.box(-0.6, 0.6, -1.0, 8.8, 0.55, 6.6, 0xd97706);
      // Iconic Sumerian-style vaulted giant-reed Mudhif guesthouse!
      b.box(-0.6, 1.15, -1.0, 6.4, 2.6, 4.4, 0xeab308);
      b.box(-0.6, 3.75, -1.0, 5.0, 1.3, 4.4, 0xfacc15); // barrel-vaulted reed roof!
      b.box(-0.6, 5.05, -1.0, 3.2, 0.7, 4.4, 0xd97706);
      // Bundled reed arch ribs & latticed doorway!
      for (const rz of [-2.8, -1.0, 0.8]) {
        b.box(-0.6, 2.4, rz, 6.7, 0.25, 0.35, 0x92400e);
      }
      b.box(-0.6, 1.15, 1.25, 1.6, 2.2, 0.2, 0x451a03);
      // Sleek dark mashoof reed-marsh canoe gliding through emerald reeds!
      b.box(2.4, 0.6, 3.6, 4.6, 0.55, 1.0, 0x1e293b);
      for (const [rx, rz] of [[-4.8, 2.8], [4.6, -2.2], [-4.6, -3.4]]) {
        b.box(rx, 0.6, rz, 1.2, 2.6, 1.2, 0x16a34a);
      }
      return true;
    }

    case 'iqtaqkasraarch': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Ancient Ctesiphon Tigris plain
      // World's largest unreinforced single-span parabolic brick arch (37 m tall)!
      b.box(-2.8, 0.7, -0.6, 2.2, 7.6, 5.6, 0xb45309); // Left massive parabolic pier
      b.box(2.8, 0.7, -0.6, 2.2, 7.6, 5.6, 0xb45309); // Right massive parabolic pier
      b.box(-1.8, 7.4, -0.6, 1.8, 2.0, 5.6, 0xc2965c); // curving left vault haunch
      b.box(1.8, 7.4, -0.6, 1.8, 2.0, 5.6, 0xc2965c); // curving right vault haunch
      b.box(0, 8.8, -0.6, 3.2, 1.4, 5.6, 0xb45309); // apex of the parabolic vault!
      // Surviving Sassanid blind-arcade palace facade wing on left!
      b.box(-4.8, 0.7, 1.6, 2.4, 6.8, 1.2, 0xd6b88d);
      for (const y of [2.0, 4.2, 6.0]) {
        b.box(-4.8, y, 2.25, 1.1, 1.1, 0.16, 0x78350f);
      }
      return true;
    }

    case 'iqlalishtemple': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Olive-shaded Lalish mountain valley
      // Stone sanctuary courtyards & mountain terraces!
      b.box(0, 0.7, -0.4, 10.2, 3.2, 6.8, 0xd6d3d1);
      b.box(0, 0.7, 3.05, 1.8, 2.2, 0.25, 0x1e293b); // arched stone portal
      // Iconic gleaming white fluted conical sun-ray spires!
      for (const [cx, cz, ch, cw] of [[-2.4, -1.0, 5.4, 2.6], [1.6, -1.4, 6.6, 3.0], [3.6, 0.8, 4.2, 2.0]]) {
        for (let i = 0; i < 6; i++) {
          const w = cw * (1 - i * 0.15);
          b.box(cx, 3.9 + i * (ch / 6), cz, w, ch / 6 + 0.04, w, i % 2 === 0 ? 0xf8fafc : 0xe2e8f0);
        }
        b.box(cx, 3.9 + ch, cz, 0.35, 0.5, 0.35, 0xfacc15); // golden finial orb
      }
      // Lush olive & mulberry trees framing the sacred valley!
      for (const [tx, tz] of [[-4.8, 3.4], [4.8, 3.2]]) {
        b.box(tx, 0.7, tz, 0.45, 2.4, 0.45, 0x78350f);
        b.box(tx, 3.1, tz, 2.2, 1.4, 2.2, 0x65a30d);
      }
      return true;
    }

    // ==========================================
    // TURKMENISTAN (7)
    // ==========================================
    case 'tmdarvazacrater': {
      b.box(0, 0, 0, 13.0, 0.9, 11.8, 0xa16207); // Nighttime Karakum Desert rim
      // Sunken 69 m wide glowing Darvaza "Door to Hell" fiery crater floor!
      b.box(0, 0.9, 0, 7.6, 0.35, 7.0, 0x1e293b); // dark charred caldera rim
      b.box(0, 1.05, 0, 6.4, 0.3, 5.8, 0xdc2626, { emissive: 0xef4444, emissiveIntensity: 0.95 });
      // Roaring orange-and-gold eternal methane flames leaping across the pit!
      const flames: [number, number, number][] = [
        [-2.0, -1.4, 2.6], [0, -1.8, 3.4], [2.0, -1.0, 2.4],
        [-1.4, 1.2, 3.0], [1.4, 1.4, 2.8], [0, 0, 4.0],
      ];
      for (const [fx, fz, fh] of flames) {
        b.box(fx, 1.35, fz, 1.1, fh, 1.1, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.0 });
        b.box(fx, 1.35 + fh, fz, 0.65, 0.9, 0.65, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }
      // Nomadic felt yurt pitched near the desert rim!
      b.box(-4.6, 0.9, 4.0, 2.0, 1.2, 2.0, 0xf8fafc);
      b.box(-4.6, 2.1, 4.0, 1.6, 0.65, 1.6, 0xe2e8f0);
      return true;
    }

    case 'tmashgabatmarble': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xf8fafc); // Luminous white Carrara marble plaza!
      // Symmetrical turquoise fountains & emerald garden beds!
      b.box(-3.6, 0.7, 3.6, 3.4, 0.25, 2.4, 0x06b6d4);
      b.box(3.6, 0.7, 3.6, 3.4, 0.25, 2.4, 0x06b6d4);
      // Iconic 95 m white-marble Neutrality Arch tripod tower!
      b.box(-2.8, 0.7, 1.6, 1.4, 4.8, 1.4, 0xf8fafc); // Front-left sweeping leg
      b.box(2.8, 0.7, 1.6, 1.4, 4.8, 1.4, 0xf8fafc); // Front-right sweeping leg
      b.box(0, 0.7, -2.8, 1.4, 4.8, 1.4, 0xf8fafc); // Rear sweeping leg
      // Converging white-and-gold observation hub & gleaming golden spire!
      b.box(0, 5.5, 0, 4.6, 2.2, 4.6, 0xf1f5f9);
      b.box(0, 7.7, 0, 2.6, 3.6, 2.6, 0xf8fafc);
      b.box(0, 11.3, 0, 1.6, 2.2, 1.6, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.7 }); // golden summit crown!
      b.box(0, 13.5, 0, 0.4, 1.8, 0.4, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      return true;
    }

    case 'tmyangykalacanyon': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Prehistoric Tethys desert floor
      // Surreal 200 m "Fire Fortress" cliffs striped in pink, crimson, ivory & gold!
      const bands: [number, number][] = [
        [1.4, 0xfef3c7], // chalk white
        [1.3, 0xfb7185], // flamingo pink!
        [1.3, 0xf8fafc], // bright ivory
        [1.4, 0xdc2626], // fiery crimson!
        [1.2, 0xf59e0b], // sunset gold
      ];
      let cy = 0.7;
      for (const [bh, col] of bands) {
        b.box(-2.6, cy, -2.0, 7.4, bh, 5.4, col);
        b.box(3.8, cy, -1.0, 4.4, bh * 0.85, 4.4, col);
        cy += bh;
      }
      // Iconic cantilevered "Crocodile's Mouth" cliff overlook jutting forward!
      b.box(1.8, 4.8, 2.4, 2.6, 1.1, 3.2, 0xfb7185);
      return true;
    }

    case 'tmmervsanjar': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Ancient Silk Road Merv oasis plain
      // Low ruined mudbrick ramparts of 12th-century Merv around the complex!
      b.box(-5.2, 0.7, 3.8, 2.4, 1.6, 2.4, 0xc2965c);
      b.box(5.2, 0.7, 3.8, 2.4, 1.6, 2.4, 0xc2965c);
      // Majestic 1157 AD 38 m Seljuk Mausoleum of Sultan Sanjar!
      b.box(0, 0.7, -0.4, 7.4, 5.4, 7.4, 0xb45309); // Monumental square brick cube
      b.box(0, 0.7, 3.35, 2.0, 3.4, 0.25, 0x1e293b); // arched entrance portal
      // Delicate arched Seljuk upper gallery encircling the roof!
      b.box(0, 6.1, -0.4, 7.6, 1.4, 7.6, 0xc2965c);
      for (const gx of [-2.4, -0.8, 0.8, 2.4]) {
        b.box(gx, 6.3, 3.45, 0.7, 0.9, 0.16, 0x451a03);
      }
      // Iconic double-shell octagonal drum & pointed Seljuk brick dome!
      b.box(0, 7.5, -0.4, 5.2, 1.6, 5.2, 0xa16207);
      b.box(0, 9.1, -0.4, 4.2, 1.8, 4.2, 0xd97706);
      b.box(0, 10.9, -0.4, 2.4, 1.2, 2.4, 0x06b6d4); // turquoise tile crest accent!
      return true;
    }

    case 'tmkonyeurgench': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Ancient Khwarezm oasis plain
      // Octagonal plinth base of Central Asia's tallest medieval brick minaret!
      b.box(0, 0.7, 0, 4.8, 1.8, 4.8, 0xb45309);
      // Slender soaring 60 m tapered brick shaft banded with vivid TURQUOISE calligraphy!
      for (let i = 0; i < 8; i++) {
        const w = 3.6 - i * 0.28;
        const isBlueBand = i === 2 || i === 5 || i === 7;
        b.box(0, 2.5 + i * 1.45, 0, w, 1.45, w, isBlueBand ? 0x06b6d4 : 0xc2965c);
      }
      // Nearby turquoise-domed Turabek Khanym Mausoleum silhouette!
      b.box(-4.4, 0.7, -2.6, 3.2, 3.4, 3.2, 0xb45309);
      b.box(-4.4, 4.1, -2.6, 2.6, 1.8, 2.6, 0x0284c7);
      return true;
    }

    case 'tmkowatalake': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x44403c); // Subterranean Kopet Dag cave floor
      // Steaming 37°C glowing emerald-turquoise underground mineral lake!
      b.box(0, 0.7, 1.0, 9.4, 0.3, 7.2, 0x0d9488, { emissive: 0x14b8a6, emissiveIntensity: 0.4 });
      b.box(0, 1.15, 1.0, 6.2, 0.7, 4.4, 0xf8fafc, { opacity: 0.35 }); // warm geothermal steam!
      // Vaulted torch-lit limestone cavern walls & ceiling arch!
      b.box(-5.0, 0.7, -1.6, 3.0, 6.8, 8.2, 0x57534e);
      b.box(5.0, 0.7, -1.6, 3.0, 6.8, 8.2, 0x57534e);
      b.box(0, 6.6, -2.2, 12.8, 1.4, 6.8, 0x44403c);
      // Warm amber illuminated staircase descending to the underground lagoon!
      for (let s = 0; s < 5; s++) {
        b.box(-3.0 + s * 0.4, 4.8 - s * 0.85, -3.2 + s * 0.7, 1.6, 0.4, 0.9, 0xd6d3d1);
      }
      b.box(0, 6.1, -2.4, 1.2, 0.45, 1.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      return true;
    }

    case 'tmnisaparthia': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Windswept Bagyr plateau
      // Dramatic jagged Kopet Dag mountain backdrop behind Old Nisa!
      b.box(-3.2, 0.7, -4.4, 6.6, 5.8, 2.8, 0x78716c);
      b.box(3.4, 0.7, -4.4, 6.2, 6.8, 2.8, 0x57534e);
      // Pentagonal 43-tower sculpted mudbrick Parthian royal citadel ramparts!
      b.box(0, 0.7, 0.6, 9.6, 2.6, 6.2, 0xb45309);
      for (const [tx, tz] of [[-4.8, 3.6], [0, 3.8], [4.8, 3.6], [-4.8, -2.2], [4.8, -2.2]]) {
        b.box(tx, 0.7, tz, 1.6, 3.8, 1.6, 0xc2965c); // mudbrick defensive bastions!
      }
      // Hellenistic-Parthian Round Hall & marble column ruins inside the citadel!
      b.box(0, 3.3, 0.4, 4.4, 2.2, 4.4, 0xd6b88d);
      for (const cx of [-1.4, 1.4]) {
        b.box(cx, 3.3, 2.6, 0.55, 2.6, 0.55, 0xf8fafc); // Greco-Parthian columns!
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
