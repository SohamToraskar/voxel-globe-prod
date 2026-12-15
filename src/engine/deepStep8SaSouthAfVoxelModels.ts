import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 8 — Uruguay (+8), Venezuela (+8), Botswana (+8), Zimbabwe (+8) = 32 models
export function buildDeepStep8SaSouthAfVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇺🇾 URUGUAY (+8)
    // ==========================================
    case 'uy8lagunagarzonbridge': {
      // Shimmering turquoise-blue Laguna Garzón coastal waters
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 0, 12.8, 0.1, 10.8, 0x38bdf8, { opacity: 0.72 });
      // Golden Atlantic sandbar banks & dunes on east/west approaches
      b.box(-5.9, 0.55, 0, 2.0, 1.35, 10.6, 0xfde68a);
      b.box(5.9, 0.55, 0, 2.0, 1.35, 10.6, 0xfde68a);
      b.box(-5.8, 1.9, -3.2, 1.8, 0.65, 3.2, 0x65a30d); // coastal dune scrub
      b.box(5.8, 1.9, 3.2, 1.8, 0.65, 3.2, 0x65a30d);
      const concrete = 0xe2e8f0;
      const road = 0x475569;
      const rail = 0xf8fafc;
      // Straight coastal highway approaches linking into the iconic circular ring
      b.box(-4.85, 2.05, 0, 3.4, 0.42, 1.45, concrete);
      b.box(-4.85, 2.47, 0, 3.4, 0.08, 1.05, road);
      b.box(4.85, 2.05, 0, 3.4, 0.42, 1.45, concrete);
      b.box(4.85, 2.47, 0, 3.4, 0.08, 1.05, road);
      // Iconic Rafael Viñoly CIRCULAR RING VIADUCT (16 radial segments forming a smooth floating ring!)
      const ringRadius = 3.15;
      const segments = 16;
      for (let i = 0; i < segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const rx = Math.cos(a) * ringRadius;
        const rz = Math.sin(a) * ringRadius;
        // Elevated concrete ring deck & asphalt lane
        b.box(rx, 2.05, rz, 1.45, 0.44, 1.45, concrete);
        b.box(rx, 2.49, rz, 1.08, 0.08, 1.08, road);
        // Inner & outer pedestrian boardwalk rims
        b.box(Math.cos(a) * (ringRadius + 0.68), 2.49, Math.sin(a) * (ringRadius + 0.68), 0.32, 0.28, 0.32, rail);
        b.box(Math.cos(a) * (ringRadius - 0.68), 2.49, Math.sin(a) * (ringRadius - 0.68), 0.32, 0.28, 0.32, rail);
        // Slender cylindrical concrete piers plunging into the lagoon every 2 segments
        if (i % 2 === 0) {
          b.box(rx, 0.55, rz, 0.44, 1.52, 0.44, 0xcbd5e1);
        }
        // Glowing architectural coastal bridge lamps around the ring
        if (i % 4 === 0) {
          const lx = Math.cos(a) * (ringRadius + 0.58);
          const lz = Math.sin(a) * (ringRadius + 0.58);
          b.box(lx, 2.75, lz, 0.14, 0.8, 0.14, 0x334155);
          b.box(lx, 3.55, lz, 0.28, 0.28, 0.28, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
        }
      }
      // Small white-sailed catamaran gliding peacefully beside the hollow lagoon center
      b.box(0.0, 0.62, 0.2, 1.15, 0.24, 0.55, 0xf8fafc);
      b.box(0.0, 0.86, 0.2, 0.12, 1.35, 0.12, 0x475569);
      b.box(0.28, 1.15, 0.2, 0.52, 0.95, 0.08, 0xef4444);
      return true;
    }

    case 'uy8puntadeldiabloshacks': {
      // Wild Atlantic turquoise surf & golden Playa de los Pescadores sand
      b.box(0, 0, 0, 13.2, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 2.8, 12.6, 0.14, 5.4, 0x22d3ee, { opacity: 0.72 });
      b.box(0, 0.62, 1.1, 12.4, 0.12, 0.8, 0xf8fafc, { opacity: 0.85 }); // foaming Atlantic breaker
      // Sweeping golden beach & weathered granite headland rising behind
      b.box(0, 0.55, -1.6, 12.6, 0.55, 6.8, 0xfde68a);
      b.box(-3.6, 1.1, -3.2, 5.2, 1.35, 4.0, 0x78716c);
      b.box(3.4, 1.1, -3.0, 4.8, 1.05, 3.8, 0x64748b);
      b.box(0.2, 1.1, -3.8, 4.4, 1.15, 3.2, 0x854d0e);
      // Iconic colorful bohemian timber surf shacks perched on stilts along the Rocha headland!
      const shacks: [number, number, number, number, number][] = [
        [-4.2, 2.45, -3.0, 0x06b6d4, 0xe11d48], // vibrant turquoise cabin with coral roof
        [-1.3, 2.25, -3.4, 0xfacc15, 0x0284c7], // sunlit yellow surf shack with cobalt roof
        [1.7, 2.25, -3.2, 0xf97316, 0xfef3c7], // terracotta-orange cabaña with cream tin roof
        [4.2, 2.15, -2.6, 0x22c55e, 0x92400e], // sea-green artisan shack with timber roof
      ];
      for (const [sx, sy, sz, wallCol, roofCol] of shacks) {
        // Timber stilts & porch deck
        b.box(sx - 0.75, sy - 0.45, sz + 0.75, 0.2, 0.55, 0.2, 0x78350f);
        b.box(sx + 0.75, sy - 0.45, sz + 0.75, 0.2, 0.55, 0.2, 0x78350f);
        b.box(sx, sy, sz + 0.2, 2.25, 0.22, 2.2, 0x92400e);
        // Painted wood-plank shack walls & glowing warm window
        b.box(sx, sy + 0.22, sz, 1.95, 1.45, 1.65, wallCol);
        b.box(sx, sy + 0.72, sz + 0.86, 0.62, 0.52, 0.1, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
        // Pitched corrugated beach roof
        b.box(sx, sy + 1.67, sz, 2.25, 0.36, 1.95, roofCol);
        b.box(sx, sy + 2.03, sz, 1.55, 0.28, 1.45, roofCol);
      }
      // Colorful leaning surfboards planted outside the beach shacks
      for (const [bx, bz, col] of [[-2.6, -1.6, 0xec4899], [-2.2, -1.5, 0x38bdf8], [2.9, -1.4, 0xfacc15]]) {
        b.box(bx, 1.1, bz, 0.26, 1.35, 0.12, col);
      }
      // Traditional painted wooden fishing boats pulled onto the golden sand
      b.box(-2.4, 1.1, 0.15, 2.1, 0.46, 0.85, 0x2563eb);
      b.box(-2.4, 1.45, 0.15, 1.7, 0.18, 0.62, 0xfef08a);
      b.box(2.2, 1.1, 0.25, 2.2, 0.48, 0.88, 0xdc2626);
      b.box(2.2, 1.46, 0.25, 1.8, 0.18, 0.64, 0xf8fafc);
      return true;
    }

    case 'uy8fortalezasantateresa': {
      // Coastal grassy granite hilltop inside Parque Nacional Santa Teresa
      b.box(0, 0, 0, 13.2, 0.65, 11.8, 0x15803d);
      b.box(0, 0.65, 0, 11.4, 0.85, 10.0, 0x65a30d);
      const granite = 0x78716c;
      const ashlar = 0xa8a29e;
      const darkStone = 0x57534e;
      // Massive pentagonal/star curtain ramparts (Vauban colonial fortress!)
      b.box(0, 1.5, 0, 6.8, 1.95, 6.4, granite);
      b.box(0, 1.5, 0, 5.4, 2.02, 5.0, 0x84cc16); // sunken grassy inner parade courtyard
      // Five iconic projecting arrow-shaped STAR BASTIONS around the perimeter!
      const bastionCoords: [number, number][] = [
        [0.0, -4.1],   // north bastion
        [3.9, -1.3],   // northeast bastion
        [2.6, 3.6],    // southeast bastion
        [-2.6, 3.6],   // southwest bastion
        [-3.9, -1.3],  // northwest bastion
      ];
      for (const [bx, bz] of bastionCoords) {
        b.box(bx, 1.5, bz, 2.2, 2.15, 2.2, ashlar);
        b.box(bx, 3.65, bz, 2.35, 0.28, 2.35, darkStone); // granite parapet coping
        // Cylindrical stone sentry garita (watchbox) & black iron colonial cannon on each bastion
        b.box(bx * 1.08, 3.93, bz * 1.08, 0.62, 0.95, 0.62, ashlar);
        b.box(bx * 1.08, 4.88, bz * 1.08, 0.72, 0.35, 0.72, 0xb45309);
        b.box(bx * 0.88, 3.93, bz * 0.88, 0.32, 0.34, 0.95, 0x1e293b);
      }
      // Restored stone garrison barracks, powder magazine & colonial chapel inside courtyard
      b.box(-1.2, 1.95, -0.8, 2.4, 1.55, 1.6, 0xe7e5e4);
      b.box(-1.2, 3.5, -0.8, 2.6, 0.55, 1.8, 0xc2410c); // red terracotta tile roof
      b.box(1.5, 1.95, 0.6, 1.9, 1.35, 2.1, 0xd6d3d1);
      b.box(1.5, 3.3, 0.6, 2.1, 0.5, 2.3, 0xb45309);
      // Arched fortress gatehouse & timber drawbridge on the front wall
      b.box(0, 1.5, 3.35, 1.8, 2.45, 0.8, ashlar);
      b.box(0, 1.6, 3.8, 1.05, 1.45, 0.25, 0x78350f);
      b.box(0, 1.5, 4.5, 1.25, 0.25, 1.4, 0x92400e);
      // Flagpole flying Uruguay's sun-and-stripes banner
      b.box(0, 3.95, -3.5, 0.14, 2.5, 0.14, 0xf8fafc);
      b.box(0.65, 5.7, -3.5, 1.15, 0.65, 0.1, 0x38bdf8);
      b.box(0.32, 6.02, -3.48, 0.36, 0.32, 0.12, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      // Surrounding Santa Teresa coastal pine grove
      for (const [px, pz] of [[-5.4, 3.8], [5.4, 3.5], [-5.2, -3.8], [5.2, -3.6]]) {
        b.box(px, 1.5, pz, 0.42, 1.75, 0.42, 0x78350f);
        b.box(px, 3.0, pz, 1.85, 1.15, 1.85, 0x166534);
      }
      return true;
    }

    case 'uy8termasdeldayman': {
      // Lush Salto parkland along the Daymán River
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x16a34a);
      b.box(0, 0.6, 0, 11.6, 0.25, 10.2, 0xe7e5e4); // sunlit travertine thermal promenade
      // Terraced glowing 46 °C turquoise geothermal pools fed by the Guaraní Aquifer!
      b.box(-1.8, 0.85, 1.2, 6.4, 0.55, 5.2, 0xd6d3d1); // lower grand thermal basin rim
      b.box(-1.8, 1.12, 1.2, 5.7, 0.32, 4.5, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.55 });
      b.box(3.4, 0.85, 1.8, 3.4, 0.55, 3.8, 0xd6d3d1); // warm plunge pool
      b.box(3.4, 1.12, 1.8, 2.8, 0.32, 3.2, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.65 });
      // Upper elevated stone cascade pool & artesian rock geyser!
      b.box(-1.2, 0.85, -2.8, 5.6, 1.65, 3.2, 0x78716c);
      b.box(-1.2, 2.32, -2.8, 4.6, 0.28, 2.2, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.7 });
      // Cascading mineral waterfall curtain spilling into the lower pool
      b.box(-1.2, 1.42, -1.15, 2.8, 1.12, 0.36, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.55, opacity: 0.88 });
      // Rising translucent geothermal steam clouds floating above the hot pools!
      for (const [sx, sy, sz, sw] of [[-2.6, 1.75, 1.6, 1.4], [-0.4, 2.35, 0.6, 1.65], [3.2, 1.85, 1.8, 1.2], [-1.2, 3.05, -2.6, 1.8]]) {
        b.box(sx, sy, sz, sw, 0.75, sw * 0.85, 0xf8fafc, { opacity: 0.45 });
        b.box(sx + 0.2, sy + 0.75, sz - 0.1, sw * 0.7, 0.55, sw * 0.65, 0xf8fafc, { opacity: 0.32 });
      }
      // Terracotta-roofed Uruguayan thermal bathhouse pavilion on back-right
      b.box(3.8, 0.85, -2.6, 3.2, 1.85, 2.6, 0xfef3c7);
      b.box(3.8, 2.7, -2.6, 3.6, 0.65, 3.0, 0xc2410c);
      b.box(3.8, 1.45, -1.26, 1.6, 0.85, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Tall tropical palm trees shading the Daymán thermal terraces
      for (const [px, pz] of [[-5.0, -3.6], [-4.8, 3.6], [5.2, 3.6], [0.8, -4.4]]) {
        b.box(px, 0.85, pz, 0.38, 3.2, 0.38, 0x92400e);
        b.box(px, 4.0, pz, 2.1, 0.48, 0.65, 0x15803d);
        b.box(px, 4.0, pz, 0.65, 0.48, 2.1, 0x16a34a);
      }
      return true;
    }

    case 'uy8quebradadeloscuervos': {
      // Deep winding Yerbal Chico creek along the lush emerald ravine floor
      b.box(0, 0, 0, 13.2, 0.55, 11.8, 0x14532d);
      b.box(0.2, 0.52, 0.0, 2.3, 0.14, 11.2, 0x0284c7);
      b.box(0.2, 0.62, 0.4, 1.4, 0.1, 10.6, 0x38bdf8, { opacity: 0.75 });
      // Steep 100 m emerald-draped basalt canyon walls rising on BOTH flanks of the ravine!
      // Left gorge escarpment
      b.box(-4.4, 0.55, 0, 4.4, 1.85, 11.0, 0x57534e);
      b.box(-4.8, 2.4, -0.2, 3.8, 1.85, 10.2, 0x44403c);
      b.box(-5.1, 4.25, -0.4, 3.2, 1.45, 9.2, 0x15803d);
      // Right gorge escarpment
      b.box(4.6, 0.55, 0, 4.2, 1.75, 11.0, 0x57534e);
      b.box(5.0, 2.3, -0.2, 3.6, 1.75, 10.0, 0x44403c);
      b.box(5.2, 4.05, -0.4, 3.0, 1.4, 9.0, 0x166534);
      // Lush subtropical fern-and-canopy clusters cascading down the canyon slopes
      for (const [fx, fy, fz] of [[-2.5, 2.1, 2.4], [-2.7, 3.6, -1.6], [2.7, 2.0, 1.8], [2.9, 3.4, -2.2], [-2.4, 1.2, -3.5], [2.6, 1.4, 3.6]]) {
        b.box(fx, fy, fz, 1.65, 1.15, 1.55, 0x16a34a);
        b.box(fx, fy + 0.9, fz, 1.2, 0.55, 1.15, 0x22c55e);
      }
      // Silver waterfall ribbon tumbling down the back gorge headwall
      b.box(0.0, 0.65, -4.6, 2.8, 3.8, 1.8, 0x44403c);
      b.box(0.0, 0.65, -3.65, 0.95, 3.65, 0.28, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45 });
      // Cantilevered wooden cliffside MIRADOR OVERLOOK deck on the left canyon rim!
      b.box(-3.6, 5.7, 1.2, 2.4, 0.25, 2.1, 0x92400e);
      b.box(-2.5, 5.95, 1.2, 0.16, 0.65, 2.1, 0x78350f); // overlook railing
      // Iconic soaring dark CUERVOS (turkey vultures) riding the ravine thermals!
      for (const [vx, vy, vz] of [[-0.6, 6.2, -0.6], [1.4, 6.8, 0.9], [-1.8, 7.1, 1.8]]) {
        b.box(vx, vy, vz, 1.35, 0.16, 0.36, 0x1e293b);
        b.box(vx, vy + 0.08, vz, 0.32, 0.22, 0.55, 0x0f172a);
        b.box(vx, vy + 0.12, vz + 0.32, 0.18, 0.18, 0.18, 0xdc2626); // red vulture head
      }
      return true;
    }

    case 'uy8fraybentospier': {
      // Wide silvery-blue Uruguay River waterfront
      b.box(0, 0, 0, 13.4, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 1.4, 12.6, 0.12, 8.2, 0x38bdf8, { opacity: 0.68 });
      // Industrial riverside masonry quay on the back half
      b.box(0, 0.55, -3.5, 12.8, 1.25, 4.4, 0x64748b);
      const brick = 0xb91c1c;
      const darkBrick = 0x991b1b;
      const creamTrim = 0xfef3c7;
      // Iconic UNESCO red-brick FRIGORÍFICO ANGLO meat-processing halls with sawtooth skylight roofs!
      b.box(-2.4, 1.8, -3.8, 6.6, 2.45, 3.2, brick);
      b.box(-2.4, 4.25, -3.8, 6.8, 0.45, 3.4, 0x475569);
      for (let rx = -4.6; rx <= 0.0; rx += 1.55) {
        b.box(rx, 4.7, -3.8, 1.25, 0.72, 3.0, darkBrick);
        b.box(rx + 0.45, 4.85, -2.25, 0.45, 0.48, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Rows of factory windows glowing warmly across the brick facade
      for (let wx = -4.9; wx <= 0.1; wx += 1.25) {
        b.box(wx, 2.7, -2.16, 0.65, 0.9, 0.12, creamTrim, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      }
      // Twin towering UNESCO red-brick power-plant smokestacks!
      for (const sx of [2.4, 4.4]) {
        b.box(sx, 1.8, -3.9, 1.45, 1.8, 1.45, darkBrick);
        b.box(sx, 3.6, -3.9, 1.05, 2.8, 1.05, brick);
        b.box(sx, 6.4, -3.9, 0.78, 2.1, 0.78, darkBrick);
        b.box(sx, 8.5, -3.9, 0.94, 0.28, 0.94, creamTrim);
      }
      // Long historic timber-and-iron DEEP-WATER RIVER PIER projecting into the Uruguay River!
      b.box(1.4, 1.55, 1.4, 2.45, 0.35, 6.4, 0x78350f);
      for (let pz = -0.8; pz <= 4.2; pz += 1.25) {
        b.box(0.45, 0.55, pz, 0.28, 1.05, 0.28, 0x44403c);
        b.box(2.35, 0.55, pz, 0.28, 1.05, 0.28, 0x44403c);
      }
      // Historic rail tracks & riveted steel maritime gantry crane on the pier
      b.box(1.0, 1.9, 1.4, 0.14, 0.08, 6.1, 0x94a3b8);
      b.box(1.8, 1.9, 1.4, 0.14, 0.08, 6.1, 0x94a3b8);
      b.box(1.4, 1.9, 2.6, 1.35, 1.45, 1.25, 0x334155);
      b.box(1.4, 3.35, 2.6, 0.9, 0.75, 0.9, 0xd97706); // crane cab
      b.box(0.1, 4.15, 2.6, 2.9, 0.28, 0.32, 0x1e293b); // cantilevered crane jib
      // Classic early-20th-century cargo steamship moored alongside the Fray Bentos pier!
      b.box(-2.8, 0.65, 2.4, 4.4, 0.95, 1.65, 0x1e293b);
      b.box(-2.8, 1.6, 2.4, 2.4, 0.85, 1.25, 0xf8fafc);
      b.box(-2.6, 2.45, 2.4, 0.62, 1.25, 0.62, 0xdc2626);
      return true;
    }

    case 'uy8carmeloswingbridge': {
      // Sparkling Arroyo de las Vacas river curving between vineyard hills
      b.box(0, 0, 0, 13.4, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 0.4, 12.6, 0.12, 7.6, 0x38bdf8, { opacity: 0.72 });
      // Lush Colonia riverbanks & sun-drenched Tannat vineyard hills
      b.box(-5.3, 0.55, 0, 3.0, 1.65, 11.0, 0x15803d);
      b.box(5.3, 0.55, 0, 3.0, 1.65, 11.0, 0x65a30d);
      b.box(0, 0.55, -4.4, 12.8, 1.55, 2.8, 0x16a34a);
      // Trellised Uruguayan TANNAT VINEYARD rows studded with deep-purple grape clusters!
      for (const vz of [-4.9, -4.1, -3.4]) {
        b.box(-2.8, 2.1, vz, 5.2, 0.42, 0.34, 0x14532d);
        for (let gx = -4.8; gx <= -0.8; gx += 1.3) {
          b.box(gx, 2.22, vz + 0.2, 0.28, 0.28, 0.18, 0x7e22ce, { emissive: 0x9333ea, emissiveIntensity: 0.45 });
        }
      }
      // Boutique stone Colonia winery bodega on the back-right hilltop
      b.box(3.4, 2.1, -4.3, 2.8, 1.45, 1.9, 0xfef3c7);
      b.box(3.4, 3.55, -4.3, 3.1, 0.55, 2.2, 0xb45309);
      // Central cylindrical masonry PIVOT PIER for Carmelo's 1912 Swing Bridge!
      b.box(0.0, 0.55, 0.6, 1.85, 1.75, 1.85, 0x78716c);
      b.box(0.0, 2.3, 0.6, 2.05, 0.25, 2.05, 0xa8a29e); // rotating turntable ring
      // Fixed bank approach spans
      b.box(-4.2, 2.15, 0.6, 2.4, 0.38, 1.55, 0x78350f);
      b.box(4.2, 2.15, 0.6, 2.4, 0.38, 1.55, 0x78350f);
      // Iconic ROTATED 1912 STEEL-AND-TIMBER SWING TRUSS pivoted partway open to let a yacht pass!
      const steel = 0x334155;
      const timber = 0x92400e;
      for (let i = -3; i <= 3; i++) {
        const sx = i * 0.72;
        const sz = 0.6 + i * 0.42; // angled open diagonally across the channel!
        b.box(sx, 2.45, sz, 0.92, 0.32, 1.35, timber);
        // Riveted iron truss side verticals & overhead chords
        b.box(sx, 2.77, sz + 0.58, 0.18, 1.25, 0.18, steel);
        b.box(sx, 2.77, sz - 0.58, 0.18, 1.25, 0.18, steel);
        b.box(sx, 3.92, sz, 0.85, 0.2, 1.32, steel);
      }
      // Central iron turning capstan lantern atop the swing bridge
      b.box(0, 4.12, 0.6, 0.45, 0.45, 0.45, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // White sailboat gliding smoothly through the opened channel!
      b.box(-2.4, 0.62, 2.9, 1.9, 0.42, 0.78, 0xf8fafc);
      b.box(-2.4, 1.04, 2.9, 0.14, 2.35, 0.14, 0x475569);
      b.box(-2.0, 1.35, 2.9, 0.85, 1.85, 0.1, 0xef4444);
      return true;
    }

    case 'uy8piriapolissanantonio': {
      // Crescent bay of Piriápolis & Rambla waterfront
      b.box(0, 0, 0, 13.4, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 3.4, 12.6, 0.12, 4.2, 0x38bdf8, { opacity: 0.72 });
      b.box(0, 0.55, 0.8, 12.6, 0.45, 1.8, 0xfde68a); // Rambla sandy crescent beach
      // Steep granite Cerro San Antonio coastal hillside rising on the right!
      b.box(2.8, 0.55, -2.4, 7.2, 2.1, 6.2, 0x15803d);
      b.box(3.2, 2.65, -2.8, 5.6, 1.9, 4.8, 0x166534);
      b.box(3.4, 4.55, -3.1, 3.8, 1.45, 3.4, 0x78716c);
      // White hilltop chapel & viewing terrace crowning Cerro San Antonio
      b.box(3.4, 6.0, -3.1, 2.1, 1.45, 1.7, 0xf8fafc);
      b.box(3.4, 7.45, -3.1, 2.3, 0.55, 1.9, 0xc2410c);
      b.box(3.4, 8.0, -3.1, 0.18, 0.95, 0.18, 0xfacc15); // chapel cross
      b.box(3.4, 8.55, -3.1, 0.58, 0.16, 0.16, 0xfacc15);
      // Iconic Piriápolis AEROSILLA CHAIRLIFT climbing diagonally from the port to the summit!
      b.box(1.4, 1.0, 2.6, 1.4, 1.1, 1.2, 0xe2e8f0); // lower port chairlift station
      for (let i = 0; i < 6; i++) {
        const t = i / 5;
        const cx = 1.4 + t * 2.0;
        const cy = 2.1 + t * 4.2;
        const cz = 2.4 - t * 5.0;
        // Steel cable segments & support pylons
        b.box(cx, cy, cz, 0.16, 0.16, 1.15, 0x1e293b);
        if (i === 1 || i === 3) {
          b.box(cx, 1.0, cz, 0.24, cy - 0.9, 0.24, 0x475569);
        }
        // Colorful hanging open-air Aerosilla chairs!
        const chairCol = i % 2 === 0 ? 0xe11d48 : 0xfacc15;
        b.box(cx + 0.35, cy - 0.55, cz, 0.55, 0.42, 0.42, chairCol);
      }
      // Francisco Piria's fairy-tale CASTILLO DE PIRIA with pink-terracotta turrets on the left flank!
      b.box(-3.6, 0.55, -2.0, 5.4, 1.45, 5.4, 0x16a34a);
      const castleWall = 0xfecdd3;
      const castleTrim = 0xe11d48;
      b.box(-3.6, 2.0, -2.0, 3.8, 2.25, 3.2, castleWall);
      b.box(-3.6, 4.25, -2.0, 4.0, 0.36, 3.4, castleTrim); // crenellated battlements
      // Four romantic Belle Époque corner castle turrets!
      for (const [tx, tz] of [[-5.3, -3.4], [-1.9, -3.4], [-5.3, -0.6], [-1.9, -0.6]]) {
        b.box(tx, 2.0, tz, 1.05, 3.35, 1.05, castleWall);
        b.box(tx, 5.35, tz, 1.25, 0.45, 1.25, castleTrim);
        b.box(tx, 5.8, tz, 0.72, 0.85, 0.72, 0x9f1239);
      }
      // Warm arched castle windows
      b.box(-3.6, 2.75, -0.36, 1.35, 1.05, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      return true;
    }

    // ==========================================
    // 🇻🇪 VENEZUELA (+8)
    // ==========================================
    case 've8elavilacablecar': {
      // Caracas valley base & lower Maripérez cable-car station
      b.box(0, 0, 0, 13.2, 0.6, 11.8, 0x166534);
      b.box(3.4, 0.6, 3.4, 4.2, 0.45, 3.2, 0x94a3b8); // Caracas valley plaza
      b.box(3.8, 1.05, 3.6, 2.4, 1.25, 2.0, 0xf8fafc); // Maripérez gondola terminal
      b.box(3.8, 2.3, 3.6, 2.6, 0.35, 2.2, 0xdc2626);
      // Towering emerald cloud-forest massif of WARAIRA REPANO (Cerro El Ávila)!
      b.box(-1.6, 0.6, -1.6, 9.6, 1.85, 7.6, 0x15803d);
      b.box(-2.0, 2.45, -2.1, 7.6, 2.05, 6.0, 0x166534);
      b.box(-2.2, 4.5, -2.5, 5.4, 1.85, 4.6, 0x14532d);
      b.box(-2.2, 6.35, -2.7, 3.6, 0.85, 3.4, 0x475569); // summit rocky ridge
      // Iconic cylindrical 14-story modernist HOTEL HUMBOLDT crowning the 2,105 m summit!
      b.box(-2.2, 7.2, -2.7, 2.2, 3.6, 2.2, 0xf8fafc);
      for (const gy of [7.6, 8.4, 9.2, 10.0]) {
        b.box(-2.2, gy, -2.7, 2.32, 0.42, 2.32, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55 });
      }
      b.box(-2.2, 10.8, -2.7, 2.45, 0.35, 2.45, 0xe2e8f0); // panoramic observation roof disc
      b.box(-2.2, 11.15, -2.7, 0.25, 1.2, 0.25, 0xdc2626); // summit antenna mast
      // Sweeping 3.5 km TELEFÉRICO AERIAL CABLEWAY with crimson-and-white gondolas!
      for (let i = 0; i < 6; i++) {
        const t = i / 5;
        const gx = 3.4 - t * 5.2;
        const gy = 2.4 + t * 5.0;
        const gz = 3.2 - t * 5.6;
        b.box(gx, gy, gz, 0.2, 0.16, 1.25, 0x1e293b); // steel haul cable
        if (i === 1 || i === 3) {
          b.box(gx, gy - 2.4, gz, 0.36, 2.55, 0.36, 0xcbd5e1); // steel cable pylon
        }
        if (i === 1 || i === 3 || i === 4) {
          // Iconic crimson-and-white El Ávila gondola cabin suspended beneath cable
          b.box(gx, gy - 0.95, gz, 0.78, 0.72, 0.68, 0xdc2626);
          b.box(gx, gy - 0.68, gz, 0.84, 0.32, 0.74, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
        }
      }
      // Swirling translucent mountain cloud wisps around the ridge
      b.box(-4.4, 5.8, -0.4, 2.6, 0.75, 2.2, 0xf8fafc, { opacity: 0.48 });
      b.box(1.2, 6.6, -3.4, 2.8, 0.8, 2.0, 0xf8fafc, { opacity: 0.45 });
      return true;
    }

    case 've8morrocoycayosombrero': {
      // Crystal-clear Caribbean turquoise & electric aqua shallows of Morrocoy National Park
      b.box(0, 0, 0, 13.4, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 0, 12.6, 0.12, 10.8, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.3, opacity: 0.82 });
      // Underwater coral reef gardens glowing in coral-pink, lime, and amber beneath the clear water
      for (const [rx, rz, col] of [[3.8, 3.2, 0xf43f5e], [4.6, 2.4, 0xf59e0b], [-4.2, 3.6, 0xa855f7], [2.6, -3.6, 0xf97316]]) {
        b.box(rx, 0.55, rz, 1.15, 0.25, 1.05, col, { opacity: 0.85 });
      }
      // Blinding white curved coral sandbar of CAYO SOMBRERO!
      b.box(-0.6, 0.55, -0.4, 7.6, 0.45, 5.4, 0xfefce8);
      b.box(-1.2, 1.0, -0.8, 5.6, 0.35, 3.8, 0xfef9c3);
      b.box(3.4, 0.55, -1.8, 3.2, 0.38, 2.4, 0xfefce8); // curving eastern sandbar spit
      // Lush emerald interior & iconic grove of leaning Caribbean COCONUT PALMS!
      b.box(-1.4, 1.35, -1.0, 4.2, 0.28, 2.6, 0x16a34a);
      const palms: [number, number, number, number][] = [
        [-2.8, -1.4, 3.6, 0.35],
        [-1.0, -1.6, 4.2, -0.25],
        [0.8, -0.8, 3.4, 0.4],
        [-2.0, 0.4, 3.2, -0.3],
        [2.8, -1.8, 3.0, 0.3],
      ];
      for (const [px, pz, h, lean] of palms) {
        for (let s = 0; s < 4; s++) {
          b.box(px + s * lean * 0.35, 1.45 + s * (h * 0.24), pz, 0.34, h * 0.27, 0.34, 0x92400e);
        }
        const tx = px + 3 * lean * 0.35;
        const ty = 1.45 + h;
        // Arching green coconut palm fronds & coconuts
        b.box(tx, ty, pz, 2.4, 0.38, 0.65, 0x15803d);
        b.box(tx, ty, pz, 0.65, 0.38, 2.4, 0x16a34a);
        b.box(tx, ty + 0.32, pz, 1.4, 0.32, 1.4, 0x22c55e);
        b.box(tx + 0.25, ty - 0.28, pz + 0.2, 0.26, 0.26, 0.26, 0x78350f);
      }
      // Thatched beach shade toldo & colorful wooden Venezuelan peñero boat anchored offshore!
      b.box(1.4, 1.1, 1.1, 0.16, 1.35, 0.16, 0x78350f);
      b.box(1.4, 2.35, 1.1, 1.75, 0.35, 1.75, 0xd97706);
      b.box(-2.8, 0.62, 3.6, 2.4, 0.45, 0.92, 0xf8fafc);
      b.box(-2.8, 0.92, 3.6, 2.1, 0.22, 0.72, 0xef4444);
      b.box(-3.8, 0.85, 3.6, 0.42, 0.52, 0.38, 0x1e293b); // outboard motor
      return true;
    }

    case 've8margaritaplayaelagua': {
      // Deep turquoise Caribbean swells along Margarita Island
      b.box(0, 0, 0, 13.4, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 3.2, 12.6, 0.12, 4.4, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0.62, 1.4, 12.6, 0.1, 0.75, 0xf8fafc, { opacity: 0.86 }); // rolling white surf
      // Sweeping golden crescent of PLAYA EL AGUA on the right!
      b.box(2.2, 0.55, -1.6, 8.6, 0.6, 6.2, 0xfde68a);
      b.box(2.8, 1.15, -3.4, 7.4, 0.85, 2.6, 0x16a34a);
      // Leaning Playa El Agua coconut palms & thatched-roof beach churuatas
      for (const [px, pz] of [[0.6, -1.8], [2.4, -2.0], [4.4, -1.6], [5.4, -0.2]]) {
        b.box(px, 1.15, pz, 0.32, 2.9, 0.32, 0x92400e);
        b.box(px + 0.2, 3.95, pz, 2.1, 0.38, 0.62, 0x15803d);
        b.box(px + 0.2, 3.95, pz, 0.62, 0.38, 2.1, 0x22c55e);
      }
      for (const cx of [1.6, 4.2]) {
        b.box(cx, 1.15, 0.2, 0.18, 1.25, 0.18, 0x78350f);
        b.box(cx, 2.35, 0.2, 1.85, 0.55, 1.85, 0xd97706);
        b.box(cx, 2.9, 0.2, 1.1, 0.35, 1.1, 0xb45309);
      }
      // Rocky coral-limestone headland on the left crowned by CASTILLO SAN CARLOS DE BORROMEO!
      b.box(-3.8, 0.55, -1.8, 5.2, 1.55, 6.2, 0x9ca3af);
      const coralStone = 0xe7dcc8;
      const warmOchre = 0xd6c3a5;
      // 17th-century Spanish star-shaped coastal fortress with four corner bastions!
      b.box(-3.8, 2.1, -1.8, 3.4, 1.85, 3.4, coralStone);
      b.box(-3.8, 3.95, -1.8, 3.55, 0.28, 3.55, warmOchre);
      for (const [bx, bz] of [[-5.3, -3.3], [-2.3, -3.3], [-5.3, -0.3], [-2.3, -0.3]]) {
        b.box(bx, 2.1, bz, 1.25, 2.15, 1.25, warmOchre);
        // Classic Spanish domed corner watchtower (garita)
        b.box(bx, 4.25, bz, 0.62, 0.95, 0.62, coralStone);
        b.box(bx, 5.2, bz, 0.72, 0.38, 0.72, 0xc2410c);
      }
      // Inner colonial barracks & cannon pointing over Pampatar Bay
      b.box(-3.8, 2.4, -2.0, 1.85, 1.9, 1.65, 0xfef3c7);
      b.box(-3.8, 4.3, -2.0, 2.05, 0.52, 1.85, 0xb45309);
      b.box(-3.8, 4.15, -0.1, 0.3, 0.3, 1.05, 0x1e293b);
      return true;
    }

    case 've8cuevadelguacharo': {
      // Lush cloud-forest karst terrain of Caripe, Monagas
      b.box(0, 0, 0, 13.2, 0.65, 11.8, 0x15803d);
      // Clear underground cave creek flowing out from the grand limestone arch
      b.box(0, 0.62, 1.6, 2.4, 0.14, 7.6, 0x0284c7);
      b.box(0, 0.72, 1.8, 1.6, 0.08, 7.0, 0x38bdf8, { opacity: 0.75 });
      const limestone = 0x78716c;
      const darkKarst = 0x44403c;
      const cavernShadow = 0x1c1917;
      // Monumental karst mountain mass framing the 28-meter CUEVA DEL GUÁCHARO entrance arch!
      b.box(-4.2, 0.65, -1.4, 4.4, 5.6, 7.2, limestone);
      b.box(4.2, 0.65, -1.4, 4.4, 5.6, 7.2, limestone);
      b.box(0, 5.2, -1.4, 12.2, 2.1, 7.2, darkKarst);
      b.box(0, 7.3, -1.8, 10.6, 1.45, 6.2, 0x166534); // emerald cloud-forest canopy on cave roof
      // Recessed dark cavern interior hall with warm amber expedition illumination!
      b.box(0, 0.65, -4.4, 5.6, 4.8, 1.2, cavernShadow);
      b.box(0, 0.75, -2.0, 5.2, 0.18, 4.6, 0x292524);
      // Dramatic glowing amber calcite STALACTITES hanging from the vault & STALAGMITES rising below!
      const calcite = 0xd97706;
      const glowCalcite = 0xf59e0b;
      for (const [sx, sz, len] of [[-1.6, -0.6, 1.85], [-0.4, -1.2, 2.25], [1.1, -0.8, 1.95], [1.8, -2.0, 2.1], [-1.2, -2.4, 1.75]]) {
        b.box(sx, 5.2 - len, sz, 0.42, len, 0.42, calcite, { emissive: glowCalcite, emissiveIntensity: 0.42 });
      }
      for (const [mx, mz, h] of [[-1.7, -2.2, 1.75], [1.6, -1.8, 2.05], [0.9, -3.1, 2.45]]) {
        b.box(mx, 0.85, mz, 0.56, h, 0.56, 0xb45309, { emissive: glowCalcite, emissiveIntensity: 0.35 });
      }
      // Draped cloud-forest vines hanging across the limestone mouth
      for (const vx of [-2.4, -1.1, 0.5, 2.1]) {
        b.box(vx, 3.6, 2.25, 0.24, 1.85, 0.22, 0x22c55e);
      }
      // Flock of nocturnal GUÁCHARO OILBIRDS streaming out of the twilight cavern!
      for (const [bx, by, bz] of [[-0.8, 3.2, 0.8], [0.7, 3.8, 1.9], [-0.2, 4.3, 3.1], [1.5, 2.9, 3.6]]) {
        b.box(bx, by, bz, 1.05, 0.16, 0.32, 0x7c2d12);
        b.box(bx, by + 0.06, bz, 0.28, 0.22, 0.45, 0x9a3412);
      }
      // Cloud-forest trees flanking the cave entrance
      for (const [tx, tz] of [[-4.8, 3.4], [4.8, 3.4], [-3.4, -1.6], [3.6, -1.8]]) {
        b.box(tx, 0.65, tz, 0.45, 2.2, 0.45, 0x78350f);
        b.box(tx, 2.65, tz, 2.1, 1.55, 2.1, 0x16a34a);
      }
      return true;
    }

    case 've8losllanoswetlands': {
      // Boundless flooded Orinoco savanna & mirror-still estero lagoons of Los Llanos
      b.box(0, 0, 0, 13.4, 0.55, 11.8, 0x65a30d);
      b.box(0.6, 0.52, 0.8, 10.6, 0.14, 7.6, 0x0284c7);
      b.box(0.6, 0.62, 0.8, 9.6, 0.08, 6.6, 0x38bdf8, { opacity: 0.72 });
      // Grassy savanna mudbanks & lily-pad tufts
      b.box(-3.6, 0.55, -2.4, 5.2, 0.42, 4.4, 0x84cc16);
      b.box(3.4, 0.55, 3.4, 4.8, 0.36, 3.4, 0x65a30d);
      b.box(-3.8, 0.55, 3.2, 3.4, 0.32, 2.8, 0x4d7c0f);
      // Iconic tall MORICHE FAN PALMS towering above the Llanos esteros!
      for (const [px, pz, h] of [[-4.4, -3.4, 4.4], [-2.6, -3.8, 3.8], [4.6, -3.6, 4.1]]) {
        b.box(px, 0.95, pz, 0.42, h, 0.42, 0x78350f);
        b.box(px, 0.95 + h, pz, 2.3, 0.65, 2.3, 0x15803d);
        b.box(px, 1.45 + h, pz, 1.5, 0.45, 1.5, 0x22c55e);
      }
      // Adorable voxel CAPYBARA (chigüire) family lounging and wading along the lagoon bank!
      const capyBody = 0x92400e;
      const capyDark = 0x78350f;
      for (const [cx, cy, cz, scale] of [[-2.4, 0.96, -1.1, 1.0], [-0.4, 0.66, 0.8, 0.92], [1.4, 0.91, 2.8, 0.72]]) {
        b.box(cx, cy + 0.32 * scale, cz, 1.35 * scale, 0.78 * scale, 0.72 * scale, capyBody); // chunky barrel torso
        b.box(cx + 0.78 * scale, cy + 0.56 * scale, cz, 0.55 * scale, 0.52 * scale, 0.56 * scale, capyDark); // boxy snout
        b.box(cx - 0.42 * scale, cy, cz - 0.22 * scale, 0.22 * scale, 0.36 * scale, 0.22 * scale, capyDark);
        b.box(cx + 0.42 * scale, cy, cz + 0.22 * scale, 0.22 * scale, 0.36 * scale, 0.22 * scale, capyDark);
      }
      // Stately giant white JABIRU STORK with black head & red throat pouch standing in the shallows!
      b.box(2.4, 0.65, -0.6, 0.14, 1.15, 0.14, 0x1e293b); // stilt legs
      b.box(2.65, 0.65, -0.6, 0.14, 1.15, 0.14, 0x1e293b);
      b.box(2.5, 1.78, -0.6, 0.95, 0.75, 0.62, 0xf8fafc); // white plumage
      b.box(2.92, 2.45, -0.6, 0.28, 0.32, 0.28, 0xdc2626); // bright red throat collar
      b.box(2.92, 2.77, -0.6, 0.32, 0.42, 0.32, 0x0f172a); // black head
      b.box(3.38, 2.86, -0.6, 0.65, 0.14, 0.14, 0x1e293b); // long black stork beak
      // Brilliant SCARLET IBISES glowing vividly along the marsh!
      for (const [ix, iz] of [[3.8, 2.4], [-3.4, 2.8], [0.4, -2.6]]) {
        b.box(ix, 0.9, iz, 0.48, 0.38, 0.34, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.4 });
        b.box(ix + 0.3, 1.15, iz, 0.3, 0.14, 0.12, 0x991b1b);
      }
      return true;
    }

    case 've8angosturabridge': {
      // Mighty swirling amber-blue Orinoco River at the historic Angostura narrows
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 0, 12.8, 0.12, 10.6, 0x0ea5e9, { opacity: 0.72 });
      // Ancient rocky Guayana Shield & Soledad riverbanks on both ends
      b.box(-5.9, 0.55, 0, 2.0, 2.0, 10.8, 0x78716c);
      b.box(-5.9, 2.55, -2.8, 1.9, 0.85, 4.4, 0x15803d);
      b.box(5.9, 0.55, 0, 2.0, 2.0, 10.8, 0x64748b);
      b.box(5.9, 2.55, 2.8, 1.9, 0.85, 4.4, 0x16a34a);
      const pylonSteel = 0x94a3b8;
      const darkSteel = 0x475569;
      const deckCol = 0x334155;
      // Continuous suspended steel truss highway deck spanning bank-to-bank!
      b.box(0, 2.45, 0, 13.0, 0.42, 1.65, deckCol);
      b.box(0, 2.87, 0.76, 13.0, 0.24, 0.14, pylonSteel);
      b.box(0, 2.87, -0.76, 13.0, 0.24, 0.14, pylonSteel);
      // Iconic TWIN 119 m STEEL H-FRAME SUSPENSION TOWERS rising from concrete river caissons!
      for (const tx of [-3.1, 3.1]) {
        b.box(tx, 0.55, 0, 1.15, 1.95, 2.65, 0xcbd5e1); // concrete caisson pier
        // Tall twin steel legs flanking the roadway
        b.box(tx, 2.5, 1.05, 0.48, 5.4, 0.48, pylonSteel);
        b.box(tx, 2.5, -1.05, 0.48, 5.4, 0.48, pylonSteel);
        // Horizontal H-frame cross-struts
        b.box(tx, 4.65, 0, 0.42, 0.36, 2.2, darkSteel);
        b.box(tx, 6.35, 0, 0.42, 0.36, 2.2, darkSteel);
        b.box(tx, 7.65, 0, 0.46, 0.42, 2.4, pylonSteel);
        // Red aviation beacons crowning the 119 m towers
        b.box(tx, 8.07, 1.05, 0.24, 0.24, 0.24, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.95 });
        b.box(tx, 8.07, -1.05, 0.24, 0.24, 0.24, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.95 });
      }
      // Parabolic main suspension cables & vertical hanger ropes!
      for (let i = -5; i <= 5; i++) {
        const cx = i * 1.1;
        let cy = 7.75;
        if (Math.abs(cx) <= 3.1) {
          const u = cx / 3.1;
          cy = 3.55 + u * u * 4.2;
        } else {
          const u = (Math.abs(cx) - 3.1) / 3.0;
          cy = 7.75 - u * 4.65;
        }
        for (const cz of [-1.05, 1.05]) {
          b.box(cx, cy, cz, 0.95, 0.18, 0.18, 0xe2e8f0);
          if (Math.abs(cx) > 0.2 && Math.abs(Math.abs(cx) - 3.1) > 0.45) {
            b.box(cx, 2.85, cz, 0.1, Math.max(0.4, cy - 2.85), 0.1, 0xcbd5e1);
          }
        }
      }
      // Orinoco river barge cruising beneath the central 712 m span
      b.box(0.4, 0.62, 3.2, 2.6, 0.46, 0.95, 0xb45309);
      b.box(1.2, 1.08, 3.2, 0.72, 0.55, 0.72, 0xf8fafc);
      return true;
    }

    case 've8choronicolonialbeach': {
      // Sparkling Caribbean bay of Playa Grande & golden surf
      b.box(0, 0, 0, 13.4, 0.55, 11.8, 0x0284c7);
      b.box(0, 0.52, 3.2, 12.6, 0.12, 4.4, 0x22d3ee, { opacity: 0.78 });
      b.box(0, 0.62, 1.4, 12.6, 0.1, 0.75, 0xf8fafc, { opacity: 0.86 });
      // Golden sand crescent & colonial seawall promenade
      b.box(0, 0.55, -0.6, 12.8, 0.55, 4.4, 0xfde68a);
      b.box(-2.4, 1.1, -1.5, 7.6, 0.25, 2.6, 0xd6d3d1); // cobblestone colonial lane
      // Steep emerald cloud-forest peaks of HENRI PITTIER NATIONAL PARK rising behind the town!
      b.box(0, 0.65, -4.2, 12.8, 2.8, 3.4, 0x15803d);
      b.box(-2.8, 3.45, -4.5, 6.2, 2.2, 2.6, 0x166534);
      b.box(3.0, 3.45, -4.4, 5.6, 1.85, 2.6, 0x14532d);
      // Iconic row of vibrant PASTEL COLONIAL CACAO TOWNHOUSES in coral-pink, saffron, turquoise & indigo!
      const houses: [number, number, number][] = [
        [-4.8, 0xf472b6, 0xc2410c], // coral-pink facade
        [-2.8, 0xfacc15, 0xb45309], // saffron-gold facade
        [-0.8, 0x22d3ee, 0xc2410c], // turquoise-blue facade
        [1.1, 0x6366f1, 0x9a3412],  // colonial indigo facade
      ];
      for (const [hx, wallCol, roofCol] of houses) {
        b.box(hx, 1.35, -1.9, 1.9, 1.95, 1.85, wallCol);
        b.box(hx, 3.3, -1.9, 2.08, 0.52, 2.1, roofCol); // terracotta tile roof
        // Tall dark-wood colonial shuttered doorway & glowing warm window
        b.box(hx - 0.4, 1.35, -0.94, 0.52, 1.25, 0.12, 0x78350f);
        b.box(hx + 0.42, 1.95, -0.94, 0.55, 0.68, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      }
      // Tall Playa Grande coconut palms framing the golden cove on the right!
      for (const [px, pz] of [[3.2, -1.2], [4.6, -0.4], [3.8, 0.4], [5.4, -1.6]]) {
        b.box(px, 1.1, pz, 0.34, 3.05, 0.34, 0x92400e);
        b.box(px + 0.15, 4.1, pz, 2.1, 0.38, 0.62, 0x15803d);
        b.box(px + 0.15, 4.1, pz, 0.62, 0.38, 2.1, 0x22c55e);
      }
      // Colorful painted fishing skiff resting beside the sunset drum seawall
      b.box(-3.6, 1.1, 0.35, 2.0, 0.42, 0.78, 0xef4444);
      return true;
    }

    case 've8mochimadolphinbay': {
      // Deep sapphire-and-turquoise waters of Mochima Marine National Park
      b.box(0, 0, 0, 13.4, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 0, 12.6, 0.12, 10.8, 0x0ea5e9, { opacity: 0.75 });
      // Dramatic STEEP VOLCANIC COASTAL ISLETS rising abruptly from the sapphire bay!
      // Left tall cactus-crowned islet with secluded white-sand Playa Blanca cove
      b.box(-3.6, 0.55, -2.4, 4.8, 1.85, 4.4, 0x78716c);
      b.box(-3.8, 2.4, -2.6, 3.6, 1.95, 3.4, 0x65a30d);
      b.box(-4.0, 4.35, -2.8, 2.2, 1.45, 2.2, 0x4d7c0f);
      b.box(-1.6, 0.55, -0.6, 2.4, 0.34, 1.8, 0xfefce8); // hidden white-sand Playa Blanca pocket beach
      // Right craggy twin islet
      b.box(3.8, 0.55, -2.8, 4.2, 1.65, 3.8, 0x64748b);
      b.box(4.0, 2.2, -3.0, 3.0, 1.65, 2.8, 0x4d7c0f);
      b.box(4.2, 3.85, -3.1, 1.8, 1.15, 1.6, 0x3f6212);
      // Tall columnar Caribbean cardón cacti on the arid coastal peaks!
      for (const [cx, cy, cz] of [[-4.2, 5.8, -2.6], [-2.8, 4.35, -2.0], [4.0, 5.0, -3.0]]) {
        b.box(cx, cy, cz, 0.24, 1.15, 0.24, 0x16a34a);
        b.box(cx + 0.24, cy + 0.45, cz, 0.26, 0.2, 0.2, 0x16a34a);
        b.box(cx + 0.36, cy + 0.45, cz, 0.18, 0.55, 0.18, 0x16a34a);
      }
      // Playful pod of LEAPING ATLANTIC DOLPHINS arcing through the sapphire channel with foam splashes!
      for (const [dx, dy, dz] of [[0.2, 1.15, 1.6], [1.9, 1.45, 2.6], [-1.2, 0.95, 2.9]]) {
        b.box(dx, dy, dz, 1.25, 0.42, 0.44, 0x64748b); // sleek dolphin torso
        b.box(dx + 0.65, dy - 0.1, dz, 0.42, 0.22, 0.26, 0x94a3b8); // nose rostrum
        b.box(dx - 0.1, dy + 0.42, dz, 0.28, 0.28, 0.12, 0x475569); // dorsal fin
        b.box(dx - 0.68, dy - 0.12, dz, 0.32, 0.16, 0.52, 0x64748b); // tail fluke
        b.box(dx, 0.62, dz, 1.1, 0.16, 0.8, 0xf8fafc, { opacity: 0.78 }); // white splash ring
      }
      // Wooden Venezuelan tour launch watching the dolphin pod
      b.box(3.2, 0.62, 1.2, 2.2, 0.46, 0.92, 0xf8fafc);
      b.box(3.2, 1.08, 1.2, 1.35, 0.16, 0.85, 0x0284c7); // sun canopy
      return true;
    }

    // ==========================================
    // 🇧🇼 BOTSWANA (+8)
    // ==========================================
    case 'bw8savutimarshelephants': {
      // Sun-baked golden Kalahari savanna & dry winding tectonic Savuti Channel!
      b.box(0, 0, 0, 13.4, 0.6, 11.8, 0xd97706);
      b.box(0, 0.6, 0, 12.2, 0.2, 10.6, 0xeab308); // dry marsh grasses
      // Winding sunken pale sand channel & shrinking turquoise waterhole
      b.box(0.4, 0.55, 0.4, 4.2, 0.18, 10.4, 0xfde68a);
      b.box(0.6, 0.66, 2.2, 3.6, 0.14, 3.4, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      // Iconic silver-bleached dead CAMELTHORN ACACIA skeletons standing sentinel over Savuti Marsh!
      for (const [tx, tz, h] of [[-4.4, -3.2, 3.6], [4.2, -2.8, 4.0], [4.6, 2.6, 2.9]]) {
        b.box(tx, 0.8, tz, 0.46, h, 0.46, 0xd6d3d1);
        b.box(tx - 0.8, 0.8 + h * 0.72, tz, 1.4, 0.26, 0.26, 0xe7e5e4);
        b.box(tx + 0.75, 0.8 + h * 0.85, tz + 0.3, 1.3, 0.24, 0.24, 0xd6d3d1);
        b.box(tx - 1.3, 0.8 + h * 0.78, tz, 0.24, 0.85, 0.24, 0xe7e5e4);
      }
      // Two monumental Chobe BULL ELEPHANTS with curved ivory tusks & raised trunks!
      const buildElephant = (ex: number, ez: number, s: number, dir: number) => {
        const hide = 0x64748b;
        const darkHide = 0x475569;
        // Four sturdy pillar legs
        b.box(ex - 0.7 * s, 0.8, ez - 0.42 * s, 0.42 * s, 1.25 * s, 0.42 * s, darkHide);
        b.box(ex + 0.7 * s, 0.8, ez - 0.42 * s, 0.42 * s, 1.25 * s, 0.42 * s, darkHide);
        b.box(ex - 0.7 * s, 0.8, ez + 0.42 * s, 0.42 * s, 1.25 * s, 0.42 * s, darkHide);
        b.box(ex + 0.7 * s, 0.8, ez + 0.42 * s, 0.42 * s, 1.25 * s, 0.42 * s, darkHide);
        // Massive rounded back & shoulders
        b.box(ex, 0.8 + 1.15 * s, ez, 2.15 * s, 1.38 * s, 1.35 * s, hide);
        // Broad head & wide flapping African ears
        b.box(ex + dir * 1.15 * s, 0.8 + 1.55 * s, ez, 1.05 * s, 1.12 * s, 1.05 * s, hide);
        b.box(ex + dir * 0.85 * s, 0.8 + 1.48 * s, ez - 0.78 * s, 0.26 * s, 1.18 * s, 0.72 * s, darkHide);
        b.box(ex + dir * 0.85 * s, 0.8 + 1.48 * s, ez + 0.78 * s, 0.26 * s, 1.18 * s, 0.72 * s, darkHide);
        // Long curved trunk & gleaming white IVORY TUSKS!
        b.box(ex + dir * 1.72 * s, 0.8 + 0.75 * s, ez, 0.36 * s, 1.25 * s, 0.36 * s, darkHide);
        b.box(ex + dir * 1.98 * s, 0.8 + 0.72 * s, ez, 0.42 * s, 0.28 * s, 0.32 * s, darkHide);
        b.box(ex + dir * 1.82 * s, 0.8 + 1.32 * s, ez - 0.34 * s, 0.92 * s, 0.2 * s, 0.18 * s, 0xfefce8);
        b.box(ex + dir * 1.82 * s, 0.8 + 1.32 * s, ez + 0.34 * s, 0.92 * s, 0.2 * s, 0.18 * s, 0xfefce8);
      };
      buildElephant(-2.2, 0.8, 1.18, 1);
      buildElephant(2.2, -1.4, 0.96, -1);
      // Savuti rocky hillock in background
      b.box(-0.6, 0.8, -4.4, 4.6, 1.55, 2.2, 0x78716c);
      return true;
    }

    case 'bw8khamarhinosanctuary': {
      // Kalahari golden sandveld & grassy depression of Serwe Pan
      b.box(0, 0, 0, 13.2, 0.6, 11.8, 0xca8a04);
      b.box(0, 0.6, 0.2, 11.8, 0.22, 10.2, 0x65a30d);
      // Tranquil sanctuary watering hole reflecting the Botswana sky
      b.box(-0.6, 0.72, 2.4, 5.2, 0.14, 3.2, 0x0284c7);
      b.box(-0.6, 0.8, 2.4, 4.4, 0.08, 2.4, 0x38bdf8, { opacity: 0.75 });
      // Flat-topped green Kalahari UMBRELLA ACACIAS!
      for (const [ax, az, h] of [[-4.6, -3.4, 2.8], [0.4, -4.0, 3.2], [-4.8, 2.4, 2.5]]) {
        b.box(ax, 0.82, az, 0.36, h, 0.36, 0x78350f);
        b.box(ax, 0.82 + h, az, 3.0, 0.45, 2.6, 0x15803d);
        b.box(ax, 1.2 + h, az, 2.2, 0.3, 1.9, 0x16a34a);
      }
      // Community timber-and-thatch GAME-VIEWING OBSERVATION HIDE on stilts!
      b.box(4.2, 0.82, -2.6, 0.24, 1.35, 0.24, 0x78350f);
      b.box(2.6, 0.82, -2.6, 0.24, 1.35, 0.24, 0x78350f);
      b.box(3.4, 2.1, -2.6, 2.4, 1.45, 2.0, 0x92400e);
      b.box(3.4, 2.85, -1.56, 1.75, 0.42, 0.1, 0x0f172a); // viewing slit
      b.box(3.4, 3.55, -2.6, 2.8, 0.65, 2.4, 0xd97706); // golden grass thatch roof
      // Armored SOUTHERN WHITE RHINOS (mother + calf + bull) grazing by Serwe Pan!
      const buildWhiteRhino = (rx: number, rz: number, s: number, dir: number) => {
        const skin = 0x94a3b8;
        const darkSkin = 0x64748b;
        b.box(rx - 0.62 * s, 0.82, rz - 0.36 * s, 0.36 * s, 0.78 * s, 0.36 * s, darkSkin);
        b.box(rx + 0.62 * s, 0.82, rz - 0.36 * s, 0.36 * s, 0.78 * s, 0.36 * s, darkSkin);
        b.box(rx - 0.62 * s, 0.82, rz + 0.36 * s, 0.36 * s, 0.78 * s, 0.36 * s, darkSkin);
        b.box(rx + 0.62 * s, 0.82, rz + 0.36 * s, 0.36 * s, 0.78 * s, 0.36 * s, darkSkin);
        // Heavy armored torso & prominent shoulder hump
        b.box(rx, 0.82 + 0.72 * s, rz, 1.95 * s, 1.05 * s, 1.08 * s, skin);
        b.box(rx + dir * 0.52 * s, 0.82 + 1.65 * s, rz, 0.75 * s, 0.32 * s, 0.88 * s, darkSkin);
        // Long lowered grazing head & TWIN RHINO HORNS!
        b.box(rx + dir * 1.25 * s, 0.82 + 0.72 * s, rz, 0.92 * s, 0.68 * s, 0.68 * s, skin);
        b.box(rx + dir * 1.65 * s, 0.82 + 1.38 * s, rz, 0.22 * s, 0.72 * s, 0.22 * s, 0xe2e8f0); // tall front horn
        b.box(rx + dir * 1.28 * s, 0.82 + 1.36 * s, rz, 0.2 * s, 0.38 * s, 0.2 * s, 0xcbd5e1); // rear horn
      };
      buildWhiteRhino(-2.4, -0.4, 1.15, 1);
      buildWhiteRhino(1.6, 0.4, 0.92, -1);
      buildWhiteRhino(-0.4, -1.5, 0.68, 1);
      return true;
    }

    case 'bw8kubuislandbaobab': {
      // Endless blinding-white salt crust of SUA PAN in the Makgadikgadi Salt Flats!
      b.box(0, 0, 0, 13.6, 0.55, 11.8, 0xf8fafc);
      b.box(0, 0.52, 0, 12.8, 0.1, 10.8, 0xe2e8f0);
      // Subtle hexagonal salt-pan shimmer pools along the edge
      b.box(3.8, 0.56, 3.6, 3.4, 0.08, 2.2, 0xbae6fd, { opacity: 0.7 });
      b.box(-4.2, 0.56, 3.4, 3.0, 0.08, 2.0, 0xbae6fd, { opacity: 0.7 });
      // Central crescent island of ancient pink-grey GRANITE BOULDERS rising out of the salt flat!
      const pinkGranite = 0xb48a78;
      const warmRock = 0x9ca3af;
      b.box(0, 0.6, -0.6, 8.6, 1.15, 6.2, pinkGranite);
      b.box(-0.4, 1.75, -0.8, 6.4, 1.15, 4.6, warmRock);
      b.box(-2.8, 1.75, 1.2, 2.6, 1.35, 2.2, pinkGranite);
      b.box(2.8, 1.75, 0.4, 2.4, 1.2, 2.4, 0xa8a29e);
      // Sacred prehistoric dry-stone crescent enclosure wall on the granite summit
      b.box(0.2, 2.9, 0.8, 3.8, 0.72, 0.42, 0x78716c);
      b.box(-1.5, 2.9, 0.1, 0.42, 0.72, 1.6, 0x78716c);
      b.box(1.9, 2.9, 0.1, 0.42, 0.72, 1.6, 0x78716c);
      // Two monumental millennia-old SCULPTURAL BAOBAB TREES crowning Kubu Island!
      const buildBaobab = (bx: number, by: number, bz: number, s: number) => {
        const bark = 0x9a7b6e;
        const darkBark = 0x7c5e52;
        // Swollen bottle-shaped fluted trunk
        b.box(bx, by, bz, 1.95 * s, 1.8 * s, 1.85 * s, bark);
        b.box(bx, by + 1.8 * s, bz, 1.45 * s, 1.45 * s, 1.45 * s, darkBark);
        // Gnarled upside-down-root crown branches reaching into the desert sky
        b.box(bx - 1.1 * s, by + 3.05 * s, bz, 1.45 * s, 0.42 * s, 0.42 * s, bark);
        b.box(bx + 1.1 * s, by + 3.15 * s, bz, 1.45 * s, 0.42 * s, 0.42 * s, bark);
        b.box(bx, by + 3.1 * s, bz - 1.0 * s, 0.42 * s, 0.42 * s, 1.35 * s, darkBark);
        b.box(bx, by + 3.1 * s, bz + 1.0 * s, 0.42 * s, 0.42 * s, 1.35 * s, darkBark);
        b.box(bx - 1.65 * s, by + 3.45 * s, bz, 0.36 * s, 0.95 * s, 0.36 * s, bark);
        b.box(bx + 1.65 * s, by + 3.55 * s, bz, 0.36 * s, 1.05 * s, 0.36 * s, bark);
        b.box(bx, by + 3.25 * s, bz, 0.55 * s, 1.15 * s, 0.55 * s, bark);
        // Sparse sunlit-green baobab foliage tufts
        b.box(bx, by + 4.35 * s, bz, 2.8 * s, 0.52 * s, 2.4 * s, 0x65a30d);
      };
      buildBaobab(-1.4, 2.9, -1.2, 1.15);
      buildBaobab(2.1, 2.9, -1.6, 0.85);
      return true;
    }

    case 'bw8nxaipanbainesbaobabs': {
      // Pale glistening KUDIAKAM SALT PAN with mirror-like seasonal rainwater glaze in foreground!
      b.box(0, 0, 0, 13.4, 0.55, 11.8, 0xf1f5f9);
      b.box(0, 0.52, 2.8, 12.6, 0.12, 5.2, 0x7dd3fc, { opacity: 0.72 }); // mirror pan reflection water
      // Raised sandy-ochre Kalahari islet holding the legendary SEVEN SISTERS!
      b.box(0, 0.55, -1.6, 10.6, 0.9, 5.8, 0xd6d3d1);
      b.box(0, 1.45, -1.8, 9.2, 0.42, 4.4, 0x84cc16);
      // Iconic cluster of SEVEN GIANT BAOBABS immortalized by Thomas Baines in 1862!
      const bark = 0xa17c6b;
      const warmBark = 0x8c6756;
      const baobabPositions: [number, number, number, number][] = [
        [-3.4, -1.8, 3.6, 1.15],
        [-1.9, -2.6, 4.4, 1.35],
        [-0.3, -1.6, 4.8, 1.48], // grand central matriarch
        [1.3, -2.5, 4.2, 1.3],
        [2.9, -1.7, 3.8, 1.2],
        [0.4, -3.1, 3.5, 1.05],
      ];
      for (const [bx, bz, h, w] of baobabPositions) {
        b.box(bx, 1.85, bz, w, h * 0.55, w, bark);
        b.box(bx, 1.85 + h * 0.55, bz, w * 0.72, h * 0.45, w * 0.72, warmBark);
        // Tangled sculptural crown limbs & emerald rainy-season canopy
        b.box(bx, 1.85 + h, bz, w * 1.9, 0.42, w * 1.6, bark);
        b.box(bx, 2.25 + h, bz, w * 2.2, 0.75, w * 1.9, 0x4d7c0f);
        b.box(bx, 2.85 + h, bz, w * 1.45, 0.48, w * 1.35, 0x65a30d);
      }
      // The famous SEVENTH SISTER — the colossal living FALLEN BAOBAB still sprouting green leaves!
      b.box(3.4, 1.85, -0.3, 2.8, 1.05, 1.05, bark);
      b.box(4.6, 2.65, -0.3, 1.35, 0.95, 1.25, 0x65a30d);
      // Subtle inverted silhouette reflection on Kudiakam mirror pan
      b.box(-0.3, 0.62, 3.0, 6.2, 0.06, 2.0, 0x475569, { opacity: 0.32 });
      return true;
    }

    case 'bw8linyantiselindalagoon': {
      // Deep sapphire floodplain waters of the Linyanti & Selinda Spillway!
      b.box(0, 0, 0, 13.4, 0.55, 11.8, 0x0369a1);
      b.box(0, 0.52, 0, 12.6, 0.12, 10.8, 0x0ea5e9, { opacity: 0.75 });
      // Lush emerald PAPYRUS & REED ISLANDS weaving winding safari channels
      b.box(-3.6, 0.55, -2.4, 5.2, 0.55, 5.0, 0x15803d);
      b.box(3.6, 0.55, -2.8, 4.8, 0.55, 4.4, 0x166534);
      b.box(3.8, 0.55, 3.0, 4.2, 0.45, 3.4, 0x4d7c0f);
      // Tall waving papyrus reed curtains along the channel banks
      for (const [rx, rz] of [[-1.6, -1.0], [-1.8, -3.4], [1.6, -2.6], [2.2, 2.2], [4.8, 1.8]]) {
        b.box(rx, 1.05, rz, 0.95, 1.25, 0.85, 0x22c55e);
        b.box(rx, 2.3, rz, 1.15, 0.38, 1.05, 0x84cc16); // feathery papyrus crowns
      }
      // Tall riverine fan palms & jackalberry canopy on the main tree island
      for (const [px, pz, h] of [[-4.4, -3.4, 3.8], [4.2, -3.4, 3.5]]) {
        b.box(px, 1.1, pz, 0.36, h, 0.36, 0x78350f);
        b.box(px, 1.1 + h, pz, 2.3, 0.55, 2.3, 0x15803d);
      }
      // Eco-lodge STILTED TIMBER SAFARI DECK & lantern peering out over the lagoon!
      b.box(-2.4, 1.1, -1.4, 3.4, 0.25, 2.6, 0x92400e);
      b.box(-1.0, 0.55, -0.3, 0.22, 0.65, 0.22, 0x78350f);
      b.box(-2.8, 1.35, -2.1, 2.4, 1.45, 1.8, 0xd97706); // canvas-and-thatch safari tent
      b.box(-2.8, 2.8, -2.1, 2.75, 0.55, 2.15, 0xb45309);
      b.box(-1.1, 1.35, -0.4, 0.22, 0.65, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      // Traditional dugout MOKORO canoe gliding smoothly down the Selinda channel!
      b.box(0.4, 0.62, 0.6, 0.65, 0.32, 2.8, 0x78350f);
      b.box(0.4, 0.94, 0.1, 0.36, 0.85, 0.36, 0xfef3c7); // poler silhouette
      b.box(0.75, 0.65, -0.2, 0.1, 2.3, 0.1, 0x92400e); // ngashi wooden pole
      // Pod of HIPPOS surfacing in the foreground lagoon!
      for (const [hx, hz] of [[-2.6, 2.8], [-1.2, 3.6]]) {
        b.box(hx, 0.62, hz, 1.25, 0.55, 0.78, 0x57534e);
        b.box(hx + 0.65, 0.72, hz, 0.55, 0.45, 0.58, 0x78716c);
      }
      return true;
    }

    case 'bw8threedikgosistatues': {
      // Grand circular ceremonial granite & sandstone plaza in Gaborone's CBD!
      b.box(0, 0, 0, 13.2, 0.6, 11.8, 0xd6d3d1);
      b.box(0, 0.6, 0, 10.6, 0.45, 9.4, 0xe7e5e4);
      // Shimmering semicircular turquoise reflecting basins flanking the approach
      b.box(-3.8, 0.65, 3.0, 3.2, 0.18, 2.4, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(3.8, 0.65, 3.0, 3.2, 0.18, 2.4, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      // Central raised ceremonial steps & semicircular granite heritage relief wall behind
      b.box(0, 1.05, -0.4, 7.6, 0.55, 5.2, 0xcbd5e1);
      b.box(0, 1.6, -2.9, 8.2, 2.25, 0.65, 0x9ca3af);
      b.box(0, 2.15, -2.52, 6.8, 1.15, 0.12, 0xb45309, { emissive: 0xd97706, emissiveIntensity: 0.25 }); // bronze relief frieze
      // Iconic THREE 5.4 m BRONZE STATUES of Dikgosi Khama III, Sebele I, and Bathoen I!
      const bronze = 0x78350f;
      const patina = 0x92400e;
      const highlight = 0xb45309;
      const pedestalXs = [-2.5, 0.0, 2.5];
      for (let i = 0; i < 3; i++) {
        const px = pedestalXs[i];
        const pz = i === 1 ? -0.55 : -0.15;
        const pedH = i === 1 ? 1.75 : 1.55;
        // Stepped granite pedestal & inscribed brass name plaque
        b.box(px, 1.6, pz, 1.55, pedH, 1.55, 0x57534e);
        b.box(px, 1.6 + pedH * 0.45, pz + 0.8, 0.95, 0.45, 0.08, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        const sy = 1.6 + pedH;
        // Towering 5.4 m diplomatic bronze figure (trousers, long frock coat, shoulders, dignified head & hat/staff)
        b.box(px - 0.22, sy, pz, 0.34, 1.55, 0.38, bronze);
        b.box(px + 0.22, sy, pz, 0.34, 1.55, 0.38, bronze);
        b.box(px, sy + 1.45, pz, 1.05, 1.85, 0.62, patina); // Victorian diplomatic coat
        b.box(px - 0.64, sy + 1.75, pz + 0.08, 0.26, 1.35, 0.32, highlight);
        b.box(px + 0.64, sy + 1.85, pz + 0.18, 0.26, 1.25, 0.32, highlight);
        b.box(px, sy + 3.3, pz, 0.56, 0.68, 0.56, bronze); // sculpted head
        if (i === 0 || i === 2) {
          b.box(px + 0.72, sy, pz + 0.32, 0.12, 2.35, 0.12, 0xd97706); // ceremonial staff
        }
      }
      // Flagpoles flanking the ceremonial Gaborone plaza with Botswana's sky-blue, black & white stripes
      for (const fx of [-5.2, 5.2]) {
        b.box(fx, 1.05, -2.4, 0.16, 4.4, 0.16, 0xe2e8f0);
        b.box(fx + (fx < 0 ? 0.6 : -0.6), 4.65, -2.4, 1.15, 0.68, 0.1, 0x38bdf8);
        b.box(fx + (fx < 0 ? 0.6 : -0.6), 4.88, -2.38, 1.15, 0.22, 0.12, 0x0f172a);
      }
      return true;
    }

    case 'bw8gcwihabacaves': {
      // Arid western Kalahari ochre sand dunes & ancient dolomite hill cross-section!
      b.box(0, 0, 0, 13.2, 0.6, 11.8, 0xd97706);
      // Hollow dolomite hill dome enclosing the illuminated subterranean cavern
      const dolomite = 0x78716c;
      const darkRock = 0x292524;
      b.box(-4.6, 0.6, -1.2, 3.6, 5.4, 8.2, dolomite);
      b.box(4.6, 0.6, -1.2, 3.6, 5.4, 8.2, dolomite);
      b.box(0, 0.6, -4.6, 12.4, 5.4, 1.8, darkRock);
      b.box(0, 5.6, -1.2, 12.6, 1.65, 8.4, 0xa8a29e);
      b.box(0, 7.25, -1.4, 10.6, 0.75, 6.8, 0xb45309); // Kalahari desert hilltop
      // Desert Namaqua fig tree atop the cave roof sending dramatic roots down into the vault!
      b.box(-1.6, 8.0, -0.8, 0.55, 1.45, 0.55, 0x78350f);
      b.box(-1.6, 9.3, -0.8, 2.4, 0.85, 2.0, 0x4d7c0f);
      b.box(-1.6, 2.8, -0.8, 0.16, 2.85, 0.16, 0x92400e); // hanging fig root piercing cave ceiling
      // Dark cavern floor & gleaming illuminated subterranean mineral pool!
      b.box(0, 0.6, -0.4, 6.4, 0.22, 7.2, 0x1c1917);
      b.box(0.4, 0.78, 1.4, 4.4, 0.14, 3.4, 0x06b6d4, { emissive: 0x0891b2, emissiveIntensity: 0.65 });
      // Cathedral-like illuminated 10 m amber & crystal STALACTITES, STALAGMITES & FLOWSTONE COLUMNS!
      for (const [sx, sz, len] of [[-2.0, -1.8, 2.5], [-0.4, -2.6, 3.0], [1.2, -1.6, 2.7], [2.2, -0.4, 2.1], [-1.0, 0.4, 2.2]]) {
        b.box(sx, 5.6 - len, sz, 0.45, len, 0.45, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.55 });
        b.box(sx, 5.6 - len - 0.45, sz, 0.24, 0.48, 0.24, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      // Full floor-to-ceiling crystal flowstone pillars & glowing stalagmites
      b.box(-2.2, 0.82, -2.8, 0.85, 4.8, 0.85, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.42 });
      b.box(2.0, 0.82, -2.9, 0.92, 4.8, 0.92, 0xeab308, { emissive: 0xca8a04, emissiveIntensity: 0.45 });
      for (const [mx, mz, h] of [[-1.4, 0.8, 1.85], [1.4, -0.2, 2.25], [0.0, -1.4, 2.55]]) {
        b.box(mx, 0.82, mz, 0.62, h, 0.62, 0xd97706, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(mx, 0.82 + h, mz, 0.34, 0.55, 0.34, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      }
      return true;
    }

    case 'bw8solomonswallgorge': {
      // Golden sandy bed of the Motloutse River winding through Botswana's Tuli Block!
      b.box(0, 0, 0, 13.4, 0.6, 11.8, 0xeab308);
      b.box(0, 0.58, 0, 4.4, 0.14, 11.2, 0xfde68a); // wide golden sand-river channel
      b.box(0.0, 0.66, 2.2, 2.8, 0.12, 4.4, 0x0284c7); // shimmering seasonal river pool
      b.box(0.0, 0.74, 2.2, 2.1, 0.08, 3.6, 0x38bdf8, { opacity: 0.75 });
      // Iconic 30 m vertical dark volcanic basalt dyke — SOLOMON'S WALL — split open in the center!
      const basalt = 0x334155;
      const darkBasalt = 0x1e293b;
      const columnar = 0x475569;
      // Left sheer basalt cliff wall with vertical volcanic flutes
      b.box(-4.2, 0.6, -0.6, 4.8, 5.2, 2.3, basalt);
      for (const lx of [-6.0, -4.8, -3.6, -2.4]) {
        b.box(lx, 0.6, 0.58, 0.65, 5.35, 0.45, columnar);
        b.box(lx + 0.5, 0.6, -1.78, 0.6, 5.1, 0.4, darkBasalt);
      }
      // Right sheer basalt cliff wall framing the dramatic river breach gorge
      b.box(4.2, 0.6, -0.6, 4.8, 5.0, 2.3, basalt);
      for (const rx of [2.4, 3.6, 4.8, 6.0]) {
        b.box(rx, 0.6, 0.58, 0.65, 5.15, 0.45, columnar);
        b.box(rx - 0.5, 0.6, -1.78, 0.6, 4.9, 0.4, darkBasalt);
      }
      // Fallen basalt boulders tumbling through the central river breach
      b.box(-1.6, 0.65, 0.4, 1.15, 0.95, 1.05, darkBasalt);
      b.box(1.6, 0.65, -0.4, 1.05, 0.85, 1.1, columnar);
      // Warm red Tuli sandstone koppies & lush emerald MASHATU riverine trees!
      b.box(-4.6, 0.6, -4.0, 3.4, 2.2, 2.6, 0xb45309);
      b.box(4.6, 0.6, -4.0, 3.4, 2.0, 2.6, 0xc2410c);
      for (const [mx, mz] of [[-3.4, 3.4], [3.6, 3.2], [-2.8, -3.4], [3.2, -3.2]]) {
        b.box(mx, 0.6, mz, 0.45, 1.85, 0.45, 0x78350f);
        b.box(mx, 2.35, mz, 2.2, 1.25, 2.1, 0x15803d);
        b.box(mx, 3.35, mz, 1.5, 0.65, 1.5, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇿🇼 ZIMBABWE (+8)
    // ==========================================
    case 'zw8gonarezhouchilojocliffs': {
      // Braided sandy bed & shimmering channels of the Runde River in Gonarezhou ("Place of Elephants")
      b.box(0, 0, 0, 13.4, 0.55, 11.8, 0xfde68a);
      b.box(0, 0.52, 2.6, 12.8, 0.14, 4.6, 0x0284c7);
      b.box(-2.4, 0.58, 2.8, 4.4, 0.18, 1.6, 0xfef3c7); // golden sandbar braid inside the Runde River
      b.box(3.2, 0.58, 3.4, 3.8, 0.16, 1.4, 0xfde68a);
      // Iconic 180 m glowing crimson & terracotta CHILOJO SANDSTONE CLIFFS towering across the entire backdrop!
      const deepCrimson = 0xb91c1c;
      const terracotta = 0xdc2626;
      const sunsetOrange = 0xea580c;
      const goldenOchre = 0xf59e0b;
      b.box(0, 0.55, -3.2, 12.6, 2.2, 4.4, deepCrimson);
      b.box(0, 2.75, -3.5, 12.0, 2.2, 3.8, terracotta, { emissive: 0x991b1b, emissiveIntensity: 0.2 });
      b.box(0, 4.95, -3.8, 11.4, 1.85, 3.2, sunsetOrange, { emissive: 0xc2410c, emissiveIntensity: 0.25 });
      b.box(0, 6.8, -4.0, 10.6, 0.65, 2.8, 0x4d7c0f); // flat emerald bush plateau atop the cliffs
      // Dramatic vertical water-eroded sandstone buttresses & sunlit glowing flutes!
      for (const fx of [-4.8, -2.8, -0.8, 1.2, 3.2, 4.8]) {
        b.box(fx, 0.55, -0.85, 1.15, 5.9, 0.72, sunsetOrange, { emissive: 0xea580c, emissiveIntensity: 0.22 });
        b.box(fx + 0.35, 3.6, -0.62, 0.65, 2.65, 0.32, goldenOchre, { emissive: 0xf59e0b, emissiveIntensity: 0.3 });
      }
      // Sculptural riverside Lowveld BAOBAB tree on the right bank
      b.box(4.8, 0.6, 0.6, 1.35, 2.2, 1.35, 0x9a7b6e);
      b.box(4.8, 2.8, 0.6, 2.6, 0.85, 2.2, 0x65a30d);
      // Pair of Gonarezhou elephants wading across the braided Runde River beneath the glowing red cliffs!
      for (const [ex, ez, s] of [[-1.6, 2.1, 1.05], [0.8, 2.7, 0.85]]) {
        b.box(ex, 0.65, ez, 1.45 * s, 1.15 * s, 0.92 * s, 0x64748b);
        b.box(ex + 0.8 * s, 0.95, ez, 0.72 * s, 0.82 * s, 0.76 * s, 0x475569);
        b.box(ex + 1.22 * s, 0.72, ez, 0.26 * s, 0.85 * s, 0.26 * s, 0x475569);
        b.box(ex + 1.26 * s, 1.05, ez - 0.24 * s, 0.62 * s, 0.16 * s, 0.14 * s, 0xfefce8);
        b.box(ex + 1.26 * s, 1.05, ez + 0.24 * s, 0.62 * s, 0.16 * s, 0.14 * s, 0xfefce8);
      }
      return true;
    }

    case 'zw8chinhoyisleepingpool': {
      // Dolomitic limestone karst hills of Mashonaland West surrounding the sunken WONDER HOLE!
      b.box(0, 0, 0, 13.2, 0.55, 11.8, 0x15803d);
      // Iconic glowing COBALT & ELECTRIC-SAPPHIRE SLEEPING POOL (Chirorodziva) deep inside the sinkhole!
      b.box(0, 0.52, 0.2, 7.6, 0.25, 6.8, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.75 });
      b.box(0, 0.74, 0.2, 5.6, 0.14, 4.8, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.9 });
      // Surrounding vertical dolomitic limestone sinkhole cliffs (open in front for clear cutaway view!)
      const karst = 0x78716c;
      const paleKarst = 0xa8a29e;
      b.box(-4.6, 0.55, -0.4, 3.8, 4.6, 9.6, karst);
      b.box(4.6, 0.55, -0.4, 3.8, 4.6, 9.6, karst);
      b.box(0, 0.55, -4.4, 12.6, 4.9, 2.8, 0x57534e);
      // Overhanging circular Wonder Hole karst roof rim & green woodland fringe
      b.box(-3.8, 5.15, -0.6, 4.8, 1.15, 8.8, paleKarst);
      b.box(3.8, 5.15, -0.6, 4.8, 1.15, 8.8, paleKarst);
      b.box(0, 5.45, -4.2, 12.4, 1.05, 3.2, 0x16a34a);
      b.box(-4.4, 6.3, -0.6, 3.6, 0.65, 7.8, 0x15803d);
      b.box(4.4, 6.3, -0.6, 3.6, 0.65, 7.8, 0x15803d);
      // Hanging limestone stalactites dripping above the electric-blue pool
      for (const [sx, sz, len] of [[-2.0, -2.4, 1.85], [0.2, -2.8, 2.25], [2.2, -2.2, 1.75], [-2.2, 1.4, 1.55], [2.2, 1.2, 1.65]]) {
        b.box(sx, 5.15 - len, sz, 0.42, len, 0.42, 0xd6d3d1);
      }
      // Translucent golden SUNBEAM SHAFTS plunging down through the Wonder Hole into the cobalt pool!
      b.box(-0.6, 0.9, 0.0, 1.35, 5.2, 1.35, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.45, opacity: 0.22 });
      b.box(0.8, 0.9, -0.8, 1.1, 5.2, 1.1, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.45, opacity: 0.2 });
      // Stone viewing stairway & timber railing descending to the edge of the Sleeping Pool
      b.box(-2.4, 0.85, 3.4, 2.6, 0.65, 1.8, 0x94a3b8);
      b.box(-2.4, 1.5, 2.6, 2.4, 0.42, 0.16, 0x78350f);
      return true;
    }

    case 'zw8chimanimanibridalveil': {
      // Lush emerald Manicaland montane forest & crystal plunge pool
      b.box(0, 0, 0, 13.2, 0.6, 11.8, 0x15803d);
      // Jewel-like emerald-turquoise swimming plunge pool at the foot of the falls!
      b.box(0.2, 0.56, 2.4, 7.4, 0.18, 4.6, 0x0d9488);
      b.box(0.2, 0.68, 2.4, 6.2, 0.12, 3.6, 0x2dd4bf, { emissive: 0x14b8a6, emissiveIntensity: 0.45, opacity: 0.85 });
      // Mossy stepped waterfall escarpment
      b.box(0, 0.6, -2.0, 11.6, 4.2, 4.2, 0x57534e);
      b.box(-3.6, 4.8, -1.8, 4.2, 0.85, 3.8, 0x16a34a);
      b.box(3.6, 4.8, -1.8, 4.2, 0.85, 3.8, 0x16a34a);
      // Towering jagged pale-white QUARTZITE PEAKS of the Chimanimani Massif soaring behind!
      const quartzite = 0xe2e8f0;
      const silverRock = 0xcbd5e1;
      b.box(-3.2, 4.8, -4.0, 4.2, 3.2, 2.6, silverRock);
      b.box(-3.2, 8.0, -4.0, 2.4, 1.85, 1.8, quartzite);
      b.box(2.4, 4.8, -4.2, 4.8, 3.6, 2.6, quartzite);
      b.box(2.4, 8.4, -4.2, 2.8, 2.05, 1.8, 0xf8fafc);
      // Iconic 50 m lacy white BRIDAL VEIL FALLS cascading in delicate tiered curtains!
      b.box(0.2, 0.72, 0.18, 2.35, 4.35, 0.36, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.55, opacity: 0.9 });
      b.box(-0.7, 0.72, 0.38, 0.55, 4.15, 0.24, 0xf8fafc, { emissive: 0xe0f2fe, emissiveIntensity: 0.6 });
      b.box(1.1, 0.72, 0.38, 0.55, 4.15, 0.24, 0xf8fafc, { emissive: 0xe0f2fe, emissiveIntensity: 0.6 });
      // Glowing foamy mist cloud billowing where the waterfall strikes the plunge pool!
      b.box(0.2, 0.76, 0.85, 3.4, 0.75, 1.65, 0xf8fafc, { opacity: 0.62 });
      // Giant montane tree ferns & bright scarlet highland protea/disa blooms framing the pool
      for (const [fx, fz] of [[-4.4, 2.8], [4.4, 2.6], [-4.8, 0.2], [4.8, 0.4]]) {
        b.box(fx, 0.6, fz, 0.36, 1.65, 0.36, 0x78350f);
        b.box(fx, 2.15, fz, 2.0, 0.45, 2.0, 0x22c55e);
        b.box(fx + 0.55, 0.85, fz + 0.55, 0.36, 0.42, 0.36, 0xe11d48); // scarlet mountain bloom
      }
      return true;
    }

    case 'zw8khamiruins': {
      // Sunlit Matabeleland granite hillside overlooking the sparkling Khami River
      b.box(0, 0, 0, 13.4, 0.6, 11.8, 0x65a30d);
      b.box(4.8, 0.56, 0.4, 2.4, 0.14, 11.2, 0x0284c7); // Khami River along eastern gorge
      // Iconic UNESCO multi-tiered terraced granite platforms of KHAMI RUINS (Torwa Dynasty)!
      const paleGranite = 0xd6d3d1;
      const darkGranite = 0x57534e;
      const warmStone = 0xa8a29e;
      // Lower grand retaining platform
      b.box(-1.0, 0.6, -0.4, 8.8, 1.65, 8.2, paleGranite);
      // Signature CHECKERED & HERRINGBONE mortarless stone frieze along the front retaining wall!
      for (let i = 0; i < 9; i++) {
        const cx = -4.6 + i * 0.9;
        b.box(cx, 1.45, 3.74, 0.45, 0.42, 0.14, i % 2 === 0 ? darkGranite : 0xf5f5f4);
        b.box(cx + 0.45, 1.03, 3.74, 0.45, 0.42, 0.14, i % 2 === 0 ? darkGranite : 0xf5f5f4);
      }
      // Middle stepped terraced stone platform with checkered granite masonry band
      b.box(-1.2, 2.25, -0.8, 6.6, 1.55, 6.2, warmStone);
      for (let i = 0; i < 7; i++) {
        const cx = -3.9 + i * 0.9;
        b.box(cx, 3.05, 2.34, 0.45, 0.42, 0.14, i % 2 === 0 ? darkGranite : 0xf5f5f4);
        b.box(cx + 0.45, 2.63, 2.34, 0.45, 0.42, 0.14, i % 2 === 0 ? darkGranite : 0xf5f5f4);
      }
      // Upper Hill Complex royal summit platform!
      b.box(-1.4, 3.8, -1.2, 4.4, 1.35, 4.2, paleGranite);
      // Covered stone ceremonial stairway climbing up the central terraces
      b.box(-1.2, 0.6, 4.1, 1.55, 0.95, 1.2, warmStone);
      b.box(-1.2, 1.55, 3.0, 1.35, 1.25, 1.2, darkGranite);
      b.box(-1.2, 2.8, 1.9, 1.25, 1.35, 1.2, warmStone);
      // Royal dhaka-clay circular palace plinths & historic Dominican granite Cross on the summit!
      b.box(-2.2, 5.15, -1.4, 1.65, 0.85, 1.65, 0xb45309); // royal dhaka hut base
      b.box(-2.2, 6.0, -1.4, 1.85, 0.65, 1.85, 0xd97706); // conical thatched roof
      b.box(0.0, 5.15, -0.6, 0.24, 1.35, 0.24, 0xe7e5e4); // historic Cross Platform stone cross
      b.box(0.0, 6.0, -0.6, 0.85, 0.22, 0.22, 0xe7e5e4);
      // Weathered granite kopje boulders & acacia bush
      b.box(-5.2, 0.6, 3.4, 1.65, 1.25, 1.55, 0x78716c);
      b.box(-5.2, 1.85, 3.4, 1.45, 0.85, 1.45, 0x15803d);
      return true;
    }

    case 'zw8bvumbabotanicalgardens': {
      // Terraced lush emerald slopes of the Bvumba ("Mountains of the Mist")!
      b.box(0, 0, 0, 13.2, 0.6, 11.8, 0x15803d);
      b.box(0, 0.6, -2.4, 12.2, 1.25, 6.4, 0x166534);
      b.box(0, 1.85, -3.4, 10.6, 1.25, 4.2, 0x14532d);
      // Tranquil spring-fed highland lily reflection pond in the foreground!
      b.box(0.2, 0.56, 2.4, 8.8, 0.16, 4.2, 0x0284c7);
      b.box(0.2, 0.66, 2.4, 7.8, 0.1, 3.4, 0x38bdf8, { opacity: 0.72 });
      // Floating green lily pads & pink water-lily blossoms
      for (const [lx, lz] of [[-2.4, 2.8], [2.6, 2.0], [-1.2, 1.6], [1.6, 3.4]]) {
        b.box(lx, 0.74, lz, 0.78, 0.08, 0.72, 0x22c55e);
        b.box(lx, 0.82, lz, 0.26, 0.18, 0.26, 0xf472b6);
      }
      // Iconic arched GRANITE GARDEN FOOTBRIDGE spanning the misty reflection pond!
      b.box(0.2, 0.75, 2.4, 1.65, 0.55, 4.4, 0x9ca3af);
      b.box(0.2, 1.25, 2.4, 1.65, 0.45, 2.6, 0xd6d3d1); // arched central crown
      b.box(-0.56, 1.65, 2.4, 0.18, 0.52, 4.0, 0x78716c);
      b.box(0.96, 1.65, 2.4, 0.18, 0.52, 4.0, 0x78716c);
      // Blazing terraced flowerbeds of magenta AZALEAS, violet HYDRANGEAS & golden aloes!
      const blooms: [number, number, number, number][] = [
        [-3.8, 1.85, -0.6, 0xec4899], // glowing magenta azaleas
        [-1.8, 1.85, -0.8, 0xa855f7], // violet hydrangeas
        [2.6, 1.85, -0.6, 0xf43f5e],  // crimson highland blooms
        [4.4, 1.85, -0.8, 0x60a5fa],  // sky-blue hydrangeas
        [-2.8, 3.1, -2.4, 0xec4899],
        [2.8, 3.1, -2.4, 0xfacc15],
      ];
      for (const [bx, by, bz, col] of blooms) {
        b.box(bx, by, bz, 1.85, 0.68, 1.45, col, { emissive: col, emissiveIntensity: 0.22 });
      }
      // Ancient mossy Bunga cloud-forest trees & giant highland tree ferns
      for (const [tx, ty, tz, h] of [[-4.6, 3.1, -3.8, 3.2], [0.0, 3.1, -4.0, 3.8], [4.6, 3.1, -3.6, 3.0]]) {
        b.box(tx, ty, tz, 0.52, h, 0.52, 0x57534e);
        b.box(tx, ty + h, tz, 2.8, 1.45, 2.4, 0x15803d);
        b.box(tx, ty + h + 1.0, tz, 1.8, 0.75, 1.6, 0x22c55e);
      }
      // Signature swirling silver-white BVUMBA MOUNTAIN MIST clouds drifting through the trees!
      b.box(-3.2, 4.8, -1.6, 3.4, 0.85, 2.4, 0xf8fafc, { opacity: 0.48 });
      b.box(2.8, 5.2, -2.2, 3.8, 0.9, 2.4, 0xf8fafc, { opacity: 0.45 });
      b.box(0.0, 3.8, 0.4, 3.2, 0.65, 1.8, 0xf8fafc, { opacity: 0.34 });
      return true;
    }

    case 'zw8chirembabalancingrocks': {
      // Sun-baked Archean granite kopje platform dotted with msasa woodland outside Harare!
      b.box(0, 0, 0, 13.2, 0.6, 11.8, 0x65a30d);
      const granite = 0x9ca3af;
      const darkGranite = 0x64748b;
      const lightGranite = 0xd6d3d1;
      const lichen = 0xea580c;
      // Broad sloping whaleback granite bedrock base
      b.box(0, 0.6, 0, 10.6, 1.05, 8.8, granite);
      b.box(-0.4, 1.65, -0.4, 7.6, 0.85, 6.2, darkGranite);
      // Iconic world-famous THREE-TIER "BANKNOTE STACK" of gravity-defying balanced granite boulders!
      // Tier 1: Massive broad base boulder
      b.box(0.0, 2.5, -0.2, 4.2, 1.65, 3.2, lightGranite);
      b.box(0.4, 3.45, 1.44, 1.4, 0.48, 0.14, lichen); // glowing orange Kalahari lichen patch
      // Tiny razor-thin granite contact fulcrum!
      b.box(0.1, 4.15, -0.2, 0.95, 0.45, 0.85, darkGranite);
      // Tier 2: Huge horizontal overhanging middle monolith defying gravity!
      b.box(-0.15, 4.6, -0.2, 4.8, 1.35, 2.8, granite);
      b.box(-1.6, 5.1, 1.24, 1.25, 0.45, 0.14, 0xf59e0b);
      // Second tiny razor-thin contact point!
      b.box(0.2, 5.95, -0.2, 0.72, 0.42, 0.68, darkGranite);
      // Tier 3: Dramatic rounded crowning top boulder poised impossibly in the sky!
      b.box(0.25, 6.37, -0.2, 2.95, 1.55, 2.25, lightGranite);
      b.box(0.25, 7.92, -0.2, 2.05, 0.48, 1.65, granite);
      b.box(0.95, 7.1, 0.96, 0.95, 0.42, 0.14, lichen);
      // Secondary dramatic balancing rock formations flanking the main banknote stack
      b.box(-4.2, 1.65, 1.4, 2.2, 1.45, 2.0, darkGranite);
      b.box(-4.1, 3.1, 1.4, 0.75, 0.35, 0.75, granite);
      b.box(-3.9, 3.45, 1.4, 2.4, 1.25, 1.85, lightGranite);
      b.box(4.2, 1.65, -1.6, 2.3, 1.75, 2.1, granite);
      b.box(4.4, 3.4, -1.6, 1.75, 1.35, 1.65, lightGranite);
      // Native Zimbabwean reddish-green MSASA trees framing the Epworth kopje!
      for (const [mx, mz] of [[-4.8, -3.2], [4.8, 2.8], [3.6, -4.0]]) {
        b.box(mx, 0.6, mz, 0.38, 2.1, 0.38, 0x78350f);
        b.box(mx, 2.55, mz, 2.2, 0.85, 2.0, 0x15803d);
        b.box(mx, 3.25, mz, 1.45, 0.45, 1.4, 0xd97706); // copper-gold spring msasa flush
      }
      return true;
    }

    case 'zw8gweruantelopepark': {
      // Golden Midlands highveld savanna plains & tranquil reflective lake dam!
      b.box(0, 0, 0, 13.4, 0.6, 11.8, 0xd97706);
      b.box(0, 0.6, -1.0, 12.6, 0.22, 8.2, 0x65a30d);
      b.box(0.8, 0.56, 3.4, 11.4, 0.14, 3.6, 0x0284c7); // shimmering lakeside dam
      b.box(0.8, 0.66, 3.4, 10.4, 0.08, 2.8, 0x38bdf8, { opacity: 0.75 });
      // Sun-warmed granite PRIDE ROCK outcrop on the left with a golden-maned AFRICAN LION!
      b.box(-3.2, 0.82, -1.6, 4.4, 1.45, 3.6, 0x78716c);
      b.box(-3.4, 2.27, -1.8, 3.0, 0.95, 2.4, 0xa8a29e);
      // Majestic golden-maned male lion perched on Pride Rock!
      b.box(-3.0, 3.22, -1.6, 1.35, 0.72, 0.68, 0xf59e0b); // golden body
      b.box(-2.15, 3.45, -1.6, 0.68, 0.88, 0.84, 0x92400e); // full dark-amber lion mane
      b.box(-1.82, 3.62, -1.6, 0.34, 0.42, 0.46, 0xfbbf24); // lion face
      // Lioness resting on the lower ledge
      b.box(-2.4, 2.27, -0.1, 1.15, 0.52, 0.56, 0xfbbf24);
      // Iconic flat-topped Midlands UMBRELLA ACACIAS!
      for (const [ax, az, h] of [[-4.8, -3.6, 3.2], [0.4, -3.8, 3.6]]) {
        b.box(ax, 0.82, az, 0.38, h, 0.38, 0x78350f);
        b.box(ax, 0.82 + h, az, 3.2, 0.45, 2.6, 0x15803d);
        b.box(ax, 1.2 + h, az, 2.2, 0.3, 1.8, 0x22c55e);
      }
      // Cozy traditional Zimbabwean THATCHED CIRCULAR SAFARI LODGE overlooking the dam!
      b.box(3.8, 0.82, -0.6, 2.6, 1.55, 2.6, 0xfef3c7);
      b.box(3.8, 1.35, 0.74, 0.92, 0.75, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(3.8, 2.37, -0.6, 3.2, 0.72, 3.2, 0xb45309); // conical grass thatch roof
      b.box(3.8, 3.09, -0.6, 2.1, 0.65, 2.1, 0xd97706);
      b.box(3.8, 3.74, -0.6, 1.0, 0.45, 1.0, 0x92400e);
      // Pair of stately dark SABLE ANTELOPES with swept-back curved horns grazing on the golden plains!
      for (const [sx, sz] of [[0.4, -0.2], [1.6, 0.9]]) {
        b.box(sx, 0.82, sz, 0.95, 0.55, 0.42, 0x1e293b);
        b.box(sx + 0.45, 1.35, sz, 0.28, 0.58, 0.28, 0x0f172a);
        b.box(sx + 0.22, 1.9, sz, 0.55, 0.22, 0.18, 0xe2e8f0); // swept-back scimitar horns
      }
      return true;
    }

    case 'zw8savevalleyconservancy': {
      // Sweeping Lowveld bush & wide golden sandy channel of the Save River!
      b.box(0, 0, 0, 13.4, 0.6, 11.8, 0xca8a04);
      b.box(0, 0.6, -1.2, 12.6, 0.22, 7.6, 0x4d7c0f);
      b.box(0, 0.56, 3.6, 12.8, 0.16, 3.4, 0xfde68a); // wide golden sandy Save River bed
      b.box(-1.6, 0.66, 3.6, 6.2, 0.12, 1.8, 0x0284c7); // meandering sapphire water channel
      // Sculpted Lowveld granite kopje & cathedral-sized BAOBAB TREE overlooking Save Valley!
      b.box(3.8, 0.82, -2.6, 4.4, 2.2, 3.8, 0x78716c);
      b.box(4.0, 3.02, -2.8, 2.8, 1.35, 2.6, 0xa8a29e);
      // Giant sculptural Lowveld Baobab on the back-left
      b.box(-3.6, 0.82, -2.8, 1.85, 2.65, 1.85, 0x9a7b6e);
      b.box(-3.6, 3.47, -2.8, 1.35, 1.35, 1.35, 0x7c5e52);
      b.box(-3.6, 4.82, -2.8, 3.4, 0.85, 2.8, 0x65a30d);
      b.box(-3.6, 5.55, -2.8, 2.2, 0.55, 2.0, 0x84cc16);
      // Luminous chartreuse-bark FEVER TREES along the Save River edge!
      for (const [fx, fz] of [[-5.0, 1.2], [4.8, 1.2]]) {
        b.box(fx, 0.82, fz, 0.34, 2.55, 0.34, 0xa3e635); // glowing yellow-green fever-tree bark
        b.box(fx, 3.25, fz, 2.2, 0.55, 2.0, 0x16a34a);
      }
      // Critically endangered hook-lipped BLACK RHINOS thriving in Save Valley Conservancy!
      const buildBlackRhino = (rx: number, rz: number, s: number, dir: number) => {
        const darkHide = 0x334155;
        const slateHide = 0x475569;
        b.box(rx - 0.58 * s, 0.82, rz - 0.34 * s, 0.34 * s, 0.74 * s, 0.34 * s, darkHide);
        b.box(rx + 0.58 * s, 0.82, rz - 0.34 * s, 0.34 * s, 0.74 * s, 0.34 * s, darkHide);
        b.box(rx - 0.58 * s, 0.82, rz + 0.34 * s, 0.34 * s, 0.74 * s, 0.34 * s, darkHide);
        b.box(rx + 0.58 * s, 0.82, rz + 0.34 * s, 0.34 * s, 0.74 * s, 0.34 * s, darkHide);
        b.box(rx, 0.82 + 0.68 * s, rz, 1.85 * s, 1.02 * s, 1.02 * s, slateHide);
        // Upright browsing head & prominent curved twin black-rhino horns!
        b.box(rx + dir * 1.15 * s, 0.82 + 1.05 * s, rz, 0.82 * s, 0.68 * s, 0.64 * s, darkHide);
        b.box(rx + dir * 1.52 * s, 0.82 + 1.72 * s, rz, 0.22 * s, 0.78 * s, 0.22 * s, 0xf1f5f9);
        b.box(rx + dir * 1.15 * s, 0.82 + 1.68 * s, rz, 0.2 * s, 0.45 * s, 0.2 * s, 0xcbd5e1);
      };
      buildBlackRhino(-1.4, 0.4, 1.15, 1);
      buildBlackRhino(1.6, -0.4, 0.88, -1);
      // Thorny Lowveld acacia browse shrubs
      b.box(0.4, 0.82, 0.8, 0.95, 0.75, 0.95, 0x15803d);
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
