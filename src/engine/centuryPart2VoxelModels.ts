import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Century Part 2 (63 models):
// Kazakhstan, Mongolia, Myanmar, Zimbabwe, Rwanda, Uganda, Uruguay, Belize, Greenland
export function buildCenturyPart2VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // KAZAKHSTAN (7)
    // ==========================================
    case 'bayterek': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xe2e8f0); // Astana marble boulevard
      b.box(0, 0.65, 0.8, 8.6, 0.35, 4.6, 0x06b6d4); // reflecting plaza pools
      // Iconic white lattice Bayterek Tower flaring like a poplar tree!
      b.box(-2.4, 0.65, -0.4, 2.2, 1.4, 2.2, 0xf8fafc);
      b.box(-2.4, 2.05, -0.4, 1.2, 6.2, 1.2, 0xe2e8f0);
      // Flaring white ribs cradling the golden Samruk egg
      for (const [ox, oz] of [[-1.1, 0], [1.1, 0], [0, -1.1], [0, 1.1]]) {
        b.box(-2.4 + ox, 7.6, -0.4 + oz, 0.38, 2.5, 0.38, 0xf8fafc);
      }
      b.box(-2.4, 8.4, -0.4, 2.4, 2.4, 2.4, 0xfacc15, { emissive: 0xd97706 }); // gleaming gold egg!
      // Sloped translucent Khan Shatyr giant tent!
      for (let i = 0; i < 6; i++) {
        b.box(3.0 + i * 0.14, 0.65 + i * 1.05, -0.8, 4.8 - i * 0.68, 1.08, 4.8 - i * 0.68, 0xbae6fd, { opacity: 0.82 });
      }
      b.box(3.8, 6.9, -0.8, 0.45, 2.2, 0.45, 0xe2e8f0); // tilted tent mast!
      return true;
    }

    case 'charyncanyon': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd97706); // Arid sandstone canyon floor
      b.box(0.8, 0.65, 1.4, 3.2, 0.25, 11.6, 0x0d9488); // Emerald Charyn River!
      // Towering vermilion "Valley of Castles" rock spires flanking the gorge!
      const towers: [number, number, number, number, number][] = [
        [-4.2, -2.4, 3.0, 7.2, 3.2],
        [-3.4, 1.8, 2.6, 5.6, 2.8],
        [-1.8, -3.6, 2.4, 6.4, 2.6],
        [4.2, -1.8, 3.0, 6.8, 3.2],
        [3.6, 2.6, 2.4, 4.8, 2.6],
      ];
      for (const [x, z, w, h, d] of towers) {
        b.box(x, 0.7, z, w, h * 0.5, d, 0xb45309);
        b.box(x, 0.7 + h * 0.5, z, w * 0.76, h * 0.32, d * 0.76, 0xea580c);
        b.box(x, 0.7 + h * 0.82, z, w * 0.48, h * 0.22, d * 0.48, 0xf97316);
      }
      return true;
    }

    case 'bigalmatylake': {
      b.box(0, 0, 1.8, 13.0, 0.6, 8.4, 0x06b6d4); // Glacial turquoise lake!
      b.box(0, 0.6, 2.2, 10.6, 0.16, 6.4, 0x22d3ee, { opacity: 0.78 });
      // Three iconic 4,000 m snow-capped Tian Shan pyramid peaks behind!
      const peaks: [number, number, number, number][] = [[-4.0, -3.0, 4.6, 7.2], [0.2, -3.4, 5.2, 8.8], [4.2, -2.8, 4.4, 6.8]];
      for (const [x, z, w, h] of peaks) {
        for (let i = 0; i < 6; i++) {
          const frac = i / 6;
          b.box(x, 0.6 + i * (h / 6), z, w * (1 - frac * 0.82), h / 6 + 0.1, 4.2 * (1 - frac * 0.82), i >= 3 ? 0xf8fafc : 0x475569);
        }
      }
      // Alpine dark spruce shores
      for (const [tx, tz] of [[-5.0, 1.0], [-4.2, 2.4], [4.8, 1.2], [5.2, 2.8]]) {
        b.box(tx, 0.6, tz, 1.1, 1.9, 1.1, 0x166534);
      }
      return true;
    }

    case 'kaindylake': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0d9488); // Crystal emerald-cyan mountain lake
      b.box(0, 0.65, 0, 11.8, 0.16, 10.4, 0x2dd4bf, { opacity: 0.72 });
      // Rocky limestone canyon rim at back
      b.box(0, 0.65, -4.6, 12.6, 3.6, 2.6, 0x64748b);
      for (const lx of [-4.4, -1.6, 1.6, 4.4]) {
        b.box(lx, 4.25, -4.6, 1.4, 2.2, 1.4, 0x15803d); // live alpine spruces on ridge
      }
      // Ghostly bleached Schrenk's spruce trunks spearing straight out of turquoise water!
      const masts: [number, number, number][] = [
        [-4.0, 0.2, 6.4], [-2.2, 2.2, 5.4], [-0.4, -0.8, 7.2],
        [1.4, 1.6, 6.2], [3.2, -0.2, 6.8], [4.2, 2.6, 4.8], [-3.4, 3.2, 4.6],
      ];
      for (const [mx, mz, mh] of masts) {
        b.box(mx, 0.2, mz, 0.9, 0.55, 0.9, 0x065f46, { opacity: 0.7 }); // preserved submerged pine needles!
        b.box(mx, 0.65, mz, 0.36, mh, 0.36, 0xe2e8f0); // bleached white trunk!
        b.box(mx + 0.32, 0.65 + mh * 0.55, mz, 0.55, 0.16, 0.16, 0xcbd5e1);
      }
      return true;
    }

    case 'bozzhyra': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xf1f5f9); // Blinding white Tethys chalk seabed!
      // Sweeping Ustyurt white chalk escarpment rim behind
      b.box(0, 0.7, -4.2, 12.4, 3.2, 3.0, 0xe2e8f0);
      b.box(0, 3.9, -4.6, 10.6, 1.2, 2.2, 0xf8fafc);
      // The iconic Twin 200 m White Limestone Fangs!
      for (const [fx, fh] of [[-1.8, 8.6], [1.9, 7.8]]) {
        for (let i = 0; i < 6; i++) {
          b.box(fx, 0.7 + i * (fh / 6), 0.6, 3.0 - i * 0.44, fh / 6 + 0.1, 2.8 - i * 0.4, i % 2 === 0 ? 0xf8fafc : 0xe2e8f0);
        }
      }
      return true;
    }

    case 'turkistanyasawi': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xe7d3b0); // Silk Road sandstone plaza
      // Monumental Timurid brick complex & giant Pishtaq portal arch!
      b.box(0, 0.65, -0.6, 9.4, 4.8, 7.6, 0xd6a674);
      // Front soaring Pishtaq portal with cobalt tile inlay
      b.box(0, 0.65, 3.2, 5.8, 6.8, 1.2, 0xc89563);
      b.box(0, 0.65, 3.85, 3.2, 4.8, 0.35, 0x1e3a8a); // deep recessed arch
      b.box(0, 6.2, 3.85, 4.8, 0.75, 0.25, 0x0284c7); // glazed calligraphic frieze!
      // Central Asia's largest glazed ribbed turquoise dome!
      b.box(0, 5.45, -0.8, 4.6, 1.4, 4.6, 0x0284c7);
      b.box(0, 6.85, -0.8, 4.2, 2.4, 4.2, 0x06b6d4);
      b.box(0, 9.25, -0.8, 2.8, 1.1, 2.8, 0x22d3ee);
      b.box(0, 10.35, -0.8, 0.38, 1.3, 0.38, 0xfacc15, { emissive: 0xd97706 });
      // Twin corner turrets
      for (const cx of [-4.4, 4.4]) {
        b.box(cx, 5.45, 2.8, 1.2, 1.8, 1.2, 0x0284c7);
      }
      return true;
    }

    case 'shymbulak': {
      // Snowy Tian Shan ski peak behind
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.6 + i * 1.4, -3.4, 11.8 - i * 1.6, 1.5, 4.8 - i * 0.55, i >= 2 ? 0xf8fafc : 0x64748b);
      }
      // Famous Medeu open-air oval speed-skating rink in foreground!
      b.box(0, 0, 2.2, 12.6, 0.65, 6.8, 0x334155);
      b.box(0, 0.65, 2.2, 9.2, 0.35, 4.4, 0xbae6fd); // shimmering ice oval!
      b.box(0, 1.0, 2.2, 5.2, 0.14, 2.0, 0x38bdf8);
      // Shymbulak cable car pylons & red gondola cabin ascending!
      b.box(-3.6, 0.65, 0.4, 0.4, 3.6, 0.4, 0x94a3b8);
      b.box(2.8, 4.2, -2.0, 0.4, 3.2, 0.4, 0x94a3b8);
      b.box(-0.4, 4.4, -0.8, 1.3, 1.0, 1.0, 0xef4444); // red gondola cabin!
      return true;
    }

    // ==========================================
    // MONGOLIA (7)
    // ==========================================
    case 'genghiskhan': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d); // Vast Tuul steppe
      // Circular 36-column stone rotunda museum base!
      b.box(0, 0.65, 0, 7.6, 2.2, 7.6, 0xd6cfc2);
      b.box(0, 2.85, 0, 8.2, 0.55, 8.2, 0x94a3b8);
      // Colossal 40 m gleaming stainless-steel warhorse & Chinggis Khaan!
      b.box(0, 3.4, -0.2, 2.4, 3.2, 5.2, 0xe2e8f0); // horse body
      b.box(-0.9, 3.4, 1.8, 0.6, 2.4, 0.6, 0xcbd5e1);
      b.box(0.9, 3.4, 1.8, 0.6, 2.4, 0.6, 0xcbd5e1);
      b.box(0, 6.2, 2.2, 1.3, 2.4, 1.6, 0xf8fafc); // horse neck & observation head!
      b.box(0, 6.6, -0.2, 1.9, 3.0, 1.8, 0xe2e8f0); // armored Khan torso!
      b.box(0, 9.6, -0.2, 1.2, 1.2, 1.2, 0xf8fafc); // helmeted head
      b.box(1.3, 7.8, 0.6, 0.25, 2.8, 0.25, 0xfacc15, { emissive: 0xd97706 }); // golden whip!
      return true;
    }

    case 'flamingcliffs': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xf59e0b); // Sunbaked Gobi floor
      // Blazing red-orange Cretaceous Bayanzag cliff escarpment!
      for (let i = 0; i < 4; i++) {
        b.box(-1.0 + i * 0.4, 0.65 + i * 1.45, -2.6, 11.4 - i * 1.6, 1.5, 4.8 - i * 0.7, i % 2 === 0 ? 0xdc2626 : 0xea580c);
      }
      b.box(-3.6, 0.65, 0.4, 2.4, 4.6, 2.2, 0xc2410c); // sculpted red buttress
      b.box(3.4, 0.65, 0.8, 2.2, 3.8, 2.0, 0xea580c);
      // Fossilized dinosaur nest eggs & two-humped camel in basin
      for (const [ex, ez] of [[-0.6, 3.0], [0.2, 3.2], [0.9, 2.8]]) {
        b.box(ex, 0.65, ez, 0.55, 0.45, 0.65, 0xfef3c7); // iconic fossil eggs!
      }
      b.box(3.2, 0.65, 3.4, 1.4, 1.2, 0.7, 0xb45309); // Bactrian camel
      return true;
    }

    case 'erdenezuu': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x84cc16); // Orkhon Valley steppe
      // Iconic square 108-stupa white perimeter wall!
      for (let s = -4.8; s <= 4.8; s += 2.4) {
        for (const z of [-4.4, 4.4]) {
          b.box(s, 0.65, z, 0.9, 1.8, 0.9, 0xf8fafc);
          b.box(s, 2.45, z, 0.45, 0.7, 0.45, 0xfacc15);
        }
      }
      for (const x of [-4.8, 4.8]) {
        b.box(x, 0.65, 0, 0.8, 1.5, 8.8, 0xf1f5f9);
      }
      // Three central Zuu golden-roofed temples!
      for (const tx of [-2.4, 0, 2.4]) {
        const h = tx === 0 ? 3.4 : 2.6;
        b.box(tx, 0.65, 0, 1.9, h, 2.2, 0xf8fafc);
        b.box(tx, 0.65 + h, 0, 2.4, 0.9, 2.6, 0xeab308); // gilded upturned roofs!
        b.box(tx, 1.55 + h, 0, 0.35, 0.9, 0.35, 0xfacc15);
      }
      return true;
    }

    case 'khongorynels': {
      b.box(0, 0, 3.6, 13.0, 0.6, 4.6, 0x22c55e); // Green Khongoryn Gol oasis strip!
      b.box(0, 0.6, 4.2, 12.6, 0.16, 1.6, 0x38bdf8); // Desert spring stream
      // Towering 300 m razor-sharp golden Singing Dunes!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.6 + i * 1.25, -2.0 - i * 0.25, 12.6 - i * 0.9, 1.3, 6.2 - i * 0.85, i % 2 === 0 ? 0xf59e0b : 0xfbbf24);
      }
      // Shaggy two-humped Bactrian camel caravan along the oasis edge
      for (const cx of [-3.4, -0.6, 2.2]) {
        b.box(cx, 0.65, 2.6, 1.5, 1.1, 0.7, 0x92400e);
        b.box(cx - 0.3, 1.75, 2.6, 0.45, 0.45, 0.55, 0x78350f);
        b.box(cx + 0.3, 1.75, 2.6, 0.45, 0.45, 0.55, 0x78350f);
      }
      return true;
    }

    case 'khovsgol': {
      b.box(0, 0, 2.0, 13.0, 0.6, 8.0, 0x1d4ed8); // Deep sapphire Blue Pearl lake!
      b.box(0, 0.6, 2.2, 11.4, 0.16, 6.4, 0x38bdf8, { opacity: 0.72 });
      // Siberian larch shoreline & snow-capped Khoridol Saridag behind
      b.box(0, 0.6, -3.4, 13.0, 1.2, 4.6, 0x15803d);
      b.box(0, 1.8, -4.4, 10.2, 3.8, 2.4, 0x64748b);
      b.box(0, 5.6, -4.4, 7.6, 1.8, 1.8, 0xf8fafc);
      // White lakeside felt gers & dark green larch trees!
      for (const [gx, gz] of [[-2.6, -1.8], [1.4, -1.6]]) {
        b.box(gx, 1.8, gz, 2.2, 1.3, 2.2, 0xf8fafc);
        b.box(gx, 3.1, gz, 1.5, 0.65, 1.5, 0xe2e8f0);
        b.box(gx, 1.8, gz + 1.14, 0.6, 0.9, 0.14, 0xef4444); // bright painted ger door!
      }
      for (const tx of [-5.0, -4.2, 4.0, 5.0]) {
        b.box(tx, 1.8, -2.4, 1.1, 2.6, 1.1, 0x14532d);
      }
      return true;
    }

    case 'tereljger': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4ade80); // Wildflower Terelj meadow
      // Iconic 24 m granite Turtle Rock (Melkhii Khad)!
      b.box(-2.4, 0.65, -1.6, 5.2, 4.8, 4.4, 0x94a3b8); // turtle shell dome
      b.box(-2.4, 5.45, -1.6, 3.8, 1.6, 3.4, 0xcbd5e1);
      b.box(-2.4, 3.4, 1.2, 1.6, 1.8, 1.8, 0x94a3b8); // protruding granite turtle head!
      b.box(-2.4, 2.4, 2.2, 0.4, 1.2, 0.4, 0x3b82f6); // blue silk khadag scarf
      // Cluster of cozy nomadic white gers!
      for (const [gx, gz] of [[2.8, 1.8], [4.2, -1.8], [0.8, 3.4]]) {
        b.box(gx, 0.65, gz, 2.4, 1.4, 2.4, 0xf8fafc);
        b.box(gx, 2.05, gz, 1.6, 0.7, 1.6, 0xe2e8f0);
        b.box(gx, 0.65, gz + 1.24, 0.65, 0.95, 0.14, 0xf97316);
      }
      return true;
    }

    case 'altaieagles': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xa3a355); // Western Altai golden valley
      // Glaciated 4,374 m Altai Tavan Bogd snow peaks behind!
      for (const [px, ph] of [[-4.0, 7.6], [0.2, 8.8], [4.2, 7.2]]) {
        for (let i = 0; i < 5; i++) {
          b.box(px, 0.65 + i * (ph / 5), -3.4, 4.8 - i * 0.82, ph / 5 + 0.1, 3.8 - i * 0.65, i >= 2 ? 0xf8fafc : 0x475569);
        }
      }
      // Kazakh embroidered yurt & rider with soaring golden eagle!
      b.box(-3.0, 0.65, 2.4, 2.8, 1.6, 2.8, 0xf8fafc);
      b.box(-3.0, 2.25, 2.4, 1.8, 0.8, 1.8, 0xb91c1c); // Kazakh red roof band
      b.box(2.2, 0.65, 2.2, 2.0, 1.6, 1.0, 0x78350f); // steppe horse
      b.box(2.2, 2.25, 2.2, 0.9, 1.3, 0.8, 0xb45309); // fur-coated Berkutchi hunter
      // Soaring Golden Eagle with outstretched wings overhead!
      b.box(1.4, 5.6, 1.8, 3.6, 0.35, 1.1, 0x78350f);
      b.box(1.4, 5.6, 2.2, 0.8, 0.55, 0.9, 0xfacc15); // golden crown & beak!
      return true;
    }

    // ==========================================
    // MYANMAR (7)
    // ==========================================
    case 'bagantemples': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Misty emerald Bagan plain
      // Cluster of terracotta stepped brick pagodas & golden Ananda spire!
      const temples: [number, number, number, number][] = [
        [0, 0, 3.4, 0xfacc15], [-3.8, -1.8, 2.4, 0xc2410c], [3.8, -1.6, 2.6, 0xb45309],
        [-3.4, 2.8, 2.0, 0xc2410c], [3.6, 2.6, 2.2, 0xd97706],
      ];
      for (const [tx, tz, tw, spireColor] of temples) {
        b.box(tx, 0.65, tz, tw, 1.6, tw, 0x9a3412);
        b.box(tx, 2.25, tz, tw * 0.72, 1.4, tw * 0.72, 0xb45309);
        b.box(tx, 3.65, tz, tw * 0.42, 2.0, tw * 0.42, spireColor);
        b.box(tx, 5.65, tz, 0.35, 1.1, 0.35, 0xfacc15);
      }
      // Iconic dawn hot-air balloons drifting overhead!
      for (const [bx, by, bz, bc] of [[-2.6, 7.8, -2.0, 0xef4444], [2.4, 8.4, -1.2, 0xf59e0b]]) {
        b.box(bx, by, bz, 1.8, 2.0, 1.8, bc);
        b.box(bx, by - 0.85, bz, 0.6, 0.55, 0.6, 0x78350f);
      }
      return true;
    }

    case 'shwedagon': {
      b.box(0, 0, 0, 13.0, 0.8, 11.8, 0xf1f5f9); // Gleaming marble Singuttara terrace
      // Ornate red-and-gold corner Burmese pavilions!
      for (const [px, pz] of [[-4.2, -3.8], [4.2, -3.8], [-4.2, 3.8], [4.2, 3.8]]) {
        b.box(px, 0.8, pz, 2.0, 1.8, 2.0, 0xb91c1c);
        b.box(px, 2.6, pz, 2.3, 0.85, 2.3, 0xfacc15);
      }
      // Dazzling 99 m solid-gold bell Shwedagon Stupa!
      b.box(0, 0.8, 0, 6.2, 1.6, 6.2, 0xeab308);
      b.box(0, 2.4, 0, 4.8, 2.2, 4.8, 0xfacc15, { emissive: 0xb45309 });
      b.box(0, 4.6, 0, 3.4, 2.4, 3.4, 0xfde047, { emissive: 0xd97706 });
      b.box(0, 7.0, 0, 1.8, 2.4, 1.8, 0xfacc15, { emissive: 0xd97706 });
      b.box(0, 9.4, 0, 0.6, 2.0, 0.6, 0xfef08a, { emissive: 0xf59e0b }); // 76-carat diamond spire!
      return true;
    }

    case 'inlelake': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Glassy Inle highland lake
      b.box(0, 0.6, 0, 11.6, 0.16, 10.4, 0x38bdf8, { opacity: 0.72 });
      // Stilt-house village on teak pilings!
      for (const [sx, sz] of [[-3.8, -2.6], [-0.8, -3.2], [2.4, -2.4]]) {
        b.box(sx, 0.6, sz, 0.35, 1.4, 0.35, 0x78350f);
        b.box(sx, 2.0, sz, 2.2, 1.6, 2.0, 0xa16207);
        b.box(sx, 3.6, sz, 2.6, 0.7, 2.4, 0xd97706);
      }
      // Floating tomato garden strips
      b.box(-3.6, 0.65, 2.6, 4.2, 0.35, 1.6, 0x16a34a);
      // Iconic Intha wooden skiff with leg-rowing fisherman & conical fish trap!
      b.box(2.2, 0.65, 2.2, 4.6, 0.55, 1.1, 0x92400e);
      b.box(3.4, 1.2, 2.2, 0.65, 1.7, 0.65, 0xf8fafc); // leg-rowing fisherman!
      b.box(1.0, 1.2, 2.2, 1.1, 1.4, 1.1, 0xfde68a, { opacity: 0.85 }); // conical bamboo net!
      return true;
    }

    case 'goldenrockmm': {
      // Sheer 1,100 m Mon State mountain cliff rising on left
      b.box(-2.0, 0, 0, 8.6, 5.2, 9.8, 0x475569);
      b.box(-2.6, 5.2, 0, 7.0, 0.55, 8.6, 0xf1f5f9); // pilgrimage terrace
      // Gravity-defying Gold-Leaf Boulder perched precariously right over the abyss!
      b.box(2.0, 5.3, 0, 3.8, 3.6, 3.8, 0xfacc15, { emissive: 0xb45309 });
      b.box(2.0, 8.9, 0, 2.4, 0.9, 2.4, 0xfde047, { emissive: 0xd97706 });
      // Tiny sacred summit Hair-Relic Stupa!
      b.box(2.0, 9.8, 0, 1.2, 1.4, 1.2, 0xfacc15, { emissive: 0xd97706 });
      b.box(2.0, 11.2, 0, 0.4, 1.1, 0.4, 0xfef08a);
      // Misty clouds drifting beneath cliff edge
      b.box(4.2, 1.8, 1.4, 3.6, 0.9, 5.2, 0xf8fafc, { opacity: 0.72 });
      return true;
    }

    case 'ubeinbridge': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xf97316); // Blazing sunset-reflected Taungthaman Lake!
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0xfb923c, { opacity: 0.75 });
      // World's longest teak footbridge spanning on weathered pilings!
      b.box(0, 2.6, 0, 12.8, 0.45, 1.6, 0x78350f);
      for (let x = -5.6; x <= 5.6; x += 1.4) {
        b.box(x, 0.6, -0.55, 0.34, 2.0, 0.34, 0x451a03);
        b.box(x, 0.6, 0.55, 0.34, 2.0, 0.34, 0x451a03);
      }
      // Classic wooden resting pavilion & saffron-robed monks walking across!
      b.box(0, 3.05, 0, 2.4, 2.0, 2.0, 0x78350f);
      b.box(0, 5.05, 0, 2.8, 0.75, 2.4, 0x92400e);
      for (const mx of [-3.4, 3.2]) {
        b.box(mx, 3.05, 0, 0.55, 1.35, 0.55, 0xb91c1c); // saffron monk silhouette!
      }
      b.box(-2.2, 0.65, 3.4, 3.2, 0.45, 0.95, 0x451a03); // wooden sunset sampan
      return true;
    }

    case 'hpaancliff': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x059669); // Mirror karst emerald lake
      b.box(0, 0.6, 0, 11.4, 0.16, 10.0, 0x34d399, { opacity: 0.65 });
      // Dramatic goblet-shaped Kyauk Ka Lat limestone needle rising from water!
      b.box(0, 0.6, -0.4, 2.4, 1.8, 2.4, 0x475569);
      b.box(0, 2.4, -0.4, 1.6, 2.4, 1.6, 0x64748b);
      b.box(0, 4.8, -0.4, 2.8, 2.2, 2.8, 0x475569); // wider crown rock!
      // Shimmering golden stupa balanced on the karst pinnacle!
      b.box(0, 7.0, -0.4, 1.6, 1.8, 1.6, 0xfacc15, { emissive: 0xd97706 });
      b.box(0, 8.8, -0.4, 0.5, 1.5, 0.5, 0xfde047);
      // Wooden footbridge crossing across the mirror lake
      b.box(0, 1.0, 3.2, 1.4, 0.35, 5.8, 0x92400e);
      return true;
    }

    case 'ngapali': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.6, 0x06b6d4); // Calm Bay of Bengal turquoise water
      b.box(0, 0.55, 2.4, 11.6, 0.16, 6.2, 0x22d3ee, { opacity: 0.72 });
      b.box(0, 0, -2.8, 13.0, 0.9, 5.2, 0xfef3c7); // Ivory crescent sand shore!
      // Swaying leaning coconut palms & teak bungalow
      for (const px of [-4.4, -1.8, 2.4, 4.6]) {
        b.box(px, 0.9, -2.2, 0.45, 3.6, 0.45, 0x92400e);
        b.box(px + 0.3, 4.5, -1.8, 2.4, 0.85, 2.4, 0x16a34a);
      }
      b.box(0.2, 0.9, -3.4, 2.6, 1.6, 2.0, 0x78350f);
      b.box(0.2, 2.5, -3.4, 3.0, 0.75, 2.4, 0xd97706);
      // Bright blue wooden Rakhine fishing boats!
      for (const bx of [-2.6, 2.4]) {
        b.box(bx, 0.6, 2.6, 3.0, 0.6, 1.0, 0x2563eb);
        b.box(bx, 1.2, 2.6, 1.2, 0.45, 0.7, 0xf8fafc);
      }
      return true;
    }

    // ==========================================
    // ZIMBABWE (7)
    // ==========================================
    case 'victoriafalls': {
      // Black basalt canyon rim & roaring Zambezi River above
      b.box(0, 0, -2.4, 13.0, 5.6, 6.4, 0x334155);
      b.box(0, 5.6, -2.8, 12.6, 0.4, 5.4, 0x0284c7); // Wide Zambezi river approach
      // Roaring white 108 m curtain plunging into the basalt chasm!
      b.box(0, 0.6, 1.0, 12.2, 5.2, 0.95, 0xe0f2fe);
      b.box(0, 0.6, 1.55, 11.4, 4.8, 0.45, 0xf8fafc);
      b.box(0, 0, 3.6, 13.0, 0.75, 4.4, 0x0ea5e9); // Boiling gorge water below
      // Lush mist rainforest edge & sunlit rainbow arch!
      for (const tx of [-4.8, -2.4, 2.4, 4.8]) {
        b.box(tx, 0.75, 4.8, 1.6, 2.0, 1.6, 0x15803d);
      }
      b.box(0, 6.4, 2.2, 7.6, 0.4, 0.3, 0xef4444);
      b.box(0, 6.0, 2.2, 6.8, 0.35, 0.3, 0xfacc15);
      b.box(0, 5.65, 2.2, 6.0, 0.35, 0.3, 0x22c55e);
      return true;
    }

    case 'greatzimbabwe': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d); // Masvingo green savanna
      // Sweeping curved mortarless granite Great Enclosure walls!
      b.box(0, 0.65, -3.6, 9.6, 3.8, 1.2, 0xa8a29e);
      b.box(0, 0.65, 3.6, 9.6, 3.4, 1.2, 0xa8a29e);
      b.box(-4.4, 0.65, 0, 1.2, 3.8, 7.8, 0x94a3b8);
      b.box(4.4, 0.65, 0, 1.2, 3.8, 7.8, 0x94a3b8);
      b.box(0, 4.45, -3.6, 9.6, 0.4, 1.3, 0xd6d3d1); // chevron stone frieze
      // Iconic 10 m solid dry-stone Conical Tower inside!
      for (let i = 0; i < 6; i++) {
        b.box(1.4, 0.65 + i * 1.15, -0.6, 2.6 - i * 0.28, 1.2, 2.6 - i * 0.28, i % 2 === 0 ? 0xa8a29e : 0xcbd5e1);
      }
      // Carved golden-soapstone Zimbabwe Bird monolith!
      b.box(-2.0, 0.65, 0.4, 0.75, 2.8, 0.75, 0xeab308);
      return true;
    }

    case 'matoborocks': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x84cc16); // Savanna woodland
      // Giant granite whaleback kopje base!
      b.box(0, 0.65, -0.6, 9.8, 2.4, 7.6, 0x78716c);
      // Gravity-defying Mother & Child Balancing Boulders!
      b.box(-1.6, 3.05, -0.6, 4.0, 2.6, 3.6, 0xa8a29e);
      b.box(-1.4, 5.65, -0.6, 2.8, 2.2, 2.6, 0x94a3b8);
      b.box(-1.2, 7.85, -0.6, 1.8, 1.4, 1.8, 0xd6d3d1); // precariously perched top boulder!
      b.box(2.8, 3.05, -1.4, 2.6, 2.8, 2.4, 0x94a3b8);
      // Grazing White Rhino in foreground valley!
      b.box(2.4, 0.65, 3.6, 2.4, 1.4, 1.2, 0x64748b);
      b.box(3.8, 1.5, 3.6, 0.35, 0.85, 0.35, 0xe2e8f0); // iconic white rhino horn!
      return true;
    }

    case 'hwangeelephants': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706); // Warm Kalahari golden sand
      b.box(1.4, 0.6, 2.2, 6.8, 0.22, 4.6, 0x0ea5e9); // Pumped safari waterhole!
      // Flat-topped golden umbrella acacia tree
      b.box(-4.2, 0.65, -2.6, 0.75, 4.2, 0.75, 0x78350f);
      b.box(-4.2, 4.85, -2.6, 5.2, 1.0, 4.4, 0x15803d);
      // Herd of African tuskers gathering at the waterhole!
      for (const [ex, ez, scale] of [[-1.6, 0.4, 1.0], [2.4, -1.6, 1.15], [4.0, 1.8, 0.72]]) {
        b.box(ex, 0.65, ez, 2.2 * scale, 2.0 * scale, 1.3 * scale, 0x64748b);
        b.box(ex + 1.2 * scale, 1.1 * scale, ez, 0.45 * scale, 1.4 * scale, 0.45 * scale, 0x475569); // trunk
        b.box(ex + 1.45 * scale, 1.4 * scale, ez - 0.35 * scale, 0.9 * scale, 0.22, 0.22, 0xf8fafc); // ivory tusk!
      }
      return true;
    }

    case 'lakekariba': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xf97316); // Fiery Kariba sunset waters!
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0xfb923c, { opacity: 0.78 });
      // Double-decker safari houseboat cruising calmly!
      b.box(-2.2, 0.65, 1.4, 5.4, 1.2, 2.6, 0xf8fafc);
      b.box(-2.2, 1.85, 1.4, 4.2, 1.2, 2.2, 0x0f172a);
      b.box(-2.2, 3.05, 1.4, 4.6, 0.35, 2.4, 0xfacc15); // sunny upper lounge deck
      // Sculptural petrified drowned mopane tree skeletons!
      for (const [tx, tz, th] of [[3.2, -2.2, 5.6], [4.6, 1.2, 4.4], [-4.2, -3.4, 4.8]]) {
        b.box(tx, 0.6, tz, 0.55, th, 0.55, 0x44403c);
        b.box(tx - 0.6, 0.6 + th * 0.65, tz, 1.4, 0.3, 0.3, 0x44403c);
        b.box(tx + 0.5, 0.6 + th * 0.8, tz, 1.2, 0.28, 0.28, 0x57534e);
      }
      return true;
    }

    case 'manapools': {
      b.box(0, 0, 2.6, 13.0, 0.6, 6.6, 0x0284c7); // Braided Zambezi channel
      b.box(0, 0, -2.6, 13.0, 0.85, 5.6, 0x65a30d); // Floodplain ana-tree terrace
      // Cathedral Winterthorn (Ana) tree with broad golden-green canopy!
      b.box(-2.4, 0.85, -2.2, 0.9, 5.4, 0.9, 0x78350f);
      b.box(-2.4, 6.25, -2.2, 6.2, 1.4, 5.0, 0x15803d);
      // Famous Mana Pools Bull Elephant standing upright on hind legs to pluck pods!
      b.box(0.6, 0.85, -1.6, 1.6, 3.6, 1.5, 0x64748b); // upright torso!
      b.box(0.2, 4.45, -1.8, 0.55, 1.8, 0.55, 0x475569); // trunk reaching canopy!
      // Silent safari dugout canoe gliding past
      b.box(2.4, 0.65, 3.2, 3.8, 0.55, 1.0, 0xb45309);
      return true;
    }

    case 'nyangafalls': {
      // High misty granite cliff escarpment of Eastern Highlands
      b.box(0, 0, -2.8, 13.0, 7.6, 5.2, 0x15803d);
      b.box(0, 0, 0.4, 12.6, 7.0, 1.6, 0x475569); // sheer cliff face
      // 762 m twin white ribbon cascade plunging into emerald Honde Valley!
      b.box(-0.6, 0.6, 1.4, 1.8, 7.0, 0.65, 0xe0f2fe);
      b.box(1.4, 0.6, 1.4, 1.1, 7.0, 0.55, 0xf8fafc);
      b.box(0, 0, 3.6, 13.0, 0.7, 4.4, 0x166534);
      b.box(0.4, 0.7, 2.4, 4.2, 0.3, 2.4, 0x38bdf8); // plunge mist basin
      // Thrilling Mtarazi suspension Skybridge slung across the gorge!
      b.box(0, 7.8, 2.0, 11.4, 0.35, 0.9, 0xf59e0b);
      b.box(-5.4, 7.6, 2.0, 0.5, 1.6, 0.5, 0x94a3b8);
      b.box(5.4, 7.6, 2.0, 0.5, 1.6, 0.5, 0x94a3b8);
      return true;
    }

    // ==========================================
    // RWANDA (7)
    // ==========================================
    case 'rwandagorillas': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Misty bamboo slopes
      // Towering misty Virunga Volcano cone behind!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.65 + i * 1.35, -3.2, 10.6 - i * 1.45, 1.4, 4.8 - i * 0.6, i >= 4 ? 0xe2e8f0 : 0x166534);
      }
      // Tall green bamboo shoots framing the clearing
      for (const [bx, bz] of [[-4.6, 1.8], [-3.8, 3.0], [4.4, 1.6], [3.6, 3.2]]) {
        b.box(bx, 0.65, bz, 0.42, 4.6, 0.42, 0x4ade80);
      }
      // Iconic Mountain Silverback Gorilla resting in the bamboo clearing!
      b.box(0, 0.65, 2.0, 2.8, 2.4, 2.2, 0x1e293b); // muscular dark body
      b.box(0, 1.65, 1.6, 2.2, 1.3, 1.4, 0xcbd5e1); // unmistakable silver saddle back!
      b.box(0, 3.05, 2.4, 1.5, 1.3, 1.4, 0x0f172a); // noble head
      return true;
    }

    case 'lakekivu': {
      b.box(0, 0, 2.2, 13.0, 0.6, 7.6, 0x0284c7); // Shimmering rift lake
      b.box(0, 0.6, 2.4, 11.6, 0.16, 6.2, 0x38bdf8, { opacity: 0.72 });
      // Terraced Rwandan emerald coffee hills plunging into the bay!
      for (let i = 0; i < 4; i++) {
        b.box(-1.6, 0.6 + i * 1.3, -3.2 - i * 0.35, 11.8 - i * 1.6, 1.35, 4.6 - i * 0.7, i % 2 === 0 ? 0x15803d : 0x22c55e);
      }
      // Lush emerald Napoleon Island & singing-fishermen wooden trimarans!
      b.box(3.8, 0.6, 0.6, 3.2, 1.8, 2.8, 0x16a34a);
      b.box(-2.0, 0.65, 3.2, 3.6, 0.5, 1.8, 0x92400e); // wooden triple-hull trimaran!
      b.box(-2.0, 1.15, 3.2, 0.25, 2.2, 0.25, 0xf8fafc);
      return true;
    }

    case 'nyungwecanopy': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d); // Deep montane ravine
      // Giant emerald mahogany rainforest trees rising on both slopes!
      for (const [tx, tz, th] of [[-4.4, -1.6, 6.4], [-3.8, 2.4, 5.4], [4.4, -1.4, 6.6], [3.8, 2.6, 5.6], [0, -3.4, 6.0]]) {
        b.box(tx, 0.65, tz, 0.85, th, 0.85, 0x78350f);
        b.box(tx, 0.65 + th, tz, 3.4, 1.8, 3.2, 0x15803d);
      }
      // 70 m-high suspended Nyungwe aluminum Canopy Walkway threading treetops!
      b.box(0, 5.6, 0.6, 10.6, 0.38, 1.2, 0xcbd5e1);
      b.box(0, 6.4, 0.05, 10.6, 0.22, 0.14, 0x94a3b8);
      b.box(0, 6.4, 1.15, 10.6, 0.22, 0.14, 0x94a3b8);
      return true;
    }

    case 'kigalidome': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Spotless green Kigali hills
      b.box(0, 0.65, 0, 10.6, 0.5, 9.6, 0xe2e8f0); // Circular plaza
      // Iconic glowing translucent Beehive-Spiral Convention Dome!
      const colors = [0x3b82f6, 0x06b6d4, 0xfacc15, 0x22c55e, 0x38bdf8];
      for (let i = 0; i < 5; i++) {
        b.box(0, 1.15 + i * 1.35, 0, 7.6 - i * 1.2, 1.35, 7.6 - i * 1.2, colors[i], {
          opacity: 0.88,
          emissive: colors[i],
        });
      }
      b.box(0, 7.9, 0, 1.6, 0.85, 1.6, 0xfef08a, { emissive: 0xfacc15 });
      return true;
    }

    case 'akagerasafari': {
      b.box(0, 0, 2.6, 13.0, 0.6, 6.6, 0x0284c7); // Lake Ihema waters
      b.box(0, 0, -2.4, 13.0, 0.8, 6.0, 0xca8a04); // Golden acacia savanna hills
      // Flat-topped acacia tree
      b.box(-3.8, 0.8, -2.4, 0.65, 3.8, 0.65, 0x78350f);
      b.box(-3.8, 4.6, -2.4, 4.4, 0.9, 3.8, 0x15803d);
      // Tall graceful Giraffe browsing beside the lake!
      b.box(0.6, 0.8, -1.6, 1.4, 1.8, 0.9, 0xf59e0b);
      b.box(1.0, 2.6, -1.6, 0.55, 2.8, 0.55, 0xfbbf24); // long giraffe neck!
      b.box(1.3, 5.1, -1.6, 0.9, 0.65, 0.55, 0xd97706);
      // Hippo pod & safari boat in Lake Ihema!
      b.box(-2.0, 0.65, 2.8, 3.0, 0.55, 1.2, 0xf8fafc);
      b.box(3.2, 0.6, 3.0, 1.4, 0.75, 1.0, 0x475569); // surfacing hippo
      return true;
    }

    case 'nyanzapalace': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4ade80); // Royal hillside courtyard
      b.box(0, 0.65, 0, 9.6, 0.25, 8.6, 0xd6cfc2);
      // Exquisite woven-reed Beehive Royal Residence (zero nails!)
      for (let i = 0; i < 6; i++) {
        b.box(-1.6, 0.9 + i * 1.05, -0.6, 6.4 - i * 0.9, 1.1, 6.4 - i * 0.9, i % 2 === 0 ? 0xa16207 : 0xca8a04);
      }
      b.box(-1.6, 0.9, 2.8, 1.8, 2.0, 0.6, 0x451a03); // arched woven entrance
      // Majestic long-horned Royal Inyambo Cow!
      b.box(3.4, 0.9, 2.0, 2.2, 1.35, 1.0, 0x7c2d12);
      b.box(4.6, 2.1, 2.0, 0.3, 1.35, 2.4, 0xf8fafc); // iconic sweeping lyre-shaped white horns!
      return true;
    }

    case 'mountbisoke': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534); // Virunga rainforest base
      // Symmetrical dormant volcano cone with hollowed emerald crater lake on top!
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.65 + i * 1.15, 0, 11.2 - i * 1.1, 1.2, 10.2 - i * 1.0, i % 2 === 0 ? 0x15803d : 0x16a34a);
      }
      // Raised circular caldera rim around glassy turquoise-emerald summit lake!
      b.box(0, 6.3, 0, 5.2, 0.28, 4.6, 0x10b981);
      b.box(0, 6.4, -2.5, 6.4, 0.9, 0.9, 0x14532d);
      b.box(0, 6.4, 2.5, 6.4, 0.9, 0.9, 0x14532d);
      b.box(-3.0, 6.4, 0, 0.9, 0.9, 5.8, 0x14532d);
      b.box(3.0, 6.4, 0, 0.9, 0.9, 5.8, 0x14532d);
      return true;
    }

    // ==========================================
    // UGANDA (7)
    // ==========================================
    case 'murchisonfalls': {
      // Sheer split basalt cliff squeezing the Victoria Nile to a 7 m cleft!
      b.box(-3.8, 0, -2.0, 5.4, 6.4, 6.8, 0x57534e);
      b.box(3.8, 0, -2.0, 5.4, 6.4, 6.8, 0x57534e);
      b.box(0, 5.8, -3.2, 3.2, 0.8, 4.6, 0x0284c7); // Rushing Nile approach
      // Explosive narrow jet plunging 43 m into Devil's Cauldron!
      b.box(0, 0.6, 0.6, 2.0, 5.8, 1.4, 0xe0f2fe);
      b.box(0, 0, 3.4, 13.0, 0.7, 4.8, 0x0ea5e9);
      b.box(0, 0.7, 1.8, 4.6, 0.6, 2.2, 0xf8fafc, { opacity: 0.85 }); // boiling cauldron foam!
      // Nile Safari launch cruising toward the mist
      b.box(3.4, 0.7, 3.8, 3.2, 0.8, 1.2, 0xf8fafc);
      return true;
    }

    case 'bwindigorillas': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d); // Dense primordial jungle floor
      // Layered steep terraced emerald ridges of Bwindi!
      for (let i = 0; i < 4; i++) {
        b.box(0, 0.65 + i * 1.45, -3.0 - i * 0.4, 12.6 - i * 1.4, 1.5, 4.8 - i * 0.6, i % 2 === 0 ? 0x166534 : 0x15803d);
      }
      // Misty cloud ribbons drifting through giant fern canopy
      b.box(-3.2, 4.8, -2.2, 4.4, 0.6, 2.2, 0xf8fafc, { opacity: 0.65 });
      // Mountain Gorilla silverback & baby in emerald fern clearing!
      b.box(-1.2, 0.65, 2.4, 2.6, 2.2, 2.0, 0x1e293b);
      b.box(-1.2, 1.55, 2.0, 2.0, 1.1, 1.2, 0xcbd5e1);
      b.box(1.8, 0.65, 2.8, 1.3, 1.2, 1.1, 0x0f172a); // young gorilla!
      return true;
    }

    case 'jinjanile': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Birthplace of the White Nile!
      b.box(-5.4, 0, 0, 2.2, 1.4, 11.8, 0x15803d); // Lush eastern bank
      b.box(5.4, 0, 0, 2.2, 1.4, 11.8, 0x15803d); // Lush western bank
      // Iconic sleek Source of the Nile cable-stayed Bridge!
      b.box(0, 2.8, -1.2, 12.6, 0.45, 1.8, 0xe2e8f0);
      b.box(-1.8, 0.6, -1.2, 0.65, 6.8, 0.65, 0xf8fafc); // white tower pylon
      b.box(1.8, 0.6, -1.2, 0.65, 6.8, 0.65, 0xf8fafc);
      b.box(0, 6.8, -1.2, 4.2, 0.4, 0.5, 0x38bdf8, { emissive: 0x0284c7 });
      // Whitewater rafting boat riding foamy Nile rapids!
      b.box(0, 0.65, 3.0, 2.6, 0.55, 1.4, 0xf59e0b);
      b.box(-1.4, 0.65, 2.4, 1.4, 0.25, 1.4, 0xf8fafc); // whitewater foam!
      return true;
    }

    case 'kazingachannel': {
      b.box(0, 0, 2.2, 13.0, 0.6, 7.6, 0x0284c7); // 32 km Kazinga hippo channel
      b.box(0, 0, -2.8, 13.0, 0.85, 5.2, 0x84cc16); // Ishasha savanna shore
      // Wide-limbed Sycamore Fig Tree with famous Tree-Climbing Lion lounging high!
      b.box(-2.4, 0.85, -2.6, 1.0, 3.8, 1.0, 0x78350f);
      b.box(-2.4, 4.65, -2.6, 6.4, 1.2, 4.6, 0x15803d);
      b.box(-1.2, 5.85, -2.2, 2.0, 0.9, 0.9, 0xf59e0b); // lounging tree-climbing lion!
      b.box(-0.1, 5.85, -2.2, 0.85, 0.95, 0.95, 0xb45309); // lion mane
      // Hippo pod & safari cruiser in channel!
      b.box(2.4, 0.65, 2.6, 3.4, 0.7, 1.3, 0xf8fafc);
      for (const hx of [-3.4, -1.2]) {
        b.box(hx, 0.6, 2.8, 1.5, 0.75, 1.1, 0x475569);
      }
      return true;
    }

    case 'rwenzori': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534); // Mossy giant heather moorland
      // Equatorial 5,109 m Margherita Peak glacier crown!
      for (let i = 0; i < 7; i++) {
        b.box(0, 0.65 + i * 1.3, -1.6, 9.6 - i * 1.22, 1.35, 6.8 - i * 0.82, i >= 4 ? 0xf8fafc : i >= 3 ? 0xbae6fd : 0x475569);
      }
      // Surreal Afro-alpine Giant Lobelia spires & glacial tarn!
      b.box(0, 0.65, 3.4, 4.6, 0.25, 2.8, 0x38bdf8);
      for (const [lx, lz] of [[-4.2, 2.4], [-3.2, 3.6], [3.8, 2.6], [4.6, 1.4]]) {
        b.box(lx, 0.65, lz, 0.65, 2.6, 0.65, 0x22c55e);
        b.box(lx, 3.25, lz, 0.45, 0.9, 0.45, 0x4ade80);
      }
      return true;
    }

    case 'bunyonyi': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1d4ed8); // Deep blue highland lake
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x3b82f6, { opacity: 0.72 });
      // Sculpted terraced emerald islands dotting the mirror waters!
      const islets: [number, number, number, number][] = [
        [-3.4, -2.4, 3.6, 2.6], [2.4, -2.8, 4.2, 3.2], [-0.4, 0.4, 3.0, 2.2], [4.0, 2.2, 2.6, 1.8],
      ];
      for (const [ix, iz, iw, ih] of islets) {
        b.box(ix, 0.6, iz, iw, ih * 0.55, iw * 0.85, 0x15803d);
        b.box(ix, 0.6 + ih * 0.55, iz, iw * 0.65, ih * 0.45, iw * 0.55, 0x22c55e);
      }
      // Hand-carved wooden dugout canoe gliding quietly!
      b.box(-2.4, 0.65, 3.4, 3.4, 0.45, 0.85, 0x78350f);
      return true;
    }

    case 'sipifalls': {
      // Three-tiered Mount Elgon emerald cliffside!
      b.box(0, 0, -3.2, 13.0, 7.4, 4.8, 0x15803d);
      b.box(0, 0, -0.4, 12.6, 4.2, 2.2, 0x475569);
      // 100 m main veil + flanking triple cascades!
      b.box(0, 0.6, 0.9, 2.0, 6.8, 0.6, 0xe0f2fe);
      b.box(-3.6, 0.6, 0.9, 1.2, 4.2, 0.55, 0xf8fafc);
      b.box(3.8, 0.6, 0.9, 1.1, 5.2, 0.55, 0xf8fafc);
      // Lush Arabica coffee basin & turquoise pool below
      b.box(0, 0, 3.2, 13.0, 0.7, 5.2, 0x16a34a);
      b.box(0, 0.7, 2.6, 5.2, 0.25, 2.6, 0x38bdf8);
      return true;
    }

    // ==========================================
    // URUGUAY (7)
    // ==========================================
    case 'lamano': {
      b.box(0, 0, 3.6, 13.0, 0.55, 4.6, 0x06b6d4); // Playa Brava Atlantic surf
      b.box(0, 0, -1.6, 13.0, 0.95, 7.6, 0xfef3c7); // Golden Punta del Este beach!
      // Five unmistakable colossal sculpted stone fingers thrusting from the sand!
      const fingers: [number, number, number, number][] = [
        [-4.0, -0.4, 1.1, 3.2], // thumb
        [-2.0, -1.4, 1.2, 5.4], // index
        [0.0, -1.8, 1.3, 6.2],  // middle
        [2.0, -1.4, 1.2, 5.2],  // ring
        [3.8, -0.6, 1.0, 3.8],  // pinky
      ];
      for (const [fx, fz, fw, fh] of fingers) {
        b.box(fx, 0.95, fz, fw, fh, 1.35, 0xd6d3d1);
        b.box(fx, 0.95 + fh, fz, fw * 0.85, 0.55, 1.1, 0xe7e5e4); // rounded sculpted fingertip!
        b.box(fx, 0.95 + fh - 0.8, fz + 0.65, fw * 0.65, 0.75, 0.14, 0xf5f5f4); // fingernail detail
      }
      return true;
    }

    case 'coloniauruguay': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8); // Cobblestone Calle de los Suspiros
      // 17th-century stone convent ruin base & soaring 1857 White Lighthouse!
      b.box(0, 0.65, -1.6, 4.4, 2.4, 4.2, 0x78716c);
      b.box(0, 3.05, -1.6, 2.2, 5.6, 2.2, 0xf8fafc);
      b.box(0, 8.65, -1.6, 1.5, 1.3, 1.5, 0xfef08a, { emissive: 0xfacc15 }); // lantern room!
      b.box(0, 9.95, -1.6, 1.8, 0.75, 1.8, 0xef4444);
      // Pastel colonial stucco cottages with terracotta roofs & bougainvillea!
      for (const [hx, hz, hc] of [[-4.0, 2.0, 0xfef08a], [4.0, 2.2, 0xfecaca]]) {
        b.box(hx, 0.65, hz, 3.0, 2.2, 2.8, hc);
        b.box(hx, 2.85, hz, 3.3, 0.7, 3.1, 0xc2410c);
      }
      b.box(-2.2, 1.4, 3.4, 1.2, 1.2, 0.6, 0xec4899); // bright pink bougainvillea!
      return true;
    }

    case 'montevideo': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8); // Plaza Independencia
      b.box(0, 0.65, 4.4, 12.6, 0.2, 2.4, 0x0284c7); // Waterfront Rambla glimpse
      // Iconic 1928 Art Deco-Gothic Palacio Salvo!
      b.box(0, 0.65, -0.6, 7.6, 3.8, 5.6, 0xd6c3a1);
      b.box(0, 4.45, -0.6, 5.2, 3.0, 4.2, 0xe7d3b0);
      b.box(0, 7.45, -0.6, 2.8, 2.4, 2.8, 0xf5ecd8);
      b.box(0, 9.85, -0.6, 1.4, 1.4, 1.4, 0x0d9488); // patina dome spire!
      // Corner fairytale turrets!
      for (const cx of [-3.4, 3.4]) {
        b.box(cx, 4.45, 1.8, 1.1, 1.8, 1.1, 0x0d9488);
      }
      return true;
    }

    case 'casapueblo': {
      b.box(0, 0, 3.4, 13.0, 0.55, 5.0, 0x0284c7); // Deep Atlantic surf
      b.box(0, 0, -1.8, 13.0, 2.2, 7.0, 0x78716c); // Punta Ballena rocky cliff
      // Hand-sculpted Mediterranean white stucco Casapueblo terraces!
      for (let tier = 0; tier < 4; tier++) {
        b.box(0, 2.2 + tier * 1.45, 0.2 - tier * 1.1, 9.6 - tier * 1.8, 1.5, 3.2, 0xf8fafc);
        for (const wx of [-2.4, 0, 2.4]) {
          if (Math.abs(wx) < 4.5 - tier * 0.9) {
            b.box(wx, 2.6 + tier * 1.45, 1.85 - tier * 1.1, 0.85, 0.85, 0.14, 0x0284c7); // blue ocean windows
          }
        }
      }
      // Organic round hornero-nest domes crowning the top!
      for (const dx of [-1.6, 1.4]) {
        b.box(dx, 8.0, -3.0, 2.0, 1.6, 2.0, 0xf8fafc);
      }
      return true;
    }

    case 'cabopolonio': {
      b.box(0, 0, 3.2, 13.0, 0.55, 5.4, 0x0284c7); // Wild Atlantic waves
      b.box(0, 0, -2.0, 13.0, 1.1, 6.6, 0xfde68a); // Shifting Rocha golden sand dunes!
      // Classic 1881 Cabo Polonio striped Lighthouse!
      b.box(0, 1.1, -1.4, 2.6, 1.6, 2.6, 0xf8fafc);
      b.box(0, 2.7, -1.4, 1.6, 2.2, 1.6, 0xf8fafc);
      b.box(0, 4.9, -1.4, 1.6, 1.4, 1.6, 0x1e293b); // bold dark band!
      b.box(0, 6.3, -1.4, 1.6, 2.0, 1.6, 0xf8fafc);
      b.box(0, 8.3, -1.4, 1.2, 1.1, 1.2, 0xfacc15, { emissive: 0xd97706 });
      // Colorful off-grid shacks & basking sea lions on rocks!
      b.box(-4.2, 1.1, -0.4, 2.2, 1.5, 2.0, 0x38bdf8);
      b.box(4.2, 1.1, -0.6, 2.2, 1.5, 2.0, 0xf43f5e);
      for (const sx of [-2.0, 2.2]) {
        b.box(sx, 0.65, 2.4, 1.4, 0.7, 0.9, 0x57534e); // sunbathing sea lions!
      }
      return true;
    }

    case 'joseignacio': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0ea5e9); // Atlantic coastal waters
      b.box(0, 0.55, 0, 7.6, 0.9, 9.4, 0xfef3c7); // Narrow rocky & sandy peninsula
      // 1877 José Ignacio Peninsula Lighthouse!
      b.box(0, 1.45, -2.2, 2.2, 2.6, 2.2, 0xf8fafc);
      b.box(0, 4.05, -2.2, 1.8, 2.2, 1.8, 0xef4444);
      b.box(0, 6.25, -2.2, 1.5, 2.0, 1.5, 0xf8fafc);
      b.box(0, 8.25, -2.2, 1.2, 1.1, 1.2, 0xfacc15, { emissive: 0xd97706 });
      // Chic wooden driftwood surf deck & white parasols!
      b.box(-1.6, 1.45, 2.2, 3.8, 0.55, 2.8, 0x92400e);
      b.box(-1.6, 2.0, 2.2, 1.6, 1.2, 1.6, 0xf8fafc);
      return true;
    }

    case 'garzonvines': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d); // Rolling Garzón granite hills
      // Parallel lush Tannat vineyard rows!
      for (let r = -4.2; r <= 4.2; r += 1.6) {
        b.box(r, 0.65, 2.6, 0.65, 0.85, 5.2, 0x15803d);
        b.box(r, 1.5, 2.6, 0.3, 0.25, 4.8, 0x881337); // deep purple Tannat grapes!
      }
      // Sleek tiered modern stone Bodega Garzón architectural estate!
      b.box(0, 0.65, -2.6, 9.6, 2.4, 4.2, 0x78716c);
      b.box(0, 3.05, -2.6, 10.2, 0.5, 4.6, 0x1e293b); // sleek modern overhang roof
      b.box(0, 1.4, -0.45, 6.4, 1.2, 0.2, 0x38bdf8); // panoramic tasting-room glass!
      return true;
    }

    // ==========================================
    // BELIZE (7)
    // ==========================================
    case 'belizebluehole': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Glowing Lighthouse Reef atoll!
      b.box(0, 0.55, 0, 10.6, 0.25, 9.8, 0x22d3ee); // Shallow aquamarine coral ring!
      // Almost perfect circular 318 m midnight-sapphire Great Blue Hole!
      b.box(0, 0.8, 0, 6.4, 0.14, 6.4, 0x1d4ed8);
      b.box(0, 0.94, 0, 4.8, 0.14, 4.8, 0x1e3a8a); // deep 124 m sapphire abyss!
      b.box(0, 1.08, 0, 3.2, 0.14, 3.2, 0x0f172a);
      // Reef dive boat & tiny scenic seaplane flying overhead!
      b.box(4.2, 0.85, 3.2, 2.2, 0.55, 0.95, 0xf8fafc);
      b.box(-2.4, 5.6, -1.4, 2.8, 0.35, 0.75, 0xef4444); // scenic coral plane wings
      b.box(-2.4, 5.6, -1.4, 0.75, 0.55, 2.4, 0xf8fafc);
      return true;
    }

    case 'caracolmaya': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Emerald Chiquibul Rainforest
      // Towering 43 m Caana ("Sky Palace") Classic Maya stepped pyramid!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.65 + i * 1.05, -0.4, 9.8 - i * 1.15, 1.08, 8.4 - i * 0.95, i % 2 === 0 ? 0xd6d3d1 : 0xa8a29e);
      }
      b.box(0, 0.65, 3.0, 2.4, 6.2, 2.0, 0xe7e5e4); // grand central limestone stairs
      // Iconic triple temple shrines crowning the summit!
      for (const tx of [-1.8, 0, 1.8]) {
        b.box(tx, 6.95, -0.4, 1.3, 1.8, 1.4, 0xe7e5e4);
      }
      // Surrounding emerald jungle trees
      for (const [jx, jz] of [[-5.2, 3.8], [5.2, 3.6], [-5.2, -4.0], [5.2, -3.8]]) {
        b.box(jx, 0.65, jz, 1.8, 2.8, 1.8, 0x166534);
      }
      return true;
    }

    case 'ambergriscaye': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Belize Barrier Reef crystal flats
      b.box(0, 0.55, 0, 11.8, 0.16, 10.6, 0x22d3ee, { opacity: 0.72 });
      b.box(0, 0.55, -4.4, 12.6, 0.65, 2.8, 0xfef3c7); // San Pedro white beach
      // Thatched palapa overwater pier stretching into turquoise water!
      b.box(-1.6, 0.95, -0.6, 1.6, 0.35, 6.2, 0x92400e);
      b.box(-1.6, 1.3, 2.2, 2.8, 1.8, 2.8, 0x78350f);
      b.box(-1.6, 3.1, 2.2, 3.4, 1.1, 3.4, 0xd97706); // iconic thatched palapa roof!
      // White catamaran & swimming nurse shark silhouette in Hol Chan!
      b.box(3.4, 0.65, 1.4, 2.2, 0.55, 3.4, 0xf8fafc);
      b.box(3.4, 1.2, 1.4, 0.25, 3.4, 1.6, 0xf8fafc);
      b.box(1.8, 0.65, 4.0, 1.8, 0.35, 0.75, 0x475569); // gentle nurse shark!
      return true;
    }

    case 'cayecaulker': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x22d3ee); // Neon-cyan "The Split" channel!
      // North & South sandy island banks separated by The Split!
      b.box(-4.4, 0.55, 0, 4.2, 0.75, 10.4, 0xfef3c7);
      b.box(4.4, 0.55, 0, 4.2, 0.75, 10.4, 0xfef3c7);
      // Rainbow-painted Caribbean shacks & timber diving deck!
      b.box(-4.4, 1.3, -1.8, 2.6, 1.8, 2.6, 0xf43f5e);
      b.box(-4.4, 1.3, 2.2, 2.6, 1.8, 2.6, 0xfacc15);
      b.box(4.4, 1.3, -1.2, 2.6, 1.8, 2.6, 0x3b82f6);
      b.box(-1.8, 1.3, 0.2, 1.6, 0.35, 2.6, 0x92400e); // wooden diving deck over The Split!
      // Leaning coconut palms
      for (const [px, pz] of [[-4.8, -4.0], [4.6, 3.2]]) {
        b.box(px, 1.3, pz, 0.45, 3.4, 0.45, 0x78350f);
        b.box(px, 4.7, pz, 2.2, 0.85, 2.2, 0x16a34a);
      }
      return true;
    }

    case 'xunantunich': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Hilltop Cayo rainforest
      b.box(0, 0.65, 4.4, 12.6, 0.25, 2.2, 0x0d9488); // Emerald Mopan River!
      b.box(2.8, 0.9, 4.4, 2.0, 0.45, 1.2, 0x92400e); // hand-cranked ferry!
      // Towering 40 m El Castillo Maya Pyramid with carved stucco frieze!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.65 + i * 1.15, -1.0, 8.6 - i * 1.0, 1.18, 6.8 - i * 0.8, i % 2 === 0 ? 0xe7e5e4 : 0xd6d3d1);
      }
      b.box(0, 7.55, -1.0, 3.4, 1.9, 2.6, 0xf5f5f4); // summit roof comb & stucco Sun God frieze!
      b.box(0, 8.2, 0.35, 2.8, 0.75, 0.16, 0xf59e0b); // carved frieze highlight!
      return true;
    }

    case 'lamanai': {
      b.box(0, 0, 3.4, 13.0, 0.55, 5.0, 0x0d9488); // New River Lagoon
      b.box(0, 0, -1.8, 13.0, 0.75, 7.2, 0x166534); // Dense jungle clearing
      // Lamanai Mask Temple with monumental 4 m carved limestone ruler faces!
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.75 + i * 1.15, -2.0, 8.4 - i * 1.1, 1.18, 5.4 - i * 0.7, 0xd6d3d1);
      }
      // Twin colossal carved stone Maya ruler masks flanking the stairs!
      for (const mx of [-2.4, 2.4]) {
        b.box(mx, 1.8, 0.85, 1.6, 2.2, 0.6, 0xe7e5e4);
        b.box(mx, 2.8, 1.18, 1.1, 0.45, 0.14, 0x78716c); // carved eyes & headdress!
      }
      b.box(0, 0.75, 0.8, 2.0, 5.4, 1.2, 0xa8a29e);
      b.box(-2.4, 0.6, 3.8, 2.8, 0.5, 0.95, 0xf8fafc); // jungle river speedboat!
      return true;
    }

    case 'placencia': {
      b.box(0, 0, 2.6, 13.0, 0.55, 6.6, 0x06b6d4); // Caribbean turquoise bay
      b.box(0, 0, -2.4, 13.0, 0.85, 6.0, 0xfef3c7); // Golden Placencia sand spit
      // Guinness-record narrow painted village sidewalk & vibrant beach cottages!
      b.box(0, 0.85, -1.6, 12.6, 0.25, 1.4, 0xe2e8f0);
      const huts: [number, number][] = [[-4.0, 0xf97316], [-1.0, 0x22c55e], [2.2, 0xec4899], [4.6, 0x3b82f6]];
      for (const [hx, hc] of huts) {
        b.box(hx, 0.85, -3.6, 2.2, 1.8, 2.2, hc);
        b.box(hx, 2.65, -3.6, 2.5, 0.7, 2.5, 0xf8fafc);
      }
      // Offshore tiny coral sand cay with single palm!
      b.box(2.4, 0.55, 3.4, 3.0, 0.55, 2.4, 0xfef3c7);
      b.box(2.4, 1.1, 3.4, 0.4, 2.6, 0.4, 0x78350f);
      b.box(2.4, 3.7, 3.4, 2.0, 0.75, 2.0, 0x16a34a);
      return true;
    }

    // ==========================================
    // GREENLAND (7)
    // ==========================================
    case 'ilulissat': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0c4a6e); // Deep Arctic Disko Bay waters
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x0284c7, { opacity: 0.75 });
      // Colossal 100 m Cathedral Icebergs glowing ice-blue & crisp white!
      b.box(-2.2, 0.6, -1.4, 4.8, 5.4, 4.2, 0xf8fafc);
      b.box(-2.4, 6.0, -1.6, 3.0, 3.2, 2.8, 0xe0f2fe);
      b.box(-1.0, 2.4, 0.6, 2.2, 3.4, 1.4, 0x38bdf8); // vivid blue glacial crevasse!
      b.box(3.2, 0.6, -2.0, 3.8, 4.6, 3.6, 0xf1f5f9);
      b.box(3.4, 5.2, -2.0, 2.0, 2.4, 2.0, 0xbae6fd);
      // Floating brash ice & tiny crimson expedition boat for epic scale!
      b.box(2.2, 0.65, 3.6, 2.6, 0.7, 1.0, 0xef4444);
      b.box(2.2, 1.35, 3.6, 1.1, 0.65, 0.8, 0xf8fafc);
      return true;
    }

    case 'nuukhouses': {
      b.box(0, 0, 3.4, 13.0, 0.55, 5.0, 0x0369a1); // Nuuk Colonial Harbour fjord
      b.box(0, 0, -1.6, 13.0, 1.1, 7.2, 0x475569); // Granite coastal hills
      // Dramatic snow-striped Mount Sermitsiaq saddle peak behind!
      for (let i = 0; i < 6; i++) {
        b.box(0.6, 1.1 + i * 1.3, -3.6, 8.6 - i * 1.2, 1.35, 3.4 - i * 0.42, i % 2 === 0 ? 0xf8fafc : 0x334155);
      }
      // Iconic bold primary-color Nordic timber houses!
      const houses: [number, number, number][] = [
        [-4.2, 0.4, 0xef4444], [-1.6, 0.8, 0xfacc15], [1.2, 0.4, 0x2563eb], [3.8, 0.8, 0x16a34a],
      ];
      for (const [hx, hz, hc] of houses) {
        b.box(hx, 1.1, hz, 2.2, 1.9, 2.0, hc);
        b.box(hx, 3.0, hz, 2.5, 0.85, 2.3, 0x1e293b);
        b.box(hx, 1.7, hz + 1.04, 1.2, 0.65, 0.14, 0xfef08a, { emissive: 0xfacc15 }); // cozy glowing windows!
      }
      return true;
    }

    case 'scoresbysund': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0f172a); // Mirror-still super-fjord waters
      b.box(0, 0.6, 0, 11.8, 0.14, 10.6, 0x0369a1, { opacity: 0.72 });
      // Sheer 2,000 m snow-dusted basalt fjord walls on left & right!
      for (const side of [-4.6, 4.6]) {
        b.box(side, 0.6, -1.8, 3.6, 7.6, 8.4, 0x334155);
        b.box(side, 8.2, -1.8, 3.2, 1.2, 7.8, 0xf8fafc); // snow-capped table rim
      }
      // Towering white iceberg & Arctic red-sailed tall schooner!
      b.box(-0.8, 0.6, -2.6, 3.2, 4.6, 2.8, 0xe0f2fe);
      b.box(1.0, 0.65, 2.6, 3.2, 0.7, 1.1, 0x78350f);
      b.box(1.0, 1.35, 2.6, 0.22, 3.6, 0.22, 0xf8fafc);
      b.box(1.0, 2.6, 2.6, 1.8, 2.2, 0.22, 0xef4444); // vibrant red schooner sail!
      return true;
    }

    case 'kangerlussuaq': {
      b.box(0, 0, 2.2, 13.0, 0.7, 7.4, 0xb45309); // Golden Arctic tundra
      // Vertical 60 m sapphire-and-white Russell Glacier wall of the Greenland Ice Sheet!
      b.box(0, 0.7, -3.2, 13.0, 6.2, 4.8, 0xe0f2fe);
      b.box(0, 6.9, -3.6, 13.0, 1.2, 4.2, 0xf8fafc);
      for (const cx of [-3.6, 0, 3.6]) {
        b.box(cx, 1.8, -0.75, 1.4, 4.2, 0.25, 0x38bdf8); // glacial blue crevasses!
      }
      // Shaggy Ice Age Musk Oxen grazing on the tundra below!
      for (const [mx, mz] of [[-2.4, 2.6], [2.2, 3.2]]) {
        b.box(mx, 0.7, mz, 2.2, 1.4, 1.2, 0x451a03);
        b.box(mx + 1.1, 1.4, mz, 0.45, 0.55, 1.4, 0xfef3c7); // curved horns!
      }
      return true;
    }

    case 'diskobay': {
      b.box(0, 0, 1.8, 13.0, 0.6, 8.2, 0x0c4a6e); // Arctic Disko Bay
      b.box(0, 0, -3.4, 13.0, 1.2, 4.6, 0x1e293b); // Black volcanic sand beach
      // Flat-topped snow-dusted Disko basalt table mountain!
      b.box(-1.6, 1.2, -3.8, 8.8, 4.8, 3.6, 0x334155);
      b.box(-1.6, 6.0, -3.8, 8.2, 1.0, 3.2, 0xf8fafc);
      // Floating iceberg & giant breaching Humpback Whale fluke!
      b.box(-3.6, 0.6, 2.2, 3.2, 3.4, 2.8, 0xe0f2fe);
      b.box(2.0, 0.6, 2.4, 1.4, 2.8, 1.2, 0x1e293b); // tail stock
      b.box(2.0, 3.2, 2.4, 4.4, 1.1, 0.7, 0x0f172a); // dramatic humpback whale fluke!
      b.box(2.0, 3.1, 2.75, 3.8, 0.55, 0.14, 0xf8fafc); // white underside markings!
      return true;
    }

    case 'qaqortoq': {
      b.box(0, 0, 3.4, 13.0, 0.55, 5.0, 0x0284c7); // Serene South Greenland fjord
      b.box(0, 0, -1.6, 13.0, 0.9, 7.2, 0x22c55e); // Verdant green Viking meadow!
      // Intact 14th-century Hvalsey Norse granite church ruin!
      b.box(-2.8, 0.9, -1.4, 4.6, 3.2, 3.4, 0x94a3b8);
      b.box(-2.8, 4.1, -1.4, 3.2, 1.4, 3.4, 0x78716c); // classic gable stone walls!
      b.box(-2.8, 1.6, 0.35, 1.1, 1.8, 0.16, 0x1e293b); // historic arched doorway
      // Rainbow Qaqortoq timber harbor cottages!
      for (const [cx, cc] of [[2.2, 0xef4444], [4.4, 0xfacc15]]) {
        b.box(cx, 0.9, -0.4, 2.0, 1.8, 2.0, cc);
        b.box(cx, 2.7, -0.4, 2.3, 0.75, 2.3, 0x1e293b);
      }
      return true;
    }

    case 'tasiilaq': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xf1f5f9); // Snow-blanketed frozen harbor ice!
      // Jagged East Greenland snowy granite spires!
      for (const [px, ph] of [[-4.0, 6.2], [0, 7.4], [4.0, 6.4]]) {
        for (let i = 0; i < 5; i++) {
          b.box(px, 0.7 + i * (ph / 5), -3.4, 4.0 - i * 0.72, ph / 5 + 0.1, 3.4 - i * 0.6, i >= 2 ? 0xf8fafc : 0x334155);
        }
      }
      // Swirling neon-emerald Aurora Borealis ribbon overhead!
      b.box(-2.4, 8.6, -2.0, 5.4, 1.1, 0.6, 0x10b981, { opacity: 0.85, emissive: 0x059669 });
      b.box(2.2, 9.2, -1.4, 5.6, 1.2, 0.6, 0x34d399, { opacity: 0.85, emissive: 0x10b981 });
      // Traditional Greenlandic wooden dogsled & sled dog team!
      b.box(-2.0, 0.7, 2.8, 2.4, 0.85, 1.3, 0x92400e); // wooden sled
      for (const dx of [1.2, 2.8, 4.2]) {
        b.box(dx, 0.7, 2.8, 0.9, 0.8, 0.55, 0x475569); // hardy Greenlandic sled dogs!
      }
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
