import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 3 — Indonesia (13), Vietnam (13), South Korea (13) = 39 models
export function buildDeepStep3IdVnKrVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇮🇩 INDONESIA (13)
    // ==========================================
    case 'id3prambanan': {
      // Lush Javanese grass park & raised dark volcanic andesite temple terrace
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x2f6e3a);
      b.box(0, 0.55, 0, 11.0, 0.65, 9.2, 0x57534e);
      b.box(0, 1.2, 0, 9.8, 0.35, 8.0, 0x78716c);
      // Helper-like layered fluted Trimurti candi spires: Shiva (center 47m), Vishnu (left), Brahma (right)
      const candis: [number, number, number, number][] = [
        [0, -0.9, 3.0, 10.6], // Candi Shiva Mahadeva (tallest center spire)
        [-3.4, -0.9, 2.3, 7.6], // Candi Vishnu (north)
        [3.4, -0.9, 2.3, 7.6], // Candi Brahma (south)
      ];
      for (const [cx, cz, cw, ch] of candis) {
        // Stepped volcanic andesite plinth & cardinal stairways
        b.box(cx, 1.55, cz, cw + 0.5, 1.0, cw + 0.5, 0x44403c);
        b.box(cx, 1.55, cz + cw * 0.62, 0.85, 0.9, 0.7, 0x57534e);
        // Inner sanctuary body with glowing candlelit doorway
        b.box(cx, 2.55, cz, cw, ch * 0.28, cw, 0x57534e);
        b.box(cx, 2.65, cz + cw * 0.51, 0.65, 1.15, 0.16, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.7 });
        // Jagged stepped pyramidal tiers with corner ratna stupas
        const tiers = 5;
        for (let t = 0; t < tiers; t++) {
          const frac = 1 - t * 0.16;
          const tw = cw * frac;
          const ty = 2.55 + ch * 0.28 + t * (ch * 0.13);
          const th = ch * 0.135;
          b.box(cx, ty, cz, tw, th, tw, t % 2 === 0 ? 0x44403c : 0x57534e);
          // Corner lotus-bud pinnacles
          const off = tw * 0.45;
          b.box(cx - off, ty + th, cz - off, 0.26, 0.45, 0.26, 0x78716c);
          b.box(cx + off, ty + th, cz - off, 0.26, 0.45, 0.26, 0x78716c);
          b.box(cx - off, ty + th, cz + off, 0.26, 0.45, 0.26, 0x78716c);
          b.box(cx + off, ty + th, cz + off, 0.26, 0.45, 0.26, 0x78716c);
        }
        // Soaring crowning ratna finial
        const topY = 2.55 + ch * 0.93;
        b.box(cx, topY, cz, 0.55, 0.85, 0.55, 0x78716c);
        b.box(cx, topY + 0.85, cz, 0.28, 0.65, 0.28, 0xa8a29e);
      }
      // Three smaller opposite Vahana shrines (Nandi, Garuda, Hamsa)
      for (const vx of [-3.3, 0, 3.3]) {
        b.box(vx, 1.55, 2.55, 1.55, 1.5, 1.55, 0x57534e);
        b.box(vx, 3.05, 2.55, 1.15, 1.0, 1.15, 0x44403c);
        b.box(vx, 4.05, 2.55, 0.65, 0.85, 0.65, 0x78716c);
        b.box(vx, 4.9, 2.55, 0.28, 0.45, 0.28, 0xa8a29e);
      }
      // Javanese frangipani & palm accents on outer lawn
      b.box(-5.6, 0.55, 4.2, 0.35, 1.8, 0.35, 0x78350f);
      b.box(-5.6, 2.35, 4.2, 1.4, 0.75, 1.4, 0x15803d);
      b.box(5.6, 0.55, -4.1, 0.35, 2.0, 0.35, 0x78350f);
      b.box(5.6, 2.55, -4.1, 1.5, 0.8, 1.5, 0x166534);
      return true;
    }

    case 'id3ijen': {
      // Dark East Javanese basalt stratovolcano base
      b.box(0, 0, 0, 13.0, 1.2, 11.4, 0x1f2937);
      // Outer steep layered caldera walls surrounding the glowing crater basin
      b.box(0, 1.2, -4.1, 11.6, 4.2, 2.8, 0x334155);
      b.box(-1.6, 5.4, -4.4, 6.2, 1.8, 2.0, 0x475569);
      b.box(3.4, 5.4, -3.9, 3.8, 1.4, 1.8, 0x3f3f46);
      b.box(-5.0, 1.2, 0.2, 2.6, 3.6, 8.6, 0x27272a);
      b.box(5.0, 1.2, 0.2, 2.6, 3.9, 8.6, 0x334155);
      b.box(1.6, 1.2, 4.2, 8.8, 2.2, 2.4, 0x292524);
      // Luminous milky-turquoise acidic crater lake in caldera center
      b.box(0.5, 1.2, 0.0, 7.6, 1.4, 5.8, 0x06b6d4, { opacity: 0.86, emissive: 0x0891b2, emissiveIntensity: 0.25 });
      b.box(0.5, 2.6, 0.0, 6.6, 0.25, 4.8, 0x67e8f9, { opacity: 0.72, emissive: 0x22d3ee, emissiveIntensity: 0.3 });
      // Bright yellow sulfur crust deposits & fumarole pipes on the foreground shore
      b.box(-2.8, 2.0, 2.5, 2.8, 1.1, 2.4, 0xeab308);
      b.box(-2.3, 3.1, 2.4, 1.8, 0.75, 1.6, 0xfacc15);
      b.box(-1.6, 2.4, 3.1, 1.2, 0.55, 1.0, 0xfde047);
      // Iconic ELECTRIC-BLUE sulfur flames leaping from rocky solfatara vents!
      const flames: [number, number, number, number][] = [
        [-3.1, 3.1, 2.4, 2.1],
        [-2.3, 3.7, 2.1, 2.7],
        [-1.7, 2.95, 2.9, 1.8],
        [-3.5, 2.8, 1.6, 1.6],
        [-2.6, 3.2, 3.1, 1.5],
      ];
      for (const [fx, fy, fz, fh] of flames) {
        b.box(fx, fy, fz, 0.65, fh, 0.65, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 1.4, opacity: 0.9 });
        b.box(fx, fy + fh, fz, 0.35, 0.75, 0.35, 0x93c5fd, { emissive: 0x3b82f6, emissiveIntensity: 1.6, opacity: 0.85 });
      }
      // Drifting white-blue sulfurous steam plumes
      b.box(-2.4, 6.2, 1.9, 2.4, 0.95, 2.0, 0xe0f2fe, { opacity: 0.5 });
      b.box(-1.2, 7.1, 1.2, 2.8, 0.85, 2.2, 0xf8fafc, { opacity: 0.42 });
      // Tiny sulfur miner baskets & winding trail on southern rim
      b.box(1.5, 3.4, 4.1, 0.55, 0.4, 0.55, 0xfacc15);
      b.box(2.4, 3.4, 4.0, 0.55, 0.4, 0.55, 0xfde047);
      return true;
    }

    case 'id3toba': {
      // Deep sapphire supervolcano caldera water of Lake Toba
      b.box(0, 0, 0, 13.2, 0.65, 11.4, 0x0369a1);
      b.box(0, 0.65, 0, 12.8, 0.22, 11.0, 0x0ea5e9, { opacity: 0.75 });
      // Lush emerald shoreline of Samosir volcanic island & mountain backdrop
      b.box(1.2, 0.65, -0.9, 9.6, 1.15, 7.8, 0x166534);
      b.box(1.5, 1.8, -1.2, 8.6, 0.55, 6.6, 0x22c55e);
      b.box(3.4, 2.35, -3.5, 5.2, 3.4, 2.8, 0x15803d); // Samosir caldera ridge
      b.box(4.2, 5.75, -3.7, 3.2, 1.4, 2.0, 0x166534);
      // Two iconic Batak Toba Rumah Bolon stilt houses with soaring saddleback roofs!
      const houses: [number, number, number][] = [
        [-0.4, 0.2, 1.0],
        [3.1, 0.4, 0.85],
      ];
      for (const [hx, hz, s] of houses) {
        // Raised timber stilts
        b.box(hx - 1.1 * s, 2.35, hz - 1.5 * s, 0.3, 1.35, 0.3, 0x78350f);
        b.box(hx + 1.1 * s, 2.35, hz - 1.5 * s, 0.3, 1.35, 0.3, 0x78350f);
        b.box(hx - 1.1 * s, 2.35, hz + 1.5 * s, 0.3, 1.35, 0.3, 0x78350f);
        b.box(hx + 1.1 * s, 2.35, hz + 1.5 * s, 0.3, 1.35, 0.3, 0x78350f);
        // Dark timber living hall with red-white-black carved Batak gorga gable front
        b.box(hx, 3.7, hz, 2.5 * s, 1.45, 3.4 * s, 0x451a03);
        b.box(hx, 3.9, hz + 1.72 * s, 2.1 * s, 0.45, 0.14, 0xdc2626); // crimson gorga band
        b.box(hx, 4.4, hz + 1.72 * s, 1.8 * s, 0.32, 0.14, 0xf8fafc); // white gorga motif
        // Sweeping Batak saddleback thatched roof — dipped center, soaring front & back gables
        b.box(hx, 5.15, hz, 3.0 * s, 1.15, 3.8 * s, 0x292524);
        b.box(hx, 6.3, hz, 2.2 * s, 0.85, 2.6 * s, 0x3f3f46);
        // Dramatic upswept front prow peak
        b.box(hx, 6.0, hz + 2.0 * s, 2.2 * s, 1.45, 1.1 * s, 0x292524);
        b.box(hx, 7.45, hz + 2.35 * s, 1.4 * s, 1.1, 0.85 * s, 0x1c1917);
        b.box(hx, 8.55, hz + 2.55 * s, 0.55 * s, 0.75, 0.5 * s, 0xfef3c7); // buffalo-horn gable finial
        // Upswept rear gable peak
        b.box(hx, 6.0, hz - 2.0 * s, 2.2 * s, 1.35, 1.1 * s, 0x292524);
        b.box(hx, 7.35, hz - 2.3 * s, 1.3 * s, 0.95, 0.8 * s, 0x1c1917);
      }
      // Wooden lakeside jetty & traditional Batak canoe on Lake Toba
      b.box(-3.6, 0.85, 2.2, 2.8, 0.25, 1.1, 0x92400e);
      b.box(-4.6, 0.85, 3.8, 2.1, 0.35, 0.65, 0xb45309);
      b.box(-4.6, 1.2, 3.8, 0.5, 0.35, 0.45, 0xfef08a);
      return true;
    }

    case 'id3toraja': {
      // Terraced South Sulawesi highland village & emerald rice paddies
      b.box(0, 0, 0, 13.0, 0.7, 11.4, 0x15803d);
      b.box(0, 0.7, 0.4, 11.2, 0.55, 8.8, 0x78716c); // ceremonial village plaza
      b.box(-4.6, 0.7, -3.8, 3.6, 2.2, 3.2, 0x166534); // misty Toraja hill backdrop
      b.box(4.6, 0.7, -3.9, 3.4, 2.6, 3.0, 0x15803d);
      // Iconic grand TONGKONAN ancestral boat-roof house (left/center)
      const tx = -1.6;
      const tz = -0.2;
      // Tall carved stilts & central tulak somba prow support post
      b.box(tx - 1.3, 1.25, tz - 1.4, 0.32, 1.9, 0.32, 0x57260b);
      b.box(tx + 1.3, 1.25, tz - 1.4, 0.32, 1.9, 0.32, 0x57260b);
      b.box(tx - 1.3, 1.25, tz + 1.4, 0.32, 1.9, 0.32, 0x57260b);
      b.box(tx + 1.3, 1.25, tz + 1.4, 0.32, 1.9, 0.32, 0x57260b);
      b.box(tx, 1.25, tz + 2.95, 0.35, 4.9, 0.35, 0x78350f); // front roof-prow pillar
      // Stacked water buffalo horns adorning the front ceremonial post
      for (let by = 2.0; by <= 4.4; by += 0.6) {
        b.box(tx, by, tz + 3.18, 1.0, 0.16, 0.18, 0xfef3c7);
      }
      // Carved red, ochre, black, and white Tongkonan living chamber
      b.box(tx, 3.15, tz, 2.8, 1.75, 3.2, 0x7f1d1d);
      b.box(tx, 3.45, tz + 1.62, 2.4, 0.4, 0.15, 0xf59e0b);
      b.box(tx, 4.05, tz + 1.62, 2.2, 0.32, 0.15, 0xf8fafc);
      // Monumental hyper-exaggerated sweeping split-bamboo boat roof!
      b.box(tx, 4.9, tz, 3.4, 1.1, 3.6, 0x334155); // deep saddle center
      // Soaring front boat prow
      b.box(tx, 5.4, tz + 2.0, 2.8, 1.3, 1.3, 0x475569);
      b.box(tx, 6.7, tz + 2.7, 2.0, 1.5, 1.2, 0x334155);
      b.box(tx, 8.2, tz + 3.3, 1.2, 1.4, 1.0, 0x1e293b);
      b.box(tx, 9.6, tz + 3.7, 0.65, 0.9, 0.65, 0x94a3b8);
      // Soaring rear boat prow
      b.box(tx, 5.4, tz - 2.0, 2.8, 1.3, 1.3, 0x475569);
      b.box(tx, 6.7, tz - 2.7, 2.0, 1.5, 1.2, 0x334155);
      b.box(tx, 8.2, tz - 3.3, 1.2, 1.4, 1.0, 0x1e293b);
      b.box(tx, 9.6, tz - 3.7, 0.65, 0.9, 0.65, 0x94a3b8);
      // Matching smaller Alang rice granary facing across the village plaza
      const ax = 3.2;
      const az = 0.6;
      b.box(ax - 0.85, 1.25, az - 0.9, 0.26, 1.5, 0.26, 0x78350f);
      b.box(ax + 0.85, 1.25, az - 0.9, 0.26, 1.5, 0.26, 0x78350f);
      b.box(ax - 0.85, 1.25, az + 0.9, 0.26, 1.5, 0.26, 0x78350f);
      b.box(ax + 0.85, 1.25, az + 0.9, 0.26, 1.5, 0.26, 0x78350f);
      b.box(ax, 2.75, az, 2.0, 1.2, 2.2, 0x991b1b);
      b.box(ax, 3.95, az, 2.4, 0.85, 2.6, 0x475569);
      b.box(ax, 4.8, az + 1.4, 1.5, 1.3, 0.9, 0x334155);
      b.box(ax, 4.8, az - 1.4, 1.5, 1.3, 0.9, 0x334155);
      b.box(ax, 6.1, az + 1.8, 0.8, 0.85, 0.65, 0x1e293b);
      b.box(ax, 6.1, az - 1.8, 0.8, 0.85, 0.65, 0x1e293b);
      return true;
    }

    case 'id3beratan': {
      // Mirror-calm highland Lake Beratan water basin
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x0f766e);
      b.box(0, 0.6, 0, 12.6, 0.25, 11.0, 0x38bdf8, { opacity: 0.72 });
      // Misty green Bedugul caldera hills framing the rear shoreline
      b.box(-3.6, 0.6, -4.4, 5.2, 3.2, 2.4, 0x166534);
      b.box(3.4, 0.6, -4.5, 5.4, 2.7, 2.2, 0x15803d);
      b.box(0, 2.8, -4.3, 6.5, 0.85, 1.6, 0xf8fafc, { opacity: 0.55 }); // highland mist band
      // Small floating volcanic stone temple islet in Lake Beratan
      b.box(-0.8, 0.6, 0.5, 4.4, 0.85, 4.2, 0x57534e);
      b.box(-0.8, 1.45, 0.5, 3.8, 0.35, 3.6, 0x22c55e); // manicured temple turf
      // Iconic 11-tier black ijuk sugar-palm MERU pagoda tower!
      b.box(-0.8, 1.8, 0.5, 2.2, 1.25, 2.2, 0xb45309); // red-brick & carved sandstone shrine base
      b.box(-0.8, 2.05, 1.62, 0.7, 0.85, 0.16, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      for (let t = 0; t < 11; t++) {
        const w = 2.7 - t * 0.19;
        const y = 3.05 + t * 0.58;
        b.box(-0.8, y, 0.5, w, 0.34, w, 0x18181b); // black palm-fiber tiered eave
        b.box(-0.8, y + 0.34, 0.5, w * 0.68, 0.24, w * 0.68, 0x78350f); // recessed timber neck
      }
      b.box(-0.8, 9.45, 0.5, 0.28, 0.9, 0.28, 0xfacc15); // gilded spire finial
      // Companion 3-tier Meru islet beside it
      b.box(3.3, 0.6, 1.5, 2.5, 0.75, 2.5, 0x57534e);
      b.box(3.3, 1.35, 1.5, 1.4, 0.95, 1.4, 0x9a3412);
      for (let t = 0; t < 3; t++) {
        const w = 1.9 - t * 0.35;
        b.box(3.3, 2.3 + t * 0.65, 1.5, w, 0.38, w, 0x18181b);
        b.box(3.3, 2.68 + t * 0.65, 1.5, w * 0.6, 0.27, w * 0.6, 0x78350f);
      }
      // Balinese Candi Bentar split gate on foreground approach
      b.box(-2.4, 1.45, 2.1, 0.55, 2.1, 0.55, 0xb45309);
      b.box(-1.2, 1.45, 2.1, 0.55, 2.1, 0.55, 0xb45309);
      // Floating pink lotus pads & golden Balinese ceremonial umbrellas
      b.box(-4.1, 0.85, 2.8, 0.9, 0.14, 0.9, 0x16a34a);
      b.box(-4.1, 0.99, 2.8, 0.35, 0.22, 0.35, 0xf472b6);
      b.box(1.2, 0.85, 3.4, 0.8, 0.14, 0.8, 0x16a34a);
      b.box(1.2, 0.99, 3.4, 0.3, 0.2, 0.3, 0xf472b6);
      return true;
    }

    case 'id3gilimeno': {
      // Bright white coral seafloor & Gili Meno powder-sand beach bar
      b.box(0, 0, 0, 13.0, 0.65, 11.2, 0xfef3c7);
      b.box(-3.6, 0.65, -2.0, 5.2, 0.55, 6.4, 0xfde68a); // dry white coral sand shore
      // Swaying tropical coconut palms on the sandbar
      b.box(-5.1, 1.2, -3.5, 0.4, 3.8, 0.4, 0x92400e);
      b.box(-4.9, 5.0, -3.3, 2.4, 0.55, 2.4, 0x16a34a);
      b.box(-4.2, 5.5, -3.0, 1.6, 0.35, 1.6, 0x22c55e);
      // Iconic wooden overwater sunset ocean swing in the shallow turquoise tide!
      b.box(-3.8, 0.8, 1.8, 0.28, 3.4, 0.28, 0x78350f);
      b.box(-1.7, 0.8, 1.8, 0.28, 3.4, 0.28, 0x78350f);
      b.box(-2.75, 4.15, 1.8, 2.55, 0.28, 0.32, 0x92400e); // swing top crossbar
      b.box(-3.2, 2.15, 1.8, 0.08, 2.0, 0.08, 0xe7e5e4); // rope left
      b.box(-2.3, 2.15, 1.8, 0.08, 2.0, 0.08, 0xe7e5e4); // rope right
      b.box(-2.75, 2.05, 1.8, 1.1, 0.16, 0.45, 0xd97706); // timber swing seat
      // Underwater "Nest" circular sculpture ring (Jason deCaires Taylor) resting on seafloor!
      const cx = 2.4;
      const cz = 0.6;
      const count = 12;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2;
        const sx = cx + Math.cos(ang) * 2.55;
        const sz = cz + Math.sin(ang) * 2.55;
        // Stone marine-concrete human figure encrusted with pastel reef coral
        b.box(sx, 0.65, sz, 0.48, 1.25, 0.48, 0xd6d3d1);
        b.box(sx, 1.9, sz, 0.36, 0.36, 0.36, 0xe7e5e4);
      }
      // Inner embracing sculpture cluster & colorful live coral tufts
      b.box(cx, 0.65, cz, 1.1, 1.35, 1.1, 0xcbd5e1);
      b.box(cx + 1.1, 0.65, cz - 1.2, 0.6, 0.55, 0.6, 0xf43f5e); // pink coral
      b.box(cx - 1.3, 0.65, cz + 1.0, 0.65, 0.5, 0.65, 0xf59e0b); // amber brain coral
      b.box(cx + 0.5, 0.65, cz + 1.5, 0.55, 0.45, 0.55, 0xa855f7); // purple reef coral
      // Glowing tropical reef fish darting inside the sunken ring
      b.box(cx - 0.6, 2.1, cz + 0.5, 0.42, 0.2, 0.18, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.4 });
      b.box(cx + 0.8, 2.35, cz - 0.3, 0.42, 0.2, 0.18, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.4 });
      // Crystal-clear translucent turquoise ocean sheet submerging the sculpture reef
      b.box(1.2, 0.65, 0.6, 10.2, 2.25, 9.6, 0x22d3ee, { opacity: 0.42 });
      b.box(1.2, 2.9, 0.6, 10.2, 0.16, 9.6, 0x67e8f9, { opacity: 0.55 });
      return true;
    }

    case 'id3rinjani': {
      // Massive Lombok volcanic island base
      b.box(0, 0, 0, 13.0, 1.1, 11.6, 0x166534);
      // Outer towering volcanic caldera slopes rising highest at the 3,726 m Rinjani peak
      b.box(0, 1.1, -4.2, 11.4, 3.8, 2.6, 0x44403c);
      b.box(-3.0, 4.9, -4.3, 4.6, 3.6, 2.2, 0x57534e); // soaring 3,726m Rinjani summit ridge
      b.box(-3.2, 8.5, -4.4, 2.4, 1.5, 1.5, 0x78716c);
      b.box(3.4, 4.9, -4.0, 3.6, 1.9, 2.0, 0x57534e);
      b.box(-4.9, 1.1, 0.2, 2.6, 3.4, 8.4, 0x3f3f46);
      b.box(4.9, 1.1, 0.2, 2.6, 3.2, 8.4, 0x44403c);
      b.box(0, 1.1, 4.3, 10.6, 2.4, 2.2, 0x3f3f46);
      // Green alpine savanna rim highlights
      b.box(-4.9, 4.5, 0.5, 2.2, 0.45, 5.4, 0x65a30d);
      b.box(4.9, 4.3, 0.5, 2.2, 0.45, 5.4, 0x4d7c0f);
      // Deep crescent sapphire Segara Anak volcanic crater lake inside caldera
      b.box(0, 1.1, 0.2, 7.6, 1.55, 6.2, 0x1d4ed8);
      b.box(0, 2.65, 0.2, 7.2, 0.28, 5.8, 0x3b82f6, { opacity: 0.82 });
      // Iconic Mount Barujari — active miniature volcano cone rising right out of the lake!
      b.box(0.8, 2.65, 0.5, 3.2, 1.1, 3.0, 0x292524);
      b.box(0.8, 3.75, 0.5, 2.2, 1.15, 2.1, 0x1c1917);
      b.box(0.8, 4.9, 0.5, 1.3, 0.85, 1.3, 0x44403c);
      // Glowing volcanic vent & gentle white steam plume above Mount Barujari
      b.box(0.8, 5.75, 0.5, 0.65, 0.32, 0.65, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.25 });
      b.box(0.9, 6.3, 0.4, 1.2, 0.75, 1.1, 0xf1f5f9, { opacity: 0.62 });
      b.box(1.3, 7.1, 0.2, 1.8, 0.75, 1.5, 0xf8fafc, { opacity: 0.48 });
      return true;
    }

    case 'id3bunaken': {
      // Abyssal Sulawesi Sea blue trench floor on the right side
      b.box(0, 0, 0, 13.0, 0.6, 11.2, 0x0f172a);
      // Translucent deep cobalt abyssal ocean cutaway volume
      b.box(2.5, 0.6, 0, 7.6, 5.6, 10.6, 0x0369a1, { opacity: 0.36 });
      b.box(0, 6.2, 0, 12.6, 0.22, 10.8, 0x38bdf8, { opacity: 0.62 }); // shimmering ocean surface
      // Sheer vertical limestone reef drop-off cliff plunging on the left!
      b.box(-3.6, 0.6, 0, 5.2, 5.2, 10.0, 0x57534e);
      b.box(-3.6, 5.8, 0, 5.0, 0.45, 9.8, 0x2dd4bf, { opacity: 0.85 }); // sunlit turquoise shallow reef flat
      // Vibrant Coral Triangle vertical wall encrusted with rainbow table corals & sea fans!
      const corals: [number, number, number, number, number, number, number][] = [
        [-0.75, 4.7, -2.6, 1.2, 0.45, 1.4, 0xf43f5e], // crimson table coral
        [-0.8, 3.8, -0.4, 1.35, 0.55, 1.5, 0xf97316], // bright orange reef shelf
        [-0.75, 2.7, 2.0, 1.2, 0.6, 1.4, 0xa855f7], // magenta sea fan
        [-0.85, 1.6, -1.6, 1.15, 0.65, 1.3, 0xeab308], // golden sponge cluster
        [-0.75, 4.5, 2.7, 1.1, 0.45, 1.2, 0xec4899], // hot-pink gorgonian fan
        [-0.8, 2.2, 0.3, 1.0, 0.55, 1.1, 0x10b981], // emerald soft coral
        [-0.85, 3.4, 3.4, 1.0, 0.5, 1.1, 0x06b6d4], // cyan staghorn coral
      ];
      for (const [cx, cy, cz, sx, sy, sz, col] of corals) {
        b.box(cx, cy, cz, sx, sy, sz, col, { emissive: col, emissiveIntensity: 0.18 });
      }
      // Gliding green sea turtle hovering over the abyssal coral rim
      b.box(1.5, 4.3, -0.8, 1.4, 0.35, 1.15, 0x15803d); // turtle shell
      b.box(2.35, 4.35, -0.8, 0.42, 0.25, 0.38, 0x22c55e); // turtle head
      b.box(1.8, 4.3, -1.65, 0.45, 0.14, 0.7, 0x16a34a); // flipper
      b.box(1.8, 4.3, 0.05, 0.45, 0.14, 0.7, 0x16a34a); // flipper
      // Swirling school of glowing golden-yellow anthias reef fish
      for (const [fx, fy, fz] of [
        [2.8, 3.2, 1.6],
        [3.5, 3.6, 2.2],
        [2.3, 2.6, 2.5],
        [4.0, 2.9, 1.0],
        [3.1, 2.1, -2.0],
      ]) {
        b.box(fx, fy, fz, 0.42, 0.2, 0.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Traditional Manado wooden dive boat floating on the surface above the drop-off
      b.box(2.6, 6.35, -1.8, 3.2, 0.5, 1.25, 0xf8fafc);
      b.box(2.6, 6.85, -1.8, 1.9, 0.55, 1.05, 0x0284c7);
      return true;
    }

    case 'id3kelimutu': {
      // Rugged dark-gray & rust volcanic massif of Flores’s Mount Kelimutu
      b.box(0, 0, 0, 13.2, 1.2, 11.4, 0x292524);
      b.box(0, 1.2, 0, 12.2, 2.2, 10.4, 0x44403c);
      // Crater rims framing three separate tri-color mineral basins!
      // Dividing volcanic ridges
      b.box(-1.6, 3.4, 0.2, 0.9, 1.8, 8.8, 0x57534e); // sharp wall separating western lake
      b.box(2.2, 3.4, 0.2, 6.8, 1.7, 0.9, 0x78716c); // razor-thin septum dividing the twin eastern lakes
      b.box(0, 3.4, -4.6, 11.6, 2.0, 1.4, 0x44403c);
      b.box(0, 3.4, 4.6, 11.6, 1.6, 1.4, 0x44403c);
      b.box(-5.6, 3.4, 0, 1.4, 2.1, 10.0, 0x44403c);
      b.box(5.6, 3.4, 0, 1.4, 2.2, 10.0, 0x57534e);
      // Lake 1 (West): Tiwu Ata Mbupu — deep midnight-blue / obsidian mineral crater
      b.box(-3.6, 2.9, 0.0, 3.2, 0.95, 7.6, 0x1e3a8a);
      b.box(-3.6, 3.85, 0.0, 2.9, 0.2, 7.0, 0x1d4ed8, { opacity: 0.8 });
      // Lake 2 (Northeast): Tiwu Nuwa Muri Koo Fai — luminous electric turquoise mineral crater!
      b.box(2.2, 2.9, -2.3, 5.8, 0.95, 3.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(2.2, 3.85, -2.3, 5.2, 0.2, 3.1, 0x67e8f9, { opacity: 0.85, emissive: 0x22d3ee, emissiveIntensity: 0.3 });
      // Lake 3 (Southeast): Tiwu Ata Polo — rich emerald-jade / rust-rimmed mineral crater!
      b.box(2.2, 2.9, 2.4, 5.8, 0.95, 3.6, 0x059669, { emissive: 0x047857, emissiveIntensity: 0.25 });
      b.box(2.2, 3.85, 2.4, 5.2, 0.2, 3.1, 0x34d399, { opacity: 0.8 });
      // Summit stone lookout monument at the tri-crater peak
      b.box(-1.4, 5.2, 0.2, 1.8, 0.65, 1.8, 0xd6d3d1);
      b.box(-1.4, 5.85, 0.2, 0.45, 1.3, 0.45, 0xe7e5e4);
      // Morning Flores cloud wisps drifting past the peak
      b.box(-4.2, 5.9, -3.5, 3.0, 0.6, 2.0, 0xf8fafc, { opacity: 0.55 });
      b.box(4.2, 6.1, 3.2, 2.8, 0.55, 1.8, 0xf8fafc, { opacity: 0.5 });
      return true;
    }

    case 'id3derawan': {
      // Split Bornean archipelago diorama: left turquoise reef lagoon, right Kakaban jungle jellyfish lake!
      b.box(0, 0, 0, 13.0, 0.6, 11.2, 0x0284c7);
      // Left: crystal-clear turquoise Derawan reef shallows & sandbar
      b.box(-3.2, 0.6, 0, 6.2, 0.35, 10.6, 0x22d3ee, { opacity: 0.82 });
      // Timber boardwalk pier & two stilted overwater wooden cottages
      b.box(-3.2, 1.15, 2.6, 5.2, 0.22, 0.9, 0x92400e);
      for (const cx of [-4.6, -1.8]) {
        b.box(cx - 0.85, 0.6, -0.5, 0.22, 0.85, 0.22, 0x78350f);
        b.box(cx + 0.85, 0.6, -0.5, 0.22, 0.85, 0.22, 0x78350f);
        b.box(cx - 0.85, 0.6, 1.5, 0.22, 0.85, 0.22, 0x78350f);
        b.box(cx + 0.85, 0.6, 1.5, 0.22, 0.85, 0.22, 0x78350f);
        b.box(cx, 1.45, 0.5, 2.2, 0.2, 2.5, 0xb45309); // deck
        b.box(cx, 1.65, 0.2, 1.8, 1.35, 1.8, 0xfef3c7); // cottage walls
        b.box(cx, 3.0, 0.2, 2.3, 0.65, 2.3, 0x78350f); // hipped thatch roof
        b.box(cx, 3.65, 0.2, 1.3, 0.45, 1.3, 0x92400e);
      }
      // Right: Uplifted limestone jungle ring enclosing Kakaban’s prehistoric Jellyfish Lake!
      b.box(3.2, 0.6, -4.4, 6.2, 2.3, 1.8, 0x166534);
      b.box(3.2, 0.6, 4.4, 6.2, 2.0, 1.8, 0x15803d);
      b.box(5.6, 0.6, 0, 1.5, 2.5, 7.8, 0x166534);
      b.box(0.5, 0.6, 0, 1.2, 1.9, 8.2, 0x15803d);
      // Translucent emerald marine lake filled with glowing golden stingless jellyfish!
      b.box(3.1, 0.6, 0, 4.4, 1.7, 7.2, 0x0f766e, { opacity: 0.58 });
      const jellies: [number, number, number][] = [
        [2.2, 1.55, -2.0],
        [3.6, 1.75, -1.0],
        [2.8, 1.45, 0.5],
        [4.1, 1.65, 1.8],
        [2.1, 1.8, 2.2],
        [3.4, 1.35, -2.6],
      ];
      for (const [jx, jy, jz] of jellies) {
        b.box(jx, jy, jz, 0.55, 0.35, 0.55, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.75 });
        b.box(jx, jy - 0.3, jz, 0.28, 0.3, 0.28, 0xfde047, { opacity: 0.8 });
      }
      // Rainforest palm crowns on Kakaban ridge
      b.box(5.4, 3.1, -2.4, 1.6, 1.2, 1.6, 0x22c55e);
      b.box(5.5, 3.1, 2.0, 1.5, 1.1, 1.5, 0x16a34a);
      return true;
    }

    case 'id3tanjungputing': {
      // Tannin-rich obsidian "blackwater" Sekonyer River winding through Bornean peat-swamp forest
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x1c1917);
      b.box(0, 0.6, 0, 4.4, 0.22, 11.0, 0x292524, { opacity: 0.9 }); // dark mirror river channel
      // Dense emerald Bornean rainforest riverbanks left & right
      b.box(-4.3, 0.6, 0, 4.4, 1.0, 11.0, 0x14532d);
      b.box(4.3, 0.6, 0, 4.4, 1.0, 11.0, 0x14532d);
      // Towering dipterocarp rainforest trees & nipa palms along both banks
      const trees: [number, number, number][] = [
        [-4.5, -3.2, 5.2],
        [-3.9, 1.2, 4.4],
        [-4.8, 3.8, 3.8],
        [4.4, -2.8, 5.0],
        [4.1, 2.2, 4.3],
      ];
      for (const [tx, tz, th] of trees) {
        b.box(tx, 1.6, tz, 0.55, th, 0.55, 0x78350f);
        b.box(tx, 1.6 + th, tz, 2.6, 1.4, 2.6, 0x15803d);
        b.box(tx, 3.0 + th, tz, 1.8, 0.9, 1.8, 0x22c55e);
      }
      // Camp Leakey timber feeding platform & bright rust-orange Bornean orangutans!
      b.box(-2.9, 1.6, -0.8, 2.0, 1.5, 2.0, 0x92400e); // wooden stilts/platform
      b.box(-2.9, 3.1, -0.8, 2.3, 0.22, 2.3, 0xb45309);
      // Orangutan mother & baby on the platform and high branch
      b.box(-2.7, 3.32, -0.6, 0.72, 0.95, 0.65, 0xea580c); // adult orangutan torso
      b.box(-2.7, 4.27, -0.6, 0.52, 0.48, 0.52, 0xc2410c); // head
      b.box(-3.6, 5.8, 1.2, 0.62, 0.85, 0.58, 0xf97316); // canopy orangutan swinging
      b.box(-3.6, 6.65, 1.2, 0.45, 0.42, 0.45, 0xea580c);
      // Iconic wooden two-deck Bornean KLOTOK river houseboat cruising the blackwater!
      b.box(0.2, 0.8, 0.8, 1.85, 0.65, 5.2, 0xb45309); // wooden hull
      b.box(0.2, 1.45, 0.4, 1.65, 0.95, 3.6, 0xf8fafc); // lower deck cabin
      b.box(0.2, 2.4, 0.4, 1.9, 0.22, 3.9, 0x0284c7); // upper viewing deck awning
      b.box(0.2, 2.62, 1.6, 0.7, 0.4, 0.7, 0xfacc15); // warm deck lantern/chairs
      b.box(0.2, 1.8, 2.7, 0.35, 0.35, 0.35, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 }); // bow lamp
      return true;
    }

    case 'id3waerebo': {
      // High-altitude emerald mountain amphitheater of Flores
      b.box(0, 0, 0, 13.0, 0.8, 11.4, 0x166534);
      b.box(0, 0.8, 0.4, 9.8, 0.45, 8.6, 0x22c55e); // lush village clearing
      // Steep forested mountain backdrop walls & rolling cloud mists
      b.box(0, 0.8, -4.6, 12.6, 4.2, 2.2, 0x14532d);
      b.box(-5.2, 0.8, -1.2, 2.4, 3.2, 7.6, 0x15803d);
      b.box(5.2, 0.8, -1.2, 2.4, 3.0, 7.6, 0x15803d);
      // Central Compang circular stone ancestral altar
      b.box(0, 1.25, 2.0, 2.2, 0.45, 2.2, 0x78716c);
      b.box(0, 1.7, 2.0, 1.4, 0.25, 1.4, 0xa8a29e);
      // Iconic semicircle of 7 soaring conical MBARU NIANG thatched cloud-village houses!
      const huts: [number, number, number][] = [
        [0, -2.1, 1.18], // central main ceremonial Mbaru Niang
        [-2.7, -1.5, 0.95],
        [2.7, -1.5, 0.95],
        [-3.5, 0.8, 0.88],
        [3.5, 0.8, 0.88],
        [-2.2, 3.1, 0.82],
        [2.2, 3.1, 0.82],
      ];
      for (const [hx, hz, s] of huts) {
        b.box(hx, 1.25, hz, 1.5 * s, 0.6, 1.5 * s, 0x78350f); // wooden stilt base
        // Steep 5-tier palm-thatch cone tapering sharply to a horn finial
        for (let t = 0; t < 6; t++) {
          const w = (2.35 - t * 0.34) * s;
          const y = 1.85 + t * 0.72 * s;
          b.box(hx, y, hz, w, 0.74 * s, w, t % 2 === 0 ? 0x44403c : 0x57534e);
        }
        b.box(hx, 1.85 + 4.35 * s, hz, 0.24 * s, 0.75 * s, 0.24 * s, 0xd6d3d1); // ancestral roof finial
      }
      // Floating highland cloud ribbons cradling the mountain peaks
      b.box(-3.6, 4.9, -4.1, 4.2, 0.75, 2.2, 0xf8fafc, { opacity: 0.65 });
      b.box(3.4, 5.1, -4.0, 4.0, 0.75, 2.2, 0xf8fafc, { opacity: 0.62 });
      return true;
    }

    case 'id3lempuyang': {
      // Sacred Balinese mountain sanctuary stone terrace
      b.box(0, 0, 0, 13.0, 0.8, 11.6, 0x57534e);
      b.box(0, 0.8, 2.2, 10.6, 0.55, 6.2, 0xd6d3d1); // pale carved temple courtyard
      // Reflective mirror-like foreground pool (iconic reflection effect)
      b.box(0, 1.35, 3.4, 5.2, 0.14, 3.0, 0x38bdf8, { opacity: 0.72 });
      // Twin soaring intricately stepped Balinese CANDI BENTAR "Gates of Heaven"!
      for (const side of [-1, 1]) {
        const gx = side * 2.15;
        const gz = 1.2;
        b.box(gx, 1.35, gz, 1.85, 1.2, 1.85, 0xd6d3d1);
        b.box(gx, 2.55, gz, 1.65, 1.2, 1.65, 0xe7e5e4);
        b.box(gx, 3.75, gz, 1.4, 1.15, 1.4, 0xd6d3d1);
        b.box(gx, 4.9, gz, 1.12, 1.1, 1.12, 0xf5f5f4);
        b.box(gx, 6.0, gz, 0.82, 1.0, 0.82, 0xd6d3d1);
        b.box(gx, 7.0, gz, 0.52, 0.9, 0.52, 0xf5f5f4);
        b.box(gx, 7.9, gz, 0.28, 0.65, 0.28, 0xa8a29e);
        // Carved inner vertical cleavage face (sheer straight split plane)
        b.box(side * 1.25, 1.35, gz, 0.18, 6.4, 1.3, 0xa8a29e);
        // Balinese golden ceremonial temple umbrellas (tedung) flanking the gate
        b.box(side * 3.85, 1.35, 2.3, 0.18, 2.8, 0.18, 0x78350f);
        b.box(side * 3.85, 4.15, 2.3, 1.15, 0.35, 1.15, 0xfacc15);
      }
      // Sea of fluffy white highland clouds separating the temple from Mount Agung
      b.box(0, 1.2, -1.6, 12.2, 1.1, 3.2, 0xf8fafc, { opacity: 0.75 });
      b.box(-3.6, 2.2, -2.0, 4.0, 0.85, 2.6, 0xf1f5f9, { opacity: 0.68 });
      b.box(3.6, 2.2, -2.0, 4.0, 0.85, 2.6, 0xf1f5f9, { opacity: 0.68 });
      // Soaring symmetrical volcanic cone of sacred 3,031 m MOUNT AGUNG centered through the gate!
      b.box(0, 0.8, -4.1, 9.0, 2.2, 3.2, 0x334155);
      b.box(0, 3.0, -4.2, 6.8, 2.1, 2.8, 0x475569);
      b.box(0, 5.1, -4.2, 4.6, 2.0, 2.2, 0x64748b);
      b.box(0, 7.1, -4.2, 2.6, 1.8, 1.6, 0x475569);
      b.box(0, 8.9, -4.2, 1.3, 0.85, 1.0, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.35 }); // sunrise-kissed peak
      return true;
    }

    // ==========================================
    // 🇻🇳 VIETNAM (13)
    // ==========================================
    case 'vn3hue': {
      // Tranquil Perfume River & imperial lotus moat foreground
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x0284c7);
      b.box(0, 0.6, 3.4, 12.6, 0.2, 3.8, 0x38bdf8, { opacity: 0.76 });
      // Stone citadel bastion & green river embankment
      b.box(-1.8, 0.6, -1.2, 8.8, 1.4, 6.6, 0x57534e);
      b.box(-1.8, 2.0, -1.2, 8.2, 0.35, 6.0, 0x78716c);
      // Iconic NGỌ MÔN (Noon Gate) of the Huế Imperial Citadel with 5 portals & golden-tiled Five-Phoenix Pavilion
      b.box(-2.0, 2.35, -0.6, 6.8, 1.8, 2.8, 0x64748b); // massive stone U-shaped gate wall
      b.box(-2.0, 2.35, 0.82, 1.25, 1.35, 0.2, 0x1e293b); // imperial central arch
      b.box(-3.8, 2.35, 0.82, 0.85, 1.05, 0.2, 0x1e293b); // side arch
      b.box(-0.2, 2.35, 0.82, 0.85, 1.05, 0.2, 0x1e293b); // side arch
      // Scarlet lacquered colonnade & double-tiered imperial yellow glazed-tile roofs
      b.box(-2.0, 4.15, -0.6, 5.2, 1.25, 2.2, 0xb91c1c);
      b.box(-2.0, 5.4, -0.6, 6.0, 0.5, 2.9, 0xeab308); // lower golden imperial eaves
      b.box(-2.0, 5.9, -0.6, 3.4, 0.95, 1.6, 0x991b1b);
      b.box(-2.0, 6.85, -0.6, 4.1, 0.55, 2.2, 0xfacc15); // upper golden Five-Phoenix roof
      // Stone imperial bridge crossing the lotus moat
      b.box(-2.0, 0.85, 3.2, 1.8, 0.45, 3.6, 0xd6d3d1);
      // Iconic 7-story octagonal brick THIEN MU PAGODA on grassy riverbank mound (right)
      b.box(4.2, 0.6, -1.8, 3.8, 1.7, 4.2, 0x15803d);
      b.box(4.2, 2.3, -1.8, 2.6, 0.55, 2.6, 0xd6d3d1);
      for (let tier = 0; tier < 7; tier++) {
        const tw = 2.05 - tier * 0.19;
        const ty = 2.85 + tier * 1.0;
        b.box(4.2, ty, -1.8, tw, 0.72, tw, 0xb45309); // warm ochre-terracotta octagonal shaft
        b.box(4.2, ty + 0.72, -1.8, tw + 0.42, 0.28, tw + 0.42, 0x475569); // upturned slate-tile eave
      }
      b.box(4.2, 9.85, -1.8, 0.28, 0.95, 0.28, 0xfacc15); // pagoda spire finial
      return true;
    }

    case 'vn3sondoong': {
      // Dramatic cutaway of Hang Sơn Đoòng — the world’s largest cave!
      b.box(0, 0, 0, 13.0, 0.7, 11.4, 0x292524);
      // Subterranean emerald turquoise river flowing across the cave floor
      b.box(1.8, 0.7, 0.5, 4.4, 0.28, 10.6, 0x0d9488, { opacity: 0.85 });
      b.box(1.8, 0.98, 0.5, 3.6, 0.14, 10.0, 0x2dd4bf, { opacity: 0.7 });
      // Colossal arching karst limestone cavern walls & vaulted ceiling (open cutaway front)
      b.box(-5.2, 0.7, -0.5, 2.4, 7.8, 9.8, 0x44403c);
      b.box(5.2, 0.7, -0.5, 2.4, 7.8, 9.8, 0x57534e);
      b.box(0, 0.7, -4.6, 12.6, 8.2, 2.0, 0x3f3f46);
      // Vaulted limestone ceiling framing a huge collapsed DOLINE skylight opening!
      b.box(-3.8, 8.5, -0.5, 4.8, 1.3, 9.4, 0x57534e);
      b.box(3.8, 8.5, -0.5, 4.8, 1.3, 9.4, 0x57534e);
      b.box(0, 8.5, -3.7, 4.6, 1.3, 3.0, 0x44403c);
      b.box(0, 9.8, -0.8, 11.8, 0.75, 8.6, 0x15803d); // lush jungle canopy atop the karst roof
      // Luminous golden-white SUNBEAM pouring straight down through the collapsed ceiling doline!
      b.box(-0.5, 1.5, 0.4, 2.8, 7.6, 2.6, 0xfef08a, { opacity: 0.26, emissive: 0xfde047, emissiveIntensity: 0.65 });
      // "Garden of Edam" — lush thriving underground rainforest nourished by the sunbeam!
      b.box(-1.2, 0.7, 0.2, 4.6, 1.0, 4.6, 0x166534);
      b.box(-1.5, 1.7, -0.4, 0.45, 2.8, 0.45, 0x78350f);
      b.box(-1.5, 4.5, -0.4, 2.2, 1.2, 2.2, 0x22c55e);
      b.box(0.3, 1.7, 1.2, 0.35, 2.1, 0.35, 0x78350f);
      b.box(0.3, 3.8, 1.2, 1.8, 0.95, 1.8, 0x16a34a);
      // Giant 80-meter calcite stalagmite ("Hand of Dog") & hanging stalactites
      b.box(3.1, 0.7, -1.8, 1.4, 4.8, 1.4, 0xd6d3d1);
      b.box(3.1, 5.5, -1.8, 0.8, 1.4, 0.8, 0xe7e5e4);
      b.box(-2.8, 6.8, 2.0, 0.6, 1.7, 0.6, 0xa8a29e);
      b.box(2.9, 7.0, 1.8, 0.65, 1.5, 0.65, 0xa8a29e);
      // Tiny glowing orange expedition tents on the cavern sandbank for awesome scale!
      b.box(-2.8, 0.75, 3.2, 0.75, 0.55, 0.95, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.75 });
      b.box(-1.6, 0.75, 3.7, 0.65, 0.5, 0.85, 0xeab308, { emissive: 0xca8a04, emissiveIntensity: 0.7 });
      return true;
    }

    case 'vn3hcmc': {
      // Saigon urban plaza & District 1 boulevard base
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x475569);
      b.box(0, 0.6, 2.5, 12.2, 0.16, 2.2, 0x334155); // Le Loi boulevard
      // Sleek lotus-bud glass BITEXCO FINANCIAL TOWER (left-center, 262.5m)
      const bx = -2.2;
      const bz = -1.0;
      b.box(bx, 0.6, bz, 3.6, 1.8, 3.2, 0x0f172a); // glass podium
      // Tapered curving lotus-bud blue-silver curtain-wall tiers
      const tiers: [number, number, number, number][] = [
        [3.1, 2.4, 2.8, 0x0284c7],
        [2.9, 4.6, 2.6, 0x0ea5e9],
        [2.6, 6.8, 2.35, 0x38bdf8],
        [2.25, 9.0, 2.05, 0x0ea5e9],
        [1.85, 11.0, 1.7, 0x7dd3fc],
        [1.35, 12.8, 1.25, 0xbae6fd],
      ];
      for (const [w, y, d, col] of tiers) {
        b.box(bx, y, bz, w, 2.2, d, col, { opacity: 0.92, emissive: 0x0369a1, emissiveIntensity: 0.18 });
        // Crisp horizontal silver mullion ribs
        b.box(bx, y + 1.0, bz, w + 0.12, 0.18, d + 0.12, 0xe2e8f0);
      }
      // Iconic cantilevered 52nd-floor circular steel HELIPAD jutting dramatically out!
      b.box(bx + 2.35, 9.5, bz + 0.4, 3.0, 0.32, 2.4, 0xe2e8f0);
      b.box(bx + 2.65, 9.82, bz + 0.4, 2.1, 0.12, 1.8, 0x334155);
      b.box(bx + 2.65, 9.94, bz + 0.4, 0.95, 0.08, 0.95, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.8 }); // glowing H pad
      b.box(bx + 1.45, 8.7, bz + 0.4, 1.6, 0.8, 0.6, 0x94a3b8); // underside steel truss strut
      // Historic 1914 BEN THANH MARKET clock tower & terracotta roof halls (right)
      const mx = 3.2;
      const mz = 0.0;
      b.box(mx, 0.6, mz, 5.2, 2.0, 4.4, 0xfef3c7); // cream Indochine market hall
      b.box(mx, 2.6, mz, 5.5, 0.75, 4.7, 0xc2410c); // terracotta market roof
      // Iconic South Gate arched entrance & clock tower
      b.box(mx, 0.6, mz + 2.1, 2.1, 4.1, 1.4, 0xfde68a);
      b.box(mx, 4.7, mz + 2.1, 2.4, 0.65, 1.6, 0xb45309); // tiered tiled cupola
      b.box(mx, 5.35, mz + 2.1, 1.1, 0.55, 1.0, 0xc2410c);
      b.box(mx, 3.2, mz + 2.82, 1.05, 1.05, 0.16, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.6 }); // glowing clock face
      b.box(mx, 0.8, mz + 2.82, 1.1, 1.35, 0.16, 0x1e293b); // arched market entrance
      // Tropical Saigon street trees
      b.box(-5.2, 0.6, 3.8, 0.35, 1.6, 0.35, 0x78350f);
      b.box(-5.2, 2.2, 3.8, 1.3, 1.0, 1.3, 0x16a34a);
      return true;
    }

    case 'vn3dalat': {
      // Cool Dalat pine-clad hill & serene Xuan Huong Lake edge
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x166534);
      b.box(3.4, 0.65, 2.6, 5.8, 0.22, 5.4, 0x0ea5e9, { opacity: 0.8 }); // pine lake reflection
      b.box(-2.0, 0.65, -0.8, 7.6, 0.9, 7.6, 0x4d7c0f);
      // Surreal organic CRAZY HOUSE (Hằng Nga Guesthouse) — hollowed twisting banyan tree towers!
      // Main giant concrete banyan trunk tower
      b.box(-2.6, 1.55, -1.2, 3.0, 3.2, 2.8, 0x92400e);
      b.box(-2.2, 4.75, -1.0, 2.5, 2.8, 2.4, 0x78350f);
      b.box(-2.9, 7.55, -1.3, 1.9, 2.2, 1.8, 0x9a3412);
      // Crooked banyan branch spurs & bulbous mushroom chimney
      b.box(-4.2, 5.2, -1.2, 1.8, 0.9, 1.2, 0x78350f);
      b.box(-4.8, 6.1, -1.2, 1.2, 1.3, 1.1, 0xb45309);
      b.box(-2.8, 9.75, -1.3, 2.3, 0.85, 2.2, 0xd97706); // whimsical organic roof cap
      // Cobalt-blue spider-web windows & glowing warm fairy-tale portholes
      b.box(-2.3, 2.6, 0.25, 1.2, 1.2, 0.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.6 });
      b.box(-1.8, 5.6, 0.22, 0.95, 1.1, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Second bulbous ochre mushroom-cave tower across the garden
      b.box(1.4, 1.55, -2.0, 2.4, 2.6, 2.4, 0xb45309);
      b.box(1.4, 4.15, -2.0, 3.1, 1.2, 3.1, 0xc2410c); // domed terracotta cap
      b.box(1.4, 5.35, -2.0, 1.8, 0.75, 1.8, 0xea580c);
      // Iconic swooping organic narrow skywalk bridge linking the sculpted tree towers!
      b.box(-0.6, 4.5, -1.4, 2.8, 0.45, 0.85, 0xd6d3d1);
      b.box(-0.6, 4.95, -0.95, 2.8, 0.5, 0.16, 0x78350f);
      b.box(-0.6, 3.9, 0.9, 3.4, 0.42, 0.8, 0xe7e5e4); // winding foreground arch walkway
      b.box(1.2, 2.1, 1.1, 0.65, 2.0, 0.65, 0x78350f);
      // Tall highland Dalat pine trees flanking the lake
      for (const [px, pz, ph] of [
        [-5.2, 2.6, 3.8],
        [4.8, -2.6, 4.2],
        [5.2, -0.2, 3.4],
      ]) {
        b.box(px, 0.65, pz, 0.35, ph, 0.35, 0x57260b);
        b.box(px, 0.65 + ph * 0.45, pz, 1.8, 1.2, 1.8, 0x14532d);
        b.box(px, 0.65 + ph * 0.75, pz, 1.3, 1.1, 1.3, 0x166534);
        b.box(px, 0.65 + ph, pz, 0.7, 0.9, 0.7, 0x15803d);
      }
      return true;
    }

    case 'vn3muine': {
      // Coastal Mui Ne desert dune plateau base
      b.box(0, 0, 0, 13.2, 0.7, 11.4, 0xd97706);
      // Left side: Sculpted wind-rippled rust-orange RED SAND DUNES
      b.box(-3.5, 0.7, 1.8, 5.8, 1.4, 7.2, 0xea580c);
      b.box(-3.8, 2.1, 1.0, 4.6, 1.35, 5.6, 0xdc2626);
      b.box(-4.2, 3.45, 0.4, 3.2, 1.25, 4.0, 0xf97316);
      b.box(-4.4, 4.7, 0.1, 1.8, 0.85, 2.5, 0xfb923c); // razor wind-carved crest
      // Tiny red sand-sledder gliding down the orange slope
      b.box(-2.2, 3.5, 2.0, 0.55, 0.55, 0.75, 0x2563eb);
      // Right side: Gleaming ivory WHITE SAND DUNES (Bàu Trắng) curving around the freshwater Lotus Lake!
      b.box(3.2, 0.7, -2.8, 6.2, 1.8, 5.2, 0xfef3c7);
      b.box(3.6, 2.5, -3.2, 4.8, 1.65, 3.8, 0xfef9c3);
      b.box(4.0, 4.15, -3.5, 3.0, 1.2, 2.2, 0xffffff);
      b.box(4.4, 0.7, 2.6, 4.0, 1.3, 4.8, 0xfef3c7);
      b.box(4.8, 2.0, 2.8, 2.6, 1.0, 3.2, 0xfef9c3);
      // Freshwater sapphire LOTUS LAKE (Bàu Trắng) nestled inside the white dunes
      b.box(1.0, 0.7, 1.4, 4.6, 0.45, 5.2, 0x0284c7);
      b.box(1.0, 1.15, 1.4, 4.2, 0.16, 4.8, 0x38bdf8, { opacity: 0.8 });
      // Blooming emerald lotus pads & pink blossoms floating on the desert oasis
      for (const [lx, lz] of [
        [0.4, 0.6],
        [1.8, 2.2],
        [0.6, 2.8],
        [2.0, 0.2],
      ]) {
        b.box(lx, 1.32, lz, 0.75, 0.12, 0.75, 0x16a34a);
        b.box(lx, 1.44, lz, 0.32, 0.22, 0.32, 0xf472b6);
      }
      // Oasis coastal palms edging the lake
      b.box(2.6, 1.1, -0.5, 0.28, 2.2, 0.28, 0x78350f);
      b.box(2.6, 3.3, -0.5, 1.4, 0.55, 1.4, 0x16a34a);
      return true;
    }

    case 'vn3mapileng': {
      // Vertiginous Tu Sản Karst Canyon & Nho Quế emerald river below
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x0f766e);
      // Winding jade-emerald Nho Quế River slicing straight down the canyon floor
      b.box(0.8, 0.6, 0, 3.6, 0.32, 11.0, 0x10b981, { opacity: 0.88 });
      b.box(0.8, 0.92, 0, 2.4, 0.14, 10.6, 0x34d399, { opacity: 0.72 });
      // Sheer towering jagged limestone karst mountains left & right
      // Left mountain wall carrying the famous cliff-carved Happiness Road!
      b.box(-4.2, 0.6, 0, 4.6, 4.8, 10.8, 0x57534e);
      b.box(-4.8, 5.4, -1.2, 3.6, 3.8, 8.2, 0x44403c);
      b.box(-5.0, 9.2, -2.0, 2.4, 1.9, 4.8, 0x166534); // jungle-tufted karst summit
      b.box(-4.6, 5.4, 3.6, 3.4, 2.4, 2.8, 0x15803d);
      // Right sheer karst cathedral cliffs rising across Tu Sản Gorge
      b.box(4.6, 0.6, -0.4, 3.8, 6.2, 10.2, 0x44403c);
      b.box(5.0, 6.8, -1.5, 3.0, 3.1, 7.2, 0x15803d);
      b.box(4.8, 9.9, -2.2, 1.8, 1.4, 3.6, 0x166534);
      // Hand-carved ribbon of HAPPINESS ROAD clinging precariously to the sheer left precipice!
      b.box(-1.85, 4.8, 0, 1.45, 0.45, 10.8, 0x94a3b8);
      for (let gz = -4.8; gz <= 4.8; gz += 1.2) {
        b.box(-1.22, 5.25, gz, 0.22, 0.45, 0.35, 0xf8fafc); // white-and-red cliff guard pillars
      }
      // Iconic Mã Pí Lèng Panoramic Lookout Pavilion cantilevered above the abyss
      b.box(-1.9, 5.25, -0.6, 1.7, 1.35, 2.0, 0x78350f);
      b.box(-1.9, 6.6, -0.6, 2.2, 0.55, 2.5, 0x991b1b); // tiled highland lookout roof
      // Tiny motorbike silhouette cruising the mountain pass
      b.box(-1.9, 5.25, 2.8, 0.35, 0.45, 0.75, 0xef4444);
      // Mist ribbons hanging inside the deep canyon
      b.box(0.8, 3.2, -3.2, 4.4, 0.65, 2.4, 0xf8fafc, { opacity: 0.5 });
      return true;
    }

    case 'vn3bangioc': {
      // Wide jade-emerald Quây Sơn River plunge pool at base
      b.box(0, 0, 0, 13.2, 0.65, 11.4, 0x0f766e);
      b.box(0, 0.65, 2.6, 12.6, 0.25, 5.6, 0x14b8a6, { opacity: 0.8 });
      // Three-tiered mossy travertine limestone waterfall cliffs curving like a horseshoe
      b.box(0, 0.65, -3.4, 12.2, 5.6, 4.2, 0x44403c);
      b.box(0, 6.25, -3.6, 11.8, 0.55, 3.8, 0x15803d); // lush green upper river plateau
      b.box(0, 0.65, -0.9, 10.6, 3.4, 2.2, 0x57534e); // mid travertine shelf
      b.box(0, 0.65, 0.6, 8.8, 1.5, 1.6, 0x44403c); // lower cascade ledge
      // Verdant bamboo-clad mossy rock islands splitting the twin cataracts
      b.box(0.4, 3.9, -0.8, 1.8, 1.8, 2.2, 0x16a34a);
      b.box(-4.6, 4.0, -0.4, 1.6, 1.6, 1.8, 0x15803d);
      b.box(4.8, 4.0, -0.4, 1.6, 1.8, 1.8, 0x166534);
      // Roaring TWIN WHITE-AND-CYAN WATERFALL CURTAINS tumbling down all three tiers!
      const falls: [number, number, number, number][] = [
        [-2.8, 0.9, 3.2, 5.4], // main wide left border curtain
        [2.9, 0.9, 2.8, 5.4], // twin right border curtain
        [-0.8, 0.9, 1.1, 3.3], // central mossy veil
      ];
      for (const [fx, fz, fw, fh] of falls) {
        b.box(fx, 0.9, fz - 1.7, fw, fh, 0.55, 0xe0f2fe, { opacity: 0.88, emissive: 0xbae6fd, emissiveIntensity: 0.25 });
        b.box(fx, 0.9, fz - 0.5, fw * 0.92, fh * 0.62, 0.55, 0xf8fafc, { opacity: 0.9 });
        b.box(fx, 0.9, fz + 0.5, fw * 0.86, fh * 0.28, 0.55, 0xbae6fd, { opacity: 0.86 });
        // Foaming white mist pillows at the plunge base
        b.box(fx, 0.85, fz + 1.15, fw + 0.5, 0.65, 1.3, 0xf8fafc, { opacity: 0.78 });
      }
      // Iconic Cao Bằng sugarloaf limestone karst peaks rising behind the falls
      b.box(-4.0, 6.8, -4.4, 3.0, 3.2, 2.2, 0x166534);
      b.box(-4.0, 10.0, -4.4, 1.7, 1.3, 1.4, 0x15803d);
      b.box(3.8, 6.8, -4.3, 3.2, 3.6, 2.4, 0x15803d);
      b.box(3.8, 10.4, -4.3, 1.8, 1.4, 1.5, 0x166534);
      // Traditional Vietnamese bamboo sightseeing raft gliding toward the mist
      b.box(-0.6, 0.92, 3.8, 2.2, 0.22, 1.0, 0xd97706);
      b.box(-0.6, 1.14, 3.8, 1.2, 0.55, 0.85, 0x2563eb); // blue raft canopy
      return true;
    }

    case 'vn3condao': {
      // Crystal-clear aquamarine South China Sea around Côn Đảo Archipelago
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x0284c7);
      b.box(0, 0.6, 0, 12.6, 0.25, 11.0, 0x22d3ee, { opacity: 0.72 });
      // Main jungle-draped volcanic granite islet (Côn Sơn / Bảy Cạnh)
      b.box(-2.6, 0.6, -2.0, 6.4, 2.2, 5.4, 0x57534e);
      b.box(-2.8, 2.8, -2.2, 5.2, 2.4, 4.2, 0x166534);
      b.box(-3.0, 5.2, -2.4, 3.2, 1.8, 2.6, 0x15803d);
      // Companion offshore granite islet
      b.box(4.2, 0.6, -3.2, 3.0, 1.8, 2.8, 0x57534e);
      b.box(4.2, 2.4, -3.2, 2.4, 1.6, 2.2, 0x16a34a);
      // Curved golden-white sea-turtle nesting beach cove
      b.box(-1.6, 0.6, 1.8, 5.6, 0.55, 3.0, 0xfde68a);
      b.box(-2.2, 1.15, 1.2, 4.2, 0.28, 1.8, 0xfef3c7);
      // Green sea turtles & tiny hatchlings crossing the golden sand!
      b.box(-0.8, 1.15, 2.1, 0.95, 0.3, 0.8, 0x15803d);
      b.box(-0.2, 1.2, 2.2, 0.3, 0.2, 0.26, 0x22c55e);
      b.box(-2.6, 1.15, 2.4, 0.75, 0.25, 0.65, 0x166534);
      b.box(-1.8, 1.18, 2.8, 0.26, 0.14, 0.22, 0x22c55e); // hatchling
      b.box(-1.3, 1.18, 2.9, 0.26, 0.14, 0.22, 0x22c55e); // hatchling
      // Vibrant submerged coral reef garden shimmering in the right cove
      b.box(3.2, 0.5, 2.0, 3.6, 0.45, 3.4, 0x06b6d4, { opacity: 0.65 });
      b.box(2.5, 0.65, 1.6, 0.75, 0.4, 0.75, 0xf43f5e);
      b.box(3.8, 0.65, 2.4, 0.8, 0.42, 0.8, 0xf59e0b);
      b.box(3.1, 0.65, 3.0, 0.65, 0.38, 0.65, 0xa855f7);
      // Traditional blue-and-red Vietnamese wooden fishing boat off the headland
      b.box(3.6, 0.85, -0.4, 2.6, 0.45, 1.0, 0x0284c7);
      b.box(3.6, 1.3, -0.4, 1.3, 0.55, 0.8, 0xef4444);
      // Leaning coastal palm over the nesting beach
      b.box(-4.2, 1.15, 1.4, 0.32, 2.6, 0.32, 0x78350f);
      b.box(-3.8, 3.75, 1.6, 1.8, 0.5, 1.8, 0x22c55e);
      return true;
    }

    case 'vn3ponagar': {
      // Sapphire Cái River mouth foreground & stepped granite Cù Lao Hill
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0284c7);
      b.box(0, 0.55, -0.9, 11.4, 1.3, 9.0, 0x57534e);
      b.box(0, 1.85, -1.6, 10.2, 1.1, 7.2, 0x15803d); // hillside palms & stone terrace
      b.box(0, 2.95, -2.0, 8.8, 0.4, 5.8, 0xd6d3d1); // upper Cham sanctuary plaza
      // Lower Mandapa meditation hall with rows of octagonal red-brick pillars
      b.box(0, 1.85, 2.5, 6.2, 0.3, 2.2, 0xa8a29e);
      for (const px of [-2.4, -1.2, 0, 1.2, 2.4]) {
        b.box(px, 2.15, 2.0, 0.42, 1.3, 0.42, 0xb45309);
        b.box(px, 2.15, 3.0, 0.42, 1.3, 0.42, 0xb45309);
      }
      // Three iconic seamless RED-BRICK CHAM KALAN TOWERS led by the 23 m North Tower!
      const towers: [number, number, number, number][] = [
        [-1.0, -2.2, 2.7, 7.2], // 23m North Tower (Tháp Chính — Po Nagar)
        [2.5, -1.8, 2.0, 5.0], // Central Tower
        [-3.8, -1.6, 1.75, 4.1], // South Tower
      ];
      for (const [tx, tz, tw, th] of towers) {
        b.box(tx, 3.35, tz, tw + 0.35, 0.7, tw + 0.35, 0x9a3412); // brick plinth
        b.box(tx, 4.05, tz, tw, th * 0.42, tw, 0xc2410c); // main seamless terracotta shaft
        // Carved sandstone doorway vestibule with glowing incense glow
        b.box(tx, 4.05, tz + tw * 0.54, tw * 0.46, th * 0.32, 0.55, 0xb45309);
        b.box(tx, 4.15, tz + tw * 0.68, tw * 0.26, th * 0.22, 0.16, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.7 });
        // Stepped Cham pyramidal roof tiers with miniature corner turrets
        for (let t = 0; t < 4; t++) {
          const w = tw * (0.86 - t * 0.18);
          const ty = 4.05 + th * 0.42 + t * (th * 0.14);
          b.box(tx, ty, tz, w, th * 0.145, w, t % 2 === 0 ? 0xb45309 : 0x9a3412);
          // Corner flame ornaments
          const o = w * 0.44;
          b.box(tx - o, ty + th * 0.145, tz + o, 0.22, 0.35, 0.22, 0xd97706);
          b.box(tx + o, ty + th * 0.145, tz + o, 0.22, 0.35, 0.22, 0xd97706);
        }
        b.box(tx, 4.05 + th * 0.98, tz, 0.42, 0.7, 0.42, 0xd6d3d1); // carved stone lotus finial
      }
      return true;
    }

    case 'vn3ganhdadia': {
      // Deep South China Sea azure base & foaming surf
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x0369a1);
      b.box(0, 0.65, 1.8, 12.6, 0.25, 7.6, 0x0ea5e9, { opacity: 0.78 });
      // White foaming waves crashing onto the basalt plates
      b.box(0.5, 0.88, 3.6, 8.6, 0.28, 1.2, 0xf8fafc, { opacity: 0.85 });
      b.box(-3.6, 0.88, 1.8, 1.6, 0.28, 4.2, 0xe0f2fe, { opacity: 0.8 });
      // Dramatic honeycomb promontory of dozens of tightly packed CHARCOAL HEXAGONAL BASALT COLUMNS!
      for (let gx = -4; gx <= 4; gx++) {
        for (let gz = -3; gz <= 2; gz++) {
          const distFromBack = (gz + 3) / 5;
          const distFromCenter = Math.abs(gx) / 4.5;
          if (distFromBack + distFromCenter > 1.38) continue;
          const staggerX = gx * 0.92 + (gz % 2 === 0 ? 0 : 0.42);
          const staggerZ = gz * 0.95 - 0.5;
          const colH = Math.max(
            0.75,
            4.8 - distFromBack * 3.1 - distFromCenter * 1.4 + (((gx * 7 + gz * 13) & 3) * 0.28)
          );
          const shade = (gx + gz) % 3 === 0 ? 0x1e293b : (gx + gz) % 3 === 1 ? 0x334155 : 0x27272a;
          b.box(staggerX, 0.65, staggerZ, 0.84, colH, 0.84, shade);
          // Crisp flat plate cap highlighting the "Stone Plates" honeycomb effect
          b.box(staggerX, 0.65 + colH, staggerZ, 0.76, 0.14, 0.76, 0x475569);
        }
      }
      // Natural seawater tidepool gleaming inside the volcanic rock shelf
      b.box(1.1, 1.8, 0.9, 1.8, 0.2, 1.5, 0x38bdf8, { opacity: 0.85 });
      // Grassy coastal headland cliff behind the basalt formation & white lighthouse beacon
      b.box(-3.8, 0.65, -4.1, 5.2, 5.2, 2.4, 0x3f3f46);
      b.box(-3.8, 5.85, -4.1, 5.0, 0.6, 2.2, 0x16a34a);
      b.box(-4.4, 6.45, -4.1, 1.0, 2.6, 1.0, 0xf8fafc); // Phú Yên coastal lighthouse
      b.box(-4.4, 9.05, -4.1, 0.85, 0.55, 0.85, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.1 });
      b.box(-4.4, 9.6, -4.1, 1.05, 0.35, 1.05, 0xdc2626);
      return true;
    }

    case 'vn3catba': {
      // Tranquil emerald-jade Lan Hạ Bay waters
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x0f766e);
      b.box(0, 0.65, 0, 12.6, 0.22, 11.0, 0x14b8a6, { opacity: 0.76 });
      // Towering jungle-draped limestone karst arch (left-center)
      b.box(-4.2, 0.65, -1.8, 2.4, 6.2, 3.0, 0x57534e); // left arch pier
      b.box(-0.6, 0.65, -1.8, 2.2, 5.6, 2.8, 0x44403c); // right arch pier
      b.box(-2.4, 4.6, -1.8, 4.8, 2.1, 2.6, 0x57534e); // natural karst bridge span
      b.box(-2.5, 6.7, -1.8, 5.6, 1.4, 3.2, 0x166534); // emerald forest crown on karst
      b.box(-3.4, 8.1, -1.9, 2.6, 1.2, 2.0, 0x15803d);
      // Hidden golden sandy pocket beach tucked beneath a back karst spire
      b.box(3.4, 0.65, -2.8, 3.4, 5.4, 3.2, 0x57534e);
      b.box(3.4, 6.05, -2.8, 3.2, 1.5, 2.8, 0x15803d);
      b.box(3.4, 7.55, -2.8, 1.8, 1.1, 1.8, 0x22c55e);
      b.box(3.4, 0.65, -0.8, 2.6, 0.35, 1.4, 0xfde68a); // pocket beach
      // Iconic Cái Bèo FLOATING FISHING VILLAGE houses on buoyant timber rafts (right foreground)
      for (const [fx, fz, col] of [
        [2.2, 2.5, 0x0284c7],
        [4.5, 1.8, 0xdc2626],
        [3.3, 4.0, 0xeab308],
      ] as [number, number, number][]) {
        b.box(fx, 0.82, fz, 1.9, 0.2, 1.6, 0x92400e); // floating timber pontoon
        b.box(fx, 1.02, fz, 1.4, 0.9, 1.2, 0xfef3c7); // fisherman house walls
        b.box(fx, 1.92, fz, 1.65, 0.38, 1.45, col); // vibrant corrugated roof
      }
      // Colorful kayaks gliding straight through the limestone sea arch!
      b.box(-2.4, 0.88, -0.2, 0.42, 0.22, 1.45, 0xfacc15);
      b.box(-1.6, 0.88, 1.8, 0.42, 0.22, 1.45, 0xf97316);
      return true;
    }

    case 'vn3mucangchai': {
      // Sculpted emerald mountain foundation of Yên Bái
      b.box(0, 0, 0, 13.0, 0.8, 11.4, 0x3f6212);
      // Iconic La Pán Tẩn "Raspberry Hill" (Mâm Xôi) — concentric elliptical harvest-gold rice terraces!
      const rings: [number, number, number, number][] = [
        [11.4, 9.8, 0.85, 0x65a30d],
        [9.8, 8.3, 0.85, 0x84cc16],
        [8.3, 7.0, 0.85, 0xca8a04],
        [6.8, 5.7, 0.85, 0xeab308],
        [5.4, 4.5, 0.85, 0xfacc15],
        [4.0, 3.3, 0.85, 0xca8a04],
        [2.7, 2.2, 0.85, 0xfde047],
      ];
      let curY = 0.8;
      for (const [rw, rd, rh, col] of rings) {
        // Dark earthen retaining bund wall
        b.box(0, curY, 0, rw, rh * 0.72, rd, 0x713f12);
        // Shimmering golden-chartreuse rice paddy top step
        b.box(0, curY + rh * 0.72, 0, rw - 0.18, rh * 0.28, rd - 0.18, col);
        curY += rh;
      }
      // Lone traditional Hmong wooden harvest hut crowning the golden summit!
      b.box(0.2, curY, -0.1, 1.35, 0.95, 1.15, 0x78350f);
      b.box(0.2, curY + 0.95, -0.1, 1.75, 0.5, 1.55, 0x44403c);
      b.box(0.2, curY + 1.45, -0.1, 1.1, 0.35, 0.95, 0x57534e);
      // Side hillside cascading golden terrace wings
      b.box(-4.8, 0.8, -3.6, 2.8, 2.4, 2.8, 0xa16207);
      b.box(-4.8, 3.2, -3.6, 2.2, 1.4, 2.2, 0xeab308);
      b.box(4.8, 0.8, -3.6, 2.6, 2.1, 2.6, 0x65a30d);
      b.box(4.8, 2.9, -3.6, 2.0, 1.2, 2.0, 0xfacc15);
      // Drifting highland morning clouds
      b.box(-4.2, 6.8, -3.2, 3.0, 0.55, 1.8, 0xf8fafc, { opacity: 0.58 });
      b.box(4.2, 6.2, 2.8, 2.6, 0.5, 1.6, 0xf8fafc, { opacity: 0.52 });
      return true;
    }

    case 'vn3kyco': {
      // Dual-tone South China Sea: deep cobalt offshore fading to crystal-clear turquoise cove
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x0369a1);
      b.box(0.6, 0.6, 1.4, 10.6, 0.25, 7.6, 0x22d3ee, { opacity: 0.78 });
      // Crescent golden-sand Kỳ Co beach curve
      b.box(-2.2, 0.6, -1.2, 6.8, 0.65, 5.0, 0xfde68a);
      b.box(-1.6, 0.6, 1.6, 4.4, 0.45, 2.2, 0xfef3c7);
      // Sun-warmed ochre-granite coastal cliffs backing the beach
      b.box(-4.6, 0.6, -2.4, 3.6, 4.8, 6.2, 0xb45309);
      b.box(-4.8, 5.4, -2.6, 3.0, 1.5, 5.2, 0x15803d); // green coastal scrub
      b.box(-1.4, 0.6, -4.4, 6.2, 3.8, 2.4, 0x92400e);
      b.box(-1.4, 4.4, -4.4, 5.6, 0.9, 2.0, 0x16a34a);
      // Dramatic natural weathered granite SEA ARCH spanning the crystalline emerald cove!
      b.box(2.0, 0.6, 1.6, 1.7, 3.6, 2.0, 0xa87544); // inner arch pillar
      b.box(5.0, 0.6, 1.6, 1.6, 3.8, 2.0, 0x92623a); // outer arch pillar
      b.box(3.5, 3.4, 1.6, 4.8, 1.35, 1.85, 0xb47b49); // sculpted natural rock bridge
      b.box(3.5, 4.75, 1.6, 3.2, 0.55, 1.4, 0x16a34a); // green tuft atop arch
      // Eo Gió-style red-railed cliffside scenic walkway hugging the left headland
      b.box(-2.6, 2.2, 0.4, 0.9, 0.25, 4.4, 0xe7e5e4);
      b.box(-2.2, 2.45, 0.4, 0.16, 0.48, 4.4, 0xdc2626);
      // Swaying tropical beach umbrella & palms on the crescent sand
      b.box(-1.8, 1.25, -0.5, 0.18, 1.35, 0.18, 0xf8fafc);
      b.box(-1.8, 2.6, -0.5, 1.15, 0.28, 1.15, 0x0ea5e9);
      b.box(-3.2, 1.25, -1.8, 0.28, 2.3, 0.28, 0x78350f);
      b.box(-3.2, 3.55, -1.8, 1.6, 0.5, 1.6, 0x22c55e);
      return true;
    }

    // ==========================================
    // 🇰🇷 SOUTH KOREA (13)
    // ==========================================
    case 'kr3bukchon': {
      // Sloping stone ridge base of Bukchon between Seoul’s royal palaces
      b.box(0, 0, 0, 13.0, 0.7, 11.4, 0x78716c);
      // Stepped cobbled hillside lane ascending toward the rear
      b.box(0, 0.7, 3.0, 2.4, 0.45, 4.8, 0xa8a29e);
      b.box(0, 1.15, -0.8, 2.4, 0.85, 4.0, 0xa8a29e);
      b.box(0, 2.0, -3.8, 2.4, 0.95, 3.2, 0xa8a29e);
      // Cascading tiers of Joseon HANOK homes lining both sides of the alley!
      const hanoks: [number, number, number, number][] = [
        [-3.6, 3.0, 0.7, 3.2],
        [3.6, 3.0, 0.7, 3.2],
        [-3.6, -0.4, 1.55, 3.2],
        [3.6, -0.4, 1.55, 3.2],
        [-3.6, -3.6, 2.45, 3.2],
        [3.6, -3.6, 2.45, 3.2],
      ];
      for (const [hx, hz, hy, hw] of hanoks) {
        // Patterned ochre-clay & gray granite courtyard wall facing the alley
        b.box(hx, hy, hz, hw + 0.6, 1.2, 2.8, 0xd6bfa2);
        b.box(hx + (hx < 0 ? 1.85 : -1.85), hy, hz, 0.25, 1.45, 2.8, 0x9ca3af);
        // Timber hanok chamber with glowing warm hanji paper lattice windows
        b.box(hx, hy + 0.6, hz, hw, 1.55, 2.3, 0xfef3c7);
        b.box(hx + (hx < 0 ? 1.52 : -1.52), hy + 1.0, hz, 0.14, 0.75, 1.1, 0xfde047, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.65,
        });
        // Iconic upturned charcoal GIWA curved clay-tile roof eaves!
        b.box(hx, hy + 2.15, hz, hw + 1.1, 0.45, 2.9, 0x334155);
        b.box(hx, hy + 2.6, hz, hw + 0.3, 0.55, 2.1, 0x1e293b);
        b.box(hx, hy + 3.15, hz, hw - 0.5, 0.32, 0.65, 0x475569); // roof ridge beam
        // Winged upturned corner eaves
        b.box(hx - hw * 0.55, hy + 2.42, hz + 1.3, 0.45, 0.32, 0.45, 0x1e293b);
        b.box(hx + hw * 0.55, hy + 2.42, hz + 1.3, 0.45, 0.32, 0.45, 0x1e293b);
      }
      // Distant modern Seoul skyline hint & N Seoul Tower silhouette peeking above the ridge!
      b.box(0, 2.95, -5.0, 2.8, 2.2, 1.0, 0x94a3b8, { opacity: 0.85 });
      b.box(0, 5.15, -5.0, 0.4, 3.2, 0.4, 0xcbd5e1);
      b.box(0, 7.6, -5.0, 1.15, 0.6, 1.15, 0xe2e8f0);
      b.box(0, 8.2, -5.0, 0.2, 1.2, 0.2, 0xf8fafc);
      return true;
    }

    case 'kr3jeonju': {
      // Jeonju Hanok Quarter stone pedestrian plaza
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x9ca3af);
      // Central sacred courtyard of GYEONGGIJEON SHRINE framed in crimson & jade
      b.box(0, 0.65, -2.0, 6.2, 0.45, 5.2, 0xd6d3d1);
      // Crimson-pillared main shrine hall with turquoise dancheong frieze
      b.box(0, 1.1, -2.6, 4.4, 1.85, 2.6, 0xb91c1c);
      b.box(0, 2.65, -2.6, 4.6, 0.35, 2.8, 0x10b981); // dancheong jade trim
      b.box(0, 3.0, -2.6, 5.4, 0.55, 3.3, 0x334155); // sweeping giwa eave
      b.box(0, 3.55, -2.6, 4.2, 0.7, 2.2, 0x1e293b);
      b.box(0, 4.25, -2.6, 3.4, 0.35, 0.65, 0x64748b);
      // Outer crimson royal portal gate (Hongsalmun / outer shrine gate)
      b.box(0, 1.1, 0.4, 3.0, 1.35, 1.0, 0x991b1b);
      b.box(0, 2.45, 0.4, 3.6, 0.5, 1.4, 0x334155);
      b.box(0, 2.95, 0.4, 2.6, 0.45, 0.85, 0x1e293b);
      // Surrounding dense mosaic of traditional Jeonju curved-tile hanok rooftops!
      const roofs: [number, number][] = [
        [-4.5, -2.6],
        [4.5, -2.6],
        [-4.5, 1.6],
        [4.5, 1.6],
        [-2.4, 3.8],
        [2.4, 3.8],
      ];
      for (const [rx, rz] of roofs) {
        b.box(rx, 0.65, rz, 2.8, 1.35, 2.4, 0xfef3c7);
        b.box(rx, 2.0, rz, 3.3, 0.42, 2.9, 0x334155);
        b.box(rx, 2.42, rz, 2.5, 0.52, 2.0, 0x1e293b);
        b.box(rx, 2.94, rz, 1.8, 0.25, 0.5, 0x475569);
      }
      // Golden autumn ginkgo trees & warm glowing paper street lanterns
      b.box(-2.1, 0.65, 1.6, 0.3, 1.5, 0.3, 0x78350f);
      b.box(-2.1, 2.15, 1.6, 1.35, 1.2, 1.35, 0xfacc15);
      b.box(2.1, 0.65, 1.6, 0.3, 1.5, 0.3, 0x78350f);
      b.box(2.1, 2.15, 1.6, 1.35, 1.2, 1.35, 0x16a34a); // Gyeonggijeon bamboo grove
      for (const lz of [2.1, 3.6, 4.8]) {
        b.box(0, 1.5, lz, 0.28, 0.35, 0.28, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.9 });
      }
      return true;
    }

    case 'kr3hahoe': {
      // Dramatic S-curve Nakdong River embracing the golden sandbank peninsula of Hahoe
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x0284c7);
      b.box(0, 0.6, 0, 12.6, 0.2, 11.0, 0x38bdf8, { opacity: 0.72 });
      // Golden sandy riverbank & emerald lotus-shaped village peninsula
      b.box(-1.2, 0.6, 1.2, 8.8, 0.55, 7.2, 0xfde68a); // golden sand shoal
      b.box(-1.6, 1.15, 1.4, 7.6, 0.55, 5.8, 0x4d7c0f); // village earth plateau
      // Towering 64m BUYONGDAE ROCKY CLIFF rising across the Nakdong River bend!
      b.box(2.8, 0.6, -4.1, 6.8, 4.8, 2.6, 0x78716c);
      b.box(3.4, 5.4, -4.2, 5.2, 1.4, 2.2, 0x166534); // pine-crested cliff summit
      // Noble tile-roofed Yangjindang aristocratic hanok estate (center)
      b.box(-2.4, 1.7, 0.2, 3.0, 1.35, 2.4, 0xfef3c7);
      b.box(-2.4, 3.05, 0.2, 3.5, 0.45, 2.9, 0x334155);
      b.box(-2.4, 3.5, 0.2, 2.5, 0.5, 1.9, 0x1e293b);
      // Iconic golden THATCHED-ROOF (chogajip) folk cottages encircling the clan village
      for (const [cx, cz] of [
        [-4.2, 2.8],
        [-0.4, 3.2],
        [1.1, 0.8],
      ]) {
        b.box(cx, 1.7, cz, 1.9, 1.0, 1.6, 0xe7d5b5); // earthen wall cottage
        b.box(cx, 2.7, cz, 2.3, 0.6, 2.0, 0xd97706); // rounded straw-thatch dome
        b.box(cx, 3.3, cz, 1.5, 0.45, 1.25, 0xeab308);
      }
      // Ancient 600-year-old sacred Samsindang Zelkova Tree in the heart of Hahoe
      b.box(-1.2, 1.7, 1.8, 0.55, 2.2, 0.55, 0x78350f);
      b.box(-1.2, 3.9, 1.8, 2.4, 1.4, 2.4, 0x15803d);
      b.box(-1.2, 5.3, 1.8, 1.5, 0.75, 1.5, 0x22c55e);
      return true;
    }

    case 'kr3seongsan': {
      // Deep cobalt Jeju Pacific waters & foamy surf around the volcanic tuff headland
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x1d4ed8);
      b.box(0, 0.65, 0, 12.6, 0.22, 11.0, 0x3b82f6, { opacity: 0.75 });
      // Narrow green land-bridge isthmus connecting Jeju to the volcanic fortress
      b.box(-4.6, 0.65, 2.4, 3.6, 0.75, 3.2, 0x16a34a);
      // Massive steep-walled hydrovolcanic TUFF CONE fortress of Seongsan Ilchulbong!
      b.box(0.5, 0.65, -0.4, 8.8, 2.4, 8.4, 0x44403c);
      b.box(0.5, 3.05, -0.4, 8.2, 2.4, 7.8, 0x57534e);
      // Lush emerald grassy crater bowl sunken inside the 600-meter volcanic rim
      b.box(0.5, 4.9, -0.4, 6.2, 0.55, 5.8, 0x22c55e);
      b.box(0.5, 4.5, -0.4, 4.6, 0.45, 4.2, 0x16a34a);
      // Iconic ring of jagged tooth-like volcanic crown pinnacles encircling the crater!
      const teeth = 16;
      for (let i = 0; i < teeth; i++) {
        const ang = (i / teeth) * Math.PI * 2;
        const tx = 0.5 + Math.cos(ang) * 3.55;
        const tz = -0.4 + Math.sin(ang) * 3.35;
        const th = 1.65 + (i % 3) * 0.55;
        b.box(tx, 5.45, tz, 1.05, th, 1.05, i % 2 === 0 ? 0x57534e : 0x44403c);
        b.box(tx, 5.45 + th, tz, 0.55, 0.55, 0.55, 0x65a30d); // mossy tuff crown tip
      }
      // Wooden zigzag hiking stairway climbing the western volcanic slope
      b.box(-3.6, 1.4, 1.4, 0.9, 1.4, 1.2, 0xb45309);
      b.box(-3.2, 2.8, 0.4, 0.9, 1.4, 1.2, 0xd97706);
      b.box(-2.8, 4.2, -0.5, 0.9, 1.3, 1.2, 0xb45309);
      // Warm golden Pacific sunrise orb glowing over the eastern sea horizon
      b.box(5.4, 7.2, -4.2, 1.4, 1.4, 0.6, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.3 });
      return true;
    }

    case 'kr3yonggungsa': {
      // Crashing East Sea cobalt swells & foaming white surf along Busan’s coast
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x0369a1);
      b.box(0, 0.65, 1.5, 12.6, 0.25, 8.2, 0x0ea5e9, { opacity: 0.78 });
      b.box(0.5, 0.9, 3.6, 10.0, 0.3, 1.1, 0xf8fafc, { opacity: 0.85 }); // foaming ocean spray
      // Craggy dark coastal granite ledges holding the temple directly over the waves!
      b.box(-2.2, 0.65, -1.6, 7.6, 2.5, 6.2, 0x44403c);
      b.box(3.8, 0.65, 0.6, 3.6, 2.2, 4.6, 0x57534e); // eastern cliff spur across sea inlet
      // Iconic stone ARCHED SEA-INLET BRIDGE spanning foaming ocean water!
      b.box(1.5, 2.2, 0.6, 2.8, 0.45, 1.4, 0xd6d3d1);
      b.box(1.5, 2.65, 1.22, 2.8, 0.35, 0.16, 0xa8a29e);
      b.box(1.5, 2.65, -0.02, 2.8, 0.35, 0.16, 0xa8a29e);
      // Main Daeungjeon Sea-Cliff Hall with vibrant Korean DANCHEONG teal & crimson woodwork!
      b.box(-2.4, 3.15, -1.8, 5.2, 1.8, 3.2, 0xb91c1c);
      b.box(-2.4, 4.65, -1.8, 5.4, 0.38, 3.4, 0x10b981); // vibrant dancheong eaves band
      b.box(-2.4, 5.03, -1.8, 6.2, 0.55, 4.0, 0x334155); // sweeping curved gray-tile roof
      b.box(-2.4, 5.58, -1.8, 4.8, 0.75, 2.7, 0x1e293b);
      b.box(-2.4, 6.33, -1.8, 3.8, 0.35, 0.7, 0x64748b);
      // Three-story coastal stone pagoda & glowing golden Buddha statue on the rock terrace
      b.box(0.5, 3.15, -2.5, 1.1, 2.4, 1.1, 0xd6d3d1);
      b.box(0.5, 5.55, -2.5, 1.35, 0.25, 1.35, 0xa8a29e);
      b.box(0.5, 5.8, -2.5, 0.75, 0.75, 0.75, 0xe7e5e4);
      b.box(4.0, 2.85, 0.6, 1.0, 1.55, 1.0, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 }); // golden sea Buddha
      // Colorful temple paper lanterns stringing down the cliffside stairs
      for (const lx of [-4.2, -3.2, -2.2, -1.2]) {
        b.box(lx, 3.6, 1.0, 0.3, 0.36, 0.3, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.8 });
      }
      return true;
    }

    case 'kr3hwaseong': {
      // Verdant Suwon parkland & Suwoncheon stream crossing the fortress line
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x3f6212);
      b.box(2.8, 0.65, 0, 3.8, 0.22, 11.0, 0x0ea5e9, { opacity: 0.82 }); // Suwoncheon stream
      // Sweeping granite & gray-brick Joseon ramparts climbing across the landscape
      b.box(-2.8, 0.65, -0.6, 6.8, 2.4, 1.8, 0x9ca3af);
      for (let bx = -5.8; bx <= 0.2; bx += 0.9) {
        b.box(bx, 3.05, 0.2, 0.65, 0.55, 0.35, 0xd6d3d1); // notched granite merlons
      }
      // Iconic HWAHONGMUN 7-Arch Stone Floodgate & Pavilion spanning Suwoncheon stream!
      b.box(2.8, 0.65, -0.6, 4.6, 2.35, 2.0, 0xd6d3d1);
      for (const ax of [1.1, 1.95, 2.8, 3.65, 4.5]) {
        b.box(ax, 0.75, 0.42, 0.55, 1.25, 0.2, 0x0369a1); // arched water sluices
      }
      b.box(2.8, 3.0, -0.6, 3.6, 1.2, 1.8, 0xb91c1c); // Banghwasuryujeong / floodgate timber pavilion
      b.box(2.8, 4.2, -0.6, 4.4, 0.48, 2.4, 0x334155);
      b.box(2.8, 4.68, -0.6, 3.4, 0.55, 1.6, 0x1e293b);
      // Monumental two-story JANGANMUN / PALDALMUN royal gate pavilion (left)
      b.box(-3.2, 0.65, -0.6, 4.0, 2.75, 2.8, 0x78716c);
      b.box(-3.2, 0.75, 0.82, 1.5, 1.85, 0.2, 0x1e293b); // grand rainbow stone arch
      b.box(-3.2, 3.4, -0.6, 3.4, 1.35, 2.2, 0x991b1b);
      b.box(-3.2, 4.75, -0.6, 4.2, 0.45, 2.8, 0x334155); // lower curved roof
      b.box(-3.2, 5.2, -0.6, 2.4, 1.1, 1.5, 0xb91c1c);
      b.box(-3.2, 6.3, -0.6, 3.2, 0.5, 2.1, 0x1e293b); // upper double-eave roof
      b.box(-3.2, 6.8, -0.6, 2.4, 0.32, 0.6, 0x64748b);
      // Brick signal watchtower (Gongsimdon) guarding the eastern ridge
      b.box(5.3, 0.65, -2.4, 1.9, 3.8, 1.9, 0x64748b);
      b.box(5.3, 4.45, -2.4, 2.2, 0.55, 2.2, 0x334155);
      return true;
    }

    case 'kr3boseong': {
      // Sculpted rolling South Jeolla hillside base
      b.box(0, 0, 0, 13.0, 0.8, 11.4, 0x14532d);
      // Mesmerizing undulating stripes of velvety EMERALD & MATCHA GREEN TEA HEDGEROWS climbing the ridge!
      const rows = 9;
      for (let r = 0; r < rows; r++) {
        const rz = 4.4 - r * 1.1;
        const baseH = 0.8 + r * 0.65;
        const teaColor = r % 3 === 0 ? 0x16a34a : r % 3 === 1 ? 0x22c55e : 0x15803d;
        // Left contoured tea wave
        b.box(-3.2, 0.8, rz, 6.2, baseH, 0.78, 0x14532d);
        b.box(-3.2, 0.8 + baseH, rz, 6.2, 0.52, 0.72, teaColor);
        // Right contoured tea wave (gently offset for organic undulating topography)
        b.box(3.5, 0.8, rz - 0.15, 5.4, baseH + 0.25, 0.78, 0x14532d);
        b.box(3.5, 1.05 + baseH, rz - 0.15, 5.4, 0.52, 0.72, r % 2 === 0 ? 0x22c55e : 0x4ade80);
      }
      // Iconic bisecting avenue of towering dark-green KOREAN CEDAR TREES & footpath!
      b.box(0.4, 0.8, 0.6, 1.2, 0.35, 9.6, 0xd6bfa2); // scenic red-clay walkway
      for (const cz of [3.8, 1.6, -0.6, -2.8]) {
        const ty = 1.0 + (4.2 - cz) * 0.45;
        for (const side of [-0.95, 1.75]) {
          b.box(side, ty, cz, 0.35, 3.2, 0.35, 0x57260b);
          b.box(side, ty + 1.8, cz, 1.4, 1.4, 1.4, 0x064e3b);
          b.box(side, ty + 3.2, cz, 0.9, 1.1, 0.9, 0x065f46);
        }
      }
      // Scenic wooden ridge lookout pavilion crowning the top of Daehan Dawon
      b.box(-2.4, 6.6, -4.2, 2.2, 1.35, 2.0, 0x78350f);
      b.box(-2.4, 7.95, -4.2, 2.8, 0.55, 2.5, 0x334155);
      return true;
    }

    case 'kr3suncheon': {
      // Coastal tidal mudflat (Getbol) base reflecting golden sunset light
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x78716c);
      // Vast shimmering GOLDEN REED FIELDS blanketing the estuary
      b.box(0, 0.65, 0, 12.6, 0.85, 10.8, 0xca8a04);
      b.box(-2.4, 1.5, 1.6, 4.4, 0.45, 4.4, 0xeab308);
      b.box(2.8, 1.5, -1.8, 4.6, 0.45, 4.6, 0xd97706);
      // Iconic sweeping S-CURVE TIDAL WATERWAY reflecting liquid amber-blue sunset!
      const sCurve: [number, number, number, number][] = [
        [-3.8, 4.2, 2.6, 2.6],
        [-2.2, 2.4, 2.4, 2.2],
        [0.0, 1.0, 2.5, 2.0],
        [2.2, -0.4, 2.4, 2.2],
        [3.6, -2.2, 2.4, 2.2],
        [1.8, -3.8, 2.8, 2.2],
        [-0.8, -4.5, 3.0, 1.8],
      ];
      for (const [sx, sz, sw, sd] of sCurve) {
        b.box(sx, 0.72, sz, sw, 0.88, sd, 0x0284c7);
        b.box(sx, 1.6, sz, sw * 0.84, 0.14, sd * 0.84, 0xfbbf24, {
          opacity: 0.65,
          emissive: 0xd97706,
          emissiveIntensity: 0.35,
        });
      }
      // Sculpted circular reed islets floating in the tidal bend
      b.box(0.1, 1.5, -1.6, 1.9, 0.45, 1.9, 0xeab308);
      b.box(-1.6, 1.5, 0.2, 1.5, 0.4, 1.5, 0xca8a04);
      // Meandering elevated wooden reed boardwalk & curved pedestrian bridge
      b.box(-3.0, 1.85, 1.8, 4.8, 0.22, 0.75, 0x92400e);
      b.box(-0.6, 2.15, 1.2, 2.2, 0.24, 0.75, 0xb45309);
      b.box(2.6, 1.85, 2.4, 3.8, 0.22, 0.75, 0x92400e);
      // Yongsan Observatory green hill overlooking the S-curve wetland (rear left)
      b.box(-4.6, 0.65, -3.8, 3.4, 3.4, 3.2, 0x166534);
      b.box(-4.6, 4.05, -3.8, 1.8, 1.1, 1.6, 0x78350f);
      b.box(-4.6, 5.15, -3.8, 2.2, 0.45, 2.0, 0x334155);
      // White migratory hooded cranes poised in the golden reeds
      b.box(3.4, 1.95, 1.2, 0.26, 0.65, 0.26, 0xf8fafc);
      b.box(4.0, 1.95, 1.7, 0.26, 0.65, 0.26, 0xf8fafc);
      return true;
    }

    case 'kr3cheomseongdae': {
      // Lush Gyeongju historic park lawn with blush-pink muhly grass & Silla royal burial mounds!
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x22c55e);
      // Blush-pink autumn muhly grass beds flanking the foreground
      b.box(-3.6, 0.65, 3.2, 3.8, 0.55, 2.8, 0xf472b6);
      b.box(3.8, 0.65, 3.4, 3.4, 0.5, 2.6, 0xf9a8d4);
      // Smooth emerald dome Silla royal burial mounds (Tumuli / Daereungwon) in the background
      b.box(-3.8, 0.65, -3.2, 4.2, 1.6, 4.0, 0x16a34a);
      b.box(-3.8, 2.25, -3.2, 2.8, 0.95, 2.6, 0x22c55e);
      b.box(3.8, 0.65, -3.0, 3.8, 1.4, 3.6, 0x15803d);
      b.box(3.8, 2.05, -3.0, 2.4, 0.8, 2.2, 0x16a34a);
      // Iconic 7th-century CHEOMSEONGDAE bottle-shaped granite star observatory!
      // Two-tier square granite foundation plinth
      b.box(0, 0.65, 0.2, 4.2, 0.55, 4.2, 0xa8a29e);
      b.box(0, 1.2, 0.2, 3.6, 0.45, 3.6, 0xd6d3d1);
      // Gracefully curved tapered cylindrical granite body (27 stone courses symbolized in smooth tiers)
      const courses: [number, number][] = [
        [3.1, 0.95],
        [2.9, 0.95],
        [2.65, 0.95],
        [2.4, 0.95],
        [2.15, 0.95],
        [1.95, 0.95],
        [1.82, 0.95],
        [1.76, 0.85],
      ];
      let cy = 1.65;
      for (let i = 0; i < courses.length; i++) {
        const [cw, ch] = courses[i];
        b.box(0, cy, 0.2, cw, ch, cw, i % 2 === 0 ? 0xd6d3d1 : 0xcbc7c1);
        cy += ch;
      }
      // Iconic square middle astronomical entrance window facing south
      b.box(0, 4.7, 1.42, 0.92, 0.95, 0.25, 0x1e293b);
      b.box(0, 4.7, 1.46, 0.62, 0.65, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Signature interlocked #-shaped granite top observatory crown (Jeongjaseok)!
      b.box(0, cy, 0.95, 2.5, 0.42, 0.35, 0xe7e5e4);
      b.box(0, cy, -0.55, 2.5, 0.42, 0.35, 0xe7e5e4);
      b.box(-0.75, cy + 0.42, 0.2, 0.35, 0.42, 2.5, 0xd6d3d1);
      b.box(0.75, cy + 0.42, 0.2, 0.35, 0.42, 2.5, 0xd6d3d1);
      // Subtle starlight beacon shimmering above the ancient Silla observatory
      b.box(0, cy + 1.35, 0.2, 0.35, 0.35, 0.35, 0x93c5fd, { emissive: 0x60a5fa, emissiveIntensity: 1.2 });
      return true;
    }

    case 'kr3dmz': {
      // Wide blue Imjin River & verdant northern/southern frontier embankments
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x0369a1);
      b.box(0, 0.65, -0.2, 12.6, 0.22, 5.2, 0x38bdf8, { opacity: 0.78 }); // Imjin River channel
      b.box(0, 0.65, 3.8, 12.6, 1.0, 3.6, 0x4d7c0f); // South Imjingak Peace Park bank
      b.box(0, 0.65, -4.1, 12.6, 1.1, 3.0, 0x3f6212); // Northern frontier hill bank
      // Historic STEEL-TRUSS FREEDOM / DOKGAE BRIDGE spanning the Imjin River!
      b.box(2.0, 1.55, -0.2, 2.2, 0.45, 7.6, 0x78716c); // deck
      b.box(2.0, 0.65, -1.6, 1.6, 0.9, 0.9, 0x57534e); // river pier
      b.box(2.0, 0.65, 1.2, 1.6, 0.9, 0.9, 0x57534e); // river pier
      // Dark steel truss portals & overhead crossbars
      for (const tz of [-2.4, -0.8, 0.8, 2.4]) {
        b.box(1.05, 2.0, tz, 0.24, 1.75, 0.24, 0x334155);
        b.box(2.95, 2.0, tz, 0.24, 1.75, 0.24, 0x334155);
        b.box(2.0, 3.65, tz, 2.1, 0.22, 0.22, 0x475569);
      }
      b.box(1.05, 3.65, 0, 0.22, 0.22, 5.0, 0x475569);
      b.box(2.95, 3.65, 0, 0.22, 0.22, 5.0, 0x475569);
      // Iconic PEACE RIBBON FENCE bursting with colorful handwritten prayers for reunification!
      const ribbonColors = [0xef4444, 0xfacc15, 0x3b82f6, 0x22c55e, 0xf472b6, 0xf97316, 0xf8fafc];
      for (let i = 0; i < 7; i++) {
        const rx = -5.2 + i * 0.75;
        b.box(rx, 1.65, 2.15, 0.55, 1.35, 0.24, ribbonColors[i]);
      }
      // Tiered modern Imjingak Peace Observatory terrace overlooking the northern horizon (left)
      b.box(-3.2, 1.65, 3.8, 4.4, 2.2, 2.8, 0xe2e8f0);
      b.box(-3.2, 3.85, 3.8, 4.8, 0.45, 3.2, 0x3b82f6);
      b.box(-3.2, 4.3, 3.8, 3.4, 0.9, 2.0, 0x0ea5e9, { opacity: 0.75 }); // panoramic viewing glass
      // Preserved historic rust-brown Gyeongui steam locomotive monument beside the bridge
      b.box(4.8, 1.65, 3.8, 1.1, 1.15, 2.8, 0x7c2d12);
      b.box(4.8, 2.8, 2.8, 0.35, 0.65, 0.35, 0x451a03); // smokestack
      return true;
    }

    case 'kr3songdo': {
      // Sleek Songdo Central Park mirror lagoon & Yellow Sea horizon
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x0f172a);
      b.box(0, 0.6, 0.6, 12.6, 0.24, 9.8, 0x0284c7, { opacity: 0.82 });
      // Futuristic silver-aluminum TRI-BOWL cultural pavilion floating above the water basin!
      const bowls: [number, number][] = [
        [-2.2, 2.4],
        [0.4, 1.4],
        [-1.8, -0.4],
      ];
      for (const [bx, bz] of bowls) {
        // Tapered inverted-cone reflective metallic tiers glowing with cool cyan light
        b.box(bx, 0.84, bz, 0.95, 0.65, 0.95, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.9 });
        b.box(bx, 1.49, bz, 1.75, 0.75, 1.75, 0xcbd5e1);
        b.box(bx, 2.24, bz, 2.55, 0.85, 2.55, 0xe2e8f0);
        b.box(bx, 3.09, bz, 2.95, 0.42, 2.95, 0xf8fafc);
        b.box(bx, 2.75, bz, 2.7, 0.14, 2.7, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.8 }); // LED rim
      }
      // Sleek pedestrian walkway entering the Tri-Bowl lagoon
      b.box(-4.6, 0.9, 2.6, 3.2, 0.22, 1.1, 0xe2e8f0);
      // Soaring twin diamond cable-stayed pylons of INCHEON GRAND BRIDGE across the rear sea!
      b.box(0, 2.4, -3.5, 12.6, 0.42, 1.4, 0x64748b); // highway bridge deck
      for (const px of [-2.4, 3.4]) {
        // Tapered diamond concrete pylon legs
        b.box(px - 0.75, 0.6, -3.5, 0.42, 4.2, 0.55, 0xf1f5f9);
        b.box(px + 0.75, 0.6, -3.5, 0.42, 4.2, 0.55, 0xf1f5f9);
        b.box(px - 0.42, 4.8, -3.5, 0.4, 3.0, 0.5, 0xf8fafc);
        b.box(px + 0.42, 4.8, -3.5, 0.4, 3.0, 0.5, 0xf8fafc);
        b.box(px, 7.8, -3.5, 0.55, 1.8, 0.55, 0xf8fafc); // diamond apex
        b.box(px, 4.8, -3.5, 1.4, 0.35, 0.45, 0xe2e8f0); // crossbeam
        // Diagonal stay cables fanning down to the bridge deck
        for (const off of [-1.8, -1.0, 1.0, 1.8]) {
          b.box(px + off * 0.65, 2.8 + (2.0 - Math.abs(off)) * 1.4, -3.5, 0.1, 2.6, 0.1, 0xbae6fd, { opacity: 0.85 });
        }
      }
      return true;
    }

    case 'kr3ulleungdo': {
      // Crystal-clear cobalt-emerald East Sea waters surrounding remote Ulleungdo
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x0369a1);
      b.box(0, 0.65, 0, 12.6, 0.25, 11.0, 0x0d9488, { opacity: 0.72 });
      // Sheer steep volcanic basalt cliffs of Ulleungdo rising toward Seonginbong Peak!
      b.box(-2.4, 0.65, -1.6, 6.8, 4.6, 6.2, 0x334155);
      b.box(-2.8, 5.25, -2.0, 5.2, 2.8, 4.6, 0x166534); // juniper-and-cedar mountain slope
      b.box(-3.0, 8.05, -2.2, 2.8, 1.7, 2.6, 0x15803d); // Seonginbong summit
      // Iconic ELEPHANT ROCK (Gongam) columnar basalt sea arch plunging into the emerald cove!
      b.box(2.0, 0.65, 1.8, 1.6, 3.8, 2.2, 0x475569);
      b.box(4.7, 0.65, 1.8, 1.15, 3.4, 1.6, 0x334155); // elephant trunk dipping into the sea
      b.box(3.3, 3.2, 1.8, 3.8, 1.45, 2.0, 0x475569); // sculpted arch back
      b.box(3.3, 4.65, 1.8, 2.6, 0.65, 1.5, 0x16a34a); // green cedar tuft on Elephant Rock
      // Offshore Samseonam ("Three Fairies") dramatic volcanic sea stacks
      b.box(4.2, 0.65, -3.2, 1.4, 4.4, 1.4, 0x475569);
      b.box(4.2, 5.05, -3.2, 1.0, 0.65, 1.0, 0x22c55e);
      b.box(2.2, 0.65, -4.1, 1.1, 3.2, 1.1, 0x334155);
      // Dramatic cliff-hugging coastal boardwalk & white foam surf
      b.box(-1.6, 1.8, 1.8, 4.2, 0.24, 0.75, 0xd97706);
      b.box(0.5, 0.88, 3.4, 8.8, 0.22, 0.9, 0xe0f2fe, { opacity: 0.75 });
      return true;
    }

    case 'kr3nami': {
      // Calm sapphire Bukhangang River surrounding half-moon Nami Island
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x0284c7);
      b.box(0, 0.6, 0, 12.6, 0.2, 11.0, 0x38bdf8, { opacity: 0.72 });
      // Wooded half-moon island ground carpeted in crisp autumn gold
      b.box(0, 0.6, -0.4, 9.8, 0.65, 9.2, 0x854d0e);
      b.box(0, 1.25, -0.4, 9.2, 0.22, 8.6, 0xd97706); // fallen golden leaf carpet
      // Iconic arrow-straight gravel METASEQUOIA TREE LANE bisecting the island!
      b.box(0, 1.47, -0.4, 2.2, 0.14, 8.6, 0xe7d5b5);
      // Symmetrical twin cathedral rows of soaring autumn Metasequoia redwoods & golden ginkgos!
      const laneZ = [-3.6, -1.8, 0.0, 1.8, 3.2];
      for (let i = 0; i < laneZ.length; i++) {
        const tz = laneZ[i];
        for (const side of [-1, 1]) {
          const tx = side * 2.15;
          b.box(tx, 1.47, tz, 0.42, 4.2, 0.42, 0x78350f); // tall straight redwood trunk
          // Layered blazing autumn foliage (redwood-amber, fiery orange, crimson maple, golden ginkgo)
          const col1 = i % 2 === 0 ? 0xea580c : 0xf59e0b;
          const col2 = i % 2 === 0 ? 0xfacc15 : 0xdc2626;
          b.box(tx, 4.4, tz, 2.1, 1.45, 1.7, col1);
          b.box(tx, 5.85, tz, 1.55, 1.35, 1.35, col2);
          b.box(tx, 7.2, tz, 0.9, 1.0, 0.9, 0xfde047);
        }
      }
      // Outer crimson maple accent trees framing the island edge
      b.box(-4.0, 1.47, -1.6, 0.35, 2.4, 0.35, 0x78350f);
      b.box(-4.0, 3.87, -1.6, 1.7, 1.4, 1.7, 0xdc2626);
      b.box(4.0, 1.47, -1.2, 0.35, 2.4, 0.35, 0x78350f);
      b.box(4.0, 3.87, -1.2, 1.7, 1.4, 1.7, 0xfacc15);
      // Warm romantic path lanterns & wooden Nami Island ferry dock on the riverfront
      b.box(-1.25, 2.2, 2.6, 0.24, 0.32, 0.24, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      b.box(1.25, 2.2, 2.6, 0.24, 0.32, 0.24, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      b.box(0, 0.82, 4.7, 2.6, 0.28, 1.6, 0x92400e); // wooden ferry pier
      b.box(3.0, 0.85, 4.9, 2.2, 0.45, 0.95, 0xf8fafc); // Naminara river ferry
      b.box(3.0, 1.3, 4.9, 1.2, 0.45, 0.75, 0x0284c7);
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
