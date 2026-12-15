import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 12 Batch 4 — Palau (+8), Vanuatu (+8), Samoa (+8), Cabo Verde (+8) = 32 models
export function buildDeepStep12IslandsVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇵🇼 PALAU (+8)
    // ==========================================
    case 'pw12ngerulmudcapitol': {
      // Emerald hilltop plateau overlooking Babeldaob rainforest
      b.box(0, 0, 0, 11.4, 0.5, 10.2, 0x15803d);
      b.box(0, 0.5, -0.3, 10.0, 0.45, 8.6, 0x16a34a);
      // Travertine ceremonial plaza & grand entry stairs
      b.box(0, 0.95, 0.2, 8.8, 0.25, 7.2, 0xe7e5e4);
      b.box(0, 0.65, 4.1, 3.4, 0.35, 1.1, 0xd6d3d1);
      // Central Neoclassical Legislative Rotunda
      const white = 0xf8fafc;
      const trim = 0xe2e8f0;
      const domeTone = 0xf1f5f9;
      b.box(0, 1.2, -1.6, 4.8, 2.5, 3.6, white);
      b.box(0, 3.7, -1.6, 5.1, 0.35, 3.9, trim);
      // Front colonnade pillars & pediment portico
      for (const px of [-1.8, -0.9, 0.0, 0.9, 1.8]) {
        b.box(px, 1.2, 0.55, 0.32, 2.45, 0.32, white);
      }
      b.box(0, 3.65, 0.55, 4.3, 0.32, 0.55, trim);
      b.box(0, 3.97, 0.55, 3.1, 0.42, 0.45, white);
      b.box(0, 4.39, 0.55, 1.6, 0.35, 0.4, white);
      // Warm glowing Capitol windows
      for (const wx of [-1.4, 0.0, 1.4]) {
        b.box(wx, 1.9, 0.24, 0.55, 0.95, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Soaring drum, ribbed dome & luminous cupola lantern
      b.box(0, 4.05, -1.6, 3.2, 1.2, 3.2, trim);
      b.box(0, 5.25, -1.6, 2.8, 0.95, 2.8, domeTone);
      b.box(0, 6.2, -1.6, 2.0, 0.75, 2.0, white);
      b.box(0, 6.95, -1.6, 1.1, 0.5, 1.1, domeTone);
      b.box(0, 7.45, -1.6, 0.65, 0.65, 0.65, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.65 });
      b.box(0, 8.1, -1.6, 0.2, 0.75, 0.2, 0xf59e0b);
      // Flanking Executive (left) & Judicial (right) colonnaded wings
      for (const sx of [-3.5, 3.5]) {
        b.box(sx, 1.2, 1.1, 2.1, 2.0, 3.4, white);
        b.box(sx, 3.2, 1.1, 2.3, 0.35, 3.6, trim);
        b.box(sx, 3.55, 1.1, 1.6, 0.35, 2.8, 0x94a3b8);
        b.box(sx, 1.95, 2.84, 0.9, 0.85, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      }
      // Tropical palms flanking the ceremonial plaza
      for (const [px, pz] of [
        [-4.8, 3.6],
        [4.8, 3.6],
        [-4.8, -3.5],
        [4.8, -3.5],
      ]) {
        b.box(px, 0.95, pz, 0.28, 1.7, 0.28, 0x78350f);
        b.box(px, 2.6, pz, 1.35, 0.48, 1.35, 0x15803d);
      }
      return true;
    }

    case 'pw12kbbridge': {
      // Deep cobalt Toachel Mid ocean channel between Koror & Babeldaob
      b.box(0, 0, 0, 12.0, 0.45, 9.6, 0x0369a1);
      b.box(0, 0.43, 0, 11.6, 0.14, 8.8, 0x06b6d4, { opacity: 0.72 });
      // Lush emerald Koror (left) & Airai/Babeldaob (right) island abutments
      b.box(-5.0, 0.45, 0, 2.2, 1.75, 7.6, 0x15803d);
      b.box(-5.2, 2.2, -1.6, 1.6, 1.1, 3.2, 0x16a34a);
      b.box(5.0, 0.45, 0, 2.2, 1.75, 7.6, 0x15803d);
      b.box(5.2, 2.2, 1.5, 1.6, 1.1, 3.2, 0x16a34a);
      // Concrete bridge piers rising from turquoise water
      const concrete = 0xf1f5f9;
      const shade = 0xcbd5e1;
      for (const px of [-2.4, 2.4]) {
        b.box(px, 0.45, 0, 0.95, 2.2, 2.4, shade);
        // Twin slender white H-frame cable-stayed pylons
        b.box(px, 2.65, -0.95, 0.55, 5.2, 0.55, concrete);
        b.box(px, 2.65, 0.95, 0.55, 5.2, 0.55, concrete);
        b.box(px, 6.9, 0, 0.52, 0.45, 2.1, concrete);
        b.box(px, 4.9, 0, 0.45, 0.35, 2.0, shade);
        b.box(px, 7.85, 0, 0.35, 0.35, 0.35, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.8 });
      }
      // Graceful arched extradosed roadway deck spanning the strait
      b.box(0, 2.35, 0, 11.4, 0.48, 2.1, concrete);
      b.box(0, 2.83, 0, 11.4, 0.14, 1.5, 0x334155); // Asphalt deck
      b.box(0, 2.97, 0, 10.6, 0.06, 0.14, 0xfacc15); // Center line
      // Fan of gleaming white stay cables descending from both pylons
      for (const side of [-1, 1]) {
        const px = side * 2.4;
        for (const [dx, dy] of [
          [-1.5, 0.9],
          [-0.9, 1.8],
          [0.9, 1.8],
          [1.5, 0.9],
        ]) {
          for (const cz of [-0.95, 0.95]) {
            b.box(px + dx, 2.85 + dy * 0.55, cz, 0.12, dy * 1.45, 0.12, 0xe2e8f0);
          }
        }
      }
      // Glowing white-and-blue Palauan reef skiff gliding beneath the central span
      b.box(0.2, 0.55, 2.5, 1.7, 0.35, 0.65, 0xf8fafc);
      b.box(0.1, 0.9, 2.5, 0.65, 0.32, 0.5, 0x0284c7);
      b.box(-0.9, 0.55, 2.5, 1.1, 0.08, 0.35, 0xe0f2fe, { opacity: 0.85 });
      return true;
    }

    case 'pw12airaibai': {
      // Shaded Ordomel forest clearing & ancient volcanic stone odesongel platform
      b.box(0, 0, 0, 11.2, 0.45, 10.4, 0x166534);
      b.box(0, 0.45, 0, 8.2, 0.65, 8.4, 0x78716c); // Raised basalt stone foundation
      b.box(0, 1.1, 0, 7.2, 0.4, 7.4, 0x57534e);
      // Ceremonial basalt stone entry path & ancient monolith seat
      b.box(0, 0.45, 4.7, 2.2, 0.25, 1.4, 0xa8a29e);
      b.box(3.3, 1.1, 3.2, 0.55, 1.15, 0.55, 0x78716c);
      // Hardwood mortise-and-tenon Bai base walls & low arched entries
      const timber = 0x78350f;
      const darkWood = 0x451a03;
      const thatch = 0x854d0e;
      const thatchLight = 0xa16207;
      b.box(0, 1.5, 0, 5.2, 1.6, 5.8, timber);
      b.box(0, 1.65, 2.95, 1.1, 1.15, 0.18, 0x1c1917); // Entry doorway
      b.box(-1.5, 1.65, 2.95, 0.75, 0.95, 0.18, 0x1c1917);
      b.box(1.5, 1.65, 2.95, 0.75, 0.95, 0.18, 0x1c1917);
      // Soaring steeply-pitched Palauan A-frame nipa-thatch roof
      const tiers = [
        [6.4, 0.9, 6.8, thatch],
        [5.4, 0.9, 6.6, thatchLight],
        [4.4, 0.9, 6.4, thatch],
        [3.4, 0.9, 6.2, thatchLight],
        [2.4, 0.85, 6.0, thatch],
        [1.4, 0.85, 5.8, thatchLight],
        [0.65, 0.75, 5.9, darkWood],
      ] as const;
      let curY = 3.1;
      for (const [rw, rh, rl, col] of tiers) {
        b.box(0, curY, 0, rw, rh, rl, col);
        curY += rh;
      }
      // Vividly painted red-ochre, white, black & gold Palauan storyboard gable (front & back)
      for (const gz of [3.15, -3.15]) {
        b.box(0, 3.2, gz, 5.2, 0.65, 0.2, 0xb91c1c); // Crimson ochre band
        b.box(0, 3.85, gz, 4.4, 0.65, 0.2, 0xfef3c7); // Cream lime panel
        b.box(0, 4.5, gz, 3.5, 0.65, 0.2, 0x1c1917); // Charcoal narrative band
        b.box(0, 5.15, gz, 2.6, 0.65, 0.2, 0xb91c1c); // Red ochre upper band
        b.box(0, 5.8, gz, 1.7, 0.65, 0.2, 0xfacc15); // Golden sun & rooster crest
        b.box(0, 6.45, gz, 0.9, 0.55, 0.2, 0xf8fafc); // White gable apex
        // Carved golden-red storyboard motifs across the cream band
        for (const mx of [-1.4, 0.0, 1.4]) {
          b.box(mx, 3.92, gz + (gz > 0 ? 0.12 : -0.12), 0.42, 0.42, 0.1, 0xdc2626);
        }
      }
      // Projecting carved ridge beam finials
      b.box(0, 8.75, 3.25, 0.35, 0.55, 0.65, 0xf59e0b);
      b.box(0, 8.75, -3.25, 0.35, 0.55, 0.65, 0xf59e0b);
      // Slender betel palms flanking the heritage stone court
      for (const [px, pz] of [
        [-4.5, 3.4],
        [4.5, 3.4],
        [-4.5, -3.4],
        [4.5, -3.4],
      ]) {
        b.box(px, 0.45, pz, 0.26, 2.6, 0.26, 0x78350f);
        b.box(px, 3.0, pz, 1.4, 0.55, 1.4, 0x15803d);
      }
      return true;
    }

    case 'pw12longbeach': {
      // Crystal neon-aquamarine Rock Islands Southern Lagoon over coral reef seabed
      b.box(0, 0, 0, 12.2, 0.72, 11.0, 0x0284c7);
      b.box(0, 0.7, 0, 11.8, 0.24, 10.4, 0x22d3ee, { opacity: 0.78 });
      // Shallow glowing turquoise sandbar shelf
      b.box(0, 0.88, 0.2, 9.8, 0.16, 4.8, 0x67e8f9, { opacity: 0.82 });
      // Sinuous curving ivory-white tidal sandbar ribbon emerging at low tide
      const sand = 0xfef9c3;
      const sandBright = 0xfffbeb;
      const segments: [number, number, number, number][] = [
        [-3.4, -2.1, 2.6, 1.8],
        [-1.8, -1.0, 2.5, 1.5],
        [-0.3, 0.1, 2.5, 1.4],
        [1.2, 1.1, 2.5, 1.45],
        [2.7, 2.0, 2.4, 1.6],
        [3.9, 2.6, 2.0, 1.4],
      ];
      for (let i = 0; i < segments.length; i++) {
        const [sx, sz, sw, sd] = segments[i];
        b.box(sx, 0.92, sz, sw, 0.34, sd, i % 2 === 0 ? sandBright : sand);
      }
      // Large wave-undercut emerald mushroom Rock Island at northwest end of sandbar
      b.box(-3.8, 0.8, -2.5, 2.3, 1.4, 2.3, 0xa8a29e); // Undercut limestone stem
      b.box(-3.8, 2.2, -2.5, 3.8, 1.35, 3.7, 0x15803d);
      b.box(-3.8, 3.55, -2.5, 3.0, 1.25, 2.9, 0x16a34a);
      b.box(-3.8, 4.8, -2.5, 2.0, 0.95, 1.9, 0x22c55e);
      // Tall companion mushroom karst islet across the northeast channel
      b.box(3.9, 0.8, -2.7, 1.5, 1.15, 1.5, 0xa8a29e);
      b.box(3.9, 1.95, -2.7, 2.7, 1.15, 2.6, 0x15803d);
      b.box(3.9, 3.1, -2.7, 1.9, 0.9, 1.8, 0x16a34a);
      // Third emerald karst pinnacle anchoring the southeastern lagoon tip
      b.box(4.4, 0.8, 2.8, 1.2, 0.9, 1.2, 0xa8a29e);
      b.box(4.4, 1.7, 2.8, 2.2, 0.95, 2.1, 0x15803d);
      b.box(4.4, 2.65, 2.8, 1.4, 0.65, 1.3, 0x22c55e);
      // Anchored white Palauan lagoon tour boat & blue sun canopy
      b.box(-1.6, 0.92, 2.8, 2.0, 0.38, 0.8, 0xf8fafc);
      b.box(-1.6, 1.3, 2.8, 1.05, 0.45, 0.68, 0x0284c7);
      // Vibrant coral gardens glowing beneath the clear shallows
      b.box(2.2, 0.78, -1.2, 1.0, 0.32, 0.95, 0xf97316);
      b.box(1.4, 0.78, -1.7, 0.8, 0.28, 0.75, 0xec4899);
      b.box(-1.2, 0.78, -3.2, 0.9, 0.3, 0.85, 0xa855f7);
      return true;
    }

    case 'pw12bloodynoseridge': {
      // Southern Peleliu coastal shelf & serene blue sea fringe
      b.box(0, 0, 0, 11.4, 0.45, 10.4, 0x0e7490);
      b.box(0, 0.45, -0.4, 10.2, 0.85, 8.8, 0x166534);
      // Jagged stepped coral-limestone Umurbrogol Ridge spine
      const coral = 0xd6d3d1;
      const karst = 0xa8a29e;
      const jungle = 0x15803d;
      b.box(0, 1.3, -0.8, 8.4, 1.4, 6.8, karst);
      b.box(-0.3, 2.7, -1.1, 6.4, 1.4, 5.0, coral);
      b.box(-0.2, 4.1, -1.2, 4.4, 1.2, 3.6, karst);
      // Jungle vine cloaks draping the coral-karst flanks
      b.box(-3.6, 2.3, 0.8, 2.0, 1.4, 2.6, jungle);
      b.box(3.4, 2.4, -2.0, 2.1, 1.6, 2.5, 0x16a34a);
      b.box(-2.4, 3.9, -2.6, 2.2, 1.3, 1.9, jungle);
      // Winding concrete memorial stairway climbing the ridge
      for (let s = 0; s < 5; s++) {
        b.box(0.0, 1.3 + s * 0.75, 3.2 - s * 0.72, 1.4, 0.32, 0.75, 0xe7e5e4);
      }
      // Summit memorial stone terrace & soaring white Peleliu Peace Obelisk
      b.box(-0.2, 5.3, -1.2, 3.2, 0.45, 2.8, 0xf5f5f4);
      b.box(-0.2, 5.75, -1.2, 1.4, 0.65, 1.4, 0xe2e8f0);
      b.box(-0.2, 6.4, -1.2, 0.95, 2.6, 0.95, 0xf8fafc);
      b.box(-0.2, 9.0, -1.2, 0.65, 0.65, 0.65, 0xf8fafc);
      b.box(-0.2, 9.65, -1.2, 0.32, 0.45, 0.32, 0xf59e0b);
      b.box(-0.2, 6.9, -0.68, 0.48, 0.65, 0.1, 0xb45309); // Bronze commemorative plaque
      // Historic weathered concrete command bunker nested in right ridge flank
      b.box(2.9, 1.3, 1.5, 2.2, 1.35, 1.9, 0x78716c);
      b.box(2.9, 2.65, 1.5, 2.4, 0.35, 2.1, 0x57534e);
      b.box(2.9, 1.75, 2.5, 1.2, 0.42, 0.15, 0x1c1917); // Bunker observation slit
      return true;
    }

    case 'pw12kayangelatoll': {
      // Deep Pacific outer ocean shelf & coral reef foundation
      b.box(0, 0, 0, 12.2, 0.75, 11.4, 0x1e3a8a);
      // Outer foaming white coral reef breaker ring
      b.box(0, 0.74, 0, 11.0, 0.18, 10.2, 0xe0f2fe, { opacity: 0.78 });
      // Luminous turquoise inner Kayangel atoll lagoon
      b.box(0.4, 0.78, 0.4, 8.8, 0.22, 8.0, 0x22d3ee, { opacity: 0.85 });
      b.box(0.6, 0.86, 0.6, 6.6, 0.16, 5.8, 0x67e8f9, { opacity: 0.8 });
      // Horseshoe-shaped main Ngcheangel coral motu & companion sand motus
      const sand = 0xfef3c7;
      const palmGreen = 0x15803d;
      b.box(-3.0, 0.88, -0.5, 2.4, 0.55, 7.0, sand);
      b.box(-0.2, 0.88, -3.6, 7.0, 0.55, 2.4, sand);
      b.box(3.4, 0.88, -2.1, 2.0, 0.55, 3.6, sand);
      // Secondary southern emerald sand spit motu (Ngeriungs)
      b.box(3.4, 0.88, 2.9, 2.6, 0.48, 2.0, 0xfffbeb);
      b.box(3.4, 1.36, 2.9, 1.5, 0.55, 1.2, 0x16a34a);
      // Emerald forest canopy strip crowning the main coral motu
      b.box(-3.0, 1.43, -0.6, 1.65, 0.75, 5.8, palmGreen);
      b.box(-0.2, 1.43, -3.6, 5.8, 0.75, 1.65, 0x16a34a);
      // Charming thatched coastal pavilion on Ngcheangel beach
      b.box(-2.6, 1.43, 1.6, 1.3, 0.8, 1.2, 0x92400e);
      b.box(-2.6, 2.23, 1.6, 1.6, 0.55, 1.5, 0xa16207);
      // Tall swaying coconut palms along the horseshoe motu
      for (const [px, pz, ph] of [
        [-3.1, -3.2, 2.4],
        [-3.1, -0.8, 2.6],
        [-3.0, 2.6, 2.1],
        [-0.6, -3.6, 2.7],
        [1.8, -3.5, 2.4],
        [3.4, -1.8, 2.1],
        [3.5, 2.8, 1.9],
      ]) {
        b.box(px, 1.75, pz, 0.26, ph, 0.26, 0x92400e);
        b.box(px, 1.75 + ph, pz, 1.35, 0.5, 1.35, 0x22c55e);
      }
      // Traditional timber village jetty jutting into the calm inner lagoon
      b.box(-1.0, 1.15, 0.8, 2.8, 0.18, 0.75, 0x92400e);
      for (const jx of [-1.8, -0.9, 0.1]) {
        b.box(jx, 0.85, 0.8, 0.2, 0.48, 0.8, 0x78350f);
      }
      // White-and-blue outrigger fishing skiff beside the jetty & coral bommies
      b.box(0.8, 1.0, 1.5, 1.35, 0.28, 0.55, 0xf8fafc);
      b.box(0.8, 1.28, 1.5, 0.5, 0.25, 0.42, 0x0284c7);
      b.box(1.5, 0.88, -0.8, 0.9, 0.28, 0.9, 0xf97316);
      return true;
    }

    case 'pw12angaurlighthouse': {
      // Open-ocean Pacific swell & foaming surf shelf below Angaur's cliff
      b.box(0, 0, 0, 11.4, 0.45, 10.6, 0x1d4ed8);
      b.box(0, 0.44, 2.8, 10.8, 0.18, 3.6, 0xe0f2fe, { opacity: 0.82 });
      // Rugged limestone sea cliff promontory
      const cliff = 0xa8a29e;
      const cliffDark = 0x78716c;
      b.box(0, 0.45, -1.2, 9.6, 1.8, 7.2, cliffDark);
      b.box(-0.3, 2.25, -1.5, 8.2, 1.5, 5.8, cliff);
      b.box(-0.3, 3.75, -1.5, 8.4, 0.45, 6.0, 0x15803d); // Lush jungle ridge crest
      // Historic weathered concrete Angaur Lighthouse tower
      const concrete = 0xe7e5e4;
      const weather = 0xd6d3d1;
      b.box(-1.1, 4.2, -1.6, 2.6, 1.2, 2.6, weather);
      b.box(-1.1, 5.4, -1.6, 2.0, 2.5, 2.0, concrete);
      b.box(-1.1, 7.9, -1.6, 1.65, 2.2, 1.65, weather);
      // Gallery deck, illuminated glass lantern & copper dome
      b.box(-1.1, 10.1, -1.6, 2.25, 0.32, 2.25, 0x475569);
      b.box(-1.1, 10.42, -1.6, 1.25, 1.05, 1.25, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.95 });
      b.box(-1.1, 11.47, -1.6, 1.45, 0.45, 1.45, 0x334155);
      b.box(-1.1, 11.92, -1.6, 0.75, 0.4, 0.75, 0x334155);
      b.box(-1.1, 12.32, -1.6, 0.2, 0.55, 0.2, 0xf59e0b);
      // Historic vermilion Torii shrine gate beside the ridge trail
      b.box(2.2, 4.2, 0.1, 0.34, 2.6, 0.34, 0xdc2626);
      b.box(3.8, 4.2, 0.1, 0.34, 2.6, 0.34, 0xdc2626);
      b.box(3.0, 6.25, 0.1, 2.1, 0.24, 0.32, 0xdc2626);
      b.box(3.0, 6.8, 0.1, 2.7, 0.32, 0.42, 0xb91c1c);
      b.box(3.0, 7.12, 0.1, 2.9, 0.16, 0.44, 0x1e293b);
      // Dense Angaur coastal jungle palms
      for (const [tx, tz] of [
        [-3.5, -0.4],
        [-3.2, -3.4],
        [1.8, -3.2],
      ]) {
        b.box(tx, 4.2, tz, 0.3, 1.6, 0.3, 0x78350f);
        b.box(tx, 5.7, tz, 1.45, 0.95, 1.45, 0x16a34a);
      }
      return true;
    }

    case 'pw12belaumuseum': {
      // Koror botanical museum grounds & stone courtyard paths
      b.box(0, 0, 0, 11.6, 0.45, 10.4, 0x16a34a);
      b.box(0, 0.45, 1.6, 9.4, 0.16, 4.8, 0xe7e5e4);
      // Contemporary two-story Belau National Museum pavilion (left-back)
      const wall = 0xf5f5f4;
      const trim = 0xd6d3d1;
      const roof = 0x1e3a8a;
      b.box(-1.6, 0.45, -1.8, 6.4, 3.5, 4.0, wall);
      // Glass gallery atrium facade
      b.box(-1.6, 0.8, 0.24, 4.4, 2.5, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35, opacity: 0.86 });
      // Cantilevered tropical double-pitch Pacific blue roof
      b.box(-1.6, 3.95, -1.8, 7.2, 0.42, 4.8, trim);
      b.box(-1.6, 4.37, -1.8, 6.4, 0.75, 4.0, roof);
      b.box(-1.6, 5.12, -1.8, 4.4, 0.55, 2.6, 0x1d4ed8);
      // Outdoor full-scale carved Heritage Bai on the right lawn
      b.box(3.3, 0.45, 1.6, 3.0, 0.4, 3.4, 0x78716c);
      b.box(3.3, 0.85, 1.6, 2.2, 1.05, 2.6, 0x78350f);
      b.box(3.3, 1.9, 1.6, 2.8, 0.65, 3.0, 0x854d0e);
      b.box(3.3, 2.55, 1.6, 2.0, 0.65, 2.8, 0xa16207);
      b.box(3.3, 3.2, 1.6, 1.1, 0.65, 2.6, 0x854d0e);
      b.box(3.3, 2.15, 3.12, 2.0, 0.55, 0.14, 0xb91c1c); // Painted Bai gable
      b.box(3.3, 2.7, 3.12, 1.2, 0.45, 0.14, 0xfacc15);
      // Traditional carved Yapese/Palauan stone money disc display on pedestal
      b.box(-3.3, 0.61, 2.5, 1.1, 0.35, 0.8, 0xa8a29e);
      b.box(-3.3, 0.96, 2.5, 1.2, 1.2, 0.3, 0xd6d3d1);
      b.box(-3.3, 1.4, 2.5, 0.35, 0.35, 0.36, 0x16a34a);
      // Hibiscus flower beds framing the entrance
      for (const [fx, fz, col] of [
        [-0.4, 3.4, 0xec4899],
        [-1.8, 3.4, 0xf97316],
        [0.8, 3.4, 0xeab308],
      ]) {
        b.box(fx, 0.61, fz, 0.75, 0.55, 0.65, 0x15803d);
        b.box(fx, 1.16, fz, 0.38, 0.28, 0.38, col);
      }
      return true;
    }

    // ==========================================
    // 🇻🇺 VANUATU (+8)
    // ==========================================
    case 'vu12roimatadomain': {
      // Turquoise Havannah Harbour bay & coral-sand shore of Artok Island
      b.box(0, 0, 0, 11.8, 0.55, 10.8, 0x0284c7);
      b.box(0, 0.52, 3.3, 11.4, 0.18, 4.0, 0x22d3ee, { opacity: 0.8 });
      b.box(0, 0.55, -1.2, 10.8, 0.6, 7.8, 0xfef3c7); // Coral beach terrace
      b.box(0, 1.15, -1.8, 9.8, 0.55, 6.4, 0x15803d); // Sacred tapu forest clearing
      // Sacred earthen burial plaza of Chief Roi Mata bordered with coral stones
      b.box(0, 1.7, -1.1, 5.8, 0.22, 4.4, 0xe7e5e4);
      // Iconic upright standing carved coral-limestone monolith stelae
      const coral = 0xf5f5f4;
      const coralShade = 0xd6d3d1;
      b.box(-0.7, 1.92, -1.2, 0.68, 2.8, 0.42, coral); // Main Chief Roi Mata monolith
      b.box(0.7, 1.92, -1.2, 0.6, 2.35, 0.38, coralShade);
      for (const [mx, mz, mh] of [
        [-2.0, -0.3, 1.6],
        [-1.1, 0.4, 1.4],
        [1.1, 0.4, 1.5],
        [2.0, -0.3, 1.7],
        [0.0, -2.3, 1.85],
      ]) {
        b.box(mx, 1.92, mz, 0.48, mh, 0.32, coral);
      }
      // Ancestral sacred banyan tree shading the burial clearing
      b.box(-3.5, 1.7, -3.1, 1.25, 3.1, 1.25, 0x78350f);
      b.box(-4.0, 1.7, -2.1, 0.5, 2.5, 0.5, 0x92400e);
      b.box(-3.2, 4.6, -2.9, 4.4, 1.65, 3.9, 0x166534);
      b.box(-3.2, 6.25, -2.9, 3.1, 1.1, 2.8, 0x16a34a);
      // Coastal Mangaas ceremonial thatched shelter & casuarina canopy on right flank
      b.box(3.5, 1.7, -2.8, 2.2, 1.2, 1.8, 0x92400e);
      b.box(3.5, 2.9, -2.8, 2.6, 0.75, 2.2, 0xa16207);
      b.box(3.5, 3.65, -2.8, 1.6, 0.55, 1.6, 0x854d0e);
      // Traditional dug-out outrigger canoe resting on Artok white sand
      b.box(2.2, 1.15, 1.7, 2.2, 0.38, 0.58, 0x92400e);
      b.box(2.2, 1.15, 2.35, 1.6, 0.16, 0.18, 0xb45309);
      return true;
    }

    case 'vu12presidentcoolidge': {
      // Sandy Segond Channel reef seabed & translucent underwater ocean basin
      b.box(0, 0, 0, 11.8, 0.5, 10.2, 0xd6cbb5);
      b.box(0, 0.5, 0, 11.6, 0.16, 9.8, 0x0284c7, { opacity: 0.35 });
      // Rocky coral slope supporting the resting ship hull
      b.box(-1.2, 0.5, -1.8, 8.6, 1.2, 4.2, 0x78716c);
      // Colossal tilted sunken ocean liner hull (SS President Coolidge)
      const hullDark = 0x334155;
      const hullRust = 0x9a3412;
      const deckWhite = 0xe2e8f0;
      b.box(0.0, 1.1, -0.4, 8.8, 1.6, 2.8, hullDark);
      b.box(0.0, 2.7, -0.8, 8.4, 1.1, 2.4, hullRust); // Oxidized steel upper hull
      // Pointed bow prow jutting right
      b.box(4.8, 1.3, -0.5, 1.4, 2.2, 1.8, hullDark);
      b.box(5.6, 1.7, -0.5, 0.85, 1.7, 1.0, hullRust);
      // Promenade superstructure & bridge house angled along the resting deck
      b.box(-0.6, 2.9, 0.7, 5.4, 1.4, 1.5, deckWhite);
      b.box(1.4, 4.1, 0.3, 1.8, 1.1, 1.4, 0xf8fafc); // Wheelhouse bridge
      for (const wx of [-2.4, -1.2, 0.0, 1.2]) {
        b.box(wx, 3.3, 1.48, 0.55, 0.45, 0.12, 0x0f172a);
      }
      // Iconic twin ocean-liner smokestack funnels angled out from the superstructure
      b.box(-1.8, 3.8, -0.4, 1.1, 2.3, 1.1, hullRust);
      b.box(-1.8, 5.7, -0.4, 1.15, 0.45, 1.15, 0x1e293b);
      b.box(0.3, 3.8, -0.4, 1.1, 2.3, 1.1, hullRust);
      b.box(0.3, 5.7, -0.4, 1.15, 0.45, 1.15, 0x1e293b);
      // Forward deck mast & cargo crane boom
      b.box(3.4, 3.5, -0.3, 0.25, 2.8, 0.25, 0xcbd5e1);
      // Vibrant soft corals, brain corals & glowing reef sea fans colonizing the wreck
      for (const [cx, cy, cz, col] of [
        [-3.8, 0.5, 2.6, 0xf97316],
        [-1.8, 0.5, 3.0, 0xec4899],
        [1.5, 0.5, 2.9, 0xa855f7],
        [3.6, 0.5, 2.5, 0x14b8a6],
        [2.8, 3.8, 0.2, 0xf59e0b],
      ]) {
        b.box(cx, cy, cz, 0.95, 0.85, 0.85, col);
      }
      // Shimmering translucent turquoise surface canopy overhead
      b.box(0, 6.9, 0, 11.4, 0.18, 9.6, 0x38bdf8, { opacity: 0.28 });
      return true;
    }

    case 'vu12ambrymcaldera': {
      // Pitch-black lunar Ambrym volcanic ash plain base
      b.box(0, 0, 0, 11.8, 0.55, 10.6, 0x1c1917);
      b.box(0, 0.55, 0, 10.8, 0.35, 9.4, 0x292524);
      // Outer emerald jungle caldera rim along back edge
      b.box(-4.6, 0.55, -3.8, 2.6, 1.4, 2.4, 0x166534);
      b.box(4.6, 0.55, -3.8, 2.6, 1.3, 2.4, 0x15803d);
      // Twin active basalt cones: Benbow (left) & Marum (right)
      const lavaRock = 0x292524;
      const cinder = 0x44403c;
      // Benbow Volcano (left)
      b.box(-2.4, 0.9, -1.2, 4.6, 1.5, 4.4, lavaRock);
      b.box(-2.4, 2.4, -1.2, 3.5, 1.5, 3.4, cinder);
      b.box(-2.4, 3.9, -1.2, 2.4, 1.3, 2.4, lavaRock);
      // Glowing Benbow magma crater vent & smoke plume
      b.box(-2.4, 5.05, -1.2, 1.3, 0.45, 1.3, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.1 });
      b.box(-2.4, 5.8, -1.2, 1.1, 0.85, 1.1, 0x94a3b8, { opacity: 0.65 });
      b.box(-2.0, 6.7, -1.5, 1.5, 0.9, 1.3, 0xcbd5e1, { opacity: 0.55 });
      // Marum Volcano (right)
      b.box(2.3, 0.9, -1.0, 4.4, 1.4, 4.2, cinder);
      b.box(2.3, 2.3, -1.0, 3.2, 1.4, 3.2, lavaRock);
      b.box(2.3, 3.7, -1.0, 2.1, 1.2, 2.1, cinder);
      // Glowing Marum lava crater & magma fissure streak
      b.box(2.3, 4.75, -1.0, 1.15, 0.42, 1.15, 0xfef08a, { emissive: 0xf97316, emissiveIntensity: 1.2 });
      b.box(2.3, 2.4, 0.65, 0.38, 2.1, 0.25, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.95 });
      b.box(2.4, 5.55, -1.0, 1.05, 0.85, 1.05, 0x94a3b8, { opacity: 0.6 });
      // Iconic carved wooden Ambrym Tamtam slit drums standing at foreground trailhead
      for (const [dx, dh] of [
        [-2.8, 2.5],
        [-1.9, 2.1],
        [2.6, 2.4],
      ]) {
        b.box(dx, 0.9, 3.2, 0.52, dh, 0.52, 0x78350f);
        b.box(dx, 1.3, 3.48, 0.16, 1.1, 0.1, 0x1c1917); // Vertical drum slit
        b.box(dx, 0.9 + dh - 0.5, 3.48, 0.42, 0.35, 0.1, 0xfef3c7); // Carved face brow
      }
      return true;
    }

    case 'vu12melecascades': {
      // Rainforest valley base & lower crystal aquamarine swimming basin
      b.box(0, 0, 0, 11.4, 0.48, 10.6, 0x14532d);
      b.box(0, 0.48, 2.8, 7.6, 0.24, 3.8, 0x22d3ee, { opacity: 0.86 });
      // Stepped cream-limestone travertine terrace pools climbing toward the cliff
      const travertine = 0xe7e5e4;
      const travWarm = 0xd6d3d1;
      b.box(0, 0.48, 0.6, 6.8, 0.95, 2.4, travertine);
      b.box(0, 1.38, 0.6, 5.6, 0.18, 1.7, 0x06b6d4, { opacity: 0.88 });
      b.box(0, 0.48, -1.1, 6.0, 1.9, 2.0, travWarm);
      b.box(0, 2.34, -1.1, 4.8, 0.18, 1.4, 0x22d3ee, { opacity: 0.88 });
      // Overflow water sheets spilling between travertine tiers
      b.box(0, 0.65, 1.82, 3.6, 0.85, 0.22, 0xe0f2fe, { opacity: 0.9 });
      b.box(0, 1.5, -0.08, 3.2, 0.95, 0.22, 0xf0f9ff, { opacity: 0.92 });
      // Towering mossy rainforest cliff behind the upper pool
      b.box(0, 0.48, -3.4, 9.6, 6.4, 3.0, 0x57534e);
      b.box(0, 6.88, -3.4, 9.8, 0.55, 3.2, 0x15803d);
      // Thundering 35 m Mele silver-curtain plunge waterfall
      b.box(0, 2.4, -1.85, 2.2, 4.55, 0.45, 0x7dd3fc, { opacity: 0.88 });
      b.box(0, 2.45, -1.62, 1.4, 4.45, 0.24, 0xffffff, { opacity: 0.94 });
      b.box(0, 2.45, -1.1, 3.0, 0.4, 1.0, 0xf0f9ff, { opacity: 0.85 });
      // Giant tree ferns, orchids & red ginger flanking the cascade trail
      for (const [fx, fy, fz] of [
        [-4.2, 0.48, 1.8],
        [4.2, 0.48, 1.8],
        [-4.0, 0.48, -0.8],
        [4.0, 0.48, -0.8],
        [-3.4, 7.4, -3.4],
        [3.4, 7.4, -3.4],
      ]) {
        b.box(fx, fy, fz, 0.34, 1.5, 0.34, 0x78350f);
        b.box(fx, fy + 1.4, fz, 1.8, 0.85, 1.8, 0x16a34a);
      }
      b.box(-3.6, 0.5, 3.6, 0.5, 0.85, 0.5, 0xdc2626); // Scarlet rainforest ginger
      b.box(3.6, 0.5, 3.6, 0.5, 0.85, 0.5, 0xf97316);
      return true;
    }

    case 'vu12culturalcentre': {
      // Port Vila civic lawn & volcanic-sand drawing ceremonial forecourt
      b.box(0, 0, 0, 11.6, 0.45, 10.4, 0x15803d);
      b.box(0, 0.45, 1.6, 8.6, 0.2, 5.0, 0xd6d3d1);
      // Warm volcanic-sand drawing circle in the center of the plaza
      b.box(0, 0.65, 2.6, 2.8, 0.14, 2.2, 0x78716c);
      b.box(0, 0.79, 2.6, 1.8, 0.06, 1.4, 0xfef3c7); // Sand-drawing labyrinth lines
      // National Museum main exhibition pavilion
      const cream = 0xf5f0e1;
      const wood = 0x92400e;
      const roof = 0x334155;
      const roofRib = 0x475569;
      b.box(0, 0.45, -1.8, 7.8, 2.9, 4.4, cream);
      b.box(0, 0.8, 0.44, 4.6, 2.1, 0.16, 0x0ea5e9, { opacity: 0.78 });
      // Exterior timber portico posts
      for (const px of [-3.2, -1.6, 0.0, 1.6, 3.2]) {
        b.box(px, 0.45, 0.85, 0.28, 2.9, 0.28, wood);
      }
      // Iconic sweeping arched Melanesian canoe-hull pavilion roof
      b.box(0, 3.35, -1.5, 9.2, 0.55, 5.8, roof);
      b.box(0, 3.9, -1.5, 7.6, 0.65, 4.6, roofRib);
      b.box(0, 4.55, -1.5, 5.6, 0.65, 3.4, roof);
      b.box(0, 5.2, -1.5, 3.4, 0.5, 2.2, roofRib);
      // Swept upturned roof ridge tips like a traditional Pacific outrigger
      b.box(-4.7, 3.85, -1.5, 0.7, 0.55, 4.2, wood);
      b.box(4.7, 3.85, -1.5, 0.7, 0.55, 4.2, wood);
      // Guarding row of tall carved Ambrym tamtam slit-gongs flanking the forecourt
      for (const [tx, tz, th] of [
        [-3.4, 2.1, 2.6],
        [-2.7, 3.0, 2.2],
        [2.7, 3.0, 2.2],
        [3.4, 2.1, 2.6],
      ]) {
        b.box(tx, 0.65, tz, 0.48, th, 0.48, 0x78350f);
        b.box(tx, 1.1, tz + 0.26, 0.14, 1.1, 0.08, 0x1c1917);
        b.box(tx, 0.65 + th - 0.45, tz + 0.26, 0.36, 0.3, 0.08, 0xfef08a);
      }
      return true;
    }

    case 'vu12malekulanakamal': {
      // Misty highland Malekula jungle clearing & packed earthen nasara dance ground
      b.box(0, 0, 0, 11.4, 0.45, 10.6, 0x14532d);
      b.box(0, 0.45, 1.4, 7.6, 0.18, 5.6, 0x92400e); // Earthen nasara dance circle
      // Grand traditional woven-bamboo & sago-palm thatched Nakamal hall
      const bamboo = 0xd97706;
      const thatch = 0x854d0e;
      const thatchDark = 0x713f12;
      b.box(-0.4, 0.45, -2.2, 6.2, 1.35, 4.0, bamboo);
      b.box(-0.4, 0.6, -0.15, 1.4, 1.15, 0.18, 0x1c1917); // Low darkened doorway
      // Steep sweeping thatched roof dropping low to the forest floor
      b.box(-0.4, 1.8, -2.2, 7.2, 0.8, 4.8, thatch);
      b.box(-0.4, 2.6, -2.2, 5.8, 0.85, 4.4, thatchDark);
      b.box(-0.4, 3.45, -2.2, 4.2, 0.85, 4.0, thatch);
      b.box(-0.4, 4.3, -2.2, 2.6, 0.85, 3.6, thatchDark);
      b.box(-0.4, 5.15, -2.2, 1.1, 0.75, 3.8, 0x451a03);
      // Carved ancestral gable finial & pig-tusk emblem
      b.box(-0.4, 4.6, -0.12, 0.9, 0.9, 0.2, 0xfef3c7);
      b.box(-0.4, 5.75, -0.1, 0.28, 0.8, 0.28, 0xdc2626);
      // Sacred ring of 6 carved upright breadfruit tamtam slit-gongs around the nasara
      for (const [gx, gz, gh] of [
        [-2.8, 1.4, 2.7],
        [-2.1, 3.1, 2.2],
        [-0.4, 3.7, 2.5],
        [1.4, 3.4, 2.3],
        [2.7, 2.2, 2.8],
        [2.9, 0.6, 2.1],
      ]) {
        b.box(gx, 0.63, gz, 0.5, gh, 0.5, 0x78350f);
        b.box(gx, 1.0, gz + 0.27, 0.14, 1.05, 0.08, 0x1c1917);
        b.box(gx, 0.63 + gh - 0.5, gz + 0.27, 0.36, 0.32, 0.08, 0xfef3c7);
      }
      // Mossy ancestral stone altar & glowing ceremonial hearth embers in center
      b.box(0.0, 0.63, 1.5, 1.3, 0.55, 1.1, 0x78716c);
      b.box(0.0, 1.18, 1.5, 0.55, 0.28, 0.55, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.9 });
      // Surrounding highland jungle trees
      for (const [tx, tz] of [
        [-4.6, -2.8],
        [4.4, -2.8],
        [-4.6, 2.8],
        [4.5, 2.6],
      ]) {
        b.box(tx, 0.45, tz, 0.38, 2.3, 0.38, 0x78350f);
        b.box(tx, 2.65, tz, 1.9, 1.35, 1.9, 0x16a34a);
      }
      return true;
    }

    case 'vu12maewofalls': {
      // Emerald rainforest river basin of Maewo ("Island of Water")
      b.box(0, 0, 0, 11.4, 0.48, 10.6, 0x14532d);
      b.box(-0.6, 0.48, 2.4, 7.2, 0.22, 4.2, 0x0d9488, { opacity: 0.85 });
      // Towering mossy volcanic cliff with stepped shelves
      b.box(-0.5, 0.48, -2.6, 9.8, 3.2, 4.2, 0x44403c);
      b.box(-0.8, 3.68, -3.1, 8.6, 2.9, 3.2, 0x57534e);
      b.box(-0.8, 6.58, -3.1, 8.8, 0.55, 3.4, 0x15803d);
      // Twin multi-tiered silver jungle waterfalls cascading down the left & center cliff
      b.box(-2.4, 0.68, -0.45, 1.65, 5.95, 0.42, 0x7dd3fc, { opacity: 0.88 });
      b.box(-2.4, 0.72, -0.22, 1.0, 5.85, 0.22, 0xf0f9ff, { opacity: 0.94 });
      b.box(-0.1, 0.68, -0.45, 1.3, 3.1, 0.4, 0x7dd3fc, { opacity: 0.86 });
      b.box(-0.1, 3.68, -1.45, 1.3, 2.95, 0.35, 0xe0f2fe, { opacity: 0.9 });
      b.box(-1.8, 0.68, 0.5, 3.2, 0.38, 1.3, 0xffffff, { opacity: 0.82 }); // Misty splash foam
      // Arched limestone Moon Cave grotto on the right cliff flank with glowing pool
      b.box(3.1, 0.48, -0.6, 3.2, 3.3, 2.8, 0xa8a29e);
      b.box(3.1, 3.78, -0.6, 2.8, 0.65, 2.4, 0x16a34a);
      b.box(3.1, 0.7, 0.82, 1.75, 2.1, 0.3, 0x0f172a); // Cave mouth arch
      b.box(3.1, 0.68, 0.95, 1.9, 0.28, 1.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.7, opacity: 0.9 });
      // Stepped stone-walled irrigated water-taro terraces on left foreground
      for (let t = 0; t < 3; t++) {
        b.box(-4.2, 0.48 + t * 0.42, 2.8 - t * 1.0, 2.0, 0.42, 0.95, 0x78716c);
        b.box(-4.2, 0.9 + t * 0.42, 2.8 - t * 1.0, 1.7, 0.22, 0.7, 0x22c55e);
      }
      // Lush canopy crowns along the ridge crest
      for (const [tx, tz] of [
        [-3.8, -3.2],
        [0.4, -3.2],
        [3.1, 4.4],
      ]) {
        const ty = tz < 0 ? 7.1 : 0.48;
        b.box(tx, ty, tz, 0.35, 1.3, 0.35, 0x78350f);
        b.box(tx, ty + 1.25, tz, 1.7, 1.05, 1.7, 0x16a34a);
      }
      return true;
    }

    case 'vu12tannabanyan': {
      // Verdant Tanna highland meadow & central shaded village meeting circle
      b.box(0, 0, 0, 11.8, 0.5, 11.0, 0x166534);
      b.box(0, 0.5, 0, 7.4, 0.16, 7.2, 0x78350f); // Packed earthen ceremonial floor
      // Massive central mother trunk & Cathedral ring of gnarled aerial pillar roots
      const bark = 0x78350f;
      const barkDark = 0x451a03;
      const barkWarm = 0x92400e;
      b.box(0, 0.66, -0.4, 1.9, 4.2, 1.9, bark);
      const pillars: [number, number, number][] = [
        [-3.2, -2.4, 0.65],
        [3.2, -2.4, 0.65],
        [-3.5, 0.2, 0.55],
        [3.5, 0.2, 0.55],
        [-2.7, 2.5, 0.6],
        [2.7, 2.5, 0.6],
        [0.0, -3.4, 0.7],
        [-1.6, -1.6, 0.5],
        [1.6, -1.6, 0.5],
        [-1.8, 1.4, 0.48],
        [1.8, 1.4, 0.48],
      ];
      for (let i = 0; i < pillars.length; i++) {
        const [px, pz, pw] = pillars[i];
        b.box(px, 0.66, pz, pw, 4.1, pw, i % 2 === 0 ? barkDark : barkWarm);
      }
      // Spreading cathedral branch beams tying aerial trunks together
      b.box(0, 4.3, -0.2, 7.8, 0.55, 1.2, bark);
      b.box(0, 4.3, -0.2, 1.2, 0.55, 7.4, barkWarm);
      // Colossal sprawling football-pitch-scale multi-tiered emerald banyan canopy
      b.box(0, 4.8, 0, 10.4, 1.45, 9.6, 0x15803d);
      b.box(-0.4, 6.25, -0.3, 8.8, 1.35, 8.0, 0x16a34a);
      b.box(0.3, 7.6, 0.2, 6.4, 1.1, 5.8, 0x22c55e);
      b.box(0, 8.7, 0, 3.6, 0.75, 3.4, 0x4ade80);
      // Ceremonial stone kava circle & glowing hearth inside the living root cathedral
      b.box(0, 0.66, 1.7, 1.3, 0.45, 1.0, 0x92400e); // Carved timber kava bowl (tanoa)
      b.box(0, 0.66, 2.9, 0.55, 0.3, 0.55, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.8 });
      return true;
    }

    // ==========================================
    // 🇼🇸 SAMOA (+8)
    // ==========================================
    case 'ws12bahaitemple': {
      // Lush Tiapapata highland botanical park terraces
      b.box(0, 0, 0, 11.6, 0.5, 11.0, 0x15803d);
      b.box(0, 0.5, 0, 9.6, 0.45, 9.0, 0x16a34a);
      // Star-shaped reflecting pools & formal white ceremonial approach
      b.box(0, 0.95, 3.8, 2.2, 0.16, 2.4, 0xe7e5e4);
      b.box(-3.2, 0.95, 3.0, 1.8, 0.14, 1.8, 0x38bdf8, { opacity: 0.85 });
      b.box(3.2, 0.95, 3.0, 1.8, 0.14, 1.8, 0x38bdf8, { opacity: 0.85 });
      // Raised circular stone plinth of the Mother Temple of the Pacific
      const white = 0xf8fafc;
      const marble = 0xe2e8f0;
      const glass = 0x7dd3fc;
      b.box(0, 0.95, -0.3, 6.8, 0.55, 6.8, marble);
      b.box(0, 1.5, -0.3, 5.8, 0.4, 5.8, white);
      // Open-sided Samoan fale-inspired sanctuary colonnade & warm glowing interior
      b.box(0, 1.9, -0.3, 4.4, 2.3, 4.4, glass, { emissive: 0x38bdf8, emissiveIntensity: 0.35, opacity: 0.82 });
      b.box(0, 2.2, -0.3, 2.4, 1.6, 2.4, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      // Nine sculptural white radial buttress ribs curving up into the 30 m dome
      const angles = [0, 40, 80, 120, 160, 200, 240, 280, 320];
      for (const deg of angles) {
        const rad = (deg * Math.PI) / 180;
        const rx = Math.cos(rad) * 2.55;
        const rz = -0.3 + Math.sin(rad) * 2.55;
        b.box(rx, 1.9, rz, 0.42, 3.2, 0.42, white);
      }
      // Soaring luminous white nine-sided ribbed lotus-fale dome
      b.box(0, 4.2, -0.3, 5.2, 1.25, 5.2, white);
      b.box(0, 5.45, -0.3, 4.1, 1.25, 4.1, marble);
      b.box(0, 6.7, -0.3, 2.9, 1.15, 2.9, white);
      b.box(0, 7.85, -0.3, 1.7, 0.9, 1.7, marble);
      b.box(0, 8.75, -0.3, 0.85, 0.75, 0.85, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.85 });
      b.box(0, 9.5, -0.3, 0.24, 0.85, 0.24, 0xf59e0b);
      // Tropical palms & hibiscus borders
      for (const [px, pz] of [
        [-4.5, -3.8],
        [4.5, -3.8],
        [-4.7, 1.2],
        [4.7, 1.2],
      ]) {
        b.box(px, 0.95, pz, 0.26, 1.7, 0.26, 0x78350f);
        b.box(px, 2.6, pz, 1.35, 0.55, 1.35, 0x15803d);
      }
      return true;
    }

    case 'ws12apiacathedral': {
      // Apia Harbour turquoise waterfront & Beach Road promenade
      b.box(0, 0, 0, 11.6, 0.45, 10.6, 0x0284c7);
      b.box(0, 0.42, 3.9, 11.4, 0.16, 2.6, 0x22d3ee, { opacity: 0.8 });
      b.box(0, 0.45, -1.0, 11.4, 0.5, 8.2, 0xd6d3d1); // Waterfront stone forecourt
      b.box(0, 0.95, 2.1, 9.4, 0.2, 1.8, 0xe7e5e4);
      // Immaculate Conception Cathedral pale-cream Neo-Renaissance basilica
      const cream = 0xfef3c7;
      const stone = 0xf5f0e1;
      const domeBlue = 0x06b6d4;
      const domeDeep = 0x0891b2;
      b.box(0, 0.95, -2.0, 5.4, 3.9, 5.6, stone);
      b.box(0, 4.85, -2.0, 5.8, 0.75, 5.8, 0x0e7490); // Steep coastal slate roof
      b.box(0, 5.6, -2.0, 3.8, 0.65, 5.2, 0x155e75);
      // Grand central arched portico & glowing stained-glass rose window
      b.box(0, 0.95, 1.0, 3.2, 4.3, 0.7, cream);
      b.box(0, 1.1, 1.38, 1.25, 1.75, 0.16, 0x451a03); // Arched timber doors
      b.box(0, 3.45, 1.38, 1.15, 1.15, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      b.box(0, 5.25, 1.0, 2.2, 0.65, 0.65, cream);
      b.box(0, 5.9, 1.0, 0.22, 0.85, 0.22, 0xf59e0b); // Facade cross
      // Twin soaring Neo-Renaissance bell towers crowned with turquoise cupolas
      for (const tx of [-2.9, 2.9]) {
        b.box(tx, 0.95, 0.5, 1.85, 5.4, 1.85, cream);
        b.box(tx, 6.35, 0.5, 2.05, 0.35, 2.05, stone);
        b.box(tx, 5.1, 1.45, 0.65, 1.05, 0.14, 0x1e293b); // Belfry arch
        b.box(tx, 6.7, 0.5, 1.55, 0.85, 1.55, domeBlue);
        b.box(tx, 7.55, 0.5, 1.05, 0.75, 1.05, domeDeep);
        b.box(tx, 8.3, 0.5, 0.2, 0.8, 0.2, 0xf59e0b);
      }
      // Coastal seawall palms lining Apia Bay
      for (const px of [-4.6, 4.6]) {
        b.box(px, 0.95, 2.4, 0.26, 2.1, 0.26, 0x78350f);
        b.box(px, 3.0, 2.4, 1.4, 0.5, 1.4, 0x15803d);
      }
      return true;
    }

    case 'ws12maotafono': {
      // Narrow Mulinu'u Peninsula flanked by turquoise Apia Lagoon on both sides
      b.box(0, 0, 0, 11.8, 0.45, 10.6, 0x0284c7);
      b.box(0, 0.42, 0, 11.4, 0.16, 10.0, 0x22d3ee, { opacity: 0.78 });
      // Emerald peninsula lawn & ceremonial paved plaza
      b.box(0, 0.45, 0, 8.4, 0.48, 10.2, 0x16a34a);
      b.box(0, 0.93, 0.3, 6.8, 0.22, 7.2, 0xe7e5e4);
      // Grand ceremonial steps & crimson Samoan welcome carpet
      b.box(0, 0.93, 4.0, 3.0, 0.28, 1.1, 0xd6d3d1);
      b.box(0, 1.16, 3.3, 1.1, 0.08, 2.5, 0xb91c1c);
      // Iconic contemporary circular Samoan Parliament Fale (Maota Fono)
      const silver = 0xe2e8f0;
      const slate = 0x64748b;
      const timber = 0x92400e;
      b.box(0, 1.15, -0.3, 5.2, 2.4, 5.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.3, opacity: 0.82 });
      // Rhythmic exterior timber-and-steel fale perimeter pillars
      for (const deg of [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]) {
        const rad = (deg * Math.PI) / 180;
        b.box(Math.cos(rad) * 2.95, 1.15, -0.3 + Math.sin(rad) * 2.95, 0.28, 2.6, 0.28, timber);
      }
      // Sweeping radial cantilevered circular fale tele dome roof
      b.box(0, 3.55, -0.3, 7.4, 0.5, 7.4, silver);
      b.box(0, 4.05, -0.3, 6.2, 0.75, 6.2, slate);
      b.box(0, 4.8, -0.3, 4.6, 0.8, 4.6, silver);
      b.box(0, 5.6, -0.3, 2.9, 0.7, 2.9, slate);
      b.box(0, 6.3, -0.3, 1.5, 0.55, 1.5, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(0, 6.85, -0.3, 0.25, 0.9, 0.25, 0xf8fafc);
      // Flagpole bearing Samoa's crimson-and-royal-blue banner
      b.box(-3.2, 1.15, 3.4, 0.16, 3.4, 0.16, 0xe2e8f0);
      b.box(-2.7, 3.85, 3.4, 0.95, 0.55, 0.08, 0xdc2626);
      b.box(-2.95, 4.05, 3.44, 0.45, 0.28, 0.08, 0x1d4ed8);
      return true;
    }

    case 'ws12fagaloabay': {
      // Deep cobalt-and-jade volcanic fjord waters of Fagaloa Bay
      b.box(0, 0, 0, 11.6, 0.48, 10.6, 0x0f766e);
      b.box(0, 0.45, 1.4, 6.2, 0.16, 7.6, 0x0284c7, { opacity: 0.85 });
      // Twin dramatic 600 m emerald volcanic fjord walls framing the bay
      const ridgeDark = 0x14532d;
      const ridgeMid = 0x15803d;
      const ridgeBright = 0x16a34a;
      // Left towering cliff ridge
      b.box(-4.2, 0.48, -0.6, 3.2, 2.8, 8.8, ridgeDark);
      b.box(-4.4, 3.28, -1.2, 2.6, 2.4, 6.8, ridgeMid);
      b.box(-4.5, 5.68, -1.8, 1.8, 1.6, 4.4, ridgeBright);
      // Right towering cliff ridge
      b.box(4.2, 0.48, -0.6, 3.2, 2.6, 8.8, ridgeDark);
      b.box(4.4, 3.08, -1.3, 2.5, 2.3, 6.4, ridgeMid);
      b.box(4.5, 5.38, -2.0, 1.7, 1.5, 4.0, ridgeBright);
      // Back amphitheater volcanic headwall & silver waterfall ribbon
      b.box(0, 0.48, -4.0, 6.4, 3.8, 2.4, ridgeDark);
      b.box(0, 4.28, -4.2, 5.4, 2.2, 1.8, ridgeMid);
      b.box(-0.6, 0.7, -2.75, 0.8, 4.6, 0.28, 0xe0f2fe, { opacity: 0.9 });
      // Uafato curved golden sand shoreline & three traditional thatched coastal fales
      b.box(0, 0.48, -1.8, 5.8, 0.32, 2.2, 0xfef3c7);
      for (const fx of [-1.8, 0.2, 2.0]) {
        b.box(fx, 0.8, -1.6, 1.35, 0.22, 1.25, 0xd6d3d1); // Raised coral-pebble floor
        b.box(fx - 0.5, 1.02, -1.1, 0.14, 0.72, 0.14, 0x78350f);
        b.box(fx + 0.5, 1.02, -1.1, 0.14, 0.72, 0.14, 0x78350f);
        b.box(fx, 1.74, -1.6, 1.65, 0.48, 1.5, 0xa16207); // Rounded pandanus thatch roof
        b.box(fx, 2.22, -1.6, 1.1, 0.38, 1.0, 0x854d0e);
      }
      // Outrigger canoe gliding across the tranquil emerald fjord
      b.box(0.5, 0.6, 2.4, 1.7, 0.28, 0.52, 0x92400e);
      b.box(0.5, 0.6, 2.95, 1.3, 0.14, 0.16, 0xb45309);
      return true;
    }

    case 'ws12pulemeleimound': {
      // Dense Savai'i Palauli rainforest floor
      b.box(0, 0, 0, 11.6, 0.5, 11.0, 0x14532d);
      b.box(0, 0.5, 0, 10.6, 0.25, 10.0, 0x166534);
      // Colossal dry-stacked volcanic basalt truncated step pyramid (Pulemelei Mound)
      const basaltDark = 0x292524;
      const basaltMid = 0x44403c;
      const basaltMoss = 0x57534e;
      b.box(0, 0.75, 0, 8.2, 1.25, 7.6, basaltDark);
      b.box(0, 2.0, 0, 7.0, 1.25, 6.4, basaltMid);
      b.box(0, 3.25, 0, 5.8, 1.25, 5.2, basaltDark);
      b.box(0, 4.5, 0, 4.6, 1.1, 4.0, basaltMoss);
      // Flat paved ancient ceremonial summit platform & standing basalt hearth stones
      b.box(0, 5.6, 0, 4.0, 0.25, 3.4, 0x78716c);
      for (const [sx, sz] of [
        [-1.3, -1.0],
        [1.3, -1.0],
        [-1.3, 1.0],
        [1.3, 1.0],
      ]) {
        b.box(sx, 5.85, sz, 0.45, 0.6, 0.45, 0xa8a29e);
      }
      // Sunken ceremonial east & west basalt access ramps climbing the stepped pyramid
      for (const side of [-1, 1]) {
        b.box(side * 4.5, 0.75, 0, 1.4, 0.8, 1.7, basaltMid);
        b.box(side * 3.8, 1.55, 0, 1.3, 0.9, 1.5, 0x78716c);
        b.box(side * 3.1, 2.45, 0, 1.2, 0.95, 1.4, basaltMid);
        b.box(side * 2.4, 3.4, 0, 1.1, 1.05, 1.3, 0x78716c);
      }
      // Mossy rainforest ferns & ancient banyans encroaching on the stone corners
      for (const [tx, tz] of [
        [-4.5, -4.0],
        [4.5, -4.0],
        [-4.5, 4.0],
        [4.5, 4.0],
      ]) {
        b.box(tx, 0.75, tz, 0.42, 2.5, 0.42, 0x78350f);
        b.box(tx, 3.2, tz, 2.0, 1.4, 2.0, 0x15803d);
      }
      b.box(-2.4, 4.5, 2.4, 1.1, 0.65, 0.9, 0x22c55e); // Moss & ferns clinging to tiers
      b.box(2.5, 3.25, -2.5, 1.1, 0.65, 0.9, 0x16a34a);
      return true;
    }

    case 'ws12falealupocanopy': {
      // Lush lowland rainforest preserve floor of western Savai'i
      b.box(0, 0, 0, 11.8, 0.5, 10.2, 0x14532d);
      b.box(0, 0.5, 0, 10.8, 0.35, 9.2, 0x166534);
      // Left colossal ancient banyan tree & spiral wooden tower stairs
      const bark = 0x78350f;
      const timber = 0xd97706;
      const woodLight = 0xf59e0b;
      b.box(-3.6, 0.85, -0.4, 1.8, 6.2, 1.8, bark);
      b.box(-3.6, 6.8, -0.4, 4.4, 1.8, 4.2, 0x15803d);
      b.box(-3.6, 8.6, -0.4, 3.0, 1.2, 2.9, 0x22c55e);
      // Spiral climbing staircase wrapping around left giant trunk
      for (let s = 0; s < 5; s++) {
        const ang = s * 1.15;
        b.box(-3.6 + Math.cos(ang) * 1.35, 1.3 + s * 1.05, -0.4 + Math.sin(ang) * 1.35, 0.95, 0.24, 0.95, timber);
      }
      // High wooden treehouse observation deck at 30 m elevation
      b.box(-3.6, 6.1, -0.4, 3.0, 0.32, 3.0, woodLight);
      b.box(-3.6, 6.42, 1.05, 3.0, 0.45, 0.16, timber);
      b.box(-3.6, 6.42, -1.85, 3.0, 0.45, 0.16, timber);
      // Right colossal banyan anchor tree & receiving platform
      b.box(3.8, 0.85, 0.4, 1.65, 5.9, 1.65, 0x92400e);
      b.box(3.8, 6.5, 0.4, 4.0, 1.7, 3.9, 0x16a34a);
      b.box(3.8, 8.2, 0.4, 2.6, 1.1, 2.6, 0x22c55e);
      b.box(3.8, 5.85, 0.4, 2.6, 0.3, 2.6, woodLight);
      // Iconic swaying plank-and-cable aerial canopy suspension bridge
      for (let i = 0; i < 9; i++) {
        const t = i / 8;
        const bx = -2.2 + t * 4.7;
        const bz = -0.3 + t * 0.6;
        const sag = Math.sin(t * Math.PI) * 0.65;
        const by = 5.9 - sag;
        b.box(bx, by, bz, 0.52, 0.18, 1.05, timber);
        b.box(bx, by + 0.65, bz - 0.52, 0.56, 0.1, 0.08, 0xe2e8f0); // Steel suspension cable
        b.box(bx, by + 0.65, bz + 0.52, 0.56, 0.1, 0.08, 0xe2e8f0);
      }
      // Understory jungle ferns & shrubs beneath the sky-bridge
      for (const [fx, fz] of [
        [-1.0, 2.4],
        [1.4, -2.5],
        [0.2, 0.8],
      ]) {
        b.box(fx, 0.85, fz, 1.5, 1.1, 1.5, 0x15803d);
      }
      return true;
    }

    case 'ws12manonoisland': {
      // Crystal shallow turquoise reef lagoon encircling car-free Manono Island
      b.box(0, 0, 0, 11.8, 0.42, 11.0, 0x0284c7);
      b.box(0, 0.4, 0, 11.2, 0.18, 10.4, 0x22d3ee, { opacity: 0.82 });
      // White-sand coastal ring & verdant oval emerald island body
      b.box(0, 0.48, -0.3, 8.6, 0.38, 7.8, 0xfef3c7);
      b.box(0, 0.86, -0.5, 7.2, 0.75, 6.4, 0x15803d);
      b.box(-0.5, 1.61, -0.9, 5.2, 1.05, 4.6, 0x16a34a);
      // Prehistoric multi-armed basalt Star Mound (Tia Seu Lupe) crowning the central hill
      const stone = 0x57534e;
      const stoneTop = 0x78716c;
      b.box(-0.5, 2.66, -0.9, 2.4, 0.75, 2.4, stone);
      b.box(-0.5, 2.66, -0.9, 4.0, 0.58, 0.9, stoneTop); // Star arms E-W
      b.box(-0.5, 2.66, -0.9, 0.9, 0.58, 4.0, stoneTop); // Star arms N-S
      b.box(-0.5, 3.41, -0.9, 1.8, 0.22, 1.8, 0xa8a29e);
      // Peaceful car-free coastal thatched village fales along the southern sand crescent
      for (const [fx, fz] of [
        [-2.2, 2.5],
        [0.4, 2.8],
        [2.6, 1.9],
      ]) {
        b.box(fx, 0.86, fz, 1.35, 0.2, 1.2, 0xe7e5e4);
        b.box(fx - 0.45, 1.06, fz + 0.4, 0.14, 0.65, 0.14, 0x78350f);
        b.box(fx + 0.45, 1.06, fz + 0.4, 0.14, 0.65, 0.14, 0x78350f);
        b.box(fx, 1.71, fz, 1.6, 0.45, 1.45, 0xa16207);
        b.box(fx, 2.16, fz, 1.05, 0.35, 0.95, 0x854d0e);
      }
      // Swaying coconut palms & traditional wooden canoe resting in clear shallows
      for (const [px, pz] of [
        [-3.4, 0.6],
        [3.1, -1.6],
        [-3.1, -2.5],
      ]) {
        b.box(px, 0.86, pz, 0.24, 2.1, 0.24, 0x78350f);
        b.box(px, 2.9, pz, 1.35, 0.48, 1.35, 0x22c55e);
      }
      b.box(2.8, 0.58, 3.9, 1.7, 0.28, 0.52, 0x92400e);
      b.box(2.8, 0.58, 4.45, 1.2, 0.12, 0.14, 0xd97706);
      return true;
    }

    case 'ws12apolimacrater': {
      // Deep sapphire Apolima Strait ocean swells
      b.box(0, 0, 0, 11.8, 0.45, 11.0, 0x1e3a8a);
      b.box(0, 0.43, 0, 11.2, 0.15, 10.4, 0x0284c7, { opacity: 0.72 });
      // Hidden tranquil turquoise village bay inside the volcanic crater bowl
      b.box(0, 0.46, 0.4, 5.2, 0.16, 4.8, 0x22d3ee, { opacity: 0.88 });
      // Foaming narrow rock gateway breach facing front
      b.box(0, 0.48, 3.6, 1.8, 0.18, 2.2, 0xe0f2fe, { opacity: 0.85 });
      // Dramatic horseshoe-shaped sheer extinct volcanic tuff cone cliffs
      const rock = 0x57534e;
      const green = 0x15803d;
      const bright = 0x16a34a;
      // Back highest crater ridge wall
      b.box(0, 0.45, -3.2, 8.2, 2.6, 2.6, rock);
      b.box(0, 3.05, -3.4, 7.2, 2.1, 2.2, green);
      b.box(0, 5.15, -3.5, 5.4, 1.2, 1.7, bright);
      // Left curving fortress cliff arm
      b.box(-3.6, 0.45, 0.0, 2.4, 2.4, 7.2, rock);
      b.box(-3.7, 2.85, -0.3, 2.0, 1.8, 6.2, green);
      b.box(-2.4, 0.45, 3.2, 2.4, 1.8, 1.8, rock);
      b.box(-2.4, 2.25, 3.2, 2.0, 0.9, 1.5, green);
      // Right curving fortress cliff arm
      b.box(3.6, 0.45, 0.0, 2.4, 2.4, 7.2, rock);
      b.box(3.7, 2.85, -0.3, 2.0, 1.8, 6.2, green);
      b.box(2.4, 0.45, 3.2, 2.4, 1.8, 1.8, rock);
      b.box(2.4, 2.25, 3.2, 2.0, 0.9, 1.5, green);
      // Gleaming white Apolima Summit Lighthouse crowning the high volcanic rim
      b.box(-0.6, 6.35, -3.5, 1.5, 0.5, 1.5, 0xe2e8f0);
      b.box(-0.6, 6.85, -3.5, 1.05, 2.4, 1.05, 0xf8fafc);
      b.box(-0.6, 9.25, -3.5, 1.35, 0.25, 1.35, 0x334155);
      b.box(-0.6, 9.5, -3.5, 0.85, 0.85, 0.85, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.0 });
      b.box(-0.6, 10.35, -3.5, 0.95, 0.45, 0.95, 0xdc2626);
      // Tiny hidden Apolima Tai village houses nestled on the inner sandy beach
      b.box(0, 0.5, -1.3, 4.4, 0.3, 1.4, 0xfef3c7);
      for (const [vx, col] of [
        [-1.2, 0xdc2626],
        [0.2, 0x0284c7],
        [1.4, 0xd97706],
      ]) {
        b.box(vx, 0.8, -1.3, 0.85, 0.55, 0.75, 0xf8fafc);
        b.box(vx, 1.35, -1.3, 1.0, 0.35, 0.88, col);
      }
      return true;
    }

    // ==========================================
    // 🇨🇻 CABO VERDE (+8)
    // ==========================================
    case 'cv12praiapalace': {
      // Atlantic bay waters below Praia's dramatic basalt Plateau cliff
      b.box(0, 0, 0, 11.6, 0.45, 10.6, 0x0369a1);
      b.box(0, 0.43, 3.8, 11.2, 0.16, 2.6, 0x38bdf8, { opacity: 0.78 });
      // Sheer dark volcanic basalt cliff lifting the historic Plateau district
      b.box(0, 0.45, -1.1, 10.6, 1.85, 7.6, 0x44403c);
      b.box(0, 2.3, -1.1, 10.8, 0.32, 7.8, 0xe7e5e4); // Cobblestone Plateau esplanade
      // White cliffside balustrade along the oceanfront promenade
      for (let bx = -4.6; bx <= 4.6; bx += 1.15) {
        b.box(bx, 2.62, 2.65, 0.4, 0.55, 0.25, 0xf8fafc);
      }
      b.box(0, 3.12, 2.65, 9.8, 0.16, 0.28, 0xf8fafc);
      // Iconic 1894 ochre-and-white Neoclassical Presidential Palace
      const ochre = 0xeab308;
      const ochreWarm = 0xd97706;
      const white = 0xf8fafc;
      const tile = 0xb91c1c;
      b.box(0, 2.62, -1.8, 8.2, 3.4, 4.2, ochre);
      // Central projecting neoclassical colonnade portico & triangular pediment
      b.box(0, 2.62, 0.55, 3.6, 3.6, 0.7, white);
      b.box(0, 6.22, 0.55, 2.8, 0.65, 0.65, ochreWarm);
      b.box(0, 6.87, 0.55, 1.6, 0.45, 0.55, white);
      // Terracotta hipped tiled roof
      b.box(0, 6.02, -1.8, 8.6, 0.65, 4.6, tile);
      b.box(0, 6.67, -1.8, 6.8, 0.55, 3.2, 0x991b1b);
      // Shuttered colonial windows & glowing ceremonial archway
      b.box(0, 2.85, 0.94, 1.15, 1.65, 0.14, 0x451a03);
      for (const wx of [-3.0, -2.0, 2.0, 3.0]) {
        b.box(wx, 3.3, 0.34, 0.55, 0.9, 0.14, 0x1e293b);
        b.box(wx, 4.75, 0.34, 0.55, 0.9, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Tall royal palms lining the Plateau viewpoint & Diogo Gomes bronze statue pedestal
      for (const px of [-4.4, 4.4]) {
        b.box(px, 2.62, 1.4, 0.26, 2.3, 0.26, 0x78350f);
        b.box(px, 4.85, 1.4, 1.45, 0.55, 1.45, 0x15803d);
      }
      b.box(2.7, 2.62, 1.8, 0.75, 0.85, 0.75, 0xd6d3d1);
      b.box(2.7, 3.47, 1.8, 0.35, 0.95, 0.35, 0x92400e);
      return true;
    }

    case 'cv12donaamelia': {
      // Deep windy Atlantic swells of Canal de São Vicente & foaming breakers
      b.box(0, 0, 0, 11.6, 0.45, 10.6, 0x1d4ed8);
      b.box(0, 0.43, 2.6, 10.8, 0.18, 4.2, 0xe0f2fe, { opacity: 0.8 });
      // Dramatic black-and-ochre volcanic sea cliff of Ponta Machado
      const basalt = 0x292524;
      const volcanic = 0x57534e;
      const arid = 0xb45309;
      b.box(0, 0.45, -1.2, 9.2, 1.7, 7.2, basalt);
      b.box(-0.3, 2.15, -1.5, 7.6, 1.5, 5.8, volcanic);
      b.box(-0.4, 3.65, -1.6, 6.2, 0.65, 4.8, arid);
      // Whitewashed stone perimeter wall & 1894 Keeper's Cottage
      const white = 0xf8fafc;
      const red = 0xdc2626;
      b.box(1.5, 4.3, -1.4, 3.0, 1.65, 2.4, white);
      b.box(1.5, 5.95, -1.4, 3.2, 0.55, 2.6, red);
      b.box(1.5, 4.8, -0.15, 0.55, 0.7, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      // Crisp white masonry Farol de Dona Amélia lighthouse tower
      b.box(-1.5, 4.3, -1.5, 2.3, 1.4, 2.3, 0xe2e8f0);
      b.box(-1.5, 5.7, -1.5, 1.75, 2.6, 1.75, white);
      b.box(-1.5, 8.3, -1.5, 1.5, 1.6, 1.5, white);
      // Crimson accent band, observation gallery & gleaming red lantern dome
      b.box(-1.5, 7.2, -1.5, 1.82, 0.55, 1.82, red);
      b.box(-1.5, 9.9, -1.5, 2.1, 0.3, 2.1, 0x334155);
      b.box(-1.5, 10.2, -1.5, 1.15, 1.0, 1.15, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.05 });
      b.box(-1.5, 11.2, -1.5, 1.35, 0.55, 1.35, red);
      b.box(-1.5, 11.75, -1.5, 0.75, 0.45, 0.75, 0xb91c1c);
      b.box(-1.5, 12.2, -1.5, 0.18, 0.55, 0.18, 0xf8fafc);
      // Winding cobblestone ridge trail climbing from right flank
      for (let s = 0; s < 4; s++) {
        b.box(3.4 - s * 0.45, 2.2 + s * 0.52, 1.9 - s * 0.45, 1.1, 0.25, 0.65, 0xd6d3d1);
      }
      return true;
    }

    case 'cv12fontainhas': {
      // Foaming cobalt Atlantic base at the foot of Santo Antão's sheer coastal precipice
      b.box(0, 0, 0, 11.6, 0.45, 10.6, 0x0369a1);
      b.box(0, 0.43, 3.6, 11.2, 0.18, 2.8, 0xe0f2fe, { opacity: 0.82 });
      // Razor-sharp terraced volcanic mountain spur rising dramatically upward
      const cliff = 0x57534e;
      const green = 0x15803d;
      const terrace = 0x78716c;
      b.box(0, 0.45, -0.8, 9.4, 1.6, 7.6, cliff);
      b.box(0, 2.05, -1.2, 8.0, 1.6, 6.2, green);
      b.box(0, 3.65, -1.7, 6.2, 1.5, 4.6, terrace);
      b.box(0, 5.15, -2.2, 4.2, 1.4, 3.2, 0x16a34a);
      b.box(0, 6.55, -2.6, 2.6, 1.2, 2.2, 0x15803d);
      // Iconic cascading pastel mountain houses of Fontainhas perched along the ridge
      const houses: [number, number, number, number, number, number, number][] = [
        [-0.3, 7.75, -2.6, 1.7, 1.25, 1.4, 0xfacc15], // Butter-yellow summit house
        [-2.0, 6.55, -2.1, 1.55, 1.25, 1.4, 0x38bdf8], // Sky-blue cliff house
        [1.7, 6.55, -2.0, 1.6, 1.2, 1.35, 0xfb7185], // Rose-coral house
        [-2.7, 5.15, -0.8, 1.65, 1.2, 1.4, 0xf5f5f4], // Crisp whitewashed house
        [-0.5, 5.15, -0.6, 1.75, 1.3, 1.45, 0xf97316], // Warm apricot house
        [1.8, 5.15, -0.7, 1.55, 1.2, 1.4, 0xfef08a], // Lemon-ochre house
        [-1.3, 3.65, 0.8, 1.6, 1.15, 1.35, 0x60a5fa], // Cerulean lower terrace house
        [1.1, 3.65, 0.7, 1.65, 1.15, 1.35, 0xfda4af], // Pastel pink lower house
      ];
      for (const [hx, hy, hz, hw, hh, hd, col] of houses) {
        b.box(hx, hy, hz, hw, hh, hd, col);
        b.box(hx, hy + hh, hz, hw + 0.16, 0.36, hd + 0.16, 0xb91c1c); // Terracotta roof
        b.box(hx, hy + 0.35, hz + hd * 0.5 + 0.05, 0.34, 0.45, 0.08, 0x1e293b);
      }
      // Famous hand-laid cobblestone cliff footpath zigzagging across the basalt slopes
      for (let s = 0; s < 5; s++) {
        b.box(-3.6 + s * 1.6, 2.1 + s * 0.36, 2.2 - s * 0.25, 1.5, 0.22, 0.65, 0xd6d3d1);
      }
      return true;
    }

    case 'cv12buraconablueeye': {
      // Wild Atlantic lava coast of Sal Island & foaming ocean surf
      b.box(0, 0, 0, 11.8, 0.48, 10.6, 0x0c4a6e);
      b.box(0, 0.45, 3.4, 11.4, 0.22, 3.2, 0xe0f2fe, { opacity: 0.84 });
      // Pitch-black jagged volcanic basalt shelf framing both Olho Azul and the tidal pool
      const lavaDark = 0x1c1917;
      const lavaMid = 0x292524;
      const lavaRim = 0x44403c;
      b.box(0, 0.48, -0.8, 10.8, 1.6, 8.0, lavaDark);
      // Left elevated volcanic cavern rim housing Olho Azul (The Blue Eye)
      b.box(-2.4, 2.08, -1.2, 5.2, 1.35, 5.6, lavaMid);
      b.box(-4.2, 3.43, -1.2, 1.6, 0.8, 5.4, lavaRim);
      b.box(-0.6, 3.43, -1.2, 1.6, 0.8, 5.4, lavaRim);
      b.box(-2.4, 3.43, -3.4, 5.2, 0.8, 1.4, lavaRim);
      b.box(-2.4, 3.43, 1.0, 5.2, 0.75, 1.4, lavaDark);
      // Glowing electric neon-sapphire Olho Azul water iris recessed inside the circular skylight!
      b.box(-2.4, 2.1, -1.2, 2.2, 0.35, 2.2, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 1.0 });
      b.box(-2.4, 2.45, -1.2, 1.45, 0.25, 1.45, 0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 1.35 });
      b.box(-2.4, 2.7, -1.2, 0.7, 0.16, 0.7, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 1.4 });
      // Shaft of midday tropical sunlight piercing straight into the Blue Eye skylight
      b.box(-2.4, 3.0, -1.2, 0.65, 3.6, 0.65, 0xfef9c3, { emissive: 0xfef08a, emissiveIntensity: 0.75, opacity: 0.34 });
      // Right natural Buracona tidal lava swimming basin glowing turquoise
      b.box(2.8, 2.08, -0.6, 4.4, 0.65, 5.4, lavaRim);
      b.box(2.8, 2.45, -0.6, 3.1, 0.38, 3.9, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.4, opacity: 0.9 });
      // Wooden viewing walkway deck & rustic volcanic stone steps
      b.box(0.5, 2.75, 1.8, 2.8, 0.18, 1.1, 0x92400e);
      b.box(3.8, 2.75, 2.0, 1.1, 0.24, 1.6, 0xb45309);
      return true;
    }

    case 'cv12vianadunes': {
      // Sun-baked Boa Vista desert plain base
      b.box(0, 0, 0, 11.8, 0.48, 10.6, 0xd97706);
      b.box(0, 0.48, 0, 11.2, 0.35, 10.0, 0xf59e0b);
      // Sweeping wind-sculpted Saharan ivory-and-gold crescent dune ridges
      const ivory = 0xfef3c7;
      const gold = 0xfde68a;
      const warmSand = 0xfcd34d;
      // Main soaring northwest barchan crescent dune
      b.box(-2.2, 0.83, -1.6, 6.4, 0.9, 5.2, warmSand);
      b.box(-2.4, 1.73, -2.0, 5.2, 0.9, 3.8, gold);
      b.box(-2.5, 2.63, -2.4, 3.8, 0.85, 2.4, ivory);
      b.box(-2.5, 3.48, -2.7, 2.2, 0.6, 1.2, 0xfffbeb);
      // Secondary rippling eastern dune wave
      b.box(2.6, 0.83, 1.2, 5.4, 0.85, 4.6, gold);
      b.box(2.9, 1.68, 1.5, 4.0, 0.8, 3.2, ivory);
      b.box(3.1, 2.48, 1.7, 2.4, 0.6, 1.8, 0xfffbeb);
      // Front low wind-rippled sand drift
      b.box(-1.8, 0.83, 2.9, 4.6, 0.65, 2.4, ivory);
      b.box(-2.0, 1.48, 3.0, 2.8, 0.45, 1.3, 0xfffbeb);
      // Contrasting jagged dark basalt volcanic outcrops poking through the Saharan sand
      b.box(2.8, 0.83, -2.8, 1.8, 1.35, 1.6, 0x292524);
      b.box(3.6, 0.83, -2.2, 1.1, 0.9, 1.1, 0x44403c);
      b.box(-4.2, 0.83, 2.6, 1.3, 0.85, 1.2, 0x292524);
      // Desert oasis cluster: hardy date palms & flat-topped green acacias
      for (const [px, pz, ph] of [
        [0.8, -0.6, 2.5],
        [1.8, -1.3, 2.1],
        [-0.3, 0.4, 1.7],
      ]) {
        b.box(px, 0.83, pz, 0.28, ph, 0.28, 0x78350f);
        b.box(px, 0.83 + ph, pz, 1.55, 0.52, 1.55, 0x15803d);
      }
      return true;
    }

    case 'cv12saofilipesobrados': {
      // Atlantic surf foaming onto Fogo's dramatic jet-black volcanic sand beach
      b.box(0, 0, 0, 11.6, 0.45, 10.6, 0x0369a1);
      b.box(0, 0.43, 3.8, 11.2, 0.18, 2.2, 0xe0f2fe, { opacity: 0.84 });
      b.box(0, 0.45, 2.1, 11.2, 0.35, 2.4, 0x1c1917); // Jet-black basalt beach sand
      // Steep dark volcanic cliff supporting historic São Filipe town square
      b.box(0, 0.45, -1.6, 11.2, 1.9, 6.2, 0x292524);
      b.box(0, 2.35, -1.6, 11.2, 0.28, 6.2, 0xd6d3d1); // Cobblestone Praça 12 de Setembro
      // Row of three iconic pastel 19th-century Portuguese Sobrado townhouses
      const sobrados: [number, number, number, number, number][] = [
        [-3.4, 2.7, 3.1, 0xf472b6, 0xbe185d], // Coral-pink sobrado
        [0.0, 3.0, 3.5, 0x38bdf8, 0x0369a1], // Sky-blue grand central sobrado
        [3.4, 2.7, 3.1, 0xfbbf24, 0xb45309], // Sun-ochre sobrado
      ];
      for (const [sx, sw, sh, wallCol, trimCol] of sobrados) {
        b.box(sx, 2.63, -2.0, sw, sh, 3.4, wallCol);
        // Whitewashed corner trim & carved overhanging timber balcony veranda
        b.box(sx, 2.63 + sh * 0.48, -0.1, sw + 0.15, 0.22, 0.65, 0x78350f);
        b.box(sx, 2.63 + sh * 0.48 + 0.22, 0.18, sw + 0.1, 0.45, 0.14, trimCol);
        // Classic terracotta pitched tiled roof
        b.box(sx, 2.63 + sh, -2.0, sw + 0.24, 0.65, 3.65, 0xb91c1c);
        b.box(sx, 3.28 + sh, -2.0, sw - 0.6, 0.45, 2.5, 0x991b1b);
        // Colonial shuttered windows & arched wooden doorway
        b.box(sx, 2.85, -0.26, 0.72, 1.15, 0.14, 0x451a03);
        b.box(sx - 0.7, 4.45, -0.26, 0.5, 0.8, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(sx + 0.7, 4.45, -0.26, 0.5, 0.8, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Vibrant magenta bougainvillea cascades & cobbled steps descending to black beach
      b.box(-1.7, 2.63, -0.2, 0.85, 1.9, 0.75, 0xdb2777);
      b.box(1.7, 2.63, -0.2, 0.85, 1.7, 0.75, 0xe11d48);
      for (let s = 0; s < 4; s++) {
        b.box(0, 0.8 + s * 0.42, 1.9 - s * 0.35, 1.8, 0.28, 0.55, 0xa8a29e);
      }
      return true;
    }

    case 'cv12fortesaojose': {
      // Tranquil turquoise Maio harbour & wide golden sea-turtle beach
      b.box(0, 0, 0, 11.6, 0.45, 10.6, 0x06b6d4);
      b.box(0, 0.43, 3.6, 11.2, 0.16, 2.8, 0x22d3ee, { opacity: 0.82 });
      b.box(0, 0.45, -0.8, 10.8, 0.55, 8.2, 0xfde68a); // Golden sand beach & terrace
      // 1743 whitewashed Portuguese coastal stone bastion (Forte de São José)
      const white = 0xf8fafc;
      const stone = 0xe7e5e4;
      const crimson = 0xdc2626;
      b.box(0, 1.0, -1.0, 7.6, 1.85, 5.8, white);
      b.box(0, 2.85, -1.0, 6.6, 0.25, 4.8, 0xd6d3d1); // Rampart gun deck
      // Crenellated white fortress merlons lining all four sides
      for (let x = -3.4; x <= 3.4; x += 1.13) {
        b.box(x, 2.85, 1.8, 0.6, 0.55, 0.35, white);
        b.box(x, 2.85, -3.8, 0.6, 0.55, 0.35, white);
      }
      for (let z = -3.0; z <= 1.2; z += 1.05) {
        b.box(-3.65, 2.85, z, 0.35, 0.55, 0.55, stone);
        b.box(3.65, 2.85, z, 0.35, 0.55, 0.55, stone);
      }
      // Arched fort entrance portal facing the beach
      b.box(0, 1.0, 1.95, 1.6, 1.6, 0.25, 0x78350f);
      // Antique black cast-iron coastal cannons aiming across Maio harbour
      for (const cx of [-2.2, 0.0, 2.2]) {
        b.box(cx, 3.1, 2.05, 0.36, 0.34, 1.1, 0x1e293b);
      }
      // Iconic 1887 square white-and-crimson-roofed Vila do Maio harbour lighthouse inside the fort
      b.box(-1.6, 3.1, -1.4, 2.1, 3.5, 2.1, white);
      b.box(-1.6, 6.6, -1.4, 2.35, 0.28, 2.35, 0x334155);
      b.box(-1.6, 6.88, -1.4, 1.2, 1.0, 1.2, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.95 });
      b.box(-1.6, 7.88, -1.4, 1.65, 0.65, 1.65, crimson);
      b.box(-1.6, 8.53, -1.4, 0.95, 0.55, 0.95, 0xb91c1c);
      b.box(-1.6, 9.08, -1.4, 0.2, 0.55, 0.2, 0xf59e0b);
      // Guardhouse store & swaying beach coconut palms
      b.box(1.9, 3.1, -1.8, 2.1, 1.35, 1.8, stone);
      b.box(1.9, 4.45, -1.8, 2.3, 0.45, 2.0, crimson);
      for (const px of [-4.6, 4.6]) {
        b.box(px, 1.0, 1.8, 0.26, 2.2, 0.26, 0x78350f);
        b.box(px, 3.15, 1.8, 1.45, 0.5, 1.45, 0x15803d);
      }
      return true;
    }

    case 'cv12carbeirinho': {
      // Churning cobalt Atlantic breakers rolling into São Nicolau's cove
      b.box(0, 0, 0, 11.8, 0.48, 10.6, 0x1e3a8a);
      b.box(0, 0.45, 2.6, 11.2, 0.2, 4.2, 0x0284c7, { opacity: 0.82 });
      b.box(0.4, 0.55, 2.2, 6.8, 0.22, 1.6, 0xf0f9ff, { opacity: 0.86 }); // Foaming wave crest
      // Sculpted stratified volcanic tuff sea cliff & dramatic natural rock arch!
      // Crisp alternating geological bands of charcoal, terracotta, ochre & ivory
      const strata: [number, number, number][] = [
        [0.48, 0.72, 0x292524], // Charcoal basalt base
        [1.2, 0.68, 0xb45309], // Burnt sienna band
        [1.88, 0.68, 0xfef3c7], // Luminous ivory limestone-tuff band
        [2.56, 0.68, 0xc2410c], // Rich terracotta band
        [3.24, 0.68, 0xeab308], // Warm golden ochre band
        [3.92, 0.68, 0x44403c], // Dark volcanic ash band
        [4.6, 0.68, 0xfde68a], // Pale cream tuff crest
        [5.28, 0.62, 0xd97706], // Sun-baked copper rim
      ];
      // Left cliff buttress & back curving amphitheater wall
      for (let i = 0; i < strata.length; i++) {
        const [sy, sh, col] = strata[i];
        const recede = i * 0.14;
        b.box(-3.5, sy, -1.0 - recede * 0.5, 3.6 - recede, sh, 6.4 - recede, col);
        b.box(0.2, sy, -3.2 - recede * 0.4, 5.2, sh, 2.4 - recede * 0.3, col);
      }
      // Right sculpted sea-arch pier & soaring banded arch bridge spanning over the surf!
      for (let i = 0; i < 6; i++) {
        const [sy, sh, col] = strata[i];
        b.box(3.7, sy, -0.3, 2.6 - i * 0.12, sh, 4.2 - i * 0.14, col);
      }
      // Banded upper arch lintel bridging left buttress & right pier above open ocean water
      b.box(0.5, 3.92, -0.3, 6.2, 0.68, 2.8, 0x44403c);
      b.box(0.4, 4.6, -0.4, 6.6, 0.68, 2.6, 0xfde68a);
      b.box(0.3, 5.28, -0.5, 5.8, 0.62, 2.2, 0xd97706);
      b.box(0.2, 5.9, -0.6, 4.2, 0.52, 1.7, 0xc2410c);
      // Wind-fluted coastal tuff sea stack standing off the foreground surf
      b.box(-3.6, 0.48, 3.1, 1.5, 0.9, 1.4, 0x292524);
      b.box(-3.6, 1.38, 3.1, 1.3, 0.65, 1.2, 0xfef3c7);
      b.box(-3.6, 2.03, 3.1, 1.0, 0.6, 0.95, 0xc2410c);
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
