import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 8 — Guatemala (+8), Panama (+8), Dominican Republic (+8), Jamaica (+8) = 32 models
export function buildDeepStep8CaribCentAmVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇬🇹 GUATEMALA (+8)
    // ==========================================
    case 'gt8yaxhapyramids': {
      // Twin blue-green Petén lakes (Lake Yaxhá front & Lake Sacnab rear) with warm sunset reflections
      b.box(0, 0, 3.6, 13.4, 0.45, 4.6, 0x0d9488);
      b.box(0, 0.42, 3.9, 12.6, 0.1, 3.6, 0x2dd4bf, { opacity: 0.72 });
      b.box(0, 0.48, 4.6, 5.4, 0.08, 1.4, 0xf59e0b, { emissive: 0xea580c, emissiveIntensity: 0.65, opacity: 0.75 }); // Sunset lake shimmer
      b.box(0, 0, -4.4, 13.4, 0.45, 3.0, 0x0f766e);
      b.box(0, 0.42, -4.4, 12.4, 0.1, 2.4, 0x14b8a6, { opacity: 0.68 });
      // Forestead karst limestone ridge between the twin lagoons
      b.box(0, 0, -0.4, 12.8, 1.25, 5.8, 0x166534);
      b.box(0, 1.25, -0.5, 11.4, 0.65, 4.8, 0x15803d);
      // Ceremonial plaza limestone paving
      b.box(0, 1.9, -0.4, 9.6, 0.3, 4.0, 0xd6d3d1);
      // Iconic towering Temple 216 (Eastern Acropolis) — 9 stepped Maya limestone tiers!
      const stone = 0xe7e5e4;
      const warmStone = 0xd6d3d1;
      for (let i = 0; i < 8; i++) {
        const w = 4.6 - i * 0.44;
        const d = 4.0 - i * 0.36;
        b.box(-1.6, 2.2 + i * 0.78, -0.6, w, 0.78, d, i % 2 === 0 ? stone : warmStone);
      }
      // Steep central Maya staircase up Temple 216
      for (let s = 0; s < 10; s++) {
        b.box(-1.6, 2.25 + s * 0.62, 1.55 - s * 0.16, 1.25, 0.52, 0.55, 0xf5f5f4);
      }
      // Summit sanctuary & carved roof comb bathed in warm sunset gold
      b.box(-1.6, 8.44, -0.6, 1.55, 1.35, 1.35, 0xe7e5e4);
      b.box(-1.6, 8.65, 0.08, 0.52, 0.85, 0.18, 0x1c1917); // Dark doorway
      b.box(-1.6, 9.79, -0.75, 1.35, 1.25, 0.42, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.4 }); // Sunset-lit roof comb
      // Twin-Pyramid Complex companion pyramid on right
      for (let i = 0; i < 5; i++) {
        b.box(3.1, 2.2 + i * 0.72, -0.5, 3.2 - i * 0.46, 0.72, 3.0 - i * 0.42, i % 2 === 0 ? warmStone : stone);
      }
      b.box(3.1, 5.8, -0.5, 0.95, 0.9, 0.95, 0xe7e5e4);
      b.box(3.1, 3.8, 0.9, 0.9, 2.8, 0.4, 0xf5f5f4);
      // Petén ceiba rainforest trees framing the ridge
      for (const [tx, tz, th] of [
        [-5.2, 1.2, 2.8],
        [-4.8, -2.0, 3.2],
        [5.2, 1.1, 2.6],
        [5.1, -2.1, 3.0],
        [0.8, -2.4, 2.7],
      ]) {
        b.box(tx, 1.6, tz, 0.4, th, 0.4, 0x78350f);
        b.box(tx, 1.6 + th, tz, 1.85, 1.05, 1.85, 0x15803d);
        b.box(tx, 2.45 + th, tz, 1.25, 0.65, 1.25, 0x22c55e);
      }
      return true;
    }

    case 'gt8pacayavolcano': {
      // Highland foothills & vast solidified jet-black basalt lava field
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x1c1917);
      b.box(-4.6, 0.7, 3.2, 3.8, 0.5, 4.2, 0x166534); // Green pine highland slope
      b.box(0.8, 0.7, 2.4, 8.6, 0.55, 6.2, 0x292524); // Cooled jagged basalt apron
      // Stepped dark basalt MacKenney Stratovolcano Cone
      const cone: [number, number, number, number, number, number, number][] = [
        [0, 0.7, -0.8, 10.6, 1.25, 9.2, 0x292524],
        [0, 1.95, -0.9, 8.8, 1.35, 7.8, 0x1c1917],
        [0, 3.3, -1.0, 7.0, 1.45, 6.3, 0x27272a],
        [0, 4.75, -1.05, 5.4, 1.45, 4.9, 0x18181b],
        [0, 6.2, -1.1, 3.9, 1.35, 3.6, 0x27272a],
        [0, 7.55, -1.1, 2.7, 1.1, 2.5, 0x1c1917],
      ];
      for (const [x, y, z, sx, sy, sz, c] of cone) {
        b.box(x, y, z, sx, sy, sz, c);
      }
      // Glowing incandescent summit magma crater!
      b.box(0, 8.45, -1.1, 1.8, 0.45, 1.65, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 1.0 });
      b.box(0, 8.75, -1.1, 1.15, 0.35, 1.05, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      // Winding glowing lava rivers pouring down the black basalt flanks
      const lavaFlow: [number, number, number, number, number, number][] = [
        [0.4, 7.6, 0.15, 0.65, 0.9, 0.4],
        [0.9, 6.4, 0.85, 0.72, 1.2, 0.45],
        [1.4, 5.0, 1.55, 0.85, 1.4, 0.5],
        [1.8, 3.6, 2.35, 0.95, 1.35, 0.65],
        [2.2, 2.2, 3.2, 1.1, 1.2, 0.9],
        [2.4, 1.25, 4.15, 1.45, 0.38, 1.65],
        [-1.1, 5.6, 1.15, 0.55, 1.15, 0.4],
        [-1.6, 4.2, 1.9, 0.62, 1.25, 0.5],
        [-2.0, 2.6, 2.75, 0.75, 1.15, 0.75],
      ];
      for (const [lx, ly, lz, lw, lh, ld] of lavaFlow) {
        b.box(lx, ly, lz, lw, lh, ld, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
        b.box(lx, ly + lh * 0.25, lz + 0.08, lw * 0.52, lh * 0.6, ld * 0.55, 0xfef08a, {
          emissive: 0xf59e0b,
          emissiveIntensity: 1.0,
        });
      }
      // Rising white-grey volcanic steam & ash plume drifting upward
      b.box(0.15, 9.25, -1.1, 1.4, 1.1, 1.3, 0xe2e8f0, { opacity: 0.78 });
      b.box(0.85, 10.35, -1.3, 1.95, 1.2, 1.75, 0xcbd5e1, { opacity: 0.68 });
      b.box(1.75, 11.45, -1.5, 2.4, 1.15, 2.0, 0xf1f5f9, { opacity: 0.55 });
      // Tiny highland pines on safe left ridge
      for (const [px, pz] of [
        [-5.2, 3.8],
        [-4.2, 4.4],
        [-5.5, 2.2],
      ]) {
        b.box(px, 1.2, pz, 0.3, 0.9, 0.3, 0x78350f);
        b.box(px, 2.0, pz, 1.0, 1.4, 1.0, 0x15803d);
      }
      return true;
    }

    case 'gt8quiriguastelae': {
      // Lush emerald Motagua Valley ceremonial park lawn
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x15803d);
      b.box(0, 0.7, 0, 11.6, 0.25, 10.4, 0x22c55e);
      // Stepped stone ceremonial plaza plinths
      b.box(0, 0.95, -0.4, 8.6, 0.45, 7.2, 0xa8a29e);
      b.box(0, 1.4, -0.6, 3.2, 0.55, 2.8, 0xd6d3d1);
      // ICONIC STELA E — 10.6 m Tallest Ancient Maya Carved Sandstone Monolith!
      const sandstone = 0xc2b280;
      const darkCarve = 0x8c7853;
      const mossAccent = 0x4d7c0f;
      b.box(0, 1.95, -0.6, 1.55, 8.2, 1.15, sandstone);
      // Deeply sculpted royal Maya face, feathered headdress, ceremonial bar & hieroglyph side panels
      b.box(0, 7.9, -0.02, 1.75, 1.6, 0.26, darkCarve); // Feathered headdress crest
      b.box(0, 8.4, 0.08, 1.15, 0.7, 0.22, 0xd97706); // Royal jade/gold relief crown detail
      b.box(0, 6.5, -0.02, 1.15, 1.15, 0.28, 0xd6cbb1); // Sculpted king portrait
      b.box(0, 5.2, -0.02, 1.65, 0.55, 0.3, darkCarve); // Double-headed ceremonial serpent bar
      for (let gy = 2.4; gy <= 7.4; gy += 0.9) {
        b.box(-0.82, gy, -0.6, 0.18, 0.58, 0.85, darkCarve); // Long Count glyph blocks
        b.box(0.82, gy, -0.6, 0.18, 0.58, 0.85, darkCarve);
      }
      b.box(0, 10.15, -0.6, 1.25, 0.6, 0.95, mossAccent); // Tropical moss cap
      // Companion carved Maya Stelae C & D flanking the Great Plaza
      for (const [sx, sz, sh] of [
        [-3.2, 0.8, 5.6],
        [3.3, -1.6, 5.2],
      ]) {
        b.box(sx, 1.4, sz, 1.2, sh, 0.95, sandstone);
        b.box(sx, 1.4 + sh * 0.65, sz + 0.45, 0.95, 1.2, 0.2, darkCarve);
        b.box(sx, 1.4 + sh * 0.35, sz + 0.45, 1.05, 0.5, 0.22, darkCarve);
        b.box(sx, 1.4 + sh, sz, 0.95, 0.35, 0.75, mossAccent);
      }
      // Famous Zoomorph P (Great Turtle Mythological Carved Stone Altar)
      b.box(2.7, 1.4, 1.8, 2.5, 1.35, 2.0, 0xa89f81);
      b.box(2.7, 2.75, 1.8, 1.85, 0.65, 1.5, 0x8c7853);
      b.box(2.7, 1.75, 2.82, 1.1, 0.8, 0.35, 0x78716c); // Carved Maya jaw portal
      // Towering rainforest ceiba trees & protective thatch roof shelter framing plaza
      for (const [tx, tz] of [
        [-5.4, -3.8],
        [5.4, -3.6],
        [-5.3, 3.6],
        [5.3, 3.4],
      ]) {
        b.box(tx, 0.7, tz, 0.6, 5.2, 0.6, 0x78350f);
        b.box(tx, 5.6, tz, 2.6, 1.4, 2.6, 0x166534);
        b.box(tx, 6.8, tz, 1.8, 0.9, 1.8, 0x22c55e);
      }
      return true;
    }

    case 'gt8castillosanfelipe': {
      // Sparkling Lake Izabal emptying into the Río Dulce channel
      b.box(0, 0, 0, 13.4, 0.5, 12.2, 0x0284c7);
      b.box(0, 0.45, 0, 12.8, 0.1, 11.4, 0x38bdf8, { opacity: 0.72 });
      // Grassy lakeside point & stone sea embankment
      b.box(-0.6, 0.5, -1.2, 8.8, 0.75, 7.6, 0x4d7c0f);
      b.box(-0.6, 1.25, -1.2, 7.4, 0.45, 6.2, 0xa8a29e);
      // Spanish Colonial Stone Fortress — Castillo de San Felipe de Lara
      const fortStone = 0xd6d3d1;
      const agedStone = 0xa8a29e;
      const terracotta = 0xb45309;
      // Main lower bastioned rampart walls
      b.box(-0.6, 1.7, -1.2, 5.8, 2.2, 4.6, fortStone);
      // Rounded Bustos Cannon Bastion jutting toward the lake narrows
      b.box(2.4, 1.7, 0.4, 2.6, 2.1, 2.6, agedStone);
      b.box(2.4, 3.8, 0.4, 2.8, 0.35, 2.8, fortStone);
      // Iron cannons pointing across the Río Dulce anti-pirate narrows
      for (const [cx, cz] of [
        [3.7, 0.4],
        [2.4, 1.75],
        [0.6, 1.25],
        [-1.8, 1.25],
      ]) {
        b.box(cx, 3.45, cz, 0.42, 0.3, 0.85, 0x1f2937);
      }
      // Central elevated crenellated Stone Keep & Watchtower
      b.box(-1.1, 3.9, -1.5, 3.4, 2.4, 2.8, fortStone);
      b.box(-1.1, 6.3, -1.5, 3.7, 0.45, 3.1, agedStone); // Parapet ledge
      // Corner sentry turret & red-tiled guardhouse
      b.box(-2.4, 6.75, -2.5, 1.25, 1.9, 1.25, fortStone);
      b.box(-2.4, 8.65, -2.5, 1.5, 0.65, 1.5, terracotta);
      b.box(-2.4, 9.3, -2.5, 0.9, 0.55, 0.9, terracotta);
      // Warm torch-lit arched fortress gate
      b.box(-0.6, 2.1, 1.15, 1.15, 1.5, 0.2, 0x451a03);
      b.box(-0.6, 3.0, 1.22, 0.45, 0.45, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Timber drawbridge spanning the lakeside moat
      b.box(-0.6, 1.45, 2.55, 1.4, 0.25, 2.7, 0x92400e);
      b.box(-1.25, 1.7, 2.55, 0.14, 0.45, 2.7, 0x78350f);
      b.box(0.05, 1.7, 2.55, 0.14, 0.45, 2.7, 0x78350f);
      // Sailboat gliding past on Lake Izabal
      b.box(4.6, 0.55, 3.6, 1.6, 0.4, 0.75, 0xf8fafc);
      b.box(4.6, 0.95, 3.6, 0.12, 2.1, 0.12, 0x78350f);
      b.box(4.9, 1.65, 3.6, 0.9, 1.3, 0.1, 0xfef3c7);
      return true;
    }

    case 'gt8fuentesgeorginas': {
      // Cloud-forest volcanic base & mossy stone terraces
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x166534);
      // Towering fern-draped Volcán Zunil dark volcanic rock cliff in back
      b.box(0, 0.7, -3.6, 12.6, 7.6, 3.8, 0x44403c);
      b.box(-2.6, 2.6, -2.0, 5.2, 5.4, 1.8, 0x57534e);
      b.box(3.0, 2.2, -2.2, 4.8, 5.0, 1.8, 0x57534e);
      // Lush emerald cloud-forest moss, ferns & giant elephant-ear leaves clinging to the cliff
      for (const [fx, fy, fz, fw] of [
        [-4.2, 6.2, -1.6, 2.8],
        [-1.0, 7.4, -1.7, 3.4],
        [2.6, 6.6, -1.6, 3.0],
        [4.8, 4.8, -1.5, 2.2],
        [-5.0, 3.8, -1.5, 2.2],
      ]) {
        b.box(fx, fy, fz, fw, 1.6, 1.5, 0x15803d);
        b.box(fx, fy + 1.0, fz + 0.25, fw * 0.7, 0.85, 1.1, 0x22c55e);
      }
      // Tiered dark-basalt stone retaining walls enclosing the glowing geothermal pools!
      // Upper Hot Pool
      b.box(-0.6, 2.0, -0.4, 7.2, 1.5, 3.4, 0x57534e);
      b.box(-0.6, 3.25, -0.4, 6.3, 0.35, 2.6, 0x5eead4, { emissive: 0x14b8a6, emissiveIntensity: 0.45, opacity: 0.9 });
      // Mid-level Warm Pool
      b.box(0.8, 0.9, 2.5, 8.6, 1.3, 3.6, 0x78716c);
      b.box(0.8, 1.95, 2.5, 7.6, 0.32, 2.7, 0x67e8f9, { emissive: 0x06b6d4, emissiveIntensity: 0.4, opacity: 0.88 });
      // Mineral hot-spring waterfall spouts pouring down the cliff into the upper pool
      b.box(-1.6, 3.55, -1.6, 0.85, 3.2, 0.45, 0xecfeff, { emissive: 0x67e8f9, emissiveIntensity: 0.35, opacity: 0.85 });
      b.box(1.4, 3.55, -1.55, 0.7, 2.6, 0.4, 0xecfeff, { emissive: 0x67e8f9, emissiveIntensity: 0.35, opacity: 0.85 });
      // Swirling translucent white volcanic steam clouds hovering over the hot pools!
      for (const [sx, sy, sz, sw] of [
        [-2.0, 4.1, -0.2, 2.0],
        [0.4, 4.6, 0.1, 2.4],
        [2.2, 3.2, 2.2, 2.2],
        [-0.8, 3.0, 2.6, 2.1],
        [0.2, 5.8, -0.3, 2.6],
      ]) {
        b.box(sx, sy, sz, sw, 0.85, 1.5, 0xf8fafc, { opacity: 0.52 });
      }
      // Cozy timber highland changing lodge & rustic stone steps on left
      b.box(-4.8, 0.7, 2.4, 2.4, 2.0, 2.4, 0x92400e);
      b.box(-4.8, 2.7, 2.4, 2.8, 0.55, 2.8, 0x7c2d12);
      b.box(-4.8, 1.5, 3.62, 0.65, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      return true;
    }

    case 'gt8elmiradorladanta': {
      // Unbroken sea of northern Petén rainforest covering the massive Preclassic basin
      b.box(0, 0, 0, 13.4, 0.8, 12.2, 0x14532d);
      // Colossal Basal Platforms of La Danta (2.8 million m³) draped mostly in living jungle
      b.box(0, 0.8, -0.2, 12.2, 1.45, 10.6, 0x166534);
      b.box(0, 2.25, -0.3, 10.2, 1.5, 8.8, 0x15803d);
      // Exposed ancient limestone retaining wall facets peeking through the emerald jungle
      b.box(0, 1.0, 5.1, 5.4, 1.1, 0.35, 0xd6d3d1);
      b.box(0, 2.5, 4.1, 4.4, 1.15, 0.35, 0xe7e5e4);
      // Upper Mega-Pyramid Core breaking dramatically above the treetops!
      const stone = 0xe7e5e4;
      const aged = 0xd6d3d1;
      for (let i = 0; i < 6; i++) {
        b.box(0, 3.75 + i * 0.92, -0.5, 7.6 - i * 0.95, 0.92, 6.4 - i * 0.8, i % 2 === 0 ? stone : aged);
      }
      // Monumental central ceremonial stair ascending straight out of the canopy
      for (let s = 0; s < 10; s++) {
        b.box(0, 1.2 + s * 0.82, 4.8 - s * 0.44, 1.6, 0.72, 0.65, 0xf5f5f4);
      }
      // Iconic Triadic Preclassic Summit Temple Complex (central peak + two flanking temples)
      b.box(0, 9.27, -0.7, 1.85, 1.9, 1.65, 0xe7e5e4);
      b.box(0, 11.17, -0.8, 1.4, 0.95, 0.55, 0xd6d3d1); // Summit roof crest
      b.box(-1.75, 8.8, 0.15, 1.1, 1.2, 1.1, aged); // Left triadic temple
      b.box(1.75, 8.8, 0.15, 1.1, 1.2, 1.1, aged); // Right triadic temple
      // Dense Petén canopy crowns blanketing the lower terraces & surrounding jungle floor
      for (const [tx, ty, tz, s] of [
        [-4.8, 3.5, 2.6, 2.2],
        [4.8, 3.5, 2.5, 2.2],
        [-4.6, 3.6, -3.2, 2.3],
        [4.6, 3.6, -3.2, 2.3],
        [-3.2, 5.2, 1.4, 1.8],
        [3.2, 5.2, 1.4, 1.8],
        [-5.6, 1.6, 4.6, 2.0],
        [5.6, 1.6, 4.6, 2.0],
      ]) {
        b.box(tx, ty, tz, s, 1.25, s, 0x16a34a);
        b.box(tx, ty + 0.9, tz, s * 0.68, 0.7, s * 0.68, 0x22c55e);
      }
      return true;
    }

    case 'gt8monterricocoast': {
      // Deep Pacific Ocean & curling foaming white surf
      b.box(0, 0, 3.6, 13.4, 0.5, 4.8, 0x0369a1);
      b.box(0, 0.45, 2.3, 13.2, 0.25, 1.2, 0x38bdf8, { opacity: 0.85 });
      b.box(0, 0.65, 1.65, 13.0, 0.22, 0.7, 0xf8fafc); // White Pacific breaker foam
      // Iconic Glittering Charcoal Volcanic Black-Sand Beach!
      b.box(0, 0, -0.6, 13.4, 0.85, 4.2, 0x292524);
      b.box(0, 0.85, -1.2, 13.4, 0.35, 3.0, 0x3f3f46);
      // Tranquil Emerald Mangrove Canal behind the barrier beach
      b.box(0, 0, -4.4, 13.4, 0.55, 3.4, 0x0f766e);
      b.box(0, 0.5, -4.4, 12.8, 0.12, 2.6, 0x14b8a6, { opacity: 0.72 });
      // Palm-thatched Monterrico seaside palapa & glowing sunset lanterns
      b.box(-2.6, 1.2, -1.4, 0.25, 2.4, 0.25, 0x78350f);
      b.box(-0.2, 1.2, -1.4, 0.25, 2.4, 0.25, 0x78350f);
      b.box(-2.6, 1.2, -2.8, 0.25, 2.4, 0.25, 0x78350f);
      b.box(-0.2, 1.2, -2.8, 0.25, 2.4, 0.25, 0x78350f);
      b.box(-1.4, 3.55, -2.1, 3.4, 0.7, 2.4, 0xd97706); // Golden palm thatch
      b.box(-1.4, 4.25, -2.1, 2.4, 0.65, 1.6, 0xb45309);
      b.box(-1.4, 4.9, -2.1, 1.2, 0.45, 0.9, 0x92400e);
      b.box(-1.4, 2.9, -1.35, 0.42, 0.42, 0.42, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Tortugario Sea Turtle Conservation Enclosure & olive ridley sea turtles heading for the tide!
      b.box(3.4, 1.2, -1.5, 2.8, 0.45, 2.0, 0x78350f);
      b.box(3.4, 1.22, -1.5, 2.4, 0.48, 1.6, 0x27272a);
      for (const [tx, tz] of [
        [2.6, 0.45],
        [3.6, 0.75],
        [4.4, 0.3],
        [1.5, 0.8],
      ]) {
        b.box(tx, 0.92, tz, 0.58, 0.24, 0.72, 0x15803d); // Olive ridley turtle shell
        b.box(tx, 0.9, tz + 0.42, 0.22, 0.16, 0.22, 0x4d7c0f); // Head
      }
      // Swaying coconut palms & mangrove clusters along the back canal
      for (const [px, pz, ph] of [
        [-4.8, -1.8, 3.8],
        [5.4, -2.0, 3.4],
      ]) {
        b.box(px, 1.2, pz, 0.34, ph, 0.34, 0x92400e);
        b.box(px, 1.2 + ph, pz, 2.4, 0.45, 0.75, 0x16a34a);
        b.box(px, 1.2 + ph, pz, 0.75, 0.45, 2.4, 0x22c55e);
      }
      for (const mx of [-4.6, -1.4, 2.2, 5.0]) {
        b.box(mx, 0.55, -5.0, 1.8, 1.5, 1.5, 0x166534);
      }
      return true;
    }

    case 'gt8livingstoncanyon': {
      // Deep jade-blue Río Dulce Canyon opening to the Caribbean Bay of Amatique
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0369a1);
      b.box(0, 0.5, 0, 12.8, 0.12, 11.4, 0x06b6d4, { opacity: 0.7 });
      // Sheer 120 m Jungle-Draped Limestone Gorge Walls rising dramatically on both flanks!
      // Left Gorge Cliff
      b.box(-4.6, 0.55, -1.4, 4.2, 6.8, 8.6, 0x78716c);
      b.box(-4.8, 7.35, -1.4, 4.4, 1.6, 8.8, 0x15803d);
      b.box(-4.8, 8.75, -1.4, 3.2, 1.1, 7.2, 0x22c55e);
      b.box(-2.4, 3.8, -1.8, 0.65, 4.2, 6.4, 0x166534); // Hanging jungle vines on sheer wall
      // Right Gorge Cliff tapering toward Livingston waterfront
      b.box(4.8, 0.55, -2.6, 3.8, 6.2, 6.4, 0x78716c);
      b.box(4.9, 6.75, -2.6, 4.0, 1.5, 6.6, 0x15803d);
      b.box(4.9, 8.1, -2.6, 2.8, 0.95, 5.0, 0x22c55e);
      // Vibrant Afro-Caribbean Garífuna Timber Stilt Houses & Docks at the river mouth!
      b.box(3.8, 0.55, 3.2, 4.8, 0.65, 3.6, 0x92400e); // Timber pier deck
      const houses: [number, number, number, number][] = [
        [2.5, 2.4, 1.85, 0xf59e0b], // Bright gold Garífuna clapboard house
        [4.6, 2.2, 1.85, 0xf43f5e], // Coral-red house
        [3.6, 4.1, 1.75, 0x06b6d4], // Caribbean turquoise house
      ];
      for (const [hx, hz, hw, hc] of houses) {
        b.box(hx, 1.2, hz, hw, 1.65, 1.65, hc);
        b.box(hx, 2.85, hz, hw + 0.3, 0.55, 1.95, 0x7c2d12);
        b.box(hx, 1.8, hz + 0.84, 0.45, 0.5, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // Wooden Río Dulce Lancha boat gliding down the emerald canyon center
      b.box(-0.4, 0.6, 1.8, 1.15, 0.42, 2.8, 0xf8fafc);
      b.box(-0.4, 1.02, 1.5, 0.95, 0.7, 1.4, 0x0284c7); // Blue boat canopy
      b.box(-0.4, 0.58, 3.8, 0.7, 0.1, 1.4, 0xe0f2fe, { opacity: 0.85 }); // White wake
      return true;
    }

    // ==========================================
    // 🇵🇦 PANAMA (+8)
    // ==========================================
    case 'pa8portobeloforts': {
      // Sheltered turquoise Caribbean treasure bay of Portobelo
      b.box(0, 0, 3.2, 13.4, 0.5, 5.4, 0x0284c7);
      b.box(0, 0.46, 3.4, 12.6, 0.12, 4.4, 0x38bdf8, { opacity: 0.75 });
      // Lush green Caribbean coastal headland behind the fortress
      b.box(0, 0, -2.4, 13.4, 1.1, 6.6, 0x15803d);
      b.box(0, 1.1, -4.4, 12.8, 2.2, 3.0, 0x166534);
      // Iconic UNESCO Coral-Limestone Sea Rampart of Fort San Jerónimo!
      const coralStone = 0xc8bca8;
      const mossStone = 0x78716c;
      const darkTile = 0x9a3412;
      b.box(0, 0.9, -0.3, 10.6, 2.35, 3.2, coralStone);
      b.box(-3.2, 1.1, 1.32, 2.4, 1.4, 0.16, mossStone); // Salt-weathered coral texture
      b.box(3.0, 1.1, 1.32, 2.2, 1.3, 0.16, mossStone);
      // Crenellated cannon parapet & row of 7 historic Spanish iron cannons!
      for (let i = -3; i <= 3; i++) {
        const cx = i * 1.45;
        b.box(cx, 3.25, 1.05, 0.82, 0.7, 0.55, coralStone);
        if (i < 3) {
          b.box(cx + 0.72, 3.35, 1.35, 0.35, 0.28, 0.95, 0x1f2937); // Iron cannon barrel
          b.box(cx + 0.72, 3.18, 0.95, 0.52, 0.22, 0.45, 0x78350f); // Wooden gun carriage
        }
      }
      // Two Iconic Domed Spanish Colonial Stone Garita Sentry Boxes at the sea corners!
      for (const gx of [-5.1, 5.1]) {
        b.box(gx, 3.25, 1.1, 1.25, 1.9, 1.25, coralStone);
        b.box(gx, 5.15, 1.1, 1.35, 0.55, 1.35, mossStone);
        b.box(gx, 5.7, 1.1, 0.85, 0.55, 0.85, coralStone);
        b.box(gx, 4.1, 1.75, 0.26, 0.6, 0.12, 0x1c1917); // Sentry slit
      }
      // Red-tiled Spanish colonial powder magazine & arched barracks behind the battery
      b.box(0, 3.25, -2.0, 6.2, 2.2, 2.4, 0xe7e5e4);
      b.box(0, 5.45, -2.0, 6.8, 0.75, 2.9, darkTile);
      b.box(0, 6.2, -2.0, 5.6, 0.55, 1.8, darkTile);
      for (const ax of [-2.0, 0, 2.0]) {
        b.box(ax, 3.65, -0.78, 0.85, 1.25, 0.16, 0x451a03);
      }
      // Tropical palms crowning the hillside behind Portobelo
      for (const [px, pz] of [
        [-4.8, -4.4],
        [4.6, -4.4],
        [0.4, -4.8],
      ]) {
        b.box(px, 3.3, pz, 0.32, 2.5, 0.32, 0x78350f);
        b.box(px, 5.7, pz, 2.1, 0.5, 0.75, 0x22c55e);
        b.box(px, 5.7, pz, 0.75, 0.5, 2.1, 0x16a34a);
      }
      return true;
    }

    case 'pa8coibaisland': {
      // Crystal Pacific turquoise marine reserve waters
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0284c7);
      b.box(0, 0.5, 0, 12.8, 0.12, 11.4, 0x22d3ee, { opacity: 0.72 });
      // Vibrant underwater coral reef gardens around Granito de Oro
      const corals: [number, number, number, number][] = [
        [2.6, 2.8, 1.3, 0xf43f5e], // Pink staghorn coral
        [3.9, 1.6, 1.1, 0xf59e0b], // Amber brain coral
        [1.2, 4.1, 1.2, 0xa855f7], // Violet sea fan
        [-3.4, 3.4, 1.3, 0x10b981], // Emerald reef mound
        [4.4, 3.6, 1.0, 0xfb7185],
      ];
      for (const [cx, cz, cw, cc] of corals) {
        b.box(cx, 0.52, cz, cw, 0.42, cw, cc, { emissive: cc, emissiveIntensity: 0.2 });
      }
      // Iconic White-Tip Reef Shark gliding over the bright Pacific coral shallows!
      b.box(2.4, 0.72, 2.6, 0.55, 0.32, 2.4, 0x64748b); // Shark torso
      b.box(2.4, 1.04, 2.5, 0.14, 0.55, 0.55, 0x475569); // Dorsal fin
      b.box(2.4, 1.5, 2.5, 0.14, 0.16, 0.22, 0xf8fafc); // White tip!
      b.box(2.4, 0.78, 2.75, 1.45, 0.12, 0.48, 0x64748b); // Pectoral fins
      b.box(2.4, 0.9, 1.35, 0.14, 0.65, 0.45, 0x475569); // Tail fin
      // Famous Granito de Oro white-sand coral cay & palm crown
      b.box(-2.2, 0.55, 0.2, 4.8, 0.45, 4.2, 0xfef3c7);
      b.box(-2.3, 1.0, -0.1, 3.2, 0.95, 2.8, 0x78716c); // Volcanic rock outcrop
      b.box(-2.3, 1.95, -0.1, 2.8, 1.1, 2.4, 0x16a34a);
      // Leaning coconut palms on Granito de Oro
      b.box(-1.2, 1.0, 1.2, 0.28, 2.8, 0.28, 0x92400e);
      b.box(-0.9, 3.75, 1.4, 2.1, 0.4, 0.7, 0x22c55e);
      b.box(-0.9, 3.75, 1.4, 0.7, 0.4, 2.1, 0x16a34a);
      // Lush emerald old-growth volcanic ridge of main Coiba Island in the background
      b.box(1.4, 0.55, -3.8, 8.8, 1.6, 3.8, 0x166534);
      b.box(1.8, 2.15, -4.1, 6.4, 1.9, 2.8, 0x15803d);
      b.box(2.2, 4.05, -4.3, 3.8, 1.4, 2.0, 0x22c55e);
      return true;
    }

    case 'pa8elvalledeanton': {
      // Flat verdant floor inside the extinct 6 km volcanic caldera
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x15803d);
      b.box(0, 0.7, 1.4, 10.6, 0.3, 7.6, 0x22c55e);
      // Iconic LA INDIA DORMIDA (Sleeping Indian) jagged emerald caldera ridge!
      // Sculpted silhouette from left to right: forehead/hair -> serene face -> chest -> knees -> feet
      const ridge: [number, number, number, number, number, number][] = [
        [-5.0, 0.7, -3.4, 2.8, 3.4, 3.8], // Flowing hair slopes
        [-2.8, 0.7, -3.5, 2.4, 5.2, 3.6], // Head & face profile
        [-0.8, 0.7, -3.5, 2.0, 4.1, 3.4], // Neck dip
        [1.2, 0.7, -3.4, 2.8, 6.2, 3.8], // High chest peak
        [3.4, 0.7, -3.3, 2.2, 4.5, 3.4], // Waist slope
        [5.2, 0.7, -3.2, 2.2, 5.0, 3.2], // Raised knees peak
      ];
      for (const [rx, ry, rz, rw, rh, rd] of ridge) {
        b.box(rx, ry, rz, rw, rh, rd, 0x166534);
        b.box(rx, ry + rh, rz, rw * 0.72, 0.9, rd * 0.72, 0x15803d);
      }
      // Misty cloud-forest ribbons drifting across La India Dormida
      b.box(-2.4, 6.4, -2.9, 3.2, 0.65, 1.4, 0xf8fafc, { opacity: 0.68 });
      b.box(2.0, 7.2, -3.0, 3.6, 0.7, 1.5, 0xf1f5f9, { opacity: 0.65 });
      // Silver Chorro El Macho waterfall cascading down the caldera rim
      b.box(-0.7, 1.0, -1.65, 0.65, 3.6, 0.35, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.3 });
      b.box(-0.7, 0.95, -0.5, 2.0, 0.16, 2.2, 0x38bdf8, { opacity: 0.8 });
      // Charming red-roofed mountain flower cottages & town church on the caldera floor!
      const townHouses: [number, number, number][] = [
        [-3.4, 2.2, 1.5],
        [-1.0, 3.0, 1.7],
        [2.2, 2.0, 1.6],
        [4.0, 3.4, 1.4],
      ];
      for (const [hx, hz, hw] of townHouses) {
        b.box(hx, 1.0, hz, hw, 1.15, 1.35, 0xfef3c7);
        b.box(hx, 2.15, hz, hw + 0.25, 0.55, 1.6, 0xc2410c);
      }
      // White town church belltower & golden frog monument accent
      b.box(0.5, 1.0, 1.2, 1.5, 2.1, 1.8, 0xf8fafc);
      b.box(0.5, 3.1, 1.7, 0.7, 1.3, 0.7, 0xf8fafc);
      b.box(0.5, 4.4, 1.7, 0.85, 0.5, 0.85, 0xb45309);
      // Bright highland orchids / hibiscus garden patches
      for (const [fx, fz, fc] of [
        [-2.2, 4.2, 0xf43f5e],
        [1.4, 4.4, 0xfacc15],
        [3.0, 0.8, 0xec4899],
      ]) {
        b.box(fx, 1.0, fz, 1.1, 0.35, 1.1, fc);
      }
      return true;
    }

    case 'pa8santacatalinasurf': {
      // Deep Pacific Ocean swell base
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0369a1);
      // Dark volcanic Veraguas reef shelf & palm-draped headland on the right
      b.box(4.2, 0.55, -2.4, 4.8, 2.2, 6.8, 0x292524);
      b.box(4.4, 2.75, -2.8, 4.2, 1.1, 5.6, 0x166534);
      // Thatched surf lookout hut & palms on the headland
      b.box(4.2, 3.85, -2.2, 1.8, 1.3, 1.6, 0x92400e);
      b.box(4.2, 5.15, -2.2, 2.3, 0.65, 2.1, 0xd97706);
      b.box(5.4, 3.85, -0.4, 0.28, 2.7, 0.28, 0x78350f);
      b.box(5.4, 6.5, -0.4, 2.0, 0.45, 0.75, 0x22c55e);
      b.box(5.4, 6.5, -0.4, 0.75, 0.45, 2.0, 0x16a34a);
      // Lush green offshore Isla Santa Catalina on rear left
      b.box(-4.2, 0.55, -4.0, 3.8, 1.8, 2.8, 0x15803d);
      b.box(-4.2, 2.35, -4.1, 2.4, 1.2, 1.8, 0x22c55e);
      // ICONIC HOLLOW CURLING LA PUNTA PACIFIC BARREL WAVE!
      const waveCols = 0x0284c7;
      const waveBright = 0x06b6d4;
      const foam = 0xf8fafc;
      for (let i = 0; i < 6; i++) {
        const wx = -4.2 + i * 1.4;
        const wz = 1.6 + i * 0.35;
        const h = 3.2 - i * 0.28;
        b.box(wx, 0.55, wz - 0.5, 1.5, h, 1.4, waveCols); // Steep glassy back wall
        b.box(wx, 0.55 + h * 0.78, wz + 0.35, 1.5, 0.72, 1.2, waveBright); // Pitching lip
        b.box(wx, 0.55 + h * 0.58, wz + 1.05, 1.5, 0.62, 0.65, foam); // Crashing white barrel crest!
        b.box(wx, 0.58, wz + 1.75, 1.5, 0.25, 1.4, foam, { opacity: 0.9 }); // Whitewater apron
      }
      // Bright yellow-and-red surfboard carving cleanly across the glassy barrel face!
      b.box(-0.6, 1.85, 2.35, 0.42, 0.14, 1.45, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      b.box(-0.6, 2.0, 2.35, 0.28, 0.75, 0.28, 0xef4444); // Surfer silhouette
      return true;
    }

    case 'pa8pearlislandscontadora': {
      // Sunlit translucent aquamarine Gulf of Panama lagoon
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x06b6d4);
      b.box(0, 0.5, 0.6, 12.6, 0.12, 10.6, 0x67e8f9, { opacity: 0.75 });
      // Ivory-white Playa Ejecutiva coral sand crescent of Isla Contadora
      b.box(-1.6, 0.55, -2.4, 9.6, 0.55, 5.4, 0xfef9c3);
      b.box(-3.8, 0.55, 0.8, 4.6, 0.5, 3.8, 0xfef3c7);
      // Tropical green island promontory & sun-warmed coral boulders
      b.box(-2.8, 1.1, -3.6, 7.6, 1.6, 3.4, 0x16a34a);
      b.box(-3.4, 2.7, -3.8, 5.0, 1.15, 2.4, 0x22c55e);
      b.box(3.4, 0.55, -3.4, 2.6, 1.35, 2.4, 0xd6d3d1); // Coral headland boulders
      // Leaning coconut palms framing the white-sand cove
      for (const [px, pz, ph] of [
        [-4.8, 0.6, 3.4],
        [-2.2, -1.2, 3.9],
        [1.2, -1.6, 3.6],
      ]) {
        b.box(px, 1.1, pz, 0.3, ph, 0.3, 0x92400e);
        b.box(px + 0.35, 1.1 + ph, pz + 0.35, 2.3, 0.42, 0.7, 0x22c55e);
        b.box(px + 0.35, 1.1 + ph, pz + 0.35, 0.7, 0.42, 2.3, 0x16a34a);
      }
      // Crisp white catamaran sailboat anchored in the turquoise bay
      b.box(2.6, 0.6, 1.8, 1.4, 0.38, 2.4, 0xf8fafc);
      b.box(2.6, 0.98, 1.8, 0.14, 3.2, 0.14, 0x94a3b8);
      b.box(2.6, 2.2, 2.25, 0.12, 2.2, 1.35, 0xffffff);
      // Seasonal breaching Humpback Whale fluke & white splash in the foreground!
      b.box(-1.6, 0.58, 3.8, 1.9, 0.22, 1.5, 0xf8fafc, { opacity: 0.88 });
      b.box(-1.6, 0.75, 3.8, 0.45, 1.35, 0.42, 0x1e293b);
      b.box(-2.15, 1.85, 3.8, 1.05, 0.48, 0.25, 0x334155);
      b.box(-1.05, 1.85, 3.8, 1.05, 0.48, 0.25, 0x334155);
      return true;
    }

    case 'pa8gatunlakeislands': {
      // Mirror-calm emerald-blue Gatun Lake (Panama Canal reservoir)
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0f766e);
      b.box(0, 0.5, 0, 12.8, 0.12, 11.4, 0x14b8a6, { opacity: 0.65 });
      // Two verdant flooded-hilltop Monkey Islands draped in lush tropical canopy!
      // Main Monkey Island (left-rear)
      b.box(-3.2, 0.55, -2.0, 5.4, 1.25, 5.2, 0x166534);
      b.box(-3.3, 1.8, -2.1, 4.0, 1.45, 3.8, 0x15803d);
      b.box(-3.4, 3.25, -2.2, 2.6, 1.15, 2.4, 0x22c55e);
      // Overhanging rainforest tree & playful capuchin monkey silhouettes!
      b.box(-1.2, 1.8, 0.1, 0.35, 2.8, 0.35, 0x78350f);
      b.box(-0.9, 4.4, 0.2, 2.4, 1.2, 2.2, 0x16a34a);
      b.box(-0.6, 3.85, 1.0, 0.38, 0.55, 0.38, 0x92400e); // Capuchin monkey body
      b.box(-0.6, 4.35, 1.05, 0.3, 0.28, 0.3, 0xfef3c7); // White-faced capuchin face!
      // Secondary Monkey Islet (right-rear)
      b.box(4.2, 0.55, -3.4, 3.4, 1.1, 3.0, 0x166534);
      b.box(4.2, 1.65, -3.4, 2.4, 1.4, 2.2, 0x15803d);
      // Iconic Ocean-Going Panama Canal Container Freighter gliding across Gatun Lake!
      b.box(1.4, 0.58, 2.8, 7.6, 0.95, 2.2, 0x1e293b); // Dark steel hull
      b.box(1.4, 0.58, 2.8, 7.8, 0.35, 2.25, 0x991b1b); // Red waterline hull stripe
      // White bridge superstructure at stern
      b.box(4.2, 1.53, 2.8, 1.35, 2.1, 1.9, 0xf8fafc);
      b.box(4.2, 3.25, 2.8, 1.55, 0.35, 2.1, 0x0ea5e9); // Bridge windows
      // Colorful stacked shipping containers
      const cColors = [0xef4444, 0x3b82f6, 0xf59e0b, 0x10b981, 0xea580c];
      for (let i = 0; i < 4; i++) {
        b.box(-1.6 + i * 1.3, 1.53, 2.8, 1.15, 0.65, 1.75, cColors[i % cColors.length]);
        b.box(-1.6 + i * 1.3, 2.18, 2.8, 1.15, 0.62, 1.55, cColors[(i + 2) % cColors.length]);
      }
      return true;
    }

    case 'pa8dariencanopy': {
      // Roadless Darién rainforest floor & winding jungle stream
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x14532d);
      b.box(2.4, 0.65, 2.2, 4.4, 0.16, 6.2, 0x0d9488, { opacity: 0.8 });
      // Surrounding dense Neotropical mid-canopy layer
      for (const [cx, cz, ch] of [
        [-4.2, 2.6, 3.6],
        [4.4, 2.4, 3.4],
        [-4.4, -3.2, 4.2],
        [4.2, -3.0, 4.0],
        [-1.8, -3.8, 3.8],
      ]) {
        b.box(cx, 0.7, cz, 0.65, ch, 0.65, 0x78350f);
        b.box(cx, 0.7 + ch, cz, 3.2, 1.7, 3.2, 0x166534);
        b.box(cx, 2.1 + ch, cz, 2.2, 0.9, 2.2, 0x15803d);
      }
      // MONUMENTAL 50 m EMERGENT CEIBA / CUIPO RAINFOREST GIANT!
      const trunk = 0x78350f;
      const buttress = 0x92400e;
      // Dramatic flared buttress roots gripping the Darién floor
      b.box(0, 0.7, -0.4, 4.2, 1.8, 1.0, buttress);
      b.box(0, 0.7, -0.4, 1.0, 1.8, 4.2, buttress);
      b.box(0, 0.7, -0.4, 1.9, 7.6, 1.9, trunk); // Towering columnar emergent trunk
      // Broad umbrella-shaped emergent canopy crown soaring above the mist
      b.box(0, 7.8, -0.4, 7.6, 1.4, 6.8, 0x15803d);
      b.box(0, 9.0, -0.4, 6.0, 1.15, 5.4, 0x22c55e);
      b.box(-2.4, 8.6, 1.2, 2.6, 1.0, 2.4, 0x16a34a);
      b.box(2.5, 8.6, -1.6, 2.6, 1.0, 2.4, 0x16a34a);
      // Massive stick nest & iconic CRESTED HARPY EAGLE perched atop the emergent crown!
      b.box(0.2, 10.15, -0.2, 2.2, 0.75, 2.0, 0xa16207); // Huge woven stick nest
      b.box(0.2, 10.9, -0.2, 0.95, 1.35, 0.85, 0x334155); // Slate-black harpy wings & back
      b.box(0.2, 11.1, 0.22, 0.75, 0.95, 0.25, 0xf8fafc); // Pure white chest
      b.box(0.2, 12.25, -0.1, 0.65, 0.65, 0.65, 0xe2e8f0); // Pale grey head
      b.box(-0.12, 12.85, -0.25, 0.22, 0.45, 0.22, 0x1e293b); // Double-feathered crown crest!
      b.box(0.52, 12.85, -0.25, 0.22, 0.45, 0.22, 0x1e293b);
      b.box(0.2, 12.45, 0.28, 0.22, 0.22, 0.35, 0xf59e0b); // Hooked beak
      return true;
    }

    case 'pa8chagresemberavillage': {
      // Crystal emerald-blue Upper Chagres River & lush jungle riverbank
      b.box(0, 0, 3.2, 13.4, 0.5, 5.4, 0x0d9488);
      b.box(0, 0.46, 3.4, 12.8, 0.12, 4.4, 0x2dd4bf, { opacity: 0.72 });
      b.box(0, 0, -2.4, 13.4, 1.1, 6.4, 0x15803d);
      b.box(0, 1.1, -3.2, 12.6, 0.5, 4.6, 0x22c55e);
      // Two Iconic Emberá Elevated Timber Stilt Tambo Pavilions with Conical Palm-Thatch Roofs!
      const tambos: [number, number, number, number][] = [
        [-1.8, -1.8, 3.6, 3.2], // Grand communal meeting tambo
        [3.4, -2.4, 2.7, 2.6], // Family riverside tambo
      ];
      for (const [tx, tz, tw, th] of tambos) {
        // Tall hardwood river-flood stilts
        const dx = tw * 0.4;
        b.box(tx - dx, 1.1, tz - dx, 0.26, 2.1, 0.26, 0x78350f);
        b.box(tx + dx, 1.1, tz - dx, 0.26, 2.1, 0.26, 0x78350f);
        b.box(tx - dx, 1.1, tz + dx, 0.26, 2.1, 0.26, 0x78350f);
        b.box(tx + dx, 1.1, tz + dx, 0.26, 2.1, 0.26, 0x78350f);
        // Elevated open-air bamboo & timber deck floor
        b.box(tx, 3.15, tz, tw, 0.32, tw, 0xb45309);
        // Open-air roof support posts & warm woven-basket display glow
        b.box(tx - dx, 3.47, tz - dx, 0.2, 1.85, 0.2, 0x92400e);
        b.box(tx + dx, 3.47, tz - dx, 0.2, 1.85, 0.2, 0x92400e);
        b.box(tx - dx, 3.47, tz + dx, 0.2, 1.85, 0.2, 0x92400e);
        b.box(tx + dx, 3.47, tz + dx, 0.2, 1.85, 0.2, 0x92400e);
        b.box(tx, 3.5, tz, 0.75, 0.55, 0.75, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.45 });
        // Steep layered conical palm-frond thatch roof!
        b.box(tx, 5.2, tz, tw + 1.0, 0.75, tw + 1.0, 0xd97706);
        b.box(tx, 5.95, tz, tw * 0.85, 0.85, tw * 0.85, 0xb45309);
        b.box(tx, 6.8, tz, tw * 0.55, 0.85, tw * 0.55, 0x92400e);
        b.box(tx, 7.65, tz, 0.65, 0.75, 0.65, 0x78350f);
        // Traditional notched-log staircase descending from deck
        b.box(tx, 2.15, tz + tw * 0.58, 0.55, 2.0, 0.32, 0xa16207);
      }
      // Hand-carved wooden Piragua dugout canoes moored in the clear Chagres River!
      for (const [cx, cz] of [
        [-2.8, 2.6],
        [1.4, 3.4],
      ]) {
        b.box(cx, 0.55, cz, 3.6, 0.36, 0.72, 0x78350f);
        b.box(cx, 0.72, cz, 2.8, 0.22, 0.48, 0xb45309);
      }
      // Rainforest trees framing the Chagres village
      for (const [px, pz] of [
        [-5.2, -3.6],
        [5.5, -3.4],
        [0.8, -4.4],
      ]) {
        b.box(px, 1.4, pz, 0.45, 3.6, 0.45, 0x78350f);
        b.box(px, 4.8, pz, 2.4, 1.4, 2.4, 0x166534);
      }
      return true;
    }

    // ==========================================
    // 🇩🇴 DOMINICAN REPUBLIC (+8)
    // ==========================================
    case 'do8bahiadelasaguilas': {
      // Crystalline electric-turquoise Caribbean bay of Jaragua National Park
      b.box(0, 0, 2.6, 13.4, 0.55, 6.8, 0x06b6d4);
      b.box(0, 0.5, 2.8, 12.8, 0.12, 5.8, 0x67e8f9, { opacity: 0.78 });
      // Subtle foaming tide line
      b.box(0, 0.58, -0.5, 13.0, 0.14, 0.55, 0xffffff, { opacity: 0.9 });
      // Blindingly pure 8 km Diamond-White Limestone Sand Crescent (zero hotels!)
      b.box(0, 0, -2.0, 13.4, 0.8, 4.2, 0xffffff);
      b.box(0, 0.8, -2.6, 13.2, 0.3, 2.8, 0xf8fafc);
      // Sun-bleached pale arid Jaragua limestone karst cliffs on the headland
      b.box(-4.2, 0.8, -3.8, 4.8, 2.8, 3.6, 0xe7e5e4);
      b.box(-4.6, 3.6, -4.1, 3.6, 1.8, 2.8, 0xd6d3d1);
      b.box(4.6, 0.8, -4.2, 3.8, 2.2, 3.0, 0xe7e5e4);
      // Dry coastal scrub & iconic tall green Organ-Pipe Cacti crowning the karst headland!
      for (const [cx, cy, cz, ch] of [
        [-4.8, 5.4, -3.8, 2.2],
        [-3.4, 5.4, -4.2, 1.8],
        [-2.4, 3.6, -3.4, 1.7],
        [4.8, 3.0, -4.0, 2.0],
        [3.6, 3.0, -4.4, 1.6],
      ]) {
        b.box(cx, cy, cz, 0.32, ch, 0.32, 0x15803d);
        b.box(cx + 0.35, cy + ch * 0.45, cz, 0.35, 0.25, 0.25, 0x16a34a);
        b.box(cx + 0.48, cy + ch * 0.45, cz, 0.24, ch * 0.45, 0.24, 0x16a34a);
      }
      // Small wooden Pedernales fisherman's boat resting offshore in crystal water
      b.box(1.6, 0.6, 2.4, 2.2, 0.42, 0.9, 0xf8fafc);
      b.box(1.6, 0.8, 2.4, 2.25, 0.18, 0.95, 0x0284c7);
      // Starfish & sea turtle gliding in the transparent shallows
      b.box(-1.8, 0.55, 1.8, 0.55, 0.14, 0.55, 0xf97316);
      b.box(-0.2, 0.58, 3.6, 0.65, 0.22, 0.85, 0x15803d);
      return true;
    }

    case 'do8damajaguawaterfalls': {
      // Sculpted pale cream karst limestone canyon floor & towering gorge cliffs
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0xd6d3d1);
      // Flanking vertical karst rock walls draped with lush tropical rainforest
      b.box(-4.6, 0.7, -0.6, 4.2, 6.8, 10.6, 0xa8a29e);
      b.box(4.6, 0.7, -0.6, 4.2, 6.8, 10.6, 0xa8a29e);
      b.box(-4.8, 7.5, -0.6, 4.4, 1.6, 10.8, 0x15803d);
      b.box(4.8, 7.5, -0.6, 4.4, 1.6, 10.8, 0x15803d);
      b.box(-4.8, 9.0, -0.8, 3.0, 1.0, 8.6, 0x22c55e);
      b.box(4.8, 9.0, -0.8, 3.0, 1.0, 8.6, 0x22c55e);
      // Stepped staircase of sculpted limestone pools & natural slides down the gorge center!
      // Tier 3 (High Upper Cascade & Pool)
      b.box(0, 0.7, -3.8, 5.2, 5.2, 3.4, 0xd6d3d1);
      b.box(0, 5.8, -3.8, 4.4, 0.3, 2.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      b.box(0, 3.55, -2.0, 2.2, 2.5, 0.55, 0xf8fafc, { opacity: 0.92 }); // Upper white waterfall curtain
      // Tier 2 (Middle Natural Rock Waterslide & Turquoise Charco)
      b.box(0, 0.7, -0.4, 5.2, 2.85, 3.4, 0xe7e5e4);
      b.box(0, 3.45, -0.4, 4.4, 0.3, 2.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.45 });
      // Smooth curved water-polished rock slide chute
      b.box(-0.7, 2.1, 1.5, 1.4, 1.55, 0.9, 0xbae6fd, { opacity: 0.92 });
      b.box(0.8, 1.25, 1.45, 1.4, 2.35, 0.5, 0xffffff, { opacity: 0.92 });
      // Tier 1 (Deep Glowing Foreground Plunge Pool)
      b.box(0, 0.7, 3.4, 5.6, 0.65, 4.4, 0x0891b2);
      b.box(0, 1.25, 3.4, 5.2, 0.2, 4.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.5, opacity: 0.85 });
      b.box(0.4, 1.45, 2.0, 2.4, 0.25, 1.0, 0xf8fafc, { opacity: 0.85 }); // Plunge foam
      // Wooden jungle canyon ladder & vibrant canyon ferns
      b.box(-2.4, 1.4, 1.6, 0.45, 2.4, 0.22, 0x92400e);
      b.box(-2.4, 3.8, -1.8, 0.45, 2.4, 0.22, 0x92400e);
      return true;
    }

    case 'do8picoduarte': {
      // Cordillera Central highland base & swirling sea of mountain clouds
      b.box(0, 0, 0, 13.4, 0.75, 12.2, 0x166534);
      // Stepped granite-and-pine massif soaring to 3,098 m (Highest Peak in the Caribbean!)
      const peakLayers: [number, number, number, number, number, number, number][] = [
        [0, 0.75, -0.2, 11.4, 1.4, 10.2, 0x15803d],
        [0, 2.15, -0.3, 9.6, 1.55, 8.6, 0x3f6212],
        [0, 3.7, -0.4, 7.6, 1.65, 6.8, 0x57534e],
        [0, 5.35, -0.5, 5.8, 1.6, 5.2, 0x78716c],
        [0, 6.95, -0.55, 4.2, 1.45, 3.8, 0xa8a29e],
        [0, 8.4, -0.6, 2.7, 1.15, 2.5, 0xd6d3d1],
      ];
      for (const [x, y, z, sx, sy, sz, c] of peakLayers) {
        b.box(x, y, z, sx, sy, sz, c);
      }
      // Sea of white Cordillera Central clouds wrapping the mid-mountain flanks
      for (const [cx, cy, cz, cw] of [
        [-4.4, 2.8, 2.6, 3.4],
        [4.2, 3.1, 2.4, 3.6],
        [-3.8, 3.4, -3.4, 3.2],
        [4.0, 2.9, -3.2, 3.4],
      ]) {
        b.box(cx, cy, cz, cw, 0.75, 2.2, 0xf8fafc, { opacity: 0.75 });
      }
      // Endemic Hispaniolan Pine Trees climbing up the misty alpine ridges
      for (const [px, py, pz] of [
        [-4.2, 2.15, 1.2],
        [4.0, 2.15, 1.4],
        [-2.8, 3.7, 2.0],
        [2.9, 3.7, -1.8],
        [-2.4, 5.35, -1.2],
        [2.2, 5.35, 1.2],
      ]) {
        b.box(px, py, pz, 0.25, 0.9, 0.25, 0x78350f);
        b.box(px, py + 0.8, pz, 1.1, 1.25, 1.1, 0x14532d);
        b.box(px, py + 1.85, pz, 0.65, 0.85, 0.65, 0x166534);
      }
      // Iconic 3,098 m Summit Stone Cairn, Bronze Bust of Juan Pablo Duarte, Cross & Dominican Flag!
      b.box(0, 9.55, -0.6, 1.35, 0.85, 1.25, 0x78716c); // Stone monument pedestal
      b.box(-0.35, 10.4, -0.6, 0.42, 0.62, 0.42, 0xb45309); // Bronze Duarte bust
      // White Summit Cross
      b.box(0.45, 10.4, -0.6, 0.2, 1.75, 0.2, 0xf8fafc);
      b.box(0.45, 11.45, -0.6, 0.95, 0.2, 0.2, 0xf8fafc);
      // Flagpole with Dominican tricolor flag fluttering on the roof of the Caribbean
      b.box(-0.95, 9.55, -0.35, 0.14, 2.75, 0.14, 0xe2e8f0);
      b.box(-0.45, 11.8, -0.35, 0.95, 0.34, 0.1, 0x1d4ed8); // Blue top
      b.box(-0.45, 11.46, -0.35, 0.95, 0.34, 0.1, 0xdc2626); // Red bottom
      b.box(-0.45, 11.63, -0.35, 0.95, 0.12, 0.12, 0xffffff); // White cross
      return true;
    }

    case 'do8saltojimenoabridge': {
      // Swirling emerald Jimenoa mountain river gorge & boulders
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0f766e);
      b.box(0, 0.5, 0.6, 12.6, 0.12, 10.6, 0x2dd4bf, { opacity: 0.72 });
      // Steep dark fern-draped Jarabacoa cliff wall in back
      b.box(0, 0.55, -4.0, 12.6, 7.8, 3.4, 0x44403c);
      b.box(0, 8.35, -4.0, 12.8, 1.4, 3.6, 0x15803d);
      // Flanking rocky canyon embankments for the suspension bridge anchors
      b.box(-5.2, 0.55, 1.4, 3.0, 3.4, 6.2, 0x57534e);
      b.box(-5.2, 3.95, 1.4, 3.2, 0.9, 6.4, 0x166534);
      b.box(5.2, 0.55, 1.4, 3.0, 3.4, 6.2, 0x57534e);
      b.box(5.2, 3.95, 1.4, 3.2, 0.9, 6.4, 0x166534);
      // Thundering 40 m SALTO DE JIMENOA Waterfall plunging into silver spray!
      b.box(-0.8, 0.6, -2.25, 2.4, 7.8, 0.55, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.3, opacity: 0.92 });
      b.box(-0.8, 0.65, -1.65, 3.6, 0.75, 1.8, 0xf8fafc, { opacity: 0.78 }); // Roaring mist cloud
      // ICONIC SWAYING WOODEN-PLANK & CABLE HANGING FOOTBRIDGE spanning the canyon!
      // Timber suspension portal towers on both rocky banks
      for (const tx of [-3.9, 3.9]) {
        b.box(tx, 4.4, 0.9, 0.34, 2.7, 0.34, 0x78350f);
        b.box(tx, 4.4, 2.3, 0.34, 2.7, 0.34, 0x78350f);
        b.box(tx, 6.9, 1.6, 0.36, 0.32, 1.85, 0x78350f);
      }
      // Curved catenary wooden deck planks + steel suspension handrails & vertical cables
      for (let i = -5; i <= 5; i++) {
        const bx = i * 0.72;
        const sag = (1 - (i * i) / 25) * 0.75;
        const by = 4.45 - sag;
        b.box(bx, by, 1.6, 0.56, 0.2, 1.45, 0xb45309); // Individual timber plank
        // Steel suspension cable lines on front & back of bridge
        const cableY = 6.75 - sag * 1.65;
        b.box(bx, cableY, 0.92, 0.76, 0.1, 0.1, 0x334155);
        b.box(bx, cableY, 2.28, 0.76, 0.1, 0.1, 0x334155);
        // Vertical suspender wires
        const wireH = Math.max(0.25, cableY - by);
        b.box(bx, by + 0.18, 0.92, 0.08, wireH, 0.08, 0x64748b);
        b.box(bx, by + 0.18, 2.28, 0.08, wireH, 0.08, 0x64748b);
      }
      // River boulders below bridge
      b.box(-1.2, 0.55, 2.8, 1.4, 0.85, 1.2, 0x57534e);
      b.box(1.8, 0.55, 0.4, 1.2, 0.75, 1.1, 0x78716c);
      return true;
    }

    case 'do8lagoenriquillo': {
      // Shimmering hypersaline rift-valley lake (-46 m below sea level!)
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0e7490);
      b.box(0, 0.5, 0, 12.8, 0.12, 11.4, 0x22d3ee, { opacity: 0.68 });
      // Bright white salt-crusted desert shoreline & bleached drowned driftwood trees
      b.box(0, 0.55, 4.4, 13.0, 0.45, 2.8, 0xf8fafc); // Pure salt-crust shore
      b.box(0, 1.0, 5.1, 12.8, 0.35, 1.4, 0xd6d3d1);
      for (const dx of [-4.6, 4.4]) {
        b.box(dx, 0.85, 3.4, 0.24, 1.9, 0.24, 0xe7e5e4); // Bleached salt-encrusted deadwood trunk
        b.box(dx + 0.4, 2.0, 3.4, 0.9, 0.18, 0.2, 0xe7e5e4);
      }
      // Central arid ISLA CABRITOS sanctuary rising from the hypersaline waters
      b.box(-0.6, 0.55, -1.2, 8.2, 0.95, 5.8, 0xd4a373);
      b.box(-0.8, 1.5, -1.5, 6.2, 0.85, 4.2, 0xc2956e);
      b.box(-0.6, 0.6, -1.2, 8.6, 0.22, 6.2, 0xf1f5f9); // White salt rim around Isla Cabritos
      // Tall green desert Cacti & arid scrub across Isla Cabritos
      for (const [cx, cz, ch] of [
        [-2.8, -2.2, 2.6],
        [-1.0, -2.6, 3.1],
        [1.4, -1.8, 2.4],
        [2.6, -0.4, 2.0],
      ]) {
        b.box(cx, 2.2, cz, 0.36, ch, 0.36, 0x15803d);
        b.box(cx + 0.42, 2.2 + ch * 0.45, cz, 0.45, 0.26, 0.26, 0x16a34a);
        b.box(cx + 0.55, 2.2 + ch * 0.45, cz, 0.26, ch * 0.45, 0.26, 0x16a34a);
      }
      // Iconic Endemic RHINOCEROS IGUANA basking on Isla Cabritos rocks!
      b.box(-0.8, 2.35, -0.1, 1.85, 0.55, 0.65, 0x57534e); // Armored iguana body
      b.box(-2.1, 2.4, -0.1, 1.2, 0.28, 0.28, 0x44403c); // Long ridged tail
      b.box(0.35, 2.55, -0.1, 0.65, 0.48, 0.52, 0x78716c); // Head with tiny snout horns!
      b.box(0.65, 2.95, -0.1, 0.16, 0.25, 0.16, 0xd6d3d1); // Rhinoceros horn
      // American Crocodile gliding silently through the turquoise salt water!
      b.box(2.6, 0.58, 2.0, 3.1, 0.32, 0.68, 0x365314);
      b.box(1.1, 0.65, 2.0, 0.8, 0.24, 0.48, 0x4d7c0f); // Snout
      return true;
    }

    case 'do8cayoarenasandbar': {
      // Deep cobalt Atlantic outer waters
      b.box(0, 0, 0, 13.4, 0.5, 12.2, 0x1d4ed8);
      // Luminous circular electric-turquoise shallow reef shelf
      b.box(0, 0.46, 0, 10.6, 0.16, 9.4, 0x06b6d4);
      b.box(0, 0.56, 0, 8.6, 0.14, 7.6, 0x67e8f9, { opacity: 0.85 });
      // Kaleidoscopic shallow living coral heads ringing the sandbar
      for (const [rx, rz, rc] of [
        [-4.2, 2.8, 0xf43f5e],
        [4.4, 2.2, 0xf59e0b],
        [-3.8, -3.2, 0xa855f7],
        [3.6, -3.0, 0x10b981],
        [0.4, 4.0, 0xfb7185],
        [-1.6, -4.0, 0xeab308],
      ]) {
        b.box(rx, 0.56, rz, 1.15, 0.35, 1.15, rc, { emissive: rc, emissiveIntensity: 0.22 });
      }
      // TINY GLEAMING IVORY CORAL SANDBAR ("Paradise Island") right in the center!
      b.box(0, 0.62, -0.2, 5.6, 0.42, 4.2, 0xffffff);
      b.box(0, 1.04, -0.2, 4.4, 0.22, 3.2, 0xfef9c3);
      // Iconic Rustic Palm-Thatched Palapa Huts on Cayo Arena!
      for (const [px, pz, pw] of [
        [-0.8, -0.4, 2.1],
        [1.4, 0.2, 1.6],
      ]) {
        const d = pw * 0.38;
        b.box(px - d, 1.24, pz - d, 0.2, 1.85, 0.2, 0x78350f);
        b.box(px + d, 1.24, pz - d, 0.2, 1.85, 0.2, 0x78350f);
        b.box(px - d, 1.24, pz + d, 0.2, 1.85, 0.2, 0x78350f);
        b.box(px + d, 1.24, pz + d, 0.2, 1.85, 0.2, 0x78350f);
        b.box(px, 3.05, pz, pw + 0.65, 0.55, pw + 0.65, 0xd97706);
        b.box(px, 3.6, pz, pw * 0.78, 0.55, pw * 0.78, 0xb45309);
        b.box(px, 4.15, pz, pw * 0.4, 0.45, pw * 0.4, 0x92400e);
      }
      // Speedboat moored just off the white sandbar & snorkelers' yellow-striped tropical fish
      b.box(3.8, 0.65, 3.2, 2.2, 0.42, 0.95, 0xf8fafc);
      b.box(3.8, 1.07, 3.2, 0.85, 0.4, 0.8, 0xef4444);
      for (const [fx, fz] of [
        [-2.2, 2.4],
        [-1.6, 2.9],
        [-2.7, 2.0],
      ]) {
        b.box(fx, 0.68, fz, 0.26, 0.16, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.4 });
      }
      return true;
    }

    case 'do8loshaitiseskarst': {
      // Mirror-calm emerald Samaná Bay waters
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0f766e);
      b.box(0, 0.5, 0, 12.8, 0.12, 11.4, 0x14b8a6, { opacity: 0.65 });
      // Three Iconic Steep Dome-Shaped Jungle Karst Mogote Islets!
      // Tallest Central-Left Mogote Dome with Vaulted Taíno Sea Cave Opening!
      b.box(-2.4, 0.55, -1.8, 5.2, 3.6, 4.6, 0xa8a29e); // Undercut limestone karst base
      b.box(-2.4, 0.55, 0.55, 2.2, 2.2, 0.55, 0x1c1917); // Dark vaulted Taíno sea cave mouth!
      b.box(-2.4, 1.4, 0.35, 1.1, 0.6, 0.2, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.55 }); // Subtle warm Taíno pictograph glow inside cave
      b.box(-2.4, 4.15, -1.8, 5.6, 2.2, 5.0, 0x15803d); // Overhanging emerald rainforest cap
      b.box(-2.4, 6.35, -1.8, 4.2, 1.6, 3.8, 0x16a34a);
      b.box(-2.4, 7.95, -1.8, 2.6, 1.1, 2.4, 0x22c55e);
      // Second Mogote Islet (Right-Rear)
      b.box(3.8, 0.55, -2.6, 3.8, 2.8, 3.4, 0xa8a29e);
      b.box(3.8, 3.35, -2.6, 4.2, 2.0, 3.8, 0x166534);
      b.box(3.8, 5.35, -2.6, 2.8, 1.35, 2.6, 0x22c55e);
      // Third Small Mogote Arch Islet (Foreground Left)
      b.box(-4.4, 0.55, 3.2, 2.8, 1.8, 2.4, 0xd6d3d1);
      b.box(-4.4, 2.35, 3.2, 3.2, 1.5, 2.8, 0x15803d);
      // Labyrinthine Red Mangrove Arching Roots & Canopy on Right Foreground
      for (const [mx, mz] of [
        [3.6, 2.4],
        [4.8, 3.4],
        [2.4, 3.8],
      ]) {
        b.box(mx - 0.35, 0.55, mz, 0.18, 1.2, 0.18, 0x78350f);
        b.box(mx + 0.35, 0.55, mz, 0.18, 1.2, 0.18, 0x78350f);
        b.box(mx, 0.55, mz + 0.35, 0.18, 1.2, 0.18, 0x78350f);
        b.box(mx, 1.65, mz, 1.75, 1.3, 1.75, 0x15803d);
      }
      // Soaring Caribbean Frigatebirds wheeling high above the mogotes
      for (const [bx, by, bz] of [
        [0.8, 8.6, -1.0],
        [2.6, 7.6, 0.4],
      ]) {
        b.box(bx, by, bz, 1.3, 0.12, 0.25, 0x1e293b);
        b.box(bx, by - 0.08, bz, 0.28, 0.2, 0.55, 0x0f172a);
      }
      return true;
    }

    case 'do8cabaretesurfbay': {
      // Deep turquoise trade-wind Atlantic bay with white-capped surf swells
      b.box(0, 0, 1.8, 13.4, 0.55, 8.4, 0x0284c7);
      b.box(0, 0.5, 2.0, 12.8, 0.12, 7.2, 0x38bdf8, { opacity: 0.78 });
      // White wind-whipped surf crests rolling across the bay
      b.box(-2.4, 0.6, 2.6, 4.6, 0.22, 0.6, 0xf8fafc);
      b.box(2.8, 0.6, 4.2, 4.2, 0.22, 0.55, 0xf8fafc);
      // Golden Amber Coast crescent sand beach
      b.box(0, 0, -3.6, 13.4, 0.85, 4.6, 0xfde68a);
      b.box(0, 0.85, -4.4, 13.2, 0.3, 2.8, 0xfcd34d);
      // Colorful Cabarete surf-town beach bars & leaning palms
      for (const [sx, sc] of [
        [-4.2, 0xf97316],
        [-1.6, 0x06b6d4],
        [2.8, 0xf43f5e],
      ]) {
        b.box(sx, 1.15, -4.6, 1.8, 1.35, 1.5, sc);
        b.box(sx, 2.5, -4.6, 2.1, 0.45, 1.8, 0xd97706);
      }
      for (const px of [-5.4, 0.4, 5.0]) {
        b.box(px, 1.15, -3.6, 0.28, 3.2, 0.28, 0x92400e);
        b.box(px, 4.3, -3.6, 2.0, 0.4, 0.7, 0x22c55e);
        b.box(px, 4.3, -3.6, 0.7, 0.4, 2.0, 0x16a34a);
      }
      // THREE VIVID RAINBOW KITEBOARDING CANOPIES soaring high above Cabarete Bay!
      const kites: [number, number, number, number, number, number][] = [
        [-3.0, 7.6, 1.4, -2.0, 2.4, 0xf43f5e], // Crimson kite
        [0.6, 8.8, 0.6, 0.4, 2.8, 0xfacc15], // Bright yellow kite
        [3.8, 7.2, 2.2, 2.6, 3.8, 0x22c55e], // Lime-green kite
      ];
      for (const [kx, ky, kz, rx, rz, kc] of kites) {
        // Curved aerodynamic inflatable C-kite arc
        b.box(kx, ky, kz, 2.2, 0.35, 0.95, kc, { emissive: kc, emissiveIntensity: 0.35 });
        b.box(kx - 1.15, ky - 0.35, kz, 0.45, 0.65, 0.85, kc);
        b.box(kx + 1.15, ky - 0.35, kz, 0.45, 0.65, 0.85, kc);
        // Rider & twin-tip kiteboard carving spray below
        b.box(rx, 0.65, rz, 0.95, 0.14, 0.38, 0xf8fafc);
        b.box(rx, 0.8, rz, 0.32, 0.72, 0.32, 0x1e293b);
        // Stepped taut kite line connecting rider to soaring canopy
        for (let s = 1; s <= 4; s++) {
          const t = s / 5;
          b.box(rx + (kx - rx) * t, 1.3 + (ky - 1.3) * t, rz + (kz - rz) * t, 0.08, 0.65, 0.08, 0xe2e8f0, {
            opacity: 0.7,
          });
        }
      }
      return true;
    }

    // ==========================================
    // 🇯🇲 JAMAICA (+8)
    // ==========================================
    case 'jm8ysfalls': {
      // Lush Saint Elizabeth rainforest river valley
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x15803d);
      // Flanking mahogany-and-guango jungle slopes
      b.box(-5.0, 0.7, -1.6, 3.4, 6.2, 8.6, 0x166534);
      b.box(5.0, 0.7, -1.6, 3.4, 6.2, 8.6, 0x166534);
      b.box(-5.0, 6.9, -1.6, 3.6, 1.5, 8.6, 0x22c55e);
      b.box(5.0, 6.9, -1.6, 3.6, 1.5, 8.6, 0x22c55e);
      // SEVEN-TIER TRAVERTINE CASCADES OF YS FALLS!
      for (let tier = 0; tier < 7; tier++) {
        const y = 0.7 + (6 - tier) * 1.02;
        const z = -4.2 + tier * 1.05;
        const w = 5.4 + tier * 0.28;
        // Mossy travertine stone ledge
        b.box(0, 0.7, z, w, y - 0.55, 1.15, tier % 2 === 0 ? 0xa8a29e : 0xc8bca8);
        // Emerald plunge shelf on each tier
        b.box(0, y + 0.08, z + 0.08, w - 0.5, 0.16, 0.85, 0x2dd4bf, {
          emissive: 0x0d9488,
          emissiveIntensity: 0.35,
          opacity: 0.88,
        });
        // Foaming white waterfall curtain spilling to next tier!
        b.box(-0.7, y - 0.92, z + 0.58, w * 0.42, 1.08, 0.28, 0xf8fafc, { opacity: 0.92 });
        b.box(1.1, y - 0.92, z + 0.58, w * 0.32, 1.08, 0.28, 0xe0f2fe, { opacity: 0.9 });
      }
      // Broad spring-fed emerald swimming pool at base of YS Falls
      b.box(0, 0.55, 4.2, 9.2, 0.35, 3.4, 0x0d9488);
      b.box(0, 0.85, 4.2, 8.6, 0.14, 2.8, 0x5eead4, { emissive: 0x14b8a6, emissiveIntensity: 0.4, opacity: 0.82 });
      // Mahogany timber viewing walkways & stairs hugging the right flank
      for (let s = 0; s < 5; s++) {
        b.box(3.6, 1.2 + s * 1.05, 2.2 - s * 1.1, 1.1, 0.22, 1.3, 0x92400e);
      }
      // Iconic jungle canopy rope swing hanging over the lower emerald pool!
      b.box(-3.6, 6.2, 2.4, 3.6, 0.35, 0.35, 0x78350f); // Overhanging guango branch
      b.box(-2.0, 2.4, 2.4, 0.1, 3.8, 0.1, 0xd97706); // Rope swing
      return true;
    }

    case 'jm8rosehallgreathouse': {
      // Sweeping emerald Montego Bay manicured hillside overlooking the sea
      b.box(0, 0, 4.6, 13.4, 0.45, 2.8, 0x0284c7); // Distant Caribbean Sea strip
      b.box(0, 0, -0.8, 13.4, 1.1, 9.4, 0x15803d);
      b.box(0, 1.1, -1.2, 11.4, 0.75, 7.6, 0x22c55e);
      // Cut-limestone base terrace of Rose Hall Great House
      const ivoryStone = 0xf5f5f4;
      const trimStone = 0xd6d3d1;
      const darkRoof = 0x44403c;
      const mahogany = 0x7c2d12;
      b.box(0, 1.85, -1.4, 9.2, 1.5, 5.4, trimStone);
      // Grand Three-Story Georgian Cut-Limestone Mansion Body!
      b.box(0, 3.35, -1.6, 8.6, 4.2, 4.6, ivoryStone);
      // Projecting Central Georgian Columned Entrance Portico
      b.box(0, 3.35, 1.05, 3.2, 4.0, 1.25, ivoryStone);
      for (const cx of [-1.35, -0.45, 0.45, 1.35]) {
        b.box(cx, 3.4, 1.58, 0.28, 3.8, 0.28, 0xffffff);
      }
      // Iconic Symmetrical Sweeping Double Front Stone Staircase!
      for (let s = 0; s < 5; s++) {
        b.box(-1.6 - s * 0.38, 1.85 + (4 - s) * 0.32, 1.65 + s * 0.32, 1.05, 0.42, 0.65, ivoryStone);
        b.box(1.6 + s * 0.38, 1.85 + (4 - s) * 0.32, 1.65 + s * 0.32, 1.05, 0.42, 0.65, ivoryStone);
      }
      b.box(0, 3.1, 1.9, 3.4, 0.35, 0.95, 0xffffff); // Upper stair landing
      // Warm candlelit Georgian sash windows across two main stories
      for (const wx of [-3.3, -2.1, 2.1, 3.3]) {
        b.box(wx, 4.1, 0.75, 0.62, 1.1, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
        b.box(wx, 5.85, 0.75, 0.62, 1.1, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      b.box(0, 4.1, 1.7, 0.85, 1.45, 0.14, mahogany); // Grand mahogany entrance door
      // Steep Jamaican-Georgian timber hipped roof & twin chimneys
      b.box(0, 7.55, -1.5, 9.2, 0.75, 5.4, darkRoof);
      b.box(0, 8.3, -1.5, 7.6, 0.85, 4.1, darkRoof);
      b.box(0, 9.15, -1.5, 5.6, 0.7, 2.6, darkRoof);
      b.box(-2.8, 9.5, -1.8, 0.65, 1.1, 0.65, trimStone);
      b.box(2.8, 9.5, -1.8, 0.65, 1.1, 0.65, trimStone);
      // Tall Royal Palms flanking the grand front lawn
      for (const [px, pz] of [
        [-5.2, 2.2],
        [5.2, 2.2],
        [-5.4, -3.4],
        [5.4, -3.4],
      ]) {
        b.box(px, 1.1, pz, 0.34, 4.2, 0.34, 0x92400e);
        b.box(px, 5.2, pz, 2.2, 0.5, 0.8, 0x16a34a);
        b.box(px, 5.2, pz, 0.8, 0.5, 2.2, 0x22c55e);
      }
      return true;
    }

    case 'jm8luminouslagoon': {
      // Atmospheric pitch-dark midnight Falmouth estuary waters
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0f172a);
      b.box(0, 0.5, 0, 12.8, 0.1, 11.4, 0x1e293b);
      // ELECTRIFYING NEON-CYAN BIOLUMINESCENT DINOFLAGELLATE SWIRLS & GLOWING WAKES!
      const glowPts: [number, number, number, number][] = [
        [-0.4, 1.8, 4.2, 2.8],
        [-2.2, 3.0, 2.6, 1.8],
        [2.2, 2.6, 2.8, 2.0],
        [0.4, 4.0, 3.6, 1.4],
        [-3.4, 0.4, 2.2, 1.6],
        [3.4, 0.2, 2.4, 1.8],
      ];
      for (const [gx, gz, gw, gd] of glowPts) {
        b.box(gx, 0.56, gz, gw, 0.12, gd, 0x06b6d4, { emissive: 0x06b6d4, emissiveIntensity: 0.95, opacity: 0.85 });
        b.box(gx, 0.62, gz, gw * 0.55, 0.1, gd * 0.55, 0x67e8f9, {
          emissive: 0x22d3ee,
          emissiveIntensity: 1.0,
          opacity: 0.92,
        });
      }
      // Wooden Falmouth night tour boat leaving a dazzling neon-blue comet trail!
      b.box(-0.6, 0.62, 1.2, 1.65, 0.52, 3.6, 0x78350f);
      b.box(-0.6, 1.14, 0.8, 1.45, 0.14, 2.0, 0x92400e); // Canopy roof
      for (const [rx, rz] of [
        [-1.3, 0.0],
        [0.1, 0.0],
        [-1.3, 1.6],
        [0.1, 1.6],
      ]) {
        b.box(rx, 0.9, rz, 0.12, 1.15, 0.12, 0xb45309);
      }
      b.box(-0.6, 1.7, 1.7, 0.36, 0.36, 0.36, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 }); // Warm boat lantern
      // Sparkling bioluminescent splashes around swimmers in the glowing wake
      for (const [sx, sz] of [
        [2.4, 2.6],
        [-2.8, 3.1],
      ]) {
        b.box(sx, 0.72, sz, 0.65, 0.28, 0.65, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 1.0 });
      }
      // Dark silhouetted arched coastal mangrove shoreline & pier at back
      b.box(0, 0.55, -4.4, 13.2, 0.9, 3.0, 0x064e3b);
      for (const mx of [-4.8, -2.0, 1.6, 4.6]) {
        b.box(mx - 0.4, 0.55, -3.0, 0.2, 1.6, 0.2, 0x1e293b);
        b.box(mx + 0.4, 0.55, -3.0, 0.2, 1.6, 0.2, 0x1e293b);
        b.box(mx, 2.0, -3.8, 2.5, 2.2, 2.4, 0x064e3b);
        b.box(mx, 3.8, -4.0, 1.8, 1.1, 1.8, 0x065f46);
      }
      // Tiny glowing tropical starlight motes floating high above the dark lagoon
      for (const [tx, ty, tz] of [
        [-3.2, 7.6, -3.4],
        [0.8, 8.4, -3.8],
        [4.0, 7.2, -3.0],
      ]) {
        b.box(tx, ty, tz, 0.22, 0.22, 0.22, 0xfef9c3, { emissive: 0xfef08a, emissiveIntensity: 1.0 });
      }
      return true;
    }

    case 'jm8floydspelicanbar': {
      // Open South Coast turquoise sandbar shoal 1 km out at sea!
      b.box(0, 0, 0, 13.4, 0.55, 12.2, 0x0284c7);
      b.box(0, 0.5, 0, 10.6, 0.14, 9.4, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0.58, 0, 7.6, 0.14, 6.8, 0xfef3c7, { opacity: 0.52 }); // Knee-deep submerged sandbar glow!
      // Tall weathered driftwood pilings rising straight out of the turquoise sea
      const driftwood = 0xa89f91;
      const plankWood = 0x92400e;
      const thatch = 0xd97706;
      for (const px of [-2.8, -0.9, 0.9, 2.8]) {
        for (const pz of [-2.2, 0, 2.2]) {
          b.box(px, 0.55, pz, 0.28, 2.2, 0.28, 0x78716c);
        }
      }
      // Stilted Overwater Driftwood Floor Deck & Side Sun-Deck!
      b.box(0, 2.65, 0, 6.4, 0.28, 5.2, driftwood);
      b.box(-3.8, 2.55, 0.6, 1.8, 0.24, 3.0, plankWood); // Boat landing dock step
      // Rustic Driftwood Bar Shack Walls & Open-Air Ocean Windows
      b.box(0.4, 2.93, -0.3, 4.6, 2.35, 3.6, plankWood);
      b.box(0.4, 3.85, 1.52, 3.2, 1.0, 0.16, 0x1c1917); // Open bar serving window
      b.box(0.4, 3.65, 1.65, 3.4, 0.22, 0.55, driftwood); // Driftwood bar counter
      b.box(0.4, 4.45, 0.4, 0.45, 0.45, 0.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 }); // Warm bar glow
      // Iconic Shaggy Golden Palm-Thatch Gable Roof!
      b.box(0.4, 5.25, -0.3, 5.8, 0.8, 4.8, thatch);
      b.box(0.4, 6.05, -0.3, 4.4, 0.85, 3.6, 0xb45309);
      b.box(0.4, 6.9, -0.3, 2.6, 0.75, 2.2, 0x92400e);
      // Fluttering Jamaican Flag (green-gold-black) flying proudly over Floyd's Pelican Bar!
      b.box(-2.5, 2.93, 2.1, 0.14, 4.2, 0.14, driftwood);
      b.box(-1.9, 6.7, 2.1, 1.1, 0.24, 0.1, 0x16a34a);
      b.box(-1.9, 6.46, 2.1, 1.1, 0.22, 0.1, 0xfacc15);
      b.box(-1.9, 6.24, 2.1, 1.1, 0.24, 0.1, 0x1e293b);
      // Moored Jamaican fishing boat & white coastal pelicans perched on the pilings!
      b.box(-4.8, 0.62, 1.8, 1.3, 0.44, 3.2, 0x16a34a);
      b.box(-4.8, 0.92, 1.8, 1.35, 0.18, 3.25, 0xfacc15);
      for (const [bx, bz] of [
        [3.4, 2.6],
        [-2.8, -2.5],
      ]) {
        b.box(bx, 0.55, bz, 0.28, 2.6, 0.28, 0x78716c); // Lone piling
        b.box(bx, 3.15, bz, 0.45, 0.52, 0.55, 0xf8fafc); // Perched pelican
        b.box(bx, 3.45, bz + 0.35, 0.18, 0.16, 0.42, 0xf59e0b); // Long beak
      }
      return true;
    }

    case 'jm8reachfallsgrotto': {
      // Lush Montane John Crow Mountains emerald amphitheater
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x14532d);
      // Semicircular mossy limestone grotto cliffs enveloping the falls
      b.box(0, 0.7, -3.6, 11.4, 6.4, 3.8, 0x57534e);
      b.box(-4.8, 0.7, -0.4, 3.4, 5.2, 6.4, 0x57534e);
      b.box(4.8, 0.7, -0.4, 3.4, 5.2, 6.4, 0x57534e);
      // Thick tropical jungle & giant fern canopy cascading over the limestone rim
      b.box(0, 7.1, -3.6, 12.0, 1.8, 4.4, 0x15803d);
      b.box(-4.8, 5.9, -0.4, 3.8, 1.6, 6.8, 0x16a34a);
      b.box(4.8, 5.9, -0.4, 3.8, 1.6, 6.8, 0x16a34a);
      b.box(-2.4, 8.6, -3.8, 4.2, 1.1, 3.2, 0x22c55e);
      b.box(2.6, 8.5, -3.6, 3.8, 1.1, 3.0, 0x22c55e);
      // Hidden Underwater "Rabbit Hole" Rock Grotto Arch carved beneath the cascade!
      b.box(-1.6, 0.7, -1.65, 2.4, 2.35, 0.85, 0x1c1917);
      b.box(-1.6, 1.35, -1.5, 1.4, 0.9, 0.35, 0x2dd4bf, { emissive: 0x14b8a6, emissiveIntensity: 0.75, opacity: 0.7 });
      // Foaming 12 m Reach Falls White Waterfall Curtain pouring over mossy rock shelves!
      b.box(0.8, 0.75, -1.6, 3.2, 6.4, 0.55, 0xf8fafc, { opacity: 0.92 });
      b.box(-1.4, 3.05, -1.55, 2.2, 4.1, 0.45, 0xe0f2fe, { opacity: 0.88 });
      // Luminous Heart-Shaped Jade-Emerald Swimming Pool glowing in the foreground!
      b.box(0, 0.55, 2.2, 8.6, 0.45, 6.4, 0x059669);
      b.box(0, 0.92, 2.2, 7.6, 0.18, 5.4, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 0.45, opacity: 0.86 });
      b.box(0.8, 1.08, -0.4, 3.8, 0.25, 1.4, 0xf8fafc, { opacity: 0.85 }); // Waterfall splash foam
      // Sunlit mossy limestone stepping boulders across the lower Driver's River
      b.box(-2.2, 0.9, 3.8, 1.3, 0.65, 1.1, 0x78716c);
      b.box(2.4, 0.9, 4.2, 1.4, 0.7, 1.2, 0x78716c);
      return true;
    }

    case 'jm8frenchmanscove': {
      // Luminous turquoise Caribbean surf rolling into the pocket bay
      b.box(0, 0, 3.2, 13.4, 0.55, 5.4, 0x0284c7);
      b.box(0, 0.5, 3.0, 12.6, 0.14, 4.2, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 0.62, 1.15, 9.6, 0.18, 0.65, 0xffffff, { opacity: 0.9 }); // Gentle white cove surf
      // Powdery golden-white pocket beach crescent
      b.box(0, 0, -1.6, 13.4, 0.85, 5.6, 0xfef3c7);
      // Iconic Emerald Freshwater Spring River meandering straight through the white sand into the sea!
      b.box(-0.6, 0.72, -3.4, 3.4, 0.2, 3.2, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.35, opacity: 0.9 });
      b.box(0.2, 0.72, -0.8, 2.6, 0.2, 2.8, 0x2dd4bf, { emissive: 0x14b8a6, emissiveIntensity: 0.35, opacity: 0.88 });
      b.box(0.4, 0.68, 0.85, 2.2, 0.18, 1.6, 0x67e8f9, { opacity: 0.85 }); // River-meets-sea mixing bar
      // Twin Soaring Jungle-Draped Portland Limestone Headlands framing Frenchman's Cove!
      b.box(-5.2, 0.55, -0.8, 3.2, 4.8, 8.8, 0x78716c);
      b.box(-5.2, 5.35, -0.8, 3.6, 1.9, 9.0, 0x15803d);
      b.box(-5.2, 7.15, -1.2, 2.4, 1.1, 7.2, 0x22c55e);
      b.box(5.2, 0.55, -0.8, 3.2, 4.5, 8.8, 0x78716c);
      b.box(5.2, 5.05, -0.8, 3.6, 1.8, 9.0, 0x15803d);
      b.box(5.2, 6.75, -1.2, 2.4, 1.0, 7.2, 0x22c55e);
      // Famous Wooden Shoreline Tree Swing hanging right over the crystal freshwater river!
      b.box(-2.8, 0.85, -1.8, 0.42, 4.4, 0.42, 0x78350f);
      b.box(-1.1, 4.7, -1.8, 3.4, 0.36, 0.36, 0x78350f); // Overhanging branch
      b.box(-2.4, 5.1, -1.8, 2.8, 1.3, 2.4, 0x16a34a);
      b.box(-0.6, 2.0, -1.8, 0.08, 2.7, 0.08, 0xd97706); // Swing rope 1
      b.box(-0.1, 2.0, -1.8, 0.08, 2.7, 0.08, 0xd97706); // Swing rope 2
      b.box(-0.35, 1.95, -1.8, 0.72, 0.14, 0.36, 0x92400e); // Wooden swing seat!
      // Beach sun loungers tucked onto the warm sand
      b.box(2.6, 0.9, -1.2, 0.7, 0.25, 1.4, 0xf8fafc);
      b.box(2.6, 0.9, -2.2, 0.16, 1.6, 0.16, 0x78350f);
      b.box(2.6, 2.45, -2.2, 1.6, 0.32, 1.6, 0x0ea5e9); // Blue cove umbrella
      return true;
    }

    case 'jm8devonhouse': {
      // Manicured Kingston emerald heritage lawn & brick carriage drive
      b.box(0, 0, 0, 13.4, 0.7, 12.2, 0x16a34a);
      b.box(0, 0.68, 2.2, 3.6, 0.1, 7.4, 0xd6d3d1); // Grand walkway
      // Iconic Tiered White Marble Courtyard Fountain in front of Devon House!
      b.box(0, 0.75, 3.4, 3.2, 0.45, 3.2, 0xf8fafc);
      b.box(0, 1.12, 3.4, 2.6, 0.16, 2.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 1.25, 3.4, 0.65, 1.25, 0.65, 0xf8fafc);
      b.box(0, 2.1, 3.4, 1.5, 0.25, 1.5, 0xffffff);
      b.box(0, 2.35, 3.4, 0.35, 0.65, 0.35, 0xbae6fd, { opacity: 0.85 }); // Fountain jet
      // 1881 DEVON HOUSE GEORGIAN MANSION (Warm Red Brick + Crisp White Louvered Verandahs!)
      const redBrick = 0xb91c1c;
      const whiteTrim = 0xffffff;
      const greenShutter = 0x166534;
      const slateRoof = 0x334155;
      b.box(0, 0.75, -2.0, 9.4, 0.65, 5.4, 0xd6d3d1); // Raised plinth
      b.box(0, 1.4, -2.2, 8.6, 4.4, 4.4, redBrick); // Warm Georgian brickwork core
      // Crisp White Two-Story Wrap-Around Louvered Verandah Colonnade!
      b.box(0, 1.4, 0.35, 9.0, 0.3, 1.1, whiteTrim);
      b.box(0, 3.55, 0.35, 9.0, 0.32, 1.15, whiteTrim); // Second-floor gallery balustrade
      b.box(0, 5.7, 0.35, 9.0, 0.3, 1.15, whiteTrim);
      for (const cx of [-4.1, -2.6, -1.1, 1.1, 2.6, 4.1]) {
        b.box(cx, 1.7, 0.72, 0.24, 4.0, 0.24, whiteTrim); // White Georgian verandah columns
      }
      // Classic green Jamaican jalousie shutters & glowing Georgian parlor windows
      for (const wx of [-3.35, -1.85, 1.85, 3.35]) {
        b.box(wx, 2.25, 0.05, 0.72, 1.05, 0.14, greenShutter);
        b.box(wx, 4.25, 0.05, 0.72, 1.05, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Projecting Central Classical Pediment Portico & Warm Lit Doorway
      b.box(0, 5.95, 0.35, 3.0, 0.75, 1.25, whiteTrim);
      b.box(0, 6.7, 0.35, 1.8, 0.55, 1.1, whiteTrim);
      b.box(0, 2.0, 0.08, 1.0, 1.5, 0.16, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.85 });
      // Steep Slate Hip Roof with Dormer Windows
      b.box(0, 5.85, -2.1, 9.2, 0.75, 5.0, slateRoof);
      b.box(0, 6.6, -2.1, 7.6, 0.85, 3.8, slateRoof);
      b.box(0, 7.45, -2.1, 5.4, 0.65, 2.4, slateRoof);
      // Royal Palms lining Kingston's Devon House heritage lawn
      for (const [px, pz] of [
        [-4.8, 3.2],
        [4.8, 3.2],
        [-5.2, -0.4],
        [5.2, -0.4],
      ]) {
        b.box(px, 0.7, pz, 0.32, 4.0, 0.32, 0x92400e);
        b.box(px, 4.6, pz, 2.1, 0.45, 0.75, 0x15803d);
        b.box(px, 4.6, pz, 0.75, 0.45, 2.1, 0x22c55e);
      }
      return true;
    }

    case 'jm8portroyalfortcharles': {
      // Sparkling Kingston Harbour waters lapping the Palisadoes sandspit
      b.box(0, 0, 3.4, 13.4, 0.55, 5.2, 0x0284c7);
      b.box(0, 0.5, 3.6, 12.8, 0.12, 4.2, 0x38bdf8, { opacity: 0.75 });
      // Sandy Palisadoes spit & cobbled fortress parade yard
      b.box(0, 0, -2.2, 13.4, 0.9, 6.4, 0xe7e5e4);
      b.box(0, 0.9, -2.2, 12.4, 0.25, 5.4, 0xd6d3d1);
      // FORT CHARLES 1656 RED-BRICK ENGLISH COLONIAL SEA WALL & MARITIME ARCHED GATEHOUSE!
      const brick = 0x991b1b;
      const darkBrick = 0x7f1d1d;
      const stoneTrim = 0xe7e5e4;
      // Left & Right Red-Brick Cannon Bastions
      b.box(-3.8, 1.15, 0.4, 4.2, 2.55, 1.8, brick);
      b.box(3.8, 1.15, 0.4, 4.2, 2.55, 1.8, brick);
      // Historic Central Arched Maritime Gatehouse (tall crenellated red-brick portal)
      b.box(-1.3, 1.15, 0.4, 1.1, 4.3, 2.1, brick);
      b.box(1.3, 1.15, 0.4, 1.1, 4.3, 2.1, brick);
      b.box(0, 3.85, 0.4, 3.7, 1.6, 2.1, brick);
      b.box(0, 5.45, 0.4, 4.0, 0.42, 2.3, stoneTrim); // Colonial cornice coping
      b.box(0, 4.45, 1.48, 1.15, 0.65, 0.16, 0xfef3c7); // Royal coat-of-arms stone plaque above arch
      // Black Iron Cannons guarding Kingston Harbour along the red-brick parapet!
      for (const cx of [-4.8, -3.2, 3.2, 4.8]) {
        b.box(cx, 3.7, 0.95, 0.36, 0.3, 1.15, 0x1e293b);
        b.box(cx, 3.55, 0.4, 0.52, 0.2, 0.5, 0x78350f);
      }
      // Horatio Nelson's Raised Wooden Quarterdeck lookout platform on the left
      b.box(-3.6, 1.15, -2.4, 3.6, 2.3, 2.6, 0x92400e);
      b.box(-3.6, 3.45, -2.4, 3.9, 0.28, 2.9, 0xb45309);
      b.box(-3.6, 3.73, -2.4, 0.14, 2.6, 0.14, 0xf8fafc); // Flagmast
      // ICONIC DRAMATICALLY TILTED "GIDDY HOUSE" (1888 Artillery Store pitched by 1907 earthquake!)
      // Stepped voxel shear simulating its famous 45-degree sunken tilt into the sand!
      for (let i = 0; i < 6; i++) {
        b.box(3.2 + i * 0.32, 1.15 + i * 0.52, -2.6, 2.4, 0.58, 2.2, i % 2 === 0 ? brick : darkBrick);
      }
      b.box(4.85, 4.25, -2.6, 2.6, 0.45, 2.4, 0x57534e); // Pitched roof slab
      b.box(3.8, 2.2, -1.48, 0.65, 0.95, 0.14, 0x1c1917); // Slanted doorway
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
