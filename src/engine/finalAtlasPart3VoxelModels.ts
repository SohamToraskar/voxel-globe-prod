import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Final Atlas Part 3 (49 models):
// Åland Islands, Saint Helena, Western Sahara, South Georgia & South Sandwich Islands,
// British Indian Ocean Territory, French Southern & Antarctic Lands, Heard Island & McDonald Islands
export function buildFinalAtlasPart3VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // ÅLAND ISLANDS (7)
    // ==========================================
    case 'axpommern': {
      // Iconic 1903 Four-Masted Steel Bark "Pommern" moored in Mariehamn's Western Harbour beside maritime museum!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7); // Baltic Sea Mariehamn Harbour
      // Wooden harbor quay & red Nordic boathouse on right
      b.box(0, 0.5, -4.6, 13.0, 0.75, 2.4, 0x78350f);
      b.box(4.2, 1.25, -4.6, 3.0, 2.0, 2.0, 0xb91c1c);
      b.box(4.2, 3.25, -4.6, 3.2, 0.7, 2.2, 0x334155);
      // Sleek black-and-white 95-meter four-masted steel windjammer hull of Pommern!
      b.box(-0.4, 0.5, 0.8, 10.6, 1.4, 2.6, 0x18181b);
      b.box(-0.4, 1.9, 0.8, 10.2, 0.45, 2.5, 0xf8fafc); // white gunwale stripe
      b.box(-6.0, 1.8, 0.8, 1.6, 0.35, 0.35, 0xf8fafc); // graceful bowsprit!
      // Four soaring white masts with horizontal steel yards & furled ivory sails!
      for (const mx of [-3.6, -1.4, 0.8, 3.0]) {
        b.box(mx, 2.35, 0.8, 0.25, 7.6, 0.25, 0xe2e8f0);
        for (const yy of [4.2, 6.0, 7.8]) {
          b.box(mx, yy, 0.8, 0.2, 0.22, 2.8, 0xfefce8); // yardarm & furled sail
        }
      }
      // Åland blue-yellow-red flag flying at stern
      b.box(4.6, 2.35, 0.8, 0.16, 1.8, 0.16, 0xe2e8f0);
      b.box(5.1, 3.6, 0.8, 1.0, 0.65, 0.12, 0x0284c7);
      return true;
    }

    case 'axkastelholm': {
      // 14th-century Kastelholm Castle — warm red Rapakivi granite medieval Swedish fortress overlooking shimmering Baltic inlet!
      b.box(0, 0, 3.8, 13.0, 0.45, 4.0, 0x0284c7); // Slottssundet fjord bay
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0x4d7c0f);
      // Raised green fortress peninsula
      b.box(0, 0.65, -1.6, 10.4, 1.0, 6.4, 0x65a30d);
      // Warm reddish-brown Rapakivi granite medieval castle courtyard walls & steep black hipped roofs!
      b.box(0, 1.65, -1.8, 7.8, 3.4, 5.2, 0xb45309);
      b.box(0, 5.05, -1.8, 8.2, 1.2, 5.6, 0x1e293b);
      // Iconic towering square central Kuretorn (Keep Tower) with steep black pyramid roof!
      b.box(-2.2, 1.65, -2.2, 2.8, 6.8, 2.8, 0x9a3412);
      b.box(-2.2, 8.45, -2.2, 3.2, 2.2, 3.2, 0x0f172a);
      // Northern cylindrical artillery bastion & stone entrance gate
      b.box(3.4, 1.65, 0.4, 2.4, 4.4, 2.4, 0xc2410c);
      b.box(3.4, 6.05, 0.4, 2.6, 1.1, 2.6, 0x1e293b);
      b.box(0.6, 1.65, 0.85, 1.3, 2.1, 0.25, 0x292524);
      return true;
    }

    case 'axbomarsund': {
      // Bomarsund — dramatic 1832 circular Russian granite-and-brick coastal fortress ruins overlooking emerald archipelago straits!
      b.box(0, 0, 3.6, 13.0, 0.45, 4.4, 0x0369a1); // Lumparn Baltic strait
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0x4d7c0f);
      // Semicircular red-granite masonry curtain ruins punctured by deep arched cannon embrasures!
      b.box(-3.6, 0.65, -1.6, 3.6, 3.2, 2.2, 0xb45309);
      b.box(0.0, 0.65, -2.6, 4.6, 2.6, 2.2, 0x9a3412);
      b.box(3.6, 0.65, -1.6, 3.6, 3.6, 2.2, 0xb45309);
      // Arched casemate cannon windows along the historic ruined ramparts
      for (const ax of [-4.4, -2.8, -0.8, 0.8, 2.8, 4.4]) {
        b.box(ax, 1.2, -0.45, 0.75, 1.4, 0.3, 0x1c1917);
      }
      // Hilltop cylindrical Notvik Tower granite ruin watching above
      b.box(-3.4, 3.85, -3.4, 2.6, 2.6, 2.6, 0xc2410c);
      b.box(-3.4, 6.45, -3.4, 2.0, 0.5, 2.0, 0x65a30d); // grassy top on ruin
      return true;
    }

    case 'axkobbaklintar': {
      // Kobba Klintar — iconic smooth red-granite outer skerry crowned by the historic 1862 white-and-ochre Pilot Station & maritime foghorn beacon!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0284c7); // Deep blue Sea of Åland
      // Smooth wave-polished reddish Rapakivi granite archipelago skerry!
      b.box(0, 0.45, 0, 9.8, 1.8, 7.8, 0xc2410c);
      b.box(-0.6, 2.25, -0.4, 7.4, 0.9, 5.8, 0xd97706);
      // Iconic white-painted timber Pilot Station house & tall slatted wooden pyramid sea-mark beacon!
      b.box(-1.6, 3.15, -0.4, 3.4, 2.2, 2.8, 0xf8fafc);
      b.box(-1.6, 5.35, -0.4, 3.6, 0.9, 3.0, 0x1e293b);
      // Tall iconic white-and-red slatted wooden Kobba Klintar navigational beacon pyramid!
      b.box(2.4, 3.15, -0.6, 2.2, 3.4, 2.2, 0xf8fafc);
      b.box(2.4, 6.55, -0.6, 1.4, 2.6, 1.4, 0xdc2626);
      b.box(2.4, 9.15, -0.6, 0.45, 1.4, 0.45, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // White Nordic sailboat gliding past the skerry
      b.box(-3.6, 0.5, 4.4, 2.2, 0.45, 0.85, 0xf8fafc);
      b.box(-3.6, 0.95, 4.4, 0.2, 2.2, 1.1, 0xffffff);
      return true;
    }

    case 'axgetacliffs': {
      // Getabergen (Geta) — vast glacier-polished glowing pink-red Rapakivi granite domes, wind-twisted Nordic Scots pines & wooden summit watchtower!
      b.box(0, 0, -3.6, 13.0, 0.45, 4.4, 0x0284c7); // North Baltic horizon
      // Sweeping smooth glacier-sculpted pink-red Rapakivi granite bedrock slabs!
      b.box(0, 0, 1.6, 13.0, 2.2, 8.4, 0xc2410c);
      b.box(-1.2, 2.2, 2.2, 9.6, 1.8, 6.2, 0xd97706);
      b.box(-1.4, 4.0, 2.6, 6.4, 1.2, 4.4, 0xea580c);
      // Iconic wooden Getabergen scenic observation tower overlooking the archipelago!
      b.box(-1.4, 5.2, 2.6, 1.6, 4.6, 1.6, 0x78350f);
      b.box(-1.4, 9.8, 2.6, 2.4, 0.55, 2.4, 0x92400e);
      b.box(-1.4, 10.35, 2.6, 2.6, 1.0, 2.6, 0x451a03);
      // Wind-twisted emerald Scots pines anchored in granite fissures
      for (const [px, py, pz] of [[3.8, 2.2, 1.4], [-4.8, 2.2, 3.2], [2.4, 4.0, 3.4]]) {
        b.box(px, py, pz, 0.35, 1.4, 0.35, 0x78350f);
        b.box(px, py + 1.4, pz, 1.6, 1.1, 1.6, 0x15803d);
      }
      return true;
    }

    case 'axeckeropost': {
      // 1828 Eckerö Post & Customs House — grand Empire-style golden-ochre Carl Ludvig Engel masterpiece on the historic Stockholm–Turku Mail Route!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a);
      b.box(0, 0.65, 4.6, 13.0, 0.25, 2.4, 0x0284c7); // Sea of Åland postal pier
      // Grand symmetrical Empire-yellow palace facade with towering white neoclassical central portico!
      b.box(0, 0.65, -1.2, 10.6, 3.8, 4.4, 0xfacc15);
      b.box(0, 4.45, -1.2, 11.0, 1.4, 4.8, 0x334155); // sleek slate hip roof
      // White six-column neoclassical pediment portico facing the sea
      for (const cx of [-2.4, -1.4, -0.5, 0.5, 1.4, 2.4]) {
        b.box(cx, 0.65, 1.2, 0.42, 3.6, 0.42, 0xf8fafc);
      }
      b.box(0, 4.25, 1.2, 6.0, 0.7, 0.85, 0xf8fafc);
      b.box(0, 4.95, 1.2, 3.8, 0.65, 0.75, 0xe2e8f0);
      // Historic wooden Åland mail-rowing boat resting on the slipway
      b.box(0, 0.8, 3.8, 3.0, 0.5, 1.0, 0x78350f);
      return true;
    }

    case 'axkokarchapel': {
      // St. Anna's Stone Church on Hamnö (Kökar) — serene 1784 whitewashed outer-archipelago sailors' chapel built atop 15th-century Franciscan ruins!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0369a1); // Outer Baltic Archipelago sea
      // Granite islet of Hamnö draped in low coastal meadow
      b.box(0, 0.45, -0.2, 10.2, 1.4, 8.2, 0x9a3412);
      b.box(0, 1.85, -0.2, 9.2, 0.4, 7.2, 0x4d7c0f);
      // Gleaming whitewashed stone St. Anna sailors' church with steeply pitched shingled roof & slender sea-spire!
      b.box(0.6, 2.25, -0.4, 6.2, 3.2, 3.8, 0xf8fafc);
      b.box(0.6, 5.45, -0.4, 6.6, 1.6, 4.2, 0x334155);
      // Wooden red-and-white archipelago belfry tower welcoming mariners!
      b.box(-3.2, 2.25, -0.4, 2.0, 4.6, 2.0, 0xb91c1c);
      b.box(-3.2, 6.85, -0.4, 1.4, 1.8, 1.4, 0xf8fafc);
      b.box(-3.2, 8.65, -0.4, 0.9, 1.4, 0.9, 0x1e293b);
      return true;
    }

    // ==========================================
    // SAINT HELENA (7)
    // ==========================================
    case 'shjacobsladder': {
      // Iconic 1829 Jacob's Ladder (Jamestown) — 699 dizzyingly straight stone steps climbing 183 vertical meters up sheer Ladder Hill!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x78716c);
      // Dramatic steep dark-basalt Ladder Hill cliff face rising from Jamestown Valley
      b.box(0, 0.65, -2.6, 12.2, 3.2, 6.2, 0x57534e);
      b.box(0, 3.85, -3.4, 11.8, 3.2, 4.6, 0x44403c);
      b.box(0, 7.05, -4.2, 11.4, 2.8, 3.0, 0x57534e);
      // Unmistakable dead-straight white-railed 699-step Jacob's Ladder slicing vertically up the cliff!
      for (let i = 0; i < 12; i++) {
        const y = 0.7 + i * 0.78;
        const z = 4.2 - i * 0.68;
        b.box(0, y, z, 2.0, 0.45, 0.85, 0xe7e5e4);
        b.box(-1.05, y + 0.45, z, 0.14, 0.6, 0.85, 0xf8fafc);
        b.box(1.05, y + 0.45, z, 0.14, 0.6, 0.85, 0xf8fafc);
      }
      // Colorful Georgian Jamestown houses clustered down at the foot of the cliff!
      b.box(-4.0, 0.65, 3.8, 2.4, 1.8, 2.0, 0xfef08a);
      b.box(-4.0, 2.45, 3.8, 2.5, 0.55, 2.1, 0xb91c1c);
      b.box(4.0, 0.65, 3.8, 2.4, 1.8, 2.0, 0xfbcfe8);
      b.box(4.0, 2.45, 3.8, 2.5, 0.55, 2.1, 0x334155);
      // Ladder Hill Fort stone signal tower crowning the summit
      b.box(0, 9.85, -4.2, 3.2, 1.6, 2.2, 0xd6cfc2);
      return true;
    }

    case 'shlongwood': {
      // Longwood House — iconic emerald-green-shuttered Georgian country residence where Emperor Napoleon Bonaparte spent his final exile (1815–1821)!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a); // Sweeping wind-swept Longwood Plateau lawn
      // Classic single-story pale-cream Georgian manor with dark-slate roofs & distinctive forest-green veranda lattice!
      b.box(0, 0.65, -0.8, 9.2, 2.8, 4.4, 0xfef3c7);
      b.box(0, 3.45, -0.8, 9.6, 1.3, 4.8, 0x334155);
      // Iconic projecting glass-and-green-timber billiard-room entrance portico!
      b.box(0, 0.65, 2.2, 3.4, 2.4, 2.0, 0x15803d);
      b.box(0, 3.05, 2.2, 3.7, 0.9, 2.3, 0x1e293b);
      b.box(0, 1.3, 3.25, 2.2, 1.2, 0.15, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      // White stone chimneys & French Tricolor flying over the French-owned historic estate!
      b.box(-3.2, 4.75, -0.8, 0.7, 1.3, 0.7, 0xe7e5e4);
      b.box(3.2, 4.75, -0.8, 0.7, 1.3, 0.7, 0xe7e5e4);
      b.box(-4.6, 0.65, 3.4, 0.18, 4.4, 0.18, 0xe2e8f0);
      b.box(-3.9, 4.35, 3.4, 0.45, 0.8, 0.14, 0x1d4ed8);
      b.box(-3.45, 4.35, 3.4, 0.45, 0.8, 0.14, 0xf8fafc);
      b.box(-3.0, 4.35, 3.4, 0.45, 0.8, 0.14, 0xdc2626);
      return true;
    }

    case 'shdianaspeak': {
      // Diana's Peak National Park (818 m, highest point on Saint Helena) — misty endemic tree-fern & cabbage-tree cloud forest ridge!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Steep jagged emerald volcanic summit ridge of Diana's Peak & Cuckold's Point
      b.box(0, 0.65, -0.6, 10.6, 3.6, 7.4, 0x166534);
      b.box(-1.6, 4.25, -0.8, 6.4, 2.8, 5.0, 0x15803d);
      b.box(-1.8, 7.05, -0.8, 3.4, 1.8, 3.0, 0x22c55e);
      // Endemic St. Helena giant tree ferns & flax-lined ridge walkway!
      for (const [fx, fy, fz] of [[-4.2, 4.25, 1.2], [3.4, 4.25, 0.4], [0.4, 7.05, -0.4]]) {
        b.box(fx, fy, fz, 0.35, 1.8, 0.35, 0x78350f);
        b.box(fx, fy + 1.8, fz, 2.2, 0.65, 2.2, 0x4ade80);
      }
      // Swirling Atlantic trade-wind mist bank hugging the 818 m summit
      b.box(1.8, 7.6, 1.4, 4.8, 0.85, 2.2, 0xf8fafc, { opacity: 0.72 });
      b.box(-1.8, 8.85, -0.8, 0.4, 1.2, 0.4, 0xe2e8f0); // trig summit pillar
      return true;
    }

    case 'shjonathan': {
      // Plantation House & Jonathan (born ~1832, World's Oldest Living Land Animal!) — Georgian governor's mansion & giant Seychelles tortoise!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a); // Lush manicured paddock lawn
      // Historic 1792 cream Georgian Governor's Plantation House behind
      b.box(0, 0.65, -3.2, 9.4, 3.6, 3.8, 0xfef3c7);
      b.box(0, 4.25, -3.2, 9.8, 1.2, 4.2, 0x334155);
      for (const wx of [-3.2, -1.6, 0, 1.6, 3.2]) {
        b.box(wx, 1.8, -1.25, 0.75, 1.4, 0.16, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.3 });
      }
      // Iconic centerpiece: JONATHAN the 190+-year-old Giant Tortoise grazing peacefully on the front lawn!
      b.box(0, 1.4, 2.2, 3.6, 2.1, 2.8, 0x57534e); // massive domed weathered shell!
      b.box(0, 3.5, 2.2, 2.4, 0.65, 2.0, 0x78716c);
      b.box(2.3, 1.8, 2.2, 1.2, 0.95, 0.95, 0x6b7280); // wise tortoise head stretching forward!
      for (const [lx, lz] of [[-1.2, 1.1], [-1.2, 3.3], [1.2, 1.1], [1.2, 3.3]]) {
        b.box(lx, 0.65, lz, 0.65, 0.9, 0.65, 0x44403c); // sturdy tortoise legs
      }
      return true;
    }

    case 'shheartfalls': {
      // Heart-Shaped Waterfall (James Valley) — dramatic sheer black basalt amphitheater plunging 90 m in a delicate heart-shaped curtain!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Concave amphitheater of dark volcanic cliff walls
      b.box(0, 0.65, -3.4, 11.4, 7.6, 4.0, 0x44403c);
      b.box(-4.4, 0.65, -1.2, 3.2, 6.4, 5.2, 0x57534e);
      b.box(4.4, 0.65, -1.2, 3.2, 6.4, 5.2, 0x57534e);
      // Iconic heart-shaped rim carving & slender 90-meter silver waterfall ribbon plunging down!
      b.box(-1.2, 6.2, -1.35, 2.2, 1.6, 0.35, 0x22c55e); // mossy left heart lobe
      b.box(1.2, 6.2, -1.35, 2.2, 1.6, 0.35, 0x22c55e); // mossy right heart lobe
      b.box(0, 1.0, -1.2, 1.6, 6.6, 0.45, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.55 });
      b.box(0, 0.65, 1.6, 5.8, 0.35, 5.0, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      return true;
    }

    case 'shhighknoll': {
      // 1799 High Knoll Fort — dramatic circular volcanic-stone fortress crowning a 584 m rocky peak overlooking the entire Atlantic island!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      // Towering conical 584 m hilltop crag
      b.box(0, 0.65, 0, 10.6, 2.6, 9.2, 0x78716c);
      b.box(0, 3.25, 0, 8.6, 1.4, 7.4, 0x57534e);
      // Thick circular basalt-stone Napoleonic-era redoubt fortress & inner cylindrical watch tower!
      b.box(0, 4.65, 0, 7.2, 2.6, 6.2, 0x9ca3af);
      b.box(0, 5.0, 0, 5.4, 2.4, 4.6, 0x4d7c0f); // grassy inner parade courtyard
      b.box(-1.2, 4.65, -1.2, 2.6, 4.4, 2.6, 0xd6cfc2); // stout round citadel tower!
      b.box(-1.2, 9.05, -1.2, 2.8, 0.5, 2.8, 0xa8a29e);
      // Historic coastal cannons peering over the parapets
      for (const cx of [-2.2, 0.8, 2.4]) {
        b.box(cx, 7.25, 3.1, 0.35, 0.35, 1.0, 0x1c1917);
      }
      return true;
    }

    case 'shlotspires': {
      // Lot (454 m) & Lot's Wife — twin dramatic jagged volcanic phonolite rock spires thrusting skyward above Sandy Bay's colorful volcanic amphitheater!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xb45309); // Colored Sandy Bay volcanic crater earths
      b.box(0, 0.65, 0, 11.4, 1.8, 9.6, 0x92400e);
      b.box(-2.8, 2.45, -1.0, 5.2, 1.6, 5.4, 0x65a30d); // green ridge saddle
      // Colossal towering vertical basalt plug "Lot" on the left!
      b.box(-2.6, 4.05, -1.0, 3.0, 4.4, 2.8, 0x57534e);
      b.box(-2.6, 8.45, -1.0, 2.0, 3.2, 2.0, 0x78716c);
      b.box(-2.6, 11.65, -1.0, 1.1, 1.6, 1.1, 0x94a3b8);
      // Slender dramatic twin needle "Lot's Wife" rising opposite on the right!
      b.box(3.2, 2.45, 0.8, 2.2, 3.6, 2.2, 0x57534e);
      b.box(3.2, 6.05, 0.8, 1.3, 3.4, 1.3, 0x78716c);
      b.box(3.2, 9.45, 0.8, 0.75, 1.6, 0.75, 0xa8a29e);
      return true;
    }

    // ==========================================
    // WESTERN SAHARA (7)
    // ==========================================
    case 'ehdakhladune': {
      // Dakhla Dune Blanche (White Dune) — surreal dazzling snow-white Saharan sand mountain plunging straight into an electric emerald kite-surf lagoon!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 }); // Dakhla Emerald Lagoon
      b.box(0, 0.42, 0.6, 11.8, 0.14, 8.8, 0x2dd4bf);
      // Iconic sweeping crescent mountain of pure white Saharan sand rising right out of the turquoise lagoon!
      b.box(-0.6, 0.5, -1.0, 8.6, 1.8, 6.2, 0xfefce8);
      b.box(-1.0, 2.3, -1.4, 6.2, 1.8, 4.4, 0xffffff);
      b.box(-1.4, 4.1, -1.6, 3.8, 1.5, 2.6, 0xfef9c3);
      // Vibrant colorful kitesurfing canopies soaring over the world-famous Dakhla wind lagoon!
      for (const [kx, ky, kz, col] of [[3.2, 4.2, 2.2, 0xf43f5e], [0.8, 5.2, 3.2, 0xfacc15], [-3.8, 4.6, 3.0, 0x38bdf8]]) {
        b.box(kx, ky, kz, 2.0, 0.45, 0.9, col, { emissive: col, emissiveIntensity: 0.35 });
        b.box(kx, 0.6, kz, 1.1, 0.15, 0.4, 0xf8fafc); // kiteboard
      }
      return true;
    }

    case 'ehdragonisland': {
      // Dragon Island (Île du Dragon, Dakhla Bay) — dramatic elongated ochre-and-white desert islet shaped like a reclining sea dragon amid neon shallows!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(0, 0.45, 0, 11.6, 0.2, 5.6, 0xfef9c3); // exposed low-tide sandbar
      // Sculpted desert sandstone island silhouette curving like a sleeping dragon in the lagoon!
      b.box(-3.8, 0.65, -0.4, 3.2, 2.4, 2.8, 0xd97706); // dragon head bluff!
      b.box(-0.6, 0.65, 0.0, 4.2, 3.4, 3.0, 0xea580c); // arched dragon back!
      b.box(2.8, 0.65, 0.4, 3.2, 1.8, 2.2, 0xd97706); // tapering dragon tail!
      b.box(4.8, 0.65, 0.8, 2.2, 0.65, 1.4, 0xfde68a); // white sandbar tail tip
      // Pink migrating flamingos wading in the shallow mirror flats
      for (const fx of [-2.4, 1.4, 3.6]) {
        b.box(fx, 0.65, 3.2, 0.35, 1.1, 0.35, 0xf472b6);
      }
      return true;
    }

    case 'ehlaayoune': {
      // Laayoune Grand Mosque & Mechouar — striking rose-terracotta Saharan minarets, domed arcades & rolling golden dunes!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xfde68a); // Golden Saharan sands
      // Smooth golden desert dune crest behind
      b.box(0, 0.65, -4.4, 12.6, 2.6, 2.8, 0xf59e0b);
      // Ceremonial stone plaza & warm terracotta-pink Saharan-Andalusian mosque complex
      b.box(0, 0.65, 0.6, 10.6, 0.35, 8.2, 0xe7dcc8);
      b.box(0, 1.0, -0.4, 7.6, 3.2, 5.2, 0xe11d48);
      b.box(0, 4.2, -0.4, 3.2, 2.0, 3.2, 0xf8fafc); // gleaming white ribbed main dome!
      b.box(0, 6.2, -0.4, 0.3, 1.0, 0.3, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Soaring square terracotta-and-white Saharan minaret with green-tile lantern!
      b.box(-3.6, 1.0, 2.4, 1.8, 7.6, 1.8, 0xf43f5e);
      b.box(-3.6, 8.6, 2.4, 1.3, 1.4, 1.3, 0x15803d);
      b.box(-3.6, 10.0, 2.4, 0.35, 0.9, 0.35, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Oasis date palms framing the sunlit square
      b.box(4.2, 1.0, 2.6, 0.35, 2.8, 0.35, 0x78350f);
      b.box(4.2, 3.8, 2.6, 1.9, 0.6, 1.9, 0x15803d);
      return true;
    }

    case 'ehboujdour': {
      // Historic 1950s Cap Boujdour Lighthouse — iconic 45-meter bold black-and-white striped octagonal tower guarding the "Cape of Fear"!
      b.box(0, 0, 3.6, 13.0, 0.45, 4.4, 0x0284c7); // Atlantic breakers
      b.box(0, 0, -2.0, 13.0, 0.75, 7.6, 0xd97706); // Rocky red-ochre desert headland
      // Whitewashed lighthouse keeper courtyard & coastal cliff wall
      b.box(0, 0.75, -1.8, 8.2, 1.6, 5.2, 0xf5f0e6);
      // Soaring 45 m octagonal Boujdour Lighthouse in bold alternating black & white maritime bands!
      b.box(0, 2.35, -1.8, 2.4, 2.0, 2.4, 0xf8fafc);
      b.box(0, 4.35, -1.8, 2.2, 2.0, 2.2, 0x18181b);
      b.box(0, 6.35, -1.8, 2.0, 2.0, 2.0, 0xf8fafc);
      b.box(0, 8.35, -1.8, 1.8, 2.0, 1.8, 0x18181b);
      b.box(0, 10.35, -1.8, 2.3, 0.45, 2.3, 0x94a3b8); // gallery
      b.box(0, 10.8, -1.8, 1.4, 1.3, 1.4, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      b.box(0, 12.1, -1.8, 1.5, 0.8, 1.5, 0xdc2626);
      return true;
    }

    case 'ehportorico': {
      // Plage Porto Rico (South of Dakhla) — dazzling golden Saharan dunes sweeping right down to turquoise Atlantic breakers & white desert camp tents!
      b.box(0, 0, -3.0, 13.0, 0.45, 5.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      b.box(0, 0.45, -0.1, 13.0, 0.14, 1.2, 0xe0f2fe); // crisp Atlantic surf
      b.box(0, 0, 2.6, 13.0, 0.65, 6.4, 0xfde047); // endless golden desert sands
      // Sculpted wind-rippled golden Saharan dunes rising behind the beach!
      b.box(-3.2, 0.65, 4.0, 6.2, 2.2, 3.4, 0xfacc15);
      b.box(3.4, 0.65, 4.2, 5.6, 1.8, 3.0, 0xf59e0b);
      // Iconic white Saharan nomadic khaima desert tents pitched right along the golden strand!
      for (const tx of [-2.4, 1.8]) {
        b.box(tx, 0.65, 1.6, 2.4, 1.5, 2.0, 0xf8fafc);
        b.box(tx, 2.15, 1.6, 1.2, 0.7, 1.0, 0xe2e8f0);
      }
      // Saharan camel resting peacefully by the surf
      b.box(4.4, 1.2, 1.8, 1.6, 1.1, 0.85, 0xb45309);
      b.box(4.4, 2.3, 1.8, 0.7, 0.6, 0.7, 0x92400e);
      return true;
    }

    case 'ehsmararuins': {
      // Historic Stone Desert Citadel & Zawiya of Smara (1898, built by Sheikh Ma al-'Aynayn) — honey-ochre Saharan fortress arches & domes!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6b07c); // Rocky hamada desert plateau
      // Fortified square stone perimeter walls & corner crenellated watchtowers
      b.box(0, 0.65, -3.4, 9.8, 3.4, 1.2, 0xb45309);
      b.box(-4.4, 0.65, 0.4, 1.2, 3.0, 7.6, 0x9a3412);
      b.box(4.4, 0.65, 0.4, 1.2, 3.0, 7.6, 0x9a3412);
      b.corners(4.2, 0.65, 1.8, 4.6, 1.8, 0xc2410c);
      // Historic arched Saharan stone mosque & Zawiya library ruin inside the court!
      b.box(0, 0.65, -0.6, 6.2, 3.2, 3.6, 0xd97706);
      for (const ax of [-1.8, 0, 1.8]) {
        b.box(ax, 0.8, 1.25, 1.1, 2.1, 0.25, 0x292524);
      }
      b.box(0, 3.85, -0.6, 2.4, 1.5, 2.4, 0xf5efe6); // whitewashed Zawiya dome
      return true;
    }

    case 'ehcapblanc': {
      // Cap Blanc (Ras Nouadhibou) — sheer sandstone sea cliffs & rocky caves sheltering the world's largest surviving colony of endangered Mediterranean Monk Seals!
      b.box(0, 0, 2.8, 13.0, 0.45, 6.0, 0x0369a1); // Deep Atlantic swells
      // Sheer ochre-and-ivory coastal sandstone cliffs punctured by sheltered sea caves!
      b.box(0, 0.45, -2.4, 12.2, 5.2, 5.6, 0xd6b07c);
      b.box(0, 5.65, -2.6, 12.0, 0.75, 5.2, 0xe7dcc8);
      // Sea-level cliff caves where endangered Monk Seals rest safely!
      b.box(-2.4, 0.5, 0.4, 2.8, 2.2, 1.2, 0x1c1917);
      b.box(2.6, 0.5, 0.4, 2.6, 2.0, 1.2, 0x1c1917);
      // Rocky wave shelf & sleek grey Mediterranean Monk Seals basking!
      b.box(0, 0.45, 1.6, 8.6, 0.55, 2.0, 0x78716c);
      for (const sx of [-2.4, 0.4, 2.8]) {
        b.box(sx, 1.0, 1.8, 1.9, 0.75, 0.9, 0x475569);
        b.box(sx + 0.9, 1.35, 1.8, 0.6, 0.55, 0.6, 0x64748b);
      }
      // Classic white coastal headland lighthouse perched atop Cap Blanc
      b.box(3.8, 6.4, -2.4, 1.3, 3.4, 1.3, 0xf8fafc);
      b.box(3.8, 9.8, -2.4, 1.1, 0.85, 1.1, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      return true;
    }

    // ==========================================
    // SOUTH GEORGIA & SOUTH SANDWICH ISLANDS (7)
    // ==========================================
    case 'gssalisbury': {
      // Salisbury Plain — Earth's most staggering wildlife spectacle: 200,000 golden-collared King Penguins blanketing a black-sand plain below towering snow glaciers!
      b.box(0, 0, 3.6, 13.0, 0.45, 4.4, 0x0369a1); // Sub-Antarctic Bay of Isles
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0x292524); // Black volcanic outwash plain
      // Towering snow-draped Allardyce Mountain glacier amphitheater behind!
      b.box(-3.4, 0.65, -4.2, 6.0, 4.8, 3.0, 0xe2e8f0);
      b.box(-3.6, 5.45, -4.4, 3.6, 2.6, 2.2, 0xffffff);
      b.box(3.4, 0.65, -4.2, 5.8, 5.4, 3.0, 0xbae6fd);
      b.box(3.4, 6.05, -4.4, 3.4, 2.8, 2.2, 0xffffff);
      // Vast dense tuxedo-and-gold army of King Penguins stretching across the entire plain!
      const positions: [number, number][] = [
        [-4.6, 0.4], [-3.2, -0.6], [-1.8, 0.8], [-0.4, -0.4], [1.0, 0.9], [2.4, -0.6], [3.8, 0.6], [4.8, -0.4],
        [-3.8, 2.0], [-1.2, 2.2], [1.6, 2.1], [4.0, 1.9],
      ];
      for (const [px, pz] of positions) {
        b.box(px, 0.65, pz, 0.72, 1.8, 0.68, 0x18181b);
        b.box(px, 0.75, pz + 0.2, 0.56, 1.4, 0.42, 0xf8fafc);
        b.box(px, 2.05, pz + 0.14, 0.64, 0.35, 0.56, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.4 });
      }
      return true;
    }

    case 'gsgrytviken': {
      // Grytviken — iconic 1913 white Norwegian Whalers' Church with black steeple, Sir Ernest Shackleton's grave & snow-clad peaks!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4d7c0f); // Sub-Antarctic tussac valley
      b.box(0, 0.65, -4.4, 12.6, 4.4, 2.8, 0xf1f5f9); // Snow-covered Mount Duse backdrop!
      // Iconic pre-fabricated 1913 white Norwegian Lutheran Whalers' Church with steep black roof & steeple!
      b.box(-1.2, 0.65, 0.0, 4.8, 3.2, 6.2, 0xf8fafc);
      b.box(-1.2, 3.85, 0.0, 5.2, 1.5, 6.6, 0x1e293b);
      b.box(-1.2, 5.35, 2.2, 1.6, 2.8, 1.6, 0xf8fafc); // crisp white steeple base
      b.box(-1.2, 8.15, 2.2, 1.2, 2.6, 1.2, 0x0f172a); // sharp black spire!
      // Sir Ernest Shackleton's revered granite headstone & white picket fence in the foreground!
      b.box(3.8, 0.65, 2.4, 3.2, 0.4, 2.8, 0xd6d3d1);
      b.box(3.8, 1.05, 2.2, 1.0, 1.8, 0.5, 0x475569); // Shackleton's granite monument
      b.box(3.8, 1.9, 2.48, 0.45, 0.45, 0.1, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      // Weathered rusted historic whaling slipway hull on left
      b.box(-4.8, 0.65, 2.6, 1.8, 1.2, 3.4, 0x9a3412);
      return true;
    }

    case 'gsstandrews': {
      // St. Andrews Bay — massive gleaming turquoise Heaney & Cook Glaciers pouring down onto a vast shoreline crowded with Southern Elephant Seals & King Penguins!
      b.box(0, 0, 3.6, 13.0, 0.45, 4.4, 0x0284c7); // Sub-Antarctic surf
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0x44403c); // Dark glacial moraine beach
      // Colossal crevassed electric-cyan & white tidewater glacier wall pouring down the valley!
      b.box(0, 0.65, -3.2, 11.4, 4.8, 4.4, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      b.box(-3.2, 5.45, -3.6, 4.4, 3.0, 3.4, 0xffffff);
      b.box(3.2, 5.45, -3.6, 4.4, 3.4, 3.4, 0xe0f2fe);
      // Giant 4-ton Southern Elephant Seal bulls roaring on the dark beach!
      b.box(-2.4, 0.65, 1.8, 3.2, 1.4, 1.6, 0x78716c);
      b.box(-0.9, 1.5, 1.8, 1.2, 1.2, 1.2, 0x57534e); // raised roaring bull head & proboscis!
      b.box(2.6, 0.65, 2.0, 2.8, 1.2, 1.4, 0x78716c);
      // King penguins gathered by the glacial melt stream
      for (const px of [-4.6, 0.6, 4.6]) {
        b.box(px, 0.65, 0.4, 0.7, 1.6, 0.65, 0x18181b);
        b.box(px, 1.9, 0.55, 0.6, 0.3, 0.5, 0xf97316);
      }
      return true;
    }

    case 'gsgoldharbour': {
      // Gold Harbour — jewel-box glacial amphitheater crowned by the dramatic blue Bertrab Hanging Glacier catching golden sunrise rays!
      b.box(0, 0, 3.6, 13.0, 0.45, 4.4, 0x0369a1);
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0x292524);
      // Sheer dark vertical granite cirque cliffs glowing warm gold at dawn!
      b.box(-4.2, 0.65, -2.8, 4.2, 6.8, 4.6, 0x57534e);
      b.box(4.2, 0.65, -2.8, 4.2, 6.4, 4.6, 0x57534e);
      // Dramatic Bertrab Hanging Glacier suspended high between the twin dark cliff walls!
      b.box(0, 3.6, -3.4, 5.2, 4.4, 3.4, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      b.box(0, 8.0, -3.6, 4.8, 1.6, 3.0, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 }); // golden dawn summit light!
      // Glowing meltwater lagoon & King Penguins + Gentoo colony on the beach
      b.box(0, 0.65, 0.6, 6.6, 0.3, 3.2, 0x0ea5e9);
      for (const px of [-3.6, -1.6, 1.6, 3.6]) {
        b.box(px, 0.65, 2.6, 0.7, 1.7, 0.65, 0x18181b);
        b.box(px, 2.0, 2.75, 0.6, 0.3, 0.5, 0xf97316);
      }
      return true;
    }

    case 'gsfortunabay': {
      // Fortuna Bay — dramatic icy fjord & snow pass where Ernest Shackleton, Frank Worsley & Tom Crean descended during their epic 1916 rescue crossing!
      b.box(0, 0, 3.4, 13.0, 0.45, 4.8, 0x0284c7); // Fortuna Bay fjord
      b.box(0, 0, -2.2, 13.0, 0.65, 7.2, 0xe2e8f0); // Snow-swept glacial saddle
      // Dramatic twin jagged snow-clad peaks framing Shackleton's historic pass!
      b.box(-3.8, 0.65, -3.0, 5.0, 5.8, 4.6, 0xf8fafc);
      b.box(3.8, 0.65, -3.0, 5.0, 5.4, 4.6, 0xf1f5f9);
      // Iconic Shackleton Waterfall chute where the three explorers lowered themselves on a rope!
      b.box(0, 0.9, -2.6, 1.8, 4.2, 0.7, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      // Three heroic miniature explorer figures striding across the snowfield toward Stromness!
      for (const [ex, ez] of [[-1.6, 1.4], [0, 1.8], [1.6, 2.2]]) {
        b.box(ex, 0.65, ez, 0.55, 1.4, 0.55, 0x78350f);
        b.box(ex, 2.05, ez, 0.45, 0.45, 0.45, 0xfef3c7);
      }
      return true;
    }

    case 'gsprionisland': {
      // Prion Island (Bay of Isles) — predator-free tussac islet with wooden boardwalk & giant Wandering Albatrosses (3.5 m wingspan!) on nests!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0369a1);
      // Lush emerald tussac-grass dome of rat-free Prion Island!
      b.box(0, 0.45, -0.4, 10.6, 2.8, 8.6, 0x4d7c0f);
      b.box(0, 3.25, -0.6, 8.8, 1.2, 6.8, 0x65a30d);
      // Protective wooden conservation boardwalk climbing across the ridge
      b.box(0, 4.45, 1.6, 1.4, 0.35, 5.6, 0x92400e);
      // Colossal snow-white Wandering Albatross with 3.5-meter wingspan gliding over its fluffy seated chick!
      b.box(0, 7.6, -0.8, 8.2, 0.35, 1.1, 0xf8fafc); // World's widest bird wingspan!
      b.box(-3.6, 7.65, -0.8, 1.4, 0.36, 1.12, 0x18181b); // black wingtips
      b.box(3.6, 7.65, -0.8, 1.4, 0.36, 1.12, 0x18181b);
      b.box(0, 7.4, -0.6, 1.3, 0.75, 2.2, 0xffffff); // body
      // Fluffy giant chick sitting on mossy tussac nest bowl below
      b.box(-2.8, 4.45, -1.4, 1.6, 0.7, 1.6, 0x78350f);
      b.box(-2.8, 5.15, -1.4, 1.2, 1.2, 1.2, 0xe2e8f0);
      return true;
    }

    case 'gsmountpaget': {
      // Mount Paget (2,935 m) — highest summit in all of South Georgia & the entire British Overseas Territories, soaring in pure glacier ice!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0369a1); // Southern Ocean
      // Massive glacier-carved Allardyce Range snow massif rising straight from the sea!
      b.box(0, 0.5, -0.4, 11.6, 2.6, 9.2, 0x475569);
      b.box(0, 3.1, -0.6, 9.6, 2.8, 7.4, 0xe2e8f0);
      b.box(0, 5.9, -0.8, 7.2, 2.8, 5.4, 0xf8fafc);
      // Dramatic twin-saddled 2,935 m snow-and-ice summit crest of Mount Paget!
      b.box(-1.2, 8.7, -0.8, 3.8, 2.6, 3.2, 0xffffff);
      b.box(2.0, 8.7, -0.8, 2.6, 2.0, 2.6, 0xf1f5f9);
      // Glowing glacial blue icefall apron & drifting Antarctic cloud ring
      b.box(-1.0, 3.4, 3.4, 4.2, 3.2, 1.2, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      b.box(3.4, 7.0, 1.8, 3.6, 0.7, 1.8, 0xffffff, { opacity: 0.7 });
      return true;
    }

    // ==========================================
    // BRITISH INDIAN OCEAN TERRITORY (7)
    // ==========================================
    case 'iodiegogarcia': {
      // Diego Garcia — unmistakable giant horseshoe-shaped coral atoll enclosing a dazzling neon-turquoise 21 km Indian Ocean lagoon!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0369a1); // Deep Indian Ocean
      // Electric turquoise enclosed inner lagoon
      b.box(0, 0.45, 0.4, 8.2, 0.25, 8.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.38 });
      // Unmistakable V/U-shaped horseshoe coral-sand & palm ribbon enclosing west, south, and east!
      b.box(-4.4, 0.5, 0.2, 2.0, 0.6, 9.2, 0xfefce8); // West arm
      b.box(-4.4, 1.1, 0.2, 1.3, 0.4, 8.4, 0x16a34a);
      b.box(4.4, 0.5, 0.2, 2.0, 0.6, 9.2, 0xfefce8); // East arm
      b.box(4.4, 1.1, 0.2, 1.3, 0.4, 8.4, 0x16a34a);
      b.box(0, 0.5, 4.2, 10.8, 0.6, 2.2, 0xfefce8); // Southern horseshoe curve
      b.box(0, 1.1, 4.2, 9.8, 0.4, 1.4, 0x15803d);
      // Iconic miniature coconut palms & tiny East Point coral islet at the lagoon entrance
      b.box(0, 0.5, -4.4, 2.6, 0.5, 1.6, 0xfef9c3);
      for (const [px, pz] of [[-4.4, -2.6], [-4.4, 2.6], [4.4, -2.2], [4.4, 2.8], [0, 4.2]]) {
        b.box(px, 1.5, pz, 0.28, 1.8, 0.28, 0x78350f);
        b.box(px, 3.3, pz, 1.4, 0.45, 1.4, 0x22c55e);
      }
      return true;
    }

    case 'iosalomonatoll': {
      // Salomon Islands Atoll (Boddam & Île Takamaka) — pristine emerald palm ring encircling a crystal sapphire sanctuary lagoon!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0284c7);
      // Luminous turquoise circular inner coral lagoon
      b.box(0, 0.45, 0, 7.6, 0.28, 7.0, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      // Necklace of pristine curved palm-covered coral islets ringing the atoll!
      const islets: [number, number, number, number][] = [
        [-4.2, -2.0, 2.2, 3.6],
        [4.2, -2.2, 2.2, 3.4],
        [-3.6, 3.2, 3.6, 2.0],
        [3.6, 3.0, 3.4, 2.0],
        [0, -4.2, 3.8, 1.8],
      ];
      for (const [ix, iz, iw, id] of islets) {
        b.box(ix, 0.5, iz, iw, 0.5, id, 0xfefce8);
        b.box(ix, 1.0, iz, iw * 0.72, 0.45, id * 0.72, 0x16a34a);
        b.box(ix, 1.45, iz, 0.28, 2.0, 0.28, 0x78350f);
        b.box(ix, 3.45, iz, 1.5, 0.5, 1.5, 0x22c55e);
      }
      return true;
    }

    case 'ioperosbanhos': {
      // Peros Banhos Atoll — spectacular 27 km circular necklace of 32 untouched coral islands & blazing orange-pink reef gardens!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0369a1);
      // Giant glowing turquoise reef lagoon
      b.box(0, 0.45, 0, 8.8, 0.25, 8.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.32 });
      // Dense ring of miniature emerald-and-white coral motus circling the rim
      const ring: [number, number][] = [
        [-4.8, 0], [-4.0, -3.0], [-1.6, -4.4], [1.6, -4.4], [4.0, -3.0],
        [4.8, 0], [4.0, 3.0], [1.6, 4.4], [-1.6, 4.4], [-4.0, 3.0],
      ];
      for (const [rx, rz] of ring) {
        b.box(rx, 0.5, rz, 1.6, 0.45, 1.5, 0xfefce8);
        b.box(rx, 0.95, rz, 1.1, 0.5, 1.0, 0x15803d);
      }
      // Vibrant underwater coral pinnacles glowing in the center lagoon
      b.box(-1.2, 0.65, -0.6, 1.6, 0.55, 1.4, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.3 });
      b.box(1.6, 0.65, 1.2, 1.4, 0.55, 1.4, 0xf43f5e, { emissive: 0xe11d48, emissiveIntensity: 0.3 });
      return true;
    }

    case 'iogreatchagos': {
      // Great Chagos Bank — world's largest coral atoll structure (12,642 km²!), giant submerged reef wall & gliding manta ray!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0284c7);
      // Vast submerged aquamarine coral reef bank & colorful coral bommie spires!
      b.box(0, 0.45, 0, 10.8, 0.3, 9.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(-3.6, 0.75, -2.4, 2.8, 1.2, 2.4, 0xf97316); // vibrant staghorn coral pinnacle
      b.box(3.6, 0.75, 2.2, 2.6, 1.1, 2.4, 0xa855f7); // purple brain coral spire
      b.box(-3.2, 0.75, 2.8, 2.2, 0.9, 2.0, 0xfacc15); // golden reef terrace
      // Tiny Eagle Island sand cay at top-right rim
      b.box(3.8, 0.75, -3.2, 2.6, 0.6, 2.0, 0xfefce8);
      b.box(3.8, 1.35, -3.2, 1.8, 0.6, 1.4, 0x16a34a);
      // Majestic Giant Oceanic Manta Ray gliding gracefully through the crystal Chagos reef!
      b.box(0, 2.8, 0, 4.4, 0.3, 2.4, 0x1e293b);
      b.box(0, 2.82, 0.2, 2.0, 0.34, 1.6, 0xf8fafc); // white shoulder chevrons!
      b.box(0, 2.8, -2.0, 0.2, 0.2, 2.2, 0x1e293b); // whip tail
      return true;
    }

    case 'ioegmontatoll': {
      // Egmont Atoll (Six Islands) — luminous blindingly bright turquoise shallow coral sand flats & emerald lagoon pass!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0284c7);
      // Oval reef apron & dazzling electric-cyan sandy lagoon shallows
      b.box(0, 0.45, 0, 11.0, 0.25, 7.6, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.4 });
      // Six elongated coral-sand & coconut-palm islets linked by low-tide white sandbars!
      for (const [ex, ez] of [[-4.2, 2.2], [-1.6, 2.8], [1.4, 2.8], [4.0, 2.0], [2.4, -2.4], [-2.4, -2.4]]) {
        b.box(ex, 0.7, ez, 2.2, 0.45, 1.5, 0xffffff);
        b.box(ex, 1.15, ez, 1.5, 0.45, 1.0, 0x16a34a);
        b.box(ex, 1.6, ez, 0.22, 1.6, 0.22, 0x78350f);
        b.box(ex, 3.2, ez, 1.2, 0.4, 1.2, 0x22c55e);
      }
      return true;
    }

    case 'ionelsonsisland': {
      // Nelson's Island — strictly protected uninhabited Chagos seabird citadel teeming with tens of thousands of Red-Footed Boobies & Sooty Terns!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      // Elongated pristine coral-sand island carpeted in lush coastal shrubs
      b.box(0, 0.45, 0, 10.6, 0.55, 5.2, 0xfefce8);
      b.box(0, 1.0, 0, 8.8, 0.75, 3.6, 0x15803d);
      // Dense flock of gleaming white Indian Ocean seabirds (boobies & noddies) perched and wheeling overhead!
      for (const [bx, by, bz] of [[-3.4, 4.2, -1.2], [-1.0, 5.4, 0.6], [1.6, 4.8, -0.8], [3.6, 5.6, 1.0], [0, 6.2, -1.8]]) {
        b.box(bx, by, bz, 2.0, 0.22, 0.65, 0xf8fafc); // soaring seabird wings
        b.box(bx, by - 0.05, bz, 0.55, 0.35, 0.9, 0xffffff);
      }
      // Seated nesting boobies along the white beach rim
      for (const nx of [-3.6, -1.2, 1.4, 3.6]) {
        b.box(nx, 1.0, 2.0, 0.55, 0.75, 0.55, 0xf8fafc);
        b.box(nx, 1.0, 2.25, 0.3, 0.2, 0.3, 0xef4444); // bright red booby feet!
      }
      return true;
    }

    case 'iothreebrothers': {
      // Three Brothers & Resurgent Island — iconic trio of emerald-tufted coral islands standing in single file on the western edge of Great Chagos Bank!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0284c7);
      b.box(0, 0.42, 0, 11.6, 0.16, 6.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.32 });
      // Three perfectly aligned coral sand & palm brother islands (North, Middle, South Brother)!
      for (const [bx, bz, bw] of [[-4.0, -1.4, 2.8], [0, 0.0, 3.2], [4.0, 1.4, 2.8]]) {
        b.box(bx, 0.55, bz, bw, 0.55, bw * 0.85, 0xfefce8);
        b.box(bx, 1.1, bz, bw * 0.72, 0.65, bw * 0.62, 0x16a34a);
        b.box(bx, 1.75, bz, 0.3, 2.2, 0.3, 0x78350f);
        b.box(bx, 3.95, bz, 1.7, 0.55, 1.7, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // FRENCH SOUTHERN & ANTARCTIC LANDS (7)
    // ==========================================
    case 'tfkerguelen': {
      // Kerguelen ("Desolation Islands") — iconic dark-basalt Arch of Port-Christmas & soaring glacier-capped 1,850 m Mount Ross volcano!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0369a1); // Roaring Forties Southern Ocean
      // Towering snow-draped conical peak of Mount Ross (1,850 m) rising in background!
      b.box(-2.8, 0.45, -3.2, 6.4, 3.8, 4.4, 0x3f3f46);
      b.box(-2.8, 4.25, -3.4, 4.4, 3.2, 3.2, 0xe2e8f0);
      b.box(-2.8, 7.45, -3.5, 2.4, 2.2, 2.0, 0xffffff);
      // Iconic double-legged dark basalt sea arch of Port-Christmas (historic 1776 Captain Cook anchorage)!
      b.box(0.6, 0.45, 2.0, 1.8, 4.8, 2.2, 0x27272a);
      b.box(4.6, 0.45, 2.0, 1.8, 4.8, 2.2, 0x27272a);
      b.box(2.6, 4.4, 2.0, 5.8, 1.4, 2.2, 0x3f3f46);
      b.box(2.6, 5.8, 2.0, 5.4, 0.55, 1.9, 0x4d7c0f); // Kerguelen cabbage green crest!
      return true;
    }

    case 'tfcrozet': {
      // Crozet Archipelago (Baie Américaine, Île de la Possession) — Earth's highest concentration of seabirds & over half a million King Penguins!
      b.box(0, 0, 3.6, 13.0, 0.45, 4.4, 0x0284c7);
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0x27272a); // Black basalt pebble shore
      // Dramatic emerald-and-basalt volcanic ridges of Île de la Possession behind!
      b.box(0, 0.65, -4.0, 12.2, 4.2, 3.2, 0x3f3f46);
      b.box(0, 4.85, -4.2, 10.6, 1.4, 2.6, 0x4d7c0f);
      // Throng of golden-collared Crozet King Penguins + sleek Orca dorsal fin cruising offshore!
      for (const [px, pz] of [[-4.4, 0.6], [-2.6, -0.4], [-0.8, 0.8], [1.0, -0.2], [2.8, 0.8], [4.4, -0.2], [-1.8, 2.0], [1.8, 2.0]]) {
        b.box(px, 0.65, pz, 0.72, 1.8, 0.68, 0x18181b);
        b.box(px, 0.75, pz + 0.2, 0.56, 1.4, 0.42, 0xf8fafc);
        b.box(px, 2.05, pz + 0.14, 0.64, 0.35, 0.56, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.4 });
      }
      // Iconic Crozet surfing Orca whale fin gliding along the black beach surf!
      b.box(0.4, 0.45, 4.2, 2.8, 0.75, 1.1, 0x09090b);
      b.box(0.4, 1.2, 4.2, 0.55, 1.4, 0.25, 0x18181b); // tall orca dorsal fin!
      b.box(1.1, 0.7, 4.78, 0.7, 0.35, 0.1, 0xf8fafc); // white eye patch
      return true;
    }

    case 'tfsaintpaul': {
      // Île Saint-Paul — one of the most astonishing geological landforms on Earth: a perfectly circular volcanic crater breached cleanly to the sea!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0369a1); // Deep Southern Indian Ocean
      // Circular emerald-and-basalt volcanic crater ring walls with narrow breached sea entrance on right!
      b.box(0, 0.45, -4.2, 9.8, 3.6, 2.2, 0x44403c); // north crater wall
      b.box(0, 4.05, -4.2, 9.4, 0.6, 2.0, 0x4d7c0f);
      b.box(0, 0.45, 4.2, 9.8, 3.4, 2.2, 0x44403c); // south crater wall
      b.box(0, 3.85, 4.2, 9.4, 0.6, 2.0, 0x4d7c0f);
      b.box(-4.4, 0.45, 0, 2.2, 4.0, 9.6, 0x3f3f46); // west crater wall
      b.box(-4.4, 4.45, 0, 2.0, 0.65, 9.2, 0x65a30d);
      // Breached eastern sea gate pillars framing the lagoon channel!
      b.box(4.4, 0.45, -2.8, 2.0, 3.0, 2.4, 0x57534e);
      b.box(4.4, 0.45, 2.8, 2.0, 3.0, 2.4, 0x57534e);
      // Calm, luminous turquoise flooded volcanic caldera lagoon inside!
      b.box(0, 0.5, 0, 6.8, 0.3, 6.4, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.4 });
      // Iconic offshore La Quille sea stack spire guarding the crater mouth
      b.box(5.6, 0.45, -4.2, 1.2, 3.2, 1.2, 0x27272a);
      return true;
    }

    case 'tfamsterdam': {
      // Amsterdam Island (Île Amsterdam) — dramatic 700 m vertical Entrecasteaux Cliffs, rare Phylica arborea grove & endemic Amsterdam Albatross!
      b.box(0, 0, 3.4, 13.0, 0.45, 4.8, 0x0369a1);
      // Colossal sheer layered dark basalt Entrecasteaux Sea Cliffs plunging 700 m straight into the Southern Indian Ocean!
      b.box(0, 0.45, -2.0, 12.0, 5.6, 6.4, 0x3f3f46);
      b.box(0, 6.05, -2.0, 11.8, 0.85, 6.2, 0x4d7c0f); // misty Plateau des Tourbières top
      // Rare surviving grove of gnarled endemic Phylica arborea trees (the only native tree in the entire French Southern Lands!)
      for (const tx of [-3.6, -1.8, 3.4]) {
        b.box(tx, 6.9, -2.4, 0.4, 1.5, 0.4, 0x78350f);
        b.box(tx, 8.4, -2.4, 1.8, 1.1, 1.6, 0x15803d);
      }
      // Critically endangered giant Amsterdam Albatross soaring past the sheer basalt cliffs!
      b.box(0.4, 8.8, 1.6, 6.2, 0.3, 0.95, 0x78350f); // chocolate-brown upper wings!
      b.box(0.4, 8.6, 1.7, 1.1, 0.6, 1.8, 0xf8fafc); // white chest
      return true;
    }

    case 'tfportfrancais': {
      // Port-aux-Français (Kerguelen) — colorful sub-Antarctic French scientific research station, glowing red-and-white weather dome & Marion Dufresne supply ship!
      b.box(0, 0, 3.6, 13.0, 0.45, 4.4, 0x0284c7); // Gulf of Morbihan fjord
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0x65a30d); // Sub-Antarctic coastal tundra
      // Bright international-orange & crisp white insulated sub-Antarctic science modules!
      b.box(-3.2, 0.65, -2.4, 4.2, 2.0, 2.6, 0xf97316);
      b.box(-3.2, 2.65, -2.4, 4.4, 0.4, 2.8, 0x334155);
      b.box(2.2, 0.65, -2.8, 3.8, 1.8, 2.4, 0xf8fafc);
      // Geodesic white-and-red satellite tracking radome & meteorological tower!
      b.box(3.4, 2.45, -2.8, 2.0, 2.0, 2.0, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.35 });
      b.box(-0.2, 0.65, -3.2, 0.35, 5.2, 0.35, 0xdc2626);
      // Iconic red-and-white French polar supply vessel Marion Dufresne anchored in the bay!
      b.box(0.6, 0.5, 3.6, 5.2, 1.0, 1.5, 0xdc2626);
      b.box(-0.6, 1.5, 3.6, 2.2, 1.2, 1.3, 0xf8fafc);
      b.box(2.2, 1.5, 3.6, 1.4, 0.45, 1.3, 0xfacc15); // helipad deck
      return true;
    }

    case 'tfeuropaisland': {
      // Europa Island (Mozambique Channel) — emerald mangrove-centered coral atoll famed as the Western Indian Ocean's greatest Green Sea Turtle sanctuary!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      // Circular white coral-sand beach encircling an emerald euphorbia & mangrove interior lagoon!
      b.box(0, 0.45, 0, 10.2, 0.5, 9.2, 0xfefce8);
      b.box(0, 0.95, 0, 8.2, 0.45, 7.4, 0x15803d);
      b.box(0.8, 1.15, -0.4, 4.4, 0.3, 4.0, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 }); // interior mangrove lagoon!
      // Trio of giant Green Sea Turtles crawling across the bright coral sand to nest!
      for (const [tx, tz] of [[-3.6, 2.6], [0.4, 3.8], [3.8, 2.4]]) {
        b.box(tx, 0.95, tz, 1.3, 0.45, 1.0, 0x166534);
        b.box(tx + 0.75, 1.0, tz, 0.45, 0.35, 0.4, 0x4d7c0f);
      }
      return true;
    }

    case 'tfjuandenova': {
      // Juan de Nova Island — surreal crescent of luminous neon-turquoise coral sandbars, coconut groves & historic rusted lighthouse/guano pier!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(0, 0.42, 0, 11.8, 0.16, 7.6, 0x67e8f9); // vast shallow turquoise coral apron
      // Sweeping snow-white crescent sand island with lush emerald casuarina & palm heart
      b.box(0, 0.55, 0.2, 10.2, 0.45, 4.2, 0xffffff);
      b.box(-0.4, 1.0, 0.2, 7.6, 0.4, 2.6, 0x16a34a);
      // Graceful island palms & tiny historic white coral-stone lighthouse beacon
      b.box(-2.8, 1.4, 0.2, 1.1, 3.4, 1.1, 0xf8fafc);
      b.box(-2.8, 4.8, 0.2, 1.2, 0.75, 1.2, 0xdc2626);
      for (const px of [-0.4, 1.8, 3.4]) {
        b.box(px, 1.4, 0.2, 0.28, 2.4, 0.28, 0x78350f);
        b.box(px, 3.8, 0.2, 1.6, 0.5, 1.6, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // HEARD ISLAND & MCDONALD ISLANDS (7)
    // ==========================================
    case 'hmmawsonpeak': {
      // Mawson Peak / Big Ben (2,745 m, UNESCO) — Australia's highest mountain outside Antarctica: a colossal ice-armored active volcano glowing with lava above the Southern Ocean!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0369a1); // Stormy Southern Ocean
      // Massive dark volcanic basalt sea plinth & gleaming white Big Ben glacier dome!
      b.box(0, 0.45, 0, 11.2, 1.8, 10.0, 0x27272a);
      b.box(0, 2.25, 0, 9.8, 2.6, 8.8, 0xe2e8f0);
      b.box(0, 4.85, 0, 7.6, 2.6, 6.8, 0xf8fafc);
      b.box(0, 7.45, 0, 5.2, 2.4, 4.6, 0xffffff);
      // Active smoking 2,745 m Mawson Peak summit cone with glowing molten magma crater!
      b.box(0, 9.85, 0, 2.8, 1.6, 2.6, 0x3f3f46);
      b.box(0, 11.45, 0, 1.6, 0.5, 1.6, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.0 });
      b.box(0.4, 12.6, -0.3, 2.2, 1.2, 1.8, 0xf1f5f9, { opacity: 0.65 }); // volcanic steam plume!
      // Glowing cyan glacier ice tongues spilling down to sea level
      b.box(3.4, 2.0, 3.4, 2.2, 4.2, 1.4, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      return true;
    }

    case 'hmatlascove': {
      // Atlas Cove — historic 1947 ANARE sub-Antarctic research base huts beside a turquoise glacial lagoon & snow-draped Azorella Peninsula!
      b.box(0, 0, 3.0, 13.0, 0.45, 5.6, 0x0284c7); // Atlas Cove glacial bay
      b.box(0, 0, -2.4, 13.0, 0.65, 6.8, 0x292524); // Black volcanic basalt beach
      // Snow-covered volcanic crater hills behind the lagoon
      b.box(-3.6, 0.65, -4.0, 5.4, 3.8, 3.2, 0xf1f5f9);
      b.box(3.6, 0.65, -4.0, 5.4, 3.2, 3.2, 0xe2e8f0);
      // Iconic historic 1947 weathered orange-and-green ANARE geodesic expedition huts!
      b.box(-2.4, 0.65, -0.6, 3.0, 1.7, 2.2, 0xf97316);
      b.box(-2.4, 2.35, -0.6, 2.4, 0.6, 1.8, 0xea580c);
      b.box(1.8, 0.65, -0.8, 2.8, 1.5, 2.0, 0x15803d);
      // Floating glowing blue glacial brash ice floes in Atlas Cove
      b.box(-2.2, 0.5, 3.6, 2.2, 0.5, 1.6, 0xe0f2fe);
      b.box(2.4, 0.5, 2.8, 2.6, 0.65, 1.8, 0xbae6fd);
      return true;
    }

    case 'hmspitbay': {
      // Elephant Spit (Spit Bay) — extraordinary 10 km razor-narrow black-sand peninsula teeming with thousands of King Penguins & giant Elephant Seals!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0369a1); // Swirling Southern Ocean
      // Long dramatic tapering volcanic black-sand spit curving straight into the surf!
      b.box(-1.6, 0.45, 0, 9.6, 0.65, 4.4, 0x292524);
      b.box(4.4, 0.45, 0, 3.4, 0.45, 2.4, 0x44403c); // tapering spit tip!
      // White foaming breakers along both sides of the narrow spit
      b.box(0, 0.48, 2.5, 11.4, 0.14, 0.9, 0xe0f2fe);
      b.box(0, 0.48, -2.5, 11.4, 0.14, 0.9, 0xe0f2fe);
      // Massive Southern Elephant Seal bull & huddle of golden-collared King Penguins!
      b.box(-3.6, 1.1, 0, 2.8, 1.3, 1.5, 0x78716c);
      b.box(-2.2, 1.7, 0, 1.0, 1.0, 1.1, 0x57534e);
      for (const [px, pz] of [[-0.2, -0.8], [0.8, 0.8], [2.0, -0.5], [3.0, 0.6]]) {
        b.box(px, 1.1, pz, 0.68, 1.7, 0.65, 0x18181b);
        b.box(px, 2.35, pz + 0.14, 0.6, 0.35, 0.55, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.4 });
      }
      return true;
    }

    case 'hmcompton': {
      // Compton Glacier Terminus — colossal 60-meter electric-turquoise tidewater glacier icefalls calving gleaming icebergs into Compton Lagoon!
      b.box(0, 0, 3.2, 13.0, 0.45, 5.2, 0x0284c7); // Iceberg-choked glacial lagoon
      // Towering shattered electric-blue & snow-white tidewater glacier cliff face!
      b.box(0, 0.45, -2.6, 12.2, 6.2, 5.4, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.38 });
      b.box(-3.4, 6.65, -3.2, 4.6, 2.4, 3.8, 0xffffff);
      b.box(3.4, 6.65, -3.2, 4.6, 2.8, 3.8, 0xe0f2fe);
      b.box(0, 2.4, -0.1, 2.4, 3.8, 0.7, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.5 }); // deep blue crevasse!
      // Newly calved sculptural turquoise & white icebergs drifting across the lagoon!
      b.box(-3.2, 0.5, 3.2, 2.8, 1.8, 2.2, 0xe0f2fe);
      b.box(2.6, 0.5, 3.8, 3.2, 1.5, 2.0, 0xbae6fd, { emissive: 0x7dd3fc, emissiveIntensity: 0.3 });
      return true;
    }

    case 'hmlaurens': {
      // Laurens Peninsula & Mount Anzac (715 m) — razor-sheer dark basalt sea cliffs capped by glistening glacial ice shelves & Macaroni Penguin rookeries!
      b.box(0, 0, 3.4, 13.0, 0.45, 4.8, 0x0369a1);
      // Dramatic vertical dark volcanic escarpment of Mount Anzac rising cleanly from crashing swells!
      b.box(0, 0.45, -2.0, 11.4, 5.6, 6.2, 0x27272a);
      b.box(-1.6, 6.05, -2.4, 7.2, 2.4, 4.6, 0xf8fafc); // hanging summit ice cap!
      b.box(3.6, 6.05, -2.0, 3.4, 1.6, 4.0, 0xbae6fd);
      // Bright yellow-crested Macaroni Penguins lining the rocky shore ledge!
      b.box(0, 0.45, 1.4, 9.6, 0.85, 1.8, 0x44403c);
      for (const mx of [-3.4, -1.2, 1.2, 3.4]) {
        b.box(mx, 1.3, 1.6, 0.7, 1.5, 0.65, 0x18181b);
        b.box(mx, 2.6, 1.75, 0.95, 0.25, 0.35, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      }
      return true;
    }

    case 'hmshagisland': {
      // Shag Island & Sail Rock — dramatic jagged volcanic sea stacks shooting straight out of the wild Southern Ocean off northern Heard Island!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0369a1); // Wild white-capped Southern Ocean
      // Foaming white ocean swell collars around the basalt sea stacks
      b.box(-2.2, 0.48, -0.6, 5.6, 0.16, 4.6, 0xe0f2fe);
      b.box(3.4, 0.48, 1.2, 4.2, 0.16, 3.8, 0xe0f2fe);
      // Towering cathedral-like jet-black basalt stack of Shag Island!
      b.box(-2.2, 0.5, -0.6, 4.0, 4.2, 3.2, 0x27272a);
      b.box(-2.2, 4.7, -0.6, 2.6, 3.6, 2.2, 0x3f3f46);
      b.box(-2.2, 8.3, -0.6, 1.4, 2.0, 1.4, 0xe2e8f0); // snow-frosted spire tip!
      // Slender needle stack "Sail Rock" standing dramatically beside it!
      b.box(3.4, 0.5, 1.2, 2.4, 4.4, 2.2, 0x1c1917);
      b.box(3.4, 4.9, 1.2, 1.4, 3.2, 1.4, 0x3f3f46);
      // Soaring Antarctic prions & Heard Island shags wheeling around the stacks
      b.box(0.8, 7.6, -1.8, 1.6, 0.2, 0.55, 0xf8fafc);
      b.box(-4.2, 6.8, 2.4, 1.5, 0.2, 0.5, 0xf8fafc);
      return true;
    }

    case 'hmmcdonald': {
      // McDonald Islands — Earth's youngest growing volcanic islands (doubled in size by eruptions since 1992!), steaming obsidian cone & emerald sea!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0284c7); // Steaming Sub-Antarctic Ocean
      // Fresh jet-black volcanic tuff & lava apron expanding into the waves!
      b.box(0, 0.45, 0, 10.4, 1.4, 8.6, 0x18181b);
      b.box(0.6, 1.85, -0.2, 7.4, 2.2, 6.4, 0x27272a);
      b.box(0.8, 4.05, -0.4, 4.6, 2.4, 4.2, 0x3f3f46);
      // Active glowing molten fissure & billowing white volcanic fumarole plume!
      b.box(0.8, 6.45, -0.4, 2.2, 0.75, 2.0, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      b.box(-1.6, 1.6, 2.4, 1.4, 2.4, 1.2, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.75 }); // fresh glowing lava flow!
      b.box(1.0, 7.8, -0.4, 2.6, 1.6, 2.2, 0xf8fafc, { opacity: 0.7 });
      b.box(1.8, 9.6, -0.8, 3.4, 1.4, 2.6, 0xe2e8f0, { opacity: 0.55 });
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
