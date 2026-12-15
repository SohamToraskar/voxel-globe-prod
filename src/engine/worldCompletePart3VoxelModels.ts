import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for World Complete Part 3 (63 models):
// Tajikistan, Syria, Cabo Verde, Falkland Islands, Andorra, San Marino, Liechtenstein, Belarus, Moldova
export function buildWorldCompletePart3VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // TAJIKISTAN (7)
    // ==========================================
    case 'pamirhighway': {
      // High-altitude Ak-Baital Pass (4,655 m) winding asphalt switchback through snow-crowned Pamir peaks
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x78716c);
      // Rust-ochre and slate high-altitude plateau scree
      b.box(-3.6, 0.7, -2.4, 5.4, 3.2, 6.2, 0x92400e);
      b.box(-3.8, 3.9, -2.6, 4.0, 2.8, 4.8, 0x78350f);
      b.box(-3.9, 6.7, -2.7, 2.6, 2.1, 3.2, 0xf8fafc); // Snow-capped Pamir peak
      b.box(3.8, 0.7, -2.8, 4.8, 2.8, 5.4, 0x57534e);
      b.box(4.0, 3.5, -3.0, 3.4, 2.4, 3.8, 0x64748b);
      b.box(4.1, 5.9, -3.1, 2.2, 1.8, 2.5, 0xf8fafc); // Twin snow peak
      // Winding M41 Pamir Highway switchback road
      b.box(-2.4, 0.75, 3.8, 7.6, 0.3, 1.8, 0x334155);
      b.box(0.4, 1.25, 1.8, 7.2, 0.3, 1.7, 0x334155);
      b.box(-0.6, 1.85, -0.3, 6.0, 0.3, 1.6, 0x334155);
      b.box(0.0, 2.35, -2.2, 3.8, 0.3, 1.8, 0x475569);
      // Ak-Baital 4655m pass monument marker & yellow center line
      b.box(0.2, 1.56, 1.8, 3.6, 0.08, 0.2, 0xfacc15);
      b.box(1.9, 2.65, -1.8, 0.45, 2.0, 0.45, 0xe2e8f0);
      b.box(1.9, 4.35, -1.8, 1.8, 0.9, 0.25, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.35 });
      // Expedition 4x4 crossing the pass
      b.box(-1.2, 1.55, 1.8, 1.5, 0.75, 0.95, 0xf97316);
      b.box(-1.2, 2.3, 1.8, 0.95, 0.45, 0.85, 0xbae6fd);
      return true;
    }

    case 'iskanderkullake': {
      // Glacial triangular turquoise Lake Iskanderkul cradled by dramatic Fann Mountain spires
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x57534e);
      // Vivid glacial turquoise-cyan lake waters
      b.box(0.2, 0.65, 1.2, 9.6, 0.35, 7.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      b.box(0.6, 0.95, 1.4, 7.2, 0.15, 5.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.35 });
      // Towering multi-tiered Fann Mountain amphitheater
      b.box(-4.0, 0.65, -3.2, 4.4, 4.2, 4.4, 0x64748b);
      b.box(-4.2, 4.85, -3.4, 2.8, 2.6, 2.8, 0xf8fafc);
      b.box(0.4, 0.65, -3.8, 5.2, 5.0, 3.8, 0x475569);
      b.box(0.4, 5.65, -4.0, 3.2, 3.0, 2.4, 0xf1f5f9);
      b.box(4.4, 0.65, -2.6, 3.8, 3.6, 4.6, 0x78716c);
      b.box(4.6, 4.25, -2.8, 2.4, 2.1, 2.8, 0xf8fafc);
      // Fan Niagara waterfall chute cascading into the lake
      b.box(1.2, 1.0, -1.9, 1.1, 3.6, 0.5, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.45 });
      // Shoreline alpine juniper pines & wooden jetty
      b.box(-3.6, 0.95, 3.6, 1.4, 0.25, 2.2, 0x92400e);
      for (const tx of [-5.2, -4.5, 4.8]) {
        b.box(tx, 0.65, 2.6, 0.4, 0.8, 0.4, 0x78350f);
        b.box(tx, 1.45, 2.6, 1.2, 1.7, 1.2, 0x15803d);
      }
      return true;
    }

    case 'rudakiflagpole': {
      // Dushanbe Rudaki Park, 165m giant flagpole with Tajik flag, white marble arch & fountains
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a);
      // Marble ceremonial promenade & reflecting pool
      b.box(0, 0.6, 0, 6.2, 0.25, 10.6, 0xf5f5f4);
      b.box(0, 0.85, 2.6, 3.4, 0.2, 4.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.3 });
      // Fountain spray jets
      for (const fz of [1.4, 2.6, 3.8]) {
        b.box(0, 1.05, fz, 0.4, 1.1, 0.4, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.5 });
      }
      // Octagonal white marble pedestal
      b.box(0, 0.85, -2.0, 3.2, 0.9, 3.2, 0xe2e8f0);
      b.box(0, 1.75, -2.0, 2.2, 0.7, 2.2, 0xf8fafc);
      // Soaring 165 m tapered silver flagpole
      b.box(0, 2.45, -2.0, 0.55, 6.2, 0.55, 0xcbd5e1);
      b.box(0, 8.65, -2.0, 0.35, 5.8, 0.35, 0xf1f5f9);
      b.box(0, 14.45, -2.0, 0.5, 0.5, 0.5, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      // Waving red-white-green Tajikistan tricolor flag with gold crown emblem
      b.box(2.3, 13.2, -2.0, 4.2, 0.75, 0.22, 0xdc2626);
      b.box(2.3, 12.15, -2.0, 4.2, 1.05, 0.22, 0xf8fafc);
      b.box(2.3, 11.4, -2.0, 4.2, 0.75, 0.22, 0x15803d);
      b.box(2.3, 12.4, -1.85, 0.85, 0.55, 0.12, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      // Rudaki Park white classical colonnade pavilion on left
      b.box(-4.4, 0.6, -1.6, 2.2, 2.4, 4.4, 0xf8fafc);
      b.box(-4.4, 3.0, -1.6, 2.5, 0.55, 4.7, 0xd97706);
      return true;
    }

    case 'haftkullakes': {
      // Seven Lakes (Haft Kul) cascading staircase of multicolored alpine mineral lakes in Shing Gorge
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x78716c);
      // Gorge canyon walls framing left and right
      b.box(-4.8, 0.65, -1.0, 3.0, 5.2, 9.6, 0x92400e);
      b.box(-5.0, 5.85, -2.2, 2.2, 2.2, 6.2, 0xd6d3d1);
      b.box(4.8, 0.65, -1.0, 3.0, 4.8, 9.6, 0x78350f);
      b.box(5.0, 5.45, -2.0, 2.2, 2.0, 5.8, 0xe7e5e4);
      // Stepped cascade of mineral lakes in shifting turquoise, emerald, cobalt, indigo & teal!
      const lakeSpecs: [number, number, number, number][] = [
        [-3.8, 3.4, 3.8, 0x1d4ed8],
        [-2.2, 2.8, 4.2, 0x0284c7],
        [-0.6, 2.2, 4.6, 0x06b6d4],
        [1.0, 1.6, 5.0, 0x14b8a6],
        [2.6, 1.1, 5.4, 0x10b981],
        [4.1, 0.65, 5.8, 0x0ea5e9],
      ];
      for (const [lz, ly, lw, col] of lakeSpecs) {
        b.box(0, ly - 0.35, lz, lw + 1.0, 0.5, 1.6, 0xa8a29e);
        b.box(0, ly + 0.15, lz, lw, 0.28, 1.35, col, { emissive: col, emissiveIntensity: 0.25 });
      }
      // Stone waterfall spills linking the terraced lakes
      for (const [lz, ly] of [[-3.0, 2.8], [-1.4, 2.2], [0.2, 1.6], [1.8, 1.1]]) {
        b.box(0, ly, lz, 0.9, 0.75, 0.35, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.4 });
      }
      return true;
    }

    case 'yamchunfort': {
      // 3rd-century BCE Kushan stone-and-mudbrick citadel perched on a Wakhan Valley cliff overlooking the Panj River
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xa8a29e);
      // Panj River valley floor in foreground
      b.box(0, 0.6, 4.2, 13.0, 0.25, 2.8, 0x0284c7);
      // Steep rocky Wakhan cliff spur
      b.box(0, 0.6, -1.2, 9.6, 2.6, 7.6, 0x78716c);
      b.box(0, 3.2, -1.4, 7.8, 1.4, 6.2, 0x92400e);
      // Triangular ancient Kushan dry-stone ramparts & 36 round watchtowers (stylized)
      b.box(0, 4.6, -3.2, 6.8, 2.4, 1.1, 0xd6b88c);
      b.box(-2.9, 4.6, -0.6, 1.1, 2.2, 4.8, 0xc9a87a);
      b.box(2.9, 4.6, -0.6, 1.1, 2.2, 4.8, 0xc9a87a);
      b.box(0, 4.6, 1.2, 5.2, 2.0, 1.0, 0xd6b88c);
      // Cylindrical weathered mud-stone bastions
      for (const [tx, tz, th] of [[-3.2, -3.2, 3.6], [3.2, -3.2, 3.4], [-2.8, 1.2, 3.0], [2.8, 1.2, 3.1], [0, -3.6, 4.1]]) {
        b.box(tx, 4.6, tz, 1.4, th, 1.4, 0xb48a5a);
        b.box(tx, 4.6 + th, tz, 1.1, 0.4, 1.1, 0x78350f);
      }
      // Ancient Zoroastrian fire-temple altar glow at inner courtyard
      b.box(0, 4.6, -1.2, 2.0, 0.9, 2.0, 0xa8a29e);
      b.box(0, 5.5, -1.2, 0.8, 0.7, 0.8, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.8 });
      return true;
    }

    case 'hisorfortress': {
      // Iconic twin cylindrical brick gate towers & pointed Silk Road arch of Hisor Fortress
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      // Raised earthen citadel mound
      b.box(0, 0.65, -0.6, 10.6, 1.4, 8.6, 0x92400e);
      b.box(0, 2.05, -0.6, 9.4, 0.5, 7.6, 0xd6b88c);
      // Sweeping brick curtain walls on left & right
      b.box(-4.2, 2.55, 0.8, 2.2, 2.8, 1.2, 0xc28e5c);
      b.box(4.2, 2.55, 0.8, 2.2, 2.8, 1.2, 0xc28e5c);
      // Twin massive drum towers flanking the monumental Silk Road portal
      for (const sx of [-2.3, 2.3]) {
        b.box(sx, 2.55, 1.2, 2.1, 5.4, 2.1, 0xb47b48);
        b.box(sx, 7.95, 1.2, 2.3, 0.55, 2.3, 0x925e33);
        // Crenellated merlons around tower crowns
        b.box(sx - 0.7, 8.5, 2.1, 0.45, 0.5, 0.45, 0xc28e5c);
        b.box(sx + 0.7, 8.5, 2.1, 0.45, 0.5, 0.45, 0xc28e5c);
      }
      // Pointed pishtaq entrance portal arch
      b.box(0, 5.9, 1.2, 2.8, 1.9, 1.4, 0xc99664);
      b.box(0, 2.55, 1.0, 2.2, 3.35, 0.6, 0x292524); // dark archway
      // Turquoise-domed madrasa behind the fortress gate
      b.box(0, 2.55, -2.6, 6.2, 2.6, 3.0, 0xd6b88c);
      b.box(0, 5.15, -2.6, 2.4, 1.6, 2.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      return true;
    }

    case 'alauddinlakes': {
      // Crystal-clear sapphire Alauddin Lakes beneath the towering Chapdara granite pyramid of the Fann Mountains
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b);
      // Twin luminous sapphire & aquamarine glacial pools
      b.box(-1.6, 0.65, 2.6, 6.8, 0.3, 4.4, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.35 });
      b.box(3.2, 0.9, 0.8, 4.2, 0.3, 3.6, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.35 });
      // Dramatic Chapdara 5,050m granite peak rising sharply behind
      b.box(0.0, 0.65, -2.6, 8.8, 3.2, 4.8, 0x475569);
      b.box(-0.6, 3.85, -3.0, 5.6, 3.4, 3.6, 0x64748b);
      b.box(-0.8, 7.25, -3.2, 3.2, 2.8, 2.4, 0xe2e8f0);
      b.box(-0.8, 10.05, -3.2, 1.4, 1.4, 1.4, 0xf8fafc); // sharp glacier summit
      // Trekker basecamp orange alpine tents by the shoreline
      b.box(-4.2, 0.95, 1.2, 1.3, 0.95, 1.1, 0xf97316);
      b.box(-2.5, 0.95, 0.2, 1.1, 0.85, 1.0, 0xfacc15);
      // Twisted alpine birch & juniper trees
      for (const [tx, tz] of [[4.8, 3.6], [5.4, 2.4], [-5.2, 3.8]]) {
        b.box(tx, 0.65, tz, 0.35, 0.9, 0.35, 0x78350f);
        b.box(tx, 1.55, tz, 1.1, 1.4, 1.1, 0x22c55e);
      }
      return true;
    }

    // ==========================================
    // SYRIA (7)
    // ==========================================
    case 'palmyracolonnade': {
      // Great Colonnade & Monumental Triumphal Arch of Palmyra in golden Syrian desert limestone
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6b07c);
      // Paved Roman decumanus avenue
      b.box(0, 0.65, 0, 5.4, 0.2, 11.2, 0xe7d3b3);
      // Monumental triple-bay Triumphal Arch centerpiece
      b.box(-2.8, 0.85, -1.8, 1.5, 5.4, 1.6, 0xe6c89a);
      b.box(2.8, 0.85, -1.8, 1.5, 5.4, 1.6, 0xe6c89a);
      b.box(-1.2, 0.85, -1.8, 0.9, 4.2, 1.4, 0xdcb882);
      b.box(1.2, 0.85, -1.8, 0.9, 4.2, 1.4, 0xdcb882);
      b.box(0, 5.2, -1.8, 7.6, 1.45, 1.8, 0xf0d9b5);
      b.box(0, 6.65, -1.8, 6.4, 0.75, 1.5, 0xe6c89a);
      // Flanking rows of honey-gold Corinthian colonnade shafts stretching forward
      for (const cz of [0.6, 2.2, 3.8, -4.0]) {
        for (const sx of [-2.6, 2.6]) {
          b.box(sx, 0.85, cz, 0.6, 3.8, 0.6, 0xf3e1c0);
          b.box(sx, 4.65, cz, 0.9, 0.45, 0.9, 0xdcb882);
        }
      }
      // Architrave beams spanning the colonnade
      b.box(-2.6, 5.1, 2.2, 0.8, 0.55, 4.0, 0xe6c89a);
      b.box(2.6, 5.1, 2.2, 0.8, 0.55, 4.0, 0xe6c89a);
      // Desert date palm silhouette
      b.box(4.8, 0.65, 3.2, 0.45, 3.2, 0.45, 0x92400e);
      b.box(4.8, 3.85, 3.2, 2.0, 0.65, 2.0, 0x15803d);
      return true;
    }

    case 'krakchevaliers': {
      // Concentric limestone Crusader fortress Krak des Chevaliers crowning a volcanic basalt hill
      b.box(0, 0, 0, 13.0, 0.7, 11.8, 0x4d7c0f);
      // Steep terraced hillside
      b.box(0, 0.7, 0, 11.4, 1.5, 10.0, 0x65a30d);
      // Outer concentric curtain wall with semicircular bastions
      b.box(0, 2.2, 0, 9.6, 2.4, 8.2, 0xd6d0c4);
      b.box(0, 2.2, 0, 8.2, 2.5, 6.8, 0x78716c); // moat/courtyard ring
      // Massive sloping talus (glacis) & inner concentric citadel keep
      b.box(0, 2.6, -0.3, 6.8, 1.8, 5.6, 0xcbc2b1);
      b.box(0, 4.4, -0.3, 5.8, 3.2, 4.8, 0xe7dfd1);
      // Three iconic rounded Hospitaller keep towers (Warden, Daughter of the King, Master)
      for (const [tx, tz, th] of [[-2.7, 1.9, 4.6], [2.7, 1.9, 4.2], [0, -2.5, 5.0]]) {
        b.box(tx, 4.4, tz, 2.0, th, 2.0, 0xf0e9dc);
        b.box(tx, 4.4 + th, tz, 2.2, 0.45, 2.2, 0xd6cfc2);
      }
      // Outer corner semicircular bastion towers
      b.corners(4.4, 2.2, 1.6, 3.1, 1.6, 0xe2dacb);
      return true;
    }

    case 'umayyaddamascus': {
      // Great Umayyad Mosque of Damascus — golden mosaic courtyard, triple-gabled prayer hall & 3 distinct minarets
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6cfc2);
      // Polished marble sahn courtyard
      b.box(0, 0.65, 1.2, 10.6, 0.3, 6.2, 0xf5f5f4);
      // Dome of the Treasury (octagonal golden mosaic pavilion on columns)
      b.box(-2.8, 0.95, 1.6, 1.4, 1.5, 1.4, 0xd6b07c);
      b.box(-2.8, 2.45, 1.6, 1.7, 1.1, 1.7, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.3 });
      // Ablution fountain dome
      b.box(1.4, 0.95, 1.6, 1.6, 1.1, 1.6, 0xe2e8f0);
      b.box(1.4, 2.05, 1.6, 1.3, 0.7, 1.3, 0x94a3b8);
      // Grand triple-aisled Prayer Hall with central Dome of the Eagle
      b.box(0, 0.65, -3.2, 10.8, 3.6, 3.4, 0xf3ead8);
      b.box(0, 4.25, -3.2, 10.8, 0.7, 3.2, 0x64748b);
      b.box(0, 4.95, -3.2, 3.2, 2.2, 3.2, 0x94a3b8); // Dome of the Eagle
      b.box(0, 7.15, -3.2, 0.35, 0.9, 0.35, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Golden Umayyad mosaic facade trim
      b.box(0, 2.8, -1.45, 8.8, 0.9, 0.2, 0xeab308, { emissive: 0xca8a04, emissiveIntensity: 0.35 });
      // Three iconic minarets (Minaret of the Bride, Jesus, Qaitbay)
      b.box(0, 0.95, 4.6, 1.2, 6.4, 1.2, 0xe7dcc8); // Bride Minaret
      b.box(0, 7.35, 4.6, 0.75, 1.4, 0.75, 0x15803d);
      b.box(4.8, 0.95, -3.6, 1.1, 7.8, 1.1, 0xf3ead8); // Minaret of Jesus (tallest!)
      b.box(4.8, 8.75, -3.6, 0.65, 1.5, 0.65, 0x64748b);
      b.box(-4.8, 0.95, -3.6, 1.2, 6.2, 1.2, 0xd6c3a5); // Qaitbay Mamluk Minaret
      return true;
    }

    case 'aleppocitadel': {
      // Massive oval limestone citadel mound, stepped arched stone bridge & monumental fortified entrance tower
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xc2b59b);
      // Deep stone dry moat
      b.box(0, 0.65, 0, 11.4, 0.35, 10.0, 0x78716c);
      // Towering sloped limestone glacis tell (hill)
      b.box(0, 1.0, -1.2, 9.6, 2.0, 7.4, 0xd6cfc2);
      b.box(0, 3.0, -1.2, 8.2, 1.8, 6.2, 0xe5dfd3);
      // Crown curtain walls & citadel palace complex on top
      b.box(0, 4.8, -1.2, 7.6, 2.0, 5.6, 0xf0e9dc);
      b.box(0, 6.8, -2.0, 3.8, 1.3, 2.8, 0xe7dcc8);
      // Mosque minaret rising from citadel summit
      b.box(2.2, 6.8, -1.8, 0.8, 3.2, 0.8, 0xf5efe6);
      // Iconic multi-arched stepped stone bridge rising from outer gatehouse to main entry bastion!
      b.box(0, 1.0, 4.4, 2.2, 2.8, 1.8, 0xd6c3a5); // outer gatehouse
      b.box(0, 1.0, 2.9, 1.6, 3.4, 2.2, 0xe7dcc8); // bridge ramp
      b.box(0, 1.2, 2.9, 1.7, 1.4, 0.9, 0x44403c); // bridge arch void
      b.box(0, 2.6, 1.2, 2.8, 5.2, 2.2, 0xf3ead8); // monumental Ayyubid entrance tower
      b.box(0, 7.8, 1.2, 3.0, 0.5, 2.4, 0xc2b59b);
      return true;
    }

    case 'bosratheatre': {
      // World's best-preserved 2nd-century Roman theatre carved in dramatic jet-black Hauran basalt inside a medieval citadel!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x78716c);
      // Outer Ayyubid black-basalt fortress curtain wrapping the theatre
      b.box(0, 0.65, 0, 10.8, 3.4, 9.6, 0x292524);
      b.corners(4.9, 0.65, 1.9, 4.4, 1.9, 0x1c1917);
      // Semicircular stepped black basalt cavea seating tiers
      b.box(0, 0.9, 0.8, 8.6, 3.0, 5.8, 0x3f3f46);
      b.box(0, 1.1, 0.6, 6.8, 2.1, 4.4, 0x52525b);
      b.box(0, 1.1, 0.3, 4.8, 1.2, 3.0, 0x71717a);
      // Orchestra semicircle floor
      b.box(0, 1.0, 0.0, 3.8, 0.3, 2.2, 0xd6d3d1);
      // Monumental scaenae frons stage wall with Corinthian columns
      b.box(0, 1.0, -2.4, 8.6, 4.2, 1.2, 0x27272a);
      for (const cx of [-3.2, -1.9, -0.6, 0.6, 1.9, 3.2]) {
        b.box(cx, 1.3, -1.7, 0.45, 3.4, 0.45, 0xd6d3d1);
      }
      b.box(0, 4.7, -1.7, 7.4, 0.55, 0.7, 0xa8a29e);
      return true;
    }

    case 'hamanorias': {
      // Giant 20-meter wooden medieval Norias waterwheels turning in the Orontes River alongside a stone aqueduct
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x15803d);
      // Flowing Orontes River channel
      b.box(0, 0.55, 1.4, 13.0, 0.35, 5.4, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Arched limestone medieval aqueduct receiving river water
      b.box(0, 0.9, -2.2, 11.4, 4.6, 1.4, 0xe7dcc8);
      for (const ax of [-3.8, -1.2, 1.4, 4.0]) {
        b.box(ax, 0.9, -2.2, 1.6, 2.8, 1.5, 0x1c1917); // dark stone arches
      }
      b.box(0, 5.5, -2.2, 11.4, 0.45, 1.0, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 });
      // Twin massive dark-walnut wooden Noria wheels with radial spokes & water paddles
      for (const wx of [-2.2, 2.6]) {
        // Vertical & horizontal spoke cross + octagonal wheel rim
        b.box(wx, 1.0, 0.2, 0.8, 6.2, 0.7, 0x78350f);
        b.box(wx, 3.7, 0.2, 0.8, 0.7, 6.2, 0x78350f);
        b.box(wx, 6.6, 0.2, 1.0, 0.7, 3.4, 0x92400e); // top rim
        b.box(wx, 0.8, 0.2, 1.0, 0.7, 3.4, 0x92400e); // bottom rim
        b.box(wx, 2.0, -2.7, 1.0, 3.8, 0.7, 0x92400e); // back rim
        b.box(wx, 2.0, 3.1, 1.0, 3.8, 0.7, 0x92400e); // front rim
        // Hub axle & pouring water splash
        b.box(wx, 3.6, 0.2, 1.3, 1.0, 1.0, 0x451a03);
        b.box(wx, 4.2, -1.2, 0.45, 2.4, 0.45, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      }
      return true;
    }

    case 'maaloulacliff': {
      // Dramatic golden-ochre gorge cliff face with terraced sky-blue houses & St. Sarkis cliffside monastery
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xc2a378);
      // Towering sheer Qalamoun limestone escarpment
      b.box(0, 0.65, -3.2, 12.2, 7.6, 4.2, 0xd6b07c);
      b.box(-3.6, 0.65, -2.4, 4.8, 8.8, 3.4, 0xc99c63);
      b.box(3.8, 0.65, -2.6, 4.4, 8.2, 3.2, 0xdcb882);
      // Narrow dramatic Siq gorge split cleft
      b.box(0.2, 0.65, -2.8, 1.6, 7.8, 4.4, 0x44403c);
      // Stepped amphitheater of Maaloula's famous sky-blue & whitewashed Aramaic homes clinging to the cliff
      const houses: [number, number, number, number][] = [
        [-4.2, 0.65, 1.2, 0x60a5fa],
        [-2.2, 1.4, 0.6, 0xf8fafc],
        [-3.4, 2.6, -0.4, 0x38bdf8],
        [2.6, 0.65, 1.4, 0x93c5fd],
        [4.2, 1.8, 0.4, 0xf5f5f4],
        [2.8, 3.1, -0.4, 0x60a5fa],
        [-1.6, 3.8, -0.8, 0xe0f2fe],
      ];
      for (const [hx, hy, hz, col] of houses) {
        b.box(hx, hy, hz, 2.1, 1.5, 1.8, col);
        b.box(hx, hy + 1.5, hz, 2.2, 0.25, 1.9, 0xe7dcc8);
      }
      // Mar Sarkis & Mar Takla dome monastery perched on upper cliff ledge
      b.box(-3.4, 8.45, -2.2, 3.0, 1.6, 2.2, 0xf8fafc);
      b.box(-3.4, 10.05, -2.2, 1.4, 1.0, 1.4, 0x0284c7);
      return true;
    }

    // ==========================================
    // CABO VERDE (7)
    // ==========================================
    case 'picodofogo': {
      // Towering 2,829 m black basalt stratovolcano rising cleanly from Chã das Caldeiras crater & glowing magma vents
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x292524);
      // Outer Cha das Caldeiras caldera rim wall (Bordeira)
      b.box(0, 0.65, -4.4, 12.2, 3.2, 2.2, 0x57534e);
      b.box(-5.2, 0.65, -1.6, 2.0, 2.6, 6.2, 0x44403c);
      // Steep symmetrical dark volcanic ash cone of Pico do Fogo
      b.box(0.4, 0.65, 0.4, 8.8, 2.2, 8.2, 0x27272a);
      b.box(0.4, 2.85, 0.4, 6.8, 2.4, 6.4, 0x3f3f46);
      b.box(0.4, 5.25, 0.4, 4.8, 2.4, 4.5, 0x27272a);
      b.box(0.4, 7.65, 0.4, 3.0, 2.0, 2.8, 0x18181b);
      // Glowing summit crater & side 2014 Pico Pequeno lava flow
      b.box(0.4, 9.65, 0.4, 1.8, 0.45, 1.8, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.9 });
      b.box(2.4, 1.2, 2.6, 1.1, 4.2, 1.1, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.65 });
      // Tiny caldera wine-growing stone village at base
      b.box(-3.6, 0.65, 3.6, 1.4, 0.9, 1.2, 0xf8fafc);
      b.box(-3.6, 1.55, 3.6, 1.5, 0.3, 1.3, 0xdc2626);
      b.box(-1.8, 0.65, 4.2, 1.8, 0.35, 1.2, 0x15803d); // volcanic vineyard patch
      return true;
    }

    case 'santamariapier': {
      // Iconic wooden Pontão de Santa Maria pier stretching into crystalline turquoise Sal waters with fishing boats
      b.box(0, 0, 3.4, 13.0, 0.65, 4.8, 0xfde68a); // Golden Sahara-blown sand beach
      b.box(0, 0, -2.4, 13.0, 0.5, 6.8, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.3 });
      b.box(0, 0.48, 0.9, 13.0, 0.12, 1.1, 0xe0f2fe); // gentle Atlantic surf line
      // Weathered timber pier stretching straight out from shore
      b.box(0, 1.4, -0.4, 2.4, 0.35, 8.8, 0x92400e);
      for (const pz of [-4.2, -2.4, -0.6, 1.2, 3.0]) {
        b.box(-0.95, 0.4, pz, 0.35, 1.1, 0.35, 0x451a03);
        b.box(0.95, 0.4, pz, 0.35, 1.1, 0.35, 0x451a03);
      }
      // Iconic turquoise-and-yellow wooden weighing hut at the pier head
      b.box(0, 1.75, -3.6, 2.2, 1.7, 1.8, 0x0ea5e9);
      b.box(0, 3.45, -3.6, 2.5, 0.45, 2.1, 0xfacc15);
      // Colorful Cabo Verdean wooden fishing boats bobbing alongside
      b.box(-3.4, 0.55, -2.0, 2.4, 0.55, 1.1, 0xef4444);
      b.box(-3.4, 1.1, -2.0, 1.2, 0.3, 0.85, 0xf8fafc);
      b.box(3.6, 0.55, -2.8, 2.6, 0.55, 1.15, 0x2563eb);
      b.box(3.6, 1.1, -2.8, 1.3, 0.3, 0.9, 0xfacc15);
      // Beach umbrellas on golden sand
      b.box(4.2, 0.65, 3.8, 0.2, 1.5, 0.2, 0x78350f);
      b.box(4.2, 2.15, 3.8, 1.8, 0.35, 1.8, 0xf97316);
      return true;
    }

    case 'pedradelume': {
      // Surreal pink-and-white geometric salt evaporation pans inside an extinct Sal volcanic crater
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x92400e);
      // Circular stepped volcanic crater rim
      b.box(0, 0.65, -4.6, 12.0, 2.6, 2.0, 0x78350f);
      b.box(0, 0.65, 4.6, 12.0, 1.8, 1.8, 0x9a3412);
      b.box(-5.2, 0.65, 0, 2.0, 2.2, 8.8, 0x78350f);
      b.box(5.2, 0.65, 0, 2.0, 2.3, 8.8, 0x9a3412);
      // Pastel rose, lavender, turquoise & snowy white geometric salt pans inside the caldera!
      b.box(-2.2, 0.65, -1.6, 3.8, 0.35, 3.2, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.25 });
      b.box(2.0, 0.65, -1.6, 3.8, 0.35, 3.2, 0xf8fafc);
      b.box(-2.2, 0.65, 1.8, 3.8, 0.35, 3.0, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.25 });
      b.box(2.0, 0.65, 1.8, 3.8, 0.35, 3.0, 0xfda4af);
      // Narrow salt crust causeways separating pans
      b.box(0, 0.95, 0, 0.45, 0.2, 6.8, 0xe7e5e4);
      b.box(0, 0.95, 0.1, 8.0, 0.2, 0.45, 0xe7e5e4);
      // Historic 1920s wooden salt cableway pylon & salt mound
      b.box(3.4, 1.0, -3.4, 0.5, 3.4, 0.5, 0x78350f);
      b.box(-3.6, 1.0, 3.0, 2.0, 1.2, 1.8, 0xffffff);
      return true;
    }

    case 'paulvalleyterraces': {
      // Lush emerald terraced canyon walls of Vale do Paul on Santo Antão with sugarcane & volcanic spires
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Dramatic jagged green-velvet basalt cathedral cliffs
      b.box(-4.2, 0.65, -2.6, 4.2, 6.4, 5.4, 0x14532d);
      b.box(-4.2, 7.05, -2.8, 2.4, 2.4, 3.2, 0x3f3f46);
      b.box(4.2, 0.65, -2.2, 4.2, 5.6, 5.8, 0x166534);
      b.box(4.4, 6.25, -2.4, 2.2, 2.2, 3.0, 0x52525b);
      // Hand-built stone agricultural terraces descending the valley floor
      const tiers: [number, number, number, number][] = [
        [-2.8, 3.6, 5.4, 0x22c55e],
        [-0.8, 2.6, 6.2, 0x16a34a],
        [1.2, 1.6, 7.2, 0x4ade80],
        [3.2, 0.9, 8.4, 0x22c55e],
      ];
      for (const [tz, ty, tw, col] of tiers) {
        b.box(0, 0.65, tz, tw, ty, 1.8, 0x78716c);
        b.box(0, 0.65 + ty, tz, tw - 0.3, 0.35, 1.5, col);
      }
      // Colorful stone cottage & grogue distillery chimney
      b.box(-1.6, 2.6, 1.2, 1.7, 1.2, 1.4, 0xfef3c7);
      b.box(-1.6, 3.8, 1.2, 1.8, 0.35, 1.5, 0xb91c1c);
      // Tall tropical royal palms along the cobbled mountain path
      for (const [px, py, pz] of [[2.4, 1.6, 3.2], [-3.2, 1.6, 3.4], [1.8, 3.2, -0.8]]) {
        b.box(px, py, pz, 0.3, 2.2, 0.3, 0x78350f);
        b.box(px, py + 2.2, pz, 1.5, 0.6, 1.5, 0x15803d);
      }
      return true;
    }

    case 'cidadevelhafort': {
      // UNESCO Forte Real de São Filipe (1593) stone battlements overlooking the Atlantic & Pelourinho pillory square
      b.box(0, 0, 3.6, 13.0, 0.5, 4.4, 0x0284c7); // Atlantic ocean
      b.box(0, 0, -2.0, 13.0, 0.7, 7.6, 0xa16207); // Volcanic coastal plateau
      // Steep stone rampart bluff
      b.box(0, 0.7, -2.2, 9.6, 2.6, 6.0, 0x78716c);
      // Star-cornered Portuguese royal stone fortress
      b.box(0, 3.3, -2.2, 8.4, 2.4, 4.8, 0xd6cfc2);
      b.corners(3.8, 3.3, 1.6, 2.9, 1.6, 0xc2b59b); // bastion turrets
      // Bartizan watchbox sentry turrets on front corners
      for (const sx of [-3.9, 3.9]) {
        b.box(sx, 6.2, 0.1, 0.9, 1.4, 0.9, 0xf5f0e6);
        b.box(sx, 7.6, 0.1, 1.0, 0.5, 1.0, 0xb91c1c);
      }
      // Terracotta-roofed barracks & bronze cannons facing sea
      b.box(0, 5.7, -3.2, 5.2, 1.5, 2.0, 0xf8fafc);
      b.box(0, 7.2, -3.2, 5.4, 0.55, 2.2, 0xb91c1c);
      for (const cx of [-2.0, 0, 2.0]) {
        b.box(cx, 5.7, 0.3, 0.35, 0.35, 1.2, 0x1c1917);
      }
      // Historic white marble Pelourinho pillory column down at the coastal square
      b.box(0, 0.7, 1.2, 0.55, 2.4, 0.55, 0xf8fafc);
      return true;
    }

    case 'boavistashipwreck': {
      // Dramatic rust-orange hull of the Cabo Santa Maria freighter grounded on golden Boa Vista beach & dunes
      b.box(0, 0, -2.6, 13.0, 0.5, 6.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      b.box(0, 0, 3.0, 13.0, 0.7, 5.6, 0xfde047); // Santa Monica endless dunes
      b.box(-3.6, 0.7, 4.0, 5.4, 1.2, 3.0, 0xfacc15); // sculpted wind dune
      b.box(0, 0.48, 0.3, 13.0, 0.15, 1.0, 0xf0f9ff); // frothy Atlantic breaker
      // Weathered rusted iron freighter hull tilted in the surf!
      b.box(-0.6, 0.55, -1.2, 8.6, 1.8, 2.6, 0x9a3412);
      b.box(-0.6, 2.35, -1.2, 7.8, 0.65, 2.4, 0xc2410c);
      // Exposed skeletal steel ribs & broken bow
      b.box(-4.8, 0.8, -1.2, 1.4, 2.5, 1.8, 0x7c2d12);
      for (const rx of [-2.8, -1.8, -0.8, 0.2]) {
        b.box(rx, 2.6, -0.1, 0.35, 1.2, 0.25, 0x7c2d12);
      }
      // Tilted rusted bridge superstructure & funnel stack
      b.box(2.2, 3.0, -1.2, 2.4, 2.4, 2.0, 0xb45309);
      b.box(2.6, 5.4, -1.2, 0.9, 1.8, 0.9, 0x451a03);
      // Tall rusted cargo derrick mast
      b.box(-1.6, 3.0, -1.2, 0.35, 3.8, 0.35, 0x78350f);
      return true;
    }

    case 'mindelobay': {
      // Mindelo's sweeping volcanic bay with replica Belém Tower, Monte Cara face-shaped mountain & pastel cultural town
      b.box(0, 0, 1.2, 13.0, 0.5, 9.2, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.2 });
      // Iconic Monte Cara ("Face Mountain") silhouette across the bay
      b.box(-1.0, 0.5, -4.0, 10.6, 2.2, 2.8, 0x57534e);
      b.box(-3.6, 2.7, -4.2, 2.6, 2.0, 2.2, 0x78716c); // forehead
      b.box(-0.6, 2.7, -4.2, 1.6, 2.8, 2.2, 0x64748b); // nose peak
      b.box(1.8, 2.7, -4.2, 2.2, 1.6, 2.2, 0x78716c); // chin ridge
      // Mindelo waterfront quay & pastel colonial townhouses
      b.box(0, 0.5, 4.2, 13.0, 0.7, 3.2, 0xe7e5e4);
      const buildings: [number, number, number][] = [
        [-4.6, 2.2, 0xf472b6],
        [-2.2, 2.6, 0xfacc15],
        [0.4, 2.1, 0x38bdf8],
        [3.0, 2.5, 0xfb923c],
      ];
      for (const [bx, bh, col] of buildings) {
        b.box(bx, 1.2, 4.6, 2.1, bh, 1.8, col);
        b.box(bx, 1.2 + bh, 4.6, 2.2, 0.35, 1.9, 0xb91c1c);
      }
      // Mindelo's white Manueline replica Belém Tower on the waterfront
      b.box(4.8, 1.2, 3.2, 1.8, 3.4, 1.8, 0xf8fafc);
      b.box(4.8, 4.6, 3.2, 2.0, 0.5, 2.0, 0xe2e8f0);
      // White sailboats moored in Mindelo Marina
      b.box(-2.4, 0.55, 0.6, 1.8, 0.45, 0.8, 0xf8fafc);
      b.box(-2.4, 1.0, 0.6, 0.2, 2.2, 1.2, 0xffffff);
      b.box(1.6, 0.55, -0.4, 1.6, 0.45, 0.75, 0xf8fafc);
      b.box(1.6, 1.0, -0.4, 0.2, 2.0, 1.1, 0xfef08a);
      return true;
    }

    // ==========================================
    // FALKLAND ISLANDS (7)
    // ==========================================
    case 'volunteerpoint': {
      // Sweeping white sand spit & emerald tussac dunes home to the world's largest accessible King Penguin colony!
      b.box(0, 0, -2.8, 13.0, 0.5, 6.0, 0x0ea5e9); // South Atlantic turquoise surf
      b.box(0, 0, 2.8, 13.0, 0.65, 5.8, 0xf5f5f4); // White shell sand beach
      b.box(0, 0.65, 4.4, 13.0, 0.9, 2.6, 0x4d7c0f); // Emerald diddle-dee & tussac turf
      // Flock of regal black-white-and-gold King Penguins standing tall on the beach!
      const penguins: [number, number, number][] = [
        [-3.8, 1.8, 1.1],
        [-2.0, 2.4, 1.25],
        [-0.3, 1.5, 1.3],
        [1.4, 2.3, 1.2],
        [3.1, 1.6, 1.15],
        [4.6, 2.6, 1.05],
      ];
      for (const [px, pz, scale] of penguins) {
        b.box(px, 0.65, pz, 0.9 * scale, 2.1 * scale, 0.85 * scale, 0x18181b); // black back & flippers
        b.box(px, 0.75, pz + 0.25, 0.72 * scale, 1.65 * scale, 0.55 * scale, 0xf8fafc); // snowy belly
        // Iconic golden-orange King Penguin neck collar & beak!
        b.box(px, 0.65 + 1.65 * scale, pz + 0.18, 0.82 * scale, 0.45 * scale, 0.75 * scale, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.35 });
        b.box(px, 0.65 + 2.1 * scale, pz, 0.68 * scale, 0.58 * scale, 0.68 * scale, 0x09090b); // head
        b.box(px, 0.65 + 2.25 * scale, pz + 0.45, 0.22 * scale, 0.22 * scale, 0.55 * scale, 0xf59e0b); // long beak
      }
      // Fluffy brown oakum-boy King Penguin chick!
      b.box(-1.1, 0.65, 3.0, 0.85, 1.35, 0.85, 0x78350f);
      return true;
    }

    case 'stanleywhalebone': {
      // Christ Church Cathedral (world's southernmost Anglican cathedral) & its monumental Blue Whale Jawbone Arch
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Stone plaza & red-brick cathedral nave with white stone quoins
      b.box(0, 0.65, -2.0, 8.2, 3.4, 4.4, 0xb91c1c);
      b.box(0, 4.05, -2.0, 8.6, 1.5, 4.8, 0x334155); // steep slate roof
      b.box(0, 5.55, -2.0, 8.4, 0.7, 2.6, 0x1e293b);
      // Square crenellated cathedral bell tower
      b.box(-3.4, 0.65, -2.0, 2.4, 6.8, 2.4, 0x991b1b);
      b.box(-3.4, 7.45, -2.0, 2.6, 0.55, 2.6, 0xe7e5e4);
      // Stained-glass lancet windows
      for (const wx of [-0.8, 0.8, 2.4]) {
        b.box(wx, 1.7, 0.25, 0.65, 1.7, 0.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      }
      // Iconic towering double-pair Blue Whale Jawbone Arch standing on the front lawn!
      b.box(0, 0.65, 3.2, 6.2, 0.35, 2.6, 0xd6d3d1);
      // Left & right curving ivory whale jawbones meeting at the apex
      b.box(-2.2, 1.0, 3.2, 0.55, 2.8, 0.65, 0xfefce8);
      b.box(-1.5, 3.6, 3.2, 0.55, 2.2, 0.65, 0xfefce8);
      b.box(-0.7, 5.4, 3.2, 0.55, 1.5, 0.65, 0xfef9c3);
      b.box(2.2, 1.0, 3.2, 0.55, 2.8, 0.65, 0xfefce8);
      b.box(1.5, 3.6, 3.2, 0.55, 2.2, 0.65, 0xfefce8);
      b.box(0.7, 5.4, 3.2, 0.55, 1.5, 0.65, 0xfef9c3);
      b.box(0, 6.5, 3.2, 1.1, 0.75, 0.7, 0xfef08a); // arch crown keystone
      return true;
    }

    case 'saundersrockhopper': {
      // Dramatic weathered sea cliffs & natural "Penguin Shower" waterfall where yellow-crested Rockhopper penguins bathe!
      b.box(0, 0, 3.2, 13.0, 0.5, 5.2, 0x0369a1); // Deep Atlantic swells
      b.box(0, 0, -2.0, 13.0, 0.7, 6.8, 0x57534e);
      // Terraced dark sedimentary sea cliff with emerald tussac crown
      b.box(0, 0.7, -2.6, 11.4, 4.8, 4.8, 0x44403c);
      b.box(-3.0, 5.5, -3.0, 5.2, 1.8, 3.8, 0x57534e);
      b.box(0, 5.5, -2.6, 11.4, 0.55, 4.6, 0x4d7c0f);
      // Iconic fresh spring "Penguin Shower" cascading off the ledge
      b.box(1.4, 0.7, -0.1, 1.3, 5.2, 0.45, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.5 });
      // Rockhopper penguins with bright golden eyebrow crests hopping along rock ledges
      for (const [rx, ry, rz] of [[-3.2, 0.7, 1.2], [-1.2, 2.2, 0.2], [1.4, 0.7, 0.7], [3.6, 0.7, 1.4]]) {
        b.box(rx, ry, rz, 0.8, 1.55, 0.75, 0x18181b);
        b.box(rx, ry + 0.1, rz + 0.2, 0.6, 1.1, 0.45, 0xf8fafc);
        b.box(rx, ry + 1.4, rz + 0.1, 1.1, 0.25, 0.35, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.55 }); // yellow crests!
      }
      return true;
    }

    case 'gypsycovepenguins': {
      // Crescent ivory-white sand bay of Gypsy Cove with turquoise lagoon, peat tussac burrows & Magellanic penguins
      b.box(0, 0, -1.6, 13.0, 0.5, 8.4, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.25 });
      // Embracing rocky headlands & gleaming white sand crescent beach
      b.box(-4.8, 0.5, -1.0, 3.2, 2.2, 9.6, 0x65a30d);
      b.box(4.8, 0.5, -1.2, 3.2, 2.0, 9.2, 0x4d7c0f);
      b.box(0, 0.5, 3.4, 12.6, 0.7, 4.4, 0xf8fafc); // luminous white sand
      b.box(0, 1.2, 4.6, 11.8, 0.9, 2.2, 0x3f6212); // tussac bank with burrows
      // Magellanic penguin burrows & tuxedoed penguins with twin black chest bands
      b.box(-2.4, 1.2, 3.45, 0.9, 0.7, 0.4, 0x1c1917);
      b.box(2.2, 1.2, 3.45, 0.9, 0.7, 0.4, 0x1c1917);
      for (const [mx, mz] of [[-2.0, 2.3], [0.2, 2.7], [2.4, 2.2]]) {
        b.box(mx, 1.2, mz, 0.8, 1.5, 0.75, 0x18181b);
        b.box(mx, 1.3, mz + 0.2, 0.62, 1.15, 0.48, 0xf8fafc);
        b.box(mx, 2.0, mz + 0.28, 0.64, 0.18, 0.42, 0x09090b); // Magellanic collar band
      }
      // Wooden coastal boardwalk & viewpoint rail on right cliff
      b.box(4.6, 2.5, 1.4, 1.6, 0.3, 4.4, 0x92400e);
      return true;
    }

    case 'carcassisland': {
      // Wildlife haven Carcass Island with wind-sculpted Monterey cypress groves, red-roofed settlement & golden beach
      b.box(0, 0, -2.6, 13.0, 0.5, 6.4, 0x0284c7);
      b.box(0, 0, 2.6, 13.0, 0.7, 6.2, 0x65a30d);
      b.box(0, 0.55, 0.4, 11.2, 0.3, 2.2, 0xfde68a); // Leopard Beach sand
      // Classic Falkland corrugated red-roof white timber settlement house
      b.box(-1.4, 0.7, 3.2, 4.0, 2.1, 2.8, 0xf8fafc);
      b.box(-1.4, 2.8, 3.2, 4.4, 1.1, 3.2, 0xdc2626); // bright red roof!
      b.box(-2.4, 3.9, 3.2, 0.55, 1.1, 0.55, 0x44403c); // stove chimney
      // Rare wind-pruned Monterey cypress trees sheltering the garden
      for (const [cx, cz, ch] of [[-4.4, 3.6, 3.2], [-3.8, 1.8, 2.8], [2.8, 3.8, 3.0]]) {
        b.box(cx, 0.7, cz, 0.5, 1.6, 0.5, 0x78350f);
        b.box(cx + 0.3, 2.3, cz, 2.2, ch * 0.5, 1.8, 0x166534);
      }
      // Striated caracara & Gentoo penguin on the shoreline
      b.box(3.4, 0.85, 0.6, 0.75, 1.4, 0.7, 0x18181b);
      b.box(3.4, 2.25, 0.6, 0.5, 0.25, 0.4, 0xf97316); // orange Gentoo bill
      return true;
    }

    case 'westpointalbatross': {
      // Dramatic Devil's Nose cliff of West Point Island crowned with Black-browed Albatross mud nests & soaring birds
      b.box(0, 0, 3.4, 13.0, 0.5, 4.8, 0x0369a1);
      // Towering sheer coastal promontory rising steeply over the South Atlantic
      b.box(0, 0.5, -1.8, 11.8, 4.6, 6.8, 0x44403c);
      b.box(0, 5.1, -2.0, 11.4, 0.7, 6.4, 0x4d7c0f); // emerald tussac plateau
      // Tussac grass clumps & cylindrical mud-pedestal albatross nests
      for (const [ax, az] of [[-3.6, -0.4], [-1.2, -1.4], [1.6, -0.6], [3.8, -1.8]]) {
        b.box(ax, 5.8, az, 1.1, 0.85, 1.1, 0x78350f); // chimney mud nest
        // Snow-white albatross seated on nest with golden hooked bill
        b.box(ax, 6.65, az, 0.9, 0.85, 0.95, 0xf8fafc);
        b.box(ax, 7.1, az + 0.55, 0.3, 0.25, 0.5, 0xfacc15);
      }
      // Soaring giant Black-browed Albatross with 2.4m dark-edged wings gliding over the cliff!
      b.box(0, 8.6, 1.8, 6.2, 0.3, 0.95, 0x18181b); // long dark wingspan
      b.box(0, 8.5, 1.9, 1.1, 0.55, 1.8, 0xf8fafc); // gleaming white body
      b.box(0, 8.6, 2.9, 0.3, 0.25, 0.55, 0xfacc15); // golden bill
      return true;
    }

    case 'goosegreendarwin': {
      // Historic emerald coastal inlet of Goose Green & Darwin Sound with white wooden suspension bridge & rolling downs
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7); // Choiseul / Darwin Sound fjord water
      // Emerald coastal peninsula banks on both sides
      b.box(-4.2, 0.5, 0, 4.4, 1.3, 11.4, 0x4d7c0f);
      b.box(4.4, 0.5, -0.6, 4.0, 1.4, 10.6, 0x65a30d);
      // Iconic historic Bodie Creek Suspension Bridge spanning the inlet!
      b.box(-2.4, 1.8, 0.2, 0.5, 3.0, 1.4, 0xf8fafc);
      b.box(2.6, 1.8, 0.2, 0.5, 3.0, 1.4, 0xf8fafc);
      b.box(0.1, 2.0, 0.2, 5.4, 0.35, 1.2, 0x92400e); // timber deck
      b.box(0.1, 3.6, -0.35, 5.2, 0.16, 0.16, 0xd4d4d8); // suspension cables
      b.box(0.1, 3.6, 0.75, 5.2, 0.16, 0.16, 0xd4d4d8);
      // Classic Falkland corrugated shearing shed & memorial cairn on Goose Green green
      b.box(-4.4, 1.8, -2.6, 2.8, 1.6, 3.2, 0xf5f5f4);
      b.box(-4.4, 3.4, -2.6, 3.0, 0.65, 3.4, 0xb91c1c);
      b.box(4.4, 1.9, 2.4, 1.2, 2.2, 1.2, 0xd6d3d1); // stone memorial obelisk
      // Grazing white Falkland sheep dots
      b.box(4.2, 1.9, -2.2, 0.75, 0.55, 0.55, 0xf8fafc);
      b.box(5.1, 1.9, -1.2, 0.75, 0.55, 0.55, 0xf8fafc);
      return true;
    }

    // ==========================================
    // ANDORRA (7)
    // ==========================================
    case 'grandvalirapeaks': {
      // Pyrenees largest ski resort — snow-laden twin alpine peaks, gondola lift towers & cozy stone chalet
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xe2e8f0);
      // Sweeping snow-blanketed Pyrenean alpine slopes
      b.box(-2.8, 0.65, -2.2, 6.8, 4.2, 6.2, 0xf1f5f9);
      b.box(-3.2, 4.85, -2.6, 4.4, 3.4, 4.2, 0xf8fafc);
      b.box(-3.4, 8.25, -2.8, 2.2, 1.8, 2.2, 0xffffff);
      b.box(3.4, 0.65, -2.6, 5.6, 3.6, 5.4, 0xe2e8f0);
      b.box(3.6, 4.25, -2.8, 3.4, 2.6, 3.4, 0xf8fafc);
      // Red ski-gondola pylon towers & suspended cabin
      b.box(-2.2, 4.8, 0.4, 0.4, 2.4, 0.4, 0x475569);
      b.box(2.2, 1.0, 3.0, 0.4, 3.2, 0.4, 0x475569);
      b.box(0, 4.6, 1.7, 1.1, 1.1, 1.0, 0xdc2626, { emissive: 0xb91c1c, emissiveIntensity: 0.35 });
      b.box(0, 5.4, 1.7, 5.4, 0.12, 0.12, 0x1e293b);
      // Warm Pyrenean stone & slate ski lodge at base
      b.box(-3.6, 0.65, 3.4, 3.2, 1.8, 2.4, 0x78716c);
      b.box(-3.6, 2.45, 3.4, 3.6, 0.9, 2.8, 0x334155);
      b.box(-3.6, 1.3, 4.65, 1.8, 0.7, 0.15, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Snow-dusted pine trees
      for (const [px, pz] of [[4.6, 2.8], [3.6, 3.8], [5.0, 1.2]]) {
        b.box(px, 0.65, pz, 0.35, 0.7, 0.35, 0x78350f);
        b.box(px, 1.35, pz, 1.3, 1.8, 1.3, 0x166534);
        b.box(px, 3.15, pz, 0.85, 0.4, 0.85, 0xf8fafc);
      }
      return true;
    }

    case 'caldeaspire': {
      // Jean-Michel Ruols' unmistakable 80-meter crystalline turquoise-glass pyramidal thermal spa spire in Escaldes-Engordany!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x64748b);
      // Steaming turquoise outdoor thermal lagoon deck
      b.box(0, 0.65, 2.6, 9.6, 0.45, 4.2, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
      b.box(-2.8, 1.1, 3.2, 1.4, 0.6, 1.2, 0xe0f2fe, { opacity: 0.75 }); // warm thermal mist
      // Angular faceted crystal-glass atrium base
      b.box(0, 0.65, -1.6, 8.8, 2.8, 5.2, 0x7dd3fc, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      b.box(0, 3.45, -1.6, 6.8, 1.8, 4.2, 0xbae6fd);
      // Iconic soaring golden-framed crystalline glass spire needle!
      b.box(0, 5.25, -1.6, 3.4, 2.4, 3.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 7.65, -1.6, 2.3, 2.4, 2.3, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      b.box(0, 10.05, -1.6, 1.4, 2.4, 1.4, 0xbae6fd, { emissive: 0x7dd3fc, emissiveIntensity: 0.45 });
      b.box(0, 12.45, -1.6, 0.65, 2.2, 0.65, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.6 });
      // Secondary jagged crystal glass wing pyramids
      b.box(-3.6, 3.45, -1.0, 2.0, 2.8, 2.0, 0x93c5fd);
      b.box(3.6, 3.45, -1.0, 2.0, 3.2, 2.0, 0x93c5fd);
      return true;
    }

    case 'casadelavall': {
      // 1580 stone manor house & historic parliament of Andorra la Vella with circular dovecote watchtower & steep slate roof
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8);
      // Flagstone old-town plaza & stone garden wall
      b.box(0, 0.65, 0, 11.2, 0.45, 9.8, 0xcbd5e1);
      // Main 16th-century granite-block parliament house
      b.box(-0.6, 1.1, -0.8, 6.8, 4.8, 4.6, 0x78716c);
      // Steep Pyrenean grey-blue slate gable roof
      b.box(-0.6, 5.9, -0.8, 7.4, 1.1, 5.2, 0x334155);
      b.box(-0.6, 7.0, -0.8, 7.2, 0.9, 3.2, 0x1e293b);
      // Iconic cylindrical corner defense turret & dovecote tower (Colomer)
      b.box(3.2, 1.1, 1.2, 2.1, 6.4, 2.1, 0x6b7280);
      b.box(3.2, 7.5, 1.2, 2.4, 1.4, 2.4, 0x1e293b); // conical slate cap
      // Warm arched doorway, stone coat-of-arms & timber balconies
      b.box(-0.6, 1.1, 1.55, 1.4, 2.0, 0.3, 0x451a03);
      b.box(-0.6, 3.6, 1.55, 1.1, 0.9, 0.25, 0xfacc15); // Andorra coat of arms crest
      for (const wx of [-2.4, 1.2]) {
        b.box(wx, 3.6, 1.55, 0.9, 1.1, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Sculpted bronze Parliament monument in plaza
      b.box(-3.6, 1.1, 3.4, 1.2, 2.2, 1.2, 0x92400e);
      return true;
    }

    case 'rocdelquerskywalk': {
      // Dramatic 20-meter cantilevered steel-and-glass viewpoint floating 500 m above Canillo Valley with the bronze Thinker!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Deep valley far below
      // Sheer Pyrenean mountain cliff wall on the back/left side
      b.box(-2.4, 0.65, -2.8, 7.6, 6.2, 5.4, 0x57534e);
      b.box(-2.4, 6.85, -2.8, 7.4, 0.55, 5.2, 0x4d7c0f);
      // Cantilevered dramatic walkway thrusting out into empty mountain air!
      b.box(0.8, 6.4, -0.8, 1.8, 0.5, 5.4, 0x78350f); // timber deck
      b.box(0.8, 6.4, 2.7, 1.8, 0.45, 2.2, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.4, opacity: 0.75 }); // glass tip!
      // Steel truss underside & safety glass side rails
      b.box(0.8, 5.6, -0.4, 1.1, 0.8, 4.4, 0x334155);
      b.box(-0.15, 6.9, 1.2, 0.14, 0.85, 5.2, 0xe0f2fe, { opacity: 0.7 });
      b.box(1.75, 6.9, 1.2, 0.14, 0.85, 5.2, 0xe0f2fe, { opacity: 0.7 });
      // Iconic "El Pensador" (The Ponderer) bronze sculpture sitting calmly on the very edge!
      b.box(0.8, 6.9, 3.6, 0.7, 1.3, 0.7, 0x78350f);
      b.box(0.8, 8.2, 3.6, 0.48, 0.48, 0.48, 0x92400e);
      return true;
    }

    case 'santjoancaselles': {
      // 11th-century Lombard-Romanesque stone chapel of Sant Joan de Caselles with tall square pierced bell tower
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4d7c0f);
      // Rocky granite knoll overlooking Canillo
      b.box(0, 0.65, 0, 9.6, 1.6, 7.8, 0x78716c);
      // Romanesque rectangular stone nave & semicircular eastern apse
      b.box(-0.6, 2.25, 0.2, 5.6, 3.2, 3.6, 0xa8a29e);
      b.box(-3.6, 2.25, 0.2, 1.6, 2.8, 2.8, 0x94a3b8); // curved apse
      b.box(-0.6, 5.45, 0.2, 6.0, 1.1, 4.0, 0x334155); // slate roof
      // Covered wooden portico porch along front wall
      b.box(-0.6, 2.25, 2.5, 4.8, 1.7, 1.2, 0x78350f);
      b.box(-0.6, 3.95, 2.5, 5.0, 0.45, 1.4, 0x475569);
      // Iconic freestanding 3-story Lombard square stone campanile bell tower with twin arched windows!
      b.box(3.2, 2.25, -0.4, 2.0, 7.4, 2.0, 0xa8a29e);
      for (const wy of [4.8, 6.4, 8.0]) {
        b.box(3.2, wy, 0.65, 1.1, 0.75, 0.2, 0x1c1917);
      }
      b.box(3.2, 9.65, -0.4, 2.3, 1.1, 2.3, 0x1e293b); // pyramidal slate spire
      return true;
    }

    case 'madriuvalley': {
      // UNESCO Glacial Valley of Madriu-Perafita-Claror — dry-stone shepherd borda huts, stone arched footbridge & glacial stream
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Sweeping U-shaped glacial mountain slopes
      b.box(-4.6, 0.65, -1.8, 3.6, 5.2, 8.0, 0x57534e);
      b.box(-4.8, 5.85, -2.4, 2.4, 2.2, 5.2, 0xe2e8f0);
      b.box(4.6, 0.65, -1.8, 3.6, 4.8, 8.0, 0x64748b);
      b.box(4.8, 5.45, -2.4, 2.4, 2.0, 5.0, 0xf1f5f9);
      // Sparkling glacial river winding through emerald valley floor
      b.box(0, 0.65, 0, 2.4, 0.3, 11.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.3 });
      // Historic dry-stone arched packhorse bridge spanning the stream
      b.box(0, 1.15, 2.2, 4.2, 0.75, 1.4, 0xa8a29e);
      b.box(0, 0.85, 2.2, 1.8, 0.6, 1.5, 0x0284c7);
      // Traditional Pyrenean dry-stone shepherd "borda" huts with slate roofs
      for (const [bx, bz] of [[-2.6, -1.4], [2.6, 0.2]]) {
        b.box(bx, 0.65, bz, 2.2, 1.6, 1.8, 0x78716c);
        b.box(bx, 2.25, bz, 2.4, 0.65, 2.0, 0x334155);
      }
      // Alpine black pine trees
      for (const [px, pz] of [[-2.4, 3.8], [2.8, -2.8], [3.2, 3.4]]) {
        b.box(px, 0.65, pz, 0.35, 0.8, 0.35, 0x78350f);
        b.box(px, 1.45, pz, 1.2, 1.8, 1.2, 0x15803d);
      }
      return true;
    }

    case 'lakeengolasters': {
      // High-altitude emerald glacial Lake Engolasters framed by pine forests & historic stone hydroelectric dam
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Mirror-still deep turquoise-emerald oval lake
      b.box(-0.4, 0.65, 0.2, 8.8, 0.35, 7.6, 0x0d9488, { emissive: 0x0f766e, emissiveIntensity: 0.3 });
      b.box(-0.4, 0.95, 0.2, 6.8, 0.15, 5.4, 0x14b8a6);
      // Curved granite hydroelectric dam wall along the southern shore
      b.box(-0.4, 0.65, 4.4, 8.6, 1.8, 1.1, 0x94a3b8);
      b.box(-0.4, 2.45, 4.4, 8.6, 0.3, 1.3, 0xe2e8f0);
      // Pine-clad Pyrenean ridges rising behind the lake
      b.box(-3.6, 0.65, -4.4, 5.4, 3.8, 2.6, 0x475569);
      b.box(3.4, 0.65, -4.4, 5.4, 4.4, 2.6, 0x64748b);
      b.box(3.4, 5.05, -4.4, 3.0, 1.4, 1.8, 0xf8fafc);
      // Lakeside wooden pier & red rowboat
      b.box(3.8, 0.95, 1.2, 2.0, 0.25, 0.9, 0x92400e);
      b.box(1.4, 1.0, 1.2, 1.4, 0.35, 0.7, 0xdc2626);
      // Surrounding Pyrenean pine ring
      for (const [px, pz] of [[-5.2, 1.6], [-5.0, -1.8], [4.8, -1.4], [5.0, 2.6]]) {
        b.box(px, 0.65, pz, 0.35, 0.9, 0.35, 0x78350f);
        b.box(px, 1.55, pz, 1.4, 2.1, 1.4, 0x15803d);
      }
      return true;
    }

    // ==========================================
    // SAN MARINO (7)
    // ==========================================
    case 'guaitatower': {
      // 11th-century Rocca Guaita (First Tower) perched dramatically on sheer vertical limestone cliff of Mount Titano!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4d7c0f);
      // Dramatic vertical sheer Mount Titano limestone precipice
      b.box(0, 0.65, -0.6, 9.8, 4.4, 7.6, 0xa8a29e);
      b.box(0.4, 5.05, -0.8, 7.6, 1.6, 6.0, 0xcbc5b9);
      // Double concentric crenellated medieval ramparts
      b.box(0, 6.65, -0.8, 6.8, 2.0, 5.2, 0xe7dfd1);
      // Iconic pentagonal Guaita Keep Tower rising sheer above the cliff!
      b.box(-0.6, 6.65, -1.2, 3.0, 5.6, 2.8, 0xf3ead8);
      b.box(-0.6, 12.25, -1.2, 3.3, 0.65, 3.1, 0xd6cfc2); // overhanging battlements
      b.box(-0.6, 12.9, -1.2, 2.6, 0.85, 2.4, 0xb91c1c); // terracotta roof cap
      // Bell gable & San Marino white-and-sky-blue flag!
      b.box(1.8, 8.65, 0.4, 1.4, 2.2, 1.4, 0xe7dcc8);
      b.box(-0.6, 13.75, -1.2, 0.2, 1.8, 0.2, 0xe2e8f0);
      b.box(0.3, 14.95, -1.2, 1.6, 0.45, 0.15, 0xf8fafc);
      b.box(0.3, 14.5, -1.2, 1.6, 0.45, 0.15, 0x38bdf8);
      return true;
    }

    case 'cestatower': {
      // 13th-century Cesta (Fratta) Second Tower crowning the 756 m highest peak of Mount Titano
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      // Highest knife-edge limestone summit of Mount Titano
      b.box(0, 0.65, -0.4, 9.4, 4.8, 6.6, 0x9ca3af);
      b.box(0, 5.45, -0.6, 7.0, 1.8, 5.0, 0xbdb7ab);
      // Fortified museum curtain wall & terraced steps
      b.box(0, 7.25, -0.6, 6.2, 2.1, 4.2, 0xe5dfd3);
      // Tall pentagonal Fratta / Cesta Tower with protruding machicolation crown
      b.box(0.4, 7.25, -0.8, 2.8, 5.8, 2.6, 0xf0e9dc);
      b.box(0.4, 13.05, -0.8, 3.2, 0.7, 3.0, 0xd6cfc2);
      b.box(0.4, 13.75, -0.8, 2.2, 0.65, 2.0, 0x9a3412);
      // Winding crenellated Witches' Path stone parapet descending left
      b.box(-4.0, 5.45, 1.4, 3.2, 1.4, 1.2, 0xe7dcc8);
      b.box(-5.2, 4.25, 2.6, 2.2, 1.4, 1.2, 0xd6cfc2);
      return true;
    }

    case 'palazzopubblicosm': {
      // Neo-Gothic limestone Palazzo Pubblico with tall clock tower & Statue of Liberty on checkerboard Piazza della Libertà
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6d3d1);
      // Checkerboard sandstone Piazza della Libertà terrace overlooking the cliff
      b.box(0, 0.65, 2.4, 11.6, 0.35, 6.2, 0xe7e5e4);
      b.box(0, 1.0, 5.3, 11.6, 0.7, 0.4, 0xa8a29e); // scenic cliff balustrade
      // Neo-Gothic Palazzo Pubblico facade with triple pointed arches & crenellated roof
      b.box(0, 0.65, -2.6, 9.2, 5.0, 3.8, 0xf3ead8);
      b.box(0, 5.65, -2.6, 9.6, 0.75, 4.1, 0xd6c3a5);
      // Triple ground-floor Gothic loggia arches
      for (const ax of [-2.4, 0, 2.4]) {
        b.box(ax, 0.9, -0.65, 1.5, 2.2, 0.35, 0x292524);
        b.box(ax, 3.6, -0.65, 1.1, 1.3, 0.25, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      }
      // Tall crenellated civic bell & clock tower on right wing
      b.box(3.4, 5.65, -2.6, 2.2, 5.2, 2.2, 0xf5efe6);
      b.box(3.4, 10.85, -2.6, 2.5, 0.65, 2.5, 0xd6c3a5);
      b.box(3.4, 8.2, -1.45, 1.1, 1.1, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 }); // clock face
      // White marble Statua della Libertà (1876) on piazza pedestal!
      b.box(-2.2, 1.0, 2.6, 1.4, 1.3, 1.4, 0xd6cfc2);
      b.box(-2.2, 2.3, 2.6, 0.7, 1.8, 0.7, 0xf8fafc);
      return true;
    }

    case 'montaletower': {
      // Solitary slender pentagonal Montale Third Tower (14th-c) hidden among cypress woods on Mount Titano's southernmost spur
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x3f6212);
      // Craggy wooded limestone rock peak
      b.box(0, 0.65, 0, 8.2, 3.8, 7.2, 0x78716c);
      b.box(0, 4.45, 0, 5.4, 1.8, 5.0, 0xa8a29e);
      // Slender solitary pentagonal Montale watchtower (famous for its 8m prison pit!)
      b.box(0, 6.25, 0, 2.5, 6.4, 2.5, 0xf0e9dc);
      b.box(0, 12.65, 0, 2.8, 0.65, 2.8, 0xd6cfc2);
      // High elevated entry doorway (7 meters up)
      b.box(0, 8.8, 1.3, 0.65, 1.1, 0.2, 0x292524);
      // Mediterranean pine & tall cypress trees encircling the ridge
      for (const [cx, cz] of [[-4.2, 2.6], [-3.8, -2.8], [4.2, 2.2], [3.6, -2.6]]) {
        b.box(cx, 0.65, cz, 0.4, 1.1, 0.4, 0x78350f);
        b.box(cx, 1.75, cz, 1.2, 3.8, 1.2, 0x166534);
      }
      return true;
    }

    case 'basilicasanmarino': {
      // Grand Neoclassical Basilica di San Marino with 8 towering Corinthian portico columns & triangular pediment
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xd6d3d1);
      // Broad monumental travertine entrance staircase
      b.box(0, 0.65, 1.6, 8.8, 0.5, 6.8, 0xe7e5e4);
      b.box(0, 1.15, 0.4, 8.2, 0.5, 5.6, 0xf5f5f4);
      // Classical rectangular basilica sanctuary hall
      b.box(0, 1.65, -2.2, 7.8, 4.8, 5.6, 0xf3ead8);
      b.box(0, 6.45, -2.2, 8.2, 1.1, 6.0, 0xb45309); // terracotta basilica roof
      // Monumental hexastyle Corinthian colonnade portico
      for (const cx of [-3.2, -1.9, -0.6, 0.6, 1.9, 3.2]) {
        b.box(cx, 1.65, 1.4, 0.55, 4.5, 0.55, 0xfaf5eb);
      }
      // Classical entablature & triangular pediment inscribed to Saint Marinus
      b.box(0, 6.15, 1.4, 8.0, 0.75, 1.0, 0xf5efe6);
      b.box(0, 6.9, 1.4, 6.0, 0.7, 0.9, 0xe7dcc8);
      b.box(0, 7.6, 1.4, 3.6, 0.6, 0.85, 0xe7dcc8);
      // Adjacent medieval stone bell tower
      b.box(4.8, 1.15, -3.2, 1.8, 7.6, 1.8, 0xe7dcc8);
      b.box(4.8, 8.75, -3.2, 2.0, 0.75, 2.0, 0xb45309);
      return true;
    }

    case 'borgocablecar': {
      // Iconic Funivia di San Marino red-and-blue aerial tramway soaring up sheer Mount Titano cliff from Borgo Maggiore!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4d7c0f);
      // Lower Borgo Maggiore terracotta village roofs
      b.box(-4.2, 0.65, 3.4, 3.2, 1.6, 2.6, 0xf3ead8);
      b.box(-4.2, 2.25, 3.4, 3.4, 0.6, 2.8, 0xb91c1c);
      // Sheer vertical Mount Titano upper cliff & stone summit station
      b.box(3.4, 0.65, -2.0, 5.4, 6.4, 6.8, 0xa8a29e);
      b.box(3.4, 7.05, -2.0, 4.8, 2.2, 4.2, 0xf5efe6);
      b.box(3.4, 9.25, -2.0, 5.0, 0.55, 4.4, 0xb91c1c);
      // Steep diagonal steel suspension cables spanning from valley to summit
      for (let i = 0; i < 6; i++) {
        b.box(-3.2 + i * 1.1, 3.0 + i * 1.0, 2.2 - i * 0.8, 1.2, 0.16, 0.16, 0x334155);
      }
      // Iconic blue-and-white San Marino aerial cable car cabin mid-ascent!
      b.box(-0.2, 4.4, 0.4, 1.8, 1.6, 1.3, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(-0.2, 5.2, 0.4, 1.85, 0.55, 1.35, 0xf8fafc);
      b.box(-0.2, 6.0, 0.4, 0.25, 0.9, 0.25, 0x475569); // hanger arm
      return true;
    }

    case 'passostreghe': {
      // Dramatic Passo delle Streghe ("Witches' Path") stone rampart walkway tracing Mount Titano's vertiginous knife-edge ridge
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Narrow sheer jagged limestone spine diagonally crossing the scene
      b.box(-3.2, 0.65, 2.6, 4.6, 4.2, 3.4, 0x78716c);
      b.box(0.0, 0.65, 0.0, 5.4, 5.2, 3.6, 0x9ca3af);
      b.box(3.2, 0.65, -2.6, 4.6, 6.0, 3.4, 0x78716c);
      // Crenellated medieval stone parapet & cobbled ridge walkway linking the towers
      b.box(-3.2, 4.85, 2.6, 4.2, 1.2, 1.8, 0xe7dfd1);
      b.box(0.0, 5.85, 0.0, 5.0, 1.2, 1.8, 0xf0e9dc);
      b.box(3.2, 6.65, -2.6, 4.2, 1.2, 1.8, 0xe7dfd1);
      // Stone arch gateway along the Witches' Path & warm wrought-iron ridge lanterns
      b.box(0.0, 7.05, 0.0, 1.6, 2.4, 2.2, 0xe7dcc8);
      b.box(0.0, 7.1, 0.0, 0.9, 1.6, 2.3, 0x292524);
      b.box(-2.4, 6.2, 2.2, 0.3, 1.1, 0.3, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(2.6, 8.0, -2.2, 0.3, 1.1, 0.3, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    // ==========================================
    // LIECHTENSTEIN (7)
    // ==========================================
    case 'vaduzcastle': {
      // Princely 12th-century Schloss Vaduz perched 120 m above the Rhine Valley with steep terracotta roofs & round keep!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Dramatic forested alpine cliff spur overlooking Vaduz
      b.box(0, 0.65, -0.6, 10.6, 3.6, 7.8, 0x57534e);
      b.box(0, 4.25, -0.8, 9.0, 1.2, 6.4, 0x4d7c0f);
      // Cream-plaster & stone princely fortress wings wrapped around inner courtyard
      b.box(0, 5.45, -1.0, 7.6, 3.2, 4.8, 0xf5efe6);
      b.box(0, 8.65, -1.0, 8.0, 1.5, 5.2, 0xb91c1c); // iconic steep terracotta roofs!
      // Massive 12th-century square keep (Bergfried) & round artillery rondels
      b.box(-2.8, 5.45, -1.6, 2.4, 6.4, 2.4, 0xe7dfd1);
      b.box(-2.8, 11.85, -1.6, 2.7, 1.5, 2.7, 0x991b1b);
      b.box(3.4, 5.45, 0.8, 2.2, 4.2, 2.2, 0xede6d8); // front round bastion
      b.box(3.4, 9.65, 0.8, 2.4, 1.2, 2.4, 0xb91c1c);
      // Princely blue-and-red Liechtenstein flag atop keep
      b.box(-2.8, 13.35, -1.6, 0.2, 1.6, 0.2, 0xe2e8f0);
      b.box(-2.0, 14.5, -1.6, 1.4, 0.4, 0.15, 0x1d4ed8);
      b.box(-2.0, 14.1, -1.6, 1.4, 0.4, 0.15, 0xdc2626);
      // Alpine pines clinging to the steep slope
      for (const [px, pz] of [[-4.6, 2.8], [4.6, 2.6], [-3.8, 3.8]]) {
        b.box(px, 0.65, pz, 0.4, 1.0, 0.4, 0x78350f);
        b.box(px, 1.65, pz, 1.3, 2.2, 1.3, 0x166534);
      }
      return true;
    }

    case 'kunstmuseumvaduz': {
      // Striking monolithic jet-black polished basalt Kunstmuseum cube paired with the golden-ochre Landtag Parliament!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xcbd5e1);
      // Pedestrian Städtle promenade plaza
      b.box(0, 0.65, 0, 11.8, 0.3, 10.6, 0xe2e8f0);
      // Iconic seamless black basalt concrete Kunstmuseum monolith cube
      b.box(-2.6, 0.95, -0.4, 5.4, 4.8, 6.2, 0x18181b);
      b.box(-2.6, 5.75, -0.4, 5.4, 0.35, 6.2, 0x3f3f46);
      // Luminous gallery ribbon window slit on ground level
      b.box(-2.6, 1.4, 2.75, 4.4, 1.5, 0.2, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      // Neighboring Hansjörg Göritz Landtag (Parliament) — soaring pitched-roof yellow-ochre clinker brick house!
      b.box(3.2, 0.95, -0.6, 4.2, 3.6, 5.2, 0xd97706);
      b.box(3.2, 4.55, -0.6, 4.2, 1.6, 4.2, 0xb45309);
      b.box(3.2, 6.15, -0.6, 4.2, 1.4, 2.4, 0x92400e);
      b.box(3.2, 7.55, -0.6, 4.2, 0.8, 1.0, 0x78350f);
      // Iconic bronze Reclining Figure plaza sculpture
      b.box(0.4, 0.95, 3.6, 1.8, 0.9, 1.0, 0x52525b);
      return true;
    }

    case 'malbunvillage': {
      // Cozy 1,600 m high-alpine ski basin of Malbun with snow-covered peaks, wooden chalets & white alpine Peace Chapel
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xf1f5f9);
      // Encircling snow-cloaked Rätikon alpine bowl peaks
      b.box(-4.0, 0.65, -3.2, 4.8, 4.8, 4.8, 0xe2e8f0);
      b.box(-4.2, 5.45, -3.4, 3.0, 2.6, 3.0, 0xffffff);
      b.box(3.6, 0.65, -3.4, 5.4, 5.4, 4.6, 0xcbd5e1);
      b.box(3.8, 6.05, -3.6, 3.2, 2.8, 2.8, 0xf8fafc);
      // Iconic white Friedenskapelle (Alpine Peace Chapel) with slender spire
      b.box(0, 0.65, -0.6, 2.4, 2.2, 3.0, 0xf8fafc);
      b.box(0, 2.85, -0.6, 2.8, 1.1, 3.4, 0x334155);
      b.box(0, 3.95, -1.4, 0.65, 2.4, 0.65, 0x475569);
      // Warm glowing timber ski chalets
      for (const [cx, cz] of [[-3.4, 2.8], [3.2, 2.6]]) {
        b.box(cx, 0.65, cz, 2.6, 1.8, 2.2, 0x92400e);
        b.box(cx, 2.45, cz, 3.0, 0.85, 2.6, 0xf8fafc); // snowy gable roof
        b.box(cx, 1.25, cz + 1.15, 1.4, 0.65, 0.15, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // Snow-laden spruce trees
      for (const [tx, tz] of [[-0.4, 3.8], [5.2, 0.4], [-5.2, 0.8]]) {
        b.box(tx, 0.65, tz, 0.35, 0.7, 0.35, 0x78350f);
        b.box(tx, 1.35, tz, 1.3, 2.0, 1.3, 0x166534);
      }
      return true;
    }

    case 'gutenbergcastle': {
      // Picture-book medieval Burg Gutenberg crowning a 70-meter vineyard-ringed limestone crag in Balzers
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x4d7c0f);
      // Terraced Balzers vineyard rows around the base
      b.box(-3.6, 0.65, 3.8, 4.4, 0.5, 2.8, 0x65a30d);
      b.box(3.6, 0.65, 3.8, 4.4, 0.5, 2.8, 0x65a30d);
      // Steep freestanding rocky castle hill
      b.box(0, 0.65, -0.8, 8.8, 3.8, 7.2, 0x78716c);
      b.box(0, 4.45, -0.8, 7.2, 1.2, 5.8, 0xa8a29e);
      // Ringed medieval whitewashed curtain walls & rose garden courtyard
      b.box(0, 5.65, -0.8, 6.4, 2.4, 4.8, 0xf5efe6);
      // Tall square medieval keep with pitched red tile roof & Gothic chapel wing
      b.box(-1.6, 5.65, -1.2, 2.4, 6.0, 2.4, 0xf8fafc);
      b.box(-1.6, 11.65, -1.2, 2.8, 1.6, 2.8, 0xb91c1c);
      b.box(1.8, 5.65, -0.8, 2.8, 3.8, 3.2, 0xe7dfd1);
      b.box(1.8, 9.45, -0.8, 3.1, 1.4, 3.5, 0x991b1b);
      return true;
    }

    case 'oldrhinebridge': {
      // Historic 1901 Alte Rheinbrücke — 135-meter covered wooden timber bridge linking Vaduz to Switzerland across the Alpine Rhine!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.2 }); // Glacial Alpine Rhine
      // Green river levee banks on left (Switzerland) and right (Liechtenstein)
      b.box(-5.4, 0.5, 0, 2.2, 1.5, 11.6, 0x16a34a);
      b.box(5.4, 0.5, 0, 2.2, 1.5, 11.6, 0x16a34a);
      // Concrete & stone river bridge piers standing in the current
      for (const px of [-2.8, 0, 2.8]) {
        b.box(px, 0.5, 0, 0.9, 1.8, 2.6, 0x94a3b8);
      }
      // Iconic long covered weathered-timber wooden truss bridge span!
      b.box(0, 2.1, 0, 11.6, 0.45, 2.4, 0x78350f); // deck
      b.box(0, 2.55, -1.05, 11.0, 2.1, 0.35, 0x92400e); // covered back timber wall
      b.box(0, 2.55, 1.05, 11.0, 1.5, 0.35, 0x92400e); // front lattice rail with open viewing strip
      // Long pitched shingle roof spanning the entire river
      b.box(0, 4.55, 0, 11.4, 0.9, 2.9, 0x451a03);
      b.box(0, 5.45, 0, 11.4, 0.55, 1.6, 0x334155);
      // Mid-bridge Liechtenstein / Switzerland border marker sign!
      b.box(0, 2.6, 1.3, 1.0, 0.7, 0.15, 0xdc2626);
      return true;
    }

    case 'dreischwestern': {
      // Dramatic jagged Drei Schwestern ("Three Sisters") 2,053 m dolomite triple-peak alpine ridge & Fürstensteig trail
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Alpine mountain base massif
      b.box(0, 0.65, -0.4, 11.4, 3.0, 7.6, 0x57534e);
      // Three distinct towering craggy dolomite spires ("Three Sisters") in a row!
      b.box(-3.6, 3.65, -0.6, 3.0, 4.4, 3.6, 0x78716c);
      b.box(-3.6, 8.05, -0.6, 1.8, 2.4, 2.2, 0xe2e8f0);
      b.box(0.0, 3.65, -1.0, 3.4, 5.4, 4.0, 0x64748b); // Tallest central sister!
      b.box(0.0, 9.05, -1.0, 2.0, 2.8, 2.4, 0xf8fafc);
      b.box(3.6, 3.65, -0.4, 3.0, 4.0, 3.4, 0x78716c);
      b.box(3.6, 7.65, -0.4, 1.8, 2.2, 2.0, 0xe2e8f0);
      // Narrow carved Fürstensteig cliffside trail & summit cross
      b.box(0, 3.8, 2.2, 8.6, 0.3, 0.85, 0xd6b07c);
      b.box(0, 11.85, -1.0, 0.25, 1.3, 0.25, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      b.box(0, 12.6, -1.0, 0.9, 0.25, 0.25, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      return true;
    }

    case 'triesenbergwalser': {
      // Picturesque mountainside Walser village of Triesenberg famous for its copper onion-dome St. Josef Church & timber chalets
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Terraced alpine hillside overlooking the Rhine Valley
      b.box(0, 0.65, -1.6, 12.0, 2.2, 7.6, 0x4d7c0f);
      b.box(0, 2.85, -2.8, 11.4, 1.6, 4.8, 0x65a30d);
      // Iconic St. Josef Church with verdigris-copper Baroque onion dome!
      b.box(0, 2.85, -0.6, 3.8, 3.0, 4.4, 0xf8fafc);
      b.box(0, 5.85, -0.6, 4.1, 1.1, 4.7, 0xb91c1c);
      b.box(2.2, 2.85, -1.6, 1.6, 5.2, 1.6, 0xf5f5f4);
      b.box(2.2, 8.05, -1.6, 1.9, 1.4, 1.9, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.35 }); // copper onion dome!
      b.box(2.2, 9.45, -1.6, 0.8, 1.2, 0.8, 0x047857);
      // Traditional dark-larch Walser wooden farmhouses with flower boxes
      for (const [wx, wy, wz] of [[-4.0, 2.85, 0.4], [4.0, 0.65, 3.0], [-2.8, 0.65, 3.4]]) {
        b.box(wx, wy, wz, 2.4, 1.7, 2.0, 0x78350f);
        b.box(wx, wy + 1.7, wz, 2.8, 0.8, 2.4, 0x451a03);
        b.box(wx, wy + 0.8, wz + 1.05, 1.2, 0.35, 0.2, 0xef4444); // geranium flower boxes!
      }
      return true;
    }

    // ==========================================
    // BELARUS (7)
    // ==========================================
    case 'mircastle': {
      // UNESCO Mir Castle — unmistakable Belarusian Gothic red-brick fortress with whitewashed plaster niches & 5 fairy-tale towers!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d);
      // Mirror reflecting pond in foreground
      b.box(0, 0.65, 3.8, 12.2, 0.28, 3.2, 0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.25 });
      // Quadrangular red-brick fortress curtain walls & inner white Renaissance palace
      b.box(0, 0.65, -1.4, 7.8, 3.2, 6.4, 0xb91c1c);
      b.box(0, 1.2, -1.4, 6.2, 3.1, 4.8, 0xf8fafc); // inner palace wings
      // Four iconic square-to-octagonal corner towers with white recessed niches & steep red hipped roofs!
      for (const [tx, tz] of [[-3.8, 1.6], [3.8, 1.6], [-3.8, -4.4], [3.8, -4.4]]) {
        b.box(tx, 0.65, tz, 2.0, 4.4, 2.0, 0x991b1b);
        b.box(tx, 5.05, tz, 1.7, 2.0, 1.7, 0xb91c1c);
        b.box(tx, 5.4, tz + 0.88, 0.75, 1.1, 0.12, 0xf8fafc); // iconic white plastered gothic niche!
        b.box(tx, 7.05, tz, 2.1, 1.8, 2.1, 0x7f1d1d); // steep pyramidal roof
      }
      // Tall 5th central gatehouse bell tower!
      b.box(0, 0.65, 1.8, 2.2, 7.6, 2.2, 0x991b1b);
      b.box(0, 4.8, 2.95, 1.0, 1.4, 0.15, 0xf8fafc);
      b.box(0, 8.25, 1.8, 2.4, 2.2, 2.4, 0x7f1d1d);
      return true;
    }

    case 'nesvizhpalace': {
      // UNESCO Nesvizh Radziwill Palace — cream-and-white Baroque-Renaissance palace surrounded by water moats & onion-dome clock tower
      b.box(0, 0, 0, 13.0, 0.55, 11.8, 0x0284c7); // Sweeping castle lake & moat
      // Green earthwork bastion island
      b.box(0, 0.55, -0.4, 10.6, 1.2, 8.8, 0x4d7c0f);
      // Stone causeway bridge across the moat
      b.box(0, 0.8, 4.6, 2.0, 0.7, 2.6, 0xd6d3d1);
      // Grand U-shaped cream-and-white Radziwill Palace wings with terracotta roofs
      b.box(0, 1.75, -2.6, 8.4, 3.2, 2.6, 0xfef3c7);
      b.box(0, 4.95, -2.6, 8.8, 1.1, 3.0, 0xb91c1c);
      b.box(-3.4, 1.75, 0.2, 2.0, 2.8, 4.4, 0xfef9c3);
      b.box(3.4, 1.75, 0.2, 2.0, 2.8, 4.4, 0xfef9c3);
      b.box(-3.4, 4.55, 0.2, 2.3, 0.9, 4.6, 0xb91c1c);
      b.box(3.4, 4.55, 0.2, 2.3, 0.9, 4.6, 0xb91c1c);
      // Iconic Baroque stepped entrance gate tower with dark bronze onion cupola!
      b.box(0, 1.75, 2.4, 2.6, 5.2, 2.0, 0xfef3c7);
      b.box(0, 6.95, 2.4, 1.8, 1.6, 1.8, 0x334155);
      b.box(0, 8.55, 2.4, 0.7, 1.5, 0.7, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      return true;
    }

    case 'brestfortress': {
      // Monumental Brest Hero-Fortress — giant concrete five-pointed Star Gate portal & colossal sculpted Courage Monument
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x94a3b8);
      // Ceremonial granite approach plaza & red-brick casemate flank walls
      b.box(0, 0.65, 0, 11.6, 0.3, 10.4, 0xcbd5e1);
      // Iconic monumental concrete entrance block carved with a giant five-pointed star passageway!
      b.box(0, 0.95, 2.6, 9.2, 4.6, 2.2, 0x64748b);
      b.box(0, 1.0, 2.6, 3.2, 3.0, 2.35, 0x1e293b); // star-cut portal tunnel
      b.box(0, 3.4, 3.72, 2.0, 1.3, 0.18, 0x1e293b); // star top peak
      b.box(0, 2.5, 3.72, 4.4, 0.9, 0.18, 0x1e293b); // star side arms
      // Eternal Flame star brazier in the ceremonial square
      b.box(0, 0.95, -0.4, 1.6, 0.45, 1.6, 0x334155);
      b.box(0, 1.4, -0.4, 0.65, 0.95, 0.65, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.9 });
      // Colossal "Courage" sculpted warrior granite monolith & 100 m Bayonet Obelisk behind!
      b.box(-1.4, 0.95, -3.4, 4.4, 6.2, 2.8, 0x78716c);
      b.box(-1.4, 7.15, -3.4, 3.2, 1.4, 2.2, 0x64748b);
      b.box(3.4, 0.95, -3.4, 0.85, 10.6, 0.85, 0xe2e8f0); // soaring titanium Bayonet Obelisk!
      return true;
    }

    case 'minsklibrary': {
      // Minsk's unforgettable 74-meter 23-story futuristic rhombicuboctahedron glass Diamond National Library glowing with LEDs!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x475569);
      // Sleek granite circular podium & illuminated glass entrance plaza
      b.box(0, 0.65, 0, 10.6, 1.4, 8.8, 0x94a3b8);
      b.box(0, 2.05, 0, 6.4, 1.1, 6.4, 0x334155); // narrow pedestal neck
      // Giant faceted rhombicuboctahedron crystal diamond glass body!
      b.box(0, 3.15, 0, 6.8, 1.8, 6.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 });
      b.box(0, 4.95, 0, 8.4, 3.4, 8.4, 0x7dd3fc, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      b.box(0, 8.35, 0, 6.8, 1.8, 6.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 });
      b.box(0, 10.15, 0, 4.6, 1.0, 4.6, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      // Neon diagonal LED media-facade light bands wrapping the diamond
      b.box(0, 6.4, 4.25, 7.2, 0.55, 0.15, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      b.box(0, 5.4, 4.25, 7.2, 0.55, 0.15, 0x22c55e, { emissive: 0x16a34a, emissiveIntensity: 0.8 });
      b.box(0, 7.4, 4.25, 7.2, 0.55, 0.15, 0xf43f5e, { emissive: 0xe11d48, emissiveIntensity: 0.8 });
      return true;
    }

    case 'belovezhskayabison': {
      // UNESCO Europe's last primeval lowland forest of giant ancient oaks & majestic European Bison (Zubr)!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Sunlit forest meadow & winding timber boardwalk
      b.box(0, 0.65, 1.8, 8.8, 0.25, 5.4, 0x4d7c0f);
      // Colossal 600-year-old ancient primeval oak trees towering behind
      for (const [ox, oz, oh] of [[-4.2, -3.2, 5.2], [0.2, -3.8, 6.0], [4.4, -2.8, 5.0]]) {
        b.box(ox, 0.65, oz, 1.3, oh, 1.3, 0x5c3a21);
        b.box(ox, 0.65 + oh, oz, 4.2, 2.6, 3.8, 0x15803d);
        b.box(ox, 2.8 + oh, oz, 3.0, 1.4, 2.8, 0x22c55e);
      }
      // Iconic massive European Bison (Zubr) standing proudly in the clearing!
      b.box(-0.6, 1.7, 1.4, 3.2, 1.9, 1.6, 0x78350f); // heavy hindquarters & torso
      b.box(1.1, 2.0, 1.4, 2.1, 2.3, 1.9, 0x451a03); // shaggy humped shoulders!
      b.box(2.3, 1.8, 1.4, 1.1, 1.4, 1.3, 0x3b1706); // massive bearded bison head
      b.box(2.5, 3.2, 0.8, 0.28, 0.75, 0.28, 0xd6d3d1); // curved horn
      b.box(2.5, 3.2, 2.0, 0.28, 0.75, 0.28, 0xd6d3d1); // curved horn
      // Sturdy bison legs
      for (const [lx, lz] of [[-1.6, 0.9], [-1.6, 1.9], [1.4, 0.9], [1.4, 1.9]]) {
        b.box(lx, 0.9, lz, 0.5, 1.1, 0.5, 0x451a03);
      }
      return true;
    }

    case 'polotsksophia': {
      // Gleaming snow-white Vilna Baroque Twin-Towered St. Sophia Cathedral rising above the Western Dvina River
      b.box(0, 0, 3.6, 13.0, 0.5, 4.4, 0x0284c7); // Western Dvina River
      b.box(0, 0, -2.0, 13.0, 1.4, 7.4, 0x4d7c0f); // High grassy river bluff
      // Gleaming white Baroque nave & ornate stepped front pediment
      b.box(0, 1.4, -2.2, 7.4, 4.4, 4.8, 0xf8fafc);
      b.box(0, 5.8, -2.2, 7.6, 1.0, 5.0, 0x15803d); // emerald roof
      b.box(0, 5.8, 0.25, 3.4, 2.4, 0.6, 0xf8fafc); // ornate central Baroque gable
      // Twin soaring tiered white bell towers with gilded crosses!
      for (const sx of [-2.8, 2.8]) {
        b.box(sx, 1.4, -0.4, 2.0, 6.8, 2.0, 0xffffff);
        b.box(sx, 8.2, -0.4, 1.5, 1.8, 1.5, 0xf1f5f9);
        b.box(sx, 10.0, -0.4, 1.3, 1.4, 1.3, 0x15803d); // green Baroque cap
        b.box(sx, 11.4, -0.4, 0.28, 1.1, 0.28, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Ancient 12th-century Boris Stone boulder resting outside
      b.box(-4.6, 1.4, 0.8, 1.5, 1.1, 1.3, 0x78716c);
      return true;
    }

    case 'braslavlakes': {
      // Glacial mosaic of turquoise Braslav Lakes, pine-covered esker islands & wooden Mount Mayak observation tower
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      // Glacial green moraine hills & archipelago islets
      b.box(-3.2, 0.5, -1.8, 5.6, 2.2, 5.6, 0x4d7c0f); // Mount Mayak hill
      b.box(-3.2, 2.7, -1.8, 3.6, 1.2, 3.6, 0x65a30d);
      b.box(3.8, 0.5, 2.4, 4.4, 1.1, 3.8, 0x16a34a); // Pine island
      b.box(3.4, 0.5, -3.4, 3.8, 1.0, 3.0, 0x4d7c0f); // Second glacial islet
      // Iconic wooden Mount Mayak scenic lookout tower!
      b.box(-3.2, 3.9, -1.8, 1.4, 4.6, 1.4, 0x92400e);
      b.box(-3.2, 8.5, -1.8, 2.2, 0.5, 2.2, 0x78350f);
      b.box(-3.2, 9.0, -1.8, 2.4, 1.1, 2.4, 0x451a03);
      // Pine forests across the islands & wooden fishing skiff
      for (const [px, py, pz] of [[3.8, 1.6, 2.4], [4.8, 1.6, 1.6], [3.2, 1.5, -3.4], [-4.8, 2.7, -0.4]]) {
        b.box(px, py, pz, 0.35, 0.8, 0.35, 0x78350f);
        b.box(px, py + 0.8, pz, 1.3, 1.9, 1.3, 0x15803d);
      }
      b.box(0.2, 0.55, 2.8, 1.8, 0.35, 0.75, 0xd97706);
      return true;
    }

    // ==========================================
    // MOLDOVA (7)
    // ==========================================
    case 'orheiulvechi': {
      // Dramatic limestone canyon bend of the Răut River crowned by the golden-domed cliffside Cave Monastery bell tower!
      b.box(0, 0, 0, 13.0, 0.5, 11.8, 0x0284c7); // Horseshoe bend of the Răut River
      // Towering sheer limestone amphitheater peninsula ridge!
      b.box(0, 0.5, -0.6, 8.8, 4.4, 6.8, 0xd6cfc2);
      b.box(0, 4.9, -0.8, 7.6, 0.8, 5.8, 0x65a30d); // emerald grassy plateau top
      // Carved rock cave monastery windows & stone hermit cross cut into the cliff face
      for (const cx of [-2.2, -0.6, 1.0]) {
        b.box(cx, 2.4, 2.85, 0.75, 1.1, 0.3, 0x1c1917);
      }
      // Iconic whitewashed cave-monastery entrance bell tower with shimmering golden dome!
      b.box(-1.6, 5.7, 0.4, 2.2, 3.6, 2.2, 0xf8fafc);
      b.box(-1.6, 9.3, 0.4, 1.8, 1.4, 1.8, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(-1.6, 10.7, 0.4, 0.25, 1.1, 0.25, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // White Ascension Church further along the green canyon spine
      b.box(2.2, 5.7, -1.6, 2.8, 2.6, 3.4, 0xf8fafc);
      b.box(2.2, 8.3, -1.6, 1.5, 1.4, 1.5, 0x0ea5e9);
      return true;
    }

    case 'milestiimici': {
      // World's Largest Underground Wine Cellar (Guinness Record 2M bottles!) — stone wine-fountain entrance & oak cask tunnel
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x57534e);
      // Limestone hillside portal into the 200 km underground galleries
      b.box(0, 0.65, -2.2, 11.4, 5.6, 5.8, 0xa8a29e);
      b.box(0, 6.25, -2.2, 11.6, 0.75, 6.0, 0x4d7c0f); // rolling vineyard roof above!
      // Monumental arched stone cellar entrance tunnel glowing warmly inside
      b.box(0, 0.65, 0.6, 5.2, 4.2, 1.4, 0xe7dcc8);
      b.box(0, 0.65, 0.5, 3.4, 3.1, 1.6, 0x451a03, { emissive: 0x92400e, emissiveIntensity: 0.35 });
      // Giant oak wine barrels stacked in the cutaway gallery & front courtyard
      for (const bx of [-3.6, 3.6]) {
        b.box(bx, 0.65, 2.4, 2.2, 2.2, 2.6, 0x78350f);
        b.box(bx, 1.35, 3.72, 2.25, 0.25, 0.15, 0x1c1917); // iron hoop
        b.box(bx, 2.15, 3.72, 2.25, 0.25, 0.15, 0x1c1917);
      }
      // Iconic Mileștii Mici Barrel Wine Fountain pouring ruby & golden wine!
      b.box(0, 0.65, 3.6, 2.8, 0.7, 2.4, 0xd6cfc2);
      b.box(0, 1.35, 3.6, 2.0, 0.25, 1.6, 0x991b1b, { emissive: 0x7f1d1d, emissiveIntensity: 0.45 });
      b.box(0, 1.6, 3.2, 0.55, 1.2, 0.55, 0xb91c1c, { emissive: 0xdc2626, emissiveIntensity: 0.5 });
      return true;
    }

    case 'cricovawinecity': {
      // Cricova Underground Wine City — vaulted limestone underground avenues named Cabernet & Pinot with sparkling tasting hall!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x78716c);
      // Cutaway limestone cavern vaults showing the subterranean boulevard!
      b.box(-4.6, 0.65, -0.4, 2.6, 5.4, 9.6, 0xd6cfc2);
      b.box(4.6, 0.65, -0.4, 2.6, 5.4, 9.6, 0xd6cfc2);
      b.box(0, 5.45, -1.8, 11.8, 1.2, 6.8, 0xe7dfd1); // vaulted limestone arch ceiling
      // Subterranean paved "Cabernet Avenue" with street lamp & electric tour tram
      b.box(0, 0.65, 0, 6.6, 0.25, 10.6, 0x475569);
      b.box(0, 0.9, 2.6, 2.0, 1.4, 3.0, 0x15803d); // green tourist wine train
      b.box(0, 2.3, 2.6, 1.9, 0.3, 2.9, 0xfacc15);
      // Glowing backlit wine-bottle niche vaults & oak tasting table in rear hall
      for (const sx of [-3.1, 3.1]) {
        b.box(sx, 1.2, -1.6, 0.6, 3.2, 4.4, 0x78350f);
        b.box(sx, 2.6, -1.6, 0.65, 0.4, 4.0, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Illuminated "CRICOVA" stone arch marquee
      b.box(0, 4.5, 1.6, 5.6, 0.85, 0.4, 0x991b1b);
      b.box(0, 4.7, 1.85, 3.8, 0.35, 0.15, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'sorocafortress': {
      // Unmistakable 1543 perfectly circular limestone Soroca Fortress with 5 conical-roofed bastions overlooking the Dniester!
      b.box(0, 0, 3.8, 13.0, 0.5, 4.0, 0x0284c7); // Dniester River
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0x4d7c0f);
      // Perfectly circular tall white limestone drum rampart
      b.box(0, 0.65, -1.6, 6.6, 4.8, 6.6, 0xe7dfd1);
      b.box(0, 1.0, -1.6, 4.8, 4.6, 4.8, 0x78716c); // hollow inner circular yard
      // Five iconic projecting bastions (4 round + 1 rectangular gatehouse) topped with pointed brown shingle cones!
      const towers: [number, number, number][] = [
        [0, 2.0, 2.2],      // front square gate tower
        [-3.4, -0.4, 1.9],  // west round bastion
        [3.4, -0.4, 1.9],   // east round bastion
        [-2.3, -4.6, 1.9],  // northwest bastion
        [2.3, -4.6, 1.9],   // northeast bastion
      ];
      for (const [tx, tz, tw] of towers) {
        b.box(tx, 0.65, tz, tw, 5.6, tw, 0xf3ead8);
        b.box(tx, 6.25, tz, tw + 0.35, 1.3, tw + 0.35, 0x78350f);
        b.box(tx, 7.55, tz, tw * 0.55, 1.2, tw * 0.55, 0x451a03); // sharp shingle cone!
      }
      // Dark medieval iron gate portal
      b.box(0, 0.65, 3.15, 1.2, 2.1, 0.25, 0x1c1917);
      return true;
    }

    case 'chisinauarch': {
      // Chișinău's iconic cream-white 1840 Triumphal Arch (Holy Gates) paired with the Neoclassical Nativity Cathedral!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x16a34a); // Cathedral Park lawns
      b.box(0, 0.65, 0, 6.6, 0.25, 11.2, 0xe7e5e4); // Grand boulevard promenade
      // Iconic square 4-pillar Triumphal Arch with giant bronze clock & bell in foreground!
      b.box(-1.35, 0.9, 3.4, 1.1, 3.8, 1.1, 0xf5efe6);
      b.box(1.35, 0.9, 3.4, 1.1, 3.8, 1.1, 0xf5efe6);
      b.box(-1.35, 0.9, 1.6, 1.1, 3.8, 1.1, 0xf5efe6);
      b.box(1.35, 0.9, 1.6, 1.1, 3.8, 1.1, 0xf5efe6);
      b.box(0, 4.7, 2.5, 4.2, 1.4, 3.2, 0xf8fafc); // upper attic story
      b.box(0, 6.1, 2.5, 4.5, 0.45, 3.5, 0xd6c3a5);
      b.box(0, 5.2, 4.15, 1.0, 1.0, 0.18, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 }); // illuminated arch clock!
      // Neoclassical Nativity Cathedral & dome behind in the park
      b.box(0, 0.9, -2.8, 6.6, 3.6, 4.6, 0xfef9c3);
      b.box(0, 4.5, -2.8, 3.6, 1.8, 3.6, 0xe7e5e4);
      b.box(0, 6.3, -2.8, 3.2, 1.6, 3.2, 0x334155); // charcoal zinc dome
      b.box(0, 7.9, -2.8, 0.3, 1.1, 0.3, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'caprianamonastery': {
      // Historic 1429 Căpriana Monastery cradled in the Codri forest with glistening white walls, emerald domes & mirror lake
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534); // Dense Codri beech woods
      // Mirror monastic pond in front
      b.box(0, 0.65, 3.8, 11.6, 0.25, 3.0, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.2 });
      // Whitewashed monastery compound courtyard
      b.box(0, 0.65, -1.2, 9.2, 0.5, 6.2, 0xe7e5e4);
      // Iconic Assumption of the Virgin Church (1545) with shining golden-capped green cupola!
      b.box(-1.6, 1.15, -1.4, 3.8, 3.4, 4.2, 0xf8fafc);
      b.box(-1.6, 4.55, -1.4, 4.0, 0.85, 4.4, 0x15803d);
      b.box(-1.6, 5.4, -1.4, 2.0, 1.8, 2.0, 0xf8fafc);
      b.box(-1.6, 7.2, -1.4, 1.8, 1.3, 1.8, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      // Grand St. Nicholas Winter Church beside it
      b.box(2.4, 1.15, -1.8, 3.4, 3.0, 3.6, 0xfef3c7);
      b.box(2.4, 4.15, -1.8, 2.2, 1.6, 2.2, 0x047857);
      // Lush Codri oak & beech canopy behind
      for (const [tx, tz] of [[-5.0, -3.4], [-2.2, -4.4], [2.4, -4.4], [5.0, -3.0]]) {
        b.box(tx, 0.65, tz, 0.5, 1.4, 0.5, 0x78350f);
        b.box(tx, 2.05, tz, 2.2, 2.2, 2.0, 0x15803d);
      }
      return true;
    }

    case 'saharnagorge': {
      // Dramatic emerald Saharna Gorge with the cascading Groapa Țiganului waterfall, rock-carved hermitage & hilltop golden footprint chapel!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x166534);
      // Towering forested limestone canyon walls framing the gorge
      b.box(-4.2, 0.65, -1.8, 4.2, 6.2, 7.6, 0x9ca3af);
      b.box(-4.2, 6.85, -1.8, 4.4, 0.8, 7.8, 0x15803d);
      b.box(4.2, 0.65, -1.8, 4.2, 5.6, 7.6, 0xa8a29e);
      b.box(4.2, 6.25, -1.8, 4.4, 0.8, 7.8, 0x16a34a);
      b.box(0, 0.65, -4.2, 4.6, 5.0, 2.8, 0x78716c); // headwall cliff
      // Sparkling Saharna Waterfall plunging into an emerald amphitheater plunge pool!
      b.box(0, 0.9, -2.7, 1.8, 4.7, 0.55, 0xe0f2fe, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      b.box(0, 0.65, 0.8, 5.2, 0.35, 5.8, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      b.box(0, 0.95, -2.0, 2.6, 0.3, 1.2, 0xf0f9ff); // frothy white splash
      // Iconic Grimidon Rock hilltop sanctuary chapel perched high on the left cliff!
      b.box(-4.0, 7.65, -1.2, 2.0, 1.8, 2.0, 0xf8fafc);
      b.box(-4.0, 9.45, -1.2, 1.3, 1.0, 1.3, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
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
