import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 11 Batch 4 — Moldova (+8), Suriname (+8), Barbados (+8), Saint Lucia (+8) = 32 models
export function buildDeepStep11MoldovaCaribVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇲🇩 MOLDOVA (+8)
    // ==========================================
    case 'md11tipovarockmonastery': {
      // Winding turquoise Dniester river bend along the canyon floor
      b.box(0, 0, 0, 12.6, 0.5, 11.4, 0x0e7490);
      b.box(0, 0.48, 2.8, 12.2, 0.14, 5.0, 0x06b6d4, { opacity: 0.78 });
      // Rocky river shore & green valley meadow
      b.box(-1.5, 0.5, 0.3, 9.2, 0.55, 2.2, 0x3f6212);
      // Towering multi-tiered golden-ochre Dniester limestone cliffs
      const rockLight = 0xe7e5e4;
      const rockMid = 0xd6b88e;
      const rockWarm = 0xc29b68;
      const rockDark = 0x78716c;
      b.box(-0.6, 0.5, -2.8, 11.2, 2.2, 4.4, rockWarm);
      b.box(-0.8, 2.7, -3.1, 10.6, 2.4, 3.8, rockMid);
      b.box(-1.0, 5.1, -3.5, 9.6, 2.2, 3.2, rockWarm);
      b.box(-1.2, 7.3, -3.8, 8.2, 1.3, 2.5, rockLight);
      // Green steppe grass capping the upper limestone plateau
      b.box(-1.2, 8.6, -3.8, 8.4, 0.45, 2.6, 0x4d7c0f);
      // Iconic rock-cut cliffside hermitage portals & multi-story cave cells
      for (const [cx, cy, cw, ch] of [
        [-3.8, 2.8, 1.0, 1.5],
        [-2.1, 2.8, 1.3, 1.7],
        [-0.3, 2.9, 1.0, 1.4],
        [-3.2, 5.2, 0.9, 1.3],
        [-1.5, 5.2, 1.2, 1.6],
        [0.4, 5.3, 0.95, 1.3],
      ]) {
        b.box(cx, cy, -1.15, cw, ch, 0.25, 0x1c1917);
      }
      // Warm candlelit glow inside the main rock-hewn Church of the Assumption
      b.box(-2.1, 3.1, -1.08, 0.7, 0.9, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Narrow cliffside monk walkway ledge & carved stone balustrade
      b.box(-1.8, 2.55, -0.75, 6.2, 0.26, 0.85, rockLight);
      b.box(-1.8, 4.95, -1.1, 5.6, 0.22, 0.72, rockLight);
      // White Orthodox cliff crest cross watching over the Dniester
      b.box(-1.6, 9.05, -2.9, 0.3, 1.9, 0.3, 0xf8fafc);
      b.box(-1.6, 10.25, -2.9, 1.1, 0.26, 0.26, 0xf8fafc);
      b.box(-1.6, 9.55, -2.9, 0.7, 0.2, 0.22, 0xf8fafc);
      // Cascading Țipova Canyon waterfall ribbon on right cliff flank
      b.box(3.5, 0.65, -0.9, 1.15, 6.6, 0.45, 0x7dd3fc, { opacity: 0.85 });
      b.box(3.5, 0.7, -0.65, 0.7, 6.4, 0.22, 0xf0f9ff, { opacity: 0.9 });
      b.box(3.5, 0.55, 0.1, 2.1, 0.35, 1.5, 0xe0f2fe, { opacity: 0.82 });
      // Mossy canyon boulders & trees
      b.box(4.8, 0.5, 1.8, 1.4, 1.1, 1.2, rockDark);
      for (const [tx, ty, tz] of [
        [-4.9, 1.05, 0.8],
        [1.8, 1.05, 0.6],
        [-4.2, 9.05, -3.7],
        [1.4, 9.05, -3.7],
      ]) {
        b.box(tx, ty, tz, 0.3, 1.1, 0.3, 0x78350f);
        b.box(tx, ty + 1.0, tz, 1.25, 1.15, 1.25, 0x15803d);
      }
      return true;
    }

    case 'md11benderfortress': {
      // Green Dniester embankment & riverbank water strip
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x3f6212);
      b.box(0, 0.05, 4.6, 12.6, 0.48, 2.6, 0x0284c7, { opacity: 0.82 });
      b.box(0, 0.55, -0.8, 10.2, 0.35, 8.6, 0xd6d3d1); // Citadel stone terrace
      // 16th-century Ottoman limestone curtain walls
      const stone = 0xd6cbb5;
      const stoneShade = 0xb8aa90;
      const roof = 0x9a3412;
      const roofDark = 0x7c2d12;
      b.box(0, 0.9, -4.1, 7.6, 3.1, 0.85, stone); // North wall
      b.box(0, 0.9, 2.5, 7.6, 3.1, 0.85, stone); // South wall
      b.box(-3.8, 0.9, -0.8, 0.85, 3.1, 6.6, stoneShade); // West wall
      b.box(3.8, 0.9, -0.8, 0.85, 3.1, 6.6, stoneShade); // East wall
      // Crenellated battlements along curtain walls
      for (let i = -3; i <= 3; i += 1.2) {
        b.box(i, 4.0, 2.7, 0.55, 0.42, 0.32, stone);
        b.box(i, 4.0, -4.3, 0.55, 0.42, 0.32, stone);
      }
      // Four grand cylindrical corner bastion towers + 2 mid-flank bastions with conical roofs
      for (const [tx, tz, th] of [
        [-4.0, -4.2, 5.2],
        [4.0, -4.2, 5.2],
        [-4.0, 2.6, 5.2],
        [4.0, 2.6, 5.2],
        [0.0, -4.4, 4.8],
        [-4.3, -0.8, 4.8],
      ]) {
        b.box(tx, 0.9, tz, 2.1, th, 2.1, stone);
        b.box(tx, 0.9 + th, tz, 2.3, 0.35, 2.3, stoneShade);
        // Steep conical Ottoman shingle turret roof
        b.box(tx, 1.25 + th, tz, 2.0, 0.85, 2.0, roof);
        b.box(tx, 2.1 + th, tz, 1.4, 0.85, 1.4, roofDark);
        b.box(tx, 2.95 + th, tz, 0.75, 0.8, 0.75, roof);
        b.box(tx, 3.75 + th, tz, 0.2, 0.65, 0.2, 0xf59e0b);
      }
      // Fortified south gatehouse portal & drawbridge cobbles
      b.box(0, 0.9, 2.75, 2.1, 2.6, 0.65, stoneShade);
      b.box(0, 0.9, 3.05, 1.2, 1.85, 0.22, 0x292524);
      b.box(0, 0.55, 3.6, 1.8, 0.18, 1.2, 0xa8a29e);
      // Inner citadel watchkeep & stone arsenal inside courtyard
      b.box(-0.9, 0.9, -1.2, 2.8, 3.2, 2.4, 0xe7e5e4);
      b.box(-0.9, 4.1, -1.2, 3.0, 0.7, 2.6, roof);
      b.box(-0.9, 4.8, -1.2, 2.1, 0.6, 1.8, roofDark);
      // Historic bronze cannons facing the Dniester
      for (const cx of [-2.0, 2.0]) {
        b.box(cx, 0.9, 3.35, 0.4, 0.38, 0.95, 0x1e293b);
      }
      return true;
    }

    case 'md11castelmimi': {
      // Vineyard estate grounds & formal gravel courtyard
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x3f6212);
      b.box(0, 0.55, 1.6, 8.8, 0.16, 6.2, 0xe7e5e4);
      // Dancing central courtyard fountain
      b.box(0, 0.71, 3.4, 2.4, 0.42, 2.4, 0xd6d3d1);
      b.box(0, 1.05, 3.4, 1.8, 0.2, 1.8, 0x38bdf8, { opacity: 0.85 });
      b.box(0, 1.25, 3.4, 0.42, 0.85, 0.42, 0xf0f9ff, { opacity: 0.88 });
      // Main 1893 French-Renaissance cream-limestone wine château
      const lime = 0xf5f0e1;
      const trim = 0xe7dec8;
      const slate = 0x334155;
      const slateDark = 0x1e293b;
      b.box(0, 0.55, -2.0, 8.6, 4.2, 4.4, lime);
      // Central grand arched stone portico & triangular crest
      b.box(0, 0.55, 0.35, 3.4, 4.5, 0.85, trim);
      b.box(0, 5.05, 0.35, 2.6, 0.95, 0.65, lime);
      b.box(0, 0.75, 0.82, 1.4, 1.9, 0.16, 0x451a03); // Oak double portal
      // French slate mansard roof & classical dormers
      b.box(0, 4.75, -2.0, 9.0, 1.35, 4.8, slate);
      b.box(0, 6.1, -2.0, 7.6, 0.65, 3.6, slateDark);
      // Twin symmetrical corner pavilion turrets
      for (const tx of [-4.4, 4.4]) {
        b.box(tx, 0.55, -1.7, 2.1, 4.8, 2.5, lime);
        b.box(tx, 5.35, -1.7, 2.3, 1.4, 2.7, slate);
        b.box(tx, 6.75, -1.7, 1.4, 0.9, 1.7, slateDark);
        b.box(tx, 7.65, -1.7, 0.22, 0.75, 0.22, 0xf59e0b);
      }
      // Warm amber illuminated château windows
      for (const wx of [-4.4, -2.6, 2.6, 4.4]) {
        b.box(wx, 1.6, 0.26, 0.7, 1.0, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
        b.box(wx, 3.3, 0.26, 0.7, 1.0, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      b.box(0, 3.35, 0.82, 0.95, 1.1, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Moldovan vineyard trellis rows flanking the estate & oak wine barrels
      for (const side of [-5.2, 5.2]) {
        for (const vz of [1.2, 2.6, 4.0]) {
          b.box(side, 0.55, vz, 1.4, 0.95, 0.5, 0x15803d);
          b.box(side, 1.15, vz + 0.18, 0.28, 0.28, 0.22, 0x6b21a8); // Purple grapes
        }
      }
      for (const bx of [-2.8, -2.1, 2.1, 2.8]) {
        b.box(bx, 0.71, 1.4, 0.52, 0.68, 0.52, 0x78350f);
      }
      return true;
    }

    case 'md11candlegratitude': {
      // Dniester riverbank waters & rising rocky Soroca cliff promontory
      b.box(0, 0, 0, 12.2, 0.5, 11.4, 0x0e7490);
      b.box(0, 0.5, -0.8, 10.6, 1.1, 8.8, 0x3f6212);
      b.box(0, 1.6, -1.2, 8.2, 1.3, 7.0, 0x78716c);
      b.box(0, 2.9, -1.5, 5.8, 1.1, 5.2, 0xa8a29e);
      // Iconic 600-step winding limestone staircase climbing up the cliffside
      for (let s = 0; s < 6; s++) {
        b.box(2.6 - s * 0.42, 0.55 + s * 0.55, 3.4 - s * 0.62, 1.5, 0.35, 0.75, 0xe7e5e4);
      }
      // Circular stone terrace & arched lower Orthodox chapel base
      const stone = 0xf5f5f4;
      const fluted = 0xe7e5e4;
      b.box(0, 4.0, -1.5, 4.4, 0.45, 4.4, 0xd6d3d1);
      b.box(0, 4.45, -1.5, 2.8, 2.1, 2.8, stone);
      b.box(0, 4.65, -0.05, 1.0, 1.45, 0.18, 0x292524); // Chapel doorway
      b.box(0, 5.0, -0.02, 0.55, 0.8, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Soaring 29.5 m fluted stone candle shaft rising toward the northern sky
      b.box(0, 6.55, -1.5, 2.1, 2.6, 2.1, fluted);
      b.box(0, 9.15, -1.5, 1.65, 2.4, 1.65, stone);
      b.box(0, 11.55, -1.5, 1.25, 1.2, 1.25, fluted);
      // Glowing golden candle flame spire & cross finial
      b.box(0, 12.75, -1.5, 0.9, 1.1, 0.9, 0xf59e0b, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      b.box(0, 13.85, -1.5, 0.55, 0.95, 0.55, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.15 });
      b.box(0, 14.8, -1.5, 0.22, 0.65, 0.22, 0xfef9c3, { emissive: 0xfef08a, emissiveIntensity: 1.1 });
      // Northern Moldovan pine & oak trees framing the hillside
      for (const [tx, ty, tz] of [
        [-4.2, 1.6, 1.4],
        [-3.8, 1.6, -3.5],
        [4.0, 1.6, -3.2],
        [4.2, 1.6, 0.4],
      ]) {
        b.box(tx, ty, tz, 0.32, 1.25, 0.32, 0x78350f);
        b.box(tx, ty + 1.15, tz, 1.35, 1.25, 1.35, 0x15803d);
      }
      return true;
    }

    case 'md11manucbey': {
      // Landscaped Hîncești estate terrace & sculpted garden lawn
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x166534);
      b.box(0, 0.55, -0.4, 10.6, 0.5, 8.6, 0xd6d3d1);
      // Classical garden balustrade & fountain pool in front
      b.box(0, 0.55, 4.3, 4.4, 0.42, 1.8, 0xe7e5e4);
      b.box(0, 0.95, 4.3, 3.2, 0.16, 1.2, 0x38bdf8, { opacity: 0.8 });
      // Grand French-classical Manuc Bey Palace by Bernardazzi
      const gold = 0xfef3c7;
      const ivory = 0xfffbeb;
      const roof = 0x475569;
      const iron = 0x1e293b;
      b.box(0, 1.05, -1.6, 8.8, 4.6, 4.8, gold);
      b.box(0, 5.65, -1.6, 9.2, 0.42, 5.2, ivory); // Classical cornice
      // Ornate central projecting veranda with six white Corinthian columns
      b.box(0, 1.05, 1.25, 4.6, 0.4, 1.35, ivory);
      for (const cx of [-1.9, -1.15, -0.4, 0.4, 1.15, 1.9]) {
        b.box(cx, 1.45, 1.7, 0.28, 3.9, 0.28, ivory);
      }
      b.box(0, 3.35, 1.35, 4.4, 0.32, 1.1, iron); // Wrought-iron balcony railing
      b.box(0, 5.35, 1.3, 4.8, 0.42, 1.4, ivory);
      b.box(0, 5.77, 1.3, 3.8, 0.95, 0.75, gold); // Sculpted central pediment
      // Mansard dome roof & central palace cupola
      b.box(0, 6.07, -1.6, 8.4, 1.15, 4.4, roof);
      b.box(0, 7.22, -1.6, 3.0, 1.25, 2.6, 0x334155);
      b.box(0, 8.47, -1.6, 1.5, 0.65, 1.5, 0xf59e0b);
      // Luminous palace windows across two stories
      for (const wx of [-3.3, -2.2, 2.2, 3.3]) {
        b.box(wx, 2.0, 0.84, 0.65, 1.1, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
        b.box(wx, 3.9, 0.84, 0.65, 1.1, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // Flanking linden park trees
      for (const [tx, tz] of [
        [-5.1, 2.6],
        [5.1, 2.6],
        [-5.1, -3.5],
        [5.1, -3.5],
      ]) {
        b.box(tx, 0.55, tz, 0.34, 1.7, 0.34, 0x78350f);
        b.box(tx, 2.15, tz, 1.65, 1.55, 1.65, 0x15803d);
      }
      return true;
    }

    case 'md11comratcathedral': {
      // Sunlit Comrat Central Park & Gagauz stone plaza
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x4d7c0f);
      b.box(0, 0.55, 0.5, 9.6, 0.25, 9.2, 0xe7e5e4);
      // Butter-yellow & crisp white 1840 St. John the Baptist Cathedral
      const butter = 0xfde047;
      const cream = 0xfef9c3;
      const white = 0xf8fafc;
      const turq = 0x0ea5e9;
      const gold = 0xf59e0b;
      b.box(0, 0.8, -1.2, 6.6, 4.1, 5.6, butter);
      b.box(0, 4.9, -1.2, 7.0, 0.38, 6.0, white);
      // White neoclassical side porticoes
      for (const px of [-3.55, 3.55]) {
        b.box(px, 0.8, -1.2, 0.65, 3.4, 2.8, white);
      }
      // Central octagonal drum & gleaming turquoise-and-gold Orthodox dome
      b.box(0, 5.28, -1.2, 3.1, 1.65, 3.1, cream);
      b.box(0, 6.93, -1.2, 2.8, 1.45, 2.8, turq);
      b.box(0, 8.38, -1.2, 1.8, 0.85, 1.8, 0x38bdf8);
      b.box(0, 9.23, -1.2, 0.55, 0.55, 0.55, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 9.78, -1.2, 0.2, 1.1, 0.2, gold);
      // Four small corner sanctuary turret domes
      for (const [dx, dz] of [
        [-2.4, -3.2],
        [2.4, -3.2],
        [-2.4, 0.8],
        [2.4, 0.8],
      ]) {
        b.box(dx, 5.28, dz, 1.0, 1.0, 1.0, white);
        b.box(dx, 6.28, dz, 0.9, 0.8, 0.9, turq);
        b.box(dx, 7.08, dz, 0.16, 0.6, 0.16, gold);
      }
      // Tall tiered front square bell tower & pillared white entrance portico
      b.box(0, 0.8, 2.35, 3.2, 4.8, 2.1, butter);
      b.box(0, 0.8, 3.6, 2.8, 0.35, 0.8, white);
      for (const cx of [-1.1, -0.4, 0.4, 1.1]) {
        b.box(cx, 1.15, 3.85, 0.24, 2.7, 0.24, white);
      }
      b.box(0, 3.85, 3.6, 3.0, 0.65, 0.9, white);
      b.box(0, 5.6, 2.35, 2.4, 2.3, 2.0, cream); // Belfry tier
      b.box(0, 6.1, 3.4, 0.9, 1.25, 0.16, 0x1e293b); // Open bell arch
      b.box(0, 7.9, 2.35, 1.8, 1.3, 1.6, turq);
      b.box(0, 9.2, 2.35, 0.85, 1.2, 0.85, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      b.box(0, 10.4, 2.35, 0.18, 0.95, 0.18, gold);
      // Park oaks flanking Comrat square
      for (const [tx, tz] of [
        [-4.8, 3.2],
        [4.8, 3.2],
        [-4.8, -3.8],
        [4.8, -3.8],
      ]) {
        b.box(tx, 0.55, tz, 0.32, 1.6, 0.32, 0x78350f);
        b.box(tx, 2.05, tz, 1.55, 1.45, 1.55, 0x16a34a);
      }
      return true;
    }

    case 'md11chisinaucitygates': {
      // Botanical parkland flanks & sweeping Dacia Boulevard through the center
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x166534);
      b.box(0, 0.5, 0, 3.4, 0.16, 11.2, 0x334155); // Dacia Boulevard asphalt
      for (let dz = -4.5; dz <= 4.5; dz += 1.8) {
        b.box(0, 0.66, dz, 0.18, 0.06, 0.9, 0xfef08a); // Boulevard lane dashes
      }
      // ICONIC SYMMETRICAL TWIN 24-STORY STEPPED PYRAMIDAL TOWERS (Porțile Orașului)!
      const concrete = 0xf1f5f9;
      const rib = 0xcbd5e1;
      const glass = 0x475569;
      const steps = [
        { dist: 5.5, h: 3.4 },
        { dist: 4.7, h: 5.0 },
        { dist: 3.9, h: 6.6 },
        { dist: 3.1, h: 8.4 },
        { dist: 2.3, h: 10.2 },
      ];
      for (const side of [-1, 1]) {
        for (const st of steps) {
          const x = side * st.dist;
          b.box(x, 0.5, -0.2, 0.88, st.h, 5.4, concrete);
          // Horizontal modernist terraced balcony bands
          for (let y = 1.6; y < st.h - 0.5; y += 1.45) {
            b.box(x, 0.5 + y, -0.2, 0.94, 0.24, 5.58, rib);
            b.box(x, 0.5 + y + 0.32, 2.55, 0.62, 0.65, 0.12, glass);
            b.box(x, 0.5 + y + 0.32, -2.95, 0.62, 0.65, 0.12, glass);
          }
        }
        // Warm illuminated evening apartment windows facing Dacia Boulevard
        for (const wy of [2.4, 4.4, 6.4, 8.2]) {
          b.box(side * 1.84, wy, 0.6, 0.14, 0.75, 1.3, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
          b.box(side * 1.84, wy, -1.2, 0.14, 0.75, 1.1, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.55 });
        }
        // Twin rooftop crown antennae
        b.box(side * 2.3, 10.7, -0.2, 0.45, 0.9, 1.8, rib);
      }
      // Boulevard streetlamps & Botanical Garden trees
      for (const [lx, lz] of [
        [-1.4, 4.2],
        [1.4, 4.2],
        [-1.4, -4.2],
        [1.4, -4.2],
      ]) {
        b.box(lx, 0.5, lz, 0.16, 2.1, 0.16, 0x64748b);
        b.box(lx, 2.6, lz, 0.36, 0.25, 0.36, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      }
      for (const [tx, tz] of [
        [-4.8, 4.0],
        [4.8, 4.0],
        [-4.8, -4.1],
        [4.8, -4.1],
      ]) {
        b.box(tx, 0.5, tz, 0.3, 1.4, 0.3, 0x78350f);
        b.box(tx, 1.8, tz, 1.5, 1.35, 1.5, 0x15803d);
      }
      return true;
    }

    case 'md11curchimonastery': {
      // Codri forested hillside gardens & tranquil spring reflection pond
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x166534);
      b.box(0, 0.55, 3.8, 6.2, 0.18, 2.5, 0x0284c7, { opacity: 0.82 }); // Mirror pond
      b.box(0, 0.55, -1.0, 9.6, 0.3, 7.6, 0xe7e5e4); // Abbey stone courtyard
      // White defensive abbey courtyard walls & corner turret towers
      b.box(-4.6, 0.85, -1.0, 0.45, 1.6, 7.2, 0xf8fafc);
      b.box(4.6, 0.85, -1.0, 0.45, 1.6, 7.2, 0xf8fafc);
      for (const [tx, tz] of [
        [-4.6, 2.4],
        [4.6, 2.4],
        [-4.6, -4.4],
        [4.6, -4.4],
      ]) {
        b.box(tx, 0.85, tz, 1.15, 2.2, 1.15, 0xf8fafc);
        b.box(tx, 3.05, tz, 1.25, 0.75, 1.25, 0x047857);
      }
      // ICONIC TERRACOTTA-CRIMSON & WHITE BAROQUE CATHEDRAL OF THE NATIVITY!
      const crimson = 0xb91c1c;
      const white = 0xf8fafc;
      const emerald = 0x059669;
      const gold = 0xf59e0b;
      b.box(0, 0.85, -1.2, 5.4, 4.4, 5.4, crimson);
      b.box(0, 0.85, -1.2, 6.4, 3.9, 3.0, crimson); // Cruciform transepts
      b.box(0, 0.85, -1.2, 3.0, 3.9, 6.4, crimson);
      // Crisp white Baroque pilasters & pediment cornice
      b.box(0, 5.25, -1.2, 5.8, 0.4, 5.8, white);
      for (const px of [-2.4, -1.2, 1.2, 2.4]) {
        b.box(px, 1.0, 1.55, 0.28, 4.2, 0.16, white);
      }
      b.box(0, 1.0, 2.05, 1.3, 2.0, 0.22, 0x451a03); // Grand entrance portal
      // Soaring 57 m central emerald-and-gold Baroque cupola!
      b.box(0, 5.65, -1.2, 2.9, 2.1, 2.9, crimson);
      b.box(0, 7.75, -1.2, 3.1, 0.35, 3.1, white);
      b.box(0, 8.1, -1.2, 2.6, 1.7, 2.6, emerald);
      b.box(0, 9.8, -1.2, 1.5, 0.9, 1.5, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(0, 10.7, -1.2, 0.22, 1.25, 0.22, gold);
      // Four corner Baroque cupolas
      for (const [cx, cz] of [
        [-2.2, -3.2],
        [2.2, -3.2],
        [-2.2, 0.8],
        [2.2, 0.8],
      ]) {
        b.box(cx, 5.65, cz, 1.15, 1.35, 1.15, white);
        b.box(cx, 7.0, cz, 1.05, 1.05, 1.05, emerald);
        b.box(cx, 8.05, cz, 0.45, 0.45, 0.45, gold);
        b.box(cx, 8.5, cz, 0.16, 0.7, 0.16, gold);
      }
      // Tall dark Codri cypress trees flanking the reflection pond
      for (const [cx, cz] of [
        [-3.8, 3.8],
        [3.8, 3.8],
      ]) {
        b.box(cx, 0.55, cz, 0.85, 3.1, 0.85, 0x14532d);
        b.box(cx, 3.65, cz, 0.5, 1.1, 0.5, 0x166534);
      }
      return true;
    }

    // ==========================================
    // 🇸🇷 SURINAME (+8)
    // ==========================================
    case 'sr11presidentialpalace': {
      // UNESCO Onafhankelijkheidsplein green lawn & brick ceremonial promenade
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x15803d);
      b.box(0, 0.55, 2.8, 9.4, 0.16, 4.4, 0xd6d3d1);
      // Square flagpole & Suriname monument plinth
      b.box(0, 0.71, 4.2, 1.1, 0.55, 1.1, 0x94a3b8);
      b.box(0, 1.26, 4.2, 0.16, 3.8, 0.16, 0xf8fafc);
      b.box(0.55, 4.55, 4.2, 1.0, 0.65, 0.08, 0x15803d);
      b.box(0.55, 4.78, 4.2, 1.0, 0.22, 0.1, 0xdc2626);
      // Ground-floor red-brick Dutch arched arcade of the 1730 Presidential Palace
      const brick = 0x9a3412;
      const white = 0xf8fafc;
      const shutter = 0x14532d;
      const slate = 0x334155;
      b.box(0, 0.55, -1.2, 9.2, 1.85, 4.2, brick);
      // Recessed arcade bays along front loggia
      for (const ax of [-3.4, -2.0, -0.7, 0.7, 2.0, 3.4]) {
        b.box(ax, 0.65, 0.94, 0.82, 1.35, 0.16, 0x292524);
      }
      // Crisp whitewashed hardwood upper stories & dark-green louvered shutters
      b.box(0, 2.4, -1.2, 9.4, 3.1, 4.4, white);
      for (const wx of [-3.6, -2.3, -1.1, 1.1, 2.3, 3.6]) {
        b.box(wx, 3.3, 1.04, 0.62, 1.15, 0.14, shutter);
      }
      b.box(0, 3.3, 1.04, 0.85, 1.25, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      // Mansard Dutch shingle roof & signature sweeping curved central pediment with gold crest
      b.box(0, 5.5, -1.2, 9.8, 1.25, 4.8, slate);
      b.box(0, 6.75, -1.2, 8.2, 0.55, 3.4, 0x1e293b);
      b.box(0, 5.5, 1.05, 3.6, 1.4, 0.45, white);
      b.box(0, 6.9, 1.05, 2.2, 0.75, 0.4, white);
      b.box(0, 6.1, 1.32, 0.85, 0.75, 0.14, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
      // Towering 1685 Palmentuin royal palms rising behind the palace!
      for (const [px, pz, ph] of [
        [-4.8, -4.4, 5.6],
        [-2.2, -4.7, 6.2],
        [0.4, -4.8, 6.0],
        [2.8, -4.6, 6.1],
        [4.8, -4.3, 5.5],
      ]) {
        b.box(px, 0.55, pz, 0.34, ph, 0.34, 0xd6d3d1);
        b.box(px, 0.55 + ph, pz, 1.9, 0.5, 1.9, 0x16a34a);
        b.box(px, 1.05 + ph, pz, 1.1, 0.4, 1.1, 0x22c55e);
      }
      return true;
    }

    case 'sr11keizerstraatharmony': {
      // Shared Keizerstraat UNESCO cobbled plaza & tropical courtyard
      b.box(0, 0, 0, 12.8, 0.55, 11.4, 0xd6d3d1);
      b.box(0, 0.55, 4.2, 12.4, 0.14, 2.2, 0x64748b); // Keizerstraat roadway
      // LEFT SIDE: Gleaming White & Emerald Mosque Keizerstraat with 4 tall golden-tipped minarets
      const white = 0xf8fafc;
      const emerald = 0x059669;
      const gold = 0xf59e0b;
      b.box(-3.2, 0.55, -0.8, 4.4, 3.6, 4.8, white);
      b.box(-3.2, 4.15, -0.8, 4.6, 0.35, 5.0, emerald);
      // Central emerald mosque dome & crescent finial
      b.box(-3.2, 4.5, -0.8, 2.3, 1.4, 2.3, emerald);
      b.box(-3.2, 5.9, -0.8, 1.3, 0.75, 1.3, 0x10b981);
      b.box(-3.2, 6.65, -0.8, 0.22, 0.8, 0.22, gold);
      // Four slender corner minarets
      for (const [mx, mz] of [
        [-5.2, -2.9],
        [-1.2, -2.9],
        [-5.2, 1.3],
        [-1.2, 1.3],
      ]) {
        b.box(mx, 0.55, mz, 0.62, 6.6, 0.62, white);
        b.box(mx, 5.6, mz, 0.88, 0.28, 0.88, emerald);
        b.box(mx, 7.15, mz, 0.52, 0.85, 0.52, gold, { emissive: 0xd97706, emissiveIntensity: 0.45 });
        b.box(mx, 8.0, mz, 0.16, 0.55, 0.16, gold);
      }
      b.box(-3.2, 0.8, 1.66, 1.2, 1.8, 0.16, 0x065f46); // Arched mosque entrance
      // RIGHT SIDE: 1842 Whitewashed Timber Neveh Shalom Synagogue with sacred white-sand courtyard
      b.box(3.3, 0.55, 2.3, 4.2, 0.14, 1.8, 0xfef3c7); // Sacred white-sand court
      b.box(3.3, 0.55, -0.9, 4.2, 3.8, 4.8, white);
      // Steep pitched Dutch-colonial slate roof
      b.box(3.3, 4.35, -0.9, 4.6, 0.75, 5.2, 0x334155);
      b.box(3.3, 5.1, -0.9, 3.3, 0.75, 4.8, 0x475569);
      b.box(3.3, 5.85, -0.9, 1.7, 0.6, 4.4, 0x334155);
      // Classical front pediment, golden medallion & arched Palladian sanctuary windows
      b.box(3.3, 4.35, 1.56, 3.6, 1.45, 0.25, white);
      b.box(3.3, 4.95, 1.72, 0.72, 0.72, 0.12, gold, { emissive: 0xd97706, emissiveIntensity: 0.55 });
      b.box(3.3, 0.85, 1.56, 1.15, 1.8, 0.16, 0x1e3a8a);
      for (const wx of [2.1, 4.5]) {
        b.box(wx, 1.75, 1.56, 0.55, 1.25, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      }
      // Shared palm tree standing directly between mosque & synagogue
      b.box(0.05, 0.55, 2.1, 0.3, 3.2, 0.3, 0x78350f);
      b.box(0.05, 3.75, 2.1, 1.6, 0.45, 1.6, 0x16a34a);
      return true;
    }

    case 'sr11wijdenboschbridge': {
      // Broad amber-teal Suriname River & lush Paramaribo / Meerzorg banks
      b.box(0, 0, 0, 13.0, 0.5, 11.4, 0x0f766e);
      b.box(0, 0.48, 0, 10.6, 0.14, 10.6, 0x0284c7, { opacity: 0.65 });
      b.box(-5.7, 0.5, 0, 1.8, 0.85, 11.4, 0x15803d); // Paramaribo west bank
      b.box(5.7, 0.5, 0, 1.8, 0.85, 11.4, 0x166534); // Meerzorg east bank
      // Twin massive concrete river pier caissons & tapered columns
      const concrete = 0xe2e8f0;
      const deckDark = 0x334155;
      for (const px of [-2.4, 2.4]) {
        b.box(px, 0.5, 0, 1.45, 0.75, 2.8, 0x94a3b8); // River caisson
        b.box(px, 1.25, 0.7, 0.75, 4.4, 0.65, concrete);
        b.box(px, 1.25, -0.7, 0.75, 4.4, 0.65, concrete);
        b.box(px, 4.7, 0, 0.85, 0.55, 2.0, 0xcbd5e1); // Pier cap beam
      }
      // Sweeping 52 m high arched concrete box-girder bridge deck
      const spanPoints = [
        [-5.6, 1.5, 1.6],
        [-4.2, 2.5, 1.6],
        [-2.8, 4.1, 1.6],
        [-1.4, 5.4, 1.6],
        [0.0, 5.9, 1.8],
        [1.4, 5.4, 1.6],
        [2.8, 4.1, 1.6],
        [4.2, 2.5, 1.6],
        [5.6, 1.5, 1.6],
      ];
      for (const [sx, sy, sw] of spanPoints) {
        b.box(sx, sy, 0, sw, 0.7, 2.2, concrete); // Box-girder underside
        b.box(sx, sy + 0.7, 0, sw, 0.22, 1.9, deckDark); // Roadway asphalt
        // Glowing warm amber deck streetlights
        b.box(sx, sy + 0.92, 0.95, 0.12, 0.75, 0.12, 0x94a3b8);
        b.box(sx, sy + 1.67, 0.95, 0.28, 0.18, 0.28, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      // Approach piers on riverbanks
      for (const ax of [-4.4, 4.4]) {
        b.box(ax, 0.5, 0, 0.7, 2.0, 1.8, 0xcbd5e1);
      }
      // Ocean cargo vessel gliding safely beneath the high central arch!
      b.box(0, 0.62, 1.8, 1.5, 0.75, 4.6, 0x991b1b); // Hull
      b.box(0, 1.37, 0.5, 1.25, 0.95, 1.4, 0xf8fafc); // Wheelhouse
      b.box(0, 1.37, 2.7, 1.1, 0.55, 1.8, 0x0284c7); // Deck containers
      // Riverside tropical trees on both banks
      for (const [tx, tz] of [
        [-5.7, 3.6],
        [-5.7, -3.6],
        [5.7, 3.6],
        [5.7, -3.6],
      ]) {
        b.box(tx, 1.35, tz, 0.3, 1.5, 0.3, 0x78350f);
        b.box(tx, 2.75, tz, 1.4, 1.2, 1.4, 0x22c55e);
      }
      return true;
    }

    case 'sr11fortnieuwamsterdam': {
      // Confluence of Suriname & Commewijne estuary waters
      b.box(0, 0, 0, 12.6, 0.5, 11.6, 0x0e7490);
      b.box(0, 0.48, 0, 12.2, 0.12, 11.2, 0x0284c7, { opacity: 0.7 });
      // Iconic 1747 five-pointed Vauban earthen & brick star bastion peninsula!
      const grass = 0x3f6212;
      const rampart = 0x4d7c0f;
      const brick = 0x9a3412;
      b.box(0, 0.5, 0, 6.8, 1.2, 6.8, brick);
      b.box(0, 1.7, 0, 6.4, 0.55, 6.4, rampart);
      // Five projecting star-fort bastion points
      const points: [number, number][] = [
        [0, -4.2],
        [4.1, -1.4],
        [2.7, 3.6],
        [-2.7, 3.6],
        [-4.1, -1.4],
      ];
      for (const [px, pz] of points) {
        b.box(px, 0.5, pz, 2.6, 1.15, 2.6, brick);
        b.box(px, 1.65, pz, 2.3, 0.55, 2.3, grass);
        // Historic black iron coastal defense cannons mounted on star points
        b.box(px, 2.2, pz, 0.45, 0.42, 1.05, 0x1e293b);
      }
      // Historic red-brick vaulted 1747 powder magazine & Dutch orange clay tile roof
      b.box(-0.7, 2.25, -0.8, 3.2, 1.85, 2.4, brick);
      b.box(-0.7, 4.1, -0.8, 3.5, 0.65, 2.7, 0xc2410c);
      b.box(-0.7, 4.75, -0.8, 2.2, 0.55, 2.1, 0xea580c);
      // Wooden colonial guard pavilion & sluice dock
      b.box(2.1, 2.25, 0.9, 1.8, 1.5, 1.6, 0xf8fafc);
      b.box(2.1, 3.75, 0.9, 2.0, 0.55, 1.8, 0x334155);
      b.box(0, 0.7, 4.7, 1.3, 0.3, 2.1, 0x78350f); // Wooden estuary jetty
      // Towering tropical mahogany shade trees inside the fort
      for (const [tx, tz] of [
        [-2.2, 1.3],
        [1.8, -2.0],
      ]) {
        b.box(tx, 2.25, tz, 0.36, 1.9, 0.36, 0x78350f);
        b.box(tx, 4.05, tz, 1.9, 1.4, 1.9, 0x15803d);
      }
      return true;
    }

    case 'sr11brokopondolake': {
      // Vast mirror-blue Brokopondo Reservoir water
      b.box(0, 0, 0, 12.6, 0.55, 11.6, 0x0369a1);
      b.box(0, 0.52, 0, 12.2, 0.14, 11.2, 0x0ea5e9, { opacity: 0.72 });
      // Forested emerald Ston Island peninsula & distant Afobaka ridge
      b.box(-3.4, 0.55, -3.7, 5.4, 1.4, 3.6, 0x166534);
      b.box(-3.6, 1.95, -4.1, 3.8, 1.1, 2.4, 0x15803d);
      b.box(3.6, 0.55, -2.6, 4.2, 1.1, 4.4, 0x15803d);
      // Iconic ghostly silver-white drowned rainforest tree trunks emerging straight from the lake!
      const silver = 0xe2e8f0;
      const weathered = 0xcbd5e1;
      for (const [sx, sz, sh] of [
        [-4.2, 1.6, 4.4],
        [-2.5, 3.4, 3.8],
        [-1.1, 0.8, 5.1],
        [-4.6, 3.8, 3.1],
        [0.4, 3.9, 3.6],
        [1.9, 2.1, 4.2],
        [-2.8, -0.7, 3.5],
      ]) {
        b.box(sx, 0.55, sz, 0.34, sh, 0.34, silver);
        // Skeletal dead crown branches
        b.box(sx + 0.38, 0.55 + sh - 0.8, sz, 0.75, 0.2, 0.2, weathered);
        b.box(sx - 0.34, 0.55 + sh - 1.3, sz + 0.25, 0.65, 0.18, 0.2, silver);
      }
      // Charming Ston Island palm-thatched wooden eco-lodge & boat pier
      b.box(3.5, 1.65, -2.5, 2.8, 1.55, 2.4, 0x92400e);
      b.box(3.5, 3.2, -2.5, 3.4, 0.7, 3.0, 0xd97706); // Palm thatch roof
      b.box(3.5, 3.9, -2.5, 2.1, 0.6, 1.9, 0xb45309);
      b.box(3.5, 2.1, -1.26, 0.8, 0.85, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(2.5, 0.75, 0.2, 1.1, 0.25, 2.2, 0x78350f); // Timber boat dock
      // Wooden korjaal river canoe gliding between sunken stumps
      b.box(-0.6, 0.66, 2.4, 2.6, 0.3, 0.68, 0x78350f);
      b.box(-0.2, 0.96, 2.4, 0.36, 0.62, 0.36, 0xfef08a);
      // Living green rainforest trees on Ston Island hill
      for (const [tx, ty, tz] of [
        [-4.3, 3.05, -4.1],
        [-2.4, 1.95, -3.5],
        [4.8, 1.65, -3.8],
      ]) {
        b.box(tx, ty, tz, 0.34, 1.5, 0.34, 0x78350f);
        b.box(tx, ty + 1.4, tz, 1.6, 1.3, 1.6, 0x22c55e);
      }
      return true;
    }

    case 'sr11blanchemarie': {
      // Crystal emerald plunge basin of the Upper Nickerie River
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x0f766e);
      b.box(0, 0.52, 2.6, 11.8, 0.16, 5.2, 0x14b8a6, { opacity: 0.8 });
      // Multi-tiered dark Guiana Shield granite ledges spanning 120 m width
      const darkRock = 0x44403c;
      const bronzeRock = 0x57534e;
      b.box(0, 0.55, -2.5, 11.8, 2.0, 5.2, darkRock);
      b.box(0, 2.55, -3.3, 11.2, 2.1, 3.8, bronzeRock);
      b.box(0, 4.65, -4.0, 10.6, 1.9, 2.6, darkRock);
      // Lush emerald Amazon ridge crowning the falls
      b.box(0, 6.55, -4.1, 10.8, 0.5, 2.5, 0x15803d);
      // Broad multi-tiered whitewater cataract ribbons plunging down stepped rocks!
      for (const [fx, fw] of [
        [-3.4, 2.2],
        [0.0, 2.9],
        [3.3, 2.1],
      ]) {
        b.box(fx, 4.65, -2.6, fw, 2.05, 0.45, 0x7dd3fc, { opacity: 0.88 });
        b.box(fx, 2.55, -1.3, fw + 0.3, 2.15, 0.55, 0xe0f2fe, { opacity: 0.9 });
        b.box(fx, 0.65, 0.15, fw + 0.5, 2.0, 0.6, 0xf8fafc, { opacity: 0.92 });
        b.box(fx, 0.68, 0.9, fw + 0.8, 0.45, 1.2, 0xffffff, { opacity: 0.8 }); // Boiling spray mist
      }
      // Sculpted black boulders & mossy rainforest viewing deck in foreground
      b.box(-4.2, 0.55, 3.6, 2.4, 1.1, 2.0, bronzeRock);
      b.box(4.1, 0.55, 3.4, 2.8, 0.95, 2.4, 0x166534);
      b.box(3.8, 1.5, 3.2, 2.2, 0.25, 1.8, 0x92400e); // Jungle lookout deck
      // Towering emergent rainforest trees & scarlet heliconia blooms
      for (const [tx, ty, tz] of [
        [-4.7, 7.05, -4.2],
        [-1.8, 7.05, -4.4],
        [1.9, 7.05, -4.4],
        [4.7, 7.05, -4.2],
        [-5.0, 1.65, 3.8],
      ]) {
        b.box(tx, ty, tz, 0.42, 2.2, 0.42, 0x78350f);
        b.box(tx, ty + 2.1, tz, 2.0, 1.2, 2.0, 0x15803d);
        b.box(tx, ty + 3.1, tz, 1.3, 0.75, 1.3, 0x22c55e);
      }
      for (const [hx, hz] of [
        [2.9, 4.1],
        [4.7, 4.1],
        [-3.4, 4.3],
      ]) {
        b.box(hx, 1.55, hz, 0.35, 0.75, 0.35, 0xdc2626); // Scarlet heliconia
      }
      return true;
    }

    case 'sr11bigipanlagoon': {
      // Tranquil glassy turquoise brackish waters of Bigi Pan lagoon
      b.box(0, 0, 0, 12.6, 0.52, 11.4, 0x0284c7);
      b.box(0, 0.5, 0, 12.2, 0.14, 11.0, 0x38bdf8, { opacity: 0.74 });
      // Overwater wooden stilt eco-lodge cabins & connecting timber boardwalk on left
      const timber = 0x92400e;
      const cabinWall = 0xfef3c7;
      const roof = 0xb45309;
      for (const [px, pz] of [
        [-4.5, -2.2],
        [-1.5, -2.2],
        [-4.5, 1.0],
        [-1.5, 1.0],
        [-3.8, 3.2],
        [-1.4, 3.2],
      ]) {
        b.box(px, 0.52, pz, 0.24, 1.35, 0.24, 0x78350f); // Lagoon stilts
      }
      b.box(-3.0, 1.8, -0.6, 3.8, 0.24, 3.8, timber); // Main stilt deck
      b.box(-2.6, 1.65, 2.3, 2.2, 0.22, 2.4, timber); // Lower boat pier deck
      // Charming wooden stilt eco-cabin with pitched roof & glowing lantern
      b.box(-3.1, 2.04, -0.9, 2.8, 1.9, 2.6, cabinWall);
      b.box(-3.1, 3.94, -0.9, 3.3, 0.65, 3.1, roof);
      b.box(-3.1, 4.59, -0.9, 2.1, 0.55, 2.2, 0x78350f);
      b.box(-3.1, 2.6, 0.44, 0.85, 0.85, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Moored wooden skiff beside the stilt boardwalk
      b.box(-0.6, 0.64, 3.1, 2.1, 0.28, 0.72, 0x0f766e);
      // Dense red-mangrove sanctuary islands on right side
      b.box(3.4, 0.52, -1.6, 4.6, 0.85, 5.4, 0x365314);
      for (const [mx, mz, mh] of [
        [2.2, -3.0, 2.5],
        [4.2, -2.5, 3.1],
        [3.1, -0.6, 2.8],
        [4.8, 0.5, 2.4],
        [2.4, 1.4, 2.2],
      ]) {
        b.box(mx, 1.3, mz, 0.34, mh, 0.34, 0x78350f); // Stilt mangrove roots/trunk
        b.box(mx, 1.3 + mh, mz, 1.9, 1.25, 1.9, 0x15803d);
      }
      // VIBRANT FLOCK OF CRIMSON SCARLET IBIS perched in the mangroves & soaring over the lagoon!
      for (const [ix, iy, iz] of [
        [2.2, 5.05, -2.9],
        [4.1, 5.65, -2.4],
        [3.3, 5.35, -0.5],
        [4.7, 4.95, 0.6],
        [0.4, 5.8, -1.8],
        [1.1, 6.3, 1.2],
      ]) {
        b.box(ix, iy, iz, 0.68, 0.34, 0.36, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.45 });
        b.box(ix - 0.42, iy - 0.05, iz, 0.26, 0.14, 0.14, 0x1c1917); // Curved ibis beak
      }
      return true;
    }

    case 'sr11jodensavanne': {
      // Elevated white-sand savanna bluff overlooking a sliver of the Suriname River
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x3f6212);
      b.box(0, 0.05, 4.7, 12.6, 0.46, 2.0, 0x0e7490, { opacity: 0.82 }); // Suriname River edge
      b.box(0, 0.55, -0.6, 10.6, 0.42, 8.2, 0xfef3c7); // White-sand clearing
      // Evocative 1685 UNESCO red-brick ruins of Beraha VeSalom Synagogue!
      const brick = 0xb45309;
      const brickDark = 0x9a3412;
      const mortar = 0xd6d3d1;
      b.box(-0.6, 0.97, -1.4, 5.6, 0.35, 4.6, mortar); // Foundation plinth
      // Standing weathered brick walls with arched window openings & roofless silhouette
      b.box(-0.6, 1.32, -3.5, 5.4, 3.2, 0.48, brick); // Back brick wall
      b.box(-3.1, 1.32, -1.4, 0.48, 2.7, 4.4, brickDark); // Left ruin wall
      b.box(1.9, 1.32, -1.4, 0.48, 2.4, 4.4, brick); // Right ruin wall
      // Front entrance wall with stepped weathered gable & arched portal
      b.box(-2.2, 1.32, 0.7, 2.1, 3.1, 0.48, brick);
      b.box(1.0, 1.32, 0.7, 2.1, 2.9, 0.48, brickDark);
      b.box(-0.6, 3.45, 0.7, 3.6, 0.95, 0.48, brick); // Surviving arch lintel
      b.box(-0.6, 4.4, 0.7, 2.0, 0.7, 0.48, brickDark); // Ruined gable peak
      // Dark weathered window bays on rear wall
      for (const wx of [-2.1, -0.6, 0.9]) {
        b.box(wx, 2.25, -3.22, 0.65, 1.2, 0.16, 0x292524);
      }
      // Historic carved white Dutch-marble Sephardic burial stones beside the clearing
      for (const [gx, gz] of [
        [3.6, -2.4],
        [3.6, -1.1],
        [3.6, 0.2],
        [3.6, 1.5],
        [4.7, -1.8],
        [4.7, -0.4],
        [4.7, 1.0],
      ]) {
        b.box(gx, 0.97, gz, 0.72, 0.32, 1.05, 0xe2e8f0);
      }
      // Amazon savanna palms framing the UNESCO clearing
      for (const [px, pz, ph] of [
        [-4.8, -3.4, 4.0],
        [-4.9, 1.8, 3.5],
        [4.6, -3.6, 4.2],
      ]) {
        b.box(px, 0.97, pz, 0.3, ph, 0.3, 0x78350f);
        b.box(px, 0.97 + ph, pz, 1.75, 0.48, 1.75, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇧🇧 BARBADOS (+8)
    // ==========================================
    case 'bb11oistinsfishfry': {
      // Turquoise Oistins Bay water & sunlit golden beachfront
      b.box(0, 0, 0, 12.6, 0.5, 11.4, 0x06b6d4);
      b.box(0, 0.48, 2.4, 12.2, 0.14, 5.4, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0.5, -2.5, 12.6, 0.55, 6.2, 0xfde68a); // Golden Christ Church beach
      // Vibrant pastel Bajan wooden Bay Gardens food stalls!
      const stalls: [number, number, number][] = [
        [-3.9, 0x14b8a6, 0x0f766e], // Turquoise stall
        [-1.3, 0xf97316, 0xc2410c], // Coral-orange stall
        [1.3, 0xfacc15, 0xca8a04], // Sunny yellow stall
        [3.9, 0xec4899, 0xbe185d], // Hibiscus pink stall
      ];
      for (const [sx, wall, roof] of stalls) {
        b.box(sx, 1.05, -2.8, 2.25, 2.05, 2.2, wall);
        b.box(sx, 3.1, -2.8, 2.5, 0.45, 2.55, roof);
        b.box(sx, 1.75, -1.66, 1.45, 0.72, 0.14, 0x1e293b); // Serving counter window
        b.box(sx, 1.15, -1.35, 1.2, 0.55, 0.45, 0x475569); // Charcoal grill drum
        b.box(sx, 1.72, -1.35, 0.85, 0.18, 0.3, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 }); // Glowing embers
      }
      // Festive glowing golden Friday-night string lights across Bay Gardens!
      for (let lx = -4.6; lx <= 4.6; lx += 1.15) {
        b.box(lx, 3.7, -0.5, 0.24, 0.24, 0.24, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.05 });
      }
      b.box(-4.8, 1.05, -0.5, 0.18, 2.75, 0.18, 0x78350f);
      b.box(4.8, 1.05, -0.5, 0.18, 2.75, 0.18, 0x78350f);
      // Wooden Oistins fishing jetty & colorful Bajan day-boats
      b.box(2.2, 0.95, 2.4, 1.5, 0.26, 4.6, 0x92400e);
      for (const pz of [1.2, 2.8, 4.2]) {
        b.box(1.6, 0.5, pz, 0.2, 0.55, 0.2, 0x78350f);
        b.box(2.8, 0.5, pz, 0.2, 0.55, 0.2, 0x78350f);
      }
      b.box(-2.4, 0.62, 3.1, 2.4, 0.45, 0.95, 0x2563eb); // Blue Bajan fishing boat
      b.box(-2.4, 1.07, 3.1, 1.1, 0.35, 0.72, 0xf8fafc);
      b.box(4.5, 0.62, 3.6, 2.0, 0.42, 0.88, 0xfacc15); // Yellow boat
      // Swaying coconut palms framing the beachfront
      for (const [px, pz] of [
        [-5.3, -0.6],
        [5.3, -0.6],
      ]) {
        b.box(px, 1.05, pz, 0.3, 3.2, 0.3, 0x78350f);
        b.box(px, 4.25, pz, 1.75, 0.48, 1.75, 0x16a34a);
      }
      return true;
    }

    case 'bb11huntegardens': {
      // Sunken botanical coral-limestone amphitheater bowl in Saint Joseph
      b.box(0, 0, 0, 12.4, 0.6, 11.4, 0x14532d);
      // Surrounding curved mossy limestone sinkhole rim cliffs
      const coral = 0xd6cbb5;
      b.box(0, 0.6, -4.4, 11.4, 2.8, 2.4, coral);
      b.box(-4.8, 0.6, -0.4, 2.4, 2.2, 8.2, coral);
      b.box(4.8, 0.6, -0.4, 2.4, 2.5, 8.2, coral);
      // Lush green botanical rim foliage
      b.box(0, 3.4, -4.4, 11.6, 0.55, 2.5, 0x15803d);
      b.box(-4.8, 2.8, -0.4, 2.5, 0.5, 8.3, 0x166534);
      b.box(4.8, 3.1, -0.4, 2.5, 0.5, 8.3, 0x166534);
      // Stepped mossy coral-stone pathways descending into the floral garden bowl
      b.box(0, 0.6, 0.6, 7.2, 0.45, 7.2, 0x166534);
      b.box(0, 1.05, 1.2, 2.2, 0.16, 6.2, 0xe7e5e4);
      b.box(-1.6, 1.05, 0.8, 3.2, 0.16, 1.5, 0xe7e5e4);
      // Antique white classical garden urns & benches
      for (const [ux, uz] of [
        [-1.7, 2.8],
        [1.7, 2.8],
        [-2.2, -0.6],
        [2.2, -0.6],
      ]) {
        b.box(ux, 1.05, uz, 0.58, 0.85, 0.58, 0xf8fafc);
      }
      // Anthony Hunte's charming blue-shuttered hillside veranda pavilion on the upper rim
      b.box(3.4, 3.95, -4.3, 3.4, 2.0, 2.2, 0xfef3c7);
      b.box(3.4, 5.95, -4.3, 3.8, 0.65, 2.6, 0x9a3412);
      b.box(2.7, 4.65, -3.16, 0.62, 0.9, 0.14, 0x0284c7); // Blue shutters
      b.box(4.1, 4.65, -3.16, 0.62, 0.9, 0.14, 0x0284c7);
      // Towering slender royal palms soaring out of the sinkhole!
      for (const [px, pz, ph] of [
        [-2.6, -2.0, 6.4],
        [0.4, -2.3, 6.8],
        [-2.9, 1.8, 5.6],
        [2.6, 1.5, 5.9],
      ]) {
        b.box(px, 1.05, pz, 0.34, ph, 0.34, 0xd6d3d1);
        b.box(px, 1.05 + ph, pz, 2.1, 0.55, 2.1, 0x16a34a);
        b.box(px, 1.6 + ph, pz, 1.2, 0.42, 1.2, 0x22c55e);
      }
      // Vibrant scarlet torch ginger, golden heliconias & tree ferns
      for (const [fx, fz, col] of [
        [-1.2, 1.9, 0xdc2626],
        [1.4, 2.0, 0xf97316],
        [-0.8, -0.8, 0xeab308],
        [1.5, -1.2, 0xec4899],
        [-3.2, -0.2, 0xdc2626],
        [3.1, 0.4, 0xfacc15],
      ]) {
        b.box(fx, 1.05, fz, 0.8, 0.95, 0.8, 0x15803d);
        b.box(fx, 1.95, fz, 0.42, 0.55, 0.42, col);
      }
      return true;
    }

    case 'bb11morganlewis': {
      // Rolling emerald sugarcane hill of Barbados's Scotland District
      b.box(0, 0, 0, 12.6, 0.65, 11.4, 0x3f6212);
      b.box(0, 0.65, -0.5, 9.6, 0.8, 8.8, 0x4d7c0f);
      b.box(0, 1.45, -0.6, 6.4, 0.5, 6.2, 0xd6d3d1); // Stone mill yard
      // ICONIC 1727 TAPERED CORAL-STONE SUGAR WINDMILL TOWER!
      const coral = 0xe7dec8;
      const coralDark = 0xd6c7a9;
      const timber = 0x78350f;
      const sailWood = 0xfef3c7;
      b.box(0, 1.95, -0.8, 3.6, 2.2, 3.6, coral);
      b.box(0, 4.15, -0.8, 3.1, 2.1, 3.1, coralDark);
      b.box(0, 6.25, -0.8, 2.6, 1.9, 2.6, coral);
      b.box(0, 2.05, 1.04, 0.95, 1.65, 0.16, 0x292524); // Arched mill doorway
      // Conical rotating wooden cap & diagonal rear tail-pole
      b.box(0, 8.15, -0.8, 2.8, 0.75, 2.8, timber);
      b.box(0, 8.9, -0.8, 1.9, 0.7, 1.9, 0x92400e);
      b.box(0, 9.6, -0.8, 0.9, 0.55, 0.9, timber);
      // Long wooden tail-pole descending to rear ground
      for (let t = 0; t < 5; t++) {
        b.box(0, 8.1 - t * 1.45, -2.1 - t * 0.48, 0.24, 1.5, 0.24, timber);
      }
      // FOUR GRAND TIMBER LATTICE WINDMILL SAILS facing forward!
      b.box(0, 8.35, 0.82, 0.65, 0.65, 0.55, timber); // Central windshaft hub
      // Vertical sail arms (up & down)
      b.box(0, 8.85, 1.1, 0.28, 3.9, 0.18, timber);
      b.box(0.45, 9.5, 1.1, 0.75, 3.0, 0.12, sailWood);
      b.box(0, 4.5, 1.1, 0.28, 3.9, 0.18, timber);
      b.box(-0.45, 4.9, 1.1, 0.75, 3.0, 0.12, sailWood);
      // Horizontal sail arms (left & right)
      b.box(-2.2, 8.5, 1.1, 3.9, 0.28, 0.18, timber);
      b.box(-2.4, 8.95, 1.1, 3.0, 0.72, 0.12, sailWood);
      b.box(2.2, 8.5, 1.1, 3.9, 0.28, 0.18, timber);
      b.box(2.4, 8.05, 1.1, 3.0, 0.72, 0.12, sailWood);
      // Adjacent stone cane-crushing wheelhouse & green sugarcane fields
      b.box(-3.6, 1.45, -1.6, 2.0, 1.6, 2.2, coralDark);
      b.box(-3.6, 3.05, -1.6, 2.2, 0.55, 2.4, 0x9a3412);
      for (const sx of [-4.6, -3.5, 3.5, 4.6]) {
        for (const sz of [1.8, 3.2]) {
          b.box(sx, 0.65, sz, 0.55, 1.85, 0.55, 0x65a30d);
        }
      }
      return true;
    }

    case 'bb11raggedpoint': {
      // Foaming Atlantic Ocean & Cobblers Reef surf crashing at base of cliff
      b.box(0, 0, 0, 12.6, 0.5, 11.4, 0x0369a1);
      b.box(0, 0.48, 3.2, 12.2, 0.16, 4.2, 0x0ea5e9, { opacity: 0.78 });
      b.box(0.5, 0.62, 1.5, 8.6, 0.26, 1.1, 0xf8fafc, { opacity: 0.88 }); // Atlantic surf foam
      // Jagged easternmost coral-limestone sea cliff headland
      const cliff = 0xd6cbb5;
      const cliffDark = 0xa89f8c;
      b.box(-0.6, 0.5, -2.0, 10.6, 2.2, 6.2, cliffDark);
      b.box(-0.8, 2.7, -2.2, 9.4, 1.4, 5.4, cliff);
      b.box(-0.8, 4.1, -2.2, 9.6, 0.4, 5.5, 0x4d7c0f); // Windswept coastal grass
      // STARK WHITE 1875 RAGGED POINT CORAL-STONE LIGHTHOUSE!
      const white = 0xf8fafc;
      const red = 0xdc2626;
      b.box(0.4, 4.5, -1.5, 2.5, 2.4, 2.5, white);
      b.box(0.4, 6.9, -1.5, 2.1, 2.4, 2.1, white);
      b.box(0.4, 9.3, -1.5, 1.75, 1.8, 1.75, white);
      // Crimson-red gallery deck & glowing Fresnel beacon lantern room
      b.box(0.4, 11.1, -1.5, 2.35, 0.42, 2.35, red);
      b.box(0.4, 11.52, -1.5, 1.35, 1.25, 1.35, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.15 });
      b.box(0.4, 12.77, -1.5, 1.5, 0.65, 1.5, red); // Dome cap
      b.box(0.4, 13.42, -1.5, 0.2, 0.75, 0.2, 0xf8fafc);
      // Historic stone lighthouse keeper's cottage with red roof
      b.box(-3.2, 4.5, -2.2, 2.8, 1.7, 2.4, white);
      b.box(-3.2, 6.2, -2.2, 3.1, 0.65, 2.7, red);
      b.box(-3.2, 5.05, -0.96, 0.75, 0.85, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Windswept coastal seagrape shrubs & offshore Culpepper reef rock
      for (const [sx, sz] of [
        [3.1, -0.4],
        [-4.5, -0.4],
      ]) {
        b.box(sx, 4.5, sz, 1.2, 0.85, 1.1, 0x15803d);
      }
      b.box(4.4, 0.5, 3.6, 1.8, 1.1, 1.5, cliffDark);
      return true;
    }

    case 'bb11mountgayrum': {
      // Sunlit Saint Lucy plantation grounds & green sugarcane rows
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x4d7c0f);
      b.box(0, 0.55, 0.4, 9.6, 0.22, 8.6, 0xe7dec8); // Coral-stone estate yard
      // Warm ochre-and-coral-stone 1703 Mount Gay Distillery House
      const ochre = 0xf59e0b;
      const coral = 0xfef3c7;
      const terra = 0x9a3412;
      const copper = 0xd97706;
      const copperBright = 0xfb923c;
      b.box(-1.6, 0.77, -1.8, 6.4, 3.8, 4.2, coral);
      b.box(-1.6, 4.57, -1.8, 6.8, 0.85, 4.6, terra);
      b.box(-1.6, 5.42, -1.8, 5.2, 0.65, 3.4, 0x7c2d12);
      b.box(-1.6, 0.77, 0.34, 6.4, 0.8, 0.14, ochre); // Estate trim band
      // GLEAMING COPPER POT STILLS & TALL RECTIFICATION COLUMN!
      b.box(3.1, 0.77, -1.8, 1.9, 1.9, 1.9, copper); // Copper pot still kettle
      b.box(3.1, 2.67, -1.8, 1.2, 1.3, 1.2, copperBright); // Swan neck base
      b.box(3.1, 3.97, -1.8, 0.62, 1.5, 0.62, copper); // Swan neck column
      b.box(3.1, 5.47, -1.8, 1.6, 0.35, 0.35, copperBright); // Condenser pipe
      b.box(4.2, 0.77, -1.8, 0.9, 4.8, 0.9, copperBright); // Tall copper column still
      // Stacked pyramid of charred American oak rum aging barrels!
      for (const [bx, by, bz] of [
        [-3.4, 0.77, 2.2],
        [-2.4, 0.77, 2.2],
        [-1.4, 0.77, 2.2],
        [-2.9, 1.57, 2.2],
        [-1.9, 1.57, 2.2],
        [-2.4, 2.37, 2.2],
      ]) {
        b.box(bx, by, bz, 0.82, 0.8, 1.05, 0x78350f);
        b.box(bx, by + 0.25, bz + 0.54, 0.65, 0.3, 0.08, 0x92400e);
      }
      // Historic 1703 coral-filtered limestone spring wellhead on right foreground
      b.box(2.5, 0.77, 2.4, 1.8, 0.95, 1.8, 0xd6cbb5);
      b.box(2.5, 1.55, 2.4, 1.2, 0.22, 1.2, 0x38bdf8, { opacity: 0.88 });
      // Waving green Saint Lucy sugarcane stalks
      for (const [cx, cz] of [
        [-5.3, -2.6],
        [-5.3, 0.5],
        [-5.3, 3.4],
        [5.3, 2.2],
      ]) {
        b.box(cx, 0.55, cz, 0.65, 2.1, 0.65, 0x65a30d);
      }
      return true;
    }

    case 'bb11speightstown': {
      // Calm platinum west-coast Caribbean sea & golden sand beach
      b.box(0, 0, 0, 12.6, 0.5, 11.4, 0x06b6d4);
      b.box(0, 0.48, 2.8, 12.2, 0.14, 4.8, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0.5, -2.2, 12.6, 0.55, 6.4, 0xe7e5e4); // Queen Street waterfront promenade
      // CENTERPIECE: Three-story butter-yellow Georgian-Caribbean Arlington House!
      const yellow = 0xfacc15;
      const white = 0xf8fafc;
      const green = 0x14532d;
      const redRoof = 0xb91c1c;
      b.box(-2.0, 1.05, -2.2, 4.4, 5.2, 3.6, yellow);
      // Wraparound crisp white Georgian timber verandas across 3 stories
      b.box(-2.0, 1.05, -0.1, 4.6, 0.3, 0.85, white);
      b.box(-2.0, 2.8, -0.1, 4.6, 0.3, 0.85, white);
      b.box(-2.0, 4.5, -0.1, 4.6, 0.3, 0.85, white);
      for (const px of [-4.0, -2.6, -1.4, 0.0]) {
        b.box(px, 1.05, 0.24, 0.22, 5.1, 0.22, white);
      }
      // Green louvered jalousie shutters & hipped red roof
      for (const wx of [-3.2, -2.0, -0.8]) {
        b.box(wx, 3.3, -0.36, 0.55, 0.95, 0.14, green);
        b.box(wx, 5.0, -0.36, 0.55, 0.95, 0.14, green);
      }
      b.box(-2.0, 6.25, -2.2, 4.9, 0.85, 4.1, redRoof);
      b.box(-2.0, 7.1, -2.2, 3.3, 0.65, 2.7, 0x991b1b);
      // Flanking pastel coral-stone colonial shop arcades along Queen Street
      b.box(2.8, 1.05, -2.4, 3.6, 3.4, 3.2, 0xfda4af); // Coral pink townhouse
      b.box(2.8, 4.45, -2.4, 3.9, 0.7, 3.5, 0x475569);
      b.box(2.8, 1.2, -0.76, 1.1, 1.5, 0.16, 0x1e293b);
      // Historic Speightstown Esplanade wooden jetty jutting into turquoise sea
      b.box(1.2, 0.92, 2.6, 1.55, 0.26, 4.8, 0x92400e);
      for (const lz of [1.6, 3.2, 4.6]) {
        b.box(0.55, 0.5, lz, 0.2, 0.55, 0.2, 0x78350f);
        b.box(1.85, 0.5, lz, 0.2, 0.55, 0.2, 0x78350f);
      }
      b.box(1.2, 1.18, 4.8, 0.2, 1.2, 0.2, 0x1e293b); // Pier lamp post
      b.box(1.2, 2.38, 4.8, 0.35, 0.35, 0.35, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Calm sailboat offshore & coconut palm
      b.box(-3.6, 0.62, 3.4, 1.8, 0.4, 0.8, 0xf8fafc);
      b.box(-3.6, 1.02, 3.4, 0.14, 2.1, 0.14, 0x78350f);
      b.box(-3.1, 1.65, 3.4, 0.9, 1.25, 0.1, 0xf8fafc);
      b.box(5.1, 1.05, -0.4, 0.3, 3.2, 0.3, 0x78350f);
      b.box(5.1, 4.25, -0.4, 1.75, 0.48, 1.75, 0x16a34a);
      return true;
    }

    case 'bb11garrisonsavannah': {
      // Emerald Garrison Savannah racetrack oval & white rail fence in foreground
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x16a34a);
      b.box(0, 0.55, 3.4, 10.6, 0.12, 2.4, 0xd6d3d1); // Parade path
      for (let rx = -4.8; rx <= 4.8; rx += 1.6) {
        b.box(rx, 0.55, 4.7, 0.18, 0.65, 0.18, 0xf8fafc);
      }
      b.box(0, 1.05, 4.7, 10.0, 0.16, 0.14, 0xf8fafc); // White racetrack rail
      // ICONIC 1804 CRIMSON-BRICK GEORGIAN MAIN GUARD HOUSE!
      const crimson = 0xb91c1c;
      const white = 0xf8fafc;
      const slate = 0x334155;
      b.box(0, 0.55, -1.6, 9.2, 4.0, 4.2, crimson);
      // Recessed white arched colonial arcade along ground floor
      b.box(0, 0.55, 0.55, 9.2, 0.32, 0.9, white);
      for (const ax of [-3.6, -2.2, -0.8, 0.8, 2.2, 3.6]) {
        b.box(ax, 0.87, 0.62, 0.85, 1.65, 0.2, 0x1e293b);
      }
      b.box(0, 4.55, -1.6, 9.6, 0.38, 4.6, white); // Crisp Georgian cornice
      b.box(0, 4.93, -1.6, 9.0, 0.95, 4.0, slate); // Pitched slate roof
      // Bold white neoclassical front pediment
      b.box(0, 4.55, 0.62, 4.6, 1.3, 0.45, white);
      b.box(0, 5.85, 0.62, 2.6, 0.75, 0.42, white);
      // SOARING WHITE-AND-CRIMSON GEORGIAN CLOCK TOWER!
      b.box(0, 5.88, -1.2, 2.6, 2.4, 2.6, crimson);
      b.box(0, 8.28, -1.2, 2.8, 0.35, 2.8, white);
      // Glowing golden Georgian clock face
      b.box(0, 7.05, 0.15, 1.35, 1.35, 0.18, white);
      b.box(0, 7.05, 0.24, 1.0, 1.0, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(0, 7.05, 0.3, 0.14, 0.48, 0.1, 0x1e293b);
      // Open white belfry cupola & weathervane spire
      b.box(0, 8.63, -1.2, 1.9, 1.65, 1.9, white);
      b.box(0, 10.28, -1.2, 1.65, 0.85, 1.65, slate);
      b.box(0, 11.13, -1.2, 0.2, 1.0, 0.2, 0xf59e0b);
      // Rare 17th-century English iron cannons displayed on the Savannah edge
      for (const cx of [-3.2, 3.2]) {
        b.box(cx, 0.67, 2.4, 0.45, 0.45, 1.15, 0x1e293b);
      }
      return true;
    }

    case 'bb11welchmanhallgully': {
      // Deep sunlit collapsed-cave tropical limestone ravine floor & trail
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x166534);
      b.box(0, 0.55, 0.4, 2.4, 0.16, 10.4, 0xd6cbb5); // Coral-stone footpath
      // Steep mossy collapsed-cavern coral-limestone canyon walls on both flanks
      const cave = 0xd6cbb5;
      const caveShade = 0xa89f8c;
      b.box(-4.6, 0.55, -0.5, 3.2, 4.6, 9.6, caveShade);
      b.box(-4.9, 5.15, -0.5, 2.6, 1.8, 9.2, cave);
      b.box(4.6, 0.55, -0.5, 3.2, 4.2, 9.6, caveShade);
      b.box(4.9, 4.75, -0.5, 2.6, 1.7, 9.2, cave);
      // Ancient fused stalactite-stalagmite limestone pillars rising inside the gully!
      for (const [px, pz, ph] of [
        [-2.7, -2.8, 5.6],
        [2.7, -1.4, 5.2],
        [-2.5, 1.6, 4.4],
      ]) {
        b.box(px, 0.55, pz, 1.1, ph, 1.1, cave);
        b.box(px, 0.55 + ph * 0.5, pz, 0.72, ph * 0.45, 0.72, 0xf5f5f4);
      }
      // Rustic wooden footbridge crossing a mossy ravine brook
      b.box(0, 0.52, 2.2, 6.2, 0.16, 1.6, 0x0ea5e9, { opacity: 0.76 });
      b.box(0, 0.92, 2.2, 2.6, 0.24, 2.2, 0x92400e);
      b.box(-1.15, 1.16, 2.2, 0.16, 0.65, 2.2, 0x78350f);
      b.box(1.15, 1.16, 2.2, 0.16, 0.65, 2.2, 0x78350f);
      // Giant golden bamboo clumps & bearded fig canopy with hanging aerial roots
      for (const [bx, by, bz] of [
        [-4.2, 6.95, -2.5],
        [-4.5, 6.95, 1.5],
        [4.2, 6.45, -2.2],
        [4.5, 6.45, 2.0],
      ]) {
        b.box(bx, by, bz, 0.35, 2.4, 0.35, 0xca8a04); // Golden bamboo / fig trunk
        b.box(bx, by + 2.2, bz, 2.1, 1.2, 2.1, 0x15803d);
      }
      // Hanging bearded fig aerial vines draping into the sunlit canyon
      for (const [vx, vz] of [
        [-3.0, -0.2],
        [3.0, 0.8],
      ]) {
        b.box(vx, 3.2, vz, 0.2, 3.6, 0.2, 0x4d7c0f);
      }
      // Playful olive-gold Barbados Green Monkeys perched on canyon ledges!
      for (const [mx, my, mz] of [
        [-2.7, 6.15, -2.8],
        [2.7, 5.75, -1.4],
        [2.1, 1.4, 3.6],
      ]) {
        b.box(mx, my, mz, 0.52, 0.62, 0.45, 0xa3a322);
        b.box(mx, my + 0.62, mz, 0.42, 0.38, 0.42, 0xca8a04);
      }
      return true;
    }

    // ==========================================
    // 🇱🇨 SAINT LUCIA (+8)
    // ==========================================
    case 'lc11castriescathedral': {
      // Sunlit cobblestone Derek Walcott Square in central Castries
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0xd6d3d1);
      b.box(3.4, 0.55, 2.6, 4.6, 0.18, 4.6, 0x16a34a); // Square park lawn
      // Warm sandstone-and-cream 1897 Cathedral of the Immaculate Conception
      const sand = 0xe7dec8;
      const stone = 0xd6c4a0;
      const redRoof = 0xb91c1c;
      const cobalt = 0x2563eb;
      b.box(-1.6, 0.55, -1.4, 6.2, 4.4, 6.4, sand);
      b.box(-1.6, 4.95, -1.4, 6.6, 0.75, 6.8, redRoof);
      b.box(-1.6, 5.7, -1.4, 4.6, 0.75, 6.2, 0x991b1b);
      // Vibrant Dunstan St. Omer cobalt-and-gold rose window & carved doorway
      b.box(-1.6, 0.75, 1.86, 1.45, 2.1, 0.18, 0x451a03);
      b.box(-1.6, 3.6, 1.86, 1.25, 1.25, 0.16, cobalt, { emissive: 0x3b82f6, emissiveIntensity: 0.65 });
      b.box(-1.6, 3.6, 1.94, 0.55, 0.55, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      // Grand square Romanesque louvered clock bell tower on front-left corner
      b.box(-4.2, 0.55, 0.9, 2.5, 7.6, 2.5, stone);
      b.box(-4.2, 8.15, 0.9, 2.7, 0.38, 2.7, sand);
      // Louvered belfry arches & glowing golden clock face
      b.box(-4.2, 5.1, 2.2, 1.15, 1.15, 0.16, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(-4.2, 6.8, 2.2, 0.9, 1.2, 0.16, 0x1e293b);
      b.box(-4.2, 8.53, 0.9, 2.2, 1.25, 2.2, redRoof);
      b.box(-4.2, 9.78, 0.9, 1.2, 0.95, 1.2, 0x991b1b);
      b.box(-4.2, 10.73, 0.9, 0.22, 1.15, 0.22, 0xf59e0b); // Spire cross
      // Iconic 400-year-old giant Saman rain tree shading Derek Walcott Square!
      b.box(3.4, 0.73, 2.5, 1.05, 3.1, 1.05, 0x78350f); // Massive gnarled trunk
      b.box(3.4, 3.83, 2.5, 4.6, 1.25, 4.4, 0x15803d); // Broad umbrella rain-tree canopy
      b.box(3.4, 5.08, 2.5, 3.2, 0.85, 3.0, 0x22c55e);
      // Nobel Laureate monument bust plinth beneath the Saman tree
      b.box(1.5, 0.73, 3.8, 0.75, 1.05, 0.75, 0xf8fafc);
      return true;
    }

    case 'lc11tetpaultrail': {
      // Sapphire Caribbean sea horizon along back edge & rising emerald UNESCO volcanic ridge
      b.box(0, 0, 0, 12.6, 0.5, 11.4, 0x0284c7);
      b.box(0, 0.5, 1.2, 12.2, 1.2, 8.2, 0x166534);
      b.box(0.8, 1.7, 0.0, 9.6, 1.5, 6.2, 0x15803d);
      b.box(1.4, 3.2, -1.0, 6.6, 1.6, 4.2, 0x16a34a);
      // Iconic twin miniature Piton volcanic spire silhouettes across the horizon!
      b.box(-4.1, 0.5, -4.4, 2.2, 2.2, 2.0, 0x14532d);
      b.box(-4.1, 2.7, -4.4, 1.4, 2.0, 1.3, 0x166534);
      b.box(-4.1, 4.7, -4.4, 0.65, 1.3, 0.65, 0x15803d);
      b.box(-1.5, 0.5, -4.6, 1.9, 1.9, 1.8, 0x14532d);
      b.box(-1.5, 2.4, -4.6, 1.15, 1.7, 1.1, 0x166534);
      b.box(-1.5, 4.1, -4.6, 0.55, 1.0, 0.55, 0x15803d);
      // LEGENDARY "STAIRWAY TO HEAVEN" wooden ridge steps climbing to the summit!
      for (let s = 0; s < 8; s++) {
        b.box(0.5 + s * 0.25, 1.7 + s * 0.52, 3.8 - s * 0.62, 1.55, 0.34, 0.65, 0xb45309);
      }
      // Summit timber lookout gazebo at the crest of Tet Paul ridge
      b.box(2.2, 4.8, -1.2, 3.0, 0.3, 2.8, 0x92400e);
      for (const [gx, gz] of [
        [0.9, -2.3],
        [3.5, -2.3],
        [0.9, -0.1],
        [3.5, -0.1],
      ]) {
        b.box(gx, 5.1, gz, 0.24, 2.1, 0.24, 0x78350f);
      }
      b.box(2.2, 7.2, -1.2, 3.4, 0.65, 3.2, 0xd97706); // Woven thatch roof
      b.box(2.2, 7.85, -1.2, 2.0, 0.55, 1.9, 0xb45309);
      // Traditional woven-thatch Kweyol cassava house on lower terrace
      b.box(-3.6, 1.7, 2.2, 2.2, 1.45, 2.0, 0x92400e);
      b.box(-3.6, 3.15, 2.2, 2.6, 0.7, 2.4, 0xca8a04);
      // Crimson hibiscus & organic pineapple garden terraces
      for (const [hx, hz, col] of [
        [-1.8, 3.8, 0xdc2626],
        [3.6, 3.2, 0xec4899],
        [-4.5, 0.4, 0xfacc15],
      ]) {
        b.box(hx, 1.7, hz, 0.75, 0.75, 0.75, 0x15803d);
        b.box(hx, 2.45, hz, 0.4, 0.38, 0.4, col);
      }
      return true;
    }

    case 'lc11moulesachique': {
      // Dual-ocean divide: deep cobalt Atlantic Ocean (left) vs calm turquoise Caribbean Sea (right)!
      b.box(-3.2, 0, 0, 6.4, 0.5, 11.4, 0x1d4ed8); // Atlantic Ocean
      b.box(3.2, 0, 0, 6.4, 0.5, 11.4, 0x06b6d4); // Caribbean Sea
      b.box(-3.5, 0.52, 2.4, 4.2, 0.2, 0.9, 0xf8fafc, { opacity: 0.85 }); // Atlantic surf foam
      // Steep emerald volcanic headland jutting south into the channel
      b.box(0, 0.5, -1.0, 7.2, 1.8, 7.6, 0x44403c);
      b.box(0, 2.3, -1.2, 6.2, 1.6, 6.4, 0x15803d);
      b.box(0, 3.9, -1.4, 4.8, 1.2, 4.8, 0x16a34a);
      // 1912 MOULE À CHIQUE LIGHTHOUSE (227 m above sea level!)
      const white = 0xf8fafc;
      const red = 0xdc2626;
      b.box(0, 5.1, -1.4, 3.2, 0.45, 3.2, 0xd6d3d1); // Signal wall platform
      b.box(0, 5.55, -1.4, 2.1, 2.6, 2.1, white);
      b.box(0, 8.15, -1.4, 1.75, 2.2, 1.75, white);
      b.box(0, 7.2, -1.4, 2.16, 0.65, 2.16, red); // Bold crimson band
      b.box(0, 10.35, -1.4, 2.2, 0.4, 2.2, red); // Lantern gallery
      b.box(0, 10.75, -1.4, 1.3, 1.2, 1.3, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.15 }); // Glowing beacon
      b.box(0, 11.95, -1.4, 1.4, 0.65, 1.4, red);
      b.box(0, 12.6, -1.4, 0.2, 0.75, 0.2, white);
      // Low whitewashed signal keeper's station wall
      b.box(-2.0, 5.1, -2.4, 1.4, 1.2, 1.6, white);
      b.box(-2.0, 6.3, -2.4, 1.6, 0.45, 1.8, red);
      // Protected twin Maria Islands rock silhouettes offshore!
      b.box(4.4, 0.5, 3.8, 1.8, 1.1, 1.4, 0x15803d);
      b.box(4.4, 1.6, 3.8, 0.9, 0.55, 0.8, 0x16a34a);
      b.box(2.5, 0.5, 4.5, 1.1, 0.75, 0.9, 0x166534);
      return true;
    }

    case 'lc11anselaraye': {
      // Calm turquoise west-coast cove & curving golden beachfront
      b.box(0, 0, 0, 12.6, 0.5, 11.4, 0x06b6d4);
      b.box(0, 0.48, 2.6, 12.2, 0.14, 5.2, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0.5, -2.4, 12.6, 0.55, 6.4, 0xfde68a); // Golden cove sand
      // Green hillside backdrop behind the fishing village
      b.box(0, 1.05, -4.8, 12.4, 2.4, 1.8, 0x15803d);
      // POSTCARD ROW OF VIBRANT PASTEL FRENCH-CREOLE GINGERBREAD COTTAGES!
      const cottages: [number, number, number][] = [
        [-4.2, 0x34d399, 0xb91c1c], // Mint green
        [-1.4, 0xf472b6, 0x475569], // Flamingo pink
        [1.4, 0xfacc15, 0x0f766e], // Sunshine yellow
        [4.2, 0x38bdf8, 0x9a3412], // Sky blue
      ];
      for (const [cx, wall, roof] of cottages) {
        b.box(cx, 1.05, -2.2, 2.35, 2.55, 2.3, wall);
        b.box(cx, 3.6, -2.2, 2.65, 0.65, 2.65, roof);
        b.box(cx, 4.25, -2.2, 1.6, 0.5, 2.3, roof);
        // Crisp white gingerbread porch trim & shaded doorway
        b.box(cx, 2.55, -0.92, 2.45, 0.24, 0.55, 0xf8fafc);
        b.box(cx, 1.15, -1.0, 0.75, 1.35, 0.14, 0x1e293b);
        b.box(cx + 0.65, 1.7, -1.0, 0.52, 0.72, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Friday Fish Fry glowing coal pots along Front Street
      for (const gx of [-2.8, 0.0, 2.8]) {
        b.box(gx, 1.05, 0.1, 0.75, 0.65, 0.55, 0x475569);
        b.box(gx, 1.7, 0.1, 0.5, 0.18, 0.35, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      }
      // Brightly painted Saint Lucian wooden pirogue fishing canoes on the golden sand!
      b.box(-3.1, 0.66, 2.2, 2.5, 0.36, 0.76, 0xef4444);
      b.box(0.4, 0.66, 2.8, 2.6, 0.36, 0.76, 0x2563eb);
      b.box(3.6, 0.66, 2.1, 2.4, 0.36, 0.76, 0x10b981);
      // Coconut palms framing Anse la Raye cove
      for (const [px, pz] of [
        [-5.4, 0.0],
        [5.4, 0.0],
      ]) {
        b.box(px, 1.05, pz, 0.3, 3.2, 0.3, 0x78350f);
        b.box(px, 4.25, pz, 1.75, 0.48, 1.75, 0x16a34a);
      }
      return true;
    }

    case 'lc11laboriebay': {
      // Crystal turquoise reef-sheltered lagoon & vibrant offshore coral reef strip
      b.box(0, 0, 0, 12.6, 0.5, 11.4, 0x0ea5e9);
      b.box(0, 0.48, 2.2, 12.2, 0.14, 6.0, 0x2dd4bf, { opacity: 0.78 });
      // Colorful offshore coral reef bar & gentle white wave line
      b.box(-2.4, 0.5, 4.6, 3.8, 0.26, 0.85, 0xf97316, { opacity: 0.85 });
      b.box(2.6, 0.5, 4.6, 3.6, 0.26, 0.85, 0xa855f7, { opacity: 0.85 });
      b.box(0, 0.64, 5.2, 11.4, 0.16, 0.5, 0xf8fafc, { opacity: 0.85 });
      // Crescent pale golden beach & lush green Laborie village hillside
      b.box(0, 0.5, -2.8, 12.6, 0.55, 5.4, 0xfef3c7);
      b.box(0, 1.05, -4.4, 12.2, 1.4, 2.2, 0x166534);
      // Traditional wooden Laborie fishing jetty & moored painted boats
      b.box(1.8, 0.92, 1.4, 1.4, 0.25, 4.8, 0x92400e);
      for (const pz of [0.2, 1.8, 3.4]) {
        b.box(1.25, 0.5, pz, 0.18, 0.5, 0.18, 0x78350f);
        b.box(2.35, 0.5, pz, 0.18, 0.5, 0.18, 0x78350f);
      }
      b.box(3.8, 0.62, 2.1, 2.1, 0.35, 0.75, 0xfacc15);
      b.box(-1.6, 0.62, 2.5, 2.2, 0.35, 0.75, 0x3b82f6);
      // Charming white-walled Laborie village church spire nestled behind the palms
      b.box(-2.8, 1.05, -3.1, 2.8, 2.2, 2.2, 0xf8fafc);
      b.box(-2.8, 3.25, -3.1, 3.0, 0.6, 2.4, 0xb91c1c);
      b.box(-3.8, 3.25, -2.5, 1.0, 2.1, 1.0, 0xf8fafc);
      b.box(-3.8, 5.35, -2.5, 0.75, 0.9, 0.75, 0x991b1b);
      b.box(-3.8, 6.25, -2.5, 0.16, 0.65, 0.16, 0xf59e0b);
      // Sculpted leaning coconut palms curving gracefully over the sand!
      for (const [px, pz, dir] of [
        [-4.8, -0.8, 1],
        [4.6, -1.0, -1],
        [0.0, -1.4, 1],
      ]) {
        for (let s = 0; s < 4; s++) {
          b.box(px + dir * s * 0.22, 1.05 + s * 0.85, pz + s * 0.2, 0.3, 0.9, 0.3, 0x78350f);
        }
        b.box(px + dir * 0.88, 4.45, pz + 0.8, 1.9, 0.5, 1.9, 0x16a34a);
      }
      return true;
    }

    case 'lc11grosisletparty': {
      // Lively Friday-night Dauphin & Marie Therese crossroads in Gros Islet
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x1e293b); // Twilight village asphalt
      b.box(0, 0.55, 0, 4.6, 0.12, 11.2, 0x334155); // Dance street centerline
      // Colorful two-story Creole timber townhouses with wooden balconies flanking both sides!
      const leftHouses: [number, number, number][] = [
        [-3.0, 0xf43f5e, 0x9f1239], // Coral red
        [1.4, 0x14b8a6, 0x0f766e], // Caribbean turquoise
      ];
      for (const [hz, wall, roof] of leftHouses) {
        b.box(-4.2, 0.55, hz, 3.2, 4.4, 3.6, wall);
        b.box(-4.2, 4.95, hz, 3.5, 0.65, 3.9, roof);
        b.box(-2.4, 2.75, hz, 0.75, 0.26, 3.6, 0xf8fafc); // Overhanging timber balcony
        b.box(-2.55, 3.55, hz, 0.14, 0.95, 1.3, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      const rightHouses: [number, number, number][] = [
        [-3.0, 0xfacc15, 0xb45309], // Sunny yellow
        [1.4, 0x38bdf8, 0x0369a1], // Sky blue
      ];
      for (const [hz, wall, roof] of rightHouses) {
        b.box(4.2, 0.55, hz, 3.2, 4.4, 3.6, wall);
        b.box(4.2, 4.95, hz, 3.5, 0.65, 3.9, roof);
        b.box(2.4, 2.75, hz, 0.75, 0.26, 3.6, 0xf8fafc);
        b.box(2.55, 3.55, hz, 0.14, 0.95, 1.3, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      }
      // GLOWING MULTICOLORED CARNIVAL FESTOON LIGHTS crisscrossing overhead!
      const colors = [0xfef08a, 0xf472b6, 0x38bdf8, 0x4ade80, 0xf97316];
      for (let i = 0; i < 5; i++) {
        const lx = -2.0 + i * 1.0;
        b.box(lx, 4.5, -2.5, 0.3, 0.3, 0.3, colors[i], { emissive: colors[i], emissiveIntensity: 1.15 });
        b.box(lx, 4.5, 1.5, 0.3, 0.3, 0.3, colors[(i + 2) % 5], { emissive: colors[(i + 2) % 5], emissiveIntensity: 1.15 });
      }
      // Towering Caribbean sound-system speaker stacks pulsing warm magenta/gold!
      for (const sx of [-1.7, 1.7]) {
        b.box(sx, 0.67, -4.4, 1.3, 3.2, 1.2, 0x0f172a);
        b.box(sx, 1.3, -3.76, 0.85, 0.85, 0.12, 0xd946ef, { emissive: 0xc026d3, emissiveIntensity: 0.95 });
        b.box(sx, 2.6, -3.76, 0.85, 0.85, 0.12, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      }
      // Smoky Jump-Up street-food grill & joyful dancing figures
      b.box(0, 0.67, 4.1, 1.8, 0.75, 0.9, 0x475569);
      b.box(0, 1.42, 4.1, 1.3, 0.2, 0.55, 0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.95 });
      for (const [dx, dz, col] of [
        [-0.8, -0.6, 0xef4444],
        [0.9, 0.2, 0x22c55e],
        [-0.3, 1.6, 0x3b82f6],
        [0.7, -2.0, 0xfacc15],
      ]) {
        b.box(dx, 0.67, dz, 0.42, 0.95, 0.42, col);
        b.box(dx, 1.62, dz, 0.34, 0.34, 0.34, 0x78350f);
      }
      return true;
    }

    case 'lc11denneryoverlook': {
      // Foaming turquoise Atlantic ocean & offshore rocky Dennery Island
      b.box(0, 0, 0, 12.6, 0.5, 11.4, 0x0369a1);
      b.box(0, 0.48, 2.6, 12.2, 0.16, 4.8, 0x06b6d4, { opacity: 0.78 });
      b.box(3.8, 0.5, 3.8, 2.2, 1.3, 1.8, 0x57534e); // Rocky Dennery Island
      b.box(3.8, 1.8, 3.8, 1.6, 0.5, 1.2, 0x15803d);
      b.box(3.8, 0.62, 2.7, 3.0, 0.22, 0.7, 0xf8fafc, { opacity: 0.86 }); // Crashing surf
      // Steep verdant Mabouya & Dennery rainforest cliffs rising inland
      b.box(-1.2, 0.5, -2.0, 10.4, 2.2, 6.2, 0x14532d);
      b.box(-1.8, 2.7, -2.8, 8.6, 2.0, 4.6, 0x166534);
      // Sparkling Errard forest waterfall stream rushing down the green ridge
      b.box(1.6, 0.6, 0.5, 0.9, 3.8, 0.45, 0x7dd3fc, { opacity: 0.85 });
      // Three towering rainforest gommier trees with elevated timber zip-line canopy platforms!
      const platforms: [number, number, number, number][] = [
        [-4.2, 4.7, -3.2, 4.4],
        [0.4, 4.7, -3.6, 4.0],
        [3.6, 2.7, -1.0, 4.2],
      ];
      for (const [tx, ty, tz, th] of platforms) {
        b.box(tx, ty, tz, 0.5, th, 0.5, 0x78350f);
        b.box(tx, ty + th - 1.2, tz, 2.1, 0.26, 2.1, 0xb45309); // Elevated timber zip platform
        b.box(tx, ty + th, tz, 2.6, 1.15, 2.6, 0x15803d); // Lush gommier crown
        b.box(tx, ty + th + 1.1, tz, 1.6, 0.7, 1.6, 0x22c55e);
      }
      // Taut aerial zip-line cable spanning between canopy platforms + bright zip-line rider!
      for (let i = 0; i < 6; i++) {
        b.box(-3.6 + i * 0.72, 7.9 - i * 0.08, -3.25 - i * 0.06, 0.78, 0.1, 0.1, 0xe2e8f0);
      }
      for (let i = 0; i < 5; i++) {
        b.box(1.0 + i * 0.55, 7.45 - i * 0.36, -3.1 + i * 0.48, 0.62, 0.1, 0.1, 0xe2e8f0);
      }
      // Zip-line explorer gliding mid-air in bright crimson harness!
      b.box(-1.6, 7.2, -3.4, 0.45, 0.65, 0.4, 0xef4444);
      b.box(-1.6, 7.85, -3.4, 0.34, 0.34, 0.34, 0xfacc15);
      return true;
    }

    case 'lc11latillefalls': {
      // Secluded emerald Micoud swimming basin & shaded rainforest valley
      b.box(0, 0, 0, 12.6, 0.55, 11.4, 0x14532d);
      b.box(0, 0.52, 1.8, 7.8, 0.18, 5.8, 0x0d9488, { opacity: 0.85 }); // Emerald plunge pool
      // Dark volcanic basalt cliff amphitheater wrapping the back of the glen
      const basalt = 0x292524;
      const basaltMoss = 0x44403c;
      b.box(0, 0.55, -3.2, 10.6, 3.6, 3.8, basalt);
      b.box(0, 4.15, -3.6, 9.4, 2.8, 3.0, basaltMoss);
      b.box(-4.6, 0.55, -0.8, 2.8, 3.2, 5.6, basaltMoss);
      b.box(4.6, 0.55, -0.8, 2.8, 3.0, 5.6, basalt);
      b.box(0, 6.95, -3.6, 9.6, 0.55, 3.1, 0x15803d); // Forest ridge crest
      // SPARKLING 10 m LATILLE WATERFALL plunging down dark volcanic rock!
      b.box(0, 0.7, -1.2, 2.1, 6.3, 0.5, 0x7dd3fc, { opacity: 0.88 });
      b.box(0, 0.75, -0.95, 1.35, 6.1, 0.25, 0xf0f9ff, { opacity: 0.94 });
      b.box(0, 0.68, -0.1, 3.2, 0.45, 1.4, 0xffffff, { opacity: 0.82 }); // Mist foam
      // Charming arched golden-tan BAMBOO FOOTBRIDGE crossing the outflow brook!
      const bamboo = 0xd97706;
      const bambooLight = 0xfbbf24;
      b.box(0, 0.95, 3.6, 4.8, 0.24, 1.4, bamboo);
      b.box(0, 1.19, 3.6, 2.4, 0.16, 1.4, bambooLight);
      for (const bx of [-2.0, -0.8, 0.8, 2.0]) {
        b.box(bx, 0.95, 2.95, 0.16, 0.95, 0.16, bambooLight);
        b.box(bx, 0.95, 4.25, 0.16, 0.95, 0.16, bambooLight);
      }
      b.box(0, 1.75, 2.95, 4.4, 0.14, 0.14, bambooLight);
      b.box(0, 1.75, 4.25, 4.4, 0.14, 0.14, bambooLight);
      // Tropical fruit sanctuary: cocoa trees with golden pods, scarlet torch ginger & boulders
      for (const [tx, ty, tz] of [
        [-4.2, 7.5, -3.8],
        [4.2, 7.5, -3.8],
        [-4.5, 3.75, 1.2],
        [4.5, 3.55, 1.2],
      ]) {
        b.box(tx, ty, tz, 0.36, 1.8, 0.36, 0x78350f);
        b.box(tx, ty + 1.7, tz, 1.9, 1.25, 1.9, 0x16a34a);
        b.box(tx + 0.35, ty + 1.1, tz + 0.35, 0.28, 0.38, 0.28, 0xfacc15); // Golden cocoa pod
      }
      for (const [fx, fz, col] of [
        [-3.4, 4.1, 0xdc2626],
        [3.4, 4.1, 0xf97316],
        [-2.8, 1.8, 0xec4899],
      ]) {
        b.box(fx, 0.55, fz, 0.65, 0.85, 0.65, 0x15803d);
        b.box(fx, 1.4, fz, 0.36, 0.48, 0.36, col);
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
