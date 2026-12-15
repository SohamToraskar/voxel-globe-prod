import { MONUMENTS } from './monuments';
import type { CountryGeometryRecord } from './worldGeography';
import type { CountryMeta, MonumentData } from '../types/globe';
import type { QuizDifficulty } from '../engine/quizStore';

export const ROUNDS_PER_GAME = 10;
export const SILHOUETTE_SECONDS = 60;
export const SILHOUETTE_WRONG_PENALTY_SECONDS = 2;

export const DIFFICULTY_OPTIONS: { id: QuizDifficulty; label: string; hint: string }[] = [
  { id: 'easy', label: 'Easy', hint: 'Large countries only' },
  { id: 'standard', label: 'Standard', hint: 'Medium & large countries' },
  { id: 'expert', label: 'Expert', hint: 'Every country, even tiny islands' },
];

const MIN_AREA_KM2: Record<QuizDifficulty, number> = {
  easy: 500_000,
  standard: 50_000,
  expert: 0,
};

/** "551,695 km²" / "1.2M km²" -> number (0 if unknown) */
export function parseArea(raw: string): number {
  const m = raw.replace(/,/g, '').match(/([\d.]+)\s*([MK]?)/i);
  if (!m) return 0;
  const n = parseFloat(m[1]);
  const mult = /m/i.test(m[2]) ? 1e6 : /k/i.test(m[2]) ? 1e3 : 1;
  return n * mult;
}

export function shuffle<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function getCountryPool(countries: CountryGeometryRecord[], difficulty: QuizDifficulty): CountryMeta[] {
  const min = MIN_AREA_KM2[difficulty];
  const pool = countries.map((c) => c.meta).filter((m) => parseArea(m.areaKm2) >= min);
  // never leave the pool too small to build a game
  return pool.length >= ROUNDS_PER_GAME ? pool : countries.map((c) => c.meta);
}

export type GlobeRound =
  | { kind: 'where'; monument: MonumentData; target: CountryMeta }
  | { kind: 'flag'; target: CountryMeta }
  | { kind: 'capital'; target: CountryMeta };

export function buildWhereRounds(
  countries: CountryGeometryRecord[],
  difficulty: QuizDifficulty,
  count = ROUNDS_PER_GAME
): GlobeRound[] {
  const pool = new Map(getCountryPool(countries, difficulty).map((c) => [c.id, c]));
  const used = new Set<string>();
  const rounds: GlobeRound[] = [];
  for (const m of shuffle(MONUMENTS)) {
    const target = pool.get(m.countryId);
    if (!target || used.has(target.id)) continue; // one monument per country
    used.add(target.id);
    rounds.push({ kind: 'where', monument: m, target });
    if (rounds.length >= count) break;
  }
  return rounds;
}

export function buildFlagRounds(
  countries: CountryGeometryRecord[],
  difficulty: QuizDifficulty,
  count = ROUNDS_PER_GAME
): GlobeRound[] {
  return shuffle(getCountryPool(countries, difficulty))
    .slice(0, count)
    .map((target, i) => ({ kind: i % 2 === 0 ? 'flag' : 'capital', target }) as GlobeRound);
}

export interface SilhouetteQuestion {
  monument: MonumentData;
  options: MonumentData[]; // shuffled, includes the answer
}

export function buildSilhouetteQuestion(excludeIds: Set<string>): SilhouetteQuestion {
  let candidates = MONUMENTS.filter((m) => !excludeIds.has(m.id));
  if (candidates.length === 0) candidates = MONUMENTS;
  const monument = candidates[Math.floor(Math.random() * candidates.length)];

  // Distractors: prefer the same category (harder), different model & name
  const sameCat = shuffle(
    MONUMENTS.filter((m) => m.id !== monument.id && m.category === monument.category && m.modelType !== monument.modelType)
  );
  const others = shuffle(MONUMENTS.filter((m) => m.id !== monument.id && m.modelType !== monument.modelType));
  const picks: MonumentData[] = [];
  const names = new Set([monument.name]);
  for (const m of [...sameCat.slice(0, 12), ...others]) {
    if (names.has(m.name)) continue;
    names.add(m.name);
    picks.push(m);
    if (picks.length >= 3) break;
  }
  return { monument, options: shuffle([monument, ...picks]) };
}

/** Points for a correct globe answer: base + speed bonus + streak bonus. */
export function scoreGlobeAnswer(opts: { elapsedMs: number; streakBefore: number; hintUsed?: boolean }): number {
  const base = opts.hintUsed ? 60 : 100;
  const speed = Math.max(0, 1 - opts.elapsedMs / 20000);
  const streakBonus = Math.min(opts.streakBefore + 1, 6) * 10 - 10; // 0,10,..,50
  return base + Math.round(50 * speed) + streakBonus;
}

export function scoreSilhouetteAnswer(streakBefore: number): number {
  return 100 + Math.min(streakBefore, 10) * 10;
}

export const QUIZ_GAMES: {
  id: import('../engine/quizStore').QuizGameId;
  title: string;
  icon: string;
  tagline: string;
  description: string;
  usesDifficulty: boolean;
  accent: string;
}[] = [
  {
    id: 'where',
    title: 'Where in the World?',
    icon: '🌍',
    tagline: `${ROUNDS_PER_GAME} rounds • click the globe`,
    description:
      'A mystery voxel landmark spins in front of you with no label. Find its country and click it on the globe. Faster answers and streaks score more.',
    usesDifficulty: true,
    accent: '#38bdf8',
  },
  {
    id: 'silhouette',
    title: 'Silhouette Rush',
    icon: '🥷',
    tagline: `${SILHOUETTE_SECONDS} seconds • multiple choice`,
    description: `Name as many landmarks as you can from their dark voxel silhouettes before the clock runs out. Wrong answers cost ${SILHOUETTE_WRONG_PENALTY_SECONDS}s.`,
    usesDifficulty: false,
    accent: '#a78bfa',
  },
  {
    id: 'flags',
    title: 'Flag & Capital Sprint',
    icon: '🚩',
    tagline: `${ROUNDS_PER_GAME} rounds • click the globe`,
    description:
      'You get a flag or a capital city. Click the matching country on the globe as fast as you can.',
    usesDifficulty: true,
    accent: '#fbbf24',
  },
];
