import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for the 48 real-world Asia & Middle East + UAE hotspots!
export function buildExpandAsiaMeVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // INDONESIA
    case 'ubudterraces': {
      // Sculpted emerald Balinese Subak rice terrace amphitheater + jungle swing!
      for (let i = 0; i < 5; i++) {
        b.box(0, i * 1.15, 2.8 - i * 1.45, 12.0 - i * 0.6, 1.15, 3.2, i % 2 === 0 ? 0x15803d : 0x22c55e);
        b.box(0, i * 1.15 + 1.05, 2.8 - i * 1.45, 11.4 - i * 0.6, 0.2, 2.4, 0x4ade80);
      }
      // Tall coconut palms & Bali Jungle Swing!
      for (const px of [-3.6, 3.6]) {
        b.box(px, 4.6, -2.6, 0.45, 4.2, 0.45, 0x78350f);
        b.box(px, 8.8, -2.6, 2.8, 0.85, 2.6, 0x16a34a);
      }
      b.box(2.2, 5.8, -1.0, 2.8, 0.25, 0.25, 0x78350f); // swing crossbar
      b.box(2.2, 4.2, -1.0, 1.1, 0.2, 0.6, 0xef4444); // Bali swing seat!
      return true;
    }

    case 'kelingking': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x0284c7); // Deep Indian Ocean surf
      b.box(2.6, 0.55, 2.4, 5.6, 0.2, 5.2, 0x22d3ee, { opacity: 0.72 }); // turquoise cove
      b.box(1.8, 0.55, 0.8, 3.6, 0.45, 2.2, 0xf8fafc); // hidden white sand beach!
      // Iconic T-Rex shaped green-topped 200 m limestone headland curving into the bay!
      b.box(-3.6, 0.55, -2.6, 5.2, 5.8, 5.4, 0xe7dfd1); // T-Rex neck/cliff
      b.box(-1.0, 0.55, 0.4, 3.8, 5.0, 4.4, 0xd6cfc2); // T-Rex head!
      b.box(-0.6, 0.55, 3.4, 2.6, 2.8, 2.4, 0xe7dfd1); // T-Rex snout jaw!
      b.box(-3.6, 6.35, -2.6, 5.0, 1.0, 5.2, 0x15803d); // emerald cliff cap
      b.box(-1.0, 5.55, 0.4, 3.6, 0.9, 4.2, 0x16a34a);
      return true;
    }

    case 'uluwatu': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.4, 0x0369a1); // Roaring Indian Ocean surf
      // Sheer 70 m Bukit Peninsula limestone sea cliff!
      b.box(0, 0.55, -2.2, 12.2, 5.2, 5.6, 0xd6cfc2);
      b.box(0, 5.75, -2.2, 11.8, 0.65, 5.2, 0x15803d);
      // 11th-century black-thatched multi-tiered Balinese Meru shrine!
      b.box(-2.8, 6.4, -2.0, 2.4, 1.4, 2.4, 0xa8a29e);
      for (let i = 0; i < 3; i++) {
        b.box(-2.8, 7.8 + i * 1.1, -2.0, 2.8 - i * 0.5, 0.95, 2.8 - i * 0.5, 0x1e293b);
      }
      // Sunset Kecak amphitheater & glowing central fire torch!
      b.box(2.6, 6.4, -1.8, 4.4, 0.6, 3.8, 0x78716c);
      b.box(2.6, 7.0, -1.8, 1.1, 1.6, 1.1, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.1 });
      return true;
    }

    // VIETNAM
    case 'hanoitrain': {
      b.box(0, 0, 0, 12.4, 0.7, 11.6, 0x475569); // Track gravel bed
      b.box(0, 0.7, 0, 2.6, 0.18, 11.4, 0x94a3b8); // steel railway rails
      // Narrow mustard-yellow colonial shophouses squeezing both sides!
      b.box(-4.2, 0.7, 0, 3.8, 5.4, 10.6, 0xfacc15);
      b.box(4.2, 0.7, 0, 3.8, 5.2, 10.6, 0xf59e0b);
      b.box(-4.2, 6.1, 0, 4.0, 1.0, 10.8, 0xb91c1c);
      b.box(4.2, 6.1, 0, 4.0, 1.0, 10.8, 0x991b1b);
      // Glowing red lanterns strung across the narrow alley!
      for (const lz of [-3.0, 0, 3.0]) {
        b.box(0, 5.6, lz, 0.75, 0.75, 0.75, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 1.0 });
      }
      // Full-sized Reunification Express train squeezing straight down the middle!
      b.box(0, 0.9, 1.2, 2.5, 2.8, 7.6, 0x1d4ed8);
      b.box(0, 1.7, 5.05, 1.8, 0.9, 0.14, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.0 }); // train headlight!
      return true;
    }

    case 'ninhbinh': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0d9488); // Tràng An emerald river
      b.box(3.4, 0.55, 2.2, 5.2, 0.45, 5.6, 0x65a30d); // golden-green rice paddies
      // Towering limestone karst arch cave spanning the river!
      b.box(-4.2, 0.55, -2.0, 3.4, 7.4, 5.2, 0x475569);
      b.box(1.4, 0.55, -2.0, 3.2, 6.4, 4.8, 0x57534e);
      b.box(-1.4, 4.8, -2.0, 6.6, 2.8, 4.8, 0x15803d); // emerald karst cave roof!
      // Sculpted Hang Múa Stone Dragon winding atop the jagged peak!
      b.box(-3.4, 7.95, -2.0, 4.4, 0.85, 0.9, 0xd6cfc2);
      // Wooden Vietnamese sampan gliding straight into the cave tunnel!
      b.box(-1.4, 0.55, 2.4, 1.1, 0.45, 3.4, 0x92400e);
      return true;
    }

    case 'phuquoccable': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x06b6d4); // Gulf of Thailand emerald-blue sea!
      // Tiny lush emerald coral islands below
      b.box(-4.2, 0.55, 1.4, 3.8, 1.4, 3.8, 0x15803d);
      b.box(4.2, 0.55, -1.6, 3.8, 1.4, 3.8, 0x16a34a);
      // Towering 164 m concrete sea-cable pylons!
      b.box(-4.0, 1.95, 1.4, 1.2, 7.6, 1.2, 0xe2e8f0);
      b.box(4.0, 1.95, -1.6, 1.2, 7.6, 1.2, 0xe2e8f0);
      b.box(0, 9.2, 0, 8.8, 0.16, 0.16, 0x1e293b); // record-breaking sea cable!
      // Bright yellow & red panoramic sea gondola soaring over the water!
      b.box(0, 7.2, 0, 2.0, 1.6, 1.4, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.4 });
      b.box(0, 7.6, 0.72, 1.4, 0.7, 0.12, 0xbae6fd);
      return true;
    }

    // SAUDI ARABIA
    case 'makkahclock': {
      b.box(0, 0, 0, 11.4, 0.75, 11.4, 0xe7dfd1);
      const stone = 0xf5f0e4;
      // Monumental Abraj Al-Bait podium & flanking wings
      b.box(0, 0.75, 0, 8.6, 3.4, 5.4, 0xd6cfc2);
      // Towering 601 m central Royal Clock Tower shaft!
      b.box(0, 4.15, 0, 3.8, 5.2, 3.8, stone);
      // Colossal glowing 43 m emerald-and-gold clock dials on all 4 faces!
      b.box(0, 6.6, 1.95, 2.4, 2.4, 0.16, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.9 });
      b.box(0, 6.6, -1.95, 2.4, 2.4, 0.16, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.9 });
      b.box(0, 7.2, 2.05, 1.2, 1.2, 0.12, 0xfef08a);
      // Gilded crown & 23 m shimmering golden crescent finial!
      b.box(0, 9.35, 0, 2.4, 1.8, 2.4, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 11.15, 0, 0.85, 2.2, 0.85, 0xfde047, { emissive: 0xfacc15, emissiveIntensity: 0.85 });
      return true;
    }

    case 'redseaorbs': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x06b6d4); // Pristine Red Sea coral lagoon!
      b.box(0, 0.55, 0, 10.8, 0.16, 9.8, 0x22d3ee, { opacity: 0.75 });
      // Curving white overwater boardwalk & futuristic mirrored silver orb villas!
      b.box(0, 1.0, 0, 10.6, 0.25, 1.2, 0xe2e8f0);
      for (const [ox, oz] of [[-3.4, -2.0], [0, 2.2], [3.6, -1.8]]) {
        b.box(ox, 0.55, oz, 1.0, 1.4, 1.0, 0x94a3b8); // slender pier pedestal
        b.box(ox, 1.8, oz, 3.0, 1.8, 2.4, 0xf8fafc, { emissive: 0xbae6fd, emissiveIntensity: 0.4 }); // mirrored steel pod!
        b.box(ox, 2.2, oz, 3.4, 1.0, 2.0, 0xe2e8f0);
      }
      return true;
    }

    // JORDAN
    case 'petramonastery': {
      b.box(0, 0, 0, 12.8, 0.8, 11.4, 0xd4a96a); // Mountaintop plateau
      const rose = 0xc87d55;
      const warm = 0xdf9b72;
      // Colossal 48 m Nabataean cliff & Ad-Deir Monastery carved directly into the mountain!
      b.box(0, 0.8, -2.6, 12.0, 9.4, 4.4, 0xa86442);
      b.box(0, 0.8, -0.2, 9.6, 7.6, 1.6, rose);
      // Giant Nabataean columns & monumental doorway
      for (const cx of [-3.6, -1.8, 1.8, 3.6]) {
        b.box(cx, 0.8, 0.65, 0.75, 4.4, 0.75, warm);
      }
      b.box(0, 0.8, 0.5, 1.8, 3.4, 0.5, 0x291810); // soaring dark temple portal
      // Signature split broken pediment & 9 m giant central summit urn!
      b.box(-2.8, 5.2, 0.65, 3.2, 2.8, 0.9, warm);
      b.box(2.8, 5.2, 0.65, 3.2, 2.8, 0.9, warm);
      b.box(0, 5.2, 0.65, 2.2, 3.6, 1.6, 0xe8a87c); // central tholos & giant urn!
      return true;
    }

    case 'aqabareef': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.2, 0x06b6d4); // Red Sea coral bay
      b.box(0, 0, -2.4, 12.8, 0.9, 5.4, 0xe8c78b); // Aqaba beach
      // 16th-century sandstone Aqaba Fort & towering 130 m Arab Revolt Flagpole!
      b.box(-2.4, 0.9, -2.6, 5.6, 3.4, 4.0, 0xd4a96a);
      b.box(3.6, 0.9, -2.6, 0.35, 9.4, 0.35, 0xe2e8f0); // 130 m flagpole!
      b.box(4.7, 9.0, -2.6, 2.0, 1.2, 0.16, 0xdc2626);
      // Vibrant Red Sea coral reef clusters & glass-bottom reef boat!
      for (const [cx, cz, col] of [[-3.2, 3.0, 0xf43f5e], [0.8, 3.6, 0xa855f7], [3.4, 2.2, 0xf59e0b]]) {
        b.box(cx, 0.55, cz, 1.5, 0.65, 1.5, col);
      }
      b.box(-0.4, 0.65, 2.0, 3.4, 0.65, 1.4, 0xf8fafc);
      return true;
    }

    // CAMBODIA
    case 'tonlesap': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0e7490); // Giant Tonlé Sap Lake
      // Flooded emerald mangrove treetops peeking out of the water
      for (const [tx, tz] of [[-4.4, -3.4], [4.4, -3.2]]) {
        b.box(tx, 0.55, tz, 3.2, 2.4, 3.0, 0x15803d);
      }
      // Iconic 10 m bamboo-stilted colorful wooden Kampong Phluk houses!
      for (const [hx, col] of [[-2.0, 0x38bdf8], [2.0, 0xfacc15]]) {
        b.box(hx - 1.1, 0.55, -0.4, 0.3, 3.4, 0.3, 0x78350f);
        b.box(hx + 1.1, 0.55, -0.4, 0.3, 3.4, 0.3, 0x78350f);
        b.box(hx, 3.95, -0.4, 3.2, 2.2, 3.0, col);
        b.box(hx, 6.15, -0.4, 3.6, 1.0, 3.4, 0xb91c1c);
      }
      // Cambodian longtail market skiff gliding between stilts!
      b.box(0, 0.55, 3.2, 4.4, 0.55, 1.1, 0x92400e);
      return true;
    }

    case 'kampot': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.2, 0x0ea5e9); // Praek Tuek Chhu River
      b.box(0, 0, -2.0, 12.8, 0.9, 5.8, 0x15803d); // Kampot riverside & pepper hills
      // Mustard-yellow French colonial shophouses on left
      b.box(-3.0, 0.9, -2.4, 5.2, 3.6, 3.4, 0xfacc15);
      b.box(-3.0, 4.5, -2.4, 5.4, 1.0, 3.6, 0xc2410c);
      // Kampot's playful giant golden-green Durian Roundabout monument on right!
      b.box(3.2, 0.9, -1.2, 3.2, 1.2, 3.2, 0xe2e8f0); // roundabout plinth
      b.box(3.2, 2.1, -1.2, 2.8, 3.4, 2.8, 0x84cc16); // giant spiky durian!
      b.box(3.2, 5.5, -1.2, 1.6, 1.0, 1.6, 0x65a30d);
      return true;
    }

    // SINGAPORE
    case 'sentosa': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x06b6d4); // Palawan turquoise cove
      b.box(-3.6, 0.55, 1.6, 4.4, 0.9, 5.2, 0xfef9c3); // Palawan sandy shore
      b.box(3.6, 0.55, 1.6, 4.4, 1.0, 4.8, 0x16a34a); // Southernmost Point Islet
      // Swinging timber suspension bridge & twin wooden lookout towers!
      b.box(0, 1.5, 1.6, 4.2, 0.3, 1.2, 0x92400e);
      b.box(3.0, 1.55, 1.6, 1.6, 3.6, 1.6, 0x78350f);
      b.box(3.0, 5.15, 1.6, 2.2, 0.85, 2.2, 0xb45309);
      // Mount Faber Sky Cable Car gliding high overhead!
      b.box(0, 8.8, -2.2, 11.4, 0.16, 0.16, 0x1e293b);
      b.box(-1.0, 7.2, -2.2, 1.8, 1.4, 1.2, 0xef4444);
      b.box(2.6, 7.2, -2.2, 1.8, 1.4, 1.2, 0x3b82f6);
      return true;
    }

    case 'buddhatoothsg': {
      b.box(0, 0, 0, 12.4, 0.7, 11.6, 0x475569); // Chinatown South Bridge plaza
      const crimson = 0xb91c1c;
      const gold = 0xfacc15;
      // Regal 5-story Tang-Dynasty vermilion & gold Buddha Tooth Relic Temple!
      b.box(0, 0.7, -1.0, 8.6, 3.0, 6.2, crimson);
      b.box(0, 3.7, -1.0, 9.4, 0.65, 6.8, 0x1e293b); // sweeping Tang eaves
      b.box(0, 4.35, -1.0, 6.8, 2.6, 4.8, 0xdc2626);
      b.box(0, 6.95, -1.0, 7.6, 0.75, 5.4, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 7.7, -1.0, 3.6, 1.6, 2.8, crimson);
      // Glowing Chinatown red festival lanterns out front!
      for (const lx of [-3.2, 0, 3.2]) {
        b.box(lx, 3.2, 3.8, 0.75, 0.85, 0.75, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 1.0 });
      }
      return true;
    }

    case 'sgflyerhelix': {
      b.box(0, 0, 0, 12.8, 0.55, 11.8, 0x0284c7); // Marina Bay
      // Giant 165 m illuminated Singapore Flyer observation wheel on back-left!
      b.box(-2.2, 0.55, -2.4, 4.2, 1.6, 2.8, 0x334155);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        b.box(-2.2 + Math.cos(a) * 3.6, 6.2 + Math.sin(a) * 3.6, -2.4, 0.9, 0.9, 1.1, 0x38bdf8, {
          emissive: 0x0ea5e9,
          emissiveIntensity: 0.85,
        });
      }
      b.box(-2.2, 2.15, -2.4, 0.55, 4.2, 0.55, 0xe2e8f0); // central hub pylon
      // Luminous neon-violet DNA Double-Helix pedestrian bridge crossing front!
      b.box(0.8, 1.6, 2.6, 9.8, 0.45, 2.0, 0xe2e8f0);
      for (let i = 0; i < 6; i++) {
        b.box(-3.2 + i * 1.6, 2.4 + (i % 2) * 0.9, 2.6, 0.6, 1.8, 2.4, 0xa855f7, {
          emissive: 0x9333ea,
          emissiveIntensity: 0.9,
        });
      }
      return true;
    }

    // MALAYSIA
    case 'malaccared': {
      b.box(0, 0, 3.2, 12.8, 0.55, 4.4, 0x0e7490); // Melaka River
      b.box(0, 0, -1.8, 12.8, 0.85, 6.0, 0x94a3b8); // Dutch Red Square
      const red = 0xb91c1c;
      // Iconic 1650 terracotta-red Stadthuys & Christ Church + Clocktower!
      b.box(-1.6, 0.85, -2.2, 7.2, 3.6, 3.8, red);
      b.box(-1.6, 4.45, -2.2, 7.6, 1.2, 4.0, 0x7f1d1d);
      b.box(-1.6, 2.2, -0.25, 1.2, 2.0, 0.14, 0xf8fafc); // white Dutch cross trim
      b.box(3.8, 0.85, -1.6, 2.0, 6.4, 2.0, 0xdc2626); // Tan Beng Swee Clocktower!
      b.box(3.8, 5.8, -0.55, 1.0, 1.0, 0.14, 0xf8fafc);
      return true;
    }

    case 'cameronhighlands': {
      // Rolling manicured emerald waves of Cameron Highlands Boh Tea plantation!
      b.box(0, 0, 0, 12.8, 1.2, 11.8, 0x15803d);
      b.box(-2.4, 1.2, -1.4, 7.6, 1.8, 7.4, 0x22c55e);
      b.box(2.8, 1.2, 1.8, 6.4, 1.4, 6.2, 0x16a34a);
      b.box(-2.6, 3.0, -2.8, 6.4, 2.4, 4.6, 0x4ade80);
      // Dramatic cantilevered Sungai Palas glass-walled tea café hovering over the hills!
      b.box(-1.0, 5.4, -2.0, 5.8, 2.2, 3.0, 0xbae6fd, { opacity: 0.75 });
      b.box(-1.0, 7.6, -2.0, 6.2, 0.55, 3.4, 0x1e293b);
      return true;
    }

    // PHILIPPINES
    case 'siargaocloud9': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x06b6d4); // Turquoise Cloud 9 reef break
      b.box(-4.2, 0.55, -2.6, 4.6, 0.9, 5.6, 0xfef9c3); // palm shore
      b.box(-4.4, 1.45, -3.0, 0.45, 3.8, 0.45, 0x78350f);
      b.box(-4.4, 5.25, -3.0, 2.8, 0.8, 2.6, 0x16a34a);
      // Iconic rustic wooden Cloud 9 reef boardwalk & 3-story thatched Surf Tower!
      b.box(-0.2, 1.15, 0.2, 7.4, 0.28, 1.4, 0x92400e);
      b.box(3.8, 0.55, 0.2, 2.8, 4.8, 2.8, 0x78350f);
      b.box(3.8, 5.35, 0.2, 3.4, 1.5, 3.4, 0xa16207); // thatched roof
      // Curling turquoise Pacific surf barrel wave!
      b.box(1.4, 0.55, 3.8, 6.4, 1.8, 1.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.5 });
      b.box(1.4, 2.35, 3.4, 6.4, 0.45, 1.2, 0xf0f9ff);
      return true;
    }

    case 'kawasanfalls': {
      // Surreal Gatorade-blue mineral lagoon of Cebu's Kawasan Falls!
      b.box(0, 0, 2.2, 12.8, 0.55, 6.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.65 });
      b.box(0, 0.55, -3.0, 12.2, 7.4, 4.4, 0x15803d); // mossy canyon jungle cliff
      b.box(-4.4, 0.55, 0.0, 3.4, 5.0, 3.8, 0x166534);
      b.box(4.4, 0.55, 0.0, 3.4, 5.0, 3.8, 0x166534);
      // Roaring 40 m multi-stream waterfall plunging into the glowing pool!
      b.box(0, 0.55, -0.7, 2.8, 7.4, 0.6, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.75 });
      // Rustic bamboo raft floating toward the cascade!
      b.box(1.4, 0.55, 3.0, 2.4, 0.35, 3.2, 0xd97706);
      return true;
    }

    // SRI LANKA
    case 'yalaleopard': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0x65a30d); // Yala scrub forest
      // Warm sunlit granite boulder outcrop with lounging Sri Lankan Leopard!
      b.box(-2.2, 0.8, -1.6, 5.8, 3.2, 4.8, 0x78716c);
      b.box(-2.2, 4.0, -1.6, 3.6, 1.6, 3.2, 0xa8a29e);
      b.box(-2.2, 5.6, -1.6, 2.4, 1.1, 1.1, 0xf59e0b); // golden spotted leopard!
      b.box(-0.8, 6.2, -1.6, 0.85, 0.8, 0.8, 0xfacc15);
      // Open-top green safari 4x4 jeep on dirt track
      b.box(3.0, 0.8, 2.6, 3.8, 1.5, 2.0, 0x15803d);
      b.box(3.0, 2.3, 2.6, 3.6, 0.25, 1.8, 0xd4a96a); // canvas canopy
      return true;
    }

    case 'anuradhapura': {
      b.box(0, 0, 0, 12.6, 0.8, 12.6, 0xd6cfc2); // Sacred stone terrace
      // Iconic Elephant Wall (344 sculpted stone elephants) ringing the terrace!
      b.box(0, 0.8, 0, 10.6, 1.1, 10.6, 0xe7dfd1);
      // Colossal 103 m gleaming snow-white 140 BCE Ruwanwelisaya Bubble Stupa!
      const white = 0xf8fafc;
      b.box(0, 1.9, 0, 8.2, 2.8, 8.2, white);
      b.box(0, 4.7, 0, 6.4, 2.4, 6.4, white);
      b.box(0, 7.1, 0, 4.2, 1.5, 4.2, 0xf1f5f9);
      b.box(0, 8.6, 0, 1.8, 1.4, 1.8, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.65 }); // gilded spire
      b.box(0, 10.0, 0, 0.65, 2.0, 0.65, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.9 });
      return true;
    }

    // NEPAL
    case 'chitwanrhino': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.4, 0x0ea5e9); // Misty Rapti River
      b.box(0, 0, -2.2, 12.8, 0.9, 5.6, 0x15803d); // Tall Chitwan elephant grass
      // Armored Greater One-Horned Rhinoceros grazing along the riverbank!
      b.box(-1.6, 0.9, -1.4, 4.0, 2.2, 2.0, 0x64748b);
      b.box(0.8, 1.4, -1.4, 1.4, 1.4, 1.3, 0x475569);
      b.box(1.5, 2.4, -1.4, 0.4, 1.0, 0.35, 0xd6cfc2); // iconic single rhino horn!
      // Traditional Rapti River wooden dugout canoe
      b.box(2.0, 0.55, 2.8, 4.6, 0.5, 1.1, 0x78350f);
      return true;
    }

    case 'swayambhunath': {
      b.box(0, 0, 0, 12.6, 1.4, 11.6, 0x15803d); // Wooded hilltop
      // Steep 365-step stairway climbing front
      for (let i = 0; i < 4; i++) {
        b.box(0, 1.4 + i * 0.45, 4.2 - i * 0.9, 2.4, 0.45, 1.0, 0x94a3b8);
      }
      // Hilltop white dome, golden Buddha eyes & twin white Shikhara Pratappur towers!
      b.box(0, 3.2, -1.2, 5.2, 2.8, 5.2, 0xf8fafc);
      b.box(0, 6.0, -1.2, 2.2, 1.6, 2.2, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 7.6, -1.2, 1.1, 2.4, 1.1, 0xfde047);
      for (const tx of [-4.0, 4.0]) {
        b.box(tx, 3.2, -1.2, 1.8, 4.4, 1.8, 0xf8fafc);
        b.box(tx, 7.6, -1.2, 1.1, 1.6, 1.1, 0xfacc15);
      }
      return true;
    }

    // MALDIVES
    case 'ithaa': {
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0xfef9c3); // White seabed coral sand!
      // Glowing translucent underwater blue-water volume & curved 180° acrylic dining tunnel!
      b.box(0, 0.75, 0, 5.2, 3.2, 8.6, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.65 });
      // Warm candlelit dining tables inside the submerged glass vault!
      for (const tz of [-2.2, 0.8, 3.2]) {
        b.box(0, 0.75, tz, 2.2, 0.9, 1.4, 0xf8fafc);
        b.box(0, 1.65, tz, 0.4, 0.45, 0.4, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      }
      // Vibrant coral gardens & gliding reef manta overhead!
      for (const [cx, cz, col] of [[-4.4, 2.0, 0xf43f5e], [4.4, -1.6, 0xa855f7], [4.2, 2.8, 0xf97316]]) {
        b.box(cx, 0.75, cz, 1.8, 1.4, 1.8, col);
      }
      b.box(0, 5.6, -0.6, 3.6, 0.3, 1.8, 0x1e293b); // swimming reef ray above!
      return true;
    }

    case 'maafushi': {
      b.box(0, 0, 2.2, 12.8, 0.55, 7.0, 0x22d3ee); // Glowing cyan shallows
      b.box(0, 0, -2.6, 12.8, 0.85, 5.2, 0xf8fafc); // Maafushi coral beach
      // Cheerful pastel Maldivian guesthouse facades
      for (const [hx, col] of [[-3.4, 0xfb7185], [0, 0x38bdf8], [3.4, 0xfacc15]]) {
        b.box(hx, 0.85, -3.2, 3.0, 2.8, 2.8, col);
        b.box(hx, 3.65, -3.2, 3.2, 0.7, 3.0, 0xf8fafc);
      }
      // Iconic wooden overwater hammock swing standing right in turquoise surf!
      b.box(2.0, 0.55, 2.6, 0.3, 3.4, 0.3, 0x78350f);
      b.box(4.2, 0.55, 2.6, 0.3, 3.4, 0.3, 0x78350f);
      b.box(3.1, 3.8, 2.6, 2.6, 0.25, 0.25, 0x78350f);
      b.box(3.1, 1.8, 2.6, 1.4, 0.2, 0.7, 0xf8fafc);
      return true;
    }

    case 'adduatoll': {
      b.box(0, 0, 0, 13.0, 0.55, 12.0, 0x06b6d4); // Southern Hemisphere coral lagoon
      // Two lush palm atoll islands linked by the 18 km cycling ocean causeway!
      b.box(-4.4, 0.55, 0, 3.6, 1.0, 7.2, 0x16a34a);
      b.box(4.4, 0.55, 0, 3.6, 1.0, 7.2, 0x15803d);
      b.box(0, 0.9, 0, 6.2, 0.45, 2.2, 0xe2e8f0); // turquoise cycling Link Road!
      // Glowing 0° Equator Archway over the causeway!
      b.box(0, 1.35, 0, 0.8, 3.4, 2.6, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.7 });
      return true;
    }

    // TAIWAN
    case 'shifenlanterns': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0x475569); // Pingxi railway tracks
      b.box(-4.2, 0.7, 0, 3.4, 3.4, 9.6, 0x78350f); // Shifen wooden market stalls
      b.box(4.2, 0.7, 0, 3.4, 3.4, 9.6, 0x92400e);
      // Yellow Pingxi mountain train rolling gently down Old Street!
      b.box(0, 0.8, -1.8, 2.4, 2.4, 6.2, 0xfacc15);
      // Glowing floating wish Sky Lanterns rising into misty twilight!
      for (const [lx, ly, lz, col] of [[-1.6, 6.4, 1.6, 0xef4444], [1.6, 7.8, -0.6, 0xf97316], [0, 9.0, 2.4, 0xf472b6], [2.4, 5.4, 3.0, 0xfacc15]]) {
        b.box(lx, ly, lz, 1.3, 1.7, 1.3, col, { emissive: col, emissiveIntensity: 0.95 });
      }
      return true;
    }

    case 'alishantrain': {
      b.box(0, 0, 0, 12.8, 0.8, 11.6, 0x14532d); // Alishan misty mountain slope
      // Drifting golden-white Sea of Clouds pillow layer!
      b.box(0, 1.4, 3.2, 12.2, 1.0, 4.4, 0xf8fafc, { opacity: 0.82 });
      // Wooden heritage trestle bridge & scarlet Alishan Forest Train!
      b.box(0, 3.4, 0, 11.6, 0.55, 2.2, 0x78350f);
      b.box(0, 3.95, 0, 6.8, 1.8, 1.6, 0xdc2626); // iconic scarlet locomotive!
      // Towering 2,000-year-old Sacred Cypresses & pink springtime cherry blossoms!
      b.box(-4.0, 0.8, -3.2, 1.4, 7.8, 1.4, 0x78350f);
      b.box(-4.0, 8.6, -3.2, 3.6, 2.0, 3.6, 0x15803d);
      b.box(3.4, 0.8, -3.0, 0.8, 4.4, 0.8, 0x78350f);
      b.box(3.4, 5.2, -3.0, 3.4, 2.4, 3.4, 0xf472b6); // pink Alishan sakura!
      return true;
    }

    // OMAN
    case 'mutrahcorniche': {
      b.box(0, 0, 2.6, 12.8, 0.55, 5.8, 0x0284c7); // Gulf of Oman crescent bay
      // Jagged dark coastal peaks & 1580s golden-stone Mutrah Hilltop Fort!
      b.box(-2.4, 0.55, -2.6, 7.2, 4.6, 4.4, 0x57534e);
      b.box(-2.4, 5.15, -2.6, 4.8, 2.6, 3.2, 0xe8c78b); // Mutrah Fort watchtowers!
      // Whitewashed Corniche seafront & blue-domed Mutrah Mosque on right
      b.box(2.8, 0.55, -1.8, 4.8, 3.0, 3.6, 0xf8fafc);
      b.box(2.8, 3.55, -1.8, 2.2, 1.8, 2.2, 0x0ea5e9);
      b.box(1.4, 0.55, 3.0, 3.6, 0.65, 1.3, 0x78350f); // traditional dhow
      return true;
    }

    case 'jebelakhdar': {
      b.box(0, 0, 0, 12.8, 0.8, 11.6, 0xb45309); // Deep Hajar canyon floor
      // Layered limestone cliffs climbing 2,000 m with pink Damask Rose terraces!
      for (let i = 0; i < 4; i++) {
        b.box(0, 0.8 + i * 1.5, -1.0 - i * 1.15, 11.6, 1.5, 3.2, i % 2 === 0 ? 0xd4b483 : 0xc2935b);
        b.box(0, 2.3 + i * 1.5, -0.2 - i * 1.15, 9.6, 0.45, 1.2, i % 2 === 0 ? 0x16a34a : 0xec4899); // green & rose blooms!
      }
      b.box(-3.2, 6.8, -4.0, 3.2, 1.8, 2.4, 0xf5f0e4); // stone mountain village house
      return true;
    }

    case 'salalahwadi': {
      // Misty emerald monsoon Wadi Darbat paradise!
      b.box(0, 0, 2.2, 12.8, 0.55, 6.6, 0x10b981); // Emerald monsoon lagoon
      b.box(0, 0.55, -2.8, 12.2, 6.4, 4.6, 0x15803d); // lush green Khareef mountains!
      // Foaming travertine Wadi Darbat waterfalls!
      for (const wx of [-2.4, 0.8, 3.4]) {
        b.box(wx, 0.55, -0.4, 1.6, 6.2, 0.55, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.7 });
      }
      // Wandering Omani camel grazing beside emerald pool
      b.box(3.4, 0.55, 3.2, 1.8, 1.4, 0.85, 0xd4a359);
      b.box(4.2, 1.8, 3.2, 0.55, 0.9, 0.55, 0xc2935b);
      return true;
    }

    // QATAR
    case 'souqwaqif': {
      b.box(0, 0, 0, 12.6, 0.7, 11.6, 0xd6cfc2); // Bustling Souq plaza
      const mud = 0xe8c78b;
      // Traditional mud-plaster Qatari wind-tower arcades!
      b.box(-2.4, 0.7, -2.0, 7.2, 3.8, 4.4, mud);
      b.box(-2.4, 1.4, 0.25, 5.4, 1.4, 0.16, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 }); // warm lantern glow
      // Iconic shiny Golden Giant Thumb (Le Pouce) monument on right!
      b.box(3.4, 0.7, 1.8, 2.4, 1.0, 2.4, 0x475569);
      b.box(3.4, 1.7, 1.8, 1.6, 5.2, 1.6, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.65 });
      b.box(3.4, 6.9, 1.8, 1.4, 1.0, 1.4, 0xfde047);
      return true;
    }

    case 'pearlqatar': {
      b.box(0, 0, 2.0, 12.8, 0.55, 7.4, 0x06b6d4); // Turquoise Venetian-style canal
      b.box(0, 0, -2.8, 12.8, 0.85, 4.6, 0xe2e8f0);
      // Candy-pastel Venetian townhouses of Qanat Quartier!
      const pastels = [0xfb7185, 0xfef08a, 0xc084fc, 0x38bdf8];
      pastels.forEach((col, i) => {
        b.box(-4.2 + i * 2.8, 0.85, -3.0, 2.6, 3.8 + (i % 2) * 0.6, 3.2, col);
        b.box(-4.2 + i * 2.8, 4.65 + (i % 2) * 0.6, -3.0, 2.8, 0.8, 3.4, 0xc2410c);
      });
      // Ornate Rialto-inspired Qanat arched bridge spanning the canal!
      b.box(0, 1.8, 2.2, 4.4, 1.4, 3.4, 0xf8fafc);
      b.box(0, 3.2, 2.2, 4.6, 0.75, 3.6, 0x10b981);
      return true;
    }

    case 'inlandseaqatar': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x06b6d4); // Calm Khor Al Adaid turquoise Gulf bay!
      // Towering 40 m golden desert Singing Dunes sweeping straight into the sea!
      b.box(0, 0.55, -2.4, 12.6, 3.4, 5.4, 0xf59e0b);
      b.box(-2.2, 3.95, -3.4, 8.2, 2.8, 3.4, 0xd97706);
      b.box(3.4, 3.95, -3.2, 5.6, 2.2, 3.2, 0xea580c);
      // White desert safari 4x4 cruiser parked right where dune meets sea!
      b.box(2.2, 0.55, 1.6, 2.8, 1.2, 1.5, 0xf8fafc);
      return true;
    }

    // GEORGIA
    case 'batumicoast': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.2, 0x0284c7); // Black Sea coast
      b.box(0, 0, -2.0, 12.8, 0.85, 5.8, 0x334155); // neon Batumi Boulevard
      // 130 m DNA-spiral Alphabet Tower crowned with glowing silver sphere!
      b.box(-2.0, 0.85, -2.0, 2.0, 8.4, 2.0, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.6 });
      b.box(-2.0, 9.25, -2.0, 3.2, 2.6, 3.2, 0xe2e8f0);
      // Kinetic glowing steel Ali & Nino statues + neon Ferris wheel!
      b.box(3.2, 0.85, -1.2, 1.0, 4.4, 1.0, 0xec4899, { emissive: 0xdb2777, emissiveIntensity: 0.85 });
      b.box(4.4, 0.85, -1.2, 1.0, 4.4, 1.0, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.85 });
      return true;
    }

    case 'sighnaghi': {
      b.box(0, 0, 0, 12.6, 1.4, 11.6, 0x15803d); // Alazani Wine Valley
      // Fortified stone walls & pastel terracotta houses of Sighnaghi!
      b.box(0, 1.4, -1.4, 9.6, 3.0, 5.6, 0xd6cfc2);
      for (const [hx, col] of [[-2.4, 0xfda4af], [0.6, 0xfef08a], [3.2, 0xf5f0e4]]) {
        b.box(hx, 4.4, -1.4, 2.4, 2.0, 2.6, col);
        b.box(hx, 6.4, -1.4, 2.6, 0.9, 2.8, 0xc2410c);
      }
      // Giant terracotta 8,000-year Georgian Qvevri wine amphora in foreground!
      b.box(2.4, 1.4, 3.4, 2.0, 2.6, 2.0, 0xb45309);
      b.box(2.4, 4.0, 3.4, 1.2, 0.65, 1.2, 0x9a3412);
      return true;
    }

    case 'jvarimtskheta': {
      // Visibly merging turquoise Aragvi & deep-blue Mtkvari rivers below!
      b.box(-3.2, 0, 2.4, 6.4, 0.55, 6.4, 0x06b6d4);
      b.box(3.2, 0, 2.4, 6.4, 0.55, 6.4, 0x1d4ed8);
      // High rocky promontory crowned by 586 CE golden-stone Jvari Monastery!
      b.box(0, 0.55, -2.6, 10.6, 4.2, 5.2, 0x57534e);
      b.box(0, 4.75, -2.6, 5.2, 2.8, 4.4, 0xd4a96a);
      b.box(0, 7.55, -2.6, 2.4, 2.2, 2.4, 0xc2935b); // octagonal Georgian cupola!
      b.box(0, 9.75, -2.6, 2.6, 1.4, 2.6, 0xb45309);
      return true;
    }

    // UZBEKISTAN
    case 'chorsubazaar': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0xd6cfc2);
      // Iconic giant pleated turquoise modernist Chorsu Bazaar Dome!
      b.box(0, 0.75, -0.6, 8.6, 2.6, 8.2, 0xe2e8f0);
      b.box(0, 3.35, -0.6, 7.6, 2.6, 7.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.55 });
      b.box(0, 5.95, -0.6, 5.0, 1.8, 4.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.6 });
      // Vibrant Silk Road crimson, gold & saffron spice pyramids out front!
      for (const [sx, col] of [[-3.2, 0xdc2626], [0, 0xfacc15], [3.2, 0xf97316]]) {
        b.box(sx, 0.75, 4.4, 1.8, 1.4, 1.6, col);
      }
      return true;
    }

    case 'gureamir': {
      b.box(0, 0, 0, 12.4, 0.75, 11.4, 0xd4b483);
      // 1404 Timurid Gur-e-Amir Mausoleum & 64-ribbed azure bulbous dome!
      b.box(0, 0.75, -0.4, 7.2, 3.8, 6.4, 0xe8d5b7);
      b.box(0, 1.2, 2.85, 3.8, 3.2, 0.25, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.5 }); // cobalt portal
      b.box(0, 4.55, -0.4, 4.6, 2.0, 4.6, 0x2563eb); // inscribed tile drum
      b.box(0, 6.55, -0.4, 5.2, 3.0, 5.2, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.65 }); // bulbous azure dome!
      b.box(0, 9.55, -0.4, 2.4, 1.4, 2.4, 0x22d3ee);
      for (const mx of [-4.4, 4.4]) {
        b.box(mx, 0.75, 2.0, 1.1, 6.4, 1.1, 0x38bdf8);
      }
      return true;
    }

    case 'tashkenttower': {
      b.box(0, 0, 0, 11.6, 0.75, 11.6, 0x334155);
      // Cosmic sapphire-blue Tashkent Metro entrance arch on right
      b.box(3.6, 0.75, 2.6, 3.4, 2.4, 2.4, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.8 });
      // Soaring 375 m Tripod Tashkent TV Tower!
      b.box(0, 0.75, -0.8, 1.8, 9.2, 1.8, 0xe2e8f0);
      for (const [lx, lz] of [[-2.4, 1.0], [2.4, 1.0], [0, -3.2]]) {
        b.box(lx, 0.75, lz, 0.75, 5.2, 0.75, 0x94a3b8); // tripod struts
      }
      b.box(0, 6.8, -0.8, 3.6, 1.6, 3.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.65 }); // panoramic deck
      b.box(0, 9.95, -0.8, 0.45, 3.2, 0.45, 0xf8fafc); // broadcast spire
      return true;
    }

    // LAOS
    case 'watxiengthong': {
      b.box(0, 0, 0, 12.6, 0.75, 11.6, 0x15803d); // Mekong peninsula courtyard
      // Graceful 1560 low-sweeping tiered golden roofs of Wat Xieng Thong!
      b.box(0, 0.75, 0, 7.6, 2.4, 6.2, 0x991b1b); // crimson & gold walls
      b.box(0, 3.15, 0, 9.6, 1.4, 7.4, 0xb45309); // lowest sweeping roof
      b.box(0, 4.55, 0, 7.2, 1.4, 5.8, 0xd97706);
      b.box(0, 5.95, 0, 4.8, 1.5, 4.2, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 }); // gilded crest!
      b.box(0, 1.4, 3.15, 3.4, 1.8, 0.16, 0xfacc15, { emissive: 0xeab308, emissiveIntensity: 0.65 }); // Tree of Life mosaic!
      return true;
    }

    case 'khonefalls': {
      b.box(0, 0, 2.4, 12.8, 0.55, 6.4, 0x0284c7); // Wide foaming Mekong
      b.box(0, 0.55, -2.4, 12.6, 2.4, 5.4, 0x57534e); // wide braided rocky rapids
      // Roaring multi-channel Khone Phapheng cascades!
      for (const fx of [-4.4, -1.6, 1.6, 4.4]) {
        b.box(fx, 0.55, 0.4, 2.2, 2.5, 0.65, 0xe0f2fe, { emissive: 0x7dd3fc, emissiveIntensity: 0.7 });
      }
      // Lush Si Phan Don river islet & thatched Don Det hammock bungalow!
      b.box(-3.2, 2.95, -2.8, 4.6, 1.0, 3.8, 0x16a34a);
      b.box(-3.2, 3.95, -2.8, 2.4, 1.6, 2.2, 0x92400e);
      b.box(-3.2, 5.55, -2.8, 2.8, 1.1, 2.6, 0xa16207);
      return true;
    }

    case 'buddhaparklaos': {
      b.box(0, 0, 0, 12.8, 0.75, 11.6, 0x15803d); // Mekong sculpture garden
      const stone = 0xa8a29e;
      // Giant 3-story carved Pumpkin Dome entered through a demon's mouth on left!
      b.box(-3.0, 0.75, -1.2, 4.8, 4.6, 4.8, stone);
      b.box(-3.0, 1.2, 1.25, 1.6, 1.8, 0.25, 0x1e293b); // demon mouth portal
      b.box(-3.0, 5.35, -1.2, 1.6, 2.8, 1.6, 0x78716c); // pumpkin stem spire
      // Colossal 40 m serene Reclining Buddha stretching across right foreground!
      b.box(2.2, 0.75, 2.2, 7.2, 2.2, 2.4, 0xd6cfc2);
      b.box(5.0, 2.95, 2.2, 1.6, 1.6, 1.6, 0xe7dfd1); // serene head
      return true;
    }

    // BHUTAN
    case 'tashichhodzong': {
      b.box(0, 0, 0, 12.8, 0.75, 11.6, 0x15803d); // Thimphu royal rose gardens
      b.box(0, 0.75, 4.0, 8.6, 0.3, 2.0, 0xf43f5e); // manicured rose beds
      // Soaring whitewashed Tashichho Royal Dzong with crimson cornice & 4 golden towers!
      b.box(0, 0.75, -1.2, 10.6, 4.0, 5.8, 0xf8fafc);
      b.box(0, 4.1, 1.75, 10.6, 0.55, 0.16, 0xb91c1c);
      for (const [tx, tz] of [[-4.6, -3.4], [4.6, -3.4], [-4.6, 1.0], [4.6, 1.0]]) {
        b.box(tx, 4.75, tz, 2.2, 2.2, 2.2, 0xf8fafc);
        b.box(tx, 6.95, tz, 2.6, 0.85, 2.6, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      }
      return true;
    }

    case 'phobjikha': {
      b.box(0, 0, 0, 12.8, 0.8, 11.8, 0x16a34a); // Protected glacial wetland bowl
      b.box(1.4, 0.8, 2.4, 7.6, 0.25, 4.4, 0x0ea5e9); // marsh creek
      // Hilltop 1613 Gangtey Monastery on back-left ridge
      b.box(-2.8, 0.8, -2.8, 6.2, 2.4, 4.4, 0x15803d);
      b.box(-2.8, 3.2, -2.8, 4.6, 2.6, 3.4, 0xf8fafc);
      b.box(-2.8, 5.8, -2.8, 5.0, 0.9, 3.8, 0xb91c1c);
      // Graceful rare Tibetan Black-Necked Cranes dancing in the wetland!
      for (const [cx, cz] of [[1.4, 2.2], [3.6, 3.0]]) {
        b.box(cx, 1.05, cz, 0.2, 1.2, 0.2, 0x1e293b);
        b.box(cx, 2.25, cz, 1.2, 0.75, 0.75, 0xf8fafc);
        b.box(cx + 0.65, 2.75, cz, 0.35, 0.9, 0.35, 0x0f172a); // black neck!
      }
      return true;
    }

    case 'parodzong': {
      b.box(0, 0, 2.8, 12.8, 0.55, 5.2, 0x06b6d4); // Clear Paro Chhu River
      // Tapering whitewashed 1644 Rinpung Dzong fortress & gilded central Utse keep!
      b.box(-0.6, 0.55, -2.4, 9.6, 4.8, 4.8, 0xf8fafc);
      b.box(-0.6, 4.6, 0.05, 9.6, 0.55, 0.16, 0xb91c1c);
      b.box(-0.6, 5.35, -2.4, 3.2, 3.0, 3.0, 0xf8fafc);
      b.box(-0.6, 8.35, -2.4, 3.6, 0.9, 3.4, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      // Covered wooden shingle Nyamai Zam bridge crossing the river!
      b.box(1.8, 1.2, 2.8, 2.2, 1.4, 5.2, 0x92400e);
      b.box(1.8, 2.6, 2.8, 2.6, 0.65, 5.4, 0xb91c1c);
      return true;
    }

    // UAE
    case 'dubaiframe': {
      b.box(0, 0, 0, 12.4, 0.75, 11.4, 0x15803d); // Zabeel Park
      b.box(0, 0.75, 3.6, 6.4, 0.25, 2.2, 0x38bdf8); // dancing fountain
      const gold = 0xfacc15;
      // Colossal 150 m × 93 m golden picture frame of Dubai Frame!
      b.box(-3.6, 0.75, 0, 1.6, 10.6, 1.8, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(3.6, 0.75, 0, 1.6, 10.6, 1.8, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 0.75, 0, 8.8, 1.2, 2.2, 0xe2e8f0); // museum base
      b.box(0, 9.8, 0, 8.8, 1.6, 1.8, gold, { emissive: 0xeab308, emissiveIntensity: 0.65 }); // top bridge!
      b.box(0, 10.2, 0, 5.6, 0.6, 1.95, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.8 }); // clear glass sky deck!
      return true;
    }

    case 'miraclegarden': {
      b.box(0, 0, 0, 12.8, 0.75, 11.8, 0x22c55e); // 150M desert flower beds!
      // Full-size floral Airbus A380 sculpted from 500,000 living blooms!
      b.box(-1.0, 1.2, -1.6, 8.4, 2.0, 2.2, 0x16a34a); // green fuselage
      b.box(-1.0, 2.6, -1.6, 6.8, 0.8, 1.8, 0xf8fafc); // white floral top
      b.box(-1.0, 1.6, -1.6, 2.2, 0.45, 7.6, 0xf43f5e); // vibrant crimson flower wings!
      b.box(-4.6, 2.8, -1.6, 1.4, 2.4, 0.45, 0xfacc15); // golden floral tail fin!
      // Glowing rainbow floral Heart Arch walkway in foreground!
      b.box(2.8, 0.75, 3.6, 3.8, 3.2, 0.9, 0xec4899, { emissive: 0xdb2777, emissiveIntensity: 0.45 });
      b.box(2.8, 0.75, 3.6, 1.8, 2.0, 1.1, 0x22c55e);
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
