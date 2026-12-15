import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 4 — Switzerland (+8), Norway (+9), Iceland (+9), Sweden (+8) = 34 models
export function buildDeepStep4NordicAlpsVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇨🇭 SWITZERLAND (+8)
    // ==========================================
    case 'ch4chateauchillon': {
      // Sapphire Lake Geneva water surrounding the limestone islet
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 2.2, 11.4, 0.08, 6.2, 0x38bdf8, { opacity: 0.7 });
      // Distant snowy Alpine Dents du Midi backdrop ridge on rear-left
      b.box(-4.2, 0.55, -4.6, 3.6, 2.6, 2.0, 0x64748b);
      b.box(-4.2, 3.15, -4.6, 2.2, 1.5, 1.4, 0xf8fafc);
      b.box(-1.6, 0.55, -4.8, 2.8, 2.0, 1.8, 0x475569);
      b.box(-1.6, 2.55, -4.8, 1.5, 1.1, 1.2, 0xe2e8f0);
      // Rocky limestone skerry base emerging from Lake Geneva
      b.box(0.2, 0.55, 0.4, 8.6, 0.9, 5.8, 0x94a3b8);
      b.box(0.2, 1.45, 0.4, 7.8, 0.55, 5.0, 0xcbd5e1);
      // Covered wooden medieval drawbridge connecting castle to eastern shore
      b.box(5.1, 1.15, 0.8, 2.6, 0.45, 1.1, 0x78350f);
      b.box(5.1, 1.6, 0.8, 2.6, 0.65, 1.2, 0x92400e);
      b.box(5.1, 2.25, 0.8, 2.8, 0.45, 1.35, 0xb91c1c);
      // Main whitewashed Savoyard castle curtain walls & great halls
      b.box(0.0, 2.0, 0.4, 6.8, 2.5, 4.0, 0xf8fafc);
      b.box(-1.8, 4.5, 0.5, 2.8, 0.9, 3.2, 0x991b1b); // terracotta wing roof
      b.box(-1.8, 5.4, 0.5, 2.0, 0.65, 2.4, 0xb91c1c);
      b.box(1.9, 4.5, 0.4, 2.4, 0.85, 3.0, 0x991b1b);
      b.box(1.9, 5.35, 0.4, 1.7, 0.6, 2.2, 0xb91c1c);
      // Warm arched Gothic lakeside windows
      for (const wx of [-2.2, -0.8, 0.8, 2.2]) {
        b.box(wx, 2.8, 2.45, 0.45, 0.8, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Central towering 25 m Savoyard Keep with steep hipped red roof
      b.box(0.0, 2.0, -0.1, 2.3, 4.9, 2.3, 0xf1f5f9);
      b.box(0.0, 6.9, -0.1, 2.6, 0.4, 2.6, 0x78350f); // timber machicolation gallery
      b.box(0.0, 7.3, -0.1, 2.2, 1.1, 2.2, 0x991b1b);
      b.box(0.0, 8.4, -0.1, 1.3, 0.95, 1.3, 0xb91c1c);
      b.box(0.0, 9.35, -0.1, 0.4, 0.7, 0.4, 0x7f1d1d);
      // Three iconic cylindrical corner watchtowers with conical terracotta roofs
      for (const [tx, tz, th] of [[-3.3, 2.1, 3.8], [3.3, 2.1, 3.6], [3.2, -1.5, 4.1]]) {
        b.box(tx, 2.0, tz, 1.45, th, 1.45, 0xe2e8f0);
        b.box(tx, 2.0 + th, tz, 1.65, 0.85, 1.65, 0xb91c1c);
        b.box(tx, 2.85 + th, tz, 1.05, 0.8, 1.05, 0x991b1b);
        b.box(tx, 3.65 + th, tz, 0.45, 0.75, 0.45, 0x7f1d1d);
      }
      return true;
    }

    case 'ch4bernzytglogge': {
      // Cobbled Bern Old Town Kramgasse plaza & arcades
      b.box(0, 0, 0, 12.8, 0.65, 11.4, 0x64748b);
      b.box(0, 0.65, 0.4, 11.4, 0.2, 9.8, 0x94a3b8);
      // Flanking Bernese sandstone Old Town arcaded houses with terracotta roofs
      for (const sx of [-4.1, 4.1]) {
        b.box(sx, 0.85, -0.4, 3.2, 3.4, 5.2, 0xd6cfc2);
        b.box(sx, 0.85, 2.25, 2.8, 1.45, 0.25, 0x475569); // vaulted arcade shadows
        b.box(sx, 4.25, -0.4, 3.4, 1.05, 5.4, 0xb45309);
        b.box(sx, 5.3, -0.4, 2.4, 0.75, 5.0, 0x9a3412);
        b.box(sx, 2.85, 2.24, 0.55, 0.7, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Iconic medieval sandstone ZYTGLOGGE gate tower body
      b.box(0, 0.85, -0.4, 4.4, 6.4, 4.2, 0xc7bba7);
      // Ground-level vaulted thoroughfare archway
      b.box(0, 0.85, 1.72, 1.85, 2.2, 0.35, 0x1e293b);
      b.box(0, 0.85, -2.52, 1.85, 2.2, 0.35, 0x1e293b);
      // Famous 1530 Gilded Astronomical Astrolabe Clock Dial on east/front face
      b.box(0, 3.65, 1.75, 2.1, 2.1, 0.22, 0x1e3a8a, { emissive: 0x1d4ed8, emissiveIntensity: 0.4 });
      b.box(0, 4.1, 1.88, 1.35, 1.2, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      b.box(0, 4.5, 1.98, 0.5, 0.45, 0.12, 0xdc2626, { emissive: 0xef4444, emissiveIntensity: 0.5 });
      // Upper Baroque clock dial & mechanical bear balcony
      b.box(0, 6.0, 1.76, 1.65, 1.15, 0.2, 0xf8fafc);
      b.box(0, 6.25, 1.88, 0.9, 0.7, 0.12, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      // Steep slate roof & slender patinated green-copper belfry spire
      b.box(0, 7.25, -0.4, 4.8, 0.9, 4.6, 0x334155);
      b.box(0, 8.15, -0.4, 3.4, 1.2, 3.4, 0x475569);
      b.box(0, 9.35, -0.4, 1.85, 1.6, 1.85, 0x0d9488); // verdigris lantern
      b.box(0, 9.75, 0.58, 0.45, 0.85, 0.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 }); // golden bell-striker!
      b.box(0, 10.95, -0.4, 1.1, 1.6, 1.1, 0x0f766e);
      b.box(0, 12.55, -0.4, 0.5, 1.5, 0.5, 0x14b8a6);
      b.box(0, 14.05, -0.4, 0.22, 0.85, 0.22, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      return true;
    }

    case 'ch4rhinefalls': {
      // Lower boiling turquoise-cobalt Rhine cauldron basin
      b.box(0, 0, 2.2, 13.0, 0.65, 6.6, 0x0284c7);
      b.box(0, 0.62, 1.4, 10.8, 0.22, 2.8, 0xe0f2fe, { opacity: 0.88 }); // churning white foam
      // Upper river shelf & wooded banks
      b.box(0, 0.65, -3.2, 13.0, 2.4, 4.4, 0x0369a1);
      b.box(0, 3.0, -3.1, 11.4, 0.25, 3.8, 0x38bdf8);
      // Steep wooded banks left & right
      b.box(-5.6, 0.65, -0.5, 2.4, 4.2, 9.6, 0x166534);
      b.box(5.6, 0.65, -1.2, 2.4, 3.6, 8.2, 0x15803d);
      // Roaring 150 m multi-tier white & cyan waterfall curtains
      for (const wx of [-3.4, -1.7, 1.6, 3.4]) {
        b.box(wx, 0.75, -0.8, 1.55, 2.5, 1.1, 0x38bdf8, { opacity: 0.88 });
        b.box(wx, 0.85, -0.45, 1.25, 2.35, 0.65, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      }
      // Iconic Mittelfelsen central limestone spire splitting the torrent!
      b.box(0.0, 0.65, -0.5, 1.85, 3.6, 1.85, 0x64748b);
      b.box(0.0, 4.25, -0.5, 1.25, 1.05, 1.25, 0x94a3b8);
      b.box(0.0, 5.3, -0.5, 0.16, 1.15, 0.16, 0xf8fafc); // flagpole
      b.box(0.32, 5.95, -0.5, 0.55, 0.45, 0.12, 0xdc2626); // Swiss red flag!
      b.box(0.32, 6.08, -0.43, 0.22, 0.22, 0.05, 0xffffff);
      // Rising spray mist puffs
      b.box(-2.1, 1.0, 0.8, 1.6, 0.9, 1.2, 0xf8fafc, { opacity: 0.72 });
      b.box(2.2, 1.0, 0.9, 1.7, 0.85, 1.2, 0xe0f2fe, { opacity: 0.72 });
      // Medieval Schloss Laufen hilltop castle overlooking the falls on the left bluff!
      b.box(-5.3, 4.85, -2.2, 2.4, 1.8, 2.6, 0xf1f5f9);
      b.box(-5.3, 6.65, -2.2, 2.6, 0.85, 2.8, 0xb91c1c);
      b.box(-4.4, 4.85, -1.2, 1.0, 2.8, 1.0, 0xe2e8f0);
      b.box(-4.4, 7.65, -1.2, 1.1, 0.9, 1.1, 0x991b1b);
      // Tiny excursion riverboat approaching the central rock
      b.box(0.5, 0.65, 3.4, 1.35, 0.4, 0.65, 0xf8fafc);
      b.box(0.5, 1.05, 3.4, 0.7, 0.25, 0.45, 0xdc2626);
      return true;
    }

    case 'ch4lakeoeschinen': {
      // Pine-fringed Bernese Oberland base
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x166534);
      // Dazzling luminous glacial turquoise Lake Oeschinen basin!
      b.box(0, 0.7, 1.4, 10.6, 0.55, 7.4, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(0, 1.22, 1.6, 9.2, 0.12, 6.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      // Horseshoe amphitheater of towering limestone walls & Blüemlisalp snow peaks
      b.box(0, 0.7, -3.6, 12.2, 3.6, 3.4, 0x475569);
      b.box(-4.8, 0.7, -0.6, 2.8, 3.2, 6.4, 0x64748b);
      b.box(4.8, 0.7, -0.6, 2.8, 3.0, 6.4, 0x64748b);
      // Jagged high snow-capped Blüemlisalp summit peaks
      b.box(-2.8, 4.3, -3.8, 3.6, 2.6, 2.6, 0x94a3b8);
      b.box(-2.8, 6.9, -3.8, 2.2, 1.8, 1.8, 0xf8fafc);
      b.box(0.4, 4.3, -4.1, 4.0, 3.4, 2.8, 0x64748b);
      b.box(0.4, 7.7, -4.1, 2.6, 2.2, 2.0, 0xffffff);
      b.box(0.4, 9.9, -4.1, 1.2, 1.1, 1.0, 0xe0f2fe);
      b.box(3.6, 4.1, -3.5, 3.0, 2.4, 2.4, 0x94a3b8);
      b.box(3.6, 6.5, -3.5, 1.8, 1.5, 1.6, 0xf8fafc);
      // Silver glacial meltwater waterfalls threading down the rear rock wall
      for (const fx of [-2.0, 0.8, 2.9]) {
        b.box(fx, 1.25, -1.88, 0.35, 3.4, 0.16, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      }
      // Alpine pine trees along foreground shoreline & cozy lakeside rowboat
      for (const [px, pz] of [[-4.4, 3.8], [-3.2, 4.6], [3.6, 4.4], [4.7, 3.6]]) {
        b.box(px, 0.7, pz, 0.35, 0.7, 0.35, 0x78350f);
        b.box(px, 1.4, pz, 1.1, 1.1, 1.1, 0x15803d);
        b.box(px, 2.5, pz, 0.65, 0.85, 0.65, 0x16a34a);
      }
      b.box(0.4, 1.28, 3.2, 1.2, 0.35, 0.55, 0x92400e);
      return true;
    }

    case 'ch4zurichgrossmunster': {
      // Emerald Limmat Riverfront & stone quay promenade
      b.box(0, 0, 3.8, 13.0, 0.55, 4.2, 0x0d9488);
      b.box(0, 0.55, 3.6, 2.4, 0.45, 4.0, 0xcbd5e1); // Münsterbrücke stone bridge
      // Raised Old Town sandstone terrace
      b.box(0, 0, -1.6, 13.0, 1.45, 7.6, 0x94a3b8);
      b.box(0, 1.45, -1.6, 11.6, 0.35, 6.6, 0xe2e8f0);
      // Romanesque sandstone basilica nave & steep terracotta roof
      b.box(0, 1.8, -2.2, 5.8, 3.6, 5.8, 0xd6d3d1);
      b.box(0, 5.4, -2.2, 5.2, 1.35, 5.4, 0xb91c1c);
      b.box(0, 6.75, -2.2, 3.4, 1.0, 5.0, 0x991b1b);
      // Slender central ridge flèche spire
      b.box(0, 7.75, -3.4, 0.45, 2.1, 0.45, 0x0f766e);
      // Iconic TWIN SANDSTONE TOWERS (Karlsturm & Glockenturm) facing the Limmat!
      for (const tx of [-2.1, 2.1]) {
        b.box(tx, 1.8, 0.6, 2.0, 6.4, 2.0, 0xd6d3d1);
        b.box(tx, 5.2, 1.64, 0.65, 1.5, 0.14, 0x334155); // tall arched belfry lancet
        b.box(tx, 8.2, 0.6, 2.25, 0.45, 2.25, 0xa8a29e); // balustrade cornice
        // Neo-Gothic octagonal lantern stage & domed crimson-copper cupolas!
        b.box(tx, 8.65, 0.6, 1.6, 1.45, 1.6, 0xe7e5e4);
        b.box(tx, 10.1, 0.6, 1.45, 1.0, 1.45, 0x991b1b); // iconic Grossmünster dome!
        b.box(tx, 11.1, 0.6, 0.85, 0.85, 0.85, 0x7f1d1d);
        b.box(tx, 11.95, 0.6, 0.25, 1.05, 0.25, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      }
      // Illuminated stained-glass west portal between the twin towers
      b.box(0, 2.3, 0.9, 1.55, 2.1, 0.22, 0x2563eb, { emissive: 0x38bdf8, emissiveIntensity: 0.65 });
      return true;
    }

    case 'ch4luganomontebre': {
      // Cobalt-azure Lake Lugano waters
      b.box(0, 0, 2.4, 13.0, 0.55, 7.0, 0x0284c7);
      b.box(0, 0.52, 3.2, 11.6, 0.08, 4.6, 0x38bdf8, { opacity: 0.65 });
      // Sun-drenched stone lakeside promenade
      b.box(0, 0.55, -0.4, 13.0, 0.65, 2.6, 0xfef3c7);
      // Warm Ticino Italianate pastel-ochre & terracotta lakeside villas
      for (const [vx, col] of [[-4.4, 0xf59e0b], [-2.0, 0xfb923c], [0.4, 0xfde047]]) {
        b.box(vx, 1.2, -0.8, 2.0, 1.9, 1.8, col);
        b.box(vx, 3.1, -0.8, 2.2, 0.55, 2.0, 0xb91c1c);
        b.box(vx, 1.8, 0.14, 0.45, 0.6, 0.1, 0x7c2d12);
      }
      // Mediterranean palm trees lining the waterfront promenade!
      for (const px of [-5.2, -3.2, -0.8, 1.7]) {
        b.box(px, 1.2, 0.55, 0.28, 1.7, 0.28, 0x92400e);
        b.box(px, 2.9, 0.55, 1.35, 0.35, 1.35, 0x16a34a);
        b.box(px, 3.25, 0.55, 0.75, 0.3, 0.75, 0x22c55e);
      }
      // Rising sunlit forested pyramid of MONTE BRÈ behind & to the right!
      b.box(2.2, 0.55, -3.4, 8.6, 2.2, 4.4, 0x15803d);
      b.box(2.5, 2.75, -3.5, 6.8, 2.1, 3.6, 0x166534);
      b.box(2.7, 4.85, -3.6, 4.8, 2.0, 2.8, 0x15803d);
      b.box(2.8, 6.85, -3.7, 2.8, 1.6, 2.0, 0x22c55e);
      // Panoramic summit station & iconic scarlet Monte Brè funicular climbing the slope!
      b.box(2.8, 8.45, -3.7, 1.6, 0.85, 1.3, 0xf8fafc);
      for (let i = 0; i < 6; i++) {
        b.box(1.5 + i * 0.22, 1.3 + i * 1.15, -0.8 - i * 0.45, 0.42, 0.25, 0.65, 0x475569);
      }
      b.box(2.15, 4.75, -2.05, 0.68, 0.75, 1.05, 0xdc2626, { emissive: 0xef4444, emissiveIntensity: 0.45 }); // red funicular car!
      // White excursion lake steamer
      b.box(-2.4, 0.58, 3.6, 2.4, 0.5, 0.9, 0xffffff);
      b.box(-2.4, 1.08, 3.6, 1.2, 0.35, 0.65, 0xdc2626);
      return true;
    }

    case 'ch4greataletschglacier': {
      // Rugged dark Valais granite valley walls cradling the ice river
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0x334155);
      // High snowy Jungfrau-Mönch Konkordiaplatz mountain massif at rear
      b.box(-3.6, 0.75, -4.0, 5.4, 4.6, 3.6, 0x475569);
      b.box(-3.6, 5.35, -4.0, 3.6, 2.6, 2.6, 0xf8fafc);
      b.box(3.6, 0.75, -4.0, 5.4, 4.9, 3.6, 0x475569);
      b.box(3.6, 5.65, -4.0, 3.8, 2.8, 2.6, 0xffffff);
      b.box(0.0, 0.75, -4.6, 4.4, 3.4, 2.6, 0xe0f2fe);
      // Flanking granite canyon shoulders
      b.box(-5.2, 0.75, 0.8, 2.6, 2.9, 8.2, 0x475569);
      b.box(-5.2, 3.65, 0.8, 1.6, 0.8, 6.8, 0x15803d); // Aletsch Forest alpine ridge
      b.box(5.2, 0.75, 0.8, 2.6, 2.7, 8.2, 0x475569);
      // Sweeping S-CURVE of the Great Aletsch Ice Highway (layered stepped slabs)!
      const curvePts: [number, number, number, number][] = [
        [0.0, 3.2, -3.2, 5.4],
        [-0.5, 2.7, -1.6, 5.2],
        [-0.9, 2.2, 0.0, 4.9],
        [-0.4, 1.75, 1.6, 4.6],
        [0.4, 1.35, 3.2, 4.3],
        [1.1, 0.95, 4.6, 3.8],
      ];
      for (const [cx, cy, cz, cw] of curvePts) {
        b.box(cx, 0.75, cz, cw, cy, 1.9, 0xe0f2fe);
        b.box(cx, 0.75 + cy, cz, cw - 0.5, 0.25, 1.7, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.22 });
        // Iconic parallel dark medial moraine stone stripes curving along the glacier!
        b.box(cx - 0.75, 0.95 + cy, cz, 0.42, 0.16, 1.85, 0x475569);
        b.box(cx + 0.65, 0.95 + cy, cz, 0.38, 0.16, 1.85, 0x64748b);
      }
      // Glowing cyan glacial crevasse highlights
      b.box(-0.9, 2.98, 0.2, 1.2, 0.14, 0.25, 0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.65 });
      b.box(0.5, 2.15, 3.3, 1.1, 0.14, 0.25, 0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.65 });
      return true;
    }

    case 'ch4appenzellaescher': {
      // Steep emerald Alpstein alpine slope at base
      b.box(0, 0, 0, 12.6, 0.8, 11.4, 0x15803d);
      b.box(0, 0.8, 1.8, 10.6, 1.0, 6.2, 0x166534);
      // Towering sheer vertical Ebenalp limestone cliff wall rising at back
      b.box(0, 0.8, -2.6, 11.8, 8.6, 4.6, 0x64748b);
      b.box(0, 9.4, -2.2, 11.4, 1.2, 5.4, 0x94a3b8);
      b.box(0, 10.6, -2.5, 10.8, 0.7, 4.6, 0x22c55e); // grassy Ebenalp plateau crest!
      // Dramatic protruding limestone cliff overhang sheltering the chalet!
      b.box(0.2, 7.6, 0.2, 8.8, 1.9, 3.2, 0x94a3b8);
      b.box(0.2, 9.5, 0.1, 8.2, 1.1, 2.8, 0xcbd5e1);
      // Prehistoric Wildkirchli rock cave tunnel entrance on the left
      b.box(-3.8, 2.8, -0.25, 1.9, 2.2, 0.65, 0x0f172a);
      // Iconic BERGGASTHAUS AESCHER timber-shingled cliffside chalet bolted under the overhang!
      b.box(0.8, 2.6, 0.45, 5.2, 3.4, 2.6, 0xb45309); // warm Appenzell honey timber walls
      b.box(0.8, 1.8, 0.6, 4.8, 0.8, 2.3, 0x94a3b8); // stone masonry foundation anchored in rock
      // Steep traditional wood-shingled gable roof tucked into cliff face
      b.box(0.8, 6.0, 0.45, 5.6, 0.8, 3.0, 0x78350f);
      b.box(0.8, 6.8, 0.25, 4.2, 0.7, 2.4, 0x57534e);
      // Warm glowing chalet windows & traditional crimson Appenzell shutters
      for (const wx of [-0.9, 0.4, 1.7, 2.8]) {
        b.box(wx, 4.4, 1.78, 0.55, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
        b.box(wx - 0.36, 4.4, 1.77, 0.18, 0.65, 0.1, 0xdc2626);
        b.box(wx + 0.36, 4.4, 1.77, 0.18, 0.65, 0.1, 0xdc2626);
      }
      // Iconic panoramic wooden cliffside dining terrace & railing
      b.box(0.8, 2.55, 2.15, 5.4, 0.32, 1.25, 0x92400e);
      b.box(0.8, 2.87, 2.72, 5.4, 0.5, 0.14, 0xd97706);
      return true;
    }

    // ==========================================
    // 🇳🇴 NORWAY (+9)
    // ==========================================
    case 'no4trolltunga': {
      // Deep abyssal indigo-teal Lake Ringedalsvatnet 700 m below
      b.box(0, 0, 1.2, 13.0, 0.6, 11.4, 0x0f766e);
      b.box(1.4, 0.58, 1.4, 9.6, 0.1, 8.8, 0x0284c7, { opacity: 0.8 });
      // Distant opposite fjord mountain ridge
      b.box(4.8, 0.6, -4.4, 3.4, 3.6, 2.4, 0x334155);
      b.box(4.8, 4.2, -4.4, 2.0, 1.2, 1.6, 0xe2e8f0);
      // Massive sheer Precambrian granite precipice rising vertically on the left
      b.box(-4.2, 0.6, -0.8, 4.6, 7.4, 8.6, 0x334155);
      b.box(-4.4, 8.0, -1.2, 4.2, 1.8, 7.6, 0x475569);
      b.box(-4.5, 9.8, -1.4, 3.6, 0.5, 6.6, 0xe2e8f0); // highland snow patch
      b.box(-2.4, 0.6, -0.6, 1.4, 6.8, 5.6, 0x475569);
      // Iconic horizontal cantilever rock blade of TROLLTUNGA jutting into open air!
      b.box(-0.6, 6.85, -0.1, 2.8, 0.95, 2.2, 0x64748b);
      b.box(1.5, 7.05, 0.0, 2.4, 0.68, 1.55, 0x94a3b8);
      b.box(3.1, 7.22, 0.05, 1.5, 0.46, 1.0, 0xcbd5e1);
      b.box(4.0, 7.34, 0.05, 0.75, 0.3, 0.65, 0xe2e8f0);
      // Tiny vivid red-jacketed hiker silhouette standing bravely at the tip!
      b.box(3.85, 7.64, 0.05, 0.24, 0.55, 0.24, 0x1e293b);
      b.box(3.85, 8.19, 0.05, 0.34, 0.48, 0.26, 0xdc2626, { emissive: 0xef4444, emissiveIntensity: 0.35 });
      b.box(3.85, 8.67, 0.05, 0.22, 0.24, 0.22, 0xfde68a);
      return true;
    }

    case 'no4kjeragbolten': {
      // Deep dark blue Lysefjord abyss nearly 1,000 meters below
      b.box(0, 0, 0, 12.8, 0.65, 11.4, 0x0c4a6e);
      b.box(0, 0.62, 1.5, 5.0, 0.1, 7.8, 0x0284c7, { opacity: 0.75 });
      // Massive sheer vertical left granite wall of Mount Kjerag
      b.box(-4.1, 0.65, -0.4, 4.6, 8.6, 9.4, 0x475569);
      b.box(-4.3, 9.25, -0.6, 4.0, 1.0, 8.4, 0x64748b);
      b.box(-1.6, 3.6, -0.2, 0.85, 5.2, 5.2, 0x64748b); // inner sheer chasm lip
      // Massive sheer vertical right granite wall framing the dramatic narrow fissure
      b.box(4.1, 0.65, -0.4, 4.6, 8.8, 9.4, 0x334155);
      b.box(4.3, 9.45, -0.6, 4.0, 0.9, 8.4, 0x64748b);
      b.box(1.6, 3.6, -0.2, 0.85, 5.3, 5.2, 0x475569); // inner sheer chasm lip
      // Rear steep canyon saddle
      b.box(0, 0.65, -4.4, 4.2, 5.6, 2.2, 0x334155);
      // Iconic KJERAGBOLTEN rounded glacial boulder wedged tightly mid-air in the chasm!
      b.box(0.0, 6.2, 0.1, 2.45, 1.55, 2.1, 0x94a3b8);
      b.box(0.0, 5.75, 0.1, 1.75, 0.45, 1.6, 0x64748b);
      b.box(0.0, 7.75, 0.1, 1.9, 0.55, 1.65, 0xcbd5e1);
      // Tiny joyful mountaineer standing atop the wedged boulder!
      b.box(0.0, 8.3, 0.1, 0.3, 0.72, 0.25, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.35 });
      b.box(0.0, 9.02, 0.1, 0.22, 0.24, 0.22, 0xfef3c7);
      return true;
    }

    case 'no4flamrailway': {
      // Emerald Flåmsdalen valley floor & turquoise glacial river
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d);
      b.box(0.8, 0.68, 2.8, 11.2, 0.18, 3.2, 0x0284c7);
      // Towering sheer dark-slate & green mountain wall at back
      b.box(0, 0.7, -2.6, 12.6, 7.8, 5.0, 0x334155);
      b.box(0, 8.5, -2.8, 11.4, 1.6, 4.2, 0x475569);
      b.box(-2.8, 10.1, -3.0, 4.4, 0.85, 3.0, 0xf8fafc); // Myrdal plateau snowcap
      b.box(3.2, 10.1, -3.0, 3.8, 0.75, 2.8, 0xe2e8f0);
      // Thundering Kjosfossen waterfall plunging right beside the track!
      b.box(2.8, 0.85, -0.05, 2.1, 7.6, 0.75, 0x38bdf8, { opacity: 0.85 });
      b.box(2.8, 0.9, 0.25, 1.55, 7.4, 0.45, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(2.8, 0.85, 1.0, 2.8, 0.85, 1.4, 0xe0f2fe, { opacity: 0.72 }); // waterfall spray
      // Hand-carved mountain railway tunnel portal on the left cliff
      b.box(-4.2, 4.2, -0.05, 1.8, 1.9, 0.65, 0x0f172a);
      b.box(-4.2, 6.1, 0.0, 2.2, 0.35, 0.8, 0x94a3b8); // stone tunnel arch crown
      // Dramatic arched stone mountain viaduct spanning across the cliffside
      b.box(0.0, 3.7, 0.85, 10.6, 0.55, 1.45, 0x94a3b8);
      for (const px of [-3.6, -1.2, 1.2, 4.2]) {
        b.box(px, 0.7, 0.85, 0.85, 3.0, 1.2, 0x64748b);
      }
      // Iconic forest-green FLÅMSBANA mountain train with glowing yellow windows!
      for (const tx of [-2.4, 0.1, 2.6]) {
        b.box(tx, 4.25, 0.85, 2.15, 1.15, 1.05, 0x166534);
        b.box(tx, 5.4, 0.85, 2.0, 0.24, 0.95, 0x334155);
        b.box(tx, 4.65, 1.4, 1.75, 0.42, 0.08, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.8 });
      }
      // Timber waterfall viewing platform beside Kjosfossen
      b.box(1.5, 3.9, 1.8, 2.4, 0.3, 1.0, 0x92400e);
      return true;
    }

    case 'no4nordkappglobe': {
      // Icy dark Barents Sea at 71° North
      b.box(0, 0, 1.6, 13.0, 0.6, 8.6, 0x0c4a6e);
      b.box(0, 0.58, 3.2, 11.4, 0.12, 3.6, 0x38bdf8, { opacity: 0.5 });
      // Iconic golden-amber Arctic Midnight Sun glowing over the rear horizon!
      b.box(-3.4, 7.6, -4.6, 2.2, 2.2, 0.35, 0xf59e0b, { emissive: 0xf97316, emissiveIntensity: 1.0 });
      b.box(-3.4, 8.0, -4.45, 1.4, 1.4, 0.35, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.2 });
      // Sheer 307 m dark Finnmark slate promontory jutting out into the Arctic Ocean
      b.box(0, 0.6, -1.6, 10.6, 4.8, 6.2, 0x1e293b);
      b.box(0.4, 0.6, 1.6, 6.8, 4.5, 2.6, 0x334155);
      b.box(0.4, 5.1, 0.0, 7.6, 0.45, 5.6, 0x475569); // flat wind-scoured plateau
      // Nordkapp concrete pedestal & circular terrace right at the cliff edge
      b.box(0.8, 5.55, 1.2, 3.2, 0.45, 3.2, 0x94a3b8);
      b.box(0.8, 6.0, 1.2, 1.4, 1.35, 1.4, 0x64748b);
      // Iconic 1978 wrought-steel ARMILLARY GLOBE MONUMENT (meridian rings + equatorial band)!
      const gx = 0.8;
      const gz = 1.2;
      const steel = 0xcbd5e1;
      const warmSteel = 0xf59e0b;
      // Tilted axis & equatorial ring
      b.box(gx, 8.75, gz, 3.2, 0.28, 3.2, steel, { emissive: 0x94a3b8, emissiveIntensity: 0.25 });
      b.box(gx, 8.75, gz, 2.5, 0.32, 2.5, 0x0f172a, { opacity: 0.01 });
      // Vertical meridian steel rings (north-south & east-west)
      b.box(gx, 7.35, gz, 3.0, 0.28, 0.28, steel);
      b.box(gx, 10.15, gz, 3.0, 0.28, 0.28, steel);
      b.box(gx - 1.45, 7.5, gz, 0.28, 2.7, 0.28, steel);
      b.box(gx + 1.45, 7.5, gz, 0.28, 2.7, 0.28, steel);
      b.box(gx, 7.5, gz - 1.45, 0.28, 2.7, 0.28, steel);
      b.box(gx, 7.5, gz + 1.45, 0.28, 2.7, 0.28, steel);
      // Diagonal glowing meridian core & polar finial
      b.box(gx, 7.45, gz, 0.26, 3.2, 0.26, warmSteel, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      return true;
    }

    case 'no4svalbardseedvault': {
      // Crisp Arctic permafrost snowfield & icy foreground
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xe2e8f0);
      b.box(0, 0.7, 3.4, 12.2, 0.35, 4.2, 0xf8fafc);
      // Towering snow-draped Spitsbergen sandstone mountain ridge behind the vault
      b.box(0, 0.7, -2.4, 12.6, 3.2, 5.8, 0xcbd5e1);
      b.box(0, 3.9, -3.2, 11.2, 2.8, 4.4, 0xe2e8f0);
      b.box(-2.4, 6.7, -3.8, 5.8, 2.2, 3.2, 0xf8fafc);
      b.box(2.8, 6.7, -3.8, 5.2, 1.9, 3.0, 0xf1f5f9);
      // Iconic angular concrete wedge prow of the SVALBARD GLOBAL SEED VAULT!
      b.box(0, 0.7, -0.4, 3.6, 4.2, 5.2, 0x64748b);
      b.box(0, 1.0, 2.4, 3.3, 4.8, 2.2, 0x94a3b8);
      b.box(0, 2.4, 3.6, 3.0, 4.2, 1.2, 0x94a3b8); // dramatic cantilevered concrete prow!
      // Steel entrance ramp & recessed blast-proof vault doorway
      b.box(0, 0.7, 4.2, 2.4, 0.45, 2.8, 0x475569);
      b.box(0, 1.15, 3.85, 1.65, 2.1, 0.35, 0x1e293b);
      b.box(0, 1.55, 4.05, 0.9, 1.35, 0.14, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      // Famous glowing illuminated prism roof artwork ("Perpetual Repercussion")!
      b.box(0, 5.8, 3.4, 3.15, 1.35, 1.45, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 1.05 });
      b.box(-0.9, 6.2, 4.18, 0.75, 0.65, 0.16, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 1.1 });
      b.box(0.0, 6.45, 4.18, 0.85, 0.55, 0.16, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 1.2 });
      b.box(0.95, 6.1, 4.18, 0.7, 0.65, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 1.0 });
      // Subtle northern lights aurora shimmer bar in Arctic sky behind mountain
      b.box(0.0, 9.6, -4.6, 7.8, 0.55, 0.22, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 0.85, opacity: 0.75 });
      return true;
    }

    case 'no4alesundharbor': {
      // Deep North Sea waters & Brosundet harbor canal
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      // Iconic Mount Aksla forested granite hill rising in back-left with zigzag stairs
      b.box(-3.2, 0.55, -3.4, 6.4, 3.8, 4.4, 0x15803d);
      b.box(-3.4, 4.35, -3.6, 4.6, 2.4, 3.2, 0x166534);
      b.box(-3.4, 6.75, -3.6, 2.4, 0.85, 1.8, 0xf8fafc); // Fjellstua panoramic overlook!
      // Stone quay islands lining both sides of Brosundet canal
      b.box(-1.6, 0.55, 0.8, 8.6, 0.75, 3.2, 0x94a3b8);
      b.box(3.8, 0.55, 4.0, 5.2, 0.75, 2.4, 0x94a3b8);
      // Row of fairytale pastel JUGENDSTIL (Art Nouveau) waterfront gables & turrets!
      const houses: [number, number, number, number][] = [
        [-4.6, 2.6, 0xfbbf24, 0xb91c1c],
        [-2.8, 3.2, 0xfb923c, 0x334155],
        [-1.0, 2.8, 0xfef3c7, 0x0f766e],
        [0.8, 3.5, 0xf8fafc, 0x1e3a8a],
        [2.5, 2.7, 0xfca5a5, 0x7c2d12],
      ];
      for (const [hx, hh, wall, roof] of houses) {
        b.box(hx, 1.3, 0.5, 1.55, hh, 2.1, wall);
        b.box(hx, 1.3 + hh, 0.5, 1.65, 0.85, 2.2, roof);
        b.box(hx, 2.15 + hh, 0.5, 0.85, 0.7, 1.3, roof);
        b.box(hx, 2.1, 1.58, 0.45, 0.6, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Whimsical corner Art Nouveau conical spire turret
      b.box(0.8, 5.4, 1.2, 0.75, 1.5, 0.75, 0x0f766e);
      b.box(0.8, 6.9, 1.2, 0.25, 0.9, 0.25, 0xfacc15);
      // Iconic white Molja harbor lighthouse on the foreground breakwater jetty
      b.box(5.4, 1.3, 4.0, 1.0, 2.2, 1.0, 0xffffff);
      b.box(5.4, 3.5, 4.0, 1.1, 0.55, 1.1, 0xdc2626);
      b.box(5.4, 4.05, 4.0, 0.45, 0.45, 0.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Red fishing trawler gliding through Brosundet canal
      b.box(-1.6, 0.58, 3.6, 1.8, 0.45, 0.75, 0xdc2626);
      b.box(-1.4, 1.03, 3.6, 0.75, 0.55, 0.55, 0xffffff);
      return true;
    }

    case 'no4senjasegla': {
      // Arctic cobalt-turquoise waters of Mefjorden
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(2.0, 0.52, 2.0, 8.2, 0.1, 7.2, 0x0284c7, { opacity: 0.75 });
      // Neighboring grassy-snowy Mount Hesten ridge foreground left
      b.box(-4.4, 0.55, 2.8, 3.8, 2.2, 4.6, 0x334155);
      b.box(-4.4, 2.75, 2.8, 3.2, 0.45, 3.8, 0x15803d);
      // Iconic SEGLA SHARK-FIN FJORD PEAK slicing skyward like a colossal stone sail!
      // Wide sea-cliff base tapering steeply on the right (vertical) and sweeping diagonally from left
      b.box(0.2, 0.55, -1.2, 7.6, 1.9, 5.4, 0x1e293b);
      b.box(0.6, 2.45, -1.2, 6.2, 1.9, 4.5, 0x334155);
      b.box(1.1, 4.35, -1.2, 4.8, 1.9, 3.5, 0x475569);
      b.box(1.6, 6.25, -1.2, 3.4, 1.85, 2.6, 0x334155);
      b.box(2.1, 8.1, -1.2, 2.1, 1.7, 1.8, 0x475569);
      b.box(2.5, 9.8, -1.2, 1.1, 1.4, 1.1, 0x64748b);
      b.box(2.75, 11.2, -1.2, 0.55, 0.85, 0.65, 0xf8fafc); // knife-edge Arctic peak tip!
      // Crisp Arctic snow streaks clinging to the slanted southern ramp
      b.box(-1.6, 3.9, -0.4, 1.8, 0.45, 2.2, 0xf8fafc);
      b.box(-0.6, 5.9, -0.6, 1.5, 0.42, 1.8, 0xe2e8f0);
      b.box(0.4, 7.8, -0.8, 1.1, 0.38, 1.4, 0xf8fafc);
      return true;
    }

    case 'no4naeroyfjord': {
      // Narrow luminous emerald-jade UNESCO fjord cutting straight through the center!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x059669, { emissive: 0x047857, emissiveIntensity: 0.25 });
      b.box(0, 0.58, 0.4, 3.6, 0.12, 10.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.35 });
      // Colossal sheer U-shaped left & right canyon walls pinching down to 250 m wide!
      for (const sx of [-4.2, 4.2]) {
        b.box(sx, 0.6, -0.4, 4.6, 3.4, 11.0, 0x166534);
        b.box(sx * 1.04, 4.0, -0.6, 4.2, 3.4, 10.4, 0x334155);
        b.box(sx * 1.08, 7.4, -0.8, 3.4, 2.0, 9.6, 0x475569);
        b.box(sx * 1.1, 9.4, -1.0, 2.4, 0.75, 8.2, 0xf8fafc); // snow-dusted canyon rim!
      }
      // Silver-white hanging glacial waterfalls cascading down both vertical walls!
      b.box(-1.92, 0.75, -1.4, 0.25, 6.8, 0.55, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(1.92, 0.75, 1.0, 0.25, 6.4, 0.5, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(1.92, 0.75, -3.2, 0.22, 7.0, 0.45, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      // Tiny idyllic crimson Norwegian farmstead clinging to a green alluvial fan
      b.box(-2.2, 0.75, 3.2, 1.4, 0.45, 1.8, 0x22c55e);
      b.box(-2.2, 1.2, 3.2, 0.85, 0.65, 0.95, 0xb91c1c);
      b.box(-2.2, 1.85, 3.2, 0.95, 0.3, 1.05, 0x1e293b);
      // Sleek zero-emission white-and-cyan electric fjord sightseeing vessel gliding down center
      b.box(0.0, 0.7, 2.4, 0.95, 0.45, 2.4, 0xffffff);
      b.box(0.0, 1.15, 2.2, 0.75, 0.35, 1.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.5 });
      return true;
    }

    case 'no4nidaroscathedral': {
      // Calm Nidelva riverfront in front + colorful Trondheim Bryggene stilt wharves!
      b.box(0, 0, 4.1, 13.0, 0.5, 3.6, 0x0369a1);
      const wharves: [number, number][] = [
        [-4.5, 0xb91c1c],
        [-2.7, 0xd97706],
        [2.7, 0xeab308],
        [4.5, 0x991b1b],
      ];
      for (const [wx, col] of wharves) {
        b.box(wx, 0.5, 3.1, 1.35, 0.45, 1.35, 0x78350f); // wooden river stilts
        b.box(wx, 0.95, 2.9, 1.55, 1.65, 1.65, col);
        b.box(wx, 2.6, 2.9, 1.65, 0.55, 1.75, 0x334155);
      }
      // Cathedral churchyard terrace
      b.box(0, 0, -1.5, 13.0, 1.1, 7.8, 0x15803d);
      b.box(0, 1.1, -1.5, 10.6, 0.3, 6.4, 0x94a3b8);
      // Monumental dark-soapstone Gothic NIDAROS CATHEDRAL nave & transepts
      b.box(0, 1.4, -1.5, 5.4, 3.8, 6.0, 0x475569);
      b.box(0, 1.4, -1.5, 7.6, 3.5, 2.4, 0x334155); // transept arms
      b.box(0, 5.2, -1.5, 4.6, 1.25, 5.6, 0x0f766e); // green copper pitched roof
      // Sculpted Gothic West Front Screen with twin towers & radiant stained-glass ROSE WINDOW!
      b.box(0, 1.4, 1.55, 5.8, 4.6, 0.85, 0x64748b);
      for (const tx of [-2.35, 2.35]) {
        b.box(tx, 1.4, 1.55, 1.45, 6.6, 1.45, 0x475569);
        b.box(tx, 8.0, 1.55, 1.15, 1.4, 1.15, 0x0f766e);
        b.box(tx, 9.4, 1.55, 0.5, 1.2, 0.5, 0x14b8a6);
      }
      // Iconic glowing west Rose Window!
      b.box(0, 3.85, 2.02, 1.55, 1.55, 0.16, 0x2563eb, { emissive: 0x38bdf8, emissiveIntensity: 0.8 });
      b.box(0, 4.25, 2.1, 0.75, 0.75, 0.12, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Soaring 98 m central crossing tower & needle verdigris copper spire!
      b.box(0, 5.2, -1.5, 2.2, 3.0, 2.2, 0x475569);
      b.box(0, 8.2, -1.5, 1.5, 2.2, 1.5, 0x0d9488);
      b.box(0, 10.4, -1.5, 0.8, 2.1, 0.8, 0x14b8a6);
      b.box(0, 12.5, -1.5, 0.25, 1.3, 0.25, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      return true;
    }

    // ==========================================
    // 🇮🇸 ICELAND (+9)
    // ==========================================
    case 'is4landmannalaugar': {
      // Dark volcanic ash Highland valley floor
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x334155);
      // Iconic jagged black Laugahraun obsidian lava field on the right foreground
      b.box(3.4, 0.7, 2.4, 4.8, 1.25, 4.4, 0x0f172a);
      b.box(4.2, 1.95, 2.2, 2.8, 0.95, 2.6, 0x1e293b);
      b.box(2.2, 1.45, 3.6, 1.6, 0.7, 1.6, 0x1e293b);
      // Steaming milky-turquoise geothermal hot springs pool on left foreground!
      b.box(-2.4, 0.7, 3.0, 5.2, 0.35, 3.6, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.55 });
      b.box(-2.6, 1.25, 2.8, 1.2, 1.1, 1.0, 0xf8fafc, { opacity: 0.6 }); // rising geothermal steam!
      b.box(-1.2, 1.35, 3.4, 0.95, 0.9, 0.85, 0xf1f5f9, { opacity: 0.55 });
      // Surreal RAINBOW RHYOLITE MOUNTAINS (Brennisteinsalda) painted in ochre, sulfur, rose & moss!
      // Left emerald-moss & ochre ridge
      b.box(-3.6, 0.7, -2.0, 4.8, 2.2, 4.8, 0x65a30d);
      b.box(-3.5, 2.9, -2.2, 3.6, 1.8, 3.8, 0xd97706);
      b.box(-3.4, 4.7, -2.4, 2.3, 1.5, 2.6, 0xfacc15); // sulfur-yellow crest!
      // Central iconic terracotta, rose & sulfur Brennisteinsalda peak
      b.box(0.4, 0.7, -2.6, 5.4, 2.6, 5.2, 0xb45309);
      b.box(0.4, 3.3, -2.8, 4.2, 2.1, 4.2, 0xea580c);
      b.box(0.3, 5.4, -3.0, 3.0, 1.8, 3.0, 0xf43f5e); // rose-pink rhyolite band!
      b.box(0.3, 7.2, -3.1, 1.8, 1.4, 1.8, 0xfde047); // bright sulfur summit!
      b.box(0.3, 8.6, -3.1, 0.85, 0.65, 0.85, 0xf8fafc); // snow streak
      // Right steel-blue ash & chartreuse moss volcanic cone
      b.box(4.2, 0.7, -2.2, 4.0, 2.4, 4.4, 0x475569);
      b.box(4.2, 3.1, -2.4, 2.8, 1.9, 3.2, 0x84cc16);
      b.box(4.2, 5.0, -2.6, 1.6, 1.3, 2.0, 0xf59e0b);
      return true;
    }

    case 'is4dettifoss': {
      // Deep charcoal Jökulsárgljúfur volcanic basalt canyon floor & turbulent glacial river
      b.box(0, 0, 2.4, 13.0, 0.65, 6.8, 0x334155);
      b.box(0, 0.6, 2.8, 6.6, 0.2, 5.8, 0x94a3b8); // glacial silt torrent
      // Colossal sheer black-charcoal columnar basalt canyon walls
      b.box(-4.8, 0.65, 0.4, 3.4, 5.4, 10.6, 0x1e293b);
      b.box(4.8, 0.65, 0.4, 3.4, 5.2, 10.6, 0x1e293b);
      b.box(-4.6, 6.05, 0.2, 2.6, 0.8, 9.4, 0x334155);
      b.box(4.6, 6.05, 0.2, 2.6, 0.8, 9.4, 0x334155);
      // Upper glacial Jökulsá á Fjöllum river plateau
      b.box(0, 0.65, -3.4, 10.6, 4.8, 4.4, 0x334155);
      b.box(0, 5.45, -3.4, 7.6, 0.35, 4.0, 0x7dd3fc);
      // Monumental 100 m wide, 44 m tall roaring white-and-cyan DETTIFOSS cataract!
      b.box(0, 0.8, -0.9, 6.4, 4.9, 1.25, 0x38bdf8, { opacity: 0.88 });
      b.box(-1.8, 0.85, -0.45, 2.2, 4.75, 0.75, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(1.5, 0.85, -0.45, 2.6, 4.75, 0.75, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(-0.1, 2.4, -0.75, 0.9, 3.1, 0.95, 0x1e293b); // jagged basalt tooth splitting the lip
      // Towering billowing plumes of waterfall spray rising from the abyss!
      b.box(-1.6, 0.9, 0.8, 2.8, 2.1, 2.2, 0xf8fafc, { opacity: 0.76 });
      b.box(1.7, 0.9, 0.9, 2.8, 1.9, 2.0, 0xe0f2fe, { opacity: 0.76 });
      b.box(0.0, 2.2, 0.5, 3.6, 1.5, 1.6, 0xffffff, { opacity: 0.6 });
      return true;
    }

    case 'is4godafoss': {
      // Radiant turquoise glacial plunge basin of Skjálfandafljót
      b.box(0, 0, 1.8, 13.0, 0.65, 8.0, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      b.box(0, 0.62, 2.4, 9.6, 0.14, 5.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.4 });
      // Moss-draped dark volcanic lava banks curving in the iconic HORSESHOE arc!
      b.box(0, 0.65, -3.4, 12.8, 2.7, 4.4, 0x1e293b);
      b.box(-4.6, 0.65, -0.2, 3.6, 2.7, 4.8, 0x1e293b);
      b.box(4.6, 0.65, -0.2, 3.6, 2.7, 4.8, 0x1e293b);
      // Vibrant Icelandic emerald moss carpet crowning the basalt ledges
      b.box(-5.0, 3.35, -0.6, 2.6, 0.45, 7.6, 0x4d7c0f);
      b.box(5.0, 3.35, -0.6, 2.6, 0.45, 7.6, 0x4d7c0f);
      // Upper shallow turquoise river feeding the horseshoe lip
      b.box(0, 3.35, -3.2, 7.8, 0.3, 3.8, 0x38bdf8);
      // Symmetrical curved horseshoe waterfall curtains + central dark lava pillar dividers!
      b.box(-2.4, 0.75, -0.9, 2.2, 2.8, 0.9, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(2.4, 0.75, -0.9, 2.2, 2.8, 0.9, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(-3.1, 0.75, 0.5, 1.1, 2.75, 1.9, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.35 });
      b.box(3.1, 0.75, 0.5, 1.1, 2.75, 1.9, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.35 });
      b.box(0.0, 0.75, -1.2, 1.6, 2.8, 0.85, 0x38bdf8, { opacity: 0.9 });
      // Twin iconic dark basalt pillars standing amid the horseshoe foam
      b.box(-1.1, 0.75, -1.0, 0.85, 2.95, 1.1, 0x1e293b);
      b.box(1.1, 0.75, -1.0, 0.85, 2.95, 1.1, 0x1e293b);
      // White crescent foam ring in the plunge pool
      b.box(0.0, 0.72, 0.4, 5.4, 0.35, 1.5, 0xf8fafc, { opacity: 0.8 });
      return true;
    }

    case 'is4studlagilcanyon': {
      // Surreal electric-turquoise spring-fed Jökla river cutting straight down the center!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0d9488);
      b.box(0, 0.62, 0, 4.0, 0.14, 11.4, 0x2dd4bf, { emissive: 0x14b8a6, emissiveIntensity: 0.45 });
      // Iconic organ-pipe HEXAGONAL BASALT COLUMN walls rising in stepped ranks on BOTH banks!
      const colZ = [-4.4, -2.8, -1.2, 0.4, 2.0, 3.6, 4.8];
      for (let i = 0; i < colZ.length; i++) {
        const z = colZ[i];
        const h1 = 4.4 + ((i * 7) % 3) * 0.85;
        const h2 = 6.2 + ((i * 5) % 3) * 0.9;
        // Left bank inner & outer basalt column ranks
        b.box(-2.45, 0.65, z, 1.15, h1, 1.15, 0x334155);
        b.box(-3.65, 0.65, z - 0.2, 1.25, h2, 1.25, 0x1e293b);
        b.box(-5.0, 0.65, z, 1.5, h2 + 0.9, 1.45, 0x475569);
        // Right bank inner & outer basalt column ranks
        b.box(2.45, 0.65, z, 1.15, h1 + 0.3, 1.15, 0x334155);
        b.box(3.65, 0.65, z + 0.2, 1.25, h2 - 0.2, 1.25, 0x1e293b);
        b.box(5.0, 0.65, z, 1.5, h2 + 0.8, 1.45, 0x475569);
      }
      // Stepped low hexagonal stone terraces right at the water's edge
      b.box(-1.6, 0.65, 1.2, 0.75, 1.1, 3.4, 0x475569);
      b.box(1.6, 0.65, -1.6, 0.75, 1.25, 3.8, 0x475569);
      // Lush green East Iceland tundra grass capping the canyon rims
      b.box(-5.1, 8.2, 0, 2.4, 0.45, 10.8, 0x65a30d);
      b.box(5.1, 8.1, 0, 2.4, 0.45, 10.8, 0x65a30d);
      return true;
    }

    case 'is4dynjandifalls': {
      // Mossy dark Westfjords fjord shoreline & terraced turquoise pool base
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x1e293b);
      b.box(0, 0.68, 4.4, 8.8, 0.16, 2.6, 0x0284c7);
      // Stepped ancient Tertiary basalt mountainside rising behind the falls
      b.box(0, 0.7, -3.2, 12.2, 8.4, 4.4, 0x334155);
      b.box(-4.4, 0.7, -0.4, 3.6, 5.2, 5.2, 0x334155);
      b.box(4.4, 0.7, -0.4, 3.6, 5.2, 5.2, 0x334155);
      b.box(-4.6, 5.9, -1.6, 3.0, 3.2, 6.2, 0x475569);
      b.box(4.6, 5.9, -1.6, 3.0, 3.2, 6.2, 0x475569);
      // Green Westfjords moss tundra crest
      b.box(-3.8, 9.1, -3.2, 4.4, 0.45, 3.8, 0x4d7c0f);
      b.box(3.8, 9.1, -3.2, 4.4, 0.45, 3.8, 0x4d7c0f);
      // Iconic TRAPEZOIDAL BRIDAL-VEIL FAN of Dynjandi widening smoothly tier-by-tier!
      const tiers: [number, number, number, number][] = [
        [8.0, 1.3, -1.0, 2.6],
        [6.8, 1.3, -0.5, 3.4],
        [5.6, 1.3, 0.0, 4.3],
        [4.4, 1.3, 0.5, 5.2],
        [3.2, 1.3, 1.0, 6.2],
      ];
      for (const [ty, th, tz, tw] of tiers) {
        b.box(0, ty, tz - 0.35, tw + 0.6, th, 0.75, 0x1e293b); // dark basalt stair step
        b.box(0, ty, tz, tw, th + 0.08, 0.55, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
        b.box(0, ty + 0.1, tz + 0.22, tw - 0.5, th - 0.1, 0.25, 0xffffff);
      }
      // Six lower stepped cascades & turquoise pools descending to Arnarfjörður!
      b.box(0, 2.2, 2.1, 5.6, 0.95, 1.3, 0x38bdf8, { opacity: 0.9 });
      b.box(0, 1.3, 3.1, 4.6, 0.95, 1.2, 0x7dd3fc, { opacity: 0.9 });
      b.box(0, 0.75, 3.9, 3.8, 0.6, 0.95, 0xf0f9ff, { opacity: 0.85 });
      return true;
    }

    case 'is4thingvellirrift': {
      // Mossy tectonic rift valley floor between two separating continents
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x3f6212);
      // Crystal-clear glowing cobalt SILFRA TECTONIC FISSURE trench down the center!
      b.box(0.6, 0.25, 0.8, 2.6, 0.55, 10.2, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 });
      b.box(0.6, 0.75, 1.0, 1.5, 0.12, 9.4, 0x38bdf8, { emissive: 0x22d3ee, emissiveIntensity: 0.65 });
      // Sheer 40 m ALMANNAGJÁ basalt wall (North American Plate edge) on the left!
      b.box(-4.4, 0.7, -0.4, 4.0, 5.4, 10.6, 0x1e293b);
      b.box(-4.8, 6.1, -0.5, 3.2, 0.65, 9.8, 0x4d7c0f);
      b.box(-2.1, 0.7, -0.4, 0.85, 4.5, 9.6, 0x334155);
      // Opposite Eurasian tectonic plate lava wall rising on the right!
      b.box(4.6, 0.7, -0.4, 3.6, 4.4, 10.6, 0x334155);
      b.box(4.8, 5.1, -0.5, 3.0, 0.6, 9.8, 0x65a30d);
      // Historic Lögberg ("Law Rock") flagpole marking the 930 CE Alþingi Parliament!
      b.box(-1.5, 0.7, 1.6, 1.2, 1.1, 1.4, 0x64748b);
      b.box(-1.5, 1.8, 1.6, 0.14, 2.4, 0.14, 0xf8fafc);
      b.box(-1.1, 3.65, 1.6, 0.72, 0.45, 0.1, 0x1d4ed8); // Icelandic flag!
      b.box(-1.1, 3.82, 1.66, 0.72, 0.12, 0.04, 0xdc2626);
      // Iconic tiny white-and-black-gabled Þingvellir historic wooden chapel
      b.box(-1.4, 0.7, -2.8, 1.6, 1.4, 2.1, 0xffffff);
      b.box(-1.4, 2.1, -2.8, 1.75, 0.75, 2.25, 0x1e293b);
      b.box(-1.4, 2.85, -2.1, 0.45, 0.9, 0.45, 0xffffff);
      return true;
    }

    case 'is4vatnajokullicecave': {
      // Mirrored icy glacial cavern floor & dark volcanic sand base
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0f172a);
      b.box(0, 0.62, 0.8, 7.6, 0.16, 9.6, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      // Colossal sculpted translucent SAPPHIRE BLUE GLACIER ARCH & ICE DOME!
      // Left & right glowing compressed-ice cave walls
      b.box(-4.2, 0.65, -0.4, 3.8, 5.8, 9.6, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.35 });
      b.box(4.2, 0.65, -0.4, 3.8, 5.8, 9.6, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.35 });
      // Stepped glowing scalloped vault ceiling arching overhead!
      b.box(-2.4, 5.2, -0.4, 2.4, 1.8, 9.2, 0x0ea5e9, { emissive: 0x38bdf8, emissiveIntensity: 0.55, opacity: 0.92 });
      b.box(2.4, 5.2, -0.4, 2.4, 1.8, 9.2, 0x0ea5e9, { emissive: 0x38bdf8, emissiveIntensity: 0.55, opacity: 0.92 });
      b.box(0.0, 6.6, -0.4, 5.2, 1.6, 9.0, 0x38bdf8, { emissive: 0x7dd3fc, emissiveIntensity: 0.65, opacity: 0.9 });
      // Crisp snow-white Vatnajökull glacier ice cap crowning the top
      b.box(0.0, 8.2, -0.6, 10.6, 1.25, 8.6, 0xf8fafc);
      b.box(0.0, 9.45, -1.2, 7.8, 0.9, 6.8, 0xe0f2fe);
      // Dark volcanic tephra ash bands frozen dramatically across the sapphire walls!
      b.box(-2.35, 3.0, 1.6, 0.25, 0.45, 5.4, 0x1e293b);
      b.box(2.35, 3.6, 1.2, 0.25, 0.4, 5.8, 0x1e293b);
      // Radiant deep-blue crystal inner glow at the back of the ice cavern + hanging icicles
      b.box(0.0, 1.2, -4.4, 4.8, 5.2, 0.9, 0x2563eb, { emissive: 0x3b82f6, emissiveIntensity: 0.85 });
      for (const ix of [-1.8, -0.6, 0.7, 1.9]) {
        b.box(ix, 5.65, 3.4, 0.24, 1.15, 0.24, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.7 });
      }
      return true;
    }

    case 'is4vestrahornstokksnes': {
      // Obsidian-black Stokksnes tidal mirror beach reflecting the jagged skyline!
      b.box(0, 0, 2.4, 13.0, 0.55, 7.0, 0x0f172a);
      b.box(0, 0.52, 2.6, 11.4, 0.08, 5.2, 0x1e293b, { emissive: 0x38bdf8, emissiveIntensity: 0.18, opacity: 0.75 });
      // Sculpted wind-rippled black sand dunes tufted with golden marram grass!
      for (const [dx, dz, dh] of [[-4.2, 3.6, 1.1], [-1.2, 4.4, 0.85], [2.4, 3.9, 1.05], [4.6, 2.9, 0.95]]) {
        b.box(dx, 0.55, dz, 2.4, dh, 1.9, 0x1e293b);
        b.box(dx, 0.55 + dh, dz, 1.2, 0.45, 0.95, 0xca8a04); // golden dune grass tuft!
      }
      // Iconic sawtooth dark metallic-gabbro spires of VESTRAHORN rising like dragon teeth!
      b.box(0, 0.55, -2.6, 12.2, 2.4, 4.6, 0x1e293b);
      const peaks: [number, number, number, number][] = [
        [-4.2, 4.6, 2.6, -2.5],
        [-1.8, 6.8, 2.8, -2.7],
        [0.6, 7.8, 2.6, -2.9],
        [2.9, 6.2, 2.6, -2.6],
        [4.8, 4.2, 2.2, -2.4],
      ];
      for (const [px, ph, pw, pz] of peaks) {
        b.box(px, 2.95, pz, pw, ph * 0.55, 3.0, 0x334155);
        b.box(px, 2.95 + ph * 0.55, pz, pw * 0.62, ph * 0.35, 2.0, 0x1e293b);
        b.box(px, 2.95 + ph * 0.9, pz, pw * 0.3, ph * 0.25, 1.1, 0x475569);
        // Sharp snow ribbons accentuating the vertical gabbro flutes
        b.box(px - 0.35, 3.4, pz + 1.52, 0.35, ph * 0.65, 0.14, 0xf8fafc);
      }
      return true;
    }

    case 'is4husavikwhalebay': {
      // Calm deep-blue Arctic Skjálfandi Whale Bay waters
      b.box(0, 0, 1.8, 13.0, 0.55, 8.2, 0x0369a1);
      // Grassy coastal bluff of Húsavík on left-rear
      b.box(-2.4, 0, -2.8, 8.2, 1.55, 5.4, 0x15803d);
      b.box(4.2, 0.55, -4.4, 4.4, 2.6, 2.4, 0x475569); // snowy Kinnarfjöll peaks across bay
      b.box(4.2, 3.15, -4.4, 3.0, 1.1, 1.6, 0xf8fafc);
      // Iconic 1907 white wooden HÚSAVÍKURKIRKJA Swiss-chalet church with emerald roof!
      const cx = -2.4;
      const cz = -2.2;
      b.box(cx, 1.55, cz, 3.8, 2.3, 4.2, 0xffffff);
      b.box(cx, 1.55, cz, 4.8, 2.1, 2.0, 0xf8fafc); // cruciform cross-gables
      b.box(cx, 3.85, cz, 4.1, 1.0, 4.5, 0x15803d); // iconic emerald-green chalet roof!
      b.box(cx, 4.85, cz, 2.6, 0.85, 4.1, 0x16a34a);
      // Crisp white octagonal belfry spire with warm arched windows
      b.box(cx, 5.2, cz + 0.9, 1.35, 2.4, 1.35, 0xffffff);
      b.box(cx, 7.6, cz + 0.9, 1.05, 1.4, 1.05, 0x15803d);
      b.box(cx, 9.0, cz + 0.9, 0.35, 1.3, 0.35, 0x166534);
      b.box(cx, 2.35, cz + 2.14, 0.7, 1.1, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Traditional Icelandic brown oak whale-watching schooner with white sail!
      b.box(-1.8, 0.58, 3.4, 2.6, 0.55, 1.0, 0x78350f);
      b.box(-1.8, 1.13, 3.4, 0.18, 2.6, 0.18, 0x92400e);
      b.box(-1.3, 1.6, 3.4, 1.25, 1.75, 0.14, 0xf8fafc);
      // Dramatic breaching HUMPBACK WHALE TAIL FLUKE & white splash foam in Skjálfandi Bay!
      b.box(3.4, 0.58, 2.4, 2.6, 0.25, 2.2, 0xe0f2fe, { opacity: 0.85 });
      b.box(3.4, 0.75, 2.4, 0.8, 1.6, 0.65, 0x1e293b);
      b.box(2.7, 2.25, 2.4, 1.2, 0.65, 0.45, 0x0f172a); // left fluke
      b.box(4.1, 2.25, 2.4, 1.2, 0.65, 0.45, 0x0f172a); // right fluke
      return true;
    }

    // ==========================================
    // 🇸🇪 SWEDEN (+8)
    // ==========================================
    case 'se4drottningholmpalace': {
      // Tranquil blue Lake Mälaren in front & manicured Baroque parterre gardens behind
      b.box(0, 0, 3.6, 13.0, 0.55, 4.4, 0x0284c7);
      b.box(0, 0, -2.0, 13.0, 0.9, 7.2, 0x15803d);
      b.box(0, 0.9, 0.6, 11.8, 0.25, 2.4, 0xe2e8f0); // stone royal lakeside quay
      // Baroque boxwood parterre garden walkways & glowing fountain behind palace
      b.box(0, 0.9, -4.1, 9.6, 0.16, 2.6, 0x22c55e);
      b.box(0, 1.06, -4.1, 1.4, 0.35, 1.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.5 });
      // Symmetrical golden-ochre Swedish Baroque DROTTNINGHOLM PALACE!
      const ochre = 0xf59e0b;
      const warmCream = 0xfef3c7;
      const slateRoof = 0x334155;
      // Central grand royal pavilion
      b.box(0, 1.15, -0.8, 4.4, 3.5, 3.0, ochre);
      b.box(0, 1.15, 0.74, 2.4, 3.5, 0.2, warmCream); // neoclassical central pediment bay
      b.box(0, 4.65, -0.8, 4.6, 1.15, 3.2, slateRoof);
      b.box(0, 5.8, -0.8, 3.0, 1.05, 2.2, 0x0f766e); // copper Baroque dome crown
      b.box(0, 6.85, -0.8, 1.2, 0.85, 1.2, 0x14b8a6);
      b.box(0, 7.7, -0.8, 0.25, 0.75, 0.25, 0xfacc15);
      // Symmetrical flanking gallery wings & corner copper-domed pavilions
      for (const sx of [-3.6, 3.6]) {
        b.box(sx, 1.15, -0.8, 3.0, 2.9, 2.4, ochre);
        b.box(sx, 4.05, -0.8, 3.2, 0.85, 2.6, slateRoof);
      }
      for (const px of [-5.4, 5.4]) {
        b.box(px, 1.15, -0.6, 1.65, 3.3, 2.8, warmCream);
        b.box(px, 4.45, -0.6, 1.85, 1.0, 3.0, 0x0f766e);
        b.box(px, 5.45, -0.6, 1.05, 0.85, 1.6, 0x14b8a6);
      }
      // Illuminated palace ballroom windows across the lakeside facade
      for (const wx of [-4.0, -2.8, -0.9, 0.0, 0.9, 2.8, 4.0]) {
        b.box(wx, 2.55, 0.86, 0.42, 0.85, 0.1, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.6 });
      }
      return true;
    }

    case 'se4oresundbridge': {
      // Wide shimmering Baltic / Öresund Strait waters
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1);
      b.box(0, 0.58, 0, 12.2, 0.1, 9.6, 0x0284c7, { opacity: 0.75 });
      // Artificial emerald island of PEBERHOLM on the right where the crossing dives underground!
      b.box(4.6, 0.6, 0.2, 3.6, 0.95, 5.2, 0x16a34a);
      b.box(4.8, 1.55, 0.2, 2.6, 0.45, 3.8, 0x94a3b8);
      // Glowing Drogden undersea tunnel portal entrance on Peberholm!
      b.box(5.6, 1.55, 0.2, 1.2, 1.15, 1.8, 0x0f172a);
      b.box(5.4, 2.7, 0.2, 1.5, 0.25, 2.0, 0xf8fafc);
      b.box(5.0, 1.65, 0.2, 0.2, 0.7, 1.4, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.85 });
      // Double-deck road & rail bridge girder rising smoothly from Peberholm across the main span
      b.box(-1.5, 3.1, 0.2, 9.8, 0.65, 1.65, 0x475569);
      b.box(-1.5, 3.75, 0.2, 9.8, 0.18, 1.55, 0xe2e8f0); // upper highway deck
      b.box(3.8, 2.1, 0.2, 2.4, 0.6, 1.6, 0x64748b); // descending island ramp
      // Twin iconic 204 m H-SHAPED CONCRETE CABLE-STAYED PYLONS!
      for (const px of [-3.6, 0.8]) {
        b.box(px, 0.6, -0.75, 0.68, 9.2, 0.68, 0xf1f5f9);
        b.box(px, 0.6, 1.15, 0.68, 9.2, 0.68, 0xf1f5f9);
        b.box(px, 6.2, 0.2, 0.55, 0.45, 2.0, 0xcbd5e1); // H-pylon crossbeam
        b.box(px, 9.4, 0.2, 0.55, 0.4, 2.0, 0xf8fafc);
        // Radiating harp cable-stays fanning down to the bridge deck
        for (const [dx, cy] of [[-1.6, 4.4], [-0.9, 5.8], [0.9, 5.8], [1.6, 4.4]]) {
          b.box(px + dx, cy, -0.65, 0.14, 1.9, 0.14, 0xe2e8f0, { emissive: 0xf8fafc, emissiveIntensity: 0.3 });
          b.box(px + dx, cy, 1.05, 0.14, 1.9, 0.14, 0xe2e8f0, { emissive: 0xf8fafc, emissiveIntensity: 0.3 });
        }
      }
      // Cargo vessel passing smoothly beneath the 490 m main span
      b.box(-1.4, 0.62, 3.4, 1.2, 0.5, 2.4, 0xb91c1c);
      b.box(-1.4, 1.12, 2.9, 0.9, 0.55, 0.9, 0xffffff);
      return true;
    }

    case 'se4uppsalacathedral': {
      // Tranquil Fyris River channel in front & emerald Uppsala cathedral lawn
      b.box(0, 0, 4.4, 13.0, 0.5, 2.8, 0x0284c7);
      b.box(0, 0, -1.4, 13.0, 0.95, 8.8, 0x15803d);
      b.box(0, 0.95, -1.2, 9.8, 0.28, 7.6, 0xcbd5e1);
      // Warm rose-red brick High Gothic UPPSALA CATHEDRAL nave & choir!
      const brick = 0xb91c1c;
      const darkBrick = 0x991b1b;
      const darkCopper = 0x1e293b;
      b.box(0, 1.23, -1.6, 4.6, 4.6, 6.4, brick);
      b.box(0, 1.23, -1.4, 6.8, 4.2, 2.2, darkBrick); // transept arms
      // Gothic flying buttresses along both sides of the nave
      for (const bz of [-3.6, -2.2, -0.2]) {
        b.box(-2.7, 1.23, bz, 0.6, 3.8, 0.5, darkBrick);
        b.box(2.7, 1.23, bz, 0.6, 3.8, 0.5, darkBrick);
      }
      // Steep dark slate-copper nave roof & slender crossing flèche spire
      b.box(0, 5.83, -1.6, 4.0, 1.5, 6.0, darkCopper);
      b.box(0, 7.33, -1.4, 0.5, 2.4, 0.5, 0x0f766e);
      // Iconic 118.7 m TWIN RED-BRICK WEST TOWERS & PIERCING DARK NEEDLE SPIRES!
      for (const tx of [-1.8, 1.8]) {
        b.box(tx, 1.23, 1.6, 1.85, 6.4, 1.85, brick);
        b.box(tx, 4.6, 2.55, 0.55, 1.8, 0.14, 0x1e293b); // tall Gothic lancet window
        b.box(tx, 7.63, 1.6, 1.55, 1.6, 1.55, darkCopper);
        b.box(tx, 9.23, 1.6, 1.05, 1.9, 1.05, 0x334155);
        b.box(tx, 11.13, 1.6, 0.55, 1.9, 0.55, darkCopper);
        b.box(tx, 13.03, 1.6, 0.22, 1.4, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      }
      // Illuminated Gothic rose window & grand recessed brick west portal
      b.box(0, 4.5, 1.9, 1.45, 1.45, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(0, 1.23, 1.9, 1.5, 2.2, 0.35, 0x1e293b);
      return true;
    }

    case 'se4skulebergethighcoast': {
      // Sparkling blue Gulf of Bothnia & pine-studded post-glacial archipelago islets
      b.box(0, 0, 2.0, 13.0, 0.55, 7.8, 0x0369a1);
      for (const [ix, iz] of [[-4.2, 4.2], [3.6, 4.4], [0.8, 4.9]]) {
        b.box(ix, 0.55, iz, 2.1, 0.45, 1.6, 0xb45309); // red granite skerry
        b.box(ix, 1.0, iz, 0.85, 1.05, 0.85, 0x166534); // coastal pine
      }
      // Dramatic vivid ROSE-RED NORDINGRÅ GRANITE cliff massif of SKULEBERGET!
      b.box(0, 0.55, -2.0, 11.6, 2.5, 5.8, 0x9a3412);
      b.box(0.2, 3.05, -2.4, 9.4, 2.5, 4.8, 0xc2410c);
      b.box(0.3, 5.55, -2.8, 7.0, 2.4, 3.8, 0xb45309);
      b.box(0.3, 7.95, -3.0, 4.6, 1.2, 3.0, 0xd97706);
      // Iconic pale ancient wave-rounded cobble shoreline band at 286 m post-glacial uplift!
      b.box(-0.6, 8.2, -1.45, 3.4, 0.45, 0.65, 0xe2e8f0);
      // Lush emerald Nordic pine terraces clinging to the cliff shoulders
      for (const [px, py, pz] of [[-4.4, 3.05, 0.2], [4.4, 3.05, 0.0], [-2.8, 5.55, -0.6], [3.1, 5.55, -0.8]]) {
        b.box(px, py, pz, 1.1, 1.35, 1.1, 0x15803d);
        b.box(px, py + 1.35, pz, 0.65, 0.85, 0.65, 0x16a34a);
      }
      // Cozy red-painted Swedish summit cabin ("Toppstugan") crowning the 295 m peak!
      b.box(0.6, 9.15, -3.0, 1.6, 1.0, 1.4, 0xb91c1c);
      b.box(0.6, 10.15, -3.0, 1.75, 0.4, 1.55, 0x1e293b);
      b.box(0.6, 9.45, -2.26, 0.45, 0.4, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'se4kalmarcastle': {
      // Shimmering Baltic Kalmar Strait & sea moat encircling the island castle!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      // Grassy star-shaped earthen coastal ramparts & stone approach causeway
      b.box(0, 0.55, 0, 9.6, 1.05, 8.6, 0x15803d);
      b.box(0, 0.55, 4.6, 1.8, 0.85, 2.4, 0x94a3b8); // stone moat bridge
      // Whitewashed square Vasa Renaissance fortress curtain walls & red-tiled wings
      b.box(0, 1.6, -0.2, 7.2, 2.6, 6.4, 0xf8fafc);
      b.box(0, 4.2, -0.2, 6.8, 0.75, 6.0, 0xb91c1c);
      b.box(0, 2.2, -0.2, 4.2, 2.9, 3.6, 0x94a3b8); // recessed central courtyard well
      // Four iconic white corner Renaissance towers crowned with dark copper ONION-DOME cupolas!
      for (const [tx, tz, th] of [[-3.4, 2.8, 4.2], [3.4, 2.8, 4.2], [-3.4, -3.2, 4.6], [3.4, -3.2, 4.6]]) {
        b.box(tx, 1.6, tz, 1.7, th, 1.7, 0xf8fafc);
        b.box(tx, 1.6 + th, tz, 1.9, 0.9, 1.9, 0x1e293b); // dark bulbous onion cupola!
        b.box(tx, 2.5 + th, tz, 1.2, 0.8, 1.2, 0x0f766e);
        b.box(tx, 3.3 + th, tz, 0.3, 1.0, 0.3, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 });
      }
      // Tall central gatehouse keep ("Kuretornet") rising above the moat bridge
      b.box(0, 1.6, 2.8, 2.2, 5.2, 2.0, 0xf1f5f9);
      b.box(0, 1.6, 3.84, 1.1, 1.5, 0.2, 0x1e293b); // castle portal
      b.box(0, 6.8, 2.8, 1.8, 1.0, 1.6, 0x1e293b);
      b.box(0, 7.8, 2.8, 0.9, 1.1, 0.9, 0x0f766e);
      b.box(0, 8.9, 2.8, 0.25, 0.95, 0.25, 0xfacc15);
      return true;
    }

    case 'se4alesstenar': {
      // Sparkling Baltic Sea along the front edge below the Kåseberga headland
      b.box(0, 0, 4.2, 13.0, 0.5, 3.4, 0x0284c7);
      // Sweeping 37 m emerald-green grassy coastal ridge of Kåseberga!
      b.box(0, 0, -1.2, 13.0, 1.8, 8.2, 0x4d7c0f);
      b.box(0, 1.8, -1.4, 11.8, 0.85, 7.0, 0x65a30d);
      b.box(0, 2.65, -1.4, 10.6, 0.35, 6.0, 0x84cc16);
      // Iconic 67-meter megalithic VIKING STONE SHIP (pointed oval hull of weathered boulders)!
      // Towering prow & stern solstice alignment stones
      b.box(-4.6, 3.0, -1.4, 0.72, 2.5, 0.72, 0x94a3b8);
      b.box(4.6, 3.0, -1.4, 0.72, 2.5, 0.72, 0x94a3b8);
      // Curved northern & southern hull lines of standing granite/sandstone megaliths
      const hullPairs: [number, number, number][] = [
        [-3.6, 0.95, 1.85],
        [-2.5, 1.55, 1.7],
        [-1.3, 1.9, 1.9],
        [0.0, 2.0, 1.8],
        [1.3, 1.9, 1.85],
        [2.5, 1.55, 1.75],
        [3.6, 0.95, 1.95],
      ];
      for (const [hx, dz, hh] of hullPairs) {
        b.box(hx, 3.0, -1.4 - dz, 0.58, hh, 0.58, 0xcbd5e1);
        b.box(hx, 3.0, -1.4 + dz, 0.58, hh - 0.1, 0.58, 0x94a3b8);
      }
      // Golden solstice sunbeam stone marker glowing at center of the ship
      b.box(0.0, 3.0, -1.4, 0.85, 0.45, 0.85, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      return true;
    }

    case 'se4marstrandcarlstens': {
      // Glittering Bohuslän Skagerrak strait surrounding Marstrand Island
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      // Sun-bleached pale coastal Bohuslän granite island skerry
      b.box(0, 0.55, -0.4, 9.8, 1.8, 8.2, 0xcbd5e1);
      b.box(0, 2.35, -0.6, 7.6, 1.4, 6.2, 0x94a3b8);
      // Charming red-and-white Nordic wooden sailing-town cottages along the harborside!
      for (const [hx, col] of [[-3.2, 0xb91c1c], [-1.2, 0xf8fafc], [1.2, 0xd97706], [3.2, 0xb91c1c]]) {
        b.box(hx, 1.1, 3.1, 1.35, 1.05, 1.25, col);
        b.box(hx, 2.15, 3.1, 1.45, 0.42, 1.35, 0x334155);
      }
      // White summer sailboats gliding in Marstrand yachting harbor
      for (const sx of [-4.6, 4.6]) {
        b.box(sx, 0.58, 4.2, 1.2, 0.3, 0.55, 0xffffff);
        b.box(sx, 0.88, 4.2, 0.14, 1.6, 0.14, 0x94a3b8);
        b.box(sx + 0.32, 1.15, 4.2, 0.72, 1.1, 0.1, 0xf8fafc);
      }
      // Massive 17th-century gray-granite bastions of CARLSTENS SEA FORTRESS!
      b.box(0, 3.75, -0.8, 6.2, 2.2, 5.2, 0x64748b);
      b.box(0, 5.95, -0.8, 6.5, 0.4, 5.5, 0x475569); // stone rampart parapet
      // Towering imposing circular central granite keep commanding the Kattegat!
      b.box(0, 5.95, -0.8, 2.6, 4.4, 2.6, 0x94a3b8);
      b.box(0, 10.35, -0.8, 2.85, 0.55, 2.85, 0x475569); // crowned watchtower parapet
      b.box(0, 10.9, -0.8, 0.16, 1.65, 0.16, 0xf8fafc); // flagpole
      // Tiny blue-and-yellow Swedish flag fluttering atop Carlstens Keep!
      b.box(0.42, 11.95, -0.8, 0.8, 0.52, 0.1, 0x1d4ed8);
      b.box(0.42, 12.15, -0.74, 0.8, 0.14, 0.04, 0xfacc15);
      return true;
    }

    case 'se4sarekrapadalen': {
      // Sweeping Arctic valley floor filled with glowing glacial-silt turquoise braided water!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(0.8, 0.62, 0.8, 10.2, 0.12, 9.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.4 });
      // Braided emerald sedge & Lapland birch delta islands weaving through the Rapa River!
      const islands: [number, number, number, number][] = [
        [-1.0, 3.6, 2.4, 1.4],
        [2.2, 3.0, 2.8, 1.6],
        [0.4, 1.2, 3.2, 1.5],
        [3.6, 0.4, 2.4, 1.8],
        [-0.6, -1.2, 2.6, 1.4],
        [2.4, -2.0, 2.8, 1.5],
      ];
      for (const [ix, iz, iw, id] of islands) {
        b.box(ix, 0.65, iz, iw, 0.35, id, 0x15803d);
        b.box(ix, 1.0, iz, iw * 0.65, 0.25, id * 0.6, 0x22c55e);
      }
      // Iconic sheer rocky prow of MOUNT SKIERFE towering dramatically on the left-back!
      b.box(-4.2, 0.65, -2.0, 4.4, 4.4, 7.6, 0x334155);
      b.box(-3.8, 5.05, -2.2, 4.2, 2.8, 5.4, 0x475569);
      b.box(-2.8, 7.0, -1.4, 3.2, 1.2, 2.8, 0x64748b); // jutting sheer Skierfe overlook prow!
      b.box(-3.6, 8.2, -2.2, 3.2, 0.55, 4.2, 0x65a30d); // Arctic tundra plateau top
      // Distant snow-dusted Sarek Arctic peaks ringing the far horizon
      b.box(2.2, 0.65, -4.6, 8.6, 3.2, 2.6, 0x334155);
      b.box(0.6, 3.85, -4.6, 3.4, 2.4, 2.0, 0x475569);
      b.box(0.6, 6.25, -4.6, 2.0, 1.4, 1.4, 0xf8fafc);
      b.box(4.2, 3.85, -4.6, 3.2, 2.0, 2.0, 0x475569);
      b.box(4.2, 5.85, -4.6, 1.8, 1.2, 1.4, 0xe2e8f0);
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
