import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for the Top 5 Most Visited Countries:
// France, Spain, United States, Italy, Turkey (48 unique landmarks & dioramas)
export function buildTopFiveVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇫🇷 FRANCE
    // ==========================================
    case 'montstmichel': {
      b.box(0, 0, 0, 11.8, 0.55, 11.8, 0x0e7490); // tidal Atlantic bay
      b.box(0, 0.55, 0, 8.2, 1.5, 8.2, 0x64748b); // fortified rampart rock
      b.box(0, 2.05, 0, 6.4, 2.0, 6.4, 0x94a3b8); // medieval village tier
      b.box(0, 4.05, 0, 4.6, 2.4, 4.6, 0xcbd5e1); // Benedictine abbey
      b.box(0, 6.45, 0, 3.0, 1.8, 3.0, 0x475569); // slate roof
      b.box(0, 8.25, 0, 1.5, 2.6, 1.5, 0xe2e8f0); // tower
      b.box(0, 10.85, 0, 0.75, 2.6, 0.75, 0x334155); // Gothic spire
      b.box(0, 13.45, 0, 0.45, 0.9, 0.45, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      return true;
    }

    case 'versailles': {
      b.box(0, 0, 0, 12.2, 0.65, 10.6, 0x2d7a4a); // geometric royal gardens
      b.box(0, 0.65, 3.2, 2.6, 0.15, 3.8, 0x38bdf8); // reflecting canal
      const stone = 0xf5e9d3;
      const gold = 0xfbbf24;
      const slate = 0x334155;
      // U-shaped Baroque palace wings
      b.box(0, 0.65, -2.0, 10.4, 2.8, 3.2, stone);
      b.box(-4.2, 0.65, 0.4, 2.2, 2.6, 3.0, stone);
      b.box(4.2, 0.65, 0.4, 2.2, 2.6, 3.0, stone);
      b.box(0, 3.45, -2.0, 10.6, 0.7, 3.4, slate);
      b.box(0, 3.3, -0.35, 10.2, 0.35, 0.25, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 4.15, -2.0, 3.2, 1.1, 2.6, gold, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      return true;
    }

    case 'chambord': {
      b.box(0, 0, 0, 11.4, 0.65, 10.2, 0x3b7a4a);
      const lime = 0xf1ede4;
      const slate = 0x334155;
      b.box(0, 0.65, 0, 8.6, 3.2, 6.4, lime);
      b.box(0, 3.85, 0, 8.8, 0.8, 6.6, slate);
      // Four grand corner round-voxel towers
      b.corners(3.8, 0.65, 2.0, 4.4, 2.0, lime);
      b.corners(3.8, 5.05, 2.2, 1.8, 2.2, slate);
      b.corners(3.8, 6.85, 1.0, 1.2, 1.0, slate);
      // Fairytale central lantern spire & sculpted chimneys
      b.box(0, 4.65, 0, 3.2, 2.4, 3.2, lime);
      b.box(0, 7.05, 0, 1.6, 2.2, 1.6, lime);
      b.box(0, 9.25, 0, 0.7, 1.3, 0.7, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(-1.8, 4.65, 1.8, 0.7, 2.0, 0.7, lime);
      b.box(1.8, 4.65, 1.8, 0.7, 2.0, 0.7, lime);
      return true;
    }

    case 'montblanc': {
      b.box(0, 0, 0, 11.8, 0.8, 11.2, 0x2d6a4f);
      // Towering snow-crowned Mont Blanc massif
      b.box(-1.2, 0.8, -1.6, 7.6, 3.4, 6.4, 0x475569);
      b.box(-1.2, 4.2, -1.6, 5.8, 3.0, 4.8, 0xe2e8f0);
      b.box(-1.2, 7.2, -1.6, 3.4, 2.6, 3.0, 0xf8fafc);
      b.box(-1.2, 9.8, -1.6, 1.6, 1.4, 1.6, 0xffffff);
      // Cozy Chamonix timber chalet + snowy roof
      b.box(3.2, 0.8, 2.6, 3.0, 1.8, 2.6, 0x92400e);
      b.box(3.2, 2.6, 2.6, 3.5, 0.7, 3.0, 0xf8fafc);
      b.box(3.2, 1.4, 3.95, 1.0, 0.7, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Red Alpine cable car gondola hovering near peak
      b.box(2.4, 6.4, 0.6, 1.1, 0.9, 0.9, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.35 });
      return true;
    }

    case 'pontdugard': {
      b.box(0, 0, 0, 12.6, 0.55, 9.6, 0x0d9488); // Gardon river
      // Sun-drenched Provence banks with purple lavender rows
      b.box(-4.6, 0.55, 0, 3.4, 1.4, 9.6, 0x65a30d);
      b.box(4.6, 0.55, 0, 3.4, 1.4, 9.6, 0x65a30d);
      for (const lz of [-3.0, -1.5, 1.8, 3.2]) {
        b.box(-4.6, 1.95, lz, 2.6, 0.55, 0.8, 0x9333ea);
        b.box(4.6, 1.95, lz, 2.6, 0.55, 0.8, 0xa855f7);
      }
      const lime = 0xe3cba2;
      const dark = 0xc5a87a;
      // Three-tiered Roman aqueduct arches
      for (const px of [-3.2, -1.1, 1.1, 3.2]) {
        b.box(px, 0.55, 0, 1.0, 3.0, 1.8, lime);
        b.box(px, 4.15, 0, 0.9, 2.4, 1.5, dark);
      }
      b.box(0, 3.55, 0, 11.4, 0.65, 1.8, lime);
      b.box(0, 6.55, 0, 11.8, 0.6, 1.5, lime);
      for (let i = -5; i <= 5; i++) {
        b.box(i * 1.05, 7.15, 0, 0.45, 1.0, 1.1, dark);
      }
      b.box(0, 8.15, 0, 12.0, 0.55, 1.2, lime);
      return true;
    }

    case 'cotedazur': {
      // Azure Mediterranean Riviera bay + sandy promenade + pastel ochre villas
      b.box(0, 0, 2.4, 12.2, 0.5, 5.8, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.3 });
      b.box(0, 0, -2.4, 12.2, 0.9, 5.2, 0xf3d49b);
      // Pastel Riviera villas along Promenade des Anglais
      b.box(-3.6, 0.9, -3.2, 3.2, 3.4, 2.6, 0xfda4af); // blush pink
      b.box(-3.6, 4.3, -3.2, 3.5, 0.65, 2.9, 0xc2410c); // terracotta roof
      b.box(0.0, 0.9, -3.2, 3.4, 4.0, 2.6, 0xfde68a); // Riviera ochre
      b.box(0.0, 4.9, -3.2, 3.7, 0.65, 2.9, 0xb45309);
      b.box(3.6, 0.9, -3.2, 3.2, 3.2, 2.6, 0xfef3c7); // warm cream
      b.box(3.6, 4.1, -3.2, 3.5, 0.65, 2.9, 0xc2410c);
      // Blue & white Riviera parasols
      b.box(-2.0, 0.9, -0.7, 0.22, 1.2, 0.22, 0xf8fafc);
      b.box(-2.0, 2.1, -0.7, 1.7, 0.4, 1.7, 0x38bdf8);
      b.box(1.6, 0.9, -0.7, 0.22, 1.2, 0.22, 0xf8fafc);
      b.box(1.6, 2.1, -0.7, 1.7, 0.4, 1.7, 0xf8fafc);
      // White Riviera yacht on azure bay
      b.box(2.4, 0.5, 3.0, 2.8, 0.55, 1.1, 0xf8fafc);
      b.box(2.4, 1.05, 3.0, 0.2, 2.2, 0.2, 0x94a3b8);
      b.box(2.7, 1.4, 3.0, 1.4, 1.6, 0.18, 0xf8fafc);
      return true;
    }

    case 'dunepilat': {
      b.box(0, 0, 3.0, 12.2, 0.5, 4.8, 0x0369a1); // Atlantic ocean
      b.box(0, 0, -2.6, 12.2, 0.9, 5.2, 0x166534); // Landes pine forest
      // Sweeping 106 m golden sand megadune ridge
      b.box(0, 0.5, 0.0, 11.4, 1.5, 4.8, 0xe8c47a);
      b.box(0, 2.0, -0.2, 10.0, 1.6, 3.6, 0xf2d18c);
      b.box(0, 3.6, -0.4, 8.2, 1.5, 2.4, 0xf7dca0);
      b.box(0, 5.1, -0.5, 5.8, 1.1, 1.4, 0xfef3c7);
      // Maritime pine trees along back edge
      for (const px of [-3.6, -1.0, 1.8, 4.0]) {
        b.box(px, 0.9, -3.6, 0.55, 1.5, 0.55, 0x78350f);
        b.box(px, 2.4, -3.6, 2.0, 1.6, 2.0, 0x15803d);
        b.box(px, 4.0, -3.6, 1.3, 1.2, 1.3, 0x22c55e);
      }
      return true;
    }

    case 'strasbourg': {
      b.box(0, 0, 0, 10.6, 0.7, 9.8, 0x475569);
      const rose = 0xd48b7e;
      const darkRose = 0xb36a5e;
      b.box(0, 0.7, 0, 6.2, 5.6, 6.6, rose);
      b.box(0, 3.2, 3.35, 2.0, 2.0, 0.25, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.75 }); // stained glass rose window
      // Asymmetric iconic single soaring north spire!
      b.box(-1.8, 6.3, 1.8, 2.4, 4.2, 2.4, darkRose);
      b.box(-1.8, 10.5, 1.8, 1.6, 3.2, 1.6, rose);
      b.box(-1.8, 13.7, 1.8, 0.85, 2.8, 0.85, darkRose);
      b.box(1.8, 6.3, 1.8, 2.2, 1.4, 2.2, darkRose); // flat south tower
      return true;
    }

    case 'carnac': {
      b.box(0, 0, 0, 12.2, 0.75, 10.4, 0x2f7d47); // Brittany coastal meadow
      const granite = 0x94a3b8;
      const mossRock = 0x64748b;
      for (let row = -1; row <= 1; row++) {
        for (let col = -4; col <= 4; col += 2) {
          const h = 2.0 + ((Math.abs(col * 3 + row * 7)) % 3) * 0.9;
          b.box(col * 1.15, 0.75, row * 2.8, 1.1, h, 0.95, (col + row) % 2 === 0 ? granite : mossRock);
        }
      }
      return true;
    }

    // ==========================================
    // 🇪🇸 SPAIN
    // ==========================================
    case 'alhambra': {
      b.box(0, 0, 0, 12.0, 0.9, 10.8, 0x166534); // Sabika cypress hillside
      const terra = 0xc86d51;
      const sand = 0xe3b992;
      // Terracotta Moorish perimeter fortress walls & Comares Tower
      b.box(0, 0.9, -2.6, 9.6, 3.6, 2.2, terra);
      b.box(-3.6, 0.9, -2.6, 2.8, 6.2, 2.8, terra);
      b.box(-3.6, 7.1, -2.6, 3.0, 0.55, 3.0, sand);
      // Myrtle reflecting courtyard & slender Moorish arches
      b.box(1.0, 0.9, 1.6, 7.6, 1.0, 5.2, sand);
      b.box(1.0, 1.8, 1.6, 4.4, 0.2, 2.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(4.2, 1.9, 1.6, 1.4, 2.4, 4.6, sand);
      // Slender dark-green Andalusian cypresses
      b.box(-4.2, 0.9, 2.8, 0.9, 3.8, 0.9, 0x14532d);
      b.box(-2.8, 0.9, 3.6, 0.85, 3.2, 0.85, 0x166534);
      return true;
    }

    case 'madridpalace': {
      b.box(0, 0, 0, 12.2, 0.65, 10.6, 0x2d7a4a);
      b.box(0, 0.65, 2.8, 7.4, 0.3, 4.2, 0xcbd5e1); // Plaza de la Armeria
      const white = 0xf8fafc;
      const slate = 0x475569;
      b.box(0, 0.65, -1.6, 10.4, 3.8, 4.8, white);
      b.box(-4.4, 0.65, 1.8, 1.8, 3.2, 2.4, white);
      b.box(4.4, 0.65, 1.8, 1.8, 3.2, 2.4, white);
      b.box(0, 4.45, -1.6, 10.6, 0.75, 5.0, slate);
      b.box(0, 5.2, -1.6, 3.4, 1.2, 3.0, 0xe2e8f0);
      return true;
    }

    case 'plazaespana': {
      b.box(0, 0, 0, 12.2, 0.65, 10.4, 0xd6cfc2);
      // Semicircular turquoise moat canal
      b.box(0, 0.55, 1.4, 8.6, 0.2, 3.6, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      // Arched ceramic bridge across moat
      b.box(0, 0.75, 1.6, 1.6, 0.7, 3.8, 0xe07a5f);
      const brick = 0xc96643;
      const tile = 0x2563eb;
      // Curved Seville brick pavilion wings
      b.box(0, 0.65, -2.8, 8.2, 3.0, 2.4, brick);
      b.box(-4.4, 0.65, -1.0, 2.4, 2.8, 3.6, brick);
      b.box(4.4, 0.65, -1.0, 2.4, 2.8, 3.6, brick);
      b.box(0, 3.65, -2.8, 8.4, 0.45, 2.6, tile); // azulejo ceramic frieze
      // Twin towering 74 m end spires
      b.box(-4.8, 3.45, 0.4, 1.8, 5.2, 1.8, brick);
      b.box(4.8, 3.45, 0.4, 1.8, 5.2, 1.8, brick);
      b.box(-4.8, 8.65, 0.4, 1.0, 1.6, 1.0, 0xfbbf24);
      b.box(4.8, 8.65, 0.4, 1.0, 1.6, 1.0, 0xfbbf24);
      return true;
    }

    case 'ibizabeach': {
      // Crystal Balearic cove + limestone cliff + whitewashed cubic villas + yacht
      b.box(0, 0, 2.0, 12.2, 0.5, 6.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      b.box(0, 0, -2.5, 12.2, 0.9, 4.6, 0xf2d18c); // golden cove sand
      b.box(-3.6, 0.9, -2.8, 4.8, 2.8, 4.0, 0xb8a388); // cliff headland
      // Whitewashed Balearic cubic villas perched on cliff
      b.box(-4.0, 3.7, -3.0, 2.6, 1.8, 2.2, 0xffffff);
      b.box(-2.0, 3.7, -2.2, 2.0, 1.4, 1.8, 0xf8fafc);
      // Pine tree & golden parasols
      b.box(3.8, 0.9, -3.2, 0.55, 2.2, 0.55, 0x78350f);
      b.box(3.8, 3.0, -3.2, 2.6, 1.4, 2.6, 0x15803d);
      b.box(1.4, 0.9, -1.2, 0.22, 1.2, 0.22, 0xf8fafc);
      b.box(1.4, 2.1, -1.2, 1.7, 0.4, 1.7, 0xfbbf24);
      // White anchored sailboat
      b.box(2.2, 0.5, 2.6, 2.6, 0.55, 1.1, 0xffffff);
      b.box(2.2, 1.05, 2.6, 0.18, 2.4, 0.18, 0x64748b);
      b.box(2.5, 1.5, 2.6, 1.4, 1.7, 0.18, 0xf8fafc);
      return true;
    }

    case 'guggenheim': {
      b.box(0, 0, 2.2, 12.2, 0.5, 5.4, 0x0e7490); // Nervión river & reflecting pool
      b.box(0, 0, -1.8, 12.2, 0.85, 5.4, 0x64748b);
      const ti1 = 0xe2e8f0;
      const ti2 = 0xcbd5e1;
      const ti3 = 0x94a3b8;
      // Swooping Frank Gehry titanium sculptural volumes
      b.box(-3.2, 0.85, -1.2, 3.6, 3.8, 3.2, ti1);
      b.box(-2.4, 4.65, -1.4, 2.6, 2.2, 2.4, ti2);
      b.box(0.4, 0.85, -1.0, 4.4, 5.4, 3.8, ti2);
      b.box(0.8, 6.25, -1.2, 3.2, 2.2, 2.6, ti1);
      b.box(3.6, 0.85, -0.6, 3.4, 3.2, 3.0, ti3);
      b.box(0.4, 1.2, 0.95, 2.6, 3.6, 0.35, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      return true;
    }

    case 'segovia': {
      b.box(0, 0, 0, 12.4, 0.7, 6.4, 0x475569);
      const gran = 0xc9b393;
      const dark = 0xa89274;
      // Double-tier Roman granite arches striding across Segovia
      for (const px of [-4.8, -2.4, 0, 2.4, 4.8]) {
        b.box(px, 0.7, 0, 1.0, 4.0, 1.5, gran);
        b.box(px, 5.3, 0, 0.85, 2.6, 1.3, dark);
      }
      b.box(0, 4.7, 0, 11.4, 0.65, 1.6, gran);
      b.box(0, 7.9, 0, 11.8, 0.85, 1.4, gran);
      return true;
    }

    case 'santiago': {
      b.box(0, 0, 0, 10.8, 0.75, 9.8, 0x64748b);
      const gran = 0xb8b2a6;
      const shade = 0x8f8a80;
      b.box(0, 0.75, 3.2, 4.6, 1.2, 1.8, shade); // Pilgrim double staircase
      b.box(0, 0.75, 0, 7.8, 5.2, 5.2, gran);
      // Ornate Baroque twin Obradoiro towers
      b.box(-2.9, 5.95, 1.4, 2.2, 4.6, 2.2, gran);
      b.box(2.9, 5.95, 1.4, 2.2, 4.6, 2.2, gran);
      b.box(-2.9, 10.55, 1.4, 1.3, 2.2, 1.3, shade);
      b.box(2.9, 10.55, 1.4, 1.3, 2.2, 1.3, shade);
      b.box(0, 5.95, 1.2, 3.0, 2.6, 1.8, shade);
      return true;
    }

    case 'valenciaarts': {
      b.box(0, 0, 0, 12.6, 0.55, 10.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.4 });
      const white = 0xf8fafc;
      const glass = 0xbae6fd;
      // Eye-shaped L'Hemisferic ribbed shell
      b.box(0, 0.55, 0, 9.2, 0.6, 4.8, white);
      b.box(0, 1.15, 0, 7.4, 2.2, 3.8, glass, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      b.box(0, 3.35, 0, 5.6, 1.4, 3.0, white);
      b.box(0, 4.75, 0, 3.4, 0.9, 2.2, white);
      // Calatrava skeletal ribs
      for (const rx of [-3.2, -1.6, 0, 1.6, 3.2]) {
        b.box(rx, 1.15, 2.0, 0.35, 2.8, 0.4, white);
        b.box(rx, 1.15, -2.0, 0.35, 2.8, 0.4, white);
      }
      return true;
    }

    case 'teide': {
      b.box(0, 0, 0, 12.2, 0.55, 12.2, 0x0369a1); // Atlantic Ocean
      b.box(0, 0.55, 0, 9.8, 1.2, 9.8, 0xb45309); // volcanic basalt island
      b.box(0, 1.75, 0, 7.6, 1.8, 7.6, 0x92400e);
      b.box(0, 3.55, 0, 5.4, 2.0, 5.4, 0x78716c);
      b.box(0, 5.55, 0, 3.4, 2.0, 3.4, 0xd6d3d1);
      b.box(0, 7.55, 0, 1.8, 1.4, 1.8, 0xf8fafc); // snow-dusted cone
      return true;
    }

    case 'lamancha': {
      b.box(0, 0, 0, 12.2, 0.9, 9.0, 0xc89d54); // golden La Mancha ridge
      // Two classic whitewashed Don Quixote windmills
      const mills = [
        { x: -2.4, z: 0, s: 1.0 },
        { x: 3.0, z: -0.6, s: 0.85 },
      ];
      for (const m of mills) {
        b.box(m.x, 0.9, m.z, 2.6 * m.s, 4.8 * m.s, 2.6 * m.s, 0xf8fafc);
        b.box(m.x, 0.9 + 4.8 * m.s, m.z, 2.8 * m.s, 1.5 * m.s, 2.8 * m.s, 0x334155);
        b.box(m.x, 0.9 + 6.3 * m.s, m.z, 1.4 * m.s, 1.0 * m.s, 1.4 * m.s, 0x1e293b);
        // Four crossing wooden lattice sails
        const cy = 0.9 + 5.0 * m.s;
        const cz = m.z + 1.55 * m.s;
        b.box(m.x, cy, cz, 5.2 * m.s, 0.65 * m.s, 0.25, 0x78350f);
        b.box(m.x, cy, cz, 0.65 * m.s, 5.2 * m.s, 0.25, 0x78350f);
      }
      return true;
    }

    // ==========================================
    // 🇺🇸 UNITED STATES
    // ==========================================
    case 'grandcanyon': {
      // Winding turquoise Colorado River cutting through striped red-rock mesas
      b.box(0, 0, 0, 12.2, 0.6, 10.6, 0x0e7490);
      const layers = [
        { y: 0.6, h: 1.2, col: 0x991b1b },
        { y: 1.8, h: 1.2, col: 0xc2410c },
        { y: 3.0, h: 1.1, col: 0xea580c },
        { y: 4.1, h: 1.0, col: 0xd97706 },
        { y: 5.1, h: 0.85, col: 0xe8b97a },
      ];
      for (let i = 0; i < layers.length; i++) {
        const l = layers[i];
        const shrink = i * 0.45;
        b.box(-3.6 - shrink * 0.3, l.y, -0.5, 4.4 - shrink * 0.35, l.h, 9.6 - shrink * 0.4, l.col);
        b.box(3.8 + shrink * 0.3, l.y, 0.5, 4.2 - shrink * 0.35, l.h, 9.2 - shrink * 0.4, l.col);
      }
      return true;
    }

    case 'uscapitol': {
      b.box(0, 0, 0, 12.6, 0.65, 9.4, 0x2d7a4a);
      const marble = 0xf8fafc;
      const shade = 0xe2e8f0;
      b.box(0, 0.65, 0, 11.2, 2.8, 4.2, marble);
      b.box(-4.2, 0.65, 0.5, 2.8, 3.0, 4.8, shade);
      b.box(4.2, 0.65, 0.5, 2.8, 3.0, 4.8, shade);
      // Iconic white Capitol dome
      b.box(0, 3.45, 0, 4.0, 2.0, 4.0, marble);
      b.box(0, 5.45, 0, 3.4, 1.8, 3.4, shade);
      b.box(0, 7.25, 0, 2.2, 1.3, 2.2, marble);
      b.box(0, 8.55, 0, 1.1, 1.2, 1.1, marble);
      b.box(0, 9.75, 0, 0.45, 0.9, 0.45, 0x64748b);
      return true;
    }

    case 'miamibeach': {
      // Turquoise Atlantic surf + powdery white sand + pastel Art Deco lifeguard stand + palms
      b.box(0, 0, 2.6, 12.2, 0.5, 5.4, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.3 });
      b.box(0, 0, -2.2, 12.2, 0.85, 5.6, 0xfef3c7);
      // Iconic pastel Art Deco lifeguard tower on stilts
      b.corners(1.1, 0.85, 0.35, 1.6, 0.35, 0xe2e8f0);
      b.box(0, 2.45, -1.0, 3.0, 2.2, 2.6, 0xf472b6); // neon pastel pink
      b.box(0, 3.1, 0.35, 2.2, 1.0, 0.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.6 });
      b.box(0, 4.65, -1.0, 3.6, 0.55, 3.2, 0x2dd4bf); // mint teal overhanging roof
      b.box(0, 5.2, -1.0, 2.2, 0.45, 2.0, 0xfde047); // sunny yellow trim
      // Royal palm trees
      for (const px of [-4.0, 4.0]) {
        b.box(px, 0.85, -3.2, 0.5, 4.2, 0.5, 0x92400e);
        b.box(px, 5.05, -3.2, 3.0, 0.45, 0.85, 0x22c55e);
        b.box(px, 5.05, -3.2, 0.85, 0.45, 3.0, 0x16a34a);
      }
      return true;
    }

    case 'chicago': {
      b.box(0, 0, 0, 11.4, 0.7, 10.4, 0x334155);
      // Bundled-tube black Willis Tower skyscraper with twin white spires
      const black = 0x0f172a;
      const win = 0x38bdf8;
      b.box(-2.0, 0.7, -1.6, 4.2, 4.6, 4.2, black);
      b.box(-2.4, 5.3, -1.8, 3.2, 3.6, 3.2, 0x1e293b);
      b.box(-2.6, 8.9, -2.0, 2.2, 3.4, 2.2, black);
      b.box(-2.0, 12.3, -2.0, 0.35, 3.2, 0.35, 0xf8fafc);
      b.box(-3.1, 12.3, -2.0, 0.35, 3.2, 0.35, 0xf8fafc);
      b.box(-2.0, 4.0, 0.55, 3.0, 0.35, 0.15, win, { emissive: 0x38bdf8, emissiveIntensity: 0.7 });
      // Mirror-silver Cloud Gate (The Bean) in Millennium Park
      b.box(2.4, 0.7, 2.2, 3.8, 0.4, 3.2, 0x22c55e);
      b.box(2.4, 1.1, 2.2, 2.8, 1.8, 1.8, 0xe2e8f0, { emissive: 0x94a3b8, emissiveIntensity: 0.3 });
      b.box(2.4, 2.9, 2.2, 2.0, 0.65, 1.4, 0xf8fafc);
      return true;
    }

    case 'yellowstone': {
      b.box(0, 0, 0, 12.0, 0.75, 11.2, 0x3f6212);
      // Rainbow Grand Prismatic geothermal spring terrace
      b.box(2.2, 0.75, 1.8, 5.6, 0.25, 5.0, 0xf97316);
      b.box(2.2, 0.85, 1.8, 4.4, 0.25, 3.8, 0xfacc15);
      b.box(2.2, 0.95, 1.8, 3.2, 0.25, 2.8, 0x14b8a6);
      b.box(2.2, 1.05, 1.8, 2.0, 0.25, 1.8, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.5 });
      // Old Faithful mineral cone & towering steaming eruption plume!
      b.box(-2.8, 0.75, -1.0, 3.4, 1.2, 3.4, 0xe7dcc8);
      b.box(-2.8, 1.95, -1.0, 1.1, 3.8, 1.1, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.5 });
      b.box(-2.8, 5.75, -1.0, 1.8, 2.6, 1.8, 0xf8fafc, { opacity: 0.9 });
      b.box(-2.8, 8.35, -1.0, 2.4, 1.6, 2.4, 0xffffff, { opacity: 0.8 });
      // Evergreen pines
      b.box(-4.2, 0.75, -3.6, 1.8, 3.4, 1.8, 0x166534);
      b.box(4.2, 0.75, -3.4, 1.8, 3.8, 1.8, 0x15803d);
      return true;
    }

    case 'rushmore': {
      b.box(0, 0, 0, 12.0, 0.9, 9.6, 0x166534); // Black Hills pine base
      // Pale granite massif cliff
      b.box(0, 0.9, -1.2, 10.6, 6.2, 4.8, 0x94a3b8);
      b.box(0, 7.1, -1.6, 8.6, 2.2, 3.6, 0xcbd5e1);
      // Four sculpted 18m presidential portraits along the cliff face
      for (const fx of [-3.3, -1.1, 1.1, 3.3]) {
        b.box(fx, 3.4, 1.35, 1.6, 2.6, 1.0, 0xe2e8f0);
        b.box(fx, 4.9, 1.45, 1.4, 0.6, 0.9, 0xf1f5f9); // brow/hairline
      }
      // Foothill pines
      b.box(-4.4, 0.9, 2.6, 1.6, 2.6, 1.6, 0x15803d);
      b.box(4.4, 0.9, 2.6, 1.6, 2.8, 1.6, 0x15803d);
      return true;
    }

    case 'lasvegas': {
      b.box(0, 0, 0, 12.2, 0.65, 10.6, 0x1e293b); // Desert boulevard
      // Glowing neon Strip resort towers & fountains
      b.box(-3.6, 0.65, -1.8, 2.6, 6.4, 2.6, 0x334155);
      b.box(-3.6, 2.4, -0.45, 2.2, 4.2, 0.2, 0xf43f5e, { emissive: 0xf43f5e, emissiveIntensity: 0.9 });
      b.box(-0.6, 0.65, -2.4, 2.8, 7.8, 2.4, 0x0f172a);
      b.box(-0.6, 4.2, -1.15, 2.2, 3.6, 0.2, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Bellagio turquoise fountain
      b.box(-1.6, 0.65, 2.6, 5.2, 0.35, 2.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.7 });
      // Iconic luminous futuristic LED Sphere!
      b.box(3.4, 0.65, 0.4, 3.8, 3.6, 3.8, 0x8b5cf6, { emissive: 0x7c3aed, emissiveIntensity: 0.85 });
      b.box(3.4, 4.25, 0.4, 2.8, 1.2, 2.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.95 });
      return true;
    }

    case 'hollywood': {
      b.box(0, 0, 0, 12.6, 0.8, 9.4, 0x65a30d);
      // Chaparral slopes of Mount Lee
      b.box(0, 0.8, -1.4, 11.8, 3.0, 5.2, 0x857f4b);
      b.box(0, 3.8, -2.2, 10.4, 2.4, 3.6, 0x6b6f3d);
      // Crisp white HOLLYWOOD letter blocks lined along the hillside!
      for (let i = -4; i <= 4; i++) {
        b.box(i * 1.1, 4.2, -0.2, 0.75, 2.4, 0.4, 0xffffff, { emissive: 0xf8fafc, emissiveIntensity: 0.25 });
      }
      // Tall LA palm trees along foreground boulevard
      for (const px of [-4.4, 4.4]) {
        b.box(px, 0.8, 3.0, 0.45, 4.0, 0.45, 0x92400e);
        b.box(px, 4.8, 3.0, 2.6, 0.45, 0.8, 0x22c55e);
        b.box(px, 4.8, 3.0, 0.8, 0.45, 2.6, 0x16a34a);
      }
      return true;
    }

    case 'alamo': {
      b.box(0, 0, 0, 11.4, 0.7, 9.6, 0xd4b27c);
      const lime = 0xe7dcc6;
      const dark = 0xc9ba9e;
      b.box(0, 0.7, 0, 8.8, 3.8, 4.6, lime);
      // Signature bell-curved Alamo top parapet
      b.box(0, 4.5, 1.8, 4.2, 1.4, 1.0, lime);
      b.box(0, 5.9, 1.8, 2.4, 0.8, 1.0, dark);
      b.box(0, 0.7, 2.35, 1.6, 2.4, 0.25, 0x5c341d); // wooden doorway
      // Desert cactuses
      b.box(-4.2, 0.7, 3.0, 0.6, 2.0, 0.6, 0x15803d);
      b.box(4.2, 0.7, 2.8, 0.6, 2.2, 0.6, 0x16a34a);
      return true;
    }

    case 'hawaii': {
      // Turquoise Pacific surfing bay + golden crescent beach + Diamond Head volcanic crater
      b.box(0, 0, 2.6, 12.2, 0.5, 5.6, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 0.5, 0.8, 12.2, 0.2, 1.1, 0xe0f2fe);
      b.box(0, 0, -2.2, 12.2, 0.85, 5.6, 0xf2c97d);
      // Iconic emerald Diamond Head crater ridge
      b.box(-2.4, 0.85, -2.8, 7.0, 2.4, 4.2, 0x15803d);
      b.box(-3.2, 3.25, -3.0, 4.6, 2.2, 3.0, 0x166534);
      b.box(-4.0, 5.45, -3.0, 2.4, 1.4, 2.0, 0x4d7c0f);
      // Swaying palm + bright surfboard
      b.box(3.6, 0.85, -2.0, 0.5, 4.0, 0.5, 0x92400e);
      b.box(3.6, 4.85, -2.0, 3.0, 0.45, 0.85, 0x22c55e);
      b.box(3.6, 4.85, -2.0, 0.85, 0.45, 3.0, 0x16a34a);
      b.box(1.8, 0.9, -0.2, 0.55, 0.2, 1.6, 0xf43f5e);
      return true;
    }

    case 'denali': {
      b.box(0, 0, 0, 12.0, 0.8, 11.2, 0xe2e8f0); // Alaskan snow tundra
      // Towering Denali snowy massif
      b.box(-1.0, 0.8, -1.6, 8.0, 3.4, 6.0, 0x475569);
      b.box(-1.0, 4.2, -1.6, 6.0, 3.2, 4.4, 0xcbd5e1);
      b.box(-1.0, 7.4, -1.6, 3.6, 2.6, 2.8, 0xf8fafc);
      // Shimmering emerald Aurora Borealis ribbon overhead!
      b.box(-2.4, 10.6, -2.2, 3.4, 1.4, 0.45, 0x34d399, { emissive: 0x10b981, emissiveIntensity: 1.1, opacity: 0.85 });
      b.box(1.2, 11.2, -1.6, 3.8, 1.5, 0.45, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 1.1, opacity: 0.82 });
      // Cozy illuminated Alaskan timber cabin
      b.box(3.4, 0.8, 2.8, 2.6, 1.6, 2.2, 0x78350f);
      b.box(3.4, 2.4, 2.8, 3.0, 0.65, 2.6, 0xf8fafc);
      b.box(3.4, 1.3, 3.95, 0.9, 0.65, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      return true;
    }

    // ==========================================
    // 🇮🇹 ITALY
    // ==========================================
    case 'venice': {
      b.box(0, 0, 0, 12.2, 0.55, 10.6, 0x0d9488); // Grand Canal emerald water
      // Venetian terracotta & ochre palazzos on both canal banks
      b.box(-4.4, 0.55, 0, 3.4, 3.4, 9.6, 0xfda4af);
      b.box(-4.4, 3.95, 0, 3.6, 0.6, 9.8, 0xb45309);
      b.box(4.4, 0.55, 0, 3.4, 3.2, 9.6, 0xfde68a);
      b.box(4.4, 3.75, 0, 3.6, 0.6, 9.8, 0xc2410c);
      // Iconic white marble Rialto Bridge arching over the canal
      b.box(0, 1.75, 0.4, 6.2, 0.8, 2.4, 0xf8fafc);
      b.box(0, 2.55, 0.4, 3.4, 1.1, 2.2, 0xe2e8f0);
      // Sleek black Venetian gondola gliding beneath bridge
      b.box(0.2, 0.55, 3.4, 0.75, 0.45, 3.0, 0x0f172a);
      // St. Mark's red-brick Campanile rising in background
      b.box(4.4, 4.35, -3.2, 2.0, 5.2, 2.0, 0xb91c1c);
      b.box(4.4, 9.55, -3.2, 1.4, 1.8, 1.4, 0xf8fafc);
      b.box(4.4, 11.35, -3.2, 1.2, 1.8, 1.2, 0x92400e);
      return true;
    }

    case 'florenceduomo': {
      b.box(0, 0, 0, 11.8, 0.7, 10.2, 0x475569);
      const marble = 0xf8fafc;
      const greenTrim = 0x166534;
      const terra = 0xc2410c;
      // Marble-striped cathedral nave
      b.box(-1.6, 0.7, 0, 6.6, 4.2, 5.2, marble);
      b.box(-1.6, 2.4, 2.65, 6.4, 0.45, 0.15, greenTrim);
      // Brunelleschi's monumental terracotta octagonal dome
      b.box(2.2, 0.7, 0, 5.2, 4.6, 5.2, marble);
      b.box(2.2, 5.3, 0, 5.0, 2.2, 5.0, terra);
      b.box(2.2, 7.5, 0, 3.6, 1.8, 3.6, 0xea580c);
      b.box(2.2, 9.3, 0, 2.0, 1.2, 2.0, terra);
      b.box(2.2, 10.5, 0, 1.2, 1.6, 1.2, marble); // white marble lantern
      b.box(2.2, 12.1, 0, 0.55, 0.75, 0.55, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'milanduomo': {
      b.box(0, 0, 0, 11.2, 0.7, 10.4, 0x64748b);
      const marble = 0xf5f0f0;
      const shade = 0xe2d9dc;
      b.box(0, 0.7, 0, 8.6, 4.6, 6.8, marble);
      b.box(0, 5.3, 0, 6.4, 1.8, 5.8, shade);
      // Forest of delicate Candoglia marble Gothic spires
      for (const sx of [-3.8, -1.9, 0, 1.9, 3.8]) {
        b.box(sx, 5.3, 3.0, 0.6, 2.8, 0.6, marble);
        b.box(sx, 5.3, -3.0, 0.6, 2.8, 0.6, marble);
      }
      // Central tall spire crowned with golden Madonnina
      b.box(0, 7.1, 0, 2.2, 3.4, 2.2, marble);
      b.box(0, 10.5, 0, 1.0, 2.2, 1.0, shade);
      b.box(0, 12.7, 0, 0.5, 1.0, 0.5, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      return true;
    }

    case 'amalfi': {
      // Sparkling Tyrrhenian turquoise sea + vertical Positano pastel cliffside village!
      b.box(0, 0, 2.8, 12.0, 0.5, 5.2, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.3 });
      b.box(0, 0, -2.0, 12.0, 1.8, 5.6, 0x78716c);
      b.box(0, 1.8, -2.8, 11.0, 2.4, 4.0, 0x57534e);
      b.box(0, 4.2, -3.4, 9.2, 2.4, 2.8, 0x44403c);
      // Stacked coral, lemon-yellow, peach & white cliffside villas
      const villas = [
        { x: -3.2, y: 1.8, z: -0.2, col: 0xfb7185 },
        { x: 0.0, y: 1.8, z: 0.0, col: 0xfde047 },
        { x: 3.2, y: 1.8, z: -0.2, col: 0xfef3c7 },
        { x: -2.2, y: 4.2, z: -1.6, col: 0xfdba74 },
        { x: 1.4, y: 4.2, z: -1.6, col: 0xfda4af },
        { x: -0.4, y: 6.6, z: -2.8, col: 0xf8fafc },
      ];
      for (const v of villas) {
        b.box(v.x, v.y, v.z, 2.4, 1.9, 2.0, v.col);
        b.box(v.x, v.y + 1.9, v.z, 2.6, 0.45, 2.2, 0xc2410c);
      }
      // Colorful beach parasols along Positano cove
      b.box(-1.6, 0.5, 1.4, 1.4, 0.4, 1.4, 0xf97316);
      b.box(1.8, 0.5, 1.4, 1.4, 0.4, 1.4, 0x38bdf8);
      return true;
    }

    case 'vesuvius': {
      b.box(0, 0, 0, 12.0, 0.75, 11.2, 0x65a30d);
      // Mount Vesuvius iconic volcano cone & wispy plume
      b.box(-1.2, 0.75, -2.2, 8.2, 2.4, 5.4, 0x57534e);
      b.box(-1.2, 3.15, -2.2, 5.8, 2.4, 4.0, 0x44403c);
      b.box(-1.2, 5.55, -2.2, 3.4, 1.8, 2.6, 0x292524);
      b.box(-1.2, 7.45, -2.2, 1.4, 1.2, 1.4, 0xe2e8f0, { opacity: 0.75 });
      b.box(-0.6, 8.65, -2.2, 2.0, 1.1, 1.8, 0xf8fafc, { opacity: 0.65 });
      // Ancient Pompeii Roman marble colonnade in foreground
      b.box(0.6, 0.75, 2.8, 8.0, 0.7, 3.2, 0xd6cfc2);
      for (const cx of [-2.4, -0.6, 1.2, 3.0]) {
        b.box(cx, 1.45, 2.8, 0.65, 3.2, 0.65, 0xf5efe2);
      }
      b.box(-1.5, 4.65, 2.8, 2.8, 0.55, 0.85, 0xe7dec8);
      return true;
    }

    case 'trevi': {
      b.box(0, 0, 0, 11.6, 0.65, 10.2, 0x64748b);
      // Glowing aquamarine wishing basin
      b.box(0, 0.65, 1.8, 9.6, 0.85, 4.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      // Baroque travertine triumphal facade
      const trav = 0xf5efe2;
      const shade = 0xd6c9b2;
      b.box(0, 0.65, -2.2, 10.2, 5.4, 3.0, trav);
      b.box(0, 6.05, -2.2, 10.6, 0.7, 3.4, shade);
      b.box(0, 6.75, -2.2, 5.0, 1.4, 2.4, trav);
      // Central Oceanus alcove & cascading water
      b.box(0, 1.5, -0.6, 2.4, 3.4, 0.6, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      b.box(0, 0.9, 0.3, 4.6, 1.0, 1.4, 0xe0f2fe);
      return true;
    }

    case 'dolomites': {
      b.box(0, 0, 0, 12.2, 0.9, 10.4, 0x15803d); // emerald alpine meadow
      const pale = 0xe2e8f0;
      const blush = 0xf5d0c5; // Enrosadira alpenglow tint!
      // Three iconic vertical jagged Tre Cime towers
      b.box(-3.2, 0.9, -0.8, 2.8, 5.4, 2.8, pale);
      b.box(-3.2, 6.3, -0.8, 1.8, 2.8, 1.8, blush);
      b.box(0.0, 0.9, -1.0, 3.2, 6.8, 3.0, pale);
      b.box(0.0, 7.7, -1.0, 2.0, 3.2, 2.0, blush);
      b.box(3.2, 0.9, -0.6, 2.6, 5.0, 2.6, pale);
      b.box(3.2, 5.9, -0.6, 1.6, 2.4, 1.6, blush);
      return true;
    }

    case 'etna': {
      b.box(0, 0, 0, 12.2, 0.55, 12.2, 0x0369a1); // Ionian Sea
      b.box(0, 0.55, 0, 10.0, 1.2, 10.0, 0x15803d); // Sicilian citrus foothills
      b.box(0, 1.75, 0, 7.8, 1.8, 7.8, 0x334155);
      b.box(0, 3.55, 0, 5.6, 2.0, 5.6, 0x1e293b);
      b.box(0, 5.55, 0, 3.6, 1.8, 3.6, 0xe2e8f0); // snow-streaked cone
      // Glowing molten lava crater rim!
      b.box(0, 7.35, 0, 1.8, 0.65, 1.8, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.3 });
      b.box(0, 7.8, 0, 0.9, 0.5, 0.9, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 1.5 });
      return true;
    }

    case 'sardinia': {
      // Translucent Costa Smeralda lagoon + pink granite headland + white beach + yacht
      b.box(0, 0, 1.8, 12.2, 0.5, 7.2, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      b.box(0, 0, -2.6, 12.2, 0.85, 4.2, 0xf8fafc); // blinding white sand
      b.box(-3.6, 0.85, -2.6, 4.4, 2.8, 3.8, 0xd4a395); // pink granite boulders
      b.box(-2.8, 3.65, -2.8, 2.6, 1.6, 2.4, 0xc49082);
      b.box(3.4, 0.85, -3.0, 2.4, 1.8, 2.4, 0x15803d); // Mediterranean pines
      // White sailing yacht
      b.box(1.8, 0.5, 2.2, 3.0, 0.55, 1.2, 0xffffff);
      b.box(1.8, 1.05, 2.2, 0.2, 2.6, 0.2, 0x64748b);
      b.box(2.1, 1.6, 2.2, 1.6, 1.8, 0.18, 0xf8fafc);
      return true;
    }

    // ==========================================
    // 🇹🇷 TURKEY
    // ==========================================
    case 'cappadocia': {
      b.box(0, 0, 0, 12.0, 0.85, 11.2, 0xd6b078); // Göreme golden valley
      const tuff = 0xe8c48d;
      const cap = 0x78553b;
      // Sculpted volcanic fairy chimneys with dark basalt caps
      const chimneys = [
        { x: -3.2, z: -1.8, h: 4.0, w: 2.0 },
        { x: 0.6, z: -2.2, h: 4.8, w: 2.2 },
        { x: 3.6, z: 0.4, h: 3.4, w: 1.8 },
        { x: -1.8, z: 2.4, h: 3.0, w: 1.7 },
      ];
      for (const c of chimneys) {
        b.box(c.x, 0.85, c.z, c.w, c.h * 0.65, c.w, tuff);
        b.box(c.x, 0.85 + c.h * 0.65, c.z, c.w * 0.65, c.h * 0.35, c.w * 0.65, tuff);
        b.box(c.x, 0.85 + c.h, c.z, c.w * 0.85, 0.65, c.w * 0.85, cap);
      }
      // Colorful floating sunrise hot-air balloons hovering above the valley!
      const balloons = [
        { x: -2.6, y: 8.2, z: 1.0, col: 0xf43f5e, stripe: 0xfde047 },
        { x: 1.8, y: 9.6, z: -0.6, col: 0x38bdf8, stripe: 0xf8fafc },
        { x: 3.2, y: 7.4, z: 2.6, col: 0xf97316, stripe: 0x22c55e },
      ];
      for (const bl of balloons) {
        b.box(bl.x, bl.y - 1.1, bl.z, 0.55, 0.5, 0.55, 0x92400e); // basket
        b.box(bl.x, bl.y, bl.z, 1.9, 1.8, 1.9, bl.col, { emissive: bl.col, emissiveIntensity: 0.25 });
        b.box(bl.x, bl.y + 0.6, bl.z, 2.05, 0.55, 2.05, bl.stripe);
        b.box(bl.x, bl.y + 1.8, bl.z, 1.3, 0.6, 1.3, bl.col);
      }
      return true;
    }

    case 'pamukkale': {
      b.box(0, 0, 0, 12.2, 0.7, 11.2, 0x65a30d);
      // Cascading snow-white stepped travertine cliffs filled with glowing sky-blue thermal pools!
      for (let tier = 0; tier < 5; tier++) {
        const w = 10.6 - tier * 1.3;
        const d = 8.6 - tier * 1.4;
        const y = 0.7 + tier * 1.15;
        const z = -tier * 0.65;
        b.box(0, y, z, w, 1.15, d, 0xf8fafc);
        b.box(0, y + 1.05, z + d * 0.16, w - 1.4, 0.2, d * 0.52, 0x7dd3fc, {
          emissive: 0x38bdf8,
          emissiveIntensity: 0.45,
        });
      }
      return true;
    }

    case 'ephesus': {
      b.box(0, 0, 0, 11.4, 0.7, 9.6, 0xc9b99c);
      const marble = 0xf5efe2;
      const warm = 0xdccdb3;
      b.box(0, 0.7, 0.8, 8.6, 0.85, 2.6, warm); // 9-step marble entrance
      b.box(0, 1.55, -1.6, 8.4, 5.4, 2.4, warm); // back wall
      // Two-story paired Corinthian colonnade
      for (const cx of [-3.4, -1.2, 1.2, 3.4]) {
        b.box(cx, 1.55, 0.6, 0.65, 2.8, 0.65, marble);
        b.box(cx, 4.75, 0.6, 0.6, 2.4, 0.6, marble);
      }
      b.box(0, 4.35, 0.4, 8.8, 0.45, 1.4, marble);
      b.box(0, 7.15, 0.4, 8.8, 0.65, 1.6, marble);
      b.box(0, 7.8, 0.4, 3.6, 0.9, 1.2, warm); // central triangular pediment
      return true;
    }

    case 'antalyabeach': {
      // Turquoise Mediterranean bay + Düden cliff waterfall pouring straight into sea + golden beach
      b.box(0, 0, 2.2, 12.2, 0.5, 6.4, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(-3.2, 0, -2.4, 5.8, 4.2, 4.8, 0xb8a388); // limestone coastal cliff
      b.box(-3.2, 4.2, -2.4, 5.8, 0.6, 4.8, 0x22c55e);
      // Waterfall cascading directly into the Mediterranean
      b.box(-3.0, 0.5, 0.15, 2.0, 4.0, 0.5, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.55 });
      b.box(-3.0, 0.5, 0.8, 2.8, 0.45, 1.4, 0xe0f2fe);
      // Golden Antalya beach & vibrant parasols
      b.box(3.0, 0, -2.2, 6.2, 0.9, 5.2, 0xf2c97d);
      b.box(1.8, 0.9, -1.0, 0.22, 1.2, 0.22, 0xf8fafc);
      b.box(1.8, 2.1, -1.0, 1.7, 0.4, 1.7, 0xf97316);
      b.box(4.2, 0.9, -1.2, 0.22, 1.2, 0.22, 0xf8fafc);
      b.box(4.2, 2.1, -1.2, 1.7, 0.4, 1.7, 0x38bdf8);
      return true;
    }

    case 'bluemosque': {
      b.box(0, 0, 0, 12.2, 0.7, 11.4, 0x3b6e4c);
      const stone = 0xe2e8f0;
      const blueDome = 0x64748b;
      const skyDome = 0x94a3b8;
      // Cascading Ottoman dome hierarchy
      b.box(0, 0.7, 0, 7.6, 3.4, 7.0, stone);
      b.box(0, 4.1, 0, 6.2, 1.4, 5.6, skyDome);
      b.box(0, 5.5, 0, 4.2, 1.8, 4.2, blueDome);
      b.box(0, 7.3, 0, 2.4, 1.0, 2.4, skyDome);
      b.box(0, 8.3, 0, 0.4, 0.9, 0.4, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Six unmistakable slender Ottoman minarets!
      const mins = [
        { x: -4.8, z: -4.2 },
        { x: 4.8, z: -4.2 },
        { x: -4.8, z: 0.0 },
        { x: 4.8, z: 0.0 },
        { x: -4.8, z: 4.2 },
        { x: 4.8, z: 4.2 },
      ];
      for (const m of mins) {
        b.box(m.x, 0.7, m.z, 0.75, 7.4, 0.75, stone);
        b.box(m.x, 8.1, m.z, 0.55, 1.5, 0.55, 0x334155);
      }
      return true;
    }

    case 'nemrut': {
      b.box(0, 0, 0, 12.0, 0.9, 11.2, 0x857f6e);
      // Crushed-stone royal tumulus pyramid behind statues
      b.box(0, 0.9, -2.0, 8.4, 2.4, 5.4, 0x9ca3af);
      b.box(0, 3.3, -2.0, 5.8, 2.2, 4.0, 0xb8b2a6);
      b.box(0, 5.5, -2.0, 3.2, 1.8, 2.6, 0xd6cfc2);
      // Colossal carved ancient limestone heads resting along terrace
      for (const hx of [-3.6, -1.2, 1.2, 3.6]) {
        b.box(hx, 0.9, 2.6, 1.7, 2.2, 1.7, 0xe7dcc8);
        b.box(hx, 3.1, 2.6, 1.3, 0.85, 1.3, 0xd6c3a5); // Persian-Greek royal tiara
      }
      return true;
    }

    case 'troyhorse': {
      b.box(0, 0, 0, 11.8, 0.75, 10.6, 0x65a30d);
      // Ancient Bronze Age stone citadel wall behind
      b.box(0, 0.75, -3.4, 10.6, 3.0, 2.0, 0xb8a388);
      // Towering Wooden Trojan Horse!
      const wood = 0x92400e;
      const lightWood = 0xb45309;
      b.box(-1.6, 0.75, -0.4, 1.1, 3.4, 1.1, wood);
      b.box(1.6, 0.75, -0.4, 1.1, 3.4, 1.1, wood);
      b.box(-1.6, 0.75, 1.6, 1.1, 3.4, 1.1, wood);
      b.box(1.6, 0.75, 1.6, 1.1, 3.4, 1.1, wood);
      b.box(0, 4.15, 0.6, 4.6, 2.6, 3.0, lightWood); // body
      b.box(2.2, 6.75, 0.6, 1.8, 2.6, 1.6, wood); // tall neck
      b.box(3.2, 8.2, 0.6, 2.6, 1.4, 1.5, lightWood); // horse head
      b.box(2.4, 9.5, 0.6, 0.5, 0.8, 1.2, wood); // ears
      return true;
    }

    case 'sumela': {
      b.box(0, 0, 0, 11.4, 0.85, 10.4, 0x166534); // emerald Pontic gorge
      // Sheer vertical dark mountain cliff face
      b.box(0, 0.85, -2.0, 11.0, 8.6, 4.2, 0x475569);
      b.box(0, 9.45, -2.0, 11.0, 0.9, 4.4, 0x15803d);
      // Whitewashed Sumela Monastery clinging high on the rock wall!
      b.box(0, 4.0, 0.4, 7.6, 3.2, 2.0, 0xf8fafc);
      b.box(0, 7.2, 0.4, 8.0, 0.7, 2.3, 0xb45309); // terracotta cliffside roof
      // Dark arched cliff windows & narrow approach steps
      for (const wx of [-2.4, -0.8, 0.8, 2.4]) {
        b.box(wx, 5.1, 1.45, 0.7, 1.0, 0.2, 0x1e293b);
      }
      b.box(-3.6, 0.85, 2.4, 1.8, 3.4, 1.8, 0x15803d);
      b.box(3.8, 0.85, 2.6, 1.8, 3.8, 1.8, 0x166534);
      return true;
    }

    case 'bodrum': {
      b.box(0, 0, 0, 12.4, 0.55, 11.8, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.3 }); // sapphire Aegean
      b.box(0, 0.55, -0.6, 7.4, 1.4, 6.8, 0x78716c); // rocky peninsula
      const sand = 0xd6bf96;
      const dark = 0xb59c72;
      // Medieval Crusader stone fortress & twin square towers
      b.box(0, 1.95, -0.6, 6.2, 2.8, 5.4, sand);
      b.box(-2.2, 4.75, -1.8, 2.2, 3.4, 2.2, dark);
      b.box(2.2, 4.75, -0.4, 2.2, 2.8, 2.2, sand);
      // Gliding white Aegean sailboats
      b.box(4.2, 0.55, 3.2, 2.2, 0.45, 1.0, 0xffffff);
      b.box(4.2, 1.0, 3.2, 0.2, 2.0, 0.2, 0x94a3b8);
      b.box(4.4, 1.4, 3.2, 1.2, 1.4, 0.18, 0xf8fafc);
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
