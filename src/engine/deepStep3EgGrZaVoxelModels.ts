import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 3 — Egypt (+13), Greece (+13) & South Africa (+13) = 39 models
export function buildDeepStep3EgGrZaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇪🇬 EGYPT (+13)
    // ==========================================
    case 'eg3valleykings': {
      // Sun-baked Theban canyon floor & stratified limestone ridges
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd6b07c);
      // Flanking golden desert canyon walls
      b.box(-4.6, 0.55, -0.5, 3.2, 3.2, 9.6, 0xc2955e);
      b.box(-5.0, 3.75, -1.0, 2.2, 2.0, 7.6, 0xd4a973);
      b.box(4.6, 0.55, -0.5, 3.2, 3.0, 9.6, 0xc2955e);
      b.box(5.0, 3.55, -1.2, 2.2, 1.9, 7.4, 0xd4a973);
      // Sacred natural pyramid mountain Al-Qurn crowning the valley
      b.box(0, 0.55, -3.4, 9.4, 2.8, 4.4, 0xb8864b);
      b.box(0, 3.35, -3.6, 7.2, 2.4, 3.6, 0xc99a62);
      b.box(0, 5.75, -3.8, 4.8, 2.0, 2.8, 0xd9b07c);
      b.box(0, 7.75, -4.0, 2.6, 1.6, 1.9, 0xe7c697);
      b.box(0, 9.35, -4.1, 1.1, 0.9, 1.0, 0xf3d9b1);
      // KV62 Tutankhamun rock-cut tomb portal & stepped descending corridor
      b.box(0, 0.55, 0.8, 3.2, 2.3, 1.6, 0x9c6e3b);
      b.box(0, 0.55, 1.45, 1.6, 1.6, 0.55, 0x1c1917); // dark tomb mouth
      b.box(0, 0.75, 1.55, 1.0, 0.85, 0.25, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.65 }); // glowing gold burial chamber glimpse
      // Stepped stone access staircase & low boundary walls
      for (let s = 0; s < 4; s++) {
        b.box(0, 0.55 + (3 - s) * 0.14, 2.1 + s * 0.65, 1.8, 0.18, 0.6, 0xe7c99e);
      }
      b.box(-1.2, 0.55, 3.2, 0.35, 0.75, 2.8, 0xb08048);
      b.box(1.2, 0.55, 3.2, 0.35, 0.75, 2.8, 0xb08048);
      // Twin golden guardian jackal pylons & warm torches
      for (const tx of [-1.2, 1.2]) {
        b.box(tx, 1.3, 1.9, 0.3, 0.35, 0.3, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // Secondary royal tomb entrance cut into left canyon cliff
      b.box(-2.9, 0.7, 2.4, 0.8, 1.4, 1.3, 0x292524);
      b.box(-2.9, 2.1, 2.4, 1.0, 0.35, 1.5, 0xe5c393);
      return true;
    }

    case 'eg3hatshepsut': {
      // Desert sandstone valley plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xdcb98a);
      // Towering sheer rose-ochre Deir el-Bahari cliff escarpment behind temple
      b.box(0, 0.55, -4.1, 12.6, 4.6, 3.2, 0xb4794b);
      b.box(0, 5.15, -4.3, 12.2, 3.4, 2.7, 0xc78d5d);
      b.box(-3.2, 8.55, -4.5, 4.8, 1.6, 2.1, 0xd8a374);
      b.box(3.0, 8.55, -4.5, 5.2, 1.9, 2.1, 0xd8a374);
      // Vertical cliff striations for dramatic realism
      for (let cx = -5.2; cx <= 5.2; cx += 1.3) {
        b.box(cx, 1.4, -2.5, 0.45, 6.8, 0.35, 0x9c6238);
      }
      // Three razor-sharp limestone colonnaded terraces (lower, middle, upper)
      // Lower terrace
      b.box(0, 0.55, 2.2, 10.6, 1.15, 2.2, 0xf5efe6);
      for (let px = -4.8; px <= 4.8; px += 0.8) {
        if (Math.abs(px) < 1.1) continue;
        b.box(px, 0.55, 3.25, 0.28, 1.05, 0.28, 0xffffff);
        b.box(px + 0.38, 0.55, 3.1, 0.35, 0.95, 0.2, 0x785a3a); // deep colonnade shadow
      }
      // Middle terrace
      b.box(0, 1.7, 0.3, 9.2, 1.25, 2.4, 0xf3eadc);
      for (let px = -4.2; px <= 4.2; px += 0.75) {
        if (Math.abs(px) < 1.0) continue;
        b.box(px, 1.7, 1.45, 0.28, 1.15, 0.28, 0xffffff);
        b.box(px + 0.35, 1.7, 1.3, 0.34, 1.05, 0.2, 0x6b4f32);
      }
      // Upper sanctuary terrace nestled right against the cliff
      b.box(0, 2.95, -1.5, 7.6, 1.4, 2.2, 0xfaf5eb);
      for (let px = -3.4; px <= 3.4; px += 0.7) {
        if (Math.abs(px) < 0.8) continue;
        b.box(px, 2.95, -0.45, 0.26, 1.25, 0.26, 0xffffff);
      }
      b.box(0, 3.1, -0.5, 0.95, 1.1, 0.35, 0x451a03); // inner sanctuary doorway
      // Iconic central ceremonial ramps connecting the three levels
      for (let r = 0; r < 6; r++) {
        b.box(0, 0.55 + r * 0.2, 4.4 - r * 0.45, 1.35, 0.24, 0.55, 0xede2cf);
      }
      for (let r = 0; r < 5; r++) {
        b.box(0, 1.75 + r * 0.24, 1.8 - r * 0.45, 1.2, 0.26, 0.52, 0xede2cf);
      }
      // Ancient Punt myrrh tree pits & sandstone avenue sphinxes
      for (const sx of [-2.4, 2.4]) {
        b.box(sx, 0.55, 4.7, 0.6, 0.55, 1.1, 0xd9a86c);
        b.box(sx, 1.1, 5.0, 0.42, 0.38, 0.42, 0xe7bc83);
      }
      return true;
    }

    case 'eg3philae': {
      // Sapphire Aswan Nile water
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.48, 0, 11.4, 0.14, 10.2, 0x0284c7);
      // Granite-rimmed Agilkia Island
      b.box(-0.5, 0.55, -0.2, 9.2, 0.65, 7.6, 0xd6bc94);
      for (const [bx, bz, bs] of [[-5.1, 1.8, 1.1], [-4.8, -2.2, 1.3], [4.2, -3.1, 1.2], [3.6, 3.4, 1.0], [-2.2, 3.8, 1.1]]) {
        b.box(bx, 0.55, bz, bs, 0.95, bs, 0x44403c); // smooth dark Aswan granite boulders
      }
      // Monumental twin battered First Pylons of the Temple of Isis
      for (const px of [-2.8, -0.4]) {
        b.box(px, 1.2, 0.6, 1.9, 2.2, 1.1, 0xd9b382);
        b.box(px, 3.4, 0.6, 1.65, 1.6, 0.95, 0xe2c092);
        b.box(px, 5.0, 0.6, 1.45, 0.5, 0.85, 0xebd0a8);
      }
      b.box(-1.6, 1.2, 0.6, 0.9, 1.8, 0.9, 0x292524); // central gateway passage
      b.box(-1.6, 3.0, 0.6, 1.2, 0.6, 0.95, 0xd9b382);
      // Inner Isis Sanctuary & colonnaded court behind pylon
      b.box(-1.6, 1.2, -2.0, 4.2, 2.4, 3.2, 0xd9b382);
      b.box(-1.6, 3.6, -2.0, 4.4, 0.35, 3.4, 0xebd0a8);
      for (const cx of [-3.3, 0.1]) {
        for (const cz of [2.0, 2.9]) {
          b.box(cx, 1.2, cz, 0.36, 1.75, 0.36, 0xe5c79c);
        }
      }
      // Iconic open-air Trajan's Kiosk pavilion on the eastern shore
      b.box(2.7, 1.2, 1.1, 2.4, 0.35, 3.0, 0xd4ad7c);
      for (const kx of [1.8, 3.6]) {
        for (const kz of [0.0, 1.1, 2.2]) {
          b.box(kx, 1.55, kz, 0.32, 2.1, 0.32, 0xecd2aa);
        }
      }
      b.box(2.7, 3.65, 1.1, 2.5, 0.45, 3.1, 0xd9b382);
      // Date palms & gliding white Nile felucca sailboat
      for (const [tx, tz] of [[-4.1, -2.4], [2.8, -2.6]]) {
        b.box(tx, 1.2, tz, 0.32, 2.4, 0.32, 0x78350f);
        b.box(tx, 3.6, tz, 1.6, 0.45, 1.6, 0x15803d);
        b.box(tx, 4.0, tz, 1.0, 0.35, 1.0, 0x22c55e);
      }
      // Felucca on the river
      b.box(4.6, 0.6, 3.8, 0.85, 0.35, 1.9, 0x92400e);
      b.box(4.6, 0.95, 3.8, 0.14, 2.4, 1.25, 0xffffff);
      return true;
    }

    case 'eg3whitedesert': {
      // Warm golden Sahara sand base with gentle wind dunes
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe6be8a);
      b.box(-2.8, 0.55, -3.2, 6.2, 0.45, 4.0, 0xedd0a4);
      b.box(3.2, 0.55, 2.8, 5.4, 0.4, 3.8, 0xdcb179);
      // Chalk dust white flats carpeting the desert floor
      b.box(0, 0.55, 0.2, 9.2, 0.22, 6.8, 0xf1f5f9);
      // THE FAMOUS MUSHROOM CHALK MONOLITH (left-center hero)
      b.box(-2.1, 0.77, 0.2, 1.9, 0.7, 1.9, 0xe2e8f0);
      b.box(-2.1, 1.47, 0.2, 1.1, 2.1, 1.1, 0xf8fafc); // slender wind-carved stem
      b.box(-2.1, 3.57, 0.2, 2.8, 0.85, 2.6, 0xffffff);
      b.box(-2.0, 4.42, 0.2, 3.6, 1.35, 3.2, 0xffffff, { emissive: 0xfef3c7, emissiveIntensity: 0.12 }); // massive overhanging chalk cap
      b.box(-2.0, 5.77, 0.2, 2.4, 0.8, 2.2, 0xf8fafc);
      // THE FAMOUS CHICKEN ROCK MONOLITH right beside it!
      b.box(2.3, 0.77, 0.8, 2.3, 1.1, 1.8, 0xf1f5f9);
      b.box(2.2, 1.87, 0.8, 1.8, 1.4, 1.4, 0xffffff);
      b.box(1.55, 3.27, 0.8, 0.85, 1.35, 0.85, 0xffffff); // chicken neck & head
      b.box(1.05, 4.0, 0.8, 0.45, 0.35, 0.35, 0xe2e8f0); // chalk beak
      b.box(3.15, 2.6, 0.8, 0.85, 0.95, 1.0, 0xf8fafc); // sculpted tail plume
      // Surrounding surreal white chalk ventifact spires & desert inselbergs
      for (const [sx, sz, sh, sw] of [[-4.8, -2.4, 3.4, 1.4], [4.5, -2.8, 4.1, 1.7], [0.4, -3.5, 2.8, 1.5], [-4.2, 3.2, 2.1, 1.2]]) {
        b.box(sx, 0.77, sz, sw, sh * 0.55, sw, 0xe2e8f0);
        b.box(sx, 0.77 + sh * 0.55, sz, sw * 0.65, sh * 0.45, sw * 0.65, 0xffffff);
      }
      // Scattered black iron-pyrite desert nodules
      for (const [nx, nz] of [[-0.2, 3.6], [1.4, 3.9], [-3.1, 2.4], [4.2, 3.2]]) {
        b.box(nx, 0.77, nz, 0.35, 0.25, 0.35, 0x334155);
      }
      return true;
    }

    case 'eg3siwa': {
      // Golden Great Sand Sea oasis base
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe2b87e);
      // Iconic Siwa electric-turquoise hypersaline salt pools with crisp white crystal rims!
      const pools: [number, number, number, number][] = [
        [2.6, 1.4, 4.4, 3.6],
        [3.4, -2.5, 3.2, 2.6],
        [0.4, 3.6, 3.0, 2.2],
      ];
      for (const [px, pz, pw, pd] of pools) {
        b.box(px, 0.55, pz, pw + 0.9, 0.26, pd + 0.9, 0xffffff); // sparkling white salt crust rim
        b.box(px, 0.68, pz, pw, 0.18, pd, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.35 }); // glowing turquoise brine
      }
      // Honeycombed 13th-century kershef salt-mud Shali Fortress rising on left ridge
      b.box(-3.2, 0.55, -0.8, 5.2, 1.5, 6.2, 0xb88b5a);
      b.box(-3.4, 2.05, -1.0, 4.3, 1.8, 4.8, 0xc99c68);
      b.box(-3.5, 3.85, -1.2, 3.1, 1.8, 3.4, 0xd6ad7b);
      b.box(-3.7, 5.65, -1.3, 1.9, 1.6, 2.0, 0xc49562);
      // Organic eroded mudbrick tower ruins & dark window niches
      b.box(-2.2, 4.2, 0.4, 1.2, 2.3, 1.2, 0xb88b5a);
      b.box(-4.8, 3.4, 0.7, 1.3, 2.5, 1.3, 0xc29360);
      for (const [wx, wy, wz] of [[-2.6, 2.6, 1.45], [-3.8, 4.4, 0.55], [-3.7, 6.1, -0.25]]) {
        b.box(wx, wy, wz, 0.4, 0.6, 0.25, 0x451a03);
      }
      // Lush emerald Siwa date palm groves ringing the pools
      for (const [tx, tz, th] of [[-0.4, -2.8, 2.8], [0.6, -3.6, 3.2], [-4.8, 3.6, 2.6], [-2.5, 3.8, 3.0], [5.1, 3.8, 2.7]]) {
        b.box(tx, 0.55, tz, 0.32, th, 0.32, 0x78350f);
        b.box(tx, 0.55 + th, tz, 1.65, 0.45, 1.65, 0x15803d);
        b.box(tx, 0.95 + th, tz, 1.0, 0.35, 1.0, 0x22c55e);
      }
      return true;
    }

    case 'eg3sinai': {
      // Rugged South Sinai granite canyon base
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x9a5b3e);
      // Towering jagged red-granite Mount Sinai (Jebel Musa) massif behind
      b.box(0.8, 0.55, -3.2, 10.6, 3.2, 4.6, 0x8c4430);
      b.box(1.2, 3.75, -3.5, 8.2, 2.8, 3.8, 0xa14d35);
      b.box(1.5, 6.55, -3.7, 5.4, 2.4, 2.8, 0xb85c40);
      b.box(1.6, 8.95, -3.8, 2.8, 1.5, 1.8, 0xc96f52);
      // Tiny white summit chapel atop Mount Sinai
      b.box(1.6, 10.45, -3.8, 1.0, 0.75, 0.85, 0xf8fafc);
      b.box(1.6, 11.2, -3.8, 0.5, 0.35, 0.5, 0xdc2626);
      // Secondary granite peak on left
      b.box(-4.6, 0.55, -2.0, 3.4, 4.8, 4.2, 0x7c3c2a);
      b.box(-4.8, 5.35, -2.4, 2.2, 2.4, 2.8, 0x994a33);
      // Fortified 6th-century Byzantine walls of Saint Catherine's Monastery
      b.box(-1.0, 0.55, 2.2, 6.4, 2.1, 5.0, 0xd6c3a5);
      b.box(-1.0, 2.65, 2.2, 6.6, 0.32, 5.2, 0xb8a384); // crenellated parapet
      // Inner Basilica of the Transfiguration & tall Byzantine bell tower
      b.box(-1.4, 2.65, 2.0, 3.4, 1.2, 2.2, 0xe7dcc8);
      b.box(-1.4, 3.85, 2.0, 3.6, 0.55, 2.4, 0x991b1b); // terracotta gable roof
      b.box(0.9, 2.65, 1.8, 1.15, 3.2, 1.15, 0xf5efe6); // white stone bell tower
      b.box(0.9, 5.85, 1.8, 0.85, 0.65, 0.85, 0xd97706);
      b.box(0.9, 6.5, 1.8, 0.18, 0.7, 0.18, 0xfacc15); // golden cross
      // Traditional Burning Bush glow & desert monastery cypress garden
      b.box(-2.9, 2.65, 3.2, 0.9, 0.75, 0.9, 0x15803d, { emissive: 0xf97316, emissiveIntensity: 0.45 });
      for (const [cx, cz] of [[3.4, 2.6], [4.4, 3.2], [-4.8, 3.4]]) {
        b.box(cx, 0.55, cz, 0.55, 2.2, 0.55, 0x14532d);
        b.box(cx, 2.75, cz, 0.32, 0.9, 0.32, 0x166534);
      }
      return true;
    }

    case 'eg3saqqara': {
      // Golden Saqqara necropolis plateau
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe5c38c);
      // Iconic Six-Tiered Step Pyramid of Djoser by Imhotep!
      const tiers: [number, number, number, number][] = [
        [8.4, 1.55, 7.6, 0xd4ad74],
        [7.1, 1.45, 6.4, 0xddb982],
        [5.8, 1.35, 5.2, 0xd2aa71],
        [4.5, 1.3, 4.0, 0xe1c18e],
        [3.2, 1.2, 2.9, 0xd6b178],
        [1.9, 1.15, 1.7, 0xe8cb9c],
      ];
      let curY = 0.55;
      for (const [sx, sy, sz, col] of tiers) {
        b.box(0, curY, -0.8, sx, sy, sz, col);
        curY += sy;
      }
      // Niched white-limestone Heb-Sed enclosure wall & entry colonnade in front
      b.box(0, 0.55, 4.4, 10.6, 1.35, 0.7, 0xf3ead8);
      for (let bx = -4.8; bx <= 4.8; bx += 1.2) {
        b.box(bx, 0.55, 4.8, 0.45, 1.45, 0.25, 0xe7d9be); // recessed limestone bastions
      }
      b.box(2.6, 0.55, 4.4, 1.1, 1.1, 0.85, 0x451a03); // narrow entrance portal
      // Fluted entry colonnade corridor behind gateway
      for (const cz of [2.8, 3.6]) {
        b.box(2.0, 0.55, cz, 0.32, 1.5, 0.32, 0xfaf5eb);
        b.box(3.2, 0.55, cz, 0.32, 1.5, 0.32, 0xfaf5eb);
      }
      b.box(2.6, 2.05, 3.2, 1.65, 0.28, 1.4, 0xf3ead8);
      // South Tomb mastaba shrine on left
      b.box(-3.6, 0.55, 3.2, 2.1, 1.15, 1.4, 0xdfc191);
      return true;
    }

    case 'eg3citadel': {
      // Elevated Mokattam limestone spur & Saladin's Citadel battlements
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xc29e70);
      b.box(0, 0.55, 0, 11.4, 1.8, 10.0, 0xd4b486);
      b.box(0, 2.35, 4.9, 11.4, 0.55, 0.45, 0xe5cca4); // front citadel wall parapet
      for (const tx of [-5.2, 5.2]) {
        b.box(tx, 0.55, 4.6, 1.5, 2.6, 1.5, 0xc9a677); // rounded medieval corner bastions
      }
      // Alabaster Mosque of Muhammad Ali main sanctuary body
      b.box(0, 2.35, -1.0, 6.4, 2.6, 5.6, 0xf5efe6);
      b.box(0, 2.35, 2.9, 5.6, 1.5, 2.6, 0xede2cf); // alabaster arcaded forecourt
      b.box(0, 2.65, 2.9, 4.2, 1.25, 1.8, 0xfaf5eb);
      // Brass French Clock Tower on northwest courtyard wall
      b.box(-2.8, 3.85, 3.8, 0.9, 1.8, 0.9, 0x92400e);
      b.box(-2.8, 5.65, 3.8, 0.7, 0.7, 0.7, 0x10b981); // oxidized copper cap
      // Cascading Ottoman silver-lead domes (central 52m dome + four semi-domes)
      for (const [dx, dz] of [[0, -3.2], [0, 1.2], [-2.5, -1.0], [2.5, -1.0]]) {
        b.box(dx, 4.95, dz, 2.2, 1.0, 2.2, 0x94a3b8);
      }
      b.box(0, 4.95, -1.0, 4.2, 1.25, 4.2, 0x94a3b8);
      b.box(0, 6.2, -1.0, 3.2, 1.1, 3.2, 0x64748b);
      b.box(0, 7.3, -1.0, 1.8, 0.75, 1.8, 0x94a3b8);
      b.box(0, 8.05, -1.0, 0.2, 0.8, 0.2, 0xfacc15); // golden crescent finial
      // Iconic twin 82m needle-thin Ottoman pencil minarets!
      for (const mx of [-3.3, 3.3]) {
        b.box(mx, 2.35, 1.6, 0.75, 5.8, 0.75, 0xfaf5eb);
        b.box(mx, 5.4, 1.6, 1.0, 0.28, 1.0, 0xd9c29e); // lower balcony
        b.box(mx, 7.2, 1.6, 0.95, 0.28, 0.95, 0xd9c29e); // upper balcony
        b.box(mx, 8.15, 1.6, 0.52, 1.6, 0.52, 0x475569); // dark conical lead spire
        b.box(mx, 9.75, 1.6, 0.22, 1.1, 0.22, 0x334155);
        b.box(mx, 10.85, 1.6, 0.14, 0.55, 0.14, 0xfacc15);
      }
      return true;
    }

    case 'eg3edfu': {
      // Sunlit Edfu sandstone court base
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe3c08d);
      // Monumental 36-meter Twin Battered Entry Pylons of Horus!
      for (const px of [-2.7, 2.7]) {
        b.box(px, 0.55, 2.4, 4.1, 2.6, 1.8, 0xd4a971);
        b.box(px, 3.15, 2.4, 3.6, 2.2, 1.5, 0xddb680);
        b.box(px, 5.35, 2.4, 3.1, 1.8, 1.25, 0xe6c391);
        b.box(px, 7.15, 2.4, 3.3, 0.45, 1.4, 0xf0d2a8); // cavetto cornice
        // Deep vertical flagpole recesses
        b.box(px - 0.85, 0.55, 3.2, 0.3, 6.2, 0.25, 0x8c6239);
        b.box(px + 0.85, 0.55, 3.2, 0.3, 6.2, 0.25, 0x8c6239);
      }
      // Central grand gateway lintel & portal
      b.box(0, 0.55, 2.4, 1.5, 2.6, 1.5, 0x292524);
      b.box(0, 3.15, 2.4, 2.0, 0.85, 1.6, 0xe6c391);
      // Iconic twin black-granite Horus Falcon statues guarding the portal!
      for (const fx of [-1.25, 1.25]) {
        b.box(fx, 0.55, 4.1, 0.7, 0.5, 0.9, 0xd4a971); // pedestal
        b.box(fx, 1.05, 4.1, 0.5, 1.15, 0.65, 0x1e293b); // sleek dark-granite falcon body
        b.box(fx, 2.2, 4.2, 0.36, 0.45, 0.42, 0x0f172a); // falcon head & Double Crown
        b.box(fx, 2.65, 4.2, 0.2, 0.35, 0.22, 0xd97706); // golden crown finial
      }
      // Intact colonnaded peristyle court & roofed inner Hypostyle Sanctuary behind
      b.box(0, 0.55, -2.2, 7.6, 3.6, 5.2, 0xdab27c);
      b.box(0, 4.15, -2.2, 7.9, 0.45, 5.5, 0xebd0a7);
      for (const cx of [-3.3, 3.3]) {
        b.box(cx, 0.55, 0.9, 0.45, 2.9, 0.45, 0xe6c391);
      }
      return true;
    }

    case 'eg3dendera': {
      // Qena desert sandstone plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xdcb886);
      // Grand Sandstone Enclosure of Hathor
      b.box(0, 0.55, -0.6, 8.8, 0.65, 8.0, 0xd1a770);
      // Six colossal front Hathor Sistrum Columns with carved intercolumnar screen walls
      for (let i = 0; i < 6; i++) {
        const cx = -3.75 + i * 1.5;
        b.box(cx, 1.2, 3.0, 0.68, 3.8, 0.68, 0xe5c390);
        // Four-sided Hathor-face sistrum capital blocks!
        b.box(cx, 5.0, 3.0, 0.98, 0.95, 0.98, 0xedd1a3);
        b.box(cx, 5.2, 3.5, 0.48, 0.48, 0.12, 0x3b82f6); // painted blue Hathor headdress
        b.box(cx, 5.3, 3.52, 0.28, 0.28, 0.14, 0xfacc15); // golden Hathor face relief
      }
      // Screen walls flanking the central entrance
      b.box(-2.25, 1.2, 3.0, 3.3, 1.85, 0.35, 0xd6ad78);
      b.box(2.25, 1.2, 3.0, 3.3, 1.85, 0.35, 0xd6ad78);
      // Interior Hypostyle Hall side walls & inner columns
      b.box(-4.2, 1.2, -0.8, 0.65, 4.8, 7.0, 0xd4a971);
      b.box(4.2, 1.2, -0.8, 0.65, 4.8, 7.0, 0xd4a971);
      b.box(0, 1.2, -4.2, 8.8, 4.8, 0.7, 0xc99c64);
      // Iconic vivid Egyptian-Blue Astronomical Ceiling & Golden Dendera Zodiac Disk!
      b.box(0, 5.95, -0.4, 8.8, 0.55, 7.8, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.4 });
      b.box(0, 6.5, 3.0, 9.2, 0.65, 1.0, 0xe7c694); // carved front cavetto cornice
      b.box(0, 6.6, 3.55, 1.4, 0.35, 0.15, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.45 }); // winged sun disk
      // Glowing circular Golden Zodiac Medallion atop the blue ceiling vault
      b.box(0, 6.52, -0.8, 3.6, 0.28, 3.6, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(0, 6.72, -0.8, 2.3, 0.25, 2.3, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.5 });
      // Star flecks across the blue zodiac hall
      for (const [sx, sz] of [[-2.6, 0.8], [2.6, 0.8], [-2.5, -2.5], [2.5, -2.5]]) {
        b.box(sx, 6.55, sz, 0.35, 0.2, 0.35, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.6 });
      }
      return true;
    }

    case 'eg3dahab': {
      // Crystal turquoise Red Sea reef shelf & deep sea edge
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(1.4, 0.48, 0.5, 8.8, 0.22, 9.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.2 });
      // THE LEGENDARY 130m DEEP COBALT BLUE HOLE SINKHOLE!
      b.box(1.8, 0.54, 0.8, 4.6, 0.22, 4.6, 0x1d4ed8, { emissive: 0x1e40af, emissiveIntensity: 0.3 });
      b.box(1.8, 0.62, 0.8, 3.0, 0.2, 3.0, 0x0f172a); // abyssal midnight-blue center
      // Kaleidoscopic Ras Mohammed & Dahab Coral Gardens encircling the sinkhole rim
      const corals: [number, number, number, number][] = [
        [-0.8, 2.6, 0xec4899, 0.9],
        [4.2, 2.8, 0xf97316, 0.85],
        [4.5, -0.9, 0xa855f7, 0.95],
        [0.4, -1.9, 0xfacc15, 0.8],
        [2.6, -2.2, 0x10b981, 0.85],
        [-0.5, -0.4, 0xf43f5e, 0.75],
        [3.6, 3.6, 0xf59e0b, 0.7],
      ];
      for (const [cx, cz, col, ch] of corals) {
        b.box(cx, 0.68, cz, 0.95, ch, 0.95, col, { emissive: col, emissiveIntensity: 0.22 });
      }
      // Steep burnt-sienna South Sinai mountains plunging right into the Gulf of Aqaba on left
      b.box(-4.4, 0.55, -0.4, 3.8, 2.8, 10.6, 0x9a4c2d);
      b.box(-4.8, 3.35, -1.0, 2.8, 2.6, 8.6, 0xb45c38);
      b.box(-5.0, 5.95, -1.8, 1.9, 2.0, 5.6, 0xc9704a);
      // Bedouin timber dive jetty & tiny snorkeling bubbles above the sinkhole
      b.box(-1.6, 0.75, 1.2, 2.2, 0.22, 0.85, 0x92400e);
      for (const [bx, by, bz] of [[1.6, 1.15, 0.6], [2.1, 1.55, 1.1], [1.4, 1.9, 0.9]]) {
        b.box(bx, by, bz, 0.28, 0.28, 0.28, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      }
      return true;
    }

    case 'eg3nubian': {
      // Sparkling cobalt Nile river on front & golden West Bank dunes rising behind
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.55, -1.8, 12.6, 1.1, 7.6, 0xe7c183);
      b.box(0, 1.65, -3.4, 12.2, 1.3, 4.4, 0xdfae6a);
      // Smooth dark-black Aswan granite boulders along shoreline
      for (const [bx, bz] of [[-4.8, 2.2], [-1.8, 2.4], [1.9, 2.1], [4.9, 2.5]]) {
        b.box(bx, 0.55, bz, 1.2, 0.85, 1.1, 0x334155);
      }
      // Vibrant hand-painted Nubian barrel-vaulted & domed mudbrick homes!
      const houses: [number, number, number, number, number][] = [
        [-3.6, 1.65, -0.4, 0x2563eb, 0xffffff], // cobalt indigo
        [-0.4, 1.65, -0.2, 0xf59e0b, 0x1d4ed8], // saffron yellow
        [2.9, 1.65, -0.5, 0xec4899, 0xfef08a],  // vibrant magenta
        [-2.2, 2.95, -3.2, 0x06b6d4, 0xffffff], // bright turquoise
        [1.4, 2.95, -3.1, 0xf97316, 0x38bdf8],  // coral terracotta
        [4.5, 2.95, -3.4, 0x8b5cf6, 0xfef08a],  // violet indigo
      ];
      for (const [hx, hy, hz, bodyCol, trimCol] of houses) {
        b.box(hx, hy, hz, 2.3, 1.8, 2.1, bodyCol);
        b.box(hx, hy + 1.8, hz, 1.75, 0.7, 1.65, bodyCol); // stepped Nubian dome
        b.box(hx, hy + 2.5, hz, 0.95, 0.45, 0.95, trimCol);
        // Painted geometric doorway & triangular trim
        b.box(hx, hy + 0.1, hz + 1.08, 0.65, 1.0, 0.12, trimCol);
        b.box(hx, hy + 1.45, hz + 1.08, 1.8, 0.22, 0.12, trimCol);
      }
      // Graceful Nile felucca sailboat & date palm
      b.box(3.4, 0.62, 4.1, 0.9, 0.36, 2.0, 0x78350f);
      b.box(3.4, 0.98, 4.1, 0.14, 2.5, 1.35, 0xffffff);
      b.box(-4.8, 1.65, -2.4, 0.35, 2.8, 0.35, 0x78350f);
      b.box(-4.8, 4.45, -2.4, 1.7, 0.48, 1.7, 0x15803d);
      return true;
    }

    case 'eg3komombo': {
      // Sweeping Nile river bend on front + elevated sandstone riverbank bluff
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.55, -1.2, 11.4, 1.3, 8.6, 0xd4aa72);
      // Perfectly symmetrical TWIN-AXIS Temple of Sobek (left) & Haroeris/Horus (right)!
      for (const side of [-2.4, 2.4]) {
        // Twin front pylons
        b.box(side, 1.85, 1.8, 3.6, 2.7, 0.95, 0xe0bc87);
        b.box(side, 1.85, 1.8, 1.15, 1.85, 1.05, 0x292524); // mirrored portal
        // Twin colonnaded hypostyle courts
        for (const cx of [side - 1.35, side, side + 1.35]) {
          b.box(cx, 1.85, 0.2, 0.42, 2.9, 0.42, 0xebd0a3);
          b.box(cx, 1.85, -1.2, 0.42, 3.0, 0.42, 0xebd0a3);
        }
        // Twin inner sanctuaries & flat architrave roofs
        b.box(side, 1.85, -3.2, 3.6, 3.1, 2.8, 0xd8b179);
        b.box(side, 4.95, -2.2, 3.9, 0.4, 4.8, 0xebd0a3);
      }
      // Central dividing axial spine linking the twin temples
      b.box(0, 1.85, -1.2, 0.95, 3.2, 6.2, 0xc99c64);
      // Circular stone Nilometer well on left bluff
      b.box(-4.8, 1.85, 1.8, 1.6, 0.7, 1.6, 0xb88b54);
      b.box(-4.8, 2.35, 1.8, 0.95, 0.25, 0.95, 0x0284c7);
      // Iconic basking emerald Nile crocodile on the mudbank!
      b.box(2.2, 0.55, 4.1, 2.4, 0.35, 0.8, 0x15803d);
      b.box(3.5, 0.62, 4.1, 0.75, 0.28, 0.55, 0x166534); // croc snout
      b.box(0.8, 0.55, 4.1, 0.9, 0.22, 0.4, 0x14532d); // croc tail
      return true;
    }

    // ==========================================
    // 🇬🇷 GREECE (+13)
    // ==========================================
    case 'gr3delphi': {
      // Pine-and-olive-cloaked slopes of Mount Parnassus
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x4d7c0f);
      b.box(0, 0.55, -2.4, 12.2, 2.1, 6.2, 0x657a4a);
      b.box(0, 2.65, -3.8, 11.6, 3.2, 3.6, 0x78716c); // dramatic Phaedriades cliff backdrop
      b.box(-2.8, 5.85, -4.2, 5.2, 2.2, 2.6, 0x94a3b8);
      b.box(3.2, 5.85, -4.2, 4.8, 2.6, 2.6, 0xa8a29e);
      // Upper Sanctuary Terrace & Six Standing Doric Columns of Temple of Apollo
      b.box(-1.8, 2.65, -0.4, 5.6, 0.75, 3.4, 0xd6d3d1);
      for (let i = 0; i < 6; i++) {
        const cx = -3.8 + i * 0.8;
        const ch = i === 2 || i === 3 ? 2.7 : 2.1;
        b.box(cx, 3.4, 0.6, 0.36, ch, 0.36, 0xf5f5f4);
      }
      b.box(-2.2, 6.1, 0.6, 1.9, 0.42, 0.55, 0xe7e5e4); // surviving architrave beam
      // Iconic Circular Marble Tholos of Athena Pronaia on right lower terrace!
      b.box(3.4, 0.55, 2.2, 3.4, 0.6, 3.4, 0xe7e5e4);
      for (const [ox, oz] of [[2.3, 2.2], [4.5, 2.2], [3.4, 1.1], [3.4, 3.3], [2.6, 1.4], [4.2, 1.4], [2.6, 3.0], [4.2, 3.0]]) {
        b.box(ox, 1.15, oz, 0.28, 2.3, 0.28, 0xffffff);
      }
      b.box(3.4, 3.45, 2.2, 2.6, 0.38, 2.6, 0xf5f5f4); // circular marble entablature ring
      // Slender Greek cypresses & silver olive trees along the Sacred Way
      for (const [tx, ty, tz] of [[-5.0, 0.55, 2.4], [-3.8, 0.55, 3.6], [0.6, 0.55, 3.4], [5.2, 0.55, -0.6]]) {
        b.box(tx, ty, tz, 0.55, 2.4, 0.55, 0x166534);
        b.box(tx, ty + 2.4, tz, 0.3, 0.9, 0.3, 0x14532d);
      }
      return true;
    }

    case 'gr3rhodes': {
      // Cobblestone medieval Old Town plaza
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xa8a29e);
      b.box(0, 0.55, 4.2, 3.4, 0.16, 3.0, 0x78716c); // Street of the Knights cobbles
      // Massive honey-sandstone medieval Palace of the Grand Master citadel!
      b.box(0, 0.55, -0.6, 9.6, 3.6, 6.8, 0xd6b07c);
      b.box(0, 4.15, -0.6, 9.8, 0.55, 7.0, 0xc29861);
      // Crenellated Gothic roof merlons around the palace perimeter
      for (let mx = -4.4; mx <= 4.4; mx += 1.1) {
        b.box(mx, 4.7, 2.75, 0.55, 0.5, 0.35, 0xe5c596);
        b.box(mx, 4.7, -3.95, 0.55, 0.5, 0.35, 0xe5c596);
      }
      // Inner arcaded courtyard cut-in & warm terracotta knight halls
      b.box(0, 4.25, -0.8, 5.4, 0.45, 3.6, 0x92400e);
      b.box(0, 4.7, -2.8, 6.4, 1.35, 1.8, 0xdfb985);
      b.box(0, 6.05, -2.8, 6.6, 0.55, 2.0, 0xb45309); // terracotta roof
      // Iconic Twin Semicircular Fortress Gate Drum Towers framing the Gothic portal!
      for (const tx of [-1.75, 1.75]) {
        b.box(tx, 0.55, 3.0, 2.2, 5.2, 2.2, 0xcba16b);
        b.box(tx, 5.75, 3.0, 2.45, 0.55, 2.45, 0xdfb985);
        b.box(tx, 6.3, 3.0, 0.5, 0.45, 0.5, 0xe8c99c);
      }
      // Arched medieval portal & Knight Hospitaller crimson-cross banners
      b.box(0, 0.55, 2.85, 1.45, 2.2, 0.7, 0x292524);
      b.box(0, 2.75, 2.85, 1.7, 0.65, 0.75, 0xb88b52);
      for (const bx of [-1.75, 1.75]) {
        b.box(bx, 3.1, 4.15, 0.55, 1.35, 0.12, 0xdc2626);
        b.box(bx, 3.65, 4.2, 0.4, 0.14, 0.08, 0xffffff);
        b.box(bx, 3.55, 4.2, 0.14, 0.45, 0.08, 0xffffff);
      }
      return true;
    }

    case 'gr3corfu': {
      // Emerald-turquoise Ionian Sea & Contrafossa saltwater moat
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0.8, 0.48, 0.6, 9.6, 0.16, 8.8, 0x06b6d4);
      // Left-center: Twin-peaked green promontory of Corfu's Venetian Old Fortress
      b.box(-2.4, 0.55, -0.8, 6.2, 1.9, 6.8, 0x3f6212);
      b.box(-2.6, 2.45, -1.2, 4.8, 2.0, 4.8, 0x9c8b72); // Venetian limestone bastion walls
      b.box(-3.6, 4.45, -1.8, 2.2, 2.2, 2.4, 0x78716c); // Castel a Terra summit peak
      // Iconic white hillside Lighthouse atop the Old Fortress
      b.box(-3.6, 6.65, -1.8, 0.9, 2.1, 0.9, 0xf8fafc);
      b.box(-3.6, 8.75, -1.8, 0.65, 0.55, 0.65, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.75 });
      // White Doric-columned Church of St. George on lower rampart + bridge over moat
      b.box(-0.9, 2.45, 1.6, 2.1, 1.5, 1.6, 0xfafaf9);
      b.box(-0.9, 3.95, 1.6, 2.3, 0.45, 1.8, 0xb45309);
      b.box(-5.6, 0.9, 1.6, 1.6, 0.3, 0.9, 0xd6d3d1); // Contrafossa stone bridge
      // Right: Sculpted layered ochre marlstone sea arch of Canal d'Amour!
      b.box(3.4, 0.55, 2.6, 1.6, 2.6, 2.4, 0xdfb985);
      b.box(5.0, 0.55, -0.6, 1.8, 2.8, 2.8, 0xd4a971);
      b.box(4.2, 2.4, 1.0, 1.8, 0.95, 3.6, 0xebd0a3); // iconic swimming sea arch bridge!
      b.box(4.2, 3.35, 1.0, 1.4, 0.35, 3.2, 0x65a30d); // Mediterranean scrub atop cliffs
      return true;
    }

    case 'gr3sarakiniko': {
      // Deep cobalt Aegean sea & glowing turquoise Sarakiniko inlet fjord
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0.6, 0.48, 1.6, 5.2, 0.18, 6.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.3 });
      // Sweeping moon-white wind-sculpted volcanic tuff terraces (left & back)
      b.box(-3.6, 0.55, -0.6, 5.2, 2.2, 9.6, 0xf8fafc);
      b.box(-4.0, 2.75, -1.6, 4.2, 1.9, 7.2, 0xffffff);
      b.box(-4.3, 4.65, -2.6, 3.0, 1.4, 4.4, 0xf1f5f9);
      b.box(1.4, 0.55, -3.8, 7.6, 2.4, 3.2, 0xffffff);
      b.box(2.0, 2.95, -4.1, 6.0, 1.7, 2.4, 0xf8fafc);
      // Iconic Smooth Chalk-White Natural Sea Arch bridging over the turquoise cove!
      b.box(4.2, 0.55, 0.2, 2.4, 3.4, 2.8, 0xffffff);
      b.box(3.8, 0.55, 3.9, 2.2, 3.1, 2.2, 0xf8fafc);
      b.box(4.0, 3.2, 2.1, 2.1, 1.15, 4.2, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.12 }); // cliff-jumping stone arch span!
      // Smooth curved lunar wave ledges & sunbathers' white rock shelf
      b.box(-1.6, 0.55, 3.4, 2.6, 1.1, 2.4, 0xf1f5f9);
      b.box(-2.4, 1.65, 2.8, 1.8, 0.9, 2.0, 0xffffff);
      // Tiny moored Aegean wooden boat floating in the crystal fjord
      b.box(0.8, 0.68, 2.6, 0.75, 0.32, 1.5, 0xffffff);
      b.box(0.8, 0.85, 2.6, 0.65, 0.12, 1.3, 0x0284c7);
      return true;
    }

    case 'gr3elafonisi': {
      // Crystal translucent Crete turquoise lagoon shallows
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4);
      b.box(0, 0.48, 0, 10.6, 0.16, 9.2, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.25 });
      // Signature Rose-Pink Crushed Shell Sandbar connecting mainland to islet!
      b.box(-3.6, 0.55, 3.2, 5.2, 0.38, 3.2, 0xfef3c7);
      b.box(-3.2, 0.64, 2.2, 4.8, 0.25, 1.5, 0xf9a8d4, { emissive: 0xf472b6, emissiveIntensity: 0.2 }); // glowing pink wet shoreline!
      b.box(0.2, 0.58, 0.6, 4.2, 0.24, 1.9, 0xfbcfe8); // wading rose-sand spit
      b.box(1.4, 0.62, -0.6, 3.2, 0.28, 2.1, 0xf9a8d4, { emissive: 0xf472b6, emissiveIntensity: 0.18 });
      // Wild cedar-dotted rocky Elafonisi islet at upper right
      b.box(3.6, 0.55, -2.6, 4.4, 1.35, 3.8, 0xe7d9be);
      b.box(3.8, 1.9, -2.8, 3.0, 1.0, 2.6, 0xd6d3d1);
      for (const [cx, cz] of [[2.8, -2.2], [4.4, -3.1], [3.6, -1.7]]) {
        b.box(cx, 2.4, cz, 0.95, 0.85, 0.95, 0x15803d); // protected coastal junipers
      }
      // Subtle thatched Cretan beach umbrellas along the golden-pink dune
      for (const [ux, uz] of [[-4.6, 3.6], [-2.8, 3.8], [-1.2, 3.2]]) {
        b.box(ux, 0.9, uz, 0.14, 1.0, 0.14, 0x92400e);
        b.box(ux, 1.85, uz, 1.05, 0.28, 1.05, 0xfde68a);
      }
      return true;
    }

    case 'gr3samaria': {
      // Riverbed limestone gorge floor & rushing turquoise Tarraios mountain brook
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x94a3b8);
      b.box(0, 0.52, 0, 2.4, 0.2, 11.4, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.22 });
      // Towering sheer white-grey limestone walls squeezing into the legendary IRON GATES ("Portes")!
      // Left massive canyon wall
      b.box(-4.2, 0.55, 0, 4.4, 4.2, 11.0, 0xe2e8f0);
      b.box(-3.8, 4.75, -0.5, 4.8, 3.4, 9.8, 0xf1f5f9);
      b.box(-3.2, 8.15, -1.2, 4.2, 2.2, 7.6, 0xf8fafc); // leaning inward at the Iron Gates!
      // Right massive canyon wall
      b.box(4.2, 0.55, 0, 4.4, 4.4, 11.0, 0xd6d3d1);
      b.box(3.8, 4.95, -0.5, 4.8, 3.3, 9.8, 0xe7e5e4);
      b.box(3.2, 8.25, -1.2, 4.2, 2.2, 7.6, 0xf5f5f4);
      // Rustic timber hiker footbridge crossing the mountain stream
      b.box(0, 0.95, 2.6, 3.4, 0.26, 1.0, 0x92400e);
      b.box(0, 1.45, 2.15, 3.4, 0.16, 0.14, 0x78350f);
      b.box(0, 1.45, 3.05, 3.4, 0.16, 0.14, 0x78350f);
      // Wild Calabrian pines & cypresses clinging to canyon ledges
      for (const [px, py, pz] of [[-2.0, 4.75, 3.4], [2.2, 4.95, 3.8], [-2.4, 8.15, 1.8], [2.5, 8.25, -3.5]]) {
        b.box(px, py, pz, 0.7, 1.7, 0.7, 0x15803d);
        b.box(px, py + 1.7, pz, 0.4, 0.7, 0.4, 0x166534);
      }
      // Elusive Cretan kri-kri wild goat standing on a sunny limestone ledge!
      b.box(2.1, 4.95, 1.8, 0.75, 0.55, 0.35, 0xb45309);
      b.box(1.7, 5.45, 1.8, 0.3, 0.35, 0.25, 0x78350f); // swept-back horns
      return true;
    }

    case 'gr3epidaurus': {
      // Pine-cloaked Peloponnese hillside base
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x3f6212);
      // Iconic concentric semicircular limestone Cavea tiers rising into the hill!
      const tierCount = 7;
      for (let t = 0; t < tierCount; t++) {
        const radius = 2.6 + t * 0.58;
        const y = 0.55 + t * 0.62;
        const segs = 9 + t * 2;
        for (let s = 0; s <= segs; s++) {
          const angle = Math.PI + (s / segs) * Math.PI; // semicircular fan behind orchestra
          const px = Math.cos(angle) * radius;
          const pz = 2.4 + Math.sin(angle) * radius;
          const col = t % 2 === 0 ? 0xe7e5e4 : 0xd6d3d1;
          b.box(px, y, pz, 0.85, 0.65, 0.75, col);
        }
      }
      // Central sacred circular Orchestra performance ring & marble thymele altar stone
      b.box(0, 0.55, 2.4, 3.6, 0.24, 3.6, 0xf5f0e6);
      b.box(0, 0.65, 2.4, 2.6, 0.2, 2.6, 0xeadbc8);
      b.box(0, 0.85, 2.4, 0.42, 0.35, 0.42, 0xffffff, { emissive: 0xfef3c7, emissiveIntensity: 0.25 }); // acoustic sweet-spot stone
      // Low stone skene stage foundations framing front
      b.box(0, 0.55, 4.7, 5.2, 0.55, 0.9, 0xd6d3d1);
      // Dark Peloponnese cypresses crowning the upper amphitheater rim
      for (const [tx, ty, tz] of [[-5.2, 3.6, -2.4], [-3.0, 4.6, -4.4], [0.0, 4.9, -4.8], [3.0, 4.6, -4.4], [5.2, 3.6, -2.4]]) {
        b.box(tx, ty, tz, 0.7, 2.2, 0.7, 0x14532d);
        b.box(tx, ty + 2.2, tz, 0.4, 0.85, 0.4, 0x166534);
      }
      return true;
    }

    case 'gr3mycenae': {
      // Rugged Argolid hilltop acropolis ground
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xb8a384);
      // Massive Cyclopean unmortared boulder bastion walls flanking the entrance corridor!
      b.box(-4.3, 0.55, 0.6, 3.8, 4.6, 8.2, 0x9c8f7d);
      b.box(4.3, 0.55, 0.6, 3.8, 4.8, 8.2, 0x8f8271);
      // Megalithic boulder texture blocks along bastion faces
      for (const [bx, by, bz] of [[-2.35, 1.4, 3.2], [-2.35, 3.2, 2.4], [2.35, 1.8, 3.4], [2.35, 3.5, 2.2]]) {
        b.box(bx, by, bz, 0.55, 1.35, 1.8, 0xb0a390);
      }
      // Monumental Lion Gate posts & 20-ton cyclopean lintel slab!
      b.box(-1.6, 0.55, -0.4, 1.25, 3.6, 1.5, 0xa89b88);
      b.box(1.6, 0.55, -0.4, 1.25, 3.6, 1.5, 0xa89b88);
      b.box(0, 4.15, -0.4, 4.8, 1.05, 1.75, 0xc7bba8); // colossal 20-ton stone lintel!
      // Triangular relieving tympanum with the iconic HERALDIC GOLDEN LIONESSES relief!
      b.box(0, 5.2, -0.5, 3.4, 1.1, 0.9, 0xd6cbb8);
      b.box(0, 6.3, -0.5, 2.2, 1.0, 0.85, 0xd6cbb8);
      b.box(0, 7.3, -0.5, 1.0, 0.7, 0.8, 0xd6cbb8);
      // Central sacred Minoan column & twin rearing golden lionesses
      b.box(0, 5.2, 0.02, 0.36, 2.1, 0.25, 0xb45309);
      b.box(-0.75, 5.3, 0.04, 0.72, 1.45, 0.28, 0xeab308, { emissive: 0xca8a04, emissiveIntensity: 0.22 });
      b.box(0.75, 5.3, 0.04, 0.72, 1.45, 0.28, 0xeab308, { emissive: 0xca8a04, emissiveIntensity: 0.22 });
      // Stone ramp approaching the gate & Grave Circle A stones behind
      b.box(0, 0.55, 2.8, 2.6, 0.3, 4.8, 0xc4b59f);
      b.box(0, 0.55, -3.6, 3.8, 0.6, 3.2, 0xa89b88);
      return true;
    }

    case 'gr3nafplio': {
      // Glittering blue Argolic Gulf harbor waters
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.48, 0.8, 11.2, 0.14, 9.6, 0x0ea5e9);
      // Foreground Left: Iconic floating Venetian BOURTZI WATER CASTLE on its tiny rocky islet!
      b.box(-3.2, 0.55, 2.2, 4.2, 0.65, 3.4, 0x78716c);
      b.box(-3.2, 1.2, 2.2, 3.2, 1.45, 2.4, 0xe5d3b3); // fortified Venetian stone castle
      b.box(-3.5, 2.65, 2.2, 1.45, 1.45, 1.45, 0xd6be96); // central octagonal keep
      b.box(-3.5, 4.1, 2.2, 1.6, 0.45, 1.6, 0xb45309); // warm terracotta hipped roof
      b.box(-2.0, 1.2, 2.2, 1.1, 1.1, 1.2, 0xdcc6a0); // eastern gun battery
      // Dramatic Right Cliff: 216-meter PALAMIDI CITADEL & legendary 999-step zigzag staircase!
      b.box(3.4, 0.55, -1.6, 5.6, 3.6, 6.8, 0x78716c);
      b.box(3.6, 4.15, -2.0, 4.8, 2.8, 5.4, 0x57534e);
      // Terracotta Old Town roofs tucked at cliff base
      for (const [hx, hz] of [[1.4, 2.4], [2.8, 2.6], [4.2, 2.3]]) {
        b.box(hx, 0.55, hz, 1.1, 1.1, 1.1, 0xfaf5eb);
        b.box(hx, 1.65, hz, 1.2, 0.4, 1.2, 0xc2410c);
      }
      // Hilltop Venetian stone bastions of Palamidi Fortress
      b.box(3.6, 6.95, -2.0, 4.4, 1.8, 4.4, 0xd6be96);
      b.box(2.2, 6.95, -0.4, 1.4, 2.2, 1.4, 0xe5d3b3);
      b.box(5.0, 6.95, -3.4, 1.4, 2.2, 1.4, 0xe5d3b3);
      // Iconic zigzagging 999-step white stone staircase climbing the rock face!
      for (let s = 0; s < 5; s++) {
        const sx = 2.0 + (s % 2 === 0 ? -0.6 : 0.6);
        b.box(sx, 1.9 + s * 1.0, 1.3 - s * 0.35, 1.9, 0.25, 0.4, 0xf5f5f4);
      }
      return true;
    }

    case 'gr3whitetower': {
      // Thermaic Gulf blue seafront & sunlit marble promenade plaza
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.55, -1.6, 12.6, 0.65, 8.2, 0xe7e5e4);
      b.box(0, 1.1, 2.4, 12.6, 0.22, 0.65, 0xf5f5f4); // waterfront quay wall
      // THESSALONIKI'S ICONIC CYLINDRICAL WHITE TOWER (multi-layer octagonal cylinder)
      const cylCols = [0xf5efe2, 0xede4d3, 0xf5efe2];
      for (let tier = 0; tier < 3; tier++) {
        const y = 1.2 + tier * 2.1;
        b.box(0, y, -1.0, 4.4, 2.1, 3.6, cylCols[tier]);
        b.box(0, y, -1.0, 3.6, 2.1, 4.4, cylCols[tier]);
        // Dark arched stone artillery embrasures
        for (const [wx, wz] of [[0, 1.22], [0, -3.22], [2.22, -1.0], [-2.22, -1.0]]) {
          b.box(wx, y + 0.85, wz, 0.45, 0.72, 0.16, 0x292524);
        }
      }
      // Wrap-around crenellated upper gallery & panoramic rooftop parapet
      b.box(0, 7.5, -1.0, 4.8, 0.55, 4.0, 0xe2d5be);
      b.box(0, 7.5, -1.0, 4.0, 0.55, 4.8, 0xe2d5be);
      // Iconic smaller cylindrical rooftop turret crowning the White Tower
      b.box(0, 8.05, -1.0, 2.4, 1.9, 2.0, 0xf5efe2);
      b.box(0, 8.05, -1.0, 2.0, 1.9, 2.4, 0xf5efe2);
      b.box(0, 9.95, -1.0, 2.5, 0.35, 2.5, 0xd6c7ae);
      // Greek flag flying atop the rooftop turret
      b.box(0, 10.3, -1.0, 0.12, 1.6, 0.12, 0xf8fafc);
      b.box(0.55, 11.15, -1.0, 1.0, 0.6, 0.1, 0x2563eb);
      b.box(0.55, 11.4, -1.0, 1.0, 0.14, 0.12, 0xffffff);
      // Waterfront promenade palms & moored Aegean wooden yacht
      for (const px of [-4.6, 4.6]) {
        b.box(px, 1.2, 1.1, 0.35, 2.2, 0.35, 0x78350f);
        b.box(px, 3.4, 1.1, 1.5, 0.5, 1.5, 0x15803d);
      }
      b.box(3.4, 0.62, 4.1, 1.9, 0.42, 0.85, 0xffffff);
      b.box(3.4, 1.04, 4.1, 0.12, 1.8, 0.12, 0x94a3b8);
      return true;
    }

    case 'gr3symi': {
      // Calm mirror-blue horseshoe Gialos Harbor
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.48, 2.2, 8.8, 0.16, 6.2, 0x38bdf8);
      // Steep amphitheater limestone slopes wrapping around the bay
      b.box(0, 0.55, -2.6, 12.6, 1.9, 6.0, 0xd6c7b2);
      b.box(0, 2.45, -3.6, 12.2, 2.2, 4.0, 0xc7b8a3);
      b.box(-4.8, 0.55, 1.2, 3.0, 1.2, 6.2, 0xd6c7b2);
      b.box(4.8, 0.55, 1.2, 3.0, 1.2, 6.2, 0xd6c7b2);
      // Iconic Cascading Pastel Neoclassical Townhouses of Symi!
      const mansions: [number, number, number, number][] = [
        [-4.2, 2.45, -1.0, 0xfbbf24], // warm ochre
        [-2.1, 2.45, -1.2, 0xfb923c], // apricot peach
        [0.0, 2.45, -1.3, 0xfda4af],  // pastel rose
        [2.1, 2.45, -1.2, 0xfde68a],  // cream saffron
        [4.2, 2.45, -1.0, 0x93c5fd],  // powder sky blue
        [-3.4, 4.65, -3.4, 0xf97316], // terracotta
        [-1.1, 4.65, -3.6, 0xfef3c7], // sunlit ivory
        [1.3, 4.65, -3.6, 0xfbbf24],  // golden ochre
        [3.6, 4.65, -3.4, 0xfb7185],  // coral rose
      ];
      for (const [mx, my, mz, col] of mansions) {
        b.box(mx, my, mz, 1.8, 1.85, 1.7, col);
        b.box(mx, my + 1.85, mz, 1.95, 0.55, 1.85, 0xb45309); // terracotta gable roof
        // Crisp white neoclassical pediment & dark shutters
        b.box(mx - 0.42, my + 0.9, mz + 0.88, 0.35, 0.55, 0.1, 0x1e3a8a);
        b.box(mx + 0.42, my + 0.9, mz + 0.88, 0.35, 0.55, 0.1, 0x1e3a8a);
      }
      // Iconic 1881 Gialos Waterfront Stone Clock Tower on left quay
      b.box(-4.6, 1.75, 2.8, 1.1, 3.2, 1.1, 0xf5f5f4);
      b.box(-4.6, 4.95, 2.8, 0.85, 0.8, 0.85, 0xe7e5e4);
      b.box(-4.6, 4.1, 3.38, 0.55, 0.55, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Tiny colorful fishing boats bobbing in the harbor
      for (const [bx, bz, bcol] of [[-1.6, 3.2, 0xffffff], [1.4, 2.5, 0xef4444], [0.2, 4.3, 0xfacc15]]) {
        b.box(bx, 0.62, bz, 0.75, 0.3, 1.4, bcol);
      }
      return true;
    }

    case 'gr3melissani': {
      // Glowing electric-turquoise subterranean Melissani Cave Lake!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.48, 0.2, 8.8, 0.22, 8.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      b.box(0, 0.58, 0.2, 4.8, 0.18, 4.8, 0x67e8f9, { emissive: 0x38bdf8, emissiveIntensity: 0.65 }); // blinding sunlit center pool!
      // Surrounding limestone cavern walls & collapsed open-sky skylight ring
      b.box(-4.6, 0.55, 0, 3.4, 5.2, 11.2, 0xa8a29e);
      b.box(4.6, 0.55, 0, 3.4, 5.2, 11.2, 0x9c948c);
      b.box(0, 0.55, -4.4, 9.6, 5.4, 2.8, 0x8f877f);
      // Overhanging limestone roof rim framing the open sky hole
      b.box(-3.2, 5.75, -0.4, 4.6, 1.15, 9.6, 0xb8b0a6);
      b.box(3.2, 5.75, -0.4, 4.6, 1.15, 9.6, 0xb8b0a6);
      b.box(0, 5.75, -3.8, 5.4, 1.2, 3.2, 0xc7bfb5);
      // Lush Kefalonia olive trees & green scrub crowning the open cave rim
      for (const [tx, tz] of [[-4.2, -2.6], [-3.6, 2.4], [4.1, -2.4], [3.8, 2.6], [0, -4.4]]) {
        b.box(tx, 6.9, tz, 1.7, 1.15, 1.7, 0x3f6212);
        b.box(tx, 7.8, tz, 1.1, 0.65, 1.1, 0x65a30d);
      }
      // Hanging cave stalactites inside the shadowy walls
      for (const [sx, sz] of [[-2.4, -2.4], [2.4, -2.2], [-2.5, 2.2], [2.5, 2.4]]) {
        b.box(sx, 4.1, sz, 0.45, 1.7, 0.45, 0xd6cbb8);
      }
      // Vertical golden Mediterranean sunbeam shaft piercing down onto a wooden rowboat!
      b.box(0, 1.4, 0.2, 2.2, 6.8, 2.2, 0xfef9c3, { emissive: 0xfde047, emissiveIntensity: 0.4, opacity: 0.24 });
      b.box(0.2, 0.72, 0.6, 0.85, 0.36, 1.9, 0x92400e); // wooden rowboat appearing to float in air!
      b.box(0.2, 1.08, 0.4, 0.38, 0.55, 0.38, 0xf8fafc); // oarsman
      return true;
    }

    case 'gr3olympia': {
      // Shaded Peloponnese olive-and-pine sanctuary grove
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x65a30d);
      // Left: Monumental Temple of Zeus stylobate & Doric colonnade ruins
      b.box(-2.8, 0.55, -1.2, 5.4, 0.85, 6.6, 0xd6d3d1);
      for (const [cx, cz, ch] of [[-4.8, 1.4, 3.2], [-4.8, -0.4, 3.2], [-4.8, -2.2, 2.5], [-4.8, -3.8, 3.2], [-0.8, 1.4, 2.9], [-0.8, -2.2, 2.2]]) {
        b.box(cx, 1.4, cz, 0.52, ch, 0.52, 0xe7e5e4);
      }
      b.box(-4.8, 4.6, 0.5, 0.72, 0.45, 2.6, 0xf5f5f4); // surviving Doric entablature
      // Glowing golden Olympic Flame Altar before the sanctuary!
      b.box(-2.8, 0.55, 3.6, 1.5, 0.85, 1.5, 0xf5f5f4);
      b.box(-2.8, 1.4, 3.6, 0.75, 0.45, 0.75, 0xd97706);
      b.box(-2.8, 1.85, 3.6, 0.5, 0.95, 0.5, 0xfacc15, { emissive: 0xf97316, emissiveIntensity: 0.85 });
      // Right: Iconic Vaulted Stone Krypte Tunnel opening onto the 192m Ancient Olympic Stadium!
      b.box(3.4, 0.55, 0.2, 4.2, 0.25, 9.6, 0xd9b382); // ochre earth running track
      b.box(3.4, 0.8, 3.6, 3.8, 0.14, 0.35, 0xffffff); // marble starting blocks (balbis)
      // Grassy spectator embankments flanking track
      b.box(5.7, 0.55, 0.2, 1.4, 1.35, 9.6, 0x4d7c0f);
      // Vaulted stone Krypte archway entering the stadium
      b.box(1.1, 0.55, 0.2, 0.9, 2.1, 2.4, 0xd6c7ae);
      b.box(1.1, 2.65, 0.2, 1.2, 0.65, 2.6, 0xe7d9be);
      b.box(1.1, 0.75, 0.2, 0.95, 1.5, 1.2, 0x292524); // vaulted passage
      // Mediterranean pines & olive trees
      for (const [tx, tz] of [[-5.2, 4.2], [0.8, -4.4], [5.4, -4.2]]) {
        b.box(tx, 0.55, tz, 0.4, 1.9, 0.4, 0x78350f);
        b.box(tx, 2.45, tz, 1.7, 1.0, 1.7, 0x15803d);
      }
      return true;
    }

    // ==========================================
    // 🇿🇦 SOUTH AFRICA (+13)
    // ==========================================
    case 'za3tsitsikamma': {
      // Surging dark Indian Ocean waves & foaming Storms River mouth gorge
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.48, 2.8, 5.2, 0.22, 5.2, 0xe0f2fe); // crashing white coastal surf foam
      b.box(0, 0.48, -2.4, 4.2, 0.18, 5.6, 0x0f766e); // deep amber-teal river mouth
      // Sheer dark-slate canyon cliffs draped in lush emerald Outeniqua coastal forest!
      b.box(-4.4, 0.55, 0, 4.0, 3.8, 10.8, 0x334155);
      b.box(-4.6, 4.35, -0.6, 3.4, 1.6, 9.2, 0x15803d); // emerald yellowwood canopy
      b.box(4.4, 0.55, 0, 4.0, 3.6, 10.8, 0x475569);
      b.box(4.6, 4.15, -0.6, 3.4, 1.5, 9.2, 0x166534);
      // Tall ancient Outeniqua yellowwood trees atop both cliffs
      for (const [tx, ty, tz] of [[-4.8, 5.95, -2.8], [-4.2, 5.95, 2.2], [4.8, 5.65, -2.6], [4.3, 5.65, 2.6]]) {
        b.box(tx, ty, tz, 1.7, 1.4, 1.7, 0x14532d);
        b.box(tx, ty + 1.4, tz, 1.1, 0.85, 1.1, 0x22c55e);
      }
      // ICONIC 77m SWAYING STORMS RIVER SUSPENSION FOOTBRIDGE spanning the chasm!
      for (const tx of [-2.55, 2.55]) {
        b.box(tx, 4.1, -0.45, 0.3, 2.6, 0.3, 0x94a3b8); // steel suspension pylons
        b.box(tx, 4.1, 0.45, 0.3, 2.6, 0.3, 0x94a3b8);
        b.box(tx, 6.45, 0, 0.35, 0.25, 1.2, 0xcbd5e1);
      }
      // Gracefully dipping timber plank walkway & catenary cables
      for (let i = -3; i <= 3; i++) {
        const bx = i * 0.78;
        const dip = 0.45 * (1 - (i * i) / 9);
        b.box(bx, 3.55 - dip, 0, 0.76, 0.22, 0.95, 0xb45309); // timber planks
        const cabY = 5.05 + (i * i) * 0.16;
        b.box(bx, cabY, -0.48, 0.78, 0.14, 0.1, 0xe2e8f0);
        b.box(bx, cabY, 0.48, 0.78, 0.14, 0.1, 0xe2e8f0);
      }
      return true;
    }

    case 'za3hermanus': {
      // Deep cobalt-turquoise Walker Bay swells
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(1.8, 0.48, 1.0, 8.6, 0.16, 9.2, 0x0284c7);
      // Rugged sandstone cliffs & winding Hermanus Cliff Path on left/back
      b.box(-4.2, 0.55, -0.6, 4.4, 2.8, 10.2, 0x78716c);
      b.box(-4.4, 3.35, -1.2, 3.8, 1.1, 8.8, 0x4d7c0f); // lush Cape fynbos plateau
      b.box(-2.4, 3.35, 0.4, 1.0, 0.25, 7.6, 0xe7d9be); // famous 12km Cliff Path trail!
      // Blooming bright pink King Protea fynbos bushes & wooden lookout bench
      for (const [px, pz] of [[-4.2, 2.2], [-3.8, -1.4], [-4.8, -3.6]]) {
        b.box(px, 4.45, pz, 0.75, 0.65, 0.75, 0xec4899, { emissive: 0xdb2777, emissiveIntensity: 0.2 });
      }
      b.box(-2.3, 3.6, 1.6, 0.45, 0.55, 1.2, 0x92400e); // cliffside whale bench
      // MAGNIFICENT BREACHING SOUTHERN RIGHT WHALE & TAIL FLUKE IN WALKER BAY!
      b.box(2.0, 0.55, 1.4, 3.6, 0.4, 3.2, 0xe0f2fe); // foaming white splash ring!
      b.box(1.8, 0.7, 1.4, 2.4, 1.4, 1.5, 0x1e293b); // giant dark-slate whale back
      b.box(0.5, 1.15, 1.4, 1.1, 1.1, 1.3, 0x0f172a); // broad whale head
      b.box(0.3, 2.0, 1.4, 0.5, 0.25, 0.6, 0xf8fafc); // distinctive white head callosities!
      // Iconic V-shaped whale blow spout!
      b.box(0.2, 2.3, 1.1, 0.26, 1.35, 0.26, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(0.2, 2.3, 1.7, 0.26, 1.35, 0.26, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      // Second playful whale lifting its sweeping broad tail fluke above the waves!
      b.box(3.8, 0.7, -2.4, 0.75, 1.6, 0.65, 0x1e293b);
      b.box(3.8, 2.2, -2.4, 0.45, 0.65, 2.4, 0x0f172a); // wide notched tail fluke!
      return true;
    }

    case 'za3addo': {
      // Warm terracotta Eastern Cape savanna earth & shimmering Hapoor waterhole
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xc27849);
      b.box(1.6, 0.48, 1.8, 6.2, 0.22, 4.8, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.18 });
      b.box(1.6, 0.55, 1.8, 7.0, 0.12, 5.6, 0x9a5b38); // red clay mud-bath rim
      // Dense spekboom & umbrella acacia bushveld along back ridge
      for (const [bx, bz, bs] of [[-4.6, -3.4, 2.0], [-1.8, -4.0, 2.2], [2.4, -3.8, 2.4], [5.0, -2.6, 1.9]]) {
        b.box(bx, 0.55, bz, bs, 1.5, bs, 0x3f6212);
        b.box(bx, 2.05, bz, bs * 0.7, 0.75, bs * 0.7, 0x4d7c0f);
      }
      b.box(3.6, 0.55, -2.6, 0.48, 3.2, 0.48, 0x573b26); // tall acacia trunk
      b.box(3.6, 3.75, -2.6, 3.8, 0.65, 3.2, 0x3f6212); // broad flat savanna crown
      // CHARMING ADDO ELEPHANT FAMILY HERD gathering at the waterhole!
      // 1. Giant Matriarch Elephant (left-center)
      b.box(-2.4, 0.55, 0.6, 2.4, 1.9, 1.5, 0x78716c); // terracotta-dusted grey body
      b.box(-1.0, 1.3, 0.6, 1.0, 1.25, 1.15, 0x78716c); // head
      b.box(-1.3, 1.45, -0.15, 0.28, 1.15, 0.55, 0x57534e); // flapping left ear
      b.box(-1.3, 1.45, 1.35, 0.28, 1.15, 0.55, 0x57534e); // flapping right ear
      b.box(-0.35, 0.75, 0.6, 0.35, 1.25, 0.35, 0x78716c); // curved drinking trunk
      b.box(-0.55, 1.15, 0.25, 0.65, 0.2, 0.18, 0xfef9c3); // ivory tusk
      b.box(-0.55, 1.15, 0.95, 0.65, 0.2, 0.18, 0xfef9c3); // ivory tusk
      // 2. Young Elephant splashing on right
      b.box(3.4, 0.55, 2.6, 1.65, 1.35, 1.1, 0x6b6560);
      b.box(2.4, 1.05, 2.6, 0.75, 0.9, 0.85, 0x6b6560);
      b.box(2.05, 0.65, 2.6, 0.28, 0.85, 0.28, 0x6b6560);
      // 3. Tiny Baby Calf tucked beside Matriarch!
      b.box(-2.2, 0.55, 2.6, 1.1, 0.85, 0.75, 0x87807a);
      b.box(-1.55, 0.75, 2.6, 0.5, 0.55, 0.55, 0x87807a);
      return true;
    }

    case 'za3sabisands': {
      // Golden Lowveld savanna grass & pale-gold winding Sand River
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd4a95e);
      b.box(-1.8, 0.48, 2.4, 11.4, 0.18, 2.8, 0xfde68a); // golden sand river bed
      b.box(-1.8, 0.56, 2.4, 11.4, 0.14, 1.35, 0x0284c7); // flowing perennial river ribbon
      // Rounded Lowveld granite kopje boulders in back
      b.box(-4.2, 0.55, -3.2, 3.8, 2.2, 3.2, 0x78716c);
      b.box(-3.8, 2.75, -3.4, 2.4, 1.3, 2.2, 0x8c857e);
      // Iconic Flat-Topped Marula / Umbrella Acacia Tree hosting the Spotted Leopard!
      b.box(1.4, 0.55, -1.2, 0.65, 3.4, 0.65, 0x573b26);
      b.box(0.4, 3.2, -1.2, 2.2, 0.45, 0.5, 0x6b4a30); // sturdy horizontal leopard bough!
      b.box(1.4, 3.95, -1.2, 6.2, 0.9, 4.8, 0x3f6212);
      b.box(1.6, 4.85, -1.2, 4.4, 0.65, 3.4, 0x4d7c0f);
      // SPOTTED SABI SANDS LEOPARD lounging majestically along the bough!
      b.box(-0.1, 3.65, -1.2, 1.65, 0.55, 0.65, 0xf59e0b); // golden tawny body
      b.box(-1.05, 3.85, -1.2, 0.55, 0.45, 0.5, 0xfbbf24); // alert head
      b.box(0.75, 2.85, -1.2, 0.2, 1.05, 0.2, 0xd97706); // dangling spotted tail!
      for (const sx of [-0.5, 0.0, 0.45]) {
        b.box(sx, 3.85, -0.86, 0.18, 0.18, 0.08, 0x1c1917); // iconic dark rosettes
      }
      // Open-top khaki Safari Land Cruiser parked respectfully across the Sand River
      b.box(-2.8, 0.72, 4.1, 2.2, 0.85, 1.15, 0x4d7c0f);
      b.box(-2.8, 1.57, 4.1, 1.6, 0.14, 1.1, 0xfef3c7); // canvas shade canopy
      b.box(-3.6, 0.55, 4.1, 0.45, 0.45, 1.28, 0x1e293b); // wheels
      b.box(-2.0, 0.55, 4.1, 0.45, 0.45, 1.28, 0x1e293b);
      return true;
    }

    case 'za3cango': {
      // Klein Karoo ochre earth base & Swartberg limestone mountain cutaway cathedral!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x78716c);
      // Enclosing Swartberg limestone cavern vault (open cutaway front for Van Zyl's Hall!)
      b.box(-5.2, 0.55, -0.6, 2.4, 6.2, 9.6, 0x57534e);
      b.box(5.2, 0.55, -0.6, 2.4, 6.2, 9.6, 0x57534e);
      b.box(0, 0.55, -4.4, 12.6, 6.4, 2.6, 0x44403c);
      // Domed Swartberg Mountain Roof crowning the subterranean cathedral
      b.box(0, 6.75, -0.8, 12.6, 1.5, 9.8, 0x6b6560);
      b.box(0, 8.25, -1.6, 9.2, 1.6, 7.2, 0x8c7b6b);
      b.box(-1.8, 9.85, -2.2, 4.8, 1.1, 4.4, 0xa89279);
      // Warm amber cave floor & illuminated visitor walkway
      b.box(0, 0.55, 1.6, 7.6, 0.3, 6.6, 0x292524);
      b.box(0, 0.85, 2.8, 1.6, 0.2, 5.2, 0x92400e); // visitor boardwalk
      // Iconic Illuminated Dripstone Cathedral — Hanging Stalactites & Soaring Stalagmites!
      // Tall 10m "Cleopatra's Needle" central stalagmite & organ pipe columns
      b.box(-1.8, 0.85, -1.2, 1.1, 5.8, 1.1, 0xd9a05b, { emissive: 0xb45309, emissiveIntensity: 0.28 });
      b.box(2.1, 0.85, -0.8, 0.95, 5.4, 0.95, 0xe7b97d, { emissive: 0xd97706, emissiveIntensity: 0.3 });
      b.box(0.2, 0.85, -2.2, 0.85, 4.2, 0.85, 0xf3d09f, { emissive: 0xf59e0b, emissiveIntensity: 0.32 }); // Cleopatra's Needle!
      // Hanging golden-lit ceiling stalactites
      for (const [sx, sz, sl] of [[-3.1, 1.2, 2.4], [-1.0, 2.0, 1.9], [1.2, 1.8, 2.3], [3.1, 1.4, 2.6], [0.0, 0.2, 2.1], [-2.8, -2.2, 2.5]]) {
        b.box(sx, 6.75 - sl, sz, 0.52, sl, 0.52, 0xedd0a3, { emissive: 0xd97706, emissiveIntensity: 0.25 });
      }
      // Subtle warm golden spotlights lighting the cave floor
      for (const [lx, lz] of [[-1.8, 0.4], [2.1, 0.8], [0.2, -0.8]]) {
        b.box(lx, 0.88, lz, 0.45, 0.22, 0.45, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.85 });
      }
      return true;
    }

    case 'za3soweto': {
      // Highveld ochre-red earth plinth & Orlando Power Station plaza
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xb4623d);
      b.box(0, 0.55, 0.6, 10.6, 0.35, 7.6, 0x94a3b8);
      // TWIN 100m PAINTED HYPERBOLIC SOWETO COOLING TOWERS!
      const muralBands: [number, number, number][] = [
        [3.6, 1.4, 0xef4444], // vibrant crimson base mural
        [3.2, 1.4, 0xfacc15], // sunshine gold
        [2.85, 1.5, 0x2563eb], // bold cobalt blue
        [2.65, 1.5, 0x22c55e], // emerald green
        [2.8, 1.4, 0xf97316], // Soweto sunset orange
        [3.1, 1.1, 0xfef9c3], // top flared white rim
      ];
      for (const tx of [-3.1, 3.1]) {
        // Support concrete stilts at tower base
        b.box(tx, 0.9, 0, 3.2, 0.75, 3.2, 0x475569);
        let curY = 1.65;
        for (let i = 0; i < muralBands.length; i++) {
          const [w, h, col] = muralBands[i];
          // Alternate right tower palette slightly for vivid twin mural artistry!
          const bandCol = tx > 0 && i === 1 ? 0xec4899 : tx > 0 && i === 3 ? 0x06b6d4 : col;
          b.box(tx, curY, 0, w, h, w * 0.86, bandCol);
          b.box(tx, curY, 0, w * 0.86, h, w, bandCol);
          curY += h;
        }
        // Dark hollow circular cooling rim interior
        b.box(tx, curY - 0.15, 0, 2.1, 0.25, 2.1, 0x1e293b);
      }
      // Iconic High-Altitude Steel Bungee Suspension Skybridge linking the twin rims!
      b.box(0, 9.65, 0, 6.2, 0.28, 0.75, 0xf8fafc);
      b.box(0, 10.1, -0.35, 6.2, 0.14, 0.1, 0xef4444);
      b.box(0, 10.1, 0.35, 6.2, 0.14, 0.1, 0xef4444);
      // Bungee jumper cord hanging mid-air!
      b.box(0, 6.2, 0, 0.1, 3.4, 0.1, 0xfacc15);
      b.box(0, 5.8, 0, 0.36, 0.48, 0.36, 0xef4444);
      return true;
    }

    case 'za3mabhida': {
      // Durban Golden Mile beachfront & lush coastal stadium park
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      b.box(0, 0.52, 4.9, 13.0, 0.18, 2.0, 0x0284c7); // Indian Ocean surf edge
      b.box(0, 0.55, 3.6, 13.0, 0.16, 1.0, 0xfde68a); // Golden Mile sand
      // Gleaming translucent white oval stadium bowl of Moses Mabhida Stadium
      b.box(0, 0.55, -0.6, 8.6, 2.2, 6.4, 0xf1f5f9);
      b.box(0, 0.55, -0.6, 6.8, 2.2, 7.6, 0xe2e8f0);
      // Glowing stadium rim facade
      b.box(0, 2.75, -0.6, 8.9, 0.55, 6.7, 0xffffff, { emissive: 0x38bdf8, emissiveIntensity: 0.22 });
      b.box(0, 2.75, -0.6, 7.1, 0.55, 7.9, 0xffffff, { emissive: 0x38bdf8, emissiveIntensity: 0.22 });
      // Lush striped emerald FIFA World Cup soccer pitch visible inside bowl!
      b.box(0, 2.88, -0.6, 5.2, 0.2, 3.6, 0x22c55e);
      b.box(0, 2.96, -0.6, 0.14, 0.15, 3.5, 0xffffff); // halfway line
      // ICONIC 106m WHITE STEEL SPLIT Y-SHAPE SKY-ARCH vaulting over the stadium!
      const archSteps = 13;
      for (let i = 0; i <= archSteps; i++) {
        const t = i / archSteps; // 0 (left/north) to 1 (right/south split legs!)
        const ax = -4.8 + t * 9.6;
        const ay = 1.2 + Math.sin(t * Math.PI) * 7.6;
        if (t > 0.65) {
          // Dramatic South African flag Y-split legs on southern side!
          const split = (t - 0.65) * 4.4;
          b.box(ax, ay, -0.6 - split, 0.72, 0.58, 0.52, 0xffffff, { emissive: 0xf8fafc, emissiveIntensity: 0.18 });
          b.box(ax, ay, -0.6 + split, 0.72, 0.58, 0.52, 0xffffff, { emissive: 0xf8fafc, emissiveIntensity: 0.18 });
        } else {
          b.box(ax, ay, -0.6, 0.8, 0.62, 0.68, 0xffffff, { emissive: 0xf8fafc, emissiveIntensity: 0.18 });
        }
      }
      // Panoramic summit viewing platform & glowing glass SkyCar climbing the arch!
      b.box(0, 8.95, -0.6, 1.5, 0.35, 1.1, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      b.box(-2.4, 6.9, -0.6, 0.75, 0.55, 0.65, 0xef4444); // red SkyCar cabin
      return true;
    }

    case 'za3namaqualand': {
      // Sun-warmed Northern Cape semi-arid red earth & rolling spring hills
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xb86b43);
      b.box(-2.4, 0.55, -2.6, 7.6, 1.1, 5.4, 0xc97b50);
      b.box(3.4, 0.55, -3.2, 5.4, 1.7, 4.4, 0xa85d38);
      // Rounded red-granite Karoo kopje domes in back
      b.box(3.4, 2.25, -3.5, 4.0, 1.8, 3.2, 0x8c4a2e);
      b.box(3.6, 4.05, -3.7, 2.4, 1.1, 2.0, 0xa1593a);
      // BLAZING SPRING SUPERBLOOM CARPET OF ORANGE, GOLD, MAGENTA & WHITE DAISIES!
      const flowerPatches: [number, number, number, number, number][] = [
        [-3.4, 2.6, 3.6, 3.0, 0xf97316],
        [0.4, 2.8, 3.8, 3.2, 0xfb923c],
        [3.8, 2.2, 3.4, 3.4, 0xf97316],
        [-2.2, -0.6, 3.4, 2.4, 0xfacc15],
        [1.8, -0.8, 3.2, 2.4, 0xf97316],
        [-4.6, 0.2, 2.4, 2.6, 0xec4899],
        [4.4, -0.2, 2.2, 2.2, 0xa855f7],
      ];
      for (const [fx, fz, fw, fd, fcol] of flowerPatches) {
        b.box(fx, 0.55, fz, fw, 0.35, fd, fcol, { emissive: fcol, emissiveIntensity: 0.22 });
      }
      // Bright sparkling individual daisy tuft clusters popping above the carpet
      for (const [dx, dz, dcol] of [[-4.0, 3.6, 0xfef08a], [-1.2, 3.8, 0xffffff], [2.4, 3.4, 0xfacc15], [0.8, 1.2, 0xf43f5e], [-3.2, 1.0, 0xf97316]]) {
        b.box(dx, 0.9, dz, 0.65, 0.35, 0.65, dcol, { emissive: dcol, emissiveIntensity: 0.3 });
      }
      // Sculptural iconic forked Quiver Trees (Kokerboom) silhouetted against the hills!
      for (const [qx, qy, qz] of [[-2.6, 1.65, -2.2], [1.6, 1.65, -2.8]]) {
        b.box(qx, qy, qz, 0.55, 2.1, 0.55, 0xd6b888); // smooth golden bark trunk
        b.box(qx - 0.55, qy + 2.0, qz, 0.35, 1.1, 0.35, 0xd6b888);
        b.box(qx + 0.55, qy + 2.0, qz, 0.35, 1.1, 0.35, 0xd6b888);
        b.box(qx - 0.65, qy + 3.05, qz, 1.1, 0.75, 1.1, 0x4d7c0f); // spiky aloe rosette crown
        b.box(qx + 0.65, qy + 3.05, qz, 1.1, 0.75, 1.1, 0x65a30d);
      }
      return true;
    }

    case 'za3cederberg': {
      // High windswept Cederberg sandstone wilderness plateau
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xc27042);
      b.box(0, 0.55, -0.6, 11.2, 0.9, 9.2, 0xd47d4c);
      // COLOSSAL 15m BURNT-ORANGE WOLFBERG RED SANDSTONE ARCH!
      // Left massive weathered sandstone pier
      b.box(-3.6, 1.45, -0.2, 2.8, 2.6, 3.2, 0xb4532a);
      b.box(-3.4, 4.05, -0.2, 2.4, 2.4, 2.6, 0xc96234);
      // Right massive weathered sandstone pier
      b.box(3.6, 1.45, -0.2, 2.8, 2.6, 3.2, 0xb4532a);
      b.box(3.4, 4.05, -0.2, 2.4, 2.4, 2.6, 0xc96234);
      // Sweeping stratified rust-red natural rock bridge spanning high across the sky!
      b.box(-2.1, 6.05, -0.2, 2.2, 1.4, 2.2, 0xd9733f);
      b.box(2.1, 6.05, -0.2, 2.2, 1.4, 2.2, 0xd9733f);
      b.box(0, 6.75, -0.2, 5.4, 1.55, 2.1, 0xe8834b); // dramatic glowing sandstone keystone!
      b.box(0, 8.3, -0.2, 3.4, 0.65, 1.6, 0xf29963);
      // Companion sculpted Cederberg red-rock pinnacles & Wolfberg Cracks boulders
      b.box(-4.8, 1.45, 3.2, 1.6, 2.2, 1.5, 0xa84b24);
      b.box(4.6, 1.45, -3.4, 1.8, 3.0, 1.8, 0xb8562b);
      b.box(-4.4, 1.45, -3.8, 2.1, 2.4, 1.9, 0x9c421e);
      // Wild rooibos & mountain fynbos bushes clinging to the plateau
      for (const [fx, fz] of [[-1.6, 3.4], [2.4, 3.6], [0.2, -3.2], [-3.2, 2.2]]) {
        b.box(fx, 1.45, fz, 1.0, 0.65, 1.0, 0x4d7c0f);
      }
      return true;
    }

    case 'za3isimangaliso': {
      // Split subtropical ecosystem: Left = Lake St. Lucia Hippo Estuary, Right = Golden Dunes & Indian Ocean!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0f766e); // warm teal Lake St. Lucia estuary
      b.box(4.4, 0.48, 0, 4.2, 0.2, 11.6, 0x0284c7); // turquoise Indian Ocean on right
      // Towering vegetated 180m coastal sand dune ridge dividing estuary from sea!
      b.box(1.4, 0.55, 0, 2.8, 2.2, 11.2, 0xead09e);
      b.box(1.2, 2.75, -0.6, 2.4, 1.4, 9.6, 0x15803d); // lush coastal dune forest canopy
      b.box(3.1, 0.55, 0, 1.6, 0.35, 11.2, 0xfde68a); // golden sea-turtle nesting beach!
      // Glossy green mangrove islands on left estuary bank
      for (const [mx, mz] of [[-4.8, -3.2], [-4.6, 1.8], [-2.2, -4.0]]) {
        b.box(mx, 0.55, mz, 2.2, 0.8, 2.2, 0x573b26); // mangrove roots
        b.box(mx, 1.35, mz, 2.6, 1.3, 2.6, 0x166534); // glossy green foliage
      }
      // CHARMING POD OF SUBMERGED ST. LUCIA HIPPOPOTAMUSES!
      for (const [hx, hz, hs] of [[-2.0, 1.6, 1.0], [-3.4, -0.6, 0.85], [-1.0, -1.6, 0.72]]) {
        b.box(hx, 0.55, hz, 1.6 * hs, 0.72 * hs, 1.15 * hs, 0x64748b); // rounded hippo back
        b.box(hx + 0.85 * hs, 0.65, hz, 0.8 * hs, 0.62 * hs, 0.85 * hs, 0x475569); // chunky hippo snout
        b.box(hx + 0.65 * hs, 1.25 * hs, hz - 0.25 * hs, 0.18, 0.22, 0.18, 0x94a3b8); // tiny hippo ears
        b.box(hx + 0.65 * hs, 1.25 * hs, hz + 0.25 * hs, 0.18, 0.22, 0.18, 0x94a3b8);
      }
      // Giant leatherback sea turtle crawling up the golden Indian Ocean nesting beach!
      b.box(3.3, 0.9, 2.4, 0.95, 0.35, 1.15, 0x1e293b);
      b.box(3.3, 0.9, 1.75, 0.35, 0.25, 0.38, 0x334155); // turtle head
      return true;
    }

    case 'za3augrabies': {
      // Sun-baked amber-grey Northern Cape granite plateau sliced sharply by the 18km gorge!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1); // deep rushing canyon river floor
      // Massive twin sheer granite gneiss canyon walls framing the central chasm
      b.box(-4.2, 0.55, 0.8, 4.4, 5.2, 9.8, 0x9a7b5c);
      b.box(-4.5, 5.75, 0.4, 3.8, 1.1, 8.6, 0xb59573);
      b.box(4.2, 0.55, 0.8, 4.4, 5.2, 9.8, 0x8f7154);
      b.box(4.5, 5.75, 0.4, 3.8, 1.1, 8.6, 0xa88a6a);
      // Upper Orange River plateau ledge at back feeding the roaring 56m cataract
      b.box(0, 0.55, -3.8, 12.6, 5.2, 3.6, 0x8c6d50);
      b.box(0, 5.75, -3.8, 4.6, 0.32, 3.6, 0x0ea5e9, { emissive: 0x38bdf8, emissiveIntensity: 0.25 }); // rushing upper Orange River
      // ROARING 56m MAIN CATARACT CURTAIN & BILLOWING MIST CAULDRON!
      b.box(0, 1.0, -1.9, 3.4, 4.9, 0.65, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      b.box(-0.7, 1.1, -1.7, 0.9, 4.7, 0.4, 0xffffff, { emissive: 0xe0f2fe, emissiveIntensity: 0.55 });
      b.box(0.8, 1.1, -1.7, 0.8, 4.7, 0.4, 0xffffff, { emissive: 0xe0f2fe, emissiveIntensity: 0.55 });
      // Billowing white spray & mist clouds at the bottom of the granite abyss!
      for (const [mx, my, mz, ms] of [[0, 0.8, -0.8, 2.6], [-1.1, 1.4, -0.3, 1.5], [1.2, 1.5, -0.2, 1.6], [0, 1.9, -0.5, 1.4]]) {
        b.box(mx, my, mz, ms, 1.05, ms * 0.85, 0xf8fafc, { emissive: 0xe0f2fe, emissiveIntensity: 0.35, opacity: 0.85 });
      }
      // Cliffside wooden viewing deck cantilevered over the gorge on left
      b.box(-2.0, 6.2, 1.2, 1.8, 0.25, 2.2, 0x92400e);
      b.box(-1.2, 6.7, 1.2, 0.14, 0.55, 2.2, 0x78350f);
      return true;
    }

    case 'za3knysna': {
      // Surging Indian Ocean front & mirror-calm turquoise Knysna Lagoon behind!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.48, -3.2, 12.2, 0.2, 5.0, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.22 }); // emerald-turquoise Knysna Lagoon
      b.box(0, 0.52, 1.6, 2.8, 0.22, 4.8, 0xe0f2fe); // foaming ocean swells funneling through the Heads!
      // TOWERING TWIN EAST & WEST SANDSTONE KNYSNA HEADS PROMONTORIES!
      // West Head (left)
      b.box(-4.0, 0.55, 0.8, 4.6, 3.2, 4.6, 0x8c6e54);
      b.box(-4.3, 3.75, 0.8, 3.6, 2.2, 3.6, 0x3f6212); // lush green Garden Route headland cap
      b.box(-4.5, 5.95, 0.8, 2.2, 1.1, 2.2, 0x15803d);
      // East Head (right) with scenic white cliffside lookout cottages!
      b.box(4.0, 0.55, 0.8, 4.6, 3.4, 4.6, 0x9c7b5e);
      b.box(4.3, 3.95, 0.8, 3.6, 2.1, 3.6, 0x4d7c0f);
      b.box(3.4, 6.05, 0.2, 1.1, 0.85, 1.0, 0xf8fafc); // iconic white East Head viewpoint house
      b.box(3.4, 6.9, 0.2, 1.2, 0.35, 1.1, 0x475569);
      b.box(4.8, 6.05, 1.2, 0.95, 0.75, 0.9, 0xfef3c7);
      // Golden tidal sandbank & tiny white sailboats gliding on the calm Knysna Lagoon behind!
      b.box(-2.8, 0.55, -3.6, 3.2, 0.28, 1.6, 0xfde68a);
      for (const [sx, sz] of [[1.4, -3.4], [3.6, -4.1], [-0.4, -4.4]]) {
        b.box(sx, 0.65, sz, 0.65, 0.28, 1.25, 0xffffff);
        b.box(sx, 0.93, sz, 0.12, 1.45, 0.85, 0xffffff);
      }
      return true;
    }

    case 'za3chapmans': {
      // Deep cobalt-turquoise Atlantic swells crashing along Hout Bay cliffs
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(3.4, 0.48, 0, 5.6, 0.18, 11.2, 0x0284c7);
      b.box(1.0, 0.52, 0, 1.3, 0.2, 11.0, 0xe0f2fe); // crashing white Atlantic surf line
      // Towering sheer 593m Table Mountain Sandstone Cliff rising vertically on left!
      b.box(-3.6, 0.55, 0, 5.4, 3.4, 11.4, 0x64748b); // lower Cape granite cliff base
      b.box(-4.2, 3.95, 0, 4.2, 3.0, 11.2, 0x9c7b60); // vertical orange-grey sandstone wall
      b.box(-4.6, 6.95, -0.4, 3.4, 2.4, 9.6, 0x78716c);
      b.box(-4.8, 9.35, -0.8, 2.4, 1.1, 6.8, 0x4d7c0f); // fynbos summit ridge
      // ICONIC CLIFF-HEWN RIBBON OF CHAPMAN'S PEAK DRIVE ("CHAPPIES")!
      b.box(-0.7, 3.65, 0, 2.1, 0.42, 11.4, 0x334155); // curved coastal asphalt shelf
      b.box(-0.7, 4.05, 0, 0.14, 0.12, 11.2, 0xfacc15); // yellow road centerline
      // Iconic white concrete coastal safety bollards along the sheer drop!
      for (let bz = -4.8; bz <= 4.8; bz += 1.2) {
        b.box(0.25, 4.07, bz, 0.22, 0.42, 0.22, 0xf8fafc);
      }
      // Dramatic sculpted Overhanging Rockfall Half-Tunnel roof arching over mid-road!
      b.box(-1.1, 6.1, -0.6, 3.1, 1.35, 4.6, 0x9c7b60);
      b.box(-1.5, 7.45, -0.6, 2.6, 0.95, 4.2, 0xb08d70);
      // Tiny red convertible sports car cruising along the dramatic ocean cliff!
      b.box(-0.55, 4.12, 2.6, 0.72, 0.42, 1.45, 0xef4444);
      b.box(-0.55, 4.54, 2.4, 0.62, 0.28, 0.55, 0xbae6fd); // windshield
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
