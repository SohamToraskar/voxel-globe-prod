import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Global Frontier Part 2 (49 models):
// Lithuania, Serbia, Lebanon, Kyrgyzstan, Ghana, Senegal, Zambia
export function buildGlobalFrontierPart2VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // LITHUANIA (7)
    // ==========================================
    case 'trakaicastle': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Shimmering Lake Galvė
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x38bdf8, { opacity: 0.72 });
      // Tiny emerald island holding Eastern Europe's only island castle!
      b.box(0, 0.6, -1.2, 8.6, 0.9, 6.4, 0x15803d);
      // Gothic red-brick Trakai Castle walls, palace & conical keep!
      b.box(0, 1.5, -1.4, 6.8, 2.8, 4.8, 0xb91c1c);
      b.box(0, 4.3, -2.0, 2.6, 3.8, 2.6, 0xdc2626); // soaring central donjon keep!
      b.box(0, 8.1, -2.0, 2.9, 1.5, 2.9, 0x7c2d12);
      for (const tx of [-3.2, 3.2]) {
        b.box(tx, 1.5, 0.8, 1.6, 4.4, 1.6, 0xb91c1c);
        b.box(tx, 5.9, 0.8, 1.9, 1.2, 1.9, 0x991b1b);
      }
      // Wooden pedestrian bridge across Lake Galvė!
      b.box(0, 1.1, 3.6, 1.4, 0.32, 4.6, 0x92400e);
      return true;
    }

    case 'gediminastower': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a); // Steep green Castle Hill
      b.box(0, 0.65, -0.6, 9.6, 2.4, 7.6, 0x15803d);
      b.box(0, 3.05, -0.6, 6.8, 1.6, 5.4, 0x166534);
      // Iconic 1409 octagonal red-brick Gediminas Tower flying Lithuanian tricolor!
      b.box(0, 4.65, -0.6, 3.2, 4.6, 3.2, 0xb91c1c);
      b.box(0, 9.25, -0.6, 0.24, 2.0, 0.24, 0xe2e8f0);
      b.box(0.65, 10.6, -0.6, 1.2, 0.28, 0.16, 0xfacc15); // yellow
      b.box(0.65, 10.32, -0.6, 1.2, 0.28, 0.16, 0x16a34a); // green
      b.box(0.65, 10.04, -0.6, 1.2, 0.28, 0.16, 0xef4444); // red
      // Neoclassical white Vilnius Cathedral portico at base!
      b.box(-3.6, 0.65, 3.8, 4.2, 2.0, 2.4, 0xf8fafc);
      return true;
    }

    case 'hillofcrosses': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d); // Šiauliai green plain
      // Twin pilgrimage hill mounds!
      b.box(-2.8, 0.65, -0.6, 5.4, 2.0, 6.8, 0x4d7c0f);
      b.box(2.8, 0.65, -0.6, 5.4, 2.2, 6.8, 0x4d7c0f);
      b.box(0, 0.65, 1.4, 1.6, 0.35, 8.6, 0xd6cfc2); // central wooden walkway
      // Dense forest of wooden, iron & golden folk crosses!
      const crosses: [number, number, number, number][] = [
        [-3.8, -1.8, 3.8, 0x78350f], [-2.2, 0.6, 4.4, 0x92400e], [-3.2, 2.4, 3.2, 0xb45309],
        [2.2, -1.4, 4.8, 0xfacc15], [3.6, 0.8, 3.6, 0x78350f], [2.8, 2.6, 3.4, 0x57534e],
        [-1.6, -2.6, 3.6, 0xd97706], [4.0, -2.4, 4.0, 0x92400e],
      ];
      for (const [cx, cz, ch, cc] of crosses) {
        b.box(cx, 2.65, cz, 0.35, ch, 0.35, cc);
        b.box(cx, 2.65 + ch * 0.68, cz, 1.6, 0.32, 0.32, cc);
      }
      return true;
    }

    case 'curonianspit': {
      b.box(0, 0, 3.8, 13.0, 0.55, 4.2, 0x0284c7); // Curonian Lagoon water
      // Sweeping 52 m golden Parnidis Dune!
      for (let i = 0; i < 4; i++) {
        b.box(0.8, 0.55 + i * 1.15, -1.8, 11.4 - i * 1.4, 1.2, 6.2 - i * 0.9, i % 2 === 0 ? 0xf59e0b : 0xfde68a);
      }
      // Monumental 13.8 m granite astronomical Sundial Obelisk crowning the dune!
      b.box(0.8, 5.15, -1.8, 3.6, 0.4, 3.6, 0xd6d3d1);
      b.box(0.8, 5.55, -1.8, 0.85, 4.2, 0.85, 0x475569);
      // Iconic blue-and-brown Nida wooden fisherman cottage at foot!
      b.box(-3.8, 0.6, 1.2, 3.0, 1.8, 2.4, 0x2563eb);
      b.box(-3.8, 2.4, 1.2, 3.3, 0.85, 2.7, 0x78350f);
      return true;
    }

    case 'uzupisangel': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8); // Cobblestone Užupis square
      b.box(0, 0.65, 4.4, 12.6, 0.25, 2.2, 0x0ea5e9); // Bubbling Vilnia River
      // Tall white column crowned by the gleaming Bronze Trumpet-Blowing Angel!
      b.box(0, 0.65, -0.4, 2.4, 1.2, 2.4, 0xe2e8f0);
      b.box(0, 1.85, -0.4, 1.1, 5.2, 1.1, 0xf8fafc);
      b.box(0, 7.05, -0.4, 1.2, 2.2, 1.0, 0xb45309); // bronze angel!
      b.box(-1.1, 8.0, -0.5, 1.2, 1.4, 0.3, 0xd97706); // outstretched wings!
      b.box(1.1, 8.0, -0.5, 1.2, 1.4, 0.3, 0xd97706);
      b.box(0, 8.6, 0.6, 0.25, 0.25, 1.3, 0xfacc15); // golden trumpet!
      // Mirrored Constitution Wall plaques!
      b.box(-4.2, 0.65, -2.6, 3.6, 2.8, 0.6, 0x38bdf8);
      return true;
    }

    case 'kaunascastle': {
      b.box(0, 0, 3.4, 13.0, 0.55, 5.0, 0x0284c7); // Nemunas & Neris Confluence
      b.box(0, 0, -1.6, 13.0, 0.8, 7.2, 0x16a34a); // Santaka Confluence Park
      // 14th-century Kaunas Castle brick curtain wall & iconic round conical tower!
      b.box(0.8, 0.8, -1.8, 8.2, 3.2, 4.6, 0xb91c1c);
      b.box(-3.2, 0.8, -0.8, 3.2, 5.8, 3.2, 0xdc2626); // restored round brick tower!
      b.box(-3.2, 6.6, -0.8, 3.6, 2.2, 3.6, 0x7c2d12); // steep conical roof!
      b.box(3.8, 0.8, -0.6, 2.2, 3.8, 2.2, 0x991b1b);
      return true;
    }

    case 'stannesvilnius': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b); // Vilnius Old Town square
      // 1500 Flamboyant Brick-Gothic St. Anne's Church (33 custom brick molds!)
      b.box(0, 0.65, 0, 6.8, 5.4, 7.2, 0xc2410c);
      b.box(0, 1.4, 3.65, 4.6, 3.6, 0.25, 0x9a3412); // intricate Gothic pointed arch!
      // Three slender iconic flame-carved brick pinnacles!
      b.box(0, 6.05, 2.4, 1.6, 4.4, 1.6, 0xb91c1c);
      b.box(-2.8, 6.05, 2.6, 1.1, 3.4, 1.1, 0xc2410c);
      b.box(2.8, 6.05, 2.6, 1.1, 3.4, 1.1, 0xc2410c);
      b.box(0, 10.45, 2.4, 0.35, 1.2, 0.35, 0xfacc15);
      return true;
    }

    // ==========================================
    // SERBIA (7)
    // ==========================================
    case 'belgradefortress': {
      b.box(0, 0, 3.4, 13.0, 0.55, 5.0, 0x0284c7); // Sava & Danube Confluence
      // Limestone bluff & centuries-old Kalemegdan star bastions!
      b.box(0, 0, -1.6, 12.6, 2.6, 7.2, 0x78716c);
      b.box(-2.4, 2.6, -2.0, 6.8, 2.6, 4.8, 0xd6cfc2);
      b.box(-3.6, 5.2, -2.2, 2.0, 3.6, 2.0, 0xf5ecd8); // Baroque Clock Tower!
      b.box(-3.6, 8.8, -2.2, 2.2, 1.2, 2.2, 0x0d9488);
      // Soaring 14 m bronze Pobednik (The Victor) column overlooking rivers!
      b.box(3.4, 2.6, 0.2, 1.2, 5.4, 1.2, 0xf8fafc);
      b.box(3.4, 8.0, 0.2, 1.1, 2.2, 0.9, 0x0f766e); // patina bronze Victor statue!
      return true;
    }

    case 'uvacmeanders': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x10b981); // Vivid emerald Uvac River floor!
      // Sculpted pale limestone cliffs carving hypnotic 270-degree S-curve bends!
      b.box(-3.8, 0.65, -2.4, 5.4, 3.6, 4.6, 0xd6cfc2);
      b.box(-3.8, 4.25, -2.4, 5.4, 0.55, 4.6, 0x15803d);
      b.box(3.8, 0.65, 2.0, 5.4, 3.6, 4.8, 0xd6cfc2);
      b.box(3.8, 4.25, 2.0, 5.4, 0.55, 4.8, 0x15803d);
      b.box(0, 0.65, -4.6, 12.6, 3.8, 2.2, 0x94a3b8);
      // Soaring 3 m wingspan Griffon Vulture gliding overhead!
      b.box(0.4, 7.4, 0.2, 4.2, 0.32, 1.0, 0x78350f);
      b.box(0.4, 7.4, 0.6, 0.7, 0.45, 0.9, 0xfef3c7);
      return true;
    }

    case 'petrovaradin': {
      b.box(0, 0, 3.6, 13.0, 0.55, 4.6, 0x0284c7); // Broad Danube River
      // Volcanic rock bluff & massive brick Habsburg bastions!
      b.box(0, 0, -1.8, 12.6, 3.0, 7.0, 0x78716c);
      b.box(0, 3.0, -1.8, 10.6, 2.0, 5.2, 0xb91c1c); // brick star ramparts!
      // Beloved white-and-ochre "Drunken Clock Tower"!
      b.box(0, 5.0, -1.2, 2.8, 4.0, 2.8, 0xfef3c7);
      b.box(0, 7.2, 0.25, 1.6, 1.6, 0.16, 0x1e293b); // giant reversed clock face!
      b.box(0, 9.0, -1.2, 3.1, 1.4, 3.1, 0x0d9488);
      return true;
    }

    case 'studenica': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Wooded Raška valley
      // Fortified circular monastic stone enclosure!
      b.box(0, 0.65, -4.2, 10.4, 2.2, 1.0, 0x94a3b8);
      b.box(-4.8, 0.65, 0, 1.0, 2.2, 8.4, 0x94a3b8);
      b.box(4.8, 0.65, 0, 1.0, 2.2, 8.4, 0x94a3b8);
      // 1190 Polished White Marble Church of the Virgin!
      b.box(0, 0.65, 0, 5.2, 4.0, 7.0, 0xf8fafc);
      b.box(0, 4.65, 0, 2.8, 2.6, 2.8, 0xf1f5f9); // soaring marble drum!
      b.box(0, 7.25, 0, 3.0, 1.4, 3.0, 0x94a3b8);
      b.box(0, 8.65, 0, 0.35, 1.2, 0.35, 0xfacc15);
      return true;
    }

    case 'golubacfortress': {
      b.box(0, 0, 3.4, 13.0, 0.55, 5.0, 0x0284c7); // Danube Iron Gates entrance
      // Steep rocky Danube cliffside scaling upward!
      b.box(0, 0, -2.0, 12.6, 3.4, 6.6, 0x64748b);
      b.box(-2.0, 3.4, -3.2, 8.2, 2.8, 4.0, 0x475569);
      // Ten dramatic medieval stone towers stepping from the water to the summit!
      b.box(3.4, 0.55, 2.2, 2.4, 3.4, 2.4, 0xd6cfc2); // Waterfront Cannon Tower!
      b.box(0.6, 3.4, -0.4, 2.2, 4.0, 2.2, 0xd6cfc2);
      b.box(-2.4, 6.2, -3.0, 2.4, 4.2, 2.4, 0xe7e5e4); // Summit Hat Tower!
      b.box(-2.4, 10.4, -3.0, 2.6, 1.1, 2.6, 0x991b1b);
      return true;
    }

    case 'subotica': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6cfc2); // Subotica central square
      b.box(0, 0.65, 3.8, 3.8, 0.4, 2.6, 0x0284c7); // Iconic blue ceramic fountain!
      // Fairytale Hungarian Secession Art Nouveau Town Hall!
      b.box(0, 0.65, -1.2, 10.6, 4.2, 5.0, 0xfde047);
      b.box(0, 4.85, -1.2, 11.0, 1.6, 5.4, 0xc2410c); // iridescent Zsolnay porcelain roof!
      b.box(0, 5.2, -1.2, 6.8, 1.2, 5.5, 0x15803d); // emerald glaze mosaic bands
      // Soaring 76 m Art Nouveau clock tower!
      b.box(0, 6.45, -1.2, 2.6, 4.2, 2.6, 0xfef08a);
      b.box(0, 10.65, -1.2, 2.8, 1.4, 2.8, 0x0d9488);
      return true;
    }

    case 'davoljavaros': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Wooded Mount Radan ravine
      b.box(0, 0.65, 3.6, 12.2, 0.25, 2.6, 0xdc2626); // Crimson mineral "Devil's Water"!
      // Cluster of slender eroded volcanic earth pyramids topped with heavy dark stone caps!
      const hoodoos: [number, number, number][] = [
        [-4.0, -1.2, 6.4], [-1.8, -2.4, 7.8], [0.4, -0.8, 7.2], [2.6, -2.2, 6.8], [4.2, 0.4, 5.6], [-2.6, 1.2, 5.2],
      ];
      for (const [hx, hz, hh] of hoodoos) {
        b.box(hx, 0.65, hz, 1.6, hh * 0.45, 1.6, 0xd97706);
        b.box(hx, 0.65 + hh * 0.45, hz, 1.0, hh * 0.55, 1.0, 0xea580c);
        b.box(hx, 0.65 + hh, hz, 1.65, 0.75, 1.65, 0x44403c); // balancing andesite boulder cap!
      }
      return true;
    }

    // ==========================================
    // LEBANON (7)
    // ==========================================
    case 'baalbek': {
      b.box(0, 0, 0, 13.0, 1.3, 11.8, 0xd6c3a1); // 800-ton Trilithon podium!
      // Six colossal 22 m Corinthian columns of the Temple of Jupiter!
      for (let i = 0; i < 6; i++) {
        b.box(-4.5 + i * 1.8, 1.3, -2.4, 0.85, 7.4, 0.85, 0xe7c39c);
      }
      b.box(0, 8.7, -2.4, 10.6, 1.2, 1.4, 0xd6a674); // carved Roman entablature!
      // Intact colonnaded Temple of Bacchus in foreground!
      b.box(2.2, 1.3, 2.4, 5.6, 3.8, 4.2, 0xc8b28d);
      b.box(2.2, 5.1, 2.4, 5.8, 0.8, 4.4, 0xe7d3b0);
      return true;
    }

    case 'pigeonrocks': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Cobalt Mediterranean surf
      b.box(0, 0.55, 0, 11.8, 0.16, 10.6, 0x0ea5e9, { opacity: 0.72 });
      // Iconic 60 m Raouché natural Limestone Sea Arch!
      b.box(-4.0, 0.55, -0.6, 2.4, 6.2, 3.4, 0xd6c3a1);
      b.box(0.6, 0.55, -0.6, 2.2, 6.2, 3.4, 0xd6c3a1);
      b.box(-1.7, 5.2, -0.6, 6.8, 2.2, 3.2, 0xe7d3b0); // sweeping sea-arch span!
      // Companion pointed sea stack on right!
      b.box(4.2, 0.55, 0.8, 2.8, 5.4, 2.8, 0xc8b28d);
      b.box(4.2, 5.95, 0.8, 1.8, 1.8, 1.8, 0xd6c3a1);
      // Sunset boat gliding through the arch!
      b.box(-1.7, 0.65, 1.8, 1.2, 0.5, 2.8, 0xf8fafc);
      return true;
    }

    case 'jeitagrotto': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0d9488); // Glowing emerald underground river!
      b.box(0, 0.65, 0, 11.8, 0.16, 10.6, 0x2dd4bf, { opacity: 0.72 });
      // Illuminated cathedral cavern arches & golden limestone walls!
      b.box(-4.8, 0.65, 0, 3.2, 8.2, 11.0, 0x92400e);
      b.box(4.8, 0.65, 0, 3.2, 8.2, 11.0, 0x92400e);
      b.box(0, 7.6, -1.0, 12.6, 1.8, 9.0, 0xb45309);
      // World's longest 8.2 m hanging golden stalactite & twin stalagmites!
      b.box(0, 2.8, -0.6, 1.2, 4.8, 1.2, 0xfde68a, { emissive: 0xd97706 });
      b.box(-2.4, 0.65, -2.2, 1.4, 3.8, 1.4, 0xf59e0b);
      b.box(2.4, 0.65, -2.0, 1.4, 3.2, 1.4, 0xf59e0b);
      // Silent glowing underground tour boat!
      b.box(0.6, 0.7, 3.2, 1.6, 0.55, 3.4, 0xf8fafc);
      return true;
    }

    case 'byblosharbor': {
      b.box(0, 0, 3.0, 13.0, 0.55, 5.8, 0x06b6d4); // 7,000-year Phoenician port
      b.box(0, 0, -2.0, 13.0, 1.0, 6.6, 0xd6c3a1); // Ancient harbor quay
      // 12th-century golden limestone Crusader Castle keep!
      b.box(-1.6, 1.0, -2.2, 7.6, 3.6, 4.8, 0xe7c39c);
      b.box(-1.6, 4.6, -2.2, 3.4, 3.2, 3.2, 0xd6a674);
      // Seaward Phoenician watchtower & turquoise fishing boats!
      b.box(4.2, 1.0, 0.6, 2.2, 3.0, 2.2, 0xd6c3a1);
      for (const bx of [-2.4, 1.6]) {
        b.box(bx, 0.65, 3.4, 2.6, 0.55, 1.0, 0xf8fafc);
        b.box(bx, 1.2, 3.4, 1.1, 0.45, 0.8, 0x2563eb);
      }
      return true;
    }

    case 'cedarsofgod': {
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0xf8fafc); // Snow-dusted 2,000 m Bsharri plateau
      b.box(0, 0.75, -4.4, 12.6, 3.8, 2.8, 0x94a3b8); // Qadisha cliff backdrop
      b.box(0, 4.55, -4.4, 12.2, 1.2, 2.6, 0xf8fafc);
      // Iconic 3,000-year flat-tiered Lebanese Cedars (emblem of the flag)!
      for (const [cx, cz, scale] of [[0, 0.2, 1.2], [-3.8, 1.4, 0.9], [3.8, 1.0, 0.95]]) {
        b.box(cx, 0.75, cz, 1.0 * scale, 3.2 * scale, 1.0 * scale, 0x78350f);
        b.box(cx, 0.75 + 2.6 * scale, cz, 4.4 * scale, 0.9 * scale, 4.0 * scale, 0x15803d);
        b.box(cx, 0.75 + 3.9 * scale, cz, 3.4 * scale, 0.85 * scale, 3.2 * scale, 0x166534);
        b.box(cx, 0.75 + 5.1 * scale, cz, 2.2 * scale, 0.75 * scale, 2.0 * scale, 0x15803d);
      }
      return true;
    }

    case 'harissalebanon': {
      b.box(0, 0, 3.8, 13.0, 0.55, 4.2, 0x0284c7); // Curved Jounieh Bay below
      b.box(0, 0, -1.6, 12.6, 2.6, 7.2, 0x15803d); // Pine-clad Mount Lebanon ridge
      // Conical spiral white limestone shrine & gleaming Our Lady of Lebanon statue!
      for (let i = 0; i < 4; i++) {
        b.box(-0.8, 2.6 + i * 1.15, -1.6, 4.8 - i * 0.85, 1.2, 4.8 - i * 0.85, 0xf8fafc);
      }
      b.box(-0.8, 7.2, -1.6, 1.2, 2.8, 1.2, 0xf8fafc, { emissive: 0x94a3b8 }); // gleaming white statue!
      // Red Jounieh Téléphérique cable gondola rising from the bay!
      b.box(3.4, 4.2, 1.4, 1.5, 1.2, 1.2, 0xef4444);
      return true;
    }

    case 'tyreroman': {
      b.box(0, 0, 3.8, 13.0, 0.55, 4.2, 0x06b6d4); // Turquoise southern Levantine waves
      b.box(0, 0, -1.6, 13.0, 0.8, 7.2, 0xe7d3b0); // Ancient Roman road & hippodrome
      // Grand 2nd-century Tyre Roman Triumphal Arch!
      b.box(-2.4, 0.8, -1.8, 1.6, 4.8, 2.2, 0xd6c3a1);
      b.box(2.4, 0.8, -1.8, 1.6, 4.8, 2.2, 0xd6c3a1);
      b.box(0, 5.6, -1.8, 6.8, 1.8, 2.4, 0xe7c39c);
      // Seaward granite colonnade & royal Tyrian purple banner!
      for (const cx of [-4.4, -2.2, 2.2, 4.4]) {
        b.box(cx, 0.8, 1.4, 0.65, 3.6, 0.65, 0xc8b28d);
      }
      b.box(0, 4.4, -0.55, 2.0, 1.4, 0.16, 0x9333ea); // royal Tyrian purple emblem!
      return true;
    }

    // ==========================================
    // KYRGYZSTAN (7)
    // ==========================================
    case 'issykkul': {
      b.box(0, 0, 2.0, 13.0, 0.6, 8.0, 0x0284c7); // Unfreezing sapphire Issyk-Kul!
      b.box(0, 0.6, 2.2, 11.6, 0.16, 6.4, 0x38bdf8, { opacity: 0.72 });
      // Towering 4,800 m Tian Shan snowy ring behind!
      for (const [px, ph] of [[-4.2, 6.8], [0, 8.4], [4.2, 7.0]]) {
        for (let i = 0; i < 5; i++) {
          b.box(px, 0.6 + i * (ph / 5), -3.2, 4.8 - i * 0.8, ph / 5 + 0.1, 3.8 - i * 0.6, i >= 2 ? 0xf8fafc : 0x475569);
        }
      }
      // Golden beach & wooden resort pier with sailboat!
      b.box(0, 0.6, -0.2, 12.6, 0.4, 1.6, 0xfef3c7);
      b.box(-2.2, 0.8, 2.4, 1.2, 0.35, 3.6, 0x92400e);
      b.box(2.4, 0.65, 3.0, 2.4, 0.55, 1.0, 0xf8fafc);
      b.box(2.4, 1.2, 3.0, 0.2, 2.6, 1.4, 0xf8fafc);
      return true;
    }

    case 'buranatower': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d); // Lush Chüy Silk Road meadow
      // 11th-century geometric baked-brick Burana Tower!
      b.box(0, 0.65, -0.8, 3.4, 1.6, 3.4, 0xb45309);
      b.box(0, 2.25, -0.8, 2.6, 3.6, 2.6, 0xd97706);
      b.box(0, 5.85, -0.8, 2.2, 3.8, 2.2, 0xc2410c); // patterned brick shaft!
      // Ring of carved 6th-century Turkic Balbal stone warrior markers!
      for (const [bx, bz] of [[-3.8, 2.4], [-1.8, 3.4], [2.0, 3.2], [4.0, 2.2]]) {
        b.box(bx, 0.65, bz, 0.85, 2.1, 0.65, 0x78716c);
      }
      return true;
    }

    case 'songkolyurts': {
      b.box(0, 0, -2.6, 13.0, 0.6, 6.6, 0x0284c7); // 3,016 m sky-mirror Song-Köl Lake
      b.box(0, 0, 2.4, 13.0, 0.8, 6.2, 0x22c55e); // Emerald summer jailoo pasture
      // Traditional white Kyrgyz Boz Üy felt yurts with red tunduk rings!
      for (const [yx, yz] of [[-3.4, 2.0], [0.4, 2.8], [3.8, 1.8]]) {
        b.box(yx, 0.8, yz, 2.6, 1.5, 2.6, 0xf8fafc);
        b.box(yx, 2.3, yz, 1.8, 0.85, 1.8, 0xe2e8f0);
        b.box(yx, 3.15, yz, 0.75, 0.22, 0.75, 0xef4444); // Kyrgyz tunduk roof crown!
      }
      // Grazing mountain horses!
      b.box(-1.6, 0.8, 0.4, 1.4, 1.1, 0.65, 0x78350f);
      return true;
    }

    case 'alaarcha': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Fragrant juniper gorge
      b.box(0, 0.65, 2.0, 3.2, 0.25, 8.6, 0x38bdf8); // Rushing icy Ala-Archa river
      // Jagged 4,895 m glaciated granite needles flanking the canyon!
      for (const [px, ph] of [[-4.0, 8.2], [0.2, 9.2], [4.2, 7.6]]) {
        for (let i = 0; i < 6; i++) {
          b.box(px, 0.65 + i * (ph / 6), -3.2, 4.4 - i * 0.65, ph / 6 + 0.1, 4.2 - i * 0.58, i >= 3 ? 0xf8fafc : 0x475569);
        }
      }
      // Dark green mountain junipers!
      for (const [jx, jz] of [[-4.4, 2.2], [-3.2, 3.8], [3.6, 2.6], [4.6, 1.2]]) {
        b.box(jx, 0.65, jz, 1.2, 2.4, 1.2, 0x14532d);
      }
      return true;
    }

    case 'skazkacanyon': {
      b.box(0, 0, 4.0, 13.0, 0.55, 3.8, 0x0284c7); // Sapphire South Issyk-Kul shore
      b.box(0, 0, -1.6, 13.0, 0.75, 7.6, 0xf59e0b); // Golden desert valley floor
      // Technicolor wind-sculpted "Chinese Wall" crimson-saffron dragon spine!
      for (let i = 0; i < 5; i++) {
        const x = -4.2 + i * 2.1;
        const h = 4.2 + (i % 2 === 0 ? 2.6 : 1.0);
        b.box(x, 0.75, -1.8, 2.0, h * 0.55, 2.8, 0xdc2626);
        b.box(x, 0.75 + h * 0.55, -1.8, 1.3, h * 0.45, 2.0, 0xf97316);
      }
      b.box(-2.4, 0.75, 1.2, 2.4, 3.6, 2.2, 0xea580c);
      return true;
    }

    case 'tashrabat': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d); // Remote 3,200 m Naryn valley
      b.box(0, 0.65, -4.4, 12.6, 4.2, 2.8, 0x15803d); // Grassy mountain backdrop
      // 15th-century vaulted dry-stone Silk Road Caravanserai!
      b.box(0, 0.65, -0.8, 9.6, 3.4, 6.2, 0x78716c);
      b.box(0, 0.65, 2.4, 3.6, 4.4, 1.2, 0xa8a29e); // arched caravan gateway!
      b.box(0, 0.65, 3.05, 1.8, 2.8, 0.25, 0x1e293b);
      b.box(0, 4.05, -0.8, 3.8, 2.0, 3.8, 0x94a3b8); // central stone hall dome!
      return true;
    }

    case 'karakolmosque': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Leafy Karakol courtyard
      // 1910 Zero-Nail Wooden Chinese-Pagoda Dungan Mosque!
      b.box(-1.0, 0.65, 0, 7.6, 3.2, 6.0, 0x1d4ed8); // vivid cobalt blue timber walls!
      b.box(-1.0, 3.85, 0, 8.8, 0.9, 7.0, 0x15803d); // sweeping upturned lower eave!
      b.box(-1.0, 4.75, 0, 6.0, 1.8, 4.6, 0xdc2626); // crimson upper pagoda tier!
      b.box(-1.0, 6.55, 0, 7.0, 0.95, 5.4, 0xfacc15); // golden upturned roof!
      // Octagonal wooden pagoda minaret beside it!
      b.box(4.4, 0.65, 1.4, 1.8, 6.2, 1.8, 0x2563eb);
      b.box(4.4, 6.85, 1.4, 2.2, 1.1, 2.2, 0xef4444);
      return true;
    }

    // ==========================================
    // GHANA (7)
    // ==========================================
    case 'capecoastcastle': {
      b.box(0, 0, 3.6, 13.0, 0.55, 4.6, 0x0284c7); // Crashing Atlantic surf
      b.box(0, 0, -1.6, 13.0, 1.0, 7.2, 0xfef3c7); // Golden rocky promontory
      // Stark whitewashed 1653 Cape Coast Castle ramparts & courtyard!
      b.box(0, 1.0, -2.0, 10.6, 3.6, 5.4, 0xf8fafc);
      b.box(-4.2, 4.6, -2.0, 2.4, 2.2, 2.4, 0xf1f5f9);
      b.box(4.2, 4.6, -2.0, 2.4, 2.2, 2.4, 0xf1f5f9);
      // Row of historic iron coastal cannons & colorful Fante canoe below!
      for (const cx of [-2.4, 0, 2.4]) {
        b.box(cx, 4.6, 0.6, 0.45, 0.45, 1.2, 0x1e293b);
      }
      b.box(2.2, 0.65, 3.8, 3.2, 0.55, 1.0, 0xfacc15);
      return true;
    }

    case 'kakumcanopy': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d); // Virgin Upper Guinean rainforest
      // Giant buttressed silk-cotton rainforest trees with wooden viewing platforms!
      for (const [tx, tz, th] of [[-4.4, -1.6, 6.8], [4.4, -1.4, 6.8], [-3.8, 2.8, 5.8], [3.8, 2.6, 5.8]]) {
        b.box(tx, 0.65, tz, 1.0, th, 1.0, 0x78350f);
        b.box(tx, 0.65 + th, tz, 3.4, 1.8, 3.4, 0x15803d);
      }
      // 40 m-high wooden observation platforms & swaying rope-and-timber Canopy Bridge!
      b.box(-4.4, 5.2, -1.6, 2.2, 0.45, 2.2, 0x92400e);
      b.box(4.4, 5.2, -1.4, 2.2, 0.45, 2.2, 0x92400e);
      b.box(0, 5.1, -1.5, 8.8, 0.32, 1.0, 0xd6a674); // suspended plank walkway!
      b.box(0, 5.8, -2.0, 8.8, 0.2, 0.14, 0xf8fafc); // safety rope netting!
      b.box(0, 5.8, -1.0, 8.8, 0.2, 0.14, 0xf8fafc);
      return true;
    }

    case 'larabanga': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706); // Northern Ghana golden savanna earth
      // Iconic 1421 whitewashed Sudano-Sahelian Larabanga Mud Mosque!
      b.box(0, 0.65, 0, 7.6, 3.2, 6.8, 0xf8fafc);
      // Rounded sculptural buttresses & twin pyramidal adobe towers!
      b.box(-2.2, 3.85, -1.2, 2.6, 3.8, 2.6, 0xf8fafc);
      b.box(-2.2, 7.65, -1.2, 1.5, 1.6, 1.5, 0xf1f5f9);
      b.box(2.2, 3.85, 1.0, 2.4, 3.2, 2.4, 0xf8fafc);
      b.box(2.2, 7.05, 1.0, 1.3, 1.4, 1.3, 0xf1f5f9);
      // Protruding horizontal timber toron maintenance beams!
      for (const ty of [2.2, 4.6, 6.2]) {
        b.box(-2.2, ty, 0.35, 3.4, 0.22, 0.22, 0x78350f);
        b.box(2.2, ty - 0.4, 2.4, 3.0, 0.22, 0.22, 0x78350f);
      }
      return true;
    }

    case 'moleelephants': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xca8a04); // Northern savanna woodland
      b.box(1.8, 0.65, 2.0, 6.8, 0.22, 4.8, 0x0ea5e9); // Escarpment safari waterhole
      // Thick-trunked ancient West African Baobab tree!
      b.box(-3.8, 0.65, -2.4, 1.8, 4.2, 1.8, 0x92400e);
      b.box(-3.8, 4.85, -2.4, 5.0, 1.4, 4.4, 0x15803d);
      // Gentle West African Elephant pair wading at the waterhole!
      for (const [ex, ez, sc] of [[0.6, 0.6, 1.0], [3.6, 2.4, 0.72]]) {
        b.box(ex, 0.65, ez, 2.3 * sc, 2.0 * sc, 1.4 * sc, 0x64748b);
        b.box(ex + 1.25 * sc, 1.1 * sc, ez, 0.45 * sc, 1.4 * sc, 0.45 * sc, 0x475569);
      }
      return true;
    }

    case 'elminacastle': {
      b.box(0, 0, 3.0, 13.0, 0.55, 5.8, 0x0284c7); // Bustling Benya Lagoon harbor
      b.box(0, 0, -2.0, 13.0, 0.9, 6.6, 0x78716c); // Rocky Atlantic headland
      // 1482 UNESCO whitewashed St. George's Castle!
      b.box(-1.2, 0.9, -2.2, 9.2, 3.6, 4.8, 0xf8fafc);
      b.box(-1.2, 4.5, -2.2, 3.0, 2.6, 3.0, 0xf1f5f9);
      b.box(-1.2, 7.1, -2.2, 3.3, 0.9, 3.3, 0xc2410c);
      // Colorful painted Fante canoe fleet flying bright flags!
      const boatColors = [0xef4444, 0xfacc15, 0x22c55e, 0x3b82f6];
      for (let i = 0; i < 4; i++) {
        b.box(-4.2 + i * 2.8, 0.65, 3.4, 2.2, 0.55, 0.9, boatColors[i]);
        b.box(-4.2 + i * 2.8, 1.2, 3.4, 0.2, 1.4, 0.2, 0xf8fafc);
      }
      return true;
    }

    case 'accrablackstar': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6cfc2); // Independence Square plaza
      // Monumental cream-white 1961 Independence Arch!
      b.box(-3.2, 0.65, 0, 2.4, 5.6, 2.8, 0xf8fafc);
      b.box(3.2, 0.65, 0, 2.4, 5.6, 2.8, 0xf8fafc);
      b.box(0, 6.25, 0, 9.2, 2.2, 3.0, 0xf8fafc);
      // Iconic proud Black Star of Africa crowning the arch!
      b.box(0, 8.45, 0, 2.0, 2.0, 0.7, 0x0f172a);
      // Ghana red-gold-green ceremonial flag banners flanking the plaza!
      b.box(-5.2, 0.65, 3.6, 0.28, 4.0, 0.28, 0x94a3b8);
      b.box(-4.5, 3.8, 3.6, 1.2, 0.85, 0.16, 0xef4444);
      b.box(5.2, 0.65, 3.6, 0.28, 4.0, 0.28, 0x94a3b8);
      b.box(4.5, 3.8, 3.6, 1.2, 0.85, 0.16, 0x16a34a);
      return true;
    }

    case 'wlifalls': {
      // Sheer fern-draped 80 m Volta cliffside!
      b.box(0, 0, -2.8, 13.0, 8.2, 5.2, 0x15803d);
      b.box(0, 0, 0.2, 12.2, 7.8, 1.4, 0x57534e);
      // Tallest waterfall in West Africa plunging cleanly into emerald pool!
      b.box(0, 0.65, 1.05, 2.2, 7.6, 0.55, 0xe0f2fe);
      b.box(0, 0, 3.6, 13.0, 0.65, 4.4, 0x16a34a);
      b.box(0, 0.65, 2.6, 5.6, 0.28, 3.0, 0x06b6d4); // clear swimming plunge basin!
      // Rustic wooden forest footbridge in foreground!
      b.box(0, 1.1, 4.6, 5.6, 0.32, 1.1, 0x92400e);
      return true;
    }

    // ==========================================
    // SENEGAL (7)
    // ==========================================
    case 'africanrenaissance': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Volcanic Mamelles Hill
      // Sweeping 198-step ceremonial stone base & volcanic plinth!
      b.box(0, 0.65, 3.2, 5.2, 1.6, 4.8, 0xd6cfc2);
      b.box(0, 0.65, -0.8, 6.8, 2.6, 5.4, 0x44403c);
      // Colossal 52 m burnished bronze African Renaissance Family Monument!
      b.box(0, 3.25, -0.8, 3.4, 4.6, 2.6, 0xb45309); // sculpted bronze figures!
      b.box(0, 7.85, -0.8, 2.0, 2.2, 1.8, 0xd97706); // raised bronze child & arm!
      b.box(1.8, 8.4, -0.2, 2.2, 0.55, 0.55, 0xf59e0b); // arm pointing west to the Atlantic!
      return true;
    }

    case 'lakeretba': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xf472b6); // Unbelievable strawberry-pink Lac Rose!
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0xec4899, { opacity: 0.72 });
      // Golden Atlantic sand dune strip behind!
      b.box(0, 0.6, -4.4, 13.0, 2.0, 2.8, 0xf59e0b);
      // Glistening snow-white harvested conical salt pyramids on shore!
      for (const sx of [-3.6, -0.8, 2.2]) {
        b.box(sx, 0.6, -2.4, 2.2, 1.2, 2.2, 0xf8fafc);
        b.box(sx, 1.8, -2.4, 1.3, 0.9, 1.3, 0xf1f5f9);
      }
      // Flat-bottomed wooden salt-harvester pirogues floating on pink water!
      b.box(-1.6, 0.65, 2.6, 3.8, 0.55, 1.1, 0x78350f);
      b.box(2.8, 0.65, 1.6, 3.4, 0.55, 1.0, 0x92400e);
      return true;
    }

    case 'goreeisland': {
      b.box(0, 0, 3.6, 13.0, 0.55, 4.6, 0x0284c7); // Sparkling Dakar Bay
      b.box(0, 0, -1.6, 13.0, 0.85, 7.2, 0xfef3c7); // Car-free sandy island lanes
      // Iconic rose-terracotta Maison des Esclaves with twin curved stairs!
      b.box(0, 0.85, -1.8, 8.6, 3.8, 4.8, 0xea580c);
      b.box(0, 4.65, -1.8, 9.0, 0.75, 5.2, 0x9a3412);
      b.box(-2.4, 0.85, 1.0, 1.8, 2.4, 1.4, 0xf97316); // curved double stair wings!
      b.box(2.4, 0.85, 1.0, 1.8, 2.4, 1.4, 0xf97316);
      // Blooming magenta bougainvillea vines & ochre cottages!
      b.box(-4.6, 1.6, 1.2, 1.6, 2.0, 1.2, 0xec4899);
      b.box(4.6, 1.6, 1.2, 1.6, 2.0, 1.2, 0xec4899);
      return true;
    }

    case 'saintlouissenegal': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Broad Senegal River mouth
      b.box(0, 0.55, -3.4, 12.6, 0.9, 4.6, 0xfef3c7); // Colonial Saint-Louis Island
      // Pastel ochre & mustard colonial wrought-iron balcony mansions!
      for (const [hx, hc] of [[-3.6, 0xfef08a], [0, 0xfdba74], [3.6, 0xfecaca]]) {
        b.box(hx, 1.45, -3.6, 2.8, 2.8, 2.8, hc);
        b.box(hx, 4.25, -3.6, 3.1, 0.75, 3.1, 0xc2410c);
      }
      // Iconic 1897 arched metallic Faidherbe Bridge spanning foreground!
      b.box(0, 1.8, 2.0, 12.8, 0.45, 1.6, 0x94a3b8);
      for (const ax of [-4.0, 0, 4.0]) {
        b.box(ax, 2.25, 2.0, 3.2, 1.6, 1.6, 0x64748b); // graceful iron truss arches!
      }
      return true;
    }

    case 'lompouldunes': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xf97316); // Vibrant tangerine-orange sand!
      // Sweeping 50 m glowing orange Saharan dunes!
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.65 + i * 1.15, -2.4 - i * 0.2, 12.4 - i * 1.2, 1.2, 5.8 - i * 0.85, i % 2 === 0 ? 0xea580c : 0xf97316);
      }
      // Cozy white Mauritanian Khaïma tents & sunset camel!
      for (const tx of [-3.2, 1.0]) {
        b.box(tx, 0.65, 2.8, 2.6, 1.4, 2.4, 0xf8fafc);
        b.box(tx, 2.05, 2.8, 1.6, 0.7, 1.6, 0xe2e8f0);
      }
      b.box(4.0, 0.65, 3.2, 1.4, 1.3, 0.7, 0x78350f);
      return true;
    }

    case 'sinesaloum': {
      b.box(0, 0, 2.4, 13.0, 0.55, 7.0, 0x0d9488); // Tranquil emerald mangrove delta
      // Entire Fadiouth island paved in glistening white clam shells!
      b.box(0, 0, -2.4, 13.0, 0.9, 5.8, 0xf8fafc);
      // Giant sculptural sacred Baobab tree!
      b.box(-2.8, 0.9, -2.2, 2.0, 4.4, 2.0, 0x78350f);
      b.box(-2.8, 5.3, -2.2, 5.4, 1.6, 4.6, 0x15803d);
      // Wooden footbridge crossing to Shell Island & slender pirogue!
      b.box(2.2, 1.0, 1.6, 1.6, 0.35, 6.2, 0x92400e);
      b.box(-2.6, 0.65, 3.4, 3.4, 0.45, 0.9, 0xef4444);
      return true;
    }

    case 'djoudjbirds': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Freshwater Saharan oasis channels
      // Sunlit wetland nesting island carpeted in white pelicans & pink flamingos!
      b.box(-1.6, 0.55, -1.4, 7.6, 0.65, 5.8, 0x65a30d);
      for (const [px, pz] of [[-3.8, -2.2], [-2.0, -0.8], [-0.2, -2.0], [-2.6, 0.4]]) {
        b.box(px, 1.2, pz, 0.95, 1.3, 0.85, 0xf8fafc); // white pelicans!
        b.box(px + 0.6, 1.9, pz, 0.65, 0.3, 0.35, 0xfacc15); // golden pouch beak!
      }
      // Graceful pink flamingos wading in clear shallows!
      for (const [fx, fz] of [[3.2, 1.4], [4.4, 2.6], [2.2, 3.2]]) {
        b.box(fx, 0.55, fz, 0.2, 1.4, 0.2, 0xf472b6);
        b.box(fx, 1.95, fz, 0.9, 0.75, 0.65, 0xec4899);
      }
      return true;
    }

    // ==========================================
    // ZAMBIA (7)
    // ==========================================
    case 'devilspool': {
      // Basalt brink & Livingstone Island right atop the 108 m waterfall edge!
      b.box(0, 0, -2.2, 13.0, 5.8, 6.8, 0x334155);
      b.box(-3.6, 5.8, -2.4, 4.4, 1.2, 4.2, 0x15803d); // Livingstone Island trees!
      // Natural turquoise infinity rock basin of Devil's Pool right on the lip!
      b.box(1.8, 5.5, 0.2, 4.6, 0.55, 2.4, 0x22d3ee);
      b.box(1.8, 5.75, 1.35, 4.8, 0.35, 0.45, 0x475569); // natural basalt safety lip!
      // Roaring 108 m curtain plunging into misty gorge below!
      b.box(0, 0.6, 1.6, 12.2, 5.2, 0.75, 0xe0f2fe);
      b.box(0, 0, 3.8, 13.0, 0.65, 4.0, 0x0ea5e9);
      // Iconic Knife-Edge pedestrian bridge arching across spray!
      b.box(3.8, 5.4, 3.0, 4.4, 0.35, 1.1, 0xd6cfc2);
      return true;
    }

    case 'southluangwa': {
      b.box(0, 0, 2.6, 13.0, 0.6, 6.6, 0x0284c7); // Oxbow Luangwa hippo channel
      b.box(0, 0, -2.4, 13.0, 0.85, 6.0, 0xd97706); // Golden sandy river bank
      // Broad-branched Ebony tree with spotted South Luangwa Leopard perched high!
      b.box(-2.0, 0.85, -2.4, 1.0, 4.0, 1.0, 0x451a03);
      b.box(-2.0, 4.85, -2.4, 6.2, 1.3, 4.6, 0x15803d);
      b.box(-0.6, 6.15, -2.0, 2.0, 0.85, 0.85, 0xfacc15); // spotted golden leopard!
      // Endemic Thornicroft's Giraffe & surfacing river hippos!
      b.box(3.6, 0.85, -1.8, 1.2, 1.6, 0.8, 0xf59e0b);
      b.box(3.8, 2.45, -1.8, 0.5, 2.4, 0.5, 0xfbbf24);
      b.box(1.4, 0.6, 3.2, 1.5, 0.75, 1.0, 0x475569);
      return true;
    }

    case 'karibadam': {
      // High Lake Kariba reservoir behind the monumental curved concrete arch wall!
      b.box(0, 0, -3.4, 13.0, 6.2, 4.8, 0x0284c7);
      // Sheer Kariba Gorge walls flanking left & right
      b.box(-5.2, 0, 0, 2.6, 7.2, 11.4, 0x57534e);
      b.box(5.2, 0, 0, 2.6, 7.2, 11.4, 0x57534e);
      // 128 m double-curved concrete Kariba Dam arch wall!
      b.box(0, 0.6, -0.6, 8.6, 6.2, 1.4, 0xcbd5e1);
      b.box(0, 6.8, -0.6, 12.6, 0.55, 1.8, 0x94a3b8); // border roadway crest!
      // Roaring whitewater spillway plumes arcing into the canyon!
      for (const sx of [-1.8, 0, 1.8]) {
        b.box(sx, 0.8, 0.8, 1.1, 4.8, 1.4, 0xe0f2fe);
      }
      b.box(0, 0, 3.6, 10.6, 0.7, 4.4, 0x0ea5e9);
      return true;
    }

    case 'kalambofalls': {
      // Sheer 235 m vertical terracotta sandstone chasm!
      b.box(0, 0, -2.6, 13.0, 8.6, 5.4, 0xb45309);
      b.box(0, 8.6, -2.6, 13.0, 0.65, 5.4, 0x15803d); // wooded Tanganyika plateau rim
      b.box(-4.8, 0, 2.0, 3.4, 7.4, 6.8, 0x9a3412); // canyon walls!
      b.box(4.8, 0, 2.0, 3.4, 7.4, 6.8, 0x9a3412);
      // Unbroken 235 m silver waterfall ribbon plummeting into shadowed pool!
      b.box(0, 0.65, 0.35, 1.8, 8.2, 0.55, 0xe0f2fe);
      b.box(0, 0, 3.2, 6.8, 0.7, 5.0, 0x0369a1);
      return true;
    }

    case 'lowerzambezi': {
      b.box(0, 0, 1.8, 13.0, 0.6, 8.2, 0xf97316); // Golden sunset Zambezi channel
      b.box(0, 0.6, 1.8, 11.6, 0.16, 6.6, 0x38bdf8, { opacity: 0.68 });
      // Purple-blue Zambezi Escarpment mountains rising behind!
      b.box(0, 0.6, -4.0, 13.0, 4.4, 3.4, 0x475569);
      b.box(0, 0.6, -1.4, 12.6, 0.6, 2.2, 0x15803d);
      // Swimming Elephant crossing between reed islands & silent safari canoe!
      b.box(-2.2, 0.6, 0.6, 2.2, 1.8, 1.4, 0x64748b);
      b.box(-0.9, 1.4, 0.6, 0.45, 1.2, 0.45, 0x475569); // raised swimming trunk!
      b.box(2.6, 0.65, 3.0, 3.8, 0.5, 1.0, 0xef4444); // safari canoe!
      return true;
    }

    case 'kasankabats': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d); // Evergreen mushitu swamp forest
      // Towering mahogany trees & 20 m wooden Treehouse Viewing Hide!
      for (const [tx, tz, th] of [[-3.8, -1.8, 5.4], [3.8, -1.6, 5.4], [0, -3.2, 5.8]]) {
        b.box(tx, 0.65, tz, 0.9, th, 0.9, 0x78350f);
        b.box(tx, 0.65 + th, tz, 3.4, 1.8, 3.2, 0x15803d);
      }
      b.box(-3.6, 4.4, 2.0, 2.2, 1.4, 2.0, 0x92400e); // wooden treetop hide!
      b.box(-3.6, 0.65, 2.0, 0.5, 3.75, 0.5, 0x78350f);
      // Swirling sky ribbon of millions of golden-brown fruit bats against sunset!
      for (let i = 0; i < 8; i++) {
        const bx = -4.2 + i * 1.25;
        const by = 7.6 + Math.sin(i * 0.9) * 1.2;
        b.box(bx, by, 0.2 - (i % 2) * 1.0, 1.1, 0.25, 0.45, 0x451a03);
        b.box(bx, by + 0.12, 0.2 - (i % 2) * 1.0, 0.35, 0.35, 0.35, 0xf59e0b); // golden collar!
      }
      return true;
    }

    case 'kafueplains': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xca8a04); // Misty golden Busanga floodplains
      b.box(0, 0.6, 2.4, 12.2, 0.2, 3.8, 0x0ea5e9); // Sparkling papyrus water channels
      // Lush palm-tufted emerald fig-tree island!
      b.box(-3.0, 0.6, -1.6, 4.6, 0.8, 4.2, 0x15803d);
      b.box(-3.2, 1.4, -1.6, 0.5, 3.2, 0.5, 0x78350f);
      b.box(-3.2, 4.6, -1.6, 2.4, 1.0, 2.4, 0x16a34a);
      // Dawn Safari Hot-Air Balloon drifting peacefully over the plains!
      b.box(2.2, 6.2, -0.6, 3.2, 3.4, 3.2, 0xf97316);
      b.box(2.2, 7.2, -0.6, 3.3, 0.85, 3.3, 0xfacc15);
      b.box(2.2, 4.4, -0.6, 1.0, 0.85, 1.0, 0x78350f); // wicker gondola basket!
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
