import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for 13 Asia & Middle East countries:
// Singapore, Malaysia, Philippines, Sri Lanka, Nepal, Maldives, Taiwan,
// Oman, Qatar, Georgia, Uzbekistan, Laos, and Bhutan (57 models)
export function buildAsiaMiddleEastVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇸🇬 SINGAPORE
    // ==========================================
    case 'marinabaysands': {
      b.box(0, 0, 2.8, 13.0, 0.5, 4.8, 0x0284c7); // Marina Bay waterfront
      b.box(0, 0, -1.8, 13.0, 0.85, 5.2, 0x334155); // promenade
      const glass = 0xbae6fd;
      const frame = 0x475569;
      // Three iconic gently sloping hotel towers
      for (const tx of [-3.6, 0, 3.6]) {
        b.box(tx, 0.85, -1.4, 2.1, 4.2, 2.4, frame);
        b.box(tx, 5.05, -1.6, 2.0, 4.2, 2.0, glass);
        b.box(tx, 2.5, -0.15, 1.4, 6.2, 0.12, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      }
      // Iconic boat-shaped cantilevered SkyPark deck + glowing infinity pool!
      b.box(0.5, 9.25, -1.6, 12.2, 0.95, 2.6, 0xe2e8f0);
      b.box(5.8, 9.45, -1.6, 2.4, 0.75, 1.8, 0xf8fafc); // cantilevered prow!
      b.box(0, 10.2, -1.6, 9.4, 0.25, 1.5, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.85 }); // infinity pool!
      // Tiny palms along rooftop garden
      for (const px of [-4.2, 4.2]) {
        b.box(px, 10.2, -1.6, 0.65, 0.85, 0.65, 0x22c55e);
      }
      return true;
    }

    case 'supertrees': {
      b.box(0, 0, 0, 12.6, 0.75, 11.4, 0x14532d); // lush Gardens by the Bay park
      // Three luminous futuristic vertical-garden Supertrees!
      const trees = [
        { x: -3.6, z: 0.6, h: 6.4, r: 3.4 },
        { x: 0.2, z: -1.4, h: 8.6, r: 4.6 },
        { x: 3.8, z: 1.0, h: 6.0, r: 3.2 },
      ];
      for (const t of trees) {
        b.box(t.x, 0.75, t.z, 1.6, t.h * 0.55, 1.6, 0x15803d); // living plant trunk
        b.box(t.x, 0.75 + t.h * 0.55, t.z, 1.1, t.h * 0.45, 1.1, 0x9333ea, { emissive: 0xa855f7, emissiveIntensity: 0.65 });
        // Flaring glowing magenta-violet canopy crown!
        b.box(t.x, 0.75 + t.h, t.z, t.r, 0.65, t.r, 0xd946ef, { emissive: 0xe879f9, emissiveIntensity: 0.9 });
        b.box(t.x, 1.4 + t.h, t.z, t.r * 0.68, 0.4, t.r * 0.68, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.75 });
      }
      // Suspended OCBC Skyway linking the Supertrees!
      b.box(0.0, 5.2, 0.4, 7.6, 0.35, 0.8, 0xf8fafc, { emissive: 0xbae6fd, emissiveIntensity: 0.55 });
      return true;
    }

    case 'jewelchangi': {
      b.box(0, 0, 0, 12.4, 0.7, 12.4, 0x1e293b);
      // Terraced indoor tropical Forest Valley!
      b.box(0, 0.7, 0, 9.6, 1.6, 9.6, 0x15803d);
      b.box(0, 2.3, 0, 7.6, 1.4, 7.6, 0x16a34a);
      b.box(0, 0.7, 0, 4.4, 0.45, 4.4, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.6 }); // splash pool
      // Faceted glass toroidal dome shell (cutaway view showing Rain Vortex!)
      const glass = 0xbae6fd;
      for (const [dx, dz] of [[-4.8, 0], [4.8, 0], [0, -4.8], [0, 4.8]]) {
        b.box(dx, 0.7, dz, 1.6, 5.6, 5.8, glass, { opacity: 0.42 });
      }
      b.box(0, 6.3, 0, 10.6, 0.8, 10.6, 0xe0f2fe, { opacity: 0.52 });
      // Soaring 40 m HSBC Rain Vortex indoor waterfall plunging straight down the center!
      b.box(0, 0.9, 0, 1.6, 6.2, 1.6, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 1.0, opacity: 0.88 });
      b.box(0, 6.5, 0, 2.8, 0.7, 2.8, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.85 });
      return true;
    }

    case 'merlion': {
      b.box(0, 0, 0, 12.4, 0.55, 11.4, 0x0284c7); // Marina Bay water
      b.box(-2.4, 0.55, 0, 5.8, 1.2, 6.4, 0x94a3b8); // waterfront viewing pier
      const white = 0xf8fafc;
      const mane = 0xe2e8f0;
      // Sculpted gleaming white Merlion (fish body + curling tail + proud lion head)!
      b.box(-2.4, 1.75, 0, 3.0, 1.6, 2.6, 0xcbd5e1); // pedestal
      b.box(-2.6, 3.35, 0, 2.4, 3.0, 2.2, white); // curving fish-scale torso
      b.box(-3.6, 3.35, 0, 1.4, 1.6, 1.6, mane); // tail curl
      b.box(-2.0, 6.35, 0, 2.6, 2.6, 2.6, mane); // sculpted lion mane
      b.box(-1.0, 6.65, 0, 1.4, 1.8, 1.8, white); // lion snout facing east
      // Sparkling curved water jet arc spouting across Marina Bay!
      b.box(0.4, 7.0, 0, 1.8, 0.55, 0.55, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.9 });
      b.box(2.0, 5.4, 0, 1.5, 2.2, 0.55, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.85 });
      b.box(3.2, 2.2, 0, 1.2, 3.6, 0.65, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.8 });
      b.box(3.5, 0.55, 0, 2.6, 0.35, 2.6, 0xf0f9ff); // bay splash rings
      return true;
    }

    // ==========================================
    // 🇲🇾 MALAYSIA
    // ==========================================
    case 'petronas': {
      b.box(0, 0, 0, 12.2, 0.75, 10.6, 0x15803d); // KLCC Park
      b.box(0, 0.75, 0, 9.2, 0.5, 6.2, 0x475569); // podium plaza
      const steel = 0xe2e8f0;
      const glow = 0xbae6fd;
      // Iconic 452 m twin 8-pointed-star stainless-steel skyscrapers!
      for (const tx of [-2.8, 2.8]) {
        b.box(tx, 1.25, 0, 2.8, 5.2, 2.8, steel);
        b.box(tx, 1.25, 0, 3.2, 5.2, 1.8, glow); // star-fluted facet
        b.box(tx, 6.45, 0, 2.2, 3.0, 2.2, steel);
        b.box(tx, 9.45, 0, 1.4, 2.0, 1.4, 0xf8fafc);
        b.box(tx, 11.45, 0, 0.45, 2.4, 0.45, 0xf8fafc, { emissive: 0x7dd3fc, emissiveIntensity: 0.8 }); // twin spires!
      }
      // Iconic double-decker suspended Skybridge at floors 41–42!
      b.box(0, 5.6, 0, 3.4, 0.85, 1.1, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.85 });
      b.box(-1.0, 4.0, 0, 0.25, 2.0, 0.25, 0xcbd5e1); // V-legs
      b.box(1.0, 4.0, 0, 0.25, 2.0, 0.25, 0xcbd5e1);
      return true;
    }

    case 'batucaves': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0x475569);
      // Towering 400M-year-old limestone hill & dark Cathedral Cave portal!
      b.box(-0.6, 0.75, -2.6, 11.2, 8.8, 4.6, 0x64748b);
      b.box(-0.6, 9.55, -2.6, 10.6, 1.2, 4.4, 0x15803d); // jungle cap
      b.box(-1.0, 4.2, -0.3, 4.4, 4.6, 1.6, 0x0f172a); // yawning cave mouth!
      // Vivid 272-step Rainbow Staircase climbing straight into the cave!
      const rainbow = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x38bdf8, 0xa855f7];
      rainbow.forEach((col, i) => {
        b.box(-1.0, 0.75 + i * 0.62, 4.2 - i * 0.72, 3.8, 0.62, 0.85, col);
      });
      // Colossal 42.7 m gleaming golden statue of Lord Murugan on the right!
      const gold = 0xfacc15;
      b.box(3.8, 0.75, 2.2, 2.4, 1.4, 2.4, 0xb45309); // ornate pedestal
      b.box(3.8, 2.15, 2.2, 1.6, 4.8, 1.4, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(3.8, 6.95, 2.2, 1.2, 1.6, 1.2, 0xfde047); // crowned head
      b.box(5.0, 2.15, 2.2, 0.3, 7.6, 0.3, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.75 }); // golden Vel spear!
      return true;
    }

    case 'penanggeorgetown': {
      b.box(0, 0, 0, 12.6, 0.8, 11.4, 0x15803d);
      // Iconic 7-tier white-and-gold Kek Lok Si Pagoda on left!
      const tiers = [
        { w: 4.0, h: 1.4, col: 0xf8fafc },
        { w: 3.4, h: 1.3, col: 0xfef3c7 },
        { w: 2.8, h: 1.2, col: 0xf8fafc },
        { w: 2.2, h: 1.1, col: 0xfef3c7 },
        { w: 1.6, h: 1.0, col: 0xfacc15 },
      ];
      let y = 0.8;
      for (const t of tiers) {
        b.box(-2.2, y, -1.4, t.w, t.h, t.w, t.col);
        b.box(-2.2, y + t.h, -1.4, t.w + 0.5, 0.35, t.w + 0.5, 0xdc2626);
        y += t.h + 0.35;
      }
      b.box(-2.2, y, -1.4, 0.75, 2.2, 0.75, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 }); // Burmese gold spire
      // Pastel Peranakan Straits-Chinese shophouses of George Town on right
      for (const [hx, col] of [[2.2, 0x38bdf8], [4.2, 0xfb7185]]) {
        b.box(hx, 0.8, 2.0, 1.9, 3.0, 3.0, col);
        b.box(hx, 3.8, 2.0, 2.1, 0.8, 3.2, 0xc2410c);
      }
      return true;
    }

    case 'kinabalu': {
      b.box(0, 0, 0, 12.6, 1.2, 11.4, 0x15803d); // Borneo emerald jungle
      b.box(0, 1.2, -0.4, 10.6, 2.2, 8.8, 0x166534); // highland cloud forest
      const granite = 0x94a3b8;
      const pale = 0xcbd5e1;
      // Serrated pale-granite massif of Mount Kinabalu (Low's Peak + Donkey's Ears)!
      b.box(0, 3.4, -0.8, 8.6, 3.2, 6.2, granite);
      b.box(-1.2, 6.6, -1.0, 4.4, 3.4, 3.8, pale); // Low's Peak summit
      b.box(-1.2, 10.0, -1.0, 2.0, 1.6, 2.0, 0xe2e8f0);
      b.box(3.2, 6.6, -0.6, 1.2, 2.8, 1.2, pale); // Donkey's Ear 1
      b.box(4.6, 6.6, -1.2, 1.1, 2.5, 1.1, pale); // Donkey's Ear 2
      // Wispy Borneo cloud collar floating around mid-mountain
      b.box(-3.6, 5.0, 2.4, 4.2, 0.65, 2.0, 0xf8fafc, { opacity: 0.78 });
      b.box(3.2, 4.4, 2.8, 3.8, 0.6, 1.8, 0xf8fafc, { opacity: 0.75 });
      return true;
    }

    case 'langkawiskybridge': {
      b.box(0, 0, 3.4, 12.6, 0.55, 4.2, 0x0284c7); // Andaman Sea
      // Twin emerald tropical rainforest peaks of Gunung Mat Cincang
      b.box(-3.8, 0.55, -1.6, 4.8, 5.4, 5.2, 0x15803d);
      b.box(3.8, 0.55, -1.6, 4.8, 5.4, 5.2, 0x16a34a);
      // Iconic inclined 82 m single steel pylon suspending the curved Sky Bridge!
      b.box(0, 0.55, -2.4, 1.1, 10.4, 1.1, 0xe2e8f0);
      // Curved pedestrian skywalk floating dramatically across the jungle ravine!
      b.box(-2.8, 5.6, -0.2, 3.4, 0.45, 1.4, 0xf8fafc);
      b.box(0, 5.6, 0.7, 3.8, 0.45, 1.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      b.box(2.8, 5.6, -0.2, 3.4, 0.45, 1.4, 0xf8fafc);
      // Suspension cables fanning from top pylon down to curved walkway
      for (const cx of [-2.6, 0, 2.6]) {
        b.box(cx * 0.5, 8.2, -1.0, 0.16, 4.2, 0.16, 0xcbd5e1);
      }
      return true;
    }

    // ==========================================
    // 🇵🇭 PHILIPPINES
    // ==========================================
    case 'elnido': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4); // Electric-emerald Palawan lagoon!
      b.box(0, 0.55, 0.6, 8.8, 0.15, 7.6, 0x22d3ee, { opacity: 0.7 });
      // Towering dark limestone karst spires draped in lush jungle!
      const spires = [
        { x: -4.2, z: -2.4, w: 3.2, h: 7.4 },
        { x: 4.0, z: -2.8, w: 3.4, h: 8.2 },
        { x: -4.4, z: 2.6, w: 2.6, h: 4.8 },
        { x: 0.2, z: -4.0, w: 3.6, h: 6.2 },
      ];
      for (const s of spires) {
        b.box(s.x, 0.55, s.z, s.w, s.h, s.w * 0.85, 0x334155);
        b.box(s.x, 0.55 + s.h, s.z, s.w * 0.88, 1.1, s.w * 0.78, 0x15803d);
      }
      // Classic wooden Filipino bangka outrigger boat gliding into Big Lagoon!
      b.box(0.6, 0.55, 2.2, 1.1, 0.55, 3.6, 0xf8fafc);
      b.box(0.6, 0.65, 2.2, 3.4, 0.15, 0.25, 0x92400e); // bamboo outrigger crossbars
      b.box(-1.0, 0.55, 2.2, 0.2, 0.2, 3.2, 0xb45309);
      b.box(2.2, 0.55, 2.2, 0.2, 0.2, 3.2, 0xb45309);
      return true;
    }

    case 'chocolatehills': {
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0x15803d); // Bohol lush emerald valley
      // Cluster of symmetrical cocoa-brown Chocolate Hills karst domes!
      const hills = [
        { x: -3.6, z: -2.6, r: 4.0, h: 3.6 },
        { x: 1.6, z: -3.0, r: 4.4, h: 4.2 },
        { x: -1.0, z: 1.0, r: 4.2, h: 3.8 },
        { x: 4.0, z: 1.6, r: 3.4, h: 3.2 },
        { x: -4.4, z: 2.8, r: 3.2, h: 2.8 },
      ];
      for (const h of hills) {
        b.box(h.x, 0.75, h.z, h.r, h.h * 0.45, h.r, 0x78350f);
        b.box(h.x, 0.75 + h.h * 0.45, h.z, h.r * 0.72, h.h * 0.35, h.r * 0.72, 0x92400e);
        b.box(h.x, 0.75 + h.h * 0.8, h.z, h.r * 0.42, h.h * 0.25, h.r * 0.42, 0xa16207);
      }
      // Hilltop observation viewing deck on front-right mound
      b.box(4.0, 4.0, 1.6, 1.8, 0.85, 1.8, 0xf8fafc);
      return true;
    }

    case 'banaueterraces': {
      // Stepped 2,000-year-old Ifugao amphitheater emerald rice terraces!
      const steps = [
        { y: 0, z: 2.6, w: 12.2, d: 5.6, col: 0x15803d },
        { y: 1.2, z: 0.6, w: 11.4, d: 5.0, col: 0x22c55e },
        { y: 2.4, z: -1.0, w: 10.6, d: 4.4, col: 0x4ade80 },
        { y: 3.6, z: -2.4, w: 9.8, d: 3.6, col: 0x16a34a },
        { y: 4.8, z: -3.6, w: 8.8, d: 2.6, col: 0x15803d },
      ];
      for (const s of steps) {
        b.box(0, s.y, s.z, s.w, 1.2, s.d, 0x78716c); // hand-laid stone retaining walls
        b.box(0, s.y + 1.15, s.z, s.w - 0.3, 0.25, s.d - 0.3, s.col); // flooded jade rice paddies
      }
      // Traditional thatched pyramidal Ifugao mountain Bale hut on stilts!
      b.box(3.4, 1.35, 3.6, 1.8, 1.2, 1.8, 0x78350f);
      b.box(3.4, 2.55, 3.6, 2.6, 2.0, 2.6, 0xa16207);
      b.box(3.4, 4.55, 3.6, 1.2, 1.2, 1.2, 0x854d0e);
      return true;
    }

    case 'mayonvolcano': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0x15803d); // Albay green plains
      // Earth's most symmetrical volcanic cone — Mount Mayon!
      const tiers = [
        { w: 9.2, h: 1.8, col: 0x166534 },
        { w: 7.2, h: 1.8, col: 0x475569 },
        { w: 5.2, h: 1.8, col: 0x57534e },
        { w: 3.4, h: 1.7, col: 0x64748b },
        { w: 1.8, h: 1.4, col: 0x44403c },
      ];
      let y = 0.75;
      for (const t of tiers) {
        b.box(-1.0, y, -1.6, t.w, t.h, t.w, t.col);
        y += t.h;
      }
      // Gentle volcanic crater glow & white steam plume
      b.box(-1.0, y, -1.6, 1.1, 0.45, 1.1, 0xf97316, { emissive: 0xef4444, emissiveIntensity: 0.85 });
      b.box(-0.6, y + 0.8, -1.6, 2.0, 1.1, 1.8, 0xf8fafc, { opacity: 0.78 });
      // Historic stone Cagsawa Church belfry ruin in foreground!
      b.box(3.8, 0.75, 3.2, 2.2, 3.6, 2.2, 0xd6cfc2);
      b.box(3.8, 4.35, 3.2, 1.6, 1.2, 1.6, 0xb8ad9e);
      return true;
    }

    case 'boracay': {
      b.box(0, 0, 1.8, 12.8, 0.55, 7.6, 0x06b6d4); // Crystal turquoise Visayan Sea
      b.box(0, 0, -3.2, 12.8, 0.8, 4.4, 0xf8fafc); // Famous flour-soft coral White Beach!
      // Leaning tropical coconut palms fringing the shore
      for (const px of [-4.4, -1.6, 2.2]) {
        b.box(px, 0.8, -3.4, 0.5, 3.4, 0.5, 0x92400e);
        b.box(px + 0.3, 4.2, -3.0, 2.8, 0.75, 2.4, 0x16a34a);
      }
      // Iconic colorful sunset Paraw double-outrigger sailboats!
      for (const [bx, bz, col] of [[-2.4, 2.4, 0xef4444], [2.6, 1.8, 0x3b82f6]]) {
        b.box(bx, 0.55, bz, 0.9, 0.45, 3.0, 0x78350f);
        b.box(bx, 0.65, bz, 2.8, 0.14, 0.25, 0xb45309); // bamboo outriggers
        b.box(bx, 1.0, bz, 0.2, 3.2, 2.0, col); // vivid sail!
      }
      return true;
    }

    // ==========================================
    // 🇱🇰 SRI LANKA
    // ==========================================
    case 'sigiriya': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0x15803d); // Sri Lankan jungle
      // Symmetrical ancient royal water gardens in front!
      b.box(-2.4, 0.75, 3.6, 3.2, 0.2, 2.6, 0x0ea5e9);
      b.box(2.4, 0.75, 3.6, 3.2, 0.2, 2.6, 0x0ea5e9);
      b.box(0, 0.75, 3.6, 1.2, 0.3, 3.2, 0xd6cfc2); // ceremonial axis walkway
      // Sheer 200 m flat-topped terracotta Lion Rock volcanic monolith!
      b.box(0, 0.75, -1.2, 7.6, 2.8, 6.2, 0x78350f);
      b.box(0, 3.55, -1.2, 6.4, 5.2, 5.0, 0x9a3412);
      // Giant carved terracotta Lion's Paws flanking the stairway!
      b.box(-1.6, 2.4, 1.6, 1.4, 1.8, 1.4, 0xd97706);
      b.box(1.6, 2.4, 1.6, 1.4, 1.8, 1.4, 0xd97706);
      // King Kashyapa's flat summit sky-palace walls & pool
      b.box(0, 8.75, -1.2, 5.6, 1.1, 4.2, 0xe7d8bd);
      b.box(0, 9.85, -1.2, 2.4, 0.2, 1.8, 0x38bdf8);
      return true;
    }

    case 'ninearchbridge': {
      // Lush emerald Ceylon tea hillsides flanking the ravine!
      b.box(0, 0, 0, 12.8, 0.75, 11.4, 0x15803d);
      b.box(-4.8, 0.75, -1.2, 3.4, 4.4, 7.8, 0x16a34a);
      b.box(4.8, 0.75, -1.2, 3.4, 4.4, 7.8, 0x22c55e);
      // Iconic 1921 stone Nine Arch Viaduct!
      const stone = 0xa8a29e;
      b.box(0, 4.2, 0.6, 12.2, 0.85, 2.2, stone);
      for (const px of [-3.6, -1.8, 0, 1.8, 3.6]) {
        b.box(px, 0.75, 0.6, 0.85, 3.5, 1.9, 0x78716c);
      }
      // Famous bright blue Kandy-to-Ella highland train gliding over the bridge!
      for (const cx of [-3.0, 0.2, 3.4]) {
        b.box(cx, 5.05, 0.6, 2.8, 1.45, 1.4, 0x2563eb);
        b.box(cx, 5.8, 1.32, 2.2, 0.55, 0.12, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.6 });
      }
      return true;
    }

    case 'gallefort': {
      b.box(0, 0, 2.4, 12.6, 0.55, 6.2, 0x0284c7); // Indian Ocean surf
      // 17th-century coral-stone Dutch sea bastions
      b.box(0, 0.55, -2.0, 11.4, 2.6, 5.6, 0xd6cfc2);
      b.box(0, 3.15, -2.0, 10.6, 0.55, 4.8, 0x16a34a);
      // Crisp snow-white 26.5 m Galle Lighthouse with glowing beacon!
      b.box(0.6, 3.7, -1.4, 1.9, 6.2, 1.9, 0xf8fafc);
      b.box(0.6, 9.9, -1.4, 2.1, 0.95, 2.1, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      b.box(0.6, 10.85, -1.4, 1.6, 0.8, 1.6, 0x1e293b);
      // Terracotta colonial bastion building & swaying coconut palms
      b.box(-3.4, 3.7, -2.4, 3.2, 1.8, 2.6, 0xfef3c7);
      b.box(-3.4, 5.5, -2.4, 3.4, 0.85, 2.8, 0xc2410c);
      for (const px of [3.8, -1.2]) {
        b.box(px, 3.7, -0.4, 0.45, 2.6, 0.45, 0x78350f);
        b.box(px, 6.3, -0.4, 2.2, 0.65, 2.2, 0x16a34a);
      }
      return true;
    }

    case 'kandytemple': {
      b.box(0, 0, 2.8, 12.6, 0.55, 5.2, 0x0284c7); // Kandy Lake & temple moat
      b.box(0, 0.55, -2.0, 11.6, 1.4, 5.8, 0xf8fafc); // white cloud-wall parapet
      // Main Temple of the Sacred Tooth with flared golden Kandyan canopy roof!
      b.box(-1.6, 1.95, -2.2, 5.6, 2.8, 4.0, 0xf8fafc);
      b.box(-1.6, 4.75, -2.2, 6.2, 1.1, 4.6, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(-1.6, 5.85, -2.2, 4.0, 1.2, 2.8, 0xeab308, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      // Iconic white Octagonal Pavilion (Pattirippuwa) on the right corner!
      b.box(3.4, 1.95, -0.2, 3.0, 3.4, 3.0, 0xf8fafc);
      b.box(3.4, 5.35, -0.2, 3.4, 1.1, 3.4, 0xc2410c);
      b.box(3.4, 6.45, -0.2, 1.8, 1.1, 1.8, 0xfacc15);
      return true;
    }

    case 'mirissa': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x06b6d4); // Turquoise southern Indian Ocean
      b.box(0, 0.55, 2.6, 10.2, 0.2, 2.2, 0xf0f9ff); // white rolling reef surf
      // Iconic terracotta red-earth Coconut Tree Hill dome headland!
      b.box(0, 0.55, -1.8, 8.6, 2.0, 6.4, 0xb45309);
      b.box(0, 2.55, -2.0, 6.2, 1.3, 4.8, 0xc2410c);
      b.box(0, 3.85, -2.0, 5.4, 0.45, 4.0, 0x22c55e);
      // Starburst fan of towering Mirissa coconut palms!
      const palms = [[-2.0, -1.6, 4.4], [-0.4, -2.6, 5.2], [1.2, -1.4, 4.6], [2.4, -2.4, 4.0], [-1.2, -0.6, 3.8]];
      for (const [px, pz, h] of palms) {
        b.box(px, 4.3, pz, 0.42, h, 0.42, 0x78350f);
        b.box(px, 4.3 + h, pz, 2.2, 0.65, 2.2, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇳🇵 NEPAL
    // ==========================================
    case 'everest': {
      b.box(0, 0, 0, 12.6, 0.9, 11.6, 0xcbd5e1); // Khumbu Glacier icefield
      // Earth's highest 8,849 m black-slate & snow Himalayan pyramid!
      b.box(0, 0.9, -1.2, 10.6, 2.6, 8.2, 0x475569);
      b.box(0, 3.5, -1.4, 8.2, 2.6, 6.4, 0x334155);
      b.box(0, 6.1, -1.6, 5.4, 2.6, 4.4, 0xe2e8f0);
      b.box(0, 8.7, -1.6, 2.6, 2.4, 2.4, 0xf8fafc); // snowy summit peak
      b.box(2.0, 10.3, -1.6, 2.8, 0.65, 0.9, 0xf8fafc, { opacity: 0.78 }); // jet-stream snow plume!
      // Glowing yellow Everest Base Camp tents & five-color prayer flags!
      for (const tx of [-3.4, -1.4, 1.6]) {
        b.box(tx, 0.9, 3.8, 1.4, 1.0, 1.4, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      const flags = [0x2563eb, 0xf8fafc, 0xdc2626, 0x16a34a, 0xfacc15];
      flags.forEach((col, i) => {
        b.box(-2.4 + i * 1.2, 2.6, 3.2, 0.75, 0.65, 0.14, col);
      });
      return true;
    }

    case 'boudhanath': {
      b.box(0, 0, 0, 12.2, 0.75, 12.2, 0x94a3b8);
      const white = 0xf8fafc;
      const gold = 0xfacc15;
      // Stepped whitewashed mandala base terraces
      b.box(0, 0.75, 0, 9.6, 1.1, 9.6, white);
      b.box(0, 1.85, 0, 8.0, 1.0, 8.0, 0xe2e8f0);
      // Giant spherical white stupa dome draped with golden saffron streaks
      b.box(0, 2.85, 0, 6.8, 2.6, 6.8, white);
      b.box(0, 5.45, 0, 5.0, 1.3, 5.0, 0xfef3c7);
      // Iconic square golden Harmika painted with all-seeing Buddha eyes!
      b.box(0, 6.75, 0, 2.6, 1.8, 2.6, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(-0.6, 7.6, 1.35, 0.55, 0.35, 0.12, 0x1e3a8a); // Buddha eye left
      b.box(0.6, 7.6, 1.35, 0.55, 0.35, 0.12, 0x1e3a8a); // Buddha eye right
      // 13-stepped golden pinnacle spire!
      b.box(0, 8.55, 0, 1.8, 1.4, 1.8, 0xeab308);
      b.box(0, 9.95, 0, 1.0, 1.5, 1.0, gold);
      b.box(0, 11.45, 0, 0.55, 0.85, 0.55, 0xfef08a);
      // Radiating colorful Tibetan prayer flags
      for (const [fx, fz, col] of [[-3.6, 3.6, 0xef4444], [3.6, 3.6, 0x3b82f6], [-3.6, -3.6, 0x22c55e], [3.6, -3.6, 0xfacc15]]) {
        b.box(fx, 4.6, fz, 1.4, 0.5, 0.2, col);
      }
      return true;
    }

    case 'pokhara': {
      b.box(0, 0, 1.8, 12.8, 0.55, 7.6, 0x0284c7); // Glassy Phewa Lake
      // Tiny Tal Barahi island pagoda floating in Phewa Lake
      b.box(-2.4, 0.55, 1.6, 2.6, 0.85, 2.4, 0x16a34a);
      b.box(-2.4, 1.4, 1.6, 1.4, 1.4, 1.4, 0xdc2626);
      b.box(-2.4, 2.8, 1.6, 1.8, 0.55, 1.8, 0xfacc15);
      // Colorful painted wooden Doonga rowboats
      for (const [bx, col] of [[1.4, 0xfacc15], [3.4, 0xef4444], [2.4, 0x22c55e]]) {
        b.box(bx, 0.55, 3.6, 0.85, 0.4, 2.6, col);
      }
      // Iconic twin-tipped 6,993 m sacred Machapuchare ("Fishtail") snow spire!
      b.box(0, 0.55, -3.2, 11.4, 3.2, 4.2, 0x15803d);
      b.box(0, 3.75, -3.6, 7.6, 3.8, 3.4, 0x64748b);
      b.box(-0.7, 7.55, -3.6, 2.0, 3.2, 2.0, 0xf8fafc); // Fishtail tip 1!
      b.box(1.1, 7.55, -3.6, 1.8, 2.8, 1.8, 0xe2e8f0); // Fishtail tip 2!
      return true;
    }

    case 'bhaktapur': {
      b.box(0, 0, 0, 11.6, 0.7, 11.6, 0x9a3412); // Taumadhi brick square
      // Five stepped stone plinths flanked by mythic guardians!
      for (let i = 0; i < 4; i++) {
        const w = 9.0 - i * 1.2;
        b.box(0, 0.7 + i * 0.75, 0, w, 0.75, w, i % 2 === 0 ? 0xb45309 : 0x92400e);
        b.box(-1.1, 1.0 + i * 0.75, w * 0.5 + 0.1, 0.5, 0.65, 0.5, 0xd6cfc2);
        b.box(1.1, 1.0 + i * 0.75, w * 0.5 + 0.1, 0.5, 0.65, 0.5, 0xd6cfc2);
      }
      // Five soaring terracotta Newari pagoda roof tiers!
      let y = 3.7;
      for (let t = 0; t < 5; t++) {
        const bw = 3.6 - t * 0.45;
        const rw = bw + 1.4;
        b.box(0, y, 0, bw, 0.95, bw, 0x7f1d1d);
        b.box(0, y + 0.95, 0, rw, 0.5, rw, 0xdc2626);
        y += 1.45;
      }
      b.box(0, y, 0, 0.65, 1.2, 0.65, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.75 });
      return true;
    }

    case 'lumbini': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x16a34a); // Sacred Lumbini Garden
      // Tranquil Puskarini Reflecting Pool in front
      b.box(0, 0.7, 3.0, 6.8, 0.25, 3.4, 0x0ea5e9);
      // Crisp snow-white Maya Devi Temple sanctuary crowned by golden spire
      b.box(-1.2, 0.7, -1.8, 6.8, 3.2, 4.8, 0xf8fafc);
      b.box(-1.2, 3.9, -1.8, 2.2, 1.6, 2.2, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      b.box(-1.2, 5.5, -1.8, 0.75, 1.6, 0.75, 0xfef08a);
      // Ancient 249 BCE inscribed Emperor Ashoka Sandstone Pillar!
      b.box(3.8, 0.7, 0.4, 1.1, 5.8, 1.1, 0xd4a96a);
      b.box(3.8, 6.5, 0.4, 1.4, 0.55, 1.4, 0xe7d8bd);
      // Sacred Bodhi Tree draped with prayer flags
      b.box(-4.6, 0.7, 1.8, 0.85, 2.2, 0.85, 0x78350f);
      b.box(-4.6, 2.9, 1.8, 3.2, 2.6, 3.2, 0x15803d);
      return true;
    }

    // ==========================================
    // 🇲🇻 MALDIVES
    // ==========================================
    case 'overwatervillas': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x06b6d4); // Electric-cyan Maldivian atoll!
      b.box(0, 0.55, 0, 11.4, 0.15, 10.4, 0x22d3ee, { opacity: 0.72 });
      // White coral sand beach islet at back
      b.box(0, 0.55, -4.4, 8.6, 0.65, 2.8, 0xf8fafc);
      b.box(-2.4, 1.2, -4.4, 0.45, 2.6, 0.45, 0x78350f);
      b.box(-2.4, 3.8, -4.4, 2.4, 0.65, 2.4, 0x16a34a);
      // Timber jetty linking 3 stilt-raised thatched overwater villas!
      b.box(0, 1.1, 0.6, 1.2, 0.25, 8.8, 0xb45309);
      for (const [vx, vz] of [[-3.2, -0.6], [3.2, 0.8], [-3.2, 3.0]]) {
        b.box(vx * 0.5, 1.1, vz, 3.0, 0.22, 0.85, 0xb45309);
        b.box(vx, 0.55, vz, 2.8, 0.9, 2.8, 0x92400e); // stilts & sundeck
        b.box(vx, 1.45, vz, 2.2, 1.4, 2.2, 0xfef3c7); // villa walls
        b.box(vx, 2.85, vz, 2.8, 1.2, 2.8, 0xa16207); // cozy thatched roof!
        b.box(vx, 4.05, vz, 1.4, 0.65, 1.4, 0x854d0e);
      }
      return true;
    }

    case 'seaofstars': {
      b.box(0, 0, 1.6, 12.6, 0.55, 8.2, 0x0f172a); // Moonlit starry night ocean!
      b.box(0, 0, -3.4, 12.6, 0.85, 3.8, 0xe2e8f0); // pale moonlit coral beach
      // Dazzling neon-blue bioluminescent phytoplankton waves glowing along the surf!
      for (let i = 0; i < 6; i++) {
        b.box(-4.5 + i * 1.8, 0.55, -0.8 + (i % 2) * 0.7, 1.6, 0.28, 1.1, 0x38bdf8, {
          emissive: 0x0ea5e9,
          emissiveIntensity: 1.2,
        });
      }
      for (const [sx, sz] of [[-3.2, 2.4], [0.4, 3.2], [3.8, 1.8], [-1.4, 4.2], [2.6, 4.0]]) {
        b.box(sx, 0.58, sz, 0.65, 0.2, 0.65, 0x60a5fa, { emissive: 0x3b82f6, emissiveIntensity: 1.2 });
      }
      // Silhouetted leaning palms under starlight
      for (const px of [-3.6, 2.6]) {
        b.box(px, 0.85, -3.6, 0.45, 3.6, 0.45, 0x334155);
        b.box(px, 4.45, -3.4, 2.8, 0.75, 2.6, 0x065f46);
      }
      return true;
    }

    case 'malemosque': {
      b.box(0, 0, 3.4, 12.6, 0.55, 4.2, 0x06b6d4); // Malé turquoise harbor
      b.box(0, 0, -1.6, 12.6, 0.9, 6.2, 0xe2e8f0);
      // Crisp white marble Grand Friday Mosque & radiant ribbed golden dome!
      b.box(-0.8, 0.9, -1.8, 7.6, 3.4, 4.8, 0xf8fafc);
      b.box(-0.8, 4.3, -1.8, 4.4, 2.2, 4.4, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(-0.8, 6.5, -1.8, 2.6, 1.4, 2.6, 0xfde047, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      // Slender 41 m white Malé Minaret on right
      b.box(4.4, 0.9, -1.4, 1.5, 8.2, 1.5, 0xf8fafc);
      b.box(4.4, 9.1, -1.4, 1.2, 1.4, 1.2, 0xfacc15);
      // Colorful Maldivian Dhoni harbor boat
      b.box(1.6, 0.55, 3.4, 3.4, 0.65, 1.2, 0x2563eb);
      b.box(1.6, 1.2, 3.4, 1.8, 0.55, 0.95, 0xf8fafc);
      return true;
    }

    case 'baaatoll': {
      b.box(0, 0, 0, 12.8, 0.55, 12.0, 0x0284c7); // Deep sapphire Indian Ocean
      b.box(0, 0.55, 0, 10.6, 0.18, 9.8, 0x22d3ee, { opacity: 0.78 }); // glowing atoll ring
      // Blindingly pure white crescent sandbank emerging in the lagoon
      b.box(0, 0.55, -0.6, 5.2, 0.55, 3.4, 0xf8fafc);
      b.box(1.6, 0.55, 1.2, 2.6, 0.45, 2.2, 0xf8fafc);
      // Colorful living coral garden clusters ringing the reef
      for (const [cx, cz, col] of [[-4.2, -2.4, 0xf43f5e], [4.2, -2.6, 0xf59e0b], [-3.8, 2.8, 0xa855f7], [4.0, 2.6, 0xec4899]]) {
        b.box(cx, 0.55, cz, 1.6, 0.65, 1.6, col);
      }
      // Graceful giant Hanifaru Bay manta rays gliding in the turquoise bay!
      for (const [mx, mz] of [[-1.6, 3.4], [2.4, 3.8]]) {
        b.box(mx, 0.72, mz, 2.2, 0.16, 1.2, 0x1e293b);
        b.box(mx, 0.72, mz + 1.0, 0.18, 0.12, 1.2, 0x334155); // manta tail
      }
      return true;
    }

    // ==========================================
    // 🇹🇼 TAIWAN
    // ==========================================
    case 'taipei101': {
      b.box(0, 0, 0, 9.6, 0.75, 9.6, 0x334155);
      const glass = 0x14b8a6;
      const trim = 0x5eead4;
      // Podium base
      b.box(0, 0.75, 0, 4.4, 2.6, 4.4, 0x0f766e);
      // Iconic eight lucky flaring bamboo-pagoda glass tiers!
      let y = 3.35;
      for (let i = 0; i < 6; i++) {
        b.box(0, y, 0, 2.6, 0.75, 2.6, glass);
        b.box(0, y + 0.75, 0, 3.2, 0.5, 3.2, trim, { emissive: 0x14b8a6, emissiveIntensity: 0.35 }); // flared rim!
        y += 1.25;
      }
      // Summit observatory & 60 m spire
      b.box(0, y, 0, 1.8, 1.4, 1.8, 0x99f6e4);
      b.box(0, y + 1.4, 0, 0.45, 2.4, 0.45, 0xf8fafc, { emissive: 0x5eead4, emissiveIntensity: 0.8 });
      return true;
    }

    case 'jiufen': {
      b.box(0, 0, 0, 12.6, 0.85, 11.4, 0x14532d); // Misty mountain slope
      // Tiered wooden Taiwanese mountain teahouses climbing Shuqi Alley!
      const tiers = [
        { x: -2.4, y: 0.85, z: 2.2, w: 4.4, h: 3.0 },
        { x: -1.8, y: 2.8, z: -1.4, w: 5.2, h: 3.8 },
        { x: 2.8, y: 1.8, z: -0.6, w: 4.0, h: 3.6 },
      ];
      for (const t of tiers) {
        b.box(t.x, t.y, t.z, t.w, t.h, 3.2, 0x78350f);
        b.box(t.x, t.y + t.h, t.z, t.w + 0.7, 0.75, 3.8, 0x1e293b); // dark curved eaves
        b.box(t.x, t.y + 1.2, t.z + 1.65, t.w * 0.65, 1.2, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // Iconic glowing rows of crimson Jiufen paper lanterns!
      for (let i = 0; i < 6; i++) {
        b.box(-3.6 + i * 1.5, 4.4 + (i % 2) * 0.5, 3.4 - i * 0.35, 0.65, 0.75, 0.65, 0xef4444, {
          emissive: 0xdc2626,
          emissiveIntensity: 1.0,
        });
      }
      // Stepped Shuqi stone alleyway
      for (let s = 0; s < 5; s++) {
        b.box(2.0, 0.85 + s * 0.5, 4.4 - s * 0.85, 2.2, 0.5, 0.9, 0x64748b);
      }
      return true;
    }

    case 'taroko': {
      b.box(0, 0, 2.8, 12.6, 0.55, 5.2, 0x06b6d4); // Turquoise Liwu River
      // Towering sheer white-veined marble gorge cliffs!
      b.box(0, 0.55, -2.4, 12.0, 8.6, 4.8, 0xe2e8f0);
      b.box(-3.4, 0.55, -1.0, 4.2, 7.6, 2.6, 0x94a3b8); // grey marble veins
      b.box(3.8, 0.55, -1.2, 3.8, 8.2, 2.6, 0xcbd5e1);
      b.box(0, 9.15, -2.4, 11.8, 0.9, 4.8, 0x15803d); // jungle canopy
      // Iconic crimson-and-gold Eternal Spring Shrine clinging over a cliffside waterfall!
      b.box(0, 4.4, 0.2, 4.4, 2.2, 2.2, 0xdc2626);
      b.box(0, 6.6, 0.2, 5.2, 0.85, 2.8, 0xfacc15); // upturned golden eaves
      b.box(0, 7.45, 0.2, 2.2, 1.4, 2.0, 0xdc2626);
      // Sparkling white waterfall bursting straight from beneath the shrine!
      b.box(0, 0.55, 0.4, 1.5, 3.9, 0.65, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.75 });
      return true;
    }

    case 'sunmoonlake': {
      b.box(0, 0, 2.2, 12.6, 0.55, 6.6, 0x0d9488); // Misty emerald Sun Moon Lake
      b.box(0, 0, -2.4, 12.6, 2.2, 5.4, 0x15803d); // Shabalan Mountain ridge
      // Soaring 9-story crimson-and-gold Ci'en Pagoda!
      let y = 2.2;
      for (let i = 0; i < 5; i++) {
        const w = 3.2 - i * 0.4;
        b.box(0, y, -2.4, w, 1.1, w, 0xdc2626);
        b.box(0, y + 1.1, -2.4, w + 0.75, 0.35, w + 0.75, 0xfacc15);
        y += 1.45;
      }
      b.box(0, y, -2.4, 0.5, 1.3, 0.5, 0xfef08a);
      // Scenic lake boat gliding across misty water
      b.box(2.8, 0.55, 2.6, 2.8, 0.55, 1.1, 0xf8fafc);
      b.box(2.8, 1.1, 2.6, 1.8, 0.45, 0.9, 0xdc2626);
      return true;
    }

    case 'dragontiger': {
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x0e7490); // Kaohsiung Lotus Pond
      // Zigzagging nine-turn stone bridge to keep spirits away!
      b.box(-1.2, 0.55, 4.2, 3.6, 0.4, 1.2, 0xe2e8f0);
      b.box(1.2, 0.55, 3.2, 3.6, 0.4, 1.2, 0xe2e8f0);
      // Twin colorful 7-story Pagodas behind!
      for (const px of [-3.0, 3.0]) {
        let y = 0.55;
        for (let i = 0; i < 4; i++) {
          const w = 2.8 - i * 0.35;
          b.box(px, y, -2.2, w, 1.3, w, i % 2 === 0 ? 0xfacc15 : 0xdc2626);
          b.box(px, y + 1.3, -2.2, w + 0.65, 0.4, w + 0.65, 0x10b981);
          y += 1.7;
        }
      }
      // Sculpted emerald Dragon entrance (left) & orange Tiger exit (right)!
      b.box(-2.8, 0.55, 1.2, 2.8, 2.6, 2.8, 0x16a34a);
      b.box(-2.8, 1.1, 2.65, 1.4, 1.4, 0.25, 0x991b1b); // open dragon mouth!
      b.box(2.8, 0.55, 1.2, 2.8, 2.6, 2.8, 0xf97316);
      b.box(2.8, 1.1, 2.65, 1.4, 1.4, 0.25, 0x1e293b); // open tiger mouth!
      return true;
    }

    // ==========================================
    // 🇴🇲 OMAN
    // ==========================================
    case 'sultanqaboos': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0xf5f0e4); // Marble courtyard
      const sand = 0xe8d5b7;
      const gold = 0xfacc15;
      // Warm Indian-sandstone main prayer hall
      b.box(0, 0.75, -0.4, 7.2, 3.6, 6.4, sand);
      // Radiant 50 m golden filigree central dome!
      b.box(0, 4.35, -0.4, 4.2, 2.0, 4.2, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 6.35, -0.4, 2.6, 1.4, 2.6, 0xfde047);
      b.box(0, 7.75, -0.4, 0.55, 1.3, 0.55, gold);
      // Five Pillars Minarets (4 corners + tall 90 m central spire)
      for (const [mx, mz, h] of [[-4.8, -4.2, 6.8], [4.8, -4.2, 6.8], [-4.8, 3.8, 6.8], [4.8, 3.8, 6.8], [0, -4.8, 9.2]]) {
        b.box(mx, 0.75, mz, 1.2, h, 1.2, sand);
        b.box(mx, 0.75 + h, mz, 1.0, 1.1, 1.0, gold);
      }
      return true;
    }

    case 'nizwafort': {
      b.box(0, 0, 0, 12.6, 0.75, 11.4, 0xd4a96a); // Oasis desert floor
      const mud = 0xd9b382;
      // Massive 40 m wide cylindrical honey-ochre Nizwa Fort drum!
      b.box(-1.6, 0.75, -0.4, 6.6, 5.2, 6.6, mud);
      b.box(-1.6, 5.95, -0.4, 7.0, 0.75, 7.0, 0xc2935b); // crenellated battlements
      // Flanking fort castle walls & Nizwa's famous blue-and-gold mosque dome
      b.box(3.6, 0.75, -1.6, 3.6, 3.2, 3.6, 0xf5f0e4);
      b.box(3.6, 3.95, -1.6, 2.6, 2.0, 2.6, 0x0ea5e9);
      b.box(3.6, 5.95, -1.6, 1.4, 0.9, 1.4, 0xfacc15);
      // Green Omani date palms
      for (const [px, pz] of [[3.8, 3.2], [-4.8, 3.8]]) {
        b.box(px, 0.75, pz, 0.5, 2.6, 0.5, 0x78350f);
        b.box(px, 3.35, pz, 2.4, 0.75, 2.4, 0x15803d);
      }
      return true;
    }

    case 'wahibasands': {
      b.box(0, 0, 0, 12.8, 0.85, 11.8, 0xf59e0b); // Golden desert base
      // Sweeping apricot-orange wind-sculpted Wahiba Sands dune ridges!
      b.box(-1.6, 0.85, -2.4, 10.6, 2.4, 5.2, 0xea580c);
      b.box(-2.4, 3.25, -3.2, 7.8, 2.2, 3.6, 0xf97316);
      b.box(3.0, 0.85, 0.4, 6.2, 1.8, 4.4, 0xd97706);
      // Cozy white Bedouin camp pavilions with warm glowing lanterns!
      for (const [tx, tz] of [[-2.2, 2.6], [1.6, 3.2]]) {
        b.box(tx, 0.85, tz, 2.6, 1.6, 2.4, 0xf8fafc);
        b.box(tx, 2.45, tz, 1.6, 0.8, 1.6, 0xfef3c7);
        b.box(tx, 1.3, tz + 1.25, 0.8, 0.9, 0.14, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      // Trekking desert camel silhouette
      b.box(4.2, 0.85, 3.4, 1.6, 1.2, 0.7, 0x92400e);
      b.box(4.8, 1.8, 3.4, 0.5, 1.0, 0.5, 0x78350f);
      return true;
    }

    case 'wadishab': {
      // Crystal emerald freshwater oasis winding through desert limestone gorge!
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.35 });
      const cliff = 0xe7d8bd;
      const warm = 0xd4b483;
      // Sheer sun-bleached coastal canyon walls enclosing the wadi
      b.box(-4.4, 0.55, -0.4, 3.6, 6.8, 10.2, cliff);
      b.box(4.4, 0.55, -0.4, 3.6, 6.8, 10.2, warm);
      b.box(0, 5.2, -3.6, 9.6, 2.6, 3.4, cliff); // sunlit cave arch at gorge back!
      // Hidden sunlit waterfall pouring inside the cave keyhole!
      b.box(0, 0.55, -3.2, 1.4, 4.8, 0.7, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.8 });
      // Lush green date & banana oasis palms along water's edge
      for (const [px, pz] of [[-2.0, 2.6], [2.2, 1.4]]) {
        b.box(px, 0.55, pz, 0.45, 2.6, 0.45, 0x78350f);
        b.box(px, 3.15, pz, 2.2, 0.8, 2.2, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇶🇦 QATAR
    // ==========================================
    case 'miadoha': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7); // Doha Corniche Bay
      b.box(0, 0.55, -0.4, 9.4, 0.85, 8.2, 0xe2e8f0); // purpose-built stone island
      b.box(0, 0.55, 4.4, 2.4, 0.75, 2.4, 0xd6cfc2); // waterfront entry bridge
      const lime = 0xf5f0e4;
      const shade = 0xe7dfd1;
      // I.M. Pei's razor-sharp stacked cubist cream-limestone volumes!
      b.box(0, 1.4, -0.6, 7.2, 2.4, 5.8, lime);
      b.box(0, 3.8, -0.6, 5.4, 2.2, 4.4, shade);
      b.box(0, 6.0, -0.6, 3.4, 2.4, 3.4, lime); // iconic top cubic lantern!
      // Signature twin geometric eye-slit oculus windows on upper tower
      b.box(-0.7, 7.0, 1.15, 0.75, 0.45, 0.14, 0x1e293b);
      b.box(0.7, 7.0, 1.15, 0.75, 0.45, 0.14, 0x1e293b);
      return true;
    }

    case 'desertrose': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0ea5e9); // Reflecting lagoon
      b.box(0, 0.55, 0, 10.6, 0.7, 9.6, 0xe7d8bd); // sandy plaza
      const sand = 0xdec49b;
      const petal = 0xedd7b4;
      // Jean Nouvel's dazzling interlocking Desert Rose concrete crystal discs!
      b.box(0, 1.25, 0, 6.4, 2.2, 5.6, 0x334155); // glass museum core
      // Cascading wide horizontal & stepped cantilevered crystal petals
      b.box(-2.4, 2.4, 1.6, 6.2, 0.55, 4.6, petal);
      b.box(2.4, 3.2, -1.4, 6.6, 0.55, 4.8, sand);
      b.box(0, 4.2, 0.4, 7.6, 0.55, 5.2, petal);
      b.box(-1.6, 5.2, -1.6, 5.0, 0.5, 4.0, sand);
      b.box(1.8, 2.0, 2.6, 4.8, 0.48, 3.4, petal);
      return true;
    }

    case 'dohawestbay': {
      b.box(0, 0, 2.4, 12.6, 0.55, 6.2, 0x0284c7); // Doha Bay
      b.box(0, 0, -2.4, 12.6, 0.85, 5.0, 0x475569); // West Bay Corniche
      // Iconic cylindrical mashrabiya lattice Doha Tower (center)!
      b.box(0, 0.85, -2.4, 2.6, 8.6, 2.6, 0xd4a96a, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(0, 9.45, -2.4, 1.8, 1.4, 1.8, 0xfef3c7);
      // Flanking futuristic West Bay skyscrapers (Tornado & Palm Towers)
      b.box(-3.6, 0.85, -2.6, 2.4, 7.2, 2.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.5 });
      b.box(3.6, 0.85, -2.6, 2.4, 6.8, 2.4, 0xbae6fd);
      // Traditional curved wooden Arabian Dhow with sweeping lateen sail!
      b.box(0.8, 0.55, 2.6, 4.6, 0.85, 1.5, 0x78350f);
      b.box(0.8, 1.4, 2.6, 0.22, 3.8, 0.22, 0x92400e);
      b.box(1.4, 2.6, 2.6, 2.8, 2.2, 0.2, 0xf8fafc);
      return true;
    }

    case 'kataratowers': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.4, 0x0284c7); // Lusail Marina waterfront
      b.box(0, 0, -1.6, 12.8, 0.9, 5.2, 0x334155); // Marina promenade
      const white = 0xf8fafc;
      const cyan = 0x38bdf8;
      // Iconic twin scimitar crescent arcs sweeping upward symmetrically!
      // Base arch bridge
      b.box(0, 0.9, -1.4, 9.4, 1.8, 2.6, white);
      // Left curving scimitar wing
      b.box(-4.0, 2.7, -1.4, 2.2, 2.6, 2.4, white);
      b.box(-4.4, 5.3, -1.4, 2.0, 2.6, 2.2, cyan, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 });
      b.box(-3.4, 7.9, -1.4, 1.6, 2.2, 2.0, white);
      b.box(-2.0, 10.1, -1.4, 1.3, 1.2, 1.6, cyan, { emissive: 0x38bdf8, emissiveIntensity: 0.8 });
      // Right curving scimitar wing
      b.box(4.0, 2.7, -1.4, 2.2, 2.6, 2.4, white);
      b.box(4.4, 5.3, -1.4, 2.0, 2.6, 2.2, cyan, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 });
      b.box(3.4, 7.9, -1.4, 1.6, 2.2, 2.0, white);
      b.box(2.0, 10.1, -1.4, 1.3, 1.2, 1.6, cyan, { emissive: 0x38bdf8, emissiveIntensity: 0.8 });
      return true;
    }

    // ==========================================
    // 🇬🇪 GEORGIA
    // ==========================================
    case 'gergeti': {
      b.box(0, 0, 0, 12.6, 1.2, 11.6, 0x15803d); // Emerald Kazbegi ridge
      // Towering glacier-clad 5,054 m Mount Kazbek backdrop!
      b.box(-1.2, 1.2, -3.2, 10.2, 4.4, 4.6, 0x64748b);
      b.box(-1.2, 5.6, -3.4, 6.6, 3.6, 3.4, 0xe2e8f0);
      b.box(-1.2, 9.2, -3.4, 3.2, 2.2, 2.2, 0xf8fafc); // icy summit cone
      // 14th-century conical-domed Gergeti Trinity Church on front emerald spur!
      b.box(1.4, 1.2, 1.8, 5.4, 1.8, 4.2, 0x22c55e);
      b.box(1.4, 3.0, 1.8, 3.0, 2.2, 2.6, 0xd6cfc2);
      b.box(1.4, 5.2, 1.8, 1.4, 1.6, 1.4, 0xb8ad9e); // octagonal drum
      b.box(1.4, 6.8, 1.8, 1.6, 1.5, 1.6, 0x475569); // conical Georgian roof!
      b.box(-1.2, 3.0, 2.4, 1.1, 2.8, 1.1, 0xd6cfc2); // stone bell tower
      return true;
    }

    case 'tbilisi': {
      b.box(0, 0, 1.6, 12.6, 0.55, 5.2, 0x0369a1); // Kura (Mtkvari) River
      // Futuristic luminous glass wave canopy of the Peace Bridge!
      b.box(0, 1.6, 1.8, 9.4, 0.45, 2.0, 0xe2e8f0);
      b.box(0, 2.4, 1.8, 8.6, 1.3, 2.6, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.85, opacity: 0.78 });
      // Abanotubani terracotta sulfur-bath domes on front right
      for (const dx of [3.2, 4.8]) {
        b.box(dx, 0.55, 4.4, 1.6, 1.2, 1.6, 0xb45309);
        b.box(dx, 1.75, 4.4, 1.1, 0.7, 1.1, 0x9a3412);
      }
      // 4th-century hilltop Narikala Fortress on cliff behind
      b.box(-1.0, 0.55, -2.8, 9.4, 4.0, 3.8, 0x57534e);
      b.box(-1.0, 4.55, -2.8, 6.8, 2.4, 2.6, 0xd4a96a);
      b.box(-3.6, 6.95, -2.8, 1.6, 1.6, 1.6, 0xc2935b);
      return true;
    }

    case 'svaneti': {
      b.box(0, 0, 0, 12.6, 1.0, 11.6, 0x15803d); // High alpine Ushguli valley
      // Glaciated Mount Shkhara Caucasus wall behind
      b.box(0, 1.0, -3.6, 11.8, 4.8, 3.8, 0x64748b);
      b.box(-1.6, 5.8, -3.8, 6.4, 3.2, 2.8, 0xf8fafc);
      // Iconic cluster of slender medieval Svaneti stone defense watchtowers (Koshkebi)!
      const towers = [
        { x: -3.6, z: 1.0, h: 6.2 },
        { x: -0.6, z: 2.0, h: 7.4 },
        { x: 2.2, z: 0.8, h: 6.8 },
        { x: 4.4, z: 2.4, h: 5.4 },
      ];
      for (const t of towers) {
        b.box(t.x, 1.0, t.z, 1.9, t.h, 1.9, 0xd6cfc2);
        b.box(t.x, 1.0 + t.h, t.z, 2.2, 0.85, 2.2, 0x94a3b8); // notched stone parapet crown!
        b.box(t.x, 1.85 + t.h, t.z, 1.6, 0.55, 1.6, 0x475569);
      }
      return true;
    }

    case 'vardzia': {
      b.box(0, 0, 0, 12.6, 0.85, 11.4, 0x15803d); // Mtkvari valley
      // Sheer volcanic cliff wall carved with 13-tier rock-hewn monastery honeycomb!
      b.box(0, 0.85, -2.0, 11.6, 8.6, 4.6, 0xb89670);
      b.box(0, 9.45, -2.0, 11.2, 1.0, 4.4, 0x65a30d);
      // Rows of dark excavated rock-cut cave chambers across cliff face
      for (let row = 0; row < 3; row++) {
        for (let col = -4; col <= 4; col += 2) {
          b.box(col, 2.4 + row * 2.2, 0.35, 1.25, 1.2, 0.4, 0x292524);
        }
      }
      // Iconic stone arched Dormition Bell Tower standing before the cliff heart!
      b.box(-0.6, 0.85, 1.4, 2.6, 4.4, 2.2, 0xe7d8bd);
      b.box(-0.6, 5.25, 1.4, 2.0, 1.8, 1.8, 0xd6c3a1);
      b.box(-0.6, 7.05, 1.4, 1.6, 1.1, 1.6, 0x78716c);
      return true;
    }

    // ==========================================
    // 🇺🇿 UZBEKISTAN
    // ==========================================
    case 'registan': {
      b.box(0, 0, 0, 12.8, 0.7, 11.6, 0xd6cfc2); // Registan sunlit stone plaza
      const sand = 0xe8d5b7;
      const azure = 0x06b6d4;
      const cobalt = 0x1d4ed8;
      // Three monumental Timurid Madrasahs framing the plaza (Ulugh Beg, Tilya-Kori, Sher-Dor)!
      // Center Tilya-Kori Madrasah
      b.box(0, 0.7, -3.2, 5.4, 4.8, 3.2, sand);
      b.box(0, 1.2, -1.55, 3.4, 3.6, 0.25, cobalt, { emissive: 0x2563eb, emissiveIntensity: 0.45 });
      b.box(-1.6, 5.5, -3.2, 2.2, 2.2, 2.2, azure, { emissive: 0x06b6d4, emissiveIntensity: 0.55 }); // turquoise dome!
      // Left Ulugh Beg & Right Sher-Dor Madrasahs with fluted turquoise domes & tiled minarets!
      for (const sx of [-4.6, 4.6]) {
        b.box(sx, 0.7, 0.6, 3.0, 5.2, 5.2, sand);
        b.box(sx, 5.9, 0.6, 2.2, 2.4, 2.2, azure, { emissive: 0x06b6d4, emissiveIntensity: 0.55 });
        b.box(sx, 0.7, 3.6, 1.1, 7.6, 1.1, 0x38bdf8); // slender glazed corner minaret!
      }
      return true;
    }

    case 'kalyanminaret': {
      b.box(0, 0, 0, 12.4, 0.75, 11.2, 0xd4a96a); // Bukhara Silk Road square
      // Kalyan Mosque & dazzling turquoise glazed dome on left
      b.box(-2.4, 0.75, -1.2, 5.8, 4.2, 5.6, 0xe8c78b);
      b.box(-2.4, 4.95, -1.2, 3.6, 2.8, 3.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.6 });
      // Towering 45.6 m 1127 patterned baked-brick Kalyan Minaret on right!
      b.box(3.4, 0.75, 0.8, 2.6, 2.4, 2.6, 0xc2855a);
      b.box(3.4, 3.15, 0.8, 2.2, 3.0, 2.2, 0xd99b66);
      b.box(3.4, 6.15, 0.8, 1.8, 2.6, 1.8, 0xb47244);
      b.box(3.4, 8.75, 0.8, 2.3, 1.3, 2.3, 0x0ea5e9); // turquoise glaze band & lantern!
      b.box(3.4, 10.05, 0.8, 1.6, 1.0, 1.6, 0xc2855a);
      return true;
    }

    case 'khivakalta': {
      b.box(0, 0, 0, 12.6, 0.8, 11.4, 0xd9a86c); // Khorezm desert sand
      // Undulating mud-brick Itchan Kala fortress walls & oasis gateway
      b.box(-3.6, 0.8, -1.8, 4.4, 3.8, 5.6, 0xc9965b);
      b.box(3.8, 0.8, -1.8, 4.0, 3.2, 5.2, 0xd4a36a);
      // Iconic stout glazed turquoise, emerald & cobalt Kalta Minor Minaret!
      b.box(0, 0.8, 0.8, 4.2, 2.0, 4.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.5 });
      b.box(0, 2.8, 0.8, 3.7, 1.8, 3.7, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.5 });
      b.box(0, 4.6, 0.8, 3.3, 1.8, 3.3, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.5 });
      b.box(0, 6.4, 0.8, 3.0, 1.6, 3.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.65 }); // iconic flat unfinished crown!
      return true;
    }

    case 'shahizinda': {
      b.box(0, 0, 0, 12.4, 0.75, 11.6, 0xd6cfc2);
      // Stepped ceremonial marble corridor ascending between turquoise mausoleums!
      for (let i = 0; i < 4; i++) {
        b.box(0, 0.75 + i * 0.55, 3.8 - i * 2.2, 3.4, 0.55, 2.2, 0xe2e8f0);
      }
      // Flanking Timurid mausoleums crowned with glowing ribbed sapphire & turquoise domes!
      const domes = [
        { x: -3.4, z: 2.2, y: 1.0, col: 0x06b6d4 },
        { x: 3.4, z: 2.2, y: 1.0, col: 0x2563eb },
        { x: -3.4, z: -1.8, y: 2.2, col: 0x0ea5e9 },
        { x: 3.4, z: -1.8, y: 2.2, col: 0x06b6d4 },
        { x: 0, z: -4.2, y: 3.0, col: 0x38bdf8 },
      ];
      for (const d of domes) {
        b.box(d.x, 0.75, d.z, 3.2, d.y + 2.4, 3.0, 0x1e3a8a);
        b.box(d.x, 0.75 + d.y + 2.4, d.z, 2.5, 2.2, 2.5, d.col, { emissive: d.col, emissiveIntensity: 0.55 });
      }
      return true;
    }

    // ==========================================
    // 🇱🇦 LAOS
    // ==========================================
    case 'phathatluang': {
      b.box(0, 0, 0, 12.4, 0.75, 12.4, 0xe2e8f0); // Vientiane courtyard
      const gold = 0xfacc15;
      const bright = 0xfde047;
      // Three stepped golden fortress terraces & 30 miniature stupa pinnacles!
      b.box(0, 0.75, 0, 9.6, 1.4, 9.6, 0xd97706);
      b.box(0, 2.15, 0, 7.6, 1.4, 7.6, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      for (const [px, pz] of [[-3.4, -3.4], [3.4, -3.4], [-3.4, 3.4], [3.4, 3.4], [0, 3.4], [0, -3.4], [3.4, 0], [-3.4, 0]]) {
        b.box(px, 3.55, pz, 0.75, 1.6, 0.75, bright);
      }
      // Radiant 45 m gilded lotus-bud central stupa & sacred spire!
      b.box(0, 3.55, 0, 4.6, 2.4, 4.6, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 5.95, 0, 2.8, 2.6, 2.8, bright, { emissive: 0xeab308, emissiveIntensity: 0.55 });
      b.box(0, 8.55, 0, 1.0, 2.8, 1.0, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.8 });
      return true;
    }

    case 'kuangsifalls': {
      // Iconic milky-turquoise mineral swimming lagoons!
      b.box(0, 0, 2.2, 12.6, 0.55, 6.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      b.box(0, 0, -2.0, 12.6, 2.4, 5.4, 0xd6cfc2); // sculpted travertine rim
      b.box(0, 2.4, -2.2, 10.6, 0.45, 4.2, 0x67e8f9); // upper turquoise pool
      // Towering 60 m jungle-framed limestone cliff & multi-stream white waterfall!
      b.box(0, 2.85, -4.4, 11.4, 5.4, 2.2, 0x78716c);
      b.box(-4.2, 8.25, -4.2, 3.8, 1.8, 2.6, 0x15803d);
      b.box(4.2, 8.25, -4.2, 3.8, 1.8, 2.6, 0x16a34a);
      b.box(-1.2, 2.85, -3.2, 2.2, 5.4, 0.55, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.6 });
      b.box(1.8, 2.85, -3.2, 1.6, 5.4, 0.55, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.55 });
      b.box(0, 0.55, 0.4, 3.6, 2.0, 0.5, 0xf0f9ff); // lower cascade
      // Rustic wooden jungle viewing bridge over the lagoon
      b.box(0, 1.2, 3.6, 8.6, 0.35, 1.2, 0x92400e);
      return true;
    }

    case 'vangvieng': {
      b.box(0, 0, 2.2, 12.8, 0.55, 5.6, 0x0d9488); // Nam Song River
      b.box(0, 0, -2.4, 12.8, 0.8, 5.6, 0x22c55e); // Emerald rice paddies
      // Jagged jungle-covered limestone karst needles!
      for (const [kx, kz, h] of [[-4.2, -2.6, 6.2], [-1.0, -3.4, 7.6], [2.6, -2.8, 6.8], [4.6, -1.8, 5.0]]) {
        b.box(kx, 0.8, kz, 2.8, h * 0.65, 2.6, 0x475569);
        b.box(kx, 0.8 + h * 0.65, kz, 1.8, h * 0.38, 1.8, 0x15803d);
      }
      // Colorful sunrise hot-air balloons floating over Vang Vieng peaks!
      for (const [bx, by, bz, col] of [[-2.0, 6.8, 1.4, 0xef4444], [2.2, 7.8, 1.0, 0xfacc15], [0.2, 5.4, 2.8, 0x3b82f6]]) {
        b.box(bx, by, bz, 1.8, 2.0, 1.8, col, { emissive: col, emissiveIntensity: 0.35 });
        b.box(bx, by - 0.8, bz, 0.65, 0.55, 0.65, 0x78350f); // wicker basket
      }
      return true;
    }

    case 'plainofjars': {
      b.box(0, 0, 0, 12.6, 0.9, 11.6, 0x65a30d); // Rolling Xiangkhouang plateau
      b.box(-2.2, 0.9, -2.2, 8.2, 0.9, 6.6, 0x84cc16);
      // Giant 2,500-year-old Iron-Age carved sandstone megalithic Jars!
      const jars = [
        { x: -2.8, z: -1.4, y: 1.8, s: 1.15 },
        { x: 0.6, z: -2.2, y: 1.8, s: 1.0 },
        { x: 3.4, z: 0.8, y: 0.9, s: 1.2 },
        { x: -1.2, z: 2.6, y: 0.9, s: 0.95 },
        { x: -4.2, z: 2.2, y: 0.9, s: 0.85 },
      ];
      for (const j of jars) {
        b.box(j.x, j.y, j.z, 2.2 * j.s, 2.4 * j.s, 2.2 * j.s, 0xa8a29e);
        b.box(j.x, j.y + 2.4 * j.s, j.z, 1.9 * j.s, 0.45 * j.s, 1.9 * j.s, 0x78716c); // carved jar rim
        b.box(j.x, j.y + 2.65 * j.s, j.z, 1.2 * j.s, 0.25 * j.s, 1.2 * j.s, 0x292524); // hollowed cavity
      }
      return true;
    }

    // ==========================================
    // 🇧🇹 BHUTAN
    // ==========================================
    case 'tigersnest': {
      b.box(0, 0, 0, 12.6, 0.85, 11.4, 0x14532d); // Pine-forested Paro Valley
      // Sheer 900 m vertical dark Himalayan granite cliff!
      b.box(0, 0.85, -2.2, 11.4, 9.6, 4.6, 0x475569);
      b.box(0, 10.45, -2.2, 11.0, 0.9, 4.4, 0x15803d);
      // Gravity-defying whitewashed, crimson-banded & gold-roofed Tiger's Nest Monastery!
      b.box(-1.0, 4.6, 0.4, 5.8, 3.0, 2.4, 0xf8fafc);
      b.box(-1.0, 7.0, 1.65, 5.8, 0.55, 0.16, 0xb91c1c); // Bhutanese crimson cornice band!
      b.box(-1.0, 7.6, 0.4, 6.2, 0.9, 2.8, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.5 }); // gilded roof!
      b.box(-2.4, 8.5, 0.4, 2.2, 1.4, 2.0, 0xf8fafc);
      b.box(-2.4, 9.9, 0.4, 2.5, 0.75, 2.2, 0xfacc15);
      // Sacred waterfall & prayer flags along the approach gorge on right!
      b.box(3.8, 0.85, 0.2, 1.1, 7.6, 0.45, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.65 });
      b.box(2.0, 4.0, 1.8, 2.6, 0.4, 0.8, 0x92400e); // gorge bridge
      return true;
    }

    case 'punakhadzong': {
      // Glacial Pho Chhu & Mo Chhu turquoise rivers converging!
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4);
      b.box(0, 0.55, -1.2, 9.6, 0.85, 6.6, 0x22c55e); // green confluence spit
      // Majestic whitewashed Punakha Dzong Palace with crimson bands & golden roofs!
      b.box(0, 1.4, -1.4, 8.4, 3.6, 4.8, 0xf8fafc);
      b.box(0, 4.4, 1.05, 8.4, 0.55, 0.16, 0xb91c1c);
      b.box(0, 5.0, -1.4, 8.8, 0.85, 5.2, 0x334155);
      b.box(0, 5.85, -1.4, 3.2, 2.6, 3.0, 0xf8fafc); // towering central Utse keep
      b.box(0, 8.45, -1.4, 3.6, 0.9, 3.4, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      // Covered Bhutanese Bazam cantilever wooden bridge crossing the river!
      b.box(0, 1.2, 3.6, 2.0, 1.4, 4.6, 0x92400e);
      b.box(0, 2.6, 3.6, 2.4, 0.6, 4.8, 0xb91c1c);
      // Springtime lilac Jacaranda trees flanking the walls!
      for (const jx of [-4.4, 4.4]) {
        b.box(jx, 1.4, 1.2, 2.0, 2.2, 2.0, 0xc084fc);
      }
      return true;
    }

    case 'buddhadordenma': {
      b.box(0, 0, 0, 12.2, 0.85, 11.4, 0x15803d); // Kuenselphodrang pine hilltop
      // Ornate white-and-crimson meditation throne hall housing 125,000 tiny Buddhas
      b.box(0, 0.85, 0, 7.6, 2.4, 6.4, 0xf8fafc);
      b.box(0, 2.8, 3.25, 7.6, 0.45, 0.14, 0xb91c1c);
      b.box(0, 3.25, 0, 5.6, 0.95, 4.6, 0xf43f5e); // lotus throne base
      // Colossal 51.5 m radiant gilded-bronze seated Buddha Dordenma!
      const gold = 0xfacc15;
      b.box(0, 4.2, 0, 4.6, 1.8, 3.4, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 }); // crossed legs
      b.box(0, 6.0, -0.2, 3.2, 3.0, 2.2, 0xfde047, { emissive: 0xd97706, emissiveIntensity: 0.5 }); // torso & shoulders
      b.box(0, 9.0, -0.2, 1.8, 1.9, 1.8, gold, { emissive: 0xeab308, emissiveIntensity: 0.5 }); // serene head
      b.box(0, 10.9, -0.2, 1.0, 0.75, 1.0, 0x1e3a8a); // ushnisha crown
      return true;
    }

    case 'dochulapass': {
      b.box(0, 0, 0, 12.6, 0.9, 11.6, 0x15803d); // 3,100 m mountain pass meadow
      // Snow-capped eastern Himalayan mountain wall behind
      b.box(0, 0.9, -4.0, 12.0, 5.6, 3.0, 0x64748b);
      b.box(-2.4, 6.5, -4.0, 4.4, 2.4, 2.4, 0xf8fafc);
      b.box(2.6, 6.5, -4.0, 4.6, 2.8, 2.4, 0xe2e8f0);
      // Concentric tiered mound of 108 gleaming white-and-crimson Druk Wangyal Chortens!
      b.box(0, 0.9, 1.0, 8.6, 1.2, 6.8, 0xd6cfc2);
      b.box(0, 2.1, 1.0, 5.4, 1.1, 4.4, 0xe2e8f0);
      const chortens: [number, number, number][] = [
        [0, 3.2, 1.0],
        [-2.8, 2.1, 2.8], [0, 2.1, 3.4], [2.8, 2.1, 2.8],
        [-3.2, 2.1, -0.6], [3.2, 2.1, -0.6],
        [-1.8, 3.2, 1.0], [1.8, 3.2, 1.0],
      ];
      for (const [cx, cy, cz] of chortens) {
        b.box(cx, cy, cz, 1.25, 1.4, 1.25, 0xf8fafc);
        b.box(cx, cy + 1.4, cz, 1.35, 0.35, 1.35, 0xdc2626); // crimson band!
        b.box(cx, cy + 1.75, cz, 0.6, 1.0, 0.6, 0xfacc15); // golden finial
      }
      return true;
    }

    default:
      return false;
  }
}

// Ensure Vite reloads active WebGL scenes cleanly if voxel builders are edited
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    window.location.reload();
  });
}
