import { MONUMENTS } from './monuments';
import { QUESTS } from './questsAndCommunity';
import { getWorldGeographyData } from './worldGeography';
import type { MonumentData, QuestDefinition } from '../types/globe';

export const XP_PER_BADGE = 150;
export const DAILY_BADGE_LIMIT = 10;

/* ------------------------------------------------------------------ */
/* Continents                                                          */
/* ------------------------------------------------------------------ */
export type ContinentId = 'europe' | 'asia' | 'africa' | 'americas' | 'oceania' | 'polar';

export const CONTINENTS: { id: ContinentId; label: string; emoji: string; color: string }[] = [
  { id: 'europe', label: 'Europe', emoji: '🏰', color: '#a78bfa' },
  { id: 'asia', label: 'Asia', emoji: '🏯', color: '#f472b6' },
  { id: 'africa', label: 'Africa', emoji: '🦁', color: '#f59e0b' },
  { id: 'americas', label: 'Americas', emoji: '🌎', color: '#4ade80' },
  { id: 'oceania', label: 'Oceania', emoji: '🏝️', color: '#22d3ee' },
  { id: 'polar', label: 'Polar', emoji: '🐧', color: '#bae6fd' },
];

export const CONTINENT_BY_ID = Object.fromEntries(CONTINENTS.map((c) => [c.id, c])) as Record<
  ContinentId,
  (typeof CONTINENTS)[number]
>;

function classifyRegion(region: string, lon: number): ContinentId {
  const r = region.toLowerCase();
  if (/antarctic/.test(r)) return 'polar';
  if (/oceania|polynes|micrones|melanes|pacific/.test(r)) return 'oceania';
  if (/europe|mediterranean/.test(r)) return 'europe';
  if (/africa|indian ocean/.test(r)) return 'africa';
  if (/america|caribbean/.test(r)) return 'americas';
  if (/asia|middle east|levant|caucasus|persian|arabian/.test(r)) return 'asia';
  // Ocean-only regions ("North Atlantic", "South Atlantic"...): decide by longitude
  return lon < -30 ? 'americas' : 'africa';
}

let continentCache: Map<string, ContinentId> | null = null;

function buildContinentMap(): Map<string, ContinentId> {
  const geo = getWorldGeographyData();
  const map = new Map<string, ContinentId>();
  for (const m of MONUMENTS) {
    const region = geo.countries.get(m.countryId)?.meta.region ?? '';
    map.set(m.id, m.lat < -60 ? 'polar' : classifyRegion(region, m.lon));
  }
  return map;
}

export function getMonumentContinent(m: Pick<MonumentData, 'id'>): ContinentId {
  if (!continentCache) continentCache = buildContinentMap();
  return continentCache.get(m.id) ?? 'europe';
}

export interface ContinentProgress {
  id: ContinentId;
  label: string;
  emoji: string;
  color: string;
  collected: number;
  total: number;
  pct: number;
}

let continentTotals: Record<ContinentId, number> | null = null;

export function getContinentProgress(unlockedIds: Set<string>): ContinentProgress[] {
  if (!continentTotals) {
    continentTotals = { europe: 0, asia: 0, africa: 0, americas: 0, oceania: 0, polar: 0 };
    for (const m of MONUMENTS) continentTotals[getMonumentContinent(m)]++;
  }
  const collected: Record<ContinentId, number> = { europe: 0, asia: 0, africa: 0, americas: 0, oceania: 0, polar: 0 };
  for (const m of MONUMENTS) {
    if (unlockedIds.has(m.id)) collected[getMonumentContinent(m)]++;
  }
  return CONTINENTS.map((c) => {
    const total = continentTotals![c.id];
    return {
      ...c,
      collected: collected[c.id],
      total,
      pct: total > 0 ? Math.round((collected[c.id] / total) * 100) : 0,
    };
  });
}

/* ------------------------------------------------------------------ */
/* Quests                                                              */
/* ------------------------------------------------------------------ */
export type QuestStatus = 'not-started' | 'in-progress' | 'completed';

export interface QuestState {
  quest: QuestDefinition;
  collected: number;
  total: number;
  pct: number;
  status: QuestStatus;
  /** Continents touched by this quest, most targets first */
  continents: ContinentId[];
}

let questContinentCache: Map<string, ContinentId[]> | null = null;

function getQuestContinents(q: QuestDefinition): ContinentId[] {
  if (!questContinentCache) questContinentCache = new Map();
  const hit = questContinentCache.get(q.id);
  if (hit) return hit;
  const counts = new Map<ContinentId, number>();
  for (const id of q.targetMonumentIds) {
    const m = MONUMENTS_INDEX.get(id);
    if (!m) continue;
    const c = getMonumentContinent(m);
    counts.set(c, (counts.get(c) ?? 0) + 1);
  }
  const list = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([c]) => c);
  questContinentCache.set(q.id, list);
  return list;
}

