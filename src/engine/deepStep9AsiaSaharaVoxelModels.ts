import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 9 — Bangladesh (8), Papua New Guinea (8), Sudan (8), Libya (8) = 32 models
export function buildDeepStep9AsiaSaharaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇧🇩 BANGLADESH (8)
    // ==========================================
    case 'bd9jatiyasangsad': {
      // Serene Crescent reflecting lake surrounding Louis Kahn's concrete parliament citadel
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.2, opacity: 0.92 });
      const conc = 0x94a3b8;
      const concDark = 0x64748b;
      const marble = 0xf8fafc;
      const brick = 0xb45309;
      const voidDark = 0x0f172a;
      // Red-brick South Plaza esplanade & grand ceremonial steps rising from the water
      b.box(0, 0.42, 0.2, 10.2, 0.55, 8.8, brick);
      b.box(0, 0.97, 3.8, 6.2, 0.32, 1.8, 0xd97706);
      // Four peripheral geometric concrete blocks framing the central octagonal assembly hall
      const wings: [number, number, number, number, number][] = [
        [0, -2.5, 4.4, 3.9, 2.2],
        [0, 2.5, 4.4, 3.9, 2.2],
        [-3.1, 0, 2.4, 3.9, 4.4],
        [3.1, 0, 2.4, 3.9, 4.4],
      ];
      for (const [wx, wz, ww, wh, wd] of wings) {
        b.box(wx, 0.97, wz, ww, wh, wd, conc);
        // Signature horizontal white marble pour-joint bands
        b.box(wx, 2.05, wz, ww + 0.08, 0.14, wd + 0.08, marble);
        b.box(wx, 3.25, wz, ww + 0.08, 0.14, wd + 0.08, marble);
        b.box(wx, 4.45, wz, ww + 0.08, 0.16, wd + 0.08, marble);
      }
      // Four corner cylindrical-stepped residential/office towers
      b.corners(2.65, 0.97, 2.1, 4.3, 2.1, concDark);
      b.corners(2.65, 2.35, 2.18, 0.14, 2.18, marble);
      b.corners(2.65, 3.75, 2.18, 0.14, 2.18, marble);
      // Iconic colossal geometric cutouts (circle, triangle, vertical slit) punched into the concrete faces!
      // Front monumental circular cutout (stacked voxel ring/disc recess)
      b.box(0, 2.25, 3.62, 1.55, 1.55, 0.18, voidDark);
      b.box(0, 2.5, 3.64, 1.85, 1.05, 0.16, voidDark);
      b.box(0, 2.0, 3.64, 1.05, 2.05, 0.16, voidDark);
      // Side triangular geometric cutouts
      b.box(-4.32, 2.1, 0, 0.18, 0.55, 1.85, voidDark);
      b.box(-4.32, 2.65, 0, 0.18, 0.55, 1.25, voidDark);
      b.box(-4.32, 3.2, 0, 0.18, 0.55, 0.65, voidDark);
      b.box(4.32, 2.1, 0, 0.18, 0.55, 1.85, voidDark);
      b.box(4.32, 2.65, 0, 0.18, 0.55, 1.25, voidDark);
      b.box(4.32, 3.2, 0, 0.18, 0.55, 0.65, voidDark);
      // Soaring central octagonal Assembly Chamber crown glowing softly at dusk
      b.box(0, 0.97, 0, 4.3, 5.4, 4.3, conc);
      b.box(0, 4.9, 0, 4.42, 0.16, 4.42, marble);
      b.box(0, 5.85, 0, 4.42, 0.16, 4.42, marble);
      b.box(0, 6.37, 0, 3.5, 0.65, 3.5, 0x475569);
      b.box(0, 6.52, 0, 2.4, 0.42, 2.4, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.45 });
      // Lush Sher-e-Bangla garden palms flanking the rear bank
      for (const [gx, gz] of [[-5.2, -4.4], [5.2, -4.4]] as [number, number][]) {
        b.box(gx, 0.42, gz, 1.8, 0.45, 1.8, 0x16a34a);
        b.box(gx, 0.87, gz, 0.28, 1.5, 0.28, 0x78350f);
        b.box(gx, 2.37, gz, 1.4, 0.8, 1.4, 0x15803d);
      }
      return true;
    }

    case 'bd9ratargulswamp': {
      // Mirror-smooth emerald-teal flooded monsoon waters of Sylhet's Ratargul Swamp Forest
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x0f766e, { emissive: 0x115e59, emissiveIntensity: 0.18, opacity: 0.92 });
      // Sunlit dappled water channels and floating water-lily pads
      b.box(0.4, 0.42, 0.4, 2.6, 0.08, 10.6, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.2, opacity: 0.85 });
      for (const [lx, lz] of [[-1.6, 3.4], [2.4, 2.6], [-0.8, -2.4], [1.8, -3.8]] as [number, number][]) {
        b.box(lx, 0.46, lz, 0.55, 0.08, 0.55, 0x4ade80);
      }
      // Gnarled submerged Koroch & Hijal trees rising straight out of the water!
      const swampTrees: [number, number, number, number][] = [
        [-4.5, -3.4, 3.4, 0x15803d], [-2.2, -4.0, 3.8, 0x166534], [-4.8, 0.2, 3.2, 0x14532d],
        [-2.8, 1.4, 3.6, 0x15803d], [-4.4, 3.6, 2.9, 0x16a34a], [3.6, -3.6, 3.5, 0x166534],
        [4.8, -0.6, 3.3, 0x15803d], [4.2, 3.0, 3.1, 0x14532d], [1.6, -4.4, 3.4, 0x16a34a],
      ];
      for (const [tx, tz, th, leafCol] of swampTrees) {
        // Buttressed flooded roots & leaning trunk
        b.box(tx, 0.45, tz, 0.68, 0.65, 0.68, 0x451a03);
        b.box(tx, 1.1, tz, 0.36, th * 0.65, 0.36, 0x5c3a21);
        const cy = 1.1 + th * 0.65;
        b.box(tx, cy, tz, 2.45, 0.95, 2.45, leafCol);
        b.box(tx, cy + 0.95, tz, 1.65, 0.65, 1.65, 0x22c55e);
      }
      // Iconic Ratargul Canopy Watchtower rising above the swamp treetops on right-center!
      b.box(2.4, 0.45, -0.8, 1.75, 0.45, 1.75, 0x94a3b8);
      for (const [cx, cz] of [[1.8, -1.4], [3.0, -1.4], [1.8, -0.2], [3.0, -0.2]] as [number, number][]) {
        b.box(cx, 0.9, cz, 0.24, 5.1, 0.24, 0xe2e8f0);
      }
      b.box(2.4, 3.2, -0.8, 1.65, 0.22, 1.65, 0xcbd5e1);
      b.box(2.4, 5.6, -0.8, 2.1, 0.35, 2.1, 0xf1f5f9);
      b.box(2.4, 5.95, -0.8, 2.1, 0.42, 0.16, 0xd97706);
      b.box(2.4, 5.95, -1.75, 2.1, 0.42, 0.16, 0xd97706);
      b.box(2.4, 6.75, -0.8, 2.35, 0.32, 2.35, 0x15803d); // sloped canopy roof
      // Two narrow hand-poled wooden country dinghies gliding down the flooded corridor
      for (const [bx, bz] of [[-0.2, 2.8], [0.9, -1.4]] as [number, number][]) {
        b.box(bx, 0.46, bz, 0.72, 0.34, 2.45, 0x78350f);
        b.box(bx, 0.78, bz - 0.15, 0.58, 0.42, 0.95, 0xd97706); // woven bamboo boat hood
        b.box(bx, 0.8, bz + 0.75, 0.28, 0.55, 0.28, 0xf8fafc); // boatman
      }
      // White Sylhet egrets perched atop the emerald boughs
      b.box(-2.8, 5.05, 1.4, 0.26, 0.42, 0.32, 0xf8fafc);
      b.box(4.8, 4.85, -0.6, 0.26, 0.42, 0.32, 0xf8fafc);
      return true;
    }

    case 'bd9saintmartins': {
      // Translucent turquoise Bay of Bengal waters surrounding Narikel Jinjira Coral Island
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x06b6d4, { emissive: 0x0284c7, emissiveIntensity: 0.2, opacity: 0.9 });
      // Shallow aquamarine coral reef shelf & white surf foam ring
      b.box(0, 0.42, -0.2, 9.8, 0.14, 8.2, 0x67e8f9, { opacity: 0.78 });
      // Main golden sand coral cay + Chera Dwip tidal sand spit
      b.box(-1.2, 0.42, -1.2, 6.8, 0.52, 5.4, 0xfde68a);
      b.box(-1.4, 0.94, -1.5, 5.2, 0.35, 3.8, 0x16a34a);
      b.box(3.4, 0.42, 1.8, 2.4, 0.38, 1.9, 0xfef08a); // Chera Dwip spit
      // Iconic dark volcanic-coral reef boulders lining Saint Martin's shore
      for (const [rx, rz, rs] of [
        [2.2, 0.6, 0.75], [3.8, 2.8, 0.85], [4.6, 1.2, 0.72],
        [-4.2, 2.2, 0.88], [-2.8, 3.2, 0.68], [0.8, 3.6, 0.75],
      ] as [number, number, number][]) {
        b.box(rx, 0.42, rz, rs, rs * 0.72, rs, 0x44403c);
        b.box(rx + 0.18, 0.42, rz + 0.22, 0.38, 0.35, 0.38, 0xf43f5e); // pink coral bloom
      }
      // Dense coconut palm grove ("Narikel Jinjira" = Coconut Island)
      const palms: [number, number, number][] = [
        [-3.2, -2.4, 3.1], [-1.2, -2.6, 3.6], [0.8, -2.0, 3.2],
        [-2.6, -0.2, 2.9], [-0.4, -0.6, 3.4], [3.5, 1.8, 2.3],
      ];
      for (const [px, pz, ph] of palms) {
        b.box(px, 1.15, pz, 0.3, ph * 0.55, 0.3, 0x78350f);
        b.box(px + 0.16, 1.15 + ph * 0.55, pz + 0.12, 0.26, ph * 0.45, 0.26, 0x92400e);
        const topY = 1.15 + ph;
        b.box(px + 0.2, topY, pz + 0.16, 1.95, 0.42, 1.95, 0x15803d);
        b.box(px + 0.2, topY + 0.42, pz + 0.16, 1.25, 0.32, 1.25, 0x22c55e);
        b.box(px + 0.32, topY - 0.22, pz + 0.26, 0.32, 0.28, 0.32, 0x713f12);
      }
      // Wooden island landing jetty extending into turquoise water
      b.box(2.8, 0.72, -1.8, 3.4, 0.18, 0.9, 0x92400e);
      for (const px of [1.6, 2.8, 4.0]) {
        b.box(px, 0.42, -2.15, 0.18, 0.45, 0.18, 0x5c3a21);
        b.box(px, 0.42, -1.45, 0.18, 0.45, 0.18, 0x5c3a21);
      }
      // Colorful Bengali wooden fishing trawler moored beside the jetty
      b.box(4.0, 0.44, -3.4, 2.35, 0.52, 0.85, 0x1d4ed8);
      b.box(4.0, 0.72, -3.4, 2.15, 0.2, 0.88, 0xef4444);
      b.box(3.8, 0.96, -3.4, 0.95, 0.55, 0.65, 0xfacc15);
      // Sea turtle swimming in the southern clear tidal lagoon
      b.box(-0.6, 0.46, 3.8, 0.78, 0.22, 0.58, 0x15803d);
      b.box(-0.15, 0.48, 3.8, 0.24, 0.18, 0.22, 0x4ade80);
      return true;
    }

    case 'bd9sajekvalley': {
      // Deep lush emerald Kasalong valley base
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x14532d);
      // Distant misty blue Mizoram & Konglak layered jungle ranges in the rear
      b.box(-3.8, 0.45, -4.4, 5.2, 3.8, 2.4, 0x1e3a5f);
      b.box(2.6, 0.45, -4.4, 6.2, 4.5, 2.4, 0x1e40af);
      b.box(0, 0.45, -3.2, 12.2, 2.4, 2.8, 0x166534);
      // Dramatic billowing white Dawn Cloud Sea floating across the valley slopes!
      const clouds: [number, number, number, number, number][] = [
        [-4.2, 1.35, 2.8, 3.8, 2.8], [-0.4, 1.15, 3.8, 4.4, 2.6], [3.8, 1.45, 2.6, 3.6, 2.8],
        [-4.8, 2.1, -1.8, 3.2, 2.4], [4.6, 2.0, -1.6, 3.4, 2.4], [0.2, 2.25, -2.6, 5.4, 2.0],
      ];
      for (const [cx, cy, cz, cw, cd] of clouds) {
        b.box(cx, cy, cz, cw, 0.75, cd, 0xf8fafc, { emissive: 0xe0f2fe, emissiveIntensity: 0.25, opacity: 0.92 });
        b.box(cx, cy + 0.75, cz, cw * 0.68, 0.48, cd * 0.68, 0xffffff, { opacity: 0.88 });
      }
      // Steep emerald Ruilui Hilltop Ridge rising proudly above the cloud sea!
      b.box(0, 0.45, -0.2, 9.6, 2.45, 4.4, 0x15803d);
      b.box(0, 2.9, -0.2, 8.2, 0.95, 3.2, 0x22c55e);
      // Winding paved Ruilui ridge lane & circular stone helipad viewpoint
      b.box(-0.6, 3.85, 0.1, 6.4, 0.14, 1.1, 0x64748b);
      b.box(3.4, 3.85, -0.1, 1.9, 0.18, 1.9, 0xe2e8f0);
      b.box(3.4, 4.03, -0.1, 0.95, 0.06, 0.22, 0xef4444); // H helipad cross
      b.box(3.4, 4.03, -0.1, 0.22, 0.06, 0.95, 0xef4444);
      // Colorful wooden-and-bamboo stilt hilltop eco-cottages lining the crest!
      const cottages: [number, number, number][] = [
        [-3.2, -0.7, 0xdc2626],
        [-1.1, -0.8, 0x0284c7],
        [1.1, -0.7, 0xeab308],
      ];
      for (const [hx, hz, roofCol] of cottages) {
        // Bamboo stilts
        b.box(hx - 0.65, 3.45, hz + 0.5, 0.16, 0.75, 0.16, 0x78350f);
        b.box(hx + 0.65, 3.45, hz + 0.5, 0.16, 0.75, 0.16, 0x78350f);
        // Timber cabin & warm glowing veranda window
        b.box(hx, 3.85, hz, 1.65, 1.15, 1.45, 0xb45309);
        b.box(hx, 4.18, hz + 0.74, 0.65, 0.52, 0.1, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.6 });
        // Pitched triangular highland roof
        b.box(hx, 5.0, hz, 1.95, 0.42, 1.75, roofCol);
        b.box(hx, 5.42, hz, 1.25, 0.38, 1.45, roofCol);
        b.box(hx, 5.8, hz, 0.55, 0.28, 1.15, roofCol);
      }
      return true;
    }

    case 'bd9panamcity': {
      // Historic Sonargaon earth & narrow canal moat bordering Panam Nagar
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x57534e);
      // Green moss-rimmed historic canal moat along the front edge
      b.box(0, 0.38, 4.4, 12.6, 0.16, 2.2, 0x0f766e, { emissive: 0x115e59, emissiveIntensity: 0.18, opacity: 0.9 });
      // Historic brick-paved Panam Lane stretching down the center
      b.box(0, 0.45, -0.4, 2.8, 0.22, 8.8, 0xd6d3d1);
      // Brick arched Panam entrance bridge crossing the front moat!
      b.box(0, 0.65, 4.4, 2.5, 0.42, 2.5, 0x9a3412);
      b.box(-1.15, 1.07, 4.4, 0.22, 0.48, 2.5, 0xb45309);
      b.box(1.15, 1.07, 4.4, 0.22, 0.48, 2.5, 0xb45309);
      // Symmetrical rows of ornate 2-story Indo-Saracenic red-brick merchant mansions lining both sides!
      const brick1 = 0x9a3412;
      const brick2 = 0xb45309;
      const plaster = 0xf5f5f4;
      const iron = 0x1e293b;
      for (const side of [-1, 1]) {
        const mx = side * 3.7;
        for (let i = 0; i < 3; i++) {
          const mz = -3.4 + i * 3.0;
          const h = i === 1 ? 3.85 : 3.25;
          b.box(mx, 0.45, mz, 3.6, h, 2.65, i % 2 === 0 ? brick1 : brick2);
          // Ornate white colonial cornice & rooftop balustrade parapet
          b.box(mx, 0.45 + h, mz, 3.78, 0.24, 2.78, plaster);
          b.box(mx, 0.69 + h, mz, 3.65, 0.38, 2.68, brick2);
          // Street-facing scalloped dark arched verandas & wrought-iron balconies
          const fx = mx - side * 1.82;
          b.box(fx, 0.85, mz - 0.65, 0.16, 1.15, 0.72, iron);
          b.box(fx, 0.85, mz + 0.65, 0.16, 1.15, 0.72, iron);
          b.box(fx, 2.25, mz - 0.65, 0.16, 1.05, 0.72, iron);
          b.box(fx, 2.25, mz + 0.65, 0.16, 1.05, 0.72, iron);
          // White Corinthian pilasters dividing the arches
          b.box(fx - side * 0.04, 0.65, mz, 0.2, h - 0.2, 0.24, plaster);
          b.box(fx - side * 0.04, 2.05, mz, 0.28, 0.22, 2.55, 0x334155); // iron balcony rail
        }
      }
      // Lush Bengali banyan & palm trees peeking behind the crumbling roofs
      for (const [tx, tz] of [[-5.6, -4.6], [5.6, -4.4], [-5.4, 2.4]] as [number, number][]) {
        b.box(tx, 0.45, tz, 0.32, 2.1, 0.32, 0x5c3a21);
        b.box(tx, 2.55, tz, 1.85, 1.35, 1.85, 0x15803d);
      }
      return true;
    }

    case 'bd9jaflongfoothills': {
      // Crystal-clear turquoise Piyain River flowing across the Sylhet foothills
      b.box(0, 0, 0, 13.0, 0.42, 11.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.22, opacity: 0.88 });
      // REAR SKYLINE: Towering misty emerald Khasi Hills escarpment of Meghalaya!
      b.box(-3.6, 0.42, -3.8, 5.6, 5.2, 3.6, 0x14532d);
      b.box(-3.8, 5.62, -4.2, 4.2, 1.45, 2.6, 0x166534);
      b.box(3.6, 0.42, -3.8, 5.6, 5.5, 3.6, 0x15803d);
      b.box(3.8, 5.92, -4.2, 4.0, 1.35, 2.4, 0x16a34a);
      b.box(0, 0.42, -4.4, 3.6, 4.6, 2.4, 0x166534);
      // Sparkling white mountain waterfall plunging down the Khasi cliff!
      b.box(2.4, 0.45, -2.05, 0.85, 4.45, 0.35, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(2.4, 0.45, -1.65, 1.45, 0.25, 0.95, 0xf8fafc, { opacity: 0.88 });
      // Iconic Dawki Steel Suspension Bridge spanning the upper mountain river gorge!
      b.box(-2.4, 2.5, -2.4, 0.55, 2.85, 0.55, 0x94a3b8);
      b.box(2.4, 2.5, -2.4, 0.55, 2.85, 0.55, 0x94a3b8);
      b.box(0, 3.1, -2.4, 5.6, 0.26, 0.65, 0x475569);
      // Stepped bridge suspension cables
      b.box(0, 3.75, -2.4, 1.8, 0.14, 0.14, 0xe2e8f0);
      b.box(-1.5, 4.35, -2.4, 1.4, 0.14, 0.14, 0xe2e8f0);
      b.box(1.5, 4.35, -2.4, 1.4, 0.14, 0.14, 0xe2e8f0);
      // Famous Jaflong shimmering multicolored river-stone pebble shoals!
      b.box(-3.6, 0.42, 2.4, 4.8, 0.42, 4.2, 0xd6d3d1);
      b.box(3.8, 0.42, 2.6, 4.4, 0.38, 3.8, 0xa8a29e);
      const stones: [number, number, number, number][] = [
        [-4.6, 1.8, 0.72, 0x78716c], [-3.2, 2.8, 0.62, 0xf5f5f4], [-2.2, 1.4, 0.55, 0x92400e],
        [-1.0, 3.8, 0.58, 0x64748b], [2.4, 2.2, 0.65, 0xe7e5e4], [3.6, 3.4, 0.75, 0x57534e],
        [4.8, 1.8, 0.62, 0xb45309], [0.4, 1.2, 0.52, 0x94a3b8],
      ];
      for (const [sx, sz, ss, sc] of stones) {
        b.box(sx, 0.65, sz, ss, ss * 0.6, ss, sc);
      }
      // Wooden stone-collector boats floating on transparent crystal waters
      b.box(-0.2, 0.44, 0.4, 0.75, 0.34, 2.2, 0x78350f);
      b.box(-0.2, 0.72, 0.4, 0.52, 0.25, 0.95, 0xd6d3d1); // piled river stones
      b.box(1.2, 0.44, 3.6, 2.1, 0.34, 0.72, 0x92400e);
      return true;
    }

    case 'bd9kantajewtemple': {
      // Tranquil Dinajpur emerald temple lawn & sandstone courtyard
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x15803d);
      b.box(0, 0.45, 0, 10.2, 0.32, 9.6, 0xd6d3d1);
      const terra = 0xb91c1c;
      const terraWarm = 0xc2410c;
      const relief = 0xea580c;
      const ochre = 0xd97706;
      const darkArch = 0x1c1917;
      // Raised stepped sandstone plinth supporting Kantajew Temple
      b.box(0, 0.77, 0, 7.8, 0.72, 7.8, 0xa8a29e);
      b.box(0, 0.77, 4.1, 2.2, 0.45, 0.85, 0xd6d3d1); // entrance steps
      // TIER 1: Ground-floor square terracotta pavilion sheathed in 15,000 relief plaques!
      b.box(0, 1.49, 0, 6.8, 2.35, 6.8, terra);
      // Intricate terracotta narrative relief bands wrapping all four walls
      b.box(0, 1.82, 0, 6.92, 0.22, 6.92, ochre);
      b.box(0, 2.85, 0, 6.92, 0.22, 6.92, relief);
      // Triple-arched Bengali portals on front & back faces
      for (const ax of [-1.65, 0, 1.65]) {
        b.box(ax, 1.65, 3.42, 1.05, 1.55, 0.16, darkArch);
        b.box(ax, 1.65, -3.42, 1.05, 1.55, 0.16, darkArch);
        b.box(3.42, 1.65, ax, 0.16, 1.55, 1.05, darkArch);
        b.box(-3.42, 1.65, ax, 0.16, 1.55, 1.05, darkArch);
      }
      // Sweeping curved Bengali chala cornice overhang (stepped higher at center, drooping at corners)
      b.box(0, 3.84, 0, 7.35, 0.28, 7.35, terraWarm);
      b.box(0, 4.12, 0, 5.8, 0.22, 5.8, relief);
      // Four ornate corner ratna turrets on Tier 1
      b.corners(2.95, 4.12, 0.85, 1.15, 0.85, terraWarm);
      b.corners(2.95, 5.27, 0.48, 0.52, 0.48, ochre);
      // TIER 2: Second stepped terracotta story with intricate friezes
      b.box(0, 4.34, 0, 4.7, 1.75, 4.7, terra);
      b.box(0, 5.15, 0, 4.82, 0.22, 4.82, ochre);
      for (const ax of [-0.95, 0.95]) {
        b.box(ax, 4.5, 2.38, 0.72, 1.05, 0.16, darkArch);
        b.box(2.38, 4.5, ax, 0.16, 1.05, 0.72, darkArch);
        b.box(-2.38, 4.5, ax, 0.16, 1.05, 0.72, darkArch);
      }
      b.box(0, 6.09, 0, 5.15, 0.26, 5.15, terraWarm);
      b.corners(1.95, 6.35, 0.65, 0.88, 0.65, terraWarm);
      b.corners(1.95, 7.23, 0.35, 0.42, 0.35, ochre);
      // TIER 3: Upper central sanctuary pavilion & curvilinear finial spire
      b.box(0, 6.35, 0, 2.65, 1.25, 2.65, terra);
      b.box(0, 7.6, 0, 2.9, 0.24, 2.9, relief);
      b.box(0, 7.84, 0, 1.45, 0.85, 1.45, terraWarm);
      b.box(0, 8.69, 0, 0.65, 0.65, 0.65, ochre);
      b.box(0, 9.34, 0, 0.24, 0.45, 0.24, 0xfacc15);
      return true;
    }

    case 'bd9kaptailake': {
      // Luminous turquoise Kaptai Lake reservoir weaving through Rangamati hills
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.22, opacity: 0.92 });
      // Twin forested emerald hill islands flanking the narrow fjord channel!
      b.box(-4.6, 0.42, -0.4, 3.8, 2.25, 7.8, 0x15803d);
      b.box(-4.8, 2.67, -1.2, 2.8, 1.35, 4.8, 0x16a34a);
      b.box(4.6, 0.42, -0.4, 3.8, 2.25, 7.8, 0x15803d);
      b.box(4.8, 2.67, -1.2, 2.8, 1.55, 4.8, 0x166534);
      // Distant verdant Chittagong Hill Tracts island in the background
      b.box(0, 0.42, -4.6, 5.2, 1.95, 2.4, 0x14532d);
      b.box(0, 2.37, -4.8, 3.2, 1.05, 1.6, 0x15803d);
      // CENTERPIECE: Iconic 335-foot Rangamati Hanging Bridge (Jhulonto Bridge) spanning the channel!
      // Twin crimson-and-white suspension pylons on each shore
      for (const px of [-3.2, 3.2]) {
        b.box(px, 2.45, 0.65, 0.45, 3.2, 0.35, 0xf8fafc);
        b.box(px, 2.45, 1.75, 0.45, 3.2, 0.35, 0xf8fafc);
        b.box(px, 5.25, 1.2, 0.48, 0.38, 1.55, 0xdc2626); // crimson top portal crossbar
        b.box(px, 4.15, 1.2, 0.36, 0.24, 1.4, 0xdc2626);
      }
      // Wooden-plank walkway deck with crisp white guardrails
      b.box(0, 2.55, 1.2, 6.8, 0.24, 1.15, 0xb45309);
      b.box(0, 2.79, 0.68, 6.4, 0.32, 0.1, 0xf8fafc);
      b.box(0, 2.79, 1.72, 6.4, 0.32, 0.1, 0xf8fafc);
      // Catenary crimson suspension cables sweeping gracefully between the twin pylons
      const cableSteps: [number, number][] = [
        [-2.4, 4.55], [-1.5, 3.85], [-0.5, 3.45], [0.5, 3.45], [1.5, 3.85], [2.4, 4.55],
      ];
      for (const [cx, cy] of cableSteps) {
        b.box(cx, cy, 0.68, 0.92, 0.14, 0.12, 0xdc2626);
        b.box(cx, cy, 1.72, 0.92, 0.14, 0.12, 0xdc2626);
        // Vertical suspender wires
        b.box(cx, 2.8, 0.68, 0.08, cy - 2.8, 0.08, 0xe2e8f0);
        b.box(cx, 2.8, 1.72, 0.08, cy - 2.8, 0.08, 0xe2e8f0);
      }
      // Golden Buddhist hill-tract pagoda perched atop the right forested knoll!
      b.box(4.8, 4.22, -1.6, 1.55, 1.05, 1.55, 0xf8fafc);
      b.box(4.8, 5.27, -1.6, 1.15, 0.72, 1.15, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.25 });
      b.box(4.8, 5.99, -1.6, 0.45, 0.82, 0.45, 0xf59e0b);
      // Colorful wooden Chakma tourist lake boats cruising beneath the Hanging Bridge
      b.box(-0.6, 0.44, 3.8, 2.25, 0.42, 0.85, 0x1d4ed8);
      b.box(-0.6, 0.86, 3.8, 1.35, 0.45, 0.75, 0xfacc15);
      b.box(1.1, 0.44, -1.8, 0.78, 0.38, 1.95, 0xef4444);
      return true;
    }

    // ==========================================
    // 🇵🇬 PAPUA NEW GUINEA (8)
    // ==========================================
    case 'pg9parliamenthaus': {
      // Manicured Waigani emerald lawns & ceremonial red-stone approach plaza
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x16a34a);
      b.box(0, 0.45, 1.4, 9.4, 0.28, 7.6, 0xd6d3d1);
      b.box(0, 0.73, 3.6, 3.2, 0.14, 3.2, 0xb91c1c); // ceremonial red walkway
      // REAR CIRCULAR HIGHLANDS ROUNDHOUSE LEGISLATIVE CHAMBER
      b.box(0, 0.45, -2.6, 5.8, 2.45, 4.2, 0xe7e5e4);
      b.box(0, 2.9, -2.6, 6.2, 0.65, 4.6, 0x78350f);
      b.box(0, 3.55, -2.6, 4.4, 0.58, 3.2, 0x92400e);
      b.box(0, 4.13, -2.6, 2.2, 0.45, 1.8, 0xb45309);
      // FRONT CENTERPIECE: Soaring 33 m Sepik Haus Tambaran Spirit-House Facade!
      // Deep timber base colonnade & carved wooden entrance portico
      b.box(0, 0.73, 0.8, 6.8, 2.1, 3.4, 0xf5f5f4);
      for (const px of [-2.8, -1.4, 1.4, 2.8]) {
        b.box(px, 0.73, 2.55, 0.36, 2.15, 0.36, 0x78350f);
      }
      b.box(0, 0.73, 2.52, 1.85, 1.65, 0.24, 0x1c1917); // dark carved doorway
      b.box(0, 2.45, 2.58, 4.4, 0.36, 0.32, 0xb45309); // monumental carved timber lintel
      // Iconic Steep Sweeping Triangular Haus Tambaran Roof rising sharply toward the front peak!
      const roofTiers: [number, number, number, number][] = [
        [2.83, 7.4, 0.72, 4.4],
        [3.55, 6.3, 0.72, 4.2],
        [4.27, 5.2, 0.72, 4.0],
        [4.99, 4.1, 0.72, 3.8],
        [5.71, 3.0, 0.72, 3.6],
        [6.43, 1.9, 0.72, 3.4],
        [7.15, 0.95, 0.78, 3.2],
      ];
      for (let i = 0; i < roofTiers.length; i++) {
        const [ry, rw, rh, rd] = roofTiers[i];
        const zShift = 0.8 + i * 0.14; // dramatic forward cant of the Haus Tambaran peak!
        b.box(0, ry, zShift, rw, rh, rd, i % 2 === 0 ? 0x5c3a21 : 0x78350f);
      }
      // Brilliant Polychrome Sepik Mosaic Gable Mural (gold, crimson, turquoise, ochre ancestral faces & birds of paradise!)
      b.box(0, 2.85, 3.02, 5.4, 0.65, 0.16, 0xd97706);
      b.box(0, 3.5, 3.16, 4.4, 0.65, 0.16, 0xdc2626);
      b.box(0, 4.15, 3.3, 3.4, 0.65, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.25 });
      b.box(0, 4.8, 3.44, 2.4, 0.65, 0.16, 0x0ea5e9);
      b.box(0, 5.45, 3.58, 1.5, 0.65, 0.16, 0xdc2626);
      b.box(0, 6.1, 3.72, 0.8, 0.65, 0.16, 0xfacc15);
      // Golden Bird-of-Paradise crest finial crowning the spire
      b.box(0, 7.93, 1.85, 0.35, 0.72, 0.35, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.4 });
      // Tropical Port Moresby palms flanking the parliament approach
      for (const px of [-5.2, 5.2]) {
        b.box(px, 0.45, 2.8, 0.28, 2.2, 0.28, 0x78350f);
        b.box(px, 2.65, 2.8, 1.55, 0.55, 1.55, 0x15803d);
      }
      return true;
    }

    case 'pg9mounthagen': {
      // Fertile emerald Wahgi Valley floor beneath the extinct Mount Hagen volcano
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x3f6212);
      // REAR SKYLINE: Misty 3,778 m Mount Hagen volcanic ridge draped in cloud wisps!
      b.box(-3.6, 0.45, -4.0, 5.4, 4.4, 3.2, 0x14532d);
      b.box(0.4, 0.45, -4.2, 5.8, 5.8, 3.4, 0x166534);
      b.box(0.4, 6.25, -4.3, 3.2, 1.15, 2.2, 0x475569);
      b.box(4.2, 0.45, -3.8, 4.6, 4.2, 3.0, 0x15803d);
      // Floating highland mist clouds hugging Mount Hagen's slopes
      b.box(-2.4, 4.4, -3.2, 3.4, 0.55, 1.2, 0xf8fafc, { opacity: 0.86 });
      b.box(3.0, 4.8, -3.0, 3.2, 0.55, 1.2, 0xf8fafc, { opacity: 0.86 });
      // Circular earthen Wahgi Sing-Sing ceremonial dance arena
      b.box(0, 0.45, 1.2, 8.6, 0.22, 6.8, 0xa16207);
      b.box(0, 0.67, 1.2, 7.4, 0.12, 5.6, 0x4d7c0f);
      // Traditional Western Highlands kunai-thatched roundhouses flanking the arena
      for (const [hx, hz] of [[-4.8, 0.4], [4.8, 0.6]] as [number, number][]) {
        b.box(hx, 0.45, hz, 1.95, 1.15, 1.95, 0x92400e);
        b.box(hx, 1.6, hz, 2.45, 0.55, 2.45, 0xc29b61);
        b.box(hx, 2.15, hz, 1.65, 0.52, 1.65, 0xa16207);
        b.box(hx, 2.67, hz, 0.78, 0.42, 0.78, 0x78350f);
      }
      // CENTERPIECE: Vibrant Papua New Guinean Sing-Sing Dancers with Towering Bird-of-Paradise Plumes!
      const dancers: [number, number, number, number][] = [
        [-2.4, 0.2, 0xdc2626, 0xfacc15],
        [-1.0, 1.8, 0xf59e0b, 0xef4444],
        [0.4, 0.6, 0xeab308, 0x16a34a],
        [1.8, 1.8, 0xdc2626, 0x38bdf8],
        [-0.4, 2.8, 0xf8fafc, 0x78716c], // Asaro Mudman dancer!
        [2.6, 0.2, 0xfacc15, 0xdc2626],
      ];
      for (const [dx, dz, plume1, plume2] of dancers) {
        b.box(dx, 0.79, dz, 0.48, 0.92, 0.42, 0x451a03); // dancer body
        b.box(dx, 1.71, dz, 0.42, 0.42, 0.42, 0x78350f); // painted face
        // Towering dramatic crescent headdress of bird-of-paradise feathers!
        b.box(dx, 2.13, dz, 1.15, 0.45, 0.26, plume1, { emissive: plume1, emissiveIntensity: 0.2 });
        b.box(dx, 2.58, dz, 0.78, 0.42, 0.22, plume2, { emissive: plume2, emissiveIntensity: 0.22 });
        // Hourglass kundu hand drum
        b.box(dx + 0.36, 1.15, dz + 0.24, 0.22, 0.52, 0.22, 0xb45309);
      }
      return true;
    }

    case 'pg9milnebay': {
      // Crystal-clear Coral Sea waters of Milne Bay & Alotau
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.2, opacity: 0.9 });
      // Translucent turquoise coral shoals with colorful submerged coral gardens
      b.box(1.4, 0.42, 1.8, 8.2, 0.14, 6.2, 0x38bdf8, { opacity: 0.78 });
      for (const [cx, cz, cc] of [
        [2.6, 3.6, 0xf43f5e], [4.2, 2.4, 0xf59e0b], [0.8, 4.2, 0xa855f7], [4.8, 0.6, 0x10b981],
      ] as [number, number, number][]) {
        b.box(cx, 0.44, cz, 0.68, 0.32, 0.68, cc);
      }
      // Steep lush rainforest Owen Stanley headland plunging into Milne Bay on the left-rear!
      b.box(-3.8, 0.42, -2.6, 5.2, 3.4, 5.8, 0x14532d);
      b.box(-4.2, 3.82, -3.2, 4.0, 1.85, 4.2, 0x15803d);
      b.box(2.6, 0.42, -4.0, 6.2, 2.45, 3.2, 0x166534);
      // Golden sand crescent beach & Massim stilt thatched village houses over the cove
      b.box(-1.6, 0.42, 0.6, 3.2, 0.35, 3.2, 0xfde68a);
      for (const [vx, vz] of [[-2.0, 1.2], [-0.4, -0.6]] as [number, number][]) {
        b.box(vx - 0.5, 0.42, vz, 0.16, 0.85, 0.16, 0x78350f);
        b.box(vx + 0.5, 0.42, vz, 0.16, 0.85, 0.16, 0x78350f);
        b.box(vx, 1.27, vz, 1.45, 0.92, 1.25, 0xb45309);
        b.box(vx, 2.19, vz, 1.85, 0.45, 1.65, 0xc29b61);
        b.box(vx, 2.64, vz, 1.15, 0.38, 1.15, 0xa16207);
      }
      // Swaying Milne Bay palms along the jungle fringe
      for (const [px, pz] of [[-2.6, 2.4], [1.8, -2.4], [4.4, -2.8]] as [number, number][]) {
        b.box(px, 0.77, pz, 0.26, 2.1, 0.26, 0x78350f);
        b.box(px + 0.18, 2.87, pz + 0.15, 1.65, 0.45, 1.65, 0x22c55e);
      }
      // CENTERPIECE: Grand Carved & Painted Massim Outrigger War Canoe with Upturned Prow!
      b.box(1.8, 0.46, 1.8, 3.8, 0.52, 0.75, 0x78350f);
      b.box(1.8, 0.78, 1.8, 3.4, 0.18, 0.78, 0xdc2626); // red-and-white Massim hull motifs
      b.box(1.8, 0.96, 1.8, 2.8, 0.12, 0.8, 0xf8fafc);
      // Tall curved carved prow boards at bow & stern
      b.box(-0.22, 0.72, 1.8, 0.35, 1.25, 0.22, 0xf8fafc);
      b.box(-0.22, 1.35, 1.8, 0.28, 0.42, 0.26, 0xdc2626);
      b.box(3.82, 0.72, 1.8, 0.32, 0.95, 0.22, 0xf8fafc);
      // Outrigger float & connecting booms
      b.box(1.8, 0.44, 3.05, 2.8, 0.24, 0.26, 0xd97706);
      b.box(1.0, 0.72, 2.42, 0.14, 0.12, 1.25, 0x92400e);
      b.box(2.6, 0.72, 2.42, 0.14, 0.12, 1.25, 0x92400e);
      return true;
    }

    case 'pg9tufifjords': {
      // Deep cobalt-indigo volcanic ria fjord channel winding into Cape Nelson!
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.22, opacity: 0.94 });
      // Bright turquoise fringing coral shelves hugging the base of the basalt sea walls
      b.box(-2.4, 0.42, 1.2, 1.6, 0.14, 7.6, 0x22d3ee, { opacity: 0.82 });
      b.box(2.4, 0.42, 1.2, 1.6, 0.14, 7.6, 0x22d3ee, { opacity: 0.82 });
      const basalt = 0x334155;
      const basaltDark = 0x1e293b;
      const jungle = 0x15803d;
      const canopy = 0x16a34a;
      // LEFT SHEER 150 m VOLCANIC BASALT FJORD CLIFF WALL
      b.box(-4.6, 0.42, -0.4, 3.8, 4.9, 9.8, basalt);
      b.box(-3.2, 0.42, -2.4, 2.2, 4.2, 5.2, basaltDark);
      b.box(-4.6, 5.32, -0.4, 4.0, 0.95, 10.0, jungle);
      b.box(-4.8, 6.27, -1.0, 3.0, 0.65, 7.8, canopy);
      // RIGHT SHEER 150 m VOLCANIC BASALT FJORD CLIFF WALL
      b.box(4.6, 0.42, -0.4, 3.8, 5.2, 9.8, basaltDark);
      b.box(3.2, 0.42, -2.0, 2.2, 4.5, 5.6, basalt);
      b.box(4.6, 5.62, -0.4, 4.0, 0.95, 10.0, jungle);
      b.box(4.8, 6.57, -0.8, 3.0, 0.65, 7.6, canopy);
      // Dramatic rear fjord headwall closing the deep volcanic inlet
      b.box(0, 0.42, -4.6, 5.4, 4.4, 2.4, basalt);
      b.box(0, 4.82, -4.6, 5.6, 0.95, 2.6, 0x14532d);
      // Silver tropical ribbon waterfall plunging straight down the rear basalt wall!
      b.box(0.6, 0.45, -3.32, 0.65, 4.35, 0.24, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(0.6, 0.45, -2.95, 1.25, 0.2, 0.72, 0xf8fafc, { opacity: 0.88 });
      // Scenic Tufi wooden cliffside resort bungalow perched on the right headland
      b.box(4.2, 6.57, 2.6, 1.85, 0.95, 1.55, 0x92400e);
      b.box(4.2, 7.52, 2.6, 2.25, 0.42, 1.95, 0xc29b61);
      // Slender Oro wooden outrigger canoe gliding smoothly up the calm fjord channel
      b.box(-0.2, 0.46, 2.6, 0.55, 0.34, 2.65, 0x92400e);
      b.box(0.68, 0.44, 2.6, 0.22, 0.2, 2.0, 0xd97706);
      b.box(0.25, 0.66, 2.0, 0.9, 0.1, 0.12, 0x78350f);
      b.box(0.25, 0.66, 3.2, 0.9, 0.1, 0.12, 0x78350f);
      return true;
    }

    case 'pg9kalibobolighthouse': {
      // Sparkling Bismarck Sea & Astrolabe Bay around Madang's coral peninsula
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.2, opacity: 0.92 });
      // White reef surf line wrapping Kalibobo Point
      b.box(-0.6, 0.42, -0.6, 8.8, 0.16, 7.8, 0xe0f2fe, { opacity: 0.82 });
      // Lush emerald Kalibobo coral headland park
      b.box(-0.8, 0.42, -0.8, 7.6, 0.68, 6.8, 0x16a34a);
      b.box(-0.8, 1.1, -0.8, 5.2, 0.35, 4.8, 0x22c55e);
      // CENTERPIECE: Iconic 28 m Gleaming White Fluted Kalibobo Coastwatchers Lighthouse!
      const white = 0xf8fafc;
      const lightSlate = 0xe2e8f0;
      // Stepped memorial octagonal pedestal & coastal plaque base
      b.box(-0.6, 1.45, -0.6, 2.6, 0.65, 2.6, lightSlate);
      b.box(-0.6, 2.1, -0.6, 1.95, 0.65, 1.95, white);
      // Slender tapering sculptural fluted white concrete shaft (vertical ribs on all 4 sides)
      b.box(-0.6, 2.75, -0.6, 1.35, 4.65, 1.35, white);
      b.box(-0.6, 2.75, -0.6, 1.58, 4.35, 0.42, lightSlate);
      b.box(-0.6, 2.75, -0.6, 0.42, 4.35, 1.58, lightSlate);
      // Flared mid-century white torch-crown gallery & glowing green-and-white maritime beacon!
      b.box(-0.6, 7.4, -0.6, 1.95, 0.45, 1.95, white);
      b.box(-0.6, 7.85, -0.6, 1.25, 0.92, 1.25, 0x4ade80, { emissive: 0x22c55e, emissiveIntensity: 0.85, opacity: 0.92 });
      b.box(-0.6, 8.77, -0.6, 1.45, 0.28, 1.45, white);
      b.box(-0.6, 9.05, -0.6, 0.22, 0.65, 0.22, 0x94a3b8);
      // Giant Madang rain trees, palms & bright red hibiscus shrubs shading Kalibobo Point
      for (const [tx, tz] of [[-3.4, -2.6], [-3.2, 1.2], [1.8, -2.8]] as [number, number][]) {
        b.box(tx, 1.1, tz, 0.34, 2.0, 0.34, 0x5c3a21);
        b.box(tx, 3.1, tz, 2.25, 0.78, 2.25, 0x15803d);
        b.box(tx, 3.88, tz, 1.45, 0.45, 1.45, 0x16a34a);
      }
      for (const [hx, hz] of [[-2.0, 1.6], [1.2, 1.4]] as [number, number][]) {
        b.box(hx, 1.1, hz, 0.72, 0.55, 0.72, 0x15803d);
        b.box(hx, 1.65, hz, 0.38, 0.24, 0.38, 0xef4444); // red hibiscus blooms
      }
      // White coastal vessel gliding past Kalibobo Point into Madang Harbour
      b.box(3.8, 0.46, 3.2, 2.25, 0.45, 0.85, 0xf8fafc);
      b.box(3.8, 0.91, 3.2, 0.95, 0.48, 0.62, 0x0284c7);
      return true;
    }

    case 'pg9tarivalley': {
      // Lush emerald highland floor of the mist-wrapped Tari Basin
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x15803d);
      // Sparkling highland mountain stream winding across the mossy meadow
      b.box(0.6, 0.38, 2.8, 12.2, 0.16, 1.45, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.2, opacity: 0.9 });
      // Steep mossy Tari Gap cloud-forest escarpment behind the basin
      b.box(-3.2, 0.45, -3.6, 6.2, 3.6, 3.8, 0x14532d);
      b.box(3.2, 0.45, -3.6, 6.2, 4.2, 3.8, 0x166534);
      // Floating silvery cloud-forest mist banks weaving through the upper trees
      b.box(-2.8, 4.4, -3.0, 4.6, 0.58, 1.6, 0xf8fafc, { opacity: 0.85 });
      b.box(2.8, 4.8, -2.8, 4.4, 0.58, 1.6, 0xf8fafc, { opacity: 0.85 });
      // Towering mossy montane cloud-forest trees & giant tree ferns
      const forest: [number, number, number][] = [
        [-4.4, -2.0, 3.4], [-2.0, -2.4, 4.1], [0.8, -2.8, 3.8],
        [4.2, -1.8, 3.5], [-4.8, 1.0, 2.8], [4.8, 1.2, 2.7],
      ];
      for (const [tx, tz, th] of forest) {
        b.box(tx, 0.45, tz, 0.42, th, 0.42, 0x451a03);
        b.box(tx, 0.45 + th * 0.55, tz, 0.65, 0.45, 0.65, 0x65a30d); // hanging green moss
        b.box(tx, 0.45 + th, tz, 2.45, 0.95, 2.45, 0x15803d);
        b.box(tx, 1.4 + th, tz, 1.55, 0.55, 1.55, 0x4ade80);
      }
      // Radiant Bird of Paradise (iridescent gold, emerald & long ribbon tail) perched high!
      b.box(-2.0, 6.1, -2.4, 0.52, 0.42, 0.42, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.4 });
      b.box(-1.6, 6.3, -2.4, 0.32, 0.28, 0.28, 0x10b981);
      b.box(-2.65, 5.95, -2.4, 0.95, 0.14, 0.18, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.4 }); // ribbon tail
      // Traditional kunai-grass thatched Huli highland timber lodges
      for (const [hx, hz] of [[-1.6, 0.4], [2.4, 0.2]] as [number, number][]) {
        b.box(hx, 0.45, hz, 2.2, 1.1, 1.85, 0x78350f);
        b.box(hx, 1.55, hz, 2.65, 0.55, 2.25, 0xc29b61);
        b.box(hx, 2.1, hz, 1.75, 0.52, 1.55, 0xa16207);
        b.box(hx, 0.65, hz + 0.94, 0.52, 0.68, 0.12, 0x1c1917);
      }
      // Iconic Huli Wigmen in yellow-ochre face paint & sweeping crescent floral wigs!
      for (const [wx, wz] of [[-0.2, 1.4], [1.0, 1.6]] as [number, number][]) {
        b.box(wx, 0.45, wz, 0.44, 0.92, 0.38, 0x5c3a21);
        b.box(wx, 1.37, wz, 0.38, 0.38, 0.38, 0xfacc15); // bright yellow ochre face paint
        b.box(wx, 1.75, wz, 1.15, 0.42, 0.48, 0x1c1917); // crescent sculpted Huli wig
        b.box(wx, 2.17, wz, 0.95, 0.22, 0.38, 0xfacc15); // yellow everlasting daisies & red plumes
        b.box(wx, 2.39, wz, 0.52, 0.24, 0.22, 0xdc2626);
      }
      return true;
    }

    case 'pg9manusreef': {
      // Crystal-clear equatorial Admiralty Islands turquoise reef sea
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.22, opacity: 0.9 });
      // Luminous shallow emerald-aquamarine barrier reef plateau
      b.box(0.4, 0.42, 0.4, 10.6, 0.14, 9.2, 0x5eead4, { opacity: 0.78 });
      // Lush emerald Manus coral cay crowned with rainforest palms on the left-rear
      b.box(-2.8, 0.42, -2.2, 5.2, 0.55, 4.4, 0xfef08a);
      b.box(-2.8, 0.97, -2.2, 4.1, 0.48, 3.4, 0x10b981);
      for (const [px, pz, ph] of [[-3.8, -2.8, 2.8], [-2.0, -2.4, 3.3], [-3.2, -1.2, 2.5]] as [number, number, number][]) {
        b.box(px, 1.45, pz, 0.28, ph, 0.28, 0x78350f);
        b.box(px, 1.45 + ph, pz, 1.85, 0.52, 1.85, 0x15803d);
        b.box(px, 1.97 + ph, pz, 1.15, 0.36, 1.15, 0x10b981);
      }
      // Traditional Manus overwater timber stilt lagoon houses linked by wooden walkway
      b.box(1.4, 1.05, -2.0, 3.6, 0.16, 0.65, 0x92400e); // wooden pier
      for (const [hx, hz] of [[2.8, -2.2], [3.6, -0.2]] as [number, number][]) {
        b.box(hx - 0.65, 0.42, hz - 0.5, 0.16, 0.85, 0.16, 0x5c3a21);
        b.box(hx + 0.65, 0.42, hz - 0.5, 0.16, 0.85, 0.16, 0x5c3a21);
        b.box(hx - 0.65, 0.42, hz + 0.5, 0.16, 0.85, 0.16, 0x5c3a21);
        b.box(hx + 0.65, 0.42, hz + 0.5, 0.16, 0.85, 0.16, 0x5c3a21);
        b.box(hx, 1.27, hz, 1.65, 0.95, 1.45, 0xb45309);
        b.box(hx, 2.22, hz, 2.05, 0.45, 1.85, 0xd97706);
        b.box(hx, 2.67, hz, 1.25, 0.36, 1.25, 0xa16207);
      }
      // Vibrant submerged multi-colored equatorial coral gardens across the foreground shelf!
      const corals: [number, number, number, number][] = [
        [-3.8, 2.6, 0.95, 0xf43f5e], [-2.2, 3.8, 0.82, 0xa855f7], [0.2, 3.2, 0.88, 0xf97316],
        [2.6, 3.6, 0.92, 0xfacc15], [4.4, 2.2, 0.85, 0xec4899], [-0.8, 1.2, 0.72, 0x10b981],
      ];
      for (const [cx, cz, cs, cc] of corals) {
        b.box(cx, 0.46, cz, cs, cs * 0.58, cs, cc, { emissive: cc, emissiveIntensity: 0.15 });
      }
      // TWO Iconic Emerald & Hawksbill Sea Turtles gliding gracefully above the Manus reef!
      for (const [tx, tz, scale] of [[-0.6, 2.6, 1.0], [2.4, 1.6, 0.85]] as [number, number, number][]) {
        b.box(tx, 0.72, tz, 1.05 * scale, 0.28 * scale, 0.82 * scale, 0x15803d); // patterned carapace
        b.box(tx, 0.95, tz, 0.68 * scale, 0.14 * scale, 0.52 * scale, 0x4ade80);
        b.box(tx + 0.68 * scale, 0.74, tz, 0.36 * scale, 0.22 * scale, 0.3 * scale, 0x16a34a); // head
        b.box(tx + 0.2 * scale, 0.72, tz + 0.62 * scale, 0.45 * scale, 0.12 * scale, 0.52 * scale, 0x166534); // front flipper
        b.box(tx + 0.2 * scale, 0.72, tz - 0.62 * scale, 0.45 * scale, 0.12 * scale, 0.52 * scale, 0x166534);
      }
      return true;
    }

    case 'pg9dukeofyork': {
      // Sparkling aquamarine St. George's Channel surrounding the Duke of York Coral Atoll!
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.2, opacity: 0.9 });
      // Wide luminous turquoise atoll reef shallows
      b.box(0, 0.42, 0, 11.2, 0.14, 9.4, 0x67e8f9, { opacity: 0.8 });
      // TWIN LOW-LYING CORAL CAYS connected by a sweeping powdery-white coral sandbar spit!
      // Western main cay
      b.box(-3.2, 0.42, -1.6, 4.4, 0.45, 4.0, 0xfefce8);
      b.box(-3.2, 0.87, -1.6, 3.2, 0.35, 2.8, 0x22c55e);
      // Sweeping curved white sandbar linking the two coral isles
      b.box(-0.6, 0.42, -0.4, 2.4, 0.32, 1.35, 0xfefce8);
      b.box(1.2, 0.42, 0.6, 2.2, 0.32, 1.35, 0xfefce8);
      // Eastern palm islet
      b.box(3.4, 0.42, 1.4, 3.6, 0.42, 3.2, 0xfefce8);
      b.box(3.4, 0.84, 1.4, 2.4, 0.32, 2.2, 0x16a34a);
      // Coconut palms crowning both coral cays
      for (const [px, pz, ph] of [
        [-4.0, -2.0, 2.8], [-2.4, -1.8, 3.2], [-3.2, -0.8, 2.5],
        [3.0, 1.2, 2.9], [4.0, 1.8, 2.4],
      ] as [number, number, number][]) {
        b.box(px, 1.15, pz, 0.26, ph, 0.26, 0x78350f);
        b.box(px + 0.16, 1.15 + ph, pz + 0.12, 1.75, 0.44, 1.75, 0x15803d);
        b.box(px + 0.16, 1.59 + ph, pz + 0.12, 1.05, 0.3, 1.05, 0x22c55e);
      }
      // Thatched Tolai beachfront shelter on the western cay
      b.box(-2.4, 0.87, -0.4, 1.35, 0.78, 1.15, 0xb45309);
      b.box(-2.4, 1.65, -0.4, 1.75, 0.42, 1.55, 0xc29b61);
      // Sleek Tolai wooden outrigger sailing across the sheltered southern lagoon
      b.box(-1.6, 0.46, 3.2, 2.45, 0.38, 0.62, 0x92400e);
      b.box(-1.6, 0.84, 3.2, 0.12, 1.95, 0.12, 0x78350f); // mast
      b.box(-1.1, 1.25, 3.2, 1.05, 1.35, 0.1, 0xf8fafc); // white sail
      // Playful pair of grey spinner dolphins leaping out of St. George's Channel!
      for (const [dx, dy, dz] of [[2.6, 0.85, -2.6], [3.8, 1.05, -2.0]] as [number, number, number][]) {
        b.box(dx, dy, dz, 0.95, 0.34, 0.34, 0x64748b);
        b.box(dx - 0.42, dy - 0.18, dz, 0.32, 0.22, 0.42, 0x475569);
        b.box(dx, 0.44, dz, 0.72, 0.14, 0.72, 0xe0f2fe, { opacity: 0.85 }); // splash ring
      }
      return true;
    }

    // ==========================================
    // 🇸🇩 SUDAN (8)
    // ==========================================
    case 'sd9musawwaratsufra': {
      // Sun-drenched golden Butana savanna desert bowl
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xd9a86c);
      const sand = 0xd6b078;
      const sandWarm = 0xc29359;
      const sandDark = 0xa17642;
      const shadow = 0x292524;
      // Monumental Great Enclosure outer labyrinthine sandstone courtyard walls
      b.box(-1.2, 0.45, -1.0, 8.6, 1.45, 7.2, sandWarm);
      b.box(-1.2, 0.65, -1.0, 7.6, 1.32, 6.2, 0xe7c896); // hollowed interior courtyard floor
      // Central raised Kushite Sanctuary Terrace & Iconic Inclined Pilgrimage Ramp!
      b.box(-1.6, 0.75, -1.6, 4.4, 1.15, 3.8, sand);
      // Sloping sandstone ramp ascending to the raised temple terrace
      b.box(1.1, 0.75, -1.6, 1.4, 0.45, 1.25, sandDark);
      b.box(0.55, 0.75, -1.6, 1.1, 0.85, 1.25, sandWarm);
      // Standing fluted Kushite lotus sandstone columns lining the central sanctuary
      const cols: [number, number][] = [
        [-3.2, -2.8], [-1.8, -2.8], [-0.4, -2.8],
        [-3.2, -0.4], [-1.8, -0.4], [-0.4, -0.4],
      ];
      for (const [cx, cz] of cols) {
        b.box(cx, 1.9, cz, 0.44, 2.35, 0.44, sand);
        b.box(cx, 4.25, cz, 0.62, 0.28, 0.62, sandWarm); // carved lotus capital
      }
      // Broken lintel architrave spanning the rear columns
      b.box(-1.8, 4.53, -2.8, 3.6, 0.36, 0.58, sandDark);
      // Restored Lion Temple of Apedemak with Kushite pylon gateway on the right-rear
      b.box(4.2, 0.45, -2.4, 2.4, 2.25, 2.8, sand);
      b.box(3.45, 0.45, -0.95, 0.85, 2.75, 0.55, sandWarm); // left pylon
      b.box(4.95, 0.45, -0.95, 0.85, 2.75, 0.55, sandWarm); // right pylon
      b.box(4.2, 2.25, -0.95, 2.35, 0.42, 0.52, sandDark); // lintel
      b.box(4.2, 0.65, -0.95, 0.85, 1.6, 0.22, shadow);
      // SIGNATURE JEWEL: Monumental Carved Sandstone Kushite Elephant Statue!
      b.box(3.4, 0.45, 2.4, 2.2, 0.45, 1.6, sandDark); // sculpted pedestal
      b.box(3.4, 0.9, 2.4, 1.55, 1.25, 0.92, sand); // massive sandstone elephant body
      b.box(2.5, 1.35, 2.4, 0.68, 0.88, 0.82, sandWarm); // elephant head & wide ears
      b.box(2.1, 0.95, 2.4, 0.28, 0.72, 0.26, sand); // curved trunk
      b.box(2.2, 1.22, 2.66, 0.42, 0.14, 0.14, 0xf8fafc); // ivory tusks
      b.box(2.2, 1.22, 2.14, 0.42, 0.14, 0.14, 0xf8fafc);
      // Desert acacia scrub dotting the Butana horizon
      b.box(-5.0, 0.45, 3.8, 0.24, 1.15, 0.24, 0x5c3a21);
      b.box(-5.0, 1.6, 3.8, 1.45, 0.35, 1.45, 0x4d7c0f);
      return true;
    }

    case 'sd9olddongola': {
      // Sparkling blue Nile River hugging the western desert bluff of Old Dongola
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xd9a86c);
      b.box(-4.6, 0.36, 0, 3.8, 0.18, 11.6, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.22, opacity: 0.92 });
      // Green palm strip along the fertile Nile bank
      b.box(-2.4, 0.45, 0, 0.95, 0.25, 11.2, 0x16a34a);
      for (const pz of [-3.8, 0.4, 3.8]) {
        b.box(-2.4, 0.7, pz, 0.22, 1.65, 0.22, 0x78350f);
        b.box(-2.4, 2.35, pz, 1.25, 0.42, 1.25, 0x15803d);
      }
      // Steep ochre sandstone Nile cliff supporting the medieval Makuria Citadel!
      b.box(1.8, 0.45, -0.4, 8.2, 1.55, 9.6, 0xb4844c);
      b.box(2.6, 2.0, -1.6, 6.4, 0.85, 6.4, 0xc99c63);
      // LEFT-FRONT OF BLUFF: Iconic Medieval Church of the Granite Columns!
      b.box(0.4, 2.0, 2.0, 4.6, 0.45, 4.2, 0xa8a29e); // stone church pavement
      // Sixteen standing rose-pink monolithic granite pillars with carved Byzantine-Nubian capitals!
      const roseGranite = 0xd97757;
      const capital = 0xe7e5e4;
      for (const gx of [-1.2, -0.1, 1.0, 2.1]) {
        for (const gz of [0.6, 1.9, 3.2]) {
          const h = (gx + gz) % 2 === 0 ? 2.55 : 2.15;
          b.box(gx, 2.45, gz, 0.34, h, 0.34, roseGranite);
          b.box(gx, 2.45 + h, gz, 0.52, 0.28, 0.52, capital);
        }
      }
      // RIGHT-REAR CROWN: Monumental 9th-Century Two-Story Red-Brick Makuria Royal Throne Hall!
      const mudBrick = 0xa15532;
      const brickLight = 0xc27849;
      b.box(3.4, 2.85, -2.2, 4.2, 3.35, 3.8, mudBrick);
      b.box(3.4, 6.2, -2.2, 4.4, 0.32, 4.0, brickLight); // crenellated cornice
      // Tapering buttress pilasters & tall medieval arched windows
      for (const wx of [2.1, 3.4, 4.7]) {
        b.box(wx, 4.65, -0.26, 0.52, 0.95, 0.16, 0x1c1917);
        b.box(wx, 3.35, -0.26, 0.45, 0.72, 0.16, 0x1c1917);
      }
      // Grand external ceremonial brick stairway climbing to the upper Throne Hall
      b.box(0.85, 2.85, -2.2, 1.05, 1.15, 1.25, brickLight);
      b.box(1.15, 4.0, -2.2, 0.65, 1.05, 1.25, mudBrick);
      return true;
    }

    case 'sd9nuripyramids': {
      // Wind-rippled golden Nubian sands of Nuri near Jebel Barkal
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xe6be7a);
      // Soft wind-blown sand dunes & distant green Nile palm strip at the rear
      b.box(0, 0.45, -4.8, 12.6, 0.35, 1.6, 0x15803d);
      for (const px of [-4.4, -1.8, 1.6, 4.4]) {
        b.box(px, 0.8, -4.8, 0.22, 1.45, 0.22, 0x78350f);
        b.box(px, 2.25, -4.8, 1.15, 0.38, 1.15, 0x16a34a);
      }
      const stone1 = 0xb47b44;
      const stone2 = 0x9a6332;
      const stoneTop = 0xc9965b;
      // Helper to build authentic steep-angled 68° Napatan Kushite stepped sandstone pyramids!
      const buildKushPyramid = (px: number, pz: number, baseW: number, tiers: number, hasChapel: boolean) => {
        const tierH = 0.65;
        for (let t = 0; t < tiers; t++) {
          const w = baseW * (1 - (t / (tiers + 0.6)) * 0.82);
          b.box(px, 0.45 + t * tierH, pz, w, tierH, w, t % 2 === 0 ? stone1 : stone2);
        }
        // Weathered flat sandstone cap typical of Nuri's ancient royal tombs
        const topW = baseW * 0.22;
        b.box(px, 0.45 + tiers * tierH, pz, topW, 0.45, topW, stoneTop);
        if (hasChapel) {
          // Eastern mortuary offering chapel with twin miniature pylon portal
          const cz = pz + baseW * 0.5 + 0.55;
          b.box(px, 0.45, cz, baseW * 0.42, 1.15, 1.1, stoneTop);
          b.box(px - baseW * 0.14, 0.45, cz + 0.55, 0.42, 1.45, 0.32, stone1);
          b.box(px + baseW * 0.14, 0.45, cz + 0.55, 0.42, 1.45, 0.32, stone1);
          b.box(px, 0.55, cz + 0.55, 0.42, 0.95, 0.18, 0x1c1917);
        }
      };
      // CENTERPIECE: Colossal Weathered Royal Pyramid of Pharaoh Taharqa (Nuri 1)!
      buildKushPyramid(-2.2, -0.6, 4.4, 9, true);
      // Flanking steep Napatan Royal Pyramids of Kushite Kings & Queens!
      buildKushPyramid(2.4, -1.2, 3.0, 7, true);
      buildKushPyramid(4.4, 1.6, 2.2, 6, false);
      buildKushPyramid(0.6, 2.4, 2.4, 6, true);
      buildKushPyramid(-4.6, 2.6, 1.9, 5, false);
      return true;
    }

    case 'sd9jebelmarra': {
      // Terraced cool mountain foothills of Central Darfur rising to the 3,042 m Deriba Caldera!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0x4d7c0f);
      const rock1 = 0x78716c;
      const rock2 = 0x92400e;
      const rim = 0xa8a29e;
      // Broad volcanic mountain base with lush terraced green flanks
      b.box(0, 0.45, 0, 11.4, 1.15, 10.2, 0x3f6212);
      b.box(0, 1.6, 0, 10.2, 1.15, 9.0, rock2);
      // Dramatic circular 5-km-wide Deriba Caldera Rim Wall framing the depressed volcanic bowl!
      b.box(0, 2.75, -3.6, 9.2, 2.45, 1.9, rock1); // north rim (3,042 m summit!)
      b.box(-1.8, 5.2, -3.8, 3.4, 0.95, 1.4, rim); // highest summit peak
      b.box(0, 2.75, 3.6, 9.2, 1.55, 1.6, rock1); // lower front rim so twin lakes shine clearly!
      b.box(-4.2, 2.75, 0, 1.9, 2.15, 7.6, rock2); // west rim
      b.box(4.2, 2.75, 0, 1.9, 2.25, 7.6, rock1); // east rim
      // Depressed caldera floor
      b.box(0, 2.45, 0, 6.8, 0.45, 5.6, 0xc29b61);
      // TWIN VOLCANIC CRATER LAKE #1 (LEFT): Wide Milky-Turquoise Outer Caldera Lake!
      b.box(-1.4, 2.85, 0.2, 3.5, 0.24, 3.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35, opacity: 0.92 });
      b.box(-1.4, 3.09, 0.2, 2.2, 0.08, 2.4, 0x67e8f9, { opacity: 0.85 });
      // TWIN VOLCANIC CRATER LAKE #2 (RIGHT): Steep Nested Inner Volcanic Cinder Cone with Cobalt Lake!
      b.box(1.9, 2.85, -0.3, 2.85, 1.15, 2.85, 0x57534e);
      b.box(1.9, 4.0, -0.3, 2.35, 0.65, 2.35, 0x44403c);
      // Deep cobalt-blue nested crater lake gleaming inside the inner cinder cone!
      b.box(1.9, 4.58, -0.3, 1.55, 0.22, 1.55, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.48, opacity: 0.95 });
      // Cool Darfur highland mist wisps drifting across the summit rim
      b.box(2.4, 5.2, -3.6, 2.8, 0.42, 1.1, 0xf8fafc, { opacity: 0.85 });
      return true;
    }

    case 'sd9dinderpark': {
      // Sunlit golden Sahelian savanna of Sennar's Dinder National Park
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xc9a35b);
      // Winding seasonal Dinder River & lush green Oxbow "Maya" wetland oasis!
      b.box(-2.8, 0.38, -3.4, 7.2, 0.16, 2.2, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.2, opacity: 0.9 });
      b.box(1.6, 0.38, 0.8, 5.4, 0.16, 4.6, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.22, opacity: 0.9 });
      // Lush emerald maya reed meadow bordering the oxbow pool
      b.box(1.6, 0.45, 0.8, 6.4, 0.14, 5.6, 0x4d7c0f);
      b.box(1.6, 0.5, 0.8, 4.6, 0.14, 3.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.22, opacity: 0.92 });
      // Iconic flat-topped African umbrella acacia woodlands shading the savanna!
      const acacias: [number, number, number][] = [
        [-4.2, -1.6, 2.6], [-2.2, 2.6, 2.9], [4.6, -3.4, 2.5], [4.8, 3.6, 2.2],
      ];
      for (const [ax, az, ah] of acacias) {
        b.box(ax, 0.45, az, 0.3, ah, 0.3, 0x5c3a21);
        b.box(ax, 0.45 + ah, az, 2.85, 0.45, 2.45, 0x3f6212);
        b.box(ax, 0.9 + ah, az, 1.95, 0.28, 1.75, 0x65a30d);
      }
      // Herd of graceful Sudan Roan Antelope grazing near the maya!
      for (const [rx, rz] of [[-3.6, 1.2], [-2.4, 0.2]] as [number, number][]) {
        b.box(rx, 0.85, rz, 1.15, 0.58, 0.48, 0x92400e); // body
        b.box(rx - 0.35, 0.45, rz, 0.16, 0.45, 0.42, 0x78350f); // legs
        b.box(rx + 0.35, 0.45, rz, 0.16, 0.45, 0.42, 0x78350f);
        b.box(rx + 0.55, 1.25, rz, 0.36, 0.52, 0.32, 0x78350f); // neck & head
        b.box(rx + 0.45, 1.75, rz, 0.12, 0.42, 0.28, 0x1c1917); // sweeping curved horns
      }
      // Golden Dinder Savanna Lion resting on a warm termite mound!
      b.box(-4.2, 0.45, 3.6, 1.85, 0.55, 1.65, 0xb45309);
      b.box(-4.2, 1.0, 3.6, 1.15, 0.58, 0.52, 0xd97706);
      b.box(-3.6, 1.12, 3.6, 0.55, 0.72, 0.66, 0x78350f); // thick dark mane
      // Tall white-and-gold Black-Crowned Cranes wading in the shallow maya wetland!
      for (const [cx, cz] of [[0.8, 1.4], [2.4, 0.4]] as [number, number][]) {
        b.box(cx, 0.62, cz, 0.14, 0.55, 0.14, 0x1c1917);
        b.box(cx, 1.12, cz, 0.45, 0.32, 0.28, 0xf8fafc);
        b.box(cx + 0.2, 1.42, cz, 0.18, 0.28, 0.18, 0x1c1917);
        b.box(cx + 0.2, 1.7, cz, 0.22, 0.16, 0.22, 0xfacc15); // golden feather crown
      }
      return true;
    }

    case 'sd9kassalataka': {
      // Sunlit eastern Sudan ochre plain framing the lush Gash date-palm oasis
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xdeb878);
      // CENTERPIECE: Smooth Exfoliated Rose-Pink Granite Monolith Domes of Jebel Taka & Jebel Totil!
      const pink1 = 0xd97757;
      const pink2 = 0xea8c6b;
      const pinkLight = 0xf4a98e;
      const pinkDark = 0xb85d40;
      // Helper for smooth rounded Precambrian granite whaleback dome!
      const buildGraniteDome = (dx: number, dz: number, w: number, h: number, d: number) => {
        b.box(dx, 0.45, dz, w, h * 0.48, d, pink1);
        b.box(dx, 0.45 + h * 0.48, dz, w * 0.86, h * 0.28, d * 0.86, pink2);
        b.box(dx, 0.45 + h * 0.76, dz, w * 0.66, h * 0.16, d * 0.66, pinkLight);
        b.box(dx, 0.45 + h * 0.92, dz, w * 0.42, h * 0.08, d * 0.42, pinkLight);
      };
      // Iconic towering twin smooth domes of Jebel Totil & sheer Jebel Taka ridge!
      buildGraniteDome(-2.4, -2.2, 4.8, 6.2, 4.4);
      buildGraniteDome(2.2, -2.4, 5.2, 7.2, 4.6);
      buildGraniteDome(4.6, -0.4, 2.8, 4.2, 3.4);
      // Dark weathered vertical water-streak bands typical of Kassala's granite faces
      b.box(1.8, 0.45, -0.05, 0.55, 4.8, 0.18, pinkDark);
      b.box(-2.0, 0.45, 0.05, 0.5, 4.2, 0.18, pinkDark);
      // Lush emerald mango & date-palm orchards of Totil at the foot of the pink domes!
      b.box(-1.6, 0.45, 2.6, 6.8, 0.25, 3.8, 0x16a34a);
      for (const [px, pz, ph] of [[-4.2, 2.4, 2.2], [-2.6, 3.4, 2.5], [-0.4, 3.2, 2.3], [-4.6, 0.4, 2.0]] as [number, number, number][]) {
        b.box(px, 0.7, pz, 0.24, ph, 0.24, 0x78350f);
        b.box(px, 0.7 + ph, pz, 1.45, 0.48, 1.45, 0x15803d);
      }
      // Gleaming white domed Khatmiyya Sufi Mosque & Shrine nestled beneath Jebel Totil!
      b.box(3.0, 0.45, 2.8, 2.8, 1.45, 2.4, 0xf8fafc);
      b.box(3.0, 1.9, 2.8, 1.65, 0.85, 1.65, 0xffffff);
      b.box(3.0, 2.75, 2.8, 0.95, 0.55, 0.95, 0xf1f5f9);
      b.box(3.0, 3.3, 2.8, 0.18, 0.45, 0.18, 0xf59e0b); // golden crescent finial
      // Slender white minaret beside the shrine
      b.box(4.6, 0.45, 2.2, 0.65, 3.2, 0.65, 0xf8fafc);
      b.box(4.6, 3.65, 2.2, 0.42, 0.55, 0.42, 0x16a34a);
      return true;
    }

    case 'sd9saiisland': {
      // Sparkling turquoise Nile river wrapping completely around historic Sai Island!
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.22, opacity: 0.92 });
      // Palm-fringed fertile Nubian river island platform
      b.box(0, 0.42, 0, 9.6, 0.58, 7.6, 0x15803d);
      b.box(0, 1.0, -0.2, 8.2, 0.95, 6.2, 0xc99c63); // rocky sandstone island bluff
      // Lower Pharaonic New Kingdom Temple of Amun sandstone column ruins (front-left)
      const sand = 0xd6b078;
      b.box(-2.4, 1.95, 1.8, 2.8, 0.35, 2.0, 0xa8a29e);
      for (const cx of [-3.2, -2.4, -1.6]) {
        b.box(cx, 2.3, 1.8, 0.34, 1.35, 0.34, sand);
      }
      b.box(-2.4, 3.65, 1.8, 1.95, 0.28, 0.42, 0xb4844c);
      // CENTERPIECE: Massive Tapering Ottoman Mudbrick Citadel Ramparts built atop Pharaonic foundations!
      const mud1 = 0x9a5b32;
      const mud2 = 0xb47043;
      const mudTop = 0xc98a5b;
      b.box(0.6, 1.95, -0.6, 5.8, 2.35, 4.4, mud1);
      b.box(0.6, 2.35, -0.6, 4.6, 2.15, 3.2, 0xd9a86c); // hollowed inner citadel courtyard
      // Four tapering corner mudbrick bastions & battlements
      for (const [bx, bz] of [[-2.2, -2.6], [3.4, -2.6], [-2.2, 1.4], [3.4, 1.4]] as [number, number][]) {
        b.box(bx, 1.95, bz, 1.45, 3.15, 1.45, mud2);
        b.box(bx, 5.1, bz, 1.25, 0.42, 1.25, mudTop);
      }
      // Tall central keep watchtower overlooking the Nile rapids
      b.box(0.8, 1.95, -1.2, 2.2, 3.95, 2.0, mud2);
      b.box(0.8, 5.9, -1.2, 2.35, 0.32, 2.15, mudTop);
      // Lush Nubian date palms lining Sai Island's water edge
      for (const [px, pz] of [[-4.2, -2.4], [-4.2, 2.4], [4.2, 2.6], [4.2, -2.4], [0.4, 3.2]] as [number, number][]) {
        b.box(px, 1.0, pz, 0.24, 1.85, 0.24, 0x78350f);
        b.box(px, 2.85, pz, 1.35, 0.45, 1.35, 0x22c55e);
      }
      // Wooden Nubian felucca ferry gliding past Sai Island
      b.box(-4.6, 0.46, 4.2, 1.85, 0.34, 0.65, 0xf8fafc);
      b.box(-4.6, 0.8, 4.2, 0.1, 1.65, 0.1, 0x78350f);
      b.box(-4.2, 1.2, 4.2, 0.88, 1.15, 0.1, 0xfef3c7);
      return true;
    }

    case 'sd9shaabrumi': {
      // Deep sapphire Red Sea surrounding the famous horseshoe reef of Sha'ab Rumi!
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0369a1, { emissive: 0x075985, emissiveIntensity: 0.2, opacity: 0.94 });
      // Luminous turquoise sheltered interior lagoon inside the horseshoe barrier reef
      b.box(0, 0.42, 0.2, 7.2, 0.14, 6.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.28, opacity: 0.88 });
      // HORSESHOE BARRIER CORAL REEF RING (open channel at front-right for boats!)
      const reefBlocks: [number, number, number, number][] = [
        [-4.2, -0.4, 1.8, 7.2], // west coral wall
        [0, -4.0, 9.8, 1.8],    // north coral crown
        [4.2, -1.6, 1.8, 4.8],  // east coral arm
        [-2.2, 3.4, 5.2, 1.6],  // south-west reef lip
      ];
      for (const [rx, rz, rw, rd] of reefBlocks) {
        b.box(rx, 0.42, rz, rw, 0.58, rd, 0xf5d0a9);
      }
      // Vivid Red Sea soft-coral gardens (crimson, orange, purple, gold) crowning the reef walls!
      const corals: [number, number, number][] = [
        [-4.2, -2.6, 0xf43f5e], [-4.4, 0.6, 0xf97316], [-3.8, 3.2, 0xa855f7],
        [-1.6, -4.0, 0xfacc15], [1.6, -4.2, 0xec4899], [4.2, -2.4, 0xf43f5e],
        [4.4, 0.2, 0x10b981], [-0.8, 3.4, 0xf97316],
      ];
      for (const [cx, cz, cc] of corals) {
        b.box(cx, 1.0, cz, 1.05, 0.55, 1.05, cc, { emissive: cc, emissiveIntensity: 0.18 });
      }
      // ICONIC 1963 JACQUES COUSTEAU CONSHELF II SUBMARINE HANGAR DOME INSIDE THE LAGOON!
      // Bulbous yellow-and-white coral-encrusted steel legs & dome habitat
      b.box(0.4, 0.56, -0.4, 2.25, 0.35, 2.25, 0x475569);
      b.box(0.4, 0.91, -0.4, 2.15, 1.25, 2.15, 0xfacc15); // iconic yellow Conshelf hangar dome
      b.box(0.4, 2.16, -0.4, 1.45, 0.58, 1.45, 0xf8fafc);
      b.box(0.4, 1.35, 0.72, 0.65, 0.65, 0.16, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.6 }); // glowing porthole!
      b.box(-0.55, 1.05, 0.45, 0.55, 0.48, 0.55, 0xf43f5e); // pink coral encrusting the historic hull
      // Sleek grey Scalloped Hammerhead Sharks patrolling the deep outer drop-off!
      for (const [sx, sz] of [[3.8, 3.8], [5.0, 2.2]] as [number, number][]) {
        b.box(sx, 0.68, sz, 1.65, 0.32, 0.38, 0x64748b); // streamlined shark body
        b.box(sx - 0.75, 0.68, sz, 0.26, 0.26, 0.95, 0x94a3b8); // unmistakable T-shaped hammerhead!
        b.box(sx, 1.0, sz, 0.32, 0.42, 0.12, 0x475569); // tall dorsal fin
      }
      return true;
    }

    // ==========================================
    // 🇱🇾 LIBYA (8)
    // ==========================================
    case 'ly9wawannamus': {
      // Golden Fezzan Sahara desert perimeter framing the jet-black volcanic ash apron!
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0xe6be7a);
      // Broad circular jet-black basalt tephra caldera floor & outer rim
      b.box(0, 0.42, 0, 10.6, 0.38, 9.6, 0x1e293b);
      b.box(0, 0.8, -4.2, 8.6, 0.75, 1.2, 0x0f172a);
      b.box(0, 0.8, 4.2, 8.6, 0.55, 1.2, 0x0f172a);
      b.box(-4.8, 0.8, 0, 1.2, 0.75, 7.6, 0x0f172a);
      b.box(4.8, 0.8, 0, 1.2, 0.75, 7.6, 0x0f172a);
      // THREE CONTRASTING JEWEL-COLORED SALINE OASIS LAKES RINGING THE VOLCANO!
      // Lake 1 (Left-Front): Luminous Turquoise Lake
      b.box(-2.8, 0.76, 1.8, 2.8, 0.16, 2.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.38, opacity: 0.92 });
      // Lake 2 (Right-Front): Vivid Emerald-Jade Lake
      b.box(2.8, 0.76, 1.6, 2.8, 0.16, 2.6, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.38, opacity: 0.92 });
      // Lake 3 (Right-Rear): Surreal Mineral Ruby-Crimson Lake!
      b.box(2.6, 0.76, -2.0, 2.6, 0.16, 2.2, 0xbe123c, { emissive: 0xe11d48, emissiveIntensity: 0.35, opacity: 0.92 });
      // Lush green Saharan reeds & date palms springing magically beside the volcanic lakes
      for (const [px, pz] of [[-1.6, 3.0], [1.6, 2.8], [-3.8, 0.4], [3.8, -0.4]] as [number, number][]) {
        b.box(px, 0.8, pz, 0.85, 0.32, 0.85, 0x15803d);
        b.box(px, 1.12, pz, 0.2, 1.25, 0.2, 0x78350f);
        b.box(px, 2.37, pz, 1.05, 0.36, 1.05, 0x22c55e);
      }
      // CENTERPIECE: Dramatic Jet-Black Basalt Scoria Volcano Cone rising inside the caldera!
      b.box(-0.2, 0.8, -0.4, 4.4, 1.25, 4.4, 0x1e293b);
      b.box(-0.2, 2.05, -0.4, 3.4, 1.25, 3.4, 0x0f172a);
      b.box(-0.2, 3.3, -0.4, 2.4, 1.15, 2.4, 0x1e293b);
      b.box(-0.2, 4.45, -0.4, 1.65, 0.75, 1.65, 0x334155);
      // Recessed warm-ochre sulfur-crusted central volcanic crater!
      b.box(-0.2, 5.15, -0.4, 0.95, 0.18, 0.95, 0xca8a04, { emissive: 0xb45309, emissiveIntensity: 0.25 });
      return true;
    }

    case 'ly9apolloniaharbor': {
      // Sparkling cobalt Mediterranean coast of ancient Cyrenaica
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.22, opacity: 0.92 });
      // Translucent shallow azure coastal shelf revealing sunken 365 CE Greek harbor piers!
      b.box(0, 0.42, 2.6, 12.2, 0.14, 5.6, 0x38bdf8, { opacity: 0.8 });
      // SUBMERGED ANCIENT GREEK STONE BREAKWATERS & SUNKEN QUAYS visible beneath the waves!
      const sunken = 0xd6c7ad;
      b.box(-2.8, 0.44, 3.2, 4.2, 0.28, 0.95, sunken, { opacity: 0.86 });
      b.box(2.8, 0.44, 3.8, 3.8, 0.28, 0.95, sunken, { opacity: 0.86 });
      b.box(0.8, 0.44, 2.2, 0.95, 0.34, 2.8, sunken, { opacity: 0.86 });
      b.box(-0.8, 0.46, 4.4, 1.45, 0.26, 0.55, 0xf8fafc, { opacity: 0.78 }); // foaming surf over ruins
      // Sunlit honey-limestone Cyrenaica shoreline terrace
      b.box(0, 0.42, -2.2, 12.6, 0.95, 5.8, 0xd9c298);
      b.box(-4.2, 1.37, -3.6, 4.2, 0.95, 2.8, 0x4d7c0f); // Jebel Akhdar coastal hills
      // CENTERPIECE: Standing Byzantine Eastern Basilica with Tall Fluted Cipollino Marble Columns!
      const marble = 0xf1f5f9;
      const stone = 0xd6b888;
      b.box(-1.6, 1.37, -1.6, 6.2, 0.45, 3.8, stone);
      // Curved eastern apse wall
      b.box(-4.4, 1.82, -1.6, 0.65, 2.25, 2.8, stone);
      b.box(-4.0, 1.82, -2.9, 1.15, 1.85, 0.45, stone);
      b.box(-4.0, 1.82, -0.3, 1.15, 1.85, 0.45, stone);
      // Iconic rows of slender fluted marble columns silhouetted against the sea!
      for (const cx of [-2.8, -1.6, -0.4, 0.8]) {
        b.box(cx, 1.82, -2.5, 0.34, 2.85, 0.34, marble);
        b.box(cx, 4.67, -2.5, 0.52, 0.26, 0.52, 0xe2e8f0);
        b.box(cx, 1.82, -0.7, 0.34, 2.85, 0.34, marble);
        b.box(cx, 4.67, -0.7, 0.52, 0.26, 0.52, 0xe2e8f0);
      }
      // Surviving stone architrave linking two basilica columns
      b.box(-2.2, 4.93, -2.5, 1.65, 0.32, 0.45, stone);
      // RIGHT SHORE: Stepped semicircular cliffside Greek coastal theater!
      for (let s = 0; s < 4; s++) {
        b.box(4.0, 1.37 + s * 0.45, -2.2 - s * 0.45, 3.2 - s * 0.2, 0.45, 0.55, 0xe7d5b4);
      }
      return true;
    }

    case 'ly9qasralhaj': {
      // Sun-baked ochre Tripolitanian desert floor beneath the Nafusa ridge
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xdeb878);
      const wall = 0xd6b078;
      const wallLight = 0xe7cca0;
      const wallDark = 0xb4844c;
      const vaultDark = 0x1c1917;
      // ICONIC CIRCULAR 12th-CENTURY FORTIFIED GRANARY (114 VAULTED GHORFAS!)
      // Built as a sweeping 8-sided circular ring wall with open sunlit central courtyard!
      const ringSegments: [number, number, number, number][] = [
        [0, -3.8, 5.2, 1.65],    // north wall
        [0, 3.8, 5.2, 1.65],     // south wall
        [-3.8, 0, 1.65, 5.2],    // west wall
        [3.8, 0, 1.65, 5.2],     // east wall
        [-2.75, -2.75, 2.1, 2.1], // NW curve
        [2.75, -2.75, 2.1, 2.1],  // NE curve
        [-2.75, 2.75, 2.1, 2.1],  // SW curve
        [2.75, 2.75, 2.1, 2.1],   // SE curve
      ];
      for (const [rx, rz, rw, rd] of ringSegments) {
        b.box(rx, 0.45, rz, rw, 3.85, rd, wall);
        b.box(rx, 4.3, rz, rw * 0.96, 0.35, rd * 0.96, wallLight); // undulating gypsum-plastered roof rim
      }
      // Single narrow fortified arched gateway piercing the smooth windowless south wall
      b.box(0, 0.45, 4.55, 1.05, 1.55, 0.35, vaultDark);
      b.box(0, 2.0, 4.55, 1.45, 0.32, 0.38, wallDark);
      // INTERIOR HONEYCOMB: Stacked tiers of arched dark Ghorfa storage chamber openings lining the courtyard!
      for (const gy of [0.85, 1.95, 3.05]) {
        // North inner ring doors
        for (const gx of [-1.6, -0.55, 0.55, 1.6]) {
          b.box(gx, gy, -2.92, 0.62, 0.72, 0.16, vaultDark);
          b.box(gx, gy - 0.12, -2.68, 0.75, 0.12, 0.42, 0x78350f); // palm-wood access ledges
        }
        // West & East inner ring doors
        for (const gz of [-1.4, 0, 1.4]) {
          b.box(-2.92, gy, gz, 0.16, 0.72, 0.62, vaultDark);
          b.box(2.92, gy, gz, 0.16, 0.72, 0.62, vaultDark);
        }
      }
      // Sunlit central communal courtyard olive-press stone & palm tree outside the wall
      b.box(0, 0.45, 0, 1.45, 0.35, 1.45, wallDark);
      b.box(5.4, 0.45, 3.6, 0.24, 1.85, 0.24, 0x78350f);
      b.box(5.4, 2.3, 3.6, 1.45, 0.45, 1.45, 0x4d7c0f);
      return true;
    }

    case 'ly9nalutkassar': {
      // Arid Jeffara plain stretching far below the towering Nafusa Mountain limestone prow!
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xd9b37c);
      const cliff1 = 0xa89171;
      const cliff2 = 0x8c7557;
      const mud1 = 0xc9965b;
      const mud2 = 0xdcb077;
      const mudLight = 0xecd0a5;
      const dark = 0x1c1917;
      // Dramatic 640 m Jagged Nafusa Escarpment Limestone Promontory jutting forward!
      b.box(0, 0.45, -1.2, 9.6, 2.25, 6.8, cliff2);
      b.box(0, 2.7, -1.6, 7.8, 1.45, 5.4, cliff1);
      // Steep stone ramp climbing up the cliff edge
      b.box(-3.6, 0.45, 2.2, 1.4, 1.15, 2.2, cliff1);
      b.box(-2.8, 1.6, 1.4, 1.4, 1.15, 1.8, cliff1);
      // CENTERPIECE: 11th-Century Sculptural 6-Story Mudbrick Honeycomb Fortress of Ksar Nalut!
      const vaultTowers: [number, number, number, number, number][] = [
        [-2.4, -2.4, 2.1, 3.2, 2.2],
        [-0.4, -2.8, 2.4, 4.1, 2.4],
        [1.8, -2.2, 2.2, 3.6, 2.2],
        [-1.8, -0.4, 2.0, 2.8, 1.9],
        [0.4, -0.2, 2.2, 3.4, 2.0],
        [2.4, 0.0, 1.8, 2.6, 1.8],
      ];
      for (let i = 0; i < vaultTowers.length; i++) {
        const [vx, vz, vw, vh, vd] = vaultTowers[i];
        b.box(vx, 4.15, vz, vw, vh, vd, i % 2 === 0 ? mud1 : mud2);
        // Rounded hand-plastered beehive mudbrick vault caps
        b.box(vx, 4.15 + vh, vz, vw * 0.78, 0.42, vd * 0.78, mudLight);
        // Stacked dark honeycomb ghorfa doorway openings across multiple stories!
        b.box(vx - 0.35, 4.55, vz + vd * 0.5 + 0.04, 0.42, 0.52, 0.12, dark);
        b.box(vx + 0.35, 4.55, vz + vd * 0.5 + 0.04, 0.42, 0.52, 0.12, dark);
        b.box(vx - 0.35, 5.45, vz + vd * 0.5 + 0.04, 0.42, 0.52, 0.12, dark);
        b.box(vx + 0.35, 5.45, vz + vd * 0.5 + 0.04, 0.42, 0.52, 0.12, dark);
        if (vh > 3.2) {
          b.box(vx, 6.45, vz + vd * 0.5 + 0.04, 0.45, 0.55, 0.12, dark);
        }
      }
      // Small whitewashed Amazigh cliffside mosque dome tucked beside the fortress
      b.box(-4.2, 2.7, -0.6, 1.55, 1.05, 1.45, 0xf8fafc);
      b.box(-4.2, 3.75, -0.6, 0.85, 0.52, 0.85, 0xffffff);
      return true;
    }

    case 'ly9ptolemaiscolumns': {
      // Sun-drenched Cyrenaican coastal plain bordered by Mediterranean surf & green olive hills
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xd6c396);
      // Sparkling turquoise Mediterranean coast along the front edge
      b.box(0, 0.38, 4.6, 12.6, 0.16, 2.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.22, opacity: 0.92 });
      // Olive-green hillside terrace behind the ancient Ptolemaic city
      b.box(0, 0.45, -4.4, 12.6, 1.15, 2.4, 0x4d7c0f);
      const limestone = 0xe7d5b4;
      const stoneWarm = 0xd6b888;
      const stoneDark = 0xb49363;
      // CENTERPIECE: Iconic Hellenistic "Villa of the Columns" Peristyle Courtyard!
      b.box(-1.0, 0.45, -0.4, 7.2, 0.55, 6.0, stoneWarm);
      // Open-air sunken turquoise-and-ochre mosaic reflection pool in the center
      b.box(-1.0, 0.92, -0.4, 3.8, 0.16, 2.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.25, opacity: 0.9 });
      // Soaring fluted honey-limestone Ionic peristyle columns framing the courtyard!
      const peristyle: [number, number][] = [
        [-3.6, -2.4], [-1.9, -2.4], [-0.1, -2.4], [1.6, -2.4],
        [-3.6, 1.6], [-1.9, 1.6], [-0.1, 1.6], [1.6, 1.6],
        [-3.6, -0.4], [1.6, -0.4],
      ];
      for (const [cx, cz] of peristyle) {
        b.box(cx, 1.0, cz, 0.42, 3.35, 0.42, limestone);
        b.box(cx, 4.35, cz, 0.68, 0.28, 0.52, stoneWarm); // Ionic volute capital
      }
      // Surviving classical stone entablature & triangular pediment crowning the rear colonnade!
      b.box(-1.0, 4.63, -2.4, 5.8, 0.45, 0.62, limestone);
      b.box(-1.0, 5.08, -2.4, 4.2, 0.42, 0.58, stoneWarm);
      b.box(-1.0, 5.5, -2.4, 2.2, 0.36, 0.54, limestone);
      // RIGHT: Monumental Roman-Hellenistic Coastal Triumphal Arch facing the Mediterranean!
      b.box(4.2, 0.45, 0.6, 0.85, 2.85, 1.15, stoneWarm);
      b.box(4.2, 0.45, -1.4, 0.85, 2.85, 1.15, stoneWarm);
      b.box(4.2, 3.3, -0.4, 1.05, 0.85, 3.4, limestone);
      b.box(4.2, 4.15, -0.4, 1.15, 0.28, 3.55, stoneDark);
      // Mediterranean olive trees dotting the hillside
      for (const [ox, oz] of [[-4.8, -4.2], [2.4, -4.4], [5.0, -3.8]] as [number, number][]) {
        b.box(ox, 1.6, oz, 0.26, 0.95, 0.26, 0x5c3a21);
        b.box(ox, 2.55, oz, 1.45, 0.88, 1.45, 0x3f6212);
      }
      return true;
    }

    case 'ly9sebhafort': {
      // Sweeping golden Fezzan Sahara sand sea
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xebb969);
      // Rolling Saharan dunes in the rear
      b.box(-3.6, 0.45, -4.2, 5.4, 1.15, 2.8, 0xf2c97d);
      b.box(3.4, 0.45, -4.0, 5.6, 1.35, 3.0, 0xdfa855);
      // Lush emerald Sebha Date-Palm Oasis groves wrapping the front-left desert floor!
      b.box(-3.2, 0.45, 3.4, 5.8, 0.24, 3.6, 0x16a34a);
      b.box(-3.2, 0.64, 3.4, 2.2, 0.14, 1.45, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.22, opacity: 0.9 }); // oasis spring pool
      for (const [px, pz, ph] of [[-5.0, 2.6, 2.1], [-4.2, 4.2, 2.4], [-1.4, 3.8, 2.2], [4.6, 3.6, 2.0]] as [number, number, number][]) {
        b.box(px, 0.65, pz, 0.24, ph, 0.24, 0x78350f);
        b.box(px, 0.65 + ph, pz, 1.45, 0.44, 1.45, 0x15803d);
      }
      // Steep golden-ochre sandstone Sebha Mesa supporting historic Fort Elena!
      b.box(0.4, 0.45, -0.4, 8.2, 1.65, 5.8, 0xb47b44);
      b.box(0.4, 2.1, -0.4, 6.8, 0.85, 4.6, 0xc9965b);
      // CENTERPIECE: Iconic Crisp White-and-Ochre Crenellated Hilltop Fort Elena (Qasr Sebha)!
      const stucco = 0xf5efe0;
      const trim = 0xd6b078;
      b.box(0.4, 2.95, -0.4, 5.4, 2.25, 3.6, stucco);
      // Stepped crenellated desert battlements along the curtain wall
      for (const bx of [-1.8, -0.7, 0.4, 1.5, 2.6]) {
        b.box(bx, 5.2, 1.32, 0.55, 0.42, 0.24, stucco);
        b.box(bx, 5.2, -2.12, 0.55, 0.42, 0.24, stucco);
      }
      // Four prominent square corner watchtowers with dark lookout slits
      for (const [tx, tz] of [[-2.2, -2.1], [3.0, -2.1], [-2.2, 1.3], [3.0, 1.3]] as [number, number][]) {
        b.box(tx, 2.95, tz, 1.35, 3.15, 1.35, stucco);
        b.box(tx, 6.1, tz, 1.48, 0.32, 1.48, trim);
        b.box(tx, 5.15, tz + 0.69, 0.24, 0.52, 0.1, 0x1c1917);
      }
      // Arched central fortress portal & Libyan flagpole on the upper bastion
      b.box(0.4, 3.1, 1.42, 1.05, 1.35, 0.18, 0x1c1917);
      b.box(0.4, 5.2, -0.4, 0.16, 2.35, 0.16, 0x94a3b8);
      b.box(1.1, 6.85, -0.4, 1.25, 0.65, 0.1, 0x16a34a);
      return true;
    }

    case 'ly9wadimathendous': {
      // Dry golden-ochre sandy wadi canyon floor of Messak Settafet
      b.box(0, 0, 0, 13.0, 0.45, 11.6, 0xdeb878);
      // Sun-baked winding dry riverbed channel with scattered desert boulders
      b.box(0, 0.45, 2.6, 12.2, 0.12, 3.4, 0xe8cc99);
      for (const [bx, bz, bs] of [[-4.4, 3.2, 0.85], [3.8, 3.6, 0.92], [1.2, 4.2, 0.65]] as [number, number, number][]) {
        b.box(bx, 0.45, bz, bs, bs * 0.62, bs, 0x78350f);
      }
      // TALL STEPPED DARK-MAHOGANY DESERT-VARNISHED SANDSTONE CANYON CLIFF WALLS!
      const varnish = 0x5c2e14;
      const varnishDark = 0x451a03;
      const rockMid = 0x7c3f1d;
      const carved = 0xf5d0a9; // bright incised prehistoric petroglyph lines!
      // Main grand canyon rock gallery cliff stretching across the rear
      b.box(0, 0.45, -2.0, 11.6, 4.85, 4.2, varnish);
      b.box(-3.6, 5.3, -2.6, 4.2, 1.25, 3.0, rockMid);
      b.box(2.8, 5.3, -2.6, 4.8, 1.45, 3.0, varnishDark);
      // Projecting smooth glossy vertical petroglyph gallery slab on the front cliff face!
      b.box(0, 0.75, 0.15, 9.4, 3.95, 0.35, varnishDark);
      // PREHISTORIC ROCK ART #1 (LEFT): Iconic Life-Size Green Sahara Giraffe Petroglyph!
      b.box(-3.1, 1.35, 0.36, 1.15, 0.62, 0.12, carved, { emissive: 0xd97706, emissiveIntensity: 0.22 }); // body
      b.box(-3.45, 0.75, 0.36, 0.18, 0.65, 0.12, carved); // rear leg
      b.box(-2.75, 0.75, 0.36, 0.18, 0.65, 0.12, carved); // front leg
      b.box(-2.65, 1.95, 0.36, 0.28, 1.85, 0.12, carved, { emissive: 0xd97706, emissiveIntensity: 0.22 }); // soaring giraffe neck!
      b.box(-2.4, 3.65, 0.36, 0.58, 0.28, 0.12, carved); // giraffe head
      // PREHISTORIC ROCK ART #2 (CENTER): Monumental Incised Saharan Elephant Petroglyph!
      b.box(0.1, 1.65, 0.36, 1.75, 1.35, 0.12, carved, { emissive: 0xd97706, emissiveIntensity: 0.22 }); // massive elephant body
      b.box(-0.5, 0.85, 0.36, 0.32, 0.85, 0.12, carved);
      b.box(0.6, 0.85, 0.36, 0.32, 0.85, 0.12, carved);
      b.box(1.15, 2.05, 0.36, 0.65, 0.85, 0.12, carved); // head & ear
      b.box(1.55, 1.35, 0.36, 0.22, 0.95, 0.12, carved); // curved trunk
      // PREHISTORIC ROCK ART #3 (RIGHT): Ancient River Crocodile Petroglyph!
      b.box(3.3, 1.65, 0.36, 1.95, 0.38, 0.12, carved, { emissive: 0xd97706, emissiveIntensity: 0.22 });
      b.box(4.25, 1.75, 0.36, 0.55, 0.22, 0.12, carved); // crocodile snout
      // Hardy desert acacia shrub sprouting from the dry wadi edge
      b.box(-5.2, 0.45, 1.6, 0.22, 0.95, 0.22, 0x5c3a21);
      b.box(-5.2, 1.4, 1.6, 1.25, 0.42, 1.25, 0x4d7c0f);
      return true;
    }

    case 'ly9rasalhilal': {
      // Sparkling turquoise Mediterranean crescent cove of Ras al-Hilal!
      b.box(0, 0, 0, 13.0, 0.42, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.22, opacity: 0.92 });
      // Translucent shallow cove lagoon & foaming white surf line
      b.box(1.2, 0.42, 2.4, 8.8, 0.14, 5.2, 0x38bdf8, { opacity: 0.82 });
      b.box(1.2, 0.44, 0.6, 8.2, 0.12, 0.65, 0xf8fafc, { opacity: 0.85 });
      // Gleaming white Cyrenaican limestone headlands curving around the cove!
      b.box(4.8, 0.42, 1.2, 3.0, 1.85, 6.2, 0xe7e5e4);
      b.box(4.8, 2.27, 0.8, 2.4, 0.65, 4.6, 0x15803d); // pine-topped headland
      // REAR ESCARPMENT: Towering Pine-Clad Limestone Slopes of Libya's Jebel Akhdar ("Green Mountain")!
      b.box(-0.6, 0.42, -2.6, 11.6, 2.65, 4.6, 0xd6d3d1);
      b.box(-1.6, 3.07, -3.4, 9.6, 2.25, 3.2, 0xe7e5e4);
      b.box(-1.6, 5.32, -3.6, 9.4, 0.72, 3.0, 0x15803d);
      // Golden pebble beach hugging the cliff base
      b.box(-0.2, 0.42, 0.2, 7.8, 0.42, 1.85, 0xfde68a);
      // CENTERPIECE: Sparkling Ras al-Hilal Karst Mountain Waterfall cascading into an emerald plunge pool!
      b.box(-1.4, 0.84, -1.65, 1.15, 4.48, 0.42, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.48 });
      b.box(-1.4, 2.85, -1.35, 1.35, 0.45, 0.55, 0xf8fafc, { opacity: 0.9 }); // rocky cascade ledge
      b.box(-1.4, 0.84, -0.65, 2.65, 0.24, 1.85, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.35, opacity: 0.92 }); // emerald plunge pool!
      b.box(-1.4, 1.08, -1.25, 1.55, 0.22, 0.65, 0xffffff, { opacity: 0.9 }); // waterfall mist spray
      // Fragrant dark-green Jebel Akhdar Aleppo pines & Mediterranean cypress spires!
      const pines: [number, number, number][] = [
        [-4.6, -2.4, 3.07], [-3.2, -3.2, 5.95], [0.8, -3.2, 5.95],
        [2.8, -2.4, 3.07], [4.6, 0.4, 2.9], [-4.8, 0.2, 0.84],
      ];
      for (const [tx, tz, baseY] of pines) {
        b.box(tx, baseY, tz, 0.26, 0.95, 0.26, 0x5c3a21);
        b.box(tx, baseY + 0.95, tz, 1.35, 1.05, 1.35, 0x14532d);
        b.box(tx, baseY + 2.0, tz, 0.85, 0.85, 0.85, 0x166534);
        b.box(tx, baseY + 2.85, tz, 0.42, 0.55, 0.42, 0x15803d);
      }
      // Small white Cyrenaican coastal sailboat anchored in the turquoise cove
      b.box(1.4, 0.46, 3.0, 1.95, 0.38, 0.72, 0xf8fafc);
      b.box(1.4, 0.84, 3.0, 0.1, 1.75, 0.1, 0x64748b);
      b.box(1.85, 1.25, 3.0, 0.95, 1.25, 0.1, 0xfef3c7);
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
