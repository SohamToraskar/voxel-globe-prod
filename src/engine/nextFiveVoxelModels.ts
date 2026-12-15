import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Japan, United Kingdom, Mexico, Thailand, and Australia (44 models)
export function buildNextFiveVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇯🇵 JAPAN
    // ==========================================
    case 'mtfuji': {
      b.box(0, 0, 0, 12.2, 0.75, 11.4, 0x2d6a4f);
      // Iconic symmetrical snow-crowned Mount Fuji cone
      b.box(-1.2, 0.75, -1.8, 8.6, 2.2, 6.6, 0x334155);
      b.box(-1.2, 2.95, -1.8, 6.4, 2.2, 5.0, 0x475569);
      b.box(-1.2, 5.15, -1.8, 4.2, 2.0, 3.4, 0xf8fafc); // iconic snow cap
      b.box(-1.2, 7.15, -1.8, 2.2, 1.3, 2.0, 0xffffff);
      // 5-story vermilion Chureito Pagoda in foreground right
      const red = 0xdc2626;
      const roof = 0x1e293b;
      for (let i = 0; i < 4; i++) {
        const w = 2.4 - i * 0.3;
        b.box(3.4, 0.75 + i * 1.45, 2.2, w, 1.0, w, red);
        b.box(3.4, 1.75 + i * 1.45, 2.2, w + 0.75, 0.45, w + 0.75, roof);
      }
      b.box(3.4, 6.55, 2.2, 0.35, 1.4, 0.35, 0xfbbf24);
      // Pink sakura cherry blossom trees
      for (const s of [{ x: -3.2, z: 3.0 }, { x: 0.4, z: 3.4 }]) {
        b.box(s.x, 0.75, s.z, 0.5, 2.0, 0.5, 0x78350f);
        b.box(s.x, 2.5, s.z, 2.4, 1.6, 2.4, 0xf9a8d4);
        b.box(s.x, 3.9, s.z, 1.5, 0.9, 1.5, 0xfbcfe8);
      }
      return true;
    }

    case 'himeji': {
      b.box(0, 0, 0, 11.4, 0.7, 10.6, 0x3b7a4a);
      // Curved granite samurai fortress base
      b.box(0, 0.7, 0, 8.6, 2.2, 7.8, 0x64748b);
      b.box(0, 2.9, 0, 7.4, 1.0, 6.6, 0x94a3b8);
      const white = 0xf8fafc;
      const roof = 0x334155;
      // Tiered soaring White Heron eaves
      b.box(0, 3.9, 0, 6.2, 1.5, 5.4, white);
      b.box(0, 5.4, 0, 6.8, 0.65, 6.0, roof);
      b.box(0, 6.05, 0, 4.8, 1.4, 4.2, white);
      b.box(0, 7.45, 0, 5.4, 0.65, 4.8, roof);
      b.box(0, 8.1, 0, 3.4, 1.3, 3.0, white);
      b.box(0, 9.4, 0, 4.0, 0.65, 3.6, roof);
      b.box(0, 10.05, 0, 2.2, 1.2, 2.0, white);
      b.box(0, 11.25, 0, 2.8, 0.7, 2.4, roof);
      return true;
    }

    case 'sapporo': {
      b.box(0, 0, 0, 11.8, 0.8, 11.0, 0xe2e8f0); // winter snow plaza
      const ice = 0xbae6fd;
      const snow = 0xf8fafc;
      // Illuminated carved Snow Festival ice palace!
      b.box(0, 0.8, -0.6, 8.2, 3.4, 5.0, snow);
      b.box(0, 1.4, 1.95, 2.6, 2.2, 0.25, ice, { emissive: 0x38bdf8, emissiveIntensity: 0.75 });
      b.corners(3.4, 4.2, 1.6, 2.8, 1.6, ice, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      b.box(0, 4.2, -0.6, 4.6, 3.2, 3.6, snow);
      b.box(0, 7.4, -0.6, 2.4, 2.4, 2.4, ice, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 });
      // Frosted Hokkaido evergreen pines
      for (const px of [-4.4, 4.4]) {
        b.box(px, 0.8, 3.2, 1.8, 2.2, 1.8, 0x166534);
        b.box(px, 3.0, 3.2, 1.2, 1.6, 1.2, 0xf8fafc);
      }
      return true;
    }

    case 'miyajima': {
      // Calm Seto Inland Sea tidal waters
      b.box(0, 0, 0, 12.2, 0.6, 11.4, 0x0e7490, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      const vermilion = 0xe6392e;
      const black = 0x1e293b;
      // Giant floating O-Torii camphor columns + support legs
      b.box(-3.2, 0.6, 0, 1.2, 7.6, 1.2, vermilion);
      b.box(3.2, 0.6, 0, 1.2, 7.6, 1.2, vermilion);
      b.box(-3.2, 0.6, 1.4, 0.65, 4.2, 0.65, vermilion);
      b.box(-3.2, 0.6, -1.4, 0.65, 4.2, 0.65, vermilion);
      b.box(3.2, 0.6, 1.4, 0.65, 4.2, 0.65, vermilion);
      b.box(3.2, 0.6, -1.4, 0.65, 4.2, 0.65, vermilion);
      // Lower tie beam + curved dark-capped grand lintel
      b.box(0, 6.2, 0, 8.8, 0.8, 0.9, vermilion);
      b.box(0, 7.0, 0, 1.1, 1.2, 0.5, black);
      b.box(0, 8.2, 0, 10.2, 0.9, 1.3, vermilion);
      b.box(0, 9.1, 0, 10.8, 0.55, 1.4, black);
      b.box(-5.2, 9.6, 0, 1.1, 0.45, 1.4, black);
      b.box(5.2, 9.6, 0, 1.1, 0.45, 1.4, black);
      return true;
    }

    case 'okinawa': {
      // Kerama Blue coral lagoon + sandy beach + crimson Ryukyu Shuri Gate + palm
      b.box(0, 0, 2.4, 12.2, 0.5, 5.8, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 0, -2.4, 12.2, 0.85, 5.2, 0xfef3c7);
      // Crimson Ryukyu Shuri Gate
      const crimson = 0xdc2626;
      b.box(-3.2, 0.85, -2.2, 0.8, 3.8, 0.8, crimson);
      b.box(0.8, 0.85, -2.2, 0.8, 3.8, 0.8, crimson);
      b.box(-1.2, 4.65, -2.2, 5.8, 0.95, 1.6, 0xb91c1c);
      b.box(-1.2, 5.6, -2.2, 4.0, 0.85, 1.2, crimson);
      b.box(-1.2, 6.45, -2.2, 4.6, 0.4, 1.4, 0xfbbf24);
      // Tropical Okinawan palm & reef coral
      b.box(3.8, 0.85, -2.0, 0.5, 3.8, 0.5, 0x92400e);
      b.box(3.8, 4.65, -2.0, 2.8, 0.45, 0.85, 0x22c55e);
      b.box(3.8, 4.65, -2.0, 0.85, 0.45, 2.8, 0x16a34a);
      b.box(2.4, 0.5, 3.2, 1.8, 0.45, 1.4, 0xf472b6);
      return true;
    }

    case 'shibuya': {
      // Iconic Shibuya black asphalt + crisp white scramble crosswalk stripes
      b.box(0, 0, 0, 12.0, 0.6, 11.4, 0x1e293b);
      for (let i = -3; i <= 3; i++) {
        b.box(i * 1.1, 0.6, 2.6, 0.55, 0.08, 2.6, 0xf8fafc);
        b.box(2.4, 0.6, i * 0.9 + 1.5, 2.4, 0.08, 0.45, 0xf8fafc);
      }
      // Glowing neon skyscrapers framing the scramble
      b.box(-3.8, 0.6, -2.8, 3.2, 7.6, 3.2, 0x0f172a);
      b.box(-3.8, 3.6, -1.15, 2.6, 3.4, 0.2, 0xec4899, { emissive: 0xec4899, emissiveIntensity: 1.0 });
      b.box(0.2, 0.6, -3.4, 3.6, 9.2, 3.0, 0x1e293b);
      b.box(0.2, 4.8, -1.85, 2.8, 3.8, 0.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 1.0 });
      b.box(4.0, 0.6, -2.6, 3.0, 6.4, 3.0, 0x0f172a);
      b.box(4.0, 3.2, -1.05, 2.4, 2.6, 0.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      return true;
    }

    case 'osakacastle': {
      // Blue stone moat + sakura blossoms + emerald & gold keep
      b.box(0, 0, 0, 12.2, 0.55, 11.6, 0x0284c7);
      b.box(0, 0.55, 0, 8.6, 2.2, 8.2, 0x64748b);
      const white = 0xf8fafc;
      const emerald = 0x10b981;
      const gold = 0xfbbf24;
      b.box(0, 2.75, 0, 6.0, 1.8, 5.6, white);
      b.box(0, 4.55, 0, 6.8, 0.65, 6.4, emerald);
      b.box(0, 5.2, 0, 4.6, 1.8, 4.4, white);
      b.box(0, 7.0, 0, 5.4, 0.65, 5.2, emerald);
      b.box(0, 7.65, 0, 3.2, 1.6, 3.0, 0x1e293b); // black & gold top floor
      b.box(0, 8.2, 0, 3.4, 0.45, 3.2, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0, 9.25, 0, 4.0, 0.75, 3.8, emerald);
      b.box(0, 10.0, 0, 0.6, 0.85, 0.6, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Pink sakura trees on moat corners
      b.box(-4.6, 0.55, 4.2, 1.8, 2.2, 1.8, 0xf9a8d4);
      b.box(4.6, 0.55, 4.2, 1.8, 2.2, 1.8, 0xfbcfe8);
      return true;
    }

    case 'beppu': {
      b.box(0, 0, 0, 11.8, 0.75, 11.0, 0x57534e);
      // Glowing cobalt-blue Sea Hell onsen pond
      b.box(1.4, 0.65, 1.6, 7.2, 0.3, 6.4, 0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.65 });
      // Billowing white geothermal steam clouds
      b.box(1.2, 2.0, 1.6, 2.2, 1.5, 2.2, 0xf8fafc, { opacity: 0.75 });
      b.box(2.2, 3.8, 1.2, 2.6, 1.4, 2.4, 0xffffff, { opacity: 0.65 });
      // Traditional cedar Japanese onsen pavilion
      b.box(-3.2, 0.75, -2.4, 4.4, 2.8, 4.0, 0x92400e);
      b.box(-3.2, 3.55, -2.4, 5.2, 0.85, 4.8, 0x334155);
      b.box(-3.2, 1.5, -0.35, 2.2, 1.2, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      return true;
    }

    case 'shirakawa': {
      b.box(0, 0, 0, 12.0, 0.8, 11.0, 0xe2e8f0); // snow-blanketed alpine valley
      // Two steep 60-degree Gassho-zukuri snow-covered farmhouses
      const houses = [
        { x: -2.2, z: -0.6, s: 1.05 },
        { x: 3.0, z: 1.4, s: 0.8 },
      ];
      for (const h of houses) {
        b.box(h.x, 0.8, h.z, 3.6 * h.s, 1.6 * h.s, 4.6 * h.s, 0x78350f);
        b.box(h.x, 1.2, h.z + 2.35 * h.s, 1.6 * h.s, 0.85 * h.s, 0.2, 0xfef08a, {
          emissive: 0xf59e0b,
          emissiveIntensity: 0.95,
        });
        for (let i = 0; i < 4; i++) {
          b.box(
            h.x,
            0.8 + (1.6 + i * 1.1) * h.s,
            h.z,
            (4.4 - i * 1.0) * h.s,
            1.15 * h.s,
            (5.0 - i * 0.25) * h.s,
            i % 2 === 0 ? 0xf8fafc : 0xe2e8f0
          );
        }
      }
      return true;
    }

    // ==========================================
    // 🇬🇧 UNITED KINGDOM
    // ==========================================
    case 'towerbridge': {
      b.box(0, 0, 0, 14.0, 0.55, 6.2, 0x0c4a6e); // River Thames
      const stone = 0xd6c3a5;
      const slate = 0x334155;
      const skyBlue = 0x38bdf8;
      // Roadway deck + twin Gothic stone towers
      b.box(0, 2.2, 0, 13.6, 0.55, 2.0, 0x475569);
      for (const tx of [-3.4, 3.4]) {
        b.box(tx, 0.55, 0, 2.4, 7.2, 2.6, stone);
        b.box(tx, 7.75, 0, 2.6, 1.6, 2.8, slate);
        b.box(tx, 9.35, 0, 1.2, 1.4, 1.2, slate);
      }
      // Twin high panoramic glass walkways between towers
      b.box(0, 6.6, -0.7, 5.2, 0.65, 0.55, skyBlue);
      b.box(0, 6.6, 0.7, 5.2, 0.65, 0.55, skyBlue);
      // Iconic powder-blue suspension chains sweeping down to shore
      for (let i = 1; i <= 3; i++) {
        const y = 6.2 - i * 1.15;
        b.box(-3.4 - i * 1.1, y, -0.95, 1.0, 0.35, 0.3, skyBlue);
        b.box(-3.4 - i * 1.1, y, 0.95, 1.0, 0.35, 0.3, skyBlue);
        b.box(3.4 + i * 1.1, y, -0.95, 1.0, 0.35, 0.3, skyBlue);
        b.box(3.4 + i * 1.1, y, 0.95, 1.0, 0.35, 0.3, skyBlue);
      }
      return true;
    }

    case 'edinburgh': {
      b.box(0, 0, 0, 11.8, 0.8, 10.6, 0x166534);
      // Sheer black volcanic Castle Rock plug
      b.box(0, 0.8, 0, 9.4, 2.8, 7.8, 0x334155);
      b.box(0, 3.6, 0, 7.6, 2.2, 6.2, 0x475569);
      // Dark stone Scottish royal fortress & battlements
      const stone = 0x94a3b8;
      const slate = 0x1e293b;
      b.box(0, 5.8, 0, 6.6, 2.8, 4.8, stone);
      b.box(-2.4, 8.6, 0, 2.0, 2.2, 2.2, 0x64748b);
      b.box(1.8, 8.6, -0.4, 2.6, 2.0, 2.4, stone);
      b.box(1.8, 10.6, -0.4, 2.8, 0.9, 2.6, slate);
      // Scottish blue Saltire flag atop keep
      b.box(-2.4, 10.8, 0, 0.25, 1.8, 0.25, 0xe2e8f0);
      b.box(-1.8, 11.7, 0, 1.2, 0.7, 0.2, 0x2563eb);
      return true;
    }

    case 'lochness': {
      // Deep sapphire Loch Ness + misty purple-green Highland glens + Urquhart ruin + cute Nessie!
      b.box(0, 0, 1.4, 12.2, 0.6, 8.4, 0x1d4ed8);
      b.box(0, 0, -3.2, 12.2, 2.2, 3.6, 0x166534);
      b.box(-2.6, 2.2, -3.4, 5.8, 1.8, 2.8, 0x6b21a8); // purple Scottish heather hill
      // Urquhart Castle stone lookout tower on shore
      b.box(-4.2, 0.6, -1.4, 2.2, 3.8, 2.2, 0x94a3b8);
      // Playful emerald Loch Ness Monster (Nessie) arches & head peeking out of water!
      const nessie = 0x10b981;
      b.box(-1.0, 0.6, 2.2, 1.4, 1.1, 1.0, nessie); // hump 1
      b.box(1.2, 0.6, 2.4, 1.5, 1.3, 1.0, nessie); // hump 2
      b.box(3.4, 0.6, 2.2, 0.9, 2.8, 0.9, nessie); // long neck
      b.box(4.0, 3.1, 2.2, 1.5, 0.85, 0.9, 0x34d399); // cute head
      return true;
    }

    case 'giantscauseway': {
      b.box(0, 0, 2.2, 12.2, 0.55, 6.2, 0x0369a1); // North Atlantic surf
      b.box(0, 0.55, 0.4, 12.2, 0.2, 1.2, 0xbae6fd);
      b.box(0, 0, -3.0, 12.2, 3.8, 4.0, 0x15803d); // emerald Antrim cliffs
      // Iconic stepped interlocking dark volcanic basalt columns!
      const cols = [0x334155, 0x1e293b, 0x475569];
      for (let r = 0; r < 5; r++) {
        for (let c = -4; c <= 4; c++) {
          const h = Math.max(0.7, 4.4 - r * 0.78 + ((Math.abs(c * 5 + r * 3)) % 3) * 0.35);
          b.box(c * 1.18, 0.55, -1.6 + r * 1.05, 1.05, h, 0.98, cols[(Math.abs(c) + r) % 3]);
        }
      }
      return true;
    }

    case 'snowdonia': {
      b.box(0, 0, 0, 12.2, 0.85, 11.0, 0x15803d);
      // Rugged emerald Snowdonia mountain peaks behind
      b.box(-1.4, 0.85, -2.4, 8.2, 3.6, 4.6, 0x166534);
      b.box(-1.8, 4.45, -2.6, 5.4, 2.8, 3.4, 0x475569);
      b.box(-1.8, 7.25, -2.6, 2.6, 1.6, 2.0, 0xcbd5e1);
      // Conwy Castle medieval stone walls & drum towers in foreground
      const stone = 0x94a3b8;
      b.box(1.4, 0.85, 2.2, 6.8, 2.6, 3.2, stone);
      b.box(-1.8, 0.85, 2.2, 1.5, 4.4, 1.5, 0x64748b);
      b.box(1.4, 0.85, 2.2, 1.5, 4.8, 1.5, stone);
      b.box(4.6, 0.85, 2.2, 1.5, 4.4, 1.5, 0x64748b);
      b.box(1.4, 5.65, 2.2, 0.25, 1.4, 0.25, 0xe2e8f0);
      b.box(2.0, 6.4, 2.2, 1.2, 0.7, 0.2, 0xdc2626); // Welsh red banner
      return true;
    }

    case 'cornwall': {
      b.box(0, 0, 1.4, 12.2, 0.55, 8.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      b.box(0, 0, -3.2, 12.2, 0.9, 3.4, 0xf2d18c); // golden Cornish beach
      // Cobblestone tidal causeway leading to St. Michael's Mount island castle
      b.box(-1.4, 0.55, -0.4, 1.2, 0.35, 3.6, 0x94a3b8);
      b.box(-1.6, 0.55, 2.2, 4.8, 2.2, 4.4, 0x475569);
      b.box(-1.6, 2.75, 2.2, 3.2, 2.2, 3.0, 0xd6cfc2);
      b.box(-1.6, 4.95, 2.2, 1.6, 1.8, 1.6, 0x94a3b8);
      // Red & white striped Cornish coastal lighthouse
      b.box(4.0, 0.9, -2.6, 1.6, 1.4, 1.6, 0xf8fafc);
      b.box(4.0, 2.3, -2.6, 1.5, 1.4, 1.5, 0xef4444);
      b.box(4.0, 3.7, -2.6, 1.4, 1.4, 1.4, 0xf8fafc);
      b.box(4.0, 5.1, -2.6, 1.1, 0.9, 1.1, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.2 });
      return true;
    }

    case 'lakedistrict': {
      b.box(0, 0, 1.6, 12.0, 0.55, 7.6, 0x0369a1); // mirror Windermere lake
      b.box(0, 0, -2.8, 12.0, 2.2, 4.4, 0x15803d); // emerald English fells
      b.box(-2.4, 2.2, -3.2, 6.2, 2.2, 3.2, 0x166534);
      // Stone Lakeland cottage with slate roof
      b.box(-2.4, 0.55, -0.8, 3.6, 2.2, 2.8, 0xd6cfc2);
      b.box(-2.4, 2.75, -0.8, 4.0, 0.9, 3.2, 0x334155);
      b.box(-2.4, 1.2, 0.65, 1.0, 0.8, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Wooden jetty & tiny rowboat
      b.box(1.6, 0.55, 1.8, 1.1, 0.4, 3.6, 0x92400e);
      b.box(3.4, 0.55, 2.8, 1.4, 0.45, 2.4, 0xf8fafc);
      return true;
    }

    case 'oxford': {
      b.box(0, 0, 0, 11.2, 0.7, 11.2, 0x475569);
      const honey = 0xe3c28d;
      const shade = 0xc9a671;
      const lead = 0x475569;
      // Iconic circular Cotswold-stone Radcliffe Camera rotunda
      b.box(0, 0.7, 0, 6.8, 1.8, 6.8, shade);
      b.box(0, 2.5, 0, 6.0, 3.4, 6.0, honey);
      b.box(0, 5.9, 0, 6.4, 0.6, 6.4, shade);
      b.box(0, 6.5, 0, 4.6, 2.2, 4.6, lead);
      b.box(0, 8.7, 0, 2.8, 1.2, 2.8, 0x64748b);
      b.box(0, 9.9, 0, 1.2, 1.6, 1.2, honey);
      return true;
    }

    // ==========================================
    // 🇲🇽 MEXICO
    // ==========================================
    case 'tulum': {
      // Electric turquoise Caribbean Sea + powdery white sand + Maya cliffside El Castillo!
      b.box(0, 0, 2.6, 12.2, 0.5, 5.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      b.box(0, 0, -2.0, 12.2, 0.85, 5.2, 0xf8fafc); // white Riviera Maya beach
      b.box(-2.4, 0.85, -2.4, 6.8, 3.0, 4.4, 0xd6cfc2); // 12m white sea cliff
      b.box(-2.4, 3.85, -2.4, 4.2, 1.4, 3.6, 0xc9beab); // stepped temple base
      b.box(-2.4, 5.25, -2.4, 2.8, 2.0, 2.4, 0xe7dec8); // Maya El Castillo shrine
      // Tropical palm trees
      b.box(3.8, 0.85, -1.6, 0.5, 4.0, 0.5, 0x92400e);
      b.box(3.8, 4.85, -1.6, 3.0, 0.45, 0.85, 0x22c55e);
      b.box(3.8, 4.85, -1.6, 0.85, 0.45, 3.0, 0x16a34a);
      return true;
    }

    case 'teotihuacan': {
      b.box(0, 0, 0, 12.2, 0.7, 12.2, 0x857f5b);
      const lavaStone = 0xa89b88;
      const dark = 0x7a6e5e;
      // Colossal 5-tiered volcanic Pyramid of the Sun
      for (let i = 0; i < 5; i++) {
        const w = 9.8 - i * 1.65;
        b.box(0, 0.7 + i * 1.45, -0.4, w, 1.45, w, i % 2 === 0 ? lavaStone : dark);
      }
      // Broad frontal ceremonial staircase
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.7 + i * 1.45, 4.7 - i * 0.8, 2.2, 1.4, 0.9, 0xcabca6);
      }
      return true;
    }

    case 'bellasartes': {
      b.box(0, 0, 0, 11.8, 0.7, 10.6, 0x475569);
      const marble = 0xf8fafc;
      const domeOrange = 0xf97316;
      const gold = 0xfbbf24;
      b.box(0, 0.7, 0, 9.6, 3.6, 6.8, marble);
      b.box(0, 4.3, 0, 7.2, 1.4, 5.4, 0xe2e8f0);
      // Radiant golden-orange Art Nouveau cupola!
      b.box(0, 5.7, 0, 4.4, 2.0, 4.4, domeOrange, { emissive: 0xea580c, emissiveIntensity: 0.4 });
      b.box(0, 7.7, 0, 2.6, 1.2, 2.6, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(-3.6, 4.3, 1.6, 2.0, 1.6, 2.0, domeOrange);
      b.box(3.6, 4.3, 1.6, 2.0, 1.6, 2.0, domeOrange);
      return true;
    }

    case 'caboarch': {
      // Twin oceans (Pacific deep blue + Sea of Cortez turquoise) + dramatic golden El Arco!
      b.box(0, 0, 0, 12.6, 0.55, 11.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      const goldRock = 0xd9a966;
      const darkRock = 0xb58648;
      // Left tall fin + right pillar + dramatic sea arch bridge
      b.box(-3.4, 0.55, -0.4, 3.4, 6.6, 3.2, goldRock);
      b.box(-3.6, 7.15, -0.4, 2.0, 2.2, 2.0, darkRock);
      b.box(2.2, 0.55, -0.4, 2.4, 4.8, 2.6, goldRock);
      b.box(-0.6, 3.6, -0.4, 4.4, 1.6, 2.4, darkRock); // iconic El Arco span!
      // Lover's Beach sand strip & Baja yacht
      b.box(-4.2, 0.55, 2.8, 3.2, 0.65, 2.6, 0xfef3c7);
      b.box(3.2, 0.55, 3.4, 2.4, 0.5, 1.1, 0xffffff);
      return true;
    }

    case 'guanajuato': {
      b.box(0, 0, 0, 12.0, 0.9, 10.6, 0x78716c);
      // Stacked joyful Mexican colonial rainbow hillside homes!
      const houses = [
        { x: -3.6, y: 0.9, z: 2.0, h: 2.6, col: 0xec4899 }, // magenta
        { x: -1.0, y: 0.9, z: 2.4, h: 2.2, col: 0x06b6d4 }, // turquoise
        { x: 2.2, y: 0.9, z: 2.2, h: 2.8, col: 0xf97316 }, // coral orange
        { x: 4.2, y: 0.9, z: 1.4, h: 2.4, col: 0x3b82f6 }, // cobalt
        { x: -3.2, y: 2.6, z: -1.6, h: 3.0, col: 0x22c55e }, // emerald
        { x: 3.4, y: 2.6, z: -1.6, h: 3.2, col: 0xa855f7 }, // violet
      ];
      for (const h of houses) {
        b.box(h.x, h.y, h.z, 2.4, h.h, 2.2, h.col);
      }
      // Iconic canary-yellow Basilica of Our Lady of Guanajuato at center
      b.box(0, 1.8, -0.8, 3.8, 4.4, 3.4, 0xfacc15);
      b.box(0, 6.2, -0.8, 2.2, 1.8, 2.2, 0xdc2626); // crimson dome
      b.box(-1.5, 6.2, 0.4, 1.1, 2.4, 1.1, 0xfde047);
      b.box(1.5, 6.2, 0.4, 1.1, 2.4, 1.1, 0xfde047);
      return true;
    }

    case 'oaxaca': {
      b.box(0, 0, 0, 12.0, 1.2, 11.0, 0x65a30d); // Monte Alban leveled ridge
      const stone = 0xc9b99c;
      b.box(0, 1.2, -1.6, 8.2, 2.2, 4.4, stone);
      b.box(0, 3.4, -1.6, 5.4, 1.8, 3.2, 0xa89b88);
      b.box(-3.6, 1.2, 2.0, 2.6, 1.8, 2.4, stone);
      b.box(3.6, 1.2, 2.0, 2.6, 1.8, 2.4, stone);
      // Blue-teal Oaxacan agave rosettes along valley slopes
      for (const ax of [-3.4, -1.2, 1.2, 3.4]) {
        b.box(ax, 1.2, 4.2, 1.1, 1.2, 1.1, 0x0d9488);
      }
      return true;
    }

    case 'coppercanyon': {
      b.box(0, 0, 0, 12.4, 0.6, 10.6, 0x0e7490);
      // Sheer copper-crimson canyon cliffs
      b.box(-4.2, 0.6, 0, 4.0, 5.8, 9.6, 0xb45309);
      b.box(-4.4, 6.4, 0, 3.2, 1.6, 8.6, 0x166534);
      b.box(4.2, 0.6, 0, 4.0, 5.8, 9.6, 0x9a3412);
      b.box(4.4, 6.4, 0, 3.2, 1.6, 8.6, 0x15803d);
      // Iconic Chepe railway steel viaduct & bright train crossing the gorge!
      b.box(0, 4.4, 0, 9.6, 0.65, 1.6, 0x475569);
      b.box(-1.6, 0.6, 0, 0.75, 3.8, 1.2, 0x64748b);
      b.box(1.6, 0.6, 0, 0.75, 3.8, 1.2, 0x64748b);
      b.box(0, 5.05, 0, 4.8, 1.0, 1.1, 0xef4444); // Chepe Express train!
      b.box(0, 5.4, 0.58, 4.0, 0.35, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'palenque': {
      b.box(0, 0, 0, 12.0, 0.75, 11.4, 0x14532d); // dense Chiapas rainforest
      const lime = 0xd6cfc2;
      // Nine-stepped Temple of the Inscriptions
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.75 + i * 1.1, 0, 7.6 - i * 1.1, 1.1, 6.2 - i * 0.9, i % 2 === 0 ? lime : 0xb8afa3);
      }
      b.box(0, 6.25, 0, 3.4, 2.0, 2.2, 0xe7e0d2);
      // Lush tropical jungle canopy flanking the pyramid
      for (const t of [{ x: -4.4, z: -3.2 }, { x: 4.4, z: -3.0 }, { x: -4.2, z: 3.2 }]) {
        b.box(t.x, 0.75, t.z, 0.8, 3.2, 0.8, 0x78350f);
        b.box(t.x, 3.8, t.z, 3.0, 2.2, 3.0, 0x16a34a);
      }
      return true;
    }

    case 'angelmexico': {
      b.box(0, 0, 0, 9.6, 0.7, 9.6, 0x475569);
      b.box(0, 0.7, 0, 6.6, 1.2, 6.6, 0xcbd5e1);
      b.box(0, 1.9, 0, 4.2, 2.6, 4.2, 0xe2e8f0);
      b.box(0, 4.5, 0, 1.7, 8.6, 1.7, 0xf8fafc); // 45m marble column
      b.box(0, 13.1, 0, 2.4, 0.8, 2.4, 0xe2e8f0);
      // Radiant 24k gold Winged Victory statue
      const gold = 0xfbbf24;
      b.box(0, 13.9, 0, 1.0, 2.4, 1.0, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(0, 15.2, -0.4, 3.8, 1.4, 0.45, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.85 }); // golden wings!
      return true;
    }

    // ==========================================
    // 🇹🇭 THAILAND
    // ==========================================
    case 'grandpalace': {
      b.box(0, 0, 0, 12.0, 0.7, 11.2, 0xf8fafc);
      // Gleaming Golden Phra Si Rattana Chedi bell stupa
      const gold = 0xfbbf24;
      b.box(-2.8, 0.7, -0.4, 3.8, 2.0, 3.8, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(-2.8, 2.7, -0.4, 2.8, 2.2, 2.8, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(-2.8, 4.9, -0.4, 1.4, 2.6, 1.4, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(-2.8, 7.5, -0.4, 0.55, 2.4, 0.55, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.0 });
      // Emerald & saffron-orange multi-tiered Siamese royal chapel
      b.box(2.4, 0.7, 0.6, 4.6, 3.2, 5.4, 0xf8fafc);
      b.box(2.4, 3.9, 0.6, 5.4, 1.2, 6.2, 0xea580c); // saffron roof
      b.box(2.4, 5.1, 0.6, 4.0, 1.1, 5.0, 0x10b981); // emerald trim roof
      b.box(2.4, 6.2, 0.6, 2.2, 1.0, 3.8, 0xea580c);
      b.box(2.4, 7.2, 3.2, 0.45, 1.4, 0.45, gold); // golden chofa finial
      return true;
    }

    case 'phiphi': {
      // Crystal turquoise Maya Bay + towering jungle-draped karst cliffs + ribboned longtail boat!
      b.box(0, 0, 1.4, 12.2, 0.55, 8.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.4 });
      b.box(0, 0, -2.6, 12.2, 0.8, 3.4, 0xfef3c7); // powdery white cove beach
      // Dramatic twin 100m vertical limestone karst cliffs enclosing the bay
      b.box(-4.2, 0.55, -1.0, 3.4, 6.8, 6.2, 0x57534e);
      b.box(-4.2, 7.35, -1.0, 3.6, 1.2, 6.4, 0x15803d);
      b.box(4.2, 0.55, -1.4, 3.4, 6.0, 5.4, 0x44403c);
      b.box(4.2, 6.55, -1.4, 3.6, 1.2, 5.6, 0x166534);
      // Iconic wooden Thai Longtail boat with colorful silk ribbons!
      b.box(0.4, 0.55, 2.2, 1.3, 0.6, 4.0, 0x92400e);
      b.box(0.4, 1.15, 4.2, 0.45, 1.6, 0.45, 0xb45309); // soaring prow
      b.box(0.4, 2.1, 4.2, 0.7, 0.5, 0.5, 0xf43f5e); // silk ribbons!
      b.box(0.4, 1.6, 4.2, 0.7, 0.4, 0.5, 0xfacc15);
      return true;
    }

    case 'whitetemple': {
      b.box(0, 0, 0, 12.0, 0.55, 11.4, 0x0284c7); // koi reflecting pond
      const snow = 0xffffff;
      const silver = 0xe0f2fe;
      // Sculpted pure-white Bridge of Rebirth
      b.box(0, 0.55, 3.4, 1.8, 0.65, 4.4, snow);
      // All-white mirrored Wat Rong Khun tiered Lanna sanctuary
      b.box(0, 0.55, -1.0, 6.6, 3.2, 5.8, snow);
      b.box(0, 3.75, -1.0, 7.6, 1.2, 6.6, silver, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      b.box(0, 4.95, -1.0, 5.4, 1.2, 5.2, snow);
      b.box(0, 6.15, -1.0, 3.4, 1.2, 4.0, silver, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(0, 7.35, -1.0, 1.6, 1.6, 2.4, snow);
      b.box(0, 8.95, 1.2, 0.45, 1.8, 0.45, snow);
      return true;
    }

    case 'watarun': {
      b.box(0, 0, 2.8, 12.0, 0.55, 4.2, 0x0e7490); // Chao Phraya river
      b.box(0, 0, -1.6, 11.4, 0.85, 7.8, 0xe2e8f0);
      const porcelain = 0xf5efe6;
      const floral = 0xfda4af;
      // 79 m central porcelain-inlaid Khmer prang
      for (let i = 0; i < 6; i++) {
        const w = 4.4 - i * 0.58;
        b.box(0, 0.85 + i * 1.45, -1.4, w, 1.45, w, i % 2 === 0 ? porcelain : floral);
      }
      b.box(0, 9.55, -1.4, 0.55, 1.8, 0.55, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Four guardian corner prangs
      for (const c of [{ x: -3.2, z: 0.6 }, { x: 3.2, z: 0.6 }, { x: -3.2, z: -3.4 }, { x: 3.2, z: -3.4 }]) {
        b.box(c.x, 0.85, c.z, 1.8, 4.4, 1.8, porcelain);
        b.box(c.x, 5.25, c.z, 1.0, 1.8, 1.0, floral);
      }
      return true;
    }

    case 'railay': {
      b.box(0, 0, 2.0, 12.2, 0.5, 6.8, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 0, -2.4, 12.2, 0.85, 4.6, 0xf2c97d);
      // Iconic offshore overhanging limestone climbing spire!
      b.box(2.8, 0.5, 1.8, 2.2, 4.0, 2.2, 0x78716c);
      b.box(2.8, 4.5, 1.8, 3.2, 2.8, 2.8, 0x57534e); // dramatic mushroom overhang
      b.box(2.8, 7.3, 1.8, 3.4, 1.0, 3.0, 0x15803d); // jungle tuft on top
      // Coastal palms
      b.box(-3.2, 0.85, -2.2, 0.5, 4.2, 0.5, 0x92400e);
      b.box(-3.2, 5.05, -2.2, 3.0, 0.45, 0.9, 0x22c55e);
      b.box(-3.2, 5.05, -2.2, 0.9, 0.45, 3.0, 0x16a34a);
      return true;
    }

    case 'ayutthaya': {
      b.box(0, 0, 0, 12.6, 0.7, 9.6, 0x3b7a4a);
      const brick = 0xb96844;
      const dark = 0x8f4b2f;
      // Iconic symmetrical trio of bell-shaped royal Siamese chedis
      for (const cx of [-3.6, 0, 3.6]) {
        b.box(cx, 0.7, 0, 3.0, 2.2, 3.0, dark);
        b.box(cx, 2.9, 0, 2.3, 2.0, 2.3, brick);
        b.box(cx, 4.9, 0, 1.3, 2.0, 1.3, dark);
        b.box(cx, 6.9, 0, 0.55, 2.2, 0.55, brick);
      }
      return true;
    }

    case 'phuketbuddha': {
      b.box(0, 0, 0, 11.4, 1.2, 10.6, 0x15803d); // Nakkerd emerald hilltop
      b.box(0, 1.2, 0, 8.2, 1.4, 7.8, 0xe2e8f0); // lotus plinth
      const jade = 0xffffff;
      const shade = 0xf1f5f9;
      // Serene 45m seated white Burmese marble Buddha
      b.box(0, 2.6, 0, 6.4, 1.8, 4.4, jade); // crossed lotus knees
      b.box(0, 4.4, -0.2, 4.0, 3.6, 2.8, shade); // torso & robes
      b.box(0, 8.0, -0.2, 2.2, 2.2, 2.2, jade); // serene head
      b.box(0, 10.2, -0.2, 0.9, 1.2, 0.9, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      return true;
    }

    case 'erawanfalls': {
      b.box(0, 0, 0, 12.0, 0.7, 11.2, 0x166534); // bamboo jungle
      // Cascading multi-tier milky-turquoise limestone waterfalls
      for (let t = 0; t < 4; t++) {
        const y = 0.7 + t * 1.45;
        const z = 2.6 - t * 1.85;
        const w = 9.4 - t * 1.1;
        b.box(0, y, z, w, 1.45, 2.6, 0x94a3b8);
        b.box(0, y + 1.3, z + 0.2, w - 1.2, 0.25, 1.8, 0x2dd4bf, { emissive: 0x14b8a6, emissiveIntensity: 0.5 });
        if (t > 0) {
          b.box(0, y - 0.1, z + 1.35, w * 0.45, 1.5, 0.35, 0x99f6e4);
        }
      }
      return true;
    }

    case 'phanomrung': {
      b.box(0, 0, 0, 11.4, 1.2, 11.4, 0x3f6212); // extinct volcanic rim
      const rose = 0xd98a7c;
      const darkRose = 0xb8685a;
      b.box(0, 1.2, 3.4, 2.2, 0.7, 4.2, rose); // Naga solar causeway
      b.box(0, 1.2, -1.0, 7.8, 1.8, 6.8, darkRose);
      b.box(0, 3.0, -1.0, 4.6, 2.2, 4.6, rose);
      b.box(0, 5.2, -1.0, 3.0, 2.2, 3.0, darkRose);
      b.box(0, 7.4, -1.0, 1.8, 1.8, 1.8, rose);
      b.box(0, 9.2, -1.0, 0.85, 1.2, 0.85, 0xfbbf24);
      return true;
    }

    // ==========================================
    // 🇦🇺 AUSTRALIA
    // ==========================================
    case 'uluru': {
      // Red Outback desert sands + spinifex + colossal glowing crimson Uluru monolith!
      b.box(0, 0, 0, 12.6, 0.7, 11.2, 0xd97706);
      const red1 = 0xc2410c;
      const red2 = 0x9a3412;
      b.box(0, 0.7, 0, 9.6, 1.8, 5.6, red2);
      b.box(0, 2.5, 0, 8.6, 2.0, 4.6, red1);
      b.box(0, 4.5, 0, 7.2, 1.4, 3.4, 0xea580c);
      // Spinifex desert scrub tufts
      b.box(-4.6, 0.7, 3.8, 1.2, 0.8, 1.2, 0x4d7c0f);
      b.box(4.4, 0.7, 3.6, 1.4, 0.9, 1.4, 0x65a30d);
      return true;
    }

    case 'barrierreef': {
      // Electric Coral Sea + vibrant pink/amber/violet coral rings + pure white sand cay!
      b.box(0, 0, 0, 12.6, 0.5, 12.2, 0x0284c7);
      b.box(0, 0.45, 0, 9.8, 0.25, 9.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.4 });
      // Vibrant living coral gardens
      b.box(-2.8, 0.7, 1.8, 2.4, 0.9, 2.2, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.35 });
      b.box(2.6, 0.7, -2.0, 2.6, 1.0, 2.0, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.3 });
      b.box(-2.4, 0.7, -2.6, 2.0, 0.8, 2.2, 0xa855f7, { emissive: 0x9333ea, emissiveIntensity: 0.35 });
      // Sun-bleached white coral sand cay & reef catamaran
      b.box(0.6, 0.7, 0.4, 4.2, 0.65, 3.4, 0xfef3c7);
      b.box(3.4, 0.65, 3.2, 2.6, 0.55, 1.2, 0xffffff);
      return true;
    }

    case 'twelveapostles': {
      // Deep foaming Southern Ocean + Great Ocean Road sheer cliffs + golden limestone sea stacks!
      b.box(0, 0, 1.6, 12.6, 0.55, 8.4, 0x0369a1);
      b.box(0, 0, -3.2, 12.6, 4.4, 3.6, 0xc99c5e); // sheer cliff
      b.box(0, 4.4, -3.2, 12.6, 0.65, 3.6, 0x3f6212);
      // Iconic golden limestone Apostles standing out in foaming surf
      const stacks = [
        { x: -3.8, z: 2.0, h: 4.8, w: 1.6 },
        { x: -0.6, z: 2.8, h: 5.4, w: 1.8 },
        { x: 2.6, z: 1.8, h: 4.2, w: 1.5 },
        { x: 4.6, z: 3.4, h: 3.4, w: 1.3 },
      ];
      for (const s of stacks) {
        b.box(s.x, 0.55, s.z, s.w + 0.7, 0.25, s.w + 0.7, 0xe0f2fe); // foaming surf ring
        b.box(s.x, 0.55, s.z, s.w, s.h, s.w, 0xdcb370);
      }
      return true;
    }

    case 'whitehaven': {
      // Swirling pure-white silica sandbars blending into electric turquoise Hill Inlet!
      b.box(0, 0, 0, 12.6, 0.5, 11.4, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.4 });
      b.box(-3.6, 0.5, -3.0, 5.2, 2.4, 4.8, 0x15803d); // emerald Whitsunday island ridge
      b.box(-4.2, 2.9, -3.4, 3.4, 1.6, 3.2, 0x166534);
      // Iconic swirling pure-white silica ribbons
      b.box(1.8, 0.5, -1.8, 5.6, 0.35, 2.4, 0xffffff);
      b.box(-0.6, 0.5, 1.2, 6.2, 0.35, 2.0, 0xf8fafc);
      b.box(2.6, 0.5, 3.4, 5.2, 0.35, 1.8, 0xffffff);
      return true;
    }

    case 'harbourbridge': {
      b.box(0, 0, 0, 14.0, 0.55, 6.4, 0x0e7490); // Sydney Harbour
      const steel = 0x64748b;
      const pylon = 0xd6cfc2;
      // Roadway deck
      b.box(0, 2.0, 0, 13.6, 0.55, 2.2, 0x334155);
      // Four monumental Art Deco granite pylons
      b.box(-4.8, 0.55, -1.1, 1.4, 5.4, 0.9, pylon);
      b.box(-4.8, 0.55, 1.1, 1.4, 5.4, 0.9, pylon);
      b.box(4.8, 0.55, -1.1, 1.4, 5.4, 0.9, pylon);
      b.box(4.8, 0.55, 1.1, 1.4, 5.4, 0.9, pylon);
      // Iconic grey-steel "Coathanger" parabolic arch!
      for (let i = -4; i <= 4; i++) {
        const x = i * 1.05;
        const archY = 7.4 - (i * i) * 0.3;
        b.box(x, archY, -1.0, 1.0, 0.75, 0.4, steel);
        b.box(x, archY, 1.0, 1.0, 0.75, 0.4, steel);
        b.box(x, 2.55, -1.0, 0.25, archY - 2.55, 0.25, 0x94a3b8);
        b.box(x, 2.55, 1.0, 0.25, archY - 2.55, 0.25, 0x94a3b8);
      }
      return true;
    }

    case 'goldcoast': {
      // Pacific surf + golden sand + gleaming Q1 beachfront glass skyline!
      b.box(0, 0, 2.6, 12.2, 0.5, 5.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      b.box(0, 0.5, 0.8, 12.2, 0.2, 1.0, 0xe0f2fe);
      b.box(0, 0, -2.2, 12.2, 0.85, 5.6, 0xf2c97d);
      // Beachfront skyscrapers including 322 m Q1 glass spire
      b.box(-3.4, 0.85, -3.2, 2.4, 6.2, 2.4, 0x7dd3fc);
      b.box(0.0, 0.85, -3.2, 2.6, 9.6, 2.6, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.25 });
      b.box(0.0, 10.45, -3.2, 0.45, 3.0, 0.45, 0xf8fafc); // Q1 spire!
      b.box(3.4, 0.85, -3.2, 2.4, 5.4, 2.4, 0x93c5fd);
      // Red & yellow Aussie lifesaver flags on beach
      b.box(-1.6, 0.85, -0.4, 0.2, 1.4, 0.2, 0xf8fafc);
      b.box(-1.2, 1.65, -0.4, 0.8, 0.5, 0.15, 0xef4444);
      b.box(1.8, 0.85, -0.4, 0.2, 1.4, 0.2, 0xf8fafc);
      b.box(2.2, 1.65, -0.4, 0.8, 0.5, 0.15, 0xfacc15);
      return true;
    }

    case 'cradlemountain': {
      b.box(0, 0, 1.8, 12.0, 0.55, 7.6, 0x1e3a8a); // dark sapphire Dove Lake
      b.box(0, 0, -2.6, 12.0, 1.6, 4.6, 0x3f6212); // button-grass moorlands
      // Iconic jagged twin dolerite peaks of Cradle Mountain
      b.box(-2.4, 1.6, -2.8, 4.6, 4.8, 3.4, 0x475569);
      b.box(-2.6, 6.4, -2.8, 2.6, 2.4, 2.2, 0x64748b);
      b.box(2.2, 1.6, -2.6, 4.8, 5.6, 3.4, 0x334155);
      b.box(2.4, 7.2, -2.6, 2.6, 2.6, 2.2, 0x94a3b8);
      // Rustic King Billy pine Dove Lake Boatshed in foreground
      b.box(2.6, 0.55, 2.8, 2.8, 1.8, 3.0, 0x78350f);
      b.box(2.6, 2.35, 2.8, 3.2, 0.7, 3.4, 0x475569);
      return true;
    }

    case 'rottnest': {
      // Indian Ocean turquoise + surreal bubblegum-pink Australian salt lagoon + white lighthouse!
      b.box(0, 0, 2.6, 12.2, 0.5, 5.6, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 0, -2.2, 12.2, 0.9, 5.6, 0xfef3c7);
      // Vivid bubblegum-pink hypersaline lake
      b.box(2.0, 0.8, -2.2, 5.6, 0.2, 4.0, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.45 });
      // White Wadjemup Lighthouse overlooking both seas
      b.box(-3.6, 0.9, -2.4, 2.0, 5.6, 2.0, 0xffffff);
      b.box(-3.6, 6.5, -2.4, 2.3, 0.45, 2.3, 0x334155);
      b.box(-3.6, 6.95, -2.4, 1.3, 1.3, 1.3, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.2 });
      b.box(-3.6, 8.25, -2.4, 1.5, 0.6, 1.5, 0xef4444);
      return true;
    }

    case 'kangarooisland': {
      b.box(0, 0, 2.4, 12.2, 0.5, 5.6, 0x0284c7);
      b.box(0, 0, -2.0, 11.6, 1.4, 5.8, 0xc99c5e); // granite dome headland
      // Sculpted orange-lichen Remarkable Rocks
      b.box(-3.0, 1.4, -2.2, 3.2, 2.6, 2.6, 0xea580c);
      b.box(-2.6, 4.0, -2.2, 2.4, 1.6, 2.0, 0xf97316);
      b.box(-0.6, 1.4, -3.0, 2.0, 2.2, 1.8, 0xd97706);
      // Cute custom 3D voxel Outback Kangaroo!
      const roo = 0xb45309;
      const belly = 0xe7c39c;
      b.box(2.4, 1.4, -0.8, 1.2, 1.2, 2.2, roo); // strong hind feet & tail support
      b.box(2.4, 1.8, -2.4, 0.7, 0.7, 2.4, roo); // long balancing tail
      b.box(2.4, 2.6, -0.6, 1.5, 2.4, 1.6, roo); // upright body
      b.box(2.4, 2.8, 0.25, 1.0, 1.6, 0.25, belly);
      b.box(2.4, 5.0, -0.2, 1.1, 1.2, 1.5, roo); // head
      b.box(2.0, 6.2, -0.6, 0.35, 1.0, 0.35, roo); // tall ears
      b.box(2.8, 6.2, -0.6, 0.35, 1.0, 0.35, roo);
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
