import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Century Part 1 (56 models):
// Albania, Bulgaria, Estonia, Slovakia, Bosnia & Herzegovina, Israel, Azerbaijan, Armenia
export function buildCenturyPart1VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ALBANIA
    case 'berat': {
      b.box(0, 0, 3.2, 12.8, 0.55, 4.4, 0x06b6d4); // Osum River
      b.box(0, 1.1, 3.2, 7.6, 0.45, 1.4, 0xd6cfc2); // 1780 Gorica stone bridge!
      // Stacked "Thousand Windows" whitewashed Ottoman houses climbing the hill!
      for (let row = 0; row < 3; row++) {
        for (let col = -3.8; col <= 3.8; col += 2.5) {
          const y = 0.6 + row * 1.9;
          const z = 0.2 - row * 1.65;
          b.box(col, y, z, 2.2, 1.8, 2.0, 0xf8fafc);
          b.box(col, y + 1.8, z, 2.4, 0.55, 2.2, 0xc2410c);
          b.box(col, y + 0.85, z + 1.05, 1.6, 0.65, 0.14, 0x1e293b); // dark timber windows!
        }
      }
      b.box(0, 6.4, -3.6, 7.8, 2.2, 2.8, 0xd6c3a1); // Hilltop Berat Castle!
      return true;
    }

    case 'gjirokaster': {
      b.box(0, 0, 0, 12.6, 1.2, 11.6, 0x64748b); // Steep stony hill
      // Silver-slate-roofed Ottoman kulla houses below
      for (const [hx, hz] of [[-3.4, 2.6], [0, 3.2], [3.4, 2.4]]) {
        b.box(hx, 1.2, hz, 2.6, 2.4, 2.4, 0xf5f0e4);
        b.box(hx, 3.6, hz, 2.9, 0.9, 2.7, 0x94a3b8); // silver stone slate roof!
      }
      // Mighty hilltop Gjirokastër Fortress & arched Clock Tower!
      b.box(0, 1.2, -2.0, 10.2, 4.6, 4.4, 0xcbd5e1);
      b.box(2.4, 5.8, -2.0, 2.2, 4.2, 2.2, 0xe2e8f0); // iconic fortress clock tower!
      b.box(2.4, 8.2, -0.85, 1.1, 1.1, 0.14, 0x1e293b);
      return true;
    }

    case 'ksamilriviera': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x06b6d4); // Electric-cyan Ionian sea!
      b.box(0, 0.55, 0, 10.6, 0.16, 9.6, 0x22d3ee, { opacity: 0.75 });
      // Twin lush pine-crowned Ksamil emerald islets!
      b.box(-3.2, 0.55, -2.2, 4.4, 1.6, 4.0, 0x15803d);
      b.box(2.8, 0.55, -2.6, 3.8, 1.4, 3.6, 0x16a34a);
      // White pebble shore & timber sunset cabana pier!
      b.box(0, 0.55, 3.8, 10.8, 0.65, 3.0, 0xf8fafc);
      b.box(0.8, 1.2, 1.4, 1.8, 0.3, 4.2, 0x92400e);
      b.box(0.8, 1.5, -0.2, 2.6, 1.4, 2.4, 0xa16207); // thatched pier cabana
      return true;
    }

    case 'butrint': {
      b.box(0, 0, 3.4, 12.8, 0.55, 4.2, 0x0d9488); // Tranquil Lake Butrint lagoon
      b.box(0, 0, -1.8, 12.8, 0.9, 6.2, 0x15803d); // eucalyptus peninsula
      const lime = 0xe7dfd1;
      // 4th c. BCE spring-fed Greek-Roman stone amphitheatre!
      for (let t = 0; t < 3; t++) {
        b.box(1.4, 0.9 + t * 0.75, -0.6 - t * 0.8, 6.4 - t * 0.5, 0.75, 2.0, t % 2 === 0 ? lime : 0xd6cfc2);
      }
      b.box(1.4, 0.95, 0.8, 3.2, 0.2, 2.0, 0x06b6d4); // spring-fed orchestra pool!
      // Hilltop Venetian stone acropolis tower on left
      b.box(-3.8, 0.9, -2.6, 3.6, 5.4, 3.6, 0xd4b483);
      return true;
    }

    case 'thethalps': {
      b.box(0, 0, 0, 12.8, 0.85, 11.8, 0x15803d); // Theth alpine valley
      // Jagged 2,694 m Accursed Mountains limestone peaks behind!
      b.box(-1.6, 0.85, -3.4, 9.6, 6.2, 4.0, 0x64748b);
      b.box(-1.6, 7.05, -3.6, 5.2, 2.6, 2.6, 0xe2e8f0);
      // Storybook shingled stone Theth Alpine Church on left
      b.box(-2.6, 0.85, 1.8, 3.0, 2.6, 3.4, 0xd6cfc2);
      b.box(-2.6, 3.45, 1.8, 3.4, 1.6, 3.8, 0x475569);
      // Luminous electric-blue Syri i Kaltër waterfall pool on right!
      b.box(3.2, 0.85, 2.0, 4.6, 0.3, 4.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.85 });
      b.box(3.2, 1.15, -0.2, 1.4, 3.8, 0.5, 0xe0f2fe);
      return true;
    }

    case 'tiranaskanderbeg': {
      b.box(0, 0, 0, 12.8, 0.7, 11.6, 0xd6cfc2); // Marble Skanderbeg Square
      // 1822 slender Tirana Clock Tower & Et'hem Bey Ottoman dome on left
      b.box(-3.2, 0.7, -1.8, 3.8, 3.2, 3.8, 0xf5f0e4);
      b.box(-3.2, 3.9, -1.8, 2.4, 1.8, 2.4, 0x475569);
      b.box(-0.6, 0.7, -2.0, 1.5, 7.6, 1.5, 0xe7dfd1); // Clock Tower!
      // Iconic climbable colorful Tirana Pyramid on right!
      b.box(3.0, 0.7, 1.0, 5.2, 1.6, 5.2, 0x94a3b8);
      b.box(3.0, 2.3, 1.0, 3.6, 1.6, 3.6, 0xef4444); // vibrant glass cubes!
      b.box(3.0, 3.9, 1.0, 2.0, 1.4, 2.0, 0xfacc15);
      return true;
    }

    case 'krujecastle': {
      b.box(0, 0, 0, 12.6, 1.2, 11.6, 0x15803d); // Mount Krujë crag
      // Sheer cliffside 15th-century Skanderbeg Fortress & Watchtower!
      b.box(0, 1.2, -2.2, 9.6, 4.4, 4.6, 0xd6cfc2);
      b.box(-2.8, 5.6, -2.2, 2.4, 4.0, 2.4, 0xe7dfd1); // medieval hero watchtower!
      b.box(2.2, 5.6, -2.2, 4.4, 2.6, 3.2, 0xf5f0e4); // Skanderbeg Museum hall
      // Cobbled Old Bazaar wooden-eave stalls climbing foreground
      for (const bx of [-2.8, 0.4, 3.4]) {
        b.box(bx, 1.2, 3.0, 2.4, 1.8, 2.2, 0x92400e);
        b.box(bx, 3.0, 3.0, 2.8, 0.8, 2.6, 0xc2410c);
      }
      return true;
    }

    // BULGARIA
    case 'rilamonastery': {
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0x94a3b8); // Cobbled monastic courtyard
      // Signature black-white-crimson striped 4-story Revival cloister wings!
      b.box(0, 0.75, -4.4, 11.8, 4.4, 2.4, 0xf8fafc);
      b.box(-4.8, 0.75, 0, 2.2, 4.4, 10.6, 0xf8fafc);
      b.box(4.8, 0.75, 0, 2.2, 4.4, 10.6, 0xf8fafc);
      for (const sx of [-3.6, -1.2, 1.2, 3.6]) {
        b.box(sx, 2.2, -3.15, 0.85, 2.8, 0.2, 0x1e293b); // zebra Revival stripes!
      }
      b.box(0, 5.15, -4.4, 12.0, 0.9, 2.6, 0xb91c1c);
      // Central 5-domed Nativity Church & 1335 Hrelyo's Stone Tower!
      b.box(0, 0.75, 0.6, 4.6, 3.2, 5.4, 0xdc2626);
      b.box(0, 3.95, 0.6, 2.4, 2.0, 2.4, 0xfacc15); // central gold cupola
      b.box(-2.8, 0.75, 1.8, 1.8, 6.2, 1.8, 0x78716c); // medieval Hrelyo's Tower!
      return true;
    }

    case 'alexandernevsky': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x94a3b8); // Sofia cathedral plaza
      const lime = 0xf5f0e4;
      const gold = 0xfacc15;
      const green = 0x10b981;
      // Monumental Neo-Byzantine limestone cathedral body
      b.box(0, 0.7, 0, 9.6, 4.2, 8.2, lime);
      // Colossal central gold-plated dome & 53 m belfry!
      b.box(0, 4.9, -0.4, 4.4, 2.4, 4.4, 0xe7dfd1);
      b.box(0, 7.3, -0.4, 4.0, 2.2, 4.0, gold, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      b.box(0, 4.9, 3.6, 2.4, 4.6, 2.4, lime); // soaring front belfry!
      b.box(0, 9.5, 3.6, 2.0, 1.4, 2.0, gold, { emissive: 0xd97706, emissiveIntensity: 0.7 });
      // Oxidized seafoam-green flanking domes
      for (const [dx, dz] of [[-3.4, -2.4], [3.4, -2.4], [-3.4, 1.6], [3.4, 1.6]]) {
        b.box(dx, 4.9, dz, 2.0, 1.6, 2.0, green);
      }
      return true;
    }

    case 'plovdivtheatre': {
      b.box(0, 0, 0, 12.6, 0.8, 11.6, 0xd4b483); // Plovdiv hill saddle
      const marble = 0xf8fafc;
      // Stepped semicircular 1st-century white-marble seating tiers!
      for (let t = 0; t < 4; t++) {
        const r = 2.0 + t * 0.9;
        for (let i = 0; i <= 8; i++) {
          const a = Math.PI + (i / 8) * Math.PI;
          b.box(Math.cos(a) * r, 0.8 + t * 0.8, 0.6 + Math.sin(a) * r, 1.15, 0.8, 1.15, t % 2 === 0 ? marble : 0xe2e8f0);
        }
      }
      // Iconic two-story Ionic marble stage colonnade (scaenae frons) in front!
      b.box(0, 0.8, 3.0, 8.6, 1.0, 1.6, 0xe2e8f0);
      for (const cx of [-3.4, -1.7, 0, 1.7, 3.4]) {
        b.box(cx, 1.8, 3.0, 0.55, 3.8, 0.55, marble);
      }
      b.box(0, 5.6, 3.0, 8.4, 0.8, 1.4, 0xf1f5f9);
      return true;
    }

    case 'tsarevets': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0d9488); // Winding Yantra River S-loop
      // Fortified hilltop medieval capital of Tsarevets!
      b.box(0, 0.55, -0.6, 9.6, 3.6, 7.6, 0x78716c);
      b.box(0, 4.15, -0.6, 8.8, 1.2, 6.8, 0xd6cfc2); // crenellated fortress walls
      b.box(0, 1.4, 4.2, 1.8, 0.65, 3.2, 0xb8ad9e); // stone drawbridge causeway
      // Crown Patriarchal Cathedral & slender belfry at peak!
      b.box(0, 5.35, -1.0, 4.2, 2.8, 4.2, 0xe7dfd1);
      b.box(0, 8.15, -1.0, 2.0, 2.2, 2.0, 0x475569);
      return true;
    }

    case 'nessebar': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7); // Black Sea peninsula
      b.box(0, 0.55, -0.8, 8.8, 1.2, 7.2, 0xd6cfc2); // rocky UNESCO old town
      // Ornate striped-brick 14th c. Christ Pantocrator Byzantine Church!
      b.box(-1.2, 1.75, -1.2, 4.8, 3.4, 3.8, 0xb45309);
      b.box(-1.2, 3.4, 0.75, 4.6, 0.45, 0.16, 0x10b981); // glazed emerald-ceramic trim!
      b.box(-1.2, 5.15, -1.2, 2.0, 2.2, 2.0, 0xc2410c);
      // Iconic 18th-century wooden Nessebar Causeway Windmill on right!
      b.box(3.4, 0.55, 3.6, 2.2, 3.8, 2.2, 0x78350f);
      b.box(3.4, 3.6, 4.8, 4.6, 0.45, 0.2, 0xfef3c7);
      b.box(3.4, 3.6, 4.8, 0.45, 4.6, 0.2, 0xfef3c7);
      return true;
    }

    case 'belogradchik': {
      b.box(0, 0, 0, 12.8, 0.85, 11.6, 0x15803d); // Balkan foothills
      // Towering 200 m crimson sandstone pillars forming natural fortress walls!
      const red = 0xb91c1c;
      const warm = 0xc2410c;
      b.box(-3.8, 0.85, -1.6, 3.6, 8.4, 4.2, red);
      b.box(3.8, 0.85, -1.8, 3.4, 7.8, 4.0, warm);
      b.box(0, 0.85, -3.6, 3.8, 9.2, 3.0, red);
      // Stone medieval Kaleto fortress ramparts & gateway wedged cleanly inside!
      b.box(0, 0.85, 0.8, 6.2, 4.0, 3.4, 0xd6cfc2);
      b.box(0, 1.0, 2.55, 1.6, 2.2, 0.25, 0x292524);
      return true;
    }

    case 'sevenrilalakes': {
      // Stepped emerald alpine staircase holding sapphire glacial cirque lakes!
      b.box(0, 0, 0, 12.8, 1.2, 11.8, 0x15803d);
      b.box(0, 1.2, -1.6, 11.8, 2.0, 8.4, 0x16a34a);
      b.box(0, 3.2, -3.4, 11.0, 2.6, 4.6, 0x64748b);
      b.box(-2.4, 5.8, -4.0, 4.8, 2.2, 2.8, 0xe2e8f0);
      // Glittering stepped glacial lakes: Lower, Kidney & deep sapphire Eye!
      b.box(2.6, 1.25, 3.4, 4.4, 0.25, 3.0, 0x06b6d4);
      b.box(-2.4, 3.25, 0.8, 4.8, 0.25, 3.4, 0x0ea5e9); // The Kidney!
      b.box(2.0, 5.85, -2.6, 3.6, 0.25, 2.6, 0x1d4ed8); // Deep sapphire The Eye!
      return true;
    }

    // ESTONIA
    case 'tallinnoldtown': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0x64748b); // Cobblestone Old Town
      // Conical red-capped medieval Hanseatic rampart towers!
      for (const [tx, tz, h] of [[-4.2, 2.2, 4.6], [4.2, 2.2, 4.6]]) {
        b.box(tx, 0.8, tz, 2.2, h, 2.2, 0xe7dfd1);
        b.box(tx, 0.8 + h, tz, 2.5, 2.4, 2.5, 0xdc2626); // fairytale conical terracotta cap!
      }
      b.box(0, 0.8, 2.2, 6.6, 3.2, 1.6, 0xd6cfc2); // medieval Viru curtain wall
      // Toompea Hill crowned with onion-domed Alexander Nevsky & Gothic spire!
      b.box(0, 0.8, -2.2, 8.4, 3.8, 4.8, 0xfda4af);
      b.box(-1.6, 4.6, -2.2, 2.6, 2.4, 2.6, 0x1e293b); // dark onion dome!
      b.box(2.4, 4.6, -2.2, 1.4, 5.4, 1.4, 0x10b981); // soaring St. Olaf / Town Hall spire!
      return true;
    }

    case 'lahemaabog': {
      // Surreal amber-rust Estonia peat bog & mirror-still blue pools!
      b.box(0, 0, 0, 12.8, 0.65, 11.8, 0xb45309); // golden-rust sphagnum moss
      b.box(2.2, 0.68, 1.8, 5.4, 0.16, 4.4, 0x0284c7); // mirror-calm bog pool!
      b.box(-3.0, 0.68, 2.8, 3.6, 0.16, 3.2, 0x0369a1);
      // Raised wooden Viru Bog boardwalk winding straight to tall timber watchtower!
      b.box(0, 0.85, 1.4, 1.5, 0.25, 8.8, 0xd4a359);
      b.box(-2.4, 0.65, -2.6, 2.6, 7.6, 2.6, 0x78350f); // tall timber observation tower!
      b.box(-2.4, 8.25, -2.6, 3.2, 0.9, 3.2, 0x92400e);
      return true;
    }

    case 'saaremaacastle': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7); // Star-shaped castle water moat!
      b.box(0, 0.55, 0, 9.6, 0.9, 8.8, 0x16a34a); // grassy star bastions
      // Crisp pale-dolomite 1380s Kuressaare Bishop's Cube Castle!
      b.box(0, 1.45, 0, 6.2, 4.4, 6.2, 0xe7dfd1);
      b.box(0, 5.85, 0, 6.5, 0.9, 6.5, 0xb91c1c);
      b.box(-2.8, 1.45, -2.8, 1.8, 7.8, 1.8, 0xf5f0e4); // Tall Hermann corner tower!
      b.box(-2.8, 9.25, -2.8, 2.0, 1.4, 2.0, 0x334155);
      return true;
    }

    case 'kadriorg': {
      b.box(0, 0, 0, 12.8, 0.7, 11.6, 0x15803d); // Kadriorg Royal Park
      b.box(0, 0.7, 3.2, 6.8, 0.25, 3.0, 0x38bdf8); // Swan Pond
      b.box(-1.2, 0.95, 3.2, 0.9, 0.5, 0.7, 0xf8fafc); // white swan
      // Radiant burnt-terracotta & cream 1718 Baroque Kadriorg Palace!
      b.box(0, 0.7, -2.2, 10.6, 4.2, 4.2, 0xc2410c);
      for (const px of [-3.6, -1.2, 1.2, 3.6]) {
        b.box(px, 0.7, -0.05, 0.55, 4.0, 0.16, 0xf8fafc); // crisp white pilasters!
      }
      b.box(0, 4.9, -2.2, 11.0, 1.4, 4.6, 0x334155);
      return true;
    }

    case 'tartusquare': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x94a3b8); // Town Hall Square cobbles
      // Rose-pink 1789 Tartu Town Hall with melodic bell spire!
      b.box(0, 0.7, -2.4, 8.6, 4.2, 4.0, 0xfda4af);
      b.box(0, 4.9, -2.4, 9.0, 1.4, 4.4, 0xb91c1c);
      b.box(0, 6.3, -2.4, 1.8, 3.6, 1.8, 0xf8fafc); // carillon spire!
      // Iconic bronze Kissing Students Umbrella Fountain out front!
      b.box(0, 0.7, 2.8, 3.4, 0.55, 3.4, 0x38bdf8);
      b.box(0, 1.25, 2.8, 0.85, 1.8, 0.85, 0x475569);
      b.box(0, 3.05, 2.8, 1.8, 0.45, 1.8, 0x64748b); // bronze umbrella!
      return true;
    }

    case 'narvacastle': {
      b.box(0, 0, 3.2, 12.8, 0.55, 4.4, 0x0369a1); // Swift Narva River border
      b.box(0, 0, -1.8, 12.8, 1.4, 6.0, 0x78716c); // steep limestone riverbank
      // 1256 Pale-limestone Hermann Castle & towering 51 m keep!
      b.box(0, 1.4, -2.0, 9.4, 3.8, 4.6, 0xd6cfc2);
      b.box(-2.4, 1.4, -2.0, 2.8, 8.8, 2.8, 0xe7dfd1); // 51 m Tall Hermann Keep!
      b.box(-2.4, 10.2, -2.0, 3.0, 1.4, 3.0, 0x991b1b);
      return true;
    }

    case 'parnubeach': {
      b.box(0, 0, 2.2, 12.8, 0.55, 7.0, 0x06b6d4); // Shallow warm Pärnu Bay
      b.box(0, 0, -2.8, 12.8, 0.85, 4.8, 0xfde68a); // Golden Baltic beach
      // Sleek 1937 white Functionalist Beach Hotel & Mushroom Balcony!
      b.box(-2.0, 0.85, -3.0, 7.4, 3.2, 3.4, 0xf8fafc);
      b.box(-2.0, 4.05, -1.0, 2.6, 0.65, 2.2, 0xe2e8f0); // iconic mushroom balcony!
      // 2 km Stone Sunset Mole pier stretching out into Pärnu Bay!
      b.box(3.4, 0.55, 2.4, 1.8, 0.65, 6.8, 0x94a3b8);
      return true;
    }

    // SLOVAKIA
    case 'spiscastle': {
      b.box(0, 0, 0, 12.8, 1.2, 11.8, 0x16a34a); // Green Spiš valley
      b.box(0, 1.2, 0, 10.4, 2.4, 8.2, 0xe2e8f0); // sheer white travertine hill!
      // Sprawling 4-hectare white limestone citadel walls & central keep!
      b.box(0, 3.6, 0, 9.2, 2.4, 6.8, 0xf5f0e4);
      b.box(-1.6, 6.0, -0.6, 4.6, 2.6, 3.8, 0xe7dfd1);
      b.box(-1.6, 8.6, -0.6, 2.2, 3.2, 2.2, 0xf8fafc); // towering round central keep!
      return true;
    }

    case 'hightatras': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x0284c7); // Glacial Štrbské Pleso mirror lake
      // Jagged 2,655 m High Tatras granite peaks behind!
      b.box(0, 0.55, -3.4, 12.2, 4.8, 4.0, 0x64748b);
      b.box(-2.4, 5.35, -3.6, 4.8, 3.6, 2.8, 0xf8fafc);
      b.box(2.6, 5.35, -3.6, 4.6, 4.2, 2.8, 0xe2e8f0);
      // Red-roofed alpine grand lodge & soaring ski-jump tower!
      b.box(-3.0, 0.55, -0.8, 4.4, 2.6, 2.6, 0xfef3c7);
      b.box(-3.0, 3.15, -0.8, 4.6, 1.0, 2.8, 0xdc2626);
      b.box(3.6, 0.55, -0.8, 1.2, 6.4, 2.2, 0x94a3b8); // Olympic ski jump!
      return true;
    }

    case 'bratislavacastle': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.8, 0x0369a1); // Danube River
      // Bright snow-white four-cornered "Upside-Down Table" Bratislava Castle on left!
      b.box(-2.8, 0.55, -2.4, 6.4, 2.2, 5.2, 0x15803d); // castle hill
      b.box(-2.8, 2.75, -2.4, 5.2, 3.2, 4.2, 0xf8fafc);
      b.box(-2.8, 5.95, -2.4, 5.4, 0.9, 4.4, 0xdc2626);
      for (const [tx, tz] of [[-5.0, -4.2], [-0.6, -4.2], [-5.0, -0.6], [-0.6, -0.6]]) {
        b.box(tx, 5.95, tz, 1.2, 2.4, 1.2, 0xf8fafc);
        b.box(tx, 8.35, tz, 1.3, 0.9, 1.3, 0xb91c1c);
      }
      // Futuristic 95 m single-pylon Danube UFO Bridge on right!
      b.box(3.0, 2.0, 2.6, 6.2, 0.55, 2.2, 0x475569);
      b.box(4.4, 0.55, 2.6, 1.1, 8.2, 1.1, 0xe2e8f0);
      b.box(4.4, 8.75, 2.6, 3.2, 0.95, 2.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.75 }); // UFO sky pod!
      return true;
    }

    case 'bojnicecastle': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x06b6d4); // Fairytale castle moat!
      const cream = 0xfef3c7;
      const turq = 0x14b8a6;
      // Romantic Loire-inspired cream palace & soaring conical turquoise spires!
      b.box(0, 0.55, 0, 7.6, 4.2, 6.4, cream);
      b.box(0, 4.75, 0, 7.8, 1.2, 6.6, turq);
      for (const [tx, tz, h] of [[0, -1.2, 5.4], [-3.4, 2.6, 4.0], [3.4, 2.6, 4.0], [3.4, -2.6, 4.4]]) {
        b.box(tx, 4.75, tz, 1.7, h * 0.55, 1.7, cream);
        b.box(tx, 4.75 + h * 0.55, tz, 1.9, h * 0.5, 1.9, turq); // fairytale turquoise cone!
      }
      return true;
    }

    case 'oravacastle': {
      b.box(0, 0, 3.4, 12.6, 0.55, 4.2, 0x0284c7); // Orava River
      // Vertical 112 m limestone needle crag with 3 stacked red-roofed fortresses!
      b.box(0, 0.55, -1.6, 6.8, 4.6, 5.2, 0x64748b);
      b.box(1.4, 2.4, 0.2, 3.6, 2.2, 2.8, 0xf5f0e4); // Lower Castle
      b.box(1.4, 4.6, 0.2, 3.8, 0.85, 3.0, 0xb91c1c);
      b.box(-0.6, 5.15, -1.6, 4.8, 2.8, 3.6, 0xe7dfd1); // Middle Castle
      b.box(-0.6, 7.95, -1.6, 5.0, 0.9, 3.8, 0xdc2626);
      b.box(-1.2, 8.85, -2.0, 2.6, 2.4, 2.4, 0xf8fafc); // Summit Eagle's Nest Citadel!
      b.box(-1.2, 11.25, -2.0, 2.8, 1.2, 2.6, 0xb91c1c);
      return true;
    }

    case 'kosicecathedral': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x94a3b8); // Košice Main Street
      b.box(3.4, 0.7, 3.4, 3.2, 0.45, 3.2, 0x38bdf8); // Singing Fountain!
      // St. Elisabeth High Gothic Cathedral with green-and-gold diamond tiled roof!
      b.box(-0.8, 0.7, -1.0, 7.6, 4.8, 5.4, 0xe7dfd1);
      b.box(-0.8, 5.5, -1.0, 7.8, 1.4, 5.6, 0x10b981);
      b.box(-0.8, 6.9, -1.0, 5.4, 0.9, 3.8, 0xfacc15);
      b.box(-3.8, 0.7, 1.2, 2.2, 7.6, 2.2, 0xd6cfc2); // 59 m Sigismund Tower!
      b.box(-3.8, 8.3, 1.2, 1.6, 2.4, 1.6, 0x059669);
      return true;
    }

    case 'slovakparadise': {
      b.box(0, 0, 0, 12.6, 0.55, 11.8, 0x0d9488); // Suchá Belá canyon stream
      b.box(-4.4, 0.55, 0, 3.6, 7.4, 11.2, 0x15803d); // mossy canyon cliffs
      b.box(4.4, 0.55, 0, 3.6, 7.4, 11.2, 0x166534);
      // Foaming waterfall tumbling down the narrow karst ravine!
      b.box(-0.6, 0.55, -2.6, 2.6, 6.8, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.75 });
      // Signature vertical steel hiking ladder bolted right beside the waterfall!
      b.box(1.6, 0.55, -2.0, 0.9, 7.0, 0.25, 0xcbd5e1);
      b.box(0, 1.0, 2.4, 2.4, 0.35, 5.2, 0x92400e); // rustic wooden log bridge!
      return true;
    }

    // BOSNIA & HERZEGOVINA
    case 'mostarbridge': {
      b.box(0, 0, 0, 13.0, 0.55, 11.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.45 }); // Electric-emerald Neretva River!
      const stone = 0xf5f0e4;
      // Twin fortified medieval bridge towers flanking both riverbanks!
      b.box(-4.6, 0.55, 0, 3.2, 6.2, 4.4, 0xd6cfc2);
      b.box(-4.6, 6.75, 0, 3.4, 1.2, 4.6, 0x78716c);
      b.box(4.6, 0.55, 0, 3.2, 6.8, 4.4, 0xd6cfc2);
      b.box(4.6, 7.35, 0, 3.4, 1.2, 4.6, 0x78716c);
      // Iconic soaring single-arch humpback white limestone Stari Most!
      b.box(-2.4, 3.6, 0, 2.4, 0.9, 2.2, stone);
      b.box(0, 4.8, 0, 2.8, 0.9, 2.2, stone); // 24 m diving apex!
      b.box(2.4, 3.6, 0, 2.4, 0.9, 2.2, stone);
      return true;
    }

    case 'sarajevosebilj': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x94a3b8); // Baščaršija Pigeon Square
      // Iconic carved octagonal wooden Sebilj Fountain centerpiece!
      b.box(0, 0.7, 1.6, 3.4, 1.4, 3.4, 0xe7dfd1); // stone fountain base
      b.box(0, 2.1, 1.6, 2.8, 2.4, 2.8, 0x78350f); // carved Ottoman woodwork!
      b.box(0, 4.5, 1.6, 3.8, 1.6, 3.8, 0x475569); // flaring lead dome roof
      // Ottoman copper-bazaar rooftops & slender stone minaret behind!
      b.box(-3.6, 0.7, -2.6, 4.4, 2.8, 3.4, 0xfef3c7);
      b.box(-3.6, 3.5, -2.6, 4.6, 0.9, 3.6, 0xc2410c);
      b.box(3.4, 0.7, -2.8, 1.2, 8.6, 1.2, 0xf5f0e4); // Gazi Husrev-beg minaret!
      return true;
    }

    case 'kravicafalls': {
      b.box(0, 0, 2.2, 12.8, 0.55, 6.8, 0x06b6d4); // Crystal turquoise swimming lake!
      // Curved 120 m mossy travertine emerald waterfall amphitheatre!
      b.box(0, 0.55, -3.6, 12.2, 5.4, 3.6, 0x15803d);
      b.box(-4.6, 0.55, -1.2, 3.2, 5.0, 4.8, 0x166534);
      b.box(4.6, 0.55, -1.2, 3.2, 5.0, 4.8, 0x166534);
      for (const wx of [-3.4, -1.2, 1.2, 3.4]) {
        b.box(wx, 0.55, -1.5, 1.8, 5.2, 0.55, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.75 });
      }
      return true;
    }

    case 'blagajtekija': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.45 }); // Buna emerald karst river!
      // Sheer 200 m vertical limestone cliff with dark Buna river cave mouth!
      b.box(0, 0.55, -2.6, 12.2, 9.2, 4.8, 0x78716c);
      b.box(-2.8, 0.55, -0.2, 4.2, 3.8, 1.6, 0x0f172a); // dark underground river cave!
      // Serene 1520 whitewashed Ottoman Blagaj Tekija dervish house tucked under the cliff!
      b.box(2.4, 0.55, 0.4, 4.6, 3.6, 3.2, 0xf8fafc);
      b.box(2.4, 2.8, 2.05, 3.2, 1.2, 0.2, 0x78350f); // overhanging wooden bay windows
      b.box(2.4, 4.15, 0.4, 5.0, 1.1, 3.6, 0x475569);
      return true;
    }

    case 'jajcefalls': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.2, 0x14b8a6); // Vrbas emerald gorge
      // Travertine cliff with 22 m waterfall plunging straight from downtown Jajce!
      b.box(0, 0.55, -2.2, 11.8, 4.6, 5.4, 0x15803d);
      b.box(0, 0.55, 0.6, 4.4, 4.6, 0.65, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.75 });
      // Medieval Bosnian royal citadel & St. Luke's stone tower crowning the town above!
      b.box(-2.2, 5.15, -2.8, 5.6, 2.8, 3.4, 0xd6cfc2);
      b.box(2.8, 5.15, -2.8, 1.6, 4.2, 1.6, 0xe7dfd1); // St. Luke's belfry!
      return true;
    }

    case 'pocitelj': {
      b.box(0, 0, 3.4, 12.8, 0.55, 4.0, 0x10b981); // Emerald Neretva River
      // Terraced karst amphitheatre stone hill town!
      b.box(0, 0.55, -2.0, 11.8, 3.4, 5.8, 0xa8a29e);
      // 1563 white-domed Hajji Alija Mosque & slender stone minaret!
      b.box(2.2, 3.95, -1.6, 3.4, 2.6, 3.4, 0xf5f0e4);
      b.box(2.2, 6.55, -1.6, 2.2, 1.6, 2.2, 0xe2e8f0);
      b.box(4.2, 3.95, -1.6, 0.9, 5.4, 0.9, 0xf8fafc); // slender Ottoman minaret
      // Octagonal Gavrankapetanović Watchtower crowning the ridge left!
      b.box(-3.2, 3.95, -2.8, 2.6, 5.2, 2.6, 0xd6cfc2);
      return true;
    }

    case 'unafalls': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.8, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.4 }); // Glowing Una emerald water
      // Stepped multi-tier 24.5 m Štrbački Buk travertine cascades!
      for (let i = 0; i < 3; i++) {
        b.box(0, 0.55 + i * 1.65, -0.4 - i * 1.6, 11.4, 1.65, 1.8, 0x15803d);
        b.box(0, 0.65 + i * 1.65, 0.55 - i * 1.6, 7.6, 1.55, 0.5, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.7 });
      }
      b.box(3.8, 2.2, 2.8, 1.6, 0.35, 5.2, 0x92400e); // wooden viewing walkway
      return true;
    }

    // ISRAEL
    case 'jerusalemoldcity': {
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0xf3ddb0); // Warm Jerusalem limestone plaza
      // Monumental ancient Western Wall limestone blocks along front!
      b.box(0, 0.75, 4.0, 11.6, 2.6, 1.6, 0xe8c78b);
      // Iconic 691 CE octagonal turquoise-mosaic Dome of the Rock crowned in radiant gold!
      b.box(0, 0.75, -1.2, 6.8, 3.4, 6.8, 0x0284c7); // glazed cobalt-turquoise octagon!
      b.box(0, 0.75, -1.2, 7.0, 1.5, 7.0, 0xf5f0e4); // white marble lower facade
      b.box(0, 4.15, -1.2, 4.4, 2.8, 4.4, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.7 }); // radiant golden dome!
      b.box(0, 6.95, -1.2, 2.6, 1.2, 2.6, 0xfde047, { emissive: 0xeab308, emissiveIntensity: 0.8 });
      return true;
    }

    case 'masada': {
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0xd4a359); // Judean Desert floor
      // Isolated flat boat-shaped 450 m ochre Masada rock mesa!
      b.box(0, 0.75, -0.8, 9.2, 5.4, 6.8, 0xc2855a);
      b.box(0, 6.15, -0.8, 8.4, 0.9, 6.0, 0xd9a86c); // flat mesa fortress top
      // King Herod's three-tiered hanging Northern Palace clinging to front cliff!
      b.box(0, 4.4, 2.8, 4.4, 1.4, 2.0, 0xf3ddb0);
      b.box(0, 2.8, 3.6, 3.4, 1.4, 1.6, 0xe8c78b);
      b.box(4.6, 3.8, 2.2, 1.4, 1.1, 1.2, 0xef4444); // desert cable car!
      return true;
    }

    case 'telavivbauhaus': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.4, 0x06b6d4); // Mediterranean Gordon Beach
      b.box(0, 0, -2.0, 12.8, 0.85, 5.6, 0xfde68a); // golden sand & promenade
      // Iconic curved 1930s UNESCO White City Bauhaus modernist balconies!
      b.box(-1.6, 0.85, -2.4, 7.6, 5.4, 3.8, 0xf8fafc);
      for (const by of [2.2, 3.8, 5.2]) {
        b.box(-1.6, by, -0.4, 6.4, 0.45, 0.75, 0xe2e8f0); // signature horizontal ribbon balconies!
      }
      b.box(4.0, 0.85, -2.6, 2.4, 7.6, 2.4, 0x38bdf8); // modern Tel Aviv glass tower
      return true;
    }

    case 'bahaigardens': {
      // 19 razor-symmetric emerald hanging terraces cascading down Mount Carmel!
      for (let i = 0; i < 5; i++) {
        b.box(0, i * 1.1, 3.0 - i * 1.5, 11.8 - i * 0.4, 1.1, 2.6, i % 2 === 0 ? 0x15803d : 0x16a34a);
        b.box(0, i * 1.1 + 1.05, 3.0 - i * 1.5, 2.2, 0.2, 2.2, 0xf8fafc); // axial marble steps
        b.box(-3.6, i * 1.1 + 1.05, 3.0 - i * 1.5, 2.0, 0.25, 1.4, 0xef4444); // crimson blooms
        b.box(3.6, i * 1.1 + 1.05, 3.0 - i * 1.5, 2.0, 0.25, 1.4, 0xef4444);
      }
      // Radiant 12,000-tile Golden Shrine of the Báb on upper central terrace!
      b.box(0, 4.4, -2.2, 4.2, 2.6, 4.2, 0xf8fafc);
      b.box(0, 7.0, -2.2, 3.0, 2.2, 3.0, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.75 });
      return true;
    }

    case 'eingedi': {
      b.box(0, 0, 2.0, 12.8, 0.55, 7.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 }); // Buoyant Dead Sea brine!
      // Sculptural pure-white crystalline Dead Sea salt mushrooms!
      for (const [sx, sz, s] of [[-2.6, 2.8, 1.0], [1.4, 3.6, 1.2], [3.8, 1.8, 0.9]]) {
        b.box(sx, 0.55, sz, 1.8 * s, 0.55, 1.8 * s, 0xf8fafc);
        b.box(sx, 1.1, sz, 2.4 * s, 0.35, 2.4 * s, 0xf1f5f9);
      }
      // Golden Judean cliffs & Ein Gedi oasis waterfall behind!
      b.box(0, 0.55, -3.2, 12.2, 5.6, 4.0, 0xd4a359);
      b.box(-2.0, 0.55, -1.1, 1.8, 5.2, 0.55, 0xe0f2fe); // David Waterfall!
      b.box(-4.2, 0.55, -0.6, 2.2, 2.6, 2.0, 0x16a34a);
      return true;
    }

    case 'eilatreef': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7); // Red Sea coral bay
      b.box(0, 0.55, -4.4, 12.2, 4.6, 2.8, 0xb91c1c); // crimson Eilat desert mountains!
      // Futuristic white 1975 Underwater Coral Observatory Tower & coastal pier!
      b.box(-3.0, 1.2, 0.8, 5.2, 0.4, 1.4, 0xe2e8f0);
      b.box(0.8, 0.55, 0.8, 2.4, 6.8, 2.4, 0xf8fafc);
      b.box(0.8, 5.6, 0.8, 3.8, 1.6, 3.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 }); // panoramic tower pod!
      // Vibrant Red Sea coral reef heads glowing right around the tower base!
      for (const [cx, cz, col] of [[3.6, 2.6, 0xf43f5e], [-1.8, 3.6, 0xfacc15], [4.2, -1.2, 0xa855f7]]) {
        b.box(cx, 0.55, cz, 1.8, 0.9, 1.8, col);
      }
      return true;
    }

    case 'caesarea': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.8, 0x06b6d4); // Mediterranean surf
      b.box(0, 0, -2.4, 12.8, 0.85, 5.2, 0xfde68a); // Golden Caesarea beach
      // 2,000-year-old honey-stone Roman Aqueduct arches striding straight along the sand!
      const stone = 0xe8c78b;
      b.box(0, 4.2, -1.2, 12.2, 1.1, 1.6, stone);
      for (const px of [-4.8, -2.4, 0, 2.4, 4.8]) {
        b.box(px, 0.85, -1.2, 1.1, 3.4, 1.5, 0xd4a96a);
      }
      return true;
    }

    // AZERBAIJAN
    case 'bakuflametowers': {
      b.box(0, 0, 3.4, 12.8, 0.55, 4.0, 0x0284c7); // Caspian Sea Bay
      b.box(0, 0, -1.6, 12.8, 1.2, 6.4, 0x334155); // Highland Park terrace
      // Iconic 182 m curving trio of glowing crimson-amber LED Flame Towers!
      const flames = [
        { x: -3.2, z: -1.6, h: 8.6 },
        { x: 0.2, z: -2.4, h: 10.6 },
        { x: 3.4, z: -1.2, h: 7.8 },
      ];
      for (const f of flames) {
        b.box(f.x, 1.2, f.z, 2.6, f.h * 0.45, 2.2, 0x1e293b);
        b.box(f.x + 0.3, 1.2 + f.h * 0.45, f.z, 2.0, f.h * 0.35, 1.8, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.9 });
        b.box(f.x + 0.6, 1.2 + f.h * 0.8, f.z, 1.0, f.h * 0.22, 1.0, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }
      return true;
    }

    case 'gobustan': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0xb8a99a); // Arid Caspian lunar steppe
      // Ancient 40,000-year petroglyph sandstone boulders on left!
      b.box(-3.2, 0.8, -1.6, 4.8, 4.4, 3.8, 0xd4a96a);
      b.box(-3.2, 2.4, 0.35, 2.8, 1.6, 0.14, 0x78350f); // carved prehistoric dancers!
      // Surreal bubbling grey lunar Mud Volcano cones on right!
      for (const [mx, mz, h] of [[2.8, 1.4, 4.2], [4.4, -2.0, 3.2], [0.6, 3.4, 2.6]]) {
        b.box(mx, 0.8, mz, 3.6, h * 0.55, 3.6, 0x64748b);
        b.box(mx, 0.8 + h * 0.55, mz, 2.0, h * 0.45, 2.0, 0x94a3b8);
        b.box(mx, 0.8 + h, mz, 1.0, 0.4, 1.0, 0x334155); // bubbling mud crater!
      }
      return true;
    }

    case 'shekipalace': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0x15803d); // Royal Caucasus garden
      b.box(0, 0.75, 3.4, 5.4, 0.25, 2.4, 0x0ea5e9); // reflecting pool
      // 1797 Nail-free Sheki Khans' Palace blazing with kaleidoscopic Shebeke stained glass!
      b.box(0, 0.75, -1.6, 8.8, 4.4, 4.0, 0xf5f0e4);
      b.box(0, 5.15, -1.6, 9.4, 1.2, 4.6, 0x78350f);
      // Glowing jewel-bright ruby, sapphire & emerald shebeke glass lattice facade!
      const gems = [0xef4444, 0x3b82f6, 0x10b981, 0xfacc15];
      gems.forEach((col, i) => {
        b.box(-3.0 + i * 2.0, 2.0, 0.45, 1.5, 2.4, 0.16, col, { emissive: col, emissiveIntensity: 0.75 });
      });
      // Two 500-year-old giant plane trees flanking the courtyard
      for (const tx of [-5.0, 5.0]) {
        b.box(tx, 0.75, 1.4, 0.9, 3.6, 0.9, 0x78350f);
        b.box(tx, 4.35, 1.4, 3.0, 2.6, 3.0, 0x16a34a);
      }
      return true;
    }

    case 'heydaraliyev': {
      b.box(0, 0, 0, 12.8, 0.75, 11.6, 0x16a34a); // Sculpted green terraced plaza
      const white = 0xf8fafc;
      // Zaha Hadid's seamless liquid-silk undulating snow-white ribbon shell!
      b.box(-4.2, 0.75, 0, 3.4, 1.6, 6.8, white);
      b.box(-1.6, 0.75, -0.4, 3.8, 3.8, 6.4, 0xf1f5f9);
      b.box(1.4, 0.75, -0.8, 4.2, 6.0, 6.0, white); // sweeping wave crest!
      b.box(4.2, 0.75, -0.4, 2.8, 3.4, 6.2, 0xe2e8f0);
      b.box(0.8, 1.2, 2.45, 5.4, 2.4, 0.18, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 }); // curved glass facade!
      return true;
    }

    case 'maidentower': {
      b.box(0, 0, 0, 12.4, 0.75, 11.4, 0xd6cfc2); // UNESCO Icherisheher plaza
      const lime = 0xe8c78b;
      // Unique 29.5 m ribbed cylindrical 12th-century Maiden Tower + curved comma buttress!
      for (let i = 0; i < 6; i++) {
        b.box(-1.0, 0.75 + i * 1.4, 0, 4.8 - i * 0.12, 1.35, 4.8 - i * 0.12, i % 2 === 0 ? lime : 0xd4a96a);
      }
      b.box(2.4, 0.75, 0.4, 3.0, 7.6, 1.8, 0xd4a96a); // unmistakable curved buttress wing!
      return true;
    }

    case 'yanardag': {
      b.box(0, 0, 0, 12.8, 0.85, 11.6, 0x57534e); // Absheron dark dusk rock
      b.box(0, 0.85, -2.4, 12.2, 5.6, 4.8, 0x78716c); // porous gas sandstone hill!
      // Roaring 10 m curtain of eternal orange-crimson-gold natural flames!
      for (let i = 0; i < 6; i++) {
        const h = 2.6 + (i % 3) * 1.1;
        b.box(-4.2 + i * 1.7, 0.85, 0.4, 1.4, h, 0.85, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.2 });
        b.box(-4.2 + i * 1.7, 0.85 + h, 0.4, 0.85, 1.1, 0.6, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 1.2 });
      }
      return true;
    }

    case 'khinalug': {
      b.box(0, 0, 0, 12.8, 1.0, 11.6, 0x15803d); // High alpine Caucasus cone
      // Snow-dusted 4,000 m Greater Caucasus backdrop
      b.box(0, 1.0, -4.0, 12.2, 5.4, 3.0, 0x64748b);
      b.box(0, 6.4, -4.0, 8.6, 2.4, 2.4, 0xf8fafc);
      // Stacked 2,350 m river-stone Khinalug homes where roofs form terraces above!
      for (let tier = 0; tier < 3; tier++) {
        for (let cx = -3.4; cx <= 3.4; cx += 3.4) {
          b.box(cx, 1.0 + tier * 1.7, 2.4 - tier * 1.8, 3.0, 1.65, 2.2, tier % 2 === 0 ? 0xa8a29e : 0x78716c);
          b.box(cx, 1.6 + tier * 1.7, 3.55 - tier * 1.8, 1.0, 0.7, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
        }
      }
      return true;
    }

    // ARMENIA
    case 'tatevwings': {
      b.box(0, 0, 0, 12.8, 0.75, 11.6, 0x15803d); // Misty Vorotan Gorge floor
      // Sheer basalt precipice on left crowned by 9th-century Tatev Monastery!
      b.box(-2.8, 0.75, -1.2, 6.6, 5.4, 6.4, 0x57534e);
      b.box(-2.8, 6.15, -1.2, 5.2, 2.6, 4.6, 0xd6cfc2);
      b.box(-2.8, 8.75, -1.2, 2.0, 2.2, 2.0, 0xb8ad9e); // conical Armenian dome!
      // Guinness-record 5.75 km Wings of Tatev aerial tramway soaring across gorge!
      b.box(2.0, 8.6, 2.0, 9.6, 0.16, 0.16, 0x1e293b);
      b.box(2.6, 6.8, 2.0, 2.2, 1.6, 1.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 });
      return true;
    }

    case 'khorvirap': {
      b.box(0, 0, 0, 12.8, 0.85, 11.8, 0x65a30d); // Ararat Plain vineyards
      // Colossal twin glacier-crowned Mount Ararat (5,137 m) towering behind!
      b.box(-1.6, 0.85, -3.2, 8.8, 4.4, 4.4, 0x64748b);
      b.box(-1.6, 5.25, -3.4, 5.2, 4.0, 3.2, 0xf8fafc); // Greater Ararat glacier!
      b.box(4.0, 0.85, -3.2, 4.6, 4.8, 3.6, 0x78716c); // Lesser Ararat cone!
      // Rose-ochre hilltop Khor Virap Monastery in front!
      b.box(0.8, 0.85, 2.4, 5.6, 2.2, 3.6, 0xd99b66);
      b.box(0.8, 3.05, 2.4, 1.8, 2.4, 1.8, 0xc2855a); // conical stone cupola!
      return true;
    }

    case 'garnitemple': {
      b.box(0, 0, 0, 12.8, 0.8, 11.6, 0x57534e); // Azat Canyon cliff & basalt organ!
      // Dramatic hanging hexagonal "Symphony of Stones" basalt columns along cliff right!
      for (let i = 0; i < 4; i++) {
        b.box(3.4 + i * 0.7, 0.8, 2.8, 0.6, 4.2 + (i % 2) * 1.4, 2.6, 0x44403c);
      }
      // 77 CE Greco-Roman grey-basalt Temple of Garni (24 Ionic columns)!
      const basalt = 0x94a3b8;
      b.box(-1.2, 0.8, -1.0, 6.8, 1.6, 7.6, 0x64748b); // podium & stairs
      for (const cx of [-3.6, -2.0, -0.4, 1.2]) {
        b.box(cx, 2.4, 2.2, 0.55, 4.2, 0.55, basalt);
        b.box(cx, 2.4, -4.2, 0.55, 4.2, 0.55, basalt);
      }
      b.box(-1.2, 2.4, -1.0, 4.4, 4.2, 5.2, 0x78716c); // inner cella
      b.box(-1.2, 6.6, -1.0, 7.2, 1.6, 8.0, 0xcbd5e1); // classical pediment roof!
      return true;
    }

    case 'geghard': {
      b.box(0, 0, 0, 12.6, 0.85, 11.6, 0x15803d); // Upper Azat Gorge
      // Towering dead-end canyon cliff walls embracing the rock-hewn monastery!
      b.box(0, 0.85, -3.2, 12.2, 9.2, 4.4, 0x78716c);
      b.box(-3.8, 0.85, -0.4, 3.2, 7.6, 3.4, 0x57534e);
      // 1215 Katoghike church & conical dome fused directly into the cliff caves!
      b.box(0.4, 0.85, 0.8, 5.6, 4.4, 4.4, 0xd4a96a);
      b.box(0.4, 5.25, 0.8, 2.4, 3.2, 2.4, 0xc2935b); // conical Armenian spire
      b.box(-2.8, 1.4, 1.35, 1.6, 2.2, 0.25, 0x1c1917); // dark carved cave chapel entry!
      return true;
    }

    case 'lakesevan': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x0284c7); // High-altitude turquoise Lake Sevan!
      // Rocky Sevanavank peninsula jutting into sapphire water
      b.box(0, 0.55, -0.8, 8.6, 2.4, 6.8, 0x65a30d);
      // Iconic 874 CE twin black-tuff stone chapels of Sevanavank!
      for (const [cx, cz, s] of [[-2.0, -1.2, 1.05], [2.2, -0.4, 0.88]]) {
        b.box(cx, 2.95, cz, 3.0 * s, 2.6 * s, 3.0 * s, 0x44403c);
        b.box(cx, 2.95 + 2.6 * s, cz, 1.6 * s, 2.2 * s, 1.6 * s, 0x292524); // dark conical tuff dome!
      }
      return true;
    }

    case 'yerevancascade': {
      b.box(0, 0, 0, 12.8, 0.7, 11.8, 0x94a3b8); // Sculpture garden plaza
      // Monumental 572-step cream & pink-tuff Yerevan Cascade rising in 5 bold tiers!
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.7 + i * 1.4, 2.2 - i * 1.6, 9.8, 1.4, 2.2, i % 2 === 0 ? 0xf5f0e4 : 0xfda4af);
        b.box(0, 2.1 + i * 1.4, 2.2 - i * 1.6, 3.4, 0.2, 1.4, 0x38bdf8); // terrace fountains!
      }
      b.box(0, 0.7, 4.4, 2.0, 1.8, 1.6, 0x1e293b); // playful black Botero cat sculpture!
      return true;
    }

    case 'noravank': {
      b.box(0, 0, 0, 12.6, 0.85, 11.6, 0x9a3412); // Amaghu Gorge floor
      // Towering glowing brick-red vertical canyon cliffs behind!
      b.box(0, 0.85, -3.4, 12.2, 9.2, 3.8, 0xb91c1c);
      // 1339 Surb Astvatsatsin two-story sandstone masterpiece & narrow cantilever stairs!
      b.box(0, 0.85, 1.0, 4.8, 5.4, 4.4, 0xe8c78b);
      b.box(0, 6.25, 1.0, 2.2, 2.8, 2.2, 0xd4a96a); // rotunda lantern spire!
      // Signature twin narrow cantilevered stone staircases on front facade!
      b.box(-1.6, 2.8, 3.3, 1.6, 0.4, 0.55, 0xf3ddb0);
      b.box(1.6, 2.8, 3.3, 1.6, 0.4, 0.55, 0xf3ddb0);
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