const MONUMENTS_INDEX = new Map(MONUMENTS.map((m) => [m.id, m]));

export function getQuestStates(unlockedIds: Set<string>): QuestState[] {
  return QUESTS.map((quest) => {
    const total = quest.targetMonumentIds.length;
    const collected = quest.targetMonumentIds.reduce((n, id) => n + (unlockedIds.has(id) ? 1 : 0), 0);
    const status: QuestStatus =
      collected === 0 ? 'not-started' : collected >= total ? 'completed' : 'in-progress';
    return {
      quest,
      collected,
      total,
      pct: total > 0 ? Math.round((collected / total) * 100) : 0,
      status,
      continents: getQuestContinents(quest),
    };
  });
}

/* ------------------------------------------------------------------ */
/* XP                                                                  */
/* ------------------------------------------------------------------ */
export interface XpBreakdown {
  badges: number;
  quests: number;
  community: number;
  total: number;
  completedQuests: number;
}

export function computeXp(unlockedIds: Set<string>, communityXp = 0): XpBreakdown {
  const badges = unlockedIds.size * XP_PER_BADGE;
  let quests = 0;
  let completedQuests = 0;
  for (const q of QUESTS) {
    if (q.targetMonumentIds.length > 0 && q.targetMonumentIds.every((id) => unlockedIds.has(id))) {
      quests += q.xp;
      completedQuests++;
    }
  }
  return { badges, quests, community: communityXp, total: badges + quests + communityXp, completedQuests };
}

/** XP you'd have after collecting every monument and completing every quest (excl. community). */
export const MAX_BASE_XP = MONUMENTS.length * XP_PER_BADGE + QUESTS.reduce((n, q) => n + q.xp, 0);

/* ------------------------------------------------------------------ */
/* Rank ladder (scales automatically with the number of monuments)     */
/* ------------------------------------------------------------------ */
export interface RankTier {
  index: number;
  name: string;
  icon: string;
  color: string;
  minXp: number;
}

// Each tier unlocks at this fraction of MAX_BASE_XP. Tier 10 is reachable well before 100%,
// and community XP keeps flowing afterwards.
const RANK_DEFS: { name: string; icon: string; color: string; fraction: number }[] = [
  { name: 'Rookie Explorer', icon: '🧭', color: '#94a3b8', fraction: 0 },
  { name: 'Voxel Voyager', icon: '⛵', color: '#7dd3fc', fraction: 0.004 },
  { name: 'Trail Scout', icon: '🥾', color: '#4ade80', fraction: 0.015 },
  { name: 'Globe Trekker', icon: '🎒', color: '#34d399', fraction: 0.04 },
  { name: 'Cartographer', icon: '🗺️', color: '#22d3ee', fraction: 0.09 },
  { name: 'Global Architect', icon: '🏛️', color: '#a78bfa', fraction: 0.17 },
  { name: 'World Pathfinder', icon: '🧗', color: '#f472b6', fraction: 0.3 },
  { name: 'Master Cartographer', icon: '📜', color: '#fb923c', fraction: 0.48 },
  { name: 'Planet Sovereign', icon: '👑', color: '#fbbf24', fraction: 0.7 },
  { name: 'Earth Grandmaster', icon: '🌍', color: '#facc15', fraction: 0.92 },
];

let ladderCache: RankTier[] | null = null;

export function getRankLadder(): RankTier[] {
  if (ladderCache) return ladderCache;
  const tiers: RankTier[] = [];
  RANK_DEFS.forEach((def, i) => {
    let minXp = i === 0 ? 0 : Math.round((MAX_BASE_XP * def.fraction) / 50) * 50;
    // keep early tiers reachable and strictly increasing for tiny catalogs
    if (i > 0) minXp = Math.max(minXp, tiers[i - 1].minXp + 300);
    tiers.push({ index: i, name: def.name, icon: def.icon, color: def.color, minXp });
  });
  ladderCache = tiers;
  return tiers;
}

export interface RankProgress {
  tier: RankTier;
  next: RankTier | null;
  xpIntoTier: number;
  xpSpan: number;
  pct: number;
}

export function getRankProgress(totalXp: number): RankProgress {
  const ladder = getRankLadder();
  let tier = ladder[0];
  for (const t of ladder) if (totalXp >= t.minXp) tier = t;
  const next = ladder[tier.index + 1] ?? null;
  const xpIntoTier = totalXp - tier.minXp;
  const xpSpan = next ? next.minXp - tier.minXp : 0;
  return {
    tier,
    next,
    xpIntoTier,
    xpSpan,
    pct: next ? Math.min(100, Math.round((xpIntoTier / xpSpan) * 100)) : 100,
  };
}
