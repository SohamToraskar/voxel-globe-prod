import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 11 Batch 1 — Hong Kong (+8), Macao (+8), Bahrain (+8), Kuwait (+8) = 32 models
export function buildDeepStep11AsiaGulfVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇭🇰 HONG KONG (+8)
    // ==========================================
    case 'hk11tsingmabridge': {
      // Ma Wan shipping channel waters
      b.box(0, 0, 0, 12.6, 0.48, 9.8, 0x0369a1);
      b.box(0, 0.44, 0, 12.0, 0.12, 8.8, 0x0ea5e9, { opacity: 0.72 });
      // Rocky Tsing Yi & Ma Wan island headlands anchoring both ends
      b.box(-5.4, 0.48, 0, 2.0, 1.5, 5.2, 0x15803d);
      b.box(5.4, 0.48, 0, 2.0, 1.5, 5.2, 0x15803d);
      b.box(-5.3, 1.98, 0, 1.4, 0.7, 3.4, 0x475569);
      b.box(5.3, 1.98, 0, 1.4, 0.7, 3.4, 0x475569);
      // Twin 206 m reinforced-concrete H-frame portal towers
      const concrete = 0xe2e8f0;
      const steel = 0x94a3b8;
      const darkSteel = 0x475569;
      for (const tx of [-3.3, 3.3]) {
        // Marine pile cap pedestals
        b.box(tx, 0.48, 0, 1.35, 0.65, 3.8, 0x64748b);
        // Twin vertical pylon legs
        b.box(tx, 1.13, -1.25, 0.62, 9.6, 0.62, concrete);
        b.box(tx, 1.13, 1.25, 0.62, 9.6, 0.62, concrete);
        // Four horizontal portal crossbeams
        b.box(tx, 2.55, 0, 0.48, 0.42, 2.3, steel);
        b.box(tx, 5.6, 0, 0.48, 0.42, 2.3, steel);
        b.box(tx, 8.2, 0, 0.48, 0.42, 2.3, steel);
        b.box(tx, 10.25, 0, 0.52, 0.45, 2.5, concrete);
        // Aviation warning beacons on tower crowns
        b.box(tx, 10.75, -1.25, 0.34, 0.34, 0.34, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
        b.box(tx, 10.75, 1.25, 0.34, 0.34, 0.34, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }
      // Streamlined double-deck road-and-rail steel truss span
      b.box(0, 2.95, 0, 12.2, 0.72, 2.1, darkSteel); // Lower enclosed Airport Express rail truss
      b.box(0, 3.67, 0, 12.2, 0.24, 2.35, 0x334155); // Upper 6-lane highway roadbed
      b.box(0, 3.91, 0, 12.0, 0.08, 0.14, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.7 }); // Median lights
      // Glowing Airport Express train gliding inside the lower deck
      b.box(0.4, 3.12, 0, 3.8, 0.36, 1.45, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.5 });
      // Sweeping catenary main suspension cables & vertical hanger rods
      for (const cz of [-1.2, 1.2]) {
        for (let i = -5; i <= 5; i++) {
          const x = i * 0.62;
          const sag = (i * i) / 25;
          const cy = 4.65 + sag * 5.75;
          b.box(x, cy, cz, 0.68, 0.22, 0.22, 0xcbd5e1);
          if (Math.abs(i) <= 4 && i % 2 === 0) {
            const rodH = cy - 3.85;
            b.box(x, 3.85, cz, 0.1, rodH, 0.1, 0x94a3b8);
          }
        }
        // Backstay anchor cables descending to Tsing Yi & Ma Wan islands
        for (let s = 1; s <= 3; s++) {
          const cy = 10.1 - s * 2.1;
          b.box(-3.3 - s * 0.65, cy, cz, 0.68, 0.22, 0.22, 0xcbd5e1);
          b.box(3.3 + s * 0.65, cy, cz, 0.68, 0.22, 0.22, 0xcbd5e1);
        }
      }
      // Miniature container ship cruising beneath the main span
      b.box(0.3, 0.54, 2.6, 1.15, 0.45, 2.6, 0x991b1b);
      b.box(0.3, 0.99, 2.2, 0.85, 0.42, 0.8, 0xf97316);
      b.box(0.3, 0.99, 3.1, 0.85, 0.42, 0.75, 0x2563eb);
      b.box(0.3, 0.99, 1.5, 0.75, 0.7, 0.55, 0xf8fafc);
      return true;
    }

    case 'hk11wongtaisintemple': {
      // Stepped granite temple terrace & Good Wish Garden court
      b.box(0, 0, 0, 12.2, 0.5, 10.6, 0xd6d3d1);
      b.box(-1.1, 0.5, -1.0, 8.2, 0.55, 6.8, 0xe7e5e4);
      // Crimson ceremonial Paifang archway at front entrance
      const crimson = 0xb91c1c;
      const gold = 0xf59e0b;
      const brightGold = 0xfbbf24;
      b.box(-2.4, 0.5, 4.1, 0.42, 2.7, 0.42, crimson);
      b.box(0.2, 0.5, 4.1, 0.42, 2.7, 0.42, crimson);
      b.box(-1.1, 3.0, 4.1, 3.4, 0.48, 0.65, gold);
      b.box(-1.1, 3.48, 4.1, 2.5, 0.42, 0.52, brightGold);
      // Main Altar Hall with crimson colonnade & double-eaved golden roofs
      b.box(-1.1, 1.05, -1.2, 6.4, 2.8, 4.6, 0xfef3c7);
      for (const px of [-3.9, -2.5, -1.1, 0.3, 1.7]) {
        b.box(px, 1.05, 1.15, 0.36, 2.8, 0.36, crimson);
      }
      // Open crimson sanctuary doorway & glowing incense altar
      b.box(-1.1, 1.15, 1.12, 1.6, 1.85, 0.25, 0x450a0a);
      b.box(-1.1, 1.35, 1.18, 0.85, 0.85, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Glowing bronze joss-stick cauldron in courtyard
      b.box(-1.1, 1.05, 2.45, 0.95, 0.72, 0.95, 0x92400e);
      b.box(-1.1, 1.78, 2.45, 0.55, 0.45, 0.55, 0xfb923c, { emissive: 0xf97316, emissiveIntensity: 0.95 });
      // Lower & upper sweeping golden-glazed ceramic roof tiers
      b.box(-1.1, 3.85, -1.2, 7.6, 0.55, 5.8, gold);
      b.box(-1.1, 4.4, -1.2, 6.8, 0.45, 5.0, brightGold);
      b.box(-1.1, 4.85, -1.2, 4.8, 1.25, 3.4, crimson);
      b.box(-1.1, 6.1, -1.2, 5.9, 0.52, 4.4, gold);
      b.box(-1.1, 6.62, -1.2, 4.8, 0.46, 3.4, brightGold);
      b.box(-1.1, 7.08, -1.2, 3.8, 0.35, 0.45, 0xfde047); // Golden roof ridge
      // Good Wish Garden koi pond, vermilion bridge & Nine-Dragon ceramic wall (right)
      b.box(3.9, 0.5, 1.8, 3.6, 0.22, 4.8, 0x0d9488, { opacity: 0.82 });
      b.box(3.9, 0.72, 1.8, 3.2, 0.24, 0.9, crimson); // Arched koi footbridge
      b.box(3.9, 0.96, 1.8, 1.6, 0.22, 0.95, 0xdc2626);
      // Nine-Dragon glazed relief screen behind the garden
      b.box(4.2, 0.5, -2.5, 3.0, 2.2, 0.45, 0x0284c7);
      b.box(4.2, 1.25, -2.25, 2.5, 0.55, 0.16, brightGold);
      b.box(4.2, 2.7, -2.5, 3.3, 0.4, 0.75, gold);
      // Red silk festival lanterns & garden greenery
      for (const lx of [-3.6, -1.9, -0.3, 1.4]) {
        b.box(lx, 3.35, 1.45, 0.32, 0.4, 0.32, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.8 });
      }
      b.box(-4.8, 0.5, 3.2, 1.1, 2.2, 1.1, 0x15803d);
      b.box(4.8, 0.5, -4.0, 1.2, 2.5, 1.2, 0x166534);
      return true;
    }

    case 'hk11highislandgeopark': {
      // Emerald High Island Reservoir (left) vs turquoise South China Sea (right)
      b.box(-3.2, 0, 0, 6.2, 0.5, 10.4, 0x0f766e);
      b.box(3.1, 0, 0, 6.2, 0.5, 10.4, 0x0284c7);
      b.box(3.4, 0.46, 1.6, 5.4, 0.14, 6.2, 0x38bdf8, { opacity: 0.72 });
      // Frothy white Pacific surf breaking against cliffs & dam
      b.box(1.9, 0.5, 3.2, 1.4, 0.18, 3.2, 0xf8fafc, { opacity: 0.85 });
      // Iconic East Dam concrete embankment dividing reservoir and sea
      b.box(0.5, 0.5, 0.8, 2.2, 1.65, 8.6, 0x94a3b8);
      b.box(0.5, 2.15, 0.8, 1.8, 0.25, 8.4, 0x64748b); // Dam walkway crest
      // Interlocking giant 25-ton concrete dolosse wave-breakers along East Dam sea face!
      for (let d = 0; d < 6; d++) {
        const dz = -2.2 + d * 1.25;
        b.box(1.95, 0.55, dz, 0.9, 0.42, 0.42, 0xcbd5e1);
        b.box(2.25, 0.75, dz + 0.2, 0.42, 0.85, 0.42, 0xe2e8f0);
        b.box(1.75, 1.05, dz - 0.1, 0.45, 0.45, 0.85, 0x94a3b8);
      }
      // TOWERING 140-MILLION-YEAR GOLDEN HEXAGONAL VOLCANIC TUFF ROCK COLUMNS!
      const colPalette = [0xd97706, 0xb45309, 0xf59e0b, 0xd6b88d, 0x92400e];
      const columns: [number, number, number, number][] = [
        [-4.5, -3.4, 8.2, 0],
        [-3.5, -3.8, 9.4, 1],
        [-2.4, -3.6, 8.8, 3],
        [-1.3, -3.9, 7.6, 2],
        [-0.2, -3.5, 6.8, 0],
        [-4.8, -2.2, 7.1, 3],
        [-3.7, -2.5, 8.5, 0],
        [-2.6, -2.3, 7.4, 1],
        [-1.5, -2.5, 6.2, 3],
        [-4.2, -1.0, 5.4, 2],
        [-3.1, -1.2, 4.9, 0],
        [1.1, -3.6, 6.4, 1],
        [2.2, -3.8, 7.8, 3],
        [3.3, -3.4, 6.9, 0],
        [4.4, -3.2, 5.2, 2],
        [2.8, -2.2, 4.8, 1],
        [3.9, -2.0, 3.9, 3],
      ];
      for (const [cx, cz, ch, ci] of columns) {
        b.box(cx, 0.5, cz, 0.98, ch, 0.98, colPalette[ci]);
        b.box(cx, 0.5 + ch, cz, 0.78, 0.35, 0.78, 0x15803d); // Subtropical cliffside scrub cap
      }
      // Iconic sea-cave arch & coastal boardwalk viewing platform
      b.box(1.7, 0.5, -3.0, 1.35, 2.1, 1.4, 0x0f172a); // Dark carved sea-cave recess
      b.box(1.7, 2.6, -3.0, 1.9, 1.2, 1.6, 0xb45309); // Rock arch lintel
      // Timber geopark viewing deck overlooking the columns
      b.box(-2.2, 0.5, 2.8, 2.4, 0.45, 2.2, 0x78350f);
      b.box(-2.2, 0.95, 2.8, 2.2, 0.16, 2.0, 0xd97706);
      return true;
    }

    case 'hk11chilinnunnery': {
      // Tranquil emerald Nan Lian Garden lotus pond
      b.box(0, 0, 0, 12.2, 0.48, 10.6, 0x0f766e);
      b.box(0, 0.44, 0.5, 11.4, 0.12, 8.6, 0x14b8a6, { opacity: 0.74 });
      // Stone garden terraces left, right & rear Chi Lin cypress hall terrace
      b.box(-4.8, 0.48, 0.8, 2.4, 0.65, 7.6, 0xd6d3d1);
      b.box(4.8, 0.48, 0.8, 2.4, 0.65, 7.6, 0xd6d3d1);
      b.box(0, 0.48, -3.8, 11.6, 0.85, 2.8, 0xe7e5e4);
      // Tang-Dynasty cypress-timber Chi Lin Nunnery backdrop hall
      b.box(0, 1.33, -4.0, 7.2, 2.2, 2.1, 0x78350f);
      b.box(0, 1.5, -2.92, 5.4, 1.4, 0.16, 0xfef3c7);
      b.box(0, 3.53, -4.0, 8.2, 0.48, 2.8, 0x334155);
      b.box(0, 4.01, -4.0, 6.8, 0.42, 2.0, 0x475569);
      // CENTERPIECE: Octagonal Golden Pavilion of Absolute Perfection!
      const gold = 0xf59e0b;
      const leafGold = 0xfbbf24;
      const paleGold = 0xfef08a;
      b.box(0, 0.48, 0.8, 3.6, 0.8, 3.6, 0xa8a29e); // Stone island base
      b.box(0, 1.28, 0.8, 2.8, 2.2, 2.8, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(0, 1.55, 2.24, 1.2, 1.35, 0.16, 0x78350f); // Carved Tang doors
      // Double-tiered golden pagoda roof & gleaming spire
      b.box(0, 3.48, 0.8, 4.4, 0.45, 4.4, leafGold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 3.93, 0.8, 3.4, 0.4, 3.4, paleGold, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      b.box(0, 4.33, 0.8, 2.2, 1.15, 2.2, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(0, 5.48, 0.8, 3.3, 0.42, 3.3, leafGold, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      b.box(0, 5.9, 0.8, 2.1, 0.38, 2.1, paleGold, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(0, 6.28, 0.8, 0.35, 1.35, 0.35, paleGold, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
      // Twin iconic vermilion-red arched Zi Wu timber bridges
      const vermilion = 0xdc2626;
      b.box(-2.9, 1.15, 0.8, 2.4, 0.25, 1.1, vermilion);
      b.box(-2.9, 1.4, 0.32, 2.4, 0.35, 0.14, 0xb91c1c);
      b.box(-2.9, 1.4, 1.28, 2.4, 0.35, 0.14, 0xb91c1c);
      b.box(2.9, 1.15, 0.8, 2.4, 0.25, 1.1, vermilion);
      b.box(2.9, 1.4, 0.32, 2.4, 0.35, 0.14, 0xb91c1c);
      b.box(2.9, 1.4, 1.28, 2.4, 0.35, 0.14, 0xb91c1c);
      // Floating pink lotus blooms & sculpted bonsai black pines
      for (const [lx, lz] of [[-1.6, 3.6], [1.9, 3.8], [0.2, 4.2], [-2.2, -1.2], [2.4, -1.1]]) {
        b.box(lx, 0.54, lz, 0.65, 0.08, 0.65, 0x16a34a);
        b.box(lx, 0.62, lz, 0.26, 0.2, 0.26, 0xf472b6);
      }
      for (const [px, pz] of [[-4.9, 3.5], [4.9, 3.4], [-4.8, -1.8], [4.8, -1.8]]) {
        b.box(px, 1.13, pz, 0.32, 1.4, 0.32, 0x78350f);
        b.box(px, 2.3, pz, 1.65, 0.48, 1.5, 0x14532d);
        b.box(px + 0.25, 2.85, pz, 1.1, 0.42, 1.1, 0x15803d);
      }
      return true;
    }

    case 'hk11iccsky100': {
      // West Kowloon harbourfront promenade & Victoria Harbour water
      b.box(0, 0, 0, 12.2, 0.48, 10.6, 0x0284c7);
      b.box(0, 0.48, -0.8, 11.4, 0.65, 7.6, 0xcbd5e1);
      // Low-slung horizontal T-shaped M+ Waterfront Museum (left)
      b.box(-3.6, 1.13, 1.0, 3.8, 0.85, 2.2, 0x334155);
      b.box(-3.6, 1.98, 0.6, 3.4, 2.2, 0.72, 0x1e293b);
      b.box(-3.6, 2.4, 0.98, 2.9, 1.25, 0.1, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.75 });
      // ICC Flared Dragon-Tail Glass Skirt & Elements Podium
      const glass = 0x7dd3fc;
      const darkGlass = 0x0284c7;
      const mullion = 0xe2e8f0;
      b.box(1.2, 1.13, -0.9, 5.4, 1.65, 5.2, 0x475569);
      b.box(1.2, 1.13, 1.9, 3.8, 1.3, 1.5, glass, { opacity: 0.82 }); // Dragon-tail glass atrium skirt
      b.box(1.2, 2.78, -0.9, 4.4, 1.5, 4.4, darkGlass);
      // 484 m Tapered 108-story ICC Supertall Glass Shaft with notched corners
      b.box(1.2, 4.28, -0.9, 3.8, 3.4, 3.8, glass);
      b.box(1.2, 7.68, -0.9, 3.35, 3.6, 3.35, 0xbae6fd);
      b.box(1.2, 11.28, -0.9, 2.9, 3.1, 2.9, glass);
      // Vertical silver steel corner fins accentuating ICC's crisp silhouette
      for (const [fx, fz] of [[-0.55, 0.85], [2.95, 0.85], [-0.55, -2.65], [2.95, -2.65]]) {
        b.box(fx, 4.28, fz, 0.24, 10.1, 0.24, mullion);
      }
      // Signature nightly harbor LED light-show bands rippling across the facade
      b.box(1.2, 5.6, 1.04, 3.4, 0.32, 0.12, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 1.0 });
      b.box(1.2, 7.2, 0.84, 3.0, 0.32, 0.12, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 1.0 });
      b.box(1.2, 9.4, 0.84, 3.0, 0.32, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      b.box(1.2, 12.1, 0.58, 2.55, 0.42, 0.12, 0x67e8f9, { emissive: 0x06b6d4, emissiveIntensity: 1.1 }); // Sky100 observation band
      // Slanted rooftop crown & glowing harbour beacon
      b.box(1.2, 14.38, -0.9, 2.6, 0.55, 2.6, 0x334155);
      b.box(1.2, 14.93, -0.9, 1.8, 0.35, 1.8, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
      // Waterfront promenade trees & harbor star-ferry silhouette
      for (const tx of [-1.4, 4.4]) {
        b.box(tx, 1.13, 2.3, 0.26, 0.9, 0.26, 0x78350f);
        b.box(tx, 1.95, 2.3, 1.05, 0.85, 1.05, 0x16a34a);
      }
      b.box(3.4, 0.52, 4.0, 1.8, 0.42, 0.72, 0xf8fafc);
      b.box(3.4, 0.94, 4.0, 1.1, 0.32, 0.55, 0x15803d);
      return true;
    }

    case 'hk11manmotemple': {
      // Hilly Hollywood Road granite stepped terrace
      b.box(0, 0, 0, 12.0, 0.55, 10.2, 0x78716c);
      b.box(0, 0.55, -0.7, 10.4, 0.75, 7.6, 0xa8a29e);
      // Granite entrance steps ascending from Hollywood Road
      for (let s = 0; s < 3; s++) {
        b.box(0, 0.55 + s * 0.25, 3.6 - s * 0.5, 4.2, 0.25, 0.55, 0xd6d3d1);
      }
      // Qing-Dynasty Cantonese grey-brick main temple & Lit Shing Kung twin halls
      const greyBrick = 0x64748b;
      const granite = 0xd6d3d1;
      const greenTile = 0x059669;
      const jadeTile = 0x10b981;
      b.box(-1.5, 1.3, -1.0, 5.4, 3.5, 5.2, greyBrick);
      b.box(3.1, 1.3, -1.2, 3.6, 3.1, 4.6, 0x475569);
      // Recessed granite porch, crimson doors & golden Man Mo calligraphy lintel
      b.box(-1.5, 1.3, 1.65, 4.2, 3.0, 0.38, granite);
      b.box(-1.5, 1.3, 1.86, 1.8, 2.1, 0.2, 0x991b1b);
      b.box(-1.5, 3.55, 1.86, 2.2, 0.48, 0.22, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Warm glowing interior sanctuary & iconic HANGING SPIRAL INCENSE COILS!
      b.box(-1.5, 1.45, 1.8, 1.35, 1.7, 0.12, 0x451a03);
      for (const ix of [-2.4, -1.5, -0.6]) {
        b.box(ix, 3.4, 2.55, 0.62, 0.22, 0.62, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.7 });
        b.box(ix, 3.12, 2.55, 0.46, 0.24, 0.46, 0xfb923c, { emissive: 0xf97316, emissiveIntensity: 0.9 });
        b.box(ix, 2.86, 2.55, 0.28, 0.24, 0.28, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }
      // Ornate green-glazed Shiwan ceramic roofs with sculpted porcelain ridges
      b.box(-1.5, 4.8, -1.0, 6.2, 0.52, 6.0, greenTile);
      b.box(-1.5, 5.32, -1.0, 5.2, 0.48, 4.6, jadeTile);
      b.box(-1.5, 5.8, -1.0, 4.6, 0.55, 0.58, 0x047857); // Shiwan ceramic ridge
      b.box(-1.5, 6.35, -1.0, 3.8, 0.35, 0.32, 0xfbbf24); // Porcelain ridge figures
      // Secondary hall green ceramic roof
      b.box(3.1, 4.4, -1.2, 4.3, 0.48, 5.3, greenTile);
      b.box(3.1, 4.88, -1.2, 3.5, 0.45, 3.8, jadeTile);
      b.box(3.1, 5.33, -1.2, 3.1, 0.42, 0.45, 0xfbbf24);
      // Colonial stone retaining wall & lush banyan trees flanking Hollywood Road
      b.box(-4.9, 1.3, 2.1, 1.3, 2.8, 1.3, 0x166534);
      b.box(4.8, 1.3, 2.0, 1.2, 2.4, 1.2, 0x15803d);
      return true;
    }

    case 'hk11tenthousandbuddhas': {
      // Verdant stepped Sha Tin mountain hillside
      b.box(0, 0, 0, 12.2, 0.65, 10.6, 0x14532d);
      b.box(-0.6, 0.65, -0.8, 10.4, 0.95, 8.2, 0x166534);
      b.box(-1.2, 1.6, -1.6, 8.2, 1.05, 6.4, 0x15803d);
      // Summit monastery terrace
      b.box(-1.6, 2.65, -1.8, 6.4, 0.45, 5.6, 0xe7e5e4);
      // Iconic winding 400-step mountain stairway lined with GLEAMING GOLDEN ARHATS!
      const gold = 0xfbbf24;
      for (let s = 0; s < 6; s++) {
        const sx = 3.8 - s * 0.62;
        const sy = 0.65 + s * 0.34;
        const sz = 3.9 - s * 0.78;
        b.box(sx, sy, sz, 1.75, 0.36, 0.95, 0xd6d3d1);
        // Pair of whimsical golden Arhat statues flanking each stair segment!
        b.box(sx - 0.95, sy + 0.36, sz, 0.38, 0.92, 0.38, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 });
        b.box(sx + 0.95, sy + 0.36, sz, 0.38, 0.92, 0.38, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      }
      // ICONIC NINE-STORY OCTAGONAL VERMILION & GOLD PAGODA!
      const vermilion = 0xdc2626;
      const darkRed = 0x991b1b;
      b.box(-1.8, 3.1, -1.8, 3.2, 0.6, 3.2, 0xf8fafc); // White octagonal terrace plinth
      for (let tier = 0; tier < 7; tier++) {
        const w = 2.45 - tier * 0.19;
        const y = 3.7 + tier * 1.15;
        b.box(-1.8, y, -1.8, w, 0.78, w, tier % 2 === 0 ? vermilion : darkRed);
        b.box(-1.8, y + 0.78, -1.8, w + 0.72, 0.28, w + 0.72, 0xf59e0b); // Upturned golden eaves
        b.box(-1.8, y + 0.2, -1.8 + w * 0.51, 0.35, 0.45, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Golden lotus pagoda spire
      b.box(-1.8, 11.75, -1.8, 0.42, 1.45, 0.42, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
      // Main Monastery Hall beside the pagoda
      b.box(-3.6, 3.1, 0.1, 2.0, 1.65, 2.2, 0xfef3c7);
      b.box(-3.6, 4.75, 0.1, 2.45, 0.45, 2.65, 0xdc2626);
      // Bamboo groves framing the mountain sanctuary
      for (const [bx, by, bz] of [[-4.8, 1.6, -3.2], [4.6, 0.65, -2.8], [-4.5, 0.65, 3.4]]) {
        b.box(bx, by, bz, 0.35, 2.4, 0.35, 0x22c55e);
        b.box(bx, by + 2.0, bz, 1.4, 1.1, 1.4, 0x16a34a);
      }
      return true;
    }

    case 'hk11cheungchau': {
      // Turquoise Cheung Chau island crescent harbor & stone seawall
      b.box(0, 0, 0, 12.2, 0.48, 10.6, 0x0284c7);
      b.box(0, 0.44, 2.8, 11.4, 0.12, 4.2, 0x38bdf8, { opacity: 0.72 });
      // Car-free waterfront promenade & Pak Tai Temple forecourt
      b.box(0, 0.48, -1.5, 11.4, 0.75, 6.8, 0xd6d3d1);
      b.box(0, 1.23, -1.5, 9.8, 0.18, 5.4, 0xe7e5e4);
      // Historic 1783 Pak Tai Temple on left of courtyard
      b.box(-3.0, 1.41, -2.2, 4.2, 2.5, 3.6, 0x94a3b8);
      b.box(-3.0, 1.41, -0.35, 1.4, 1.75, 0.18, 0x991b1b);
      b.box(-3.0, 3.91, -2.2, 4.8, 0.48, 4.2, 0x059669);
      b.box(-3.0, 4.39, -2.2, 3.8, 0.42, 3.0, 0x10b981);
      b.box(-3.0, 4.81, -2.2, 3.4, 0.32, 0.36, 0xfbbf24);
      // CENTERPIECE: SOARING 14 m CHEUNG CHAU BAMBOO BUN TOWER!
      const bamboo = 0xb45309;
      const bunWhite = 0xf8fafc;
      const bunStamp = 0xf43f5e;
      b.box(2.2, 1.41, -1.0, 3.4, 0.75, 3.4, 0xdc2626); // Red festival base stage
      // Tapered bamboo scaffolding cone covered in lucky white-and-pink stamped buns!
      for (let tier = 0; tier < 9; tier++) {
        const w = 2.65 - tier * 0.24;
        const y = 2.16 + tier * 0.85;
        b.box(2.2, y, -1.0, w * 0.86, 0.85, w * 0.86, bamboo);
        // Rings of white "Ping On" lucky buns with pink stamps
        b.box(2.2, y + 0.12, -1.0, w, 0.62, w, bunWhite);
        b.box(2.2, y + 0.32, -1.0 + w * 0.51, w * 0.55, 0.24, 0.08, bunStamp);
        b.box(2.2, y + 0.32, -1.0 - w * 0.51, w * 0.55, 0.24, 0.08, bunStamp);
      }
      // Crown of lucky buns & golden festival finial
      b.box(2.2, 9.81, -1.0, 0.65, 0.65, 0.65, bunStamp, { emissive: 0xe11d48, emissiveIntensity: 0.65 });
      b.box(2.2, 10.46, -1.0, 0.22, 0.9, 0.22, 0xfbbf24);
      // Painted colorful fishing sampans bobbing in Cheung Chau harbor
      b.box(-2.8, 0.52, 3.1, 2.3, 0.45, 0.95, 0x1d4ed8);
      b.box(-2.8, 0.97, 3.1, 1.25, 0.48, 0.78, 0xfef3c7);
      b.box(2.5, 0.52, 3.4, 2.1, 0.42, 0.9, 0xdc2626);
      b.box(2.5, 0.94, 3.4, 1.1, 0.45, 0.72, 0xfbbf24);
      // Waterfront banyan trees
      b.box(4.8, 1.41, -3.2, 1.2, 2.3, 1.2, 0x15803d);
      return true;
    }

    // ==========================================
    // 🇲🇴 MACAO (+8)
    // ==========================================
    case 'mo11guialighthouse': {
      // Pine-clad Guia Hill summit plateau
      b.box(0, 0, 0, 12.2, 0.65, 10.6, 0x166534);
      b.box(0, 0.65, -0.3, 10.6, 0.95, 9.0, 0x15803d);
      // 17th-century whitewashed Portuguese granite fortress bastions
      const whitewash = 0xf8fafc;
      const ochre = 0xd97706;
      const terra = 0xc2410c;
      b.box(0, 1.6, -0.4, 8.8, 2.1, 7.2, 0x94a3b8); // Granite lower batter
      b.box(0, 3.7, -0.4, 8.6, 0.75, 7.0, whitewash); // Crenellated parapet deck
      b.box(0, 4.05, -0.4, 8.1, 0.16, 6.5, 0xd6d3d1); // Fortress courtyard
      // Corner sentry bartizan watchbox
      b.box(-4.2, 3.7, 3.0, 1.1, 1.5, 1.1, whitewash);
      b.box(-4.2, 5.2, 3.0, 1.25, 0.55, 1.25, terra);
      // Historic 1622 Nossa Senhora da Guia Chapel (left)
      b.box(-2.0, 4.2, -0.6, 3.4, 2.4, 4.2, whitewash);
      b.box(-2.0, 6.6, -0.6, 3.7, 0.62, 4.5, terra);
      b.box(-2.0, 7.22, -0.6, 2.2, 0.48, 4.1, 0x9a3412);
      b.box(-2.0, 4.4, 1.52, 0.95, 1.55, 0.16, ochre); // Ochre chapel portal
      b.box(-2.0, 7.7, 1.35, 0.24, 0.75, 0.24, 0xfbbf24); // Cross
      // ICONIC 1865 GUIA LIGHTHOUSE (East Asia's oldest modern lighthouse!)
      b.box(2.2, 4.2, -0.5, 2.25, 1.1, 2.25, ochre); // Ochre trim base
      b.box(2.2, 5.3, -0.5, 1.95, 2.8, 1.95, whitewash); // Lower cylindrical shaft
      b.box(2.2, 8.1, -0.5, 1.65, 2.4, 1.65, whitewash); // Upper tapered shaft
      b.box(2.2, 10.5, -0.5, 2.1, 0.35, 2.1, 0xb91c1c); // Red gallery ring
      // Glowing glass beacon lantern & crimson cupola dome
      b.box(2.2, 10.85, -0.5, 1.25, 1.25, 1.25, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.25 });
      b.box(2.2, 12.1, -0.5, 1.45, 0.65, 1.45, 0xdc2626);
      b.box(2.2, 12.75, -0.5, 0.24, 0.75, 0.24, 0xf8fafc);
      // Pine trees flanking Guia Hill slopes
      for (const [px, pz] of [[-5.1, 3.4], [5.1, 3.2], [-5.0, -3.6], [5.0, -3.5]]) {
        b.box(px, 0.65, pz, 0.32, 1.4, 0.32, 0x78350f);
        b.box(px, 1.9, pz, 1.45, 1.25, 1.45, 0x166534);
      }
      return true;
    }

    case 'mo11morpheustower': {
      // Sleek Cotai marble plaza & glowing cyan reflecting pools
      b.box(0, 0, 0, 12.2, 0.55, 10.4, 0x334155);
      b.box(0, 0.55, 0, 10.8, 0.25, 9.0, 0xe2e8f0);
      b.box(0, 0.72, 3.2, 8.6, 0.14, 2.0, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      // Zaha Hadid's Monolithic 40-Story Sculpted Exoskeleton Block with 3 Organic Central Voids!
      const exo = 0xf8fafc;
      const steel = 0xcbd5e1;
      const glass = 0x1e293b;
      const glow = 0x67e8f9;
      // Sculptural podium base
      b.box(0, 0.8, -0.4, 8.2, 1.45, 4.4, 0x475569);
      // Left & Right monolithic wings framing the cavernous central voids
      b.box(-2.85, 2.25, -0.4, 2.45, 10.4, 3.8, glass);
      b.box(2.85, 2.25, -0.4, 2.45, 10.4, 3.8, glass);
      // Solid sculpted crown bridging the top of the monolith
      b.box(0, 11.45, -0.4, 8.2, 1.55, 3.8, glass);
      // Two dramatic suspended sky-bridges carving THREE luminous organic voids!
      b.box(0, 4.5, -0.4, 3.5, 0.75, 2.8, 0xe2e8f0);
      b.box(0, 4.65, 1.02, 3.1, 0.36, 0.12, glow, { emissive: 0x06b6d4, emissiveIntensity: 0.9 });
      b.box(0, 8.15, -0.4, 3.5, 0.82, 2.8, 0xe2e8f0);
      b.box(0, 8.32, 1.02, 3.1, 0.38, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Central sculptural jade-carved diagonal ribs pinching the figure-eight voids
      b.box(-1.25, 6.2, -0.4, 0.65, 2.8, 3.2, exo);
      b.box(1.25, 6.2, -0.4, 0.65, 2.8, 3.2, exo);
      b.box(-1.15, 9.7, -0.4, 0.65, 2.1, 3.2, exo);
      b.box(1.15, 9.7, -0.4, 0.65, 2.1, 3.2, exo);
      // White parametric free-form steel exoskeleton lattice wrapping front & back
      for (const ez of [1.56, -2.36]) {
        // Perimeter outer steel frame
        b.box(-3.95, 2.25, ez, 0.36, 10.75, 0.24, exo);
        b.box(3.95, 2.25, ez, 0.36, 10.75, 0.24, exo);
        b.box(0, 12.75, ez, 8.25, 0.38, 0.24, exo);
        // Horizontal & diagrid exoskeleton ribs across wings
        for (let y = 3.2; y <= 11.4; y += 1.65) {
          b.box(-2.85, y, ez, 2.35, 0.24, 0.22, steel);
          b.box(2.85, y, ez, 2.35, 0.24, 0.22, steel);
        }
        // Sculpted curved exoskeleton arches framing the three central voids
        b.box(0, 2.35, ez, 3.6, 0.3, 0.22, exo);
        b.box(0, 5.2, ez, 3.4, 0.26, 0.22, exo);
        b.box(0, 8.95, ez, 3.4, 0.26, 0.22, exo);
      }
      // Ambient evening glow inside the carved voids
      b.box(0, 3.0, -0.4, 1.5, 0.22, 1.5, glow, { emissive: 0x0ea5e9, emissiveIntensity: 0.9 });
      b.box(0, 6.4, -0.4, 1.4, 0.22, 1.4, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      return true;
    }

    case 'mo11montefort': {
      // Steep verdant Mount Hill (Colina do Monte) base
      b.box(0, 0, 0, 12.2, 0.75, 10.6, 0x166534);
      b.box(0, 0.75, 0, 10.8, 0.95, 9.2, 0x15803d);
      // Imposing 17th-century Jesuit granite & rammed-earth chunambo bastions
      const granite = 0x78716c;
      const chunambo = 0xd6c7b2;
      const darkStone = 0x57534e;
      b.box(0, 1.7, 0, 9.2, 1.85, 7.6, granite); // Massive granite foundation walls
      b.box(0, 3.55, 0, 8.7, 1.95, 7.1, chunambo); // Battered oyster-shell chunambo upper ramparts
      // Four projecting trapezoid corner bastions
      b.corners(4.0, 1.7, 2.1, 3.85, 2.1, granite);
      b.corners(3.9, 3.6, 1.9, 1.95, 1.9, chunambo);
      // Upper fortress cannon deck & stone embrasure crenellations
      b.box(0, 5.5, 0, 8.4, 0.28, 6.8, 0xe7e5e4);
      for (const ex of [-3.2, -1.6, 0, 1.6, 3.2]) {
        b.box(ex, 5.78, 3.3, 0.85, 0.58, 0.4, chunambo);
        b.box(ex, 5.78, -3.3, 0.85, 0.58, 0.4, chunambo);
      }
      // Iconic historic BRONZE COASTAL CANNONS peering over Macao Peninsula!
      for (const cx of [-2.4, 0.8, 2.4]) {
        b.box(cx, 5.78, 2.85, 0.42, 0.42, 0.55, 0x78350f); // Wooden gun carriage
        b.box(cx, 6.1, 3.25, 0.28, 0.28, 1.35, 0x292524); // Cast bronze cannon barrel
      }
      // Subterranean Macao Museum glass-and-stone rooftop pavilion & shady banyans
      b.box(-1.2, 5.78, -0.8, 3.6, 1.55, 2.8, 0xf8fafc);
      b.box(-1.2, 6.1, 0.64, 2.6, 0.95, 0.12, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      b.box(-1.2, 7.33, -0.8, 3.9, 0.35, 3.1, 0x94a3b8);
      // Monumental banyan trees crowning the historic rampart park
      for (const [tx, tz] of [[2.6, -1.5], [-3.2, 1.4]]) {
        b.box(tx, 5.78, tz, 0.38, 1.25, 0.38, 0x78350f);
        b.box(tx, 6.85, tz, 1.85, 1.15, 1.85, 0x15803d);
      }
      // Warm evening heritage spotlights illuminating the bastions
      b.box(0, 1.7, 3.95, 1.4, 1.6, 0.2, darkStone); // Vaulted stone entrance tunnel
      return true;
    }

    case 'mo11stdominics': {
      // Wave-patterned black-and-white Portuguese calçada cobblestone square
      b.box(0, 0, 0, 12.0, 0.55, 10.6, 0xe7e5e4);
      for (let w = -4; w <= 4; w += 2) {
        b.box(w, 0.52, 3.6, 0.95, 0.08, 2.4, 0x334155);
      }
      // Main Baroque nave & rear 3-story Bell Tower (Museum of Sacred Art)
      const butterYellow = 0xfde047;
      const warmYellow = 0xfacc15;
      const white = 0xf8fafc;
      const shutterGreen = 0x15803d;
      const terra = 0xc2410c;
      b.box(0, 0.55, -1.2, 7.2, 4.6, 5.8, warmYellow);
      b.box(0, 5.15, -1.2, 7.6, 0.55, 6.2, terra);
      b.box(0, 5.7, -1.2, 5.8, 0.5, 5.6, 0x9a3412);
      // Iconic Butter-Yellow Baroque Facade with crisp white pilasters & green louvered shutters!
      b.box(0, 0.55, 1.85, 7.6, 5.4, 0.65, butterYellow);
      // Three tiers of crisp white horizontal cornices & vertical classical pilasters
      for (const cy of [2.5, 4.45, 5.95]) {
        b.box(0, cy, 2.22, 7.9, 0.28, 0.22, white);
      }
      for (const px of [-3.4, -1.3, 1.3, 3.4]) {
        b.box(px, 0.55, 2.2, 0.34, 5.4, 0.2, white);
      }
      // Sculpted Baroque triangular pediment & golden cross
      b.box(0, 6.23, 1.85, 5.2, 0.95, 0.58, butterYellow);
      b.box(0, 7.18, 1.85, 3.4, 0.72, 0.52, white);
      b.box(0, 7.9, 1.85, 1.8, 0.55, 0.45, butterYellow);
      b.box(0, 8.45, 1.85, 0.24, 0.95, 0.24, 0xf59e0b);
      // Central timber portal & signature FOREST-GREEN LOUVERED SHUTTERS!
      b.box(0, 0.75, 2.22, 1.55, 1.75, 0.18, 0x78350f);
      for (const [wx, wy] of [[-2.35, 1.15], [2.35, 1.15], [-2.35, 3.05], [0, 3.05], [2.35, 3.05], [-2.35, 4.85], [0, 4.85], [2.35, 4.85]]) {
        b.box(wx, wy, 2.22, 0.95, 1.05, 0.16, shutterGreen);
        b.box(wx, wy + 0.12, 2.26, 0.42, 0.72, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.35 });
      }
      // Rear 3-story Sacred Art Bell Tower rising behind the nave
      b.box(0, 5.8, -3.5, 2.4, 2.8, 2.4, butterYellow);
      b.box(0, 8.6, -3.5, 2.65, 0.55, 2.65, terra);
      return true;
    }

    case 'mo11hzmbbridge': {
      // Shimmering emerald Pearl River Estuary waters
      b.box(0, 0, 0, 12.6, 0.62, 10.2, 0x0f766e);
      b.box(0, 0.58, 0, 12.0, 0.14, 9.2, 0x14b8a6, { opacity: 0.72 });
      // Landscaped Macao Artificial Boundary-Crossing Port Island (left)
      b.box(-4.4, 0.62, 0.2, 3.6, 0.9, 6.8, 0xd6d3d1);
      b.box(-4.4, 1.52, -0.4, 2.8, 1.35, 4.0, 0xf8fafc); // Sleek Macao Port Terminal Hall
      b.box(-4.4, 2.87, -0.4, 3.1, 0.32, 4.3, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      b.box(-4.6, 1.52, 2.3, 2.4, 0.42, 1.4, 0x16a34a); // Artificial island greenbelt
      // Iconic subsea tunnel transition artificial island on far right
      b.box(5.3, 0.62, 0, 2.0, 1.15, 4.6, 0xcbd5e1);
      b.box(5.3, 1.77, 0, 1.4, 0.95, 2.8, 0xf8fafc); // Sculpted tunnel portal shell
      // Sweeping curved six-lane offshore concrete bridge viaduct
      b.box(0.8, 2.25, 0, 10.6, 0.52, 2.3, 0xe2e8f0);
      b.box(0.8, 2.77, 0, 10.6, 0.14, 1.95, 0x334155); // Six-lane asphalt expressway
      b.box(0.8, 2.91, 0, 10.2, 0.08, 0.12, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.7 });
      // Marine concrete viaduct piers descending into the Pearl River Estuary
      for (const px of [-2.0, 5.2]) {
        b.box(px, 0.62, -0.7, 0.48, 1.7, 0.48, 0x94a3b8);
        b.box(px, 0.62, 0.7, 0.48, 1.7, 0.48, 0x94a3b8);
      }
      // ICONIC TWIN SAIL-SHAPED WHITE CABLE-STAYED MARINE PYLONS!
      const white = 0xf8fafc;
      for (const tx of [0.2, 3.3]) {
        b.box(tx, 0.62, 0, 1.25, 1.7, 3.0, 0xcbd5e1); // Marine pile cap
        // Sculpted curved white sail pylon silhouette
        b.box(tx, 2.75, 0, 0.65, 6.4, 0.82, white);
        b.box(tx, 3.7, -0.95, 0.46, 4.5, 0.46, white);
        b.box(tx, 3.7, 0.95, 0.46, 4.5, 0.46, white);
        b.box(tx, 9.15, 0, 0.48, 1.4, 0.48, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
        // Fan array of cable stays linking pylon to viaduct deck
        for (const step of [-1.4, -0.8, 0.8, 1.4]) {
          const h = 4.2 - Math.abs(step) * 1.4;
          b.box(tx + step, 2.85 + h * 0.45, -0.95, 0.1, h, 0.1, 0xcbd5e1);
          b.box(tx + step, 2.85 + h * 0.45, 0.95, 0.1, h, 0.1, 0xcbd5e1);
        }
      }
      // Passing Pearl River ferry beneath the bridge
      b.box(1.8, 0.64, 3.2, 1.7, 0.42, 0.72, 0xf8fafc);
      b.box(1.8, 1.06, 3.2, 0.9, 0.32, 0.5, 0x0284c7);
      return true;
    }

    case 'mo11mandarinshouse': {
      // Tranquil stone-paved Lingnan courtyard enclosure
      b.box(0, 0, 0, 12.2, 0.5, 10.6, 0xa8a29e);
      b.box(0, 0.5, 0.5, 10.8, 0.15, 8.8, 0xd6d3d1);
      // Outer grey Cantonese brick garden wall & ICONIC CIRCULAR MOON GATE!
      const brick = 0x64748b;
      const palePlaster = 0xe2e8f0;
      const darkTile = 0x334155;
      const pearlGlow = 0xfef3c7;
      b.box(-3.5, 0.65, 4.2, 4.0, 2.6, 0.48, brick);
      b.box(3.5, 0.65, 4.2, 4.0, 2.6, 0.48, brick);
      b.box(0, 2.65, 4.2, 3.2, 0.65, 0.48, brick);
      // Sculpted stepped Moon Gate circular frame
      b.box(-1.3, 0.65, 4.2, 0.45, 2.0, 0.54, palePlaster);
      b.box(1.3, 0.65, 4.2, 0.45, 2.0, 0.54, palePlaster);
      b.box(0, 2.45, 4.2, 2.2, 0.35, 0.54, palePlaster);
      b.box(0, 3.3, 4.2, 11.4, 0.32, 0.72, darkTile); // Wall tile coping
      // Main Two-Story Mandarin's House Hall (rear) with Cantonese wok-ear gables!
      b.box(0, 0.65, -2.0, 8.8, 4.2, 4.6, palePlaster);
      b.box(-4.2, 4.85, -2.0, 0.52, 1.85, 4.8, brick); // Left scalloped wok-ear gable wall
      b.box(4.2, 4.85, -2.0, 0.52, 1.85, 4.8, brick); // Right scalloped wok-ear gable wall
      b.box(0, 4.85, -2.0, 8.1, 0.55, 5.2, darkTile);
      b.box(0, 5.4, -2.0, 7.6, 0.48, 3.8, 0x475569);
      // Warm timber balconies & glowing Indian mother-of-pearl window lattices!
      b.box(0, 2.55, 0.4, 7.2, 0.25, 0.75, 0x78350f);
      for (const wx of [-2.8, -1.0, 1.0, 2.8]) {
        b.box(wx, 1.1, 0.34, 1.05, 1.25, 0.14, pearlGlow, { emissive: 0xfde68a, emissiveIntensity: 0.4 });
        b.box(wx, 3.05, 0.34, 1.05, 1.25, 0.14, pearlGlow, { emissive: 0xfde68a, emissiveIntensity: 0.45 });
      }
      // Side courtyard wing pavilions & bamboo groves
      b.box(-4.4, 0.65, 1.4, 1.8, 2.5, 4.2, brick);
      b.box(-4.4, 3.15, 1.4, 2.1, 0.42, 4.5, darkTile);
      for (const [bx, bz] of [[3.6, 1.4], [4.1, 2.4], [-2.8, 2.6]]) {
        b.box(bx, 0.65, bz, 0.26, 2.3, 0.26, 0x22c55e);
        b.box(bx, 2.65, bz, 1.1, 0.85, 1.1, 0x16a34a);
      }
      return true;
    }

    case 'mo11kuniamlotus': {
      // Shimmering sapphire Macao Outer Harbour waters
      b.box(0, 0, 0, 12.2, 0.48, 11.2, 0x0369a1);
      b.box(0, 0.44, 0, 11.6, 0.12, 10.4, 0x0ea5e9, { opacity: 0.72 });
      // 60 m Pale Granite Sea Causeway jutting from NAPE Waterfront
      b.box(0, 0.48, 3.6, 2.1, 0.55, 4.4, 0xd6d3d1);
      for (const bz of [2.4, 3.8, 5.2]) {
        b.box(-0.92, 1.03, bz, 0.22, 0.42, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
        b.box(0.92, 1.03, bz, 0.22, 0.42, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      }
      // Circular Artificial Island Plaza & Sculptural White Multi-Petal Lotus Dome!
      const white = 0xf8fafc;
      const ivory = 0xe2e8f0;
      b.box(0, 0.48, -0.8, 6.2, 0.62, 6.2, 0xcbd5e1);
      b.box(0, 1.1, -0.8, 5.0, 0.95, 5.0, ivory);
      // Blooming white lotus petals radiating around the meditation dome
      b.box(0, 2.05, -0.8, 4.2, 1.05, 4.2, white);
      for (const [px, pz] of [[0, 1.6], [0, -3.2], [2.4, -0.8], [-2.4, -0.8]]) {
        b.box(px, 1.35, pz, 1.35, 1.35, 0.65, white);
      }
      b.box(0, 3.1, -0.8, 3.1, 0.85, 3.1, ivory);
      b.box(0, 3.95, -0.8, 2.1, 0.6, 2.1, white);
      // ICONIC 20 m GOLDEN-BRONZE KUN IAM STATUE (Goddess of Mercy)
      const bronze = 0xd97706;
      const goldBronze = 0xf59e0b;
      const halo = 0xfef08a;
      b.box(0, 4.55, -0.8, 1.55, 2.6, 1.45, bronze); // Flowing lower bronze robes
      b.box(0, 7.15, -0.8, 1.28, 2.2, 1.15, goldBronze, { emissive: 0xb45309, emissiveIntensity: 0.35 }); // Upper torso & folded arms
      b.box(0, 9.35, -0.8, 0.82, 0.95, 0.82, goldBronze, { emissive: 0xd97706, emissiveIntensity: 0.4 }); // Serene face & veiled head
      b.box(0, 10.3, -0.8, 0.56, 0.45, 0.56, halo, { emissive: 0xfbbf24, emissiveIntensity: 0.85 }); // Crown halo
      return true;
    }

    case 'mo11hacsabeach': {
      // Rolling turquoise South China Sea surf
      b.box(0, 0, 2.2, 12.2, 0.48, 6.2, 0x0284c7);
      b.box(0, 0.44, 2.4, 11.6, 0.12, 5.4, 0x38bdf8, { opacity: 0.74 });
      // Frothy white curving wave crests lapping the black sand
      b.box(0, 0.5, 0.8, 9.8, 0.14, 0.95, 0xf8fafc, { opacity: 0.88 });
      // DISTINCTIVE CHARCOAL-DARK HAC SA BLACK SAND CRESCENT!
      b.box(0, 0.35, -1.6, 12.2, 0.55, 5.4, 0x334155);
      b.box(0, 0.55, -1.0, 10.4, 0.35, 3.6, 0x1e293b); // Wet dark glauconite mineral sand
      b.box(0, 0.78, -2.8, 11.4, 0.52, 2.6, 0x475569); // Dry upper dark beach ridge
      // Rugged pale weathered Coloane granite boulders framing both headlands
      const granite = 0xa8a29e;
      const warmRock = 0x78716c;
      b.box(-4.8, 0.55, -0.6, 2.4, 2.2, 3.4, granite);
      b.box(-4.6, 2.75, -1.2, 1.8, 1.45, 2.2, warmRock);
      b.box(4.8, 0.55, -0.8, 2.4, 1.85, 3.2, granite);
      b.box(4.7, 2.4, -1.4, 1.6, 1.15, 2.0, warmRock);
      // Lush Coloane hillside & breezy casuarina pine grove behind the crescent
      b.box(0, 1.3, -4.1, 11.6, 1.15, 2.4, 0x166534);
      for (const [px, py, pz] of [
        [-4.2, 2.45, -3.8],
        [-2.0, 2.45, -4.2],
        [0.4, 2.45, -4.0],
        [2.6, 2.45, -4.2],
        [4.5, 2.45, -3.7],
      ]) {
        b.box(px, py, pz, 0.28, 1.75, 0.28, 0x78350f);
        b.box(px, py + 1.5, pz, 1.5, 1.15, 1.5, 0x15803d);
        b.box(px, py + 2.45, pz, 0.95, 0.85, 0.95, 0x22c55e);
      }
      // Coastal wooden viewing pavilion & beach umbrella
      b.box(1.5, 1.3, -2.5, 2.2, 0.35, 1.6, 0x92400e);
      b.box(1.5, 1.65, -2.5, 0.22, 1.35, 0.22, 0x78350f);
      b.box(1.5, 2.9, -2.5, 2.1, 0.32, 1.7, 0xd97706);
      return true;
    }

    // ==========================================
    // 🇧🇭 BAHRAIN (+8)
    // ==========================================
    case 'bh11pearlingpath': {
      // Sunlit coral-stone alleyway of historic Muharraq Island
      b.box(0, 0, 0, 12.2, 0.55, 10.6, 0xe7d9c1);
      b.box(0, 0.52, 2.6, 11.2, 0.14, 3.6, 0xd6c7b2);
      // Ornate Siyadi Majlis Pearl-Merchant Mansion (coral-limestone & white gypsum plaster)
      const coral = 0xfef3c7;
      const plaster = 0xf8fafc;
      const teak = 0x78350f;
      const darkTeak = 0x451a03;
      b.box(0.5, 0.55, -1.2, 7.6, 4.4, 5.4, coral);
      b.box(0.5, 4.95, -1.2, 7.9, 0.42, 5.7, plaster); // Crenellated gypsum cornice
      // Recessed Gulf pointed arches & carved teak mashrabiya balcony
      for (const ax of [-2.0, 0.5, 3.0]) {
        b.box(ax, 1.1, 1.54, 1.35, 1.85, 0.18, 0xd6c7b2);
        b.box(ax, 1.1, 1.62, 0.95, 1.5, 0.12, darkTeak);
      }
      b.box(0.5, 3.1, 1.75, 4.4, 1.25, 0.72, teak); // Projecting carved teak mashrabiya loggia
      b.box(0.5, 3.35, 2.14, 3.8, 0.72, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // ICONIC FOUR-SIDED BAHRAINI BADGIR WIND-CATCHER TOWER!
      b.box(-2.4, 5.37, -1.4, 2.35, 4.2, 2.35, plaster);
      b.box(-2.4, 5.7, -0.2, 1.45, 2.9, 0.16, 0x334155); // Wind-catcher intake louvers
      b.box(-2.4, 5.7, -2.6, 1.45, 2.9, 0.16, 0x334155);
      b.box(-1.2, 5.7, -1.4, 0.16, 2.9, 1.45, 0x334155);
      b.box(-3.6, 5.7, -1.4, 0.16, 2.9, 1.45, 0x334155);
      b.box(-2.4, 9.57, -1.4, 2.65, 0.42, 2.65, coral); // Flared wind-tower cap
      // Luminous modern UNESCO PEARL-SHAPED STREETLAMPS lining the Pearling Path!
      for (const lx of [-4.2, -0.8, 3.2]) {
        b.box(lx, 0.65, 3.4, 0.22, 1.9, 0.22, 0x475569);
        b.box(lx, 2.55, 3.4, 0.65, 0.65, 0.65, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.95 });
      }
      // Courtyard date palm
      b.box(4.8, 0.55, 1.4, 0.34, 3.4, 0.34, 0x92400e);
      b.box(4.8, 3.95, 1.4, 2.1, 0.55, 2.1, 0x16a34a);
      b.box(4.8, 4.45, 1.4, 1.3, 0.4, 1.3, 0x22c55e);
      return true;
    }

    case 'bh11dilmunmounds': {
      // Sun-baked desert plains of A'ali village
      b.box(0, 0, 0, 12.2, 0.55, 10.6, 0xd6b88d);
      b.box(0, 0.52, 0, 11.4, 0.16, 9.8, 0xe7d2b0);
      // MONUMENTAL 15 m ROYAL DILMUN BURIAL MOUND (UNESCO World Heritage!)
      const ochre = 0xd97706;
      const desertSand = 0xc2955d;
      const limestone = 0xe7e5e4;
      const darkStone = 0x78716c;
      // Outer limestone retaining ring wall
      b.box(-0.6, 0.68, -0.6, 7.6, 1.05, 7.6, limestone);
      // Stepped golden-ochre Bronze Age royal tumulus dome
      b.box(-0.6, 1.73, -0.6, 6.7, 1.15, 6.7, desertSand);
      b.box(-0.6, 2.88, -0.6, 5.5, 1.15, 5.5, ochre);
      b.box(-0.6, 4.03, -0.6, 4.2, 1.05, 4.2, desertSand);
      b.box(-0.6, 5.08, -0.6, 2.8, 0.9, 2.8, 0xb45309);
      b.box(-0.6, 5.98, -0.6, 1.5, 0.55, 1.5, desertSand);
      // Excavated Bronze Age double-chambered corbelled limestone burial vault!
      b.box(-0.6, 0.68, 3.15, 2.4, 1.9, 1.1, darkStone);
      b.box(-0.6, 0.9, 3.45, 1.35, 1.35, 0.65, 0x1c1917);
      b.box(-0.6, 1.15, 3.35, 0.72, 0.55, 0.4, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 }); // Illuminated tomb chamber
      // Two smaller subsidiary Dilmun tumuli framing the necropolis
      b.box(4.1, 0.68, 2.0, 3.1, 0.85, 3.1, desertSand);
      b.box(4.1, 1.53, 2.0, 2.2, 0.75, 2.2, ochre);
      b.box(4.1, 2.28, 2.0, 1.25, 0.55, 1.25, desertSand);
      b.box(-4.4, 0.68, 2.8, 2.5, 0.75, 2.5, desertSand);
      b.box(-4.4, 1.43, 2.8, 1.65, 0.65, 1.65, ochre);
      // Traditional A'ali terracotta pottery amphorae beside the archaeological trail
      b.box(2.0, 0.68, 3.8, 0.45, 0.72, 0.45, 0xc2410c);
      b.box(2.6, 0.68, 4.0, 0.38, 0.55, 0.38, 0x9a3412);
      // Desert acacia shrubs
      b.box(4.4, 0.68, -3.5, 1.1, 0.85, 1.1, 0x15803d);
      b.box(-4.8, 0.68, -3.6, 0.95, 0.75, 0.95, 0x166534);
      return true;
    }

    case 'bh11aradfort': {
      // Turquoise Muharraq Bay edge & dry defensive moat
      b.box(0, 0, 0, 12.2, 0.48, 10.6, 0x0284c7);
      b.box(0, 0.48, -0.3, 10.4, 0.65, 8.8, 0xe7d2b0); // Island fortress apron
      b.box(0, 0.75, -0.3, 8.2, 0.35, 6.8, 0xd6b88d); // Inner raised citadel court
      // CRISP 15th-CENTURY SQUARE CORAL-LIMESTONE FORT & FOUR CYLINDRICAL BASTIONS!
      const coral = 0xf5deb3;
      const warmStone = 0xd9b98b;
      const trim = 0xfef3c7;
      // Square curtain walls
      b.box(0, 1.1, -0.3, 6.6, 3.4, 6.0, coral);
      b.box(0, 2.3, -0.3, 5.2, 2.4, 4.6, 0xc2955d); // Recessed central open courtyard
      // Four bold cylindrical corner bastions studded with arrow slits!
      for (const [bx, bz] of [[-3.3, 2.7], [3.3, 2.7], [-3.3, -3.3], [3.3, -3.3]]) {
        b.box(bx, 1.1, bz, 2.15, 4.5, 2.15, warmStone);
        b.box(bx, 5.6, bz, 2.35, 0.45, 2.35, trim); // Crenellated tower rim
        b.box(bx, 3.6, bz + (bz > 0 ? 1.1 : -1.1), 0.25, 0.85, 0.14, 0x1c1917); // Arrow slit
      }
      // Crenellated merlon parapet teeth along front & rear walls
      for (const mx of [-1.8, -0.6, 0.6, 1.8]) {
        b.box(mx, 4.5, 2.65, 0.55, 0.48, 0.35, trim);
        b.box(mx, 4.5, -3.25, 0.55, 0.48, 0.35, trim);
      }
      // Arched palm-wood entrance portal & warm evening golden floodlights!
      b.box(0, 1.1, 2.76, 1.55, 2.1, 0.24, 0x78350f);
      for (const fx of [-2.0, 2.0]) {
        b.box(fx, 1.15, 3.35, 0.32, 0.32, 0.32, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }
      // Coastal date palms framing Arad Bay
      for (const [px, pz] of [[-4.7, 3.4], [4.7, 3.4], [4.7, -3.5]]) {
        b.box(px, 1.1, pz, 0.3, 2.8, 0.3, 0x78350f);
        b.box(px, 3.9, pz, 1.85, 0.5, 1.85, 0x16a34a);
      }
      return true;
    }

    case 'bh11nationalmuseum': {
      // Shimmering turquoise Manama Bay waterfront
      b.box(0, 0, 0, 12.2, 0.48, 10.6, 0x0284c7);
      b.box(0, 0.44, 2.4, 11.4, 0.12, 4.8, 0x38bdf8, { opacity: 0.72 });
      // Artificial peninsula travertine waterfront promenade
      b.box(-0.6, 0.48, -1.6, 10.6, 0.68, 6.4, 0xf1f5f9);
      // Iconic White Travertine Geometric Museum Cubes & Glazed Atrium!
      const travertine = 0xf8fafc;
      const ivory = 0xe2e8f0;
      const glass = 0x38bdf8;
      b.box(-2.8, 1.16, -2.0, 4.2, 3.4, 3.8, travertine); // Main Exhibition Cube
      b.box(-2.8, 4.56, -2.0, 4.45, 0.32, 4.05, ivory);
      b.box(1.5, 1.16, -2.2, 3.6, 2.8, 3.4, ivory); // Secondary Gallery Pavilion
      b.box(1.5, 3.96, -2.2, 3.85, 0.28, 3.65, travertine);
      // Luminous glazed turquoise museum atrium linking the travertine cubes
      b.box(-0.55, 1.16, -1.4, 2.4, 3.8, 2.4, glass, { emissive: 0x0284c7, emissiveIntensity: 0.45, opacity: 0.86 });
      b.box(-0.55, 4.96, -1.4, 2.8, 0.26, 2.8, travertine);
      // Sculptural outdoor Dilmun courtyard gateway arch
      b.box(-3.8, 1.16, 0.8, 0.42, 2.2, 0.42, travertine);
      b.box(-1.6, 1.16, 0.8, 0.42, 2.2, 0.42, travertine);
      b.box(-2.7, 3.36, 0.8, 2.75, 0.38, 0.48, travertine);
      // TRADITIONAL BAHRAINI WOODEN PEARL DHOW moored at the museum jetty!
      b.box(2.4, 0.54, 2.8, 3.4, 0.58, 1.25, 0x78350f);
      b.box(3.9, 0.95, 2.8, 0.72, 0.65, 0.75, 0x92400e); // Curved dhow prow
      b.box(2.4, 1.12, 2.8, 0.16, 3.8, 0.16, 0x451a03); // Tall tilted mast
      b.box(2.55, 2.4, 2.8, 2.2, 2.2, 0.14, 0xfef3c7); // Billowing cream lateen sail
      // Waterfront palms
      b.box(4.2, 1.16, -0.2, 0.28, 2.5, 0.28, 0x78350f);
      b.box(4.2, 3.66, -0.2, 1.65, 0.45, 1.65, 0x16a34a);
      return true;
    }

    case 'bh11riffafort': {
      // Dramatic golden-ochre Hunanaiya Valley limestone cliff escarpment!
      b.box(0, 0, 0, 12.2, 0.75, 10.6, 0xc2955d);
      b.box(0, 0.75, -0.9, 10.8, 1.35, 8.2, 0xd6b88d);
      b.box(0, 2.1, -1.3, 9.6, 1.25, 7.0, 0xe7d2b0);
      // 1812 RIFFA FORT (Sheikh Salman bin Ahmed Royal Fortress) crowning the cliff!
      const gypsum = 0xfef3c7;
      const limestone = 0xf5deb3;
      const trim = 0xf8fafc;
      b.box(-0.4, 3.35, -1.5, 7.6, 2.85, 5.6, gypsum);
      b.box(-0.4, 4.35, -1.5, 5.8, 2.0, 3.8, 0xd6b88d); // Inner royal courtyard
      // Recessed pointed Gulf colonnade arches overlooking the valley
      for (const ax of [-2.4, -0.4, 1.6]) {
        b.box(ax, 3.7, 1.34, 1.1, 1.55, 0.16, 0x78350f);
      }
      // Corner square royal watchtower & circular cliffside turret
      b.box(-3.6, 3.35, -3.5, 2.1, 4.4, 2.1, limestone);
      b.box(-3.6, 7.75, -3.5, 2.35, 0.45, 2.35, trim);
      b.box(3.2, 3.35, 0.9, 1.85, 3.6, 1.85, limestone);
      b.box(3.2, 6.95, 0.9, 2.05, 0.42, 2.05, trim);
      // Crenellated desert battlements along cliff rim
      for (const mx of [-2.6, -1.2, 0.2, 1.6]) {
        b.box(mx, 6.2, 1.22, 0.55, 0.45, 0.35, trim);
      }
      // Cantilevered wooden cliffside terrace balcony
      b.box(0.2, 3.25, 2.2, 3.2, 0.28, 1.4, 0x78350f);
      // Bahraini crimson-and-white royal flag flying on watchtower
      b.box(-3.6, 8.2, -3.5, 0.14, 1.85, 0.14, 0xe2e8f0);
      b.box(-2.95, 9.25, -3.5, 1.15, 0.65, 0.12, 0xdc2626);
      b.box(-3.42, 9.25, -3.5, 0.32, 0.65, 0.14, 0xf8fafc);
      return true;
    }

    case 'bh11alkhamismosque': {
      // Sunlit ancient archaeological precinct along Sheikh Salman Road
      b.box(0, 0, 0, 12.2, 0.65, 10.6, 0xe7d2b0);
      b.box(0, 0.65, -0.3, 10.0, 0.62, 8.4, 0xd6c7b2);
      // Weathered medieval coral-limestone prayer hall ruins & pointed Gulf arches
      const stone = 0xe7e5e4;
      const weathered = 0xd6d3d1;
      const cream = 0xfef3c7;
      // Perimeter sanctuary walls & carved rear qibla mihrab niche
      b.box(0, 1.27, -3.5, 8.2, 2.6, 0.72, weathered);
      b.box(-4.1, 1.27, -1.2, 0.65, 1.8, 4.8, weathered);
      b.box(4.1, 1.27, -1.2, 0.65, 1.8, 4.8, weathered);
      b.box(0, 1.38, -3.08, 1.35, 1.95, 0.35, 0xb45309); // Recessed Kufic mihrab
      // Rows of ancient prayer-hall stone piers & broken pointed arches
      for (const px of [-3.0, -1.0, 1.0, 3.0]) {
        b.box(px, 1.27, -1.2, 0.75, 2.55, 0.75, stone);
        b.box(px, 1.27, 1.2, 0.75, 2.05, 0.75, weathered);
      }
      b.box(-2.0, 3.45, -1.2, 2.5, 0.6, 0.65, stone); // Intact stone arch lintel
      b.box(2.0, 3.45, -1.2, 2.5, 0.6, 0.65, stone);
      b.box(0, 3.45, -1.2, 2.2, 0.52, 0.6, weathered);
      // ICONIC TWIN SLENDER CREAM-LIMESTONE MINARETS OF AL-KHAMIS!
      for (const mx of [-2.4, 2.4]) {
        b.box(mx, 1.27, 2.3, 1.8, 2.6, 1.8, weathered); // Square foundation base
        b.box(mx, 3.87, 2.3, 1.45, 3.8, 1.45, cream); // Lower cylindrical minaret shaft
        b.box(mx, 7.67, 2.3, 1.75, 0.38, 1.75, stone); // Muezzin balcony ring
        b.box(mx, 8.05, 2.3, 1.15, 2.5, 1.15, cream); // Upper slender shaft
        b.box(mx, 10.55, 2.3, 0.82, 0.95, 0.82, 0xd6b88d); // Tapered conical cap
        b.box(mx, 11.5, 2.3, 0.22, 0.68, 0.22, 0xf59e0b); // Finial
      }
      // Desert palms bordering the ancient mosque courtyard
      for (const [px, pz] of [[-4.9, -2.5], [4.9, -2.5]]) {
        b.box(px, 0.65, pz, 0.34, 2.8, 0.34, 0x78350f);
        b.box(px, 3.45, pz, 1.9, 0.55, 1.9, 0x16a34a);
      }
      return true;
    }

    case 'bh11kingfahdcauseway': {
      // Luminous turquoise shallows of the Gulf of Bahrain
      b.box(0, 0, 0, 12.6, 0.6, 10.4, 0x0284c7);
      b.box(0, 0.56, 0, 12.0, 0.14, 9.4, 0x38bdf8, { opacity: 0.74 });
      // Landscaped Artificial Island Hub supporting the iconic 65 m Twin Observation Towers
      b.box(2.2, 0.6, -1.9, 5.4, 0.78, 5.2, 0xd6d3d1);
      b.box(2.2, 1.38, -1.9, 4.6, 0.25, 4.4, 0x16a34a); // Island palm park
      b.box(-3.6, 0.6, -2.1, 3.8, 0.72, 4.2, 0xd6d3d1); // Second artificial causeway hub
      // Sweeping elevated concrete box-girder King Fahd Causeway viaduct
      b.box(0, 2.55, 2.2, 12.4, 0.58, 2.3, 0xe2e8f0);
      b.box(0, 3.13, 2.2, 12.4, 0.14, 1.95, 0x334155); // Causeway expressway
      b.box(0, 3.27, 2.2, 11.8, 0.08, 0.12, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.75 });
      // Arched central navigation span & twin marine piers
      b.box(-1.6, 2.95, 2.2, 3.6, 0.48, 2.35, 0xf8fafc); // Raised main sea-navigation hump
      for (const px of [-4.8, -0.4, 3.8]) {
        b.box(px, 0.6, 1.5, 0.55, 2.0, 0.55, 0x94a3b8);
        b.box(px, 0.6, 2.9, 0.55, 2.0, 0.55, 0x94a3b8);
      }
      // ICONIC 65 m FLARED OCTAGONAL BAHRAIN BORDER OBSERVATION TOWERS!
      const concrete = 0xf8fafc;
      const glass = 0x38bdf8;
      for (const [tx, th] of [[2.2, 5.8], [-3.6, 4.6]]) {
        b.box(tx, 1.5, -1.9, 2.6, 0.9, 2.6, 0xcbd5e1); // Podium
        b.box(tx, 2.4, -1.9, 1.4, th, 1.4, concrete); // Fluted concrete core shaft
        b.box(tx, 2.4 + th, -1.9, 2.5, 0.65, 2.5, 0xe2e8f0);
        b.box(tx, 3.05 + th, -1.9, 3.5, 1.35, 3.5, glass, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 });
        b.box(tx, 4.4 + th, -1.9, 3.8, 0.42, 3.8, concrete); // Overhanging canopy rim
        b.box(tx, 4.82 + th, -1.9, 2.4, 0.65, 2.4, 0xe2e8f0);
        b.box(tx, 5.47 + th, -1.9, 0.28, 1.5, 0.28, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
      }
      // Date palms on the artificial island plaza
      for (const [px, pz] of [[0.4, -3.3], [4.0, -3.3]]) {
        b.box(px, 1.5, pz, 0.26, 1.9, 0.26, 0x78350f);
        b.box(px, 3.4, pz, 1.45, 0.45, 1.45, 0x15803d);
      }
      return true;
    }

    case 'bh11alareenpark': {
      // Sun-warmed Sakhir desert sands & layered limestone desert escarpment
      b.box(0, 0, 0, 12.2, 0.65, 10.6, 0xd6b88d);
      b.box(-2.0, 0.65, -3.4, 7.6, 1.65, 3.6, 0xc2955d);
      b.box(-2.8, 2.3, -3.8, 5.2, 1.35, 2.6, 0xb45309);
      b.box(3.4, 0.65, -3.6, 3.8, 1.1, 2.8, 0xc2955d);
      // Lush spring-fed turquoise desert oasis pool
      b.box(1.4, 0.58, 1.2, 5.6, 0.22, 4.6, 0x0d9488, { opacity: 0.82 });
      b.box(1.4, 0.64, 1.2, 4.4, 0.16, 3.4, 0x2dd4bf, { opacity: 0.72 });
      // Verdant oasis grass rim & towering date palms
      b.box(1.4, 0.65, -1.3, 6.4, 0.35, 1.4, 0x15803d);
      for (const [px, pz] of [[4.2, -1.6], [2.4, -2.2], [-0.8, -1.8], [4.5, 2.8]]) {
        b.box(px, 0.75, pz, 0.32, 3.1, 0.32, 0x78350f);
        b.box(px, 3.85, pz, 2.1, 0.58, 2.1, 0x16a34a);
        b.box(px, 4.38, pz, 1.35, 0.42, 1.35, 0x22c55e);
      }
      // Elevated wooden eco-observation hide overlooking the sanctuary (left)
      b.box(-3.4, 0.65, 1.2, 3.2, 1.3, 2.6, 0x78350f); // Timber stilts & deck
      b.box(-3.4, 1.95, 1.2, 2.9, 1.75, 2.3, 0x92400e);
      b.box(-3.4, 2.6, 2.38, 2.1, 0.55, 0.14, 0x1e293b); // Viewing slit
      b.box(-3.4, 3.7, 1.2, 3.5, 0.48, 2.9, 0xd97706); // Shaded pitched roof
      // GRACEFUL SNOW-WHITE ARABIAN ORYX HERD grazing by the oasis!
      for (const [ox, oz] of [[-0.4, 2.2], [2.2, 3.7], [-2.2, 3.9]]) {
        b.box(ox, 1.15, oz, 1.3, 0.68, 0.6, 0xf8fafc); // Snow-white body
        b.box(ox - 0.45, 0.65, oz - 0.18, 0.18, 0.55, 0.18, 0x334155); // Dark Arabian oryx legs
        b.box(ox + 0.45, 0.65, oz - 0.18, 0.18, 0.55, 0.18, 0x334155);
        b.box(ox - 0.45, 0.65, oz + 0.18, 0.18, 0.55, 0.18, 0x334155);
        b.box(ox + 0.45, 0.65, oz + 0.18, 0.18, 0.55, 0.18, 0x334155);
        b.box(ox + 0.64, 1.62, oz, 0.44, 0.54, 0.42, 0xf8fafc); // Head & neck
        b.box(ox + 0.54, 2.16, oz - 0.1, 0.1, 0.95, 0.1, 0x1e293b); // Iconic long straight spear horns!
        b.box(ox + 0.54, 2.16, oz + 0.1, 0.1, 0.95, 0.1, 0x1e293b);
      }
      return true;
    }

    // ==========================================
    // 🇰🇼 KUWAIT (+8)
    // ==========================================
    case 'kw11jaccculture': {
      // Sleek Gulf Road marble plaza & choreographed musical fountain pool
      b.box(0, 0, 0, 12.4, 0.55, 10.6, 0x334155);
      b.box(0, 0.55, 0, 11.4, 0.22, 9.6, 0xe2e8f0);
      // Musical reflecting fountain basin & dancing illuminated water jets!
      b.box(0, 0.72, 3.1, 7.6, 0.16, 2.6, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      for (const fx of [-2.4, -1.2, 0, 1.2, 2.4]) {
        const fh = 1.65 - Math.abs(fx) * 0.35;
        b.box(fx, 0.88, 3.1, 0.24, fh, 0.24, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.9 });
      }
      // ICONIC CLUSTER OF FOUR FACETED TITANIUM ARABESQUE JEWEL SHELLS!
      const titanium = 0xd6c7b2;
      const champagne = 0xfef3c7;
      const filigree = 0xf59e0b;
      // Central National Theatre faceted titanium jewel
      b.box(0, 0.77, -1.6, 4.6, 3.6, 4.0, titanium);
      b.box(0, 4.37, -1.6, 3.6, 1.35, 3.2, champagne);
      b.box(0, 5.72, -1.6, 2.1, 0.75, 2.0, titanium);
      b.box(0, 2.0, 0.44, 3.4, 1.9, 0.16, filigree, { emissive: 0xd97706, emissiveIntensity: 0.8 }); // Glowing Islamic lattice facade
      // Left Concert Hall crystalline jewel
      b.box(-3.8, 0.77, -0.6, 3.0, 2.8, 3.2, champagne);
      b.box(-3.8, 3.57, -0.6, 2.2, 1.05, 2.4, titanium);
      b.box(-3.8, 1.75, 1.04, 2.1, 1.4, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Right Music Centre & Conference faceted jewels
      b.box(3.8, 0.77, -0.6, 3.0, 2.6, 3.2, champagne);
      b.box(3.8, 3.37, -0.6, 2.1, 1.0, 2.3, titanium);
      b.box(3.8, 1.7, 1.04, 2.1, 1.35, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Rear Cultural Archive jewel
      b.box(0, 0.77, -4.0, 3.2, 2.1, 1.8, 0xcbd5e1);
      // Warm plaza palms & promenade lighting
      for (const px of [-5.0, 5.0]) {
        b.box(px, 0.77, 3.4, 0.26, 2.0, 0.26, 0x78350f);
        b.box(px, 2.77, 3.4, 1.35, 0.42, 1.35, 0x16a34a);
      }
      return true;
    }

    case 'kw11scientificcenter': {
      // Shimmering Persian Gulf waters off Salmiya's Ras Al-Ardh peninsula
      b.box(0, 0, 0, 12.2, 0.48, 10.6, 0x0284c7);
      b.box(0, 0.44, 2.2, 11.4, 0.12, 5.0, 0x38bdf8, { opacity: 0.74 });
      // Sandstone marina breakwater & Salmiya waterfront plaza
      b.box(-0.8, 0.48, -1.6, 10.2, 0.65, 6.2, 0xe7d2b0);
      // Marine Aquarium, Discovery Place & Domed IMAX Theater
      const sandstone = 0xf5deb3;
      const sailWhite = 0xf8fafc;
      b.box(-1.6, 1.13, -1.8, 7.2, 2.5, 4.2, sandstone);
      // Glowing cyan marine shark-reef viewing facade
      b.box(-1.6, 1.65, 0.34, 4.8, 1.45, 0.16, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.75 });
      // Iconic IMAX Dome (left)
      b.box(-4.2, 3.63, -2.2, 2.3, 1.1, 2.3, 0xcbd5e1);
      b.box(-4.2, 4.73, -2.2, 1.5, 0.65, 1.5, sailWhite);
      // THREE SOARING BILLOWING WHITE TENSILE SAIL-CANOPY ROOFS!
      for (const [sx, sh] of [[-2.6, 3.4], [-0.4, 4.1], [1.6, 3.1]]) {
        b.box(sx, 3.63, -1.6, 0.22, sh, 0.22, 0x94a3b8); // Steel tension mast
        b.box(sx, 3.63 + sh * 0.42, -1.6, 2.25, 0.36, 3.6, sailWhite);
        b.box(sx, 3.63 + sh * 0.68, -1.6, 1.55, 0.34, 2.6, 0xe0f2fe);
        b.box(sx, 3.63 + sh * 0.88, -1.6, 0.85, 0.28, 1.5, sailWhite);
      }
      // HISTORIC 1938 KUWAITI WOODEN BOOM DHOW "FATEH AL-KHAIR" in the harbor!
      b.box(2.2, 0.54, 2.9, 3.8, 0.65, 1.35, 0x78350f);
      b.box(4.0, 0.95, 2.9, 0.9, 0.65, 0.78, 0x92400e); // Double-ended boom stempost
      b.box(0.4, 0.95, 2.9, 0.75, 0.55, 0.75, 0x92400e);
      b.box(2.2, 1.19, 2.9, 0.18, 4.1, 0.18, 0x451a03); // Main teak mast
      b.box(2.4, 2.55, 2.9, 2.3, 2.15, 0.14, 0xfef3c7); // Furled/billowing cream dhow sail
      return true;
    }

    case 'kw11redpalace': {
      // Sun-drenched Al Jahra desert oasis sands
      b.box(0, 0, 0, 12.2, 0.55, 10.6, 0xd6b88d);
      b.box(0, 0.52, 0, 11.4, 0.14, 9.8, 0xe7d2b0);
      // ICONIC 1896 TERRACOTTA-RED MUDBRICK FORTRESS (AL-QASR AL-AHMAR)!
      const redClay = 0xb91c1c;
      const warmTerra = 0xc2410c;
      const ochreBrick = 0x9a3412;
      // Massive battered terracotta-red fortress walls enclosing inner oasis court
      b.box(0, 0.66, -0.4, 8.2, 3.15, 7.0, warmTerra);
      b.box(0, 1.65, -0.4, 6.4, 2.25, 5.2, 0xe7d2b0); // Spacious inner heritage courtyard
      // Inner shaded adobe arcade chambers & historic freshwater well
      b.box(0, 0.66, -2.8, 6.0, 2.4, 1.5, redClay);
      b.box(0, 0.66, -0.4, 1.15, 0.82, 1.15, 0x78716c); // Courtyard freshwater well
      b.box(0, 1.1, -0.4, 0.75, 0.18, 0.75, 0x0ea5e9);
      // Four sturdy square corner defense turrets rising above the ramparts
      for (const [tx, tz] of [[-3.9, 2.9], [3.9, 2.9], [-3.9, -3.7], [3.9, -3.7]]) {
        b.box(tx, 0.66, tz, 1.9, 4.4, 1.9, redClay);
        b.box(tx, 5.06, tz, 2.1, 0.42, 2.1, ochreBrick); // Crenellated turret cap
      }
      // Sawtooth mudbrick battlements along walls
      for (const mx of [-2.4, -1.2, 1.2, 2.4]) {
        b.box(mx, 3.81, 3.05, 0.55, 0.45, 0.35, redClay);
        b.box(mx, 3.81, -3.85, 0.55, 0.45, 0.35, redClay);
      }
      // Famous studded teak main fortress gatehouse (front center)
      b.box(0, 0.66, 3.15, 2.4, 3.7, 0.65, redClay);
      b.box(0, 0.8, 3.5, 1.45, 2.1, 0.2, 0x451a03); // Carved studded teak door
      b.box(0, 4.36, 3.15, 2.6, 0.38, 0.75, ochreBrick);
      // Oasis date palms surrounding Al Jahra Red Palace
      for (const [px, pz] of [[-5.0, 3.6], [5.0, 3.6], [-5.0, -3.6], [5.0, -3.6]]) {
        b.box(px, 0.66, pz, 0.32, 3.2, 0.32, 0x78350f);
        b.box(px, 3.86, pz, 2.0, 0.52, 2.0, 0x16a34a);
      }
      return true;
    }

    case 'kw11greenisland': {
      // Sparkling Persian Gulf waters & causeway approach
      b.box(0, 0, 0, 12.2, 0.48, 11.2, 0x0284c7);
      b.box(0, 0.44, 0, 11.6, 0.12, 10.4, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0.48, 4.4, 1.85, 0.45, 2.6, 0xd6d3d1); // Entry causeway
      // Circular Artificial Island ringed by coastal boulders & emerald parklands!
      b.box(0, 0.48, -0.5, 9.2, 0.62, 8.4, 0x78716c); // Coastal boulder breakwater ring
      b.box(0, 1.1, -0.5, 8.2, 0.45, 7.4, 0x15803d); // Lush emerald lawns
      // Sheltered turquoise saltwater swimming lagoon (front right)
      b.box(1.9, 1.12, 1.4, 3.2, 0.45, 2.5, 0x14b8a6, { opacity: 0.85 });
      // Open-air Roman-style stone amphitheater (left)
      b.box(-2.3, 1.55, 0.6, 3.1, 0.35, 2.8, 0xe7e5e4);
      b.box(-2.6, 1.9, 0.2, 2.6, 0.42, 2.0, 0xd6d3d1);
      b.box(-2.9, 2.32, -0.2, 2.1, 0.42, 1.4, 0xcbd5e1);
      // ICONIC 35 m SPIRAL TOURIST WATCHTOWER crowning Green Island!
      const sandstone = 0xfef3c7;
      const trim = 0xd97706;
      b.box(1.8, 1.55, -2.0, 2.8, 1.1, 2.8, 0xd6d3d1);
      // Stepped spiral cylindrical shaft & cantilevered viewing balconies
      b.box(1.8, 2.65, -2.0, 2.1, 2.1, 2.1, sandstone);
      b.box(1.8, 4.75, -2.0, 2.5, 0.32, 2.5, trim);
      b.box(1.8, 5.07, -2.0, 1.75, 2.2, 1.75, sandstone);
      b.box(1.8, 7.27, -2.0, 2.25, 0.35, 2.25, trim);
      b.box(1.8, 7.62, -2.0, 1.5, 1.65, 1.5, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.6 }); // Panoramic crown
      b.box(1.8, 9.27, -2.0, 1.95, 0.42, 1.95, 0xf8fafc);
      b.box(1.8, 9.69, -2.0, 0.24, 1.15, 0.24, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
      // Lush date palms & shrubs across the Gulf's first artificial island
      for (const [px, pz] of [[-1.6, -2.8], [3.4, -0.5], [-3.2, 2.2]]) {
        b.box(px, 1.55, pz, 0.28, 2.1, 0.28, 0x78350f);
        b.box(px, 3.65, pz, 1.55, 0.45, 1.55, 0x22c55e);
      }
      return true;
    }

    case 'kw11seifpalace': {
      // Kuwait Bay seafront & sandstone Amiri courtyard promenade
      b.box(0, 0, 0, 12.2, 0.48, 10.6, 0x0284c7);
      b.box(0, 0.48, -0.9, 11.4, 0.65, 8.2, 0xe7d2b0);
      // Graceful Traditional Sandstone Amiri Palace Wing (left & center)
      const sandstone = 0xf5deb3;
      const cream = 0xfef3c7;
      const cobalt = 0x1d4ed8;
      const azure = 0x2563eb;
      const pureGold = 0xfbbf24;
      b.box(-1.6, 1.13, -1.6, 7.2, 3.6, 4.6, sandstone);
      b.box(-1.6, 4.73, -1.6, 7.5, 0.45, 4.9, cream);
      // Pointed Islamic arches & carved wooden mashrabiya colonnade
      for (const ax of [-4.0, -2.4, -0.8, 0.8]) {
        b.box(ax, 1.4, 0.74, 1.15, 1.9, 0.16, 0x78350f);
        b.box(ax, 3.5, 0.74, 0.9, 0.85, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      }
      // Ceremonial central domed entrance pavilion
      b.box(-1.6, 5.18, -1.4, 2.4, 1.0, 2.4, cream);
      b.box(-1.6, 6.18, -1.4, 1.65, 0.75, 1.65, pureGold, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      // ICONIC COBALT-BLUE CERAMIC MOSAIC WATCHTOWER WITH PURE-GOLD DOME!
      b.box(3.3, 1.13, -1.0, 2.35, 2.8, 2.35, sandstone);
      b.box(3.3, 3.93, -1.0, 2.05, 4.2, 2.05, cobalt); // Handcrafted cobalt-blue tile shaft
      b.box(3.3, 5.4, -1.0, 2.15, 0.32, 2.15, azure);
      // Glowing palace clock faces on upper tower
      b.box(3.3, 6.75, 0.06, 1.15, 1.15, 0.16, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.75 });
      b.box(3.3, 6.75, 0.14, 0.14, 0.45, 0.1, 0x1e293b);
      // Balconied belfry tier & radiant pure-gold cupola dome!
      b.box(3.3, 8.13, -1.0, 2.35, 0.38, 2.35, cream);
      b.box(3.3, 8.51, -1.0, 1.65, 1.15, 1.65, azure);
      b.box(3.3, 9.66, -1.0, 1.85, 1.15, 1.85, pureGold, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(3.3, 10.81, -1.0, 0.24, 1.0, 0.24, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.0 });
      // Royal seafront date palms
      for (const px of [-4.6, 1.6, 4.8]) {
        b.box(px, 1.13, 2.1, 0.28, 2.4, 0.28, 0x78350f);
        b.box(px, 3.53, 2.1, 1.55, 0.45, 1.55, 0x16a34a);
      }
      return true;
    }

    case 'kw11alshaheedpark': {
      // Lush stepped green botanical parklands of Kuwait's historic greenbelt
      b.box(0, 0, 0, 12.2, 0.55, 10.6, 0x15803d);
      b.box(0, 0.55, -0.6, 10.6, 0.45, 8.4, 0x16a34a);
      // Cascading turquoise botanical reflecting pool & curved timber walkway
      b.box(0.4, 0.92, 1.6, 7.6, 0.16, 2.8, 0x0ea5e9, { opacity: 0.84 });
      b.box(0.4, 1.08, 1.6, 1.4, 0.2, 3.4, 0xd97706); // Timber pedestrian bridge
      // LEFT: Preserved 1920 Mudbrick AL-SHAAB HERITAGE CITY GATE!
      const adobe = 0xd6b88d;
      const warmMud = 0xc2955d;
      b.box(-3.2, 1.0, -1.2, 4.2, 2.8, 1.6, adobe);
      b.box(-3.2, 1.0, -1.2, 1.5, 2.1, 1.75, 0x451a03); // Arched historic gateway opening
      // Twin rounded mudbrick defense turrets flanking Al-Shaab Gate
      b.box(-5.0, 1.0, -1.2, 1.35, 3.6, 1.5, warmMud);
      b.box(-1.4, 1.0, -1.2, 1.35, 3.6, 1.5, warmMud);
      for (const mx of [-4.1, -3.2, -2.3]) {
        b.box(mx, 3.8, -1.2, 0.48, 0.45, 0.48, adobe);
      }
      // RIGHT: Soaring Stainless-Steel CONSTITUTION MONUMENT ARCH!
      const steel = 0xe2e8f0;
      const mirror = 0xf8fafc;
      b.box(3.0, 1.0, -1.6, 3.8, 0.55, 3.2, 0x94a3b8); // Circular marble memorial base
      // Sweeping curved twin steel arch legs meeting in a gleaming sculptural apex
      b.box(1.55, 1.55, -1.6, 0.52, 4.6, 0.65, steel);
      b.box(4.45, 1.55, -1.6, 0.52, 4.6, 0.65, steel);
      b.box(2.05, 5.8, -1.6, 0.52, 2.2, 0.65, mirror);
      b.box(3.95, 5.8, -1.6, 0.52, 2.2, 0.65, mirror);
      b.box(3.0, 7.65, -1.6, 2.4, 0.62, 0.72, mirror, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      // Sculptural botanical garden waterfall & lush native desert trees
      b.box(0.4, 1.0, -2.6, 2.4, 1.45, 1.1, 0x64748b);
      b.box(0.4, 1.05, -2.02, 1.7, 1.3, 0.14, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 });
      for (const [tx, tz] of [[-4.4, 2.8], [4.6, 2.8], [-0.4, -3.6]]) {
        b.box(tx, 1.0, tz, 0.28, 1.6, 0.28, 0x78350f);
        b.box(tx, 2.4, tz, 1.45, 1.05, 1.45, 0x22c55e);
      }
      return true;
    }

    case 'kw11ahmadioasis': {
      // Manicured green Al Ahmadi Garden City boulevard & fountain plaza
      b.box(0, 0, 0, 12.2, 0.55, 10.6, 0x15803d);
      b.box(0, 0.55, 0, 10.4, 0.28, 8.8, 0xe2e8f0);
      // Illuminated circular Ahmadi fountain plaza (front)
      b.box(-0.6, 0.83, 3.0, 3.2, 0.28, 2.4, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.5 });
      b.box(-0.6, 1.11, 3.0, 0.45, 1.05, 0.45, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.85 });
      // LEFT: Futuristic Curved Metallic AHMAD AL-JABER OIL & GAS EXHIBITION PAVILION!
      const silver = 0xcbd5e1;
      const chrome = 0xf8fafc;
      const glass = 0x0284c7;
      b.box(-2.2, 0.83, -1.0, 5.4, 2.2, 4.4, 0x334155);
      b.box(-2.2, 1.15, 1.24, 4.2, 1.55, 0.14, glass, { emissive: 0x0ea5e9, emissiveIntensity: 0.6 });
      // Sweeping stepped aerodynamic silver shell roof
      b.box(-2.2, 3.03, -1.0, 6.2, 0.52, 5.0, silver);
      b.box(-2.2, 3.55, -1.0, 5.2, 0.48, 4.0, chrome);
      b.box(-2.2, 4.03, -1.0, 3.6, 0.42, 2.8, silver);
      b.box(-2.2, 4.45, -1.0, 2.2, 0.22, 1.6, 0x38bdf8, { emissive: 0x06b6d4, emissiveIntensity: 0.7 });
      // RIGHT: Illuminated 1938 BURGAN HERITAGE STEEL LATTICE DERRICK!
      b.box(3.4, 0.83, -1.2, 2.6, 0.65, 2.6, 0x475569);
      const derrick = 0x94a3b8;
      // Tapered 4-leg lattice steel tower
      for (const [dx, dz] of [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]]) {
        b.box(3.4 + dx, 1.48, -1.2 + dz, 0.22, 3.2, 0.22, derrick);
        b.box(3.4 + dx * 0.62, 4.68, -1.2 + dz * 0.62, 0.2, 3.0, 0.2, derrick);
        b.box(3.4 + dx * 0.32, 7.68, -1.2 + dz * 0.32, 0.18, 2.2, 0.18, chrome);
      }
      // Horizontal derrick cross-braces & festive golden Ahmadi winter lights!
      b.box(3.4, 3.6, -1.2, 1.7, 0.2, 1.7, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.7 });
      b.box(3.4, 6.6, -1.2, 1.15, 0.2, 1.15, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.85 });
      b.box(3.4, 9.88, -1.2, 0.75, 0.45, 0.75, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      // Flowering Ahmadi garden-city palms
      for (const [px, pz] of [[-4.8, 3.2], [4.6, 3.2], [0.6, -3.4]]) {
        b.box(px, 0.83, pz, 0.28, 2.3, 0.28, 0x78350f);
        b.box(px, 3.13, pz, 1.55, 0.45, 1.55, 0x22c55e);
      }
      return true;
    }

    case 'kw11bubiyanreserve': {
      // Braided turquoise tidal creeks & golden salt-marsh mudflats of Bubiyan Island!
      b.box(0, 0, 0, 12.2, 0.64, 10.6, 0x0d9488);
      b.box(0, 0.6, 0, 11.6, 0.14, 9.8, 0x2dd4bf, { opacity: 0.72 });
      // Golden-tan salt-marsh islands & halophyte coastal scrub
      b.box(-3.2, 0.64, -2.0, 5.6, 0.65, 5.6, 0xd6b88d);
      b.box(3.4, 0.64, 2.2, 5.0, 0.58, 4.6, 0xe7d2b0);
      b.box(3.6, 0.64, -3.2, 4.4, 0.58, 3.6, 0xd6b88d);
      for (const [gx, gz] of [[-4.2, -3.4], [-1.8, -3.6], [4.2, -3.4], [4.4, 3.2], [2.4, 3.6]]) {
        b.box(gx, 1.22, gz, 1.4, 0.55, 1.3, 0x4d7c0f);
      }
      // ELEVATED CEDAR RAMSAR BIRDWATCHING BOARDWALK & TIMBER WATCHTOWER!
      const cedar = 0x92400e;
      const plank = 0xd97706;
      // Timber boardwalk over tidal creek & shaded pier shelter
      b.box(-0.6, 1.25, 1.6, 5.4, 0.24, 1.35, plank);
      b.box(3.2, 1.22, 1.8, 2.4, 1.45, 2.0, cedar); // Coastal eco-research shelter
      b.box(3.2, 2.67, 1.8, 2.7, 0.35, 2.3, 0x0284c7); // Solar panel canopy
      for (const sx of [-2.8, -1.2, 0.4, 1.8]) {
        b.box(sx, 0.64, 1.1, 0.2, 0.65, 0.2, cedar);
        b.box(sx, 0.64, 2.1, 0.2, 0.65, 0.2, cedar);
      }
      // Two-story stilt eco-watchtower overlooking the tidal wetlands (left)
      for (const [tx, tz] of [[-4.2, -1.8], [-2.2, -1.8], [-4.2, 0.2], [-2.2, 0.2]]) {
        b.box(tx, 1.25, tz, 0.26, 3.5, 0.26, cedar);
      }
      b.box(-3.2, 2.7, -0.8, 2.7, 0.28, 2.7, plank); // Mid platform
      b.box(-3.2, 4.75, -0.8, 3.0, 0.28, 3.0, plank); // Observation deck
      b.box(-3.2, 5.03, -0.8, 2.7, 1.5, 2.7, 0x78350f);
      b.box(-3.2, 5.55, 0.58, 1.95, 0.52, 0.12, 0x1e293b); // Binocular viewing window
      b.box(-3.2, 6.53, -0.8, 3.4, 0.48, 3.4, 0xb45309); // Shaded roof
      // FLOCK OF ROSE-PINK GREATER FLAMINGOS wading in Bubiyan's turquoise creek!
      for (const [fx, fz] of [[0.8, -0.6], [2.1, -0.2], [1.4, -1.8], [3.2, -0.6], [0.2, 3.2]]) {
        b.box(fx, 0.68, fz, 0.1, 0.85, 0.1, 0xf43f5e); // Slender flamingo legs
        b.box(fx, 1.53, fz, 0.52, 0.36, 0.36, 0xf472b6); // Rose-pink plumage body
        b.box(fx + 0.24, 1.83, fz, 0.16, 0.65, 0.16, 0xf9a8d4); // Graceful curved neck
        b.box(fx + 0.34, 2.38, fz, 0.26, 0.18, 0.18, 0xf43f5e); // Head & beak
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
