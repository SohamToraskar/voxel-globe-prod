import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 4 — Morocco (+9), UAE (+9) & Kenya (+11) = 29 models
export function buildDeepStep4MenaAfricaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇲🇦 MOROCCO (+9)
    // ==========================================
    case 'ma4todragorge': {
      // Narrow High Atlas rose-ochre canyon floor plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd4a373);
      // Crystal turquoise spring-fed Todra River winding through the slot corridor
      b.box(-0.55, 0.45, 0, 1.5, 0.18, 11.4, 0x06b6d4, { opacity: 0.88 });
      b.box(-0.55, 0.52, -2.5, 0.55, 0.12, 2.2, 0xbae6fd);
      b.box(-0.55, 0.52, 2.4, 0.55, 0.12, 2.0, 0xbae6fd);
      // Narrow tan canyon road hugging the right stream bank
      b.box(0.8, 0.5, 0, 1.15, 0.14, 11.4, 0x78716c);
      // Sheer 300 m vertical rose-pink & salmon limestone cliffs pinching left & right
      // Left cliff massif
      b.box(-4.2, 0.55, 0, 4.4, 4.4, 11.2, 0xc26d5a);
      b.box(-4.4, 4.95, -0.3, 4.0, 3.2, 10.4, 0xd9836a);
      b.box(-4.7, 8.15, -0.8, 3.3, 1.9, 8.8, 0xe89f82);
      // Vertical fracture ribs on left wall
      for (const fz of [-3.6, -1.2, 1.4, 3.8]) {
        b.box(-1.95, 0.55, fz, 0.42, 7.6, 0.85, 0xa85544);
      }
      // Right cliff massif pinching tightly near rear
      b.box(4.2, 0.55, -0.2, 4.4, 4.2, 10.8, 0xc7745c);
      b.box(4.4, 4.75, -0.5, 4.0, 3.3, 10.0, 0xdc886c);
      b.box(4.6, 8.05, -1.0, 3.4, 2.1, 8.4, 0xebaa8a);
      for (const fz of [-3.2, -0.6, 2.0]) {
        b.box(1.95, 0.55, fz, 0.42, 7.2, 0.85, 0x9f4f3e);
      }
      // Lush Tinghir date palms emerging at the sunlit front mouth of the gorge
      for (const [px, pz, ph] of [
        [-1.65, 4.4, 1.8],
        [1.75, 4.2, 1.6],
        [-1.5, 2.6, 1.5],
      ] as [number, number, number][]) {
        b.box(px, 0.55, pz, 0.24, ph, 0.24, 0x78350f);
        b.box(px, 0.55 + ph, pz, 1.1, 0.34, 1.1, 0x15803d);
        b.box(px, 0.55 + ph + 0.25, pz, 0.65, 0.22, 0.65, 0x22c55e);
      }
      // Tiny colorful rock climbers ascending the sunlit left rose wall
      b.box(-1.85, 3.6, 1.4, 0.22, 0.34, 0.22, 0xef4444);
      b.box(-1.85, 5.2, 1.1, 0.22, 0.34, 0.22, 0xfacc15);
      return true;
    }

    case 'ma4ouzoud': {
      // Lush olive-shaded emerald valley plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x3f6212);
      // Glowing emerald-turquoise lower plunge basin
      b.box(0, 0.42, 2.2, 9.6, 0.25, 6.4, 0x0d9488, { opacity: 0.9 });
      b.box(0, 0.5, 1.2, 7.0, 0.18, 3.6, 0x14b8a6);
      // Frothy white mist rings where cascades strike the pool
      b.box(-1.6, 0.62, 0.3, 2.0, 0.3, 1.5, 0xf0f9ff, { opacity: 0.82 });
      b.box(1.5, 0.62, 0.4, 2.2, 0.32, 1.6, 0xf0f9ff, { opacity: 0.82 });
      // Three-tiered terracotta red Middle Atlas cliff amphitheater
      b.box(0, 0.55, -3.5, 12.2, 2.6, 4.4, 0xb45309); // Tier 1 base cliff
      b.box(0, 3.15, -3.9, 11.6, 2.6, 3.6, 0xc2410c); // Tier 2 middle shelf
      b.box(0, 5.75, -4.3, 10.8, 2.4, 2.8, 0xd97706); // Tier 3 upper rim
      // Framing side red-rock canyon ledges
      b.box(-5.2, 0.55, 0.6, 2.2, 3.6, 6.2, 0x9a3412);
      b.box(5.2, 0.55, 0.8, 2.2, 3.2, 5.8, 0x9a3412);
      // Three-tier shimmering silver-white cascading waterfalls
      for (const wx of [-2.4, -1.2, 1.1, 2.3]) {
        // Upper drop
        b.box(wx, 5.75, -2.85, 0.72, 2.45, 0.38, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.25 });
        // Middle drop stepping forward
        b.box(wx, 3.15, -2.05, 0.78, 2.65, 0.42, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.3 });
        // Lower plunging ribbon into pool
        b.box(wx, 0.62, -1.25, 0.84, 2.6, 0.45, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      }
      // Subtle permanent mist rainbow arching across the spray
      b.box(-1.1, 2.0, 1.3, 0.45, 0.22, 0.22, 0xf43f5e, { opacity: 0.75 });
      b.box(-0.4, 2.35, 1.3, 0.55, 0.22, 0.22, 0xfacc15, { opacity: 0.75 });
      b.box(0.35, 2.35, 1.3, 0.55, 0.22, 0.22, 0x22c55e, { opacity: 0.75 });
      b.box(1.05, 2.0, 1.3, 0.45, 0.22, 0.22, 0x38bdf8, { opacity: 0.75 });
      // Colorful painted wooden ferry boat crossing the plunge pool
      b.box(0.2, 0.65, 3.3, 1.4, 0.24, 0.85, 0xef4444);
      b.box(0.2, 0.89, 3.3, 1.15, 0.16, 0.65, 0xfacc15);
      // Olive groves & tiny Barbary macaques along the rim
      for (const [ox, oy, oz] of [
        [-4.5, 8.15, -4.2],
        [4.4, 8.15, -4.1],
        [-5.1, 4.15, 1.6],
        [5.1, 3.75, 2.0],
      ] as [number, number, number][]) {
        b.box(ox, oy, oz, 0.28, 0.85, 0.28, 0x57534e);
        b.box(ox, oy + 0.8, oz, 1.35, 0.75, 1.35, 0x4d7c0f);
      }
      b.box(4.8, 3.8, 0.2, 0.32, 0.38, 0.32, 0x92400e); // Barbary macaque perched on ledge
      return true;
    }

    case 'ma4volubilis': {
      // Sunlit fertile Meknes olive-hill plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x84cc16);
      // Paved Roman Decumanus Maximus limestone avenue
      b.box(0, 0.52, 0, 12.2, 0.18, 3.2, 0xd6d3d1);
      // Iconic 217 CE Triumphal Arch of Caracalla centered on the avenue
      // Twin massive marble piers
      b.box(-1.65, 0.68, -0.2, 1.55, 3.4, 1.85, 0xf5f5f4);
      b.box(1.65, 0.68, -0.2, 1.55, 3.4, 1.85, 0xf5f5f4);
      // Decorative engaged Corinthian pilasters on arch face
      for (const px of [-2.2, -1.1, 1.1, 2.2]) {
        b.box(px, 0.75, 0.75, 0.28, 3.1, 0.26, 0xe7e5e4);
      }
      // Arch spandrel, keystone & inscribed imperial entablature
      b.box(0, 3.45, -0.2, 2.1, 0.65, 1.85, 0xe7e5e4);
      b.box(0, 4.1, -0.2, 5.2, 1.15, 2.05, 0xfafaf9);
      b.box(0, 5.25, -0.2, 5.5, 0.32, 2.2, 0xd6d3d1);
      // Crowning bronze six-horse chariot pedestal silhouette
      b.box(0, 5.57, -0.2, 1.8, 0.5, 0.9, 0x92400e);
      b.box(0, 6.07, -0.2, 1.1, 0.55, 0.55, 0x78350f);
      // Ruined Basilica colonnade of tall Corinthian pillars behind
      b.box(-3.6, 0.55, -3.5, 4.8, 0.45, 2.6, 0xd6d3d1);
      for (let i = 0; i < 4; i++) {
        const ch = i === 1 ? 4.4 : i === 2 ? 3.8 : 2.9;
        b.box(-5.2 + i * 1.1, 1.0, -3.5, 0.42, ch, 0.42, 0xf5f5f4);
      }
      // Nesting white stork atop the tallest Basilica column
      b.box(-4.1, 5.4, -3.5, 0.65, 0.22, 0.65, 0x78350f);
      b.box(-4.1, 5.62, -3.5, 0.26, 0.42, 0.26, 0xffffff);
      // Vibrant in-situ Roman polychrome floor mosaic villa in foreground right
      b.box(2.5, 0.55, 3.4, 4.6, 0.28, 3.6, 0xe7e5e4);
      b.box(2.5, 0.8, 3.4, 3.8, 0.1, 2.8, 0x1d4ed8); // lapis border
      b.box(2.5, 0.86, 3.4, 2.8, 0.1, 2.0, 0xf59e0b); // golden ochre tesserae
      b.box(2.5, 0.92, 3.4, 1.5, 0.1, 1.1, 0xdc2626); // crimson central medallion
      b.box(2.5, 0.96, 3.4, 0.65, 0.1, 0.55, 0xfef3c7);
      // Mediterranean olive trees dotting the ancient ruins
      for (const [tx, tz] of [
        [4.8, -3.4],
        [-4.8, 3.6],
      ] as [number, number][]) {
        b.box(tx, 0.55, tz, 0.26, 0.9, 0.26, 0x78350f);
        b.box(tx, 1.35, tz, 1.3, 0.8, 1.3, 0x65a30d);
      }
      return true;
    }

    case 'ma4hassantower': {
      // Rabat marble-and-sandstone ceremonial esplanade
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe7e5e4);
      b.box(0, 0.55, 0, 11.8, 0.35, 10.6, 0xf5f5f4);
      // Towering 44 m unfinished red-sandstone Hassan Tower (square Almohad minaret)
      b.box(-1.2, 0.9, -2.0, 3.2, 8.2, 3.2, 0xc26a4a);
      // Intricate sebka carved lattice bands & recessed arched windows on all sides
      for (const wy of [2.5, 4.4, 6.3]) {
        b.box(-1.2, wy, -0.35, 0.9, 1.15, 0.18, 0x7c2d12);
        b.box(-1.2, wy, -3.65, 0.9, 1.15, 0.18, 0x7c2d12);
        b.box(0.45, wy, -2.0, 0.18, 1.15, 0.9, 0x7c2d12);
        b.box(-2.85, wy, -2.0, 0.18, 1.15, 0.9, 0x7c2d12);
      }
      // Subtle horizontal sandstone molding & flat unfinished summit parapet
      b.box(-1.2, 5.7, -2.0, 3.36, 0.24, 3.36, 0xd98462);
      b.box(-1.2, 9.1, -2.0, 3.38, 0.38, 3.38, 0xb45309);
      // Iconic forest of truncated stone columns across the mosque esplanade
      for (let rx = -4.6; rx <= 2.4; rx += 1.4) {
        for (let rz = 0.8; rz <= 4.2; rz += 1.15) {
          const h = 1.0 + ((Math.abs(Math.round(rx * 3 + rz * 5)) % 4) * 0.35);
          b.box(rx, 0.9, rz, 0.42, h, 0.42, 0xe5d5c0);
        }
      }
      // Mausoleum of Mohammed V pavilion with gleaming emerald-green pyramid zellij roof
      b.box(3.9, 0.9, -1.8, 2.8, 2.1, 2.8, 0xffffff);
      b.box(3.9, 1.1, -0.35, 0.85, 1.35, 0.16, 0x1e293b);
      b.box(3.9, 3.0, -1.8, 3.0, 0.6, 3.0, 0x059669);
      b.box(3.9, 3.6, -1.8, 2.1, 0.55, 2.1, 0x10b981);
      b.box(3.9, 4.15, -1.8, 1.1, 0.5, 1.1, 0x059669);
      b.box(3.9, 4.65, -1.8, 0.22, 0.55, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.4 });
      // Hint of blue-and-white Kasbah of the Udayas cliff bastion on far right foreground
      b.box(4.4, 0.9, 3.1, 2.0, 1.65, 2.2, 0xf8fafc);
      b.box(4.4, 0.9, 4.22, 2.0, 0.85, 0.14, 0x2563eb);
      return true;
    }

    case 'ma4capespartel': {
      // Deep Atlantic & Strait of Gibraltar waters
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.48, 3.2, 12.6, 0.16, 4.6, 0x0284c7);
      // Crashing white Atlantic foam along rocky cliff base
      b.box(-1.5, 0.55, 2.2, 8.6, 0.18, 1.2, 0xe0f2fe);
      // Rugged coastal limestone promontory cliff
      b.box(0.6, 0.55, -2.0, 10.8, 3.2, 6.2, 0x9ca3af);
      b.box(1.2, 3.75, -2.4, 9.2, 1.1, 5.2, 0x4d7c0f); // coastal pine plateau
      // Caves of Hercules limestone grotto headland on left foreground with Africa-shaped sea opening!
      b.box(-3.6, 0.55, 1.4, 4.2, 3.1, 2.8, 0x78716c);
      b.box(-3.6, 3.65, 1.4, 3.6, 0.65, 2.2, 0x57534e);
      // Africa-silhouette sea window carved through the cavern face
      b.box(-3.6, 1.0, 2.75, 1.65, 1.75, 0.35, 0x0f172a);
      b.box(-3.8, 2.0, 2.82, 1.35, 0.65, 0.25, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 }); // northern bulge
      b.box(-3.45, 1.15, 2.82, 0.72, 0.9, 0.25, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.4 }); // southern taper
      // Iconic 1864 Square Cape Spartel Lighthouse crowning the upper promontory
      b.box(2.2, 4.85, -2.2, 3.2, 1.4, 2.8, 0xfef3c7); // keeper's ochre courtyard house
      b.box(2.2, 4.85, -2.2, 1.6, 4.4, 1.6, 0xf8fafc); // square white tower
      b.box(2.2, 6.8, -2.2, 1.72, 0.35, 1.72, 0xd97706); // ochre trim band
      b.box(2.2, 9.25, -2.2, 1.9, 0.32, 1.9, 0xdc2626); // red lantern gallery
      b.box(2.2, 9.57, -2.2, 1.1, 0.95, 1.1, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 }); // glowing beacon
      b.box(2.2, 10.52, -2.2, 1.25, 0.45, 1.25, 0x1e293b); // cupola cap
      // Maritime pine trees around lighthouse
      for (const [px, pz] of [
        [-1.8, -2.4],
        [4.6, -2.6],
        [0.1, -3.5],
      ] as [number, number][]) {
        b.box(px, 4.85, pz, 0.24, 0.95, 0.24, 0x78350f);
        b.box(px, 5.7, pz, 1.2, 0.7, 1.2, 0x15803d);
      }
      return true;
    }

    case 'ma4dadesgorge': {
      // Crimson-terracotta High Atlas canyon floor
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xb45309);
      // Narrow emerald-ribbon Dadès River oasis along valley center
      b.box(0.5, 0.48, 0, 1.35, 0.16, 11.2, 0x0284c7);
      b.box(1.4, 0.55, 0.4, 1.1, 0.22, 9.8, 0x4d7c0f); // lush riverbank palm strip
      // Left steep terracotta cliff wall hosting the famous Tisdrine serpentine hairpin bends!
      b.box(-3.6, 0.55, -0.4, 5.2, 2.0, 10.4, 0xc2410c);
      b.box(-4.0, 2.55, -0.8, 4.4, 2.0, 9.6, 0xd97706);
      b.box(-4.4, 4.55, -1.2, 3.6, 2.0, 8.6, 0xb45309);
      b.box(-4.7, 6.55, -1.6, 3.0, 1.4, 7.2, 0x9a3412);
      // Stacked dark-asphalt S-curve hairpin road ribbons climbing the cliff
      const switchbacks: [number, number, number, number][] = [
        [-1.6, 1.0, 1.2, 7.4],
        [-2.2, 2.55, 1.0, 6.6],
        [-2.8, 4.1, 0.95, 5.8],
        [-3.4, 5.65, 0.9, 4.8],
      ];
      for (const [rx, ry, rw, rl] of switchbacks) {
        b.box(rx, ry, -0.3, rw, 0.22, rl, 0x334155);
        // Tiny white roadside guardrail markers
        for (let gz = -rl * 0.4; gz <= rl * 0.4; gz += 1.4) {
          b.box(rx + rw * 0.42, ry + 0.22, gz - 0.3, 0.16, 0.2, 0.16, 0xf8fafc);
        }
      }
      // Iconic "Monkey Fingers" (Les Doigts de Singes) bulbous coral-red rock domes on right!
      const fingers: [number, number, number, number][] = [
        [3.6, -2.8, 2.2, 6.2],
        [4.8, -1.0, 2.0, 7.4],
        [3.4, 1.2, 2.1, 5.6],
        [4.7, 3.0, 1.8, 4.6],
      ];
      for (const [fx, fz, fw, fh] of fingers) {
        b.box(fx, 0.55, fz, fw, fh * 0.55, fw, 0xc2410c);
        b.box(fx, 0.55 + fh * 0.55, fz, fw * 0.82, fh * 0.3, fw * 0.82, 0xea580c);
        b.box(fx, 0.55 + fh * 0.85, fz, fw * 0.55, fh * 0.2, fw * 0.55, 0xfb923c);
      }
      // Small red car navigating a high switchback
      b.box(-2.2, 2.78, 1.2, 0.45, 0.28, 0.85, 0xef4444);
      return true;
    }

    case 'ma4toubkal': {
      // Terraced Imlil valley & rocky High Atlas scree plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x78716c);
      b.box(2.8, 0.55, 3.6, 4.8, 0.35, 3.2, 0x4d7c0f); // terraced green walnut valley
      // Massive stepped pyramid massif of 4,167 m Mount Toubkal
      b.box(-0.4, 0.55, -0.8, 11.2, 2.1, 9.2, 0x57534e);
      b.box(-0.5, 2.65, -1.1, 8.8, 2.1, 7.4, 0x6b7280);
      b.box(-0.6, 4.75, -1.4, 6.2, 2.0, 5.4, 0x9ca3af);
      // Crisp white alpine snowfields & ridges near the summit
      b.box(-0.6, 6.75, -1.6, 4.0, 1.5, 3.6, 0xe2e8f0);
      b.box(-0.6, 8.25, -1.7, 2.2, 1.15, 2.0, 0xf8fafc);
      b.box(-0.6, 9.4, -1.7, 1.0, 0.55, 1.0, 0xffffff);
      // Snow-filled couloir streaks descending the flanks
      b.box(-2.4, 4.6, 0.6, 0.8, 2.4, 0.9, 0xf1f5f9);
      b.box(1.5, 4.8, 0.3, 0.75, 2.2, 0.85, 0xf1f5f9);
      // Iconic triangular metallic iron summit tripod beacon at 4,167 m!
      b.box(-0.6, 9.95, -1.7, 0.85, 0.16, 0.85, 0x94a3b8);
      b.box(-0.85, 10.1, -1.45, 0.14, 0.95, 0.14, 0xcbd5e1);
      b.box(-0.35, 10.1, -1.45, 0.14, 0.95, 0.14, 0xcbd5e1);
      b.box(-0.6, 10.1, -1.95, 0.14, 0.95, 0.14, 0xcbd5e1);
      b.box(-0.6, 11.0, -1.7, 0.36, 0.25, 0.36, 0xe2e8f0, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      // Stone Toubkal Refuge alpine hut at 3,207 m on lower right ridge
      b.box(3.0, 2.65, 2.2, 1.9, 1.05, 1.5, 0xa8a29e);
      b.box(3.0, 3.7, 2.2, 2.1, 0.32, 1.7, 0xdc2626); // bright alpine tin roof
      b.box(3.0, 2.95, 2.96, 0.45, 0.45, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      return true;
    }

    case 'ma4babmansour': {
      // Sunlit Place El-Hedim imperial plaza
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe7d3b3);
      // Flanking imperial Meknes rampart walls
      b.box(-4.8, 0.55, -0.8, 2.8, 5.2, 2.4, 0xd9a86c);
      b.box(4.8, 0.55, -0.8, 2.8, 5.2, 2.4, 0xd9a86c);
      // Central monumental Bab Mansour gate block
      b.box(0, 0.55, -0.5, 7.2, 7.6, 2.8, 0xe2b87d);
      // Deep vaulted horseshoe archway passage
      b.box(0, 0.55, 0.55, 2.6, 3.4, 1.3, 0x1c1917);
      b.box(0, 3.85, 0.55, 1.9, 0.75, 1.3, 0x1c1917);
      // Ornate turquoise & emerald zellij mosaic spandrels around the horseshoe arch
      b.box(-1.7, 2.4, 0.92, 0.9, 2.4, 0.14, 0x059669);
      b.box(1.7, 2.4, 0.92, 0.9, 2.4, 0.14, 0x059669);
      b.box(0, 4.7, 0.92, 4.6, 1.25, 0.16, 0x10b981); // carved green-tile darj-w-ktaf panel
      b.box(0, 5.05, 0.96, 3.8, 0.55, 0.14, 0xfef3c7); // ivory stone diamond lattice inlay
      // Royal emerald Arabic calligraphy frieze band crowning the gate
      b.box(0, 6.25, 0.95, 6.8, 0.78, 0.16, 0x047857);
      b.box(0, 6.45, 1.0, 6.2, 0.24, 0.12, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      // Twin projecting defensive bastions supported by recycled Roman marble columns!
      for (const bx of [-3.3, 3.3]) {
        // Slender white Volubilis marble columns supporting each bastion
        b.box(bx - 0.55, 0.55, 1.45, 0.3, 2.8, 0.3, 0xf8fafc);
        b.box(bx + 0.55, 0.55, 1.45, 0.3, 2.8, 0.3, 0xf8fafc);
        // Projecting mosaic-clad bastion body
        b.box(bx, 3.35, 1.05, 1.85, 4.3, 1.65, 0xd4a363);
        b.box(bx, 4.2, 1.9, 1.35, 2.4, 0.14, 0x0d9488); // turquoise mosaic arcade
        // Pointed merlons atop bastions
        b.box(bx, 7.65, 1.05, 1.95, 0.55, 1.75, 0xc28f4e);
      }
      // Sawtooth crenellated parapet crowning the entire gateway
      for (let mx = -3.2; mx <= 3.2; mx += 0.8) {
        b.box(mx, 8.15, -0.5, 0.42, 0.65, 0.48, 0xd4a363);
      }
      return true;
    }

    case 'ma4legzira': {
      // Wet low-tide golden-amber beach & Atlantic Ocean plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd9a066);
      // Rolling Atlantic ocean swells on right half
      b.box(3.4, 0.44, 0, 6.0, 0.2, 11.4, 0x0284c7);
      b.box(1.1, 0.52, 0, 1.3, 0.16, 11.2, 0xe0f2fe); // foaming white surf edge
      b.box(4.8, 0.52, -1.8, 0.5, 0.14, 4.6, 0xbae6fd);
      b.box(4.4, 0.52, 3.2, 0.5, 0.14, 3.8, 0xbae6fd);
      // Towering crimson-terracotta sandstone coastal cliff rising on the left
      b.box(-4.6, 0.55, -0.8, 3.4, 6.4, 9.8, 0xb91c1c);
      b.box(-4.9, 6.95, -1.2, 2.8, 1.8, 8.4, 0xdc2626);
      // ICONIC 30 m NATURAL RED-SANDSTONE ARCH STRIDING INTO THE ATLANTIC SURF!
      // Outer sea-pillar leg planted in the turquoise surf
      b.box(2.5, 0.55, 0.2, 2.0, 4.6, 2.6, 0xc2410c);
      b.box(2.4, 5.15, 0.2, 1.75, 1.2, 2.3, 0xea580c);
      // Sweeping massive arch bridge span connecting cliff to sea pillar
      b.box(-0.6, 4.75, 0.2, 5.2, 1.75, 2.5, 0xdc2626);
      b.box(-0.8, 6.5, 0.2, 5.6, 1.15, 2.2, 0xf97316); // warm glowing sunset crest
      // Sculpted organic under-arch curve stepping blocks
      b.box(-2.4, 3.65, 0.2, 1.4, 1.1, 2.4, 0xb91c1c);
      b.box(1.4, 3.85, 0.2, 1.1, 0.95, 2.3, 0xb91c1c);
      // Warm sunset reflection shimmer on wet low-tide mirror sand beneath the arch
      b.box(-0.5, 0.56, 1.2, 3.6, 0.08, 2.2, 0xfb923c, { emissive: 0xea580c, emissiveIntensity: 0.35, opacity: 0.72 });
      // Tiny silhouetted beach walker standing under the colossal arch for scale
      b.box(-0.6, 0.58, 0.4, 0.22, 0.52, 0.22, 0x1c1917);
      return true;
    }

    // ==========================================
    // 🇦🇪 UNITED ARAB EMIRATES (+9)
    // ==========================================
    case 'ae4qasralwatan': {
      // Pure white marble & lush green ceremonial palace grounds
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xf1f5f9);
      // Symmetrical turquoise ceremonial reflecting pools in forecourt
      b.box(-2.6, 0.5, 3.8, 3.4, 0.14, 2.6, 0x06b6d4);
      b.box(2.6, 0.5, 3.8, 3.4, 0.14, 2.6, 0x06b6d4);
      // Grand ceremonial marble approach walkway
      b.box(0, 0.55, 3.8, 1.5, 0.18, 3.0, 0xffffff);
      // Main palatial white granite & limestone facade wings
      b.box(0, 0.55, -0.9, 10.6, 3.2, 4.8, 0xf8fafc);
      b.box(0, 0.55, 0.2, 4.4, 4.0, 5.4, 0xffffff); // grand projecting central pavilion
      // Rhythmic gilded Arabian arch windows across facade
      for (let ax = -4.6; ax <= 4.6; ax += 1.15) {
        if (Math.abs(ax) < 0.8) continue;
        b.box(ax, 1.1, 1.52, 0.55, 1.85, 0.18, 0xfef3c7, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Monumental central vaulted portal with golden mashrabiya glow
      b.box(0, 0.8, 2.92, 1.65, 2.8, 0.22, 0xfde68a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Gold cornice trim crowning the roof parapet
      b.box(0, 3.75, -0.9, 10.8, 0.24, 5.0, 0xeab308);
      b.box(0, 4.55, 0.2, 4.6, 0.26, 5.6, 0xeab308);
      // Colossal 37 m white-and-gold central Great Hall dome!
      b.box(0, 4.8, -0.4, 3.8, 0.85, 3.8, 0xffffff);
      b.box(0, 5.65, -0.4, 3.2, 0.95, 3.2, 0xf8fafc);
      b.box(0, 6.6, -0.4, 2.3, 0.85, 2.3, 0xffffff);
      b.box(0, 7.45, -0.4, 1.25, 0.6, 1.25, 0xfef08a);
      b.box(0, 8.05, -0.4, 0.24, 0.85, 0.24, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      // Four symmetrical smaller corner domes
      for (const [dx, dz] of [
        [-4.2, -2.2],
        [4.2, -2.2],
        [-4.2, 0.4],
        [4.2, 0.4],
      ] as [number, number][]) {
        b.box(dx, 3.98, dz, 1.45, 0.75, 1.45, 0xffffff);
        b.box(dx, 4.73, dz, 0.95, 0.55, 0.95, 0xf8fafc);
        b.box(dx, 5.28, dz, 0.16, 0.45, 0.16, 0xfacc15);
      }
      // Sculpted royal palms flanking the pools
      for (const px of [-5.2, 5.2]) {
        b.box(px, 0.55, 4.4, 0.24, 1.5, 0.24, 0x78350f);
        b.box(px, 2.0, 4.4, 1.15, 0.42, 1.15, 0x16a34a);
      }
      return true;
    }

    case 'ae4aindubai': {
      // Sparkling turquoise Arabian Gulf & Bluewaters Island promenade
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.48, 0, 11.2, 0.35, 6.4, 0xe2e8f0); // Bluewaters Island concrete plaza
      b.box(0, 0.82, 2.4, 10.4, 0.22, 1.4, 0xf8fafc); // waterfront boardwalk
      // Colossal white steel A-frame support legs rising to the central hub
      for (let s = 0; s < 10; s++) {
        const y = 0.85 + s * 0.46;
        const spread = 2.6 - s * 0.23;
        b.box(-spread, y, -0.55, 0.42, 0.52, 0.42, 0xf8fafc);
        b.box(spread, y, -0.55, 0.42, 0.52, 0.42, 0xf8fafc);
        b.box(-spread, y, 0.55, 0.42, 0.52, 0.42, 0xf8fafc);
        b.box(spread, y, 0.55, 0.42, 0.52, 0.42, 0xf8fafc);
      }
      // Massive central white-and-cyan steel hub & spindle
      const hubY = 5.45;
      b.box(0, hubY - 0.45, 0, 1.15, 1.15, 1.75, 0xffffff);
      b.box(0, hubY - 0.22, 0, 0.65, 0.65, 1.95, 0x06b6d4, { emissive: 0x06b6d4, emissiveIntensity: 0.7 });
      // Giant 250 m circular observation wheel rim with 16 LED-lit rim segments & glass passenger pods!
      const radius = 3.95;
      const numPods = 16;
      for (let i = 0; i < numPods; i++) {
        const angle = (i / numPods) * Math.PI * 2;
        const rx = Math.cos(angle) * radius;
        const ry = hubY + Math.sin(angle) * radius;
        // White steel double rim block
        b.box(rx, ry - 0.22, -0.28, 0.52, 0.52, 0.22, 0xffffff);
        b.box(rx, ry - 0.22, 0.28, 0.52, 0.52, 0.22, 0xffffff);
        // Radiant alternating cyan/magenta LED rim glow
        const ledColor = i % 2 === 0 ? 0x38bdf8 : 0xe879f9;
        b.box(rx * 0.94, hubY + Math.sin(angle) * (radius * 0.94) - 0.12, 0, 0.24, 0.24, 0.55, ledColor, {
          emissive: ledColor,
          emissiveIntensity: 0.8,
        });
        // Glass futuristic passenger capsule mounted outside the rim
        const px = Math.cos(angle) * (radius + 0.48);
        const py = hubY + Math.sin(angle) * (radius + 0.48);
        b.box(px, py - 0.24, 0, 0.55, 0.48, 0.62, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
        // Radial spoke cable segment halfway to hub
        if (i % 2 === 0) {
          b.box(rx * 0.5, hubY + Math.sin(angle) * (radius * 0.5) - 0.08, 0, 0.14, 0.14, 0.14, 0xcbd5e1);
        }
      }
      // Subtle Dubai Marina waterfront palm trees on plaza edges
      for (const mx of [-4.6, 4.6]) {
        b.box(mx, 0.82, 2.2, 0.22, 1.25, 0.22, 0x78350f);
        b.box(mx, 2.05, 2.2, 1.0, 0.36, 1.0, 0x16a34a);
      }
      return true;
    }

    case 'ae4hattadam': {
      // Rugged dark Hajar Mountain stone plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x57534e);
      // Vivid emerald-turquoise Hatta mountain reservoir basin
      b.box(0.4, 0.46, 0.8, 9.6, 0.24, 8.6, 0x0d9488);
      b.box(0.4, 0.54, 1.0, 8.4, 0.16, 7.2, 0x14b8a6, { emissive: 0x0f766e, emissiveIntensity: 0.25 });
      // Jagged dark charcoal & warm ochre Hajar basalt peaks cradling the lake
      // Left mountain ridge
      b.box(-4.8, 0.55, -1.6, 3.0, 3.2, 8.0, 0x44403c);
      b.box(-5.0, 3.75, -2.0, 2.3, 2.6, 6.2, 0x78716c);
      b.box(-5.1, 6.35, -2.4, 1.5, 1.7, 3.6, 0xa8a29e);
      // Right mountain crag
      b.box(5.0, 0.55, -1.4, 2.6, 3.0, 7.6, 0x57534e);
      b.box(5.2, 3.55, -2.2, 2.0, 2.4, 5.4, 0x854d0e);
      b.box(5.2, 5.95, -2.8, 1.3, 1.4, 2.8, 0xa16207);
      // Rear dramatic Hatta Dam wall spanning between the cliffs with colorful geometric mural band
      b.box(0.2, 0.55, -4.1, 7.6, 2.8, 1.9, 0xd6d3d1);
      b.box(0.2, 1.2, -3.1, 5.8, 1.5, 0.16, 0xfef3c7); // founding mural panel
      b.box(-0.9, 1.4, -3.02, 1.4, 1.1, 0.12, 0x92400e);
      b.box(1.1, 1.4, -3.02, 1.4, 1.1, 0.12, 0x78350f);
      // Wooden lakeside kayak jetty in foreground left
      b.box(-2.4, 0.65, 4.2, 2.2, 0.2, 1.1, 0x92400e);
      // Vibrant yellow, crimson & orange kayaks gliding across the emerald fjord!
      for (const [kx, kz, col] of [
        [-0.4, 2.6, 0xfacc15],
        [1.8, 1.2, 0xef4444],
        [-1.1, -0.4, 0xf97316],
      ] as [number, number, number][]) {
        b.box(kx, 0.68, kz, 0.45, 0.22, 1.35, col);
        b.box(kx, 0.9, kz, 0.24, 0.32, 0.24, 0x1e293b); // kayaker
        b.box(kx, 0.95, kz, 0.95, 0.08, 0.1, 0xf8fafc); // double paddle
      }
      return true;
    }

    case 'ae4jebeljais': {
      // Sun-baked Ras Al Khaimah Hajar canyon plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xb4845a);
      // Deep canyon valley road switchback snaking across the bottom
      b.box(0, 0.55, 2.4, 6.2, 0.14, 1.0, 0x334155);
      b.box(-1.6, 0.55, 0.2, 1.0, 0.14, 3.8, 0x334155);
      // High stratified left summit ridge (1,934 m Jebel Jais launch peak)
      b.box(-4.2, 0.55, -1.8, 4.2, 3.0, 7.6, 0x9a6b44);
      b.box(-4.4, 3.55, -2.0, 3.5, 2.8, 6.4, 0xb8865c);
      b.box(-4.6, 6.35, -2.2, 2.7, 2.2, 4.8, 0xd4a373);
      // Cantilevered steel Jais Flight launch deck jutting out from summit!
      b.box(-3.0, 8.35, -1.6, 2.6, 0.35, 1.9, 0x334155);
      b.box(-2.4, 8.7, -1.6, 1.6, 0.95, 1.5, 0xf97316); // vibrant orange launch canopy frame
      // Lower right crag supporting the famous suspended glass-floor landing platform
      b.box(4.4, 0.55, 1.2, 3.8, 2.4, 7.0, 0x9a6b44);
      b.box(4.6, 2.95, 1.0, 3.0, 1.8, 5.4, 0xb8865c);
      b.box(3.4, 4.55, 1.2, 2.4, 0.3, 1.8, 0x38bdf8, { opacity: 0.78, emissive: 0x0284c7, emissiveIntensity: 0.35 }); // glass sky deck
      b.box(3.4, 4.85, 1.2, 2.5, 0.16, 1.9, 0x94a3b8);
      // Iconic 2.83 km Jais Flight aerial zipline cable spanning diagonally across the canyon!
      for (let i = 0; i < 12; i++) {
        const t = i / 11;
        const cx = -2.2 + t * 5.6;
        const cy = 8.4 - t * 3.5;
        const cz = -1.4 + t * 2.6;
        b.box(cx, cy, cz, 0.55, 0.1, 0.16, 0xe2e8f0);
      }
      // Thrill-seeker flying face-down in superhero harness along the cable!
      b.box(0.7, 6.1, 0.0, 0.75, 0.28, 0.35, 0xef4444);
      b.box(0.7, 6.38, 0.0, 0.24, 0.22, 0.24, 0xfacc15); // harness trolley
      return true;
    }

    case 'ae4moreebdune': {
      // Expansive golden-apricot Empty Quarter (Rub' al Khali) desert plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xf59e0b);
      // Colossal 300 m razor-crested Moreeb Dune rising steeply in layered wind-sculpted steps!
      // Sunlit apricot windward slope (left/front) vs. deep burnt-orange shaded slip-face (right/rear)
      for (let tier = 0; tier < 10; tier++) {
        const y = 0.55 + tier * 0.72;
        const w = 11.4 - tier * 1.02;
        const d = 8.4 - tier * 0.72;
        const zOff = -1.2 - tier * 0.16;
        // Left sunlit warm apricot facet
        b.box(-w * 0.25, y, zOff, w * 0.52, 0.76, d, tier % 2 === 0 ? 0xf97316 : 0xfb923c);
        // Right shaded burnt-sienna 50-degree slip face
        b.box(w * 0.25, y, zOff, w * 0.52, 0.76, d, tier % 2 === 0 ? 0xc2410c : 0xd97706);
      }
      // Razor-sharp glowing wind-blown sand crest at 300 m summit
      b.box(0, 7.75, -2.8, 1.4, 0.38, 0.9, 0xfdba74);
      // Secondary foreground wind-rippled desert sand ridges
      b.box(-3.6, 0.55, 3.6, 4.4, 0.65, 2.2, 0xfb923c);
      b.box(3.8, 0.55, 4.0, 4.2, 0.55, 2.0, 0xea580c);
      // Illuminated Liwa Bedouin stargazing camp & oasis palms nestled at the dune base
      b.box(0.5, 0.55, 4.2, 1.4, 0.75, 1.1, 0xf8fafc); // white desert tent
      b.box(0.5, 1.3, 4.2, 0.9, 0.38, 0.8, 0xdc2626); // red Bedouin stripe
      b.box(-0.9, 0.58, 4.4, 0.45, 0.38, 0.45, 0xfacc15, { emissive: 0xf97316, emissiveIntensity: 0.9 }); // glowing campfire
      // Tiny hill-climb 4x4 dune vehicle tackling the lower slip-face
      b.box(1.9, 1.35, 2.1, 0.62, 0.38, 0.95, 0x1e293b);
      b.box(1.9, 1.73, 2.1, 0.46, 0.22, 0.5, 0xf8fafc);
      // Liwa oasis date palms
      for (const [px, pz] of [
        [-4.5, 4.3],
        [-3.4, 4.8],
      ] as [number, number][]) {
        b.box(px, 0.55, pz, 0.22, 1.35, 0.22, 0x78350f);
        b.box(px, 1.85, pz, 1.05, 0.38, 1.05, 0x15803d);
      }
      return true;
    }

    case 'ae4alfahidi': {
      // Sandy coral-stone Old Dubai plinth & sparkling Dubai Creek along the front
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd6bfa2);
      b.box(0, 0.46, 4.2, 12.6, 0.2, 3.0, 0x0284c7); // Dubai Creek waterway
      b.box(0, 0.55, 2.55, 12.4, 0.26, 0.45, 0xb89f7d); // waterfront stone quay
      // Clustered traditional coral-and-gypsum courtyard houses along shaded narrow sikkas
      b.box(-3.6, 0.55, -1.6, 4.4, 2.7, 5.4, 0xd8c3a5);
      b.box(1.4, 0.55, -2.0, 4.2, 2.5, 4.8, 0xcab392);
      b.box(4.6, 0.55, 0.2, 2.4, 2.3, 3.6, 0xdcc7aa);
      b.box(-0.6, 0.55, 0.6, 2.8, 2.4, 2.6, 0xe5d3b7);
      // Dark carved teak merchant doors & warm amber courtyard lanterns
      for (const [dx, dz] of [
        [-3.4, 1.12],
        [-0.6, 1.92],
        [4.6, 2.02],
      ] as [number, number][]) {
        b.box(dx, 0.7, dz, 0.72, 1.25, 0.14, 0x451a03);
        b.box(dx + 0.55, 1.65, dz + 0.08, 0.22, 0.3, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // ICONIC FOUR-SIDED BARJEEL WINDTOWERS rising above the courtyard roofs!
      const towers: [number, number, number][] = [
        [-3.8, -2.2, 4.0],
        [-1.8, 0.2, 3.2],
        [1.6, -2.4, 3.8],
        [4.5, -0.4, 3.0],
      ];
      for (const [tx, tz, th] of towers) {
        b.box(tx, 2.8, tz, 1.55, th, 1.55, 0xdfcbb0);
        // Dark recessed vertical wind-catching ventilation shafts on all four faces
        b.box(tx, 2.8 + th * 0.22, tz + 0.78, 0.9, th * 0.6, 0.12, 0x5c4632);
        b.box(tx, 2.8 + th * 0.22, tz - 0.78, 0.9, th * 0.6, 0.12, 0x5c4632);
        b.box(tx + 0.78, 2.8 + th * 0.22, tz, 0.12, th * 0.6, 0.9, 0x5c4632);
        b.box(tx - 0.78, 2.8 + th * 0.22, tz, 0.12, th * 0.6, 0.9, 0x5c4632);
        // Protruding wooden mangrove construction poles & stepped cornice cap
        b.box(tx, 2.8 + th - 0.35, tz, 2.05, 0.12, 0.12, 0x78350f);
        b.box(tx, 2.8 + th - 0.35, tz, 0.12, 0.12, 2.05, 0x78350f);
        b.box(tx, 2.8 + th, tz, 1.72, 0.28, 1.72, 0xcab392);
      }
      // Traditional wooden Dubai Creek abra water taxi gliding across the front water
      b.box(1.5, 0.64, 4.2, 2.1, 0.26, 0.85, 0x78350f);
      b.box(1.5, 1.18, 4.2, 1.35, 0.12, 0.78, 0xfef3c7); // shaded canvas canopy
      return true;
    }

    case 'ae4ferrariworld': {
      // Yas Island sunlit desert plaza plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe7d8c3);
      // Glazed dark lower atrium walls supporting the spaceframe
      b.box(0, 0.55, 0, 5.8, 1.6, 5.2, 0x1e293b);
      b.box(0, 0.75, 2.62, 4.2, 1.15, 0.14, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      // UNMISTAKABLE COLOSSAL CRIMSON TRI-WING SPACEFRAME ROOF!
      // Central sculptural crimson dome hub
      b.box(0, 2.15, 0, 6.2, 0.95, 5.6, 0xdc2626);
      b.box(0, 3.1, 0, 4.4, 0.55, 4.0, 0xef4444);
      // Sculpted silver glazed central funnel oculus dipping through the center
      b.box(0, 3.35, 0, 1.65, 0.45, 1.65, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      // Three sweeping aerodynamic crimson GT wings radiating outward at 120° intervals
      // Rear-left wing
      b.box(-3.8, 2.05, -2.5, 4.2, 0.75, 2.3, 0xdc2626);
      b.box(-5.2, 1.85, -3.5, 2.4, 0.55, 1.5, 0xb91c1c);
      // Rear-right wing
      b.box(3.8, 2.05, -2.5, 4.2, 0.75, 2.3, 0xdc2626);
      b.box(5.2, 1.85, -3.5, 2.4, 0.55, 1.5, 0xb91c1c);
      // Sweeping front prow wing
      b.box(0, 2.05, 3.4, 2.8, 0.75, 3.6, 0xdc2626);
      b.box(0, 1.85, 4.8, 1.8, 0.52, 1.8, 0xb91c1c);
      // Giant iconic yellow crest shield emblem gleaming on top of the crimson roof!
      b.box(0, 3.65, 1.65, 1.55, 0.16, 2.05, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      b.box(0, 3.82, 1.65, 0.65, 0.12, 0.95, 0x171717); // prancing horse silhouette
      // High-speed Formula Rossa roller coaster hill arching out from the right side!
      for (let i = 0; i < 8; i++) {
        const t = i / 7;
        const rx = 2.6 + t * 3.4;
        const ry = 1.6 + Math.sin(t * Math.PI) * 3.6;
        const rz = 1.8 + t * 2.4;
        b.box(rx, ry, rz, 0.45, 0.24, 0.45, 0xe2e8f0);
        if (i % 2 === 1) {
          b.box(rx, 0.55, rz, 0.16, ry - 0.55, 0.16, 0x94a3b8); // white steel track column
        }
      }
      // Red coaster train cresting the top of the loop
      b.box(4.3, 5.35, 3.0, 0.75, 0.34, 0.45, 0xef4444);
      return true;
    }

    case 'ae4sharjahmuseum': {
      // Sharjah Corniche promenade & turquoise Khalid Creek waterfront
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe7d8c3);
      b.box(0, 0.46, 4.4, 12.6, 0.2, 2.6, 0x0284c7);
      // Long stately vaulted Arabian Souq Al Majarrah sandstone museum hall
      b.box(0, 0.55, -0.6, 11.2, 3.2, 4.4, 0xf5e6cc);
      b.box(0, 0.55, 0.1, 4.2, 3.8, 5.2, 0xfaf0dc); // projecting central entrance pavilion
      // Rhythmic pointed-arch gallery arcade along the waterfront facade
      for (let ax = -4.8; ax <= 4.8; ax += 1.2) {
        if (Math.abs(ax) < 1.3) continue;
        b.box(ax, 0.85, 1.62, 0.65, 1.95, 0.18, 0x1e3a8a, { emissive: 0x3b82f6, emissiveIntensity: 0.35 });
      }
      // Central grand arched portal & golden trim
      b.box(0, 0.75, 2.72, 1.75, 2.45, 0.18, 0x1e293b);
      b.box(0, 1.1, 2.76, 1.15, 1.75, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Decorative crenellated Arabian roof parapets
      b.box(0, 3.75, -0.6, 11.4, 0.32, 4.6, 0xd9a86c);
      // Signature gleaming gilded gold celestial zodiac central dome!
      b.box(0, 4.35, -0.3, 3.6, 0.75, 3.6, 0x1d4ed8); // cobalt mosaic drum collar
      b.box(0, 5.1, -0.3, 3.3, 1.0, 3.3, 0xeab308, { emissive: 0xca8a04, emissiveIntensity: 0.45 });
      b.box(0, 6.1, -0.3, 2.5, 0.9, 2.5, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      b.box(0, 7.0, -0.3, 1.5, 0.65, 1.5, 0xfde047, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      b.box(0, 7.65, -0.3, 0.24, 0.85, 0.24, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.75 });
      // Twin flanking smaller golden domes along the vaulted wing roofs
      for (const sx of [-4.2, 4.2]) {
        b.box(sx, 4.05, -0.6, 1.6, 0.65, 1.6, 0xeab308);
        b.box(sx, 4.7, -0.6, 1.0, 0.5, 1.0, 0xfacc15);
      }
      // Corniche palms lining the waterfront promenade
      for (const px of [-4.8, -2.4, 2.4, 4.8]) {
        b.box(px, 0.55, 2.8, 0.2, 1.25, 0.2, 0x78350f);
        b.box(px, 1.75, 2.8, 0.95, 0.36, 0.95, 0x16a34a);
      }
      return true;
    }

    case 'ae4albidyah': {
      // Arid gravel courtyard & rocky Fujairah foothills plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xc7b299);
      // Craggy rocky ridge rising directly behind the historic 1446 mosque
      b.box(-1.5, 0.55, -3.6, 9.6, 2.6, 3.8, 0x78716c);
      b.box(-2.8, 3.15, -3.8, 6.2, 1.9, 3.0, 0x57534e);
      // Twin historic stone hillside watchtowers standing guard on the ridge!
      // Upper left watchtower
      b.box(-3.6, 5.05, -3.8, 1.55, 2.5, 1.55, 0xa8a29e);
      b.box(-3.6, 7.55, -3.8, 1.72, 0.35, 1.72, 0x78716c);
      // Lower right watchtower
      b.box(1.8, 3.15, -3.4, 1.45, 2.3, 1.45, 0xa8a29e);
      b.box(1.8, 5.45, -3.4, 1.6, 0.32, 1.6, 0x78716c);
      // Low mud-brick courtyard perimeter wall around Al Bidyah Mosque
      b.box(0.2, 0.55, 1.6, 6.6, 0.65, 5.2, 0xe5d8c5);
      // INTIMATE 1446 WHITEWASHED MUD-BRICK AL BIDYAH MOSQUE!
      b.box(0.2, 0.85, 1.4, 4.4, 2.0, 4.2, 0xf5efe6);
      b.box(0.2, 0.9, 3.52, 0.85, 1.25, 0.16, 0x451a03); // humble arched wooden door
      // Four iconic unequal spiral-ribbed mud-brick domes clustered on top!
      const domes: [number, number, number][] = [
        [-0.85, 0.45, 1.75],
        [1.2, 0.45, 1.55],
        [-0.85, 2.35, 1.5],
        [1.2, 2.35, 1.85],
      ];
      for (const [dx, dz, dh] of domes) {
        b.box(dx, 2.85, dz, 1.75, dh * 0.42, 1.75, 0xfaf5eb);
        b.box(dx, 2.85 + dh * 0.42, dz, 1.25, dh * 0.36, 1.25, 0xf5efe6);
        b.box(dx, 2.85 + dh * 0.78, dz, 0.65, dh * 0.28, 0.65, 0xe7dfd1);
      }
      // Lush green Fujairah date palms beside the ancient stone well
      for (const [px, pz] of [
        [-4.6, 2.2],
        [4.8, 2.6],
        [4.5, -0.4],
      ] as [number, number][]) {
        b.box(px, 0.55, pz, 0.24, 1.65, 0.24, 0x78350f);
        b.box(px, 2.15, pz, 1.2, 0.45, 1.2, 0x15803d);
      }
      return true;
    }

    // ==========================================
    // 🇰🇪 KENYA (+11)
    // ==========================================
    case 'ke4lamu': {
      // Indian Ocean turquoise Swahili harbor & coral-stone waterfront plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.48, 2.8, 12.6, 0.18, 5.2, 0x06b6d4); // shallow turquoise harbor
      // Car-free Lamu coral-stone seafront promenade & stone seawall
      b.box(0, 0.55, -2.5, 12.4, 0.65, 6.2, 0xe5d8c3);
      // Multi-story whitewashed coral-rag Swahili mansions along the seafront!
      // Left grand Swahili merchant house
      b.box(-3.8, 1.2, -3.2, 3.8, 3.8, 3.4, 0xf5f5f4);
      b.box(-3.8, 3.0, -1.45, 3.6, 0.26, 0.6, 0x78350f); // carved mangrove balcony
      b.box(-3.8, 1.25, -1.48, 0.9, 1.45, 0.16, 0x451a03); // ornate carved Swahili teak door
      // Center coral-stone Lamu Fort / seafront mansion with crenellated parapet
      b.box(0.4, 1.2, -3.4, 3.6, 4.4, 3.6, 0xe7dfd1);
      b.box(0.4, 1.3, -1.58, 0.95, 1.55, 0.16, 0x713f12);
      for (let wx = -0.8; wx <= 1.6; wx += 1.2) {
        b.box(wx, 3.5, -1.58, 0.55, 0.85, 0.14, 0x1c1917);
      }
      // Right whitewashed Lamu house with makuti-style shaded terrace
      b.box(4.2, 1.2, -3.1, 3.0, 3.2, 3.2, 0xf8fafc);
      b.box(4.2, 4.4, -3.1, 3.2, 0.45, 3.4, 0xb45309); // woven makuti thatch roof
      // Tiny grey Lamu working donkey strolling the car-free stone waterfront!
      b.box(-1.6, 1.2, -0.3, 0.72, 0.48, 0.34, 0x78716c);
      b.box(-1.2, 1.55, -0.3, 0.26, 0.35, 0.26, 0x57534e);
      // TWO ICONIC LATEEN-SAILED WOODEN SWAHILI DHOWS IN THE HARBOR!
      for (const [dx, dz, scale] of [
        [-2.2, 3.1, 1.0],
        [2.6, 2.4, 1.15],
      ] as [number, number, number][]) {
        b.box(dx, 0.66, dz, 2.2 * scale, 0.36, 0.78 * scale, 0x78350f); // hand-built timber hull
        b.box(dx, 1.02, dz, 0.14, 2.6 * scale, 0.14, 0x451a03); // tall mast
        // Sweeping triangular white lateen sail crafted in stepped voxel tiers
        b.box(dx + 0.35 * scale, 1.55, dz, 1.45 * scale, 0.65, 0.12, 0xffffff);
        b.box(dx + 0.15 * scale, 2.2, dz, 1.15 * scale, 0.65, 0.12, 0xf8fafc);
        b.box(dx - 0.05 * scale, 2.85, dz, 0.75 * scale, 0.6, 0.12, 0xffffff);
      }
      // Swaying coastal coconut palms on the promenade
      for (const px of [-5.5, 5.4]) {
        b.box(px, 1.2, -0.4, 0.22, 1.9, 0.22, 0x78350f);
        b.box(px, 3.05, -0.4, 1.25, 0.45, 1.25, 0x15803d);
      }
      return true;
    }

    case 'ke4hellsgate': {
      // Sun-baked Rift Valley golden savanna & dusty cycling trail plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xca8a04);
      b.box(0, 0.52, 2.6, 12.2, 0.14, 1.5, 0xd4a373); // red-dust safari cycling track
      // Towering layered crimson & ochre volcanic Hell's Gate gorge cliffs in back
      b.box(-3.6, 0.55, -3.2, 5.4, 3.8, 4.6, 0xb91c1c);
      b.box(-3.9, 4.35, -3.6, 4.6, 2.4, 3.6, 0xdc2626);
      b.box(3.8, 0.55, -3.4, 5.0, 3.4, 4.2, 0x991b1b);
      b.box(4.1, 3.95, -3.7, 4.0, 2.1, 3.2, 0xc2410c);
      // ICONIC 25 m VOLCANIC BASALT SPIRE OF FISCHER'S TOWER!
      b.box(0.5, 0.55, -0.4, 2.5, 2.4, 2.4, 0x57534e);
      b.box(0.5, 2.95, -0.4, 1.9, 2.6, 1.9, 0x44403c);
      b.box(0.5, 5.55, -0.4, 1.35, 2.2, 1.35, 0x78716c);
      b.box(0.5, 7.75, -0.4, 0.85, 1.35, 0.85, 0x57534e);
      // Steaming translucent white Olkaria geothermal vents rising from the gorge slot!
      for (const [gx, gz] of [
        [-1.8, -1.6],
        [2.8, -1.2],
      ] as [number, number][]) {
        b.box(gx, 0.75, gz, 0.75, 1.4, 0.75, 0xf8fafc, { opacity: 0.55 });
        b.box(gx + 0.15, 2.15, gz, 1.0, 1.35, 1.0, 0xf1f5f9, { opacity: 0.42 });
        b.box(gx + 0.3, 3.5, gz, 1.25, 1.1, 1.25, 0xffffff, { opacity: 0.28 });
      }
      // Grazing black-and-white voxel zebras beside the cycle trail
      for (const [zx, zz] of [
        [-3.4, 3.6],
        [-2.1, 4.2],
      ] as [number, number][]) {
        b.box(zx, 0.55, zz, 0.85, 0.55, 0.38, 0xffffff);
        b.box(zx - 0.15, 0.65, zz, 0.18, 0.45, 0.4, 0x171717);
        b.box(zx + 0.18, 0.65, zz, 0.18, 0.45, 0.4, 0x171717);
        b.box(zx + 0.42, 0.95, zz, 0.28, 0.42, 0.26, 0xffffff);
      }
      // Flat-topped Rift Valley acacia tree
      b.box(4.4, 0.55, 3.2, 0.24, 1.45, 0.24, 0x78350f);
      b.box(4.4, 1.95, 3.2, 2.2, 0.38, 1.8, 0x4d7c0f);
      return true;
    }

    case 'ke4samburu': {
      // Warm arid red-ochre northern Kenyan Samburu earth plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xc26d3a);
      // Winding silt-ochre Ewaso Ng'iro ("Brown River") cutting across the reserve
      b.box(-2.8, 0.46, 1.6, 7.2, 0.18, 2.4, 0x92400e);
      b.box(2.4, 0.46, 0.2, 7.2, 0.18, 2.6, 0xa16207);
      b.box(0.2, 0.52, 0.9, 3.8, 0.12, 1.2, 0xd97706); // sunlit river ripples
      // Sacred flat-topped tabletop monolith Koitogor / Ol Olokwe rising in rear left!
      b.box(-3.2, 0.55, -3.5, 6.2, 2.6, 3.8, 0x9a3412);
      b.box(-3.2, 3.15, -3.6, 5.2, 2.4, 3.0, 0x7c2d12);
      b.box(-3.2, 5.55, -3.7, 4.6, 0.55, 2.5, 0xa855f7, { opacity: 0.55 }); // purple twilight tabletop mist
      b.box(-3.2, 5.55, -3.7, 4.6, 0.45, 2.5, 0x92400e);
      // Distinctive Y-FORKED DOUM PALMS lining the Ewaso River oasis!
      for (const [px, pz] of [
        [-4.2, 3.6],
        [1.8, -1.8],
        [4.5, 2.4],
      ] as [number, number][]) {
        b.box(px, 0.55, pz, 0.26, 1.2, 0.26, 0x78350f);
        // Forked V-trunk branches
        b.box(px - 0.32, 1.75, pz, 0.22, 0.95, 0.22, 0x78350f);
        b.box(px + 0.32, 1.75, pz, 0.22, 0.95, 0.22, 0x78350f);
        // Twin fan-palm crowns
        b.box(px - 0.45, 2.65, pz, 1.0, 0.42, 1.0, 0x15803d);
        b.box(px + 0.45, 2.65, pz, 1.0, 0.42, 1.0, 0x16a34a);
      }
      // Iconic Samburu Special-Five RETICULATED GIRAFFE browsing by the river!
      b.box(2.2, 0.55, 2.8, 0.22, 1.1, 0.22, 0xfef3c7); // front legs
      b.box(1.5, 0.55, 2.8, 0.22, 1.1, 0.22, 0xfef3c7); // rear legs
      b.box(1.85, 1.65, 2.8, 1.05, 0.65, 0.52, 0xb45309); // chestnut body
      b.box(1.85, 1.82, 2.8, 0.22, 0.58, 0.56, 0xffffff); // crisp white reticulated grid band
      b.box(2.25, 2.25, 2.8, 0.32, 1.65, 0.32, 0xc2410c); // tall reticulated neck
      b.box(2.45, 3.75, 2.8, 0.55, 0.32, 0.28, 0xb45309); // head & ossicones
      // Grevy's zebra standing near the foreground bank
      b.box(-0.8, 0.55, 3.8, 0.92, 0.58, 0.4, 0xffffff);
      b.box(-0.8, 0.65, 3.8, 0.55, 0.45, 0.44, 0x1e293b);
      return true;
    }

    case 'ke4naivasha': {
      // Expansive serene freshwater Lake Naivasha blue mirror basin
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.48, 0, 12.2, 0.16, 11.0, 0x0ea5e9);
      // Iconic curving emerald Crescent Island submerged volcanic crater peninsula!
      b.box(-2.4, 0.55, -2.6, 6.4, 0.85, 2.8, 0x4d7c0f);
      b.box(-4.2, 0.55, 0.4, 3.0, 0.75, 5.2, 0x65a30d);
      b.box(-2.2, 0.55, 3.2, 4.6, 0.6, 2.2, 0x4d7c0f);
      // Yellow-green barked Naivasha FEVER-TREE ACACIAS framing Crescent Island!
      for (const [fx, fz, fh] of [
        [-4.2, -2.4, 2.2],
        [-0.4, -2.8, 2.5],
        [-4.4, 1.4, 2.0],
        [-2.0, 3.4, 1.9],
      ] as [number, number, number][]) {
        b.box(fx, 1.35, fz, 0.26, fh, 0.26, 0xd9f99d); // signature sulfur-yellow fever tree bark!
        b.box(fx, 1.35 + fh, fz, 2.4, 0.45, 2.0, 0x16a34a);
        b.box(fx, 1.35 + fh + 0.35, fz, 1.5, 0.28, 1.3, 0x22c55e);
      }
      // Iconic white-headed African Fish Eagle perched high on the central fever tree!
      b.box(-0.4, 4.55, -2.8, 0.35, 0.42, 0.3, 0x451a03);
      b.box(-0.4, 4.95, -2.8, 0.32, 0.28, 0.28, 0xffffff); // snow-white eagle head
      // Pod of surfacing charcoal-grey hippos relaxing in the sheltered bay
      for (const [hx, hz] of [
        [0.4, 0.6],
        [1.4, 1.4],
        [0.9, -0.5],
      ] as [number, number][]) {
        b.box(hx, 0.56, hz, 0.95, 0.45, 0.65, 0x475569);
        b.box(hx + 0.45, 0.65, hz, 0.42, 0.36, 0.48, 0x64748b);
      }
      // White Lake Naivasha safari boat gliding across the open right bay
      b.box(3.6, 0.64, 2.2, 1.15, 0.32, 2.3, 0xf8fafc);
      b.box(3.6, 0.96, 2.2, 1.0, 0.14, 1.5, 0x0284c7); // blue sun canopy
      b.box(3.6, 0.58, 3.7, 0.65, 0.1, 0.9, 0xe0f2fe); // foaming wake
      return true;
    }

    case 'ke4tsavoeast': {
      // Rich brick-red Tsavo iron-laterite wilderness plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xb91c1c);
      b.box(-1.5, 0.52, 0, 8.6, 0.16, 11.0, 0xc2410c);
      // Striped volcanic granite rock chutes of Lugard Falls on the right!
      b.box(3.6, 0.55, -2.2, 4.4, 2.1, 4.8, 0x78716c);
      b.box(3.8, 0.55, 2.6, 4.0, 1.4, 4.2, 0x9a3412);
      // Churning Galana River whitewater squeezing through the narrow rock fissure!
      b.box(3.4, 1.85, -3.4, 2.2, 0.32, 2.4, 0x0284c7);
      b.box(3.3, 0.95, -0.6, 1.1, 1.35, 2.6, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 }); // roaring narrow rapid
      b.box(3.2, 0.55, 2.8, 2.4, 0.28, 4.4, 0x0ea5e9);
      b.box(3.2, 0.72, 1.2, 1.8, 0.25, 1.2, 0xf8fafc); // white foam splash
      // Ancient colossal swollen grey-brown Tsavo Baobab tree on back left!
      b.box(-4.0, 0.55, -2.8, 1.85, 3.2, 1.85, 0x78716c);
      b.box(-4.0, 3.75, -2.8, 2.8, 0.65, 2.4, 0x57534e); // gnarled root-like upper branches
      b.box(-4.0, 4.35, -2.8, 3.4, 0.85, 3.0, 0x4d7c0f);
      // ICONIC TSAVO "RED ELEPHANTS" coated head-to-tail in terracotta dust!
      // Large bull tusker
      b.box(-1.6, 0.55, 1.8, 1.85, 1.45, 1.15, 0xc2410c); // terracotta dusted body
      b.box(-0.5, 1.15, 1.8, 0.85, 0.95, 0.95, 0xb45309); // head & wide ears
      b.box(0.05, 0.72, 1.8, 0.32, 0.95, 0.32, 0xc2410c); // swinging trunk
      b.box(0.18, 1.1, 1.52, 0.75, 0.16, 0.16, 0xfef3c7); // gleaming ivory tusk
      b.box(0.18, 1.1, 2.08, 0.75, 0.16, 0.16, 0xfef3c7);
      // Smaller red elephant calf marching right behind
      b.box(-3.8, 0.55, 2.8, 1.1, 0.9, 0.72, 0xd97706);
      b.box(-3.1, 0.82, 2.8, 0.5, 0.58, 0.55, 0xc2410c);
      return true;
    }

    case 'ke4olpejeta': {
      // Lush emerald-green Laikipia Plateau highland savanna plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x4d7c0f);
      b.box(0, 0.52, 3.6, 12.2, 0.14, 1.6, 0xb45309); // red-earth Equator track
      // Majestic snow-capped Mount Kenya (Batian & Nelion peaks) rising on the rear horizon!
      b.box(-1.0, 0.55, -3.6, 10.6, 2.8, 3.8, 0x3f6212);
      b.box(-1.2, 3.35, -3.9, 7.6, 2.6, 3.0, 0x475569);
      b.box(-2.2, 5.95, -4.1, 2.4, 2.4, 2.0, 0x64748b); // Batian jagged peak
      b.box(-2.2, 8.35, -4.1, 1.2, 1.1, 1.1, 0xf8fafc); // glacial snow cap
      b.box(0.5, 5.95, -4.1, 2.1, 2.0, 1.8, 0x64748b); // Nelion twin peak
      b.box(0.5, 7.95, -4.1, 1.0, 0.85, 1.0, 0xf8fafc);
      // Iconic yellow-and-black "EQUATOR 0°" signboard post along the track!
      b.box(-4.2, 0.55, 2.6, 0.22, 2.0, 0.22, 0x1e293b);
      b.box(-4.2, 2.15, 2.6, 1.85, 1.05, 0.22, 0xfacc15); // bright yellow Equator sign
      b.box(-4.2, 2.52, 2.74, 1.4, 0.22, 0.1, 0x171717); // black Equator 0° text bar
      // TWO NOBLE PROTECTED NORTHERN WHITE RHINOS (NAJIN & FATU)!
      for (const [rx, rz, dir] of [
        [-0.4, 0.9, 1],
        [2.6, 1.7, -1],
      ] as [number, number, number][]) {
        b.box(rx, 0.55, rz, 1.95, 1.25, 1.05, 0x94a3b8); // broad pale-grey armored rhino torso
        b.box(rx + dir * 1.15, 0.72, rz, 0.85, 0.75, 0.75, 0xa8b3c2); // wide square grazing snout
        b.box(rx + dir * 1.48, 1.42, rz, 0.22, 0.78, 0.22, 0xfef3c7); // iconic long front horn
        b.box(rx + dir * 1.12, 1.45, rz, 0.2, 0.38, 0.2, 0xe2e8f0); // secondary horn
      }
      // Flat-topped Laikipia whistling-thorn acacia tree
      b.box(4.6, 0.55, -0.4, 0.26, 1.7, 0.26, 0x78350f);
      b.box(4.6, 2.2, -0.4, 2.4, 0.42, 2.0, 0x15803d);
      return true;
    }

    case 'ke4watamu': {
      // Multi-layered crystal Indian Ocean lagoon plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.46, 0.8, 11.8, 0.18, 9.6, 0x06b6d4); // glowing turquoise lagoon
      b.box(-0.6, 0.52, 1.8, 9.4, 0.14, 6.2, 0x22d3ee, { opacity: 0.82 }); // radiant aqua shallows
      // Powdery white coral sandbar curving along the foreground shore
      b.box(-2.4, 0.55, 4.2, 7.6, 0.38, 2.6, 0xfefce8);
      b.box(2.2, 0.55, 4.7, 3.8, 0.28, 1.6, 0xfef9c3);
      // ICONIC WAVE-UNDERCUT FOSSIL-CORAL MUSHROOM ISLETS IN WATAMU BAY!
      for (const [ix, iz, scale] of [
        [-3.2, -1.8, 1.15],
        [2.6, -2.6, 0.9],
      ] as [number, number, number][]) {
        b.box(ix, 0.55, iz, 1.6 * scale, 1.4 * scale, 1.5 * scale, 0x9ca3af); // narrow wave-eroded stem
        b.box(ix, 0.55 + 1.4 * scale, iz, 3.1 * scale, 1.2 * scale, 2.8 * scale, 0xd6d3d1); // overhanging coral cap
        b.box(ix, 0.55 + 2.6 * scale, iz, 2.5 * scale, 0.65 * scale, 2.2 * scale, 0x15803d); // lush green bush crown
      }
      // Vibrant underwater Watamu Coral Gardens glowing in the turquoise bay!
      for (const [cx, cz, col] of [
        [0.4, 0.4, 0xf43f5e],
        [1.8, 1.1, 0xf97316],
        [3.1, 0.2, 0xa855f7],
        [1.1, -0.6, 0xfacc15],
        [3.6, 1.8, 0xec4899],
      ] as [number, number, number][]) {
        b.box(cx, 0.62, cz, 0.85, 0.45, 0.85, col, { emissive: col, emissiveIntensity: 0.35 });
      }
      // Graceful green sea turtles gliding over Turtle Bay
      for (const [tx, tz] of [
        [2.2, 2.6],
        [-0.4, -0.4],
      ] as [number, number][]) {
        b.box(tx, 0.68, tz, 0.65, 0.22, 0.8, 0x15803d);
        b.box(tx, 0.72, tz, 1.1, 0.1, 0.28, 0x22c55e); // swimming flippers
      }
      // Leaning coastal coconut palms on the white sandbar
      for (const px of [-5.0, -3.5]) {
        b.box(px, 0.9, 4.4, 0.22, 1.8, 0.22, 0x78350f);
        b.box(px + 0.2, 2.65, 4.4, 1.3, 0.45, 1.3, 0x16a34a);
      }
      return true;
    }

    case 'ke4turkana': {
      // Shimmering alkaline emerald "Jade Sea" of Lake Turkana!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0f766e);
      b.box(0, 0.48, 0, 12.2, 0.16, 11.0, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.25 });
      // Stark volcanic black basalt shore bar along front corner
      b.box(-4.2, 0.55, 4.3, 4.2, 0.42, 2.2, 0x292524);
      // ICONIC CENTRAL ISLAND VOLCANIC CONE RISING OUT OF THE JADE SEA!
      // Dark volcanic cinder island base
      b.box(0.2, 0.55, -0.4, 8.2, 1.2, 7.6, 0x44403c);
      b.box(0.2, 1.75, -0.4, 6.8, 1.35, 6.2, 0x57534e);
      // Raised caldera crater rim encircling a glowing turquoise Crater Lake!
      b.box(0.2, 3.1, -2.7, 5.4, 1.45, 1.3, 0x3f3f46); // north rim
      b.box(0.2, 3.1, 1.9, 5.4, 1.15, 1.2, 0x52525b); // south rim
      b.box(-2.3, 3.1, -0.4, 1.3, 1.55, 4.8, 0x44403c); // west rim peak
      b.box(2.7, 3.1, -0.4, 1.3, 1.35, 4.8, 0x52525b); // east rim
      b.box(-2.3, 4.65, -0.4, 1.0, 1.15, 2.2, 0x27272a); // jagged volcanic summit
      // Glowing turquoise Crocodile Crater Lake inside Central Island!
      b.box(0.2, 2.75, -0.4, 3.8, 0.45, 3.4, 0x2dd4bf, { emissive: 0x0d9488, emissiveIntensity: 0.45 });
      // Subtle volcanic sulfur steam wisp from the active rim
      b.box(-2.2, 5.8, -0.4, 0.75, 1.05, 0.75, 0xf8fafc, { opacity: 0.45 });
      b.box(-2.0, 6.85, -0.4, 1.05, 0.9, 1.05, 0xffffff, { opacity: 0.3 });
      // Tiny basking olive-green Nile crocodiles on the volcanic sand spit
      b.box(-3.6, 0.96, 4.1, 1.15, 0.22, 0.36, 0x4d7c0f);
      b.box(3.8, 0.65, 2.4, 0.95, 0.2, 0.34, 0x3f6212);
      return true;
    }

    case 'ke4fourteenfalls': {
      // Lush green Kenyan highland riverbank plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      // Swirling misty Athi River plunge basin in front
      b.box(0, 0.46, 2.4, 11.4, 0.22, 6.4, 0x0284c7);
      b.box(0, 0.54, 1.0, 10.6, 0.16, 2.8, 0x38bdf8);
      // Broad dark stepped basalt escarpment & upper Athi River shelf across the rear!
      b.box(0, 0.55, -3.2, 12.2, 3.4, 4.6, 0x334155);
      b.box(0, 3.95, -4.0, 11.6, 0.42, 3.0, 0x0369a1); // broad upper river feeding the rim
      // FOURTEEN DISTINCT PARALLEL SILVER-WHITE BASALT CASCADES!
      for (let i = 0; i < 7; i++) {
        const fx = -4.8 + i * 1.6;
        // Upper dark basalt divider pillar & foaming twin water curtains per bay (7 x 2 = 14 chutes!)
        b.box(fx - 0.35, 0.65, -0.95, 0.42, 3.4, 0.45, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
        b.box(fx + 0.35, 0.65, -0.82, 0.42, 3.3, 0.45, 0xf0f9ff, { emissive: 0x7dd3fc, emissiveIntensity: 0.35 });
        // Mid-fall dark basalt step ledge creating double spray bounce
        b.box(fx, 1.75, -0.65, 0.95, 0.45, 0.55, 0x1e293b);
        // Frothy white plunge mist pillow at the base of each cascade
        b.box(fx, 0.68, -0.15, 1.35, 0.38, 1.05, 0xffffff, { opacity: 0.82 });
      }
      // Dark volcanic river boulders & highland trees framing the amphitheater
      for (const [bx, bz] of [
        [-3.4, 3.2],
        [0.6, 3.6],
        [4.1, 2.8],
      ] as [number, number][]) {
        b.box(bx, 0.55, bz, 1.2, 0.72, 1.0, 0x475569);
      }
      for (const [tx, tz] of [
        [-5.6, -2.0],
        [5.6, -2.0],
        [-5.4, 3.8],
        [5.4, 4.0],
      ] as [number, number][]) {
        b.box(tx, 3.95 * (tz < 0 ? 1 : 0.15), tz, 0.3, 1.1, 0.3, 0x78350f);
        b.box(tx, 3.95 * (tz < 0 ? 1 : 0.15) + 1.0, tz, 1.5, 0.95, 1.5, 0x16a34a);
      }
      return true;
    }

    case 'ke4bogoria': {
      // Mineral-blue alkaline Rift soda lake & white sinter crust shore plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(2.0, 0.48, 1.2, 8.6, 0.16, 8.8, 0x0ea5e9);
      // Steep dark volcanic Siracho Escarpment rising dramatically on back left
      b.box(-3.6, 0.55, -3.6, 5.4, 4.4, 3.8, 0x44403c);
      b.box(-3.9, 4.95, -4.0, 4.2, 2.4, 2.8, 0x57534e);
      // White-and-ochre mineral sinter geyser shoreline along the left edge
      b.box(-3.2, 0.55, 1.4, 4.4, 0.45, 7.6, 0xe7e5e4);
      b.box(-2.8, 0.95, 0.6, 2.4, 0.22, 5.4, 0xfef3c7); // sulfur-tinted geothermal crust
      // ERUPTING 95°C BOILING RIFT GEYSERS WITH TALL STEAM PLUMES!
      for (const [gx, gz, gh] of [
        [-2.4, -0.4, 4.8],
        [-3.4, 2.2, 3.8],
        [-2.0, 3.8, 3.0],
      ] as [number, number, number][]) {
        // Boiling mineral pool crater
        b.box(gx, 1.0, gz, 1.1, 0.22, 1.1, 0x38bdf8, { emissive: 0x06b6d4, emissiveIntensity: 0.65 });
        // Vertical pressurized boiling water jet
        b.box(gx, 1.2, gz, 0.42, gh * 0.65, 0.42, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
        // Billowing white geothermal steam clouds at the top
        b.box(gx + 0.15, 1.2 + gh * 0.6, gz, 1.25, 1.0, 1.25, 0xffffff, { opacity: 0.72 });
        b.box(gx + 0.35, 1.2 + gh * 0.82, gz, 1.65, 0.9, 1.65, 0xf8fafc, { opacity: 0.48 });
      }
      // DAZZLING ELECTRIC-PINK CARPET OF LESSER FLAMINGOS WADING IN THE SHALLOWS!
      for (let i = 0; i < 16; i++) {
        const fx = 0.2 + (i % 4) * 1.25 + ((i * 7) % 3) * 0.22;
        const fz = -1.2 + Math.floor(i / 4) * 1.55 + ((i * 5) % 3) * 0.2;
        const pink = i % 2 === 0 ? 0xf472b6 : 0xec4899;
        b.box(fx, 0.64, fz, 0.12, 0.42, 0.12, 0xf9a8d4); // slender legs
        b.box(fx, 1.02, fz, 0.34, 0.26, 0.44, pink, { emissive: 0xdb2777, emissiveIntensity: 0.25 }); // vibrant flamingo body
        b.box(fx + 0.14, 1.24, fz, 0.14, 0.32, 0.14, 0xfbcfe8); // curved neck
      }
      return true;
    }

    case 'ke4chyulu': {
      // Rolling emerald "Green Hills of Africa" savanna plinth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x4d7c0f);
      // Dramatic jet-black recent Shetani lava flow apron along front-right corner!
      b.box(3.4, 0.55, 3.2, 5.4, 0.55, 4.4, 0x1c1917);
      b.box(3.8, 1.1, 2.8, 3.6, 0.65, 2.8, 0x292524);
      // Dark arched Leviathan Cave lava-tube portal carved into the black basalt ridge
      b.box(3.4, 0.65, 4.4, 1.35, 1.05, 0.65, 0x09090b);
      b.box(3.4, 1.7, 4.2, 1.9, 0.35, 0.9, 0x44403c);
      // SWEEPING CHAIN OF VELVET EMERALD HOLOCENE VOLCANIC CINDER CONES!
      // Tallest rear-left emerald volcanic cone with recessed crater
      b.box(-2.8, 0.55, -2.0, 6.4, 2.0, 6.2, 0x16a34a);
      b.box(-2.8, 2.55, -2.0, 4.8, 1.9, 4.6, 0x22c55e);
      b.box(-2.8, 4.45, -2.0, 3.2, 1.5, 3.0, 0x15803d);
      b.box(-2.8, 5.95, -2.0, 1.8, 0.55, 1.8, 0x166534); // dark cloud-forest crater crown
      // Middle rolling velvet-green cinder cone
      b.box(2.6, 0.55, -2.4, 5.4, 1.8, 5.0, 0x22c55e);
      b.box(2.6, 2.35, -2.4, 3.8, 1.6, 3.6, 0x4ade80);
      b.box(2.6, 3.95, -2.4, 2.2, 1.1, 2.0, 0x16a34a);
      // Foreground left emerald volcanic hillock
      b.box(-3.2, 0.55, 2.8, 4.6, 1.4, 4.0, 0x16a34a);
      b.box(-3.2, 1.95, 2.8, 2.8, 1.05, 2.5, 0x4ade80);
      // Drifting translucent white highland cloud-forest mist ribbons around the peaks
      b.box(-1.6, 5.6, -0.4, 2.6, 0.45, 1.4, 0xffffff, { opacity: 0.52 });
      b.box(2.4, 4.8, -1.2, 2.4, 0.4, 1.3, 0xf8fafc, { opacity: 0.45 });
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
