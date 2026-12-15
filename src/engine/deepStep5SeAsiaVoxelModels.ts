import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 5 — Cambodia (8), Philippines (8), Malaysia (8), Croatia (8) = 32 models
export function buildDeepStep5SeAsiaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇰🇭 CAMBODIA (8)
    // ==========================================
    case 'kh5banteaysrei': {
      // Siem Reap jungle courtyard & rose-laterite perimeter plinth
      b.box(0, 0, 0, 12.6, 0.5, 11.4, 0x2d5a34);
      b.box(0, 0.5, 0, 10.6, 0.45, 9.6, 0xa86454); // warm laterite courtyard
      const pink = 0xe07a7a;
      const pinkDark = 0xc25959;
      const pinkBright = 0xf4a59a;
      const gold = 0xf59e0b;
      // Central raised T-shaped rose-sandstone sanctuary platform
      b.box(0, 0.95, -1.2, 6.8, 0.85, 3.8, pinkDark);
      b.box(0, 0.95, 1.3, 2.6, 0.85, 2.0, pinkDark);
      // Triple pink sandstone lotus-bud prasat towers (center tallest, flanked by north & south towers)
      const prasats: [number, number, number][] = [
        [0, 1.8, -1.2],
        [-2.35, 1.8, -1.2],
        [2.35, 1.8, -1.2],
      ];
      for (let idx = 0; idx < prasats.length; idx++) {
        const [px, py, pz] = prasats[idx];
        const tall = idx === 0 ? 1 : 0;
        const baseW = idx === 0 ? 2.1 : 1.7;
        // Sanctuary chamber with carved triangular front pediment
        b.box(px, py, pz, baseW, 1.8 + tall * 0.35, baseW, pink);
        b.box(px, py + 0.15, pz + baseW * 0.52, baseW * 0.72, 1.25, 0.35, pinkBright);
        b.box(px, py + 1.4, pz + baseW * 0.55, baseW * 0.52, 0.55, 0.35, pinkDark);
        b.box(px, py + 0.15, pz + baseW * 0.65, 0.5, 0.95, 0.18, 0x3b1d1d); // inner shrine door
        if (idx === 0) {
          b.box(px, py + 0.35, pz + baseW * 0.58, 0.3, 0.4, 0.16, 0xfef08a, { emissive: gold, emissiveIntensity: 0.7 });
        }
        // Stepped tiered lotus-bud shikhara crown
        const tiers = idx === 0 ? 5 : 4;
        let ty = py + 1.8 + tall * 0.35;
        for (let t = 0; t < tiers; t++) {
          const tw = baseW - 0.25 - t * 0.28;
          b.box(px, ty, pz, tw, 0.72, tw, t % 2 === 0 ? pinkDark : pinkBright);
          ty += 0.72;
        }
        b.box(px, ty, pz, 0.42, 0.7, 0.42, pinkBright); // lotus finial
      }
      // Two carved pink sandstone front libraries flanking the forecourt
      for (const lx of [-3.1, 3.1]) {
        b.box(lx, 0.95, 2.2, 2.2, 1.5, 1.5, pink);
        b.box(lx, 2.45, 2.2, 2.4, 0.55, 1.2, pinkDark);
        b.box(lx, 3.0, 2.2, 1.9, 0.45, 0.75, pinkBright);
        b.box(lx, 1.0, 2.98, 0.65, 1.0, 0.2, 0x3b1d1d);
      }
      // East approach causeway with miniature carved boundary posts & entrance gopura
      b.box(0, 0.95, 4.1, 1.9, 0.35, 3.6, pinkBright);
      for (const gz of [3.2, 4.6]) {
        b.box(-1.15, 0.95, gz, 0.3, 0.95, 0.3, pinkDark);
        b.box(1.15, 0.95, gz, 0.3, 0.95, 0.3, pinkDark);
      }
      // Lush Khmer rainforest trees framing the pink citadel
      for (const [tx, tz] of [[-5.0, -3.8], [5.0, -3.6], [-5.2, 3.6], [5.1, 3.4]] as [number, number][]) {
        b.box(tx, 0.5, tz, 0.45, 2.0, 0.45, 0x5c3a21);
        b.box(tx, 2.5, tz, 2.0, 1.25, 2.0, 0x166534);
        b.box(tx, 3.75, tz, 1.3, 0.9, 1.3, 0x15803d);
      }
      return true;
    }

    case 'kh5preahvihear': {
      // Dramatic 525m Dângrêk Mountain cliff promontory plunging down at the rear
      b.box(0, 0, 0, 12.4, 0.5, 11.8, 0x1e4d2b); // distant Cambodian plains far below
      const rock = 0x78716c;
      const rockLight = 0xa8a29e;
      const stone = 0xd6cfc2;
      const stoneDark = 0x9c9284;
      // Ascending sheer mountain cliff strata climbing from south (+z) to cliff prow (-z)
      b.box(0, 0.5, 3.2, 7.6, 1.4, 4.2, rock);
      b.box(0, 0.5, 0.2, 7.0, 3.1, 4.2, rock);
      b.box(0, 0.5, -2.5, 6.4, 5.1, 3.8, rockLight);
      // Dramatic overhanging cliff prow nose at the summit edge
      b.box(0, 3.6, -4.3, 4.8, 2.2, 1.6, rock);
      b.box(0, 5.6, -3.5, 5.4, 0.45, 3.2, 0x3f6212); // grassy escarpment rim
      // Lower processional Naga stairways & causeway climbing up the ridge
      for (let i = 0; i < 6; i++) {
        const y = 1.9 + i * 0.62;
        const z = 4.5 - i * 1.1;
        b.box(0, y, z, 2.5, 0.5, 1.25, stone);
        // Naga serpent balustrade edges
        b.box(-1.35, y + 0.35, z, 0.3, 0.55, 1.15, stoneDark);
        b.box(1.35, y + 0.35, z, 0.3, 0.55, 1.15, stoneDark);
      }
      // Mid-slope cruciform Gopura Pavilion III straddling the causeway
      b.box(0, 3.6, 0.8, 4.8, 1.45, 1.6, stone);
      b.box(0, 5.05, 0.8, 5.2, 0.55, 1.8, stoneDark);
      b.box(0, 5.6, 0.8, 2.2, 0.85, 1.2, stone);
      b.box(0, 3.6, 1.62, 1.0, 1.1, 0.2, 0x292524);
      // Summit Cliff-Prow Shiva Sanctuary (Gopura I & inner sanctum)
      b.box(0, 6.05, -2.7, 4.6, 1.7, 3.2, stone);
      b.box(0, 7.75, -2.7, 4.9, 0.5, 3.5, stoneDark);
      // Tiered Khmer sanctuary tower at the very mountain prow
      b.box(0, 8.25, -3.2, 2.5, 1.35, 2.3, stone);
      b.box(0, 9.6, -3.2, 1.8, 1.05, 1.7, stoneDark);
      b.box(0, 10.65, -3.2, 1.15, 0.85, 1.1, stone);
      b.box(0, 11.5, -3.2, 0.45, 0.65, 0.45, 0xf59e0b);
      b.box(0, 6.3, -1.05, 0.9, 1.15, 0.2, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      // Swirling low valley clouds drifting below the 525m cliff drop
      b.box(-4.2, 2.6, -4.4, 2.6, 0.55, 1.6, 0xf8fafc, { opacity: 0.78 });
      b.box(4.3, 3.2, -4.2, 2.4, 0.5, 1.5, 0xf1f5f9, { opacity: 0.75 });
      // Mountain scrub clinging to cliff ledges
      for (const [tx, ty, tz] of [[-3.3, 2.0, 3.5], [3.4, 3.6, 0.3], [-2.8, 5.6, -1.6], [2.9, 5.6, -2.4]] as [number, number, number][]) {
        b.box(tx, ty, tz, 1.15, 0.95, 1.15, 0x166534);
      }
      return true;
    }

    case 'kh5bengmealea': {
      // Deep Angkor rainforest floor & mossy ruined sandstone enclosure
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x1c3d22);
      const stone = 0x78716c;
      const mossStone = 0x4d7c0f;
      const darkStone = 0x57534e;
      // Sunken collapsed cruciform sandstone galleries covered in velvet moss
      b.box(0, 0.55, -0.5, 8.8, 1.6, 7.6, darkStone);
      b.box(0, 2.15, -0.5, 8.9, 0.38, 7.7, mossStone); // thick emerald moss blanket
      // Tumbled vaulted corridor arches & dark interior openings
      b.box(-3.2, 0.55, 1.2, 2.2, 2.4, 4.4, stone);
      b.box(3.3, 0.55, -1.5, 2.3, 2.6, 4.2, stone);
      b.box(0, 0.55, -3.4, 6.2, 2.9, 2.0, darkStone);
      b.box(-3.2, 0.8, 3.42, 0.95, 1.5, 0.25, 0x1c1917); // dark vaulted gallery mouth
      // Central collapsed sanctuary tower pyramid
      b.box(-0.3, 2.53, -0.8, 4.2, 2.2, 3.8, stone);
      b.box(-0.2, 4.73, -0.9, 3.0, 1.6, 2.8, darkStone);
      b.box(-0.4, 6.33, -1.0, 1.9, 1.1, 1.8, mossStone);
      // Scattered tumbled sandstone blocks across the ruins
      for (const [rx, ry, rz] of [[-1.5, 2.53, 2.1], [2.1, 2.53, 1.4], [-2.5, 3.0, -2.5], [1.4, 4.7, -0.2]] as [number, number, number][]) {
        b.box(rx, ry, rz, 1.1, 0.85, 0.95, stone);
      }
      // Colossal pale-bark strangler fig tree & cascading roots gripping the central tower!
      const rootCol = 0xc7b299;
      const rootDark = 0x9a846b;
      b.box(-1.6, 4.6, -0.8, 1.2, 4.8, 1.2, rootCol); // massive trunk emerging from ruin
      // Flowing roots spilling over stone blocks down to the forest floor
      b.box(-1.8, 2.4, 0.4, 0.55, 2.8, 0.65, rootCol);
      b.box(-0.9, 2.0, 0.8, 0.48, 3.1, 0.55, rootDark);
      b.box(-2.4, 1.2, 1.3, 0.52, 2.5, 0.55, rootCol);
      b.box(-0.4, 3.6, 0.5, 1.5, 0.5, 0.5, rootDark);
      b.box(-2.1, 0.55, 2.2, 0.6, 1.4, 1.8, rootCol);
      // Spreading silk-cotton rainforest crown above the ruins
      b.box(-1.6, 9.2, -0.8, 5.2, 1.6, 4.6, 0x15803d);
      b.box(-0.8, 10.6, -1.2, 3.4, 1.1, 3.2, 0x22c55e);
      // Elevated explorer timber boardwalk winding across the foreground ruins
      b.box(1.8, 2.4, 3.6, 5.6, 0.24, 1.15, 0x92400e);
      b.box(4.1, 2.4, 1.2, 1.15, 0.24, 4.8, 0x92400e);
      for (const px of [-0.6, 1.2, 3.0, 4.3]) {
        b.box(px, 0.55, 3.9, 0.2, 2.6, 0.2, 0x78350f);
      }
      b.box(1.8, 3.1, 4.12, 5.6, 0.14, 0.14, 0xb45309); // boardwalk handrail
      // Surrounding jungle foliage
      for (const [tx, tz] of [[4.8, -3.5], [-4.9, -3.4], [-4.8, 3.6]] as [number, number][]) {
        b.box(tx, 0.55, tz, 0.45, 2.4, 0.45, 0x5c3a21);
        b.box(tx, 2.95, tz, 2.1, 1.5, 2.1, 0x166534);
      }
      return true;
    }

    case 'kh5battambang': {
      // Bright emerald Battambang rice paddies & red earth base
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x65a30d);
      b.box(-2.8, 0.55, 2.6, 5.8, 0.18, 4.8, 0x84cc16); // rice paddy parcel
      b.box(3.4, 0.55, 2.8, 5.0, 0.18, 4.2, 0x4d7c0f);
      // Narrow-gauge steel railway sleepers & rails curving across foreground
      b.box(0, 0.65, 3.2, 12.2, 0.18, 1.45, 0x78716c); // gravel bed
      for (let x = -5.6; x <= 5.6; x += 0.9) {
        b.box(x, 0.83, 3.2, 0.26, 0.12, 1.4, 0x5c3a21); // timber sleepers
      }
      b.box(0, 0.95, 2.75, 12.2, 0.12, 0.14, 0x94a3b8); // steel rail 1
      b.box(0, 0.95, 3.65, 12.2, 0.12, 0.14, 0x94a3b8); // steel rail 2
      // Iconic Battambang Bamboo Train ("Norry") on the tracks!
      b.box(1.4, 1.05, 3.2, 0.28, 0.42, 1.35, 0x334155); // rear steel axle & wheels
      b.box(3.4, 1.05, 3.2, 0.28, 0.42, 1.35, 0x334155); // front steel axle & wheels
      b.box(2.4, 1.45, 3.2, 3.1, 0.24, 1.75, 0xd9a05b); // woven bamboo flatbed deck
      b.box(1.3, 1.69, 3.2, 0.7, 0.52, 0.7, 0xdc2626); // small red gasoline motor
      b.box(2.7, 1.69, 3.2, 1.3, 0.22, 1.25, 0x2563eb); // woven passenger cushion mat
      // Towering Phnom Sampeau limestone karst hill & golden hilltop pagoda in rear
      b.box(-1.6, 0.55, -2.4, 8.2, 3.4, 5.2, 0x64748b);
      b.box(-1.9, 3.95, -2.6, 6.2, 2.8, 4.2, 0x475569);
      b.box(-2.2, 6.75, -2.7, 3.8, 1.6, 3.0, 0x3f6212);
      // Golden Cambodian cliffside pagoda atop Phnom Sampeau
      b.box(-2.2, 8.35, -2.7, 2.0, 1.2, 1.6, 0xfef3c7);
      b.box(-2.2, 9.55, -2.7, 2.3, 0.5, 1.9, 0xd97706);
      b.box(-2.2, 10.05, -2.7, 0.65, 1.25, 0.65, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Dark yawning Phnom Sampeau Bat Cave mouth in the cliff flank
      b.box(0.3, 2.6, -0.05, 2.0, 2.4, 0.7, 0x0f172a);
      // Swirling ribbon of dusk bats streaming out of the cave across the sunset sky!
      const batPath: [number, number, number][] = [
        [0.8, 3.6, 0.5],
        [1.7, 4.5, 0.9],
        [2.7, 5.4, 0.6],
        [3.6, 6.4, -0.1],
        [4.3, 7.5, -0.8],
        [4.9, 8.6, -1.3],
        [5.4, 9.7, -1.6],
      ];
      for (const [bx, by, bz] of batPath) {
        b.box(bx, by, bz, 0.65, 0.32, 0.45, 0x1e1b4b);
        b.box(bx + 0.35, by + 0.25, bz + 0.2, 0.42, 0.22, 0.32, 0x312e81);
      }
      // Tall slender Cambodian sugar palms beside the rice fields
      for (const [px, pz] of [[-4.8, 1.2], [5.1, -0.8]] as [number, number][]) {
        b.box(px, 0.55, pz, 0.32, 3.8, 0.32, 0x78350f);
        b.box(px, 4.35, pz, 1.6, 0.7, 1.6, 0x15803d);
        b.box(px, 5.05, pz, 1.0, 0.55, 1.0, 0x22c55e);
      }
      return true;
    }

    case 'kh5kohrong': {
      // Crystal Gulf of Thailand turquoise bay & glowing nocturnal bioluminescence edge
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x0284c7);
      b.box(0.6, 0.45, 1.2, 10.6, 0.28, 8.6, 0x22d3ee, { opacity: 0.85 });
      // Electric-blue bioluminescent plankton sparkles near the crescent shore
      for (const [bx, bz] of [[-2.6, 2.2], [-1.2, 3.1], [0.5, 3.6], [2.4, 3.2], [3.8, 2.4]] as [number, number][]) {
        b.box(bx, 0.72, bz, 0.55, 0.1, 0.45, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 1.1 });
      }
      // Sweeping powdery-white silica crescent beach of Saracen Bay
      const sand = 0xfef9ec;
      b.box(-3.6, 0.45, -1.2, 4.6, 0.55, 6.4, sand);
      b.box(-0.6, 0.45, -3.2, 6.2, 0.55, 3.8, sand);
      b.box(3.4, 0.45, -2.0, 4.2, 0.55, 4.4, sand);
      // Lush emerald coastal jungle backing the crescent cove
      b.box(-4.4, 1.0, -2.8, 3.8, 1.8, 4.2, 0x166534);
      b.box(-0.8, 1.0, -4.4, 6.2, 2.1, 2.4, 0x15803d);
      b.box(3.8, 1.0, -3.6, 3.8, 1.6, 2.8, 0x166534);
      // Long rustic timber Saracen Bay boat pier stretching out into turquoise lagoon
      b.box(0.8, 1.05, 1.4, 1.15, 0.22, 6.8, 0x92400e);
      b.box(0.8, 1.05, 4.8, 2.6, 0.22, 1.3, 0x78350f); // T-head boat dock
      for (let z = -1.2; z <= 4.8; z += 1.5) {
        b.box(0.32, 0.35, z, 0.18, 0.9, 0.18, 0x5c3a21);
        b.box(1.28, 0.35, z, 0.18, 0.9, 0.18, 0x5c3a21);
      }
      // Traditional thatched stilted beachfront bungalows along the white sand
      for (const [hx, hz] of [[-2.7, -1.6], [3.2, -1.5]] as [number, number][]) {
        b.box(hx, 1.0, hz, 1.6, 1.25, 1.4, 0xd9a05b);
        b.box(hx, 2.25, hz, 2.05, 0.65, 1.8, 0x854d0e);
        b.box(hx, 2.9, hz, 1.35, 0.45, 1.15, 0xa16207);
        b.box(hx, 1.35, hz + 0.72, 0.55, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // Moored white-and-blue wooden ferry boat beside the jetty
      b.box(2.7, 0.72, 3.8, 1.1, 0.45, 2.5, 0xffffff);
      b.box(2.7, 1.17, 3.8, 0.9, 0.55, 1.6, 0x0284c7);
      // Leaning tropical coconut palms framing the bay
      for (const [px, pz] of [[-3.1, 0.9], [-1.2, -2.5], [4.5, -0.5]] as [number, number][]) {
        b.box(px, 1.0, pz, 0.28, 2.8, 0.28, 0x78350f);
        b.box(px + 0.25, 3.8, pz + 0.2, 1.8, 0.55, 1.8, 0x22c55e);
        b.box(px + 0.25, 4.35, pz + 0.2, 1.1, 0.4, 1.1, 0x16a34a);
      }
      return true;
    }

    case 'kh5kratie': {
      // Wide calm Kampi deep pool of the Mekong River
      b.box(0, 0, 0, 13.0, 0.45, 11.4, 0x0f766e);
      b.box(0, 0.45, 0.6, 12.2, 0.3, 9.6, 0x0d9488, { opacity: 0.88 });
      // Braided golden Mekong sandbars & flooded forest islets
      b.box(-4.2, 0.45, -2.8, 3.8, 0.55, 4.2, 0xd6b588);
      b.box(4.3, 0.45, -3.0, 3.6, 0.55, 3.8, 0xc9a675);
      b.box(-4.6, 0.45, 3.4, 2.8, 0.45, 2.6, 0xd6b588);
      // Iconic gnarled Mekong flooded-forest trees standing partially in the river
      for (const [tx, tz] of [[-3.9, -2.6], [-2.5, -1.6], [4.2, -2.8], [3.1, -1.8], [-4.4, 3.2]] as [number, number][]) {
        b.box(tx, 0.85, tz, 0.38, 2.0, 0.38, 0x5c3a21);
        b.box(tx, 2.85, tz, 1.9, 1.15, 1.9, 0x15803d);
        b.box(tx, 4.0, tz, 1.25, 0.75, 1.25, 0x22c55e);
      }
      // Three rare surfacing Mekong Irrawaddy dolphins (rounded beakless domed foreheads!)
      const dolphins: [number, number, number][] = [
        [-0.5, 0.78, 1.2],
        [1.5, 0.78, 2.4],
        [0.4, 0.78, -0.8],
      ];
      for (const [dx, dy, dz] of dolphins) {
        // White water splash ring
        b.box(dx, dy - 0.04, dz, 1.95, 0.1, 1.25, 0xe0f2fe, { opacity: 0.85 });
        // Arched slate-blue body & rounded domed forehead
        b.box(dx, dy + 0.06, dz, 1.35, 0.58, 0.68, 0x64748b);
        b.box(dx + 0.55, dy + 0.14, dz, 0.55, 0.52, 0.62, 0x94a3b8); // signature domed head
        b.box(dx - 0.7, dy + 0.02, dz, 0.45, 0.22, 0.85, 0x475569); // tail fluke
        b.box(dx - 0.05, dy + 0.62, dz, 0.32, 0.25, 0.16, 0x475569); // small dorsal fin
      }
      // Traditional quiet wooden Khmer dolphin-watching longtail boat
      b.box(3.5, 0.75, 1.8, 1.35, 0.45, 3.8, 0x78350f);
      b.box(3.5, 1.2, 1.6, 1.25, 0.14, 2.2, 0x1d4ed8); // blue sun canopy roof
      b.box(2.95, 0.95, 0.8, 0.12, 0.8, 0.12, 0x451a03);
      b.box(4.05, 0.95, 0.8, 0.12, 0.8, 0.12, 0x451a03);
      b.box(2.95, 0.95, 2.4, 0.12, 0.8, 0.12, 0x451a03);
      b.box(4.05, 0.95, 2.4, 0.12, 0.8, 0.12, 0x451a03);
      // Warm golden sunset lantern glow on boat prow
      b.box(3.5, 1.25, 3.55, 0.26, 0.26, 0.26, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      return true;
    }

    case 'kh5bousra': {
      // Mondulkiri lush green basalt highland amphitheater & plunge pool
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x1e4d2b);
      // Lower turquoise misty plunge pool & forest stream
      b.box(0.4, 0.55, 2.6, 8.8, 0.35, 4.8, 0x0ea5e9, { opacity: 0.86 });
      b.box(0.4, 0.82, 1.1, 6.4, 0.22, 1.5, 0xe0f2fe, { opacity: 0.9 }); // foaming splash apron
      // Stepped dark volcanic basalt cliff tiers (Upper Tier & Lower Twin-Curtain Tier)
      const basalt = 0x44403c;
      const basaltDark = 0x292524;
      b.box(0, 0.55, -3.5, 11.4, 6.4, 3.4, basaltDark); // upper cliff massif
      b.box(0, 0.55, -1.2, 10.6, 3.7, 2.6, basalt); // mid stepped basalt shelf
      // Lush highland grass & bamboo rim capping the waterfall ledges
      b.box(0, 6.95, -3.5, 11.6, 0.45, 3.6, 0x15803d);
      b.box(-4.2, 4.25, -1.2, 2.6, 0.4, 2.8, 0x166534);
      b.box(4.2, 4.25, -1.2, 2.6, 0.4, 2.8, 0x166534);
      // Upper river feed & broad upper Bou Sra cascade curtain
      b.box(0, 7.1, -3.4, 4.2, 0.25, 3.4, 0x38bdf8, { opacity: 0.88 });
      b.box(0, 4.25, -1.8, 4.0, 2.9, 0.5, 0x7dd3fc, { opacity: 0.86 });
      b.box(0, 4.25, -1.2, 5.2, 0.3, 1.8, 0x38bdf8, { opacity: 0.88 }); // mid shelf pool
      // Roaring Lower Twin Jungle Curtains plunging into the amphitheater pool
      b.box(-1.6, 0.85, 0.15, 2.4, 3.45, 0.52, 0x7dd3fc, { opacity: 0.86 });
      b.box(1.6, 0.85, 0.15, 2.4, 3.45, 0.52, 0xbae6fd, { opacity: 0.86 });
      // Two gentle Mondulkiri sanctuary Asian elephants wading by the right riverbank!
      const elephants: [number, number, number, number][] = [
        [3.4, 0.85, 3.2, 1.0],
        [1.7, 0.85, 4.1, 0.72],
      ];
      for (const [ex, ey, ez, s] of elephants) {
        const gray = 0x78716c;
        const grayDark = 0x57534e;
        b.box(ex, ey + 0.55 * s, ez, 1.65 * s, 1.05 * s, 1.0 * s, gray); // body
        b.box(ex - 0.5 * s, ey, ez - 0.32 * s, 0.35 * s, 0.65 * s, 0.35 * s, grayDark);
        b.box(ex + 0.5 * s, ey, ez - 0.32 * s, 0.35 * s, 0.65 * s, 0.35 * s, grayDark);
        b.box(ex - 0.5 * s, ey, ez + 0.32 * s, 0.35 * s, 0.65 * s, 0.35 * s, grayDark);
        b.box(ex + 0.5 * s, ey, ez + 0.32 * s, 0.35 * s, 0.65 * s, 0.35 * s, grayDark);
        b.box(ex - 0.9 * s, ey + 0.85 * s, ez, 0.72 * s, 0.75 * s, 0.82 * s, gray); // head
        b.box(ex - 0.72 * s, ey + 0.9 * s, ez + 0.45 * s, 0.32 * s, 0.55 * s, 0.14 * s, grayDark); // ear
        b.box(ex - 1.28 * s, ey + 0.35 * s, ez, 0.24 * s, 0.72 * s, 0.24 * s, gray); // curving trunk
        b.box(ex - 1.15 * s, ey + 0.68 * s, ez + 0.22 * s, 0.36 * s, 0.12 * s, 0.12 * s, 0xfef9c3); // ivory tusk
      }
      // Tall bamboo groves & rainforest trees framing the basalt ridge
      for (const [tx, ty, tz] of [[-4.8, 7.3, -3.5], [4.9, 7.3, -3.4], [-4.8, 0.55, 2.8]] as [number, number, number][]) {
        b.box(tx, ty, tz, 0.4, 2.2, 0.4, 0x4d7c0f);
        b.box(tx, ty + 2.2, tz, 1.9, 1.25, 1.9, 0x166534);
      }
      return true;
    }

    case 'kh5kohker': {
      // Preah Vihear dense jungle base enveloping Prasat Prang's lower plinth
      b.box(0, 0, 0, 12.8, 0.55, 12.2, 0x1b4332);
      const sand = 0xb8a386;
      const sandDark = 0x8f7a5e;
      const moss = 0x4d7c0f;
      // 7 distinct receding sandstone pyramid tiers rising cleanly above the canopy!
      let y = 0.55;
      for (let tier = 0; tier < 7; tier++) {
        const w = 9.2 - tier * 1.02;
        const h = 1.15;
        b.box(0, y, -0.2, w, h, w, tier % 2 === 0 ? sand : sandDark);
        // Subtle mossy weathering trim on each terrace rim
        b.box(0, y + h - 0.14, -0.2, w + 0.14, 0.14, w + 0.14, moss);
        y += h;
      }
      // Steep axial western sandstone staircase climbing straight up all 7 pyramid levels
      for (let s = 0; s < 14; s++) {
        const sy = 0.55 + s * 0.57;
        const sz = 4.65 - s * 0.26;
        b.box(0, sy, sz, 1.75, 0.58, 0.6, 0xd6c7b2);
        b.box(-0.98, sy + 0.18, sz, 0.24, 0.52, 0.58, sandDark);
        b.box(0.98, sy + 0.18, sz, 0.24, 0.52, 0.58, sandDark);
      }
      // Summit sanctuary platform, Shiva linga shrine pedestal & sandstone garuda pillars
      b.box(0, y, -0.2, 2.1, 0.55, 2.1, 0xd6c7b2);
      b.box(0, y + 0.55, -0.2, 0.85, 1.35, 0.85, 0xa89477); // summit linga pedestal
      b.box(0, y + 1.9, -0.2, 0.45, 0.55, 0.45, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      for (const [gx, gz] of [[-0.8, 0.6], [0.8, 0.6], [-0.8, -1.0], [0.8, -1.0]] as [number, number][]) {
        b.box(gx, y + 0.55, gz, 0.34, 0.9, 0.34, sandDark);
      }
      // Dense northern Cambodia rainforest crowns framing the lower pyramid flanks
      for (const [tx, tz] of [[-5.2, -4.6], [5.2, -4.4], [-5.3, 3.8], [5.2, 3.6], [-5.4, -0.4], [5.4, -0.2]] as [number, number][]) {
        b.box(tx, 0.55, tz, 0.48, 2.3, 0.48, 0x5c3a21);
        b.box(tx, 2.85, tz, 2.1, 1.4, 2.1, 0x166534);
        b.box(tx, 4.25, tz, 1.35, 0.95, 1.35, 0x15803d);
      }
      return true;
    }

    // ==========================================
    // 🇵🇭 PHILIPPINES (8)
    // ==========================================
    case 'ph5kayangan': {
      // Crystal-clear Coron brackish mirror lagoon with visible underwater limestone needles
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x0f766e);
      // Submerged limestone spires visible through glass-clear jade water
      b.box(-0.6, 0.45, 1.2, 1.1, 0.6, 1.0, 0x475569);
      b.box(1.5, 0.45, 0.2, 0.9, 0.55, 0.9, 0x64748b);
      b.box(0, 0.45, 0.8, 10.6, 0.68, 8.8, 0x2dd4bf, { opacity: 0.72 });
      // Razor-sharp jagged dark Coron karst spires ringing the amphitheater lagoon
      const karst = 0x334155;
      const karstDark = 0x1e293b;
      const jungle = 0x166534;
      const spires: [number, number, number, number, number][] = [
        [-4.2, -3.2, 3.4, 7.4, 3.2],
        [-1.3, -4.1, 3.0, 8.8, 2.8],
        [1.9, -3.9, 3.2, 7.9, 2.8],
        [4.5, -2.5, 3.0, 6.6, 3.4],
        [-4.9, 0.6, 2.6, 5.8, 3.6],
        [4.9, 1.2, 2.4, 5.2, 3.2],
      ];
      for (const [sx, sz, sw, sh, sd] of spires) {
        b.box(sx, 0.45, sz, sw, sh * 0.58, sd, karstDark);
        b.box(sx, 0.45 + sh * 0.58, sz, sw * 0.68, sh * 0.28, sd * 0.68, karst);
        b.box(sx, 0.45 + sh * 0.86, sz, sw * 0.36, sh * 0.18, sd * 0.36, 0x475569);
        // Emerald scrub clinging to karst ledges
        b.box(sx, 0.45 + sh * 0.54, sz + sd * 0.35, sw * 0.72, 0.65, 0.7, jungle);
      }
      // Iconic wooden Kayangan lakeside boardwalk & viewing steps on right shore
      b.box(2.8, 1.15, 2.8, 3.6, 0.2, 1.0, 0x92400e);
      b.box(4.2, 1.15, 0.4, 1.0, 0.2, 4.4, 0x92400e);
      for (const px of [1.4, 2.8, 4.2]) {
        b.box(px, 0.45, 2.8, 0.18, 0.75, 0.18, 0x5c3a21);
      }
      // Two classic Philippine wooden bangka outrigger boats floating on the mirror lake!
      for (const [bx, bz, accent] of [[-1.4, 2.6, 0x0284c7], [0.8, 0.5, 0xea580c]] as [number, number, number][]) {
        b.box(bx, 1.12, bz, 0.75, 0.38, 2.7, 0xf8fafc); // white hull
        b.box(bx, 1.5, bz, 0.65, 0.14, 1.5, accent); // canopy stripe
        // Twin bamboo outrigger pontoons
        b.box(bx - 0.95, 1.1, bz, 0.14, 0.14, 2.2, 0xd9a05b);
        b.box(bx + 0.95, 1.1, bz, 0.14, 0.14, 2.2, 0xd9a05b);
        b.box(bx, 1.24, bz - 0.6, 2.0, 0.1, 0.12, 0x92400e);
        b.box(bx, 1.24, bz + 0.6, 2.0, 0.1, 0.12, 0x92400e);
      }
      return true;
    }

    case 'ph5puertoprincesa': {
      // Emerald Palawan coastal cove flowing straight into the Saint Paul limestone cave dome
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x0f766e);
      // Glowing emerald-turquoise subterranean tidal river running through the cavern
      b.box(0, 0.45, 0.8, 5.4, 0.45, 10.0, 0x14b8a6, { opacity: 0.88 });
      // White Sabang lagoon sandbars flanking the river mouth
      b.box(-4.4, 0.45, 3.6, 3.4, 0.5, 3.4, 0xfde68a);
      b.box(4.4, 0.45, 3.6, 3.4, 0.5, 3.4, 0xfde68a);
      // Massive Saint Paul limestone karst mountain portal & cutaway cathedral vault
      const lime = 0x78716c;
      const limeDark = 0x44403c;
      b.box(-4.1, 0.45, -1.6, 4.2, 6.2, 6.8, limeDark); // west cavern wall
      b.box(4.1, 0.45, -1.6, 4.2, 6.2, 6.8, limeDark); // east cavern wall
      b.box(0, 5.1, -1.8, 9.6, 2.4, 6.2, lime); // colossal arched cavern ceiling vault
      b.box(0, 0.45, -4.6, 11.4, 6.8, 1.6, 0x1c1917); // dark receding underground tunnel
      // Lush Palawan rainforest canopy crowning the mountain dome
      b.box(0, 7.5, -1.8, 10.4, 1.1, 6.6, 0x166534);
      b.box(-2.4, 8.6, -2.1, 4.6, 1.2, 4.2, 0x15803d);
      b.box(2.6, 8.6, -1.6, 4.2, 1.1, 3.8, 0x22c55e);
      // Hanging cathedral stalactites illuminated inside the cavern portal!
      const stalactites: [number, number, number][] = [
        [-1.6, 3.6, 0.4],
        [-0.5, 3.3, -0.8],
        [0.8, 3.5, 0.2],
        [1.7, 3.8, -1.1],
        [0.0, 3.7, -2.2],
      ];
      for (const [sx, sy, sz] of stalactites) {
        b.box(sx, sy, sz, 0.42, 5.1 - sy, 0.42, 0xd6c7b2);
        b.box(sx, sy - 0.35, sz, 0.22, 0.38, 0.22, 0xf5f5f4);
      }
      // Glowing explorer paddleboat entering the cave mouth with spotlight beam
      b.box(0.2, 0.9, 2.8, 0.95, 0.38, 2.9, 0x92400e);
      b.box(0.2, 1.32, 1.5, 0.36, 0.32, 0.32, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.2 });
      // Spotlight shimmer reflecting on inner cave water
      b.box(0.2, 0.92, -0.4, 1.8, 0.08, 2.4, 0x5eead4, { emissive: 0x2dd4bf, emissiveIntensity: 0.55 });
      // Tropical palms beside the river entrance
      for (const [px, pz] of [[-4.8, 4.0], [4.7, 3.9]] as [number, number][]) {
        b.box(px, 0.95, pz, 0.28, 2.5, 0.28, 0x78350f);
        b.box(px, 3.45, pz, 1.7, 0.6, 1.7, 0x22c55e);
      }
      return true;
    }

    case 'ph5vigan': {
      // Vigan Spanish-colonial granite cobblestone lane (Calle Crisologo)
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x57534e);
      // Textured stone cobblestone street slabs down the center
      for (let z = -4.8; z <= 4.8; z += 1.2) {
        b.box(0, 0.55, z, 3.6, 0.14, 1.0, z % 2.4 === 0 ? 0x78716c : 0x6b7280);
      }
      // Four grand two-story Bahay na Bato colonial mansions lining both sides!
      const mansions: [number, number, number, number][] = [
        [-4.0, -2.5, 0xb45309, 0xfef3c7],
        [-4.0, 2.5, 0x9a3412, 0xfde68a],
        [4.0, -2.5, 0x92400e, 0xfef3c7],
        [4.0, 2.5, 0xa16207, 0xfde68a],
      ];
      for (const [mx, mz, brickCol, plasterCol] of mansions) {
        const dir = mx < 0 ? 1 : -1;
        // Thick lower Spanish brick & coral-stone arched ground floor
        b.box(mx, 0.55, mz, 3.8, 2.4, 4.3, brickCol);
        // Arched wooden carriage doorway facing Calle Crisologo
        b.box(mx + dir * 1.92, 0.65, mz, 0.18, 1.8, 1.35, 0x451a03);
        // Overhanging dark Philippine hardwood upper story with glowing capiz-shell windows
        b.box(mx + dir * 0.2, 2.95, mz, 4.1, 2.35, 4.45, plasterCol);
        b.box(mx + dir * 2.26, 3.35, mz - 1.1, 0.14, 1.35, 1.2, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
        b.box(mx + dir * 2.26, 3.35, mz + 1.1, 0.14, 1.35, 1.2, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
        // Dark timber ventanilla grilles beneath the capiz windows
        b.box(mx + dir * 2.26, 2.98, mz, 0.16, 0.36, 4.1, 0x451a03);
        // Steep terracotta clay tile colonial roof
        b.box(mx + dir * 0.15, 5.3, mz, 4.5, 0.7, 4.7, 0xc2410c);
        b.box(mx + dir * 0.1, 6.0, mz, 3.2, 0.65, 4.4, 0x9a3412);
        b.box(mx + dir * 0.05, 6.65, mz, 1.6, 0.5, 4.1, 0x7c2d12);
      }
      // Iconic horse-drawn Kalesa carriage rolling down the cobblestone lane!
      b.box(0, 0.72, 1.6, 1.35, 0.95, 1.5, 0x78350f); // passenger cab
      b.box(0, 1.67, 1.6, 1.45, 0.2, 1.65, 0x1e293b); // folding carriage roof
      b.box(-0.76, 0.7, 1.6, 0.14, 0.95, 0.95, 0x451a03); // spoked wheel L
      b.box(0.76, 0.7, 1.6, 0.14, 0.95, 0.95, 0x451a03); // spoked wheel R
      b.box(0, 0.95, 3.35, 0.52, 0.8, 1.15, 0x92400e); // pulling horse body
      b.box(0, 1.55, 3.95, 0.34, 0.55, 0.42, 0x78350f); // horse head
      // Glowing wrought-iron Spanish street lanterns
      for (const [lx, lz] of [[-1.95, -0.1], [1.95, 0.1], [-1.95, 4.4], [1.95, -4.4]] as [number, number][]) {
        b.box(lx, 0.65, lz, 0.16, 2.8, 0.16, 0x1e293b);
        b.box(lx, 3.45, lz, 0.38, 0.42, 0.38, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }
      return true;
    }

    case 'ph5intramuros': {
      // Walled City of Manila: reflective Pasig moat, Fort Santiago gate & San Agustin Church
      b.box(0, 0, 0, 12.8, 0.5, 11.6, 0x2d5a34);
      // Fort Santiago protective moat along the front
      b.box(0, 0.5, 4.1, 11.8, 0.28, 2.2, 0x0284c7, { opacity: 0.85 });
      const tuff = 0xb8ad98;
      const tuffDark = 0x7d7463;
      const moss = 0x4d7c0f;
      // Fort Santiago heavy volcanic-tuff bastion walls & arched Spanish portal on front-right
      b.box(0, 0.5, 2.3, 11.2, 2.2, 1.35, tuffDark);
      b.box(0, 2.7, 2.3, 11.3, 0.25, 1.4, moss); // mossy rampart crown
      // Carved Fort Santiago relief gatehouse & stone bridge over moat
      b.box(2.4, 0.5, 4.1, 2.1, 0.45, 2.4, tuff);
      b.box(2.4, 0.5, 2.4, 3.2, 3.4, 1.8, tuff);
      b.box(2.4, 3.9, 2.4, 2.4, 0.9, 1.6, tuffDark); // triangular crest pediment
      b.box(2.4, 0.6, 3.32, 1.25, 1.9, 0.22, 0x292524); // gate archway
      b.box(2.4, 2.8, 3.35, 0.95, 0.75, 0.2, 0xe7dcc8); // Santiago relief plaque
      // Corner Spanish watchtower garita & bronze cannon
      b.box(-4.9, 2.7, 2.3, 1.15, 1.65, 1.15, tuff);
      b.box(-4.9, 4.35, 2.3, 0.85, 0.65, 0.85, 0xb45309);
      b.box(-2.2, 2.95, 2.6, 0.34, 0.34, 1.1, 0x1e293b); // rampart cannon
      // UNESCO San Agustin Earthquake-Baroque Church rising inside the walled city!
      b.box(-1.5, 0.5, -2.2, 6.2, 4.1, 4.8, 0xd6cfc2); // main stone nave
      // Massive seismic buttresses along sides
      for (const bz of [-3.6, -2.2, -0.8]) {
        b.box(-4.8, 0.5, bz, 0.85, 3.2, 0.65, tuffDark);
        b.box(1.8, 0.5, bz, 0.85, 3.2, 0.65, tuffDark);
      }
      // Classic triangular Baroque front gable & recessed arched church doorway
      b.box(-1.5, 4.6, 0.1, 5.4, 1.35, 0.7, 0xe7dcc8);
      b.box(-1.5, 5.95, 0.1, 3.2, 1.0, 0.65, 0xd6cfc2);
      b.box(-1.5, 6.95, 0.1, 0.3, 0.85, 0.3, 0xf59e0b); // cross finial
      b.box(-1.5, 0.8, 0.22, 1.35, 2.1, 0.2, 0x5c3a21);
      // Terracotta tiled nave roof
      b.box(-1.5, 4.6, -2.3, 5.8, 1.0, 4.2, 0x9a3412);
      b.box(-1.5, 5.6, -2.3, 3.8, 0.85, 4.0, 0x7c2d12);
      // Square San Agustin Baroque bell tower on the right flank
      b.box(2.1, 0.5, -0.4, 2.0, 6.2, 2.0, 0xd6cfc2);
      b.box(2.1, 6.7, -0.4, 1.65, 1.35, 1.65, 0xe7dcc8);
      b.box(2.1, 8.05, -0.4, 1.15, 1.05, 1.15, 0x9a3412);
      b.box(2.1, 6.95, 0.45, 0.6, 0.85, 0.16, 0x292524); // belfry arch
      return true;
    }

    case 'ph5taal': {
      // Sweeping deep-blue outer Taal Caldera Lake in Batangas
      b.box(0, 0, 0, 13.0, 0.48, 12.0, 0x1d4ed8);
      b.box(0, 0.48, 0, 12.2, 0.32, 11.2, 0x2563eb, { opacity: 0.88 });
      // Distant green Tagaytay caldera rim headland at the rear edge
      b.box(0, 0.48, -5.2, 11.6, 1.35, 1.5, 0x15803d);
      b.box(-3.6, 1.83, -5.3, 4.2, 0.9, 1.2, 0x166534);
      // Taal Volcano Island rising dramatically out of the lake!
      const ash = 0x57534e;
      const ashDark = 0x3f3f46;
      const ashLight = 0x78716c;
      // Broad outer ash base & verdant lower volcanic shoreline
      b.box(0, 0.48, 0.4, 8.8, 0.85, 8.2, 0x3f6212);
      b.box(0, 1.33, 0.4, 7.6, 1.15, 7.2, ashDark);
      b.box(0, 2.48, 0.4, 6.2, 1.25, 5.8, ash);
      // Jagged annular caldera rim enclosing the sunken inner crater lake!
      b.box(0, 3.73, -1.7, 5.2, 1.35, 1.35, ashLight); // north crater wall
      b.box(0, 3.73, 2.5, 5.2, 1.05, 1.25, ash); // south crater rim (lower for viewing!)
      b.box(-2.2, 3.73, 0.4, 1.35, 1.5, 4.8, ashDark); // west ridge peak
      b.box(2.2, 3.73, 0.4, 1.35, 1.25, 4.8, ashLight); // east ridge
      // Extra jagged caldera peak spires
      b.box(-2.1, 5.23, -0.6, 1.1, 0.85, 1.2, ashLight);
      b.box(1.7, 5.08, -1.5, 1.2, 0.75, 1.1, ash);
      // Glowing sulfurous turquoise INNER CRATER LAKE nested inside the volcano!
      b.box(0, 3.65, 0.4, 3.4, 0.45, 3.2, 0x2dd4bf, { emissive: 0x0d9488, emissiveIntensity: 0.45, opacity: 0.92 });
      // Tiny iconic volcanic rock spire ("Vulcan Point" islet inside the inner crater lake!)
      b.box(0.2, 4.05, 0.3, 0.75, 0.72, 0.72, 0x44403c);
      // Billowing geothermal steam plumes drifting up from the crater lake
      b.box(-0.3, 4.9, 0.2, 1.35, 0.75, 1.15, 0xf8fafc, { opacity: 0.72 });
      b.box(0.4, 5.85, -0.1, 1.85, 0.85, 1.5, 0xf1f5f9, { opacity: 0.62 });
      b.box(0.9, 6.85, -0.4, 2.2, 0.75, 1.65, 0xe2e8f0, { opacity: 0.48 });
      // Tiny outrigger boat crossing Taal Lake in the foreground
      b.box(3.8, 0.82, 4.1, 1.4, 0.24, 0.48, 0xfef3c7);
      return true;
    }

    case 'ph5sagada': {
      // Misty Cordillera Echo Valley forest gorge floor
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x1e3a29);
      // Towering sheer striated limestone Echo Valley cliff face
      const cliff = 0x64748b;
      const cliffDark = 0x475569;
      const cliffLight = 0x94a3b8;
      b.box(0, 0.55, -2.5, 10.6, 8.8, 4.4, cliffDark);
      b.box(-2.6, 0.55, -0.5, 4.6, 7.6, 1.6, cliff);
      b.box(2.8, 0.55, -0.6, 4.4, 8.2, 1.6, cliffLight);
      // Mossy crevices and limestone ledge overhangs
      b.box(0, 8.95, -2.5, 10.8, 0.65, 4.6, 0x166534);
      b.box(0, 4.2, -0.2, 7.8, 0.45, 0.9, cliffDark);
      b.box(-0.5, 6.4, -0.3, 6.8, 0.45, 0.85, cliff);
      // Iconic Igorot weathered pine Hanging Coffins pinned to the sheer cliff wall!
      const coffins: [number, number, number, number, number][] = [
        [-2.4, 4.7, 0.25, 1.65, 0x78350f],
        [-0.3, 4.75, 0.2, 1.55, 0x92400e],
        [1.7, 4.65, 0.25, 1.6, 0x5c3a21],
        [-1.8, 6.9, 0.15, 1.6, 0x854d0e],
        [0.5, 6.95, 0.12, 1.7, 0x6b4423],
        [2.6, 6.85, 0.2, 1.5, 0x78350f],
        [-0.9, 3.0, 0.18, 1.5, 0x5c3a21],
        [1.5, 3.1, 0.2, 1.55, 0x78350f],
      ];
      for (const [cx, cy, cz, cw, col] of coffins) {
        // Support wooden/iron cliff pegs underneath each coffin
        b.box(cx - cw * 0.32, cy - 0.14, cz - 0.1, 0.14, 0.16, 0.65, 0x292524);
        b.box(cx + cw * 0.32, cy - 0.14, cz - 0.1, 0.14, 0.16, 0.65, 0x292524);
        // Hollowed timber coffin box & arched lid
        b.box(cx, cy, cz, cw, 0.46, 0.56, col);
        b.box(cx, cy + 0.46, cz, cw + 0.08, 0.14, 0.6, 0xa16207);
      }
      // Traditional suspended wooden funeral chair (sangadil) beside the coffins
      b.box(-3.6, 4.7, 0.35, 0.55, 0.9, 0.5, 0x92400e);
      // Tall Cordillera Benguet pine trees framing the misty valley floor & cliff top
      for (const [px, py, pz] of [[-4.8, 0.55, 2.8], [4.9, 0.55, 2.4], [-3.8, 9.6, -2.8], [3.5, 9.6, -2.5]] as [number, number, number][]) {
        b.box(px, py, pz, 0.32, 2.8, 0.32, 0x5c3a21);
        b.box(px, py + 2.5, pz, 1.8, 0.95, 1.8, 0x14532d);
        b.box(px, py + 3.45, pz, 1.25, 0.85, 1.25, 0x166534);
        b.box(px, py + 4.3, pz, 0.7, 0.65, 0.7, 0x15803d);
      }
      // Drifting translucent white Cordillera mountain mist ribbons
      b.box(-1.2, 1.4, 3.2, 5.4, 0.55, 2.2, 0xf8fafc, { opacity: 0.55 });
      b.box(2.4, 2.1, 2.4, 4.2, 0.5, 1.8, 0xf1f5f9, { opacity: 0.48 });
      return true;
    }

    case 'ph5cambugahay': {
      // Siquijor lush fern-shaded ravine & broad lower milky-turquoise swimming lagoon
      b.box(0, 0, 0, 12.8, 0.5, 11.6, 0x166534);
      const aqua = 0x5eead4;
      const aquaDeep = 0x2dd4bf;
      const foam = 0xf0fdfa;
      const stone = 0xa8a29e;
      // Three stepped travertine rock terraces descending from rear (-z) to front (+z)
      // Tier 3 (highest back shelf)
      b.box(0, 0.5, -3.8, 10.6, 5.4, 2.8, stone);
      b.box(0, 5.9, -3.8, 5.6, 0.32, 2.2, aquaDeep, { opacity: 0.9 });
      // Tier 2 (middle terrace & pool)
      b.box(0, 0.5, -1.2, 10.2, 3.2, 2.8, 0x78716c);
      b.box(0, 3.7, -1.1, 6.8, 0.35, 2.4, aqua, { opacity: 0.88 });
      // Tier 1 (lower ledge & expansive foreground swimming lagoon)
      b.box(0, 0.5, 3.0, 10.2, 0.55, 5.6, aqua, { opacity: 0.88 });
      // Three milky-turquoise waterfall curtains spilling down the ledges
      b.box(0, 3.9, -2.35, 4.6, 2.1, 0.42, 0x99f6e4, { opacity: 0.88 });
      b.box(-1.6, 1.0, 0.25, 2.5, 2.75, 0.45, 0x99f6e4, { opacity: 0.88 });
      b.box(1.7, 1.0, 0.25, 2.3, 2.75, 0.45, 0xccfbf1, { opacity: 0.88 });
      b.box(0, 0.95, 0.7, 6.4, 0.2, 0.95, foam); // bubbling white plunge foam
      // Iconic woven bamboo raft floating on the broad lower turquoise lagoon!
      b.box(-1.5, 1.06, 3.4, 2.2, 0.18, 1.65, 0xd9a05b);
      for (let bx = -2.3; bx <= -0.7; bx += 0.4) {
        b.box(bx, 1.24, 3.4, 0.16, 0.1, 1.65, 0xb45309);
      }
      // Famous Cambugahay jungle tree & hanging Tarzan rope swing over the lagoon!
      b.box(4.6, 0.5, 1.8, 0.55, 5.4, 0.55, 0x5c3a21);
      b.box(3.4, 5.4, 2.1, 3.2, 0.42, 0.42, 0x5c3a21); // overhanging branch
      b.box(4.4, 5.9, 1.8, 3.0, 1.3, 2.6, 0x15803d);
      b.box(2.1, 2.5, 2.3, 0.12, 3.0, 0.12, 0xd6b588); // swinging jungle rope
      b.box(2.1, 2.45, 2.3, 0.52, 0.16, 0.16, 0x78350f); // wooden swing handle
      // Tropical palms & emerald foliage framing both upper cliff rims
      for (const [px, py, pz] of [[-4.6, 5.9, -3.6], [4.7, 5.9, -3.5], [-4.8, 0.5, 3.6]] as [number, number, number][]) {
        b.box(px, py, pz, 0.34, 2.4, 0.34, 0x78350f);
        b.box(px, py + 2.4, pz, 2.0, 0.75, 2.0, 0x22c55e);
      }
      return true;
    }

    case 'ph5tubbataha': {
      // Deep midnight-blue Sulu Sea outer ocean abyssal dropoff
      b.box(0, 0, 0, 13.0, 0.45, 12.0, 0x0f172a);
      b.box(0, 0.45, 0, 12.6, 0.3, 11.6, 0x1e3a8a, { opacity: 0.9 });
      // Steep volcanic atoll reef wall rising abruptly from the Sulu abyss
      b.box(0, 0.45, 0, 9.6, 1.1, 8.6, 0x0284c7);
      // Glowing shallow oval turquoise inner coral lagoon
      b.box(0, 1.35, 0, 7.6, 0.35, 6.6, 0x22d3ee, { opacity: 0.86 });
      // Technicolor living coral reef rim encircling the lagoon!
      const coralPatches: [number, number, number][] = [
        [-4.1, 0, 0xf43f5e],
        [-3.5, -2.5, 0xf97316],
        [-1.4, -3.6, 0xa855f7],
        [1.6, -3.5, 0xeab308],
        [3.7, -2.2, 0xec4899],
        [4.1, 0.5, 0xf97316],
        [3.3, 2.8, 0xf43f5e],
        [0.8, 3.6, 0x84cc16],
        [-2.0, 3.4, 0xa855f7],
        [-3.8, 2.1, 0xeab308],
      ];
      for (const [cx, cz, col] of coralPatches) {
        b.box(cx, 1.3, cz, 1.35, 0.58, 1.25, col);
        b.box(cx + 0.25, 1.85, cz - 0.15, 0.65, 0.35, 0.65, 0xfef08a);
      }
      // Sun-bleached white Bird Islet sand cay & UNESCO Ranger solar lighthouse beacon!
      b.box(1.2, 1.55, -0.6, 3.2, 0.42, 2.4, 0xfef9ec);
      b.box(1.5, 1.97, -0.7, 0.72, 2.8, 0.72, 0xf8fafc); // white ranger lighthouse
      b.box(1.5, 3.2, -0.7, 0.78, 0.55, 0.78, 0xdc2626); // red maritime band
      b.box(1.5, 4.77, -0.7, 0.55, 0.5, 0.55, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.2 });
      // Tiny stilted marine ranger outpost beside the sand cay
      b.box(-0.6, 1.85, -0.9, 1.15, 0.85, 0.95, 0x0284c7);
      b.box(-0.6, 2.7, -0.9, 1.35, 0.3, 1.15, 0x1e293b);
      // Graceful pelagic manta rays gliding over the turquoise lagoon & dropoff
      for (const [mx, mz] of [[-1.8, 1.2], [2.4, 2.2]] as [number, number][]) {
        b.box(mx, 1.75, mz, 1.45, 0.14, 0.85, 0x1e293b);
        b.box(mx, 1.75, mz - 0.6, 0.14, 0.1, 0.7, 0x334155); // whip tail
      }
      // White liveaboard dive vessel moored outside the reef dropoff
      b.box(-4.6, 0.8, 4.1, 2.4, 0.55, 0.95, 0xffffff);
      b.box(-4.6, 1.35, 4.1, 1.4, 0.48, 0.75, 0x0ea5e9);
      return true;
    }

    // ==========================================
    // 🇲🇾 MALAYSIA (8)
    // ==========================================
    case 'my5mulu': {
      // Deep Sarawak Borneo emerald rainforest massif base
      b.box(0, 0, 0, 12.8, 0.55, 11.6, 0x14532d);
      b.box(-0.8, 0.55, -0.8, 10.6, 2.6, 8.6, 0x166534);
      // Famous 45-meter Gunung Api razor-sharp fluted limestone Pinnacles piercing the canopy!
      const lime = 0x94a3b8;
      const limeDark = 0x64748b;
      const limeBright = 0xcbd5e1;
      const pinnacles: [number, number, number, number][] = [
        [-3.4, -2.4, 1.35, 7.6],
        [-2.0, -3.1, 1.5, 9.2],
        [-0.5, -2.5, 1.4, 8.4],
        [-2.8, -0.9, 1.25, 6.8],
        [-1.3, -1.2, 1.3, 7.8],
        [0.4, -3.2, 1.2, 7.2],
        [-4.2, -1.2, 1.15, 6.1],
      ];
      for (const [px, pz, pw, ph] of pinnacles) {
        b.box(px, 2.6, pz, pw, ph * 0.45, pw, limeDark);
        b.box(px, 2.6 + ph * 0.45, pz, pw * 0.66, ph * 0.33, pw * 0.66, lime);
        b.box(px, 2.6 + ph * 0.78, pz, pw * 0.34, ph * 0.25, pw * 0.34, limeBright);
      }
      // Colossal yawning Deer Cave limestone arch on the right flank
      b.box(3.4, 0.55, 1.6, 4.4, 4.5, 4.2, 0x475569);
      b.box(3.4, 5.05, 1.6, 4.6, 0.85, 4.4, 0x15803d); // jungle cap over Deer Cave
      b.box(3.4, 0.75, 3.4, 2.5, 3.2, 1.1, 0x0f172a); // yawning dark cave mouth
      // Swirling ribbon of millions of Borneo bats pouring out of Deer Cave at dusk!
      for (let i = 0; i < 6; i++) {
        b.box(3.4 + i * 0.25, 3.4 + i * 0.88, 4.1 - i * 0.3, 0.58, 0.3, 0.44, 0x1e1b4b);
      }
      // Misty jungle rainforest canopy trees & boardwalk trail
      b.box(-2.4, 0.55, 3.8, 5.2, 0.22, 0.9, 0x92400e);
      for (const [tx, tz] of [[-4.8, 2.2], [-1.2, 2.6], [1.2, -0.2], [4.9, -2.8]] as [number, number][]) {
        b.box(tx, 1.5, tz, 0.45, 2.1, 0.45, 0x5c3a21);
        b.box(tx, 3.6, tz, 2.1, 1.3, 2.1, 0x22c55e);
      }
      return true;
    }

    case 'my5perhentian': {
      // Crystal-clear Perhentian South China Sea snorkel cove
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x0284c7);
      // Glowing shallow turquoise coral garden floor
      b.box(0.5, 0.45, 1.5, 10.6, 0.32, 8.2, 0x38bdf8, { opacity: 0.78 });
      // Vibrant underwater brain & staghorn coral patches visible beneath the glass water
      for (const [cx, cz, col] of [[-1.5, 2.6, 0xf97316], [0.8, 3.4, 0xec4899], [2.8, 2.1, 0xeab308], [1.2, 1.2, 0xa855f7]] as [number, number, number][]) {
        b.box(cx, 0.46, cz, 1.15, 0.34, 1.05, col);
      }
      // Powdery white beach cove framed by smooth amber-tan Malaysian granite boulders
      b.box(-2.8, 0.45, -2.5, 6.8, 0.58, 5.2, 0xfef9ec);
      b.box(3.2, 0.45, -3.4, 5.0, 0.58, 3.8, 0xfef9ec);
      // Smooth rounded coastal granite boulder headlands (Perhentian signature!)
      const granite = 0xa8a29e;
      const graniteWarm = 0xb8a386;
      b.box(-4.9, 0.45, 0.4, 2.6, 2.2, 3.2, graniteWarm);
      b.box(-4.6, 2.65, 0.2, 1.9, 1.15, 2.2, granite);
      b.box(4.8, 0.45, -2.6, 2.8, 2.5, 3.6, granite);
      b.box(4.6, 2.95, -2.8, 2.0, 1.2, 2.4, graniteWarm);
      // Emerald coastal jungle ridge & two rustic stilted Malay timber chalets
      b.box(-1.5, 1.0, -4.2, 8.4, 2.0, 2.2, 0x166534);
      for (const [hx, hz] of [[-2.6, -2.2], [1.4, -2.9]] as [number, number][]) {
        b.box(hx, 1.0, hz, 1.8, 1.3, 1.5, 0xb45309);
        b.box(hx, 2.3, hz, 2.2, 0.65, 1.85, 0x78350f);
        b.box(hx, 2.95, hz, 1.4, 0.45, 1.15, 0x92400e);
        b.box(hx, 1.35, hz + 0.77, 0.65, 0.65, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // Colorful Terengganu wooden water-taxi boat gliding across the snorkel bay
      b.box(-0.5, 0.78, 3.5, 2.3, 0.45, 0.95, 0xffffff);
      b.box(-0.5, 0.92, 3.5, 2.35, 0.18, 0.98, 0xdc2626);
      b.box(-0.5, 1.25, 3.5, 1.35, 0.14, 0.85, 0x2563eb); // blue sun awning
      // Swaying coconut palms along the white beach
      for (const [px, pz] of [[-3.8, -1.2], [-0.4, -2.7], [3.2, -2.5]] as [number, number][]) {
        b.box(px, 1.0, pz, 0.28, 2.9, 0.28, 0x78350f);
        b.box(px + 0.2, 3.9, pz + 0.2, 1.85, 0.58, 1.85, 0x22c55e);
      }
      return true;
    }

    case 'my5sipadan': {
      // Dramatic oceanic cross-section of Sipadan's 600-meter volcanic seamount dropoff!
      b.box(0, 0, 0, 12.6, 0.5, 11.6, 0x0f172a); // deep Celebes Sea abyss floor
      // Translucent deep sapphire oceanic water column framing the sheer coral wall
      b.box(0, 0.5, 0.6, 12.2, 4.4, 10.6, 0x1d4ed8, { opacity: 0.52 });
      // Mushroom-shaped extinct volcanic seamount rising steeply at the rear/center
      b.box(0, 0.5, -1.6, 6.2, 3.4, 5.2, 0x334155); // narrow deep stalk
      b.box(0, 3.9, -1.4, 8.6, 1.35, 6.6, 0x475569); // overhanging coral reef shelf!
      // Vibrant colorful coral crust cladding the sheer dropoff edge
      const wallCorals: [number, number, number, number][] = [
        [-3.6, 3.9, 1.8, 0xf43f5e],
        [-1.8, 3.6, 1.9, 0xf97316],
        [0.2, 4.0, 1.9, 0xa855f7],
        [2.2, 3.7, 1.9, 0xeab308],
        [3.6, 3.9, 1.7, 0xec4899],
        [-2.6, 2.4, 1.0, 0x0ea5e9],
        [1.8, 2.2, 1.0, 0xf97316],
      ];
      for (const [cx, cy, cz, col] of wallCorals) {
        b.box(cx, cy, cz, 1.15, 0.8, 0.72, col);
      }
      // Tiny sunlit white sand island & dense emerald rainforest cap atop the seamount!
      b.box(0, 5.25, -1.6, 6.6, 0.5, 5.0, 0xfef9ec);
      b.box(0, 5.75, -1.8, 5.4, 1.4, 4.0, 0x166534);
      b.box(-1.2, 7.15, -2.0, 2.8, 1.1, 2.4, 0x15803d);
      b.box(1.5, 7.15, -1.5, 2.5, 1.0, 2.2, 0x22c55e);
      // Three graceful green sea turtles gliding over the coral dropoff!
      for (const [tx, ty, tz] of [[-2.4, 3.2, 3.3], [1.4, 4.1, 3.5], [3.5, 2.5, 2.9]] as [number, number, number][]) {
        b.box(tx, ty, tz, 1.05, 0.34, 1.25, 0x4d7c0f); // olive shell
        b.box(tx, ty + 0.08, tz + 0.72, 0.36, 0.28, 0.4, 0x65a30d); // head
        b.box(tx - 0.72, ty + 0.04, tz + 0.15, 0.55, 0.12, 0.32, 0x65a30d); // flipper L
        b.box(tx + 0.72, ty + 0.04, tz + 0.15, 0.55, 0.12, 0.32, 0x65a30d); // flipper R
      }
      // Iconic swirling silver tornado of Sipadan barracuda in the deep blue water!
      for (let i = 0; i < 8; i++) {
        const ang = i * 0.85;
        const fx = -3.8 + Math.cos(ang) * 1.1;
        const fz = 3.2 + Math.sin(ang) * 0.9;
        const fy = 1.1 + i * 0.42;
        b.box(fx, fy, fz, 0.72, 0.18, 0.2, 0xe2e8f0, { emissive: 0x94a3b8, emissiveIntensity: 0.35 });
      }
      return true;
    }

    case 'my5tamannegara': {
      // 130-million-year-old Pahang rainforest floor & rushing Tahan jungle stream
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0x14532d);
      b.box(0, 0.55, 1.2, 12.4, 0.24, 2.8, 0x0d9488, { opacity: 0.85 }); // jungle stream
      // Four colossal buttress-rooted giant tualang / dipterocarp rainforest trees!
      const trees: [number, number, number][] = [
        [-4.5, -2.0, 9.6],
        [-1.3, 2.8, 9.2],
        [2.2, -1.8, 9.8],
        [4.9, 2.5, 9.0],
      ];
      for (const [tx, tz, th] of trees) {
        // Flared rainforest buttress roots gripping the floor
        b.box(tx, 0.55, tz, 1.9, 1.3, 0.55, 0x5c3a21);
        b.box(tx, 0.55, tz, 0.55, 1.3, 1.9, 0x5c3a21);
        // Soaring straight trunk up into the high canopy
        b.box(tx, 0.55, tz, 0.95, th, 0.95, 0x78350f);
        // Wooden octagonal treetop viewing platform wrapped around the trunk at canopy height!
        b.box(tx, 5.2, tz, 2.1, 0.25, 2.1, 0xb45309);
        // Towering emerald rainforest crowns overhead
        b.box(tx, th - 0.4, tz, 3.6, 1.5, 3.4, 0x15803d);
        b.box(tx, th + 1.0, tz, 2.4, 1.0, 2.3, 0x22c55e);
      }
      // Iconic swaying 45m Taman Negara Canopy Suspension Walkways threading between the tree crowns!
      const spans: [[number, number], [number, number]][] = [
        [[-4.5, -2.0], [-1.3, 2.8]],
        [[-1.3, 2.8], [2.2, -1.8]],
        [[2.2, -1.8], [4.9, 2.5]],
      ];
      for (const [[x1, z1], [x2, z2]] of spans) {
        const steps = 9;
        for (let i = 1; i < steps; i++) {
          const t = i / steps;
          const sag = Math.sin(t * Math.PI) * 0.72;
          const bx = x1 + (x2 - x1) * t;
          const bz = z1 + (z2 - z1) * t;
          const by = 5.2 - sag;
          b.box(bx, by, bz, 0.65, 0.16, 0.65, 0xd9a05b); // wooden walkway plank
          // Safety rope side handrails
          b.box(bx, by + 0.65, bz - 0.34, 0.58, 0.1, 0.1, 0xe7e5e4);
          b.box(bx, by + 0.65, bz + 0.34, 0.58, 0.1, 0.1, 0xe7e5e4);
        }
      }
      // Lush understory tropical ferns along the stream bank
      for (const [fx, fz] of [[-3.5, 3.6], [0.6, -3.5], [3.6, 3.8], [-1.8, -3.8]] as [number, number][]) {
        b.box(fx, 0.55, fz, 1.4, 0.9, 1.4, 0x16a34a);
      }
      return true;
    }

    case 'my5putramosque': {
      // Shimmering Putrajaya Lake surrounding the rose-pink granite mosque terrace
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x0284c7);
      b.box(0, 0.45, 1.2, 12.4, 0.25, 9.6, 0x38bdf8, { opacity: 0.85 });
      const rose = 0xf472b6;
      const roseMid = 0xec4899;
      const roseSoft = 0xfbcfe8;
      const roseStone = 0xe8b4c8;
      const gold = 0xfacc15;
      // Waterfront stepped pink granite esplanade extending into the lake
      b.box(0, 0.45, -0.8, 10.2, 0.85, 8.2, roseStone);
      b.box(0, 1.3, 2.2, 9.4, 0.35, 1.6, roseSoft); // front courtyard plaza
      // Arched perimeter sahn colonnade & monumental Persian entry portal
      b.box(-4.2, 1.3, 0.4, 0.7, 1.9, 4.4, roseStone);
      b.box(4.2, 1.3, 0.4, 0.7, 1.9, 4.4, roseStone);
      b.box(0, 1.3, 2.7, 2.4, 2.8, 0.9, roseMid); // ornate entrance iwan gate
      b.box(0, 1.4, 3.16, 1.1, 1.9, 0.2, 0x831843);
      // Grand octagonal rose-granite prayer hall
      b.box(-0.6, 1.3, -1.6, 6.4, 3.1, 5.4, roseStone);
      // Glowing arched Islamic windows wrapping the prayer hall
      for (const wx of [-2.4, -0.6, 1.2]) {
        b.box(wx, 2.1, 1.12, 0.75, 1.45, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Iconic grand fluted rose-pink central Putra Dome
      b.box(-0.6, 4.4, -1.6, 4.8, 0.85, 4.4, roseMid);
      b.box(-0.6, 5.25, -1.6, 4.0, 1.15, 3.8, rose);
      b.box(-0.6, 6.4, -1.6, 2.8, 1.0, 2.7, roseSoft);
      b.box(-0.6, 7.4, -1.6, 1.5, 0.75, 1.5, roseMid);
      b.box(-0.6, 8.15, -1.6, 0.28, 1.1, 0.28, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Surrounding cluster of smaller rose-pink domes
      for (const [dx, dz] of [[-3.1, 0.4], [1.9, 0.4], [-3.1, -3.5], [1.9, -3.5]] as [number, number][]) {
        b.box(dx, 4.4, dz, 1.45, 0.85, 1.45, rose);
        b.box(dx, 5.25, dz, 0.85, 0.55, 0.85, roseSoft);
      }
      // Soaring 116-meter five-tiered Putra Minaret rising proudly beside the lake!
      let my = 1.3;
      const tiers = [1.55, 1.35, 1.15, 0.95, 0.78];
      for (let t = 0; t < tiers.length; t++) {
        const tw = tiers[t];
        b.box(4.0, my, -2.5, tw, 1.65, tw, t % 2 === 0 ? roseStone : roseSoft);
        b.box(4.0, my + 1.55, -2.5, tw + 0.24, 0.24, tw + 0.24, roseMid); // balcony ring
        my += 1.75;
      }
      b.box(4.0, my, -2.5, 0.55, 1.05, 0.55, rose);
      b.box(4.0, my + 1.05, -2.5, 0.22, 0.8, 0.22, gold);
      return true;
    }

    case 'my5darulhana': {
      // Wide Sarawak River cutting across Kuching Waterfront
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x0f766e);
      b.box(0, 0.45, 0.2, 12.6, 0.28, 6.4, 0x0284c7, { opacity: 0.86 });
      // South bank Kuching Waterfront promenade & North bank Petra Jaya shore
      b.box(0, 0.45, 4.4, 12.6, 0.75, 2.4, 0xd6d3d1);
      b.box(0, 0.45, -4.2, 12.6, 0.85, 2.8, 0x15803d);
      // Sweeping golden S-CURVED Darul Hana Pedestrian Bridge across the Sarawak River!
      const deckSteps = 15;
      for (let i = 0; i <= deckSteps; i++) {
        const t = i / deckSteps;
        const bx = -4.6 + t * 9.2;
        const bz = 3.6 - t * 6.8 + Math.sin(t * Math.PI * 2) * 1.45; // graceful S-curve!
        const by = 1.2 + Math.sin(t * Math.PI) * 1.15;
        b.box(bx, by, bz, 1.05, 0.26, 1.15, 0xd9a05b); // timber deck
        // Glowing golden LED bridge ribbon rails
        b.box(bx, by + 0.28, bz + 0.52, 1.05, 0.16, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
        b.box(bx, by + 0.28, bz - 0.52, 1.05, 0.16, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      // Twin dramatic angled Hornbill-Wing Cable Pylons flanking mid-span!
      for (const [px, pz, tilt] of [[-0.9, 1.3, -1], [1.1, -0.8, 1]] as [number, number, number][]) {
        b.box(px, 0.5, pz, 0.85, 1.9, 0.85, 0x64748b); // river pier
        for (let k = 0; k < 7; k++) {
          b.box(px + tilt * k * 0.24, 2.2 + k * 0.82, pz, 0.42, 0.9, 0.42, 0xf59e0b, {
            emissive: 0xd97706,
            emissiveIntensity: 0.35,
          });
        }
      }
      // Iconic 9-tiered Golden Umbrella (Payung) Roof of Sarawak State Legislative Assembly on north shore!
      b.box(-3.6, 1.3, -4.1, 4.4, 2.2, 3.4, 0xf8fafc); // white grand hall
      b.box(-3.6, 1.8, -2.38, 3.2, 1.1, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      b.box(-3.6, 3.5, -4.1, 5.2, 0.65, 4.2, 0xd97706); // wide gilded umbrella brim
      b.box(-3.6, 4.15, -4.1, 3.8, 0.75, 3.2, 0xeab308);
      b.box(-3.6, 4.9, -4.1, 2.4, 0.75, 2.1, 0xfacc15);
      b.box(-3.6, 5.65, -4.1, 1.2, 0.7, 1.1, 0xfef08a, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      b.box(-3.6, 6.35, -4.1, 0.32, 0.95, 0.32, 0xfacc15); // crowning golden pinnacle
      // Traditional Kuching wooden sampan taxi crossing the Sarawak River
      b.box(3.8, 0.75, 1.6, 1.6, 0.32, 0.58, 0x78350f);
      return true;
    }

    case 'my5tioman': {
      // Turquoise South China Sea Mukut Bay & golden beach arc
      b.box(0, 0, 0, 12.8, 0.45, 11.6, 0x0284c7);
      b.box(0, 0.45, 2.2, 12.2, 0.28, 6.4, 0x22d3ee, { opacity: 0.85 });
      b.box(0, 0.45, -1.8, 11.6, 0.65, 6.4, 0xfef3c7); // sandy Mukut beach strip
      // Dense emerald Pahang rainforest mountain foothills rising sharply behind the bay
      b.box(0, 1.1, -2.5, 11.0, 2.4, 5.2, 0x166534);
      b.box(0, 3.5, -2.8, 8.6, 2.0, 4.2, 0x15803d);
      // Iconic TWIN SHEER GRANITE DRAGON-HORN MONOLITH PEAKS (Gunung Nenek Semukut)!
      const granite = 0x64748b;
      const graniteDark = 0x475569;
      const graniteLight = 0x94a3b8;
      // Left taller Dragon Horn spire curving subtly skyward
      b.box(-1.8, 4.8, -3.0, 3.1, 2.4, 2.6, graniteDark);
      b.box(-2.0, 7.2, -3.0, 2.2, 2.2, 2.0, granite);
      b.box(-2.2, 9.4, -3.0, 1.35, 1.8, 1.35, graniteLight);
      b.box(-2.35, 11.2, -3.0, 0.68, 1.25, 0.75, 0xcbd5e1);
      // Right jagged twin Dragon Horn spire
      b.box(1.9, 4.8, -2.7, 2.9, 2.2, 2.5, granite);
      b.box(2.1, 7.0, -2.7, 2.0, 2.0, 1.8, graniteDark);
      b.box(2.25, 9.0, -2.7, 1.15, 1.65, 1.15, graniteLight);
      b.box(2.35, 10.65, -2.7, 0.55, 1.0, 0.65, 0xcbd5e1);
      // Wispy tropical clouds hugging the sheer Dragon-Horn cliffs
      b.box(-0.2, 8.0, -2.4, 2.8, 0.55, 1.4, 0xf8fafc, { opacity: 0.72 });
      b.box(3.8, 7.4, -2.8, 2.2, 0.48, 1.3, 0xf1f5f9, { opacity: 0.65 });
      // Mukut village timber fishing pier & Malay stilt huts along the bay
      b.box(2.6, 0.95, 2.5, 0.95, 0.2, 4.6, 0x92400e);
      for (const [hx, hz] of [[-3.4, 0.4], [-1.0, 0.6], [4.2, 0.3]] as [number, number][]) {
        b.box(hx, 1.1, hz, 1.5, 1.05, 1.25, 0xd9a05b);
        b.box(hx, 2.15, hz, 1.8, 0.52, 1.55, 0x9a3412);
      }
      // Leaning coastal palms
      for (const [px, pz] of [[-4.7, 0.8], [0.6, 0.5]] as [number, number][]) {
        b.box(px, 1.1, pz, 0.26, 2.4, 0.26, 0x78350f);
        b.box(px, 3.5, pz, 1.65, 0.55, 1.65, 0x22c55e);
      }
      return true;
    }

    case 'my5kinabatangan': {
      // Winding bronze-gold Bornean Kinabatangan River oxbow through lowland jungle
      b.box(0, 0, 0, 12.8, 0.5, 11.4, 0x14532d);
      // Sinuous golden-brown tropical river water sweeping through the banks
      b.box(-1.6, 0.5, 3.6, 8.4, 0.25, 3.2, 0xb48446, { opacity: 0.92 });
      b.box(1.4, 0.5, 0.4, 6.2, 0.25, 3.6, 0xa17238, { opacity: 0.92 });
      b.box(2.6, 0.5, -3.2, 6.8, 0.25, 3.2, 0xb48446, { opacity: 0.92 });
      // Lush muddy-emerald Bornean floodplain banks
      b.box(-4.2, 0.5, -2.2, 4.4, 0.85, 6.6, 0x166534);
      b.box(4.2, 0.5, 3.4, 4.2, 0.8, 4.2, 0x15803d);
      // Towering emergent riverbank fig tree overhanging the oxbow bend!
      b.box(-3.6, 1.35, -1.8, 1.05, 6.2, 1.05, 0x5c3a21);
      b.box(-1.6, 5.2, -1.3, 4.2, 0.48, 0.52, 0x78350f); // overhanging sleeping bough
      b.box(-3.6, 7.2, -1.8, 4.8, 1.6, 4.4, 0x15803d);
      b.box(-1.0, 6.0, -1.2, 3.2, 1.15, 2.8, 0x22c55e);
      // Two unmistakable Borneo Proboscis Monkeys perched on the overhanging limb (auburn back, pale belly, long nose!)
      for (const [mx, my, mz] of [[-1.6, 5.68, -1.3], [-0.3, 5.68, -1.1]] as [number, number, number][]) {
        b.box(mx, my, mz, 0.56, 0.72, 0.5, 0xd97706); // auburn coat
        b.box(mx, my + 0.08, mz + 0.22, 0.42, 0.5, 0.16, 0xfef3c7); // pale belly
        b.box(mx, my + 0.72, mz + 0.04, 0.4, 0.36, 0.4, 0xf59e0b); // head
        b.box(mx, my + 0.66, mz + 0.32, 0.18, 0.24, 0.28, 0xfdba74); // signature pendulous nose!
        b.box(mx, my - 0.52, mz - 0.26, 0.14, 0.75, 0.14, 0xfef9c3); // long hanging white tail
      }
      // Iconic Bornean Rhinoceros Hornbill gliding across the river canopy!
      b.box(2.4, 7.6, -1.8, 0.55, 0.42, 0.95, 0x0f172a); // black body
      b.box(2.4, 7.75, -1.8, 2.3, 0.14, 0.62, 0x1e293b); // wide wingspan
      b.box(2.4, 7.72, -1.05, 0.22, 0.26, 0.62, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.45 }); // orange-red casque beak!
      b.box(2.4, 7.7, -2.55, 0.45, 0.12, 0.62, 0xf8fafc); // white banded tail
      // Wildlife safari launch cruising around the river bend
      b.box(0.6, 0.76, 2.8, 2.6, 0.42, 1.05, 0x1d4ed8);
      b.box(0.6, 1.48, 2.8, 1.75, 0.14, 0.95, 0xfef3c7); // safari shade canopy
      b.box(-0.1, 1.0, 2.4, 0.1, 0.5, 0.1, 0x451a03);
      b.box(1.3, 1.0, 2.4, 0.1, 0.5, 0.1, 0x451a03);
      // Secondary bank trees
      for (const [tx, tz] of [[4.4, 3.6], [-4.8, 0.6]] as [number, number][]) {
        b.box(tx, 1.2, tz, 0.45, 2.6, 0.45, 0x5c3a21);
        b.box(tx, 3.8, tz, 2.1, 1.35, 2.1, 0x166534);
      }
      return true;
    }

    // ==========================================
    // 🇭🇷 CROATIA (8)
    // ==========================================
    case 'hr5rovinj': {
      // Cobalt Adriatic Sea harbor encircling Rovinj's egg-shaped old town peninsula
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x1d4ed8);
      b.box(0, 0.45, 1.0, 12.4, 0.26, 9.6, 0x2563eb, { opacity: 0.88 });
      // Terraced Istrian limestone peninsula hill climbing straight from the water
      b.box(0, 0.45, -1.2, 9.6, 1.2, 6.8, 0xd6d3d1);
      b.box(0, 1.65, -1.6, 7.4, 1.4, 5.2, 0xe7e5e4);
      b.box(0, 3.05, -2.0, 5.2, 1.2, 3.8, 0xf5f5f4);
      // Tightly packed pastel Venetian-Istrian waterfront houses cascading down the peninsula!
      const houses: [number, number, number, number, number, number][] = [
        [-3.6, 1.65, 1.0, 1.6, 2.1, 0xfbbf24], // warm ochre
        [-1.9, 1.65, 1.2, 1.5, 2.3, 0xfb7185], // Venetian coral
        [-0.2, 1.65, 1.3, 1.6, 2.0, 0xfef3c7], // cream
        [1.5, 1.65, 1.1, 1.5, 2.4, 0xf97316], // terracotta apricot
        [3.2, 1.65, 0.8, 1.6, 2.1, 0xfde68a], // pale gold
        [-2.7, 3.05, -0.4, 1.6, 2.0, 0xfca5a5],
        [2.5, 3.05, -0.5, 1.7, 2.1, 0xfbbf24],
      ];
      for (const [hx, hy, hz, hw, hh, col] of houses) {
        b.box(hx, hy, hz, hw, hh, 1.65, col);
        b.box(hx, hy + hh, hz, hw + 0.18, 0.55, 1.85, 0xc2410c); // terracotta pitched roof
        b.box(hx, hy + hh * 0.55, hz + 0.85, 0.42, 0.52, 0.1, 0x1e293b); // shuttered window
      }
      // Hilltop Baroque Church of St. Euphemia & soaring 62m Venetian Bell Tower!
      b.box(-0.7, 4.25, -2.1, 3.6, 2.2, 2.4, 0xf5f5f4);
      b.box(-0.7, 6.45, -2.1, 3.8, 0.65, 2.6, 0xb45309);
      // St. Euphemia Venetian Campanile modeled on Venice's St. Mark's
      b.box(1.7, 4.25, -2.1, 1.45, 5.4, 1.45, 0xf8fafc); // tall white Istrian stone shaft
      b.box(1.7, 9.65, -2.1, 1.62, 1.25, 1.62, 0xe7e5e4); // arched loggia belfry
      b.box(1.7, 9.9, -1.26, 0.65, 0.8, 0.14, 0x1e293b);
      b.box(1.7, 10.9, -2.1, 1.15, 1.0, 1.15, 0x0f766e); // weathered copper pyramid spire
      b.box(1.7, 11.9, -2.1, 0.62, 0.95, 0.62, 0x14b8a6);
      b.box(1.7, 12.85, -2.1, 0.24, 0.68, 0.24, 0xd97706); // rotating bronze St. Euphemia statue
      // Colorful wooden Rovinj batana fishing boats bobbing in the harbor
      for (const [bx, bz, col] of [[-2.6, 3.6, 0xdc2626], [0.8, 4.1, 0xf8fafc], [3.5, 3.3, 0x0ea5e9]] as [number, number, number][]) {
        b.box(bx, 0.72, bz, 1.45, 0.34, 0.62, col);
        b.box(bx, 1.06, bz, 0.1, 1.15, 0.1, 0x78350f); // mast
      }
      return true;
    }

    case 'hr5krka': {
      // Lush green Dalmatian Krka canyon amphitheater & emerald turquoise basin
      b.box(0, 0, 0, 12.8, 0.5, 11.6, 0x15803d);
      const emerald = 0x10b981;
      const turq = 0x2dd4bf;
      const tufa = 0xa89f82;
      const foam = 0xf0fdfa;
      // Expansive lower emerald-turquoise Skradinski Buk swimming basin
      b.box(0, 0.5, 2.7, 11.4, 0.42, 5.4, turq, { opacity: 0.86 });
      // Multi-stepped curving golden-mossy travertine cascades fanning across the canyon!
      b.box(0, 0.5, -3.6, 11.2, 4.8, 2.6, tufa); // top shelf
      b.box(0, 5.3, -3.6, 8.6, 0.3, 2.2, emerald, { opacity: 0.88 });
      b.box(0, 0.5, -1.5, 10.6, 3.1, 2.2, 0x8c8266); // upper-mid travertine terrace
      b.box(0, 3.6, -1.5, 9.2, 0.28, 1.8, turq, { opacity: 0.88 });
      b.box(0, 0.5, 0.1, 10.2, 1.65, 1.6, tufa); // lower travertine rim
      // Broad fanning whitewater cascade curtains across all three levels!
      for (const fx of [-3.4, -1.1, 1.2, 3.3]) {
        b.box(fx, 3.7, -2.35, 1.65, 1.65, 0.38, 0xccfbf1, { opacity: 0.88 });
        b.box(fx + 0.25, 2.15, -0.45, 1.75, 1.5, 0.4, 0xe0f2fe, { opacity: 0.88 });
        b.box(fx - 0.15, 0.9, 0.88, 1.85, 1.05, 0.4, foam, { opacity: 0.9 });
      }
      // Mossy green travertine tuff tufts dividing the water streams
      for (const [mx, my, mz] of [[-2.2, 3.6, -1.6], [0.1, 2.1, -0.2], [2.4, 3.6, -1.4]] as [number, number, number][]) {
        b.box(mx, my, mz, 0.9, 0.65, 0.9, 0x16a34a);
      }
      // Iconic curving Krka wooden slatted viewing boardwalk crossing the lower emerald pool!
      b.box(-1.6, 1.15, 3.6, 7.6, 0.2, 1.05, 0xb45309);
      b.box(-1.6, 1.65, 4.08, 7.6, 0.12, 0.12, 0x78350f);
      for (let x = -5.0; x <= 2.0; x += 1.4) {
        b.box(x, 0.5, 3.6, 0.18, 1.25, 0.18, 0x5c3a21);
      }
      // Historic Dalmatian stone watermill with red terracotta roof & turning timber wheel on right bank!
      b.box(4.2, 0.5, 2.5, 2.6, 2.2, 2.4, 0xd6cfc2);
      b.box(4.2, 2.7, 2.5, 2.9, 0.75, 2.7, 0xb91c1c);
      b.box(4.2, 3.45, 2.5, 1.8, 0.55, 2.4, 0x991b1b);
      b.box(2.85, 1.0, 2.5, 0.28, 1.35, 1.35, 0x78350f); // wooden millwheel
      // Lush Mediterranean cypress & canyon trees framing the upper rim
      for (const [tx, tz] of [[-4.8, -3.8], [4.8, -3.7], [-5.2, 1.2]] as [number, number][]) {
        b.box(tx, 5.3, tz, 0.4, 1.8, 0.4, 0x5c3a21);
        b.box(tx, 7.1, tz, 1.8, 1.3, 1.8, 0x166534);
      }
      return true;
    }

    case 'hr5stmarks': {
      // Zagreb cobbled Upper Town (St. Mark's Square) plinth
      b.box(0, 0, 0, 12.6, 0.55, 11.2, 0x94a3b8);
      b.box(0, 0.55, 0, 11.4, 0.2, 9.8, 0xcbd5e1);
      // Whitewashed Gothic stone nave of St. Mark's Church
      const wall = 0xf5f5f4;
      const trim = 0xd6d3d1;
      b.box(-0.6, 0.75, 0, 7.8, 3.8, 4.8, wall);
      // Stepped Gothic side buttresses & tall pointed lancet windows
      for (const bx of [-4.2, -1.9, 0.7, 3.0]) {
        b.box(bx, 0.75, 2.48, 0.48, 3.6, 0.4, trim);
        b.box(bx, 0.75, -2.48, 0.48, 3.6, 0.4, trim);
      }
      // Sculpted 14th-century south Gothic portal with tiny apostle niche accents
      b.box(-0.6, 0.75, 2.45, 1.75, 2.45, 0.45, 0xe7dcc8);
      b.box(-0.6, 0.85, 2.68, 0.92, 1.75, 0.16, 0x5c3a21);
      // Steep pitched UNMISTAKABLE POLYCHROME HERALDIC TILED ROOF!
      // Base cream/red/blue diamond-patterned roof frame (6 stepped pitch layers)
      for (let i = 0; i < 6; i++) {
        const y = 4.55 + i * 0.52;
        const d = 5.2 - i * 0.76;
        b.box(-0.6, y, 0, 8.2, 0.52, d, 0x1d4ed8); // rich cobalt roof body
        // Crisp white-and-red glazed chevron border strips at both gable ends
        b.box(-4.45, y, 0, 0.45, 0.54, d + 0.08, i % 2 === 0 ? 0xf8fafc : 0xdc2626);
        b.box(3.25, y, 0, 0.45, 0.54, d + 0.08, i % 2 === 0 ? 0xf8fafc : 0xdc2626);
      }
      // LEFT HERALDIC SHIELD on front roof slope: Red & White Croatian Checkerboard (Šahovnica)!
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const isRed = (r + c) % 2 === 0;
          const cy = 4.95 + r * 0.52;
          const cz = 2.38 - r * 0.37;
          const cx = -3.35 + c * 0.52;
          b.box(cx, cy, cz, 0.5, 0.5, 0.22, isRed ? 0xdc2626 : 0xffffff);
        }
      }
      // RIGHT HERALDIC SHIELD on front roof slope: Blue Zagreb Crest with White Three-Tower Castle!
      for (let r = 0; r < 4; r++) {
        const cy = 4.95 + r * 0.52;
        const cz = 2.38 - r * 0.37;
        b.box(1.15, cy, cz, 2.05, 0.5, 0.2, 0x2563eb);
      }
      // White castle emblem & golden star/crescent inside Zagreb's shield
      b.box(1.15, 5.15, 2.36, 1.3, 0.85, 0.22, 0xffffff);
      b.box(0.75, 5.95, 1.98, 0.34, 0.42, 0.22, 0xfacc15); // star
      b.box(1.55, 5.95, 1.98, 0.34, 0.42, 0.22, 0xf8fafc); // crescent
      // Slender white Baroque bell tower with dark copper onion-domed spire on the northeast corner!
      b.box(4.1, 0.75, -1.2, 1.85, 6.2, 1.85, wall);
      b.box(4.1, 6.95, -1.2, 2.0, 0.45, 2.0, trim);
      b.box(4.1, 5.6, -0.25, 0.65, 1.1, 0.16, 0x1e293b); // belfry window
      b.box(4.1, 7.4, -1.2, 1.55, 1.15, 1.55, 0x0f766e); // copper onion dome
      b.box(4.1, 8.55, -1.2, 0.9, 1.1, 0.9, 0x115e59);
      b.box(4.1, 9.65, -1.2, 0.35, 1.2, 0.35, 0x14b8a6);
      b.box(4.1, 10.85, -1.2, 0.2, 0.6, 0.2, 0xfacc15);
      // Classic Zagreb Upper Town gas streetlamps flanking the square
      for (const lx of [-4.8, 4.8]) {
        b.box(lx, 0.75, 3.8, 0.16, 2.3, 0.16, 0x1e293b);
        b.box(lx, 3.05, 3.8, 0.34, 0.38, 0.34, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      }
      return true;
    }

    case 'hr5trogir': {
      // Turquoise Dalmatian sea channel completely encircling Trogir's medieval island!
      b.box(0, 0, 0, 13.0, 0.45, 11.4, 0x0284c7);
      b.box(0, 0.45, 0, 12.4, 0.26, 10.6, 0x38bdf8, { opacity: 0.85 });
      const stone = 0xe7dcc8;
      const stoneDark = 0xc4b59d;
      const roof = 0xc2410c;
      // Oval limestone medieval island & surrounding Venetian stone ramparts
      b.box(0, 0.45, 0, 9.8, 0.95, 6.2, stoneDark);
      b.box(0, 1.4, 0, 9.2, 0.35, 5.6, stone);
      // Twin stone arch bridges connecting Trogir island to mainland (-z) & Čiovo (+z)
      b.box(0.8, 0.72, -4.1, 1.5, 0.42, 2.4, stone);
      b.box(1.4, 0.72, 4.1, 1.5, 0.42, 2.4, stone);
      // Iconic trapezoidal Kamerlengo Venetian Fortress guarding the western prow!
      b.box(-3.6, 1.4, 0.4, 2.8, 2.2, 3.2, stoneDark);
      b.box(-4.5, 1.4, 1.4, 1.35, 3.8, 1.35, stone); // tall corner polygonal watchtower
      b.box(-4.5, 5.2, 1.4, 1.52, 0.45, 1.52, stoneDark);
      // Crenellations along Kamerlengo castle walls
      for (const cz of [-0.9, 0.2, 1.3]) {
        b.box(-2.3, 3.6, cz, 0.36, 0.38, 0.5, stone);
      }
      // Densely packed UNESCO Venetian stone townhouses with warm terracotta roofs
      const blocks: [number, number, number, number, number][] = [
        [-0.6, 1.5, 1.8, 1.6, 1.6],
        [1.4, 1.4, 1.9, 1.5, 1.5],
        [3.4, 0.9, 1.7, 1.6, 1.6],
        [-0.5, -1.5, 2.0, 1.7, 1.5],
        [3.2, -1.2, 1.8, 1.8, 1.6],
      ];
      for (const [hx, hz, hw, hh, hd] of blocks) {
        b.box(hx, 1.75, hz, hw, hh, hd, 0xf5f5f4);
        b.box(hx, 1.75 + hh, hz, hw + 0.16, 0.55, hd + 0.16, roof);
      }
      // Cathedral of St. Lawrence & soaring 47m multi-tiered Gothic-Renaissance Campanile!
      b.box(1.4, 1.75, -0.5, 2.4, 2.1, 1.9, stone);
      b.box(1.4, 3.85, -0.5, 2.5, 0.55, 2.0, 0x9a3412);
      b.box(0.5, 1.75, -0.5, 1.3, 4.4, 1.3, stone);
      b.box(0.5, 6.15, -0.5, 1.2, 1.6, 1.2, 0xf5f5f4); // arched Venetian loggia tier
      b.box(0.5, 7.75, -0.5, 0.95, 1.3, 0.95, stoneDark);
      b.box(0.5, 9.05, -0.5, 0.65, 1.15, 0.65, stone); // tall limestone spire
      // Palm-lined southern riva promenade
      for (const px of [-1.2, 0.8, 2.8]) {
        b.box(px, 1.5, 2.55, 0.2, 1.4, 0.2, 0x78350f);
        b.box(px, 2.9, 2.55, 1.0, 0.4, 1.0, 0x16a34a);
      }
      return true;
    }

    case 'hr5bisevo': {
      // Deep cobalt Adriatic Sea & white sunlit seafloor under Biševo's Blue Cave!
      b.box(0, 0, 0, 12.8, 0.45, 11.4, 0x1e3a8a);
      // Glowing sandy white inner seafloor refracting midday sunlight upward!
      b.box(0, 0.45, -0.2, 7.4, 0.25, 6.2, 0xf8fafc);
      // Luminous ELECTRIC-BLUE glowing grotto water filling the cavern!
      b.box(0, 0.7, -0.2, 7.6, 0.65, 6.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 1.25, opacity: 0.9 });
      b.box(0, 1.35, -0.2, 6.2, 0.14, 5.0, 0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 1.35, opacity: 0.85 });
      // Pale Adriatic karst cliff cutaway arching over the luminous blue sea cave!
      const lime = 0xd6d3d1;
      const limeDark = 0x78716c;
      const caveDark = 0x1e293b;
      b.box(-4.2, 0.45, -0.8, 3.6, 5.8, 7.8, lime); // west limestone cliff wall
      b.box(4.2, 0.45, -0.8, 3.6, 5.8, 7.8, lime); // east cliff wall
      b.box(0, 0.45, -4.4, 11.4, 6.2, 2.2, caveDark); // deep dark rear cavern wall
      b.box(0, 5.0, -1.2, 10.6, 2.2, 7.2, lime); // vaulted limestone island dome above cave
      // Glowing blue ceiling reflections inside the cavern arch!
      b.box(0, 4.82, -1.0, 5.8, 0.22, 4.8, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.85 });
      // Submerged sunlit underwater window arch on the right flank letting diagonal rays pour in!
      b.box(3.0, 0.95, 2.6, 2.4, 0.6, 1.8, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 1.3, opacity: 0.85 });
      b.box(1.5, 1.5, 1.4, 2.2, 0.28, 1.4, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 1.1, opacity: 0.55 });
      // Low rock boat entrance & wooden Dalmatian skiff floating on neon-blue water!
      b.box(-0.6, 1.42, 1.6, 0.95, 0.36, 2.4, 0x92400e);
      b.box(-0.6, 1.78, 1.8, 0.42, 0.45, 0.42, 0xfef3c7); // seated boatman silhouette
      // Sun-baked Mediterranean maquis scrub on top of Biševo's pale karst cliff
      for (const [sx, sz] of [[-3.2, -2.2], [0.4, -2.8], [3.4, -1.5]] as [number, number][]) {
        b.box(sx, 7.2, sz, 2.0, 0.85, 1.8, 0x3f6212);
      }
      b.box(0, 7.2, 1.6, 6.4, 0.55, 1.4, limeDark);
      return true;
    }

    case 'hr5motovun': {
      // Misty Mirna River Valley oak truffle forest encircling the conical hill base
      b.box(0, 0, 0, 12.8, 0.55, 11.6, 0x1e3a29);
      // Stepped conical green Istrian hill wrapped in Malvazija terraced vineyards!
      b.box(0, 0.55, 0, 10.8, 1.35, 9.8, 0x3f6212);
      b.box(0, 1.9, 0, 8.8, 1.45, 8.0, 0x65a30d);
      b.box(0, 3.35, 0, 7.0, 1.5, 6.4, 0x4d7c0f);
      // Concentric Venetian medieval stone citadel ramparts crowning the conical peak
      const stone = 0xd6cfc2;
      const stoneDark = 0xa89f91;
      const roof = 0xc2410c;
      b.box(0, 4.85, 0, 5.8, 1.65, 5.2, stone);
      // Crenellations & arched town gate facing the spiral hill approach
      b.box(0, 4.85, 2.65, 1.35, 1.35, 0.25, 0x292524);
      for (let x = -2.4; x <= 2.4; x += 0.95) {
        b.box(x, 6.5, 2.5, 0.45, 0.36, 0.35, stoneDark);
      }
      // Terracotta-roofed medieval hilltop houses clustered inside the summit walls
      const summitHouses: [number, number, number, number][] = [
        [-1.6, 0.9, 1.5, 1.5],
        [1.6, 0.8, 1.5, 1.6],
        [-1.5, -1.2, 1.6, 1.7],
        [1.5, -1.1, 1.6, 1.5],
      ];
      for (const [hx, hz, hw, hh] of summitHouses) {
        b.box(hx, 6.5, hz, hw, hh, 1.5, 0xfef3c7);
        b.box(hx, 6.5 + hh, hz, hw + 0.16, 0.52, 1.65, roof);
      }
      // Iconic 13th-century square crenellated Motovun Venetian stone bell tower at the peak!
      b.box(0, 6.5, -0.3, 1.65, 4.2, 1.65, stone);
      b.box(0, 10.7, -0.3, 1.85, 0.45, 1.85, stoneDark);
      for (const [cx, cz] of [[-0.7, 0.4], [0.7, 0.4], [-0.7, -1.0], [0.7, -1.0]] as [number, number][]) {
        b.box(cx, 11.15, cz, 0.4, 0.42, 0.4, stone);
      }
      b.box(0, 9.3, 0.55, 0.58, 0.85, 0.16, 0x1e293b); // belfry opening
      // Dense Mirna Valley truffle oak forest & tall Istrian cypresses along the slopes
      for (const [tx, tz] of [[-5.0, 3.8], [5.1, 3.5], [-5.2, -3.6], [5.0, -3.8], [-4.8, 0.2], [4.9, -0.3]] as [number, number][]) {
        b.box(tx, 0.55, tz, 0.4, 1.6, 0.4, 0x5c3a21);
        b.box(tx, 2.15, tz, 1.9, 1.3, 1.9, 0x166534);
      }
      // Soft morning valley mist drifting around Motovun's truffle forest base
      b.box(-2.8, 1.15, 4.4, 4.4, 0.42, 1.5, 0xf8fafc, { opacity: 0.55 });
      b.box(3.1, 1.35, -4.3, 4.2, 0.4, 1.4, 0xf1f5f9, { opacity: 0.5 });
      return true;
    }

    case 'hr5sibenik': {
      // Pale Brač limestone Dalmatian cathedral square overlooking the Adriatic
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0xcbd5e1);
      b.box(0, 0.55, 4.5, 11.8, 0.25, 1.8, 0x0284c7, { opacity: 0.85 }); // Šibenik harbor edge
      const lime = 0xf5f5f4;
      const limeMid = 0xe7e5e4;
      const limeDark = 0xd6d3d1;
      // Stepped stone basilica plinth
      b.box(0, 0.55, -0.5, 9.6, 0.65, 7.6, limeDark);
      // Main mortarless interlocking-stone Gothic-Renaissance basilica body!
      b.box(0, 1.2, -0.6, 5.2, 4.4, 7.0, lime); // central high nave
      b.box(-3.5, 1.2, -0.6, 2.0, 2.8, 6.2, limeMid); // west aisle
      b.box(3.5, 1.2, -0.6, 2.0, 2.8, 6.2, limeMid); // east aisle
      // Iconic PURE STONE curved trefoil barrel-vault roofs (no timber, no tile!)
      b.box(0, 5.6, -0.6, 4.4, 0.85, 6.8, limeMid);
      b.box(0, 6.45, -0.6, 3.0, 0.65, 6.6, lime);
      // Curved quarter-circle aisle stone vaults
      b.box(-3.4, 4.0, -0.6, 1.65, 0.65, 6.0, lime);
      b.box(3.4, 4.0, -0.6, 1.65, 0.65, 6.0, lime);
      // Famous Renaissance trefoil western facade with rose window & carved Lion Portal!
      b.box(0, 4.2, 2.95, 1.35, 1.35, 0.2, 0x64748b); // rose window wheel
      b.box(0, 1.3, 2.95, 1.35, 2.1, 0.25, 0x57534e); // main doorway
      // Rounded three-apse east end encircled by the famous Frieze of 71 Sculpted Citizens' Heads!
      b.box(0, 1.2, -4.3, 4.2, 3.4, 1.3, limeMid);
      for (let hx = -1.8; hx <= 1.8; hx += 0.6) {
        b.box(hx, 3.25, -5.0, 0.32, 0.34, 0.26, 0xd6cfc2); // sculpted stone portrait heads!
      }
      for (let hz = -3.4; hz <= 1.8; hz += 0.85) {
        b.box(4.56, 2.65, hz, 0.22, 0.32, 0.32, 0xd6cfc2);
        b.box(-4.56, 2.65, hz, 0.22, 0.32, 0.32, 0xd6cfc2);
      }
      // Masterwork 32-meter interlocking octagonal stone Dome & Lantern crowning the crossing!
      b.box(0, 6.6, -1.6, 3.4, 1.8, 3.4, limeMid); // octagonal drum with lancet windows
      b.box(0, 7.1, 0.14, 0.5, 0.9, 0.14, 0x475569);
      b.box(0, 8.4, -1.6, 3.1, 1.05, 3.1, lime); // stone-slab dome lower tier
      b.box(0, 9.45, -1.6, 2.2, 0.9, 2.2, limeMid);
      b.box(0, 10.35, -1.6, 1.25, 0.7, 1.25, lime);
      b.box(0, 11.05, -1.6, 0.72, 1.0, 0.72, limeDark); // crowning stone lantern
      b.box(0, 12.05, -1.6, 0.24, 0.65, 0.24, 0xf59e0b);
      return true;
    }

    case 'hr5kornati': {
      // Expansive electric-sapphire & turquoise Adriatic Sea archipelago base
      b.box(0, 0, 0, 13.0, 0.45, 11.8, 0x1d4ed8);
      b.box(0, 0.45, 0, 12.6, 0.26, 11.4, 0x0284c7, { opacity: 0.88 });
      const chalk = 0xf5f5f4;
      const karst = 0xe7e5e4;
      const karstWarm = 0xd6d3d1;
      const dryWall = 0x78716c;
      // Main dramatic elongated Kornati Island with sheer chalk-white "Crowns" seaward cliff!
      b.box(-2.4, 0.45, -2.0, 5.8, 1.6, 3.2, chalk);
      b.box(-2.8, 2.05, -2.5, 4.6, 1.85, 1.8, karst); // sheer vertical white "Kruna" cliff!
      b.box(-3.1, 3.9, -2.8, 3.2, 1.15, 1.1, chalk);
      // Iconic centuries-old dry-stone shepherd walls crisscrossing the barren white karst ridge
      b.box(-2.4, 2.1, -1.1, 0.22, 0.42, 2.4, dryWall);
      b.box(-0.6, 2.05, -1.6, 0.22, 0.42, 2.2, dryWall);
      b.box(-2.4, 2.05, -0.7, 4.8, 0.24, 0.22, dryWall);
      // Cluster of sun-bleached chalk-white Kornati reef islands & turquoise shallow halos!
      const islets: [number, number, number, number, number][] = [
        [3.6, -2.8, 3.6, 1.4, 2.2],
        [4.2, 0.6, 2.8, 1.15, 2.0],
        [1.8, 3.2, 3.8, 1.25, 1.9],
        [-3.8, 2.8, 3.2, 1.5, 2.1],
        [-0.4, 1.4, 1.9, 0.9, 1.4],
        [4.8, 3.8, 1.8, 0.8, 1.4],
        [-5.1, 0.2, 1.6, 0.85, 1.3],
      ];
      for (const [ix, iz, iw, ih, id] of islets) {
        // Luminous turquoise shallow reef collar around each white island
        b.box(ix, 0.65, iz, iw + 0.85, 0.12, id + 0.85, 0x38bdf8, { opacity: 0.8 });
        b.box(ix, 0.72, iz, iw, ih, id, karst);
        b.box(ix, 0.72 + ih, iz, iw * 0.62, ih * 0.55, id * 0.58, chalk);
        // Sparse dark Mediterranean olive-scrub patch
        b.box(ix + 0.2, 0.72 + ih, iz + 0.1, iw * 0.35, 0.25, id * 0.3, 0x65a30d);
        // Tiny dry-stone shepherd wall line
        b.box(ix, 0.72 + ih + 0.05, iz, 0.16, 0.26, id * 0.8, karstWarm);
      }
      // Two crisp white-sailed Adriatic cruising yachts threading the turquoise Kornati straits!
      for (const [yx, yz] of [[0.7, -0.6], [-1.5, 3.9]] as [number, number][]) {
        b.box(yx, 0.74, yz, 1.55, 0.28, 0.52, 0xffffff); // sleek hull
        b.box(yx, 1.02, yz, 0.1, 1.85, 0.1, 0x94a3b8); // mast
        b.box(yx + 0.35, 1.35, yz, 0.75, 1.35, 0.1, 0xf8fafc); // crisp white mainsail
        b.box(yx - 0.32, 1.2, yz, 0.48, 0.95, 0.08, 0xe0f2fe); // jib sail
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
