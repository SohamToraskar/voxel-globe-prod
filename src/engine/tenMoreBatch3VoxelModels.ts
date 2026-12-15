import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Netherlands, Saudi Arabia, Poland, Jordan,
// Cambodia, Iceland, Chile, Colombia, Sweden, and Austria (48 models)
export function buildTenMoreBatch3VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇳🇱 NETHERLANDS
    // ==========================================
    case 'amsterdam': {
      b.box(0, 0, 2.2, 12.2, 0.55, 6.2, 0x0e7490); // canal water
      b.box(0, 0, -2.4, 12.2, 0.85, 5.2, 0x475569); // brick canal quay
      // Skinny stepped-gable Dutch Golden Age townhouses
      const houses = [
        { x: -3.9, col: 0x991b1b, h: 4.8 },
        { x: -1.3, col: 0x1e293b, h: 5.4 },
        { x: 1.3, col: 0xb45309, h: 4.6 },
        { x: 3.9, col: 0x166534, h: 5.2 },
      ];
      for (const h of houses) {
        b.box(h.x, 0.85, -2.6, 2.3, h.h, 3.2, h.col);
        b.box(h.x, 0.85 + h.h, -2.6, 1.5, 0.85, 3.0, h.col); // stepped gable!
        b.box(h.x, 0.85 + h.h + 0.85, -2.6, 0.8, 0.6, 2.8, 0xf8fafc); // white trim crown
        b.box(h.x, 2.4, -0.95, 1.3, 1.8, 0.15, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Arched stone canal bridge & tour boat
      b.box(0, 1.1, 2.2, 3.0, 0.55, 4.6, 0x94a3b8);
      b.box(-3.6, 0.55, 2.6, 3.2, 0.55, 1.3, 0xf8fafc);
      return true;
    }

    case 'kinderdijk': {
      b.box(0, 0, 2.4, 12.4, 0.5, 5.6, 0x0284c7); // polder canal
      b.box(0, 0, -2.2, 12.4, 0.85, 5.6, 0x22c55e); // green polder bank
      // Two classic brick & thatched Dutch drainage windmills!
      for (const m of [{ x: -2.6, s: 1.05 }, { x: 3.0, s: 0.85 }]) {
        b.box(m.x, 0.85, -1.8, 2.8 * m.s, 2.6 * m.s, 2.8 * m.s, 0x991b1b);
        b.box(m.x, 0.85 + 2.6 * m.s, -1.8, 2.2 * m.s, 2.4 * m.s, 2.2 * m.s, 0x78350f); // thatch body
        b.box(m.x, 0.85 + 5.0 * m.s, -1.8, 2.4 * m.s, 1.1 * m.s, 2.4 * m.s, 0x1e293b); // cap
        const cy = 0.85 + 4.8 * m.s;
        b.box(m.x, cy, -1.8 + 1.45 * m.s, 5.4 * m.s, 0.55 * m.s, 0.2, 0xf8fafc);
        b.box(m.x, cy, -1.8 + 1.45 * m.s, 0.55 * m.s, 5.4 * m.s, 0.2, 0xf8fafc);
      }
      return true;
    }

    case 'keukenhof': {
      b.box(0, 0, 0, 12.2, 0.7, 11.4, 0x15803d);
      // Vibrant geometric ribbons of rainbow Dutch tulips!
      const tulipCols = [0xef4444, 0xfacc15, 0xec4899, 0xa855f7, 0xf97316];
      tulipCols.forEach((col, i) => {
        b.box(-4.0 + i * 2.0, 0.7, 2.2, 1.4, 0.65, 5.8, col);
      });
      // Iconic red-and-white Keukenhof Dutch windmill overlooking flower rows
      b.box(-1.6, 0.7, -3.0, 2.8, 4.6, 2.8, 0xdc2626);
      b.box(-1.6, 5.3, -3.0, 2.4, 1.4, 2.4, 0x1e293b);
      b.box(-1.6, 4.8, -1.45, 5.4, 0.55, 0.2, 0xf8fafc);
      b.box(-1.6, 4.8, -1.45, 0.55, 5.4, 0.2, 0xf8fafc);
      return true;
    }

    case 'rotterdamcubes': {
      b.box(0, 0, 0, 12.2, 0.7, 10.2, 0x475569);
      // Real-life voxel architecture: bright canary-yellow tilted Cube Houses on pillars!
      for (const cx of [-3.4, 0, 3.4]) {
        b.box(cx, 0.7, 0, 1.3, 3.4, 1.3, 0xcbd5e1); // hexagonal concrete tree trunk
        // Stepped diamond/tilted yellow cube volume!
        b.box(cx, 3.6, 0, 2.0, 1.0, 2.0, 0xfacc15);
        b.box(cx, 4.6, 0, 3.2, 1.8, 3.2, 0xfde047);
        b.box(cx, 6.4, 0, 2.0, 1.1, 2.0, 0xfacc15);
        b.box(cx, 7.5, 0, 1.0, 0.8, 1.0, 0xe2e8f0); // pointed cap
        b.box(cx, 5.0, 1.65, 1.8, 0.9, 0.15, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      }
      return true;
    }

    case 'giethoorn': {
      b.box(0, 0, 0, 12.2, 0.55, 11.2, 0x0d9488); // tranquil car-free canal
      b.box(-3.6, 0.55, -2.0, 4.8, 0.8, 6.2, 0x22c55e); // grassy island
      // Fairy-tale thatched Dutch cottage
      b.box(-3.4, 1.35, -2.0, 3.6, 1.8, 4.4, 0xb91c1c);
      b.box(-3.4, 3.15, -2.0, 4.2, 1.4, 5.0, 0xa16207); // cozy thick thatch roof
      b.box(-3.4, 4.55, -2.0, 2.6, 0.9, 3.8, 0x854d0e);
      // High-arched wooden footbridge & whisper boat
      b.box(1.4, 1.6, 0.4, 5.6, 0.5, 1.4, 0x92400e);
      b.box(4.2, 0.55, 0.4, 1.4, 1.5, 3.6, 0x16a34a);
      b.box(1.2, 0.55, 3.4, 1.2, 0.45, 2.8, 0xfef3c7);
      return true;
    }

    // ==========================================
    // 🇸🇦 SAUDI ARABIA
    // ==========================================
    case 'alula': {
      b.box(0, 0, 0, 12.2, 0.75, 11.4, 0xd99b52); // AlUla golden canyon sand
      // Solitary Qasr al-Farid Nabataean boulder tomb on left
      b.box(-3.2, 0.75, -1.8, 4.2, 5.2, 3.8, 0xc87d44);
      b.box(-3.2, 0.75, 0.15, 2.6, 3.8, 0.35, 0xe8a86b); // carved tomb facade!
      b.box(-3.2, 0.75, 0.3, 0.9, 1.6, 0.25, 0x291810);
      // Iconic natural 52 m Elephant Rock sandstone arch on right!
      const rock = 0xb86d35;
      b.box(2.2, 0.75, 1.2, 2.6, 5.4, 2.6, rock); // elephant body
      b.box(2.8, 4.6, 1.2, 3.4, 1.8, 2.0, 0xc87d44); // head arch
      b.box(4.4, 0.75, 1.2, 1.1, 4.8, 1.2, rock); // elephant trunk touching desert floor!
      return true;
    }

    case 'kingdomcentre': {
      b.box(0, 0, 0, 9.6, 0.7, 9.6, 0x334155);
      const glass = 0xbae6fd;
      const steel = 0xe2e8f0;
      // Sleek parabolic skyscraper with iconic inverted luminous arch & Skybridge!
      b.box(0, 0.7, 0, 5.2, 8.2, 2.8, glass);
      b.box(-1.9, 8.9, 0, 1.4, 5.4, 2.6, steel); // left parabolic horn
      b.box(1.9, 8.9, 0, 1.4, 5.4, 2.6, steel); // right parabolic horn
      // Glowing violet-cyan parabolic arch inner liner + suspended Skybridge!
      b.box(0, 8.9, 0, 2.6, 0.85, 2.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 1.0 });
      b.box(0, 13.8, 0, 4.6, 0.9, 1.8, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.9 });
      return true;
    }

    case 'diriyah': {
      b.box(0, 0, 0, 12.2, 0.75, 11.2, 0xc89d54);
      const mud = 0xdcb47a;
      const dark = 0xbd935c;
      // Geometric Najdi Salwa mudbrick palace ramparts & stepped crenellations
      b.box(-1.6, 0.75, -1.4, 7.6, 4.2, 5.4, mud);
      b.box(-4.6, 0.75, -3.2, 2.4, 6.2, 2.4, dark); // corner watchtower
      b.box(1.4, 0.75, -3.2, 2.4, 5.6, 2.4, dark);
      // Signature triangular dark Najdi ventilation slits across facade
      for (const tx of [-3.6, -1.6, 0.4]) {
        b.box(tx, 3.2, 1.35, 0.65, 0.65, 0.15, 0x3f2e21);
      }
      // Wadi Hanifah palm grove
      for (const pz of [2.2, -0.4]) {
        b.box(4.2, 0.75, pz, 0.45, 3.4, 0.45, 0x78350f);
        b.box(4.2, 4.15, pz, 2.4, 0.45, 2.4, 0x16a34a);
      }
      return true;
    }

    case 'jeddahmosque': {
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      // White tidal stilts lifting the courtyard cleanly over Red Sea surf
      b.corners(3.4, 0.55, 0.7, 1.2, 0.7, 0xe2e8f0);
      b.box(0, 1.55, 0, 8.4, 0.65, 7.8, 0xffffff);
      b.box(0, 2.2, 0, 6.2, 2.8, 5.8, 0xf8fafc);
      // Glowing turquoise dome & slender seafront minaret
      b.box(0, 5.0, 0, 3.6, 2.0, 3.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.4 });
      b.box(0, 7.0, 0, 1.8, 0.9, 1.8, 0x2dd4bf);
      b.box(-3.6, 2.2, 2.6, 1.1, 7.6, 1.1, 0xffffff);
      b.box(-3.6, 9.8, 2.6, 0.8, 1.4, 0.8, 0x14b8a6);
      return true;
    }

    case 'edgeofworld': {
      b.box(0, 0, 0, 12.2, 0.65, 11.6, 0xd4a359); // ancient seabed floor
      // Dramatic 300 m golden Tuwaiq Escarpment cliff prow jutting out over the desert!
      b.box(-2.4, 0.65, -2.0, 7.4, 6.4, 6.6, 0xb87a3d);
      b.box(-1.6, 4.8, 1.4, 5.0, 2.2, 4.2, 0xd49553); // sharp jutting cliff prow!
      b.box(-2.0, 7.0, -0.8, 6.4, 0.55, 6.4, 0xe8b97a);
      return true;
    }

    // ==========================================
    // 🇵🇱 POLAND
    // ==========================================
    case 'wawel': {
      b.box(0, 0, 0, 12.0, 1.2, 10.8, 0x15803d); // Wawel Hill
      const cream = 0xf5efe2;
      const brick = 0xb91c1c;
      const gold = 0xfbbf24;
      b.box(0, 1.2, 0, 8.8, 3.8, 6.6, cream);
      b.box(0, 5.0, 0, 9.2, 0.9, 7.0, brick);
      b.box(-3.8, 1.2, 2.2, 2.2, 6.6, 2.2, brick); // brick Gothic watchtower
      // Gleaming gilded Renaissance Sigismund Chapel dome!
      b.box(2.4, 5.0, 1.6, 2.8, 2.2, 2.8, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(2.4, 7.2, 1.6, 1.6, 1.2, 1.6, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'warsawoldtown': {
      b.box(0, 0, 0, 12.0, 0.7, 10.6, 0x475569); // Rynek cobblestone square
      // Colorful restored Polish Baroque Old Town merchant facades
      const row = [
        { x: -3.8, col: 0xdc2626, h: 4.4 },
        { x: -1.3, col: 0xfacc15, h: 4.8 },
        { x: 1.3, col: 0x34d399, h: 4.2 },
        { x: 3.8, col: 0xf97316, h: 4.6 },
      ];
      for (const r of row) {
        b.box(r.x, 0.7, -2.4, 2.3, r.h, 3.2, r.col);
        b.box(r.x, 0.7 + r.h, -2.4, 2.4, 1.0, 3.4, 0x9a3412);
      }
      // Iconic 22 m granite King Sigismund's Column in square
      b.box(0, 0.7, 2.6, 2.2, 1.2, 2.2, 0x94a3b8);
      b.box(0, 1.9, 2.6, 0.9, 6.2, 0.9, 0xd48b7e);
      b.box(0, 8.1, 2.6, 0.7, 1.2, 0.7, 0xfbbf24);
      return true;
    }

    case 'gdanskcrane': {
      b.box(0, 0, 2.4, 12.2, 0.55, 5.8, 0x0c4a6e); // Motława River
      b.box(0, 0, -2.4, 12.2, 0.85, 5.2, 0x64748b);
      // Iconic medieval red-brick & cantilevered dark-timber Żuraw Port Crane!
      b.box(-2.4, 0.85, -2.2, 2.4, 5.4, 3.2, 0x991b1b);
      b.box(2.4, 0.85, -2.2, 2.4, 5.4, 3.2, 0x991b1b);
      b.box(0, 3.6, -0.6, 3.2, 4.4, 4.4, 0x44403c); // overhanging dark timber hoist!
      b.box(0, 8.0, -0.6, 3.8, 1.2, 4.8, 0xb45309);
      b.box(-4.6, 0.85, -2.4, 1.8, 4.2, 2.8, 0xfde047); // pastel Hanseatic gable
      b.box(4.6, 0.85, -2.4, 1.8, 4.4, 2.8, 0x38bdf8);
      return true;
    }

    case 'tatras': {
      b.box(0, 0, 1.8, 12.2, 0.55, 7.6, 0x0d9488); // emerald Morskie Oko glacial lake
      // Jagged High Tatra granite walls
      b.box(-2.8, 0.55, -2.6, 6.0, 5.2, 4.2, 0x475569);
      b.box(-2.8, 5.75, -2.6, 3.4, 2.6, 2.8, 0xe2e8f0);
      b.box(2.8, 0.55, -2.8, 5.8, 5.8, 4.2, 0x334155);
      b.box(2.8, 6.35, -2.8, 3.4, 2.6, 2.8, 0xf8fafc);
      // Steep-roofed wooden Zakopane mountain shelter
      b.box(3.2, 0.55, 2.8, 3.4, 1.6, 2.8, 0x92400e);
      b.box(3.2, 2.15, 2.8, 3.8, 1.8, 3.2, 0x78350f);
      return true;
    }

    case 'malbork': {
      b.box(0, 0, 2.6, 12.4, 0.5, 4.8, 0x0e7490); // Nogat River moat
      const brick = 0xb91c1c;
      const dark = 0x991b1b;
      // Colossal Teutonic Red-Brick Gothic Fortress!
      b.box(0, 0.5, -1.6, 11.2, 4.0, 6.4, brick);
      b.box(-4.2, 4.5, -1.6, 2.6, 3.4, 2.8, dark);
      b.box(0, 4.5, -2.4, 4.8, 2.4, 3.8, brick);
      b.box(0, 6.9, -2.4, 5.0, 1.2, 4.0, 0x7c2d12);
      b.box(4.2, 4.5, -1.6, 2.2, 4.6, 2.2, dark); // tallest red brick keep!
      return true;
    }

    // ==========================================
    // 🇯🇴 JORDAN
    // ==========================================
    case 'wadirum': {
      b.box(0, 0, 0, 12.2, 0.75, 11.4, 0xc2410c); // Martian rust-red Wadi Rum sands
      // Sculpted crimson sandstone canyon butte
      b.box(-2.6, 0.75, -2.2, 6.6, 4.8, 5.2, 0x9a3412);
      b.box(-2.6, 5.55, -2.2, 4.8, 2.4, 3.8, 0xb45309);
      // Futuristic glowing Martian stargazing bubble dome!
      b.box(2.8, 0.75, 2.2, 3.6, 1.8, 3.6, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.65, opacity: 0.9 });
      b.box(2.8, 2.55, 2.2, 2.4, 1.0, 2.4, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.5, opacity: 0.88 });
      return true;
    }

    case 'deadsea': {
      // Glowing turquoise hypersaline water + pure white crystalline salt shelves!
      b.box(0, 0, 1.8, 12.2, 0.55, 7.8, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.4 });
      b.box(0, 0, -2.8, 12.2, 1.8, 4.2, 0xd4a36a); // golden Rift desert shore
      // Gleaming crystalline white salt shore crust & salt mushrooms!
      b.box(0, 0.55, -0.4, 11.4, 0.35, 2.4, 0xffffff);
      b.box(-3.0, 0.55, 2.2, 2.0, 0.65, 2.0, 0xf8fafc);
      b.box(2.4, 0.55, 2.8, 2.4, 0.7, 2.2, 0xffffff);
      b.box(0.0, 0.55, 1.6, 1.6, 0.55, 1.6, 0xf1f5f9);
      return true;
    }

    case 'jerash': {
      b.box(0, 0, 0, 12.2, 0.7, 11.4, 0xd4b27c);
      const lime = 0xf0e0c0;
      const warm = 0xd6bf96;
      // Sweeping Oval Roman Colonnade of Ionic columns!
      const count = 10;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        b.box(Math.cos(a) * 4.4, 0.7, Math.sin(a) * 3.6 - 0.6, 0.65, 3.6, 0.65, lime);
      }
      // Hadrian's Triumphal Arch at southern entrance
      b.box(-2.2, 0.7, 3.8, 1.4, 4.8, 1.4, warm);
      b.box(2.2, 0.7, 3.8, 1.4, 4.8, 1.4, warm);
      b.box(0, 4.5, 3.8, 6.2, 1.4, 1.6, lime);
      return true;
    }

    case 'ammancitadel': {
      b.box(0, 0, 0, 11.8, 1.0, 10.6, 0xc8b28e);
      const stone = 0xf0e2c8;
      // Iconic twin towering Roman Temple of Hercules columns + architrave
      b.box(-2.2, 1.0, 0.8, 4.6, 1.0, 3.2, 0xd6c3a5);
      b.box(-3.2, 2.0, 0.8, 0.85, 6.4, 0.85, stone);
      b.box(-1.2, 2.0, 0.8, 0.85, 6.4, 0.85, stone);
      b.box(-2.2, 8.4, 0.8, 3.4, 0.85, 1.1, 0xd6c3a5);
      // 8th-century Umayyad Palace blue-domed hall beside it
      b.box(2.8, 1.0, -1.2, 4.2, 3.2, 4.2, stone);
      b.box(2.8, 4.2, -1.2, 3.2, 1.8, 3.2, 0x334155);
      return true;
    }

    // ==========================================
    // 🇰🇭 CAMBODIA
    // ==========================================
    case 'bayon': {
      b.box(0, 0, 0, 11.6, 0.75, 11.6, 0x166534);
      const mossStone = 0x8f887c;
      const carved = 0xb8afa3;
      b.box(0, 0.75, 0, 8.8, 2.2, 8.8, mossStone);
      // Iconic 4-sided smiling sandstone face-towers!
      const towers = [{ x: 0, z: 0, h: 6.2, w: 3.0 }, { x: -2.8, z: 2.6, h: 4.2, w: 2.2 }, { x: 2.8, z: 2.6, h: 4.2, w: 2.2 }, { x: -2.8, z: -2.6, h: 4.2, w: 2.2 }, { x: 2.8, z: -2.6, h: 4.2, w: 2.2 }];
      for (const t of towers) {
        b.box(t.x, 2.95, t.z, t.w, t.h * 0.65, t.w, carved);
        b.box(t.x, 2.95 + t.h * 0.65, t.z, t.w * 0.72, t.h * 0.35, t.w * 0.72, mossStone);
        // Sculpted brow & serene nose relief on front face
        b.box(t.x, 2.95 + t.h * 0.35, t.z + t.w * 0.52, t.w * 0.6, 0.4, 0.2, 0x57534e);
      }
      return true;
    }

    case 'taprohm': {
      b.box(0, 0, 0, 11.8, 0.75, 11.2, 0x14532d);
      // Mossy 1186 AD Khmer stone temple gateway
      b.box(0, 0.75, 0, 8.2, 4.4, 4.8, 0x8f887c);
      b.box(0, 0.75, 2.45, 2.0, 2.8, 0.25, 0x1e1b18);
      // Enormous silvery silk-cotton tree trunk & cascading roots embracing the stone walls!
      const bark = 0xcbd5e1;
      b.box(-1.6, 5.15, 0.6, 2.2, 4.2, 2.2, bark);
      b.box(-1.6, 8.6, 0.6, 6.2, 2.2, 5.4, 0x16a34a); // giant rainforest canopy
      // Cascading living roots draping down over front stone facade!
      b.box(-2.4, 0.75, 2.55, 0.85, 4.6, 0.65, bark);
      b.box(-0.6, 0.75, 2.55, 0.7, 4.4, 0.6, 0x94a3b8);
      b.box(1.6, 0.75, 2.55, 0.8, 4.2, 0.6, bark);
      return true;
    }

    case 'phnompenh': {
      b.box(0, 0, 0, 12.2, 0.7, 11.0, 0x22c55e);
      // Whitewashed Royal Palace hall + gleaming saffron-and-emerald Khmer tiered spire!
      b.box(0, 0.7, 0, 9.2, 2.8, 5.4, 0xf8fafc);
      b.box(0, 3.5, 0, 9.8, 1.0, 6.0, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(0, 4.5, 0, 7.2, 0.9, 4.4, 0x10b981);
      // Graceful 59 m golden Throne Hall spire
      b.box(0, 5.4, 0, 2.6, 2.4, 2.6, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      b.box(0, 7.8, 0, 1.4, 2.4, 1.4, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0, 10.2, 0, 0.5, 2.2, 0.5, 0xfef08a);
      return true;
    }

    case 'kohrong': {
      b.box(0, 0, 2.2, 12.2, 0.5, 6.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.4 });
      b.box(0, 0, -2.4, 12.2, 0.85, 4.6, 0xffffff); // pure white sand
      // Rustic wooden overwater pier stretching into glowing turquoise bay
      b.box(1.4, 0.85, 2.2, 1.6, 0.35, 6.4, 0x92400e);
      b.box(1.4, 1.2, 5.0, 2.4, 1.6, 2.0, 0xb45309); // overwater thatch gazebo
      // Palm tree & beachfront bungalow
      b.box(-3.2, 0.85, -2.6, 2.8, 1.8, 2.4, 0xfef3c7);
      b.box(-3.2, 2.65, -2.6, 3.4, 0.75, 2.8, 0xa16207);
      b.box(-0.6, 0.85, -3.0, 0.45, 4.0, 0.45, 0x78350f);
      b.box(-0.6, 4.85, -3.0, 2.8, 0.45, 2.8, 0x16a34a);
      return true;
    }

    // ==========================================
    // 🇮🇸 ICELAND
    // ==========================================
    case 'bluelagoon': {
      // Rugged moss-dusted black basalt lava field cradling glowing milky-cyan geothermal spa!
      b.box(0, 0, 0, 12.4, 0.7, 11.4, 0x1c1917);
      b.box(0, 0.6, 0.4, 8.8, 0.25, 7.6, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.65 });
      // Mossy lava boulders & minimalist wooden spa bridge
      b.box(-4.2, 0.7, -3.2, 3.4, 2.2, 3.2, 0x292524);
      b.box(-4.2, 2.9, -3.2, 3.2, 0.5, 3.0, 0x65a30d); // Arctic green moss!
      b.box(4.2, 0.7, -3.0, 3.2, 2.0, 3.2, 0x292524);
      b.box(0, 1.2, 1.2, 4.6, 0.35, 1.2, 0x78350f);
      // Rising geothermal white steam clouds
      b.box(-1.0, 2.2, 0.4, 2.4, 1.4, 2.2, 0xf8fafc, { opacity: 0.72 });
      b.box(1.4, 3.6, -0.4, 2.8, 1.3, 2.2, 0xffffff, { opacity: 0.65 });
      return true;
    }

    case 'hallgrimskirkja': {
      b.box(0, 0, 0, 11.6, 0.7, 10.6, 0x475569);
      const concrete = 0xf1f5f9;
      const shade = 0xe2e8f0;
      // Symmetrical stepped basalt-column concrete wings climbing to 74.5 m central spire!
      for (let i = -4; i <= 4; i++) {
        const dist = Math.abs(i);
        const h = dist === 0 ? 11.4 : Math.max(2.6, 9.6 - dist * 1.85);
        b.box(i * 1.05, 0.7, 0.6, 0.92, h, 2.8, dist % 2 === 0 ? concrete : shade);
      }
      b.box(0, 12.1, 0.6, 1.2, 2.4, 1.4, concrete);
      b.box(0, 0.7, -2.4, 5.2, 4.4, 4.2, shade); // church nave behind facade
      return true;
    }

    case 'kirkjufell': {
      b.box(0, 0, 2.2, 12.2, 0.55, 6.4, 0x0e7490);
      b.box(0, 0, -2.2, 12.2, 1.0, 5.6, 0x166534);
      // Iconic symmetrical arrowhead peak of Kirkjufell!
      b.box(-0.6, 1.0, -2.4, 7.6, 2.4, 4.4, 0x15803d);
      b.box(-0.6, 3.4, -2.4, 5.2, 2.4, 3.4, 0x475569);
      b.box(-0.6, 5.8, -2.4, 2.8, 2.4, 2.2, 0xe2e8f0);
      b.box(-0.6, 8.2, -2.4, 1.2, 1.4, 1.2, 0xffffff);
      // Kirkjufellsfoss waterfall in foreground & emerald Aurora Borealis overhead!
      b.box(2.2, 0.55, 2.0, 3.2, 1.4, 1.2, 0x475569);
      b.box(2.2, 0.55, 2.65, 2.0, 1.5, 0.4, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.6 });
      b.box(0, 10.6, -2.0, 8.4, 1.3, 0.45, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 1.2, opacity: 0.85 });
      return true;
    }

    case 'skogafoss': {
      b.box(0, 0, 1.8, 12.2, 0.65, 7.8, 0x1c1917); // Iceland jet-black volcanic sand!
      b.box(0, 0.65, -2.6, 12.2, 6.6, 4.0, 0x292524);
      b.box(0, 7.25, -2.6, 12.2, 0.85, 4.2, 0x16a34a); // emerald moss top
      // Wide 25 m foaming glacial white curtain plunging onto black sand
      b.box(0, 0.65, -0.45, 4.4, 6.8, 0.65, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      b.box(0, 0.65, 0.8, 5.6, 0.7, 2.2, 0xf8fafc);
      // Vivid double-rainbow mist arc!
      b.box(-1.4, 4.4, 2.0, 1.0, 0.4, 0.25, 0xef4444);
      b.box(-0.4, 4.8, 2.0, 1.0, 0.4, 0.25, 0xfacc15);
      b.box(0.6, 4.8, 2.0, 1.0, 0.4, 0.25, 0x22c55e);
      b.box(1.6, 4.4, 2.0, 1.0, 0.4, 0.25, 0x38bdf8);
      return true;
    }

    case 'diamondbeach': {
      // Jet-black volcanic sand beach sparkling with giant translucent sapphire-blue ice gems!
      b.box(0, 0, 2.6, 12.2, 0.5, 5.6, 0x0c4a6e); // Arctic Atlantic surf
      b.box(0, 0, -2.0, 12.2, 0.85, 5.8, 0x18181b); // jet-black sand!
      const gems = [
        { x: -3.2, z: -1.4, s: 2.2, col: 0x7dd3fc },
        { x: 0.4, z: -2.4, s: 2.8, col: 0xbae6fd },
        { x: 3.4, z: -0.8, s: 2.0, col: 0x38bdf8 },
        { x: -1.2, z: 2.6, s: 2.4, col: 0xe0f2fe },
      ];
      for (const g of gems) {
        b.box(g.x, 0.85, g.z, g.s, g.s * 0.75, g.s * 0.85, g.col, {
          emissive: 0x38bdf8,
          emissiveIntensity: 0.45,
          opacity: 0.88,
        });
      }
      return true;
    }

    // ==========================================
    // 🇨🇱 CHILE
    // ==========================================
    case 'moai': {
      b.box(0, 0, 0, 12.4, 0.8, 10.6, 0x3f7a4c); // Rapa Nui volcanic coastal grass
      b.box(0, 0.8, -0.6, 10.4, 1.2, 3.6, 0x78716c); // ceremonial stone Ahu Tongariki platform
      // Three solemn monolithic Easter Island Moai statues with red scoria pukao topknots!
      const tuff = 0x94a3b8;
      const darkTuff = 0x64748b;
      for (const mx of [-3.4, 0, 3.4]) {
        b.box(mx, 2.0, -0.6, 2.1, 2.8, 1.8, darkTuff); // torso
        b.box(mx, 4.8, -0.5, 1.7, 3.2, 1.8, tuff); // iconic long Moai head
        b.box(mx, 6.9, 0.45, 1.75, 0.55, 0.4, darkTuff); // heavy brow ridge
        b.box(mx, 5.4, 0.55, 0.45, 1.6, 0.45, tuff); // sculpted Moai nose!
        if (mx === 0) {
          b.box(mx, 8.0, -0.5, 1.6, 1.1, 1.6, 0x991b1b); // signature red scoria pukao topknot!
        }
      }
      return true;
    }

    case 'torresdelpaine': {
      b.box(0, 0, 2.0, 12.2, 0.55, 7.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      b.box(0, 0, -2.4, 12.2, 1.4, 5.4, 0x78716c);
      // Three colossal sheer vertical granite Blue Towers of Paine!
      b.box(-3.2, 1.4, -2.4, 2.2, 7.4, 2.4, 0x94a3b8);
      b.box(-3.2, 8.8, -2.4, 1.4, 2.2, 1.6, 0xfda4af);
      b.box(0.0, 1.4, -2.6, 2.6, 9.2, 2.6, 0xcbd5e1);
      b.box(0.0, 10.6, -2.6, 1.6, 2.2, 1.8, 0xfb7185);
      b.box(3.2, 1.4, -2.2, 2.2, 6.8, 2.4, 0x94a3b8);
      b.box(3.2, 8.2, -2.2, 1.4, 2.0, 1.6, 0xfda4af);
      return true;
    }

    case 'atacama': {
      b.box(0, 0, 0, 12.2, 0.8, 11.4, 0xb45309); // crimson Atacama lunar plateau
      b.box(-3.2, 0.8, -2.4, 5.4, 3.6, 4.4, 0x9a3412); // Valley of the Moon canyon crag
      // Gleaming white high-altitude ALMA space radio telescope dishes!
      for (const d of [{ x: 2.2, z: -0.6, s: 1.1 }, { x: -0.8, z: 2.6, s: 0.85 }]) {
        b.box(d.x, 0.8, d.z, 1.6 * d.s, 2.2 * d.s, 1.6 * d.s, 0xe2e8f0);
        b.box(d.x, 0.8 + 2.2 * d.s, d.z, 3.6 * d.s, 0.9 * d.s, 3.6 * d.s, 0xffffff);
        b.box(d.x, 0.8 + 3.1 * d.s, d.z, 0.45 * d.s, 1.6 * d.s, 0.45 * d.s, 0x38bdf8, {
          emissive: 0x0ea5e9,
          emissiveIntensity: 0.7,
        });
      }
      return true;
    }

    case 'valparaiso': {
      b.box(0, 0, 2.8, 12.0, 0.5, 5.0, 0x0284c7); // Pacific harbor
      b.box(0, 0, -2.0, 12.0, 1.4, 5.8, 0x475569);
      // Rainbow steep terraced Valparaíso hillside homes
      const cols = [0xf43f5e, 0x38bdf8, 0xfacc15, 0xa855f7, 0x22c55e, 0xf97316];
      for (let tier = 0; tier < 3; tier++) {
        for (let i = -2; i <= 2; i++) {
          b.box(i * 2.1, 1.4 + tier * 1.9, -0.6 - tier * 1.6, 1.9, 1.9, 1.7, cols[(Math.abs(i) + tier * 2) % cols.length]);
        }
      }
      // Iconic wooden funicular elevator car climbing straight up the hill!
      b.box(3.4, 2.6, 1.2, 1.4, 1.5, 1.6, 0xb45309);
      return true;
    }

    case 'marblecaves': {
      b.box(0, 0, 0, 12.4, 0.55, 11.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      // Sculpted swirling white-and-ice-blue marble grotto pillars arching over glacial water!
      b.box(-3.2, 0.55, 0, 2.4, 4.4, 6.4, 0xe2e8f0);
      b.box(3.2, 0.55, 0, 2.4, 4.4, 6.4, 0xbae6fd);
      b.box(0, 4.4, 0, 9.4, 2.2, 6.6, 0xf8fafc);
      b.box(0, 6.6, 0, 6.8, 1.2, 5.2, 0xe0f2fe);
      b.box(0, 0.55, 2.6, 1.0, 0.4, 2.6, 0xf97316); // bright kayak gliding through marble arch!
      return true;
    }

    // ==========================================
    // 🇨🇴 COLOMBIA
    // ==========================================
    case 'cartagena': {
      b.box(0, 0, 0, 12.0, 0.7, 10.6, 0xd4b27c);
      // Coral-stone sea wall & vibrant yellow Puerta del Reloj Clock Tower!
      b.box(0, 0.7, -1.0, 10.6, 3.2, 3.6, 0xfacc15);
      b.box(0, 3.9, -1.0, 3.2, 4.2, 3.0, 0xfde047);
      b.box(0, 6.0, 0.55, 1.2, 1.2, 0.15, 0xffffff, { emissive: 0xfef08a, emissiveIntensity: 0.6 });
      b.box(0, 8.1, -1.0, 2.2, 1.8, 2.2, 0xc2410c);
      // Magenta bougainvillea overflowing colonial balconies!
      b.box(-3.6, 2.6, 0.9, 2.4, 1.4, 0.8, 0xec4899);
      b.box(3.6, 2.6, 0.9, 2.4, 1.4, 0.8, 0xf43f5e);
      return true;
    }

    case 'cocorapalms': {
      b.box(0, 0, 0, 12.0, 1.2, 11.2, 0x16a34a); // lush emerald Quindío coffee hills
      b.box(-2.4, 1.2, -2.0, 6.8, 1.8, 5.4, 0x15803d);
      // Earth's tallest 60 m slender Quindío wax palms soaring into the clouds!
      const palms = [
        { x: -3.0, z: -1.6, h: 9.2 },
        { x: 0.4, z: -0.4, h: 10.6 },
        { x: 3.4, z: 1.4, h: 8.4 },
        { x: -1.6, z: 2.6, h: 7.6 },
      ];
      for (const p of palms) {
        b.box(p.x, 1.2, p.z, 0.42, p.h, 0.42, 0xd6cfc2); // pale slender wax trunk!
        b.box(p.x, 1.2 + p.h, p.z, 2.6, 0.45, 0.75, 0x22c55e);
        b.box(p.x, 1.2 + p.h, p.z, 0.75, 0.45, 2.6, 0x4ade80);
      }
      return true;
    }

    case 'guatape': {
      b.box(0, 0, 0, 12.4, 0.55, 11.8, 0x0d9488); // island-studded emerald reservoir
      b.box(-4.2, 0.55, 3.2, 3.2, 0.8, 2.8, 0x22c55e);
      b.box(4.2, 0.55, -3.2, 3.0, 0.8, 2.8, 0x16a34a);
      // Colossal 200 m dark granite El Peñón monolith with signature stitched zigzag staircase!
      b.box(0, 0.55, 0, 5.6, 8.6, 4.8, 0x475569);
      b.box(0, 9.15, 0, 4.2, 1.2, 3.6, 0x64748b);
      b.box(0, 10.35, 0, 1.8, 1.4, 1.8, 0xf8fafc); // summit viewing tower!
      // 740-step masonry zigzag staircase stitched right up the front crack!
      for (let s = 0; s < 6; s++) {
        b.box(s % 2 === 0 ? -0.45 : 0.45, 1.2 + s * 1.35, 2.5, 1.4, 0.45, 0.35, 0xd6cfc2);
      }
      return true;
    }

    case 'canocristales': {
      b.box(0, 0, 0, 12.2, 0.75, 11.4, 0x166534); // Macarena rainforest banks
      // Liquid Rainbow blooming crimson, magenta, gold & cyan river rapids!
      b.box(0, 0.75, -3.2, 7.8, 1.8, 3.6, 0x78716c);
      b.box(0, 2.45, -3.0, 6.4, 0.3, 2.8, 0xec4899, { emissive: 0xdb2777, emissiveIntensity: 0.5 });
      b.box(0, 0.75, -1.2, 6.4, 1.8, 0.5, 0xbae6fd);
      b.box(0, 0.65, 1.8, 7.6, 0.3, 5.6, 0x06b6d4);
      b.box(-1.6, 0.8, 1.6, 2.8, 0.25, 3.8, 0xf43f5e, { emissive: 0xe11d48, emissiveIntensity: 0.5 });
      b.box(1.8, 0.8, 2.4, 2.6, 0.25, 3.4, 0xfacc15);
      b.box(0.2, 0.8, 3.6, 2.4, 0.25, 2.2, 0xec4899);
      return true;
    }

    case 'monserrate': {
      b.box(0, 0, 0, 12.0, 1.2, 11.0, 0x15803d); // emerald Andean slopes
      b.box(0, 1.2, -1.0, 8.8, 3.4, 6.6, 0x166534);
      // Glowing crisp white Monserrate hilltop basilica!
      b.box(0, 4.6, -1.0, 5.8, 2.8, 3.8, 0xffffff, { emissive: 0xf8fafc, emissiveIntensity: 0.2 });
      b.box(0, 7.4, 0.2, 1.8, 2.4, 1.6, 0xf8fafc);
      b.box(0, 9.8, 0.2, 1.2, 1.2, 1.2, 0xc2410c);
      // Bright orange aerial cable car gliding up slope
      b.box(3.8, 4.2, 2.6, 1.4, 1.0, 1.1, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.5 });
      return true;
    }

    // ==========================================
    // 🇸🇪 SWEDEN
    // ==========================================
    case 'gamlastan': {
      b.box(0, 0, 2.4, 12.2, 0.55, 5.8, 0x0369a1); // Stockholm Baltic waterfront
      b.box(0, 0, -2.2, 12.2, 0.85, 5.6, 0x475569);
      // Iconic Stortorget saffron, terracotta & ochre Nordic gables
      b.box(-3.6, 0.85, -2.0, 2.8, 4.2, 3.2, 0xf59e0b);
      b.box(-0.6, 0.85, -2.0, 2.8, 4.8, 3.2, 0xb91c1c);
      b.box(2.4, 0.85, -2.0, 2.8, 4.0, 3.2, 0xfacc15);
      // Slender dark-iron Riddarholmen Church spire
      b.box(-3.6, 5.05, -2.0, 1.8, 2.8, 1.8, 0xb91c1c);
      b.box(-3.6, 7.85, -2.0, 0.75, 4.2, 0.75, 0x1e293b);
      return true;
    }

    case 'icehotel': {
      b.box(0, 0, 0, 12.2, 0.8, 11.4, 0xe2e8f0); // snowy Swedish Lapland
      // Glowing translucent Torne River blue-ice arched Icehotel!
      b.box(-1.6, 0.8, -1.6, 7.2, 3.8, 5.0, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.9 });
      b.box(-1.6, 4.6, -1.6, 5.6, 1.6, 4.6, 0xe0f2fe, { opacity: 0.9 });
      b.box(-1.6, 0.8, 0.95, 2.2, 2.6, 0.3, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.9 });
      // Cute antlered Lapland Voxel Reindeer!
      const deer = 0x78350f;
      b.box(3.4, 0.8, 2.2, 0.4, 1.8, 0.4, deer);
      b.box(4.6, 0.8, 2.2, 0.4, 1.8, 0.4, deer);
      b.box(4.0, 2.6, 2.2, 2.0, 1.2, 1.1, 0x92400e);
      b.box(4.8, 3.8, 2.2, 0.75, 1.2, 0.8, deer);
      b.box(4.8, 5.0, 2.2, 1.8, 0.75, 0.35, 0xd6cfc2); // branching Arctic antlers!
      return true;
    }

    case 'turningtorso': {
      b.box(0, 0, 0, 9.6, 0.65, 9.6, 0x0e7490); // Øresund waterfront
      b.box(0, 0.65, 0, 6.2, 0.6, 6.2, 0x334155);
      // Nine stacked sculptural white cubes twisting smoothly 90° skyward!
      for (let i = 0; i < 9; i++) {
        const shiftX = Math.sin((i / 8) * Math.PI * 0.5) * 0.65;
        const shiftZ = Math.cos((i / 8) * Math.PI * 0.5) * 0.65 - 0.65;
        b.box(shiftX, 1.25 + i * 1.75, shiftZ, 3.4 - i * 0.08, 1.55, 3.0 - i * 0.06, i % 2 === 0 ? 0xffffff : 0xe2e8f0);
        b.box(shiftX, 2.8 + i * 1.75, shiftZ, 2.8, 0.2, 2.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      }
      return true;
    }

    case 'visby': {
      b.box(0, 0, 0, 12.0, 0.75, 10.6, 0x22c55e);
      const lime = 0xe7e0d2;
      // 13th-century medieval Gotland Ring Wall & fortified towers
      b.box(0, 0.75, -2.4, 10.8, 3.6, 1.6, lime);
      b.box(-4.2, 0.75, -2.4, 2.2, 6.2, 2.4, 0xd6cfc2);
      b.box(4.2, 0.75, -2.4, 2.2, 6.2, 2.4, 0xd6cfc2);
      // Sunlit rose-draped Gotland cobblestone cottage
      b.box(0, 0.75, 2.2, 4.2, 2.4, 3.0, 0xfef3c7);
      b.box(0, 3.15, 2.2, 4.6, 1.0, 3.4, 0xb91c1c);
      b.box(-1.6, 1.4, 3.75, 1.0, 1.4, 0.3, 0xf43f5e); // climbing red roses!
      b.box(1.6, 1.4, 3.75, 1.0, 1.4, 0.3, 0xec4899);
      return true;
    }

    case 'abisko': {
      b.box(0, 0, 0, 12.0, 0.85, 11.2, 0xe2e8f0);
      // Iconic U-shaped Lapporten snowy Arctic mountain gate behind
      b.box(-3.6, 0.85, -2.6, 4.8, 4.6, 4.0, 0x475569);
      b.box(-3.6, 5.45, -2.6, 3.0, 2.2, 2.8, 0xf8fafc);
      b.box(3.6, 0.85, -2.6, 4.8, 4.6, 4.0, 0x475569);
      b.box(3.6, 5.45, -2.6, 3.0, 2.2, 2.8, 0xf8fafc);
      // Cozy illuminated Aurora Sky Station lodge
      b.box(0, 0.85, 2.2, 3.8, 2.2, 2.8, 0x78350f);
      b.box(0, 1.6, 3.65, 2.2, 0.9, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      // Dual emerald & violet Arctic Aurora ribbons!
      b.box(-1.8, 9.2, -2.0, 5.4, 1.4, 0.45, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 1.2, opacity: 0.86 });
      b.box(2.2, 10.2, -1.6, 5.0, 1.3, 0.45, 0xa855f7, { emissive: 0x9333ea, emissiveIntensity: 1.15, opacity: 0.84 });
      return true;
    }

    // ==========================================
    // 🇦🇹 AUSTRIA
    // ==========================================
    case 'hallstatt': {
      b.box(0, 0, 2.4, 12.2, 0.55, 6.0, 0x0284c7); // glassy Lake Hallstatt
      b.box(0, 0, -2.6, 12.2, 3.6, 4.8, 0x166534); // steep Dachstein forested cliff
      // Pastel cliff-hugging alpine cottages & iconic slender pointed church spire!
      b.box(-3.4, 0.55, -0.4, 3.0, 2.8, 2.6, 0xfde68a);
      b.box(-3.4, 3.35, -0.4, 3.3, 0.7, 2.9, 0x78350f);
      b.box(3.4, 0.55, -0.6, 3.0, 2.6, 2.6, 0xfda4af);
      b.box(3.4, 3.15, -0.6, 3.3, 0.7, 2.9, 0x5c341d);
      // Iconic Hallstatt Lutheran Church slender pointed steeple
      b.box(0, 0.55, -0.2, 2.6, 3.6, 2.8, 0xf8fafc);
      b.box(0, 4.15, 0.4, 1.4, 3.2, 1.4, 0xf8fafc);
      b.box(0, 7.35, 0.4, 0.85, 3.0, 0.85, 0x334155);
      return true;
    }

    case 'schonbrunn': {
      b.box(0, 0, 0, 12.4, 0.65, 10.6, 0x22c55e); // imperial parterre gardens
      b.box(0, 0.65, 3.2, 3.4, 0.15, 3.2, 0x38bdf8); // fountain basin
      // Unmistakable warm "Schönbrunn Yellow" Habsburg Baroque palace!
      const yellow = 0xfacc15;
      b.box(0, 0.65, -1.8, 10.8, 3.4, 4.2, yellow);
      b.box(-4.4, 0.65, 0.8, 2.0, 3.0, 2.4, 0xfde047);
      b.box(4.4, 0.65, 0.8, 2.0, 3.0, 2.4, 0xfde047);
      b.box(0, 4.05, -1.8, 11.0, 0.85, 4.4, 0x92400e);
      b.box(0, 2.2, 0.35, 8.6, 0.6, 0.15, 0x15803d); // signature green shutters!
      return true;
    }

    case 'salzburg': {
      b.box(0, 0, 0, 12.0, 1.4, 10.8, 0x15803d); // Festungsberg green peak
      b.box(0, 1.4, 0, 9.0, 2.0, 7.4, 0x64748b);
      // Gleaming white medieval Hohensalzburg Fortress & red-tiled roofs!
      const white = 0xf8fafc;
      const tile = 0xb91c1c;
      b.box(0, 3.4, 0, 7.6, 3.4, 5.2, white);
      b.box(0, 6.8, 0, 8.0, 0.9, 5.6, tile);
      b.box(-2.8, 6.8, 0, 2.2, 2.8, 2.2, white);
      b.box(-2.8, 9.6, 0, 2.4, 1.4, 2.4, tile);
      b.box(2.6, 6.8, -0.6, 1.8, 3.6, 1.8, white);
      b.box(2.6, 10.4, -0.6, 1.4, 1.6, 1.4, 0x334155);
      return true;
    }

    case 'innsbruck': {
      b.box(0, 0, 0, 12.0, 0.75, 11.2, 0x475569);
      // Towering snow-frosted Nordkette Alps wall right behind Innsbruck Old Town!
      b.box(0, 0.75, -3.0, 11.4, 4.8, 3.8, 0x64748b);
      b.box(0, 5.55, -3.0, 8.2, 3.4, 3.0, 0xf8fafc);
      // Historic Tyrolean townhouse & glowing 2,657-tile Golden Roof (Goldenes Dachl)!
      b.box(0, 0.75, 1.6, 6.4, 4.8, 3.6, 0xf5efe6);
      b.box(0, 2.0, 3.6, 3.4, 1.8, 1.2, 0xe7dec8);
      b.box(0, 3.8, 3.6, 3.8, 1.1, 1.5, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.85 }); // Golden Roof!
      return true;
    }

    case 'grossglockner': {
      b.box(0, 0, 0, 12.2, 0.85, 11.4, 0x16a34a);
      // Sweeping Hohe Tauern hairpin switchback highway in foreground
      b.box(0, 0.85, 3.4, 8.8, 0.2, 1.2, 0x334155);
      b.box(0, 1.45, 1.8, 7.2, 0.2, 1.2, 0x475569);
      // Austria's 3,798 m highest snowy peak + Pasterze Glacier!
      b.box(-0.8, 0.85, -2.0, 8.6, 3.2, 5.2, 0x475569);
      b.box(-0.8, 4.05, -2.0, 6.2, 3.0, 4.0, 0xe2e8f0);
      b.box(-0.8, 7.05, -2.0, 3.0, 2.8, 2.6, 0xffffff);
      b.box(3.0, 0.85, -0.4, 2.8, 1.6, 4.2, 0xbae6fd); // Pasterze ice glacier tongue!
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
