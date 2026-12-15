import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 2 — Spain (9), United Kingdom (10), Germany (13) = 32 models
export function buildDeepStep2EuropeVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇪🇸 SPAIN (9)
    // ==========================================
    case 'es2ronda': {
      // Deep El Tajo gorge with Guadalevín River & white cascade below
      b.box(0, 0, 0, 13.0, 0.5, 10.6, 0x0369a1);
      b.box(0, 0.5, 0.5, 3.6, 0.25, 9.6, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 0.75, 1.2, 1.8, 0.3, 3.4, 0xe0f2fe, { opacity: 0.85 }); // waterfall foam pool
      // Sheer ochre-brown limestone canyon cliffs left & right
      b.box(-4.4, 0.5, -0.4, 4.2, 6.2, 8.8, 0xa89275);
      b.box(-4.2, 2.2, -0.2, 4.4, 1.6, 8.2, 0x927c5e);
      b.box(4.4, 0.5, -0.4, 4.2, 6.2, 8.8, 0xa89275);
      b.box(4.2, 3.6, -0.2, 4.4, 1.4, 8.2, 0x8c7559);
      // Puente Nuevo monumental 3-tier golden limestone bridge spanning the chasm
      b.box(-1.85, 0.5, 0, 1.35, 6.3, 2.5, 0xc7a97b); // left gorge pier
      b.box(1.85, 0.5, 0, 1.35, 6.3, 2.5, 0xc7a97b); // right gorge pier
      b.box(0, 2.2, 0, 3.4, 0.7, 2.2, 0xb89668); // lower waterfall arch bridge
      b.box(0, 0.65, 0.2, 1.4, 1.6, 1.4, 0xbae6fd, { opacity: 0.82 }); // foaming gorge cascade
      b.box(0, 5.2, 0, 4.8, 1.6, 2.6, 0xd6b888); // upper main arch span & prison chamber
      b.box(0, 5.65, 1.32, 0.9, 0.65, 0.2, 0x1e293b); // prison window above central arch
      // Side buttress arches & road deck parapet
      b.box(0, 6.8, 0, 8.8, 0.55, 2.8, 0xe7d2ad);
      b.box(0, 7.35, 1.25, 8.8, 0.35, 0.25, 0xf5ead6);
      b.box(0, 7.35, -1.25, 8.8, 0.35, 0.25, 0xf5ead6);
      // Iconic whitewashed Andalusian cliff-edge houses with terracotta roofs
      b.box(-4.4, 6.7, -1.2, 3.5, 2.1, 4.4, 0xf8fafc);
      b.box(-4.4, 8.8, -1.2, 3.7, 0.65, 4.6, 0xc2410c);
      b.box(-3.6, 6.7, 2.2, 2.2, 1.7, 2.0, 0xfef3c7);
      b.box(-3.6, 8.4, 2.2, 2.4, 0.55, 2.2, 0xb45309);
      b.box(4.4, 6.7, -0.8, 3.4, 2.0, 4.6, 0xf8fafc);
      b.box(4.4, 8.7, -0.8, 3.6, 0.65, 4.8, 0xc2410c);
      // Dark cypress accents & terracotta balconies
      b.box(-2.9, 7.5, 0.6, 0.35, 0.5, 0.9, 0x78350f);
      b.box(3.1, 6.7, 2.6, 0.65, 1.9, 0.65, 0x166534);
      return true;
    }

    case 'es2mezquita': {
      // Sun-baked Andalusian courtyard plinth
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xe7d5b5);
      // Patio de los Naranjos with rows of orange trees & central fountain in front
      b.box(0, 0.6, 3.7, 11.4, 0.2, 3.4, 0xd6c29f);
      b.box(0, 0.8, 3.7, 1.5, 0.35, 1.5, 0x38bdf8, { opacity: 0.85 });
      for (const ox of [-4.2, -2.4, 2.4, 4.2]) {
        b.box(ox, 0.8, 3.7, 0.3, 0.9, 0.3, 0x78350f);
        b.box(ox, 1.7, 3.7, 1.05, 0.95, 1.05, 0x15803d);
        b.box(ox + 0.25, 2.1, 3.95, 0.25, 0.25, 0.25, 0xf97316); // Córdoba oranges
      }
      // Golden sandstone crenellated perimeter walls of the Mezquita
      b.box(0, 0.6, -1.6, 11.6, 2.6, 7.2, 0xd9b37c);
      for (let bx = -5.2; bx <= 5.2; bx += 1.3) {
        b.box(bx, 3.2, 2.0, 0.55, 0.45, 0.35, 0xe7c896); // stepped battlements
      }
      // Iconic cutaway showcase of double-tiered red-and-white striped horseshoe arches!
      b.box(-2.8, 0.8, 2.05, 4.6, 2.1, 0.45, 0x292524); // shadowed arch opening
      for (const ax of [-4.4, -3.2, -2.0, -0.8]) {
        b.box(ax, 0.8, 2.15, 0.32, 1.65, 0.32, 0xe5e7eb); // marble column
      }
      // Alternating crimson brick & ivory limestone voussoirs across the arches
      for (let i = 0; i < 9; i++) {
        const vx = -4.6 + i * 0.48;
        b.box(vx, 2.45, 2.18, 0.44, 0.45, 0.35, i % 2 === 0 ? 0xb91c1c : 0xfef3c7);
        b.box(vx, 2.9, 2.18, 0.44, 0.35, 0.35, i % 2 === 1 ? 0xb91c1c : 0xfef3c7);
      }
      // Terracotta ridged roofs of the vast hypostyle prayer hall
      for (let rz = -4.5; rz <= 1.2; rz += 1.4) {
        b.box(0, 3.2, rz, 11.2, 0.5, 0.9, 0xc2410c);
      }
      // Soaring 16th-century Renaissance Cathedral nave rising right out of the center!
      b.box(0.8, 3.5, -1.8, 4.4, 2.7, 3.6, 0xf3e5c8);
      b.box(0.8, 6.2, -1.8, 3.6, 1.2, 2.8, 0xe7d2a8);
      b.box(0.8, 7.4, -1.8, 2.0, 0.8, 2.0, 0x92400e); // cathedral cupola roof
      // Tall 54 m Bell Tower (former minaret) on the north side
      b.box(-4.2, 0.6, 3.2, 1.9, 5.6, 1.9, 0xe2c391);
      b.box(-4.2, 6.2, 3.2, 1.5, 2.0, 1.5, 0xf3e5c8);
      b.box(-4.2, 8.2, 3.2, 1.0, 1.2, 1.0, 0xd97706);
      b.box(-4.2, 9.4, 3.2, 0.35, 0.9, 0.35, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      return true;
    }

    case 'es2toledoalcazar': {
      // Tagus River bend wrapping the granite ridge of Toledo
      b.box(0, 0, 0, 13.0, 0.5, 11.6, 0x0284c7);
      b.box(0, 0.5, -0.4, 11.2, 1.1, 9.4, 0x78716c); // rocky granite hill
      b.box(0, 1.6, -0.4, 9.8, 1.2, 8.2, 0xa8a29e); // upper citadel plateau
      // Medieval outer retaining ramparts & Alcántara stone bridge hint
      b.box(0, 1.2, 4.4, 8.6, 1.1, 0.7, 0xc7b293);
      b.box(4.8, 0.5, 4.1, 2.4, 1.1, 1.1, 0xb89f7d);
      // Monumental quadrangular Renaissance Alcázar fortress walls
      b.box(0, 2.8, -0.4, 7.6, 3.5, 6.4, 0xe7d5b5);
      // Hollow inner courtyard (sunken slightly inside roof rim)
      b.box(0, 6.3, 2.45, 7.6, 0.45, 0.7, 0xd6be96);
      b.box(0, 6.3, -3.25, 7.6, 0.45, 0.7, 0xd6be96);
      b.box(-3.45, 6.3, -0.4, 0.7, 0.45, 6.4, 0xd6be96);
      b.box(3.45, 6.3, -0.4, 0.7, 0.45, 6.4, 0xd6be96);
      b.box(0, 6.1, -0.4, 4.6, 0.3, 3.8, 0xc7ad85); // central patio floor
      // Symmetrical Renaissance window rows along the main facade
      for (const wx of [-2.1, -1.05, 0, 1.05, 2.1]) {
        b.box(wx, 3.7, 2.85, 0.45, 0.7, 0.15, 0x334155);
        b.box(wx, 5.0, 2.85, 0.45, 0.7, 0.15, 0x334155);
      }
      // FOUR iconic square corner towers with steep dark Hapsburg slate pyramid spires!
      for (const [tx, tz] of [[-3.7, 2.7], [3.7, 2.7], [-3.7, -3.5], [3.7, -3.5]]) {
        b.box(tx, 2.8, tz, 1.85, 4.5, 1.85, 0xdec59b);
        b.box(tx, 7.3, tz, 2.05, 0.65, 2.05, 0x334155);
        b.box(tx, 7.95, tz, 1.4, 1.0, 1.4, 0x1e293b);
        b.box(tx, 8.95, tz, 0.75, 1.15, 0.75, 0x0f172a);
        b.box(tx, 10.1, tz, 0.25, 0.75, 0.25, 0xfacc15); // gilded weathervane finial
      }
      return true;
    }

    case 'es2parkguell': {
      // Sunlit Carmel Hill garden base & palm-green foliage
      b.box(0, 0, 0, 13.0, 0.6, 11.6, 0x65a30d);
      b.box(0, 0.6, -1.0, 11.4, 0.7, 8.4, 0xd6c7a9);
      // Hypostyle Hall of Doric columns supporting the upper Nature Square
      for (const cx of [-4.2, -2.5, -0.8, 0.9, 2.6, 4.3]) {
        b.box(cx, 1.3, -0.6, 0.65, 2.8, 0.65, 0xe7dcc3);
        b.box(cx, 1.3, -2.8, 0.65, 2.8, 0.65, 0xe7dcc3);
      }
      // Nature Square terrace slab
      b.box(0, 4.1, -1.7, 10.8, 0.6, 4.4, 0xe5d3b3);
      // Famous undulating rainbow trencadís mosaic serpentine bench along the terrace rim!
      const mosaicColors = [0x0ea5e9, 0xfacc15, 0xf97316, 0x10b981, 0x3b82f6, 0xef4444, 0xeab308, 0x06b6d4];
      for (let i = 0; i < 8; i++) {
        const mx = -4.55 + i * 1.3;
        const mz = 0.25 + (i % 2 === 0 ? 0.45 : -0.25);
        b.box(mx, 4.7, mz, 1.35, 0.95, 0.55, mosaicColors[i]);
        b.box(mx, 5.65, mz, 1.35, 0.25, 0.6, 0xf8fafc); // white ceramic crest
      }
      // Monumental double stairway descending in front with El Drac mosaic salamander!
      b.box(-2.4, 0.6, 2.8, 2.2, 1.2, 3.2, 0xe7dcc3);
      b.box(2.4, 0.6, 2.8, 2.2, 1.2, 3.2, 0xe7dcc3);
      b.box(0, 0.6, 2.6, 2.4, 1.9, 3.6, 0xd6c29f);
      // El Drac (vibrant blue-gold-orange mosaic dragon fountain) on the central stair
      b.box(0, 2.5, 2.9, 1.2, 0.55, 2.1, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      b.box(0, 3.05, 3.4, 0.95, 0.45, 0.85, 0xfacc15); // dragon head
      b.box(0, 2.75, 2.1, 0.85, 0.35, 0.9, 0xf97316); // mosaic tail
      b.box(0, 1.5, 4.35, 0.4, 1.0, 0.35, 0x38bdf8, { opacity: 0.85 }); // water jet
      // Iconic Hansel-and-Gretel Gatehouse Pavilions with white-frosting roofs & checkered spire
      b.box(-4.2, 4.7, -3.2, 2.5, 2.2, 2.4, 0xb45309);
      b.box(-4.2, 6.9, -3.2, 2.8, 0.85, 2.7, 0xf8fafc); // sugar-frosting eaves
      b.box(-4.2, 7.75, -3.2, 1.6, 1.0, 1.6, 0xc2410c);
      b.box(-4.2, 8.75, -3.2, 0.55, 1.35, 0.55, 0x0ea5e9); // blue-white checkered pinnacle
      b.box(4.2, 4.7, -3.2, 2.5, 2.1, 2.4, 0xc2410c);
      b.box(4.2, 6.8, -3.2, 2.7, 0.75, 2.6, 0xf8fafc);
      b.box(4.2, 7.55, -3.2, 1.5, 0.9, 1.5, 0x0284c7);
      return true;
    }

    case 'es2laconcha': {
      // Shimmering turquoise Cantabrian Sea filling the shell-shaped bay
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0284c7);
      b.box(0, 0.55, -0.4, 11.4, 0.16, 9.0, 0x22d3ee, { opacity: 0.72 });
      // Golden curving crescent beach of La Concha along the bottom/back arc
      b.box(0, 0.55, 3.6, 9.6, 0.35, 2.2, 0xfde68a);
      b.box(-4.4, 0.55, 1.8, 2.4, 0.35, 3.4, 0xfde68a);
      b.box(4.4, 0.55, 1.8, 2.4, 0.35, 3.4, 0xfde68a);
      // White wave surf kissing the golden shell curve
      b.box(0, 0.65, 2.45, 7.8, 0.15, 0.45, 0xf0f9ff, { opacity: 0.9 });
      // Iconic white Belle Époque promenade & wrought-iron balustrade curving behind the sand
      b.box(0, 0.9, 4.75, 10.6, 0.55, 1.1, 0xf8fafc);
      b.box(0, 1.45, 4.3, 10.2, 0.25, 0.22, 0xffffff);
      for (const lx of [-4.2, -2.1, 0, 2.1, 4.2]) {
        b.box(lx, 1.45, 4.85, 0.2, 0.85, 0.2, 0x334155);
        b.box(lx, 2.3, 4.85, 0.32, 0.32, 0.32, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.55 });
      }
      // Monte Igueldo headland on the left with hillside lighthouse tower
      b.box(-5.2, 0.55, -2.2, 2.8, 3.4, 5.4, 0x15803d);
      b.box(-5.3, 3.95, -2.6, 1.8, 1.4, 3.2, 0x16a34a);
      b.box(-5.3, 5.35, -2.6, 0.75, 1.6, 0.75, 0xf8fafc); // Monte Igueldo tower
      // Monte Urgull headland on the right with castle silhouette
      b.box(5.2, 0.55, -2.0, 2.8, 3.2, 5.2, 0x166534);
      b.box(5.2, 3.75, -2.4, 1.9, 1.3, 3.0, 0x15803d);
      b.box(5.2, 5.05, -2.4, 1.2, 0.95, 1.2, 0xd6c7a1);
      // Lush emerald Santa Clara Island right in the mouth of the shell bay!
      b.box(0, 0.55, -3.5, 3.4, 1.5, 2.2, 0x15803d);
      b.box(0, 2.05, -3.5, 2.1, 0.9, 1.4, 0x22c55e);
      b.box(0.2, 2.95, -3.5, 0.55, 0.75, 0.55, 0xf8fafc); // tiny island lighthouse
      // Tiny white sailboats dotting the sheltered bay
      b.box(-1.6, 0.72, 0.4, 0.65, 0.22, 0.3, 0xf8fafc);
      b.box(-1.6, 0.94, 0.4, 0.14, 0.85, 0.45, 0xffffff);
      b.box(1.9, 0.72, -0.6, 0.65, 0.22, 0.3, 0xf8fafc);
      b.box(1.9, 0.94, -0.6, 0.14, 0.85, 0.45, 0xffffff);
      return true;
    }

    case 'es2palmacathedral': {
      // Mediterranean Parc de la Mar reflecting lagoon in front
      b.box(0, 0, 2.8, 13.0, 0.55, 5.6, 0x0284c7);
      b.box(0, 0.55, 3.0, 12.0, 0.14, 4.6, 0x38bdf8, { opacity: 0.72 });
      // Ancient golden-sandstone Palma harbor rampart wall
      b.box(0, 0, -1.8, 13.0, 1.8, 6.4, 0xc9a875);
      b.box(0, 1.8, -1.8, 12.2, 0.35, 5.8, 0xe5cca0);
      // Soaring Levantine Catalan Gothic Cathedral of La Seu in warm honey sandstone
      b.box(0, 2.15, -1.8, 8.6, 4.4, 3.8, 0xe2be82);
      b.box(0, 6.55, -1.8, 8.2, 0.75, 3.4, 0xd4a964);
      // Signature forest of slender flying buttresses & pinnacles along the seafront!
      for (const bx of [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6]) {
        b.box(bx, 2.15, 0.35, 0.42, 4.5, 0.85, 0xd6ae6e);
        b.box(bx, 6.65, 0.35, 0.32, 1.45, 0.32, 0xeed19c); // slender Gothic pinnacle
        b.box(bx, 2.15, -3.95, 0.42, 4.5, 0.85, 0xd6ae6e);
        b.box(bx, 6.65, -3.95, 0.32, 1.35, 0.32, 0xeed19c);
      }
      // Four grand corner towers flanking west & east fronts
      for (const [tx, tz] of [[-4.35, -0.35], [-4.35, -3.25], [4.35, -0.35], [4.35, -3.25]]) {
        b.box(tx, 2.15, tz, 1.15, 5.8, 1.15, 0xdcb474);
        b.box(tx, 7.95, tz, 0.7, 1.5, 0.7, 0xeed19c);
        b.box(tx, 9.45, tz, 0.32, 0.8, 0.32, 0xfef3c7);
      }
      // Famous 13.8 m "Gothic Eye" stained-glass rose window glowing jewel-bright!
      b.box(4.35, 4.2, -1.8, 0.25, 2.1, 2.1, 0x3b82f6, { emissive: 0x2563eb, emissiveIntensity: 0.6 });
      b.box(4.42, 4.55, -1.8, 0.2, 1.4, 1.4, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      b.box(4.48, 4.9, -1.8, 0.16, 0.7, 0.7, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.7 });
      // Palm trees along the seafront promenade
      for (const px of [-5.2, 5.2]) {
        b.box(px, 2.15, 0.8, 0.3, 1.8, 0.3, 0x78350f);
        b.box(px, 3.95, 0.8, 1.4, 0.45, 1.4, 0x16a34a);
      }
      return true;
    }

    case 'es2cuenca': {
      // Deep Huécar River gorge floor
      b.box(0, 0, 0, 13.0, 0.55, 11.0, 0x15803d);
      b.box(0.8, 0.55, 0, 2.6, 0.2, 10.6, 0x0ea5e9, { opacity: 0.8 }); // Huécar stream
      // Towering sheer grey-ochre limestone precipice on the left
      b.box(-3.6, 0.55, -0.4, 4.8, 6.2, 8.6, 0xa8a29e);
      b.box(-3.2, 2.0, -0.4, 5.1, 1.8, 7.6, 0x94a3b8);
      b.box(-4.2, 6.75, -0.8, 3.8, 1.6, 7.8, 0xb8a995);
      // Iconic CASAS COLGADAS (Hanging Houses) perched right on the sheer cliff face!
      b.box(-2.4, 5.0, -1.6, 2.8, 3.9, 2.4, 0xf5ecd8);
      b.box(-2.4, 8.9, -1.6, 3.1, 0.75, 2.7, 0xb45309); // terracotta roof
      b.box(-2.4, 4.6, 1.1, 2.8, 4.1, 2.4, 0xefe3c8);
      b.box(-2.4, 8.7, 1.1, 3.1, 0.75, 2.7, 0xc2410c);
      // Cantilevered dark-timber wooden balconies jutting dramatically over the chasm!
      for (const bz of [-1.6, 1.1]) {
        b.box(-0.65, 6.1, bz, 1.15, 0.85, 1.9, 0x78350f);
        b.box(-0.65, 7.35, bz, 1.15, 0.85, 1.9, 0x92400e);
        b.box(-0.7, 5.7, bz, 0.95, 0.4, 1.6, 0x451a03); // wooden corbel brackets
      }
      // Opposite gorge cliff supporting the famous 60 m RED IRON San Pablo Footbridge!
      b.box(4.8, 0.55, 0.6, 3.2, 5.2, 6.4, 0xa8a29e);
      b.box(4.8, 5.75, 0.6, 3.4, 0.5, 6.6, 0x65a30d);
      // Slender crimson iron truss bridge & tall stone-and-iron pier spanning the abyss
      b.box(1.5, 0.55, 1.8, 0.95, 4.8, 0.95, 0x991b1b); // red steel truss pier
      b.box(1.4, 5.35, 1.8, 6.8, 0.38, 1.15, 0xdc2626); // crimson bridge deck
      b.box(1.4, 5.73, 2.32, 6.8, 0.42, 0.14, 0xb91c1c); // lattice railings
      b.box(1.4, 5.73, 1.28, 6.8, 0.42, 0.14, 0xb91c1c);
      return true;
    }

    case 'es2covadonga': {
      // Rolling emerald Asturian mountain pastures
      b.box(0, 0, 0, 13.0, 0.7, 11.6, 0x16a34a);
      b.box(-2.4, 0.7, 1.4, 6.8, 0.6, 6.4, 0x22c55e);
      b.box(3.4, 0.7, 1.8, 5.4, 0.55, 5.6, 0x15803d);
      // Twin glacial karst lakes — Lake Enol (left) & Lake Ercina (right) shimmering sapphire-emerald!
      b.box(-2.8, 1.22, 2.1, 4.4, 0.22, 3.6, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.2 });
      b.box(-2.8, 1.4, 2.1, 3.6, 0.12, 2.8, 0x38bdf8, { opacity: 0.75 });
      b.box(2.8, 1.18, 2.5, 4.0, 0.22, 3.2, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.2 });
      b.box(2.8, 1.36, 2.5, 3.2, 0.12, 2.4, 0x2dd4bf, { opacity: 0.75 });
      // Jagged pale-limestone Picos de Europa Cornión massif rising dramatically behind!
      b.box(-3.6, 0.7, -2.6, 4.4, 3.8, 4.2, 0xcbd5e1);
      b.box(-3.6, 4.5, -2.8, 3.0, 2.6, 2.9, 0xe2e8f0);
      b.box(-3.6, 7.1, -2.9, 1.5, 1.8, 1.6, 0xf8fafc); // snow-dusted western spire
      b.box(0.4, 0.7, -3.2, 4.8, 4.5, 4.2, 0x94a3b8);
      b.box(0.4, 5.2, -3.3, 3.4, 3.0, 3.0, 0xd6d3d1);
      b.box(0.4, 8.2, -3.4, 1.7, 2.1, 1.7, 0xf8fafc); // highest jagged peak
      b.box(4.2, 0.7, -2.3, 3.8, 3.4, 3.8, 0xcbd5e1);
      b.box(4.2, 4.1, -2.4, 2.4, 2.2, 2.5, 0xe2e8f0);
      b.box(4.2, 6.3, -2.5, 1.1, 1.4, 1.2, 0xf8fafc);
      // Tiny Asturian stone shepherd hut (majada) & white-and-brown grazing cows on the green ridge
      b.box(0.1, 1.3, 0.5, 1.3, 0.85, 1.0, 0xd6d3d1);
      b.box(0.1, 2.15, 0.5, 1.5, 0.35, 1.15, 0xb45309);
      b.box(-0.6, 1.3, 3.6, 0.5, 0.38, 0.28, 0x92400e); // grazing Asturian cow
      b.box(0.7, 1.3, 4.1, 0.5, 0.38, 0.28, 0xf8fafc);
      return true;
    }

    case 'es2timanfaya': {
      // Martian black obsidian basalt lava sea of Lanzarote
      b.box(0, 0, 0, 13.0, 0.7, 11.6, 0x1c1917);
      b.box(-1.5, 0.7, 1.2, 9.6, 0.45, 7.6, 0x292524);
      b.box(2.2, 0.7, -1.6, 7.2, 0.5, 6.8, 0x44403c);
      // Main Montañas del Fuego rust-red volcanic crater cone on the left-back
      b.box(-2.4, 1.1, -1.6, 6.4, 1.8, 6.0, 0x9a3412);
      b.box(-2.4, 2.9, -1.6, 4.8, 1.7, 4.5, 0xc2410c);
      b.box(-2.4, 4.6, -1.6, 3.4, 1.3, 3.2, 0xb45309);
      // Hollow crater rim walls enclosing glowing geothermal core
      b.box(-2.4, 5.9, -3.0, 3.2, 0.75, 0.65, 0x7c2d12);
      b.box(-2.4, 5.9, -0.2, 3.2, 0.65, 0.65, 0x9a3412);
      b.box(-3.8, 5.9, -1.6, 0.65, 0.85, 3.0, 0xb45309);
      b.box(-1.0, 5.9, -1.6, 0.65, 0.7, 3.0, 0x9a3412);
      b.box(-2.4, 5.85, -1.6, 2.2, 0.28, 2.0, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.75 });
      // Secondary ochre-crimson cinder cone on the right
      b.box(3.4, 1.1, -2.0, 4.4, 1.5, 4.2, 0x78350f);
      b.box(3.4, 2.6, -2.0, 3.1, 1.4, 3.0, 0xb45309);
      b.box(3.4, 4.0, -2.0, 1.9, 1.0, 1.9, 0xd97706);
      // Glowing lava-heat fissure & roaring white geothermal steam geyser borehole!
      b.box(2.5, 1.15, 2.4, 2.4, 0.55, 2.2, 0x57534e);
      b.box(2.5, 1.7, 2.4, 0.9, 0.25, 0.9, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.85 });
      b.box(2.5, 1.95, 2.4, 0.65, 2.2, 0.65, 0xf8fafc, { opacity: 0.86 }); // steam column
      b.box(2.6, 4.15, 2.3, 1.4, 1.35, 1.35, 0xf1f5f9, { opacity: 0.74 });
      b.box(2.9, 5.5, 2.1, 2.0, 1.1, 1.8, 0xe2e8f0, { opacity: 0.58 });
      // Winding volcanic road & César Manrique circular El Diablo overlook pavilion
      b.box(-2.8, 1.15, 3.1, 1.8, 0.85, 1.8, 0x44403c);
      b.box(-2.8, 2.0, 3.1, 2.1, 0.3, 2.1, 0x0f172a);
      return true;
    }

    // ==========================================
    // 🇬🇧 UNITED KINGDOM (10)
    // ==========================================
    case 'gb2storr': {
      // Sound of Raasay Hebridean sea edge & sweeping emerald Highland moorland
      b.box(0, 0, 3.8, 13.0, 0.55, 3.8, 0x0369a1);
      b.box(0, 0, -1.6, 13.0, 1.0, 7.6, 0x166534);
      // Sloping green Trotternish Ridge climbing left to back
      b.box(-2.6, 1.0, -1.8, 7.6, 1.6, 6.2, 0x15803d);
      b.box(-3.6, 2.6, -2.6, 5.4, 1.9, 4.4, 0x22c55e);
      b.box(-4.2, 4.5, -3.2, 4.2, 2.2, 3.4, 0x3f6212); // Storr cliff escarpment
      b.box(-4.2, 6.7, -3.2, 3.8, 0.6, 3.0, 0x16a34a);
      // THE OLD MAN OF STORR — iconic 55 m jagged dark volcanic basalt monolith!
      b.box(1.2, 1.0, -0.4, 3.0, 2.2, 2.6, 0x334155);
      b.box(1.3, 3.2, -0.4, 2.2, 2.6, 2.0, 0x1e293b);
      b.box(1.4, 5.8, -0.4, 1.5, 2.4, 1.45, 0x334155);
      b.box(1.5, 8.2, -0.4, 0.9, 1.9, 0.9, 0x475569); // tilted summit pinnacle
      // Neighboring Sanctuary needle spires flanking the Old Man
      b.box(3.8, 1.0, -1.4, 1.9, 3.4, 1.8, 0x334155);
      b.box(3.8, 4.4, -1.4, 1.1, 2.2, 1.1, 0x475569);
      b.box(-0.9, 1.8, 0.6, 1.6, 2.9, 1.5, 0x475569);
      b.box(-0.9, 4.7, 0.6, 0.95, 1.8, 0.95, 0x64748b);
      // Highland mist wisps & winding hikers' footpath
      b.box(-1.8, 1.05, 1.8, 5.2, 0.2, 0.65, 0xb4a07e);
      b.box(1.4, 6.8, -2.0, 4.2, 0.65, 1.6, 0xf1f5f9, { opacity: 0.45 });
      return true;
    }

    case 'gb2glenfinnan': {
      // Scottish Highland glen with purple heather slopes & Loch Shiel blue edge
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x166534);
      b.box(0, 0.65, 4.2, 12.6, 0.25, 2.6, 0x0369a1); // Loch Shiel headwaters
      b.box(-4.6, 0.65, -2.6, 3.8, 2.4, 5.6, 0x15803d); // Highland hillside left
      b.box(-4.2, 3.05, -2.6, 2.6, 0.55, 4.0, 0x7e22ce, { opacity: 0.65 }); // purple heather patch
      b.box(4.6, 0.65, -2.6, 3.8, 2.4, 5.6, 0x15803d); // Highland hillside right
      b.box(4.2, 3.05, -2.6, 2.6, 0.55, 4.0, 0x7e22ce, { opacity: 0.65 });
      // Graceful curving 21-arch-inspired Glenfinnan Viaduct piers & arches across the valley!
      const pierCoords: [number, number][] = [
        [-4.8, -1.6], [-3.2, -0.5], [-1.6, 0.2], [0, 0.45], [1.6, 0.2], [3.2, -0.5], [4.8, -1.6],
      ];
      for (const [px, pz] of pierCoords) {
        b.box(px, 0.65, pz, 0.72, 3.9, 1.15, 0x9ca3af);
      }
      // Curved bridge deck segments linking piers
      for (let i = 0; i < pierCoords.length - 1; i++) {
        const mx = (pierCoords[i][0] + pierCoords[i + 1][0]) * 0.5;
        const mz = (pierCoords[i][1] + pierCoords[i + 1][1]) * 0.5;
        b.box(mx, 4.0, mz, 1.95, 0.85, 1.25, 0xd1d5db);
        b.box(mx, 4.85, mz + 0.52, 1.95, 0.3, 0.18, 0xe5e7eb); // stone parapet
      }
      // Iconic Jacobite Express Steam Train chugging across the viaduct!
      // Black steam locomotive + crimson coaches
      b.box(1.5, 4.85, 0.25, 1.65, 1.1, 0.85, 0x18181b); // black boiler & cab
      b.box(2.05, 5.95, 0.25, 0.35, 0.65, 0.35, 0x09090b); // smokestack
      b.box(2.35, 5.2, 0.25, 0.2, 0.35, 0.35, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.8 }); // headlamp
      b.box(-0.3, 4.85, 0.42, 1.55, 0.95, 0.82, 0x991b1b); // crimson coach 1
      b.box(-2.0, 4.85, 0.05, 1.55, 0.95, 0.82, 0x991b1b); // crimson coach 2
      b.box(-3.6, 4.85, -0.65, 1.45, 0.95, 0.82, 0xb91c1c); // crimson coach 3
      // Billowing white steam cloud trailing gloriously above the train!
      b.box(1.9, 6.7, 0.25, 1.3, 1.0, 1.1, 0xf8fafc, { opacity: 0.9 });
      b.box(0.5, 7.5, 0.35, 2.0, 1.2, 1.4, 0xf1f5f9, { opacity: 0.82 });
      b.box(-1.4, 8.2, 0.1, 2.6, 1.25, 1.6, 0xe2e8f0, { opacity: 0.7 });
      return true;
    }

    case 'gb2bath': {
      // Honey-colored Bath limestone plinth & Royal Victoria lawn
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a);
      b.box(0, 0.6, 1.6, 10.4, 0.65, 6.6, 0xe7d2a4);
      // Steaming emerald-teal Great Roman Bath sunken in foreground!
      b.box(0, 0.85, 2.0, 6.6, 0.42, 3.8, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.35 });
      b.box(0, 1.27, 2.0, 5.8, 0.14, 3.1, 0x2dd4bf, { opacity: 0.72 });
      // Classical Roman colonnade & bronze torches ringing the steaming pool
      for (const cx of [-3.6, -1.8, 0, 1.8, 3.6]) {
        b.box(cx, 1.25, 4.15, 0.45, 2.0, 0.45, 0xf3e2be);
        b.box(cx, 1.25, -0.15, 0.45, 2.0, 0.45, 0xf3e2be);
      }
      b.box(0, 3.25, 4.15, 8.0, 0.42, 0.65, 0xe5cca0);
      b.box(-3.6, 3.25, 2.0, 0.65, 0.42, 4.8, 0xe5cca0);
      b.box(3.6, 3.25, 2.0, 0.65, 0.42, 4.8, 0xe5cca0);
      // Warm flaming Roman braziers & rising geothermal mist wisps
      for (const tx of [-2.7, 2.7]) {
        b.box(tx, 1.3, 3.5, 0.32, 0.85, 0.32, 0x78350f);
        b.box(tx, 2.15, 3.5, 0.38, 0.42, 0.38, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.9 });
      }
      b.box(-0.6, 1.65, 2.0, 3.4, 0.75, 1.6, 0xf8fafc, { opacity: 0.42 });
      // Sweeping curved Georgian ROYAL CRESCENT in honey-gold Bath stone rising behind!
      const crescentSegs: [number, number][] = [
        [-4.4, -2.0], [-2.7, -3.1], [-0.9, -3.6], [0.9, -3.6], [2.7, -3.1], [4.4, -2.0],
      ];
      for (const [rx, rz] of crescentSegs) {
        b.box(rx, 0.6, rz, 1.95, 3.8, 1.8, 0xead4a2);
        b.box(rx, 4.4, rz, 2.05, 0.45, 1.9, 0x475569); // Welsh slate roof
        b.box(rx - 0.55, 1.7, rz + 0.92, 0.22, 2.2, 0.2, 0xfef3c7); // Ionic pilasters
        b.box(rx + 0.55, 1.7, rz + 0.92, 0.22, 2.2, 0.2, 0xfef3c7);
        b.box(rx, 2.2, rz + 0.92, 0.42, 0.75, 0.14, 0x1e293b); // Georgian sash window
      }
      return true;
    }

    case 'gb2sevensisters': {
      // Turquoise English Channel waves & white shingle beach
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x0284c7);
      b.box(0, 0.55, 2.6, 12.2, 0.16, 6.2, 0x22d3ee, { opacity: 0.72 });
      b.box(0, 0.55, -0.4, 12.6, 0.28, 1.8, 0xe7e5e4); // chalk pebble shore
      // Marching rhythm of luminous WHITE CHALK undulating peaks capped with emerald Downs turf!
      const sisters: [number, number, number][] = [
        [-4.8, 4.0, -2.2],
        [-3.0, 5.4, -2.4],
        [-1.2, 4.3, -2.2],
        [0.6, 6.0, -2.5],
        [2.4, 4.7, -2.3],
        [4.2, 5.7, -2.5],
        [5.6, 3.8, -2.1],
      ];
      for (const [sx, sh, sz] of sisters) {
        b.box(sx, 0.55, sz, 1.9, sh, 4.2, 0xf8fafc);
        b.box(sx, 0.55 + sh * 0.45, sz + 2.12, 1.88, 0.18, 0.1, 0x94a3b8); // flint band
        b.box(sx, 0.55 + sh, sz, 1.95, 0.65, 4.3, 0x16a34a); // vivid Sussex green grass cap
      }
      // Iconic whitewashed Coastguard Cottages perched on the left headland above Cuckmere Haven
      b.box(-4.8, 5.2, -1.6, 2.4, 1.15, 1.35, 0xf8fafc);
      b.box(-4.8, 6.35, -1.6, 2.6, 0.5, 1.5, 0x334155); // slate roof
      b.box(-5.4, 6.85, -1.6, 0.3, 0.55, 0.3, 0xb91c1c); // brick chimney
      // White surf foam line along the foot of all seven cliffs
      b.box(0, 0.65, 0.45, 12.2, 0.18, 0.6, 0xf0f9ff, { opacity: 0.9 });
      return true;
    }

    case 'gb2yorkminster': {
      // Historic Yorkshire limestone plaza & cobbled lane
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xa8a29e);
      // Grand creamy magnesian-limestone YORK MINSTER rising at the rear
      b.box(0, 0.6, -1.8, 8.8, 4.2, 4.4, 0xf3e8d2); // cruciform nave & transepts
      b.box(0, 4.8, -1.8, 8.2, 0.85, 3.6, 0x64748b); // pitched lead roof
      // Massive central lantern tower (71 m) with Gothic pinnacles
      b.box(0, 4.8, -1.8, 2.8, 3.6, 2.8, 0xe8d8b9);
      for (const [px, pz] of [[-1.25, -0.55], [1.25, -0.55], [-1.25, -3.05], [1.25, -3.05]]) {
        b.box(px, 8.4, pz, 0.42, 1.35, 0.42, 0xfef3c7);
      }
      // Twin iconic West Facade towers flanking the glowing Heart of Yorkshire stained-glass window!
      for (const wx of [-3.3, 3.3]) {
        b.box(wx, 0.6, 0.1, 2.0, 7.2, 2.0, 0xefe1c4);
        b.box(wx - 0.78, 7.8, 0.88, 0.38, 1.45, 0.38, 0xfef3c7);
        b.box(wx + 0.78, 7.8, 0.88, 0.38, 1.45, 0.38, 0xfef3c7);
        b.box(wx - 0.78, 7.8, -0.68, 0.38, 1.45, 0.38, 0xfef3c7);
        b.box(wx + 0.78, 7.8, -0.68, 0.38, 1.45, 0.38, 0xfef3c7);
      }
      // Luminous Great West Window
      b.box(0, 2.0, 0.45, 2.1, 2.4, 0.2, 0x3b82f6, { emissive: 0x2563eb, emissiveIntensity: 0.55 });
      b.box(0, 3.4, 0.45, 1.3, 1.1, 0.22, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.6 });
      // THE SHAMBLES — charming crooked overhanging half-timbered shops lining a cobbled lane in front!
      b.box(0, 0.6, 3.7, 2.2, 0.12, 4.2, 0x78716c); // cobbled alley
      // Left overhanging medieval timber shops
      b.box(-3.2, 0.6, 3.8, 2.6, 1.4, 3.4, 0x78350f);
      b.box(-2.85, 2.0, 3.8, 3.0, 1.45, 3.5, 0xfef3c7); // jutting upper story!
      b.box(-2.85, 3.45, 3.8, 3.2, 0.75, 3.6, 0xb45309);
      // Right overhanging medieval timber shops
      b.box(3.2, 0.6, 3.8, 2.6, 1.4, 3.4, 0x451a03);
      b.box(2.85, 2.0, 3.8, 3.0, 1.45, 3.5, 0xfde68a); // leaning inward over the street!
      b.box(2.85, 3.45, 3.8, 3.2, 0.75, 3.6, 0x9a3412);
      return true;
    }

    case 'gb2windsor': {
      // Verdant Berkshire chalk ridge & manicured royal lawns
      b.box(0, 0, 0, 13.0, 0.7, 11.4, 0x16a34a);
      b.box(0, 0.7, 0, 11.4, 0.9, 9.2, 0x22c55e);
      // Outer crenellated pale-grey limestone curtain walls of the Lower & Upper Wards
      b.box(0, 1.6, 3.7, 10.6, 2.2, 0.85, 0xd6d3d1);
      b.box(0, 1.6, -3.7, 10.6, 2.2, 0.85, 0xd6d3d1);
      b.box(-5.0, 1.6, 0, 0.85, 2.2, 8.2, 0xd6d3d1);
      b.box(5.0, 1.6, 0, 0.85, 2.2, 8.2, 0xd6d3d1);
      // Bastion gate towers along the curtain wall
      for (const [tx, tz] of [[-5.0, 3.7], [5.0, 3.7], [-5.0, -3.7], [5.0, -3.7], [-1.8, 3.7]]) {
        b.box(tx, 1.6, tz, 1.65, 3.5, 1.65, 0xc7c3be);
        b.box(tx, 5.1, tz, 1.85, 0.45, 1.85, 0xa8a29e);
      }
      // Upper Ward royal palace apartments (right wing)
      b.box(2.8, 1.6, -0.5, 3.4, 2.9, 5.2, 0xe7e5e4);
      b.box(2.8, 4.5, -0.5, 3.5, 0.45, 5.3, 0x475569);
      // St George's Chapel (left wing) with Gothic pinnacles
      b.box(-3.2, 1.6, -0.8, 2.8, 2.8, 4.4, 0xf3e8d2);
      for (const cz of [-2.6, -0.8, 1.0]) {
        b.box(-4.4, 4.4, cz, 0.35, 0.95, 0.35, 0xfef3c7);
      }
      // THE ICONIC ROUND TOWER — massive octagonal/cylindrical Norman keep on central motte!
      b.box(-0.2, 1.6, -0.2, 4.6, 1.5, 4.6, 0x15803d); // grassy Norman motte
      b.box(-0.2, 3.1, -0.2, 3.7, 3.8, 3.7, 0xd6d3d1);
      b.box(-0.2, 3.1, -0.2, 4.1, 3.8, 2.5, 0xc7c3be); // stepped cylinder approximation
      b.box(-0.2, 3.1, -0.2, 2.5, 3.8, 4.1, 0xc7c3be);
      b.box(-0.2, 6.9, -0.2, 4.0, 0.55, 4.0, 0xa8a29e); // crenellated parapet
      b.box(-0.2, 7.45, -0.2, 1.5, 1.2, 1.5, 0xd6d3d1); // turret
      // Tall white flagstaff flying the crimson-and-gold Royal Standard!
      b.box(-0.2, 8.65, -0.2, 0.22, 2.3, 0.22, 0xf8fafc);
      b.box(0.65, 10.15, -0.2, 1.5, 0.72, 0.16, 0xdc2626);
      b.box(0.65, 10.15, -0.18, 0.65, 0.35, 0.18, 0xfacc15);
      return true;
    }

    case 'gb2castlecombe': {
      // Wooded Cotswold valley meadow & sparkling Bybrook stream
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x16a34a);
      b.box(0, 0.52, 2.6, 12.6, 0.24, 3.0, 0x0ea5e9);
      b.box(0, 0.72, 2.6, 12.2, 0.12, 2.4, 0x38bdf8, { opacity: 0.72 });
      // Postcard triple-arch honey-stone packhorse bridge crossing the Bybrook!
      for (const px of [-3.4, -1.1, 1.1, 3.4]) {
        b.box(px, 0.55, 2.6, 0.85, 1.35, 1.7, 0xd6b888);
      }
      b.box(0, 1.65, 2.6, 8.2, 0.65, 1.8, 0xe7cc9b);
      b.box(0, 2.3, 3.42, 8.2, 0.45, 0.24, 0xd9b882); // mossy stone bridge parapet
      b.box(0, 2.3, 1.78, 8.2, 0.45, 0.24, 0xd9b882);
      // Row of warm honey-colored Cotswold oolitic limestone weaver cottages behind the bridge!
      const cottages: [number, number, number, number][] = [
        [-4.0, 2.4, 2.8, 2.5],
        [-1.3, 2.6, 3.2, 2.7],
        [1.5, 2.5, 2.9, 2.6],
        [4.1, 2.4, 2.7, 2.5],
      ];
      for (const [cx, cw, ch, cd] of cottages) {
        b.box(cx, 0.6, -1.6, cw, ch, cd, 0xe8c98e); // warm golden Cotswold stone
        b.box(cx, 0.6 + ch, -1.6, cw + 0.25, 0.7, cd + 0.3, 0x78716c); // mossy stone-slate pitched roof
        b.box(cx, 1.3 + ch, -1.6, cw - 0.5, 0.6, cd - 0.6, 0x57534e);
        b.box(cx + 0.6, 1.7 + ch, -1.6, 0.48, 1.1, 0.48, 0xd6b377); // tall Cotswold chimney
        b.box(cx, 1.5, -1.6 + cd * 0.5 + 0.06, 0.6, 0.75, 0.14, 0x334155); // mullioned window
        b.box(cx, 0.6, -0.15, 0.9, 0.45, 0.45, 0xec4899); // English cottage garden roses!
      }
      // St Andrew's historic parish church tower peeking through wooded Cotswold trees behind
      b.box(-0.2, 0.6, -4.1, 1.8, 5.4, 1.8, 0xdec08a);
      b.box(-0.2, 6.0, -4.1, 2.0, 0.45, 2.0, 0xc9aa72);
      for (const tx of [-5.4, 5.4, -3.2, 3.6]) {
        b.box(tx, 0.6, -3.8, 0.45, 1.6, 0.45, 0x78350f);
        b.box(tx, 2.2, -3.8, 1.8, 1.8, 1.8, 0x15803d);
      }
      return true;
    }

    case 'gb2cambridge': {
      // River Cam gliding in front of velvety emerald lawns of The Backs
      b.box(0, 0, 3.6, 13.0, 0.55, 4.0, 0x0284c7);
      b.box(0, 0.55, 3.6, 12.2, 0.14, 3.4, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -1.8, 13.0, 0.85, 7.2, 0x16a34a); // emerald college lawn
      // Flat-bottomed wooden Cambridge punts & arched stone footbridge on the River Cam
      b.box(-2.4, 0.62, 3.6, 2.1, 0.25, 0.65, 0x92400e); // wooden punt
      b.box(-1.5, 0.87, 3.6, 0.22, 0.85, 0.22, 0x1e3a8a); // punter with pole
      b.box(-1.2, 0.7, 3.9, 0.1, 1.6, 0.1, 0xd4a373);
      b.box(3.4, 0.55, 3.6, 2.2, 1.0, 3.4, 0xe7dcc3); // arched stone college bridge
      // Weeping willow tree dipping over the Cam
      b.box(-5.2, 0.85, 1.6, 0.45, 1.8, 0.45, 0x78350f);
      b.box(-5.2, 2.4, 1.6, 2.1, 1.7, 2.0, 0x4d7c0f);
      // KING'S COLLEGE CHAPEL — Perpendicular Gothic limestone masterpiece!
      b.box(0, 0.85, -2.0, 8.8, 4.5, 3.4, 0xf3e8d2);
      b.box(0, 5.35, -2.0, 8.4, 0.75, 3.0, 0x64748b); // lead roof crest
      // Vast bays of luminous Perpendicular stained-glass windows separated by buttresses
      for (let bx = -3.4; bx <= 3.4; bx += 1.13) {
        b.box(bx, 0.85, -0.2, 0.34, 4.9, 0.55, 0xe5d3b3); // slender buttress
        b.box(bx, 5.75, -0.2, 0.26, 0.9, 0.26, 0xfef3c7); // pinnacle
      }
      for (let wx = -2.85; wx <= 2.85; wx += 1.13) {
        b.box(wx, 1.8, -0.28, 0.72, 2.9, 0.14, 0x3b82f6, { emissive: 0x1d4ed8, emissiveIntensity: 0.45 });
      }
      // FOUR signature soaring openwork corner turrets crowning King's College Chapel!
      for (const [tx, tz] of [[-4.4, -0.45], [4.4, -0.45], [-4.4, -3.55], [4.4, -3.55]]) {
        b.box(tx, 0.85, tz, 1.05, 6.2, 1.05, 0xefe1c4);
        b.box(tx, 7.05, tz, 0.85, 1.25, 0.85, 0xfef3c7);
        b.box(tx, 8.3, tz, 0.48, 1.1, 0.48, 0xe5d3b3);
        b.box(tx, 9.4, tz, 0.22, 0.6, 0.22, 0xfacc15); // gilded spire tip
      }
      return true;
    }

    case 'gb2durdledoor': {
      // Crystal-clear turquoise Jurassic Coast English Channel bay
      b.box(0, 0, 0.8, 13.0, 0.55, 9.8, 0x0891b2);
      b.box(0, 0.55, 1.2, 12.2, 0.16, 8.6, 0x22d3ee, { opacity: 0.75 });
      // Curving golden Dorset shingle beach & grassy chalk headland on the left
      b.box(-4.0, 0.55, -2.6, 5.0, 0.45, 5.2, 0xe7d2a4);
      b.box(-4.6, 1.0, -3.2, 4.2, 4.2, 4.2, 0xf1f5f9); // pale Dorset chalk cliff
      b.box(-4.6, 5.2, -3.2, 4.4, 0.85, 4.4, 0x16a34a); // green South West Coast Path turf
      // Narrow limestone neck connecting cliff to the iconic Durdle Door Sea Arch
      b.box(-1.6, 0.55, -1.6, 2.6, 4.3, 2.2, 0xd6cfc2);
      b.box(-1.6, 4.85, -1.6, 2.5, 0.55, 2.1, 0x22c55e);
      // THE DURDLE DOOR PORTLAND LIMESTONE SEA ARCH jutting straight into turquoise surf!
      b.box(1.4, 3.6, -0.4, 4.2, 1.45, 1.9, 0xd6d3d1); // natural arched stone bridge span
      b.box(1.1, 5.05, -0.4, 3.2, 0.55, 1.7, 0x65a30d); // mossy crest
      b.box(3.55, 0.55, 0.2, 1.75, 4.3, 1.95, 0xc7c2b8); // outer sea-arch pillar plunging into sea
      b.box(4.6, 0.55, 0.6, 1.35, 2.6, 1.6, 0xa8a29e); // sloping dragon-head toe
      // Sparkling white Atlantic foam rings lapping through the sea arch opening!
      b.box(1.4, 0.65, -0.2, 3.4, 0.18, 2.2, 0xe0f2fe, { opacity: 0.88 });
      b.box(3.8, 0.65, 0.3, 2.8, 0.22, 2.8, 0xf0f9ff, { opacity: 0.85 });
      return true;
    }

    case 'gb2dunluce': {
      // Churning dark North Atlantic surf along County Antrim's Causeway Coast
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x0c4a6e);
      b.box(0, 0.55, 2.6, 12.2, 0.16, 5.8, 0x0284c7, { opacity: 0.72 });
      b.box(-2.4, 0.62, 2.2, 5.6, 0.22, 4.6, 0xe0f2fe, { opacity: 0.8 }); // crashing sea foam
      // Sheer 30 m black-basalt coastal sea stack supporting Dunluce Castle ruins (left)
      b.box(-2.6, 0.55, 0.8, 4.8, 3.6, 4.4, 0x1e293b);
      b.box(-2.6, 4.15, 0.8, 4.6, 0.45, 4.2, 0x166534);
      // Weathered medieval grey-stone towers & broken walls of Dunluce Castle
      b.box(-2.6, 4.6, 0.8, 3.8, 2.1, 3.2, 0x78716c);
      b.box(-4.1, 4.6, 2.0, 1.35, 3.6, 1.35, 0x57534e); // iconic cliffside round/corner tower
      b.box(-1.2, 4.6, -0.3, 1.35, 3.4, 1.35, 0x64748b);
      b.box(-2.6, 6.7, -0.5, 2.2, 1.1, 0.5, 0x78716c); // ruined Scottish-baronial gable
      // Narrow stone bridge linking Dunluce's sea stack across the chasm to the green mainland
      b.box(-1.8, 4.0, -2.0, 1.15, 0.6, 2.4, 0x94a3b8);
      // Mainland emerald Antrim headland & THE DARK HEDGES mystical beech tree tunnel (right)!
      b.box(2.4, 0.55, -2.4, 8.2, 3.6, 5.8, 0x15803d);
      b.box(3.4, 4.15, -2.4, 2.2, 0.15, 5.4, 0x57534e); // atmospheric Antrim country lane
      // Interlocking gnarled ancient beech trees arching overhead into a haunting green tunnel!
      for (const bz of [-4.4, -3.0, -1.6, -0.2]) {
        b.box(1.9, 4.15, bz, 0.45, 2.4, 0.45, 0x451a03);
        b.box(4.9, 4.15, bz, 0.45, 2.4, 0.45, 0x451a03);
        b.box(3.4, 6.35, bz, 3.7, 1.15, 1.15, 0x14532d); // overarching canopy
        b.box(3.4, 7.5, bz, 2.9, 0.7, 1.0, 0x166534);
      }
      return true;
    }

    // ==========================================
    // 🇩🇪 GERMANY (13)
    // ==========================================
    case 'de2rothenburg': {
      // Cobblestone fork of Rothenburg ob der Tauber's Plönlein
      b.box(0, 0, 0, 13.0, 0.65, 11.4, 0x78716c);
      b.box(-2.6, 0.65, -0.4, 3.2, 0.45, 9.6, 0xa8a29e); // upper lane left
      b.box(2.8, 0.65, 1.2, 3.0, 0.15, 7.6, 0x64748b); // lower sloping lane right
      // Iconic slender OCHRE-YELLOW HALF-TIMBERED HOUSE right at the fork!
      b.box(0, 0.65, 0.6, 2.3, 3.8, 3.2, 0xfbbf24);
      // Dark brown Franconian Fachwerk timber framing accents
      b.box(0, 1.85, 2.24, 2.35, 0.22, 0.12, 0x451a03);
      b.box(0, 3.1, 2.24, 2.35, 0.22, 0.12, 0x451a03);
      b.box(-0.75, 0.65, 2.24, 0.2, 3.8, 0.12, 0x451a03);
      b.box(0.75, 0.65, 2.24, 0.2, 3.8, 0.12, 0x451a03);
      b.box(0, 4.45, 0.6, 2.55, 1.2, 3.4, 0xc2410c); // steep red terracotta roof
      b.box(0, 5.65, 0.6, 1.5, 0.9, 3.2, 0x9a3412);
      // Flower-filled stone fountain right in front of the yellow house
      b.box(0, 0.65, 3.4, 1.4, 0.65, 1.4, 0xd6d3d1);
      b.box(0, 1.3, 3.4, 0.35, 1.1, 0.35, 0xa8a29e);
      b.box(0, 1.2, 3.4, 1.1, 0.2, 1.1, 0x38bdf8, { opacity: 0.85 });
      b.box(0, 2.35, 2.28, 1.2, 0.3, 0.3, 0xef4444); // geranium flower box
      // Upper left SIEBERSTURM medieval arched gate tower
      b.box(-3.5, 1.1, -2.4, 2.7, 5.2, 2.6, 0xe7dcc3);
      b.box(-3.5, 1.1, -1.05, 1.3, 1.8, 0.3, 0x1e293b); // arched road tunnel
      b.box(-3.5, 6.3, -2.4, 2.95, 1.2, 2.85, 0xb91c1c);
      b.box(-3.5, 7.5, -2.4, 1.6, 1.3, 1.6, 0x991b1b);
      b.box(-3.5, 8.8, -2.4, 0.65, 0.95, 0.65, 0x7f1d1d);
      // Lower right KOBOLZELLER TURM medieval arched gate tower
      b.box(3.5, 0.65, -2.0, 2.6, 4.8, 2.5, 0xdfd2b5);
      b.box(3.5, 0.65, -0.7, 1.2, 1.7, 0.3, 0x1e293b);
      b.box(3.5, 5.45, -2.0, 2.85, 1.15, 2.75, 0xc2410c);
      b.box(3.5, 6.6, -2.0, 1.45, 1.2, 1.45, 0x9a3412);
      // Flanking medieval Bavarian townhouses framing the postcard street
      b.box(-5.2, 1.1, 1.8, 1.8, 3.4, 3.8, 0xfecaca);
      b.box(-5.2, 4.5, 1.8, 2.0, 1.2, 4.0, 0xb45309);
      b.box(5.2, 0.65, 1.8, 1.8, 3.2, 3.8, 0xbfdbfe);
      b.box(5.2, 3.85, 1.8, 2.0, 1.15, 4.0, 0xc2410c);
      return true;
    }

    case 'de2eltz': {
      // Deep emerald Eltz Forest valley & curling Elzbach stream
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x14532d);
      b.box(0, 0.55, 3.8, 12.2, 0.2, 1.6, 0x0284c7); // Elzbach brook
      // Dramatic 70 m wooded grey-slate rock crag rising at center
      b.box(0, 0.6, -0.6, 6.8, 2.4, 6.0, 0x57534e);
      b.box(0, 3.0, -0.6, 5.6, 1.6, 4.8, 0x78716c);
      // Iconic slender stone approach bridge crossing over the wooded ravine!
      b.box(-3.8, 0.6, 1.4, 0.75, 3.2, 1.0, 0xa8a29e);
      b.box(-1.8, 0.6, 1.4, 0.75, 3.2, 1.0, 0xa8a29e);
      b.box(-3.2, 3.6, 1.4, 4.8, 0.55, 1.1, 0xd6d3d1);
      // BURG ELTZ — densely clustered fairytale castle with 8 soaring Fachwerk & slate towers!
      b.box(0, 4.6, -0.6, 4.8, 2.5, 4.0, 0xe7dcc3); // main castle core
      const towers: [number, number, number, number, number][] = [
        [-1.8, -1.6, 1.65, 4.2, 0xfef3c7],
        [0.0, -2.0, 1.85, 5.0, 0xf5ecd8], // tallest central Kempenich tower
        [1.9, -1.5, 1.6, 4.3, 0xfef3c7],
        [-2.0, 0.6, 1.5, 3.8, 0xefe1c4],
        [0.1, 0.9, 1.55, 3.6, 0xfef3c7],
        [2.0, 0.7, 1.5, 4.1, 0xf5ecd8],
      ];
      for (const [tx, tz, tw, th, tcol] of towers) {
        b.box(tx, 4.6, tz, tw, th, tw, tcol);
        b.box(tx, 4.6 + th * 0.65, tz, tw + 0.08, 0.35, tw + 0.08, 0xb91c1c); // signature red Fachwerk band!
        b.box(tx, 4.6 + th, tz, tw + 0.22, 0.85, tw + 0.22, 0x334155); // steep blue-slate cone
        b.box(tx, 5.45 + th, tz, tw * 0.6, 1.0, tw * 0.6, 0x1e293b);
        b.box(tx, 6.45 + th, tz, 0.3, 0.85, 0.3, 0x0f172a);
      }
      // Dense Rhineland pine & beech trees ringing the crag
      for (const [fx, fz] of [[-5.0, -3.4], [-4.8, 3.2], [4.8, -3.2], [5.0, 2.4], [4.4, 0.0]]) {
        b.box(fx, 0.6, fz, 0.45, 1.4, 0.45, 0x78350f);
        b.box(fx, 2.0, fz, 1.8, 2.0, 1.8, 0x15803d);
        b.box(fx, 4.0, fz, 1.2, 1.3, 1.2, 0x16a34a);
      }
      return true;
    }

    case 'de2zugspitze': {
      // Emerald Eibsee alpine lake at the foot of the Wetterstein Alps
      b.box(0, 0, 2.8, 13.0, 0.55, 5.6, 0x0d9488);
      b.box(-1.4, 0.55, 3.0, 8.6, 0.16, 4.2, 0x2dd4bf, { opacity: 0.72 });
      b.box(0, 0, -1.6, 13.0, 0.8, 7.6, 0x15803d);
      // Towering jagged 2,962 m ZUGSPITZE glaciated limestone massif!
      b.box(0.4, 0.8, -1.8, 10.6, 2.2, 6.6, 0x64748b);
      b.box(0.6, 3.0, -2.0, 8.4, 2.3, 5.2, 0x94a3b8);
      b.box(0.8, 5.3, -2.1, 6.0, 2.2, 3.8, 0xe2e8f0); // snowfield glacier
      b.box(1.0, 7.5, -2.2, 3.6, 1.9, 2.6, 0xf8fafc); // sharp eastern summit peak
      // Panoramic summit observatory terrace & glass station
      b.box(-0.7, 7.4, -1.4, 2.4, 1.15, 1.8, 0x334155);
      b.box(-0.7, 7.7, -0.46, 2.0, 0.55, 0.14, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
      // Gleaming GOLDEN SUMMIT CROSS (Gipfelkreuz) crowning 2,962 m!
      b.box(1.4, 9.4, -2.2, 0.28, 1.9, 0.28, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      b.box(1.4, 10.55, -2.2, 1.25, 0.26, 0.26, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      // Record-breaking Zugspitze Cable Car soaring up from Eibsee on a steel cable!
      b.box(-4.6, 0.8, 2.6, 1.2, 1.4, 1.2, 0x475569); // Eibsee valley station
      b.box(-3.6, 0.8, 1.2, 0.35, 4.4, 0.35, 0xcbd5e1); // world's tallest 127 m steel pylon
      b.box(-2.4, 5.4, 0.1, 1.15, 0.75, 0.75, 0xef4444); // red-and-glass panoramic cable car cabin!
      b.box(-2.4, 5.6, 0.49, 0.9, 0.4, 0.1, 0xbae6fd);
      // Floating alpine clouds below the ridge
      b.box(4.2, 4.4, 0.6, 3.2, 0.85, 2.0, 0xf8fafc, { opacity: 0.72 });
      return true;
    }

    case 'de2bastei': {
      // Deep Elbe River canyon & misty Saxon Switzerland pine floor
      b.box(0, 0, 0, 13.0, 0.6, 11.2, 0x14532d);
      b.box(0, 0.55, 4.2, 12.6, 0.22, 2.2, 0x0369a1); // sweeping bend of River Elbe
      // Dramatic vertical sculpted Elbe-sandstone rock pillars & needles!
      b.box(-4.8, 0.6, -1.0, 2.6, 6.2, 3.8, 0x9c8b75);
      b.box(-4.8, 6.8, -1.0, 2.2, 0.65, 3.2, 0x166534); // pine-tufted rock cap
      b.box(-1.6, 0.6, -1.4, 1.7, 5.4, 2.0, 0x8a7965);
      b.box(1.5, 0.6, -0.6, 1.65, 5.2, 1.9, 0x9c8b75);
      b.box(4.6, 0.6, 0.2, 2.6, 6.0, 3.6, 0x8a7965);
      b.box(4.6, 6.6, 0.2, 2.3, 0.6, 3.2, 0x166534);
      // Detached foreground rock needle spire (Mönch / Wartturm silhouette)
      b.box(-2.6, 0.6, 2.2, 1.4, 4.8, 1.4, 0xa89780);
      b.box(-2.6, 5.4, 2.2, 0.95, 1.7, 0.95, 0xb8a892);
      // Iconic seven-arch BASTEI SANDSTONE BRIDGE weaving gracefully between the rock pillars!
      b.box(0, 5.2, -0.6, 9.6, 0.85, 1.45, 0xc9b79c);
      b.box(0, 6.05, 0.08, 9.6, 0.42, 0.22, 0xd9cbb4); // stone parapet
      b.box(0, 6.05, -1.28, 9.6, 0.42, 0.22, 0xd9cbb4);
      // Sculpted sandstone arch piers dropping between cliff needles
      for (const px of [-3.2, -0.1, 3.0]) {
        b.box(px, 2.4, -0.6, 0.72, 2.9, 1.35, 0xb5a48a);
      }
      // Saxon canyon mist drifting halfway up the sandstone pillars
      b.box(0, 2.6, 1.0, 10.6, 0.75, 2.2, 0xf8fafc, { opacity: 0.46 });
      return true;
    }

    case 'de2heidelberg': {
      // Sparkling Neckar River in front & wooded Königstuhl green hillside behind
      b.box(0, 0, 3.0, 13.0, 0.55, 5.4, 0x0284c7);
      b.box(0, 0.55, 3.2, 12.2, 0.14, 4.6, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0, -2.0, 13.0, 1.2, 6.4, 0x15803d);
      b.box(-0.6, 1.2, -3.0, 11.4, 2.4, 4.6, 0x166534); // castle hillside
      // Famous Alte Brücke (Old Bridge) in warm red sandstone spanning the Neckar!
      for (const px of [-4.6, -2.2, 0.2, 2.6, 5.0]) {
        b.box(px, 0.55, 3.0, 0.8, 1.6, 1.4, 0xb45309);
      }
      b.box(0.2, 1.9, 3.0, 10.8, 0.55, 1.5, 0xc2410c);
      // Iconic TWIN WHITE HELMET-DOMED GATE TOWERS (Brückentor) guarding the Old Bridge!
      for (const gx of [-1.4, 0.2]) {
        b.box(gx, 1.2, 1.4, 1.1, 3.2, 1.1, 0xf8fafc);
        b.box(gx, 4.4, 1.4, 1.2, 0.65, 1.2, 0x334155);
        b.box(gx, 5.05, 1.4, 0.65, 0.9, 0.65, 0x1e293b);
      }
      b.box(-0.6, 2.8, 1.4, 1.2, 1.3, 0.9, 0xf8fafc); // bridge gate arch connector
      // Old Town terracotta rooftops nestled along the river bank
      b.box(-4.2, 1.2, 0.4, 2.6, 1.2, 1.8, 0xfef3c7);
      b.box(-4.2, 2.4, 0.4, 2.8, 0.65, 2.0, 0xdc2626);
      b.box(3.8, 1.2, 0.4, 3.0, 1.2, 1.8, 0xfde68a);
      b.box(3.8, 2.4, 0.4, 3.2, 0.65, 2.0, 0xc2410c);
      // ROMANTIC RED-SANDSTONE HEIDELBERG CASTLE crowning the hill above!
      b.box(-0.6, 3.6, -2.6, 7.6, 3.1, 3.4, 0xb91c1c); // Friedrichsbau & Ottheinrichsbau rose-red stone
      b.box(-0.6, 3.6, -0.85, 7.2, 0.7, 0.7, 0x991b1b); // Altane castle terrace
      // Ornate Renaissance stepped gables & shattered cylindrical Powder Tower (Pulverturm)
      b.box(-2.4, 6.7, -2.5, 2.0, 1.15, 2.4, 0xdc2626);
      b.box(1.2, 6.7, -2.5, 2.0, 1.15, 2.4, 0xdc2626);
      b.box(3.6, 3.6, -2.4, 1.85, 4.1, 1.85, 0x991b1b); // massive round corner tower
      b.box(3.6, 7.7, -2.4, 1.4, 0.9, 1.4, 0x334155);
      // Warm glowing castle windows
      for (const wx of [-3.0, -1.6, 0.0, 1.4]) {
        b.box(wx, 4.6, -0.86, 0.48, 0.85, 0.14, 0xfde047, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      }
      return true;
    }

    case 'de2marienplatz': {
      // Bustling cobblestone Marienplatz plaza & golden Mariensäule column in front
      b.box(0, 0, 0, 13.0, 0.6, 11.4, 0x9ca3af);
      b.box(0, 0.6, 3.8, 1.5, 0.65, 1.5, 0xd6d3d1); // Mariensäule base
      b.box(0, 1.25, 3.8, 0.36, 2.2, 0.36, 0xe7dcc3);
      b.box(0, 3.45, 3.8, 0.45, 0.65, 0.45, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 }); // golden Mary statue
      // Monumental 100 m Neo-Gothic NEUES RATHAUS limestone facade across the rear
      b.box(0, 0.6, -1.6, 11.4, 4.4, 3.6, 0xd6cfc2);
      b.box(0, 5.0, -1.6, 11.0, 1.15, 3.2, 0x9a3412); // steep Bavarian pitched roof
      // Ground-floor pointed Gothic arcades & upper mullioned window bays
      for (let gx = -4.8; gx <= 4.8; gx += 1.2) {
        b.box(gx, 0.6, 0.22, 0.72, 1.4, 0.25, 0x1e293b);
        b.box(gx, 2.8, 0.22, 0.55, 1.2, 0.2, 0x334155);
      }
      // Ornate Neo-Gothic roof dormers & gables left & right
      for (const dx of [-3.8, 3.8]) {
        b.box(dx, 5.0, 0.0, 2.0, 1.8, 0.65, 0xe7e0d3);
        b.box(dx, 6.8, 0.0, 1.0, 1.1, 0.5, 0xd6cfc2);
      }
      // SOARING 85 m RATHAUS-GLOCKENSPIEL CLOCK TOWER right at center!
      b.box(0, 0.6, -0.4, 2.6, 7.6, 2.6, 0xe2dbce);
      // Illuminated colorful Glockenspiel dancing-figure stage balconies!
      b.box(0, 4.8, 0.94, 1.7, 0.95, 0.28, 0x1e293b);
      b.box(-0.4, 4.95, 1.05, 0.32, 0.55, 0.2, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.5 });
      b.box(0.4, 4.95, 1.05, 0.32, 0.55, 0.2, 0x3b82f6, { emissive: 0x2563eb, emissiveIntensity: 0.5 });
      b.box(0, 6.3, 0.95, 1.1, 1.1, 0.2, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.5 }); // golden tower clock
      // Verdigris copper Neo-Gothic spire & golden Münchner Kindl finial
      b.box(0, 8.2, -0.4, 2.8, 0.75, 2.8, 0x0f766e);
      b.box(0, 8.95, -0.4, 1.8, 1.4, 1.8, 0x14b8a6);
      b.box(0, 10.35, -0.4, 0.9, 1.3, 0.9, 0x0d9488);
      b.box(0, 11.65, -0.4, 0.35, 0.85, 0.35, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.6 });
      return true;
    }

    case 'de2rakotz': {
      // Mirror-still dark woodland lake of Kromlau Rhododendron Park
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0f172a);
      b.box(0, 0.55, 0, 11.6, 0.16, 9.8, 0x1e3a5f, { opacity: 0.8 });
      // Lush wooded banks left & right bursting with crimson-pink Saxon rhododendrons!
      b.box(-5.0, 0.55, -0.4, 3.0, 1.5, 9.4, 0x14532d);
      b.box(5.0, 0.55, -0.4, 3.0, 1.5, 9.4, 0x14532d);
      for (const [rx, rz, rcol] of [[-4.8, 2.4, 0xec4899], [-4.6, -2.6, 0xf43f5e], [4.8, 2.2, 0xa855f7], [4.7, -2.4, 0xec4899]]) {
        b.box(rx, 2.05, rz, 1.5, 1.1, 1.5, rcol);
      }
      // Sculpted jagged volcanic basalt crystal spires framing both bridge abutments
      b.box(-4.0, 0.55, 0, 1.6, 3.6, 1.6, 0x475569);
      b.box(-4.2, 4.15, 0, 0.9, 2.0, 0.9, 0x64748b);
      b.box(4.0, 0.55, 0, 1.6, 3.6, 1.6, 0x475569);
      b.box(4.2, 4.15, 0, 0.9, 2.0, 0.9, 0x64748b);
      // THE RAKOTZBRÜCKE — ultra-slender semicircular stone arch forming a magical circle!
      const archSegs: [number, number][] = [
        [-3.4, 1.4], [-2.9, 2.45], [-2.2, 3.4], [-1.3, 4.05], [0, 4.35],
        [1.3, 4.05], [2.2, 3.4], [2.9, 2.45], [3.4, 1.4],
      ];
      for (const [ax, ay] of archSegs) {
        b.box(ax, ay, 0, 1.05, 0.65, 1.15, 0x94a3b8);
      }
      // Subtle translucent mirror-circle reflection cue right on the calm glassy lake surface!
      b.box(0, 0.72, 1.9, 6.2, 0.08, 0.45, 0x94a3b8, { opacity: 0.42 });
      b.box(-2.8, 0.72, 1.0, 0.6, 0.08, 1.8, 0x94a3b8, { opacity: 0.42 });
      b.box(2.8, 0.72, 1.0, 0.6, 0.08, 1.8, 0x94a3b8, { opacity: 0.42 });
      // Autumn golden-orange & green park trees framing the background
      for (const [tx, tz, tcol] of [[-4.8, -4.0, 0xd97706], [4.8, -4.0, 0xea580c], [-5.2, 0.2, 0x16a34a], [5.2, 0.2, 0x15803d]]) {
        b.box(tx, 2.0, tz, 0.42, 1.6, 0.42, 0x78350f);
        b.box(tx, 3.6, tz, 1.9, 2.1, 1.9, tcol);
      }
      return true;
    }

    case 'de2schwerin': {
      // Shimmering blue Lake Schwerin surrounding the palace island
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.55, 0, 12.2, 0.14, 10.8, 0x38bdf8, { opacity: 0.72 });
      // Stone island embankment & manicured Baroque lake garden parterre
      b.box(0, 0.55, -0.4, 8.8, 0.85, 8.2, 0xd6cfc2);
      b.box(0, 1.4, -0.4, 8.2, 0.25, 7.6, 0x16a34a);
      // Stone causeway bridge connecting the island to shore in front
      b.box(0, 0.55, 4.4, 1.8, 0.85, 2.4, 0xe7dcc3);
      // Five-wing buttercream-yellow Neo-Renaissance SCHWERIN PALACE ("Neuschwanstein of the North")
      b.box(0, 1.65, -0.6, 6.4, 3.0, 5.4, 0xfde68a);
      b.box(0, 4.65, -0.6, 6.6, 0.65, 5.6, 0x334155); // slate mansard roofs
      // Central gilded cupola dome & tall Neo-Renaissance lantern!
      b.box(0, 5.3, -0.6, 2.5, 1.6, 2.5, 0xfef3c7);
      b.box(0, 6.9, -0.6, 2.1, 1.15, 2.1, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.45 }); // gleaming gold dome
      b.box(0, 8.05, -0.6, 0.9, 1.25, 0.9, 0xeab308);
      b.box(0, 9.3, -0.6, 0.3, 1.0, 0.3, 0xfef08a);
      // Playful cluster of corner & facade fairy-tale turrets with slate-and-gold spires
      for (const [tx, tz] of [[-3.1, 1.9], [3.1, 1.9], [-3.1, -3.1], [3.1, -3.1], [0, 2.15]]) {
        b.box(tx, 1.65, tz, 1.25, 4.2, 1.25, 0xfef3c7);
        b.box(tx, 5.85, tz, 1.35, 0.85, 1.35, 0x1e293b);
        b.box(tx, 6.7, tz, 0.72, 1.05, 0.72, 0x0f766e);
        b.box(tx, 7.75, tz, 0.25, 0.65, 0.25, 0xfacc15);
      }
      return true;
    }

    case 'de2rugen': {
      // Teal-blue Baltic Sea lapping Rügen Island's flint-pebble shore
      b.box(0, 0, 2.4, 13.0, 0.55, 6.8, 0x0e7490);
      b.box(0, 0.55, 2.6, 12.2, 0.16, 5.8, 0x22d3ee, { opacity: 0.72 });
      b.box(0, 0.55, -0.2, 12.4, 0.3, 1.8, 0xd6d3d1); // flint beach
      // Dramatic 118 m KÖNIGSSTUHL WHITE CHALK PROMONTORY jutting straight out!
      b.box(-1.6, 0.55, -2.4, 8.6, 5.8, 5.0, 0xf8fafc); // main Jasmund chalk wall
      b.box(2.2, 0.55, -0.6, 3.6, 6.8, 3.8, 0xffffff); // iconic forward-jutting King's Chair buttress!
      b.box(2.2, 3.0, 1.35, 3.62, 0.18, 0.12, 0x94a3b8); // dark flint seam
      b.box(2.2, 5.1, 1.35, 3.62, 0.18, 0.12, 0x94a3b8);
      // Flanking secondary white chalk pinnacles (Wissower Klinken echo)
      b.box(-4.6, 0.55, -0.5, 2.2, 4.9, 2.6, 0xf1f5f9);
      b.box(-4.6, 5.45, -0.5, 2.0, 0.6, 2.4, 0x16a34a);
      // UNESCO Primeval Ancient Beech Forest crowning the chalk cliffs in rich emerald!
      b.box(-1.6, 6.35, -2.5, 8.8, 0.75, 5.2, 0x166534);
      for (const [bx, bz] of [[-4.2, -3.2], [-2.0, -3.4], [0.2, -3.2], [-3.2, -1.4], [-0.8, -1.6]]) {
        b.box(bx, 7.1, bz, 0.4, 1.1, 0.4, 0x78350f);
        b.box(bx, 8.0, bz, 1.9, 1.5, 1.9, 0x15803d);
      }
      // Sleek 2023 floating elliptical Königsweg Skywalk cantilevered over the crest!
      b.box(2.2, 7.35, -0.2, 2.8, 0.25, 2.8, 0x475569);
      b.box(2.2, 7.6, -0.2, 3.1, 0.22, 3.1, 0xe2e8f0, { opacity: 0.85 });
      b.box(1.5, 7.35, -1.6, 0.28, 2.4, 0.28, 0xcbd5e1); // suspension mast
      return true;
    }

    case 'de2nuremberg': {
      // Steep Franconian sandstone crag & outer city bastion walls
      b.box(0, 0, 0, 13.0, 0.7, 11.4, 0x78716c);
      b.box(0, 0.7, -0.4, 11.2, 1.9, 8.6, 0xa89275); // massive sandstone cliff bastions
      b.box(0, 2.6, -0.6, 9.8, 1.2, 7.2, 0xc4ab89); // upper castle plateau
      // Fortified outer curtain wall & sloped ramp entrance
      b.box(0, 2.6, 3.1, 9.4, 1.4, 0.65, 0xd6c29f);
      b.box(-2.8, 1.5, 3.8, 2.6, 1.1, 1.6, 0xb89f7d); // approach ramp
      // Iconic cylindrical SINWELL WATCHTOWER rising powerfully at left-center!
      b.box(-2.6, 3.8, 0.4, 2.1, 4.4, 2.1, 0xc9b38f);
      b.box(-2.6, 8.2, 0.4, 2.35, 0.75, 2.35, 0xb91c1c); // overhanging crimson watch room & conical roof
      b.box(-2.6, 8.95, 0.4, 1.5, 1.15, 1.5, 0x991b1b);
      b.box(-2.6, 10.1, 0.4, 0.6, 0.95, 0.6, 0x7f1d1d);
      // Imperial Palas Hall & Double Chapel with steep crimson Bavarian tile roofs!
      b.box(1.8, 3.8, -1.2, 4.8, 3.1, 3.2, 0xe7d5b5);
      b.box(1.8, 6.9, -1.2, 5.1, 1.1, 3.5, 0xc2410c);
      b.box(1.8, 8.0, -1.2, 4.4, 0.9, 2.1, 0x9a3412);
      // Heathen Tower (Heidenturm) & pentagonal Luginsland tower framing the skyline
      b.box(4.4, 3.8, 1.0, 1.5, 4.0, 1.5, 0xd6be96);
      b.box(4.4, 7.8, 1.0, 1.7, 1.1, 1.7, 0xb91c1c);
      b.box(-0.2, 3.8, -2.4, 1.55, 3.6, 1.55, 0xe2cca2);
      b.box(-0.2, 7.4, -2.4, 1.75, 1.0, 1.75, 0xc2410c);
      // Warm sandstone window slits & green courtyard linden tree
      b.box(-0.4, 3.8, 1.3, 0.35, 1.0, 0.35, 0x78350f);
      b.box(-0.4, 4.8, 1.3, 1.3, 1.1, 1.3, 0x16a34a);
      return true;
    }

    case 'de2sanssouci': {
      // Grand Baroque Sanssouci Park parterre & Great Fountain basin in front
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a);
      b.box(0, 0.6, 4.2, 3.6, 0.35, 2.6, 0xe5d3b3); // fountain stone rim
      b.box(0, 0.72, 4.2, 2.9, 0.28, 2.0, 0x38bdf8, { opacity: 0.82 });
      b.box(0, 1.0, 4.2, 0.32, 1.85, 0.32, 0xe0f2fe, { opacity: 0.9 }); // soaring water jet
      // SIX STEPPED GREEN VINEYARD TERRACES climbing symmetrically up to the palace!
      for (let t = 0; t < 5; t++) {
        const ty = 0.6 + t * 0.65;
        const tz = 1.9 - t * 0.95;
        const tw = 11.2 - t * 0.55;
        b.box(0, ty, tz, tw, 0.65, 1.2, 0x22c55e); // green vineyard slope
        b.box(0, ty, tz + 0.62, tw, 0.55, 0.16, 0x15803d); // vine trellis wall
        b.box(0, ty, tz + 0.66, 1.4, 0.65, 0.25, 0xf3e8d2); // grand central ceremonial staircase
      }
      // SUN-YELLOW ROCOCO SANSSOUCI PALACE crowning the top vineyard terrace!
      b.box(0, 3.85, -3.1, 9.6, 2.1, 2.5, 0xfacc15); // warm Frederician ochre-yellow facade
      b.box(0, 5.95, -3.1, 9.8, 0.4, 2.7, 0xfef3c7); // sculpted balustrade cornice
      // Sculpted sandstone Atlantes pilasters along the sunlit front
      for (const ax of [-4.0, -2.6, -1.2, 1.2, 2.6, 4.0]) {
        b.box(ax, 3.85, -1.8, 0.34, 2.1, 0.24, 0xfef3c7);
      }
      // Iconic central oval Marble Hall crowned by a verdigris copper Rococo dome!
      b.box(0, 3.85, -2.85, 2.8, 2.5, 2.9, 0xfde047);
      b.box(0, 6.35, -2.85, 2.5, 1.15, 2.4, 0x0d9488); // verdigris green dome
      b.box(0, 7.5, -2.85, 1.4, 0.75, 1.4, 0x14b8a6);
      b.box(0, 8.25, -2.85, 0.35, 0.65, 0.35, 0xfacc15);
      // Flanking conical cypress accents along the garden parterre
      for (const cx of [-4.6, -2.8, 2.8, 4.6]) {
        b.box(cx, 0.6, 4.2, 0.55, 1.65, 0.55, 0x14532d);
      }
      return true;
    }

    case 'de2bamberg': {
      // Rushing Regnitz River flowing right under and around Bamberg's artificial island!
      b.box(0, 0, 0, 13.0, 0.55, 11.4, 0x0284c7);
      b.box(0, 0.55, 0, 12.2, 0.16, 10.4, 0x38bdf8, { opacity: 0.75 });
      b.box(-2.4, 0.65, 2.6, 1.8, 0.16, 3.4, 0xe0f2fe, { opacity: 0.85 }); // river rapids whitewater
      // Artificial stone island pier built on oak pilings midstream
      b.box(0, 0.55, 0, 6.6, 1.45, 3.4, 0x9ca3af);
      // Twin medieval arched stone bridges (Upper & Lower Bridges) linking both riverbanks!
      b.box(-4.6, 0.55, 0, 3.4, 1.4, 1.8, 0xc7b38b);
      b.box(4.6, 0.55, 0, 3.4, 1.4, 1.8, 0xc7b38b);
      b.box(-4.6, 1.95, 0.82, 3.4, 0.35, 0.2, 0xd6c7a1);
      b.box(4.6, 1.95, 0.82, 3.4, 0.35, 0.2, 0xd6c7a1);
      // ALTES RATHAUS — vibrant frescoed Baroque main hall & central vaulted bridge tower!
      b.box(-0.7, 2.0, 0, 4.2, 3.1, 2.7, 0xfef3c7);
      // Trompe-l'œil colorful Baroque fresco bands along the riverside facade
      b.box(-0.7, 2.8, 1.38, 3.6, 1.35, 0.14, 0xf59e0b);
      b.box(-0.7, 3.2, 1.42, 2.4, 0.7, 0.14, 0xe11d48);
      b.box(-0.7, 5.1, 0, 4.5, 1.3, 3.0, 0xb91c1c); // steep red Rococo mansard roof
      // Tall central vaulted gate tower with onion-like Baroque copper-and-slate spire
      b.box(0.8, 2.0, 0, 1.9, 5.0, 2.2, 0xfde68a);
      b.box(0.8, 2.0, 1.12, 0.95, 1.5, 0.2, 0x1e293b); // vaulted bridge passage
      b.box(0.8, 7.0, 0, 2.0, 0.9, 2.0, 0x334155);
      b.box(0.8, 7.9, 0, 1.15, 1.25, 1.15, 0x0f766e);
      b.box(0.8, 9.15, 0, 0.32, 0.9, 0.32, 0xfacc15);
      // Charming cantilevered HALF-TIMBERED ROTTMEISTER HOUSE jutting straight over the river!
      b.box(2.85, 2.35, 0.2, 2.1, 2.4, 2.1, 0xf8fafc);
      b.box(2.85, 3.1, 1.28, 2.15, 0.2, 0.12, 0x78350f); // dark Fachwerk beams
      b.box(2.85, 4.75, 0.2, 2.35, 1.0, 2.35, 0xc2410c);
      b.box(2.85, 1.75, 0.2, 1.6, 0.6, 1.6, 0x451a03); // wooden support corbels over water
      return true;
    }

    case 'de2hohenzollern': {
      // Swirling sea of Swabian morning clouds blanketing the valley floor!
      b.box(0, 0, 0, 13.0, 0.75, 11.6, 0xe2e8f0, { opacity: 0.82 });
      b.box(-3.2, 0.75, 2.4, 5.2, 0.75, 4.4, 0xf8fafc, { opacity: 0.75 });
      b.box(3.4, 0.75, -2.0, 5.4, 0.75, 4.8, 0xf8fafc, { opacity: 0.75 });
      b.box(2.8, 0.75, 3.2, 4.4, 0.65, 3.4, 0xf1f5f9, { opacity: 0.72 });
      // Isolated 855 m wooded Mount Hohenzollern cone poking straight through the cloud sea!
      b.box(0, 0.6, 0, 8.8, 1.9, 8.0, 0x14532d);
      b.box(0, 2.5, 0, 7.2, 1.5, 6.4, 0x166534);
      // Star-bastion fortress ramparts & spiraling stone approach walls
      b.box(0, 4.0, 0, 6.4, 1.6, 5.6, 0xc7beae);
      b.box(0, 5.6, 2.75, 6.6, 0.35, 0.3, 0xd6cfc2);
      // BURG HOHENZOLLERN — Prussian Neo-Gothic cloudtop crown bristling with blue-slate spires!
      b.box(0, 5.6, -0.3, 4.8, 2.3, 4.0, 0xe7e0d3);
      b.box(0, 7.9, -0.3, 4.4, 0.75, 3.6, 0x334155);
      // Bristling forest of Neo-Gothic blue-slate royal towers & turrets
      const spires: [number, number, number, number][] = [
        [-2.4, 1.6, 1.3, 3.5],
        [2.4, 1.6, 1.3, 3.5],
        [-2.3, -2.1, 1.4, 4.1],
        [2.3, -2.1, 1.4, 4.2],
        [0.0, -0.4, 1.6, 5.1], // soaring central royal keep spire
        [0.0, 2.0, 1.15, 2.9], // Eagle Gate tower
      ];
      for (const [sx, sz, sw, sh] of spires) {
        b.box(sx, 5.6, sz, sw, sh, sw, 0xefe8dc);
        b.box(sx, 5.6 + sh, sz, sw + 0.2, 0.75, sw + 0.2, 0x1e3a8a); // Prussian blue-slate roof
        b.box(sx, 6.35 + sh, sz, sw * 0.55, 1.05, sw * 0.55, 0x1e293b);
        b.box(sx, 7.4 + sh, sz, 0.24, 0.75, 0.24, 0xfacc15); // gilded finial
      }
      // Subtle cloud wisps curling right around the mountain shoulder
      b.box(-4.2, 2.5, -1.6, 3.0, 0.7, 2.6, 0xf8fafc, { opacity: 0.62 });
      b.box(4.2, 2.7, 1.4, 2.8, 0.65, 2.4, 0xf8fafc, { opacity: 0.62 });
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
