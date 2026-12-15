import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for World Complete Part 2 (70 models):
// Bangladesh, Papua New Guinea, Yemen, Brunei, Palau, Vanuatu, Samoa, Aruba, El Salvador, Guyana
export function buildWorldCompletePart2VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // BANGLADESH (7)
    // ==========================================
    case 'sundarbans': {
      // World's largest mangrove delta with winding tidal creeks, stilt roots & Royal Bengal Tiger!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0f766e); // Murky tidal delta river
      b.box(0, 0.6, 0, 11.8, 0.14, 10.6, 0x14b8a6, { opacity: 0.68 });
      // Twin muddy emerald mangrove islands flanking a winding river channel
      b.box(-3.6, 0.6, -1.6, 5.2, 0.9, 7.6, 0x4d7c0f);
      b.box(3.8, 0.6, 1.4, 4.8, 0.85, 7.2, 0x3f6212);
      // Tangled stilt-root Sundari mangrove trees
      for (const [tx, tz] of [[-4.4, -3.2], [-2.6, 0.6], [4.2, -0.4], [3.6, 3.2]]) {
        b.box(tx, 1.5, tz, 0.55, 2.8, 0.55, 0x78350f);
        b.box(tx - 0.45, 1.3, tz, 0.25, 1.2, 0.25, 0x92400e); // aerial prop roots
        b.box(tx + 0.45, 1.3, tz, 0.25, 1.2, 0.25, 0x92400e);
        b.box(tx, 4.3, tz, 2.6, 1.4, 2.6, 0x15803d);
      }
      // Iconic Royal Bengal Tiger prowling on the mudbank!
      b.box(-2.2, 1.5, -2.4, 2.1, 1.0, 0.85, 0xf97316);
      b.box(-1.6, 1.8, -2.4, 0.22, 0.8, 0.9, 0x0f172a); // black tiger stripe
      b.box(-2.4, 1.8, -2.4, 0.22, 0.8, 0.9, 0x0f172a);
      b.box(-1.0, 1.9, -2.4, 0.7, 0.7, 0.7, 0xfb923c); // tiger head
      // Wooden Bengali country boat gliding through the creek
      b.box(0.4, 0.75, 2.4, 1.1, 0.45, 2.8, 0x92400e);
      return true;
    }

    case 'sixtydomemosque': {
      // UNESCO 15th-century terracotta Shat Gombuj Mosque in Bagerhat crowned by rows of domes!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a); // Lush Khulna lawn
      b.box(0, 0.6, 0, 10.6, 0.45, 9.0, 0xd6cfc2); // Terraced courtyard
      // Massive Bengal Sultanate red-terracotta brick prayer hall with curved cornice
      b.box(0, 1.05, 0, 9.4, 3.4, 6.8, 0xb91c1c);
      for (const ax of [-3.2, -1.6, 0, 1.6, 3.2]) {
        b.box(ax, 1.2, 3.45, 0.95, 2.2, 0.22, 0x450a0a); // pointed arched bays
      }
      // Four round corner turret minarets crowned by mini domes
      b.corners(4.4, 1.05, 1.35, 4.6, 1.35, 0x991b1b);
      b.corners(4.4, 5.65, 1.1, 0.9, 1.1, 0x7f1d1d);
      // Iconic grid of 15 visible terracotta domes across the roof (representing all 77 domes!)
      for (const dx of [-3.0, -1.5, 0, 1.5, 3.0]) {
        for (const dz of [-1.8, 0, 1.8]) {
          b.box(dx, 4.45, dz, 1.2, 1.05, 1.2, 0xc2410c);
          b.box(dx, 5.5, dz, 0.7, 0.45, 0.7, 0x9a3412);
        }
      }
      return true;
    }

    case 'lalbaghfort': {
      // 17th-century Mughal red-brick Lalbagh Fort in Old Dhaka with Pari Bibi's marble tomb & lotus pond!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Mughal charbagh garden
      b.box(0, 0.6, 3.2, 6.4, 0.2, 3.0, 0x0ea5e9); // Reflecting Mughal water tank
      // Red-sandstone Mughal fortress wall & triple-arched grand South Gate
      b.box(0, 0.6, -3.8, 11.4, 2.8, 1.2, 0xb91c1c);
      b.box(0, 0.6, -3.4, 3.4, 4.2, 2.2, 0xdc2626);
      // Centerpiece Tomb of Pari Bibi — white marble & black basalt octagon with copper-gold dome!
      b.box(0, 0.6, -0.4, 4.6, 2.6, 4.6, 0xf8fafc);
      b.box(0, 3.2, -0.4, 3.2, 1.4, 3.2, 0xd97706); // brass-plated Mughal dome!
      b.box(0, 4.6, -0.4, 1.8, 0.85, 1.8, 0xfacc15);
      b.corners(2.1, 3.2, 0.75, 1.2, 0.75, 0xf5f5f4); // corner chhatri kiosks
      return true;
    }

    case 'coxsbazar': {
      // World's longest unbroken natural sandy sea beach (120 km) lined with colorful Sampan boats!
      b.box(0, 0, 2.8, 13.0, 0.55, 6.0, 0x0284c7); // Bay of Bengal surf
      b.box(0, 0.55, 0.4, 13.0, 0.35, 1.6, 0xe0f2fe, { opacity: 0.8 }); // rolling white surf foam
      b.box(0, 0, -2.6, 13.0, 0.65, 6.4, 0xfde68a); // Endless golden Cox's Bazar sand!
      // Sweeping green Himchari coastal hills in back
      b.box(0, 0.65, -4.6, 12.2, 2.4, 2.4, 0x15803d);
      // Iconic curved moon-shaped colorful Bangladeshi Sampan fishing boats on the beach!
      for (const [bx, bc] of [[-3.4, 0xdc2626], [0.2, 0x2563eb], [3.6, 0xfacc15]]) {
        b.box(bx, 0.7, -1.0, 2.4, 0.65, 1.1, bc);
        b.box(bx - 1.15, 1.25, -1.0, 0.4, 0.9, 0.4, 0xf97316); // upturned crescent prow!
        b.box(bx + 1.15, 1.25, -1.0, 0.4, 0.9, 0.4, 0xf97316);
      }
      // Bright striped beach parasols along the golden shore
      for (const ux of [-1.8, 2.0]) {
        b.box(ux, 0.65, -2.6, 0.18, 1.8, 0.18, 0xf8fafc);
        b.box(ux, 2.45, -2.6, 1.8, 0.45, 1.8, 0xec4899);
      }
      return true;
    }

    case 'ahsanmanzil': {
      // Iconic bubblegum-pink Indo-Saracenic Ahsan Manzil ("Pink Palace") on the Buriganga River!
      b.box(0, 0, 4.0, 13.0, 0.55, 3.6, 0x0284c7); // Buriganga River
      b.box(0, 0, -1.6, 13.0, 0.65, 8.2, 0x16a34a); // Riverfront palace lawn
      // Vivid rose-pink two-story colonnaded palace wings
      b.box(0, 0.65, -1.8, 10.6, 3.4, 5.0, 0xf472b6);
      // Grand sweeping white-trimmed front staircase ascending to the royal portico!
      for (let s = 0; s < 4; s++) {
        b.box(0, 0.65 + s * 0.45, 1.8 - s * 0.4, 3.2 - s * 0.2, 0.45, 0.55, 0xfbcfe8);
      }
      // Crisp white balustrades & towering central octagonal pink dome!
      b.box(0, 4.05, -1.8, 10.8, 0.45, 5.2, 0xf8fafc);
      b.box(0, 4.5, -1.8, 3.4, 2.0, 3.4, 0xec4899);
      b.box(0, 6.5, -1.8, 2.6, 1.5, 2.6, 0xdb2777);
      b.box(0, 8.0, -1.8, 0.3, 1.3, 0.3, 0xfacc15);
      return true;
    }

    case 'srimangaltea': {
      // Rolling emerald terraced tea estates of Srimangal ("Tea Capital of Bangladesh") & shade trees!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x166534);
      // Lush undulating stepped neon-green tea bush hills!
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.6 + i * 0.85, -3.4 + i * 1.4, 12.0, 0.9, 2.6, i % 2 === 0 ? 0x22c55e : 0x16a34a);
      }
      // Scattered umbrella-canopy Albizia shade trees across the emerald slopes
      for (const [tx, ty, tz] of [[-3.6, 1.5, -2.4], [2.4, 2.35, -1.0], [-1.4, 3.2, 0.8], [4.0, 4.0, 2.2]]) {
        b.box(tx, ty, tz, 0.4, 2.6, 0.4, 0x78350f);
        b.box(tx, ty + 2.6, tz, 2.4, 0.75, 2.4, 0x14532d);
      }
      // Traditional white-washed Sylhet tea bungalow perched on the top ridge!
      b.box(-0.6, 4.85, -3.6, 3.6, 1.6, 2.4, 0xf8fafc);
      b.box(-0.6, 6.45, -3.6, 4.0, 0.65, 2.8, 0xb91c1c);
      return true;
    }

    case 'paharpurvihara': {
      // UNESCO 8th-century Somapura Mahavihara — colossal cruciform terracotta Buddhist temple pyramid!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x65a30d); // Vast monastic quadrangle lawn
      // Outer monastic cell enclosure perimeter
      b.box(0, 0.6, -4.6, 11.4, 1.1, 1.0, 0xb45309);
      b.box(0, 0.6, 4.6, 11.4, 1.1, 1.0, 0xb45309);
      b.box(-5.2, 0.6, 0, 1.0, 1.1, 9.2, 0xb45309);
      b.box(5.2, 0.6, 0, 1.0, 1.1, 9.2, 0xb45309);
      // Iconic central cruciform stepped terracotta brick temple rising 21 meters!
      for (let i = 0; i < 4; i++) {
        const w = 7.4 - i * 1.4;
        const d = 3.8 - i * 0.55;
        b.box(0, 0.6 + i * 1.35, 0, w, 1.35, d, i % 2 === 0 ? 0xc2410c : 0xb45309);
        b.box(0, 0.6 + i * 1.35, 0, d, 1.35, w, i % 2 === 0 ? 0xc2410c : 0xb45309);
      }
      // Central stupa sanctuary crown!
      b.box(0, 6.0, 0, 2.2, 2.2, 2.2, 0x9a3412);
      return true;
    }

    // ==========================================
    // PAPUA NEW GUINEA (7)
    // ==========================================
    case 'haustambaran': {
      // Dramatic soaring Sepik River Haus Tambaran (Spirit House) with steep triangular painted gable!
      b.box(0, 0, 3.6, 13.0, 0.55, 4.2, 0x0369a1); // Winding Sepik River
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0x15803d); // Rainforest river clearing
      // Wooden stilts elevating the sacred ceremonial spirit house
      b.corners(2.6, 0.65, 0.55, 1.8, 0.55, 0x78350f);
      b.box(0, 2.45, -1.6, 6.4, 0.55, 5.8, 0x92400e);
      // Towering steep-pitched thatched A-frame roof soaring up like a bird's beak!
      for (let i = 0; i < 7; i++) {
        const w = 6.2 - i * 0.8;
        b.box(0, 3.0 + i * 1.05, -1.6, w, 1.1, 5.6 - i * 0.25, i % 2 === 0 ? 0xa16207 : 0x854d0e);
      }
      // Painted ochre, white & crimson ancestral spirit mask facade on the towering front gable!
      b.box(0, 3.6, 1.3, 4.2, 4.2, 0.25, 0xd97706);
      b.box(-0.9, 6.0, 1.48, 0.8, 0.7, 0.16, 0xf8fafc); // ancestral eyes!
      b.box(0.9, 6.0, 1.48, 0.8, 0.7, 0.16, 0xf8fafc);
      b.box(0, 4.5, 1.48, 1.6, 0.65, 0.16, 0xdc2626);
      // Carved dugout river canoe on the Sepik water
      b.box(1.8, 0.7, 3.6, 3.6, 0.45, 0.75, 0x78350f);
      return true;
    }

    case 'kokodatrack': {
      // Rugged 96 km Owen Stanley Range jungle ridge trail, mossy log bridge & Kokoda Memorial Arches!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x14532d);
      // Steep cloud-shrouded Owen Stanley rainforest mountain ridges
      b.box(-3.8, 0.6, -1.4, 5.0, 4.6, 8.6, 0x166534);
      b.box(3.8, 0.6, -1.4, 5.0, 5.2, 8.6, 0x15803d);
      // Muddy jungle river ravine & lashed timber suspension footbridge!
      b.box(0, 0.6, 0, 3.2, 0.35, 10.6, 0x0284c7);
      b.box(0, 2.4, 1.4, 4.6, 0.35, 1.2, 0x92400e);
      // Iconic Owers' Corner & Isurava four-pillar granite memorial stones on the ridge!
      for (const mx of [2.4, 3.3, 4.2, 5.1]) {
        b.box(mx, 5.8, -1.4, 0.55, 2.2, 0.45, 0x334155);
      }
      // Misty jungle cloud wisps drifting across the ridge
      b.box(-2.6, 6.4, -2.0, 4.6, 0.85, 2.4, 0xf8fafc, { opacity: 0.78 });
      return true;
    }

    case 'rabaulvolcano': {
      // Dramatic ash-black Tavurvur cone smoking beside turquoise Simpson Harbour caldera!
      b.box(0, 0, 3.2, 13.0, 0.6, 5.4, 0x0284c7); // Simpson Harbour
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0x44403c); // Volcanic ash shoreline
      // Steep charcoal-and-sulfur smoking Tavurvur cone
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.65 + i * 1.15, -1.6, 9.6 - i * 1.35, 1.2, 7.6 - i * 1.0, i % 2 === 0 ? 0x292524 : 0x57534e);
      }
      // Glowing molten vent & billowing grey-white volcanic steam plume!
      b.box(0, 7.55, -1.6, 2.2, 0.45, 2.0, 0xea580c, { emissive: 0xf97316, emissiveIntensity: 0.9 });
      b.box(0.4, 8.2, -1.6, 2.8, 1.5, 2.4, 0xd6d3d1, { opacity: 0.8 });
      b.box(1.4, 9.7, -1.6, 3.6, 1.3, 2.8, 0xe7e5e4, { opacity: 0.72 });
      // Half-buried volcanic ash rooftop peeking out at the base
      b.box(-4.2, 0.65, 0.8, 2.2, 1.1, 1.8, 0x94a3b8);
      return true;
    }

    case 'mountwilhelm': {
      // 4,509 m Mount Wilhelm — Oceania's highest mountain with granite spire & glacial Lake Piunde!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x166534); // Alpine moss highlands
      // Twin glacial tarn lakes (Lake Piunde & Aunde) gleaming below the ridge!
      b.box(-2.8, 0.6, 2.8, 4.4, 0.3, 3.4, 0x0ea5e9);
      b.box(3.2, 0.6, 3.0, 3.6, 0.3, 2.8, 0x0284c7);
      // Towering rugged grey-granite pyramid of Mount Wilhelm (4,509 m)
      for (let i = 0; i < 7; i++) {
        b.box(0, 0.6 + i * 1.35, -1.8, 10.6 - i * 1.4, 1.4, 7.0 - i * 0.85, i < 2 ? 0x15803d : i < 5 ? 0x64748b : 0x94a3b8);
      }
      // Crisp equatorial frost dusting the 4,509 m summit ridge & wooden summit marker!
      b.box(0, 10.05, -1.8, 2.0, 0.65, 1.8, 0xf8fafc);
      b.box(0, 10.7, -1.8, 0.25, 1.2, 0.25, 0xfacc15);
      return true;
    }

    case 'gorokahighlands': {
      // Famous Goroka Sing-Sing & Asaro Mudmen Highlands ceremonial arena!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Emerald Eastern Highlands valley
      b.box(0, 0.6, 0, 9.6, 0.25, 8.6, 0xca8a04); // Ceremonial sing-sing dance ground
      // Traditional thatched Highlands roundhouse (Kunai hut) in back
      b.box(0, 0.85, -3.2, 4.4, 1.8, 3.6, 0x78350f);
      b.box(0, 2.65, -3.2, 5.0, 1.6, 4.2, 0xa16207);
      // Iconic pale-clay Asaro Mudmen figures with sculpted grotesque white-clay masks & colorful Bird-of-Paradise headdresses!
      for (const [mx, mz] of [[-2.8, 1.2], [0, 1.8], [2.8, 1.2]]) {
        b.box(mx, 0.85, mz, 1.1, 2.2, 0.9, 0xd6d3d1); // clay-coated body
        b.box(mx, 3.05, mz, 1.35, 1.35, 1.2, 0xf8fafc); // giant sculpted clay mask!
        b.box(mx - 0.32, 3.65, mz + 0.62, 0.24, 0.24, 0.1, 0x0f172a);
        b.box(mx + 0.32, 3.65, mz + 0.62, 0.24, 0.24, 0.1, 0x0f172a);
        // Vibrant crimson & gold Bird of Paradise festival plumes!
        b.box(mx, 4.4, mz, 2.2, 0.85, 0.4, 0xfacc15);
        b.box(mx, 5.25, mz, 1.6, 0.6, 0.35, 0xdc2626);
      }
      return true;
    }

    case 'kimbebayreef': {
      // Coral Triangle biodiversity hotspot — vibrant sea-mount coral pinnacles & volcanic island backdrop!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7);
      b.box(0, 0.6, 0, 12.0, 0.16, 10.6, 0x22d3ee, { opacity: 0.7 });
      // Lush volcanic emerald cone rising across Kimbe Bay
      b.box(-3.6, 0.6, -3.2, 4.8, 3.8, 4.2, 0x15803d);
      b.box(-3.6, 4.4, -3.2, 2.8, 1.8, 2.6, 0x16a34a);
      // Towering underwater coral seamount pinnacles bursting with red sea whips, purple fans & clownfish!
      b.box(1.2, 0.65, 1.6, 3.4, 2.6, 3.2, 0xf43f5e);
      b.box(-2.4, 0.65, 2.4, 2.8, 2.0, 2.6, 0xa855f7);
      b.box(4.0, 0.65, -1.0, 2.6, 2.4, 2.6, 0xf97316);
      b.box(1.2, 3.25, 1.6, 1.6, 1.1, 1.6, 0xfacc15); // golden sea anemone crown!
      return true;
    }

    case 'trobriandyamhouse': {
      // Iconic Trobriand Islands ("Islands of Love") ornate painted wooden Bwayma Yam Storage Houses!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x06b6d4); // Coral atoll lagoon
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0xfde68a); // Coral sand village clearing
      // Twin elevated log-crib Bwayma Yam Houses brimming with golden yams & painted gables!
      for (const hx of [-2.8, 2.8]) {
        b.box(hx, 0.65, -1.4, 3.2, 1.1, 3.4, 0x78350f); // sturdy stilt base
        b.box(hx, 1.75, -1.4, 3.0, 2.0, 3.2, 0xd97706); // stacked golden harvest yams!
        // Dramatic curving thatched prow roof painted with white cowrie shells & crimson motifs!
        for (let i = 0; i < 4; i++) {
          b.box(hx, 3.75 + i * 0.85, -1.4, 3.6 - i * 0.75, 0.85, 3.8 + i * 0.25, i % 2 === 0 ? 0xa16207 : 0x92400e);
        }
        b.box(hx, 4.5, 0.7, 2.2, 2.2, 0.2, 0xdc2626);
        b.box(hx, 5.0, 0.82, 1.2, 1.0, 0.14, 0xf8fafc); // white shell pattern
      }
      return true;
    }

    // ==========================================
    // YEMEN (7)
    // ==========================================
    case 'socotratrees': {
      // Surreal alien landscape of Socotra Island — iconic umbrella-canopy Dragon's Blood Trees on limestone plateau!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706); // Arid Diksam limestone plateau
      b.box(0, 0.65, -1.4, 10.6, 1.6, 7.4, 0xb45309);
      b.box(0, 2.25, -2.0, 7.8, 1.0, 5.2, 0xd6cfc2); // pale karst boulders
      // Three unmistakable giant mushroom/umbrella-shaped Dracaena cinnabari Dragon's Blood Trees!
      const trees: [number, number, number, number][] = [
        [0, 3.25, -1.8, 1.3],
        [-3.8, 2.25, 1.2, 1.0],
        [3.8, 2.25, 0.8, 1.05],
      ];
      for (const [tx, ty, tz, s] of trees) {
        b.box(tx, ty, tz, 0.9 * s, 2.8 * s, 0.9 * s, 0xa8a29e); // stout pale trunk
        // Branching upward-splayed limbs supporting dense saucer-dome emerald umbrella!
        b.box(tx - 0.8 * s, ty + 2.4 * s, tz, 1.4 * s, 0.55 * s, 0.55 * s, 0x78716c);
        b.box(tx + 0.8 * s, ty + 2.4 * s, tz, 1.4 * s, 0.55 * s, 0.55 * s, 0x78716c);
        b.box(tx, ty + 3.0 * s, tz, 4.4 * s, 0.85 * s, 4.4 * s, 0x15803d); // wide umbrella disc!
        b.box(tx, ty + 3.85 * s, tz, 3.4 * s, 0.65 * s, 3.4 * s, 0x16a34a);
        b.box(tx, ty + 1.8 * s, tz + 0.45 * s, 0.25, 0.6, 0.14, 0xdc2626); // crimson resin drop!
      }
      return true;
    }

    case 'shibamtowers': {
      // UNESCO 16th-century Shibam ("Manhattan of the Desert") — soaring 7-story mudbrick skyscrapers!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706); // Wadi Hadhramaut desert floor
      b.box(0, 0.65, 0, 11.0, 1.0, 9.2, 0xb45309); // Fortified earthen city wall base
      // Tightly packed Manhattan-like skyline of towering ochre adobe skyscrapers with white lime-washed tops!
      const towers: [number, number, number, number][] = [
        [-3.4, -2.0, 2.1, 7.6], [-0.8, -2.2, 2.2, 8.8], [1.8, -2.0, 2.1, 7.2], [4.0, -1.8, 1.8, 6.2],
        [-3.2, 1.4, 2.0, 6.6], [-0.6, 1.6, 2.2, 7.8], [2.0, 1.4, 2.1, 8.2], [4.0, 1.6, 1.8, 5.8],
      ];
      for (const [tx, tz, tw, th] of towers) {
        b.box(tx, 1.65, tz, tw, th, tw, 0xc26d3a);
        b.box(tx, 1.65 + th, tz, tw * 0.96, 0.95, tw * 0.96, 0xf8fafc); // whitewash lime roof cap!
        for (let wy = 3.2; wy < 1.65 + th - 0.5; wy += 1.5) {
          b.box(tx, wy, tz + tw * 0.5 + 0.04, 0.55, 0.55, 0.1, 0x292524);
        }
      }
      return true;
    }

    case 'sanaaoldcity': {
      // UNESCO Old City of Sana'a — iconic terracotta-brick tower houses frosted with white gypsum "gingerbread" trim!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xa8a29e); // Cobblestone bazaar square
      // Cluster of ornate Yemeni multi-story brick tower houses with white gypsum bands & stained-glass qamariya arches!
      const houses: [number, number, number, number][] = [
        [-3.4, -1.2, 3.0, 7.2], [0, -1.4, 3.4, 8.6], [3.4, -1.2, 3.0, 7.0],
      ];
      for (const [hx, hz, hw, hh] of houses) {
        b.box(hx, 0.6, hz, hw, 2.2, 3.2, 0x78716c); // dark basalt ground floor
        b.box(hx, 2.8, hz, hw, hh - 2.2, 3.0, 0x9a3412); // rich terracotta upper stories
        // Signature white gypsum "gingerbread" horizontal frostings & colored semicircular windows!
        for (let fy = 3.8; fy < hh + 0.2; fy += 1.6) {
          b.box(hx, fy, hz, hw + 0.12, 0.35, 3.12, 0xf8fafc);
          b.box(hx - 0.6, fy + 0.65, hz + 1.55, 0.55, 0.6, 0.12, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
          b.box(hx + 0.6, fy + 0.65, hz + 1.55, 0.55, 0.6, 0.12, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        }
        b.box(hx, 0.6 + hh, hz, hw + 0.16, 0.5, 3.16, 0xf8fafc); // white rooftop parapet
      }
      // Graceful white-domed Sana'a minaret rising behind
      b.box(-4.6, 0.6, 2.4, 1.3, 7.4, 1.3, 0xb45309);
      b.box(-4.6, 8.0, 2.4, 1.4, 1.3, 1.4, 0xf8fafc);
      return true;
    }

    case 'daralhajar': {
      // Surreal 1930s Imam's "Rock Palace" (Dar al-Hajar) balanced impossibly atop a towering natural spire in Wadi Dhar!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Lush Wadi Dhar orchard valley
      // Colossal sculpted ochre sandstone pinnacle jutting straight up from the valley floor!
      b.box(0, 0.6, 0, 6.2, 2.4, 5.4, 0xb45309);
      b.box(0, 3.0, 0, 4.6, 2.8, 4.2, 0xc26d3a);
      // Five-story white-trimmed Yemeni fairy-tale palace fused seamlessly onto the rocky spire!
      b.box(0, 5.8, 0, 4.8, 3.8, 4.0, 0xd97706);
      b.box(0, 6.8, 0, 4.95, 0.35, 4.15, 0xf8fafc);
      b.box(0, 8.2, 0, 4.95, 0.35, 4.15, 0xf8fafc);
      b.box(0, 9.6, 0, 3.4, 1.8, 3.0, 0xf5efe6); // top mafraj viewing pavilion!
      b.box(0, 11.4, 0, 3.7, 0.4, 3.3, 0xf8fafc);
      return true;
    }

    case 'detwahlagoon': {
      // Socotra's blinding-white Detwah sandbank lagoon meeting turquoise Arabian Sea & towering Qalansiyah cliffs!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Electric turquoise lagoon
      b.box(0, 0.6, 0, 12.0, 0.16, 10.6, 0x67e8f9, { opacity: 0.72 });
      // Sweeping S-curved powdery white sand dunes & tidal spits!
      b.box(-2.4, 0.65, 2.2, 7.6, 0.55, 2.8, 0xf8fafc);
      b.box(2.2, 0.65, -0.4, 6.4, 0.55, 2.6, 0xfef3c7);
      // Towering golden-limestone Qalansiyah mountain headland plunging to the lagoon!
      b.box(0, 0.6, -4.0, 12.2, 4.4, 3.2, 0xd97706);
      b.box(0, 5.0, -4.2, 10.4, 2.0, 2.4, 0xe7dcc8);
      // Egyptian vulture gliding over the turquoise shallows
      b.box(0.8, 6.2, 0.8, 2.0, 0.25, 0.7, 0xf8fafc);
      return true;
    }

    case 'maribsheba': {
      // Ancient 8th-century BCE Mahram Bilqis (Temple of the Moon God / Queen of Sheba Pillars) rising from desert sands!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xf59e0b); // Marib golden dunes
      b.box(0, 0.65, -0.4, 10.2, 1.1, 7.6, 0xd97706); // Excavated temple court
      // Five iconic monolithic rectangular Sabaean limestone pillars crowned with carved lintel!
      for (let i = 0; i < 5; i++) {
        const px = -3.6 + i * 1.8;
        b.box(px, 1.75, 0.8, 0.95, 6.4, 0.95, 0xe7dcc8);
      }
      b.box(0, 8.15, 0.8, 8.8, 0.85, 1.15, 0xd6cfc2); // crowning limestone architrave!
      // Sweeping oval sanctuary stone wall emerging from windblown desert sand behind
      b.box(0, 1.75, -2.6, 8.4, 2.4, 1.4, 0xc2b59b);
      return true;
    }

    case 'shaharahbridge': {
      // Jaw-dropping 17th-century single-arch limestone Shaharah Bridge suspended across a 300 m mountain abyss!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x334155); // Deep misty gorge abyss
      // Twin sheer terraced Yemeni mountain cliffs separated by a dramatic vertical chasm!
      b.box(-4.2, 0.6, 0, 4.4, 6.2, 9.6, 0x78716c);
      b.box(4.2, 0.6, 0, 4.4, 6.2, 9.6, 0x78716c);
      // Graceful soaring single-arch stone Bridge of Sighs spanning the dizzying canyon!
      b.box(0, 5.4, 0, 5.4, 0.95, 1.8, 0xe7dcc8);
      b.box(-2.0, 4.2, 0, 1.2, 1.4, 1.8, 0xd6cfc2); // arch haunches
      b.box(2.0, 4.2, 0, 1.2, 1.4, 1.8, 0xd6cfc2);
      // Stone cliff-edge fortress houses crowning Mount Shaharah on both sides!
      b.box(-4.4, 6.8, -1.6, 2.8, 2.4, 2.6, 0xd6cfc2);
      b.box(4.4, 6.8, -1.6, 2.8, 2.6, 2.6, 0xe7dcc8);
      return true;
    }

    // ==========================================
    // BRUNEI (7)
    // ==========================================
    case 'bruneigoldenmosque': {
      // Sultan Omar Ali Saifuddien Mosque — shimmering pure-gold dome, white marble & ceremonial stone barge in lagoon!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Mirror-calm artificial lagoon
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x38bdf8, { opacity: 0.72 });
      // Crisp Italian white marble mosque podium & colonnades
      b.box(-1.0, 0.6, -1.4, 8.2, 3.4, 6.6, 0xf8fafc);
      // Radiant 24-karat pure gold main dome!
      b.box(-1.0, 4.0, -1.4, 4.4, 1.6, 4.4, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(-1.0, 5.6, -1.4, 3.2, 1.4, 3.2, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(-1.0, 7.0, -1.4, 0.3, 1.6, 0.3, 0xfacc15);
      // Soaring 52 m white marble Renaissance-Islamic minaret!
      b.box(3.8, 0.6, -2.4, 1.4, 8.2, 1.4, 0xf8fafc);
      b.box(3.8, 8.8, -2.4, 1.1, 1.2, 1.1, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Famous ornate 16th-century-style Royal Ceremonial Mahligai Stone Barge floating right in the lagoon!
      b.box(1.8, 0.75, 3.2, 4.8, 1.2, 1.8, 0xe7dcc8);
      b.box(1.8, 1.95, 3.2, 2.2, 1.1, 1.4, 0xfacc15);
      return true;
    }

    case 'kampongayer': {
      // "Venice of the East" — world's largest stilt water village spanning Brunei River with pastel houses & boardwalks!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Brunei River
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x38bdf8, { opacity: 0.68 });
      // Interconnected wooden stilt boardwalk walkways crisscrossing the river!
      b.box(0, 1.55, 0, 11.6, 0.25, 1.2, 0x92400e);
      b.box(0, 1.55, 0, 1.2, 0.25, 10.4, 0x92400e);
      // Colorful pastel Malay stilt houses perched on timber pilings!
      const houses: [number, number, number, number][] = [
        [-3.4, -2.8, 0x38bdf8, 0xb91c1c], [3.4, -2.8, 0xfde047, 0x15803d],
        [-3.4, 2.8, 0xf472b6, 0x1d4ed8], [3.4, 2.8, 0x4ade80, 0xd97706],
      ];
      for (const [hx, hz, wall, roof] of houses) {
        b.box(hx - 1.0, 0.6, hz - 0.8, 0.28, 1.2, 0.28, 0x78350f);
        b.box(hx + 1.0, 0.6, hz + 0.8, 0.28, 1.2, 0.28, 0x78350f);
        b.box(hx, 1.8, hz, 3.0, 1.7, 2.4, wall);
        b.box(hx, 3.5, hz, 3.4, 0.85, 2.8, roof);
      }
      // Fast wooden water-taxi boat zipping down the canal!
      b.box(-0.2, 0.72, 4.2, 2.2, 0.45, 0.75, 0xf8fafc);
      return true;
    }

    case 'ulutemburong': {
      // Pristine Borneo rainforest of Ulu Temburong crowned by its famous 50 m aluminum treetop Canopy Walkway!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x14532d);
      b.box(0, 0.6, 3.6, 12.2, 0.25, 2.6, 0x0284c7); // Temburong River & longboat
      // Towering emergent Borneo Dipterocarp rainforest giants!
      for (const [tx, tz, th] of [[-4.0, -2.4, 6.2], [0, -2.8, 6.8], [4.0, -2.4, 6.0], [-2.2, 0.6, 5.4], [2.4, 0.8, 5.6]]) {
        b.box(tx, 0.6, tz, 0.8, th, 0.8, 0x78350f);
        b.box(tx, 0.6 + th, tz, 3.4, 1.8, 3.4, 0x15803d);
      }
      // Iconic 50 m tall steel-truss Canopy Observation Towers & swaying treetop skybridges above the canopy!
      for (const sx of [-3.4, 0, 3.4]) {
        b.box(sx, 0.6, -0.6, 1.1, 8.8, 1.1, 0x94a3b8);
      }
      b.box(0, 8.6, -0.6, 8.2, 0.35, 0.9, 0xe2e8f0); // treetop canopy bridge!
      return true;
    }

    case 'jameasrmosque': {
      // Jame' Asr Hassanil Bolkiah Mosque — Brunei's grandest mosque crowned by 29 gleaming 24-karat gold domes!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Landscaped fountain gardens
      b.box(0, 0.6, 0, 10.8, 0.5, 9.2, 0xf5f5f4); // Polished marble terrace
      // Ornate turquoise-tiled & white-marble prayer sanctuary
      b.box(0, 1.1, -0.4, 8.8, 3.6, 6.8, 0xf8fafc);
      b.box(0, 1.3, 3.05, 7.2, 2.4, 0.2, 0x0ea5e9); // turquoise glazed arches
      // Grand central 24k gold dome surrounded by cluster of gleaming golden domes!
      b.box(0, 4.7, -0.4, 3.6, 2.4, 3.6, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(0, 7.1, -0.4, 0.3, 1.3, 0.3, 0xfde047);
      for (const [dx, dz] of [[-2.8, -2.0], [2.8, -2.0], [-2.8, 1.2], [2.8, 1.2], [0, -2.4], [0, 1.8]]) {
        b.box(dx, 4.7, dz, 1.35, 1.3, 1.35, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // Four soaring 58 m tiled-and-gold corner minarets!
      b.corners(4.4, 1.1, 1.1, 7.4, 1.1, 0xf1f5f9);
      b.corners(4.4, 8.5, 1.0, 1.1, 1.0, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      return true;
    }

    case 'istananuruliman': {
      // Istana Nurul Iman — world's largest residential palace (1,788 rooms) with sweeping golden Malay roofs!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Rolling green palace hills
      b.box(0, 0.6, 3.4, 11.4, 0.25, 2.4, 0x0284c7); // Brunei River sweep
      // Colossal white-marble palace complex with sweeping curved golden Malay vaulted roofs!
      b.box(0, 0.6, -1.4, 11.2, 3.2, 5.6, 0xf8fafc);
      b.box(-3.6, 3.8, -1.4, 3.8, 1.4, 4.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(3.6, 3.8, -1.4, 3.8, 1.4, 4.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Soaring central golden royal throne dome & grand arched entrance!
      b.box(0, 3.8, -1.4, 3.8, 2.6, 3.8, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(0, 6.4, -1.4, 2.4, 1.2, 2.4, 0xfacc15);
      b.box(0, 0.8, 1.45, 2.8, 2.4, 0.3, 0xd97706);
      return true;
    }

    case 'jerudongcoast': {
      // Grand oceanfront Empire Lagoon Pavilion & sunset palm promenade on the South China Sea!
      b.box(0, 0, 3.0, 13.0, 0.55, 5.6, 0x06b6d4); // Crystal South China Sea & lagoon
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0xfef3c7); // Golden beach & marble terrace
      // Iconic grand white-and-gold waterfront atrium overlooking infinity seawater pools!
      b.box(0, 0.65, -2.4, 9.6, 4.2, 4.4, 0xf8fafc);
      for (const cx of [-3.4, -1.7, 0, 1.7, 3.4]) {
        b.box(cx, 0.65, -0.1, 0.45, 4.2, 0.45, 0xfacc15); // gilded colonnade pillars!
      }
      b.box(0, 4.85, -2.4, 10.2, 1.2, 4.8, 0x0f766e); // sweeping tropical sea-green pavilion roof
      // Illuminated sunset lagoon pool & leaning palms
      b.box(0, 0.7, 1.4, 7.4, 0.25, 2.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      for (const px of [-5.0, 5.0]) {
        b.box(px, 0.65, 1.2, 0.4, 3.0, 0.4, 0x78350f);
        b.box(px, 3.65, 1.2, 2.0, 0.7, 2.0, 0x16a34a);
      }
      return true;
    }

    case 'tasekmerimbun': {
      // Brunei's largest blackwater heritage lake with iconic timber footbridge leading to sacred central island!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1e293b); // Tannin-rich mirror-dark blackwater lake!
      b.box(0, 0.6, 0, 11.8, 0.14, 10.6, 0x334155, { opacity: 0.78 });
      // Lush emerald central Pulau Jelundong island & wooden Bornean gazebo pavilion
      b.box(0, 0.6, -1.6, 6.2, 1.0, 5.6, 0x15803d);
      b.box(0, 1.6, -1.6, 3.0, 1.8, 2.6, 0x92400e);
      b.box(0, 3.4, -1.6, 3.6, 0.9, 3.2, 0xb45309);
      // Long picturesque weathered-timber boardwalk bridge stretching across the mirror lake!
      b.box(0, 1.0, 3.2, 1.4, 0.35, 5.0, 0xa16207);
      // Floating emerald water lilies & swamp forest trees
      b.box(-4.2, 0.7, 1.8, 1.4, 0.15, 1.4, 0x22c55e);
      b.box(4.0, 0.7, -2.4, 1.6, 0.15, 1.6, 0x22c55e);
      return true;
    }

    // ==========================================
    // PALAU (7)
    // ==========================================
    case 'palaurockislands': {
      // UNESCO Rock Islands Southern Lagoon — iconic wave-undercut emerald "mushroom" limestone islets!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Neon-turquoise Palau lagoon
      b.box(0, 0.6, 0, 12.0, 0.16, 10.6, 0x67e8f9, { opacity: 0.72 });
      // Four signature undercut emerald "mushroom" karst islands rising straight from electric-blue sea!
      const islets: [number, number, number][] = [
        [-3.2, -1.8, 1.25], [2.8, -2.2, 1.1], [-1.4, 2.4, 0.95], [3.6, 2.0, 1.0],
      ];
      for (const [ix, iz, s] of islets) {
        // Narrow wave-carved limestone stem!
        b.box(ix, 0.6, iz, 1.4 * s, 1.4 * s, 1.4 * s, 0xd6cfc2);
        // Overhanging lush rounded jungle dome mushroom cap!
        b.box(ix, 0.6 + 1.4 * s, iz, 3.2 * s, 1.4 * s, 3.2 * s, 0x15803d);
        b.box(ix, 0.6 + 2.8 * s, iz, 2.2 * s, 0.9 * s, 2.2 * s, 0x16a34a);
      }
      // Tiny white kayak gliding between the mushroom islets
      b.box(0.4, 0.75, 0.2, 1.6, 0.3, 0.55, 0xf8fafc);
      return true;
    }

    case 'jellyfishlake': {
      // Ongeim'l Tketau — landlocked emerald marine lake filled with glowing stingless Golden Jellyfish!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Jungle-ringed limestone crater island
      // Steep emerald karst walls enclosing the secret marine lake
      b.box(0, 0.6, -4.4, 12.2, 2.8, 2.6, 0x166534);
      b.box(-4.8, 0.6, 0, 2.6, 2.6, 8.6, 0x166534);
      b.box(4.8, 0.6, 0, 2.6, 2.6, 8.6, 0x166534);
      // Translucent emerald-teal marine lake basin
      b.box(0, 0.6, 0.4, 7.6, 1.2, 7.4, 0x0d9488, { opacity: 0.78 });
      // Swarm of glowing translucent golden-amber Mastigias jellyfish drifting toward the sun!
      const jellies: [number, number, number][] = [
        [-1.8, 2.6, -0.6], [0.4, 3.6, 0.8], [2.2, 2.8, -1.0],
        [-0.6, 4.4, -1.6], [1.6, 4.0, 1.8], [-2.2, 3.4, 2.0],
      ];
      for (const [jx, jy, jz] of jellies) {
        b.box(jx, jy, jz, 1.1, 0.75, 1.1, 0xf59e0b, { emissive: 0xfacc15, emissiveIntensity: 0.75, opacity: 0.88 });
        b.box(jx, jy - 0.65, jz, 0.55, 0.65, 0.55, 0xfde68a, { opacity: 0.75 }); // trailing tentacles
      }
      return true;
    }

    case 'palaumilkyway': {
      // Surreal opaque milky-aquamarine cove of Palau where soft white limestone mud coats the sea floor!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x67e8f9); // Glowing opaque milky-aqua water!
      b.box(0, 0.6, 0, 11.8, 0.18, 10.6, 0xcffafe, { emissive: 0x67e8f9, emissiveIntensity: 0.35, opacity: 0.82 });
      // Encircling sheer emerald limestone Rock Island amphitheater walls
      b.box(-4.4, 0.6, -2.0, 3.6, 4.2, 6.8, 0x15803d);
      b.box(4.4, 0.6, -2.0, 3.6, 4.0, 6.8, 0x16a34a);
      b.box(0, 0.6, -4.4, 6.4, 3.4, 2.8, 0x166534);
      // White chalky mineral mud bank & tour boat anchored in the glowing milk-blue bay!
      b.box(0, 0.7, 0.4, 3.6, 0.35, 2.8, 0xf8fafc);
      b.box(0, 1.05, 2.6, 2.6, 0.65, 1.2, 0xf8fafc);
      b.box(0, 1.7, 2.6, 1.6, 0.5, 0.9, 0x0284c7);
      return true;
    }

    case 'palaubluecorner': {
      // World-famous Blue Corner sheer coral drop-off — swirling grey reef sharks & neon sea fans!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1e3a8a); // Deep cobalt Philippine Sea drop-off
      // Dramatic 90-degree vertical coral reef plateau jutting out into deep blue current!
      b.box(-2.8, 0.6, -1.6, 6.8, 3.4, 7.2, 0x0d9488);
      b.box(-2.2, 4.0, -1.2, 2.2, 1.1, 2.2, 0xf43f5e); // vivid table corals
      b.box(-4.2, 4.0, 0.4, 1.8, 1.2, 1.8, 0xf97316);
      b.box(-1.0, 4.0, -3.2, 2.0, 1.0, 2.0, 0xa855f7);
      // Sleek grey reef sharks & Napoleon wrasse patrolling the blue drop-off edge!
      for (const [sx, sy, sz] of [[2.6, 4.2, 0.8], [3.6, 2.8, -1.8]]) {
        b.box(sx, sy, sz, 3.2, 0.7, 0.9, 0x94a3b8);
        b.box(sx + 0.2, sy + 0.7, sz, 0.65, 0.65, 0.2, 0x64748b); // dorsal fin!
        b.box(sx - 1.8, sy + 0.1, sz, 0.7, 1.1, 0.22, 0x64748b); // tail fin
      }
      return true;
    }

    case 'badrulchau': {
      // Mysterious 2,000-year-old Badrulchau hillside lined with 37 giant carved basalt face monoliths!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Lush northern Babeldaob ridge
      b.box(0, 0.65, -0.8, 11.2, 1.6, 8.6, 0x16a34a);
      // Two ceremonial rows of ancient carved basalt monolith pillars (with carved faces!)
      for (const mz of [-2.4, 1.2]) {
        for (const mx of [-4.0, -2.0, 0, 2.0, 4.0]) {
          const h = 2.6 + ((Math.abs(mx) + Math.abs(mz)) % 1.4);
          b.box(mx, 2.25, mz, 1.0, h, 1.0, 0x57534e);
          b.box(mx, 2.25 + h - 0.8, mz + 0.52, 0.55, 0.45, 0.1, 0x292524); // ancient carved face!
        }
      }
      // Coconut palm overlooking the Pacific coast behind
      b.box(4.8, 2.25, -3.6, 0.45, 3.6, 0.45, 0x78350f);
      b.box(4.8, 5.85, -3.6, 2.4, 0.8, 2.4, 0x22c55e);
      return true;
    }

    case 'ngardmaufalls': {
      // Palau's tallest 30 m broad curtain waterfall thundering through emerald Babeldaob jungle!
      b.box(0, 0, 3.6, 13.0, 0.6, 4.4, 0x06b6d4); // Shallow rocky splash basin
      // Wide stepped ochre-basalt rainforest cliff wall
      b.box(0, 0.6, -2.0, 12.2, 4.8, 6.4, 0x78350f);
      b.box(0, 5.4, -2.0, 12.2, 0.9, 6.4, 0x15803d);
      // Broad gleaming white-aqua curtain cascade pouring across the full cliff face!
      b.box(0, 0.7, 1.35, 8.2, 4.9, 0.7, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      b.box(0, 0.6, 2.1, 8.8, 0.5, 1.6, 0xf8fafc, { opacity: 0.85 });
      // Tropical giant fern & jungle canopy framing the upper falls
      for (const tx of [-4.6, 0, 4.6]) {
        b.box(tx, 6.3, -2.6, 0.55, 2.2, 0.55, 0x78350f);
        b.box(tx, 8.5, -2.6, 2.8, 1.2, 2.8, 0x22c55e);
      }
      return true;
    }

    case 'peleliubeach': {
      // Tranquil ivory-sand Orange Beach & crystal reef flats of historic Peleliu Island!
      b.box(0, 0, 2.8, 13.0, 0.55, 6.0, 0x06b6d4); // Crystal coral shallows
      b.box(0, 0.55, 2.8, 11.8, 0.16, 4.8, 0x67e8f9, { opacity: 0.72 });
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xfef3c7); // White coral sand beach
      // Lush green jungle palms & historic limestone Bloody Nose Ridge inland
      b.box(0, 0.65, -4.4, 11.6, 2.4, 2.8, 0x15803d);
      for (const px of [-4.0, -0.6, 3.4]) {
        b.box(px, 0.65, -2.4, 0.42, 3.4, 0.42, 0x92400e);
        b.box(px, 4.05, -2.4, 2.4, 0.8, 2.4, 0x22c55e);
      }
      // Vibrant submerged reef corals along the sandy drop-off
      b.box(-2.8, 0.6, 3.2, 2.4, 0.85, 1.8, 0xf43f5e);
      b.box(2.6, 0.6, 3.6, 2.4, 0.85, 1.8, 0xf59e0b);
      return true;
    }

    // ==========================================
    // VANUATU (7)
    // ==========================================
    case 'mountyasur': {
      // Roaring Mount Yasur on Tanna Island — world's most accessible active volcano shooting molten lava bombs!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x292524); // Black ash plain of Siwi
      // Steep blackened ash-cone rising to a glowing caldera!
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.6 + i * 1.15, 0, 10.6 - i * 1.35, 1.2, 9.6 - i * 1.15, i % 2 === 0 ? 0x1c1917 : 0x44403c);
      }
      // Blazing incandescent molten vent & erupting fountain of glowing lava bombs!
      b.box(0, 7.5, 0, 3.0, 0.55, 2.8, 0xea580c, { emissive: 0xf97316, emissiveIntensity: 1.1 });
      b.box(0, 8.1, 0, 1.6, 1.6, 1.6, 0xfde047, { emissive: 0xfacc15, emissiveIntensity: 1.2 });
      // Flying fiery lava sparks shooting into the night sky!
      for (const [lx, ly, lz] of [[-1.6, 10.0, 0.6], [1.4, 10.6, -0.4], [0.2, 11.4, 0.8], [-0.8, 9.4, -1.2]]) {
        b.box(lx, ly, lz, 0.55, 0.55, 0.55, 0xf97316, { emissive: 0xef4444, emissiveIntensity: 1.2 });
      }
      return true;
    }

    case 'efatebluelagoon': {
      // Vivid neon-cerulean freshwater-tidal Blue Lagoon on Efate with giant banyan rope swing!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4);
      b.box(0, 0.6, 0.8, 10.4, 0.18, 8.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.3, opacity: 0.78 });
      // Lush jungle limestone shoreline framing the glowing turquoise pool
      b.box(0, 0.6, -4.2, 12.4, 1.6, 3.2, 0x15803d);
      b.box(-4.8, 0.6, 0, 2.8, 1.3, 9.4, 0x16a34a);
      // Giant overarching tropical banyan tree with iconic rope swing dangling over the neon blue water!
      b.box(-3.8, 1.9, -2.4, 1.1, 4.6, 1.1, 0x78350f);
      b.box(-1.2, 5.8, -1.2, 6.2, 0.9, 1.2, 0x92400e); // sweeping overhanging branch!
      b.box(-2.2, 6.7, -1.8, 6.4, 1.8, 4.2, 0x16a34a);
      b.box(1.4, 2.2, -1.2, 0.16, 3.6, 0.16, 0xfde68a); // iconic rope swing!
      b.box(1.4, 1.9, -1.2, 0.65, 0.3, 0.45, 0x78350f); // wooden swing seat
      return true;
    }

    case 'champagnebeach': {
      // Espiritu Santo's powdery white crescent Champagne Beach where submarine volcanic gas fizzes in crystal blue sea!
      b.box(0, 0, 2.4, 13.0, 0.55, 6.6, 0x06b6d4); // Crystal fizzing champagne shallows
      b.box(0, 0.55, 2.2, 11.6, 0.16, 5.2, 0x67e8f9, { opacity: 0.72 });
      // Blinding-white sweeping crescent sandbar & emerald headland palms
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xf8fafc);
      b.box(-4.4, 0.65, -3.4, 4.2, 2.2, 3.8, 0x15803d);
      b.box(4.4, 0.65, -3.4, 4.2, 2.2, 3.8, 0x15803d);
      for (const px of [-2.4, 0.2, 2.6]) {
        b.box(px, 0.65, -3.2, 0.42, 3.4, 0.42, 0x92400e);
        b.box(px, 4.05, -3.2, 2.4, 0.75, 2.4, 0x22c55e);
      }
      // Sparkling white effervescent bubbles rising along the turquoise water's edge!
      for (const bx of [-3.2, -1.0, 1.2, 3.4]) {
        b.box(bx, 0.72, 1.2, 0.6, 0.25, 0.6, 0xffffff, { emissive: 0xe0f2fe, emissiveIntensity: 0.5 });
      }
      return true;
    }

    case 'pentecosttower': {
      // Iconic 30 m hand-lashed wooden Naghol Land Diving Tower on Pentecost Island — birthplace of bungee jumping!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Steep jungle hill clearing
      b.box(0, 0.6, 2.4, 6.4, 0.45, 5.2, 0x92400e); // Softly tilled red-earth landing slope!
      // Towering lattice timber-and-vine Naghol scaffold tower rising 30 meters!
      for (let tier = 0; tier < 6; tier++) {
        const y = 0.6 + tier * 1.55;
        const w = 3.8 - tier * 0.28;
        b.box(-w * 0.5, y, -1.8, 0.35, 1.6, 0.35, 0x78350f);
        b.box(w * 0.5, y, -1.8, 0.35, 1.6, 0.35, 0x78350f);
        b.box(-w * 0.5, y, -3.4, 0.35, 1.6, 0.35, 0x78350f);
        b.box(w * 0.5, y, -3.4, 0.35, 1.6, 0.35, 0x78350f);
        b.box(0, y + 1.35, -2.6, w + 0.4, 0.28, 2.0, 0xa16207); // horizontal diving platform!
        // Protruding wooden springboard diving plank facing the slope
        b.box(0, y + 1.4, -0.7, 0.85, 0.22, 1.8, 0xd97706);
      }
      // Trailing jungle vines tied from the summit plank!
      b.box(0, 5.4, 0.1, 0.16, 4.4, 0.16, 0x22c55e);
      return true;
    }

    case 'millenniumcave': {
      // Dramatic sunlit jungle canyon & towering cathedral cave mouth of Espiritu Santo's Millennium Cave!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0d9488); // Emerald jungle river flowing through the cave
      // Towering moss-covered volcanic gorge cliffs arcing overhead into a monumental cave portal!
      b.box(-4.2, 0.6, -0.4, 4.2, 6.6, 9.8, 0x44403c);
      b.box(4.2, 0.6, -0.4, 4.2, 6.6, 9.8, 0x44403c);
      b.box(0, 6.2, -1.8, 11.4, 2.0, 6.6, 0x57534e); // cavernous rock roof!
      b.box(0, 8.2, -1.8, 11.2, 0.9, 6.4, 0x15803d); // dense rainforest canopy atop the cave!
      // Glowing shafts of emerald sunlight & waterfall streaming into the canyon pool!
      b.box(-2.0, 0.7, 2.2, 0.7, 5.5, 0.6, 0xe0f2fe, { opacity: 0.8 });
      b.box(0, 0.7, -1.2, 4.2, 4.8, 3.6, 0x0f172a); // dark cavernous tunnel depths
      return true;
    }

    case 'nandabluehole': {
      // Glowing sapphire-electric freshwater Nanda Blue Hole ringed by lush rainforest palms & viewing deck!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d);
      // Glowing surreal neon-cobalt circular spring basin!
      b.box(0, 0.6, 0.4, 7.6, 0.45, 7.2, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.5 });
      b.box(0, 1.05, 0.4, 5.4, 0.14, 5.0, 0x38bdf8, { emissive: 0x22d3ee, emissiveIntensity: 0.55, opacity: 0.85 });
      // Rustic wooden swimming jetty & thatched tropical gazebo
      b.box(0, 1.15, 3.6, 2.2, 0.3, 2.6, 0x92400e);
      b.box(3.8, 0.6, -3.4, 2.8, 1.8, 2.4, 0xa16207);
      b.box(3.8, 2.4, -3.4, 3.2, 0.85, 2.8, 0xd97706);
      // Tall tropical coconut & fern canopy surrounding the glowing pool
      for (const [tx, tz] of [[-4.6, -3.2], [-4.8, 2.0], [4.6, 1.8]]) {
        b.box(tx, 0.6, tz, 0.5, 3.8, 0.5, 0x78350f);
        b.box(tx, 4.4, tz, 2.6, 1.1, 2.6, 0x22c55e);
      }
      return true;
    }

    case 'underwaterpost': {
      // World's only official Underwater Post Office submerged 3 meters deep off Hideaway Island!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Crystal Mele Bay coral floor
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x67e8f9, { opacity: 0.68 });
      b.box(0, 0.6, 0, 8.8, 0.35, 7.8, 0xfef3c7); // sandy coral seabed
      // Iconic giant submerged fiberglass-and-steel Post Office Kiosk with red postbox & floating yellow flag!
      b.box(0, 0.95, 0, 3.4, 3.6, 3.4, 0x94a3b8); // underwater postal booth!
      b.box(0, 4.55, 0, 3.8, 0.6, 3.8, 0x0284c7);
      b.box(0, 2.2, 1.8, 1.2, 1.8, 0.6, 0xdc2626); // bright red waterproof mail drop slot!
      b.box(0, 5.15, 0, 0.22, 3.2, 0.22, 0xe2e8f0); // surface marker buoy pole
      b.box(0.8, 7.6, 0, 1.4, 0.9, 0.16, 0xfacc15); // "OPEN" postal flag!
      // Colorful tropical coral heads & reef fish swimming around the mailbox!
      b.box(-3.6, 0.95, 1.8, 2.0, 1.2, 1.8, 0xf43f5e);
      b.box(3.6, 0.95, -1.6, 2.0, 1.4, 1.8, 0xf97316);
      return true;
    }

    // ==========================================
    // SAMOA (7)
    // ==========================================
    case 'tosuatrench': {
      // To Sua Ocean Trench — jaw-dropping 30 m giant emerald lava-tube sinkhole with wooden ladder to turquoise pool!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Lush Upolu coastal lawn
      // Thick green basalt-and-garden rim encircling the dramatic circular sinkhole abyss!
      b.box(0, 0.6, -4.0, 12.2, 3.2, 3.4, 0x166534);
      b.box(0, 0.6, 4.0, 12.2, 3.2, 3.4, 0x166534);
      b.box(-4.4, 0.6, 0, 3.4, 3.2, 5.4, 0x166534);
      b.box(4.4, 0.6, 0, 3.4, 3.2, 5.4, 0x166534);
      // Glowing crystal emerald-turquoise tidal pool gleaming deep inside the crater!
      b.box(0, 0.6, 0, 5.6, 0.75, 5.0, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.55 });
      // Iconic long steep wooden swimming ladder & floating timber dive platform descending into the trench!
      for (let r = 0; r < 6; r++) {
        b.box(-1.6 + r * 0.25, 1.2 + r * 0.45, 0, 0.9, 0.18, 0.65, 0x92400e);
      }
      b.box(0.4, 1.35, 0, 1.8, 0.28, 1.6, 0xb45309); // wooden swim platform!
      // Thatched Samoan beach fale & palms overlooking the emerald trench
      b.box(4.2, 3.8, -3.6, 2.8, 1.5, 2.4, 0xa16207);
      b.box(4.2, 5.3, -3.6, 3.2, 0.9, 2.8, 0xd97706);
      return true;
    }

    case 'alofaagablowholes': {
      // Dramatic black volcanic lava ledges of Savai'i shooting 30 m roaring white ocean geysers skyward!
      b.box(0, 0, 3.2, 13.0, 0.55, 5.4, 0x0369a1); // Surging South Pacific surf
      // Jagged pitch-black basalt lava shelf stretching along the coast
      b.box(0, 0.55, -2.0, 12.4, 2.2, 7.6, 0x1c1917);
      b.box(0, 2.75, -3.8, 11.4, 0.75, 3.6, 0x15803d); // palm-lined green rim
      // Three thundering vertical white seawater geyser jets erupting through lava tubes!
      for (const [gx, gh] of [[-3.4, 5.4], [0, 7.6], [3.6, 6.0]]) {
        b.box(gx, 2.75, 0.4, 1.1, gh, 1.1, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4, opacity: 0.86 });
        b.box(gx, 2.75 + gh, 0.4, 2.2, 0.9, 2.2, 0xf8fafc, { opacity: 0.8 }); // exploding mist crown!
      }
      // Flying brown coconut launched straight up on the central geyser (classic Samoan tradition!)
      b.box(0, 10.8, 0.4, 0.65, 0.65, 0.65, 0x78350f);
      return true;
    }

    case 'lalomanufales': {
      // Iconic open-air thatched Samoan Beach Fales lining powdery white Lalomanu Lagoon facing Nu'utele Island!
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x06b6d4); // Crystal turquoise lagoon
      b.box(0, 0.55, 2.6, 11.8, 0.16, 5.2, 0x67e8f9, { opacity: 0.7 });
      b.box(0, 0, -2.6, 13.0, 0.65, 6.4, 0xfef3c7); // Ivory white sand beach
      // Three charming open-sided Samoan timber-and-pandanus Beach Fales right on the sand!
      for (const fx of [-3.8, 0, 3.8]) {
        b.box(fx, 0.65, -2.2, 2.6, 0.55, 2.4, 0xa16207); // raised deck
        b.box(fx - 1.0, 1.2, -3.1, 0.24, 1.6, 0.24, 0x78350f);
        b.box(fx + 1.0, 1.2, -3.1, 0.24, 1.6, 0.24, 0x78350f);
        b.box(fx - 1.0, 1.2, -1.3, 0.24, 1.6, 0.24, 0x78350f);
        b.box(fx + 1.0, 1.2, -1.3, 0.24, 1.6, 0.24, 0x78350f);
        b.box(fx, 2.8, -2.2, 3.0, 1.1, 2.8, 0xd97706); // woven thatch dome roof!
      }
      // Silhouette of emerald volcanic Nu'utele Islet rising in the turquoise bay
      b.box(3.4, 0.6, 3.6, 3.4, 1.8, 2.4, 0x15803d);
      return true;
    }

    case 'papapapaitai': {
      // Dramatic 100 m single-drop Papapapaitai Waterfall plunging into a lush emerald volcanic crater gorge!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x14532d);
      // Horseshoe emerald rainforest canyon walls!
      b.box(0, 0.6, -2.8, 12.2, 7.6, 5.2, 0x15803d);
      b.box(-4.6, 0.6, 1.8, 3.2, 5.6, 5.2, 0x166534);
      b.box(4.6, 0.6, 1.8, 3.2, 5.6, 5.2, 0x166534);
      // Soaring slender 100-meter silver ribbon waterfall plunging straight into misty emerald depths!
      b.box(0, 0.7, 0.0, 1.35, 7.5, 0.75, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(0, 0.65, 1.4, 4.4, 0.65, 3.2, 0xf8fafc, { opacity: 0.82 }); // swirling mist pool
      return true;
    }

    case 'piulacavepool': {
      // Crystal-clear freshwater cave spring bubbling out of a basalt lava cavern beneath Piula's oceanfront chapel!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x0284c7); // Pacific Ocean edge
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0x15803d); // Lush cliff terrace
      // Dark volcanic basalt grotto framing glowing turquoise freshwater spring pool!
      b.box(0, 0.65, -2.6, 9.2, 3.2, 4.6, 0x44403c);
      b.box(0, 0.8, -1.4, 4.8, 2.2, 2.6, 0x0f172a); // cool basalt lava cave opening!
      b.box(0, 0.7, 0.4, 6.8, 0.5, 3.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.4 });
      // White historic Methodist stone chapel perched directly atop the basalt cave cliff!
      b.box(0, 3.85, -2.8, 5.4, 2.4, 3.4, 0xf8fafc);
      b.box(0, 6.25, -2.8, 5.8, 0.9, 3.8, 0xb91c1c);
      return true;
    }

    case 'saleaulalava': {
      // Eerie 1905 Mount Matavanu black basalt lava flows enveloping the ruined white walls of Saleaula Church!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1c1917); // Vast rippled black pahoehoe lava plain!
      b.box(0, 0.6, 0, 11.6, 0.5, 10.2, 0x292524);
      // Iconic whitewashed limestone walls of LMS Church frozen mid-lava flow with hardened black basalt inside!
      b.box(0, 1.1, -0.4, 6.6, 3.4, 4.8, 0xf5f5f4);
      b.box(0, 1.1, -0.4, 5.0, 1.5, 3.4, 0x1c1917); // solidified lava filling the roofless nave!
      // Tall white arched facade & broken bell gable!
      b.box(0, 4.5, 1.85, 5.4, 1.8, 0.65, 0xf8fafc);
      b.box(0, 1.6, 2.05, 1.4, 2.0, 0.3, 0x0f172a);
      // Bright green tropical ferns & frangipani sprouting defiantly from the black lava cracks!
      for (const [fx, fz] of [[-4.2, 2.4], [4.4, -2.0], [-4.0, -3.0]]) {
        b.box(fx, 1.1, fz, 1.3, 0.9, 1.3, 0x22c55e);
      }
      return true;
    }

    case 'vailimavilla': {
      // Robert Louis Stevenson's stately white colonial estate mansion nestled at the foot of Mount Vaea!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a); // Botanical Vailima gardens
      // Emerald forested slope of Mount Vaea rising behind the villa
      b.box(0, 0.6, -4.4, 12.2, 3.6, 2.8, 0x15803d);
      // Crisp white two-story wraparound-veranda colonial mansion with bold crimson hipped roof!
      b.box(0, 0.6, -0.4, 8.8, 3.8, 5.2, 0xf8fafc);
      for (const px of [-3.6, -1.8, 0, 1.8, 3.6]) {
        b.box(px, 0.6, 2.25, 0.28, 3.8, 0.28, 0xe2e8f0); // veranda pillars
      }
      b.box(0, 2.45, 2.25, 8.8, 0.25, 0.32, 0xf1f5f9); // balcony railing
      b.box(0, 4.4, -0.4, 9.4, 1.6, 5.8, 0xb91c1c); // signature crimson roof!
      b.box(0, 6.0, -0.4, 6.2, 0.8, 3.4, 0x991b1b);
      return true;
    }

    // ==========================================
    // ARUBA (7)
    // ==========================================
    case 'arubadividivi': {
      // Eagle Beach's blindingly white coral sand & iconic trade-wind-sculpted leaning Divi-Divi Tree!
      b.box(0, 0, 3.2, 13.0, 0.55, 5.4, 0x06b6d4); // Crystal Caribbean turquoise
      b.box(0, 0.55, 3.2, 11.8, 0.16, 4.4, 0x67e8f9, { opacity: 0.72 });
      b.box(0, 0, -2.2, 13.0, 0.65, 7.2, 0xf8fafc); // Powdery snow-white Eagle Beach!
      // Famous wind-bent Divi-Divi (Fofoti) tree leaning dramatically southwest toward the sea!
      b.box(-2.2, 0.65, -1.4, 1.0, 1.8, 1.0, 0x78350f);
      b.box(-1.2, 2.2, -1.4, 1.6, 1.2, 0.9, 0x78350f); // bent gnarled trunk!
      b.box(0.4, 3.1, -1.4, 2.2, 0.85, 0.85, 0x92400e);
      // Sweeping asymmetric windswept emerald canopy streaming to the right!
      b.box(1.4, 3.8, -1.4, 6.4, 1.3, 4.0, 0x15803d);
      b.box(2.2, 5.1, -1.4, 4.8, 0.95, 3.2, 0x16a34a);
      // Cozy thatched beach palapa shade hut nearby
      b.box(-4.4, 0.65, -3.4, 0.35, 2.2, 0.35, 0x78350f);
      b.box(-4.4, 2.85, -3.4, 2.4, 0.75, 2.4, 0xd97706);
      return true;
    }

    case 'arubalighthouse': {
      // 1916 stone California Lighthouse standing tall atop breezy Hudishibana sand dunes!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x0284c7); // Rough northern surf
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0xfde68a); // Sweeping Hudishibana dunes
      b.box(0, 0.65, -1.4, 8.2, 1.6, 6.0, 0xd97706); // Rocky limestone headland
      // Tall tapered coral-limestone California Lighthouse tower (30 m)!
      b.box(0, 2.25, -1.4, 2.6, 3.0, 2.6, 0xe7dcc8);
      b.box(0, 5.25, -1.4, 2.1, 3.0, 2.1, 0xf5f0e6);
      b.box(0, 8.25, -1.4, 2.4, 0.55, 2.4, 0x334155); // iron gallery balcony
      b.box(0, 8.8, -1.4, 1.6, 1.2, 1.6, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 }); // glowing lantern!
      b.box(0, 10.0, -1.4, 1.8, 0.8, 1.8, 0xb91c1c); // red metal cupola cap
      // Tall green columnar Aruba organ-pipe cacti on the arid dunes!
      b.box(-4.2, 2.25, 0.6, 0.45, 2.2, 0.45, 0x15803d);
      b.box(4.4, 2.25, -0.4, 0.45, 2.4, 0.45, 0x16a34a);
      return true;
    }

    case 'arubaconchipool': {
      // Natural volcanic rock amphitheater pool ("Conchi") protected from crashing Atlantic whitecaps!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1); // Churning northern Atlantic waves
      // Rugged ring of dark jagged volcanic basalt boulders shielding a calm turquoise swimming bowl!
      b.box(0, 0.6, -3.4, 10.6, 2.4, 3.0, 0x44403c);
      b.box(0, 0.6, 3.4, 9.6, 2.0, 2.6, 0x57534e);
      b.box(-4.2, 0.6, 0, 2.8, 2.4, 6.4, 0x44403c);
      b.box(4.2, 0.6, 0, 2.8, 2.2, 6.4, 0x57534e);
      // Calm translucent emerald-turquoise natural swimming pool inside the rock ring!
      b.box(0, 0.6, 0, 5.8, 0.9, 4.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      // Dramatic foaming white wave splashing up against the outer seaward rock wall!
      b.box(0, 2.2, 4.6, 7.6, 1.2, 1.4, 0xf8fafc, { opacity: 0.84 });
      return true;
    }

    case 'oranjestadpastel': {
      // Candy-colored Dutch Caribbean colonial gable buildings of Oranjestad's waterfront & pink Royal Plaza!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x06b6d4); // Marina harbour
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0xd6cfc2); // Palm-lined promenade
      // Row of iconic pastel stepped-gable Dutch colonial houses (flamingo pink, lemon yellow, mint, sky blue!)
      const facades: [number, number, number][] = [
        [-4.2, 0xf472b6, 4.2], [-1.4, 0xfacc15, 4.8], [1.4, 0x38bdf8, 4.4], [4.2, 0x4ade80, 4.0],
      ];
      for (const [fx, fc, fh] of facades) {
        b.box(fx, 0.65, -2.0, 2.6, fh, 3.4, fc);
        // Signature white Dutch stepped gables & shutters!
        b.box(fx, 0.65 + fh, -0.35, 1.9, 0.9, 0.4, 0xf8fafc);
        b.box(fx, 1.55 + fh, -0.35, 1.1, 0.7, 0.4, 0xf8fafc);
        b.box(fx, 2.2, -0.25, 0.9, 1.0, 0.14, 0xf8fafc);
      }
      // Classic open-air retro streetcar tram gliding along Main Street!
      b.box(0, 0.65, 1.2, 4.2, 1.4, 1.2, 0x0284c7);
      b.box(0, 2.05, 1.2, 4.4, 0.25, 1.3, 0xfacc15);
      return true;
    }

    case 'arubaflamingo': {
      // Famous Renaissance Island private coral beach where vibrant pink Caribbean Flamingos wade in crystal shallows!
      b.box(0, 0, 2.4, 13.0, 0.55, 6.6, 0x06b6d4);
      b.box(0, 0.55, 2.4, 11.8, 0.16, 5.4, 0x67e8f9, { opacity: 0.72 });
      b.box(0, 0, -2.6, 13.0, 0.65, 6.4, 0xf8fafc); // White coral cove sand
      // Swaying Caribbean palms & overwater rope hammock
      b.box(-4.2, 0.65, -3.0, 0.45, 3.6, 0.45, 0x92400e);
      b.box(-4.2, 4.25, -3.0, 2.6, 0.8, 2.6, 0x22c55e);
      b.box(4.2, 0.65, -3.0, 0.45, 3.6, 0.45, 0x92400e);
      b.box(4.2, 4.25, -3.0, 2.6, 0.8, 2.6, 0x22c55e);
      // Three unmistakable bright-coral-pink Caribbean Flamingos wading gracefully on tall slender legs!
      for (const [fx, fz] of [[-2.4, 0.8], [0.4, 1.8], [3.0, 0.6]]) {
        b.box(fx, 0.7, fz, 0.2, 1.6, 0.2, 0xf472b6); // slender legs
        b.box(fx, 2.3, fz, 1.2, 0.85, 0.85, 0xec4899); // vibrant pink body!
        b.box(fx + 0.5, 3.15, fz, 0.3, 1.2, 0.3, 0xf472b6); // curved S-neck
        b.box(fx + 0.75, 4.1, fz, 0.55, 0.35, 0.35, 0xfb7185); // head & beak!
      }
      return true;
    }

    case 'ayoboulders': {
      // Surreal monolithic tonalite Ayo & Casibari boulders piled across Arikok's cactus desert!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706); // Arid ochre desert floor
      // Towering rounded monolithic granite-tonalite boulder formations with ancient Arawak cave overhang!
      b.box(-2.4, 0.65, -1.2, 5.2, 4.2, 4.6, 0x9ca3af);
      b.box(-1.6, 4.85, -1.4, 3.8, 2.6, 3.6, 0xa8a29e);
      b.box(3.2, 0.65, 0.4, 4.4, 3.6, 4.2, 0x78716c);
      b.box(2.8, 4.25, 0.4, 3.2, 2.0, 3.0, 0x9ca3af);
      // Giant green Aruban columnar Kadushi cacti & turquoise iguana basking on rock!
      for (const [cx, cz] of [[-4.8, 2.8], [0.6, 3.2], [5.0, -2.8]]) {
        b.box(cx, 0.65, cz, 0.5, 3.0, 0.5, 0x15803d);
        b.box(cx + 0.5, 1.8, cz, 0.55, 1.2, 0.45, 0x16a34a);
      }
      return true;
    }

    case 'arubababybeach': {
      // Calm, shallow half-moon lagoon of Baby Beach framed by limestone rock breakwater & bright coral fish!
      b.box(0, 0, 1.6, 13.0, 0.55, 8.2, 0x06b6d4);
      b.box(0, 0.55, 1.4, 11.4, 0.16, 6.2, 0x67e8f9, { opacity: 0.76 });
      // Half-moon powdery ivory sand cove!
      b.box(0, 0, -3.4, 13.0, 0.65, 4.8, 0xfef3c7);
      b.box(-4.8, 0.65, -0.8, 3.2, 0.55, 5.4, 0xfef3c7);
      b.box(4.8, 0.65, -0.8, 3.2, 0.55, 5.4, 0xfef3c7);
      // Protective limestone rock breakwater rim keeping the lagoon glassy-calm
      b.box(0, 0.6, 4.8, 9.6, 0.9, 1.3, 0xd6cfc2);
      // Bright yellow & coral palapa umbrellas along the tranquil sand crescent!
      for (const ux of [-3.2, 0, 3.2]) {
        b.box(ux, 0.65, -3.2, 0.25, 2.0, 0.25, 0x78350f);
        b.box(ux, 2.65, -3.2, 2.2, 0.7, 2.2, 0xd97706);
      }
      return true;
    }

    // ==========================================
    // EL SALVADOR (7)
    // ==========================================
    case 'santaanacrater': {
      // 2,381 m Santa Ana (Ilamatepec) Volcano cradling a surreal steaming acid-turquoise crater lake!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d); // Coffee-clad volcano foothills
      // Dramatic terraced volcanic caldera cone walls encircling the glowing lagoon!
      b.box(0, 0.6, 0, 11.4, 2.6, 10.2, 0x57534e);
      b.box(0, 3.2, -3.6, 9.6, 2.6, 2.4, 0x78716c);
      b.box(0, 3.2, 3.6, 9.6, 2.2, 2.4, 0x78716c);
      b.box(-4.0, 3.2, 0, 2.4, 2.4, 6.4, 0x78716c);
      b.box(4.0, 3.2, 0, 2.4, 2.4, 6.4, 0x78716c);
      // Iconic neon-turquoise sulfurous crater lake steaming deep inside the cone!
      b.box(0, 3.2, 0, 5.8, 0.6, 5.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.7 });
      b.box(0, 4.4, -0.4, 2.4, 1.2, 2.0, 0xf8fafc, { opacity: 0.68 }); // sulfur steam wisp!
      return true;
    }

    case 'tazumalpyramid': {
      // Imposing 24 m stepped Mesoamerican limestone-and-volcanic-stone Maya Pyramid of Tazumal!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a); // Chalchuapa green valley plaza
      // Five towering stepped Mesoamerican temple tiers!
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.6 + i * 1.25, -0.8, 9.8 - i * 1.5, 1.25, 8.2 - i * 1.2, i % 2 === 0 ? 0xa8a29e : 0x78716c);
      }
      // Steep grand central Maya ceremonial staircase rising up the front facade!
      for (let s = 0; s < 6; s++) {
        b.box(0, 0.6 + s * 1.0, 3.6 - s * 0.55, 2.8, 1.0, 0.65, 0xd6d3d1);
      }
      // Summit altar temple platform & sculpted basalt stela in the grass plaza
      b.box(0, 6.85, -0.8, 2.8, 1.1, 2.4, 0x57534e);
      b.box(-4.2, 0.6, 3.6, 0.9, 2.2, 0.9, 0x94a3b8);
      return true;
    }

    case 'eltuncorock': {
      // Iconic black-sand Surf City beach of El Tunco featuring its famous pig-shaped sea stack rock & peeling Pacific waves!
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x0284c7); // Pacific surf break
      b.box(0, 0.55, 0.4, 13.0, 0.35, 1.6, 0xe0f2fe, { opacity: 0.85 }); // curling white surf lip!
      b.box(0, 0, -2.8, 13.0, 0.65, 5.8, 0x292524); // Volcanic black sand beach!
      // Famous towering La Bocana / El Tunco volcanic sea-stack rock jutting straight from the surf!
      b.box(0, 0.55, 2.2, 4.6, 3.8, 3.2, 0x44403c);
      b.box(0.4, 4.35, 2.2, 2.6, 1.6, 2.2, 0x57534e);
      b.box(0.4, 5.95, 2.2, 2.0, 0.5, 1.8, 0x16a34a); // green coastal tuft
      // Colorful standing surfboards & sunset palm shack along the black-sand shore!
      b.box(-4.2, 0.65, -2.6, 2.8, 1.6, 2.2, 0xb45309);
      b.box(-4.2, 2.25, -2.6, 3.2, 0.85, 2.6, 0xd97706);
      b.box(3.4, 0.65, -2.0, 0.45, 2.2, 0.16, 0xf97316); // bright orange surfboard!
      b.box(4.2, 0.65, -2.0, 0.45, 2.2, 0.16, 0x22d3ee); // turquoise surfboard!
      return true;
    }

    case 'joyadeceren': {
      // UNESCO "Pompeii of the Americas" — 600 CE Maya village frozen intact under layers of white Loma Caldera volcanic ash!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x65a30d);
      // Exposed stratified volcanic ash excavation wall showing the 600 CE burial!
      b.box(0, 0.6, -3.8, 11.8, 3.4, 2.6, 0xd6d3d1);
      b.box(0, 2.2, -3.8, 11.9, 0.6, 2.7, 0x78716c); // dark tephra ash stripe!
      // Preserved earthen Maya adobe dwellings, steam-bath temascal & ridged corn-furrow milpa!
      b.box(-2.8, 0.6, 0.2, 3.6, 2.2, 3.2, 0xc26d3a);
      b.box(-2.8, 2.8, 0.2, 4.0, 1.0, 3.6, 0xa16207); // thatched canopy protection roof
      b.box(2.8, 0.6, 0.2, 3.2, 2.0, 3.0, 0xb45309); // dome-like Maya temascal sauna!
      b.box(2.8, 2.6, 0.2, 2.4, 0.9, 2.4, 0xd97706);
      // Ancient cast furrows of 1,400-year-old maize rows in front!
      for (const fz of [2.8, 3.6, 4.4]) {
        b.box(0, 0.6, fz, 8.4, 0.35, 0.4, 0x78350f);
      }
      return true;
    }

    case 'suchitototown': {
      // Enchanting whitewashed cobblestone colonial town of Suchitoto with Santa Lucía Church overlooking Lake Suchitlán!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x0284c7); // Vast Lake Suchitlán
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0x94a3b8); // Historic cobblestone plaza
      // Iconic blindingly white 1853 Santa Lucía Church with twin arched belfries!
      b.box(0, 0.65, -2.0, 6.4, 3.6, 4.6, 0xf8fafc);
      b.box(0, 4.25, -2.0, 6.8, 0.9, 5.0, 0xb91c1c); // terracotta barrel roof
      b.box(0, 4.25, 0.4, 4.6, 2.4, 0.65, 0xffffff); // ornate white facade gable!
      b.box(-2.4, 4.25, 0.3, 1.4, 2.6, 1.4, 0xf1f5f9);
      b.box(2.4, 4.25, 0.3, 1.4, 2.6, 1.4, 0xf1f5f9);
      // Indigo-blue dyed artisan textiles & terracotta colonial adobe roofs flanking the plaza!
      b.box(-4.6, 0.65, 0.2, 2.4, 2.0, 3.0, 0xfef3c7);
      b.box(-4.6, 2.65, 0.2, 2.6, 0.7, 3.2, 0xc2410c);
      b.box(4.6, 0.65, 0.2, 2.4, 2.0, 3.0, 0x1d4ed8); // famed Suchitoto añil indigo!
      b.box(4.6, 2.65, 0.2, 2.6, 0.7, 3.2, 0xc2410c);
      return true;
    }

    case 'rutadelasflores': {
      // Vibrant mountain coffee-town street of Concepción de Ataco bursting with technicolor rainbow murals & blossoms!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x94a3b8); // Cobblestone flower-route lane
      // Twin rows of colorful mural-painted colonial town facades with terracotta roofs!
      const murals: [number, number, number][] = [
        [-4.2, -2.0, 0xef4444], [-1.4, -2.0, 0xfacc15], [1.4, -2.0, 0x22c55e], [4.2, -2.0, 0x3b82f6],
      ];
      for (const [mx, mz, mc] of murals) {
        b.box(mx, 0.6, mz, 2.6, 3.6, 3.2, mc);
        b.box(mx, 4.2, mz, 2.8, 0.9, 3.6, 0xb91c1c);
        // Bright mural accents & blooming bougainvillea boxes!
        b.box(mx, 2.2, mz + 1.66, 1.4, 1.4, 0.12, 0xf8fafc);
        b.box(mx, 1.1, mz + 1.8, 1.8, 0.6, 0.45, 0xec4899); // bright flower planters!
      }
      // Lush volcanic coffee-hill backdrop behind the rainbow village
      b.box(0, 0.6, -4.6, 12.2, 3.4, 2.2, 0x15803d);
      return true;
    }

    case 'coatepequelake': {
      // Vast sapphire-to-turquoise volcanic caldera Lake Coatepeque framed by emerald cliffs & Teopán Island!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Deep caldera lake
      b.box(0, 0.6, 0, 10.6, 0.16, 9.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35, opacity: 0.78 });
      // Encircling lush green caldera crater rim slopes!
      b.box(0, 0.6, -4.6, 12.4, 3.2, 2.4, 0x15803d);
      b.box(-5.0, 0.6, 0, 2.4, 2.8, 9.6, 0x166534);
      b.box(5.0, 0.6, 0, 2.4, 2.8, 9.6, 0x166534);
      // Lush forested Teopán Island rising from the glowing turquoise lake & lakeside wooden pier!
      b.box(-1.6, 0.6, -1.2, 3.8, 1.8, 3.2, 0x16a34a);
      b.box(2.4, 0.85, 3.2, 1.4, 0.3, 3.4, 0x92400e); // wooden pier
      b.box(0.6, 0.78, 1.8, 2.2, 0.45, 0.9, 0xf8fafc); // lakeside boat
      return true;
    }

    // ==========================================
    // GUYANA (7)
    // ==========================================
    case 'kaieteurfalls': {
      // Kaieteur Falls — world's largest single-drop waterfall by volume plunging 226 m off a sheer sandstone escarpment!
      b.box(0, 0, 3.4, 13.0, 0.6, 4.8, 0x78350f); // Tannin-amber Potaro River gorge
      // Colossal sheer red-brown Roraima sandstone escarpment crowned with lush Amazon rainforest!
      b.box(0, 0.6, -2.0, 12.4, 7.2, 6.4, 0x92400e);
      b.box(0, 7.8, -2.0, 12.4, 0.85, 6.4, 0x15803d);
      // Wide booming single-drop golden-white waterfall plummeting 226 meters into billowing mist clouds!
      b.box(0, 8.2, -2.0, 4.6, 0.5, 6.4, 0xd97706); // amber river rushing to the brink!
      b.box(0, 0.7, 1.45, 4.6, 7.7, 0.95, 0xfef3c7, { emissive: 0xfde68a, emissiveIntensity: 0.45 });
      b.box(0, 0.65, 2.4, 6.8, 1.1, 2.4, 0xf8fafc, { opacity: 0.86 }); // thunderous mist plume!
      // Tiny vivid orange Guianan Cock-of-the-Rock bird perched on the cliff rim!
      b.box(-4.2, 8.65, 0.4, 0.85, 0.85, 0.85, 0xf97316);
      return true;
    }

    case 'iwokramacanopy': {
      // 154 m Iwokrama Rainforest Canopy Walkway suspended 30 m high across towering Greenheart Amazon trees!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x14532d); // Untouched Amazon floor
      // Four colossal emergent Amazonian Greenheart rainforest trunks & dense treetop crowns!
      for (const [tx, tz] of [[-4.4, -1.2], [-1.4, -2.4], [1.6, -1.0], [4.4, -2.2]]) {
        b.box(tx, 0.6, tz, 1.0, 6.8, 1.0, 0x78350f);
        b.box(tx, 7.4, tz, 3.6, 2.0, 3.6, 0x15803d);
        b.box(tx, 5.2, tz, 2.2, 0.45, 2.2, 0x92400e); // wooden tree-trunk viewing deck!
      }
      // Three dramatic suspended aluminum-and-cable skybridges weaving high through the canopy!
      b.box(-2.9, 5.3, -1.8, 3.2, 0.25, 0.85, 0xe2e8f0);
      b.box(0.1, 5.3, -1.7, 3.2, 0.25, 0.85, 0xe2e8f0);
      b.box(3.0, 5.3, -1.6, 3.0, 0.25, 0.85, 0xe2e8f0);
      // Scarlet macaw soaring above the canopy bridge
      b.box(0.4, 9.8, 0.6, 1.6, 0.35, 0.6, 0xef4444);
      return true;
    }

    case 'georgetowncathedral': {
      // St. George's Cathedral in Georgetown — soaring 43.5 m snow-white Gothic Revival timber landmark!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a); // Tropical palm garden square
      b.box(0, 0.6, 0, 10.2, 0.4, 8.6, 0xd6d3d1);
      // Crisp white-painted Demerara Greenheart timber Gothic nave & steep slate roof!
      b.box(0, 1.0, -0.4, 5.4, 4.4, 7.6, 0xf8fafc);
      b.box(0, 5.4, -0.4, 5.8, 1.4, 7.8, 0x475569);
      // Towering white Gothic bell tower & needle spire rising 43.5 meters skyward!
      b.box(0, 1.0, 2.6, 2.6, 8.2, 2.6, 0xffffff);
      b.box(0, 9.2, 2.6, 1.8, 2.2, 1.8, 0xf1f5f9);
      b.box(0, 11.4, 2.6, 0.9, 2.0, 0.9, 0x64748b);
      b.box(0, 13.4, 2.6, 0.22, 1.2, 0.22, 0xfacc15); // golden spire cross!
      // Gothic lancet stained-glass windows along the timber sides
      for (const wz of [-2.4, -0.8, 0.8]) {
        b.box(2.74, 2.2, wz, 0.14, 2.0, 0.65, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 });
      }
      return true;
    }

    case 'roraimaguyana': {
      // Dramatic northeastern prow of flat-topped Mount Roraima ("The Prow") jutting out over Guyana's cloud jungle!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x14532d); // Untouched Pakaraima rainforest sea
      // Towering vertical sheer cliff prow resembling the bow of a giant stone ship sailing through clouds!
      b.box(-1.0, 0.6, -1.2, 7.4, 2.4, 6.8, 0x15803d); // steep green talus slope
      b.box(-0.4, 3.0, -1.0, 6.2, 4.8, 5.2, 0x78350f); // sheer 400 m vertical Precambrian sandstone walls!
      b.box(2.6, 3.4, 1.2, 2.4, 4.4, 2.4, 0x92400e); // unmistakable sharp "Prow" nose jutting forward!
      b.box(0.2, 7.8, -0.4, 6.4, 0.55, 5.4, 0x44403c); // tabletop summit rock plateau
      // Silver waterfall veil ribboning off the vertical prow & swirling cloud halo!
      b.box(3.85, 1.8, 1.2, 0.35, 6.0, 0.5, 0xe0f2fe);
      b.box(-3.6, 4.6, 2.4, 4.4, 0.9, 2.6, 0xf8fafc, { opacity: 0.78 });
      b.box(3.4, 5.4, -2.6, 4.0, 0.85, 2.4, 0xf8fafc, { opacity: 0.75 });
      return true;
    }

    case 'rupununisavanna': {
      // Golden sunlit Rupununi Savanna grasslands studded with red termite mounds, palm oases & Giant Anteater!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xca8a04); // Endless golden savanna plain
      b.box(0, 0.65, 3.4, 11.6, 0.25, 2.8, 0x0284c7); // Seasonal flood-plain pond with giant Victoria amazonica lily pads!
      b.box(-2.4, 0.9, 3.4, 1.6, 0.14, 1.6, 0x22c55e); // Giant Amazon waterlily!
      // Tall terracotta termite cathedral mounds & swaying Moriche savanna palms
      b.box(-4.2, 0.65, -2.2, 1.4, 2.8, 1.4, 0xb45309);
      b.box(4.2, 0.65, -2.4, 0.45, 3.8, 0.45, 0x78350f);
      b.box(4.2, 4.45, -2.4, 2.4, 0.9, 2.4, 0x16a34a);
      // Iconic Giant Anteater (Myrmecophaga tridactyla) with long snout & huge bushy plume tail!
      b.box(0.2, 0.65, -0.8, 3.2, 1.4, 1.1, 0x44403c); // striped torso
      b.box(0.4, 0.9, -0.22, 1.4, 0.6, 0.15, 0xf8fafc); // white shoulder stripe!
      b.box(2.6, 1.1, -0.8, 1.8, 0.45, 0.45, 0x57534e); // iconic elongated snout!
      b.box(-2.4, 0.9, -0.8, 2.4, 1.5, 0.9, 0x292524); // giant sweeping bushy tail!
      return true;
    }

    case 'orinduikfalls': {
      // Unique multi-terraced Orinduik Falls cascading over gleaming crimson-red semi-precious Jasper rock steps!
      b.box(0, 0, 3.6, 13.0, 0.6, 4.4, 0x0ea5e9); // Sparkling Ireng River border pool
      // Three wide sweeping stepped shelves of glowing terracotta-red Jasper stone!
      b.box(0, 0.6, -2.8, 12.2, 4.2, 3.6, 0x991b1b); // upper red jasper terrace
      b.box(0, 0.6, -0.4, 12.2, 2.7, 2.4, 0xb91c1c); // middle jasper step
      b.box(0, 0.6, 1.4, 12.2, 1.4, 1.8, 0xdc2626); // lower jasper jacuzzi ledge!
      // Foaming white turquoise-tinted cascades tumbling gracefully across all three crimson shelves!
      for (const wx of [-3.6, 0, 3.6]) {
        b.box(wx, 4.8, -2.8, 2.6, 0.35, 3.6, 0x38bdf8);
        b.box(wx, 3.3, -0.9, 2.6, 1.6, 0.7, 0xe0f2fe, { opacity: 0.85 });
        b.box(wx, 2.0, 0.6, 2.6, 1.4, 0.7, 0xe0f2fe, { opacity: 0.85 });
        b.box(wx, 0.7, 2.2, 2.6, 1.3, 0.7, 0xf8fafc, { opacity: 0.85 });
      }
      // Rolling green Pakaraima savanna hills behind
      b.box(-4.4, 4.8, -4.0, 3.4, 1.6, 1.6, 0x16a34a);
      b.box(4.4, 4.8, -4.0, 3.4, 1.6, 1.6, 0x16a34a);
      return true;
    }

    case 'shellbeachturtles': {
      // Wild 145 km Shell Beach Protected Area — golden shell-sand nesting shore for giant Leatherback Sea Turtles!
      b.box(0, 0, 2.8, 13.0, 0.55, 6.0, 0x0369a1); // Atlantic ocean tide
      b.box(0, 0, -2.4, 13.0, 0.65, 6.6, 0xfde68a); // Crushed-seashell golden beach!
      b.box(0, 0.65, -4.6, 12.2, 2.2, 2.2, 0x15803d); // Coastal mangrove treeline
      // Giant ridged Leatherback Sea Turtle crawling ashore under starlight to nest!
      b.box(-0.8, 0.7, -0.6, 3.0, 1.0, 2.2, 0x1e293b); // dark ridged leatherback carapace!
      b.box(-0.8, 1.72, -0.6, 2.6, 0.14, 0.3, 0x475569); // longitudinal ridge
      b.box(-0.8, 1.72, 0.1, 2.6, 0.14, 0.3, 0x475569);
      b.box(1.1, 0.9, -0.6, 0.9, 0.7, 0.8, 0x334155); // turtle head
      b.box(0.2, 0.7, 0.9, 0.9, 0.25, 1.6, 0x334155); // front flippers!
      b.box(0.2, 0.7, -2.1, 0.9, 0.25, 1.6, 0x334155);
      // Tiny baby sea turtle hatchlings scurrying toward the sparkling waves!
      b.box(3.4, 0.7, 0.6, 0.65, 0.3, 0.55, 0x0f172a);
      b.box(4.2, 0.7, 1.8, 0.65, 0.3, 0.55, 0x0f172a);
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
