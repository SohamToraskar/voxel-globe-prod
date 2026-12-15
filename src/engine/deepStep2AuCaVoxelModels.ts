import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 2 — Australia (+10) & Canada (+14) = 24 models
export function buildDeepStep2AuCaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇦🇺 AUSTRALIA (+10)
    // ==========================================
    case 'au2threesisters': {
      // Deep Jamison Valley floor blanketed in eucalyptus canopy
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x14532d);
      // Soft atmospheric Blue Mountains eucalyptus mist hovering over valley
      b.box(0, 0.72, 2.4, 12.2, 0.45, 5.4, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.25, opacity: 0.55 });
      // Echo Point sandstone cliff escarpment backing ridge
      b.box(0, 0.7, -3.4, 12.8, 4.4, 4.6, 0xb45309);
      b.box(0, 5.1, -3.6, 12.2, 1.0, 4.2, 0xd97706);
      b.box(0, 6.1, -3.8, 12.0, 0.55, 3.8, 0x15803d); // cliff-top eucalyptus scrub
      // Narrow sandstone ledge & Honeymoon Bridge linking Echo Point to the Sisters
      b.box(-4.2, 4.4, -0.6, 3.2, 0.5, 1.2, 0x92400e);
      // Iconic THREE SISTERS spires (Meehni, Wimlah, Gunnedoo) standing side-by-side!
      const sisters: [number, number, number, number][] = [
        [-3.0, 0.7, 7.6, 2.2], // Meehni (tallest left)
        [0.0, 0.7, 7.1, 2.1],  // Wimlah (center)
        [2.9, 0.7, 6.5, 2.0],  // Gunnedoo (right)
      ];
      for (const [sx, sy, sh, sw] of sisters) {
        // Broad stratified sandstone base
        b.box(sx, sy, 0.4, sw + 0.5, sh * 0.34, sw + 0.4, 0x9a3412);
        // Middle golden ochre weathered shaft
        b.box(sx, sy + sh * 0.34, 0.4, sw, sh * 0.36, sw, 0xd97706);
        // Dark horizontal Triassic bedding band
        b.box(sx, sy + sh * 0.52, 0.4, sw + 0.12, 0.32, sw + 0.12, 0x78350f);
        // Sunlit warm amber upper spire & turret crown
        b.box(sx, sy + sh * 0.70, 0.4, sw * 0.76, sh * 0.22, sw * 0.76, 0xf59e0b);
        b.box(sx, sy + sh * 0.92, 0.4, sw * 0.48, sh * 0.14, sw * 0.48, 0xfbbf24);
      }
      // Gum trees across the Jamison Valley foreground
      for (const [tx, tz] of [[-5.0, 3.6], [-2.2, 4.2], [1.4, 4.0], [4.6, 3.2], [4.8, -3.4], [-4.8, -3.5]]) {
        const baseY = tz < -2 ? 6.65 : 0.7;
        b.box(tx, baseY, tz, 0.35, 0.9, 0.35, 0x78350f);
        b.box(tx, baseY + 0.85, tz, 1.35, 1.15, 1.35, 0x166534);
      }
      return true;
    }

    case 'au2capebyron': {
      // Deep Pacific Ocean waves & white surf breaking on Australia's easternmost cape
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1);
      b.box(2.4, 0.58, 3.4, 7.2, 0.16, 1.4, 0xe0f2fe); // foamy surf line
      b.box(3.8, 0.58, -1.8, 3.0, 0.16, 4.6, 0xf0f9ff);
      // Dramatic stepped rocky headland rising to green coastal plateau
      b.box(-1.6, 0.6, -0.4, 8.6, 1.6, 8.4, 0x64748b);
      b.box(-1.9, 2.2, -0.6, 7.2, 1.5, 6.8, 0x94a3b8);
      b.box(-2.1, 3.7, -0.8, 6.2, 0.8, 5.8, 0x16a34a); // lush Byron headland grass
      // Gleaming white Cape Byron Lighthouse tower (1901)
      b.box(-1.0, 4.5, -0.6, 2.6, 0.7, 2.6, 0xe2e8f0); // octagonal plinth
      b.box(-1.0, 5.2, -0.6, 2.0, 3.0, 2.0, 0xf8fafc); // lower crisp white shaft
      b.box(-1.0, 8.2, -0.6, 1.65, 2.4, 1.65, 0xffffff); // upper tapered white shaft
      // Gallery balcony & bright crimson lantern room
      b.box(-1.0, 10.6, -0.6, 2.25, 0.35, 2.25, 0x334155);
      b.box(-1.0, 10.95, -0.6, 1.45, 1.15, 1.45, 0xfef08a, {
        emissive: 0xfacc15,
        emissiveIntensity: 0.95,
      }); // glowing 2.2M-candela Fresnel beacon!
      b.box(-1.0, 12.1, -0.6, 1.65, 0.55, 1.65, 0xdc2626); // red cupola dome
      b.box(-1.0, 12.65, -0.6, 0.25, 0.75, 0.25, 0xdc2626); // lightning spire
      // Historic white keeper's cottage with terracotta roof beside tower
      b.box(-3.6, 4.5, -1.6, 2.2, 1.3, 1.8, 0xf1f5f9);
      b.box(-3.6, 5.8, -1.6, 2.5, 0.65, 2.1, 0xb91c1c);
      // Humpback whale tail breaching offshore in the Pacific!
      b.box(4.2, 0.6, 1.4, 1.2, 0.8, 0.45, 0x1e293b);
      b.box(4.2, 1.25, 1.4, 2.0, 0.35, 0.35, 0x334155);
      return true;
    }

    case 'au2kakadu': {
      // Tropical Kakadu floodplains & emerald monsoon plunge pool (billabong)
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0.8, 0.58, 2.4, 7.6, 0.22, 4.6, 0x0d9488); // turquoise plunge pool
      b.box(0.8, 0.62, 1.8, 4.6, 0.18, 2.2, 0x2dd4bf, { emissive: 0x14b8a6, emissiveIntensity: 0.25 });
      // Colossal Arnhem Land red-ochre quartz sandstone escarpment
      b.box(0, 0.65, -2.6, 12.6, 3.4, 5.0, 0x9a3412);
      b.box(-0.6, 4.05, -2.9, 11.4, 3.2, 4.4, 0xc2410c);
      b.box(-1.0, 7.25, -3.2, 10.4, 2.2, 3.8, 0xea580c);
      b.box(-1.0, 9.45, -3.4, 9.8, 0.55, 3.4, 0x3f6212); // plateau bush scrub
      // Thunderous Jim Jim Falls plunging down sheer sandstone notch!
      b.box(1.4, 0.85, -0.35, 1.9, 8.5, 0.48, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(1.4, 0.72, 0.5, 3.4, 0.65, 1.8, 0xf0f9ff, { opacity: 0.85 }); // billowing waterfall mist
      // Sheltered Ubirr sandstone overhang & sacred ochre rock-art gallery panel on left!
      b.box(-4.2, 0.65, 0.6, 3.6, 4.4, 2.8, 0xb45309);
      b.box(-4.2, 4.6, 1.4, 3.8, 1.2, 2.4, 0xd97706); // overhanging cliff shelter
      // Stylized ochre & white X-ray rock art wall accents
      b.box(-4.2, 1.8, 2.02, 2.4, 1.5, 0.12, 0x7c2d12);
      b.box(-4.6, 2.2, 2.1, 0.7, 0.5, 0.08, 0xfef3c7);
      b.box(-3.6, 2.0, 2.1, 0.6, 0.7, 0.08, 0xf59e0b);
      // Pandanus & paperbark trees dotting the wet billabong shore
      for (const [px, pz] of [[-4.8, 4.0], [5.0, 2.8], [4.6, 4.4], [-2.0, 4.6]]) {
        b.box(px, 0.65, pz, 0.32, 1.4, 0.32, 0xd6d3d1);
        b.box(px, 1.95, pz, 1.35, 0.9, 1.35, 0x22c55e);
      }
      return true;
    }

    case 'au2bondiicebergs': {
      // Deep Tasman Sea surf + golden Bondi sand sweep
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(-4.4, 0.52, -1.6, 4.2, 0.3, 8.6, 0xfde68a); // golden Bondi Beach curve
      // Dark coastal sandstone rock shelf jutting into the waves
      b.box(0.8, 0.55, 0.2, 9.8, 1.1, 8.2, 0x78716c);
      // Crisp white concrete 50m Olympic Bondi Icebergs Ocean Pool deck!
      b.box(1.4, 1.65, 0.8, 8.0, 0.55, 5.2, 0xf8fafc);
      // Glowing vibrant turquoise lap-pool water & crisp white swimming lane dividers
      b.box(1.4, 2.05, 0.8, 7.0, 0.22, 4.1, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.45 });
      for (const lz of [-0.4, 0.4, 1.2, 2.0]) {
        b.box(1.4, 2.24, lz, 6.8, 0.08, 0.12, 0xf8fafc);
      }
      // Smaller turquoise children's pool tucked beside main 50m pool
      b.box(-3.6, 1.65, 2.6, 2.4, 0.5, 2.2, 0xf1f5f9);
      b.box(-3.6, 2.02, 2.6, 1.8, 0.2, 1.6, 0x38bdf8);
      // Crashing white Pacific ocean wave exploding right over the outer pool wall!
      b.box(5.4, 0.65, 1.4, 1.4, 2.1, 6.2, 0xe0f2fe, { opacity: 0.9 });
      b.box(4.8, 2.35, 1.4, 1.1, 0.85, 5.4, 0xffffff);
      // Iconic white tiered modernist Bondi Icebergs Clubhouse perched above the pool
      b.box(-0.6, 1.65, -3.4, 7.8, 2.0, 3.0, 0xf1f5f9);
      b.box(-0.6, 3.65, -3.6, 7.2, 1.5, 2.6, 0xffffff);
      b.box(-0.6, 2.3, -1.86, 6.4, 0.8, 0.14, 0x0f172a); // panoramic glass windows
      b.box(-0.6, 4.15, -2.26, 5.8, 0.7, 0.14, 0x38bdf8);
      b.box(-0.6, 5.15, -3.6, 7.6, 0.35, 2.9, 0xcbd5e1);
      return true;
    }

    case 'au2pinnacles': {
      // Sweeping golden saffron Nambung desert dunes + distant Indian Ocean horizon strip
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0xeab308);
      b.box(0, 0.75, -1.2, 11.6, 0.55, 8.8, 0xfacc15); // raised golden sand dune
      b.box(0, 0.55, -5.2, 13.0, 0.25, 1.4, 0x0ea5e9); // turquoise Indian Ocean horizon
      // Forest of jagged weathered pale-limestone & ochre Pinnacles spires!
      const spires: [number, number, number, number, number][] = [
        [-4.2, -1.6, 1.35, 4.8, 0xfef3c7],
        [-2.2, -2.4, 1.5, 6.4, 0xfde68a],
        [0.4, -1.8, 1.65, 7.2, 0xfcd34d],
        [3.1, -2.2, 1.4, 5.6, 0xfef3c7],
        [-3.4, 1.4, 1.25, 4.2, 0xfde68a],
        [-0.8, 1.2, 1.55, 5.8, 0xf59e0b],
        [2.0, 1.0, 1.45, 5.2, 0xfef3c7],
        [4.4, 0.8, 1.2, 3.8, 0xfde68a],
        [-4.6, 3.4, 1.0, 2.8, 0xfcd34d],
        [-1.6, 3.6, 1.2, 3.5, 0xfef3c7],
        [1.2, 3.5, 1.15, 3.2, 0xfde68a],
        [3.8, 3.2, 1.05, 2.7, 0xf59e0b],
      ];
      for (const [px, pz, pw, ph, col] of spires) {
        const y0 = pz < 3.0 ? 1.3 : 0.75;
        b.box(px, y0, pz, pw, ph * 0.48, pw, col);
        b.box(px + 0.08, y0 + ph * 0.48, pz, pw * 0.72, ph * 0.34, pw * 0.72, 0xfef9c3);
        b.box(px + 0.12, y0 + ph * 0.82, pz, pw * 0.42, ph * 0.22, pw * 0.42, 0xd97706);
      }
      // Sparse coastal desert scrub tufts
      for (const [bx, bz] of [[-2.6, 0.0], [3.2, -0.4], [-0.2, 4.4]]) {
        b.box(bx, 1.1, bz, 0.8, 0.55, 0.8, 0x65a30d);
      }
      return true;
    }

    case 'au2daintree': {
      // Split-biome wonder: Daintree Rainforest (left/back) meets Great Barrier Reef (right/front)!
      // Warm turquoise Coral Sea lagoon floor
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4);
      b.box(2.6, 0.45, 2.2, 7.4, 0.2, 6.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.25 });
      // Sweeping golden sand crescent of Cape Tribulation dividing forest & reef
      b.box(-1.6, 0.55, -0.4, 7.4, 0.45, 10.6, 0xfde68a);
      // Rising lush green Daintree Mountain headland & ancient rainforest ridge
      b.box(-3.6, 1.0, -1.4, 5.4, 2.2, 8.6, 0x166534);
      b.box(-4.2, 3.2, -2.2, 4.2, 2.6, 6.4, 0x15803d);
      b.box(-4.5, 5.8, -2.8, 3.0, 1.8, 4.4, 0x14532d);
      // Towering Daintree tropical canopy trees & fan palms reaching right onto the beach!
      for (const [tx, ty, tz, h] of [
        [-2.0, 1.0, 2.8, 2.6],
        [-0.8, 1.0, -1.6, 2.8],
        [-2.8, 3.2, 0.8, 2.6],
        [-3.4, 5.8, -2.2, 2.4],
        [-1.8, 1.0, -4.0, 2.5],
      ]) {
        b.box(tx, ty, tz, 0.36, h * 0.55, 0.36, 0x78350f);
        b.box(tx, ty + h * 0.5, tz, 1.9, 1.1, 1.9, 0x16a34a);
        b.box(tx, ty + h * 0.82, tz, 1.25, 0.75, 1.25, 0x22c55e);
      }
      // Vibrant living Great Barrier Reef coral heads blooming just off the beach!
      const corals: [number, number, number, number, number][] = [
        [2.2, 2.8, 1.3, 1.0, 0xf43f5e], // brain/staghorn coral pink
        [4.2, 1.2, 1.5, 1.2, 0xf97316], // sunset orange reef
        [3.4, -1.8, 1.4, 1.1, 0xa855f7], // royal purple coral
        [5.0, 3.6, 1.2, 0.9, 0xfacc15], // golden yellow coral
        [1.4, 0.2, 1.1, 0.85, 0xec4899], // magenta reef tuft
        [4.6, -3.4, 1.3, 1.0, 0x10b981], // emerald sea anemone
      ];
      for (const [cx, cz, cw, ch, col] of corals) {
        b.box(cx, 0.65, cz, cw, ch, cw, col, { emissive: col, emissiveIntensity: 0.22 });
        b.box(cx + 0.3, 0.65 + ch * 0.6, cz - 0.2, cw * 0.55, ch * 0.6, cw * 0.55, col);
      }
      return true;
    }

    case 'au2katatjuta': {
      // Sacred Red Centre terracotta desert plain
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xb45309);
      b.box(0, 0.7, 0.2, 11.8, 0.35, 10.6, 0xc2410c);
      // Iconic clustered red sandstone domes of Kata Tjuta ("Many Heads") with deep canyon clefts!
      const domes: [number, number, number, number, number][] = [
        [-0.4, -1.8, 4.4, 7.6, 3.8], // Mount Olga (tallest central dome!)
        [-4.0, -0.6, 3.2, 5.6, 3.2], // West dome
        [3.4, -1.0, 3.4, 6.2, 3.2],  // East tall dome
        [-2.2, 2.2, 2.8, 4.4, 2.6],  // Foreground left dome framing Valley of the Winds
        [2.2, 2.0, 3.0, 4.8, 2.6],   // Foreground right dome
        [-4.4, -3.4, 2.6, 4.2, 2.4], // Rear northwest head
        [4.2, -3.2, 2.4, 4.0, 2.4],  // Rear northeast head
      ];
      for (const [dx, dz, dw, dh, dd] of domes) {
        b.box(dx, 1.05, dz, dw, dh * 0.48, dd, 0x991b1b); // deep rust base
        b.box(dx, 1.05 + dh * 0.48, dz, dw * 0.86, dh * 0.32, dd * 0.86, 0xc2410c); // iron-red belly
        b.box(dx, 1.05 + dh * 0.80, dz, dw * 0.64, dh * 0.16, dd * 0.64, 0xea580c); // rounded dome crest
        b.box(dx, 1.05 + dh * 0.96, dz, dw * 0.38, dh * 0.08, dd * 0.38, 0xf97316, {
          emissive: 0xea580c,
          emissiveIntensity: 0.22,
        }); // glowing desert sunset cap
      }
      // Winding ochre trail entering Valley of the Winds + desert spinifex tufts
      b.box(0.0, 1.06, 4.0, 1.2, 0.12, 3.4, 0xf59e0b);
      for (const [sx, sz] of [[-4.8, 3.6], [4.6, 3.8], [-1.2, 4.6], [1.6, 4.4]]) {
        b.box(sx, 1.05, sz, 0.85, 0.55, 0.85, 0x4d7c0f);
      }
      return true;
    }

    case 'au2wineglassbay': {
      // Sparkling sapphire-turquoise Tasman Sea waters
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(1.6, 0.52, 1.2, 7.6, 0.16, 7.4, 0x06b6d4); // luminous inner bay turquoise
      // Sweeping semicircular pure-white quartz sand crescent of Wineglass Bay!
      b.box(-2.8, 0.55, 0.8, 2.2, 0.35, 6.6, 0xf8fafc);
      b.box(-0.6, 0.55, 4.0, 6.2, 0.35, 1.8, 0xf8fafc);
      b.box(-0.4, 0.55, -2.4, 6.0, 0.35, 1.8, 0xf8fafc);
      b.box(2.8, 0.55, 3.4, 2.2, 0.35, 2.2, 0xf1f5f9);
      // Coastal emerald eucalyptus isthmus & headland
      b.box(-4.4, 0.55, 0.6, 3.6, 1.2, 10.0, 0x15803d);
      b.box(-0.2, 0.55, -4.2, 11.8, 1.4, 2.8, 0x166534);
      // Iconic rose-pink Devonian granite peaks of The Hazards (Mount Amos & Mount Dove)!
      const peaks: [number, number, number, number][] = [
        [-4.0, -3.4, 3.8, 6.4],
        [-0.8, -4.0, 4.2, 7.2],
        [2.8, -3.8, 3.6, 5.4],
      ];
      for (const [px, pz, pw, ph] of peaks) {
        b.box(px, 1.9, pz, pw, ph * 0.45, 3.0, 0xbe8b83); // warm pink-gray granite base
        b.box(px, 1.9 + ph * 0.45, pz, pw * 0.72, ph * 0.35, 2.2, 0xfda4af); // rose-pink feldspar cliff
        b.box(px, 1.9 + ph * 0.80, pz, pw * 0.4, ph * 0.22, 1.4, 0xfecdd3); // sunlit pink granite peak
      }
      // Coastal white yacht anchored in the crystal crescent
      b.box(1.6, 0.68, 1.0, 1.2, 0.35, 0.55, 0xffffff);
      b.box(1.6, 1.03, 1.0, 0.14, 1.35, 0.14, 0xe2e8f0);
      return true;
    }

    case 'au2brightonboxes': {
      // Port Phillip Bay cerulean shallows + foaming shoreline wave
      b.box(0, 0, 3.6, 13.0, 0.55, 4.6, 0x0284c7);
      b.box(0, 0.54, 1.6, 13.0, 0.16, 0.9, 0xe0f2fe);
      // Wide golden Dendy Street Beach sand
      b.box(0, 0, -1.8, 13.0, 0.75, 7.2, 0xfde68a);
      b.box(0, 0.75, -4.8, 13.0, 0.55, 1.6, 0x22c55e); // grassy foreshore bank behind boxes
      // Iconic rainbow row of 7 Victorian timber Brighton Bathing Boxes!
      const boxes: [number, number, number][] = [
        [-5.1, 0xef4444, 0xf8fafc], // vibrant red + white stripe
        [-3.4, 0x2563eb, 0xfacc15], // royal blue + yellow trim
        [-1.7, 0xfacc15, 0x0284c7], // sunshine yellow + blue door
        [0.0, 0x10b981, 0xffffff],  // emerald green + white gables
        [1.7, 0xec4899, 0xfef08a],  // hot coral pink + lemon
        [3.4, 0x06b6d4, 0xf97316],  // bright turquoise + orange
        [5.1, 0x8b5cf6, 0xffffff],  // vivid purple + white
      ];
      for (const [bx, bodyCol, accentCol] of boxes) {
        // Raised timber foundation
        b.box(bx, 0.75, -1.4, 1.45, 0.25, 2.2, 0x92400e);
        // Painted Victorian timber cabin body
        b.box(bx, 1.0, -1.4, 1.4, 2.1, 2.1, bodyCol);
        // Bold coastal accent stripe & double wooden beach doors facing the bay
        b.box(bx, 1.35, -0.32, 0.85, 1.45, 0.1, accentCol);
        b.box(bx, 2.95, -0.32, 1.44, 0.24, 0.14, 0xffffff); // crisp white bargeboard trim
        // Pitched corrugated gable roof
        b.box(bx, 3.1, -1.4, 1.56, 0.45, 2.35, 0x94a3b8);
        b.box(bx, 3.55, -1.4, 0.95, 0.4, 2.35, 0xcbd5e1);
        b.box(bx, 3.95, -1.4, 0.4, 0.22, 2.35, accentCol);
      }
      // Colorful beach umbrellas & towels on the golden sand
      b.box(-2.4, 0.75, 0.6, 0.12, 1.2, 0.12, 0x78350f);
      b.box(-2.4, 1.85, 0.6, 1.35, 0.28, 1.35, 0xf97316);
      b.box(2.6, 0.75, 0.8, 0.12, 1.2, 0.12, 0x78350f);
      b.box(2.6, 1.85, 0.8, 1.35, 0.28, 1.35, 0x0ea5e9);
      return true;
    }

    case 'au2horizontalfalls': {
      // Higher tidal turquoise lagoon (rear) rushing down into lower emerald-teal bay (front)!
      b.box(0, 0, -3.4, 13.0, 1.55, 5.0, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.28 }); // high tide lagoon
      b.box(0, 0, 2.6, 13.0, 0.65, 6.6, 0x0d9488); // lower tidal bay
      // Twin parallel deep-rust Kimberley sandstone ridge walls pinching two narrow chasm gaps!
      // Rear ridge wall with narrow 10m central gap
      b.box(-4.2, 0.65, -1.4, 4.6, 4.6, 2.0, 0x9a3412);
      b.box(4.2, 0.65, -1.4, 4.6, 4.6, 2.0, 0x9a3412);
      b.box(-4.2, 5.25, -1.4, 4.2, 0.55, 1.7, 0x4d7c0f);
      b.box(4.2, 5.25, -1.4, 4.2, 0.55, 1.7, 0x4d7c0f);
      // Front ridge wall with dramatic narrow chasm gap
      b.box(-4.0, 0.65, 1.8, 5.0, 3.8, 1.9, 0xb45309);
      b.box(4.0, 0.65, 1.8, 5.0, 3.8, 1.9, 0xb45309);
      b.box(-4.0, 4.45, 1.8, 4.6, 0.5, 1.6, 0x65a30d);
      b.box(4.0, 4.45, 1.8, 4.6, 0.5, 1.6, 0x65a30d);
      // Roaring white foaming HORIZONTAL WATERFALLS surging sideways through both cliff gaps!
      b.box(0, 1.15, -1.2, 3.8, 0.52, 2.4, 0x22d3ee, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      b.box(0, 1.45, -0.5, 3.4, 0.35, 1.4, 0xf0f9ff); // foaming upper gap rapids
      b.box(0, 0.85, 0.3, 4.4, 0.45, 1.6, 0x06b6d4); // middle swirling tidal basin
      b.box(0, 0.72, 2.1, 3.0, 0.42, 2.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 });
      b.box(0, 0.96, 2.9, 2.8, 0.32, 1.8, 0xffffff); // foaming lower horizontal cascade
      // Floating white Kimberley seaplane & pontoon in calm foreground bay
      b.box(3.8, 0.68, 4.4, 2.0, 0.35, 1.1, 0xf8fafc);
      b.box(3.8, 1.05, 4.4, 0.7, 0.45, 2.6, 0xe2e8f0); // seaplane wings
      return true;
    }

    // ==========================================
    // 🇨🇦 CANADA (+14)
    // ==========================================
    case 'ca2morainelake': {
      // Surreal electric glacial-turquoise Moraine Lake water!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.38 });
      b.box(0, 0.56, 0.6, 9.6, 0.16, 6.2, 0x22d3ee, { emissive: 0x22d3ee, emissiveIntensity: 0.3 });
      // Towering sawtooth Rocky Mountain wall — Valley of the Ten Peaks!
      const peaks: [number, number, number, number][] = [
        [-5.0, -3.6, 2.8, 6.6],
        [-2.8, -4.0, 2.8, 8.2],
        [-0.4, -4.2, 3.0, 9.4], // Deltaform / Mount Fay peak
        [2.2, -3.9, 2.8, 8.0],
        [4.6, -3.5, 2.8, 6.8],
      ];
      for (const [px, pz, pw, ph] of peaks) {
        b.box(px, 0.6, pz, pw, ph * 0.48, 3.4, 0x475569); // dark slate rock base
        b.box(px, 0.6 + ph * 0.48, pz, pw * 0.74, ph * 0.30, 2.4, 0x64748b);
        b.box(px, 0.6 + ph * 0.78, pz, pw * 0.48, ph * 0.22, 1.6, 0xf8fafc); // crisp glacial snow cap!
      }
      // Glacier snowfields tucked between the jagged alpine peaks
      b.box(-1.6, 2.2, -2.5, 2.2, 1.5, 1.4, 0xe0f2fe);
      b.box(1.0, 2.0, -2.4, 2.0, 1.4, 1.4, 0xf0f9ff);
      // Iconic foreground Rockpile boulder moraine & subalpine pine trees
      b.box(-3.8, 0.6, 4.0, 4.6, 1.3, 2.8, 0x78716c);
      b.box(4.2, 0.6, 3.6, 3.8, 1.2, 3.0, 0x57534e);
      for (const [tx, tz] of [[-5.0, 3.8], [-3.2, 4.4], [-4.6, 1.8], [4.4, 3.8], [5.2, 1.6]]) {
        const y0 = tz > 2.6 ? 1.8 : 0.6;
        b.box(tx, y0, tz, 0.32, 0.7, 0.32, 0x78350f);
        b.box(tx, y0 + 0.65, tz, 1.25, 1.5, 1.25, 0x166534);
        b.box(tx, y0 + 2.0, tz, 0.75, 1.1, 0.75, 0x15803d);
      }
      // Iconic bright red Canadian wooden canoe resting on the turquoise shore!
      b.box(0.6, 0.66, 3.8, 2.2, 0.35, 0.65, 0xdc2626);
      return true;
    }

    case 'ca2athabasca': {
      // Rocky glacial moraine valley floor & icy turquoise meltwater tarn
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b);
      b.box(0.2, 0.58, 4.2, 5.4, 0.2, 2.4, 0x38bdf8);
      // Flanking dark-slate Jasper mountain walls (Mount Andromeda & Snow Dome)
      b.box(-4.6, 0.65, -1.2, 3.8, 6.2, 8.6, 0x334155);
      b.box(-4.6, 6.85, -1.8, 3.0, 2.0, 6.4, 0xf8fafc); // snowy summit ridge
      b.box(4.6, 0.65, -1.2, 3.8, 5.8, 8.6, 0x475569);
      b.box(4.6, 6.45, -1.8, 3.0, 1.9, 6.4, 0xf1f5f9);
      // Massive snowy Columbia Icefield cap crowning the rear divide
      b.box(0, 0.65, -4.4, 7.6, 6.4, 2.8, 0xe0f2fe);
      b.box(0, 7.05, -4.5, 6.8, 1.4, 2.4, 0xffffff);
      // Stepped luminous blue crevassed tongue of the Athabasca Glacier pouring down valley!
      const steps: [number, number, number, number][] = [
        [-2.4, 4.6, 5.6, 0xbae6fd],
        [-0.8, 3.4, 5.2, 0x7dd3fc],
        [0.8, 2.2, 4.8, 0x38bdf8],
        [2.4, 1.2, 4.2, 0x7dd3fc],
      ];
      for (const [gz, gh, gw, col] of steps) {
        b.box(0, 0.65, gz, gw, gh, 1.8, col, { emissive: 0x0284c7, emissiveIntensity: 0.22 });
        b.box(0, 0.65 + gh, gz, gw - 0.4, 0.35, 1.6, 0xf0f9ff); // crisp snow crust
      }
      // Iconic red-and-white Ice Explorer giant-wheeled snowcoach climbing the glacier!
      b.box(-0.6, 2.25, 2.2, 1.4, 0.7, 1.0, 0xdc2626);
      b.box(-0.6, 2.65, 2.2, 1.25, 0.32, 0.9, 0xf8fafc);
      b.box(-1.0, 2.0, 2.2, 0.35, 0.38, 1.15, 0x1e293b);
      b.box(-0.2, 2.0, 2.2, 0.35, 0.38, 1.15, 0x1e293b);
      return true;
    }

    case 'ca2notredamemtl': {
      // Cobblestone Place d'Armes square in Old Montreal
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b);
      b.box(0, 0.64, 3.8, 10.6, 0.14, 3.2, 0x94a3b8); // plaza pavement
      // Monumental limestone Gothic Revival Notre-Dame Basilica nave
      b.box(0, 0.65, -1.8, 7.6, 5.2, 6.2, 0xcbd5e1);
      // Oxidized copper pitched nave roof
      b.box(0, 5.85, -1.8, 7.0, 1.2, 6.0, 0x0f766e);
      b.box(0, 7.05, -1.8, 4.2, 0.9, 5.8, 0x14b8a6);
      // Twin soaring 69m square crenellated towers (Persévérance & Tempérance)!
      for (const tx of [-2.8, 2.8]) {
        b.box(tx, 0.65, 1.4, 2.4, 5.4, 2.4, 0xd6d3d1);
        b.box(tx, 6.05, 1.4, 2.15, 3.6, 2.15, 0xe7e5e4);
        // Dark Gothic louvred belfry arches
        b.box(tx, 7.2, 2.5, 1.1, 1.8, 0.14, 0x1e293b);
        // Crown parapet & four corner Gothic pinnacles
        b.box(tx, 9.65, 1.4, 2.35, 0.6, 2.35, 0xcbd5e1);
        for (const [px, pz] of [[-0.95, 0.45], [0.95, 0.45], [-0.95, 2.35], [0.95, 2.35]]) {
          b.box(tx + px, 10.25, pz, 0.35, 1.2, 0.35, 0xf1f5f9);
        }
      }
      // Central Gothic portal facade & luminous blue-and-gold rose window glow!
      b.box(0, 0.65, 1.6, 3.4, 5.8, 1.8, 0xe2e8f0);
      for (const ax of [-1.0, 0, 1.0]) {
        b.box(ax, 0.65, 2.55, 0.72, 2.1, 0.16, 0x451a03); // triple pointed portals
      }
      // Radiant celestial sapphire & gold stained glass rose window
      b.box(0, 3.85, 2.54, 1.65, 1.65, 0.14, 0x2563eb, { emissive: 0x3b82f6, emissiveIntensity: 0.85 });
      b.box(0, 4.3, 2.58, 0.75, 0.75, 0.12, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Historic Old Montreal greystone buildings flanking & warm streetlamps
      b.box(-5.2, 0.65, -0.6, 2.2, 3.8, 4.6, 0x94a3b8);
      b.box(5.2, 0.65, -0.6, 2.2, 3.6, 4.6, 0xa8a29e);
      for (const lx of [-3.6, 3.6]) {
        b.box(lx, 0.65, 4.4, 0.18, 1.6, 0.18, 0x1e293b);
        b.box(lx, 2.25, 4.4, 0.42, 0.42, 0.42, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      }
      return true;
    }

    case 'ca2parliamenthill': {
      // Emerald Parliament Hill lawn & Ottawa River bluff backing
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d);
      b.box(0, 0.68, 3.0, 4.8, 0.14, 5.2, 0xcbd5e1); // ceremonial stone walkway
      // Glowing Centennial Flame fountain on the foreground plaza!
      b.box(0, 0.75, 4.2, 2.2, 0.42, 2.2, 0x64748b);
      b.box(0, 1.17, 4.2, 0.65, 0.85, 0.65, 0xf97316, { emissive: 0xef4444, emissiveIntensity: 0.95 });
      // Long symmetrical Gothic Revival limestone Centre Block wings
      b.box(0, 0.7, -1.6, 11.6, 3.6, 3.4, 0xd6d3d1);
      // Oxidized mint-verdigris copper pitched roofs across Centre Block!
      b.box(0, 4.3, -1.6, 11.8, 1.15, 3.6, 0x10b981);
      b.box(0, 5.45, -1.6, 11.2, 0.75, 2.2, 0x34d399);
      // End Gothic corner pavilions with steep copper pyramids
      for (const px of [-5.0, 5.0]) {
        b.box(px, 0.7, -1.4, 2.2, 4.2, 3.8, 0xe7e5e4);
        b.box(px, 4.9, -1.4, 2.4, 1.4, 4.0, 0x059669);
        b.box(px, 6.3, -1.4, 1.3, 1.1, 2.2, 0x10b981);
      }
      // Illuminated arched Gothic windows along facade
      for (const wx of [-3.4, -2.2, 2.2, 3.4]) {
        b.box(wx, 1.8, 0.14, 0.55, 1.6, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Soaring central PEACE TOWER (92.2m) with glowing clock faces & Canadian flag!
      b.box(0, 0.7, -0.4, 2.5, 4.8, 2.5, 0xe7e5e4);
      b.box(0, 5.5, -0.4, 2.1, 4.2, 2.1, 0xf5f5f4);
      // Glowing circular/square Peace Tower clock faces
      b.box(0, 7.6, 0.7, 1.05, 1.05, 0.14, 0xfef9c3, { emissive: 0xfacc15, emissiveIntensity: 0.95 });
      b.box(0, 7.6, -1.5, 1.05, 1.05, 0.14, 0xfef9c3, { emissive: 0xfacc15, emissiveIntensity: 0.95 });
      // Steep verdigris copper spire & Canadian red-white flagpole
      b.box(0, 9.7, -0.4, 1.8, 1.6, 1.8, 0x10b981);
      b.box(0, 11.3, -0.4, 0.9, 1.4, 0.9, 0x34d399);
      b.box(0, 12.7, -0.4, 0.16, 1.5, 0.16, 0xf8fafc);
      b.box(0.5, 13.45, -0.4, 0.95, 0.55, 0.1, 0xdc2626); // Maple Leaf red flag!
      return true;
    }

    case 'ca2whistler': {
      // Deep evergreen Fitzsimmons Creek glacial valley floor
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      b.box(0, 0.62, 0, 1.8, 0.18, 11.4, 0x0ea5e9); // Fitzsimmons glacial creek
      // Towering snow-capped Whistler Mountain (left) & Blackcomb Mountain (right)!
      for (const [mx, mh] of [[-4.4, 7.4], [4.4, 7.8]]) {
        b.box(mx, 0.65, -0.6, 4.4, mh * 0.45, 7.8, 0x475569);
        b.box(mx, 0.65 + mh * 0.45, -0.6, 3.6, mh * 0.30, 6.2, 0x94a3b8);
        b.box(mx, 0.65 + mh * 0.75, -0.6, 2.8, mh * 0.25, 4.8, 0xf8fafc); // snow-clad peak
      }
      // Steel alpine Peak 2 Peak gondola terminal stations on both summits!
      b.box(-3.6, 8.0, -0.4, 2.0, 1.2, 2.2, 0x334155);
      b.box(-3.6, 9.2, -0.4, 2.2, 0.35, 2.4, 0xdc2626);
      b.box(3.6, 8.4, -0.4, 2.0, 1.2, 2.2, 0x334155);
      b.box(3.6, 9.6, -0.4, 2.2, 0.35, 2.4, 0xdc2626);
      // Record-breaking 3km unsupported tri-cable skyway spanning the alpine abyss!
      b.box(0, 8.75, -0.8, 6.6, 0.14, 0.14, 0x1e293b);
      b.box(0, 8.75, 0.0, 6.6, 0.14, 0.14, 0x1e293b);
      // Crimson-red & silver glass-bottom Peak 2 Peak gondola cabins suspended mid-air!
      b.box(-1.3, 7.55, -0.8, 0.14, 1.2, 0.14, 0x334155);
      b.box(-1.3, 6.65, -0.8, 1.25, 0.95, 0.9, 0xdc2626); // crimson gondola cabin
      b.box(-1.3, 6.95, -0.34, 0.9, 0.45, 0.08, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      b.box(1.4, 7.55, 0.0, 0.14, 1.2, 0.14, 0x334155);
      b.box(1.4, 6.65, 0.0, 1.25, 0.95, 0.9, 0xe2e8f0); // silver glass-bottom cabin!
      b.box(1.4, 6.6, 0.0, 0.8, 0.12, 0.6, 0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 0.7 });
      // Dense alpine fir trees carpeting the deep valley below
      for (const [tx, tz] of [[-1.8, 2.4], [1.8, 2.8], [-1.6, -2.8], [1.8, -3.2], [0.2, 4.4]]) {
        b.box(tx, 0.65, tz, 0.3, 0.6, 0.3, 0x78350f);
        b.box(tx, 1.2, tz, 1.2, 1.6, 1.2, 0x166534);
      }
      return true;
    }

    case 'ca2victoriaempress': {
      // Sparkling Victoria Inner Harbour waterfront & limestone seawall
      b.box(0, 0, 3.8, 13.0, 0.55, 4.2, 0x0284c7);
      b.box(0, 0, -1.6, 13.0, 1.25, 7.6, 0x15803d); // manicured garden lawn
      b.box(0, 0.55, 1.9, 13.0, 0.75, 0.65, 0x94a3b8); // harbour stone seawall
      // Grand Edwardian Chateauesque Fairmont Empress Hotel!
      b.box(0, 1.25, -2.4, 10.6, 3.8, 3.4, 0xb45309); // warm heritage brick & limestone
      b.box(0, 1.25, -2.4, 4.2, 4.4, 3.8, 0xd6d3d1); // central stone entrance pavilion
      // Steeply pitched verdigris copper Chateau roofs & dormers!
      b.box(0, 5.05, -2.4, 10.8, 1.4, 3.6, 0x0f766e);
      b.box(0, 6.45, -2.4, 4.6, 1.6, 4.0, 0x10b981); // grand central copper chateau spire
      b.box(0, 8.05, -2.4, 2.4, 1.1, 2.2, 0x34d399);
      for (const tx of [-4.6, 4.6]) {
        b.box(tx, 1.25, -2.2, 2.0, 4.2, 3.8, 0xd6d3d1);
        b.box(tx, 5.45, -2.2, 2.2, 1.6, 4.0, 0x10b981);
        b.box(tx, 7.05, -2.2, 1.1, 1.0, 1.8, 0x34d399);
      }
      // Warm glowing Edwardian windows & green ivy accents
      for (const wx of [-3.4, -2.2, -0.8, 0.8, 2.2, 3.4]) {
        b.box(wx, 2.4, -0.64, 0.55, 1.35, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Vibrant terraced Butchart-inspired sunken floral gardens bursting with blooms!
      const beds: [number, number, number][] = [
        [-3.6, 0.6, 0xec4899], // rose pink
        [-1.8, 0.6, 0xfacc15], // golden daffodil
        [0.0, 0.6, 0xef4444],  // crimson tulip
        [1.8, 0.6, 0xa855f7],  // royal lavender
        [3.6, 0.6, 0xf97316],  // marigold orange
      ];
      for (const [fx, fz, col] of beds) {
        b.box(fx, 1.28, fz, 1.45, 0.45, 1.6, col, { emissive: col, emissiveIntensity: 0.2 });
      }
      return true;
    }

    case 'ca2hopewellrocks': {
      // Swirling Bay of Fundy teal tidal water meeting rust-red low-tide mudflats!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0f766e);
      b.box(-1.6, 0.52, -0.4, 9.6, 0.3, 9.4, 0x9a3412); // exposed terracotta low-tide ocean floor
      // Towering undercut Hopewell "Flowerpot Rocks" sea stacks crowned with lush spruce trees!
      const stacks: [number, number, number, number][] = [
        [-3.2, -1.6, 6.2, 1.3],
        [0.4, -0.6, 7.4, 1.5], // giant iconic Lover's Arch / Flowerpot monolith
        [3.6, -2.0, 5.4, 1.2],
        [-1.8, 2.6, 4.8, 1.15],
      ];
      for (const [sx, sz, sh, sw] of stacks) {
        // Narrow wave-undercut base carved by 14m Fundy tides!
        b.box(sx, 0.8, sz, sw, sh * 0.44, sw, 0x7c2d12);
        // Wider flaring reddish-brown sandstone flowerpot top!
        b.box(sx, 0.8 + sh * 0.44, sz, sw * 1.65, sh * 0.36, sw * 1.65, 0xb45309);
        b.box(sx, 0.8 + sh * 0.80, sz, sw * 1.95, sh * 0.22, sw * 1.95, 0xc2410c);
        // Lush green coastal spruce trees perched on the top rim!
        const topY = 0.8 + sh * 1.02;
        b.box(sx, topY, sz, sw * 1.8, 0.45, sw * 1.8, 0x15803d);
        b.box(sx - 0.35, topY + 0.45, sz, 0.9, 1.45, 0.9, 0x166534);
        b.box(sx + 0.45, topY + 0.45, sz + 0.2, 0.75, 1.15, 0.75, 0x14532d);
      }
      // Tiny bright yellow sea kayak floating in the rising Fundy tide channel!
      b.box(4.0, 0.62, 3.0, 1.8, 0.28, 0.5, 0xfacc15);
      return true;
    }

    case 'ca2grosmorne': {
      // Mirror-pure deep sapphire freshwater Western Brook Fjord channel!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0c4a6e);
      b.box(0, 0.56, 0.4, 5.2, 0.14, 11.0, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Colossal 600-meter steep glacially sheared Long Range granite walls flanking both sides!
      // Left granite canyon wall
      b.box(-4.4, 0.6, -0.4, 4.2, 7.6, 10.4, 0x475569);
      b.box(-4.8, 8.2, -0.6, 3.4, 1.2, 9.6, 0x64748b);
      b.box(-4.8, 9.4, -0.6, 3.4, 0.55, 9.6, 0x3f6212); // subarctic mossy green tableland
      // Right granite canyon wall
      b.box(4.4, 0.6, -0.4, 4.2, 8.2, 10.4, 0x334155);
      b.box(4.8, 8.8, -0.6, 3.4, 1.1, 9.6, 0x64748b);
      b.box(4.8, 9.9, -0.6, 3.4, 0.55, 9.6, 0x4d7c0f);
      // Distant headwall mountain closing the landlocked fjord
      b.box(0, 0.6, -4.8, 6.2, 6.4, 2.2, 0x475569);
      b.box(0, 7.0, -4.8, 5.4, 0.6, 2.0, 0x3f6212);
      // Wispy silver Pissing Mare Waterfall plunging 350m down the sheer left cliff!
      b.box(-2.22, 0.75, -1.6, 0.28, 7.4, 0.7, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(-2.0, 0.68, -1.6, 0.9, 0.4, 1.2, 0xf0f9ff, { opacity: 0.8 });
      // White fjord excursion boat gliding calmly up the deep blue chasm
      b.box(0.2, 0.68, 3.0, 0.95, 0.42, 2.0, 0xf8fafc);
      b.box(0.2, 1.1, 2.8, 0.75, 0.35, 1.0, 0xdc2626);
      return true;
    }

    case 'ca2cabottrail': {
      // Sparkling sapphire Gulf of St. Lawrence surrounding the Cape Breton headland
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.54, 4.2, 11.4, 0.14, 1.2, 0x38bdf8);
      // Steep terraced Cape Breton Highland cliffs plunging into the ocean
      b.box(0, 0.55, -2.4, 12.2, 3.2, 6.8, 0x57534e);
      b.box(0, 3.75, -2.6, 10.6, 2.4, 5.4, 0x78716c);
      // Narrow jutting Skyline headland ridge plunging toward the Gulf!
      b.box(0, 0.55, 1.8, 4.0, 2.4, 4.4, 0x57534e);
      b.box(0, 2.95, 1.2, 3.2, 1.5, 3.6, 0x4d7c0f);
      // Blazing Nova Scotia Celtic Colours autumn maple & birch forest canopy!
      const foliage: [number, number, number, number, number][] = [
        [-4.0, 6.15, -2.8, 2.4, 0xdc2626], // scarlet maple
        [-1.8, 6.15, -3.2, 2.2, 0xf97316], // fiery orange
        [1.6, 6.15, -3.0, 2.4, 0xeab308],  // bright gold birch
        [4.0, 6.15, -2.6, 2.2, 0xb91c1c],  // deep crimson
        [-4.2, 3.75, 0.2, 2.0, 0x166534],  // coastal spruce
        [4.2, 3.75, 0.0, 2.0, 0xea580c],   // amber slope
      ];
      for (const [fx, fy, fz, fw, col] of foliage) {
        b.box(fx, fy, fz, fw, 1.4, fw, col);
        b.box(fx, fy + 1.2, fz, fw * 0.65, 0.9, fw * 0.65, col);
      }
      // Iconic wooden Skyline Trail boardwalk descending the headland ridge to the ocean!
      for (let s = 0; s < 5; s++) {
        b.box(0, 6.0 - s * 0.65, -1.2 + s * 1.15, 1.1, 0.22, 1.2, 0xd6d3d1);
      }
      b.box(0, 3.1, 3.6, 1.9, 0.25, 1.1, 0xe7e5e4); // wooden coastal viewing deck
      // Winding gray ribbon of the Cabot Trail highway clinging to the upper bluff
      b.box(-3.6, 6.18, -1.0, 4.8, 0.16, 0.95, 0x334155);
      return true;
    }

    case 'ca2peigreengables': {
      // Bright Atlantic blue surf lapping PEI's iconic terracotta-red cliffs!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.2, 0x0284c7);
      b.box(0, 0.54, 2.2, 13.0, 0.14, 0.85, 0xe0f2fe);
      // Iconic iron-rich terracotta-red PEI sandstone coastal bluffs
      b.box(0, 0.55, -1.6, 13.0, 2.4, 7.6, 0xb91c1c);
      b.box(0, 2.95, -1.8, 12.6, 0.65, 7.2, 0x16a34a); // lush emerald island meadow
      // Beloved crisp white GREEN GABLES farmhouse with iconic emerald-green gables!
      b.box(-1.2, 3.6, -2.0, 5.2, 2.4, 3.4, 0xf8fafc); // main white clapboard house
      b.box(2.2, 3.6, -1.8, 2.6, 2.0, 2.6, 0xffffff);  // side wing
      // Unmistakable steep EMERALD GREEN gabled roof & dormers!
      b.box(-1.2, 6.0, -2.0, 5.6, 0.9, 3.8, 0x15803d);
      b.box(-1.2, 6.9, -2.0, 4.2, 0.8, 2.6, 0x166534);
      b.box(-1.2, 7.7, -2.0, 2.6, 0.6, 1.5, 0x15803d);
      b.box(2.2, 5.6, -1.8, 2.9, 0.95, 2.9, 0x15803d);
      // Red brick chimney & green-shuttered windows
      b.box(-2.4, 7.8, -2.0, 0.65, 1.2, 0.65, 0x991b1b);
      for (const wx of [-2.8, -1.2, 0.4]) {
        b.box(wx, 4.5, -0.26, 0.72, 0.95, 0.1, 0x14532d);
        b.box(wx, 4.55, -0.22, 0.45, 0.7, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Crisp white picket fence & blossoming pink PEI apple trees
      b.box(0, 3.6, 0.8, 10.6, 0.55, 0.16, 0xffffff);
      for (const [ax, az] of [[-4.8, -1.2], [4.6, -1.4]]) {
        b.box(ax, 3.6, az, 0.35, 1.1, 0.35, 0x78350f);
        b.box(ax, 4.6, az, 1.7, 1.35, 1.7, 0xf9a8d4);
      }
      return true;
    }

    case 'ca2yellowknife': {
      // Deep Arctic winter night snowfield & frozen Great Slave Lake ice
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xe2e8f0);
      b.box(0, 0.68, 3.8, 12.6, 0.12, 3.4, 0x93c5fd); // moonlit frozen lake ice
      // Three iconic glowing amber-lit canvas Yellowknife Aurora Teepees!
      const teepees: [number, number, number][] = [
        [-3.2, 0.6, 3.6],
        [0.4, -0.2, 4.4],
        [3.6, 1.0, 3.4],
      ];
      for (const [tx, tz, th] of teepees) {
        // Stepped conical canvas teepee glowing warm firelight from within!
        b.box(tx, 0.7, tz, th * 0.72, th * 0.32, th * 0.72, 0xfef3c7, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.72,
        });
        b.box(tx, 0.7 + th * 0.32, tz, th * 0.52, th * 0.32, th * 0.52, 0xfde68a, {
          emissive: 0xd97706,
          emissiveIntensity: 0.6,
        });
        b.box(tx, 0.7 + th * 0.64, tz, th * 0.30, th * 0.28, th * 0.30, 0xfef9c3);
        b.box(tx, 0.7 + th * 0.92, tz, 0.28, 0.65, 0.28, 0x78350f); // wooden crown poles
      }
      // Frost-dusted boreal black spruce trees flanking the camp
      for (const [px, pz] of [[-5.2, -2.6], [-2.2, -3.4], [2.4, -3.2], [5.2, -2.0]]) {
        b.box(px, 0.7, pz, 0.3, 0.8, 0.3, 0x451a03);
        b.box(px, 1.4, pz, 1.25, 1.6, 1.25, 0x064e3b);
        b.box(px, 2.9, pz, 0.8, 1.1, 0.8, 0xf8fafc); // snow-capped tips
      }
      // Sweeping translucent luminous ribbons of AURORA BOREALIS dancing overhead!
      const ribbonX = [-4.6, -2.8, -1.0, 0.8, 2.6, 4.4];
      for (let i = 0; i < ribbonX.length; i++) {
        const rx = ribbonX[i];
        const rz = -2.2 + Math.sin(i * 0.9) * 1.4;
        const ry = 6.2 + Math.cos(i * 0.8) * 0.7;
        // Electric neon emerald bottom curtain
        b.box(rx, ry, rz, 1.9, 2.0, 0.42, 0x10b981, {
          emissive: 0x34d399,
          emissiveIntensity: 0.95,
          opacity: 0.82,
        });
        // Luminous cyan mid-band
        b.box(rx, ry + 2.0, rz, 1.8, 1.1, 0.38, 0x22d3ee, {
          emissive: 0x06b6d4,
          emissiveIntensity: 0.85,
          opacity: 0.72,
        });
        // Shimmering violet upper aurora tips
        b.box(rx, ry + 3.1, rz, 1.6, 0.85, 0.34, 0xa855f7, {
          emissive: 0x9333ea,
          emissiveIntensity: 0.8,
          opacity: 0.65,
        });
      }
      return true;
    }

    case 'ca2dawsonklondike': {
      // Winding Yukon River along foreground & unpaved gold-rush dirt avenue
      b.box(0, 0, 3.4, 13.0, 0.55, 4.8, 0x0369a1);
      b.box(0, 0, -2.0, 13.0, 0.85, 6.8, 0x92400e); // historic dirt road & Klondike gold earth
      // Raised wooden Dawson City frontier boardwalk
      b.box(0, 0.85, 0.4, 12.2, 0.28, 1.4, 0xd6d3d1);
      // Colorful 1898 Klondike Gold Rush false-front timber saloons & Assay Office!
      const buildings: [number, number, number, number][] = [
        [-4.0, 3.0, 3.2, 0xb91c1c], // Crimson Saloon
        [-0.8, 3.2, 4.0, 0xd97706], // Tall Mustard Gold Assay Office
        [2.4, 3.0, 3.4, 0x0f766e],  // Teal Palace Grand Theatre
        [5.0, 2.2, 2.8, 0xfef3c7],  // Cream Frontier General Store
      ];
      for (const [bx, bw, bh, col] of buildings) {
        b.box(bx, 0.85, -2.0, bw, bh, 2.8, col);
        // Classic tall square frontier false-front parapet & signboard
        b.box(bx, 0.85 + bh, -0.7, bw + 0.15, 0.85, 0.3, col);
        b.box(bx, 0.85 + bh + 0.15, -0.5, bw - 0.5, 0.45, 0.12, 0xfacc15); // golden sign plaque
        // Glowing warm frontier saloon windows
        b.box(bx, 1.85, -0.56, bw * 0.62, 1.0, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // Classic white-and-red Yukon River Sternwheeler paddleboat (SS Keno style)!
      b.box(0.6, 0.58, 3.6, 6.2, 0.75, 2.0, 0xf8fafc); // hull
      b.box(0.8, 1.33, 3.6, 4.6, 0.95, 1.7, 0xffffff); // passenger deck
      b.box(1.4, 2.28, 3.6, 2.2, 0.75, 1.3, 0xf1f5f9); // pilothouse
      b.box(1.6, 3.03, 3.6, 0.45, 1.35, 0.45, 0x1e293b); // tall black smokestack
      b.box(-2.6, 0.7, 3.6, 1.0, 1.35, 1.8, 0xdc2626); // bright red rear paddlewheel!
      // Gleaming Klondike gold nugget tailings mound behind town
      b.box(-4.2, 0.85, -4.6, 3.8, 2.4, 1.8, 0xca8a04);
      b.box(-4.0, 2.0, -3.7, 0.9, 0.5, 0.5, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 });
      return true;
    }

    case 'ca2drumheller': {
      // Alberta Badlands striped Cretaceous canyon floor & Red Deer River strip
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b37c);
      b.box(-4.2, 0.62, 3.4, 4.4, 0.18, 4.2, 0x0284c7);
      // Striped Cretaceous canyon bluff walls in ochre, clay & dark coal bands!
      b.box(0, 0.7, -4.2, 12.6, 1.2, 3.0, 0xb45309);
      b.box(0, 1.9, -4.4, 11.8, 0.75, 2.6, 0xfef3c7);
      b.box(0, 2.65, -4.5, 11.0, 0.45, 2.4, 0x334155); // dark Cretaceous coal seam
      b.box(0, 3.1, -4.6, 10.2, 1.1, 2.2, 0xd97706);
      // Iconic mushroom-capped sandstone Hoodoos standing on the left valley floor!
      for (const [hx, hz, hh] of [[-4.4, -0.6, 3.4], [-2.8, 0.8, 2.8], [-4.8, 1.4, 2.3]]) {
        b.box(hx, 0.7, hz, 0.75, hh, 0.75, 0xe7e5e4); // slender pale sandstone stalk
        b.box(hx, 0.7 + hh, hz, 1.65, 0.65, 1.65, 0x9a3412); // heavy dark ironstone cap!
      }
      // WORLD'S LARGEST DINOSAUR — 26-meter emerald-green Giant T-Rex (Tyra)!
      const tx = 2.0;
      const tz = 0.6;
      // Pedestal plaza & huge muscular hind legs
      b.box(tx, 0.7, tz, 4.8, 0.45, 4.4, 0x94a3b8);
      b.box(tx - 0.8, 1.15, tz, 1.0, 2.8, 1.2, 0x15803d);
      b.box(tx + 0.8, 1.15, tz, 1.0, 2.8, 1.2, 0x15803d);
      // Long sweeping green tail counterbalancing behind
      b.box(tx, 3.0, tz - 1.9, 1.6, 1.5, 2.6, 0x16a34a);
      b.box(tx, 2.4, tz - 3.6, 1.0, 1.0, 2.0, 0x15803d);
      // Massive roaring T-Rex torso & tiny front arms!
      b.box(tx, 3.8, tz + 0.2, 2.4, 3.2, 2.4, 0x16a34a);
      b.box(tx - 0.9, 5.2, tz + 1.4, 0.4, 0.9, 0.7, 0x22c55e);
      b.box(tx + 0.9, 5.2, tz + 1.4, 0.4, 0.9, 0.7, 0x22c55e);
      // Colossal T-Rex head & open lookout jaws with gleaming white voxel teeth!
      b.box(tx, 7.0, tz + 0.6, 2.0, 1.6, 2.0, 0x15803d);
      b.box(tx, 8.1, tz + 1.8, 1.9, 1.0, 2.2, 0x16a34a); // upper snout
      b.box(tx, 6.7, tz + 1.8, 1.7, 0.65, 2.0, 0x14532d); // lower jaw
      b.box(tx, 7.35, tz + 1.9, 1.4, 0.75, 1.4, 0xdc2626); // open mouth viewing cavity
      b.box(tx, 7.9, tz + 2.75, 1.5, 0.3, 0.22, 0xffffff); // fierce white teeth row!
      b.box(tx - 0.95, 8.5, tz + 1.2, 0.2, 0.35, 0.35, 0xfacc15); // bright yellow dinosaur eye
      b.box(tx + 0.95, 8.5, tz + 1.2, 0.2, 0.35, 0.35, 0xfacc15);
      return true;
    }

    case 'ca2tofino': {
      // Wild Pacific curling teal surf & wide misty golden wet sand of Long Beach!
      b.box(0, 0, 2.6, 13.0, 0.55, 6.6, 0x0e7490);
      // Curling translucent Pacific surf wave with foamy white breaking crest!
      b.box(1.4, 0.55, 3.0, 10.2, 1.15, 1.6, 0x06b6d4, { opacity: 0.88 });
      b.box(1.4, 1.55, 2.5, 10.0, 0.45, 1.1, 0xf8fafc); // white foaming curl
      b.box(0, 0.55, 0.8, 13.0, 0.22, 2.2, 0xd6b37c); // wide wet sand beach
      // Dark rugged Vancouver Island basalt sea-stack headland on right
      b.box(4.6, 0.55, 1.8, 2.6, 2.8, 2.6, 0x334155);
      b.box(4.6, 3.35, 1.8, 1.6, 0.6, 1.6, 0x166534); // hardy wind-swept spruce cap
      // Elevated mossy coastal temperate rainforest ridge behind Long Beach
      b.box(0, 0.55, -3.2, 13.0, 1.4, 5.4, 0x14532d);
      // Towering 1,000-year-old ancient Western Red Cedars & Sitka Spruces!
      for (const [cx, cz, h] of [
        [-4.6, -2.6, 6.4],
        [-2.4, -3.4, 7.6],
        [-0.2, -3.0, 6.8],
        [2.2, -3.6, 7.2],
        [4.4, -2.6, 6.0],
      ]) {
        b.box(cx, 1.95, cz, 0.65, h * 0.45, 0.65, 0x7c2d12); // massive ancient cedar trunk
        b.box(cx, 1.95 + h * 0.35, cz, 2.3, h * 0.34, 2.3, 0x166534);
        b.box(cx, 1.95 + h * 0.62, cz, 1.65, h * 0.28, 1.65, 0x15803d);
        b.box(cx, 1.95 + h * 0.84, cz, 0.95, h * 0.22, 0.95, 0x059669);
      }
      // Cozy cedar-shingle Tofino surf cabin & bright colorful surfboards resting by the sand!
      b.box(-3.6, 1.95, -0.8, 2.6, 1.5, 2.0, 0x92400e);
      b.box(-3.6, 3.45, -0.8, 2.9, 0.65, 2.3, 0x475569);
      b.box(-3.6, 2.35, 0.24, 1.1, 0.75, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Bright yellow & coral surfboards standing in the sand
      b.box(-1.6, 0.77, 0.8, 0.35, 1.5, 0.12, 0xfacc15);
      b.box(-1.1, 0.77, 0.9, 0.35, 1.45, 0.12, 0xf43f5e);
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
