import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 15 Batch 2 — eSwatini (+8), Somalia (+8), South Sudan (+8), Timor-Leste (+8) = 32 models
export function buildDeepStep15AfTimorVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇸🇿 ESWATINI (+8)
    // ==========================================
    case 'sz15ludzidzini': {
      // Ludzidzini Royal Village & Circular Umhlanga Sibaya Kraal Arena
      b.box(0, 0, 0, 10.8, 0.92, 9.8, 0xb45309); // Warm Swazi red-earth ceremonial ground
      b.box(0, 0.92, 0.35, 8.8, 0.3, 7.8, 0xd97706); // Swept central sibaya arena floor
      b.box(-1.6, 0.92, -2.25, 5.6, 0.45, 4.0, 0x92400e); // Raised royal umphakatsi terrace
      // Circular timber & golden reed sibaya palisade ring (12 upright reed fence segments)
      const reed = 0xca8a04;
      const timber = 0x78350f;
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        if (Math.abs(ang - Math.PI * 0.5) < 0.35) continue; // Ceremonial front gate opening
        const rx = Math.cos(ang) * 3.35;
        const rz = 0.8 + Math.sin(ang) * 2.85;
        b.box(rx, 1.22, rz, 0.65, 1.55, 0.55, i % 2 === 0 ? timber : reed);
      }
      // Ceremonial entrance posts & sacred royal council fire
      b.box(-1.1, 1.22, 3.65, 0.42, 2.15, 0.42, timber);
      b.box(1.1, 1.22, 3.65, 0.42, 2.15, 0.42, timber);
      b.box(0, 1.22, 1.15, 1.35, 0.32, 1.35, 0x57534e);
      b.box(0, 1.54, 1.15, 0.68, 0.55, 0.68, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.75 });
      // Grand Indlovukazi (Queen Mother) domed woven-grass beehive hut (rear-left)
      const thatch = 0xa16207;
      const thatchLight = 0xd97706;
      b.box(-1.95, 1.37, -2.15, 3.4, 1.35, 3.15, thatch);
      b.box(-1.95, 2.72, -2.15, 2.65, 0.95, 2.45, thatchLight);
      b.box(-1.95, 3.67, -2.15, 1.65, 0.72, 1.55, thatch);
      b.box(-1.95, 4.39, -2.15, 0.68, 0.45, 0.68, timber);
      b.box(-1.95, 1.37, -0.52, 0.92, 0.98, 0.52, 0x451a03); // Low arched doorway
      // Protective tall golden reed emaguma windbreak screen curving behind royal hut
      b.box(-1.95, 1.37, -3.95, 5.2, 2.25, 0.42, reed);
      b.box(-4.35, 1.37, -2.15, 0.42, 2.1, 3.6, reed);
      // Two secondary royal beehive huts (rear-right & far-left)
      b.box(2.25, 1.22, -2.35, 2.55, 1.15, 2.35, thatch);
      b.box(2.25, 2.37, -2.35, 1.75, 0.78, 1.65, thatchLight);
      b.box(2.25, 3.15, -2.35, 0.88, 0.52, 0.88, thatch);
      b.box(-3.55, 1.22, 1.15, 1.85, 0.95, 1.85, thatch);
      b.box(-3.55, 2.17, 1.15, 1.15, 0.62, 1.15, thatchLight);
      // Ceremonial crimson-and-gold royal viewing pavilion & tiered grandstand (right)
      b.box(3.55, 1.22, 0.05, 2.35, 0.75, 2.85, 0x78716c);
      b.box(2.65, 1.97, 1.15, 0.26, 1.85, 0.26, timber);
      b.box(4.45, 1.97, 1.15, 0.26, 1.85, 0.26, timber);
      b.box(2.65, 1.97, -1.05, 0.26, 1.85, 0.26, timber);
      b.box(4.45, 1.97, -1.05, 0.26, 1.85, 0.26, timber);
      b.box(3.55, 3.82, 0.05, 2.55, 0.45, 3.15, 0xb91c1c);
      b.box(3.55, 4.27, 0.05, 1.65, 0.28, 2.15, 0xfacc15);
      // Lush umbrella acacias framing the royal kraal
      for (const [tx, tz] of [
        [-4.25, 3.3],
        [4.25, 3.3],
      ]) {
        b.box(tx, 0.92, tz, 0.34, 1.85, 0.34, timber);
        b.box(tx, 2.77, tz, 1.95, 0.62, 1.75, 0x15803d);
      }
      return true;
    }

    case 'sz15sobhuza': {
      // King Sobhuza II Memorial Park & White Ceremonial Rotunda (Lobamba)
      b.box(0, 0, 0, 10.6, 0.68, 9.6, 0x15803d); // Manicured Lobamba park lawns
      b.box(0, 0.68, 0.3, 9.0, 0.32, 8.0, 0xe7e5e4); // Raised stone memorial plaza
      // Twin turquoise reflecting pools flanking the central ceremonial avenue
      b.box(-2.65, 0.72, 2.45, 2.55, 0.28, 2.65, 0x0284c7);
      b.box(2.65, 0.72, 2.45, 2.55, 0.28, 2.65, 0x0284c7);
      b.box(0, 1.0, 2.45, 2.25, 0.18, 3.15, 0xf8fafc); // Central marble avenue
      // Raised stepped circular marble plinth for the Rotunda Mausoleum (back-center)
      const white = 0xf8fafc;
      const granite = 0x78716c;
      b.box(0, 1.0, -1.55, 6.2, 0.55, 4.9, granite);
      b.box(0, 1.55, -1.55, 5.1, 0.45, 4.1, white);
      // 8 slender white modernist rotunda columns
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const cx = Math.cos(ang) * 1.95;
        const cz = -1.55 + Math.sin(ang) * 1.6;
        b.box(cx, 2.0, cz, 0.38, 2.75, 0.38, white);
      }
      // Inner sanctuary glass & gold-lit memorial core
      b.box(0, 2.0, -1.55, 1.95, 2.35, 1.65, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35, opacity: 0.85 });
      b.box(0, 2.0, -1.55, 1.15, 0.85, 0.95, 0x44403c); // Granite catafalque
      // Ribbed circular white ceremonial dome roof & golden spire finial
      b.box(0, 4.75, -1.55, 5.4, 0.55, 4.4, white);
      b.box(0, 5.3, -1.55, 3.9, 0.65, 3.3, 0xe2e8f0);
      b.box(0, 5.95, -1.55, 2.15, 0.55, 1.85, 0x1d4ed8);
      b.box(0, 6.5, -1.55, 0.36, 0.85, 0.36, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      // Adjacent royal museum gallery colonnade wings framing the rotunda
      b.box(-3.85, 1.0, -2.45, 1.85, 1.85, 2.75, 0xf1f5f9);
      b.box(-3.85, 2.85, -2.45, 2.05, 0.32, 2.95, 0xb45309);
      b.box(3.85, 1.0, -2.45, 1.85, 1.85, 2.75, 0xf1f5f9);
      b.box(3.85, 2.85, -2.45, 2.05, 0.32, 2.95, 0xb45309);
      // Sculpted bronze statue of King Sobhuza II on granite pedestal (center-front)
      b.box(0, 1.18, 1.55, 1.35, 1.05, 1.35, granite);
      b.box(0, 2.23, 1.55, 0.62, 1.35, 0.52, 0x92400e); // Bronze torso & robes
      b.box(0, 3.58, 1.55, 0.4, 0.42, 0.4, 0xb45309); // Head & royal crest
      // Flanking national flagpoles (blue, gold, crimson) & ornamental palms
      for (const fx of [-3.95, 3.95]) {
        b.box(fx, 1.0, 0.45, 0.16, 3.75, 0.16, 0xd6d3d1);
        b.box(fx + (fx < 0 ? 0.55 : -0.55), 4.2, 0.45, 1.0, 0.22, 0.08, 0x2563eb);
        b.box(fx + (fx < 0 ? 0.55 : -0.55), 3.98, 0.45, 1.0, 0.22, 0.08, 0xb91c1c);
        b.box(fx + (fx < 0 ? 0.55 : -0.55), 3.76, 0.45, 1.0, 0.14, 0.08, 0xfacc15);
      }
      for (const [px, pz] of [
        [-4.4, 3.7],
        [4.4, 3.7],
      ]) {
        b.box(px, 0.68, pz, 0.32, 2.15, 0.32, 0x78350f);
        b.box(px, 2.83, pz, 1.65, 0.58, 1.65, 0x16a34a);
      }
      return true;
    }

    case 'sz15houseonfire': {
      // House on Fire Mosaic Amphitheatre (Malkerns Valley, MTN Bushfire)
      b.box(0, 0, 0, 10.6, 0.72, 9.6, 0x15803d); // Malkerns pineapple-valley greens
      b.box(0, 0.72, 0.2, 9.2, 0.55, 8.2, 0xd6a676); // Warm sculpted adobe courtyard
      // Stepped curved open-air amphitheatre seating tiers wrapping front & right
      b.box(1.4, 1.27, 2.15, 5.2, 0.58, 1.65, 0xc2410c);
      b.box(1.8, 1.85, 3.1, 4.8, 0.65, 1.35, 0x9a3412);
      b.box(3.65, 1.27, 0.15, 1.65, 1.15, 3.4, 0xb45309); // East arched gallery wing
      b.box(3.65, 2.42, 0.15, 1.85, 0.45, 3.6, 0x0ea5e9); // Mosaic blue wavy roof
      // Central sculptural open-air Bushfire performance stage & arched mosaic proscenium
      b.box(-0.7, 1.27, -0.95, 5.2, 0.62, 3.8, 0x78350f);
      b.box(-0.7, 1.89, -2.55, 5.0, 3.05, 0.92, 0xea580c); // Main undulating ochre backdrop
      // Vivid Gaudí-style ceramic mosaic tile inlays across the curved wall
      b.box(-2.05, 3.05, -2.06, 0.95, 0.95, 0.18, 0x06b6d4);
      b.box(-0.7, 3.55, -2.06, 1.15, 0.85, 0.18, 0xfacc15);
      b.box(0.65, 2.95, -2.06, 0.95, 0.95, 0.18, 0x2563eb);
      b.box(-0.7, 1.95, -2.04, 1.95, 1.35, 0.22, 0x1c1917); // Glowing stage portal
      b.box(-0.7, 2.15, -1.92, 1.45, 0.95, 0.14, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      // Signature asymmetrical Gaudí-like swirling mosaic turret (left)
      b.box(-3.45, 1.27, -1.55, 2.35, 3.15, 2.35, 0xd97706);
      b.box(-3.45, 2.65, -0.34, 1.15, 0.92, 0.18, 0xec4899);
      b.box(-3.45, 4.42, -1.55, 1.75, 1.45, 1.75, 0x0ea5e9);
      b.box(-3.45, 5.87, -1.55, 1.15, 1.05, 1.15, 0xfacc15);
      b.box(-3.45, 6.92, -1.55, 0.52, 0.95, 0.52, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.6 });
      // Secondary flame-crested mosaic gallery tower (right-back)
      b.box(2.75, 1.27, -2.05, 2.15, 2.75, 2.15, 0xb91c1c);
      b.box(2.75, 4.02, -2.05, 1.55, 1.25, 1.55, 0xf59e0b);
      b.box(2.75, 5.27, -2.05, 0.85, 0.88, 0.85, 0x14b8a6);
      b.box(2.75, 6.15, -2.05, 0.34, 0.72, 0.34, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.7 });
      // Sculpted wrought-iron courtyard fire braziers glowing bright orange!
      for (const [bx, bz] of [
        [-2.95, 1.65],
        [0.45, 0.95],
        [-1.35, 2.65],
      ]) {
        b.box(bx, 1.27, bz, 0.48, 1.05, 0.48, 0x292524);
        b.box(bx, 2.32, bz, 0.65, 0.65, 0.65, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.85 });
        b.box(bx, 2.97, bz, 0.34, 0.42, 0.34, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.85 });
      }
      return true;
    }

    case 'sz15manzinicathedral': {
      // Cathedral of Our Lady of the Assumption (Manzini)
      b.box(0, 0, 0, 9.6, 0.45, 8.8, 0xd6d3d1); // Manzini city plaza
      b.box(0, 0.45, 0, 8.2, 0.28, 7.2, 0xe7e5e4);
      const white = 0xf8fafc;
      const trim = 0xcbd5e1;
      const terra = 0xc2410c;
      // Main modernist whitewashed cathedral nave
      b.box(-0.7, 0.73, -0.4, 4.8, 2.85, 5.2, white);
      // Rhythmically spaced vertical modernist concrete fins along facade & sides
      for (const fx of [-2.45, -1.3, -0.15, 1.0]) {
        b.box(fx, 0.73, 2.28, 0.24, 3.0, 0.28, trim);
      }
      // Pitched warm terracotta roof over the nave
      b.box(-0.7, 3.58, -0.4, 5.0, 0.52, 5.4, terra);
      b.box(-0.7, 4.1, -0.4, 3.5, 0.52, 5.2, 0x9a3412);
      b.box(-0.7, 4.62, -0.4, 1.8, 0.48, 5.0, terra);
      // Arched entrance portico & luminous stained-glass sanctuary window
      b.box(-0.7, 0.73, 2.6, 2.6, 1.35, 0.72, white);
      b.box(-0.7, 0.88, 2.98, 1.0, 1.05, 0.14, 0x78350f);
      b.box(-0.7, 2.35, 2.26, 1.25, 1.05, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.7 });
      // Soaring slender white stepped campanile bell tower (right side)
      b.box(2.75, 0.73, 0.75, 1.55, 3.85, 1.55, white);
      b.box(2.75, 4.58, 0.75, 1.3, 1.85, 1.3, trim);
      b.box(2.75, 4.85, 1.42, 0.62, 1.25, 0.14, 0x1e293b); // Open belfry louvers
      b.box(2.75, 6.43, 0.75, 1.48, 0.34, 1.48, terra);
      b.box(2.75, 6.77, 0.75, 0.85, 0.68, 0.85, white);
      // Golden sunlit cross crowning the campanile
      b.box(2.75, 7.45, 0.75, 0.18, 1.15, 0.18, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      b.box(2.75, 8.15, 0.75, 0.68, 0.16, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      // Blooming purple jacaranda trees lining Manzini’s avenue
      for (const [jx, jz] of [
        [-3.9, 2.8],
        [3.9, -2.5],
      ]) {
        b.box(jx, 0.45, jz, 0.3, 1.65, 0.3, 0x78350f);
        b.box(jx, 2.1, jz, 1.65, 1.05, 1.65, 0x9333ea);
        b.box(jx, 2.75, jz, 1.1, 0.55, 1.1, 0xa855f7);
      }
      return true;
    }

    case 'sz15magugadam': {
      // Maguga Dam & Komati Highland Gorge (115 m Rockfill Dam & Spillway)
      b.box(0, 0, 0, 10.2, 0.55, 8.8, 0x166534); // Emerald Komati highland base
      // Deep sapphire highland reservoir fjord behind the dam (back half)
      b.box(0, 0.55, -2.1, 7.6, 2.65, 3.8, 0x0369a1);
      b.box(0, 3.2, -2.1, 7.4, 0.16, 3.6, 0x0ea5e9);
      // Steep emerald & granite gorge mountain walls cradling left and right flanks
      b.box(-4.2, 0.55, -0.5, 2.2, 3.85, 7.4, 0x15803d);
      b.box(-4.4, 4.4, -1.6, 1.8, 1.45, 4.8, 0x16a34a);
      b.box(4.2, 0.55, -0.5, 2.2, 3.85, 7.4, 0x15803d);
      b.box(4.4, 4.4, -1.6, 1.8, 1.45, 4.8, 0x16a34a);
      // Monumental stepped clay-core rockfill dam wall spanning the canyon
      const rock = 0x78716c;
      const rockLight = 0xa8a29e;
      b.box(-0.4, 0.55, 0.65, 6.8, 1.0, 2.5, rock);
      b.box(-0.4, 1.55, 0.4, 6.8, 1.0, 1.95, rockLight);
      b.box(-0.4, 2.55, 0.15, 6.8, 1.0, 1.45, rock);
      // Crest roadway, parapet & hydroelectric intake tower
      b.box(0, 3.55, 0.0, 8.4, 0.35, 1.05, 0xd6d3d1);
      b.box(-1.6, 3.55, -0.75, 0.95, 1.25, 0.95, 0xe7e5e4); // Intake control tower
      b.box(-1.6, 4.8, -0.75, 1.1, 0.24, 1.1, 0x0284c7);
      // Stepped concrete spillway chute on right releasing foamy turquoise cascades
      b.box(2.45, 2.6, 0.65, 1.65, 1.0, 1.2, 0xe7e5e4);
      b.box(2.45, 1.6, 1.55, 1.65, 1.0, 1.2, 0xd6d3d1);
      b.box(2.45, 2.75, 0.9, 1.15, 0.85, 0.85, 0x38bdf8);
      b.box(2.45, 1.75, 1.8, 1.15, 0.85, 0.85, 0x7dd3fc);
      b.box(2.45, 0.65, 2.6, 1.35, 0.95, 0.95, 0xe0f2fe); // White splash plunge
      // Lower Komati River meandering away in the foreground gorge
      b.box(0.8, 0.55, 3.1, 5.2, 0.24, 1.8, 0x0284c7);
      b.box(1.9, 0.68, 2.95, 1.9, 0.18, 0.9, 0xbae6fd);
      return true;
    }

    case 'sz15mkhaya': {
      // Mkhaya Game Reserve Black Rhino Sanctuary & Stone Camp
      b.box(0, 0, 0, 10.8, 0.95, 9.6, 0xca8a04); // Golden lowveld savanna earth
      b.box(-0.6, 0.95, 0.8, 8.2, 0.32, 3.2, 0xfde68a); // Dry sandy seasonal riverbed
      b.box(-2.6, 0.98, 1.45, 2.8, 0.32, 2.1, 0x0ea5e9); // Wildlife watering hollow
      // Sculpted lowveld granite outcrop kopje & bushveld ridge (rear-left)
      b.box(-3.4, 0.95, -2.45, 3.4, 2.05, 3.1, 0x78716c);
      b.box(-3.55, 3.0, -2.65, 2.35, 1.25, 2.15, 0xa8a29e);
      b.box(-1.55, 0.95, -3.15, 2.6, 1.15, 2.2, 0x15803d); // Bushveld thicket
      // Handcrafted endangered Black Rhinoceros mother + calf (foreground-left)
      const rhino = 0x57534e;
      const rhinoDark = 0x44403c;
      b.box(-1.35, 1.27, 1.55, 2.25, 1.15, 1.05, rhino); // Heavy barrel torso
      b.box(-2.15, 1.27, 1.92, 0.38, 0.58, 0.34, rhinoDark);
      b.box(-2.15, 1.27, 1.18, 0.38, 0.58, 0.34, rhinoDark);
      b.box(-0.45, 1.27, 1.92, 0.38, 0.58, 0.34, rhinoDark);
      b.box(-0.45, 1.27, 1.18, 0.38, 0.58, 0.34, rhinoDark);
      b.box(-2.72, 1.71, 1.55, 0.92, 0.72, 0.72, rhino); // Head & hooked lip
      b.box(-3.22, 2.25, 1.55, 0.26, 0.78, 0.24, 0xe7e5e4); // Front curved horn
      b.box(-2.9, 2.33, 1.55, 0.22, 0.45, 0.22, 0xd6d3d1); // Rear horn
      // Black rhino calf trotting alongside
      b.box(0.75, 1.27, 2.45, 1.25, 0.72, 0.65, rhinoDark);
      b.box(0.05, 1.55, 2.45, 0.52, 0.45, 0.45, rhino);
      // Stone Camp open-air granite-and-thatch safari lodge (back-right)
      b.box(2.25, 0.95, -1.75, 4.0, 0.72, 3.6, 0x78716c);
      b.box(2.25, 1.67, -3.25, 3.55, 1.65, 0.52, 0x78716c);
      b.box(3.8, 1.67, -1.75, 0.52, 1.65, 3.0, 0x78716c);
      b.box(0.65, 1.67, -0.35, 0.32, 1.75, 0.32, 0x78350f);
      b.box(3.8, 1.67, -0.35, 0.32, 1.75, 0.32, 0x78350f);
      b.box(2.25, 2.02, -1.75, 0.75, 0.75, 0.75, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.7 });
      // Thick conical thatch roof
      b.box(2.25, 3.32, -1.75, 4.35, 0.75, 3.95, 0xa16207);
      b.box(2.25, 4.07, -1.75, 3.15, 0.72, 2.85, 0xb45309);
      b.box(2.25, 4.79, -1.75, 1.75, 0.68, 1.55, 0x92400e);
      // Giant flat-top knobthorn acacia & sausage trees shading the riverbed
      b.box(-1.6, 0.95, -2.55, 0.48, 2.95, 0.48, 0x573b24);
      b.box(-1.6, 3.9, -2.55, 3.9, 0.72, 3.3, 0x15803d);
      b.box(-1.2, 4.62, -2.35, 2.55, 0.52, 2.2, 0x16a34a);
      b.box(3.8, 0.95, 2.35, 0.38, 2.25, 0.38, 0x573b24);
      b.box(3.8, 3.2, 2.35, 2.65, 0.72, 2.35, 0x166534);
      return true;
    }

    case 'sz15shewula': {
      // Shewula Mountain Camp & 500 m Lubombo Escarpment Rim
      // Lower Mozambique / Mlawula lowveld plain at foot of cliff (front)
      b.box(0, 0, 0.6, 9.8, 0.45, 8.2, 0x4d7c0f);
      b.box(1.2, 0.45, 3.35, 6.6, 0.16, 1.8, 0x0284c7); // Distant Mlawula gorge stream
      // Dramatic 500 m sheer rust-brown volcanic rhyolite escarpment cliff (back half)
      const rhyolite = 0x9a3412;
      const cliffStone = 0x78716c;
      b.box(0, 0.45, -1.55, 9.4, 1.65, 4.9, rhyolite);
      b.box(0, 2.1, -1.9, 9.0, 1.45, 4.3, cliffStone);
      b.box(0, 3.55, -2.05, 8.6, 0.42, 4.0, 0x15803d); // Lush escarpment plateau rim
      // Cantilevered wooden sunset viewing deck jutting over the 500 m drop
      b.box(1.1, 3.72, 0.45, 2.85, 0.24, 1.95, 0x92400e);
      b.box(0.0, 2.4, 0.85, 0.22, 1.35, 0.22, 0x78350f);
      b.box(2.2, 2.4, 0.85, 0.22, 1.35, 0.22, 0x78350f);
      b.box(1.1, 3.96, 1.34, 2.85, 0.28, 0.14, 0xb45309); // Cliffside deck railing
      // Two circular community-built stone & thatch rondavels on the rim
      for (const [rx, rz, scale] of [
        [-2.2, -1.85, 1.0],
        [2.55, -2.35, 0.85],
      ]) {
        b.box(rx, 3.97, rz, 2.1 * scale, 1.25 * scale, 2.0 * scale, 0xd6d3d1);
        b.box(rx, 3.97 + 0.35 * scale, rz + 1.02 * scale, 0.55 * scale, 0.72 * scale, 0.14, 0xf59e0b, {
          emissive: 0xd97706,
          emissiveIntensity: 0.6,
        });
        b.box(rx, 3.97 + 1.25 * scale, rz, 2.6 * scale, 0.52 * scale, 2.5 * scale, 0xa16207);
        b.box(rx, 3.97 + 1.77 * scale, rz, 1.65 * scale, 0.52 * scale, 1.6 * scale, 0xb45309);
        b.box(rx, 3.97 + 2.29 * scale, rz, 0.75 * scale, 0.42 * scale, 0.75 * scale, 0x78350f);
      }
      // Red-orange Lubombo aloes & cliffside cycads
      for (const [ax, az] of [
        [-3.6, -0.45],
        [-0.5, -0.45],
        [3.6, -0.65],
      ]) {
        b.box(ax, 3.97, az, 0.58, 0.55, 0.58, 0x166534);
        b.box(ax, 4.52, az, 0.2, 0.52, 0.2, 0xea580c);
      }
      return true;
    }

    case 'sz15mahamba': {
      // Mahamba Gorge & 1844 Heritage Sandstone Church (Shiselweni)
      b.box(0, 0, 0, 10.0, 0.48, 8.8, 0x15803d); // Shiselweni southern highland base
      // Dramatic split Mahamba Gorge & rushing Mkhondvo River on right side
      b.box(2.55, 0.48, 0, 2.4, 0.26, 8.6, 0x0284c7); // Turquoise Mkhondvo River
      b.box(2.55, 0.62, 1.4, 1.3, 0.18, 1.4, 0xbae6fd); // White rapids foam
      b.box(4.25, 0.48, -0.3, 1.65, 2.85, 7.8, 0xb45309); // Steep east sandstone gorge cliff
      b.box(4.45, 3.33, -0.8, 1.25, 1.05, 6.2, 0x16a34a);
      // Raised sandstone highland terrace on left cradling the 1912 Mahamba Church
      b.box(-1.6, 0.48, -0.2, 5.8, 1.65, 7.6, 0xd97706);
      b.box(-1.6, 2.13, -0.2, 5.6, 0.28, 7.4, 0x16a34a);
      // Historic 1912 hand-dressed sandstone Mahamba Methodist Church (1844 Mission)
      const sand = 0xe7d4b5;
      const sandDark = 0xc2a072;
      const roof = 0x991b1b;
      b.box(-1.75, 2.41, -0.65, 3.4, 2.15, 4.5, sand);
      // Side stone buttresses
      for (const bz of [-2.2, -0.65, 0.9]) {
        b.box(-3.55, 2.41, bz, 0.32, 1.85, 0.38, sandDark);
        b.box(0.05, 2.41, bz, 0.32, 1.85, 0.38, sandDark);
      }
      // Pitched crimson corrugated-iron mission roof
      b.box(-1.75, 4.56, -0.65, 3.7, 0.55, 4.7, roof);
      b.box(-1.75, 5.11, -0.65, 2.35, 0.55, 4.55, 0xb91c1c);
      b.box(-1.75, 5.66, -0.65, 1.0, 0.45, 4.4, roof);
      // Front sandstone bell gable & glowing Gothic arched doorway + lancet windows
      b.box(-1.75, 2.41, 1.8, 1.35, 3.55, 0.72, sandDark);
      b.box(-1.75, 5.96, 1.8, 0.9, 1.15, 0.65, sand);
      b.box(-1.75, 7.11, 1.8, 0.45, 0.85, 0.45, roof);
      b.box(-1.75, 7.96, 1.8, 0.16, 0.65, 0.16, 0xfacc15);
      b.box(-1.75, 2.55, 2.18, 0.68, 1.15, 0.12, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(-1.75, 4.35, 2.18, 0.52, 0.85, 0.12, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.65 });
      // Southern highland trees
      b.box(-3.9, 2.41, 2.5, 0.28, 1.45, 0.28, 0x78350f);
      b.box(-3.9, 3.86, 2.5, 1.35, 0.95, 1.35, 0x166534);
      return true;
    }

    // ==========================================
    // 🇸🇴 SOMALIA (+8)
    // ==========================================
    case 'so15fakhraldin': {
      // Mosque of Fakhr al-Din (1269 CE, Hamar Weyne, Mogadishu)
      b.box(0, 0, 0, 10.4, 0.72, 9.4, 0xe7d4b5); // Sun-warmed Hamar Weyne coral plaza
      b.box(0, 0.72, -0.4, 8.2, 0.35, 7.2, 0xf5efe6); // Raised coral-stone sanctuary terrace
      const coral = 0xf8fafc;
      const coralWarm = 0xf5efe6;
      const glaze = 0x0d9488;
      // Whitewashed medieval courtyard wall & arched entry portal
      b.box(0, 1.07, 3.3, 7.8, 1.25, 0.48, coralWarm);
      b.box(0, 1.07, 3.3, 1.65, 1.85, 0.65, coral);
      b.box(0, 1.15, 3.35, 0.92, 1.25, 0.7, 0x78350f); // Carved timber doorway
      b.box(-3.65, 1.07, 0.2, 0.48, 1.25, 6.4, coralWarm);
      b.box(3.65, 1.07, 0.2, 0.48, 1.25, 6.4, coralWarm);
      // Courtyard ablution pavilion & carved marble basin
      b.box(-2.15, 1.07, 1.85, 1.35, 0.65, 1.35, coral);
      b.box(-2.15, 1.65, 1.85, 0.85, 0.2, 0.85, 0x0284c7);
      // 1269 CE coral-rag rectangular prayer hall with glazed teal ceramic frieze
      b.box(0, 1.07, -1.15, 6.8, 3.25, 4.6, coral);
      b.box(0, 4.02, -1.15, 6.95, 0.34, 4.75, glaze);
      b.box(0, 4.36, -1.15, 6.85, 0.4, 4.65, coralWarm);
      // Pointed medieval coastal arches along the courtyard facade
      for (const ax of [-1.95, 0, 1.95]) {
        b.box(ax, 1.35, 1.18, 1.05, 1.85, 0.2, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      }
      // Iconic Left Dome: classic smooth hemispherical coral-stone dome
      b.box(-1.65, 4.76, -1.15, 2.55, 0.88, 2.55, coral);
      b.box(-1.65, 5.64, -1.15, 1.8, 0.78, 1.8, coralWarm);
      b.box(-1.65, 6.42, -1.15, 1.0, 0.52, 1.0, coral);
      b.box(-1.65, 6.94, -1.15, 0.18, 0.55, 0.18, 0xfacc15);
      // Iconic Right Dome: rare steeply fluted CONICAL cupola unique in East Africa!
      b.box(1.65, 4.76, -1.15, 2.45, 0.8, 2.45, coralWarm);
      b.box(1.65, 5.56, -1.15, 1.9, 0.95, 1.9, coral);
      b.box(1.65, 6.51, -1.15, 1.35, 0.98, 1.35, coralWarm);
      b.box(1.65, 7.49, -1.15, 0.82, 0.98, 0.82, coral);
      b.box(1.65, 8.47, -1.15, 0.38, 0.82, 0.38, coralWarm);
      b.box(1.65, 9.29, -1.15, 0.18, 0.58, 0.18, 0xfacc15);
      // Coastal palms shading old Hamar Weyne
      for (const px of [-4.25, 4.25]) {
        b.box(px, 0.72, -3.15, 0.32, 2.75, 0.32, 0x78350f);
        b.box(px, 3.47, -3.15, 1.85, 0.58, 1.85, 0x15803d);
      }
      return true;
    }

    case 'so15zeila': {
      // Masjid al-Qiblatayn of Zeila (7th Century Two-Mihrab Coral Ruins)
      b.box(0, 0, 0, 10.6, 0.72, 9.4, 0xfde68a); // Sun-bleached Zeila coastal sands
      b.box(0, 0.72, 3.65, 10.6, 0.32, 2.1, 0x06b6d4); // Shimmering Gulf of Aden surf
      b.box(0, 0.78, 2.65, 10.6, 0.22, 0.55, 0xbae6fd); // Gentle white sea foam
      // Ancient weathered coral-rag ruins foundation & Adal coastal dune terrace
      const coral = 0xf5efe6;
      const coralOld = 0xd6c7b2;
      b.box(-0.3, 0.72, -0.85, 7.8, 0.65, 6.0, coralOld);
      b.box(3.85, 0.72, -2.15, 2.4, 1.45, 3.8, 0xf59e0b); // Wind-sculpted coastal sand dune
      // Weathered stepped perimeter coral-stone walls (ruined heights for authenticity)
      b.box(-3.85, 1.37, -0.85, 0.68, 2.35, 5.6, coral);
      b.box(3.25, 1.37, -0.85, 0.68, 1.95, 5.6, coralOld);
      b.box(-1.65, 1.37, 1.8, 3.8, 1.65, 0.62, coral);
      b.box(2.15, 1.37, 1.8, 2.4, 1.45, 0.62, coralOld);
      // North wall with THE TWO ICONIC PROJECTING CORAL-STONE MIHRAB NICHES!
      b.box(-0.3, 1.37, -3.45, 7.5, 2.85, 0.68, coral);
      // Mihrab 1 (Left — facing Jerusalem): domed coral apse projection & glowing niche
      b.box(-1.85, 1.37, -4.15, 1.95, 3.05, 1.25, coralOld);
      b.box(-1.85, 4.42, -4.15, 1.45, 0.75, 1.0, coral);
      b.box(-1.85, 1.65, -3.08, 0.95, 1.75, 0.2, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Mihrab 2 (Right — facing Mecca): slightly taller pointed coral apse & glowing niche
      b.box(1.35, 1.37, -4.15, 2.05, 3.35, 1.25, coral);
      b.box(1.35, 4.72, -4.15, 1.5, 0.85, 1.0, coralOld);
      b.box(1.35, 1.65, -3.08, 0.98, 1.85, 0.2, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      // Weathered interior coral-stone arcade pillars & intact arch lintel
      for (const [px, pz, h] of [
        [-1.85, -1.05, 2.75],
        [-0.1, -1.05, 2.35],
        [1.65, -1.05, 2.85],
        [-1.85, 0.45, 1.95],
        [1.65, 0.45, 2.15],
      ]) {
        b.box(px, 1.37, pz, 0.58, h, 0.58, coral);
      }
      b.box(-0.95, 3.92, -1.05, 2.45, 0.45, 0.58, coralOld); // Remaining coral arch beam
      // Sunlit desert acacia & ancient fishing skiff along Zeila beach
      b.box(4.2, 2.17, -2.55, 0.3, 1.65, 0.3, 0x78350f);
      b.box(4.2, 3.82, -2.55, 1.75, 0.52, 1.65, 0x4d7c0f);
      return true;
    }

    case 'so15naasahablood': {
      // Naasa Hablood Iconic Symmetrical Twin Conical Peaks (Hargeisa)
      b.box(0, 0, 0, 10.8, 0.72, 9.4, 0xd97706); // Sun-baked northern Somali plateau
      b.box(0, 0.72, 2.95, 9.2, 0.18, 1.65, 0xfde68a); // Ancient caravan track
      // Shared elevated rocky pediment ridge & foothills
      b.box(0, 0.72, -0.95, 9.6, 1.25, 5.6, 0xb45309);
      b.box(-3.8, 1.97, -1.35, 2.2, 1.05, 3.4, 0x9a3412);
      b.box(3.8, 1.97, -1.35, 2.2, 1.05, 3.4, 0x9a3412);
      const ochre = 0xc2410c;
      const sandstone = 0xd97706;
      const sunsetTip = 0xf59e0b;
      // LEFT SYMMETRICAL CONICAL PEAK
      b.box(-2.25, 1.97, -0.95, 3.9, 1.25, 3.8, ochre);
      b.box(-2.25, 3.22, -0.95, 3.1, 1.2, 3.0, sandstone);
      b.box(-2.25, 4.42, -0.95, 2.3, 1.15, 2.2, ochre);
      b.box(-2.25, 5.57, -0.95, 1.55, 1.1, 1.5, sandstone);
      b.box(-2.25, 6.67, -0.95, 0.88, 0.98, 0.88, sunsetTip);
      b.box(-2.25, 7.65, -0.95, 0.42, 0.62, 0.42, 0xfde047);
      // RIGHT SYMMETRICAL CONICAL PEAK
      b.box(2.25, 1.97, -0.95, 3.9, 1.25, 3.8, ochre);
      b.box(2.25, 3.22, -0.95, 3.1, 1.2, 3.0, sandstone);
      b.box(2.25, 4.42, -0.95, 2.3, 1.15, 2.2, ochre);
      b.box(2.25, 5.57, -0.95, 1.55, 1.1, 1.5, sandstone);
      b.box(2.25, 6.67, -0.95, 0.88, 0.98, 0.88, sunsetTip);
      b.box(2.25, 7.65, -0.95, 0.42, 0.62, 0.42, 0xfde047);
      // Flat-topped umbrella acacias & nomadic caravan along the Hargeisa plain
      for (const [ax, az] of [
        [-3.85, 2.9],
        [3.75, 2.7],
        [0.15, 2.25],
      ]) {
        b.box(ax, 0.72, az, 0.28, 1.45, 0.28, 0x78350f);
        b.box(ax, 2.17, az, 1.85, 0.48, 1.65, 0x4d7c0f);
      }
      // Nomadic camel pair trekking past the twin peaks
      for (const [cx, cz] of [
        [-1.4, 3.1],
        [1.55, 3.25],
      ]) {
        b.box(cx, 0.9, cz, 0.88, 0.65, 0.42, 0xf59e0b);
        b.box(cx - 0.45, 1.32, cz, 0.32, 0.58, 0.28, 0xd97706);
      }
      return true;
    }

    case 'so15talehfort': {
      // Taleh Silsilat Dervish Citadel & 14 m Dar Ilalo Watchtower (Sool)
      b.box(0, 0, 0, 10.6, 0.75, 9.4, 0xd6c7b2); // Arid Nugaal limestone plateau
      b.box(-0.5, 0.75, -0.1, 8.8, 0.55, 7.6, 0xc2b299); // Raised rocky citadel shelf
      const gypsum = 0xf5efe6;
      const lime = 0xe7d4b5;
      const stoneDark = 0xa89476;
      // Massive Silsilat crenellated fortress curtain walls
      b.box(-0.8, 1.3, -2.75, 6.8, 2.65, 0.82, gypsum);
      b.box(-0.8, 1.3, 2.65, 6.8, 2.65, 0.82, gypsum);
      b.box(-3.85, 1.3, -0.05, 0.82, 2.65, 5.6, lime);
      b.box(2.25, 1.3, -0.05, 0.82, 2.65, 5.6, lime);
      // Arched fortified citadel gatehouse (front center)
      b.box(-0.8, 1.3, 2.85, 1.95, 3.15, 1.15, stoneDark);
      b.box(-0.8, 1.4, 2.98, 0.95, 1.75, 1.1, 0x292524);
      // Crenellations along front and back ramparts
      for (const cx of [-3.4, -2.3, -1.2, -0.1, 1.0, 2.0]) {
        b.box(cx, 3.95, -2.75, 0.48, 0.52, 0.62, gypsum);
        b.box(cx, 3.95, 2.65, 0.48, 0.52, 0.62, gypsum);
      }
      // Corner rounded stone bastions
      b.box(-3.85, 1.3, 2.65, 1.5, 3.05, 1.5, stoneDark);
      b.box(-3.85, 1.3, -2.75, 1.5, 3.05, 1.5, stoneDark);
      // Inner courtyard fortified storehouse & stone water cistern
      b.box(-1.65, 1.3, -0.55, 2.35, 1.65, 1.85, lime);
      b.box(0.55, 1.3, 0.55, 1.25, 0.78, 1.25, stoneDark);
      b.box(0.55, 1.92, 0.55, 0.75, 0.2, 0.75, 0x0284c7);
      // Iconic 14-meter tapered cylindrical Dar Ilalo Watchtower (right-back)
      b.box(3.35, 1.3, -1.15, 2.45, 2.75, 2.45, gypsum);
      b.box(3.35, 4.05, -1.15, 2.0, 2.45, 2.0, lime);
      b.box(3.35, 6.5, -1.15, 1.6, 2.05, 1.6, gypsum);
      b.box(3.35, 8.55, -1.15, 1.85, 0.48, 1.85, stoneDark); // Crenellated lookout crown
      b.box(3.35, 7.25, -0.32, 0.36, 0.68, 0.16, 0x292524); // Sentry slit
      b.box(3.35, 5.15, -0.12, 0.36, 0.68, 0.16, 0x292524);
      return true;
    }

    case 'so15iskushuban': {
      // Iskushuban Perennial Desert Oasis Waterfall & Date-Palm Canyon (Bari)
      b.box(0, 0, 0, 10.0, 0.48, 8.8, 0xd6b88d); // Golden Bari canyon floor
      // Shimmering emerald-turquoise oasis swimming pool (foreground-center)
      b.box(0, 0.48, 1.4, 6.2, 0.28, 4.2, 0x0d9488);
      b.box(0, 0.65, 1.1, 4.8, 0.16, 3.0, 0x2dd4bf);
      // Curving sun-baked golden karst limestone cliff amphitheater (back & flanks)
      const karst = 0xc2935b;
      const karstLight = 0xe7c89b;
      b.box(0, 0.48, -2.5, 9.2, 2.65, 2.8, karst);
      b.box(0, 3.13, -2.8, 8.6, 2.15, 2.2, karstLight);
      b.box(-3.8, 0.48, -0.3, 2.0, 3.45, 4.8, karst);
      b.box(3.8, 0.48, -0.3, 2.0, 3.45, 4.8, karst);
      // Multi-tier perennial spring waterfall spilling down stepped karst shelves
      b.box(0, 3.2, -1.65, 2.15, 2.15, 0.55, 0x38bdf8);
      b.box(0, 1.65, -1.25, 2.55, 1.65, 0.65, 0x7dd3fc);
      b.box(0, 0.68, -0.75, 2.95, 1.05, 0.75, 0xe0f2fe); // Sparkling white plunge mist
      // Lush emerald date-palm oasis groves lining the pools
      for (const [px, pz, h] of [
        [-3.2, 2.4, 2.6],
        [-2.2, 3.2, 2.1],
        [3.1, 2.2, 2.75],
        [2.3, 3.1, 2.2],
        [-2.7, -0.7, 2.3],
        [2.7, -0.7, 2.3],
      ]) {
        b.box(px, 0.48, pz, 0.28, h, 0.28, 0x78350f);
        b.box(px, 0.48 + h, pz, 1.65, 0.48, 1.65, 0x15803d);
        b.box(px, 0.48 + h + 0.36, pz, 0.95, 0.34, 0.95, 0x22c55e);
        b.box(px, 0.48 + h - 0.22, pz, 0.52, 0.26, 0.52, 0xf59e0b); // Golden date clusters
      }
      return true;
    }

    case 'so15eylfort': {
      // Eyl Daawad Cliff Fortress & Nugaal Gorge Cove (Nugaal, Puntland)
      // Turquoise Badey Indian Ocean cove (right & front)
      b.box(0, 0, 0, 10.0, 0.45, 8.8, 0x0284c7);
      b.box(1.5, 0.45, 1.6, 6.2, 0.14, 4.8, 0x22d3ee); // Glowing shallow coastal cove
      // Golden Badey beach sand crescent curving under the cliffs
      b.box(-0.6, 0.45, 1.8, 4.2, 0.26, 3.2, 0xfde68a);
      // Dramatic stratified ochre Nugaal canyon cliff headland (left & rear)
      b.box(-2.45, 0.45, -1.1, 4.8, 1.85, 6.0, 0xb45309);
      b.box(-2.65, 2.3, -1.4, 4.4, 1.65, 5.3, 0xd97706);
      b.box(1.85, 0.45, -2.85, 5.2, 2.45, 2.5, 0xb45309); // Opposite Nugaal gorge wall
      // Historic Daawad stone cliff fortress crowning the bluff
      const stone = 0xe7d4b5;
      const stoneDark = 0xa89476;
      b.box(-2.65, 3.95, -1.5, 3.4, 1.55, 3.2, stone);
      b.box(-2.65, 5.5, -1.5, 3.55, 0.32, 3.35, stoneDark);
      // Square lookout tower at sea-facing corner of Daawad Fort
      b.box(-1.55, 5.5, -0.55, 1.35, 1.75, 1.35, stone);
      b.box(-1.55, 7.25, -0.55, 1.48, 0.34, 1.48, stoneDark);
      b.box(-1.55, 6.25, 0.14, 0.36, 0.55, 0.14, 0x292524);
      // Colorful artisanal wooden fishing skiffs moored in Badey Cove
      b.box(1.9, 0.59, 1.85, 1.55, 0.38, 0.65, 0xf8fafc);
      b.box(1.9, 0.97, 1.85, 1.35, 0.18, 0.55, 0x2563eb);
      b.box(3.0, 0.59, 0.35, 1.4, 0.36, 0.6, 0xf59e0b);
      b.box(3.0, 0.95, 0.35, 1.2, 0.16, 0.5, 0x16a34a);
      return true;
    }

    case 'so15merca': {
      // Merca Coral-Stone Old Town Sea Gate & Harbor Lighthouse (Lower Shabelle)
      b.box(0, 0, 0, 10.6, 0.72, 9.4, 0x0284c7); // Indian Ocean surf base
      b.box(0, 0.72, -1.15, 10.4, 0.68, 6.8, 0xfde68a); // Golden shoreline & town terrace
      // Rolling amber coastal sand dunes rising behind Merca Old Town
      b.box(-1.25, 1.4, -3.35, 8.2, 1.75, 2.4, 0xf59e0b);
      b.box(-1.7, 3.15, -3.75, 5.8, 1.15, 1.5, 0xd97706);
      // Gleaming whitewashed Benadir coral-stone townhouses & sea-gate arch
      const white = 0xf8fafc;
      const cream = 0xf5efe6;
      b.box(-2.95, 1.4, -0.25, 2.65, 2.85, 2.9, white);
      b.box(0.55, 1.4, -0.25, 2.65, 2.65, 2.9, cream);
      // Iconic arched whitewashed Sea Gate bridging the old town alley
      b.box(-1.2, 2.95, -0.15, 1.85, 1.35, 1.85, white);
      b.box(-2.95, 1.9, 1.24, 0.78, 1.1, 0.16, 0x78350f); // Carved Swahili-Somali timber door
      b.box(0.55, 1.9, 1.24, 0.78, 1.1, 0.16, 0x0d9488); // Painted teal shuttered portal
      b.box(-2.95, 4.25, -0.25, 2.8, 0.34, 3.05, 0xcbd5e1);
      b.box(0.55, 4.05, -0.25, 2.8, 0.34, 3.05, 0xcbd5e1);
      b.box(-2.95, 4.59, -0.45, 1.55, 0.82, 1.55, white); // Coastal rooftop cupola
      // Slender red-and-white striped Merca Harbor Lighthouse (right headland)
      b.box(3.55, 1.4, 0.55, 1.65, 1.55, 1.65, white);
      b.box(3.55, 2.95, 0.55, 1.35, 1.4, 1.35, 0xdc2626);
      b.box(3.55, 4.35, 0.55, 1.12, 1.35, 1.12, white);
      b.box(3.55, 5.7, 0.55, 0.92, 1.25, 0.92, 0xdc2626);
      b.box(3.55, 6.95, 0.55, 1.22, 0.28, 1.22, 0x1e293b);
      b.box(3.55, 7.23, 0.55, 0.78, 0.78, 0.78, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 });
      b.box(3.55, 8.01, 0.55, 0.88, 0.45, 0.88, 0xb91c1c);
      // Coastal palms
      b.box(-4.45, 1.4, 1.25, 0.3, 2.25, 0.3, 0x78350f);
      b.box(-4.45, 3.65, 1.25, 1.65, 0.52, 1.65, 0x16a34a);
      return true;
    }

    case 'so15kismayo': {
      // Kismayo & Bajuni Coral Islands — Medieval Pillar Ruins & Lateen Dhow
      b.box(0, 0, 0, 10.8, 0.95, 9.6, 0x0284c7); // Deep Indian Ocean
      b.box(0, 0.95, 0, 9.6, 0.42, 8.4, 0x22d3ee); // Luminous Bajuni turquoise coral reef shallows
      // Underwater vibrant coral reef bommies visible in the clear lagoon
      for (const [rx, rz, col] of [
        [-2.8, 3.2, 0xf43f5e],
        [0.4, 3.3, 0xf59e0b],
        [3.6, -2.5, 0xa855f7],
      ]) {
        b.box(rx, 1.15, rz, 1.35, 0.48, 1.25, col);
      }
      // Powdery white-sand equatorial island cay (left-back)
      b.box(-1.55, 1.22, -1.05, 6.4, 0.82, 5.6, 0xfef9c3);
      b.box(-1.65, 2.04, -1.15, 5.1, 0.65, 4.4, 0x16a34a); // Lush island greenery
      // Historic Koyama Island coral-rag pillar tomb monument & medieval mosque arch
      const coral = 0xf5efe6;
      const coralShade = 0xd6c7b2;
      b.box(-1.95, 2.69, -1.25, 2.85, 1.35, 2.45, coralShade);
      b.box(-1.95, 4.04, -1.25, 2.15, 0.36, 1.75, coral);
      b.box(-1.15, 2.69, -1.25, 0.88, 4.25, 0.88, coral); // Tall fluted medieval coral pillar
      b.box(-1.15, 6.94, -1.25, 1.05, 0.45, 1.05, coralShade);
      b.box(-3.25, 2.69, -0.55, 1.45, 1.95, 1.45, coral); // Adjacent coral ruin archway
      // Swaying equatorial coconut palms framing the island
      for (const [px, pz, h] of [
        [-3.4, -2.3, 2.65],
        [-3.2, 0.45, 2.15],
        [0.2, -2.45, 2.35],
      ]) {
        b.box(px, 2.69, pz, 0.3, h, 0.3, 0x78350f);
        b.box(px, 2.69 + h, pz, 1.95, 0.58, 1.95, 0x15803d);
      }
      // Graceful traditional wooden Indian Ocean dhow with sweeping triangular lateen sail (right-front)
      b.box(2.35, 1.3, 1.75, 3.15, 0.72, 1.2, 0x78350f);
      b.box(3.8, 1.55, 1.75, 0.82, 0.58, 0.75, 0x92400e);
      b.box(2.25, 2.02, 1.75, 0.18, 3.45, 0.18, 0x451a03);
      b.box(2.25, 2.6, 1.75, 2.45, 0.75, 0.16, 0xf8fafc);
      b.box(2.45, 3.35, 1.75, 1.92, 0.75, 0.16, 0xf1f5f9);
      b.box(2.65, 4.1, 1.75, 1.35, 0.75, 0.16, 0xf8fafc);
      b.box(2.85, 4.85, 1.75, 0.72, 0.62, 0.16, 0xf1f5f9);
      return true;
    }

    // ==========================================
    // 🇸🇸 SOUTH SUDAN (+8)
    // ==========================================
    case 'ss15johngarang': {
      // Dr. John Garang Mausoleum & Freedom Square (Juba)
      b.box(0, 0, 0, 10.6, 0.72, 9.6, 0xd6d3d1); // Freedom Square ceremonial plaza
      b.box(0, 0.72, 0.35, 9.2, 0.32, 8.2, 0xe7e5e4);
      b.box(0, 1.04, 2.45, 2.05, 0.14, 3.4, 0xb91c1c); // Ceremonial red-carpet promenade
      // Stepped white marble mausoleum podium
      const white = 0xf8fafc;
      const gold = 0xeab308;
      b.box(0, 1.04, -1.0, 6.4, 0.62, 5.4, 0x78716c);
      b.box(0, 1.66, -1.0, 5.4, 0.55, 4.6, white);
      // Flanking civic ceremonial colonnade walls framing Freedom Square
      for (const sx of [-4.1, 4.1]) {
        b.box(sx, 1.04, -1.5, 1.15, 2.35, 4.4, 0xf1f5f9);
        b.box(sx, 3.39, -1.5, 1.32, 0.35, 4.6, gold);
      }
      // Four bold white modernist corner support pillars
      for (const [cx, cz] of [
        [-2.05, -2.7],
        [2.05, -2.7],
        [-2.05, 0.7],
        [2.05, 0.7],
      ]) {
        b.box(cx, 2.21, cz, 0.52, 2.85, 0.52, white);
        b.box(cx, 4.76, cz, 0.65, 0.32, 0.65, gold);
      }
      // Polished dark-granite founder's tomb & glowing gold accent inside pavilion
      b.box(0, 2.21, -1.0, 2.35, 0.82, 1.45, 0x1c1917);
      b.box(0, 3.03, -1.0, 1.75, 0.28, 0.95, gold, { emissive: 0xca8a04, emissiveIntensity: 0.45 });
      // Signature stepped white-and-gold pyramidal ceremonial canopy roof
      b.box(0, 5.06, -1.0, 5.7, 0.55, 4.9, white);
      b.box(0, 5.61, -1.0, 4.4, 0.65, 3.7, gold);
      b.box(0, 6.26, -1.0, 3.05, 0.65, 2.6, white);
      b.box(0, 6.91, -1.0, 1.65, 0.6, 1.45, gold);
      b.box(0, 7.51, -1.0, 0.65, 0.72, 0.65, white);
      // Twin tall Freedom Square flagpoles with South Sudan's vibrant colors
      for (const fx of [-3.75, 3.75]) {
        b.box(fx, 1.04, 2.65, 0.18, 4.25, 0.18, 0x94a3b8);
        const dir = fx < 0 ? 0.6 : -0.6;
        b.box(fx + dir, 4.9, 2.65, 1.1, 0.22, 0.08, 0x1c1917);
        b.box(fx + dir, 4.68, 2.65, 1.1, 0.22, 0.08, 0xdc2626);
        b.box(fx + dir, 4.46, 2.65, 1.1, 0.22, 0.08, 0x16a34a);
        b.box(fx + (fx < 0 ? 0.28 : -0.28), 4.68, 2.66, 0.4, 0.64, 0.1, 0x2563eb);
      }
      return true;
    }

    case 'ss15mundaricamp': {
      // Terekeka Mundari Cattle Camps along the White Nile
      b.box(0, 0, 0, 10.6, 0.72, 9.4, 0xa16207); // Sun-baked Nile floodplain camp earth
      b.box(0, 0.72, 3.6, 10.6, 0.34, 2.15, 0x0284c7); // Shimmering White Nile riverbank
      b.box(0, 0.72, -1.65, 9.4, 0.32, 4.8, 0xca8a04); // Raised pastoral terrace
      // Handcrafted iconic white Ankole-Watusi long-horned cattle (3 sculpted bulls!)
      const coat = 0xf8fafc;
      const horn = 0xd6d3d1;
      for (const [cx, cz, scale] of [
        [-2.25, 1.05, 1.05],
        [0.45, 1.65, 0.9],
        [3.15, 1.2, 0.85],
      ]) {
        b.box(cx, 1.25, cz, 1.75 * scale, 0.95 * scale, 0.78 * scale, coat);
        b.box(cx - 0.58 * scale, 0.72, cz + 0.24 * scale, 0.24 * scale, 0.58 * scale, 0.24 * scale, coat);
        b.box(cx - 0.58 * scale, 0.72, cz - 0.24 * scale, 0.24 * scale, 0.58 * scale, 0.24 * scale, coat);
        b.box(cx + 0.58 * scale, 0.72, cz + 0.24 * scale, 0.24 * scale, 0.58 * scale, 0.24 * scale, coat);
        b.box(cx + 0.58 * scale, 0.72, cz - 0.24 * scale, 0.24 * scale, 0.58 * scale, 0.24 * scale, coat);
        b.box(cx - 1.05 * scale, 1.48, cz, 0.58 * scale, 0.58 * scale, 0.52 * scale, 0xf1f5f9);
        // Dramatic sweeping 2-meter lyre-shaped horns curving skyward!
        b.box(cx - 1.15 * scale, 2.02, cz + 0.58 * scale, 0.2 * scale, 0.68 * scale, 0.9 * scale, horn);
        b.box(cx - 1.15 * scale, 2.02, cz - 0.58 * scale, 0.2 * scale, 0.68 * scale, 0.9 * scale, horn);
        b.box(cx - 1.15 * scale, 2.65, cz + 0.9 * scale, 0.18 * scale, 0.92 * scale, 0.22 * scale, 0xfef3c7);
        b.box(cx - 1.15 * scale, 2.65, cz - 0.9 * scale, 0.18 * scale, 0.92 * scale, 0.22 * scale, 0xfef3c7);
      }
      // Three conical thatched Nilotic riverfront tukuls (back)
      for (const [tx, tz, sc] of [
        [-2.75, -2.35, 1.05],
        [0.25, -2.65, 0.85],
        [2.85, -2.15, 1.0],
      ]) {
        b.box(tx, 1.04, tz, 2.2 * sc, 1.35 * sc, 2.2 * sc, 0xd6c7b2);
        b.box(tx, 1.04 + 1.35 * sc, tz, 2.75 * sc, 0.65 * sc, 2.75 * sc, 0xb45309);
        b.box(tx, 1.04 + 2.0 * sc, tz, 1.8 * sc, 0.68 * sc, 1.8 * sc, 0xca8a04);
        b.box(tx, 1.04 + 2.68 * sc, tz, 0.82 * sc, 0.62 * sc, 0.82 * sc, 0x92400e);
      }
      // Glowing protective dung-ash fire mounds & ethereal golden twilight smoke plumes!
      for (const [fx, fz] of [
        [-0.35, -0.45],
        [2.35, 0.35],
      ]) {
        b.box(fx, 0.72, fz, 1.45, 0.55, 1.45, 0x78716c);
        b.box(fx, 1.27, fz, 0.68, 0.45, 0.68, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.8 });
        b.box(fx, 2.05, fz, 0.92, 0.95, 0.92, 0xfef3c7, { opacity: 0.55 });
        b.box(fx + 0.25, 3.05, fz - 0.1, 1.35, 0.95, 1.25, 0xfde68a, { opacity: 0.42 });
        b.box(fx + 0.52, 4.0, fz - 0.2, 1.65, 0.85, 1.45, 0xfef9c3, { opacity: 0.3 });
      }
      return true;
    }

    case 'ss15yeicathedral': {
      // Yei Emmanuel Cathedral & Lush Equatoria Greenbelt Hills
      b.box(0, 0, 0, 9.8, 0.52, 9.0, 0x15803d); // Verdant Greenbelt hills
      b.box(0, 0.52, -0.3, 8.2, 0.42, 7.2, 0x16a34a); // Elevated cathedral lawn
      b.box(-0.4, 0.94, 2.8, 1.85, 0.14, 2.5, 0xb45309); // Laterite-red entry path
      const brick = 0xb91c1c;
      const brickDark = 0x991b1b;
      const cream = 0xfef3c7;
      // Warm hand-fired laterite-brick cathedral nave & cream stone trim
      b.box(-0.7, 0.94, -0.45, 4.5, 2.65, 4.9, brick);
      b.box(-0.7, 2.25, -0.45, 4.64, 0.22, 5.04, cream);
      // Steep pitched terracotta roof
      b.box(-0.7, 3.59, -0.45, 4.75, 0.55, 5.15, brickDark);
      b.box(-0.7, 4.14, -0.45, 3.3, 0.55, 4.95, 0xc2410c);
      b.box(-0.7, 4.69, -0.45, 1.65, 0.48, 4.8, brickDark);
      // Welcoming arched portico & glowing sanctuary stained-glass lancets
      b.box(-0.7, 0.94, 2.35, 2.75, 1.65, 0.78, cream);
      b.box(-0.7, 1.05, 2.76, 1.05, 1.25, 0.14, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(-0.7, 2.85, 2.04, 1.15, 0.85, 0.16, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.65 });
      // Tall red-brick corner bell tower crowned with white belfry & cross (right)
      b.box(2.55, 0.94, 0.65, 1.65, 3.65, 1.65, brick);
      b.box(2.55, 4.59, 0.65, 1.45, 1.45, 1.45, cream);
      b.box(2.55, 4.85, 1.4, 0.68, 0.95, 0.14, 0x292524);
      b.box(2.55, 6.04, 0.65, 1.55, 0.55, 1.55, brickDark);
      b.box(2.55, 6.59, 0.65, 0.85, 0.75, 0.85, 0xc2410c);
      b.box(2.55, 7.34, 0.65, 0.16, 0.85, 0.16, 0xfacc15);
      // Lush Equatoria mango & mahogany groves framing the cathedral
      for (const [tx, tz] of [
        [-3.9, 2.2],
        [-3.9, -2.5],
        [3.9, -2.2],
      ]) {
        b.box(tx, 0.52, tz, 0.34, 1.85, 0.34, 0x78350f);
        b.box(tx, 2.37, tz, 1.85, 1.25, 1.85, 0x166534);
        b.box(tx, 3.25, tz, 1.2, 0.55, 1.2, 0x22c55e);
      }
      return true;
    }

    case 'ss15boyahills': {
      // Boya Hills Granite Kopje Villages (Eastern Equatoria)
      b.box(0, 0, 0, 10.0, 0.48, 8.8, 0xca8a04); // Golden Eastern Equatoria savanna
      // Stepped hand-stacked dry-stone retaining terraces climbing the kopje
      const rock = 0x78716c;
      const rockLight = 0xa8a29e;
      const stoneWall = 0xd6c7b2;
      b.box(0, 0.48, -0.45, 8.6, 1.15, 6.8, rock);
      b.box(-0.3, 1.63, -0.95, 6.8, 1.15, 5.2, stoneWall);
      b.box(-0.7, 2.78, -1.45, 5.0, 1.05, 3.8, rockLight);
      // Colossal weathered granite kopje boulders towering over the village!
      b.box(-2.45, 3.83, -1.85, 2.65, 2.35, 2.35, rock);
      b.box(-2.45, 6.18, -1.85, 1.75, 0.95, 1.65, rockLight);
      b.box(1.15, 3.83, -2.35, 2.25, 1.75, 1.95, rockLight);
      b.box(1.15, 5.58, -2.35, 1.35, 0.72, 1.25, rock);
      b.box(-0.4, 2.78, -2.7, 1.85, 2.05, 1.65, 0x57534e);
      // Three circular Larim mud-and-thatch hilltop dwellings wedged between boulders
      for (const [hx, hy, hz, sc] of [
        [1.45, 2.78, -0.1, 1.0],
        [-1.35, 1.63, 1.15, 0.92],
        [2.65, 1.63, 1.4, 0.85],
      ]) {
        b.box(hx, hy, hz, 1.55 * sc, 0.95 * sc, 1.55 * sc, 0xc2935b);
        b.box(hx, hy + 0.95 * sc, hz, 2.0 * sc, 0.52 * sc, 2.0 * sc, 0xa16207);
        b.box(hx, hy + 1.47 * sc, hz, 1.25 * sc, 0.55 * sc, 1.25 * sc, 0xb45309);
        b.box(hx, hy + 2.02 * sc, hz, 0.52 * sc, 0.42 * sc, 0.52 * sc, 0x78350f);
      }
      // Woven elevated grain basket & savanna umbrella acacia below
      b.box(0.55, 1.63, 1.5, 0.72, 0.82, 0.72, 0xd97706);
      b.box(-3.8, 0.48, 2.6, 0.28, 1.45, 0.28, 0x78350f);
      b.box(-3.8, 1.93, 2.6, 1.65, 0.42, 1.45, 0x4d7c0f);
      return true;
    }

    case 'ss15malakalport': {
      // Malakal White Nile Port & Sobat River Confluence (Upper Nile)
      b.box(0, 0, 0, 10.6, 0.72, 9.4, 0x0369a1);
      b.box(2.4, 0.72, 1.95, 5.6, 0.24, 4.9, 0x7dd3fc); // Creamy-silted Sobat confluence plume
      b.box(-1.6, 0.72, 2.25, 5.6, 0.22, 4.7, 0x0ea5e9);
      // Palm-lined Malakal riverfront embankment & red-brick colonial port arcade (back)
      b.box(0, 0.72, -2.4, 10.4, 0.95, 4.4, 0xca8a04);
      b.box(0, 1.67, -0.35, 10.4, 0.38, 0.55, 0x78716c); // Stone quay retaining wall
      const brick = 0xb91c1c;
      const cream = 0xfef3c7;
      b.box(-1.85, 1.67, -2.45, 5.6, 2.45, 2.85, brick);
      b.box(2.85, 1.67, -2.75, 2.75, 1.75, 2.35, 0xe7d4b5); // Historic riverfront customs warehouse
      b.box(2.85, 3.42, -2.75, 3.0, 0.45, 2.6, 0x475569);
      // Shaded white arched riverfront veranda colonnade
      for (const px of [-4.15, -2.65, -1.15, 0.35]) {
        b.box(px, 1.67, -0.82, 0.38, 2.25, 0.38, cream);
      }
      b.box(-1.85, 3.92, -2.1, 5.95, 0.48, 3.55, 0x475569);
      b.box(-1.85, 4.4, -2.1, 4.3, 0.55, 2.35, 0x64748b);
      // Weathered timber Nile steamer pier jutting into the confluence
      b.box(2.25, 1.08, 1.15, 1.65, 0.35, 3.5, 0x78350f);
      for (const pz of [0.25, 1.45, 2.55]) {
        b.box(1.6, 0.72, pz, 0.26, 0.65, 0.26, 0x451a03);
        b.box(2.9, 0.72, pz, 0.26, 0.65, 0.26, 0x451a03);
      }
      // Classic two-deck white White Nile paddle-steamer riverboat moored beside the quay!
      b.box(-1.35, 0.88, 2.05, 4.15, 0.68, 1.55, 0x991b1b);
      b.box(-1.35, 1.56, 2.05, 3.65, 0.98, 1.4, 0xf8fafc);
      b.box(-1.15, 2.54, 2.05, 2.65, 0.88, 1.2, 0xf1f5f9);
      b.box(-0.7, 3.42, 2.05, 0.42, 1.15, 0.42, 0x1c1917);
      b.box(-0.7, 4.57, 2.05, 0.65, 0.48, 0.65, 0xe2e8f0, { opacity: 0.65 });
      b.box(-3.25, 1.15, 2.05, 0.52, 0.88, 1.68, 0xd97706);
      // Riverfront palms
      for (const px of [4.35, -4.55]) {
        b.box(px, 1.67, -2.05, 0.32, 2.25, 0.32, 0x78350f);
        b.box(px, 3.92, -2.05, 1.75, 0.55, 1.75, 0x15803d);
      }
      return true;
    }

    case 'ss15kodokpalace': {
      // Kodok (Fashoda) Royal Capital of the Shilluk Kingdom (Upper Nile)
      b.box(0, 0, 0, 10.6, 0.72, 9.6, 0x15803d); // Fertile west-bank Nile meadow
      b.box(0, 0.72, 3.65, 10.6, 0.32, 2.1, 0x0284c7); // Shimmering White Nile shore
      // Royal swept earth courtyard & woven reed enclosure palisade
      const reed = 0xca8a04;
      b.box(0, 0.72, -0.75, 8.4, 0.48, 6.6, 0xd6a676);
      b.box(-4.0, 1.2, -0.75, 0.42, 1.55, 6.2, reed);
      b.box(4.0, 1.2, -0.75, 0.42, 1.55, 6.2, reed);
      b.box(0, 1.2, -3.75, 8.2, 1.55, 0.42, reed);
      b.box(-2.35, 1.2, 2.15, 3.4, 1.55, 0.42, reed);
      b.box(2.35, 1.2, 2.15, 3.4, 1.55, 0.42, reed);
      // Grand tall steeply-pitched royal Reth (King) ceremonial pavilion at center!
      b.box(0, 1.2, -1.15, 3.35, 1.75, 3.25, 0xf5efe6);
      b.box(0, 1.5, 0.52, 0.85, 1.25, 0.16, 0x991b1b);
      b.box(0, 2.95, -1.15, 4.0, 0.82, 3.85, 0xa16207);
      b.box(0, 3.77, -1.15, 2.95, 0.92, 2.85, 0xb45309);
      b.box(0, 4.69, -1.15, 1.95, 0.95, 1.85, 0xa16207);
      b.box(0, 5.64, -1.15, 1.05, 0.95, 0.98, 0x92400e);
      b.box(0, 6.59, -1.15, 0.24, 1.15, 0.24, 0xfacc15);
      // Three flanking Shilluk royal guard & council tukuls
      for (const [tx, tz] of [
        [-2.65, 0.45],
        [2.65, 0.45],
        [-2.75, -2.35],
      ]) {
        b.box(tx, 1.2, tz, 1.75, 1.1, 1.75, 0xe7d4b5);
        b.box(tx, 2.3, tz, 2.25, 0.62, 2.25, 0xb45309);
        b.box(tx, 2.92, tz, 1.35, 0.62, 1.35, 0xa16207);
        b.box(tx, 3.54, tz, 0.55, 0.52, 0.55, 0x78350f);
      }
      // Historic 1898 Fashoda brick river-post bastion (back-right) & riverside canoe
      b.box(2.75, 1.2, -2.35, 1.85, 1.65, 1.85, 0xb91c1c);
      b.box(2.75, 2.85, -2.35, 2.0, 0.34, 2.0, 0xd6c7b2);
      b.box(2.2, 0.92, 3.65, 2.45, 0.4, 0.65, 0x78350f);
      return true;
    }

    case 'ss15lakeno': {
      // Lake No — Birthplace & Twin-River Confluence of the White Nile (Unity State)
      b.box(0, 0, 0, 10.8, 0.95, 9.6, 0x0369a1); // Luminous wide Lake No lagoon
      // Y-shaped brighter turquoise confluence currents (Bahr el Ghazal + Bahr el Jebel -> White Nile)
      b.box(-2.35, 0.95, 1.75, 4.8, 0.3, 2.0, 0x38bdf8);
      b.box(2.35, 0.95, 1.75, 4.8, 0.3, 2.0, 0x22d3ee);
      b.box(0, 0.95, -1.65, 2.95, 0.32, 5.8, 0x0ea5e9);
      // Floating emerald papyrus reed islets framing the river junction
      for (const [ix, iz, sx, sz] of [
        [-3.35, -1.85, 3.8, 4.5],
        [3.35, -1.85, 3.8, 4.5],
        [0.0, 3.15, 4.2, 2.8],
      ]) {
        b.box(ix, 0.95, iz, sx, 0.78, sz, 0x15803d);
        b.box(ix, 1.73, iz, sx * 0.78, 1.05, sz * 0.74, 0x16a34a);
      }
      // Lakeside fisherman's thatched stilt shelter on the east reed island
      b.box(3.35, 2.78, -2.05, 1.75, 1.15, 1.75, 0x92400e);
      b.box(3.35, 3.93, -2.05, 2.25, 0.65, 2.25, 0xb45309);
      b.box(3.35, 4.58, -2.05, 1.25, 0.58, 1.25, 0xa16207);
      // Tall waving papyrus stalks & blooming pink Nile water lilies
      for (const [rx, rz] of [
        [-3.6, -1.15],
        [-2.5, -2.65],
        [3.5, -0.85],
        [2.6, -3.15],
        [-0.95, 3.25],
        [1.05, 3.05],
      ]) {
        b.box(rx, 1.73, rz, 0.24, 2.05, 0.24, 0x4d7c0f);
        b.box(rx, 3.78, rz, 0.92, 0.45, 0.92, 0x65a30d);
      }
      for (const [lx, lz] of [
        [-1.35, 0.35],
        [1.45, -0.35],
        [-0.4, 1.85],
      ]) {
        b.box(lx, 1.22, lz, 0.72, 0.16, 0.72, 0x22c55e);
        b.box(lx, 1.38, lz, 0.34, 0.3, 0.34, 0xf472b6);
      }
      // Pair of graceful wading Grey Crowned Cranes on the west reed isle
      for (const [cx, cz] of [
        [-2.45, -0.55],
        [-3.45, -2.45],
      ]) {
        b.box(cx, 1.73, cz, 0.18, 1.05, 0.18, 0x1e293b);
        b.box(cx, 2.78, cz, 0.62, 0.58, 0.78, 0x94a3b8);
        b.box(cx, 3.36, cz + 0.3, 0.24, 0.78, 0.24, 0xf8fafc);
        b.box(cx, 4.14, cz + 0.3, 0.42, 0.32, 0.42, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      }
      // Wooden fishing dugout canoe gliding across Lake No
      b.box(0.45, 1.22, 0.15, 2.55, 0.45, 0.68, 0x78350f);
      b.box(0.35, 1.67, 0.15, 0.45, 0.75, 0.45, 0xea580c);
      return true;
    }

    case 'ss15southernpark': {
      // Southern National Park & Sue River Ironstone Falls (Western Equatoria)
      b.box(0, 0, 0, 10.0, 0.48, 8.8, 0x166534); // Lush Congo-Nile watershed woodland
      // Rust-red ironstone bedrock ledges flanking the rocky Sue River gorge
      const ironstone = 0x9a3412;
      b.box(-3.1, 0.48, -0.55, 3.6, 1.85, 7.2, ironstone);
      b.box(3.1, 0.48, -0.55, 3.6, 1.55, 7.2, ironstone);
      b.box(-3.1, 2.33, -0.55, 3.4, 0.32, 7.0, 0x15803d); // Grassy clearing above falls
      b.box(3.1, 2.03, -0.55, 3.4, 0.32, 7.0, 0x15803d);
      // Stepping Sue River white-water cascades surging through the center
      b.box(0, 1.75, -2.55, 2.9, 0.85, 2.5, 0x0284c7);
      b.box(0, 1.15, -0.8, 2.9, 0.75, 1.5, 0x38bdf8);
      b.box(0, 0.52, 1.45, 3.2, 0.65, 3.8, 0x0ea5e9);
      b.box(0, 1.55, -1.25, 2.2, 0.35, 0.55, 0xe0f2fe); // White waterfall lip
      b.box(0, 0.92, 0.1, 2.4, 0.45, 0.75, 0xe0f2fe); // Foaming cascade splash
      // Towering mahogany gallery rainforest canopies on both riverbanks
      for (const [tx, ty, tz, h] of [
        [-3.6, 2.65, -2.4, 2.45],
        [-3.8, 2.65, 1.5, 2.0],
        [3.4, 2.35, -2.1, 2.55],
        [3.6, 2.35, 1.4, 2.1],
      ]) {
        b.box(tx, ty, tz, 0.42, h, 0.42, 0x573b24);
        b.box(tx, ty + h, tz, 2.25, 0.95, 2.15, 0x15803d);
        b.box(tx, ty + h + 0.75, tz, 1.45, 0.58, 1.45, 0x22c55e);
      }
      // Sculpted tawny-chestnut Lord Derby's Giant Eland on the left rocky clearing
      b.box(-2.45, 3.18, -0.1, 1.35, 0.75, 0.62, 0xb45309);
      b.box(-2.85, 2.65, -0.1, 0.2, 0.58, 0.45, 0x78350f);
      b.box(-2.05, 2.65, -0.1, 0.2, 0.58, 0.45, 0x78350f);
      b.box(-1.65, 3.65, -0.1, 0.45, 0.52, 0.38, 0x92400e); // Head & dewlap
      b.box(-1.55, 4.17, 0.1, 0.12, 0.65, 0.12, 0x292524); // Spiral horns
      b.box(-1.55, 4.17, -0.3, 0.12, 0.65, 0.12, 0x292524);
      return true;
    }

    // ==========================================
    // 🇹🇱 TIMOR-LESTE (+8)
    // ==========================================
    case 'tl15palaciogoverno': {
      // Palácio do Governo (Government Palace of Dili)
      b.box(0, 0, 0, 10.8, 0.68, 9.4, 0x15803d); // Lush waterfront palace lawns
      b.box(0, 0.68, 3.7, 10.8, 0.28, 1.85, 0x0284c7); // Sparkling Dili Bay edge
      b.box(0, 0.68, 1.45, 9.6, 0.34, 2.9, 0xe7e5e4); // Ceremonial front esplanade
      const white = 0xf8fafc;
      const cream = 0xf1f5f9;
      const terra = 0xb91c1c;
      // Symmetrical elongated gleaming white Portuguese Neo-Classical wings
      b.box(0, 1.02, -1.7, 9.2, 2.85, 3.45, white);
      // Flanking projecting corner pavilions
      b.box(-4.0, 1.02, -0.85, 1.65, 2.95, 2.15, cream);
      b.box(4.0, 1.02, -0.85, 1.65, 2.95, 2.15, cream);
      // Graceful front colonnaded loggia arches along both wings
      for (const cx of [-2.9, -2.05, 2.05, 2.9]) {
        b.box(cx, 1.02, 0.18, 0.3, 2.65, 0.36, cream);
      }
      // Prominent projecting central Neo-Classical pediment portico & grand steps
      b.box(0, 1.02, 0.35, 3.15, 3.45, 1.55, white);
      b.box(0, 1.02, 1.35, 2.45, 0.38, 0.72, 0xd6d3d1);
      for (const px of [-1.15, -0.38, 0.38, 1.15]) {
        b.box(px, 1.02, 1.15, 0.3, 2.95, 0.3, cream);
      }
      b.box(0, 1.75, 0.85, 1.6, 1.45, 0.18, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Crimson terracotta hipped palace roofs & central classical gable
      b.box(0, 3.87, -1.7, 9.6, 0.62, 3.8, terra);
      b.box(0, 4.49, -1.7, 8.0, 0.58, 2.45, 0x991b1b);
      b.box(0, 4.47, 0.35, 3.35, 0.62, 1.7, white);
      b.box(0, 5.09, 0.35, 2.05, 0.52, 1.35, terra);
      // Tall ceremonial flagpole with Timor-Leste's crimson, gold & black flag
      b.box(0, 1.02, 2.45, 0.16, 3.45, 0.16, 0xd6d3d1);
      b.box(0.58, 4.05, 2.45, 1.08, 0.6, 0.08, 0xdc2626);
      b.box(0.25, 4.05, 2.46, 0.38, 0.6, 0.1, 0xfacc15);
      b.box(0.16, 4.05, 2.47, 0.24, 0.44, 0.1, 0x1c1917);
      // Waterfront coastal palms flanking the palace
      for (const px of [-4.6, 4.6]) {
        b.box(px, 0.68, 2.15, 0.32, 2.35, 0.32, 0x78350f);
        b.box(px, 3.03, 2.15, 1.75, 0.55, 1.75, 0x16a34a);
      }
      return true;
    }

    case 'tl15tasitolu': {
      // Tasi Tolu Peace Park, Three Saline Lagoons & Uma Lulik Chapel (Dili West)
      b.box(0, 0, 0, 10.6, 0.72, 9.4, 0xe7d4b5); // Coastal sandy plain
      // THE THREE SHIMMERING SALT LAGOONS OF TASI TOLU (Rose, Turquoise, Azure!)
      b.box(-3.1, 0.72, 2.45, 3.05, 0.28, 3.05, 0xf43f5e); // Rose-pink halophilic salt lagoon
      b.box(0.2, 0.72, 2.65, 3.05, 0.28, 2.85, 0x06b6d4); // Luminous turquoise middle lagoon
      b.box(3.45, 0.72, 2.35, 2.85, 0.28, 3.15, 0x0284c7); // Deep azure third lagoon
      // Grassy coastal ridge rising behind the three lakes + white pilgrimage staircase
      b.box(0, 0.72, -1.8, 10.0, 1.75, 4.7, 0x4d7c0f);
      b.box(-1.5, 2.47, -2.2, 5.6, 1.35, 3.7, 0x15803d);
      b.box(-2.2, 1.15, 0.35, 1.35, 1.35, 1.45, 0xf8fafc); // White hillside stairway
      // Gleaming white hillside Peace Statue atop stepped circular podium (left-back)
      const white = 0xf8fafc;
      b.box(-2.2, 3.82, -2.2, 2.65, 0.55, 2.65, white);
      b.box(-2.2, 4.37, -2.2, 1.55, 1.3, 1.55, 0xe2e8f0);
      b.box(-2.2, 5.67, -2.2, 0.72, 1.9, 0.62, white);
      b.box(-2.2, 7.57, -2.2, 0.45, 0.48, 0.45, white);
      b.box(-2.2, 6.95, -2.2, 1.65, 0.28, 0.3, white);
      // Traditional open-air steep-roofed Timorese Uma Lulik Independence Pavilion (right-back)
      b.box(2.25, 2.47, -1.75, 3.25, 0.48, 2.75, 0xe7e5e4);
      for (const [cx, cz] of [
        [1.0, -2.8],
        [3.5, -2.8],
        [1.0, -0.7],
        [3.5, -0.7],
      ]) {
        b.box(cx, 2.95, cz, 0.28, 1.65, 0.28, 0x78350f);
      }
      b.box(2.25, 4.6, -1.75, 3.65, 0.75, 3.15, 0xb45309);
      b.box(2.25, 5.35, -1.75, 2.45, 0.95, 2.15, 0x92400e);
      b.box(2.25, 6.3, -1.75, 1.25, 1.05, 1.1, 0x78350f);
      b.box(2.25, 7.35, -1.75, 0.26, 0.82, 0.26, 0xfacc15);
      return true;
    }

    case 'tl15balibofort': {
      // Balibo 17th-Century Portuguese Hilltop Fort (Bobonaro)
      b.box(0, 0, 0, 10.0, 0.55, 9.0, 0x15803d); // Lush Bobonaro mountain base
      b.box(0, 0.55, 0, 8.6, 1.15, 7.6, 0x16a34a); // Elevated hilltop plateau
      const lime = 0xf8fafc;
      const limeOld = 0xe7e5e4;
      const terra = 0xb91c1c;
      // Thick 17th-century whitewashed limestone fort ramparts
      b.box(0, 1.7, -2.55, 6.4, 1.75, 0.68, lime);
      b.box(0, 1.7, 2.55, 6.4, 1.75, 0.68, lime);
      b.box(-2.95, 1.7, 0, 0.68, 1.75, 5.2, limeOld);
      b.box(2.95, 1.7, 0, 0.68, 1.75, 5.2, limeOld);
      // Four projecting star-corner cannon bastions
      b.corners(3.05, 1.7, 1.55, 1.95, 1.55, lime);
      // Antique dark-iron coastal cannons perched on the front bastions
      b.box(-3.05, 3.65, 3.25, 0.34, 0.34, 1.15, 0x1c1917);
      b.box(3.05, 3.65, 3.25, 0.34, 0.34, 1.15, 0x1c1917);
      // Arched fort entrance gateway (front center)
      b.box(0, 1.7, 2.75, 1.55, 2.25, 0.85, limeOld);
      b.box(0, 1.78, 2.85, 0.78, 1.35, 0.88, 0x78350f);
      // Restored white Governor's Heritage Manor inside the fort courtyard
      b.box(0, 1.7, -0.45, 3.7, 1.95, 2.65, lime);
      b.box(0, 2.05, 0.92, 0.88, 1.05, 0.14, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 3.65, -0.45, 4.15, 0.55, 3.05, terra);
      b.box(0, 4.2, -0.45, 2.75, 0.52, 1.95, 0x991b1b);
      // Tropical palms rising from the fortified hillside
      b.box(-3.8, 0.55, -3.1, 0.28, 2.25, 0.28, 0x78350f);
      b.box(-3.8, 2.8, -3.1, 1.45, 0.48, 1.45, 0x166534);
      return true;
    }

    case 'tl15maubisse': {
      // Maubisse Highland Pousada & Terraced Coffee Hills (Ainaro)
      b.box(0, 0, 0, 10.0, 0.55, 9.0, 0x166534); // Central Ainaro mountain slopes
      // Stepped circular emerald highland knoll ringed with Arabica coffee terraces
      b.box(0, 0.55, -0.15, 8.2, 1.1, 7.2, 0x15803d);
      b.box(0, 1.65, -0.25, 6.2, 1.1, 5.4, 0x16a34a);
      // Red coffee-cherry accents tucked along the terraced slopes
      for (const [cx, cy, cz] of [
        [-3.2, 1.65, 1.8],
        [-1.8, 1.65, 2.5],
        [2.2, 1.65, 2.2],
        [3.3, 1.65, 0.6],
      ]) {
        b.box(cx, cy, cz, 0.72, 0.52, 0.72, 0x14532d);
        b.box(cx, cy + 0.35, cz + 0.2, 0.24, 0.22, 0.24, 0xdc2626);
      }
      // Storybook 1950s whitewashed Pousada de Maubisse crowning the summit!
      const white = 0xf8fafc;
      const terra = 0xb91c1c;
      b.box(0, 2.75, -0.35, 4.5, 0.38, 3.8, 0xa8a29e); // Circular stone veranda terrace
      b.box(0, 3.13, -0.45, 3.6, 1.85, 2.8, white);
      b.box(0, 3.4, 0.98, 1.15, 1.05, 0.14, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 4.98, -0.45, 4.05, 0.55, 3.25, terra);
      b.box(0, 5.53, -0.45, 2.65, 0.55, 2.15, 0x991b1b);
      b.box(0, 6.08, -0.45, 1.2, 0.42, 1.05, terra);
      // Two traditional steep conical thatched Mambai highland huts on lower slope
      for (const [mx, mz] of [
        [-3.1, 2.3],
        [3.15, 2.1],
      ]) {
        b.box(mx, 0.55, mz, 1.45, 0.85, 1.45, 0xd6c7b2);
        b.box(mx, 1.4, mz, 1.9, 0.55, 1.9, 0xa16207);
        b.box(mx, 1.95, mz, 1.15, 0.62, 1.15, 0x92400e);
        b.box(mx, 2.57, mz, 0.48, 0.52, 0.48, 0x78350f);
      }
      // Tall misty highland eucalyptus / casuarina pines
      for (const [px, pz] of [
        [-3.4, -2.3],
        [3.4, -2.3],
      ]) {
        b.box(px, 1.65, pz, 0.28, 2.45, 0.28, 0x78350f);
        b.box(px, 4.1, pz, 1.35, 1.35, 1.35, 0x166534);
        b.box(px, 5.45, pz, 0.78, 0.85, 0.78, 0x15803d);
      }
      return true;
    }

    case 'tl15lifauoecusse': {
      // Lifau 1515 Bronze Caravel Monument & Savu Sea Beach (Oecusse Exclave)
      b.box(0, 0, 0, 10.6, 0.72, 9.4, 0x0284c7); // Sparkling Savu Sea
      b.box(0, 0.72, 2.55, 10.6, 0.24, 2.8, 0x38bdf8); // Shallow surf
      b.box(0, 0.72, -1.25, 10.4, 0.68, 6.2, 0xfde68a); // Sunlit Lifau golden beach
      // Circular stepped stone commemorative monument plaza & 500th-anniversary colonnade arc
      b.box(0, 1.4, -0.75, 7.2, 0.55, 5.2, 0xd6d3d1);
      b.box(0, 1.95, -0.75, 5.8, 0.45, 4.1, 0xe7e5e4);
      b.box(0, 1.4, -3.55, 5.6, 1.35, 0.58, 0xcbd5e1); // Curved commemorative stone wall
      // Iconic handcrafted AGED-BRONZE 16th-Century Portuguese Caravel Ship!
      const bronze = 0x78350f;
      const patina = 0x0f766e;
      const brass = 0xd97706;
      b.box(0, 2.4, -0.75, 5.2, 1.15, 1.85, bronze); // Main carved ship hull
      b.box(-2.75, 2.8, -0.75, 1.35, 0.95, 1.35, 0x92400e); // Swept bow & forecastle
      b.box(1.95, 3.55, -0.75, 1.55, 1.05, 1.75, bronze); // Raised stern castle
      // Main mast, foremast & mizzen mast
      b.box(-0.15, 3.55, -0.75, 0.24, 4.35, 0.24, 0x451a03);
      b.box(-1.95, 3.55, -0.75, 0.2, 3.25, 0.2, 0x451a03);
      b.box(1.85, 4.6, -0.75, 0.18, 2.25, 0.18, 0x451a03);
      // Billowing bronze-patina square mainsail with Order of Christ crimson cross!
      b.box(-0.15, 4.5, -0.5, 2.75, 2.35, 0.28, patina);
      b.box(-0.15, 5.55, -0.32, 0.38, 1.35, 0.14, 0xdc2626);
      b.box(-0.15, 5.55, -0.32, 1.25, 0.38, 0.14, 0xdc2626);
      // Fore & mizzen billowing bronze sails + golden masthead pennant
      b.box(-1.95, 4.3, -0.5, 1.55, 1.75, 0.24, brass);
      b.box(1.85, 5.0, -0.5, 1.2, 1.35, 0.22, patina);
      b.box(-0.15, 7.9, -0.75, 0.95, 0.3, 0.12, 0xfacc15);
      // Sculpted bronze landing figures welcoming on the beach plaza
      for (const fx of [-3.65, 3.65]) {
        b.box(fx, 1.4, 1.15, 0.48, 1.25, 0.48, bronze);
        b.box(fx, 2.65, 1.15, 0.36, 0.38, 0.36, brass);
      }
      // Coastal Oecusse palms
      for (const px of [-4.4, 4.4]) {
        b.box(px, 1.4, -3.1, 0.32, 2.45, 0.32, 0x78350f);
        b.box(px, 3.85, -3.1, 1.75, 0.55, 1.75, 0x15803d);
      }
      return true;
    }

    case 'tl15ilekerekere': {
      // Ile Kére Kére Uplifted Sea-Cliff Rock Art Sanctuary (Tutuala, Lautém)
      b.box(0, 0, 0, 10.0, 0.45, 8.8, 0x0284c7); // Turquoise Banda Sea below cliff
      b.box(0, 0.45, 2.45, 9.6, 0.16, 2.9, 0x22d3ee); // Glowing reef shelf
      // Uplifted coral-limestone cliff terrace & towering natural overhang shelter
      const lime = 0xe7d4b5;
      const limeDark = 0xb89c72;
      b.box(0, 0.45, -1.2, 8.8, 1.15, 5.2, limeDark);
      // Deep recessed rock-art gallery back wall & flanking karst buttresses
      b.box(0, 1.6, -2.65, 7.6, 3.25, 1.65, lime);
      b.box(-3.65, 1.6, -0.95, 1.65, 3.65, 3.4, limeDark);
      b.box(3.65, 1.6, -0.95, 1.65, 3.65, 3.4, limeDark);
      // Dramatic jutting natural limestone overhang roof shielding the ancient paintings
      b.box(0, 4.85, -1.15, 8.8, 1.25, 4.6, lime);
      b.box(0, 6.1, -1.55, 8.2, 0.72, 3.8, 0x15803d); // Tropical jungle crown atop cliff
      // Glowing crimson-ochre Austronesian rock art pictographs across the inner wall!
      const ochre = 0xdc2626;
      const sunGold = 0xf59e0b;
      // Radiant sunburst motif (center-left)
      b.box(-1.35, 3.15, -1.78, 0.95, 0.95, 0.14, ochre, { emissive: 0xb91c1c, emissiveIntensity: 0.5 });
      b.box(-1.35, 3.35, -1.74, 0.42, 0.42, 0.14, sunGold, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      // Ceremonial Austronesian sailing boat pictograph (center-right)
      b.box(1.25, 2.65, -1.78, 1.85, 0.42, 0.14, ochre, { emissive: 0xb91c1c, emissiveIntensity: 0.5 });
      b.box(1.25, 3.07, -1.78, 0.26, 0.95, 0.14, ochre, { emissive: 0xb91c1c, emissiveIntensity: 0.5 });
      b.box(1.75, 3.15, -1.78, 0.72, 0.55, 0.14, sunGold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Ancestral dancing figure & hand stencil motifs
      b.box(-0.1, 2.35, -1.78, 0.42, 0.88, 0.14, ochre, { emissive: 0xb91c1c, emissiveIntensity: 0.45 });
      // Hanging tropical vines & cliff-top trees of Nino Konis Santana National Park
      for (const [tx, tz] of [
        [-2.8, -1.6],
        [0.4, -2.1],
        [2.9, -1.5],
      ]) {
        b.box(tx, 6.82, tz, 0.34, 1.25, 0.34, 0x78350f);
        b.box(tx, 7.9, tz, 1.75, 0.82, 1.65, 0x16a34a);
      }
      return true;
    }

    case 'tl15manatuto': {
      // Manatuto Hilltop Chapel & Laclo River Steel Truss Bridge
      b.box(0, 0, 0, 10.6, 0.42, 9.0, 0x0284c7); // Laclo River mouth & Wetar Strait
      b.box(0.5, 0.42, 1.6, 9.8, 0.16, 4.4, 0x38bdf8); // Wide braided river channel
      // Sandy eastern bank & dramatic green coastal hill on left-back
      b.box(4.2, 0.42, 0.4, 2.0, 1.25, 7.4, 0x15803d);
      b.box(-3.2, 0.42, -1.1, 4.2, 1.85, 6.4, 0x16a34a);
      b.box(-3.3, 2.27, -1.7, 3.4, 1.35, 4.6, 0x15803d); // Terraced hilltop summit
      // Gleaming white Manatuto Hilltop Chapel overlooking the bay!
      const white = 0xf8fafc;
      const roof = 0xb91c1c;
      b.box(-3.3, 3.62, -1.7, 2.15, 1.55, 2.75, white);
      b.box(-3.3, 5.17, -1.7, 2.35, 0.48, 2.95, roof);
      b.box(-3.3, 5.65, -1.7, 1.35, 0.45, 2.8, 0x991b1b);
      b.box(-3.3, 3.62, -0.15, 0.92, 2.35, 0.65, white); // Bell gable
      b.box(-3.3, 5.97, -0.15, 0.16, 0.72, 0.16, 0xfacc15); // Summit cross
      b.box(-3.3, 3.82, 0.2, 0.48, 0.85, 0.12, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Sweeping Multi-Span Silver Steel Truss Bridge crossing the Laclo River!
      const steel = 0xcbd5e1;
      const pier = 0x78716c;
      for (const px of [-2.4, 0.3, 3.0]) {
        b.box(px, 0.42, 1.95, 0.68, 1.45, 1.65, pier); // Concrete river piers
      }
      b.box(0.5, 1.72, 1.95, 9.6, 0.32, 1.55, 0x475569); // Highway deck
      // Twin overhead steel truss spans (chords + vertical truss struts)
      for (const zEdge of [1.22, 2.68]) {
        b.box(0.3, 3.15, zEdge, 7.6, 0.24, 0.2, steel); // Top steel chord
        for (const sx of [-3.3, -2.1, -0.9, 0.3, 1.5, 2.7, 3.9]) {
          b.box(sx, 2.04, zEdge, 0.22, 1.15, 0.2, steel);
        }
      }
      // Overhead cross-bracing beams
      for (const cx of [-2.1, 0.3, 2.7]) {
        b.box(cx, 3.15, 1.95, 0.24, 0.2, 1.65, 0x94a3b8);
      }
      return true;
    }

    case 'tl15matebian': {
      // Mount Matebian (2,316 m) Serrated Sacred Limestone Massif (Baucau)
      b.box(0, 0, 0, 10.2, 0.55, 9.0, 0x166534); // Lush eastern Baucau foothills
      b.box(0, 0.55, -0.1, 8.8, 1.15, 7.4, 0x15803d);
      // Cathedral-like pale-grey & slate serrated karst limestone massif
      const karst = 0x94a3b8;
      const karstDark = 0x64748b;
      const karstLight = 0xcbd5e1;
      b.box(0, 1.7, -0.35, 7.4, 1.55, 5.4, karstDark);
      b.box(-0.15, 3.25, -0.55, 6.0, 1.55, 4.1, karst);
      // Dramatic serrated triple-tooth limestone cathedral crags!
      // Central highest pinnacle (2,316 m)
      b.box(-0.15, 4.8, -0.65, 2.35, 1.65, 2.25, karstLight);
      b.box(-0.15, 6.45, -0.65, 1.45, 1.35, 1.45, karst);
      b.box(-0.15, 7.8, -0.65, 0.85, 0.72, 0.85, karstLight);
      // Left serrated crag spire
      b.box(-2.25, 4.8, -0.45, 1.65, 1.45, 1.65, karstDark);
      b.box(-2.25, 6.25, -0.45, 0.95, 1.05, 0.95, karst);
      // Right serrated crag spire
      b.box(2.05, 4.8, -0.75, 1.75, 1.35, 1.75, karstDark);
      b.box(2.05, 6.15, -0.75, 1.0, 0.95, 1.0, karstLight);
      // Sacred gleaming white summit cross & pilgrimage shrine at 2,316 m!
      b.box(-0.15, 8.52, -0.65, 0.24, 1.25, 0.24, 0xf8fafc, { emissive: 0xe2e8f0, emissiveIntensity: 0.45 });
      b.box(-0.15, 9.25, -0.65, 0.82, 0.22, 0.22, 0xf8fafc, { emissive: 0xe2e8f0, emissiveIntensity: 0.45 });
      // Swirling translucent silver-white highland cloud ribbons hugging the karst cliffs
      b.box(-2.45, 4.1, 1.65, 3.1, 0.62, 1.35, 0xf8fafc, { opacity: 0.65 });
      b.box(2.55, 4.65, 1.35, 2.85, 0.58, 1.25, 0xf1f5f9, { opacity: 0.6 });
      b.box(0.0, 5.25, -2.55, 4.2, 0.65, 1.2, 0xf8fafc, { opacity: 0.55 });
      // Small highland Makasae village thatched huts nestled in the lower Quelicai valley
      for (const hx of [-2.85, 2.75]) {
        b.box(hx, 0.55, 3.15, 1.05, 0.65, 1.05, 0xd6c7b2);
        b.box(hx, 1.2, 3.15, 1.35, 0.55, 1.35, 0xa16207);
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
