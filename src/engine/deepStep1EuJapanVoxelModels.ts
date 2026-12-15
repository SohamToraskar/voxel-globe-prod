import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 1 — France (10), Italy (11), Japan (11) = 32 models
export function buildDeepStep1EuJapanVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇫🇷 FRANCE (10)
    // ==========================================
    case 'fr2carcassonne': {
      // Sunlit Occitanie hilltop & outer vineyard slope
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x4d7c0f);
      b.box(0, 0.7, 0, 11.2, 0.8, 9.8, 0xa8a29e); // limestone citadel plateau
      // Outer crenellated curtain ramparts
      b.box(0, 1.5, 4.2, 10.2, 2.1, 0.75, 0xd6c7a1);
      b.box(0, 1.5, -4.2, 10.2, 2.1, 0.75, 0xd6c7a1);
      b.box(-4.8, 1.5, 0, 0.75, 2.1, 8.6, 0xd6c7a1);
      b.box(4.8, 1.5, 0, 0.75, 2.1, 8.6, 0xd6c7a1);
      // Narbonnaise Gatehouse & drawbridge at front
      b.box(0, 1.5, 4.45, 2.2, 1.9, 1.1, 0x78350f); // wooden drawbridge & arch
      b.box(0, 1.5, 4.3, 1.1, 1.4, 0.5, 0x1e293b);
      for (const gx of [-1.45, 1.45]) {
        b.box(gx, 1.5, 4.3, 1.45, 3.6, 1.45, 0xc7b38b);
        b.box(gx, 5.1, 4.3, 1.65, 0.8, 1.65, 0x334155);
        b.box(gx, 5.9, 4.3, 1.0, 0.9, 1.0, 0x1e293b);
      }
      // Four outer corner Viollet-le-Duc blue-slate conical towers
      for (const [tx, tz] of [[-4.8, 4.2], [4.8, 4.2], [-4.8, -4.2], [4.8, -4.2]]) {
        b.box(tx, 1.5, tz, 1.6, 3.8, 1.6, 0xd6c7a1);
        b.box(tx, 5.3, tz, 1.85, 0.75, 1.85, 0x334155);
        b.box(tx, 6.05, tz, 1.25, 0.9, 1.25, 0x1e293b);
        b.box(tx, 6.95, tz, 0.55, 0.85, 0.55, 0x0f172a);
      }
      // Inner higher ramparts & terracotta medieval town roofs
      b.box(0, 1.5, 0, 7.2, 2.6, 5.8, 0xc7b38b);
      b.box(-1.6, 4.1, 0.6, 2.8, 1.1, 2.2, 0xc2410c); // terracotta rooftops
      b.box(1.9, 4.1, 0.9, 2.2, 0.95, 2.0, 0xd97706);
      // Iconic Château Comtal keep rising inside with tall conical spire
      b.box(-0.8, 4.1, -1.2, 3.6, 3.0, 2.8, 0xe7dcc3);
      b.box(-2.2, 4.1, -1.2, 1.5, 4.4, 1.5, 0xd6c7a1);
      b.box(-2.2, 8.5, -1.2, 1.7, 0.8, 1.7, 0x334155);
      b.box(-2.2, 9.3, -1.2, 0.9, 1.1, 0.9, 0x1e293b);
      b.box(1.8, 4.1, -1.5, 1.4, 3.9, 1.4, 0xd6c7a1);
      b.box(1.8, 8.0, -1.5, 1.5, 0.85, 1.5, 0x334155);
      b.box(1.8, 8.85, -1.5, 0.7, 0.95, 0.7, 0x0f172a);
      return true;
    }

    case 'fr2etretat': {
      // Turquoise English Channel & pebble cove
      b.box(0, 0, 1.4, 13.0, 0.55, 9.0, 0x0891b2);
      b.box(0, 0.55, 1.8, 12.2, 0.16, 7.8, 0x22d3ee, { opacity: 0.75 });
      b.box(-3.6, 0.55, -3.8, 5.6, 0.45, 3.6, 0xd6d3d1); // flint pebble beach
      // Massive white chalk Alabaster Coast cliff on the left with flint bands
      b.box(-4.2, 0.55, -1.4, 4.4, 6.2, 5.6, 0xf8fafc);
      for (const fy of [1.9, 3.4, 4.9]) {
        b.box(-4.2, fy, -1.4, 4.48, 0.2, 5.68, 0x94a3b8); // horizontal flint strata
      }
      b.box(-4.2, 6.75, -1.4, 4.6, 0.75, 5.8, 0x16a34a); // lush Normandy grassy clifftop
      // Iconic Porte d'Aval "elephant trunk" natural white chalk sea arch!
      b.box(-0.9, 4.8, -0.4, 3.8, 1.85, 2.2, 0xf1f5f9); // upper arch bridge span
      b.box(-0.9, 6.65, -0.4, 3.6, 0.55, 2.2, 0x22c55e); // green grass crown on arch
      b.box(0.85, 0.55, -0.4, 1.55, 4.4, 2.1, 0xf8fafc); // arched sea-pillar plunging into surf
      b.box(0.85, 0.55, -0.4, 2.0, 0.35, 2.6, 0xe0f2fe); // white wave foam ring
      // Famous 70 m L'Aiguille (Hollow Needle) pointed chalk stack offshore!
      b.box(4.2, 0.55, 1.6, 2.4, 2.6, 2.3, 0xf8fafc);
      b.box(4.2, 3.15, 1.6, 1.8, 2.5, 1.75, 0xf1f5f9);
      b.box(4.2, 5.65, 1.6, 1.15, 2.2, 1.15, 0xf8fafc);
      b.box(4.2, 7.85, 1.6, 0.55, 1.5, 0.55, 0xe2e8f0);
      b.box(4.2, 0.55, 1.6, 3.0, 0.25, 2.9, 0xe0f2fe); // surf foam around needle
      // Tiny clifftop Chapelle Notre-Dame-de-la-Garde silhouette
      b.box(-4.6, 7.5, -2.6, 1.3, 1.1, 1.8, 0xe2e8f0);
      b.box(-4.6, 8.6, -2.6, 0.45, 1.1, 0.45, 0x475569);
      return true;
    }

    case 'fr2avignon': {
      // Sparkling Rhône River in front & sun-baked Provençal limestone bank behind
      b.box(0, 0, 3.2, 13.0, 0.55, 5.4, 0x0284c7);
      b.box(0, 0, -2.4, 13.0, 1.1, 6.6, 0xe7dcc3);
      // Famous broken 4-arch Pont Saint-Bénézet stepping halfway across the Rhône!
      for (let i = 0; i < 4; i++) {
        const bx = -4.6 + i * 2.15;
        b.box(bx, 0.55, 2.8, 0.85, 2.1, 1.4, 0xd6c49e); // bridge pier
        if (i < 3) {
          b.box(bx + 1.07, 2.1, 2.8, 1.45, 0.65, 1.3, 0xe7dcc3); // arch crown
        }
      }
      b.box(-1.5, 2.65, 2.8, 7.2, 0.45, 1.35, 0xf5ebd6); // bridge deck stopping abruptly mid-river!
      // Tiny Chapel of St. Nicholas perched on the 2nd pier
      b.box(-2.45, 3.1, 2.8, 1.1, 1.25, 1.15, 0xfef3c7);
      b.box(-2.45, 4.35, 2.8, 1.2, 0.45, 1.25, 0xb45309);
      // Monumental Fortified Gothic Palais des Papes rising above the river!
      b.box(0, 1.1, -2.6, 9.8, 5.4, 4.2, 0xf3e8d2);
      // Soaring Gothic vertical buttresses & pointed arcade recesses
      for (const px of [-4.2, -2.4, -0.6, 1.2, 3.0, 4.4]) {
        b.box(px, 1.1, -0.45, 0.55, 5.7, 0.45, 0xe2d2b5);
      }
      for (const wx of [-3.3, -1.5, 0.3, 2.1, 3.7]) {
        b.box(wx, 2.4, -0.42, 0.75, 2.6, 0.25, 0x334155);
      }
      // Corner papal fortress towers & crenellated battlements
      b.box(-4.2, 6.5, -3.2, 2.3, 2.8, 2.3, 0xe7d6b7); // Tour des Anges
      b.box(3.8, 6.5, -2.2, 2.1, 2.4, 2.1, 0xefe2c9); // Tour de la Campane
      b.box(0, 6.5, -2.8, 4.6, 1.2, 3.2, 0xc2410c); // Provençal terracotta tile roof
      // Crenellations along main facade
      for (const cx of [-3.8, -2.2, -0.6, 1.0, 2.6, 4.2]) {
        b.box(cx, 6.5, -0.65, 0.65, 0.55, 0.4, 0xf3e8d2);
      }
      return true;
    }

    case 'fr2annecy': {
      // Crystal emerald-turquoise Thiou Alpine canal
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0d9488);
      b.box(0, 0.55, 0, 6.4, 0.12, 11.6, 0x2dd4bf, { opacity: 0.75 });
      // Pastel Savoyard Old Town quays & colorful arcaded facades left & right
      b.box(-4.9, 0.55, 0, 3.2, 0.75, 11.4, 0xd6d3d1);
      b.box(4.9, 0.55, 0, 3.2, 0.75, 11.4, 0xd6d3d1);
      const leftColors = [0xf59e0b, 0xfb7185, 0xfef08a];
      const rightColors = [0xfdba74, 0xfca5a5, 0xfde047];
      for (let i = 0; i < 3; i++) {
        const hz = -3.4 + i * 3.4;
        b.box(-5.2, 1.3, hz, 2.4, 4.4, 3.0, leftColors[i]);
        b.box(-5.2, 5.7, hz, 2.6, 0.95, 3.1, 0x9a3412);
        b.box(5.2, 1.3, hz, 2.4, 4.2, 3.0, rightColors[i]);
        b.box(5.2, 5.5, hz, 2.6, 0.95, 3.1, 0xb45309);
      }
      // Iconic triangular stone ship-prow Palais de l'Île dividing the canal!
      b.box(0, 0.55, 2.6, 1.15, 3.4, 1.3, 0xd6d3d1); // sharp triangular prow
      b.box(0, 0.55, 1.1, 2.25, 3.7, 1.9, 0xe7e5e4); // mid hull
      b.box(0, 0.55, -1.2, 3.4, 4.1, 3.0, 0xd6d3d1); // broad fortress stern
      // Steep slate roofs & miniature bell turret
      b.box(0, 3.95, 2.4, 1.2, 1.1, 1.5, 0x334155);
      b.box(0, 4.25, 1.0, 2.35, 1.35, 2.1, 0x475569);
      b.box(0, 4.65, -1.2, 3.6, 1.65, 3.2, 0x334155);
      b.box(0, 6.3, -1.0, 0.75, 1.6, 0.75, 0x1e293b); // slender spire
      // Geranium-draped stone footbridge at foreground
      b.box(0, 1.3, 4.5, 7.6, 0.45, 1.1, 0xa8a29e);
      for (const fx of [-2.4, -0.8, 0.8, 2.4]) {
        b.box(fx, 1.75, 4.95, 0.9, 0.45, 0.35, 0xef4444); // scarlet geraniums!
      }
      return true;
    }

    case 'fr2bonifacio': {
      // Sparkling Mediterranean Strait of Bonifacio
      b.box(0, 0, 2.4, 13.0, 0.55, 7.0, 0x0284c7);
      b.box(0, 0.55, 2.2, 12.0, 0.16, 4.5, 0x38bdf8, { opacity: 0.75 });
      // Deeply undercut striated white Corsican limestone sea cliff!
      b.box(0, 0.55, -2.8, 12.0, 2.2, 3.2, 0xe2e8f0); // undercut wave-carved base
      b.box(0, 2.75, -1.8, 12.2, 2.2, 4.8, 0xf1f5f9); // bulging middle limestone stratum
      b.box(0, 4.95, -0.8, 12.4, 2.1, 6.2, 0xf8fafc); // dramatic overhanging upper cliff lip!
      // Horizontal wind-carved limestone strata lines
      b.box(0, 3.7, 0.65, 12.25, 0.2, 0.25, 0xcbd5e1);
      b.box(0, 5.7, 2.32, 12.45, 0.22, 0.22, 0xcbd5e1);
      // Famous diagonal 187-step King of Aragon Staircase cut into cliff face!
      for (let s = 0; s < 7; s++) {
        b.box(-3.6 + s * 1.15, 6.3 - s * 0.82, 2.38 - s * 0.15, 1.2, 0.38, 0.42, 0x64748b);
      }
      // Multi-story Genoese medieval houses balanced flush on the overhanging cliff edge!
      const houseSpecs: [number, number, number, number][] = [
        [-4.2, 2.2, 3.0, 0xfef3c7],
        [-1.8, 2.3, 3.6, 0xfde68a],
        [0.6, 2.2, 3.2, 0xfed7aa],
        [3.0, 2.4, 3.8, 0xfef3c7],
        [5.0, 1.8, 2.8, 0xe7e5e4],
      ];
      for (const [hx, hw, hh, col] of houseSpecs) {
        b.box(hx, 7.05, 0.6, hw, hh, 2.4, col);
        b.box(hx, 7.05 + hh, 0.6, hw + 0.15, 0.55, 2.6, 0xc2410c); // terracotta Corsican roofs
      }
      // Genoese Citadel Bastion tower behind
      b.box(-2.8, 7.05, -2.2, 3.4, 3.6, 2.6, 0xd6d3d1);
      // Small sailboat below the towering white cliff
      b.box(3.2, 0.55, 4.4, 1.8, 0.45, 0.75, 0xf8fafc);
      b.box(3.2, 1.0, 4.4, 0.16, 1.9, 0.75, 0xf8fafc);
      return true;
    }

    case 'fr2rocamadour': {
      // Lush Alzou River gorge floor
      b.box(0, 0, 3.0, 13.0, 0.6, 5.8, 0x15803d);
      b.box(0, 0.6, 4.2, 12.8, 0.25, 1.6, 0x0ea5e9); // Alzou stream
      // Massive 120 m stepped vertical limestone canyon wall rising behind
      b.box(0, 0.6, -2.8, 12.6, 9.6, 4.8, 0xd6d3d1);
      b.box(0, 10.2, -3.4, 12.6, 1.2, 3.6, 0x16a34a); // green plateau top
      // Tier 1: Medieval village houses hugging the base of the cliff
      for (const [vx, vh, col] of [[-4.0, 2.2, 0xfef3c7], [-1.5, 2.5, 0xe7dcc3], [1.2, 2.1, 0xf5ebd6], [3.8, 2.4, 0xfef3c7]]) {
        b.box(vx, 0.6, 0.6, 2.2, vh, 2.0, col);
        b.box(vx, 0.6 + vh, 0.6, 2.35, 0.55, 2.15, 0xb45309);
      }
      // Zigzag 216-step Great Pilgrim Stairway climbing the cliff
      for (let s = 0; s < 6; s++) {
        b.box(-2.0 + s * 0.85, 2.8 + s * 0.45, 1.0 - s * 0.15, 1.1, 0.35, 0.75, 0xa8a29e);
      }
      // Tier 2: Seven sacred rock-clinging limestone chapels & Basilica of St-Sauveur
      b.box(0, 4.4, -0.3, 8.6, 2.8, 2.2, 0xe7dcc3);
      b.box(-2.6, 7.2, -0.3, 2.4, 1.4, 1.8, 0xc2410c); // chapel roofs
      b.box(0.5, 7.2, -0.3, 3.0, 1.8, 2.0, 0xd6c49e); // Basilica facade
      b.box(0.5, 9.0, -0.3, 1.2, 1.3, 1.2, 0x475569); // bell spire
      b.box(3.2, 7.2, -0.3, 1.8, 1.2, 1.6, 0xb45309);
      // Tier 3: Crenellated Summit Rampart Château crowning the gorge!
      b.box(-0.6, 10.2, -2.2, 6.2, 2.1, 2.2, 0xe7e5e4);
      for (const cx of [-3.2, -1.6, 0.0, 1.6, 2.2]) {
        b.box(cx, 12.3, -1.25, 0.65, 0.55, 0.4, 0xe7e5e4);
      }
      b.box(-3.2, 10.2, -2.2, 1.5, 3.2, 1.5, 0xd6d3d1); // summit watchtower
      return true;
    }

    case 'fr2saintmalo': {
      // Emerald Breton sea & golden tidal sandbar
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0d9488);
      b.box(0.6, 0.55, 2.4, 5.2, 0.25, 4.6, 0xfde68a); // low-tide sandy beach & causeway
      // Massive grey granite Intra-Muros star-bastion walled citadel on left/back
      b.box(-1.8, 0.55, -1.6, 8.4, 3.0, 6.8, 0x64748b);
      b.box(-5.6, 0.55, 1.6, 2.0, 3.2, 2.0, 0x475569); // Vauban corner bastion
      b.box(2.0, 0.55, 1.6, 2.0, 3.2, 2.0, 0x475569); // Bidouane bastion
      // Steep dark-slate Breton corsair townhouses & chimneys inside the walls
      for (const [hx, hz, hh] of [[-4.0, -2.8, 2.5], [-1.8, -3.0, 2.8], [0.4, -2.6, 2.4], [-3.4, -0.4, 2.2], [0.2, -0.4, 2.3]]) {
        b.box(hx, 3.55, hz, 1.9, hh, 1.8, 0xcbd5e1);
        b.box(hx, 3.55 + hh, hz, 2.0, 1.1, 1.9, 0x1e293b); // steep Breton slate roof
      }
      // Saint-Vincent Cathedral spire piercing above the granite citadel
      b.box(-1.6, 3.55, -1.4, 1.8, 3.6, 1.8, 0x94a3b8);
      b.box(-1.6, 7.15, -1.4, 0.9, 2.8, 0.9, 0x334155);
      // Offshore tidal granite Fort National linked by low-tide stone causeway
      b.box(3.4, 0.75, 2.4, 1.1, 0.25, 3.2, 0x94a3b8); // tidal stone path
      b.box(4.2, 0.55, 3.8, 3.0, 2.2, 2.6, 0x64748b); // Fort National rock bastion
      b.box(4.2, 2.75, 3.8, 1.8, 1.0, 1.6, 0x94a3b8); // fort casemate
      // French tricolor waving on ramparts
      b.box(4.2, 3.75, 3.8, 0.16, 1.8, 0.16, 0xf8fafc);
      b.box(4.45, 5.05, 3.8, 0.25, 0.45, 0.1, 0x2563eb);
      b.box(4.7, 5.05, 3.8, 0.25, 0.45, 0.1, 0xf8fafc);
      b.box(4.95, 5.05, 3.8, 0.25, 0.45, 0.1, 0xef4444);
      return true;
    }

    case 'fr2biarritz': {
      // Churning turquoise Bay of Biscay swells & white surf foam
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.55, 1.4, 12.2, 0.2, 4.2, 0x38bdf8, { opacity: 0.75 });
      for (const [fx, fz] of [[-1.6, 2.6], [1.8, 3.2], [4.2, 1.2], [-3.8, 3.8]]) {
        b.box(fx, 0.6, fz, 2.2, 0.22, 0.8, 0xf8fafc); // white Atlantic surf lines
      }
      // Rocky Basque mainland headland on left
      b.box(-4.8, 0.55, -1.2, 3.4, 3.8, 5.6, 0x78716c);
      b.box(-4.8, 4.35, -1.2, 3.4, 0.65, 5.4, 0x16a34a);
      // Iconic 1887 Gustave Eiffel slender iron truss footbridge spanning the waves!
      b.box(-0.7, 3.55, -0.4, 5.2, 0.35, 1.1, 0x334155); // iron deck
      b.box(-0.7, 3.9, 0.1, 5.2, 0.55, 0.14, 0x475569); // front lattice railing
      b.box(-0.7, 3.9, -0.9, 5.2, 0.55, 0.14, 0x475569); // back lattice railing
      b.box(-0.7, 2.4, -0.4, 0.65, 1.15, 1.0, 0x475569); // central arched strut
      // Dramatic wave-tunneled Rocher de la Vierge sea crag on right!
      b.box(2.3, 0.55, -0.4, 1.6, 4.4, 2.8, 0x78716c); // left rock leg
      b.box(4.7, 0.55, -0.4, 1.7, 4.4, 2.8, 0x57534e); // right rock leg (leaving tunnel arch!)
      b.box(3.5, 3.8, -0.4, 4.4, 2.2, 3.0, 0xa8a29e); // upper crag crown
      b.box(3.5, 6.0, -0.4, 2.8, 0.9, 2.0, 0x78716c); // statue pedestal
      // Gleaming white 1865 Virgin Mary maritime statue crowning the rock!
      b.box(3.5, 6.9, -0.4, 0.95, 2.5, 0.95, 0xf8fafc, { emissive: 0xe2e8f0, emissiveIntensity: 0.25 });
      b.box(3.5, 9.4, -0.4, 0.65, 0.65, 0.65, 0xf8fafc);
      return true;
    }

    case 'fr2fourviere': {
      // Lush green Fourvière Hill terrace overlooking Lyon
      b.box(0, 0, 0, 13.0, 0.8, 11.8, 0x15803d);
      b.box(0, 0.8, -0.4, 10.6, 1.2, 8.6, 0x16a34a);
      b.box(0, 2.0, -0.4, 9.2, 0.7, 7.2, 0xd6d3d1); // marble esplanade terrace
      // Diagonal funicular incline track climbing Fourvière Hill
      for (let i = 0; i < 4; i++) {
        b.box(-4.6, 0.6 + i * 0.45, 4.6 - i * 0.75, 1.0, 0.25, 0.9, 0x64748b);
      }
      // Gleaming white Romano-Byzantine Basilica of Notre-Dame de Fourvière!
      b.box(-0.6, 2.7, -0.4, 5.8, 4.2, 4.6, 0xf8fafc);
      // Ornate Corinthian portico columns on front
      for (const px of [-2.4, -1.2, 0.0, 1.2]) {
        b.box(px, 2.7, 2.05, 0.42, 3.6, 0.42, 0xf1f5f9);
      }
      b.box(-0.6, 6.3, 2.0, 4.8, 1.2, 0.6, 0xe2e8f0); // triangular sculpted pediment
      b.box(-0.6, 6.9, -0.4, 5.4, 1.1, 4.2, 0x475569); // pitched dark slate nave roof
      // Four iconic octagonal corner turrets ("upside-down elephant")!
      for (const [tx, tz] of [[-3.3, 1.6], [2.1, 1.6], [-3.3, -2.4], [2.1, -2.4]]) {
        b.box(tx, 2.7, tz, 1.45, 6.4, 1.45, 0xf8fafc);
        b.box(tx, 9.1, tz, 1.65, 0.75, 1.65, 0xe2e8f0); // crenellated octagonal parapet
        b.box(tx, 9.85, tz, 0.85, 0.9, 0.85, 0x64748b); // pointed lantern cap
      }
      // Adjacent Chapel of the Virgin topped by the famous gleaming GOLDEN Virgin statue!
      b.box(3.4, 2.7, -0.4, 2.0, 4.8, 2.0, 0xf1f5f9);
      b.box(3.4, 7.5, -0.4, 1.5, 1.1, 1.5, 0xe2e8f0);
      b.box(3.4, 8.6, -0.4, 0.7, 2.1, 0.7, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      return true;
    }

    case 'fr2colmar': {
      // Tranquil green-blue Lauch River canal of Alsace's Little Venice
      b.box(0, 0, 1.4, 13.0, 0.55, 8.8, 0x0d9488);
      b.box(0, 0.55, 1.8, 12.2, 0.14, 7.6, 0x14b8a6, { opacity: 0.7 });
      // Stone quay embankment along back bank
      b.box(0, 0.55, -3.2, 13.0, 0.85, 5.2, 0xd6d3d1);
      // Row of storybook pastel Alsatian colombage half-timbered houses!
      const houses: [number, number, number, number][] = [
        [-4.5, 2.6, 4.4, 0x7dd3fc], // fishmonger sky-blue
        [-1.8, 2.5, 5.0, 0xfde047], // buttercup yellow
        [0.9, 2.5, 4.6, 0xfca5a5],  // coral rose
        [3.7, 2.8, 4.8, 0x86efac],  // pastel mint
      ];
      for (const [hx, hw, hh, col] of houses) {
        b.box(hx, 1.4, -2.4, hw, hh, 3.0, col);
        // Dark oak colombage timber beams across each facade
        b.box(hx, 3.1, -0.88, hw + 0.08, 0.22, 0.14, 0x451a03);
        b.box(hx, 4.6, -0.88, hw + 0.08, 0.22, 0.14, 0x451a03);
        b.box(hx - hw * 0.35, 1.4, -0.88, 0.2, hh, 0.14, 0x451a03);
        b.box(hx + hw * 0.35, 1.4, -0.88, 0.2, hh, 0.14, 0x451a03);
        // Steep stepped Alsatian gabled tile roof
        b.box(hx, 1.4 + hh, -2.4, hw + 0.2, 1.1, 3.2, 0x9a3412);
        b.box(hx, 2.5 + hh, -2.4, hw * 0.6, 0.95, 2.8, 0x7c2d12);
      }
      // Stone flower-decked bridge spanning the Lauch canal!
      b.box(0.6, 1.2, 2.4, 11.4, 0.55, 1.6, 0xa8a29e);
      for (const fx of [-3.2, -1.2, 0.8, 2.8, 4.6]) {
        b.box(fx, 1.75, 3.12, 1.1, 0.5, 0.35, 0xef4444); // overflowing red geranium boxes
        b.box(fx, 1.75, 1.68, 1.1, 0.5, 0.35, 0xec4899);
      }
      // Flat-bottomed wooden canal boat gliding under bridge
      b.box(-2.4, 0.55, 4.6, 2.8, 0.45, 1.0, 0x92400e);
      return true;
    }

    // ==========================================
    // 🇮🇹 ITALY (11)
    // ==========================================
    case 'it2vernazza': {
      // Crystal Ligurian harbor water
      b.box(0, 0, 2.2, 13.0, 0.55, 7.4, 0x0284c7);
      b.box(-1.0, 0.55, 2.2, 7.6, 0.15, 5.2, 0x22d3ee, { opacity: 0.7 });
      // Stone harbor breakwater pier & sandy boat landing piazza
      b.box(-3.8, 0.55, 3.8, 4.8, 0.7, 1.4, 0xa8a29e);
      b.box(0.4, 0.55, 0.4, 3.8, 0.5, 2.4, 0xfde68a); // Vernazza harbor piazza beach
      // Colorful Ligurian fishing boats pulled onto cove
      for (const [bx, bz, col] of [[-0.4, 2.2, 0xef4444], [1.2, 2.6, 0xfacc15], [-1.8, 1.8, 0x3b82f6]]) {
        b.box(bx, 0.65, bz, 1.25, 0.4, 0.65, col);
      }
      // Steep terraced vineyard cliffs rising behind
      b.box(0, 0.55, -3.4, 13.0, 4.4, 4.4, 0x15803d);
      b.box(-4.4, 0.55, -0.4, 3.8, 3.6, 4.6, 0x57534e); // Castello Doria rocky headland
      // Cascading pastel Cinque Terre tower-houses!
      const towerHouses: [number, number, number, number, number][] = [
        [-2.2, 1.0, -1.0, 3.6, 0xf97316],
        [-0.4, 1.6, -2.0, 4.2, 0xfacc15],
        [1.4, 1.4, -1.8, 4.0, 0xfb7185],
        [3.2, 1.8, -2.2, 4.4, 0xfdba74],
        [4.8, 1.0, -0.6, 3.4, 0xfef08a],
      ];
      for (const [hx, hy, hz, hh, col] of towerHouses) {
        b.box(hx, hy, hz, 1.75, hh, 1.9, col);
        b.box(hx, hy + hh, hz, 1.85, 0.45, 2.0, 0x9a3412);
      }
      // Seaside octagonal belltower of Santa Margherita d'Antiochia on right!
      b.box(4.2, 0.55, 1.4, 2.2, 3.0, 2.2, 0xd6d3d1);
      b.box(4.2, 3.55, 1.4, 1.35, 3.0, 1.35, 0xe7e5e4);
      b.box(4.2, 6.55, 1.4, 1.5, 0.7, 1.5, 0x7c2d12);
      // Iconic cylindrical stone Castello Doria watchtower on left headland!
      b.box(-4.4, 4.15, 0.4, 2.0, 4.2, 2.0, 0xa8a29e);
      b.box(-4.4, 8.35, 0.4, 2.25, 0.55, 2.25, 0x78716c);
      return true;
    }

    case 'it2matera': {
      // Deep Gravina limestone ravine floor & stepped golden calcarenite cliffs
      b.box(0, 0, 3.4, 13.0, 0.65, 5.0, 0x78716c);
      b.box(0, 0.65, 4.2, 12.6, 0.2, 1.6, 0x15803d); // canyon scrub
      // Stepped honey-gold Sassi di Matera rupestrian cave city tiers!
      b.box(0, 0.65, 0.8, 12.2, 2.2, 3.0, 0xd6b88d);
      b.box(0, 2.85, -1.2, 11.4, 2.5, 3.4, 0xe5cfa8);
      b.box(0, 5.35, -3.0, 10.2, 2.6, 3.4, 0xd6b88d);
      // Stacked cave houses, dark arched cave portals & glowing warm amber dusk windows!
      const caves: [number, number, number, number][] = [
        [-4.4, 1.2, 2.2, 1.8], [-2.0, 1.0, 2.1, 2.1], [0.6, 1.2, 2.2, 1.9], [3.4, 1.0, 2.1, 2.0],
        [-3.6, 3.4, 0.4, 2.0], [-0.8, 3.5, 0.3, 2.2], [2.2, 3.4, 0.4, 2.1], [4.5, 3.2, 0.5, 1.8],
        [-2.8, 5.8, -1.3, 1.9], [0.2, 5.9, -1.4, 2.1], [3.0, 5.7, -1.3, 1.9],
      ];
      for (const [cx, cy, cz, ch] of caves) {
        b.box(cx, cy, cz - 0.5, 2.1, ch, 1.8, 0xf3e4c6);
        b.box(cx, cy + ch, cz - 0.5, 2.2, 0.35, 1.9, 0xb45309); // warm terracotta roof-over-street
        // Arched dark doorway + warm glowing lantern window
        b.box(cx - 0.35, cy + 0.25, cz + 0.42, 0.5, 0.9, 0.14, 0x292524);
        b.box(cx + 0.4, cy + 0.75, cz + 0.42, 0.45, 0.45, 0.14, 0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 0.75 });
      }
      // Matera Duomo & tall Apulian-Romanesque belltower crowning the Civita crest!
      b.box(0.4, 7.95, -3.4, 4.4, 2.4, 2.6, 0xf5ebd6);
      b.box(2.4, 7.95, -3.2, 1.45, 4.8, 1.45, 0xe7d6b7); // cathedral campanile
      b.box(2.4, 12.75, -3.2, 1.0, 1.0, 1.0, 0xb45309);
      return true;
    }

    case 'it2alberobello': {
      // Sun-drenched Puglia cobbled limestone alleyway
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xe7e5e4);
      b.box(0, 0.7, 3.2, 11.4, 0.16, 2.6, 0xd6d3d1); // Rione Monti lane
      // Cluster of 5 iconic whitewashed dry-stone Trulli cottages with grey conical roofs!
      const trulli: [number, number, number, number][] = [
        [-3.6, -1.8, 3.0, 2.4],
        [0.0, -2.4, 3.6, 2.8],
        [3.6, -1.6, 2.9, 2.3],
        [-2.2, 1.6, 2.6, 2.1],
        [2.5, 1.4, 2.8, 2.2],
      ];
      for (const [tx, tz, tw, th] of trulli) {
        // Dazzling lime-whitewashed base cottage
        b.box(tx, 0.7, tz, tw, th, tw, 0xf8fafc);
        b.box(tx, 0.7, tz + tw * 0.5 + 0.05, 0.75, 1.35, 0.14, 0x78350f); // wooden cottage door
        // Mortarless corbeled grey limestone stepped cone roof!
        for (let step = 0; step < 5; step++) {
          const rw = tw * (1.08 - step * 0.2);
          b.box(tx, 0.7 + th + step * 0.62, tz, rw, 0.65, rw, step % 2 === 0 ? 0x64748b : 0x475569);
        }
        // White chalk protective symbol on cone face + carved stone pinnacle on top!
        b.box(tx, 0.7 + th + 1.15, tz + tw * 0.34, 0.45, 0.6, 0.12, 0xf8fafc);
        b.box(tx, 0.7 + th + 3.1, tz, 0.42, 0.85, 0.42, 0xf8fafc); // white pinnacle
      }
      // Mediterranean olive tree & terracotta flower pots along lane
      b.box(-4.6, 0.7, 3.2, 0.4, 2.2, 0.4, 0x78350f);
      b.box(-4.6, 2.9, 3.2, 2.0, 1.4, 2.0, 0x65a30d);
      b.box(4.6, 0.7, 3.6, 0.65, 0.6, 0.65, 0xc2410c);
      b.box(4.6, 1.3, 3.6, 0.85, 0.6, 0.85, 0xef4444);
      return true;
    }

    case 'it2bellagio': {
      // Deep sapphire glacial Lake Como
      b.box(0, 0, 1.8, 13.0, 0.55, 8.2, 0x0369a1);
      b.box(0, 0.55, 2.2, 12.2, 0.15, 6.8, 0x0ea5e9, { opacity: 0.65 });
      // Lush green Bellagio promontory & towering Prealpine mountain backdrop
      b.box(0, 0.55, -2.6, 12.4, 1.2, 5.4, 0x16a34a);
      b.box(-3.6, 1.75, -4.4, 5.4, 4.6, 2.4, 0x334155); // alpine ridge
      b.box(-3.6, 6.35, -4.4, 2.6, 1.2, 1.8, 0xf8fafc); // snow-dusted peak
      b.box(3.4, 1.75, -4.4, 5.0, 4.0, 2.4, 0x475569);
      b.box(3.4, 5.75, -4.4, 2.2, 1.0, 1.6, 0xf8fafc);
      // Neoclassical cream Villa Melzi overlooking the lake with pink azalea terraces!
      b.box(0, 1.75, -1.4, 6.6, 3.2, 2.8, 0xfef9c3);
      b.box(0, 4.95, -1.4, 7.0, 0.85, 3.1, 0xb45309); // terracotta hip roof
      // Classical white portico columns & balustrade
      for (const px of [-2.2, -0.75, 0.75, 2.2]) {
        b.box(px, 1.75, 0.1, 0.34, 2.8, 0.34, 0xf8fafc);
      }
      b.box(0, 0.7, 0.5, 7.6, 0.45, 0.9, 0xf1f5f9); // lakeside garden promenade
      for (const azx of [-3.2, -1.4, 1.4, 3.2]) {
        b.box(azx, 1.15, 0.5, 0.9, 0.65, 0.6, 0xec4899); // blooming pink azaleas
      }
      // Tall dark Italian cypress spires flanking the villa!
      for (const [cx, cz] of [[-4.5, -1.2], [-3.8, -0.4], [4.4, -1.2], [3.8, -0.4]]) {
        b.box(cx, 1.75, cz, 0.75, 4.4, 0.75, 0x14532d);
        b.box(cx, 6.15, cz, 0.42, 1.1, 0.42, 0x166534);
      }
      // Classic mahogany wooden Riva motorboat gliding on Lake Como!
      b.box(1.6, 0.55, 3.6, 3.0, 0.5, 1.0, 0x92400e);
      b.box(2.0, 1.05, 3.6, 1.0, 0.35, 0.85, 0xfef3c7);
      return true;
    }

    case 'it2veronaarena': {
      // Piazza Bra stone square
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xe7e5e4);
      // Warm rose-pink Valpolicella limestone Roman elliptical amphitheatre!
      const pinkStone = 0xe8b4a0;
      const deepPink = 0xd4957e;
      // Elliptical sand arena floor & opera stage
      b.box(0, 0.65, 0, 5.4, 0.25, 3.8, 0xfef3c7);
      b.box(1.4, 0.9, 0, 1.8, 0.4, 2.4, 0xb91c1c); // summer opera stage carpet
      // Stepped elliptical stone seating tiers (cavea) & 2-story arched wall around perimeter
      const segments = 16;
      for (let i = 0; i < segments; i++) {
        const ang = (i / segments) * Math.PI * 2;
        const rx = Math.cos(ang) * 4.7;
        const rz = Math.sin(ang) * 3.7;
        // Outer 2-story pink marble ring
        b.box(rx, 0.65, rz, 1.65, 3.4, 1.45, i % 2 === 0 ? pinkStone : deepPink);
        // Dark Roman arch openings
        b.box(rx * 1.05, 1.05, rz * 1.05, 0.7, 1.0, 0.7, 0x292524);
        b.box(rx * 1.05, 2.45, rz * 1.05, 0.7, 0.95, 0.7, 0x292524);
        // Stepped inner seating tier
        b.box(rx * 0.76, 0.65, rz * 0.76, 1.35, 1.85, 1.25, 0xf1d5c8);
      }
      // Iconic surviving taller 3-story outer facade wing ("L'Ala") on back-left!
      for (let k = 0; k < 4; k++) {
        const ang = Math.PI * 0.92 + k * 0.2;
        const wx = Math.cos(ang) * 5.2;
        const wz = Math.sin(ang) * 4.1;
        b.box(wx, 0.65, wz, 1.5, 5.6, 1.2, pinkStone);
        b.box(wx * 1.03, 4.35, wz * 1.03, 0.65, 1.05, 0.65, 0x292524); // 3rd-story arch!
      }
      return true;
    }

    case 'it2faraglioni': {
      // Electric-blue Mediterranean Tyrrhenian Sea
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.55, 0, 12.2, 0.18, 10.8, 0x06b6d4, { opacity: 0.75 });
      // Stack 1 (Left): Stella (109 m) — tallest rugged limestone monolith with pine crown
      b.box(-4.2, 0.55, -1.0, 3.0, 5.4, 3.0, 0xd6d3d1);
      b.box(-4.2, 5.95, -1.0, 2.2, 2.8, 2.2, 0xe7e5e4);
      b.box(-4.2, 8.75, -1.0, 1.8, 0.95, 1.8, 0x15803d); // Mediterranean umbrella pines
      b.box(-4.2, 0.55, -1.0, 3.5, 0.25, 3.5, 0xe0f2fe);
      // Stack 2 (Center): Faraglione di Mezzo (81 m) — iconic BOAT-PASSABLE NATURAL SEA ARCH!
      b.box(-1.3, 0.55, 0.4, 1.4, 4.4, 2.6, 0xcbd5e1); // left arch pillar
      b.box(1.3, 0.55, 0.4, 1.4, 4.4, 2.6, 0xcbd5e1);  // right arch pillar
      b.box(0, 4.4, 0.4, 4.1, 2.4, 2.8, 0xe2e8f0);    // soaring limestone bridge span!
      b.box(0, 6.8, 0.4, 2.8, 1.2, 2.0, 0xf1f5f9);
      b.box(0, 8.0, 0.4, 2.0, 0.75, 1.6, 0x16a34a);
      // Stack 3 (Right): Scopolo (104 m) — pointed outer spire home of the blue Capri lizard!
      b.box(4.3, 0.55, -0.4, 2.8, 4.8, 2.8, 0xd6d3d1);
      b.box(4.3, 5.35, -0.4, 2.0, 2.9, 2.0, 0xe7e5e4);
      b.box(4.3, 8.25, -0.4, 1.1, 1.3, 1.1, 0xf1f5f9);
      b.box(4.3, 0.55, -0.4, 3.3, 0.25, 3.3, 0xe0f2fe);
      // Classic white Capri gozzo boat gliding right through the arch of Faraglione di Mezzo!
      b.box(0, 0.55, 1.2, 0.95, 0.42, 2.4, 0xf8fafc);
      b.box(0, 0.97, 1.2, 0.75, 0.25, 1.4, 0x92400e); // wooden deck
      b.box(0, 0.6, 3.2, 0.55, 0.14, 1.8, 0xf8fafc); // white boat wake!
      return true;
    }

    case 'it2agrigento': {
      // Sun-baked Sicilian golden limestone ridge
      b.box(0, 0, 0, 13.0, 0.8, 11.8, 0xd9b382);
      b.box(0, 0.8, 0, 11.2, 0.7, 9.6, 0xc2955d);
      // Stepped classical crepidoma stylobate of the Temple of Concordia (430 BC)
      b.box(0, 1.5, 0, 9.4, 0.5, 5.4, 0xe5c185);
      b.box(0, 2.0, 0, 8.8, 0.5, 4.8, 0xefd29c);
      // Inner golden sandstone cella sanctuary walls
      b.box(0, 2.5, 0, 5.2, 3.4, 2.2, 0xd4a359);
      // Crisp hexastyle Doric colonnade all around the temple!
      const colColor = 0xf0cc88;
      for (const cx of [-3.9, -2.6, -1.3, 0, 1.3, 2.6, 3.9]) {
        b.box(cx, 2.5, 2.0, 0.55, 3.6, 0.55, colColor);
        b.box(cx, 2.5, -2.0, 0.55, 3.6, 0.55, colColor);
      }
      for (const cz of [-0.7, 0.7]) {
        b.box(-3.9, 2.5, cz, 0.55, 3.6, 0.55, colColor);
        b.box(3.9, 2.5, cz, 0.55, 3.6, 0.55, colColor);
      }
      // Architrave & triglyph frieze wrapping the colonnade
      b.box(0, 6.1, 2.0, 8.6, 0.85, 0.75, 0xe2b66c);
      b.box(0, 6.1, -2.0, 8.6, 0.85, 0.75, 0xe2b66c);
      b.box(-3.9, 6.1, 0, 0.75, 0.85, 4.7, 0xe2b66c);
      b.box(3.9, 6.1, 0, 0.75, 0.85, 4.7, 0xe2b66c);
      // Intact twin classical triangular pediments at both ends!
      for (const px of [-3.9, 3.9]) {
        b.box(px, 6.95, 0, 0.7, 0.65, 3.8, 0xf0cc88);
        b.box(px, 7.6, 0, 0.7, 0.6, 2.4, 0xf0cc88);
        b.box(px, 8.2, 0, 0.7, 0.55, 1.1, 0xf0cc88);
      }
      // Blooming Sicilian pink almond & ancient green olive trees flanking the ridge!
      b.box(-5.2, 0.8, 3.8, 0.42, 2.2, 0.42, 0x78350f);
      b.box(-5.2, 3.0, 3.8, 2.1, 1.5, 2.1, 0xf9a8d4); // blooming almond blossoms!
      b.box(5.0, 0.8, 3.6, 0.45, 2.0, 0.45, 0x78350f);
      b.box(5.0, 2.8, 3.6, 2.2, 1.4, 2.2, 0x65a30d); // gnarled olive tree
      return true;
    }

    case 'it2siena': {
      // Sloping terracotta-brick shell-shaped Piazza del Campo!
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xb91c1c);
      b.box(0, 0.7, 1.8, 11.4, 0.35, 7.4, 0xc2410c); // warm brick shell bowl
      // Radial white travertine lines dividing the 9 Council wedges!
      for (const rx of [-3.8, -1.9, 0, 1.9, 3.8]) {
        b.box(rx, 1.05, 2.2, 0.25, 0.12, 6.4, 0xf8fafc);
      }
      b.box(0, 1.05, 5.1, 10.6, 0.22, 0.5, 0xf1f5f9); // outer travertine rim
      // Gothic red-brick Palazzo Pubblico anchoring the base of the shell
      b.box(-0.6, 0.7, -3.0, 8.6, 3.8, 2.8, 0x9a3412);
      b.box(-0.6, 4.5, -3.0, 4.6, 1.2, 2.6, 0xb91c1c); // raised central wing
      // Pale travertine ground arcade & triple-arch Gothic windows
      b.box(-0.6, 0.7, -1.55, 8.6, 1.35, 0.25, 0xe7e5e4);
      for (const wx of [-3.6, -2.0, -0.4, 1.2, 2.8]) {
        b.box(wx, 2.6, -1.55, 0.75, 1.1, 0.2, 0x1e293b);
      }
      // Iconic slender 87 m red-brick Torre del Mangia crowned in white travertine!
      b.box(4.2, 0.7, -2.8, 1.65, 9.6, 1.65, 0xb91c1c);
      // Flared white travertine corbelled bell loggia at the summit!
      b.box(4.2, 10.3, -2.8, 2.25, 1.25, 2.25, 0xf8fafc);
      b.box(4.2, 11.55, -2.8, 1.55, 1.1, 1.55, 0xe2e8f0); // open bell belfry
      b.box(4.2, 12.65, -2.8, 1.75, 0.4, 1.75, 0xf8fafc);
      // Tiny white marble Cappella di Piazza at tower foot
      b.box(4.2, 0.7, -1.35, 1.9, 1.6, 1.2, 0xf8fafc);
      return true;
    }

    case 'it2sangimignano': {
      // Rolling Chianti green hilltop & medieval stone perimeter ramparts
      b.box(0, 0, 0, 13.0, 0.85, 11.8, 0x4d7c0f);
      b.box(0, 0.85, 0, 10.4, 1.4, 9.2, 0xa8a29e); // walled hill plateau
      // Tuscan dark-green cypress trees ringing the ramparts
      for (const [cx, cz] of [[-5.6, 4.2], [-4.8, 4.8], [5.4, 4.0], [5.6, -3.6], [-5.4, -3.8]]) {
        b.box(cx, 0.85, cz, 0.65, 3.2, 0.65, 0x14532d);
      }
      // Cluster of terracotta-roofed medieval village buildings around Piazza della Cisterna
      for (const [hx, hz, hw, hh] of [
        [-3.2, 1.8, 2.4, 2.2], [0.2, 2.4, 2.6, 2.0], [3.2, 1.8, 2.4, 2.3],
        [-3.4, -2.0, 2.6, 2.4], [3.4, -2.0, 2.6, 2.2],
      ]) {
        b.box(hx, 2.25, hz, hw, hh, 2.2, 0xe7dcc3);
        b.box(hx, 2.25 + hh, hz, hw + 0.15, 0.55, 2.35, 0xb45309);
      }
      // Iconic bristling "Medieval Manhattan" skyline of 7 tall square honey-stone towers!
      const towers: [number, number, number, number, number][] = [
        [0.0, -0.4, 1.75, 8.8, 0xd6c49e],   // Tallest 54 m Torre Grossa!
        [-2.2, -0.8, 1.4, 7.6, 0xc7b38b],   // Twin Salvucci Tower West
        [-0.9, -2.2, 1.35, 7.2, 0xd6c49e],  // Twin Salvucci Tower North
        [2.2, -0.6, 1.45, 7.4, 0xc2ab82],   // Torre Rognosa
        [-3.4, 0.4, 1.25, 6.2, 0xd6c49e],   // West noble tower
        [3.5, 0.6, 1.25, 5.8, 0xc7b38b],    // East noble tower
        [1.4, 1.5, 1.2, 5.4, 0xd6c49e],     // South noble tower
      ];
      for (const [tx, tz, tw, th, col] of towers) {
        b.box(tx, 2.25, tz, tw, th, tw, col);
        b.box(tx, 2.25 + th, tz, tw + 0.14, 0.42, tw + 0.14, 0xa8a29e); // stone parapet
      }
      return true;
    }

    case 'it2portofino': {
      // Sheltered emerald-turquoise Portofino cove
      b.box(0, 0, 1.8, 13.0, 0.55, 8.2, 0x0d9488);
      b.box(-0.6, 0.55, 2.0, 9.6, 0.16, 6.6, 0x2dd4bf, { opacity: 0.7 });
      // Stone piazzetta waterfront curving along back & left
      b.box(-1.2, 0.55, -2.6, 10.6, 0.75, 3.4, 0xe7e5e4);
      // Iconic tall pastel Ligurian Riviera houses curving snugly around the harbor!
      const facades: [number, number, number, number][] = [
        [-5.2, 1.65, 4.4, 0xf97316], // terracotta
        [-3.5, 1.65, 4.8, 0xfacc15], // Riviera ochre
        [-1.8, 1.65, 4.5, 0xfb7185], // salmon rose
        [-0.1, 1.65, 4.9, 0xfdba74], // warm apricot
        [1.6, 1.65, 4.3, 0xfef08a],  // pale butter
      ];
      for (const [fx, fw, fh, col] of facades) {
        b.box(fx, 1.3, -2.6, fw, fh, 2.2, col);
        b.box(fx, 1.3 + fh, -2.6, fw + 0.1, 0.55, 2.35, 0x9a3412);
        // Green Ligurian trompe-l'oeil shutters
        b.box(fx, 2.7, -1.48, 0.55, 0.8, 0.12, 0x15803d);
        b.box(fx, 4.2, -1.48, 0.55, 0.8, 0.12, 0x15803d);
      }
      // Lush pine-draped headland & hilltop Castello Brown on right!
      b.box(4.6, 0.55, -1.6, 3.8, 4.2, 5.4, 0x15803d);
      b.box(4.6, 4.75, -1.6, 2.4, 2.2, 2.4, 0xe7dcc3); // Castello Brown fortress
      b.box(4.6, 6.95, -1.6, 2.6, 0.65, 2.6, 0xb45309);
      for (const [px, pz] of [[3.6, 0.4], [5.4, 0.2], [4.2, -3.6]]) {
        b.box(px, 4.75, pz, 0.9, 1.6, 0.9, 0x166534); // Mediterranean umbrella pines
      }
      // Sleek white luxury yachts moored in the emerald cove!
      b.box(-2.4, 0.55, 2.6, 3.6, 0.65, 1.35, 0xf8fafc);
      b.box(-2.1, 1.2, 2.6, 2.0, 0.6, 1.0, 0xe0f2fe);
      b.box(1.8, 0.55, 3.8, 2.6, 0.55, 1.05, 0xf8fafc);
      b.box(2.0, 1.1, 3.8, 1.3, 0.45, 0.8, 0x0284c7);
      return true;
    }

    case 'it2bologna': {
      // Warm terracotta Piazza di Porta Ravegnana & Bologna arcaded porticos
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6d3d1);
      // Bologna's famous arched ochre & terracotta porticoed palazzi framing the back
      b.box(-4.2, 0.7, -3.4, 4.0, 3.4, 2.8, 0xf59e0b);
      b.box(4.2, 0.7, -3.4, 4.0, 3.2, 2.8, 0xc2410c);
      for (const ax of [-5.2, -3.2, 3.2, 5.2]) {
        b.box(ax, 0.7, -1.95, 1.0, 1.6, 0.25, 0x292524); // portico arches
      }
      // Tall 97.2 m red-brick Torre degli Asinelli (left) with slight lean & crenellated summit!
      for (let i = 0; i < 10; i++) {
        const w = 2.25 - i * 0.07;
        const leanX = -2.0 - i * 0.06; // subtle authentic westward tilt
        b.box(leanX, 0.7 + i * 1.05, 0.2, w, 1.08, w, i % 2 === 0 ? 0xb91c1c : 0x9a3412);
      }
      b.box(-2.6, 11.2, 0.2, 2.0, 0.65, 2.0, 0x7c2d12); // crenellated summit gallery
      b.box(-2.6, 11.85, 0.2, 1.15, 0.9, 1.15, 0x9a3412); // lantern turret
      // Neighboring 48 m dramatically LEANING Torre Garisenda (right, 4-degree slant)!
      for (let i = 0; i < 6; i++) {
        const leanX = 1.6 + i * 0.34; // dramatic visible tilt!
        b.box(leanX, 0.7 + i * 1.02, 0.6, 2.05, 1.05, 2.05, i % 2 === 0 ? 0xc2410c : 0x9a3412);
      }
      b.box(3.45, 6.85, 0.6, 2.15, 0.45, 2.15, 0x7c2d12);
      // Warm selenite stone base plinth around Asinelli
      b.box(-2.0, 0.7, 0.2, 3.0, 1.2, 3.0, 0xe7dcc3);
      return true;
    }

    // ==========================================
    // 🇯🇵 JAPAN (11)
    // ==========================================
    case 'jp2kinkakuji': {
      // Tranquil Kyoko-chi ("Mirror Pond") & mossy Kyoto rock islets
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0f766e);
      b.box(0, 0.55, 0.6, 11.8, 0.14, 10.2, 0x14b8a6, { opacity: 0.75 });
      b.box(-4.2, 0.55, 3.4, 2.8, 0.9, 2.2, 0x57534e); // rock islet
      b.box(-4.2, 1.45, 3.4, 0.4, 1.6, 0.4, 0x78350f);
      b.box(-4.2, 3.05, 3.4, 2.0, 0.9, 2.0, 0x15803d); // sculpted Kyoto pine
      b.box(4.6, 0.55, -2.6, 2.8, 1.1, 3.6, 0x166534); // maple shore
      b.box(4.6, 1.65, -2.6, 2.2, 2.4, 2.4, 0xdc2626); // crimson autumn maple!
      // Stone foundation plinth at pond's edge
      b.box(-0.2, 0.55, -0.8, 6.6, 0.75, 5.4, 0x78716c);
      // Tier 1: White-plaster & dark cedar Heian Shinden palace floor + waterside deck
      b.box(-0.2, 1.3, -0.8, 5.8, 2.0, 4.6, 0xf8fafc);
      b.box(-3.5, 1.3, 0.2, 1.8, 0.45, 2.2, 0x92400e); // fishing viewing deck over pond
      b.box(-0.2, 3.3, -0.8, 7.2, 0.65, 6.0, 0x334155); // overhanging dark shingled eaves
      // Tier 2: Pure gleaming GOLD-LEAF samurai story!
      const gold = 0xfacc15;
      const goldOpts = { emissive: 0xd97706, emissiveIntensity: 0.45 };
      b.box(-0.2, 3.95, -0.8, 5.0, 2.0, 4.0, gold, goldOpts);
      b.box(-0.2, 5.95, -0.8, 6.4, 0.65, 5.4, 0x334155); // curved dark eaves
      // Tier 3: Pure GOLD-LEAF Zen temple top floor + flaring pyramidal roof + Phoenix!
      b.box(-0.2, 6.6, -0.8, 3.4, 1.9, 3.0, gold, goldOpts);
      b.box(-0.2, 8.5, -0.8, 4.8, 0.65, 4.2, 0x334155);
      b.box(-0.2, 9.15, -0.8, 3.0, 0.7, 2.6, 0x1e293b);
      b.box(-0.2, 9.85, -0.8, 1.4, 0.6, 1.2, 0x1e293b);
      b.box(-0.2, 10.45, -0.8, 0.65, 1.2, 0.65, 0xfef08a, { emissive: 0xeab308, emissiveIntensity: 0.7 }); // golden phoenix!
      // Golden shimmer reflected in Kyoko-chi Mirror Pond!
      b.box(-0.2, 0.62, 3.2, 4.2, 0.1, 2.6, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.35, opacity: 0.75 });
      return true;
    }

    case 'jp2arashiyama': {
      // Sun-dappled forest earth & serene pale stone walking corridor
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      b.box(0, 0.65, 0, 3.4, 0.22, 11.4, 0xd6d3d1); // central walking lane
      // Traditional woven brown bamboo brushwood fences lining both sides of the path
      b.box(-2.0, 0.65, 0, 0.45, 1.5, 11.2, 0x92400e);
      b.box(2.0, 0.65, 0, 0.45, 1.5, 11.2, 0x92400e);
      // Towering emerald Moso bamboo stalk cathedral on left & right!
      const stalks: [number, number, number, number][] = [
        [-3.2, -4.4, 10.2, 0x22c55e], [-4.8, -3.6, 9.6, 0x16a34a], [-3.8, -2.0, 10.8, 0x4ade80],
        [-5.4, -1.0, 9.4, 0x15803d], [-3.1, 0.4, 10.4, 0x22c55e], [-4.6, 1.8, 9.8, 0x16a34a],
        [-3.4, 3.6, 10.2, 0x4ade80], [-5.2, 4.2, 9.0, 0x15803d],
        [3.2, -4.2, 10.4, 0x22c55e], [4.9, -3.2, 9.5, 0x16a34a], [3.6, -1.6, 10.6, 0x4ade80],
        [5.3, -0.4, 9.2, 0x15803d], [3.1, 1.0, 10.5, 0x22c55e], [4.7, 2.2, 9.8, 0x16a34a],
        [3.5, 3.8, 10.0, 0x4ade80], [5.2, 4.4, 9.1, 0x15803d],
      ];
      for (const [bx, bz, bh, col] of stalks) {
        b.box(bx, 0.65, bz, 0.55, bh, 0.55, col);
        // Bamboo node rings
        b.box(bx, 3.6, bz, 0.64, 0.14, 0.64, 0x14532d);
        b.box(bx, 6.8, bz, 0.64, 0.14, 0.64, 0x14532d);
      }
      // Lush sunlit emerald bamboo canopy arching overhead!
      b.box(-4.2, 9.8, 0, 4.4, 1.2, 10.4, 0x22c55e);
      b.box(4.2, 9.8, 0, 4.4, 1.2, 10.4, 0x16a34a);
      b.box(0, 10.6, -1.2, 5.2, 0.85, 8.6, 0x4ade80, { opacity: 0.9 });
      // Classic crimson Kyoto hand-pulled rickshaw along the path!
      b.box(0, 0.87, 2.2, 1.35, 1.15, 1.6, 0xb91c1c);
      b.box(0, 2.02, 1.9, 1.4, 0.6, 1.1, 0x1e293b); // folding hood
      return true;
    }

    case 'jp2todaiji': {
      // Nara Park lush green lawn & broad stone lantern approach
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d);
      b.box(0, 0.7, 1.6, 4.2, 0.2, 7.6, 0xd6d3d1); // paved temple approach
      // Stone plinth for monumental wooden Daibutsuden (Great Buddha Hall)
      b.box(0, 0.7, -2.0, 10.8, 0.9, 6.2, 0xa8a29e);
      // Massive lower hall timber facade (white plaster bays & crimson-brown cedar columns)
      b.box(0, 1.6, -2.0, 9.6, 3.0, 5.0, 0xf8fafc);
      for (const cx of [-4.4, -2.6, -0.9, 0.9, 2.6, 4.4]) {
        b.box(cx, 1.6, 0.52, 0.42, 3.0, 0.3, 0x7c2d12);
      }
      // Central golden glimpse of the 15 m Great Vairocana Buddha inside!
      b.box(0, 1.8, 0.48, 1.5, 2.3, 0.25, 0x292524);
      b.box(0, 2.1, 0.52, 0.95, 1.5, 0.18, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Lower sweeping dark tiled temple roof
      b.box(0, 4.6, -2.0, 11.2, 0.95, 6.4, 0x334155);
      // Upper clerestory hall & famous curved karahafu gable!
      b.box(0, 5.55, -2.0, 7.4, 2.1, 3.8, 0xf1f5f9);
      b.box(0, 5.55, 0.05, 2.4, 1.9, 0.45, 0xb45309); // ornate central wooden karahafu arch
      // Colossal upper hip-and-gable roof crowned with gleaming GOLDEN shibi finials!
      b.box(0, 7.65, -2.0, 9.4, 1.1, 5.2, 0x334155);
      b.box(0, 8.75, -2.0, 6.8, 1.15, 3.2, 0x1e293b);
      b.box(0, 9.9, -2.0, 5.4, 0.55, 1.1, 0x475569); // roof ridge
      b.box(-2.8, 10.2, -2.0, 0.75, 1.45, 0.65, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.6 }); // left golden shibi!
      b.box(2.8, 10.2, -2.0, 0.75, 1.45, 0.65, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.6 });  // right golden shibi!
      // Friendly bowing sacred Nara sika deer on the park lawn!
      for (const [dx, dz] of [[-3.4, 3.4], [3.2, 3.8], [1.6, 2.6]]) {
        b.box(dx, 0.7, dz, 0.95, 0.75, 0.45, 0xb45309); // tawny deer body
        b.box(dx + 0.42, 1.25, dz, 0.4, 0.65, 0.36, 0xd97706); // head & neck
        b.box(dx - 0.1, 1.15, dz, 0.25, 0.2, 0.48, 0xfef3c7); // white sika spots
      }
      return true;
    }

    case 'jp2nikko': {
      // Misty Nikko cedar forest terrace & granite steps
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0x14532d);
      b.box(0.8, 0.75, 2.2, 7.2, 0.45, 5.4, 0xd6d3d1); // shrine stone terrace
      // Towering ancient Tochigi sugi cedar trees framing the back
      for (const [tx, tz] of [[-5.2, -4.0], [-2.2, -4.4], [5.2, -3.8]]) {
        b.box(tx, 0.75, tz, 0.7, 7.2, 0.7, 0x5c2e0e);
        b.box(tx, 7.95, tz, 2.6, 2.6, 2.6, 0x166534);
      }
      // Dazzling ornate white-and-gold Yomeimon ("Gate of Sunlight")!
      const gold = 0xfacc15;
      const goldOpts = { emissive: 0xd97706, emissiveIntensity: 0.45 };
      b.box(1.4, 1.2, 0.2, 5.8, 2.8, 2.6, 0xf8fafc); // pure white carved columns
      b.box(1.4, 1.2, 0.2, 2.0, 2.4, 2.75, 0x292524); // central shrine passage
      b.box(1.4, 3.6, 0.2, 6.4, 0.75, 3.0, gold, goldOpts); // blazing gilded dragon frieze!
      b.box(1.4, 4.35, 0.2, 7.4, 0.65, 3.6, 0x1e293b); // lower curved roof
      b.box(1.4, 5.0, 0.2, 4.6, 1.75, 2.2, 0xdc2626); // crimson & gold upper balcony
      b.box(1.4, 5.4, 1.35, 4.8, 0.65, 0.2, gold, goldOpts); // gilded balustrade
      b.box(1.4, 6.75, 0.2, 6.4, 0.85, 3.4, 0x1e293b); // sweeping upper roof
      b.box(1.4, 7.6, 0.2, 4.4, 0.65, 1.6, gold, goldOpts); // gilded ridge ornaments
      // Iconic Five-Story Vermilion Nikko Pagoda rising on the left!
      for (let tier = 0; tier < 5; tier++) {
        const w = 2.5 - tier * 0.26;
        const y = 0.75 + tier * 1.55;
        b.box(-4.0, y, 0.8, w * 0.72, 1.05, w * 0.72, 0xdc2626);
        b.box(-4.0, y + 1.05, 0.8, w + 0.45, 0.5, w + 0.45, 0x1e293b);
      }
      b.box(-4.0, 8.5, 0.8, 0.28, 1.8, 0.28, gold, goldOpts); // golden sorin spire
      return true;
    }

    case 'jp2matsumoto': {
      // Wide reflective defensive castle moat
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.55, 0, 12.2, 0.14, 10.8, 0x0ea5e9, { opacity: 0.7 });
      // Massive battered ishigaki granite castle stone base rising from moat
      b.box(-0.6, 0.55, -1.2, 7.6, 2.0, 6.2, 0x78716c);
      b.box(-0.6, 2.55, -1.2, 6.8, 0.5, 5.4, 0xa8a29e);
      // Iconic Matsumoto Black Crow Castle (Karasu-jo) 5-tier black-and-white keep!
      const blackWood = 0x1e293b;
      const whitePlaster = 0xf8fafc;
      const roofSlate = 0x334155;
      // Tier 1 + Tsukimi Moon-Viewing Wing
      b.box(-0.6, 3.05, -1.2, 5.4, 1.3, 4.4, blackWood);
      b.box(-0.6, 4.35, -1.2, 5.4, 0.55, 4.4, whitePlaster);
      b.box(-0.6, 4.9, -1.2, 6.8, 0.55, 5.6, roofSlate);
      b.box(2.8, 3.05, -1.0, 2.0, 1.6, 2.2, 0xdc2626); // Moon-Viewing Pavilion red rail!
      b.box(2.8, 4.65, -1.0, 2.5, 0.5, 2.6, roofSlate);
      // Tier 2
      b.box(-0.8, 5.45, -1.2, 4.2, 1.1, 3.6, blackWood);
      b.box(-0.8, 6.55, -1.2, 4.2, 0.45, 3.6, whitePlaster);
      b.box(-0.8, 7.0, -1.2, 5.4, 0.55, 4.6, roofSlate);
      // Tier 3
      b.box(-0.8, 7.55, -1.2, 3.1, 1.0, 2.7, blackWood);
      b.box(-0.8, 8.55, -1.2, 3.1, 0.45, 2.7, whitePlaster);
      b.box(-0.8, 9.0, -1.2, 4.2, 0.55, 3.6, roofSlate);
      // Top Tier & twin golden shachihoko roof dolphins!
      b.box(-0.8, 9.55, -1.2, 2.2, 0.95, 2.0, blackWood);
      b.box(-0.8, 10.5, -1.2, 3.1, 0.65, 2.6, roofSlate);
      b.box(-1.8, 11.15, -1.2, 0.4, 0.7, 0.35, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      b.box(0.2, 11.15, -1.2, 0.4, 0.7, 0.35, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.5 });
      // Iconic arched VERMILION wooden Uzumi Bridge across the moat!
      b.box(1.8, 1.2, 3.4, 5.8, 0.45, 1.35, 0xdc2626);
      b.box(1.8, 1.65, 4.0, 5.8, 0.45, 0.16, 0xef4444);
      b.box(1.8, 1.65, 2.8, 5.8, 0.45, 0.16, 0xef4444);
      // Blooming spring sakura tree on moat bank
      b.box(-4.6, 0.55, 3.4, 0.45, 2.0, 0.45, 0x78350f);
      b.box(-4.6, 2.55, 3.4, 2.4, 1.8, 2.4, 0xf9a8d4);
      return true;
    }

    case 'jp2kenrokuen': {
      // Kasumigaike Pond & mossy emerald Kanazawa garden shores
      b.box(0, 0, 1.2, 13.0, 0.55, 9.4, 0x0d9488);
      b.box(0, 0.55, 1.6, 12.2, 0.14, 8.2, 0x14b8a6, { opacity: 0.75 });
      b.box(0, 0.55, -3.2, 13.0, 0.9, 5.4, 0x15803d); // mossy north bank
      b.box(-4.2, 0.55, 1.4, 4.4, 0.75, 4.6, 0x16a34a); // garden promontory
      // Iconic two-legged Kotojitoro granite stone lantern straddling land & water!
      b.box(2.2, 0.55, 1.2, 0.55, 2.2, 0.55, 0xa8a29e); // water leg
      b.box(3.3, 1.2, 0.2, 0.55, 1.55, 0.55, 0xa8a29e); // shore leg
      b.box(2.75, 2.75, 0.7, 1.75, 0.45, 1.45, 0xd6d3d1); // curved kotoji harp arch
      b.box(2.75, 3.2, 0.7, 1.05, 0.9, 1.05, 0xfef08a, { emissive: 0xd97706, emissiveIntensity: 0.65 }); // glowing stone firebox
      b.box(2.75, 4.1, 0.7, 2.2, 0.55, 2.2, 0x78716c); // wide curved umbrella cap
      b.box(2.75, 4.65, 0.7, 0.75, 0.45, 0.75, 0xa8a29e);
      // Curved wooden garden bridge spanning pond inlet
      b.box(-1.6, 1.25, 2.8, 3.6, 0.4, 1.2, 0x92400e);
      // Ancient spreading Karasaki Pine with iconic golden winter YUKITSURI snow-rope cone!
      b.box(-2.8, 1.45, -1.8, 0.8, 2.8, 0.8, 0x78350f);
      b.box(-2.8, 3.6, -1.8, 4.8, 1.5, 4.2, 0x166534); // wide spreading pine boughs
      b.box(-2.8, 1.45, -1.8, 0.25, 7.6, 0.25, 0xd97706); // central bamboo yukitsuri pole
      // Conical golden rope tiers descending from pole tip to pine boughs!
      for (let r = 0; r < 4; r++) {
        const rw = 1.1 + r * 1.15;
        b.box(-2.8, 8.2 - r * 0.9, -1.8, rw, 0.16, rw, 0xfacc15, { opacity: 0.85 });
      }
      // Red autumn Japanese maple accent & stone stepping pads
      b.box(4.6, 1.45, -2.8, 0.45, 2.2, 0.45, 0x78350f);
      b.box(4.6, 3.65, -2.8, 2.4, 1.8, 2.4, 0xdc2626);
      return true;
    }

    case 'jp2naoshima': {
      // Tranquil glassy azure Seto Inland Sea
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.55, 0, 12.4, 0.16, 10.8, 0x38bdf8, { opacity: 0.75 });
      // Distant hazy Seto Inland Sea green island silhouettes on horizon
      b.box(-4.2, 0.55, -4.8, 3.6, 1.3, 1.6, 0x15803d);
      b.box(4.0, 0.55, -4.6, 3.2, 1.1, 1.5, 0x166534);
      // Minimalist weathered grey concrete pier jutting out into the calm sea!
      b.box(0, 0.55, -0.6, 3.6, 1.0, 8.4, 0x94a3b8);
      b.box(0, 1.55, -0.6, 3.4, 0.2, 8.2, 0xcbd5e1);
      // Yayoi Kusama's giant canary-YELLOW Polka-Dot Pumpkin at the pier tip!
      const yellow = 0xfacc15;
      const dotBlack = 0x0f172a;
      // Sculpted ribbed pumpkin body at tip of pier (z = 2.0)
      b.box(0, 1.75, 2.0, 3.8, 0.9, 3.8, yellow);
      b.box(0, 2.65, 2.0, 4.6, 2.4, 4.6, yellow);
      b.box(0, 5.05, 2.0, 3.8, 0.95, 3.8, yellow);
      b.box(0, 6.0, 2.0, 2.2, 0.5, 2.2, yellow);
      // Signature descending black polka dots on all 4 sides of the Pumpkin!
      for (const px of [-1.4, 0, 1.4]) {
        b.box(px, 3.6, 4.32, 0.55, 0.55, 0.12, dotBlack);
        b.box(px, 2.6, 4.32, 0.36, 0.36, 0.12, dotBlack);
        b.box(px, 4.5, 4.32, 0.36, 0.36, 0.12, dotBlack);
        b.box(px, 3.6, -0.32, 0.55, 0.55, 0.12, dotBlack);
      }
      for (const pz of [0.6, 2.0, 3.4]) {
        b.box(2.32, 3.6, pz, 0.12, 0.55, 0.55, dotBlack);
        b.box(-2.32, 3.6, pz, 0.12, 0.55, 0.55, dotBlack);
        b.box(2.32, 2.65, pz, 0.12, 0.35, 0.35, dotBlack);
        b.box(-2.32, 2.65, pz, 0.12, 0.35, 0.35, dotBlack);
      }
      // Curved black-spotted pumpkin stem on top
      b.box(0, 6.5, 2.0, 0.7, 0.85, 0.7, dotBlack);
      b.box(0.25, 7.25, 2.0, 0.55, 0.55, 0.55, yellow);
      return true;
    }

    case 'jp2takachiho': {
      // Glowing jade-emerald Gokase River slicing down the center of the gorge!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0d9488);
      b.box(0, 0.55, 0, 5.0, 0.16, 11.6, 0x2dd4bf, { opacity: 0.8 });
      // Steep dark volcanic columnar-basalt cliffs rising dramatically on both flanks!
      for (let i = 0; i < 6; i++) {
        const cz = -4.6 + i * 1.85;
        const lh = 5.6 + (i % 2) * 0.9;
        const rh = 5.2 + ((i + 1) % 2) * 1.1;
        // Ribbed hexagonal basalt columns
        b.box(-4.2, 0.55, cz, 3.6, lh, 1.7, i % 2 === 0 ? 0x334155 : 0x475569);
        b.box(-2.3, 0.55, cz, 0.75, lh - 0.6, 1.3, 0x1e293b);
        b.box(4.2, 0.55, cz, 3.6, rh, 1.7, i % 2 === 0 ? 0x475569 : 0x334155);
        b.box(2.3, 0.55, cz, 0.75, rh - 0.5, 1.3, 0x1e293b);
      }
      // Lush Miyazaki emerald cedar canopy crowning both basalt cliffs!
      b.box(-4.4, 6.4, 0, 4.0, 1.25, 11.2, 0x15803d);
      b.box(4.4, 6.2, 0, 4.0, 1.25, 11.2, 0x16a34a);
      // Iconic 17 m silvery Manai Waterfall plunging off the left basalt cliff!
      b.box(-2.25, 0.7, -1.2, 0.45, 5.8, 1.65, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(-1.85, 0.6, -1.2, 1.4, 0.55, 2.2, 0xf8fafc, { opacity: 0.85 }); // waterfall mist spray!
      // Two classic wooden Gokase River rowboats gliding through the emerald gorge!
      b.box(0.5, 0.55, 1.4, 1.0, 0.4, 2.3, 0xb45309);
      b.box(0.5, 0.95, 1.4, 0.65, 0.35, 0.65, 0xfef3c7); // rower
      b.box(-0.6, 0.55, 4.0, 0.95, 0.38, 2.1, 0x92400e);
      return true;
    }

    case 'jp2yakushima': {
      // Moss-draped Yakushima granite boulder cloud-forest floor
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0x14532d);
      // Giant mossy granite boulders & trickling mountain spring
      b.box(-4.0, 0.75, 2.6, 3.2, 1.6, 2.8, 0x15803d);
      b.box(4.0, 0.75, -2.6, 3.0, 1.8, 3.0, 0x166534);
      b.box(3.8, 0.75, 2.8, 2.6, 1.2, 2.4, 0x15803d);
      // Wooden pilgrim observation deck & boardwalk protecting the ancient roots
      b.box(0, 0.9, 4.2, 7.2, 0.35, 1.6, 0x92400e);
      b.box(0, 1.25, 3.45, 7.2, 0.5, 0.16, 0x78350f); // wooden railing
      // Colossal gnarled millennia-old JOMON SUGI primeval Japanese cedar!
      b.box(0, 0.75, -0.8, 4.6, 1.8, 4.4, 0x5c2e0e); // massive buttressed roots
      b.box(-1.6, 1.4, 0.8, 1.8, 1.1, 1.6, 0x22c55e); // glowing emerald moss carpet on roots!
      b.box(1.5, 1.5, 0.6, 1.6, 1.0, 1.5, 0x4ade80);
      // Sculpted deeply furrowed ancient cedar trunk
      b.box(0, 2.55, -0.8, 3.4, 4.6, 3.2, 0x78350f);
      b.box(-0.9, 3.6, 0.85, 0.85, 2.8, 0.45, 0x451a03); // gnarled bark ridges
      b.box(0.95, 3.2, 0.85, 0.9, 3.2, 0.45, 0x5c2e0e);
      // Sprawling primeval cedar boughs & misty cloud-forest canopy!
      b.box(-2.8, 6.2, -0.8, 3.4, 1.3, 2.4, 0x15803d);
      b.box(2.8, 6.6, -0.8, 3.2, 1.3, 2.4, 0x166534);
      b.box(0, 7.15, -0.8, 6.8, 2.2, 5.6, 0x14532d);
      b.box(0, 9.35, -0.8, 4.6, 1.6, 4.0, 0x16a34a);
      // Swirling white Yakushima mountain mist puffs!
      b.box(-4.2, 5.2, 1.4, 2.6, 0.75, 1.6, 0xf8fafc, { opacity: 0.65 });
      b.box(4.0, 4.8, 1.8, 2.4, 0.7, 1.5, 0xf8fafc, { opacity: 0.65 });
      return true;
    }

    case 'jp2nachi': {
      // Sacred Wakayama cedar mountainside & misty plunge pool
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x14532d);
      b.box(2.8, 0.7, 1.8, 5.0, 0.25, 4.2, 0x0ea5e9); // turquoise plunge pool
      // Towering dark granite & emerald cedar cliff behind (right side)
      b.box(2.8, 0.7, -3.4, 7.2, 10.6, 4.2, 0x334155);
      b.box(2.8, 11.3, -3.4, 7.4, 1.2, 4.4, 0x15803d); // forested cliff summit
      b.box(-1.2, 0.7, -3.6, 2.8, 8.6, 3.6, 0x166534); // flanking forest ridge
      // Majestic 133 m single-drop NACHI WATERFALL plunging straight down the cliff!
      b.box(2.8, 0.95, -1.2, 1.45, 10.4, 0.55, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.5 });
      b.box(2.8, 0.95, -0.4, 3.2, 1.1, 2.0, 0xf8fafc, { opacity: 0.85 }); // billowing waterfall mist!
      // Foreground terrace & iconic blazing VERMILION 3-story Seiganto-ji Pagoda (left)!
      b.box(-2.8, 0.7, 2.0, 5.4, 1.3, 5.0, 0x78716c); // stone sanctuary terrace
      for (let tier = 0; tier < 3; tier++) {
        const w = 3.2 - tier * 0.45;
        const y = 2.0 + tier * 2.05;
        b.box(-2.8, y, 2.0, w * 0.72, 1.45, w * 0.72, 0xdc2626); // bright vermilion core
        b.box(-2.8, y + 1.45, 2.0, w + 0.9, 0.6, w + 0.9, 0x1e293b); // upturned dark temple eaves
      }
      // Golden Buddhist sorin spire atop the pagoda
      b.box(-2.8, 8.15, 2.0, 0.34, 2.1, 0.34, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      // Delicate pink sakura branch framing the sacred view
      b.box(-5.2, 2.0, 3.8, 0.4, 2.2, 0.4, 0x78350f);
      b.box(-5.2, 4.2, 3.8, 2.0, 1.3, 1.8, 0xf9a8d4);
      return true;
    }

    case 'jp2mountaso': {
      // Sweeping Kusasenri emerald volcanic caldera grasslands!
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0x16a34a);
      b.box(0, 0.75, 0, 11.6, 0.65, 10.4, 0x22c55e);
      // Outer ancient Mount Aso caldera rim hills
      b.box(-5.2, 1.4, -3.6, 3.0, 2.2, 3.8, 0x15803d);
      b.box(5.2, 1.4, -3.8, 3.0, 2.0, 3.6, 0x15803d);
      // Rugged dark-basalt Nakadake active volcanic cone rising from the caldera!
      b.box(0, 1.4, -0.4, 8.4, 1.8, 7.6, 0x57534e);
      b.box(0, 3.2, -0.4, 6.8, 1.8, 6.2, 0x44403c);
      b.box(0, 5.0, -0.4, 5.2, 1.5, 4.8, 0x78716c);
      // Sulfur-stained jagged crater rim walls encircling the active vent!
      b.box(0, 6.5, -2.2, 4.6, 1.0, 0.9, 0xa8a29e);
      b.box(0, 6.5, 1.4, 4.6, 0.9, 0.9, 0x78716c);
      b.box(-2.0, 6.5, -0.4, 0.9, 1.1, 4.2, 0xd6d3d1);
      b.box(2.0, 6.5, -0.4, 0.9, 1.0, 4.2, 0xa8a29e);
      // Glowing TURQUOISE volcanic acid crater lake inside Nakadake!
      b.box(0, 6.45, -0.4, 3.1, 0.45, 2.7, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.6 });
      // Yellow sulfur deposits along the crater rim
      b.box(-1.3, 7.1, -1.5, 0.9, 0.45, 0.7, 0xfacc15);
      b.box(1.4, 7.0, 0.8, 0.85, 0.4, 0.7, 0xeab308);
      // Billowing white volcanic steam plumes curling skyward!
      b.box(-0.2, 7.4, -0.4, 2.1, 1.2, 1.9, 0xf8fafc, { opacity: 0.85 });
      b.box(0.5, 8.6, -0.7, 2.6, 1.35, 2.2, 0xf1f5f9, { opacity: 0.75 });
      b.box(1.4, 9.95, -1.0, 3.2, 1.25, 2.5, 0xe2e8f0, { opacity: 0.6 });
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
