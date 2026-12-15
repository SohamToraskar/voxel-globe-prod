import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Earth Complete Part 4 (70 models):
// Republic of the Congo, Equatorial Guinea, Eritrea, eSwatini, Gabon,
// The Gambia, Guinea, Guinea-Bissau, Liberia, Sierra Leone
export function buildEarthCompletePart4VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // REPUBLIC OF THE CONGO (7)
    // ==========================================
    case 'cgodzala': {
      // Odzala-Kokoua Forest Elephants & Western Lowland Gorillas in a mineral-rich marshy bai clearing
      b.box(0, 0, 0, 13.2, 0.65, 11.8, 0x166534);
      // Mineral-rich muddy bai stream cutting through emerald Congo rainforest
      b.box(0, 0.65, 0.4, 7.6, 0.25, 5.4, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.25 });
      b.box(-0.6, 0.88, 0.6, 5.2, 0.12, 3.2, 0x92400e); // mineral mud edge
      // Towering Congo Basin rainforest canopy framing the clearing
      for (const [tx, tz, h] of [
        [-5.0, -3.8, 4.4],
        [-2.2, -4.4, 5.0],
        [2.6, -4.2, 4.8],
        [5.2, -3.5, 4.2],
        [-5.2, 2.2, 3.6],
        [5.0, 2.8, 3.8],
      ]) {
        b.box(tx, 0.65, tz, 0.75, h, 0.75, 0x78350f);
        b.box(tx, 0.65 + h, tz, 2.6, 1.8, 2.6, 0x15803d);
        b.box(tx, 2.25 + h, tz, 1.8, 1.0, 1.8, 0x22c55e);
      }
      // Forest elephant with straight ivory tusks wading in the bai
      b.box(-1.6, 1.0, 0.8, 2.2, 1.5, 1.4, 0x64748b);
      b.box(-2.4, 0.8, 1.2, 0.45, 0.7, 0.45, 0x475569);
      b.box(-0.8, 0.8, 1.2, 0.45, 0.7, 0.45, 0x475569);
      b.box(-0.3, 1.4, 0.8, 0.9, 1.1, 1.0, 0x64748b); // head
      b.box(0.2, 1.0, 0.8, 0.35, 1.2, 0.35, 0x475569); // trunk
      b.box(0.25, 1.2, 0.45, 0.75, 0.2, 0.2, 0xfef9c3); // ivory tusk
      b.box(0.25, 1.2, 1.15, 0.75, 0.2, 0.2, 0xfef9c3);
      // Silverback Western Lowland Gorilla perched on mossy mound
      b.box(2.6, 0.9, 1.4, 1.3, 1.2, 1.1, 0x1e293b);
      b.box(2.6, 1.7, 1.3, 1.1, 0.45, 0.9, 0x94a3b8); // silver back
      b.box(2.2, 2.1, 1.4, 0.75, 0.7, 0.7, 0x0f172a); // head
      // Wooden research observation deck overlooking the bai
      b.box(0.4, 0.65, -2.6, 2.8, 2.2, 1.8, 0x92400e);
      b.box(0.4, 2.85, -2.6, 3.2, 0.35, 2.2, 0xb45309);
      return true;
    }

    case 'cgstanne': {
      // Brazzaville Basilica of St. Anne of the Congo — iconic sweeping emerald-green tiled pointed arches!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6d3d1);
      // Reddish-ochre courtyard plaza
      b.box(0, 0.65, 0, 11.6, 0.2, 10.4, 0xe7e5e4);
      // Main cruciform nave walls in warm sandstone-brick
      b.box(0, 0.85, -0.4, 5.4, 3.4, 7.6, 0xf5f5f4);
      b.box(0, 0.85, -0.4, 8.2, 2.8, 3.2, 0xf5f5f4);
      // Dramatic steeply-pitched emerald green ceramic tile roof (spearhead silhouette)
      for (let i = 0; i < 6; i++) {
        const w = 6.0 - i * 0.92;
        b.box(0, 4.25 + i * 0.72, -0.4, w, 0.75, 8.2 - i * 0.2, 0x10b981, {
          emissive: 0x059669,
          emissiveIntensity: 0.25,
        });
      }
      // Transept green gable roofs
      for (let i = 0; i < 4; i++) {
        b.box(0, 3.65 + i * 0.65, -0.4, 8.6 - i * 0.2, 0.68, 3.6 - i * 0.8, 0x059669);
      }
      // Pointed parabolic front portal arches inspired by African spears
      b.box(0, 0.85, 3.5, 2.6, 3.2, 0.6, 0x047857);
      b.box(0, 0.85, 3.65, 1.6, 2.4, 0.45, 0x1e293b);
      b.box(-2.0, 0.85, 3.5, 1.1, 2.2, 0.5, 0x047857);
      b.box(2.0, 0.85, 3.5, 1.1, 2.2, 0.5, 0x047857);
      // Slender modern bell tower with gilded cross beside the basilica
      b.box(4.6, 0.85, 2.4, 1.5, 7.8, 1.5, 0xe7e5e4);
      b.box(4.6, 8.65, 2.4, 1.7, 0.9, 1.7, 0x10b981);
      b.box(4.6, 9.55, 2.4, 0.28, 1.6, 0.28, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      b.box(4.6, 10.5, 2.4, 0.95, 0.25, 0.25, 0xfacc15);
      return true;
    }

    case 'cgloufoulakari': {
      // Loufoulakari Rapids — roaring stepped whitewater cascades meeting the mighty Congo River
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Sculpted rust-brown sandstone gorge terraces
      b.box(-4.4, 0.65, -2.0, 4.0, 4.4, 7.4, 0x92400e);
      b.box(-4.4, 5.05, -2.0, 4.2, 0.9, 7.6, 0x15803d);
      b.box(4.4, 0.65, -2.4, 4.0, 3.8, 6.8, 0x78350f);
      b.box(4.4, 4.45, -2.4, 4.2, 0.9, 7.0, 0x16a34a);
      // Three thunderous stepped waterfall ledges
      b.box(0, 3.6, -4.0, 5.2, 0.8, 2.2, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.3 });
      b.box(0, 2.3, -2.8, 5.0, 1.8, 0.8, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(0, 1.9, -1.6, 5.4, 0.7, 2.0, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(0, 1.0, -0.5, 5.2, 1.3, 0.8, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.5 });
      // Swirling Congo River confluence basin & dark basalt boulders
      b.box(0, 0.65, 2.4, 11.4, 0.4, 5.4, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.3 });
      b.box(-1.8, 0.9, 1.6, 1.5, 1.1, 1.4, 0x44403c);
      b.box(1.9, 0.9, 2.2, 1.6, 0.9, 1.3, 0x57534e);
      // Whitewater foam plumes
      b.box(0, 1.05, 0.2, 4.6, 0.35, 1.1, 0xf8fafc);
      return true;
    }

    case 'cgdiosso': {
      // Pointe-Noire Diosso Gorge — glowing crimson-ochre fluted laterite amphitheater cliffs above lush jungle
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Dramatic horseshoe of sculpted red-orange-ochre laterite canyon walls
      for (let i = 0; i < 5; i++) {
        const rx = -4.8 + i * 2.4;
        const h = 5.4 + (i % 2) * 1.1;
        b.box(rx, 0.65, -3.6, 2.1, h, 3.2, i % 2 === 0 ? 0xdc2626 : 0xea580c);
        b.box(rx, 0.65 + h * 0.45, -2.6, 1.6, h * 0.55, 1.4, 0xf97316); // eroded organ-pipe ribs
        b.box(rx, 0.65 + h, -3.6, 2.2, 0.55, 3.3, 0x16a34a); // emerald plateau rim
      }
      // Flanking left & right amphitheater wings
      b.box(-4.9, 0.65, 0.2, 2.8, 4.8, 5.4, 0xc2410c);
      b.box(-4.9, 5.45, 0.2, 3.0, 0.55, 5.6, 0x15803d);
      b.box(4.9, 0.65, 0.2, 2.8, 4.4, 5.4, 0xb91c1c);
      b.box(4.9, 5.05, 0.2, 3.0, 0.55, 5.6, 0x15803d);
      // Deep vegetated canyon floor & crimson sand wash
      b.box(0, 0.65, 1.6, 6.8, 0.35, 6.4, 0xfdba74);
      for (const [px, pz] of [
        [-1.8, 1.0],
        [1.4, 0.6],
        [0.0, 2.6],
        [2.4, 3.0],
      ]) {
        b.box(px, 0.95, pz, 0.45, 1.5, 0.45, 0x78350f);
        b.box(px, 2.45, pz, 1.5, 1.1, 1.5, 0x16a34a);
      }
      // Atlantic turquoise horizon strip along front rim
      b.box(0, 0.65, 5.0, 12.4, 0.3, 1.6, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      return true;
    }

    case 'cgnabemba': {
      // Nabemba Tower — Brazzaville's 106 m cylindrical glass-and-concrete landmark skyscraper beside Congo River
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x475569);
      // Congo River waterfront strip & manicured boulevard
      b.box(0, 0.65, 4.2, 12.6, 0.25, 3.2, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      b.box(0, 0.65, -0.4, 11.4, 0.25, 6.0, 0x94a3b8);
      // Podium base of Tour Nabemba
      b.box(0, 0.9, -0.6, 5.6, 1.5, 4.8, 0xe2e8f0);
      // Iconic stepped cylindrical/octagonal concave-fluted tower core (30 stories)
      b.box(0, 2.4, -0.6, 3.2, 8.8, 3.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(0, 2.4, -0.6, 3.6, 8.8, 2.0, 0xe2e8f0);
      b.box(0, 2.4, -0.6, 2.0, 8.8, 3.6, 0xe2e8f0);
      // Horizontal floor-band rings accentuating its modernist rhythm
      for (let y = 3.2; y <= 10.6; y += 1.2) {
        b.box(0, y, -0.6, 3.85, 0.22, 3.85, 0xf8fafc);
      }
      // Crown observation deck & spire mast
      b.box(0, 11.2, -0.6, 3.0, 0.8, 3.0, 0x0f172a);
      b.box(0, 12.0, -0.6, 0.35, 2.2, 0.35, 0xf8fafc);
      b.box(0, 14.2, -0.6, 0.45, 0.45, 0.45, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.7 });
      // Surrounding palm-lined boulevard
      for (const tx of [-4.6, -3.4, 3.6, 4.8]) {
        b.box(tx, 0.9, 1.8, 0.35, 1.6, 0.35, 0x78350f);
        b.box(tx, 2.5, 1.8, 1.2, 0.7, 1.2, 0x16a34a);
      }
      return true;
    }

    case 'cgnouabale': {
      // Nouabalé-Ndoki UNESCO Pristine Rainforest — giant emergent mahogany trees & Mbeli Bai river marsh
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Winding Sangha-Ndoki emerald river channel
      b.box(0, 0.65, 1.2, 12.4, 0.28, 3.8, 0x0f766e, { emissive: 0x0d9488, emissiveIntensity: 0.3 });
      // Massive emergent buttress-root mahogany & kapok canopy giants
      const giants: [number, number, number][] = [
        [-4.2, -2.6, 6.2],
        [0.2, -3.2, 7.0],
        [4.4, -2.4, 5.8],
        [-3.2, 4.0, 4.2],
        [3.8, 3.8, 4.6],
      ];
      for (const [x, z, h] of giants) {
        // Flared buttress roots
        b.box(x, 0.65, z, 2.2, 1.4, 0.8, 0x78350f);
        b.box(x, 0.65, z, 0.8, 1.4, 2.2, 0x78350f);
        // Straight towering trunk
        b.box(x, 1.4, z, 1.0, h, 1.0, 0x92400e);
        // Layered emerald umbrella crown
        b.box(x, 1.2 + h, z, 3.8, 1.5, 3.8, 0x15803d);
        b.box(x, 2.6 + h, z, 2.6, 1.1, 2.6, 0x22c55e);
      }
      // Wooden research canoe gliding along Ndoki channel
      b.box(-0.6, 0.95, 1.2, 2.6, 0.35, 0.8, 0xb45309);
      b.box(2.2, 0.92, 0.8, 1.2, 0.8, 0.9, 0x64748b); // wading forest buffalo/sitatunga
      return true;
    }

    case 'cgconkouati': {
      // Conkouati-Douli Coastal Lagoon — golden sandspit separating emerald mangrove lagoon from Atlantic surf
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0369a1);
      // Atlantic Ocean surf zone in front
      b.box(0, 0.65, 3.8, 12.6, 0.3, 4.0, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.3 });
      b.box(0, 0.95, 2.1, 12.2, 0.16, 0.65, 0xf8fafc); // foaming surf line
      // Golden curving sandbar separating sea from calm lagoon
      b.box(0, 0.65, 0.4, 12.6, 0.55, 2.8, 0xfde68a);
      // Calm emerald-teal Conkouati Lagoon behind the sandbar
      b.box(0, 0.65, -3.2, 12.6, 0.3, 4.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      // Mangrove island sanctuary & stilt-root islets inside lagoon
      b.box(-3.6, 0.85, -3.4, 3.2, 0.6, 2.4, 0x78350f);
      b.box(-3.6, 1.45, -3.4, 3.6, 1.8, 2.8, 0x15803d);
      b.box(3.4, 0.85, -3.8, 2.8, 0.6, 2.2, 0x78350f);
      b.box(3.4, 1.45, -3.8, 3.2, 1.6, 2.6, 0x16a34a);
      // Nesting leatherback sea turtle on the golden beach + leaning coastal palms
      b.box(0.4, 1.2, 0.8, 1.1, 0.45, 1.4, 0x1e293b);
      for (const px of [-4.2, -1.8, 2.6, 4.6]) {
        b.box(px, 1.2, -0.1, 0.35, 2.6, 0.35, 0x92400e);
        b.box(px, 3.8, -0.1, 1.8, 0.65, 1.8, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // EQUATORIAL GUINEA (7)
    // ==========================================
    case 'gqpicobasile': {
      // Bioko Island Pico Basilé — towering 3,011 m emerald shield volcano rising straight out of the Gulf of Guinea
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Stepped lush volcanic cone shrouded in cloud-forest bands
      b.box(0, 0.65, 0, 10.6, 1.4, 9.6, 0x14532d);
      b.box(0, 2.05, -0.2, 8.6, 1.6, 7.8, 0x15803d);
      b.box(0, 3.65, -0.3, 6.6, 1.7, 6.0, 0x16a34a);
      b.box(0, 5.35, -0.4, 4.6, 1.7, 4.2, 0x4d7c0f);
      b.box(0, 7.05, -0.4, 2.8, 1.5, 2.6, 0x57534e); // basalt summit cone
      // Summit shrine statue & telecommunications mast at 3,011 m
      b.box(-0.6, 8.55, -0.4, 0.6, 1.5, 0.6, 0xf8fafc); // Virgin of Bisila statue
      b.box(0.8, 8.55, -0.4, 0.3, 2.3, 0.3, 0xe2e8f0);
      b.box(0.8, 10.85, -0.4, 0.45, 0.45, 0.45, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.7 });
      // Floating cloud-forest mist halo wrapping the volcano flanks
      b.box(-3.8, 4.8, 2.2, 2.8, 0.55, 1.6, 0xf8fafc, { opacity: 0.85 });
      b.box(3.6, 5.6, -2.0, 2.6, 0.55, 1.8, 0xf1f5f9, { opacity: 0.85 });
      return true;
    }

    case 'gqmalabocathedral': {
      // Malabo Neo-Gothic Cathedral of Santa Isabel — cream-gold twin-spired Spanish colonial basilica
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8);
      // Plaza de la Independencia stone terrace
      b.box(0, 0.65, 0, 11.4, 0.25, 10.0, 0xe7e5e4);
      // Warm cream-ochre neo-Gothic basilica nave & terracotta roof
      b.box(0, 0.9, -1.0, 5.8, 4.4, 6.8, 0xfef3c7);
      b.box(0, 5.3, -1.0, 5.2, 1.2, 6.6, 0xd97706);
      // Twin soaring neo-Gothic bell towers flanking the facade
      for (const tx of [-2.6, 2.6]) {
        b.box(tx, 0.9, 2.4, 2.0, 6.6, 2.0, 0xfde68a);
        b.box(tx, 7.5, 2.4, 1.5, 2.0, 1.5, 0xfef3c7);
        b.box(tx, 9.5, 2.4, 0.9, 1.8, 0.9, 0xb45309); // pointed spire
        b.box(tx, 11.3, 2.4, 0.22, 0.9, 0.22, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // Rose window & three pointed Gothic entrance portals
      b.box(0, 4.0, 2.55, 1.6, 1.6, 0.35, 0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      b.box(0, 0.9, 2.55, 1.6, 2.4, 0.4, 0x78350f);
      // Royal palms framing Independence Square
      for (const px of [-4.8, 4.8]) {
        b.box(px, 0.9, 3.6, 0.35, 2.6, 0.35, 0x78350f);
        b.box(px, 3.5, 3.6, 1.6, 0.7, 1.6, 0x16a34a);
      }
      return true;
    }

    case 'gqarenablanca': {
      // Arena Blanca Butterfly Beach — Bioko Island's only white-sand crescent alive with clouds of golden butterflies
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      // Bright powdery white-sand arc unique on volcanic Bioko
      b.box(0, 0.65, -0.4, 12.2, 0.45, 5.2, 0xf8fafc);
      // Turquoise shallow bay & foamy Atlantic waves
      b.box(0, 0.65, 3.8, 12.6, 0.3, 3.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      b.box(0, 0.95, 2.2, 11.8, 0.14, 0.55, 0xffffff);
      // Lush volcanic jungle backdrop framing the white beach
      b.box(0, 0.65, -4.4, 12.6, 2.8, 3.0, 0x15803d);
      b.box(-3.8, 3.45, -4.4, 4.2, 1.6, 2.4, 0x16a34a);
      b.box(3.4, 3.45, -4.4, 4.6, 1.9, 2.4, 0x22c55e);
      // Swirling clouds of vivid yellow, orange & blue tropical butterflies hovering above the white sand!
      const butterflies: [number, number, number, number][] = [
        [-3.2, 2.2, 0.4, 0xfacc15],
        [-1.8, 2.8, -0.6, 0xf97316],
        [-0.4, 2.4, 0.8, 0x38bdf8],
        [1.0, 3.1, -0.2, 0xfacc15],
        [2.4, 2.3, 0.6, 0xfb923c],
        [3.6, 2.9, -0.8, 0xfde047],
        [0.2, 1.8, -1.2, 0x60a5fa],
        [-2.4, 1.9, 1.0, 0xfef08a],
      ];
      for (const [bx, by, bz, col] of butterflies) {
        b.box(bx - 0.25, by, bz, 0.38, 0.14, 0.48, col, { emissive: col, emissiveIntensity: 0.55 });
        b.box(bx + 0.25, by, bz, 0.38, 0.14, 0.48, col, { emissive: col, emissiveIntensity: 0.55 });
      }
      return true;
    }

    case 'gqmontealen': {
      // Monte Alén National Park — misty Rio Muni emerald mountain rainforest, suspension bridge & Goliath frog stream
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Two verdant misty ridges split by a rushing mountain creek
      b.box(-4.2, 0.65, -1.2, 4.2, 4.0, 8.6, 0x166534);
      b.box(4.2, 0.65, -1.2, 4.2, 3.8, 8.6, 0x15803d);
      // Clear jade forest river flowing through the ravine
      b.box(0, 0.65, 0.2, 4.4, 0.35, 10.8, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.3 });
      // Canopy wooden suspension walkway spanning between giant rainforest trees
      b.box(0, 4.7, 0.4, 7.6, 0.28, 1.1, 0xb45309);
      b.box(0, 5.25, 0.95, 7.6, 0.14, 0.14, 0xd97706);
      b.box(0, 5.25, -0.15, 7.6, 0.14, 0.14, 0xd97706);
      // Towering rainforest trees & cloud-mist veil
      for (const [tx, tz] of [
        [-4.2, -3.4],
        [-4.0, 1.8],
        [4.2, -3.2],
        [4.0, 2.0],
      ]) {
        b.box(tx, 4.4, tz, 0.85, 3.4, 0.85, 0x78350f);
        b.box(tx, 7.6, tz, 3.0, 1.6, 3.0, 0x22c55e);
      }
      // Mossy river boulders & giant Goliath frog accent
      b.box(-0.6, 0.95, 2.4, 1.2, 0.65, 1.1, 0x57534e);
      b.box(-0.6, 1.6, 2.4, 0.55, 0.35, 0.6, 0x65a30d);
      return true;
    }

    case 'gqbatapaseo': {
      // Bata Paseo Marítimo & Iconic Torre de la Libertad Waterfront Clock Tower
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Broad paved palm-lined Atlantic promenade
      b.box(0, 0.65, -1.6, 12.6, 0.45, 7.6, 0xe2e8f0);
      b.box(0, 1.1, 2.1, 12.6, 0.35, 0.4, 0xf8fafc); // seawall balustrade
      // Iconic cylindrical/fluted Liberty & Clock Tower landmark rising on the waterfront plaza
      b.box(0, 1.1, -1.2, 3.4, 1.0, 3.4, 0xcbd5e1);
      b.box(0, 2.1, -1.2, 2.1, 6.8, 2.1, 0xf8fafc);
      b.box(0, 2.1, -1.2, 0.45, 6.8, 2.35, 0x2563eb); // vertical cobalt stripes
      b.box(0, 2.1, -1.2, 2.35, 6.8, 0.45, 0x2563eb);
      // Illuminated circular panoramic clock & observation drum
      b.box(0, 8.9, -1.2, 2.9, 1.5, 2.9, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
      b.box(0, 9.3, 0.35, 1.1, 1.1, 0.2, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.6 }); // clock face
      b.box(0, 10.4, -1.2, 1.6, 0.8, 1.6, 0xe2e8f0);
      b.box(0, 11.2, -1.2, 0.25, 1.8, 0.25, 0xfacc15);
      // Warm promenade streetlamps & royal palms
      for (const px of [-4.6, -2.6, 2.8, 4.8]) {
        b.box(px, 1.1, 0.9, 0.3, 2.4, 0.3, 0x78350f);
        b.box(px, 3.5, 0.9, 1.4, 0.6, 1.4, 0x16a34a);
      }
      return true;
    }

    case 'gqureka': {
      // Ureka Turtle Nesting Waterfalls — Bioko's wild southern black-sand coast & twin jungle cascades
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x1e293b);
      // Volcanic dark-sand nesting beach & surging turquoise Atlantic waves
      b.box(0, 0.65, 3.6, 12.6, 0.3, 4.0, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      b.box(0, 0.65, 0.6, 12.6, 0.4, 3.4, 0x334155); // black volcanic sand
      // Lush basalt cliff wall with cascading Ureka twin waterfalls
      b.box(0, 0.65, -3.6, 12.6, 5.2, 4.2, 0x44403c);
      b.box(0, 5.85, -3.6, 12.6, 1.2, 4.4, 0x15803d);
      // Twin bright waterfalls plunging down mossy rock into a turquoise lagoon pool
      b.box(-2.0, 1.0, -1.4, 1.4, 4.9, 0.55, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(1.8, 1.0, -1.4, 1.6, 4.9, 0.55, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(0, 0.95, -0.5, 6.2, 0.25, 1.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      // Nesting sea turtles crawling up the black sand under moonlight
      b.box(-3.2, 1.05, 1.1, 1.0, 0.4, 1.2, 0x65a30d);
      b.box(3.0, 1.05, 1.3, 1.1, 0.42, 1.3, 0x4d7c0f);
      return true;
    }

    case 'gqcorisco': {
      // Corisco Island Turquoise Bay — pristine white-sand tropical paradise islet with swaying coconut palms & reef
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.32 });
      // Crystal shallow lagoon halo
      b.box(0, 0.65, 0, 10.6, 0.2, 9.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      // Sweeping white-sand tropical cay
      b.box(0, 0.8, -0.4, 7.8, 0.45, 6.4, 0xfef9c3);
      b.box(0, 1.25, -0.6, 5.2, 0.45, 4.0, 0x22c55e); // central green grove
      // Cluster of leaning coconut palms
      for (const [px, pz, h] of [
        [-1.8, -1.2, 3.2],
        [0.4, -1.6, 3.8],
        [2.0, -0.6, 2.9],
        [-0.6, 0.6, 2.6],
      ]) {
        b.box(px, 1.65, pz, 0.35, h, 0.35, 0x92400e);
        b.box(px, 1.65 + h, pz, 2.0, 0.55, 2.0, 0x16a34a);
        b.box(px, 2.15 + h, pz, 1.1, 0.4, 1.1, 0x4ade80);
      }
      // Traditional wooden pirogue & thatched beach cabana on the cove
      b.box(-2.8, 1.25, 1.4, 1.4, 1.0, 1.4, 0xd97706);
      b.box(-2.8, 2.25, 1.4, 1.8, 0.6, 1.8, 0xb45309);
      b.box(3.8, 0.85, 2.6, 2.2, 0.35, 0.8, 0xf97316);
      return true;
    }

    // ==========================================
    // ERITREA (7)
    // ==========================================
    case 'erfiattagliero': {
      // Asmara Fiat Tagliero Building (UNESCO 1938) — breathtaking Futurist airplane-wing cantilevered concrete landmark!
      b.box(0, 0, 0, 13.4, 0.65, 11.8, 0xd6d3d1);
      // Circular Art Deco forecourt plaza
      b.box(0, 0.65, 0, 11.6, 0.25, 9.8, 0xe7e5e4);
      // Central cylindrical/fuselage Art Deco control tower
      b.box(0, 0.9, -0.4, 3.0, 5.2, 3.8, 0xfef3c7);
      b.box(0, 3.6, 1.55, 2.2, 1.6, 0.25, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 }); // curved wrap glass
      b.box(0, 6.1, -0.4, 2.4, 1.1, 2.8, 0xfde68a);
      // Iconic unsupported 15-meter cantilevered reinforced-concrete airplane wings!
      b.box(-4.0, 4.2, -0.4, 5.4, 0.48, 2.8, 0xfef9c3);
      b.box(-5.6, 4.3, -0.4, 2.2, 0.32, 2.2, 0xfef9c3);
      b.box(4.0, 4.2, -0.4, 5.4, 0.48, 2.8, 0xfef9c3);
      b.box(5.6, 4.3, -0.4, 2.2, 0.32, 2.2, 0xfef9c3);
      // Crimson Futurist fascia trim & vintage fuel pumps under the wings
      b.box(0, 4.7, -0.4, 12.2, 0.18, 0.3, 0xdc2626);
      b.box(-3.6, 0.9, 0.2, 0.6, 1.3, 0.5, 0xef4444);
      b.box(3.6, 0.9, 0.2, 0.6, 1.3, 0.5, 0xef4444);
      // Classic 1950s vintage turquoise car parked on the forecourt
      b.box(0.2, 0.9, 3.0, 2.0, 0.65, 1.0, 0x14b8a6);
      b.box(0.2, 1.55, 3.0, 1.1, 0.45, 0.9, 0xe0f2fe);
      return true;
    }

    case 'ercinemaimpero': {
      // Cinema Impero Asmara (1937) — iconic coral-terracotta Art Deco cinema facade with 45 circular porthole lamps!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b);
      // Harnet Avenue palm boulevard
      b.box(0, 0.65, 0, 12.2, 0.25, 10.6, 0xd6d3d1);
      // Main symmetrical coral-red Art Deco cinema auditorium & towering facade
      b.box(0, 0.9, -1.4, 9.6, 6.2, 5.6, 0xea580c);
      b.box(0, 0.9, 1.3, 8.8, 6.8, 0.8, 0xdc2626); // bold crimson-terracotta frontispiece
      // Three stepped vertical Art Deco marquee fins
      b.box(-3.2, 0.9, 1.8, 0.8, 7.6, 0.6, 0xfef3c7);
      b.box(3.2, 0.9, 1.8, 0.8, 7.6, 0.6, 0xfef3c7);
      b.box(0, 7.7, 1.6, 7.4, 0.8, 0.7, 0xfef3c7);
      // Glowing vertical "CINEMA IMPERO" sign & signature grid of circular Art Deco lamps
      b.box(0, 3.8, 1.85, 0.9, 3.8, 0.35, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      for (const lx of [-2.0, -1.2, 1.2, 2.0]) {
        for (const ly of [3.2, 4.4, 5.6, 6.6]) {
          b.box(lx, ly, 1.82, 0.45, 0.45, 0.25, 0xfef9c3, { emissive: 0xfde047, emissiveIntensity: 0.65 });
        }
      }
      // Curved entrance canopy & glass lobby doors
      b.box(0, 2.4, 2.3, 5.6, 0.45, 1.4, 0xfef3c7);
      b.box(0, 0.9, 1.75, 4.2, 1.5, 0.3, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.4 });
      return true;
    }

    case 'ermassawa': {
      // Massawa Ottoman Coral Old Town — whitewashed Red Sea coral-block arches, domes & Imperial Palace harbor
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Batsi Island stone quay jutting into the Red Sea
      b.box(0, 0.65, -0.8, 11.2, 0.55, 8.2, 0xe7e5e4);
      // Ottoman coral-stone arched arcade & domed mosque / palace silhouette
      b.box(-2.4, 1.2, -1.2, 5.4, 3.6, 4.6, 0xf5f5f4);
      b.box(-2.4, 4.8, -1.2, 3.2, 1.8, 3.2, 0xfef3c7); // central white dome
      b.box(-2.4, 6.6, -1.2, 1.8, 0.9, 1.8, 0xfef3c7);
      // Arched Ottoman porticos facing the harbor
      for (const ax of [-4.2, -2.4, -0.6]) {
        b.box(ax, 1.2, 1.25, 1.1, 2.2, 0.35, 0x78350f);
      }
      // Slender white coral-block Red Sea minaret
      b.box(2.2, 1.2, -1.8, 1.3, 6.2, 1.3, 0xf8fafc);
      b.box(2.2, 7.4, -1.8, 1.6, 0.4, 1.6, 0xd6d3d1);
      b.box(2.2, 7.8, -1.8, 0.9, 1.6, 0.9, 0x10b981);
      // Adjacent carved wooden mashrabiya merchant house
      b.box(3.8, 1.2, 0.2, 2.8, 3.0, 3.4, 0xfde68a);
      b.box(3.8, 2.6, 1.95, 1.8, 1.1, 0.4, 0x92400e); // wooden lattice balcony
      // Traditional Red Sea dhow sailboat moored in harbor
      b.box(0.6, 0.9, 4.2, 2.8, 0.5, 1.0, 0x92400e);
      b.box(0.8, 1.4, 4.2, 0.16, 2.6, 0.16, 0x78350f);
      b.box(1.4, 2.2, 4.2, 1.5, 1.6, 0.14, 0xf8fafc);
      return true;
    }

    case 'erdahlak': {
      // Dahlak Archipelago Coral Isles — untouched turquoise Red Sea sand cays & vibrant coral reef gardens
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0369a1);
      // Shimmering Red Sea turquoise shallows
      b.box(0, 0.65, 0, 12.2, 0.25, 10.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      // Twin crescent coral-sand islets
      b.box(-2.6, 0.85, -1.4, 5.0, 0.45, 3.8, 0xfef3c7);
      b.box(3.4, 0.85, 2.0, 3.6, 0.4, 2.8, 0xfef9c3);
      // Submerged vibrant pink, orange & violet coral reef bommies visible beneath clear water
      const corals: [number, number, number][] = [
        [-3.6, 2.8, 0xf43f5e],
        [-1.4, 3.4, 0xf97316],
        [0.8, 1.8, 0xa855f7],
        [2.6, -2.2, 0xec4899],
        [4.2, -1.4, 0xfacc15],
        [-0.4, -3.2, 0xfb7185],
      ];
      for (const [cx, cz, col] of corals) {
        b.box(cx, 0.88, cz, 1.2, 0.55, 1.2, col, { emissive: col, emissiveIntensity: 0.35 });
      }
      // Desert-island acacia scrub & pearl-diver sailboat
      b.box(-2.8, 1.3, -1.4, 1.6, 0.7, 1.6, 0x16a34a);
      b.box(0.6, 0.95, -0.4, 2.2, 0.4, 0.8, 0xf8fafc);
      b.box(0.6, 1.35, -0.4, 1.1, 1.9, 0.14, 0xfef08a);
      return true;
    }

    case 'erqohaito': {
      // Qohaito Ancient Aksumite Columns — 2,500-year-old highland temple pillars atop a 2,600 m plateau
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xa8a29e);
      // Elevated highland sandstone plateau with dramatic escarpment drop
      b.box(0, 0.65, -0.6, 11.2, 1.4, 9.2, 0xd6d3d1);
      // Ancient stepped Aksumite temple podium
      b.box(0, 2.05, -0.6, 8.2, 0.9, 6.6, 0xb45309);
      b.box(0, 2.95, -0.6, 7.2, 0.6, 5.6, 0xd97706);
      // Iconic square monolithic sandstone pillars (Temple of Mariam Wakiro) standing against highland sky
      const pillars: [number, number, number][] = [
        [-2.4, -1.8, 5.0],
        [0.0, -1.8, 5.4],
        [2.4, -1.8, 4.6],
        [-2.4, 0.8, 4.8],
        [0.0, 0.8, 2.6], // weathered broken column
        [2.4, 0.8, 5.2],
      ];
      for (const [px, pz, h] of pillars) {
        b.box(px, 3.55, pz, 0.95, h, 0.95, 0xe7e5e4);
        if (h > 4.0) {
          b.box(px, 3.55 + h, pz, 1.35, 0.45, 1.35, 0xd6d3d1); // stepped Aksumite capital
        }
      }
      // Ancient rock-cut Safira water reservoir basin beside the columns
      b.box(-3.6, 2.05, 3.2, 3.0, 0.25, 1.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      // Highland candelabra euphorbia cacti
      b.box(4.4, 2.05, 2.6, 0.45, 2.2, 0.45, 0x15803d);
      b.box(4.4, 3.1, 2.6, 1.4, 0.35, 0.45, 0x15803d);
      return true;
    }

    case 'erfilfil': {
      // Filfil Greenbelt Cloud Forest — Eritrea's rare emerald mountain oasis draped in Red Sea coastal clouds
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Terraced escarpment mountain ridges plunging from highlands toward the coast
      b.box(-3.4, 0.65, -2.6, 5.6, 4.8, 5.6, 0x15803d);
      b.box(3.4, 0.65, -2.8, 5.6, 4.2, 5.2, 0x16a34a);
      b.box(0, 0.65, 1.8, 10.8, 2.2, 5.4, 0x14532d);
      // Winding mountain switchback track through dense sycamore & wild olive canopy
      b.box(0, 2.85, 1.6, 8.6, 0.25, 1.3, 0xb45309);
      b.box(0.4, 3.9, -0.6, 5.4, 0.25, 1.2, 0xb45309);
      // Dense multi-layered tropical cloud-forest trees
      for (const [tx, ty, tz] of [
        [-4.2, 5.4, -2.6],
        [-2.0, 5.4, -3.4],
        [2.4, 4.8, -3.0],
        [4.6, 4.8, -2.2],
        [-3.8, 2.8, 3.2],
        [3.6, 2.8, 3.4],
      ]) {
        b.box(tx, ty, tz, 0.55, 1.5, 0.55, 0x78350f);
        b.box(tx, ty + 1.4, tz, 2.2, 1.4, 2.2, 0x22c55e);
      }
      // Drifting white mist ribbons rolling up from the Red Sea
      b.box(-1.6, 6.2, -0.8, 4.4, 0.55, 2.0, 0xf8fafc, { opacity: 0.85 });
      b.box(2.8, 5.2, 1.0, 3.6, 0.5, 1.8, 0xf1f5f9, { opacity: 0.85 });
      return true;
    }

    case 'erkerenbaobab': {
      // Keren Mariam Dearit Baobab Shrine — giant ancient hollow baobab tree housing a candlelit chapel!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6d3d1);
      // Terraced rocky Keren hillside plaza
      b.box(0, 0.65, 0, 10.6, 0.6, 9.2, 0xc2410c);
      b.box(0, 1.25, 0.2, 8.4, 0.45, 7.2, 0xe7e5e4);
      // Colossal ancient swollen baobab trunk
      b.box(0, 1.7, -0.4, 4.6, 4.8, 4.4, 0x78716c);
      b.box(0, 1.7, -0.4, 5.2, 3.0, 3.6, 0x854d0e);
      // Glowing carved shrine niche inside the hollow baobab trunk!
      b.box(0, 1.9, 1.75, 2.0, 2.6, 0.55, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(0, 2.2, 1.85, 0.7, 1.4, 0.35, 0x38bdf8); // blue-robed Madonna statue silhouette
      // Dramatic gnarled upswept baobab branches & green foliage crown
      b.box(-2.4, 6.2, -0.4, 1.3, 2.4, 1.2, 0x78716c);
      b.box(2.4, 6.2, -0.4, 1.3, 2.6, 1.2, 0x78716c);
      b.box(0, 6.4, -1.6, 1.4, 2.8, 1.2, 0x78716c);
      b.box(0, 8.4, -0.4, 7.6, 1.8, 6.2, 0x15803d);
      b.box(0, 9.9, -0.4, 5.2, 1.1, 4.4, 0x22c55e);
      // Stone steps leading up to the baobab shrine
      b.box(0, 1.25, 3.6, 2.6, 0.45, 1.4, 0xf5f5f4);
      return true;
    }

    // ==========================================
    // ESWATINI (7)
    // ==========================================
    case 'szsibeberock': {
      // Sibebe Rock — World's 2nd-largest exposed granite monolith dome (3 billion years old) rising over Pine Valley
      b.box(0, 0, 0, 13.2, 0.65, 11.8, 0x15803d);
      // Colossal smoothly-domed bald grey-silver granite whaleback massif
      b.box(0, 0.65, -0.8, 11.4, 2.4, 8.4, 0x64748b);
      b.box(0, 3.05, -0.9, 9.8, 2.2, 7.0, 0x94a3b8);
      b.box(0, 5.25, -1.0, 7.6, 1.9, 5.4, 0xcbd5e1);
      b.box(0, 7.15, -1.1, 5.0, 1.3, 3.6, 0xe2e8f0);
      // Granite exfoliation streaks & glistening rainwater seep
      b.box(-1.6, 3.2, 2.6, 1.4, 3.8, 0.35, 0x475569);
      b.box(1.8, 2.6, 2.5, 1.1, 4.4, 0.35, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      // Lush Pine Valley forest & stream winding around the monolith base
      b.box(0, 0.65, 4.2, 12.6, 0.3, 2.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      for (const tx of [-5.0, -3.2, 3.4, 5.2]) {
        b.box(tx, 0.65, 3.0, 0.4, 1.1, 0.4, 0x78350f);
        b.box(tx, 1.75, 3.0, 1.3, 1.6, 1.3, 0x166534);
      }
      return true;
    }

    case 'szhlane': {
      // Hlane Royal National Park — majestic southern white rhinos at a glowing watering hole under flat-top acacias
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xca8a04);
      // Golden lowveld savanna grass & shimmering waterhole
      b.box(0, 0.65, 1.8, 7.8, 0.25, 5.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      b.box(0, 0.65, -3.2, 12.2, 0.3, 4.6, 0xa16207);
      // Pair of iconic Southern White Rhinoceroses with double horns!
      // Adult White Rhino
      b.box(-1.6, 0.9, 0.4, 2.6, 1.45, 1.4, 0x94a3b8);
      b.box(-2.5, 0.65, 0.8, 0.45, 0.65, 0.45, 0x64748b);
      b.box(-0.7, 0.65, 0.8, 0.45, 0.65, 0.45, 0x64748b);
      b.box(0.0, 1.15, 0.4, 1.0, 0.9, 0.95, 0x94a3b8); // head
      b.box(0.55, 1.65, 0.4, 0.3, 0.85, 0.28, 0xfef9c3); // front horn
      b.box(0.25, 1.75, 0.4, 0.25, 0.45, 0.25, 0xfef9c3); // rear horn
      // Rhino calf beside mother
      b.box(2.4, 0.85, 1.0, 1.5, 0.95, 0.9, 0x94a3b8);
      b.box(1.5, 1.0, 1.0, 0.6, 0.6, 0.65, 0x94a3b8);
      // Iconic flat-top umbrella acacia trees silhouetted against lowveld sky
      for (const [ax, az, h] of [
        [-4.4, -3.2, 3.8],
        [3.8, -3.4, 4.2],
        [0.4, -4.0, 3.2],
      ]) {
        b.box(ax, 0.9, az, 0.5, h, 0.5, 0x78350f);
        b.box(ax, 0.9 + h, az, 3.4, 0.65, 2.8, 0x15803d);
      }
      return true;
    }

    case 'szmlilwane': {
      // Mlilwane Wildlife Sanctuary — traditional Swazi beehive huts (beehive camp), Execution Rock & grazing zebras
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      // Nyonyane "Execution Rock" granite peak rising behind Ezulwini Valley
      b.box(-3.6, 0.65, -3.4, 5.2, 4.6, 4.2, 0x78716c);
      b.box(-3.6, 5.25, -3.4, 3.4, 2.2, 2.8, 0xa8a29e);
      // Iconic traditional thatched Swazi beehive huts (dome silhouette)
      for (const [hx, hz] of [
        [2.2, -2.2],
        [4.4, -0.4],
        [1.8, 0.6],
      ]) {
        b.box(hx, 0.65, hz, 2.2, 1.2, 2.2, 0xb45309);
        b.box(hx, 1.85, hz, 1.7, 0.85, 1.7, 0xd97706);
        b.box(hx, 2.7, hz, 1.0, 0.5, 1.0, 0xca8a04);
        b.box(hx, 0.65, hz + 1.12, 0.7, 0.85, 0.25, 0x292524); // low arched doorway
      }
      // Hippo pond & striped zebra grazing on the sunlit meadow
      b.box(-2.8, 0.65, 2.6, 5.2, 0.25, 3.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.3 });
      // Striped voxel zebra
      b.box(1.8, 1.0, 3.2, 1.5, 0.85, 0.75, 0xf8fafc);
      b.box(1.4, 1.0, 3.2, 0.22, 0.87, 0.78, 0x0f172a);
      b.box(2.0, 1.0, 3.2, 0.22, 0.87, 0.78, 0x0f172a);
      b.box(2.6, 1.45, 3.2, 0.5, 0.75, 0.5, 0xf8fafc);
      return true;
    }

    case 'szmantenga': {
      // Mantenga Waterfall & Cultural Village — lush 95 m waterfall plunging into an emerald gorge beside a Swazi homestead
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Terraced mossy granite gorge cliffs
      b.box(-3.6, 0.65, -2.8, 5.4, 5.8, 5.2, 0x57534e);
      b.box(-3.6, 6.45, -2.8, 5.6, 0.9, 5.4, 0x16a34a);
      b.box(3.8, 0.65, -3.2, 4.8, 4.8, 4.6, 0x78716c);
      b.box(3.8, 5.45, -3.2, 5.0, 0.8, 4.8, 0x15803d);
      // Sparkling Mantenga Waterfall pouring in a broad white curtain
      b.box(-0.2, 1.0, -2.4, 2.6, 5.2, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(-0.2, 0.65, 0.8, 5.8, 0.35, 5.4, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      b.box(-0.2, 1.0, -1.6, 3.2, 0.35, 1.2, 0xffffff); // misty splash pool
      // Cultural Village reed-fenced kraal & beehive hut on right terrace
      b.box(4.2, 0.65, 2.8, 3.6, 0.9, 3.6, 0x92400e);
      b.box(4.2, 1.55, 2.8, 2.0, 1.1, 2.0, 0xd97706);
      b.box(4.2, 2.65, 2.8, 1.3, 0.7, 1.3, 0xca8a04);
      return true;
    }

    case 'szmalolotja': {
      // Malolotja Highland Canopy Zip — dramatic misty highland gorge bridged by suspended canopy zip platforms
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Deep emerald-cliff canyon walls
      b.box(-4.4, 0.65, -0.6, 4.0, 6.2, 9.6, 0x57534e);
      b.box(-4.4, 6.85, -0.6, 4.2, 0.8, 9.8, 0x22c55e);
      b.box(4.4, 0.65, -0.6, 4.0, 5.4, 9.6, 0x64748b);
      b.box(4.4, 6.05, -0.6, 4.2, 0.8, 9.8, 0x16a34a);
      // Sparkling mountain river rushing through the canyon floor
      b.box(0, 0.65, 0, 4.8, 0.35, 11.0, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.35 });
      // Twin timber zipline launch decks & angled steel cable crossing the gorge!
      b.box(-2.8, 7.65, 0.4, 2.0, 0.5, 2.0, 0xb45309);
      b.box(2.8, 6.85, 0.4, 2.0, 0.5, 2.0, 0xb45309);
      for (let i = 0; i < 9; i++) {
        b.box(-2.4 + i * 0.6, 8.25 - i * 0.1, 0.4, 0.65, 0.14, 0.14, 0xe2e8f0);
      }
      // Zip-liner suspended mid-gorge in bright adventure harness!
      b.box(0.0, 7.0, 0.4, 0.65, 0.9, 0.5, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.45 });
      // Suspension footbridge lower down across the chasm
      b.box(0, 4.2, -2.4, 5.6, 0.25, 1.1, 0xd97706);
      return true;
    }

    case 'szngwenya': {
      // Ngwenya Ancient Iron Mine (43,000 years old) — world's oldest known mine carved into iron-red Lion Cavern cliffs
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x78350f);
      // Dramatic terraced crimson-specularite & iron-ore stepped amphitheater cliff
      b.box(0, 0.65, -2.2, 11.6, 2.0, 6.8, 0x991b1b);
      b.box(0, 2.65, -2.8, 10.2, 2.0, 5.4, 0xb91c1c);
      b.box(0, 4.65, -3.4, 8.4, 2.0, 4.0, 0x7f1d1d);
      b.box(0, 6.65, -3.8, 6.2, 1.3, 3.0, 0x15803d); // grassy mountain ridge top
      // Ancient Lion Cavern dark adit opening & sparkling specularite hematite vein
      b.box(-1.0, 2.65, 0.0, 2.8, 2.2, 1.2, 0x0f172a);
      b.box(2.4, 3.2, -0.1, 2.2, 1.4, 0.6, 0xcbd5e1, { emissive: 0x94a3b8, emissiveIntensity: 0.45 }); // metallic ore vein
      // Deep emerald-blue rainwater pit lake at the base of the ironstone amphitheater
      b.box(0, 0.65, 3.2, 9.6, 0.35, 3.8, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.35 });
      return true;
    }

    case 'szphophonyane': {
      // Phophonyane Falls — crystal stepped boulder cascades framed by lush fern & wild-orchids ravine
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Giant rounded ancient gneiss granite boulders stepping down the ravine
      b.box(-3.6, 0.65, -3.0, 4.4, 5.2, 4.4, 0x78716c);
      b.box(3.6, 0.65, -2.8, 4.4, 4.8, 4.6, 0x57534e);
      b.box(0, 0.65, -4.2, 4.6, 5.6, 2.8, 0x64748b);
      // Stepped silvery cascade ribbons over wet dark boulders
      b.box(0, 3.8, -2.6, 2.4, 2.6, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(0, 2.4, -1.6, 3.4, 1.2, 1.6, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(-0.6, 1.0, -0.4, 2.6, 1.8, 0.6, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.5 });
      // Crystal emerald plunge pool & wooden footbridge
      b.box(0, 0.65, 2.2, 7.6, 0.35, 4.8, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      b.box(0, 1.35, 3.4, 6.2, 0.25, 1.0, 0x92400e);
      // Lush subtropical tree ferns around the cliffs
      for (const [fx, fy, fz] of [
        [-4.2, 5.8, -2.6],
        [4.2, 5.4, -2.4],
        [-4.4, 0.65, 2.4],
        [4.4, 0.65, 2.6],
      ]) {
        b.box(fx, fy, fz, 0.45, 1.4, 0.45, 0x78350f);
        b.box(fx, fy + 1.4, fz, 2.0, 0.7, 2.0, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // GABON (7)
    // ==========================================
    case 'galoango': {
      // Loango National Park — world-famous "Surfing Hippos" & Forest Elephants strolling a golden Atlantic beach!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Surging Atlantic white-crested surf wave + golden sand beach + emerald coastal rainforest
      b.box(0, 0.65, 3.6, 12.6, 0.35, 4.0, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      b.box(0, 1.0, 2.2, 12.4, 0.45, 0.85, 0xf8fafc); // curling white surf wave!
      b.box(0, 0.65, -0.4, 12.6, 0.5, 4.4, 0xfde68a); // wide golden beach
      b.box(0, 0.65, -4.2, 12.6, 2.6, 3.2, 0x15803d); // jungle edge meeting the sand
      // Iconic Surfing Hippo plunging playfully into the curling Atlantic surf!
      b.box(-2.4, 1.15, 2.4, 2.2, 1.25, 1.35, 0x6b21a8);
      b.box(-1.1, 1.35, 2.4, 0.9, 0.95, 1.0, 0x7e22ce);
      b.box(-0.5, 1.45, 2.4, 0.45, 0.45, 0.7, 0xf472b6); // open hippo snout
      // Forest Elephant striding along the golden shoreline
      b.box(2.4, 1.35, -0.2, 2.2, 1.5, 1.4, 0x64748b);
      b.box(1.7, 1.15, 0.2, 0.45, 0.7, 0.45, 0x475569);
      b.box(3.1, 1.15, 0.2, 0.45, 0.7, 0.45, 0x475569);
      b.box(1.1, 1.7, -0.2, 0.85, 1.0, 0.95, 0x64748b);
      b.box(0.65, 1.45, -0.5, 0.65, 0.18, 0.18, 0xfef9c3);
      // Leaning coastal palms along jungle fringe
      for (const px of [-4.6, 0.4, 4.8]) {
        b.box(px, 3.2, -3.6, 0.4, 2.0, 0.4, 0x78350f);
        b.box(px, 5.2, -3.6, 1.8, 0.65, 1.8, 0x22c55e);
      }
      return true;
    }

    case 'galope': {
      // Lopé UNESCO Savanna-Rainforest & Mandrills — golden grassy hills meeting emerald gallery forest & Mount Brazza
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      // Dramatic dual landscape: sunlit rolling savanna ridge + ancient gallery rainforest valley
      b.box(-3.2, 0.65, -2.4, 6.2, 3.8, 6.4, 0xca8a04);
      b.box(-3.2, 4.45, -2.6, 4.4, 1.8, 4.4, 0xa16207); // Mount Brazza ridge
      b.box(3.6, 0.65, -1.6, 5.4, 2.4, 8.0, 0x15803d);
      // Ogooué River curving along front margin
      b.box(0, 0.65, 4.2, 12.6, 0.3, 2.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Dense emerald gallery rainforest crowns
      for (const [tx, tz] of [
        [2.2, -3.4],
        [4.6, -2.4],
        [3.4, 0.6],
        [5.0, 1.6],
      ]) {
        b.box(tx, 3.0, tz, 0.55, 2.2, 0.55, 0x78350f);
        b.box(tx, 5.2, tz, 2.4, 1.4, 2.4, 0x22c55e);
      }
      // Colorful Mandrill troop on the savanna-forest edge (vivid red & cobalt-blue face!)
      b.box(-0.6, 0.9, 1.2, 1.3, 1.0, 0.85, 0x44403c);
      b.box(0.2, 1.4, 1.2, 0.65, 0.75, 0.65, 0x2563eb); // blue mandrill cheeks
      b.box(0.45, 1.45, 1.2, 0.28, 0.55, 0.28, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.4 }); // crimson snout
      // Ancient Neolithic rock engraving monolith
      b.box(-3.8, 0.65, 1.4, 1.8, 1.6, 1.2, 0x78716c);
      return true;
    }

    case 'gakongou': {
      // Ivindo Kongou Waterfalls — the widest, mightiest rainforest waterfalls in Central Africa (3.2 km crescent)
      b.box(0, 0, 0, 13.2, 0.65, 11.8, 0x14532d);
      // Broad stepped jungle-crowned rock wall spanning the entire model
      b.box(0, 0.65, -3.6, 12.6, 4.6, 4.0, 0x57534e);
      b.box(0, 5.25, -4.0, 12.6, 0.5, 3.2, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.3 }); // upper Ivindo River
      // Multiple separated thunderous curtains plunging around lush jungle islets
      for (const wx of [-4.4, -1.5, 1.5, 4.4]) {
        b.box(wx, 1.0, -1.5, 2.0, 4.4, 0.65, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.55 });
      }
      // Emerald tree-topped basalt rock islands splitting the roaring torrents
      for (const ix of [-3.0, 0.0, 3.0]) {
        b.box(ix, 0.65, -1.8, 1.0, 4.8, 1.4, 0x44403c);
        b.box(ix, 5.45, -1.8, 1.5, 1.2, 1.5, 0x16a34a);
      }
      // Misty roaring turquoise-blue Ivindo plunge basin
      b.box(0, 0.65, 2.4, 12.6, 0.35, 6.2, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.3 });
      b.box(0, 1.0, -0.7, 11.8, 0.45, 1.4, 0xf8fafc); // churning white foam
      return true;
    }

    case 'gastmichael': {
      // Libreville St. Michael of Nkembo — famous church supported by 31 hand-carved equatorial Okoumé wooden columns!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6d3d1);
      // Raised sandstone sanctuary terrace
      b.box(0, 0.65, 0, 11.0, 0.4, 9.6, 0xe7e5e4);
      // Open-air colonnade of intricately carved warm mahogany-red Okoumé wooden columns
      for (const cx of [-4.2, -2.5, -0.8, 0.8, 2.5, 4.2]) {
        b.box(cx, 1.05, 3.2, 0.65, 3.8, 0.65, 0x92400e);
        b.box(cx, 2.4, 3.2, 0.78, 0.9, 0.78, 0xd97706); // carved biblical relief band
        b.box(cx, 1.05, -3.2, 0.65, 3.8, 0.65, 0x92400e);
      }
      // Inner sunlit choir & stained-glass walls
      b.box(0, 1.05, -0.2, 7.2, 3.6, 4.8, 0xfef3c7);
      b.box(0, 2.4, 2.25, 2.6, 1.8, 0.25, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Broad sweeping terracotta-tile tropical gable roof protecting the carved pillars
      for (let i = 0; i < 4; i++) {
        b.box(0, 4.85 + i * 0.65, 0, 10.6 - i * 0.4, 0.68, 8.2 - i * 1.6, 0xb91c1c);
      }
      // Sculpted wooden cross crowning the gable
      b.box(0, 7.6, 0, 0.32, 1.8, 0.32, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      b.box(0, 8.6, 0, 1.1, 0.28, 0.28, 0xfacc15);
      return true;
    }

    case 'gapongara': {
      // Pongara National Park Sea Turtle Coast — prime Atlantic leatherback nesting beach & mangrove estuary
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Wide golden nesting beach crescent facing Komo Estuary
      b.box(0, 0.65, -0.4, 12.4, 0.45, 5.8, 0xfde68a);
      b.box(0, 0.65, 4.0, 12.6, 0.3, 3.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      b.box(0, 0.95, 2.5, 12.2, 0.16, 0.6, 0xffffff);
      // Coastal savanna-forest palms & wooden eco-lodge bungalows
      b.box(0, 0.65, -4.4, 12.4, 1.6, 2.8, 0x15803d);
      b.box(-3.6, 1.1, -2.4, 2.0, 1.2, 1.8, 0xb45309);
      b.box(-3.6, 2.3, -2.4, 2.4, 0.7, 2.2, 0x92400e);
      // Giant Leatherback Sea Turtle nesting on the sand + glowing hatchling tracks!
      b.box(0.6, 1.1, 0.8, 1.5, 0.55, 1.9, 0x1e293b);
      b.box(0.6, 1.65, 0.8, 0.2, 0.12, 1.6, 0x94a3b8); // leatherback carapace ridge
      b.box(-1.2, 1.1, 1.6, 0.5, 0.25, 0.6, 0x334155); // hatchling heading to sea
      b.box(2.8, 1.1, 1.4, 0.5, 0.25, 0.6, 0x334155);
      for (const px of [2.6, 4.6]) {
        b.box(px, 1.1, -2.2, 0.35, 2.8, 0.35, 0x78350f);
        b.box(px, 3.9, -2.2, 1.8, 0.6, 1.8, 0x22c55e);
      }
      return true;
    }

    case 'gaakanda': {
      // Akanda Mangrove Bay — emerald stilt-root mangrove channels teeming with migratory pink flamingos & pelicans
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0f766e, { emissive: 0x0d9488, emissiveIntensity: 0.28 });
      // Winding tidal sandbars & mirror-calm turquoise channels
      b.box(0, 0.65, 0, 12.2, 0.2, 10.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.3 });
      b.box(0.4, 0.82, 0.6, 4.6, 0.25, 3.6, 0xfef3c7); // tidal sandbar
      // Dense arched stilt-root mangrove islands
      for (const [mx, mz, sx, sz] of [
        [-4.0, -2.6, 3.8, 4.0],
        [4.0, -2.8, 3.8, 3.8],
        [-4.2, 3.2, 3.4, 3.0],
        [4.2, 3.4, 3.2, 2.8],
      ]) {
        b.box(mx, 0.8, mz, sx * 0.75, 0.9, sz * 0.75, 0x78350f); // prop roots
        b.box(mx, 1.7, mz, sx, 1.7, sz, 0x15803d);
        b.box(mx, 3.4, mz, sx * 0.7, 0.8, sz * 0.7, 0x22c55e);
      }
      // Flock of wading rosy-pink shorebirds/flamingos on the sandbar + wooden kayak
      for (const [fx, fz] of [
        [-0.4, 0.4],
        [0.6, 1.0],
        [1.4, 0.2],
      ]) {
        b.box(fx, 1.05, fz, 0.14, 0.85, 0.14, 0xf472b6);
        b.box(fx, 1.85, fz, 0.55, 0.45, 0.35, 0xf43f5e, { emissive: 0xe11d48, emissiveIntensity: 0.35 });
      }
      b.box(-0.8, 0.88, -2.6, 2.0, 0.32, 0.7, 0xfacc15);
      return true;
    }

    case 'gapointedenis': {
      // Pointe Denis Beach — Libreville's sun-drenched golden peninsula with wooden resort pier & sailboat bay
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      // Tapered golden sand peninsula jutting into turquoise estuary waters
      b.box(-1.6, 0.65, -0.4, 8.8, 0.45, 6.8, 0xfef08a);
      b.box(2.8, 0.65, -0.4, 3.6, 0.4, 4.2, 0xfde68a);
      // Long wooden over-water resort jetty & sunset pavilion
      b.box(3.8, 0.95, 2.4, 4.6, 0.25, 1.2, 0x92400e);
      b.box(5.4, 1.2, 2.4, 1.8, 1.2, 1.8, 0xd97706);
      b.box(5.4, 2.4, 2.4, 2.2, 0.65, 2.2, 0xb45309);
      // Tropical palm grove & beachfront white parasols
      for (const [px, pz] of [
        [-4.2, -2.2],
        [-1.8, -2.6],
        [0.6, -2.0],
      ]) {
        b.box(px, 1.1, pz, 0.35, 2.8, 0.35, 0x78350f);
        b.box(px, 3.9, pz, 1.9, 0.65, 1.9, 0x16a34a);
      }
      for (const ux of [-3.2, -0.8]) {
        b.box(ux, 1.1, 1.0, 0.16, 1.3, 0.16, 0xf8fafc);
        b.box(ux, 2.35, 1.0, 1.4, 0.28, 1.4, 0xf97316);
      }
      // White catamaran sailing past the peninsula tip
      b.box(2.4, 0.9, -3.8, 2.0, 0.35, 1.1, 0xf8fafc);
      b.box(2.4, 1.25, -3.8, 0.16, 2.6, 1.3, 0xf8fafc);
      return true;
    }

    // ==========================================
    // THE GAMBIA (7)
    // ==========================================
    case 'gmkunta': {
      // Kunta Kinteh (James) Island UNESCO Fort — historic stone bastion islet & baobab rising mid-Gambia River
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.25 });
      // Calm golden-teal Gambia River surrounding the small rocky island
      b.box(0, 0.65, 0, 12.2, 0.2, 10.6, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Compact rocky sandstone island base
      b.box(0, 0.8, 0, 7.6, 0.65, 6.2, 0xb45309);
      b.box(0, 1.45, 0, 6.6, 0.45, 5.2, 0xd6d3d1);
      // Weathered colonial coral-stone Fort James bastions, ruined walls & cannon embrasures
      b.box(-1.6, 1.9, -1.2, 3.6, 2.2, 1.0, 0xa8a29e);
      b.box(-2.8, 1.9, 0.2, 1.0, 2.0, 3.2, 0xa8a29e);
      b.box(1.6, 1.9, -1.4, 2.2, 2.6, 2.2, 0x78716c); // corner bastion tower
      b.box(1.6, 4.5, -1.4, 2.4, 0.4, 2.4, 0x57534e);
      b.box(-0.6, 1.9, 1.6, 3.0, 1.2, 0.8, 0xa8a29e); // ruined south wall
      // Historic bronze cannons pointing across the river channel
      b.box(2.2, 4.9, -0.6, 0.35, 0.35, 1.2, 0x1e293b);
      b.box(-2.4, 3.9, 1.6, 0.35, 0.35, 1.1, 0x1e293b);
      // Lone gnarled baobab standing guardian over the island memorial
      b.box(2.2, 1.9, 1.5, 1.0, 2.6, 1.0, 0x78350f);
      b.box(2.2, 4.5, 1.5, 2.4, 1.2, 2.2, 0x15803d);
      // Wooden ferry pirogue approaching the landing jetty
      b.box(-4.6, 0.9, 3.2, 2.2, 0.35, 0.85, 0xd97706);
      return true;
    }

    case 'gmbijilo': {
      // Bijilo Monkey Park Palms — coastal rhun-palm forest sanctuary famous for green vervet & red colobus monkeys
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xfde68a);
      // Atlantic coastline strip in front + shaded red-sand forest boardwalk
      b.box(0, 0.65, 4.4, 12.6, 0.25, 2.6, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      b.box(0, 0.65, -1.2, 12.0, 0.35, 8.2, 0x166534);
      b.box(0, 1.0, -0.4, 2.0, 0.16, 7.6, 0xd97706); // winding red-earth nature trail
      // Towering stately Borassus rhun palms with bulbous trunks
      for (const [px, pz, h] of [
        [-4.2, -3.4, 5.2],
        [-2.2, -1.2, 4.6],
        [2.6, -3.2, 5.4],
        [4.4, -0.8, 4.4],
        [-3.6, 1.8, 4.0],
        [3.2, 1.8, 4.2],
      ]) {
        b.box(px, 1.0, pz, 0.55, h, 0.55, 0x78350f);
        b.box(px, 1.0 + h * 0.55, pz, 0.8, 0.9, 0.8, 0x92400e); // swollen palm trunk
        b.box(px, 1.0 + h, pz, 2.4, 0.9, 2.4, 0x16a34a);
        b.box(px, 1.9 + h, pz, 1.4, 0.55, 1.4, 0x22c55e);
      }
      // Curious green vervet & rust-red colobus monkeys perched along the trail
      b.box(-1.2, 1.15, 0.8, 0.65, 0.75, 0.6, 0xa16207);
      b.box(-1.2, 1.9, 0.8, 0.45, 0.45, 0.45, 0x1e293b);
      b.box(1.4, 1.15, -1.4, 0.65, 0.75, 0.6, 0xc2410c); // red colobus monkey
      b.box(1.4, 1.9, -1.4, 0.45, 0.45, 0.45, 0x991b1b);
      return true;
    }

    case 'gmkachikally': {
      // Kachikally Sacred Crocodile Pool — emerald water-lettuce sanctuary ringed by sacred giant silk-cotton trees
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Thick carpet of emerald-lime water lettuce floating across the sacred pool
      b.box(0, 0.65, 0.2, 8.8, 0.3, 7.2, 0x0f766e, { emissive: 0x0d9488, emissiveIntensity: 0.28 });
      b.box(-1.6, 0.92, -0.6, 4.4, 0.12, 3.6, 0x65a30d); // floating water-lettuce pads
      b.box(2.2, 0.92, 1.4, 3.4, 0.12, 2.6, 0x84cc16);
      // Stone sanctuary rim & cultural museum pavilion
      b.box(0, 0.65, -4.4, 6.2, 2.0, 2.2, 0xfef3c7);
      b.box(0, 2.65, -4.4, 6.8, 0.65, 2.6, 0xb45309);
      // Famous docile West African crocodiles basking on the sunny bank!
      b.box(-2.4, 1.0, 2.6, 3.0, 0.5, 0.95, 0x4d7c0f);
      b.box(-0.7, 1.0, 2.6, 0.9, 0.38, 0.65, 0x3f6212); // snout
      b.box(2.4, 1.0, -1.4, 2.6, 0.48, 0.9, 0x4d7c0f);
      // Sacred giant baobab & kapok shade trees
      for (const [tx, tz] of [
        [-4.8, -3.2],
        [4.8, -3.0],
        [-4.8, 3.0],
        [4.8, 3.0],
      ]) {
        b.box(tx, 0.65, tz, 0.85, 3.6, 0.85, 0x78350f);
        b.box(tx, 4.25, tz, 2.8, 1.6, 2.8, 0x16a34a);
      }
      return true;
    }

    case 'gmwassu': {
      // Wassu Stone Circles UNESCO Megaliths — mysterious 1,200-year-old laterite burial rings on red Gambian savanna
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xb45309);
      // Sun-baked ochre savanna clearing
      b.box(0, 0.65, 0, 11.6, 0.25, 10.4, 0xd97706);
      // Primary ring of 10 sculpted reddish-brown cylindrical laterite standing pillars (up to 2.5 m tall)
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const rx = Math.cos(ang) * 3.4 - 0.8;
        const rz = Math.sin(ang) * 3.4;
        const h = 2.0 + (i % 3) * 0.65;
        b.box(rx, 0.9, rz, 0.8, h, 0.8, 0x7c2d12);
        b.box(rx, 0.9 + h, rz, 0.65, 0.25, 0.65, 0x9a3412);
      }
      // Iconic V-shaped forked "lyre stone" standing sentinel to the east!
      b.box(4.2, 0.9, -0.4, 0.85, 1.8, 0.85, 0x7c2d12);
      b.box(4.2, 2.7, -1.0, 0.7, 1.7, 0.6, 0x9a3412);
      b.box(4.2, 2.7, 0.2, 0.7, 1.7, 0.6, 0x9a3412);
      // Smaller secondary stone ring & lone savanna baobab
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        b.box(3.4 + Math.cos(ang) * 1.4, 0.9, 3.2 + Math.sin(ang) * 1.4, 0.55, 1.3, 0.55, 0x9a3412);
      }
      b.box(-4.8, 0.9, -3.6, 1.1, 3.0, 1.1, 0x78716c);
      b.box(-4.8, 3.9, -3.6, 2.6, 1.2, 2.4, 0x15803d);
      return true;
    }

    case 'gmbaboon': {
      // River Gambia National Park (Baboon Islands) — forested river sanctuary home to rehabilitated chimpanzees & hippos
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Two lush emerald river islands separated by shimmering Gambia River channel
      b.box(-2.4, 0.65, -1.4, 6.2, 0.6, 6.4, 0x15803d);
      b.box(3.8, 0.65, 1.8, 4.4, 0.55, 4.6, 0x166534);
      // Tall gallery rainforest & fig trees shading the chimpanzee sanctuary
      for (const [tx, tz, h] of [
        [-4.2, -2.6, 4.0],
        [-1.4, -3.2, 4.6],
        [-2.2, 0.2, 3.6],
        [3.6, 1.2, 3.8],
        [4.8, 2.8, 3.2],
      ]) {
        b.box(tx, 1.2, tz, 0.6, h, 0.6, 0x78350f);
        b.box(tx, 1.2 + h, tz, 2.4, 1.5, 2.4, 0x22c55e);
      }
      // Chimpanzee family resting on the riverbank + river hippo surfacing in the channel!
      b.box(-0.6, 1.25, 0.8, 0.75, 0.9, 0.65, 0x1e293b);
      b.box(0.4, 1.25, 0.4, 0.65, 0.8, 0.6, 0x0f172a);
      b.box(2.0, 0.75, -2.6, 1.7, 0.75, 1.1, 0x64748b); // river hippo
      // Eco-safari riverboat gliding peacefully past Baboon Island
      b.box(-2.6, 0.85, 3.8, 3.0, 0.5, 1.2, 0xf8fafc);
      b.box(-2.6, 1.35, 3.8, 2.2, 0.7, 1.0, 0x2563eb);
      return true;
    }

    case 'gmarch22': {
      // Banjul Arch 22 — iconic 35-meter cream-and-terracotta triumphal gateway arch straddling Independence Drive!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x475569);
      // Independence Drive boulevard passing straight beneath the triumphal arch
      b.box(0, 0.65, 0, 4.8, 0.22, 11.4, 0x334155);
      b.box(0, 0.88, 0, 0.25, 0.08, 10.8, 0xfacc15); // boulevard divider
      b.box(-4.4, 0.65, 0, 3.6, 0.3, 11.2, 0x16a34a); // landscaped gardens
      b.box(4.4, 0.65, 0, 3.6, 0.3, 11.2, 0x16a34a);
      // Massive twin fluted cream-white gateway piers (8-column neo-classical base)
      for (const px of [-3.4, 3.4]) {
        b.box(px, 0.9, 0, 2.4, 5.4, 3.2, 0xfef3c7);
        b.box(px, 0.9, 1.7, 0.45, 5.4, 0.45, 0xf8fafc);
        b.box(px, 0.9, -1.7, 0.45, 5.4, 0.45, 0xf8fafc);
      }
      // Broad sweeping arch bridge & three-story panoramic museum gallery spanning the highway
      b.box(0, 5.4, 0, 9.6, 2.6, 3.4, 0xfef9c3);
      b.box(0, 6.4, 1.75, 6.8, 1.0, 0.25, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 }); // viewing windows
      b.box(0, 6.4, -1.75, 6.8, 1.0, 0.25, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      // Signature pitched terracotta-red Gambian pavilion roof crowning Arch 22
      b.box(0, 8.0, 0, 10.2, 0.9, 3.8, 0xdc2626);
      b.box(0, 8.9, 0, 8.4, 0.8, 2.6, 0xb91c1c);
      b.box(0, 9.7, 0, 5.6, 0.6, 1.6, 0x991b1b);
      return true;
    }

    case 'gmkotukololi': {
      // Kotu & Kololi Golden Beaches — wide sun-warmed Atlantic strand lined with swaying palms & thatched beach bars
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Gentle turquoise Atlantic waves + foaming white shoreline
      b.box(0, 0.65, 3.8, 12.6, 0.3, 3.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      b.box(0, 0.95, 2.2, 12.2, 0.16, 0.6, 0xffffff);
      // Broad golden Gambian sand strand
      b.box(0, 0.65, -1.4, 12.6, 0.5, 6.8, 0xfde047);
      // Colorful thatched Gambian beach bantaba huts & sun loungers
      for (const bx of [-3.6, 3.4]) {
        b.box(bx, 1.15, -2.6, 2.2, 1.3, 2.0, 0xfef3c7);
        b.box(bx, 2.45, -2.6, 2.8, 0.85, 2.6, 0xb45309);
      }
      for (const ux of [-1.2, 0.8]) {
        b.box(ux, 1.15, 0.4, 0.16, 1.4, 0.16, 0x78350f);
        b.box(ux, 2.5, 0.4, 1.5, 0.3, 1.5, 0x22c55e);
      }
      // Swaying coastal coconut palms & colorful painted wooden pirogue on the sand
      for (const px of [-5.0, -0.2, 5.0]) {
        b.box(px, 1.15, -3.6, 0.35, 3.2, 0.35, 0x78350f);
        b.box(px, 4.35, -3.6, 2.0, 0.65, 2.0, 0x16a34a);
      }
      b.box(3.6, 1.15, 1.0, 2.4, 0.45, 0.9, 0xef4444);
      b.box(3.6, 1.45, 1.0, 2.0, 0.2, 0.95, 0xfacc15);
      return true;
    }

    // ==========================================
    // GUINEA (7)
    // ==========================================
    case 'gnfouta': {
      // Fouta Djallon Kambadaga & Ditinn Waterfalls — dramatic stepped red-sandstone highland terraces & roaring falls
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Dramatic flat-topped Fouta Djallon red-sandstone highland escarpment
      b.box(0, 0.65, -3.4, 12.2, 5.4, 4.4, 0x9a3412);
      b.box(0, 6.05, -3.6, 12.4, 0.8, 4.2, 0x16a34a);
      b.box(-4.2, 0.65, -0.4, 3.8, 3.6, 4.8, 0xb45309);
      b.box(4.2, 0.65, -0.4, 3.8, 3.2, 4.8, 0xc2410c);
      // Twin stepped waterfalls: Ditinn's tall silver veil + Kambadaga's multi-tier torrent!
      b.box(-1.6, 1.0, -1.1, 2.2, 5.1, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.55 });
      b.box(1.8, 3.4, -1.1, 2.4, 2.7, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(1.8, 2.4, -0.2, 2.8, 1.0, 1.4, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(1.8, 1.0, 0.7, 2.4, 1.6, 0.6, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.5 });
      // Jade swimming amphitheater pool below
      b.box(0, 0.65, 2.8, 9.6, 0.35, 5.0, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      b.box(-1.6, 1.0, -0.4, 2.8, 0.35, 1.1, 0xffffff);
      return true;
    }

    case 'gnnimba': {
      // Mount Nimba UNESCO Strict Nature Reserve — soaring 1,752 m cloud-wreathed iron-rich emerald mountain chain
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Dramatic knife-edge ironstone mountain ridge rising from tropical forest to montane savanna
      b.box(0, 0.65, -0.6, 11.6, 2.0, 8.8, 0x166534);
      b.box(-0.6, 2.65, -0.8, 9.2, 2.1, 6.4, 0x15803d);
      b.box(-1.0, 4.75, -1.0, 6.8, 2.0, 4.4, 0x65a30d); // high-altitude grassy ridge
      b.box(-1.2, 6.75, -1.0, 4.2, 1.8, 2.8, 0x84cc16);
      b.box(-1.4, 8.55, -1.0, 2.0, 1.2, 1.6, 0x78716c); // 1,752 m Mount Richard-Molard peak
      // Secondary jagged spur
      b.box(3.4, 2.65, -1.4, 3.6, 3.4, 3.6, 0x4d7c0f);
      // Cloud-forest mist bands & rare Nimba viviparous toad stream
      b.box(-3.6, 5.8, 1.6, 3.2, 0.5, 1.6, 0xf8fafc, { opacity: 0.85 });
      b.box(3.2, 6.6, -2.0, 3.0, 0.5, 1.8, 0xf1f5f9, { opacity: 0.85 });
      b.box(1.4, 0.9, 3.6, 4.8, 0.25, 1.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      return true;
    }

    case 'gnilesdelos': {
      // Îles de Los Palm Beaches (Kassa & Roume) — "Treasure Island" volcanic granite boulders, golden cove & palms
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Crystal turquoise bay off Conakry
      b.box(0, 0.65, 0, 12.2, 0.22, 10.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.32 });
      // Curving golden-sand beach on Roume Island backed by emerald hill & rounded granite boulders
      b.box(-1.2, 0.8, -1.2, 8.8, 0.5, 6.6, 0xfde68a);
      b.box(-2.4, 1.3, -2.8, 6.0, 2.2, 3.4, 0x15803d);
      // Sculpted rounded coastal granite boulders
      b.box(3.2, 0.85, -1.8, 2.2, 1.6, 2.0, 0x78716c);
      b.box(4.4, 0.85, -0.4, 1.6, 1.1, 1.5, 0x57534e);
      // Tall arching coconut palms & wooden fisherman's pirogue
      for (const [px, pz] of [
        [-4.2, 0.2],
        [-1.8, -0.6],
        [0.8, -0.4],
      ]) {
        b.box(px, 1.3, pz, 0.35, 3.2, 0.35, 0x78350f);
        b.box(px, 4.5, pz, 2.0, 0.65, 2.0, 0x22c55e);
      }
      b.box(1.8, 0.9, 3.2, 2.6, 0.4, 0.9, 0xf97316);
      return true;
    }

    case 'gnconakrymosque': {
      // Conakry Grand Mosque (Faisal Mosque) — West Africa's grandest four-minaret white-and-emerald domed mosque
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8);
      // Broad white marble prayer esplanade
      b.box(0, 0.65, 0, 11.8, 0.35, 10.6, 0xf1f5f9);
      // Monumental cream-white square prayer hall with arched colonnades
      b.box(0, 1.0, 0, 7.6, 3.8, 7.4, 0xf8fafc);
      for (const ax of [-2.4, 0, 2.4]) {
        b.box(ax, 1.0, 3.75, 1.2, 2.4, 0.3, 0x0f766e);
      }
      // Majestic central ribbed emerald-teal & gold dome
      b.box(0, 4.8, 0, 5.0, 1.2, 5.0, 0x10b981);
      b.box(0, 6.0, 0, 3.8, 1.2, 3.8, 0x059669, { emissive: 0x047857, emissiveIntensity: 0.25 });
      b.box(0, 7.2, 0, 2.2, 0.85, 2.2, 0x10b981);
      b.box(0, 8.05, 0, 0.3, 1.3, 0.3, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 }); // golden crescent finial
      // Four soaring corner minarets with emerald balconies & golden crescents
      b.corners(4.4, 1.0, 1.15, 7.2, 1.15, 0xf8fafc);
      b.corners(4.4, 6.2, 1.45, 0.38, 1.45, 0x10b981);
      b.corners(4.4, 8.2, 0.8, 1.5, 0.8, 0x059669);
      b.corners(4.4, 9.7, 0.2, 0.75, 0.2, 0xfacc15);
      return true;
    }

    case 'gndamedemali': {
      // Dame de Mali Cliff Profile (Mount Loura, 1,515 m) — natural granite cliff sculpted by wind into a woman's profile!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Rolling highland plateau overlooking the vast northern valleys
      b.box(0, 0.65, -2.0, 11.4, 1.8, 7.4, 0x65a30d);
      // Towering sheer granite cliff face carved naturally into the famous "Lady of Mali" silhouette!
      b.box(-1.6, 2.45, -1.8, 5.6, 6.4, 4.6, 0x78716c); // mountain shoulder & head mass
      // Sculpted facial profile facing right (+X): forehead, nose bridge, lips & chin!
      b.box(1.5, 7.3, -1.8, 1.0, 1.4, 3.2, 0xa8a29e); // brow
      b.box(2.1, 6.3, -1.8, 1.2, 0.85, 2.8, 0xd6d3d1); // nose profile!
      b.box(1.7, 5.4, -1.8, 0.9, 0.75, 2.8, 0xa8a29e); // lips
      b.box(1.6, 4.4, -1.8, 1.0, 0.9, 3.0, 0x78716c); // chin
      b.box(-1.8, 8.85, -1.8, 5.0, 1.0, 4.4, 0x16a34a); // green vegetated crown
      // Deep highland mist valley below the precipice
      b.box(2.8, 1.0, 3.2, 6.2, 0.45, 2.6, 0xf8fafc, { opacity: 0.82 });
      return true;
    }

    case 'gndalaba': {
      // Dalaba Highland Pines & Case à Palabres — cool 1,200 m "Switzerland of Guinea" pine ridge & painted round house
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Cool undulating red-earth mountain ridge
      b.box(0, 0.65, -0.6, 11.8, 1.4, 9.6, 0x15803d);
      b.box(0, 2.05, -2.4, 10.6, 1.2, 5.4, 0x16a34a);
      // Famous Dalaba circular "Case à Palabres" royal meeting hut with intricate painted geometric walls & conical thatch
      b.box(-0.6, 2.05, 1.2, 4.0, 2.2, 4.0, 0xfef3c7);
      b.box(-0.6, 2.6, 3.25, 2.8, 0.65, 0.18, 0xdc2626); // Fulani geometric terracotta frieze
      b.box(-0.6, 4.25, 1.2, 5.0, 1.2, 5.0, 0xb45309);
      b.box(-0.6, 5.45, 1.2, 3.6, 1.1, 3.6, 0x92400e);
      b.box(-0.6, 6.55, 1.2, 2.0, 0.9, 2.0, 0x78350f);
      // Tall aromatic highland pine trees planted across Dalaba's cool hills
      for (const [px, py, pz] of [
        [-4.6, 3.2, -2.8],
        [-2.2, 3.2, -3.6],
        [2.6, 3.2, -3.0],
        [4.6, 3.2, -2.2],
        [4.2, 2.0, 2.2],
      ]) {
        b.box(px, py, pz, 0.45, 2.2, 0.45, 0x78350f);
        b.box(px, py + 2.0, pz, 2.2, 1.6, 2.2, 0x14532d);
        b.box(px, py + 3.5, pz, 1.4, 1.4, 1.4, 0x166534);
      }
      return true;
    }

    case 'gntinkisso': {
      // Tinkisso Falls — majestic multi-ribbon waterfall plunging over dark basalt steps into a mist-filled savanna basin
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Wide dark dolerite cliff shelf spanned by the Tinkisso River
      b.box(0, 0.65, -3.6, 12.4, 4.4, 4.0, 0x44403c);
      b.box(0, 5.05, -4.0, 12.4, 0.45, 3.0, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.3 });
      // Three silvery curtains plunging into foaming turquoise pools
      b.box(-3.4, 1.0, -1.5, 2.4, 4.2, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(0.0, 1.0, -1.5, 2.8, 4.2, 0.6, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.55 });
      b.box(3.4, 1.0, -1.5, 2.2, 4.2, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      // Turbulent emerald-blue basin & giant mango trees on the banks
      b.box(0, 0.65, 2.2, 11.8, 0.35, 6.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      b.box(0, 1.0, -0.7, 10.6, 0.4, 1.3, 0xffffff);
      for (const tx of [-5.2, 5.2]) {
        b.box(tx, 0.65, 2.6, 0.6, 2.4, 0.6, 0x78350f);
        b.box(tx, 3.05, 2.6, 2.4, 1.8, 2.4, 0x15803d);
      }
      return true;
    }

    // ==========================================
    // GUINEA-BISSAU (7)
    // ==========================================
    case 'gwbijagos': {
      // Bijagós UNESCO Biosphere Saltwater Hippos — rare hippopotamuses swimming through turquoise Atlantic island lagoons!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Shimmering turquoise Bijagós archipelago channel & golden sandbars
      b.box(0, 0.65, 0, 12.2, 0.22, 10.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.32 });
      b.box(-3.0, 0.85, -2.0, 5.4, 0.5, 4.8, 0xfde68a); // palm-fringed island beach
      b.box(3.6, 0.85, 2.4, 4.0, 0.4, 3.4, 0xfef3c7); // low-tide sandbar
      // Pair of iconic rare Saltwater Hippos wading between the Atlantic islands!
      b.box(0.6, 0.9, -0.4, 2.4, 1.25, 1.4, 0x6b21a8);
      b.box(2.0, 1.1, -0.4, 0.95, 0.95, 1.05, 0x7e22ce);
      b.box(2.55, 1.2, -0.4, 0.45, 0.45, 0.75, 0xf472b6);
      b.box(-1.6, 0.85, 2.6, 1.8, 0.95, 1.1, 0x581c87); // second hippo submerged in surf
      // Oil palms & mangrove fringe on the island
      for (const [px, pz] of [
        [-4.4, -2.8],
        [-2.0, -3.2],
      ]) {
        b.box(px, 1.35, pz, 0.4, 3.0, 0.4, 0x78350f);
        b.box(px, 4.35, pz, 2.2, 0.8, 2.2, 0x16a34a);
      }
      return true;
    }

    case 'gworango': {
      // Orango Island National Park — sacred freshwater Anor lagoon, palm savanna & matriarchal Bijagó eco-lodge
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Golden savanna palm plain surrounding inland turquoise Anor hippo lagoon
      b.box(0, 0.65, 0.6, 7.6, 0.28, 6.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.32 });
      b.box(-4.6, 0.65, -2.6, 3.4, 0.45, 5.2, 0xca8a04);
      b.box(4.6, 0.65, -2.6, 3.4, 0.45, 5.2, 0xa16207);
      // Traditional circular thatched Bijagó eco-bungalow on stilts
      b.box(-4.2, 1.1, -2.8, 2.4, 1.4, 2.4, 0xfef3c7);
      b.box(-4.2, 2.5, -2.8, 3.0, 1.1, 3.0, 0xb45309);
      b.box(-4.2, 3.6, -2.8, 1.8, 0.7, 1.8, 0x92400e);
      // Tall tropical palm savanna & basking Nile crocodile / hippo pod
      for (const [px, pz] of [
        [4.2, -3.4],
        [4.8, -0.6],
        [4.2, 2.6],
        [-4.6, 2.8],
      ]) {
        b.box(px, 0.9, pz, 0.4, 3.4, 0.4, 0x78350f);
        b.box(px, 4.3, pz, 2.0, 0.7, 2.0, 0x22c55e);
      }
      b.box(0.4, 0.9, 0.8, 2.0, 0.95, 1.2, 0x64748b); // wading Orango hippo
      return true;
    }

    case 'gwbissaufort': {
      // Bissau Velho Fortaleza de São José da Amura — 18th-century star-shaped Portuguese stone fortress & pastel old town
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b);
      // Geba River estuary waterfront in front
      b.box(0, 0.65, 4.4, 12.6, 0.25, 2.6, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.25 });
      // Cobblestone Bissau Velho square
      b.box(0, 0.65, -1.2, 12.2, 0.3, 8.2, 0xd6d3d1);
      // Star-bastion cream-and-ochre Portuguese colonial fortress walls
      b.box(0, 0.95, -1.2, 8.4, 2.8, 6.2, 0xfef3c7);
      b.box(0, 1.4, -1.2, 6.4, 2.5, 4.4, 0xe7e5e4); // inner parade courtyard
      // Four angular corner watch-bastions with crimson-tiled sentry turrets
      b.corners(4.0, 0.95, 2.0, 3.2, 2.0, 0xfde68a);
      b.corners(4.0, 4.15, 1.2, 1.0, 1.2, 0xf8fafc);
      b.corners(4.0, 5.15, 1.4, 0.6, 1.4, 0xdc2626);
      // Amílcar Cabral white marble star mausoleum inside the fortress courtyard
      b.box(0, 1.4, -1.2, 2.6, 1.6, 2.6, 0xf8fafc);
      b.box(0, 3.0, -1.2, 1.2, 0.4, 1.2, 0x0f172a);
      // Arched fortress gate facing the estuary
      b.box(0, 0.95, 1.95, 2.0, 2.2, 0.45, 0x78350f);
      return true;
    }

    case 'gwbolama': {
      // Bolama Abandoned Colonial Ruins — hauntingly romantic neoclassical Governor's Palace reclaimed by banyan roots!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Overgrown mossy cobblestone grand plaza
      b.box(0, 0.65, 0, 11.6, 0.25, 10.2, 0x78716c);
      // Grand neoclassical pastel-ochre Portuguese Governor's Palace with pillared pediment
      b.box(0, 0.9, -1.4, 9.6, 4.6, 5.0, 0xfde68a);
      b.box(0, 5.5, -1.4, 7.6, 1.2, 4.6, 0xd97706); // weathered triangular pediment facade
      // Classic columned front portico (some columns weathered and open to the sky)
      for (const cx of [-3.6, -2.2, -0.8, 0.8, 2.2, 3.6]) {
        b.box(cx, 0.9, 1.5, 0.55, 4.5, 0.55, 0xfef9c3);
      }
      b.box(0, 5.4, 1.5, 8.2, 0.6, 0.85, 0xfef3c7);
      // Lush emerald strangler-fig & cashew foliage bursting dramatically through the palace roof & arches!
      b.box(-2.8, 4.2, -1.0, 2.8, 2.8, 2.6, 0x15803d);
      b.box(-2.6, 6.8, -1.0, 2.2, 1.4, 2.0, 0x22c55e);
      b.box(3.2, 3.6, 1.4, 2.0, 2.4, 2.0, 0x16a34a);
      b.box(0.4, 0.9, 3.4, 2.8, 0.55, 1.8, 0xd6d3d1); // grand stone steps
      return true;
    }

    case 'gwvarela': {
      // Varela Golden Beach — untamed northern Atlantic stretch of golden sand, red ochre cliffs & endless palms
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Rolling deep-turquoise Atlantic surf
      b.box(0, 0.65, 3.8, 12.6, 0.3, 3.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.32 });
      b.box(0, 0.95, 2.1, 12.2, 0.16, 0.65, 0xffffff);
      // Wide unspoiled golden beach
      b.box(0, 0.65, -0.4, 12.6, 0.45, 4.6, 0xfde047);
      // Eroded warm rust-terracotta coastal bluff crowned with dense palm forest
      b.box(0, 0.65, -4.0, 12.6, 3.0, 3.2, 0xc2410c);
      b.box(0, 3.65, -4.0, 12.6, 0.8, 3.4, 0x15803d);
      for (const px of [-4.4, -1.8, 1.2, 4.2]) {
        b.box(px, 4.4, -3.6, 0.38, 2.4, 0.38, 0x78350f);
        b.box(px, 6.8, -3.6, 2.0, 0.65, 2.0, 0x22c55e);
      }
      // Driftwood log & lone thatched fishing shelter on the deserted sand
      b.box(-2.4, 1.1, 0.2, 2.2, 0.38, 0.45, 0x92400e);
      b.box(3.2, 1.1, -0.6, 1.8, 1.1, 1.6, 0xb45309);
      b.box(3.2, 2.2, -0.6, 2.2, 0.65, 2.0, 0xd97706);
      return true;
    }

    case 'gwjoaovieira': {
      // João Vieira & Poilão Turtle Atoll — Africa's most important green sea turtle nesting sanctuary island
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0369a1);
      // Radiant turquoise shallow reef halo encircling Poilão sacred islet
      b.box(0, 0.65, 0, 11.4, 0.22, 10.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      // White-gold coral sand ring & untouched emerald forest core
      b.box(0, 0.85, 0, 8.2, 0.45, 7.2, 0xfef9c3);
      b.box(0, 1.3, -0.2, 5.0, 1.2, 4.2, 0x15803d);
      b.box(0, 2.5, -0.2, 3.6, 1.2, 3.0, 0x16a34a);
      // Multiple nesting Green Sea Turtles ringing the bright white-sand shoreline!
      for (const [tx, tz] of [
        [-3.0, 1.8],
        [0.0, 2.6],
        [3.0, 1.6],
        [2.6, -2.4],
      ]) {
        b.box(tx, 1.3, tz, 1.0, 0.42, 1.2, 0x4d7c0f);
        b.box(tx, 1.65, tz, 0.75, 0.15, 0.9, 0x84cc16);
      }
      return true;
    }

    case 'gwcacheu': {
      // Cacheu Historic Fort (1588) — one of West Africa's oldest coastal stone forts beside the mangrove Cacheu River
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0f766e, { emissive: 0x0d9488, emissiveIntensity: 0.25 });
      // Cacheu River bank & mangrove-lined waterfront
      b.box(0, 0.65, -1.4, 12.2, 0.45, 8.0, 0xb45309);
      b.box(0, 0.65, 4.2, 12.6, 0.25, 3.0, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Compact thick-walled 16th-century rectangular stone fortress
      b.box(0, 1.1, -1.2, 7.6, 2.6, 5.4, 0xd6d3d1);
      b.box(0, 1.5, -1.2, 5.8, 2.3, 3.8, 0xa8a29e); // inner courtyard
      // Whitewashed watch-turrets, historic iron cannons & bronze explorer statues
      b.corners(3.6, 1.1, 1.5, 3.3, 1.5, 0xe7e5e4);
      b.box(-1.6, 3.7, 1.3, 0.35, 0.35, 1.2, 0x1e293b);
      b.box(1.6, 3.7, 1.3, 0.35, 0.35, 1.2, 0x1e293b);
      b.box(0, 1.5, -1.2, 1.2, 1.8, 1.2, 0x92400e); // central historic memorial column
      // Giant kapok & mangrove trees flanking the river fort
      b.box(-4.8, 1.1, 2.4, 1.6, 2.2, 1.6, 0x15803d);
      b.box(4.8, 1.1, 2.4, 1.6, 2.4, 1.6, 0x16a34a);
      return true;
    }

    // ==========================================
    // LIBERIA (7)
    // ==========================================
    case 'lrsapo': {
      // Sapo National Park Pygmy Hippos — West Africa's largest intact Upper Guinean rainforest & rare Pygmy Hippopotamus!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Winding jade Sinoe River stream threading dense cathedral-like jungle
      b.box(0, 0.65, 1.2, 12.4, 0.3, 4.2, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.3 });
      // Giant buttress-rooted rainforest emergents draped in lianas
      for (const [tx, tz, h] of [
        [-4.4, -3.2, 5.8],
        [0.0, -3.8, 6.4],
        [4.4, -3.0, 5.4],
        [-4.6, 4.0, 3.8],
        [4.4, 4.0, 4.0],
      ]) {
        b.box(tx, 0.65, tz, 1.6, 1.4, 1.6, 0x78350f);
        b.box(tx, 1.6, tz, 0.85, h, 0.85, 0x92400e);
        b.box(tx, 1.4 + h, tz, 3.4, 1.7, 3.4, 0x15803d);
        b.box(tx, 2.9 + h, tz, 2.2, 1.0, 2.2, 0x22c55e);
      }
      // Iconic glossy dark-plum Pygmy Hippopotamus wading out of the shady jungle stream!
      b.box(-0.6, 0.95, 1.0, 2.0, 1.1, 1.2, 0x334155);
      b.box(0.6, 1.1, 1.0, 0.8, 0.8, 0.85, 0x1e293b);
      b.box(1.1, 1.05, 1.0, 0.38, 0.38, 0.6, 0xec4899); // pink-tinted muzzle
      // Second smaller pygmy hippo calf on mossy bank
      b.box(-2.8, 0.95, -0.8, 1.3, 0.75, 0.8, 0x475569);
      return true;
    }

    case 'lrrobertsport': {
      // Robertsport World-Class Surf Point — legendary left-hand emerald barrel waves breaking beneath Cape Mount!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Lush forested Cape Mount headland jutting into the Atlantic
      b.box(-4.0, 0.65, -2.6, 4.8, 4.2, 6.0, 0x15803d);
      b.box(-4.2, 4.85, -2.8, 3.2, 1.8, 4.2, 0x16a34a);
      // Golden curving Fisherman's Point beach & surf shack
      b.box(1.6, 0.65, -3.4, 8.6, 0.5, 4.4, 0xfde68a);
      b.box(3.4, 1.15, -3.8, 2.2, 1.3, 1.8, 0x0ea5e9);
      b.box(3.4, 2.45, -3.8, 2.6, 0.6, 2.2, 0xb45309);
      // Iconic towering curling turquoise left-hand surf barrel wave!
      b.box(1.4, 0.65, 2.0, 8.8, 0.5, 4.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(1.4, 1.15, 2.4, 8.2, 1.3, 1.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.4 });
      b.box(1.4, 2.45, 1.8, 8.0, 0.65, 1.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      b.box(1.4, 2.9, 1.2, 8.0, 0.42, 0.85, 0xffffff); // curling white lip
      // Surfer carving right across the turquoise wave face on a yellow surfboard!
      b.box(0.8, 1.8, 0.9, 1.5, 0.16, 0.55, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      b.box(0.8, 2.0, 0.9, 0.42, 0.85, 0.38, 0xef4444);
      return true;
    }

    case 'lrprovidence': {
      // Providence Island Historic Landing — historic 1822 founding islet in Mesurado River with giant peace cotton tree & monument
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.26 });
      // Elongated green island sitting beneath the Gabriel Tucker Bridge span in Monrovia
      b.box(0, 0.65, 0, 9.2, 0.6, 5.8, 0x16a34a);
      b.box(0, 1.25, 0, 7.6, 0.25, 4.4, 0xd6d3d1); // heritage plaza
      // Iconic white concrete Liberation & Founding Landing Monument arch
      b.box(-1.8, 1.5, 0, 3.2, 0.6, 2.6, 0xe2e8f0);
      b.box(-2.8, 2.1, 0, 0.7, 3.6, 0.7, 0xf8fafc);
      b.box(-0.8, 2.1, 0, 0.7, 3.6, 0.7, 0xf8fafc);
      b.box(-1.8, 5.7, 0, 3.4, 0.75, 1.0, 0x1d4ed8);
      b.box(-1.8, 6.45, 0, 0.8, 0.8, 0.35, 0xf8fafc); // lone star emblem
      // Ancient historic Cotton Tree where the 1822 treaty was signed
      b.box(2.2, 1.5, -0.4, 1.3, 3.8, 1.3, 0x78350f);
      b.box(2.2, 5.3, -0.4, 4.0, 2.0, 3.6, 0x15803d);
      // Heritage amphitheater pavilion & Mesurado River crossing bridge span behind
      b.box(0, 2.8, -4.4, 12.6, 0.45, 1.4, 0x94a3b8);
      b.box(-4.2, 0.65, -4.4, 0.9, 2.2, 1.2, 0x64748b);
      b.box(4.2, 0.65, -4.4, 0.9, 2.2, 1.2, 0x64748b);
      return true;
    }

    case 'lrbluelake': {
      // Mount Nimba Blue Lake (Yekepa) — breathtaking electric-sapphire mineral crater lake ringed by rust-red iron terraces
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Dramatic stepped crimson-ironstone amphitheater surrounding the glowing electric-blue pit lake
      b.box(0, 0.65, -3.4, 12.2, 4.6, 4.2, 0x991b1b);
      b.box(0, 5.25, -3.8, 11.4, 1.2, 3.4, 0x16a34a);
      b.box(-4.8, 0.65, 0.4, 2.8, 3.4, 7.6, 0xb91c1c);
      b.box(4.8, 0.65, 0.4, 2.8, 3.2, 7.6, 0x9a3412);
      // Stepped iron-ore benches plunging into the surreal glowing cobalt-azure lake!
      b.box(0, 0.65, 1.4, 7.4, 0.45, 7.4, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 });
      b.box(0, 1.1, 1.4, 5.4, 0.15, 5.4, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.6 });
      // Misty cloud puffs drifting over the northern Nimba ridge
      b.box(-2.4, 6.8, -3.4, 3.8, 0.55, 1.8, 0xf8fafc, { opacity: 0.85 });
      b.box(2.6, 6.4, -3.2, 3.2, 0.5, 1.6, 0xf1f5f9, { opacity: 0.85 });
      return true;
    }

    case 'lrducor': {
      // Monrovia Ducor Hilltop Overlook — iconic curved modernist 1960s hilltop landmark gazing over the Atlantic Ocean
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Dramatic rocky Cape Mesurado promontory rising above the surf
      b.box(0, 0.65, -0.8, 10.6, 2.2, 8.2, 0x15803d);
      b.box(0, 2.85, -1.0, 8.8, 1.4, 6.4, 0x78716c);
      // Iconic modernist curved concrete mid-century Ducor Palace silhouette!
      b.box(0, 4.25, -1.2, 7.2, 4.8, 2.4, 0xf8fafc);
      b.box(-3.6, 4.25, -0.5, 2.2, 4.8, 2.2, 0xe2e8f0);
      b.box(3.6, 4.25, -0.5, 2.2, 4.8, 2.2, 0xe2e8f0);
      // Signature horizontal recessed mid-century balcony bands across every story
      for (let y = 5.0; y <= 8.2; y += 0.95) {
        b.box(0, y, 0.08, 7.0, 0.35, 0.2, 0x334155);
      }
      // Rooftop modernist terrace & turquoise clifftop swimming pool overlooking the Atlantic
      b.box(0, 9.05, -1.2, 7.6, 0.4, 2.8, 0xcbd5e1);
      b.box(0, 4.25, 1.6, 3.8, 0.25, 1.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      return true;
    }

    case 'lrkpatawee': {
      // Kpatawee Jungle Waterfalls — multi-tiered mossy rainforest cascades & natural emerald swim basins in Bong County
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Stepped verdant jungle ledges
      b.box(0, 0.65, -3.6, 12.2, 4.6, 3.8, 0x57534e);
      b.box(0, 5.25, -3.8, 12.4, 1.0, 3.6, 0x15803d);
      b.box(-4.2, 0.65, -0.4, 3.6, 3.0, 5.0, 0x166534);
      b.box(4.2, 0.65, -0.4, 3.6, 3.2, 5.0, 0x15803d);
      // Cascading twin whitewater ribbons stepping down mossy boulders
      b.box(-1.0, 2.8, -1.6, 2.6, 2.6, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      b.box(0.0, 2.2, -0.6, 4.4, 0.9, 1.6, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(0.4, 0.95, 0.3, 3.2, 1.5, 0.6, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.5 });
      // Crystal emerald plunge pool & bamboo viewing footbridge
      b.box(0, 0.65, 2.8, 8.4, 0.35, 4.8, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      b.box(0, 1.25, 3.8, 6.8, 0.25, 0.95, 0xb45309);
      return true;
    }

    case 'lrlakepiso': {
      // Lake Piso Coastal Lagoon — Liberia's largest glassy saltwater lagoon framed by forested Cape Mount & fishing canoes
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0369a1);
      // Broad mirror-calm turquoise-emerald lagoon waters
      b.box(0, 0.65, -0.6, 12.2, 0.25, 8.6, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.32 });
      // Narrow golden barrier sandspit separating Lake Piso from the Atlantic surf
      b.box(0, 0.65, 4.2, 12.4, 0.45, 2.2, 0xfde68a);
      // Forested emerald peninsula & mangrove islands bordering the lagoon
      b.box(-4.2, 0.65, -3.6, 4.2, 2.8, 3.8, 0x15803d);
      b.box(4.0, 0.65, -3.4, 4.4, 2.2, 3.6, 0x16a34a);
      // Dugout wooden fishing canoes with white triangular sails gliding on the calm lagoon
      b.box(-1.4, 0.9, 0.4, 2.4, 0.35, 0.75, 0x92400e);
      b.box(-1.4, 1.25, 0.4, 0.16, 2.2, 1.2, 0xf8fafc);
      b.box(2.2, 0.9, -0.8, 2.2, 0.35, 0.75, 0xd97706);
      b.box(2.2, 1.25, -0.8, 0.16, 1.9, 1.0, 0xfef08a);
      // Palms dotting the golden sandbar
      for (const px of [-3.6, 0.2, 3.8]) {
        b.box(px, 1.1, 4.2, 0.32, 2.4, 0.32, 0x78350f);
        b.box(px, 3.5, 4.2, 1.6, 0.55, 1.6, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // SIERRA LEONE (7)
    // ==========================================
    case 'slbunce': {
      // Freetown Cotton Tree & Bunce Island Fort — solemn 17th-century stone island fortress & sacred historic Ceiba kapok tree
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.25 });
      // Sierra Leone River estuary surrounding Bunce Island heritage headland
      b.box(0, 0.65, 0, 10.6, 0.55, 8.6, 0x15803d);
      b.box(0, 1.2, 0.2, 9.2, 0.3, 7.2, 0xd6d3d1);
      // Weathered stone bastions & arched curtain wall of Bunce Island Fort
      b.box(-2.2, 1.5, -1.2, 4.8, 2.6, 4.0, 0xa8a29e);
      b.box(-2.2, 1.5, 0.85, 1.6, 2.0, 0.35, 0x292524); // arched fort gateway
      b.box(-4.2, 1.5, -2.6, 1.6, 3.4, 1.6, 0x78716c); // watchtower bastion
      b.box(-3.6, 4.1, 0.6, 0.35, 0.35, 1.2, 0x1e293b); // historic cannon
      // Monumental symbolic Freetown Ceiba Cotton Tree towering over the heritage plaza!
      b.box(2.8, 1.5, 0.2, 2.4, 1.6, 2.4, 0x78350f); // massive buttress roots
      b.box(2.8, 2.8, 0.2, 1.4, 3.8, 1.4, 0x92400e);
      b.box(2.8, 6.4, 0.2, 4.8, 2.2, 4.4, 0x16a34a);
      b.box(2.8, 8.4, 0.2, 3.2, 1.2, 3.0, 0x22c55e);
      return true;
    }

    case 'slriverno2': {
      // River No. 2 Lagoon White Beach — dazzling sugar-white sandbar where an emerald mountain river meets the turquoise Atlantic!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.32 });
      // Dramatic emerald Western Area Peninsula mountain ridge rising right behind the beach
      b.box(-2.6, 0.65, -4.0, 7.4, 4.2, 3.4, 0x15803d);
      b.box(-3.0, 4.85, -4.2, 5.2, 1.8, 2.6, 0x16a34a);
      // Winding jade River No. 2 lagoon pouring out across sugar-white sand!
      b.box(3.4, 0.65, -2.4, 4.4, 0.35, 6.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      // Blindingly pure white powdery sand crescent
      b.box(-1.6, 0.65, 0.4, 8.8, 0.48, 5.2, 0xffffff);
      // Foaming turquoise Atlantic surf in front
      b.box(0, 0.65, 4.2, 12.6, 0.3, 3.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.38 });
      // Colorful painted community fishing boats & beachfront cabanas
      b.box(-3.4, 1.15, -0.8, 1.8, 1.1, 1.6, 0xfef3c7);
      b.box(-3.4, 2.25, -0.8, 2.2, 0.65, 2.0, 0xd97706);
      b.box(2.4, 1.0, 0.6, 2.2, 0.38, 0.8, 0x3b82f6);
      for (const px of [-4.8, -1.0]) {
        b.box(px, 1.15, -1.6, 0.35, 2.8, 0.35, 0x78350f);
        b.box(px, 3.95, -1.6, 1.9, 0.6, 1.9, 0x22c55e);
      }
      return true;
    }

    case 'sltacugama': {
      // Tacugama Chimpanzee Sanctuary — misty hillside rainforest eco-lodges & timber climbing sanctuary for western chimpanzees
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Terraced misty Freetown Peninsula forest slopes
      b.box(0, 0.65, -2.6, 12.0, 2.4, 5.8, 0x166534);
      b.box(0, 0.65, 2.4, 11.6, 1.0, 5.4, 0x15803d);
      // Timber eco-lodge observation deck & climbing towers for rescued chimpanzees
      b.box(-3.4, 3.05, -2.4, 3.0, 1.8, 2.4, 0xb45309);
      b.box(-3.4, 4.85, -2.4, 3.6, 0.8, 3.0, 0x92400e);
      // Wooden chimpanzee jungle-gym platform & climbing ropes
      b.box(1.4, 1.65, 1.6, 0.4, 3.2, 0.4, 0x78350f);
      b.box(3.8, 1.65, 1.6, 0.4, 3.2, 0.4, 0x78350f);
      b.box(2.6, 4.2, 1.6, 3.2, 0.35, 1.6, 0xd97706);
      // Playful Western Chimpanzees perched on the timber sanctuary deck!
      b.box(2.0, 4.55, 1.6, 0.75, 0.85, 0.65, 0x1e293b);
      b.box(3.2, 4.55, 1.6, 0.7, 0.8, 0.6, 0x0f172a);
      b.box(-0.6, 1.65, 2.6, 0.75, 0.85, 0.65, 0x1e293b);
      // Lush rainforest canopy encircling the sanctuary
      for (const [tx, ty, tz] of [
        [3.6, 3.0, -3.2],
        [0.4, 3.0, -3.8],
        [-4.6, 1.6, 2.4],
      ]) {
        b.box(tx, ty, tz, 0.6, 3.4, 0.6, 0x78350f);
        b.box(tx, ty + 3.2, tz, 2.8, 1.6, 2.8, 0x22c55e);
      }
      return true;
    }

    case 'sltiwai': {
      // Tiwai Island Rainforest Primates — jewel emerald island in the Moa River boasting 11 primate species & pygmy hippos!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Flowing emerald-blue Moa River encircling the oval sanctuary island
      b.box(0, 0.65, 0, 8.8, 0.55, 7.6, 0x15803d);
      b.box(0, 1.2, 0, 7.2, 0.45, 6.0, 0x166534);
      // Dense cathedral canopy alive with vibrant Diana monkeys & colobus primates
      for (const [tx, tz, h] of [
        [-2.4, -1.6, 4.6],
        [1.8, -1.8, 5.2],
        [-1.8, 1.6, 4.2],
        [2.2, 1.4, 4.4],
      ]) {
        b.box(tx, 1.6, tz, 0.65, h, 0.65, 0x78350f);
        b.box(tx, 1.6 + h, tz, 2.8, 1.6, 2.8, 0x22c55e);
      }
      // Diana monkey (white chest & chestnut back) perched in the upper canopy + pygmy hippo by the shore
      b.box(1.8, 6.8, -1.2, 0.55, 0.65, 0.5, 0x0f172a);
      b.box(1.8, 6.9, -0.95, 0.35, 0.35, 0.16, 0xf8fafc); // distinctive white Diana bib
      b.box(-3.6, 0.85, 2.8, 1.6, 0.85, 1.0, 0x334155); // wading pygmy hippo
      // Research dugout canoe moored at the river dock
      b.box(4.6, 0.9, 1.8, 2.2, 0.35, 0.8, 0xb45309);
      return true;
    }

    case 'slbanana': {
      // Banana Islands Coral Cove (Dublin & Ricketts) — lush twin volcanic islands, crystal coral cove & historic stone church
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.28 });
      // Crystal turquoise snorkeling cove
      b.box(0, 0.65, 0, 12.2, 0.22, 10.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.34 });
      // Lush forested twin volcanic hills linked by a stone causeway & golden beach
      b.box(-3.2, 0.85, -1.6, 5.4, 2.6, 5.2, 0x15803d);
      b.box(-3.2, 3.45, -1.8, 3.6, 1.6, 3.4, 0x16a34a);
      b.box(3.4, 0.85, -1.2, 4.8, 2.0, 4.6, 0x166534);
      b.box(0.2, 0.85, -1.2, 2.4, 0.45, 1.4, 0xfde68a); // linking sandy causeway
      // Historic 1881 St. Luke's stone church on Dublin Island
      b.box(-2.8, 1.2, 1.6, 2.0, 1.8, 1.6, 0xe7e5e4);
      b.box(-2.8, 3.0, 1.6, 2.2, 0.65, 1.8, 0xb91c1c);
      // Vibrant underwater coral reef bommies & wooden dive boat in the foreground cove
      b.box(-1.6, 0.88, 3.6, 1.4, 0.5, 1.2, 0xf43f5e, { emissive: 0xe11d48, emissiveIntensity: 0.35 });
      b.box(1.4, 0.88, 3.2, 1.4, 0.5, 1.2, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.35 });
      b.box(3.4, 0.9, 2.8, 2.2, 0.4, 0.9, 0xf8fafc);
      return true;
    }

    case 'sloutamba': {
      // Outamba-Kilimi River Hippos — tranquil woodland-savanna Little Scarcies River teeming with hippos & river canoes
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      // Broad glassy Little Scarcies River winding through golden savanna & gallery forest
      b.box(0, 0.65, 0.6, 12.6, 0.3, 5.2, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.3 });
      // Savanna hills & tall gallery rainforest trees along the northern shore
      b.box(0, 0.65, -3.8, 12.4, 1.6, 3.8, 0xca8a04);
      for (const [tx, tz] of [
        [-4.2, -3.2],
        [-0.8, -3.8],
        [3.6, -3.4],
      ]) {
        b.box(tx, 2.2, tz, 0.55, 2.8, 0.55, 0x78350f);
        b.box(tx, 5.0, tz, 2.4, 1.4, 2.4, 0x15803d);
      }
      // Pod of Common Hippopotamuses basking in the sunlit river shallows!
      b.box(-2.6, 0.85, 0.6, 2.2, 1.0, 1.3, 0x64748b);
      b.box(-1.3, 1.0, 0.6, 0.85, 0.8, 0.95, 0x475569);
      b.box(0.4, 0.85, 1.4, 1.8, 0.85, 1.1, 0x64748b);
      // Thatched riverside eco-hut & wooden dugout canoe for wildlife spotting
      b.box(4.2, 0.65, 4.2, 2.2, 1.2, 2.0, 0xd97706);
      b.box(4.2, 1.85, 4.2, 2.6, 0.8, 2.4, 0xb45309);
      b.box(2.8, 0.95, -0.4, 2.4, 0.35, 0.8, 0x92400e);
      return true;
    }

    case 'slbintumani': {
      // Mount Bintumani (Loma Mansa, 1,945 m) — West Africa's highest mountain peak crowning the Loma Mountains!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      // Stepped montane rainforest foothills rising to a dramatic sculpted granite table-dome summit
      b.box(0, 0.65, -0.4, 11.6, 1.8, 9.4, 0x166534);
      b.box(0, 2.45, -0.6, 9.4, 2.0, 7.6, 0x15803d);
      b.box(0, 4.45, -0.8, 7.2, 2.0, 5.8, 0x65a30d); // high-altitude savanna plateau
      b.box(0, 6.45, -1.0, 4.8, 2.2, 4.0, 0x78716c); // towering exposed granite summit crown
      b.box(0, 8.65, -1.0, 3.0, 1.2, 2.6, 0xa8a29e);
      // Summit stone cairn beacon at 1,945 m
      b.box(0, 9.85, -1.0, 0.85, 0.85, 0.85, 0xe2e8f0);
      // Silver mountain stream cascading off the plateau & swirling mist clouds
      b.box(1.4, 2.4, 2.8, 0.85, 4.2, 0.45, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.45 });
      b.box(-3.8, 6.8, 1.2, 3.4, 0.55, 1.8, 0xf8fafc, { opacity: 0.85 });
      b.box(3.8, 7.4, -1.8, 3.2, 0.5, 1.6, 0xf1f5f9, { opacity: 0.85 });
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
