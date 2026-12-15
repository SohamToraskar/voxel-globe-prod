import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 6 — Kazakhstan (8), Mongolia (8), Iran (8), Pakistan (8) = 32 models
export function buildDeepStep6SteppePersiaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇰🇿 KAZAKHSTAN (8)
    // ==========================================
    case 'kz6kolsai': {
      // Tian Shan alpine valley base with three stepped emerald-turquoise glacial lakes
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x1e3a2f);
      const rock = 0x57534e;
      const rockLight = 0x78716c;
      const snow = 0xf8fafc;
      const spruce = 0x14532d;
      const spruceBright = 0x166534;
      // Upper, Middle, and Lower stepped alpine terraces cradling three emerald lakes
      b.box(0, 0.45, -3.4, 11.4, 2.2, 4.0, rock);
      b.box(0, 0.45, 0.2, 11.8, 1.35, 3.8, rockLight);
      b.box(0, 0.45, 3.6, 12.0, 0.65, 3.8, 0x3f6212);
      // Three luminous emerald-turquoise glacial lake basins
      b.box(-0.6, 2.55, -3.2, 4.8, 0.22, 2.4, 0x0d9488, { emissive: 0x14b8a6, emissiveIntensity: 0.22, opacity: 0.9 });
      b.box(0.4, 1.72, 0.2, 5.6, 0.22, 2.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.22, opacity: 0.9 });
      b.box(-0.2, 1.02, 3.6, 6.4, 0.22, 2.8, 0x06b6d4, { emissive: 0x0284c7, emissiveIntensity: 0.22, opacity: 0.9 });
      // Foaming white mountain cascades linking the three stepped lakes
      b.box(-0.2, 1.85, -1.55, 0.75, 0.9, 0.85, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.28 });
      b.box(0.25, 1.15, 1.85, 0.85, 0.8, 0.9, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.28 });
      // Soaring snow-crowned Tian Shan peaks framing the northern & western rim
      const peaks: [number, number, number, number, number][] = [
        [-4.2, -4.3, 3.4, 4.8, 2.8],
        [0.4, -4.7, 3.8, 5.4, 2.4],
        [4.3, -4.0, 3.2, 4.4, 2.8],
        [-4.9, -0.4, 2.6, 3.6, 3.4],
        [4.8, -0.2, 2.5, 3.3, 3.2],
      ];
      for (const [px, pz, pw, ph, pd] of peaks) {
        b.box(px, 2.4, pz, pw, ph * 0.62, pd, rock);
        b.box(px, 2.4 + ph * 0.62, pz, pw * 0.68, ph * 0.26, pd * 0.68, rockLight);
        b.box(px, 2.4 + ph * 0.88, pz, pw * 0.42, ph * 0.26, pd * 0.42, snow);
      }
      // Tall slender Schrenk spruce trees lining the emerald shorelines
      const trees: [number, number, number][] = [
        [-4.4, 1.8, 1.8], [-3.8, 1.1, 3.9], [-4.8, 1.1, 4.4], [3.9, 1.8, 1.4],
        [4.4, 1.1, 3.6], [3.6, 1.1, 4.6], [-3.4, 2.65, -2.0], [3.2, 2.65, -2.2],
      ];
      for (const [tx, ty, tz] of trees) {
        b.box(tx, ty, tz, 0.28, 0.7, 0.28, 0x5c3a21);
        b.box(tx, ty + 0.6, tz, 1.15, 0.85, 1.15, spruce);
        b.box(tx, ty + 1.45, tz, 0.8, 0.85, 0.8, spruceBright);
        b.box(tx, ty + 2.3, tz, 0.42, 0.7, 0.42, spruce);
      }
      // Wooden lakeside pier & tiny red-trimmed rowboat on Lower Kolsai Lake
      b.box(-2.4, 1.24, 4.4, 1.4, 0.16, 0.55, 0x92400e);
      b.box(1.1, 1.24, 3.7, 1.15, 0.24, 0.48, 0xef4444);
      b.box(1.1, 1.48, 3.7, 0.55, 0.12, 0.34, 0xfef3c7);
      return true;
    }

    case 'kz6altynemel': {
      // Arid Ili River gravel-steppe basin with twin flanking Kalkan mountain ridges
      b.box(0, 0, 0, 12.8, 0.45, 11.4, 0xb4966e);
      const sand = 0xf59e0b;
      const sandLight = 0xfbbf24;
      const sandBright = 0xfde68a;
      const sandDeep = 0xd97706;
      const kalkan = 0x6b5b6e;
      const kalkanDark = 0x4c3f52;
      // Big & Small Kalkan mountain barriers trapping the steppe wind currents
      b.box(-4.6, 0.45, -3.5, 3.4, 2.5, 3.6, kalkanDark);
      b.box(-4.7, 2.95, -3.7, 2.2, 1.5, 2.3, kalkan);
      b.box(4.6, 0.45, -3.4, 3.2, 2.1, 3.4, kalkanDark);
      b.box(4.7, 2.55, -3.5, 2.0, 1.2, 2.1, kalkan);
      // Sweeping 150 m crescent Singing Barkhan sand dune ridge!
      for (let i = 0; i < 11; i++) {
        const t = i / 10;
        const x = -4.6 + t * 9.2;
        const archZ = -1.6 + Math.sin(t * Math.PI) * 3.1;
        const height = 1.6 + Math.sin(t * Math.PI) * 4.2;
        const depth = 2.6 + Math.sin(t * Math.PI) * 2.4;
        b.box(x, 0.45, archZ, 1.15, height * 0.45, depth, sandDeep);
        b.box(x, 0.45 + height * 0.45, archZ - 0.2, 1.05, height * 0.35, depth * 0.68, sand);
        b.box(x, 0.45 + height * 0.8, archZ - 0.35, 0.95, height * 0.22, depth * 0.34, sandLight);
        // Razor-sharp glowing golden crest catching the Kazakh sun
        b.box(x, 0.45 + height * 1.0, archZ - 0.45, 0.85, 0.24, 0.45, sandBright, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.18,
        });
      }
      // Subtle acoustic "singing" wind-ripple ribbons shimmering along the front slip face
      for (const [rx, ry, rz, rw] of [
        [-1.6, 2.1, 2.5, 2.2],
        [0.4, 3.1, 2.0, 2.8],
        [1.9, 1.7, 2.7, 2.0],
      ] as [number, number, number, number][]) {
        b.box(rx, ry, rz, rw, 0.14, 0.25, 0xfef3c7, { emissive: 0xfbbf24, emissiveIntensity: 0.4 });
      }
      // Arid saxaul steppe bushes & desert boulders along foreground
      for (const [bx, bz] of [[-4.4, 3.6], [-2.2, 4.4], [2.8, 4.2], [4.7, 3.4]] as [number, number][]) {
        b.box(bx, 0.45, bz, 0.75, 0.55, 0.75, 0x65a30d);
      }
      return true;
    }

    case 'kz6burabay': {
      // Crystal-clear azure Lake Burabay & pine-clad granite shore
      b.box(0, 0, 0, 12.8, 0.45, 11.4, 0x0369a1);
      b.box(0, 0.45, 0, 12.4, 0.24, 11.0, 0x0ea5e9, { opacity: 0.88 });
      const granite = 0xd6d3d1;
      const graniteWarm = 0xc7bfb5;
      const graniteDark = 0x78716c;
      const pine = 0x166534;
      // Background Okzhetpes granite peak & forested shore peninsula
      b.box(-2.8, 0.45, -3.8, 6.2, 1.5, 3.0, graniteDark);
      b.box(-3.6, 1.95, -4.1, 3.6, 2.6, 2.2, graniteWarm);
      b.box(-3.8, 4.55, -4.2, 2.0, 1.7, 1.4, granite); // iconic Okzhetpes peak
      b.box(3.4, 0.45, -4.0, 4.6, 1.2, 2.6, graniteDark);
      // Scots pine trees carpeting the granite shore
      for (const [px, py, pz] of [[-5.0, 1.95, -3.2], [-1.2, 1.95, -3.4], [2.2, 1.65, -3.6], [4.5, 1.65, -3.8]] as [number, number, number][]) {
        b.box(px, py, pz, 0.3, 0.9, 0.3, 0x78350f);
        b.box(px, py + 0.9, pz, 1.25, 1.15, 1.25, pine);
        b.box(px, py + 2.05, pz, 0.75, 0.75, 0.75, 0x15803d);
      }
      // Iconic Zhumbaktas ("Riddle Rock") Sphinx Island emerging out of Blue Bay!
      b.box(0.2, 0.65, 1.1, 4.8, 0.14, 3.2, 0x7dd3fc, { opacity: 0.75 }); // turquoise shallow halo
      b.box(0.2, 0.65, 1.1, 4.1, 1.05, 2.3, graniteDark);
      b.box(0.1, 1.7, 1.05, 3.4, 0.9, 1.85, graniteWarm);
      // Sculpted layered granite sphinx/maiden profile facing right (+x)
      b.box(-0.6, 2.6, 1.05, 2.2, 0.85, 1.45, granite); // flowing hair / back ridge
      b.box(0.85, 2.6, 1.05, 1.25, 1.55, 1.25, granite); // raised sphinx head / maiden brow
      b.box(1.45, 3.25, 1.05, 0.55, 0.55, 0.8, graniteWarm); // sculpted nose/chin profile
      b.box(-1.35, 2.55, 1.05, 1.1, 0.55, 1.0, graniteWarm); // stern boat-like overhang
      // Tiny white-and-blue lakeside boat circling Riddle Rock
      b.box(-3.2, 0.7, 3.3, 1.35, 0.28, 0.55, 0xf8fafc);
      b.box(-3.2, 0.98, 3.3, 0.6, 0.25, 0.4, 0x2563eb);
      return true;
    }

    case 'kz6ascension': {
      // Panfilov Park lush green lawn & stone plaza
      b.box(0, 0, 0, 12.6, 0.45, 11.8, 0x2e6b3e);
      b.box(0, 0.45, 0.3, 8.8, 0.35, 9.4, 0xd6d3d1);
      const yellow = 0xfde047;
      const cream = 0xfef9c3;
      const white = 0xf8fafc;
      const roofGreen = 0x10b981;
      const roofDark = 0x047857;
      const gold = 0xf59e0b;
      const goldBright = 0xfef08a;
      // Main polychrome wooden nave of Ascension (Zenkov) Cathedral
      b.box(0, 0.8, -0.6, 5.4, 3.4, 5.2, yellow);
      b.box(0, 0.8, -0.6, 5.65, 0.45, 5.45, white); // white timber trim band
      b.box(0, 4.0, -0.6, 5.65, 0.38, 5.45, white);
      // Apse and transept gabled projections with arched glowing windows
      b.box(0, 0.8, -3.5, 3.2, 2.8, 1.2, cream);
      b.box(-3.0, 0.8, -0.6, 0.9, 3.1, 2.8, cream);
      b.box(3.0, 0.8, -0.6, 0.9, 3.1, 2.8, cream);
      for (const wx of [-1.6, 0, 1.6]) {
        b.box(wx, 1.75, 2.05, 0.55, 1.25, 0.14, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      }
      // Peppermint-emerald pitched wooden roof
      b.box(0, 4.38, -0.6, 5.5, 0.65, 5.3, roofGreen);
      b.box(0, 5.03, -0.6, 4.4, 0.55, 4.2, roofDark);
      // Five gleaming golden onion domes (1 grand central + 4 corner domes)
      b.box(0, 5.58, -0.6, 1.9, 1.55, 1.9, white); // central drum
      b.box(0, 7.13, -0.6, 2.25, 1.15, 2.25, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(0, 8.28, -0.6, 1.35, 0.65, 1.35, goldBright);
      b.box(0, 8.93, -0.6, 0.22, 1.25, 0.22, goldBright); // Orthodox cross shaft
      b.box(0, 9.75, -0.6, 0.75, 0.18, 0.18, goldBright);
      for (const [dx, dz] of [[-2.0, -2.5], [2.0, -2.5], [-2.0, 1.3], [2.0, 1.3]] as [number, number][]) {
        b.box(dx, 5.03, dz, 1.05, 1.15, 1.05, white);
        b.box(dx, 6.18, dz, 1.3, 0.78, 1.3, gold, { emissive: 0xd97706, emissiveIntensity: 0.3 });
        b.box(dx, 6.96, dz, 0.7, 0.42, 0.7, goldBright);
        b.box(dx, 7.38, dz, 0.16, 0.72, 0.16, goldBright);
      }
      // Soaring front seismic wooden bell tower (+z)
      b.box(0, 0.8, 3.0, 2.6, 3.8, 2.4, yellow);
      b.box(0, 1.0, 4.22, 1.1, 1.7, 0.24, 0x991b1b); // grand red entry doors
      b.box(0, 4.6, 3.0, 2.1, 2.1, 2.0, white);
      b.box(0, 6.7, 3.0, 1.75, 1.1, 1.65, roofGreen);
      b.box(0, 7.8, 3.0, 1.05, 1.15, 1.05, roofDark);
      b.box(0, 8.95, 3.0, 0.85, 0.65, 0.85, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(0, 9.6, 3.0, 0.18, 1.1, 0.18, goldBright);
      // Panfilov Park leafy deciduous trees
      for (const [tx, tz] of [[-4.8, -3.5], [4.8, -3.5], [-4.8, 3.4], [4.8, 3.4]] as [number, number][]) {
        b.box(tx, 0.45, tz, 0.4, 1.5, 0.4, 0x5c3a21);
        b.box(tx, 1.95, tz, 1.85, 1.5, 1.85, 0x15803d);
      }
      return true;
    }

    case 'kz6tamgaly': {
      // Sun-baked Chu-Ili steppe gorge floor
      b.box(0, 0, 0, 12.6, 0.45, 11.4, 0xb89b6a);
      const varnish = 0x292524;
      const rockMid = 0x44403c;
      const sandstone = 0x78716c;
      const glyph = 0xfef3c7;
      const glyphGlow = 0xf59e0b;
      // Natural open-air canyon amphitheater of glossy black desert-varnish rock slabs
      b.box(0, 0.45, -2.8, 9.2, 4.6, 3.0, varnish);
      b.box(-4.6, 0.45, 0.4, 2.6, 3.4, 5.4, rockMid);
      b.box(4.6, 0.45, 0.6, 2.6, 3.1, 5.0, rockMid);
      b.box(0, 5.05, -3.2, 6.8, 1.35, 2.1, sandstone);
      b.box(-2.8, 5.05, -2.9, 2.6, 1.8, 1.8, rockMid);
      // Iconic Bronze Age "Sun-Headed" Cosmic Deities pecked into the dark cliff face!
      // Central tall Solar Deity with radiant halo rays
      b.box(0, 1.6, -1.25, 0.36, 1.55, 0.12, glyph, { emissive: glyphGlow, emissiveIntensity: 0.45 }); // torso
      b.box(-0.55, 2.55, -1.25, 1.45, 0.24, 0.12, glyph, { emissive: glyphGlow, emissiveIntensity: 0.45 }); // raised arms
      b.box(-0.32, 0.95, -1.25, 0.24, 0.7, 0.12, glyph);
      b.box(0.32, 0.95, -1.25, 0.24, 0.7, 0.12, glyph);
      b.box(0, 3.35, -1.25, 0.95, 0.95, 0.14, glyph, { emissive: glyphGlow, emissiveIntensity: 0.65 }); // radiant sun-head
      // Sunburst rays radiating around the central deity's head
      for (const [rx, ry] of [[-0.85, 3.75], [0.85, 3.75], [0, 4.55], [-0.75, 4.35], [0.75, 4.35]] as [number, number][]) {
        b.box(rx, ry, -1.25, 0.26, 0.26, 0.12, 0xfde68a, { emissive: glyphGlow, emissiveIntensity: 0.7 });
      }
      // Flanking smaller sun-headed dancer & horned steppe bull petroglyphs
      b.box(-2.5, 1.8, -1.25, 0.28, 1.15, 0.12, glyph, { emissive: glyphGlow, emissiveIntensity: 0.35 });
      b.box(-2.5, 3.1, -1.25, 0.68, 0.68, 0.12, glyph, { emissive: glyphGlow, emissiveIntensity: 0.5 });
      b.box(2.5, 1.75, -1.25, 1.35, 0.65, 0.12, glyph, { emissive: glyphGlow, emissiveIntensity: 0.35 }); // steppe bull body
      b.box(3.25, 2.35, -1.25, 0.35, 0.45, 0.12, glyph); // bull horns
      // Bronze Age circular stone-cist burial altar in the canyon foreground
      b.box(0.4, 0.45, 2.6, 2.8, 0.45, 2.8, 0x9ca3af);
      b.box(0.4, 0.9, 2.6, 1.6, 0.35, 1.6, 0x78716c);
      // Dry steppe sagebrush tufts
      for (const [sx, sz] of [[-2.6, 3.2], [3.1, 3.8], [-3.8, 4.3]] as [number, number][]) {
        b.box(sx, 0.45, sz, 0.75, 0.5, 0.75, 0x84cc16);
      }
      return true;
    }

    case 'kz6torysh': {
      // Windswept golden-ochre Mangystau steppe plain & ancient seabed ridge
      b.box(0, 0, 0, 12.8, 0.45, 11.4, 0xc9ab79);
      const stone = 0xa89b87;
      const stoneLight = 0xd6cbb8;
      const stoneDark = 0x786e60;
      const coreAmber = 0xd97706;
      // Distant layered Mangystau limestone mesa ridge along rear
      b.box(-2.8, 0.45, -4.1, 6.2, 1.7, 2.4, 0xd6c7b2);
      b.box(-3.2, 2.15, -4.3, 4.4, 1.1, 1.6, 0xe7dfd1);
      b.box(3.4, 0.45, -4.2, 4.6, 1.35, 2.2, 0xc9b99f);
      // Helper for voxelized spherical giant stone concretions (up to 4 m scale!)
      const spheres: [number, number, number, number][] = [
        [-2.8, 0.45, 0.6, 2.35],
        [0.4, 0.45, -0.5, 2.75],
        [3.6, 0.45, 1.4, 2.05],
        [-0.8, 0.45, 3.1, 1.85],
        [-4.5, 0.45, 3.2, 1.4],
        [2.2, 0.45, -2.0, 1.5],
        [4.5, 0.45, -1.6, 1.25],
      ];
      for (const [sx, sy, sz, d] of spheres) {
        b.box(sx, sy, sz, d * 0.72, d * 0.25, d * 0.72, stoneDark);
        b.box(sx, sy + d * 0.22, sz, d, d * 0.56, d, stone);
        b.box(sx, sy + d * 0.3, sz, d * 1.08, d * 0.36, d * 0.76, stone);
        b.box(sx, sy + d * 0.3, sz, d * 0.76, d * 0.36, d * 1.08, stone);
        b.box(sx, sy + d * 0.76, sz, d * 0.7, d * 0.24, d * 0.7, stoneLight);
      }
      // Dramatic split-open "dragon-egg" stone sphere in front-right revealing mineralized concentric core!
      b.box(2.0, 0.45, 3.5, 1.6, 1.1, 1.5, stoneDark);
      b.box(2.0, 0.9, 3.5, 1.15, 0.55, 1.15, coreAmber, { emissive: 0xb45309, emissiveIntensity: 0.25 });
      b.box(3.3, 0.45, 3.9, 0.9, 0.65, 1.0, stoneLight); // broken shell half beside it
      return true;
    }

    case 'kz6beketata': {
      // Arid Mangystau canyon floor below the towering white chalk escarpment
      b.box(0, 0, 0, 12.6, 0.45, 11.6, 0xd4c3a1);
      const chalk = 0xf8fafc;
      const chalkWarm = 0xe2e8f0;
      const chalkShadow = 0xcbd5e1;
      const turquoise = 0x06b6d4;
      const glow = 0xfef08a;
      // Towering Ustyurt sheer white chalk cliff curving across the back & sides
      b.box(0, 0.45, -2.5, 11.4, 5.4, 4.6, chalk);
      b.box(-4.4, 0.45, 0.8, 3.2, 4.2, 4.2, chalkWarm);
      b.box(4.6, 0.45, 0.5, 2.8, 3.8, 3.8, chalkWarm);
      b.box(0, 5.85, -3.2, 10.6, 1.6, 3.2, chalkShadow);
      b.box(-2.2, 5.85, -2.8, 4.2, 2.1, 2.4, chalk);
      // Hand-excavated subterranean mosque facade & arched turquoise-trimmed cave portals!
      b.box(0, 1.4, -0.1, 5.6, 2.8, 0.6, chalkWarm);
      // Main central Sufi sanctuary entrance with glowing arched cave interior
      b.box(0, 1.4, 0.15, 1.9, 2.3, 0.35, turquoise);
      b.box(0, 1.4, 0.25, 1.35, 1.85, 0.25, 0x1e293b);
      b.box(0, 1.6, 0.18, 0.85, 1.15, 0.18, glow, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Flanking carved chalk prayer niches & skylight vents
      for (const nx of [-2.1, 2.1]) {
        b.box(nx, 1.6, 0.18, 1.1, 1.55, 0.28, turquoise);
        b.box(nx, 1.6, 0.26, 0.72, 1.15, 0.2, 0x334155);
      }
      // Small white plaster dome & turquoise crescent perched on the chalk ledge above
      b.box(0, 4.2, -0.4, 2.1, 0.9, 1.8, chalk);
      b.box(0, 5.1, -0.4, 1.35, 0.65, 1.35, turquoise);
      b.box(0, 5.75, -0.4, 0.22, 0.65, 0.22, 0xf59e0b);
      // Stepped white chalk pilgrimage terrace & descending desert stairway
      b.box(0, 0.45, 1.6, 6.2, 0.95, 2.8, chalkWarm);
      for (let s = 0; s < 4; s++) {
        b.box(0, 0.45 + (3 - s) * 0.22, 3.1 + s * 0.55, 2.4, 0.22, 0.55, chalk);
      }
      // Tiny desert urial sheep & juniper shrub on the cliff ledge
      b.box(3.6, 1.4, 2.1, 0.75, 0.55, 0.42, 0xb45309);
      b.box(-3.6, 0.45, 3.8, 0.95, 0.75, 0.95, 0x4d7c0f);
      return true;
    }

    case 'kz6baikonur': {
      // Arid Kyzylorda steppe launch apron & recessed concrete flame-deflector trench
      b.box(0, 0, 0, 12.8, 0.45, 11.8, 0xb89f7d);
      b.box(0, 0.45, 0, 10.2, 0.65, 9.4, 0x64748b); // concrete launchpad deck
      // Deep glowing flame-deflector exhaust pit directly beneath the rocket
      b.box(0, 0.85, 0, 3.8, 0.35, 4.2, 0x1e293b);
      b.box(0, 0.95, 0, 2.6, 0.28, 3.0, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      b.box(0, 1.15, 0, 1.5, 0.25, 1.8, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.1 });
      const white = 0xf8fafc;
      const orange = 0xf97316;
      const grey = 0x475569;
      const gantryBlue = 0x2563eb;
      // Iconic Soyuz orbital launch vehicle poised on Gagarin's Start!
      b.box(0, 1.6, 0, 1.25, 5.4, 1.25, grey); // central core stage
      b.box(0, 3.2, 0, 1.32, 0.7, 1.32, orange); // signature Soyuz orange band
      b.box(0, 7.0, 0, 1.35, 2.3, 1.35, white); // payload fairing
      b.box(0, 9.3, 0, 0.85, 0.95, 0.85, white); // nose cone
      b.box(0, 10.25, 0, 0.22, 1.15, 0.22, white); // launch escape spire
      // Four tapered side booster pods clasping the lower core
      for (const [bx, bz] of [[0.95, 0], [-0.95, 0], [0, 0.95], [0, -0.95]] as [number, number][]) {
        b.box(bx, 1.45, bz, 0.72, 2.6, 0.72, 0x64748b);
        b.box(bx * 0.85, 4.05, bz * 0.85, 0.5, 1.0, 0.5, orange);
      }
      // Four iconic hinged tulip/petal support arms framing the rocket
      for (const [ax, az] of [[2.2, 0], [-2.2, 0], [0, 2.2], [0, -2.2]] as [number, number][]) {
        b.box(ax, 1.1, az, 0.6, 3.8, 0.6, gantryBlue);
        b.box(ax * 0.78, 4.6, az * 0.78, 0.45, 1.3, 0.45, 0x3b82f6);
      }
      // Tall steel service truss tower alongside the rocket
      b.box(-3.2, 1.1, -1.2, 1.4, 7.4, 1.4, 0x334155);
      b.box(-2.0, 6.2, -0.6, 1.8, 0.35, 0.6, 0x94a3b8); // swing bridge to spacecraft
      // Four soaring perimeter lightning-arrestor masts with glowing red beacons
      b.corners(4.4, 1.1, 0.32, 8.2, 0.32, 0x94a3b8);
      b.corners(4.4, 9.3, 0.42, 0.42, 0.42, 0xef4444, { emissive: 0xef4444, emissiveIntensity: 1.0 });
      return true;
    }

    // ==========================================
    // 🇲🇳 MONGOLIA (8)
    // ==========================================
    case 'mn6gandan': {
      // Ulaanbaatar Gandan Monastery courtyard & Sukhbaatar civic plaza stone apron
      b.box(0, 0, 0, 12.6, 0.45, 11.8, 0x94a3b8);
      b.box(0, 0.45, -1.0, 9.4, 0.45, 7.2, 0xd6d3d1); // elevated monastery terrace
      const white = 0xf8fafc;
      const crimson = 0xb91c1c;
      const gold = 0xf59e0b;
      const goldBright = 0xfef08a;
      const roofDark = 0x1e3a5f;
      // Iconic towering Migjid Janraisig Temple (white lower sanctuary + crimson upper gallery)
      b.box(0, 0.9, -1.6, 5.2, 2.9, 4.2, white);
      b.box(0, 0.9, 0.55, 2.2, 2.2, 0.35, crimson);
      // Glowing glimpse of the 26.5 m gilded Avalokiteshvara statue inside the portal!
      b.box(0, 1.25, 0.68, 0.95, 1.55, 0.2, goldBright, { emissive: gold, emissiveIntensity: 0.95 });
      b.box(0, 3.8, -1.6, 5.6, 0.55, 4.6, roofDark);
      b.box(0, 4.35, -1.6, 4.2, 1.85, 3.4, crimson);
      b.box(0, 6.2, -1.6, 4.7, 0.55, 3.9, roofDark);
      b.box(0, 6.75, -1.6, 2.8, 1.25, 2.2, white);
      b.box(0, 8.0, -1.6, 3.4, 0.55, 2.7, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(0, 8.55, -1.6, 0.55, 1.15, 0.55, goldBright); // gilded dhvaja finial
      // Flanking rows of golden mani prayer wheels along courtyard wings
      for (const sx of [-3.6, 3.6]) {
        b.box(sx, 0.9, 0.4, 1.3, 1.2, 3.4, crimson);
        b.box(sx, 2.1, 0.4, 1.55, 0.38, 3.6, roofDark);
        for (const pz of [-0.6, 0.4, 1.4]) {
          b.box(sx > 0 ? sx - 0.72 : sx + 0.72, 1.1, pz, 0.34, 0.65, 0.34, gold);
        }
      }
      // Foreground Sukhbaatar Square ceremonial civic platform & bronze equestrian monument
      b.box(0, 0.45, 4.0, 7.8, 0.35, 2.8, 0xcbd5e1);
      b.box(0, 0.8, 4.0, 1.5, 1.0, 1.5, 0x475569); // granite plinth
      b.box(0, 1.8, 4.0, 1.1, 0.8, 0.55, 0x1e293b); // equestrian silhouette
      b.box(0.15, 2.6, 4.0, 0.4, 0.65, 0.4, 0x1e293b);
      return true;
    }

    case 'mn6tsagaansuvarga': {
      // Prehistoric dried Gobi seabed basin floor
      b.box(0, 0, 0, 12.8, 0.45, 11.4, 0xd6bfa2);
      const chalk = 0xf5f5f4;
      const pink = 0xf4a29e;
      const coral = 0xe07a5f;
      const ochre = 0xd97706;
      const rose = 0xfda4af;
      // Flat northern Gobi steppe plateau suddenly plunging into the 60 m fluted escarpment!
      b.box(0, 0.45, -3.2, 11.8, 4.6, 4.0, coral);
      b.box(0, 5.05, -3.3, 11.8, 0.55, 3.9, 0xb89f7d); // flat steppe rim cap
      // Fluted coral-pink, rose, ochre, and chalk-white "White Stupa" cliff buttresses
      const spires: [number, number, number, number][] = [
        [-4.6, -0.6, 1.9, 4.7],
        [-2.7, -0.1, 1.8, 5.1],
        [-0.8, 0.4, 2.0, 5.4],
        [1.2, 0.1, 1.9, 5.0],
        [3.1, -0.3, 1.8, 4.6],
        [4.8, -0.7, 1.7, 4.2],
      ];
      for (const [sx, sz, sw, sh] of spires) {
        b.box(sx, 0.45, sz, sw, sh * 0.26, 2.2, ochre);
        b.box(sx, 0.45 + sh * 0.26, sz - 0.15, sw * 0.86, sh * 0.26, 1.85, coral);
        b.box(sx, 0.45 + sh * 0.52, sz - 0.28, sw * 0.72, sh * 0.24, 1.45, pink);
        b.box(sx, 0.45 + sh * 0.76, sz - 0.35, sw * 0.56, sh * 0.24, 1.05, chalk);
      }
      // Eroded standalone white-and-pink stupa pinnacles rising from the ancient seabed
      for (const [px, pz, ph] of [[-2.4, 2.8, 2.4], [1.8, 3.1, 2.8], [4.1, 2.4, 1.9]] as [number, number, number][]) {
        b.box(px, 0.45, pz, 1.4, ph * 0.45, 1.3, rose);
        b.box(px, 0.45 + ph * 0.45, pz, 0.95, ph * 0.35, 0.9, pink);
        b.box(px, 0.45 + ph * 0.8, pz, 0.55, ph * 0.28, 0.55, chalk);
      }
      return true;
    }

    case 'mn6yolynam': {
      // Shaded Gobi Gurvansaikhan canyon floor
      b.box(0, 0, 0, 12.6, 0.45, 11.6, 0x78716c);
      const cliffDark = 0x3f3f46;
      const cliffMid = 0x52525b;
      const cliffWarm = 0x71717a;
      const ice = 0xe0f2fe;
      const iceCyan = 0x67e8f9;
      // Sheer 200 m dark mountain slot-gorge walls squeezing tightly down both sides
      b.box(-4.0, 0.45, -1.2, 4.4, 5.4, 8.8, cliffDark);
      b.box(-4.6, 5.85, -1.6, 3.2, 1.8, 7.2, cliffMid);
      b.box(-2.1, 0.45, -3.4, 2.4, 4.4, 4.0, cliffMid);
      b.box(4.0, 0.45, -0.8, 4.4, 5.2, 9.2, cliffDark);
      b.box(4.5, 5.65, -1.2, 3.2, 1.9, 7.4, cliffWarm);
      b.box(2.1, 0.45, -2.6, 2.2, 4.1, 4.2, cliffMid);
      // Gleaming perennial Gobi canyon ice river winding along the shadowed gorge floor!
      const icePath: [number, number, number][] = [
        [0.0, -4.4, 1.4],
        [0.3, -2.8, 1.5],
        [-0.35, -1.1, 1.6],
        [-0.2, 0.7, 1.75],
        [0.35, 2.5, 1.95],
        [0.15, 4.3, 2.2],
      ];
      for (const [ix, iz, iw] of icePath) {
        b.box(ix, 0.45, iz, iw, 0.38, 1.9, ice, { emissive: 0x38bdf8, emissiveIntensity: 0.25 });
        b.box(ix + 0.15, 0.83, iz, iw * 0.55, 0.16, 1.5, iceCyan, { opacity: 0.85 });
      }
      // Sculpted glacial ice arch / melt tunnel inside the narrowest slot
      b.box(-0.7, 0.83, -0.4, 0.55, 0.95, 1.2, ice);
      b.box(0.55, 0.83, -0.4, 0.55, 0.95, 1.2, ice);
      b.box(-0.08, 1.75, -0.4, 1.85, 0.4, 1.15, 0xf0f9ff);
      // Bearded vultures (yol) perched on the sheer upper ledges
      for (const [vx, vy, vz] of [[-3.3, 7.65, -1.2], [3.6, 7.55, -0.5]] as [number, number, number][]) {
        b.box(vx, vy, vz, 0.5, 0.45, 0.4, 0x18181b);
        b.box(vx, vy + 0.15, vz, 1.25, 0.16, 0.3, 0x27272a); // wingspan
      }
      return true;
    }

    case 'mn6khorgo': {
      // Arkhangai volcanic highland green steppe & sapphire Terkhiin Tsagaan Lake
      b.box(0, 0, 0, 12.8, 0.45, 11.4, 0x4d7c0f);
      // Lava-dammed Terkhiin Tsagaan ("Great White") Lake across front-right
      b.box(2.0, 0.45, 2.3, 8.2, 0.22, 6.4, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.2, opacity: 0.92 });
      b.box(3.4, 0.65, 2.8, 1.6, 0.55, 1.3, 0x57534e); // basalt bird-islet in the lake
      const basalt = 0x27272a;
      const basaltMid = 0x3f3f46;
      const scree = 0x52525b;
      // Dormant Khorgo black-basalt cinder cone with authentic sunken volcanic caldera!
      b.box(-2.4, 0.45, -1.8, 6.8, 1.4, 6.4, basaltMid);
      b.box(-2.4, 1.85, -1.8, 5.4, 1.3, 5.1, basalt);
      b.box(-2.4, 3.15, -1.8, 4.1, 1.15, 3.9, scree);
      // Four raised rim walls encircling the hollow dark crater pit
      b.box(-2.4, 4.3, -3.3, 3.4, 0.95, 0.85, basalt);
      b.box(-2.4, 4.3, -0.3, 3.4, 0.75, 0.85, basalt);
      b.box(-3.8, 4.3, -1.8, 0.85, 0.9, 2.8, basaltMid);
      b.box(-1.0, 4.3, -1.8, 0.85, 0.85, 2.8, basaltMid);
      // Sunken caldera floor dusted with moss & lava scree
      b.box(-2.4, 3.55, -1.8, 2.0, 0.25, 2.0, 0x365314);
      // Siberian larch trees & lava-field rocks sloping down to the lakeside
      for (const [lx, lz] of [[-4.8, 2.4], [-3.5, 3.5], [1.2, -3.6], [3.6, -3.1]] as [number, number][]) {
        b.box(lx, 0.45, lz, 0.26, 0.65, 0.26, 0x5c3a21);
        b.box(lx, 1.1, lz, 1.0, 1.1, 1.0, 0x166534);
      }
      // Two crisp white nomadic gers pitched on the green lakeside meadow
      for (const [gx, gz] of [[3.8, -1.6], [5.1, -0.8]] as [number, number][]) {
        b.box(gx, 0.45, gz, 1.1, 0.6, 1.1, 0xf8fafc);
        b.box(gx, 1.05, gz, 0.8, 0.28, 0.8, 0xe2e8f0);
        b.box(gx, 0.45, gz + 0.56, 0.3, 0.45, 0.1, 0xea580c);
      }
      return true;
    }

    case 'mn6orkhon': {
      // UNESCO Orkhon Valley emerald steppe plateau & deep black-basalt gorge
      b.box(0, 0, 0, 12.6, 0.45, 11.4, 0x15803d);
      const basalt = 0x1f2937;
      const basaltCol = 0x374151;
      const water = 0x0d9488;
      const foam = 0xf0f9ff;
      // High volcanic basalt plateau wrapping around the horseshoe waterfall amphitheater
      b.box(0, 0.45, -3.0, 11.8, 3.8, 4.6, basalt);
      b.box(-4.4, 0.45, 1.2, 3.2, 3.5, 6.2, basaltCol);
      b.box(4.4, 0.45, 1.2, 3.2, 3.5, 6.2, basaltCol);
      // Lush green nomadic pasture cap on top of the black basalt rim
      b.box(0, 4.25, -3.0, 11.8, 0.45, 4.6, 0x4d7c0f);
      b.box(-4.4, 3.95, 1.2, 3.2, 0.42, 6.2, 0x65a30d);
      b.box(4.4, 3.95, 1.2, 3.2, 0.42, 6.2, 0x65a30d);
      // Upper Ulaan River feeding the 24 m waterfall edge
      b.box(0, 4.55, -3.2, 2.2, 0.24, 4.8, 0x0284c7, { opacity: 0.9 });
      // Roaring white-and-cyan 24 m curtain cascade plunging over fractured columnar basalt!
      b.box(0, 0.85, -0.55, 1.9, 3.8, 0.55, foam, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      b.box(0, 0.85, -0.3, 1.3, 3.7, 0.35, 0x7dd3fc, { opacity: 0.85 });
      // Swirling emerald plunge pool & mist clouds at the canyon base
      b.box(0, 0.45, 2.2, 5.8, 0.3, 5.6, water, { emissive: 0x14b8a6, emissiveIntensity: 0.22, opacity: 0.92 });
      b.box(0, 0.75, 0.05, 2.8, 0.55, 1.5, foam, { opacity: 0.8 });
      // Nomadic white gers & dark yaks grazing peacefully atop the canyon rim
      for (const [gx, gz] of [[-4.2, -3.2], [4.1, -3.0]] as [number, number][]) {
        b.box(gx, 4.7, gz, 1.25, 0.68, 1.25, 0xf8fafc);
        b.box(gx, 5.38, gz, 0.85, 0.3, 0.85, 0xe2e8f0);
        b.box(gx, 4.7, gz + 0.65, 0.32, 0.48, 0.1, 0xdc2626);
      }
      b.box(4.3, 4.37, 1.8, 0.8, 0.55, 0.48, 0x18181b); // grazing black yak
      b.box(-4.3, 4.37, 2.2, 0.8, 0.55, 0.48, 0x27272a);
      return true;
    }

    case 'mn6amarbayasgalant': {
      // Quiet green Selenge valley floor beneath Mount Bürenkhaan
      b.box(0, 0, 0, 12.8, 0.45, 11.8, 0x4d7c0f);
      // Gentle green mountain ridge framing the rear of the hidden monastery
      b.box(0, 0.45, -4.3, 11.6, 2.2, 2.8, 0x365314);
      b.box(-2.8, 2.65, -4.5, 5.2, 1.4, 2.0, 0x3f6212);
      // Luminous white hillside Great Stupa perched behind the monastery
      b.box(-3.6, 4.05, -4.4, 1.4, 0.7, 1.4, 0xf8fafc);
      b.box(-3.6, 4.75, -4.4, 0.95, 0.95, 0.95, 0xf8fafc);
      b.box(-3.6, 5.7, -4.4, 0.32, 0.85, 0.32, 0xf59e0b);
      const red = 0x991b1b;
      const crimson = 0xb91c1c;
      const tile = 0x334155;
      const stone = 0xe7e5e4;
      const gold = 0xf59e0b;
      // Symmetrical walled stone courtyard plinth
      b.box(0, 0.45, 0.6, 9.6, 0.5, 7.6, stone);
      // Central two-story Tsogchin Main Assembly Hall with upturned grey-tile eaves!
      b.box(0, 0.95, 0.1, 4.6, 2.3, 3.8, red);
      b.box(0, 0.95, 2.05, 1.6, 1.5, 0.25, gold, { emissive: 0xd97706, emissiveIntensity: 0.3 });
      b.box(0, 3.25, 0.1, 5.3, 0.55, 4.4, tile);
      b.box(0, 3.8, 0.1, 3.5, 1.55, 2.8, crimson);
      b.box(0, 5.35, 0.1, 4.2, 0.58, 3.4, tile);
      b.box(0, 5.93, 0.1, 2.5, 0.45, 1.8, 0x475569);
      b.box(0, 6.38, 0.1, 1.8, 0.28, 0.28, gold); // gilded roof crest
      b.box(0, 6.66, 0.1, 0.45, 0.65, 0.45, 0xfef08a);
      // Flanking symmetrical Manchu-Mongolian monastic pavilions
      for (const sx of [-3.6, 3.6]) {
        b.box(sx, 0.95, 0.4, 1.7, 1.75, 4.2, crimson);
        b.box(sx, 2.7, 0.4, 2.1, 0.48, 4.6, tile);
        b.box(sx, 3.18, 0.4, 1.2, 0.35, 3.6, 0x475569);
      }
      // Front ceremonial gateway pavilion & stepped axial approach
      b.box(0, 0.95, 3.7, 3.0, 1.65, 1.2, red);
      b.box(0, 2.6, 3.7, 3.5, 0.48, 1.6, tile);
      return true;
    }

    case 'mn6hustai': {
      // Rolling golden-green Hustai National Park steppe & winding mountain stream
      b.box(0, 0, 0, 12.8, 0.45, 11.4, 0x84a93c);
      // Winding blue creek across the meadow
      b.box(-2.4, 0.42, 3.2, 4.2, 0.14, 1.2, 0x38bdf8, { opacity: 0.9 });
      b.box(1.8, 0.42, 2.6, 4.8, 0.14, 1.2, 0x38bdf8, { opacity: 0.9 });
      // Rolling Hustai steppe foothills rising toward the north
      b.box(-2.6, 0.45, -3.0, 7.2, 1.8, 4.2, 0x65a30d);
      b.box(-3.2, 2.25, -3.4, 4.8, 1.3, 2.8, 0x84cc16);
      b.box(3.4, 0.45, -3.2, 5.2, 1.4, 3.6, 0x65a30d);
      // Sacred Mongolian Ovoo stone cairn draped in bright blue khadag silk scarves!
      b.box(-3.2, 3.55, -3.4, 1.8, 0.85, 1.8, 0x78716c);
      b.box(-3.2, 4.4, -3.4, 1.1, 0.65, 1.1, 0x9ca3af);
      b.box(-3.2, 5.05, -3.4, 0.18, 1.35, 0.18, 0x78350f);
      b.box(-2.6, 5.65, -3.4, 1.15, 0.35, 0.16, 0x2563eb, { emissive: 0x3b82f6, emissiveIntensity: 0.35 });
      b.box(-3.8, 5.4, -3.4, 1.0, 0.3, 0.16, 0x0ea5e9);
      // Silver-white birch groves (white trunks + bright autumn-gold & lime canopies)
      for (const [bx, by, bz] of [[3.6, 1.85, -3.0], [4.7, 1.85, -2.2], [-4.8, 0.45, -0.2]] as [number, number, number][]) {
        b.box(bx, by, bz, 0.24, 1.4, 0.24, 0xf8fafc);
        b.box(bx, by + 1.4, bz, 1.25, 1.05, 1.25, 0xca8a04);
      }
      // Herd of 4 wild Przewalski's horses (takhi): stocky dun bodies, pale muzzles, upright dark manes!
      const horses: [number, number, number][] = [
        [-2.2, 0.45, 0.8],
        [0.4, 0.45, 0.2],
        [2.7, 0.45, 0.9],
        [-0.4, 0.45, 3.6],
      ];
      for (const [hx, hy, hz] of horses) {
        // Four dark sturdy legs
        b.box(hx - 0.42, hy, hz - 0.18, 0.2, 0.72, 0.2, 0x451a03);
        b.box(hx + 0.42, hy, hz - 0.18, 0.2, 0.72, 0.2, 0x451a03);
        b.box(hx - 0.42, hy, hz + 0.18, 0.2, 0.72, 0.2, 0x451a03);
        b.box(hx + 0.42, hy, hz + 0.18, 0.2, 0.72, 0.2, 0x451a03);
        // Dun-gold muscular torso
        b.box(hx, hy + 0.72, hz, 1.35, 0.62, 0.58, 0xd4a373);
        // Raised neck, pale muzzle & signature upright dark brush mane
        b.box(hx + 0.58, hy + 1.18, hz, 0.42, 0.62, 0.36, 0xc9935b);
        b.box(hx + 0.85, hy + 1.45, hz, 0.46, 0.34, 0.3, 0xfef3c7); // pale muzzle
        b.box(hx + 0.45, hy + 1.48, hz, 0.22, 0.48, 0.18, 0x1c1917); // upright dark mane!
        b.box(hx - 0.75, hy + 0.85, hz, 0.22, 0.55, 0.18, 0x1c1917); // dark tail
      }
      return true;
    }

    case 'mn6tsenkher': {
      // Khangai highland meadow framed by forested mountain slopes
      b.box(0, 0, 0, 12.6, 0.45, 11.4, 0x4d7c0f);
      b.box(0, 0.45, -3.9, 11.8, 1.9, 3.0, 0x365314);
      const stone = 0x78716c;
      const stoneLight = 0xa8a29e;
      const poolGlow = 0x2dd4bf;
      const steam = 0xf8fafc;
      // Terraced stone-rimmed outdoor geothermal hot-spring pools glowing warm turquoise!
      b.box(0.6, 0.45, 1.8, 5.8, 0.65, 4.4, stone);
      b.box(0.6, 0.92, 1.8, 4.8, 0.26, 3.4, poolGlow, { emissive: 0x0d9488, emissiveIntensity: 0.5, opacity: 0.9 });
      b.box(-1.2, 0.45, -0.4, 3.2, 1.05, 2.4, stoneLight);
      b.box(-1.2, 1.32, -0.4, 2.4, 0.25, 1.7, 0x67e8f9, { emissive: 0x06b6d4, emissiveIntensity: 0.6, opacity: 0.9 });
      // Wooden geothermal water trough channeling 86°C spring water into the pools
      b.box(-0.6, 1.38, 0.8, 0.55, 0.24, 1.6, 0x92400e);
      // Billowing translucent white steam plumes rising above the steaming mineral baths!
      const plumes: [number, number, number, number][] = [
        [-1.2, 1.95, -0.4, 1.2], [-1.0, 2.95, -0.6, 1.6],
        [0.8, 1.65, 1.7, 1.4], [1.1, 2.65, 1.5, 1.85], [0.5, 3.65, 1.9, 1.3],
        [2.2, 1.85, 2.1, 1.05],
      ];
      for (const [sx, sy, sz, sw] of plumes) {
        b.box(sx, sy, sz, sw, 0.75, sw * 0.85, steam, { opacity: 0.45 });
      }
      // Three cozy circular white felt Mongolian gers with bright orange painted doors
      for (const [gx, gz] of [[-4.0, 2.2], [-3.8, -1.6], [4.2, -1.4]] as [number, number][]) {
        b.box(gx, 0.45, gz, 2.0, 1.05, 2.0, 0xf8fafc);
        b.box(gx, 1.5, gz, 1.55, 0.42, 1.55, 0xe2e8f0);
        b.box(gx, 1.92, gz, 0.75, 0.28, 0.75, 0xd97706); // toono crown ring
        b.box(gx, 0.45, gz + 1.02, 0.52, 0.78, 0.14, 0xea580c); // orange painted door
      }
      // Fragrant Siberian larches along the Khangai hillside
      for (const [tx, tz] of [[-4.6, -3.8], [-1.5, -4.1], [1.8, -3.9], [4.6, -3.7]] as [number, number][]) {
        b.box(tx, 2.35, tz, 0.26, 0.7, 0.26, 0x5c3a21);
        b.box(tx, 3.05, tz, 1.2, 1.35, 1.2, 0x166534);
      }
      return true;
    }

    // ==========================================
    // 🇮🇷 IRAN (8)
    // ==========================================
    case 'ir6siosepol': {
      // Tranquil blue Zayandeh River bed & sandy riverbanks
      b.box(0, 0, 0, 13.0, 0.45, 11.4, 0x0369a1);
      b.box(0, 0.45, 0, 12.6, 0.24, 11.0, 0x0284c7, { opacity: 0.88 });
      // Lush Chahar Bagh riverbank terraces on left & right ends
      b.box(-5.6, 0.45, 0, 1.8, 0.85, 10.6, 0x3f6212);
      b.box(5.6, 0.45, 0, 1.8, 0.85, 10.6, 0x3f6212);
      const brick = 0xd4a373;
      const brickWarm = 0xc68b59;
      const brickLight = 0xe9c89b;
      const lantern = 0xfef08a;
      // Monumental Safavid double-tiered 33-arch bridge spanning across the river!
      // Lower tier: 7 dramatic pointed arch piers + glowing illuminated amber arch bays
      for (let i = -3; i <= 3; i++) {
        const px = i * 1.55;
        b.box(px, 0.65, 0, 0.65, 2.15, 2.8, brickWarm); // cutwater pier
        if (i < 3) {
          const ax = px + 0.775;
          b.box(ax, 2.25, 0, 1.05, 0.55, 2.5, brick); // pointed arch spandrel
          // Warm golden lantern illumination glowing inside each vaulted arch!
          b.box(ax, 1.2, 0, 0.72, 0.85, 2.15, lantern, { emissive: 0xf59e0b, emissiveIntensity: 0.72, opacity: 0.9 });
          // Shimmering golden light reflection on the Zayandeh River water below
          b.box(ax, 0.7, 2.2, 0.75, 0.08, 1.5, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.55, opacity: 0.7 });
        }
      }
      // Mid-level promenade roadway deck
      b.box(0, 2.8, 0, 11.4, 0.45, 2.85, brickLight);
      // Upper arcaded Safavid gallery with rhythmic smaller arches & parapet crenellations
      for (let j = -5; j <= 5; j++) {
        const ux = j * 1.0;
        b.box(ux, 3.25, 1.15, 0.36, 1.35, 0.45, brick);
        b.box(ux, 3.25, -1.15, 0.36, 1.35, 0.45, brick);
      }
      b.box(0, 4.55, 1.15, 11.2, 0.42, 0.5, brickWarm);
      b.box(0, 4.55, -1.15, 11.2, 0.42, 0.5, brickWarm);
      // Twin Safavid octagonal entry pavilions framing both ends of the bridge
      for (const ex of [-5.2, 5.2]) {
        b.box(ex, 1.3, 0, 1.75, 3.55, 3.4, brick);
        b.box(ex, 4.85, 0, 1.95, 0.45, 3.6, brickLight);
      }
      return true;
    }

    case 'ir6abyaneh': {
      // Steep rocky flank of Mount Karkas in warm mountain stone & green valley trees
      b.box(0, 0, 0, 12.6, 0.45, 11.6, 0x57534e);
      const ochre = 0xb45309;
      const terracotta = 0xc2410c;
      const redClay = 0x9a3412;
      const adobeLight = 0xd97706;
      const walnut = 0x451a03;
      const glow = 0xfef08a;
      // Mountain slope backing terraces
      b.box(0, 0.45, -3.5, 11.8, 4.6, 3.8, 0x78350f);
      b.box(0, 0.45, -0.4, 11.4, 2.5, 3.6, 0x92400e);
      // Cascading stepped terracotta-ochre adobe houses whose roofs form upper lanes!
      const houses: [number, number, number, number, number, number, number][] = [
        // [x, y, z, w, h, d, color]
        [-3.4, 0.45, 2.6, 3.0, 2.0, 2.4, terracotta],
        [0.2, 0.45, 2.9, 3.2, 1.85, 2.3, ochre],
        [3.6, 0.45, 2.4, 2.9, 2.1, 2.5, redClay],
        [-2.8, 2.45, 0.4, 3.3, 2.1, 2.6, redClay],
        [0.9, 2.35, 0.6, 3.4, 2.25, 2.5, terracotta],
        [4.0, 2.55, 0.2, 2.6, 2.0, 2.4, ochre],
        [-2.2, 4.55, -2.1, 3.4, 2.15, 2.6, ochre],
        [1.6, 4.6, -2.0, 3.2, 2.2, 2.6, adobeLight],
      ];
      for (const [hx, hy, hz, hw, hh, hd, col] of houses) {
        b.box(hx, hy, hz, hw, hh, hd, col);
        b.box(hx, hy + hh, hz, hw + 0.16, 0.2, hd + 0.16, 0xe7c9a9); // flat clay roof terrace
        // Projecting carved dark-walnut wooden lattice balcony & warm glowing window
        b.box(hx, hy + hh * 0.45, hz + hd * 0.52, hw * 0.58, 0.72, 0.42, walnut);
        b.box(hx, hy + hh * 0.48, hz + hd * 0.68, hw * 0.4, 0.48, 0.12, glow, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Small pale turquoise village mosque dome crowning the middle terrace
      b.box(-4.2, 4.6, -2.2, 1.5, 1.2, 1.5, terracotta);
      b.box(-4.2, 5.8, -2.2, 1.15, 0.75, 1.15, 0x0d9488);
      // Mountain orchard trees along the lower lane
      for (const [tx, tz] of [[-4.8, 4.4], [2.4, 4.7], [4.9, 4.3]] as [number, number][]) {
        b.box(tx, 0.45, tz, 0.3, 0.8, 0.3, walnut);
        b.box(tx, 1.25, tz, 1.15, 1.0, 1.15, 0x15803d);
      }
      return true;
    }

    case 'ir6kashanfin': {
      // Kashan desert oasis walled Persian Paradise Garden (Chahar Bagh)
      b.box(0, 0, 0, 12.6, 0.45, 11.8, 0xd4b483);
      b.box(0, 0.45, 0, 11.2, 0.35, 10.6, 0xe7d3b1); // marble garden paving
      const sand = 0xd6b88e;
      const ochre = 0xc29b67;
      const turquoise = 0x06b6d4;
      const poolBlue = 0x0ea5e9;
      const cypress = 0x14532d;
      // Symmetrical turquoise-tiled Chahar Bagh water channels & bubbling gravity fountains!
      b.box(0, 0.8, 1.6, 2.3, 0.24, 6.8, turquoise);
      b.box(0, 0.88, 1.6, 1.75, 0.2, 6.3, poolBlue, { emissive: 0x0284c7, emissiveIntensity: 0.3, opacity: 0.9 });
      b.box(0, 0.8, 1.6, 8.6, 0.24, 1.8, turquoise);
      b.box(0, 0.88, 1.6, 8.1, 0.2, 1.3, poolBlue, { emissive: 0x0284c7, emissiveIntensity: 0.3, opacity: 0.9 });
      for (const fz of [-0.4, 1.6, 3.6]) {
        b.box(0, 1.08, fz, 0.28, 0.75, 0.28, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.45 });
      }
      // Iconic Brujerdi Qajar Pavilion & Sculpted Perforated Wind-Dome at north end!
      b.box(0, 0.8, -3.1, 6.8, 2.6, 3.4, sand);
      b.box(0, 0.95, -1.35, 2.6, 2.2, 0.28, 0x334155); // grand pointed iwan arch
      b.box(0, 1.15, -1.25, 1.9, 1.7, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      // Sculpted symmetrical six-sided perforated dome crowning the pavilion
      b.box(0, 3.4, -3.1, 3.6, 0.85, 2.9, ochre);
      b.box(0, 4.25, -3.1, 2.6, 1.0, 2.2, sand);
      b.box(0, 5.25, -3.1, 1.55, 0.85, 1.45, turquoise); // glowing skylight lantern crown
      b.box(0, 6.1, -3.1, 0.65, 0.75, 0.65, 0xfef08a);
      // Twin soaring rectangular Persian Badgir (wind-catcher) cooling towers!
      for (const bx of [-2.85, 2.85]) {
        b.box(bx, 3.4, -3.2, 1.25, 3.2, 1.15, ochre);
        b.box(bx, 4.5, -2.6, 0.8, 1.6, 0.16, 0x3f2e21); // vertical cooling vents
        b.box(bx, 6.6, -3.2, 1.42, 0.28, 1.32, sand);
      }
      // Tall slender dark-green Persian cypress trees framing the four garden quadrants
      for (const [cx, cz] of [[-3.4, -0.2], [3.4, -0.2], [-3.4, 3.6], [3.4, 3.6], [-4.4, 1.6], [4.4, 1.6]] as [number, number][]) {
        b.box(cx, 0.8, cz, 0.3, 0.5, 0.3, 0x5c3a21);
        b.box(cx, 1.3, cz, 0.95, 2.2, 0.95, cypress);
        b.box(cx, 3.5, cz, 0.55, 1.15, 0.55, 0x166534);
      }
      return true;
    }

    case 'ir6tabrizbazaar': {
      // UNESCO Silk Road covered brick Grand Bazaar of Tabriz
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0xa88f73);
      const brick = 0xc68b59;
      const brickWarm = 0xb47341;
      const brickLight = 0xddb892;
      const oculusGlow = 0xfef08a;
      // Interlocking bazaar halls framing the open central Mozafariyeh carpet timcheh courtyard
      b.box(0, 0.45, -3.5, 11.4, 2.8, 3.6, brick);
      b.box(-4.2, 0.45, 1.4, 3.0, 2.7, 6.8, brickWarm);
      b.box(4.2, 0.45, 1.4, 3.0, 2.7, 6.8, brickWarm);
      // Grid of iconic geometric brick bazaar domes pierced by sunlit oculus skylights!
      const domes: [number, number, number][] = [
        [-3.8, -3.5, 2.6], [0, -3.5, 3.0], [3.8, -3.5, 2.6],
        [-4.2, 0.2, 2.4], [-4.2, 3.2, 2.4],
        [4.2, 0.2, 2.4], [4.2, 3.2, 2.4],
      ];
      for (const [dx, dz, dw] of domes) {
        b.box(dx, 3.25, dz, dw, 0.75, dw, brickLight);
        b.box(dx, 4.0, dz, dw * 0.68, 0.65, dw * 0.68, brick);
        // Sunlit circular oculus skylight glowing atop every cupola
        b.box(dx, 4.65, dz, dw * 0.32, 0.26, dw * 0.32, oculusGlow, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // Central vaulted Mozafariyeh Carpet Timcheh courtyard with glowing arches & Persian rugs!
      b.box(0, 0.45, 1.6, 5.4, 0.28, 6.4, 0xe7dcc8);
      for (const rz of [-0.5, 1.4, 3.3]) {
        b.box(-2.65, 1.0, rz, 0.3, 1.6, 1.15, 0x3b1d12); // shadowed bazaar stalls
        b.box(2.65, 1.0, rz, 0.3, 1.6, 1.15, 0x3b1d12);
      }
      // Radiant woven crimson, cobalt, and saffron Tabriz carpets laid out in the sunlit courtyard
      b.box(-1.1, 0.74, 0.8, 1.65, 0.1, 2.3, 0xb91c1c);
      b.box(-1.1, 0.84, 0.8, 0.95, 0.06, 1.4, 0xf59e0b);
      b.box(1.1, 0.74, 1.6, 1.65, 0.1, 2.4, 0x1d4ed8);
      b.box(1.1, 0.84, 1.6, 0.95, 0.06, 1.45, 0xfef08a);
      b.box(-0.6, 0.74, 3.6, 2.1, 0.1, 1.35, 0x0f766e);
      return true;
    }

    case 'ir6kandovan': {
      // Mount Sahand volcanic valley & bubbling mineral stream at the foot of Kandovan
      b.box(0, 0, 0, 12.6, 0.45, 11.4, 0x65a30d);
      b.box(0, 0.45, 4.3, 12.2, 0.2, 1.8, 0x0ea5e9, { opacity: 0.9 }); // Kandovan mountain stream
      const tuff = 0xcab89d;
      const tuffDark = 0xa69275;
      const tuffLight = 0xe3d5be;
      const glow = 0xfef08a;
      // Stepped volcanic hillside terrace
      b.box(0, 0.45, -2.5, 11.8, 2.1, 5.4, 0x8f7d63);
      // Iconic cluster of towering carved volcanic ash cones (Karaan) with multi-story lit cave windows!
      const cones: [number, number, number, number, number][] = [
        [-3.6, 2.55, -2.8, 2.5, 4.8],
        [-0.7, 2.55, -2.4, 2.8, 5.6],
        [2.4, 2.55, -2.9, 2.6, 5.1],
        [4.5, 2.55, -1.2, 2.1, 3.9],
        [-4.2, 0.45, 0.8, 2.4, 4.4],
        [-1.3, 0.45, 1.1, 2.7, 5.0],
        [1.8, 0.45, 1.3, 2.5, 4.6],
        [4.2, 0.45, 1.8, 2.0, 3.7],
      ];
      for (const [cx, cy, cz, cw, ch] of cones) {
        const tiers = 5;
        let ty = cy;
        for (let t = 0; t < tiers; t++) {
          const frac = 1 - t * 0.19;
          const th = ch / tiers;
          b.box(cx, ty, cz, cw * frac, th, cw * frac, t % 2 === 0 ? tuff : tuffDark);
          ty += th;
        }
        b.box(cx, ty, cz, 0.55, 0.55, 0.55, tuffLight); // eroded pointed ash peak
        // Carved multi-story hearth-lit cave windows & wooden doors facing south (+z)
        b.box(cx, cy + ch * 0.22, cz + cw * 0.46, 0.58, 0.72, 0.16, 0x5c3a21);
        b.box(cx, cy + ch * 0.48, cz + cw * 0.38, 0.55, 0.48, 0.16, glow, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
        b.box(cx, cy + ch * 0.7, cz + cw * 0.28, 0.4, 0.36, 0.14, glow, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      }
      // Winding rock-cut village staircase climbing up between the central cones
      for (let s = 0; s < 5; s++) {
        b.box(0.3, 0.45 + s * 0.42, 3.1 - s * 0.45, 1.1, 0.42, 0.48, tuffLight);
      }
      return true;
    }

    case 'ir6golestan': {
      // Tehran Golestan ("Rose Garden") Palace marble courtyard & turquoise reflecting pool
      b.box(0, 0, 0, 12.8, 0.45, 11.8, 0xe7dcc8);
      // Iconic turquoise-tiled long Persian palace reflecting pool with spouting jets
      b.box(0, 0.45, 2.5, 5.2, 0.25, 4.4, 0x06b6d4);
      b.box(0, 0.55, 2.5, 4.6, 0.18, 3.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3, opacity: 0.9 });
      for (const fx of [-1.2, 0, 1.2]) {
        b.box(fx, 0.75, 2.5, 0.22, 0.65, 0.22, 0xe0f2fe);
      }
      const tileYellow = 0xfacc15;
      const tileBlue = 0x1d4ed8;
      const tileRose = 0xf43f5e;
      const mirror = 0xe0f2fe;
      const sand = 0xf3e5c8;
      // Polychrome Qajar glazed-tile palace wings + glittering Mirror Hall veranda!
      b.box(0, 0.45, -2.5, 10.6, 3.1, 3.4, sand);
      // Signature yellow, cobalt, and rose haft-rang glazed tile facade bands
      b.box(0, 2.95, -0.75, 10.6, 0.55, 0.2, tileYellow);
      b.box(0, 2.45, -0.75, 10.6, 0.35, 0.18, tileBlue);
      b.box(0, 0.9, -0.75, 4.4, 1.5, 0.22, mirror, { emissive: 0x7dd3fc, emissiveIntensity: 0.55 }); // Mirror Hall iwan!
      // Iconic five-story twin-towered Shams-ol-Emareh ("Edifice of the Sun")!
      for (const tx of [-2.4, 2.4]) {
        b.box(tx, 3.55, -2.5, 2.3, 3.6, 2.4, sand);
        b.box(tx, 4.6, -1.25, 1.7, 0.4, 0.18, tileYellow);
        b.box(tx, 5.7, -1.25, 1.7, 0.4, 0.18, tileRose);
        b.box(tx, 7.15, -2.5, 1.9, 1.15, 1.9, tileBlue); // upper arcade
        b.box(tx, 8.3, -2.5, 1.4, 0.72, 1.4, 0x06b6d4); // scalloped Qajar dome
        b.box(tx, 9.02, -2.5, 0.24, 0.75, 0.24, tileYellow);
      }
      // Central royal clock pavilion bridging the twin Shams-ol-Emareh towers
      b.box(0, 3.55, -2.5, 2.6, 2.9, 2.1, sand);
      b.box(0, 6.45, -2.5, 1.6, 1.25, 1.5, tileYellow);
      b.box(0, 6.75, -1.7, 0.85, 0.85, 0.18, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.55 }); // clock face
      // Lush green Golestan plane-tree garden beds flanking the pool
      for (const [gx, gz] of [[-4.4, 1.6], [4.4, 1.6], [-4.4, 4.0], [4.4, 4.0]] as [number, number][]) {
        b.box(gx, 0.45, gz, 1.8, 0.3, 1.8, 0x4d7c0f);
        b.box(gx, 0.75, gz, 0.35, 1.2, 0.35, 0x78350f);
        b.box(gx, 1.95, gz, 1.55, 1.25, 1.55, 0x15803d);
      }
      return true;
    }

    case 'ir6kaluts': {
      // Hyper-arid golden-orange Lut Desert floor & rippled sand corridors
      b.box(0, 0, 0, 12.8, 0.45, 11.4, 0xd99b52);
      const clay = 0xd97706;
      const rust = 0xc2410c;
      const ochre = 0xeab308;
      const sand = 0xf59e0b;
      const highlight = 0xfde68a;
      // Parallel wind-carved Martian yardang "sand castles" sculpted by 120-day gales!
      // Ridge 1 (left towering fortress)
      b.box(-3.6, 0.45, -1.4, 2.6, 3.8, 6.8, rust);
      b.box(-3.6, 4.25, -2.4, 2.0, 2.2, 3.8, clay);
      b.box(-3.6, 6.45, -2.8, 1.2, 1.2, 2.0, ochre);
      b.box(-3.6, 4.25, 1.0, 1.6, 1.4, 1.6, sand);
      // Ridge 2 (central grand Martian cathedral yardang with wind-eroded arch!)
      b.box(0.2, 0.45, -2.6, 2.8, 4.6, 3.6, clay);
      b.box(0.2, 5.05, -2.8, 2.1, 2.3, 2.6, sand);
      b.box(0.2, 7.35, -2.9, 1.15, 1.2, 1.4, highlight, { emissive: 0xf59e0b, emissiveIntensity: 0.22 });
      // Wind-carved desert arch bridge connecting to southern turret
      b.box(0.2, 0.45, 2.4, 2.2, 3.2, 2.4, rust);
      b.box(0.2, 2.8, 0.4, 1.8, 1.2, 2.6, clay);
      // Ridge 3 (right parallel sculpted battlements)
      b.box(3.9, 0.45, -0.4, 2.4, 3.4, 7.2, rust);
      b.box(3.9, 3.85, -1.8, 1.7, 1.8, 3.4, clay);
      b.box(3.9, 3.85, 2.0, 1.5, 1.35, 1.8, sand);
      // Wind-swept golden sand ripples coursing down the desert avenues
      for (const [dx, dz] of [[-1.7, 3.2], [2.0, 3.6], [-1.7, -0.8], [2.0, -2.0]] as [number, number][]) {
        b.box(dx, 0.45, dz, 1.5, 0.35, 2.2, 0xfbbf24);
      }
      return true;
    }

    case 'ir6pasargadae': {
      // Sun-bleached ochre plain of Pasargadae, first capital of the Achaemenid Empire
      b.box(0, 0, 0, 12.6, 0.45, 11.6, 0xcab084);
      const stone = 0xf5efe6;
      const stoneWarm = 0xe7dcc8;
      const stoneTrim = 0xd6c7ad;
      // Sacred paving plaza & ancient column-drum remnants
      b.box(0, 0.45, 0, 9.8, 0.3, 9.0, stoneTrim);
      // Exact SIX monumental stepped ashlar limestone tiers of the Tomb of Cyrus the Great!
      const tierWidths: [number, number, number][] = [
        [7.6, 6.8, 0.72],
        [6.6, 5.8, 0.65],
        [5.7, 4.9, 0.62],
        [4.9, 4.1, 0.56],
        [4.2, 3.4, 0.52],
        [3.6, 2.8, 0.48],
      ];
      let ty = 0.75;
      for (let i = 0; i < tierWidths.length; i++) {
        const [tw, td, th] = tierWidths[i];
        b.box(0, ty, 0, tw, th, td, i % 2 === 0 ? stone : stoneWarm);
        ty += th;
      }
      // Pure rectangular Achaemenid royal sanctuary chamber crowning the 6th tier
      b.box(0, ty, 0, 3.1, 2.35, 2.35, stone);
      b.box(0, ty + 2.35, 0, 3.45, 0.32, 2.7, stoneTrim); // projecting cornice
      // Iconic low dark recessed western entrance doorway
      b.box(0, ty + 0.1, 1.18, 0.78, 1.35, 0.16, 0x292524);
      // Pure double-pitched gabled limestone roof
      b.box(0, ty + 2.67, 0, 3.35, 0.5, 2.45, stoneWarm);
      b.box(0, ty + 3.17, 0, 3.25, 0.45, 1.65, stone);
      b.box(0, ty + 3.62, 0, 3.15, 0.35, 0.85, stoneWarm);
      // Ancient fallen Achaemenid column drums & slender cypress sentinel in the plain
      b.box(-4.8, 0.45, 3.6, 0.9, 0.75, 0.9, stoneTrim);
      b.box(4.6, 0.45, -3.5, 0.9, 1.2, 0.9, stoneWarm);
      b.box(4.8, 0.45, 3.4, 0.3, 0.5, 0.3, 0x5c3a21);
      b.box(4.8, 0.95, 3.4, 0.85, 2.1, 0.85, 0x166534);
      return true;
    }

    // ==========================================
    // 🇵🇰 PAKISTAN (8)
    // ==========================================
    case 'pk6shangrila': {
      // Skardu Valley alpine green basin & emerald-jade Shangrila (Lower Kachura) Lake
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x3f6212);
      // Shimmering jade-emerald heart-shaped lake filling center & foreground
      b.box(-0.2, 0.45, 1.5, 8.2, 0.24, 6.2, 0x059669, { emissive: 0x10b981, emissiveIntensity: 0.22, opacity: 0.92 });
      const rock = 0x57534e;
      const snow = 0xf8fafc;
      const crimson = 0xdc2626;
      const redDark = 0x991b1b;
      const wood = 0xfef3c7;
      // Towering snow-crowned Karakoram mountain wall & Deosai high rim behind the lake
      for (const [px, pz, pw, ph] of [[-4.2, -3.9, 3.8, 5.2], [0.2, -4.3, 4.4, 5.8], [4.3, -3.8, 3.6, 4.9]] as [number, number, number, number][]) {
        b.box(px, 0.45, pz, pw, ph * 0.65, 3.0, rock);
        b.box(px, 0.45 + ph * 0.65, pz, pw * 0.64, ph * 0.35, 2.0, snow);
        b.box(px, 0.45 + ph, pz, pw * 0.3, 0.7, 1.0, snow);
      }
      // Signature crimson pagoda-roofed wooden Shangrila lakeside cottages!
      const cottages: [number, number, number][] = [
        [-3.4, 0.68, 1.2],
        [2.8, 0.68, 0.4],
        [3.6, 0.68, 3.1],
      ];
      for (const [cx, cy, cz] of cottages) {
        b.box(cx, cy, cz, 2.2, 1.25, 1.8, wood);
        b.box(cx, cy + 0.35, cz + 0.92, 0.85, 0.55, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
        // Upturned two-tier bright crimson pagoda roof
        b.box(cx, cy + 1.25, cz, 2.75, 0.45, 2.35, crimson);
        b.box(cx, cy + 1.7, cz, 1.95, 0.42, 1.65, redDark);
        b.box(cx, cy + 2.12, cz, 1.05, 0.35, 0.95, crimson);
      }
      // Iconic white-and-red vintage DC-3 airplane café parked on the scenic shoreline!
      b.box(-1.2, 0.72, 4.7, 2.5, 0.55, 0.62, 0xf8fafc);
      b.box(-1.2, 0.9, 4.7, 0.8, 0.16, 2.4, 0xe2e8f0); // wings
      b.box(-2.3, 1.27, 4.7, 0.4, 0.58, 0.14, crimson); // red tail fin
      // Golden poplars & weeping willows dotting the jade shore
      for (const [tx, tz] of [[-4.8, 3.4], [0.6, -1.6], [4.9, 1.4]] as [number, number][]) {
        b.box(tx, 0.45, tz, 0.26, 0.8, 0.26, 0x5c3a21);
        b.box(tx, 1.25, tz, 1.1, 1.5, 1.1, 0xeab308);
      }
      return true;
    }

    case 'pk6shalimar': {
      // Three descending UNESCO Mughal marble garden terraces of Lahore's Shalimar Gardens!
      b.box(0, 0, 0, 12.8, 0.45, 11.8, 0x166534);
      const marble = 0xf8fafc;
      const marbleWarm = 0xe2e8f0;
      const sandstone = 0xb91c1c;
      const water = 0x38bdf8;
      const lawn = 0x15803d;
      // Terrace 1 (Upper), Terrace 2 (Middle grand pool), Terrace 3 (Lower garden)
      b.box(0, 0.45, -3.5, 11.4, 2.1, 3.8, sandstone);
      b.box(0, 2.55, -3.5, 11.2, 0.25, 3.6, lawn);
      b.box(0, 0.45, 0.3, 11.6, 1.25, 3.8, sandstone);
      b.box(0, 1.7, 0.3, 11.4, 0.24, 3.6, marbleWarm);
      b.box(0, 0.45, 3.9, 11.8, 0.5, 3.4, lawn);
      // Central grand marble reflecting pool (Middle Terrace) + upper & lower channels
      b.box(0, 2.75, -3.5, 2.2, 0.18, 3.6, water, { emissive: 0x0284c7, emissiveIntensity: 0.28 });
      b.box(0, 1.9, 0.3, 6.2, 0.22, 2.9, water, { emissive: 0x0284c7, emissiveIntensity: 0.3, opacity: 0.92 });
      b.box(0, 0.92, 3.9, 2.4, 0.18, 3.4, water, { emissive: 0x0284c7, emissiveIntensity: 0.28 });
      // Scalloped white marble chadar waterfalls cascading between terraces!
      b.box(0, 1.95, -1.6, 1.6, 0.9, 0.45, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.45 });
      b.box(0, 1.05, 2.2, 1.7, 0.9, 0.45, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.45 });
      // Dancing fountain jets across the middle Mughal basin
      for (const fx of [-2.2, -1.1, 1.1, 2.2]) {
        b.box(fx, 2.12, 0.3, 0.18, 0.65, 0.18, 0xf0f9ff);
      }
      // Central floating white marble royal throne platform in the middle pool
      b.box(0, 2.05, 0.3, 1.6, 0.35, 1.4, marble);
      // Gleaming white marble Baradari royal pavilion crowning the upper terrace!
      b.box(0, 2.8, -3.9, 4.4, 1.85, 2.2, marble);
      b.box(0, 4.65, -3.9, 4.8, 0.35, 2.5, marbleWarm);
      b.box(0, 5.0, -3.9, 2.0, 1.1, 1.7, marble); // curved Bengali bangla roof dome
      b.box(0, 6.1, -3.9, 0.22, 0.55, 0.22, 0xf59e0b);
      // Red sandstone corner Mughal octagonal pavilions & slender cypress rows
      for (const sx of [-4.6, 4.6]) {
        b.box(sx, 1.94, 0.3, 1.5, 1.6, 1.5, sandstone);
        b.box(sx, 3.54, 0.3, 1.2, 0.85, 1.2, marble);
        b.box(sx, 0.95, 4.1, 0.75, 1.9, 0.75, 0x14532d);
      }
      return true;
    }

    case 'pk6taxila': {
      // Ancient Gandhara archaeological stone sanctuary courtyard at Taxila
      b.box(0, 0, 0, 12.6, 0.45, 11.6, 0x78716c);
      b.box(0, 0.45, 0, 10.8, 0.35, 10.0, 0xb8ad9c);
      const stone = 0x9ca3af;
      const stoneLight = 0xd6d3d1;
      const stoneDark = 0x6b7280;
      const warmAccent = 0xc9b99f;
      // Monumental Dharmarajika Great Stupa: circular stepped diaper-masonry drum & hemispherical dome!
      b.box(0, 0.8, -0.4, 6.6, 0.95, 6.6, stoneDark); // raised pradakshina circumambulation plinth
      b.box(0, 1.75, -0.4, 5.4, 1.35, 5.4, stone);
      b.box(0, 1.75, -0.4, 5.8, 1.1, 4.2, stone);
      b.box(0, 1.75, -0.4, 4.2, 1.1, 5.8, stone);
      // Hemispherical anda reliquary dome tapering cleanly in stepped stone layers
      b.box(0, 3.1, -0.4, 4.7, 1.05, 4.7, stoneLight);
      b.box(0, 4.15, -0.4, 3.7, 0.95, 3.7, warmAccent);
      b.box(0, 5.1, -0.4, 2.5, 0.75, 2.5, stoneLight);
      // Square harmika relic box & sacred triple-tier chattra umbrella spire
      b.box(0, 5.85, -0.4, 1.2, 0.65, 1.2, stoneDark);
      b.box(0, 6.5, -0.4, 0.24, 1.65, 0.24, 0xd97706);
      b.box(0, 7.05, -0.4, 1.0, 0.16, 1.0, 0xf59e0b);
      b.box(0, 7.45, -0.4, 0.75, 0.16, 0.75, 0xf59e0b);
      b.box(0, 7.85, -0.4, 0.5, 0.16, 0.5, 0xfef08a);
      // Cardinal ceremonial stone staircases ascending the Great Stupa
      b.box(0, 0.8, 3.3, 1.6, 0.95, 1.1, stoneLight);
      // Ring of miniature carved Gandharan votive stupas & monastery ruins encircling the court
      for (const [vx, vz] of [[-4.1, -3.5], [4.1, -3.5], [-4.2, 3.2], [4.2, 3.2], [-4.6, -0.2], [4.6, -0.2]] as [number, number][]) {
        b.box(vx, 0.8, vz, 1.35, 0.85, 1.35, warmAccent);
        b.box(vx, 1.65, vz, 0.95, 0.75, 0.95, stoneLight);
        b.box(vx, 2.4, vz, 0.45, 0.48, 0.45, stone);
      }
      return true;
    }

    case 'pk6rohtas': {
      // Rugged Punjab hilltop ridge rising above the Kahan gorge
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x65a30d);
      b.box(0, 0.45, -0.6, 11.6, 1.45, 9.6, 0x78716c); // rocky fortress ridge
      const sand = 0xd6b078;
      const sandWarm = 0xc29356;
      const sandDark = 0x9c723c;
      // Massive 4 km-inspired crenellated golden-sandstone fortress curtain walls & perimeter bastions
      b.box(0, 1.9, -4.4, 10.6, 2.8, 1.3, sandWarm);
      b.box(-4.9, 1.9, -0.6, 1.3, 2.8, 7.8, sandWarm);
      b.box(4.9, 1.9, -0.6, 1.3, 2.8, 7.8, sandWarm);
      // Semicircular defensive watchtower bastions ringing the rocky crest
      for (const [bx, bz] of [[-5.1, -4.4], [0, -4.6], [5.1, -4.4], [-5.1, -0.6], [5.1, -0.6], [-5.1, 3.2], [5.1, 3.2]] as [number, number][]) {
        b.box(bx, 1.9, bz, 1.9, 3.2, 1.9, sand);
        b.box(bx, 5.1, bz, 2.05, 0.35, 2.05, sandDark);
      }
      // Iconic 21 m Monumental Sohail Gate commanding the front (+z) rampart!
      b.box(0, 1.9, 3.2, 6.6, 4.4, 2.2, sand);
      b.box(0, 1.9, 3.85, 2.3, 3.1, 1.2, 0x292524); // colossal deep pointed archway
      b.box(0, 5.0, 3.9, 2.6, 0.55, 0.45, sandDark);
      // Twin projecting fluted gate bastions & delicate sandstone jharokha balconies
      for (const gx of [-2.55, 2.55]) {
        b.box(gx, 1.9, 3.55, 1.9, 4.9, 2.3, sandWarm);
        b.box(gx, 4.2, 4.78, 0.95, 0.95, 0.45, 0xfef3c7); // carved balcony jharokha
        b.box(gx, 6.8, 3.55, 2.05, 0.45, 2.45, sand);
      }
      // Crenellated rooftop merlons along Sohail Gate
      for (let m = -3; m <= 3; m++) {
        b.box(m * 0.95, 6.3, 4.1, 0.48, 0.52, 0.4, sandDark);
      }
      return true;
    }

    case 'pk6hingol': {
      // Balochistan Makran coastal desert badlands, turquoise sea edge & scenic coastal highway
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0xd4b483);
      b.box(0, 0.45, 4.7, 12.6, 0.16, 1.8, 0x0284c7, { opacity: 0.88 }); // Arabian Sea rim
      b.box(0, 0.46, 3.0, 12.6, 0.12, 1.15, 0x334155); // Makran Coastal Highway ribbon
      b.box(0, 0.59, 3.0, 11.4, 0.04, 0.12, 0xfacc15); // highway centerline
      const mud = 0xd6bfa2;
      const mudWarm = 0xc4a484;
      const mudShadow = 0xa38566;
      const mudLight = 0xe8d9c5;
      // Fluted canyon badlands mesa & neighboring Balochistan Sphinx rock profile (left)
      b.box(-3.8, 0.45, -1.8, 4.2, 2.2, 4.6, mudShadow);
      b.box(-4.2, 2.65, -2.4, 3.2, 1.75, 2.8, mudWarm);
      b.box(-3.6, 4.4, -2.5, 1.8, 1.15, 1.6, mudLight); // Balochistan Sphinx head ridge
      // Iconic towering Princess of Hope wind-carved mudstone spire!
      b.box(1.4, 0.45, -1.2, 4.6, 1.6, 4.0, mudShadow); // eroded canyon pedestal
      b.box(1.4, 2.05, -1.2, 3.1, 2.1, 2.6, mudWarm); // sweeping draped desert robes
      b.box(1.3, 4.15, -1.1, 2.05, 1.85, 1.8, mud); // sculpted shoulders & slender torso
      b.box(1.3, 6.0, -1.05, 1.05, 0.72, 1.0, mudWarm); // neck
      b.box(1.45, 6.72, -0.95, 1.25, 1.25, 1.15, mudLight); // regal profile head gazing seaward
      b.box(1.35, 7.97, -1.0, 1.1, 0.55, 1.0, mud); // wind-carved natural crown!
      // Companion fluted mudstone hoodoos along the right flank
      b.box(4.7, 0.45, -2.4, 2.2, 3.1, 2.6, mudWarm);
      b.box(4.7, 3.55, -2.4, 1.4, 1.4, 1.6, mudLight);
      return true;
    }

    case 'pk6mahodand': {
      // High-altitude Swat Valley emerald wildflower meadow & crystal glacial lake
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x3f6212);
      // Expansive Mahodand ("Lake of Fishes") emerald-turquoise alpine basin
      b.box(0, 0.45, 1.4, 9.2, 0.24, 6.4, 0x10b981, { emissive: 0x0d9488, emissiveIntensity: 0.22, opacity: 0.92 });
      const rock = 0x475569;
      const snow = 0xf8fafc;
      const cedar = 0x14532d;
      const cedarBright = 0x166534;
      // Dramatic snow-striped Hindu Kush alpine summits towering across the north rim
      for (const [px, pz, pw, ph] of [[-4.3, -4.0, 4.0, 5.2], [-0.2, -4.5, 4.6, 6.2], [4.1, -3.9, 4.0, 5.4]] as [number, number, number, number][]) {
        b.box(px, 0.45, pz, pw, ph * 0.62, 3.2, rock);
        b.box(px, 0.45 + ph * 0.62, pz, pw * 0.65, ph * 0.3, 2.2, snow);
        b.box(px, 0.45 + ph * 0.92, pz, pw * 0.34, ph * 0.22, 1.1, snow);
      }
      // Dense fragrant Himalayan deodar cedar forest hugging the rocky shores
      for (const [tx, tz] of [[-5.2, -0.6], [-4.9, 1.8], [-4.6, 4.0], [5.1, -0.4], [4.9, 2.0], [4.5, 4.1], [-2.0, -2.1], [2.4, -2.0]] as [number, number][]) {
        b.box(tx, 0.45, tz, 0.26, 0.7, 0.26, 0x5c3a21);
        b.box(tx, 1.15, tz, 1.25, 0.95, 1.25, cedar);
        b.box(tx, 2.1, tz, 0.85, 0.95, 0.85, cedarBright);
        b.box(tx, 3.05, tz, 0.42, 0.75, 0.42, cedar);
      }
      // Bright Swat summer wildflower patches (pink, gold, violet) along foreground shore
      for (const [fx, fz, col] of [[-3.1, 4.9, 0xf43f5e], [-1.4, 5.0, 0xfacc15], [1.6, 5.0, 0xa855f7], [3.2, 4.9, 0xf43f5e]] as [number, number, number][]) {
        b.box(fx, 0.45, fz, 0.75, 0.28, 0.65, col);
      }
      // Three colorful wooden Swat rowboats gliding on the glassy emerald water!
      for (const [bx, bz, col] of [[-2.0, 1.4, 0xef4444], [0.8, 2.6, 0x2563eb], [2.3, 0.4, 0xf59e0b]] as [number, number, number][]) {
        b.box(bx, 0.7, bz, 1.35, 0.24, 0.52, col);
        b.box(bx, 0.94, bz, 0.65, 0.14, 0.36, 0xfef3c7);
      }
      return true;
    }

    case 'pk6derawar': {
      // Shimmering golden dunes of the Cholistan Desert
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0xe5b869);
      b.box(-4.6, 0.45, 4.2, 3.6, 0.55, 2.8, 0xd9a14a);
      const brick = 0xc68b59;
      const brickWarm = 0xb47341;
      const brickLight = 0xddb892;
      // Colossal square Derawar Desert Fortress with marching drum bastions along all 4 faces!
      b.box(-0.7, 0.45, -0.7, 7.4, 3.8, 7.4, brickWarm);
      b.box(-0.7, 1.35, -0.7, 6.0, 0.35, 6.0, 0xe7c9a9); // sunken interior desert courtyard
      // Dense ring of towering 30 m tapering cylindrical kiln-brick bastions (representing the iconic 40!)
      const bastionPositions: [number, number][] = [];
      for (let i = 0; i < 6; i++) {
        const p = -4.2 + i * 1.4;
        bastionPositions.push([p, -4.4]); // north wall
        bastionPositions.push([p, 3.0]);  // south wall
      }
      for (let j = 1; j < 5; j++) {
        const p = -4.4 + j * 1.48;
        bastionPositions.push([-4.4, p]); // west wall
        bastionPositions.push([3.0, p]);  // east wall
      }
      for (const [bx, bz] of bastionPositions) {
        b.box(bx, 0.45, bz, 1.12, 2.4, 1.12, brick);
        b.box(bx, 2.85, bz, 0.98, 1.65, 0.98, brickWarm);
        b.box(bx, 4.5, bz, 1.05, 0.32, 1.05, brickLight); // geometric brick-lattice crown
      }
      // Main southern arched fort portal
      b.box(-0.7, 0.45, 3.35, 1.7, 2.5, 0.75, 0x451a03);
      // Gleaming three-domed white marble Cholistan Royal Mosque beside the eastern gate!
      b.box(4.6, 0.45, 3.3, 3.2, 0.45, 2.6, 0xe2e8f0);
      b.box(4.6, 0.9, 3.0, 2.6, 1.55, 1.55, 0xf8fafc);
      b.box(4.6, 2.45, 3.0, 1.15, 0.95, 1.15, 0xf8fafc); // central marble dome
      b.box(3.7, 2.45, 3.0, 0.75, 0.65, 0.75, 0xf1f5f9);
      b.box(5.5, 2.45, 3.0, 0.75, 0.65, 0.75, 0xf1f5f9);
      b.box(4.6, 3.4, 3.0, 0.16, 0.48, 0.16, 0xf59e0b);
      return true;
    }

    case 'pk6makli': {
      // Sun-drenched golden-limestone Makli Hill plateau near Thatta, Sindh
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0xd4b483);
      b.box(0, 0.45, 0, 11.4, 0.45, 10.2, 0xe5cfa3);
      const sand = 0xd9a760;
      const sandLight = 0xebd09e;
      const sandDark = 0xb4803d;
      const tileCyan = 0x06b6d4;
      const tileCobalt = 0x1d4ed8;
      // Monumental Tomb of Isa Khan Tarkhan II: two-story lace-carved yellow sandstone pavilion!
      b.box(-1.6, 0.9, -1.0, 6.2, 0.6, 6.2, sandDark);
      b.box(-1.6, 1.5, -1.0, 5.2, 2.0, 5.2, sand);
      // Carved lower colonnade veranda openings
      for (const ox of [-3.2, -1.6, 0.0]) {
        b.box(ox, 1.65, 1.65, 0.85, 1.45, 0.25, 0x451a03);
      }
      b.box(-1.6, 3.5, -1.0, 5.6, 0.35, 5.6, sandLight); // carved sandstone eaves
      b.box(-1.6, 3.85, -1.0, 4.1, 1.65, 4.1, sand); // upper pillared gallery
      b.box(-1.6, 5.5, -1.0, 4.5, 0.35, 4.5, sandLight);
      // Central carved sandstone dome + 4 corner chhatri cupolas!
      b.box(-1.6, 5.85, -1.0, 2.5, 1.25, 2.5, sandLight);
      b.box(-1.6, 7.1, -1.0, 1.5, 0.72, 1.5, sand);
      b.box(-1.6, 7.82, -1.0, 0.24, 0.65, 0.24, 0xf59e0b);
      for (const [cx, cz] of [[-3.4, -2.8], [0.2, -2.8], [-3.4, 0.8], [0.2, 0.8]] as [number, number][]) {
        b.box(cx, 5.85, cz, 0.85, 0.85, 0.85, sandDark);
        b.box(cx, 6.7, cz, 0.95, 0.52, 0.95, sandLight);
      }
      // Adjacent glazed turquoise-and-cobalt Sindh Mughal domed mausoleum (right)
      b.box(3.8, 0.9, -1.4, 3.2, 2.6, 3.2, 0xc26d47);
      b.box(3.8, 1.9, 0.25, 1.4, 1.4, 0.2, tileCobalt);
      b.box(3.8, 3.5, -1.4, 2.6, 1.35, 2.6, tileCyan, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      b.box(3.8, 4.85, -1.4, 1.55, 0.7, 1.55, tileCobalt);
      // Filigree-carved open royal stone cenotaphs & chhatri canopy in foreground
      b.box(2.8, 0.9, 3.2, 2.4, 0.55, 1.8, sandLight);
      b.box(2.8, 1.45, 3.2, 1.4, 0.75, 0.9, sand);
      b.box(-2.4, 0.9, 3.6, 2.2, 1.6, 2.2, sandDark);
      b.box(-2.4, 2.5, 3.6, 1.8, 0.85, 1.8, sandLight);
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
