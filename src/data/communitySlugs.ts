import { COUNTRIES_META } from './countriesMeta';
import type { CountryMeta, PostFlair } from '../types/globe';

export interface GeoCommunityMeta {
  countryId: string; // 'world' or ISO numeric id like '356'
  slug: string; // lowercase e.g. 'world', 'india', 'unitedstates'
  displayTag: string; // e.g. 'G/World', 'G/India', 'G/UnitedStates'
  name: string;
  flag: string;
  region: string;
  capital?: string;
  population?: string;
  description: string;
}

export const POST_FLAIRS: { id: PostFlair; emoji: string; color: string; bg: string }[] = [
  { id: 'Sighting', emoji: '📸', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.16)' },
  { id: 'Travel Tip', emoji: '🗺️', color: '#34d399', bg: 'rgba(52, 211, 153, 0.16)' },
  { id: 'Lore & History', emoji: '🏛️', color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.16)' },
  { id: 'Question', emoji: '❓', color: '#c084fc', bg: 'rgba(192, 132, 252, 0.16)' },
  { id: 'Milestone', emoji: '🏆', color: '#f97316', bg: 'rgba(249, 115, 22, 0.16)' },
  { id: 'Itinerary', emoji: '🧭', color: '#f472b6', bg: 'rgba(244, 114, 182, 0.16)' },
  { id: 'General', emoji: '💬', color: '#cbd5e1', bg: 'rgba(148, 163, 184, 0.18)' },
];

export const FLAIR_MAP: Record<string, { emoji: string; color: string; bg: string }> = Object.fromEntries(
  POST_FLAIRS.map((f) => [f.id, f])
);

export const WORLD_COMMUNITY: GeoCommunityMeta = {
  countryId: 'world',
  slug: 'world',
  displayTag: 'G/World',
  name: 'World Frontpage',
  flag: '🌍',
  region: 'All 235 Countries & Territories',
  description:
    'The global frontpage of Voxel Globe — top sightings, travel tips, landmark lore, quests, and threads from every G/ country community on Earth.',
};

