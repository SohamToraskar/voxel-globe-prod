import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for China, Brazil, Egypt, Germany, Greece,
// Canada, South Korea, UAE, Peru, and South Africa (57 models)
export function buildTenMoreVoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // 🇨🇳 CHINA
    // ==========================================
    case 'forbiddencity': {
      b.box(0, 0, 0, 12.2, 0.7, 11.2, 0xd6cfc2);
      // Triple white carved marble terrace
      b.box(0, 0.7, -0.4, 10.0, 0.8, 7.6, 0xf8fafc);
      b.box(0, 1.5, -0.4, 8.6, 0.75, 6.2, 0xe2e8f0);
      // Crimson Hall of Supreme Harmony + double imperial-yellow glazed roofs
      b.box(0, 2.25, -0.4, 7.6, 2.6, 4.6, 0xb91c1c);
      b.box(0, 4.85, -0.4, 9.0, 1.0, 5.8, 0xfacc15, { emissive: 0xd97706, emissiveIntensity: 0.35 });
      b.box(0, 5.85, -0.4, 5.6, 1.3, 3.6, 0xdc2626);
      b.box(0, 7.15, -0.4, 6.8, 1.1, 4.4, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      b.box(0, 8.25, -0.4, 4.6, 0.55, 1.4, 0xfde047);
      return true;
    }

    case 'terracotta': {
      b.box(0, 0, 0, 12.0, 0.7, 10.6, 0x78553b); // ram-earth excavation floor
      // Earthen pit corridor ridges
      b.box(0, 0.7, -4.2, 11.4, 2.2, 1.4, 0x926a4a);
      b.box(0, 0.7, 0, 11.4, 1.2, 0.9, 0x926a4a);
      // Ranks of individually standing Qin terracotta clay warriors!
      const clay1 = 0xc9936d;
      const clay2 = 0xb57d59;
      for (const rz of [-2.0, 2.2]) {
        for (let cx = -4.2; cx <= 4.2; cx += 2.1) {
          b.box(cx, 0.7, rz, 0.95, 2.2, 0.85, clay1);
          b.box(cx, 2.9, rz, 0.75, 0.85, 0.75, clay2); // sculpted head & topknot
          b.box(cx + 0.55, 1.4, rz + 0.3, 0.25, 2.4, 0.25, 0x5c341d); // spear
        }
      }
      return true;
    }

    case 'orientalpearl': {
      b.box(0, 0, 0, 9.6, 0.65, 9.6, 0x0c4a6e); // Huangpu waterfront
      b.box(0, 0.65, 0, 6.4, 0.6, 6.4, 0x334155);
      const silver = 0xe2e8f0;
      const pink = 0xec4899;
      // Tripod angled base legs
      b.box(-1.8, 1.25, 1.4, 0.9, 3.6, 0.9, silver);
      b.box(1.8, 1.25, 1.4, 0.9, 3.6, 0.9, silver);
      b.box(0, 1.25, -1.8, 0.9, 3.6, 0.9, silver);
      // Lower big glowing rose pearl sphere
      b.box(0, 4.4, 0, 3.4, 3.0, 3.4, pink, { emissive: 0xdb2777, emissiveIntensity: 0.7 });
      // Three slender vertical shafts
      b.box(-0.7, 7.4, 0.5, 0.55, 4.4, 0.55, silver);
      b.box(0.7, 7.4, 0.5, 0.55, 4.4, 0.55, silver);
      b.box(0, 7.4, -0.7, 0.55, 4.4, 0.55, silver);
      // Upper glowing pearl sphere + space capsule + needle antenna
      b.box(0, 11.8, 0, 2.5, 2.3, 2.5, 0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.85 });
      b.box(0, 14.1, 0, 0.65, 2.0, 0.65, silver);
      b.box(0, 16.1, 0, 1.2, 1.1, 1.2, pink, { emissive: 0xf43f5e, emissiveIntensity: 0.9 });
      b.box(0, 17.2, 0, 0.3, 2.8, 0.3, 0xf8fafc);
      return true;
    }

    case 'zhangjiajie': {
      // Swirling cloud mist base + towering sheer pine-capped Avatar sandstone pillars!
      b.box(0, 0, 0, 12.2, 0.7, 11.4, 0x166534);
      b.box(0, 1.6, 0, 11.4, 0.7, 10.6, 0xf8fafc, { opacity: 0.55 }); // cloud sea!
      const pillars = [
        { x: -3.2, z: -1.6, h: 8.4, w: 2.0 },
        { x: 0.2, z: -0.6, h: 10.2, w: 2.4 },
        { x: 3.4, z: -1.4, h: 7.4, w: 1.9 },
        { x: -1.6, z: 2.6, h: 6.4, w: 1.8 },
        { x: 2.4, z: 2.8, h: 5.8, w: 1.7 },
      ];
      for (const p of pillars) {
        b.box(p.x, 0.7, p.z, p.w * 0.85, p.h * 0.6, p.w * 0.85, 0x64748b);
        b.box(p.x, 0.7 + p.h * 0.6, p.z, p.w * 1.15, p.h * 0.4, p.w * 1.15, 0x78716c);
        b.box(p.x, 0.7 + p.h, p.z, p.w * 1.25, 0.9, p.w * 1.25, 0x22c55e); // pine crown!
      }
      return true;
    }

    case 'guilin': {
      b.box(0, 0, 0, 12.4, 0.55, 11.4, 0x0d9488); // glassy Li River
      // Conical emerald karst sugarloaf peaks
      const karsts = [
        { x: -3.4, z: -2.4, h: 6.8, w: 4.2 },
        { x: 1.4, z: -2.8, h: 7.8, w: 4.6 },
        { x: 4.4, z: 0.2, h: 5.4, w: 3.4 },
      ];
      for (const k of karsts) {
        b.box(k.x, 0.55, k.z, k.w, k.h * 0.45, k.w, 0x166534);
        b.box(k.x, 0.55 + k.h * 0.45, k.z, k.w * 0.68, k.h * 0.35, k.w * 0.68, 0x15803d);
        b.box(k.x, 0.55 + k.h * 0.8, k.z, k.w * 0.36, k.h * 0.25, k.w * 0.36, 0x22c55e);
      }
      // Traditional bamboo raft with glowing warm dusk lantern
      b.box(-0.8, 0.55, 2.8, 3.6, 0.35, 1.3, 0xb45309);
      b.box(-2.0, 0.9, 2.8, 0.2, 1.3, 0.2, 0x78350f);
      b.box(-2.0, 2.2, 2.8, 0.55, 0.6, 0.55, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 1.2 });
      return true;
    }

    case 'chengdupanda': {
      b.box(0, 0, 0, 11.6, 0.75, 10.6, 0x22c55e);
      // Tall emerald Sichuan bamboo stalks
      for (const bx of [-4.4, -3.4, 4.2]) {
        b.box(bx, 0.75, -2.8, 0.55, 6.2, 0.55, 0x16a34a);
        b.box(bx, 5.2, -2.8, 1.8, 0.9, 1.8, 0x4ade80);
      }
      // Adorable Seated Voxel Giant Panda!
      const white = 0xffffff;
      const black = 0x0f172a;
      b.box(0, 0.75, 0.2, 3.6, 3.4, 3.0, white); // plump white belly
      b.box(-1.6, 0.75, 1.8, 1.2, 1.2, 1.6, black); // left hind paw
      b.box(1.6, 0.75, 1.8, 1.2, 1.2, 1.6, black); // right hind paw
      b.box(0, 3.2, 0.2, 4.2, 1.2, 3.2, black); // black shoulder band & arms
      b.box(-1.7, 2.2, 1.5, 1.0, 1.4, 1.2, black);
      b.box(1.7, 2.2, 1.5, 1.0, 1.4, 1.2, black);
      b.box(0, 4.4, 0.4, 3.0, 2.6, 2.8, white); // round white head
      b.box(-1.3, 6.8, 0.4, 0.9, 0.9, 0.7, black); // black ears
      b.box(1.3, 6.8, 0.4, 0.9, 0.9, 0.7, black);
      b.box(-0.7, 5.3, 1.85, 0.75, 0.75, 0.2, black); // iconic eye patches!
      b.box(0.7, 5.3, 1.85, 0.75, 0.75, 0.2, black);
      b.box(0, 4.7, 1.9, 0.65, 0.45, 0.35, black); // cute nose
      b.box(1.4, 2.5, 2.3, 0.35, 2.8, 0.35, 0x4ade80); // bamboo shoot in paw!
      return true;
    }

    // ==========================================
    // 🇧🇷 BRAZIL
    // ==========================================
    case 'sugarloaf': {
      // Copacabana wave promenade + golden beach + turquoise bay + Sugarloaf granite dome + cable car!
      b.box(0, 0, 2.2, 12.2, 0.5, 6.4, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.3 });
      b.box(0, 0, -2.6, 12.2, 0.85, 4.4, 0xf2c97d);
      // Signature black-and-white Copacabana wave sidewalk
      for (let i = -5; i <= 5; i++) {
        b.box(i * 1.1, 0.85, -3.8, 0.95, 0.15, 1.4, i % 2 === 0 ? 0xf8fafc : 0x0f172a);
      }
      // Smooth 396m Sugarloaf granite monolith rising beside bay
      b.box(-2.8, 0.5, 0.8, 4.6, 3.4, 4.2, 0x64748b);
      b.box(-2.8, 3.9, 0.8, 3.6, 2.8, 3.4, 0x78716c);
      b.box(-2.8, 6.7, 0.8, 2.2, 1.6, 2.2, 0x94a3b8);
      // Bondinho glass cable car gliding up toward summit
      b.box(1.2, 5.0, 0.6, 1.2, 0.9, 0.9, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'iguazu': {
      b.box(0, 0, 1.8, 12.4, 0.55, 7.6, 0x0e7490);
      // Horseshoe red-basalt subtropical canyon ledges
      b.box(0, 0.55, -2.8, 12.2, 4.4, 3.4, 0x9a3412);
      b.box(-4.8, 0.55, -0.4, 2.8, 4.4, 4.2, 0xb45309);
      b.box(4.8, 0.55, -0.4, 2.8, 4.4, 4.2, 0xb45309);
      b.box(0, 4.95, -2.8, 12.2, 0.8, 3.6, 0x15803d); // jungle top
      // Roaring multi-drop foaming white & cyan cascades
      b.box(0, 0.55, -0.9, 7.2, 4.6, 0.7, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.5 });
      b.box(-3.2, 0.55, 0.6, 0.7, 4.4, 2.8, 0xbae6fd);
      b.box(3.2, 0.55, 0.6, 0.7, 4.4, 2.8, 0xbae6fd);
      b.box(0, 0.55, 0.8, 7.4, 0.75, 2.4, 0xe0f2fe);
      // Shimmering mist rainbow arching over Devil's Throat!
      b.box(-1.6, 6.2, 1.4, 1.2, 0.4, 0.3, 0xef4444);
      b.box(-0.4, 6.6, 1.4, 1.2, 0.4, 0.3, 0xfacc15);
      b.box(0.8, 6.6, 1.4, 1.2, 0.4, 0.3, 0x22c55e);
      b.box(2.0, 6.2, 1.4, 1.2, 0.4, 0.3, 0x38bdf8);
      return true;
    }

    case 'amazon': {
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x0f766e); // emerald Amazon tributary
      b.box(-3.6, 0.55, -2.6, 5.0, 1.0, 5.2, 0x14532d);
      // Towering emergent Kapok rainforest tree + scarlet macaw!
      b.box(-3.2, 1.55, -2.4, 1.1, 4.8, 1.1, 0x78350f);
      b.box(-3.2, 6.2, -2.4, 5.4, 1.8, 5.0, 0x16a34a);
      b.box(-3.2, 7.8, -2.4, 3.6, 1.2, 3.4, 0x22c55e);
      b.box(-1.2, 7.2, -0.4, 0.7, 0.8, 0.7, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.4 }); // scarlet macaw!
      // Giant floating Victoria amazonica lily pads & lotus blossoms
      const pads = [{ x: 1.8, z: 2.2, s: 2.4 }, { x: 4.0, z: -0.6, s: 2.0 }, { x: -1.4, z: 3.2, s: 1.8 }];
      for (const p of pads) {
        b.box(p.x, 0.55, p.z, p.s, 0.25, p.s, 0x4ade80);
        b.box(p.x, 0.8, p.z, 0.55, 0.4, 0.55, 0xf9a8d4);
      }
      return true;
    }

    case 'brasiliacathedral': {
      b.box(0, 0, 0, 11.8, 0.65, 11.8, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.3 }); // reflecting basin
      b.box(0, 0.65, 0, 8.6, 0.6, 8.6, 0xe2e8f0);
      // Glowing sapphire-and-cyan conical glass core
      b.box(0, 1.25, 0, 5.4, 2.2, 5.4, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.55, opacity: 0.88 });
      b.box(0, 3.45, 0, 3.6, 2.6, 3.6, 0x60a5fa, { emissive: 0x2563eb, emissiveIntensity: 0.55, opacity: 0.88 });
      // Oscar Niemeyer's sweeping white concrete crown ribs!
      const ribs = 8;
      for (let i = 0; i < ribs; i++) {
        const a = (i / ribs) * Math.PI * 2;
        b.box(Math.cos(a) * 3.1, 1.25, Math.sin(a) * 3.1, 0.55, 2.6, 0.55, 0xffffff);
        b.box(Math.cos(a) * 2.1, 3.85, Math.sin(a) * 2.1, 0.5, 2.4, 0.5, 0xf8fafc);
        b.box(Math.cos(a) * 2.8, 6.25, Math.sin(a) * 2.8, 0.55, 1.8, 0.55, 0xffffff); // flared open-hands crown!
      }
      return true;
    }

    case 'lencois': {
      // Surreal pure-white sand dunes cradling crystal turquoise rainwater lagoons!
      b.box(0, 0, 0, 12.6, 0.65, 11.4, 0xf8fafc);
      b.box(-2.8, 0.65, -2.4, 6.4, 1.8, 4.4, 0xffffff);
      b.box(-3.2, 2.45, -2.8, 4.2, 1.2, 2.6, 0xf1f5f9);
      b.box(3.0, 0.65, 2.6, 5.8, 1.6, 4.0, 0xffffff);
      // Glowing turquoise rainwater lagoons between the dunes
      b.box(2.4, 0.55, -2.2, 4.8, 0.25, 3.6, 0x14b8a6, { emissive: 0x2dd4bf, emissiveIntensity: 0.5 });
      b.box(-2.2, 0.55, 2.6, 5.0, 0.25, 3.4, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.5 });
      return true;
    }

    case 'pelourinho': {
      b.box(0, 0, 0, 12.0, 0.7, 10.6, 0x64748b); // cobblestone plaza
      // Pastel Bahian colonial townhouses
      b.box(-4.2, 0.7, -1.6, 2.8, 3.8, 3.2, 0xfacc15); // sunflower yellow
      b.box(-4.2, 4.5, -1.6, 3.0, 0.55, 3.4, 0xc2410c);
      b.box(4.2, 0.7, -1.6, 2.8, 3.6, 3.2, 0xfda4af); // coral rose
      b.box(4.2, 4.3, -1.6, 3.0, 0.55, 3.4, 0xb45309);
      // Iconic sky-blue & white Igreja de Nossa Senhora do Rosário
      b.box(0, 0.7, -2.0, 4.6, 4.8, 3.8, 0x38bdf8);
      b.box(-1.8, 5.5, -1.0, 1.4, 2.6, 1.4, 0x7dd3fc);
      b.box(1.8, 5.5, -1.0, 1.4, 2.6, 1.4, 0x7dd3fc);
      b.box(0, 5.5, -1.0, 2.4, 1.4, 1.0, 0xf8fafc);
      return true;
    }

    // ==========================================
    // 🇪🇬 EGYPT
    // ==========================================
    case 'abusimbel': {
      b.box(0, 0, 3.2, 12.2, 0.5, 4.0, 0x0284c7); // Lake Nasser
      // Golden Nubian sandstone cliff carved into sloped temple facade
      b.box(0, 0, -1.8, 12.0, 7.6, 5.2, 0xd4a359);
      b.box(0, 7.6, -2.2, 10.8, 1.6, 4.4, 0xc29047);
      // Dark inner sanctuary doorway
      b.box(0, 0.5, 0.9, 1.4, 3.0, 0.4, 0x1e1b18);
      // Four colossal 20m seated statues of Pharaoh Ramesses II!
      for (const sx of [-4.0, -1.8, 1.8, 4.0]) {
        b.box(sx, 0.5, 1.4, 1.5, 3.2, 1.6, 0xe8c47a); // seated throne & legs
        b.box(sx, 3.7, 1.2, 1.4, 2.0, 1.2, 0xdfb671); // torso
        b.box(sx, 5.7, 1.2, 1.2, 1.4, 1.2, 0xe8c47a); // crowned head
      }
      return true;
    }

    case 'luxortemple': {
      b.box(0, 0, 0, 12.2, 0.7, 10.8, 0xc89d54);
      const sand = 0xe3be7c;
      const dark = 0xc2954e;
      // Monumental tapered entrance pylons
      b.box(-3.2, 0.7, 2.4, 4.2, 5.2, 2.0, sand);
      b.box(3.2, 0.7, 2.4, 4.2, 5.2, 2.0, sand);
      // Soaring 29 m pink-granite obelisk!
      b.box(3.6, 0.7, 4.4, 1.1, 8.6, 1.1, 0xd48b7e);
      b.box(3.6, 9.3, 4.4, 0.7, 0.85, 0.7, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.65 });
      // Hypostyle hall papyrus columns behind pylon
      for (const cx of [-3.2, -1.1, 1.1, 3.2]) {
        for (const cz of [-1.2, -3.4]) {
          b.box(cx, 0.7, cz, 0.9, 4.4, 0.9, dark);
          b.box(cx, 5.1, cz, 1.3, 0.6, 1.3, sand);
        }
      }
      return true;
    }

    case 'nilefelucca': {
      b.box(0, 0, 0, 12.2, 0.55, 11.0, 0x0284c7); // Nile river
      b.box(-4.2, 0.55, -2.8, 3.8, 0.9, 5.2, 0xe8c47a); // golden Nile bank
      // Date palm trees
      b.box(-4.0, 1.45, -2.6, 0.5, 4.0, 0.5, 0x78350f);
      b.box(-4.0, 5.45, -2.6, 2.8, 0.45, 0.85, 0x16a34a);
      b.box(-4.0, 5.45, -2.6, 0.85, 0.45, 2.8, 0x22c55e);
      // Graceful wooden Nile Felucca with tall triangular lateen white sail!
      b.box(1.4, 0.55, 1.0, 5.4, 0.75, 2.0, 0x92400e);
      b.box(1.4, 1.3, 1.0, 0.25, 6.4, 0.25, 0x78350f);
      for (let i = 0; i < 5; i++) {
        b.box(1.4 + i * 0.45, 2.0 + i * 1.1, 1.0, 3.8 - i * 0.7, 1.15, 0.22, 0xf8fafc);
      }
      return true;
    }

    case 'redseareef': {
      b.box(0, 0, 2.2, 12.2, 0.5, 6.4, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 0, -2.8, 12.2, 3.2, 4.2, 0xd97706); // amber Sinai desert cliffs
      b.box(-2.4, 3.2, -3.2, 6.4, 2.0, 3.2, 0xb45309);
      // Vibrant Red Sea coral heads glowing beneath crystal surf
      b.box(-2.6, 0.5, 2.2, 2.2, 0.9, 2.0, 0xf43f5e, { emissive: 0xe11d48, emissiveIntensity: 0.35 });
      b.box(0.8, 0.5, 3.0, 2.4, 0.8, 2.0, 0xf97316);
      b.box(3.4, 0.5, 1.8, 2.0, 0.9, 1.8, 0xa855f7);
      b.box(0, 0.5, 0.6, 2.6, 0.5, 1.2, 0xffffff); // dive boat
      return true;
    }

    case 'alexandria': {
      b.box(0, 0, 0, 12.0, 0.55, 11.2, 0x0e7490); // reflecting sea basin
      // Aswan granite cylindrical base + slanted silver-glass solar disc roof!
      b.box(0, 0.55, 0, 8.6, 2.2, 8.2, 0x94a3b8);
      for (let i = 0; i < 6; i++) {
        b.box(0, 2.2 + i * 0.55, -2.6 + i * 0.95, 8.2 - Math.abs(i - 2.5) * 0.8, 0.55, 1.2, i % 2 === 0 ? 0xbae6fd : 0xe2e8f0, {
          emissive: 0x38bdf8,
          emissiveIntensity: 0.3,
        });
      }
      return true;
    }

    // ==========================================
    // 🇩🇪 GERMANY
    // ==========================================
    case 'neuschwanstein': {
      b.box(0, 0, 0, 12.0, 1.2, 10.6, 0x166534); // Alpine forest crag
      b.box(0, 1.2, 0, 9.2, 1.8, 6.6, 0x64748b);
      const white = 0xf8fafc;
      const royalBlue = 0x1d4ed8;
      // Fairytale white Bavarian castle palace + slender soaring blue-capped turrets!
      b.box(0, 3.0, 0, 8.2, 3.8, 4.4, white);
      b.box(0, 6.8, 0, 8.6, 1.2, 4.8, royalBlue);
      b.box(-3.6, 3.0, 1.8, 2.2, 6.2, 2.2, white);
      b.box(-3.6, 9.2, 1.8, 2.4, 2.2, 2.4, royalBlue);
      b.box(3.4, 3.0, -1.6, 1.8, 7.6, 1.8, white);
      b.box(3.4, 10.6, -1.6, 2.0, 2.6, 2.0, royalBlue);
      return true;
    }

    case 'cologne': {
      b.box(0, 0, 0, 11.2, 0.7, 10.4, 0x475569);
      const darkStone = 0x57534e;
      const slate = 0x78716c;
      b.box(0, 0.7, -0.8, 7.0, 5.2, 6.8, darkStone);
      // Iconic twin 157 m Gothic filigree spires
      for (const tx of [-2.2, 2.2]) {
        b.box(tx, 5.9, 1.4, 2.4, 4.4, 2.4, slate);
        b.box(tx, 10.3, 1.4, 1.6, 3.2, 1.6, darkStone);
        b.box(tx, 13.5, 1.4, 0.85, 2.8, 0.85, slate);
      }
      return true;
    }

    case 'blackforest': {
      b.box(0, 0, 0, 11.8, 0.8, 10.8, 0x14532d);
      // Classic Schwarzwald timber chalet with wide hipped roof
      b.box(-1.2, 0.8, 0.6, 5.2, 2.8, 4.4, 0xfef3c7);
      b.box(-1.2, 3.6, 0.6, 6.2, 1.6, 5.2, 0x78350f);
      b.box(-1.2, 5.2, 0.6, 4.0, 1.1, 3.4, 0x92400e);
      b.box(-1.2, 1.7, 2.85, 2.0, 0.9, 0.2, 0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.85 });
      // Dense towering Black Forest fir pines
      for (const t of [{ x: 3.6, z: -2.0, s: 1.1 }, { x: -4.2, z: -2.8, s: 1.0 }, { x: 3.8, z: 2.2, s: 0.85 }]) {
        b.box(t.x, 0.8, t.z, 0.6, 1.8, 0.6, 0x5c341d);
        b.box(t.x, 2.4, t.z, 2.6 * t.s, 2.0, 2.6 * t.s, 0x064e3b);
        b.box(t.x, 4.4, t.z, 1.9 * t.s, 1.8, 1.9 * t.s, 0x065f46);
        b.box(t.x, 6.2, t.z, 1.0 * t.s, 1.4, 1.0 * t.s, 0x15803d);
      }
      return true;
    }

    case 'elbphilharmonie': {
      b.box(0, 0, 0, 12.2, 0.55, 10.4, 0x0c4a6e); // Elbe harbor
      // Red-brick historic Kaispeicher warehouse base
      b.box(0, 0.55, 0, 9.2, 3.8, 5.4, 0x991b1b);
      // Shimmering curved glass wave concert hall crown!
      b.box(0, 4.35, 0, 9.2, 3.2, 5.4, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.4 });
      b.box(-3.2, 7.55, 0, 2.8, 1.8, 5.2, 0xe0f2fe);
      b.box(0, 7.55, 0, 3.4, 0.8, 5.2, 0x7dd3fc);
      b.box(3.2, 7.55, 0, 2.8, 2.4, 5.2, 0xe0f2fe);
      return true;
    }

    case 'frauenkirche': {
      b.box(0, 0, 0, 10.8, 0.7, 10.8, 0x475569);
      const sand = 0xe7dcc6;
      const historic = 0x57534e; // authentic darkened original stones!
      b.box(0, 0.7, 0, 7.2, 4.2, 7.2, sand);
      b.box(-1.6, 2.4, 3.65, 1.4, 1.2, 0.15, historic);
      b.box(1.8, 3.1, 3.65, 1.2, 1.0, 0.15, historic);
      b.corners(3.2, 4.9, 1.4, 2.4, 1.4, sand);
      // Sweeping Baroque Stone Bell dome
      b.box(0, 4.9, 0, 5.2, 2.0, 5.2, sand);
      b.box(0, 6.9, 0, 3.8, 1.8, 3.8, 0xd6c9b2);
      b.box(0, 8.7, 0, 1.6, 1.8, 1.6, sand);
      b.box(0, 10.5, 0, 0.45, 1.1, 0.45, 0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'berlintv': {
      b.box(0, 0, 0, 8.6, 0.7, 8.6, 0x334155);
      b.box(0, 0.7, 0, 3.4, 1.2, 3.4, 0x64748b);
      b.box(0, 1.9, 0, 1.3, 8.6, 1.3, 0xe2e8f0);
      // Iconic faceted silver disco observation sphere!
      b.box(0, 10.5, 0, 3.4, 3.0, 3.4, 0xcbd5e1, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      b.box(0, 11.6, 0, 3.6, 0.7, 3.6, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.7 });
      // Red & white broadcast needle
      b.box(0, 13.5, 0, 0.55, 2.2, 0.55, 0xef4444);
      b.box(0, 15.7, 0, 0.4, 2.6, 0.4, 0xf8fafc);
      return true;
    }

    // ==========================================
    // 🇬🇷 GREECE
    // ==========================================
    case 'santorini': {
      // Deep sapphire Aegean caldera + dark volcanic rim + white Cycladic village + cobalt blue domes!
      b.box(0, 0, 2.8, 12.0, 0.5, 5.4, 0x1d4ed8);
      b.box(0, 0, -2.0, 12.0, 2.8, 5.6, 0x3f2e2b); // dark volcanic caldera rock
      b.box(0, 2.8, -2.8, 10.8, 2.2, 4.0, 0x4b3832);
      // Cascading dazzling whitewashed Cycladic houses
      b.box(-3.2, 2.8, -0.4, 3.2, 2.2, 2.4, 0xffffff);
      b.box(0.4, 2.8, -0.2, 3.4, 2.4, 2.4, 0xf8fafc);
      b.box(3.4, 2.8, -0.6, 2.8, 2.0, 2.2, 0xffffff);
      b.box(-1.6, 5.0, -1.8, 3.4, 2.4, 2.6, 0xffffff);
      b.box(2.0, 5.0, -2.0, 3.2, 2.2, 2.4, 0xf8fafc);
      // Iconic brilliant cobalt-blue Santorini church domes!
      b.box(-1.6, 7.4, -1.8, 2.4, 1.4, 2.4, 0x2563eb, { emissive: 0x1d4ed8, emissiveIntensity: 0.35 });
      b.box(2.0, 7.2, -2.0, 2.0, 1.2, 2.0, 0x3b82f6, { emissive: 0x2563eb, emissiveIntensity: 0.35 });
      b.box(0.4, 5.2, -0.2, 1.8, 1.0, 1.8, 0x2563eb);
      return true;
    }

    case 'mykonos': {
      b.box(0, 0, 2.4, 12.4, 0.5, 5.4, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.3 });
      b.box(0, 0, -1.8, 12.4, 1.1, 5.4, 0xd6cfc2);
      // Row of three crisp whitewashed Mykonos Cycladic windmills
      for (const wx of [-3.6, 0, 3.6]) {
        b.box(wx, 1.1, -1.4, 2.4, 4.2, 2.4, 0xffffff);
        b.box(wx, 5.3, -1.4, 2.6, 1.3, 2.6, 0xd97706); // golden straw thatch roof
        b.box(wx, 4.4, 0.0, 3.8, 0.45, 0.2, 0x92400e); // wooden sails
        b.box(wx, 4.4, 0.0, 0.45, 3.8, 0.2, 0x92400e);
      }
      return true;
    }

    case 'meteora': {
      b.box(0, 0, 0, 12.0, 0.8, 11.2, 0x166534);
      // Towering sheer dark-sandstone sky pillars
      b.box(-2.8, 0.8, -1.2, 3.2, 6.2, 3.2, 0x57534e);
      b.box(2.0, 0.8, 0.4, 4.2, 7.6, 3.8, 0x44403c);
      // Byzantine terracotta-roofed monastery perched astonishingly atop the pillar!
      b.box(2.0, 8.4, 0.4, 4.6, 2.4, 4.0, 0xf5efe6);
      b.box(2.0, 10.8, 0.4, 5.0, 0.9, 4.4, 0xc2410c);
      b.box(-2.8, 7.0, -1.2, 3.2, 1.8, 3.0, 0xe7dec8);
      b.box(-2.8, 8.8, -1.2, 3.5, 0.75, 3.3, 0xb45309);
      return true;
    }

    case 'navagio': {
      // Electric neon-blue Ionian cove + sheer white horseshoe limestone cliffs + rusted shipwreck!
      b.box(0, 0, 1.8, 12.2, 0.5, 7.6, 0x22d3ee, { emissive: 0x06b6d4, emissiveIntensity: 0.45 });
      b.box(0, 0.5, -0.4, 8.0, 0.35, 3.8, 0xffffff); // pure white sand beach
      b.box(0, 0, -3.2, 12.2, 5.8, 3.2, 0xe2e8f0); // sheer chalk-white cliffs
      b.box(-4.8, 0, -0.4, 2.6, 5.2, 5.4, 0xf1f5f9);
      b.box(4.8, 0, -0.4, 2.6, 5.2, 5.4, 0xf1f5f9);
      // Iconic rusted MV Panagiotis shipwreck resting on white sand
      b.box(0.4, 0.85, -0.2, 4.4, 1.3, 1.6, 0x9a3412);
      b.box(-0.6, 2.15, -0.2, 1.6, 1.2, 1.4, 0xc2410c);
      return true;
    }

    case 'knossos': {
      b.box(0, 0, 0, 11.8, 0.75, 10.6, 0xc8b28e);
      const stone = 0xe7dcc6;
      const minoanRed = 0xb91c1c;
      b.box(0, 0.75, -1.8, 9.2, 3.6, 3.6, stone);
      // Distinctive downward-tapering crimson Minoan columns with black capitals
      for (const cx of [-3.2, -1.1, 1.1, 3.2]) {
        b.box(cx, 0.75, 1.8, 0.65, 2.0, 0.65, minoanRed);
        b.box(cx, 2.75, 1.8, 0.9, 2.0, 0.9, 0xdc2626);
        b.box(cx, 4.75, 1.8, 1.25, 0.45, 1.25, 0x1e293b);
      }
      b.box(0, 5.2, 1.6, 9.4, 0.8, 2.0, stone);
      return true;
    }

    case 'olympus': {
      b.box(0, 0, 0, 12.0, 0.85, 11.4, 0x15803d);
      b.box(0, 0.85, 0, 9.4, 2.8, 8.6, 0x475569);
      b.box(0, 3.65, 0, 6.8, 2.8, 6.2, 0x64748b);
      b.box(0, 6.45, 0, 4.0, 2.4, 3.8, 0xe2e8f0);
      // Mythic white cloud ring & golden Olympian summit glow
      b.box(-3.0, 7.2, 1.8, 3.0, 0.9, 2.0, 0xffffff, { opacity: 0.82 });
      b.box(3.0, 6.8, -1.4, 3.0, 0.9, 2.0, 0xffffff, { opacity: 0.82 });
      b.box(0, 8.85, 0, 1.8, 1.2, 1.8, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 0.65 });
      return true;
    }

    // ==========================================
    // 🇨🇦 CANADA
    // ==========================================
    case 'niagara': {
      b.box(0, 0, 1.8, 12.4, 0.55, 7.8, 0x0e7490);
      // Sweeping Horseshoe cliff ledges
      b.box(0, 0.55, -2.8, 12.2, 4.2, 3.2, 0x475569);
      b.box(-4.8, 0.55, -0.4, 2.8, 4.2, 4.2, 0x334155);
      b.box(4.8, 0.55, -0.4, 2.8, 4.2, 4.2, 0x334155);
      // Thundering emerald-and-white Horseshoe Falls curtain!
      b.box(0, 0.55, -0.9, 7.2, 4.4, 0.75, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.5 });
      b.box(-3.1, 0.55, 0.6, 0.7, 4.2, 2.6, 0xbae6fd);
      b.box(3.1, 0.55, 0.6, 0.7, 4.2, 2.6, 0xbae6fd);
      b.box(0, 0.55, 0.6, 7.6, 0.9, 2.2, 0xf8fafc, { opacity: 0.85 }); // billowing mist
      // Tour boat with red passenger deck
      b.box(0.8, 0.55, 3.4, 2.4, 0.55, 1.1, 0xf8fafc);
      b.box(0.8, 1.1, 3.4, 1.4, 0.45, 0.9, 0xef4444);
      return true;
    }

    case 'lakelouise': {
      // Surreal glacial turquoise Lake Louise + snow-draped Canadian Rockies + iconic red canoe!
      b.box(0, 0, 1.8, 12.2, 0.55, 7.6, 0x14b8a6, { emissive: 0x2dd4bf, emissiveIntensity: 0.4 });
      b.box(-3.2, 0.55, -2.6, 5.8, 3.8, 4.4, 0x475569);
      b.box(-3.2, 4.35, -2.6, 4.0, 2.8, 3.2, 0xf8fafc);
      b.box(2.8, 0.55, -2.8, 6.2, 4.2, 4.4, 0x334155);
      b.box(2.8, 4.75, -2.8, 4.2, 3.0, 3.2, 0xffffff);
      // Pine shores & classic bright red Canadian canoe
      b.box(-4.6, 0.55, 1.2, 2.0, 2.6, 2.0, 0x166534);
      b.box(4.6, 0.55, 1.0, 2.0, 2.4, 2.0, 0x15803d);
      b.box(0.4, 0.55, 3.0, 3.2, 0.45, 1.0, 0xdc2626);
      return true;
    }

    case 'frontenac': {
      b.box(0, 0, 0, 11.4, 1.1, 10.2, 0x475569); // Cap Diamant cliff
      const brick = 0xb45309;
      const copper = 0x2dd4bf; // oxidized green-copper fairytale roofs!
      b.box(0, 1.1, 0, 8.6, 4.2, 5.4, brick);
      b.box(0, 5.3, 0, 9.0, 1.1, 5.8, copper);
      b.corners(3.8, 1.1, 1.8, 5.4, 1.8, 0x92400e);
      b.corners(3.8, 6.5, 2.0, 2.2, 2.0, copper);
      // Soaring central castle keep turret
      b.box(0, 6.4, 0, 3.2, 4.2, 3.2, brick);
      b.box(0, 10.6, 0, 3.5, 2.4, 3.5, copper);
      return true;
    }

    case 'vancouver': {
      b.box(0, 0, 0, 12.2, 0.6, 10.8, 0x0e7490); // Capilano canyon river
      b.box(-4.2, 0.6, 0, 3.8, 3.8, 10.0, 0x166534);
      b.box(4.2, 0.6, 0, 3.8, 3.8, 10.0, 0x15803d);
      // Swaying Capilano wooden suspension bridge spanning gorge
      b.box(0, 3.6, 0, 6.2, 0.45, 1.4, 0x92400e);
      b.box(0, 4.4, -0.7, 6.2, 0.25, 0.15, 0xe2e8f0);
      b.box(0, 4.4, 0.7, 6.2, 0.25, 0.15, 0xe2e8f0);
      // Vibrant carved First Nations cedar totem pole!
      b.box(-3.6, 4.4, 2.2, 1.1, 1.6, 1.1, 0x92400e);
      b.box(-3.6, 6.0, 2.2, 1.2, 1.4, 1.2, 0xdc2626);
      b.box(-3.6, 7.4, 2.2, 1.2, 1.4, 1.2, 0x0ea5e9);
      b.box(-3.6, 8.8, 2.2, 3.4, 0.65, 0.8, 0xfacc15); // thunderbird wings!
      return true;
    }

    case 'peggyscove': {
      b.box(0, 0, 2.2, 12.2, 0.5, 6.6, 0x0369a1); // Atlantic swells
      b.box(0, 0, -1.6, 11.4, 2.0, 6.4, 0xcbd5e1); // smooth glacier-carved pale granite
      b.box(0, 2.0, -1.8, 7.6, 1.2, 4.8, 0xe2e8f0);
      // Iconic octagonal white & crimson Peggy's Cove lighthouse
      b.box(0, 3.2, -1.8, 2.4, 5.2, 2.4, 0xffffff);
      b.box(0, 8.4, -1.8, 2.7, 0.45, 2.7, 0xdc2626);
      b.box(0, 8.85, -1.8, 1.5, 1.2, 1.5, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.3 });
      b.box(0, 10.05, -1.8, 1.8, 1.0, 1.8, 0xdc2626);
      return true;
    }

    case 'polarbear': {
      b.box(0, 0, 0, 12.2, 0.5, 11.4, 0x0c4a6e); // Arctic Hudson Bay
      // Drifting white-cyan sea-ice floe
      b.box(0, 0.5, 0, 9.2, 0.75, 8.2, 0xe0f2fe);
      b.box(0, 1.15, 0, 8.4, 0.3, 7.4, 0xffffff);
      // Adorable Custom Voxel Polar Bear!
      const fur = 0xffffff;
      const shade = 0xe2e8f0;
      b.box(-1.6, 1.45, -1.0, 1.0, 1.8, 1.0, shade);
      b.box(1.6, 1.45, -1.0, 1.0, 1.8, 1.0, shade);
      b.box(-1.6, 1.45, 1.0, 1.0, 1.8, 1.0, shade);
      b.box(1.6, 1.45, 1.0, 1.0, 1.8, 1.0, shade);
      b.box(0, 3.0, 0, 4.8, 2.4, 2.8, fur); // sturdy white body
      b.box(3.1, 3.6, 0, 2.2, 1.8, 1.9, fur); // head & snout
      b.box(4.2, 4.0, 0, 0.45, 0.45, 0.55, 0x0f172a); // black nose
      b.box(2.5, 5.4, -0.7, 0.45, 0.55, 0.45, shade); // cute ears
      b.box(2.5, 5.4, 0.7, 0.45, 0.55, 0.45, shade);
      return true;
    }

    // ==========================================
    // 🇰🇷 SOUTH KOREA
    // ==========================================
    case 'gyeongbokgung': {
      b.box(0, 0, 0, 12.2, 0.7, 11.0, 0xcbd5e1); // granite courtyard
      b.box(0, 0.7, -0.4, 9.4, 1.2, 7.0, 0xe2e8f0);
      // Crimson & jade-green Dancheong Joseon Throne Hall
      b.box(0, 1.9, -0.4, 7.4, 2.6, 5.0, 0xb91c1c);
      b.box(0, 4.2, -0.4, 7.8, 0.55, 5.4, 0x10b981); // jade dancheong eaves!
      b.box(0, 4.75, -0.4, 8.8, 1.0, 6.2, 0x334155);
      b.box(0, 5.75, -0.4, 5.4, 1.4, 3.6, 0xb91c1c);
      b.box(0, 7.15, -0.4, 6.8, 1.2, 4.4, 0x1e293b);
      return true;
    }

    case 'jeju': {
      b.box(0, 0, 2.2, 12.2, 0.5, 6.4, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.3 });
      b.box(0, 0, -2.0, 11.8, 1.2, 5.8, 0x16a34a); // emerald volcanic island
      b.box(-2.4, 1.2, -2.8, 6.0, 2.6, 4.0, 0x15803d); // Hallasan crater slope
      b.box(-2.4, 3.8, -2.8, 3.8, 1.6, 2.6, 0x475569);
      // Bright yellow Jeju canola flowers
      b.box(-3.6, 1.2, 0.2, 3.2, 0.5, 1.8, 0xfacc15);
      // Iconic carved dark basalt Dol Hareubang (Stone Grandfather) guardian!
      b.box(3.0, 1.2, -0.8, 2.0, 3.4, 1.8, 0x334155);
      b.box(3.0, 4.6, -0.8, 1.7, 1.8, 1.7, 0x475569);
      b.box(3.0, 6.4, -0.8, 2.4, 0.75, 2.2, 0x1e293b); // traditional mushroom hat!
      return true;
    }

    case 'busan': {
      b.box(0, 0, 2.6, 12.2, 0.5, 5.4, 0x0ea5e9); // Haeundae blue bay
      b.box(0, 0, -2.2, 12.2, 1.2, 5.6, 0xf2d18c);
      // Cascading pastel Gamcheon Culture Village terraces
      const cols = [0x38bdf8, 0xfde047, 0xfda4af, 0x6ee7b7, 0xfdba74, 0x93c5fd];
      for (let tier = 0; tier < 3; tier++) {
        for (let i = -2; i <= 2; i++) {
          b.box(i * 2.1, 1.2 + tier * 1.8, -0.8 - tier * 1.6, 1.9, 1.8, 1.7, cols[(Math.abs(i) + tier * 2) % cols.length]);
        }
      }
      return true;
    }

    case 'seoraksan': {
      b.box(0, 0, 0, 12.0, 0.85, 11.0, 0xb91c1c); // autumn scarlet forest floor
      // Blazing crimson, orange & gold autumn maple canopy
      b.box(-3.6, 0.85, 2.6, 3.0, 2.2, 2.8, 0xef4444);
      b.box(0.0, 0.85, 3.0, 3.2, 1.8, 2.6, 0xf97316);
      b.box(3.6, 0.85, 2.4, 3.0, 2.4, 2.8, 0xfacc15);
      // Jagged pale-granite Ulsanbawi spires piercing the sky
      b.box(-2.6, 0.85, -1.8, 3.0, 6.0, 3.0, 0xcbd5e1);
      b.box(0.2, 0.85, -2.0, 3.4, 7.6, 3.2, 0xe2e8f0);
      b.box(3.0, 0.85, -1.6, 2.8, 5.4, 2.8, 0x94a3b8);
      return true;
    }

    case 'gyeongju': {
      b.box(0, 0, 0, 11.4, 0.75, 10.6, 0x475569);
      const gran = 0xd6cfc2;
      const shade = 0xb8afa3;
      // Iconic intricate Silla Dabotap Pagoda
      b.box(0, 0.75, 0, 5.4, 1.6, 5.4, shade);
      b.box(0, 2.35, 0, 4.0, 2.0, 4.0, gran);
      b.box(0, 4.35, 0, 4.8, 0.85, 4.8, shade);
      b.box(0, 5.2, 0, 2.8, 1.8, 2.8, gran);
      b.box(0, 7.0, 0, 3.4, 0.75, 3.4, shade);
      b.box(0, 7.75, 0, 1.8, 1.6, 1.8, gran);
      // Red autumn maple tree beside pagoda
      b.box(-4.0, 0.75, -2.6, 0.6, 2.2, 0.6, 0x78350f);
      b.box(-4.0, 2.8, -2.6, 2.6, 2.0, 2.6, 0xef4444);
      return true;
    }

    case 'lottetower': {
      b.box(0, 0, 0, 10.2, 0.6, 10.2, 0x0ea5e9); // Seokchon Lake
      b.box(0, 0.6, 0, 6.2, 0.6, 6.2, 0x334155);
      // Sleek 555 m tapered porcelain-silver supertall with diagonal split crown!
      for (let i = 0; i < 8; i++) {
        const w = 3.8 - i * 0.34;
        b.box(0, 1.2 + i * 2.0, 0, w, 2.0, w, i % 2 === 0 ? 0xe0f2fe : 0xbae6fd, {
          emissive: 0x38bdf8,
          emissiveIntensity: i >= 6 ? 0.55 : 0.15,
        });
      }
      // Split calligraphy crown tips
      b.box(-0.55, 17.2, 0, 0.5, 1.8, 1.1, 0xf8fafc, { emissive: 0x38bdf8, emissiveIntensity: 0.7 });
      b.box(0.55, 17.2, 0, 0.5, 1.8, 1.1, 0xf8fafc, { emissive: 0x38bdf8, emissiveIntensity: 0.7 });
      return true;
    }

    // ==========================================
    // 🇦🇪 UNITED ARAB EMIRATES
    // ==========================================
    case 'burjalarab': {
      b.box(0, 0, 0, 12.2, 0.55, 11.4, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 0.55, 0, 7.0, 0.8, 6.2, 0xe2e8f0); // private island
      // Iconic curved billowing white Arabian sail skyscraper!
      b.box(-1.4, 1.35, 0, 1.6, 12.4, 1.8, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 }); // spine
      for (let i = 0; i < 7; i++) {
        const bulge = Math.sin(((i + 0.5) / 7) * Math.PI) * 3.8 + 1.2;
        b.box(bulge * 0.45 - 0.6, 1.35 + i * 1.65, 0, bulge, 1.65, 3.6 - i * 0.3, 0xf8fafc);
      }
      // Cantilevered sky helipad & spire
      b.box(-2.4, 11.2, 0, 2.0, 0.4, 2.0, 0x22c55e);
      b.box(-1.4, 13.75, 0, 0.4, 2.8, 0.4, 0xe2e8f0);
      return true;
    }

    case 'palmjumeirah': {
      b.box(0, 0, 0, 12.6, 0.5, 12.6, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      // Engineered golden sandy palm trunk & symmetrical fronds
      b.box(0, 0.5, 1.6, 1.4, 0.4, 7.6, 0xf2c97d);
      for (const fz of [3.4, 1.4, -0.6]) {
        b.box(0, 0.5, fz, 8.6 - Math.abs(fz - 1.4) * 0.8, 0.4, 0.9, 0xf2c97d);
      }
      // Outer crescent & iconic coral-pink Atlantis The Palm keyhole arch!
      b.box(0, 0.5, -3.6, 10.6, 0.5, 2.2, 0xe8c47a);
      b.box(-2.6, 1.0, -3.6, 2.2, 4.4, 1.8, 0xfb7185);
      b.box(2.6, 1.0, -3.6, 2.2, 4.4, 1.8, 0xfb7185);
      b.box(0, 3.8, -3.6, 7.4, 1.8, 1.8, 0xfda4af);
      b.box(0, 5.6, -3.6, 2.0, 1.2, 1.6, 0xfbbf24);
      return true;
    }

    case 'grandmosque': {
      b.box(0, 0, 0, 12.4, 0.55, 11.8, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 }); // mirror pools
      b.box(0, 0.55, 0, 9.8, 0.7, 9.2, 0xffffff);
      const marble = 0xffffff;
      const gold = 0xfbbf24;
      b.box(0, 1.25, 0, 7.8, 2.8, 6.8, marble);
      // Central & flanking pure white marble domes with gold finials
      b.box(0, 4.05, 0, 3.8, 2.2, 3.8, marble);
      b.box(0, 6.25, 0, 2.2, 1.1, 2.2, marble);
      b.box(0, 7.35, 0, 0.45, 1.0, 0.45, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
      b.box(-3.0, 4.05, 0, 2.0, 1.4, 2.0, 0xf1f5f9);
      b.box(3.0, 4.05, 0, 2.0, 1.4, 2.0, 0xf1f5f9);
      // Four soaring 107 m white corner minarets
      b.corners(4.4, 1.25, 0.85, 6.8, 0.85, marble);
      b.corners(4.4, 8.05, 0.5, 0.9, 0.5, gold, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      return true;
    }

    case 'futuremuseum': {
      b.box(0, 0, 0, 11.4, 0.7, 10.6, 0x334155);
      b.box(0, 0.7, 0, 8.6, 1.4, 7.2, 0x16a34a); // green earth mound
      // Glowing silver torus ring with empty center void & cyan calligraphy glow!
      const silver = 0xe2e8f0;
      b.box(0, 2.1, 0, 6.4, 1.6, 3.2, silver); // bottom curve
      b.box(-3.0, 3.7, 0, 1.8, 4.6, 3.2, silver); // left arc
      b.box(3.0, 3.7, 0, 1.8, 4.6, 3.2, silver); // right arc
      b.box(0, 8.3, 0, 6.4, 1.6, 3.2, silver); // top curve
      // Luminous cyan Arabic calligraphy accents
      b.box(-3.0, 5.2, 1.65, 1.1, 2.8, 0.15, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 1.0 });
      b.box(3.0, 5.2, 1.65, 1.1, 2.8, 0.15, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 1.0 });
      b.box(0, 8.8, 1.65, 4.2, 0.6, 0.15, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 1.0 });
      return true;
    }

    case 'louvreabudhabi': {
      b.box(0, 0, 0, 12.6, 0.55, 12.2, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      // White coastal museum pavilions floating directly on turquoise waters
      b.box(-2.2, 0.55, 1.6, 3.2, 2.2, 2.8, 0xffffff);
      b.box(2.2, 0.55, -1.6, 3.4, 2.4, 3.0, 0xf8fafc);
      b.box(1.8, 0.55, 2.0, 2.4, 1.8, 2.4, 0xffffff);
      // Colossal floating silvery geometric lattice dome!
      b.box(0, 3.2, 0, 10.6, 1.1, 10.6, 0xcbd5e1, { opacity: 0.9 });
      b.box(0, 4.3, 0, 8.2, 1.0, 8.2, 0xe2e8f0, { opacity: 0.88 });
      b.box(0, 5.3, 0, 5.0, 0.7, 5.0, 0xf8fafc, { opacity: 0.88 });
      return true;
    }

    // ==========================================
    // 🇵🇪 PERU
    // ==========================================
    case 'rainbowmtn': {
      // Naturally seven-color striped Andean peak of Vinicunca!
      const stripes = [0x991b1b, 0xea580c, 0xfacc15, 0x14b8a6, 0x8b5cf6, 0xd97706, 0xf8fafc];
      for (let i = 0; i < stripes.length; i++) {
        const w = 11.4 - i * 1.45;
        const d = 10.0 - i * 1.25;
        b.box(0, i * 1.15, 0, w, 1.15, d, stripes[i]);
      }
      return true;
    }

    case 'titicaca': {
      b.box(0, 0, 0, 12.4, 0.55, 11.6, 0x1d4ed8); // deep sapphire Lake Titicaca
      // Floating hand-woven golden totora-reed island & reed huts!
      const reed = 0xeab308;
      const darkReed = 0xca8a04;
      b.box(-1.0, 0.55, -0.4, 7.6, 0.85, 6.8, reed);
      b.box(-2.4, 1.4, -1.2, 2.8, 2.4, 2.6, darkReed);
      b.box(-2.4, 3.8, -1.2, 3.2, 0.9, 3.0, reed);
      b.box(1.2, 1.4, -2.0, 2.0, 3.6, 2.0, darkReed); // reed watchtower
      // Curved golden totora-reed boat gliding beside island
      b.box(3.4, 0.55, 3.0, 3.8, 0.65, 1.3, reed);
      b.box(1.4, 1.0, 3.0, 0.65, 1.1, 0.9, darkReed);
      b.box(5.4, 1.0, 3.0, 0.65, 1.1, 0.9, darkReed);
      return true;
    }

    case 'nazca': {
      // Sun-baked dark ochre Nazca desert plateau etched with crisp white Hummingbird geoglyph!
      b.box(0, 0, 0, 12.4, 0.85, 11.8, 0xb47844);
      const glyph = 0xfef3c7;
      // Stylized Nazca Hummingbird etched cleanly across the plateau
      b.box(0, 0.85, 0, 1.4, 0.25, 3.8, glyph); // body
      b.box(0, 0.85, 3.6, 0.55, 0.25, 3.6, glyph); // long beak
      b.box(-3.0, 0.85, 0.2, 4.8, 0.25, 1.4, glyph); // left wing
      b.box(3.0, 0.85, 0.2, 4.8, 0.25, 1.4, glyph); // right wing
      b.box(-1.2, 0.85, -3.2, 1.0, 0.25, 2.8, glyph); // forked tail
      b.box(1.2, 0.85, -3.2, 1.0, 0.25, 2.8, glyph);
      return true;
    }

    case 'huacachina': {
      // Towering golden Peruvian sand dunes cradling a shimmering emerald palm lagoon!
      b.box(0, 0, 0, 12.4, 0.75, 11.6, 0xe8c47a);
      b.box(0, 0.7, 0.4, 5.4, 0.2, 4.4, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.4 });
      // Encircling 100 m golden dunes
      b.box(0, 0.75, -3.8, 12.2, 3.6, 3.4, 0xd9a959);
      b.box(-4.6, 0.75, 0.4, 3.2, 2.6, 7.6, 0xe3b868);
      b.box(4.6, 0.75, 0.4, 3.2, 3.0, 7.6, 0xd9a959);
      // Oasis palm trees ringing the emerald water
      for (const p of [{ x: -2.4, z: -1.4 }, { x: 2.6, z: -1.2 }, { x: 2.2, z: 2.8 }]) {
        b.box(p.x, 0.75, p.z, 0.45, 2.8, 0.45, 0x78350f);
        b.box(p.x, 3.55, p.z, 2.2, 0.45, 2.2, 0x22c55e);
      }
      return true;
    }

    case 'limacliffs': {
      b.box(0, 0, 2.6, 12.2, 0.5, 5.4, 0x0369a1); // Pacific Ocean
      b.box(0, 0, -2.0, 12.2, 3.6, 5.4, 0x9c8266); // Costa Verde cliffs
      b.box(0, 3.6, -2.0, 12.2, 0.75, 5.4, 0x22c55e); // Miraflores park promenade
      // Striped Marina Lighthouse on cliff
      b.box(-3.4, 4.35, -1.6, 1.4, 3.4, 1.4, 0x1e3a8a);
      b.box(-3.4, 5.8, -1.6, 1.45, 0.85, 1.45, 0xffffff);
      b.box(-3.4, 7.75, -1.6, 0.9, 0.9, 0.9, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.0 });
      // Colorful paraglider soaring off the coastal cliffs!
      b.box(2.0, 8.6, 1.4, 4.2, 0.65, 1.4, 0xf43f5e, { emissive: 0xe11d48, emissiveIntensity: 0.35 });
      b.box(2.0, 8.75, 1.4, 1.6, 0.7, 1.45, 0xfacc15);
      b.box(2.0, 6.8, 1.4, 0.6, 0.9, 0.6, 0x0f172a);
      return true;
    }

    // ==========================================
    // 🇿🇦 SOUTH AFRICA
    // ==========================================
    case 'tablemtn': {
      b.box(0, 0, 2.8, 12.2, 0.5, 5.0, 0x0284c7); // Table Bay
      b.box(0, 0, -1.6, 12.0, 1.0, 6.2, 0x15803d);
      // Iconic sheer 1,085 m flat-topped Table Mountain sandstone massif!
      b.box(0, 1.0, -2.2, 10.6, 4.6, 4.2, 0x64748b);
      b.box(0, 5.6, -2.2, 9.6, 1.2, 3.6, 0x78716c);
      // Famous white "Tablecloth" cloud cascading over the flat top!
      b.box(0, 6.8, -2.0, 9.0, 0.9, 3.2, 0xffffff, { opacity: 0.88 });
      b.box(0, 6.0, -0.3, 6.6, 1.1, 0.6, 0xf8fafc, { opacity: 0.8 });
      // Colorful Bo-Kaap Cape Town cottages at foot of mountain
      b.box(-3.0, 1.0, 1.0, 1.6, 1.2, 1.4, 0xec4899);
      b.box(-1.0, 1.0, 1.0, 1.6, 1.2, 1.4, 0x22c55e);
      b.box(1.0, 1.0, 1.0, 1.6, 1.2, 1.4, 0xfacc15);
      b.box(3.0, 1.0, 1.0, 1.6, 1.2, 1.4, 0x38bdf8);
      return true;
    }

    case 'krugersafari': {
      // Golden African savanna + watering hole + flat-topped umbrella acacia + adorable Voxel Giraffe!
      b.box(0, 0, 0, 12.2, 0.7, 11.2, 0xca8a04);
      b.box(-2.6, 0.65, 2.8, 4.8, 0.15, 3.6, 0x0ea5e9); // watering hole
      // Umbrella Acacia tree
      b.box(-3.2, 0.7, -2.2, 0.75, 4.4, 0.75, 0x78350f);
      b.box(-3.2, 5.1, -2.2, 5.6, 0.95, 4.6, 0x3f6212);
      // Tall Spotted Voxel Giraffe!
      const gold = 0xfacc15;
      const spot = 0x92400e;
      b.box(1.4, 0.7, -0.8, 0.6, 3.2, 0.6, gold);
      b.box(3.0, 0.7, -0.8, 0.6, 3.2, 0.6, gold);
      b.box(1.4, 0.7, 0.8, 0.6, 3.2, 0.6, gold);
      b.box(3.0, 0.7, 0.8, 0.6, 3.2, 0.6, gold);
      b.box(2.2, 3.9, 0, 2.6, 1.6, 2.0, gold);
      b.box(2.2, 4.5, 0, 1.0, 0.9, 2.1, spot); // giraffe spots!
      b.box(1.2, 5.5, 0, 0.95, 4.2, 0.95, gold); // tall giraffe neck
      b.box(1.2, 7.2, 0, 1.05, 0.7, 1.05, spot);
      b.box(0.8, 9.7, 0, 1.7, 0.95, 0.95, gold); // head & ossicones
      b.box(1.2, 10.65, -0.3, 0.25, 0.6, 0.25, spot);
      b.box(1.2, 10.65, 0.3, 0.25, 0.6, 0.25, spot);
      return true;
    }

    case 'bouldersbeach': {
      b.box(0, 0, 2.4, 12.2, 0.5, 5.6, 0x06b6d4, { emissive: 0x0ea5e9, emissiveIntensity: 0.35 });
      b.box(0, 0, -2.2, 12.2, 0.85, 5.6, 0xf8fafc); // white sand cove
      // Giant rounded pale granite boulders
      b.box(-3.8, 0.85, -2.2, 4.2, 3.2, 3.8, 0xcbd5e1);
      b.box(3.8, 0.85, -2.6, 3.6, 2.8, 3.4, 0x94a3b8);
      // Cute Tuxedo Voxel African Penguins waddling on the beach!
      for (const p of [{ x: -0.8, z: -0.2 }, { x: 1.4, z: 0.4 }, { x: 0.4, z: -2.0 }]) {
        b.box(p.x, 0.85, p.z, 1.2, 2.0, 1.0, 0x0f172a); // black back
        b.box(p.x, 1.05, p.z + 0.45, 0.85, 1.5, 0.25, 0xffffff); // white tuxedo belly
        b.box(p.x, 2.85, p.z, 1.0, 0.9, 1.0, 0x0f172a);
        b.box(p.x, 3.0, p.z + 0.6, 0.4, 0.3, 0.45, 0xf97316); // orange beak!
      }
      return true;
    }

    case 'capepoint': {
      b.box(0, 0, 0, 12.4, 0.55, 11.8, 0x0369a1); // foaming twin-ocean swells
      // Dramatic rocky Cape Peninsula prow cliff
      b.box(0, 0.55, -0.6, 7.6, 2.6, 8.2, 0x475569);
      b.box(0, 3.15, -1.2, 5.4, 2.4, 6.2, 0x3f6212); // coastal fynbos
      // Historic white Cape Point cliff lighthouse
      b.box(0, 5.55, -1.6, 2.2, 3.6, 2.2, 0xffffff);
      b.box(0, 9.15, -1.6, 1.3, 1.1, 1.3, 0xfef08a, { emissive: 0xfbbf24, emissiveIntensity: 1.25 });
      b.box(0, 10.25, -1.6, 1.6, 0.65, 1.6, 0xdc2626);
      return true;
    }

    case 'drakensberg': {
      b.box(0, 0, 0, 12.2, 0.85, 11.0, 0x15803d);
      // Colossal 5 km sheer dark-basalt Amphitheatre wall
      b.box(0, 0.85, -2.4, 11.6, 7.6, 4.2, 0x475569);
      b.box(0, 8.45, -2.4, 11.6, 0.75, 4.2, 0x3f6212);
      // Silver 948 m Tugela Falls ribbon leaping down the cliff!
      b.box(0, 0.85, -0.15, 1.4, 7.7, 0.4, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.6 });
      b.box(0, 0.85, 1.0, 3.2, 0.6, 2.2, 0xe0f2fe);
      return true;
    }

    case 'blydecanyon': {
      b.box(0, 0, 2.0, 12.2, 0.55, 7.2, 0x0d9488); // winding Blyde river
      b.box(0, 0, -2.2, 12.2, 2.4, 5.6, 0xb45309); // red-sandstone canyon ledge
      // Iconic Three Rondavels: three rounded stone peaks capped in bright emerald green!
      for (const rx of [-3.6, 0, 3.6]) {
        b.box(rx, 2.4, -2.0, 2.8, 3.4, 2.8, 0xc2410c);
        b.box(rx, 5.8, -2.0, 3.0, 1.4, 3.0, 0x16a34a); // green rondavel dome cap
        b.box(rx, 7.2, -2.0, 1.8, 0.9, 1.8, 0x22c55e);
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
