import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 3 — Argentina (+13) & Peru (+13) = 26 models
export function buildDeepStep3ArPeVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇦🇷 ARGENTINA (+13)
    // ==========================================
    case 'ar3salinasgrandes': {
      // Blinding white High-Andes Puna halite salt flat crust
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xf8fafc);
      // Geometric polygonal salt-crust evaporation ridges across the flat
      for (const rz of [-3.2, -0.6, 2.2, 4.4]) {
        b.box(0, 0.65, rz, 12.2, 0.14, 0.22, 0xe2e8f0);
      }
      for (const rx of [-4.4, -1.6, 1.6, 4.4]) {
        b.box(rx, 0.65, 0.6, 0.22, 0.14, 9.2, 0xe2e8f0);
      }
      // Iconic rectangular hand-carved turquoise brine harvesting pools reflecting sky!
      const pools: [number, number, number, number][] = [
        [-2.8, 1.0, 3.0, 2.2],
        [1.4, 2.4, 3.4, 2.0],
        [3.2, -0.8, 2.4, 2.0],
        [-0.4, -1.4, 2.2, 1.6],
      ];
      for (const [px, pz, pw, pd] of pools) {
        b.box(px, 0.62, pz, pw, 0.16, pd, 0x06b6d4, {
          emissive: 0x22d3ee,
          emissiveIntensity: 0.45,
        });
        // Crisp salt rim walls around each brine basin
        b.box(px, 0.72, pz - pd * 0.52, pw + 0.3, 0.22, 0.22, 0xffffff);
        b.box(px, 0.72, pz + pd * 0.52, pw + 0.3, 0.22, 0.22, 0xffffff);
      }
      // Harvested white conical salt pyramids stacked by Kolla artisans
      for (const [mx, mz] of [[-4.8, 3.2], [-3.8, 3.6], [4.6, 2.4]]) {
        b.box(mx, 0.65, mz, 1.2, 0.55, 1.2, 0xffffff);
        b.box(mx, 1.2, mz, 0.7, 0.45, 0.7, 0xf1f5f9);
      }
      // Distant purple-ochre Andean Puna mountains along back horizon
      b.box(-3.6, 0.65, -4.6, 5.2, 2.6, 2.2, 0x9a3412);
      b.box(-3.6, 3.25, -4.6, 3.2, 1.5, 1.5, 0xb45309);
      b.box(2.8, 0.65, -4.7, 5.8, 3.2, 2.0, 0x7c2d12);
      b.box(2.8, 3.85, -4.7, 3.4, 1.6, 1.4, 0xf8fafc); // high snow-dusted Andean crest
      // Tiny red 4x4 Puna expedition truck & Andean llama silhouette
      b.box(-0.8, 0.68, 4.0, 1.35, 0.62, 0.75, 0xdc2626);
      b.box(-0.7, 1.3, 4.0, 0.75, 0.35, 0.65, 0xbae6fd);
      return true;
    }

    case 'ar3peninsulavaldes': {
      // Deep Patagonian South Atlantic Ocean & white coastal surf
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.54, -0.4, 12.2, 0.14, 1.2, 0xe0f2fe);
      // Layered chalk-and-ochre Patagonian headland cliffs of Península Valdés
      b.box(0, 0.55, -3.4, 12.8, 2.2, 4.6, 0xd6d3d1);
      b.box(0, 2.75, -3.6, 12.4, 1.1, 4.0, 0xe7e5e4);
      b.box(0, 3.85, -3.8, 12.0, 0.6, 3.6, 0xa16207); // wind-swept Patagonian steppe scrub
      // Steep Punta Norte shingle gravel beach jutting forward on the right
      b.box(3.4, 0.55, -0.4, 5.2, 0.55, 3.2, 0x94a3b8);
      // Southern Right Whale lifting its giant dark tail fluke out of Golfo Nuevo!
      b.box(-2.8, 0.55, 2.6, 2.6, 0.75, 1.5, 0x1e293b); // arched dark whale back
      b.box(-4.4, 1.1, 2.6, 0.75, 2.2, 0.75, 0x0f172a); // rising tail stock
      b.box(-4.4, 3.1, 2.6, 0.45, 0.9, 2.8, 0x0f172a); // unmistakable broad twin tail flukes!
      b.box(-2.6, 0.65, 2.6, 3.6, 0.25, 2.4, 0xf0f9ff, { opacity: 0.78 }); // churning splash ring
      // Iconic black-and-white Orca patrolling the Punta Norte surf!
      b.box(2.2, 0.58, 2.4, 2.8, 0.65, 1.1, 0x0f172a);
      b.box(2.6, 0.72, 2.4, 1.1, 0.35, 1.16, 0xf8fafc); // white saddle & eye patch
      b.box(2.0, 1.23, 2.4, 0.35, 1.45, 0.24, 0x0f172a); // tall iconic orca dorsal fin!
      // Colony of brown sea lions resting safely on the shingle spit
      for (const [sx, sz] of [[2.2, -0.4], [3.6, -0.6], [4.6, 0.1]]) {
        b.box(sx, 1.1, sz, 0.85, 0.48, 0.52, 0x78350f);
        b.box(sx - 0.28, 1.52, sz, 0.35, 0.38, 0.35, 0x92400e);
      }
      // Small white Puerto Pirámides cliffside lighthouse
      b.box(-4.6, 4.45, -3.4, 0.85, 2.2, 0.85, 0xf8fafc);
      b.box(-4.6, 6.65, -3.4, 0.95, 0.55, 0.95, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 });
      return true;
    }

    case 'ar3talampaya': {
      // Sun-baked terracotta Triassic riverbed & desert scrub floor
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706);
      b.box(-0.6, 0.62, 1.4, 11.4, 0.14, 3.2, 0xfde68a); // dry sandy canyon wash
      // Colossal sheer 143-meter crimson stratified Talampaya Canyon escarpment!
      b.box(-1.6, 0.65, -3.4, 9.8, 3.4, 4.2, 0x991b1b);
      b.box(-1.6, 4.05, -3.5, 9.4, 2.8, 3.8, 0xb91c1c);
      b.box(-1.6, 6.85, -3.6, 8.8, 1.8, 3.4, 0xdc2626);
      b.box(-1.6, 8.65, -3.7, 8.2, 0.8, 3.0, 0xea580c); // sunlit crimson rim
      // Vertical eroded canyon buttress ribs on the sheer face
      for (const rx of [-5.2, -2.4, 0.4, 2.6]) {
        b.box(rx, 0.65, -1.2, 1.2, 7.2, 1.2, 0x9a3412);
      }
      // Iconic Talampaya "El Monje" (The Monk) towering crimson sandstone spire!
      b.box(-4.2, 0.65, 2.2, 1.5, 2.8, 1.5, 0x991b1b);
      b.box(-4.2, 3.45, 2.2, 1.05, 2.4, 1.05, 0xc2410c);
      b.box(-4.2, 5.85, 2.2, 1.35, 1.1, 1.35, 0xdc2626); // hooded monk crown
      // Iconic Ischigualasto Moon Valley "El Hongo" mushroom rock & pale lunar strata!
      b.box(3.8, 0.65, 1.0, 4.2, 0.6, 5.0, 0xd6d3d1); // pale gray-white Moon Valley badland pad
      b.box(3.6, 1.25, 1.2, 0.85, 2.8, 0.85, 0xa8a29e); // narrow wind-carved stalk
      b.box(3.6, 4.05, 1.2, 2.6, 1.05, 2.4, 0x78716c); // wide cantilevered mushroom cap!
      // Famous Cancha de Bochas spherical mineral concretions
      for (const [bx, bz] of [[2.2, 3.2], [3.4, 3.6], [4.6, 3.0]]) {
        b.box(bx, 1.25, bz, 0.65, 0.65, 0.65, 0x57534e);
      }
      return true;
    }

    case 'ar3cafayate': {
      // Sunlit Calchaquí Valley desert earth & lush irrigated vineyard plain
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xc2410c);
      b.box(1.8, 0.65, 1.8, 8.6, 0.25, 6.8, 0x65a30d); // fertile green valley floor
      // Dramatic curved towering scarlet sandstone "El Anfiteatro" gorge!
      b.box(-3.4, 0.65, -2.6, 5.6, 6.2, 4.8, 0x991b1b);
      b.box(-3.4, 6.85, -2.8, 4.8, 1.6, 4.0, 0xdc2626);
      // Curved recessed acoustic chamber notch inside the red rock
      b.box(-2.4, 0.65, -0.2, 2.6, 5.0, 1.6, 0x7c2d12);
      b.box(-4.8, 0.65, 0.4, 2.2, 5.4, 2.8, 0xb91c1c);
      // Stratified ochre-and-red Quebrada de las Conchas ridge behind vineyards
      b.box(3.0, 0.65, -4.0, 6.8, 3.6, 2.6, 0xb45309);
      b.box(3.0, 4.25, -4.2, 5.6, 1.8, 2.0, 0xd97706);
      // Neat lush emerald rows of high-altitude Torrontés & Malbec vineyards!
      for (let r = 0; r < 5; r++) {
        const rz = -0.2 + r * 1.15;
        b.box(1.8, 0.9, rz, 7.2, 0.72, 0.48, 0x15803d);
        b.box(1.8, 1.25, rz, 6.8, 0.22, 0.25, 0x84cc16); // sunlit vine tops
      }
      // Classic cream-white colonial Salta adobe bodega winery with terracotta roof!
      b.box(3.6, 0.9, -1.6, 3.6, 2.0, 2.4, 0xfef3c7);
      b.box(3.6, 2.9, -1.6, 3.9, 0.65, 2.7, 0xb91c1c); // terracotta roof
      for (const ax of [2.6, 3.6, 4.6]) {
        b.box(ax, 1.0, -0.36, 0.6, 1.1, 0.12, 0x78350f); // bodega cloister arches
      }
      // Tall green columnar cardón cacti standing near the red gorge
      for (const [cx, cz] of [[-5.2, 3.4], [-3.8, 4.2]]) {
        b.box(cx, 0.65, cz, 0.35, 2.1, 0.35, 0x166534);
        b.box(cx + 0.35, 1.5, cz, 0.35, 0.75, 0.35, 0x166534);
      }
      return true;
    }

    case 'ar3cordobajesuit': {
      // Historic stone plaza of Córdoba's Manzana Jesuítica
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6d3d1);
      // Rolling emerald-blue Sierras Chicas hills rising along the far back horizon
      b.box(-3.2, 0.65, -4.6, 6.6, 2.8, 2.2, 0x166534);
      b.box(3.2, 0.65, -4.6, 6.6, 3.4, 2.2, 0x15803d);
      b.box(3.2, 4.05, -4.7, 4.0, 1.1, 1.6, 0x0f766e);
      // Square arched Jesuit University cloister courtyard (1613) on right
      b.box(2.8, 0.65, 0.4, 5.4, 2.2, 5.4, 0xfef3c7);
      b.box(2.8, 2.85, 0.4, 5.6, 0.55, 5.6, 0xb91c1c); // colonial red clay tile roof
      b.box(2.8, 0.75, 0.4, 3.0, 2.75, 3.0, 0x16a34a); // lush green inner patio garden
      b.box(2.8, 1.25, 0.4, 0.85, 0.65, 0.85, 0x38bdf8); // central stone patio fountain
      // Iconic Church of the Society of Jesus (Compañía de Jesús) on left!
      b.box(-2.6, 0.65, 0.2, 4.8, 3.8, 6.2, 0xf5f5f4);
      // Paraguayan cedar inverted ship-hull vaulted roof & central Baroque cupola!
      b.box(-2.6, 4.45, -0.2, 4.2, 1.1, 5.4, 0x92400e);
      b.box(-2.6, 5.55, -0.6, 2.2, 1.4, 2.2, 0xd6d3d1);
      b.box(-2.6, 6.95, -0.6, 1.5, 0.85, 1.5, 0xb91c1c);
      // Twin Baroque colonial stone bell towers framing the main church facade!
      for (const tx of [-4.2, -1.0]) {
        b.box(tx, 0.65, 2.8, 1.55, 5.8, 1.55, 0xe7e5e4);
        b.box(tx, 6.45, 2.8, 1.25, 1.4, 1.25, 0xfef3c7);
        b.box(tx, 7.85, 2.8, 0.85, 0.85, 0.85, 0xb91c1c);
        b.box(tx, 8.7, 2.8, 0.16, 0.75, 0.16, 0xfacc15); // golden cross finial
      }
      // Carved stone portal & warm glowing church doors
      b.box(-2.6, 0.65, 3.35, 1.4, 2.1, 0.18, 0x78350f);
      b.box(-2.6, 3.4, 3.35, 1.1, 1.1, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      return true;
    }

    case 'ar3tigredelta': {
      // Copper-amber Paraná River delta waterway meandering between lush green islands
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x92400e);
      b.box(0, 0.54, 0.4, 13.0, 0.08, 4.4, 0xb45309, { opacity: 0.85 });
      // Lush willow-shaded delta island banks on top-left and bottom-right
      b.box(-3.6, 0.55, -3.2, 5.8, 0.65, 4.8, 0x15803d);
      b.box(3.4, 0.55, -3.4, 5.6, 0.65, 4.4, 0x166534);
      b.box(-3.2, 0.55, 4.0, 5.4, 0.55, 3.2, 0x15803d);
      // Colorful Delta wooden stilt cottages perched on tall timber pilings!
      const cottages: [number, number, number, number][] = [
        [-4.2, -1.8, 0x0ea5e9, 0xdc2626], // sky-blue stilt house with red roof
        [-1.8, -2.4, 0xfacc15, 0x0f766e], // sunny ochre stilt cottage
      ];
      for (const [cx, cz, wallCol, roofCol] of cottages) {
        // 4 sturdy timber stilt pilings standing in the delta water/bank
        for (const [px, pz] of [[-0.85, -0.75], [0.85, -0.75], [-0.85, 0.75], [0.85, 0.75]]) {
          b.box(cx + px, 0.55, cz + pz, 0.22, 1.65, 0.22, 0x451a03);
        }
        // Timber deck, clapboard house & pitched gabled roof
        b.box(cx, 2.2, cz, 2.3, 0.22, 2.1, 0xa16207);
        b.box(cx, 2.42, cz, 1.9, 1.55, 1.7, wallCol);
        b.box(cx, 3.97, cz, 2.25, 0.75, 2.0, roofCol);
        b.box(cx, 2.85, cz + 0.88, 0.65, 0.65, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Grand Belle Époque / Tudor-Victorian Tigre Rowing Club boathouse on right!
      b.box(3.4, 1.2, -2.6, 4.4, 2.6, 3.2, 0xfef3c7);
      b.box(3.4, 3.8, -2.6, 4.8, 1.2, 3.6, 0x991b1b); // steep crimson Victorian pavilion roof
      b.box(3.4, 5.0, -2.6, 1.6, 1.4, 1.6, 0xfef3c7); // central clock turret
      b.box(3.4, 6.4, -2.6, 1.8, 0.8, 1.8, 0x991b1b);
      b.box(3.4, 0.65, -0.5, 4.6, 0.35, 1.4, 0x78350f); // wooden rowing club launch dock
      // Sleek mahogany commuter boat & narrow rowing scull gliding down the river!
      b.box(-0.6, 0.6, 1.0, 2.8, 0.52, 0.9, 0x7c2d12);
      b.box(-0.4, 1.12, 1.0, 1.7, 0.45, 0.75, 0xf8fafc); // classic Tigre colectivo launch
      b.box(3.0, 0.6, 2.8, 3.8, 0.24, 0.34, 0xeab308); // racing rowing shell!
      // Weeping willow trees drooping emerald fronds along the delta banks
      for (const [wx, wz] of [[-5.2, 3.8], [-1.8, 4.2], [5.4, -3.6]]) {
        b.box(wx, 1.1, wz, 0.35, 1.4, 0.35, 0x78350f);
        b.box(wx, 2.1, wz, 1.7, 1.6, 1.7, 0x22c55e);
      }
      return true;
    }

    case 'ar3mardelplata': {
      // Churning South Atlantic blue ocean & white foam breakers
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.54, 1.2, 12.2, 0.14, 1.0, 0xe0f2fe);
      // Dramatic golden-tan quartzite Atlantic coastal cliffs & tiled Rambla promenade!
      b.box(-2.2, 0.55, -2.8, 8.6, 2.8, 5.4, 0xa8a29e);
      b.box(-2.2, 3.35, -2.8, 8.4, 0.45, 5.2, 0xe7e5e4); // Rambla tiled promenade
      // Classic Mar del Plata Rambla Casino curved sandstone pavilion with red tile roof
      b.box(-3.0, 3.8, -3.4, 5.6, 2.2, 2.8, 0xf5f5f4);
      b.box(-3.0, 6.0, -3.4, 5.9, 0.85, 3.1, 0xb91c1c);
      // Iconic sculpted stone Sea Lion monument perched proudly on the Rambla!
      b.box(0.6, 3.8, -1.6, 1.35, 0.65, 1.35, 0x94a3b8);
      b.box(0.6, 4.45, -1.6, 0.9, 1.2, 1.0, 0xd6d3d1);
      // Tall white-and-red striped Punta Mogotes coastal lighthouse on far left bluff
      b.box(-5.4, 3.8, -1.4, 1.0, 1.2, 1.0, 0xdc2626);
      b.box(-5.4, 5.0, -1.4, 0.9, 1.2, 0.9, 0xf8fafc);
      b.box(-5.4, 6.2, -1.4, 0.8, 1.0, 0.8, 0xdc2626);
      b.box(-5.4, 7.2, -1.4, 0.9, 0.65, 0.9, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 });
      // Escollera Sur stone breakwater jutting out into the harbor
      b.box(3.4, 0.55, 0.4, 4.6, 0.95, 2.4, 0x64748b);
      // Golden-brown South American sea lions basking along the breakwater!
      for (const [lx, lz] of [[2.2, 0.2], [3.5, 0.6], [4.7, 0.1]]) {
        b.box(lx, 1.5, lz, 0.95, 0.52, 0.58, 0xb45309);
        b.box(lx - 0.3, 1.92, lz, 0.4, 0.45, 0.42, 0x92400e); // proud sea lion mane/head
      }
      // Iconic bright yellow Mar del Plata fishing trawlers bobbing in the port!
      for (const [bx, bz] of [[-1.6, 3.4], [2.6, 3.8]]) {
        b.box(bx, 0.58, bz, 2.4, 0.62, 1.15, 0xfacc15); // signature yellow hull!
        b.box(bx + 0.3, 1.2, bz, 0.95, 0.72, 0.85, 0xf8fafc); // white wheelhouse
        b.box(bx - 0.5, 1.2, bz, 0.16, 1.35, 0.16, 0x334155); // trawler mast
      }
      return true;
    }

    case 'ar3iberawetlands': {
      // Mirror-bright rain-fed Iberá sapphire-teal wetland lagoon!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.54, 0, 11.8, 0.08, 10.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.22, opacity: 0.7 });
      // Floating emerald "embalsado" peat marsh islands drifting on the bright lagoon!
      b.box(-3.2, 0.55, -2.0, 5.2, 0.65, 4.6, 0x15803d);
      b.box(-3.0, 1.2, -2.2, 4.4, 0.45, 3.6, 0x22c55e);
      b.box(3.2, 0.55, 1.8, 5.0, 0.6, 4.2, 0x166534);
      b.box(3.4, 1.15, 2.0, 4.0, 0.35, 3.2, 0x4ade80);
      // Giant green water lily pads & blooming pink marsh flowers across the channel
      for (const [lx, lz] of [[-0.2, 1.8], [0.4, -0.6], [-2.2, 3.4], [1.8, -2.6]]) {
        b.box(lx, 0.58, lz, 1.0, 0.14, 1.0, 0x16a34a);
        b.box(lx, 0.72, lz, 0.35, 0.24, 0.35, 0xf472b6); // pink lotus blossom
      }
      // Elevated wooden Colonia Carlos Pellegrini eco-boardwalk pier!
      b.box(-0.6, 0.95, 3.4, 4.8, 0.22, 1.15, 0xa16207);
      for (const px of [-2.6, -0.6, 1.4]) {
        b.box(px, 0.55, 3.4, 0.22, 0.55, 1.1, 0x78350f);
      }
      // Adorable chunky brown voxel CAPYBARAS grazing peacefully on the marsh island!
      for (const [cx, cz, scale] of [[2.4, 2.2, 1.0], [3.8, 1.6, 0.78]]) {
        b.box(cx, 1.5, cz, 1.35 * scale, 0.85 * scale, 0.8 * scale, 0x92400e); // stout body
        b.box(cx - 0.65 * scale, 1.85 * scale, cz, 0.62 * scale, 0.55 * scale, 0.62 * scale, 0x78350f); // boxy snout
        b.box(cx - 0.5 * scale, 2.32 * scale, cz - 0.22 * scale, 0.16, 0.18, 0.16, 0x451a03); // tiny ear
      }
      // Sunbathing green yacaré caiman near the floating reed edge
      b.box(-2.4, 1.22, -0.4, 2.4, 0.36, 0.65, 0x14532d);
      b.box(-1.1, 1.32, -0.4, 0.85, 0.3, 0.52, 0x166534);
      // Graceful Pindo palms & tall marsh reeds rising from the embalsado islands
      for (const [tx, tz] of [[-4.4, -3.2], [-2.2, -3.4], [4.6, 2.8]]) {
        b.box(tx, 1.5, tz, 0.32, 2.6, 0.32, 0x78350f);
        b.box(tx, 4.0, tz, 1.8, 0.65, 1.8, 0x15803d);
      }
      // Bright crimson-orange marsh bird (scarlet ibis / jabiru accent)
      b.box(-3.6, 1.65, -1.8, 0.42, 0.65, 0.42, 0xef4444);
      return true;
    }

    case 'ar3aconcagua': {
      // Arid high-Andean Mendoza moraine valley floor
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x78716c);
      b.box(0, 0.68, 3.8, 10.6, 0.25, 3.2, 0xa8a29e); // Plaza de Mulas gravel moraine
      // Colossal stratified 6,961 m Mount Aconcagua massif rising steeply!
      b.box(0, 0.7, -1.2, 11.4, 2.4, 8.2, 0x57534e); // broad Andean foothills
      b.box(-0.2, 3.1, -1.4, 9.2, 2.4, 6.6, 0x475569); // sheer dark-slate South Face cliffs
      b.box(-0.2, 5.5, -1.6, 7.0, 2.2, 5.0, 0x64748b); // upper rock ramparts
      // Hanging icy-blue Polish Glacier shelves clinging to the eastern shoulder!
      b.box(2.2, 4.6, -0.4, 3.2, 2.6, 2.2, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.25 });
      b.box(-2.4, 5.2, -0.6, 2.6, 2.0, 1.8, 0xbae6fd);
      // Iconic twin-ridged snow-draped 6,961 m summit crown!
      b.box(0, 7.7, -1.8, 4.8, 2.0, 3.4, 0xe2e8f0);
      b.box(-0.4, 9.7, -1.8, 2.8, 1.8, 2.2, 0xf8fafc); // main North Summit (6,961 m)
      b.box(1.8, 9.0, -1.5, 1.8, 1.4, 1.8, 0xf1f5f9);  // South Summit shoulder
      // Signature "viento blanco" lenticular snow cloud plume streaming off the peak!
      b.box(2.4, 11.1, -1.8, 4.6, 0.55, 1.5, 0xffffff, { opacity: 0.75 });
      // Vibrant colorful high-altitude expedition tents at Plaza de Mulas Base Camp!
      const tents: [number, number, number][] = [
        [-3.0, 3.8, 0xf97316], // bright orange dome tent
        [-1.0, 4.4, 0xfacc15], // expedition yellow tent
        [1.2, 4.0, 0xef4444],  // crimson rescue tent
        [3.2, 3.6, 0x3b82f6],  // cobalt mountaineering tent
      ];
      for (const [tx, tz, col] of tents) {
        b.box(tx, 0.92, tz, 1.25, 0.75, 1.1, col);
        b.box(tx, 1.67, tz, 0.75, 0.35, 0.65, col);
      }
      // Serrated white "penitentes" ice blades along the lower glacier path
      for (const px of [-4.2, -3.5, 4.0, 4.6]) {
        b.box(px, 0.92, 1.6, 0.32, 1.15, 0.32, 0xe0f2fe);
      }
      return true;
    }

    case 'ar3elchalten': {
      // Dark glacially scoured Patagonian moraine amphitheatre
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x475569);
      // Glowing milky electric-turquoise Laguna de los Tres glacial tarn!
      b.box(0, 0.64, 2.4, 9.8, 0.25, 5.4, 0x06b6d4, {
        emissive: 0x22d3ee,
        emissiveIntensity: 0.45,
      });
      b.box(-0.6, 0.78, 3.2, 7.6, 0.12, 3.4, 0x67e8f9, { opacity: 0.7 });
      // Hanging Glacier de los Tres white ice apron feeding directly into the lake
      b.box(0, 0.75, -0.8, 9.2, 1.6, 2.4, 0xe0f2fe);
      b.box(0, 2.35, -1.6, 10.6, 1.8, 2.6, 0xf8fafc);
      // Unmistakable razor-sharp granite needles of MOUNT FITZ ROY (3,405 m) blushing PINK at sunrise!
      const spires: [number, number, number, number][] = [
        [-4.2, 6.2, 1.9, -2.8], // Aguja Saint-Exupéry
        [-2.0, 8.2, 2.0, -3.0], // Aguja Poincenot
        [0.2, 11.2, 2.5, -3.2], // Colossal central Mount Fitz Roy cathedral spire!
        [2.6, 7.6, 1.9, -3.0],  // Aguja Mermoz
        [4.5, 5.8, 1.8, -2.6],  // Aguja Guillaumet
      ];
      for (const [sx, sh, sw, sz] of spires) {
        // Lower dark Patagonian granite buttress
        b.box(sx, 2.0, sz, sw + 0.4, sh * 0.42, sw + 0.3, 0x64748b);
        // Mid vertical sheer granite tower
        b.box(sx, 2.0 + sh * 0.42, sz, sw * 0.84, sh * 0.34, sw * 0.84, 0x94a3b8);
        // Luminous sunrise ALPENGLOW coral-pink summit spire tip!
        b.box(sx, 2.0 + sh * 0.76, sz, sw * 0.56, sh * 0.24, sw * 0.56, 0xfb7185, {
          emissive: 0xf43f5e,
          emissiveIntensity: 0.35,
        });
      }
      // Small Patagonian trekker standing on the foreground moraine ridge admiring the view
      b.box(-3.6, 0.7, 4.8, 1.8, 0.65, 1.2, 0x334155);
      b.box(-3.6, 1.35, 4.8, 0.42, 0.85, 0.42, 0xfacc15); // yellow trekking jacket
      return true;
    }

    case 'ar3cuevamanos': {
      // Deep Río Pinturas volcanic canyon floor & emerald-blue river winding below
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x9a3412);
      b.box(0, 0.62, 4.2, 12.6, 0.16, 2.6, 0x0284c7); // Río Pinturas far below
      // Monumental overhanging volcanic tuff cliff shelter of Cueva de las Manos!
      b.box(0, 0.65, -2.8, 12.4, 5.4, 4.8, 0xb45309);
      b.box(0, 6.05, -2.2, 12.6, 1.8, 6.2, 0x92400e); // dramatic sheltering cave overhang!
      b.box(0, 7.85, -2.6, 12.2, 0.7, 5.4, 0x78350f);
      // Warm sandstone rock-art gallery panel inset beneath the overhang
      b.box(0, 1.2, -0.35, 10.6, 4.5, 0.25, 0xd6b37c);
      // Vivid 9,000-year-old stenciled HANDPRINTS in crimson, ochre, ivory-white & black!
      const hands: [number, number, number][] = [
        [-4.2, 2.4, 0xdc2626],
        [-3.1, 3.6, 0xf8fafc],
        [-2.0, 2.2, 0xf59e0b],
        [-1.0, 4.0, 0xb91c1c],
        [0.0, 2.9, 0xfef3c7],
        [1.1, 3.8, 0x1e293b],
        [2.2, 2.5, 0xdc2626],
        [3.3, 3.9, 0xf59e0b],
        [4.2, 2.6, 0xf8fafc],
        [-0.4, 1.9, 0xea580c],
        [2.8, 1.8, 0x991b1b],
      ];
      for (const [hx, hy, col] of hands) {
        // Stencil halo + open palm + fingers silhouette
        b.box(hx, hy, -0.18, 0.72, 0.72, 0.12, col, { emissive: col, emissiveIntensity: 0.18 });
        b.box(hx, hy + 0.14, -0.12, 0.34, 0.42, 0.08, 0xd6b37c);
      }
      // Protective wooden UNESCO visitor boardwalk hugging the cliff ledge
      b.box(0, 0.75, 1.6, 11.4, 0.35, 1.6, 0xa16207);
      b.box(0, 1.35, 2.35, 11.4, 0.18, 0.14, 0x78350f); // handrail
      // Wild Patagonian guanaco grazing near the canyon rim
      b.box(4.6, 0.65, 2.6, 0.9, 0.7, 0.45, 0xd97706);
      b.box(4.2, 1.35, 2.6, 0.3, 0.75, 0.3, 0xb45309);
      return true;
    }

    case 'ar3trainclouds': {
      // Rugged terracotta-and-ochre high-Andes Puna gorge descending into the center
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x92400e);
      // Left and right canyon abutments supporting La Polvorilla Viaduct
      b.box(-5.2, 0.65, -0.4, 2.8, 6.2, 9.6, 0xb45309);
      b.box(-5.2, 6.85, -0.4, 2.6, 1.0, 8.8, 0xd97706);
      b.box(5.2, 0.65, -0.4, 2.8, 6.2, 9.6, 0xb45309);
      b.box(5.2, 6.85, -0.4, 2.6, 1.0, 8.8, 0xd97706);
      // Wispy white high-altitude Andean clouds drifting RIGHT BENEATH the railway!
      b.box(-1.6, 3.2, 1.4, 4.6, 0.75, 3.4, 0xf8fafc, { opacity: 0.72 });
      b.box(1.8, 4.1, -1.6, 4.4, 0.65, 3.2, 0xf1f5f9, { opacity: 0.68 });
      // Monumental curved 63-meter gray steel lattice trestle of LA POLVORILLA VIADUCT!
      const piers: [number, number][] = [
        [-3.2, 0.5],
        [-1.6, 0.9],
        [0.0, 1.05],
        [1.6, 0.9],
        [3.2, 0.5],
      ];
      for (const [px, pz] of piers) {
        // Tapered steel lattice A-frame trestle tower
        b.box(px, 0.65, pz, 0.85, 6.6, 1.35, 0x475569);
        b.box(px, 2.4, pz, 0.95, 0.25, 1.45, 0x64748b);
        b.box(px, 4.8, pz, 0.95, 0.25, 1.45, 0x64748b);
      }
      // Curved steel plate-girder viaduct deck spanning from abutment to abutment
      for (let i = -5; i <= 5; i++) {
        const dx = i * 1.0;
        const dz = 1.05 - (dx * dx) * 0.045;
        b.box(dx, 7.25, dz, 1.15, 0.65, 1.35, 0x334155);
      }
      // Iconic blue, red & sunlit-yellow TREN A LAS NUBES locomotive & coaches crossing!
      const cars: [number, number, number][] = [
        [-2.8, 0.7, 0xdc2626],  // red diesel locomotive
        [-0.4, 1.04, 0x2563eb], // royal blue passenger coach
        [2.0, 0.86, 0x2563eb],  // second panoramic coach
      ];
      for (const [cx, cz, col] of cars) {
        b.box(cx, 7.9, cz, 2.1, 1.05, 0.95, col);
        b.box(cx, 8.2, cz + 0.49, 1.7, 0.42, 0.08, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.75 });
      }
      // Bright glowing train headlight beaming across the Salta clouds!
      b.box(-3.9, 8.35, 0.52, 0.22, 0.35, 0.35, 0xfef9c3, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      return true;
    }

    case 'ar3sevenlakes': {
      // Lush Patagonian Andean valley base with twin sparkling glacial lakes!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d);
      // Lower sapphire Lake Lácar & upper emerald Lake Escondido
      b.box(-2.6, 0.56, 2.6, 7.2, 0.18, 5.2, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.25 });
      b.box(3.4, 0.56, 0.4, 4.4, 0.18, 4.0, 0x0d9488, { emissive: 0x14b8a6, emissiveIntensity: 0.2 });
      // Towering snow-capped Patagonian Andes backdrop behind the Seven Lakes
      b.box(-3.2, 0.6, -3.8, 6.4, 4.2, 3.6, 0x475569);
      b.box(-3.2, 4.8, -3.8, 4.2, 2.4, 2.4, 0xf8fafc); // snowy crest
      b.box(3.2, 0.6, -3.6, 6.2, 4.8, 3.8, 0x334155);
      b.box(3.2, 5.4, -3.6, 4.0, 2.6, 2.4, 0xf8fafc);
      // Iconic curving dark-asphalt Ruta 40 scenic Seven Lakes highway ribbon!
      b.box(0.8, 0.65, 4.6, 4.6, 0.16, 1.0, 0x1e293b);
      b.box(2.4, 0.65, 3.2, 1.2, 0.16, 2.8, 0x1e293b);
      b.box(0.4, 0.65, -0.4, 4.8, 0.16, 1.0, 0x1e293b);
      // Cozy San Martín de los Andes alpine timber lakeside chalet & wooden dock!
      b.box(-4.4, 0.65, -0.6, 2.6, 1.5, 2.2, 0x92400e);
      b.box(-4.4, 2.15, -0.6, 2.9, 1.0, 2.5, 0x451a03); // steep alpine gabled roof
      b.box(-4.4, 1.05, 0.52, 1.0, 0.65, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(-4.2, 0.72, 1.4, 0.9, 0.16, 1.8, 0xa16207); // lake pier
      // Dazzling autumn Patagonian lenga (red/orange/gold) & evergreen coihue pine forest!
      const trees: [number, number, number][] = [
        [-1.4, -1.6, 0xdc2626], // scarlet lenga
        [0.4, -2.0, 0xf59e0b],  // golden lenga
        [2.2, -1.8, 0x166534],  // deep green coihue
        [4.8, 3.6, 0xea580c],   // copper autumn tree
        [4.8, 1.8, 0x15803d],
        [-5.4, 3.8, 0xfacc15],
      ];
      for (const [tx, tz, col] of trees) {
        b.box(tx, 0.6, tz, 0.3, 0.8, 0.3, 0x78350f);
        b.box(tx, 1.35, tz, 1.35, 1.65, 1.35, col);
      }
      return true;
    }

    // ==========================================
    // 🇵🇪 PERU (+13)
    // ==========================================
    case 'pe3arequipa': {
      // White volcanic sillar stone plaza of Arequipa ("La Ciudad Blanca")
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xe7e5e4);
      // Iconic near-perfect snow-capped cone of EL MISTI VOLCANO (5,822 m) rising behind!
      b.box(2.0, 0.65, -3.4, 7.6, 2.6, 4.4, 0x78716c);
      b.box(2.0, 3.25, -3.5, 5.6, 2.4, 3.4, 0x57534e);
      b.box(2.0, 5.65, -3.6, 3.6, 2.2, 2.4, 0x94a3b8);
      b.box(2.0, 7.85, -3.6, 2.2, 1.6, 1.8, 0xf8fafc); // crisp symmetrical white snowcap!
      // SANTA CATALINA MONASTERY — vibrant cobalt-blue & terracotta-red cloisters!
      // Left wing: blazing cobalt-blue cloister alley (Calle Córdoba)
      b.box(-3.2, 0.65, 1.2, 4.4, 2.8, 5.6, 0x1d4ed8);
      b.box(-3.2, 3.45, 1.2, 4.6, 0.45, 5.8, 0xb91c1c); // terracotta roof ledge
      // Right wing: glowing terracotta-red cloister alley (Calle Sevilla)
      b.box(2.6, 0.65, 1.8, 4.8, 2.6, 4.8, 0xc2410c);
      b.box(2.6, 3.25, 1.8, 5.0, 0.45, 5.0, 0x991b1b);
      // White volcanic sillar arched walkway & stone belfry bell gable connecting both wings!
      b.box(-0.2, 0.65, 0.2, 2.2, 3.2, 1.6, 0xf8fafc);
      b.box(-0.2, 3.85, 0.2, 1.8, 1.5, 0.85, 0xf8fafc); // classic white sillar espadaña bell wall
      b.box(-0.2, 4.2, 0.2, 0.55, 0.75, 0.92, 0x1e293b); // bell arch cutout
      b.box(-0.2, 5.35, 0.2, 0.16, 0.65, 0.16, 0xfacc15); // golden convent cross
      // Central stone courtyard fountain & vivid blooming geranium planters
      b.box(-0.2, 0.65, 3.2, 2.2, 0.55, 2.2, 0xd6d3d1);
      b.box(-0.2, 1.2, 3.2, 1.3, 0.25, 1.3, 0x38bdf8);
      for (const [gx, gz] of [[-1.6, 4.4], [1.2, 4.4], [-4.8, 4.4], [4.4, 4.4]]) {
        b.box(gx, 0.65, gz, 0.75, 0.55, 0.75, 0x15803d);
        b.box(gx, 1.2, gz, 0.65, 0.35, 0.65, 0xef4444); // bright red Andean geraniums
      }
      return true;
    }

    case 'pe3colcacanyon': {
      // Abyssal 3,270 m Colca Canyon gorge with shimmering turquoise Colca River at the bottom!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.54, 0, 2.6, 0.12, 11.4, 0x38bdf8); // rushing Colca River thread
      // Left & right steep canyon walls stepped with pre-Inca green "andenes" terraces!
      for (let tier = 0; tier < 4; tier++) {
        const y = 0.55 + tier * 1.45;
        const inset = 2.0 + tier * 0.9;
        const w = 4.6 - tier * 0.75;
        // Left terraced canyon flank
        b.box(-inset - w * 0.5, y, -0.2, w, 1.15, 10.6, 0x78716c); // dry-stone retaining wall
        b.box(-inset - w * 0.5, y + 1.15, -0.2, w, 0.3, 10.6, tier % 2 === 0 ? 0x16a34a : 0x65a30d);
        // Right terraced canyon flank
        b.box(inset + w * 0.5, y, -0.2, w, 1.15, 10.6, 0x78716c);
        b.box(inset + w * 0.5, y + 1.15, -0.2, w, 0.3, 10.6, tier % 2 === 0 ? 0x65a30d : 0x15803d);
      }
      // Cruz del Cóndor cliffside stone viewing terrace & iconic white cross!
      b.box(-4.8, 6.35, 2.8, 2.6, 0.45, 2.8, 0xd6d3d1);
      b.box(-4.4, 6.8, 2.8, 0.24, 1.65, 0.24, 0xf8fafc);
      b.box(-4.4, 7.8, 2.8, 0.95, 0.24, 0.24, 0xf8fafc);
      // TWO GIANT ANDEAN CONDORS (3.2 m wingspan) soaring majestically on canyon thermals!
      const condors: [number, number, number][] = [
        [-0.4, 7.2, 0.4],
        [1.8, 5.6, -1.8],
      ];
      for (const [cx, cy, cz] of condors) {
        b.box(cx, cy, cz, 0.75, 0.38, 1.5, 0x0f172a); // dark body
        b.box(cx, cy + 0.1, cz + 0.85, 0.45, 0.35, 0.35, 0xf8fafc); // iconic white neck ruff!
        b.box(cx, cy + 0.08, cz, 4.4, 0.18, 0.85, 0x0f172a); // colossal outstretched wings!
        b.box(cx, cy + 0.22, cz - 0.15, 3.2, 0.08, 0.35, 0xf1f5f9); // silver-white upper wing patches
      }
      return true;
    }

    case 'pe3laguna69': {
      // High-alpine Cordillera Blanca pale granite boulder moraine bowl
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x94a3b8);
      // Luminous ELECTRIC-BLUE / NEON-TURQUOISE Laguna 69 glacial lake (4,604 m)!
      b.box(0, 0.64, 2.2, 10.6, 0.28, 6.0, 0x06b6d4, {
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.65,
      });
      b.box(0, 0.82, 2.6, 8.6, 0.14, 4.2, 0x38bdf8, {
        emissive: 0x22d3ee,
        emissiveIntensity: 0.75,
        opacity: 0.8,
      });
      // Dramatic fluted snow-and-ice pyramid of MOUNT CHACRARAJU (6,112 m) towering behind!
      b.box(0, 0.7, -3.2, 12.2, 3.2, 4.4, 0x64748b); // steep glacier-carved headwall
      b.box(-2.8, 3.9, -3.4, 5.4, 2.8, 3.4, 0xe2e8f0);
      b.box(2.8, 3.9, -3.4, 5.2, 2.6, 3.4, 0xe2e8f0);
      // Central soaring white snow-fluted peak
      b.box(0, 3.9, -3.5, 6.2, 3.2, 3.4, 0xf8fafc);
      b.box(0, 7.1, -3.6, 4.0, 2.4, 2.6, 0xffffff);
      b.box(0, 9.5, -3.7, 2.0, 1.8, 1.8, 0xf0f9ff);
      // Twin shimmering silver glacial waterfalls plunging straight down into Laguna 69!
      for (const wx of [-2.4, 2.6]) {
        b.box(wx, 0.9, -1.0, 0.55, 3.8, 0.28, 0xe0f2fe, {
          emissive: 0xbae6fd,
          emissiveIntensity: 0.6,
        });
        b.box(wx, 0.85, -0.5, 1.2, 0.35, 0.8, 0xf0f9ff, { opacity: 0.78 }); // waterfall mist splash
      }
      // Pale granite shoreline boulders & hardy golden puna tussock grass
      for (const [bx, bz] of [[-4.8, 4.4], [4.6, 4.2], [0.2, 5.2]]) {
        b.box(bx, 0.7, bz, 1.35, 0.8, 1.1, 0xcbd5e1);
        b.box(bx + 0.65, 0.7, bz, 0.55, 0.45, 0.55, 0xca8a04);
      }
      return true;
    }

    case 'pe3salinerasmaras': {
      // Warm reddish-brown Sacred Valley Andean mountain slope
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x9a3412);
      // Cascading honeycomb of 3,000 stepped terraced INCA SALT PANS!
      const panColors = [0xffffff, 0xfef3c7, 0xfce7f3, 0xfde68a, 0xf8fafc, 0xfbcfe8];
      for (let row = 0; row < 5; row++) {
        const y = 0.65 + (4 - row) * 1.15;
        const z = -3.8 + row * 1.95;
        // Stepped mountain terrace shelf
        b.box(0, 0.65, z, 12.2, (4 - row) * 1.15 + 0.2, 2.0, 0xa8a29e);
        // Individual geometric salt evaporation basins shimmering in white, cream & pink!
        for (let col = 0; col < 5; col++) {
          const x = -4.6 + col * 2.3 + (row % 2 === 0 ? 0 : 0.35);
          const color = panColors[(row * 5 + col) % panColors.length];
          // Crisp low mud-and-salt rim walls
          b.box(x, y, z, 2.05, 0.42, 1.65, 0xe7e5e4);
          // Shallow glistening salt crust / mineral brine surface
          b.box(x, y + 0.28, z, 1.72, 0.22, 1.32, color, {
            emissive: color,
            emissiveIntensity: 0.16,
          });
        }
      }
      // Subterranean warm hypersaline spring channel feeding the top ridge!
      b.box(0, 5.7, -4.6, 12.0, 0.32, 0.55, 0x38bdf8, {
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.45,
      });
      // Stacked crisp white salt sacks waiting along the lower trail
      for (const sx of [-4.2, -3.4, 4.0]) {
        b.box(sx, 1.1, 4.9, 0.65, 0.72, 0.55, 0xffffff);
      }
      return true;
    }

    case 'pe3moray': {
      // High Sacred Valley Andean green plateau surrounding the sunken circular sinkhole
      b.box(0, 0, 0, 13.0, 1.2, 11.8, 0x65a30d);
      // Outer rim embankments framing the giant concentric amphitheatre!
      b.box(0, 1.2, -4.6, 13.0, 3.8, 2.6, 0x4d7c0f);
      b.box(-5.2, 1.2, 0, 2.6, 3.2, 11.8, 0x4d7c0f);
      b.box(5.2, 1.2, 0, 2.6, 3.2, 11.8, 0x65a30d);
      b.box(0, 1.2, 4.8, 13.0, 2.2, 2.2, 0x4d7c0f);
      // Iconic CONCENTRIC STEPPED INCA AGRICULTURAL RINGS descending toward the center!
      const rings: [number, number, number][] = [
        [8.6, 3.2, 0x84cc16],
        [6.8, 2.5, 0x65a30d],
        [5.0, 1.85, 0x22c55e],
        [3.3, 1.25, 0x16a34a],
        [1.7, 0.72, 0x15803d],
      ];
      for (const [rw, ry, grassCol] of rings) {
        // Octagonal-style stepped gray Inca retaining stone walls
        b.box(0, 0.6, 0.2, rw, ry, rw * 0.88, 0xa8a29e);
        b.box(0, 0.6, 0.2, rw * 0.88, ry, rw, 0xa8a29e);
        // Lush cultivated terrace soil & grass bench
        b.box(0, 0.6 + ry, 0.2, rw - 0.25, 0.24, rw * 0.88 - 0.25, grassCol);
        b.box(0, 0.6 + ry, 0.2, rw * 0.88 - 0.25, 0.24, rw - 0.25, grassCol);
      }
      // Hollow out the very center as a lush emerald agricultural floor (elevated cleanly)
      b.box(0, 1.25, 0.2, 2.2, 0.22, 2.2, 0x16a34a);
      // Protruding cantilevered Inca stone staircases climbing radially up the rings
      for (let s = 0; s < 5; s++) {
        b.box(0, 1.45 + s * 0.62, -1.0 - s * 0.72, 0.72, 0.45, 0.65, 0xd6d3d1);
        b.box(1.1 + s * 0.72, 1.45 + s * 0.62, 0.2, 0.65, 0.45, 0.72, 0xd6d3d1);
      }
      return true;
    }

    case 'pe3paracasballestas': {
      // Deep cold-current Pacific Ocean (Humboldt Current) & white surf
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(-1.6, 0.54, 0.2, 7.6, 0.14, 1.1, 0xe0f2fe);
      // Iconic PLAYA ROJA crimson volcanic-sand beach backed by golden Paracas desert cliffs!
      b.box(-3.2, 0.55, -2.2, 6.6, 0.45, 4.6, 0xb91c1c); // vivid terracotta-red sand!
      b.box(-3.6, 1.0, -4.0, 5.8, 2.6, 2.8, 0xd97706);   // golden ochre desert cliffs
      b.box(-3.6, 3.6, -4.2, 5.0, 1.0, 2.2, 0xf59e0b);
      // Dramatic offshore BALLESTAS ISLANDS natural wave-carved stone SEA ARCH!
      b.box(1.2, 0.55, 1.2, 2.0, 4.2, 2.6, 0x78716c);  // left arch pillar
      b.box(4.8, 0.55, 1.2, 2.0, 4.6, 2.6, 0x78716c);  // right arch pillar
      b.box(3.0, 3.85, 1.2, 5.6, 1.35, 2.5, 0xa8a29e); // spanning natural sea arch bridge!
      b.box(3.0, 5.2, 1.2, 4.4, 0.55, 2.0, 0xfef3c7);  // white guano-dusted island crest
      // Sea lions & Humboldt penguins crowding the Ballestas ledges!
      for (const [sx, sz] of [[1.2, 2.6], [4.8, 2.6]]) {
        b.box(sx, 0.65, sz, 1.5, 0.55, 1.1, 0x57534e); // rocky ledge
        b.box(sx, 1.2, sz, 0.9, 0.5, 0.55, 0x92400e);  // golden-brown sea lion
      }
      // Cute black-and-white Humboldt penguins perched atop the arch
      for (const px of [2.2, 3.1, 4.0]) {
        b.box(px, 5.75, 1.3, 0.34, 0.62, 0.34, 0x0f172a);
        b.box(px, 5.8, 1.48, 0.22, 0.42, 0.1, 0xffffff);
      }
      // White wildlife excursion speedboat cruising toward the Ballestas arch
      b.box(-2.4, 0.58, 3.6, 2.6, 0.55, 1.1, 0xf8fafc);
      b.box(-2.4, 1.13, 3.6, 1.4, 0.4, 0.95, 0x0284c7);
      return true;
    }

    case 'pe3chanchan': {
      // Sun-baked Peruvian coastal desert plain near Trujillo
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xe7c896);
      // Monumental rectilinear sun-dried mudbrick perimeter walls of Chan Chan (Tschudi Citadel)!
      b.box(0, 0.65, -4.4, 11.4, 3.0, 1.1, 0xc29558); // rear adobe wall
      b.box(-5.2, 0.65, 0.0, 1.1, 2.8, 9.6, 0xc29558); // left adobe wall
      b.box(5.2, 0.65, 0.0, 1.1, 2.8, 9.6, 0xc29558);  // right adobe wall
      b.box(-2.8, 0.65, 4.4, 5.0, 2.6, 1.1, 0xd4a363); // front entrance left
      b.box(2.8, 0.65, 4.4, 5.0, 2.6, 1.1, 0xd4a363);  // front entrance right
      // Iconic repeating Chimú sculpted marine wave & seabird bas-relief friezes!
      for (let i = -4; i <= 4; i++) {
        b.box(i * 1.1, 1.85, 4.98, 0.55, 0.55, 0.14, 0x92400e); // wave relief diamonds
        b.box(i * 1.1, 2.55, -3.82, 0.55, 0.55, 0.14, 0x92400e);
      }
      // Sacred sunken walk-in ceremonial reservoir (Huachaque) with totora reeds!
      b.box(-1.6, 0.62, 1.0, 4.2, 0.22, 3.6, 0x0d9488);
      b.box(-3.2, 0.8, 1.0, 0.65, 0.55, 2.8, 0x65a30d); // lush green totora marsh border
      // Stepped adobe Chimú royal audience court (Audiencia) & burial platform on right-rear!
      b.box(2.4, 0.65, -1.6, 3.8, 1.6, 3.6, 0xb8864b);
      b.box(2.4, 2.25, -1.6, 2.8, 1.35, 2.6, 0xc29558);
      b.box(2.4, 3.6, -1.6, 1.8, 0.95, 1.6, 0xd4a363);
      // Ceremonial stepped ramp ascending the royal platform
      b.box(2.4, 0.65, 0.6, 1.2, 1.4, 1.4, 0xd6b37c);
      return true;
    }

    case 'pe3kuelap': {
      // Emerald Amazonas cloud-forest mountain crest draped in swirling mist
      b.box(0, 0, 0, 13.0, 0.75, 11.8, 0x14532d);
      b.box(0, 0.75, -0.2, 11.6, 1.4, 9.6, 0x166534);
      // Colossal sheer 20-meter pale limestone KUÉLAP FORTRESS RAMPARTS!
      b.box(0, 2.15, -0.4, 9.6, 3.8, 7.6, 0xcbd5e1);
      // Iconic narrow defensive funnel-shaped entrance slot cutting into the front wall!
      b.box(0, 2.15, 3.45, 1.2, 3.4, 0.35, 0x1e293b);
      b.box(-1.2, 2.15, 3.55, 1.1, 3.8, 0.45, 0x94a3b8);
      b.box(1.2, 2.15, 3.55, 1.1, 3.8, 0.45, 0x94a3b8);
      // Lush mossy citadel upper plateau floor
      b.box(0, 5.95, -0.4, 9.2, 0.35, 7.2, 0x4d7c0f);
      // Iconic circular Chachapoyas stone houses with conical thatched roofs!
      const houses: [number, number, number][] = [
        [-2.8, -1.8, 1.8],
        [0.0, -2.2, 2.0],
        [2.8, -1.4, 1.75],
        [-2.2, 1.2, 1.65],
        [2.2, 1.4, 1.85],
      ];
      for (const [hx, hz, hw] of houses) {
        // Cylindrical-style pale limestone circular dwelling with diamond frieze band
        b.box(hx, 6.3, hz, hw, 1.35, hw, 0xe2e8f0);
        b.box(hx, 6.95, hz, hw + 0.08, 0.25, hw + 0.08, 0x94a3b8);
        // Steep conical golden-brown ichu grass thatched roof
        b.box(hx, 7.65, hz, hw * 1.15, 0.65, hw * 1.15, 0xa16207);
        b.box(hx, 8.3, hz, hw * 0.72, 0.6, hw * 0.72, 0xca8a04);
        b.box(hx, 8.9, hz, hw * 0.32, 0.45, hw * 0.32, 0xa16207);
      }
      // Translucent white Andean cloud-forest mist curling around the 3,000 m walls!
      b.box(-4.6, 2.8, 3.4, 3.4, 0.7, 2.6, 0xf8fafc, { opacity: 0.68 });
      b.box(4.6, 3.6, -2.8, 3.4, 0.7, 2.6, 0xf8fafc, { opacity: 0.68 });
      return true;
    }

    case 'pe3goctawaterfall': {
      // Lush emerald Amazonas cloud-forest canyon floor & turquoise plunge pool!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d);
      b.box(0.2, 0.62, 2.8, 6.8, 0.2, 4.4, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.3 });
      // Towering two-tier moss-draped limestone jungle escarpment!
      // Lower 540 m cliff mass
      b.box(0, 0.65, -2.4, 12.4, 6.4, 5.2, 0x475569);
      b.box(-4.4, 0.65, -0.4, 3.4, 5.6, 3.6, 0x166534); // mossy jungle framing cliff left
      b.box(4.6, 0.65, -0.4, 3.2, 5.8, 3.6, 0x15803d);  // mossy jungle framing cliff right
      // Upper 231 m recessed shelf & high cloud-forest plateau
      b.box(0, 7.05, -3.4, 11.8, 3.6, 3.4, 0x64748b);
      b.box(0, 10.65, -3.5, 11.6, 0.65, 3.2, 0x15803d); // emerald upper canopy rim
      // Luminous TWO-TIER 771 m GOCTA WATERFALL white ribbons plunging into mist!
      // Upper cascade ribbon
      b.box(-0.4, 7.05, -1.65, 1.35, 3.7, 0.35, 0xe0f2fe, {
        emissive: 0xbae6fd,
        emissiveIntensity: 0.6,
      });
      // Mid-ledge misty catch basin
      b.box(0.0, 6.95, -0.9, 2.8, 0.55, 1.6, 0xf0f9ff, { opacity: 0.85 });
      // Colossal lower 540 m white-water plunge ribbon!
      b.box(0.2, 0.8, 0.25, 1.65, 6.3, 0.42, 0xf8fafc, {
        emissive: 0xe0f2fe,
        emissiveIntensity: 0.65,
      });
      // Billowing translucent cloud-mist billowing up from the plunge pool!
      b.box(0.2, 0.85, 1.2, 4.2, 1.15, 2.4, 0xf8fafc, { opacity: 0.72 });
      // Giant cloud-forest ferns, orchids & bright red Andean cock-of-the-rock birds!
      for (const [fx, fz] of [[-4.2, 3.2], [4.2, 3.6], [-3.2, 4.6], [3.6, 2.0]]) {
        b.box(fx, 0.65, fz, 0.35, 1.2, 0.35, 0x78350f);
        b.box(fx, 1.65, fz, 1.85, 1.25, 1.85, 0x22c55e);
      }
      b.box(-3.6, 2.9, 3.2, 0.4, 0.4, 0.4, 0xef4444); // scarlet cock-of-the-rock bird!
      return true;
    }

    case 'pe3iquitosamazon': {
      // Wide winding upper Amazon River framed by emerald Loreto rainforest banks!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0f766e);
      b.box(0, 0.54, 0.8, 13.0, 0.08, 7.6, 0x0e7490, { opacity: 0.8 });
      // Lush jungle riverbank along the back with floating Belén palm-thatch stilt houses
      b.box(0, 0.55, -4.2, 13.0, 0.8, 3.4, 0x15803d);
      for (const hx of [-4.2, -1.6, 4.2]) {
        b.box(hx, 0.55, -2.6, 1.9, 0.25, 1.6, 0x78350f); // floating balsa log raft
        b.box(hx, 0.8, -2.6, 1.5, 1.1, 1.25, 0xa16207);  // timber stilt hut
        b.box(hx, 1.9, -2.6, 1.85, 0.65, 1.6, 0xca8a04); // palm-thatch roof
      }
      // Classic multi-deck white-and-mahogany AMAZON RIVERBOAT cruising mid-stream!
      b.box(-1.2, 0.6, 0.6, 6.4, 0.8, 2.3, 0x7c2d12);  // varnished mahogany hull
      b.box(-1.0, 1.4, 0.6, 5.4, 1.15, 2.0, 0xf8fafc); // lower white passenger cabin deck
      b.box(-0.8, 2.55, 0.6, 4.2, 1.0, 1.75, 0xffffff); // upper observation deck & canopy
      b.box(0.6, 3.55, 0.6, 1.6, 0.75, 1.3, 0x334155); // captain's bridge
      for (const wx of [-2.8, -1.6, -0.4, 0.8]) {
        b.box(wx, 1.7, 1.62, 0.65, 0.55, 0.08, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Rare blush-PINK AMAZON RIVER DOLPHINS (Bufeos Colorados) arcing out of the river!
      for (const [dx, dz] of [[3.6, 2.8], [1.4, 3.8]]) {
        b.box(dx, 0.72, dz, 1.85, 0.58, 0.68, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.25 });
        b.box(dx - 0.95, 0.78, dz, 0.55, 0.26, 0.34, 0xf9a8d4); // slender dolphin snout
        b.box(dx + 0.95, 0.65, dz, 0.35, 0.25, 0.95, 0xf472b6); // tail fluke
      }
      // Giant emerald Victoria amazonica lily pads floating on the calm backwater
      for (const [lx, lz] of [[-4.8, 3.8], [-3.2, 4.4], [4.6, 0.2]]) {
        b.box(lx, 0.58, lz, 1.3, 0.16, 1.3, 0x16a34a);
        b.box(lx, 0.74, lz, 0.35, 0.24, 0.35, 0xffffff);
      }
      // Towering jungle palms along the far bank
      for (const tx of [-5.2, 1.2, 5.4]) {
        b.box(tx, 1.35, -4.4, 0.35, 2.8, 0.35, 0x78350f);
        b.box(tx, 4.0, -4.4, 2.0, 0.95, 2.0, 0x166534);
      }
      return true;
    }

    case 'pe3tambopata': {
      // Copper-blue Tambopata jungle river flowing past the famous mineral clay lick!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.54, 2.8, 12.6, 0.1, 5.2, 0x0e7490);
      // Exposed mineral-rich terracotta-ochre CHUNCHO CLAY LICK riverbank cliff!
      b.box(0, 0.55, -2.4, 12.4, 3.4, 5.4, 0xb45309);
      b.box(0, 1.8, 0.25, 11.6, 1.3, 0.45, 0xd97706); // exposed ochre mineral salt vein
      b.box(0, 3.95, -2.6, 12.4, 0.75, 5.0, 0x15803d); // dense mossy jungle crest
      // Towering emergent Amazon Ceiba & Brazil Nut rainforest canopy trees!
      for (const [cx, cz, ch] of [[-4.6, -3.2, 4.6], [-1.0, -3.6, 5.6], [3.2, -3.2, 5.0]]) {
        b.box(cx, 4.7, cz, 0.75, ch * 0.55, 0.75, 0x78350f);
        b.box(cx, 4.7 + ch * 0.45, cz, 3.6, 1.65, 3.4, 0x166534);
        b.box(cx, 4.7 + ch * 0.72, cz, 2.4, 1.1, 2.2, 0x22c55e);
      }
      // Kaleidoscope of SCARLET, BLUE-AND-GOLD & GREEN MACAWS perched on the clay lick & flying!
      const perched: [number, number, number, number][] = [
        [-3.4, 2.1, 0.55, 0xdc2626], // scarlet macaw
        [-2.2, 2.5, 0.55, 0x2563eb], // blue-and-yellow macaw
        [-0.8, 1.9, 0.55, 0xef4444],
        [0.6, 2.6, 0.55, 0x16a34a],  // green-winged macaw
        [2.0, 2.1, 0.55, 0xdc2626],
        [3.4, 2.4, 0.55, 0x0284c7],
      ];
      for (const [mx, my, mz, col] of perched) {
        b.box(mx, my, mz, 0.48, 0.75, 0.42, col, { emissive: col, emissiveIntensity: 0.28 });
        b.box(mx, my + 0.15, mz + 0.22, 0.32, 0.35, 0.12, 0xfacc15); // vibrant yellow wing/chest flash!
      }
      // Pair of vibrant scarlet & cobalt macaws soaring mid-air across the river!
      b.box(-1.6, 5.6, 2.4, 1.75, 0.22, 0.55, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.3 });
      b.box(2.4, 6.2, 1.8, 1.75, 0.22, 0.55, 0x3b82f6, { emissive: 0x2563eb, emissiveIntensity: 0.3 });
      // Wooden explorer dugout canoe gliding silently across the foreground river
      b.box(1.4, 0.58, 3.8, 4.4, 0.42, 0.95, 0x7c2d12);
      b.box(1.2, 1.0, 3.8, 0.55, 0.65, 0.55, 0xfacc15); // wildlife spotter
      return true;
    }

    case 'pe3caralsupe': {
      // Arid golden Supe River desert valley & ribbon of green oasis at the back
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6b37c);
      b.box(0, 0.62, -5.0, 13.0, 0.18, 1.6, 0x65a30d); // distant fertile Supe valley ribbon
      // Monumental 5,000-year-old PIRÁMIDE MAYOR stepped sandstone temple!
      b.box(0, 0.65, -2.0, 9.6, 1.4, 5.2, 0xb89668);
      b.box(0, 2.05, -2.2, 7.8, 1.3, 4.2, 0xc9a97c);
      b.box(0, 3.35, -2.4, 6.0, 1.2, 3.2, 0xd6ba8e);
      b.box(0, 4.55, -2.6, 4.2, 1.1, 2.2, 0xe5cca0);
      // Sacred summit ceremonial altar room on top of Pirámide Mayor
      b.box(0, 5.65, -2.6, 2.6, 0.85, 1.6, 0xc29558);
      // Grand monumental central stone staircase descending toward the circular plaza!
      for (let s = 0; s < 5; s++) {
        b.box(0, 0.65 + s * 0.95, 1.0 - s * 0.55, 2.2, 0.95, 0.72, 0xe7e5e4);
      }
      // Iconic SUNKEN CIRCULAR PLAZA (Plaza Circular Hundida) right before the stairs!
      b.box(0, 0.65, 3.2, 5.2, 0.75, 4.6, 0xa8a29e); // circular perimeter rim
      b.box(0, 0.65, 3.2, 4.6, 0.75, 5.2, 0xa8a29e);
      b.box(0, 0.82, 3.2, 3.4, 0.62, 3.4, 0xd6b37c); // recessed ceremonial arena floor
      // Upright sacred Caral standing stone monolith ("Huanca") & secondary mound
      b.box(-4.8, 0.65, 2.6, 0.65, 2.3, 0.65, 0x78716c);
      b.box(4.6, 0.65, 2.2, 2.4, 1.5, 2.4, 0xc29558);
      b.box(4.6, 2.15, 2.2, 1.5, 0.95, 1.5, 0xd6b37c);
      return true;
    }

    case 'pe3sacsayhuaman': {
      // Sweeping emerald-green Inti Raymi ceremonial esplanade overlooking Cusco!
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d);
      b.box(0, 0.68, 4.0, 12.2, 0.14, 3.2, 0x16a34a); // vibrant festival lawn
      // THREE MONUMENTAL ZIGZAGGING (SAWTOOTH) CYCLOPEAN LIMESTONE BASTION TIERS!
      const zigzagX = [-4.5, -2.7, -0.9, 0.9, 2.7, 4.5];
      // Tier 1 (lowest & largest 125-ton polygonal megalith wall!)
      for (let i = 0; i < zigzagX.length; i++) {
        const zx = zigzagX[i];
        const zOff = i % 2 === 0 ? 1.8 : 0.7;
        b.box(zx, 0.7, zOff, 2.1, 2.2, 1.8, i % 2 === 0 ? 0x94a3b8 : 0xa8a29e);
        // Oversized dry-fitted corner megalith boulders
        b.box(zx - 0.55, 0.7, zOff + 0.92, 0.95, 1.45, 0.2, 0xcbd5e1);
        b.box(zx + 0.5, 1.35, zOff + 0.92, 0.9, 1.35, 0.2, 0xd6d3d1);
      }
      b.box(0, 2.55, -1.6, 11.6, 0.4, 5.2, 0x16a34a); // green Tier-1 terrace bench
      // Tier 2 (middle zigzagging Inca rampart)
      for (let i = 0; i < zigzagX.length; i++) {
        const zx = zigzagX[i];
        const zOff = i % 2 === 0 ? -0.4 : -1.4;
        b.box(zx, 2.9, zOff, 2.0, 1.9, 1.6, i % 2 === 0 ? 0xa8a29e : 0x94a3b8);
      }
      b.box(0, 4.55, -3.2, 11.2, 0.4, 3.8, 0x15803d); // green Tier-2 terrace bench
      // Tier 3 (uppermost zigzagging fortress bastion)
      for (let i = 0; i < zigzagX.length; i++) {
        const zx = zigzagX[i];
        const zOff = i % 2 === 0 ? -2.4 : -3.2;
        b.box(zx, 4.9, zOff, 1.9, 1.75, 1.5, 0xcbd5e1);
      }
      // Summit green hilltop & iconic concentric circular Muyucmarca Tower foundation!
      b.box(0, 6.45, -4.4, 10.6, 0.45, 2.6, 0x16a34a);
      b.box(0, 6.9, -4.4, 3.2, 0.9, 2.4, 0x94a3b8);
      b.box(0, 7.8, -4.4, 1.8, 0.7, 1.5, 0xd6d3d1);
      // Signature trapezoidal Inca stone gateway passage cutting Tier 1
      b.box(0, 0.7, 1.5, 1.1, 1.85, 0.65, 0x1e293b);
      b.box(0, 2.55, 1.5, 1.55, 0.42, 0.75, 0xe2e8f0); // massive monolithic stone lintel
      // Colorful Inti Raymi golden sun banner fluttering on the green esplanade
      b.box(-4.2, 0.7, 4.4, 0.16, 2.2, 0.16, 0x78350f);
      b.box(-3.6, 2.1, 4.4, 1.1, 0.7, 0.1, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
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
