import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for 12 European countries:
// Croatia, Czechia, Hungary, Belgium, Ireland, Denmark, Finland,
// Slovenia, Romania, Malta, Cyprus, and Montenegro (56 models)
export function buildEuropeTwelveVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇭🇷 CROATIA
    // ==========================================
    case 'dubrovnik': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x0284c7); // Adriatic sapphire water
      const stone = 0xe7d8bd;
      const wall = 0xd6c3a1;
      const roof = 0xc2410c;
      // Fortified honey-limestone sea walls plunging into the bay
      b.box(0, 0.55, -0.4, 9.4, 2.2, 8.2, wall);
      b.box(-4.2, 0.55, 3.2, 2.4, 3.8, 2.4, stone); // St. John sea bastion
      b.box(4.2, 0.55, -3.6, 2.5, 4.6, 2.5, stone); // Minceta round tower
      b.box(4.2, 5.15, -3.6, 2.7, 0.65, 2.7, 0xc9b38f);
      // Terracotta Old Town rooftops clustered inside
      const houses = [
        { x: -1.8, z: -1.6, w: 2.4, h: 2.0, d: 2.2 },
        { x: 1.2, z: -1.5, w: 2.6, h: 2.3, d: 2.0 },
        { x: -1.5, z: 1.2, w: 2.2, h: 1.8, d: 2.2 },
        { x: 1.4, z: 1.3, w: 2.4, h: 2.0, d: 2.0 },
      ];
      for (const h of houses) {
        b.box(h.x, 2.75, h.z, h.w, h.h, h.d, 0xf5efe2);
        b.box(h.x, 2.75 + h.h, h.z, h.w + 0.2, 0.75, h.d + 0.2, roof);
      }
      // Slender bell tower & harbor boat
      b.box(-0.1, 2.75, -0.2, 1.1, 4.5, 1.1, stone);
      b.box(-0.1, 7.25, -0.2, 0.85, 1.2, 0.85, 0x10b981);
      b.box(3.8, 0.55, 4.2, 2.2, 0.45, 1.0, 0xf8fafc);
      return true;
    }

    case 'plitvice': {
      // Lower emerald lake
      b.box(0, 0, 2.4, 12.6, 0.55, 6.2, 0x06b6d4);
      // Middle travertine terrace & upper turquoise pool
      b.box(0, 0, -2.4, 12.6, 2.4, 5.2, 0x65a30d);
      b.box(0, 2.4, -2.6, 11.4, 0.45, 4.4, 0x22d3ee);
      // Steep karst cliff wall at back
      b.box(-2.8, 2.85, -4.4, 6.4, 4.2, 2.2, 0x78716c);
      b.box(3.2, 2.85, -4.4, 5.6, 3.6, 2.2, 0x57534e);
      b.box(0, 6.8, -4.4, 11.8, 0.7, 2.4, 0x15803d); // forest crown
      // Foaming Veliki Slap cascading waterfalls!
      for (const wx of [-3.6, -1.2, 1.4, 3.6]) {
        b.box(wx, 0.55, 0.15, 1.25, 2.2, 0.5, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.45 });
      }
      b.box(-1.8, 2.85, -3.2, 1.6, 4.0, 0.5, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.55 });
      // Signature wooden boardwalks hovering over crystal water
      b.box(0, 0.7, 2.4, 10.2, 0.22, 1.1, 0x92400e);
      b.box(2.0, 0.7, 4.0, 1.1, 0.22, 3.0, 0x92400e);
      return true;
    }

    case 'diocletian': {
      b.box(0, 0, 3.6, 12.4, 0.5, 3.8, 0x0284c7); // Split Riva seafront
      b.box(0, 0, -1.2, 12.4, 0.85, 6.8, 0xd6cfc2); // stone promenade
      const stone = 0xe7e0d0;
      // Roman Peristyle colonnade courtyard
      b.box(-2.2, 0.85, -1.8, 6.2, 2.6, 4.2, stone);
      for (const cx of [-4.4, -2.9, -1.4, 0.1]) {
        b.box(cx, 0.85, 0.6, 0.6, 3.0, 0.6, 0xb91c1c); // Egyptian red granite columns
      }
      b.box(-2.2, 3.85, 0.6, 5.6, 0.65, 0.8, stone);
      // Iconic 57 m St. Domnius limestone campanile bell tower!
      b.box(2.6, 0.85, -1.6, 2.4, 2.4, 2.4, stone);
      b.box(2.6, 3.25, -1.6, 2.0, 3.4, 2.0, 0xf3ede0);
      b.box(2.6, 6.65, -1.6, 1.5, 2.2, 1.5, stone);
      b.box(2.6, 8.85, -1.6, 0.9, 1.6, 0.9, 0xc2410c); // pyramidal spire
      // Mediterranean palm trees on the Riva
      for (const px of [-4.6, 4.6]) {
        b.box(px, 0.85, 1.8, 0.45, 2.4, 0.45, 0x78350f);
        b.box(px, 3.25, 1.8, 2.0, 0.6, 2.0, 0x16a34a);
      }
      return true;
    }

    case 'pulaarena': {
      b.box(0, 0, 0, 12.6, 0.65, 11.4, 0x15803d);
      b.box(0, 0.65, 0, 9.6, 0.35, 7.6, 0xe7d8bd); // arena sand floor
      const lime = 0xf5f0e4;
      // Elliptical Istrian white limestone Roman amphitheatre ring!
      const segments = 20;
      for (let i = 0; i < segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const rx = Math.cos(a) * 4.5;
        const rz = Math.sin(a) * 3.4;
        b.box(rx, 0.65, rz, 1.15, 3.8, 1.15, lime);
        // Dark arched openings carved along the facade
        if (i % 2 === 0) {
          b.box(rx * 1.04, 1.4, rz * 1.04, 0.55, 1.1, 0.55, 0x44403c);
          b.box(rx * 1.04, 3.0, rz * 1.04, 0.55, 1.0, 0.55, 0x44403c);
        }
      }
      // Four iconic intact Roman stair towers
      for (const [tx, tz] of [[-4.7, 0], [4.7, 0], [0, -3.6], [0, 3.6]]) {
        b.box(tx, 0.65, tz, 1.3, 4.4, 1.3, 0xe7e0d0);
      }
      return true;
    }

    case 'zlatnirat': {
      b.box(0, 0, 0, 12.8, 0.55, 12.0, 0x0284c7); // Adriatic deep blue
      b.box(0, 0.55, 0.4, 10.6, 0.15, 10.0, 0x22d3ee, { opacity: 0.72 }); // shallow turquoise glow
      // Iconic white-pebble Golden Horn triangular spit curving gently at tip!
      const pebble = 0xf8fafc;
      b.box(0, 0.55, -4.0, 8.8, 0.55, 3.2, pebble);
      b.box(0, 0.55, -1.4, 6.2, 0.5, 2.4, pebble);
      b.box(0.2, 0.55, 0.8, 4.0, 0.45, 2.2, pebble);
      b.box(0.5, 0.55, 2.6, 2.2, 0.4, 1.8, pebble);
      b.box(0.9, 0.55, 4.0, 1.1, 0.35, 1.4, pebble); // shifting curved tip
      // Central Aleppo pine grove crowning the spit
      b.box(0, 1.1, -3.2, 5.6, 1.2, 3.2, 0x15803d);
      b.box(0, 1.1, -0.8, 3.4, 1.0, 2.2, 0x166534);
      // Windsurfer sail gliding in the bay
      b.box(-3.6, 0.55, 2.4, 1.2, 0.2, 0.55, 0xfef08a);
      b.box(-3.6, 0.75, 2.4, 0.18, 2.0, 0.9, 0xef4444);
      return true;
    }

    // ==========================================
    // 🇨🇿 CZECHIA
    // ==========================================
    case 'charlesbridge': {
      b.box(0, 0, 0, 12.8, 0.55, 10.6, 0x0369a1); // Vltava River
      const stone = 0xb8ad9e;
      const slate = 0x1e293b;
      // Stone bridge deck & sandstone piers
      b.box(0, 2.0, 0.6, 12.4, 0.75, 2.6, stone);
      for (const px of [-4.2, -1.4, 1.4, 4.2]) {
        b.box(px, 0.55, 0.6, 1.3, 1.5, 3.0, 0x9c9284);
        // Baroque saint statues along the parapet
        b.box(px, 2.75, 1.65, 0.45, 1.15, 0.45, 0x334155);
      }
      // Iconic Old Town Gothic Bridge Tower with steep dark slate roof!
      b.box(4.6, 0.55, 0.6, 2.6, 5.4, 3.0, 0xc7bba8);
      b.box(4.6, 5.95, 0.6, 2.8, 2.4, 3.2, slate);
      b.box(4.6, 8.35, 0.6, 1.2, 1.4, 1.4, slate);
      // Distant St. Vitus Gothic Castle spires on left bank
      b.box(-4.6, 0.55, -2.4, 3.0, 4.2, 3.2, 0xd6cfc2);
      b.box(-5.2, 4.75, -2.4, 0.85, 3.6, 0.85, slate);
      b.box(-4.0, 4.75, -2.4, 0.85, 3.6, 0.85, slate);
      return true;
    }

    case 'orloj': {
      b.box(0, 0, 0, 9.6, 0.7, 9.6, 0x475569); // Old Town Square cobbles
      const stone = 0xd6c7b2;
      // Gothic Old Town Hall Tower
      b.box(0, 0.7, 0, 4.6, 7.6, 4.6, stone);
      b.box(0, 8.3, 0, 5.0, 1.0, 5.0, 0x334155); // overhanging gallery
      b.box(0, 9.3, 0, 3.8, 2.6, 3.8, 0x1e293b); // steep Gothic roof
      // Four golden corner pinnacle spires
      for (const [tx, tz] of [[-2.1, -2.1], [2.1, -2.1], [-2.1, 2.1], [2.1, 2.1]]) {
        b.box(tx, 9.3, tz, 0.65, 2.4, 0.65, 0x1e293b);
        b.box(tx, 11.7, tz, 0.35, 0.55, 0.35, 0xfacc15);
      }
      // Glowing Astronomical Clock astrolabe dial (upper) & calendar dial (lower)!
      b.box(0, 4.8, 2.38, 2.6, 2.6, 0.2, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.7 });
      b.box(0, 5.4, 2.52, 1.4, 1.4, 0.15, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(0, 2.2, 2.38, 2.2, 2.2, 0.2, 0xfef3c7);
      b.box(0, 2.75, 2.52, 1.1, 1.1, 0.12, 0xb45309);
      return true;
    }

    case 'ceskykrumlov': {
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x0284c7); // Horseshoe Vltava river bend
      // Inner town peninsula & cliffside castle ridge
      b.box(0.8, 0.55, 0.6, 7.6, 1.1, 6.4, 0x22c55e);
      b.box(-2.8, 0.55, -2.4, 5.4, 3.0, 4.2, 0x78716c);
      // Iconic painted pastel-rose & ochre cylindrical Renaissance Castle Tower!
      b.box(-3.2, 3.55, -2.4, 2.2, 3.8, 2.2, 0xfda4af);
      b.box(-3.2, 7.35, -2.4, 2.5, 0.85, 2.5, 0xfef08a); // arcaded gallery
      b.box(-3.2, 8.2, -2.4, 1.6, 2.4, 1.6, 0x10b981); // oxidized green spire
      // Red-roofed medieval town houses clustered in the bend
      for (const [hx, hz, col] of [[0.6, 0.2, 0xfef3c7], [2.8, 0.4, 0xfde68a], [1.4, 2.2, 0xfecdd3], [3.2, 2.0, 0xf8fafc]]) {
        b.box(hx, 1.65, hz, 1.8, 1.8, 1.8, col);
        b.box(hx, 3.45, hz, 2.0, 0.9, 2.0, 0xdc2626);
      }
      return true;
    }

    case 'karlovyvary': {
      b.box(0, 0, 1.6, 12.4, 0.55, 3.4, 0x0ea5e9); // Teplá River
      b.box(0, 0, -2.2, 12.4, 0.9, 5.2, 0xe2e8f0); // spa promenade
      // Sandstone Neo-Renaissance Mill Colonnade
      b.box(-1.6, 0.9, -2.4, 7.4, 0.6, 3.0, 0xe7d8bd);
      for (const cx of [-4.6, -3.1, -1.6, -0.1, 1.4]) {
        b.box(cx, 1.5, -1.2, 0.5, 2.8, 0.5, 0xf5f0e4);
      }
      b.box(-1.6, 4.3, -2.4, 7.8, 0.9, 3.4, 0xd6c3a1);
      // Pastel Belle Époque Grandhotel facade right side
      b.box(4.0, 0.9, -2.4, 3.0, 4.4, 3.2, 0xfde68a);
      b.box(4.0, 5.3, -2.4, 3.2, 1.0, 3.4, 0x10b981);
      // Steaming turquoise Vřídlo Thermal Geyser shooting up!
      b.box(3.4, 0.55, 1.8, 1.2, 5.2, 1.2, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.75 });
      b.box(3.4, 5.75, 1.8, 2.0, 1.1, 2.0, 0xf0f9ff, { opacity: 0.85 });
      return true;
    }

    case 'karlstejn': {
      b.box(0, 0, 0, 12.4, 0.9, 11.4, 0x15803d); // Bohemian forest ridge
      b.box(0, 0.9, -0.4, 9.8, 1.8, 7.8, 0x78716c); // rocky crag base
      const stone = 0xe5dfd3;
      const slate = 0x334155;
      // Stepped imperial fortress terraces climbing to the Great Tower
      b.box(-2.4, 2.7, 1.2, 3.8, 2.8, 3.4, stone);
      b.box(-2.4, 5.5, 1.2, 4.0, 1.3, 3.6, 0x991b1b);
      b.box(0.4, 2.7, -0.6, 4.4, 4.4, 3.8, stone);
      b.box(0.4, 7.1, -0.6, 4.6, 1.6, 4.0, slate);
      // Iconic 60 m Great Tower crown housing Imperial Jewels!
      b.box(2.2, 2.7, -2.4, 3.4, 6.8, 3.4, 0xf5f0e4);
      b.box(2.2, 9.5, -2.4, 3.8, 2.2, 3.8, slate);
      b.box(2.2, 11.7, -2.4, 1.4, 1.2, 1.4, 0xfacc15);
      return true;
    }

    // ==========================================
    // 🇭🇺 HUNGARY
    // ==========================================
    case 'budapestparliament': {
      b.box(0, 0, 3.6, 13.0, 0.55, 3.8, 0x0369a1); // Danube River
      b.box(0, 0, -1.2, 13.0, 0.85, 6.2, 0xcbd5e1); // Pest embankment
      const lime = 0xf5f0e4;
      const crimson = 0xb91c1c;
      // Symmetrical Neo-Gothic limestone riverfront palace wings
      b.box(0, 0.85, -1.4, 11.6, 3.2, 4.0, lime);
      b.box(-4.2, 4.05, -1.4, 2.8, 1.1, 3.4, crimson);
      b.box(4.2, 4.05, -1.4, 2.8, 1.1, 3.4, crimson);
      // Signature soaring 96 m crimson-ribbed central dome!
      b.box(0, 4.05, -1.4, 3.4, 2.4, 3.4, lime);
      b.box(0, 6.45, -1.4, 2.8, 2.2, 2.8, crimson);
      b.box(0, 8.65, -1.4, 1.4, 1.6, 1.4, 0xfacc15);
      // Lacy Neo-Gothic spire pinnacles flanking the dome
      for (const sx of [-5.2, -2.5, 2.5, 5.2]) {
        b.box(sx, 4.05, -0.4, 0.65, 3.4, 0.65, lime);
        b.box(sx, 7.45, -0.4, 0.35, 1.2, 0.35, crimson);
      }
      return true;
    }

    case 'fishermansbastion': {
      b.box(0, 0, 0, 12.6, 1.2, 11.2, 0x64748b); // Buda Castle Hill
      const ivory = 0xf8f5ec;
      // Ivory Neo-Romanesque terrace & fairytale conical turrets
      b.box(-1.6, 1.2, 1.8, 8.4, 2.2, 2.8, ivory);
      for (const [tx, tz, h] of [[-4.8, 2.2, 3.4], [-2.0, 2.6, 4.2], [0.8, 2.2, 3.4]]) {
        b.box(tx, 3.4, tz, 1.6, h * 0.55, 1.6, ivory);
        b.box(tx, 3.4 + h * 0.55, tz, 1.8, 1.5, 1.8, 0xcbd5e1);
        b.box(tx, 4.9 + h * 0.55, tz, 0.9, 1.2, 0.9, 0x94a3b8);
      }
      // Matthias Church with kaleidoscopic Zsolnay diamond mosaic roof & spire!
      b.box(2.4, 1.2, -1.8, 4.4, 4.0, 4.6, 0xe7dfd1);
      b.box(2.4, 5.2, -1.8, 4.6, 1.2, 4.8, 0xea580c);
      b.box(2.4, 6.4, -1.8, 3.2, 0.85, 3.6, 0x10b981); // vibrant diamond Zsolnay tiles!
      b.box(3.8, 5.2, -0.2, 1.3, 4.6, 1.3, ivory); // slender church spire
      b.box(3.8, 9.8, -0.2, 0.7, 1.5, 0.7, 0xfacc15);
      return true;
    }

    case 'szechenyi': {
      b.box(0, 0, 0, 12.6, 0.75, 11.4, 0xd6cfc2);
      const yellow = 0xfacc15;
      const trim = 0xfef9c3;
      // Canary-yellow Neo-Baroque bath palace encircling steaming pools!
      b.box(0, 0.75, -3.8, 11.6, 3.6, 2.8, yellow);
      b.box(-4.8, 0.75, 0.6, 2.0, 2.6, 6.6, yellow);
      b.box(4.8, 0.75, 0.6, 2.0, 2.6, 6.6, yellow);
      // Central Neo-Baroque green copper dome & grand entrance arch
      b.box(0, 4.35, -3.8, 3.4, 1.8, 3.0, trim);
      b.box(0, 6.15, -3.8, 2.6, 1.6, 2.6, 0x10b981);
      // Glowing steaming turquoise outdoor thermal mineral pools
      b.box(-1.8, 0.75, 1.2, 3.4, 0.3, 5.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.55 });
      b.box(1.8, 0.75, 1.2, 3.4, 0.3, 5.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 });
      // Floating warm thermal steam puffs
      b.box(-1.6, 1.5, 1.0, 1.6, 0.55, 1.6, 0xf8fafc, { opacity: 0.65 });
      b.box(1.8, 1.7, 1.6, 1.8, 0.55, 1.8, 0xf8fafc, { opacity: 0.65 });
      return true;
    }

    case 'tihany': {
      b.box(0, 0, 2.4, 12.6, 0.55, 6.4, 0x14b8a6); // Turquoise Lake Balaton
      b.box(0, 0, -2.4, 12.6, 2.4, 5.4, 0x16a34a); // Tihany volcanic hill
      // Fragrant purple lavender rows on the hillside
      for (const lx of [-4.4, -2.8, 2.8, 4.4]) {
        b.box(lx, 2.4, -1.2, 1.1, 0.55, 3.4, 0x9333ea);
      }
      // Twin-spired white Tihany Benedictine Abbey
      b.box(0, 2.4, -2.8, 4.2, 3.0, 3.6, 0xf8fafc);
      b.box(0, 5.4, -2.8, 4.4, 0.9, 3.8, 0xdc2626);
      for (const sx of [-1.4, 1.4]) {
        b.box(sx, 5.4, -1.4, 1.1, 2.8, 1.1, 0xf8fafc);
        b.box(sx, 8.2, -1.4, 0.9, 1.4, 0.9, 0x334155);
      }
      // White sailboat gliding across Lake Balaton
      b.box(2.8, 0.55, 3.0, 2.0, 0.4, 0.85, 0xf8fafc);
      b.box(2.8, 0.95, 3.0, 0.18, 2.2, 1.2, 0xfef3c7);
      return true;
    }

    case 'egercastle': {
      b.box(0, 0, 0, 12.4, 0.85, 11.0, 0x22c55e);
      const stone = 0xd6cfc2;
      // Star-bastion medieval Eger Fortress on left
      b.box(-2.2, 0.85, -1.0, 6.2, 3.0, 5.6, stone);
      b.box(-2.2, 3.85, -1.0, 4.6, 1.4, 4.0, 0xb91c1c);
      b.box(-4.8, 0.85, 1.4, 2.2, 3.6, 2.2, 0xb8ad9e); // bastion corner
      // Iconic 40 m red-sandstone Ottoman Eger Minaret on right!
      b.box(3.8, 0.85, 1.0, 2.0, 1.6, 2.0, 0xc2855a);
      b.box(3.8, 2.45, 1.0, 1.35, 6.8, 1.35, 0xd99b66);
      b.box(3.8, 7.6, 1.0, 1.9, 0.55, 1.9, 0xf5f0e4); // muezzin balcony
      b.box(3.8, 9.25, 1.0, 1.0, 1.9, 1.0, 0x334155); // pencil cone cap
      return true;
    }

    // ==========================================
    // 🇧🇪 BELGIUM
    // ==========================================
    case 'grandplace': {
      b.box(0, 0, 0, 12.6, 0.65, 11.4, 0x475569); // Brussels cobblestones
      // Famous Brussels Flower Carpet centerpiece!
      b.box(0, 0.65, 2.2, 6.8, 0.25, 4.6, 0xec4899);
      b.box(0, 0.9, 2.2, 4.8, 0.18, 3.0, 0xfacc15);
      b.box(0, 1.08, 2.2, 2.4, 0.16, 1.6, 0xef4444);
      // Gilded Baroque Guildhalls & Gothic Town Hall
      b.box(0, 0.65, -2.6, 10.6, 4.2, 3.2, 0xd6cfc2);
      for (const gx of [-3.8, 3.8]) {
        b.box(gx, 4.85, -2.6, 2.6, 1.6, 3.0, 0x1e293b);
        b.box(gx, 4.2, -0.95, 2.2, 0.45, 0.2, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      }
      // Soaring 96 m Gothic Town Hall spire with golden St. Michael
      b.box(0, 4.85, -2.6, 2.2, 4.0, 2.2, 0xe7dfd1);
      b.box(0, 8.85, -2.6, 1.3, 2.6, 1.3, 0xd6cfc2);
      b.box(0, 11.45, -2.6, 0.5, 1.1, 0.5, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      return true;
    }

    case 'atomium': {
      b.box(0, 0, 0, 10.6, 0.65, 10.6, 0x15803d);
      b.box(0, 0.65, 0, 6.4, 0.35, 6.4, 0x64748b);
      const silver = 0xe2e8f0;
      const tube = 0x94a3b8;
      // Central steel elevator mast
      b.box(0, 1.0, 0, 0.9, 9.6, 0.9, tube);
      // Nine iconic 1958 stainless-steel iron crystal spheres (base, mid, top)!
      const spheres: [number, number, number][] = [
        [0, 1.0, 0], // bottom
        [0, 5.4, 0], // center
        [0, 9.8, 0], // top
        [-3.2, 3.4, 2.4], [3.2, 3.4, 2.4], [0, 3.4, -3.4], // lower trio
        [-3.2, 7.6, -2.4], [3.2, 7.6, -2.4], [0, 7.6, 3.4], // upper trio
      ];
      for (const [sx, sy, sz] of spheres) {
        b.box(sx, sy, sz, 2.0, 2.0, 2.0, silver);
        b.box(sx, sy + 0.35, sz, 2.25, 1.3, 1.3, 0xf8fafc);
        b.box(sx, sy + 0.35, sz, 1.3, 1.3, 2.25, 0xf8fafc);
        // Connecting strut back to center atom
        b.box(sx * 0.5, (sy + 5.4) * 0.5, sz * 0.5, 0.55, 0.55, 0.55, tube);
      }
      // Tripod support bipods beneath lower trio
      for (const [sx, sz] of [[-3.2, 2.4], [3.2, 2.4], [0, -3.4]]) {
        b.box(sx, 1.0, sz, 0.55, 2.4, 0.55, 0x475569);
      }
      return true;
    }

    case 'bruges': {
      b.box(0, 0, 2.4, 12.6, 0.55, 5.8, 0x0e7490); // Bruges canal
      b.box(0, 0, -2.2, 12.6, 0.9, 5.6, 0x64748b);
      const brick = 0xb45309;
      // Iconic 83 m octagonal medieval Bruges Belfry!
      b.box(-1.0, 0.9, -2.4, 4.4, 3.2, 3.4, brick); // Cloth Hall base
      b.box(-1.0, 4.1, -2.4, 2.8, 3.2, 2.8, 0xc2651c);
      b.box(-1.0, 7.3, -2.4, 2.1, 3.0, 2.1, 0xe7d8bd); // octagonal stone lantern
      b.box(-1.0, 10.3, -2.4, 2.3, 0.55, 2.3, 0x334155);
      // Stepped-gable Flemish canal houses on right
      for (const [hx, col] of [[2.6, 0x991b1b], [4.6, 0xf59e0b]]) {
        b.box(hx, 0.9, -2.0, 1.9, 3.4, 2.8, col);
        b.box(hx, 4.3, -2.0, 1.3, 0.9, 2.6, col);
        b.box(hx, 5.2, -2.0, 0.7, 0.65, 2.4, col);
      }
      // Arched brick bridge & white swan on canal
      b.box(1.8, 1.15, 2.2, 2.8, 0.6, 4.4, 0x9a3412);
      b.box(-2.8, 0.55, 2.6, 0.9, 0.5, 0.7, 0xf8fafc);
      return true;
    }

    case 'ghent': {
      b.box(0, 0, 0, 12.4, 0.55, 11.4, 0x0369a1); // Lieve River moat
      const dark = 0x475569;
      const slate = 0x334155;
      // Dark stone Crusader-inspired Gravensteen curtain walls
      b.box(0, 0.55, 0, 8.6, 3.8, 7.6, dark);
      // Overhanging circular bartizan turrets around walls
      for (const [tx, tz] of [[-4.2, -3.6], [4.2, -3.6], [-4.2, 3.6], [4.2, 3.6], [0, 3.8]]) {
        b.box(tx, 1.4, tz, 1.5, 3.8, 1.5, 0x64748b);
        b.box(tx, 5.2, tz, 1.7, 0.6, 1.7, slate);
      }
      // Tall central donjon keep & Flemish gold banner
      b.box(0, 4.35, -0.4, 4.6, 3.8, 4.0, 0x64748b);
      b.box(0, 8.15, -0.4, 4.8, 1.2, 4.2, slate);
      b.box(0, 9.35, -0.4, 0.25, 1.8, 0.25, 0xf8fafc);
      b.box(0.65, 10.3, -0.4, 1.2, 0.75, 0.15, 0xfacc15); // Flemish flag
      return true;
    }

    case 'dinant': {
      b.box(0, 0, 3.6, 12.4, 0.55, 3.8, 0x0284c7); // Meuse River
      // Sheer 100 m grey Wallonian limestone cliff rising at back!
      b.box(0.6, 0.55, -2.6, 11.2, 7.6, 4.2, 0x64748b);
      b.box(0.6, 8.15, -2.6, 9.4, 1.8, 3.4, 0x475569); // Cliff-top Citadel fortress
      b.box(0.6, 9.95, -2.6, 3.6, 1.2, 2.4, 0x94a3b8);
      // Colorful narrow riverfront houses squeezed at the cliff foot
      for (const [hx, col] of [[-4.2, 0xfacc15], [-2.4, 0xef4444], [2.6, 0x38bdf8], [4.4, 0xf97316]]) {
        b.box(hx, 0.55, 0.4, 1.65, 2.8, 2.0, col);
        b.box(hx, 3.35, 0.4, 1.75, 0.85, 2.1, 0x1e293b);
      }
      // Unmistakable pear-shaped dark-slate onion belfry of Notre-Dame!
      b.box(0, 0.55, 0.5, 2.6, 4.2, 2.4, 0x94a3b8);
      b.box(0, 4.75, 0.5, 2.2, 1.8, 2.2, 0x1e293b); // bulbous pear belly
      b.box(0, 6.55, 0.5, 1.0, 2.4, 1.0, 0x0f172a); // slender spire
      return true;
    }

    // ==========================================
    // 🇮🇪 IRELAND
    // ==========================================
    case 'cliffsofmoher': {
      b.box(0, 0, 2.4, 12.6, 0.55, 6.2, 0x0369a1); // Atlantic swells
      b.box(0, 0.55, 0.4, 12.2, 0.25, 1.6, 0xf0f9ff); // crashing white surf foam
      // Sheer layered Namurian shale sea cliffs!
      b.box(-1.6, 0.55, -2.2, 9.4, 5.6, 4.8, 0x44403c);
      b.box(3.4, 0.55, -1.6, 4.2, 4.8, 4.2, 0x57534e);
      b.box(-1.6, 2.4, 0.25, 9.4, 0.55, 0.25, 0x78716c); // horizontal rock strata
      b.box(-1.6, 4.2, 0.25, 9.4, 0.55, 0.25, 0x292524);
      // Lush emerald Irish meadow capping the cliffs
      b.box(-1.6, 6.15, -2.2, 9.6, 0.85, 5.0, 0x16a34a);
      b.box(3.4, 5.35, -1.6, 4.4, 0.75, 4.4, 0x22c55e);
      // Iconic stone O'Brien's Tower perched on the high green headland
      b.box(-3.2, 7.0, -1.8, 1.8, 2.8, 1.8, 0x94a3b8);
      b.box(-3.2, 9.8, -1.8, 2.0, 0.55, 2.0, 0x64748b);
      // Sea stack rising from the Atlantic surf
      b.box(4.2, 0.55, 3.2, 1.8, 3.6, 1.8, 0x44403c);
      return true;
    }

    case 'dublinhapenny': {
      b.box(0, 0, 2.0, 12.6, 0.55, 5.8, 0x0f766e); // River Liffey
      b.box(0, 0, -2.4, 12.6, 0.9, 4.4, 0x64748b); // Temple Bar cobbles
      // Iconic glowing white cast-iron elliptical Ha'penny Bridge!
      b.box(0, 1.8, 2.2, 9.4, 0.45, 2.0, 0xf8fafc);
      b.box(-3.8, 0.55, 2.2, 1.8, 1.35, 2.2, 0x94a3b8);
      b.box(3.8, 0.55, 2.2, 1.8, 1.35, 2.2, 0x94a3b8);
      for (const lx of [-2.4, 0, 2.4]) {
        b.box(lx, 2.25, 3.1, 0.25, 1.3, 0.25, 0x1e293b);
        b.box(lx, 3.55, 3.1, 0.45, 0.45, 0.45, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 });
      }
      // Iconic crimson Temple Bar music pub facade behind!
      b.box(-1.6, 0.9, -2.4, 5.2, 3.8, 3.4, 0xb91c1c);
      b.box(-1.6, 2.0, -0.65, 3.6, 1.1, 0.15, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(3.2, 0.9, -2.4, 3.8, 4.2, 3.4, 0x1e3a8a); // Georgian neighbor
      return true;
    }

    case 'rockofcashel': {
      b.box(0, 0, 0, 12.6, 0.85, 11.2, 0x22c55e); // Golden Vale emerald plains
      b.box(0, 0.85, 0, 9.2, 2.6, 7.6, 0x64748b); // Limestone acropolis crag
      b.box(0, 3.45, 0, 8.4, 0.55, 6.8, 0x16a34a);
      const stone = 0xb8b2a6;
      // Gothic ruined cathedral gables & nave
      b.box(-1.2, 4.0, 0.2, 5.2, 3.4, 3.6, stone);
      b.box(-1.2, 7.4, 0.2, 2.2, 2.0, 2.2, 0x9c968b); // central crossing tower
      // Iconic 28 m tall conical Irish Round Tower!
      b.box(2.8, 4.0, -1.6, 1.6, 6.2, 1.6, 0xc9c3b6);
      b.box(2.8, 10.2, -1.6, 1.4, 1.6, 1.4, 0x78716c);
      // Celtic High Cross standing in front
      b.box(-3.2, 4.0, 2.4, 0.45, 2.2, 0.45, 0xd6cfc2);
      b.box(-3.2, 5.3, 2.4, 1.4, 0.4, 0.4, 0xd6cfc2);
      return true;
    }

    case 'skelligmichael': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x0369a1); // Wild Atlantic sea
      const rock = 0x475569;
      // Jagged twin sea-crag pyramid rising steeply out of the ocean!
      b.box(0, 0.55, 0, 9.0, 2.4, 8.0, rock);
      b.box(-0.6, 2.95, -0.4, 6.6, 2.6, 5.8, 0x57534e);
      b.box(-1.2, 5.55, -0.6, 4.2, 2.4, 3.8, 0x15803d); // mossy upper terrace
      b.box(-1.8, 7.95, -1.0, 2.2, 2.6, 2.2, rock); // summit peak
      // Ancient 6th-century dry-stone beehive monastic huts (clochán)!
      for (const [bx, bz] of [[-0.2, 0.4], [1.2, -0.6], [0.4, -1.6]]) {
        b.box(bx, 5.55, bz, 1.25, 1.2, 1.25, 0xa8a29e);
        b.box(bx, 6.75, bz, 0.8, 0.55, 0.8, 0xd6d3d1);
      }
      // Winding cliffside stone steps ascending from the sea
      for (let i = 0; i < 6; i++) {
        b.box(3.4 - i * 0.55, 1.0 + i * 0.8, 2.8 - i * 0.4, 0.9, 0.35, 0.9, 0xcbd5e1);
      }
      return true;
    }

    case 'blarneycastle': {
      b.box(0, 0, 0, 12.4, 0.75, 11.2, 0x15803d); // Emerald Cork gardens
      b.box(0, 0.75, 3.6, 12.4, 0.25, 2.2, 0x0284c7); // Martin River stream
      b.box(0, 1.0, 3.6, 2.4, 0.45, 2.6, 0x94a3b8); // arched garden footbridge
      // Tall 1446 ivy-draped limestone medieval tower keep!
      const stone = 0xa8a29e;
      b.box(0, 0.75, -1.0, 5.2, 6.8, 4.4, stone);
      b.box(0, 7.55, -1.0, 5.6, 1.1, 4.8, 0x78716c); // machicolated battlements
      // Lush emerald climbing ivy patches on the castle stone
      b.box(-2.65, 1.4, -0.6, 0.25, 4.4, 2.2, 0x16a34a);
      b.box(1.4, 1.2, 1.25, 1.8, 3.6, 0.25, 0x22c55e);
      // Flanking woodland oak trees
      for (const tx of [-4.4, 4.4]) {
        b.box(tx, 0.75, -2.0, 0.75, 2.4, 0.75, 0x78350f);
        b.box(tx, 3.15, -2.0, 2.6, 2.4, 2.6, 0x166534);
      }
      return true;
    }

    // ==========================================
    // 🇩🇰 DENMARK
    // ==========================================
    case 'nyhavn': {
      b.box(0, 0, 2.4, 12.6, 0.55, 5.6, 0x0284c7); // Nyhavn canal
      b.box(0, 0, -2.2, 12.6, 0.9, 5.2, 0x64748b); // cobblestone quay
      // Cheerful colorful row of 17th-century Danish merchant townhouses!
      const houses = [
        { x: -4.4, col: 0xf59e0b, h: 4.4 },
        { x: -2.2, col: 0xdc2626, h: 4.9 },
        { x: 0.0, col: 0x38bdf8, h: 4.3 },
        { x: 2.2, col: 0xfacc15, h: 4.8 },
        { x: 4.4, col: 0xfb7185, h: 4.5 },
      ];
      for (const h of houses) {
        b.box(h.x, 0.9, -2.4, 2.05, h.h, 3.2, h.col);
        b.box(h.x, 0.9 + h.h, -2.4, 2.1, 1.15, 3.3, 0x7f1d1d); // gabled tile roof
        b.box(h.x, 2.4, -0.75, 1.15, 1.6, 0.15, 0xfef3c7, { emissive: 0xfacc15, emissiveIntensity: 0.55 });
      }
      // Historic masted wooden tall ship moored along the canal
      b.box(1.4, 0.55, 2.4, 5.2, 0.9, 1.5, 0x78350f);
      b.box(0.4, 1.45, 2.4, 0.25, 4.2, 0.25, 0x92400e);
      b.box(2.4, 1.45, 2.4, 0.25, 3.6, 0.25, 0x92400e);
      return true;
    }

    case 'kronborg': {
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x0369a1); // Øresund Strait
      b.box(0, 0.55, 0, 10.6, 1.1, 9.2, 0x16a34a); // star-shaped grassy bastions
      const sand = 0xe7dfd1;
      const copper = 0x34d399; // signature oxidized mint-green copper roofs!
      // Four-wing Renaissance quadrangle palace (Shakespeare's Elsinore)
      b.box(0, 1.65, 0, 7.6, 3.2, 6.8, sand);
      b.box(0, 4.85, 0, 7.9, 1.1, 7.1, copper);
      b.box(0, 1.65, 0, 3.6, 3.3, 3.2, 0x94a3b8); // inner courtyard hollow look
      // Tall ornate Renaissance copper corner spires
      b.box(-3.6, 1.65, -3.2, 1.6, 5.6, 1.6, sand);
      b.box(-3.6, 7.25, -3.2, 1.4, 2.8, 1.4, copper);
      b.box(3.6, 1.65, 3.2, 1.5, 4.8, 1.5, sand);
      b.box(3.6, 6.45, 3.2, 1.2, 2.2, 1.2, copper);
      return true;
    }

    case 'oresundbridge': {
      b.box(0, 0, 0, 13.0, 0.55, 10.4, 0x0284c7); // Øresund Strait
      // Sweeping steel road-and-rail truss deck
      b.box(-1.2, 2.6, 0, 10.4, 0.65, 2.2, 0x475569);
      b.box(-1.2, 3.25, 0, 10.4, 0.25, 1.6, 0x94a3b8);
      // Iconic twin 204 m H-shaped concrete cable-stayed pylons!
      for (const px of [-3.6, 0.8]) {
        b.box(px, 0.55, -1.2, 0.75, 8.6, 0.75, 0xe2e8f0);
        b.box(px, 0.55, 1.2, 0.75, 8.6, 0.75, 0xe2e8f0);
        b.box(px, 6.2, 0, 0.65, 0.55, 2.6, 0xe2e8f0);
        // Diagonal cable stays fanning to deck
        for (const dx of [-1.6, 1.6]) {
          b.box(px + dx * 0.5, 4.8, 0, 0.16, 3.2, 1.9, 0xcbd5e1);
        }
      }
      // Artificial Peberholm island where highway plunges into undersea tunnel!
      b.box(4.6, 0.55, 0, 3.6, 1.3, 4.2, 0x22c55e);
      b.box(4.4, 1.2, 0, 1.8, 1.3, 2.2, 0x1e293b); // tunnel portal
      return true;
    }

    case 'ribeviking': {
      b.box(0, 0, 2.8, 12.4, 0.55, 4.8, 0x0369a1); // Ribe River
      b.box(0, 0, -2.0, 12.4, 0.9, 5.4, 0x22c55e);
      const brick = 0x991b1b;
      // Ribe's 12th-century red-brick Romanesque Cathedral & huge Commoners' Tower
      b.box(-2.0, 0.9, -2.2, 5.4, 3.4, 3.4, brick);
      b.box(-3.6, 0.9, -2.2, 2.4, 7.6, 2.4, 0xb91c1c); // square brick tower
      b.box(-3.6, 8.5, -2.2, 2.6, 0.5, 2.6, 0x334155);
      b.box(0.2, 4.3, -2.2, 2.0, 2.6, 2.0, 0x10b981); // copper spire
      // Viking dragon-prow longship with striped red-and-white square sail!
      b.box(2.2, 0.55, 2.6, 5.0, 0.8, 1.6, 0x78350f);
      b.box(4.6, 1.35, 2.6, 0.6, 1.3, 0.5, 0xb45309); // dragon prow
      b.box(2.2, 1.35, 2.6, 0.25, 3.8, 0.25, 0x92400e);
      b.box(2.2, 2.8, 2.6, 2.6, 2.2, 0.22, 0xf8fafc);
      b.box(2.2, 3.4, 2.6, 2.6, 0.75, 0.26, 0xdc2626); // Viking sail stripe!
      return true;
    }

    case 'skagen': {
      // Two contrasting seas colliding visibly at Denmark's northernmost tip!
      b.box(-3.2, 0, 0, 6.4, 0.55, 11.4, 0x1e3a8a); // deep navy Skagerrak (North Sea)
      b.box(3.2, 0, 0, 6.4, 0.55, 11.4, 0x06b6d4); // bright turquoise Kattegat (Baltic)
      b.box(0, 0.55, 3.2, 1.4, 0.22, 4.8, 0xf0f9ff); // colliding white wave foam seam!
      // Golden sandy Grenen spit pointing into the colliding currents
      const sand = 0xfde68a;
      b.box(0, 0.55, -3.2, 6.2, 0.7, 4.8, sand);
      b.box(0, 0.55, -0.2, 3.6, 0.55, 2.8, sand);
      b.box(0, 0.55, 1.8, 1.6, 0.4, 2.0, sand);
      // Iconic 46 m white Skagen Grey Lighthouse with glowing beacon!
      b.box(-0.6, 1.25, -3.4, 1.8, 7.2, 1.8, 0xf8fafc);
      b.box(-0.6, 8.45, -3.4, 2.0, 1.0, 2.0, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      b.box(-0.6, 9.45, -3.4, 1.6, 0.9, 1.6, 0xdc2626);
      return true;
    }

    // ==========================================
    // 🇫🇮 FINLAND
    // ==========================================
    case 'helsinkicathedral': {
      b.box(0, 0, 0, 12.6, 0.65, 11.6, 0x64748b); // Senate Square granite
      // Monumental stepped Senate Square staircase
      b.box(0, 0.65, 3.4, 9.6, 0.6, 2.4, 0x94a3b8);
      b.box(0, 1.25, 2.4, 8.8, 0.6, 2.0, 0xcbd5e1);
      b.box(0, 1.85, -0.8, 8.4, 0.6, 6.4, 0xe2e8f0);
      const white = 0xf8fafc;
      const dome = 0x34d399; // signature seafoam-green oxidized copper domes!
      // Crisp snow-white Neoclassical Greek-cross cathedral body
      b.box(0, 2.45, -0.8, 6.6, 3.6, 5.4, white);
      for (const cx of [-2.0, -0.7, 0.7, 2.0]) {
        b.box(cx, 2.45, 2.15, 0.4, 3.2, 0.4, white); // Corinthian portico columns
      }
      b.box(0, 5.65, 2.15, 5.0, 0.9, 0.7, 0xe2e8f0); // triangular pediment
      // Tall central seafoam-green dome + 4 corner pavilion domes
      b.box(0, 6.05, -0.8, 2.8, 2.4, 2.8, white);
      b.box(0, 8.45, -0.8, 2.6, 1.6, 2.6, dome);
      b.box(0, 10.05, -0.8, 0.65, 1.0, 0.65, 0xfacc15);
      for (const [dx, dz] of [[-2.4, -2.6], [2.4, -2.6], [-2.4, 1.0], [2.4, 1.0]]) {
        b.box(dx, 6.05, dz, 1.2, 1.2, 1.2, white);
        b.box(dx, 7.25, dz, 1.1, 0.95, 1.1, dome);
      }
      return true;
    }

    case 'rovaniemi': {
      b.box(0, 0, 0, 12.6, 0.75, 11.4, 0xf8fafc); // Deep Lapland snow
      // Glowing blue Arctic Circle 66°33′N latitude line crossing plaza!
      b.box(0, 0.75, 3.4, 12.2, 0.28, 0.85, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 1.0 });
      // Santa's steep-roofed snow-draped timber Lapland lodge
      b.box(-1.8, 0.75, -1.6, 5.4, 3.0, 4.4, 0x92400e);
      b.box(-1.8, 3.75, -1.6, 6.0, 1.4, 5.0, 0xf8fafc);
      b.box(-1.8, 5.15, -1.6, 2.6, 3.2, 2.6, 0x78350f); // iconic peaked tower
      b.box(-1.8, 8.35, -1.6, 2.8, 1.8, 2.8, 0xdc2626);
      b.box(-1.8, 2.0, 0.65, 2.6, 1.4, 0.15, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Glittering Christmas spruce tree with golden star!
      b.box(3.4, 0.75, -0.6, 0.8, 1.2, 0.8, 0x78350f);
      b.box(3.4, 1.95, -0.6, 3.6, 1.5, 3.6, 0x15803d);
      b.box(3.4, 3.45, -0.6, 2.6, 1.5, 2.6, 0x16a34a);
      b.box(3.4, 4.95, -0.6, 1.5, 1.4, 1.5, 0x22c55e);
      b.box(3.4, 6.35, -0.6, 0.75, 0.75, 0.75, 0xfacc15, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      return true;
    }

    case 'glassigloos': {
      b.box(0, 0, 0, 12.6, 0.8, 11.4, 0xf1f5f9); // Frosted Lapland snowfield
      // Three cozy glowing thermal glass igloo domes!
      for (const [ix, iz, s] of [[-2.6, 1.4, 1.0], [2.4, 1.8, 0.92], [0.0, -1.6, 1.1]]) {
        b.box(ix, 0.8, iz, 3.2 * s, 1.3 * s, 3.2 * s, 0xbae6fd, { emissive: 0xf59e0b, emissiveIntensity: 0.75, opacity: 0.88 });
        b.box(ix, 0.8 + 1.3 * s, iz, 2.1 * s, 0.85 * s, 2.1 * s, 0xe0f2fe, { emissive: 0xfacc15, emissiveIntensity: 0.7, opacity: 0.88 });
        b.box(ix, 0.8, iz + 1.6 * s, 1.0 * s, 1.0 * s, 0.9 * s, 0x92400e); // wooden entry tunnel
      }
      // Snow-dusted Arctic pines
      for (const [tx, tz] of [[-4.8, -3.2], [4.6, -2.8]]) {
        b.box(tx, 0.8, tz, 1.8, 2.6, 1.8, 0x166534);
        b.box(tx, 3.4, tz, 1.3, 1.6, 1.3, 0xf8fafc);
      }
      // Shimmering emerald & violet Aurora Borealis curtain overhead!
      for (let i = 0; i < 6; i++) {
        b.box(-4.5 + i * 1.8, 6.2 + Math.sin(i) * 0.7, -3.2, 1.6, 2.6, 0.35, i % 2 === 0 ? 0x34d399 : 0xa855f7, {
          emissive: i % 2 === 0 ? 0x10b981 : 0x9333ea,
          emissiveIntensity: 0.95,
          opacity: 0.82,
        });
      }
      return true;
    }

    case 'suomenlinna': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x0369a1); // Baltic archipelago sea
      // Granite fortress island & grassy star-bastion earthworks
      b.box(0, 0.55, 0, 9.6, 1.5, 8.6, 0x64748b);
      b.box(0, 2.05, 0, 8.6, 0.7, 7.6, 0x22c55e);
      // Iconic rose-pink Jetty Barracks on left
      b.box(-2.0, 2.75, -1.6, 4.8, 2.2, 2.6, 0xfb7185);
      b.box(-2.0, 4.95, -1.6, 5.0, 0.85, 2.8, 0x334155);
      // Iconic King's Gate stone drawbridge bastion on right sea wall!
      b.box(2.8, 1.0, 1.8, 3.0, 3.4, 2.4, 0x94a3b8);
      b.box(2.8, 1.0, 3.05, 1.2, 2.0, 0.25, 0x1e293b); // arched sea portal
      b.box(2.8, 4.4, 1.8, 3.2, 0.55, 2.6, 0xd6cfc2);
      // Finnish blue-and-white flag fluttering above the sea fort
      b.box(-3.6, 2.75, 2.4, 0.22, 2.6, 0.22, 0xf8fafc);
      b.box(-2.9, 4.6, 2.4, 1.3, 0.8, 0.15, 0x2563eb);
      return true;
    }

    case 'olavinlinna': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x0284c7); // Lake Saimaa strait
      b.box(0, 0.55, 0, 8.8, 1.2, 7.4, 0x64748b); // Rocky granite islet
      const stone = 0x94a3b8;
      const cone = 0x1e293b;
      // Medieval stone curtain walls & inner courtyard
      b.box(0, 1.75, 0, 6.8, 3.4, 5.4, stone);
      b.box(0, 5.15, 0, 5.6, 1.0, 4.2, 0xb91c1c);
      // Three unmistakable conical dark-slate medieval towers!
      for (const [tx, tz, h] of [[-3.2, -1.8, 5.8], [3.2, -1.8, 5.4], [0.0, 2.6, 6.2]]) {
        b.box(tx, 1.75, tz, 2.3, h, 2.3, 0xa8a29e);
        b.box(tx, 1.75 + h, tz, 2.6, 1.6, 2.6, cone);
        b.box(tx, 3.35 + h, tz, 1.3, 1.4, 1.3, cone);
      }
      return true;
    }

    // ==========================================
    // 🇸🇮 SLOVENIA
    // ==========================================
    case 'lakebled': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0d9488); // Emerald alpine Lake Bled
      // Tiny lush natural Bled Island at center-right
      b.box(1.4, 0.55, 1.6, 4.4, 1.1, 4.2, 0x16a34a);
      b.box(1.4, 1.65, 1.6, 1.8, 1.8, 2.2, 0xf8fafc); // Pilgrimage Church
      b.box(1.4, 3.45, 1.6, 2.0, 0.7, 2.4, 0xdc2626);
      b.box(2.2, 1.65, 1.6, 0.85, 3.8, 0.85, 0xf8fafc); // slender Baroque spire
      b.box(2.2, 5.45, 1.6, 0.65, 1.2, 0.65, 0x334155);
      // Dramatic 130 m cliffside Bled Castle & snowy Julian Alps backdrop!
      b.box(-3.0, 0.55, -2.6, 5.4, 5.6, 4.2, 0x64748b);
      b.box(-3.0, 6.15, -2.6, 4.0, 2.0, 3.0, 0xf5f0e4); // Bled Castle
      b.box(-3.0, 8.15, -2.6, 4.2, 0.9, 3.2, 0xb91c1c);
      b.box(2.8, 0.55, -4.0, 4.4, 6.4, 2.6, 0x94a3b8); // Julian Alp peak
      b.box(2.8, 6.95, -4.0, 2.8, 1.6, 1.8, 0xf8fafc); // snow cap
      return true;
    }

    case 'ljubljanadragon': {
      b.box(0, 0, 1.8, 12.6, 0.55, 5.4, 0x0d9488); // Ljubljanica River
      // Art Nouveau stone arch Dragon Bridge
      b.box(0, 1.8, 2.0, 10.2, 0.65, 2.6, 0xe2e8f0);
      b.box(-4.2, 0.55, 2.0, 2.2, 1.5, 3.0, 0xcbd5e1);
      b.box(4.2, 0.55, 2.0, 2.2, 1.5, 3.0, 0xcbd5e1);
      // Iconic oxidized emerald-copper winged Dragons guarding the bridge!
      for (const dx of [-3.6, 3.6]) {
        b.box(dx, 2.45, 3.0, 1.5, 1.1, 0.9, 0x10b981); // dragon body
        b.box(dx, 3.3, 3.0, 2.4, 1.0, 0.35, 0x059669); // spread dragon wings!
        b.box(dx * 0.85, 3.6, 3.15, 0.65, 0.65, 0.65, 0x34d399); // dragon head
      }
      // Hilltop Ljubljana Castle rising on wooded ridge behind
      b.box(-1.2, 0.55, -2.8, 7.6, 3.6, 3.8, 0x15803d);
      b.box(-1.2, 4.15, -2.8, 4.6, 2.2, 2.6, 0xe7dfd1);
      b.box(-1.2, 6.35, -2.8, 1.4, 2.8, 1.4, 0xf8fafc); // castle watchtower
      return true;
    }

    case 'predjama': {
      b.box(0, 0, 0, 12.6, 0.85, 11.2, 0x15803d);
      // Massive 123 m vertical limestone cliff with gaping dark karst cave arch!
      const cliff = 0x78716c;
      b.box(-4.2, 0.85, -1.0, 3.6, 9.6, 5.4, cliff);
      b.box(4.2, 0.85, -1.0, 3.6, 9.6, 5.4, cliff);
      b.box(0, 7.4, -1.0, 11.8, 3.2, 5.6, 0x57534e); // overhanging rock roof!
      b.box(0, 0.85, -2.8, 5.4, 6.6, 1.8, 0x1c1917); // deep dark cave void behind
      // Cream-white Renaissance Predjama Castle wedged seamlessly INSIDE the cave mouth!
      b.box(0, 2.2, 0.0, 5.2, 4.4, 2.8, 0xf5f0e4);
      b.box(0, 6.6, 0.0, 5.4, 0.85, 3.0, 0xb91c1c);
      b.box(-1.6, 3.4, 1.45, 0.7, 1.0, 0.15, 0x1e293b);
      b.box(1.6, 3.4, 1.45, 0.7, 1.0, 0.15, 0x1e293b);
      // Wooden bridge climbing up to the cliff portal
      b.box(0, 1.5, 2.6, 1.6, 0.45, 3.2, 0x92400e);
      return true;
    }

    case 'piran': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x0284c7); // Gulf of Trieste
      // Narrow triangular terracotta peninsula slicing into the Adriatic
      b.box(0, 0.55, -2.4, 7.6, 1.1, 4.8, 0xd6cfc2);
      b.box(0, 0.55, 1.0, 5.0, 1.0, 2.8, 0xd6cfc2);
      b.box(0, 0.55, 3.2, 2.4, 0.85, 2.0, 0xe7dfd1); // Punta lighthouse tip
      // Venetian terracotta rooftops
      for (const [hx, hz] of [[-2.0, -2.2], [2.0, -2.2], [-1.2, 0.6], [1.2, 0.6]]) {
        b.box(hx, 1.65, hz, 2.2, 1.8, 2.0, 0xfef3c7);
        b.box(hx, 3.45, hz, 2.4, 0.75, 2.2, 0xc2410c);
      }
      // Slender white St. George's Venetian Campanile crowning the ridge!
      b.box(0, 1.65, -2.6, 1.6, 6.2, 1.6, 0xf8fafc);
      b.box(0, 7.85, -2.6, 1.4, 1.8, 1.4, 0xc2410c);
      b.box(0, 9.65, -2.6, 0.4, 0.8, 0.4, 0xfacc15);
      return true;
    }

    // ==========================================
    // 🇷🇴 ROMANIA
    // ==========================================
    case 'brancastle': {
      b.box(0, 0, 0, 12.4, 0.85, 11.2, 0x14532d); // Misty Carpathian pines
      b.box(0, 0.85, -0.4, 7.6, 3.4, 6.6, 0x57534e); // 60 m sheer rock crag
      const white = 0xf5f0e4;
      const roof = 0xb91c1c;
      // Asymmetrical whitewashed Transylvanian Gothic fortress & spiky turrets!
      b.box(0, 4.25, -0.4, 5.6, 3.4, 4.8, white);
      b.box(0, 7.65, -0.4, 5.8, 1.1, 5.0, roof);
      // Iconic clustered spiky conical turrets
      for (const [tx, tz, h] of [[-2.2, 1.6, 4.2], [2.2, -1.6, 5.2], [0.2, -2.2, 4.6]]) {
        b.box(tx, 4.25, tz, 1.6, h, 1.6, white);
        b.box(tx, 4.25 + h, tz, 1.8, 1.8, 1.8, roof);
        b.box(tx, 6.05 + h, tz, 0.8, 1.4, 0.8, 0x7f1d1d);
      }
      // Dark Carpathian spruce trees around cliff base
      for (const [px, pz] of [[-4.6, 3.0], [4.6, 2.6], [-4.4, -3.2]]) {
        b.box(px, 0.85, pz, 1.6, 3.0, 1.6, 0x166534);
      }
      return true;
    }

    case 'pelescastle': {
      b.box(0, 0, 0, 12.6, 0.85, 11.4, 0x15803d); // Bucegi mountain meadow
      b.box(0, 0.85, 1.8, 9.6, 0.65, 3.2, 0xe7e0d0); // Italian stone terrace
      const cream = 0xfef3c7;
      const timber = 0x78350f;
      const slate = 0x1e293b;
      // Lavish German Neo-Renaissance timber-framed royal palace
      b.box(0, 0.85, -1.4, 9.2, 3.8, 4.6, cream);
      b.box(0, 2.8, 0.95, 9.0, 0.35, 0.15, timber); // half-timber beams
      b.box(0, 4.65, -1.4, 9.6, 1.4, 5.0, slate);
      // Needle-sharp 66 m central clock spire + twin side turrets!
      b.box(0, 4.65, -1.4, 2.2, 4.6, 2.2, cream);
      b.box(0, 9.25, -1.4, 1.8, 2.6, 1.8, slate);
      b.box(0, 11.85, -1.4, 0.55, 1.2, 0.55, 0xfacc15);
      for (const tx of [-3.8, 3.8]) {
        b.box(tx, 4.65, 0.2, 1.5, 2.8, 1.5, timber);
        b.box(tx, 7.45, 0.2, 1.2, 2.0, 1.2, slate);
      }
      return true;
    }

    case 'bucharestpalace': {
      b.box(0, 0, 0, 13.0, 0.65, 11.6, 0x64748b); // Union Boulevard plaza
      b.box(0, 0.65, 4.2, 6.4, 0.25, 1.8, 0x38bdf8); // ceremonial fountains
      const marble = 0xf1f5f9;
      const trim = 0xe2e8f0;
      // Colossal stepped white travertine Palace of the Parliament!
      b.box(0, 0.65, -1.0, 11.8, 3.6, 5.6, marble);
      b.box(0, 4.25, -1.2, 8.8, 2.4, 4.6, trim);
      b.box(0, 6.65, -1.4, 5.2, 1.8, 3.6, marble);
      // Monumental vertical pilaster colonnade along front facade
      for (let x = -5.0; x <= 5.0; x += 1.25) {
        b.box(x, 0.65, 1.85, 0.45, 3.5, 0.3, 0xcbd5e1);
      }
      b.box(0, 2.2, 1.95, 2.6, 1.4, 0.2, 0x334155); // grand balcony portal
      return true;
    }

    case 'transfagarasan': {
      // Dramatic emerald Făgăraș Carpathian mountain slope + glacial Bâlea Lake!
      b.box(0, 0, 0, 12.6, 1.2, 11.6, 0x15803d);
      b.box(0, 1.2, -1.8, 11.8, 2.2, 7.8, 0x16a34a);
      b.box(0, 3.4, -3.2, 11.0, 2.8, 4.6, 0x64748b);
      b.box(-3.0, 6.2, -4.0, 4.2, 2.6, 2.8, 0x475569);
      b.box(3.0, 6.2, -4.0, 4.2, 2.8, 2.8, 0x94a3b8);
      // Glacial turquoise Bâlea Lake at the upper pass
      b.box(0, 6.0, -3.2, 4.4, 0.4, 2.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.4 });
      // Signature zigzag hairpin asphalt ribbon of the Transfăgărășan!
      const road = 0x1e293b;
      b.box(0, 1.25, 4.0, 9.6, 0.25, 1.0, road);
      b.box(4.2, 1.75, 2.8, 1.2, 0.5, 1.8, road);
      b.box(0, 2.35, 1.6, 9.4, 0.25, 1.0, road);
      b.box(-4.2, 2.85, 0.4, 1.2, 0.5, 1.8, road);
      b.box(0, 3.45, -0.6, 9.0, 0.25, 1.0, road);
      b.box(0, 3.7, -0.6, 8.2, 0.08, 0.16, 0xfacc15); // dashed highway line
      return true;
    }

    case 'sighisoara': {
      b.box(0, 0, 0, 12.4, 1.0, 11.2, 0x64748b); // Fortified citadel hill
      // Pastel Saxon medieval townhouses in ochre, rose & teal
      const houses = [
        { x: -3.6, z: 1.6, col: 0xfacc15 },
        { x: 3.6, z: 1.6, col: 0xfb7185 },
        { x: -3.6, z: -1.8, col: 0x2dd4bf },
        { x: 3.6, z: -1.8, col: 0xfb923c },
      ];
      for (const h of houses) {
        b.box(h.x, 1.0, h.z, 2.8, 2.6, 2.8, h.col);
        b.box(h.x, 3.6, h.z, 3.0, 1.1, 3.0, 0xb91c1c);
      }
      // Iconic 64 m Sighișoara Clock Tower with glazed diamond-tile Baroque pyramid roof!
      b.box(0, 1.0, 0, 3.2, 5.2, 3.2, 0xfef3c7);
      b.box(0, 4.4, 1.65, 1.2, 1.2, 0.15, 0x1e293b); // clock face
      b.box(0, 6.2, 0, 3.8, 0.85, 3.8, 0x92400e); // wooden gallery
      b.box(0, 7.05, 0, 3.2, 1.2, 3.2, 0x10b981); // glazed ceramic tiles!
      b.box(0, 8.25, 0, 2.0, 1.2, 2.0, 0xf59e0b);
      b.box(0, 9.45, 0, 0.9, 1.6, 0.9, 0xdc2626);
      return true;
    }

    // ==========================================
    // 🇲🇹 MALTA
    // ==========================================
    case 'valletta': {
      b.box(0, 0, 2.4, 12.6, 0.55, 6.0, 0x0284c7); // Grand Harbour sapphire water
      const honey = 0xe8c78b;
      const lime = 0xf3ddb0;
      // Towering golden-limestone Knights of St. John sea bastions
      b.box(0, 0.55, -2.0, 11.4, 3.2, 5.2, honey);
      b.box(0, 3.75, -2.0, 10.6, 1.6, 4.4, lime);
      // Iconic towering oval Carmelite Basilica Dome & St. Paul's Anglican Spire!
      b.box(-1.6, 5.35, -2.0, 3.4, 2.2, 3.0, lime);
      b.box(-1.6, 7.55, -2.0, 3.0, 2.0, 2.6, 0xd4a96a); // giant oval dome
      b.box(-1.6, 9.55, -2.0, 0.9, 1.0, 0.9, 0xf8fafc);
      b.box(2.6, 5.35, -2.0, 1.2, 4.4, 1.2, lime); // slender cathedral spire
      b.box(2.6, 9.75, -2.0, 0.7, 1.4, 0.7, 0xd4a96a);
      // Colorful traditional Maltese luzzu boat in Grand Harbour
      b.box(2.4, 0.55, 3.0, 2.4, 0.55, 1.0, 0xef4444);
      b.box(2.4, 1.1, 3.0, 2.0, 0.2, 0.9, 0xfacc15);
      return true;
    }

    case 'cominolagoon': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x0284c7);
      // Dazzling electric-cyan shallow lagoon glowing over white sand!
      b.box(0, 0.55, 0.4, 9.4, 0.2, 8.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.65 });
      const stone = 0xe8c78b;
      // Sculpted honey-gold Maltese limestone cliffs & natural sea arch
      b.box(-4.2, 0.55, -2.0, 3.4, 3.4, 5.6, stone);
      b.box(-2.0, 2.8, -3.2, 3.4, 1.2, 2.0, 0xd4a96a); // coastal sea arch!
      b.box(-0.2, 0.55, -3.2, 1.6, 3.4, 2.2, stone);
      b.box(4.2, 0.55, 1.8, 3.0, 2.4, 4.2, stone); // Cominotto islet
      // Hovering white Mediterranean sailboat
      b.box(0.6, 0.75, 1.8, 2.4, 0.45, 1.0, 0xf8fafc);
      b.box(0.6, 1.2, 1.8, 0.18, 2.6, 1.4, 0xf8fafc);
      return true;
    }

    case 'mdina': {
      b.box(0, 0, 0, 12.4, 0.85, 11.4, 0x84cc16); // Maltese hills
      const honey = 0xe8c78b;
      // Walled golden hilltop citadel
      b.box(0, 0.85, -1.2, 9.6, 3.0, 7.2, honey);
      // Ornate 1724 Baroque Mdina Gate & stone moat bridge
      b.box(0, 0.85, 3.6, 2.2, 1.4, 3.2, 0xd4a96a);
      b.box(0, 2.25, 2.45, 2.6, 2.4, 0.6, 0xf3ddb0);
      b.box(0, 2.25, 2.6, 1.1, 1.6, 0.35, 0x44403c);
      // Red-domed St. Paul's Cathedral rising over the Silent City!
      b.box(0, 3.85, -1.6, 4.8, 2.8, 4.2, 0xf3ddb0);
      b.box(0, 6.65, -2.0, 2.6, 2.0, 2.6, 0xdc2626); // signature crimson Baroque dome!
      for (const tx of [-1.8, 1.8]) {
        b.box(tx, 6.65, 0.0, 1.0, 2.2, 1.0, honey);
      }
      return true;
    }

    case 'hagarqim': {
      b.box(0, 0, 3.8, 12.6, 0.55, 3.4, 0x0284c7); // Southern Maltese sea
      b.box(0, 0, -1.2, 12.6, 1.2, 7.2, 0xd4b483); // Sun-baked limestone cliff plateau
      const mega = 0xe5cca0;
      const dark = 0xc9a973;
      // 3600 BCE Prehistoric Megalithic Trilithon Temple Portal!
      b.box(-2.0, 1.2, 0.6, 1.4, 4.4, 1.4, mega);
      b.box(2.0, 1.2, 0.6, 1.4, 4.4, 1.4, mega);
      b.box(0, 5.6, 0.6, 5.8, 1.3, 1.6, dark); // colossal lintel slab
      // Curved prehistoric apse stone wall slabs behind
      for (const [sx, sz, h] of [[-4.0, -0.6, 3.6], [-3.0, -2.8, 3.2], [0, -3.6, 3.8], [3.0, -2.8, 3.2], [4.0, -0.6, 3.6]]) {
        b.box(sx, 1.2, sz, 1.8, h, 1.4, mega);
      }
      // Glowing summer solstice sunbeam passing through the oracle portal!
      b.box(0, 2.8, -0.8, 0.55, 0.55, 3.4, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95, opacity: 0.78 });
      return true;
    }

    // ==========================================
    // 🇨🇾 CYPRUS
    // ==========================================
    case 'aphroditesrock': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x0284c7); // Azure Paphos sea
      b.box(0, 0.55, 0.8, 9.6, 0.2, 6.2, 0x38bdf8, { opacity: 0.75 });
      b.box(-3.6, 0.55, -3.6, 5.4, 2.6, 3.8, 0xf1f5f9); // White Cypriot chalk cliff
      // Iconic pale limestone Petra tou Romiou sea stacks emerging from foaming surf!
      b.box(0.4, 0.55, 0.6, 3.6, 3.4, 3.2, 0xe7e5e4);
      b.box(0.4, 3.95, 0.6, 2.4, 2.8, 2.2, 0xf5f5f4);
      b.box(0.4, 6.75, 0.6, 1.2, 1.4, 1.2, 0xd6d3d1);
      // Companion sea stack & bright white foam rings
      b.box(3.8, 0.55, -0.4, 2.2, 3.6, 2.0, 0xd6d3d1);
      b.box(0.4, 0.55, 0.6, 4.8, 0.25, 4.4, 0xf8fafc); // foaming Mediterranean surf
      return true;
    }

    case 'nissibeach': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x06b6d4); // Crystal turquoise Ayia Napa bay
      // Powdery white Nissi Beach & walkable glowing sandbar to islet!
      b.box(-3.2, 0.55, 3.4, 5.6, 0.45, 3.6, 0xfef9c3);
      b.box(-2.4, 0.55, 0.2, 1.6, 0.3, 3.4, 0xfef08a); // walkable sandbar spit
      b.box(-2.8, 0.55, -2.4, 3.4, 1.6, 3.0, 0xd4b483); // Nissi rocky islet
      b.box(-2.8, 2.15, -2.4, 2.2, 0.75, 2.0, 0x16a34a);
      // Iconic Cape Greco natural golden limestone Love Bridge sea arch on right!
      b.box(3.8, 0.55, -2.0, 2.8, 4.0, 3.4, 0xe8c78b);
      b.box(2.0, 3.2, -0.2, 2.4, 1.1, 4.8, 0xd4a96a); // sweeping natural bridge arch!
      b.box(2.0, 0.55, 2.4, 2.2, 3.2, 2.0, 0xe8c78b);
      return true;
    }

    case 'kourion': {
      b.box(0, 0, 3.6, 12.6, 0.55, 3.8, 0x0284c7); // Episkopi Bay Mediterranean
      b.box(0, 0, -1.2, 12.6, 1.4, 7.2, 0xd4b483); // Sun-baked bluff
      const lime = 0xf3e8d2;
      // Stepped semicircular Greco-Roman stone theatre bowl!
      for (let tier = 0; tier < 4; tier++) {
        const r = 2.0 + tier * 0.9;
        for (let i = 0; i <= 8; i++) {
          const a = Math.PI + (i / 8) * Math.PI;
          b.box(Math.cos(a) * r, 1.4 + tier * 0.75, 0.4 + Math.sin(a) * r, 1.1, 0.75, 1.1, tier % 2 === 0 ? lime : 0xe5d3b3);
        }
      }
      // Circular orchestra stage & classical Corinthian columns
      b.box(0, 1.4, 0.6, 2.8, 0.25, 2.2, 0xfef3c7);
      for (const cx of [-4.2, 4.2]) {
        b.box(cx, 1.4, 1.2, 0.65, 3.4, 0.65, lime);
      }
      return true;
    }

    case 'troodos': {
      b.box(0, 0, 0, 12.6, 1.0, 11.4, 0x15803d); // Troodos pine ridges
      b.box(0, 1.0, -3.4, 11.8, 3.2, 4.0, 0x166534); // mountain peaks behind
      // Kykkos Byzantine mountain monastery cloister courtyard
      b.box(0, 1.0, 0.6, 8.8, 3.2, 6.2, 0xf5f0e4);
      b.box(0, 4.2, 0.6, 9.2, 1.0, 6.6, 0xc2410c); // terracotta pitched roofs
      // Glittering golden Byzantine mosaic arcades & central sanctuary dome!
      b.box(0, 1.4, 3.75, 5.8, 2.0, 0.18, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      b.box(0, 5.2, 0.6, 2.6, 2.0, 2.6, 0xf5f0e4);
      b.box(0, 7.2, 0.6, 2.4, 1.4, 2.4, 0xd97706); // gilded dome
      // Tall Troodos cedar & pine trees
      for (const [tx, tz] of [[-4.8, -3.2], [4.8, -3.2], [0, -4.2]]) {
        b.box(tx, 4.2, tz, 1.6, 3.2, 1.6, 0x14532d);
      }
      return true;
    }

    // ==========================================
    // 🇲🇪 MONTENEGRO
    // ==========================================
    case 'kotorbay': {
      b.box(0, 0, 2.4, 12.6, 0.55, 6.2, 0x0369a1); // Mirror-calm cobalt fjord bay
      // Sheer 1,000 m Mount Lovćen limestone cliffs plunging into Kotor Bay!
      b.box(0, 0.55, -2.6, 12.0, 6.8, 4.8, 0x57534e);
      b.box(-2.8, 7.35, -3.2, 5.6, 2.4, 3.2, 0x78716c);
      b.box(2.8, 7.35, -3.2, 5.2, 2.0, 3.2, 0x64748b);
      // Zigzagging Venetian San Giovanni Fortress walls climbing the cliff!
      for (let i = 0; i < 4; i++) {
        b.box(-2.4 + i * 1.5, 2.2 + i * 1.4, -0.1, 2.8, 0.65, 0.75, 0xe7dfd1);
      }
      b.box(2.0, 7.35, -1.6, 2.6, 1.6, 2.0, 0xd6cfc2); // San Giovanni summit fort
      // Medieval Kotor Old Town terracotta roofs & white cruise yacht
      for (const hx of [-3.4, -1.2, 1.0]) {
        b.box(hx, 0.55, 0.8, 1.8, 1.8, 1.8, 0xf5f0e4);
        b.box(hx, 2.35, 0.8, 2.0, 0.65, 2.0, 0xc2410c);
      }
      b.box(3.4, 0.55, 3.6, 3.0, 0.65, 1.1, 0xf8fafc);
      return true;
    }

    case 'svetistefan': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x0284c7); // Emerald-blue Adriatic
      // Mainland twin rosy-pink pebble beaches!
      b.box(0, 0.55, -4.2, 12.0, 0.7, 2.8, 0xfda4af);
      b.box(0, 1.25, -4.8, 12.0, 1.0, 1.6, 0x15803d); // cypress shoreline
      // Narrow stone tombolo causeway linking mainland to fortified islet!
      b.box(0, 0.55, -1.6, 1.2, 0.6, 3.2, 0xe7dfd1);
      // Iconic Sveti Stefan medieval terracotta island village!
      b.box(0, 0.55, 1.8, 6.4, 1.8, 5.2, 0xb8ad9e);
      const villas = [
        { x: -1.6, z: 1.2, h: 1.6 },
        { x: 1.4, z: 1.2, h: 1.9 },
        { x: -0.2, z: 2.6, h: 2.2 },
        { x: 0.2, z: 0.4, h: 1.7 },
      ];
      for (const v of villas) {
        b.box(v.x, 2.35, v.z, 2.0, v.h, 1.8, 0xf5f0e4);
        b.box(v.x, 2.35 + v.h, v.z, 2.2, 0.75, 2.0, 0xc2410c);
      }
      b.box(-2.4, 2.35, 2.6, 0.7, 2.2, 0.7, 0x166534); // Mediterranean cypress
      return true;
    }

    case 'durmitor': {
      // Deep rushing turquoise Tara River Gorge below!
      b.box(0, 0, 1.8, 12.6, 0.55, 5.8, 0x06b6d4);
      // Steep canyon cliffs framing the iconic 5-arch Đurđevića Tara Bridge
      b.box(-4.8, 0.55, 1.8, 3.0, 4.4, 5.4, 0x57534e);
      b.box(4.8, 0.55, 1.8, 3.0, 4.4, 5.4, 0x57534e);
      b.box(0, 4.4, 1.8, 11.4, 0.55, 1.6, 0xe2e8f0); // bridge deck 172 m high!
      for (const px of [-2.4, 0, 2.4]) {
        b.box(px, 0.55, 1.8, 0.65, 3.9, 1.2, 0xcbd5e1); // soaring canyon piers
      }
      b.box(0, 3.1, 1.8, 4.2, 0.45, 1.1, 0xe2e8f0); // grand central arch span
      // Jagged Durmitor alpine peaks & emerald Black Lake behind!
      b.box(0, 0.55, -2.8, 12.0, 2.4, 4.4, 0x14532d);
      b.box(-2.4, 2.95, -3.6, 4.2, 4.6, 2.8, 0x64748b);
      b.box(-2.4, 7.55, -3.6, 2.2, 1.4, 1.8, 0xf8fafc); // Bobotov Kuk peak
      b.box(2.2, 2.95, -2.8, 4.4, 0.35, 2.6, 0x10b981); // Emerald Black Lake
      return true;
    }

    case 'ostrog': {
      b.box(0, 0, 0, 12.6, 0.85, 11.2, 0x15803d); // Zeta Valley greenery
      // Towering sheer vertical dark Mount Ostroška Greda cliff face!
      b.box(0, 0.85, -2.0, 11.4, 9.6, 4.4, 0x57534e);
      b.box(-3.8, 0.85, -0.4, 3.2, 8.4, 2.2, 0x44403c);
      b.box(3.8, 0.85, -0.4, 3.2, 8.4, 2.2, 0x44403c);
      // Miraculous gleaming chalk-white Ostrog Monastery carved straight into the cliff!
      b.box(0, 3.0, 0.0, 4.6, 4.4, 2.2, 0xf8fafc, { emissive: 0xe2e8f0, emissiveIntensity: 0.25 });
      b.box(0, 7.4, 0.0, 4.8, 0.65, 2.4, 0xc2410c); // red-tile overhang tucked under rock
      // Dark arched monastery galleries across the bright white cliff facade
      for (const ax of [-1.2, 0, 1.2]) {
        b.box(ax, 3.6, 1.15, 0.7, 1.2, 0.15, 0x1e293b);
        b.box(ax, 5.4, 1.15, 0.7, 1.1, 0.15, 0x1e293b);
      }
      // Winding mountain pilgrimage terrace below
      b.box(0, 0.85, 2.2, 6.4, 1.4, 2.6, 0x94a3b8);
      return true;
    }

    default:
      return false;
  }
}

// Ensure Vite reloads active WebGL scenes cleanly if voxel builders are edited
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    window.location.reload();
  });
}
