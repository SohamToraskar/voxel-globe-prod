import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Boutique & Island Microstates Part 1 (56 models):
// Hong Kong, Macao, Puerto Rico, Saint Lucia, Barbados, Curaçao, Monaco, Luxembourg
export function buildBoutiquePart1VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // HONG KONG (7)
    // ==========================================
    case 'hkvictoriapeak': {
      b.box(0, 0, 3.6, 13.0, 0.55, 4.6, 0x0369a1); // Victoria Harbour edge
      // Steep forested emerald Peak mountainside!
      b.box(0, 0, -1.6, 13.0, 1.4, 7.2, 0x15803d);
      b.box(0, 1.4, -2.4, 10.6, 1.8, 5.4, 0x166534);
      b.box(0, 3.2, -3.0, 8.2, 1.8, 4.0, 0x14532d);
      // Iconic wok-shaped curving Peak Tower perched on summit!
      b.box(0, 5.0, -3.0, 4.6, 1.6, 2.4, 0xe2e8f0);
      b.box(0, 6.6, -3.0, 6.4, 0.7, 2.8, 0xcbd5e1);
      b.box(-3.1, 7.1, -3.0, 1.4, 0.8, 2.8, 0x94a3b8); // flared left wok wing
      b.box(3.1, 7.1, -3.0, 1.4, 0.8, 2.8, 0x94a3b8); // flared right wok wing
      b.box(0, 7.3, -3.0, 6.0, 0.25, 2.4, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 }); // Sky Terrace glow
      // Classic green Peak Tram climbing diagonal funicular rail!
      for (let i = 0; i < 5; i++) {
        b.box(-2.8 + i * 0.5, 0.8 + i * 0.85, 1.4 - i * 0.7, 0.8, 0.25, 0.8, 0x475569);
      }
      b.box(-1.6, 3.1, 0.1, 1.25, 0.95, 1.6, 0x15803d);
      b.box(-1.6, 3.55, 0.1, 1.3, 0.32, 1.4, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Distant mini Central skyline towers along waterfront!
      b.box(3.8, 0.55, 2.4, 1.2, 3.4, 1.2, 0x38bdf8);
      b.box(5.2, 0.55, 2.8, 1.0, 2.6, 1.0, 0x94a3b8);
      return true;
    }

    case 'hktiantanbuddha': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x166534); // Misty Lantau mountain ridge
      // 268 ceremonial granite steps ascending to the altar!
      for (let s = 0; s < 5; s++) {
        b.box(0, 0.7 + s * 0.45, 4.4 - s * 0.8, 3.4, 0.45, 0.9, 0xd6d3d1);
      }
      // Three-tiered Temple-of-Heaven inspired circular/octagonal lotus pedestal!
      b.box(0, 0.7, -1.0, 8.6, 1.4, 7.2, 0xe7e5e4);
      b.box(0, 2.1, -1.0, 6.8, 1.1, 5.8, 0xd6d3d1);
      b.box(0, 3.2, -1.0, 5.0, 0.8, 4.4, 0xf59e0b); // golden lotus petals!
      // Towering 34 m patina-bronze seated Tian Tan Big Buddha!
      b.box(0, 4.0, -1.0, 4.2, 1.5, 3.2, 0x4d7c6f); // crossed lotus legs
      b.box(0, 5.5, -1.0, 3.2, 2.4, 2.2, 0x3f6e61); // bronze torso & draped robe
      b.box(1.9, 6.2, -0.5, 0.75, 1.4, 0.75, 0x4d7c6f); // raised blessing right hand!
      b.box(-1.8, 5.6, -0.7, 0.75, 1.1, 0.75, 0x4d7c6f); // resting left hand
      b.box(0, 7.9, -1.0, 1.75, 1.75, 1.75, 0x4d7c6f); // serene bronze head
      b.box(0, 9.65, -1.0, 0.9, 0.55, 0.9, 0x335c50); // ushnisha crown
      // Offering deva bronze statues flanking the terrace!
      for (const sx of [-3.4, 3.4]) {
        b.box(sx, 2.1, 1.2, 0.75, 1.5, 0.75, 0x92400e);
      }
      return true;
    }

    case 'hkboctower': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x334155); // Central plaza & garden terrace
      b.box(0, 0.7, 0, 8.4, 1.0, 7.6, 0xd6d3d1); // Granite podium
      // I. M. Pei's 4 ascending triangular bamboo glass prisms!
      b.box(-1.6, 1.7, 1.6, 3.0, 4.4, 3.0, 0x0284c7); // Quadrant 1 (lowest)
      b.box(1.6, 1.7, 1.6, 3.0, 7.2, 3.0, 0x0369a1); // Quadrant 2
      b.box(-1.6, 1.7, -1.6, 3.0, 10.0, 3.0, 0x0ea5e9); // Quadrant 3
      b.box(1.6, 1.7, -1.6, 3.0, 12.6, 3.0, 0x38bdf8); // Quadrant 4 (highest)
      // Glowing silver-white X-braced diagonal exoskeleton ribs!
      for (let i = 0; i < 6; i++) {
        b.box(0, 2.8 + i * 1.75, 3.15, 6.2 - i * 0.5, 0.24, 0.14, 0xf8fafc, { emissive: 0xe0f2fe, emissiveIntensity: 0.55 });
        b.box(3.15, 2.8 + i * 1.75, 0, 0.14, 0.24, 6.2 - i * 0.5, 0xf8fafc, { emissive: 0xe0f2fe, emissiveIntensity: 0.55 });
      }
      // Twin needle broadcast spires atop the highest prism!
      b.box(1.0, 14.3, -1.6, 0.26, 3.0, 0.26, 0xe2e8f0);
      b.box(2.2, 14.3, -1.6, 0.26, 3.0, 0.26, 0xe2e8f0);
      b.box(1.6, 17.2, -1.6, 0.35, 0.35, 0.35, 0xef4444, { emissive: 0xef4444, emissiveIntensity: 0.9 });
      return true;
    }

    case 'hkharbourjunk': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0c4a6e); // Deep night Victoria Harbour
      // Neon-lit Hong Kong skyline silhouette along the rear waterfront!
      const towers: [number, number, number, number][] = [
        [-4.6, 4.6, 1.4, 0x1e293b],
        [-2.8, 6.2, 1.5, 0x0f172a],
        [-0.8, 5.2, 1.4, 0x1e3a8a],
        [1.2, 7.0, 1.5, 0x0f172a],
        [3.2, 5.4, 1.4, 0x1e293b],
        [4.8, 4.2, 1.2, 0x334155],
      ];
      for (const [tx, th, tw, col] of towers) {
        b.box(tx, 0.65, -4.4, tw, th, 1.4, col);
        b.box(tx, 0.65 + th - 0.5, -3.65, tw * 0.75, 0.25, 0.14, 0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 0.85 });
      }
      // Iconic handcrafted wooden Chinese junk boat (Aqua Luna)!
      b.box(0, 0.65, 1.8, 6.4, 1.1, 2.2, 0x78350f);
      b.box(-2.8, 1.3, 1.8, 1.6, 1.1, 2.0, 0x92400e); // high stern poop deck
      b.box(2.8, 1.2, 1.8, 1.2, 0.8, 1.6, 0x92400e); // upturned prow
      // Three billowing crimson batten-ribbed Chinese lug sails!
      b.box(-1.6, 1.75, 1.8, 0.24, 5.4, 0.24, 0x451a03);
      b.box(0.8, 1.75, 1.8, 0.24, 6.4, 0.24, 0x451a03);
      b.box(-1.6, 2.6, 2.0, 2.2, 3.8, 0.26, 0xdc2626);
      b.box(0.8, 2.7, 2.0, 2.6, 4.6, 0.26, 0xef4444);
      // Horizontal dark bamboo battens across crimson sails!
      for (let r = 0; r < 4; r++) {
        b.box(0.8, 3.2 + r * 1.0, 2.15, 2.7, 0.14, 0.12, 0x451a03);
        b.box(-1.6, 3.1 + r * 0.9, 2.15, 2.3, 0.14, 0.12, 0x451a03);
      }
      return true;
    }

    case 'hkstarferry': {
      b.box(0, 0, 2.6, 13.0, 0.55, 6.6, 0x0284c7); // Victoria Harbour waters
      b.box(0, 0, -3.0, 13.0, 1.0, 5.2, 0xcbd5e1); // Tsim Sha Tsui granite waterfront promenade
      // Historic 1915 Edwardian red-brick & white-granite Clock Tower!
      b.box(-3.2, 1.0, -2.6, 2.8, 1.8, 2.8, 0xe2e8f0); // granite base
      b.box(-3.2, 2.8, -2.6, 2.4, 5.2, 2.4, 0xb91c1c); // red brick shaft
      b.box(-3.2, 8.0, -2.6, 2.7, 1.5, 2.7, 0xf8fafc); // white clockface belfry
      b.box(-3.2, 8.45, -1.2, 1.1, 1.1, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 }); // glowing clock dial
      b.box(-3.2, 9.5, -2.6, 2.0, 1.2, 2.0, 0x991b1b); // pyramidal cupola
      b.box(-3.2, 10.7, -2.6, 0.35, 1.8, 0.35, 0x94a3b8); // lightning spire
      // Star Ferry Pier green canopy!
      b.box(2.2, 1.0, -1.6, 5.4, 1.8, 2.4, 0xf8fafc);
      b.box(2.2, 2.8, -1.6, 5.8, 0.45, 2.8, 0x15803d);
      // Iconic green-and-cream double-ended Star Ferry gliding past!
      b.box(1.8, 0.55, 2.6, 6.0, 0.95, 2.2, 0x166534); // dark green lower hull
      b.box(1.8, 1.5, 2.6, 5.2, 1.15, 2.0, 0xf8fafc); // cream upper passenger deck
      b.box(1.8, 2.65, 2.6, 4.6, 0.32, 1.8, 0x15803d); // green roof
      b.box(1.8, 2.97, 2.6, 0.8, 1.1, 0.8, 0xfacc15); // yellow funnel with star!
      return true;
    }

    case 'hktemplestreet': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x1e293b); // Night market asphalt avenue
      // Flanking Cantonese tenement buildings on left & right!
      b.box(-4.6, 0.65, -0.4, 3.2, 8.2, 10.4, 0x334155);
      b.box(4.6, 0.65, -0.4, 3.2, 8.6, 10.4, 0x1e293b);
      // Dramatic glowing cantilevered Hong Kong NEON signs spanning over the street!
      b.box(-1.4, 6.6, -2.2, 4.4, 1.35, 0.35, 0xec4899, { emissive: 0xec4899, emissiveIntensity: 0.9 }); // magenta neon!
      b.box(1.5, 5.0, 0.4, 4.2, 1.25, 0.35, 0x06b6d4, { emissive: 0x06b6d4, emissiveIntensity: 0.9 }); // electric cyan neon!
      b.box(-1.2, 3.6, 2.6, 3.8, 1.15, 0.35, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 }); // warm gold neon!
      b.box(1.6, 7.6, -3.4, 3.6, 1.1, 0.35, 0x22c55e, { emissive: 0x22c55e, emissiveIntensity: 0.85 }); // jade neon!
      // Glowing red Temple Street ceremonial archway at end!
      b.box(-2.2, 0.65, -4.6, 0.65, 4.4, 0.65, 0xdc2626);
      b.box(2.2, 0.65, -4.6, 0.65, 4.4, 0.65, 0xdc2626);
      b.box(0, 4.8, -4.6, 5.6, 0.9, 0.9, 0x15803d);
      // Bustling red-canopy market stalls & glowing paper lanterns below!
      for (const [sx, sz] of [[-1.8, 2.2], [-1.8, -0.8], [1.8, 2.2], [1.8, -0.8]]) {
        b.box(sx, 0.65, sz, 1.8, 1.3, 2.0, 0xfef3c7);
        b.box(sx, 1.95, sz, 2.1, 0.35, 2.2, 0xdc2626);
      }
      return true;
    }

    case 'hktaiostilts': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0d9488); // Emerald tidal creek water
      b.box(0, 0, -4.4, 13.0, 3.4, 3.0, 0x166534); // Lush Lantau hillside backdrop
      // Wooden pang uk stilt houses standing over water on dark pilings!
      const houses: [number, number, number, number][] = [
        [-4.2, -0.6, 2.6, 0x78716c],
        [-4.0, 2.6, 2.4, 0x92400e],
        [4.0, -0.8, 2.8, 0x64748b],
        [4.2, 2.4, 2.5, 0xa16207],
      ];
      for (const [hx, hz, hw, col] of houses) {
        // Stilt pilings
        b.box(hx - 0.8, 0.6, hz - 0.8, 0.25, 1.4, 0.25, 0x451a03);
        b.box(hx + 0.8, 0.6, hz - 0.8, 0.25, 1.4, 0.25, 0x451a03);
        b.box(hx - 0.8, 0.6, hz + 0.8, 0.25, 1.4, 0.25, 0x451a03);
        b.box(hx + 0.8, 0.6, hz + 0.8, 0.25, 1.4, 0.25, 0x451a03);
        // Wooden platform & house cabin
        b.box(hx, 2.0, hz, hw + 0.4, 0.22, 2.4, 0xd6a674);
        b.box(hx, 2.22, hz, hw, 1.7, 2.0, col);
        b.box(hx, 3.92, hz, hw + 0.3, 0.35, 2.3, 0x475569); // corrugated tin roof
      }
      // Arched wooden village footbridge connecting both banks!
      b.box(0, 2.4, -1.2, 5.6, 0.32, 1.2, 0xd97706);
      // Traditional fishing sampan boat gliding down the creek!
      b.box(0, 0.6, 2.4, 1.2, 0.55, 3.2, 0x92400e);
      b.box(0, 1.15, 2.4, 1.0, 0.5, 1.4, 0x0284c7);
      return true;
    }

    // ==========================================
    // MACAO (7)
    // ==========================================
    case 'macaostpauls': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x94a3b8); // Historic granite plaza
      // Sweeping 68-step ceremonial granite stairway!
      for (let s = 0; s < 6; s++) {
        b.box(0, 0.7 + s * 0.42, 4.5 - s * 0.85, 9.2 - s * 0.3, 0.42, 0.95, s % 2 === 0 ? 0xe7e5e4 : 0xd6d3d1);
      }
      // Iconic 5-tier carved granite Jesuit Baroque facade (free-standing ruin wall)!
      b.box(0, 3.2, -2.0, 8.6, 2.4, 1.1, 0xd6cfc2); // Ground tier with 3 arched doors
      for (const dx of [-2.5, 0, 2.5]) {
        b.box(dx, 3.2, -1.4, 1.2, 1.8, 0.25, 0x1e293b);
      }
      b.box(0, 5.6, -2.0, 8.2, 2.2, 1.0, 0xe7dfd1); // Tier 2 with niches
      for (const cx of [-3.4, -1.7, 0, 1.7, 3.4]) {
        b.box(cx, 5.6, -1.42, 0.36, 2.2, 0.26, 0xb8ad9e); // Corinthian pilasters
      }
      b.box(0, 7.8, -2.0, 6.2, 2.0, 0.95, 0xd6cfc2); // Tier 3 scrolled volutes
      b.box(0, 9.8, -2.0, 4.0, 1.6, 0.88, 0xe7dfd1); // Tier 4
      b.box(0, 11.4, -2.0, 2.2, 1.1, 0.8, 0xd6cfc2); // Triangular pediment apex
      b.box(0, 12.5, -2.0, 0.32, 1.2, 0.32, 0x78350f); // bronze cross
      b.box(0, 13.1, -2.0, 0.9, 0.26, 0.26, 0x78350f);
      return true;
    }

    case 'macaograndlisboa': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x1e293b); // Nam Van night plaza
      // Iconic spherical LED Egg Dome base!
      b.box(0, 0.7, 0.4, 6.6, 1.2, 5.8, 0xf59e0b);
      b.box(0, 1.9, 0.4, 7.2, 2.4, 6.4, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 4.3, 0.4, 5.4, 1.0, 4.8, 0xf59e0b);
      // Soaring golden lotus-feather skyscraper blooming out of the dome!
      b.box(0, 5.3, -0.4, 3.4, 2.4, 2.4, 0xd97706);
      b.box(0, 7.7, -0.4, 4.8, 2.6, 2.6, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.45 });
      b.box(0, 10.3, -0.4, 6.2, 2.4, 2.4, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.5 }); // flaring lotus petals!
      b.box(0, 12.7, -0.4, 4.2, 1.8, 2.0, 0xfacc15);
      b.box(0, 14.5, -0.4, 2.2, 1.4, 1.6, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.7 });
      b.box(0, 15.9, -0.4, 0.45, 2.4, 0.45, 0xf8fafc); // crown needle spire
      return true;
    }

    case 'macaotower': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0369a1); // Pearl River Estuary waterfront
      b.box(0, 0.65, -0.6, 7.6, 1.0, 7.0, 0xcbd5e1); // Waterfront convention podium
      // Slender concrete observation shaft!
      b.box(0, 1.65, -0.6, 1.7, 9.2, 1.7, 0xe2e8f0);
      // Four vertical rib fins along shaft
      b.box(0, 1.65, 0.35, 0.4, 9.0, 0.35, 0x94a3b8);
      b.box(0, 1.65, -1.55, 0.4, 9.0, 0.35, 0x94a3b8);
      // Multi-tiered cantilevered glass Skywalk X & Bungee Pod (233 m)!
      b.box(0, 10.85, -0.6, 4.8, 0.7, 4.8, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      b.box(0, 11.55, -0.6, 5.4, 1.3, 5.4, 0x0ea5e9, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      b.box(0, 12.85, -0.6, 4.2, 0.7, 4.2, 0xe2e8f0);
      // Tall white-and-red 338 m steel telecommunications spire!
      b.box(0, 13.55, -0.6, 0.85, 2.4, 0.85, 0xf8fafc);
      b.box(0, 15.95, -0.6, 0.38, 2.8, 0.38, 0xdc2626);
      b.box(0, 18.75, -0.6, 0.42, 0.42, 0.42, 0xef4444, { emissive: 0xef4444, emissiveIntensity: 1.0 });
      return true;
    }

    case 'macaosenado': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xf8fafc); // White limestone plaza base
      // Iconic black-and-white Portuguese calçada wave cobblestone bands!
      for (let z = -4.2; z <= 4.6; z += 1.6) {
        for (let x = -5.4; x <= 5.4; x += 1.8) {
          const waveZ = z + (Math.round(x) % 2 === 0 ? 0.35 : -0.35);
          b.box(x, 0.65, waveZ, 1.5, 0.14, 0.65, 0x1e293b);
        }
      }
      // Buttercup-yellow St. Dominic's & pastel Portuguese colonnade facades!
      b.box(0, 0.75, -4.0, 5.2, 5.2, 2.2, 0xfacc15); // Yellow St. Dominic facade
      b.box(0, 5.95, -4.0, 4.4, 1.1, 2.0, 0xf8fafc); // Crisp white pediment
      b.box(-4.4, 0.75, -3.6, 3.2, 4.2, 2.4, 0xfb7185); // Coral-pink colonial mansion
      b.box(4.4, 0.75, -3.6, 3.2, 4.2, 2.4, 0x6ee7b7); // Mint-green colonial mansion
      // Central celestial globe fountain in Senado Square!
      b.box(0, 0.75, 1.4, 2.8, 0.65, 2.8, 0x38bdf8);
      b.box(0, 1.4, 1.4, 0.9, 1.2, 0.9, 0xf8fafc);
      b.box(0, 2.6, 1.4, 1.1, 1.1, 1.1, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.4 });
      return true;
    }

    case 'macaoamatemple': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x78716c); // Barra Hill granite courtyard
      // Giant coastal granite boulders behind the sanctuary!
      b.box(-3.6, 0.7, -3.4, 4.2, 4.8, 3.6, 0xa8a29e);
      b.box(3.4, 0.7, -3.8, 4.6, 5.6, 3.4, 0x78716c);
      // Crimson ceremonial Ming entrance archway!
      b.box(-2.2, 0.7, 3.6, 0.7, 3.4, 0.7, 0xdc2626);
      b.box(2.2, 0.7, 3.6, 0.7, 3.4, 0.7, 0xdc2626);
      b.box(0, 3.8, 3.6, 6.2, 0.85, 1.2, 0x15803d); // emerald curved tile gate roof
      // Lower & Upper tiered Southern Chinese temple pavilions!
      b.box(0, 0.7, -0.4, 6.0, 2.8, 3.4, 0xfef3c7);
      b.box(0, 3.5, -0.4, 7.2, 0.85, 4.2, 0x15803d); // sweeping emerald roof
      b.box(0, 4.35, -0.4, 6.2, 0.4, 1.0, 0xfacc15); // golden ridge dragons
      // Upper hillside Hall of Guanyin!
      b.box(0, 4.2, -3.6, 4.4, 2.4, 2.6, 0xdc2626);
      b.box(0, 6.6, -3.6, 5.6, 0.8, 3.4, 0x16a34a);
      // Glowing red hanging incense coils!
      b.box(-1.6, 2.4, 1.8, 0.65, 0.65, 0.65, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.5 });
      b.box(1.6, 2.4, 1.8, 0.65, 0.65, 0.65, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.5 });
      return true;
    }

    case 'macaocotaicanals': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xfef3c7); // Venetian marble promenade
      // Turquoise Grand Canal winding through the plaza!
      b.box(0, 0.65, 1.8, 13.0, 0.22, 3.4, 0x06b6d4);
      // Arched white marble Rialto-style canal footbridge!
      b.box(0.6, 0.87, 1.8, 2.4, 1.1, 3.8, 0xf8fafc);
      b.box(0.6, 1.97, 1.8, 2.6, 0.5, 4.0, 0xf59e0b);
      // Sleek dark Venetian gondola gliding down the turquoise canal!
      b.box(-3.2, 0.87, 2.0, 3.2, 0.45, 0.85, 0x0f172a);
      b.box(-3.2, 1.32, 2.0, 0.9, 0.45, 0.65, 0xdc2626);
      // Grand Renaissance Venetian palazzo & towering brick-red Campanile!
      b.box(1.4, 0.65, -3.2, 8.8, 4.2, 3.4, 0xfde68a);
      b.box(1.4, 4.85, -3.2, 4.2, 1.6, 2.8, 0x38bdf8); // Renaissance dome
      b.box(-4.2, 0.65, -3.2, 2.2, 8.4, 2.2, 0xb91c1c); // St. Mark's Campanile tower!
      b.box(-4.2, 9.05, -3.2, 2.4, 1.4, 2.4, 0xfef3c7); // Belfry arches
      b.box(-4.2, 10.45, -3.2, 1.6, 2.0, 1.6, 0xd97706); // Golden pyramid spire
      return true;
    }

    case 'macaotaipacoloane': {
      b.box(0, 0, 2.8, 13.0, 0.55, 6.0, 0x0d9488); // Taipa lotus wetland pond
      b.box(0, 0, -2.6, 13.0, 0.9, 6.2, 0xd6d3d1); // Cobblestone heritage promenade
      // Green lotus pads & pink lotus flowers on the pond!
      for (const [lx, lz] of [[-3.8, 2.8], [-1.2, 3.6], [2.0, 2.6], [4.2, 3.4]]) {
        b.box(lx, 0.55, lz, 1.3, 0.14, 1.3, 0x16a34a);
        b.box(lx, 0.69, lz, 0.45, 0.35, 0.45, 0xf472b6);
      }
      // Three iconic 1921 mint-green Macanese-Portuguese Taipa Villas!
      for (const vx of [-4.0, 0, 4.0]) {
        b.box(vx, 0.9, -2.4, 3.2, 3.2, 3.0, 0x6ee7b7); // mint green stucco
        b.box(vx, 2.2, -0.85, 2.6, 0.25, 0.2, 0xf8fafc); // white balcony trim
        b.box(vx - 0.8, 2.6, -0.85, 0.6, 0.9, 0.16, 0xf8fafc); // white louvered shutters
        b.box(vx + 0.8, 2.6, -0.85, 0.6, 0.9, 0.16, 0xf8fafc);
        b.box(vx, 4.1, -2.4, 3.6, 0.9, 3.4, 0xc2410c); // terracotta hipped roof!
      }
      return true;
    }

    // ==========================================
    // PUERTO RICO (7)
    // ==========================================
    case 'prelmorro': {
      b.box(0, 0, 2.8, 13.0, 0.55, 6.2, 0x0284c7); // Crashing turquoise Atlantic Ocean
      b.box(0, 0.55, 1.6, 11.4, 0.22, 1.2, 0xe0f2fe); // Ocean surf foam
      b.box(0, 0, -2.2, 13.0, 1.2, 7.2, 0x22c55e); // Sweeping green kite-flying lawn
      // Towering golden-ochre six-tier Spanish colonial bastion walls!
      b.box(0, 1.2, -0.4, 9.6, 3.2, 5.2, 0xd97706);
      b.box(0, 4.4, -1.0, 7.4, 2.2, 4.0, 0xeab308);
      // Iconic circular cantilevered Garita sentry boxes on the seaward corners!
      for (const gx of [-4.8, 4.8]) {
        b.box(gx, 3.6, 2.0, 1.35, 2.2, 1.35, 0xfef3c7);
        b.box(gx, 5.8, 2.0, 1.5, 0.75, 1.5, 0xb45309); // domed garita cap
      }
      // White cylindrical El Morro Lighthouse crowning the upper battery!
      b.box(0, 6.6, -1.2, 2.2, 3.4, 2.2, 0xf8fafc);
      b.box(0, 10.0, -1.2, 1.4, 0.9, 1.4, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(0, 10.9, -1.2, 1.6, 0.55, 1.6, 0x334155);
      return true;
    }

    case 'proldsanjuan': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x3b82f6); // Iridescent blue adoquín cobblestone street!
      for (let x = -5.2; x <= 5.2; x += 2.0) {
        b.box(x, 0.7, 2.4, 1.2, 0.12, 5.0, 0x60a5fa);
      }
      // Row of vibrant rainbow Spanish colonial townhouses!
      const colors = [0x06b6d4, 0xfacc15, 0xf43f5e, 0xa855f7];
      for (let i = 0; i < 4; i++) {
        const hx = -4.5 + i * 3.0;
        const hh = 4.6 + (i % 2) * 0.9;
        b.box(hx, 0.7, -2.4, 2.9, hh, 4.2, colors[i]);
        // Wrought-iron balcony & white shuttered doorways
        b.box(hx, 2.8, -0.1, 2.5, 0.65, 0.55, 0x1e293b);
        b.box(hx, 1.2, -0.25, 1.1, 1.6, 0.16, 0xf8fafc);
        b.box(hx, 3.5, -0.25, 1.1, 1.2, 0.16, 0xf8fafc);
        // Blooming magenta bougainvillea cascading from balconies!
        b.box(hx + 0.9, 3.2, 0.1, 0.7, 0.7, 0.45, 0xec4899);
      }
      // Classic black colonial streetlamp on corner!
      b.box(4.8, 0.7, 3.4, 0.32, 3.4, 0.32, 0x1e293b);
      b.box(4.8, 4.1, 3.4, 0.65, 0.65, 0.65, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      return true;
    }

    case 'prelyunque': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Lush Luquillo rainforest floor
      // Layered misty emerald cloud-forest peak!
      b.box(-1.6, 0.7, -2.4, 9.4, 2.8, 6.2, 0x166534);
      b.box(-1.2, 3.5, -2.8, 6.8, 2.6, 4.6, 0x14532d);
      // Cascading La Coca silver mountain waterfall & emerald plunge pool!
      b.box(-2.8, 0.7, 2.6, 4.4, 0.28, 3.4, 0x06b6d4);
      b.box(-2.8, 0.95, 0.6, 1.6, 4.8, 0.65, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      // White stone Yokahú Lookout Tower peering above the emerald canopy!
      b.box(3.2, 0.7, -1.8, 2.4, 6.4, 2.4, 0xf8fafc);
      b.box(3.2, 7.1, -1.8, 2.9, 0.75, 2.9, 0xd6d3d1); // observation crown
      b.box(3.2, 7.85, -1.8, 1.6, 0.85, 1.6, 0x94a3b8);
      // Giant tropical tree ferns & misty cloud wisps!
      for (const [fx, fz] of [[4.2, 2.4], [1.4, 3.2], [-4.8, 0.6]]) {
        b.box(fx, 0.7, fz, 0.45, 2.2, 0.45, 0x78350f);
        b.box(fx, 2.9, fz, 2.2, 0.65, 2.2, 0x22c55e);
      }
      b.box(0, 7.8, -3.2, 5.2, 0.9, 2.2, 0xf8fafc, { opacity: 0.72 });
      return true;
    }

    case 'prmosquitobay': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0f172a); // Midnight Vieques lagoon
      // Glowing electric-cyan bioluminescent trails swirling in the dark water!
      b.box(0, 0.65, 0.8, 7.4, 0.2, 5.2, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.95 });
      b.box(-2.4, 0.82, 2.6, 3.4, 0.14, 1.6, 0x67e8f9, { emissive: 0x38bdf8, emissiveIntensity: 1.0 });
      b.box(2.6, 0.82, -0.4, 3.2, 0.14, 1.8, 0x67e8f9, { emissive: 0x38bdf8, emissiveIntensity: 1.0 });
      // Clear-bottom tandem kayak floating atop the glowing dinoflagellate trail!
      b.box(0.2, 0.85, 1.2, 3.8, 0.55, 1.1, 0xfacc15);
      b.box(0.2, 1.4, 1.2, 0.45, 0.85, 0.45, 0xf97316); // paddler silhouette
      b.box(-0.6, 1.1, 1.9, 0.25, 0.25, 1.8, 0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 0.9 }); // glowing paddle drip!
      // Dark sheltering red mangrove islands ringing the rear shore!
      for (const [mx, mz] of [[-4.4, -3.6], [-1.0, -4.4], [3.6, -3.8], [5.0, -1.2]]) {
        b.box(mx, 0.65, mz, 2.6, 1.1, 2.2, 0x78350f); // mangrove prop roots
        b.box(mx, 1.75, mz, 3.2, 1.8, 2.8, 0x14532d); // canopy
      }
      return true;
    }

    case 'prflamencobeach': {
      b.box(0, 0, 2.4, 13.0, 0.55, 6.8, 0x06b6d4); // Crystal turquoise Culebra bay
      b.box(0, 0.55, 1.0, 12.6, 0.18, 1.4, 0x67e8f9); // Shallow glass-clear surf
      b.box(0, 0, -2.6, 13.0, 0.95, 6.2, 0xfef9c3); // Flour-white crescent sand beach!
      // Famous rainbow mural-painted vintage Sherman tank resting by the dunes!
      b.box(2.4, 0.95, -1.2, 3.4, 1.1, 2.0, 0xec4899); // pink/coral painted hull
      b.box(2.4, 0.95, -0.15, 3.2, 0.65, 0.35, 0x1e293b); // tank treads
      b.box(2.2, 2.05, -1.2, 1.9, 0.9, 1.5, 0xfacc15); // sunny yellow painted turret
      b.box(0.4, 2.4, -1.2, 2.0, 0.32, 0.32, 0x38bdf8); // blue painted barrel
      // Swaying tropical coconut palms & green coastal headland!
      b.box(-4.2, 0.95, -3.8, 4.4, 2.2, 3.2, 0x16a34a);
      for (const [px, pz] of [[-3.4, -1.8], [-1.6, -2.8]]) {
        b.box(px, 0.95, pz, 0.45, 3.8, 0.45, 0x92400e);
        b.box(px, 4.75, pz, 2.8, 0.75, 2.8, 0x22c55e);
      }
      return true;
    }

    case 'prsancristobal': {
      b.box(0, 0, 3.0, 13.0, 0.55, 5.6, 0x0369a1); // Atlantic surf below cliffs
      b.box(0, 0, -2.0, 13.0, 1.4, 7.6, 0x57534e); // Rocky San Juan bluff
      // Massive interlocking sandstone ramparts & defense-in-depth bastions!
      b.box(-1.0, 1.4, -1.8, 9.6, 3.4, 5.2, 0xd6b078);
      b.box(-1.6, 4.8, -2.2, 6.8, 2.0, 3.8, 0xc2965c);
      // Row of black iron fortress cannons peeking over the parapet!
      for (const cx of [-3.4, -1.4, 0.6]) {
        b.box(cx, 4.8, 0.6, 0.45, 0.45, 1.4, 0x1e293b);
      }
      // Legendary oceanside Devil's Sentry Box (La Garita del Diablo)!
      b.box(4.6, 1.4, 2.2, 1.8, 3.8, 1.8, 0xd6b078);
      b.box(4.6, 5.2, 2.2, 1.5, 1.7, 1.5, 0xfef3c7);
      b.box(4.6, 6.9, 2.2, 1.7, 0.75, 1.7, 0x92400e);
      return true;
    }

    case 'prcuevaventana': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Lush Río Grande de Arecibo valley floor
      b.box(0, 0.7, 2.4, 2.8, 0.16, 6.8, 0x06b6d4); // Winding turquoise river below!
      // Towering dark limestone karst cliff framing a giant bright oval cave WINDOW!
      b.box(-4.2, 0.7, -1.6, 4.6, 8.2, 4.4, 0x57534e); // Left cliff pillar
      b.box(4.2, 0.7, -1.6, 4.6, 8.2, 4.4, 0x57534e); // Right cliff pillar
      b.box(0, 7.1, -1.6, 13.0, 2.2, 4.6, 0x44403c); // Cave roof arch overhang
      b.box(0, 9.3, -1.6, 12.6, 1.0, 4.4, 0x16a34a); // Jungle canopy atop the mogote cliff
      b.box(0, 0.7, -1.6, 4.6, 1.8, 4.4, 0x78716c); // Cave viewing ledge floor
      // Stalactites hanging from the natural window arch!
      for (const sx of [-1.8, 0, 1.8]) {
        b.box(sx, 6.1, -1.4, 0.45, 1.1, 0.45, 0xa8a29e);
      }
      // Dome-shaped emerald karst mogote hills visible beyond the window!
      b.box(-2.4, 0.7, -4.8, 3.6, 3.4, 2.6, 0x16a34a);
      b.box(2.6, 0.7, -4.8, 4.0, 4.0, 2.6, 0x22c55e);
      return true;
    }

    // ==========================================
    // SAINT LUCIA (7)
    // ==========================================
    case 'stluciapitons': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x0284c7); // Sapphire Caribbean Sea
      // Golden crescent of Sugar Beach nestled right between the Twin Pitons!
      b.box(0, 0.65, 1.8, 5.2, 0.35, 2.8, 0xfef08a);
      // Towering Gros Piton (left, 798 m) rising sheer from the sea!
      for (let i = 0; i < 8; i++) {
        b.box(-3.2, 0.65 + i * 1.15, -1.2, 5.2 - i * 0.58, 1.2, 5.0 - i * 0.54, i % 2 === 0 ? 0x15803d : 0x166534);
      }
      // Needle-sharp Petit Piton (right, 743 m)!
      for (let i = 0; i < 8; i++) {
        b.box(3.4, 0.65 + i * 1.1, -1.6, 4.4 - i * 0.5, 1.15, 4.4 - i * 0.5, i % 2 === 0 ? 0x166534 : 0x14532d);
      }
      // Tiny white catamaran sailing between the spires!
      b.box(0, 0.65, 4.0, 1.6, 0.4, 1.2, 0xf8fafc);
      b.box(0, 1.05, 4.0, 0.2, 1.9, 1.0, 0xf8fafc);
      return true;
    }

    case 'stluciamarigot': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0d9488); // Calm jade-green Marigot Bay lagoon
      // Steep emerald rainforest hills encircling the sheltered hurricane hole!
      b.box(-4.2, 0.6, -2.6, 4.6, 4.8, 6.2, 0x15803d);
      b.box(0, 0.6, -4.4, 6.4, 3.8, 3.2, 0x166534);
      b.box(4.4, 0.6, -2.8, 4.2, 4.2, 5.6, 0x15803d);
      // Iconic curving palm-lined golden sandspit jutting across the bay!
      b.box(1.8, 0.6, 2.0, 6.4, 0.5, 2.2, 0xfde68a);
      for (const px of [-0.6, 1.8, 4.0]) {
        b.box(px, 1.1, 2.0, 0.36, 2.8, 0.36, 0x92400e);
        b.box(px, 3.9, 2.0, 2.0, 0.65, 2.0, 0x22c55e);
      }
      // White sailboats moored calmly inside the emerald harbor!
      for (const [bx, bz] of [[-1.6, 0.4], [0.8, -0.8], [-2.8, 3.4]]) {
        b.box(bx, 0.6, bz, 1.6, 0.45, 0.8, 0xf8fafc);
        b.box(bx, 1.05, bz, 0.16, 2.1, 0.85, 0xe0f2fe);
      }
      return true;
    }

    case 'stluciasulphur': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x44403c); // Volcanic Qualibou caldera floor
      // Sloped crater rim painted with bright yellow sulfur mineral crusts!
      b.box(0, 0.7, -3.2, 11.6, 2.8, 4.6, 0x57534e);
      b.box(-2.4, 2.2, -1.8, 3.8, 1.6, 2.4, 0xeab308); // golden sulfur deposits!
      b.box(2.8, 1.8, -1.6, 3.2, 1.4, 2.2, 0xfacc15);
      // Bubbling geothermal mud pools & warm turquoise mineral bath!
      b.box(-2.2, 0.7, 2.2, 3.8, 0.25, 3.2, 0x78716c);
      b.box(-2.2, 0.95, 2.2, 2.6, 0.2, 2.0, 0x94a3b8); // bubbling gray mud
      b.box(2.8, 0.7, 2.4, 3.6, 0.28, 3.0, 0x38bdf8); // warm mineral bath pool
      // Billowing white geothermal steam plumes rising from fumaroles!
      b.box(-2.0, 3.8, -1.6, 1.8, 3.6, 1.8, 0xf8fafc, { opacity: 0.78 });
      b.box(2.4, 3.2, -1.4, 1.6, 3.0, 1.6, 0xf1f5f9, { opacity: 0.74 });
      return true;
    }

    case 'stluciapigeonfort': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Rodney Bay & Martinique Channel
      // Sandy causeway linking Gros Islet to Pigeon Island headland!
      b.box(0, 0.55, 4.0, 2.6, 0.45, 3.8, 0xfde68a);
      // Twin grassy volcanic peaks of Pigeon Island!
      b.box(0, 0.55, -1.2, 9.6, 2.4, 6.8, 0x16a34a);
      b.box(-2.0, 2.95, -1.6, 5.2, 2.4, 4.6, 0x15803d);
      b.box(3.4, 2.95, -2.0, 3.4, 1.8, 3.4, 0x22c55e);
      // 1778 Fort Rodney weathered stone battery & iron cannons on peak!
      b.box(-2.0, 5.35, -1.6, 3.8, 1.8, 3.2, 0xa8a29e);
      b.box(-2.0, 7.15, -1.6, 0.24, 2.0, 0.24, 0xe2e8f0); // signal flagpole
      b.box(-1.4, 8.3, -1.6, 1.1, 0.65, 0.16, 0x38bdf8); // Saint Lucia flag
      b.box(-3.0, 6.4, 0.1, 0.45, 0.45, 1.3, 0x1e293b); // iron cannon
      b.box(-1.0, 6.4, 0.1, 0.45, 0.45, 1.3, 0x1e293b);
      return true;
    }

    case 'stluciadiamondfalls': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Lush 6-acre botanical garden
      // Mineral-stained volcanic cliff face striped in ochre, violet, gold & moss!
      b.box(0, 0.7, -3.2, 10.6, 6.8, 3.6, 0x57534e);
      b.box(-2.6, 1.4, -1.3, 2.4, 5.4, 0.35, 0xd97706); // ochre mineral stripe
      b.box(2.6, 1.6, -1.3, 2.4, 5.2, 0.35, 0x7e22ce); // violet mineral stripe
      b.box(0, 1.2, -1.25, 2.6, 6.0, 0.4, 0xeab308); // golden sulfur backdrop
      // Sparkling white-silver Diamond Falls tumbling into a glowing emerald pool!
      b.box(0, 0.9, -1.0, 1.6, 6.4, 0.45, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      b.box(0, 0.7, 2.0, 6.4, 0.25, 3.8, 0x06b6d4);
      // Vibrant scarlet heliconias, hibiscus & palms framing the gardens!
      for (const [fx, fz, col] of [[-4.4, 2.6, 0xef4444], [4.4, 2.4, 0xec4899], [-3.8, 0.4, 0xf97316], [4.0, 0.6, 0xfacc15]]) {
        b.box(fx, 0.7, fz, 1.2, 1.6, 1.2, 0x16a34a);
        b.box(fx, 2.3, fz, 0.75, 0.85, 0.75, col);
      }
      return true;
    }

    case 'stluciaansechastanet': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x06b6d4); // Crystal-clear marine reserve
      b.box(0, 0, -3.2, 13.0, 0.9, 4.6, 0x57534e); // Volcanic silver-black sand beach!
      b.box(0, 0.9, -4.6, 13.0, 3.4, 2.2, 0x166534); // Forested Soufrière cliff behind
      // Vibrant underwater coral reef plateau visible in clear shallows!
      const corals: [number, number, number, number][] = [
        [-3.6, 2.4, 1.8, 0xf43f5e],
        [-1.0, 3.4, 1.6, 0xf97316],
        [1.8, 2.2, 2.0, 0xa855f7],
        [4.0, 3.2, 1.6, 0xfacc15],
      ];
      for (const [cx, cz, cw, col] of corals) {
        b.box(cx, 0.55, cz, cw, 0.9, cw * 0.85, col);
      }
      // Thatched palm umbrellas & swaying coconut palms on the dark beach!
      for (const ux of [-3.0, 2.6]) {
        b.box(ux, 0.9, -2.0, 0.3, 2.0, 0.3, 0x78350f);
        b.box(ux, 2.9, -2.0, 2.2, 0.55, 2.2, 0xd97706);
      }
      return true;
    }

    case 'stluciarodneybay': {
      b.box(0, 0, 2.0, 13.0, 0.55, 7.4, 0x0284c7); // Rodney Bay turquoise waters
      b.box(0, 0, -3.0, 13.0, 0.9, 5.4, 0xfde68a); // Golden Reduit Beach crescent!
      // Wooden superyacht marina pier extending into the bay!
      b.box(2.4, 0.75, 1.2, 1.4, 0.35, 6.2, 0x92400e);
      // Ocean-going transatlantic ARC sailboats moored along the jetty!
      for (const [yx, yz] of [[-0.2, 1.6], [4.6, 2.6], [-3.2, 3.4]]) {
        b.box(yx, 0.55, yz, 2.2, 0.55, 0.95, 0xf8fafc);
        b.box(yx, 1.1, yz, 0.16, 2.8, 0.16, 0x94a3b8);
        b.box(yx + 0.45, 1.5, yz, 1.1, 2.0, 0.16, 0xe0f2fe);
      }
      // Coastal palms & colorful beach cabanas along Reduit Beach!
      b.box(-3.6, 0.9, -3.2, 2.2, 1.6, 1.8, 0xf97316);
      b.box(-3.6, 2.5, -3.2, 2.5, 0.5, 2.1, 0xf8fafc);
      for (const px of [-0.6, 3.8]) {
        b.box(px, 0.9, -3.4, 0.38, 3.4, 0.38, 0x92400e);
        b.box(px, 4.3, -3.4, 2.4, 0.7, 2.4, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // BARBADOS (7)
    // ==========================================
    case 'barbadosbathsheba': {
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Atlantic Soup Bowl turquoise surf
      b.box(0, 0, -4.2, 13.0, 1.0, 3.4, 0xfde68a); // Bathsheba golden shoreline
      // Foaming Atlantic white surf rings around the sea stacks!
      b.box(-2.4, 0.6, 0.8, 4.4, 0.16, 4.0, 0xe0f2fe);
      b.box(2.8, 0.6, 1.8, 3.8, 0.16, 3.4, 0xe0f2fe);
      // Iconic wave-undercut giant coral-limestone MUSHROOM boulders!
      // Tall center-left Bathsheba mushroom rock
      b.box(-2.4, 0.6, 0.8, 1.8, 2.4, 1.8, 0x78716c); // narrow eroded stem
      b.box(-2.4, 3.0, 0.8, 4.2, 2.2, 3.8, 0xa8a29e); // overhanging mushroom cap!
      b.box(-2.4, 5.2, 0.8, 3.4, 0.55, 3.0, 0x16a34a); // green sea-grape tuft on top
      // Right sculptural mushroom sea stack
      b.box(2.8, 0.6, 1.8, 1.5, 1.9, 1.5, 0x57534e);
      b.box(2.8, 2.5, 1.8, 3.4, 1.8, 3.2, 0xd6d3d1);
      // Smaller third tide-pool boulder & coastal palm!
      b.box(0.4, 0.6, -1.6, 2.0, 1.8, 1.8, 0x78716c);
      b.box(-4.6, 1.0, -4.2, 0.38, 3.4, 0.38, 0x92400e);
      b.box(-4.6, 4.4, -4.2, 2.4, 0.65, 2.4, 0x22c55e);
      return true;
    }

    case 'barbadosharrisoncave': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x44403c); // Subterranean limestone cavern floor
      // Emerald underground stream & waterfall plunge pool!
      b.box(1.4, 0.7, 1.4, 5.6, 0.22, 6.2, 0x0d9488);
      b.box(2.4, 0.9, -2.4, 1.6, 4.4, 0.55, 0x67e8f9, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      // Cutaway Great Hall limestone arch & warm amber-lit cave walls!
      b.box(-4.6, 0.7, -1.8, 3.4, 7.0, 7.6, 0x57534e);
      b.box(4.8, 0.7, -2.2, 3.0, 6.8, 6.8, 0x57534e);
      b.box(0, 6.8, -2.6, 12.6, 1.4, 6.0, 0x44403c); // Cavern ceiling
      // Shimmering cream-and-amber stalactites hanging & stalagmites rising!
      for (const [sx, sz, h] of [[-2.0, -2.2, 2.4], [0, -2.8, 2.8], [2.2, -1.6, 2.2], [-1.2, -0.4, 1.8]]) {
        b.box(sx, 6.8 - h, sz, 0.55, h, 0.55, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      }
      for (const [mx, mz, h] of [[-2.2, 1.8, 2.6], [-0.4, -1.8, 3.0], [3.6, 2.6, 2.2]]) {
        b.box(mx, 0.7, mz, 0.75, h, 0.75, 0xfef3c7);
      }
      // Yellow-and-white electric cave explorer tram gliding along stone path!
      b.box(-2.4, 0.7, 3.2, 3.6, 1.1, 1.4, 0xfacc15);
      b.box(-2.4, 1.8, 3.2, 3.2, 0.25, 1.3, 0xf8fafc);
      return true;
    }

    case 'barbadosbridgetown': {
      b.box(0, 0, 3.0, 13.0, 0.55, 5.6, 0x0284c7); // Careenage harbor canal
      b.box(0, 0, -2.2, 13.0, 0.9, 6.8, 0xd6d3d1); // National Heroes Square promenade
      // Historic coral-limestone Neo-Gothic Barbados Parliament Buildings!
      b.box(0, 0.9, -2.6, 10.6, 4.0, 3.6, 0xd6b88d); // warm honey coral stone
      // Crisp emerald-green Caribbean louvered window shutters!
      for (const wx of [-3.8, -2.0, 2.0, 3.8]) {
        b.box(wx, 1.6, -0.75, 0.85, 1.2, 0.16, 0x15803d);
        b.box(wx, 3.2, -0.75, 0.85, 1.1, 0.16, 0x15803d);
      }
      // Iconic Neo-Gothic Parliament Clock Tower rising at center!
      b.box(0, 4.9, -2.6, 2.6, 4.2, 2.6, 0xe7cca0);
      b.box(0, 7.2, -1.25, 1.2, 1.2, 0.14, 0xf8fafc, { emissive: 0xfef08a, emissiveIntensity: 0.5 }); // glowing clock dial
      b.box(0, 9.1, -2.6, 2.8, 0.55, 2.8, 0xb89668); // battlements
      b.box(0, 9.65, -2.6, 1.6, 1.6, 1.6, 0x166534); // green copper spire
      // Sailboat moored along the Careenage waterfront!
      b.box(2.4, 0.55, 2.8, 3.0, 0.65, 1.2, 0xf8fafc);
      b.box(2.4, 1.2, 2.8, 0.18, 2.6, 0.18, 0x94a3b8);
      return true;
    }

    case 'barbadoscarlislebay': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Crystal-clear Carlisle Bay shallows
      b.box(0, 0, -4.4, 13.0, 0.85, 2.8, 0xfef9c3); // White powder sand shore
      // Shallow coral-encrusted sunken Berwyn shipwreck resting clearly visible!
      b.box(-1.6, 0.55, 0.8, 5.4, 1.35, 2.2, 0x78350f); // rusted sunken hull
      b.box(-2.8, 1.9, 0.8, 1.8, 1.1, 1.6, 0x92400e); // tilted wheelhouse
      b.box(-0.6, 1.9, 0.8, 0.28, 2.4, 0.28, 0x57534e); // coral-encrusted mast
      // Bright corals growing directly atop the sunken ship!
      b.box(-1.0, 1.9, 1.2, 0.9, 0.65, 0.8, 0xf97316);
      b.box(-3.6, 1.9, 0.4, 0.8, 0.6, 0.8, 0xec4899);
      // Graceful green & hawksbill sea turtles gliding in clear bay!
      for (const [tx, tz] of [[3.0, 2.2], [2.0, -1.0]]) {
        b.box(tx, 0.8, tz, 1.4, 0.42, 1.1, 0x15803d); // turtle shell
        b.box(tx + 0.85, 0.85, tz, 0.45, 0.3, 0.4, 0x22c55e); // head
        b.box(tx + 0.1, 0.8, tz + 0.8, 0.5, 0.16, 0.6, 0x22c55e); // flippers
        b.box(tx + 0.1, 0.8, tz - 0.8, 0.5, 0.16, 0.6, 0x22c55e);
      }
      return true;
    }

    case 'barbadosanimalflower': {
      b.box(0, 0, 3.0, 13.0, 0.55, 5.8, 0x0369a1); // Deep blue North Point Atlantic
      b.box(0, 0, -2.0, 13.0, 1.3, 7.6, 0x78716c); // Coral-cliff sea cave terrace
      // Natural crystal-clear turquoise swimming pool inside the cave floor!
      b.box(0, 1.3, -1.6, 6.2, 0.22, 4.0, 0x22d3ee);
      // Blooming golden-pink "animal flower" sea anemones in the pool!
      for (const [ax, az] of [[-1.6, -1.2], [1.8, -2.0], [0.2, -0.4]]) {
        b.box(ax, 1.5, az, 0.55, 0.32, 0.55, 0xfacc15);
      }
      // Dramatic sea-carved coral-limestone cliff pillars framing dual Atlantic ocean windows!
      b.box(-4.8, 1.3, 0.4, 3.2, 6.4, 4.4, 0xa8a29e);
      b.box(0, 1.3, 0.4, 2.0, 6.4, 3.8, 0x78716c); // central rock column
      b.box(4.8, 1.3, 0.4, 3.2, 6.4, 4.4, 0xa8a29e);
      b.box(0, 7.2, 0.4, 13.0, 1.5, 4.6, 0x57534e); // overhanging cliff ceiling
      b.box(0, 8.7, 0.4, 12.6, 0.5, 4.2, 0x16a34a); // coastal grass atop North Point
      return true;
    }

    case 'barbadosstnicholas': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Lush mahogany & sugarcane estate
      // 1658 St. Nicholas Abbey Jacobean coral-stone Great House!
      b.box(0, 0.7, -2.0, 8.2, 4.2, 4.4, 0xe7dcc8);
      // Iconic triple curved Dutch Jacobean gables & tall coral chimneys!
      for (const gx of [-2.8, 0, 2.8]) {
        b.box(gx, 4.9, -0.4, 2.2, 1.2, 0.65, 0xf5efe4);
        b.box(gx, 6.1, -0.4, 1.3, 0.9, 0.6, 0xe7dcc8);
      }
      b.box(-3.8, 4.9, -2.4, 0.85, 2.4, 0.85, 0xc2b29b); // chimney
      b.box(3.8, 4.9, -2.4, 0.85, 2.4, 0.85, 0xc2b29b);
      b.box(0, 4.9, -2.2, 8.4, 1.1, 4.2, 0x78350f); // cedar shingle roof
      // Arched front veranda entrance
      b.box(0, 0.7, 0.6, 3.0, 2.4, 1.2, 0xd6c3a5);
      // Vintage black-and-red 1914 Heritage Railway steam locomotive in front!
      b.box(0, 0.7, 3.6, 12.6, 0.2, 1.1, 0x475569); // railway tracks
      b.box(-1.6, 0.9, 3.6, 3.6, 1.3, 1.3, 0x0f172a); // black steam boiler
      b.box(-2.6, 2.2, 3.6, 0.55, 1.1, 0.55, 0x1e293b); // smokestack
      b.box(-2.6, 3.4, 3.6, 1.0, 0.8, 1.0, 0xf8fafc, { opacity: 0.75 }); // steam puff
      b.box(2.4, 0.9, 3.6, 3.2, 1.35, 1.35, 0xb91c1c); // crimson passenger coach
      return true;
    }

    case 'barbadoscranebeach': {
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x06b6d4); // Turquoise Crane reef rollers
      b.box(0, 0.55, 0.8, 12.4, 0.18, 1.1, 0xe0f2fe); // White rolling surf
      b.box(0, 0, -1.6, 13.0, 0.9, 4.2, 0xfbcfe8); // Iconic BLUSH-PINK coral sand cove!
      // Dramatic vertical coral-limestone sea cliff rising behind the pink cove!
      b.box(0, 0.9, -4.2, 13.0, 4.2, 3.4, 0xd6b88d);
      // Historic 1887 clifftop white-and-terracotta Crane pavilions overlooking the sea!
      b.box(-2.4, 5.1, -4.2, 4.6, 2.0, 2.6, 0xf8fafc);
      b.box(-2.4, 7.1, -4.2, 5.0, 0.65, 2.9, 0xc2410c);
      b.box(3.2, 5.1, -4.2, 3.4, 1.8, 2.4, 0xfef3c7);
      b.box(3.2, 6.9, -4.2, 3.8, 0.6, 2.7, 0xc2410c);
      // Swaying coconut palms & turquoise sun umbrellas on the pink beach!
      for (const px of [-4.2, 3.8]) {
        b.box(px, 0.9, -1.2, 0.35, 3.2, 0.35, 0x92400e);
        b.box(px, 4.1, -1.2, 2.2, 0.65, 2.2, 0x22c55e);
      }
      b.box(0, 0.9, -0.8, 0.22, 1.6, 0.22, 0xf8fafc);
      b.box(0, 2.5, -0.8, 2.0, 0.4, 2.0, 0xf43f5e);
      return true;
    }

    // ==========================================
    // CURAÇAO (7)
    // ==========================================
    case 'curacaohandelskade': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x0284c7); // Deep sapphire St. Anna Bay channel
      b.box(0, 0, -3.0, 13.0, 0.9, 5.4, 0xe2e8f0); // Punda Handelskade quay
      // Iconic UNESCO rainbow Dutch-Caribbean gabled rowhouses along Handelskade!
      const houseColors = [0xfacc15, 0x06b6d4, 0xef4444, 0x2563eb, 0xf97316];
      for (let i = 0; i < 5; i++) {
        const hx = -4.8 + i * 2.4;
        const hh = 3.8 + (i % 2) * 0.7;
        b.box(hx, 0.9, -3.2, 2.25, hh, 3.0, houseColors[i]);
        // Classic scrolled white-trimmed Dutch triangular gable & terracotta roof!
        b.box(hx, 0.9 + hh, -3.2, 1.7, 1.0, 2.6, 0xc2410c);
        b.box(hx, 0.9 + hh + 0.1, -1.85, 1.6, 1.2, 0.2, 0xf8fafc); // white Dutch gable trim!
        b.box(hx, 0.9 + hh + 1.2, -1.85, 0.85, 0.65, 0.2, 0xf8fafc);
        // White shuttered colonial windows
        b.box(hx, 2.4, -1.65, 1.2, 0.9, 0.14, 0xf8fafc);
      }
      // Famous 1888 Queen Emma "Swinging Old Lady" floating wooden pontoon bridge!
      b.box(0, 0.85, 2.4, 12.6, 0.35, 1.9, 0xb45309); // wooden deck
      for (const px of [-4.6, -2.3, 0, 2.3, 4.6]) {
        b.box(px, 0.55, 2.4, 1.1, 0.4, 2.3, 0x1e293b); // floating pontoon boats!
      }
      // Warm evening string arch lights along the pontoon bridge!
      for (const lx of [-3.6, 0, 3.6]) {
        b.box(lx, 1.2, 1.6, 0.2, 1.6, 0.2, 0xf8fafc);
        b.box(lx, 2.8, 2.4, 0.25, 0.25, 1.8, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      return true;
    }

    case 'curacaokleinlight': {
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x06b6d4); // Dazzling turquoise Klein Curaçao sea
      b.box(0, 0.55, 0, 10.6, 0.55, 9.4, 0xfef9c3); // Blinding-white coral sand cay
      // Iconic weathered 1879 coral-PINK Klein Curaçao Lighthouse & keeper cottages!
      b.box(-1.6, 1.1, -1.0, 2.8, 5.6, 2.8, 0xfb7185); // tall coral-pink masonry shaft!
      b.box(-1.6, 6.7, -1.0, 3.2, 0.55, 3.2, 0xf8fafc); // white gallery deck
      b.box(-1.6, 7.25, -1.0, 1.7, 1.4, 1.7, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 }); // glowing beacon
      b.box(-1.6, 8.65, -1.0, 1.9, 0.7, 1.9, 0x991b1b); // red lantern dome
      b.box(-4.2, 1.1, -1.0, 2.2, 2.0, 2.2, 0xfda4af); // weathered pink keeper wing
      // Dramatic rusted coastal shipwreck resting on the windward shore!
      b.box(3.4, 1.0, 2.2, 3.8, 1.4, 1.8, 0x9a3412);
      b.box(4.2, 2.4, 2.2, 1.4, 1.1, 1.4, 0x7c2d12);
      return true;
    }

    case 'curacaosheteboka': {
      b.box(0, 0, 2.6, 13.0, 0.55, 6.4, 0x1d4ed8); // Deep cobalt crashing northern surf
      b.box(0, 0, -2.4, 13.0, 1.6, 6.8, 0x78716c); // Jagged dark coral-limestone coast
      // Natural wave-carved limestone sea bridge over Boka inlet!
      b.box(-4.2, 1.6, 0.4, 3.4, 3.6, 4.0, 0x57534e);
      b.box(0.4, 1.6, 0.4, 2.6, 3.6, 4.0, 0x57534e);
      b.box(-2.0, 4.2, 0.4, 7.6, 1.4, 3.6, 0xa8a29e); // stone sea arch bridge!
      // Explosive Boka Pistol white ocean spray geyser erupting skyward!
      b.box(3.8, 1.6, 0.6, 2.8, 2.0, 3.2, 0x44403c); // funnel cleft
      b.box(3.8, 2.6, 0.8, 1.6, 4.8, 1.6, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.4 });
      b.box(3.8, 7.0, 0.8, 2.8, 1.4, 2.4, 0xf8fafc, { opacity: 0.82 }); // bursting foam plume!
      return true;
    }

    case 'curacaokenepagrandi': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.25 }); // Electric neon-turquoise cove!
      b.box(0, 0, -2.6, 13.0, 0.9, 5.4, 0xfef9c3); // Pearl-white crescent beach
      // Dramatic flanking Bandabou limestone cliffs topped with kadushi cacti!
      b.box(-4.8, 0.9, -1.8, 3.4, 4.2, 7.2, 0xa8a29e);
      b.box(4.8, 0.9, -1.8, 3.4, 3.8, 7.2, 0xa8a29e);
      for (const [cx, cz] of [[-4.8, -0.6], [-4.4, -3.2], [4.8, -1.4]]) {
        b.box(cx, 5.1, cz, 0.42, 2.2, 0.42, 0x15803d); // kadushi cactus trunk
        b.box(cx + 0.45, 5.8, cz, 0.36, 1.2, 0.36, 0x16a34a); // cactus arm
      }
      // Sun umbrellas & swimmers in the glowing bay!
      b.box(-1.2, 0.9, -2.0, 0.2, 1.5, 0.2, 0x78350f);
      b.box(-1.2, 2.4, -2.0, 1.8, 0.4, 1.8, 0xd97706); // palapa thatch
      b.box(1.6, 0.9, -2.4, 0.2, 1.5, 0.2, 0x78350f);
      b.box(1.6, 2.4, -2.4, 1.8, 0.4, 1.8, 0xd97706);
      return true;
    }

    case 'curacaochristoffel': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xb45309); // Sun-baked Bandabou savanna floor
      // Towering 372 m rugged ochre-and-green Mount Christoffel peak!
      for (let i = 0; i < 7; i++) {
        b.box(0, 0.7 + i * 1.15, -1.0, 10.6 - i * 1.3, 1.2, 9.2 - i * 1.1, i % 2 === 0 ? 0x78716c : 0x65a30d);
      }
      // Iconic towering green kadushi candelabra cacti around the trail!
      for (const [cx, cz] of [[-4.4, 2.6], [-2.2, 3.6], [3.8, 2.8], [4.6, -0.4]]) {
        b.box(cx, 0.7, cz, 0.48, 3.4, 0.48, 0x15803d);
        b.box(cx - 0.55, 1.9, cz, 0.42, 1.6, 0.42, 0x16a34a);
        b.box(cx + 0.55, 2.2, cz, 0.42, 1.4, 0.42, 0x16a34a);
      }
      // Wind-sculpted divi-divi tree leaning in the trade winds!
      b.box(0.8, 0.7, 3.8, 0.45, 2.0, 0.45, 0x78350f);
      b.box(1.8, 2.7, 3.8, 2.8, 0.75, 1.8, 0x22c55e);
      return true;
    }

    case 'curacaohatocaves': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6b078); // Uplifted coral-limestone terrace
      // Cutaway ancient marine coral cavern with dramatic natural SKYLIGHT!
      b.box(-4.4, 0.7, -1.8, 3.8, 6.4, 7.6, 0xc2965c);
      b.box(4.4, 0.7, -1.8, 3.8, 6.4, 7.6, 0xc2965c);
      b.box(0, 6.2, -4.0, 12.6, 1.5, 3.2, 0xa16207); // rear ceiling
      b.box(0, 6.2, 1.2, 12.6, 1.5, 2.4, 0xa16207); // front arch leaving open skylight!
      // Glowing golden sunbeam pouring through the natural Cathedral skylight!
      b.box(0, 0.9, -1.4, 2.4, 5.6, 2.0, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.4, opacity: 0.42 });
      // Shimmering limestone stalactites, stalagmites & underground pool!
      b.box(0, 0.7, 2.2, 4.8, 0.22, 3.2, 0x06b6d4);
      for (const [sx, sz] of [[-1.8, -1.6], [1.8, -1.4], [-1.2, 0.4], [1.4, -2.8]]) {
        b.box(sx, 0.7, sz, 0.7, 2.8, 0.7, 0xfef3c7);
      }
      return true;
    }

    case 'curacaomamboreef': {
      b.box(0, 0, 2.2, 13.0, 0.55, 7.2, 0x06b6d4); // Crystal Curaçao shore-dive reef
      b.box(0, 0, -3.0, 13.0, 0.9, 5.2, 0xfde68a); // Sunlit Mambo Beach sand
      // Colorful Mambo Beach Boulevard palapas & swaying palms!
      b.box(-3.6, 0.9, -3.4, 3.2, 2.0, 2.2, 0xf97316);
      b.box(-3.6, 2.9, -3.4, 3.6, 0.55, 2.5, 0xfef3c7);
      b.box(3.4, 0.9, -3.4, 3.0, 2.0, 2.2, 0x38bdf8);
      b.box(3.4, 2.9, -3.4, 3.4, 0.55, 2.5, 0xfef3c7);
      b.box(0, 0.9, -3.2, 0.38, 3.6, 0.38, 0x92400e);
      b.box(0, 4.5, -3.2, 2.6, 0.7, 2.6, 0x22c55e);
      // Iconic upright sunken Caracasbaai Tugboat draped in bright orange coral sponges!
      b.box(1.4, 0.55, 2.4, 4.2, 1.3, 2.0, 0x475569); // upright tugboat hull
      b.box(1.0, 1.85, 2.4, 1.8, 1.4, 1.5, 0x64748b); // bridge cabin
      b.box(2.2, 1.85, 2.4, 0.7, 1.6, 0.7, 0x334155); // tug smokestack
      b.box(0.4, 1.85, 3.0, 0.9, 0.7, 0.8, 0xf97316); // bright orange tube sponges!
      b.box(2.8, 1.6, 2.0, 0.9, 0.8, 0.8, 0xfacc15); // vibrant yellow reef coral
      return true;
    }

    // ==========================================
    // MONACO (7)
    // ==========================================
    case 'monacocasino': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xe2e8f0); // Marble Place du Casino plaza
      // Circular mirrored water fountain & Riviera palms in foreground!
      b.box(0, 0.7, 3.4, 4.4, 0.35, 3.4, 0x38bdf8);
      b.box(0, 1.05, 3.4, 1.4, 0.9, 1.4, 0xf8fafc);
      for (const px of [-4.6, 4.6]) {
        b.box(px, 0.7, 3.4, 0.36, 3.0, 0.36, 0x92400e);
        b.box(px, 3.7, 3.4, 2.0, 0.65, 2.0, 0x22c55e);
      }
      // Grand Belle Époque Casino de Monte-Carlo facade!
      b.box(0, 0.7, -2.0, 10.4, 4.4, 4.6, 0xfef3c7);
      b.box(0, 5.1, -2.0, 4.8, 1.6, 3.6, 0xfde68a); // central ornate pediment
      b.box(0, 1.1, 0.45, 4.4, 1.8, 0.8, 0xd97706); // gilded glass entrance canopy
      // Iconic twin verdigris-copper Belle Époque corner domes!
      for (const tx of [-4.0, 4.0]) {
        b.box(tx, 5.1, -1.6, 2.4, 1.8, 2.4, 0xfef3c7);
        b.box(tx, 6.9, -1.6, 2.2, 1.5, 2.2, 0x0d9488); // verdigris copper dome!
        b.box(tx, 8.4, -1.6, 0.4, 1.3, 0.4, 0xfacc15); // golden finial
      }
      return true;
    }

    case 'monacopalace': {
      b.box(0, 0, 0, 13.0, 1.8, 11.8, 0x78716c); // Sheer limestone headland of Le Rocher!
      b.box(0, 1.8, 2.6, 12.4, 0.3, 5.8, 0xe7e5e4); // Place du Palais courtyard
      // Sunlit ochre Italian Renaissance Prince's Palace wings!
      b.box(0.8, 1.8, -2.4, 8.6, 4.4, 3.8, 0xfde68a);
      b.box(0.8, 6.2, -2.4, 9.0, 0.85, 4.1, 0xc2410c); // terracotta Riviera roofs
      // Medieval 13th-century Grimaldi battlemented Genoese watchtower!
      b.box(-4.2, 1.8, -2.2, 3.2, 6.8, 3.2, 0xd6d3d1);
      b.box(-4.2, 8.6, -2.2, 3.6, 0.85, 3.6, 0xa8a29e); // medieval crenellations
      b.box(-4.2, 9.45, -2.2, 0.24, 2.2, 0.24, 0xf8fafc); // royal flagstaff
      b.box(-3.5, 10.7, -2.2, 1.3, 0.4, 0.16, 0xdc2626); // Monaco red-over-white flag!
      b.box(-3.5, 10.3, -2.2, 1.3, 0.4, 0.16, 0xf8fafc);
      // Ceremonial cannon pyramid & white-uniformed Carabinier guardhouse!
      b.box(3.4, 2.1, 2.6, 1.2, 0.75, 1.6, 0x1e293b);
      b.box(-1.6, 2.1, 1.2, 1.2, 2.2, 1.2, 0xf8fafc);
      return true;
    }

    case 'monacoporthercule': {
      b.box(0, 0, 1.4, 13.0, 0.55, 8.8, 0x0284c7); // Deep turquoise Port Hercule marina
      // Terraced pastel La Condamine hillside & Riviera skyscrapers rising behind!
      b.box(0, 0, -4.0, 13.0, 1.4, 3.4, 0xe2e8f0);
      b.box(-3.8, 1.4, -4.2, 3.4, 5.2, 2.4, 0xfde68a);
      b.box(0, 1.4, -4.4, 3.6, 6.8, 2.4, 0xf8fafc);
      b.box(3.8, 1.4, -4.2, 3.4, 4.8, 2.4, 0xfb7185);
      // Gleaming stone superyacht quay pier!
      b.box(0, 0.55, -1.6, 12.6, 0.55, 1.6, 0xcbd5e1);
      // Sleek multi-deck white superyachts moored stern-to along the quay!
      for (const [yx, len] of [[-3.4, 4.4], [0.4, 5.4], [4.0, 4.2]]) {
        b.box(yx, 0.55, 2.2, 2.0, 1.0, len, 0xf8fafc); // sleek hull
        b.box(yx, 1.55, 2.0, 1.7, 0.9, len * 0.75, 0xe0f2fe); // glass upper saloon
        b.box(yx, 2.45, 1.8, 1.2, 0.65, len * 0.45, 0xf8fafc); // sundeck + helipad!
        b.box(yx, 2.2, 1.8, 1.75, 0.2, len * 0.72, 0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      }
      return true;
    }

    case 'monacooceanographic': {
      b.box(0, 0, 2.4, 13.0, 0.55, 6.8, 0x0369a1); // Azure Mediterranean below Le Rocher
      // Sheer 85-meter vertical coastal limestone sea cliff rising directly out of waves!
      b.box(0, 0.55, -2.0, 11.4, 4.4, 5.6, 0xa8a29e);
      b.box(0, 0.55, 1.0, 11.0, 0.25, 1.0, 0xe0f2fe); // foaming sea surf against cliff
      // Monumental 1910 Baroque Revival white La Turbie limestone "Temple of the Sea"!
      b.box(0, 4.95, -2.0, 10.6, 4.6, 4.4, 0xf8fafc);
      // Tall Corinthian facade columns & arched marine gallery windows!
      for (const cx of [-4.2, -2.1, 0, 2.1, 4.2]) {
        b.box(cx, 4.95, 0.25, 0.55, 4.6, 0.35, 0xe2e8f0);
      }
      b.box(0, 6.4, 0.18, 2.2, 2.0, 0.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.45 }); // Shark Lagoon blue glow!
      // Ornate sculpted pediment & rooftop sea terrace!
      b.box(0, 9.55, -2.0, 11.0, 0.65, 4.8, 0xd6d3d1);
      b.box(0, 10.2, -1.6, 4.8, 1.3, 2.4, 0xf1f5f9);
      return true;
    }

    case 'monacogphairpin': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x334155); // Monte-Carlo Grand Prix street asphalt
      // Terraced Fairmont Hotel balcony wall framing the 180-degree hairpin!
      b.box(0, 0.65, -4.4, 12.6, 4.6, 2.8, 0xf8fafc);
      b.box(0, 5.25, -4.4, 12.6, 0.65, 3.0, 0x0284c7);
      // Iconic 180° horseshoe racing hairpin with red-and-white Formula 1 apex curbs!
      b.box(0, 0.65, 1.2, 4.4, 0.45, 4.2, 0x16a34a); // green inner hairpin island
      for (let i = 0; i < 6; i++) {
        const ang = (i / 5) * Math.PI;
        const cx = Math.cos(ang) * 2.5;
        const cz = 1.2 + Math.sin(ang) * 2.4;
        b.box(cx, 0.72, cz, 0.9, 0.28, 0.9, i % 2 === 0 ? 0xef4444 : 0xf8fafc); // red/white apex curbs!
      }
      // Two sleek open-wheel Formula 1 racers battling around the hairpin!
      b.box(-3.6, 0.7, 1.0, 1.3, 0.55, 3.0, 0xdc2626); // Scarlet F1 car!
      b.box(-3.6, 0.8, 2.4, 1.5, 0.22, 0.5, 0x0f172a); // front wing
      b.box(3.6, 0.7, 1.4, 1.3, 0.55, 3.0, 0x0ea5e9); // Blue F1 rival!
      b.box(3.6, 0.8, 0.0, 1.5, 0.22, 0.5, 0x0f172a);
      return true;
    }

    case 'monacojardinexotique': {
      b.box(0, 0, 3.4, 13.0, 0.55, 4.8, 0x0284c7); // Azure Riviera sea far below
      // Stepped sun-drenched vertical limestone cliff terraces!
      b.box(0, 0, -0.4, 13.0, 2.2, 4.4, 0xd6cfc2);
      b.box(0, 2.2, -2.6, 13.0, 2.4, 4.4, 0xe7dfd1);
      b.box(0, 4.6, -4.2, 13.0, 2.2, 3.2, 0xd6cfc2);
      // Winding white stone cliffside garden bridge!
      b.box(0, 2.3, 0.8, 8.4, 0.55, 1.2, 0xf8fafc);
      // Giant sculptural century-old columnar & golden barrel cacti!
      for (const [cx, cy, cz, h] of [[-4.0, 2.2, -0.4, 3.8], [-1.6, 4.6, -2.6, 4.2], [2.2, 4.6, -2.8, 3.6], [4.4, 2.2, -0.6, 3.4]]) {
        b.box(cx, cy, cz, 0.65, h, 0.65, 0x15803d);
        b.box(cx + 0.6, cy + h * 0.45, cz, 0.48, h * 0.45, 0.48, 0x16a34a);
      }
      // Golden barrel cacti & blooming coral succulents along the ledges!
      for (const [bx, by, bz] of [[-2.4, 2.2, 0.2], [0.4, 4.6, -1.4], [3.2, 2.2, 0.2]]) {
        b.box(bx, by, bz, 1.2, 1.0, 1.2, 0x84cc16);
        b.box(bx, by + 1.0, bz, 0.5, 0.3, 0.5, 0xfacc15);
      }
      return true;
    }

    case 'monacolarvotto': {
      b.box(0, 0, 2.4, 13.0, 0.55, 6.8, 0x06b6d4); // Calm Larvotto azure bay
      b.box(0, 0, -1.6, 13.0, 0.85, 3.6, 0xfef3c7); // Pebble-and-sand Riviera beach
      // Sleek white Renzo Piano designer wave promenade & shaded canopies!
      b.box(0, 0.85, -4.2, 13.0, 1.8, 3.0, 0xe2e8f0);
      b.box(0, 2.65, -4.0, 11.4, 0.4, 3.2, 0xf8fafc);
      for (const cx of [-4.2, 0, 4.2]) {
        b.box(cx, 0.85, -3.2, 0.35, 1.8, 0.35, 0x94a3b8);
      }
      // Chic coral-and-white striped Riviera beach parasols!
      for (const ux of [-3.8, -1.2, 1.4, 4.0]) {
        b.box(ux, 0.85, -1.0, 0.22, 1.6, 0.22, 0xf8fafc);
        b.box(ux, 2.45, -1.0, 1.9, 0.45, 1.9, ux < 0 ? 0xfb7185 : 0x38bdf8);
      }
      // Offshore rock breakwater protecting the calm swimming cove!
      b.box(0, 0.55, 4.8, 8.6, 0.65, 1.1, 0x78716c);
      return true;
    }

    // ==========================================
    // LUXEMBOURG (7)
    // ==========================================
    case 'luxvianden': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x166534); // Forested Our Valley Ardennes slopes
      b.box(0, 0.7, -0.6, 10.6, 2.0, 8.2, 0x57534e); // Rocky hilltop spur
      // Grand Romanesque & Gothic Vianden Fairy-Tale Castle complex!
      b.box(0, 2.7, -0.8, 8.6, 3.6, 5.0, 0xd6d3d1); // Main Knights' Hall & palace wing
      b.box(0, 6.3, -0.8, 9.0, 1.4, 5.4, 0x1e3a8a); // Steep dark blue-slate medieval roof!
      // Tall iconic fairytale turrets with steep conical blue-slate spires!
      for (const [tx, tz, th] of [[-4.2, 1.2, 6.4], [4.2, 1.0, 5.8], [-1.4, -2.4, 7.6], [2.4, -2.2, 6.8]]) {
        b.box(tx, 2.7, tz, 2.0, th, 2.0, 0xe7e5e4);
        b.box(tx, 2.7 + th, tz, 2.2, 1.6, 2.2, 0x1e3a8a);
        b.box(tx, 4.3 + th, tz, 1.2, 1.4, 1.2, 0x1d4ed8);
      }
      // Outer defensive curtain wall & gatehouse in front!
      b.box(0, 2.7, 2.8, 9.4, 2.0, 0.9, 0xa8a29e);
      return true;
    }

    case 'luxbockcasemates': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Alzette river valley below
      b.box(0, 0.7, 4.0, 13.0, 0.18, 2.8, 0x0284c7); // Alzette River winding past cliff
      // Massive sheer sandstone Bock promontory cliff!
      b.box(0, 0.7, -1.2, 12.2, 6.2, 6.6, 0xb89668);
      // Iconic arched black cannon embrasures carved straight into the cliff face!
      for (let row = 0; row < 2; row++) {
        for (const cx of [-4.2, -2.1, 0, 2.1, 4.2]) {
          b.box(cx, 2.2 + row * 2.2, 2.15, 0.95, 1.15, 0.25, 0x0f172a);
          if (row === 1 && cx === 0) {
            b.box(cx, 4.6, 2.2, 0.4, 0.4, 0.4, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.7 }); // warm tunnel torchlight
          }
        }
      }
      // Crumbling 963 medieval Lucilinburhuc castle ruins & Hollow Tooth tower on top!
      b.box(-2.8, 6.9, -1.6, 4.8, 2.2, 3.6, 0xa8a29e);
      b.box(3.4, 6.9, -1.2, 2.2, 3.8, 2.2, 0xd6cfc2); // iconic Dent Creuse tower ruin!
      return true;
    }

    case 'luxadolphebridge': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Deep leafy Pétrusse Valley park
      b.box(0, 0.7, 0, 3.6, 0.16, 11.8, 0x0284c7); // Pétrusse stream below
      // Massive golden-sandstone abutments flanking the gorge!
      b.box(-5.2, 0.7, 0, 2.8, 7.0, 4.2, 0xd6b88d);
      b.box(5.2, 0.7, 0, 2.8, 7.0, 4.2, 0xd6b88d);
      // Iconic 84.65 m monumental sandstone grand arch spanning the valley!
      b.box(-3.2, 3.0, 0, 1.6, 4.2, 3.8, 0xe7cca0);
      b.box(3.2, 3.0, 0, 1.6, 4.2, 3.8, 0xe7cca0);
      b.box(-1.8, 5.2, 0, 1.8, 2.2, 3.8, 0xe7cca0);
      b.box(1.8, 5.2, 0, 1.8, 2.2, 3.8, 0xe7cca0);
      b.box(0, 6.2, 0, 3.0, 1.5, 3.8, 0xd6b88d);
      // Upper bridge roadway & vintage lamp posts!
      b.box(0, 7.7, 0, 13.0, 0.75, 4.4, 0x94a3b8);
      for (const lx of [-4.2, 0, 4.2]) {
        b.box(lx, 8.45, 1.9, 0.24, 1.4, 0.24, 0x1e293b);
        b.box(lx, 9.85, 1.9, 0.45, 0.45, 0.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Sleek suspended bicycle & pedestrian deck hanging beneath the arch!
      b.box(0, 4.4, 0, 8.4, 0.35, 2.0, 0x38bdf8);
      return true;
    }

    case 'luxgrundquarter': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534); // Steep wooded gorge slopes
      // Winding Alzette River flowing through the heart of the Grund!
      b.box(0, 0.65, 1.8, 13.0, 0.22, 3.4, 0x0284c7);
      // Arched medieval cobblestone river bridge!
      b.box(2.0, 0.85, 1.8, 2.4, 1.2, 4.2, 0xd6d3d1);
      // Dramatic Corniche fortress cliff rising behind the quarter!
      b.box(0, 0.65, -4.6, 13.0, 6.6, 2.6, 0x78716c);
      // Historic Neumünster Abbey & slender slate spire nestled in the valley!
      b.box(-2.4, 0.65, -1.6, 5.0, 3.6, 3.4, 0xfef3c7);
      b.box(-2.4, 4.25, -1.6, 5.4, 1.1, 3.7, 0x334155);
      b.box(-3.6, 5.35, -1.6, 1.4, 3.8, 1.4, 0x1e3a8a); // abbey church spire!
      // Pastel slate-roofed Grund riverside townhouses!
      b.box(3.4, 0.65, -1.6, 2.4, 3.0, 2.8, 0xfde68a);
      b.box(3.4, 3.65, -1.6, 2.6, 0.9, 3.0, 0x475569);
      b.box(5.4, 0.65, -1.8, 2.0, 2.6, 2.6, 0xfb7185);
      b.box(5.4, 3.25, -1.8, 2.2, 0.85, 2.8, 0x334155);
      return true;
    }

    case 'luxmullerthal': {
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x14532d); // Mossy Little Switzerland forest floor
      // Emerald-turquoise Black Ernz river pool below the falls!
      b.box(0, 0.65, 2.6, 7.6, 0.22, 5.6, 0x0d9488);
      // Towering moss-draped Mullerthal sandstone boulders flanking the gorge!
      b.box(-4.6, 0.65, -1.2, 3.8, 5.0, 6.8, 0x57534e);
      b.box(4.6, 0.65, -1.2, 3.8, 4.8, 6.8, 0x57534e);
      b.box(-4.6, 5.65, -1.2, 4.0, 0.8, 6.8, 0x15803d); // mossy rock cap
      b.box(4.6, 5.45, -1.2, 4.0, 0.8, 6.8, 0x16a34a);
      // Three foaming silver waterfalls tumbling under the bridge!
      for (const wx of [-1.8, 0, 1.8]) {
        b.box(wx, 0.85, 0.2, 1.1, 2.6, 0.6, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.45 });
      }
      // Storybook 1879 mossy stone arch bridge with rustic timber railings!
      b.box(0, 3.4, -0.6, 8.6, 1.1, 2.2, 0xa8a29e);
      b.box(0, 4.5, 0.4, 8.4, 0.8, 0.26, 0x78350f); // wooden railing
      b.box(0, 4.5, -1.6, 8.4, 0.8, 0.26, 0x78350f);
      // Lush beech forest trees crowning the gorge!
      for (const [tx, tz] of [[-4.4, -3.4], [4.4, -3.2]]) {
        b.box(tx, 6.2, tz, 0.55, 2.6, 0.55, 0x78350f);
        b.box(tx, 8.8, tz, 2.8, 1.8, 2.8, 0x22c55e);
      }
      return true;
    }

    case 'luxducalpalace': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0xd6d3d1); // Old Town cobblestone plaza
      // Ornate 1572 Flemish Renaissance golden-stone Grand Ducal Palace!
      b.box(0, 0.7, -1.8, 10.6, 5.0, 4.4, 0xe7cca0);
      // Steep dark slate Renaissance roof & ornate golden dormer gables!
      b.box(0, 5.7, -1.8, 11.0, 1.8, 4.8, 0x1e293b);
      for (const gx of [-3.2, 0, 3.2]) {
        b.box(gx, 5.7, 0.65, 1.6, 1.8, 0.35, 0xfde68a); // gilded Flemish gables
      }
      // Iconic twin pointed corner oriel turrets!
      for (const tx of [-4.8, 4.8]) {
        b.box(tx, 2.2, 0.4, 1.8, 4.4, 1.8, 0xfef3c7);
        b.box(tx, 6.6, 0.4, 2.0, 2.4, 2.0, 0x0f172a); // pointed slate spire!
        b.box(tx, 9.0, 0.4, 0.28, 1.0, 0.28, 0xfacc15);
      }
      // Gilded royal balcony & arched windows!
      b.box(0, 3.2, 0.55, 3.8, 0.65, 0.55, 0xd97706);
      for (const wx of [-2.4, 0, 2.4]) {
        b.box(wx, 1.6, 0.45, 1.1, 1.4, 0.16, 0x334155);
        b.box(wx, 4.0, 0.45, 1.1, 1.3, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Ceremonial sentry box & Luxembourg tricolor flag!
      b.box(-2.8, 0.7, 2.6, 1.1, 2.2, 1.1, 0x0ea5e9);
      return true;
    }

    case 'luxbourscheid': {
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x15803d); // Deep forested Sûre Valley
      // Steep triangular slate promontory rising 150 m above the river!
      b.box(0, 0.7, -0.4, 10.8, 2.4, 8.6, 0x475569);
      b.box(0, 3.1, -0.6, 9.2, 1.2, 7.2, 0x64748b);
      // Formidable medieval curtain wall studded with watchtowers!
      b.box(0, 4.3, 2.6, 9.0, 2.2, 0.85, 0xd6d3d1); // front curtain wall
      b.box(-4.2, 4.3, -0.6, 0.85, 2.2, 6.8, 0xd6d3d1); // west wall
      b.box(4.2, 4.3, -0.6, 0.85, 2.2, 6.8, 0xd6d3d1); // east wall
      // Six visible stone perimeter watchtowers around the ridge!
      for (const [tx, tz] of [[-4.4, 2.6], [0, 2.8], [4.4, 2.6], [-4.4, -3.4], [4.4, -3.4], [0, -4.0]]) {
        b.box(tx, 4.3, tz, 1.7, 3.4, 1.7, 0xe7e5e4);
      }
      // Towering Romanesque central keep & restored slate-roofed Stolzemburg House!
      b.box(-1.6, 4.3, -1.2, 2.8, 5.4, 2.8, 0xcbd5e1);
      b.box(1.8, 4.3, -1.4, 3.0, 4.2, 2.8, 0xfef3c7);
      b.box(1.8, 8.5, -1.4, 3.4, 1.6, 3.2, 0x1e3a8a); // slate roof of Stolzemburg House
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
