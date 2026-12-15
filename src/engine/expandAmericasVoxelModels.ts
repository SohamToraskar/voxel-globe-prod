import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for the 32 real-world Americas & Caribbean + Peru hotspots!
export function buildExpandAmericasVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ARGENTINA
    case 'iguazuarg': {
      // Dramatic 82 m U-shaped Devil's Throat rainforest waterfall chasm!
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4); // boiling turquoise canyon floor
      // Surrounding emerald jungle plateau walls forming the horseshoe
      b.box(0, 0.55, -4.4, 12.2, 6.2, 2.8, 0x15803d);
      b.box(-4.8, 0.55, -0.6, 2.6, 6.2, 9.4, 0x166534);
      b.box(4.8, 0.55, -0.6, 2.6, 6.2, 9.4, 0x166534);
      // Thundering white curtains pouring from all 3 horseshoe walls!
      b.box(0, 0.55, -2.9, 6.8, 6.2, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.75 });
      b.box(-3.4, 0.55, -0.2, 0.6, 6.2, 4.8, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.7 });
      b.box(3.4, 0.55, -0.2, 0.6, 6.2, 4.8, 0xf0f9ff, { emissive: 0xbae6fd, emissiveIntensity: 0.7 });
      // Suspended steel Devil's Throat overlook catwalk jutting right over the misty chasm!
      b.box(0, 6.8, 2.6, 1.8, 0.3, 5.2, 0x94a3b8);
      b.box(0, 6.8, 0.0, 2.6, 0.35, 1.6, 0xe2e8f0);
      return true;
    }

    case 'ushuaia': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0369a1); // Icy Beagle Channel
      // Snow-capped Tierra del Fuego peaks behind
      b.box(0, 0.55, -4.2, 12.2, 4.6, 3.0, 0x475569);
      b.box(-2.0, 5.15, -4.2, 6.2, 2.2, 2.4, 0xf8fafc);
      // Rocky islet & iconic 1920 red-and-white Les Éclaireurs Lighthouse!
      b.box(-1.6, 0.55, 1.0, 4.6, 1.4, 4.0, 0x57534e);
      b.box(-1.6, 1.95, 1.0, 1.8, 2.0, 1.8, 0xdc2626);
      b.box(-1.6, 3.95, 1.0, 1.65, 2.0, 1.65, 0xf8fafc);
      b.box(-1.6, 5.95, 1.0, 1.5, 2.0, 1.5, 0xdc2626);
      b.box(-1.6, 7.95, 1.0, 1.6, 1.0, 1.6, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      // Antarctic expedition cruise vessel sailing past
      b.box(3.4, 0.55, 2.8, 3.8, 0.9, 1.4, 0x1e3a8a);
      b.box(3.4, 1.45, 2.8, 2.4, 0.75, 1.1, 0xf8fafc);
      return true;
    }

    case 'bariloche': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x1d4ed8); // Deep sapphire Lake Nahuel Huapi
      // Snow-capped Cerro Catedral Andean backdrop
      b.box(0, 0.55, -3.6, 12.2, 4.6, 3.6, 0x15803d);
      b.box(1.4, 5.15, -3.8, 7.2, 3.2, 2.6, 0xf8fafc);
      // Iconic Swiss-Patagonian cypress-and-stone Llao Llao Lodge!
      b.box(-1.2, 0.55, -1.0, 7.8, 3.2, 3.6, 0x92400e);
      b.box(-1.2, 3.75, -1.0, 8.2, 1.4, 4.0, 0x15803d); // emerald alpine roof
      b.box(-1.2, 5.15, -1.0, 3.0, 1.8, 2.6, 0x78350f);
      return true;
    }

    // CHILE
    case 'santiagocostanera': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0x475569);
      // Towering 5,000 m snowy Andes Wall standing directly behind Santiago!
      b.box(0, 0.75, -4.0, 12.2, 5.8, 3.0, 0x64748b);
      b.box(-2.4, 6.55, -4.0, 5.6, 2.8, 2.4, 0xf8fafc);
      b.box(2.8, 6.55, -4.0, 5.2, 2.4, 2.4, 0xe2e8f0);
      // South America's tallest 300 m tapering glass Gran Torre Costanera!
      b.box(0, 0.75, 1.0, 3.6, 3.6, 3.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 });
      b.box(0, 4.35, 1.0, 3.0, 3.6, 3.0, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      b.box(0, 7.95, 1.0, 2.4, 3.2, 2.4, 0xbae6fd);
      b.box(0, 11.15, 1.0, 2.0, 1.0, 2.0, 0xf8fafc); // Sky Costanera glass crown!
      return true;
    }

    case 'vallelunachile': {
      b.box(0, 0, 0, 12.8, 0.85, 11.8, 0xc2410c); // Red Atacama Martian floor
      // Salt-frosted wind-sculpted Valle de la Luna ridges!
      b.box(-2.4, 0.85, 1.8, 6.2, 2.4, 3.8, 0xea580c);
      b.box(-2.4, 3.25, 1.8, 5.4, 0.45, 3.2, 0xf8fafc); // white salt frost crust!
      b.box(3.4, 0.85, 2.6, 4.6, 2.0, 3.2, 0xb45309);
      // Iconic 5,916 m conical Licancabur Volcano silhouette behind!
      b.box(0, 0.85, -3.2, 8.8, 3.0, 4.2, 0x7c2d12);
      b.box(0, 3.85, -3.4, 5.4, 2.8, 3.0, 0x9a3412);
      b.box(0, 6.65, -3.4, 2.2, 2.2, 2.0, 0xa8553b);
      return true;
    }

    // COLOMBIA
    case 'medellincomuna13': {
      b.box(0, 0, 0, 12.8, 0.8, 11.6, 0x9a3412); // Hillside base
      // Stepped colorful mural-painted terracotta houses climbing the hill!
      const cols = [0xc2410c, 0xec4899, 0x38bdf8, 0xfacc15];
      for (let i = 0; i < 4; i++) {
        b.box(-3.6, 0.8 + i * 1.4, 2.6 - i * 1.7, 4.6, 1.6, 2.4, cols[i]);
        b.box(3.6, 0.8 + i * 1.4, 2.6 - i * 1.7, 4.6, 1.6, 2.4, cols[(i + 2) % 4]);
      }
      // Signature bright orange-roofed outdoor electric escalators climbing center!
      for (let i = 0; i < 4; i++) {
        b.box(0, 1.0 + i * 1.4, 3.2 - i * 1.8, 2.0, 0.55, 2.2, 0x64748b);
        b.box(0, 2.4 + i * 1.4, 3.2 - i * 1.8, 2.2, 0.35, 2.2, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.45 });
      }
      return true;
    }

    case 'sanandres': {
      // Legendary Sea of Seven Colors: distinct vivid blue bands!
      b.box(0, 0, 4.0, 13.0, 0.55, 3.6, 0x1e3a8a); // deep navy
      b.box(0, 0, 1.2, 13.0, 0.55, 2.8, 0x0284c7); // azure
      b.box(0, 0, -1.2, 13.0, 0.55, 2.6, 0x06b6d4); // turquoise
      b.box(0, 0, -3.8, 13.0, 0.55, 3.2, 0x67e8f9); // pale mint cyan!
      // Tiny palm-crowned Johnny Cay white coral sandbar island!
      b.box(-1.4, 0.55, -2.6, 5.4, 0.8, 4.2, 0xf8fafc);
      for (const px of [-2.8, -0.2]) {
        b.box(px, 1.35, -2.6, 0.45, 3.6, 0.45, 0x78350f);
        b.box(px, 4.95, -2.6, 2.8, 0.85, 2.6, 0x16a34a);
      }
      return true;
    }

    case 'tayronacabo': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4); // Twin Caribbean coves
      b.box(0, 0.55, -4.0, 12.2, 1.6, 3.6, 0x15803d); // Sierra Nevada coastal jungle
      b.box(0, 0.55, -1.6, 10.6, 0.5, 2.4, 0xfde68a); // twin golden beaches
      // Iconic giant smooth granite boulder promontory & thatched hammock Mirador!
      b.box(0, 0.55, 1.6, 5.2, 3.2, 4.6, 0x94a3b8);
      b.box(0, 3.75, 1.6, 2.8, 1.8, 2.8, 0x78350f);
      b.box(0, 5.55, 1.6, 3.6, 1.4, 3.6, 0xa16207); // thatched hammock lookout!
      return true;
    }

    // COSTA RICA
    case 'tamarindosurf': {
      b.box(0, 0, 2.2, 12.8, 0.55, 7.0, 0x0284c7); // Pacific rolling surf
      b.box(1.2, 0.55, 2.6, 7.6, 1.6, 1.4, 0x38bdf8); // curling Guanacaste wave
      b.box(1.2, 2.15, 2.2, 7.6, 0.45, 1.1, 0xf0f9ff);
      b.box(0, 0, -2.8, 12.8, 0.85, 4.8, 0xfde68a); // Golden Tamarindo beach
      // Colorful wooden surf shack & lined-up neon surfboards!
      b.box(-2.4, 0.85, -3.0, 4.4, 2.4, 3.0, 0xf97316);
      b.box(-2.4, 3.25, -3.0, 4.8, 1.0, 3.4, 0xa16207);
      for (const [sx, col] of [[1.4, 0xfacc15], [2.4, 0xec4899], [3.4, 0x22d3ee]]) {
        b.box(sx, 0.85, -2.2, 0.55, 2.2, 0.2, col); // standing surfboards!
      }
      return true;
    }

    case 'lafortunafalls': {
      b.box(0, 0, 2.2, 12.6, 0.55, 6.8, 0x10b981); // Emerald volcanic swimming lagoon
      b.box(0, 0.55, -2.8, 12.0, 8.2, 4.6, 0x14532d); // towering mossy Chato crater wall
      b.box(-4.2, 0.55, 0.2, 3.4, 5.6, 3.8, 0x15803d);
      b.box(4.2, 0.55, 0.2, 3.4, 5.6, 3.8, 0x166534);
      // Dramatic 75 m vertical single-drop white ribbon waterfall!
      b.box(0, 0.55, -0.4, 2.0, 8.2, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.8 });
      b.box(0, 0.55, 0.6, 3.8, 0.45, 2.2, 0xf0f9ff);
      return true;
    }

    // ECUADOR
    case 'quilotoa': {
      // Surreal 3,914 m jagged Andean caldera cradling glowing emerald mineral lagoon!
      b.box(0, 0, 0, 12.8, 0.7, 11.8, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.55 });
      const rim = 0x57534e;
      const grass = 0x65a30d;
      b.box(0, 0.7, -4.6, 12.4, 4.8, 2.6, rim);
      b.box(-4.8, 0.7, 0, 2.6, 4.4, 11.0, rim);
      b.box(4.8, 0.7, 0, 2.6, 4.4, 11.0, rim);
      b.box(0, 0.7, 4.6, 12.4, 1.8, 2.4, grass); // front cutaway rim
      b.box(0, 5.5, -4.6, 12.0, 0.8, 2.4, grass);
      b.box(0.8, 0.75, 0.6, 1.0, 0.35, 2.4, 0xfacc15); // highland kayak
      return true;
    }

    case 'quitobasilica': {
      b.box(0, 0, 0, 12.4, 0.75, 11.6, 0x64748b); // UNESCO Old Town hill
      const stone = 0xd6cfc2;
      // Americas' largest Neo-Gothic Basilica with twin 115 m climbable clocktowers!
      b.box(0, 0.75, -1.0, 6.4, 5.0, 8.2, stone);
      b.box(0, 5.75, -1.0, 5.8, 1.6, 7.6, 0x1e293b);
      for (const tx of [-2.2, 2.2]) {
        b.box(tx, 0.75, 2.4, 2.0, 7.8, 2.0, 0xe7dfd1);
        b.box(tx, 8.55, 2.4, 1.2, 2.8, 1.2, 0x334155); // twin clocktower spires!
      }
      b.box(0, 7.35, -3.6, 1.8, 3.6, 1.8, stone); // Condor rear spire
      return true;
    }

    // BOLIVIA
    case 'sucrewhitecity': {
      b.box(0, 0, 0, 12.6, 0.8, 11.6, 0x94a3b8); // Sunlit hilltop Recoleta plaza
      const white = 0xf8fafc;
      const roof = 0xc2410c;
      // Iconic whitewashed colonial arches & twin terracotta-domed bell towers!
      b.box(0, 0.8, -1.8, 10.6, 3.6, 4.4, white);
      b.box(0, 4.4, -1.8, 11.0, 1.0, 4.8, roof);
      for (const ax of [-3.2, -1.1, 1.1, 3.2]) {
        b.box(ax, 1.0, 0.45, 1.2, 2.2, 0.25, 0x475569); // sunlit arcade arches!
      }
      for (const tx of [-3.4, 3.4]) {
        b.box(tx, 5.4, -1.8, 2.0, 3.2, 2.0, white);
        b.box(tx, 8.6, -1.8, 1.6, 1.2, 1.6, roof);
      }
      return true;
    }

    case 'lapazmoonvalley': {
      b.box(0, 0, 0, 12.6, 0.8, 11.6, 0xb45309); // Eroded Andean sandstone floor
      // Surreal labyrinth of rain-carved beige, ochre & pale-violet clay spires!
      const spires = [
        [-4.0, -2.6, 7.8, 0xd4a96a], [-2.0, -1.4, 8.8, 0xe8c78b],
        [0.4, -2.8, 7.4, 0xc2855a], [2.8, -1.8, 8.2, 0xd4b483],
        [4.2, 1.2, 6.2, 0xe8c78b], [-3.4, 2.4, 6.0, 0xd99b52],
      ];
      for (const [sx, sz, h, col] of spires) {
        b.box(sx, 0.8, sz, 1.8, h * 0.6, 1.8, col);
        b.box(sx, 0.8 + h * 0.6, sz, 0.9, h * 0.4, 0.9, 0xf3ddb0);
      }
      // Scenic wooden suspension bridge weaving between clay needles!
      b.box(0, 3.6, 1.8, 6.8, 0.35, 1.3, 0x78350f);
      return true;
    }

    // CUBA
    case 'havanamorro': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.8, 0x0284c7); // Havana Harbour & surf
      // 8 km Malecón seawall along front right
      b.box(2.2, 0.55, 3.8, 7.8, 1.1, 1.8, 0xe2e8f0);
      b.box(3.4, 1.65, 3.8, 2.6, 0.85, 1.2, 0x22d3ee); // classic car on Malecón!
      // 1589 coral-stone Castillo del Morro & tall ivory lighthouse!
      b.box(-1.6, 0.55, -2.2, 8.6, 3.4, 5.0, 0xd4b483);
      b.box(-3.2, 3.95, -2.2, 2.0, 5.8, 2.0, 0xf5f0e4); // El Morro beacon!
      b.box(-3.2, 9.75, -2.2, 2.2, 1.0, 2.2, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 });
      return true;
    }

    case 'cayococo': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x06b6d4); // Crystal Cayo Coco sea!
      // Dramatic 17 km stone ocean causeway slicing across the turquoise bay!
      b.box(0, 0.55, 3.2, 12.8, 0.5, 2.0, 0xd6cfc2);
      b.box(-2.4, 0.55, -2.4, 6.8, 0.8, 4.8, 0xf8fafc); // Playa Pilar white dunes
      // Bright pink Caribbean Flamingo colony wading in mangrove shallows!
      for (const [fx, fz] of [[2.2, -1.0], [3.8, -2.4], [1.4, -3.2], [4.2, 0.4]]) {
        b.box(fx, 0.55, fz, 0.18, 1.1, 0.18, 0xfda4af);
        b.box(fx, 1.65, fz, 0.9, 0.75, 0.6, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.35 });
      }
      return true;
    }

    case 'cienfuegos': {
      b.box(0, 0, 3.4, 12.6, 0.55, 4.2, 0x0284c7); // Cienfuegos Bay
      b.box(0, 0, -1.6, 12.6, 0.85, 6.2, 0xd6cfc2);
      // 1917 Moorish-Venetian Palacio de Valle with three whimsical rooftop domes!
      b.box(0, 0.85, -1.8, 8.6, 4.2, 4.6, 0xfef3c7);
      b.box(-3.4, 5.05, -1.8, 2.0, 3.4, 2.0, 0xf59e0b); // Moorish tower
      b.box(-3.4, 8.45, -1.8, 1.6, 1.4, 1.6, 0x0ea5e9);
      b.box(0, 5.05, -1.8, 2.6, 2.2, 2.6, 0xfde68a); // central cupola
      b.box(3.4, 5.05, -1.8, 2.0, 3.0, 2.0, 0xfb7185); // Venetian turret
      return true;
    }

    // DOMINICAN REPUBLIC
    case 'puertoplata': {
      b.box(0, 0, 3.6, 12.6, 0.55, 3.8, 0x06b6d4); // Amber Coast bay
      // Lush 793 m Mount Isabel de Torres & gleaming white summit Redeemer statue!
      b.box(-1.6, 0.55, -2.4, 8.8, 5.8, 5.0, 0x15803d);
      b.box(-1.6, 6.35, -2.4, 1.4, 1.2, 1.4, 0xd6cfc2);
      b.box(-1.6, 7.55, -2.4, 0.9, 2.8, 0.9, 0xf8fafc);
      b.box(-1.6, 9.4, -2.4, 3.0, 0.55, 0.65, 0xf8fafc); // outstretched arms!
      // Caribbean's only Teleférico red mountain cable car soaring up!
      b.box(1.8, 4.2, 1.4, 1.8, 1.4, 1.3, 0xdc2626);
      return true;
    }

    case 'lasterrenas': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x06b6d4); // Las Ballenas turquoise bay
      b.box(0, 0, -2.6, 12.8, 0.85, 5.2, 0xfde68a); // Golden palm beach
      // Colorful Pueblo de los Pescadores wooden beachfront cafés!
      for (const [hx, col] of [[-3.4, 0x38bdf8], [0, 0xfb7185], [3.4, 0xfacc15]]) {
        b.box(hx, 0.85, -3.0, 2.8, 2.2, 2.8, col);
        b.box(hx, 3.05, -3.0, 3.2, 1.0, 3.2, 0xa16207);
      }
      // Bobbing blue Samaná wooden fishing boat
      b.box(1.4, 0.55, 2.8, 3.4, 0.65, 1.3, 0x1d4ed8);
      return true;
    }

    case 'altoschavon': {
      b.box(0, 0, 3.6, 12.8, 0.55, 3.8, 0x0d9488); // Emerald Chavón River canyon
      b.box(0, 0.55, -1.6, 12.2, 2.2, 6.8, 0x15803d); // jungle cliff
      const coral = 0xe7dfd1;
      // Hand-carved 5,000-seat Grecian stone amphitheatre on right!
      for (let t = 0; t < 3; t++) {
        b.box(2.6, 2.75 + t * 0.75, -1.6 - t * 0.7, 5.6 - t * 0.5, 0.75, 2.4, t % 2 === 0 ? coral : 0xd6cfc2);
      }
      // St. Stanislaus stone church & Mediterranean bell tower on left!
      b.box(-3.2, 2.75, -1.8, 4.0, 3.4, 3.4, coral);
      b.box(-3.2, 6.15, -1.8, 1.6, 2.8, 1.6, 0xd6c3a1);
      return true;
    }

    // JAMAICA
    case 'montegobay': {
      b.box(0, 0, 2.2, 12.8, 0.55, 7.0, 0x22d3ee); // Crystal Doctor's Cave Bay!
      b.box(0, 0, -2.8, 12.8, 0.85, 5.0, 0xf8fafc); // White coral sand
      // Colorful Montego Bay Hip Strip reggae pavilions & umbrellas!
      for (const [hx, col] of [[-3.4, 0x16a34a], [0, 0xfacc15], [3.4, 0xef4444]]) {
        b.box(hx, 0.85, -3.4, 3.0, 2.4, 2.8, col);
        b.box(hx, 3.25, -3.4, 3.2, 0.8, 3.0, 0x92400e);
      }
      b.box(-1.6, 0.55, 2.8, 3.4, 0.55, 1.8, 0xf8fafc); // sunset catamaran
      b.box(-1.6, 1.1, 2.8, 0.2, 3.0, 1.6, 0xfacc15);
      return true;
    }

    case 'bobmarleyhouse': {
      b.box(0, 0, 0, 12.6, 0.75, 11.4, 0x15803d); // 56 Hope Road Kingston courtyard
      // Iconic yellow-and-white 19th-century wooden Bob Marley heritage villa!
      b.box(0, 0.75, -1.6, 8.6, 3.6, 4.6, 0xfef08a);
      b.box(0, 4.35, -1.6, 9.2, 1.4, 5.2, 0xb91c1c);
      // Iconic Rastafari red-gold-green courtyard stripes & bronze statue!
      b.box(-3.0, 0.75, 3.2, 2.4, 0.3, 2.4, 0xdc2626);
      b.box(0, 0.75, 3.2, 2.4, 0.3, 2.4, 0xfacc15);
      b.box(3.0, 0.75, 3.2, 2.4, 0.3, 2.4, 0x16a34a);
      b.box(0, 1.05, 3.2, 1.0, 2.8, 1.0, 0x78350f); // bronze guitar statue!
      return true;
    }

    case 'marthabrae': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0d9488); // Jade-green Martha Brae River
      // Arching emerald Trelawny bamboo canopies framing both riverbanks!
      b.box(-4.8, 0.55, 0, 3.0, 6.2, 11.2, 0x15803d);
      b.box(4.8, 0.55, 0, 3.0, 6.2, 11.2, 0x166534);
      b.box(0, 6.4, -2.0, 10.4, 1.0, 4.8, 0x22c55e); // overarching bamboo canopy tunnel!
      // 30-foot hand-lashed Jamaican bamboo raft floating downriver!
      b.box(0, 0.55, 1.4, 1.8, 0.35, 6.2, 0xd97706);
      b.box(0, 0.9, 0.6, 1.5, 1.1, 1.2, 0xfacc15); // raised passenger seat
      return true;
    }

    // GUATEMALA
    case 'floresisland': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x0284c7); // Shimmering Lake Petén Itzá
      b.box(0, 0.55, 4.4, 1.8, 0.5, 3.4, 0x94a3b8); // slender causeway to mainland
      // Circular pastel hill town of Flores crowned with white cathedral!
      b.box(0, 0.55, -0.6, 8.4, 1.6, 7.6, 0xd6cfc2);
      for (const [hx, hz, col] of [[-2.4, 0.8, 0xfb7185], [2.4, 0.8, 0xfacc15], [-2.2, -2.2, 0x38bdf8], [2.2, -2.2, 0xc084fc]]) {
        b.box(hx, 2.15, hz, 2.4, 1.8, 2.2, col);
        b.box(hx, 3.95, hz, 2.6, 0.75, 2.4, 0xc2410c);
      }
      b.box(0, 2.15, -0.6, 2.8, 3.6, 2.8, 0xf8fafc); // hilltop church!
      b.box(0, 5.75, -0.6, 1.8, 1.6, 1.8, 0xdc2626);
      return true;
    }

    case 'chichimarket': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x64748b); // Market plaza
      // Iconic 1540 whitewashed Santo Tomás Church & 18 stepped Maya stairs!
      b.box(0, 0.7, -2.6, 8.6, 4.6, 4.2, 0xf8fafc);
      b.box(0, 5.3, -2.6, 3.2, 2.4, 2.4, 0xf1f5f9);
      for (let s = 0; s < 3; s++) {
        b.box(0, 0.7 + s * 0.45, 0.8 - s * 0.65, 5.2, 0.45, 0.75, 0xe2e8f0);
      }
      // Kaleidoscopic rainbow K'iche' Maya hand-woven textile stalls!
      const cols = [0xef4444, 0xfacc15, 0xec4899, 0x3b82f6, 0x10b981];
      cols.forEach((col, i) => {
        b.box(-4.2 + i * 2.1, 0.7, 3.4, 1.7, 2.0, 2.2, col);
      });
      return true;
    }

    // PANAMA
    case 'cascoviejo': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x9a3412); // Brick-cobbled UNESCO plaza
      // 1796 Metropolitan Cathedral with gleaming mother-of-pearl twin spires!
      b.box(0, 0.7, -1.8, 7.8, 4.4, 4.6, 0xf5f0e4);
      for (const tx of [-2.8, 2.8]) {
        b.box(tx, 5.1, -0.6, 2.0, 2.4, 2.0, 0xf8fafc);
        b.box(tx, 7.5, -0.6, 1.5, 2.6, 1.5, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.6 }); // shimmering pearl shells!
      }
      // Pastel colonial balconies flanking the square
      b.box(-4.6, 0.7, 2.8, 2.6, 3.2, 3.4, 0xfb7185);
      b.box(4.6, 0.7, 2.8, 2.6, 3.2, 3.4, 0xfacc15);
      return true;
    }

    case 'boquete': {
      b.box(0, 0, 0, 12.8, 0.85, 11.6, 0x15803d); // Chiriquí emerald highlands
      // Towering 3,475 m Volcán Barú rising through drifting mist!
      b.box(-1.0, 0.85, -2.4, 9.8, 5.6, 5.2, 0x166534);
      b.box(-1.0, 6.45, -2.6, 5.2, 2.8, 3.4, 0x475569);
      b.box(0, 4.8, 0.4, 9.2, 0.65, 2.0, 0xf8fafc, { opacity: 0.72 });
      // Geisha coffee finca cottage & ripe red coffee rows!
      b.box(3.0, 0.85, 2.8, 3.6, 2.2, 2.8, 0xfef3c7);
      b.box(3.0, 3.05, 2.8, 4.0, 0.9, 3.2, 0xb91c1c);
      b.box(-2.6, 0.85, 3.2, 4.4, 0.8, 2.8, 0xdc2626); // ripe Geisha cherries!
      return true;
    }

    case 'biomuseo': {
      b.box(0, 0, 3.2, 12.8, 0.55, 4.4, 0x0284c7); // Amador Canal Bay
      b.box(0, 0, -1.8, 12.8, 0.85, 6.0, 0x15803d);
      // Frank Gehry's playful deconstructivist rainbow tropical origami roofs!
      b.box(0, 0.85, -1.8, 9.6, 2.6, 4.4, 0xf8fafc);
      b.box(-3.4, 3.45, -1.8, 3.6, 2.0, 4.8, 0xef4444); // blazing crimson wing
      b.box(0, 4.2, -1.8, 3.6, 2.2, 4.6, 0xfacc15); // sunshine yellow peak
      b.box(3.4, 3.45, -1.8, 3.6, 1.8, 4.8, 0x2563eb); // sapphire cobalt wing
      b.box(-1.6, 5.6, -2.2, 2.8, 1.4, 3.4, 0x10b981); // emerald origami cap
      return true;
    }

    // BAHAMAS
    case 'queensstaircase': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0x15803d); // Tropical Nassau gorge
      // Sheer hand-carved coral-limestone canyon walls!
      b.box(-4.2, 0.75, 0, 3.6, 6.8, 10.6, 0xd6cfc2);
      b.box(4.2, 0.75, 0, 3.6, 6.8, 10.6, 0xe7dfd1);
      // Iconic 66 hand-hewn limestone steps climbing up to Fort Fincastle!
      for (let s = 0; s < 6; s++) {
        b.box(0, 0.75 + s * 0.9, 4.0 - s * 1.4, 4.8, 0.9, 1.5, s % 2 === 0 ? 0xf5f0e4 : 0xe7dfd1);
      }
      // Sparkling canyon rock waterfall on left wall
      b.box(-2.2, 0.75, 1.2, 0.75, 6.4, 1.6, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.65 });
      return true;
    }

    case 'biminisapona': {
      // Crystal electric-turquoise Bimini snorkeling lagoon!
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.55 });
      // Half-submerged 1920 concrete-hulled SS Sapona Prohibition steamer!
      b.box(0, 0.55, 0, 9.6, 2.4, 3.2, 0x78716c); // weathered ferro-concrete hull
      b.box(-2.8, 2.95, 0, 3.2, 2.2, 2.6, 0x94a3b8); // open rusted wheelhouse ribs
      b.box(2.4, 2.95, 0, 0.35, 3.2, 0.35, 0x57534e); // leaning iron mast
      // Vibrant coral clusters & snorkel yacht nearby
      b.box(-3.6, 0.55, 3.6, 2.8, 0.55, 1.2, 0xf8fafc);
      return true;
    }

    // PERU
    case 'cuscoplaza': {
      b.box(0, 0, 0, 12.8, 0.7, 11.8, 0x94a3b8); // Imperial Plaza de Armas
      b.box(0, 0.7, 3.2, 3.2, 0.6, 3.2, 0x0ea5e9); // central plaza fountain
      b.box(0, 1.3, 3.2, 0.8, 2.0, 0.8, 0xfacc15); // golden Inca Pachacutec statue!
      // Precision-cut dark Inca stone wall foundation + amber Baroque Cusco Cathedral!
      b.box(0, 0.7, -2.4, 10.6, 1.4, 5.0, 0x57534e);
      b.box(0, 2.1, -2.4, 9.6, 4.0, 4.4, 0xd4a359);
      for (const tx of [-3.6, 3.6]) {
        b.box(tx, 6.1, -1.2, 2.2, 3.0, 2.2, 0xe8b974); // twin Baroque bell towers!
        b.box(tx, 9.1, -1.2, 1.6, 1.0, 1.6, 0xb45309);
      }
      return true;
    }

    case 'ollantaytambo': {
      b.box(0, 0, 0, 12.6, 0.8, 11.6, 0x15803d); // Urubamba Sacred Valley
      // Steep 17-tier precision Inca stone agricultural terraces!
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.8 + i * 1.15, 2.6 - i * 1.5, 11.4 - i * 0.7, 1.15, 2.2, 0x78716c);
        b.box(0, 1.85 + i * 1.15, 2.6 - i * 1.5, 10.8 - i * 0.7, 0.25, 1.6, 0x22c55e);
      }
      // Colossal pink-granite Wall of Six Monoliths crowning the summit!
      for (let m = -2.5; m <= 2.5; m += 1.0) {
        b.box(m, 6.55, -3.6, 0.88, 2.8, 1.2, 0xd6a496);
      }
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
