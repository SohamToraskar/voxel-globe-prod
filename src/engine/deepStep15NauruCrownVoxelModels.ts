import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Deep Step 15 Batch 4 — Nauru (+8), Isle of Man (+8), Jersey (+8), Guernsey (+8) = 32 models
export function buildDeepStep15NauruCrownVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇳🇷 NAURU (+8)
    // ==========================================
    case 'nr15parliamenthouse': {
      // Yaren coastal plaza, manicured tropical lawn & paved approach
      b.box(0, 0, 0, 10.8, 0.7, 8.8, 0x15803d);
      b.box(0, 0.7, 0.4, 9.4, 0.35, 7.0, 0xd6d3d1);
      b.box(0, 1.05, 2.55, 4.0, 0.28, 1.55, 0xe7e5e4); // Grand ceremonial steps
      const white = 0xf8fafc;
      const trim = 0xcbd5e1;
      const roofBlue = 0x1e3a8a;
      const roofBright = 0x1d4ed8;
      // Two-story tropical legislative hall with flanking wing pavilions
      b.box(0, 1.05, -0.55, 7.8, 2.65, 3.8, white);
      b.box(-3.3, 1.05, 0.4, 1.95, 2.2, 2.35, white);
      b.box(3.3, 1.05, 0.4, 1.95, 2.2, 2.35, white);
      // Shaded white veranda colonnade pillars along front facade
      for (const px of [-2.4, -1.6, -0.8, 0.0, 0.8, 1.6, 2.4]) {
        b.box(px, 1.05, 1.55, 0.26, 2.5, 0.26, trim);
      }
      // Warm glowing parliamentary chamber windows & central arched portal
      b.box(0, 1.05, 1.38, 1.1, 1.65, 0.18, 0x78350f);
      for (const wx of [-2.0, -1.2, 1.2, 2.0]) {
        b.box(wx, 1.75, 1.36, 0.48, 0.92, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Deep Pacific-blue stepped hipped roof over main chamber & wings
      b.box(0, 3.7, -0.45, 8.7, 0.45, 4.65, roofBlue);
      b.box(0, 4.15, -0.45, 7.2, 0.45, 3.55, roofBright);
      b.box(0, 4.6, -0.45, 5.3, 0.4, 2.2, roofBlue);
      b.box(0, 5.0, -0.45, 3.5, 0.26, 0.58, 0xfbbf24); // Golden roof ridge emblem
      for (const sx of [-3.3, 3.3]) {
        b.box(sx, 3.25, 0.4, 2.45, 0.38, 2.8, roofBlue);
        b.box(sx, 3.63, 0.4, 1.65, 0.32, 1.95, roofBright);
      }
      // Forecourt flagpole flying Nauru's royal-blue, gold-stripe & white-star flag
      b.box(3.45, 1.05, 2.85, 0.65, 0.45, 0.65, 0x94a3b8);
      b.box(3.45, 1.5, 2.85, 0.16, 4.05, 0.16, 0xe2e8f0);
      b.box(4.1, 4.85, 2.85, 1.3, 0.68, 0.14, 0x1e3a8a);
      b.box(4.1, 5.12, 2.92, 1.3, 0.14, 0.08, 0xfacc15); // Golden equator stripe
      b.box(3.75, 4.92, 2.93, 0.26, 0.24, 0.08, 0xffffff, { emissive: 0xfef08a, emissiveIntensity: 0.45 });
      // Tropical coconut palms framing Yaren Parliament
      for (const [tx, tz] of [[-4.45, 2.7], [-4.6, -2.55], [4.55, -2.5]]) {
        b.box(tx, 0.7, tz, 0.28, 2.75, 0.28, 0x92400e);
        b.box(tx, 3.35, tz, 1.85, 0.44, 0.58, 0x16a34a);
        b.box(tx, 3.35, tz, 0.58, 0.44, 1.85, 0x22c55e);
        b.box(tx, 3.75, tz, 0.95, 0.34, 0.95, 0x15803d);
      }
      return true;
    }

    case 'nr15airportcrossing': {
      // Deep Pacific coral reef shelf & breaking surf along back edge of coastal runway
      b.box(0, 0, -2.65, 11.2, 0.95, 3.6, 0x0369a1);
      b.box(0, 0.92, -2.55, 10.8, 0.22, 3.0, 0x38bdf8, { opacity: 0.78 });
      b.box(0, 0.85, -0.95, 11.0, 0.68, 0.85, 0x94a3b8); // Reinforced concrete reef sea wall
      // Coastal coral-limestone shelf & dark asphalt jet runway running east-west
      b.box(0, 0, 1.85, 11.2, 1.15, 5.6, 0x15803d);
      b.box(0, 1.15, 0.65, 11.0, 0.32, 2.95, 0x334155); // Main 2,150 m jet runway
      for (const rx of [-4.2, -2.6, -1.0, 0.6, 2.2, 3.8]) {
        b.box(rx, 1.48, 0.65, 0.88, 0.08, 0.2, 0xf8fafc); // Crisp runway centerline
      }
      // Intersecting Ring Road crossing right beside the runway threshold with flashing traffic gates!
      b.box(2.55, 1.16, 2.55, 1.95, 0.28, 3.65, 0x475569);
      b.box(1.45, 1.44, 2.35, 0.24, 1.35, 0.24, 0xe2e8f0);
      b.box(2.55, 2.25, 2.35, 2.15, 0.18, 0.18, 0xdc2626); // Red-and-white traffic boom gate
      b.box(1.45, 2.8, 2.35, 0.32, 0.32, 0.32, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      // Waiting colorful island pickup truck paused at the runway crossing
      b.box(2.55, 1.44, 3.55, 1.05, 0.65, 1.55, 0x0ea5e9);
      b.box(2.55, 2.09, 3.3, 0.92, 0.48, 0.78, 0xe0f2fe);
      // Iconic blue-and-yellow Nauru Airlines Boeing 737 jet poised on the coastal tarmac!
      b.box(-1.25, 1.75, 0.65, 4.85, 0.92, 0.95, 0xf8fafc); // Fuselage
      b.box(-1.25, 2.12, 0.65, 4.9, 0.22, 1.0, 0x1d4ed8); // Royal blue stripe
      b.box(-1.25, 1.9, 0.65, 4.9, 0.14, 1.0, 0xfacc15); // Golden equator stripe
      b.box(1.2, 1.8, 0.65, 0.85, 0.65, 0.75, 0xf8fafc); // Tapered nose cone
      b.box(-1.05, 1.92, 0.65, 1.35, 0.18, 4.85, 0xe2e8f0); // Swept wings
      b.box(-0.75, 1.62, -0.65, 0.95, 0.45, 0.48, 0x64748b); // Twin under-wing jet engines
      b.box(-0.75, 1.62, 1.95, 0.95, 0.45, 0.48, 0x64748b);
      b.box(-3.4, 2.65, 0.65, 0.95, 1.55, 0.2, 0x1e3a8a); // Blue tailfin
      b.box(-3.4, 3.25, 0.65, 0.48, 0.4, 0.26, 0xfacc15); // Tail star emblem
      b.box(-3.4, 2.15, 0.65, 0.62, 0.14, 1.95, 0xcbd5e1); // Tailplane
      // Oceanfront Yaren Passenger Terminal & white-and-blue Air-Traffic Control Tower!
      b.box(-2.95, 1.15, 3.45, 4.45, 1.55, 1.95, 0xf8fafc);
      b.box(-2.95, 2.7, 3.45, 4.85, 0.35, 2.25, 0x0284c7);
      b.box(-2.45, 1.75, 2.45, 2.45, 0.75, 0.12, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      b.box(-4.45, 2.7, 3.45, 1.25, 2.25, 1.25, 0xe2e8f0);
      b.box(-4.45, 4.95, 3.45, 1.65, 0.88, 1.65, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
      b.box(-4.45, 5.83, 3.45, 1.85, 0.28, 1.85, 0x1e3a8a);
      // Coastal palms flanking the Ring Road crossing
      for (const [px, pz] of [[4.45, 3.55], [4.55, 2.15]]) {
        b.box(px, 1.15, pz, 0.26, 2.45, 0.26, 0x92400e);
        b.box(px, 3.5, pz, 1.75, 0.48, 1.75, 0x16a34a);
      }
      return true;
    }

    case 'nr15linkbeltoval': {
      // Palm-fringed Aiwo sports grounds & thick emerald terraced embankment!
      b.box(0, 0, 0, 11.0, 0.95, 9.0, 0x15803d);
      // Iconic hard-packed ochre/terracotta phosphate-gravel Aussie Rules Oval pitch!
      b.box(0, 0.95, 0.45, 8.2, 0.38, 5.6, 0xb45309);
      b.box(0, 0.98, 0.45, 6.8, 0.38, 6.2, 0xc26d3a);
      b.box(0, 1.36, 0.45, 5.6, 0.08, 4.4, 0xd97706); // Smooth compacted inner oval
      b.box(0, 1.44, 0.45, 1.65, 0.06, 1.65, 0xf8fafc); // White center square markings
      // Raised grass spectator banks along southern & corner sidelines
      b.box(0, 0.95, 3.85, 7.8, 0.72, 1.15, 0x16a34a);
      // Iconic twin sets of 4 tall white Aussie Rules goal & behind posts at east & west ends!
      for (const gx of [-3.65, 3.65]) {
        b.box(gx, 1.35, -0.42, 0.14, 2.55, 0.14, 0xffffff); // Tall central goal posts
        b.box(gx, 1.35, 0.42, 0.14, 2.55, 0.14, 0xffffff);
        b.box(gx, 1.35, -1.08, 0.12, 1.85, 0.12, 0xe2e8f0); // Outer behind posts
        b.box(gx, 1.35, 1.08, 0.12, 1.85, 0.12, 0xe2e8f0);
      }
      // Fuller two-tier covered corrugated-iron Aiwo timber Grandstand & Clubrooms along northern sideline
      b.box(-0.45, 0.95, -3.25, 7.4, 1.95, 2.15, 0x78350f);
      b.box(-0.45, 1.55, -2.45, 6.8, 0.42, 0.65, 0x1d4ed8); // Blue bench tier
      b.box(-0.45, 2.1, -2.95, 6.8, 0.42, 0.65, 0xfacc15); // Yellow bench tier
      b.box(-0.45, 2.65, -3.45, 6.8, 0.42, 0.65, 0xf8fafc); // Upper white bench tier
      for (const px of [-3.85, -2.15, -0.45, 1.25, 2.95]) {
        b.box(px, 2.25, -2.25, 0.18, 1.85, 0.18, 0xd6d3d1);
      }
      b.box(-0.45, 4.05, -3.05, 7.9, 0.35, 2.75, 0x64748b); // Corrugated grandstand roof
      // Scoreboard & broadcast hut on east flank
      b.box(4.25, 0.95, -2.85, 1.65, 2.25, 1.35, 0x1e293b);
      b.box(4.25, 2.05, -2.15, 1.25, 0.78, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Four tall steel stadium floodlight pylons around Linkbelt Oval
      for (const [lx, lz] of [[-4.55, -2.75], [4.55, 3.15], [-4.55, 3.15], [4.55, -1.05]]) {
        b.box(lx, 0.95, lz, 0.24, 4.35, 0.24, 0x94a3b8);
        b.box(lx, 5.2, lz, 0.85, 0.48, 0.42, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
      }
      // Lush Aiwo coconut palms bordering the oval
      for (const [px, pz] of [[-4.65, 0.35], [4.75, 0.85], [-2.55, 3.85], [2.55, 3.85]]) {
        b.box(px, 1.25, pz, 0.26, 2.45, 0.26, 0x92400e);
        b.box(px, 3.6, pz, 1.75, 0.52, 1.75, 0x22c55e);
      }
      return true;
    }

    case 'nr15denigomodurail': {
      // Coastal Ring Road below & limestone Topside escarpment cut on both sides
      b.box(0, 0, 0, 11.0, 0.85, 8.8, 0x65a30d);
      b.box(0, 0.85, 0.2, 2.8, 0.22, 8.4, 0x475569); // Denigomodu road passing beneath viaduct
      // Raised pale coral-limestone escarpment embankments on left & right sides
      const coral = 0xd6d3d1;
      const rust = 0x9a3412;
      const darkSteel = 0x57534e;
      b.box(-3.85, 0.85, 0, 3.4, 2.65, 6.4, coral);
      b.box(3.85, 0.85, 0, 3.4, 2.65, 6.4, coral);
      b.box(-4.25, 3.5, 2.05, 1.65, 1.65, 1.45, 0xa8a29e); // Exposed Topside coral pinnacle
      // Heavy weathered steel trestle piers & elevated hopper viaduct spanning the road!
      for (const sx of [-1.85, 1.85]) {
        b.box(sx, 0.85, -0.9, 0.42, 2.85, 0.42, darkSteel);
        b.box(sx, 0.85, 0.9, 0.42, 2.85, 0.42, darkSteel);
        b.box(sx, 2.05, 0, 0.32, 0.32, 1.95, rust); // Cross-bracing
      }
      b.box(0, 3.45, 0, 10.6, 0.52, 2.35, rust); // Steel plate-girder viaduct deck
      b.box(0, 3.97, -1.05, 10.4, 0.62, 0.18, darkSteel); // Side bridge railings
      b.box(0, 3.97, 1.05, 10.4, 0.62, 0.18, darkSteel);
      // Narrow-gauge steel rail tracks running straight across
      b.box(0, 3.98, -0.38, 10.6, 0.12, 0.14, 0x94a3b8);
      b.box(0, 3.98, 0.38, 10.6, 0.12, 0.14, 0x94a3b8);
      // Iconic overhead corrugated phosphate crusher & hopper chute tower on left bank!
      b.box(-3.65, 3.5, -2.05, 2.55, 3.25, 2.25, 0x78716c);
      b.box(-3.65, 6.75, -2.05, 2.85, 0.72, 2.55, rust);
      b.box(-3.65, 5.45, -0.35, 1.35, 0.95, 1.55, 0x64748b); // Overhead ore conveyor chute
      // Bright yellow narrow-gauge Nauru shunting locomotive & twin phosphate hopper cars!
      b.box(2.55, 4.1, 0, 2.45, 1.05, 1.25, 0xeab308); // Yellow diesel hood
      b.box(1.95, 5.15, 0, 1.15, 1.05, 1.2, 0xca8a04); // Locomotive cab
      b.box(1.95, 5.45, 0, 1.22, 0.46, 0.92, 0xbae6fd); // Cab window
      b.box(3.8, 4.55, 0, 0.16, 0.36, 0.36, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
      for (const wx of [-0.35, -2.45]) {
        b.box(wx, 4.1, 0, 1.75, 0.92, 1.2, 0x475569);
        b.box(wx, 5.02, 0, 1.45, 0.44, 0.95, 0xf5f5f4); // Heaped crushed phosphate
      }
      // Coastal palms beside the Denigomodu road cut
      for (const [px, pz] of [[3.95, 3.35], [-3.95, 3.45]]) {
        b.box(px, 0.85, pz, 0.26, 2.55, 0.26, 0x92400e);
        b.box(px, 3.3, pz, 1.75, 0.52, 1.75, 0x16a34a);
      }
      return true;
    }

    case 'nr15ewacoralcape': {
      // Deep crystal-clear equatorial turquoise reef shallows & Pacific horizon
      b.box(0, 0, 0.4, 11.2, 0.85, 9.2, 0x0369a1);
      b.box(0, 0.82, 0.8, 10.6, 0.22, 7.8, 0x06b6d4, { opacity: 0.8 });
      // White sandy Ewa shoreline & fuller emerald pandanus headland at rear left
      b.box(-1.85, 0.85, -2.55, 7.2, 0.72, 3.45, 0xfef3c7);
      b.box(-2.45, 1.55, -2.95, 5.85, 1.15, 2.65, 0x15803d);
      // Historic Capelle waterfront trading storehouse & timber pier on right rear!
      b.box(3.35, 0.85, -2.85, 2.85, 1.35, 1.95, 0xf8fafc);
      b.box(3.35, 2.2, -2.85, 3.15, 0.42, 2.25, 0x0284c7);
      b.box(3.85, 0.85, -0.85, 1.45, 0.62, 2.45, 0x92400e); // Timber reef jetty
      // Iconic wave-sculpted pale fossil-coral limestone SEA ARCH spanning over foaming surf!
      const coralLight = 0xe7e5e4;
      const coralWarm = 0xd6d3d1;
      const coralDark = 0xa8a29e;
      // Massive sculpted left & right coral piers
      b.box(-2.25, 0.85, 0.85, 2.35, 3.15, 2.45, coralDark);
      b.box(-2.45, 4.0, 0.85, 1.85, 1.05, 1.95, coralWarm);
      b.box(2.55, 0.85, 1.05, 2.15, 2.95, 2.25, coralDark);
      b.box(2.65, 3.8, 1.05, 1.65, 1.15, 1.75, coralLight);
      // Sweeping sculpted natural fossil-coral arch bridge span across the turquoise channel
      b.box(0.15, 3.45, 0.95, 5.15, 1.15, 1.95, coralLight);
      b.box(0.15, 4.6, 0.95, 3.85, 0.58, 1.45, coralWarm);
      b.box(-0.6, 5.18, 0.95, 1.45, 0.52, 1.05, 0x22c55e); // Hardy green scrub atop arch!
      // White foaming Pacific waves surging cleanly under the coral arch
      b.box(0.15, 0.98, 1.05, 2.75, 0.16, 2.95, 0xe0f2fe, { opacity: 0.88 });
      b.box(0.15, 1.02, 2.95, 4.8, 0.14, 0.72, 0xffffff, { opacity: 0.85 });
      // Jagged outer fossil coral reef pinnacles
      b.box(-3.95, 0.85, 2.65, 1.05, 1.75, 1.05, coralWarm);
      b.box(3.95, 0.85, 2.85, 0.95, 1.45, 0.95, coralDark);
      // Swaying equatorial coconut palms & pandanus crowning Ewa headland
      for (const [px, pz, h] of [[-4.05, -2.95, 2.75], [-2.15, -3.25, 3.05], [-0.35, -2.85, 2.35]]) {
        b.box(px, 2.65, pz, 0.28, h, 0.28, 0x92400e);
        b.box(px, 2.65 + h, pz, 1.95, 0.45, 0.6, 0x16a34a);
        b.box(px, 2.65 + h, pz, 0.6, 0.45, 1.95, 0x22c55e);
      }
      return true;
    }

    case 'nr15ijuwwwiiguns': {
      // Deep eastern Pacific ocean along front & rising limestone bluff of Cape Ijuw
      b.box(0, 0, 2.65, 11.0, 0.75, 3.8, 0x0369a1);
      b.box(0, 0.72, 2.7, 10.6, 0.18, 3.1, 0x38bdf8, { opacity: 0.75 });
      // Stepped pale-grey coral-limestone Cape Ijuw headland
      const limestone = 0xa8a29e;
      const concrete = 0x78716c;
      const rustSteel = 0x7c2d12;
      const gunDark = 0x451a03;
      b.box(0, 0, -1.15, 11.0, 1.65, 5.5, limestone);
      b.box(-0.5, 1.65, -1.55, 9.4, 1.15, 4.5, 0x15803d); // Lush plateau turf
      // Reinforced octagonal WWII concrete coastal pillbox bunker on left ridge
      b.box(-2.45, 2.8, -1.45, 3.25, 1.75, 2.85, concrete);
      b.box(-2.45, 4.55, -1.45, 3.55, 0.38, 3.15, 0x57534e); // Thick concrete roof slab
      b.box(-2.45, 3.55, -0.0, 1.9, 0.44, 0.24, 0x1e293b); // Dark horizontal embrasure slit
      b.box(-2.95, 4.93, -1.75, 1.75, 0.48, 1.45, 0x22c55e); // Tropical vines reclaiming bunker
      // Circular stone-and-concrete gun pit on right with twin weathered 150 mm coastal naval guns!
      b.box(2.15, 2.8, -0.85, 3.45, 0.92, 3.25, concrete);
      b.box(2.15, 3.72, -0.85, 1.75, 1.05, 1.65, rustSteel); // Armored gun shield & turret base
      // Twin long weathered 150 mm coastal defense cannon barrels aimed east over the Pacific!
      b.box(1.75, 4.25, 0.6, 0.34, 0.34, 2.95, gunDark);
      b.box(2.55, 4.25, 0.6, 0.34, 0.34, 2.95, gunDark);
      b.box(1.75, 4.35, 1.95, 0.4, 0.4, 0.38, rustSteel); // Muzzle rings
      b.box(2.55, 4.35, 1.95, 0.4, 0.4, 0.38, rustSteel);
      // Sea-almond trees & coral boulders framing historic Cape Ijuw
      for (const [tx, tz] of [[-4.35, -2.55], [4.35, -2.45], [-0.25, -3.1]]) {
        b.box(tx, 2.8, tz, 0.3, 2.05, 0.3, 0x78350f);
        b.box(tx, 4.5, tz, 1.75, 1.25, 1.75, 0x16a34a);
      }
      b.box(-3.95, 1.65, 0.75, 1.2, 0.95, 1.05, 0xd6d3d1);
      return true;
    }

    case 'nr15anibareharbour': {
      // Deep blue open Pacific (front) & sheltered turquoise coral-cut boat basin (center)
      b.box(0, 0, 0, 11.2, 0.92, 9.2, 0x0369a1);
      b.box(-0.15, 0.88, -0.35, 8.0, 0.22, 5.4, 0x06b6d4, { opacity: 0.85 });
      // Palm-lined Anibare coastal quay, cliff terrace & concrete boat ramp along back
      b.box(0, 0.92, -3.45, 11.0, 1.15, 2.25, 0xd6d3d1);
      b.box(-2.4, 2.07, -3.85, 5.6, 0.55, 1.45, 0x15803d);
      b.box(2.15, 1.02, -2.25, 2.05, 0.52, 1.65, 0x94a3b8); // Concrete launching slipway
      // Twin curved concrete breakwater arms lined with heavy grey armor-rock blocks enclosing the harbor!
      const conc = 0xcbd5e1;
      const armor = 0x64748b;
      b.box(-4.45, 0.92, -0.25, 1.45, 1.25, 5.4, conc);
      b.box(-2.85, 0.92, 2.25, 4.05, 1.25, 1.45, conc);
      b.box(-4.95, 0.92, 1.45, 0.85, 0.95, 2.65, armor); // Armor-rock wave shield
      b.box(4.45, 0.92, -0.25, 1.45, 1.25, 5.4, conc);
      b.box(2.95, 0.92, 2.25, 3.85, 1.25, 1.45, conc);
      b.box(4.95, 0.92, 1.45, 0.85, 0.95, 2.65, armor);
      // Iconic twin red (port) and green (starboard) navigation channel beacons at harbor mouth!
      b.box(-1.15, 2.17, 2.25, 0.65, 1.95, 0.65, 0xdc2626);
      b.box(-1.15, 4.12, 2.25, 0.46, 0.42, 0.46, 0xfca5a5, { emissive: 0xef4444, emissiveIntensity: 0.95 });
      b.box(1.35, 2.17, 2.25, 0.65, 1.95, 0.65, 0x16a34a);
      b.box(1.35, 4.12, 2.25, 0.46, 0.42, 0.46, 0x86efac, { emissive: 0x22c55e, emissiveIntensity: 0.95 });
      // Three colorful Nauruan fishing skiffs moored inside the calm turquoise basin
      for (const [bx, bz, col] of [[-2.35, -0.85, 0xf8fafc], [-0.35, -1.15, 0xfacc15], [2.45, -0.15, 0xf97316]]) {
        b.box(bx, 1.05, bz, 0.82, 0.45, 2.05, col);
        b.box(bx, 1.5, bz - 0.15, 0.62, 0.42, 0.72, 0x0284c7); // Cabin canopy
      }
      // Fishermen's blue-roofed Anibare fish-market shed & coastal palms behind quay
      b.box(-3.15, 2.07, -3.45, 2.85, 1.35, 1.45, 0xf8fafc);
      b.box(-3.15, 3.42, -3.45, 3.15, 0.42, 1.75, 0x0284c7);
      for (const px of [-0.35, 3.65]) {
        b.box(px, 2.07, -3.75, 0.28, 2.55, 0.28, 0x92400e);
        b.box(px, 4.5, -3.75, 1.85, 0.52, 1.85, 0x22c55e);
      }
      return true;
    }

    case 'nr15anabarperches': {
      // Shimmering brackish emerald Anabar lagoon pool & coral limestone terrace base
      b.box(0, 0, 0, 11.0, 0.92, 9.0, 0xfef3c7);
      b.box(-1.15, 0.88, 0.85, 7.4, 0.26, 5.6, 0x14b8a6, { opacity: 0.88 });
      b.box(-1.15, 0.96, 0.85, 5.4, 0.18, 3.8, 0x2dd4bf, { opacity: 0.75 });
      // Raised pale coral rock bluff & lush green pandanus grove at rear
      b.box(0, 0.92, -3.05, 10.8, 1.15, 2.75, 0x15803d);
      b.box(3.85, 0.92, 0.75, 2.85, 0.95, 5.15, 0xd6d3d1); // Limestone shore shelf
      b.box(4.15, 1.87, -0.25, 1.95, 0.75, 2.45, 0xa8a29e); // Coral outcrop
      // Iconic traditional Nauruan wooden Iti frigatebird roosting perches!
      const wood = 0x78350f;
      const crossWood = 0x92400e;
      for (const [fx, fz, h] of [[2.85, -0.85, 3.05], [3.65, 1.45, 2.65], [0.55, -2.05, 3.35]]) {
        b.box(fx - 0.58, 1.75, fz, 0.18, h, 0.18, wood);
        b.box(fx + 0.58, 1.75, fz, 0.18, h, 0.18, wood);
        b.box(fx, 1.75 + h - 0.2, fz, 1.75, 0.18, 0.2, crossWood); // Horizontal roost bar
        b.box(fx, 1.75 + h * 0.55, fz, 1.45, 0.16, 0.18, crossWood);
        // Sleek black-winged frigatebird (Itsi) perched proudly on top!
        b.box(fx, 1.75 + h, fz, 0.45, 0.52, 0.65, 0x0f172a);
        b.box(fx, 1.75 + h + 0.16, fz + 0.32, 0.26, 0.26, 0.28, 0xdc2626, { emissive: 0xb91c1c, emissiveIntensity: 0.35 }); // Crimson pouch
        b.box(fx - 0.58, 1.75 + h + 0.12, fz, 0.78, 0.16, 0.34, 0x1e293b);
        b.box(fx + 0.58, 1.75 + h + 0.12, fz, 0.78, 0.16, 0.34, 0x1e293b);
      }
      // Open-sided thatched traditional Nauruan seaside shelter overlooking the lagoon
      b.box(-3.25, 2.07, -2.65, 2.85, 0.35, 2.35, 0x92400e);
      for (const [cx, cz] of [[-4.35, -3.55], [-2.15, -3.55], [-4.35, -1.75], [-2.15, -1.75]]) {
        b.box(cx, 2.42, cz, 0.2, 1.65, 0.2, wood);
      }
      b.box(-3.25, 4.07, -2.65, 3.25, 0.48, 2.75, 0xd97706); // Woven pandanus thatch roof
      b.box(-3.25, 4.55, -2.65, 2.15, 0.42, 1.75, 0xb45309);
      // Soaring frigatebird silhouetted high above Anabar's emerald pool
      b.box(-1.35, 5.45, 0.55, 0.38, 0.26, 0.68, 0x0f172a);
      b.box(-2.2, 5.52, 0.55, 1.35, 0.14, 0.38, 0x1e293b);
      b.box(-0.5, 5.52, 0.55, 1.35, 0.14, 0.38, 0x1e293b);
      // Swaying coconut palms framing the northern pools
      for (const [px, pz] of [[-4.45, 2.05], [4.45, -2.95], [-0.95, -3.25]]) {
        b.box(px, 0.92, pz, 0.26, 2.85, 0.26, 0x92400e);
        b.box(px, 3.65, pz, 1.85, 0.52, 1.85, 0x16a34a);
      }
      return true;
    }

    // ==========================================
    // 🇮🇲 ISLE OF MAN (+8)
    // ==========================================
    case 'im15pointofayre': {
      // Deep swirling Irish Sea tides & sweeping northern pebble shingle spit
      b.box(0, 0, 0, 11.2, 0.85, 9.2, 0x0369a1);
      b.box(0, 0.82, 0.4, 10.8, 0.2, 8.4, 0x0ea5e9, { opacity: 0.72 });
      // Curved gravel shingle beach spit tapering boldly out toward the sea
      b.box(-0.95, 0.85, -0.55, 8.2, 0.92, 5.8, 0xd6d3d1);
      b.box(2.45, 0.85, 1.75, 3.85, 0.75, 3.15, 0xa8a29e);
      b.box(-2.25, 1.77, -1.75, 4.65, 0.48, 3.15, 0x65a30d); // Coastal heather heath
      // Iconic 1818 Robert Stevenson 30 m Point of Ayre Lighthouse with twin bold crimson stripes!
      const white = 0xf8fafc;
      const crimson = 0xdc2626;
      b.box(-1.25, 1.77, -0.85, 2.35, 1.45, 2.35, white);
      b.box(-1.25, 3.22, -0.85, 2.05, 1.25, 2.05, crimson); // Lower red stripe
      b.box(-1.25, 4.47, -0.85, 1.85, 1.35, 1.85, white);
      b.box(-1.25, 5.82, -0.85, 1.65, 1.15, 1.65, crimson); // Upper red stripe
      b.box(-1.25, 6.97, -0.85, 1.48, 1.05, 1.48, white);
      b.box(-1.25, 8.02, -0.85, 1.92, 0.32, 1.92, 0x1e293b); // Black iron gallery deck
      b.box(-1.25, 8.34, -0.85, 1.25, 0.92, 1.25, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.15 });
      b.box(-1.25, 9.26, -0.85, 1.42, 0.48, 1.42, 0x1e293b); // Black lantern cupola
      // Stevenson whitewashed lighthouse keeper's twin cottages & walled fog-signal compound
      b.box(-3.35, 1.77, -1.25, 2.45, 1.65, 2.35, white);
      b.box(-3.35, 3.42, -1.25, 2.65, 0.55, 2.55, 0x334155); // Dark Manx slate roof
      b.box(-3.35, 2.28, -0.05, 0.62, 0.58, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(-3.25, 1.77, 0.85, 2.35, 0.65, 0.28, 0xe2e8f0); // Compound wall
      // Famous petite 1899 outer red-and-white "Winkie" fog-horn beacon closer to the waves!
      b.box(2.85, 1.6, 1.85, 1.35, 1.05, 1.35, white);
      b.box(2.85, 2.65, 1.85, 1.12, 0.82, 1.12, crimson);
      b.box(2.85, 3.47, 1.85, 0.95, 0.68, 0.95, white);
      b.box(2.85, 4.15, 1.85, 0.72, 0.54, 0.72, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.95 });
      b.box(2.85, 4.69, 1.85, 0.85, 0.32, 0.85, 0x1e293b);
      return true;
    }

    case 'im15cregneash': {
      // Rolling southern Manx moorland hillside & grey dry-stone pasture walls
      b.box(0, 0, 0, 11.0, 0.95, 9.0, 0x15803d);
      b.box(0, 0.95, -1.35, 10.2, 0.72, 5.4, 0x16a34a);
      // Iconic Manx grey dry-stone boundary walls framing the Cregneash croft yard
      const dryStone = 0x78716c;
      b.box(0, 0.95, 3.65, 9.8, 0.72, 0.45, dryStone);
      b.box(-4.7, 0.95, 0.5, 0.45, 0.72, 6.4, dryStone);
      b.box(4.7, 0.95, 0.5, 0.45, 0.72, 6.4, dryStone);
      b.box(0.65, 0.95, 1.75, 0.4, 0.65, 3.7, dryStone); // Inner paddock wall
      // Whitewashed Manx stone croft cottage (Harry Kelly's Cottage) with deep golden rope-tied thatch!
      const whitewash = 0xf5f5f4;
      const thatch = 0xd97706;
      const thatchLight = 0xeab308;
      b.box(-1.75, 1.67, -1.15, 4.65, 1.95, 2.75, whitewash);
      b.box(-1.75, 1.67, 0.25, 0.72, 1.35, 0.14, 0xb91c1c); // Crimson traditional Manx door
      for (const wx of [-3.1, -0.4]) {
        b.box(wx, 2.28, 0.25, 0.65, 0.65, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Stepped storm-lashed golden straw thatch roof & stone gable chimneys
      b.box(-1.75, 3.62, -1.15, 5.1, 0.48, 3.15, thatch);
      b.box(-1.75, 4.1, -1.15, 4.75, 0.48, 2.25, thatchLight);
      b.box(-1.75, 4.58, -1.15, 4.4, 0.44, 1.35, thatch);
      b.box(-1.75, 5.02, -1.15, 4.2, 0.26, 0.52, 0x92400e); // Woven straw rope ridge!
      b.box(-3.8, 4.65, -1.15, 0.58, 1.25, 0.58, whitewash);
      b.box(0.3, 4.65, -1.15, 0.58, 1.15, 0.58, whitewash);
      // Neighboring thatched smithy & stone turner's shed at right rear
      b.box(2.85, 1.67, -1.65, 2.75, 1.65, 2.15, 0xa8a29e);
      b.box(2.85, 3.32, -1.65, 3.05, 0.55, 2.45, 0x334155);
      b.box(2.85, 3.87, -1.65, 2.45, 0.45, 1.55, 0x475569);
      // Iconic brown four-horned Manx Loaghtan sheep grazing in the front pasture!
      for (const [sx, sz] of [[2.25, 1.55], [3.55, 2.35], [-2.45, 2.25]]) {
        b.box(sx, 0.95, sz, 0.92, 0.62, 0.52, 0x78350f); // Moorit brown wool body
        b.box(sx + 0.48, 1.28, sz, 0.36, 0.36, 0.34, 0x451a03); // Head
        b.box(sx + 0.55, 1.6, sz - 0.18, 0.18, 0.26, 0.12, 0xd6d3d1); // Curved Loaghtan horns!
        b.box(sx + 0.55, 1.6, sz + 0.18, 0.18, 0.26, 0.12, 0xd6d3d1);
      }
      // Golden Manx gorse bushes dotting the southern headland
      for (const [gx, gz] of [[-4.15, -3.05], [4.15, -3.05]]) {
        b.box(gx, 1.67, gz, 1.35, 0.85, 1.15, 0xeab308);
      }
      return true;
    }

    case 'im15ttgrandstand': {
      // Glencrutchery Road paddock grounds & iconic TT start/finish asphalt straightaway!
      b.box(0, 0, 0, 11.2, 0.92, 9.0, 0x15803d);
      b.box(0, 0.92, 1.95, 11.0, 0.28, 3.55, 0x334155); // Race track tarmac & pit lane
      // Bold black-and-white checkered start/finish line stripe!
      for (let i = 0; i < 6; i++) {
        const cz = 0.55 + i * 0.55;
        b.box(-0.24, 1.21, cz, 0.46, 0.06, 0.48, i % 2 === 0 ? 0xffffff : 0x0f172a);
        b.box(0.24, 1.21, cz, 0.46, 0.06, 0.48, i % 2 === 0 ? 0x0f172a : 0xffffff);
      }
      // Two sleek colorful TT racing superbikes lined up on the start grid!
      for (const [bx, bz, col] of [[-1.75, 1.45, 0xdc2626], [-2.65, 2.55, 0x0284c7]]) {
        b.box(bx, 1.22, bz, 1.25, 0.46, 0.36, col);
        b.box(bx + 0.38, 1.62, bz, 0.42, 0.36, 0.3, 0xf8fafc); // Rider helmet
        b.box(bx - 0.4, 1.22, bz, 0.36, 0.36, 0.26, 0x0f172a);
        b.box(bx + 0.45, 1.22, bz, 0.36, 0.36, 0.26, 0x0f172a);
      }
      // Iconic heritage racing-green & white timber TT Grandstand & Pit Boxes along north side!
      const raceGreen = 0x14532d;
      const white = 0xf8fafc;
      b.box(-1.35, 0.92, -1.85, 6.85, 2.25, 2.75, raceGreen);
      b.box(-1.35, 1.45, -0.45, 6.65, 0.42, 0.52, white); // Front pit wall
      b.box(-1.35, 1.9, -1.15, 6.45, 0.42, 0.62, 0xdc2626); // Tiered red spectator seating
      b.box(-1.35, 2.45, -1.85, 6.45, 0.42, 0.62, 0xfacc15);
      for (const px of [-4.45, -2.35, -0.25, 1.75]) {
        b.box(px, 1.85, -0.45, 0.2, 2.55, 0.2, white);
      }
      b.box(-1.35, 4.35, -1.65, 7.35, 0.42, 3.15, raceGreen); // Grandstand pitched canopy
      b.box(-1.35, 4.77, -1.65, 5.8, 0.36, 1.65, white); // Iconic white "TT" fascia sign
      // Legendary tall green-and-white Manual Lap Scoreboard Tower at right!
      b.box(3.75, 0.92, -1.55, 2.55, 4.75, 1.65, raceGreen);
      b.box(3.75, 5.67, -1.55, 2.85, 0.4, 1.95, white);
      for (const sy of [1.95, 2.85, 3.75, 4.65]) {
        b.box(3.75, sy, -0.68, 2.05, 0.58, 0.14, 0x0f172a);
        b.box(3.75, sy + 0.08, -0.6, 1.6, 0.32, 0.08, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      }
      // Red Manx Triskelion Start/Finish overhead gantry spanning the track
      b.box(0.0, 1.2, 0.15, 0.26, 3.55, 0.26, white);
      b.box(0.0, 1.2, 3.75, 0.26, 3.55, 0.26, white);
      b.box(0.0, 4.25, 1.95, 0.38, 0.65, 3.85, 0xdc2626);
      return true;
    }

    case 'im15ramseybridge': {
      // Deep tidal Sulby River flowing through Ramsey Harbour toward Ramsey Bay
      b.box(0, 0, 0, 11.2, 0.85, 9.2, 0x0369a1);
      b.box(0, 0.82, 0, 10.8, 0.18, 5.4, 0x0ea5e9, { opacity: 0.78 });
      // Solid stone harbour quays on north & south riverbanks
      const quay = 0x94a3b8;
      b.box(0, 0.85, -3.45, 11.0, 1.45, 2.35, quay);
      b.box(0, 0.85, 3.45, 11.0, 1.45, 2.35, quay);
      // Central cylindrical grey-stone masonry pivot drum pier in mid-river!
      b.box(0, 0.85, 0, 2.45, 1.65, 2.45, 0x78716c);
      b.box(0, 2.5, 0, 2.65, 0.32, 2.65, 0x57534e);
      // Iconic 1892 CRIMSON-RED Victorian wrought-iron lattice Swing Bridge spanning the Sulby!
      const crimson = 0xb91c1c;
      const darkRed = 0x991b1b;
      b.box(0, 2.3, 0, 2.45, 0.42, 7.85, 0x475569); // Bridge roadway deck
      for (const tx of [-1.15, 1.15]) {
        b.box(tx, 2.72, 0, 0.26, 1.25, 7.6, crimson);
        b.box(tx, 3.97, 0, 0.28, 0.92, 4.6, darkRed); // Raised central arch crest
        b.box(tx, 4.89, 0, 0.3, 0.42, 2.4, crimson);
      }
      for (const tz of [-1.55, 0.0, 1.55]) {
        b.box(0, 4.72, tz, 2.52, 0.26, 0.26, darkRed);
      }
      // Victorian operator's control cabin perched beside the bridge
      b.box(-2.45, 2.3, -3.25, 1.45, 1.65, 1.35, 0xf8fafc);
      b.box(-2.45, 3.95, -3.25, 1.65, 0.42, 1.55, 0x334155);
      // Pastel Georgian Ramsey quayside terrace (buttercup yellow, seafoam, rose-cream) along north bank!
      for (const [hx, col] of [[2.85, 0xfef08a], [4.55, 0x99f6e4], [-4.35, 0xfde68a]]) {
        b.box(hx, 2.3, -3.55, 1.65, 2.45, 1.85, col);
        b.box(hx, 4.75, -3.55, 1.8, 0.62, 1.95, 0x334155);
        b.box(hx, 3.15, -2.6, 0.48, 0.58, 0.12, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.4 });
      }
      // Gleaming white sailing yacht waiting in Ramsey Harbour channel
      b.box(3.45, 0.98, 0.35, 2.35, 0.55, 0.95, 0xf8fafc);
      b.box(3.45, 1.53, 0.35, 0.14, 3.35, 0.14, 0xe2e8f0);
      b.box(4.0, 2.5, 0.35, 1.05, 1.95, 0.12, 0xfefce8);
      return true;
    }

    case 'im15niarbylbay': {
      // Deep churning Irish Sea western cove & rugged dark Manx slate headland
      b.box(0, 0, 1.45, 11.2, 0.85, 6.4, 0x0369a1);
      b.box(0, 0.82, 1.75, 10.8, 0.2, 5.4, 0x38bdf8, { opacity: 0.72 });
      const slateDark = 0x334155;
      const slateMid = 0x475569;
      // Dramatic protruding dark-slate tidal rock ledges & sea stacks on right
      b.box(2.05, 0.85, 1.15, 4.85, 1.15, 3.95, slateDark);
      b.box(3.45, 2.0, 1.85, 1.85, 1.45, 1.75, slateMid); // Sea stack outcrop
      // Exposed 420 Ma IAPETUS SUTURE TECTONIC FAULT LINE (contrasting pale quartz & ochre seam!)
      b.box(1.65, 2.02, 0.95, 0.46, 0.26, 4.15, 0xfef3c7, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(2.2, 2.02, 0.95, 0.42, 0.22, 3.85, 0xb45309); // Contrasting Avalonia/Laurentia rock band
      // Steep green Dalby coastal bluff & purple-heather headland rising behind the cottage
      b.box(-1.35, 0.85, -2.15, 8.6, 1.65, 4.65, 0x15803d);
      b.box(-2.75, 2.5, -2.95, 5.65, 1.45, 2.85, 0x16a34a);
      b.box(-2.75, 3.95, -3.25, 3.85, 0.52, 1.75, 0x9333ea); // Purple Manx heather ridge
      // Iconic snow-white Niarbyl thatched fisherman's cottage perched above the sea!
      b.box(-2.15, 2.5, -0.75, 3.85, 1.75, 2.35, 0xf8fafc);
      b.box(-2.15, 2.5, 0.46, 0.62, 1.15, 0.14, 0x0284c7); // Coastal blue door
      for (const wx of [-3.25, -1.05]) {
        b.box(wx, 3.05, 0.46, 0.58, 0.56, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      }
      // Golden thatched roof & twin whitewashed stone chimneys
      b.box(-2.15, 4.25, -0.75, 4.25, 0.46, 2.75, 0xd97706);
      b.box(-2.15, 4.71, -0.75, 3.85, 0.46, 1.95, 0xeab308);
      b.box(-2.15, 5.17, -0.75, 3.45, 0.36, 1.05, 0xb45309);
      b.box(-3.75, 5.05, -0.75, 0.52, 1.05, 0.52, 0xf8fafc);
      b.box(-0.55, 5.05, -0.75, 0.52, 1.05, 0.52, 0xf8fafc);
      // Low whitewashed garden sea wall & white foam breaking on the fault rocks
      b.box(-2.15, 2.5, 1.05, 4.25, 0.55, 0.28, 0xe2e8f0);
      b.box(0.65, 0.98, 3.15, 5.2, 0.14, 0.72, 0xe0f2fe, { opacity: 0.85 });
      return true;
    }

    case 'im15glenmaye': {
      // Lush mossy Manx slate ravine & sparkling turquoise plunge pool stream!
      b.box(0, 0, 0, 10.8, 0.55, 8.8, 0x14532d);
      b.box(0.15, 0.52, 1.65, 4.4, 0.25, 5.2, 0x0284c7); // Clear stream & plunge pool
      b.box(0.15, 0.72, 1.25, 3.2, 0.14, 3.6, 0x38bdf8, { opacity: 0.82 });
      // Steep dark mossy Manx slate gorge cliffs rising on back, left & right!
      const slate = 0x334155;
      const mossSlate = 0x3f6212;
      b.box(0, 0.55, -2.55, 9.6, 3.45, 2.95, slate); // High waterfall headwall cliff
      b.box(-3.65, 0.55, 0.35, 3.15, 2.65, 6.2, slate); // Left gorge canyon wall
      b.box(3.85, 0.55, 0.35, 2.85, 2.45, 6.2, slate); // Right gorge canyon wall
      b.box(-3.65, 3.2, 0.2, 2.95, 0.65, 5.8, mossSlate);
      b.box(3.85, 3.0, 0.2, 2.65, 0.65, 5.8, mossSlate);
      // Sparkling multi-tier silver-and-cyan Glen Maye Waterfall tumbling down slate ledges!
      b.box(0.15, 3.55, -1.65, 1.85, 0.55, 1.65, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(0.15, 2.15, -0.95, 1.55, 1.95, 0.48, 0xe0f2fe, { opacity: 0.9 });
      b.box(0.15, 1.75, -0.55, 1.85, 0.52, 0.72, 0x7dd3fc);
      b.box(0.15, 0.76, -0.2, 1.75, 1.15, 0.45, 0xffffff, { opacity: 0.92 });
      b.box(0.15, 0.8, 0.45, 2.45, 0.24, 1.15, 0xe0f2fe, { opacity: 0.85 });
      // Iconic arched rustic Victorian brown timber footbridge spanning the fern gorge!
      const timber = 0x78350f;
      const rail = 0x92400e;
      b.box(0.15, 2.05, 2.15, 5.4, 0.28, 1.25, timber);
      b.box(0.15, 2.33, 1.58, 5.2, 0.62, 0.14, rail);
      b.box(0.15, 2.33, 2.72, 5.2, 0.62, 0.14, rail);
      // Towering emerald oaks & Manx fern fronds framing the enchanted ravine
      for (const [tx, ty, tz] of [[-3.75, 3.75, -1.85], [3.85, 3.55, -1.65], [-3.85, 3.75, 2.15], [3.95, 3.55, 2.25], [0.2, 3.95, -3.15]]) {
        b.box(tx, ty, tz, 0.35, 1.65, 0.35, timber);
        b.box(tx, ty + 1.25, tz, 2.15, 1.45, 2.15, 0x16a34a);
        b.box(tx, ty + 2.35, tz, 1.35, 0.75, 1.35, 0x22c55e);
      }
      return true;
    }

    case 'im15rushenabbey': {
      // Lush Ballasalla abbey lawns bisected by the sparkling Silverburn River!
      b.box(0, 0, 0, 11.0, 0.95, 9.0, 0x15803d);
      b.box(2.45, 0.82, 0.2, 2.85, 0.28, 8.8, 0x0284c7); // Silverburn River channel
      b.box(2.45, 1.04, 0.2, 2.35, 0.14, 8.6, 0x38bdf8, { opacity: 0.78 });
      const limestone = 0xe7e5e4;
      const oldStone = 0xa8a29e;
      const darkStone = 0x78716c;
      // 1134 Cistercian Rushen Abbey preserved pale-limestone belfry tower & abbey cloister on west bank!
      b.box(-2.55, 0.95, -1.45, 2.65, 5.25, 2.65, limestone); // Iconic abbey square tower
      b.box(-2.55, 6.2, -1.45, 2.85, 0.46, 2.85, oldStone);
      for (const [cx, cz] of [[-3.65, -2.55], [-1.45, -2.55], [-3.65, -0.35], [-1.45, -0.35]]) {
        b.box(cx, 6.66, cz, 0.48, 0.52, 0.48, limestone);
      }
      // Tall dark Gothic lancet window slits on abbey tower
      b.box(-2.55, 3.85, -0.1, 0.56, 1.45, 0.16, 0x1e293b);
      b.box(-2.55, 1.75, -0.1, 0.84, 1.45, 0.18, 0x334155);
      // Preserved Abbot's House stone wing adjoining north-west of the tower
      b.box(-0.25, 0.95, -2.35, 2.15, 2.25, 1.85, oldStone);
      b.box(-0.25, 3.2, -2.35, 2.35, 0.55, 2.05, 0x334155);
      // Ruined Gothic cloister arcade & abbey nave wall stretching south
      b.box(-2.45, 0.95, 1.35, 3.95, 0.42, 2.85, 0xd6d3d1); // Cloister stone floor
      b.box(-4.2, 0.95, 1.15, 0.65, 2.85, 3.45, oldStone); // Ruined west nave wall
      b.box(-4.2, 3.8, 0.55, 0.62, 1.05, 1.55, limestone); // Jagged medieval gable peak
      for (const az of [0.15, 1.35, 2.55]) {
        b.box(-0.75, 1.37, az, 0.45, 1.85, 0.45, limestone); // Cloister arcade pillars
      }
      b.box(-0.75, 3.22, 1.35, 0.5, 0.46, 3.05, oldStone); // Arcade lintel
      // Picturesque 14th-century twin-arched limestone Monks' Bridge (Crossag) spanning Silverburn River!
      b.box(2.45, 0.95, 1.45, 0.82, 1.65, 1.65, darkStone); // Central river cutwater pier
      b.box(0.55, 0.95, 1.45, 1.25, 1.75, 1.65, oldStone); // West abutment
      b.box(4.35, 0.95, 1.45, 1.25, 1.75, 1.65, oldStone); // East abutment
      b.box(2.45, 2.45, 1.45, 4.95, 0.58, 1.65, limestone); // Twin-arched humpback bridge deck
      b.box(2.45, 3.03, 0.72, 4.85, 0.62, 0.24, oldStone); // Stone bridge parapets
      b.box(2.45, 3.03, 2.18, 4.85, 0.62, 0.24, oldStone);
      // Monastic yew & orchard trees in Ballasalla
      for (const [tx, tz] of [[-4.3, -3.25], [4.45, -2.65], [4.45, 3.35]]) {
        b.box(tx, 0.95, tz, 0.3, 1.75, 0.3, 0x78350f);
        b.box(tx, 2.45, tz, 1.55, 1.45, 1.55, 0x16a34a);
      }
      return true;
    }

    case 'im15milnerstower': {
      // Sparkling turquoise Port Erin Bay along front & sheer 120 m dark-slate Bradda Head cliff!
      b.box(0, 0, 2.45, 11.0, 0.65, 4.0, 0x0284c7);
      b.box(0, 0.62, 2.55, 10.6, 0.16, 3.2, 0x38bdf8, { opacity: 0.78 });
      const cliffDark = 0x334155;
      const cliffMid = 0x475569;
      b.box(0, 0, -1.25, 10.6, 1.95, 5.2, cliffDark);
      b.box(-0.35, 1.95, -1.45, 8.6, 1.45, 4.2, cliffMid);
      b.box(-0.45, 3.4, -1.55, 6.6, 0.58, 3.25, 0x15803d); // Summit headland turf
      b.box(-2.45, 3.98, -2.15, 2.2, 0.38, 1.45, 0x9333ea); // Blooming purple heather
      b.box(1.95, 3.98, -1.85, 1.95, 0.38, 1.25, 0xeab308); // Bright golden gorse
      // Iconic 1871 MILNER'S TOWER in its unmistakable giant Victorian KEYHOLE & PADLOCK silhouette!
      const stone = 0x94a3b8;
      const darkTrim = 0x64748b;
      b.box(-0.35, 3.98, -1.25, 2.95, 1.65, 2.65, stone); // Bulbous lower keyhole base
      b.box(-0.35, 3.98, 0.1, 0.68, 1.12, 0.14, 0x1e293b); // Recessed stone doorway
      b.box(-0.35, 5.63, -1.25, 1.9, 1.95, 1.9, stone); // Pinched keyhole middle waist
      b.box(-0.35, 6.35, -0.28, 0.38, 0.88, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      b.box(-0.35, 7.58, -1.25, 2.75, 1.32, 2.75, stone); // Flared circular keyhole-head crown
      b.box(-0.35, 8.9, -1.25, 2.95, 0.38, 2.95, darkTrim);
      for (const [bx, bz] of [[-1.6, -2.5], [0.9, -2.5], [-1.6, 0.0], [0.9, 0.0], [-0.35, -2.5], [-0.35, 0.0]]) {
        b.box(bx, 9.28, bz, 0.46, 0.48, 0.46, stone);
      }
      b.box(0, 0.74, 1.65, 8.8, 0.14, 0.72, 0xe0f2fe, { opacity: 0.85 });
      return true;
    }

    // ==========================================
    // 🇯🇪 JERSEY (+8)
    // ==========================================
    case 'je15grosnezcastle': {
      // Churning Atlantic Channel waves wrapping Jersey's sheer 60 m northwestern cape!
      b.box(0, 0, 0, 11.0, 0.65, 9.0, 0x0369a1);
      b.box(0, 0.62, 0.6, 10.6, 0.16, 7.8, 0x38bdf8, { opacity: 0.75 });
      const capeStone = 0x78716c;
      const pinkGranite = 0xb89685;
      const castleStone = 0xa8a29e;
      b.box(0, 0.65, -0.55, 7.8, 1.95, 6.4, capeStone);
      b.box(0, 2.6, -0.65, 6.5, 1.25, 5.2, pinkGranite);
      b.box(0, 3.85, -0.65, 5.9, 0.42, 4.6, 0x15803d); // Clifftop grass turf
      b.box(-2.25, 4.27, -2.15, 1.4, 0.38, 1.15, 0xeab308);
      b.box(2.15, 4.27, 1.15, 1.4, 0.38, 1.05, 0x9333ea);
      // Iconic 1330 LONE GRANITE GATEHOUSE ARCH of Grosnez Castle (featured on Jersey's 50p coin!)
      b.box(-1.25, 4.27, -0.35, 1.08, 3.55, 1.18, castleStone);
      b.box(1.25, 4.27, -0.35, 1.08, 3.35, 1.18, castleStone);
      b.box(0, 7.05, -0.35, 3.55, 0.98, 1.15, castleStone);
      b.box(0, 8.03, -0.35, 2.35, 0.68, 0.98, pinkGranite);
      b.box(-0.75, 6.35, -0.35, 0.58, 0.75, 1.08, castleStone);
      b.box(0.75, 6.35, -0.35, 0.58, 0.75, 1.08, castleStone);
      b.box(-2.25, 4.27, 0.65, 0.78, 1.2, 1.65, capeStone);
      b.box(2.25, 4.27, -1.45, 0.78, 1.4, 1.45, capeStone);
      b.box(0, 3.88, 1.05, 3.9, 0.35, 0.68, 0x475569);
      b.box(0, 0.74, 3.05, 7.8, 0.14, 0.75, 0xe0f2fe, { opacity: 0.85 });
      return true;
    }

    case 'je15staubinfort': {
      // Deep St. Aubin's Bay tidal turquoise sea & low-tide golden sandbar
      b.box(0, 0, 0, 11.2, 0.85, 9.2, 0x0284c7);
      b.box(0, 0.82, 0.3, 10.8, 0.18, 8.4, 0x38bdf8, { opacity: 0.78 });
      // Winding low-tide grey-granite stone causeway connecting St. Aubin harbour to the islet!
      b.box(0, 0.85, 2.15, 1.55, 0.45, 4.5, 0xa8a29e);
      b.box(0, 0.82, 2.15, 2.85, 0.2, 4.3, 0xfde68a, { opacity: 0.82 });
      // Rocky granite tidal islet & 1542 Tudor-Georgian St. Aubin's Fort!
      const granite = 0xa8a29e;
      const darkGranite = 0x78716c;
      b.box(0, 0.85, -1.45, 6.65, 1.15, 5.15, darkGranite);
      b.box(0, 2.0, -1.45, 5.55, 1.65, 4.15, granite); // Star-bastion curtain wall
      b.box(0, 3.65, -1.45, 5.8, 0.36, 4.35, darkGranite);
      // Central 1542 Tudor stone fort keep with terracotta hipped roof & Jersey flag!
      b.box(0, 3.65, -1.65, 2.85, 2.35, 2.45, granite);
      b.box(0, 6.0, -1.65, 3.15, 0.58, 2.75, 0xb45309);
      b.box(0, 6.58, -1.65, 1.95, 0.42, 1.65, 0x9a3412);
      b.box(0, 4.45, -0.4, 0.58, 0.68, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      b.box(0.9, 6.58, -1.65, 0.14, 1.75, 0.14, 0xe2e8f0);
      b.box(1.4, 7.85, -1.65, 0.92, 0.48, 0.12, 0xdc2626);
      // Corner cannon turrets & St. Aubin harbour quay with twin pastel Georgian merchant houses!
      b.box(-2.6, 2.0, 0.35, 1.25, 1.95, 1.25, granite);
      b.box(2.6, 2.0, 0.35, 1.25, 1.95, 1.25, granite);
      b.box(3.35, 0.85, 3.65, 4.15, 0.95, 1.85, 0x94a3b8); // St. Aubin granite quay
      b.box(2.65, 1.8, 3.65, 1.55, 1.65, 1.25, 0xfef08a); // Pastel merchant house 1
      b.box(2.65, 3.45, 3.65, 1.72, 0.45, 1.42, 0x334155);
      b.box(4.35, 1.8, 3.65, 1.45, 1.85, 1.25, 0xbae6fd); // Pastel merchant house 2
      b.box(4.35, 3.65, 3.65, 1.62, 0.45, 1.42, 0x334155);
      // White sailboat gliding across St. Aubin's Bay
      b.box(-3.45, 0.98, 2.35, 0.82, 0.48, 1.95, 0xf8fafc);
      b.box(-3.45, 1.46, 2.35, 0.14, 2.55, 0.14, 0xe2e8f0);
      b.box(-3.45, 2.25, 2.85, 0.12, 1.55, 0.92, 0xfefce8);
      return true;
    }

    case 'je15wartunnels': {
      // Serene St. Lawrence wooded valley floor & steep granite hillside rising behind!
      b.box(0, 0, 0, 10.8, 0.52, 8.8, 0x15803d);
      b.box(0, 0.52, 2.65, 6.2, 0.24, 3.25, 0xd6d3d1); // Memorial reflection courtyard
      const rock = 0x57534e;
      const concrete = 0xa8a29e;
      const darkConc = 0x78716c;
      b.box(0, 0.52, -1.65, 10.4, 4.15, 4.85, rock);
      b.box(0, 4.67, -2.05, 9.6, 1.15, 3.85, 0x15803d);
      // Monumental WWII reinforced-concrete vaulted Tunnel Portal carved into cliff face!
      b.box(0, 0.52, 0.65, 4.45, 3.45, 0.85, concrete);
      b.box(0, 3.97, 0.65, 4.75, 0.38, 1.05, darkConc);
      b.box(0, 0.52, 0.25, 2.45, 2.55, 1.65, 0x1e293b);
      b.box(0, 2.79, 0.25, 1.85, 0.55, 1.55, 0x0f172a);
      b.box(0, 2.39, 0.35, 0.55, 0.22, 0.22, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 });
      b.box(0, 1.89, -0.35, 0.42, 0.18, 0.18, 0xfde68a, { emissive: 0xd97706, emissiveIntensity: 0.7 });
      b.box(-2.95, 0.52, 2.35, 1.25, 1.45, 0.45, concrete);
      b.box(2.75, 0.76, 2.75, 1.15, 1.35, 0.55, 0x475569);
      b.box(2.75, 1.41, 3.05, 0.72, 0.42, 0.08, 0xfbbf24);
      for (const [tx, ty, tz] of [[-3.65, 5.5, -2.15], [0.0, 5.6, -2.65], [3.55, 5.5, -2.15], [-4.15, 0.52, 2.55], [4.25, 0.52, 2.15]]) {
        b.box(tx, ty, tz, 0.32, 1.65, 0.32, 0x78350f);
        b.box(tx, ty + 1.35, tz, 1.85, 1.35, 1.85, 0x16a34a);
      }
      return true;
    }

    case 'je15devilshole': {
      // Deep roaring Channel ocean bottom & steep rugged St. Mary north-coast granite headland!
      b.box(0, 0, 0, 11.0, 0.55, 9.0, 0x0369a1);
      const granite = 0x57534e;
      const cliffTop = 0x15803d;
      b.box(-3.65, 0.55, 0, 3.55, 2.55, 8.6, granite);
      b.box(3.45, 0.55, 0, 3.95, 2.55, 8.6, granite);
      b.box(0, 0.55, -3.15, 5.2, 2.55, 2.45, granite);
      b.box(0, 0.55, 3.35, 5.2, 1.85, 1.95, granite);
      b.box(-3.75, 3.1, 0, 3.35, 0.42, 8.2, cliffTop);
      b.box(3.55, 3.1, 0, 3.75, 0.42, 8.2, cliffTop);
      b.box(0, 3.1, -3.2, 4.95, 0.42, 2.25, cliffTop);
      b.box(-0.15, 0.55, 0.25, 3.95, 0.32, 4.4, 0x06b6d4, { opacity: 0.85 });
      b.box(-0.15, 0.88, 0.35, 2.45, 0.28, 2.25, 0xe0f2fe, { opacity: 0.9 });
      b.box(-2.15, 3.45, -1.65, 1.65, 0.22, 1.55, 0x92400e);
      b.box(-1.38, 3.67, -1.65, 0.14, 0.65, 1.55, 0x78350f);
      // Iconic whimsical folklore STONE POND & CRIMSON HORNED DEVIL SCULPTURE on right headland!
      b.box(3.25, 3.52, -0.45, 2.55, 0.38, 2.55, 0x94a3b8);
      b.box(3.25, 3.75, -0.45, 2.05, 0.18, 2.05, 0x38bdf8, { opacity: 0.85 });
      b.box(3.25, 3.93, -0.45, 0.65, 1.35, 0.55, 0xdc2626);
      b.box(3.25, 5.28, -0.45, 0.55, 0.52, 0.48, 0xb91c1c);
      b.box(3.0, 5.78, -0.45, 0.14, 0.38, 0.14, 0xfef08a);
      b.box(3.5, 5.78, -0.45, 0.14, 0.38, 0.14, 0xfef08a);
      b.box(3.85, 4.15, -0.45, 0.12, 1.85, 0.12, 0x1e293b);
      b.box(3.85, 5.85, -0.45, 0.48, 0.22, 0.12, 0x1e293b);
      return true;
    }

    case 'je15durrellpark': {
      // Lush 32-acre Trinity botanical valley, lily lake & curving stone pathways
      b.box(0, 0, 0, 11.0, 0.92, 9.0, 0x15803d);
      b.box(0, 0.92, 1.95, 9.6, 0.24, 2.25, 0xd6d3d1); // Botanical garden promenade
      b.box(2.75, 0.88, 2.55, 3.05, 0.28, 2.25, 0x06b6d4, { opacity: 0.85 }); // Waterfowl sanctuary lake
      // Honey-gold 16th-century Jersey granite Les Augrès Manor & courtyard wing!
      const honeyStone = 0xd6b588;
      const stoneTrim = 0xb89668;
      const slateRoof = 0x334155;
      b.box(-1.35, 0.92, -1.75, 6.65, 2.95, 3.25, honeyStone);
      b.box(-4.25, 0.92, -0.25, 1.95, 2.15, 2.15, stoneTrim); // Courtyard stone wing
      b.box(-4.25, 3.07, -0.25, 2.15, 0.48, 2.35, slateRoof);
      b.box(-1.35, 0.92, -0.08, 1.45, 1.85, 0.38, stoneTrim); // Arched Jersey manor entrance
      for (const wx of [-3.55, -2.45, -0.2, 0.9]) {
        b.box(wx, 1.65, -0.1, 0.56, 0.72, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(wx, 2.85, -0.1, 0.56, 0.72, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Steep Jersey manor slate roof & twin granite chimney stacks
      b.box(-1.35, 3.87, -1.75, 7.0, 0.58, 3.55, slateRoof);
      b.box(-1.35, 4.45, -1.75, 6.25, 0.55, 2.35, 0x475569);
      b.box(-1.35, 5.0, -1.75, 5.5, 0.42, 1.15, slateRoof);
      b.box(-4.05, 4.95, -1.75, 0.58, 1.35, 0.58, honeyStone);
      b.box(1.35, 4.95, -1.75, 0.58, 1.35, 0.58, honeyStone);
      // Iconic BRONZE-GOLD DODO CONSERVATION STATUE on stone plinth in front courtyard!
      b.box(-2.35, 1.16, 2.35, 1.65, 0.95, 1.65, 0x78716c);
      b.box(-2.35, 2.11, 2.35, 0.95, 1.05, 0.78, 0xb45309, { emissive: 0x92400e, emissiveIntensity: 0.3 });
      b.box(-2.0, 2.95, 2.35, 0.46, 0.62, 0.42, 0xd97706);
      b.box(-1.65, 3.08, 2.35, 0.36, 0.24, 0.24, 0xfbbf24);
      // Timber wildlife-canopy walkway & observation lodge on right
      b.box(3.55, 0.92, -1.55, 2.55, 2.05, 2.45, 0x92400e);
      b.box(3.55, 2.97, -1.55, 2.85, 0.42, 2.75, 0xd97706);
      for (const [tx, tz, col] of [[-4.55, 2.55, 0x16a34a], [4.45, 0.75, 0x22c55e], [0.45, 3.45, 0xf43f5e], [-4.55, -2.85, 0x15803d]]) {
        b.box(tx, 0.92, tz, 0.3, 1.95, 0.3, 0x78350f);
        b.box(tx, 2.65, tz, 1.85, 1.45, 1.85, col);
      }
      return true;
    }

    case 'je15seymourtower': {
      // Vast Southeast Jersey intertidal "lunar moonscape" of golden-pink reef rock & shimmering tide pools!
      b.box(0, 0, 0, 11.2, 0.85, 9.2, 0x0369a1);
      b.box(0, 0.82, 0, 10.6, 0.18, 8.4, 0x38bdf8, { opacity: 0.75 });
      const reef = 0x78716c;
      const pinkRock = 0xa88b7d;
      b.box(0, 0.85, 0, 5.8, 1.15, 5.8, reef); // Central Violet Bank reef rock foundation
      b.box(-3.75, 0.85, 2.45, 2.55, 0.78, 2.15, pinkRock);
      b.box(3.65, 0.85, -2.25, 2.75, 0.85, 2.35, pinkRock);
      b.box(3.45, 0.85, 2.75, 2.25, 0.68, 1.95, reef);
      b.box(-3.55, 0.85, -2.45, 2.45, 0.72, 2.05, reef);
      // Iconic 1782 SQUARE golden-granite SEYMOUR TOWER rising boldly above the foaming tides!
      const towerStone = 0xc2b59b;
      const trimStone = 0x948979;
      b.box(0, 2.0, 0, 3.95, 1.55, 3.95, trimStone); // Flared defensive battered plinth
      b.box(0, 3.55, 0, 3.25, 4.05, 3.25, towerStone); // Distinctive crisp SQUARE granite shaft!
      b.box(0, 4.15, 1.65, 0.68, 1.25, 0.16, 0x78350f); // Elevated defensive ladder doorway
      b.box(-0.78, 5.85, 1.65, 0.52, 0.62, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(0.78, 5.85, 1.65, 0.52, 0.62, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      b.box(0, 5.85, -1.65, 0.62, 0.62, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Corbelled machicolation ledge & crenellated square battlement parapet
      b.box(0, 7.6, 0, 3.65, 0.48, 3.65, trimStone);
      b.corners(1.55, 8.08, 0.6, 0.62, 0.6, towerStone);
      b.box(0, 8.08, 1.55, 0.82, 0.52, 0.45, towerStone);
      b.box(0, 8.08, -1.55, 0.82, 0.52, 0.45, towerStone);
      // White curling spring-tide foam wrapping the reef rocks
      b.box(0, 0.98, 3.25, 5.8, 0.16, 0.72, 0xe0f2fe, { opacity: 0.85 });
      b.box(0, 0.98, -3.25, 5.8, 0.16, 0.72, 0xe0f2fe, { opacity: 0.85 });
      return true;
    }

    case 'je15centralmarket': {
      // St. Helier cobbled market square & crisp cream Victorian stone perimeter base
      b.box(0, 0, 0, 11.0, 0.85, 9.0, 0x94a3b8);
      b.box(0, 0.85, 0, 9.8, 0.35, 7.8, 0xf1f5f9);
      const mintIron = 0x0d9488;
      const goldTrim = 0xfbbf24;
      const glass = 0xbae6fd;
      // Ornate Victorian exterior corner masonry pavilions & rear arcade wall
      b.corners(4.2, 1.2, 1.55, 3.25, 1.55, 0xfef3c7);
      b.corners(4.2, 4.45, 1.75, 0.48, 1.75, mintIron);
      b.box(0, 1.2, -3.75, 7.2, 2.85, 0.65, 0xfef3c7); // Victorian stone back facade
      b.box(0, 4.05, -3.75, 7.4, 0.45, 0.78, mintIron);
      // Iconic soaring MINT-GREEN & GOLD Victorian cast-iron skylight arches!
      for (const az of [-2.85, -0.95, 0.95, 2.85]) {
        b.box(-4.2, 1.2, az, 0.36, 3.45, 0.36, mintIron);
        b.box(4.2, 1.2, az, 0.36, 3.45, 0.36, mintIron);
        b.box(0, 4.65, az, 8.8, 0.38, 0.34, mintIron);
        b.box(0, 5.03, az, 6.4, 0.46, 0.3, goldTrim);
        b.box(0, 5.49, az, 3.6, 0.42, 0.28, mintIron);
      }
      // Translucent sunlit glass barrel-vault skylight canopy spanning the market hall!
      b.box(0, 5.05, 0, 8.0, 0.28, 6.4, glass, { opacity: 0.55, emissive: 0x7dd3fc, emissiveIntensity: 0.25 });
      b.box(0, 5.9, 0, 3.4, 0.52, 6.6, glass, { opacity: 0.62 });
      b.box(0, 6.42, 0, 3.65, 0.26, 6.8, mintIron);
      // Famous ornate TIERED VICTORIAN CENTRAL FOUNTAIN splashing turquoise water inside!
      b.box(0, 1.2, 0.2, 2.75, 0.68, 2.75, 0x0f766e);
      b.box(0, 1.85, 0.2, 2.25, 0.18, 2.25, 0x38bdf8, { opacity: 0.88 });
      b.box(0, 1.88, 0.2, 0.75, 1.15, 0.75, mintIron);
      b.box(0, 3.03, 0.2, 1.55, 0.34, 1.55, goldTrim);
      b.box(0, 3.37, 0.2, 0.48, 0.85, 0.48, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.5 });
      // Vibrant colorful flower & Jersey Royal potato stalls ringing the market aisles!
      for (const [sx, sz, col] of [[-2.75, -1.75, 0xf43f5e], [-2.75, 1.95, 0xeab308], [2.75, -1.75, 0xa855f7], [2.75, 1.95, 0x22c55e]]) {
        b.box(sx, 1.2, sz, 1.75, 0.85, 1.65, 0x92400e);
        b.box(sx, 2.05, sz, 1.55, 0.48, 1.45, col);
      }
      return true;
    }

    case 'je15stouensbay': {
      // Deep Atlantic Ocean rollers & sweeping golden sands of Jersey's Five Mile Surf Bay!
      b.box(0, 0, 1.65, 11.2, 0.85, 5.8, 0x0284c7);
      b.box(0, 0.82, 1.95, 10.8, 0.2, 4.8, 0x38bdf8, { opacity: 0.8 });
      b.box(0.85, 0.98, 2.35, 6.4, 0.24, 0.6, 0xffffff, { opacity: 0.9 });
      b.box(1.45, 0.98, 0.75, 5.8, 0.2, 0.52, 0xe0f2fe, { opacity: 0.85 });
      // Sweeping golden sand beach & rolling marram sand dunes along Five Mile Road!
      b.box(0, 0, -2.35, 11.2, 1.05, 4.05, 0xfde68a);
      b.box(0.85, 1.05, -3.25, 9.2, 1.25, 2.15, 0xd97706); // Golden dunes
      b.box(0.85, 2.3, -3.35, 8.6, 0.45, 1.75, 0x65a30d); // Marram dune grass
      // Iconic 1801 CIRCULAR GRANITE LA ROCCO TOWER standing out on its wave-washed western reef!
      const reefDark = 0x57534e;
      const granite = 0xd6d3d1;
      const trim = 0x94a3b8;
      b.box(-2.85, 0.85, 1.25, 4.05, 1.25, 3.85, reefDark); // Jagged offshore rock reef
      b.box(-2.85, 2.1, 1.25, 2.85, 1.35, 2.85, trim); // Battered stone base
      b.box(-2.85, 3.45, 1.25, 2.35, 2.85, 2.35, granite); // Cylindrical 1801 granite tower
      b.box(-2.85, 6.3, 1.25, 2.65, 0.42, 2.65, trim); // Gun-deck parapet rim
      b.box(-2.85, 4.25, 2.45, 0.52, 0.92, 0.14, 0x1e293b);
      // Surfing heritage details: timber Jersey Surfboard Club pavilion & colorful surfboards in sand!
      b.box(2.85, 1.05, -1.75, 2.85, 1.55, 1.85, 0xf8fafc);
      b.box(2.85, 2.6, -1.75, 3.15, 0.44, 2.15, 0x0284c7);
      for (const [bx, col] of [[0.55, 0xf43f5e], [1.05, 0xfacc15], [1.55, 0x14b8a6]]) {
        b.box(bx, 1.05, -1.05, 0.26, 1.55, 0.16, col);
      }
      return true;
    }

    // ==========================================
    // 🇬🇬 GUERNSEY (+8)
    // ==========================================
    case 'gg15valecastle': {
      // Sparkling Little Russel sea corner & emerald hilltop promontory of Vale Parish!
      b.box(0, 0, 0, 10.8, 0.52, 8.8, 0x0284c7);
      b.box(-0.6, 0.52, -0.35, 9.2, 1.45, 7.2, 0x15803d);
      b.box(-0.6, 1.97, -0.35, 7.6, 0.68, 5.8, 0x16a34a);
      const stone = 0xa8a29e;
      const pinkStone = 0xb89685;
      const darkStone = 0x78716c;
      b.box(-0.6, 2.65, -2.55, 6.6, 2.15, 0.72, stone);
      b.box(-3.6, 2.65, -0.35, 0.72, 2.15, 4.85, pinkStone);
      b.box(2.4, 2.65, -0.35, 0.72, 2.15, 4.85, pinkStone);
      b.box(-2.25, 2.65, 1.85, 2.85, 2.05, 0.72, stone);
      b.box(1.25, 2.65, 1.85, 2.45, 2.05, 0.72, stone);
      b.box(-0.55, 2.65, 1.85, 1.95, 2.95, 1.15, pinkStone);
      b.box(-0.55, 2.65, 2.35, 0.85, 1.45, 0.32, 0x1e293b);
      for (const [bx, bz] of [[-3.6, -2.55], [2.4, -2.55], [-3.6, 1.85], [2.4, 1.85]]) {
        b.box(bx, 2.65, bz, 1.25, 2.65, 1.25, darkStone);
        b.box(bx, 5.3, bz, 1.42, 0.35, 1.42, stone);
      }
      b.box(-1.65, 2.65, -1.15, 2.35, 1.35, 1.55, 0xe7e5e4);
      b.box(-1.65, 4.0, -1.15, 2.55, 0.48, 1.75, 0xb91c1c);
      b.box(2.75, 4.8, -0.35, 0.85, 0.28, 0.28, 0x1e293b);
      b.box(4.15, 0.52, 2.35, 1.45, 0.65, 1.25, 0x78716c);
      return true;
    }

    case 'gg15cobobay': {
      // Glowing aquamarine western surf & dazzling white-sand crescent of Cobo Bay!
      b.box(0, 0, 1.65, 11.2, 0.85, 5.8, 0x0284c7);
      b.box(0, 0.82, 1.85, 10.8, 0.2, 4.9, 0x2dd4bf, { opacity: 0.78 });
      b.box(0, 0.98, 0.55, 9.8, 0.14, 0.7, 0xffffff, { opacity: 0.88 });
      // Powdery cream-white beach sand & iconic Cobo granite sea wall promenade!
      b.box(0, 0, -1.75, 11.2, 1.05, 4.4, 0xfef9c3);
      b.box(0, 1.05, -2.95, 10.8, 1.25, 2.35, 0x94a3b8); // Iconic Cobo stone sea wall promenade
      b.box(0, 2.3, -1.85, 10.8, 0.42, 0.36, 0x78716c); // Granite wall parapet for sunset diners
      // Signature warm ROSE-PINK Cobo igneous granite headland crags on left & right!
      const roseGranite = 0xe17c7c;
      const warmGranite = 0xc96b6b;
      b.box(-3.95, 0.95, 0.45, 2.85, 2.15, 2.95, roseGranite);
      b.box(-4.25, 3.1, -0.05, 1.95, 1.15, 2.05, warmGranite);
      b.box(4.15, 0.95, 0.95, 2.45, 1.75, 2.55, warmGranite);
      b.box(4.35, 2.7, 0.65, 1.55, 0.92, 1.55, roseGranite);
      // Charming white-and-coral beachfront sunset pavilion & coastal cottages along promenade
      b.box(1.05, 2.3, -3.15, 3.65, 1.75, 1.65, 0xf8fafc);
      b.box(1.05, 4.05, -3.15, 3.95, 0.44, 1.95, 0xf43f5e); // Sunset-rose awning roof
      b.box(1.05, 2.95, -2.3, 2.15, 0.65, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      b.box(-2.95, 2.3, -3.25, 2.45, 1.55, 1.55, 0xfef3c7); // Neighboring Cobo sunset tearoom
      b.box(-2.95, 3.85, -3.25, 2.65, 0.42, 1.75, 0x334155);
      for (const bx of [-1.25, -0.25]) {
        b.box(bx, 2.3, -2.35, 0.85, 0.44, 0.42, 0x92400e);
      }
      b.box(-0.65, 0.98, 3.35, 2.75, 0.14, 0.95, 0xfda4af, { emissive: 0xf43f5e, emissiveIntensity: 0.45 });
      return true;
    }

    case 'gg15lihouisland': {
      // Wild western Channel strait & spring-low-tide cobbled causeway to Lihou Island!
      b.box(0, 0, 0, 11.2, 0.85, 9.2, 0x0369a1);
      b.box(0, 0.82, 0.5, 10.8, 0.18, 8.4, 0x0ea5e9, { opacity: 0.75 });
      // Iconic 400 m cobbled grey-stone tidal causeway curving cleanly out from foreground shore!
      b.box(0.85, 0.85, 2.35, 1.65, 0.45, 4.45, 0x78716c);
      b.box(0.85, 0.82, 2.35, 2.85, 0.2, 4.25, 0xfde68a, { opacity: 0.78 });
      // Lush green Lihou Ramsar sanctuary islet rising in the upper half
      const stone = 0xa8a29e;
      const darkRock = 0x57534e;
      b.box(-0.65, 0.85, -1.35, 8.8, 1.25, 5.4, darkRock);
      b.box(-0.85, 2.1, -1.55, 7.6, 0.95, 4.4, 0x15803d); // Emerald bird-sanctuary meadow
      // Atmospheric weathered 12th-century granite ruins of Benedictine St. Mary's Priory!
      b.box(-2.25, 3.05, -1.85, 3.95, 0.42, 2.65, 0xd6d3d1);
      b.box(-3.95, 3.05, -1.85, 0.62, 2.85, 2.55, stone); // Tall west gable wall
      b.box(-3.95, 5.9, -1.85, 0.58, 0.85, 1.35, stone); // Pointed gable apex
      b.box(-2.25, 3.05, -3.05, 3.55, 2.05, 0.58, stone); // North monastic wall
      b.box(-0.55, 3.05, -1.35, 0.62, 2.35, 1.45, darkRock);
      b.box(-1.55, 4.55, -1.35, 1.55, 0.52, 0.58, stone);
      // Famous sunken emerald-turquoise VENUS POOL natural rock swimming basin on right shore!
      b.box(2.65, 2.1, -0.55, 2.85, 0.68, 2.55, darkRock);
      b.box(2.65, 2.58, -0.55, 2.05, 0.28, 1.85, 0x14b8a6, { emissive: 0x0d9488, emissiveIntensity: 0.35 });
      // Whitewashed Lihou House stone hostel cottage tucked on the ridge
      b.box(1.25, 3.05, -2.55, 2.15, 1.35, 1.55, 0xf8fafc);
      b.box(1.25, 4.4, -2.55, 2.35, 0.48, 1.75, 0x334155);
      return true;
    }

    case 'gg15fermainbay': {
      // Crystal-clear east-coast horseshoe cove & deep turquoise Guernsey water
      b.box(0, 0, 1.35, 11.0, 0.55, 6.2, 0x0284c7);
      b.box(0, 0.52, 1.55, 10.4, 0.16, 5.2, 0x14b8a6, { opacity: 0.8 });
      b.box(0, 0.55, -1.45, 7.6, 0.58, 2.85, 0xd6d3d1);
      b.box(-3.85, 0.55, -1.35, 3.25, 2.85, 5.4, 0x15803d);
      b.box(3.95, 0.55, -1.85, 2.95, 2.45, 4.6, 0x16a34a);
      b.box(0, 0.55, -3.35, 7.4, 1.75, 1.85, 0x14532d);
      // Iconic stout 1779 CYLINDRICAL GRANITE LOOPHOLE / MARTELLO WATCHTOWER guarding the cove!
      const granite = 0xa8a29e;
      const darkGranite = 0x78716c;
      b.box(2.15, 1.05, -0.85, 2.35, 0.68, 2.35, darkGranite);
      b.box(2.15, 1.73, -0.85, 1.95, 2.55, 1.95, granite);
      b.box(2.15, 4.28, -0.85, 2.15, 0.36, 2.15, darkGranite);
      b.box(2.15, 2.8, 0.15, 0.34, 0.75, 0.14, 0x1e293b);
      b.box(0.15, 0.62, -0.15, 1.45, 0.4, 2.65, 0x94a3b8);
      b.box(0.15, 1.02, 0.35, 0.72, 0.38, 1.4, 0xef4444);
      b.box(-1.55, 1.13, -2.05, 2.25, 1.2, 1.45, 0xf8fafc);
      b.box(-1.55, 2.33, -2.05, 2.45, 0.36, 1.65, 0x0284c7);
      for (const [ux, col] of [[-1.95, 0xfacc15], [-0.95, 0xf97316]]) {
        b.box(ux, 1.13, -0.75, 0.12, 1.08, 0.12, 0x78350f);
        b.box(ux, 2.21, -0.75, 0.9, 0.24, 0.9, col);
      }
      for (const [tx, ty, tz] of [[-4.05, 3.4, -2.45], [-3.85, 3.4, 0.25], [4.15, 3.0, -2.55], [0.0, 2.3, -3.55]]) {
        b.box(tx, ty, tz, 0.32, 1.5, 0.32, 0x78350f);
        b.box(tx, ty + 1.2, tz, 1.85, 1.3, 1.85, 0x22c55e);
      }
      return true;
    }

    case 'gg15victoriatower': {
      // Leafy terraced Monument Gardens hill in St. Peter Port with crisp paths & floral borders
      b.box(0, 0, 0, 10.8, 0.92, 8.8, 0x15803d);
      b.box(0, 0.92, 0, 9.2, 0.55, 7.2, 0x16a34a);
      b.box(0, 1.47, 0, 5.6, 0.38, 5.6, 0xd6d3d1); // Paved monument terrace plaza
      b.box(0, 1.47, 3.35, 2.05, 0.32, 2.45, 0xe7e5e4); // Ceremonial garden approach
      // Iconic 1848 30 m ROSE-RED GUERNSEY GRANITE VICTORIA TOWER!
      const redGranite = 0x9f5a52;
      const darkGranite = 0x7f443d;
      const trimGranite = 0xc28a82;
      b.box(0, 1.85, 0, 4.15, 1.05, 4.15, darkGranite); // Stepped battered granite plinth
      b.box(0, 2.9, 0, 3.45, 1.35, 3.45, redGranite);
      b.box(0, 2.9, 1.75, 0.94, 1.48, 0.2, 0x1e293b); // Pointed Gothic entrance arch
      // Soaring slender 30 m square rose-granite Neo-Gothic shaft with lancet slit windows
      b.box(0, 4.25, 0, 2.75, 4.65, 2.75, redGranite);
      for (const wy of [5.45, 7.15]) {
        b.box(0, wy, 1.4, 0.38, 0.88, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
        b.box(0, wy, -1.4, 0.38, 0.88, 0.14, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Corbelled Gothic machicolation cornice & unmistakable FOUR OVERHANGING CORNER BARTIZAN TURRETS!
      b.box(0, 8.9, 0, 3.25, 0.52, 3.25, trimGranite);
      b.box(0, 9.42, 0, 2.95, 0.78, 2.95, redGranite);
      b.corners(1.52, 8.35, 0.88, 2.35, 0.88, darkGranite);
      b.corners(1.52, 10.7, 0.98, 0.38, 0.98, trimGranite);
      b.box(0, 10.2, 0, 0.16, 2.05, 0.16, 0xe2e8f0);
      b.box(0.58, 11.7, 0, 1.05, 0.52, 0.12, 0xdc2626);
      // Monument Gardens hedges, blooming flowerbeds & ornamental trees
      for (const [tx, tz] of [[-3.75, -2.65], [3.75, -2.65], [-3.75, 2.65], [3.75, 2.65]]) {
        b.box(tx, 1.47, tz, 0.28, 1.65, 0.28, 0x78350f);
        b.box(tx, 2.85, tz, 1.65, 1.35, 1.65, 0x22c55e);
      }
      b.box(-3.05, 1.47, 0, 0.92, 0.44, 2.65, 0xf43f5e);
      b.box(3.05, 1.47, 0, 0.92, 0.44, 2.65, 0xfbbf24);
      return true;
    }

    case 'gg15lavallette': {
      // Deep cobalt English Channel sea along front & steep St. Peter Port granite cliff behind!
      b.box(0, 0, 1.45, 11.2, 0.85, 6.2, 0x0369a1);
      b.box(0, 0.82, 2.45, 10.8, 0.18, 3.9, 0x0ea5e9, { opacity: 0.75 });
      const granite = 0x78716c;
      const poolWall = 0x94a3b8;
      b.box(0, 0, -2.85, 11.2, 2.15, 3.45, granite); // Steep coastal granite bluff
      b.box(0, 2.15, -3.65, 10.8, 1.15, 1.85, 0x15803d); // Cliffside greenery
      // Iconic 1865 Victorian GRANITE TIDAL BATHING POOLS glowing bright aquamarine!
      b.box(-1.35, 0.85, 0.35, 5.15, 1.05, 3.55, poolWall); // Main rectangular sea lido
      b.box(-1.35, 1.65, 0.35, 4.25, 0.34, 2.75, 0x2dd4bf, { emissive: 0x0d9488, emissiveIntensity: 0.32 });
      b.box(3.25, 0.85, 0.65, 3.55, 0.98, 3.35, poolWall); // Signature curved Horseshoe Pool
      b.box(3.25, 1.6, 0.65, 2.75, 0.32, 2.55, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.32 });
      b.box(1.3, 1.88, 0.45, 0.72, 0.2, 3.25, 0xd6d3d1); // Central walkway deck
      b.box(-0.65, 1.88, -0.95, 0.16, 0.72, 0.16, 0xf8fafc); // Stainless pool ladders
      b.box(-0.25, 1.88, -0.95, 0.16, 0.72, 0.16, 0xf8fafc);
      // Award-winning 2022 MODERN NORDIC TIMBER-AND-GLASS SEASIDE PAVILION crowning the terrace!
      b.box(-1.95, 2.15, -2.25, 5.65, 2.15, 2.05, 0xb45309); // Slatted cedar-timber cladding
      b.box(-1.95, 2.65, -1.18, 4.45, 1.25, 0.16, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.55 });
      b.box(-1.95, 4.3, -2.25, 6.25, 0.38, 2.55, 0x334155); // Cantilevered charcoal roof
      // Sunny café deck overlooking Herm & Sark
      b.box(2.95, 2.15, -2.25, 3.35, 0.24, 1.85, 0xd97706);
      b.box(2.95, 2.39, -2.25, 0.95, 0.52, 0.95, 0xf8fafc);
      b.box(0.55, 0.98, 2.75, 8.8, 0.18, 0.62, 0xe0f2fe, { opacity: 0.88 });
      return true;
    }

    case 'gg15fortclonque': {
      // Churning cobalt-and-white Race of Alderney swells crashing around an offshore crag!
      b.box(0, 0, 0, 11.2, 0.58, 9.0, 0x0369a1);
      b.box(0, 0.55, 0, 10.8, 0.16, 8.2, 0x38bdf8, { opacity: 0.72 });
      const darkCrag = 0x475569;
      const fortStone = 0xcbd5e1;
      const fortTrim = 0x78716c;
      b.box(-4.35, 0.58, 1.45, 2.45, 2.15, 4.8, darkCrag);
      b.box(-4.45, 2.73, 1.45, 2.25, 0.45, 4.4, 0x15803d);
      // Dramatic MULTI-ARCHED VICTORIAN GRANITE TIDAL CAUSEWAY leaping across foaming swells!
      b.box(-1.65, 0.58, 1.35, 0.75, 1.85, 1.28, fortTrim);
      b.box(0.25, 0.58, 1.35, 0.75, 1.85, 1.28, fortTrim);
      b.box(-0.75, 2.25, 1.35, 5.2, 0.52, 1.38, fortStone);
      b.box(-0.75, 2.77, 0.75, 5.1, 0.48, 0.18, fortTrim);
      b.box(-0.75, 2.77, 1.95, 5.1, 0.48, 0.18, fortTrim);
      // Jagged wave-lashed offshore crag supporting 1855 FORT CLONQUE on right!
      b.box(2.75, 0.58, -0.55, 4.95, 1.95, 5.85, darkCrag);
      b.box(2.85, 2.53, -0.65, 4.25, 1.65, 4.85, fortStone);
      b.box(2.85, 4.18, -0.65, 4.45, 0.34, 5.05, fortTrim);
      b.box(1.55, 2.53, 1.25, 1.35, 2.35, 1.35, fortTrim);
      b.box(3.25, 4.18, -1.25, 2.65, 1.55, 2.15, 0xe2e8f0);
      b.box(3.25, 5.73, -1.25, 2.85, 0.5, 2.35, 0x334155);
      b.box(2.35, 6.18, -1.25, 0.44, 0.78, 0.44, 0xb91c1c);
      b.box(3.25, 4.72, -0.14, 0.58, 0.54, 0.12, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.55 });
      b.box(-0.75, 0.68, 2.35, 4.8, 0.24, 0.85, 0xffffff, { opacity: 0.9 });
      b.box(2.85, 0.68, 2.75, 4.4, 0.22, 0.75, 0xe0f2fe, { opacity: 0.85 });
      return true;
    }

    case 'gg15alderneylight': {
      // Racing cobalt tides of the Race of Alderney & emerald Quesnard Point headland!
      b.box(0, 0, -2.55, 11.2, 0.85, 3.9, 0x0369a1);
      b.box(0, 0.82, -2.45, 10.8, 0.18, 3.2, 0x38bdf8, { opacity: 0.75 });
      b.box(0, 0, 1.45, 11.2, 1.65, 5.8, 0x15803d); // Breezy Quesnard headland
      b.box(-1.55, 1.65, -0.35, 7.8, 0.65, 3.6, 0x16a34a);
      // Iconic 1912 32 m MANNEZ LIGHTHOUSE in bold alternating JET-BLACK & SNOW-WHITE stripes!
      const white = 0xf8fafc;
      const black = 0x0f172a;
      b.box(-1.95, 2.3, -0.55, 2.25, 1.35, 2.25, white);
      b.box(-1.95, 3.65, -0.55, 1.98, 1.25, 1.98, black); // Bold black band 1
      b.box(-1.95, 4.9, -0.55, 1.78, 1.32, 1.78, white);
      b.box(-1.95, 6.22, -0.55, 1.58, 1.15, 1.58, black); // Bold black band 2
      b.box(-1.95, 7.37, -0.55, 1.42, 0.98, 1.42, white);
      b.box(-1.95, 8.35, -0.55, 1.85, 0.32, 1.85, black);
      b.box(-1.95, 8.67, -0.55, 1.22, 0.92, 1.22, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.15 });
      b.box(-1.95, 9.59, -0.55, 1.38, 0.48, 1.38, black);
      // Whitewashed Mannez keeper's cottages & fog-signal hall beside the lighthouse
      b.box(-3.95, 2.3, -0.55, 2.35, 1.55, 2.05, white);
      b.box(-3.95, 3.85, -0.55, 2.55, 0.48, 2.25, 0x334155);
      b.box(0.55, 2.3, -0.85, 1.75, 1.25, 1.45, white); // Fog-signal engine house
      b.box(0.55, 3.55, -0.85, 1.95, 0.38, 1.65, 0x334155);
      // Iconic 1847 ALDERNEY RAILWAY (Channel Islands' ONLY working railway!) along foreground!
      b.box(0, 1.65, 2.55, 10.8, 0.32, 1.85, 0x78716c); // Stone ballast embankment
      b.box(0, 1.97, 2.15, 10.8, 0.12, 0.14, 0x94a3b8);
      b.box(0, 1.97, 2.95, 10.8, 0.12, 0.14, 0x94a3b8);
      // Bright yellow Alderney diesel locomotive pulling a classic retired crimson London Tube carriage!
      b.box(3.15, 2.09, 2.55, 2.35, 1.18, 1.18, 0xeab308);
      b.box(2.75, 3.27, 2.55, 1.08, 0.82, 1.14, 0xca8a04);
      b.box(4.35, 2.6, 2.55, 0.14, 0.36, 0.36, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
      b.box(-0.45, 2.09, 2.55, 4.45, 1.45, 1.22, 0xdc2626); // Crimson Tube carriage
      b.box(-0.45, 3.54, 2.55, 4.55, 0.28, 1.26, 0xe2e8f0);
      for (const wx of [-1.85, -0.92, 0.02, 0.95]) {
        b.box(wx, 2.75, 3.18, 0.58, 0.52, 0.08, 0xfef9c3, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      }
      // Wooden Mannez Quarry railway terminus shelter
      b.box(3.65, 1.65, 0.65, 2.15, 1.35, 1.45, 0x92400e);
      b.box(3.65, 3.0, 0.65, 2.45, 0.38, 1.65, 0x334155);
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
