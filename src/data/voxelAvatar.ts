export type AvatarBgId =
  | 'space'
  | 'aurora'
  | 'sunset'
  | 'emerald'
  | 'violet'
  | 'gold'
  | 'arctic'
  | 'volcanic'
  | 'midnight'
  | 'sky';

export type AvatarSkinId = 'porcelain' | 'peach' | 'warm' | 'tan' | 'chestnut' | 'espresso';

export type AvatarHairStyleId =
  | 'spiky'
  | 'bob'
  | 'curly'
  | 'explorerHat'
  | 'astronaut'
  | 'crown'
  | 'beanie'
  | 'cap'
  | 'long'
  | 'headband';

export type AvatarEyeStyleId =
  | 'classic'
  | 'happy'
  | 'shades'
  | 'starry'
  | 'wink'
  | 'glasses'
  | 'visor';

export type AvatarMouthStyleId = 'smile' | 'grin' | 'smirk' | 'surprised' | 'mustache' | 'beard';

export type AvatarOutfitId =
  | 'jacket'
  | 'spacesuit'
  | 'hoodie'
  | 'vest'
  | 'parka'
  | 'scarf'
  | 'jersey'
  | 'cape';

export type AvatarAccessoryId =
  | 'none'
  | 'compass'
  | 'globe'
  | 'camera'
  | 'headphones'
  | 'halo'
  | 'sparkles';

export interface VoxelAvatarConfig {
  mode: 'voxel' | 'photo';
  bg: AvatarBgId;
  skin: AvatarSkinId;
  hairStyle: AvatarHairStyleId;
  hairColor: string;
  eyes: AvatarEyeStyleId;
  mouth: AvatarMouthStyleId;
  outfit: AvatarOutfitId;
  outfitColor: string;
  accessory: AvatarAccessoryId;
}

export const AVATAR_BGS: { id: AvatarBgId; label: string; from: string; to: string; accent: string }[] = [
  { id: 'space', label: 'Deep Space', from: '#0b132b', to: '#1c2541', accent: '#38bdf8' },
  { id: 'aurora', label: 'Aurora', from: '#042f2e', to: '#0e7490', accent: '#2dd4bf' },
  { id: 'sunset', label: 'Sunset', from: '#4c1d95', to: '#ea580c', accent: '#fb923c' },
  { id: 'emerald', label: 'Biome', from: '#064e3b', to: '#15803d', accent: '#4ade80' },
  { id: 'violet', label: 'Nebula', from: '#2e1065', to: '#7e22ce', accent: '#c084fc' },
  { id: 'gold', label: 'Desert Sun', from: '#78350f', to: '#d97706', accent: '#fde047' },
  { id: 'arctic', label: 'Arctic', from: '#0c4a6e', to: '#38bdf8', accent: '#e0f2fe' },
  { id: 'volcanic', label: 'Volcanic', from: '#450a0a', to: '#dc2626', accent: '#fca5a5' },
  { id: 'midnight', label: 'Grid', from: '#0f172a', to: '#334155', accent: '#94a3b8' },
  { id: 'sky', label: 'Horizon', from: '#1d4ed8', to: '#06b6d4', accent: '#bae6fd' },
];

export const AVATAR_SKINS: { id: AvatarSkinId; label: string; base: string; shade: string }[] = [
  { id: 'porcelain', label: 'Porcelain', base: '#fde4cf', shade: '#ecc4a5' },
  { id: 'peach', label: 'Peach', base: '#f6c8a8', shade: '#dfaa84' },
  { id: 'warm', label: 'Warm', base: '#e2a97e', shade: '#c88c60' },
  { id: 'tan', label: 'Golden Tan', base: '#c58456', shade: '#a5673d' },
  { id: 'chestnut', label: 'Chestnut', base: '#8d5534', shade: '#6f4024' },
  { id: 'espresso', label: 'Espresso', base: '#5c3824', shade: '#432717' },
];

