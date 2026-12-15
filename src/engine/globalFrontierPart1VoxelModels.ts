import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Global Frontier Part 1 (56 models):
// Antarctica, Algeria, Iran, Pakistan, Venezuela, Ukraine, French Polynesia, Latvia
export function buildGlobalFrontierPart1VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // ANTARCTICA (7)
    // ==========================================
    case 'southpole': {
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0xf8fafc); // 2,835 m Polar Ice Sheet!
      b.box(0, 0.75, 0, 8.8, 0.25, 8.8, 0xe0f2fe);
      // Iconic candy-striped red & white Ceremonial South Pole marker!
      for (let i = 0; i < 6; i++) {
        b.box(0, 1.0 + i * 0.9, 0, 0.7, 0.9, 0.7, i % 2 === 0 ? 0xef4444 : 0xf8fafc);
      }
      b.box(0, 6.4, 0, 1.45, 1.45, 1.45, 0xe2e8f0, { emissive: 0x94a3b8 }); // reflective chrome sphere!
      // Ring of colorful Antarctic Treaty flags!
      const flagColors = [0xef4444, 0x2563eb, 0xfacc15, 0x16a34a, 0x38bdf8, 0xf97316];
      for (let f = 0; f < 6; f++) {
        const ang = (f / 6) * Math.PI * 2;
        const fx = Math.cos(ang) * 3.8;
        const fz = Math.sin(ang) * 3.4;
        b.box(fx, 1.0, fz, 0.24, 3.6, 0.24, 0x94a3b8);
        b.box(fx + 0.55, 3.6, fz, 1.0, 0.75, 0.22, flagColors[f]);
      }
      // Elevated sleek Amundsen-Scott station wing behind!
      b.box(0, 1.8, -4.6, 7.6, 1.6, 2.0, 0xcbd5e1);
      return true;
    }

    case 'mcmurdo': {
      b.box(0, 0, 3.4, 13.0, 0.55, 5.0, 0x0c4a6e); // Frozen McMurdo Sound
      b.box(0, 0, -1.6, 13.0, 1.0, 7.2, 0x475569); // Ross Island volcanic rock & snow
      b.box(0, 1.0, -1.8, 12.2, 0.35, 6.2, 0xf1f5f9);
      // Bright orange & blue insulated polar research modules!
      b.box(-3.2, 1.35, -1.0, 3.8, 2.0, 2.6, 0xf97316);
      b.box(1.8, 1.35, -0.6, 3.4, 1.8, 2.4, 0x2563eb);
      // Iconic white geodesic polar satellite Radome spheres!
      b.box(-2.0, 1.35, -3.6, 2.8, 2.6, 2.8, 0xf8fafc);
      b.box(2.4, 1.35, -3.6, 2.2, 2.1, 2.2, 0xe0f2fe);
      // Crimson polar Icebreaker ship breaking sea ice in foreground!
      b.box(0.6, 0.6, 3.2, 5.6, 1.1, 1.8, 0xdc2626);
      b.box(-0.6, 1.7, 3.2, 2.2, 1.2, 1.4, 0xf8fafc);
      return true;
    }

    case 'mounterebus': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xe0f2fe); // Frozen Ross Sea base
      // Towering 3,794 m glaciated snow stratovolcano!
      for (let i = 0; i < 7; i++) {
        b.box(0, 0.65 + i * 1.15, 0, 11.2 - i * 1.25, 1.2, 10.4 - i * 1.15, i % 2 === 0 ? 0xf8fafc : 0xcbd5e1);
      }
      // Persistent glowing molten lava lake right inside the icy summit crater!
      b.box(0, 8.7, 0, 3.0, 0.5, 2.8, 0xf97316, { emissive: 0xea580c });
      b.box(0, 9.2, 0, 1.8, 0.35, 1.6, 0xfacc15, { emissive: 0xf59e0b });
      // White volcanic steam plume & frozen ice fumarole chimneys on slopes!
      b.box(0.6, 9.8, -0.4, 2.2, 1.6, 2.0, 0xf8fafc, { opacity: 0.78 });
      for (const [fx, fz] of [[-4.2, 2.4], [4.0, 2.6]]) {
        b.box(fx, 0.65, fz, 0.85, 2.8, 0.85, 0xbae6fd);
      }
      return true;
    }

    case 'emperorpenguins': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xf8fafc); // Snow Hill sea-ice shelf
      // Flat-topped cathedral tabular Antarctic iceberg behind!
      b.box(-1.2, 0.7, -3.4, 10.6, 4.8, 3.6, 0xe0f2fe);
      b.box(-1.2, 5.5, -3.4, 10.6, 0.65, 3.6, 0xf8fafc);
      b.box(2.2, 2.0, -1.55, 2.6, 2.4, 0.2, 0x38bdf8); // blue glacial ice face
      // Huddle of majestic golden-cheeked Emperor Penguins & fuzzy gray chicks!
      for (const [px, pz] of [[-3.2, 1.6], [-1.0, 2.4], [1.4, 1.8], [3.6, 2.4]]) {
        b.box(px, 0.7, pz, 1.1, 2.4, 0.95, 0x0f172a); // black tuxedo back
        b.box(px, 0.85, pz + 0.45, 0.85, 1.85, 0.2, 0xf8fafc); // white belly
        b.box(px, 2.55, pz + 0.4, 0.85, 0.4, 0.25, 0xfacc15); // golden emperor neck patch!
      }
      // Cute silver-gray fuzzy chick in front!
      b.box(0.2, 0.7, 3.4, 0.75, 1.1, 0.75, 0x94a3b8);
      return true;
    }

    case 'lemairechannel': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0f172a); // Mirror-calm dark strait water
      b.box(0, 0.6, 0, 11.8, 0.14, 10.6, 0x0369a1, { opacity: 0.75 });
      // Sheer 1,000 m twin snow-cloaked granite walls ("Una's Peaks")!
      for (const side of [-4.6, 4.6]) {
        for (let i = 0; i < 6; i++) {
          b.box(side, 0.6 + i * 1.4, -0.8, 4.2 - i * 0.42, 1.45, 9.6 - i * 0.9, i % 2 === 0 ? 0xf8fafc : 0x475569);
        }
      }
      // Red polar expedition ship gliding down the narrow strait past sapphire bergs!
      b.box(0, 0.65, 2.2, 1.6, 0.85, 4.4, 0xef4444);
      b.box(0, 1.5, 2.0, 1.3, 0.95, 2.4, 0xf8fafc);
      b.box(-1.2, 0.6, -2.6, 2.0, 2.2, 1.8, 0x38bdf8); // floating sapphire iceberg!
      return true;
    }

    case 'deceptionisland': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0c4a6e); // Port Foster flooded caldera lagoon
      // Horseshoe snow-striped black volcanic caldera rim!
      b.box(0, 0.6, -4.0, 11.8, 3.8, 2.8, 0x1e293b);
      b.box(0, 4.4, -4.0, 11.2, 0.9, 2.4, 0xf8fafc);
      b.box(-4.8, 0.6, 0, 2.4, 3.4, 8.6, 0x1e293b);
      b.box(4.8, 0.6, 0, 2.4, 3.4, 8.6, 0x1e293b);
      // Steaming black volcanic beach & rusting 1912 whale-oil tanks!
      b.box(0, 0.6, 3.4, 7.6, 0.7, 3.0, 0x0f172a);
      for (const tx of [-2.0, 0.6]) {
        b.box(tx, 1.3, 3.2, 1.6, 1.6, 1.6, 0x9a3412); // weathered whalers bay tanks
      }
      // Rising geothermal steam wisps!
      b.box(2.4, 1.6, 3.0, 1.6, 2.4, 1.2, 0xf8fafc, { opacity: 0.72 });
      return true;
    }

    case 'bloodfalls': {
      b.box(0, 0, 2.6, 13.0, 0.7, 6.6, 0x78716c); // Mars-like snow-free McMurdo Dry Valley!
      // Towering blinding-white Taylor Glacier tongue!
      b.box(0, 0.7, -2.8, 13.0, 6.8, 5.4, 0xf8fafc);
      b.box(0, 7.5, -3.2, 12.6, 1.0, 4.6, 0xe0f2fe);
      // Shocking crimson iron-oxidized Blood Falls streaking down the white ice!
      b.box(0, 0.7, 0.05, 2.8, 5.4, 0.4, 0xdc2626);
      b.box(0.6, 0.7, 0.35, 1.4, 4.8, 0.25, 0x991b1b);
      b.box(0, 0.7, 1.8, 5.2, 0.22, 3.0, 0xb91c1c); // crimson frozen brine fan below!
      return true;
    }

    // ==========================================
    // ALGERIA (7)
    // ==========================================
    case 'tassilinajjer': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xf59e0b); // Blazing golden-red Saharan dunes
      // Monumental natural wind-carved sandstone Arch of Aloba!
      b.box(-3.6, 0.65, -0.4, 2.6, 6.4, 3.0, 0xc2410c);
      b.box(3.6, 0.65, -0.4, 2.6, 6.4, 3.0, 0xc2410c);
      b.box(0, 6.4, -0.4, 9.6, 1.9, 2.6, 0xea580c); // sweeping natural stone bridge!
      b.box(0, 8.3, -0.4, 7.2, 0.9, 2.2, 0xd97706);
      // Prehistoric stone rock-art tablet & desert camel in foreground
      b.box(-3.8, 0.65, 3.6, 2.4, 2.2, 1.0, 0x9a3412);
      b.box(2.6, 0.65, 3.4, 1.4, 1.3, 0.7, 0x78350f);
      return true;
    }

    case 'constantinebridges': {
      // Sheer split limestone plateau flanking the dizzying 200 m Rhumel Gorge!
      b.box(-4.2, 0, 0, 4.6, 6.8, 11.4, 0xd6cfc2);
      b.box(4.2, 0, 0, 4.6, 6.8, 11.4, 0xd6cfc2);
      b.box(0, 0, 0, 4.0, 0.6, 11.4, 0x0284c7); // Deep Rhumel River far below!
      // Pastel sunlit Constantine old-town homes perched on both cliff edges!
      for (const [hx, hz, hc] of [[-4.4, -2.6, 0xfef3c7], [-4.2, 2.8, 0xf8fafc], [4.4, -2.4, 0xfde68a], [4.2, 2.6, 0xfecaca]]) {
        b.box(hx, 6.8, hz, 2.8, 2.0, 2.8, hc);
        b.box(hx, 8.8, hz, 3.0, 0.55, 3.0, 0xc2410c);
      }
      // Iconic 175 m-high 1912 Sidi M'Cid Suspension Bridge!
      b.box(0, 6.6, 0, 7.6, 0.45, 1.6, 0x64748b);
      b.box(-2.4, 6.8, 0, 0.6, 3.4, 1.8, 0xe2e8f0); // twin stone suspension portals!
      b.box(2.4, 6.8, 0, 0.6, 3.4, 1.8, 0xe2e8f0);
      b.box(0, 9.2, -0.75, 4.8, 0.22, 0.2, 0x94a3b8);
      b.box(0, 9.2, 0.75, 4.8, 0.22, 0.2, 0x94a3b8);
      return true;
    }

    case 'timgad': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xe7d3b0); // Paved Roman Decumanus grid
      // Monumental 12 m Triple-Arched Triumphal Arch of Trajan!
      b.box(-3.6, 0.65, -0.8, 1.6, 5.2, 2.2, 0xd6a674);
      b.box(-1.2, 0.65, -0.8, 1.2, 5.2, 2.2, 0xd6a674);
      b.box(1.2, 0.65, -0.8, 1.2, 5.2, 2.2, 0xd6a674);
      b.box(3.6, 0.65, -0.8, 1.6, 5.2, 2.2, 0xd6a674);
      b.box(0, 5.85, -0.8, 9.0, 2.2, 2.4, 0xc89563); // sculpted Roman attic!
      b.box(0, 8.05, -0.8, 5.2, 0.9, 2.0, 0xe7c39c);
      // Row of fluted Corinthian forum columns in foreground!
      for (const cx of [-4.2, -2.0, 2.0, 4.2]) {
        b.box(cx, 0.65, 3.4, 0.65, 3.8, 0.65, 0xe7d3b0);
      }
      return true;
    }

    case 'algierscasbah': {
      b.box(0, 0, 3.8, 13.0, 0.55, 4.2, 0x0284c7); // Sapphire Bay of Algiers
      // Cascading whitewashed Casbah stair-stepped hillside homes!
      for (let row = 0; row < 4; row++) {
        for (let col = -4.2; col <= 4.2; col += 2.8) {
          const y = 0.6 + row * 1.5;
          const z = 1.0 - row * 1.65;
          b.box(col, y, z, 2.4, 1.6, 1.9, 0xf8fafc);
          b.box(col, y + 0.4, z + 1.0, 0.65, 0.9, 0.14, 0x2563eb); // cobalt Moorish doors!
        }
      }
      // Twin-minaret Ketchaoua Mosque dome anchoring the waterfront!
      b.box(0, 0.6, 1.8, 3.4, 2.6, 2.4, 0xf8fafc);
      b.box(0, 3.2, 1.8, 2.2, 1.2, 2.2, 0xe2e8f0);
      b.box(-1.8, 0.6, 2.4, 0.75, 4.8, 0.75, 0xf1f5f9);
      b.box(1.8, 0.6, 2.4, 0.75, 4.8, 0.75, 0xf1f5f9);
      return true;
    }

    case 'mzabvalley': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706); // Rocky Saharan valley
      // Lush date palm oasis fringe at front
      for (const px of [-4.2, 0, 4.2]) {
        b.box(px, 0.65, 4.2, 0.4, 2.0, 0.4, 0x78350f);
        b.box(px, 2.65, 4.2, 1.8, 0.8, 1.8, 0x15803d);
      }
      // Spiral pastel cubic M'Zab desert town climbing the mound!
      const colors = [0xfef3c7, 0xfdba74, 0xbae6fd, 0xfde68a];
      for (let tier = 0; tier < 3; tier++) {
        b.box(0, 0.65 + tier * 1.4, -0.6, 9.2 - tier * 2.2, 1.45, 7.6 - tier * 1.8, colors[tier]);
      }
      // Iconic tapered 11th-century earthen pyramid minaret at the apex!
      for (let i = 0; i < 5; i++) {
        b.box(0, 4.9 + i * 1.0, -0.6, 2.6 - i * 0.38, 1.05, 2.6 - i * 0.38, 0xf5ecd8);
      }
      return true;
    }

    case 'hoggarassekrem': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xb45309); // Deep southern Sahara plateau
      // Jagged dark basalt volcanic plugs of Hoggar glowing at sunrise!
      const spires: [number, number, number, number][] = [[-4.0, -2.4, 2.8, 7.2], [-0.4, -3.2, 3.4, 8.8], [3.6, -2.2, 2.6, 6.8]];
      for (const [sx, sz, sw, sh] of spires) {
        for (let i = 0; i < 5; i++) {
          b.box(sx, 0.65 + i * (sh / 5), sz, sw - i * 0.45, sh / 5 + 0.1, 2.8 - i * 0.42, i >= 3 ? 0x1e293b : 0x44403c);
        }
      }
      // Glowing crimson Saharan sunrise disc behind spires!
      b.box(1.8, 6.8, -4.4, 2.6, 2.6, 0.4, 0xf97316, { emissive: 0xea580c });
      // Historic 1911 dry-stone Assekrem Hermitage on foreground ridge!
      b.box(2.2, 0.65, 2.8, 3.2, 1.8, 2.4, 0x78716c);
      return true;
    }

    case 'oransantacruz': {
      b.box(0, 0, 3.6, 13.0, 0.55, 4.6, 0x0284c7); // Sparkling Bay of Oran
      // Steep 400 m Mount Murdjadjo coastal ridge!
      b.box(0, 0, -1.8, 12.6, 3.6, 7.0, 0x64748b);
      b.box(-2.4, 3.6, -2.0, 5.8, 2.4, 4.2, 0xd6cfc2); // Santa Cruz stone bastions!
      // Gleaming white Notre-Dame Sanctuary Tower overlooking the sea!
      b.box(2.2, 3.6, -1.6, 3.2, 3.0, 3.2, 0xf8fafc);
      b.box(2.2, 6.6, -1.6, 1.6, 3.0, 1.6, 0xf8fafc);
      b.box(2.2, 9.6, -1.6, 0.7, 1.2, 0.7, 0xfacc15, { emissive: 0xd97706 });
      return true;
    }

    // ==========================================
    // IRAN (7)
    // ==========================================
    case 'persepolis': {
      b.box(0, 0, 0, 13.0, 1.2, 11.8, 0xd6c3a1); // Grand Achaemenid stone terrace
      b.box(0, 0, 5.2, 5.4, 1.0, 1.6, 0xe7d3b0); // Double ceremonial staircase
      // Colossal Gate of All Nations with Winged Bull Lamassu pillars!
      b.box(-3.6, 1.2, 1.2, 1.8, 5.4, 2.4, 0xc8b28d);
      b.box(-0.6, 1.2, 1.2, 1.8, 5.4, 2.4, 0xc8b28d);
      b.box(-2.1, 6.6, 1.2, 5.2, 1.2, 2.2, 0xb89f74);
      // Soaring 20 m fluted Apadana Hall limestone columns!
      for (const [cx, cz, ch] of [[2.6, -2.4, 7.6], [4.6, -2.4, 6.8], [2.6, 0.8, 7.4], [4.6, 0.8, 5.6], [-2.2, -3.0, 7.2]]) {
        b.box(cx, 1.2, cz, 0.85, ch, 0.85, 0xe7d3b0);
        b.box(cx, 1.2 + ch, cz, 1.45, 0.65, 1.0, 0xc8b28d); // double-bull capital!
      }
      return true;
    }

    case 'naqshejahan': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xe7d3b0); // Royal Safavid Square
      b.box(0, 0.6, 2.6, 4.4, 0.22, 6.4, 0x06b6d4); // Grand central reflecting pool!
      // Breathtaking Azure-Tiled Shah Mosque portal & dome!
      b.box(0, 0.6, -2.6, 9.6, 3.8, 4.8, 0x0369a1);
      b.box(0, 0.6, -0.2, 4.8, 5.8, 1.2, 0x0284c7); // soaring tiled pishtaq arch!
      b.box(0, 0.6, 0.45, 2.6, 4.0, 0.25, 0x1e3a8a);
      // Double-layered turquoise bulbous dome!
      b.box(0, 4.4, -3.0, 4.2, 3.4, 4.2, 0x06b6d4);
      b.box(0, 7.8, -3.0, 2.4, 1.2, 2.4, 0x22d3ee);
      b.box(0, 9.0, -3.0, 0.35, 1.2, 0.35, 0xfacc15);
      // Twin turquoise minarets framing the portal!
      for (const mx of [-2.8, 2.8]) {
        b.box(mx, 0.6, 0.0, 0.9, 7.8, 0.9, 0x0284c7);
        b.box(mx, 8.4, 0.0, 1.1, 0.6, 1.1, 0xfacc15);
      }
      return true;
    }

    case 'pinkmosque': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x9f1239); // Hand-woven crimson Persian carpet floor
      // Kaleidoscope stained-glass rainbow light patches glowing on the carpet!
      const rainbow = [0xec4899, 0xfacc15, 0x22c55e, 0x38bdf8, 0xa855f7];
      for (let i = 0; i < 5; i++) {
        b.box(-4.0 + i * 2.0, 0.65, 2.4, 1.6, 0.14, 4.2, rainbow[i], { emissive: rainbow[i] });
      }
      // Rose-pink glazed Qajar tiled vaulted prayer hall & spiral columns!
      b.box(0, 0.65, -3.4, 11.6, 5.8, 3.0, 0xf472b6);
      b.box(0, 6.45, -3.4, 10.6, 1.4, 2.6, 0xec4899);
      for (const wx of [-3.6, 0, 3.6]) {
        b.box(wx, 1.4, -1.85, 2.2, 4.2, 0.25, 0x38bdf8, { emissive: 0xec4899 }); // luminous stained-glass arches!
      }
      for (const cx of [-4.4, -1.6, 1.6, 4.4]) {
        b.box(cx, 0.65, 0.6, 0.75, 5.6, 0.75, 0xfde68a); // carved spiral columns!
      }
      return true;
    }

    case 'azaditower': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Circular Azadi Square park
      b.box(0, 0.65, 0, 9.6, 0.35, 9.6, 0xe2e8f0);
      // Iconic 45 m Inverted-Y White Isfahan Marble Arch!
      b.box(-3.6, 1.0, 0, 2.4, 5.2, 3.4, 0xf8fafc);
      b.box(3.6, 1.0, 0, 2.4, 5.2, 3.4, 0xf8fafc);
      b.box(-2.4, 5.2, 0, 2.4, 2.2, 3.2, 0xf1f5f9);
      b.box(2.4, 5.2, 0, 2.4, 2.2, 3.2, 0xf1f5f9);
      b.box(0, 6.6, 0, 6.6, 2.2, 3.2, 0xf8fafc); // sweeping central vault!
      b.box(0, 8.8, 0, 3.2, 2.2, 2.8, 0xf1f5f9); // crowning tower!
      b.box(0, 6.1, 0, 4.2, 0.45, 3.3, 0x06b6d4, { emissive: 0x0284c7 }); // turquoise glazed vault ribs!
      return true;
    }

    case 'yazdwindcatchers': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6a674); // Golden earthen Yazd courtyard
      // Symmetrical three-tier arched Amir Chakhmaq desert facade!
      b.box(0, 0.65, -2.6, 10.6, 4.4, 2.8, 0xc89563);
      for (const ax of [-3.6, -1.2, 1.2, 3.6]) {
        b.box(ax, 1.2, -1.15, 1.6, 1.6, 0.25, 0x78350f);
        b.box(ax, 3.2, -1.15, 1.6, 1.4, 0.25, 0x78350f);
      }
      // Iconic towering mudbrick Windcatchers (Badgirs) & twin minarets!
      b.box(-3.6, 0.65, 2.2, 2.4, 7.6, 2.4, 0xd6a674); // 33.8 m badgir tower!
      b.box(-3.6, 6.0, 3.45, 1.8, 1.8, 0.2, 0x78350f); // vertical breeze-catcher vents!
      b.box(3.4, 0.65, 2.0, 2.0, 5.8, 2.0, 0xe7c39c);
      b.box(-1.6, 5.05, -2.6, 0.9, 3.8, 0.9, 0x0284c7);
      b.box(1.6, 5.05, -2.6, 0.9, 3.8, 0.9, 0x0284c7);
      return true;
    }

    case 'mountdamavand': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a); // Green Lar Valley foothills
      // Blooming crimson spring wild-poppy meadow!
      for (const [px, pz] of [[-4.0, 3.4], [-1.8, 4.2], [1.2, 3.8], [3.8, 3.2], [-2.8, 2.2], [2.6, 2.4]]) {
        b.box(px, 0.65, pz, 1.2, 0.35, 1.2, 0xef4444);
      }
      // Symmetrical 5,610 m snow-coned Mount Damavand volcano!
      for (let i = 0; i < 7; i++) {
        b.box(0, 0.65 + i * 1.35, -1.6, 11.2 - i * 1.45, 1.4, 7.6 - i * 0.95, i >= 3 ? 0xf8fafc : 0x64748b);
      }
      return true;
    }

    case 'qeshmstars': {
      b.box(0, 0, 3.6, 13.0, 0.55, 4.6, 0xdc2626); // Famous ruby-red Hormuz surf!
      b.box(0, 0, -1.6, 13.0, 0.85, 7.2, 0xf59e0b); // Striped desert floor
      // Technicolor striped mineral cliffs of Hormuz + Stars Valley sandstone needles!
      const stripeColors = [0xb91c1c, 0xf59e0b, 0xfef3c7, 0x94a3b8, 0xd97706];
      for (let i = 0; i < 5; i++) {
        b.box(2.4, 0.85 + i * 1.15, -2.4, 6.8 - i * 0.8, 1.2, 4.6 - i * 0.5, stripeColors[i]);
      }
      // Sculpted sandstone Stars Valley pillars on left!
      for (const [sx, sh] of [[-4.2, 6.6], [-2.2, 5.2]]) {
        b.box(sx, 0.85, -1.6, 1.8, sh, 1.8, 0xd6a674);
        b.box(sx, 0.85 + sh, -1.6, 2.2, 0.7, 2.2, 0xe7c39c);
      }
      return true;
    }

    // ==========================================
    // PAKISTAN (7)
    // ==========================================
    case 'badshahimosque': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6a674); // Grand red-brick Lahore courtyard
      // Red sandstone Mughal sanctuary inlaid with white marble trim!
      b.box(0, 0.65, -2.4, 9.8, 4.2, 4.4, 0xb91c1c);
      b.box(0, 0.65, -0.1, 3.8, 5.2, 0.6, 0x991b1b); // central grand pishtaq arch!
      b.box(0, 0.65, 0.25, 2.0, 3.4, 0.2, 0x450a0a);
      // Three luminous white marble Mughal onion domes!
      b.box(0, 4.85, -2.4, 3.4, 2.8, 3.4, 0xf8fafc);
      b.box(0, 7.65, -2.4, 1.6, 1.0, 1.6, 0xf8fafc);
      b.box(0, 8.65, -2.4, 0.3, 1.0, 0.3, 0xfacc15);
      for (const dx of [-3.4, 3.4]) {
        b.box(dx, 4.85, -2.4, 2.2, 2.0, 2.2, 0xf8fafc);
      }
      // Four soaring 53.8 m corner octagonal red sandstone minarets!
      b.corners(5.0, 0.65, 1.15, 7.4, 1.15, 0xb91c1c);
      b.corners(5.0, 8.05, 1.3, 0.9, 1.3, 0xf8fafc);
      return true;
    }

    case 'faisalmosque': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xe2e8f0); // White marble terrace facing Margalla Hills
      b.box(0, 0.65, 4.2, 8.2, 0.2, 2.2, 0x38bdf8); // Reflecting pools
      // Iconic angular white-marble Bedouin-Tent Prayer Hall (zero domes!)
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.65 + i * 0.95, -0.8, 8.2 - i * 1.15, 1.0, 7.4 - i * 1.05, 0xf8fafc);
      }
      b.box(0, 6.35, -0.8, 1.2, 0.9, 1.2, 0xfacc15);
      // Four soaring 88 m needle-sharp pencil minarets!
      b.corners(4.4, 0.65, 0.72, 9.4, 0.72, 0xf8fafc);
      b.corners(4.4, 10.05, 0.4, 1.0, 0.4, 0xfacc15);
      return true;
    }

    case 'hunzavalley': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Terraced emerald Hunza valley
      // Towering 7,788 m snow-clad Rakaposhi & Ultar Sar backdrop!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.65 + i * 1.4, -3.6, 12.2 - i * 1.65, 1.45, 4.4 - i * 0.52, i >= 2 ? 0xf8fafc : 0x475569);
      }
      // 700-year-old whitewashed Tibetan-style Baltit Fort perched on rock spur!
      b.box(0, 0.65, 0.4, 6.2, 2.2, 3.4, 0x64748b);
      b.box(0, 2.85, 0.4, 5.4, 2.6, 2.8, 0xf8fafc);
      b.box(0, 4.2, 1.85, 4.4, 0.65, 0.2, 0x78350f); // carved dark timber balconies!
      // Blooming spring pink apricot orchards in foreground!
      for (const [tx, tz] of [[-4.0, 3.4], [-1.6, 4.0], [1.8, 3.8], [4.2, 3.2]]) {
        b.box(tx, 0.65, tz, 0.35, 1.2, 0.35, 0x78350f);
        b.box(tx, 1.85, tz, 1.6, 1.1, 1.6, 0xf9a8d4);
      }
      return true;
    }

    case 'k2peak': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xcbd5e1); // Vast Baltoro Glacier ice & moraine
      // Unmistakable razor-steep 8,611 m K2 Pyramid Giant!
      for (let i = 0; i < 8; i++) {
        b.box(0, 0.65 + i * 1.25, -1.0, 10.6 - i * 1.25, 1.3, 8.8 - i * 1.0, i % 2 === 0 ? 0xf8fafc : 0x475569);
      }
      // Wind-blown summit snow banner!
      b.box(2.2, 9.8, -1.0, 3.6, 0.55, 0.6, 0xf8fafc, { opacity: 0.78 });
      // Bright yellow Concordia expedition tents below!
      for (const tx of [-2.4, 0.4, 3.0]) {
        b.box(tx, 0.65, 4.0, 1.2, 0.85, 1.2, 0xfacc15);
      }
      return true;
    }

    case 'mohenjodaro': {
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0xd6a674); // 2500 BCE baked-brick Indus grid
      // Sunken waterproof bitumen Great Bath in foreground!
      b.box(1.8, 0.75, 2.2, 5.6, 0.55, 4.6, 0xb45309);
      b.box(1.8, 1.1, 2.2, 4.2, 0.3, 3.2, 0x0284c7); // sacred Great Bath water!
      // Ancient baked-brick citadel mound & crowning rounded Buddhist Stupa!
      b.box(-2.8, 0.75, -2.0, 6.2, 2.6, 5.4, 0xc2410c);
      b.box(-2.8, 3.35, -2.0, 3.8, 2.2, 3.8, 0xb45309);
      b.box(-2.8, 5.55, -2.0, 2.8, 2.2, 2.8, 0xd97706); // iconic brick stupa drum!
      b.box(-2.8, 7.75, -2.0, 1.8, 1.0, 1.8, 0xe7c39c);
      return true;
    }

    case 'fairymeadows': {
      b.box(0, 0, 2.0, 13.0, 0.65, 7.8, 0x22c55e); // Lush 3,300 m green plateau
      b.box(-1.6, 0.65, 3.2, 4.6, 0.22, 3.0, 0x38bdf8); // Glassy alpine reflection pond!
      // Towering 8,126 m Nanga Parbat Himalayan snow wall behind!
      for (let i = 0; i < 7; i++) {
        b.box(0, 0.65 + i * 1.3, -3.2, 12.4 - i * 1.4, 1.35, 4.4 - i * 0.45, i >= 2 ? 0xf8fafc : 0x475569);
      }
      // Cozy wooden pine cabins & tall spruce trees!
      b.box(3.2, 0.65, 2.2, 2.6, 1.7, 2.2, 0x92400e);
      b.box(3.2, 2.35, 2.2, 3.0, 0.9, 2.6, 0x78350f);
      for (const [px, pz] of [[-4.8, 1.4], [-4.0, 3.8], [5.0, 0.8]]) {
        b.box(px, 0.65, pz, 1.1, 2.6, 1.1, 0x14532d);
      }
      return true;
    }

    case 'attabadlake': {
      b.box(0, 0, 2.0, 13.0, 0.6, 8.0, 0x06b6d4); // Unbelievable electric-cyan lake!
      b.box(0, 0.6, 2.2, 11.6, 0.16, 6.4, 0x22d3ee, { opacity: 0.78 });
      // Sawtooth snow-dusted Passu Cones ("Cathedral Peaks") behind!
      for (const [cx, ch] of [[-4.2, 6.8], [-1.4, 8.2], [1.6, 7.6], [4.4, 6.4]]) {
        for (let i = 0; i < 5; i++) {
          b.box(cx, 0.6 + i * (ch / 5), -3.2, 3.0 - i * 0.52, ch / 5 + 0.1, 3.4 - i * 0.5, i >= 3 ? 0xf8fafc : 0x78716c);
        }
      }
      // Painted colorful Hunza boat gliding across electric-cyan waters!
      b.box(0.6, 0.65, 3.0, 3.4, 0.65, 1.1, 0xef4444);
      b.box(0.6, 1.3, 3.0, 1.6, 0.45, 0.9, 0xfacc15);
      return true;
    }

    // ==========================================
    // VENEZUELA (7)
    // ==========================================
    case 'angelfalls': {
      b.box(0, 0, 2.8, 13.0, 0.65, 6.2, 0x15803d); // Emerald Canaima jungle canopy
      b.box(0, 0.65, 3.6, 4.4, 0.25, 3.6, 0x0284c7); // Churún jungle river
      // Colossal sheer terracotta-pink Auyán-tepui cliff!
      b.box(0, 0.65, -2.6, 11.4, 8.8, 5.2, 0xc2410c);
      b.box(0, 9.45, -2.6, 11.8, 0.75, 5.4, 0x15803d); // lush flat tepui top!
      // World's tallest 979 m uninterrupted silver-white water plume!
      b.box(0, 1.0, 0.2, 1.6, 8.6, 0.55, 0xe0f2fe);
      b.box(0, 0.9, 1.2, 4.2, 1.2, 2.2, 0xf8fafc, { opacity: 0.78 }); // swirling mist cloud!
      return true;
    }

    case 'mountroraima': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a); // Rolling emerald Gran Sabana
      // Sloped jungle talus base
      b.box(0, 0.65, 0, 10.6, 2.2, 8.6, 0x15803d);
      // Iconic sheer vertical battleship-prow Mount Roraima Tepui!
      b.box(0, 2.85, 0, 8.8, 4.8, 6.2, 0xb45309);
      b.box(0, 7.65, 0, 9.0, 0.65, 6.4, 0x44403c); // dark Precambrian quartzite tabletop!
      b.box(-1.6, 8.3, 0, 2.4, 0.25, 2.0, 0x38bdf8); // quartz crystal pool on top!
      // Ring of fluffy white clouds hugging the sheer vertical cliffs!
      b.box(-4.6, 5.0, 2.2, 3.2, 0.9, 2.6, 0xf8fafc, { opacity: 0.76 });
      b.box(4.6, 4.6, -1.8, 3.4, 0.9, 2.8, 0xf8fafc, { opacity: 0.76 });
      return true;
    }

    case 'losroques': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Neon turquoise Caribbean flats
      b.box(0, 0.55, 0, 11.8, 0.16, 10.6, 0x22d3ee, { opacity: 0.75 });
      // Dazzling Cayo de Agua double-sided white sandbar linking twin palm islets!
      b.box(-3.8, 0.55, -1.6, 3.6, 0.7, 3.6, 0xf8fafc);
      b.box(3.8, 0.55, 1.6, 3.6, 0.7, 3.6, 0xf8fafc);
      b.box(0, 0.55, 0, 6.2, 0.5, 1.5, 0xfef3c7); // narrow white sand bridge!
      // Pastel Gran Roque posada & white sailboat!
      b.box(-3.8, 1.25, -1.6, 2.0, 1.4, 1.8, 0xf472b6);
      b.box(3.8, 1.25, 1.6, 0.4, 2.8, 0.4, 0x78350f);
      b.box(3.8, 4.05, 1.6, 2.2, 0.8, 2.2, 0x16a34a);
      b.box(-2.4, 0.65, 3.4, 2.4, 0.5, 1.0, 0xf8fafc);
      b.box(-2.4, 1.15, 3.4, 0.2, 2.6, 1.4, 0xf8fafc);
      return true;
    }

    case 'catatumbo': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0f172a); // Midnight Lake Maracaibo
      // Colorful wooden Palafito stilt houses over the water!
      for (const [px, pz, pc] of [[-3.4, 2.4, 0xf59e0b], [3.2, 2.2, 0x38bdf8]]) {
        b.box(px, 0.6, pz, 0.35, 1.4, 0.35, 0x78350f);
        b.box(px, 2.0, pz, 2.4, 1.6, 2.2, pc);
        b.box(px, 3.6, pz, 2.7, 0.65, 2.5, 0xc2410c);
      }
      // Towering glowing violet storm cloud bank & jagged electric Catatumbo bolts!
      b.box(0, 7.6, -1.8, 9.8, 2.2, 4.4, 0x4c1d95, { emissive: 0x6d28d9 });
      b.box(-1.6, 3.2, -1.2, 0.45, 4.6, 0.45, 0xe879f9, { emissive: 0xc026d3 });
      b.box(1.8, 2.2, -0.8, 0.45, 5.6, 0.45, 0xfef08a, { emissive: 0xfacc15 });
      return true;
    }

    case 'meridacablecar': {
      // Towering 4,765 m snow-dusted Andean Pico Espejo summit!
      for (let i = 0; i < 6; i++) {
        b.box(1.8, 0.6 + i * 1.45, -2.4, 9.6 - i * 1.35, 1.5, 5.4 - i * 0.65, i >= 3 ? 0xf8fafc : 0x15803d);
      }
      b.box(0, 0, 2.6, 13.0, 0.65, 5.8, 0x166534); // Cloud forest valley below
      // Steel cable pylon & sleek red-and-glass Mukumbarí Gondola ascending!
      b.box(-3.8, 0.65, 2.2, 0.55, 4.6, 0.55, 0x94a3b8);
      b.box(1.6, 8.8, -2.2, 2.6, 1.2, 2.0, 0xe2e8f0); // Pico Espejo summit station
      b.box(-1.0, 5.4, 0.4, 1.8, 1.35, 1.35, 0xef4444); // red aerial tramway cabin!
      b.box(-1.0, 5.75, 1.1, 1.2, 0.65, 0.14, 0xbae6fd);
      return true;
    }

    case 'medanoscoro': {
      b.box(0, 0, 4.0, 13.0, 0.55, 3.8, 0x06b6d4); // Caribbean shoreline edge
      // Sweeping 40 m Sahara-like golden Médanos dunes!
      for (let i = 0; i < 5; i++) {
        b.box(1.2, 0.55 + i * 1.2, -1.6 - i * 0.25, 11.4 - i * 1.2, 1.25, 6.4 - i * 0.9, i % 2 === 0 ? 0xf59e0b : 0xfbbf24);
      }
      // Colorful UNESCO Colonial Coro earthen facade in foreground!
      b.box(-3.6, 0.6, 1.4, 3.4, 2.2, 2.4, 0xfef08a);
      b.box(-3.6, 2.8, 1.4, 3.7, 0.65, 2.7, 0xc2410c);
      return true;
    }

    case 'canaimalagoon': {
      b.box(0, 0, 2.2, 13.0, 0.6, 7.6, 0xb45309); // Tannin-amber Canaima lagoon water
      b.box(0, 0.6, 3.8, 12.6, 0.45, 3.0, 0xfecdd3); // Powdery rose-tinted palm beach!
      // Sheer cliff & roaring walk-behind Salto El Sapo water curtain!
      b.box(0, 0.6, -2.6, 12.2, 5.4, 4.6, 0x9a3412);
      b.box(0, 6.0, -2.6, 12.2, 0.7, 4.6, 0x15803d);
      b.box(0, 0.65, -0.1, 9.6, 5.4, 0.55, 0xe0f2fe, { opacity: 0.88 }); // wide roaring curtain!
      // Swaying palms on rose beach
      for (const px of [-4.2, 4.2]) {
        b.box(px, 1.05, 4.0, 0.4, 2.8, 0.4, 0x78350f);
        b.box(px, 3.85, 4.0, 2.0, 0.75, 2.0, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // UKRAINE (7)
    // ==========================================
    case 'kyivsophia': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Emerald Kyiv Dnieper hills
      // 1037 St. Sophia Cathedral with emerald-and-gold Ukrainian Baroque domes!
      b.box(-2.2, 0.65, 0.4, 6.4, 3.8, 5.2, 0xf8fafc);
      b.box(-2.2, 4.45, 0.4, 6.6, 0.8, 5.4, 0x15803d); // emerald roof
      for (const [dx, dz, dh] of [[-2.2, 0.4, 2.4], [-4.2, -1.0, 1.7], [-0.2, -1.0, 1.7], [-4.2, 1.8, 1.7], [-0.2, 1.8, 1.7]]) {
        b.box(dx, 5.25, dz, 1.4, dh, 1.4, 0xfacc15, { emissive: 0xd97706 }); // golden pear domes!
      }
      // 102 m gleaming stainless-steel Motherland Monument lifting sword & trident shield!
      b.box(3.8, 0.65, -1.4, 2.8, 2.2, 2.8, 0x94a3b8);
      b.box(3.8, 2.85, -1.4, 1.4, 4.8, 1.4, 0xe2e8f0);
      b.box(5.0, 6.2, -1.4, 0.3, 3.8, 0.3, 0xf8fafc); // raised sword!
      b.box(2.5, 6.4, -1.4, 1.1, 1.6, 0.4, 0xfacc15, { emissive: 0xd97706 }); // Tryzub shield!
      return true;
    }

    case 'lvivoldtown': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b); // Cobblestone Rynok Square
      // Iconic 65 m Lviv Ratusha Town Hall clock tower!
      b.box(0, 0.65, -0.8, 5.2, 3.4, 4.6, 0xf5ecd8);
      b.box(0, 4.05, -0.8, 2.2, 5.4, 2.2, 0xe7d3b0);
      b.box(0, 9.45, -0.8, 2.5, 1.0, 2.5, 0x0d9488);
      // Colorful Renaissance merchant guildhouses & vintage tram!
      for (const [hx, hc] of [[-4.4, 0xfecaca], [4.4, 0xfef08a]]) {
        b.box(hx, 0.65, 0.2, 2.8, 3.6, 3.2, hc);
        b.box(hx, 4.25, 0.2, 3.0, 0.85, 3.4, 0xc2410c);
      }
      b.box(0, 0.65, 3.8, 3.6, 1.3, 1.2, 0xfacc15); // classic Lviv streetcar!
      return true;
    }

    case 'kamianetscastle': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Horseshoe Smotrych River Canyon
      b.box(0, 0.6, -1.0, 9.2, 2.2, 6.8, 0x64748b); // Sheer rocky limestone peninsula!
      // Storybook stone fortress walls & conical terracotta-roofed watchtowers!
      b.box(0, 2.8, -1.0, 7.4, 2.6, 5.2, 0xd6cfc2);
      for (const [tx, tz, th] of [[-3.8, -3.4, 3.8], [3.8, -3.4, 4.2], [-3.8, 1.6, 3.4], [3.8, 1.6, 3.6], [0, -3.6, 4.6]]) {
        b.box(tx, 2.8, tz, 1.6, th, 1.6, 0xe7e5e4);
        b.box(tx, 2.8 + th, tz, 1.85, 1.6, 1.85, 0xb91c1c); // conical red tower roofs!
      }
      // Medieval stone bridge crossing the river gorge!
      b.box(0, 2.4, 4.0, 1.8, 0.5, 4.4, 0xd6cfc2);
      return true;
    }

    case 'pechersklavra': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Wooded Dnieper hill
      // Dormition Cathedral white baroque facade & golden cupolas!
      b.box(-2.4, 0.65, 0, 6.0, 4.2, 5.4, 0xf8fafc);
      for (const [dx, dz] of [[-2.4, 0], [-4.2, -1.4], [-0.6, -1.4], [-4.2, 1.4], [-0.6, 1.4]]) {
        b.box(dx, 4.85, dz, 1.5, 2.0, 1.5, 0xfacc15, { emissive: 0xd97706 });
      }
      // Iconic 96.5 m four-tiered Great Lavra Golden Bell Tower!
      b.box(3.6, 0.65, 0, 3.0, 2.6, 3.0, 0xf8fafc);
      b.box(3.6, 3.25, 0, 2.4, 2.4, 2.4, 0xf1f5f9);
      b.box(3.6, 5.65, 0, 1.8, 2.2, 1.8, 0xf8fafc);
      b.box(3.6, 7.85, 0, 2.0, 2.2, 2.0, 0xfacc15, { emissive: 0xd97706 }); // gleaming golden cupola!
      return true;
    }

    case 'odesastairs': {
      b.box(0, 0, 4.4, 13.0, 0.55, 3.0, 0x0284c7); // Black Sea harbor edge
      // Forced-perspective 192 Potemkin Stairs sweeping upward!
      for (let s = 0; s < 6; s++) {
        b.box(0, 0.55 + s * 0.65, 2.6 - s * 0.85, 8.6 - s * 0.75, 0.7, 1.0, s % 2 === 0 ? 0xd6d3d1 : 0xe7e5e4);
      }
      // Ornate gilded Viennese-Baroque Odesa Opera Theatre crowning the top!
      b.box(0, 4.45, -3.4, 9.2, 3.0, 3.6, 0xf5ecd8);
      b.box(0, 7.45, -3.4, 4.6, 1.8, 3.0, 0x0d9488); // patina opera dome!
      return true;
    }

    case 'chernivtsipalace': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Manicured university gardens
      // Carved red-terracotta brick "Ukrainian Hogwarts" U-shaped palace!
      b.box(0, 0.65, -2.2, 10.6, 4.2, 3.8, 0xb91c1c);
      b.box(-4.4, 0.65, 1.6, 2.6, 3.4, 4.2, 0xc2410c);
      b.box(4.4, 0.65, 1.6, 2.6, 3.4, 4.2, 0xc2410c);
      // Patterned folk-embroidery glazed ceramic roofs!
      for (let r = -4.0; r <= 4.0; r += 2.0) {
        b.box(r, 4.85, -2.2, 1.95, 1.4, 3.9, Math.abs(r) === 2.0 ? 0x15803d : 0xfacc15);
      }
      // Central Byzantine-Moorish clock spire!
      b.box(0, 4.85, -2.2, 2.4, 4.0, 2.4, 0x991b1b);
      b.box(0, 8.85, -2.2, 1.8, 1.4, 1.8, 0x0d9488);
      return true;
    }

    case 'tunneloflove': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d); // Lush woodland floor
      // Single timber-and-steel forest railway track receding into the green arch!
      b.box(0, 0.65, 0, 2.4, 0.2, 11.4, 0x78350f);
      b.box(-0.75, 0.85, 0, 0.16, 0.14, 11.4, 0x94a3b8);
      b.box(0.75, 0.85, 0, 0.16, 0.14, 11.4, 0x94a3b8);
      // Perfectly train-trimmed living emerald branch cathedral arching overhead!
      for (let z = -4.2; z <= 4.2; z += 1.6) {
        b.box(-3.6, 0.65, z, 2.8, 5.2, 1.55, 0x15803d);
        b.box(3.6, 0.65, z, 2.8, 5.2, 1.55, 0x15803d);
        b.box(0, 5.4, z, 8.6, 1.8, 1.55, z % 3.2 === 0 ? 0x22c55e : 0x16a34a);
      }
      b.box(0, 2.6, -5.2, 3.0, 3.0, 0.3, 0xfef08a, { emissive: 0xfacc15 }); // golden light at end of tunnel!
      return true;
    }

    // ==========================================
    // FRENCH POLYNESIA (7)
    // ==========================================
    case 'borabora': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Seven-shade turquoise lagoon!
      b.box(0, 0.55, 0, 11.8, 0.16, 10.6, 0x22d3ee, { opacity: 0.78 });
      // Dramatic jagged 727 m basalt tooth of Mount Otemanu!
      b.box(0, 0.55, -2.4, 6.2, 1.6, 4.6, 0x15803d);
      b.box(0, 2.15, -2.4, 4.2, 3.0, 3.2, 0x166534);
      b.box(0.2, 5.15, -2.4, 2.4, 3.4, 2.2, 0x334155); // sheer black basalt spire!
      // Iconic wooden boardwalk & thatched Overwater Bungalows!
      b.box(0, 0.9, 2.6, 9.6, 0.25, 0.9, 0x92400e);
      for (const vx of [-3.4, 0, 3.4]) {
        b.box(vx, 0.55, 3.8, 0.3, 0.65, 0.3, 0x78350f);
        b.box(vx, 1.2, 3.8, 2.0, 1.2, 2.0, 0xfef3c7);
        b.box(vx, 2.4, 3.8, 2.5, 0.95, 2.5, 0xd97706); // thatched pandanus roof!
      }
      return true;
    }

    case 'moorea': {
      b.box(0, 0, 1.4, 13.0, 0.55, 9.0, 0x06b6d4); // Twin Cook's & Opunohu turquoise bays!
      // Razor-sharp emerald shark-fin Mount Rotui dividing the two bays!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.55 + i * 1.4, -2.0, 6.8 - i * 1.0, 1.45, 5.2 - i * 0.72, i % 2 === 0 ? 0x15803d : 0x166534);
      }
      // Flanking lush pineapple hills on left & right!
      b.box(-4.8, 0.55, -1.6, 3.2, 3.8, 5.6, 0x16a34a);
      b.box(4.8, 0.55, -1.6, 3.2, 3.8, 5.6, 0x16a34a);
      // Friendly stingray sandbar & outrigger canoe!
      b.box(0, 0.6, 3.4, 3.2, 0.45, 0.9, 0xf8fafc);
      b.box(3.0, 0.6, 2.8, 1.4, 0.22, 1.2, 0x475569); // gliding stingray!
      return true;
    }

    case 'tahititeahupoo': {
      b.box(0, 0, 2.0, 13.0, 0.55, 8.0, 0x0284c7); // Deep Pacific swell
      b.box(0, 0, -3.4, 13.0, 1.0, 4.6, 0x1e293b); // Black volcanic sand beach
      // Lush waterfall-streaked Tahiti Iti emerald spires!
      b.box(-2.4, 1.0, -3.8, 7.6, 6.2, 3.4, 0x15803d);
      b.box(-2.0, 1.0, -2.05, 0.7, 5.2, 0.25, 0xe0f2fe); // jungle cliff waterfall
      // Iconic hollow emerald-sapphire curling Teahupo'o surfing barrel!
      b.box(1.4, 0.55, 2.2, 6.8, 3.4, 1.6, 0x06b6d4);
      b.box(1.4, 3.95, 2.8, 6.8, 1.1, 2.2, 0x22d3ee); // curling glassy wave lip!
      b.box(1.4, 3.2, 3.8, 6.8, 0.6, 0.6, 0xf8fafc); // roaring white surf crest!
      return true;
    }

    case 'rangiroa': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Deep Tuamotu open lagoon
      // Glowing circular Blue Lagoon-within-a-lagoon ringed by tiny palm motus!
      b.box(0, 0.55, 0, 8.6, 0.22, 8.6, 0x22d3ee);
      for (const [mx, mz] of [[-4.2, -2.4], [4.2, -2.4], [-4.0, 2.6], [4.0, 2.6]]) {
        b.box(mx, 0.55, mz, 2.6, 0.55, 2.2, 0xfef3c7);
        b.box(mx, 1.1, mz, 0.35, 2.2, 0.35, 0x78350f);
        b.box(mx, 3.3, mz, 1.8, 0.75, 1.8, 0x16a34a);
      }
      // Leaping Tiputa Pass bottlenose dolphin!
      b.box(0.8, 1.6, 0.6, 1.8, 0.75, 0.65, 0x64748b);
      return true;
    }

    case 'nukuhiva': {
      b.box(0, 0, 3.4, 13.0, 0.55, 5.0, 0x0369a1); // Deep Taiohae volcanic bay
      b.box(0, 0, -1.8, 13.0, 0.9, 7.0, 0x166534); // Lush Hakaui jungle valley
      // Cathedral black-basalt Marquesas ridges & 350 m Vaipo Waterfall!
      b.box(-2.4, 0.9, -2.8, 7.6, 7.6, 3.8, 0x334155);
      b.box(-2.4, 0.9, -0.85, 0.9, 7.0, 0.3, 0xe0f2fe); // soaring Vaipo Falls!
      // Ancient carved volcanic stone Marquesas Tiki guardian!
      b.box(3.4, 0.9, 0.4, 2.2, 4.2, 1.8, 0x57534e);
      b.box(3.4, 3.6, 1.35, 1.6, 0.7, 0.16, 0xe7e5e4); // big carved Tiki eyes!
      return true;
    }

    case 'tahaavanilla': {
      b.box(0, 0, 1.8, 13.0, 0.55, 8.2, 0x06b6d4); // Crystal Coral Garden drift channel
      b.box(0, 0, -3.2, 13.0, 1.2, 4.8, 0x15803d); // Fragrant vanilla hillsides
      // Vibrant purple & orange coral heads beneath clear shallow pass!
      for (const [cx, cz, cc] of [[-3.2, 2.8, 0xa855f7], [-0.4, 3.4, 0xf97316], [2.4, 2.6, 0xec4899], [4.2, 3.6, 0xfacc15]]) {
        b.box(cx, 0.55, cz, 1.4, 0.65, 1.4, cc);
      }
      // Iconic wooden Tahitian Black Pearl overwater farm shed!
      b.box(-2.0, 0.55, -0.4, 0.3, 1.0, 0.3, 0x78350f);
      b.box(-2.0, 1.55, -0.4, 3.4, 1.6, 2.6, 0x92400e);
      b.box(-2.0, 3.15, -0.4, 3.8, 0.9, 3.0, 0xd97706);
      return true;
    }

    case 'fakarava': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x22d3ee); // Glowing UNESCO Biosphere lagoon
      // Dreamy blush-pink coral sand motu!
      b.box(0, 0.55, -0.8, 8.8, 0.7, 6.4, 0xfbcfe8);
      // Historic 1874 white coral-block mission chapel!
      b.box(-1.6, 1.25, -1.0, 3.2, 2.4, 4.2, 0xf8fafc);
      b.box(-1.6, 3.65, -1.0, 3.5, 1.0, 4.4, 0xef4444);
      // Leaning palms & graceful grey reef shark gliding past!
      b.box(3.0, 1.25, -0.4, 0.4, 3.2, 0.4, 0x78350f);
      b.box(3.0, 4.45, -0.4, 2.2, 0.85, 2.2, 0x16a34a);
      b.box(1.8, 0.6, 3.8, 2.2, 0.35, 0.75, 0x64748b);
      return true;
    }

    // ==========================================
    // LATVIA (7)
    // ==========================================
    case 'rigablackheads': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b); // Cobblestone Riga Town Hall Square
      // Ornate Dutch-Renaissance red-brick House of the Blackheads!
      b.box(0, 0.65, 0, 7.6, 4.4, 5.2, 0xb91c1c);
      b.box(0, 0.65, 2.65, 7.2, 4.4, 0.18, 0xdc2626);
      // Iconic intricate stepped white-trimmed gable!
      for (let i = 0; i < 4; i++) {
        b.box(0, 5.05 + i * 1.1, 0, 6.4 - i * 1.4, 1.1, 4.8 - i * 0.6, 0xb91c1c);
        b.box(0, 5.9 + i * 1.1, 2.45 - i * 0.3, 6.6 - i * 1.4, 0.25, 0.25, 0xf8fafc);
      }
      // Gilded cobalt-blue Astronomical Clock!
      b.box(0, 5.6, 2.65, 1.6, 1.6, 0.2, 0x1d4ed8, { emissive: 0x2563eb });
      b.box(0, 9.45, 0, 0.4, 1.5, 0.4, 0xfacc15); // golden spire!
      return true;
    }

    case 'rundalepalace': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // 10-hectare French gardens
      // Blooming geometric rose parterres in foreground!
      for (const [rx, rz, rc] of [[-3.4, 3.0, 0xf43f5e], [0, 3.0, 0xfacc15], [3.4, 3.0, 0xec4899]]) {
        b.box(rx, 0.65, rz, 2.4, 0.45, 2.4, rc);
      }
      // Butter-yellow Rastrelli Baroque Rundāle Palace ("Versailles of the Baltics")!
      b.box(0, 0.65, -2.4, 11.4, 3.6, 3.6, 0xfef08a);
      b.box(-4.6, 0.65, -0.4, 2.2, 3.2, 3.0, 0xfde047);
      b.box(4.6, 0.65, -0.4, 2.2, 3.2, 3.0, 0xfde047);
      b.box(0, 4.25, -2.4, 11.8, 1.2, 4.0, 0x78350f); // baroque mansard roof
      b.box(0, 5.45, -2.4, 3.2, 0.9, 2.2, 0xfacc15); // central gilded pediment!
      return true;
    }

    case 'turaidacastle': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706); // Golden-autumn Gauja forest hills!
      b.box(0, 0.65, 4.2, 12.6, 0.25, 2.2, 0x0284c7); // Winding Gauja River
      // Fiery red-brick Livonian fortress & soaring 42 m round donjon keep!
      b.box(0, 0.65, -0.8, 8.2, 2.8, 5.8, 0xb91c1c);
      b.box(-1.2, 3.45, -0.8, 2.6, 5.8, 2.6, 0xdc2626); // 42 m red-brick keep!
      b.box(-1.2, 9.25, -0.8, 2.9, 1.4, 2.9, 0x7c2d12);
      b.box(2.6, 3.45, -1.2, 2.6, 2.2, 2.8, 0xf8fafc); // medieval gatehouse
      // Autumn amber & crimson Gauja trees
      for (const [tx, tz, tc] of [[-4.8, 2.2, 0xf59e0b], [4.6, 2.0, 0xea580c], [-4.8, -3.6, 0x15803d]]) {
        b.box(tx, 0.65, tz, 1.6, 2.2, 1.6, tc);
      }
      return true;
    }

    case 'jurmalabeach': {
      b.box(0, 0, 3.4, 13.0, 0.55, 5.0, 0x0284c7); // Gentle Baltic Sea waves
      b.box(0, 0, -1.6, 13.0, 0.85, 7.2, 0xf8fafc); // Squeaky-white quartz sand dunes!
      // Fairytale pastel wooden Art Nouveau Jūrmala villa with lacy turret!
      b.box(-1.4, 0.85, -2.0, 5.4, 3.0, 3.6, 0xbae6fd);
      b.box(-1.4, 3.85, -2.0, 5.8, 1.2, 4.0, 0x991b1b);
      b.box(1.8, 0.85, -1.6, 2.0, 5.2, 2.0, 0xfef08a); // ornate corner timber spire!
      b.box(1.8, 6.05, -1.6, 2.2, 1.4, 2.2, 0x0d9488);
      // Tall fragrant coastal pines!
      for (const px of [-4.8, 4.6]) {
        b.box(px, 0.85, -2.8, 0.5, 4.0, 0.5, 0x78350f);
        b.box(px, 4.85, -2.8, 2.4, 1.6, 2.4, 0x166534);
      }
      return true;
    }

    case 'kuldiga': {
      // Wide Venta River & Europe's widest 249 m Ventas Rumba waterfall step!
      b.box(0, 0, -2.0, 13.0, 2.0, 7.6, 0x0284c7);
      b.box(0, 0.6, 1.9, 12.6, 1.4, 0.55, 0xe0f2fe); // wide foaming cascade lip!
      b.box(0, 0, 3.8, 13.0, 0.65, 4.2, 0x0ea5e9);
      // Iconic 1874 seven-arched red-brick bridge behind the waterfall!
      b.box(0, 3.2, -3.4, 12.6, 0.85, 1.8, 0xb91c1c);
      for (let x = -5.2; x <= 5.2; x += 2.6) {
        b.box(x, 1.8, -3.4, 0.8, 1.4, 1.8, 0x991b1b);
      }
      // Tiny silver leaping vimba fish arcing over the cascade!
      for (const fx of [-2.4, 0.4, 2.8]) {
        b.box(fx, 2.35, 2.2, 0.7, 0.3, 0.3, 0xe2e8f0);
      }
      return true;
    }

    case 'cesiscastle': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Leafy castle park
      b.box(0, 0.65, 3.8, 11.4, 0.25, 3.2, 0x0284c7); // Tranquil swan pond moat
      // 1209 Cēsis medieval stone fortress & West Candlelit Drum Tower!
      b.box(0, 0.65, -1.6, 8.6, 3.6, 5.0, 0x94a3b8);
      b.box(-3.2, 0.65, -0.4, 3.2, 6.8, 3.2, 0x78716c); // tall West Drum Tower!
      b.box(-3.2, 7.45, -0.4, 3.5, 1.6, 3.5, 0x991b1b);
      b.box(-3.2, 4.4, 1.25, 0.85, 1.0, 0.14, 0xfef08a, { emissive: 0xf59e0b }); // warm candlelight glow!
      b.box(3.2, 0.65, -0.6, 2.8, 5.4, 2.8, 0xa8a29e); // South Tower
      return true;
    }

    case 'kemeribog': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xb45309); // Autumn rust-red sphagnum moss bog
      // Glassy sunrise-mirrored dark peat pools!
      for (const [px, pz, pw, pd] of [[-3.2, -1.8, 4.2, 3.4], [3.2, -2.0, 4.4, 3.6], [2.4, 2.6, 4.8, 3.2]]) {
        b.box(px, 0.65, pz, pw, 0.16, pd, 0x1e3a8a);
        b.box(px, 0.81, pz, pw * 0.7, 0.08, pd * 0.7, 0xf9a8d4, { opacity: 0.65 }); // pink dawn reflection!
      }
      // Winding 3.4 km wooden boardwalk & timber observation watchtower!
      b.box(-0.4, 0.85, 0.6, 1.2, 0.22, 10.6, 0xd6a674);
      b.box(-3.4, 0.65, 2.6, 2.4, 5.2, 2.4, 0x92400e); // wooden bog watchtower!
      b.box(-3.4, 5.85, 2.6, 2.8, 0.8, 2.8, 0x78350f);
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