/** Converts "United States" -> "UnitedStates", "Côte d’Ivoire" -> "CoteDIvoire". */
export function countryNameToTag(name: string): string {
  const cleaned = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’`]/g, '')
    .replace(/[^a-zA-Z0-9\s]+/g, ' ')
    .trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  const camel = words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('');
  return camel || 'World';
}

export function countryToCommunity(c: CountryMeta): GeoCommunityMeta {
  const tag = countryNameToTag(c.name);
  return {
    countryId: c.id,
    slug: tag.toLowerCase(),
    displayTag: `G/${tag}`,
    name: c.name,
    flag: c.flag,
    region: c.region,
    capital: c.capital,
    population: c.population,
    description: `Explore ${c.name} (${c.region}) — share 3D voxel landmark sightings, local tips, hidden gems, and stories with fellow explorers.`,
  };
}

let cachedAll: GeoCommunityMeta[] | null = null;
let cachedById: Record<string, GeoCommunityMeta> | null = null;

export function getAllGeoCommunities(): GeoCommunityMeta[] {
  if (!cachedAll) {
    cachedAll = Object.values(COUNTRIES_META)
      .map(countryToCommunity)
      .sort((a, b) => a.name.localeCompare(b.name));
  }
  return cachedAll;
}

export function getGeoCommunityById(countryId: string | null | undefined): GeoCommunityMeta {
  if (!countryId || countryId === 'world') return WORLD_COMMUNITY;
  if (!cachedById) {
    cachedById = { world: WORLD_COMMUNITY };
    for (const c of getAllGeoCommunities()) {
      cachedById[c.countryId] = c;
    }
  }
  return cachedById[countryId] ?? WORLD_COMMUNITY;
}

/** Resolves either an ISO countryId ("356"), a slug ("india"), or "world". */
export function getGeoCommunityBySlugOrId(raw: string | null | undefined): GeoCommunityMeta {
  if (!raw) return WORLD_COMMUNITY;
  const cleaned = raw.trim().toLowerCase().replace(/^g\//, '');
  if (!cleaned || cleaned === 'world') return WORLD_COMMUNITY;
  const byId = getGeoCommunityById(cleaned);
  if (byId.countryId !== 'world') return byId;
  const match = getAllGeoCommunities().find((c) => c.slug === cleaned);
  return match ?? WORLD_COMMUNITY;
}

/** Builds a clean path for any G/<Country> hub or specific post thread (e.g. /g/india or /g/india/post/<id>). */
export function buildCommunityPath(countryId: string, postId?: string | null): string {
  const geo = getGeoCommunityById(countryId);
  const slug = encodeURIComponent(geo.slug);
  if (postId) {
    return `/g/${slug}/post/${encodeURIComponent(postId)}`;
  }
  return `/g/${slug}`;
}

/** Builds a clean path for any Explorer Profile (e.g. /u/mayavoxels). */
export function buildProfilePath(username: string): string {
  const clean = username.trim().replace(/^@/, '');
  return `/u/${encodeURIComponent(clean)}`;
}

export type ParsedAppRoute =
  | { kind: 'community'; countryId: string; postId: string | null }
  | { kind: 'profile'; username: string }
  | { kind: 'dashboard' }
  | { kind: 'globe' };

/** Parses both clean paths (/g/india, /g/india/post/<id>, /u/<user>) and legacy query params (?g=, ?post=, ?u=). */
export function parseAppRoute(pathname: string, search: string): ParsedAppRoute {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';

  // 0. Stealth admin dashboard route (supports both /dashboard and /dashaboard)
  if (/^\/(?:dashboard|dashaboard)$/i.test(cleanPath)) {
    return { kind: 'dashboard' };
  }

  // 1. Clean Reddit-style G/ paths: /g/:slug or /g/:slug/post/:postId
  const geoPostMatch = cleanPath.match(/^\/g\/([^/]+)\/post\/([^/]+)$/i);
  if (geoPostMatch) {
    const geo = getGeoCommunityBySlugOrId(decodeURIComponent(geoPostMatch[1]));
    return {
      kind: 'community',
      countryId: geo.countryId,
      postId: decodeURIComponent(geoPostMatch[2]),
    };
  }

  const geoMatch = cleanPath.match(/^\/g\/([^/]+)$/i);
  if (geoMatch) {
    const geo = getGeoCommunityBySlugOrId(decodeURIComponent(geoMatch[1]));
    return { kind: 'community', countryId: geo.countryId, postId: null };
  }

  // 2. Clean profile path: /u/:username
  const userMatch = cleanPath.match(/^\/u\/([^/]+)$/i);
  if (userMatch) {
    const username = decodeURIComponent(userMatch[1]).replace(/^@/, '').trim();
    if (username) return { kind: 'profile', username };
  }

  // 3. Backward-compatible query params: ?g=india&post=<id> or ?u=<username>
  const params = new URLSearchParams(search || '');
  const qGeo = params.get('g');
  const qPost = params.get('post');
  const qUser = params.get('u');
  if (qGeo || qPost) {
    const geo = getGeoCommunityBySlugOrId(qGeo);
    return { kind: 'community', countryId: geo.countryId, postId: qPost };
  }
  if (qUser) {
    const username = qUser.replace(/^@/, '').trim();
    if (username) return { kind: 'profile', username };
  }

  return { kind: 'globe' };
}

/** Builds a real shareable deep-link URL for any G/<Country> hub or specific post thread. */
export function buildCommunityShareUrl(countryId: string, postId?: string): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://voxelglobe.tech';
  return `${origin}${buildCommunityPath(countryId, postId)}`;
}

export const EDIT_WINDOW_MS = 15 * 60 * 1000;

/** Returns remaining editable minutes (> 0) if within the 15-minute window, or 0 when expired. */
export function getEditMinutesRemaining(createdAt?: string, nowMs = Date.now()): number {
  if (!createdAt) return 0;
  const createdMs = Date.parse(createdAt);
  if (!Number.isFinite(createdMs)) return 0;
  const remainingMs = EDIT_WINDOW_MS - (nowMs - createdMs);
  if (remainingMs <= 0) return 0;
  return Math.max(1, Math.ceil(remainingMs / 60_000));
}
