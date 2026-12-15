import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 4 — New Zealand (+10), Colombia (+11) & Chile (+12) = 33 models
export function buildDeepStep4NzSaVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇳🇿 NEW ZEALAND (+10)
    // ==========================================
    case 'nz4laketekapochurch': {
      // Electric milky-turquoise glacial Lake Tekapo & stony moraine shoreline
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.25 });
      b.box(0, 0.55, 1.8, 12.6, 0.55, 7.6, 0xa8a29e); // cobblestone lakefront peninsula
      b.box(0, 1.1, 2.0, 11.8, 0.3, 6.8, 0x65a30d); // Mackenzie tussock grass terrace
      // Snow-capped Southern Alps rising behind Lake Tekapo
      b.box(-3.8, 0.55, -4.4, 5.4, 3.2, 2.6, 0x475569);
      b.box(-3.8, 3.75, -4.4, 3.2, 1.6, 1.8, 0xf8fafc);
      b.box(3.0, 0.55, -4.5, 6.2, 3.8, 2.4, 0x334155);
      b.box(3.0, 4.35, -4.5, 3.6, 1.9, 1.6, 0xffffff);
      // Iconic fieldstone Church of the Good Shepherd (1935)
      b.box(-0.6, 1.4, 1.2, 4.4, 2.4, 3.0, 0x78716c); // mottled grey-brown Mackenzie boulder walls
      b.box(-0.6, 1.7, 1.2, 4.5, 0.45, 3.08, 0x94a3b8); // fieldstone banding texture
      // Steep pitched slate gable roof
      for (let i = 0; i < 6; i++) {
        b.box(-0.6, 3.8 + i * 0.36, 1.2, 4.7, 0.36, 3.3 - i * 0.52, i % 2 === 0 ? 0x334155 : 0x1e293b);
      }
      // Small side entrance porch & white stone cross atop gable
      b.box(1.9, 1.4, 1.9, 1.3, 1.8, 1.4, 0x78716c);
      b.box(1.9, 3.2, 1.9, 1.5, 0.4, 1.6, 0x1e293b);
      b.box(-2.82, 2.0, 1.2, 0.14, 1.3, 1.1, 0xbae6fd, { emissive: 0x7dd3fc, emissiveIntensity: 0.4 }); // famous clear altar window
      b.box(-2.7, 5.95, 1.2, 0.18, 0.95, 0.18, 0xf8fafc);
      b.box(-2.7, 6.45, 1.2, 0.18, 0.18, 0.7, 0xf8fafc);
      // Famous blooming Russell lupins in vibrant purple, magenta, pink & lavender!
      const lupinColors = [0xa855f7, 0xec4899, 0x8b5cf6, 0xd946ef, 0xf472b6, 0x7c3aed];
      const lupinSpots: [number, number][] = [
        [-4.8, 3.6], [-4.0, 4.3], [-3.2, 3.8], [-2.2, 4.5], [-1.2, 4.2],
        [0.4, 4.4], [1.6, 4.2], [2.8, 3.9], [3.8, 4.3], [4.7, 3.5],
        [-4.5, 0.8], [3.6, 1.2], [4.6, 2.0], [5.0, 0.6],
      ];
      lupinSpots.forEach(([lx, lz], idx) => {
        b.box(lx, 1.4, lz, 0.35, 0.35, 0.35, 0x15803d);
        b.box(lx, 1.75, lz, 0.42, 0.95 + (idx % 3) * 0.25, 0.42, lupinColors[idx % lupinColors.length]);
      });
      // Golden Mackenzie sheepdog statue silhouette nearby
      b.box(4.2, 1.4, 3.0, 0.75, 0.55, 0.75, 0x57534e);
      b.box(4.2, 1.95, 3.0, 0.55, 0.65, 0.35, 0x92400e);
      return true;
    }

    case 'nz4lakewanakatree': {
      // Glassy mirror-still alpine Lake Wanaka reflecting sky and snow peaks
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0ea5e9);
      b.box(0, 0.52, 0.4, 12.2, 0.08, 9.8, 0x38bdf8, { opacity: 0.75 });
      // Subtle pebble shingle foreground shore of Roys Bay
      b.box(0, 0.55, 5.1, 13.0, 0.45, 1.6, 0x94a3b8);
      // Towering snow-capped Mount Aspiring & Southern Alps across the lake
      b.box(-4.2, 0.55, -4.3, 4.6, 3.1, 2.8, 0x475569);
      b.box(-4.2, 3.65, -4.3, 2.6, 1.8, 1.7, 0xf8fafc);
      b.box(0.4, 0.55, -4.5, 5.2, 4.2, 2.6, 0x334155);
      b.box(0.4, 4.75, -4.5, 3.0, 2.3, 1.6, 0xffffff);
      b.box(4.6, 0.55, -4.2, 4.0, 2.9, 2.6, 0x475569);
      b.box(4.6, 3.45, -4.2, 2.2, 1.5, 1.6, 0xf1f5f9);
      // Soft reflected snow silhouette on the glassy water
      b.box(0.4, 0.56, -1.6, 3.4, 0.08, 1.8, 0xe0f2fe, { opacity: 0.45 });
      // THE iconic submerged lone crack willow ("That Wanaka Tree")!
      // Submerged base & rippling concentric water ring
      b.box(-0.2, 0.56, 1.8, 2.2, 0.1, 2.2, 0xe0f2fe, { opacity: 0.65 });
      // Gracefully curved leaning willow trunk emerging from the water
      b.box(-0.4, 0.55, 1.8, 0.52, 1.2, 0.52, 0x78350f);
      b.box(-0.1, 1.65, 1.8, 0.46, 1.1, 0.46, 0x713f12);
      b.box(0.35, 2.55, 1.8, 0.42, 0.9, 0.42, 0x78350f);
      // Sweeping secondary branches arching right & left
      b.box(-0.9, 2.3, 1.7, 1.1, 0.32, 0.32, 0x78350f);
      b.box(1.1, 2.9, 1.9, 1.2, 0.3, 0.3, 0x78350f);
      // Luminous golden-green weeping willow foliage canopy
      b.box(0.2, 3.25, 1.8, 2.8, 1.35, 2.2, 0x65a30d);
      b.box(-0.9, 2.85, 1.7, 1.8, 1.1, 1.6, 0x84cc16);
      b.box(1.3, 3.0, 1.9, 1.7, 1.15, 1.6, 0xa3e635);
      b.box(0.3, 4.5, 1.8, 1.7, 0.75, 1.4, 0xbef264);
      // Iconic low drooping willow branch dipping right toward the lake surface
      b.box(1.9, 1.8, 2.0, 0.55, 1.3, 0.55, 0x84cc16);
      // Golden autumn leaf highlights
      b.box(-0.4, 3.85, 2.6, 0.9, 0.55, 0.6, 0xfacc15);
      b.box(1.1, 3.6, 1.1, 0.85, 0.5, 0.65, 0xeab308);
      return true;
    }

    case 'nz4tongariroemeraldlakes': {
      // Dark black-charcoal volcanic basalt caldera floor of Tongariro
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x292524);
      b.box(0, 0.7, 0.4, 12.2, 0.4, 10.6, 0x44403c);
      // Dramatic oxidized rust-red Red Crater ridge towering behind the lakes!
      b.box(-2.6, 1.1, -3.6, 7.6, 2.2, 4.0, 0x7f1d1d);
      b.box(-2.8, 3.3, -3.8, 5.6, 1.8, 3.0, 0x991b1b);
      b.box(-3.0, 5.1, -4.0, 3.4, 1.3, 2.0, 0xb91c1c);
      b.box(3.4, 1.1, -3.8, 5.2, 2.6, 3.6, 0x3f3f46);
      b.box(3.6, 3.7, -4.0, 3.2, 1.4, 2.2, 0x52525b);
      // Three luminous glowing Emerald Crater Lakes (Ngarotopounamu)!
      // Lake 1 (largest central-left jade lagoon)
      b.box(-2.2, 0.98, 2.2, 4.2, 0.22, 3.4, 0x10b981, { emissive: 0x34d399, emissiveIntensity: 0.6 });
      b.box(-2.2, 1.12, 2.2, 3.2, 0.12, 2.4, 0x2dd4bf, { emissive: 0x5eead4, emissiveIntensity: 0.5 });
      // Lake 2 (vibrant cyan-emerald crater pool on right)
      b.box(2.8, 0.98, 1.4, 3.4, 0.22, 2.8, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.6 });
      b.box(2.8, 1.12, 1.4, 2.4, 0.12, 1.8, 0x34d399, { emissive: 0x6ee7b7, emissiveIntensity: 0.5 });
      // Lake 3 (smaller bright chartreuse-jade pool in front-right)
      b.box(1.4, 0.98, 4.1, 2.4, 0.22, 1.9, 0x14b8a6, { emissive: 0x2dd4bf, emissiveIntensity: 0.55 });
      // Raised mineral-crusted yellow sulfur rims & smoking fumarole vents!
      const vents: [number, number][] = [[-4.4, 0.6], [0.4, 0.1], [4.6, -0.4], [-0.4, 3.8]];
      for (const [vx, vz] of vents) {
        b.box(vx, 1.1, vz, 1.0, 0.45, 1.0, 0xeab308); // bright sulfur mineral crust
        b.box(vx, 1.55, vz, 0.55, 1.3, 0.55, 0xf8fafc, { opacity: 0.72 }); // geothermal steam plume
        b.box(vx + 0.15, 2.85, vz, 0.85, 0.95, 0.85, 0xe2e8f0, { opacity: 0.52 });
      }
      // Steep volcanic scree footpath descending from Red Crater ridge
      for (let s = 0; s < 5; s++) {
        b.box(-0.2 + s * 0.25, 1.15 + s * 0.45, -0.2 - s * 0.65, 0.9, 0.25, 0.75, 0xa8a29e);
      }
      return true;
    }

    case 'nz4bayofislandsholeinrock': {
      // Deep subtropical cobalt-teal Pacific swells around Cape Brett
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1);
      b.box(0, 0.58, 0, 11.4, 0.14, 9.6, 0x0284c7);
      // White foaming ocean surf crashing around the base of Piercy Island
      b.box(0, 0.62, 0, 8.8, 0.18, 6.2, 0xe0f2fe, { opacity: 0.78 });
      // Towering sheer dark-basalt Piercy Island (Motukōkako) with giant central sea tunnel!
      // Left cliff pillar
      b.box(-2.9, 0.6, 0, 2.8, 5.2, 4.4, 0x475569);
      b.box(-3.1, 0.6, 0, 2.2, 2.2, 4.8, 0x334155);
      // Right cliff pillar
      b.box(2.9, 0.6, 0, 2.8, 5.2, 4.4, 0x475569);
      b.box(3.1, 0.6, 0, 2.2, 2.2, 4.8, 0x334155);
      // Dramatic natural rock arch roof spanning across the 16 m tunnel opening!
      b.box(0, 4.3, 0, 5.6, 1.5, 4.2, 0x475569);
      b.box(-1.5, 3.6, 0, 1.1, 0.9, 4.2, 0x334155); // curved arch haunch left
      b.box(1.5, 3.6, 0, 1.1, 0.9, 4.2, 0x334155); // curved arch haunch right
      // Craggy tapering upper islet summit & lush green coastal pohutukawa crown
      b.box(0, 5.8, 0, 6.4, 1.3, 3.6, 0x64748b);
      b.box(-0.3, 7.1, 0, 4.4, 1.1, 2.6, 0x15803d);
      b.box(0.2, 8.2, 0, 2.4, 0.85, 1.8, 0x16a34a);
      // Red crimson pohutukawa blossoms dotting the green clifftop
      b.box(-1.4, 7.8, 0.7, 0.6, 0.5, 0.6, 0xdc2626);
      b.box(1.2, 7.6, -0.6, 0.6, 0.5, 0.6, 0xef4444);
      // Glowing turquoise ocean lane shining straight through the Hole in the Rock
      b.box(0, 0.64, 0, 2.8, 0.16, 10.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      // White Bay of Islands excursion catamaran gliding right toward the tunnel!
      b.box(0, 0.8, 3.6, 1.2, 0.45, 2.2, 0xffffff);
      b.box(0, 1.25, 3.5, 0.95, 0.4, 1.2, 0x0ea5e9);
      b.box(0, 0.72, 4.9, 1.0, 0.12, 1.1, 0xf0f9ff, { opacity: 0.75 }); // white boat wake
      // Leaping bottlenose dolphins flanking the boat
      b.box(-3.8, 0.75, 3.4, 0.55, 0.65, 1.2, 0x64748b);
      b.box(3.6, 0.85, 3.9, 0.55, 0.6, 1.1, 0x94a3b8);
      return true;
    }

    case 'nz4abeltasmansplitapple': {
      // Crystal-clear turquoise shallows of Tasman Bay
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4);
      b.box(0, 0.52, 0.6, 11.8, 0.12, 8.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.2 });
      // Honey-gold granite crescent sand beach curving around the back bay
      b.box(0, 0.55, -3.6, 12.8, 0.55, 3.8, 0xfbbf24);
      b.box(-4.4, 0.55, -1.6, 3.8, 0.55, 2.8, 0xf59e0b);
      b.box(4.4, 0.55, -1.6, 3.8, 0.55, 2.8, 0xf59e0b);
      // Lush emerald New Zealand coastal beech forest behind the golden sands
      b.box(-3.6, 1.1, -4.5, 5.2, 2.0, 2.2, 0x15803d);
      b.box(3.4, 1.1, -4.5, 5.4, 2.3, 2.2, 0x166534);
      b.box(0, 1.1, -4.7, 3.4, 1.7, 2.0, 0x16a34a);
      // ICONIC SPLIT APPLE ROCK (Tokangawhā) — cleanly cleaved spherical granite boulder!
      // Subtle shallow reef plinth beneath the rock
      b.box(0, 0.55, 1.4, 4.8, 0.3, 4.2, 0xd97706);
      // Left granite hemisphere (clean flat vertical split face on inside at x = -0.35!)
      b.box(-1.35, 0.85, 1.4, 1.9, 2.6, 3.0, 0x94a3b8);
      b.box(-1.6, 1.2, 1.4, 2.1, 1.9, 2.4, 0xa8a29e);
      b.box(-1.15, 3.45, 1.4, 1.4, 0.85, 2.2, 0xcbd5e1);
      b.box(-0.95, 4.3, 1.4, 0.9, 0.45, 1.4, 0xd6d3d1);
      // Right granite hemisphere (separated by razor-straight open water cleft!)
      b.box(1.35, 0.85, 1.4, 1.9, 2.6, 3.0, 0x94a3b8);
      b.box(1.6, 1.2, 1.4, 2.1, 1.9, 2.4, 0xa8a29e);
      b.box(1.15, 3.45, 1.4, 1.4, 0.85, 2.2, 0xcbd5e1);
      b.box(0.95, 4.3, 1.4, 0.9, 0.45, 1.4, 0xd6d3d1);
      // Tiny green lichen & coastal shrub tuft perched on top of the split rock
      b.box(-1.0, 4.75, 1.4, 0.6, 0.35, 0.6, 0x65a30d);
      // Bright yellow & red sea kayaks gliding near Split Apple Rock
      b.box(-4.2, 0.68, 3.6, 0.55, 0.25, 2.1, 0xfacc15);
      b.box(4.0, 0.68, 3.2, 0.55, 0.25, 2.0, 0xef4444);
      return true;
    }

    case 'nz4cathedralcovearch': {
      // Sparkling Coromandel Pacific turquoise surf & pale cream beach sand
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0ea5e9);
      b.box(0, 0.55, 2.4, 13.0, 0.14, 1.6, 0xf0f9ff, { opacity: 0.82 }); // rolling wave foam
      b.box(-2.4, 0.55, -2.0, 8.0, 0.45, 7.6, 0xfef3c7); // pale warm sandy cove floor
      // Soaring cream-white limestone/ignimbrite Cathedral Cove Sea Arch!
      // Massive left cliff buttress
      b.box(-4.6, 1.0, -0.6, 3.4, 5.4, 5.2, 0xe7e5e4);
      b.box(-4.8, 1.0, -0.6, 3.0, 3.2, 5.6, 0xd6d3d1);
      // Massive right headland pier
      b.box(1.6, 1.0, -0.6, 2.8, 5.4, 5.0, 0xe7e5e4);
      b.box(1.7, 1.0, -0.6, 2.4, 3.0, 5.4, 0xd6d3d1);
      // Cathedral-vaulted arched limestone ceiling spanning cleanly over the sand!
      b.box(-1.5, 4.9, -0.6, 5.2, 1.5, 5.0, 0xf5f5f4);
      b.box(-2.8, 4.0, -0.6, 1.3, 1.0, 4.8, 0xe7e5e4);
      b.box(-0.2, 4.0, -0.6, 1.3, 1.0, 4.8, 0xe7e5e4);
      // Lush green pohutukawa-clad cliff top crowning the arch
      b.box(-1.5, 6.4, -0.6, 9.2, 1.0, 4.8, 0x15803d);
      b.box(-3.6, 7.4, -0.8, 3.2, 0.9, 2.6, 0x16a34a);
      b.box(0.8, 7.4, -0.6, 2.6, 0.8, 2.2, 0x166534);
      // Iconic ship-prow Te Hoho Sea Stack rising out of the turquoise bay on the right!
      b.box(4.6, 0.55, 2.6, 2.0, 1.4, 2.6, 0xd6d3d1);
      b.box(4.6, 1.95, 2.4, 1.6, 1.6, 2.1, 0xe7e5e4);
      b.box(4.6, 3.55, 2.2, 1.2, 1.2, 1.5, 0xf5f5f4);
      b.box(4.6, 4.75, 2.2, 0.9, 0.55, 1.1, 0x15803d); // tiny green bush tuft on stack summit
      return true;
    }

    case 'nz4mounttaranaki': {
      // Surreal emerald dairy farmland plains & sharp circular National Park rainforest ring!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x84cc16); // lush green Taranaki pastureland
      // Razor-sharp dark emerald circular Egmont National Park goblin forest ring
      b.box(0, 0.55, -0.3, 9.8, 0.65, 9.4, 0x14532d);
      b.box(0, 1.2, -0.3, 8.4, 0.55, 8.0, 0x166534);
      // Textbook near-perfect symmetrical volcanic cone of Mount Taranaki (2,518 m)!
      const layers: [number, number, number, number][] = [
        [7.2, 0.9, 0x3f3f46, 1.75],
        [6.0, 0.95, 0x52525b, 2.65],
        [4.9, 0.95, 0x71717a, 3.6],
        [3.9, 0.95, 0xe2e8f0, 4.55],
        [3.0, 0.95, 0xf1f5f9, 5.5],
        [2.1, 0.9, 0xf8fafc, 6.45],
        [1.3, 0.85, 0xffffff, 7.35],
        [0.65, 0.55, 0xffffff, 8.2],
      ];
      for (const [w, h, col, y] of layers) {
        b.box(0, y, -0.5, w, h, w, col);
      }
      // Secondary parasitic cone (Fanthams Peak / Panitahi) on southern flank
      b.box(2.5, 1.75, 1.2, 2.5, 1.6, 2.5, 0x52525b);
      b.box(2.5, 3.35, 1.2, 1.5, 1.0, 1.5, 0xf8fafc);
      // Famous Pouakai Reflection Tarn in foreground mirroring the snow peak!
      b.box(-2.8, 0.58, 4.2, 3.8, 0.16, 2.2, 0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.3 });
      b.box(-2.8, 0.72, 4.2, 1.4, 0.08, 1.2, 0xf8fafc, { opacity: 0.75 }); // white peak reflection
      return true;
    }

    case 'nz4kaikourawhales': {
      // Deep cobalt Pacific Ocean over the 1,200 m Kaikōura Submarine Canyon
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0c4a6e);
      b.box(0, 0.54, 1.8, 12.4, 0.12, 7.4, 0x0369a1);
      // Rocky uplifted limestone shelf of Kaikōura Peninsula on the left
      b.box(-4.6, 0.55, 0.2, 3.4, 0.75, 4.2, 0xa8a29e);
      b.box(-4.8, 1.3, 0.0, 2.6, 0.35, 3.4, 0x65a30d);
      // Dramatic snow-capped Seaward Kaikōura Mountains plunging straight into the ocean!
      b.box(-3.6, 0.55, -4.1, 5.4, 3.5, 3.2, 0x334155);
      b.box(-3.6, 4.05, -4.1, 3.4, 2.2, 2.1, 0xf8fafc);
      b.box(2.6, 0.55, -4.2, 6.4, 4.2, 3.0, 0x475569);
      b.box(2.6, 4.75, -4.2, 3.8, 2.4, 1.9, 0xffffff);
      // GIANT SPERM WHALE lifting its massive broad dark tail fluke into the air before a canyon dive!
      b.box(0.8, 0.6, 2.4, 3.4, 0.9, 1.6, 0x1e293b); // blunt dark gray-black body
      b.box(-0.6, 1.15, 2.4, 0.85, 2.5, 0.85, 0x0f172a); // towering peduncle tail stock
      b.box(-0.6, 3.45, 2.4, 0.45, 1.05, 3.2, 0x0f172a); // unmistakable notched giant sperm whale flukes!
      b.box(0.8, 0.65, 2.4, 4.4, 0.22, 2.8, 0xe0f2fe, { opacity: 0.78 }); // churning white dive splash
      // Second sperm whale spout & whale-watching boat offshore
      b.box(4.2, 0.65, 3.4, 1.2, 0.45, 2.1, 0xffffff);
      b.box(4.2, 1.1, 3.3, 0.9, 0.4, 1.0, 0xef4444);
      // Basking New Zealand fur seals on the rocky Kaikōura Peninsula shelf
      b.box(-4.2, 1.65, 0.8, 0.8, 0.4, 0.45, 0x44403c);
      b.box(-5.0, 1.65, -0.4, 0.75, 0.4, 0.45, 0x57534e);
      return true;
    }

    case 'nz4moerakiboulders': {
      // Wet golden-tan Otago sand of Koekohe Beach & rolling turquoise Pacific surf
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0xd6b078);
      b.box(0, 0.52, 3.4, 13.0, 0.14, 4.8, 0x0284c7, { opacity: 0.85 });
      b.box(0, 0.6, 1.3, 12.8, 0.12, 1.1, 0xf0f9ff, { opacity: 0.85 }); // foaming tide edge
      // Eroding pale mudstone coastal cliff bluff behind the beach
      b.box(0, 0.55, -4.4, 13.0, 2.4, 2.8, 0xa8a29e);
      b.box(0, 2.95, -4.5, 12.8, 0.65, 2.6, 0x65a30d); // green Otago coastal hillside
      // Cluster of GIANT SPHERICAL MOERAKI SEPTARIAN BOULDERS half-buried in sand & surf!
      const boulders: [number, number, number, boolean][] = [
        [-3.2, 0.6, 2.2, true],
        [-0.4, 1.8, 2.4, true],
        [2.8, 0.9, 2.0, false],
        [-1.8, -1.2, 1.7, false],
        [4.2, 2.8, 1.6, true],
        [-4.6, 2.9, 1.5, false],
      ];
      for (const [bx, bz, s, cracked] of boulders) {
        b.box(bx, 0.5, bz, s * 0.82, s * 0.92, s * 0.82, 0x64748b);
        b.box(bx, 0.5 + s * 0.15, bz, s, s * 0.62, s * 0.78, 0x78716c);
        b.box(bx, 0.5 + s * 0.15, bz, s * 0.78, s * 0.62, s, 0x78716c);
        if (cracked) {
          // Iconic golden-yellow crystalline calcite septarian turtle-shell veins!
          b.box(bx, 0.5 + s * 0.45, bz, s * 0.95, 0.14, 0.16, 0xf59e0b);
          b.box(bx, 0.5 + s * 0.45, bz, 0.16, 0.14, s * 0.95, 0xfbbf24);
          b.box(bx, 0.5 + s * 0.86, bz, s * 0.5, 0.12, 0.14, 0xf59e0b);
        }
      }
      // Open split hollow boulder on right showing amber crystal interior
      b.box(1.5, 0.55, 3.2, 1.2, 0.85, 1.2, 0x78716c);
      b.box(1.5, 1.1, 3.2, 0.7, 0.4, 0.7, 0xd97706);
      return true;
    }

    case 'nz4capereingalighthouse': {
      // Dramatic twin-ocean collision: lighter turquoise Tasman Sea (left) meets deep cobalt Pacific (right)!
      b.box(-3.25, 0, 0, 6.5, 0.55, 11.8, 0x06b6d4); // Tasman Sea
      b.box(3.25, 0, 0, 6.5, 0.55, 11.8, 0x1d4ed8); // South Pacific Ocean
      // Churning white foam seam where the two oceans collide!
      for (let z = -3.8; z <= 5.2; z += 1.4) {
        b.box(Math.sin(z) * 0.45, 0.56, z, 0.85, 0.16, 1.2, 0xf0f9ff, { opacity: 0.88 });
      }
      // Steep rocky green-topped headland peninsula of Cape Reinga jutting forward
      b.box(0, 0.55, -2.6, 7.6, 2.2, 6.2, 0x57534e);
      b.box(0, 2.75, -2.4, 6.4, 1.4, 5.4, 0x78716c);
      b.box(0, 4.15, -2.3, 5.8, 0.55, 4.8, 0x4d7c0f);
      // Iconic crisp WHITE Cape Reinga Lighthouse (1941) with glowing lantern!
      b.box(0, 4.7, -2.0, 2.1, 0.55, 2.1, 0xe2e8f0);
      b.box(0, 5.25, -2.0, 1.45, 2.5, 1.45, 0xffffff);
      b.box(0, 7.75, -2.0, 1.85, 0.25, 1.85, 0x1e293b); // dark walkway balcony
      b.box(0, 8.0, -2.0, 1.15, 0.9, 1.15, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 }); // glowing beacon!
      b.box(0, 8.9, -2.0, 1.35, 0.45, 1.35, 0xdc2626); // bright red cupola roof
      b.box(0, 9.35, -2.0, 0.2, 0.55, 0.2, 0x94a3b8);
      // Iconic yellow world-distance signpost (London, Sydney, Tokyo, Cape Reinga)!
      b.box(2.1, 4.7, -0.6, 0.18, 1.9, 0.18, 0x78350f);
      b.box(2.55, 6.2, -0.6, 1.0, 0.22, 0.16, 0xfacc15);
      b.box(1.65, 5.85, -0.6, 1.0, 0.22, 0.16, 0xfacc15);
      b.box(2.1, 5.5, -0.15, 0.16, 0.22, 1.0, 0xfacc15);
      // Sacred 800-year-old gnarled pohutukawa tree clinging to the cliff tip below
      b.box(-2.6, 2.9, 0.2, 0.4, 1.1, 0.4, 0x78350f);
      b.box(-2.8, 3.9, 0.3, 1.3, 0.8, 1.1, 0x15803d);
      b.box(-2.6, 4.4, 0.4, 0.65, 0.35, 0.65, 0xdc2626); // red blossoms
      return true;
    }

    // ==========================================
    // 🇨🇴 COLOMBIA (+11)
    // ==========================================
    case 'co4ciudadperdida': {
      // Lush emerald Sierra Nevada de Santa Marta cloud-forest ridge
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x14532d);
      b.box(0, 0.7, -0.8, 11.8, 1.5, 9.4, 0x166534);
      b.box(0, 2.2, -1.6, 10.2, 1.6, 7.6, 0x15803d);
      b.box(0, 3.8, -2.2, 8.2, 1.5, 5.8, 0x166534);
      // ICONIC TAIRONA CIRCULAR STONE TERRACES (stacked oval/ring stone retaining walls)!
      const terraces: [number, number, number, number, number][] = [
        [0, 5.3, -2.4, 4.4, 0.9],      // Grand Central Ceremony Terrace
        [-3.4, 3.8, -0.8, 3.2, 0.85],  // Western Ridge Terrace
        [3.4, 3.8, -0.9, 3.0, 0.85],   // Eastern Ridge Terrace
        [0, 2.2, 1.4, 3.6, 0.8],       // Lower Welcome Terrace
        [-2.8, 1.2, 2.8, 2.6, 0.7],    // Approach Ring Terrace
      ];
      for (const [tx, ty, tz, tw, th] of terraces) {
        // Mossy gray Tairona stacked river-stone retaining ring
        b.box(tx, ty, tz, tw, th, tw * 0.9, 0x78716c);
        b.box(tx, ty, tz, tw * 0.9, th, tw, 0x94a3b8);
        // Emerald grassy ceremonial floor atop each stone terrace
        b.box(tx, ty + th, tz, tw * 0.82, 0.16, tw * 0.82, 0x4ade80);
      }
      // Traditional Kogui/Tairona conical thatched bohío hut on upper terrace
      b.box(0, 6.35, -2.4, 1.4, 0.85, 1.4, 0xd6d3d1);
      b.box(0, 7.2, -2.4, 1.8, 0.55, 1.8, 0xa16207);
      b.box(0, 7.75, -2.4, 1.1, 0.55, 1.1, 0xca8a04);
      // Famous steep 1,200-step mossy stone stairway climbing straight up the ridge!
      for (let i = 0; i < 8; i++) {
        b.box(0, 0.7 + i * 0.58, 5.0 - i * 0.82, 1.25, 0.42, 0.72, 0xa8a29e);
      }
      // Tall tropical palm & ceiba cloud-forest trees framing the hidden city
      for (const [px, py, pz] of [[-5.0, 2.2, -3.4], [5.0, 2.2, -3.2], [-4.6, 1.0, 3.4], [4.6, 1.0, 3.0]]) {
        b.box(px, py, pz, 0.4, 2.6, 0.4, 0x78350f);
        b.box(px, py + 2.6, pz, 2.2, 1.2, 2.2, 0x16a34a);
      }
      return true;
    }

    case 'co4laslajassanctuary': {
      // Roaring emerald-white Guáitara River slicing down the deep Andean gorge floor
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.54, 0.6, 3.6, 0.14, 11.4, 0x7dd3fc, { opacity: 0.8 });
      // Sheer emerald-draped basalt canyon walls rising vertically on left & right!
      b.box(-4.6, 0.55, 0, 3.8, 6.2, 11.4, 0x3f3f46);
      b.box(-4.6, 6.75, 0, 3.8, 0.9, 11.4, 0x15803d); // jungle rim left
      b.box(4.6, 0.55, 0, 3.8, 6.2, 11.4, 0x3f3f46);
      b.box(4.6, 6.75, 0, 3.8, 0.9, 11.4, 0x15803d); // jungle rim right
      // Cascading white waterfall tumbling down the right canyon wall!
      b.box(2.65, 0.55, 2.6, 0.35, 5.8, 1.1, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      // Dramatic 50-meter-high TWIN-ARCHED STONE VIADUCT BRIDGE spanning the gorge!
      b.box(0, 0.55, 1.4, 1.0, 3.8, 1.8, 0xd6d3d1); // central tall pier rising from river
      b.box(-2.0, 3.7, 1.4, 2.4, 0.7, 1.9, 0xe7e5e4); // left arch span
      b.box(2.0, 3.7, 1.4, 2.4, 0.7, 1.9, 0xe7e5e4);  // right arch span
      b.box(0, 4.4, 1.4, 6.8, 0.45, 2.2, 0xf5f5f4);   // pilgrim stone plaza deck
      // NEO-GOTHIC BASILICA OF LAS LAJAS soaring against the back canyon wall!
      b.box(0, 1.2, -2.0, 4.6, 3.2, 3.2, 0xa8a29e); // cliff-anchored lower masonry base
      b.box(0, 4.4, -1.8, 4.2, 2.8, 3.0, 0xf5f5f4); // cream Gothic nave
      b.box(0, 5.2, -0.25, 1.1, 1.4, 0.2, 0x1e293b); // arched Gothic doorway & rose window
      b.box(0, 6.5, -0.25, 0.9, 0.9, 0.2, 0xf59e0b, { emissive: 0xfbbf24, emissiveIntensity: 0.55 });
      // Iconic soaring central & twin flanking Neo-Gothic needle spires!
      b.box(0, 7.2, -1.5, 1.4, 1.6, 1.4, 0xe7e5e4);
      b.box(0, 8.8, -1.5, 0.85, 1.4, 0.85, 0xf8fafc);
      b.box(0, 10.2, -1.5, 0.32, 1.2, 0.32, 0xd6d3d1); // central 100 m spire needle
      for (const sx of [-1.6, 1.6]) {
        b.box(sx, 7.2, -1.0, 0.95, 1.5, 0.95, 0xe7e5e4);
        b.box(sx, 8.7, -1.0, 0.42, 1.2, 0.42, 0xf8fafc);
      }
      return true;
    }

    case 'co4zipaquirasaltcathedral': {
      // Dark carved subterranean rock-salt mine cavern floor & mirror brine pool
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1e1b4b);
      // Famous mirror-still underground salt brine reflection pool in foreground
      b.box(0, 0.56, 3.2, 5.2, 0.14, 3.0, 0x0ea5e9, { emissive: 0x38bdf8, emissiveIntensity: 0.55 });
      // Massive sculpted dark-halite cavern walls & vaulted subterranean mountain shell
      b.box(-5.4, 0.6, -0.6, 2.2, 6.6, 10.2, 0x334155);
      b.box(5.4, 0.6, -0.6, 2.2, 6.6, 10.2, 0x334155);
      b.box(0, 0.6, -4.8, 12.8, 7.4, 2.2, 0x1e293b); // monumental rear halite sanctuary wall
      b.box(0, 7.2, -1.8, 12.6, 1.2, 7.8, 0x334155); // solid underground mountain rock roof
      // Monumental illuminated cylindrical salt pillars flanking the central nave!
      for (const px of [-3.0, 3.0]) {
        for (const pz of [-2.4, 0.4, 3.0]) {
          b.box(px, 0.6, pz, 1.35, 6.6, 1.35, 0x475569);
          // Vibrant neon purple & cyan uplighting washing up each carved salt column
          b.box(px, 0.7, pz, 1.48, 1.2, 1.48, 0x8b5cf6, { emissive: 0xa855f7, emissiveIntensity: 0.75 });
          b.box(px, 5.8, pz, 1.48, 0.65, 1.48, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.65 });
        }
      }
      // COLOSSAL 16-METER ILLUMINATED UNDERGROUND SALT CROSS carved into rear wall!
      b.box(0, 1.4, -3.55, 1.05, 5.6, 0.45, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.95 });
      b.box(0, 4.9, -3.55, 3.6, 0.95, 0.45, 0xe0f2fe, { emissive: 0x818cf8, emissiveIntensity: 0.95 });
      // Halo glow recessed behind the cross & carved halite altar block
      b.box(0, 2.0, -3.72, 4.8, 4.6, 0.18, 0x6d28d9, { emissive: 0x7c3aed, emissiveIntensity: 0.6 });
      b.box(0, 0.6, -2.4, 2.6, 0.85, 1.2, 0x64748b);
      return true;
    }

    case 'co4villadeleyvaplaza': {
      // Vast 14,000 m² hand-laid Boyacá river-cobblestone Plaza Mayor!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xa8a29e);
      // Geometric cobblestone grid bands across the huge square
      for (const gz of [-1.2, 1.2, 3.6]) {
        b.box(0, 0.66, gz, 10.6, 0.08, 0.25, 0x78716c);
      }
      for (const gx of [-3.2, 0, 3.2]) {
        b.box(gx, 0.66, 1.2, 0.25, 0.08, 7.6, 0x78716c);
      }
      // Iconic octagonal Mudejar carved stone fountain at the center of the plaza!
      b.box(0, 0.65, 1.4, 2.0, 0.45, 2.0, 0x78716c);
      b.box(0, 1.1, 1.4, 1.4, 0.35, 1.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 1.1, 1.4, 0.45, 1.3, 0.45, 0xd6d3d1);
      // Whitewashed colonial Church of Nuestra Señora del Rosario along back edge!
      b.box(0, 0.65, -3.4, 5.4, 3.0, 2.8, 0xf8fafc);
      b.box(0, 3.65, -3.4, 5.8, 0.7, 3.2, 0xc2410c); // terracotta clay tile roof
      // Warm colonial bell tower on left & arched wooden portal
      b.box(-2.0, 3.65, -2.5, 1.5, 2.3, 1.5, 0xf8fafc);
      b.box(-2.0, 4.6, -1.72, 0.6, 0.85, 0.15, 0x1e293b);
      b.box(-2.0, 5.95, -2.5, 1.7, 0.65, 1.7, 0xb45309);
      b.box(0, 0.65, -1.96, 1.1, 1.7, 0.15, 0x78350f);
      // Flanking whitewashed colonial arcades with warm red terracotta roofs!
      for (const sx of [-4.8, 4.8]) {
        b.box(sx, 0.65, 0.2, 2.4, 2.0, 7.6, 0xf8fafc);
        b.box(sx, 2.65, 0.2, 2.7, 0.65, 7.9, 0xc2410c);
        // Dark wooden colonial doors & green shutters
        for (const dz of [-2.0, 0.2, 2.4]) {
          b.box(sx > 0 ? sx - 1.22 : sx + 1.22, 0.65, dz, 0.14, 1.25, 0.75, 0x166534);
        }
      }
      // Stark dry ochre Andean mountain ridge rising behind the white church
      b.box(-3.0, 0.65, -5.2, 6.2, 4.2, 1.4, 0xa16207);
      b.box(3.4, 0.65, -5.2, 5.8, 4.8, 1.4, 0x92400e);
      return true;
    }

    case 'co4baricharahilltop': {
      // Dramatic stepped sandstone plateau overlooking the deep Suárez Canyon!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x92400e); // canyon rim base
      b.box(0, 0.65, -0.6, 11.8, 1.1, 9.8, 0xd97706); // warm honey sandstone escarpment
      b.box(0, 1.75, -1.4, 10.6, 1.1, 8.2, 0xe7e5e4); // paved stone village terrace
      // Iconic honey-gold Sandstone Cathedral of the Immaculate Conception!
      b.box(0, 2.85, -2.4, 4.8, 3.0, 3.6, 0xf59e0b); // radiant golden carved sandstone
      b.box(0, 5.85, -2.4, 5.1, 0.6, 3.9, 0xb45309); // clay tile nave roof
      // Twin golden sandstone bell towers & central dome
      for (const tx of [-1.8, 1.8]) {
        b.box(tx, 5.85, -1.1, 1.25, 2.1, 1.25, 0xfbbf24);
        b.box(tx, 7.95, -1.1, 1.4, 0.65, 1.4, 0xc2410c);
      }
      b.box(0, 6.45, -2.8, 2.0, 1.25, 2.0, 0xd97706); // central cupola dome
      b.box(0, 7.7, -2.8, 1.1, 0.6, 1.1, 0xf59e0b);
      // Cascading whitewashed colonial cottages with vibrant red terracotta roofs!
      const houses: [number, number, number, number, number][] = [
        [-3.8, 2.85, 0.6, 2.4, 2.2],
        [3.8, 2.85, 0.6, 2.4, 2.2],
        [-3.6, 1.75, 3.2, 2.6, 2.0],
        [3.6, 1.75, 3.2, 2.6, 2.0],
      ];
      for (const [hx, hy, hz, hw, hd] of houses) {
        b.box(hx, hy, hz, hw, 1.55, hd, 0xf8fafc);
        b.box(hx, hy + 1.55, hz, hw + 0.3, 0.55, hd + 0.3, 0xc2410c);
      }
      // Steep stone-paved Camino Real cobble lane descending straight through the center
      for (let i = 0; i < 6; i++) {
        b.box(0, 2.65 - i * 0.35, 0.2 + i * 0.85, 2.0, 0.32, 0.9, 0xa8a29e);
      }
      // Vibrant tropical bougainvillea & green cypress trees in the village square
      b.box(-2.2, 2.85, -0.2, 0.7, 1.5, 0.7, 0x15803d);
      b.box(2.2, 2.85, -0.2, 0.7, 1.5, 0.7, 0x16a34a);
      b.box(2.2, 3.6, 0.1, 0.6, 0.6, 0.6, 0xec4899); // magenta bougainvillea
      return true;
    }

    case 'co4tatacoadesert': {
      // Dual-toned Martian badlands floor: El Cuzco RED (left) meets Los Hoyos GREY (right)!
      b.box(-3.25, 0, 0, 6.5, 0.65, 11.8, 0xb45309); // Martian red-orange desert floor
      b.box(3.25, 0, 0, 6.5, 0.65, 11.8, 0x94a3b8); // Lunar grey desert floor
      // Eroded crimson terracotta labyrinth ridges & hoodoos of El Cuzco (left half)!
      const redHoodoos: [number, number, number, number][] = [
        [-4.2, -3.0, 2.6, 4.4],
        [-1.8, -2.4, 2.2, 3.6],
        [-4.6, 0.4, 2.4, 3.2],
        [-2.2, 1.2, 2.0, 2.8],
        [-3.8, 3.4, 2.2, 2.2],
      ];
      for (const [rx, rz, rw, rh] of redHoodoos) {
        b.box(rx, 0.65, rz, rw, rh * 0.55, rw * 0.85, 0xc2410c);
        b.box(rx, 0.65 + rh * 0.55, rz, rw * 0.68, rh * 0.3, rw * 0.6, 0xea580c);
        b.box(rx, 0.65 + rh * 0.85, rz, rw * 0.38, rh * 0.25, rw * 0.38, 0xf97316);
      }
      // Ghostly pale grey lunar spires & gullies of Los Hoyos (right half)!
      const greySpires: [number, number, number, number][] = [
        [2.0, -2.8, 2.4, 3.8],
        [4.4, -2.2, 2.2, 4.2],
        [2.6, 0.8, 2.0, 3.0],
        [4.6, 1.6, 2.2, 2.6],
        [2.8, 3.6, 1.8, 2.0],
      ];
      for (const [gx, gz, gw, gh] of greySpires) {
        b.box(gx, 0.65, gz, gw, gh * 0.55, gw * 0.85, 0x64748b);
        b.box(gx, 0.65 + gh * 0.55, gz, gw * 0.64, gh * 0.3, gw * 0.6, 0x94a3b8);
        b.box(gx, 0.65 + gh * 0.85, gz, gw * 0.35, gh * 0.25, gw * 0.35, 0xcbd5e1);
      }
      // Tall green columnar organ-pipe cacti dotting the desert floor!
      for (const [cx, cz, ch] of [[-0.6, 2.6, 2.2], [0.8, -0.4, 2.6], [-4.8, 4.4, 1.9], [4.8, 4.2, 2.1], [-0.4, -3.8, 2.4]]) {
        b.box(cx, 0.65, cz, 0.38, ch, 0.38, 0x15803d);
        b.box(cx + 0.42, 0.65 + ch * 0.45, cz, 0.45, 0.28, 0.28, 0x16a34a);
        b.box(cx + 0.58, 0.65 + ch * 0.45, cz, 0.28, ch * 0.4, 0.28, 0x16a34a);
        b.box(cx - 0.42, 0.65 + ch * 0.35, cz, 0.45, 0.28, 0.28, 0x16a34a);
        b.box(cx - 0.58, 0.65 + ch * 0.35, cz, 0.28, ch * 0.35, 0.28, 0x16a34a);
      }
      // Small white Tatacoa astronomical dome perched on a ridge
      b.box(0.2, 0.65, 4.2, 1.3, 0.75, 1.3, 0xf8fafc);
      b.box(0.2, 1.4, 4.2, 1.0, 0.55, 1.0, 0xe2e8f0);
      return true;
    }

    case 'co4rosarioislands': {
      // Deep Caribbean sapphire outer water & luminous turquoise coral reef lagoon!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7);
      b.box(0, 0.48, 0.2, 10.8, 0.14, 9.4, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.3 });
      // White-sand Rosario coral islet (Isla Grande / Isla del Pirata)
      b.box(-1.8, 0.55, -1.2, 6.4, 0.55, 5.2, 0xfef3c7);
      b.box(-1.8, 1.1, -1.4, 5.0, 0.35, 3.8, 0x4ade80);
      // Rustic thatched Caribbean palapa hut & overwater wooden pier stretching into the lagoon!
      b.box(-2.4, 1.45, -1.6, 2.2, 1.2, 2.0, 0xfef9c3);
      b.box(-2.4, 2.65, -1.6, 2.8, 0.75, 2.6, 0xb45309); // palm-thatch roof
      b.box(-2.4, 3.4, -1.6, 1.6, 0.5, 1.5, 0xd97706);
      // Overwater timber jetty stretching toward the reef
      b.box(2.2, 0.95, 0.8, 4.4, 0.2, 1.1, 0x92400e);
      for (const px of [0.8, 2.2, 3.6]) {
        b.box(px, 0.5, 0.4, 0.22, 0.5, 0.22, 0x78350f);
        b.box(px, 0.5, 1.2, 0.22, 0.5, 0.22, 0x78350f);
      }
      // Swaying Caribbean coconut palms leaning over the white beach!
      for (const [tx, tz] of [[-4.0, 0.2], [0.2, -2.4], [-0.4, 0.4]]) {
        b.box(tx, 1.1, tz, 0.35, 2.6, 0.35, 0x92400e);
        b.box(tx, 3.7, tz, 2.2, 0.4, 0.55, 0x16a34a);
        b.box(tx, 3.7, tz, 0.55, 0.4, 2.2, 0x22c55e);
        b.box(tx, 4.05, tz, 1.1, 0.35, 1.1, 0x15803d);
      }
      // Colorful glowing submerged coral reef heads (orange, pink, purple & gold) visible beneath clear water!
      const corals: [number, number, number][] = [
        [2.8, 3.4, 0xf97316], [4.0, 2.6, 0xec4899], [1.2, 4.0, 0xa855f7],
        [-2.6, 3.6, 0xfacc15], [4.4, -1.8, 0xf43f5e], [3.6, -3.0, 0x14b8a6],
      ];
      for (const [cx, cz, col] of corals) {
        b.box(cx, 0.56, cz, 0.95, 0.42, 0.85, col);
        b.box(cx + 0.2, 0.95, cz - 0.1, 0.45, 0.35, 0.45, col);
      }
      return true;
    }

    case 'co4providenciacrabcay': {
      // Legendary SEA OF SEVEN COLORS — concentric glowing bands of sapphire, cobalt, turquoise & aquamarine!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x1d4ed8); // deep cobalt outer Caribbean
      b.box(0, 0.48, 0, 11.0, 0.1, 9.8, 0x0284c7); // azure mid-reef
      b.box(0, 0.54, 0, 8.8, 0.1, 7.8, 0x06b6d4, { emissive: 0x06b6d4, emissiveIntensity: 0.25 }); // turquoise band
      b.box(0, 0.59, 0, 6.4, 0.1, 5.6, 0x2dd4bf, { emissive: 0x5eead4, emissiveIntensity: 0.35 }); // electric aquamarine shallows!
      // Iconic tiny volcanic basalt rock islet of Cayo Cangrejo (Crab Cay) rising at center!
      b.box(0, 0.65, -0.4, 3.8, 1.2, 3.4, 0x57534e);
      b.box(0, 1.85, -0.5, 3.0, 1.25, 2.6, 0x78716c);
      b.box(0, 3.1, -0.6, 2.2, 1.1, 1.9, 0x15803d); // emerald grassy summit dome
      b.box(0, 4.2, -0.6, 1.2, 0.65, 1.1, 0x22c55e);
      // Tiny scenic wooden viewing gazebo & flag perched right on the 30 m summit
      b.box(0, 4.85, -0.6, 0.85, 0.65, 0.85, 0xfef3c7);
      b.box(0, 5.5, -0.6, 1.05, 0.35, 1.05, 0xdc2626);
      // Signature white sandy spit & wooden snorkeler's pier extending from Crab Cay!
      b.box(0, 0.65, 1.7, 2.2, 0.25, 1.4, 0xfef3c7);
      b.box(0, 0.9, 3.3, 0.9, 0.18, 2.4, 0x92400e);
      // Lone leaning coconut palm on the rocky cove
      b.box(-1.6, 1.6, 0.8, 0.28, 2.1, 0.28, 0x78350f);
      b.box(-1.8, 3.7, 0.9, 1.6, 0.35, 1.6, 0x16a34a);
      // Bright coral reef arc & tiny yellow kayak floating in the aquamarine atoll
      b.box(3.4, 0.65, 2.8, 0.5, 0.22, 1.6, 0xfacc15);
      b.box(-3.6, 0.6, -2.6, 1.6, 0.32, 1.2, 0xf97316);
      return true;
    }

    case 'co4chicamochacanyon': {
      // Deep emerald ribbon of the Chicamocha River at the bottom of the 2,000 m gorge!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x7c2d12);
      b.box(0, 0.54, 0, 2.4, 0.16, 11.6, 0x0d9488, { emissive: 0x14b8a6, emissiveIntensity: 0.35 });
      // Towering stratified rust-red, ochre & golden Andean cliffs on LEFT & RIGHT sides!
      // Left Mesa de los Santos canyon wall (stepped dramatic V-gorge)
      b.box(-4.6, 0.55, 0, 3.8, 2.2, 11.2, 0x9a3412);
      b.box(-4.9, 2.75, 0, 3.2, 2.2, 11.2, 0xb45309);
      b.box(-5.2, 4.95, 0, 2.6, 1.8, 11.2, 0xd97706);
      b.box(-5.3, 6.75, 0, 2.4, 0.45, 11.2, 0x65a30d); // dry green mesa top
      // Right Panachi Park canyon wall
      b.box(4.6, 0.55, 0, 3.8, 2.2, 11.2, 0x9a3412);
      b.box(4.9, 2.75, 0, 3.2, 2.2, 11.2, 0xb45309);
      b.box(5.2, 4.95, 0, 2.6, 1.8, 11.2, 0xd97706);
      b.box(5.3, 6.75, 0, 2.4, 0.45, 11.2, 0x65a30d);
      // Cable car steel terminal towers on both canyon rims!
      for (const tx of [-4.6, 4.6]) {
        b.box(tx, 7.2, 0, 1.2, 1.3, 1.4, 0x475569);
        b.box(tx, 8.5, 0, 1.5, 0.35, 1.6, 0x94a3b8);
      }
      // 6.3 km high-tension steel cables spanning straight across the 2,000 m abyss!
      b.box(0, 8.35, -0.35, 9.2, 0.12, 0.12, 0x1e293b);
      b.box(0, 8.35, 0.35, 9.2, 0.12, 0.12, 0x1e293b);
      // Iconic bright RED & YELLOW Chicamocha aerial gondolas gliding mid-canyon!
      // Red gondola
      b.box(-1.4, 7.85, -0.35, 0.14, 0.55, 0.14, 0x334155);
      b.box(-1.4, 6.9, -0.35, 1.15, 0.95, 0.85, 0xdc2626);
      b.box(-1.4, 7.25, -0.35, 1.2, 0.38, 0.9, 0xbae6fd, { emissive: 0x7dd3fc, emissiveIntensity: 0.3 });
      // Yellow gondola passing the opposite way
      b.box(1.8, 7.85, 0.35, 0.14, 0.55, 0.14, 0x334155);
      b.box(1.8, 6.9, 0.35, 1.15, 0.95, 0.85, 0xfacc15);
      b.box(1.8, 7.25, 0.35, 1.2, 0.38, 0.9, 0xbae6fd, { emissive: 0x7dd3fc, emissiveIntensity: 0.3 });
      return true;
    }

    case 'co4sanagustinmonoliths': {
      // Lush emerald highland grove of San Agustín Archaeological Park
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, 0, 11.4, 0.35, 10.2, 0x16a34a);
      // Ancient stone-slab funerary dolmen mound (Mesita B) behind the guardians!
      b.box(0, 1.0, -2.8, 7.4, 2.2, 4.0, 0x166534);
      b.box(0, 3.2, -2.8, 5.2, 1.2, 3.0, 0x15803d);
      // Megalithic stone tomb entrance portal recessed into the earthen mound
      b.box(-1.4, 1.0, -0.8, 0.8, 2.0, 1.0, 0x64748b);
      b.box(1.4, 1.0, -0.8, 0.8, 2.0, 1.0, 0x64748b);
      b.box(0, 3.0, -0.8, 4.0, 0.65, 1.3, 0x94a3b8); // massive monolithic cap slab
      b.box(0, 1.0, -1.2, 2.0, 2.0, 0.8, 0x1e293b); // dark tomb chamber interior
      // THREE ICONIC CARVED VOLCANIC-STONE SAN AGUSTÍN GUARDIAN MONOLITHS!
      const statues: [number, number, number, number][] = [
        [0, 2.2, 4.6, 1.7],     // Central grand Jaguar-Fanged Ruler Statue
        [-3.4, 1.8, 3.6, 1.4],  // Left Warrior Guardian
        [3.4, 1.8, 3.6, 1.4],   // Right Shaman Guardian
      ];
      for (const [sx, sz, sh, sw] of statues) {
        b.box(sx, 1.0, sz, sw + 0.4, 0.4, sw + 0.4, 0x57534e); // pedestal
        b.box(sx, 1.4, sz, sw, sh * 0.55, sw * 0.8, 0x64748b); // carved torso & folded arms
        b.box(sx, 1.4 + sh * 0.55, sz, sw * 1.12, sh * 0.35, sw * 0.9, 0x78716c); // wide expressive stone head
        b.box(sx, 1.4 + sh * 0.9, sz, sw * 0.85, sh * 0.22, sw * 0.7, 0x94a3b8); // ceremonial headdress
        // Sculpted deep eyes & unmistakable fierce jaguar fangs!
        b.box(sx - sw * 0.24, 1.4 + sh * 0.72, sz + sw * 0.46, 0.28, 0.25, 0.14, 0x1e293b);
        b.box(sx + sw * 0.24, 1.4 + sh * 0.72, sz + sw * 0.46, 0.28, 0.25, 0.14, 0x1e293b);
        b.box(sx, 1.4 + sh * 0.58, sz + sw * 0.46, sw * 0.55, 0.22, 0.14, 0xf8fafc); // bared jaguar fangs!
      }
      // Highland bamboo & wax-palm trees framing the sacred grove
      for (const [bx, bz] of [[-5.0, -2.4], [5.0, -2.4], [-5.2, 2.8], [5.2, 2.8]]) {
        b.box(bx, 1.0, bz, 0.35, 3.4, 0.35, 0x4d7c0f);
        b.box(bx, 4.4, bz, 2.0, 1.1, 2.0, 0x15803d);
      }
      return true;
    }

    case 'co4leticiaamazon': {
      // Calm tea-colored & emerald-reflecting Amazon oxbow river lagoon!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0f766e);
      b.box(0, 0.52, 1.4, 12.2, 0.12, 8.2, 0x115e59);
      // Lush flooded várzea rainforest riverbank along back & left
      b.box(0, 0.55, -4.1, 13.0, 1.1, 3.6, 0x14532d);
      b.box(-4.6, 0.55, -0.8, 3.6, 0.9, 5.2, 0x166534);
      // Towering 45-meter Ceiba rainforest canopy giants draped in emerald foliage!
      for (const [tx, tz, th] of [[-4.4, -3.6, 5.0], [-0.4, -4.2, 5.8], [3.8, -3.8, 4.8]]) {
        b.box(tx, 1.4, tz, 1.1, 1.2, 1.1, 0x78350f); // wide buttress roots
        b.box(tx, 2.6, tz, 0.65, th - 1.4, 0.65, 0x713f12);
        b.box(tx, 1.4 + th, tz, 3.6, 1.3, 3.2, 0x15803d);
        b.box(tx, 2.7 + th, tz, 2.4, 0.8, 2.2, 0x22c55e);
      }
      // Traditional Amazonian timber stilt house (maloca) overlooking the water
      b.box(-4.4, 0.6, 0.4, 2.2, 1.2, 2.0, 0x78350f); // stilts
      b.box(-4.4, 1.8, 0.4, 2.4, 1.1, 2.2, 0xd97706);
      b.box(-4.4, 2.9, 0.4, 2.8, 0.75, 2.6, 0x92400e); // thatched roof
      // GIANT FLOATING VICTORIA AMAZONICA LILY PADS with upturned rims & white blossoms!
      for (const [lx, lz, ls] of [[-1.6, 3.6, 1.9], [3.8, 3.8, 1.7], [4.4, 0.4, 1.5], [-0.8, 0.6, 1.6]]) {
        b.box(lx, 0.58, lz, ls, 0.16, ls, 0x22c55e);
        b.box(lx, 0.72, lz, ls * 0.75, 0.12, ls * 0.75, 0x16a34a);
        b.box(lx, 0.84, lz, 0.45, 0.3, 0.45, 0xfef9c3); // giant waterlily blossom
      }
      // ICONIC AMAZON PINK RIVER DOLPHINS (BOTOS) arcing gracefully above the lagoon!
      // Dolphin 1 (breaching center-right)
      b.box(1.4, 0.75, 2.4, 2.3, 0.65, 0.85, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.25 });
      b.box(2.7, 0.95, 2.4, 0.75, 0.35, 0.45, 0xf9a8d4); // slender river-dolphin beak
      b.box(0.2, 0.85, 2.4, 0.45, 0.55, 1.25, 0xec4899); // pink tail fluke
      b.box(1.4, 0.62, 2.4, 3.1, 0.14, 1.8, 0xe0f2fe, { opacity: 0.7 });
      // Dolphin 2 (smaller calf surfacing nearby)
      b.box(1.6, 0.68, -0.4, 1.5, 0.48, 0.65, 0xf9a8d4, { emissive: 0xf472b6, emissiveIntensity: 0.2 });
      return true;
    }

    // ==========================================
    // 🇨🇱 CHILE (+12)
    // ==========================================
    case 'cl4eltatiogeysers': {
      // High-altitude 4,320 m mineral-crusted Atacama geothermal basin floor
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x78716c);
      b.box(0, 0.65, 0.4, 11.8, 0.35, 10.2, 0xd6d3d1); // pale silica sinter apron
      // Jagged rust-and-snow Atacama Andes volcanic peaks encircling the dawn horizon!
      b.box(-3.8, 1.0, -4.4, 5.6, 3.4, 2.8, 0x7c2d12);
      b.box(-3.8, 4.4, -4.4, 3.0, 1.3, 1.8, 0xf8fafc);
      b.box(3.2, 1.0, -4.5, 6.0, 3.9, 2.6, 0x9a3412);
      b.box(3.2, 4.9, -4.5, 3.4, 1.5, 1.7, 0xffffff);
      // Boiling turquoise-cyan hot spring mineral pool ringed with golden-ochre sulfur!
      b.box(-2.8, 0.95, 2.6, 3.4, 0.2, 2.8, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.5 });
      b.box(-2.8, 1.02, 2.6, 3.9, 0.12, 3.3, 0xeab308, { opacity: 0.55 });
      // FIVE ERUPTING GEOTHERMAL SINTER CONES shooting towering sunlit white dawn steam columns!
      const geysers: [number, number, number][] = [
        [0.0, 0.4, 5.8],
        [3.4, 1.6, 4.6],
        [-3.8, -0.4, 4.2],
        [1.8, 3.4, 3.6],
        [-1.0, -1.8, 4.8],
      ];
      for (const [gx, gz, gh] of geysers) {
        // Crusty white-and-ochre silica sinter chimney
        b.box(gx, 1.0, gz, 1.45, 0.65, 1.45, 0xe7e5e4);
        b.box(gx, 1.65, gz, 0.9, 0.55, 0.9, 0xf59e0b);
        // Jetting boiling water core
        b.box(gx, 2.2, gz, 0.45, gh * 0.45, 0.45, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
        // Towering sunlit dawn steam cloud mushrooming into sub-zero Andean sky!
        b.box(gx, 2.2 + gh * 0.35, gz, 1.1, gh * 0.42, 1.1, 0xf8fafc, { opacity: 0.82 });
        b.box(gx + 0.25, 2.2 + gh * 0.72, gz, 1.75, 1.2, 1.5, 0xfef3c7, { opacity: 0.68 }); // golden sunrise tint!
      }
      return true;
    }

    case 'cl4chiloepalafitos': {
      // Tidal Patagonian fjord waters of the Castro estuary & muddy shore embankment
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.55, -3.6, 13.0, 1.65, 4.4, 0x57534e); // hillside waterfront street behind houses
      b.box(0, 2.2, -4.6, 13.0, 0.45, 2.4, 0x4d7c0f);
      // ROW OF FIVE ICONIC VIBRANTLY PAINTED CHILOÉ PALAFITOS ON TIMBER STILTS!
      const houses: [number, number, number, number][] = [
        [-4.6, 2.1, 0xef4444, 0xfef08a], // Crimson red with sunny yellow trim
        [-2.3, 2.1, 0xfacc15, 0x1d4ed8], // Bright canary yellow with cobalt trim
        [0.0, 2.1, 0x06b6d4, 0xf8fafc],  // Electric teal with crisp white trim
        [2.3, 2.1, 0x2563eb, 0xfb923c],  // Cobalt blue with orange trim
        [4.6, 2.1, 0x16a34a, 0xf43f5e],  // Emerald green with rose trim
      ];
      for (const [hx, hw, wallCol, accentCol] of houses) {
        // Tall weathered luma timber stilts standing straight in the tidal water!
        for (const sx of [-0.75, 0, 0.75]) {
          for (const sz of [-0.6, 1.4, 2.8]) {
            b.box(hx + sx, 0.55, sz, 0.22, 1.95, 0.22, 0x78350f);
          }
        }
        // Wooden balcony deck cantilevered over the estuary
        b.box(hx, 2.5, 1.0, hw, 0.22, 4.2, 0x92400e);
        // Two-story shingled Chilote wooden house body
        b.box(hx, 2.72, 0.6, hw - 0.14, 2.8, 3.2, wallCol);
        // Bright painted window frames & glowing warm interior windows
        b.box(hx - 0.4, 3.25, 2.24, 0.5, 0.7, 0.12, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.45 });
        b.box(hx + 0.4, 3.25, 2.24, 0.5, 0.7, 0.12, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.45 });
        b.box(hx, 4.35, 2.24, 0.7, 0.65, 0.12, accentCol);
        // Steep pitched corrugated Patagonian gable roof
        b.box(hx, 5.52, 0.6, hw, 0.55, 3.5, 0x475569);
        b.box(hx, 6.07, 0.6, hw * 0.62, 0.55, 3.5, 0x334155);
        b.box(hx, 6.62, 0.6, hw * 0.28, 0.4, 3.5, 0x1e293b);
        // Colorful shimmering reflection right on the water surface below!
        b.box(hx, 0.54, 4.0, hw * 0.75, 0.08, 1.8, wallCol, { opacity: 0.45 });
      }
      // Small wooden Chilote fishing boat moored beside the stilts
      b.box(-1.2, 0.65, 4.6, 1.6, 0.35, 0.75, 0xf8fafc);
      b.box(-1.2, 0.95, 4.6, 1.5, 0.18, 0.7, 0xdc2626);
      return true;
    }

    case 'cl4villarricavolcano': {
      // Deep sapphire Lake Villarrica & Pucón dark volcanic-sand waterfront in foreground
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x1d4ed8);
      b.box(0, 0.55, -1.2, 12.8, 0.75, 8.8, 0x166534); // lush Araucanía Lake District forest
      b.box(0, 0.55, 3.5, 12.8, 0.45, 1.2, 0x334155);  // Pucón black volcanic-sand beach
      // Tiny cozy Pucón timber lakeside lodges with warm glowing windows
      for (const lx of [-4.2, -2.6, 3.2, 4.6]) {
        b.box(lx, 1.0, 3.2, 1.0, 0.75, 0.9, 0x92400e);
        b.box(lx, 1.75, 3.2, 1.2, 0.4, 1.1, 0xdc2626);
        b.box(lx, 1.2, 3.68, 0.45, 0.3, 0.1, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.7 });
      }
      // TOWERING GLACIER-WRAPPED VOLCÁN VILLARRICA (2,847 m) WITH GLOWING SUMMIT LAVA LAKE!
      const cone: [number, number, number, number][] = [
        [8.6, 0.95, 0x292524, 1.3],
        [7.4, 0.95, 0x44403c, 2.25],
        [6.2, 0.95, 0xcbd5e1, 3.2],
        [5.1, 0.95, 0xe2e8f0, 4.15],
        [4.0, 0.95, 0xf1f5f9, 5.1],
        [3.0, 0.9, 0xf8fafc, 6.05],
        [2.1, 0.85, 0xffffff, 6.95],
      ];
      for (const [w, h, col, y] of cone) {
        b.box(0, y, -1.4, w, h, w * 0.92, col);
      }
      // Blazing fiery orange-red active lava crater glowing at the snowy summit!
      b.box(0, 7.8, -1.4, 1.4, 0.55, 1.3, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      b.box(0, 8.2, -1.4, 0.9, 0.35, 0.85, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      // Drifting glowing orange-lit volcanic steam plume curling off the crater!
      b.box(0.5, 8.65, -1.4, 1.1, 0.75, 1.0, 0xfdba74, { opacity: 0.75, emissive: 0xf97316, emissiveIntensity: 0.4 });
      b.box(1.6, 9.25, -1.4, 1.6, 0.7, 1.2, 0xe2e8f0, { opacity: 0.58 });
      return true;
    }

    case 'cl4osornovolcanopetrohue': {
      // Lush emerald Vicente Pérez Rosales rainforest & volcanic rock river basin
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x166534);
      // Iconic SYMMETRICAL GLACIAL CONE OF VOLCÁN OSORNO (2,652 m) towering behind!
      const osorno: [number, number, number, number][] = [
        [8.4, 0.9, 0x334155, 0.6],
        [7.0, 0.9, 0x475569, 1.5],
        [5.7, 0.9, 0xe2e8f0, 2.4],
        [4.5, 0.9, 0xf1f5f9, 3.3],
        [3.4, 0.9, 0xf8fafc, 4.2],
        [2.3, 0.85, 0xffffff, 5.1],
        [1.3, 0.8, 0xffffff, 5.95],
        [0.6, 0.55, 0xffffff, 6.75],
      ];
      for (const [w, h, col, y] of osorno) {
        b.box(0, y, -2.5, w, h, w * 0.75, col);
      }
      // SALTOS DEL PETROHUÉ — Jagged black volcanic basalt lava channels & roaring neon-turquoise falls!
      b.box(-3.6, 0.6, 2.8, 4.8, 1.4, 4.6, 0x1e293b); // black basalt shelf left
      b.box(3.8, 0.6, 2.8, 4.6, 1.4, 4.6, 0x1e293b);  // black basalt shelf right
      b.box(0.1, 0.6, 2.0, 1.6, 1.2, 2.2, 0x0f172a);  // central jagged lava rock divider
      // Electric turquoise glacial waterfalls surging through both basalt chutes!
      b.box(-1.2, 0.65, 2.8, 1.7, 1.15, 4.6, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.55 });
      b.box(1.5, 0.65, 2.8, 1.7, 1.15, 4.6, 0x14b8a6, { emissive: 0x2dd4bf, emissiveIntensity: 0.55 });
      // Churning white glacial rapids foam cascading into foreground pool
      b.box(0.1, 0.65, 4.7, 6.4, 0.35, 1.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.4 });
      b.box(-1.2, 1.0, 4.2, 1.5, 0.55, 1.0, 0xf0f9ff, { opacity: 0.85 });
      b.box(1.5, 1.0, 4.2, 1.5, 0.55, 1.0, 0xf0f9ff, { opacity: 0.85 });
      // Wooden viewing footbridge overlooking the turquoise falls
      b.box(4.2, 2.0, 3.2, 2.4, 0.25, 1.2, 0x92400e);
      return true;
    }

    case 'cl4manodeldesierto': {
      // Vast hyper-arid red-ochre gravel expanse of the Atacama Desert!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd97706);
      b.box(0, 0.65, 0, 12.2, 0.25, 11.0, 0xe59854);
      // Distant dry rust-red Atacama desert hills along the far horizon
      b.box(-3.6, 0.9, -4.8, 5.4, 1.4, 1.8, 0xb45309);
      b.box(3.2, 0.9, -4.9, 6.2, 1.8, 1.6, 0x9a3412);
      // Tire-track desert approach path curving past the sculpture
      b.box(-4.6, 0.91, 2.4, 0.5, 0.08, 7.2, 0x92400e);
      // ICONIC 11-METER LA MANO DEL DESIERTO — Colossal five-fingered hand rising from the sand!
      const sandStone = 0xe7d3b7;
      const sandShade = 0xd6bfa0;
      // Partially buried palm base emerging smoothly from Atacama sand
      b.box(0.2, 0.9, 0.6, 4.4, 1.9, 1.8, sandStone);
      b.box(0.2, 0.9, 0.6, 4.8, 0.7, 2.2, sandShade);
      // THUMB (angled outward on left)
      b.box(-2.3, 1.3, 1.1, 0.95, 2.2, 0.95, sandStone);
      b.box(-2.8, 3.3, 1.25, 0.85, 1.35, 0.85, sandStone);
      // INDEX FINGER (tall & slightly arched forward)
      b.box(-1.25, 2.8, 0.6, 0.88, 3.8, 0.88, sandStone);
      b.box(-1.25, 6.6, 0.75, 0.78, 1.1, 0.78, sandShade);
      // MIDDLE FINGER (tallest central spire at 11 m scale!)
      b.box(-0.15, 2.8, 0.5, 0.92, 4.6, 0.92, sandStone);
      b.box(-0.15, 7.4, 0.65, 0.82, 1.25, 0.82, sandShade);
      // RING FINGER
      b.box(0.95, 2.8, 0.6, 0.88, 4.1, 0.88, sandStone);
      b.box(0.95, 6.9, 0.75, 0.78, 1.1, 0.78, sandShade);
      // PINKY FINGER (shorter outer digit on right)
      b.box(1.98, 2.8, 0.8, 0.8, 3.0, 0.8, sandStone);
      b.box(1.98, 5.8, 0.92, 0.7, 0.95, 0.7, sandShade);
      // Sculpted fingernails & knuckle creases for crisp readability
      for (const [nx, ny, nz] of [[-1.25, 7.1, 1.16], [-0.15, 8.0, 1.08], [0.95, 7.4, 1.16], [1.98, 6.25, 1.3]]) {
        b.box(nx, ny, nz, 0.45, 0.45, 0.1, 0xf5efe6);
      }
      return true;
    }

    case 'cl4laucalakechungara': {
      // Ultra-high 4,517 m sapphire-blue mirror waters of Lake Chungará!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x1d4ed8);
      b.box(0, 0.53, 1.6, 12.2, 0.12, 7.8, 0x2563eb);
      // Golden Altiplano bofedal marsh & grassy shore along foreground
      b.box(0, 0.55, 4.5, 13.0, 0.45, 2.6, 0xca8a04);
      b.box(-3.6, 0.98, 4.6, 4.2, 0.2, 1.8, 0x65a30d); // emerald wetland cushion plants
      // SOARING 6,348 m VOLCÁN PARINACOTA (flawless snow-capped cone) + twin Pomerape!
      const pari: [number, number, number, number][] = [
        [7.6, 0.95, 0x7c2d12, 0.55],
        [6.3, 0.95, 0x9a3412, 1.5],
        [5.1, 0.95, 0xd6d3d1, 2.45],
        [3.9, 0.95, 0xf1f5f9, 3.4],
        [2.8, 0.95, 0xf8fafc, 4.35],
        [1.7, 0.9, 0xffffff, 5.3],
        [0.9, 0.6, 0xffffff, 6.2],
      ];
      for (const [w, h, col, y] of pari) {
        b.box(-1.2, y, -3.4, w, h, w * 0.7, col);
      }
      // Companion twin volcano Pomerape on the right
      b.box(4.2, 0.55, -3.6, 4.2, 2.4, 3.0, 0x78350f);
      b.box(4.2, 2.95, -3.6, 2.6, 1.8, 2.0, 0xf8fafc);
      // Crisp white snow-peak reflection shimmering upside down on Lake Chungará!
      b.box(-1.2, 0.56, 0.6, 3.2, 0.08, 2.2, 0xe0f2fe, { opacity: 0.55 });
      // Pink Andean Flamingos wading in the lake shallows & golden Vicuñas grazing on shore!
      for (const [fx, fz] of [[-2.6, 3.2], [-1.4, 3.6], [0.4, 3.1]]) {
        b.box(fx, 0.65, fz, 0.12, 0.75, 0.12, 0xf43f5e); // slender flamingo legs
        b.box(fx, 1.35, fz, 0.55, 0.38, 0.35, 0xf472b6); // pink body
        b.box(fx + 0.25, 1.65, fz, 0.16, 0.45, 0.16, 0xf9a8d4); // curved neck
      }
      // Wild golden-tan Altiplano Vicuñas on the shore
      for (const [vx, vz] of [[3.2, 4.4], [4.5, 4.7]]) {
        b.box(vx, 1.0, vz, 0.85, 0.55, 0.42, 0xd97706);
        b.box(vx + 0.32, 1.55, vz, 0.26, 0.6, 0.26, 0xf59e0b);
      }
      return true;
    }

    case 'cl4elquivalleytelescopes': {
      // Dramatic arid rust-red Elqui Andean canyon walls cradling a lush EMERALD VINEYARD FLOOR!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x9a3412);
      // Lush irrigated green pisco-grape vineyard valley floor running through foreground!
      b.box(0, 0.65, 2.2, 11.8, 0.35, 6.2, 0x15803d);
      // Crisp parallel emerald grape-vine trellis rows
      for (let vz = -0.2; vz <= 4.4; vz += 1.15) {
        b.box(0, 1.0, vz, 10.6, 0.55, 0.42, 0x22c55e);
        b.box(-2.4, 1.25, vz, 0.35, 0.28, 0.35, 0x7c3aed); // purple wine grape clusters
        b.box(2.6, 1.25, vz, 0.35, 0.28, 0.35, 0x9333ea);
      }
      // Winding blue Elqui River ribbon along the vineyards
      b.box(0, 0.72, 2.1, 12.6, 0.18, 0.65, 0x0ea5e9);
      // High arid Coquimbo observatory mountain ridge behind the valley!
      b.box(0, 0.65, -3.4, 12.6, 2.8, 4.4, 0xb45309);
      b.box(0, 3.45, -3.6, 9.6, 1.6, 3.4, 0x92400e);
      // GLEAMING WHITE ASTRONOMICAL OBSERVATORY DOMES (Cerro Tololo / Mamalluca)!
      // Main grand observatory dome at center-ridge
      b.box(0, 5.05, -3.6, 3.2, 1.5, 3.2, 0xf8fafc);
      b.box(0, 6.55, -3.6, 2.8, 1.15, 2.8, 0xe2e8f0);
      b.box(0, 7.7, -3.6, 1.8, 0.65, 1.8, 0xffffff);
      // Open telescope shutter slit & glowing starry sky-scan laser guide star!
      b.box(0, 6.55, -2.18, 0.65, 1.6, 0.22, 0x1e293b);
      b.box(0, 8.35, -3.6, 0.22, 2.2, 0.22, 0xfacc15, { emissive: 0xfef08a, emissiveIntensity: 0.95, opacity: 0.78 });
      // Twin flanking smaller observatory domes
      for (const dx of [-3.6, 3.6]) {
        b.box(dx, 5.05, -3.6, 1.9, 1.0, 1.9, 0xf8fafc);
        b.box(dx, 6.05, -3.6, 1.4, 0.7, 1.4, 0xe2e8f0);
      }
      return true;
    }

    case 'cl4sanrafaelglacier': {
      // Cold deep emerald-slate sea-level waters of Laguna San Rafael!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0f766e);
      b.box(0, 0.52, 2.0, 12.2, 0.12, 7.2, 0x0e7490);
      // Dark rocky green-moss Patagonian fjord walls framing the glacier mouth
      b.box(-5.6, 0.55, -2.6, 1.8, 4.8, 6.4, 0x334155);
      b.box(-5.6, 5.35, -2.6, 1.8, 0.75, 6.4, 0x15803d);
      b.box(5.6, 0.55, -2.6, 1.8, 4.8, 6.4, 0x334155);
      b.box(5.6, 5.35, -2.6, 1.8, 0.75, 6.4, 0x15803d);
      // MONUMENTAL 70-METER ELECTRIC-BLUE TIDEWATER GLACIER FACE!
      b.box(0, 0.55, -3.4, 9.8, 4.4, 4.8, 0xbae6fd);
      // Jagged crevassed sapphire & ice-blue vertical seracs along the calving wall!
      const seracs: [number, number, number, number][] = [
        [-3.8, -1.0, 1.7, 4.6],
        [-2.0, -0.7, 1.8, 5.5],
        [-0.2, -1.1, 1.9, 5.1],
        [1.6, -0.6, 1.7, 5.8],
        [3.4, -0.9, 1.8, 4.7],
      ];
      for (const [sx, sz, sw, sh] of seracs) {
        b.box(sx, 0.55, sz, sw, sh, 1.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
        b.box(sx, 0.55 + sh, sz, sw * 0.65, 0.85, 1.1, 0xf8fafc); // crisp white snow cap
      }
      // Deep glowing blue glacial ice cave archway right at waterline
      b.box(-0.2, 0.55, -0.1, 1.3, 1.8, 0.6, 0x0369a1, { emissive: 0x0284c7, emissiveIntensity: 0.5 });
      // SCULPTED FLOATING SAPPHIRE & WHITE ICEBERGS drifting across the lagoon!
      const bergs: [number, number, number, number][] = [
        [-3.2, 2.8, 2.2, 1.5],
        [2.6, 2.4, 2.5, 1.8],
        [-0.4, 4.2, 1.8, 1.2],
        [4.2, 4.4, 1.4, 1.0],
      ];
      for (const [bx, bz, bw, bh] of bergs) {
        b.box(bx, 0.5, bz, bw, bh * 0.55, bw * 0.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.3 });
        b.box(bx, 0.5 + bh * 0.55, bz, bw * 0.65, bh * 0.5, bw * 0.6, 0xe0f2fe);
      }
      // Red Patagonian expedition zodiac cruising safely near the icebergs!
      b.box(0.4, 0.62, 1.8, 1.2, 0.32, 0.65, 0xdc2626);
      return true;
    }

    case 'cl4islamagdalenapenguins': {
      // Windswept steel-blue Strait of Magellan ocean surrounding Isla Magdalena
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0369a1);
      // Low rolling grassy & sandy Patagonian island dome of Isla Magdalena!
      b.box(0, 0.55, 0, 10.6, 0.85, 9.4, 0xa8a29e); // pebble beach ring
      b.box(0, 1.4, -0.4, 9.2, 1.0, 7.8, 0x65a30d); // windswept green island slope
      b.box(0, 2.4, -1.4, 6.2, 1.0, 5.0, 0x4d7c0f); // lighthouse hill crest
      // HISTORIC 1902 RED-AND-WHITE STRAIT OF MAGELLAN LIGHTHOUSE & KEEPER'S HOUSE!
      b.box(0, 3.4, -1.8, 2.6, 1.5, 2.0, 0xf8fafc); // keeper's cottage
      b.box(0, 4.9, -1.8, 2.9, 0.5, 2.3, 0xdc2626); // bright red roof
      b.box(0, 4.9, -1.8, 1.25, 2.5, 1.25, 0xffffff); // lighthouse tower
      b.box(0, 5.8, -1.8, 1.32, 0.55, 1.32, 0xdc2626); // iconic red band
      b.box(0, 7.4, -1.8, 1.0, 0.75, 1.0, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 }); // glowing beacon
      b.box(0, 8.15, -1.8, 1.2, 0.45, 1.2, 0xb91c1c);
      // BUSTLING COLONY OF TUXEDOED MAGELLANIC PENGUINS waddling everywhere!
      const penguins: [number, number, number][] = [
        [-3.4, 2.4, 1.8], [-2.2, 2.4, 2.6], [-0.8, 2.4, 2.2], [0.6, 2.4, 2.8],
        [2.0, 2.4, 2.0], [3.2, 2.4, 2.5], [-3.8, 1.4, 3.6], [-1.6, 1.4, 3.9],
        [1.4, 1.4, 3.8], [3.6, 1.4, 3.5], [-2.6, 3.4, -0.2], [2.6, 3.4, -0.4],
      ];
      for (const [px, py, pz] of penguins) {
        b.box(px, py, pz, 0.42, 0.78, 0.38, 0x0f172a); // black penguin back & head
        b.box(px, py + 0.08, pz + 0.14, 0.3, 0.5, 0.16, 0xffffff); // crisp white tuxedo belly!
        b.box(px, py + 0.56, pz + 0.22, 0.14, 0.12, 0.16, 0x334155); // beak
      }
      return true;
    }

    case 'cl4chiloewoodenchurches': {
      // Historic Plaza de Armas cobblestone square of Castro, Chiloé!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8);
      b.box(0, 0.65, 2.8, 11.6, 0.25, 4.6, 0x65a30d); // plaza lawn garden
      b.box(0, 0.68, 2.8, 3.2, 0.26, 4.8, 0xd6d3d1); // paved central church walkway
      // ICONIC SAFFRON-YELLOW & LILAC IGLESIA SAN FRANCISCO DE CASTRO (UNESCO)!
      const yellow = 0xfacc15;
      const lilac = 0x9333ea;
      const orange = 0xea580c;
      // Main wooden basilica nave clad in corrugated & shingled timber
      b.box(0, 0.9, -1.4, 6.2, 3.6, 6.8, yellow);
      // Classic five-arched Chilote boatbuilder entrance portico along front facade!
      b.box(0, 0.9, 2.0, 6.2, 1.8, 0.9, lilac);
      for (const ax of [-2.0, -1.0, 0, 1.0, 2.0]) {
        b.box(ax, 0.9, 2.15, 0.65, 1.35, 0.75, 0x1e293b);
      }
      // Vibrant purple cornice trim & triangular central pediment gable
      b.box(0, 4.5, -1.4, 6.5, 0.4, 7.1, lilac);
      b.box(0, 4.9, -1.6, 5.2, 1.2, 6.6, orange); // warm gabled roof
      b.box(0, 6.1, -1.6, 3.2, 0.9, 6.6, 0xc2410c);
      // Central lilac rose-window gable
      b.box(0, 4.9, 2.05, 2.4, 1.7, 0.35, yellow);
      b.box(0, 5.35, 2.25, 0.9, 0.9, 0.14, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      // SOARING TWIN 42-METER NEO-GOTHIC WOODEN BELL TOWERS!
      for (const tx of [-2.35, 2.35]) {
        b.box(tx, 4.9, 1.5, 1.55, 2.2, 1.55, yellow);
        b.box(tx, 5.5, 2.3, 0.6, 1.1, 0.14, lilac);
        b.box(tx, 7.1, 1.5, 1.25, 1.6, 1.25, lilac); // octagonal timber belfry tier
        b.box(tx, 8.7, 1.5, 0.85, 1.35, 0.85, orange); // tapered wooden steeple
        b.box(tx, 10.05, 1.5, 0.35, 1.1, 0.35, 0xf8fafc); // white spire finial & cross
      }
      // Small bright green Chiloé plaza trees flanking the walkway
      for (const tx of [-4.4, 4.4]) {
        b.box(tx, 0.9, 3.2, 0.4, 1.4, 0.4, 0x78350f);
        b.box(tx, 2.3, 3.2, 1.5, 1.3, 1.5, 0x15803d);
      }
      return true;
    }

    case 'cl4cajondelmaipoyeso': {
      // Luminous glacier-turquoise high-Andean reservoir of Embalse el Yeso (2,500 m)!
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.35 });
      b.box(0, 0.52, 0.2, 10.4, 0.12, 8.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.25 });
      // Towering stark brown-grey & snow-striped Central Andes Cordillera walls!
      b.box(-4.6, 0.55, -2.4, 3.8, 4.4, 6.8, 0x78716c);
      b.box(-4.8, 4.95, -2.6, 2.8, 1.9, 5.4, 0xf8fafc); // snowy Andean ridge left
      b.box(4.6, 0.55, -2.2, 3.8, 4.8, 7.2, 0x57534e);
      b.box(4.8, 5.35, -2.4, 2.8, 2.1, 5.6, 0xffffff); // snowy Andean ridge right
      b.box(0, 0.55, -4.6, 7.6, 3.8, 2.4, 0x64748b);
      b.box(0, 4.35, -4.7, 5.4, 2.2, 1.8, 0xf8fafc); // towering glacier-crested Cordillera headwall
      // Iconic 62-meter stepped rock-fill EMBALSE EL YESO DAM WALL spanning the front gorge!
      b.box(0, 0.55, 3.8, 10.4, 1.9, 1.8, 0xa8a29e);
      b.box(0, 0.55, 4.7, 9.8, 1.1, 1.0, 0x78716c); // sloped downstream rock-fill apron
      b.box(0, 2.45, 3.8, 10.6, 0.25, 1.2, 0xd6d3d1); // crest service road atop dam
      // Turquoise overflow spillway chute pouring into the Yeso River below
      b.box(2.6, 0.55, 4.7, 1.3, 1.75, 1.1, 0x22d3ee, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      // Winding alpine mountain road hugging the left cliffside
      b.box(-3.1, 1.35, 1.2, 0.9, 0.25, 4.4, 0xd97706);
      return true;
    }

    case 'cl4conguillioaraucaria': {
      // Black basalt volcanic lava floor & crystal turquoise Laguna Conguillío!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x292524); // ancient dark lava flow floor
      b.box(2.4, 0.58, 2.2, 6.8, 0.16, 5.8, 0x06b6d4, { emissive: 0x14b8a6, emissiveIntensity: 0.35 }); // emerald-blue lagoon
      b.box(-3.6, 0.6, 1.6, 5.4, 0.45, 7.4, 0x3f3f46); // rocky moss-and-ash forest bench
      // Towering 3,125 m smoking snow cone of VOLCÁN LLAIMA rising behind the lagoon!
      b.box(1.8, 0.6, -3.4, 7.4, 1.6, 4.4, 0x44403c);
      b.box(1.8, 2.2, -3.5, 5.6, 1.6, 3.4, 0xe2e8f0);
      b.box(1.8, 3.8, -3.6, 3.8, 1.5, 2.4, 0xf8fafc);
      b.box(1.8, 5.3, -3.6, 2.2, 1.1, 1.6, 0xffffff);
      // Soft volcanic steam plume drifting from Volcán Llaima's summit
      b.box(2.2, 6.4, -3.6, 1.1, 0.8, 1.0, 0xe2e8f0, { opacity: 0.65 });
      b.box(3.1, 7.0, -3.6, 1.5, 0.7, 1.1, 0xf1f5f9, { opacity: 0.45 });
      // ANCIENT PREHISTORIC ARAUCARIA (MONKEY-PUZZLE) TREES with iconic umbrella crowns!
      const araucarias: [number, number, number, number][] = [
        [-4.4, 1.0, 4.4, 2.6],
        [-2.0, 3.2, 5.0, 3.0],
        [-4.6, 4.0, 3.8, 2.2],
        [-2.2, -0.8, 4.6, 2.6],
        [4.8, 3.6, 3.6, 2.1],
      ];
      for (const [ax, az, ah, aw] of araucarias) {
        // Tall straight prehistoric scaly trunk
        b.box(ax, 1.0, az, 0.46, ah, 0.46, 0x57534e);
        // Sculptural horizontal upswept tiered monkey-puzzle umbrella branches!
        b.box(ax, 1.0 + ah * 0.68, az, aw * 0.82, 0.35, 0.55, 0x166534);
        b.box(ax, 1.0 + ah * 0.68, az, 0.55, 0.35, aw * 0.82, 0x166534);
        b.box(ax, 1.0 + ah * 0.88, az, aw, 0.42, aw * 0.86, 0x15803d); // broad flat umbrella crown!
        b.box(ax, 1.0 + ah * 0.98, az, aw * 0.72, 0.38, aw * 0.68, 0x16a34a);
      }
      // Autumn red-and-gold Nothofagus ñirre understory shrubs contrasting with dark evergreens
      b.box(-3.2, 1.05, 2.4, 1.2, 0.75, 1.1, 0xdc2626);
      b.box(-0.6, 1.05, 4.2, 1.1, 0.65, 1.0, 0xf59e0b);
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
