import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 5 — Tanzania (+8), Namibia (+8), Madagascar (+8) & Ethiopia (+8) = 32 models
export function buildDeepStep5AfricaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇹🇿 TANZANIA (+8)
    // ==========================================
    case 'tz5lakenatron': {
      // Surreal crimson-red alkaline soda lake & glowing magenta brine flats
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xbe123c, { emissive: 0x9f1239, emissiveIntensity: 0.22 });
      b.box(-1.5, 0.52, 1.4, 9.2, 0.12, 7.6, 0xe11d48); // deeper crimson algae sheen
      b.box(2.4, 0.54, 2.5, 5.2, 0.1, 4.4, 0xf43f5e); // coral-pink shallow brine pan
      // Polygonal white-pink crystallized natron salt-crust ridges
      const crustPatches: [number, number, number, number][] = [
        [-4.2, 3.6, 2.4, 1.4], [-1.0, 4.2, 2.8, 1.2], [2.6, 3.8, 2.6, 1.5],
        [-3.6, 0.6, 2.2, 1.3], [0.8, 1.2, 2.4, 1.1], [4.4, 1.6, 1.8, 2.2],
        [-5.0, -1.6, 1.8, 2.0], [4.8, -1.2, 1.8, 1.8],
      ];
      for (const [cx, cz, cw, cd] of crustPatches) {
        b.box(cx, 0.58, cz, cw, 0.14, cd, 0xfce7f3);
        b.box(cx, 0.72, cz, cw * 0.68, 0.08, cd * 0.68, 0xffffff);
      }
      // Sacred Maasai volcano Ol Doinyo Lengai rising majestically behind the crimson flats
      b.box(0.8, 0.55, -3.5, 8.6, 1.1, 4.6, 0x57534e);
      b.box(0.8, 1.65, -3.5, 6.8, 1.3, 3.9, 0x44403c);
      b.box(0.8, 2.95, -3.5, 5.0, 1.4, 3.2, 0x57534e);
      b.box(0.8, 4.35, -3.5, 3.4, 1.3, 2.5, 0x78716c);
      b.box(0.8, 5.65, -3.5, 2.0, 0.9, 1.7, 0xd6d3d1); // chalk-white weathered natrocarbonatite ash!
      b.box(0.8, 6.55, -3.5, 1.1, 0.35, 1.0, 0x1c1917); // dark summit crater vent
      b.box(0.8, 6.9, -3.5, 0.7, 0.55, 0.7, 0xf5f5f4, { opacity: 0.55 }); // faint volcanic steam plume
      // Flock of bright pink lesser flamingos standing on slender legs & mud nest cones
      const flamingos: [number, number][] = [
        [-4.2, 3.4], [-3.1, 4.1], [-1.8, 3.2], [-0.4, 4.0],
        [0.9, 3.4], [2.2, 4.2], [3.5, 3.3], [-2.5, 1.5], [0.4, 1.8], [3.2, 1.4],
      ];
      for (const [fx, fz] of flamingos) {
        b.box(fx, 0.65, fz, 0.32, 0.25, 0.32, 0x9f1239); // tiny mud nest cone
        b.box(fx, 0.9, fz, 0.12, 0.55, 0.12, 0xfda4af); // slender legs
        b.box(fx, 1.45, fz, 0.38, 0.28, 0.28, 0xf472b6); // pink body
        b.box(fx + 0.16, 1.73, fz, 0.14, 0.36, 0.14, 0xf9a8d4); // curved neck & head
      }
      return true;
    }

    case 'tz5pembaunderwaterroom': {
      // Deep translucent Indian Ocean coral blue-hole cross-section
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x0c4a6e); // ocean floor sandy coral bed
      // Vibrant multi-colored Pemba reef coral gardens on seabed
      const corals: [number, number, number, number][] = [
        [-4.6, 2.8, 1.3, 0xf43f5e], [-3.4, -2.5, 1.2, 0xf59e0b], [4.2, 2.6, 1.4, 0xa855f7],
        [3.8, -2.8, 1.2, 0xec4899], [-4.8, -0.5, 1.0, 0x10b981], [4.8, 0.2, 1.1, 0xfb923c],
        [-2.2, 4.2, 1.0, 0x38bdf8], [2.2, 4.0, 1.1, 0xfacc15],
      ];
      for (const [cx, cz, ch, col] of corals) {
        b.box(cx, 0.7, cz, 1.3, ch * 0.65, 1.2, col);
        b.box(cx + 0.2, 0.7 + ch * 0.65, cz - 0.15, 0.75, ch * 0.45, 0.75, col);
      }
      // Translucent turquoise water volume showing submerged underwater bedroom!
      b.box(0, 0.7, 0, 12.6, 3.2, 11.4, 0x06b6d4, { opacity: 0.32 });
      b.box(0, 3.85, 0, 12.8, 0.22, 11.6, 0x22d3ee, { opacity: 0.58 }); // shimmering turquoise ocean surface
      // Submerged 4 m Underwater Glass Bedroom with warm golden interior glow!
      b.box(0, 1.25, 0, 3.6, 0.28, 3.6, 0x334155); // weighted steel marine hull base
      b.box(0, 1.53, 0, 3.2, 1.9, 3.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55, opacity: 0.72 }); // glowing glass chamber
      b.corners(1.6, 1.53, 0.28, 1.9, 0.28, 0x1e293b); // dark steel corner mullions
      b.box(0, 1.65, -0.3, 1.7, 0.48, 1.4, 0xf8fafc); // crisp white submerged double bed!
      b.box(0, 3.43, 0, 3.6, 0.42, 3.6, 0x475569); // watertight upper collar
      // Central timber ladder shaft connecting underwater suite to floating deck
      b.box(0, 3.85, 0, 1.4, 1.3, 1.4, 0x92400e);
      // Floating Hardwood Marine Pavilion Deck at sea level
      b.box(0, 4.05, 0, 5.4, 0.35, 5.2, 0xb45309); // floating hardwood pontoon deck
      b.box(0, 4.4, 0, 3.6, 1.55, 3.4, 0x78350f); // cozy timber sea-level lounge walls
      b.box(0, 4.65, 1.72, 2.2, 0.95, 0.12, 0xfef3c7, { emissive: 0xfbbf24, emissiveIntensity: 0.35 });
      // Upper rooftop stargazing & sunbathing deck with wooden railing & mattress
      b.box(0, 5.95, 0, 4.4, 0.3, 4.2, 0xd97706);
      b.box(0, 6.25, -0.2, 2.0, 0.28, 1.5, 0xfefce8); // white stargazing daybed
      b.corners(1.9, 6.25, 0.18, 0.6, 0.18, 0x78350f);
      // Gliding tropical reef fish around the glass bedroom
      b.box(-2.9, 2.3, 2.1, 0.6, 0.28, 0.22, 0xfacc15);
      b.box(3.1, 2.0, -1.6, 0.65, 0.3, 0.22, 0xfb923c);
      b.box(-2.4, 2.7, -2.5, 0.55, 0.25, 0.2, 0x38bdf8);
      return true;
    }

    case 'tz5mafiaislandreef': {
      // Deep Indian Ocean channel transitioning to electric turquoise atoll lagoon
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(1.5, 0.52, -0.8, 9.2, 0.12, 8.8, 0x06b6d4, { opacity: 0.78 });
      b.box(2.6, 0.58, -1.4, 6.2, 0.12, 6.0, 0x22d3ee, { opacity: 0.85 });
      // Sugar-white tidal coral sandbank & palm-crowned Mafia islet
      b.box(3.0, 0.65, -1.8, 4.4, 0.45, 3.8, 0xfef3c7);
      b.box(3.2, 1.1, -2.0, 3.0, 0.38, 2.6, 0xfde68a);
      b.box(3.2, 1.48, -2.0, 2.2, 0.28, 1.9, 0x16a34a); // coastal tropical foliage
      // Leaning coconut palms on the coral cay
      const palms: [number, number, number][] = [[2.6, -2.3, 2.8], [3.9, -1.7, 2.3]];
      for (const [px, pz, ph] of palms) {
        b.box(px, 1.65, pz, 0.34, ph, 0.34, 0x92400e);
        b.box(px, 1.65 + ph, pz, 2.1, 0.3, 0.55, 0x15803d);
        b.box(px, 1.65 + ph, pz, 0.55, 0.3, 2.1, 0x16a34a);
        b.box(px, 1.85 + ph, pz, 1.2, 0.32, 1.2, 0x22c55e);
      }
      // Ring of colorful coral heads surrounding the atoll
      const reefHeads: [number, number, number][] = [
        [0.4, -3.6, 0xf43f5e], [4.8, 0.8, 0xf59e0b], [1.6, 1.5, 0xa855f7],
        [5.2, -3.5, 0xec4899], [-0.4, -1.2, 0x10b981], [3.6, 2.2, 0xfb923c],
      ];
      for (const [rx, rz, col] of reefHeads) {
        b.box(rx, 0.6, rz, 1.1, 0.55, 1.0, col);
      }
      // Iconic giant star-spotted Whale Shark gliding through the deep turquoise channel!
      b.box(-2.4, 0.72, 2.2, 4.6, 0.78, 1.55, 0x334155); // massive slate-blue torpedo body
      b.box(-4.8, 0.8, 2.2, 1.1, 0.58, 1.75, 0x475569); // broad flat filter-feeding head
      b.box(-2.2, 0.76, 3.45, 1.1, 0.22, 1.4, 0x334155); // sweeping left pectoral fin
      b.box(-2.2, 0.76, 0.95, 1.1, 0.22, 1.4, 0x334155); // sweeping right pectoral fin
      b.box(-1.6, 1.5, 2.2, 0.85, 0.65, 0.24, 0x1e293b); // tall dorsal fin
      b.box(0.4, 0.85, 2.2, 1.3, 1.25, 0.28, 0x1e293b); // sweeping crescent tail fin
      // Iconic white checkerboard spots across the whale shark’s back!
      for (let sx = -4.0; sx <= -0.6; sx += 0.65) {
        b.box(sx, 1.52, 1.85, 0.22, 0.08, 0.22, 0xf8fafc);
        b.box(sx + 0.28, 1.52, 2.52, 0.22, 0.08, 0.22, 0xe0f2fe);
      }
      // Traditional white-sailed Swahili dhow sailing in the distance
      b.box(-3.6, 0.62, -3.4, 2.0, 0.38, 0.72, 0x78350f);
      b.box(-3.6, 1.0, -3.4, 0.14, 2.2, 0.14, 0x92400e);
      b.box(-3.4, 1.45, -3.4, 1.55, 1.55, 0.12, 0xfefce8);
      return true;
    }

    case 'tz5kilwakisiwanimosque': {
      // Coastal coral-limestone island bluff overlooking turquoise Kilwa channel
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Indian Ocean channel
      b.box(0, 0.55, -0.6, 11.8, 0.85, 9.4, 0xd6d3d1); // coral-limestone island shelf
      b.box(0, 1.4, -0.6, 11.2, 0.28, 8.8, 0x65a30d); // tropical island grass
      // Great Mosque of Kilwa Kisiwani — medieval coral-rag walls & pointed Swahili arches
      const coralStone = 0xe7e5e4;
      const weatheredCoral = 0xd6d3d1;
      const darkCoral = 0xa8a29e;
      b.box(0, 1.68, -0.5, 8.6, 0.45, 7.0, weatheredCoral); // raised prayer hall plinth
      // Outer perimeter arcaded walls
      b.box(0, 2.13, -3.8, 8.2, 2.3, 0.55, coralStone); // north qibla wall
      b.box(-4.0, 2.13, -0.5, 0.55, 2.1, 6.4, weatheredCoral);
      b.box(4.0, 2.13, -0.5, 0.55, 2.1, 6.4, weatheredCoral);
      // Carved semi-circular coral-stone Mihrab niche on north wall
      b.box(0, 2.13, -4.15, 1.6, 2.6, 0.8, coralStone);
      b.box(0, 4.73, -4.05, 1.2, 0.65, 0.7, darkCoral);
      // Monolithic octagonal coral-stone pillars inside the hypostyle hall
      for (const px of [-2.4, -0.8, 0.8, 2.4]) {
        for (const pz of [-2.2, -0.4, 1.4]) {
          b.box(px, 2.13, pz, 0.42, 2.15, 0.42, darkCoral);
        }
      }
      // Roof deck supporting the famous rows of hemispherical vaulted coral-stone domes!
      b.box(0, 4.28, -0.7, 7.6, 0.42, 5.4, weatheredCoral);
      for (const dx of [-2.4, -0.8, 0.8, 2.4]) {
        for (const dz of [-2.1, -0.5, 1.1]) {
          b.box(dx, 4.7, dz, 1.25, 0.55, 1.25, coralStone);
          b.box(dx, 5.25, dz, 0.85, 0.42, 0.85, 0xf5f5f4);
        }
      }
      // Iconic Great Fluted Cupola (Sultan’s domed southern chamber)
      b.box(2.5, 4.7, 1.8, 2.2, 0.85, 2.2, coralStone);
      b.box(2.5, 5.55, 1.8, 1.65, 0.75, 1.65, 0xf5f5f4);
      b.box(2.5, 6.3, 1.8, 0.9, 0.45, 0.9, weatheredCoral);
      // Coastal palm & ancient gnarled island baobab tree flanking the ruins
      b.box(-4.8, 1.68, 2.8, 0.95, 2.2, 0.95, 0x78716c);
      b.box(-4.8, 3.88, 2.8, 2.2, 0.85, 2.0, 0x4d7c0f);
      return true;
    }

    case 'tz5ruahabaobabriver': {
      // Golden dry-season savannah banks divided by the sandy Great Ruaha River
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd97706); // warm golden ochre savannah earth
      b.box(-3.8, 0.6, -1.2, 5.4, 0.75, 9.2, 0xca8a04); // western dry bush ridge
      b.box(4.2, 0.6, 0.5, 4.6, 0.65, 9.8, 0xb45309); // eastern sandy bank
      // Winding Great Ruaha Riverbed with gleaming dry sandbars and blue water pools
      b.box(0.2, 0.45, 0, 3.4, 0.25, 11.8, 0xfde68a); // pale river sand
      b.box(0.0, 0.56, -2.5, 2.1, 0.16, 5.6, 0x0284c7);
      b.box(0.6, 0.56, 2.8, 2.0, 0.16, 5.4, 0x0ea5e9);
      // Granite kopje boulder outcrop overlooking the river
      b.box(3.8, 1.25, -3.2, 3.4, 1.5, 2.8, 0x78716c);
      b.box(4.0, 2.75, -3.4, 2.0, 1.0, 1.8, 0xa8a29e);
      // Monumental thousand-year-old Ruaha Baobabs with huge silvery-grey bottle trunks!
      const baobabs: [number, number, number, number][] = [
        [-3.6, -2.0, 3.8, 1.85],
        [-4.2, 2.6, 3.2, 1.55],
        [4.5, 2.4, 3.4, 1.6],
      ];
      for (const [bx, bz, bh, bw] of baobabs) {
        b.box(bx, 1.25, bz, bw, bh * 0.55, bw, 0x9ca3af); // massive silvery bulbous trunk
        b.box(bx, 1.25 + bh * 0.55, bz, bw * 0.76, bh * 0.45, bw * 0.76, 0x78716c);
        // Sculptural root-like upswept branches & sparse olive foliage
        b.box(bx - 0.85, 1.25 + bh, bz, 1.4, 0.42, 0.45, 0x78716c);
        b.box(bx + 0.85, 1.25 + bh, bz, 1.4, 0.42, 0.45, 0x78716c);
        b.box(bx, 1.25 + bh, bz + 0.8, 0.45, 0.42, 1.3, 0x78716c);
        b.box(bx, 1.6 + bh, bz, bw * 2.1, 0.58, bw * 1.9, 0x4d7c0f);
      }
      // Flat-topped umbrella acacia beside the riverbank
      b.box(-1.9, 1.25, -4.1, 0.32, 2.1, 0.32, 0x78350f);
      b.box(-1.9, 3.35, -4.1, 2.8, 0.42, 2.4, 0x65a30d);
      // Pride of golden Ruaha lions resting on the sandy bank & kopje
      const lions: [number, number, boolean][] = [
        [2.6, 1.6, true], [2.1, 2.9, false], [3.5, 3.7, false], [4.0, -3.4, true],
      ];
      for (const [lx, lz, isMale] of lions) {
        const baseY = lz < 0 ? 3.75 : 1.25;
        b.box(lx, baseY, lz, 0.95, 0.52, 0.48, 0xf59e0b);
        b.box(lx - 0.45, baseY + 0.22, lz, 0.42, 0.45, 0.45, isMale ? 0x78350f : 0xd97706); // dark mane for male!
      }
      return true;
    }

    case 'tz5mountmerucrater': {
      // Lush Arusha National Park montane cedar & rainforest foothills
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, 0, 11.4, 0.9, 10.2, 0x166534);
      // Giant horseshoe-shaped breached stratovolcano walls (open to the east +X!)
      // Western towering summit arc (Socialist Peak 4,562 m)
      b.box(-3.4, 1.55, 0, 3.2, 2.6, 8.0, 0x475569);
      b.box(-3.6, 4.15, 0, 2.4, 2.2, 6.2, 0x334155);
      b.box(-3.8, 6.35, -0.4, 1.7, 1.7, 3.6, 0x1e293b);
      b.box(-3.8, 8.05, -0.4, 1.1, 0.7, 2.0, 0xf8fafc); // frosted alpine knife-edge summit!
      // Northern crater horseshoe arm sweeping east
      b.box(0.2, 1.55, -3.5, 6.6, 2.4, 2.4, 0x475569);
      b.box(-0.2, 3.95, -3.5, 5.0, 1.9, 1.7, 0x334155);
      b.box(-0.8, 5.85, -3.5, 3.2, 1.1, 1.2, 0x64748b);
      // Southern crater horseshoe arm sweeping east
      b.box(0.2, 1.55, 3.5, 6.6, 2.4, 2.4, 0x475569);
      b.box(-0.2, 3.95, 3.5, 5.0, 1.8, 1.7, 0x334155);
      b.box(-0.8, 5.75, 3.5, 3.0, 1.0, 1.2, 0x64748b);
      // Dark breached caldera floor & iconic Inner Ash Cone rising in the center!
      b.box(1.0, 1.55, 0, 5.6, 0.45, 4.6, 0x292524);
      b.box(1.0, 2.0, 0, 3.2, 1.1, 3.0, 0x1c1917);
      b.box(1.0, 3.1, 0, 2.1, 1.1, 2.0, 0x292524);
      b.box(1.0, 4.2, 0, 1.1, 0.75, 1.1, 0x44403c);
      // Momella emerald crater lakes & giraffes in the eastern foothills
      b.box(4.8, 0.7, -2.8, 1.9, 0.14, 1.8, 0x14b8a6);
      b.box(4.9, 0.7, 2.6, 1.6, 0.14, 1.7, 0x0d9488);
      // Mist clouds drifting through the horseshoe breach
      b.box(2.4, 5.4, -0.8, 2.8, 0.4, 1.6, 0xf8fafc, { opacity: 0.6 });
      return true;
    }

    case 'tz5mahalechimpanzees': {
      // Crystal-clear sapphire Lake Tanganyika meeting dazzling white-sand beach
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 2.2, 12.6, 0.1, 6.2, 0x38bdf8, { opacity: 0.7 });
      b.box(0, 0.6, 0.8, 12.4, 0.42, 2.4, 0xfef3c7); // powdery white Lake Tanganyika shore
      // Steep jungle-draped Mahale Mountains rising directly behind the beach (Mount Nkungwe)
      b.box(-2.4, 0.6, -2.8, 7.6, 2.4, 5.4, 0x166534);
      b.box(-2.8, 3.0, -3.2, 5.4, 2.2, 4.0, 0x15803d);
      b.box(-3.0, 5.2, -3.5, 3.2, 1.8, 2.6, 0x14532d);
      b.box(3.4, 0.6, -2.5, 5.6, 2.1, 4.8, 0x15803d);
      b.box(3.6, 2.7, -3.0, 3.8, 1.7, 3.4, 0x166534);
      // Giant vine-draped jungle canopy trees along the forest edge
      const trees: [number, number, number][] = [
        [-4.2, -0.2, 3.2], [-1.4, -0.4, 3.5], [1.6, -0.3, 3.1], [4.2, -0.1, 2.9],
      ];
      for (const [tx, tz, th] of trees) {
        b.box(tx, 1.0, tz, 0.48, th, 0.48, 0x78350f);
        b.box(tx, 1.0 + th, tz, 2.5, 1.15, 2.2, 0x16a34a);
        b.box(tx, 2.0 + th, tz, 1.7, 0.65, 1.5, 0x22c55e);
      }
      // Family troop of wild black Mahale chimpanzees foraging along the trail & branches
      const chimps: [number, number, number][] = [
        [-2.2, 1.02, 0.5], [-0.8, 1.02, 0.9], [0.5, 1.02, 0.4], [-1.3, 3.8, -0.1],
      ];
      for (const [cx, cy, cz] of chimps) {
        b.box(cx, cy, cz, 0.48, 0.58, 0.42, 0x1c1917); // dark fur body
        b.box(cx, cy + 0.58, cz, 0.34, 0.34, 0.34, 0x292524); // head
        b.box(cx, cy + 0.62, cz + 0.14, 0.24, 0.2, 0.1, 0xd6d3d1); // pale face
      }
      // Traditional wooden Lake Tanganyika dhow anchored off the white-sand cove
      b.box(2.8, 0.62, 3.6, 2.8, 0.48, 1.0, 0x92400e);
      b.box(2.8, 1.1, 3.6, 0.14, 2.4, 0.14, 0x78350f);
      b.box(3.1, 1.55, 3.6, 1.6, 1.6, 0.14, 0xfefce8);
      // Floating misty cloud band clinging to Mount Nkungwe
      b.box(-2.4, 5.7, -2.4, 4.4, 0.4, 1.5, 0xf8fafc, { opacity: 0.65 });
      return true;
    }

    case 'tz5materuniwaterfall': {
      // Emerald Kilimanjaro foothill gorge & glacial plunge pool
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(-0.6, 0.55, 2.2, 6.2, 0.22, 5.2, 0x0891b2); // emerald-turquoise plunge pool
      b.box(-0.6, 0.68, 1.2, 3.2, 0.18, 2.4, 0xe0f2fe, { opacity: 0.85 }); // foaming mist base
      // Sheer 70 m dark basalt volcanic amphitheater cliff draped in bright moss
      b.box(-1.2, 0.65, -3.2, 9.6, 6.8, 3.8, 0x334155);
      b.box(-4.8, 0.65, -0.4, 2.8, 5.4, 5.6, 0x475569);
      b.box(-1.2, 7.45, -3.2, 9.8, 0.55, 4.0, 0x16a34a); // lush jungle lip atop the cliff
      // Vertical moss curtains clinging to basalt walls
      b.box(-3.6, 2.2, -1.25, 1.6, 4.6, 0.28, 0x22c55e);
      b.box(1.5, 2.4, -1.25, 1.9, 4.4, 0.28, 0x16a34a);
      // THE thundering 70 m white silver waterfall ribbon pouring down the cliff!
      b.box(-0.8, 0.75, -1.2, 1.55, 6.75, 0.52, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      b.box(-0.8, 0.8, -0.95, 1.05, 6.6, 0.28, 0xffffff);
      // Rising spray cloud & rainbow hint at the plunge basin
      b.box(-0.8, 0.9, 0.2, 2.6, 0.85, 1.5, 0xf0f9ff, { opacity: 0.6 });
      // Chagga Highland Coffee Village terrace on the eastern slope
      b.box(4.2, 0.65, 1.6, 4.2, 1.6, 6.8, 0x166534);
      b.box(4.4, 2.25, 1.8, 3.4, 1.1, 5.2, 0x15803d);
      // Conical thatched Chagga village hut & coffee-drying rack
      b.box(4.4, 3.35, 1.2, 1.8, 1.15, 1.8, 0xb45309);
      b.box(4.4, 4.5, 1.2, 2.2, 0.55, 2.2, 0xd97706);
      b.box(4.4, 5.05, 1.2, 1.3, 0.55, 1.3, 0xb45309);
      b.box(4.4, 5.6, 1.2, 0.55, 0.4, 0.55, 0x92400e);
      // Arabica coffee bushes speckled with bright crimson coffee cherries & broad banana leaves
      const bushes: [number, number][] = [[3.4, 3.6], [4.8, 3.8], [3.6, -0.2]];
      for (const [cx, cz] of bushes) {
        b.box(cx, 3.35, cz, 0.95, 0.85, 0.95, 0x15803d);
        b.box(cx + 0.2, 3.7, cz + 0.3, 0.22, 0.22, 0.22, 0xdc2626);
        b.box(cx - 0.22, 3.9, cz - 0.15, 0.22, 0.22, 0.22, 0xef4444);
      }
      return true;
    }

    // ==========================================
    // 🇳🇦 NAMIBIA (+8)
    // ==========================================
    case 'na5sandwichharbour': {
      // Cold deep-blue South Atlantic Ocean on the west (-X) with rolling white surf lines
      b.box(-3.6, 0, 0, 5.8, 0.55, 11.8, 0x0369a1);
      b.box(-1.5, 0.52, 0, 1.8, 0.14, 11.8, 0x0ea5e9);
      // Foaming Atlantic wave crests crashing right against the dune foot
      b.box(-0.7, 0.58, -2.5, 0.85, 0.18, 5.5, 0xf8fafc);
      b.box(-0.9, 0.58, 3.2, 0.9, 0.2, 4.8, 0xe0f2fe);
      b.box(-2.4, 0.56, 0.5, 0.55, 0.14, 9.6, 0xf0f9ff, { opacity: 0.78 });
      // Narrow wet tide-ruled beach strip
      b.box(0.0, 0.55, 0, 1.4, 0.18, 11.8, 0xd97706);
      // Colossal 100 m Apricot & Burnt-Orange Namib Sand Dunes plunging straight into the sea!
      // Stepped wind-sculpted S-curve dune ridge with sunlit apricot face & shaded terracotta leeward face
      for (let i = 0; i < 8; i++) {
        const y = 0.65 + i * 0.68;
        const xShift = 0.85 + i * 0.56;
        const w = 5.4 - i * 0.45;
        b.box(xShift, y, -1.6 + Math.sin(i * 0.55) * 1.1, w, 0.72, 9.6 - i * 0.35, i % 2 === 0 ? 0xf97316 : 0xea580c);
      }
      // Razor-sharp wind-carved dune crest glowing golden-apricot
      b.box(4.6, 6.1, -1.4, 1.1, 0.65, 6.8, 0xfb923c);
      b.box(4.9, 6.75, -2.0, 0.65, 0.45, 4.2, 0xfdba74);
      // Secondary sweeping southern dune spur
      b.box(3.4, 0.65, 3.8, 4.8, 2.2, 3.6, 0xea580c);
      b.box(4.2, 2.85, 3.8, 3.2, 1.6, 2.6, 0xf97316);
      // Tiny desert 4x4 safari expedition vehicle driving along the narrow wet sand corridor
      b.box(-0.05, 0.73, 2.2, 0.62, 0.45, 1.15, 0xf8fafc);
      b.box(-0.05, 1.18, 2.15, 0.52, 0.25, 0.65, 0x38bdf8);
      return true;
    }

    case 'na5twyfelfontein': {
      // Sun-baked ochre Damaraland desert floor & dry spring valley
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706);
      b.box(0, 0.65, 0, 12.2, 0.35, 11.0, 0xb45309);
      // Dramatic burnt-red Etjo sandstone talus slabs & stepped amphitheater ridge
      b.box(-2.8, 1.0, -3.2, 6.4, 2.8, 4.2, 0x9a3412);
      b.box(-2.4, 3.8, -3.5, 4.8, 1.9, 3.0, 0xc2410c);
      b.box(3.4, 1.0, -2.6, 4.8, 2.2, 4.4, 0xb45309);
      b.box(3.8, 3.2, -2.8, 3.2, 1.4, 2.8, 0x9a3412);
      // Iconic foreground tilted flat sandstone slabs etched with San petroglyphs!
      // Main Lion Man & Giraffe Engraving Slab
      b.box(-1.2, 1.0, 1.4, 4.4, 2.3, 2.2, 0x7c2d12);
      b.box(-1.2, 3.3, 1.4, 3.8, 0.45, 1.9, 0x9a3412);
      // Pale pecked rock-art giraffe & rhino motifs recessed in the dark desert patina!
      b.box(-2.3, 1.8, 2.52, 0.32, 1.25, 0.1, 0xfde68a); // giraffe neck & legs
      b.box(-2.0, 1.95, 2.52, 0.65, 0.42, 0.1, 0xfde68a); // giraffe body
      b.box(-0.5, 1.75, 2.52, 0.95, 0.55, 0.1, 0xfef3c7); // carved black rhino silhouette
      b.box(0.05, 2.05, 2.52, 0.25, 0.35, 0.1, 0xfef3c7); // rhino horn
      // Secondary concentric waterhole-map petroglyph boulder
      b.box(3.2, 1.0, 2.0, 2.8, 1.85, 2.2, 0x9a3412);
      b.box(3.2, 1.75, 3.12, 0.95, 0.95, 0.1, 0xfde68a);
      b.box(3.2, 1.95, 3.16, 0.45, 0.45, 0.1, 0x7c2d12);
      // Elevated wooden UNESCO visitor viewing walkway & desert mopane shrubs
      b.box(0.4, 1.0, 4.5, 6.8, 0.24, 1.1, 0x78350f);
      b.box(-4.6, 1.0, 2.8, 1.3, 0.95, 1.2, 0x4d7c0f);
      b.box(5.0, 1.0, 3.6, 1.1, 0.8, 1.0, 0x65a30d);
      return true;
    }

    case 'na5capecrossseals': {
      // Cold misty Benguela Atlantic surf & foaming Skeleton Coast headland
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x075985);
      b.box(-3.6, 0.52, 0.8, 4.6, 0.16, 9.6, 0xe0f2fe, { opacity: 0.72 }); // Atlantic surf foam
      // Dark wet volcanic basalt rocky headland & coarse coastal sand beach
      b.box(1.2, 0.55, 0, 9.6, 0.75, 10.6, 0xd6d3d1);
      b.box(2.6, 1.3, -1.6, 6.8, 0.85, 6.8, 0x57534e); // basalt rock shelf
      b.box(-1.2, 0.55, -0.4, 3.6, 0.65, 8.2, 0x44403c); // surf-splashed dark seal rocks
      // Historic 1486 Diogo Cão Stone Padrão Cross monument on raised plinth
      b.box(4.2, 2.15, -3.2, 2.0, 0.85, 2.0, 0xa8a29e);
      b.box(4.2, 3.0, -3.2, 0.55, 3.2, 0.55, 0xe7e5e4); // tall limestone shaft
      b.box(4.2, 5.2, -3.2, 1.85, 0.48, 0.52, 0xf5f5f4); // cross arms!
      // Wooden viewing walkway separating visitors from the roaring rookery
      b.box(3.8, 1.35, 3.0, 4.2, 0.25, 1.1, 0x92400e);
      b.box(1.8, 1.6, 3.0, 0.18, 0.75, 1.1, 0x78350f);
      // Dense colony of basking dark-brown & silver-grey Cape fur seals!
      const seals: [number, number, number][] = [
        [-1.8, 1.2, 1.8], [-0.9, 1.2, 0.4], [-1.5, 1.2, -1.2], [-0.4, 1.2, -2.6],
        [0.4, 1.3, 2.8], [0.8, 1.3, 1.2], [1.4, 2.15, -0.4], [0.6, 2.15, -1.8],
        [2.2, 2.15, 0.8], [3.2, 2.15, -0.8], [-1.2, 1.2, 3.4], [1.6, 1.3, 4.0],
      ];
      for (let i = 0; i < seals.length; i++) {
        const [sx, sy, sz] = seals[i];
        const col = i % 3 === 0 ? 0x292524 : i % 3 === 1 ? 0x44403c : 0x57534e;
        b.box(sx, sy, sz, 0.85, 0.36, 0.42, col);
        b.box(sx - 0.32, sy + 0.36, sz, 0.28, 0.34, 0.28, col); // upright barking head
      }
      // Subtle coastal Skeleton Coast mist floating along the horizon
      b.box(-3.5, 2.8, -3.8, 5.2, 0.45, 2.0, 0xf1f5f9, { opacity: 0.48 });
      return true;
    }

    case 'na5quivertreeforest': {
      // Warm reddish-ochre Karas semi-desert gravel plain
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xb45309);
      b.box(0, 0.65, 0, 12.2, 0.28, 11.0, 0xd97706);
      // Iconic Giant’s Playground: gravity-defying stacks of jet-black dolerite boulders!
      const stacks: [number, number, number][] = [
        [3.6, -2.4, 3], [4.5, 1.6, 2], [-4.2, -3.2, 3], [0.8, -3.8, 2], [-3.8, 3.2, 2],
      ];
      for (const [sx, sz, tiers] of stacks) {
        for (let t = 0; t < tiers; t++) {
          const w = 2.2 - t * 0.38;
          b.box(sx + (t % 2 === 0 ? 0 : 0.18), 0.93 + t * 1.05, sz, w, 1.02, w * 0.9, t % 2 === 0 ? 0x292524 : 0x44403c);
        }
      }
      // Sculptural prehistoric Quiver Trees (Aloidendron dichotomum) with golden trunks & forked crowns!
      const quivers: [number, number, number][] = [
        [-1.6, -0.4, 3.2], [1.8, 1.4, 2.8], [-3.4, 0.8, 2.5], [1.4, -1.6, 2.6], [-0.4, 3.2, 2.3],
      ];
      for (const [qx, qz, qh] of quivers) {
        // Thick tapered golden-ochre fibrous trunk
        b.box(qx, 0.93, qz, 0.72, qh * 0.55, 0.72, 0xd6b588);
        b.box(qx, 0.93 + qh * 0.55, qz, 0.52, qh * 0.35, 0.52, 0xe7d4b5);
        // Dichotomous Y-forking branches
        const forkY = 0.93 + qh * 0.85;
        b.box(qx - 0.55, forkY, qz, 0.34, 0.9, 0.34, 0xe7d4b5);
        b.box(qx + 0.55, forkY, qz, 0.34, 0.9, 0.34, 0xe7d4b5);
        b.box(qx, forkY, qz + 0.55, 0.34, 0.85, 0.34, 0xe7d4b5);
        b.box(qx, forkY, qz - 0.55, 0.34, 0.85, 0.34, 0xe7d4b5);
        // Spiky blue-green aloe rosettes topped with bright canary-yellow winter blossoms!
        b.box(qx - 0.65, forkY + 0.85, qz, 0.9, 0.65, 0.9, 0x4d7c0f);
        b.box(qx + 0.65, forkY + 0.85, qz, 0.9, 0.65, 0.9, 0x3f6212);
        b.box(qx, forkY + 0.8, qz + 0.65, 0.85, 0.65, 0.85, 0x4d7c0f);
        b.box(qx, forkY + 0.8, qz - 0.65, 0.85, 0.65, 0.85, 0x65a30d);
        b.box(qx, forkY + 1.48, qz, 0.45, 0.45, 0.45, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.3 });
      }
      return true;
    }

    case 'na5epupafalls': {
      // Arid red-rock Kaokoland ridges framing the oasis Kunene River canyon
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0c4a6e); // deep gorge river water
      b.box(0, 0.65, -2.2, 13.0, 3.2, 7.2, 0x44403c); // upper dark basalt cataract shelf
      b.box(-4.8, 0.65, 2.2, 3.4, 3.0, 6.2, 0x9a3412); // red Kaokoland west wall
      b.box(4.8, 0.65, 2.2, 3.4, 3.0, 6.2, 0x7c2d12); // red Kaokoland east wall
      // Wide upper Kunene River flowing smoothly toward the cliff drop
      b.box(0, 3.85, -3.2, 10.6, 0.25, 5.2, 0x0284c7);
      // Multiple braided foaming white waterfalls plunging into the narrow 37 m cleft!
      const streams: [number, number][] = [[-2.6, 1.2], [-0.4, 1.5], [1.9, 1.25]];
      for (const [wx, ww] of streams) {
        b.box(wx, 0.75, 1.4, ww, 3.25, 0.55, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.3 });
        b.box(wx, 0.8, 1.65, ww * 0.7, 3.1, 0.25, 0xffffff);
        b.box(wx, 0.75, 2.3, ww * 1.45, 0.5, 1.2, 0xf0f9ff, { opacity: 0.72 }); // frothy splash mist
      }
      // Rock islands splitting the falls, topped with iconic Makalani fan palms & cliff baobab!
      b.box(-1.5, 3.85, 0.8, 1.1, 0.75, 1.3, 0x57534e);
      b.box(0.8, 3.85, 0.7, 1.1, 0.8, 1.2, 0x57534e);
      // Tall Makalani fan palms waving along the canyon rim & rock ledges
      const palms: [number, number, number][] = [
        [-4.5, -0.5, 3.1], [-1.5, 0.8, 2.6], [0.8, 0.7, 2.8], [4.6, -0.8, 3.0], [4.4, 2.8, 2.5],
      ];
      for (const [px, pz, ph] of palms) {
        const py = pz > 1.5 ? 3.65 : 4.25;
        b.box(px, py, pz, 0.32, ph, 0.32, 0x78350f);
        b.box(px, py + ph, pz, 1.9, 0.35, 1.9, 0x15803d);
        b.box(px, py + ph + 0.3, pz, 1.3, 0.38, 1.3, 0x22c55e);
      }
      // Iconic crimson-barked cliff-perched Epupa baobab on the western rim
      b.box(-4.6, 3.65, 2.8, 1.2, 2.0, 1.2, 0xb45309);
      b.box(-4.6, 5.65, 2.8, 2.4, 0.65, 2.2, 0x65a30d);
      return true;
    }

    case 'na5christuskirche': {
      // Windhoek highland plaza island & lush jacaranda garden base
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x475569); // Windhoek avenue roundabout
      b.box(0, 0.6, 0, 10.6, 0.55, 9.6, 0x16a34a); // green lawn island
      b.box(0, 1.15, 0, 8.8, 0.35, 7.8, 0xe7e5e4); // Carrara marble steps & stone plaza
      // Iconic Christuskirche honey-colored quartz sandstone nave & white gingerbread trim!
      const sandstone = 0xd97706;
      const trim = 0xf8fafc;
      const redRoof = 0xb91c1c;
      b.box(0, 1.5, -0.5, 4.8, 2.8, 6.2, sandstone); // main nave
      b.box(0, 1.5, -0.5, 6.2, 2.6, 2.8, sandstone); // transept cross arms
      // Crisp white Art Nouveau corner quoins & rose-window accents
      b.corners(2.35, 1.5, 0.35, 2.8, 0.35, trim);
      b.box(0, 1.5, 2.65, 1.6, 2.1, 0.45, trim); // arched Carrara marble entrance portico
      b.box(0, 2.2, 2.9, 0.9, 1.2, 0.14, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 1.5, -3.7, 2.6, 2.4, 1.4, sandstone); // semicircular eastern apse
      // Steep pitched terracotta red gabled roofs
      for (let i = 0; i < 5; i++) {
        b.box(0, 4.3 + i * 0.34, -0.5, 5.1 - i * 0.85, 0.36, 6.5, redRoof);
        b.box(0, 4.1 + i * 0.32, -0.5, 6.5, 0.34, 3.1 - i * 0.52, redRoof);
      }
      // Soaring 42 m Gingerbread Clock Spire above the front façade!
      b.box(0, 4.3, 2.1, 2.2, 2.8, 2.2, sandstone);
      b.box(0, 5.7, 3.22, 0.72, 0.72, 0.12, trim); // clock face
      b.box(0, 7.1, 2.1, 2.4, 0.4, 2.4, trim); // gingerbread gallery cornice
      // Tall slender tapered red-and-copper spire topped with cross
      b.box(0, 7.5, 2.1, 1.55, 1.3, 1.55, redRoof);
      b.box(0, 8.8, 2.1, 1.05, 1.4, 1.05, 0x991b1b);
      b.box(0, 10.2, 2.1, 0.58, 1.3, 0.58, 0x0d9488); // patina copper tip
      b.box(0, 11.5, 2.1, 0.2, 0.9, 0.2, 0xfacc15);
      b.box(0, 12.0, 2.1, 0.65, 0.18, 0.18, 0xfacc15);
      // Purple-blooming Windhoek jacaranda trees flanking the plaza
      b.box(-4.2, 1.15, 2.6, 0.35, 1.8, 0.35, 0x78350f);
      b.box(-4.2, 2.95, 2.6, 1.8, 1.1, 1.8, 0xa855f7);
      b.box(4.2, 1.15, 2.6, 0.35, 1.8, 0.35, 0x78350f);
      b.box(4.2, 2.95, 2.6, 1.8, 1.1, 1.8, 0x8b5cf6);
      return true;
    }

    case 'na5walvisbaysaltpans': {
      // Geometric patchwork of vibrant bubblegum-pink, coral, peach & turquoise solar salt pans!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xf5f5f4); // crisp white salt-crusted dykes
      // Individual geometric evaporation basins in vivid halophilic pastel hues
      b.box(-3.6, 0.5, -2.8, 5.2, 0.18, 5.0, 0xec4899, { emissive: 0xdb2777, emissiveIntensity: 0.2 }); // bright magenta-pink pan
      b.box(2.4, 0.5, -2.8, 5.4, 0.18, 5.0, 0xf472b6); // bubblegum-rose pan
      b.box(-3.6, 0.5, 2.8, 5.2, 0.18, 5.0, 0xfb7185); // coral-peach pan
      b.box(2.4, 0.5, 2.8, 5.4, 0.18, 5.0, 0x06b6d4); // coastal Ramsar turquoise bird lagoon!
      // Raised white crystalline salt causeways dividing the basins
      b.box(-0.6, 0.55, 0, 0.72, 0.32, 11.8, 0xf8fafc);
      b.box(0, 0.55, 0, 13.0, 0.32, 0.72, 0xf8fafc);
      // Iconic gleaming snow-white harvested sea-salt pyramids!
      const pyramids: [number, number, number][] = [[3.4, -3.4, 2.8], [0.8, -3.9, 2.1]];
      for (const [px, pz, ps] of pyramids) {
        for (let t = 0; t < 5; t++) {
          const w = ps - t * (ps * 0.19);
          b.box(px, 0.68 + t * 0.45, pz, w, 0.46, w, t % 2 === 0 ? 0xffffff : 0xf1f5f9);
        }
      }
      // Graceful wading pink flamingos lining the turquoise Ramsar lagoon
      const flamingos: [number, number][] = [
        [1.0, 1.8], [2.2, 2.6], [3.5, 1.9], [4.2, 3.2], [1.6, 4.0], [3.1, 4.3], [-2.4, 2.5],
      ];
      for (const [fx, fz] of flamingos) {
        b.box(fx, 0.68, fz, 0.12, 0.65, 0.12, 0xfda4af);
        b.box(fx, 1.33, fz, 0.38, 0.28, 0.28, 0xf472b6);
        b.box(fx + 0.15, 1.61, fz, 0.12, 0.38, 0.12, 0xf9a8d4);
      }
      return true;
    }

    case 'na5waterbergplateau': {
      // Green spring-fed Kalahari bushveld & acacia foothills
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4d7c0f);
      b.box(0, 0.65, -0.8, 12.0, 0.75, 9.4, 0x65a30d);
      // Lower reddish talus slope rising toward the vertical cliffs
      b.box(0, 1.4, -1.5, 11.0, 1.4, 6.8, 0x9a3412);
      // Sheer 200 m Brick-Red Etjo Sandstone Table Mountain Ramparts!
      b.box(0, 2.8, -1.8, 10.2, 3.4, 5.4, 0xc2410c);
      // Vertical fluted sandstone cliff buttresses & glowing strata bands
      for (let cx = -4.2; cx <= 4.2; cx += 1.68) {
        b.box(cx, 2.8, 1.0, 1.05, 3.4, 0.45, 0xea580c);
      }
      b.box(0, 4.3, -1.8, 10.35, 0.55, 5.55, 0xd97706); // bright ochre sandstone stratum
      // Flat bushveld sky-island tabletop sanctuary atop the plateau!
      b.box(0, 6.2, -1.8, 10.0, 0.42, 5.2, 0x15803d);
      b.box(-2.8, 6.62, -1.8, 1.4, 0.6, 1.4, 0x166534);
      b.box(2.6, 6.62, -2.2, 1.6, 0.65, 1.5, 0x166534);
      // Protected black & white rhinos grazing on the plateau rim & spring-fed foothills
      b.box(0.2, 6.62, -1.2, 1.1, 0.65, 0.55, 0x64748b);
      b.box(0.85, 6.9, -1.2, 0.35, 0.38, 0.35, 0x475569);
      b.box(1.08, 7.15, -1.2, 0.16, 0.3, 0.16, 0xf8fafc); // rhino horn
      // Lush spring-fed pools & umbrella acacias along the green base
      b.box(-2.4, 0.7, 3.8, 2.8, 0.14, 1.8, 0x0ea5e9);
      b.box(3.4, 1.2, 3.4, 0.32, 1.8, 0.32, 0x78350f);
      b.box(3.4, 3.0, 3.4, 2.4, 0.45, 2.1, 0x15803d);
      return true;
    }

    // ==========================================
    // 🇲🇬 MADAGASCAR (+8)
    // ==========================================
    case 'mg5ranomafanacloudforest': {
      // Steep emerald montane rainforest ridges cut by the foaming Namorona River
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      b.box(-3.6, 0.65, -1.2, 5.6, 2.4, 8.8, 0x166534); // west cloud-forest slope
      b.box(-4.2, 3.05, -2.2, 4.2, 2.1, 6.0, 0x15803d);
      b.box(3.8, 0.65, -0.8, 5.2, 1.9, 8.8, 0x166534); // east slope
      // Winding turquoise-and-white Namorona River rapids & waterfall stepping down the valley
      b.box(0.2, 0.58, 0.6, 2.6, 0.25, 10.6, 0x0284c7);
      b.box(0.2, 0.72, -1.8, 2.2, 0.35, 1.4, 0xe0f2fe);
      b.box(0.2, 0.72, 2.2, 2.0, 0.22, 1.2, 0xf0f9ff);
      // Towering stalks of giant golden bamboo swaying above the rainforest canopy
      const bamboos: [number, number, number][] = [
        [-2.8, 1.2, 4.6], [-1.9, 1.8, 4.2], [-3.4, 0.0, 4.8], [2.4, 1.6, 4.0], [3.5, 0.4, 4.4],
      ];
      for (const [bx, bz, bh] of bamboos) {
        const baseY = bx < 0 ? 3.05 : 2.55;
        b.box(bx, baseY, bz, 0.28, bh, 0.28, 0x84cc16);
        b.box(bx, baseY + bh * 0.45, bz, 0.34, 0.12, 0.34, 0x4d7c0f);
        b.box(bx, baseY + bh, bz, 1.4, 0.55, 1.3, 0x22c55e);
      }
      // Rare Golden Bamboo Lemurs perched high in the emerald stalks!
      b.box(-2.4, 5.8, 1.4, 0.52, 0.62, 0.48, 0xd97706); // warm golden-cinnamon fur
      b.box(-2.4, 6.42, 1.4, 0.38, 0.36, 0.38, 0xf59e0b);
      b.box(-2.75, 5.6, 1.4, 0.42, 0.16, 0.16, 0xb45309); // long fluffy tail
      b.box(2.7, 5.2, 1.5, 0.48, 0.58, 0.44, 0xd97706);
      b.box(2.7, 5.78, 1.5, 0.34, 0.34, 0.34, 0xf59e0b);
      // Ethereal white cloud-forest mist drifting across the treetops
      b.box(-1.6, 6.8, -2.5, 5.6, 0.48, 2.2, 0xf8fafc, { opacity: 0.62 });
      b.box(2.4, 5.9, -2.8, 4.0, 0.42, 1.8, 0xf8fafc, { opacity: 0.55 });
      return true;
    }

    case 'mg5tsingyrouge': {
      // Sunken ochre-and-scarlet laterite badlands canyon basin
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xb45309);
      b.box(0, 0.65, 0, 12.2, 0.38, 11.0, 0xd97706);
      // Surrounding curved red-earth amphitheater canyon rim behind the spires
      b.box(0, 1.03, -4.4, 12.4, 3.2, 2.6, 0x9a3412);
      b.box(-5.2, 1.03, -1.0, 2.4, 2.6, 6.2, 0xb91c1c);
      b.box(5.2, 1.03, -1.0, 2.4, 2.4, 6.2, 0xc2410c);
      // Iconic cathedral of flame-like Crimson, Terracotta & Ivory Tsingy Rouge Spires!
      const spires: [number, number, number, number][] = [
        [-2.8, 0.4, 4.6, 0xdc2626], [-1.5, -0.8, 5.8, 0xef4444], [-0.2, 0.8, 6.4, 0xdc2626],
        [1.1, -0.5, 5.4, 0xf97316], [2.4, 0.6, 4.8, 0xea580c], [-2.2, 2.4, 3.8, 0xf97316],
        [-0.6, 2.8, 4.2, 0xef4444], [0.9, 2.3, 4.5, 0xdc2626], [2.6, 2.5, 3.4, 0xfb923c],
        [-3.4, -1.6, 4.0, 0xb91c1c], [0.2, -1.9, 5.2, 0xf97316], [3.2, -1.2, 3.9, 0xdc2626],
      ];
      for (const [sx, sz, sh, col] of spires) {
        // Tapered fairy-chimney pinnacle with creamy sandstone striping near the tip
        b.box(sx, 1.03, sz, 1.15, sh * 0.38, 1.15, col);
        b.box(sx, 1.03 + sh * 0.38, sz, 0.82, sh * 0.28, 0.82, 0xf97316);
        b.box(sx, 1.03 + sh * 0.66, sz, 0.52, sh * 0.2, 0.52, 0xfed7aa); // ivory-apricot marl band
        b.box(sx, 1.03 + sh * 0.86, sz, 0.28, sh * 0.16, 0.28, col); // razor crimson tip
      }
      // Dry sandy streambed curving through the base of the spires
      b.box(0.4, 1.04, 4.4, 7.6, 0.14, 1.6, 0xfde68a);
      return true;
    }

    case 'mg5rovaantananarivo': {
      // Dramatic terraced Analamanga hilltop rising over Antananarivo
      b.box(0, 0, 0, 13.0, 0.9, 11.8, 0x65a30d);
      b.box(0, 0.9, 0, 11.2, 1.2, 10.0, 0x78716c); // fortified granite bastion terrace
      b.box(0, 2.1, 0, 10.0, 0.45, 8.8, 0xd6d3d1); // royal courtyard esplanade
      // Perimeter crenellated royal retaining wall
      b.box(0, 2.55, 4.2, 9.6, 0.75, 0.45, 0xa8a29e);
      b.box(0, 2.55, -4.2, 9.6, 0.75, 0.45, 0xa8a29e);
      // Iconic Manjakamiadana Queen’s Stone Palace with 3-tier arcaded façades & 4 corner towers!
      const granite = 0xd6d3d1;
      const warmStone = 0xc7c2bc;
      const slateRoof = 0x334155;
      b.box(-0.6, 2.55, -0.2, 5.4, 3.8, 4.6, granite);
      // Triple-level neoclassical arched window galleries
      for (let tier = 0; tier < 3; tier++) {
        for (let wx = -2.2; wx <= 1.0; wx += 1.05) {
          b.box(wx, 2.95 + tier * 1.15, 2.12, 0.52, 0.75, 0.12, 0x1e293b);
          b.box(wx, 2.95 + tier * 1.15, -2.52, 0.52, 0.75, 0.12, 0x1e293b);
        }
      }
      // Four stately square corner towers framing the palace
      const towerOffsets: [number, number][] = [[-3.2, 2.0], [2.0, 2.0], [-3.2, -2.4], [2.0, -2.4]];
      for (const [tx, tz] of towerOffsets) {
        b.box(tx, 2.55, tz, 1.45, 4.6, 1.45, warmStone);
        b.box(tx, 7.15, tz, 1.65, 0.45, 1.65, slateRoof);
        b.box(tx, 7.6, tz, 1.05, 0.65, 1.05, 0x1e293b);
      }
      // Steep pitched Merina royal gable roof rising between the towers
      for (let i = 0; i < 6; i++) {
        b.box(-0.6, 6.35 + i * 0.42, -0.2, 5.2, 0.44, 4.4 - i * 0.68, i % 2 === 0 ? slateRoof : 0x1e293b);
      }
      // Adjacent slender Royal Chapel spire (Fiangonana) on the east terrace
      b.box(3.5, 2.55, 0.5, 1.8, 2.4, 2.6, 0xe7e5e4);
      b.box(3.5, 4.95, 1.4, 0.9, 2.1, 0.9, 0xd6d3d1);
      b.box(3.5, 7.05, 1.4, 0.5, 1.2, 0.5, 0xb91c1c);
      return true;
    }

    case 'mg5anjalemurreserve': {
      // Highland forest & sparkling lily pond at the foot of the Three Sisters granite domes
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4d7c0f);
      b.box(2.8, 0.62, 3.2, 4.2, 0.16, 3.2, 0x0ea5e9); // tranquil reserve lake
      // Colossal sheer grey-and-ochre whaleback Granite Domes (“Three Sisters”)!
      // Central highest monolith
      b.box(-0.6, 0.65, -2.8, 5.4, 3.8, 4.2, 0x64748b);
      b.box(-0.6, 4.45, -2.8, 4.6, 2.2, 3.4, 0x78716c);
      b.box(-0.6, 6.65, -2.8, 3.2, 1.2, 2.4, 0x94a3b8);
      // Western sister dome
      b.box(-4.6, 0.65, -2.2, 3.6, 3.2, 3.8, 0x57534e);
      b.box(-4.6, 3.85, -2.2, 2.8, 1.6, 2.8, 0x78716c);
      // Eastern sister dome
      b.box(4.0, 0.65, -2.5, 3.8, 3.0, 3.8, 0x64748b);
      b.box(4.0, 3.65, -2.5, 2.8, 1.4, 2.8, 0x94a3b8);
      // Warm tumbled granite boulders & lush highland fig trees in the foreground
      b.box(-2.4, 0.65, 2.2, 2.4, 1.3, 2.0, 0x78716c);
      b.box(0.6, 0.65, 1.6, 2.0, 1.1, 1.8, 0xa8a29e);
      b.box(-4.4, 0.65, 2.6, 0.45, 2.2, 0.45, 0x78350f);
      b.box(-4.4, 2.85, 2.6, 2.2, 1.1, 2.0, 0x16a34a);
      // Iconic sunbathing Ring-Tailed Lemurs with striped black-and-white tails!
      const lemurs: [number, number, number][] = [
        [-2.4, 1.95, 2.2], [-1.6, 1.95, 2.5], [0.6, 1.75, 1.6], [-0.4, 0.65, 3.6],
      ];
      for (const [lx, ly, lz] of lemurs) {
        b.box(lx, ly, lz, 0.42, 0.56, 0.38, 0x94a3b8); // upright sunbathing grey body
        b.box(lx, ly + 0.56, lz, 0.34, 0.34, 0.34, 0xf8fafc); // white face
        b.box(lx, ly + 0.64, lz + 0.14, 0.24, 0.14, 0.08, 0x1e293b); // dark eye mask
        // Iconic tall black-and-white ringed tail arching high!
        for (let t = 0; t < 4; t++) {
          b.box(lx, ly + 0.15 + t * 0.28, lz - 0.32 - t * 0.08, 0.16, 0.26, 0.16, t % 2 === 0 ? 0xf8fafc : 0x0f172a);
        }
      }
      return true;
    }

    case 'mg5kirindybaobabs': {
      // Rich red terracotta sandy trails of western Madagascar’s Kirindy Dry Forest
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xb45309);
      b.box(0, 0.65, 0, 12.2, 0.25, 11.0, 0xc2410c);
      b.box(0.2, 0.9, 0.6, 2.4, 0.1, 10.6, 0xea580c); // winding red forest safari track
      // Towering Monumental Endemic Malagasy Baobabs (Grandidier & Fony bottle trunks)!
      const baobabs: [number, number, number, number, number][] = [
        [-3.4, -2.0, 5.8, 1.7, 0xa16207],
        [3.6, -1.6, 5.4, 1.55, 0x92400e],
        [-3.2, 2.6, 4.6, 1.45, 0xb45309],
        [3.8, 2.8, 4.8, 1.5, 0x854d0e],
      ];
      for (const [bx, bz, bh, bw, col] of baobabs) {
        // Massive smooth cylindrical-bottle trunk tapering near crown
        b.box(bx, 0.9, bz, bw, bh * 0.65, bw, col);
        b.box(bx, 0.9 + bh * 0.65, bz, bw * 0.78, bh * 0.35, bw * 0.78, col);
        // Flat iconic umbrella crown of gnarly dry-forest branches & sparse olive leaves
        b.box(bx, 0.9 + bh, bz, bw * 2.3, 0.52, bw * 2.1, 0x65a30d);
        b.box(bx, 1.42 + bh, bz, bw * 1.65, 0.45, bw * 1.5, 0x4d7c0f);
      }
      // Tangled deciduous dry-forest understory shrubs & silver branches
      b.box(-1.6, 0.9, -3.6, 1.8, 1.4, 1.6, 0x65a30d);
      b.box(1.8, 0.9, -3.8, 1.6, 1.3, 1.6, 0x84cc16);
      // Madagascar’s elusive apex predator: sleek cinnamon-brown Fossa stalking the red trail!
      b.box(0.3, 0.95, 1.8, 1.35, 0.52, 0.48, 0x92400e); // long lithe body
      b.box(1.05, 1.18, 1.8, 0.46, 0.42, 0.4, 0x78350f); // cat-like head
      b.box(-0.75, 1.12, 1.8, 1.05, 0.18, 0.18, 0x92400e); // famously long balancing tail!
      return true;
    }

    case 'mg5masoalapeninsula': {
      // Crystal turquoise Antongil Bay & vibrant coral reef on the east (+X)
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(2.8, 0.52, 0.4, 6.8, 0.12, 10.6, 0x06b6d4, { opacity: 0.78 });
      // Golden curving sand beach separating primary rainforest from living coral!
      b.box(0.6, 0.58, 0, 2.4, 0.38, 11.6, 0xfde68a);
      // Dense towering primary emerald rainforest of Masoala Peninsula (-X)
      b.box(-3.4, 0.65, 0, 6.2, 2.2, 11.4, 0x14532d);
      b.box(-4.2, 2.85, -0.6, 4.6, 2.0, 9.6, 0x166534);
      // Layered emergent rainforest canopy trees leaning directly over the golden beach!
      const canopy: [number, number, number, number][] = [
        [-2.2, -3.6, 3.2, 0x15803d], [-1.4, -0.8, 3.4, 0x16a34a], [-1.8, 2.2, 3.0, 0x22c55e],
        [-3.8, -1.8, 4.6, 0x15803d], [-3.5, 1.4, 4.2, 0x16a34a], [-0.4, 3.8, 2.4, 0x22c55e],
      ];
      for (const [tx, tz, th, col] of canopy) {
        const baseY = tx < -3 ? 2.85 : 1.8;
        b.box(tx, baseY, tz, 0.42, th * 0.55, 0.42, 0x78350f);
        b.box(tx, baseY + th * 0.55, tz, 2.4, 1.2, 2.2, col);
      }
      // Endemic rust-red Ruffed Lemur perched visibly on a beach-edge emerald bough
      b.box(-1.1, 4.85, -0.6, 0.48, 0.52, 0.44, 0xdc2626); // striking rust-red coat
      b.box(-1.1, 5.37, -0.6, 0.34, 0.32, 0.34, 0x1e293b); // jet-black face
      // Living multi-colored coral gardens & breaching humpback whale fluke in Antongil Bay!
      b.box(2.8, 0.6, 2.6, 1.3, 0.55, 1.2, 0xf43f5e);
      b.box(3.8, 0.6, -2.2, 1.2, 0.5, 1.2, 0xf59e0b);
      b.box(2.4, 0.6, -3.6, 1.1, 0.45, 1.0, 0xa855f7);
      // Humpback whale tail fluke rising in deep sapphire offshore water
      b.box(4.8, 0.65, 0.6, 0.55, 1.5, 0.45, 0x1e293b);
      b.box(4.8, 1.95, 0.6, 0.42, 0.65, 2.2, 0x334155);
      return true;
    }

    case 'mg5anakaolagoon': {
      // Impossibly vivid turquoise Indian Ocean lagoon of southwest Madagascar
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4);
      b.box(0, 0.52, -0.8, 12.6, 0.1, 8.6, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0.55, -5.0, 13.0, 0.16, 1.4, 0xf0f9ff, { opacity: 0.8 }); // outer barrier reef surf line
      // Dazzling powdery white-sand beach of Anakao fishing village (+Z)
      b.box(0, 0.58, 4.2, 13.0, 0.45, 3.4, 0xfefce8);
      // Coastal Vezo thatched huts & breezy casuarina palms along the shore
      b.box(-3.6, 1.03, 4.6, 1.6, 0.95, 1.3, 0xd97706);
      b.box(-3.6, 1.98, 4.6, 1.9, 0.45, 1.6, 0xb45309);
      b.box(3.8, 1.03, 4.5, 1.5, 0.9, 1.3, 0xd97706);
      b.box(3.8, 1.93, 4.5, 1.8, 0.45, 1.6, 0xb45309);
      // Fleet of 3 iconic hand-carved Vezo Outrigger Pirogues with billowing square sails!
      const pirogues: [number, number, number][] = [
        [-3.0, 0.4, 0xfefce8],
        [0.4, -1.2, 0xfef08a],
        [3.4, 1.0, 0xfecdd3],
      ];
      for (const [px, pz, sailCol] of pirogues) {
        // Sleek carved dugout hull
        b.box(px, 0.62, pz, 2.8, 0.36, 0.55, 0x92400e);
        // Wooden outrigger float connected by twin cross-booms
        b.box(px, 0.62, pz + 1.15, 2.0, 0.18, 0.22, 0xb45309);
        b.box(px - 0.55, 0.78, pz + 0.58, 0.14, 0.12, 1.15, 0x78350f);
        b.box(px + 0.55, 0.78, pz + 0.58, 0.14, 0.12, 1.15, 0x78350f);
        // V-shaped twin masts & bright patched Vezo square sail catching the trade wind!
        b.box(px - 0.35, 0.98, pz, 0.12, 2.5, 0.12, 0x78350f);
        b.box(px + 0.35, 0.98, pz, 0.12, 2.5, 0.12, 0x78350f);
        b.box(px, 1.45, pz - 0.08, 1.75, 1.85, 0.14, sailCol);
      }
      // Distant sacred Nosy Ve coral sandbar islet near the horizon
      b.box(-4.2, 0.6, -4.0, 2.4, 0.32, 1.2, 0xfef3c7);
      return true;
    }

    case 'mg5montagnedambre': {
      // Cool volcanic cloud-forest amphitheater & glowing emerald crater lake basin
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      b.box(0.4, 0.56, 2.2, 7.0, 0.24, 5.4, 0x0d9488); // emerald crater pool
      b.box(0.4, 0.68, 1.4, 3.6, 0.18, 2.4, 0x14b8a6);
      // Curved black volcanic basalt crater rim draped in emerald moss & giant ferns
      b.box(-0.6, 0.65, -2.8, 10.6, 6.2, 4.2, 0x292524);
      b.box(-4.8, 0.65, 0.8, 3.0, 4.8, 6.4, 0x44403c);
      b.box(4.8, 0.65, -0.4, 2.8, 4.4, 5.4, 0x44403c);
      // Lush cloud-forest canopy crowning the volcanic crater rim
      b.box(-0.6, 6.85, -2.8, 10.8, 0.65, 4.4, 0x15803d);
      b.box(-3.6, 7.5, -2.6, 3.2, 1.3, 2.8, 0x16a34a);
      b.box(2.4, 7.5, -2.8, 3.6, 1.5, 3.0, 0x166534);
      // Dramatic 80 m Sacred Waterfall plunging smoothly into the emerald basin!
      b.box(-0.4, 0.78, -0.65, 1.65, 6.15, 0.55, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      b.box(-0.4, 0.82, -0.4, 1.1, 6.0, 0.28, 0xffffff);
      b.box(-0.4, 0.85, 0.5, 2.8, 0.75, 1.4, 0xf0f9ff, { opacity: 0.65 }); // cool spray mist
      // Prehistoric giant tree ferns & bright pink wild orchids along the mossy rocks
      const ferns: [number, number][] = [[-3.4, 3.2], [3.6, 2.8], [4.2, 0.6], [-3.8, 0.8]];
      for (const [fx, fz] of ferns) {
        const fy = fz < 1.5 ? 4.8 : 0.75;
        b.box(fx, fy, fz, 0.34, 1.5, 0.34, 0x78350f);
        b.box(fx, fy + 1.5, fz, 2.0, 0.42, 2.0, 0x22c55e);
        b.box(fx + 0.3, fy + 1.92, fz, 0.26, 0.26, 0.26, 0xec4899); // wild orchid bloom
      }
      return true;
    }

    // ==========================================
    // 🇪🇹 ETHIOPIA (+8)
    // ==========================================
    case 'et5ertaalelavalake': {
      // Scorching black basalt shield flanks of the Danakil Depression
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x1c1917);
      b.box(0, 0.65, 0, 11.8, 1.1, 10.6, 0x292524);
      // Terraced jagged black volcanic caldera walls encircling the sunken lava pit!
      b.box(0, 1.75, -4.0, 10.4, 2.4, 2.4, 0x1c1917);
      b.box(0, 1.75, 4.0, 10.4, 2.1, 2.4, 0x1c1917);
      b.box(-4.2, 1.75, 0, 2.4, 2.5, 6.2, 0x292524);
      b.box(4.2, 1.75, 0, 2.4, 2.3, 6.2, 0x292524);
      // Higher rugged rim ridges around the pit crater
      b.box(-2.8, 4.15, -4.1, 4.6, 1.1, 1.6, 0x44403c);
      b.box(2.6, 4.15, -3.9, 4.2, 0.9, 1.5, 0x292524);
      b.box(-4.3, 4.25, 0.4, 1.5, 1.0, 4.4, 0x44403c);
      // THE glowing, convecting molten basalt Lava Lake inside the pit crater!
      b.box(0, 1.75, 0, 6.4, 0.85, 5.8, 0xea580c, { emissive: 0xf97316, emissiveIntensity: 0.95 });
      b.box(0, 2.6, 0, 5.8, 0.18, 5.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 1.1 }); // incandescent magma core
      // Cooling black basalt crust plates floating and cracking apart over glowing magma seams!
      b.box(-1.4, 2.78, -1.0, 2.2, 0.22, 1.9, 0x1c1917);
      b.box(1.5, 2.78, -0.8, 2.0, 0.22, 2.1, 0x292524);
      b.box(-1.2, 2.78, 1.3, 2.3, 0.22, 1.6, 0x1c1917);
      b.box(1.4, 2.78, 1.4, 1.8, 0.22, 1.5, 0x292524);
      // Fiery volcanic lava fountains splashing up from the active fissure!
      b.box(0.0, 2.8, 0.1, 0.75, 1.45, 0.75, 0xf97316, { emissive: 0xfb923c, emissiveIntensity: 1.2 });
      b.box(0.0, 4.25, 0.1, 0.45, 0.75, 0.45, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.3 });
      // Billowing backlit volcanic sulfur-smoke plume glowing orange underneath
      b.box(0.4, 5.4, -0.4, 2.8, 0.85, 2.4, 0xfdba74, { emissive: 0xea580c, emissiveIntensity: 0.45, opacity: 0.58 });
      b.box(1.2, 6.3, -0.8, 3.4, 0.95, 2.6, 0x78716c, { opacity: 0.45 });
      return true;
    }

    case 'et5hararjugol': {
      // Warm eastern Ethiopian highland hillside & cobbled approach
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6d3d1);
      b.box(0, 0.65, 0, 12.0, 0.35, 10.8, 0xa8a29e);
      // Iconic 16th-century Ochre Limestone Jugol Defensive Wall & Fortified Arched Gate!
      const wallCol = 0xd97706;
      b.box(-3.6, 1.0, 4.2, 4.4, 2.3, 0.85, wallCol);
      b.box(3.6, 1.0, 4.2, 4.4, 2.3, 0.85, wallCol);
      b.box(0, 2.65, 4.2, 2.8, 1.15, 0.95, 0xb45309); // arched gate lintel (Erer / Shoa Gate)
      b.box(-1.5, 1.0, 4.2, 0.95, 3.1, 1.1, 0xb45309); // left gate tower
      b.box(1.5, 1.0, 4.2, 0.95, 3.1, 1.1, 0xb45309); // right gate tower
      // Side defensive walls encircling the pastel old city
      b.box(-5.4, 1.0, -0.2, 0.8, 2.2, 8.8, wallCol);
      b.box(5.4, 1.0, -0.2, 0.8, 2.2, 8.8, wallCol);
      b.box(0, 1.0, -4.4, 11.4, 2.3, 0.8, wallCol);
      // Vibrant labyrinth of electric turquoise, coral-pink, lime & saffron Harari courtyard houses!
      const houses: [number, number, number, number, number, number][] = [
        [-3.4, 1.6, 2.2, 2.1, 2.0, 0x06b6d4], // electric turquoise house
        [3.3, 1.5, 2.3, 2.0, 2.1, 0xf472b6], // rose-pink house
        [-3.5, -1.6, 2.4, 2.6, 2.4, 0xf59e0b], // saffron ochre house
        [-0.4, 1.2, 2.0, 2.2, 2.0, 0x84cc16], // vivid lime house
        [2.6, -1.6, 2.6, 2.4, 2.4, 0x38bdf8], // sky-blue house
        [-0.2, -2.2, 2.4, 2.7, 2.2, 0xfefce8], // whitewashed Grand Jamia Mosque!
      ];
      for (const [hx, hz, hw, hh, hd, col] of houses) {
        b.box(hx, 1.0, hz, hw, hh, hd, col);
        b.box(hx, 1.0 + hh, hz, hw + 0.14, 0.25, hd + 0.14, 0xf8fafc); // crisp white parapet trim
      }
      // Twin gleaming white minarets & green dome of Harar’s 16th-century Grand Jamia Mosque!
      b.box(-1.0, 3.95, -2.2, 0.65, 2.8, 0.65, 0xffffff);
      b.box(-1.0, 6.75, -2.2, 0.72, 0.45, 0.72, 0x16a34a);
      b.box(0.6, 3.95, -2.2, 0.65, 2.8, 0.65, 0xffffff);
      b.box(0.6, 6.75, -2.2, 0.72, 0.45, 0.72, 0x16a34a);
      b.box(-0.2, 3.95, -2.2, 1.25, 0.75, 1.25, 0x16a34a);
      return true;
    }

    case 'et5abunayemataguh': {
      // Sun-drenched arid Gheralta valley floor in northern Tigray
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706);
      b.box(0, 0.65, 0, 12.0, 0.35, 10.8, 0xb45309);
      // Flanking distant red-sandstone Gheralta mesa formations
      b.box(-4.6, 1.0, -3.4, 3.2, 4.4, 3.2, 0x9a3412);
      b.box(4.8, 1.0, -3.2, 3.0, 3.8, 3.0, 0xb45309);
      // THE jaw-dropping sheer 250 m vertical sandstone sky-pillar of Abuna Yemata Guh!
      b.box(0, 1.0, -0.2, 5.2, 2.2, 4.6, 0x9a3412); // broad fluted cliff base
      b.box(0, 3.2, -0.2, 3.8, 3.2, 3.4, 0xc2410c); // sheer vertical middle shaft
      b.box(0, 6.4, -0.2, 3.1, 3.0, 2.8, 0xea580c); // lofty upper ochre pinnacle
      b.box(0, 9.4, -0.2, 2.2, 1.2, 2.0, 0xd97706); // weathered sandstone crown
      // Carved rock-hewn Chapel Entrance & Glowing Golden Fresco Chamber near the sheer summit!
      b.box(0, 7.1, 1.18, 1.45, 1.55, 0.38, 0x1c1917); // dark monolithic doorway cut into cliff
      b.box(0, 7.25, 1.25, 1.05, 1.15, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 }); // radiant candlelit 15th-century frescoes!
      b.box(0, 8.85, 1.25, 0.18, 0.65, 0.18, 0xfacc15); // Ethiopian Orthodox cross carved above portal
      b.box(0, 9.15, 1.25, 0.55, 0.16, 0.16, 0xfacc15);
      // Hair-raising narrow exposed cliffside sky-ledge wrapping around the sheer drop!
      b.box(1.4, 6.75, 1.4, 2.4, 0.32, 0.72, 0xf59e0b);
      b.box(2.05, 5.4, 1.1, 0.55, 1.4, 0.55, 0xb45309); // hand-and-foothold vertical climb
      // Tiny white-robed pilgrim standing on the dramatic sky ledge
      b.box(1.5, 7.07, 1.45, 0.28, 0.62, 0.28, 0xf8fafc);
      return true;
    }

    case 'et5balemountains': {
      // High-altitude 4,000 m golden-ochre & olive Afro-alpine Sanetti Plateau moorland
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0x854d0e);
      b.box(0, 0.75, 0, 12.2, 0.55, 11.0, 0xa16207); // golden tussock heather plateau
      // Clear icy alpine glacial tarn reflecting the sky
      b.box(2.8, 1.25, 2.6, 3.8, 0.16, 3.0, 0x0ea5e9);
      // Dramatic dark volcanic basalt plugs & Tullu Dimtu highland ridge (4,377 m)
      b.box(-2.4, 1.3, -3.2, 6.2, 2.8, 3.6, 0x44403c);
      b.box(-2.6, 4.1, -3.4, 3.6, 1.9, 2.4, 0x57534e);
      b.box(3.4, 1.3, -3.0, 3.8, 2.4, 3.0, 0x292524);
      // Iconic alien-like Giant Lobelias (Lobelia rhynchopetalum) towering up to 6 m!
      const lobelias: [number, number, number][] = [
        [-4.2, 1.4, 3.6], [-2.8, 2.8, 3.2], [-1.2, -0.4, 3.8], [1.4, -0.6, 3.0], [4.6, 0.4, 3.4],
      ];
      for (const [lx, lz, lh] of lobelias) {
        b.box(lx, 1.3, lz, 0.95, 0.65, 0.95, 0x4d7c0f); // spiky basal rosette
        b.box(lx, 1.95, lz, 0.44, lh, 0.44, 0x65a30d); // tall alien flower spike pillar!
        b.box(lx, 1.95 + lh, lz, 0.34, 0.45, 0.34, 0x84cc16);
      }
      // Earth’s rarest wild canid: pair of fiery-red Ethiopian Wolves hunting on the golden moorland!
      const wolves: [number, number][] = [[0.2, 2.4], [-1.6, 3.8]];
      for (const [wx, wz] of wolves) {
        b.box(wx, 1.3, wz, 0.16, 0.45, 0.16, 0xf8fafc); // slender white legs
        b.box(wx + 0.55, 1.3, wz, 0.16, 0.45, 0.16, 0xf8fafc);
        b.box(wx + 0.28, 1.72, wz, 0.95, 0.44, 0.38, 0xdc2626); // bright fiery-red coat!
        b.box(wx + 0.85, 1.98, wz, 0.38, 0.34, 0.32, 0xef4444); // pointed fox-like muzzle
        b.box(wx - 0.35, 1.72, wz, 0.45, 0.2, 0.2, 0x1e293b); // black-tipped bushy tail
      }
      return true;
    }

    case 'et5laketanamonasteries': {
      // Tranquil sapphire highland waters of Lake Tana (source of the Blue Nile)
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 0, 12.2, 0.1, 10.8, 0x0ea5e9, { opacity: 0.72 });
      // Lush forested island (Zege / Dek Island) rising from Lake Tana
      b.box(-0.6, 0.55, -0.8, 8.6, 0.85, 7.6, 0x15803d);
      b.box(-0.6, 1.4, -0.8, 7.4, 0.45, 6.4, 0x166534);
      // Iconic Circular Ethiopian Orthodox Round Monastery (Ura Kidane Mehret)!
      // Raised circular stone plinth
      b.box(-0.6, 1.85, -0.8, 5.2, 0.45, 5.2, 0xd6d3d1);
      // Outer ring of wooden colonnade pillars & whitewashed mud walls with colorful painted mural panels!
      b.box(-0.6, 2.3, -0.8, 4.4, 2.2, 4.4, 0xfef3c7);
      // Vibrant biblical mural accent bands peeking through the monastery gallery
      b.box(-0.6, 2.7, 1.42, 2.6, 1.35, 0.12, 0xdc2626);
      b.box(-0.6, 2.85, 1.48, 1.6, 1.05, 0.1, 0xfacc15);
      b.box(1.62, 2.7, -0.8, 0.12, 1.35, 2.4, 0x2563eb);
      b.box(-2.82, 2.7, -0.8, 0.12, 1.35, 2.4, 0x16a34a);
      // Iconic towering stepped Conical Thatched Roof crowned with a gleaming brass Ethiopian cross!
      for (let i = 0; i < 6; i++) {
        const w = 5.8 - i * 0.88;
        b.box(-0.6, 4.5 + i * 0.48, -0.8, w, 0.5, w, i % 2 === 0 ? 0xb45309 : 0x92400e);
      }
      b.box(-0.6, 7.4, -0.8, 0.22, 1.1, 0.22, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      b.box(-0.6, 8.0, -0.8, 0.78, 0.2, 0.2, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      // Shade-grown coffee trees encircling the island sanctuary
      const trees: [number, number][] = [[-3.6, 1.4], [2.6, -2.8], [-3.5, -3.0]];
      for (const [tx, tz] of trees) {
        b.box(tx, 1.85, tz, 0.36, 1.4, 0.36, 0x78350f);
        b.box(tx, 3.25, tz, 1.6, 1.0, 1.6, 0x16a34a);
      }
      // Traditional golden bundled-papyrus Tankwa reed canoe gliding across Lake Tana!
      b.box(3.4, 0.62, 3.8, 3.0, 0.36, 0.72, 0xeab308);
      b.box(4.85, 0.85, 3.8, 0.45, 0.52, 0.45, 0xca8a04); // upturned papyrus prow
      b.box(1.95, 0.85, 3.8, 0.45, 0.48, 0.45, 0xca8a04);
      return true;
    }

    case 'et5konsoomoterraces': {
      // Stepped Konso & Omo Valley highland hill engineered with interlocking dry-stone basalt terraces!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x854d0e);
      // 5 dramatic contour-hugging dry-stone basalt retaining walls with green sorghum/moringa terraces!
      for (let t = 0; t < 5; t++) {
        const w = 12.2 - t * 1.45;
        const d = 10.8 - t * 1.3;
        const y = 0.65 + t * 0.92;
        b.box(0, y, -0.4, w, 0.68, d, t % 2 === 0 ? 0x57534e : 0x44403c); // dark dry-stone basalt wall
        b.box(0, y + 0.68, -0.4, w - 0.35, 0.24, d - 0.35, t % 2 === 0 ? 0x65a30d : 0x4d7c0f); // terraced green crops!
      }
      // Fortified hilltop Konso walled village (Paleta) crowning the terraced summit
      b.box(0, 5.25, -0.4, 5.0, 0.65, 4.4, 0x78716c); // circular village stone wall
      // Iconic two-story conical thatched Mora communal meeting pavilion & family huts
      const huts: [number, number, number][] = [[0, -0.6, 1.8], [-1.6, 0.6, 1.2], [1.6, 0.5, 1.25]];
      for (const [hx, hz, hs] of huts) {
        b.box(hx, 5.9, hz, hs, 1.0, hs, 0x92400e);
        b.box(hx, 6.9, hz, hs * 1.35, 0.55, hs * 1.35, 0xd97706);
        b.box(hx, 7.45, hz, hs * 0.85, 0.55, hs * 0.85, 0xb45309);
        b.box(hx, 8.0, hz, hs * 0.35, 0.4, hs * 0.35, 0x78350f);
      }
      // Carved wooden Waga ancestor totem poles standing sentinel near the village gate
      for (const wx of [-0.6, 0.0, 0.6]) {
        b.box(wx, 5.9, 1.5, 0.22, 1.25, 0.22, 0x78350f);
        b.box(wx, 7.15, 1.5, 0.26, 0.26, 0.26, 0xd97706);
      }
      return true;
    }

    case 'et5sofomarcaves': {
      // Subterranean karst limestone cathedral carved by the turquoise Weib River!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0e7490); // underground flowing Weib River
      b.box(0, 0.52, 0.4, 12.2, 0.12, 10.6, 0x06b6d4, { opacity: 0.78 });
      // Water-smoothed sandy travertine riverbanks inside the cavern
      b.box(-4.6, 0.55, 0.6, 3.2, 0.55, 10.2, 0xe7e5e4);
      b.box(4.6, 0.55, 0.6, 3.2, 0.55, 10.2, 0xd6d3d1);
      // Iconic Chamber of Columns: soaring smooth cream-white fluted karst limestone piers!
      const pillars: [number, number, number][] = [
        [-3.4, -2.4, 1.35], [0.0, -2.6, 1.45], [3.4, -2.4, 1.35],
        [-3.8, 1.4, 1.25], [3.8, 1.4, 1.25], [-1.8, 0.2, 1.05], [1.9, 0.4, 1.1],
      ];
      for (const [px, pz, pw] of pillars) {
        b.box(px, 0.6, pz, pw * 1.18, 0.9, pw * 1.18, 0xd6d3d1);
        b.box(px, 1.5, pz, pw * 0.86, 3.5, pw * 0.86, 0xf5f5f4); // smooth water-fluted limestone shaft
        b.box(px, 5.0, pz, pw * 1.25, 0.85, pw * 1.25, 0xe7e5e4); // vaulted capital flaring to ceiling
      }
      // Massive sculpted limestone cave arch roof & arid Oromia plateau crust above!
      b.box(0, 5.85, -1.0, 12.4, 1.15, 8.6, 0xd6d3d1);
      b.box(0, 7.0, -1.0, 11.8, 0.65, 7.8, 0xb45309); // warm arid red-earth plateau roof
      b.box(-2.8, 7.65, -1.4, 1.6, 0.7, 1.4, 0x65a30d); // surface acacia shrubs atop the cave
      b.box(3.2, 7.65, -2.0, 1.4, 0.65, 1.3, 0x4d7c0f);
      // Warm sunbeam shaft pouring through the cavern mouth onto the turquoise subterranean river!
      b.box(0.0, 0.65, 2.8, 3.4, 5.1, 1.8, 0xfef08a, { emissive: 0xfde047, emissiveIntensity: 0.32, opacity: 0.24 });
      return true;
    }

    case 'et5awashfalls': {
      // Deep dark columnar-basalt Rift Valley gorge split by the thundering Awash River!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0369a1); // churning lower gorge pool
      b.box(-4.4, 0.65, 1.4, 4.2, 3.8, 8.6, 0x292524); // sheer black west basalt canyon wall
      b.box(4.4, 0.65, 1.4, 4.2, 3.8, 8.6, 0x1c1917); // sheer black east basalt canyon wall
      b.box(0, 0.65, -3.2, 13.0, 3.6, 5.2, 0x292524); // upper volcanic river ledge
      // Golden savannah tabletop rims above the black volcanic gorge
      b.box(-4.4, 4.45, 1.4, 4.2, 0.45, 8.6, 0xca8a04);
      b.box(4.4, 4.45, 1.4, 4.2, 0.45, 8.6, 0xd97706);
      // Wide upper Awash River rushing toward the sheer volcanic ledge
      b.box(0, 4.25, -3.4, 5.4, 0.28, 4.8, 0x0284c7);
      // Thundering multi-ribbon Awash Waterfall plunging 30 m into the misty basalt chasm!
      b.box(-1.1, 0.75, -0.5, 1.7, 3.65, 0.6, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.3 });
      b.box(1.1, 0.75, -0.5, 1.7, 3.65, 0.6, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.3 });
      b.box(0, 0.8, 0.4, 4.0, 0.85, 1.6, 0xf8fafc, { opacity: 0.68 }); // roaring spray cloud
      // Flat-topped Ethiopian umbrella acacias shading the golden canyon rims
      const acacias: [number, number][] = [[-4.6, -1.6], [-4.2, 3.2], [4.5, 1.6]];
      for (const [ax, az] of acacias) {
        b.box(ax, 4.9, az, 0.34, 1.8, 0.34, 0x78350f);
        b.box(ax, 6.7, az, 2.5, 0.45, 2.2, 0x4d7c0f);
      }
      // Graceful Beisa Oryx with long straight horns standing on the eastern savannah rim
      b.box(4.0, 4.9, -2.4, 0.95, 0.55, 0.42, 0xd6d3d1);
      b.box(4.5, 5.45, -2.4, 0.32, 0.38, 0.3, 0xf8fafc);
      b.box(4.55, 5.83, -2.4, 0.1, 0.65, 0.24, 0x1e293b); // twin spear-like horns!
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
