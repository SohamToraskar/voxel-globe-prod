import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 9 — Singapore (+8), Qatar (+8), Bhutan (+8), Maldives (+8) = 32 models
export function buildDeepStep9AsiaGulfVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇸🇬 SINGAPORE (+8)
    // ==========================================
    case 'sg9artsciencemuseum': {
      // Marina Bay waterfront promenade & tranquil reflecting water lily pond
      b.box(0, 0, 0, 13.4, 0.55, 12.4, 0x0369a1);
      b.box(0, 0.52, 0, 12.6, 0.14, 11.4, 0x0ea5e9, { opacity: 0.78 });
      b.box(0, 0.45, 5.2, 13.2, 0.45, 1.8, 0xd6d3d1); // Waterfront timber/stone boardwalk
      // Floating water lily pads & pink lotus blossoms in the pond
      for (const [lx, lz] of [
        [-4.2, 2.4],
        [-3.2, 3.2],
        [4.1, 2.6],
        [3.4, 1.5],
        [-4.5, -2.5],
        [4.4, -2.2],
      ]) {
        b.box(lx, 0.64, lz, 0.85, 0.1, 0.85, 0x16a34a);
        b.box(lx, 0.74, lz, 0.34, 0.2, 0.34, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.3 });
      }
      // Suspended sculptural base stem & central glass atrium
      b.box(0, 0.65, -0.3, 4.4, 1.6, 4.4, 0xe2e8f0);
      b.box(0, 1.1, -0.3, 4.7, 0.85, 4.7, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35, opacity: 0.72 });
      // Central rainwater-harvesting dish bowl & illuminated oculus core
      b.box(0, 2.25, -0.3, 5.8, 0.9, 5.8, 0xf8fafc);
      b.box(0, 3.15, -0.3, 2.2, 0.25, 2.2, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.65, opacity: 0.82 });
      // TEN iconic asymmetric cantilevered white lotus petals curving skyward!
      const petalSpecs: [number, number, number][] = [
        [0, 6.2, 1.05],
        [36, 5.1, 0.95],
        [72, 6.9, 1.1],
        [108, 4.8, 0.95],
        [144, 5.8, 1.0],
        [180, 6.6, 1.08],
        [216, 4.9, 0.95],
        [252, 6.3, 1.05],
        [288, 5.3, 0.98],
        [324, 5.9, 1.0],
      ];
      for (const [deg, h, w] of petalSpecs) {
        const rad = (deg * Math.PI) / 180;
        const dx = Math.cos(rad);
        const dz = Math.sin(rad);
        for (let s = 0; s < 5; s++) {
          const r = 1.9 + s * 0.68;
          const py = 2.6 + s * (h * 0.19);
          const pw = Math.max(0.52, w * (1.15 - s * 0.14));
          const col = s === 4 ? 0xffffff : s % 2 === 0 ? 0xf8fafc : 0xe2e8f0;
          b.box(dx * r, py, -0.3 + dz * r, pw, h * 0.24, pw, col);
        }
        // Glowing skylight window tip at each petal summit
        const tipR = 1.9 + 4 * 0.68;
        b.box(dx * tipR, 2.6 + 4.35 * (h * 0.19), -0.3 + dz * tipR, 0.55, 0.28, 0.55, 0xbae6fd, {
          emissive: 0x38bdf8,
          emissiveIntensity: 0.6,
        });
      }
      return true;
    }

    case 'sg9clarkequay': {
      // Glowing Singapore River curve in foreground
      b.box(0, 0, 3.6, 13.4, 0.55, 4.8, 0x0284c7);
      b.box(0, 0.5, 3.8, 12.8, 0.14, 4.0, 0x38bdf8, { opacity: 0.72 });
      // Traditional timber Singapore River bumboat gliding past the quay
      b.box(-1.8, 0.62, 4.2, 2.8, 0.42, 1.05, 0x78350f);
      b.box(-1.8, 1.04, 4.2, 1.7, 0.5, 0.85, 0xfef3c7);
      b.box(-1.8, 1.54, 4.2, 1.9, 0.18, 0.95, 0xdc2626);
      b.box(-0.5, 1.25, 4.2, 0.2, 0.2, 0.2, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 1.0 }); // Lantern
      // Riverfront stone quay embankment & dining promenade
      b.box(0, 0, -2.0, 13.4, 1.1, 6.6, 0x94a3b8);
      b.box(0, 1.1, -2.0, 13.0, 0.22, 6.2, 0xe2e8f0);
      // Row of 5 vibrant pastel 19th-century Straits shophouses & spice godowns!
      const shophouses: [number, number, number, number][] = [
        [-4.8, 0xfb7185, 0x1e293b, 3.5], // Coral pink
        [-2.4, 0x2dd4bf, 0x0f766e, 3.8], // Turquoise
        [0.0, 0xfde047, 0x92400e, 3.6], // Lemon yellow
        [2.4, 0x818cf8, 0x312e81, 3.9], // Periwinkle
        [4.8, 0x4ade80, 0x166534, 3.5], // Mint green
      ];
      for (const [sx, wallCol, shutterCol, sh] of shophouses) {
        b.box(sx, 1.32, -2.8, 2.25, sh, 3.2, wallCol);
        // Pitched terracotta barrel-tile roof
        b.box(sx, 1.32 + sh, -2.8, 2.38, 0.55, 3.45, 0xb91c1c);
        b.box(sx, 1.87 + sh, -2.8, 2.2, 0.45, 2.2, 0x991b1b);
        b.box(sx, 2.32 + sh, -2.8, 2.1, 0.32, 1.05, 0x7f1d1d);
        // Arched ground five-foot-way colonnade & upper louvered wooden shutters
        b.box(sx - 0.52, 1.55, -1.16, 0.62, 1.05, 0.14, 0x1c1917);
        b.box(sx + 0.52, 1.55, -1.16, 0.62, 1.05, 0.14, 0x1c1917);
        b.box(sx - 0.55, 3.05, -1.16, 0.55, 1.05, 0.16, shutterCol);
        b.box(sx + 0.55, 3.05, -1.16, 0.55, 1.05, 0.16, shutterCol);
        // Warm glowing ground-floor cafe signage
        b.box(sx, 2.68, -1.14, 1.7, 0.24, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Iconic glowing translucent ETFE "Angel-Wing" pneumatic climatic canopies shading the promenade!
      for (const [cx, cz, glowCol] of [
        [-3.2, 0.2, 0x38bdf8],
        [0.0, 0.4, 0xf472b6],
        [3.2, 0.2, 0x22d3ee],
      ]) {
        b.box(cx, 1.32, cz, 0.26, 4.6, 0.26, 0xcbd5e1); // Central steel mast
        b.box(cx, 5.65, cz, 3.0, 0.38, 2.8, 0xe0f2fe, { emissive: glowCol, emissiveIntensity: 0.55, opacity: 0.72 });
        b.box(cx, 6.03, cz, 2.1, 0.3, 1.9, 0xf0f9ff, { emissive: glowCol, emissiveIntensity: 0.7, opacity: 0.78 });
        b.box(cx, 6.33, cz, 1.0, 0.22, 0.9, 0xffffff, { emissive: glowCol, emissiveIntensity: 0.85, opacity: 0.85 });
      }
      return true;
    }

    case 'sg9sultanmosque': {
      // Bussorah Street paved heritage pedestrian plaza
      b.box(0, 0, 0, 13.4, 0.65, 12.4, 0xd6d3d1);
      b.box(0, 0.62, 3.6, 4.6, 0.12, 5.0, 0xe7e5e4); // Central pedestrian walkway
      // Royal palm trees lining Bussorah Street approach
      for (const px of [-3.5, 3.5]) {
        for (const pz of [2.5, 4.8]) {
          b.box(px, 0.65, pz, 0.34, 3.1, 0.34, 0x78350f);
          b.box(px, 3.75, pz, 1.65, 0.45, 1.65, 0x16a34a);
          b.box(px, 4.2, pz, 0.95, 0.35, 0.95, 0x22c55e);
        }
      }
      // Grand cream-and-ivory Indo-Saracenic prayer hall & arched colonnade
      const cream = 0xfef3c7;
      const ivory = 0xfffbeb;
      const gold = 0xf59e0b;
      const darkGlass = 0x1e293b;
      b.box(0, 0.65, -1.3, 9.6, 3.9, 6.2, cream);
      b.box(0, 4.55, -1.3, 10.0, 0.45, 6.6, ivory); // Ornate parapet cornice
      // Pointed Indo-Saracenic facade arches
      for (const ax of [-3.0, -1.5, 0.0, 1.5, 3.0]) {
        b.box(ax, 1.15, 1.82, 0.85, 2.35, 0.18, 0x334155);
        b.box(ax, 3.5, 1.82, 0.55, 0.42, 0.18, 0x334155);
      }
      // Central grand entry portico & stepped stairs
      b.box(0, 0.65, 2.3, 3.2, 0.55, 1.2, 0xe7e5e4);
      b.box(0, 1.2, 1.95, 2.8, 3.6, 0.65, ivory);
      b.box(0, 1.2, 2.28, 1.4, 2.6, 0.16, 0x1e293b);
      // Four soaring corner minarets with onion finials
      for (const [mx, mz] of [
        [-4.55, 1.65],
        [4.55, 1.65],
        [-4.55, -4.15],
        [4.55, -4.15],
      ]) {
        b.box(mx, 0.65, mz, 1.05, 7.6, 1.05, ivory);
        b.box(mx, 5.2, mz, 1.32, 0.35, 1.32, cream); // Balcony 1
        b.box(mx, 7.6, mz, 1.25, 0.35, 1.25, cream); // Balcony 2
        b.box(mx, 8.25, mz, 0.85, 0.9, 0.85, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
        b.box(mx, 9.15, mz, 0.22, 0.95, 0.22, 0xfef08a);
      }
      // COLOSSAL TWIN GOLDEN ONION DOMES ringed with iconic dark glass bottle-end mosaics!
      for (const [dx, dz, scale] of [
        [0.0, -0.5, 1.0],
        [0.0, -3.1, 0.82],
      ]) {
        // Drum base + iconic dark glass bottle-end ring
        b.box(dx, 5.0, dz, 3.6 * scale, 0.95, 3.6 * scale, ivory);
        b.box(dx, 5.95, dz, 3.85 * scale, 0.36, 3.85 * scale, darkGlass);
        // Bulging golden onion dome tiers
        b.box(dx, 6.31, dz, 4.15 * scale, 0.95 * scale, 4.15 * scale, gold, {
          emissive: 0xd97706,
          emissiveIntensity: 0.35,
        });
        b.box(dx, 6.31 + 0.95 * scale, dz, 3.65 * scale, 0.85 * scale, 3.65 * scale, 0xfbbf24, {
          emissive: 0xd97706,
          emissiveIntensity: 0.4,
        });
        b.box(dx, 6.31 + 1.8 * scale, dz, 2.65 * scale, 0.72 * scale, 2.65 * scale, gold, {
          emissive: 0xd97706,
          emissiveIntensity: 0.4,
        });
        b.box(dx, 6.31 + 2.52 * scale, dz, 1.55 * scale, 0.62 * scale, 1.55 * scale, 0xfde047, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.5,
        });
        b.box(dx, 6.31 + 3.14 * scale, dz, 0.24, 1.25 * scale, 0.24, 0xfef08a, {
          emissive: 0xfbbf24,
          emissiveIntensity: 0.6,
        });
      }
      return true;
    }

    case 'sg9sriveeramakaliamman': {
      // Serangoon Road sacred courtyard plinth
      b.box(0, 0, 0, 13.0, 0.65, 12.2, 0xe7e5e4);
      // Iconic red-and-white vertical striped South Indian temple compound walls
      for (let i = -5; i <= 5; i++) {
        const col = Math.abs(i) % 2 === 0 ? 0xf8fafc : 0xdc2626;
        b.box(i * 1.08, 0.65, 3.6, 1.08, 2.0, 0.48, col);
        b.box(i * 1.08, 0.65, -4.6, 1.08, 2.0, 0.48, col);
      }
      b.box(-5.6, 0.65, -0.5, 0.55, 2.0, 8.6, 0xf8fafc);
      b.box(5.6, 0.65, -0.5, 0.55, 2.0, 8.6, 0xf8fafc);
      // TOWERING POLYCHROME FIVE-TIERED DRAVIDIAN GOPURAM GATEWAY!
      b.box(-1.85, 0.65, 2.7, 1.7, 2.9, 2.2, 0xfef3c7);
      b.box(1.85, 0.65, 2.7, 1.7, 2.9, 2.2, 0xfef3c7);
      b.box(0, 3.1, 2.7, 5.4, 0.65, 2.4, 0xdc2626);
      // Central dark sacred portal beneath gopuram
      b.box(0, 0.65, 2.7, 2.0, 2.45, 1.9, 0x1c1917);
      // Five kaleidoscope tiers packed with brightly painted deity sculptures
      const tierColors: [number, number, number][] = [
        [0x2563eb, 0xf59e0b, 0xdc2626],
        [0x16a34a, 0xec4899, 0xfbbf24],
        [0x9333ea, 0x0ea5e9, 0xef4444],
        [0xea580c, 0x22c55e, 0xfde047],
        [0x0284c7, 0xdc2626, 0xf59e0b],
      ];
      for (let t = 0; t < 5; t++) {
        const w = 5.1 - t * 0.72;
        const d = 2.25 - t * 0.26;
        const ty = 3.75 + t * 1.08;
        const [c1, c2, c3] = tierColors[t];
        b.box(0, ty, 2.7, w, 0.75, d, c1);
        b.box(0, ty + 0.75, 2.7, w + 0.2, 0.33, d + 0.16, c2);
        // Sculpted colorful deity niches across front face
        const count = Math.max(3, 6 - t);
        for (let k = 0; k < count; k++) {
          const kx = -w * 0.36 + (k / (count - 1)) * (w * 0.72);
          b.box(kx, ty + 0.12, 2.7 + d * 0.5 + 0.08, 0.38, 0.55, 0.18, k % 2 === 0 ? c3 : 0xfef08a);
        }
      }
      // Barrel-vaulted shala roof & 7 gleaming golden kalasam urn finials
      b.box(0, 9.15, 2.7, 2.15, 0.85, 1.1, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      for (let k = -3; k <= 3; k++) {
        b.box(k * 0.3, 10.0, 2.7, 0.18, 0.55, 0.18, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // Inner Mandapa Hall & Kali Sanctum Vimana tower behind the courtyard
      b.box(0, 0.65, -1.8, 6.2, 2.7, 4.4, 0xfef3c7);
      b.box(0, 3.35, -1.8, 6.5, 0.4, 4.7, 0x0284c7);
      b.box(0, 3.75, -2.5, 2.8, 1.1, 2.6, 0xec4899);
      b.box(0, 4.85, -2.5, 2.0, 0.95, 1.9, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(0, 5.8, -2.5, 1.15, 0.85, 1.15, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(0, 6.65, -2.5, 0.25, 0.75, 0.25, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'sg9hendersonwaves': {
      // Steep forested Southern Ridges valley slopes & Henderson Road cutting below
      b.box(0, 0, 0, 13.6, 0.55, 11.4, 0x334155); // Henderson Road asphalt floor
      b.box(0, 0.52, 0, 13.4, 0.08, 0.24, 0xfef08a); // Road centerline
      // Mount Faber (left) & Telok Blangah Hill (right) emerald rainforest slopes
      b.box(-5.6, 0.55, 0, 2.8, 3.8, 10.4, 0x166534);
      b.box(-4.8, 4.35, 0, 1.8, 1.1, 8.6, 0x15803d);
      b.box(5.6, 0.55, 0, 2.8, 3.8, 10.4, 0x166534);
      b.box(4.8, 4.35, 0, 1.8, 1.1, 8.6, 0x15803d);
      // Tropical rainforest trees flanking the valley floor
      for (const [tx, tz] of [
        [-4.2, 3.4],
        [-3.8, -3.5],
        [4.2, 3.5],
        [3.8, -3.4],
        [0.0, -3.8],
        [-1.8, 3.9],
        [2.0, 3.8],
      ]) {
        b.box(tx, 0.55, tz, 0.38, 2.3, 0.38, 0x78350f);
        b.box(tx, 2.85, tz, 1.75, 1.05, 1.75, 0x15803d);
        b.box(tx, 3.8, tz, 1.15, 0.6, 1.15, 0x22c55e);
      }
      // Slender concrete valley piers lifting the bridge 36 m above Henderson Road
      for (const px of [-3.4, 0.0, 3.4]) {
        b.box(px, 0.55, -0.55, 0.72, 4.7, 0.65, 0x94a3b8);
        b.box(px, 0.55, 0.55, 0.72, 4.7, 0.65, 0x94a3b8);
        b.box(px, 4.85, 0, 0.95, 0.45, 2.1, 0xcbd5e1);
      }
      // Golden Balau Hardwood pedestrian sky-deck spanning ridge to ridge
      b.box(0, 5.25, 0, 13.4, 0.4, 2.3, 0xb45309);
      b.box(0, 5.65, 0, 13.4, 0.14, 1.9, 0xd97706);
      // SEVEN ICONIC UNDULATING SCULPTURAL TIMBER-AND-STEEL WAVE RIBS!
      for (let i = 0; i < 28; i++) {
        const x = -6.2 + i * 0.46;
        const phase = (i / 27) * Math.PI * 3.5;
        const wave = Math.sin(phase);
        const ribH = 1.65 + Math.abs(wave) * 1.45;
        if (wave >= 0) {
          // Over-deck curved shell alcove rib
          b.box(x, 5.75, -1.02, 0.34, ribH * 0.85, 0.24, 0xd97706);
          b.box(x, 5.75, 1.02, 0.34, ribH * 0.45, 0.24, 0xb45309);
          b.box(x, 5.75 + ribH * 0.78, -0.25, 0.34, 0.28, 1.75, 0xf59e0b);
          // Warm amber LED evening glow tucked inside the timber rib
          b.box(x, 5.75 + ribH * 0.65, -0.25, 0.24, 0.14, 1.2, 0xfef08a, {
            emissive: 0xf59e0b,
            emissiveIntensity: 0.85,
          });
        } else {
          // Under-deck counter-sweeping sculptural rib & glowing guardrail
          b.box(x, 5.25 - ribH * 0.6, 0, 0.34, ribH * 0.6, 1.95, 0x92400e);
          b.box(x, 5.78, 1.0, 0.34, 0.7, 0.22, 0xd97706);
          b.box(x, 5.78, -1.0, 0.34, 0.7, 0.22, 0xd97706);
        }
      }
      return true;
    }

    case 'sg9botanicorchid': {
      // Lush emerald terraced lawns of Singapore Botanic Gardens
      b.box(0, 0, 0, 13.4, 0.75, 12.2, 0x15803d);
      b.box(0, 0.75, -0.8, 10.8, 0.45, 8.6, 0x16a34a);
      // Tranquil Swan / Orchid reflecting pool in front-left
      b.box(-3.6, 0.68, 3.6, 4.4, 0.22, 3.4, 0x0ea5e9, { opacity: 0.78 });
      b.box(-3.6, 0.88, 3.6, 0.5, 0.35, 0.35, 0xffffff); // White swan
      // Crisp White Octagonal Colonial Heritage Bandstand Pavilion!
      b.box(0, 1.2, -1.4, 4.8, 0.55, 4.8, 0xf8fafc); // Raised white plinth
      b.box(0, 1.2, 1.15, 1.8, 0.35, 0.7, 0xe2e8f0); // Entry steps
      // Eight slender white colonial columns
      for (const [cx, cz] of [
        [-1.9, -3.3],
        [0.0, -3.5],
        [1.9, -3.3],
        [2.1, -1.4],
        [1.9, 0.5],
        [0.0, 0.7],
        [-1.9, 0.5],
        [-2.1, -1.4],
      ]) {
        b.box(cx, 1.75, cz, 0.32, 3.2, 0.32, 0xffffff);
      }
      // Tiered white-and-slate octagonal cupola roof
      b.box(0, 4.95, -1.4, 5.4, 0.48, 5.4, 0xf8fafc);
      b.box(0, 5.43, -1.4, 4.2, 0.7, 4.2, 0x475569);
      b.box(0, 6.13, -1.4, 2.7, 0.65, 2.7, 0x334155);
      b.box(0, 6.78, -1.4, 1.3, 0.55, 1.3, 0xf8fafc);
      b.box(0, 7.33, -1.4, 0.24, 0.9, 0.24, 0xfbbf24);
      // Mist-cooled Tropical Montane Glass Orchid Conservatory on right
      b.box(4.4, 1.2, -1.6, 3.0, 2.6, 4.2, 0xbae6fd, { opacity: 0.65 });
      b.box(4.4, 3.8, -1.6, 2.2, 0.85, 3.4, 0x7dd3fc, { opacity: 0.72 });
      b.box(4.4, 1.3, -1.6, 2.2, 1.4, 3.2, 0x16a34a); // Lush plants inside glasshouse
      // Iconic Arched Orchid Promenade bursting with violet, magenta, & golden hybrids!
      const orchidCols = [0xc026d3, 0xa855f7, 0xf472b6, 0xfbbf24, 0xffffff];
      for (let a = 0; a < 3; a++) {
        const az = 2.0 + a * 1.45;
        b.box(0.6, 1.0, az, 0.24, 2.4, 0.24, 0x15803d);
        b.box(3.4, 1.0, az, 0.24, 2.4, 0.24, 0x15803d);
        b.box(2.0, 3.3, az, 3.1, 0.42, 0.42, 0x22c55e);
        for (let f = 0; f < 5; f++) {
          b.box(0.8 + f * 0.6, 3.52, az, 0.36, 0.34, 0.38, orchidCols[(a + f) % orchidCols.length], {
            emissive: orchidCols[(a + f) % orchidCols.length],
            emissiveIntensity: 0.3,
          });
        }
      }
      // Flowering foreground orchid beds & towering royal palms
      for (const [ox, oz, col] of [
        [-4.8, -2.5, 0xa855f7],
        [-4.2, -0.5, 0xf472b6],
        [-3.8, 0.8, 0xfbbf24],
        [4.5, 2.4, 0xc026d3],
        [4.8, 4.2, 0xf472b6],
      ]) {
        b.box(ox, 1.1, oz, 1.1, 0.48, 1.0, 0x166534);
        b.box(ox, 1.58, oz, 0.85, 0.32, 0.78, col, { emissive: col, emissiveIntensity: 0.25 });
      }
      for (const [px, pz] of [
        [-5.2, -4.4],
        [5.2, -4.6],
      ]) {
        b.box(px, 0.75, pz, 0.36, 4.4, 0.36, 0x78350f);
        b.box(px, 5.15, pz, 2.1, 0.55, 2.1, 0x16a34a);
      }
      return true;
    }

    case 'sg9macritchietreetop': {
      // Deep Central Catchment primary rainforest valley floor & reservoir shimmer
      b.box(0, 0, 0, 13.6, 0.55, 12.2, 0x14532d);
      b.box(0, 0.52, -4.4, 12.6, 0.14, 2.4, 0x0284c7, { opacity: 0.78 }); // Upper Peirce Reservoir glimpse
      // Twin opposing rainforest ridges (Bukit Peirce left, Bukit Kalang right)
      b.box(-5.5, 0.55, 0, 2.9, 3.6, 10.6, 0x166534);
      b.box(5.5, 0.55, 0, 2.9, 3.6, 10.6, 0x166534);
      // Giant primary dipterocarp rainforest canopy filling the valley beneath the bridge!
      const trees: [number, number, number, number][] = [
        [-3.2, 2.8, 3.4, 2.3],
        [-1.8, -1.8, 3.8, 2.5],
        [-0.4, 2.6, 3.6, 2.4],
        [1.2, -2.2, 4.0, 2.6],
        [2.5, 2.9, 3.5, 2.3],
        [0.0, 0.2, 3.1, 2.2],
        [-2.6, -2.8, 3.3, 2.1],
        [3.2, -1.6, 3.5, 2.2],
      ];
      for (const [tx, tz, th, cw] of trees) {
        b.box(tx, 0.55, tz, 0.42, th, 0.42, 0x78350f);
        b.box(tx, 0.55 + th, tz, cw, 1.15, cw, 0x15803d);
        b.box(tx, 1.55 + th, tz, cw * 0.72, 0.75, cw * 0.72, 0x22c55e);
      }
      // Twin Ridge-Top Steel A-Frame Suspension Pylons (zero valley towers!)
      for (const px of [-4.9, 4.9]) {
        b.box(px, 4.15, -0.85, 0.36, 4.5, 0.36, 0x64748b);
        b.box(px, 4.15, 0.85, 0.36, 4.5, 0.36, 0x64748b);
        b.box(px, 8.35, 0, 0.42, 0.42, 2.05, 0x94a3b8); // Crossbeam
        b.box(px, 6.2, 0, 0.32, 0.32, 1.9, 0x94a3b8);
        // Anchoring backstay cables down into each hill
        const dir = px < 0 ? -1 : 1;
        for (let s = 1; s <= 4; s++) {
          b.box(px + dir * s * 0.42, 8.3 - s * 1.0, -0.85, 0.14, 0.22, 0.14, 0xcbd5e1);
          b.box(px + dir * s * 0.42, 8.3 - s * 1.0, 0.85, 0.14, 0.22, 0.14, 0xcbd5e1);
        }
      }
      // 250 m Free-Span Canopy Suspension Deck & Sweeping Catenary Cables!
      for (let i = -9; i <= 9; i++) {
        const x = i * 0.52;
        const norm = x / 4.9;
        const deckY = 5.25 + norm * norm * 0.35; // Subtle gentle suspension sag
        const cableY = 6.15 + norm * norm * 2.25; // Sweeping catenary main cables
        // Narrow single-file wooden canopy walkway & side wire safety mesh
        b.box(x, deckY, 0, 0.5, 0.22, 1.15, 0xb45309);
        b.box(x, deckY + 0.22, -0.58, 0.5, 0.62, 0.1, 0x94a3b8, { opacity: 0.65 });
        b.box(x, deckY + 0.22, 0.58, 0.5, 0.62, 0.1, 0x94a3b8, { opacity: 0.65 });
        // Main cables left & right
        b.box(x, cableY, -0.85, 0.54, 0.18, 0.18, 0xe2e8f0);
        b.box(x, cableY, 0.85, 0.54, 0.18, 0.18, 0xe2e8f0);
        // Vertical suspender rods connecting cable to deck
        if (Math.abs(i) % 2 === 1 && Math.abs(i) < 9) {
          const rodH = Math.max(0.4, cableY - (deckY + 0.22));
          b.box(x, deckY + 0.22, -0.78, 0.1, rodH, 0.1, 0xcbd5e1);
          b.box(x, deckY + 0.22, 0.78, 0.1, rodH, 0.1, 0xcbd5e1);
        }
      }
      return true;
    }

    case 'sg9chekjawa': {
      // Intertidal Johor Strait turquoise shallows & mudflat shoreline
      b.box(0, 0, 2.2, 13.4, 0.5, 7.8, 0x0d9488);
      b.box(0, 0.46, 2.8, 12.8, 0.14, 6.2, 0x2dd4bf, { opacity: 0.72 });
      // Rocky Pulau Ubin coastal headland on back-left
      b.box(-2.4, 0, -3.2, 8.6, 1.1, 4.6, 0x166534);
      b.box(3.6, 0, -2.8, 5.2, 0.85, 4.8, 0x15803d);
      // 1930s Tudor-Style House No. 1 Visitor Centre Bungalow on left shore!
      b.box(-3.6, 1.1, -2.5, 3.6, 2.2, 2.8, 0xf8fafc); // White plaster walls
      // Classic Tudor dark-timber half-timbering framing
      b.box(-3.6, 2.15, -1.08, 3.65, 0.2, 0.12, 0x451a03);
      for (const tx of [-5.2, -3.6, -2.0]) {
        b.box(tx, 1.1, -1.08, 0.22, 2.2, 0.14, 0x451a03);
      }
      b.box(-3.6, 1.25, -1.08, 0.9, 1.25, 0.14, 0x78350f); // Wooden veranda door
      // Pitched terracotta-red bungalow roof & famous brick Tudor chimney
      b.box(-3.6, 3.3, -2.5, 4.1, 0.55, 3.3, 0xb91c1c);
      b.box(-3.6, 3.85, -2.5, 3.1, 0.55, 2.2, 0x991b1b);
      b.box(-3.6, 4.4, -2.5, 1.9, 0.45, 1.1, 0x7f1d1d);
      b.box(-4.8, 3.8, -3.1, 0.55, 1.85, 0.55, 0x991b1b); // Chimney
      // Towering 20 m Rustic Timber JEJAWI CANOPY VIEWING TOWER on right!
      b.box(4.2, 0.85, -2.4, 2.2, 0.35, 2.2, 0x78350f);
      for (const [cx, cz] of [
        [3.35, -3.25],
        [5.05, -3.25],
        [3.35, -1.55],
        [5.05, -1.55],
      ]) {
        b.box(cx, 1.2, cz, 0.28, 6.2, 0.28, 0x78350f);
      }
      for (const py of [2.8, 4.6, 6.4]) {
        b.box(4.2, py, -2.4, 2.25, 0.26, 2.25, 0x92400e); // Observation decks
      }
      b.box(4.2, 7.4, -2.4, 2.75, 0.45, 2.75, 0x78350f); // Sloped timber lookout roof
      b.box(4.2, 7.85, -2.4, 1.65, 0.38, 1.65, 0x92400e);
      // Stilted Chek Jawa Kampong Mangrove Boardwalk curving out over turquoise intertidal flats!
      const boardwalk: [number, number][] = [
        [-3.6, 0.0],
        [-3.6, 1.3],
        [-2.8, 2.6],
        [-1.4, 3.4],
        [0.2, 3.8],
        [1.8, 3.4],
        [3.1, 2.4],
        [3.8, 1.0],
        [4.1, -0.4],
      ];
      for (const [bx, bz] of boardwalk) {
        b.box(bx, 0.35, bz, 0.22, 1.15, 0.22, 0x78350f); // Wooden stilt piling
        b.box(bx, 1.4, bz, 1.45, 0.22, 1.45, 0xb45309); // Weathered boardwalk planks
      }
      // Intertidal coastal shelter pavilion at the outer tip of the boardwalk
      b.box(0.2, 1.62, 3.8, 2.0, 0.2, 2.0, 0xd97706);
      b.box(-0.6, 1.82, 3.0, 0.18, 1.5, 0.18, 0x78350f);
      b.box(1.0, 1.82, 3.0, 0.18, 1.5, 0.18, 0x78350f);
      b.box(-0.6, 1.82, 4.6, 0.18, 1.5, 0.18, 0x78350f);
      b.box(1.0, 1.82, 4.6, 0.18, 1.5, 0.18, 0x78350f);
      b.box(0.2, 3.3, 3.8, 2.4, 0.38, 2.4, 0x92400e);
      // Coastal mangrove groves on prop roots
      for (const [mx, mz] of [
        [-0.4, -0.6],
        [1.6, 0.2],
        [-4.8, 2.5],
        [5.0, 2.0],
      ]) {
        b.box(mx, 0.5, mz, 0.45, 1.2, 0.45, 0x78350f);
        b.box(mx, 1.6, mz, 1.8, 1.0, 1.8, 0x15803d);
        b.box(mx, 2.5, mz, 1.15, 0.55, 1.15, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // 🇶🇦 QATAR (+8)
    // ==========================================
    case 'qa9alzubarahfort': {
      // Sun-baked Al Shamal golden desert plain & UNESCO archaeological pearl-town wall ruins
      b.box(0, 0, 0, 13.4, 0.65, 12.4, 0xe7c697);
      b.box(0, 0.65, 0, 12.6, 0.16, 11.4, 0xf3d8ad);
      // Low excavated archaeological coral-stone ruins of 18th-century Al Zubarah outside
      b.box(-4.8, 0.81, 4.2, 2.6, 0.55, 0.42, 0xd6c3a5);
      b.box(-5.6, 0.81, 3.2, 0.42, 0.55, 2.0, 0xd6c3a5);
      b.box(4.8, 0.81, -4.4, 2.4, 0.55, 0.42, 0xd6c3a5);
      // AL ZUBARAH FORT — Battered cream-ochre coral-limestone perimeter walls!
      const wall = 0xf5deb3;
      const shade = 0xe5c898;
      // Outer battered square fortress walls
      b.box(0, 0.81, 3.2, 7.6, 2.9, 1.1, wall); // Front wall
      b.box(0, 0.81, -3.2, 7.6, 2.9, 1.1, wall); // Rear wall
      b.box(-3.2, 0.81, 0, 1.1, 2.9, 7.2, shade); // Left wall
      b.box(3.2, 0.81, 0, 1.1, 2.9, 7.2, shade); // Right wall
      // Serrated triangular Qatari battlements (merlons) along top of all 4 walls
      for (let i = -3; i <= 3; i++) {
        b.box(i * 0.95, 3.71, 3.52, 0.46, 0.48, 0.34, wall);
        b.box(i * 0.95, 3.71, -3.52, 0.46, 0.48, 0.34, wall);
        b.box(-3.52, 3.71, i * 0.95, 0.34, 0.48, 0.46, shade);
        b.box(3.52, 3.71, i * 0.95, 0.34, 0.48, 0.46, shade);
      }
      // Iconic Heavy Timber Main Gate Portal
      b.box(0, 0.81, 3.55, 1.75, 2.25, 0.55, 0x78350f);
      b.box(0, 3.06, 3.55, 2.15, 0.45, 0.65, 0xd6b585);
      // Inner shaded courtyard arcades & central stone well
      b.box(0, 0.81, 0, 5.2, 0.16, 5.2, 0xe7d3b0);
      b.box(0, 0.97, -1.9, 4.4, 1.75, 1.2, 0xd6b585);
      b.box(0, 0.97, 0.3, 1.0, 0.65, 1.0, 0xbfa074); // Central fortress well
      // THREE ICONIC CIRCULAR CORNER WATCHTOWERS (stepped octagonal-cylindrical voxel silhouette)
      for (const [tx, tz] of [
        [-3.6, 3.6],
        [3.6, 3.6],
        [-3.6, -3.6],
      ]) {
        b.box(tx, 0.81, tz, 2.45, 2.2, 2.45, wall);
        b.box(tx, 3.01, tz, 2.15, 2.1, 2.15, shade);
        b.box(tx, 5.11, tz, 2.35, 0.42, 2.35, wall); // Tower parapet ring
        b.box(tx, 5.53, tz, 1.9, 0.42, 1.9, shade);
        // Dark embrasure slits
        b.box(tx, 4.1, tz + (tz > 0 ? 1.1 : -1.1), 0.3, 0.55, 0.12, 0x451a03);
      }
      // ONE DISTINCTIVE RECTANGULAR CANNON BASTION TOWER (Northeast Corner!)
      b.box(3.75, 0.81, -3.75, 2.6, 4.5, 2.6, wall);
      b.box(3.75, 5.31, -3.75, 2.85, 0.45, 2.85, shade);
      for (const cx of [2.6, 3.75, 4.9]) {
        b.box(cx, 5.76, -4.95, 0.46, 0.45, 0.35, wall);
        b.box(cx, 5.76, -2.55, 0.46, 0.45, 0.35, wall);
      }
      return true;
    }

    case 'qa9kataraamphitheatre': {
      // Turquoise Arabian Gulf shoreline & sunlit Doha limestone plaza
      b.box(0, 0, 4.2, 13.4, 0.5, 3.8, 0x0284c7);
      b.box(0, 0.46, 4.4, 12.8, 0.14, 3.0, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 0, -1.6, 13.4, 0.9, 8.2, 0xf3e8d2);
      // LEFT: GRAND CLASSICAL 5,000-SEAT KATARA MARBLE AMPHITHEATRE!
      const marble = 0xf5f0e6;
      const warmMarble = 0xe7dcc8;
      // Circular stone orchestra floor facing the sea
      b.box(-2.4, 0.9, 0.6, 3.4, 0.2, 2.4, 0xe7e5e4);
      // Curved stepped amphitheatre seating tiers (5 concentric crescent arcs)
      for (let tier = 0; tier < 5; tier++) {
        const r = 1.9 + tier * 0.52;
        const y = 1.05 + tier * 0.58;
        for (let a = 0; a <= 10; a++) {
          const rad = Math.PI + (a / 10) * Math.PI; // Rear semicircle curve
          const px = -2.4 + Math.cos(rad) * r;
          const pz = 0.8 + Math.sin(rad) * r;
          b.box(px, y, pz, 0.75, 0.6, 0.75, tier % 2 === 0 ? marble : warmMarble);
        }
      }
      // Classical arched colonnade crown along the amphitheatre rim
      for (let a = 1; a <= 9; a++) {
        const rad = Math.PI + (a / 10) * Math.PI;
        const px = -2.4 + Math.cos(rad) * 4.15;
        const pz = 0.8 + Math.sin(rad) * 4.15;
        b.box(px, 3.95, pz, 0.36, 1.5, 0.36, marble);
        b.box(px, 5.45, pz, 0.82, 0.42, 0.65, warmMarble);
      }
      // RIGHT: BREATHTAKING KATARA BLUE MOSAIC MOSQUE (Turquoise, Cobalt & Gold!)
      const turq = 0x06b6d4;
      const cobalt = 0x1d4ed8;
      const gold = 0xf59e0b;
      b.box(3.5, 0.9, -1.5, 4.2, 3.1, 4.2, turq);
      // Vertical cobalt & gold Islamic tile mosaic bands
      for (const mx of [2.1, 3.5, 4.9]) {
        b.box(mx, 1.1, 0.62, 0.72, 2.7, 0.14, cobalt);
        b.box(mx, 2.2, 0.66, 0.4, 1.4, 0.12, gold, { emissive: 0xd97706, emissiveIntensity: 0.3 });
      }
      b.box(3.5, 4.0, -1.5, 4.5, 0.35, 4.5, gold, { emissive: 0xd97706, emissiveIntensity: 0.3 });
      // Shimmering turquoise-and-gold domed roof
      b.box(3.5, 4.35, -1.5, 3.1, 0.9, 3.1, cobalt);
      b.box(3.5, 5.25, -1.5, 2.3, 0.85, 2.3, turq, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      b.box(3.5, 6.1, -1.5, 1.3, 0.6, 1.3, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(3.5, 6.7, -1.5, 0.22, 0.95, 0.22, 0xfef08a);
      // Slender mosaic Blue Mosque minaret
      b.box(5.3, 0.9, 0.4, 0.95, 6.6, 0.95, turq);
      b.box(5.3, 5.1, 0.4, 1.25, 0.35, 1.25, gold);
      b.box(5.3, 7.5, 0.4, 0.65, 1.2, 0.65, cobalt);
      b.box(5.3, 8.7, 0.4, 0.18, 0.85, 0.18, 0xfde047);
      // Iconic perforated mud-ochre Katara Pigeon Tower behind the mosque
      b.box(5.1, 0.9, -4.1, 1.45, 4.4, 1.45, 0xc29b6d);
      b.box(5.1, 5.3, -4.1, 1.05, 1.3, 1.05, 0xb0895c);
      for (const py of [2.1, 3.1, 4.1, 5.0]) {
        b.box(5.1, py, -3.35, 1.75, 0.14, 0.36, 0x78350f); // Wooden pigeon perches
      }
      return true;
    }

    case 'qa9zekreetmonoliths': {
      // Vast stark Brouq Nature Reserve gypsum desert floor
      b.box(0, 0, 0, 13.6, 0.6, 12.2, 0xe7d9c4);
      b.box(0, 0.58, 0, 12.8, 0.14, 11.2, 0xf5ede0);
      // Wind-sculpted pale chalk-limestone Brouq mushroom mesas framing both sides!
      // Left limestone mesa plateau
      b.box(-5.2, 0.72, -3.4, 3.2, 1.4, 3.8, 0xd6c7b2);
      b.box(-5.3, 2.12, -3.5, 2.4, 1.15, 2.8, 0xe7dcc8);
      b.box(-5.3, 3.27, -3.5, 2.8, 0.65, 3.1, 0xf5efe6); // Flat wind-eroded mesa cap
      // Right wind-carved mushroom rock mesa
      b.box(5.1, 0.72, 3.2, 2.8, 1.35, 3.4, 0xd6c7b2);
      b.box(5.2, 2.07, 3.2, 1.8, 1.1, 2.2, 0xe7dcc8);
      b.box(5.2, 3.17, 3.2, 2.5, 0.65, 2.8, 0xf5efe6);
      // Distant low limestone ridge in rear
      b.box(3.8, 0.72, -4.4, 4.8, 1.8, 2.2, 0xd6c7b2);
      b.box(3.8, 2.52, -4.4, 4.2, 0.55, 1.8, 0xe7dcc8);
      // RICHARD SERRA'S EAST-WEST / WEST-EAST: FOUR 16.7 m WEATHERING CORTEN-STEEL MONOLITHS!
      // Precisely aligned along the desert corridor with matching summit elevation!
      const monolithPositions: [number, number, number][] = [
        [-4.5, 0.8, 0.72],
        [-1.5, 0.3, 0.72],
        [1.5, -0.2, 0.72],
        [4.5, -0.7, 0.72],
      ];
      for (const [mx, mz, my] of monolithPositions) {
        // Tall razor-sharp rust-patinated steel plate
        b.box(mx, my, mz, 0.42, 7.8, 2.6, 0x9a3412);
        // Subtle weathered burnt-sienna patina striations
        b.box(mx + 0.03, my + 2.2, mz, 0.44, 1.6, 2.56, 0xb45309);
        b.box(mx - 0.02, my + 5.2, mz, 0.44, 1.2, 2.56, 0x7c2d12);
        // Crisp dramatic desert shadow cast across the white gypsum floor
        b.box(mx + 1.1, 0.72, mz + 0.85, 2.2, 0.06, 2.3, 0xb8a892);
      }
      return true;
    }

    case 'qa9aspiretorch': {
      // Green Aspire Park landscaped circular plaza & reflecting pool
      b.box(0, 0, 0, 13.0, 0.65, 12.2, 0x15803d);
      b.box(0, 0.65, 0, 9.2, 0.25, 8.8, 0xe2e8f0);
      b.box(0, 0.86, 3.2, 5.4, 0.14, 2.0, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.4, opacity: 0.8 });
      // Low podium pavilion & palm clusters around Aspire Zone
      b.box(0, 0.9, 0, 5.2, 1.0, 5.2, 0xcbd5e1);
      for (const [px, pz] of [
        [-5.0, 3.8],
        [5.0, 3.8],
        [-5.0, -3.8],
        [5.0, -3.8],
      ]) {
        b.box(px, 0.65, pz, 0.32, 2.2, 0.32, 0x78350f);
        b.box(px, 2.85, pz, 1.45, 0.45, 1.45, 0x16a34a);
      }
      // THE TORCH DOHA — 300 m HYPERBOLOID HOURGLASS EXOSKELETON SKYSCRAPER!
      // Smoothly narrows to a sleek waist, then flares dramatically into the Games Torch Crown!
      const levels = 15;
      for (let i = 0; i < levels; i++) {
        const t = i / (levels - 1); // 0 bottom -> 1 top
        const waist = Math.abs(t - 0.56);
        const w = 1.85 + waist * waist * 4.4 + (t > 0.75 ? (t - 0.75) * 3.8 : 0);
        const y = 1.9 + i * 0.74;
        const isGlowBand = i % 3 === 1;
        b.box(0, y, 0, w, 0.72, w, i % 2 === 0 ? 0x334155 : 0x475569);
        // Sculptural diagonal steel-mesh LED exoskeleton ribbons
        b.box(
          0,
          y + 0.18,
          0,
          w + 0.16,
          0.22,
          w + 0.16,
          isGlowBand ? 0x38bdf8 : 0xf59e0b,
          {
            emissive: isGlowBand ? 0x0284c7 : 0xd97706,
            emissiveIntensity: 0.75,
          }
        );
      }
      // Iconic Cantilevered 19th-Floor Glass Sky Swimming Pool jutting from the waist!
      b.box(1.75, 5.3, 0, 1.85, 0.58, 1.35, 0x7dd3fc, {
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.55,
        opacity: 0.85,
      });
      b.box(1.75, 5.05, 0, 1.95, 0.25, 1.45, 0xe2e8f0);
      // 360-Degree Revolving Observatory & Flared Steel Lattice Cauldron Crown!
      b.box(0, 13.0, 0, 3.4, 0.75, 3.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
      b.box(0, 13.75, 0, 3.8, 0.45, 3.8, 0xe2e8f0);
      // Steel torch-crown struts framing the glowing Asian Games flame pinnacle
      b.corners(1.45, 14.2, 0.3, 1.9, 0.3, 0xcbd5e1);
      b.box(0, 14.3, 0, 1.4, 1.25, 1.4, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      b.box(0, 15.55, 0, 0.85, 1.0, 0.85, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 1.1 });
      return true;
    }

    case 'qa9purpleisland': {
      // Shimmering Al Khor turquoise tidal channels & sunlit mudflats
      b.box(0, 0, 0, 13.4, 0.48, 12.2, 0x0d9488);
      b.box(0, 0.44, 0, 12.8, 0.14, 11.4, 0x2dd4bf, { opacity: 0.75 });
      // Sandy mainland approach on front-left
      b.box(-4.8, 0.4, 4.0, 3.8, 0.65, 3.8, 0xe7c697);
      // PURPLE ISLAND (Jazirat Bin Ghannam) — Sculpted pale limestone knoll on back-right!
      b.box(3.4, 0.4, -2.6, 5.8, 0.95, 5.4, 0xe7c697);
      b.box(3.9, 1.35, -3.1, 4.2, 1.15, 3.8, 0xd6c3a5);
      b.box(4.2, 2.5, -3.3, 2.6, 0.95, 2.4, 0xe7dcc8);
      // Subtle Bronze Age Kassite purple-dye murex shell rock beds & coastal lavender tint
      b.box(2.0, 1.32, -1.6, 1.4, 0.25, 1.2, 0x9333ea, { opacity: 0.8 });
      b.box(4.9, 1.35, -1.0, 1.1, 0.22, 1.1, 0xa855f7, { opacity: 0.75 });
      // ICONIC LONG RUSTIC TIMBER MANGROVE FOOTBRIDGE winding across tidal channels!
      const bridgePts: [number, number][] = [
        [-4.2, 3.4],
        [-3.0, 2.7],
        [-1.8, 2.0],
        [-0.5, 1.4],
        [0.8, 0.9],
        [2.0, 0.2],
        [3.0, -0.7],
      ];
      for (let i = 0; i < bridgePts.length; i++) {
        const [bx, bz] = bridgePts[i];
        b.box(bx, 0.3, bz, 0.24, 1.2, 0.24, 0x78350f); // Wooden stilt pilings
        b.box(bx, 1.42, bz, 1.55, 0.22, 1.45, 0xb45309); // Timber deck
        // Low rustic timber handrails
        b.box(bx - 0.55, 1.64, bz + 0.55, 0.14, 0.62, 0.14, 0x92400e);
        b.box(bx + 0.55, 1.64, bz - 0.55, 0.14, 0.62, 0.14, 0x92400e);
      }
      // Emerald Arabian Avicennia Mangrove Groves lining both sides of the bridge!
      for (const [mx, mz, mw] of [
        [-3.6, -1.2, 2.2],
        [-1.6, -2.6, 2.4],
        [-0.4, 3.4, 2.1],
        [1.8, 3.6, 2.3],
        [4.2, 2.4, 2.0],
        [-4.2, 0.6, 1.8],
      ]) {
        b.box(mx, 0.45, mz, 0.5, 0.9, 0.5, 0x78350f);
        b.box(mx, 1.25, mz, mw, 0.95, mw, 0x15803d);
        b.box(mx, 2.05, mz, mw * 0.68, 0.55, mw * 0.68, 0x22c55e);
      }
      // Graceful pink greater flamingos wading in the tidal shallows
      for (const [fx, fz] of [
        [0.4, -2.2],
        [1.3, -2.8],
      ]) {
        b.box(fx, 0.55, fz, 0.12, 0.55, 0.12, 0xfb7185);
        b.box(fx, 1.05, fz, 0.32, 0.26, 0.45, 0xf472b6);
        b.box(fx, 1.31, fz + 0.15, 0.14, 0.4, 0.14, 0xf472b6);
      }
      return true;
    }

    case 'qa9bananaisland': {
      // Glowing aquamarine Doha Coast Arabian Gulf waters
      b.box(0, 0, 0, 13.6, 0.5, 12.4, 0x0284c7);
      b.box(0, 0.46, 0, 13.0, 0.16, 11.6, 0x22d3ee, { opacity: 0.78 });
      // ICONIC GOLDEN CRESCENT ("BANANA") SAND ISLAND curving across left & back!
      const crescent: [number, number, number][] = [
        [-4.8, 2.8, 2.4],
        [-4.6, 0.6, 2.8],
        [-3.8, -1.6, 3.0],
        [-2.0, -3.2, 3.0],
        [0.4, -4.0, 2.8],
        [2.8, -3.6, 2.5],
        [4.6, -2.4, 2.1],
      ];
      for (const [cx, cz, cw] of crescent) {
        b.box(cx, 0.45, cz, cw, 0.52, cw, 0xfef3c7);
        b.box(cx, 0.97, cz, cw * 0.72, 0.24, cw * 0.72, 0x16a34a); // Lush island greenery
      }
      // Swaying coastal date palms along the golden crescent beach
      for (const [px, pz] of [
        [-4.5, 1.2],
        [-3.6, -1.8],
        [-1.2, -3.5],
        [1.8, -3.7],
        [4.2, -2.4],
      ]) {
        b.box(px, 1.15, pz, 0.28, 2.3, 0.28, 0x78350f);
        b.box(px, 3.45, pz, 1.45, 0.42, 1.45, 0x16a34a);
        b.box(px, 3.85, pz, 0.85, 0.28, 0.85, 0x22c55e);
      }
      // Curved Overwater Timber Jetty fanning into the turquoise lagoon with 5 Overwater Villas!
      const villas: [number, number][] = [
        [-0.4, 0.2],
        [1.4, -0.3],
        [3.1, 0.5],
        [4.0, 2.2],
        [2.6, 3.6],
      ];
      for (let i = 0; i < villas.length; i++) {
        const [vx, vz] = villas[i];
        // Stilted timber deck + glowing private plunge pool
        b.box(vx, 0.4, vz, 1.85, 0.55, 1.85, 0x92400e);
        b.box(vx, 0.95, vz, 1.65, 0.14, 1.65, 0xd97706);
        b.box(vx + 0.45, 1.0, vz + 0.45, 0.65, 0.14, 0.65, 0x38bdf8, {
          emissive: 0x0ea5e9,
          emissiveIntensity: 0.55,
        });
        // Arabian-accented white villa pavilion with warm curved thatch-cream roof
        b.box(vx - 0.15, 1.09, vz - 0.15, 1.15, 0.95, 1.15, 0xf8fafc);
        b.box(vx - 0.15, 2.04, vz - 0.15, 1.42, 0.36, 1.42, 0xf5deb3);
        b.box(vx - 0.15, 2.4, vz - 0.15, 0.92, 0.28, 0.92, 0xe7c697);
        // Connecting wooden walkway pier segment
        if (i < villas.length - 1) {
          const [nx, nz] = villas[i + 1];
          b.box((vx + nx) * 0.5, 0.72, (vz + nz) * 0.5, 0.75, 0.18, 0.75, 0xb45309);
        }
      }
      // Connecting pier to island shore
      b.box(-1.6, 0.72, -1.2, 1.8, 0.18, 0.65, 0xb45309);
      // Sleek white luxury catamaran arriving in the calm lagoon
      b.box(-2.4, 0.58, 3.8, 2.3, 0.36, 0.36, 0xffffff);
      b.box(-2.4, 0.58, 4.6, 2.3, 0.36, 0.36, 0xffffff);
      b.box(-2.4, 0.94, 4.2, 1.9, 0.42, 1.15, 0xf8fafc);
      b.box(-2.1, 1.36, 4.2, 1.1, 0.34, 0.85, 0x38bdf8);
      return true;
    }

    case 'qa9althakira': {
      // Glassy turquoise Al Thakira coastal lagoon & desert shore edge
      b.box(0, 0, 0, 13.6, 0.48, 12.2, 0x0e7490);
      b.box(0, 0.44, 0, 13.0, 0.15, 11.4, 0x22d3ee, { opacity: 0.78 });
      // Arid pale Qatari desert edge contrasting with emerald mangroves in back-left
      b.box(-4.6, 0.42, -4.4, 4.2, 0.78, 3.2, 0xe7c697);
      b.box(-5.2, 1.2, -4.8, 2.6, 0.62, 2.0, 0xd6c3a5);
      // Winding white tidal sandbars framing the kayaking lagoon channel
      b.box(3.8, 0.48, 3.6, 4.2, 0.24, 2.8, 0xfef3c7);
      b.box(-3.6, 0.48, 3.4, 3.6, 0.22, 2.6, 0xfef3c7);
      // LUSH AVICENNIA MARINA GREY-MANGROVE ISLAND LABYRINTH!
      const mangroveIslands: [number, number, number, number][] = [
        [-4.2, 0.2, 3.6, 3.0],
        [-1.8, -2.8, 3.4, 2.8],
        [3.4, -2.4, 4.0, 3.4],
        [4.4, 0.8, 3.0, 2.6],
        [-3.4, 3.4, 2.4, 2.0],
      ];
      for (const [ix, iz, iw, id] of mangroveIslands) {
        b.box(ix, 0.45, iz, iw, 0.45, id, 0x78350f); // Submerged aerial roots & mud island
        b.box(ix, 0.9, iz, iw * 0.95, 1.15, id * 0.95, 0x166534);
        b.box(ix + 0.2, 1.95, iz - 0.1, iw * 0.68, 0.75, id * 0.68, 0x15803d);
        b.box(ix - 0.3, 2.55, iz + 0.2, iw * 0.42, 0.45, id * 0.42, 0x22c55e);
      }
      // TWO VIBRANT KAYAKS gliding down the central turquoise tidal creek!
      // Yellow expedition kayak
      b.box(-0.2, 0.58, 1.6, 0.65, 0.26, 2.1, 0xfacc15);
      b.box(-0.2, 0.84, 1.6, 0.4, 0.52, 0.42, 0x0284c7); // Kayaker
      b.box(-0.2, 1.08, 1.6, 1.65, 0.1, 0.14, 0xf8fafc); // Double-blade paddle
      // Coral-red tandem kayak
      b.box(1.1, 0.58, -0.8, 0.65, 0.26, 2.3, 0xf97316);
      b.box(1.1, 0.84, -0.4, 0.38, 0.5, 0.4, 0x10b981);
      b.box(1.1, 0.84, -1.2, 0.38, 0.5, 0.4, 0x6366f1);
      b.box(1.1, 1.05, -0.4, 1.6, 0.1, 0.14, 0xf8fafc);
      // Graceful pink flamingos wading along the sunlit sandbar
      for (const [fx, fz] of [
        [3.2, 3.6],
        [4.2, 3.1],
        [4.8, 4.1],
      ]) {
        b.box(fx, 0.72, fz, 0.12, 0.58, 0.12, 0xfb7185);
        b.box(fx, 1.25, fz, 0.34, 0.26, 0.46, 0xf472b6);
        b.box(fx, 1.5, fz + 0.14, 0.14, 0.38, 0.14, 0xf472b6);
      }
      return true;
    }

    case 'qa9educationcitymosque': {
      // Lush Islamic Botanical Garden base & 4 glowing symbolic Rivers of Paradise!
      b.box(0, 0, 0, 13.4, 0.65, 12.4, 0xd6d3d1);
      b.box(0, 0.62, 0, 12.2, 0.18, 11.2, 0x15803d); // Garden terrace
      // Four shimmering Paradise water channels radiating in a cross
      b.box(0, 0.72, 0, 12.0, 0.16, 0.95, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      b.box(0, 0.72, 0, 0.95, 0.16, 11.0, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      // FIVE MONUMENTAL CALLIGRAPHIC PILLARS (Five Pillars of Islam) lifting the mosque!
      const white = 0xffffff;
      const pearl = 0xf1f5f9;
      const pillarCoords: [number, number][] = [
        [-2.8, 2.2],
        [2.8, 2.2],
        [-2.8, -2.2],
        [2.8, -2.2],
        [0.0, 0.0],
      ];
      for (const [px, pz] of pillarCoords) {
        b.box(px, 0.8, pz, 1.15, 2.5, 1.15, pearl);
        b.box(px, 1.6, pz, 1.22, 0.35, 1.22, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      }
      // SWEEPING AVANT-GARDE WHITE FOLDED-RIBBON SANCTUARY ROOF!
      b.box(0, 3.25, 0, 8.6, 1.25, 6.8, white);
      b.box(0, 4.5, -0.3, 7.6, 1.05, 5.8, pearl);
      b.box(0, 5.55, -0.5, 6.0, 0.78, 4.6, white);
      // Warm backlit calligraphy mashrabiya light-ribbon circling the floating prayer hall
      b.box(0, 3.65, 3.44, 7.8, 0.55, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0, 3.65, -3.44, 7.8, 0.55, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(-4.34, 3.65, 0, 0.14, 0.55, 6.0, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(4.34, 3.65, 0, 0.14, 0.55, 6.0, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // TWIN ICONIC 90 m TILTED WHITE MINARETS leaning dramatically skyward toward Mecca!
      for (const mz of [-1.5, 1.5]) {
        for (let s = 0; s < 12; s++) {
          const mx = 1.9 + s * 0.24; // Graceful diagonal lean!
          const my = 5.4 + s * 0.72;
          const mw = Math.max(0.45, 1.25 - s * 0.065);
          b.box(mx, my, mz, mw, 0.76, mw, s % 2 === 0 ? white : pearl);
          if (s % 3 === 1) {
            b.box(mx, my + 0.2, mz, mw + 0.08, 0.18, mw + 0.08, 0xfef08a, {
              emissive: 0xf59e0b,
              emissiveIntensity: 0.7,
            });
          }
        }
      }
      return true;
    }

    // ==========================================
    // 🇧🇹 BHUTAN (+8)
    // ==========================================
    case 'bt9trongsadzong': {
      // Deep Mangde Chhu river gorge in foreground & steep emerald ridge spur
      b.box(0, 0, 4.4, 13.4, 0.45, 3.4, 0x0284c7);
      b.box(0, 0.42, 4.6, 12.8, 0.12, 2.4, 0x7dd3fc, { opacity: 0.7 });
      // Dramatic stepped cliff ridge rising steeply from right to left
      b.box(0, 0, -0.8, 13.4, 1.6, 7.6, 0x166534);
      b.box(-1.2, 1.6, -1.2, 10.6, 1.8, 6.4, 0x475569); // Steep rocky slate cliff face
      b.box(-2.8, 3.4, -1.6, 7.2, 1.7, 5.2, 0x334155);
      // TRONGSA DZONG — Bhutan's Largest Fortress Cascading Down Three Terraced Levels!
      const white = 0xf8fafc;
      const crimson = 0x991b1b;
      const gold = 0xf59e0b;
      const darkRoof = 0x451a03;
      // Lower Eastern Courtyard Wing
      b.box(3.3, 1.6, -0.6, 3.8, 2.6, 3.2, white);
      b.box(3.3, 3.85, -0.6, 3.9, 0.42, 3.3, crimson); // Iconic kemar crimson frieze band
      b.box(3.3, 4.27, -0.6, 4.2, 0.42, 3.6, darkRoof);
      b.box(3.3, 4.69, -0.6, 2.6, 0.35, 2.2, gold, { emissive: 0xd97706, emissiveIntensity: 0.3 });
      // Middle Central Fortress Wing
      b.box(-0.2, 3.4, -1.1, 4.2, 3.1, 3.6, white);
      b.box(-0.2, 6.1, -1.1, 4.3, 0.48, 3.7, crimson);
      b.box(-0.2, 6.58, -1.1, 4.7, 0.45, 4.1, darkRoof);
      b.box(-0.2, 7.03, -1.1, 3.1, 0.4, 2.6, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      // Upper Royal Utse Keep crowning the cliff summit
      b.box(-3.6, 5.1, -1.6, 3.8, 3.7, 3.4, white);
      b.box(-3.6, 8.35, -1.6, 3.92, 0.52, 3.52, crimson);
      b.box(-3.6, 8.87, -1.6, 4.4, 0.45, 3.9, darkRoof);
      b.box(-3.6, 9.32, -1.6, 2.8, 0.45, 2.5, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(-3.6, 9.77, -1.6, 0.28, 0.85, 0.28, 0xfde047); // Golden sertog finial
      // Traditional black-framed Bhutanese fortress windows along the white walls
      for (const [wx, wy, wz] of [
        [-4.5, 6.5, 0.14],
        [-3.6, 6.5, 0.14],
        [-2.7, 6.5, 0.14],
        [-1.1, 4.8, 0.74],
        [0.0, 4.8, 0.74],
        [1.1, 4.8, 0.74],
        [2.5, 2.8, 1.04],
        [3.9, 2.8, 1.04],
      ]) {
        b.box(wx, wy, wz, 0.48, 0.72, 0.14, 0x1e293b);
        b.box(wx, wy + 0.72, wz, 0.56, 0.14, 0.16, 0xd97706);
      }
      // Pine trees clinging to the sheer gorge slopes
      for (const [tx, ty, tz] of [
        [-5.2, 1.6, 1.8],
        [5.3, 1.6, 1.6],
        [0.8, 1.6, 2.2],
      ]) {
        b.box(tx, ty, tz, 0.3, 1.4, 0.3, 0x78350f);
        b.box(tx, ty + 1.2, tz, 1.35, 1.25, 1.35, 0x15803d);
        b.box(tx, ty + 2.35, tz, 0.8, 0.8, 0.8, 0x22c55e);
      }
      return true;
    }

    case 'bt9kurjelhakhang': {
      // Peaceful Bumthang pine valley & crystalline Chamkhar Chhu river
      b.box(0, 0, 4.4, 13.4, 0.48, 3.2, 0x0ea5e9);
      b.box(0, 0.45, 4.5, 12.8, 0.12, 2.4, 0x7dd3fc, { opacity: 0.72 });
      b.box(0, 0, -1.6, 13.4, 0.9, 8.8, 0x15803d);
      b.box(0, 0.9, -1.4, 11.4, 0.2, 7.2, 0xe7e5e4); // Flagstone sacred courtyard
      // ICONIC PERIMETER WALL OF 108 WHITE CHORTEN STUPAS lining the front courtyard!
      b.box(0, 1.1, 2.2, 11.2, 0.95, 0.55, 0xf8fafc);
      for (let i = -5; i <= 5; i++) {
        if (i === 0) continue; // Entrance gateway gap
        const sx = i * 1.0;
        b.box(sx, 2.05, 2.2, 0.56, 0.52, 0.56, 0xffffff);
        b.box(sx, 2.57, 2.2, 0.34, 0.36, 0.34, 0xf59e0b);
        b.box(sx, 2.93, 2.2, 0.14, 0.3, 0.14, 0xfde047);
      }
      // THREE SACRED GOLDEN-ROOFED LHAKHANGS (Kurje & Ancient Jambay Temple)!
      const temples: [number, number, number, number][] = [
        [-3.4, -1.5, 2.8, 3.4],
        [0.0, -2.0, 3.4, 4.2],
        [3.4, -1.5, 2.8, 3.4],
      ];
      for (const [tx, tz, tw, th] of temples) {
        b.box(tx, 1.1, tz, tw, th, 2.8, 0xf8fafc);
        b.box(tx, 1.1 + th - 0.55, tz, tw + 0.14, 0.52, 2.94, 0x991b1b); // Crimson kemar frieze
        b.box(tx, 1.1 + th, tz, tw + 0.65, 0.45, 3.3, 0x451a03); // Timber eaves
        // Gleaming double-tiered golden Bhutanese temple roof!
        b.box(tx, 1.55 + th, tz, tw + 0.2, 0.55, 2.8, 0xf59e0b, {
          emissive: 0xd97706,
          emissiveIntensity: 0.35,
        });
        b.box(tx, 2.1 + th, tz, tw * 0.68, 0.5, 1.9, 0xfbbf24, {
          emissive: 0xd97706,
          emissiveIntensity: 0.4,
        });
        b.box(tx, 2.6 + th, tz, 0.24, 0.78, 0.24, 0xfef08a); // Golden sertog finial
        // Sacred painted temple door
        b.box(tx, 1.3, tz + 1.44, 0.72, 1.25, 0.14, 0x7f1d1d);
      }
      // TOWERING SACRED CYPRESS TREE rising behind Guru Rinpoche's cave shrine!
      b.box(0.0, 1.1, -4.4, 0.68, 3.6, 0.68, 0x78350f);
      b.box(0.0, 4.4, -4.4, 3.0, 2.2, 2.6, 0x166534);
      b.box(0.0, 6.4, -4.4, 2.2, 1.9, 2.0, 0x15803d);
      b.box(0.0, 8.1, -4.4, 1.25, 1.4, 1.25, 0x22c55e);
      return true;
    }

    case 'bt9punakhabridge': {
      // Rushing glacial-turquoise Pho Chhu river foaming over river boulders
      b.box(0, 0, 0, 13.6, 0.55, 12.2, 0x0284c7);
      b.box(0, 0.52, 0, 12.8, 0.14, 11.4, 0x38bdf8, { opacity: 0.8 });
      // Whitewater foam rapids & river boulders
      for (const [rx, rz] of [
        [-2.2, 3.2],
        [0.4, -2.6],
        [2.6, 2.8],
        [-1.0, 0.4],
        [1.8, -0.5],
      ]) {
        b.box(rx, 0.4, rz, 1.1, 0.45, 0.9, 0x64748b);
        b.box(rx + 0.4, 0.62, rz + 0.3, 0.7, 0.12, 0.5, 0xf8fafc, { opacity: 0.85 });
      }
      // Green terraced Punakha valley banks on left & right
      b.box(-5.6, 0.4, 0, 2.6, 2.4, 11.4, 0x15803d);
      b.box(5.6, 0.4, 0, 2.6, 2.4, 11.4, 0x15803d);
      // Twin Traditional White-and-Crimson Bhutanese Bridge Portals!
      for (const px of [-4.9, 4.9]) {
        b.box(px, 2.8, -1.15, 1.1, 3.8, 0.95, 0xf8fafc);
        b.box(px, 2.8, 1.15, 1.1, 3.8, 0.95, 0xf8fafc);
        b.box(px, 6.2, 0, 1.35, 0.72, 3.3, 0x991b1b); // Crimson lintel beam
        b.box(px, 6.92, 0, 1.85, 0.45, 3.8, 0x451a03); // Traditional pitched Bhutanese gateway roof
        b.box(px, 7.37, 0, 1.25, 0.38, 2.7, 0xf59e0b);
      }
      // 160 m SWEEPING SUSPENSION DECK & FIVE-COLOR BUDDHIST PRAYER FLAGS!
      const flagColors = [0x2563eb, 0xf8fafc, 0xdc2626, 0x16a34a, 0xfacc15];
      for (let i = -9; i <= 9; i++) {
        const x = i * 0.52;
        const norm = x / 4.9;
        const deckY = 2.95 + norm * norm * 0.45;
        const cableY = 3.85 + norm * norm * 2.55;
        // Swaying timber plank footbridge
        b.box(x, deckY, 0, 0.5, 0.22, 1.3, 0xb45309);
        // Upper suspension cables & vertical hangers
        b.box(x, cableY, -0.82, 0.54, 0.16, 0.16, 0x475569);
        b.box(x, cableY, 0.82, 0.54, 0.16, 0.16, 0x475569);
        // DENSE FIVE-COLOR PRAYER FLAGS fluttering end-to-end along both sides of the bridge!
        const c1 = flagColors[(i + 10) % 5];
        const c2 = flagColors[(i + 12) % 5];
        const hangH = Math.max(0.55, cableY - (deckY + 0.25));
        b.box(x, deckY + 0.35, -0.82, 0.42, Math.min(1.4, hangH), 0.14, c1);
        b.box(x, deckY + 0.35, 0.82, 0.42, Math.min(1.4, hangH), 0.14, c2);
        // Fluttering mid-height flags catching the valley breeze
        if (Math.abs(i) < 8) {
          b.box(x, cableY - 0.55, -0.98, 0.38, 0.52, 0.16, c2);
          b.box(x, cableY - 0.55, 0.98, 0.38, 0.52, 0.16, c1);
        }
      }
      return true;
    }

    case 'bt9chelelapass': {
      // High-altitude 3,988 m alpine rocky ridge saddle & winding mountain road
      b.box(0, 0, 0, 13.6, 0.85, 12.2, 0x475569);
      b.box(0, 0.85, 1.6, 12.8, 0.65, 6.2, 0x166534); // Sub-alpine rhododendron & grass slope
      b.box(0, 1.48, 3.8, 12.6, 0.18, 1.8, 0x64748b); // High mountain pass road
      // Blooming crimson & pink wild Himalayan rhododendron bushes
      for (const [rx, rz, col] of [
        [-4.6, 1.4, 0xe11d48],
        [-3.2, 2.2, 0xf472b6],
        [4.5, 1.6, 0xe11d48],
        [3.4, 2.3, 0xfb7185],
      ]) {
        b.box(rx, 1.45, rz, 1.2, 0.65, 1.1, 0x15803d);
        b.box(rx, 2.05, rz, 0.9, 0.36, 0.85, col);
      }
      // SACRED SNOW-DRAPED MOUNT JOMOLHARI (7,326 m) towering majestically in the backdrop!
      const peakTiers: [number, number, number, number, number, number, number][] = [
        [0, 0.85, -3.6, 12.2, 1.5, 4.2, 0x334155],
        [-0.4, 2.35, -3.8, 9.6, 1.6, 3.6, 0x475569],
        [-0.5, 3.95, -4.0, 7.0, 1.65, 3.0, 0xe2e8f0],
        [-0.6, 5.6, -4.1, 4.6, 1.65, 2.4, 0xf8fafc],
        [-0.6, 7.25, -4.15, 2.6, 1.5, 1.7, 0xffffff],
        [-0.6, 8.75, -4.2, 1.1, 1.15, 1.0, 0xffffff],
      ];
      for (const [x, y, z, sx, sy, sz, c] of peakTiers) {
        b.box(x, y, z, sx, sy, sz, c);
      }
      // Secondary jagged snow ridge shoulder on right
      b.box(3.8, 2.35, -3.7, 4.0, 1.8, 2.8, 0x64748b);
      b.box(4.0, 4.15, -3.8, 2.6, 1.6, 2.0, 0xf8fafc);
      b.box(4.1, 5.75, -3.9, 1.2, 1.15, 1.1, 0xffffff);
      // Wayside Whitewashed Mountain Pass Chorten Stupa
      b.box(-3.4, 1.5, 0.6, 1.65, 1.35, 1.65, 0xf8fafc);
      b.box(-3.4, 2.85, 0.6, 1.15, 0.95, 1.15, 0xffffff);
      b.box(-3.4, 3.8, 0.6, 0.45, 0.95, 0.45, 0xf59e0b);
      // DENSE FOREST OF TALL VERTICAL BAMBOO PRAYER-FLAG POLES billowing in the pass wind!
      const bannerCols = [0xf8fafc, 0x2563eb, 0xdc2626, 0xfacc15, 0x16a34a, 0xf8fafc];
      const poles: [number, number, number][] = [
        [-1.8, 0.2, 5.2],
        [-0.8, 1.2, 5.6],
        [0.2, 0.0, 5.8],
        [1.2, 1.0, 5.4],
        [2.2, 0.3, 5.5],
        [3.1, 1.2, 4.9],
        [-1.2, 2.2, 4.8],
        [0.6, 2.1, 5.1],
        [1.9, 2.0, 4.7],
        [4.0, 0.0, 4.8],
      ];
      for (let i = 0; i < poles.length; i++) {
        const [px, pz, ph] = poles[i];
        const col = bannerCols[i % bannerCols.length];
        b.box(px, 1.5, pz, 0.14, ph, 0.14, 0x92400e); // Tall bamboo pole
        // Vertical billowing prayer banner fluttering sideways in alpine wind
        b.box(px + 0.36, 2.45, pz, 0.64, ph - 1.2, 0.12, col);
      }
      return true;
    }

    case 'bt9haavalley': {
      // Golden-green alpine buckwheat meadows & blue-pine slopes of Haa Valley
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x15803d);
      b.box(0, 0.68, 3.4, 12.6, 0.18, 4.4, 0x84cc16); // Sunlit buckwheat terrace
      b.box(-4.2, 0.7, -4.0, 4.8, 1.8, 3.6, 0x166534); // Forested valley hill behind
      // Blue-pine forest trees framing the homesteads
      for (const [tx, tz] of [
        [-5.2, -2.8],
        [-4.2, -4.4],
        [5.2, -3.2],
        [5.0, 2.6],
        [-5.2, 2.8],
      ]) {
        b.box(tx, 0.7, tz, 0.34, 2.2, 0.34, 0x78350f);
        b.box(tx, 2.6, tz, 1.65, 1.5, 1.65, 0x14532d);
        b.box(tx, 3.9, tz, 1.05, 1.1, 1.05, 0x166534);
      }
      // PAIR OF AUTHENTIC 3-STORY NAIL-FREE BHUTANESE TIMBER FARMHOUSES!
      const houses: [number, number, number][] = [
        [-1.8, -0.5, 1.0],
        [3.1, -1.6, 0.82],
      ];
      for (const [hx, hz, sc] of houses) {
        // Ground floor: battered thick cream rammed-earth walls (cattle & storage)
        b.box(hx, 0.75, hz, 4.4 * sc, 2.0 * sc, 3.8 * sc, 0xf3e8d2);
        // Middle & Upper Living Floors: warm carved blue-pine timber with painted trefoil windows
        b.box(hx, 0.75 + 2.0 * sc, hz, 4.3 * sc, 2.1 * sc, 3.7 * sc, 0xf8fafc);
        b.box(hx, 0.75 + 3.7 * sc, hz, 4.5 * sc, 0.42 * sc, 3.9 * sc, 0x991b1b); // Painted crimson eaves band
        // Intricate painted wooden trefoil windows across the facade
        for (const wx of [-1.2 * sc, 0, 1.2 * sc]) {
          b.box(hx + wx, 0.75 + 2.35 * sc, hz + 1.88 * sc, 0.72 * sc, 1.1 * sc, 0.18, 0x78350f);
          b.box(hx + wx, 0.75 + 2.48 * sc, hz + 1.94 * sc, 0.44 * sc, 0.76 * sc, 0.12, 0x1e293b);
          b.box(hx + wx, 0.75 + 3.4 * sc, hz + 1.92 * sc, 0.82 * sc, 0.2 * sc, 0.18, 0xf59e0b); // Lotus cornice
        }
        // Open attic loft stacked with golden drying hay & bright red Bhutanese chilies!
        b.box(hx, 0.75 + 4.12 * sc, hz, 3.6 * sc, 0.85 * sc, 3.0 * sc, 0x451a03);
        b.box(hx - 0.8 * sc, 0.75 + 4.2 * sc, hz + 1.2 * sc, 1.2 * sc, 0.55 * sc, 0.6 * sc, 0xeab308); // Hay
        b.box(hx + 0.9 * sc, 0.75 + 4.2 * sc, hz + 1.2 * sc, 1.2 * sc, 0.42 * sc, 0.6 * sc, 0xdc2626); // Red chilies!
        // Broad pitched overlapping wooden shingle roof weighted with rows of river stones!
        b.box(hx, 0.75 + 4.95 * sc, hz, 5.2 * sc, 0.45 * sc, 4.6 * sc, 0x78350f);
        b.box(hx, 0.75 + 5.4 * sc, hz, 4.2 * sc, 0.45 * sc, 3.4 * sc, 0x92400e);
        b.box(hx, 0.75 + 5.85 * sc, hz, 2.8 * sc, 0.4 * sc, 2.1 * sc, 0x78350f);
        // Iconic river boulders weighing down the shingle roof against valley winds!
        for (const sx of [-1.8 * sc, -0.6 * sc, 0.6 * sc, 1.8 * sc]) {
          b.box(hx + sx, 0.75 + 5.4 * sc, hz + 1.85 * sc, 0.36 * sc, 0.26 * sc, 0.36 * sc, 0x94a3b8);
          b.box(hx + sx, 0.75 + 5.4 * sc, hz - 1.85 * sc, 0.36 * sc, 0.26 * sc, 0.36 * sc, 0x94a3b8);
        }
      }
      // Tall white prayer flag pole fluttering beside the farmhouse yard
      b.box(-4.4, 0.75, 1.4, 0.14, 5.2, 0.14, 0x92400e);
      b.box(-4.05, 1.8, 1.4, 0.58, 3.8, 0.12, 0xf8fafc);
      return true;
    }

    case 'bt9chimilhakhang': {
      // Luminous stepped emerald-and-lime Punakha rice paddy terraces wrapping the hillock!
      b.box(0, 0, 0, 13.4, 0.65, 12.2, 0x4d7c0f);
      b.box(0, 0.65, 0, 11.8, 0.58, 10.6, 0x65a30d);
      b.box(0, 1.23, -0.2, 9.8, 0.62, 8.8, 0x84cc16);
      b.box(0, 1.85, -0.4, 7.8, 0.68, 7.0, 0x16a34a); // Green rounded hilltop knoll
      // Winding earthen pilgrim footpath climbing through the rice terraces
      b.box(-2.4, 0.68, 4.8, 1.2, 0.15, 2.0, 0xd6b585);
      b.box(-1.2, 1.26, 3.6, 1.2, 0.15, 1.8, 0xd6b585);
      b.box(0.0, 1.88, 2.6, 1.2, 0.15, 1.6, 0xd6b585);
      // Courtyard flagstone plaza & row of gleaming bronze prayer wheels
      b.box(0, 2.53, -0.4, 6.6, 0.2, 5.8, 0xe7e5e4);
      for (const wx of [-2.4, -1.6, -0.8, 0.8, 1.6, 2.4]) {
        b.box(wx, 2.73, 2.1, 0.42, 0.72, 0.42, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.35 });
      }
      // CHIMI LHAKHANG (1499) — Golden-Roofed White-and-Crimson Hilltop Temple!
      b.box(0, 2.73, -0.8, 4.4, 3.1, 3.8, 0xf8fafc);
      b.box(0, 5.35, -0.8, 4.55, 0.52, 3.95, 0x991b1b); // Signature crimson frieze
      b.box(0, 2.73, 1.14, 1.15, 1.8, 0.18, 0x7f1d1d); // Carved temple entrance
      b.box(0, 4.65, 1.14, 1.4, 0.42, 0.16, 0xf59e0b); // Gilded dharma wheel plaque
      // Tiered Gleaming Golden Roof & Sertog Finial!
      b.box(0, 5.87, -0.8, 5.1, 0.48, 4.4, 0x451a03);
      b.box(0, 6.35, -0.8, 4.5, 0.58, 3.8, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      b.box(0, 6.93, -0.8, 3.1, 0.55, 2.6, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 7.48, -0.8, 1.7, 0.45, 1.5, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(0, 7.93, -0.8, 0.28, 0.95, 0.28, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Sacred giant Bodhi tree shading the courtyard corner
      b.box(-3.6, 2.53, -1.8, 0.55, 2.8, 0.55, 0x78350f);
      b.box(-3.6, 5.1, -1.8, 2.7, 1.6, 2.5, 0x15803d);
      b.box(-3.6, 6.5, -1.8, 1.8, 1.0, 1.7, 0x22c55e);
      // Small white chorten beside the sanctuary
      b.box(3.4, 2.53, -1.8, 1.2, 1.2, 1.2, 0xffffff);
      b.box(3.4, 3.73, -1.8, 0.7, 0.85, 0.7, 0xf59e0b);
      return true;
    }

    case 'bt9thimphustupa': {
      // Flagstone devotional courtyard & rose garden perimeter in central Thimphu
      b.box(0, 0, 0, 13.0, 0.65, 12.2, 0xd6d3d1);
      b.box(0, 0.65, 0, 11.4, 0.18, 10.6, 0xe7e5e4);
      // Rose garden planters in courtyard corners
      for (const [gx, gz] of [
        [-4.6, 4.2],
        [4.6, 4.2],
        [-4.6, -4.2],
        [4.6, -4.2],
      ]) {
        b.box(gx, 0.83, gz, 1.8, 0.42, 1.8, 0x15803d);
        b.box(gx, 1.25, gz, 1.2, 0.24, 1.2, 0xe11d48);
      }
      // Giant Crimson-and-Gold Spinning Prayer Wheel Pavilion on the left!
      b.box(-4.6, 0.83, 0, 1.7, 2.2, 4.8, 0x991b1b);
      b.box(-4.6, 3.03, 0, 2.1, 0.45, 5.2, 0xf59e0b);
      for (const wz of [-1.4, 0.0, 1.4]) {
        b.box(-4.5, 1.15, wz, 1.1, 1.55, 1.05, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      }
      // THIMPHU NATIONAL MEMORIAL CHORTEN (1974) — Radiant White-Gold Tibetan Stupa!
      const white = 0xffffff;
      const ivory = 0xf8fafc;
      const gold = 0xf59e0b;
      // Stepped square terraced plinth & 4 protruding carved cardinal porticoes!
      b.box(0.4, 0.83, 0, 5.8, 0.72, 5.8, ivory);
      b.box(0.4, 1.55, 0, 4.8, 2.15, 4.8, white);
      // Four cardinal shrines jutting out north, south, east, west with crimson-gold roofs
      for (const [px, pz, pw, pd] of [
        [0.4, 2.75, 2.1, 0.95],
        [0.4, -2.75, 2.1, 0.95],
        [3.15, 0, 0.95, 2.1],
        [-2.35, 0, 0.95, 2.1],
      ]) {
        b.box(px, 1.55, pz, pw, 1.85, pd, ivory);
        b.box(px, 3.4, pz, pw + 0.25, 0.35, pd + 0.25, 0x991b1b);
        b.box(px, 3.75, pz, pw + 0.15, 0.3, pd + 0.15, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      }
      // Mid-level stepped stupa terraces & crimson-gold decorative collar
      b.box(0.4, 3.7, 0, 3.9, 0.75, 3.9, ivory);
      b.box(0.4, 4.45, 0, 3.4, 1.65, 3.4, white); // Bulbous white bumba dome
      b.box(0.4, 5.95, 0, 3.55, 0.38, 3.55, 0x991b1b); // Crimson collar
      // Golden harmika box & towering 13-ring conical golden spire!
      b.box(0.4, 6.33, 0, 2.3, 0.85, 2.3, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      for (let r = 0; r < 6; r++) {
        const w = 1.95 - r * 0.25;
        b.box(0.4, 7.18 + r * 0.48, 0, w, 0.42, w, r % 2 === 0 ? 0xfbbf24 : gold, {
          emissive: 0xd97706,
          emissiveIntensity: 0.45,
        });
      }
      // Radiant golden canopy, crescent moon & sun finial at the summit!
      b.box(0.4, 10.06, 0, 1.2, 0.3, 1.2, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0.4, 10.36, 0, 0.48, 0.55, 0.48, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
      b.box(0.4, 10.91, 0, 0.22, 0.65, 0.22, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.0 });
      return true;
    }

    case 'bt9trashigangdzong': {
      // Roaring turquoise Drangme Chhu & Gamri river confluence at the foot of the sheer canyon
      b.box(0, 0, 2.4, 13.6, 0.48, 7.6, 0x0284c7);
      b.box(0, 0.44, 2.6, 13.0, 0.14, 6.6, 0x38bdf8, { opacity: 0.78 });
      // DRAMATIC SHEER 400 m VERTICAL ROCKY PROMONTORY CLIFF PROW!
      b.box(0, 0, -2.4, 9.6, 1.8, 6.8, 0x334155);
      b.box(0, 1.8, -1.9, 7.8, 2.2, 5.8, 0x475569);
      b.box(0, 4.0, -1.5, 6.2, 2.1, 4.8, 0x64748b);
      // Lush emerald eastern subtropical pines clinging to the dizzying cliff flanks
      for (const [tx, ty, tz] of [
        [-4.2, 1.8, -0.5],
        [4.2, 1.8, -0.5],
        [-3.4, 3.8, 0.4],
        [3.4, 3.8, 0.4],
        [0.0, 2.2, 1.1],
      ]) {
        b.box(tx, ty, tz, 1.4, 1.15, 1.3, 0x15803d);
        b.box(tx, ty + 1.0, tz, 0.9, 0.65, 0.85, 0x22c55e);
      }
      // TRASHIGANG DZONG (1659) — "Fortress of the Auspicious Hill" balanced on the cliff edge!
      const white = 0xf8fafc;
      const crimson = 0x991b1b;
      const gold = 0xf59e0b;
      const darkRoof = 0x451a03;
      // Main prow-hugging whitewashed battered fortress perimeter
      b.box(0, 6.1, -1.4, 5.6, 2.6, 4.2, white);
      b.box(0, 8.35, -1.4, 5.75, 0.46, 4.35, crimson); // Crimson kemar frieze
      b.box(0, 8.81, -1.4, 6.1, 0.4, 4.7, darkRoof);
      // Tall Central Utse Sanctuary Keep rising above the cliff fortress
      b.box(0, 9.21, -1.8, 3.1, 2.3, 2.6, white);
      b.box(0, 11.15, -1.8, 3.24, 0.42, 2.74, crimson);
      b.box(0, 11.57, -1.8, 3.7, 0.42, 3.1, darkRoof);
      b.box(0, 11.99, -1.8, 2.4, 0.45, 2.0, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 12.44, -1.8, 0.24, 0.82, 0.24, 0xfde047);
      // Black-framed Bhutanese fortress windows overlooking the 400 m precipice
      for (const wx of [-1.8, -0.6, 0.6, 1.8]) {
        b.box(wx, 7.1, 0.74, 0.5, 0.72, 0.14, 0x1e293b);
        b.box(wx, 7.82, 0.74, 0.58, 0.14, 0.16, 0xd97706);
      }
      // Narrow northern mountain ridge bridge approaching the single fortress gate in rear
      b.box(0, 5.7, -4.6, 2.1, 0.65, 2.4, 0x64748b);
      b.box(0, 6.35, -4.8, 1.7, 1.2, 0.5, white);
      b.box(0, 7.55, -4.8, 2.0, 0.35, 0.8, crimson);
      return true;
    }

    // ==========================================
    // 🇲🇻 MALDIVES (+8)
    // ==========================================
    case 'mv9southariwhaleshark': {
      // Deep Indian Ocean cobalt drop-off & luminous turquoise outer coral reef shelf!
      b.box(0, 0, 2.2, 13.6, 0.55, 7.8, 0x0369a1);
      b.box(0, 0.5, 2.2, 13.0, 0.14, 7.0, 0x0ea5e9, { opacity: 0.72 });
      // Elevated sunlit outer atoll fringing coral reef ledge in back
      b.box(0, 0, -3.2, 13.6, 1.45, 4.8, 0x0284c7);
      b.box(0, 1.45, -3.4, 12.6, 0.65, 4.0, 0xfef3c7); // Pale coral sand ledge
      // Vibrant Maldivian staghorn, table, and brain coral gardens!
      const corals: [number, number, number, number, number][] = [
        [-4.6, 2.1, -3.4, 1.6, 0xec4899], // Magenta table coral
        [-2.4, 2.1, -2.5, 1.3, 0xf97316], // Orange brain coral
        [-0.2, 2.1, -3.8, 1.8, 0xa855f7], // Violet staghorn
        [2.2, 2.1, -2.6, 1.4, 0x22c55e], // Emerald reef coral
        [4.4, 2.1, -3.5, 1.6, 0xfbbf24], // Golden fire coral
        [-3.8, 0.6, 0.4, 1.2, 0xf43f5e],
        [3.6, 0.6, 0.8, 1.3, 0x14b8a6],
      ];
      for (const [cx, cy, cz, cw, col] of corals) {
        b.box(cx, cy, cz, cw, 0.85, cw * 0.9, col, { emissive: col, emissiveIntensity: 0.2 });
        b.box(cx, cy + 0.85, cz, cw * 0.62, 0.55, cw * 0.62, col);
      }
      // STAR-SPOTTED GENTLE GIANT WHALE SHARK gliding effortlessly along the sunlit reef!
      const sharkBlue = 0x1e3a5f;
      const sharkBelly = 0xe2e8f0;
      // Wide blunt filter-feeding head & mouth
      b.box(-3.6, 2.9, 1.0, 1.6, 0.95, 2.2, sharkBlue);
      b.box(-3.6, 2.65, 1.0, 1.5, 0.35, 2.0, sharkBelly);
      // Massive sculpted torpedo body tapering gracefully to the tail
      b.box(-1.6, 2.95, 1.0, 2.6, 1.35, 2.4, sharkBlue);
      b.box(-1.6, 2.65, 1.0, 2.5, 0.4, 2.1, sharkBelly);
      b.box(0.8, 3.05, 1.0, 2.3, 1.1, 1.75, sharkBlue);
      b.box(2.7, 3.15, 1.0, 1.8, 0.78, 1.15, sharkBlue);
      // Iconic tall sweeping crescent tail fin (caudal fin)
      b.box(4.0, 3.0, 1.0, 0.65, 2.4, 0.32, sharkBlue);
      b.box(4.5, 4.2, 1.0, 0.65, 1.25, 0.26, sharkBlue);
      b.box(4.4, 2.3, 1.0, 0.55, 0.85, 0.26, sharkBlue);
      // Wide sweeping pectoral fins & prominent dorsal fin
      b.box(-1.5, 2.9, 2.9, 1.45, 0.28, 1.75, sharkBlue);
      b.box(-1.5, 2.9, -0.9, 1.45, 0.28, 1.75, sharkBlue);
      b.box(0.4, 4.15, 1.0, 1.05, 1.1, 0.28, sharkBlue);
      // Signature white constellation spots & stripes across the whale shark's back!
      for (const [sx, sz] of [
        [-3.4, 0.5],
        [-3.4, 1.5],
        [-2.3, 0.4],
        [-2.3, 1.0],
        [-2.3, 1.6],
        [-1.1, 0.5],
        [-1.1, 1.5],
        [0.1, 0.65],
        [0.1, 1.35],
        [1.4, 0.8],
        [1.4, 1.2],
      ]) {
        b.box(sx, 4.22, sz, 0.28, 0.14, 0.28, 0xf8fafc, { emissive: 0xe0f2fe, emissiveIntensity: 0.45 });
      }
      return true;
    }

    case 'mv9hanifarubay': {
      // Baa Atoll UNESCO Biosphere turquoise lagoon floor
      b.box(0, 0, 0, 13.6, 0.5, 12.4, 0x0284c7);
      b.box(0, 0.46, 0, 12.8, 0.16, 11.6, 0x22d3ee, { opacity: 0.78 });
      // HORSESHOE-SHAPED CORAL REEF FUNNEL walls trapping monsoon plankton!
      const reefRim: [number, number, number][] = [
        [-5.2, 2.6, 0xf97316],
        [-5.2, 0.2, 0xec4899],
        [-4.6, -2.4, 0xa855f7],
        [-2.6, -4.2, 0x22c55e],
        [0.0, -4.8, 0xf59e0b],
        [2.6, -4.2, 0xec4899],
        [4.6, -2.4, 0x14b8a6],
        [5.2, 0.2, 0xf97316],
        [5.2, 2.6, 0xa855f7],
      ];
      for (const [rx, rz, col] of reefRim) {
        b.box(rx, 0.5, rz, 2.1, 1.15, 2.1, 0xfef3c7);
        b.box(rx, 1.65, rz, 1.55, 0.75, 1.55, col, { emissive: col, emissiveIntensity: 0.2 });
      }
      // Swirling glowing monsoon plankton vortex ring at the heart of Hanifaru Bay
      for (let i = 0; i < 12; i++) {
        const rad = (i / 12) * Math.PI * 2;
        const r = 1.6 + (i % 3) * 0.55;
        b.box(Math.cos(rad) * r, 0.72 + (i % 2) * 0.15, 0.4 + Math.sin(rad) * r, 0.48, 0.14, 0.48, 0x67e8f9, {
          emissive: 0x06b6d4,
          emissiveIntensity: 0.75,
          opacity: 0.85,
        });
      }
      // THREE GRACEFUL WIDE-WINGED REEF MANTA RAYS spiraling in cyclone-feeding formation!
      const mantas: [number, number, number, number][] = [
        [-1.8, 2.8, 0.6, 1.0],
        [2.0, 3.6, -0.4, 0.92],
        [0.2, 2.1, 2.6, 0.85],
      ];
      for (const [mx, my, mz, sc] of mantas) {
        // Diamond dark-velvet dorsal body & bright white belly markings
        b.box(mx, my, mz, 1.3 * sc, 0.3 * sc, 1.45 * sc, 0x0f172a);
        b.box(mx, my - 0.12 * sc, mz, 1.0 * sc, 0.14 * sc, 1.1 * sc, 0xf8fafc);
        // Sweeping triangular pectoral wings
        b.box(mx - 1.15 * sc, my + 0.12 * sc, mz, 1.35 * sc, 0.2 * sc, 0.95 * sc, 0x1e293b);
        b.box(mx + 1.15 * sc, my + 0.12 * sc, mz, 1.35 * sc, 0.2 * sc, 0.95 * sc, 0x1e293b);
        b.box(mx - 1.9 * sc, my + 0.28 * sc, mz + 0.12 * sc, 0.65 * sc, 0.16 * sc, 0.52 * sc, 0x0f172a);
        b.box(mx + 1.9 * sc, my + 0.28 * sc, mz + 0.12 * sc, 0.65 * sc, 0.16 * sc, 0.52 * sc, 0x0f172a);
        // Distinctive white shoulder chevrons & twin cephalic feeding fins
        b.box(mx - 0.35 * sc, my + 0.2 * sc, mz - 0.32 * sc, 0.38 * sc, 0.1, 0.32 * sc, 0xe2e8f0);
        b.box(mx + 0.35 * sc, my + 0.2 * sc, mz - 0.32 * sc, 0.38 * sc, 0.1, 0.32 * sc, 0xe2e8f0);
        b.box(mx - 0.38 * sc, my, mz - 0.92 * sc, 0.18 * sc, 0.18 * sc, 0.55 * sc, 0x1e293b);
        b.box(mx + 0.38 * sc, my, mz - 0.92 * sc, 0.18 * sc, 0.18 * sc, 0.55 * sc, 0x1e293b);
        // Whip-like trailing tail
        b.box(mx, my - 0.04 * sc, mz + 1.45 * sc, 0.12 * sc, 0.12 * sc, 1.6 * sc, 0x1e293b);
      }
      return true;
    }

    case 'mv9hulhumalemosque': {
      // Turquoise Kaafu Atoll lagoon & powdery white Hulhumalé beach
      b.box(0, 0, 3.8, 13.4, 0.5, 4.4, 0x06b6d4);
      b.box(0, 0.46, 4.1, 12.8, 0.14, 3.4, 0x67e8f9, { opacity: 0.8 });
      b.box(0, 0, -1.8, 13.4, 0.9, 7.8, 0xfef3c7); // White coral sand beach & mosque grounds
      b.box(0, 0.9, -2.0, 10.6, 0.22, 6.2, 0x16a34a); // Tropical mosque courtyard lawn
      // Swaying Maldivian coconut palms along the beachfront
      for (const [px, pz] of [
        [-5.2, 1.5],
        [5.2, 1.5],
        [-5.4, -3.6],
        [5.4, -3.6],
      ]) {
        b.box(px, 0.9, pz, 0.32, 3.3, 0.32, 0x78350f);
        b.box(px, 4.2, pz, 1.85, 0.45, 1.85, 0x16a34a);
        b.box(px, 4.6, pz, 1.05, 0.32, 1.05, 0x22c55e);
      }
      // HULHUMALÉ MASJID AL-SHEIKH QASIM — Crisp White Geometric Walls & Faceted Golden Dome!
      const white = 0xffffff;
      const offWhite = 0xf1f5f9;
      const gold = 0xf59e0b;
      b.box(0, 1.12, -1.6, 7.6, 2.9, 5.4, white);
      // Contemporary white geometric latticework window screens
      for (const gx of [-2.6, -1.3, 0.0, 1.3, 2.6]) {
        b.box(gx, 1.45, 1.14, 0.78, 1.95, 0.14, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
        b.box(gx, 2.4, 1.18, 0.84, 0.18, 0.14, white);
      }
      b.box(0, 4.02, -1.6, 8.0, 0.4, 5.8, offWhite);
      // ICONIC FACETED POLYGONAL GOLDEN DOME gleaming in the equatorial sun!
      b.box(0, 4.42, -1.6, 4.8, 0.75, 4.8, offWhite); // Octagonal drum
      b.box(0, 5.17, -1.6, 4.5, 0.95, 4.5, gold, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      b.box(0, 6.12, -1.6, 3.6, 0.85, 3.6, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 6.97, -1.6, 2.5, 0.75, 2.5, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 7.72, -1.6, 1.4, 0.58, 1.4, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(0, 8.3, -1.6, 0.24, 1.1, 0.24, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Slender contemporary white-and-gold waterfront minaret
      b.box(4.3, 1.12, 0.7, 1.0, 7.2, 1.0, white);
      b.box(4.3, 6.4, 0.7, 1.32, 0.35, 1.32, gold);
      b.box(4.3, 8.32, 0.7, 0.72, 1.1, 0.72, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(4.3, 9.42, 0.7, 0.18, 0.85, 0.18, 0xfef08a);
      return true;
    }

    case 'mv9dhigurahsandbank': {
      // Expansive electric-turquoise Indian Ocean surrounding Dhigurah!
      b.box(0, 0, 0, 13.6, 0.48, 12.4, 0x0284c7);
      b.box(0, 0.44, 0, 13.0, 0.15, 11.6, 0x22d3ee, { opacity: 0.8 });
      // Shallow glowing cyan-white shoals hugging the sandbank
      b.box(0, 0.52, 0, 11.4, 0.1, 5.2, 0x67e8f9, { opacity: 0.72 });
      // DHIGURAH "LONG ISLAND" — Lush Palm Spine Tapering into a 3 km Pure White Sandbank Tail!
      // Western emerald palm-covered island body
      const islandSegs: [number, number, number, number, boolean][] = [
        [-4.8, -1.4, 3.2, 2.8, true],
        [-3.0, -0.9, 2.8, 2.4, true],
        [-1.3, -0.3, 2.3, 2.0, true],
        [0.4, 0.4, 1.85, 1.6, false],
        [1.9, 1.1, 1.45, 1.25, false],
        [3.3, 1.8, 1.15, 1.0, false],
        [4.5, 2.6, 0.85, 0.78, false],
        [5.4, 3.3, 0.55, 0.55, false],
      ];
      for (const [ix, iz, iw, id, hasJungle] of islandSegs) {
        b.box(ix, 0.48, iz, iw, 0.34, id, 0xffffff); // Dazzling pure coral sand
        if (hasJungle) {
          b.box(ix, 0.82, iz, iw * 0.74, 0.32, id * 0.72, 0x16a34a);
        }
      }
      // Dense emerald coconut palm jungle crowning the wide end of Dhigurah
      for (const [px, pz, ph] of [
        [-5.2, -1.8, 2.6],
        [-4.2, -0.9, 2.9],
        [-3.1, -1.3, 2.7],
        [-2.2, -0.4, 2.4],
        [-1.2, -0.5, 2.2],
      ]) {
        b.box(px, 1.1, pz, 0.28, ph, 0.28, 0x78350f);
        b.box(px + 0.15, 1.1 + ph, pz, 1.6, 0.45, 1.6, 0x15803d);
        b.box(px + 0.15, 1.52 + ph, pz, 0.95, 0.3, 0.95, 0x22c55e);
      }
      // Traditional Maldivian wooden Dhoni sailing boat anchored off the powdery sandbank tail
      b.box(1.6, 0.58, -2.8, 2.4, 0.45, 0.88, 0xf8fafc);
      b.box(1.6, 1.03, -2.8, 2.1, 0.2, 0.82, 0x0284c7);
      b.box(1.4, 1.23, -2.8, 1.1, 0.45, 0.65, 0xb45309); // Wooden cabin
      b.box(0.5, 0.75, -2.8, 0.35, 0.75, 0.2, 0xf8fafc); // Iconic curved dhoni prow
      return true;
    }

    case 'mv9utheemupalace': {
      // Shaded sandy northern Haa Alif Atoll coral-stone royal compound
      b.box(0, 0, 0, 13.2, 0.65, 12.2, 0xfef3c7);
      b.box(0, 0.65, 0, 12.0, 0.18, 11.0, 0xf5ebd6);
      // Finely dressed pale Porites coral-stone perimeter wall & royal gateway
      const coralStone = 0xe7e5e4;
      b.box(-3.6, 0.83, 4.4, 4.4, 1.45, 0.48, coralStone);
      b.box(3.6, 0.83, 4.4, 4.4, 1.45, 0.48, coralStone);
      b.box(0, 0.83, -4.6, 11.6, 1.45, 0.48, coralStone);
      b.box(-5.6, 0.83, -0.1, 0.48, 1.45, 9.2, coralStone);
      b.box(5.6, 0.83, -0.1, 0.48, 1.45, 9.2, coralStone);
      // Carved coral-stone royal gateway & traditional island well
      b.box(0, 0.83, 4.4, 2.8, 0.25, 0.9, 0xd6d3d1);
      b.box(-3.4, 0.83, 2.2, 1.25, 0.9, 1.25, coralStone); // Historic coral well
      b.box(-3.4, 1.6, 2.2, 0.75, 0.14, 0.75, 0x0ea5e9);
      // UTHEEMU GANDUVARU (c. 1550s) — 500-Year-Old Carved Teak Sultan's Heritage Palace!
      // Elevated finely cut coral-stone plinth
      b.box(0, 0.83, -0.8, 7.6, 0.75, 5.4, coralStone);
      b.box(0, 0.83, 2.1, 2.0, 0.45, 0.75, 0xd6d3d1); // Coral entry steps
      // Warm hand-carved Maldivian teakwood walls & breezy veranda colonnade
      const teak = 0x78350f;
      const darkTeak = 0x451a03;
      const amberWood = 0x92400e;
      b.box(0, 1.58, -1.1, 6.4, 2.55, 4.0, teak);
      // Intricate carved wooden sliding lattice screens across front facade
      for (const lx of [-2.1, -0.7, 0.7, 2.1]) {
        b.box(lx, 1.8, 0.94, 1.0, 1.75, 0.16, amberWood);
        b.box(lx, 2.1, 0.98, 0.62, 1.1, 0.12, darkTeak);
      }
      // Carved timber veranda pillars
      for (const vx of [-3.3, -1.65, 0.0, 1.65, 3.3]) {
        b.box(vx, 1.58, 1.65, 0.28, 2.55, 0.28, darkTeak);
      }
      // Sweeping deep-eaved 16th-century Maldivian tiered hipped palm/shingle roof!
      b.box(0, 4.13, -0.7, 8.4, 0.65, 6.2, darkTeak);
      b.box(0, 4.78, -0.8, 7.0, 0.72, 4.9, teak);
      b.box(0, 5.5, -0.9, 5.4, 0.72, 3.6, amberWood);
      b.box(0, 6.22, -0.95, 3.6, 0.62, 2.3, teak);
      b.box(0, 6.84, -1.0, 2.0, 0.45, 1.15, darkTeak);
      // Ancient breadfruit & coconut palms shading the palace courtyard
      for (const [tx, tz] of [
        [-4.5, -3.2],
        [4.5, -3.2],
        [4.2, 2.5],
      ]) {
        b.box(tx, 0.83, tz, 0.36, 3.2, 0.36, 0x78350f);
        b.box(tx, 4.0, tz, 2.1, 1.1, 2.1, 0x15803d);
        b.box(tx, 4.95, tz, 1.3, 0.6, 1.3, 0x22c55e);
      }
      return true;
    }

    case 'mv9fuvahmulah': {
      // Deep equatorial Indian Ocean drop-off in front + solitary one-island atoll behind!
      b.box(0, 0, 2.8, 13.6, 0.55, 6.6, 0x1e3a8a);
      b.box(0, 0.52, 2.9, 13.0, 0.14, 5.8, 0x0284c7, { opacity: 0.78 });
      // Glistening white Thoondu smooth coral-pebble shoreline curve
      b.box(0, 0.4, -0.4, 12.6, 0.72, 2.4, 0xf8fafc);
      // Lush closed single-island atoll interior (emerald fern & taro forest)
      b.box(0, 0.4, -3.6, 13.0, 1.05, 5.2, 0x15803d);
      // UNIQUE INLAND FRESHWATER LAKE (Bandaara Kilhi) nestled inside the island!
      b.box(-1.6, 1.32, -3.4, 5.4, 0.24, 3.2, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.25 });
      b.box(-1.6, 1.5, -3.4, 4.6, 0.1, 2.4, 0x2dd4bf, { opacity: 0.75 });
      // Wooden wetland viewing jetty & lush tropical palms/ferns ringing the lake
      b.box(-1.6, 1.52, -1.9, 0.75, 0.16, 1.6, 0x92400e);
      for (const [tx, tz] of [
        [-5.2, -3.6],
        [-4.4, -1.8],
        [2.6, -4.4],
        [4.5, -2.8],
        [1.8, -2.0],
      ]) {
        b.box(tx, 1.45, tz, 0.34, 2.3, 0.34, 0x78350f);
        b.box(tx, 3.65, tz, 1.85, 0.75, 1.85, 0x16a34a);
        b.box(tx, 4.3, tz, 1.15, 0.45, 1.15, 0x22c55e);
      }
      // Deep reef coral wall descending from Thoondu pebble beach
      for (const [cx, cz, col] of [
        [-4.2, 0.8, 0xf97316],
        [-1.8, 0.9, 0xec4899],
        [4.2, 0.8, 0xa855f7],
      ]) {
        b.box(cx, 0.55, cz, 1.3, 0.7, 1.1, col);
      }
      // MAGNIFICENT STRIPED TIGER SHARK cruising the deep equatorial harbour drop-off!
      const sharkGrey = 0x475569;
      const stripeDark = 0x1e293b;
      const belly = 0xf1f5f9;
      b.box(-1.4, 2.15, 3.4, 1.5, 0.85, 1.35, sharkGrey); // Blunt tiger shark snout
      b.box(0.5, 2.2, 3.4, 2.6, 1.05, 1.45, sharkGrey); // Muscular torso
      b.box(0.2, 1.95, 3.4, 3.6, 0.32, 1.2, belly);
      b.box(2.5, 2.25, 3.4, 1.7, 0.72, 0.92, sharkGrey); // Tail stock
      // Sweeping shark dorsal, pectoral & asymmetric caudal tail fins
      b.box(0.2, 3.25, 3.4, 0.9, 1.05, 0.24, sharkGrey);
      b.box(-0.4, 2.1, 4.65, 1.1, 0.22, 1.3, sharkGrey);
      b.box(-0.4, 2.1, 2.15, 1.1, 0.22, 1.3, sharkGrey);
      b.box(3.6, 2.05, 3.4, 0.62, 2.25, 0.26, sharkGrey);
      b.box(4.1, 3.35, 3.4, 0.55, 1.1, 0.22, sharkGrey);
      // Signature vertical dark tiger stripes along the flanks!
      for (const sx of [-0.4, 0.3, 1.0, 1.7, 2.4]) {
        b.box(sx, 2.55, 3.4, 0.24, 0.72, 1.5, stripeDark);
      }
      return true;
    }

    case 'mv9thulusdhoosurf': {
      // Kaafu Atoll turquoise reef lagoon & outer pass
      b.box(0, 0, 0, 13.6, 0.5, 12.2, 0x0284c7);
      b.box(0, 0.46, 0, 13.0, 0.15, 11.4, 0x38bdf8, { opacity: 0.78 });
      // Thulusdhoo vibrant surf island shoreline on left-rear
      b.box(-4.0, 0.45, -2.6, 5.4, 0.75, 6.2, 0xfef3c7);
      // Colorful Maldivian pastel surf guesthouses & timber surf jetty!
      b.box(-4.6, 1.2, -3.4, 2.2, 1.75, 2.0, 0xfb7185); // Coral-pink surf shack
      b.box(-4.6, 2.95, -3.4, 2.5, 0.42, 2.3, 0x0ea5e9);
      b.box(-2.4, 1.2, -4.0, 1.9, 1.55, 1.8, 0xfde047); // Sunny yellow surf cafe
      b.box(-2.4, 2.75, -4.0, 2.2, 0.38, 2.1, 0xf97316);
      // Wooden surf jetty reaching into the turquoise channel
      b.box(-1.2, 0.95, -0.4, 3.6, 0.2, 1.05, 0xb45309);
      for (const jx of [-2.4, -1.0, 0.4]) {
        b.box(jx, 0.35, -0.4, 0.2, 0.65, 0.2, 0x78350f);
      }
      // Island coconut palms
      for (const [px, pz] of [
        [-5.6, -0.8],
        [-3.2, -1.6],
      ]) {
        b.box(px, 1.2, pz, 0.3, 2.7, 0.3, 0x78350f);
        b.box(px, 3.9, pz, 1.7, 0.45, 1.7, 0x16a34a);
      }
      // ICONIC COKE'S RIGHT-HAND HOLLOW TURQUOISE SURF BARREL peeling over the reef!
      for (let i = 0; i < 8; i++) {
        const wx = -0.6 + i * 0.78;
        const wz = 2.8 - i * 0.22;
        const waveH = 2.8 + Math.sin((i / 7) * Math.PI) * 1.45;
        // Rising steep translucent aquamarine wave face
        b.box(wx, 0.55, wz + 0.7, 0.82, waveH * 0.45, 1.15, 0x06b6d4, { opacity: 0.85 });
        b.box(wx, 0.55 + waveH * 0.42, wz + 0.25, 0.82, waveH * 0.48, 0.88, 0x22d3ee, { opacity: 0.82 });
        // Curling overhanging hollow wave lip & pitching white surf foam!
        b.box(wx, 0.55 + waveH * 0.85, wz - 0.55, 0.82, 0.58, 1.35, 0x67e8f9, { opacity: 0.85 });
        b.box(wx, 0.55 + waveH * 0.72, wz - 1.35, 0.84, 0.55, 0.65, 0xffffff); // Foaming crest lip
        b.box(wx, 0.58, wz - 1.55, 0.88, 0.22, 1.1, 0xf8fafc, { opacity: 0.9 }); // Whitewater spray
      }
      // Tiny vibrant surfboard carving cleanly inside the turquoise barrel!
      b.box(1.5, 1.45, 1.9, 1.15, 0.14, 0.42, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      b.box(1.5, 1.59, 1.9, 0.3, 0.62, 0.28, 0xe11d48); // Surfer silhouette
      return true;
    }

    case 'mv9fulhadhoolagoon': {
      // Remote Baa Atoll electric-cyan natural lagoon & coral bommies
      b.box(0, 0, 0, 13.6, 0.48, 12.4, 0x0891b2);
      b.box(0, 0.44, 0, 13.0, 0.16, 11.6, 0x22d3ee, { opacity: 0.8 });
      // Luminous glowing neon-turquoise natural swimming pool basin!
      b.box(1.8, 0.52, 2.0, 7.6, 0.14, 6.2, 0x67e8f9, {
        emissive: 0x06b6d4,
        emissiveIntensity: 0.4,
        opacity: 0.85,
      });
      // Untouched powdery snow-white curving beach & wild palm sanctuary on back-left
      b.box(-2.4, 0.48, -2.4, 8.4, 0.52, 5.4, 0xffffff);
      b.box(-4.4, 0.48, 1.6, 4.4, 0.45, 4.2, 0xffffff);
      b.box(-3.2, 1.0, -3.0, 6.4, 0.45, 3.8, 0x16a34a); // Untouched wild tropical foliage
      // Signature dramatic LEANING COCONUT PALMS arching gracefully out over the glassy lagoon!
      const leaningPalms: [number, number, number, number][] = [
        [-1.8, -0.8, 0.38, 0.22],
        [-3.2, 1.6, 0.36, 0.18],
        [0.4, -2.2, 0.34, 0.26],
      ];
      for (const [px, pz, dx, dz] of leaningPalms) {
        for (let s = 0; s < 6; s++) {
          b.box(px + s * dx, 1.0 + s * 0.5, pz + s * dz, 0.28, 0.56, 0.28, 0x78350f);
        }
        const tipX = px + 6 * dx;
        const tipZ = pz + 6 * dz;
        b.box(tipX, 4.0, tipZ, 1.95, 0.45, 1.95, 0x16a34a);
        b.box(tipX, 4.42, tipZ, 1.15, 0.32, 1.15, 0x22c55e);
        // Coconuts tucked beneath the crown
        b.box(tipX, 3.75, tipZ, 0.45, 0.26, 0.45, 0x92400e);
      }
      // Dense upright palm forest behind the wild beach
      for (const [px, pz] of [
        [-5.2, -3.6],
        [-3.2, -4.0],
        [-1.0, -4.2],
        [-5.2, -1.0],
      ]) {
        b.box(px, 1.35, pz, 0.32, 2.8, 0.32, 0x78350f);
        b.box(px, 4.15, pz, 1.85, 0.55, 1.85, 0x15803d);
        b.box(px, 4.65, pz, 1.1, 0.35, 1.1, 0x22c55e);
      }
      // Subtle shallow coral bommies & a sea turtle gliding in the electric-cyan natural pool
      b.box(4.2, 0.55, 3.4, 1.5, 0.52, 1.3, 0xf97316);
      b.box(4.6, 0.55, -1.2, 1.4, 0.48, 1.2, 0xec4899);
      // Graceful green sea turtle visible from the water's edge
      b.box(1.4, 0.72, 2.2, 0.85, 0.26, 0.7, 0x15803d);
      b.box(1.9, 0.7, 2.2, 0.3, 0.2, 0.26, 0x22c55e);
      b.box(1.5, 0.7, 2.75, 0.42, 0.12, 0.45, 0x22c55e);
      b.box(1.5, 0.7, 1.65, 0.42, 0.12, 0.45, 0x22c55e);
      // Distant tiny white Maldivian village beach shelter nestled in the trees
      b.box(-4.8, 1.0, 2.8, 1.45, 1.05, 1.25, 0xf8fafc);
      b.box(-4.8, 2.05, 2.8, 1.75, 0.38, 1.55, 0xb45309);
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
