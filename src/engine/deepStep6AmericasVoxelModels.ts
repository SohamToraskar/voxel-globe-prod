import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 6 — Costa Rica (+8), Ecuador (+8), Bolivia (+8) & Cuba (+8) = 32 models
export function buildDeepStep6AmericasVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇨🇷 COSTA RICA (+8)
    // ==========================================
    case 'cr6poasvolcano': {
      // Lush highland elfin cloud-forest volcano flanks encircling the vast Poás caldera
      b.box(0, 0, 0, 13.0, 0.85, 11.8, 0x166534);
      b.box(0, 0.85, 0, 11.8, 1.1, 10.6, 0x3f3f46);
      // Outer verdant dwarf cloud forest patches clinging to caldera slopes
      const shrubs: [number, number, number][] = [
        [-5.2, 4.0, 1.5], [5.2, 3.8, 1.6], [-5.4, -3.6, 1.8], [5.3, -3.8, 1.7], [0.0, 4.9, 1.2],
      ];
      for (const [sx, sz, sh] of shrubs) {
        b.box(sx, 1.9, sz, 2.2, sh, 1.8, 0x15803d);
        b.box(sx, 1.9 + sh, sz, 1.5, 0.45, 1.3, 0x22c55e);
      }
      // Dramatic layered ash-gray & sulfur-stained caldera rim walls
      b.box(0, 1.95, -4.0, 10.4, 2.8, 2.3, 0x52525b);
      b.box(0, 1.95, 4.0, 10.4, 1.7, 2.2, 0x52525b);
      b.box(-4.3, 1.95, 0, 2.3, 2.5, 6.2, 0x71717a);
      b.box(4.3, 1.95, 0, 2.3, 2.6, 6.2, 0x71717a);
      // Higher rugged northern sulfur-streaked crater rim crest
      b.box(-1.8, 4.75, -4.1, 5.2, 1.15, 1.6, 0x78716c);
      b.box(2.4, 4.75, -4.0, 3.8, 0.85, 1.5, 0xa8a29e);
      // Glowing hyper-acidic milky-turquoise Laguna Caliente crater lake!
      b.box(0, 1.95, 0, 6.4, 0.75, 5.8, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.45 });
      b.box(0, 2.7, 0.1, 5.2, 0.16, 4.6, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.55 });
      // Bright yellow sulfur-crusted fumarole dome jutting into the turquoise brine
      b.box(1.8, 2.7, -1.5, 1.9, 1.25, 1.7, 0x78716c);
      b.box(1.8, 3.95, -1.5, 1.3, 0.45, 1.2, 0xfacc15); // vibrant sulfur crust
      // Rising geothermal steam plumes drifting above the acid lake
      b.box(1.7, 4.5, -1.5, 1.1, 1.3, 1.1, 0xf8fafc, { opacity: 0.65 });
      b.box(1.2, 5.85, -1.8, 2.2, 1.05, 1.8, 0xf1f5f9, { opacity: 0.5 });
      b.box(-0.6, 3.4, 0.4, 1.8, 0.8, 1.6, 0xe0f2fe, { opacity: 0.45 });
      return true;
    }

    case 'cr6corcovadoosabeach': {
      // Untamed Osa Peninsula Pacific ocean & foaming rolling surf
      b.box(0, 0, 2.8, 13.0, 0.55, 6.2, 0x0284c7);
      b.box(0, 0.52, 3.6, 12.6, 0.14, 4.2, 0x0ea5e9, { opacity: 0.75 });
      b.box(0, 0.58, 1.8, 12.4, 0.18, 0.65, 0xf8fafc); // white foaming Pacific breaker line
      // Golden wild Corcovado beach berm meeting dense primary rainforest
      b.box(0, 0, -2.6, 13.0, 0.75, 5.8, 0xeab308);
      b.box(0, 0.75, -1.2, 12.6, 0.25, 3.4, 0xfde047);
      b.box(0, 0.75, -4.0, 13.0, 0.65, 3.8, 0x14532d);
      // Towering primary rainforest buttress ceiba & coastal almond trees
      const giants: [number, number, number][] = [
        [-4.2, -3.6, 4.8], [-1.0, -4.0, 5.6], [2.4, -3.8, 5.1], [4.9, -3.2, 4.2],
      ];
      for (const [tx, tz, th] of giants) {
        b.box(tx, 1.4, tz, 1.4, 1.2, 1.3, 0x78350f); // wide buttress roots
        b.box(tx, 2.6, tz, 0.85, th - 1.2, 0.85, 0x92400e); // massive trunk
        b.box(tx, 1.4 + th, tz, 3.6, 1.3, 3.2, 0x15803d); // dense upper canopy
        b.box(tx + 0.3, 2.7 + th, tz - 0.2, 2.4, 0.85, 2.2, 0x22c55e);
      }
      // Vivid Scarlet Macaws wheeling above the jungle treetops!
      const macaws: [number, number, number][] = [[-2.4, 7.6, -1.8], [1.2, 8.2, -2.4], [3.6, 7.0, -1.2]];
      for (const [mx, my, mz] of macaws) {
        b.box(mx, my, mz, 0.72, 0.24, 0.28, 0xdc2626); // bright scarlet body
        b.box(mx, my + 0.14, mz - 0.38, 0.28, 0.14, 0.55, 0xfacc15); // yellow wing bar
        b.box(mx, my + 0.14, mz + 0.38, 0.28, 0.14, 0.55, 0x2563eb); // royal blue wing tips
      }
      // Endangered Baird’s Tapir ambling peacefully along the tide-swept sand!
      b.box(1.4, 1.0, 0.45, 0.24, 0.55, 0.24, 0x44403c);
      b.box(2.3, 1.0, 0.45, 0.24, 0.55, 0.24, 0x44403c);
      b.box(1.85, 1.55, 0.45, 1.35, 0.72, 0.65, 0x57534e); // chunky dark-brown tapir body
      b.box(1.05, 1.65, 0.45, 0.48, 0.42, 0.44, 0x78716c); // flexible short snout/proboscis
      // Driftwood log resting on the golden sand
      b.box(-3.5, 1.0, 0.6, 2.4, 0.38, 0.45, 0xa8a29e);
      return true;
    }

    case 'cr6puertoviejoreef': {
      // Crystal Caribbean coral lagoon on the right/front & sandy shore on left/back
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0e7490);
      // Vibrant underwater living coral gardens peeking through clear turquoise water
      const corals: [number, number, number, number][] = [
        [2.6, 3.6, 0.85, 0xf43f5e], [4.4, 2.0, 0.95, 0xf59e0b], [0.6, 4.2, 0.8, 0xa855f7],
        [4.2, -0.8, 0.9, 0xec4899], [-1.8, 4.0, 0.75, 0x10b981], [2.4, 1.4, 0.7, 0xfacc15],
      ];
      for (const [cx, cz, ch, col] of corals) {
        b.box(cx, 0.5, cz, 1.15, ch, 1.05, col);
      }
      // Translucent shimmering Caribbean turquoise surface
      b.box(1.6, 0.5, 1.4, 9.6, 0.95, 8.8, 0x22d3ee, { opacity: 0.42 });
      // Warm Caribbean golden beach spit along the back-left shore
      b.box(-2.8, 0.5, -2.4, 7.4, 1.15, 6.8, 0xfde68a);
      b.box(-3.6, 1.65, -3.2, 5.6, 0.35, 5.0, 0x16a34a);
      // Vibrant Afro-Caribbean stilted wooden beach cabin painted lemon-yellow & turquoise!
      b.box(-3.6, 2.0, -3.2, 0.28, 0.85, 0.28, 0x78350f);
      b.box(-1.2, 2.0, -3.2, 0.28, 0.85, 0.28, 0x78350f);
      b.box(-3.6, 2.0, -1.2, 0.28, 0.85, 0.28, 0x78350f);
      b.box(-1.2, 2.0, -1.2, 0.28, 0.85, 0.28, 0x78350f);
      b.box(-2.4, 2.85, -2.2, 2.8, 1.9, 2.4, 0xfacc15); // sunny yellow clapboard walls
      b.box(-2.4, 3.25, -0.98, 0.95, 1.2, 0.14, 0x06b6d4); // bright turquoise door/shutters
      b.box(-2.4, 4.75, -2.2, 3.3, 0.45, 2.9, 0xdc2626); // cheerful red corrugated roof
      b.box(-2.4, 5.2, -2.2, 2.1, 0.4, 1.9, 0xb91c1c);
      // Leaning curved coconut palms arching over the turquoise surf
      const palms: [number, number][] = [[-4.8, 0.4], [0.8, -3.6]];
      for (const [px, pz] of palms) {
        for (let s = 0; s < 5; s++) {
          b.box(px + s * 0.28, 1.65 + s * 0.72, pz + s * 0.16, 0.38, 0.75, 0.38, 0x92400e);
        }
        const cx = px + 1.4;
        const cz = pz + 0.8;
        b.box(cx, 5.25, cz, 2.5, 0.36, 0.75, 0x16a34a);
        b.box(cx, 5.25, cz, 0.75, 0.36, 2.5, 0x22c55e);
        b.box(cx, 4.95, cz, 0.55, 0.35, 0.55, 0x78350f); // coconuts
      }
      // Coastal cecropia tree cradling a sleepy Three-Toed Sloth clinging to its branch!
      b.box(-5.0, 2.0, -3.8, 0.42, 3.4, 0.42, 0x78716c);
      b.box(-4.2, 4.4, -3.6, 2.0, 0.32, 0.35, 0x78716c); // horizontal limb
      b.box(-4.6, 5.4, -3.8, 2.4, 0.85, 2.2, 0x15803d);
      b.box(-3.9, 3.72, -3.6, 0.65, 0.68, 0.48, 0xa8a29e); // fluffy tan-gray sloth hanging underneath!
      b.box(-3.65, 3.92, -3.38, 0.36, 0.34, 0.24, 0xfef3c7); // smiling pale sloth face
      return true;
    }

    case 'cr6marinoballenawhaletail': {
      // Deep sapphire-to-turquoise Pacific waters of Marino Ballena Marine Park
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 0.8, 12.2, 0.12, 10.0, 0x0ea5e9, { opacity: 0.65 });
      // Lush green Uvita rainforest coastline along the northern edge
      b.box(0, 0.55, -4.6, 13.0, 1.35, 2.6, 0x15803d);
      b.box(-3.6, 1.9, -4.7, 3.8, 1.2, 2.0, 0x166534);
      b.box(3.4, 1.9, -4.6, 4.2, 1.4, 2.1, 0x16a34a);
      b.box(0, 0.55, -3.1, 12.6, 0.32, 1.1, 0xfde047); // main golden beach shore
      // THE iconic Whale-Tail Sandbar Tombolo fanning into symmetrical twin flukes!
      // Narrow sandy tailstock stretching out to sea
      b.box(0, 0.55, -1.1, 1.65, 0.32, 3.2, 0xfef08a);
      b.box(0, 0.55, 0.8, 2.2, 0.32, 1.4, 0xfde047);
      // Left curving whale fluke
      b.box(-1.6, 0.55, 1.7, 2.4, 0.3, 1.35, 0xfef08a);
      b.box(-3.4, 0.55, 2.45, 2.2, 0.26, 1.15, 0xfde68a);
      b.box(-4.6, 0.55, 3.05, 1.25, 0.22, 0.78, 0xfef3c7);
      // Right curving whale fluke
      b.box(1.6, 0.55, 1.7, 2.4, 0.3, 1.35, 0xfef08a);
      b.box(3.4, 0.55, 2.45, 2.2, 0.26, 1.15, 0xfde68a);
      b.box(4.6, 0.55, 3.05, 1.25, 0.22, 0.78, 0xfef3c7);
      // White converging surf foam kissing both sides of the whale-tail tombolo
      b.box(-1.25, 0.62, -0.6, 0.35, 0.14, 2.6, 0xffffff, { opacity: 0.85 });
      b.box(1.25, 0.62, -0.6, 0.35, 0.14, 2.6, 0xffffff, { opacity: 0.85 });
      b.box(-2.8, 0.62, 3.3, 3.2, 0.14, 0.38, 0xffffff, { opacity: 0.82 });
      b.box(2.8, 0.62, 3.3, 3.2, 0.14, 0.38, 0xffffff, { opacity: 0.82 });
      // Breaching Humpback Whale & twin tail splash in the deep blue foreground bay!
      b.box(3.8, 0.65, -0.8, 1.4, 0.65, 1.4, 0xf0f9ff, { opacity: 0.75 }); // white breach splash
      b.box(3.8, 1.1, -0.8, 0.95, 2.1, 0.85, 0x1e293b); // dark slate whale body arching skyward
      b.box(3.8, 1.65, -0.35, 0.75, 1.2, 0.18, 0xe2e8f0); // pleated white belly
      b.box(4.6, 1.75, -0.8, 0.95, 0.28, 0.42, 0x334155); // long pectoral fin
      return true;
    }

    case 'cr6santateresasurf': {
      // Sunlit Nicoya Pacific bay & golden sandy surf shore
      b.box(0, 0, 1.4, 13.0, 0.55, 9.0, 0x0284c7);
      b.box(0, 0, -3.4, 13.0, 0.8, 5.0, 0xfde047); // golden Santa Teresa beach
      // Smooth dark volcanic tide-pool reef rocks along the right shore
      b.box(4.4, 0.75, -1.2, 2.6, 0.85, 2.4, 0x44403c);
      b.box(4.4, 1.2, -1.1, 1.4, 0.18, 1.2, 0x22d3ee); // glistening turquoise tide pool
      // Blazing layered Nicoya Sunset Disc glowing over the back Pacific horizon!
      b.box(0, 2.4, -5.2, 5.2, 4.4, 0.45, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.65, opacity: 0.85 });
      b.box(0, 3.0, -5.0, 3.6, 3.2, 0.45, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Dramatic curling Pacific turquoise Surf Barrel rolling across the break!
      b.box(-0.6, 0.55, 2.2, 8.6, 1.2, 2.2, 0x0ea5e9);
      b.box(-0.6, 1.75, 2.6, 8.4, 1.35, 1.45, 0x06b6d4, { opacity: 0.85 });
      b.box(-0.6, 3.1, 2.1, 8.2, 0.85, 1.6, 0x22d3ee, { opacity: 0.82 }); // curving translucent wave crest
      b.box(-0.6, 2.95, 1.2, 8.0, 0.55, 0.65, 0xffffff); // foaming white barrel lip!
      b.box(-0.6, 0.62, 0.6, 8.4, 0.2, 0.9, 0xf0f9ff); // frothy whitewater wash
      // Surfboards planted upright in the warm golden sand
      const boards: [number, number, number][] = [[-4.2, -2.2, 0xf43f5e], [-3.5, -2.5, 0x06b6d4], [-2.8, -2.1, 0xf59e0b]];
      for (const [bx, bz, col] of boards) {
        b.box(bx, 0.8, bz, 0.34, 1.95, 0.14, col);
        b.box(bx, 1.5, bz + 0.04, 0.14, 0.85, 0.12, 0xffffff); // racing stripe
      }
      // Silhouette coastal coconut palms framing the sunset beach
      for (const px of [-5.2, 4.8]) {
        b.box(px, 0.8, -3.6, 0.38, 4.4, 0.38, 0x78350f);
        b.box(px, 5.2, -3.6, 2.6, 0.38, 0.85, 0x15803d);
        b.box(px, 5.2, -3.6, 0.85, 0.38, 2.6, 0x16a34a);
      }
      return true;
    }

    case 'cr6nauyacawaterfalls': {
      // Deep jade-emerald swimming lagoon filling the mossy jungle canyon floor
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0d9488);
      b.box(0, 0.56, 2.4, 8.6, 0.16, 5.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.25 });
      // Flanking mossy dark basalt canyon walls
      b.box(-5.0, 0.6, 0.6, 2.8, 5.2, 8.4, 0x44403c);
      b.box(5.0, 0.6, 0.6, 2.8, 4.8, 8.4, 0x44403c);
      // LOWER TIER: Broad stepped 20 m limestone waterfall terrace
      b.box(0, 0.6, -0.8, 8.2, 2.8, 2.8, 0x57534e);
      b.box(0, 0.6, 0.8, 7.2, 1.35, 1.2, 0x44403c);
      // UPPER TIER: Towering 45 m sheer vertical canyon amphitheater cliff!
      b.box(0, 3.4, -3.8, 12.6, 4.8, 3.8, 0x292524);
      // Lush rainforest canopy crowning both canyon rims
      b.box(0, 8.2, -3.8, 12.8, 0.8, 4.0, 0x15803d);
      b.box(-4.2, 9.0, -3.6, 3.8, 1.3, 2.8, 0x16a34a);
      b.box(4.0, 9.0, -3.8, 4.0, 1.4, 2.8, 0x166534);
      b.box(-5.0, 5.8, 1.2, 3.0, 1.1, 6.2, 0x15803d);
      b.box(5.0, 5.4, 1.2, 3.0, 1.1, 6.2, 0x16a34a);
      // ACT 1: Dramatic 45 m Upper Free-Fall plunging into the mid-tier basin!
      b.box(-0.5, 3.45, -1.8, 1.9, 4.85, 0.55, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      b.box(-0.5, 3.5, -1.55, 1.25, 4.75, 0.28, 0xffffff);
      b.box(-0.5, 3.45, -0.9, 3.4, 0.45, 1.6, 0x22d3ee, { opacity: 0.85 }); // upper catch pool
      // ACT 2: Broad multi-ribbon 20 m Lower Stepped Cascade tumbling into emerald lagoon!
      b.box(-1.6, 1.95, 0.65, 1.6, 1.55, 0.45, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.3 });
      b.box(0.6, 1.95, 0.65, 2.0, 1.55, 0.45, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.3 });
      b.box(-1.4, 0.72, 1.45, 1.8, 1.35, 0.45, 0xffffff);
      b.box(0.8, 0.72, 1.45, 2.2, 1.35, 0.45, 0xe0f2fe);
      b.box(0, 0.72, 2.2, 5.4, 0.75, 1.4, 0xf8fafc, { opacity: 0.68 }); // roaring spray mist
      // Bright crimson tropical Heliconia blossoms on the mossy boulders
      for (const [hx, hz] of [[-3.4, 3.2], [3.6, 2.8]]) {
        b.box(hx, 0.7, hz, 0.9, 0.85, 0.85, 0x16a34a);
        b.box(hx, 1.55, hz, 0.28, 0.65, 0.28, 0xef4444);
      }
      return true;
    }

    case 'cr6rinconmudpots': {
      // Mineral-crusted Guanacaste volcanic geothermal clay flats (Las Pailas)
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0xa8a29e);
      b.box(0, 0.75, 0, 11.8, 0.35, 10.6, 0xd6d3d1);
      // Rust-ochre and dry-forest volcanic hills rising behind the mud field
      b.box(-3.6, 1.1, -4.0, 5.2, 2.4, 3.0, 0x78716c);
      b.box(3.4, 1.1, -4.1, 5.0, 2.8, 2.8, 0x57534e);
      // Three simmering Volcanic Clay Mud Pots (Las Pailas) with raised rims & popping bubbles!
      const pots: [number, number, number][] = [[-2.2, 0.8, 3.2], [2.4, 1.4, 2.8], [0.4, -1.8, 2.6]];
      for (const [px, pz, pw] of pots) {
        b.box(px, 1.1, pz, pw + 0.8, 0.65, pw + 0.8, 0x78716c); // crater rim
        b.box(px, 1.55, pz, pw, 0.28, pw, 0x52525b); // thick simmering silver-gray mud
        b.box(px - 0.35, 1.83, pz + 0.2, 0.65, 0.42, 0.65, 0x71717a); // popping mud bubble dome!
        b.box(px + 0.45, 1.83, pz - 0.3, 0.48, 0.3, 0.48, 0xa1a1aa);
        b.box(px, 2.4, pz, 1.2, 1.1, 1.2, 0xf8fafc, { opacity: 0.48 }); // hot geothermal steam
      }
      // Bright Yellow Crystalline Sulfur Fumarole Cone hissing high steam!
      b.box(-3.4, 1.1, -2.2, 2.4, 1.4, 2.4, 0x78716c);
      b.box(-3.4, 2.5, -2.2, 1.6, 0.9, 1.6, 0xeab308);
      b.box(-3.4, 3.4, -2.2, 0.9, 0.5, 0.9, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.35 });
      b.box(-3.4, 4.0, -2.2, 1.1, 1.9, 1.1, 0xf8fafc, { opacity: 0.58 });
      // Rustic wooden geothermal trail boardwalk & rail safely skirting the boiling cauldrons
      b.box(0, 1.25, 4.3, 11.4, 0.22, 1.25, 0x92400e);
      for (let x = -4.8; x <= 4.8; x += 2.4) {
        b.box(x, 1.47, 3.75, 0.16, 0.72, 0.16, 0x78350f);
      }
      b.box(0, 2.05, 3.75, 11.0, 0.12, 0.14, 0xb45309);
      // Guanacaste dry-forest oak tree with bright purple guaria morada orchids
      b.box(4.6, 1.1, -2.8, 0.48, 2.6, 0.48, 0x78350f);
      b.box(4.6, 3.7, -2.8, 2.6, 1.2, 2.4, 0x4d7c0f);
      b.box(4.2, 3.2, -2.1, 0.38, 0.38, 0.38, 0xc026d3); // purple national orchid bloom
      return true;
    }

    case 'cr6cartagobasilica': {
      // Sunlit pale-stone Cartago pilgrimage plaza
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xe7e5e4);
      b.box(0, 0.6, 0.4, 9.6, 0.35, 9.4, 0xd6d3d1);
      // Stepped approach stairs to the Basílica de Nuestra Señora de los Ángeles
      b.box(0, 0.95, 4.1, 5.2, 0.3, 1.2, 0xf5f5f4);
      // Main creamy white & warm terracotta Byzantine-Colonial nave & transepts
      const cream = 0xfefce8;
      const trim = 0xd97706;
      const roofCol = 0xc2410c;
      const domeCol = 0x0d9488;
      b.box(0, 0.95, -0.4, 6.4, 3.6, 7.2, cream);
      b.box(0, 0.95, -0.8, 9.2, 3.3, 3.2, cream); // cruciform transept wings
      // Warm terracotta gabled roofs
      b.box(0, 4.55, -0.4, 6.6, 0.55, 7.4, roofCol);
      b.box(0, 4.25, -0.8, 9.4, 0.5, 3.4, roofCol);
      // Ornate arched pilgrimage entrance portico & warm ochre pediment
      b.box(0, 0.95, 3.35, 3.8, 3.2, 0.75, trim);
      b.box(0, 1.15, 3.72, 1.4, 2.1, 0.2, 0x451a03); // central arched wooden portal
      b.box(-1.35, 1.15, 3.72, 0.72, 1.55, 0.2, 0x451a03);
      b.box(1.35, 1.15, 3.72, 0.72, 1.55, 0.2, 0x451a03);
      b.box(0, 4.15, 3.35, 3.0, 1.0, 0.65, cream); // sculpted upper pediment gable
      // Twin symmetrical white-and-ochre Colonial Bell Towers flanking the facade!
      for (const tx of [-2.8, 2.8]) {
        b.box(tx, 0.95, 2.8, 1.55, 4.8, 1.55, cream);
        b.box(tx, 4.4, 2.8, 1.65, 0.26, 1.65, trim);
        b.box(tx, 5.75, 2.8, 1.25, 1.15, 1.25, cream); // open belfry
        b.box(tx, 6.0, 3.44, 0.55, 0.65, 0.14, 0x292524);
        b.box(tx, 6.9, 2.8, 1.15, 0.75, 1.15, domeCol); // turquoise belfry dome
        b.box(tx, 7.65, 2.8, 0.14, 0.65, 0.14, 0xfacc15); // golden cross
      }
      // Iconic soaring Byzantine Ribbed Central Crossing Dome!
      b.box(0, 5.1, -0.8, 3.4, 1.35, 3.4, cream); // windowed drum
      b.box(0, 6.45, -0.8, 3.1, 1.15, 3.1, domeCol);
      b.box(0, 7.6, -0.8, 2.2, 0.85, 2.2, 0x14b8a6);
      b.box(0, 8.45, -0.8, 1.1, 0.55, 1.1, 0xfacc15);
      b.box(0, 9.0, -0.8, 0.18, 0.95, 0.18, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.4 });
      b.box(0, 9.55, -0.8, 0.65, 0.16, 0.16, 0xfacc15);
      return true;
    }

    // ==========================================
    // 🇪🇨 ECUADOR (+8)
    // ==========================================
    case 'ec6cuencacathedral': {
      // Leafy Parque Calderón cobblestone & garden base in UNESCO Cuenca
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6d3d1);
      b.box(-4.8, 0.6, 4.2, 2.2, 0.35, 2.0, 0x15803d); // park lawn corners
      b.box(4.8, 0.6, 4.2, 2.2, 0.35, 2.0, 0x15803d);
      // Monumental Rose-Terracotta Brick Cathedral Nave & Pink-Marble Facade
      const brick = 0xb45309;
      const roseBrick = 0xc2410c;
      const marble = 0xfce7f3;
      const cobalt = 0x2563eb;
      const lightBlue = 0x3b82f6;
      b.box(0, 0.6, -0.6, 6.8, 4.1, 8.4, roseBrick);
      b.box(0, 0.6, -1.0, 8.8, 3.5, 4.6, brick);
      // Signature Pink-Marble & White Romanesque-Gothic Entrance Facade
      b.box(0, 0.6, 3.65, 6.8, 4.3, 0.65, marble);
      b.box(0, 1.0, 4.0, 1.5, 2.2, 0.18, 0x451a03); // grand central portal
      b.box(-2.1, 1.0, 4.0, 0.95, 1.7, 0.18, 0x451a03);
      b.box(2.1, 1.0, 4.0, 0.95, 1.7, 0.18, 0x451a03);
      // Luminous Stained-Glass Rose Window centered on the facade
      b.box(0, 3.6, 4.02, 1.25, 1.25, 0.16, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      b.box(0, 4.9, 3.65, 3.4, 1.15, 0.55, marble); // triangular central gable
      // Twin truncated flat-topped front brick towers (historically left spireless!)
      for (const tx of [-2.55, 2.55]) {
        b.box(tx, 4.9, 3.35, 1.75, 2.2, 1.65, roseBrick);
        b.box(tx, 6.95, 3.35, 1.9, 0.3, 1.8, marble);
        b.box(tx, 5.5, 4.2, 0.7, 1.1, 0.14, 0x1e293b);
      }
      // THE THREE iconic Glazed Cobalt-Blue & White Czechoslovakian-Tiled Domes!
      const domes: [number, number, number][] = [[0, -0.2, 3.3], [0, -3.4, 2.5], [0, 2.1, 1.75]];
      for (const [dx, dz, dw] of domes) {
        b.box(dx, 4.7, dz, dw, 1.1, dw, 0xf8fafc); // white windowed drum
        b.box(dx, 5.8, dz, dw * 0.98, 1.25, dw * 0.98, cobalt, { emissive: 0x1d4ed8, emissiveIntensity: 0.22 });
        b.box(dx, 7.05, dz, dw * 0.72, 0.95, dw * 0.72, lightBlue);
        b.box(dx, 8.0, dz, dw * 0.36, 0.65, dw * 0.36, 0xf8fafc); // white tiled lantern
        b.box(dx, 8.65, dz, 0.16, 0.75, 0.16, 0xfacc15); // golden cross
      }
      return true;
    }

    case 'ec6chimborazosummit': {
      // Sweeping golden high-altitude Andean Páramo plain (4,300 m)
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xa16207);
      b.box(0, 0.65, 0, 12.2, 0.35, 10.8, 0xca8a04);
      // Massive broad dark-andesite lower flanks of Chimborazo (6,263 m)
      b.box(0, 1.0, -1.2, 11.2, 1.6, 8.4, 0x57534e);
      b.box(0, 2.6, -1.3, 9.4, 1.6, 7.0, 0x44403c);
      // Hanging equatorial glacier icefields & crevasse shoulders
      b.box(0, 4.2, -1.4, 7.6, 1.5, 5.6, 0xe0f2fe);
      b.box(-2.8, 4.2, -1.2, 2.6, 1.8, 3.2, 0xbae6fd); // secondary Veintimilla glacier shoulder
      b.box(0.4, 5.7, -1.5, 5.4, 1.6, 4.2, 0xf8fafc);
      b.box(0.4, 7.3, -1.5, 3.4, 1.4, 2.8, 0xffffff); // iconic rounded Whymper Summit dome!
      b.box(0.4, 8.7, -1.5, 1.8, 0.65, 1.5, 0xffffff, { emissive: 0xe0f2fe, emissiveIntensity: 0.25 });
      // Glowing Golden Sun hovering right beside Earth’s closest summit to the sun!
      b.box(4.4, 8.2, -3.6, 1.75, 1.75, 0.45, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      b.box(4.4, 8.55, -3.55, 1.05, 1.05, 0.55, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 1.1 });
      // Graceful Wild Vicuñas grazing on the foreground golden páramo
      const vicunas: [number, number][] = [[-3.4, 3.6], [-1.2, 4.1], [2.4, 3.7]];
      for (const [vx, vz] of vicunas) {
        b.box(vx, 1.0, vz, 0.14, 0.55, 0.14, 0xd97706);
        b.box(vx + 0.48, 1.0, vz, 0.14, 0.55, 0.14, 0xd97706);
        b.box(vx + 0.24, 1.55, vz, 0.85, 0.42, 0.36, 0xf59e0b);
        b.box(vx + 0.62, 1.95, vz, 0.18, 0.65, 0.18, 0xf59e0b); // slender erect neck
        b.box(vx + 0.7, 2.48, vz, 0.28, 0.22, 0.2, 0xfef3c7); // white-bibbed head
      }
      return true;
    }

    case 'ec6otavaloponchosmarket': {
      // Sunlit cobbled Plaza de los Ponchos square
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6d3d1);
      b.box(0, 0.6, 0.6, 12.2, 0.2, 10.4, 0xa8a29e);
      // Iconic silhouette of Volcano Imbabura rising behind the highland market
      b.box(0, 0.6, -4.6, 12.4, 2.2, 2.4, 0x15803d);
      b.box(-1.0, 2.8, -4.8, 8.2, 2.1, 1.9, 0x4d7c0f);
      b.box(-0.6, 4.9, -4.9, 4.4, 1.4, 1.4, 0x57534e);
      // Signature concrete Tonny Zwollo mushroom-umbrella market canopies & vibrant textile stalls!
      const stalls: [number, number, number, number, number][] = [
        [-3.6, 2.6, 0xec4899, 0xfacc15, 0x06b6d4],
        [0.0, 2.6, 0xdc2626, 0xf97316, 0x2563eb],
        [3.6, 2.6, 0x9333ea, 0x22c55e, 0xf43f5e],
        [-3.6, -0.8, 0x0ea5e9, 0xfacc15, 0xe11d48],
        [0.0, -0.8, 0x16a34a, 0xec4899, 0xf59e0b],
        [3.6, -0.8, 0xf97316, 0x3b82f6, 0xfde047],
      ];
      for (const [sx, sz, c1, c2, c3] of stalls) {
        // Concrete mushroom umbrella column & wide flared white canopy
        b.box(sx, 0.8, sz, 0.42, 2.6, 0.42, 0xe7e5e4);
        b.box(sx, 3.4, sz, 2.9, 0.32, 2.6, 0xf8fafc);
        b.box(sx, 3.72, sz, 2.2, 0.24, 2.0, 0xe2e8f0);
        // Hanging rows of vibrant striped Kichwa alpaca ponchos & woven tapestries!
        b.box(sx - 0.85, 1.25, sz + 0.55, 0.65, 1.65, 0.22, c1);
        b.box(sx, 1.25, sz + 0.55, 0.65, 1.65, 0.22, c2);
        b.box(sx + 0.85, 1.25, sz + 0.55, 0.65, 1.65, 0.22, c3);
        // Display table stacked with folded colorful Andean blankets
        b.box(sx, 0.8, sz - 0.35, 2.2, 0.72, 0.9, 0x78350f);
        b.box(sx - 0.55, 1.52, sz - 0.35, 0.85, 0.35, 0.75, c2);
        b.box(sx + 0.55, 1.52, sz - 0.35, 0.85, 0.35, 0.75, c1);
      }
      return true;
    }

    case 'ec6mindocloudforest': {
      // Deep emerald Chocó cloud-forest canyon & sparkling Nambillo River below
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7);
      b.box(0, 0.55, 0, 4.4, 0.14, 11.2, 0x38bdf8);
      // Towering steep lush green cloud-forest gorge walls on left & right
      b.box(-4.6, 0.6, 0, 3.8, 5.2, 11.4, 0x14532d);
      b.box(4.6, 0.6, 0, 3.8, 5.6, 11.4, 0x166534);
      // Multi-layered emerald canopy crowns & bright pink wild bromeliads
      const trees: [number, number, number][] = [
        [-4.6, -3.2, 5.8], [-4.4, 2.4, 5.8], [4.6, -3.0, 6.2], [4.4, 2.8, 6.2],
      ];
      for (const [tx, tz, ty] of trees) {
        b.box(tx, ty, tz, 3.0, 1.5, 2.8, 0x16a34a);
        b.box(tx, ty + 1.5, tz, 2.0, 0.8, 1.9, 0x22c55e);
        b.box(tx + (tx < 0 ? 1.1 : -1.1), ty + 0.8, tz + 0.8, 0.42, 0.42, 0.42, 0xec4899); // orchid/bromeliad
      }
      // Billowing translucent cloud-forest mist drifting through the misty valley
      b.box(0, 2.1, -1.2, 5.8, 1.0, 4.6, 0xf8fafc, { opacity: 0.48 });
      b.box(0.5, 3.3, 2.6, 5.2, 0.85, 3.2, 0xf1f5f9, { opacity: 0.42 });
      // Twin steel Tarabita Cable Stations & taut aerial cable spanning the valley!
      b.box(-3.6, 5.8, 0.2, 1.35, 1.8, 1.4, 0x475569);
      b.box(3.6, 6.2, 0.2, 1.35, 1.8, 1.4, 0x475569);
      b.box(0, 7.35, 0.2, 7.6, 0.14, 0.14, 0x1e293b); // steel suspension cable
      // Iconic Yellow-and-Red Open-Air Tarabita Gondola gliding mid-air!
      b.box(0.2, 6.45, 0.2, 0.16, 0.9, 0.16, 0x334155); // hanger strut
      b.box(0.2, 5.45, 0.2, 1.65, 1.05, 1.25, 0xfacc15); // yellow gondola cage
      b.box(0.2, 6.45, 0.2, 1.8, 0.24, 1.4, 0xdc2626); // bright red roof
      // Iridescent Hummingbirds hovering in the misty glade!
      const birds: [number, number, number, number][] = [
        [2.2, 4.5, 3.0, 0x10b981], [-1.8, 4.9, 3.4, 0x8b5cf6], [1.6, 3.6, -2.6, 0x06b6d4],
      ];
      for (const [hx, hy, hz, col] of birds) {
        b.box(hx, hy, hz, 0.45, 0.24, 0.26, col, { emissive: col, emissiveIntensity: 0.35 });
        b.box(hx + 0.35, hy + 0.08, hz, 0.32, 0.08, 0.08, 0x1e293b); // needle beak
        b.box(hx, hy + 0.2, hz, 0.18, 0.12, 0.85, 0xe0f2fe, { opacity: 0.72 }); // rapid blurred wings
      }
      return true;
    }

    case 'ec6cuyabenolagoon': {
      // Surreal mirror-dark Amazon blackwater lagoon (Laguna Grande) catching twilight reflections
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0f172a);
      b.box(0, 0.56, 0, 12.2, 0.12, 10.8, 0x1e293b);
      b.box(-1.5, 0.64, -1.8, 7.6, 0.08, 4.6, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.28, opacity: 0.36 }); // sunset glow reflection!
      // Iconic Flooded Macrolobium Trees rising straight out of the blackwater mirror!
      const macrolobiums: [number, number, number][] = [
        [-3.8, -2.8, 4.4], [0.4, -3.4, 4.8], [4.2, -2.4, 4.2], [-4.4, 1.8, 3.8],
      ];
      for (const [tx, tz, th] of macrolobiums) {
        b.box(tx, 0.6, tz, 0.72, 1.4, 0.72, 0x451a03); // submerged gnarly root base
        b.box(tx + 0.2, 2.0, tz, 0.48, th - 1.4, 0.48, 0x78350f);
        b.box(tx, 0.6 + th, tz, 3.2, 1.0, 2.8, 0x15803d); // wide spreading epiphytic crown
        b.box(tx - 0.5, 1.6 + th, tz + 0.3, 1.9, 0.55, 1.8, 0x22c55e);
        b.box(tx + 0.45, 2.5, tz + 0.35, 0.4, 0.4, 0.4, 0xf43f5e); // crimson tree bromeliad
      }
      // Slender indigenous Siona wooden dugout canoe gliding silently across the mirror water
      b.box(-1.2, 0.65, 3.4, 4.2, 0.42, 0.92, 0x92400e);
      b.box(-1.2, 0.85, 3.4, 3.4, 0.25, 0.62, 0x78350f);
      b.box(-0.6, 1.07, 3.4, 0.42, 0.75, 0.42, 0xfacc15); // canoe guide silhouette
      // Pair of iconic Rosy-Pink Amazon River Dolphins (Boto) surfacing gracefully!
      const dolphins: [number, number][] = [[2.8, 2.6], [4.1, 0.8]];
      for (const [dx, dz] of dolphins) {
        b.box(dx, 0.68, dz, 1.55, 0.52, 0.56, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.22 }); // rosy pink back
        b.box(dx - 0.92, 0.78, dz, 0.55, 0.24, 0.24, 0xf9a8d4); // long slender river-dolphin beak
        b.box(dx + 0.92, 0.82, dz, 0.45, 0.22, 0.72, 0xf472b6); // tail fluke splashing
        b.box(dx, 0.64, dz, 2.2, 0.1, 1.2, 0x38bdf8, { opacity: 0.45 }); // concentric ripple ring
      }
      return true;
    }

    case 'ec6bartolomepinnacle': {
      // Crystal electric-turquoise Galápagos waters of Sullivan Bay
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4);
      b.box(0, 0.52, 0, 12.2, 0.12, 10.8, 0x22d3ee, { opacity: 0.72 });
      // Twin golden crescent sand beaches meeting a narrow rust-lava isthmus!
      b.box(-1.8, 0.55, 1.8, 5.2, 0.42, 3.4, 0xfde68a);
      b.box(2.2, 0.55, -2.6, 4.6, 0.42, 2.8, 0xfde68a);
      // Rust-red volcanic lava ridge & wooden boardwalk viewing stairs (372 steps!)
      b.box(-3.6, 0.55, -2.6, 5.6, 2.4, 5.4, 0x9a3412);
      b.box(-4.0, 2.95, -3.2, 4.2, 1.6, 3.6, 0xb45309);
      b.box(-3.2, 1.0, -0.4, 0.85, 2.1, 3.4, 0xd97706); // stepped wooden boardwalk trail
      // THE iconic oblique razor-sharp arrowhead spire of Pinnacle Rock!
      b.box(2.6, 0.55, 1.6, 3.8, 1.35, 3.2, 0x78350f);
      b.box(2.8, 1.9, 1.6, 3.0, 1.65, 2.5, 0x92400e);
      b.box(3.1, 3.55, 1.6, 2.2, 1.75, 1.85, 0xb45309);
      b.box(3.4, 5.3, 1.6, 1.4, 1.65, 1.25, 0xd97706);
      b.box(3.7, 6.95, 1.6, 0.72, 1.25, 0.72, 0x78716c); // leaning razor-sharp tuff pinnacle tip!
      // Rare equatorial Galápagos Penguins standing on the rocky beach!
      const penguins: [number, number][] = [[-0.8, 2.6], [-0.1, 2.9], [0.8, 2.3]];
      for (const [px, pz] of penguins) {
        b.box(px, 0.97, pz, 0.34, 0.68, 0.34, 0x1e293b); // black back
        b.box(px, 1.05, pz + 0.14, 0.24, 0.48, 0.12, 0xffffff); // crisp white tuxedo belly
      }
      return true;
    }

    case 'ec6ingapircasuntemple': {
      // Windswept green Andean Cañar highland ridge & ancient stone terraces
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0x4d7c0f);
      b.box(0, 0.75, -0.4, 11.2, 0.85, 9.8, 0x65a30d);
      // Lower Inca ceremonial stone retaining wall & archaeological ruin foundations
      b.box(0, 1.6, -0.5, 9.6, 1.15, 7.6, 0x78716c);
      b.box(-3.6, 1.6, 3.6, 3.0, 0.95, 1.8, 0xa8a29e); // flanking Cañari-Inca ruin walls
      b.box(3.6, 1.6, 3.6, 3.0, 0.95, 1.8, 0xa8a29e);
      // THE unique Oval / Elliptical Inca Temple of the Sun built of precision volcanic andesite!
      const andesite = 0x57534e;
      const lightStone = 0x78716c;
      // Stepped elliptical masonry body (approximated cleanly with nested oval tiers)
      b.box(0, 2.75, -0.6, 7.6, 2.2, 4.2, andesite);
      b.box(0, 2.75, -0.6, 5.8, 2.2, 5.6, andesite);
      b.box(0, 2.75, -0.6, 4.2, 2.2, 6.2, lightStone);
      // Precision mortarless stone belt course around the oval parapet
      b.box(0, 4.85, -0.6, 7.8, 0.26, 4.4, 0xa8a29e);
      b.box(0, 4.85, -0.6, 6.0, 0.26, 5.8, 0xa8a29e);
      // Monumental central ceremonial staircase ascending to the solar platform
      for (let s = 0; s < 5; s++) {
        b.box(0, 1.6 + s * 0.65, 4.2 - s * 0.45, 2.0, 0.65, 0.55, 0xd6d3d1);
      }
      // Upper Summit Solar Sanctuary with signature Trapezoidal Inca Solstice Doorway!
      b.box(0, 5.1, -0.6, 4.2, 2.1, 2.6, lightStone);
      b.box(0, 5.2, 0.72, 1.15, 1.65, 0.22, 0x1c1917); // trapezoidal recessed portal
      b.box(0, 5.4, 0.78, 0.72, 1.2, 0.1, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 }); // solstice sunbeam!
      b.box(0, 7.2, -0.6, 4.4, 0.3, 2.8, 0x57534e);
      return true;
    }

    case 'ec6guayaquillaspenas': {
      // Broad sparkling Guayas River & Malecón promenade along the front
      b.box(0, 0, 3.8, 13.0, 0.55, 4.2, 0x0284c7);
      b.box(0, 0.55, 1.9, 13.0, 0.35, 1.2, 0xe7e5e4); // riverside Malecón walk
      // Rising tiered hillside of Cerro Santa Ana
      b.box(0, 0.55, -2.0, 12.6, 1.4, 7.4, 0x15803d);
      b.box(0, 1.95, -2.8, 11.2, 1.6, 5.6, 0x166534);
      b.box(0, 3.55, -3.5, 9.2, 1.6, 4.0, 0x15803d);
      // Iconic 444 Numbered Central Stone Steps climbing straight up the hillside!
      for (let s = 0; s < 8; s++) {
        b.box(0, 0.9 + s * 0.54, 1.3 - s * 0.65, 1.8, 0.54, 0.72, 0xf5f5f4);
      }
      // Cascading Rainbow Pastel Colonial Timber Houses of Las Peñas flanking the stairs!
      const houses: [number, number, number, number][] = [
        [-3.4, 1.95, 0.4, 0xf43f5e], [3.4, 1.95, 0.4, 0x38bdf8],
        [-3.2, 3.55, -1.2, 0xfacc15], [3.2, 3.55, -1.2, 0xa855f7],
        [-2.8, 5.15, -2.7, 0x22c55e], [2.8, 5.15, -2.7, 0xf97316],
        [-5.1, 1.95, -0.8, 0xec4899], [5.1, 1.95, -0.8, 0x14b8a6],
      ];
      for (const [hx, hy, hz, col] of houses) {
        b.box(hx, hy, hz, 2.0, 1.6, 1.8, col);
        b.box(hx, hy + 1.6, hz, 2.2, 0.35, 2.0, 0x991b1b); // terracotta colonial roof
        b.box(hx, hy + 0.5, hz + 0.92, 0.55, 0.65, 0.12, 0xfef3c7); // bright window
      }
      // THE Blue-and-White Striped Cerro Santa Ana Summit Lighthouse!
      b.box(0, 5.15, -3.8, 2.6, 0.5, 2.6, 0xe2e8f0);
      b.box(0, 5.65, -3.8, 1.55, 0.95, 1.55, 0xffffff);
      b.box(0, 6.6, -3.8, 1.45, 0.85, 1.45, 0x2563eb); // royal blue stripe
      b.box(0, 7.45, -3.8, 1.35, 0.85, 1.35, 0xffffff);
      b.box(0, 8.3, -3.8, 1.25, 0.75, 1.25, 0x2563eb);
      b.box(0, 9.05, -3.8, 1.5, 0.25, 1.5, 0xf8fafc); // gallery deck
      b.box(0, 9.3, -3.8, 0.9, 0.75, 0.9, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 }); // glowing beacon!
      b.box(0, 10.05, -3.8, 1.0, 0.45, 1.0, 0x1d4ed8);
      return true;
    }

    // ==========================================
    // 🇧🇴 BOLIVIA (+8)
    // ==========================================
    case 'bo6potosicerrorico': {
      // High-altitude cobbled colonial city floor of Potosí (4,090 m)
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6d3d1);
      // Iconic towering rust-red, ochre & mineral-striped conical peak of CERRO RICO (4,824 m)!
      b.box(0, 0.65, -2.8, 11.6, 1.5, 5.8, 0x9a3412);
      b.box(0, 2.15, -2.9, 9.4, 1.6, 4.9, 0xb45309);
      b.box(0, 3.75, -3.0, 7.2, 1.6, 4.0, 0xc2410c);
      b.box(0, 5.35, -3.1, 5.0, 1.5, 3.1, 0xd97706); // warm ochre mineral band
      b.box(0, 6.85, -3.1, 3.0, 1.4, 2.2, 0x9a3412);
      b.box(0, 8.25, -3.1, 1.4, 0.9, 1.3, 0xb45309); // crisp conical silver-mountain summit!
      // Tiny silver mine adit portal carved into Cerro Rico’s lower flank
      b.box(-2.4, 2.2, -0.35, 0.8, 0.85, 0.3, 0x1c1917);
      // Monumental Colonial Stone Fortress of CASA NACIONAL DE LA MONEDA (Royal Mint) in foreground!
      const stone = 0xfef3c7;
      const roof = 0xb91c1c;
      b.box(0, 0.65, 3.4, 9.4, 2.2, 1.1, stone); // grand front facade wing
      b.box(-4.2, 0.65, 1.5, 1.1, 2.1, 4.4, stone); // west courtyard wing
      b.box(4.2, 0.65, 1.5, 1.1, 2.1, 4.4, stone); // east courtyard wing
      // Warm colonial terracotta tiled roofs
      b.box(0, 2.85, 3.4, 9.7, 0.45, 1.45, roof);
      b.box(-4.2, 2.75, 1.5, 1.45, 0.42, 4.6, roof);
      b.box(4.2, 2.75, 1.5, 1.45, 0.42, 4.6, roof);
      // Carved stone arched entrance portal & gleaming silver-coin fountain in inner courtyard
      b.box(0, 0.85, 3.98, 1.6, 1.75, 0.22, 0x78350f);
      b.box(0, 2.85, 3.9, 2.2, 0.95, 0.35, 0xd6d3d1); // carved baroque royal crest pediment
      b.box(0, 0.65, 1.4, 1.4, 0.85, 1.4, 0xe2e8f0, { emissive: 0xcbd5e1, emissiveIntensity: 0.3 }); // silver coin monument
      return true;
    }

    case 'bo6lagunaverde': {
      // Barren high-altitude ochre-sand Altiplano floor (4,310 m)
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd97706);
      // Crisp white borax & mineral salt-crust shoreline encircling the lagoon
      b.box(0, 0.56, 2.0, 11.4, 0.2, 6.8, 0xf8fafc);
      // THE surreal blazing electric jade-emerald mineral waters of Laguna Verde!
      b.box(0, 0.62, 2.2, 10.2, 0.24, 5.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.42 });
      b.box(-0.6, 0.84, 2.5, 7.6, 0.08, 3.8, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 0.45 });
      // Razor-symmetrical textbook pyramid of VOLCÁN LICANCABUR (5,920 m) rising behind!
      b.box(0, 0.6, -2.9, 10.8, 1.4, 5.2, 0x78350f);
      b.box(0, 2.0, -3.0, 8.8, 1.5, 4.4, 0x92400e);
      b.box(0, 3.5, -3.1, 6.8, 1.5, 3.6, 0x78716c);
      b.box(0, 5.0, -3.1, 4.8, 1.5, 2.8, 0x57534e);
      b.box(0, 6.5, -3.1, 3.0, 1.3, 2.0, 0xe2e8f0); // high snow-dusted flanks
      b.box(0, 7.8, -3.1, 1.55, 0.85, 1.25, 0xffffff); // crisp summit snowcap
      b.box(0, 8.65, -3.1, 0.75, 0.18, 0.65, 0x0ea5e9); // tiny crater tarn atop Licancabur!
      // Dark volcanic boulders scattered along the white borax beach
      for (const [rx, rz] of [[-4.8, 4.4], [4.6, 3.8], [3.8, 4.8]]) {
        b.box(rx, 0.76, rz, 0.9, 0.55, 0.8, 0x44403c);
      }
      return true;
    }

    case 'bo6yungasdeathroad': {
      // Bottomless emerald-and-mist Yungas canyon abyss below
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x14532d);
      b.box(3.4, 0.9, 1.2, 5.8, 1.1, 9.2, 0xf8fafc, { opacity: 0.46 }); // swirling valley cloud layer!
      // Sheer towering vertical cliff precipice occupying the left/back half
      b.box(-3.2, 0.6, -0.4, 6.4, 4.4, 11.0, 0x44403c);
      b.box(-4.2, 5.0, -0.4, 4.4, 4.4, 11.0, 0x57534e);
      // Dramatic rocky overhang jutting straight out above the cliff-carved road!
      b.box(-2.0, 7.6, -1.6, 4.2, 1.8, 6.8, 0x44403c);
      b.box(-3.6, 9.4, -0.4, 5.6, 0.8, 11.0, 0x15803d); // lush cloud-forest top rim
      b.box(-1.6, 9.4, -1.6, 3.8, 0.65, 6.6, 0x16a34a);
      // THE daring narrow ochre-gravel Yungas Death Road shelf clinging to the vertical cliff!
      b.box(-0.2, 4.6, 0.0, 2.6, 0.48, 10.6, 0xb45309);
      b.box(0.4, 4.6, 2.2, 2.2, 0.48, 4.2, 0xd97706); // dramatic outward hairpin curve
      // White wooden roadside crosses & tiny stone edge markers along the sheer drop
      for (const cz of [-3.6, -0.6, 2.8, 4.6]) {
        b.box(1.05, 5.08, cz, 0.16, 0.55, 0.16, 0xf8fafc);
      }
      // Iconic San Juan Waterfall pouring straight off the rocky overhang across the gravel shelf!
      b.box(-0.1, 5.08, -1.6, 1.35, 2.65, 0.48, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      b.box(1.05, 0.7, -1.6, 1.25, 4.0, 0.48, 0xf0f9ff, { opacity: 0.78 }); // waterfall plunging into the abyss!
      // Tiny bold downhill mountain biker / red adventure jeep navigating the cliff ledge!
      b.box(0.2, 5.08, 2.4, 0.85, 0.65, 1.35, 0xdc2626);
      b.box(0.2, 5.73, 2.3, 0.72, 0.35, 0.75, 0xfef08a);
      return true;
    }

    case 'bo6sajamasnowcone': {
      // Sunlit high-altitude Oruro Altiplano bofedal marsh & golden tussock plain
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xa16207);
      b.box(-2.4, 0.58, 3.0, 5.4, 0.18, 3.4, 0x65a30d); // green alpine marsh meadow
      b.box(-3.2, 0.62, 3.2, 2.4, 0.14, 1.8, 0x0ea5e9); // steaming geothermal hot spring pool
      b.box(-3.2, 0.9, 3.2, 1.2, 0.9, 1.2, 0xf8fafc, { opacity: 0.5 }); // rising geyser steam
      // Massive solitary 6,542 m ice-capped dome of NEVADO SAJAMA (Bolivia’s tallest peak!)
      b.box(0.4, 0.6, -2.0, 11.2, 1.5, 7.4, 0x57534e);
      b.box(0.4, 2.1, -2.1, 9.2, 1.6, 6.2, 0x78716c);
      b.box(0.4, 3.7, -2.2, 7.2, 1.7, 5.0, 0xe0f2fe); // sweeping glacial ice mantle
      b.box(0.4, 5.4, -2.2, 5.2, 1.7, 3.8, 0xf8fafc);
      b.box(0.4, 7.1, -2.2, 3.2, 1.5, 2.6, 0xffffff);
      b.box(0.4, 8.6, -2.2, 1.65, 0.8, 1.45, 0xffffff, { emissive: 0xe0f2fe, emissiveIntensity: 0.25 });
      // World’s highest woodland: gnarled Queñua (Polylepis) trees on Sajama’s lower flank
      for (const [qx, qz] of [[-4.4, 0.4], [4.6, 1.0]]) {
        b.box(qx, 0.6, qz, 0.36, 1.25, 0.36, 0x78350f);
        b.box(qx, 1.85, qz, 1.5, 0.75, 1.4, 0x3f6212);
      }
      // Graceful golden Andean Vicuñas & fluffy white Alpaca grazing in foreground
      const camelids: [number, number, number][] = [[1.2, 3.4, 0xf59e0b], [2.9, 4.0, 0xd97706], [0.1, 4.4, 0xf8fafc]];
      for (const [cx, cz, col] of camelids) {
        b.box(cx, 0.7, cz, 0.14, 0.55, 0.14, col);
        b.box(cx + 0.45, 0.7, cz, 0.14, 0.55, 0.14, col);
        b.box(cx + 0.22, 1.25, cz, 0.82, 0.44, 0.36, col);
        b.box(cx + 0.58, 1.65, cz, 0.18, 0.62, 0.18, col);
      }
      return true;
    }

    case 'bo6torotorodinosaurcanyon': {
      // Deep 300 m stratified Torotoro Canyon carved by a clear turquoise oasis stream
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0d9488);
      b.box(2.4, 0.55, 0.4, 4.2, 0.14, 10.8, 0x22d3ee);
      // Right sheer crimson-and-ochre stratified limestone canyon wall
      b.box(5.0, 0.6, 0, 2.8, 2.0, 11.4, 0x9a3412);
      b.box(5.0, 2.6, 0, 2.8, 1.6, 11.4, 0xd97706);
      b.box(5.0, 4.2, 0, 2.8, 1.2, 11.4, 0xb45309);
      // Left wide Cretaceous Limestone Dinosaur Trackway Slab overlooking the canyon!
      b.box(-2.8, 0.6, 0, 7.2, 1.8, 11.4, 0x9a3412);
      b.box(-2.8, 2.4, 0, 7.2, 1.5, 11.4, 0xc2410c);
      b.box(-2.8, 3.9, 0, 7.2, 1.0, 11.4, 0xe7e5e4); // pale fossil-bearing limestone plateau!
      // Crisp Fossilized 3-Toed Theropod & Giant Round Sauropod Dinosaur Footprints stamped in stone!
      const theropodPrints: [number, number][] = [[-4.4, 3.6], [-3.2, 1.6], [-2.2, -0.5], [-1.4, -2.6]];
      for (const [fx, fz] of theropodPrints) {
        b.box(fx, 4.86, fz, 0.42, 0.12, 0.58, 0x57534e); // central heel & middle toe
        b.box(fx - 0.32, 4.86, fz - 0.24, 0.24, 0.12, 0.42, 0x57534e); // left claw toe
        b.box(fx + 0.32, 4.86, fz - 0.24, 0.24, 0.12, 0.42, 0x57534e); // right claw toe
      }
      // Giant round Sauropod footprint impressions
      for (const [sx, sz] of [[-4.8, -1.6], [-4.2, -3.6]]) {
        b.box(sx, 4.86, sz, 0.95, 0.12, 0.95, 0x78716c);
      }
      // Natural limestone arch & emerald El Vergel canyon waterfall splash
      b.box(2.2, 3.6, -4.4, 5.6, 1.2, 1.6, 0xb45309); // canyon stone bridge arch
      b.box(1.1, 0.7, -3.6, 1.1, 3.2, 0.4, 0xe0f2fe); // El Vergel waterfall
      // Tiny green canyon oasis shrubs at water level
      b.box(1.4, 0.65, 3.2, 1.3, 0.85, 1.2, 0x16a34a);
      return true;
    }

    case 'bo6madidiamazonmacaws': {
      // Winding golden-amber Tuichi Amazon River curving through emerald Madidi rainforest
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xca8a04); // sediment-rich Amazon river
      b.box(1.6, 0.52, 2.2, 8.6, 0.12, 6.2, 0xd97706, { opacity: 0.72 });
      // Lush emerald rainforest banks & towering emergent kapok trees
      b.box(-3.6, 0.55, -2.6, 5.8, 1.6, 6.4, 0x15803d);
      b.box(4.6, 0.55, -3.4, 3.6, 1.5, 4.8, 0x166534);
      // Iconic Caquiahuara Red-Clay Parrot & Macaw Lick Cliff rising above the river!
      b.box(-2.8, 0.55, -2.8, 6.4, 4.4, 3.4, 0xc2410c);
      b.box(-2.8, 2.2, -1.0, 5.8, 1.4, 0.45, 0xea580c); // mineral-rich exposed clay ledge
      b.box(-2.8, 4.95, -2.8, 6.8, 0.95, 3.8, 0x15803d); // dense rainforest cliff cap
      // Towering emergent Kapok giants flanking the river bend
      for (const [tx, tz, th] of [[-5.0, -3.2, 5.2], [4.8, -3.4, 5.4], [-4.8, 3.2, 4.2]]) {
        b.box(tx, 1.8, tz, 0.85, th, 0.85, 0x78350f);
        b.box(tx, 1.8 + th, tz, 3.6, 1.2, 3.4, 0x16a34a);
        b.box(tx, 3.0 + th, tz, 2.2, 0.75, 2.0, 0x22c55e);
      }
      // Dazzling flock of Scarlet & Blue-and-Gold Macaws clinging to the clay lick & flying!
      const macaws: [number, number, number, number, number][] = [
        [-4.2, 2.7, -0.7, 0xdc2626, 0xfacc15],
        [-2.6, 3.1, -0.7, 0x2563eb, 0xfacc15],
        [-1.0, 2.6, -0.7, 0xdc2626, 0x2563eb],
        [0.8, 6.4, 1.2, 0xdc2626, 0xfacc15],
        [2.8, 5.8, -0.4, 0x2563eb, 0xfacc15],
      ];
      for (const [mx, my, mz, c1, c2] of macaws) {
        b.box(mx, my, mz, 0.65, 0.34, 0.32, c1);
        b.box(mx, my + 0.16, mz + 0.32, 0.28, 0.16, 0.55, c2);
        b.box(mx, my + 0.16, mz - 0.32, 0.28, 0.16, 0.55, c2);
      }
      // Wooden eco-lodge riverboat gliding past the macaw cliff
      b.box(2.2, 0.62, 3.2, 3.4, 0.45, 1.0, 0x78350f);
      b.box(2.2, 1.07, 3.2, 2.2, 0.55, 0.9, 0xfef3c7); // shaded canopy roof
      return true;
    }

    case 'bo6samaipatacarvedrock': {
      // Rolling emerald Santa Cruz Andean foothills encircling the sanctuary
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0x15803d);
      b.box(0, 0.75, 0, 11.8, 0.75, 10.4, 0x16a34a);
      // Flanking Inca stone administrative terrace walls along the south ridge
      b.box(0, 1.5, 3.6, 9.6, 0.95, 1.8, 0xa8a29e);
      b.box(-2.4, 2.45, 3.6, 2.8, 0.85, 1.4, 0xd6d3d1); // Inca kallanka hall ruins
      b.box(2.6, 2.45, 3.6, 2.4, 0.85, 1.4, 0xd6d3d1);
      // THE colossal 250 m Whaleback Red-Sandstone Carved Monolith of El Fuerte de Samaipata!
      const redRock = 0xc2410c;
      const warmRock = 0xd97706;
      const carvedDark = 0x7c2d12;
      b.box(0, 1.5, -1.2, 11.2, 1.8, 5.6, redRock);
      b.box(0, 3.3, -1.2, 9.8, 1.4, 4.4, warmRock);
      b.box(-0.4, 4.7, -1.2, 7.6, 0.85, 3.2, redRock); // smooth sculpted monolith spine
      // Famous twin parallel zig-zag ceremonial channels (“El Dorso de la Serpiente”)!
      b.box(-1.6, 5.5, -1.6, 5.4, 0.16, 0.34, carvedDark);
      b.box(-1.6, 5.5, -0.7, 5.4, 0.16, 0.34, carvedDark);
      // Circular “Choir of the Priests” sculpted amphitheater ring with dark ritual niches!
      b.box(3.2, 4.7, -1.2, 2.4, 0.75, 2.4, warmRock);
      b.box(3.2, 5.38, -1.2, 1.4, 0.25, 1.4, carvedDark); // sunken circular sanctuary floor
      // Carved geometric triangular niches & stepped ceremonial thrones along the rock flank
      for (const nx of [-3.4, -2.0, -0.6, 0.8]) {
        b.box(nx, 3.65, 1.05, 0.65, 0.75, 0.22, carvedDark);
      }
      // Subtle warm golden sunbeam grazing the ancient carved sandstone
      b.box(-0.5, 5.6, -1.2, 1.4, 0.14, 1.2, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.3 });
      return true;
    }

    case 'bo6cristodelaconcordia': {
      // Sunlit green terraced slopes of Cerro San Pedro overlooking Cochabamba
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0x4d7c0f);
      b.box(0, 0.75, -0.2, 10.6, 1.1, 9.4, 0x65a30d);
      b.box(0, 1.85, -0.3, 8.0, 1.05, 7.2, 0x84cc16);
      // Iconic zig-zagging hillside pilgrimage stairway (1,399 steps) ascending the front slope
      for (let s = 0; s < 5; s++) {
        b.box(0, 0.75 + s * 0.42, 4.8 - s * 0.65, 1.6, 0.42, 0.72, 0xe7e5e4);
      }
      // Architectural tiered white concrete viewing pedestal (6.24 m)
      b.box(0, 2.9, -0.4, 4.4, 0.65, 4.4, 0xd6d3d1);
      b.box(0, 3.55, -0.4, 3.2, 1.35, 3.2, 0xf1f5f9);
      b.box(0, 4.1, 1.22, 0.85, 0.8, 0.14, 0x334155); // interior staircase viewing door
      // THE gleaming white 34.2 m Cristo de la Concordia Statue (40.44 m total)!
      const white = 0xffffff;
      const robeShade = 0xe2e8f0;
      b.box(0, 4.9, -0.4, 2.1, 2.3, 1.6, white); // lower flowing sculpted robe
      b.box(0, 7.2, -0.4, 1.75, 2.1, 1.35, white); // torso & chest drapery
      b.box(0, 5.2, 0.42, 0.75, 3.8, 0.18, robeShade); // vertical carved fold detail
      // Wide majestic outstretched welcoming arms (32.8 m span!) with tiny viewing windows!
      b.box(0, 8.45, -0.4, 9.4, 0.92, 0.92, white);
      b.box(-4.85, 8.52, -0.4, 0.55, 0.72, 0.65, robeShade); // open hands
      b.box(4.85, 8.52, -0.4, 0.55, 0.72, 0.65, robeShade);
      // Bowed serene head crowning Bolivia’s guardian monument
      b.box(0, 9.3, -0.35, 1.05, 1.15, 1.05, white);
      b.box(0, 10.45, -0.35, 0.75, 0.25, 0.75, robeShade);
      return true;
    }

    // ==========================================
    // 🇨🇺 CUBA (+8)
    // ==========================================
    case 'cu6baracoaelyunque': {
      // Lush Baracoa cacao valley & winding crystal turquoise Duaba River
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d);
      b.box(0, 0.56, 3.2, 12.6, 0.16, 2.6, 0x06b6d4); // clear Duaba River flowing across foreground
      b.box(1.5, 0.56, 1.8, 4.2, 0.16, 2.0, 0x22d3ee);
      // THE iconic Flat-Topped Karst Limestone Anvil Mesa of EL YUNQUE (575 m)!
      b.box(0, 0.6, -2.4, 10.8, 1.6, 5.6, 0x166534); // verdant lower jungle apron
      b.box(0, 2.2, -2.6, 8.8, 1.8, 4.6, 0x15803d);
      // Sheer steep-sided gray-white limestone tepui-like cliffs rising to a razor-flat top!
      b.box(0, 4.0, -2.7, 6.8, 3.2, 3.4, 0xa8a29e);
      b.box(-1.6, 4.0, -0.95, 1.6, 3.1, 0.35, 0x15803d); // hanging jungle vines on cliff face
      b.box(1.8, 4.0, -0.95, 1.4, 3.1, 0.35, 0x16a34a);
      // Unmistakable dead-flat emerald jungle anvil table top!
      b.box(0, 7.2, -2.7, 7.1, 0.65, 3.6, 0x16a34a);
      b.box(-1.8, 7.85, -2.7, 2.6, 0.45, 2.2, 0x22c55e);
      // Trailing Caribbean summit mist cloud hugging the anvil plateau
      b.box(2.2, 8.0, -2.4, 3.8, 0.65, 2.2, 0xf8fafc, { opacity: 0.58 });
      // Slender white-trunked Cuban Royal Palms & fragrant cacao trees along the Duaba River!
      const palms: [number, number][] = [[-4.8, 1.4], [-2.2, 4.8], [3.6, 4.6], [5.0, 0.8]];
      for (const [px, pz] of palms) {
        b.box(px, 0.65, pz, 0.3, 3.2, 0.3, 0xe7e5e4); // iconic smooth white royal-palm trunk!
        b.box(px, 3.6, pz, 0.34, 0.55, 0.34, 0x16a34a); // green crownshaft
        b.box(px, 4.15, pz, 2.2, 0.35, 0.72, 0x22c55e);
        b.box(px, 4.15, pz, 0.72, 0.35, 2.2, 0x16a34a);
      }
      return true;
    }

    case 'cu6santiagomorrofortress': {
      // Sparkling deep-blue Caribbean sea & crashing white surf at Santiago harbor mouth
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 2.4, 12.2, 0.14, 6.2, 0x0ea5e9, { opacity: 0.75 });
      b.box(0, 0.6, 2.0, 9.2, 0.22, 0.85, 0xffffff, { opacity: 0.82 }); // white surf crashing on headland
      // Dramatic 60 m stepped coral-limestone sea promontory cliff
      b.box(0, 0.55, -1.6, 9.4, 3.2, 6.6, 0x78716c);
      b.box(0, 3.75, -2.2, 8.2, 1.4, 5.4, 0xa8a29e);
      // Iconic stepped golden-sandstone Star-Fortress Ramparts of CASTILLO DEL MORRO (1638)!
      const fortGold = 0xd97706;
      const fortLight = 0xfde68a;
      // Lower seaward cannon battery bastion
      b.box(0, 3.75, 0.9, 5.6, 1.65, 2.2, fortGold);
      b.box(-1.6, 4.6, 2.05, 0.5, 0.45, 0.2, 0x1c1917); // cannon embrasures
      b.box(0, 4.6, 2.05, 0.5, 0.45, 0.2, 0x1c1917);
      b.box(1.6, 4.6, 2.05, 0.5, 0.45, 0.2, 0x1c1917);
      // Upper main Renaissance citadel fortress & battlemented parapet
      b.box(0, 5.15, -2.2, 6.8, 2.2, 4.4, fortLight);
      b.box(0, 7.35, -2.2, 7.1, 0.42, 4.7, fortGold); // beveled stone cordon cornice
      // Pointed Spanish colonial corner Garita sentry watchtowers!
      for (const gx of [-3.3, 3.3]) {
        b.box(gx, 7.35, 0.0, 0.95, 1.25, 0.95, fortLight);
        b.box(gx, 8.6, 0.0, 0.72, 0.65, 0.72, 0xb45309); // pointed dome cap
      }
      // Crisp white maritime harbor lighthouse & red lantern rising beside the citadel
      b.box(3.8, 5.15, -3.4, 1.2, 3.4, 1.2, 0xffffff);
      b.box(3.8, 8.55, -3.4, 0.9, 0.65, 0.9, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 });
      b.box(3.8, 9.2, -3.4, 1.0, 0.45, 1.0, 0xdc2626);
      return true;
    }

    case 'cu6playagironcenote': {
      // Translucent turquoise Bay of Pigs Caribbean reef bay on right/front
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0c4a6e);
      b.box(3.2, 0.55, 2.0, 6.2, 1.1, 7.6, 0x06b6d4, { opacity: 0.52 });
      // Vibrant coral reef heads right off the Playa Girón shore
      for (const [cx, cz, col] of [[2.8, 3.6, 0xf43f5e], [4.6, 1.4, 0xf59e0b], [4.2, 4.2, 0xa855f7]]) {
        b.box(cx, 0.55, cz, 1.15, 0.75, 1.05, col);
      }
      // Sun-bleached Zapata karst limestone shelf cradling Cuba’s deepest cenote (Cueva de los Peces)!
      b.box(-2.4, 0.55, -0.6, 7.8, 1.45, 9.8, 0xd6d3d1);
      b.box(1.4, 0.55, -3.2, 6.4, 1.4, 4.4, 0xfde68a); // golden Playa Girón cove sand
      // Carved-out luminous emerald-turquoise 70 m deep flooded Cenote basin!
      b.box(-2.6, 0.55, -0.8, 4.6, 1.52, 4.8, 0x0d9488, { emissive: 0x14b8a6, emissiveIntensity: 0.42 });
      b.box(-2.6, 1.98, -0.8, 3.6, 0.14, 3.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      // Jagged mossy limestone rim walls & lush Zapata mangroves ringing the cenote
      b.box(-5.2, 2.0, -0.8, 1.4, 1.4, 6.6, 0x78716c);
      b.box(-2.6, 2.0, -4.0, 6.2, 1.6, 1.8, 0x15803d);
      b.box(-5.2, 3.4, -2.0, 2.0, 1.4, 4.2, 0x16a34a);
      // Wooden diving deck jutting over the glowing cenote water
      b.box(-0.6, 2.08, -0.8, 1.6, 0.22, 1.2, 0x92400e);
      // Colorful tropical fish darting inside the crystal cenote
      b.box(-2.8, 2.12, -0.2, 0.36, 0.16, 0.18, 0xfacc15);
      b.box(-2.0, 2.12, -1.4, 0.34, 0.16, 0.18, 0xf97316);
      // Shaded thatched dive palapa on the sandy Playa Girón beach
      b.box(3.8, 1.95, -3.4, 0.28, 1.65, 0.28, 0x78350f);
      b.box(3.8, 3.6, -3.4, 2.4, 0.55, 2.4, 0xd97706);
      b.box(3.8, 4.15, -3.4, 1.4, 0.45, 1.4, 0xb45309);
      return true;
    }

    case 'cu6santaclarachememorial': {
      // Sweeping geometric travertine ceremonial plaza of Santa Clara
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xe7e5e4);
      b.box(0, 0.55, 1.2, 11.4, 0.25, 8.8, 0xf5f5f4);
      // Wide monumental front stone stairs rising to the memorial platform
      for (let s = 0; s < 4; s++) {
        b.box(0, 0.8 + s * 0.35, 3.2 - s * 0.5, 9.2, 0.35, 0.58, 0xd6d3d1);
      }
      // Sculpted modernist Brutalist-Travertine Bas-Relief Wall Wings!
      b.box(0, 2.2, -1.6, 10.2, 2.4, 2.6, 0xd6d3d1);
      b.box(-3.1, 2.55, -0.26, 3.2, 1.5, 0.22, 0x78716c); // carved bas-relief mural left
      b.box(3.1, 2.55, -0.26, 3.2, 1.5, 0.22, 0x78716c); // carved bas-relief mural right
      // Iconic soaring central monumental travertine pedestal (22 m scale)
      b.box(0, 2.2, -1.4, 2.8, 4.6, 2.4, 0xe7e5e4);
      b.box(0, 4.8, -0.15, 2.1, 0.48, 0.14, 0x78350f); // bronze motto inscription band
      // Towering 6.8 m Dark-Bronze Monumental Statue crowning the pedestal!
      const bronze = 0x451a03;
      const bronzeHi = 0x78350f;
      b.box(0, 6.8, -1.4, 1.25, 1.4, 0.85, bronze); // striding legs
      b.box(0, 8.2, -1.4, 1.45, 1.35, 0.92, bronzeHi); // sculpted coat torso
      b.box(-0.95, 8.45, -1.25, 0.52, 1.0, 0.52, bronze); // outstretched arm detail
      b.box(0, 9.55, -1.4, 0.78, 0.82, 0.78, bronzeHi); // sculpted head & iconic beret!
      b.box(0.08, 10.25, -1.4, 0.92, 0.28, 0.85, bronze);
      // Glowing Eternal Flame shrine set on the solemn front terrace
      b.box(0, 0.8, 4.4, 1.2, 0.45, 1.2, 0x44403c);
      b.box(0, 1.25, 4.4, 0.42, 0.72, 0.42, 0xf97316, { emissive: 0xf59e0b, emissiveIntensity: 1.1 });
      // Flanking Cuban Royal Palms framing the plaza
      for (const px of [-5.4, 5.4]) {
        b.box(px, 0.8, 2.4, 0.3, 3.8, 0.3, 0xe7e5e4);
        b.box(px, 4.6, 2.4, 2.0, 0.36, 2.0, 0x16a34a);
      }
      return true;
    }

    case 'cu6cayolargoplayasirena': {
      // Translucent neon-cyan & deeper sapphire Caribbean shallows of Cayo Largo
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 0.6, 12.2, 0.14, 10.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.28, opacity: 0.78 });
      // THE dazzling cool flour-white oolitic coral Sandbar curving across Playa Sirena!
      b.box(-3.2, 0.55, -2.6, 6.2, 0.45, 5.2, 0xffffff);
      b.box(0.4, 0.55, -0.4, 5.2, 0.42, 4.2, 0xf8fafc);
      b.box(2.8, 0.55, 1.8, 4.4, 0.36, 3.0, 0xffffff);
      b.box(4.4, 0.55, 3.2, 2.6, 0.28, 1.8, 0xf8fafc); // graceful curving tip of the white sandbar!
      // Rustic thatched Caribbean beach Palapas & wooden loungers on the powder-white sand
      const palapas: [number, number][] = [[-3.6, -2.4], [-0.4, -1.6]];
      for (const [px, pz] of palapas) {
        b.box(px, 1.0, pz, 0.28, 1.8, 0.28, 0x78350f);
        b.box(px, 2.8, pz, 2.4, 0.45, 2.4, 0xd97706);
        b.box(px, 3.25, pz, 1.6, 0.4, 1.6, 0xb45309);
        b.box(px, 3.65, pz, 0.75, 0.3, 0.75, 0x92400e);
        b.box(px + 0.9, 1.02, pz + 0.9, 0.55, 0.24, 1.25, 0x0ea5e9); // turquoise sun lounger
      }
      // Leaning coastal palm framing the island spit
      b.box(-4.8, 1.0, -3.6, 0.35, 3.6, 0.35, 0x92400e);
      b.box(-4.6, 4.6, -3.5, 2.5, 0.36, 0.75, 0x16a34a);
      b.box(-4.6, 4.6, -3.5, 0.75, 0.36, 2.5, 0x22c55e);
      // Bright orange Cushion Starfish resting in the knee-deep translucent crystal shallows!
      for (const [sx, sz] of [[-2.6, 3.2], [-0.4, 4.0], [1.6, 4.4], [4.0, -2.2]]) {
        b.box(sx, 0.62, sz, 0.62, 0.14, 0.24, 0xf97316);
        b.box(sx, 0.62, sz, 0.24, 0.14, 0.62, 0xf97316);
      }
      return true;
    }

    case 'cu6camagueytinajones': {
      // Irregular cobbled UNESCO colonial square of Camagüey
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xa8a29e);
      b.box(0, 0.6, 0.8, 11.6, 0.18, 9.6, 0xd6d3d1);
      // Colorful Colonial Facades & Terracotta Roofs framing the labyrinth plaza
      // Ochre Baroque Church of Nuestra Señora del Carmen with iconic twin bell-gable!
      b.box(-2.8, 0.78, -3.4, 5.2, 3.8, 3.2, 0xf59e0b);
      b.box(-2.8, 4.58, -3.4, 5.4, 0.5, 3.4, 0xb91c1c);
      b.box(-4.4, 4.58, -2.2, 1.5, 2.4, 1.5, 0xfbbf24); // ornate baroque belltower
      b.box(-4.4, 6.98, -2.2, 1.2, 0.8, 1.2, 0xb91c1c);
      b.box(-4.4, 7.78, -2.2, 0.14, 0.65, 0.14, 0x1c1917);
      b.box(-2.2, 1.0, -1.78, 1.2, 2.1, 0.18, 0x451a03); // arched church portal
      // Vibrant coral-pink & sky-blue colonial townhouses enclosing the irregular corner
      b.box(3.4, 0.78, -3.2, 4.4, 3.1, 3.2, 0xf472b6); // coral-pink house
      b.box(3.4, 3.88, -3.2, 4.6, 0.55, 3.4, 0xc2410c);
      b.box(4.8, 0.78, 0.8, 2.4, 2.8, 4.4, 0x38bdf8); // sky-blue colonial house
      b.box(4.8, 3.58, 0.8, 2.6, 0.5, 4.6, 0x991b1b);
      // THE Iconic Giant Bulbous Red-Clay TINAJONES Rainwater Jars adorning the square!
      const jars: [number, number, number][] = [
        [-2.8, 2.4, 1.25], [0.4, 3.0, 1.4], [2.4, 1.2, 1.15], [-4.8, 0.4, 1.1],
      ];
      for (const [jx, jz, js] of jars) {
        b.box(jx, 0.78, jz, js * 0.75, 0.45, js * 0.75, 0x9a3412); // tapered base
        b.box(jx, 1.23, jz, js * 1.18, js * 0.92, js * 1.18, 0xc2410c); // wide bulbous terracotta belly!
        b.box(jx, 1.23 + js * 0.92, jz, js * 0.68, 0.38, js * 0.68, 0xea580c); // flared rim neck
        b.box(jx, 1.56 + js * 0.92, jz, js * 0.45, 0.12, js * 0.45, 0x0ea5e9); // cool collected rainwater inside!
      }
      return true;
    }

    case 'cu6elnichowaterfalls': {
      // Luminous jade-emerald Escambray mountain pools of El Nicho (Topes de Collantes)
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x059669);
      b.box(0, 0.56, 2.2, 10.6, 0.18, 5.8, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.35 });
      b.box(0.4, 0.68, 2.8, 6.2, 0.12, 3.4, 0x34d399);
      // Mossy pale-travertine tiered limestone cliffs cradling the waterfalls
      b.box(0, 0.6, -3.2, 12.6, 5.4, 4.4, 0xa8a29e);
      b.box(-1.2, 0.6, -0.8, 8.6, 2.6, 2.2, 0x78716c); // middle travertine ledge
      // Emerald Escambray cloud-forest canopy, bamboo & Cuban royal palms atop the cliffs
      b.box(0, 6.0, -3.2, 12.8, 0.8, 4.6, 0x15803d);
      b.box(-4.2, 6.8, -3.2, 3.6, 1.4, 3.0, 0x16a34a);
      b.box(4.2, 6.8, -3.4, 3.8, 1.5, 3.0, 0x166534);
      // Lacy multi-curtain silver-white El Nicho Waterfalls plunging tier by tier!
      b.box(-2.4, 3.2, -0.9, 1.75, 2.9, 0.45, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.32 });
      b.box(0.8, 3.2, -0.9, 2.2, 2.9, 0.45, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.32 });
      b.box(-2.2, 0.72, 0.35, 1.9, 2.55, 0.45, 0xffffff);
      b.box(0.9, 0.72, 0.35, 2.4, 2.55, 0.45, 0xe0f2fe);
      b.box(3.8, 0.72, -0.8, 1.15, 5.3, 0.42, 0xf0f9ff); // delicate side bridal-veil cascade
      b.box(-0.6, 0.74, 1.2, 5.6, 0.65, 1.3, 0xf8fafc, { opacity: 0.66 }); // misty spray
      // Iconic rustic brown wooden Footbridge spanning the glowing emerald lagoon!
      b.box(0.4, 1.35, 3.8, 6.4, 0.24, 1.15, 0x92400e);
      b.box(-2.6, 0.65, 3.8, 0.36, 0.9, 1.15, 0x78350f);
      b.box(3.4, 0.65, 3.8, 0.36, 0.9, 1.15, 0x78350f);
      for (let bx = -2.4; bx <= 3.2; bx += 1.4) {
        b.box(bx, 1.59, 3.3, 0.14, 0.68, 0.14, 0x78350f);
        b.box(bx, 1.59, 4.3, 0.14, 0.68, 0.14, 0x78350f);
      }
      b.box(0.4, 2.18, 3.3, 6.0, 0.12, 0.14, 0xb45309);
      b.box(0.4, 2.18, 4.3, 6.0, 0.12, 0.14, 0xb45309);
      return true;
    }

    case 'cu6bellamarcrystalcaves': {
      // Subterranean dark karst cavern floor & glowing illuminated underground mineral pool
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1e293b);
      b.box(1.8, 0.56, 2.2, 5.8, 0.18, 4.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.55 }); // lit crystal pool!
      // Cutaway karst limestone cavern back & side walls enclosing the glittering Gothic Hall
      b.box(0, 0.6, -4.6, 12.6, 6.8, 2.2, 0x44403c);
      b.box(-5.4, 0.6, -0.6, 2.0, 6.6, 8.8, 0x292524);
      b.box(5.4, 0.6, -1.6, 2.0, 6.2, 6.8, 0x292524);
      // Vaulted limestone cave roof crowned with green Matanzas hillside crust!
      b.box(0, 7.2, -2.2, 12.8, 1.1, 7.2, 0x57534e);
      b.box(0, 8.3, -2.2, 12.2, 0.55, 6.4, 0x15803d); // sunlit surface hill above the cavern
      // THE 12 m “Manto de Colón” (Mantle of Columbus) Glowing Calcite Crystal Column!
      b.box(-0.6, 0.6, -1.4, 2.2, 1.5, 2.0, 0xfef3c7, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(-0.6, 2.1, -1.4, 1.65, 3.4, 1.55, 0xfef9c3, { emissive: 0xfde047, emissiveIntensity: 0.55, opacity: 0.92 });
      b.box(-0.6, 5.5, -1.4, 2.1, 1.7, 1.9, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      // Glittering backlit crystal stalactites hanging from the vaulted roof!
      const stalactites: [number, number, number, number][] = [
        [-3.6, -2.6, 2.4, 0xc084fc], [-2.2, -0.2, 2.0, 0x38bdf8], [1.6, -2.4, 2.6, 0xfde047],
        [3.4, -1.2, 2.1, 0xa855f7], [2.4, 0.8, 1.7, 0x22d3ee],
      ];
      for (const [sx, sz, sh, col] of stalactites) {
        b.box(sx, 7.2 - sh * 0.55, sz, 0.62, sh * 0.55, 0.62, col, { emissive: col, emissiveIntensity: 0.45, opacity: 0.88 });
        b.box(sx, 7.2 - sh, sz, 0.32, sh * 0.45, 0.32, 0xffffff, { emissive: col, emissiveIntensity: 0.55 });
      }
      // Illuminated calcite stalagmites rising around the cavern floor
      const stalagmites: [number, number, number, number][] = [
        [-3.6, -1.8, 2.2, 0xf59e0b], [3.2, -2.6, 2.5, 0xa855f7], [3.8, -0.4, 1.8, 0x38bdf8],
      ];
      for (const [gx, gz, gh, col] of stalagmites) {
        b.box(gx, 0.6, gz, 0.72, gh * 0.6, 0.72, col, { emissive: col, emissiveIntensity: 0.42 });
        b.box(gx, 0.6 + gh * 0.6, gz, 0.38, gh * 0.4, 0.38, 0xfef08a, { emissive: col, emissiveIntensity: 0.5 });
      }
      // Illuminated visitor gallery walkway winding into the crystal cathedral
      b.box(-2.4, 0.62, 2.6, 2.2, 0.25, 4.8, 0x94a3b8);
      b.box(-1.35, 0.87, 3.6, 0.16, 0.65, 0.16, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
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
