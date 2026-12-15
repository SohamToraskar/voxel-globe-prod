import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 16 Grand Finale Batch 5 —
// Western Sahara (+8), South Georgia & South Sandwich Islands (+8), British Indian Ocean Territory (+8),
// French Southern & Antarctic Lands (+8), Heard Island & McDonald Islands (+8) = 40 models
export function buildDeepStep16SubAntarcticVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇪🇭 WESTERN SAHARA (732) — +8 Models
    // ==========================================
    case 'eh16stfrancis': {
      // Ochre Saharan courtyard plinth & whitewashed terrace
      b.box(0, 0, 0, 10.8, 0.85, 9.4, 0xd97706);
      b.box(0, 0.85, 0, 8.9, 0.42, 7.5, 0xfef3c7);
      // Low whitewashed Saharan courtyard enclosure walls framing the plaza
      b.box(-4.2, 1.27, 0.2, 0.42, 0.85, 6.8, 0xe7e5e4);
      b.box(4.2, 1.27, -0.8, 0.42, 0.85, 4.8, 0xe7e5e4);
      const white = 0xf8fafc;
      const cream = 0xe2e8f0;
      const sand = 0xd6d3d1;
      // Distinctive 1954 Diego Méndez parabolic ribbed concrete nave vaults (4 stepped arches along Z)
      for (const vz of [-2.1, -0.7, 0.7, 2.1]) {
        b.box(0, 1.27, vz, 5.4, 1.45, 1.15, white);
        b.box(0, 2.72, vz, 4.4, 1.05, 1.12, cream);
        b.box(0, 3.77, vz, 3.1, 0.9, 1.08, white);
        b.box(0, 4.67, vz, 1.7, 0.72, 1.02, cream);
        b.box(0, 5.39, vz, 0.72, 0.42, 0.98, white);
        // Sculpted concrete rib buttresses between parabolic domes
        b.box(-2.85, 1.27, vz, 0.45, 2.35, 0.42, sand);
        b.box(2.85, 1.27, vz, 0.45, 2.35, 0.42, sand);
      }
      // Front arched portal with warm glowing desert-amber stained glass
      b.box(0, 1.27, 2.78, 2.2, 2.5, 0.35, cream);
      b.box(0, 1.45, 2.95, 1.15, 1.75, 0.16, 0x7c2d12);
      b.box(0, 3.52, 2.85, 1.35, 1.05, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Slender modernist openwork white concrete bell tower on right flank
      b.box(3.55, 1.27, 1.85, 1.35, 1.6, 1.35, cream);
      b.box(3.15, 2.87, 1.45, 0.32, 4.4, 0.32, white);
      b.box(3.95, 2.87, 1.45, 0.32, 4.4, 0.32, white);
      b.box(3.15, 2.87, 2.25, 0.32, 4.4, 0.32, white);
      b.box(3.95, 2.87, 2.25, 0.32, 4.4, 0.32, white);
      // Horizontal modernist belfry rings & glowing gold cross
      b.box(3.55, 4.77, 1.85, 1.25, 0.25, 1.25, sand);
      b.box(3.55, 7.17, 1.85, 1.35, 0.32, 1.35, white);
      b.box(3.55, 7.49, 1.85, 0.22, 1.35, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 });
      b.box(3.55, 8.22, 1.85, 0.85, 0.2, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 });
      // Courtyard Saharan date palms
      for (const [px, pz] of [[-4.1, 2.9], [-4.1, -2.6], [4.1, -2.6]]) {
        b.box(px, 0.85, pz, 0.32, 2.7, 0.32, 0x78350f);
        b.box(px, 3.5, pz, 1.65, 0.48, 1.65, 0x16a34a);
        b.box(px, 3.95, pz, 0.95, 0.32, 0.95, 0x22c55e);
      }
      return true;
    }

    case 'eh16foumeloued': {
      // Rolling Atlantic surf on front-right & golden Saharan coastal dunes on back-left
      b.box(0, 0, 1.5, 11.4, 0.92, 6.4, 0x0369a1);
      b.box(0, 0.92, 1.9, 11.0, 0.16, 5.4, 0x38bdf8, { opacity: 0.72 });
      // White Atlantic surf foam lines rolling onto the beach
      b.box(-1.5, 1.04, -0.4, 7.6, 0.14, 0.55, 0xf8fafc, { opacity: 0.88 });
      b.box(2.2, 1.04, 0.8, 4.8, 0.12, 0.45, 0xe0f2fe, { opacity: 0.82 });
      // Golden Saharan sand dunes & coastal corniche boulevard
      b.box(0, 0, -2.8, 11.4, 1.35, 3.6, 0xf59e0b);
      b.box(-2.8, 1.35, -3.1, 5.4, 1.25, 2.6, 0xfbbf24);
      b.box(-3.2, 2.6, -3.4, 3.4, 0.88, 1.8, 0xfde68a);
      b.box(2.6, 1.35, -2.9, 4.4, 0.85, 2.2, 0xd97706);
      // Crisp coastal corniche promenade & whitewashed shore pavilion
      b.box(0, 1.35, -1.55, 10.0, 0.28, 1.05, 0xe2e8f0);
      b.box(-2.6, 1.63, -1.65, 2.4, 1.25, 1.25, 0xf8fafc);
      b.box(-2.6, 2.88, -1.65, 2.65, 0.26, 1.45, 0x0284c7);
      // Iconic long offshore phosphate conveyor pier stretching far out into Atlantic surf!
      const steel = 0x475569;
      const gantry = 0x94a3b8;
      // Pier deck & conveyor hood running along +Z
      b.box(1.15, 2.05, 0.95, 1.45, 0.35, 6.8, steel);
      b.box(1.15, 2.4, 0.55, 0.82, 0.62, 5.8, 0xcbd5e1);
      // Concrete support pilings marching into the ocean
      for (const pz of [-1.2, 0.4, 2.0, 3.6]) {
        b.box(0.75, 0.92, pz, 0.36, 1.15, 0.36, 0x64748b);
        b.box(1.55, 0.92, pz, 0.36, 1.15, 0.36, 0x64748b);
      }
      // Towering offshore ship-loader gantry & glowing maritime beacon at pier head
      b.box(1.15, 2.4, 3.7, 2.2, 0.48, 1.95, steel);
      b.box(0.45, 2.88, 3.7, 0.34, 2.65, 0.34, 0xdc2626);
      b.box(1.85, 2.88, 3.7, 0.34, 2.65, 0.34, 0xdc2626);
      b.box(1.15, 5.3, 3.7, 2.3, 0.48, 1.25, gantry);
      b.box(2.55, 4.75, 3.7, 1.95, 0.3, 0.45, 0xea580c);
      b.box(1.15, 5.78, 3.7, 0.38, 0.42, 0.38, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      // Moored Atlantic mineral bulk-carrier ship alongside the offshore loader!
      b.box(3.75, 0.92, 2.95, 1.65, 0.85, 3.85, 0x7f1d1d);
      b.box(3.75, 1.77, 1.65, 1.35, 1.05, 1.15, 0xf8fafc);
      // Palm trees lining the Atlantic promenade
      for (const px of [-4.4, -0.8, 3.9]) {
        b.box(px, 1.63, -1.55, 0.26, 2.1, 0.26, 0x78350f);
        b.box(px, 3.68, -1.55, 1.35, 0.42, 1.35, 0x16a34a);
      }
      return true;
    }

    case 'eh16sebkha': {
      // Crystalline snow-white Saharan evaporite salt pan ringed by golden desert sand ridges
      b.box(0, 0, 0, 11.2, 0.95, 9.8, 0xf59e0b);
      b.box(0, 0.95, 0.2, 9.4, 0.42, 7.8, 0xf8fafc); // Blinding white salt-crust sebkha basin
      b.box(-0.3, 1.37, 0.2, 8.2, 0.14, 6.6, 0xf1f5f9);
      // Wind-sculpted apricot Saharan dunes encircling back & flanks of the salt flat
      b.box(-3.6, 0.95, -3.5, 4.2, 1.95, 2.4, 0xd97706);
      b.box(-3.9, 2.9, -3.7, 2.6, 1.05, 1.6, 0xfbbf24);
      b.box(2.8, 0.95, -3.4, 4.8, 1.65, 2.4, 0xf59e0b);
      b.box(3.3, 2.6, -3.6, 2.9, 0.95, 1.5, 0xfde68a);
      b.box(-4.7, 0.95, 0.4, 1.8, 1.25, 5.4, 0xea580c);
      // Signature circular turquoise saltwater desert fish pools (gueltas) pitted in white salt crust!
      const pools: [number, number, number, number][] = [
        [-1.8, -0.6, 2.3, 2.1],
        [1.85, 0.45, 2.5, 2.2],
        [-0.4, 2.2, 1.85, 1.65],
        [2.3, -1.9, 1.65, 1.55],
        [-2.7, 1.9, 1.4, 1.35],
      ];
      for (const [px, pz, sx, sz] of pools) {
        b.box(px, 1.37, pz, sx + 0.45, 0.24, sz + 0.45, 0xe7e5e4);
        b.box(px, 1.4, pz, sx, 0.26, sz, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.65 });
        b.box(px, 1.66, pz, sx * 0.72, 0.08, sz * 0.72, 0x67e8f9, { opacity: 0.82 });
        b.box(px + 0.2, 1.68, pz - 0.1, 0.32, 0.1, 0.14, 0x0f172a);
      }
      // Desert tamarisk / halophyte clumps & perched pink migratory flamingos
      for (const [tx, tz] of [[-0.2, -1.6], [3.7, 1.6], [-3.4, -1.9]]) {
        b.box(tx, 1.48, tz, 0.85, 0.55, 0.85, 0x15803d);
        b.box(tx, 2.03, tz, 0.55, 0.35, 0.55, 0x22c55e);
      }
      for (const [fx, fz] of [[0.35, 0.6], [0.75, 1.15], [-0.95, 1.2]]) {
        b.box(fx, 1.5, fz, 0.12, 0.75, 0.12, 0xfda4af);
        b.box(fx, 2.25, fz, 0.34, 0.28, 0.24, 0xf43f5e);
      }
      return true;
    }

    case 'eh16elargoub': {
      // Luminous turquoise Dakhla Bay waters in foreground
      b.box(0, 0, 2.2, 10.8, 0.45, 4.8, 0x0284c7);
      b.box(0, 0.45, 2.3, 10.4, 0.14, 4.2, 0x22d3ee, { opacity: 0.75 });
      b.box(0, 0.45, 0.1, 10.6, 0.32, 1.4, 0xfde68a); // Golden cove beach
      // Dramatic layered ochre-and-terracotta sandstone coastal cliff headland
      const cliffBase = 0xb45309;
      const cliffMid = 0xd97706;
      const cliffTop = 0xf59e0b;
      b.box(-1.6, 0.45, -2.1, 7.6, 2.45, 4.2, cliffBase);
      b.box(-1.2, 2.9, -2.3, 6.8, 1.35, 3.6, cliffMid);
      b.box(-0.9, 4.25, -2.4, 6.0, 0.55, 3.1, cliffTop);
      // Secondary sculpted sea bluff jutting on right
      b.box(3.5, 0.45, -1.6, 3.2, 3.1, 3.4, cliffMid);
      b.box(3.5, 3.55, -1.7, 2.5, 0.65, 2.6, cliffTop);
      // Wave-cut dark sandstone grotto & overhang band along cliff face
      b.box(-1.4, 1.1, 0.02, 2.1, 1.2, 0.35, 0x451a03);
      b.box(0.8, 2.55, -0.35, 4.8, 0.28, 0.28, 0x92400e);
      // Whitewashed coastal lookout watch-house on cliff crown
      b.box(-3.2, 4.8, -2.1, 1.65, 1.25, 1.55, 0xf8fafc);
      b.box(-3.2, 6.05, -2.1, 1.8, 0.22, 1.7, 0x0284c7);
      // Stylized Saharan red-necked ostriches striding across the upper conservation steppe!
      for (const [ox, oz] of [[0.2, -2.2], [1.45, -2.6], [3.3, -1.6]]) {
        const yBase = ox > 2.5 ? 4.2 : 4.8;
        b.box(ox - 0.14, yBase, oz, 0.12, 0.72, 0.12, 0xfca5a5);
        b.box(ox + 0.14, yBase, oz, 0.12, 0.72, 0.12, 0xfca5a5);
        b.box(ox, yBase + 0.72, oz, 0.62, 0.52, 0.46, 0x1e293b); // Black plumage body
        b.box(ox + 0.28, yBase + 1.18, oz, 0.16, 0.75, 0.16, 0xef4444); // Iconic red neck
        b.box(ox + 0.38, yBase + 1.85, oz, 0.26, 0.18, 0.18, 0xfef3c7);
      }
      // Colorful artisanal wooden fishing skiff resting on turquoise cove water
      b.box(1.5, 0.56, 2.35, 2.25, 0.36, 0.78, 0x1d4ed8);
      b.box(1.5, 0.92, 2.35, 1.85, 0.16, 0.58, 0xf8fafc);
      b.box(1.5, 1.08, 2.35, 0.14, 1.35, 0.14, 0x78350f);
      return true;
    }

    case 'eh16asnaaspring': {
      // Sweeping Saharan apricot sand dunes encircling the geothermal desert oasis
      b.box(0, 0, 0, 11.2, 0.95, 9.6, 0xd97706);
      b.box(-3.6, 0.95, -2.9, 4.1, 2.05, 3.6, 0xf59e0b);
      b.box(-3.9, 3.0, -3.2, 2.6, 1.15, 2.3, 0xfbbf24);
      b.box(3.5, 0.95, -2.8, 4.0, 1.65, 3.4, 0xea580c);
      b.box(3.8, 2.6, -3.1, 2.5, 0.95, 2.1, 0xf59e0b);
      // Terraced glowing sulfurous turquoise mineral pools in center!
      b.box(0.3, 0.95, 1.1, 5.6, 0.38, 4.6, 0xe7e5e4);
      b.box(0.3, 1.05, 1.1, 4.8, 0.34, 3.8, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.7 });
      b.box(0.3, 1.38, 1.1, 3.9, 0.12, 3.0, 0x5eead4, { opacity: 0.85 });
      // Upper circular soaking basin beside the artesian standpipe
      b.box(-1.35, 1.33, -0.45, 2.7, 0.48, 2.5, 0xd6d3d1);
      b.box(-1.35, 1.5, -0.45, 2.1, 0.34, 1.9, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.78 });
      // Iconic desert artesian stone column & iron standpipe gushing a glowing arc of 38°C water!
      b.box(-2.45, 0.95, -0.65, 1.1, 2.45, 1.1, 0xf1f5f9);
      b.box(-2.45, 3.4, -0.65, 0.38, 0.85, 0.38, 0x64748b);
      b.box(-1.95, 3.95, -0.65, 0.85, 0.28, 0.28, 0x475569);
      // Sparkling arched water jet plunging from spout into the steaming turquoise basin
      b.box(-1.35, 3.65, -0.65, 0.48, 0.36, 0.34, 0x67e8f9, { emissive: 0x22d3ee, emissiveIntensity: 0.9 });
      b.box(-1.05, 2.85, -0.65, 0.38, 0.95, 0.34, 0xa5f3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.85 });
      b.box(-0.95, 1.8, -0.65, 0.52, 1.1, 0.45, 0xe0f2fe, { opacity: 0.88 });
      // Drifting translucent white geothermal steam clouds rising from the warm pools!
      for (const [sx, sy, sz, w] of [[-1.1, 4.3, -0.5, 0.95], [-0.4, 4.9, -0.2, 1.15], [0.4, 3.8, 0.8, 0.85], [1.1, 3.1, 1.5, 0.75]]) {
        b.box(sx, sy, sz, w, 0.55, w * 0.85, 0xf8fafc, { opacity: 0.55 });
      }
      // Traditional crisp white Sahrawi nomadic khaima tent beside the oasis
      b.box(3.35, 0.95, 1.95, 2.4, 0.98, 2.0, 0xf8fafc);
      b.box(3.35, 1.93, 1.95, 1.55, 0.65, 1.4, 0xe2e8f0);
      b.box(3.35, 2.58, 1.95, 0.65, 0.38, 0.65, 0x0284c7);
      // Oasis date palms
      for (const [px, pz] of [[-3.7, 2.4], [2.4, -1.6], [-0.3, -3.4]]) {
        b.box(px, 0.95, pz, 0.28, 2.6, 0.28, 0x78350f);
        b.box(px, 3.5, pz, 1.6, 0.48, 1.6, 0x15803d);
      }
      return true;
    }

    case 'eh16aousserd': {
      // Vast flat apricot desert reg plains & golden sand drifts
      b.box(0, 0, 0, 11.2, 0.52, 9.8, 0xd97706);
      b.box(0, 0.52, 0, 10.2, 0.22, 8.8, 0xf59e0b);
      // Colossal Precambrian dark-rust & charcoal Reguibat granite inselberg domes!
      const graniteDark = 0x44403c;
      const graniteMid = 0x57534e;
      const graniteRust = 0x7c2d12;
      // Main soaring weathered granite monolith dome on back-left
      b.box(-1.55, 0.74, -1.25, 5.2, 2.35, 4.4, graniteDark);
      b.box(-1.65, 3.09, -1.35, 4.1, 1.85, 3.4, graniteRust);
      b.box(-1.75, 4.94, -1.4, 2.8, 1.25, 2.4, graniteMid);
      b.box(-1.8, 6.19, -1.4, 1.55, 0.65, 1.4, graniteDark);
      // Balanced giant weathered granite boulder perched beside main inselberg
      b.box(2.35, 0.74, -1.85, 3.1, 1.95, 2.8, graniteMid);
      b.box(2.45, 2.69, -1.9, 2.1, 1.25, 1.9, graniteRust);
      b.box(2.5, 3.94, -1.9, 1.15, 0.55, 1.1, graniteDark);
      // Secondary low boulder cluster & rare metallic dark meteorite specimen glint!
      b.box(-3.6, 0.74, 2.1, 2.1, 1.1, 1.75, graniteMid);
      b.box(3.4, 0.74, 2.35, 0.65, 0.42, 0.65, 0x1e293b, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      // Saharan oasis stone well & emerald water glimmer in foreground
      b.box(1.15, 0.74, 1.65, 1.45, 0.65, 1.45, 0xd6d3d1);
      b.box(1.15, 1.28, 1.65, 0.92, 0.16, 0.92, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.6 });
      // Umbrella-topped Saharan acacia trees thriving in the runoff valley
      for (const [ax, az] of [[3.2, 0.55], [-0.4, 2.55], [0.2, -3.45]]) {
        b.box(ax, 0.74, az, 0.24, 1.55, 0.24, 0x573b26);
        b.box(ax, 2.25, az, 1.75, 0.38, 1.45, 0x15803d);
        b.box(ax, 2.62, az, 1.15, 0.24, 0.95, 0x22c55e);
      }
      // Two stylized desert dromedary camels near the well
      for (const [cx, cz] of [[2.25, 2.45], [-1.75, 2.75]]) {
        b.box(cx, 0.74, cz, 0.72, 0.55, 0.36, 0xb45309);
        b.box(cx, 1.29, cz, 0.32, 0.26, 0.28, 0x92400e);
        b.box(cx + 0.42, 1.15, cz, 0.24, 0.52, 0.2, 0xb45309);
      }
      return true;
    }

    case 'eh16tifariti': {
      // Sun-baked stony Saharan wadi floor near Tifariti
      b.box(0, 0, 0, 11.0, 0.55, 9.4, 0xb45309);
      b.box(0, 0.55, 1.8, 10.2, 0.24, 4.6, 0xd97706);
      // Sweeping layered sandstone mesa escarpment with dramatic overhanging rock-art shelter!
      const mesaDark = 0x7c2d12;
      const mesaMid = 0x9a3412;
      const sandstone = 0xc2410c;
      const ledge = 0xd97706;
      // Back massive cliff wall & side rock buttresses
      b.box(0, 0.55, -2.55, 9.4, 4.65, 2.4, mesaDark);
      b.box(-3.85, 0.55, -0.8, 2.1, 4.4, 3.2, mesaMid);
      b.box(3.85, 0.55, -0.8, 2.1, 4.4, 3.2, mesaMid);
      // Dramatic protruding sandstone roof overhang shading the Neolithic fresco gallery!
      b.box(0, 4.45, -1.2, 9.8, 1.15, 4.6, sandstone);
      b.box(0, 5.6, -1.6, 8.2, 0.75, 3.6, ledge);
      b.box(-1.6, 6.35, -2.1, 4.4, 0.55, 2.2, mesaMid);
      // Smooth pale-ochre rock shelter back-panel covered in iconic Neolithic Green Sahara pictographs!
      b.box(0, 1.15, -1.32, 5.4, 2.95, 0.22, 0xfde68a);
      // Painted red-ochre giraffe silhouette (left)
      b.box(-1.55, 1.45, -1.16, 0.22, 0.75, 0.14, 0x991b1b, { emissive: 0x7f1d1d, emissiveIntensity: 0.45 });
      b.box(-1.2, 1.45, -1.16, 0.22, 0.75, 0.14, 0x991b1b, { emissive: 0x7f1d1d, emissiveIntensity: 0.45 });
      b.box(-1.38, 2.15, -1.16, 0.78, 0.45, 0.14, 0xb91c1c, { emissive: 0x991b1b, emissiveIntensity: 0.5 });
      b.box(-1.05, 2.55, -1.16, 0.24, 1.15, 0.14, 0xb91c1c, { emissive: 0x991b1b, emissiveIntensity: 0.5 });
      b.box(-0.92, 3.55, -1.16, 0.42, 0.22, 0.14, 0xb91c1c, { emissive: 0x991b1b, emissiveIntensity: 0.5 });
      // Painted ivory-white & crimson leaping gazelles & hunter motif (center & right)
      b.box(0.25, 2.15, -1.16, 0.85, 0.36, 0.14, 0xf8fafc, { emissive: 0xfef3c7, emissiveIntensity: 0.45 });
      b.box(0.62, 2.48, -1.16, 0.22, 0.48, 0.14, 0xf8fafc);
      b.box(1.55, 1.65, -1.16, 0.24, 1.05, 0.14, 0x991b1b, { emissive: 0x7f1d1d, emissiveIntensity: 0.45 });
      b.box(1.72, 2.25, -1.16, 0.65, 0.22, 0.14, 0x991b1b); // Hunter bow arc
      // Ancient stone tumulus ring & sparse desert acacia in wadi foreground
      b.box(-2.4, 0.79, 2.2, 1.65, 0.52, 1.65, 0x78716c);
      b.box(2.9, 0.79, 2.35, 0.24, 1.45, 0.24, 0x573b26);
      b.box(2.9, 2.2, 2.35, 1.55, 0.38, 1.35, 0x15803d);
      return true;
    }

    case 'eh16lagouira': {
      // Foaming turquoise Atlantic surf on front-right & encroaching Saharan golden dunes on back-left
      b.box(0, 0, 1.6, 11.4, 0.92, 6.2, 0x0284c7);
      b.box(0, 0.92, 1.9, 11.0, 0.16, 5.4, 0x38bdf8, { opacity: 0.75 });
      b.box(0, 0, -2.0, 11.4, 1.32, 4.6, 0xf59e0b);
      // Sweeping golden dune crest partially swallowing the abandoned colonial town!
      b.box(-2.6, 1.32, -2.4, 5.6, 1.65, 3.4, 0xfbbf24);
      b.box(-3.1, 2.97, -2.7, 3.6, 0.95, 2.2, 0xfde68a);
      // Weathered 1920s Lagouira coastal harbor beacon tower standing tall on left!
      const towerWhite = 0xe7e5e4;
      const ochreBand = 0xd97706;
      b.box(-2.35, 1.32, -1.2, 2.3, 1.65, 2.3, 0xd6d3d1);
      b.box(-2.35, 2.97, -1.2, 1.7, 1.6, 1.7, towerWhite);
      b.box(-2.35, 4.57, -1.2, 1.5, 1.2, 1.5, ochreBand);
      b.box(-2.35, 5.77, -1.2, 1.36, 1.4, 1.36, towerWhite);
      b.box(-2.35, 7.17, -1.2, 1.68, 0.28, 1.68, 0x475569);
      b.box(-2.35, 7.45, -1.2, 0.94, 0.88, 0.94, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(-2.35, 8.33, -1.2, 1.08, 0.42, 1.08, 0x991b1b);
      // Sun-bleached sand-drifted colonial archway ruins beside the lighthouse
      b.box(1.15, 1.32, -2.0, 4.2, 1.85, 2.1, 0xf1f5f9);
      b.box(0.25, 1.45, -0.92, 0.85, 1.2, 0.22, 0x451a03);
      b.box(1.35, 1.45, -0.92, 0.85, 1.2, 0.22, 0x451a03);
      b.box(2.45, 1.45, -0.92, 0.85, 1.2, 0.22, 0x451a03);
      b.box(1.35, 1.32, -0.55, 2.3, 0.72, 1.3, 0xfbbf24);
      // Iconic tilted rust-orange iron Atlantic trawler shipwreck grounded in the turquoise surf!
      const rustDark = 0x7c2d12;
      const rustBright = 0xc2410c;
      b.box(2.35, 0.95, 2.1, 4.1, 1.05, 1.65, rustDark);
      b.box(2.15, 2.0, 2.0, 2.8, 0.58, 1.42, rustBright);
      b.box(1.55, 2.58, 1.95, 1.3, 1.1, 1.2, 0xe7e5e4);
      b.box(2.75, 2.58, 2.0, 0.38, 1.25, 0.38, rustDark);
      b.box(4.05, 1.85, 2.15, 0.95, 0.55, 1.15, rustBright);
      b.box(2.35, 1.02, 3.2, 4.6, 0.14, 0.65, 0xf8fafc, { opacity: 0.86 });
      return true;
    }

    // ==========================================
    // 🇬🇸 SOUTH GEORGIA & SOUTH SANDWICH ISLANDS (239) — +8 Models
    // ==========================================
    case 'gs16stromness': {
      // Icy slate-blue Stromness Bay harbor & snowy sub-Antarctic fjord shore
      b.box(0, 0, 2.5, 11.2, 0.42, 4.4, 0x1e3a5f);
      b.box(0, 0.42, 2.6, 10.8, 0.12, 3.8, 0x38bdf8, { opacity: 0.52 });
      b.box(0, 0, -1.6, 11.2, 0.78, 5.2, 0x475569);
      b.box(0, 0.78, -1.4, 10.4, 0.25, 4.6, 0xe2e8f0); // Snow-dusted coastal flat
      // Steep dark snow-streaked mountain ridge & iconic cascading Shackleton Waterfall in back-left!
      b.box(-2.8, 0.78, -3.2, 5.2, 4.55, 2.4, 0x334155);
      b.box(-2.9, 5.33, -3.3, 3.8, 1.15, 1.7, 0xf8fafc);
      // Cascading white-cyan Shackleton Waterfall chute down the dark rock wall
      b.box(-2.2, 1.0, -1.92, 0.95, 4.35, 0.28, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.55 });
      b.box(-2.2, 1.0, -1.78, 0.55, 4.25, 0.16, 0xf8fafc);
      b.box(-2.2, 0.98, -1.45, 1.45, 0.24, 0.85, 0x7dd3fc, { opacity: 0.85 });
      // Historic green-roofed Manager's Villa (where Shackleton arrived May 20, 1916!)
      b.box(-2.6, 1.03, 0.15, 2.4, 1.55, 1.85, 0xe2e8f0);
      b.box(-2.6, 2.58, 0.15, 2.65, 0.45, 2.05, 0x15803d); // Iconic green hipped roof
      b.box(-2.6, 3.03, 0.15, 1.8, 0.35, 1.4, 0x166534);
      b.box(-2.6, 1.65, 1.1, 0.75, 0.52, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Weathered rust-red corrugated iron whaling factory halls & towering dark smokestack on right!
      b.box(1.95, 1.03, -0.75, 4.4, 2.1, 2.6, 0x7c2d12);
      b.box(1.95, 3.13, -0.75, 4.6, 0.45, 2.2, 0x9a3412);
      b.box(1.95, 3.58, -0.75, 3.2, 0.38, 1.4, 0xf1f5f9); // Snow on pitched roof ridge
      b.box(3.65, 1.03, -1.6, 0.68, 4.85, 0.68, 0x1e293b); // Tall iron factory smokestack
      b.box(3.65, 5.88, -1.6, 0.85, 0.24, 0.85, 0x7c2d12);
      // Rusted ship-repair slipway extending straight into the icy harbor
      b.box(1.55, 0.48, 1.85, 2.1, 0.32, 3.4, 0x57534e);
      b.box(1.05, 0.8, 1.85, 0.16, 0.14, 3.2, 0x9a3412);
      b.box(2.05, 0.8, 1.85, 0.16, 0.14, 3.2, 0x9a3412);
      return true;
    }

    case 'gs16kingedward': {
      // Deep glacial Cumberland Bay waters wrapping King Edward Point spit
      b.box(0, 0, 0, 11.4, 0.95, 9.8, 0x0f172a);
      b.box(0, 0.95, 0, 11.0, 0.14, 9.4, 0x0284c7, { opacity: 0.58 });
      // Snowy Mount Duse basalt backdrop spur on back-left framing King Edward Cove
      b.box(-3.65, 0.95, -3.45, 3.6, 2.75, 2.4, 0x334155);
      b.box(-3.75, 3.7, -3.55, 2.6, 0.95, 1.7, 0xf8fafc);
      // Snowy cobble coastal peninsula spit projecting diagonally across the bay
      b.box(-0.6, 0.95, -0.35, 8.4, 0.72, 5.6, 0x64748b);
      b.box(-0.7, 1.67, -0.4, 7.8, 0.3, 5.0, 0xf8fafc);
      // Modern British Antarctic Survey (BAS) bold crimson-and-white polar research laboratories!
      b.box(-2.0, 1.97, -1.15, 3.9, 1.65, 2.2, 0xdc2626);
      b.box(-2.0, 3.62, -1.15, 4.1, 0.32, 2.4, 0xf8fafc);
      for (const wx of [-3.1, -2.0, -0.9]) {
        b.box(wx, 2.55, -0.02, 0.58, 0.58, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.72 });
      }
      // Glowing white geodesic meteorological & satellite radar dome
      b.box(1.25, 1.97, -1.45, 1.4, 0.85, 1.4, 0x475569);
      b.box(1.25, 2.82, -1.45, 1.6, 1.15, 1.6, 0xf8fafc, { emissive: 0xe2e8f0, emissiveIntensity: 0.35 });
      b.box(1.25, 3.97, -1.45, 0.98, 0.45, 0.98, 0xffffff);
      // Historic 1925 Discovery House (cream timber walls & red roof) on front of spit
      b.box(-1.5, 1.97, 1.2, 2.7, 1.35, 1.6, 0xfef3c7);
      b.box(-1.5, 3.32, 1.2, 2.9, 0.42, 1.8, 0x991b1b);
      // Iconic tiny red British postbox by the jetty head
      b.box(0.65, 1.97, 1.35, 0.28, 0.65, 0.28, 0xdc2626);
      // Deep-water timber & steel science jetty projecting into King Edward Cove
      b.box(2.65, 1.25, 1.65, 3.6, 0.34, 1.4, 0x78350f);
      // Southern Ocean polar patrol vessel moored alongside the jetty!
      b.box(3.15, 1.02, 3.25, 3.5, 0.78, 1.2, 0xb91c1c);
      b.box(2.75, 1.8, 3.25, 1.6, 0.88, 0.98, 0xf8fafc);
      b.box(2.35, 2.68, 3.25, 0.26, 0.85, 0.26, 0x1e293b);
      return true;
    }

    case 'gs16drygalski': {
      // Deep icy cobalt-indigo waters of the narrow 11 km Drygalski Fjord canyon
      b.box(0, 0, 0.5, 11.0, 0.48, 9.6, 0x0c4a6e);
      b.box(0, 0.48, 0.8, 5.2, 0.14, 8.8, 0x0284c7, { opacity: 0.68 });
      // Soaring sheer dark Gondwana granite spires flanking left & right walls of the V-fjord!
      const granite = 0x1e293b;
      const slate = 0x334155;
      const snow = 0xf8fafc;
      // Left cathedral canyon wall
      b.box(-4.05, 0.48, -0.4, 3.1, 4.95, 8.2, granite);
      b.box(-4.25, 5.43, -1.1, 2.4, 2.25, 5.6, slate);
      b.box(-4.35, 7.68, -1.6, 1.35, 1.15, 2.8, snow);
      b.box(-3.2, 2.2, 2.1, 1.5, 2.8, 2.2, snow); // Hanging snowfield ledge
      // Right cathedral canyon wall
      b.box(4.05, 0.48, -0.4, 3.1, 4.65, 8.2, granite);
      b.box(4.2, 5.13, -1.4, 2.3, 2.35, 5.2, slate);
      b.box(4.3, 7.48, -1.9, 1.25, 1.25, 2.6, snow);
      b.box(3.2, 1.9, 1.7, 1.45, 2.4, 2.4, snow);
      // Towering electric-blue tidewater ice wall of Risting Glacier sealing the back of the fjord!
      b.box(0, 0.48, -3.15, 5.6, 3.95, 2.6, 0xe0f2fe);
      b.box(0, 4.43, -3.55, 5.4, 1.65, 1.8, snow);
      // Glowing vertical sapphire crevasse fissures across the calving glacier cliff
      for (const gx of [-1.85, -0.65, 0.55, 1.75]) {
        b.box(gx, 0.85, -1.82, 0.42, 3.35, 0.24, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.7 });
      }
      // Sculpted angular calved icebergs & brash ice floating out through the cobalt fjord!
      b.box(-0.95, 0.52, 0.35, 1.35, 0.85, 1.15, 0xe0f2fe);
      b.box(-0.95, 1.37, 0.35, 0.72, 0.45, 0.65, 0x7dd3fc);
      b.box(1.15, 0.52, 1.85, 1.15, 0.65, 0.95, snow);
      b.box(-0.35, 0.52, 3.35, 1.55, 0.42, 0.85, 0xbae6fd);
      return true;
    }

    case 'gs16larsenharbour': {
      // Sheltered crystalline turquoise side-fjord waters of Larsen Harbour
      b.box(0, 0, 1.2, 10.8, 0.45, 7.4, 0x0f766e);
      b.box(0, 0.45, 1.6, 6.6, 0.14, 6.2, 0x2dd4bf, { opacity: 0.65 });
      // Horseshoe amphitheater of steep dark basalt ridges & emerald rat-free tussock slopes!
      const basalt = 0x334155;
      const tussock = 0x15803d;
      const snow = 0xf8fafc;
      // Back amphitheater peaks
      b.box(0, 0.45, -3.2, 9.6, 3.4, 2.8, basalt);
      b.box(-2.4, 3.85, -3.5, 3.8, 2.1, 2.0, basalt);
      b.box(2.3, 3.85, -3.4, 3.6, 1.85, 2.0, basalt);
      b.box(-2.4, 5.95, -3.5, 2.2, 0.85, 1.3, snow);
      b.box(2.3, 5.7, -3.4, 2.1, 0.78, 1.3, snow);
      // Hanging glacier bowl descending into the back valley
      b.box(0, 2.2, -2.55, 2.9, 2.15, 1.7, 0xbae6fd);
      b.box(0, 4.35, -2.95, 2.1, 0.85, 1.2, snow);
      // Left & right steep emerald tussock-grass sanctuary slopes framing the cove
      b.box(-4.2, 0.45, 0.3, 2.4, 2.35, 5.8, basalt);
      b.box(-4.0, 2.8, 0.2, 2.0, 0.72, 5.2, tussock);
      b.box(4.2, 0.45, 0.3, 2.4, 2.15, 5.8, basalt);
      b.box(4.0, 2.6, 0.2, 2.0, 0.72, 5.2, tussock);
      // Sheltered snowy shingle flats at head of cove with basking Weddell seals!
      b.box(0, 0.45, -1.05, 5.8, 0.42, 2.2, 0x64748b);
      b.box(-0.6, 0.87, -1.15, 4.4, 0.22, 1.65, snow);
      for (const [sx, sz] of [[-1.55, -1.1], [0.25, -0.85], [1.45, -1.25]]) {
        b.box(sx, 1.09, sz, 0.92, 0.34, 0.42, 0x475569); // Weddell seal body
        b.box(sx + 0.45, 1.15, sz, 0.24, 0.24, 0.28, 0x64748b);
      }
      // Tiny calm tabular brash ice floes drifting in the protected cove
      b.box(-1.2, 0.56, 2.25, 1.1, 0.22, 0.85, 0xe0f2fe);
      b.box(1.5, 0.56, 3.1, 0.95, 0.2, 0.75, snow);
      return true;
    }

    case 'gs16cooperbay': {
      // Surging indigo Southern Ocean waves & foaming channel between Cooper Bay & Cooper Island
      b.box(0, 0, 0, 11.2, 0.45, 9.6, 0x1e3a8a);
      b.box(0, 0.45, 0, 10.8, 0.14, 9.2, 0x0284c7, { opacity: 0.65 });
      b.box(1.4, 0.54, 0.4, 1.65, 0.14, 7.6, 0xf8fafc, { opacity: 0.85 }); // Foaming surf channel
      // Steep volcanic headland of Cooper Bay on left, draped in vivid emerald tussock-grass ledges!
      b.box(-2.55, 0.45, -0.5, 5.6, 2.85, 6.8, 0x334155);
      b.box(-2.95, 3.3, -0.8, 4.4, 1.65, 5.4, 0x475569);
      b.box(-3.2, 4.95, -1.1, 3.0, 0.85, 3.8, 0xf8fafc); // Snow-dusted upper ridge
      // Terraced bright emerald tussock-grass amphitheater slopes
      b.box(-2.2, 1.95, 0.8, 4.2, 0.72, 3.4, 0x15803d);
      b.box(-2.5, 3.4, -0.4, 3.6, 0.65, 3.2, 0x16a34a);
      // Dense clusters of golden-crested Macaroni penguins crowding the tussock ledges!
      for (const [px, py, pz] of [
        [-3.4, 2.67, 1.4], [-2.5, 2.67, 1.6], [-1.6, 2.67, 1.3], [-0.8, 2.67, 1.8],
        [-3.1, 4.05, 0.2], [-2.1, 4.05, 0.4], [-1.3, 4.05, -0.2], [-2.6, 4.05, -1.0],
      ]) {
        b.box(px, py, pz, 0.34, 0.56, 0.3, 0x0f172a);
        b.box(px, py + 0.08, pz + 0.12, 0.24, 0.38, 0.12, 0xf8fafc);
        b.box(px, py + 0.56, pz, 0.36, 0.14, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 }); // Golden Macaroni crest!
      }
      // Offshore craggy Cooper Island basalt spire rising on right side of the channel!
      b.box(3.55, 0.45, 0.6, 3.2, 2.95, 4.6, 0x1e293b);
      b.box(3.65, 3.4, 0.5, 2.2, 1.35, 3.2, 0x15803d);
      b.box(3.65, 4.75, 0.4, 1.25, 0.75, 1.8, 0xe2e8f0);
      // Dark wave-carved sea cave at Cooper Island waterline
      b.box(2.05, 0.55, 0.7, 0.45, 1.25, 1.35, 0x020617);
      return true;
    }

    case 'gs16godthul': {
      // Horseshoe icy cove of Godthul ("Good Hollow") & dark pebble shore
      b.box(0, 0, 2.3, 11.0, 0.42, 4.6, 0x1e3a5f);
      b.box(0, 0.42, 2.4, 10.6, 0.14, 4.0, 0x38bdf8, { opacity: 0.58 });
      b.box(0, 0, -1.5, 11.0, 0.75, 5.2, 0x44403c); // Dark volcanic shingle shore
      // Sweeping green-and-snow tussock hillside amphitheater framing the back of Good Hollow
      b.box(-3.4, 0.75, -2.9, 4.2, 2.65, 2.6, 0x334155);
      b.box(-3.4, 3.4, -3.0, 3.6, 0.65, 2.1, 0x15803d);
      b.box(3.2, 0.75, -2.8, 4.4, 2.35, 2.6, 0x334155);
      b.box(3.2, 3.1, -2.9, 3.8, 0.62, 2.1, 0x16a34a);
      b.box(0, 0.75, -3.4, 3.6, 1.75, 1.8, 0xe2e8f0);
      // Giant sun-bleached ivory whalebone rib cage curving dramatically along the left beach!
      const bone = 0xfef3c7;
      const ivory = 0xf8fafc;
      b.box(-2.2, 0.75, 0.25, 3.6, 0.34, 0.42, bone); // Giant spine keel
      for (const rx of [-3.4, -2.6, -1.8, -1.0]) {
        b.box(rx, 0.95, 0.8, 0.24, 1.35, 0.24, ivory);
        b.box(rx, 2.15, 0.45, 0.24, 0.32, 0.95, bone); // Curving rib arch
        b.box(rx, 0.95, -0.25, 0.24, 1.15, 0.24, ivory);
      }
      // Century-old weathered Norwegian clinker wooden whaling skiffs resting on shore!
      b.box(2.15, 0.75, 0.35, 2.85, 0.65, 1.15, 0x78350f);
      b.box(2.15, 1.12, 0.35, 2.25, 0.34, 0.78, 0x92400e);
      b.box(2.65, 0.75, -1.15, 2.25, 0.55, 0.95, 0x573b26); // Second weathered dory hull
      // Rusted cylindrical iron whale-oil depot water tank on back edge
      b.box(0.45, 0.75, -1.65, 1.65, 1.55, 1.65, 0x9a3412);
      b.box(0.45, 2.3, -1.65, 1.75, 0.22, 1.75, 0x7c2d12);
      // Gentoo penguins waddling peacefully between the bones and boats
      for (const [gx, gz] of [[-0.2, 0.55], [0.4, 0.85], [-1.3, 1.4], [1.1, 1.25]]) {
        b.box(gx, 0.75, gz, 0.3, 0.52, 0.28, 0x0f172a);
        b.box(gx, 0.85, gz + 0.1, 0.22, 0.34, 0.12, 0xf8fafc);
        b.box(gx, 1.18, gz + 0.14, 0.14, 0.12, 0.14, 0xf97316); // Orange Gentoo beak
      }
      return true;
    }

    case 'gs16mountmichael': {
      // Stormy sub-Antarctic South Atlantic swells & drifting ice floes around Saunders Island
      b.box(0, 0, 0, 11.4, 0.45, 9.8, 0x0f172a);
      b.box(0, 0.45, 0, 11.0, 0.14, 9.4, 0x1d4ed8, { opacity: 0.6 });
      b.box(-4.2, 0.54, 3.2, 1.65, 0.28, 1.25, 0xe0f2fe); // Floating sea ice floe
      b.box(4.1, 0.54, -3.1, 1.45, 0.25, 1.15, 0xf8fafc);
      // Dramatic glacier-mantled black volcanic cone of Mount Michael (843 m)!
      const lavaRock = 0x1e293b;
      const ashRock = 0x334155;
      const glacier = 0xe2e8f0;
      const snow = 0xf8fafc;
      // Wide basalt & snow island base
      b.box(0, 0.45, 0, 7.6, 1.35, 7.2, lavaRock);
      b.box(0, 1.8, 0, 6.2, 1.35, 5.9, glacier);
      b.box(0, 3.15, 0, 4.9, 1.25, 4.7, ashRock);
      b.box(0, 4.4, 0, 3.8, 1.05, 3.7, snow);
      // Snow-rimmed hollow summit caldera walls framing the world-famous persistent lava lake!
      b.box(0, 5.45, -1.35, 3.2, 0.85, 0.65, snow);
      b.box(0, 5.45, 1.35, 3.2, 0.85, 0.65, glacier);
      b.box(-1.35, 5.45, 0, 0.65, 0.85, 2.2, snow);
      b.box(1.35, 5.45, 0, 0.65, 0.85, 2.2, lavaRock);
      // FIERCE GLOWING 1,000 °C PERSISTENT MOLTEN LAVA LAKE inside the snowy summit caldera!
      b.box(0, 5.25, 0, 2.15, 0.52, 2.15, 0xea580c, { emissive: 0xdc2626, emissiveIntensity: 1.15 });
      b.box(0, 5.72, 0, 1.35, 0.22, 1.35, 0xfef08a, { emissive: 0xf97316, emissiveIntensity: 1.35 });
      // Translucent orange-lit volcanic steam & ash plume rising into the polar sky!
      b.box(0.25, 6.45, -0.15, 1.45, 0.82, 1.35, 0xfdba74, { emissive: 0xea580c, emissiveIntensity: 0.45, opacity: 0.68 });
      b.box(0.85, 7.35, -0.35, 1.95, 0.78, 1.65, 0xcbd5e1, { opacity: 0.55 });
      // Steep dark basalt ribs cutting down through Mount Michael's white glacial armor
      b.box(-2.85, 1.8, 0.8, 0.85, 2.7, 0.95, lavaRock);
      b.box(2.75, 1.8, -0.9, 0.85, 2.7, 0.95, lavaRock);
      return true;
    }

    case 'gs16zavodovski': {
      // Churning icy Southern Ocean & white surf ring around black Zavodovski Island
      b.box(0, 0, 0, 11.2, 0.45, 9.6, 0x0f172a);
      b.box(0, 0.45, 0, 10.8, 0.14, 9.2, 0x0369a1, { opacity: 0.62 });
      b.box(0, 0.54, 0.2, 8.6, 0.12, 7.4, 0xf8fafc, { opacity: 0.78 }); // Breaking surf collar
      // Steaming charcoal-black basalt & ash stratovolcano (Mount Curry, 551 m)!
      const obsidian = 0x1c1917;
      const ash = 0x292524;
      const scoria = 0x44403c;
      b.box(0, 0.45, 0, 7.8, 1.35, 6.8, obsidian);
      b.box(-0.35, 1.8, -0.4, 5.4, 1.65, 4.8, ash);
      b.box(-0.45, 3.45, -0.5, 3.6, 1.45, 3.2, scoria);
      b.box(-0.5, 4.9, -0.55, 2.1, 0.95, 1.95, obsidian);
      // Glowing sulfur-yellow fumarole crusts & warm volcanic vent at Mount Curry's peak
      b.box(-0.5, 5.85, -0.55, 1.25, 0.28, 1.15, 0xfacc15, { emissive: 0xca8a04, emissiveIntensity: 0.8 });
      b.box(-1.65, 3.55, 0.85, 0.65, 0.25, 0.65, 0xfde047, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      // Billowing white-yellow volcanic vapor plume drifting over the summit
      b.box(-0.15, 6.3, -0.45, 1.55, 0.78, 1.45, 0xfef9c3, { opacity: 0.65 });
      b.box(0.85, 7.15, -0.25, 2.15, 0.85, 1.75, 0xe2e8f0, { opacity: 0.52 });
      // World's largest Chinstrap penguin megacolony (1.2M pairs!) packing the dark lava shelves!
      for (const [px, py, pz] of [
        [-2.8, 1.8, 1.8], [-2.0, 1.8, 2.2], [-1.2, 1.8, 2.4], [-0.4, 1.8, 2.3],
        [0.4, 1.8, 2.2], [1.2, 1.8, 2.0], [2.0, 1.8, 1.7], [2.7, 1.8, 1.3],
        [2.8, 1.8, 0.4], [2.7, 1.8, -0.5], [1.9, 3.45, 0.9], [1.2, 3.45, 1.2],
      ]) {
        b.box(px, py, pz, 0.34, 0.52, 0.3, 0x0f172a);
        b.box(px, py + 0.06, pz + 0.12, 0.26, 0.38, 0.12, 0xf8fafc); // Bright white Chinstrap breast & face
      }
      return true;
    }

    // ==========================================
    // 🇮🇴 BRITISH INDIAN OCEAN TERRITORY (086) — +8 Models
    // ==========================================
    case 'io16eastpoint': {
      // Calm aquamarine Diego Garcia lagoon shore & powdery white coral sand
      b.box(0, 0, 2.6, 11.4, 0.92, 4.2, 0x0284c7);
      b.box(0, 0.92, 2.7, 11.0, 0.16, 3.6, 0x22d3ee, { opacity: 0.75 });
      b.box(0, 0, -1.2, 11.4, 1.18, 5.8, 0xfef3c7);
      b.box(0, 1.18, -1.6, 9.8, 0.3, 4.6, 0x16a34a);
      // Historic whitewashed coral-limestone Plantation Manager's Veranda Manor!
      const coralWhite = 0xf8fafc;
      const coralStone = 0xe7e5e4;
      b.box(-1.35, 1.48, -1.2, 4.9, 2.25, 3.2, coralWhite);
      // Shaded colonial front veranda colonnade
      b.box(-1.35, 1.48, 0.75, 4.9, 0.36, 1.2, coralStone);
      for (const cx of [-3.4, -2.05, -0.65, 0.7]) {
        b.box(cx, 1.84, 1.15, 0.28, 1.85, 0.28, coralWhite);
      }
      // Warm shuttered plantation windows & pitched corrugated iron roof
      for (const wx of [-2.7, -1.35, 0.0]) {
        b.box(wx, 2.2, 0.44, 0.55, 0.78, 0.14, 0x78350f);
      }
      b.box(-1.35, 3.73, -0.65, 5.4, 0.44, 4.4, 0x991b1b);
      b.box(-1.35, 4.17, -0.95, 4.2, 0.44, 3.2, 0xb91c1c);
      b.box(-1.35, 4.61, -1.1, 2.7, 0.36, 2.0, 0x7f1d1d);
      // Historic red-brick copra-drying kiln & tall chimney stack on right!
      b.box(2.95, 1.48, -1.5, 2.3, 1.65, 2.2, 0x9a3412);
      b.box(3.45, 3.13, -1.75, 0.76, 2.75, 0.76, 0xb45309);
      b.box(3.45, 5.88, -1.75, 0.92, 0.24, 0.92, 0x44403c);
      // Historic coral-stone lagoon jetty extending into turquoise water
      b.box(-1.35, 0.92, 2.45, 1.65, 0.48, 2.65, coralStone);
      // Swaying Diego Garcia coconut palm grove framing the heritage settlement
      for (const [px, pz] of [[-4.4, 0.4], [-4.3, -2.8], [4.3, 0.6], [1.7, -3.1]]) {
        b.box(px, 1.48, pz, 0.28, 3.3, 0.28, 0x78350f);
        b.box(px, 4.7, pz, 1.85, 0.52, 1.85, 0x15803d);
        b.box(px, 5.2, pz, 1.15, 0.34, 1.15, 0x22c55e);
      }
      return true;
    }

    case 'io16eclipsepoint': {
      // Deep cobalt Diego Garcia entrance channel meeting luminous turquoise reef flats
      b.box(0, 0, 0, 11.4, 0.98, 9.8, 0x0c4a6e);
      b.box(-1.4, 0.98, -1.0, 8.0, 0.2, 7.0, 0x22d3ee, { opacity: 0.75 });
      // Sweeping white coral-sand headland of Eclipse Point on back-left
      b.box(-2.45, 0.98, -1.85, 5.8, 0.72, 4.8, 0xfef3c7);
      b.box(-2.85, 1.7, -2.15, 4.4, 0.42, 3.6, 0x16a34a);
      // Crisp red-and-white maritime atoll channel navigation beacon tower!
      b.box(-2.25, 2.12, -1.75, 1.95, 0.85, 1.95, 0xe2e8f0);
      b.box(-2.25, 2.97, -1.75, 1.4, 1.4, 1.4, 0xf8fafc);
      b.box(-2.25, 4.37, -1.75, 1.3, 1.2, 1.3, 0xdc2626);
      b.box(-2.25, 5.57, -1.75, 1.18, 1.2, 1.18, 0xf8fafc);
      b.box(-2.25, 6.77, -1.75, 1.5, 0.28, 1.5, 0x334155);
      b.box(-2.25, 7.05, -1.75, 0.88, 0.88, 0.88, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.05 });
      b.box(-2.25, 7.93, -1.75, 1.0, 0.42, 1.0, 0xdc2626);
      // Harbour master signal house beside the beacon
      b.box(-4.05, 2.12, -2.15, 1.65, 1.25, 1.85, 0xf1f5f9);
      b.box(-4.05, 3.37, -2.15, 1.8, 0.26, 2.0, 0x0284c7);
      // Long concrete deep-water coral pier stretching across aqua shallows into sapphire pass!
      b.box(1.15, 1.42, 1.25, 1.65, 0.38, 6.6, 0xcbd5e1);
      b.box(1.15, 1.8, 4.15, 2.65, 0.4, 1.45, 0x94a3b8);
      for (const pz of [-0.8, 0.8, 2.4, 3.9]) {
        b.box(0.65, 0.98, pz, 0.3, 0.48, 0.3, 0x475569);
        b.box(1.65, 0.98, pz, 0.3, 0.48, 0.3, 0x475569);
      }
      // White marine survey vessel moored off the pier + glowing green channel buoy
      b.box(3.35, 1.02, 2.15, 1.25, 0.65, 2.95, 0xf8fafc);
      b.box(3.35, 1.67, 1.85, 0.95, 0.72, 1.15, 0x0284c7);
      b.box(-1.65, 1.1, 3.35, 0.62, 0.95, 0.62, 0x16a34a, { emissive: 0x22c55e, emissiveIntensity: 0.7 });
      for (const [px, pz] of [[-4.1, -0.4], [-3.8, -3.4], [-0.8, -3.3]]) {
        b.box(px, 2.12, pz, 0.26, 2.55, 0.26, 0x78350f);
        b.box(px, 4.6, pz, 1.55, 0.45, 1.55, 0x15803d);
      }
      return true;
    }

    case 'io16ileboddam': {
      // Crystal aquamarine Salomon Atoll lagoon anchorage
      b.box(0, 0, 2.1, 11.4, 0.96, 5.4, 0x0891b2);
      b.box(0, 0.96, 2.2, 11.0, 0.16, 4.8, 0x22d3ee, { opacity: 0.78 });
      // Lush emerald-and-coral island shore of Île Boddam
      b.box(0, 0, -1.65, 11.4, 1.25, 5.0, 0xfef3c7);
      b.box(0, 1.25, -2.0, 10.2, 0.42, 4.0, 0x15803d);
      // Iconic vine-draped ruined white coral-block chapel facade & arched doorway!
      const coralWall = 0xf1f5f9;
      const agedCoral = 0xd6d3d1;
      b.box(-1.25, 1.67, -1.65, 4.4, 2.55, 0.62, coralWall);
      b.box(-1.25, 4.22, -1.65, 2.9, 1.0, 0.56, agedCoral);
      b.box(-1.25, 5.22, -1.65, 1.4, 0.68, 0.5, coralWall);
      b.box(-1.25, 1.67, -1.65, 1.3, 1.85, 0.72, 0x14532d);
      // Ruined roofless side & apse nave walls with tropical foliage pouring inside
      b.box(-3.2, 1.67, -2.85, 0.58, 2.15, 2.6, agedCoral);
      b.box(0.7, 1.67, -2.85, 0.58, 1.95, 2.6, coralWall);
      b.box(-1.25, 1.67, -3.95, 4.2, 1.75, 0.52, agedCoral);
      // Cascading emerald banyan vines & moss draping right over the coral-stone gable!
      b.box(-2.45, 3.25, -1.28, 0.9, 1.5, 0.28, 0x16a34a);
      b.box(-0.15, 2.85, -1.28, 0.8, 1.7, 0.28, 0x22c55e);
      b.box(-1.25, 4.5, -1.3, 1.15, 0.58, 0.26, 0x15803d);
      // Historic hand-laid coral-stone village well & lagoon boat jetty extending into turquoise water
      b.box(3.55, 1.67, -1.35, 1.25, 0.85, 1.25, 0xe7e5e4);
      b.box(2.35, 0.96, 1.65, 1.75, 0.78, 4.6, 0xe7e5e4);
      b.box(2.35, 1.74, 1.65, 1.55, 0.18, 4.4, 0xf8fafc);
      // White cruising sailboat anchored peacefully off the jetty
      b.box(-2.1, 1.08, 2.65, 2.25, 0.48, 0.9, 0xf8fafc);
      b.box(-2.1, 1.56, 2.65, 0.14, 2.4, 0.14, 0x64748b);
      b.box(-1.55, 1.95, 2.65, 1.1, 1.7, 0.14, 0xffffff);
      // Towering island palms
      for (const [px, pz] of [[-4.2, -1.4], [4.1, -2.4], [-3.8, -3.4], [2.2, -3.2]]) {
        b.box(px, 1.67, pz, 0.28, 3.4, 0.28, 0x78350f);
        b.box(px, 5.0, pz, 1.85, 0.52, 1.85, 0x15803d);
      }
      return true;
    }

    case 'io16iletakamaka': {
      // Luminous aqua Salomon Atoll reef shallows & deeper sapphire edge
      b.box(0, 0, 0, 11.4, 0.95, 9.8, 0x0284c7);
      b.box(0, 0.95, 0.2, 10.6, 0.18, 8.8, 0x22d3ee, { opacity: 0.78 });
      // Graceful curved blindingly white coral-sand cay of Île Takamaka!
      b.box(-0.95, 0.95, -0.85, 7.8, 0.65, 5.4, 0xf8fafc);
      b.box(-1.25, 1.6, -1.05, 6.4, 0.35, 4.1, 0xfef3c7);
      // Cathedral-like giant ancient Calophyllum takamaka hardwood trees overhanging the white beach!
      const bark = 0x573b26;
      const canopyDeep = 0x14532d;
      const canopyMid = 0x15803d;
      const canopyBright = 0x22c55e;
      b.box(-1.75, 1.95, -1.15, 0.82, 2.55, 0.82, bark);
      b.box(-0.95, 3.58, -0.45, 0.6, 0.65, 0.6, bark);
      b.box(-1.25, 4.18, -0.85, 5.0, 1.45, 4.2, canopyDeep);
      b.box(-1.05, 5.63, -0.75, 3.8, 1.0, 3.2, canopyMid);
      b.box(-1.35, 6.63, -0.95, 2.2, 0.6, 2.0, canopyBright);
      // Second giant takamaka grove tree on left flank
      b.box(-3.65, 1.95, -1.55, 0.64, 2.2, 0.64, bark);
      b.box(-3.55, 4.0, -1.5, 2.9, 1.2, 2.7, canopyMid);
      b.box(-3.55, 5.2, -1.5, 1.9, 0.65, 1.8, canopyBright);
      // Kaleidoscopic glowing coral bommies visible right beneath the crystal aqua water!
      for (const [cx, cz, col] of [[2.85, 1.95, 0xf472b6], [3.65, 0.65, 0xfb923c], [1.45, 2.85, 0xc084fc], [-0.45, 3.15, 0xfacc15], [3.15, -1.85, 0xf43f5e]]) {
        b.box(cx, 0.98, cz, 1.05, 0.55, 0.95, col, { emissive: col, emissiveIntensity: 0.35 });
        b.box(cx, 1.53, cz, 0.58, 0.26, 0.52, 0xfef3c7);
      }
      // Iconic giant orange-blue coconut crab (Birgus latro) accent on the coral sand
      b.box(1.15, 1.6, -0.45, 0.55, 0.3, 0.48, 0xea580c);
      b.box(1.45, 1.65, -0.22, 0.24, 0.18, 0.24, 0x2563eb);
      return true;
    }

    case 'io16ileducoin': {
      // Luminous Peros Banhos lagoon & sturdy hand-laid coral-masonry sea-wall quay!
      b.box(0, 0, 2.4, 11.4, 0.95, 4.6, 0x0284c7);
      b.box(0, 0.95, 2.5, 11.0, 0.16, 4.0, 0x22d3ee, { opacity: 0.76 });
      // Hand-fitted coral-block sea quay wall running along the waterfront
      b.box(0, 0.95, 0.15, 10.0, 0.95, 1.25, 0xe7e5e4);
      b.box(0, 1.9, 0.15, 10.2, 0.2, 1.35, 0xf8fafc);
      b.box(0, 0.95, 0.88, 2.3, 0.52, 0.6, 0xd6d3d1);
      // Lush island settlement ground behind the quay
      b.box(0, 0, -2.05, 11.4, 1.8, 4.8, 0x16a34a);
      // Arched whitewashed colonial copra storehouses emerging through tropical breadfruit foliage
      const stone = 0xf1f5f9;
      b.box(-2.15, 1.8, -1.95, 4.5, 2.15, 2.65, stone);
      b.box(-2.15, 3.95, -1.95, 4.7, 0.4, 2.85, 0x92400e);
      for (const ax of [-3.35, -2.15, -0.95]) {
        b.box(ax, 1.8, -0.58, 0.78, 1.4, 0.18, 0x334155);
      }
      // Secondary historic schoolhouse ruin on right
      b.box(2.55, 1.8, -2.1, 2.9, 1.75, 2.3, 0xe7e5e4);
      b.box(2.55, 3.55, -2.1, 3.05, 0.28, 2.45, 0x15803d);
      // Rusted narrow-gauge copra rail track & iron cart leading onto the coral quay!
      b.box(0.55, 2.1, -0.45, 0.14, 0.1, 2.6, 0x7c2d12);
      b.box(1.15, 2.1, -0.45, 0.14, 0.1, 2.6, 0x7c2d12);
      b.box(0.85, 2.2, 0.15, 0.84, 0.54, 0.94, 0x9a3412);
      // Giant glossy breadfruit & coconut palms framing Île du Coin
      for (const [px, pz] of [[-4.5, -1.2], [4.4, -1.4], [-0.4, -3.5], [3.9, -3.3]]) {
        b.box(px, 1.8, pz, 0.3, 3.25, 0.3, 0x78350f);
        b.box(px, 4.95, pz, 1.85, 0.55, 1.85, 0x15803d);
      }
      return true;
    }

    case 'io16moresby': {
      // Dramatic deep sapphire Indian Ocean pass cutting between twin bright reef spits!
      b.box(0, 0, 0, 11.4, 0.98, 9.8, 0x0c4a6e);
      b.box(0, 0.98, 0, 3.8, 0.16, 9.4, 0x0369a1, { opacity: 0.72 });
      // Left reef shelf & palm-fringed Moresby Island white sandbar
      b.box(-3.65, 0.98, -0.4, 4.0, 0.45, 7.8, 0x22d3ee, { opacity: 0.78 });
      b.box(-3.95, 1.43, -0.6, 3.0, 0.52, 6.4, 0xf8fafc);
      b.box(-4.15, 1.95, -0.8, 2.2, 0.42, 5.0, 0x16a34a);
      // Right sister sandbar & glowing turquoise reef terrace
      b.box(3.65, 0.98, 0.5, 4.0, 0.45, 7.6, 0x22d3ee, { opacity: 0.78 });
      b.box(3.95, 1.43, 0.7, 2.7, 0.48, 5.6, 0xfef3c7);
      b.box(4.15, 1.91, 0.9, 1.8, 0.38, 3.8, 0x15803d);
      // Vibrant submerged staghorn coral terraces lining both walls of the deep pass!
      for (const [cx, cz, col] of [
        [-2.05, -2.4, 0xf472b6], [-1.95, -0.4, 0xfb923c], [-2.1, 1.8, 0xc084fc],
        [2.05, -1.6, 0xfacc15], [1.95, 0.8, 0xf43f5e], [2.1, 2.7, 0x34d399],
      ]) {
        b.box(cx, 1.0, cz, 1.05, 0.62, 1.05, col, { emissive: col, emissiveIntensity: 0.38 });
      }
      // Two graceful dark reef manta ray silhouettes gliding through the crystal sapphire channel!
      for (const [mx, my, mz] of [[0.0, 1.15, -1.2], [0.35, 1.15, 2.1]]) {
        b.box(mx, my, mz, 1.75, 0.14, 0.72, 0x0f172a);
        b.box(mx, my, mz, 0.9, 0.18, 1.2, 0x1e293b);
        b.box(mx, my, mz - 0.88, 0.14, 0.12, 0.78, 0x334155);
      }
      // Graceful coconut palms crowning both Moresby sandbars
      for (const [px, pz] of [[-4.2, -2.2], [-4.0, 0.6], [-4.1, -0.8], [4.2, 0.2], [4.1, 2.0]]) {
        b.box(px, 2.3, pz, 0.28, 2.9, 0.28, 0x78350f);
        b.box(px, 5.1, pz, 1.7, 0.5, 1.7, 0x22c55e);
      }
      return true;
    }

    case 'io16dangerisland': {
      // Wild indigo deep-ocean edge of Great Chagos Bank & booming white circular surf ring!
      b.box(0, 0, 0, 11.4, 0.98, 9.8, 0x0c4a6e);
      b.box(0, 0.98, 0, 9.8, 0.26, 8.2, 0x06b6d4, { opacity: 0.76 });
      // Continuous foaming white ocean breakers ringing the reef edge!
      b.box(0, 1.15, 3.9, 8.9, 0.26, 0.58, 0xf8fafc, { opacity: 0.9 });
      b.box(0, 1.15, -3.9, 8.9, 0.26, 0.58, 0xf8fafc, { opacity: 0.9 });
      b.box(-4.7, 1.15, 0, 0.58, 0.26, 7.3, 0xf8fafc, { opacity: 0.9 });
      b.box(4.7, 1.15, 0, 0.58, 0.26, 7.3, 0xf8fafc, { opacity: 0.9 });
      // Elongated untouched white coral-sand cay of Danger Island
      b.box(0, 1.15, 0, 6.8, 0.68, 4.5, 0xfef3c7);
      b.box(0, 1.83, 0, 5.5, 0.42, 3.3, 0x15803d);
      // Dense untouched native Pisonia coastal woodland crown!
      b.box(-1.35, 2.25, -0.25, 2.8, 2.05, 2.6, 0x166534);
      b.box(1.15, 2.25, 0.15, 2.7, 1.85, 2.4, 0x15803d);
      b.box(-0.1, 3.45, -0.1, 4.0, 1.15, 2.5, 0x22c55e);
      b.box(-1.2, 4.55, -0.2, 2.1, 0.68, 1.6, 0x4ade80);
      // Wheeling white red-footed boobies & terns soaring overhead
      for (const [bx, by, bz] of [[-1.8, 5.6, 0.8], [0.4, 6.0, -0.6], [2.1, 5.4, 0.9], [-0.5, 5.8, 1.6]]) {
        b.box(bx, by, bz, 0.88, 0.12, 0.24, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.35 });
        b.box(bx, by, bz, 0.24, 0.18, 0.45, 0xf8fafc);
      }
      // Nesting hawksbill sea turtle on the sunny front beach
      b.box(1.45, 1.83, 1.65, 0.58, 0.22, 0.46, 0x78350f);
      b.box(1.85, 1.83, 1.65, 0.2, 0.16, 0.2, 0x92400e);
      return true;
    }

    case 'io16ilelubine': {
      // Dazzling shallow cyan-and-white tidal sandflats of Egmont Atoll!
      b.box(0, 0, 0, 11.4, 0.96, 9.8, 0x06b6d4);
      b.box(0, 0.96, 0, 10.6, 0.18, 8.8, 0x67e8f9, { opacity: 0.78 });
      // Exposed pure-white low-tide sandbar ribbons glowing through the lagoon
      b.box(0, 1.06, 2.55, 7.6, 0.18, 1.35, 0xf8fafc);
      b.box(0, 1.06, -2.65, 7.0, 0.18, 1.25, 0xfef3c7);
      // Left palm islet (Île Lubine)
      b.box(-3.75, 0.96, -0.1, 3.4, 0.82, 4.6, 0xfef3c7);
      b.box(-3.85, 1.78, -0.1, 2.6, 0.45, 3.6, 0x16a34a);
      // Right palm islet (Île Sudest)
      b.box(3.75, 0.96, 0.1, 3.4, 0.82, 4.6, 0xfef3c7);
      b.box(3.85, 1.78, 0.1, 2.6, 0.45, 3.6, 0x16a34a);
      // Historic hand-laid whitewashed coral-stone causeway bridge linking both islets across the lagoon!
      b.box(0, 0.96, 0, 5.0, 0.78, 1.5, 0xe7e5e4);
      b.box(0, 1.74, 0, 5.0, 0.24, 1.6, 0xf8fafc);
      b.box(0, 1.0, 0, 1.15, 0.48, 1.62, 0x0891b2);
      for (const cx of [-1.8, -0.9, 0.9, 1.8]) {
        b.box(cx, 1.98, 0.62, 0.34, 0.36, 0.26, 0xd6d3d1);
        b.box(cx, 1.98, -0.62, 0.34, 0.36, 0.26, 0xd6d3d1);
      }
      // Graceful coconut palms crowning both Île Lubine and Île Sudest
      for (const [px, pz] of [[-4.1, -1.0], [-3.6, 0.85], [-4.2, 0.1], [4.1, 1.0], [3.6, -0.85], [4.2, -0.1]]) {
        b.box(px, 2.2, pz, 0.28, 3.0, 0.28, 0x78350f);
        b.box(px, 5.1, pz, 1.7, 0.5, 1.7, 0x15803d);
        b.box(px, 5.55, pz, 1.0, 0.34, 1.0, 0x22c55e);
      }
      // Green sea turtle silhouette gliding across the shallow lagoon flats
      b.box(-0.3, 1.16, 1.55, 0.68, 0.18, 0.54, 0x14532d);
      return true;
    }

    // ==========================================
    // 🇹🇫 FRENCH SOUTHERN & ANTARCTIC LANDS (260) — +8 Models
    // ==========================================
    case 'tf16cookicecap': {
      // Dark volcanic Kerguelen highland basin & luminous turquoise proglacial Ampère lake in front
      b.box(0, 0, 2.2, 11.2, 0.45, 4.8, 0x0e7490);
      b.box(0, 0.45, 2.3, 10.2, 0.16, 4.1, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -1.7, 11.2, 0.95, 5.2, 0x334155);
      // Flanking dark Kerguelen basalt valley walls enclosing the Cook Ice Cap glacier tongue
      b.box(-4.2, 0.95, -1.2, 2.6, 3.25, 5.8, 0x1e293b);
      b.box(4.2, 0.95, -1.2, 2.6, 3.05, 5.8, 0x1e293b);
      b.box(-4.2, 4.2, -1.8, 1.9, 0.85, 3.6, 0x15803d); // Mossy sub-Antarctic nunatak ledge
      // Colossal gleaming white-and-cyan domed highland plateau of Cook Ice Cap (1,049 m)!
      const snow = 0xf8fafc;
      const glacier = 0xe0f2fe;
      const crevasse = 0x0284c7;
      b.box(0, 0.95, -2.55, 6.4, 2.45, 3.6, glacier);
      b.box(0, 3.4, -2.75, 5.8, 1.65, 3.1, snow);
      b.box(0, 5.05, -2.95, 4.2, 1.05, 2.3, snow); // Smooth iconic ice-cap dome summit
      // Cascading stepped tongue of Ampère Glacier descending straight into the turquoise lake!
      b.box(0, 0.95, -0.35, 4.8, 1.75, 2.1, glacier);
      b.box(0, 0.65, 0.95, 3.8, 1.15, 1.45, 0xbae6fd);
      // Glowing electric-blue glacial crevasse ribbons across the icefall
      for (const gz of [-1.45, -0.45, 0.55]) {
        b.box(0, 2.35 - (gz + 1.45) * 0.45, gz, 3.8, 0.28, 0.32, crevasse, { emissive: 0x0ea5e9, emissiveIntensity: 0.72 });
      }
      // Sculpted blue-white calved icebergs drifting across the turquoise proglacial lake
      b.box(-1.65, 0.54, 2.65, 1.25, 0.65, 1.05, snow);
      b.box(1.55, 0.54, 3.15, 1.45, 0.52, 0.95, 0xbae6fd);
      b.box(0.1, 0.54, 3.75, 0.88, 0.38, 0.78, snow);
      return true;
    }

    case 'tf16jeannedarc': {
      // Calm slate-blue Passe Royale fjord & mossy green sub-Antarctic shoreline of Kerguelen
      b.box(0, 0, 2.5, 11.4, 0.95, 4.6, 0x1e3a5f);
      b.box(0, 0.95, 2.6, 11.0, 0.14, 4.0, 0x38bdf8, { opacity: 0.55 });
      b.box(0, 0, -1.6, 11.4, 1.35, 5.4, 0x365314);
      b.box(0, 1.35, -1.8, 10.6, 0.28, 4.7, 0x4d7c0f);
      // Dark snow-dusted sub-Antarctic Kerguelen hillside rising behind the heritage station
      b.box(-1.8, 1.63, -3.55, 6.8, 2.15, 1.65, 0x334155);
      b.box(-1.9, 3.78, -3.65, 5.4, 0.52, 1.25, 0xe2e8f0);
      // Iconic restored 1908 Franco-Norwegian whaling dormitories with crisp white walls & BRIGHT RED ROOFS!
      const timberWall = 0xf1f5f9;
      const crimsonRoof = 0xdc2626;
      const darkRoof = 0x991b1b;
      b.box(-2.35, 1.63, -1.35, 4.4, 1.75, 2.35, timberWall);
      b.box(-2.35, 3.38, -1.35, 4.65, 0.45, 2.55, crimsonRoof);
      b.box(-2.35, 3.83, -1.35, 3.7, 0.42, 1.75, darkRoof);
      b.box(-2.35, 4.25, -1.35, 2.6, 0.34, 0.95, crimsonRoof);
      for (const wx of [-3.55, -2.35, -1.15]) {
        b.box(wx, 2.18, -0.14, 0.52, 0.62, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Secondary manager's cottage behind right
      b.box(1.45, 1.63, -2.35, 2.7, 1.5, 1.9, 0xe2e8f0);
      b.box(1.45, 3.13, -2.35, 2.9, 0.46, 2.1, crimsonRoof);
      // Row of giant weathered black-iron whale-blubber steam digesters & tall factory smokestack on right!
      for (const bx of [2.45, 3.45]) {
        b.box(bx, 1.63, -0.45, 0.9, 2.25, 0.9, 0x292524);
        b.box(bx, 3.88, -0.45, 0.98, 0.22, 0.98, 0x7c2d12);
      }
      b.box(4.25, 1.63, -1.65, 0.72, 4.7, 0.72, 0x1e293b);
      // Hand-built stone wharf pier extending into the calm Kerguelen channel
      b.box(-0.15, 0.95, 1.95, 1.95, 0.78, 3.7, 0x78716c);
      b.box(-0.15, 1.73, 1.95, 1.75, 0.18, 3.5, 0xa8a29e);
      return true;
    }

    case 'tf16rallier': {
      // Wild dark volcanic scree plain & braided silver-cyan glacial meltwater stream
      b.box(0, 0, 0, 11.2, 0.55, 9.6, 0x292524);
      b.box(-1.2, 0.55, 1.65, 2.6, 0.14, 5.2, 0x06b6d4, { opacity: 0.78 });
      b.box(0.8, 0.55, 2.25, 1.45, 0.14, 4.2, 0x38bdf8, { opacity: 0.72 });
      // Glistening blue-white glacier tongue descending on the left side of the peninsula!
      b.box(-3.15, 0.55, -1.55, 4.2, 2.55, 5.2, 0xe0f2fe);
      b.box(-3.45, 3.1, -2.15, 3.2, 1.65, 3.6, 0xf8fafc);
      b.box(-2.45, 1.35, 0.25, 2.4, 0.95, 1.8, 0x7dd3fc);
      b.box(-1.85, 1.1, 1.15, 1.45, 0.32, 0.55, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.6 });
      // Jagged volcanic basalt ridge on right studded with ACTIVE STEAMING SULFUR FUMAROLES!
      const basalt = 0x1c1917;
      const volcanicRed = 0x7c2d12;
      b.box(2.75, 0.55, -1.35, 4.6, 2.45, 5.4, basalt);
      b.box(2.95, 3.0, -1.65, 3.4, 1.85, 3.8, volcanicRed);
      b.box(3.15, 4.85, -1.95, 2.1, 1.15, 2.2, basalt);
      // Glowing bright sulfur-yellow geothermal vents hissing hot vapor plumes!
      const vents: [number, number, number][] = [
        [2.15, 3.05, 0.15],
        [3.35, 4.85, -0.85],
        [1.45, 1.65, 1.15],
      ];
      for (const [vx, vy, vz] of vents) {
        b.box(vx, vy, vz, 0.92, 0.36, 0.92, 0xfacc15, { emissive: 0xca8a04, emissiveIntensity: 0.85 });
        b.box(vx, vy + 0.36, vz, 0.45, 0.22, 0.45, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
        // Rising translucent hot geothermal steam plumes drifting upward!
        b.box(vx + 0.15, vy + 0.85, vz, 0.85, 0.72, 0.82, 0xf8fafc, { opacity: 0.68 });
        b.box(vx + 0.55, vy + 1.65, vz - 0.15, 1.25, 0.68, 1.15, 0xe2e8f0, { opacity: 0.52 });
      }
      // Resilient mossy sub-Antarctic cushions & Kerguelen cabbage tufts
      for (const [mx, mz] of [[-0.2, -1.8], [0.4, 0.4], [-3.8, 2.8]]) {
        b.box(mx, 0.55, mz, 1.15, 0.38, 1.05, 0x15803d);
      }
      return true;
    }

    case 'tf16notredame': {
      // Stormy Gulf of Morbihan waters & dark windswept basalt coastal bluff of Port-aux-Français
      b.box(0, 0, 2.4, 11.0, 0.45, 4.6, 0x0f172a);
      b.box(0, 0.45, 2.5, 10.6, 0.14, 4.0, 0x0284c7, { opacity: 0.6 });
      // Elevated dark basalt promontory & emerald windswept headland lawn
      b.box(0, 0, -1.25, 10.6, 1.55, 5.6, 0x334155);
      b.box(0, 1.55, -1.25, 9.6, 0.35, 4.8, 0x3f6212);
      b.box(0, 1.9, -1.05, 7.6, 0.25, 3.8, 0x94a3b8); // Concrete sanctuary terrace
      // Iconic 1961 whitewashed modernist concrete Chapelle Notre-Dame-des-Vents!
      const white = 0xf8fafc;
      const slateRoof = 0x1e293b;
      b.box(-0.65, 2.15, -1.15, 5.2, 2.35, 3.1, white);
      // Sweeping storm-proof sloped modernist slate roof rising toward the prow-shaped bell tower
      b.box(-0.65, 4.5, -1.15, 5.5, 0.42, 3.35, slateRoof);
      b.box(-0.25, 4.92, -1.15, 4.4, 0.36, 3.1, 0x334155);
      // Warm luminous abstract stained-glass nave windows glowing against the sub-Antarctic dusk!
      for (const wx of [-2.4, -1.2, 0.0, 1.2]) {
        b.box(wx, 2.85, 0.44, 0.55, 1.25, 0.14, 0x38bdf8, { emissive: 0x2563eb, emissiveIntensity: 0.85 });
        b.box(wx, 3.45, 0.44, 0.55, 0.45, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      // Soaring ship-prow modernist openwork concrete bell tower on right flank!
      b.box(2.35, 2.15, -1.15, 1.65, 5.45, 1.65, white);
      // Glowing cobalt-and-gold stained-glass lantern core inside the belfry
      b.box(2.35, 4.45, -1.15, 1.15, 2.45, 1.72, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      b.box(2.35, 7.6, -1.15, 1.85, 0.32, 1.85, slateRoof);
      // Tall white marine cross crowning the southernmost French church on Earth!
      b.box(2.35, 7.92, -1.15, 0.24, 1.45, 0.24, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.45 });
      b.box(2.35, 8.75, -1.15, 0.92, 0.22, 0.24, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.45 });
      // Stone steps descending the bluff toward the Gulf of Morbihan
      b.box(-0.65, 1.45, 1.15, 1.65, 0.45, 0.85, 0xcbd5e1);
      b.box(-0.65, 0.95, 1.65, 1.65, 0.45, 0.85, 0x94a3b8);
      return true;
    }

    case 'tf16alfredfaure': {
      // Surging sub-Antarctic Baie du Marin waters at bottom right
      b.box(0, 0, 2.5, 11.2, 0.45, 4.4, 0x0f172a);
      b.box(0, 0.45, 2.6, 10.8, 0.14, 3.8, 0x0369a1, { opacity: 0.65 });
      b.box(2.2, 0.54, 1.1, 3.6, 0.14, 0.65, 0xf8fafc, { opacity: 0.85 }); // Breaking rocky cove foam
      // Steep 143 m emerald-topped basalt plateau of Île de la Possession!
      b.box(-0.85, 0.45, -1.55, 9.2, 2.75, 5.4, 0x334155);
      b.box(-0.85, 3.2, -1.55, 8.8, 0.45, 5.0, 0x15803d); // Emerald coastal plateau turf
      // Iconic bright safety-orange & snow-white French modular polar labs of Base Alfred-Faure!
      const orange = 0xf97316;
      const white = 0xf8fafc;
      b.box(-2.45, 3.65, -1.85, 3.6, 1.45, 1.95, orange);
      b.box(-2.45, 5.1, -1.85, 3.75, 0.28, 2.1, white);
      b.box(-1.65, 3.65, -0.05, 2.8, 1.25, 1.45, white);
      b.box(-1.65, 4.9, -0.05, 2.95, 0.25, 1.6, orange);
      for (const wx of [-3.4, -2.4, -1.4]) {
        b.box(wx, 4.15, -0.84, 0.48, 0.52, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.72 });
      }
      // Twin gleaming white geodesic satellite radomes & red-white communications mast!
      for (const [rx, rz, sz] of [[1.35, -2.25, 1.45], [2.75, -1.45, 1.15]]) {
        b.box(rx, 3.65, rz, sz * 0.85, 0.55, sz * 0.85, 0x475569);
        b.box(rx, 4.2, rz, sz, sz * 0.85, sz, 0xffffff, { emissive: 0xe2e8f0, emissiveIntensity: 0.35 });
        b.box(rx, 4.2 + sz * 0.85, rz, sz * 0.62, 0.35, sz * 0.62, 0xf8fafc);
      }
      b.box(-4.25, 3.65, -2.65, 0.24, 3.45, 0.24, 0xdc2626); // Red telemetry mast
      b.box(-4.25, 7.1, -2.65, 0.32, 0.32, 0.32, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 1.0 });
      // Steep diagonal Baie du Marin supply funicular track descending the cliff to the landing dock!
      for (let i = 0; i < 5; i++) {
        b.box(1.95 + i * 0.42, 3.25 - i * 0.62, 0.75 + i * 0.48, 0.82, 0.26, 0.68, 0x94a3b8);
      }
      b.box(2.75, 2.25, 1.65, 0.88, 0.62, 0.88, 0xea580c); // Orange supply cable car on incline!
      b.box(3.85, 0.55, 2.85, 1.85, 0.45, 1.45, 0x64748b); // Rocky boat landing quay
      return true;
    }

    case 'tf16baieamericaine': {
      // Surging indigo sub-Antarctic surf & sweeping dark volcanic shingle bay
      b.box(0, 0, 2.4, 11.2, 0.42, 4.6, 0x0c4a6e);
      b.box(0, 0.42, 2.5, 10.8, 0.14, 4.0, 0x38bdf8, { opacity: 0.65 });
      b.box(0, 0.52, 0.55, 9.8, 0.14, 0.55, 0xf8fafc, { opacity: 0.88 });
      // Black volcanic shingle beach & wide emerald U-shaped glacial valley floor
      b.box(0, 0, -1.65, 11.2, 0.78, 5.2, 0x292524);
      b.box(0, 0.78, -2.15, 10.4, 0.28, 3.8, 0x15803d);
      // Towering tiered green-and-basalt U-shaped glacial amphitheater cliffs flanking the valley!
      b.box(-4.05, 0.78, -2.0, 2.8, 3.55, 4.8, 0x334155);
      b.box(-4.05, 4.33, -2.2, 2.4, 0.65, 4.1, 0x16a34a);
      b.box(4.05, 0.78, -2.0, 2.8, 3.25, 4.8, 0x334155);
      b.box(4.05, 4.03, -2.2, 2.4, 0.65, 4.1, 0x16a34a);
      b.box(0, 0.78, -3.75, 5.6, 2.35, 1.6, 0x475569);
      b.box(0, 3.13, -3.85, 4.4, 0.65, 1.2, 0xf8fafc); // Snow-dusted high valley saddle
      // Winding silver-cyan glacial river curving down the U-valley into the ocean!
      b.box(-0.35, 0.86, -2.15, 1.25, 0.26, 2.2, 0x7dd3fc);
      b.box(0.25, 0.82, -0.35, 1.55, 0.18, 1.85, 0x38bdf8);
      // Historic 19th-century American sealer cast-iron try-pots half-embedded in coastal turf!
      for (const [tx, tz] of [[-1.85, -0.25], [-1.05, 0.15]]) {
        b.box(tx, 0.78, tz, 0.78, 0.62, 0.78, 0x1e293b);
        b.box(tx, 1.32, tz, 0.56, 0.16, 0.56, 0x7c2d12);
      }
      // Iconic bright red-and-white TAAF scientific wooden field refuge hut overlooking the bay!
      b.box(2.15, 1.06, -1.15, 1.95, 1.25, 1.55, 0xf8fafc);
      b.box(2.15, 2.31, -1.15, 2.15, 0.42, 1.75, 0xdc2626);
      b.box(2.15, 1.55, -0.34, 0.52, 0.48, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Lounging southern elephant seals on the dark volcanic shingle shore
      for (const [ex, ez] of [[-2.4, 0.95], [1.4, 0.85]]) {
        b.box(ex, 0.78, ez, 1.05, 0.42, 0.48, 0x57534e);
      }
      return true;
    }

    case 'tf16martinvivies': {
      // Churning Indian Ocean swells breaking against Amsterdam Island's craggy dark lava coast!
      b.box(0, 0, 2.2, 11.2, 0.45, 5.0, 0x0c4a6e);
      b.box(0, 0.45, 2.3, 10.8, 0.14, 4.4, 0x0284c7, { opacity: 0.65 });
      b.box(0, 0.54, 0.45, 10.2, 0.16, 0.72, 0xf8fafc, { opacity: 0.88 });
      // Craggy volcanic coastal basalt terrace of Base Martin-de-Viviès
      b.box(0, 0.45, -1.65, 10.6, 1.85, 4.8, 0x292524);
      b.box(0, 2.3, -1.75, 9.8, 0.35, 4.3, 0x15803d);
      // Crisp white-and-blue TAAF scientific observatory buildings!
      b.box(-0.75, 2.65, -1.95, 4.4, 1.45, 2.15, 0xf8fafc);
      b.box(-0.75, 4.1, -1.95, 4.6, 0.32, 2.35, 0x0284c7); // Signature French blue roof
      for (const wx of [-2.15, -0.75, 0.65]) {
        b.box(wx, 3.15, -0.84, 0.58, 0.55, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Slender Pointe Bénédicte Global Atmosphere Watch CO₂ monitoring tower on left!
      b.box(-3.65, 2.65, -1.45, 1.25, 0.75, 1.25, 0x94a3b8);
      b.box(-3.65, 3.4, -1.45, 0.36, 4.45, 0.36, 0xf8fafc);
      b.box(-3.65, 5.4, -1.45, 1.15, 0.22, 1.15, 0x0284c7);
      b.box(-3.65, 7.85, -1.45, 0.42, 0.45, 0.42, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 1.0 });
      // Iconic crimson cliffside landing crane at Cale de la Barraque swinging supplies over the sea!
      b.box(2.95, 2.65, -0.35, 1.15, 0.85, 1.15, 0x475569);
      b.box(2.95, 3.5, -0.35, 0.45, 2.15, 0.45, 0xdc2626);
      b.box(2.95, 5.25, 0.85, 0.32, 0.32, 2.85, 0xef4444); // Sweeping red jib boom over ocean
      b.box(2.95, 2.45, 2.1, 0.1, 2.8, 0.1, 0x1e293b); // Hoist cable
      b.box(2.95, 1.75, 2.1, 0.78, 0.68, 0.78, 0xf97316); // Hoisted orange polar supply crate!
      // Gnarled endemic Phylica arborea trees—the only native trees in all of sub-Antarctic TAAF!
      for (const [tx, tz] of [[-4.3, -3.1], [2.4, -3.2], [3.8, -2.5]]) {
        b.box(tx, 2.65, tz, 0.28, 1.15, 0.28, 0x573b26);
        b.box(tx, 3.75, tz, 1.45, 0.75, 1.35, 0x14532d);
        b.box(tx, 4.45, tz, 0.95, 0.45, 0.9, 0x16a34a);
      }
      return true;
    }

    case 'tf16tromelin': {
      // Deep 4,000 m indigo abyssal Indian Ocean surrounding tiny teardrop coral sandbank Île Tromelin!
      b.box(0, 0, 0, 11.4, 0.98, 9.8, 0x0c4a6e);
      b.box(0, 0.98, 0, 10.0, 0.26, 8.4, 0x06b6d4, { opacity: 0.75 });
      // Foaming circular white surf collar around the isolated coral reef ring
      b.box(0, 1.18, 3.9, 8.8, 0.22, 0.54, 0xf8fafc, { opacity: 0.88 });
      b.box(0, 1.18, -3.9, 8.8, 0.22, 0.54, 0xf8fafc, { opacity: 0.88 });
      // Teardrop blindingly white coral-sand cay of Île Tromelin
      b.box(-0.4, 1.18, 0, 7.8, 0.68, 5.4, 0xfef3c7);
      b.box(-0.6, 1.86, 0, 6.4, 0.36, 4.3, 0xf8fafc);
      // Archaeological 1761 Utile Malagasy castaway hand-laid coral-stone shelter walls on left!
      const coralStone = 0xd6d3d1;
      b.box(-2.45, 2.22, 0.45, 2.5, 1.05, 0.42, coralStone);
      b.box(-2.45, 2.22, -1.15, 2.5, 0.95, 0.42, coralStone);
      b.box(-3.45, 2.22, -0.35, 0.42, 1.15, 2.0, 0xe7e5e4);
      // Warm symbolic glowing memorial hearth inside the 15-year survival shelter!
      b.box(-2.45, 2.22, -0.35, 0.58, 0.44, 0.58, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      // Compact coral-sand runway strip crossing the center of the tiny island
      b.box(0.45, 2.22, 1.45, 5.8, 0.14, 1.2, 0xcbd5e1);
      b.box(0.45, 2.36, 1.45, 4.8, 0.05, 0.14, 0xf8fafc);
      // Modern Météo-France cyclone observatory building & gleaming white radar dome on right!
      b.box(1.55, 2.22, -0.95, 2.75, 1.45, 1.95, 0xf8fafc);
      b.box(1.55, 3.67, -0.95, 2.9, 0.28, 2.1, 0x0284c7);
      b.box(1.85, 3.95, -0.95, 1.4, 1.15, 1.4, 0xffffff, { emissive: 0xe0f2fe, emissiveIntensity: 0.4 });
      b.box(0.25, 2.22, -1.55, 0.24, 2.75, 0.24, 0xdc2626);
      // Low coastal velvetleaf shrubs & nesting green sea turtle
      b.box(-1.1, 2.22, -1.75, 1.25, 0.48, 1.05, 0x16a34a);
      b.box(2.85, 1.88, 2.15, 0.58, 0.22, 0.46, 0x15803d);
      return true;
    }

    // ==========================================
    // 🇭🇲 HEARD ISLAND & MCDONALD ISLANDS (334) — +8 Models
    // ==========================================
    case 'hm16anare': {
      // Dark volcanic black-ash flat of Atlas Cove dusted with windswept snowdrifts
      b.box(0, 0, 0, 11.4, 0.96, 9.8, 0x1c1917);
      b.box(0, 0.96, 0, 10.6, 0.28, 9.0, 0x292524);
      // Snow-laced dark basalt volcanic ridge rising behind Atlas Cove
      b.box(-1.6, 1.24, -3.45, 7.6, 2.35, 2.1, 0x334155);
      b.box(-1.8, 3.59, -3.55, 6.2, 0.72, 1.55, 0xf8fafc);
      b.box(3.3, 1.24, -3.25, 3.4, 1.15, 2.1, 0xe2e8f0);
      // Iconic curved corrugated galvanized-iron Nissen polar expedition huts (1947–1955)!
      const ironDark = 0x475569;
      const ironMid = 0x64748b;
      const ironRust = 0x7c2d12;
      b.box(-1.65, 1.24, 0.35, 4.4, 1.05, 2.45, ironDark);
      b.box(-1.65, 2.29, 0.35, 4.4, 0.78, 1.95, ironMid);
      b.box(-1.65, 3.07, 0.35, 4.4, 0.44, 1.2, 0xe2e8f0);
      b.box(0.58, 1.24, 0.35, 0.16, 1.4, 0.94, 0xb91c1c);
      b.box(-2.95, 3.45, 0.35, 0.36, 0.98, 0.36, ironRust);
      // Second smaller magnetic observatory Nissen hut set perpendicularly behind
      b.box(2.25, 1.24, -0.75, 2.25, 0.92, 3.2, ironMid);
      b.box(2.25, 2.16, -0.75, 1.75, 0.68, 3.2, ironRust);
      b.box(2.25, 2.84, -0.75, 1.1, 0.36, 3.2, 0xf8fafc);
      // Wind-bent lattice steel polar radio antenna mast & meteorological Stevenson screen
      b.box(3.55, 1.24, 1.85, 0.88, 0.58, 0.88, 0x334155);
      b.box(3.55, 1.82, 1.85, 0.28, 4.35, 0.28, 0x94a3b8);
      b.box(3.75, 6.02, 1.85, 1.48, 0.18, 0.22, 0xcbd5e1);
      b.box(-0.65, 1.24, 2.75, 0.78, 1.28, 0.78, 0xf8fafc);
      // Weathered timber expedition supply crates & napping elephant seal
      b.box(-3.65, 1.24, 2.35, 1.2, 0.68, 1.0, 0x92400e);
      b.box(1.15, 1.24, 2.75, 1.28, 0.5, 0.58, 0x57534e);
      return true;
    }

    case 'hm16corinthian': {
      // Foaming aquamarine-and-cobalt Southern Ocean surf rolling into Corinthian Bay
      b.box(0, 0, 1.3, 11.4, 0.96, 7.0, 0x0c4a6e);
      b.box(0, 0.96, 1.4, 11.0, 0.16, 6.4, 0x0284c7, { opacity: 0.65 });
      b.box(-0.5, 1.08, -0.85, 9.6, 0.16, 0.65, 0xf8fafc, { opacity: 0.9 });
      // Sweeping charcoal-black volcanic sand crescent beach & snow-capped bluffs on back-left
      b.box(0, 0, -2.55, 11.4, 1.32, 3.8, 0x1c1917);
      b.box(-2.25, 1.32, -3.2, 6.8, 2.45, 2.5, 0x334155);
      b.box(-2.35, 3.77, -3.4, 5.6, 0.95, 2.0, 0xf8fafc);
      // SOARING OFFSHORE BASALT SEA ARCH OF CHURCH ROCK rising like a gothic cathedral in the surf!
      const basalt = 0x1e293b;
      const slate = 0x334155;
      b.box(0.55, 0.96, 1.65, 1.7, 4.2, 2.3, basalt);
      b.box(3.55, 0.96, 1.65, 1.6, 3.7, 2.2, slate);
      b.box(2.05, 3.96, 1.65, 3.9, 1.1, 2.0, basalt);
      b.box(1.95, 5.06, 1.65, 2.6, 1.35, 1.6, slate);
      b.box(1.75, 6.41, 1.65, 1.2, 1.15, 1.1, basalt);
      b.box(1.75, 7.56, 1.65, 0.68, 0.45, 0.68, 0xf8fafc);
      b.box(2.05, 1.1, 1.65, 1.85, 0.16, 2.85, 0xe0f2fe, { opacity: 0.9 });
      b.box(-3.65, 0.96, 1.95, 1.5, 2.2, 1.4, basalt);
      b.box(-3.65, 3.16, 1.95, 0.98, 0.38, 0.98, 0xe2e8f0);
      return true;
    }

    case 'hm16rogershead': {
      // Pounding slate-blue Southern Ocean swells framing Rogers Head lava peninsula
      b.box(0, 0, 0, 11.4, 0.45, 9.8, 0x0f172a);
      b.box(0, 0.45, 0, 11.0, 0.14, 9.4, 0x0369a1, { opacity: 0.64 });
      b.box(0, 0.54, 3.4, 7.6, 0.16, 0.65, 0xf8fafc, { opacity: 0.88 });
      // Rugged black columnar-basalt headland jutting northward into the sea!
      const lava = 0x1c1917;
      const tuff = 0x44403c;
      const ochreScoria = 0x78350f;
      b.box(0, 0.45, -0.35, 7.8, 1.65, 6.8, lava);
      // Sculpted vertical columnar basalt sea wall ribs along the ocean cliff front
      for (const bx of [-3.2, -2.0, -0.8, 0.4, 1.6, 2.8]) {
        b.box(bx, 0.45, 3.05, 0.72, 1.85, 0.45, 0x292524);
      }
      // TWIN CONCENTRIC VOLCANIC TUFF CRATERS crowning Rogers Head!
      // Primary western tuff crater (hollow bowl rim!)
      b.box(-1.65, 2.1, -0.85, 3.6, 1.45, 3.4, tuff);
      b.box(-1.65, 3.55, -2.1, 2.9, 0.95, 0.68, ochreScoria);
      b.box(-1.65, 3.55, 0.4, 2.9, 0.95, 0.68, tuff);
      b.box(-2.9, 3.55, -0.85, 0.68, 0.95, 2.1, tuff);
      b.box(-0.4, 3.55, -0.85, 0.68, 0.95, 2.1, ochreScoria);
      b.box(-1.65, 3.35, -0.85, 1.85, 0.24, 1.85, 0x1c1917); // Dark inner crater floor
      // Secondary eastern tuff cone
      b.box(2.15, 2.1, -0.35, 2.8, 1.35, 2.8, ochreScoria);
      b.box(2.15, 3.45, -0.35, 1.95, 0.85, 1.95, tuff);
      b.box(2.15, 4.3, -0.35, 1.15, 0.35, 1.15, 0x1c1917);
      // Vivid domed emerald Azorella selago cushion plants blanketing the lava slopes!
      for (const [ax, ay, az, w] of [
        [-2.8, 2.1, 1.65, 1.35], [-0.4, 2.1, 1.85, 1.55], [1.6, 2.1, 1.75, 1.45],
        [-3.1, 2.1, -2.6, 1.25], [2.8, 2.1, -2.4, 1.35], [-1.6, 4.5, -2.1, 1.25],
      ]) {
        b.box(ax, ay, az, w, 0.55, w * 0.9, 0x15803d);
        b.box(ax, ay + 0.55, az, w * 0.65, 0.28, w * 0.6, 0x22c55e);
      }
      return true;
    }

    case 'hm16vahsel': {
      // Stormy Southern Ocean surf choked with glowing blue calved glacial brash ice
      b.box(0, 0, 2.4, 11.4, 0.45, 4.6, 0x0c4a6e);
      b.box(0, 0.45, 2.5, 11.0, 0.14, 4.0, 0x0284c7, { opacity: 0.68 });
      // Jagged black volcanic lava spur of Erratic Point guarding the left flank!
      b.box(-3.65, 0.45, 0.35, 3.4, 2.35, 5.4, 0x1c1917);
      b.box(-3.85, 2.8, -0.45, 2.4, 1.45, 3.6, 0x334155);
      b.box(-3.15, 2.8, 1.85, 0.88, 0.72, 0.85, 0x78716c); // Glacial erratic boulder perched on basalt!
      // Dark volcanic Big Ben shoulder ridge framing the right side of Vahsel Glacier
      b.box(3.95, 0.45, -1.65, 2.8, 3.85, 4.8, 0x1e293b);
      b.box(3.95, 4.3, -2.15, 2.1, 1.65, 3.2, 0xf8fafc);
      // CASCADING MULTI-TIERED LUMINOUS SAPPHIRE SERACS OF VAHSEL GLACIER!
      const snow = 0xf8fafc;
      const iceLight = 0xe0f2fe;
      const iceCyan = 0x38bdf8;
      const iceDeep = 0x0284c7;
      // High glacial cascade tier 1 (back)
      b.box(0.45, 0.45, -3.15, 5.2, 5.65, 2.4, iceLight);
      b.box(0.45, 6.1, -3.35, 4.8, 1.25, 1.8, snow);
      // Mid stepped serac icefall tier 2
      b.box(0.45, 0.45, -1.25, 4.8, 3.85, 1.9, iceLight);
      b.box(0.45, 4.3, -1.45, 4.4, 0.65, 1.5, snow);
      // Lower tidewater calving front tier 3
      b.box(0.45, 0.45, 0.45, 4.6, 2.15, 1.65, 0xbae6fd);
      // Glowing electric-blue serac fissure walls & dark Mawson volcanic ash bands!
      b.box(0.45, 4.85, -1.9, 4.6, 0.34, 0.25, iceDeep, { emissive: 0x0ea5e9, emissiveIntensity: 0.78 });
      b.box(0.45, 2.85, -0.25, 4.5, 0.38, 0.28, iceCyan, { emissive: 0x0284c7, emissiveIntensity: 0.72 });
      b.box(0.45, 3.55, -0.28, 4.2, 0.16, 0.22, 0x334155); // Volcanic ash tephra stripe inside the ice!
      // Glowing blue-white floating ice chunks tumbling out into the surf
      b.box(0.15, 0.54, 2.35, 1.35, 0.65, 1.05, iceLight);
      b.box(2.15, 0.54, 2.85, 1.15, 0.52, 0.95, iceCyan);
      b.box(-1.45, 0.54, 3.35, 1.05, 0.42, 0.85, snow);
      return true;
    }

    case 'hm16baudissin': {
      // Calm deep cobalt Corinthian Bay waters beneath the 4 km sweeping Baudissin Ice Wall!
      b.box(0, 0, 2.2, 11.4, 0.45, 5.2, 0x0c4a6e);
      b.box(0, 0.45, 2.3, 11.0, 0.14, 4.6, 0x0284c7, { opacity: 0.64 });
      // BROAD SWEEPING CONCAVE 4 KM TIDEWATER GLACIER CLIFF OF BAUDISSIN!
      const snow = 0xf8fafc;
      const glacier = 0xe0f2fe;
      const crevasse = 0x0284c7;
      // Sweeping three-segment curved ice cliff wall across left & center
      b.box(-3.35, 0.45, -1.25, 3.4, 3.65, 4.6, glacier);
      b.box(-0.25, 0.45, -2.05, 3.6, 3.85, 4.2, glacier);
      b.box(-1.75, 4.1, -2.65, 6.8, 1.65, 3.2, snow); // High smooth snowfield rising toward Big Ben
      // Dramatic vertical sapphire crevasse stripes glowing along the broad ice face!
      for (const [cx, cz] of [[-4.2, 1.08], [-3.0, 1.08], [-1.8, 0.08], [-0.5, 0.08], [0.8, 0.08]]) {
        b.box(cx, 0.75, cz, 0.36, 3.05, 0.22, crevasse, { emissive: 0x0ea5e9, emissiveIntensity: 0.75 });
      }
      // Vivid dark-basalt emerald-capped volcanic dome of Saddle Point anchoring the eastern flank!
      b.box(3.55, 0.45, -0.55, 3.6, 2.75, 5.2, 0x1e293b);
      b.box(3.65, 3.2, -0.65, 2.9, 0.95, 4.2, 0x15803d); // Iconic vivid green Saddle Point crown
      b.box(3.65, 4.15, -0.75, 1.85, 0.45, 2.8, 0x22c55e);
      // Freshly calved tabular icebergs & splashing white calving wave in front of the cliff
      b.box(-2.25, 0.56, 2.15, 2.1, 0.52, 1.15, snow);
      b.box(0.65, 0.56, 2.75, 1.35, 0.65, 1.05, 0xbae6fd);
      b.box(-0.45, 0.54, 1.05, 2.8, 0.22, 0.55, 0xf8fafc, { opacity: 0.9 });
      return true;
    }

    case 'hm16stephenson': {
      // Outer foaming cobalt Southern Ocean (front) divided by slender black-shingle barrier from calm lagoon!
      b.box(0, 0, 3.35, 11.4, 0.95, 2.9, 0x0f172a);
      b.box(0, 0.95, 3.45, 11.0, 0.16, 2.4, 0x0369a1, { opacity: 0.68 });
      b.box(0, 1.06, 2.45, 10.6, 0.16, 0.52, 0xf8fafc, { opacity: 0.9 });
      // Razor-thin dark volcanic cobble barrier spit dividing ocean from Stephenson Lagoon!
      b.box(0, 0.95, 1.65, 11.2, 0.62, 1.45, 0x1c1917);
      b.box(0, 1.57, 1.65, 10.4, 0.2, 0.9, 0x44403c);
      // Serene milky-turquoise newly formed Stephenson Proglacial Lagoon!
      b.box(0, 0, -1.15, 11.4, 1.02, 4.5, 0x06b6d4);
      b.box(0, 1.02, -1.15, 10.8, 0.16, 4.1, 0x67e8f9, { opacity: 0.8 });
      // Retreating ice terminus wall of Stephenson Glacier & dark moraine ridge at back!
      b.box(-2.25, 1.02, -3.45, 6.4, 2.85, 2.4, 0xe0f2fe);
      b.box(-2.45, 3.87, -3.65, 5.6, 1.15, 1.75, 0xf8fafc);
      b.box(-2.25, 1.65, -2.2, 4.9, 0.38, 0.24, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.68 });
      b.box(3.35, 1.02, -3.35, 4.1, 2.35, 2.5, 0x292524);
      b.box(3.45, 3.37, -3.45, 2.9, 0.52, 1.7, 0x15803d);
      // Ghostly faceted white-and-cyan icebergs drifting serenely inside the mirror-calm turquoise lagoon!
      b.box(-2.85, 1.12, -0.55, 1.5, 0.98, 1.2, 0xf8fafc);
      b.box(-2.85, 2.1, -0.55, 0.8, 0.48, 0.68, 0xbae6fd);
      b.box(0.55, 1.12, -1.35, 1.9, 0.88, 1.3, 0xe0f2fe);
      b.box(0.75, 2.0, -1.35, 0.98, 0.55, 0.78, 0xf8fafc);
      b.box(2.75, 1.12, -0.25, 1.2, 0.65, 0.98, 0x7dd3fc);
      // King penguins & basking elephant seal gathered along the black-shingle barrier bar!
      for (const px of [-3.4, -2.7, -2.0, 2.4, 3.1]) {
        b.box(px, 1.77, 1.65, 0.28, 0.55, 0.26, 0x0f172a);
        b.box(px, 2.12, 1.65, 0.24, 0.14, 0.22, 0xf59e0b);
      }
      b.box(0.25, 1.77, 1.65, 1.15, 0.42, 0.48, 0x57534e);
      return true;
    }

    case 'hm16capegazert': {
      // Furious Fifties cobalt surf & golden-brown giant kelp fronds swirling into Cape Gazert Cove
      b.box(0, 0, 2.1, 11.4, 0.96, 5.4, 0x0f172a);
      b.box(0, 0.96, 2.2, 11.0, 0.16, 4.8, 0x0369a1, { opacity: 0.66 });
      b.box(1.5, 1.08, 2.8, 2.6, 0.12, 0.65, 0x854d0e);
      // Sheltered black-cobble King penguin cove on right & solid basalt cliff core backing the columns
      b.box(2.65, 0.96, 0.25, 4.7, 0.62, 3.6, 0x292524);
      b.box(-1.65, 0.96, -2.95, 7.6, 4.45, 2.2, 0x1e293b);
      // TOWERING STEPPED HEXAGONAL COLUMNAR BASALT CLIFF RAMPARTS OF CAPE GAZERT!
      const colDark = 0x1e293b;
      const colMid = 0x334155;
      const colLight = 0x475569;
      const cols: [number, number, number, number][] = [
        [-4.2, -1.6, 4.4, colDark], [-3.2, -1.4, 5.2, colMid], [-2.2, -1.6, 5.8, colDark],
        [-1.2, -1.5, 5.4, colLight], [-0.2, -1.7, 4.9, colMid], [0.8, -1.9, 4.5, colDark],
        [-3.7, -0.3, 3.6, colLight], [-2.6, -0.2, 4.1, colMid], [-0.4, -0.3, 3.4, colDark],
      ];
      for (const [cx, cz, h, col] of cols) {
        b.box(cx, 0.96, cz, 0.98, h, 1.18, col);
      }
      // Dramatic echoing wave-cut sea grotto opening carved into the lower basalt cliff!
      b.box(-1.55, 1.06, 0.05, 1.65, 1.85, 0.95, 0x020617);
      b.box(-1.55, 2.91, -0.2, 2.35, 1.35, 1.25, colMid);
      b.box(-1.55, 1.06, 0.75, 1.85, 0.14, 0.85, 0xf8fafc, { opacity: 0.88 });
      // Lush sub-Antarctic emerald moss ledges & snow streaks crowning the basalt ramparts
      b.box(-2.15, 6.76, -1.55, 3.5, 0.54, 1.75, 0x15803d);
      b.box(-0.1, 5.86, -1.75, 2.3, 0.44, 1.55, 0xf8fafc);
      // Golden-collared King penguin huddle sheltered on the black-cobble cove beach!
      for (const [px, pz] of [[1.35, 0.4], [2.05, 0.75], [2.75, 0.45], [3.45, 0.85], [2.35, -0.35], [3.15, -0.25]]) {
        b.box(px, 1.58, pz, 0.34, 0.65, 0.3, 0x0f172a);
        b.box(px, 1.7, pz + 0.12, 0.24, 0.42, 0.12, 0xf8fafc);
        b.box(px, 2.04, pz + 0.12, 0.28, 0.14, 0.16, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      }
      return true;
    }

    case 'hm16flatisland': {
      // Wild deep-ocean Southern Ocean swells & crashing white surf rings around the McDonald Islands
      b.box(0, 0, 0, 11.4, 0.96, 9.8, 0x0f172a);
      b.box(0, 0.96, 0, 11.0, 0.16, 9.4, 0x0369a1, { opacity: 0.64 });
      b.box(0, 1.08, 0.1, 9.6, 0.16, 7.0, 0xf8fafc, { opacity: 0.82 });
      // TABLE-TOPPED STEPPED VOLCANIC MESA OF FLAT ISLAND on left!
      const obsidian = 0x18181b;
      const basalt = 0x27272a;
      const ash = 0x3f3f46;
      b.box(-2.55, 0.96, -0.25, 4.8, 1.75, 4.9, obsidian);
      b.box(-2.55, 2.71, -0.25, 4.0, 1.35, 4.1, basalt);
      b.box(-2.55, 4.06, -0.25, 3.5, 0.5, 3.6, ash);
      b.box(-2.55, 4.56, -0.25, 2.6, 0.26, 2.7, 0x71717a);
      // FRESH 2000s GLOWING-CREVICED OBSIDIAN LAVA ISTHMUS fusing Flat Island toward McDonald Island!
      b.box(0.45, 0.96, 0.15, 2.35, 0.95, 1.95, obsidian);
      b.box(0.45, 1.91, 0.15, 1.75, 0.24, 0.48, 0xea580c, { emissive: 0xdc2626, emissiveIntensity: 0.95 });
      b.box(0.45, 2.18, 0.15, 1.2, 0.45, 0.98, 0xe2e8f0, { opacity: 0.5 });
      // RAZOR-SHARP 170 M BLACK OBSIDIAN VOLCANIC NEEDLE SPIRE OF MEYER ROCK on right!
      b.box(2.85, 0.96, 0.25, 2.7, 1.85, 2.7, obsidian);
      b.box(2.85, 2.81, 0.25, 2.15, 2.0, 2.15, basalt);
      b.box(2.85, 4.81, 0.25, 1.5, 1.9, 1.5, obsidian);
      b.box(2.85, 6.71, 0.25, 0.95, 1.6, 0.95, ash);
      b.box(2.85, 8.31, 0.25, 0.5, 1.2, 0.5, obsidian);
      // White seabird guano & wave spray streaks clinging to Meyer Rock's sheer flanks
      b.box(2.85, 5.3, 1.02, 0.58, 1.3, 0.14, 0xe2e8f0);
      b.box(2.85, 1.08, 1.9, 3.2, 0.24, 0.68, 0xf8fafc, { opacity: 0.9 });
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
