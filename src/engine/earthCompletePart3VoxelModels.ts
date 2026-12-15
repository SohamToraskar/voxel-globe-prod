import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Earth Complete Part 3 (70 models):
// Cook Islands, New Caledonia, Tonga, British Virgin Islands, Isle of Man,
// Benin, Burkina Faso, Burundi, Central African Republic, Comoros
export function buildEarthCompletePart3VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // COOK ISLANDS (7)
    // ==========================================
    case 'ckaitutaki': {
      // Aitutaki One Foot Island (Tapuaetai) — neon-turquoise lagoon sandbar, leaning coconut palms & passport post hut!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(0, 0.4, 0, 10.2, 0.15, 8.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.3 }); // shallow neon reef
      // Foot-shaped ivory white coral sandbar island!
      b.box(-0.6, 0.5, 0.4, 6.4, 0.45, 4.2, 0xfefce8);
      b.box(2.6, 0.5, -0.8, 3.2, 0.38, 2.2, 0xfef9c3); // curving sandbar toe
      // Lush tropical palm islet core & iconic thatched One Foot Island passport stamp hut
      b.box(-1.2, 0.95, 0.4, 4.2, 0.4, 2.8, 0x22c55e);
      b.box(-1.6, 1.35, 0.4, 1.8, 1.35, 1.6, 0x92400e);
      b.box(-1.6, 2.7, 0.4, 2.2, 0.65, 2.0, 0xd97706); // thatched roof
      // Tall swaying coconut palms leaning over the turquoise shallows
      for (const [px, pz, ph] of [[-2.6, -0.6, 3.4], [0.4, 1.2, 3.8], [1.4, -0.6, 3.0]]) {
        b.box(px, 1.0, pz, 0.35, ph, 0.35, 0x78350f);
        b.box(px + 0.3, 1.0 + ph, pz, 2.0, 0.55, 2.0, 0x16a34a);
      }
      // Lagoon tour catamaran anchored in the crystal shallows
      b.box(3.8, 0.55, 2.8, 2.4, 0.45, 1.3, 0xf8fafc);
      b.box(3.8, 1.0, 2.8, 0.2, 2.2, 1.1, 0xfacc15);
      return true;
    }

    case 'ckmurilagoon': {
      // Rarotonga Muri Lagoon — four emerald coral motus, glass-bottom kayaks & dramatic green volcanic backdrop
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      b.box(0, 0.42, 1.0, 12.2, 0.12, 7.6, 0x22d3ee);
      // Volcanic emerald Rarotonga peaks behind Muri Beach
      b.box(-3.0, 0.45, -4.0, 6.0, 3.6, 3.4, 0x15803d);
      b.box(-3.0, 4.05, -4.2, 3.2, 2.2, 2.2, 0x166534);
      b.box(3.2, 0.45, -4.2, 5.4, 3.0, 3.0, 0x16a34a);
      // White sandy Muri beachfront & two palm-covered offshore motu islets
      b.box(0, 0.5, -2.0, 12.4, 0.45, 2.0, 0xfef9c3);
      for (const [mx, mz] of [[-3.4, 3.2], [3.6, 2.8]]) {
        b.box(mx, 0.5, mz, 3.0, 0.5, 2.4, 0xfefce8);
        b.box(mx, 1.0, mz, 2.2, 0.55, 1.8, 0x15803d);
        b.box(mx, 1.55, mz, 0.32, 2.2, 0.32, 0x78350f);
        b.box(mx, 3.75, mz, 1.8, 0.5, 1.8, 0x22c55e);
      }
      // Colorful tropical kayaks paddling across the turquoise lagoon!
      b.box(-0.6, 0.58, 1.2, 1.9, 0.3, 0.65, 0xf97316);
      b.box(1.4, 0.58, 2.4, 1.9, 0.3, 0.65, 0xfacc15);
      return true;
    }

    case 'ckteruamanga': {
      // Te Rua Manga ("The Needle") — iconic 413 m jagged volcanic basalt spire piercing Rarotonga's lush cloud forest!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Steep emerald jungle ridges framing the Cross-Island Track
      b.box(-3.8, 0.65, -0.8, 4.8, 3.8, 7.6, 0x166534);
      b.box(3.8, 0.65, -0.8, 4.8, 3.4, 7.6, 0x15803d);
      b.box(0, 0.65, -0.6, 6.2, 4.4, 5.4, 0x166534);
      // Iconic sheer vertical black-grey basalt monolith spire ("The Needle") thrusting skyward!
      b.box(0, 5.05, -0.6, 2.8, 3.4, 2.6, 0x44403c);
      b.box(0, 8.45, -0.6, 1.9, 3.2, 1.8, 0x57534e);
      b.box(0, 11.65, -0.6, 1.1, 2.2, 1.1, 0x78716c);
      // Swirling white tropical cloud wisp hugging the needle base
      b.box(2.0, 6.6, 0.8, 2.6, 0.75, 1.6, 0xf8fafc, { opacity: 0.7 });
      // Tropical tree ferns & hibiscus trail along foreground ridge
      for (const [fx, fz] of [[-2.4, 3.6], [2.4, 3.8], [0, 3.2]]) {
        b.box(fx, 0.65, fz, 0.35, 1.2, 0.35, 0x78350f);
        b.box(fx, 1.85, fz, 1.6, 0.55, 1.6, 0x22c55e);
      }
      return true;
    }

    case 'ckanatakitaki': {
      // Atiu's Anatakitaki makatea coral-limestone cathedral cave glowing with emerald pool & nesting kopeka swiftlets
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Raised fossilized coral makatea jungle cliff & cavernous archway
      b.box(-4.2, 0.65, -1.0, 4.0, 6.4, 8.2, 0x78716c);
      b.box(4.2, 0.65, -1.0, 4.0, 6.4, 8.2, 0x78716c);
      b.box(0, 5.65, -1.6, 11.6, 1.6, 7.0, 0x57534e);
      b.box(0, 7.25, -1.6, 11.8, 0.8, 7.2, 0x166534); // jungle canopy atop the makatea!
      // Glowing emerald-turquoise subterranean cave pool!
      b.box(0, 0.65, 0.4, 5.8, 0.35, 7.8, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.45 });
      // Hanging limestone stalactites & hanging banyan roots
      for (const sx of [-2.2, -0.8, 0.8, 2.2]) {
        b.box(sx, 3.6, 0.6, 0.45, 2.2, 0.45, 0xd6cfc2);
      }
      // Warm candlelit wooden explorer deck & tiny swiftlets perched high
      b.box(0, 1.0, 3.6, 3.2, 0.3, 1.6, 0x92400e);
      b.box(-1.0, 1.3, 3.6, 0.3, 0.55, 0.3, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(1.0, 1.3, 3.6, 0.3, 0.55, 0.3, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      return true;
    }

    case 'ckwigmores': {
      // Wigmore's (Papua) Waterfall cascading down mossy black volcanic basalt into an emerald rainforest plunge pool
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Lush moss-covered volcanic cliff wall
      b.box(0, 0.65, -3.2, 11.4, 6.8, 4.4, 0x44403c);
      b.box(-3.8, 0.65, -1.4, 3.6, 5.2, 5.2, 0x166534);
      b.box(3.8, 0.65, -1.4, 3.6, 4.8, 5.2, 0x15803d);
      // Sparkling terraced white-and-cyan rainforest waterfall curtain!
      b.box(0, 1.0, -0.8, 2.8, 6.4, 0.65, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(0, 3.8, -0.5, 3.2, 0.8, 0.9, 0x57534e); // mid basalt cascade ledge
      // Emerald swimming hole & misty splash ring
      b.box(0, 0.65, 2.0, 7.6, 0.35, 5.4, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.35 });
      b.box(0, 1.0, -0.3, 3.6, 0.3, 1.4, 0xf0f9ff);
      // Tropical red ginger & palm fronds framing the pool
      for (const [px, pz] of [[-4.4, 2.8], [4.4, 2.8]]) {
        b.box(px, 0.65, pz, 0.35, 2.2, 0.35, 0x78350f);
        b.box(px, 2.85, pz, 1.8, 0.6, 1.8, 0x22c55e);
      }
      return true;
    }

    case 'ckblackrock': {
      // Tuoro (Black Rock) — sacred jagged jet-black volcanic basalt spires jutting directly out of sparkling white sand & cyan surf
      b.box(0, 0, -2.6, 13.0, 0.45, 6.4, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      b.box(0, 0, 3.0, 13.0, 0.65, 5.6, 0xfefce8); // powdery white coral beach
      b.box(0, 0.45, 0.2, 13.0, 0.14, 0.9, 0xe0f2fe);
      // Dramatic jet-black sculpted basalt rock monoliths rising out of the turquoise shallows!
      b.box(-1.6, 0.5, -1.2, 4.2, 3.6, 3.4, 0x18181b);
      b.box(-1.8, 4.1, -1.2, 2.6, 2.2, 2.2, 0x27272a);
      b.box(2.4, 0.5, -0.4, 3.2, 2.6, 2.8, 0x1c1917);
      b.box(2.6, 3.1, -0.4, 1.8, 1.4, 1.6, 0x27272a);
      b.box(-4.2, 0.5, 0.6, 2.2, 1.8, 2.0, 0x27272a);
      // Golden sunset reflection strip & leaning shoreline palm
      b.box(0, 0.52, -4.6, 6.0, 0.12, 1.6, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(4.8, 0.65, 3.6, 0.35, 3.2, 0.35, 0x78350f);
      b.box(4.6, 3.85, 3.6, 2.0, 0.55, 2.0, 0x16a34a);
      return true;
    }

    case 'ckpunanganui': {
      // Vibrant Saturday Punanga Nui Cultural Market in Avarua — colorful tropical awnings, Polynesian drum stage & flower stalls!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6d3d1);
      b.box(0, 0.6, -4.6, 13.0, 0.25, 2.4, 0x0ea5e9); // Avarua oceanfront edge
      // Iconic central wooden Polynesian cultural performance stage with peaked island roof
      b.box(0, 0.6, -1.6, 5.2, 0.8, 3.4, 0x92400e);
      for (const sx of [-2.2, 2.2]) {
        b.box(sx, 1.4, -0.2, 0.35, 2.6, 0.35, 0x78350f);
        b.box(sx, 1.4, -3.0, 0.35, 2.6, 0.35, 0x78350f);
      }
      b.box(0, 4.0, -1.6, 5.8, 0.9, 3.8, 0xd97706);
      b.box(0, 4.9, -1.6, 4.0, 0.6, 2.4, 0xb45309);
      // Row of brightly colored market canopies (hibiscus pink, mango orange, turquoise, sunshine yellow)
      const stalls: [number, number, number][] = [
        [-4.4, 2.6, 0xf43f5e],
        [-1.5, 2.8, 0xfacc15],
        [1.5, 2.8, 0x06b6d4],
        [4.4, 2.6, 0xf97316],
      ];
      for (const [sx, sz, col] of stalls) {
        b.box(sx, 0.6, sz, 2.2, 1.1, 1.8, 0xfef3c7); // stall counter
        b.box(sx, 2.4, sz, 2.5, 0.45, 2.2, col, { emissive: col, emissiveIntensity: 0.2 });
        b.box(sx - 1.0, 0.6, sz, 0.2, 1.8, 0.2, 0x78350f);
        b.box(sx + 1.0, 0.6, sz, 0.2, 1.8, 0.2, 0x78350f);
      }
      return true;
    }

    // ==========================================
    // NEW CALEDONIA (7)
    // ==========================================
    case 'ncheartofvoh': {
      // World-famous natural Heart of Voh — lush emerald mangrove swamp opening into a perfect sculpted heart shape!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0d9488); // Coastal lagoon shallows
      // Dense deep-emerald mangrove forest surrounding the heart clearing
      b.box(0, 0.5, 0, 12.2, 0.85, 11.0, 0x14532d);
      // Sculpted pale turquoise-and-sand tidal salt flat forming a crystal-clear HEART silhouette!
      b.box(-1.6, 0.95, -1.4, 3.2, 0.5, 3.2, 0x99f6e4, { emissive: 0x2dd4bf, emissiveIntensity: 0.3 }); // left lobe
      b.box(1.6, 0.95, -1.4, 3.2, 0.5, 3.2, 0x99f6e4, { emissive: 0x2dd4bf, emissiveIntensity: 0.3 }); // right lobe
      b.box(0, 0.95, 0.4, 5.2, 0.5, 2.4, 0x5eead4, { emissive: 0x14b8a6, emissiveIntensity: 0.25 }); // mid heart
      b.box(0, 0.95, 2.2, 3.2, 0.5, 1.8, 0x99f6e4); // lower taper
      b.box(0, 0.95, 3.4, 1.4, 0.5, 1.2, 0xccfbf1); // heart tip!
      // Raised green mangrove foliage clusters outlining the heart rim
      for (const [mx, mz] of [[-4.8, -3.6], [4.8, -3.6], [-4.8, 2.6], [4.8, 2.6], [0, -4.4]]) {
        b.box(mx, 1.35, mz, 2.0, 1.1, 2.0, 0x15803d);
      }
      return true;
    }

    case 'ncisleofpines': {
      // Isle of Pines Piscine Naturelle — crystalline emerald-turquoise coral pool ringed by towering columnar Cook pines!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      // Protective natural coral-limestone reef barrier creating the calm Piscine Naturelle!
      b.box(0, 0.5, -4.2, 12.2, 1.4, 2.4, 0xd6cfc2);
      b.box(-5.0, 0.5, 0, 2.4, 1.2, 10.6, 0xe7dfd1);
      b.box(5.0, 0.5, 0, 2.4, 1.2, 10.6, 0xe7dfd1);
      // Powdery white sand bottom & crystal turquoise natural aquarium water
      b.box(0, 0.5, 0.6, 7.6, 0.3, 8.2, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.4 });
      b.box(0, 0.65, 4.4, 10.2, 0.45, 2.4, 0xfefce8); // white sand shore
      // Iconic tall, ultra-slender columnar Araucaria (Cook Island) pines standing like emerald candles!
      for (const [px, pz, ph] of [[-4.8, -3.8, 6.2], [-4.4, 2.6, 5.4], [4.8, -3.4, 6.6], [4.6, 2.8, 5.6], [-2.2, -4.2, 5.8], [2.4, -4.0, 5.2]]) {
        b.box(px, 1.6, pz, 0.35, ph, 0.35, 0x5c3a21);
        b.box(px, 2.4, pz, 1.1, ph - 0.8, 1.1, 0x166534);
        b.box(px, 2.4 + ph - 0.8, pz, 0.7, 0.8, 0.7, 0x15803d);
      }
      return true;
    }

    case 'ncamedee': {
      // Iconic 1865 snow-white 56-meter cast-iron Phare Amédée Lighthouse crowning a tiny white-sand coral atoll!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      // Tiny oval coral sand atoll islet & turquoise reef halo
      b.box(0, 0.45, 0, 8.8, 0.35, 7.4, 0x67e8f9);
      b.box(0, 0.75, 0, 6.6, 0.45, 5.4, 0xfefce8);
      b.box(0, 1.2, 0, 4.6, 0.3, 3.8, 0x16a34a);
      // Soaring 56 m tapered gleaming white cast-iron lighthouse tower!
      b.box(0, 1.5, -0.2, 2.2, 2.6, 2.2, 0xf8fafc);
      b.box(0, 4.1, -0.2, 1.8, 3.2, 1.8, 0xffffff);
      b.box(0, 7.3, -0.2, 1.45, 3.2, 1.45, 0xf8fafc);
      // Observation gallery balcony, crimson lantern dome & glowing maritime beacon!
      b.box(0, 10.5, -0.2, 2.2, 0.45, 2.2, 0x1e293b);
      b.box(0, 10.95, -0.2, 1.3, 1.3, 1.3, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      b.box(0, 12.25, -0.2, 1.5, 0.9, 1.5, 0xdc2626);
      // Keeper's cottage & coconut palms beside the tower
      b.box(-2.2, 1.2, 1.2, 1.6, 1.0, 1.4, 0xf8fafc);
      b.box(-2.2, 2.2, 1.2, 1.7, 0.4, 1.5, 0xb91c1c);
      b.box(2.2, 1.2, 1.2, 0.3, 2.2, 0.3, 0x78350f);
      b.box(2.2, 3.4, 1.2, 1.6, 0.5, 1.6, 0x22c55e);
      return true;
    }

    case 'nctjibaou': {
      // Renzo Piano's world-renowned Jean-Marie Tjibaou Cultural Centre — 10 soaring curved iroko-wood Kanak "cases" shells!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      b.box(0, 0.55, 4.2, 13.0, 0.25, 3.2, 0x0284c7); // Magenta Bay lagoon
      // Sleek stone ceremonial pathway linking the wooden sail pavilions
      b.box(0, 0.55, -0.4, 11.8, 0.35, 3.8, 0xd6d3d1);
      // Iconic row of soaring ribbed curved wooden Kanak-inspired sail shells of rising heights!
      const shells: [number, number, number][] = [
        [-4.2, 6.2, -0.8],
        [-1.6, 8.6, -1.0],
        [1.2, 7.4, -0.8],
        [4.0, 9.4, -1.0],
      ];
      for (const [sx, sh, sz] of shells) {
        // Curved laminated iroko timber ribs rising dramatically above steel-glass base
        b.box(sx, 0.9, sz, 2.2, 2.4, 2.4, 0x38bdf8, { opacity: 0.8 });
        b.box(sx, 0.9, sz - 0.8, 2.2, sh, 0.55, 0x92400e); // tall curved wooden shell back!
        b.box(sx - 0.95, 0.9, sz, 0.45, sh * 0.82, 2.0, 0xb45309); // curved side ribs
        b.box(sx + 0.95, 0.9, sz, 0.45, sh * 0.82, 2.0, 0xb45309);
        // Horizontal wooden louvre slats catching Pacific breezes
        b.box(sx, sh * 0.65, sz - 0.5, 2.3, 0.25, 0.8, 0xd97706);
        b.box(sx, sh * 0.85, sz - 0.6, 2.1, 0.25, 0.7, 0xd97706);
      }
      return true;
    }

    case 'nchienghene': {
      // Hienghène Bay's unmistakable 60-meter black-limestone "La Poule Couveuse" (Brooding Hen) sea stack!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Dramatic sculpted jet-black jagged karst limestone "Brooding Hen" floating in the turquoise bay!
      b.box(-0.6, 0.5, 0, 7.4, 2.8, 4.4, 0x27272a); // heavy brooding body
      b.box(-3.6, 2.8, 0, 2.2, 2.4, 2.4, 0x3f3f46); // raised tail feathers!
      b.box(2.6, 2.8, 0, 2.0, 3.6, 2.2, 0x27272a); // tall proud hen neck!
      b.box(3.2, 6.2, 0, 1.8, 1.5, 1.8, 0x3f3f46); // hen head!
      b.box(4.3, 6.5, 0, 0.85, 0.6, 0.7, 0x52525b); // pointed beak!
      // Tuft of tropical green vegetation clinging to the limestone crest
      b.box(-1.2, 3.3, 0, 3.6, 0.65, 2.8, 0x166534);
      // Background Hienghène coastal cliff & white reef foam
      b.box(0, 0.5, -4.8, 12.6, 3.6, 2.2, 0x14532d);
      b.box(-0.4, 0.52, 0, 8.6, 0.14, 5.4, 0xe0f2fe);
      return true;
    }

    case 'ncouvea': {
      // Ouvéa Atoll — 25 km ribbon of blindingly pure white powder sand curving beside translucent aquamarine waters & Mouli Bridge
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(0, 0.42, -1.8, 13.0, 0.14, 5.6, 0x67e8f9); // blindingly clear lagoon shallows
      // Long sweeping snowy-white powder sand crescent (Fayaoué Beach)
      b.box(0, 0.5, 2.2, 13.0, 0.55, 4.4, 0xffffff);
      b.box(0, 1.05, 4.4, 13.0, 0.45, 2.2, 0x22c55e); // palm-lined coastal fringe
      // Iconic white concrete Mouli Bridge arching over the turquoise lagoon channel on right
      b.box(3.4, 0.9, -2.0, 5.6, 0.45, 1.3, 0xf8fafc);
      b.box(1.4, 0.45, -2.0, 0.6, 0.7, 1.2, 0xe2e8f0);
      b.box(5.4, 0.45, -2.0, 0.6, 0.7, 1.2, 0xe2e8f0);
      // Graceful coconut palm row leaning over the snow-white beach
      for (const px of [-4.8, -2.2, 0.6, 3.4]) {
        b.box(px, 1.3, 4.0, 0.32, 3.0, 0.32, 0x78350f);
        b.box(px, 4.3, 3.8, 1.9, 0.55, 1.9, 0x16a34a);
      }
      return true;
    }

    case 'ncblueriver': {
      // Parc Provincial de la Rivière Bleue — surreal drowned white ghost-tree forest standing in turquoise water & giant 1,000-year Kauri!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xb91c1c); // Rich crimson-ochre nickel-laterite earth!
      // Surreal Drowned Forest turquoise reservoir
      b.box(0, 0.65, 1.4, 12.2, 0.35, 6.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      // Bleached ghostly white drowned tree trunks emerging dramatically from turquoise water!
      for (const [gx, gz, gh] of [[-4.0, 2.4, 3.4], [-1.8, 0.8, 4.2], [1.4, 2.8, 3.8], [4.0, 1.2, 3.2]]) {
        b.box(gx, 0.9, gz, 0.45, gh, 0.45, 0xf1f5f9);
        b.box(gx + 0.45, 0.9 + gh * 0.7, gz, 0.9, 0.25, 0.25, 0xe2e8f0);
      }
      // Colossal 1,000-year-old Grand Kaori giant conifer towering on crimson hillside behind!
      b.box(-1.2, 0.65, -3.6, 2.2, 6.8, 2.2, 0x78350f);
      b.box(-1.2, 7.45, -3.6, 5.4, 2.6, 4.6, 0x14532d);
      // Rare flightless silver-grey Kagu bird (New Caledonia's national icon!) on foreground bank
      b.box(3.4, 0.65, 4.8, 0.85, 1.1, 0.85, 0xe2e8f0);
      b.box(3.4, 1.75, 4.8, 0.5, 0.5, 0.7, 0xf97316); // orange bill & crest
      return true;
    }

    // ==========================================
    // TONGA (7)
    // ==========================================
    case 'tohaamonga': {
      // Ha'amonga 'a Maui ("Burden of Maui") — monumental 13th-century 40-ton coral-limestone Polynesian Stonehenge trilithon!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a); // Lush Tongatapu green lawn
      // Ceremonial grass approach & royal stone seat (Maka Fa'akinanga)
      b.box(0, 0.65, 0, 9.6, 0.25, 7.6, 0x22c55e);
      // Twin massive 5.2-meter weathered coral-limestone upright monoliths!
      b.box(-2.4, 0.9, 0, 1.8, 5.6, 1.5, 0xd6cfc2);
      b.box(2.4, 0.9, 0, 1.8, 5.6, 1.5, 0xd6cfc2);
      // Giant 6-meter carved mortised horizontal coral lintel stone spanning the uprights!
      b.box(0, 6.1, 0, 7.2, 1.45, 1.7, 0xe7dfd1);
      // Solstice alignment notch on top of the lintel catching golden dawn rays
      b.box(0, 7.55, 0, 0.7, 0.35, 1.4, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Surrounding tropical coconut palms & Tongan hibiscus shrubs
      for (const [px, pz] of [[-4.8, -3.4], [4.8, -3.2], [-4.6, 3.6]]) {
        b.box(px, 0.65, pz, 0.35, 3.2, 0.35, 0x78350f);
        b.box(px, 3.85, pz, 2.0, 0.6, 2.0, 0x15803d);
      }
      return true;
    }

    case 'tovavauwhales': {
      // Vava'u Archipelago — sheltered sapphire lagoon islands where giant Humpback Whales breach & nurse newborn calves!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Emerald coral-limestone Vava'u outer islands framing the calm nursery bay
      b.box(-4.4, 0.5, -3.6, 3.8, 2.2, 3.4, 0x15803d);
      b.box(4.4, 0.5, -3.4, 3.8, 1.9, 3.6, 0x16a34a);
      // Dramatic breaching Humpback Whale arching gracefully out of sapphire water with white pectoral fins!
      b.box(-0.6, 0.8, 0.4, 4.8, 2.0, 2.4, 0x1e293b); // massive whale body
      b.box(-3.0, 2.2, 0.4, 1.8, 1.2, 3.4, 0x334155); // sculpted tail fluke rising!
      b.box(1.4, 1.8, 1.9, 2.2, 0.5, 1.4, 0xf8fafc); // iconic long white humpback flipper!
      b.box(1.4, 1.8, -1.1, 2.2, 0.5, 1.4, 0xf8fafc);
      // Sparkling whale spout & splash ring
      b.box(1.6, 2.8, 0.4, 0.45, 2.2, 0.45, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.6 });
      b.box(-0.4, 0.52, 0.4, 6.8, 0.16, 4.4, 0xe0f2fe);
      // Playful little humpback calf swimming beside mother!
      b.box(2.8, 0.6, 3.4, 2.2, 0.9, 1.1, 0x334155);
      return true;
    }

    case 'tomapublowholes': {
      // Mapu 'a Vaea ("Chief's Whistles") — 5 km jagged coral reef shelf erupting with 30-meter foaming ocean geysers!
      b.box(0, 0, -2.6, 13.0, 0.5, 6.4, 0x0369a1); // Deep crashing Pacific ocean swells
      // Terraced dark coral-limestone coastal shelf punctured by blowhole vents
      b.box(0, 0.5, 2.4, 13.0, 1.8, 6.6, 0x57534e);
      b.box(0, 2.3, 4.2, 13.0, 0.7, 3.0, 0x15803d); // pandanus cliff edge
      // Spectacular row of soaring 30-meter white ocean geysers shooting straight up through coral vents!
      for (const [gx, gh, gz] of [[-4.0, 5.4, 0.6], [-1.2, 7.6, 0.2], [1.8, 6.4, 0.8], [4.4, 4.8, 0.4]]) {
        b.box(gx, 2.3, gz, 0.9, gh, 0.9, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.55 });
        b.box(gx, 2.3 + gh, gz, 1.8, 0.9, 1.8, 0xffffff, { opacity: 0.85 }); // billowing mist plume!
      }
      // Crashing turquoise surf edge
      b.box(0, 0.55, -0.8, 13.0, 0.45, 1.4, 0xe0f2fe);
      return true;
    }

    case 'toroyalpalace': {
      // Historic 1867 Victorian-Pacific white-and-crimson wooden Royal Palace of Tonga overlooking Nuku'alofa's waterfront!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a); // Royal emerald palace grounds
      b.box(0, 0.65, 4.8, 13.0, 0.3, 2.0, 0x0ea5e9); // Waterfront edge
      // White Victorian two-story timber Royal Palace with wrap-around verandas & crimson gables!
      b.box(0, 0.65, -0.8, 8.6, 3.8, 5.4, 0xf8fafc);
      b.box(0, 2.4, 1.95, 8.2, 0.35, 0.5, 0xd6d3d1); // upper veranda railing
      // Iconic crimson-red hipped metal roof with white dormer gables & royal turret!
      b.box(0, 4.45, -0.8, 9.2, 1.5, 6.0, 0xdc2626);
      b.box(0, 5.95, -0.8, 6.6, 1.1, 3.8, 0xb91c1c);
      b.box(0, 4.45, 2.1, 2.4, 2.2, 0.8, 0xf8fafc); // front royal entrance pediment
      // Tall Norfolk pines framing the palace lawn & Tongan crimson flag
      b.box(0, 7.05, -0.8, 0.2, 2.0, 0.2, 0xe2e8f0);
      b.box(0.8, 8.25, -0.8, 1.5, 0.85, 0.15, 0xdc2626);
      for (const px of [-5.2, 5.2]) {
        b.box(px, 0.65, 1.8, 0.4, 1.4, 0.4, 0x78350f);
        b.box(px, 2.05, 1.8, 1.5, 4.2, 1.5, 0x166534);
      }
      return true;
    }

    case 'toswallowscave': {
      // Swallows Cave (Kapa Island, Vava'u) — towering limestone sea-cathedral arch illuminated by electric sapphire light!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 });
      // Massive vaulted coral-limestone sea cavern rising straight out of the ocean
      b.box(-4.4, 0.5, -0.8, 3.6, 7.0, 8.6, 0x78716c);
      b.box(4.4, 0.5, -0.8, 3.6, 7.0, 8.6, 0x78716c);
      b.box(0, 6.2, -1.6, 12.2, 1.8, 7.4, 0x57534e);
      b.box(0, 8.0, -1.6, 12.0, 0.9, 7.2, 0x15803d); // jungle cap atop cavern
      // Glowing electric-blue underwater grotto floor inside the cathedral arch!
      b.box(0, 0.55, -0.6, 5.6, 0.25, 7.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 });
      // Mineral-streaked orange & cream stalactites inside the arch
      for (const sx of [-2.2, 0, 2.2]) {
        b.box(sx, 4.4, 0.8, 0.55, 2.0, 0.55, 0xd97706);
      }
      // Small white snorkel boat gliding right into the sunlit sea cave!
      b.box(0, 0.8, 3.4, 1.8, 0.45, 2.8, 0xf8fafc);
      return true;
    }

    case 'toeuacliffs': {
      // 'Eua Island — Tonga's ancient 40-million-year volcanic island with sheer emerald rainforest cliffs & Li'angahuo 'a Maui Natural Bridge!
      b.box(0, 0, 3.8, 13.0, 0.5, 4.0, 0x0369a1);
      // Towering sheer eastern limestone cliffs blanketed in ancient rainforest
      b.box(0, 0.5, -1.6, 12.0, 5.4, 6.8, 0x78716c);
      b.box(0, 5.9, -1.6, 12.0, 1.0, 6.8, 0x166534);
      // Iconic natural stone Li'angahuo 'a Maui Land Bridge arch carved through the jungle gorge!
      b.box(-2.8, 0.5, 0.8, 2.2, 4.6, 2.2, 0xa8a29e);
      b.box(2.8, 0.5, 0.8, 2.2, 4.6, 2.2, 0xa8a29e);
      b.box(0, 4.4, 0.8, 7.8, 1.3, 2.2, 0x9ca3af);
      b.box(0, 5.7, 0.8, 7.6, 0.5, 2.0, 0x15803d);
      // Giant 800-year-old Ovava banyan tree crowning the cliff plateau
      b.box(-2.4, 6.9, -2.4, 1.4, 2.4, 1.4, 0x78350f);
      b.box(-2.4, 9.3, -2.4, 4.2, 1.8, 3.6, 0x15803d);
      return true;
    }

    case 'topangaimotu': {
      // Pangaimotu Coral Sand Cay — idyllic white-sand island off Nuku'alofa with iconic half-sunken rusty snorkel shipwreck!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      // White coral sand cay & lush central palm grove
      b.box(-1.6, 0.45, 0.4, 7.2, 0.5, 6.4, 0xfefce8);
      b.box(-1.8, 0.95, 0.4, 5.0, 0.45, 4.4, 0x22c55e);
      // Cozy beach fales & tall palms
      b.box(-2.2, 1.4, 0.6, 2.0, 1.3, 1.8, 0x92400e);
      b.box(-2.2, 2.7, 0.6, 2.4, 0.6, 2.2, 0xd97706);
      for (const [px, pz] of [[-3.6, -1.0], [-0.4, -1.2], [-3.4, 2.0]]) {
        b.box(px, 1.4, pz, 0.3, 2.8, 0.3, 0x78350f);
        b.box(px, 4.2, pz, 1.8, 0.5, 1.8, 0x16a34a);
      }
      // Iconic rust-red Pangaimotu snorkel shipwreck tilted in the turquoise reef just offshore!
      b.box(3.8, 0.5, -1.6, 3.2, 1.4, 1.6, 0x9a3412);
      b.box(4.6, 1.9, -1.6, 1.2, 1.2, 1.2, 0xb45309);
      b.box(3.2, 1.9, -1.6, 0.25, 2.0, 0.25, 0x78350f);
      return true;
    }

    // ==========================================
    // BRITISH VIRGIN ISLANDS (7)
    // ==========================================
    case 'vgthebaths': {
      // The Baths (Virgin Gorda) — colossal house-sized smooth granite boulders creating sunlit turquoise sea grottoes & Devil's Bay!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(0, 0.45, 2.0, 12.2, 0.35, 7.2, 0xfef9c3); // golden-white sand grotto floor
      b.box(0, 0.55, -0.4, 6.4, 0.3, 4.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 }); // Cathedral grotto pool!
      // Colossal leaning smooth pale-grey granite batholith boulders forming cathedral arches!
      b.box(-3.6, 0.6, -0.8, 4.4, 4.8, 4.2, 0xa8a29e);
      b.box(-3.8, 5.4, -1.0, 3.2, 1.8, 3.0, 0x9ca3af);
      b.box(3.4, 0.6, -1.0, 4.6, 5.4, 4.4, 0x9ca3af);
      b.box(3.6, 6.0, -1.2, 3.0, 1.6, 2.8, 0xa8a29e);
      // Giant capstone granite boulder bridging overhead to create the famous grotto tunnel!
      b.box(-0.2, 4.8, -1.4, 4.6, 2.6, 3.6, 0xbdb7ab);
      // Tropical palms poking out between the giant boulders
      b.box(-4.8, 0.8, 3.2, 0.32, 3.0, 0.32, 0x78350f);
      b.box(-4.8, 3.8, 3.2, 1.9, 0.55, 1.9, 0x16a34a);
      b.box(4.8, 0.8, 3.4, 0.32, 2.6, 0.32, 0x78350f);
      b.box(4.8, 3.4, 3.4, 1.7, 0.55, 1.7, 0x22c55e);
      return true;
    }

    case 'vgwhitebay': {
      // White Bay (Jost Van Dyke) — dazzling sugar-white Caribbean crescent, anchored sailboats & legendary Soggy Dollar beach bar!
      b.box(0, 0, -2.2, 13.0, 0.45, 7.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(0, 0.42, 0.8, 13.0, 0.14, 1.6, 0x67e8f9);
      b.box(0, 0.5, 3.2, 13.0, 0.6, 5.2, 0xffffff); // sugar-white White Bay sand!
      // Lush emerald hillside rising behind the beach bar
      b.box(0, 1.1, 4.8, 13.0, 1.4, 2.0, 0x15803d);
      // Iconic bright Caribbean wooden Soggy Dollar beach bar & turquoise roof + hammocks!
      b.box(-1.6, 1.1, 2.8, 3.8, 1.8, 2.2, 0xfef3c7);
      b.box(-1.6, 2.9, 2.8, 4.2, 0.65, 2.6, 0x0ea5e9);
      b.box(2.6, 1.1, 3.2, 1.6, 0.25, 0.65, 0xf97316); // beach lounge chair
      // White Caribbean catamarans anchored cleanly in the calm turquoise bay!
      for (const [bx, bz] of [[-3.2, -2.6], [2.4, -3.0]]) {
        b.box(bx, 0.5, bz, 2.4, 0.45, 1.3, 0xf8fafc);
        b.box(bx, 0.95, bz, 0.2, 2.4, 1.1, 0xffffff);
      }
      // Swaying beach coconut palms
      for (const px of [-5.0, 1.6, 4.8]) {
        b.box(px, 1.1, 3.6, 0.3, 3.0, 0.3, 0x78350f);
        b.box(px, 4.1, 3.4, 1.8, 0.5, 1.8, 0x16a34a);
      }
      return true;
    }

    case 'vganegada': {
      // Anegada — flat coral-limestone island ringed by the 29 km Horseshoe Reef & vibrant hot-pink Caribbean Flamingos in salt ponds!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      // Flat ivory coral sand island & shallow pink-tinted salt pond sanctuary
      b.box(0, 0.45, 0.4, 10.6, 0.45, 8.2, 0xfefce8);
      b.box(-0.6, 0.7, 0.2, 6.8, 0.28, 5.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.25 });
      // Vibrant hot-pink Caribbean Flamingos wading gracefully in Anegada's salt pond!
      for (const [fx, fz] of [[-2.4, 0.8], [-0.4, -0.6], [1.4, 1.0], [0.4, 1.6]]) {
        b.box(fx, 0.95, fz, 0.16, 1.1, 0.16, 0xf472b6); // slender flamingo leg
        b.box(fx, 2.0, fz, 0.85, 0.65, 0.55, 0xec4899, { emissive: 0xdb2777, emissiveIntensity: 0.35 }); // hot-pink body!
        b.box(fx + 0.35, 2.45, fz, 0.25, 0.9, 0.25, 0xf472b6); // curved neck & head
      }
      // Horseshoe Coral Reef vibrant reef patch & sea-grape palms
      b.box(4.6, 0.5, -4.4, 3.4, 0.35, 1.8, 0xf97316);
      b.box(-4.6, 0.9, -2.6, 0.3, 2.2, 0.3, 0x78350f);
      b.box(-4.6, 3.1, -2.6, 1.8, 0.55, 1.8, 0x16a34a);
      return true;
    }

    case 'vgrmsrhone': {
      // RMS Rhone (1867) — legendary coral-encrusted sunken Royal Mail steamship resting on the luminous seafloor off Salt Island!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xfef3c7); // Sun-dappled white Caribbean sandy seafloor
      // Translucent turquoise ocean water canopy floating above the dive site
      b.box(0, 6.2, 0, 13.0, 0.35, 11.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.4, opacity: 0.45 });
      // Dramatic split iron bow & stern sections of the 1867 Royal Mail Ship encrusted with vibrant orange & purple reef corals!
      b.box(-2.4, 0.65, 0.2, 5.4, 2.0, 2.6, 0x475569); // intact bow hull
      b.box(-4.8, 1.2, 0.2, 1.6, 2.2, 1.6, 0x334155); // sharp bowsprit prow
      b.box(2.8, 0.65, -0.4, 4.4, 1.8, 2.4, 0x57534e); // stern & giant bronze propeller section
      b.box(5.0, 1.0, -0.4, 0.5, 1.6, 1.6, 0xd97706); // iconic bronze propeller!
      // Vibrant coral gardens & golden tropical reef fish schooling around the wreck
      b.box(-1.8, 2.65, 0.2, 1.6, 0.85, 1.4, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.35 });
      b.box(2.4, 2.45, -0.4, 1.5, 0.9, 1.4, 0xa855f7, { emissive: 0x9333ea, emissiveIntensity: 0.35 });
      b.box(0.4, 3.8, 1.6, 0.9, 0.4, 0.3, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.5 });
      b.box(-0.8, 4.4, -1.4, 0.9, 0.4, 0.3, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.5 });
      return true;
    }

    case 'vgnormancaves': {
      // Norman Island Treasure Caves ("Treasure Island" inspiration!) — trio of dramatic coastal sea-cave arches glowing with turquoise water
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Steep rocky volcanic headland of Norman Island draped in green scrub
      b.box(0, 0.5, -2.2, 12.0, 5.2, 6.2, 0x57534e);
      b.box(0, 5.7, -2.2, 11.8, 0.85, 6.0, 0x4d7c0f);
      // Trio of dramatic dark coastal sea-cave portals opening straight into glowing sapphire water!
      for (const cx of [-3.6, 0, 3.6]) {
        b.box(cx, 0.55, 0.8, 2.2, 2.8, 1.4, 0x0f172a);
        b.box(cx, 0.52, 1.6, 2.0, 0.18, 2.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.5 });
      }
      // Wooden sailing schooner anchored off the legendary pirate caves
      b.box(0, 0.55, 4.0, 3.6, 0.65, 1.4, 0x78350f);
      b.box(-0.6, 1.2, 4.0, 0.2, 2.8, 1.4, 0xf8fafc);
      b.box(1.0, 1.2, 4.0, 0.2, 2.4, 1.2, 0xfef3c7);
      return true;
    }

    case 'vgsagemountain': {
      // Sage Mountain National Park (521 m, highest peak in the Virgin Islands) — misty primeval mahogany & giant tree-fern cloud forest!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Rounded emerald mountain dome rising above Tortola's turquoise sea views
      b.box(0, 0.65, -0.6, 10.2, 3.4, 8.2, 0x15803d);
      b.box(0, 4.05, -0.8, 7.2, 2.4, 5.8, 0x166534);
      // Ancient towering West Indian Mahogany & elephant-ear rainforest canopy!
      for (const [tx, ty, tz, th] of [[-2.0, 6.45, -1.2, 3.4], [1.6, 6.45, -0.6, 3.8], [0, 6.45, -2.2, 3.0]]) {
        b.box(tx, ty, tz, 0.6, th, 0.6, 0x78350f);
        b.box(tx, ty + th, tz, 2.8, 1.4, 2.6, 0x22c55e);
      }
      // Wooden summit observation deck & drifting silver cloud-forest mist
      b.box(0, 6.45, 2.2, 3.0, 0.4, 2.0, 0x92400e);
      b.box(-3.6, 8.2, 1.0, 3.4, 0.7, 1.8, 0xf8fafc, { opacity: 0.7 });
      return true;
    }

    case 'vgbubblypool': {
      // Jost Van Dyke's Bubbly Pool — narrow black-rock ocean channel feeding a foaming natural turquoise sea-jacuzzi basin!
      b.box(0, 0, -3.4, 13.0, 0.5, 4.8, 0x0284c7); // Crashing Atlantic swells
      // Flanking dark volcanic basalt rock headlands squeezing waves through a narrow notch!
      b.box(-4.0, 0.5, 0.6, 4.6, 3.4, 7.6, 0x44403c);
      b.box(4.0, 0.5, 0.6, 4.6, 3.4, 7.6, 0x44403c);
      b.box(-4.0, 3.9, 1.4, 4.4, 0.65, 6.0, 0x4d7c0f);
      b.box(4.0, 3.9, 1.4, 4.4, 0.65, 6.0, 0x4d7c0f);
      // Narrow surging wave chute & bubbling frothy turquoise natural jacuzzi pool!
      b.box(0, 0.6, -1.0, 2.8, 1.2, 2.4, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.55 }); // wave surge!
      b.box(0, 0.5, 2.6, 6.2, 0.45, 5.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      b.box(0, 0.95, 2.4, 4.4, 0.25, 3.4, 0xffffff, { opacity: 0.8 }); // fizzy sea foam!
      return true;
    }

    // ==========================================
    // ISLE OF MAN (7)
    // ==========================================
    case 'impeelcastle': {
      // Peel Castle on St. Patrick's Isle — dramatic warm red-sandstone curtain walls, Viking round tower & cathedral ruins surrounded by Irish Sea!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0369a1); // Irish Sea
      // Raised green rocky promontory of St. Patrick's Isle
      b.box(0, 0.5, 0, 10.6, 1.6, 8.8, 0x4d7c0f);
      // Iconic warm red-sandstone fortified curtain rampart encircling the entire islet!
      b.box(0, 2.1, -3.6, 9.6, 2.4, 1.1, 0xb45309);
      b.box(0, 2.1, 3.6, 9.6, 2.4, 1.1, 0xb45309);
      b.box(-4.3, 2.1, 0, 1.1, 2.4, 7.2, 0x9a3412);
      b.box(4.3, 2.1, 0, 1.1, 2.4, 7.2, 0x9a3412);
      // Iconic tall 10th-century Celtic-Viking cylindrical Round Tower & ruined St. German's Cathedral!
      b.box(-1.8, 2.1, -1.0, 1.8, 6.8, 1.8, 0xc2410c); // Round Tower!
      b.box(-1.8, 8.9, -1.0, 2.0, 0.55, 2.0, 0x9a3412);
      b.box(1.8, 2.1, 0.4, 3.6, 3.8, 2.8, 0xb45309); // Cathedral tower & gothic ruins
      b.box(1.8, 5.9, 0.4, 1.8, 2.0, 1.8, 0x9a3412);
      // Stone harbor causeway linking islet to Peel
      b.box(0, 0.6, 4.8, 2.0, 0.8, 2.4, 0x78716c);
      return true;
    }

    case 'imlaxeywheel': {
      // Lady Isabella — the 1854 Great Laxey Wheel, world's largest working waterwheel (22.1 m crimson-and-white masterpiece)!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Lush Laxey Glen
      // Gleaming whitewashed stone masonry wheelhouse, spiral viewing staircase tower & arched water flume!
      b.box(-3.6, 0.65, -0.4, 3.2, 7.4, 3.2, 0xf8fafc); // white stone viewing tower with Manx triskelion!
      b.box(-3.6, 8.05, -0.4, 3.6, 0.5, 3.6, 0x94a3b8);
      b.box(-3.6, 4.6, 1.25, 1.4, 1.4, 0.18, 0xdc2626); // red Three Legs of Man plaque!
      // Stone rod-duct viaduct extending right
      b.box(3.4, 0.65, -0.4, 5.2, 4.8, 1.8, 0xe7e5e4);
      // Iconic colossal 22.1-meter bright crimson-red wooden-and-iron Lady Isabella Waterwheel!
      b.box(0.2, 1.2, -0.4, 0.9, 8.2, 1.0, 0xdc2626); // vertical red spoke
      b.box(0.2, 4.8, -0.4, 0.9, 1.0, 8.2, 0xdc2626); // horizontal red spoke
      b.box(0.2, 8.6, -0.4, 1.2, 0.9, 4.4, 0xb91c1c); // top rim
      b.box(0.2, 0.8, -0.4, 1.2, 0.9, 4.4, 0xb91c1c); // bottom rim
      b.box(0.2, 2.4, -4.2, 1.2, 5.2, 0.9, 0xb91c1c); // back rim
      b.box(0.2, 2.4, 3.4, 1.2, 5.2, 0.9, 0xb91c1c); // front rim
      b.box(0.2, 4.8, -0.4, 1.6, 1.3, 1.3, 0x1e293b); // iron hub axle
      return true;
    }

    case 'imsnaefell': {
      // 1895 Snaefell Mountain Railway — vintage crimson-and-cream electric tramcar climbing the 621 m mist-crowned summit of Snaefell!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4d7c0f);
      // Sweeping purple-heather & emerald summit dome of Snaefell (Isle of Man's highest peak!)
      b.box(0, 0.65, -1.6, 11.4, 3.6, 7.2, 0x65a30d);
      b.box(0, 4.25, -2.4, 7.6, 2.4, 4.8, 0x7e22ce); // blooming Manx purple heather!
      // Summit stone hotel & radar dome crowning Snaefell
      b.box(-1.6, 6.65, -2.8, 3.6, 2.0, 2.4, 0xf8fafc);
      b.box(2.2, 6.65, -2.6, 1.4, 2.8, 1.4, 0xe2e8f0);
      // Steep iron-railed mountain track curving upward across the front slope
      b.box(0, 1.4, 2.2, 10.6, 0.35, 1.6, 0x475569);
      b.box(0, 1.75, 2.2, 10.6, 0.14, 0.35, 0x94a3b8); // unique Fell center rail!
      // Iconic vintage 1895 red-and-cream Snaefell electric tramcar with bow collector!
      b.box(0, 1.9, 2.2, 4.6, 1.7, 1.4, 0xdc2626);
      b.box(0, 2.75, 2.2, 4.4, 0.75, 1.45, 0xfef3c7); // cream window band
      b.box(0, 3.5, 2.2, 4.8, 0.35, 1.55, 0xe2e8f0);
      b.box(0, 3.85, 2.2, 0.3, 1.3, 0.9, 0x334155); // overhead electric bow collector
      return true;
    }

    case 'imcastlerushen': {
      // Castle Rushen (Castletown) — one of Europe's best-preserved 13th-century limestone medieval keeps guarding the harbor!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8);
      b.box(0, 0.65, 4.4, 13.0, 0.25, 2.8, 0x0284c7); // Castletown Harbour
      // Outer limestone curtain wall & polygonal barbican gatehouse
      b.box(0, 0.65, -0.6, 9.2, 3.4, 7.4, 0xcbd5e1);
      b.box(0, 0.65, 3.2, 2.6, 4.2, 1.6, 0xd6d3d1); // fortified portcullis gatehouse
      b.box(0, 0.8, 4.02, 1.2, 2.0, 0.2, 0x1c1917);
      // Towering square inner Norman-Norse limestone keep with four corner turrets & historic 1597 clock!
      b.box(0, 4.05, -0.8, 6.2, 4.8, 5.2, 0xe2e8f0);
      b.corners(2.6, 4.05, 1.6, 6.0, 1.6, 0xd6d3d1);
      // Historic single-handed 1597 Elizabethan castle clock gifted by Queen Elizabeth I
      b.box(0, 7.2, 1.85, 1.2, 1.2, 0.2, 0x1e293b);
      b.box(0, 7.2, 1.98, 0.75, 0.16, 0.1, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'imcalfofman': {
      // Calf of Man — windswept wildlife islet off the southern tip with twin Stevenson stone lighthouses & puffin sea cliffs!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0369a1); // Swirling Calf Sound waters
      // Craggy slate island plateau carpeted in heather & sea thrift
      b.box(0, 0.5, -0.4, 9.8, 3.4, 7.6, 0x475569);
      b.box(0, 3.9, -0.4, 9.4, 0.6, 7.2, 0x4d7c0f);
      // Iconic whitewashed Stevenson stone Lighthouse with black-and-white banded lantern!
      b.box(-1.2, 4.5, -0.8, 1.9, 5.6, 1.9, 0xf8fafc);
      b.box(-1.2, 10.1, -0.8, 2.2, 0.45, 2.2, 0x1e293b);
      b.box(-1.2, 10.55, -0.8, 1.4, 1.2, 1.4, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 });
      b.box(-1.2, 11.75, -0.8, 1.5, 0.7, 1.5, 0x18181b);
      // Stone lighthouse keeper cottages
      b.box(1.8, 4.5, -0.4, 3.0, 1.6, 2.2, 0xf1f5f9);
      b.box(1.8, 6.1, -0.4, 3.2, 0.5, 2.4, 0x334155);
      // Cute colorful Atlantic Puffins perched on the cliff edge!
      for (const px of [-2.4, 0.4, 2.6]) {
        b.box(px, 4.5, 2.8, 0.55, 0.85, 0.55, 0x18181b);
        b.box(px, 4.6, 3.0, 0.42, 0.55, 0.3, 0xf8fafc);
        b.box(px, 5.15, 3.2, 0.25, 0.25, 0.35, 0xf97316); // bright orange puffin beak!
      }
      return true;
    }

    case 'imtynwaldhill': {
      // Tynwald Hill (St. John's) — iconic four-tiered emerald ceremonial grass mound of the world's oldest continuous parliament (979 CE)!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a);
      // Ceremonial stone-bordered processional way leading from the Royal Chapel
      b.box(0, 0.65, 3.4, 2.4, 0.25, 4.8, 0xe7e5e4);
      // Iconic four-tiered concentric stepped circular emerald turf mound made from soil of all 17 Manx parishes!
      b.box(0, 0.65, -1.0, 8.8, 1.1, 8.0, 0x22c55e);
      b.box(0, 1.75, -1.0, 6.8, 1.1, 6.2, 0x16a34a);
      b.box(0, 2.85, -1.0, 4.8, 1.1, 4.4, 0x22c55e);
      b.box(0, 3.95, -1.0, 2.8, 1.1, 2.6, 0x15803d);
      // Stepped stone ceremonial staircase climbing the front of the mound
      b.box(0, 0.85, 1.8, 1.5, 3.8, 1.8, 0xd6d3d1);
      // Ceremonial white canopy pavilion & crimson Manx flag atop the summit on Tynwald Day!
      b.box(0, 5.05, -1.0, 2.0, 1.6, 1.8, 0xf8fafc);
      b.box(0, 6.65, -1.0, 0.2, 2.0, 0.2, 0xe2e8f0);
      b.box(0.8, 7.85, -1.0, 1.5, 0.85, 0.15, 0xdc2626);
      return true;
    }

    case 'imdouglastram': {
      // Douglas Bay Victorian Promenade — world's oldest continuously operating 1876 Horse Tramway gliding past pastel seafront hotels & Tower of Refuge!
      b.box(0, 0, 3.4, 13.0, 0.5, 4.8, 0x0284c7); // Douglas Bay Irish Sea
      // Tower of Refuge miniature stone castle on Conister Rock in the bay!
      b.box(4.2, 0.5, 4.2, 2.2, 2.2, 1.8, 0xa8a29e);
      b.box(4.2, 2.7, 4.2, 1.2, 1.4, 1.2, 0xd6d3d1);
      // Broad sweeping Victorian promenade & pastel Georgian seafront terrace behind
      b.box(0, 0.5, -2.0, 13.0, 0.65, 6.8, 0xd6d3d1);
      for (const [hx, col] of [[-4.4, 0xfef08a], [-1.5, 0xfbcfe8], [1.4, 0xbae6fd], [4.3, 0xfed7aa]]) {
        b.box(hx, 1.15, -4.0, 2.6, 3.8, 2.4, col);
        b.box(hx, 4.95, -4.0, 2.7, 0.7, 2.5, 0x334155);
      }
      // Iconic red-and-cream 1876 Victorian Horse Tram pulled by a majestic Shire horse along twin steel rails!
      b.box(0, 1.18, 0.2, 12.2, 0.12, 1.2, 0x475569);
      b.box(-1.6, 1.3, 0.2, 4.0, 1.8, 1.4, 0xdc2626); // open-top Victorian tramcar
      b.box(-1.6, 2.3, 0.2, 3.8, 0.6, 1.45, 0xfef3c7);
      b.box(-1.6, 3.1, 0.2, 4.1, 0.3, 1.5, 0xf8fafc);
      // Clydesdale / Shire tram horse trotting ahead!
      b.box(2.0, 1.6, 0.2, 1.8, 1.1, 0.85, 0x78350f);
      b.box(3.0, 2.3, 0.2, 0.7, 0.9, 0.65, 0x451a03);
      return true;
    }

    // ==========================================
    // BENIN (7)
    // ==========================================
    case 'bjganvie': {
      // Ganvié ("Venice of Africa") — enchanting 500-year-old Tofinu bamboo-and-thatch village built entirely on wooden stilts over Lake Nokoué!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.22 });
      // Cluster of authentic wooden stilt houses perched high over the lake waters!
      const huts: [number, number, number][] = [
        [-3.6, -2.4, 0xd97706],
        [0.4, -2.8, 0xb91c1c],
        [4.0, -1.8, 0xca8a04],
        [-3.4, 2.4, 0x0284c7],
        [3.6, 2.8, 0xd97706],
      ];
      for (const [hx, hz, roofCol] of huts) {
        // Tall teak stilts standing in Lake Nokoué
        b.box(hx - 0.9, 0.45, hz - 0.8, 0.25, 1.6, 0.25, 0x451a03);
        b.box(hx + 0.9, 0.45, hz - 0.8, 0.25, 1.6, 0.25, 0x451a03);
        b.box(hx - 0.9, 0.45, hz + 0.8, 0.25, 1.6, 0.25, 0x451a03);
        b.box(hx + 0.9, 0.45, hz + 0.8, 0.25, 1.6, 0.25, 0x451a03);
        // Bamboo-and-timber stilt cottage & pitched thatch/tin roof
        b.box(hx, 2.05, hz, 2.4, 1.5, 2.0, 0xd6b07c);
        b.box(hx, 3.55, hz, 2.8, 0.85, 2.4, roofCol);
      }
      // Colorful dugout market pirogues gliding down the central liquid avenue!
      b.box(-0.4, 0.5, 1.6, 3.0, 0.4, 0.8, 0x78350f);
      b.box(-0.4, 0.9, 1.6, 1.2, 0.45, 0.65, 0xfacc15); // floating market produce!
      b.box(1.4, 0.5, -0.2, 2.6, 0.4, 0.75, 0x92400e);
      return true;
    }

    case 'bjabomey': {
      // UNESCO Royal Palaces of Abomey — red-earth Dahomey Kingdom royal palace halls adorned with vivid colorful bas-relief panels!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xb45309); // Rich red laterite royal courtyard
      // Outer red-clay compound perimeter wall
      b.box(0, 0.65, -4.6, 11.4, 2.2, 0.9, 0x9a3412);
      // Grand Royal Throne Pavilion (Ajalala) of King Glèlè with tall thatched gable roof!
      b.box(0, 0.65, -0.8, 8.8, 3.2, 4.4, 0xc2410c);
      b.box(0, 3.85, -0.8, 9.6, 1.8, 5.2, 0x78350f); // heavy sloping thatch roof
      b.box(0, 5.65, -0.8, 8.4, 1.1, 3.2, 0x5c3a21);
      // Iconic vivid polychrome Dahomey royal bas-relief medallions along the red-ochre facade!
      const reliefs: [number, number][] = [
        [-3.0, 0xfacc15],
        [-1.0, 0x38bdf8],
        [1.0, 0xf43f5e],
        [3.0, 0x22c55e],
      ];
      for (const [rx, col] of reliefs) {
        b.box(rx, 1.8, 1.45, 1.3, 1.1, 0.18, 0xfef3c7);
        b.box(rx, 2.0, 1.56, 0.85, 0.7, 0.12, col, { emissive: col, emissiveIntensity: 0.3 });
      }
      // Sculpted bronze royal lion emblem in ceremonial court
      b.box(0, 0.65, 3.6, 1.8, 1.2, 1.4, 0xd97706);
      return true;
    }

    case 'bjouidahdoor': {
      // Ouidah's solemn monumental terracotta-red Door of No Return (La Porte du Non-Retour) overlooking golden Atlantic sands!
      b.box(0, 0, -3.2, 13.0, 0.45, 5.2, 0x0284c7); // Atlantic Ocean waves
      b.box(0, 0, 2.4, 13.0, 0.65, 6.8, 0xfde68a); // Golden Benin coastal beach
      b.box(0, 0.65, 1.4, 9.2, 0.45, 5.4, 0xd6cfc2); // Stone memorial plinth
      // Iconic soaring terracotta-ochre & bronze-relief twin pylons and grand lintel arch!
      b.box(-2.8, 1.1, 1.2, 2.0, 6.6, 2.0, 0xb91c1c);
      b.box(2.8, 1.1, 1.2, 2.0, 6.6, 2.0, 0xb91c1c);
      // Carved golden-bronze bas-relief commemorative panels on the inner walls
      b.box(-1.75, 2.4, 1.2, 0.18, 3.6, 1.4, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.3 });
      b.box(1.75, 2.4, 1.2, 0.18, 3.6, 1.4, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.3 });
      // Monumental stepped top lintel beam framing the Atlantic horizon!
      b.box(0, 7.7, 1.2, 8.4, 1.6, 2.2, 0x991b1b);
      b.box(0, 9.3, 1.2, 6.2, 0.9, 1.8, 0xd97706);
      return true;
    }

    case 'bjpendjari': {
      // Pendjari National Park (UNESCO W-Arly-Pendjari) — West Africa's finest savanna sanctuary of lions, elephants & baobabs!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xca8a04); // Golden West African savanna grass
      // Shimmering Pendjari waterhole & Atakora cliff backdrop
      b.box(0.6, 0.65, 2.4, 7.2, 0.28, 4.4, 0x0284c7);
      b.box(0, 0.65, -4.4, 12.2, 2.8, 2.4, 0x92400e); // Atakora escarpment
      // Towering bottle-trunked ancient African Baobab tree!
      b.box(-4.2, 0.65, -1.6, 2.0, 4.2, 2.0, 0x78716c);
      b.box(-4.2, 4.85, -1.6, 4.4, 1.8, 3.8, 0x4d7c0f);
      // Majestic West African Savanna Elephant drinking at the waterhole!
      b.box(2.4, 1.6, 0.0, 2.6, 1.9, 1.6, 0x64748b);
      b.box(1.1, 1.8, 0.0, 1.1, 1.3, 1.3, 0x64748b); // head & ears
      b.box(0.4, 1.1, 0.0, 0.35, 1.2, 0.35, 0x64748b); // trunk
      b.box(0.6, 1.7, 0.45, 0.8, 0.22, 0.22, 0xf8fafc); // ivory tusk
      for (const [lx, lz] of [[1.6, -0.5], [1.6, 0.5], [3.2, -0.5], [3.2, 0.5]]) {
        b.box(lx, 0.65, lz, 0.45, 1.0, 0.45, 0x475569);
      }
      // Golden West African Lion resting proudly on a kopje rock!
      b.box(-2.8, 0.65, 3.4, 2.4, 0.9, 1.8, 0x78716c);
      b.box(-2.8, 1.55, 3.4, 1.6, 0.9, 0.9, 0xd97706);
      b.box(-2.0, 1.8, 3.4, 0.9, 1.1, 1.0, 0x78350f); // lion mane
      return true;
    }

    case 'bjtatasomba': {
      // Tata Somba — iconic two-story fortified earthen mud-tower castles of the Betammaribe people in the Atakora Mountains!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xb45309); // Red Atakora earth
      // Fortified curved earthen-clay two-story courtyard fortress
      b.box(0, 0.65, 0, 7.6, 3.4, 6.8, 0xc28e5c);
      // Four iconic circular mud-clay turret towers topped with pointed golden straw-thatch granary hats!
      for (const [tx, tz, th] of [[-3.4, 2.6, 4.6], [3.4, 2.6, 4.6], [-3.4, -2.6, 5.2], [3.4, -2.6, 5.2]]) {
        b.box(tx, 0.65, tz, 2.2, th, 2.2, 0xd6b07c);
        b.box(tx, 0.65 + th, tz, 2.6, 1.4, 2.6, 0xd97706); // pointed conical thatch hat!
        b.box(tx, 2.05 + th, tz, 1.4, 1.0, 1.4, 0xb45309);
      }
      // Central raised clay granary cone & wooden notched ladder
      b.box(0, 4.05, -0.4, 2.4, 2.2, 2.4, 0xc99c63);
      b.box(0, 6.25, -0.4, 2.8, 1.3, 2.8, 0xeab308);
      b.box(0, 0.65, 3.55, 1.1, 2.0, 0.25, 0x292524); // narrow defended doorway
      return true;
    }

    case 'bjgrandpopo': {
      // Grand-Popo — idyllic golden sandbar peninsula separating the calm Mono River palm lagoon from crashing Atlantic surf!
      b.box(0, 0, -3.2, 13.0, 0.45, 5.2, 0x0284c7); // Atlantic Ocean
      b.box(0, 0, 3.6, 13.0, 0.45, 4.4, 0x0d9488); // Calm emerald Mono River Lagoon
      // Golden sandy palm barrier peninsula stretching cleanly across the middle!
      b.box(0, 0.45, 0.4, 13.0, 0.65, 4.0, 0xfde68a);
      // Traditional thatched coastal fishing huts & brightly painted wooden pirogues
      b.box(-2.4, 1.1, 0.4, 2.4, 1.4, 2.0, 0xfef3c7);
      b.box(-2.4, 2.5, 0.4, 2.8, 0.75, 2.4, 0xb45309);
      b.box(2.4, 0.52, 3.4, 3.0, 0.4, 0.85, 0xdc2626); // red lagoon pirogue
      // Dense graceful row of tall Atlantic coconut palms swaying over the golden spit
      for (const px of [-5.0, -0.2, 2.6, 5.0]) {
        b.box(px, 1.1, 0.6, 0.32, 3.4, 0.32, 0x78350f);
        b.box(px, 4.5, 0.4, 2.0, 0.6, 2.0, 0x16a34a);
      }
      return true;
    }

    case 'bjamazon': {
      // Cotonou's colossal 30-meter bronze Amazon Monument (Esplanade des Amazones) honoring the legendary fearless Dahomey Agojie warriors!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6d3d1);
      // Grand oceanfront stone ceremonial esplanade & tiered octagonal granite pedestal
      b.box(0, 0.65, 0, 10.6, 0.35, 9.4, 0xe7e5e4);
      b.box(0, 1.0, 0, 5.2, 1.6, 5.2, 0x78716c);
      b.box(0, 2.6, 0, 3.8, 1.4, 3.8, 0x57534e);
      // Monumental 30-meter sculpted dark-bronze Agojie Warrior striding forward with sword & musket!
      b.box(0, 4.0, 0, 2.2, 3.6, 1.8, 0x78350f); // flowing bronze warrior tunic & legs
      b.box(0, 7.6, 0, 2.0, 2.6, 1.5, 0x92400e); // armored torso
      b.box(0, 10.2, 0, 1.3, 1.4, 1.3, 0x78350f); // proud warrior head & traditional horned cap
      // Raised gleaming bronze sword arm held boldly aloft!
      b.box(1.5, 8.8, 0.2, 0.7, 2.6, 0.7, 0x92400e);
      b.box(1.8, 11.4, 0.2, 0.3, 2.8, 0.35, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(-1.5, 7.4, 0.4, 0.55, 2.8, 0.55, 0x451a03); // flintlock rifle
      return true;
    }

    // ==========================================
    // BURKINA FASO (7)
    // ==========================================
    case 'bfloropeni': {
      // UNESCO Ruins of Loropéni — mysterious 1,000-year-old 6-meter-tall laterite stone walls protecting trans-Saharan gold trade!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      // Massive square enclosure of ancient iron-rich reddish-brown laterite stone masonry!
      b.box(0, 0.65, -3.8, 9.6, 4.4, 1.4, 0x9a3412);
      b.box(0, 0.65, 3.8, 9.6, 4.0, 1.4, 0x9a3412);
      b.box(-4.2, 0.65, 0, 1.4, 4.6, 8.2, 0x7c2d12);
      b.box(4.2, 0.65, 0, 1.4, 4.2, 8.2, 0x7c2d12);
      // Ruined inner courtyard gold-vault chamber walls & narrow gateway
      b.box(0, 0.65, 3.8, 1.8, 3.2, 1.5, 0x65a30d); // narrow entryway
      b.box(-1.4, 0.65, -1.0, 3.8, 2.6, 3.2, 0xb45309);
      b.box(-1.4, 0.9, -1.0, 2.6, 2.5, 2.0, 0x4d7c0f);
      // Ancient savanna trees embracing the mysterious millennium-old walls
      for (const [tx, tz] of [[2.2, -1.4], [-5.2, 2.8], [5.0, -3.2]]) {
        b.box(tx, 0.65, tz, 0.55, 3.2, 0.55, 0x5c3a21);
        b.box(tx, 3.85, tz, 2.6, 1.6, 2.4, 0x15803d);
      }
      return true;
    }

    case 'bfsindoupeaks': {
      // Pics de Sindou — surreal labyrinth of sharp wind-carved rust-and-gold sandstone hoodoo spires rising out of savanna plains!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xca8a04);
      // Base sandstone plateau & dense forest of soaring eroded pinnacle needles!
      b.box(0, 0.65, -0.6, 10.8, 1.6, 8.2, 0xb45309);
      const spires: [number, number, number, number, number][] = [
        [-3.8, -2.0, 1.8, 5.4, 0xc2410c],
        [-1.8, -0.4, 2.0, 7.6, 0xd97706],
        [0.4, -2.2, 2.2, 8.8, 0xb45309],
        [2.6, -0.6, 1.9, 6.8, 0xea580c],
        [4.2, -2.4, 1.7, 5.2, 0xc2410c],
        [-0.6, 2.2, 1.6, 5.8, 0xd97706],
        [2.2, 2.4, 1.5, 4.6, 0xb45309],
      ];
      for (const [sx, sz, sw, sh, col] of spires) {
        b.box(sx, 2.25, sz, sw, sh * 0.6, sw, col);
        b.box(sx, 2.25 + sh * 0.6, sz, sw * 0.62, sh * 0.4, sw * 0.62, 0xf59e0b);
      }
      // Winding orange dirt trail & tiny green savanna acacia
      b.box(-3.6, 0.65, 3.4, 0.35, 1.8, 0.35, 0x78350f);
      b.box(-3.6, 2.45, 3.4, 2.2, 0.6, 1.8, 0x15803d);
      return true;
    }

    case 'bftiebele': {
      // Royal Court of Tiébélé (UNESCO) — breathtaking Kassena adobe houses hand-painted in bold geometric black, white & red murals!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6b07c);
      // Iconic figure-eight & rectangular flat-roofed Kassena earthen royal houses!
      const houses: [number, number, number, number][] = [
        [-3.2, -1.6, 4.0, 3.2],
        [2.6, -1.8, 3.8, 3.4],
        [0.0, 2.4, 4.6, 3.0],
      ];
      for (const [hx, hz, hw, hd] of houses) {
        // Cream-white plastered mud base
        b.box(hx, 0.65, hz, hw, 3.0, hd, 0xf5f5f4);
        // Iconic bold black, red-ochre & white geometric mural bands hand-painted by Kassena women!
        b.box(hx, 1.1, hz + hd * 0.51, hw * 0.92, 0.65, 0.14, 0x18181b);
        b.box(hx, 1.9, hz + hd * 0.51, hw * 0.92, 0.65, 0.14, 0xb91c1c);
        b.box(hx, 2.7, hz + hd * 0.51, hw * 0.92, 0.45, 0.14, 0x18181b);
        // Flat clay parapet roof & low rounded doorway
        b.box(hx, 3.65, hz, hw + 0.2, 0.45, hd + 0.2, 0x9a3412);
        b.box(hx, 0.65, hz + hd * 0.52, 0.85, 1.25, 0.18, 0x292524);
      }
      return true;
    }

    case 'bfbobo': {
      // 1880 Grand Mosque of Bobo-Dioulasso — iconic Sudano-Sahelian whitewashed mud-brick mosque bristling with wooden toron beams!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6b07c);
      // Buttressed whitewashed adobe prayer hall with iconic jagged pinnacles
      b.box(0, 0.65, -0.6, 9.2, 3.6, 6.4, 0xf3ead8);
      for (const bx of [-4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2]) {
        b.box(bx, 0.65, 2.7, 0.75, 4.6, 0.75, 0xe7dfd1);
      }
      // Two soaring tapered mud-brick conical minarets bristling with protruding timber scaffolding poles (toron)!
      for (const [mx, mh] of [[-2.6, 7.6], [2.8, 6.2]]) {
        b.box(mx, 0.65, -1.2, 2.6, mh * 0.55, 2.6, 0xf5efe6);
        b.box(mx, 0.65 + mh * 0.55, -1.2, 1.7, mh * 0.45, 1.7, 0xe7dfd1);
        // Protruding horizontal acacia wooden toron beams!
        for (const ty of [3.2, 4.6, 6.0]) {
          if (ty < mh) {
            b.box(mx, ty, -1.2, 3.4, 0.18, 0.2, 0x5c3a21);
            b.box(mx, ty, -1.2, 0.2, 0.18, 3.4, 0x5c3a21);
          }
        }
        // White ostrich-egg finial atop minaret
        b.box(mx, 0.65 + mh, -1.2, 0.55, 0.65, 0.55, 0xffffff);
      }
      return true;
    }

    case 'bfkarfiguela': {
      // Cascades de Karfiguéla (Banfora) — shimmering golden-sandstone staircase waterfalls tumbling through lush mango groves!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Stepped natural golden sandstone terraces descending the Banfora escarpment
      b.box(0, 0.65, -3.6, 11.4, 4.8, 3.4, 0xb45309);
      b.box(0, 0.65, -0.8, 10.6, 3.0, 3.0, 0xc2410c);
      b.box(0, 0.65, 1.8, 9.8, 1.5, 2.4, 0xd97706);
      // Wide sparkling multi-veil white waterfalls cascading step-by-step into turquoise rock pools!
      b.box(-2.4, 3.6, -1.8, 2.4, 2.1, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(2.0, 3.6, -1.8, 2.6, 2.1, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(-0.4, 2.1, 0.7, 4.4, 1.6, 0.6, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      b.box(0, 0.65, 3.8, 8.8, 0.4, 3.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      // Lush mango & palm canopy framing the falls
      for (const [tx, tz] of [[-4.8, 2.8], [4.8, 2.6]]) {
        b.box(tx, 0.65, tz, 0.45, 2.2, 0.45, 0x78350f);
        b.box(tx, 2.85, tz, 2.4, 1.6, 2.2, 0x16a34a);
      }
      return true;
    }

    case 'bfnazinga': {
      // Nazinga Game Ranch — West Africa's premier close-up savanna sanctuary of wild elephants bathing in tranquil lakes!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      b.box(0, 0.65, 1.6, 11.4, 0.3, 6.2, 0x0284c7); // Dammed Nazinga watering lake
      // Family herd of wild West African elephants wading & spraying water!
      for (const [ex, ez, sc] of [[-2.6, 1.4, 1.15], [1.6, 0.4, 1.0], [3.6, 2.4, 0.65]]) {
        b.box(ex, 0.95 + 0.6 * sc, ez, 2.3 * sc, 1.7 * sc, 1.4 * sc, 0x64748b);
        b.box(ex - 1.1 * sc, 0.95 + 0.8 * sc, ez, 1.0 * sc, 1.1 * sc, 1.1 * sc, 0x64748b);
        b.box(ex - 1.6 * sc, 0.95 + 0.3 * sc, ez, 0.3 * sc, 1.0 * sc, 0.3 * sc, 0x475569); // trunk
        b.box(ex - 0.8 * sc, 0.95, ez, 0.4 * sc, 0.9 * sc, 1.2 * sc, 0x475569);
        b.box(ex + 0.7 * sc, 0.95, ez, 0.4 * sc, 0.9 * sc, 1.2 * sc, 0x475569);
      }
      // Elevated wooden safari watchtower lodge & umbrella acacia trees on shore
      b.box(-3.8, 0.65, -3.4, 2.4, 3.2, 2.4, 0x78350f);
      b.box(-3.8, 3.85, -3.4, 3.0, 0.9, 3.0, 0xd97706);
      b.box(3.8, 0.65, -3.2, 0.45, 2.8, 0.45, 0x5c3a21);
      b.box(3.8, 3.45, -3.2, 3.6, 0.75, 2.8, 0x15803d);
      return true;
    }

    case 'bftengrela': {
      // Lake Tengrela — serene lotus-blanketed lake famed for peaceful wild hippos & wooden sunset pirogues!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.2 });
      // Floating emerald water-lily pads & pink lotus blossoms
      for (const [lx, lz] of [[-4.0, -2.4], [-2.8, 3.0], [3.6, -2.6], [4.2, 2.4]]) {
        b.box(lx, 0.52, lz, 2.0, 0.14, 1.8, 0x16a34a);
        b.box(lx, 0.66, lz, 0.55, 0.35, 0.55, 0xf472b6);
      }
      // Pair of round brown-grey Tengrela Hippos surfacing peacefully in the calm lake!
      b.box(-1.6, 0.5, -0.6, 2.8, 1.25, 1.7, 0x57534e);
      b.box(-0.1, 0.75, -0.6, 1.1, 1.0, 1.2, 0x78716c); // hippo snout & tiny ears
      b.box(2.4, 0.5, -1.2, 2.0, 0.9, 1.3, 0x57534e);
      // Slender hand-carved wooden fisherman pirogue gliding past reeds
      b.box(0.8, 0.55, 2.8, 4.2, 0.45, 0.95, 0x92400e);
      b.box(0.4, 1.0, 2.8, 0.65, 1.0, 0.65, 0xfacc15); // paddler
      // Golden papyrus reed shore edge
      b.box(0, 0.5, -4.8, 12.4, 1.4, 1.8, 0x4d7c0f);
      return true;
    }

    // ==========================================
    // BURUNDI (7)
    // ==========================================
    case 'bitanganyika': {
      // Lake Tanganyika Saga Beach (Bujumbura) — Africa's deepest & longest freshwater lake with golden palms, wooden piers & sunset hills!
      b.box(0, 0, -2.4, 13.0, 0.5, 6.8, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.25 }); // vast blue Tanganyika
      b.box(0, 0, 3.0, 13.0, 0.65, 5.6, 0xfde68a); // golden Saga Plage beach
      // Dramatic Congolese Rift Valley mountain silhouettes across the horizon
      b.box(0, 0.5, -5.0, 12.6, 2.2, 1.6, 0x334155);
      // Warm golden sunset sun glowing over the vast freshwater sea
      b.box(0, 3.2, -5.0, 2.2, 2.2, 0.4, 0xf59e0b, { emissive: 0xea580c, emissiveIntensity: 0.9 });
      // Cozy thatched lakeside cabanas & wooden swimming pier
      b.box(-3.2, 0.65, 2.8, 2.4, 1.5, 2.0, 0x92400e);
      b.box(-3.2, 2.15, 2.8, 2.8, 0.7, 2.4, 0xd97706);
      b.box(1.4, 0.85, 0.4, 1.8, 0.3, 5.2, 0x78350f);
      // Swaying tropical beach palms & colorful wooden fishing boat
      for (const px of [-5.0, 4.4]) {
        b.box(px, 0.65, 3.4, 0.32, 3.2, 0.32, 0x78350f);
        b.box(px, 3.85, 3.4, 2.0, 0.6, 2.0, 0x16a34a);
      }
      b.box(-1.6, 0.55, -1.8, 2.6, 0.5, 1.0, 0xef4444);
      return true;
    }

    case 'birusizihippos': {
      // Rusizi National Park River Delta — lush papyrus channels where wild pods of hippos & Nile crocodiles bask where the Rusizi meets Tanganyika!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0d9488); // Rusizi River delta waters
      // Emerald papyrus & reed delta islands
      b.box(-4.2, 0.5, -2.6, 4.2, 1.0, 5.2, 0x4d7c0f);
      b.box(4.2, 0.5, 2.4, 4.2, 0.9, 5.4, 0x65a30d);
      b.box(0, 0.5, -4.6, 8.6, 0.75, 2.0, 0xd6b07c); // basking sandbar
      // Pod of massive Rusizi Hippos basking half-submerged in the warm delta!
      b.box(-1.2, 0.55, 0.6, 3.0, 1.4, 1.8, 0x57534e);
      b.box(0.4, 0.85, 0.6, 1.2, 1.1, 1.3, 0x78716c);
      b.box(2.2, 0.55, -1.8, 2.6, 1.2, 1.6, 0x57534e);
      // Basking green Nile Crocodile on the sandy delta bar!
      b.box(-1.0, 1.25, -4.4, 3.8, 0.45, 0.85, 0x15803d);
      // Tall waving golden-green papyrus tufts
      for (const [px, pz] of [[-4.4, -1.6], [-3.6, -3.4], [4.4, 1.8], [3.8, 3.6]]) {
        b.box(px, 1.4, pz, 0.25, 1.8, 0.25, 0x166534);
        b.box(px, 3.2, pz, 1.0, 0.5, 1.0, 0x84cc16);
      }
      return true;
    }

    case 'bikarera': {
      // Chutes de la Karera — breathtaking four-tiered emerald curtain of cascading waterfalls in southeastern Burundi!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Multi-tiered mossy dark-slate canyon steps
      b.box(0, 0.65, -3.8, 11.6, 6.2, 3.4, 0x44403c);
      b.box(0, 0.65, -1.2, 10.6, 3.6, 2.8, 0x57534e);
      b.box(0, 0.65, 1.2, 9.6, 1.6, 2.2, 0x44403c);
      // Twin upper & triple lower glistening white waterfall ribbons!
      b.box(-2.4, 4.2, -2.0, 2.4, 2.8, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(2.2, 4.2, -2.0, 2.2, 2.8, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(-3.0, 2.2, 0.2, 1.8, 2.0, 0.55, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      b.box(0.0, 2.2, 0.2, 2.2, 2.0, 0.55, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(3.0, 2.2, 0.2, 1.8, 2.0, 0.55, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      // Misty turquoise plunge pool & wooden footbridge
      b.box(0, 0.65, 3.8, 8.8, 0.4, 3.4, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      b.box(0, 1.4, 4.6, 5.4, 0.3, 1.0, 0x78350f);
      return true;
    }

    case 'bigishora': {
      // Gishora Royal Drum Sanctuary (UNESCO Intangible Heritage) — sacred thatched royal kraal & iconic circle of towering karyenda drums!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Warm terracotta sacred circular performance ground ringed by woven reed fence
      b.box(0, 0.65, 0.4, 9.6, 0.3, 8.6, 0xb45309);
      // Traditional beehive-domed royal thatched sanctuary hut (Ruciteme) behind!
      b.box(0, 0.95, -2.8, 4.8, 2.2, 3.8, 0x78350f);
      b.box(0, 3.15, -2.8, 4.2, 1.6, 3.4, 0x92400e);
      b.box(0, 4.75, -2.8, 2.6, 1.2, 2.2, 0xb45309);
      // Iconic semicircle of giant hollow-log Burundian Royal Drums (Ingoma) painted red-white-green!
      for (const [dx, dz] of [[-3.0, 1.2], [-1.5, 2.4], [0, 2.8], [1.5, 2.4], [3.0, 1.2]]) {
        b.box(dx, 0.95, dz, 1.05, 1.8, 1.05, 0x92400e); // carved cordia wood drum body
        b.box(dx, 2.75, dz, 1.15, 0.25, 1.15, 0xfef3c7); // stretched cowhide drumhead!
        b.box(dx, 1.65, dz + 0.54, 0.9, 0.3, 0.08, 0xdc2626); // crimson royal stripe
        b.box(dx, 1.95, dz + 0.54, 0.9, 0.3, 0.08, 0x16a34a); // emerald royal stripe
      }
      return true;
    }

    case 'bikibira': {
      // Kibira National Park — misty high-altitude Albertine Rift emerald cloud forest sheltering wild chimpanzees & tea-fringed ridges!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Lush emerald terraced tea plantations climbing into towering dark montane rainforest
      b.box(0, 0.65, 3.4, 12.2, 1.0, 4.4, 0x22c55e);
      b.box(0, 0.65, -1.8, 11.8, 3.8, 6.2, 0x166534);
      // Towering giant African mahogany & bamboo canopy trees
      for (const [tx, ty, tz, th] of [[-3.6, 4.45, -2.0, 3.4], [0, 4.45, -2.6, 4.2], [3.6, 4.45, -1.8, 3.6]]) {
        b.box(tx, ty, tz, 0.7, th, 0.7, 0x5c3a21);
        b.box(tx, ty + th, tz, 3.2, 1.8, 2.8, 0x15803d);
      }
      // Drifting white Albertine Rift mountain mist ribbon
      b.box(0, 6.2, 0.4, 9.4, 0.7, 1.6, 0xf8fafc, { opacity: 0.65 });
      // Wild chimpanzee silhouette perched on a mossy limb!
      b.box(-1.6, 4.45, 0.6, 0.9, 1.3, 0.85, 0x18181b);
      b.box(-1.6, 5.75, 0.7, 0.65, 0.65, 0.65, 0x27272a);
      return true;
    }

    case 'birutovunile': {
      // Source of the Nile (Rutovu, Mount Kikizi) — iconic white stone Egyptian-style pyramid monument marking the southernmost spring of the Nile!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a);
      // Green highland ridge of Mount Kikizi (2,145 m)
      b.box(0, 0.65, -0.6, 10.6, 1.4, 8.6, 0x4d7c0f);
      // Iconic stepped cream-white stone Egyptian-inspired Pyramid erected in 1938 by explorer Burkhart Waldecker!
      b.box(0, 2.05, -0.8, 5.6, 1.3, 5.6, 0xf5f0e6);
      b.box(0, 3.35, -0.8, 4.4, 1.3, 4.4, 0xe7dfd1);
      b.box(0, 4.65, -0.8, 3.2, 1.3, 3.2, 0xf5f0e6);
      b.box(0, 5.95, -0.8, 2.0, 1.3, 2.0, 0xe7dfd1);
      b.box(0, 7.25, -0.8, 1.0, 1.0, 1.0, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Sparkling crystal-clear Kasumo Nile headwater spring bubbling from beneath the hill!
      b.box(0, 0.65, 4.4, 2.6, 0.35, 3.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      b.box(0, 1.15, 2.8, 2.0, 0.9, 1.2, 0x94a3b8); // stone spring grotto
      return true;
    }

    case 'bikigwena': {
      // Kigwena Nature Reserve — lush oil-palm & tropical gallery forest hugging Lake Tanganyika's shoreline with wild baboons & hornbills!
      b.box(0, 0, 3.6, 13.0, 0.45, 4.4, 0x0284c7); // Lake Tanganyika shore
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0x166534); // Dense tropical lowland rainforest
      b.box(0, 0.55, 1.4, 13.0, 0.25, 1.4, 0xfde68a); // golden lake sand strip
      // Towering lush wild African oil-palm & newtonia rainforest trees
      for (const [tx, tz, th] of [[-4.2, -1.6, 4.4], [-1.2, -3.2, 5.2], [2.2, -2.4, 4.8], [4.6, -1.2, 4.0]]) {
        b.box(tx, 0.65, tz, 0.5, th, 0.5, 0x78350f);
        b.box(tx, 0.65 + th, tz, 2.8, 1.5, 2.6, 0x15803d);
      }
      // Winding forest boardwalk trail & troop of olive baboons along the lakeside glade
      b.box(0, 0.72, -0.6, 2.0, 0.18, 4.2, 0x92400e);
      b.box(-2.4, 0.7, 0.6, 0.85, 1.0, 0.75, 0x78350f);
      b.box(2.6, 0.7, 0.8, 0.85, 1.0, 0.75, 0x78350f);
      return true;
    }

    // ==========================================
    // CENTRAL AFRICAN REPUBLIC (7)
    // ==========================================
    case 'cfdzangabai': {
      // Dzanga-Sangha "Village of Elephants" (Dzanga Bai) — world-famous mineral clearing where up to 100 Forest Elephants gather daily!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d); // Dense Congo Basin rainforest ring
      // Wide sunlit mineral-rich sandy mud bai clearing crisscrossed by shallow streams!
      b.box(0, 0.65, 0.4, 9.4, 0.25, 7.6, 0xd6b07c);
      b.box(-0.6, 0.78, 0.6, 5.6, 0.16, 4.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.2 });
      // Gathering of straight-tusked African Forest Elephants digging mineral salts!
      for (const [ex, ez, sc] of [[-2.4, 0.4, 1.05], [1.0, -0.6, 1.15], [2.4, 2.2, 0.9], [-0.4, 2.4, 0.7]]) {
        b.box(ex, 0.9 + 0.55 * sc, ez, 2.0 * sc, 1.5 * sc, 1.2 * sc, 0x57534e);
        b.box(ex - 0.95 * sc, 0.9 + 0.7 * sc, ez, 0.9 * sc, 1.0 * sc, 1.0 * sc, 0x57534e);
        b.box(ex - 1.35 * sc, 0.9 + 0.2 * sc, ez, 0.28 * sc, 0.9 * sc, 0.28 * sc, 0x44403c); // trunk
        b.box(ex - 1.1 * sc, 0.9 + 0.45 * sc, ez + 0.35 * sc, 0.22 * sc, 0.65 * sc, 0.22 * sc, 0xfefce8); // straight downward tusks!
        b.box(ex - 0.6 * sc, 0.9, ez, 0.35 * sc, 0.75 * sc, 1.0 * sc, 0x44403c);
        b.box(ex + 0.6 * sc, 0.9, ez, 0.35 * sc, 0.75 * sc, 1.0 * sc, 0x44403c);
      }
      // Iconic wooden elevated researcher viewing mirador platform at the edge of the clearing!
      b.box(-4.6, 0.65, 3.6, 2.0, 3.4, 2.0, 0x78350f);
      b.box(-4.6, 4.05, 3.6, 2.6, 0.7, 2.6, 0xd97706);
      // Towering Congo emerald rainforest wall behind
      for (const tx of [-4.4, -1.6, 1.6, 4.4]) {
        b.box(tx, 0.65, -4.4, 0.65, 3.8, 0.65, 0x5c3a21);
        b.box(tx, 4.45, -4.4, 2.8, 2.0, 2.4, 0x15803d);
      }
      return true;
    }

    case 'cfboalifalls': {
      // Chutes de Boali — thunderous 50-meter-high, 250-meter-wide twin horseshoe cataracts of the Mbali River!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Wide terraced red-brown basalt cliff rim across the Mbali River
      b.box(0, 0.65, -3.0, 12.2, 5.4, 4.8, 0x78350f);
      b.box(0, 6.05, -3.4, 11.8, 0.35, 3.8, 0x0284c7); // upper Mbali river feeding the brink
      // Broad shimmering twin curtains of white 50-meter waterfall spray!
      b.box(-3.2, 0.9, -0.5, 4.2, 5.2, 0.7, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.55 });
      b.box(3.0, 0.9, -0.5, 4.4, 5.2, 0.7, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.55 });
      b.box(-0.1, 0.65, -0.4, 1.8, 5.6, 1.4, 0x166534); // lush emerald rock island splitting the falls!
      // Billowing mist clouds & turquoise river gorge pool below
      b.box(0, 0.65, 2.8, 12.0, 0.4, 5.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      b.box(-3.2, 1.05, 0.4, 4.4, 0.6, 1.8, 0xffffff, { opacity: 0.8 });
      b.box(3.0, 1.05, 0.4, 4.4, 0.6, 1.8, 0xffffff, { opacity: 0.8 });
      return true;
    }

    case 'cfdzangagorillas': {
      // Dzanga-Ndoki Rainforest — habituated Western Lowland Silverback Gorilla family nestled in emerald Congo marantaceae jungle!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Lush multi-story equatorial canopy framing a sunlit mossy glade
      for (const [tx, tz, th] of [[-4.4, -3.2, 5.0], [0, -3.8, 5.6], [4.4, -3.0, 4.8]]) {
        b.box(tx, 0.65, tz, 0.75, th, 0.75, 0x5c3a21);
        b.box(tx, 0.65 + th, tz, 3.4, 2.0, 3.0, 0x15803d);
      }
      // Iconic majestic Western Lowland Silverback Gorilla seated proudly in the foreground!
      b.box(-0.4, 0.65, 1.2, 2.8, 2.6, 2.0, 0x18181b); // massive black torso & arms
      b.box(-0.4, 1.65, 0.25, 2.4, 1.5, 0.55, 0xcbd5e1); // unmistakable gleaming SILVER back!
      b.box(-0.4, 3.25, 1.4, 1.5, 1.4, 1.4, 0x27272a); // crested silverback head
      b.box(-0.4, 3.6, 2.15, 0.9, 0.5, 0.18, 0x57534e); // face brow
      // Two smaller lowland gorillas foraging wild ginger shoots nearby
      b.box(3.0, 0.65, 2.0, 1.5, 1.6, 1.3, 0x27272a);
      b.box(3.0, 2.25, 2.1, 0.9, 0.85, 0.9, 0x18181b);
      b.box(-3.6, 0.65, 2.4, 1.3, 1.35, 1.1, 0x27272a);
      return true;
    }

    case 'cfbouarmegaliths': {
      // Bouar Megaliths ("Tazunu") — mysterious 3,000-year-old Stonehenge-like standing granite monolith circles across the western highlands!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      // Raised circular stone tumulus burial platform
      b.box(0, 0.65, 0, 9.0, 1.0, 8.2, 0xa8a29e);
      b.box(0, 1.65, 0, 7.6, 0.45, 7.0, 0x78716c);
      // Ring of tall weathered vertical standing granite megaliths (Tazunu up to 5 m high)!
      const stones: [number, number, number][] = [
        [-2.8, -1.8, 4.6],
        [0, -2.6, 5.4],
        [2.8, -1.6, 4.2],
        [-2.6, 1.6, 3.8],
        [2.4, 1.8, 4.8],
        [0.2, 2.2, 3.4],
        [-0.8, 0.0, 5.0],
      ];
      for (const [sx, sz, sh] of stones) {
        b.box(sx, 2.1, sz, 0.95, sh, 0.85, 0x94a3b8);
        b.box(sx, 2.1 + sh, sz, 0.7, 0.5, 0.65, 0xcbd5e1);
      }
      return true;
    }

    case 'cfchinko': {
      // Chinko Nature Reserve — vast untouched meeting point of golden Sahelian savanna & emerald Congo rainforest with giant Lord Derby Eland!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xca8a04); // Golden savanna east side
      b.box(-3.4, 0.65, -1.0, 5.8, 0.4, 9.6, 0x15803d); // Emerald gallery rainforest west side!
      // Winding sapphire Chinko River dividing forest and savanna!
      b.box(0, 0.65, 0, 2.6, 0.35, 11.6, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Dense equatorial trees on left bank
      for (const tz of [-3.6, -0.4, 2.8]) {
        b.box(-4.2, 1.05, tz, 0.6, 3.2, 0.6, 0x5c3a21);
        b.box(-4.2, 4.25, tz, 2.6, 1.8, 2.4, 0x166534);
      }
      // Majestic Giant Lord Derby Eland (world's largest antelope) with spiral horns on the savanna bank!
      b.box(3.4, 1.6, 0.6, 2.2, 1.4, 1.1, 0xb45309);
      b.box(2.3, 2.3, 0.6, 0.85, 1.1, 0.8, 0x92400e);
      b.box(2.2, 3.4, 0.35, 0.2, 1.1, 0.2, 0x1c1917); // spiral horn
      b.box(2.2, 3.4, 0.85, 0.2, 1.1, 0.2, 0x1c1917);
      for (const [lx, lz] of [[2.6, 0.25], [2.6, 0.95], [4.2, 0.25], [4.2, 0.95]]) {
        b.box(lx, 0.65, lz, 0.3, 1.0, 0.3, 0x78350f);
      }
      return true;
    }

    case 'cfmanovo': {
      // Manovo-Gounda St. Floris UNESCO National Park — sweeping wooded northern savannas, rocky inselberg kopjes & red river floodplains!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      // Dramatic flat-topped red-sandstone inselberg mesa plateau rising over the plains
      b.box(-2.4, 0.65, -2.6, 7.2, 3.6, 4.8, 0x9a3412);
      b.box(-2.4, 4.25, -2.6, 6.4, 0.6, 4.2, 0x4d7c0f);
      // Winding turquoise Koumbala floodplain lagoon & white wading storks
      b.box(2.4, 0.65, 2.0, 6.8, 0.3, 5.4, 0x0ea5e9);
      // Graceful African Giraffe stretching up to nibble a savanna acacia!
      b.box(-2.8, 2.2, 2.8, 1.6, 1.1, 0.95, 0xeab308);
      b.box(-2.1, 3.2, 2.8, 0.55, 2.6, 0.55, 0xfacc15); // long giraffe neck!
      b.box(-1.8, 5.6, 2.8, 0.75, 0.5, 0.55, 0xd97706); // head
      for (const [lx, lz] of [[-3.3, 2.5], [-3.3, 3.1], [-2.2, 2.5], [-2.2, 3.1]]) {
        b.box(lx, 0.65, lz, 0.25, 1.6, 0.25, 0xd97706);
      }
      b.box(4.2, 0.65, -2.6, 0.45, 3.2, 0.45, 0x78350f);
      b.box(4.2, 3.85, -2.6, 3.4, 0.75, 2.8, 0x15803d);
      return true;
    }

    case 'cfbanguiriver': {
      // Bangui Oubangui Riverfront, Boganda Hill & bustling colorful wooden pirogues lining the vast Congo tributary!
      b.box(0, 0, 2.2, 13.0, 0.5, 7.2, 0x0284c7); // Broad sweeping Oubangui River!
      b.box(0, 0, -3.2, 13.0, 0.75, 5.2, 0x15803d); // Lush green Bangui hills & riverfront
      // Iconic white-lettered "BANGUI" hillside landmark on wooded Gbazabangui hill!
      b.box(0, 0.75, -4.0, 10.6, 3.6, 3.0, 0x166534);
      b.box(0, 2.6, -2.45, 6.2, 0.9, 0.22, 0xf8fafc, { emissive: 0xe2e8f0, emissiveIntensity: 0.4 });
      // Bustling riverfront market stalls & colonial ochre arch pavilion
      b.box(-3.6, 0.75, -1.2, 2.6, 1.6, 1.8, 0xf59e0b);
      b.box(0.0, 0.75, -1.2, 3.0, 2.2, 1.8, 0xfef3c7);
      b.box(0.0, 2.95, -1.2, 3.2, 0.55, 2.0, 0xb91c1c);
      b.box(3.6, 0.75, -1.2, 2.6, 1.6, 1.8, 0x0ea5e9);
      // Long wooden Oubangui river pirogues loaded with tropical produce gliding past!
      b.box(-2.4, 0.55, 2.6, 4.0, 0.45, 0.95, 0x78350f);
      b.box(2.6, 0.55, 3.8, 3.8, 0.45, 0.95, 0x92400e);
      return true;
    }

    // ==========================================
    // COMOROS (7)
    // ==========================================
    case 'kmkarthala': {
      // Mount Karthala (2,361 m, Grande Comore) — one of Earth's largest active shield volcano calderas (3×4 km!) with glowing lava pit!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d); // Lush ylang-ylang & rainforest lower slopes
      // Broad sweeping dark basalt shield volcano rising in dramatic tiers
      b.box(0, 0.65, 0, 11.2, 2.4, 10.0, 0x27272a);
      b.box(0, 3.05, 0, 9.2, 2.4, 8.2, 0x3f3f46);
      b.box(0, 5.45, 0, 7.6, 1.8, 6.8, 0x27272a);
      // Massive 3×4 km sunken summit caldera floor & glowing crimson Choungou Chahale inner crater pit!
      b.box(0, 6.3, 0, 5.8, 0.8, 5.0, 0x18181b);
      b.box(0, 6.6, 0, 2.8, 0.55, 2.4, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 }); // glowing magma glow!
      // Rising wispy volcanic steam plume
      b.box(0, 8.2, 0, 1.8, 1.6, 1.6, 0xe2e8f0, { opacity: 0.65 });
      b.box(0.6, 9.8, -0.4, 2.4, 1.2, 2.0, 0xf8fafc, { opacity: 0.5 });
      return true;
    }

    case 'kmmoheli': {
      // Mohéli Marine Park (Nioumachoua Islets) — Comoros' first national park of untouched coral reefs, emerald islets & nesting green sea turtles!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      // Twin dramatic emerald volcanic coral-ringed Nioumachoua islets!
      b.box(-3.6, 0.45, -2.4, 4.4, 2.6, 4.0, 0x15803d);
      b.box(-3.6, 0.45, -2.4, 5.2, 0.4, 4.8, 0xfefce8); // golden sand collar
      b.box(3.8, 0.45, -2.8, 3.8, 2.0, 3.6, 0x16a34a);
      b.box(3.8, 0.45, -2.8, 4.6, 0.4, 4.4, 0xfef9c3);
      // Vibrant submerged reef garden & giant Green Sea Turtle gliding cleanly across crystal shallows!
      b.box(0, 0.5, 2.6, 6.4, 0.35, 3.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      b.box(-0.4, 0.85, 2.4, 2.0, 0.55, 1.6, 0x15803d); // turtle carapace!
      b.box(0.8, 0.95, 2.4, 0.65, 0.45, 0.6, 0x4d7c0f); // turtle head
      b.box(-0.2, 0.85, 3.5, 0.8, 0.2, 1.0, 0x166534); // flipper
      b.box(-0.2, 0.85, 1.3, 0.8, 0.2, 1.0, 0x166534); // flipper
      // Coral formations in bright magenta & amber
      b.box(-3.6, 0.6, 3.6, 1.4, 0.65, 1.2, 0xf43f5e);
      b.box(3.6, 0.6, 3.2, 1.5, 0.65, 1.2, 0xf97316);
      return true;
    }

    case 'kmmoronimosque': {
      // Iconic 1427 Old Friday Mosque (Mosquée du Vendredi / Badjanani) of Moroni — dazzling snow-white Swahili-Arab coral mosque perched on black lava rock over turquoise sea!
      b.box(0, 0, 2.6, 13.0, 0.5, 6.4, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      // Dramatic jet-black basalt volcanic lava headland jutting right into Moroni Harbor!
      b.box(0, 0.5, -1.6, 10.8, 1.6, 7.6, 0x1c1917);
      // Gleaming snow-white Swahili coral-stone Badjanani Mosque with pointed seaside arches & stepped roof battlements!
      b.box(0, 2.1, -1.6, 7.6, 3.6, 5.2, 0xffffff);
      for (const ax of [-2.4, -0.8, 0.8, 2.4]) {
        b.box(ax, 2.3, 1.05, 1.0, 2.2, 0.2, 0x0f172a); // pointed waterfront arcades!
      }
      // Iconic gleaming white square Swahili minaret topped with green-rimmed gallery!
      b.box(-2.8, 5.7, -2.6, 2.0, 4.6, 2.0, 0xf8fafc);
      b.box(-2.8, 10.3, -2.6, 2.2, 0.55, 2.2, 0x15803d);
      b.box(-2.8, 10.85, -2.6, 1.2, 1.1, 1.2, 0xffffff);
      // Traditional wooden Indian Ocean dhow sailboat with lateen sail moored below!
      b.box(3.2, 0.55, 3.6, 2.8, 0.5, 1.0, 0x78350f);
      b.box(3.2, 1.05, 3.6, 0.2, 2.4, 1.4, 0xfefce8);
      return true;
    }

    case 'kmlacsale': {
      // Lac Salé (Dziani Boundouni / Grand Comore Salt Crater) — mesmerizing sulfurous emerald-turquoise circular volcanic crater lake beside the ocean!
      b.box(0, 0, -4.2, 13.0, 0.45, 3.4, 0x0284c7); // Indian Ocean coast
      b.box(0, 0, 1.4, 13.0, 0.65, 8.6, 0x4d7c0f);
      // Circular volcanic tuff crater rim enclosing the sacred crater lake
      b.box(0, 0.65, -2.4, 10.6, 2.4, 2.0, 0x57534e);
      b.box(0, 0.65, 4.4, 10.6, 2.2, 2.0, 0x57534e);
      b.box(-4.6, 0.65, 1.0, 2.0, 2.4, 7.6, 0x44403c);
      b.box(4.6, 0.65, 1.0, 2.0, 2.4, 7.6, 0x44403c);
      // Vivid luminous turquoise-emerald mineral lake shimmering inside the crater!
      b.box(0, 0.65, 1.0, 7.4, 0.45, 5.2, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.45 });
      b.box(0, 1.05, 1.0, 5.2, 0.15, 3.4, 0x2dd4bf, { emissive: 0x14b8a6, emissiveIntensity: 0.35 });
      // White mineral salt rim & tropical palms perched on the crater edge
      b.box(-4.6, 3.05, 2.2, 0.32, 2.4, 0.32, 0x78350f);
      b.box(-4.6, 5.45, 2.2, 1.8, 0.5, 1.8, 0x16a34a);
      b.box(4.6, 3.05, -0.4, 0.32, 2.4, 0.32, 0x78350f);
      b.box(4.6, 5.45, -0.4, 1.8, 0.5, 1.8, 0x22c55e);
      return true;
    }

    case 'kmchomoni': {
      // Chomoni Beach (Grande Comore) — dramatic jet-black basalt lava formations framing powdery white coral sand & electric cyan surf!
      b.box(0, 0, -2.6, 13.0, 0.45, 6.4, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(0, 0, 2.8, 13.0, 0.65, 5.8, 0xffffff); // dazzling white sand crescent!
      // Dramatic black volcanic lava crags & natural tidepool arch framing left & right
      b.box(-4.4, 0.5, -0.6, 3.6, 2.8, 5.8, 0x18181b);
      b.box(4.6, 0.5, -0.2, 3.4, 2.4, 5.2, 0x27272a);
      b.box(0, 0.48, 0.2, 6.4, 0.14, 1.0, 0xe0f2fe); // bright Indian Ocean surf
      // Leaning tropical palms & thatched beach pavilion
      b.box(-1.6, 0.65, 3.6, 2.2, 1.3, 1.8, 0x92400e);
      b.box(-1.6, 1.95, 3.6, 2.6, 0.6, 2.2, 0xd97706);
      for (const px of [1.8, 3.8, -4.4]) {
        b.box(px, 0.65, 3.8, 0.32, 3.2, 0.32, 0x78350f);
        b.box(px, 3.85, 3.6, 2.0, 0.55, 2.0, 0x16a34a);
      }
      return true;
    }

    case 'kmmutsamudu': {
      // 1786 Mutsamudu Citadel (Anjouan "Island of Perfumes") — hilltop coral-stone sultanate fortress overlooking whitewashed medina & clove-scented slopes!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Clove & ylang-ylang terraced Anjouan hills
      // Steep green citadel bluff
      b.box(0, 0.65, -0.6, 10.2, 2.8, 7.8, 0x4d7c0f);
      // 1786 Sultan Abdallah I whitewashed volcanic-and-coral stone star fortress!
      b.box(0, 3.45, -0.6, 8.2, 3.0, 5.8, 0xe7dfd1);
      b.corners(3.6, 3.45, 1.8, 3.6, 1.8, 0xd6cfc2); // bastion corners
      // Crenellated coral ramparts, central watch keep & antique iron cannons
      b.box(0, 6.45, -1.4, 3.6, 2.4, 2.8, 0xf5efe6);
      for (const cx of [-2.0, 0, 2.0]) {
        b.box(cx, 6.45, 2.4, 0.35, 0.35, 1.1, 0x1c1917);
      }
      // Whitewashed Swahili medina roofs clustered at the base of the hill
      for (const mx of [-3.4, 0, 3.4]) {
        b.box(mx, 0.65, 4.2, 2.2, 1.4, 1.8, 0xf8fafc);
        b.box(mx, 2.05, 4.2, 2.3, 0.3, 1.9, 0xb45309);
      }
      return true;
    }

    case 'kmdosdudragon': {
      // Dos du Dragon ("Dragon's Back", Grande Comore) — dramatic serrated black-and-green volcanic sea ridge curving like a sleeping dragon's spine into turquoise surf!
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      // Dramatic serrated volcanic headland ridge descending in jagged "dragon spine" humps into the ocean!
      b.box(-4.2, 0.45, -1.6, 3.4, 5.4, 3.8, 0x27272a);
      b.box(-4.2, 5.85, -1.6, 2.4, 1.4, 2.6, 0x166534); // tallest dragon crest!
      b.box(-1.2, 0.45, -0.4, 3.4, 4.2, 3.4, 0x3f3f46);
      b.box(-1.2, 4.65, -0.4, 2.2, 1.2, 2.4, 0x15803d); // second spine ridge!
      b.box(1.8, 0.45, 0.8, 3.2, 3.0, 3.0, 0x27272a);
      b.box(1.8, 3.45, 0.8, 2.0, 0.9, 2.0, 0x4d7c0f); // third spine ridge!
      b.box(4.4, 0.45, 1.8, 2.4, 1.8, 2.2, 0x18181b); // dragon tail plunging into foaming surf!
      // White crashing Indian Ocean breakers wrapping the rocky dragon spine
      b.box(0.4, 0.48, 0.4, 10.6, 0.16, 4.8, 0xe0f2fe);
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