export const AVATAR_HAIR_STYLES: { id: AvatarHairStyleId; label: string }[] = [
  { id: 'spiky', label: 'Spiky' },
  { id: 'bob', label: 'Voxel Bob' },
  { id: 'curly', label: 'Curly' },
  { id: 'long', label: 'Flowing' },
  { id: 'explorerHat', label: 'Safari Hat' },
  { id: 'astronaut', label: 'Astro Helmet' },
  { id: 'beanie', label: 'Beanie' },
  { id: 'cap', label: 'Cap' },
  { id: 'crown', label: 'Crown' },
  { id: 'headband', label: 'Headband' },
];

export const AVATAR_HAIR_COLORS: { color: string; label: string }[] = [
  { color: '#1e293b', label: 'Jet' },
  { color: '#5c3a21', label: 'Chestnut' },
  { color: '#b45309', label: 'Auburn' },
  { color: '#eab308', label: 'Blonde' },
  { color: '#e2e8f0', label: 'Silver' },
  { color: '#38bdf8', label: 'Cyan' },
  { color: '#ec4899', label: 'Rose' },
  { color: '#8b5cf6', label: 'Violet' },
];

export const AVATAR_EYE_STYLES: { id: AvatarEyeStyleId; label: string }[] = [
  { id: 'classic', label: 'Classic' },
  { id: 'happy', label: 'Happy' },
  { id: 'shades', label: 'Shades' },
  { id: 'glasses', label: 'Glasses' },
  { id: 'starry', label: 'Starry' },
  { id: 'wink', label: 'Wink' },
  { id: 'visor', label: 'Cyber Visor' },
];

export const AVATAR_MOUTH_STYLES: { id: AvatarMouthStyleId; label: string }[] = [
  { id: 'smile', label: 'Smile' },
  { id: 'grin', label: 'Big Grin' },
  { id: 'smirk', label: 'Smirk' },
  { id: 'surprised', label: 'Whoa' },
  { id: 'mustache', label: 'Mustache' },
  { id: 'beard', label: 'Beard' },
];

export const AVATAR_OUTFITS: { id: AvatarOutfitId; label: string }[] = [
  { id: 'jacket', label: 'Explorer Jacket' },
  { id: 'hoodie', label: 'Hoodie' },
  { id: 'spacesuit', label: 'Space Suit' },
  { id: 'vest', label: 'Field Vest' },
  { id: 'scarf', label: 'Scarf Coat' },
  { id: 'parka', label: 'Arctic Parka' },
  { id: 'jersey', label: 'Jersey' },
  { id: 'cape', label: 'Royal Cape' },
];

export const AVATAR_OUTFIT_COLORS: { color: string; label: string }[] = [
  { color: '#0284c7', label: 'Ocean' },
  { color: '#10b981', label: 'Emerald' },
  { color: '#f97316', label: 'Tangerine' },
  { color: '#6366f1', label: 'Indigo' },
  { color: '#e11d48', label: 'Crimson' },
  { color: '#f59e0b', label: 'Amber' },
  { color: '#334155', label: 'Slate' },
  { color: '#ec4899', label: 'Magenta' },
];

export const AVATAR_ACCESSORIES: { id: AvatarAccessoryId; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'compass', label: 'Compass' },
  { id: 'globe', label: 'Mini Globe' },
  { id: 'camera', label: 'Camera' },
  { id: 'headphones', label: 'Headphones' },
  { id: 'halo', label: 'Halo' },
  { id: 'sparkles', label: 'Sparkles' },
];

