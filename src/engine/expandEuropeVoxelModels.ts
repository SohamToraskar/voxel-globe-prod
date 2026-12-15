import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for the 51 real-world European + Russian hotspots!
export function buildExpandEuropeVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // SWITZERLAND
    case 'jungfraujoch': {
      b.box(0, 0, 0, 12.8, 1.2, 11.8, 0xe2e8f0); // Aletsch Glacier icefield
      b.box(0, 1.2, -1.6, 8.6, 5.4, 5.8, 0x64748b); // steep alpine rock spire
      b.box(0, 6.6, -1.6, 7.6, 1.4, 5.0, 0xf8fafc); // snowy summit ridge
      // Iconic Sphinx Observatory perched at 3,571 m!
      b.box(0, 8.0, -1.6, 4.4, 2.0, 3.0, 0xf1f5f9);
      b.box(0, 10.0, -1.6, 1.8, 1.6, 1.8, 0xcbd5e1); // observatory dome
      // Red Swiss cogwheel train emerging on lower snow terrace!
      b.box(0, 1.2, 3.6, 8.2, 0.35, 1.2, 0x334155);
      b.box(0.8, 1.55, 3.6, 5.0, 1.35, 1.1, 0xdc2626);
      b.box(0.8, 2.3, 4.18, 4.0, 0.45, 0.1, 0xbae6fd);
      return true;
    }

    case 'grindelwald': {
      b.box(0, 0, 0, 12.8, 0.9, 11.8, 0x15803d); // Emerald Grindelwald valley
      // Sheer snowy Eiger massif on back-left
      b.box(-2.4, 0.9, -2.4, 7.8, 7.6, 5.4, 0x475569);
      b.box(-2.4, 8.5, -2.4, 5.2, 2.2, 3.6, 0xf8fafc);
      // Thrilling cantilevered steel First Cliff Walk jutting straight over the valley!
      b.box(1.8, 5.8, 0.4, 6.6, 0.38, 1.4, 0x94a3b8);
      b.box(4.4, 5.8, 0.4, 1.8, 0.45, 2.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 }); // glass viewing deck!
      // Swinging alpine gondola cabin
      b.box(2.2, 8.6, 2.8, 8.8, 0.12, 0.12, 0x1e293b);
      b.box(2.6, 7.2, 2.8, 1.4, 1.3, 1.1, 0xdc2626);
      return true;
    }

    case 'stmoritz': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x38bdf8); // Shimmering Lake St. Moritz
      b.box(0, 0, -2.4, 12.8, 1.4, 5.4, 0xf8fafc); // snowy Engadin slope
      // Castle-like Badrutt's Palace grand hotel & iconic emerald tower!
      b.box(-1.6, 1.4, -2.2, 6.4, 4.0, 3.6, 0xfef3c7);
      b.box(-1.6, 5.4, -2.2, 6.8, 1.2, 4.0, 0x10b981);
      b.box(-4.2, 1.4, -2.0, 2.0, 7.2, 2.0, 0xf5f0e4); // landmark corner spire
      b.box(-4.2, 8.6, -2.0, 1.8, 2.0, 1.8, 0x059669);
      // Red Bernina Express alpine train curving along the lakeside!
      b.box(2.2, 1.4, 0.4, 5.4, 1.25, 1.1, 0xdc2626);
      return true;
    }

    // NORWAY
    case 'bergenbryggen': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.6, 0x0369a1); // Vågen harbor
      b.box(0, 0, -2.2, 12.8, 0.9, 5.4, 0x78350f); // historic wooden wharf pier
      // Colorful leaning Hanseatic timber merchant gables!
      const houses = [
        { x: -4.2, col: 0xb91c1c, h: 4.6 },
        { x: -2.0, col: 0xf59e0b, h: 5.0 },
        { x: 0.2, col: 0xfef3c7, h: 4.5 },
        { x: 2.4, col: 0xd97706, h: 5.1 },
        { x: 4.5, col: 0x991b1b, h: 4.4 },
      ];
      for (const h of houses) {
        b.box(h.x, 0.9, -2.2, 1.95, h.h, 3.4, h.col);
        b.box(h.x, 0.9 + h.h, -2.2, 1.8, 1.4, 3.4, 0x334155); // steep Nordic gable
      }
      b.box(1.4, 0.55, 3.0, 3.4, 0.75, 1.2, 0xf8fafc); // Nordic sailing boat
      return true;
    }

    case 'atlanticroad': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1); // Churning North Atlantic!
      b.box(0, 0.55, 0, 11.4, 0.18, 2.8, 0xe0f2fe, { opacity: 0.55 }); // foaming spray
      // Tiny granite sea islets connected by the sweeping roller-coaster bridge!
      b.box(-4.8, 0.55, 1.6, 3.2, 1.2, 3.4, 0x57534e);
      b.box(4.8, 0.55, -1.6, 3.2, 1.2, 3.4, 0x57534e);
      // Iconic sweeping upward curved Storseisundet Bridge arch!
      const segs = [
        [-4.2, 1.8, 1.4], [-2.2, 3.4, 0.8], [0.0, 5.2, 0.0], [2.2, 3.4, -0.8], [4.2, 1.8, -1.4],
      ];
      for (const [sx, sy, sz] of segs) {
        b.box(sx, sy, sz, 2.4, 0.55, 1.8, 0xcbd5e1);
        b.box(sx, 0.55, sz, 0.65, sy - 0.55, 0.9, 0x94a3b8); // piers
      }
      b.box(0, 5.75, 0, 1.4, 0.7, 0.85, 0xef4444); // tiny touring car cresting the arch!
      return true;
    }

    case 'osloopera': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7); // Oslofjord water
      const marble = 0xf8fafc;
      // Stepped sloping Carrara-marble walkable glacier roof rising out of the fjord!
      b.box(0, 0.55, 2.6, 10.6, 0.7, 3.8, marble);
      b.box(0, 1.25, 0.2, 10.0, 1.2, 3.4, 0xf1f5f9);
      b.box(0, 2.45, -2.0, 9.2, 1.8, 3.2, marble);
      b.box(-1.0, 4.25, -3.2, 5.4, 2.4, 2.6, 0xe2e8f0); // flytower glacier peak
      // Glowing warm Baltic oak auditorium interior visible through glass lobby!
      b.box(1.8, 1.25, 1.2, 4.2, 2.2, 1.8, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      return true;
    }

    // PORTUGAL
    case 'lisbonalfama': {
      b.box(0, 0, 3.6, 12.6, 0.55, 3.8, 0x0284c7); // Tagus River
      // Steep terracotta Alfama hillside climbing to São Jorge Castle!
      b.box(0, 0.55, -2.0, 11.8, 3.6, 5.8, 0xe7dfd1);
      b.box(-1.6, 4.15, -2.8, 6.2, 3.4, 3.6, 0xd6c3a1); // São Jorge Castle ramparts
      b.box(-3.8, 7.55, -2.8, 1.6, 2.0, 1.6, 0xc2935b);
      b.box(0.8, 7.55, -2.8, 1.6, 2.0, 1.6, 0xc2935b);
      // Azulejo-tiled pastel Alfama houses
      for (const [hx, col] of [[-4.0, 0xfb7185], [3.6, 0x7dd3fc]]) {
        b.box(hx, 0.55, 0.6, 2.6, 3.2, 2.6, col);
        b.box(hx, 3.75, 0.6, 2.8, 0.9, 2.8, 0xc2410c);
      }
      // Iconic canary-yellow Lisbon Tram 28 climbing the street!
      b.box(0.4, 0.8, 1.8, 3.8, 1.8, 1.5, 0xfacc15);
      b.box(0.4, 1.7, 2.58, 3.0, 0.65, 0.12, 0xf8fafc);
      return true;
    }

    case 'dourovalley': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.8, 0x0369a1); // Winding Douro River
      // Stepped schist hillside wine terraces climbing upward!
      for (let i = 0; i < 4; i++) {
        b.box(0, 0.55 + i * 1.15, -1.2 - i * 1.15, 12.2, 1.15, 2.2, i % 2 === 0 ? 0x65a30d : 0x15803d);
      }
      // Whitewashed Portuguese Quinta wine estate crowning the hilltop!
      b.box(-1.6, 5.15, -4.2, 4.6, 2.2, 2.8, 0xf8fafc);
      b.box(-1.6, 7.35, -4.2, 4.8, 0.9, 3.0, 0xc2410c);
      // Traditional wooden Rabelo Port-wine boat with barrels!
      b.box(1.8, 0.55, 2.8, 4.6, 0.75, 1.5, 0x78350f);
      b.box(1.8, 1.3, 2.8, 0.22, 3.4, 0.22, 0x92400e);
      b.box(2.2, 2.4, 2.8, 2.4, 2.0, 0.18, 0xfef3c7);
      return true;
    }

    case 'madeiraisland': {
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0x15803d);
      // Dramatic cloud-piercing Pico do Arieiro volcanic ridge!
      b.box(-2.0, 0.75, -2.4, 8.6, 6.4, 4.6, 0x475569);
      b.box(-2.0, 7.15, -2.4, 4.2, 2.4, 2.6, 0x16a34a);
      b.box(-2.0, 3.8, 0.2, 9.2, 0.75, 2.2, 0xf8fafc, { opacity: 0.78 }); // Atlantic sea of clouds!
      // Iconic white, red & blue triangular thatched Santana A-frame cottage!
      b.box(2.6, 0.75, 2.6, 3.6, 1.4, 3.4, 0xf8fafc);
      b.box(2.6, 1.2, 4.35, 1.2, 1.4, 0.14, 0xdc2626); // bright red door
      b.box(2.6, 2.15, 2.6, 3.8, 1.6, 3.6, 0xa16207); // steep triangular thatch!
      b.box(2.6, 3.75, 2.6, 2.0, 1.4, 3.4, 0x854d0e);
      return true;
    }

    // NETHERLANDS
    case 'zaanseschans': {
      b.box(0, 0, 2.8, 12.6, 0.55, 5.2, 0x0284c7); // Zaan River
      b.box(0, 0, -2.0, 12.6, 0.85, 5.8, 0x22c55e);
      // Iconic emerald-green Zaan octagonal spice windmill!
      b.box(-2.6, 0.85, -1.8, 3.2, 2.8, 3.2, 0x15803d);
      b.box(-2.6, 3.65, -1.8, 2.4, 3.2, 2.4, 0x166534);
      b.box(-2.6, 6.85, -1.8, 2.2, 1.2, 2.2, 0x1e293b);
      b.box(-2.6, 6.2, -0.35, 5.6, 0.55, 0.2, 0xf8fafc);
      b.box(-2.6, 6.2, -0.35, 0.55, 5.6, 0.2, 0xf8fafc);
      // Crisp emerald-green wooden Zaan cottages with bright white gable trim!
      for (const hx of [1.8, 4.4]) {
        b.box(hx, 0.85, -1.6, 2.3, 2.8, 3.2, 0x15803d);
        b.box(hx, 3.65, -1.6, 2.5, 1.2, 3.4, 0xc2410c);
        b.box(hx, 3.5, 0.05, 2.4, 0.3, 0.14, 0xf8fafc); // crisp white trim
      }
      return true;
    }

    case 'rijksmuseum': {
      b.box(0, 0, 0, 12.8, 0.7, 11.6, 0x22c55e); // Museumplein lawn
      b.box(0, 0.7, 3.6, 6.8, 0.22, 2.6, 0x38bdf8); // reflecting pool
      const brick = 0x991b1b;
      const slate = 0x1e293b;
      // Monumental 1885 Dutch Neo-Gothic Rijksmuseum with central bicycle archway!
      b.box(-3.6, 0.7, -1.8, 4.4, 4.2, 3.6, brick);
      b.box(3.6, 0.7, -1.8, 4.4, 4.2, 3.6, brick);
      b.box(0, 2.6, -1.8, 3.2, 2.6, 3.4, 0xb91c1c); // open central bike tunnel underneath!
      b.box(0, 5.2, -1.8, 11.6, 1.1, 3.8, slate);
      // Twin Neo-Gothic spires flanking the central entrance!
      for (const sx of [-2.0, 2.0]) {
        b.box(sx, 5.2, -1.2, 1.5, 3.6, 1.5, brick);
        b.box(sx, 8.8, -1.2, 1.2, 2.4, 1.2, slate);
      }
      return true;
    }

    // POLAND
    case 'wieliczka': {
      // Subterranean carved rock-salt Cathedral of St. Kinga!
      b.box(0, 0, 0, 12.6, 0.8, 11.6, 0x64748b); // polished salt-tile floor
      b.box(0, 0.8, -4.4, 12.0, 7.6, 2.4, 0x475569); // carved rock-salt back wall
      b.box(-5.2, 0.8, 0, 2.0, 7.6, 10.6, 0x334155);
      b.box(5.2, 0.8, 0, 2.0, 7.6, 10.6, 0x334155);
      // Sculpted rock-salt central altar & glowing salt-crystal chandeliers!
      b.box(0, 0.8, -2.4, 4.2, 2.6, 2.0, 0xcbd5e1);
      b.box(0, 3.4, -2.4, 2.4, 2.4, 1.2, 0xe2e8f0);
      for (const cx of [-2.4, 0, 2.4]) {
        b.box(cx, 6.2, 0.8, 1.4, 1.4, 1.4, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 }); // crystal salt chandelier!
      }
      return true;
    }

    case 'zakopane': {
      b.box(0, 0, 0, 12.8, 0.85, 11.6, 0xf8fafc); // Snowy Polish winter capital
      // Jagged snow-dusted Mount Giewont Tatra ridge behind
      b.box(0, 0.85, -3.6, 11.8, 5.4, 3.6, 0x475569);
      b.box(-1.2, 6.25, -3.8, 6.4, 2.6, 2.4, 0xf8fafc);
      // Ornate steep-roofed Zakopane-style carved timber Highlander chalet!
      b.box(0, 0.85, 1.6, 6.4, 2.6, 4.2, 0x92400e);
      b.box(0, 3.45, 1.6, 7.4, 2.0, 4.8, 0x451a03); // steep wooden shingle eaves
      b.box(0, 5.45, 1.6, 4.2, 1.8, 4.4, 0xf8fafc); // snow-capped ridge
      b.box(0, 1.8, 3.75, 3.2, 1.1, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      return true;
    }

    // ICELAND
    case 'gullfossgeysir': {
      b.box(0, 0, 0, 12.8, 0.75, 11.6, 0x475569); // Volcanic basalt canyon
      // Left: Roaring two-tiered Gullfoss glacial waterfall!
      b.box(-3.2, 0.75, -1.8, 5.6, 4.4, 5.6, 0x334155);
      b.box(-3.2, 5.15, -1.8, 5.2, 0.45, 4.8, 0x38bdf8);
      b.box(-3.2, 0.75, 1.1, 4.4, 4.4, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.75 });
      b.box(-3.2, 0.75, 3.2, 5.6, 0.4, 3.4, 0x0284c7);
      // Right: Boiling Strokkur Geyser blasting 30 m skyward!
      b.box(3.4, 0.75, 1.4, 4.2, 0.45, 4.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.7 });
      b.box(3.4, 1.2, 1.4, 1.4, 8.6, 1.4, 0xf0f9ff, { emissive: 0x7dd3fc, emissiveIntensity: 0.85 });
      b.box(3.4, 9.8, 1.4, 2.8, 1.4, 2.6, 0xf8fafc, { opacity: 0.82 });
      return true;
    }

    case 'reynisfjara': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x0369a1); // North Atlantic surf
      b.box(0, 0.55, 0.0, 12.6, 0.22, 1.4, 0xf0f9ff); // white foam contrast!
      b.box(0, 0, -2.6, 12.8, 0.85, 5.6, 0x1e293b); // Jet-black volcanic sand!
      // Geometric stepped hexagonal basalt organ-pipe cliffs on left!
      for (let i = 0; i < 5; i++) {
        b.box(-4.6 + i * 1.1, 0.85, -3.2, 1.0, 3.6 + (i % 3) * 1.8, 2.4, 0x334155);
      }
      // Jagged 66 m Reynisdrangar volcanic sea stacks rising from surf on right!
      b.box(3.4, 0.55, 2.4, 2.0, 6.2, 2.0, 0x1e293b);
      b.box(4.8, 0.55, 3.4, 1.4, 4.4, 1.4, 0x334155);
      return true;
    }

    case 'seljalandsfoss': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.2, 0x06b6d4); // Misty plunge lagoon
      // Overhanging mossy emerald ancient sea cliff with hollow walk-behind cave!
      b.box(0, 0.55, -3.8, 11.8, 7.6, 2.4, 0x334155);
      b.box(0, 6.6, -1.8, 11.8, 1.8, 4.4, 0x475569); // overhanging ledge
      b.box(0, 8.4, -2.4, 11.8, 0.9, 5.6, 0x16a34a); // lush green turf crown
      // Graceful 60 m transparent falling waterfall curtain clearly in front of the walk-behind path!
      b.box(0, 0.55, 0.5, 2.8, 7.8, 0.45, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.75, opacity: 0.88 });
      // Misty footpath looping cleanly behind the falling water!
      b.box(0, 0.85, -1.8, 9.6, 0.35, 1.4, 0x94a3b8);
      return true;
    }

    // SWEDEN
    case 'vasamuseum': {
      b.box(0, 0, 0, 12.6, 0.65, 11.4, 0x0369a1); // Stockholm Djurgården water
      b.box(0, 0.65, 0, 10.6, 0.9, 8.4, 0x475569); // museum stone deck
      // 1628 preserved carved oak Royal Warship Vasa with golden trim & triple masts!
      b.box(0, 1.55, 0, 8.8, 2.8, 3.0, 0x78350f);
      b.box(-3.6, 4.35, 0, 2.0, 1.8, 2.8, 0x92400e); // towering gilded stern castle!
      b.box(-4.65, 3.2, 0, 0.16, 2.4, 2.2, 0xfacc15); // golden sculptures
      for (const mx of [-2.2, 0.4, 2.8]) {
        b.box(mx, 4.35, 0, 0.35, 6.8, 0.35, 0xb45309); // three towering copper masts!
        b.box(mx, 8.2, 0, 0.25, 0.25, 3.2, 0x10b981); // yardarms
      }
      return true;
    }

    case 'gothenburg': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.6, 0x0284c7); // West Coast archipelago bay
      b.box(0, 0, -2.0, 12.8, 1.1, 5.8, 0xd6c7c2); // smooth rose-granite island shore!
      // Falu-red wooden Swedish fishing boathouses with crisp white trim!
      for (const hx of [-3.6, -0.8]) {
        b.box(hx, 1.1, -2.2, 2.5, 2.8, 3.0, 0x991b1b);
        b.box(hx, 3.9, -2.2, 2.7, 1.2, 3.2, 0x1e293b);
        b.box(hx, 2.4, -0.65, 1.1, 1.1, 0.14, 0xf8fafc);
      }
      // Classic sky-blue Gothenburg streetcar tram along the quay!
      b.box(3.4, 1.1, -0.4, 4.2, 1.8, 1.6, 0x38bdf8);
      b.box(3.4, 2.2, 0.42, 3.6, 0.65, 0.12, 0xf8fafc);
      return true;
    }

    // AUSTRIA
    case 'stephansdom': {
      b.box(0, 0, 0, 12.4, 0.7, 11.4, 0x64748b); // Vienna Stephansplatz
      const lime = 0xe7dfd1;
      // Gothic nave with shimmering 230,000-tile emerald & gold zigzag mosaic roof!
      b.box(-1.0, 0.7, 0, 8.2, 4.2, 4.6, lime);
      b.box(-1.0, 4.9, 0, 8.4, 1.4, 4.8, 0x10b981); // emerald ceramic mosaic roof
      b.box(-1.0, 6.3, 0, 6.4, 1.2, 3.2, 0xfacc15); // golden zigzag diamond crest!
      // Soaring 136 m "Steffl" Gothic South Spire!
      b.box(3.4, 0.7, 1.4, 2.4, 6.2, 2.4, 0xd6cfc2);
      b.box(3.4, 6.9, 1.4, 1.6, 3.2, 1.6, lime);
      b.box(3.4, 10.1, 1.4, 0.85, 2.6, 0.85, 0xcbd5e1);
      return true;
    }

    case 'mirabell': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x15803d); // Mirabell Baroque Gardens
      // Symmetrical colorful floral parterres & central Pegasus Fountain!
      b.box(-3.2, 0.7, 2.6, 3.4, 0.35, 4.4, 0xec4899);
      b.box(3.2, 0.7, 2.6, 3.4, 0.35, 4.4, 0xfacc15);
      b.box(0, 0.7, 2.4, 2.6, 0.55, 2.6, 0x38bdf8); // Pegasus fountain basin
      b.box(0, 1.25, 2.4, 0.85, 1.8, 0.85, 0x94a3b8); // winged Pegasus statue
      // Cream-and-ochre Baroque Mirabell Palace behind!
      b.box(0, 0.7, -2.8, 10.6, 4.0, 3.6, 0xfef3c7);
      b.box(0, 4.7, -2.8, 11.0, 1.2, 4.0, 0xb45309);
      return true;
    }

    // CROATIA
    case 'hvarisland': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.8, 0x06b6d4); // Sparkling Hvar yacht harbor
      b.box(0, 0, -2.2, 12.8, 2.6, 5.4, 0x15803d); // Dalmatian hillside
      // Purple Hvar lavender slopes
      for (const lx of [-4.2, 4.2]) {
        b.box(lx, 2.6, -1.2, 2.4, 0.55, 3.0, 0x9333ea);
      }
      // Hilltop Španjola Fortress & Venetian waterfront villas!
      b.box(-1.2, 2.6, -2.8, 5.4, 3.2, 3.2, 0xe7d8bd);
      b.box(1.4, 0.55, 0.6, 4.6, 2.0, 2.2, 0xf5f0e4);
      b.box(1.4, 2.55, 0.6, 4.8, 0.75, 2.4, 0xc2410c);
      // Gleaming white luxury superyacht moored in Hvar Bay!
      b.box(2.0, 0.55, 3.4, 4.8, 0.9, 1.6, 0xf8fafc);
      b.box(2.0, 1.45, 3.4, 2.6, 0.7, 1.2, 0xbae6fd);
      return true;
    }

    case 'zadarseaorgan': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.8, 0x0284c7); // Adriatic sunset surf
      // Iconic white marble stepped Sea Organ descending into waves!
      for (let i = 0; i < 4; i++) {
        b.box(-2.4, 0.55 + i * 0.45, 0.8 - i * 0.85, 6.8, 0.45, 1.2, 0xf8fafc);
      }
      b.box(0, 0.55, -2.8, 12.6, 1.8, 4.8, 0xe2e8f0); // waterfront marble promenade
      // Luminous 22 m solar-powered rainbow "Greeting to the Sun" disc!
      b.box(3.0, 2.35, -1.8, 4.4, 0.25, 4.4, 0x3b82f6, { emissive: 0x2563eb, emissiveIntensity: 0.95 });
      b.box(3.0, 2.48, -1.8, 3.0, 0.2, 3.0, 0xec4899, { emissive: 0xdb2777, emissiveIntensity: 0.95 });
      b.box(3.0, 2.58, -1.8, 1.6, 0.16, 1.6, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 1.0 });
      return true;
    }

    case 'korcula': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7); // Pelješac Channel Adriatic
      // Compact fortified oval peninsula ("Little Dubrovnik")!
      b.box(0, 0.55, 0, 8.6, 2.0, 7.2, 0xd6c3a1);
      // Circular Venetian defense towers & terracotta roofs
      for (const [tx, tz] of [[-4.0, 0], [4.0, 0], [0, 3.4]]) {
        b.box(tx, 0.55, tz, 2.0, 3.6, 2.0, 0xe7d8bd);
      }
      for (const [hx, hz] of [[-1.8, -1.2], [1.8, -1.2], [-1.6, 1.4], [1.6, 1.4]]) {
        b.box(hx, 2.55, hz, 2.2, 1.6, 2.0, 0xf5f0e4);
        b.box(hx, 4.15, hz, 2.4, 0.75, 2.2, 0xc2410c);
      }
      // St. Mark's slender limestone cathedral bell tower crowning the center!
      b.box(0, 2.55, -0.4, 1.5, 5.4, 1.5, 0xf5f0e4);
      b.box(0, 7.95, -0.4, 1.1, 1.4, 1.1, 0xc2410c);
      return true;
    }

    // CZECHIA
    case 'stvitusprague': {
      b.box(0, 0, 0, 12.6, 0.75, 11.4, 0x64748b); // Prague Castle courtyard
      const stone = 0xd6cfc2;
      const slate = 0x1e293b;
      // Soaring Gothic Cathedral nave & twin lacy spires!
      b.box(0, 0.75, -0.4, 6.8, 5.4, 7.6, stone);
      b.box(0, 6.15, -0.4, 5.8, 1.6, 7.2, slate);
      for (const sx of [-2.2, 2.2]) {
        b.box(sx, 6.15, 2.6, 1.6, 3.6, 1.6, stone);
        b.box(sx, 9.75, 2.6, 1.0, 2.4, 1.0, slate);
      }
      // Great South Tower topped with oxidized copper Baroque onion cupola!
      b.box(3.8, 0.75, -1.8, 2.2, 7.8, 2.2, 0xc9bfa8);
      b.box(3.8, 8.55, -1.8, 1.8, 2.2, 1.8, 0x10b981);
      return true;
    }

    case 'kutnahora': {
      b.box(0, 0, 0, 12.6, 0.75, 11.4, 0x16a34a); // Vrchlice hillside
      const sand = 0xe7dfd1;
      const slate = 0x1e293b;
      // Late Bohemian Gothic nave & flying buttresses
      b.box(0, 0.75, 0, 8.8, 4.6, 5.2, sand);
      // Iconic trio of sweeping concave tent-shaped slate Gothic spires!
      for (const tx of [-2.8, 0, 2.8]) {
        b.box(tx, 5.35, 0, 2.6, 2.2, 4.6, slate);
        b.box(tx, 7.55, 0, 1.4, 2.2, 2.4, 0x334155);
        b.box(tx, 9.75, 0, 0.45, 1.4, 0.45, 0xfacc15);
      }
      return true;
    }

    // HUNGARY
    case 'chainbridge': {
      b.box(0, 0, 0, 13.0, 0.55, 10.6, 0x0369a1); // Danube River
      b.box(0, 2.2, 0, 12.6, 0.65, 2.4, 0x475569); // bridge roadway
      // Twin Neoclassical sandstone triumphal arches!
      for (const px of [-3.4, 3.4]) {
        b.box(px, 0.55, -1.1, 1.6, 6.8, 0.9, 0xe7dfd1);
        b.box(px, 0.55, 1.1, 1.6, 6.8, 0.9, 0xe7dfd1);
        b.box(px, 6.4, 0, 1.8, 1.2, 3.2, 0xd6cfc2);
      }
      // Glowing golden catenary suspension chains sweeping across the Danube!
      b.box(0, 4.4, 1.15, 6.8, 0.35, 0.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      b.box(0, 4.4, -1.15, 6.8, 0.35, 0.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Reclining stone bridge lions guarding both approaches
      b.box(-5.6, 2.85, 1.1, 1.2, 0.9, 0.65, 0xd6cfc2);
      b.box(5.6, 2.85, 1.1, 1.2, 0.9, 0.65, 0xd6cfc2);
      return true;
    }

    case 'heroessquare': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x94a3b8); // Heroes' Square marble plaza
      // Semicircular curved Millennium Colonnade wings!
      b.box(-3.6, 0.7, -2.2, 4.2, 3.2, 1.8, 0xf5f0e4);
      b.box(3.6, 0.7, -2.2, 4.2, 3.2, 1.8, 0xf5f0e4);
      // Soaring 36 m Corinthian Column topped with golden Archangel Gabriel!
      b.box(0, 0.7, 0.6, 3.2, 1.4, 3.2, 0xd6cfc2);
      b.box(0, 2.1, 0.6, 1.2, 7.6, 1.2, 0xf8fafc);
      b.box(0, 9.7, 0.6, 1.1, 1.4, 1.1, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.75 });
      return true;
    }

    // BELGIUM
    case 'antwerpstation': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x475569);
      const stone = 0xe7dfd1;
      // Opulent 1905 Belle Époque "Railway Cathedral" dome front + arched glass train vault behind!
      b.box(0, 0.7, 1.8, 9.4, 4.4, 3.6, stone);
      b.box(0, 5.1, 1.8, 4.2, 2.4, 3.4, 0xd6c3a1);
      b.box(0, 7.5, 1.8, 3.2, 2.4, 3.2, 0x334155); // towering 75 m dome!
      b.box(0, 9.9, 1.8, 0.85, 1.4, 0.85, 0xfacc15);
      // Vast arched iron-and-glass concourse vault behind
      b.box(0, 0.7, -2.4, 8.6, 5.2, 5.2, 0xbae6fd, { opacity: 0.65 });
      return true;
    }

    case 'galeriesroyales': {
      b.box(0, 0, 0, 12.6, 0.7, 11.4, 0x94a3b8); // Marble arcade floor
      // Flanking 1847 Neo-Renaissance Belgian chocolatier storefronts!
      b.box(-4.0, 0.7, 0, 3.4, 4.8, 9.6, 0xfef3c7);
      b.box(4.0, 0.7, 0, 3.4, 4.8, 9.6, 0xfef3c7);
      // Warm glowing boutique shopfronts
      b.box(-2.25, 1.2, 0, 0.16, 2.2, 7.6, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(2.25, 1.2, 0, 0.16, 2.2, 7.6, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Sunlit arched glass-and-iron vaulted arcade roof!
      b.box(0, 5.5, 0, 6.2, 2.2, 9.8, 0xbae6fd, { opacity: 0.68 });
      return true;
    }

    // IRELAND
    case 'galwayquay': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.2, 0x0284c7); // Galway Bay
      b.box(0, 0, -2.0, 12.8, 0.9, 5.6, 0x64748b);
      // Historic 1584 dark-stone Spanish Arch on left
      b.box(-4.2, 0.9, -1.8, 3.2, 3.4, 3.2, 0x57534e);
      b.box(-4.2, 0.9, -0.15, 1.4, 2.0, 0.25, 0x1e293b);
      // Cheerful pastel Long Walk waterfront townhouses!
      const cols = [0xfb7185, 0xfacc15, 0x38bdf8, 0x4ade80];
      cols.forEach((col, i) => {
        b.box(-0.6 + i * 2.0, 0.9, -2.2, 1.9, 3.6, 3.0, col);
        b.box(-0.6 + i * 2.0, 4.5, -2.2, 2.0, 1.0, 3.2, 0x334155);
      });
      return true;
    }

    case 'rosscastle': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.2, 0x0369a1); // Glassy Lough Leane
      b.box(0, 0, -2.4, 12.8, 0.9, 5.4, 0x15803d); // Killarney National Park
      // 15th-century limestone O'Donoghue Ross Castle tower keep!
      b.box(-1.0, 0.9, -2.2, 4.8, 6.2, 4.0, 0xa8a29e);
      b.box(-1.0, 7.1, -2.2, 5.2, 0.85, 4.4, 0x78716c); // battlements
      b.box(-3.6, 0.9, -1.0, 1.8, 3.6, 1.8, 0x94a3b8); // circular flank bawn turret
      // Traditional Killarney wooden rowboat docked at pier
      b.box(2.8, 0.55, 2.4, 3.2, 0.5, 1.2, 0x92400e);
      return true;
    }

    // DENMARK
    case 'tivoligardens': {
      b.box(0, 0, 0, 12.8, 0.7, 11.6, 0x15803d); // Tivoli lush gardens
      b.box(-1.8, 0.7, 2.8, 6.4, 0.25, 3.6, 0x0ea5e9); // Tivoli Lake
      // Fairy-lit white Moorish-arched Nimb Palace!
      b.box(-2.2, 0.7, -2.0, 6.4, 3.8, 3.4, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.4 });
      b.box(-2.2, 4.5, -2.0, 2.6, 2.2, 2.6, 0xe2e8f0);
      // Classic Ferris wheel & 1914 coaster silhouette glowing right!
      b.box(3.6, 0.7, 0.6, 1.2, 7.2, 4.6, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(3.6, 3.8, 0.6, 1.4, 4.6, 4.6, 0xec4899, { emissive: 0xdb2777, emissiveIntensity: 0.65 });
      return true;
    }

    case 'billundbricks': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x64748b);
      // Giant real-life voxel architecture: 21 stacked white & rainbow interlocking bricks!
      b.box(0, 0.7, 0, 9.6, 2.2, 7.6, 0xf8fafc);
      b.box(-2.8, 2.9, 1.8, 3.8, 1.6, 3.2, 0xef4444); // red terrace
      b.box(2.8, 2.9, 1.8, 3.8, 1.6, 3.2, 0x3b82f6); // blue terrace
      b.box(-2.8, 2.9, -1.8, 3.8, 1.6, 3.2, 0x22c55e); // green terrace
      b.box(2.8, 2.9, -1.8, 3.8, 1.6, 3.2, 0xfacc15); // yellow terrace
      // Iconic white 2x4 Keystone brick crowning the top!
      b.box(0, 4.5, 0, 5.2, 2.2, 3.2, 0xf8fafc);
      for (const sx of [-1.6, 0, 1.6]) {
        b.box(sx, 6.7, -0.7, 0.9, 0.55, 0.9, 0xe2e8f0); // brick studs!
        b.box(sx, 6.7, 0.7, 0.9, 0.55, 0.9, 0xe2e8f0);
      }
      return true;
    }

    // FINLAND
    case 'uspenski': {
      b.box(0, 0, 3.2, 12.6, 0.55, 4.4, 0x0369a1); // Helsinki harbor
      b.box(0, 0, -1.8, 12.6, 1.6, 6.2, 0x64748b); // Katajanokka granite rock
      // 1868 Red-brick Uspenski Orthodox Cathedral with gleaming golden onion cupolas!
      b.box(-1.2, 1.6, -2.0, 6.4, 4.4, 4.8, 0x991b1b);
      for (const [dx, dz, h] of [[-1.2, -2.0, 3.4], [-3.2, -3.2, 2.2], [0.8, -3.2, 2.2], [-3.2, -0.8, 2.2], [0.8, -0.8, 2.2]]) {
        b.box(dx, 6.0, dz, 1.4, h, 1.4, 0x10b981);
        b.box(dx, 6.0 + h, dz, 1.2, 1.3, 1.2, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.7 }); // golden onion dome!
      }
      // Cheerful orange Market Square stalls below!
      for (const tx of [2.6, 4.4]) {
        b.box(tx, 1.6, 1.2, 1.5, 1.4, 1.5, 0xf97316);
      }
      return true;
    }

    case 'turkucastle': {
      b.box(0, 0, 3.2, 12.8, 0.55, 4.4, 0x0284c7); // Aura River mouth
      b.box(0, 0, -1.8, 12.8, 0.9, 6.0, 0x16a34a);
      // Sturdy 1280 granite-and-whitewashed medieval Turku Castle keep!
      b.box(0, 0.9, -2.0, 9.6, 4.6, 4.4, 0x94a3b8);
      b.box(-2.4, 5.5, -2.0, 4.8, 2.2, 4.6, 0xf8fafc); // whitewashed Renaissance attic
      b.box(-2.4, 7.7, -2.0, 5.0, 1.4, 4.8, 0x334155);
      b.box(3.4, 5.5, -2.0, 3.0, 2.8, 3.2, 0x78716c); // square keep bastion
      // Yellow Finnish Archipelago ferry gliding past
      b.box(1.8, 0.55, 3.2, 3.8, 0.75, 1.4, 0xfacc15);
      return true;
    }

    // SLOVENIA
    case 'postojnacave': {
      // Illuminated Stalactite Cathedral & bright yellow 1872 Electric Cave Train!
      b.box(0, 0, 0, 12.6, 0.8, 11.6, 0x44403c); // karst cavern floor
      b.box(0, 0.8, -4.4, 12.2, 7.6, 2.6, 0x57534e); // back cavern cliff
      b.box(0, 7.4, -0.4, 12.2, 1.4, 10.6, 0x292524); // rocky cavern ceiling
      // Glowing hanging golden stalactites & pure snow-white "Brilliant" stalagmite!
      for (const sx of [-4.2, -1.6, 1.6, 4.2]) {
        b.box(sx, 4.6, -2.4, 0.9, 2.8, 0.9, 0xd4a96a);
      }
      b.box(-3.4, 0.8, 0.4, 1.4, 4.6, 1.4, 0xf8fafc, { emissive: 0xe2e8f0, emissiveIntensity: 0.55 }); // Brilliant stalagmite!
      // Bright yellow open-air electric cave railway!
      b.box(1.6, 0.8, 2.4, 6.4, 1.4, 1.8, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      return true;
    }

    case 'socariver': {
      // Electric-emerald alpine Soča River rushing between chalk-white limestone gorges!
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.55 });
      b.box(-4.6, 0.55, 0, 3.4, 5.4, 11.4, 0xe2e8f0); // white limestone gorge left
      b.box(4.6, 0.55, 0, 3.4, 5.4, 11.4, 0xf1f5f9); // white limestone gorge right
      b.box(-4.6, 5.95, 0, 3.4, 1.2, 11.0, 0x15803d);
      b.box(4.6, 5.95, 0, 3.4, 1.2, 11.0, 0x16a34a);
      // Graceful arched Napoleon Stone Bridge crossing the emerald rapids!
      b.box(0, 4.4, -1.2, 7.6, 0.75, 1.8, 0xd6cfc2);
      // Bright orange whitewater kayak paddling downstream
      b.box(0, 0.55, 3.0, 0.9, 0.45, 2.8, 0xf97316);
      return true;
    }

    case 'vintgargorge': {
      b.box(0, 0, 0, 12.6, 0.55, 11.8, 0x14b8a6); // Foaming jade Radovna River
      b.box(-4.6, 0.55, 0, 3.4, 6.8, 11.4, 0x57534e);
      b.box(4.6, 0.55, 0, 3.4, 6.8, 11.4, 0x57534e);
      // Iconic 1893 cliff-pinned wooden boardwalk galleries zigzagging over the gorge!
      b.box(-2.2, 2.2, 2.0, 1.6, 0.35, 6.4, 0x92400e);
      b.box(0, 2.2, -0.4, 6.0, 0.35, 1.4, 0xb45309); // footbridge crossing!
      b.box(2.2, 2.2, -2.6, 1.6, 0.35, 4.6, 0x92400e);
      // Šum Waterfall tumbling at back
      b.box(0, 0.55, -4.8, 5.4, 4.2, 0.7, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.65 });
      return true;
    }

    // ROMANIA
    case 'brasovsquare': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x94a3b8); // Piața Sfatului square
      // Wooded Mount Tâmpa backdrop with iconic white "BRAȘOV" sign!
      b.box(0, 0.7, -4.0, 12.0, 5.6, 3.0, 0x15803d);
      b.box(0, 4.6, -2.4, 5.2, 0.95, 0.25, 0xf8fafc, { emissive: 0xe2e8f0, emissiveIntensity: 0.7 });
      // Towering dark-stone Gothic Black Church on left
      b.box(-3.2, 0.7, 0.6, 3.8, 5.0, 4.4, 0x44403c);
      b.box(-3.2, 5.7, 0.6, 1.8, 3.4, 1.8, 0x334155);
      // Cheerful yellow Baroque Council House tower on right!
      b.box(2.4, 0.7, 1.6, 3.6, 3.2, 3.4, 0xfacc15);
      b.box(2.4, 3.9, 1.6, 1.6, 3.2, 1.6, 0xfef08a);
      b.box(2.4, 7.1, 1.6, 1.2, 1.4, 1.2, 0x10b981);
      return true;
    }

    case 'danubedelta': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0ea5e9); // Danube Delta waterways
      // Lush emerald weeping-willow & golden floating reed islands!
      b.box(-4.2, 0.55, -2.2, 4.4, 2.2, 5.8, 0x15803d);
      b.box(4.2, 0.55, -2.6, 4.0, 1.8, 5.2, 0x65a30d);
      // Traditional blue Lipovan wooden fishing skiff
      b.box(-1.6, 0.55, 2.6, 1.2, 0.5, 4.2, 0x1d4ed8);
      // Graceful Great White Pelicans floating beside lily pads!
      for (const [px, pz] of [[2.2, 2.4], [3.6, 3.4], [1.4, 0.4]]) {
        b.box(px, 0.55, pz, 1.2, 0.9, 0.9, 0xf8fafc);
        b.box(px + 0.75, 1.0, pz, 0.75, 0.35, 0.35, 0xf97316); // orange pelican pouch bill!
      }
      return true;
    }

    // MALTA
    case 'gozocitadella': {
      b.box(0, 0, 0, 12.6, 0.9, 11.6, 0x84cc16); // Gozo terraced fields
      const honey = 0xe8c78b;
      // Sheer flat-topped hilltop limestone citadel bastions!
      b.box(0, 0.9, 0, 9.6, 3.6, 7.8, honey);
      b.box(0, 4.5, 0, 8.6, 1.6, 6.8, 0xf3ddb0);
      // Baroque Cathedral of the Assumption inside the Citadella
      b.box(0, 6.1, -0.4, 4.4, 2.8, 3.8, 0xf5f0e4);
      b.box(-1.6, 8.9, 1.0, 1.0, 1.8, 1.0, honey);
      b.box(1.6, 8.9, 1.0, 1.0, 1.8, 1.0, honey);
      return true;
    }

    case 'marsaxlokk': {
      b.box(0, 0, 2.0, 12.8, 0.55, 7.4, 0x06b6d4); // Marsaxlokk fishing bay
      b.box(0, 0, -3.2, 12.8, 1.0, 4.2, 0xe8c78b); // honey-limestone harbor quay
      // Twin-towered golden parish church overlooking harbor
      b.box(0, 1.0, -3.4, 5.2, 3.2, 3.0, 0xf3ddb0);
      b.box(-1.8, 4.2, -2.4, 1.1, 2.2, 1.1, 0xe8c78b);
      b.box(1.8, 4.2, -2.4, 1.1, 2.2, 1.1, 0xe8c78b);
      // Rainbow fleet of painted Maltese Luzzu fishing boats!
      for (const [bx, bz, c1, c2] of [[-3.6, 2.4, 0x2563eb, 0xfacc15], [0, 3.2, 0xdc2626, 0x22c55e], [3.6, 2.0, 0xfacc15, 0x0ea5e9]]) {
        b.box(bx, 0.55, bz, 1.3, 0.55, 3.0, c1);
        b.box(bx, 1.1, bz, 1.1, 0.25, 2.6, c2);
      }
      return true;
    }

    case 'maltabluegrotto': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7); // Mediterranean
      // Glowing electric-blue cavern sea floor!
      b.box(0, 0.58, 0.4, 6.2, 0.18, 6.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.95 });
      const gold = 0xe8c78b;
      // Colossal 30 m sculpted Maltese limestone sea arch!
      b.box(-4.2, 0.55, -0.6, 3.6, 7.0, 5.2, gold);
      b.box(4.2, 0.55, -0.6, 3.2, 6.6, 4.6, 0xd4a96a);
      b.box(0, 5.4, -0.6, 10.6, 2.2, 4.6, gold); // towering natural arch span!
      // Tiny colorful boat gliding straight into the glowing blue cavern
      b.box(0.4, 0.75, 2.8, 1.1, 0.45, 2.6, 0xf97316);
      return true;
    }

    // CYPRUS
    case 'paphoscastle': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7); // Paphos Harbour
      // Honey-limestone 13th-century waterfront Paphos Castle & arched stone bridge!
      b.box(-1.6, 0.55, -0.6, 6.8, 4.2, 6.0, 0xe8c78b);
      b.box(-1.6, 4.75, -0.6, 7.2, 0.75, 6.4, 0xd4a96a); // battlements
      b.box(-1.6, 5.5, -0.6, 2.6, 1.6, 2.4, 0xf3ddb0); // upper watchtower
      b.box(3.8, 1.2, -0.6, 4.6, 0.65, 2.0, 0xd4a96a); // arched harbor entry bridge!
      b.box(2.6, 0.55, 3.4, 2.8, 0.55, 1.1, 0xf8fafc); // yacht
      return true;
    }

    case 'figtreebay': {
      b.box(0, 0, 1.8, 12.8, 0.55, 7.8, 0x22d3ee); // Glowing shallow Protaras bay
      b.box(0, 0, -3.2, 12.8, 0.85, 4.4, 0xfde68a); // Golden Fig Tree Bay sand
      // Solitary historic coastal Fig Tree & bright sun parasols
      b.box(-3.6, 0.85, -3.4, 0.75, 2.4, 0.75, 0x78350f);
      b.box(-3.6, 3.25, -3.4, 3.2, 2.2, 3.0, 0x15803d);
      for (const ux of [-0.4, 2.2]) {
        b.box(ux, 0.85, -2.2, 0.25, 1.6, 0.25, 0xf8fafc);
        b.box(ux, 2.45, -2.2, 2.0, 0.5, 2.0, 0x0ea5e9);
      }
      // Swimmable low limestone islet sheltering the cove!
      b.box(2.6, 0.55, 2.6, 4.8, 1.4, 3.4, 0xd4b483);
      return true;
    }

    case 'limassolmarina': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7); // Limassol Mediterranean Bay
      b.box(0, 0.55, -2.6, 11.6, 0.85, 4.6, 0xe2e8f0); // Molos palm promenade
      // Waterfront terracotta Cypriot Marina villas + gleaming white yachts!
      for (const vx of [-3.4, 0.4, 4.0]) {
        b.box(vx, 1.4, -2.8, 3.0, 2.6, 3.0, 0xf8fafc);
        b.box(vx, 4.0, -2.8, 3.2, 0.85, 3.2, 0xc2410c);
      }
      for (const yx of [-2.4, 2.6]) {
        b.box(yx, 0.55, 2.6, 1.4, 0.65, 4.2, 0xf8fafc);
        b.box(yx, 1.2, 2.6, 0.18, 2.8, 1.6, 0xbae6fd);
      }
      return true;
    }

    // MONTENEGRO
    case 'budvaoldtown': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4); // Budva Riviera azure sea
      // Golden sandy Mogren cliff beach on right
      b.box(3.8, 0.55, 2.6, 4.4, 0.65, 4.6, 0xfde68a);
      // Fortified honey-stone Budva Stari Grad citadel peninsula on left!
      b.box(-1.6, 0.55, -1.0, 7.6, 2.4, 7.0, 0xd6c3a1);
      for (const [hx, hz] of [[-3.2, -2.0], [0.2, -2.0], [-2.8, 0.8]]) {
        b.box(hx, 2.95, hz, 2.4, 1.8, 2.2, 0xf5f0e4);
        b.box(hx, 4.75, hz, 2.6, 0.75, 2.4, 0xc2410c);
      }
      // Slender St. Ivan Church bell tower soaring over Budva!
      b.box(0.4, 2.95, 0.8, 1.5, 5.4, 1.5, 0xf5f0e4);
      b.box(0.4, 8.35, 0.8, 1.0, 1.4, 1.0, 0xc2410c);
      return true;
    }

    case 'perastisland': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0369a1); // Mirror-calm Kotor Bay
      // Towering dark Boka fjord mountains behind
      b.box(0, 0.55, -4.4, 12.2, 6.2, 3.0, 0x475569);
      // Iconic man-made stone islet of Our Lady of the Rocks!
      b.box(0, 0.55, 1.2, 6.8, 0.9, 5.2, 0xd6cfc2);
      b.box(0, 1.45, 1.2, 4.4, 2.6, 3.2, 0xf8fafc);
      b.box(-1.0, 4.05, 1.2, 2.2, 2.0, 2.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 }); // iconic sky-blue dome!
      b.box(1.8, 1.45, 1.2, 1.2, 4.4, 1.2, 0xf5f0e4); // stone bell tower
      return true;
    }

    case 'lakeskadar': {
      // Dramatic Pavlova Strana emerald horseshoe river loop!
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x10b981); // Lush green water-lily river!
      // Outer mountain canyon walls
      b.box(0, 0.55, -4.6, 12.4, 4.6, 2.6, 0x15803d);
      b.box(-5.0, 0.55, 0, 2.4, 3.8, 11.2, 0x166534);
      b.box(5.0, 0.55, 0, 2.4, 3.8, 11.2, 0x166534);
      // Iconic central conical green karst promontory encircled by the river horseshoe!
      b.box(0, 0.55, 2.2, 4.6, 3.6, 5.4, 0x15803d);
      b.box(0, 4.15, 2.2, 2.8, 2.0, 3.4, 0x22c55e);
      // Floating water lilies & wooden boat
      b.box(-2.6, 0.55, -1.8, 1.6, 0.16, 1.6, 0x4ade80);
      return true;
    }

    // RUSSIA
    case 'peterhof': {
      b.box(0, 0, 0, 12.8, 0.7, 11.8, 0x15803d); // Lower Imperial Park
      // Canal & dazzling tiered Grand Golden Cascade!
      b.box(0, 0.7, 3.0, 3.2, 0.3, 4.8, 0x0ea5e9);
      b.box(0, 0.7, -0.4, 8.8, 1.8, 3.0, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 }); // golden cascade terraces!
      for (const fx of [-2.6, 0, 2.6]) {
        b.box(fx, 1.8, 1.4, 0.55, 3.6, 0.55, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.85 }); // soaring gravity jets!
      }
      // Gleaming ochre-and-white Baroque Grand Palace crowning the hilltop!
      b.box(0, 2.5, -3.4, 11.6, 3.6, 3.2, 0xfde047);
      b.box(0, 6.1, -3.4, 11.8, 1.1, 3.4, 0x475569);
      b.box(-4.6, 7.2, -3.4, 1.6, 2.0, 1.6, 0xfacc15); // gilded palace church domes!
      b.box(4.6, 7.2, -3.4, 1.6, 2.0, 1.6, 0xfacc15);
      return true;
    }

    case 'sochirosa': {
      b.box(0, 0, 2.2, 12.8, 0.55, 5.2, 0x0ea5e9); // Rushing Mzymta River
      // Snow-capped 2,320 m Caucasus ski peaks behind
      b.box(0, 0.55, -3.8, 12.2, 6.2, 3.6, 0x64748b);
      b.box(0, 6.75, -3.8, 7.6, 2.6, 2.4, 0xf8fafc);
      // Colorful pastel Rosa Khutor alpine promenade & signature central Clock Tower!
      b.box(-3.6, 0.55, -0.6, 3.2, 3.0, 2.6, 0xfda4af);
      b.box(3.6, 0.55, -0.6, 3.2, 3.0, 2.6, 0xfef08a);
      b.box(0, 0.55, -0.6, 2.6, 6.2, 2.6, 0xf8fafc); // iconic Town Hall Clock Tower!
      b.box(0, 6.75, -0.6, 1.4, 2.2, 1.4, 0x10b981);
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
