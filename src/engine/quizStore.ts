import { useSyncExternalStore } from 'react';

/**
 * Local-only quiz progress (high scores, streaks, achievements).
 * Everything goes through this module, so moving to a backend later means swapping
 * `load()` / `persist()` for API calls without touching any UI.
 */
export type QuizGameId = 'where' | 'silhouette' | 'flags';
export type QuizDifficulty = 'easy' | 'standard' | 'expert';

export interface GameStats {
  highScore: number;
  bestStreak: number;
  gamesPlayed: number;
  totalCorrect: number;
  totalAnswered: number;
}

export interface QuizState {
  games: Record<QuizGameId, GameStats>;
  /** achievementId -> unlock timestamp */
  achievements: Record<string, number>;
}

export interface GameResult {
  game: QuizGameId;
  score: number;
  correct: number;
  total: number;
  bestStreak: number;
}

export interface QuizAchievement {
  id: string;
  name: string;
  icon: string;
  description: string;
  check: (state: QuizState, result: GameResult) => boolean;
}

const emptyStats = (): GameStats => ({
  highScore: 0,
  bestStreak: 0,
  gamesPlayed: 0,
  totalCorrect: 0,
  totalAnswered: 0,
});

const sumCorrect = (s: QuizState) =>
  s.games.where.totalCorrect + s.games.silhouette.totalCorrect + s.games.flags.totalCorrect;
const maxStreak = (s: QuizState) =>
  Math.max(s.games.where.bestStreak, s.games.silhouette.bestStreak, s.games.flags.bestStreak);

export const QUIZ_ACHIEVEMENTS: QuizAchievement[] = [
  {
    id: 'first-expedition',
    name: 'First Expedition',
    icon: '🎮',
    description: 'Finish any quiz game.',
    check: (s) => s.games.where.gamesPlayed + s.games.silhouette.gamesPlayed + s.games.flags.gamesPlayed >= 1,
  },
  {
    id: 'on-a-roll',
    name: 'On a Roll',
    icon: '🔥',
    description: 'Reach a 5-answer streak.',
    check: (s) => maxStreak(s) >= 5,
  },
  {
    id: 'unstoppable',
    name: 'Unstoppable',
    icon: '⚡',
    description: 'Reach a 10-answer streak.',
    check: (s) => maxStreak(s) >= 10,
  },
  {
    id: 'cartographers-eye',
    name: "Cartographer's Eye",
    icon: '🧭',
    description: 'Get a perfect score in Where in the World?',
    check: (_s, r) => r.game === 'where' && r.correct === r.total && r.total > 0,
  },
  {
    id: 'flag-master',
    name: 'Flag Master',
    icon: '🚩',
    description: 'Get a perfect score in Flag & Capital Sprint.',
    check: (_s, r) => r.game === 'flags' && r.correct === r.total && r.total > 0,
  },
  {
    id: 'shadow-hunter',
    name: 'Shadow Hunter',
    icon: '🥷',
    description: 'Score 1,500+ in Silhouette Rush.',
    check: (s) => s.games.silhouette.highScore >= 1500,
  },
  {
    id: 'triple-threat',
    name: 'Triple Threat',
    icon: '🎯',
    description: 'Play all three games.',
    check: (s) => s.games.where.gamesPlayed > 0 && s.games.silhouette.gamesPlayed > 0 && s.games.flags.gamesPlayed > 0,
  },
  {
    id: 'quiz-centurion',
    name: 'Quiz Centurion',
    icon: '💯',
    description: 'Give 100 correct answers in total.',
    check: (s) => sumCorrect(s) >= 100,
  },
];

const STORAGE_KEY = 'voxel_globe_quiz_v1';

function load(): QuizState {
  const base: QuizState = {
    games: { where: emptyStats(), silhouette: emptyStats(), flags: emptyStats() },
    achievements: {},
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<QuizState>;
      for (const g of ['where', 'silhouette', 'flags'] as QuizGameId[]) {
        base.games[g] = { ...emptyStats(), ...(parsed.games?.[g] ?? {}) };
      }
      base.achievements = parsed.achievements ?? {};
    }
  } catch {
    // ignore
  }
  return base;
}

let state: QuizState = load();
const listeners = new Set<() => void>();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export interface RecordOutcome {
  newHighScore: boolean;
  newAchievements: QuizAchievement[];
}

export function recordGameResult(result: GameResult): RecordOutcome {
  const prev = state.games[result.game];
  const newHighScore = result.score > prev.highScore;
  const updated: GameStats = {
    highScore: Math.max(prev.highScore, result.score),
    bestStreak: Math.max(prev.bestStreak, result.bestStreak),
    gamesPlayed: prev.gamesPlayed + 1,
    totalCorrect: prev.totalCorrect + result.correct,
    totalAnswered: prev.totalAnswered + result.total,
  };
  const next: QuizState = {
    games: { ...state.games, [result.game]: updated },
    achievements: { ...state.achievements },
  };
  const newAchievements: QuizAchievement[] = [];
  for (const a of QUIZ_ACHIEVEMENTS) {
    if (!next.achievements[a.id] && a.check(next, result)) {
      next.achievements[a.id] = Date.now();
      newAchievements.push(a);
    }
  }
  state = next;
  persist();
  listeners.forEach((l) => l());
  return { newHighScore, newAchievements };
}

export function getQuizState(): QuizState {
  return state;
}

export function hydrateQuizState(serverState: QuizState): void {
  if (!serverState || typeof serverState !== 'object') return;
  const mergeOne = (local: GameStats, remote?: Partial<GameStats>): GameStats => ({
    highScore: Math.max(local.highScore, remote?.highScore ?? 0),
    bestStreak: Math.max(local.bestStreak, remote?.bestStreak ?? 0),
    gamesPlayed: Math.max(local.gamesPlayed, remote?.gamesPlayed ?? 0),
    totalCorrect: Math.max(local.totalCorrect, remote?.totalCorrect ?? 0),
    totalAnswered: Math.max(local.totalAnswered, remote?.totalAnswered ?? 0),
  });
  const mergedAchievements: Record<string, number> = { ...state.achievements };
  for (const [k, v] of Object.entries(serverState.achievements ?? {})) {
    if (typeof v === 'number' && v > 0) {
      mergedAchievements[k] = mergedAchievements[k] ? Math.min(mergedAchievements[k], v) : v;
    }
  }
  state = {
    games: {
      where: mergeOne(state.games.where, serverState.games?.where),
      silhouette: mergeOne(state.games.silhouette, serverState.games?.silhouette),
      flags: mergeOne(state.games.flags, serverState.games?.flags),
    },
    achievements: mergedAchievements,
  };
  persist();
  listeners.forEach((l) => l());
}

export function subscribeQuizState(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function useQuizState(): QuizState {
  return useSyncExternalStore(subscribeQuizState, () => state);
}