function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** Generates a deterministic voxel avatar from a username/handle so every explorer has a unique look. */
export function deterministicAvatarFromSeed(seed: string): VoxelAvatarConfig {
  const s = seed.trim().replace(/^@/, '').toLowerCase() || 'explorer';
  const pick = <T,>(arr: readonly T[], salt: number): T =>
    arr[hashSeed(`${s}:${salt}`) % arr.length];

  return {
    mode: 'voxel',
    bg: pick(AVATAR_BGS, 1).id,
    skin: pick(AVATAR_SKINS, 2).id,
    hairStyle: pick(AVATAR_HAIR_STYLES, 3).id,
    hairColor: pick(AVATAR_HAIR_COLORS, 4).color,
    eyes: pick(AVATAR_EYE_STYLES, 5).id,
    mouth: pick(AVATAR_MOUTH_STYLES, 6).id,
    outfit: pick(AVATAR_OUTFITS, 7).id,
    outfitColor: pick(AVATAR_OUTFIT_COLORS, 8).color,
    accessory: pick(AVATAR_ACCESSORIES, 9).id,
  };
}

/** Rolls a fresh random mix-and-match Voxel Explorer avatar. */
export function randomVoxelAvatar(): VoxelAvatarConfig {
  const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];
  return {
    mode: 'voxel',
    bg: pick(AVATAR_BGS).id,
    skin: pick(AVATAR_SKINS).id,
    hairStyle: pick(AVATAR_HAIR_STYLES).id,
    hairColor: pick(AVATAR_HAIR_COLORS).color,
    eyes: pick(AVATAR_EYE_STYLES).id,
    mouth: pick(AVATAR_MOUTH_STYLES).id,
    outfit: pick(AVATAR_OUTFITS).id,
    outfitColor: pick(AVATAR_OUTFIT_COLORS).color,
    accessory: pick(AVATAR_ACCESSORIES).id,
  };
}

const VALID_BGS = new Set<string>(AVATAR_BGS.map((b) => b.id));
const VALID_SKINS = new Set<string>(AVATAR_SKINS.map((s) => s.id));
const VALID_HAIR = new Set<string>(AVATAR_HAIR_STYLES.map((h) => h.id));
const VALID_EYES = new Set<string>(AVATAR_EYE_STYLES.map((e) => e.id));
const VALID_MOUTHS = new Set<string>(AVATAR_MOUTH_STYLES.map((m) => m.id));
const VALID_OUTFITS = new Set<string>(AVATAR_OUTFITS.map((o) => o.id));
const VALID_ACC = new Set<string>(AVATAR_ACCESSORIES.map((a) => a.id));

export function normalizeAvatarConfig(
  raw: unknown,
  fallbackSeed = 'explorer'
): VoxelAvatarConfig {
  const base = deterministicAvatarFromSeed(fallbackSeed);
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;
  return {
    mode: obj.mode === 'photo' ? 'photo' : 'voxel',
    bg: typeof obj.bg === 'string' && VALID_BGS.has(obj.bg) ? (obj.bg as AvatarBgId) : base.bg,
    skin: typeof obj.skin === 'string' && VALID_SKINS.has(obj.skin) ? (obj.skin as AvatarSkinId) : base.skin,
    hairStyle:
      typeof obj.hairStyle === 'string' && VALID_HAIR.has(obj.hairStyle)
        ? (obj.hairStyle as AvatarHairStyleId)
        : base.hairStyle,
    hairColor:
      typeof obj.hairColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(obj.hairColor)
        ? obj.hairColor
        : base.hairColor,
    eyes:
      typeof obj.eyes === 'string' && VALID_EYES.has(obj.eyes)
        ? (obj.eyes as AvatarEyeStyleId)
        : base.eyes,
    mouth:
      typeof obj.mouth === 'string' && VALID_MOUTHS.has(obj.mouth)
        ? (obj.mouth as AvatarMouthStyleId)
        : base.mouth,
    outfit:
      typeof obj.outfit === 'string' && VALID_OUTFITS.has(obj.outfit)
        ? (obj.outfit as AvatarOutfitId)
        : base.outfit,
    outfitColor:
      typeof obj.outfitColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(obj.outfitColor)
        ? obj.outfitColor
        : base.outfitColor,
    accessory:
      typeof obj.accessory === 'string' && VALID_ACC.has(obj.accessory)
        ? (obj.accessory as AvatarAccessoryId)
        : base.accessory,
  };
}
