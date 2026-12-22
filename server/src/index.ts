import 'dotenv/config';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import express, { type Request, type Response } from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import {
  EMPTY_QUIZ_STATE,
  initDatabase,
  pool,
  type QuizGameStats,
  type QuizStatePayload,
} from './db.js';
import {
  attachUser,
  clearSessionCookie,
  createSession,
  hashPassword,
  isVerifiedAdminIdentity,
  makeInitials,
  requireAuth,
  setSessionCookie,
  verifyPassword,
} from './auth.js';
import { createAdminRouter } from './adminRoutes.js';
import { getPublicAppUrl, sendPasswordResetEmail, sendWelcomeEmail } from './email.js';
import {
  ALLOWED_REPORT_REASONS,
  AUTO_REMOVE_DOWNVOTE_THRESHOLD,
  AUTO_REMOVE_REPORT_THRESHOLD,
  checkContentModeration,
  MAX_STRIKES_PER_DAY,
  STRIKE_WINDOW_MS,
} from './moderation.js';

const PORT = Number(process.env.PORT ?? 3001);
const XP_PER_BADGE = 150;
const DAILY_BADGE_LIMIT = 10;
const MAX_POSTS_PER_DAY = 3;

const CLIENT_SYNCABLE_XP_SOURCES = new Set([
  'quiz_where',
  'quiz_silhouette',
  'quiz_flags',
  'quiz_achievement',
]);

function getTodayUtcDay(): string {
  return new Date().toISOString().slice(0, 10);
}

function getNextUtcMidnightIso(): string {
  const next = new Date();
  next.setUTCHours(24, 0, 0, 0);
  return next.toISOString();
}

function buildDailyBadgeQuota(
  storedDay: string | null | undefined,
  storedCount: number | null | undefined,
  storedIds?: unknown
) {
  const today = getTodayUtcDay();
  const isToday = storedDay === today;
  const used = isToday ? Math.max(0, Math.min(DAILY_BADGE_LIMIT, Number(storedCount ?? 0))) : 0;
  const todayIds =
    isToday && Array.isArray(storedIds)
      ? storedIds.filter((x): x is string => typeof x === 'string')
      : [];
  return {
    day: today,
    used,
    limit: DAILY_BADGE_LIMIT,
    remaining: Math.max(0, DAILY_BADGE_LIMIT - used),
    todayIds,
    resetsAt: getNextUtcMidnightIso(),
  };
}

function buildDailyPostQuota(storedDay: string | null | undefined, storedCount: number | null | undefined) {
  const today = getTodayUtcDay();
  const used = storedDay === today ? Math.max(0, Math.min(MAX_POSTS_PER_DAY, Number(storedCount ?? 0))) : 0;
  return {
    day: today,
    used,
    limit: MAX_POSTS_PER_DAY,
    remaining: Math.max(0, MAX_POSTS_PER_DAY - used),
    resetsAt: getNextUtcMidnightIso(),
  };
}
const API_VERSION = (() => {
  try {
    const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf-8')) as {
      version?: string;
    };
    return pkg.version ?? '1.0.0';
  } catch {
    return '1.0.0';
  }
})();

const ALLOWED_XP_SOURCES: Record<string, { maxXp: number; dailyCap?: number }> = {
  forum_post: { maxXp: 25, dailyCap: 75 },
  forum_first_country_post: { maxXp: 40, dailyCap: 200 },
  forum_comment: { maxXp: 8, dailyCap: 80 },
  upvote_received: { maxXp: 5, dailyCap: 150 },
  forum_helpful_voter: { maxXp: 2, dailyCap: 20 },
  forum_join_community: { maxXp: 10, dailyCap: 50 },
  landmark_review: { maxXp: 20, dailyCap: 100 },
  accepted_answer: { maxXp: 60, dailyCap: 240 },
  daily_visit: { maxXp: 10, dailyCap: 10 },
  quiz_where: { maxXp: 150, dailyCap: 450 },
  quiz_silhouette: { maxXp: 150, dailyCap: 450 },
  quiz_flags: { maxXp: 150, dailyCap: 450 },
  quiz_achievement: { maxXp: 100 },
};

const AMBASSADOR_PROFILES: Record<
  string,
  {
    displayName: string;
    homeFlag: string;
    bio: string;
    avatarColor: string;
    unlockedCount: number;
    baseXp: number;
    joinedCommunities: string[];
  }
> = {
  mayavoxels: {
    displayName: 'Maya Lin',
    homeFlag: '🇸🇬',
    bio: 'Architectural photographer & night-lighting hunter exploring every temple, dome, and skyline in 3D voxels.',
    avatarColor: '#38bdf8',
    unlockedCount: 68,
    baseXp: 12450,
    joinedCommunities: ['356', '392', '702', '250'],
  },
  lucas_carto: {
    displayName: 'Lucas Moreau',
    homeFlag: '🇫🇷',
    bio: 'Speed-running continental quests and mapping the fastest neighbor-carousel routes across Europe & the Mediterranean.',
    avatarColor: '#f59e0b',
    unlockedCount: 54,
    baseXp: 9840,
    joinedCommunities: ['250', '380', '300', '724'],
  },
  kenji3d: {
    displayName: 'Kenji Sato',
    homeFlag: '🇯🇵',
    bio: 'Voxel builder & audio-guide completionist. Always zooming in on Kyoto shrines, castles, and twilight terminators.',
    avatarColor: '#f43f5e',
    unlockedCount: 61,
    baseXp: 11220,
    joinedCommunities: ['392', '356', '410', '158'],
  },
  elenaworld: {
    displayName: 'Elena Vance',
    homeFlag: '🇵🇪',
    bio: 'Mountain peaks, ancient citadels, and Andean ridges. Collecting every UNESCO wonder one voxel block at a time.',
    avatarColor: '#a855f7',
    unlockedCount: 49,
    baseXp: 8910,
    joinedCommunities: ['604', '076', '152', '032'],
  },
};

const AVATAR_BG_IDS = ['space', 'aurora', 'sunset', 'emerald', 'violet', 'gold', 'arctic', 'volcanic', 'midnight', 'sky'] as const;
const AVATAR_SKIN_IDS = ['porcelain', 'peach', 'warm', 'tan', 'chestnut', 'espresso'] as const;
const AVATAR_HAIR_IDS = ['spiky', 'bob', 'curly', 'explorerHat', 'astronaut', 'crown', 'beanie', 'cap', 'long', 'headband'] as const;
const AVATAR_EYE_IDS = ['classic', 'happy', 'shades', 'starry', 'wink', 'glasses', 'visor'] as const;
const AVATAR_MOUTH_IDS = ['smile', 'grin', 'smirk', 'surprised', 'mustache', 'beard'] as const;
const AVATAR_OUTFIT_IDS = ['jacket', 'spacesuit', 'hoodie', 'vest', 'parka', 'scarf', 'jersey', 'cape'] as const;
const AVATAR_ACCESSORY_IDS = ['none', 'compass', 'globe', 'camera', 'headphones', 'halo', 'sparkles'] as const;
const AVATAR_HAIR_COLORS = ['#1e293b', '#5c3a21', '#b45309', '#eab308', '#e2e8f0', '#38bdf8', '#ec4899', '#8b5cf6'] as const;
const AVATAR_OUTFIT_COLORS = ['#0284c7', '#10b981', '#f97316', '#6366f1', '#e11d48', '#f59e0b', '#334155', '#ec4899'] as const;

interface ServerAvatarConfig {
  mode: 'voxel' | 'photo';
  bg: string;
  skin: string;
  hairStyle: string;
  hairColor: string;
  eyes: string;
  mouth: string;
  outfit: string;
  outfitColor: string;
  accessory: string;
}

function generateRandomAvatarConfig(): ServerAvatarConfig {
  const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];
  return {
    mode: 'voxel',
    bg: pick(AVATAR_BG_IDS),
    skin: pick(AVATAR_SKIN_IDS),
    hairStyle: pick(AVATAR_HAIR_IDS),
    hairColor: pick(AVATAR_HAIR_COLORS),
    eyes: pick(AVATAR_EYE_IDS),
    mouth: pick(AVATAR_MOUTH_IDS),
    outfit: pick(AVATAR_OUTFIT_IDS),
    outfitColor: pick(AVATAR_OUTFIT_COLORS),
    accessory: pick(AVATAR_ACCESSORY_IDS),
  };
}

function sanitizeAvatarConfig(raw: unknown): ServerAvatarConfig | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  const pickValid = (val: unknown, list: readonly string[], fallback: string) =>
    typeof val === 'string' && list.includes(val) ? val : fallback;
  const pickHex = (val: unknown, fallback: string) =>
    typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val) ? val : fallback;
  const def = generateRandomAvatarConfig();
  return {
    mode: o.mode === 'photo' ? 'photo' : 'voxel',
    bg: pickValid(o.bg, AVATAR_BG_IDS, def.bg),
    skin: pickValid(o.skin, AVATAR_SKIN_IDS, def.skin),
    hairStyle: pickValid(o.hairStyle, AVATAR_HAIR_IDS, def.hairStyle),
    hairColor: pickHex(o.hairColor, def.hairColor),
    eyes: pickValid(o.eyes, AVATAR_EYE_IDS, def.eyes),
    mouth: pickValid(o.mouth, AVATAR_MOUTH_IDS, def.mouth),
    outfit: pickValid(o.outfit, AVATAR_OUTFIT_IDS, def.outfit),
    outfitColor: pickHex(o.outfitColor, def.outfitColor),
    accessory: pickValid(o.accessory, AVATAR_ACCESSORY_IDS, def.accessory),
  };
}

const AVATAR_COLORS = [
  '#38bdf8',
  '#f59e0b',
  '#a855f7',
  '#10b981',
  '#f43f5e',
  '#06b6d4',
  '#ec4899',
  '#eab308',
];

function sanitizeUsername(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().toLowerCase().replace(/^@+/, '');
  if (!/^[a-z0-9_]{3,24}$/.test(cleaned)) return null;
  return cleaned;
}

function sanitizeEmail(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().toLowerCase();
  if (cleaned.length < 5 || cleaned.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
    return null;
  }
  return cleaned;
}

function sanitizeDisplayName(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().replace(/\s+/g, ' ');
  if (cleaned.length < 1 || cleaned.length > 40) return null;
  return cleaned;
}

function sanitizeColor(raw: unknown): string {
  if (typeof raw === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw)) return raw;
  return AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
}

function sanitizeAvatarUrl(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (trimmed.length > 500 || !/^https:\/\//i.test(trimmed)) return null;
  return trimmed;
}

const GOOGLE_OAUTH_COOKIE = 'vg_google_oauth';

function isGoogleOAuthConfigured(): boolean {
  return Boolean(process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim());
}

function getGoogleRedirectUri(req: Request): string {
  const explicit = process.env.GOOGLE_CALLBACK_URL?.trim();
  if (explicit) return explicit;
  const forwardedProto = req.get('x-forwarded-proto')?.split(',')[0]?.trim();
  const proto = forwardedProto || req.protocol || 'http';
  const forwardedHost = req.get('x-forwarded-host')?.split(',')[0]?.trim();
  const host = forwardedHost || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}/api/auth/google/callback`;
}

async function generateUniqueUsername(displayName: string, email: string): Promise<string> {
  const emailPrefix = email.split('@')[0] ?? 'explorer';
  const rawBase = (displayName || emailPrefix)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .replace(/_+/g, '_');

  let base = rawBase.slice(0, 18);
  if (base.length < 3) {
    base = `explorer_${base}`.slice(0, 18);
  }

  for (let attempt = 0; attempt < 12; attempt++) {
    const candidate =
      attempt === 0 ? base : `${base.slice(0, 18)}_${crypto.randomBytes(2).toString('hex')}`;
    const exists = await pool.query(`SELECT 1 FROM users WHERE username = $1 LIMIT 1`, [candidate]);
    if (exists.rowCount === 0) return candidate;
  }
  return `explorer_${crypto.randomBytes(4).toString('hex')}`;
}

function sanitizeFlag(raw: unknown): string {
  if (typeof raw === 'string' && raw.trim().length > 0 && raw.trim().length <= 12) {
    return raw.trim();
  }
  return '🌍';
}

function mergeGameStats(a?: Partial<QuizGameStats>, b?: Partial<QuizGameStats>): QuizGameStats {
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
  return {
    highScore: Math.max(num(a?.highScore), num(b?.highScore)),
    bestStreak: Math.max(num(a?.bestStreak), num(b?.bestStreak)),
    gamesPlayed: Math.max(num(a?.gamesPlayed), num(b?.gamesPlayed)),
    totalCorrect: Math.max(num(a?.totalCorrect), num(b?.totalCorrect)),
    totalAnswered: Math.max(num(a?.totalAnswered), num(b?.totalAnswered)),
  };
}

function mergeQuizState(server: QuizStatePayload | null | undefined, client: unknown): QuizStatePayload {
  const s = server ?? EMPTY_QUIZ_STATE;
  const c = (client && typeof client === 'object' ? client : {}) as Partial<QuizStatePayload>;
  const mergedAchievements: Record<string, number> = { ...(s.achievements ?? {}) };
  if (c.achievements && typeof c.achievements === 'object') {
    for (const [k, v] of Object.entries(c.achievements)) {
      if (typeof k === 'string' && k.length <= 64 && typeof v === 'number' && Number.isFinite(v) && v > 0) {
        mergedAchievements[k] = mergedAchievements[k] ? Math.min(mergedAchievements[k], Math.floor(v)) : Math.floor(v);
      }
    }
  }
  return {
    games: {
      where: mergeGameStats(s.games?.where, c.games?.where),
      silhouette: mergeGameStats(s.games?.silhouette, c.games?.silhouette),
      flags: mergeGameStats(s.games?.flags, c.games?.flags),
    },
    achievements: mergedAchievements,
  };
}

function formatRelativeTime(date: Date): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  if (diffSec < 86400 * 30) return `${Math.floor(diffSec / 86400)}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

async function awardServerXp(
  userId: string,
  source: string,
  eventKey: string,
  requestedXp?: number
): Promise<number> {
  const def = ALLOWED_XP_SOURCES[source];
  if (!def) return 0;

  const xpVal = Math.max(0, Math.min(Math.floor(requestedXp ?? def.maxXp), def.maxXp));
  if (xpVal <= 0) return 0;

  let grant = xpVal;
  if (def.dailyCap !== undefined) {
    const startOfUtcDay = new Date();
    startOfUtcDay.setUTCHours(0, 0, 0, 0);
    const todayRes = await pool.query<{ sum: string }>(
      `SELECT COALESCE(SUM(xp), 0)::text AS sum
       FROM xp_events
       WHERE user_id = $1 AND source = $2 AND ts >= $3`,
      [userId, source, startOfUtcDay.getTime()]
    );
    const todaySum = Number(todayRes.rows[0]?.sum ?? 0);
    grant = Math.max(0, Math.min(grant, def.dailyCap - todaySum));
  }
  if (grant <= 0) return 0;

  const insertRes = await pool.query(
    `INSERT INTO xp_events (user_id, event_key, source, xp, ts)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (user_id, event_key) DO NOTHING
     RETURNING xp`,
    [userId, eventKey, source, grant, Date.now()]
  );

  if (insertRes.rowCount && insertRes.rowCount > 0) {
    await recomputeUserTotals(userId);
    return grant;
  }
  return 0;
}

async function recomputeUserTotals(userId: string): Promise<{ totalXp: number; extraXp: number; unlockedCount: number }> {
  const res = await pool.query<{
    unlocked_monuments: string[];
    quest_xp: number;
    extra_xp: string;
  }>(
    `SELECT u.unlocked_monuments,
            u.quest_xp,
            COALESCE((SELECT SUM(xp) FROM xp_events WHERE user_id = u.id), 0)::text AS extra_xp
     FROM users u
     WHERE u.id = $1`,
    [userId]
  );
  const row = res.rows[0];
  if (!row) return { totalXp: 0, extraXp: 0, unlockedCount: 0 };

  const unlockedCount = Array.isArray(row.unlocked_monuments) ? row.unlocked_monuments.length : 0;
  const extraXp = Number(row.extra_xp ?? 0);
  const questXp = Math.max(0, Math.min(row.quest_xp ?? 0, unlockedCount * 1000 + 20000));
  const totalXp = unlockedCount * XP_PER_BADGE + questXp + extraXp;

  await pool.query(
    `UPDATE users
     SET unlocked_count = $2, extra_xp = $3, total_xp = $4, updated_at = NOW()
     WHERE id = $1`,
    [userId, unlockedCount, extraXp, totalXp]
  );

  return { totalXp, extraXp, unlockedCount };
}

async function loadUserProgressPayload(userId: string) {
  const userRes = await pool.query<{
    id: string;
    username: string;
    display_name: string;
    email: string;
    avatar_color: string;
    avatar_url: string | null;
    avatar_config: ServerAvatarConfig | null;
    google_id: string | null;
    has_password: boolean;
    home_flag: string;
    bio: string;
    onboarding_completed: boolean;
    daily_badge_day: string;
    daily_badge_count: number;
    daily_badge_ids: string[];
    daily_post_day: string;
    daily_post_count: number;
    unlocked_monuments: string[];
    quiz_state: QuizStatePayload;
    quest_xp: number;
    extra_xp: number;
    total_xp: number;
    unlocked_count: number;
    created_at: Date;
  }>(
    `SELECT id, username, display_name, email, avatar_color, avatar_url, avatar_config, google_id,
            (password_hash IS NOT NULL) AS has_password,
            home_flag, bio, onboarding_completed, daily_badge_day, daily_badge_count, daily_badge_ids,
            daily_post_day, daily_post_count,
            unlocked_monuments, quiz_state, quest_xp, extra_xp,
            total_xp, unlocked_count, created_at
     FROM users WHERE id = $1`,
    [userId]
  );
  const user = userRes.rows[0];
  if (!user) return null;

  // Auto-assign a persistent random Voxel Avatar if this user doesn't have one yet
  let avatarConfig = user.avatar_config;
  if (!avatarConfig) {
    avatarConfig = generateRandomAvatarConfig();
    await pool.query(`UPDATE users SET avatar_config = $2::jsonb WHERE id = $1`, [
      userId,
      JSON.stringify(avatarConfig),
    ]);
  }

  const eventsRes = await pool.query<{
    event_key: string;
    source: string;
    xp: number;
    ts: string;
  }>(
    `SELECT event_key, source, xp, ts::text AS ts
     FROM xp_events
     WHERE user_id = $1
     ORDER BY ts ASC
     LIMIT 5000`,
    [userId]
  );

  const rankRes = await pool.query<{ rank: string }>(
    `SELECT (COUNT(*) + 1)::text AS rank
     FROM users
     WHERE total_xp > $1 OR (total_xp = $1 AND unlocked_count > $2)`,
    [user.total_xp, user.unlocked_count]
  );

  return {
    user: {
      id: user.id,
      username: user.username,
      displayName: user.display_name,
      email: user.email,
      avatarColor: user.avatar_color,
      avatarUrl: user.avatar_url,
      avatarConfig,
      hasGoogle: Boolean(user.google_id),
      hasPassword: Boolean(user.has_password),
      ...(isVerifiedAdminIdentity(user.email, Boolean(user.google_id), false) ? { isAdmin: true } : {}),
      homeFlag: user.home_flag,
      bio: user.bio ?? '',
      onboardingCompleted: Boolean(user.onboarding_completed),
      initials: makeInitials(user.display_name, user.username),
      totalXp: user.total_xp,
      unlockedCount: user.unlocked_count,
      rank: Number(rankRes.rows[0]?.rank ?? 1),
      createdAt: user.created_at.toISOString(),
    },
    progress: {
      unlockedIds: Array.isArray(user.unlocked_monuments) ? user.unlocked_monuments : ['eiffel-tower'],
      quizState: user.quiz_state ?? EMPTY_QUIZ_STATE,
      dailyBadges: buildDailyBadgeQuota(user.daily_badge_day, user.daily_badge_count, user.daily_badge_ids),
      dailyPosts: buildDailyPostQuota(user.daily_post_day, user.daily_post_count),
      xpEvents: eventsRes.rows.map((e) => ({
        key: e.event_key,
        source: e.source,
        xp: e.xp,
        ts: Number(e.ts),
      })),
    },
  };
}

const app = express();
app.set('trust proxy', 1);

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '512kb' }));
app.use(cookieParser());
app.use(attachUser);
app.use('/api/admin', createAdminRouter({ apiVersion: API_VERSION }));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 40,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts. Please try again in a few minutes.' },
});

const postLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Posting too fast. Please wait a moment before sharing another note.' },
});

/* ---------------- Health ---------------- */
app.get('/api/health', async (_req: Request, res: Response) => {
  try {
    const dbCheck = await pool.query<{ users: string; posts: string }>(
      `SELECT
        (SELECT COUNT(*)::text FROM users) AS users,
        (SELECT COUNT(*)::text FROM community_posts) AS posts`
    );
    res.json({
      ok: true,
      service: 'voxelglobe-api',
      version: API_VERSION,
      uptimeSec: Math.floor(process.uptime()),
      stats: {
        explorers: Number(dbCheck.rows[0]?.users ?? 0),
        posts: Number(dbCheck.rows[0]?.posts ?? 0),
      },
    });
  } catch (err) {
    console.error('health error:', err);
    res.status(500).json({ ok: false, error: 'Database unavailable' });
  }
});

/* ---------------- Auth ---------------- */
app.get('/api/auth/providers', (_req: Request, res: Response) => {
  res.json({
    google: isGoogleOAuthConfigured(),
  });
});

app.get('/api/auth/google', authLimiter, (req: Request, res: Response) => {
  if (!isGoogleOAuthConfigured()) {
    res.redirect('/?auth_error=google_not_configured');
    return;
  }

  const clientId = process.env.GOOGLE_CLIENT_ID!.trim();
  const redirectUri = getGoogleRedirectUri(req);
  const state = crypto.randomBytes(32).toString('hex');
  const codeVerifier = crypto.randomBytes(32).toString('base64url');
  const codeChallenge = crypto.createHash('sha256').update(codeVerifier).digest('base64url');

  const isHttps = req.secure || req.get('x-forwarded-proto') === 'https';
  const cookiePayload = Buffer.from(
    JSON.stringify({ state, codeVerifier, redirectUri }),
    'utf-8'
  ).toString('base64url');

  res.cookie(GOOGLE_OAUTH_COOKIE, cookiePayload, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    maxAge: 10 * 60 * 1000,
    path: '/api/auth/google',
  });

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
    prompt: 'select_account',
  });

  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
});

app.get('/api/auth/google/callback', authLimiter, async (req: Request, res: Response) => {
  const isHttps = req.secure || req.get('x-forwarded-proto') === 'https';
  const clearOAuthCookie = () => {
    res.clearCookie(GOOGLE_OAUTH_COOKIE, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttps,
      path: '/api/auth/google',
    });
  };

  try {
    if (!isGoogleOAuthConfigured()) {
      clearOAuthCookie();
      res.redirect('/?auth_error=google_not_configured');
      return;
    }

    const oauthError = typeof req.query.error === 'string' ? req.query.error : null;
    if (oauthError) {
      clearOAuthCookie();
      res.redirect(oauthError === 'access_denied' ? '/?auth_error=google_cancelled' : '/?auth_error=google_failed');
      return;
    }

    const code = typeof req.query.code === 'string' ? req.query.code : '';
    const returnedState = typeof req.query.state === 'string' ? req.query.state : '';
    const rawCookie = typeof req.cookies?.[GOOGLE_OAUTH_COOKIE] === 'string' ? req.cookies[GOOGLE_OAUTH_COOKIE] : '';
    clearOAuthCookie();

    if (!code || !returnedState || !rawCookie) {
      res.redirect('/?auth_error=google_expired');
      return;
    }

    let parsed: { state?: string; codeVerifier?: string; redirectUri?: string };
    try {
      parsed = JSON.parse(Buffer.from(rawCookie, 'base64url').toString('utf-8')) as {
        state?: string;
        codeVerifier?: string;
        redirectUri?: string;
      };
    } catch {
      res.redirect('/?auth_error=google_expired');
      return;
    }

    const expectedState = typeof parsed.state === 'string' ? parsed.state : '';
    const codeVerifier = typeof parsed.codeVerifier === 'string' ? parsed.codeVerifier : '';
    const redirectUri = typeof parsed.redirectUri === 'string' ? parsed.redirectUri : getGoogleRedirectUri(req);

    const a = Buffer.from(returnedState, 'utf-8');
    const b = Buffer.from(expectedState, 'utf-8');
    if (a.length === 0 || a.length !== b.length || !crypto.timingSafeEqual(a, b) || !codeVerifier) {
      res.redirect('/?auth_error=google_expired');
      return;
    }

    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!.trim(),
        client_secret: process.env.GOOGLE_CLIENT_SECRET!.trim(),
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
        code_verifier: codeVerifier,
      }).toString(),
    });

    if (!tokenRes.ok) {
      console.error('Google token exchange failed:', tokenRes.status, await tokenRes.text().catch(() => ''));
      res.redirect('/?auth_error=google_failed');
      return;
    }

    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenData.access_token) {
      res.redirect('/?auth_error=google_failed');
      return;
    }

    const profileRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    if (!profileRes.ok) {
      console.error('Google userinfo failed:', profileRes.status);
      res.redirect('/?auth_error=google_failed');
      return;
    }

    const profile = (await profileRes.json()) as {
      sub?: unknown;
      email?: unknown;
      email_verified?: unknown;
      name?: unknown;
      given_name?: unknown;
      picture?: unknown;
    };

    const googleId = typeof profile.sub === 'string' ? profile.sub.trim() : '';
    const email = sanitizeEmail(profile.email);
    const emailVerified = profile.email_verified === true;
    const rawName = typeof profile.name === 'string' ? profile.name : typeof profile.given_name === 'string' ? profile.given_name : '';
    const displayName = sanitizeDisplayName(rawName) ?? (email ? email.split('@')[0].slice(0, 40) : 'Explorer');
    const avatarUrl = sanitizeAvatarUrl(profile.picture);

    if (!googleId || !email || !emailVerified) {
      res.redirect('/?auth_error=google_unverified');
      return;
    }

    // If the visitor is already signed in, link Google directly to their active account
    if (req.user) {
      const conflictRes = await pool.query<{ id: string }>(
        `SELECT id FROM users WHERE google_id = $1 AND id <> $2 LIMIT 1`,
        [googleId, req.user.id]
      );
      if (conflictRes.rows[0]) {
        res.redirect('/?auth_error=google_already_linked');
        return;
      }
      await pool.query(
        `UPDATE users
         SET google_id = $2,
             avatar_url = COALESCE($3, avatar_url),
             updated_at = NOW()
         WHERE id = $1`,
        [req.user.id, googleId, avatarUrl]
      );
      res.redirect('/?auth=google_linked');
      return;
    }

    // 1. Check existing account by Google ID
    let userId: string | null = null;
    let isNewGoogleUser = false;
    let newGoogleUsername = '';
    const byGoogle = await pool.query<{ id: string }>(
      `SELECT id FROM users WHERE google_id = $1 LIMIT 1`,
      [googleId]
    );
    if (byGoogle.rows[0]) {
      userId = byGoogle.rows[0].id;
      if (avatarUrl) {
        await pool.query(
          `UPDATE users SET avatar_url = $2, updated_at = NOW() WHERE id = $1`,
          [userId, avatarUrl]
        );
      }
    } else {
      // 2. Link existing verified-email Explorer account if one already exists
      const byEmail = await pool.query<{ id: string }>(
        `SELECT id FROM users WHERE email = $1 LIMIT 1`,
        [email]
      );
      if (byEmail.rows[0]) {
        userId = byEmail.rows[0].id;
        await pool.query(
          `UPDATE users
           SET google_id = $2,
               avatar_url = COALESCE(avatar_url, $3),
               updated_at = NOW()
           WHERE id = $1`,
          [userId, googleId, avatarUrl]
        );
      } else {
        // 3. Auto-provision new Explorer Passport for this Google account with a random Voxel Avatar
        const username = await generateUniqueUsername(displayName, email);
        const avatarColor = AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
        const avatarConfig = generateRandomAvatarConfig();
        const inserted = await pool.query<{ id: string }>(
          `INSERT INTO users (username, display_name, email, password_hash, google_id, avatar_url, avatar_color, avatar_config, home_flag, onboarding_completed)
           VALUES ($1, $2, $3, NULL, $4, $5, $6, $7::jsonb, '🌍', FALSE)
           RETURNING id`,
          [username, displayName, email, googleId, avatarUrl, avatarColor, JSON.stringify(avatarConfig)]
        );
        userId = inserted.rows[0].id;
        isNewGoogleUser = true;
        newGoogleUsername = username;
      }
    }

    // Block banned accounts from signing in via Google OAuth
    const banCheck = await pool.query<{ is_banned: boolean }>(
      `SELECT is_banned FROM users WHERE id = $1`,
      [userId]
    );
    if (banCheck.rows[0]?.is_banned) {
      res.redirect('/?auth_error=account_suspended');
      return;
    }

    const todayKey = new Date().toISOString().slice(0, 10);
    await awardServerXp(userId, 'daily_visit', `daily_visit:${todayKey}`, 10);

    const { token, expiresAt } = await createSession(userId);
    setSessionCookie(req, res, token, expiresAt);

    if (isNewGoogleUser) {
      // Non-blocking welcome email (never delays sign-up)
      void sendWelcomeEmail({
        userId,
        to: email,
        displayName,
        username: newGoogleUsername,
      });
    }

    res.redirect('/?auth=google_success');
  } catch (err) {
    console.error('Google OAuth callback error:', err);
    clearOAuthCookie();
    res.redirect('/?auth_error=google_failed');
  }
});

app.post('/api/auth/register', authLimiter, async (req: Request, res: Response) => {
  try {
    const username = sanitizeUsername(req.body?.username);
    const displayName = sanitizeDisplayName(req.body?.displayName ?? req.body?.username);
    const email = sanitizeEmail(req.body?.email);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const avatarColor = sanitizeColor(req.body?.avatarColor);
    const homeFlag = sanitizeFlag(req.body?.homeFlag);

    if (!username) {
      res.status(400).json({ error: 'Username must be 3–24 characters (letters, numbers, underscores).' });
      return;
    }
    if (!displayName) {
      res.status(400).json({ error: 'Display name must be 1–40 characters.' });
      return;
    }
    if (!email) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must be at least 8 characters.' });
      return;
    }

    const passwordHash = await hashPassword(password);

    const existing = await pool.query<{ username: string; email: string }>(
      `SELECT username, email FROM users WHERE username = $1 OR email = $2 LIMIT 1`,
      [username, email]
    );
    if (existing.rows[0]) {
      const conflict = existing.rows[0].username === username ? 'Username' : 'Email';
      res.status(409).json({ error: `${conflict} is already registered.` });
      return;
    }

    const avatarConfig = generateRandomAvatarConfig();
    const insert = await pool.query<{ id: string }>(
      `INSERT INTO users (username, display_name, email, password_hash, avatar_color, avatar_config, home_flag, onboarding_completed)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, FALSE)
       RETURNING id`,
      [username, displayName, email, passwordHash, avatarColor, JSON.stringify(avatarConfig), homeFlag]
    );
    const userId = insert.rows[0].id;

    // Award daily check-in XP on registration
    const todayKey = new Date().toISOString().slice(0, 10);
    await awardServerXp(userId, 'daily_visit', `daily_visit:${todayKey}`, 10);

    const { token, expiresAt } = await createSession(userId);
    setSessionCookie(req, res, token, expiresAt);

    // Non-blocking welcome email (never delays sign-up)
    void sendWelcomeEmail({
      userId,
      to: email,
      displayName,
      username,
    });

    const payload = await loadUserProgressPayload(userId);
    res.status(201).json(payload);
  } catch (err) {
    console.error('register error:', err);
    res.status(500).json({ error: 'Could not create account right now.' });
  }
});

app.post('/api/auth/login', authLimiter, async (req: Request, res: Response) => {
  try {
    const rawId = typeof req.body?.identifier === 'string' ? req.body.identifier.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!rawId || !password) {
      res.status(400).json({ error: 'Please enter your username/email and password.' });
      return;
    }

    const cleanedHandle = rawId.replace(/^@+/, '');
    const userRes = await pool.query<{
      id: string;
      password_hash: string | null;
      google_id: string | null;
      is_banned: boolean;
      banned_reason: string;
    }>(
      `SELECT id, password_hash, google_id, is_banned, banned_reason FROM users WHERE email = $1 OR username = $2 LIMIT 1`,
      [rawId, cleanedHandle]
    );
    const row = userRes.rows[0];
    if (row && !row.password_hash && row.google_id) {
      res.status(401).json({ error: 'This account uses Google Sign-In. Click "Continue with Google" to sign in.' });
      return;
    }
    if (!row || !row.password_hash || !(await verifyPassword(password, row.password_hash))) {
      res.status(401).json({ error: 'Invalid credentials.' });
      return;
    }
    if (row.is_banned) {
      res.status(403).json({
        error: row.banned_reason
          ? `This account has been suspended: ${row.banned_reason}`
          : 'This account has been suspended for violating community guidelines.',
      });
      return;
    }

    const todayKey = new Date().toISOString().slice(0, 10);
    await awardServerXp(row.id, 'daily_visit', `daily_visit:${todayKey}`, 10);

    const { token, expiresAt } = await createSession(row.id);
    setSessionCookie(req, res, token, expiresAt);

    const payload = await loadUserProgressPayload(row.id);
    res.json(payload);
  } catch (err) {
    console.error('login error:', err);
    res.status(500).json({ error: 'Could not sign in right now.' });
  }
});

app.post('/api/auth/logout', async (req: Request, res: Response) => {
  try {
    if (req.sessionTokenHash) {
      await pool.query(`DELETE FROM sessions WHERE token_hash = $1`, [req.sessionTokenHash]);
    }
    clearSessionCookie(req, res);
    res.json({ ok: true });
  } catch (err) {
    console.error('logout error:', err);
    res.status(500).json({ error: 'Could not sign out.' });
  }
});

app.post('/api/auth/logout-all', requireAuth, authLimiter, async (req: Request, res: Response) => {
  try {
    await pool.query(`DELETE FROM sessions WHERE user_id = $1`, [req.user!.id]);
    clearSessionCookie(req, res);
    res.json({ ok: true });
  } catch (err) {
    console.error('logout-all error:', err);
    res.status(500).json({ error: 'Could not sign out of all devices.' });
  }
});

const forgotPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many password reset requests. Please try again in a few minutes.' },
});

app.post('/api/auth/forgot-password', forgotPasswordLimiter, async (req: Request, res: Response) => {
  const genericReply = {
    ok: true,
    message: 'If an account matches that email, we’ve sent a password reset link. Check your inbox (and spam folder).',
  };
  try {
    const email = sanitizeEmail(req.body?.email);
    if (!email) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const userRes = await pool.query<{
      id: string;
      display_name: string;
      username: string;
      email: string;
      is_banned: boolean;
    }>(
      `SELECT id, display_name, username, email, is_banned FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1`,
      [email]
    );
    const user = userRes.rows[0];
    if (!user || user.is_banned) {
      res.json(genericReply);
      return;
    }

    const rawToken = crypto.randomBytes(32).toString('base64url');
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    const expiresMinutes = 30;
    const expiresAt = new Date(Date.now() + expiresMinutes * 60 * 1000);

    // Invalidate older unused tokens for this user
    await pool.query(`DELETE FROM password_reset_tokens WHERE user_id = $1 AND used_at IS NULL`, [user.id]);
    await pool.query(
      `INSERT INTO password_reset_tokens (token_hash, user_id, expires_at) VALUES ($1, $2, $3)`,
      [tokenHash, user.id, expiresAt]
    );

    const resetUrl = `${getPublicAppUrl()}/?reset_token=${encodeURIComponent(rawToken)}`;
    const attemptKey = tokenHash.slice(0, 24);
    void sendPasswordResetEmail({
      attemptKey,
      to: user.email,
      displayName: user.display_name || user.username,
      resetUrl,
      expiresMinutes,
    });

    res.json(genericReply);
  } catch (err) {
    console.error('forgot-password error:', err);
    res.json(genericReply);
  }
});

app.post('/api/auth/reset-password', forgotPasswordLimiter, async (req: Request, res: Response) => {
  try {
    const rawToken = typeof req.body?.token === 'string' ? req.body.token.trim() : '';
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

    if (!rawToken || rawToken.length < 20) {
      res.status(400).json({ error: 'Invalid or expired password reset link.' });
      return;
    }
    if (newPassword.length < 8 || newPassword.length > 128) {
      res.status(400).json({ error: 'New password must be between 8 and 128 characters.' });
      return;
    }

    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    const tokenRes = await pool.query<{
      user_id: string;
      expires_at: Date;
      used_at: Date | null;
    }>(
      `SELECT user_id, expires_at, used_at FROM password_reset_tokens WHERE token_hash = $1 LIMIT 1`,
      [tokenHash]
    );
    const row = tokenRes.rows[0];
    if (!row || row.used_at || row.expires_at.getTime() < Date.now()) {
      res.status(400).json({ error: 'This password reset link is invalid or has expired. Please request a new one.' });
      return;
    }

    const nextHash = await hashPassword(newPassword);
    await pool.query(`UPDATE users SET password_hash = $2, updated_at = NOW() WHERE id = $1`, [row.user_id, nextHash]);
    await pool.query(`UPDATE password_reset_tokens SET used_at = NOW() WHERE token_hash = $1`, [tokenHash]);
    // Sign out all existing sessions after password reset
    await pool.query(`DELETE FROM sessions WHERE user_id = $1`, [row.user_id]);

    res.json({
      ok: true,
      message: 'Your password has been updated! You can now sign in with your new password.',
    });
  } catch (err) {
    console.error('reset-password error:', err);
    res.status(500).json({ error: 'Could not reset password right now.' });
  }
});

app.post('/api/auth/password', requireAuth, authLimiter, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const currentPassword = typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

    if (newPassword.length < 8 || newPassword.length > 128) {
      res.status(400).json({ error: 'New password must be between 8 and 128 characters.' });
      return;
    }

    const userRes = await pool.query<{ password_hash: string | null }>(
      `SELECT password_hash FROM users WHERE id = $1`,
      [userId]
    );
    const existingHash = userRes.rows[0]?.password_hash ?? null;

    if (existingHash) {
      if (!currentPassword) {
        res.status(400).json({ error: 'Please enter your current password.' });
        return;
      }
      const valid = await verifyPassword(currentPassword, existingHash);
      if (!valid) {
        res.status(401).json({ error: 'Current password is incorrect.' });
        return;
      }
      if (currentPassword === newPassword) {
        res.status(400).json({ error: 'New password must be different from your current password.' });
        return;
      }
    }

    const nextHash = await hashPassword(newPassword);
    await pool.query(
      `UPDATE users SET password_hash = $2, updated_at = NOW() WHERE id = $1`,
      [userId, nextHash]
    );

    // Revoke other active sessions for security while keeping current session signed in
    if (req.sessionTokenHash) {
      await pool.query(
        `DELETE FROM sessions WHERE user_id = $1 AND token_hash <> $2`,
        [userId, req.sessionTokenHash]
      );
    }

    res.json({
      ok: true,
      hasPassword: true,
      message: existingHash
        ? 'Password updated successfully. Other signed-in devices have been logged out.'
        : 'Backup password set! You can now sign in with Google or your email & password.',
    });
  } catch (err) {
    console.error('password update error:', err);
    res.status(500).json({ error: 'Could not update password right now.' });
  }
});

app.delete('/api/auth/account', requireAuth, authLimiter, async (req: Request, res: Response) => {
  const client = await pool.connect();
  try {
    const userId = req.user!.id;
    const confirmUsername =
      typeof req.body?.confirmUsername === 'string'
        ? req.body.confirmUsername.trim().toLowerCase().replace(/^@+/, '')
        : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    const userRes = await client.query<{ username: string; password_hash: string | null }>(
      `SELECT username, password_hash FROM users WHERE id = $1`,
      [userId]
    );
    const row = userRes.rows[0];
    if (!row) {
      res.status(404).json({ error: 'Account not found.' });
      return;
    }

    if (!confirmUsername || confirmUsername !== row.username.toLowerCase()) {
      res.status(400).json({ error: `Please type your exact username (${row.username}) to confirm deletion.` });
      return;
    }

    if (row.password_hash) {
      if (!password || !(await verifyPassword(password, row.password_hash))) {
        res.status(401).json({ error: 'Incorrect password. Account was not deleted.' });
        return;
      }
    }

    await client.query('BEGIN');
    // Preserve nested thread integrity for replies that have child comments
    await client.query(
      `UPDATE community_comments c
       SET is_deleted = TRUE,
           body = '[deleted account]',
           user_id = NULL,
           author_name = 'Deleted Explorer',
           author_handle = '@deleted'
       WHERE c.user_id = $1
         AND EXISTS (SELECT 1 FROM community_comments ch WHERE ch.parent_id = c.id)`,
      [userId]
    );
    // Remove leaf comments and authored posts
    await client.query(`DELETE FROM community_comments WHERE user_id = $1`, [userId]);
    await client.query(`DELETE FROM community_posts WHERE user_id = $1`, [userId]);
    // Cascade deletes sessions, xp_events, votes, memberships, landmark_reviews, and reports
    await client.query(`DELETE FROM users WHERE id = $1`, [userId]);
    await client.query('COMMIT');

    clearSessionCookie(req, res);
    res.json({
      ok: true,
      message: 'Your Explorer Passport and associated data have been permanently deleted.',
    });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('delete account error:', err);
    res.status(500).json({ error: 'Could not delete account right now.' });
  } finally {
    client.release();
  }
});

app.get('/api/auth/me', async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.json({ user: null, progress: null });
      return;
    }
    const todayKey = new Date().toISOString().slice(0, 10);
    await awardServerXp(req.user.id, 'daily_visit', `daily_visit:${todayKey}`, 10);

    const payload = await loadUserProgressPayload(req.user.id);
    res.json(payload ?? { user: null, progress: null });
  } catch (err) {
    console.error('me error:', err);
    res.status(500).json({ error: 'Could not load session.' });
  }
});

app.patch('/api/auth/profile', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const displayName = req.body?.displayName !== undefined ? sanitizeDisplayName(req.body.displayName) : req.user!.displayName;
    if (!displayName) {
      res.status(400).json({ error: 'Display name must be 1–40 characters.' });
      return;
    }

    let nextUsername = req.user!.username;
    if (req.body?.username !== undefined) {
      const cleaned = sanitizeUsername(req.body.username);
      if (!cleaned) {
        res.status(400).json({ error: 'Username must be 3–24 characters (letters, numbers, underscores).' });
        return;
      }
      if (cleaned !== req.user!.username) {
        const conflict = await pool.query<{ id: string }>(
          `SELECT id FROM users WHERE LOWER(username) = LOWER($1) AND id <> $2 LIMIT 1`,
          [cleaned, userId]
        );
        if (conflict.rows[0]) {
          res.status(409).json({ error: 'That username is already taken. Try another one!' });
          return;
        }
        nextUsername = cleaned;
      }
    }

    const avatarColor = req.body?.avatarColor !== undefined ? sanitizeColor(req.body.avatarColor) : req.user!.avatarColor;
    const homeFlag = req.body?.homeFlag !== undefined ? sanitizeFlag(req.body.homeFlag) : req.user!.homeFlag;
    const bio = typeof req.body?.bio === 'string' ? req.body.bio.trim().slice(0, 240) : null;
    const profileMod = checkContentModeration(
      [
        { label: 'display name', text: displayName },
        ...(bio ? [{ label: 'bio', text: bio }] : []),
      ],
      { allowLinks: false, skipCapsCheck: true }
    );
    if (!profileMod.allowed) {
      res.status(400).json({ error: profileMod.reason, code: 'MODERATION_BLOCKED' });
      return;
    }
    const avatarConfig = req.body?.avatarConfig !== undefined ? sanitizeAvatarConfig(req.body.avatarConfig) : null;
    const completeOnboarding = req.body?.completeOnboarding === true;

    await pool.query(
      `UPDATE users
       SET username = $2,
           display_name = $3,
           avatar_color = $4,
           home_flag = $5,
           bio = COALESCE($6, bio),
           avatar_config = COALESCE($7::jsonb, avatar_config),
           onboarding_completed = CASE WHEN $8 THEN TRUE ELSE onboarding_completed END,
           updated_at = NOW()
       WHERE id = $1`,
      [
        userId,
        nextUsername,
        displayName,
        avatarColor,
        homeFlag,
        bio,
        avatarConfig ? JSON.stringify(avatarConfig) : null,
        completeOnboarding,
      ]
    );

    // Keep authored post & comment display names & handles fresh
    const updatedInitials = makeInitials(displayName, nextUsername);
    const updatedHandle = `@${nextUsername}`;
    await Promise.all([
      pool.query(
        `UPDATE community_posts SET author_name = $2, author_handle = $3, avatar_color = $4, initials = $5 WHERE user_id = $1`,
        [userId, displayName, updatedHandle, avatarColor, updatedInitials]
      ),
      pool.query(
        `UPDATE community_comments SET author_name = $2, author_handle = $3, avatar_color = $4, initials = $5 WHERE user_id = $1 AND is_deleted = FALSE`,
        [userId, displayName, updatedHandle, avatarColor, updatedInitials]
      ),
    ]);

    const payload = await loadUserProgressPayload(userId);
    res.json(payload);
  } catch (err) {
    console.error('profile error:', err);
    res.status(500).json({ error: 'Could not update profile.' });
  }
});

/* ---------------- Progress Sync (Monuments, Quests XP, XP Ledger, Quizzes) ---------------- */
app.post('/api/progress/sync', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const clientUnlocked: unknown[] = Array.isArray(req.body?.unlockedIds) ? req.body.unlockedIds : [];
    const clientEvents: unknown[] = Array.isArray(req.body?.xpEvents) ? req.body.xpEvents : [];
    const clientQuizState = req.body?.quizState;
    const clientQuestXp =
      typeof req.body?.questXp === 'number' && Number.isFinite(req.body.questXp) && req.body.questXp >= 0
        ? Math.floor(req.body.questXp)
        : 0;

    const currentRes = await pool.query<{
      unlocked_monuments: string[];
      quiz_state: QuizStatePayload;
      quest_xp: number;
      daily_badge_day: string;
      daily_badge_count: number;
      daily_badge_ids: string[];
    }>(
      `SELECT unlocked_monuments, quiz_state, quest_xp, daily_badge_day, daily_badge_count, daily_badge_ids FROM users WHERE id = $1`,
      [userId]
    );

    const current = currentRes.rows[0];
    if (!current) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    // Union unlocked monuments, strictly capped to DAILY_BADGE_LIMIT new badges per UTC day
    const todayDay = getTodayUtcDay();
    const isSameDay = current.daily_badge_day === todayDay;
    let todayBadgeCount = isSameDay ? Math.max(0, current.daily_badge_count ?? 0) : 0;
    const todayBadgeIds = new Set<string>(
      isSameDay && Array.isArray(current.daily_badge_ids)
        ? current.daily_badge_ids.filter((x): x is string => typeof x === 'string')
        : []
    );
    const mergedSet = new Set<string>(
      Array.isArray(current.unlocked_monuments) ? current.unlocked_monuments : ['eiffel-tower']
    );
    for (const item of clientUnlocked) {
      if (typeof item === 'string' && item.length > 0 && item.length <= 100 && /^[a-z0-9_-]+$/i.test(item)) {
        if (mergedSet.has(item)) continue;
        if (todayBadgeCount >= DAILY_BADGE_LIMIT) break;
        mergedSet.add(item);
        todayBadgeIds.add(item);
        todayBadgeCount += 1;
        if (mergedSet.size >= 5000) break;
      }
    }
    const mergedUnlocked = Array.from(mergedSet);

    // Merge quiz state (keeping best scores / streaks / achievements)
    const mergedQuiz = mergeQuizState(current.quiz_state, clientQuizState);

    // Only accept client-side quiz XP events (with server-side daily caps enforced).
    // All forum XP (posts, comments, upvotes, pioneer, joins, best answers) is strictly server-authoritative!
    for (const rawEv of clientEvents.slice(-200)) {
      if (!rawEv || typeof rawEv !== 'object') continue;
      const ev = rawEv as { key?: unknown; source?: unknown; xp?: unknown };
      if (typeof ev.key !== 'string' || ev.key.length < 3 || ev.key.length > 140) continue;
      if (typeof ev.source !== 'string' || !CLIENT_SYNCABLE_XP_SOURCES.has(ev.source)) continue;
      const def = ALLOWED_XP_SOURCES[ev.source];
      if (!def) continue;
      const xpVal =
        typeof ev.xp === 'number' && Number.isFinite(ev.xp)
          ? Math.max(0, Math.min(Math.floor(ev.xp), def.maxXp))
          : 0;
      if (xpVal <= 0) continue;
      await awardServerXp(userId, ev.source, ev.key, xpVal);
    }

    // Quest XP bounded proportionally so leaderboard stays fair
    const maxPlausibleQuestXp = mergedUnlocked.length * 1000 + 20000;
    const mergedQuestXp = Math.min(Math.max(current.quest_xp ?? 0, clientQuestXp), maxPlausibleQuestXp);

    await pool.query(
      `UPDATE users
       SET unlocked_monuments = $2::jsonb,
           quiz_state = $3::jsonb,
           quest_xp = $4,
           daily_badge_day = $5,
           daily_badge_count = $6,
           daily_badge_ids = $7::jsonb,
           updated_at = NOW()
       WHERE id = $1`,
      [
        userId,
        JSON.stringify(mergedUnlocked),
        JSON.stringify(mergedQuiz),
        mergedQuestXp,
        todayDay,
        todayBadgeCount,
        JSON.stringify(Array.from(todayBadgeIds)),
      ]
    );

    await recomputeUserTotals(userId);
    const payload = await loadUserProgressPayload(userId);
    res.json(payload);
  } catch (err) {
    console.error('sync error:', err);
    res.status(500).json({ error: 'Could not sync progress.' });
  }
});

/* ---------------- Undo Collected Monument Badge ---------------- */
app.post('/api/monuments/:id/undo', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const monumentId = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!monumentId || monumentId.length > 100 || !/^[a-z0-9_-]+$/i.test(monumentId)) {
      res.status(400).json({ error: 'Invalid monument ID.' });
      return;
    }

    const currentRes = await pool.query<{
      unlocked_monuments: string[];
      daily_badge_day: string;
      daily_badge_count: number;
      daily_badge_ids: string[];
      quest_xp: number;
    }>(
      `SELECT unlocked_monuments, daily_badge_day, daily_badge_count, daily_badge_ids, quest_xp
       FROM users WHERE id = $1`,
      [userId]
    );
    const current = currentRes.rows[0];
    if (!current) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    const currentList = Array.isArray(current.unlocked_monuments) ? current.unlocked_monuments : [];
    const nextUnlocked = currentList.filter((id) => id !== monumentId);

    const todayDay = getTodayUtcDay();
    const isSameDay = current.daily_badge_day === todayDay;
    let nextCount = isSameDay ? Math.max(0, current.daily_badge_count ?? 0) : 0;
    const todayIds = isSameDay && Array.isArray(current.daily_badge_ids) ? [...current.daily_badge_ids] : [];
    const idxToday = todayIds.indexOf(monumentId);
    if (idxToday !== -1) {
      todayIds.splice(idxToday, 1);
      nextCount = Math.max(0, nextCount - 1);
    }

    const rawQuestXp =
      typeof req.body?.questXp === 'number' && Number.isFinite(req.body.questXp) && req.body.questXp >= 0
        ? Math.floor(req.body.questXp)
        : current.quest_xp ?? 0;
    const boundedQuestXp = Math.min(rawQuestXp, nextUnlocked.length * 1000 + 20000);

    await pool.query(
      `UPDATE users
       SET unlocked_monuments = $2::jsonb,
           daily_badge_day = $3,
           daily_badge_count = $4,
           daily_badge_ids = $5::jsonb,
           quest_xp = $6,
           updated_at = NOW()
       WHERE id = $1`,
      [userId, JSON.stringify(nextUnlocked), todayDay, nextCount, JSON.stringify(todayIds), boundedQuestXp]
    );

    await recomputeUserTotals(userId);
    const payload = await loadUserProgressPayload(userId);
    res.json(payload);
  } catch (err) {
    console.error('undo monument error:', err);
    res.status(500).json({ error: 'Could not undo badge.' });
  }
});

/* ---------------- Community G/ Forum (Posts, Votes, Threads, Memberships) ---------------- */
const ALLOWED_FLAIRS = new Set([
  'Sighting',
  'Travel Tip',
  'Lore & History',
  'Question',
  'Milestone',
  'Itinerary',
  'General',
]);

const EDIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes to edit own posts & replies

async function logModerationAction(
  targetType: 'post' | 'comment' | 'review' | 'profile',
  targetId: string,
  authorUserId: string | null,
  action: string,
  reason: string,
  scoreAtAction: number | null = null
): Promise<void> {
  await pool
    .query(
      `INSERT INTO moderation_logs (target_type, target_id, author_user_id, action, reason, score_at_action)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [targetType, targetId, authorUserId, action, reason, scoreAtAction]
    )
    .catch((err) => console.error('moderation log error:', err));
}

async function createNotification(input: {
  recipientUserId: string | null | undefined;
  actorUserId: string;
  actorName: string;
  actorHandle: string;
  type: 'reply_post' | 'reply_comment' | 'best_answer' | 'post_upvote' | 'comment_upvote' | 'review_upvote';
  title: string;
  body?: string;
  countryId?: string;
  postId?: string | null;
  monumentId?: string;
  dedupeKey?: string;
}): Promise<void> {
  if (!input.recipientUserId || input.recipientUserId === input.actorUserId) return;
  await pool
    .query(
      `INSERT INTO user_notifications (
         user_id, type, actor_name, actor_handle, title, body,
         country_id, post_id, monument_id, dedupe_key
       ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       ON CONFLICT (user_id, dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING`,
      [
        input.recipientUserId,
        input.type,
        input.actorName.slice(0, 60),
        input.actorHandle.slice(0, 40),
        input.title.slice(0, 160),
        (input.body ?? '').slice(0, 220),
        input.countryId ?? 'world',
        input.postId ?? null,
        input.monumentId ?? '',
        input.dedupeKey ?? null,
      ]
    )
    .catch((err) => console.error('createNotification error:', err));
}

async function checkUserModerationCooldown(userId: string): Promise<string | null> {
  // Check explicit admin mute first
  const muteRes = await pool.query<{ muted_until: Date | null }>(
    `SELECT muted_until FROM users WHERE id = $1`,
    [userId]
  );
  const mutedUntil = muteRes.rows[0]?.muted_until;
  if (mutedUntil && mutedUntil.getTime() > Date.now()) {
    const minsLeft = Math.max(1, Math.ceil((mutedUntil.getTime() - Date.now()) / 60_000));
    const timeText = minsLeft >= 60 ? `${Math.ceil(minsLeft / 60)} hour(s)` : `${minsLeft} minute(s)`;
    return `Your account is temporarily muted from posting for ${timeText}.`;
  }

  const since = new Date(Date.now() - STRIKE_WINDOW_MS);
  const res = await pool.query<{ cnt: string }>(
    `SELECT COUNT(*)::text AS cnt
     FROM moderation_logs
     WHERE author_user_id = $1
       AND action = 'auto_removed'
       AND created_at >= $2`,
    [userId, since]
  );
  const strikes = Number(res.rows[0]?.cnt ?? 0);
  if (strikes >= MAX_STRIKES_PER_DAY) {
    return 'Your account is on a temporary 24-hour posting cooldown due to multiple community-moderated removals.';
  }
  return null;
}

async function autoRemovePost(
  postId: string,
  authorUserId: string | null,
  reason: string,
  score: number | null
): Promise<void> {
  await pool.query(`DELETE FROM community_posts WHERE id = $1`, [postId]);
  await logModerationAction('post', postId, authorUserId, 'auto_removed', reason, score);
}

async function autoRemoveComment(
  commentId: string,
  authorUserId: string | null,
  reason: string,
  score: number | null
): Promise<{ softDeleted: boolean }> {
  const childrenRes = await pool.query<{ cnt: string }>(
    `SELECT COUNT(*)::text AS cnt FROM community_comments WHERE parent_id = $1`,
    [commentId]
  );
  const hasChildren = Number(childrenRes.rows[0]?.cnt ?? 0) > 0;
  if (hasChildren) {
    await pool.query(
      `UPDATE community_comments
       SET is_deleted = TRUE, body = '[removed by community moderation]'
       WHERE id = $1`,
      [commentId]
    );
  } else {
    await pool.query(`DELETE FROM community_comments WHERE id = $1`, [commentId]);
  }
  await logModerationAction('comment', commentId, authorUserId, 'auto_removed', reason, score);
  return { softDeleted: hasChildren };
}

async function autoRemoveReview(
  reviewId: string,
  authorUserId: string | null,
  reason: string,
  score: number | null
): Promise<void> {
  await pool.query(`DELETE FROM landmark_reviews WHERE id = $1`, [reviewId]);
  await logModerationAction('review', reviewId, authorUserId, 'auto_removed', reason, score);
}

const commentLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 45,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Commenting too fast. Please wait a moment before posting another reply.' },
});

function sanitizeFlair(raw: unknown): string {
  if (typeof raw === 'string' && ALLOWED_FLAIRS.has(raw.trim())) {
    return raw.trim();
  }
  return 'Sighting';
}

function sanitizeCountryId(raw: unknown): string {
  if (typeof raw === 'string') {
    const t = raw.trim().toLowerCase();
    if (t === 'world') return 'world';
    if (/^\d{3}$/.test(t)) return t;
  }
  return 'world';
}

function sanitizeCommunitySlug(raw: unknown): string {
  if (typeof raw === 'string') {
    const cleaned = raw
      .trim()
      .toLowerCase()
      .replace(/^g\//, '')
      .replace(/[^a-z0-9_-]/g, '')
      .slice(0, 48);
    if (cleaned.length >= 2) return cleaned;
  }
  return 'world';
}

app.get('/api/community/posts', async (req: Request, res: Response) => {
  try {
    const viewerId = req.user?.id ?? null;
    const rawCountryId = typeof req.query.countryId === 'string' ? req.query.countryId.trim().toLowerCase() : '';
    const filterCountryId = /^\d{3}$/.test(rawCountryId) ? rawCountryId : null;
    const rawSort = typeof req.query.sort === 'string' ? req.query.sort.trim().toLowerCase() : 'hot';
    const sort = rawSort === 'new' || rawSort === 'top' ? rawSort : 'hot';
    const rawFlair = typeof req.query.flair === 'string' ? req.query.flair.trim() : '';
    const filterFlair = ALLOWED_FLAIRS.has(rawFlair) ? rawFlair : null;
    const rawQ = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 80) : '';
    const filterQ = rawQ.length > 0 ? `%${rawQ}%` : null;

    const conditions: string[] = [];
    const params: unknown[] = [viewerId];
    if (filterCountryId) {
      params.push(filterCountryId);
      conditions.push(`p.country_id = $${params.length}`);
    }
    if (filterFlair) {
      params.push(filterFlair);
      conditions.push(`p.flair = $${params.length}`);
    }
    if (filterQ) {
      params.push(filterQ);
      const idx = params.length;
      conditions.push(
        `(p.title ILIKE $${idx} OR p.note ILIKE $${idx} OR p.monument_name ILIKE $${idx} OR p.country_name ILIKE $${idx} OR p.author_handle ILIKE $${idx})`
      );
    }
    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const rows = await pool.query<{
      id: string;
      user_id: string | null;
      author_name: string;
      author_handle: string;
      avatar_color: string;
      avatar_url: string | null;
      author_avatar_config: ServerAvatarConfig | null;
      initials: string;
      country_id: string;
      community_slug: string;
      title: string;
      flair: string;
      monument_id: string;
      monument_name: string;
      country_flag: string;
      country_name: string;
      badge_earned: string;
      note: string;
      seed_likes: number;
      accepted_comment_id: string | null;
      author_xp: number | null;
      author_badges: number | null;
      vote_sum: string;
      user_vote: number;
      comment_count: string;
      edited_at: Date | null;
      created_at: Date;
    }>(
      `SELECT p.id, p.user_id, p.author_name, p.author_handle, p.avatar_color,
              COALESCE(p.avatar_url, u.avatar_url) AS avatar_url,
              u.avatar_config AS author_avatar_config, p.initials,
              p.country_id, p.community_slug, p.title, p.flair,
              p.monument_id, p.monument_name, p.country_flag, p.country_name,
              p.badge_earned, p.note, p.seed_likes, p.accepted_comment_id, p.edited_at, p.created_at,
              u.total_xp AS author_xp,
              u.unlocked_count AS author_badges,
              COALESCE((SELECT SUM(v.value) FROM community_post_votes v WHERE v.post_id = p.id), 0)::text AS vote_sum,
              COALESCE((SELECT v.value FROM community_post_votes v WHERE v.post_id = p.id AND v.user_id = $1::uuid), 0) AS user_vote,
              (SELECT COUNT(*)::text FROM community_comments c WHERE c.post_id = p.id AND c.is_deleted = FALSE) AS comment_count
       FROM community_posts p
       LEFT JOIN users u ON u.id = p.user_id
       ${whereClause}
       ORDER BY p.created_at DESC
       LIMIT 150`,
      params
    );

    const nowMs = Date.now();
    const mapped = rows.rows.map((p) => {
      const score = p.seed_likes + Number(p.vote_sum ?? 0);
      const commentCount = Number(p.comment_count ?? 0);
      const ageHours = Math.max(0, (nowMs - p.created_at.getTime()) / 3_600_000);
      const hotScore = (score + commentCount * 1.6 + 2) / Math.pow(ageHours + 2, 1.35);
      const cleanHandle = p.author_handle.replace(/^@/, '').toLowerCase();
      const amb = AMBASSADOR_PROFILES[cleanHandle];
      return {
        id: p.id,
        author: p.author_name,
        handle: p.author_handle,
        avatarColor: p.avatar_color,
        avatarUrl: p.avatar_url,
        avatarConfig: p.author_avatar_config ?? null,
        initials: p.initials,
        authorXp: p.author_xp ?? amb?.baseXp ?? 150,
        authorBadgeCount: p.author_badges ?? amb?.unlockedCount ?? 1,
        countryId: p.country_id || 'world',
        communitySlug: p.community_slug || 'world',
        title: p.title || (p.monument_name ? `${p.monument_name} — Field Note` : p.note.slice(0, 80)),
        flair: p.flair || 'Sighting',
        monumentId: p.monument_id,
        monumentName: p.monument_name,
        countryFlag: p.country_flag,
        countryName: p.country_name,
        timestamp: formatRelativeTime(p.created_at),
        createdAt: p.created_at.toISOString(),
        editedAt: p.edited_at ? p.edited_at.toISOString() : null,
        note: p.note,
        likes: score,
        score,
        userVote: (p.user_vote === 1 ? 1 : p.user_vote === -1 ? -1 : 0) as -1 | 0 | 1,
        liked: p.user_vote === 1,
        commentCount,
        acceptedCommentId: p.accepted_comment_id ?? null,
        badgeEarned: p.badge_earned,
        isOwner: Boolean(viewerId && p.user_id === viewerId),
        _hotScore: hotScore,
        _createdMs: p.created_at.getTime(),
      };
    });

    if (sort === 'top') {
      mapped.sort((a, b) => b.score - a.score || b._createdMs - a._createdMs);
    } else if (sort === 'hot') {
      mapped.sort((a, b) => b._hotScore - a._hotScore || b._createdMs - a._createdMs);
    }

    const posts = mapped.map(({ _hotScore: _h, _createdMs: _c, ...rest }) => rest);

    // Aggregate post counts, member counts, and current user's daily post quota
    const [postCountsRes, memberCountsRes, joinedRes, viewerQuotaRes] = await Promise.all([
      pool.query<{ country_id: string; cnt: string }>(
        `SELECT country_id, COUNT(*)::text AS cnt FROM community_posts GROUP BY country_id`
      ),
      pool.query<{ country_id: string; cnt: string }>(
        `SELECT country_id, COUNT(*)::text AS cnt FROM community_memberships GROUP BY country_id`
      ),
      viewerId
        ? pool.query<{ country_id: string }>(
            `SELECT country_id FROM community_memberships WHERE user_id = $1`,
            [viewerId]
          )
        : Promise.resolve({ rows: [] as { country_id: string }[] }),
      viewerId
        ? pool.query<{ daily_post_day: string; daily_post_count: number }>(
            `SELECT daily_post_day, daily_post_count FROM users WHERE id = $1`,
            [viewerId]
          )
        : Promise.resolve({ rows: [] as { daily_post_day: string; daily_post_count: number }[] }),
    ]);

    const postCounts: Record<string, number> = {};
    for (const r of postCountsRes.rows) postCounts[r.country_id] = Number(r.cnt);
    const memberCounts: Record<string, number> = {};
    for (const r of memberCountsRes.rows) memberCounts[r.country_id] = Number(r.cnt);
    const joinedCountryIds = joinedRes.rows.map((r) => r.country_id);
    const dailyPosts = viewerId
      ? buildDailyPostQuota(viewerQuotaRes.rows[0]?.daily_post_day, viewerQuotaRes.rows[0]?.daily_post_count)
      : null;

    res.json({ posts, postCounts, memberCounts, joinedCountryIds, dailyPosts });
  } catch (err) {
    console.error('list posts error:', err);
    res.status(500).json({ error: 'Could not load community posts.' });
  }
});

app.post('/api/community/posts', requireAuth, postLimiter, async (req: Request, res: Response) => {
  try {
    const user = req.user!;
    const countryId = sanitizeCountryId(req.body?.countryId);
    const communitySlug = sanitizeCommunitySlug(req.body?.communitySlug);
    const countryFlag = sanitizeFlag(req.body?.countryFlag);
    const countryName =
      typeof req.body?.countryName === 'string' && req.body.countryName.trim()
        ? req.body.countryName.trim().slice(0, 80)
        : 'World';
    const rawTitle = typeof req.body?.title === 'string' ? req.body.title.trim().replace(/\s+/g, ' ') : '';
    const flair = sanitizeFlair(req.body?.flair);
    const monumentId = typeof req.body?.monumentId === 'string' ? req.body.monumentId.trim().slice(0, 100) : '';
    const monumentName = typeof req.body?.monumentName === 'string' ? req.body.monumentName.trim().slice(0, 120) : '';
    const badgeEarned = typeof req.body?.badgeEarned === 'string' ? req.body.badgeEarned.trim().slice(0, 80) : '';
    const note = typeof req.body?.note === 'string' ? req.body.note.trim() : '';

    const title = rawTitle || (monumentName ? `${monumentName} — Explorer Note` : note.slice(0, 80));
    if (title.length < 3 || title.length > 180) {
      res.status(400).json({ error: 'Post title must be 3–180 characters.' });
      return;
    }
    if (note.length < 2 || note.length > 2000) {
      res.status(400).json({ error: 'Post body must be 2–2,000 characters.' });
      return;
    }

    const cooldownMsg = await checkUserModerationCooldown(user.id);
    if (cooldownMsg) {
      res.status(429).json({ error: cooldownMsg, code: 'MODERATION_COOLDOWN' });
      return;
    }

    const modCheck = checkContentModeration([
      { label: 'post title', text: title },
      { label: 'post body', text: note },
    ]);
    if (!modCheck.allowed) {
      await logModerationAction('post', 'blocked', user.id, 'blocked_submit', modCheck.category ?? 'policy');
      res.status(400).json({ error: modCheck.reason, code: 'MODERATION_BLOCKED' });
      return;
    }

    // Duplicate post protection (10-minute window)
    const dupRes = await pool.query<{ id: string }>(
      `SELECT id FROM community_posts
       WHERE user_id = $1
         AND LOWER(title) = LOWER($2)
         AND created_at >= NOW() - INTERVAL '10 minutes'
       LIMIT 1`,
      [user.id, title]
    );
    if (dupRes.rows[0]) {
      res.status(409).json({
        error: 'You already posted that title recently. Please wait a bit or share something new.',
        code: 'DUPLICATE_POST',
      });
      return;
    }

    // Strictly enforce MAX_POSTS_PER_DAY (3/day UTC, immune to deleting & reposting)
    const todayDay = getTodayUtcDay();
    const postQuotaRes = await pool.query<{ daily_post_day: string; daily_post_count: number }>(
      `SELECT daily_post_day, daily_post_count FROM users WHERE id = $1`,
      [user.id]
    );
    const prevQuota = postQuotaRes.rows[0];
    const usedPostsToday = prevQuota?.daily_post_day === todayDay ? Math.max(0, prevQuota.daily_post_count ?? 0) : 0;
    if (usedPostsToday >= MAX_POSTS_PER_DAY) {
      res.status(429).json({
        error: `Daily post limit reached (${MAX_POSTS_PER_DAY}/${MAX_POSTS_PER_DAY} posts today). You can still reply, upvote, and join discussions — new posts unlock at UTC midnight!`,
        dailyPosts: buildDailyPostQuota(todayDay, usedPostsToday),
      });
      return;
    }

    // Check if this is the very first post in a country's G/ community (Pioneer Bonus!)
    let isFirstInCountry = false;
    if (countryId !== 'world') {
      const existingCountRes = await pool.query<{ cnt: string }>(
        `SELECT COUNT(*)::text AS cnt FROM community_posts WHERE country_id = $1`,
        [countryId]
      );
      isFirstInCountry = Number(existingCountRes.rows[0]?.cnt ?? 0) === 0;
    }

    const initials = makeInitials(user.displayName, user.username);
    const inserted = await pool.query<{ id: string; created_at: Date }>(
      `INSERT INTO community_posts (
        user_id, author_name, author_handle, avatar_color, avatar_url, initials,
        country_id, community_slug, title, flair,
        monument_id, monument_name, country_flag, country_name, badge_earned, note
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
      RETURNING id, created_at`,
      [
        user.id,
        user.displayName,
        `@${user.username}`,
        user.avatarColor,
        user.avatarUrl,
        initials,
        countryId,
        communitySlug,
        title,
        flair,
        monumentId,
        monumentName,
        countryFlag,
        countryName,
        badgeEarned,
        note,
      ]
    );

    const postId = inserted.rows[0].id;
    await pool.query(
      `INSERT INTO community_post_votes (post_id, user_id, value) VALUES ($1, $2, 1) ON CONFLICT DO NOTHING`,
      [postId, user.id]
    );

    const nextPostCount = usedPostsToday + 1;
    await pool.query(
      `UPDATE users SET daily_post_day = $2, daily_post_count = $3, updated_at = NOW() WHERE id = $1`,
      [user.id, todayDay, nextPostCount]
    );

    const xpGranted = await awardServerXp(user.id, 'forum_post', `forum_post:${postId}`, 25);
    const pioneerBonus = isFirstInCountry
      ? await awardServerXp(user.id, 'forum_first_country_post', `pioneer:${countryId}`, 40)
      : 0;

    const authorCfgRes = await pool.query<{ avatar_config: ServerAvatarConfig | null }>(
      `SELECT avatar_config FROM users WHERE id = $1`,
      [user.id]
    );
    const authorAvatarConfig = authorCfgRes.rows[0]?.avatar_config ?? null;

    res.status(201).json({
      post: {
        id: postId,
        author: user.displayName,
        handle: `@${user.username}`,
        avatarColor: user.avatarColor,
        avatarUrl: user.avatarUrl,
        avatarConfig: authorAvatarConfig,
        initials,
        authorXp: user.totalXp + xpGranted + pioneerBonus,
        authorBadgeCount: user.unlockedCount,
        countryId,
        communitySlug,
        title,
        flair,
        monumentId,
        monumentName,
        countryFlag,
        countryName,
        timestamp: 'Just now',
        createdAt: inserted.rows[0].created_at.toISOString(),
        editedAt: null,
        note,
        likes: 1,
        score: 1,
        userVote: 1,
        liked: true,
        commentCount: 0,
        acceptedCommentId: null,
        badgeEarned,
        isOwner: true,
      },
      xpGranted,
      pioneerBonus,
      dailyPosts: buildDailyPostQuota(todayDay, nextPostCount),
    });
  } catch (err) {
    console.error('create post error:', err);
    res.status(500).json({ error: 'Could not publish your post.' });
  }
});

async function handlePostVote(req: Request, res: Response, forcedValue?: -1 | 0 | 1) {
  try {
    const userId = req.user!.id;
    const postId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(postId)) {
      res.status(400).json({ error: 'Invalid post ID.' });
      return;
    }

    const postRes = await pool.query<{
      id: string;
      user_id: string | null;
      seed_likes: number;
      country_id: string;
      title: string;
      note: string;
    }>(
      `SELECT id, user_id, seed_likes, country_id, title, note FROM community_posts WHERE id = $1`,
      [postId]
    );
    const post = postRes.rows[0];
    if (!post) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }

    const existingRes = await pool.query<{ value: number }>(
      `SELECT value FROM community_post_votes WHERE post_id = $1 AND user_id = $2`,
      [postId, userId]
    );
    const currentVote = existingRes.rows[0]?.value ?? 0;

    let nextVote: -1 | 0 | 1;
    if (forcedValue !== undefined) {
      nextVote = currentVote === forcedValue ? 0 : forcedValue;
    } else {
      const raw = req.body?.value;
      if (raw !== 1 && raw !== -1 && raw !== 0) {
        res.status(400).json({ error: 'Vote value must be 1, -1, or 0.' });
        return;
      }
      nextVote = raw === currentVote ? 0 : raw;
    }

    let voterXpGranted = 0;
    if (nextVote === 0) {
      await pool.query(`DELETE FROM community_post_votes WHERE post_id = $1 AND user_id = $2`, [postId, userId]);
    } else {
      await pool.query(
        `INSERT INTO community_post_votes (post_id, user_id, value)
         VALUES ($1, $2, $3)
         ON CONFLICT (post_id, user_id) DO UPDATE SET value = EXCLUDED.value`,
        [postId, userId, nextVote]
      );
      if (nextVote === 1 && post.user_id !== userId) {
        if (post.user_id) {
          await awardServerXp(post.user_id, 'upvote_received', `upvote:${postId}:${userId}`, 5);
          void createNotification({
            recipientUserId: post.user_id,
            actorUserId: userId,
            actorName: req.user!.displayName,
            actorHandle: `@${req.user!.username}`,
            type: 'post_upvote',
            title: `${req.user!.displayName} upvoted your post`,
            body: (post.title || post.note || '').slice(0, 140),
            countryId: post.country_id || 'world',
            postId,
            dedupeKey: `post_upvote:${postId}:${userId}`,
          });
        }
        voterXpGranted = await awardServerXp(
          userId,
          'forum_helpful_voter',
          `helpful_post:${postId}:${userId}`,
          2
        );
      }
    }

    const sumRes = await pool.query<{ sum: string }>(
      `SELECT COALESCE(SUM(value), 0)::text AS sum FROM community_post_votes WHERE post_id = $1`,
      [postId]
    );
    const score = post.seed_likes + Number(sumRes.rows[0]?.sum ?? 0);

    if (score <= AUTO_REMOVE_DOWNVOTE_THRESHOLD) {
      await autoRemovePost(
        postId,
        post.user_id,
        `Auto-removed at ${score} score (<= ${AUTO_REMOVE_DOWNVOTE_THRESHOLD} downvote threshold)`,
        score
      );
      res.json({
        postId,
        score,
        userVote: nextVote,
        likes: score,
        liked: false,
        voterXpGranted,
        autoRemoved: true,
        removedReason: 'Post removed by community moderation.',
      });
      return;
    }

    res.json({
      postId,
      score,
      userVote: nextVote,
      likes: score,
      liked: nextVote === 1,
      voterXpGranted,
      autoRemoved: false,
    });
  } catch (err) {
    console.error('vote post error:', err);
    res.status(500).json({ error: 'Could not update vote.' });
  }
}

app.post('/api/community/posts/:id/vote', requireAuth, (req: Request, res: Response) => {
  void handlePostVote(req, res);
});

app.post('/api/community/posts/:id/like', requireAuth, (req: Request, res: Response) => {
  void handlePostVote(req, res, 1);
});

app.get('/api/community/posts/:id', async (req: Request, res: Response) => {
  try {
    const viewerId = req.user?.id ?? null;
    const postId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(postId)) {
      res.status(400).json({ error: 'Invalid post ID.' });
      return;
    }

    const rows = await pool.query<{
      id: string;
      user_id: string | null;
      author_name: string;
      author_handle: string;
      avatar_color: string;
      avatar_url: string | null;
      author_avatar_config: ServerAvatarConfig | null;
      initials: string;
      country_id: string;
      community_slug: string;
      title: string;
      flair: string;
      monument_id: string;
      monument_name: string;
      country_flag: string;
      country_name: string;
      badge_earned: string;
      note: string;
      seed_likes: number;
      accepted_comment_id: string | null;
      author_xp: number | null;
      author_badges: number | null;
      vote_sum: string;
      user_vote: number;
      comment_count: string;
      edited_at: Date | null;
      created_at: Date;
    }>(
      `SELECT p.id, p.user_id, p.author_name, p.author_handle, p.avatar_color,
              COALESCE(p.avatar_url, u.avatar_url) AS avatar_url,
              u.avatar_config AS author_avatar_config, p.initials,
              p.country_id, p.community_slug, p.title, p.flair,
              p.monument_id, p.monument_name, p.country_flag, p.country_name,
              p.badge_earned, p.note, p.seed_likes, p.accepted_comment_id, p.edited_at, p.created_at,
              u.total_xp AS author_xp,
              u.unlocked_count AS author_badges,
              COALESCE((SELECT SUM(v.value) FROM community_post_votes v WHERE v.post_id = p.id), 0)::text AS vote_sum,
              COALESCE((SELECT v.value FROM community_post_votes v WHERE v.post_id = p.id AND v.user_id = $2::uuid), 0) AS user_vote,
              (SELECT COUNT(*)::text FROM community_comments c WHERE c.post_id = p.id AND c.is_deleted = FALSE) AS comment_count
       FROM community_posts p
       LEFT JOIN users u ON u.id = p.user_id
       WHERE p.id = $1`,
      [postId, viewerId]
    );

    const p = rows.rows[0];
    if (!p) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }

    const score = p.seed_likes + Number(p.vote_sum ?? 0);
    const cleanHandle = p.author_handle.replace(/^@/, '').toLowerCase();
    const amb = AMBASSADOR_PROFILES[cleanHandle];
    res.json({
      post: {
        id: p.id,
        author: p.author_name,
        handle: p.author_handle,
        avatarColor: p.avatar_color,
        avatarUrl: p.avatar_url,
        avatarConfig: p.author_avatar_config ?? null,
        initials: p.initials,
        authorXp: p.author_xp ?? amb?.baseXp ?? 150,
        authorBadgeCount: p.author_badges ?? amb?.unlockedCount ?? 1,
        countryId: p.country_id || 'world',
        communitySlug: p.community_slug || 'world',
        title: p.title || (p.monument_name ? `${p.monument_name} — Field Note` : p.note.slice(0, 80)),
        flair: p.flair || 'Sighting',
        monumentId: p.monument_id,
        monumentName: p.monument_name,
        countryFlag: p.country_flag,
        countryName: p.country_name,
        timestamp: formatRelativeTime(p.created_at),
        createdAt: p.created_at.toISOString(),
        editedAt: p.edited_at ? p.edited_at.toISOString() : null,
        note: p.note,
        likes: score,
        score,
        userVote: (p.user_vote === 1 ? 1 : p.user_vote === -1 ? -1 : 0) as -1 | 0 | 1,
        liked: p.user_vote === 1,
        commentCount: Number(p.comment_count ?? 0),
        acceptedCommentId: p.accepted_comment_id ?? null,
        badgeEarned: p.badge_earned,
        isOwner: Boolean(viewerId && p.user_id === viewerId),
      },
    });
  } catch (err) {
    console.error('get post error:', err);
    res.status(500).json({ error: 'Could not load post.' });
  }
});

app.patch('/api/community/posts/:id', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const postId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(postId)) {
      res.status(400).json({ error: 'Invalid post ID.' });
      return;
    }

    const existingRes = await pool.query<{
      id: string;
      user_id: string | null;
      title: string;
      flair: string;
      note: string;
      created_at: Date;
    }>(`SELECT id, user_id, title, flair, note, created_at FROM community_posts WHERE id = $1`, [postId]);
    const existing = existingRes.rows[0];
    if (!existing) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    if (existing.user_id !== userId) {
      res.status(403).json({ error: 'You can only edit your own posts.' });
      return;
    }
    if (Date.now() - existing.created_at.getTime() > EDIT_WINDOW_MS) {
      res.status(403).json({
        error: 'Edit window expired — posts can only be edited within 15 minutes of posting.',
      });
      return;
    }

    const title =
      typeof req.body?.title === 'string'
        ? req.body.title.trim().replace(/\s+/g, ' ')
        : existing.title;
    const note = typeof req.body?.note === 'string' ? req.body.note.trim() : existing.note;
    const flair = req.body?.flair !== undefined ? sanitizeFlair(req.body.flair) : existing.flair;

    if (title.length < 3 || title.length > 180) {
      res.status(400).json({ error: 'Post title must be 3–180 characters.' });
      return;
    }
    if (note.length < 2 || note.length > 2000) {
      res.status(400).json({ error: 'Post body must be 2–2,000 characters.' });
      return;
    }

    const editMod = checkContentModeration([
      { label: 'post title', text: title },
      { label: 'post body', text: note },
    ]);
    if (!editMod.allowed) {
      res.status(400).json({ error: editMod.reason, code: 'MODERATION_BLOCKED' });
      return;
    }

    const updated = await pool.query<{ edited_at: Date }>(
      `UPDATE community_posts
       SET title = $2, flair = $3, note = $4, edited_at = NOW()
       WHERE id = $1
       RETURNING edited_at`,
      [postId, title, flair, note]
    );

    res.json({
      post: {
        id: postId,
        title,
        flair,
        note,
        editedAt: updated.rows[0].edited_at.toISOString(),
      },
    });
  } catch (err) {
    console.error('edit post error:', err);
    res.status(500).json({ error: 'Could not update post.' });
  }
});

app.delete('/api/community/posts/:id', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const postId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(postId)) {
      res.status(400).json({ error: 'Invalid post ID.' });
      return;
    }
    const del = await pool.query(
      `DELETE FROM community_posts WHERE id = $1 AND user_id = $2 RETURNING id`,
      [postId, userId]
    );
    if (del.rowCount === 0) {
      res.status(404).json({ error: 'Post not found or not yours.' });
      return;
    }
    res.json({ ok: true, id: postId });
  } catch (err) {
    console.error('delete post error:', err);
    res.status(500).json({ error: 'Could not delete post.' });
  }
});

/* ---------------- Threaded Comments ---------------- */
app.get('/api/community/posts/:id/comments', async (req: Request, res: Response) => {
  try {
    const viewerId = req.user?.id ?? null;
    const postId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(postId)) {
      res.status(400).json({ error: 'Invalid post ID.' });
      return;
    }

    const postRes = await pool.query<{
      id: string;
      user_id: string | null;
      author_handle: string;
      accepted_comment_id: string | null;
    }>(
      `SELECT id, user_id, author_handle, accepted_comment_id FROM community_posts WHERE id = $1`,
      [postId]
    );
    const post = postRes.rows[0];
    if (!post) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }

    const rows = await pool.query<{
      id: string;
      post_id: string;
      parent_id: string | null;
      user_id: string | null;
      author_name: string;
      author_handle: string;
      avatar_color: string;
      avatar_url: string | null;
      author_avatar_config: ServerAvatarConfig | null;
      initials: string;
      author_xp: number | null;
      body: string;
      seed_score: number;
      is_deleted: boolean;
      vote_sum: string;
      user_vote: number;
      edited_at: Date | null;
      created_at: Date;
    }>(
      `SELECT c.id, c.post_id, c.parent_id, c.user_id, c.author_name, c.author_handle,
              c.avatar_color, COALESCE(c.avatar_url, u.avatar_url) AS avatar_url,
              u.avatar_config AS author_avatar_config,
              c.initials, u.total_xp AS author_xp, c.body, c.seed_score, c.is_deleted, c.edited_at, c.created_at,
              COALESCE((SELECT SUM(v.value) FROM community_comment_votes v WHERE v.comment_id = c.id), 0)::text AS vote_sum,
              COALESCE((SELECT v.value FROM community_comment_votes v WHERE v.comment_id = c.id AND v.user_id = $2::uuid), 0) AS user_vote
       FROM community_comments c
       LEFT JOIN users u ON u.id = c.user_id
       WHERE c.post_id = $1
       ORDER BY c.created_at ASC
       LIMIT 500`,
      [postId, viewerId]
    );

    const comments = rows.rows.map((c) => {
      const score = c.seed_score + Number(c.vote_sum ?? 0);
      const isOp = Boolean(
        (post.user_id && c.user_id && post.user_id === c.user_id) ||
          (!post.user_id && c.author_handle === post.author_handle)
      );
      const cleanHandle = c.author_handle.replace(/^@/, '').toLowerCase();
      const amb = AMBASSADOR_PROFILES[cleanHandle];
      return {
        id: c.id,
        postId: c.post_id,
        parentId: c.parent_id,
        author: c.is_deleted ? '[deleted]' : c.author_name,
        handle: c.is_deleted ? '' : c.author_handle,
        avatarColor: c.is_deleted ? '#475569' : c.avatar_color,
        avatarUrl: c.is_deleted ? null : c.avatar_url,
        avatarConfig: c.is_deleted ? null : c.author_avatar_config ?? null,
        initials: c.is_deleted ? '—' : c.initials,
        authorXp: c.is_deleted ? 0 : c.author_xp ?? amb?.baseXp ?? 150,
        body: c.is_deleted ? '[deleted]' : c.body,
        score,
        userVote: (c.user_vote === 1 ? 1 : c.user_vote === -1 ? -1 : 0) as -1 | 0 | 1,
        isDeleted: c.is_deleted,
        isOwner: Boolean(!c.is_deleted && viewerId && c.user_id === viewerId),
        isOp: Boolean(!c.is_deleted && isOp),
        isAccepted: Boolean(!c.is_deleted && post.accepted_comment_id === c.id),
        timestamp: formatRelativeTime(c.created_at),
        createdAt: c.created_at.toISOString(),
        editedAt: !c.is_deleted && c.edited_at ? c.edited_at.toISOString() : null,
      };
    });

    res.json({ comments, acceptedCommentId: post.accepted_comment_id ?? null });
  } catch (err) {
    console.error('list comments error:', err);
    res.status(500).json({ error: 'Could not load comments.' });
  }
});

app.post('/api/community/posts/:id/comments', requireAuth, commentLimiter, async (req: Request, res: Response) => {
  try {
    const user = req.user!;
    const postId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(postId)) {
      res.status(400).json({ error: 'Invalid post ID.' });
      return;
    }

    const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
    const rawParentId = typeof req.body?.parentId === 'string' ? req.body.parentId.trim() : null;
    if (body.length < 1 || body.length > 1500) {
      res.status(400).json({ error: 'Reply must be 1–1,500 characters.' });
      return;
    }

    const cooldownMsg = await checkUserModerationCooldown(user.id);
    if (cooldownMsg) {
      res.status(429).json({ error: cooldownMsg, code: 'MODERATION_COOLDOWN' });
      return;
    }

    const commentMod = checkContentModeration([{ label: 'reply', text: body }]);
    if (!commentMod.allowed) {
      await logModerationAction('comment', 'blocked', user.id, 'blocked_submit', commentMod.category ?? 'policy');
      res.status(400).json({ error: commentMod.reason, code: 'MODERATION_BLOCKED' });
      return;
    }

    const dupComment = await pool.query<{ id: string }>(
      `SELECT id FROM community_comments
       WHERE user_id = $1
         AND post_id = $2
         AND LOWER(body) = LOWER($3)
         AND created_at >= NOW() - INTERVAL '5 minutes'
       LIMIT 1`,
      [user.id, postId, body]
    );
    if (dupComment.rows[0]) {
      res.status(409).json({ error: 'Duplicate reply detected. Please avoid posting the same reply twice.' });
      return;
    }

    const postRes = await pool.query<{
      id: string;
      user_id: string | null;
      country_id: string;
      title: string;
      note: string;
    }>(
      `SELECT id, user_id, country_id, title, note FROM community_posts WHERE id = $1`,
      [postId]
    );
    const post = postRes.rows[0];
    if (!post) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }

    let parentId: string | null = null;
    let parentAuthorId: string | null = null;
    if (rawParentId) {
      if (!/^[0-9a-f-]{36}$/i.test(rawParentId)) {
        res.status(400).json({ error: 'Invalid parent comment ID.' });
        return;
      }
      const parentCheck = await pool.query<{ id: string; user_id: string | null }>(
        `SELECT id, user_id FROM community_comments WHERE id = $1 AND post_id = $2`,
        [rawParentId, postId]
      );
      if (!parentCheck.rows[0]) {
        res.status(404).json({ error: 'Parent comment not found.' });
        return;
      }
      parentId = rawParentId;
      parentAuthorId = parentCheck.rows[0].user_id;
    }

    const initials = makeInitials(user.displayName, user.username);
    const inserted = await pool.query<{ id: string; created_at: Date }>(
      `INSERT INTO community_comments (
        post_id, parent_id, user_id, author_name, author_handle,
        avatar_color, avatar_url, initials, body
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING id, created_at`,
      [postId, parentId, user.id, user.displayName, `@${user.username}`, user.avatarColor, user.avatarUrl, initials, body]
    );
    const commentId = inserted.rows[0].id;

    await pool.query(
      `INSERT INTO community_comment_votes (comment_id, user_id, value) VALUES ($1, $2, 1) ON CONFLICT DO NOTHING`,
      [commentId, user.id]
    );

    const xpGranted = await awardServerXp(user.id, 'forum_comment', `forum_comment:${commentId}`, 8);

    // Notify parent comment author (and/or post author) without duplicating if they are the same person
    if (parentAuthorId && parentAuthorId !== user.id) {
      void createNotification({
        recipientUserId: parentAuthorId,
        actorUserId: user.id,
        actorName: user.displayName,
        actorHandle: `@${user.username}`,
        type: 'reply_comment',
        title: `${user.displayName} replied to your comment`,
        body: body.slice(0, 140),
        countryId: post.country_id || 'world',
        postId,
      });
    }
    if (post.user_id && post.user_id !== user.id && post.user_id !== parentAuthorId) {
      void createNotification({
        recipientUserId: post.user_id,
        actorUserId: user.id,
        actorName: user.displayName,
        actorHandle: `@${user.username}`,
        type: 'reply_post',
        title: `${user.displayName} commented on "${(post.title || post.note || 'your post').slice(0, 60)}"`,
        body: body.slice(0, 140),
        countryId: post.country_id || 'world',
        postId,
      });
    }

    const commentAuthorCfgRes = await pool.query<{ avatar_config: ServerAvatarConfig | null }>(
      `SELECT avatar_config FROM users WHERE id = $1`,
      [user.id]
    );

    res.status(201).json({
      comment: {
        id: commentId,
        postId,
        parentId,
        author: user.displayName,
        handle: `@${user.username}`,
        avatarColor: user.avatarColor,
        avatarUrl: user.avatarUrl,
        avatarConfig: commentAuthorCfgRes.rows[0]?.avatar_config ?? null,
        initials,
        authorXp: user.totalXp + xpGranted,
        body,
        score: 1,
        userVote: 1 as const,
        isDeleted: false,
        isOwner: true,
        isOp: Boolean(post.user_id && post.user_id === user.id),
        isAccepted: false,
        timestamp: 'Just now',
        createdAt: inserted.rows[0].created_at.toISOString(),
        editedAt: null,
      },
      xpGranted,
    });
  } catch (err) {
    console.error('create comment error:', err);
    res.status(500).json({ error: 'Could not publish reply.' });
  }
});

app.post('/api/community/comments/:id/vote', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const commentId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(commentId)) {
      res.status(400).json({ error: 'Invalid comment ID.' });
      return;
    }

    const raw = req.body?.value;
    if (raw !== 1 && raw !== -1 && raw !== 0) {
      res.status(400).json({ error: 'Vote value must be 1, -1, or 0.' });
      return;
    }

    const commentRes = await pool.query<{
      id: string;
      post_id: string;
      country_id: string;
      user_id: string | null;
      body: string;
      seed_score: number;
      is_deleted: boolean;
    }>(
      `SELECT c.id, c.post_id, COALESCE(p.country_id, 'world') AS country_id, c.user_id, c.body, c.seed_score, c.is_deleted
       FROM community_comments c
       LEFT JOIN community_posts p ON p.id = c.post_id
       WHERE c.id = $1`,
      [commentId]
    );
    const comment = commentRes.rows[0];
    if (!comment || comment.is_deleted) {
      res.status(404).json({ error: 'Comment not found.' });
      return;
    }

    const existingRes = await pool.query<{ value: number }>(
      `SELECT value FROM community_comment_votes WHERE comment_id = $1 AND user_id = $2`,
      [commentId, userId]
    );
    const currentVote = existingRes.rows[0]?.value ?? 0;
    const nextVote: -1 | 0 | 1 = raw === currentVote ? 0 : raw;

    let voterXpGranted = 0;
    if (nextVote === 0) {
      await pool.query(`DELETE FROM community_comment_votes WHERE comment_id = $1 AND user_id = $2`, [commentId, userId]);
    } else {
      await pool.query(
        `INSERT INTO community_comment_votes (comment_id, user_id, value)
         VALUES ($1, $2, $3)
         ON CONFLICT (comment_id, user_id) DO UPDATE SET value = EXCLUDED.value`,
        [commentId, userId, nextVote]
      );
      if (nextVote === 1 && comment.user_id !== userId) {
        if (comment.user_id) {
          await awardServerXp(comment.user_id, 'upvote_received', `comment_upvote:${commentId}:${userId}`, 5);
          void createNotification({
            recipientUserId: comment.user_id,
            actorUserId: userId,
            actorName: req.user!.displayName,
            actorHandle: `@${req.user!.username}`,
            type: 'comment_upvote',
            title: `${req.user!.displayName} upvoted your reply`,
            body: comment.body.slice(0, 140),
            countryId: comment.country_id || 'world',
            postId: comment.post_id,
            dedupeKey: `comment_upvote:${commentId}:${userId}`,
          });
        }
        voterXpGranted = await awardServerXp(
          userId,
          'forum_helpful_voter',
          `helpful_comment:${commentId}:${userId}`,
          2
        );
      }
    }

    const sumRes = await pool.query<{ sum: string }>(
      `SELECT COALESCE(SUM(value), 0)::text AS sum FROM community_comment_votes WHERE comment_id = $1`,
      [commentId]
    );
    const score = comment.seed_score + Number(sumRes.rows[0]?.sum ?? 0);

    if (score <= AUTO_REMOVE_DOWNVOTE_THRESHOLD) {
      const { softDeleted } = await autoRemoveComment(
        commentId,
        comment.user_id,
        `Auto-removed at ${score} score (<= ${AUTO_REMOVE_DOWNVOTE_THRESHOLD} downvote threshold)`,
        score
      );
      res.json({
        commentId,
        score,
        userVote: nextVote,
        voterXpGranted,
        autoRemoved: true,
        softDeleted,
        removedReason: 'Reply removed by community moderation.',
      });
      return;
    }

    res.json({ commentId, score, userVote: nextVote, voterXpGranted, autoRemoved: false });
  } catch (err) {
    console.error('vote comment error:', err);
    res.status(500).json({ error: 'Could not update vote.' });
  }
});

app.patch('/api/community/comments/:id', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const commentId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(commentId)) {
      res.status(400).json({ error: 'Invalid comment ID.' });
      return;
    }

    const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
    if (body.length < 1 || body.length > 1500) {
      res.status(400).json({ error: 'Reply must be 1–1,500 characters.' });
      return;
    }

    const editCommentMod = checkContentModeration([{ label: 'reply', text: body }]);
    if (!editCommentMod.allowed) {
      res.status(400).json({ error: editCommentMod.reason, code: 'MODERATION_BLOCKED' });
      return;
    }

    const existingRes = await pool.query<{
      id: string;
      user_id: string | null;
      is_deleted: boolean;
      created_at: Date;
    }>(`SELECT id, user_id, is_deleted, created_at FROM community_comments WHERE id = $1`, [commentId]);
    const existing = existingRes.rows[0];
    if (!existing || existing.is_deleted) {
      res.status(404).json({ error: 'Comment not found.' });
      return;
    }
    if (existing.user_id !== userId) {
      res.status(403).json({ error: 'You can only edit your own replies.' });
      return;
    }
    if (Date.now() - existing.created_at.getTime() > EDIT_WINDOW_MS) {
      res.status(403).json({
        error: 'Edit window expired — replies can only be edited within 15 minutes of posting.',
      });
      return;
    }

    const updated = await pool.query<{ edited_at: Date }>(
      `UPDATE community_comments
       SET body = $2, edited_at = NOW()
       WHERE id = $1
       RETURNING edited_at`,
      [commentId, body]
    );

    res.json({
      comment: {
        id: commentId,
        body,
        editedAt: updated.rows[0].edited_at.toISOString(),
      },
    });
  } catch (err) {
    console.error('edit comment error:', err);
    res.status(500).json({ error: 'Could not update reply.' });
  }
});

app.delete('/api/community/comments/:id', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const commentId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(commentId)) {
      res.status(400).json({ error: 'Invalid comment ID.' });
      return;
    }

    const ownerCheck = await pool.query<{ id: string }>(
      `SELECT id FROM community_comments WHERE id = $1 AND user_id = $2`,
      [commentId, userId]
    );
    if (!ownerCheck.rows[0]) {
      res.status(404).json({ error: 'Comment not found or not yours.' });
      return;
    }

    const childrenRes = await pool.query<{ cnt: string }>(
      `SELECT COUNT(*)::text AS cnt FROM community_comments WHERE parent_id = $1`,
      [commentId]
    );
    const hasChildren = Number(childrenRes.rows[0]?.cnt ?? 0) > 0;

    if (hasChildren) {
      await pool.query(
        `UPDATE community_comments SET is_deleted = TRUE, body = '[deleted]' WHERE id = $1`,
        [commentId]
      );
      res.json({ ok: true, id: commentId, softDeleted: true });
    } else {
      await pool.query(`DELETE FROM community_comments WHERE id = $1`, [commentId]);
      res.json({ ok: true, id: commentId, softDeleted: false });
    }
  } catch (err) {
    console.error('delete comment error:', err);
    res.status(500).json({ error: 'Could not delete comment.' });
  }
});

/* ---------------- G/ Community Memberships (Join / Leave) ---------------- */
app.post('/api/community/memberships/:countryId', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const countryId = sanitizeCountryId(req.params.countryId);

    const existing = await pool.query(
      `DELETE FROM community_memberships WHERE user_id = $1 AND country_id = $2 RETURNING country_id`,
      [userId, countryId]
    );

    let joined = false;
    let xpGranted = 0;
    if (existing.rowCount === 0) {
      await pool.query(
        `INSERT INTO community_memberships (user_id, country_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
        [userId, countryId]
      );
      joined = true;
      xpGranted = await awardServerXp(userId, 'forum_join_community', `join:${countryId}`, 10);
    }

    const countRes = await pool.query<{ cnt: string }>(
      `SELECT COUNT(*)::text AS cnt FROM community_memberships WHERE country_id = $1`,
      [countryId]
    );

    res.json({
      countryId,
      joined,
      memberCount: Number(countRes.rows[0]?.cnt ?? 0),
      xpGranted,
    });
  } catch (err) {
    console.error('membership error:', err);
    res.status(500).json({ error: 'Could not update community membership.' });
  }
});

/* ---------------- Mark / Unmark Best Answer (+60 XP to author) ---------------- */
app.post('/api/community/posts/:id/accept/:commentId', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const postId = typeof req.params.id === 'string' ? req.params.id : '';
    const commentId = typeof req.params.commentId === 'string' ? req.params.commentId : '';
    if (!/^[0-9a-f-]{36}$/i.test(postId) || !/^[0-9a-f-]{36}$/i.test(commentId)) {
      res.status(400).json({ error: 'Invalid post or comment ID.' });
      return;
    }

    const postRes = await pool.query<{
      id: string;
      user_id: string | null;
      country_id: string;
      title: string;
      accepted_comment_id: string | null;
    }>(`SELECT id, user_id, country_id, title, accepted_comment_id FROM community_posts WHERE id = $1`, [postId]);
    const post = postRes.rows[0];
    if (!post) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    if (post.user_id !== userId) {
      res.status(403).json({ error: 'Only the post author can mark the Best Answer.' });
      return;
    }

    const commentRes = await pool.query<{
      id: string;
      user_id: string | null;
      is_deleted: boolean;
    }>(
      `SELECT id, user_id, is_deleted FROM community_comments WHERE id = $1 AND post_id = $2`,
      [commentId, postId]
    );
    const comment = commentRes.rows[0];
    if (!comment || comment.is_deleted) {
      res.status(404).json({ error: 'Reply not found on this post.' });
      return;
    }
    if (comment.user_id && comment.user_id === userId) {
      res.status(400).json({ error: 'You cannot mark your own reply as the Best Answer.' });
      return;
    }

    const nextAccepted = post.accepted_comment_id === commentId ? null : commentId;
    await pool.query(`UPDATE community_posts SET accepted_comment_id = $2 WHERE id = $1`, [
      postId,
      nextAccepted,
    ]);

    let xpGrantedToAuthor = 0;
    if (nextAccepted && comment.user_id) {
      xpGrantedToAuthor = await awardServerXp(
        comment.user_id,
        'accepted_answer',
        `accepted_answer:${postId}:${comment.user_id}`,
        60
      );
      void createNotification({
        recipientUserId: comment.user_id,
        actorUserId: userId,
        actorName: req.user!.displayName,
        actorHandle: `@${req.user!.username}`,
        type: 'best_answer',
        title: `Your reply was marked Best Answer (+60 XP)!`,
        body: post.title ? `On "${post.title.slice(0, 90)}"` : 'Marked as Best Answer by the post author.',
        countryId: post.country_id || 'world',
        postId,
        dedupeKey: `best_answer:${postId}:${commentId}`,
      });
    }

    res.json({ postId, acceptedCommentId: nextAccepted, xpGrantedToAuthor });
  } catch (err) {
    console.error('accept answer error:', err);
    res.status(500).json({ error: 'Could not update Best Answer.' });
  }
});

/* ---------------- Public Clickable Explorer Profile ---------------- */
app.get('/api/users/:username', async (req: Request, res: Response) => {
  try {
    const raw = typeof req.params.username === 'string' ? req.params.username : '';
    const cleanUsername = raw.trim().replace(/^@/, '').toLowerCase();
    if (!cleanUsername || cleanUsername.length > 40) {
      res.status(400).json({ error: 'Invalid username.' });
      return;
    }

    const viewerId = req.user?.id ?? null;

    const userRes = await pool.query<{
      id: string;
      username: string;
      display_name: string;
      bio: string;
      home_flag: string;
      avatar_color: string;
      avatar_url: string | null;
      avatar_config: ServerAvatarConfig | null;
      unlocked_count: number;
      quest_xp: number;
      extra_xp: number;
      total_xp: number;
      created_at: Date;
    }>(
      `SELECT id, username, display_name, bio, home_flag, avatar_color, avatar_url, avatar_config,
              unlocked_count, quest_xp, extra_xp, total_xp, created_at
       FROM users
       WHERE LOWER(username) = $1`,
      [cleanUsername]
    );

    const dbUser = userRes.rows[0];
    if (dbUser) {
      const isSelf = Boolean(viewerId && viewerId === dbUser.id);
      const startOfUtcDay = new Date();
      startOfUtcDay.setUTCHours(0, 0, 0, 0);

      const [rankRes, xpBySourceRes, todayXpRes, recentXpRes, postsRes, commentsRes, membershipsRes, statsRes] =
        await Promise.all([
          pool.query<{ rank: string }>(
            `SELECT (COUNT(*) + 1)::text AS rank
             FROM users
             WHERE total_xp > $1 OR (total_xp = $1 AND unlocked_count > $2)`,
            [dbUser.total_xp, dbUser.unlocked_count]
          ),
          pool.query<{ source: string; total: string }>(
            `SELECT source, COALESCE(SUM(xp), 0)::text AS total
             FROM xp_events
             WHERE user_id = $1
             GROUP BY source`,
            [dbUser.id]
          ),
          isSelf
            ? pool.query<{ source: string; total: string }>(
                `SELECT source, COALESCE(SUM(xp), 0)::text AS total
                 FROM xp_events
                 WHERE user_id = $1 AND ts >= $2
                 GROUP BY source`,
                [dbUser.id, startOfUtcDay.getTime()]
              )
            : Promise.resolve({ rows: [] as { source: string; total: string }[] }),
          isSelf
            ? pool.query<{ event_key: string; source: string; xp: number; ts: string }>(
                `SELECT event_key, source, xp, ts::text AS ts
                 FROM xp_events
                 WHERE user_id = $1
                 ORDER BY ts DESC
                 LIMIT 60`,
                [dbUser.id]
              )
            : Promise.resolve({ rows: [] as { event_key: string; source: string; xp: number; ts: string }[] }),
          pool.query<{
            id: string;
            country_id: string;
            community_slug: string;
            title: string;
            flair: string;
            monument_id: string;
            monument_name: string;
            country_flag: string;
            country_name: string;
            note: string;
            seed_likes: number;
            accepted_comment_id: string | null;
            vote_sum: string;
            comment_count: string;
            created_at: Date;
          }>(
            `SELECT p.id, p.country_id, p.community_slug, p.title, p.flair,
                    p.monument_id, p.monument_name, p.country_flag, p.country_name,
                    p.note, p.seed_likes, p.accepted_comment_id, p.created_at,
                    COALESCE((SELECT SUM(v.value) FROM community_post_votes v WHERE v.post_id = p.id), 0)::text AS vote_sum,
                    (SELECT COUNT(*)::text FROM community_comments c WHERE c.post_id = p.id AND c.is_deleted = FALSE) AS comment_count
             FROM community_posts p
             WHERE p.user_id = $1
             ORDER BY p.created_at DESC
             LIMIT 25`,
            [dbUser.id]
          ),
          pool.query<{
            id: string;
            post_id: string;
            post_title: string;
            post_country_id: string;
            post_accepted_id: string | null;
            body: string;
            seed_score: number;
            vote_sum: string;
            created_at: Date;
          }>(
            `SELECT c.id, c.post_id, p.title AS post_title, p.country_id AS post_country_id,
                    p.accepted_comment_id AS post_accepted_id,
                    c.body, c.seed_score, c.created_at,
                    COALESCE((SELECT SUM(v.value) FROM community_comment_votes v WHERE v.comment_id = c.id), 0)::text AS vote_sum
             FROM community_comments c
             JOIN community_posts p ON p.id = c.post_id
             WHERE c.user_id = $1 AND c.is_deleted = FALSE
             ORDER BY c.created_at DESC
             LIMIT 25`,
            [dbUser.id]
          ),
          pool.query<{ country_id: string }>(
            `SELECT country_id FROM community_memberships WHERE user_id = $1 ORDER BY created_at DESC`,
            [dbUser.id]
          ),
          pool.query<{
            post_count: string;
            post_karma: string;
            comment_count: string;
            comment_karma: string;
            accepted_count: string;
            countries_posted: string;
          }>(
            `SELECT
              (SELECT COUNT(*)::text FROM community_posts WHERE user_id = $1) AS post_count,
              (SELECT COALESCE(SUM(p.seed_likes + COALESCE((SELECT SUM(v.value) FROM community_post_votes v WHERE v.post_id = p.id), 0)), 0)::text
               FROM community_posts p WHERE p.user_id = $1) AS post_karma,
              (SELECT COUNT(*)::text FROM community_comments WHERE user_id = $1 AND is_deleted = FALSE) AS comment_count,
              (SELECT COALESCE(SUM(c.seed_score + COALESCE((SELECT SUM(v.value) FROM community_comment_votes v WHERE v.comment_id = c.id), 0)), 0)::text
               FROM community_comments c WHERE c.user_id = $1 AND c.is_deleted = FALSE) AS comment_karma,
              (SELECT COUNT(*)::text FROM community_posts p
               JOIN community_comments c ON c.id = p.accepted_comment_id
               WHERE c.user_id = $1 AND c.is_deleted = FALSE) AS accepted_count,
              (SELECT COUNT(DISTINCT country_id)::text FROM community_posts WHERE user_id = $1 AND country_id <> 'world') AS countries_posted`,
            [dbUser.id]
          ),
        ]);

      const sourceTotals: Record<string, number> = {};
      for (const r of xpBySourceRes.rows) sourceTotals[r.source] = Number(r.total);
      const todayXpBySource: Record<string, number> = {};
      for (const r of todayXpRes.rows) todayXpBySource[r.source] = Number(r.total);

      const forumXpBreakdown = {
        posts: sourceTotals.forum_post ?? 0,
        pioneer: sourceTotals.forum_first_country_post ?? 0,
        comments: sourceTotals.forum_comment ?? 0,
        upvotesReceived: sourceTotals.upvote_received ?? 0,
        acceptedAnswers: sourceTotals.accepted_answer ?? 0,
        helpfulVotes: sourceTotals.forum_helpful_voter ?? 0,
        communitiesJoined: sourceTotals.forum_join_community ?? 0,
        dailyVisits: sourceTotals.daily_visit ?? 0,
      };
      const forumXp = Object.values(forumXpBreakdown).reduce((a, b) => a + b, 0);
      const st = statsRes.rows[0];
      const postKarma = Number(st?.post_karma ?? 0);
      const commentKarma = Number(st?.comment_karma ?? 0);
      const pioneerCount = Math.round((sourceTotals.forum_first_country_post ?? 0) / 40);

      res.json({
        profile: {
          id: dbUser.id,
          username: dbUser.username,
          handle: `@${dbUser.username}`,
          displayName: dbUser.display_name,
          bio: dbUser.bio ?? '',
          homeFlag: dbUser.home_flag,
          avatarColor: dbUser.avatar_color,
          avatarUrl: dbUser.avatar_url,
          avatarConfig: dbUser.avatar_config ?? null,
          initials: makeInitials(dbUser.display_name, dbUser.username),
          memberSince: dbUser.created_at.toISOString(),
          isSelf,
          isAmbassador: false,
          globalRank: Number(rankRes.rows[0]?.rank ?? 1),
          totalXp: dbUser.total_xp,
          badgeXp: dbUser.unlocked_count * XP_PER_BADGE,
          questXp: dbUser.quest_xp,
          extraXp: dbUser.extra_xp,
          forumXp,
          forumXpBreakdown,
          unlockedCount: dbUser.unlocked_count,
          karma: postKarma + commentKarma,
          stats: {
            postCount: Number(st?.post_count ?? 0),
            commentCount: Number(st?.comment_count ?? 0),
            acceptedAnswerCount: Number(st?.accepted_count ?? 0),
            pioneerCount,
            joinedCommunitiesCount: membershipsRes.rows.length,
            countriesPostedCount: Number(st?.countries_posted ?? 0),
          },
          joinedCommunities: membershipsRes.rows.map((r) => r.country_id),
          recentPosts: postsRes.rows.map((p) => {
            const score = p.seed_likes + Number(p.vote_sum ?? 0);
            return {
              id: p.id,
              countryId: p.country_id || 'world',
              communitySlug: p.community_slug || 'world',
              title: p.title || p.note.slice(0, 80),
              flair: p.flair || 'Sighting',
              monumentId: p.monument_id,
              monumentName: p.monument_name,
              countryFlag: p.country_flag,
              countryName: p.country_name,
              note: p.note,
              score,
              commentCount: Number(p.comment_count ?? 0),
              hasAcceptedAnswer: Boolean(p.accepted_comment_id),
              timestamp: formatRelativeTime(p.created_at),
              createdAt: p.created_at.toISOString(),
            };
          }),
          recentComments: commentsRes.rows.map((c) => ({
            id: c.id,
            postId: c.post_id,
            postTitle: c.post_title,
            countryId: c.post_country_id || 'world',
            body: c.body,
            score: c.seed_score + Number(c.vote_sum ?? 0),
            isAccepted: Boolean(c.post_accepted_id && c.post_accepted_id === c.id),
            timestamp: formatRelativeTime(c.created_at),
            createdAt: c.created_at.toISOString(),
          })),
          recentXpEvents: isSelf
            ? recentXpRes.rows.map((e) => ({
                key: e.event_key,
                source: e.source,
                xp: e.xp,
                ts: Number(e.ts),
              }))
            : [],
          todayXpBySource: isSelf ? todayXpBySource : {},
        },
      });
      return;
    }

    // Fallback: community ambassadors / seeded explorers so every clickable handle works seamlessly
    const handleLookup = `@${cleanUsername}`;
    const [ambPostsRes, ambCommentsRes] = await Promise.all([
      pool.query<{
        id: string;
        author_name: string;
        avatar_color: string;
        initials: string;
        country_id: string;
        community_slug: string;
        title: string;
        flair: string;
        monument_id: string;
        monument_name: string;
        country_flag: string;
        country_name: string;
        note: string;
        seed_likes: number;
        accepted_comment_id: string | null;
        vote_sum: string;
        comment_count: string;
        created_at: Date;
      }>(
        `SELECT p.id, p.author_name, p.avatar_color, p.initials,
                p.country_id, p.community_slug, p.title, p.flair,
                p.monument_id, p.monument_name, p.country_flag, p.country_name,
                p.note, p.seed_likes, p.accepted_comment_id, p.created_at,
                COALESCE((SELECT SUM(v.value) FROM community_post_votes v WHERE v.post_id = p.id), 0)::text AS vote_sum,
                (SELECT COUNT(*)::text FROM community_comments c WHERE c.post_id = p.id AND c.is_deleted = FALSE) AS comment_count
         FROM community_posts p
         WHERE LOWER(p.author_handle) = $1
         ORDER BY p.created_at DESC
         LIMIT 25`,
        [handleLookup]
      ),
      pool.query<{
        id: string;
        author_name: string;
        avatar_color: string;
        initials: string;
        post_id: string;
        post_title: string;
        post_country_id: string;
        post_accepted_id: string | null;
        body: string;
        seed_score: number;
        vote_sum: string;
        created_at: Date;
      }>(
        `SELECT c.id, c.author_name, c.avatar_color, c.initials,
                c.post_id, p.title AS post_title, p.country_id AS post_country_id,
                p.accepted_comment_id AS post_accepted_id,
                c.body, c.seed_score, c.created_at,
                COALESCE((SELECT SUM(v.value) FROM community_comment_votes v WHERE v.comment_id = c.id), 0)::text AS vote_sum
         FROM community_comments c
         JOIN community_posts p ON p.id = c.post_id
         WHERE LOWER(c.author_handle) = $1 AND c.is_deleted = FALSE
         ORDER BY c.created_at DESC
         LIMIT 25`,
        [handleLookup]
      ),
    ]);

    const amb = AMBASSADOR_PROFILES[cleanUsername];
    if (!amb && ambPostsRes.rows.length === 0 && ambCommentsRes.rows.length === 0) {
      res.status(404).json({ error: 'Explorer profile not found.' });
      return;
    }

    const firstRow = ambPostsRes.rows[0] ?? ambCommentsRes.rows[0];
    const displayName = amb?.displayName ?? firstRow?.author_name ?? cleanUsername;
    const avatarColor = amb?.avatarColor ?? firstRow?.avatar_color ?? '#38bdf8';
    const postKarma = ambPostsRes.rows.reduce((sum, p) => sum + p.seed_likes + Number(p.vote_sum ?? 0), 0);
    const commentKarma = ambCommentsRes.rows.reduce((sum, c) => sum + c.seed_score + Number(c.vote_sum ?? 0), 0);
    const totalKarma = postKarma + commentKarma;
    const forumXpBreakdown = {
      posts: ambPostsRes.rows.length * 25,
      pioneer: ambPostsRes.rows.length * 40,
      comments: ambCommentsRes.rows.length * 8,
      upvotesReceived: totalKarma * 5,
      acceptedAnswers: 0,
      helpfulVotes: 20,
      communitiesJoined: (amb?.joinedCommunities.length ?? 1) * 10,
      dailyVisits: 70,
    };
    const forumXp = Object.values(forumXpBreakdown).reduce((a, b) => a + b, 0);
    const unlockedCount = amb?.unlockedCount ?? 12;
    const badgeXp = unlockedCount * XP_PER_BADGE;
    const totalXp = Math.max(amb?.baseXp ?? 0, badgeXp + forumXp);
    const countriesSet = new Set(
      ambPostsRes.rows.map((p) => p.country_id).filter((id) => id && id !== 'world')
    );

    res.json({
      profile: {
        id: `ambassador:${cleanUsername}`,
        username: cleanUsername,
        handle: `@${cleanUsername}`,
        displayName,
        bio: amb?.bio ?? 'Voxel Globe Explorer sharing landmarks and travel notes across Earth.',
        homeFlag: amb?.homeFlag ?? ambPostsRes.rows[0]?.country_flag ?? '🌍',
        avatarColor,
        avatarUrl: null,
        avatarConfig: null,
        initials: firstRow?.initials ?? makeInitials(displayName, cleanUsername),
        memberSince: new Date(Date.now() - 30 * 86_400_000).toISOString(),
        isSelf: false,
        isAmbassador: true,
        globalRank: null,
        totalXp,
        badgeXp,
        questXp: Math.max(0, totalXp - badgeXp - forumXp),
        extraXp: forumXp,
        forumXp,
        forumXpBreakdown,
        unlockedCount,
        karma: totalKarma,
        stats: {
          postCount: ambPostsRes.rows.length,
          commentCount: ambCommentsRes.rows.length,
          acceptedAnswerCount: 0,
          pioneerCount: countriesSet.size,
          joinedCommunitiesCount: amb?.joinedCommunities.length ?? countriesSet.size,
          countriesPostedCount: countriesSet.size,
        },
        joinedCommunities: amb?.joinedCommunities ?? Array.from(countriesSet),
        recentPosts: ambPostsRes.rows.map((p) => ({
          id: p.id,
          countryId: p.country_id || 'world',
          communitySlug: p.community_slug || 'world',
          title: p.title || p.note.slice(0, 80),
          flair: p.flair || 'Sighting',
          monumentId: p.monument_id,
          monumentName: p.monument_name,
          countryFlag: p.country_flag,
          countryName: p.country_name,
          note: p.note,
          score: p.seed_likes + Number(p.vote_sum ?? 0),
          commentCount: Number(p.comment_count ?? 0),
          hasAcceptedAnswer: Boolean(p.accepted_comment_id),
          timestamp: formatRelativeTime(p.created_at),
          createdAt: p.created_at.toISOString(),
        })),
        recentComments: ambCommentsRes.rows.map((c) => ({
          id: c.id,
          postId: c.post_id,
          postTitle: c.post_title,
          countryId: c.post_country_id || 'world',
          body: c.body,
          score: c.seed_score + Number(c.vote_sum ?? 0),
          isAccepted: Boolean(c.post_accepted_id && c.post_accepted_id === c.id),
          timestamp: formatRelativeTime(c.created_at),
          createdAt: c.created_at.toISOString(),
        })),
        recentXpEvents: [],
        todayXpBySource: {},
      },
    });
  } catch (err) {
    console.error('get user profile error:', err);
    res.status(500).json({ error: 'Could not load explorer profile.' });
  }
});

/* ---------------- Landmark Reviews & Voxel Cube Ratings ---------------- */
app.get('/api/landmarks/:monumentId/reviews', async (req: Request, res: Response) => {
  try {
    const viewerId = req.user?.id ?? null;
    const monumentId = typeof req.params.monumentId === 'string' ? req.params.monumentId.trim() : '';
    if (!monumentId || monumentId.length > 100 || !/^[a-z0-9_-]+$/i.test(monumentId)) {
      res.status(400).json({ error: 'Invalid landmark ID.' });
      return;
    }

    const rawSort = typeof req.query.sort === 'string' ? req.query.sort.trim().toLowerCase() : 'top';
    const sort = rawSort === 'new' ? 'new' : 'top';

    const rows = await pool.query<{
      id: string;
      monument_id: string;
      user_id: string;
      rating: number;
      body: string;
      created_at: Date;
      updated_at: Date;
      username: string;
      display_name: string;
      home_flag: string;
      avatar_color: string;
      avatar_url: string | null;
      avatar_config: ServerAvatarConfig | null;
      total_xp: number;
      vote_sum: string;
      user_vote: number;
    }>(
      `SELECT r.id, r.monument_id, r.user_id, r.rating, r.body, r.created_at, r.updated_at,
              u.username, u.display_name, u.home_flag, u.avatar_color, u.avatar_url, u.avatar_config, u.total_xp,
              COALESCE((SELECT SUM(v.value) FROM landmark_review_votes v WHERE v.review_id = r.id), 0)::text AS vote_sum,
              COALESCE((SELECT v.value FROM landmark_review_votes v WHERE v.review_id = r.id AND v.user_id = $2::uuid), 0) AS user_vote
       FROM landmark_reviews r
       JOIN users u ON u.id = r.user_id
       WHERE r.monument_id = $1
       ORDER BY r.created_at DESC
       LIMIT 100`,
      [monumentId, viewerId]
    );

    const distribution: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let ratingSum = 0;
    let userReviewId: string | null = null;

    const mapped = rows.rows.map((r) => {
      const clampedRating = Math.max(1, Math.min(5, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
      distribution[clampedRating] += 1;
      ratingSum += clampedRating;
      const isOwner = Boolean(viewerId && r.user_id === viewerId);
      if (isOwner) userReviewId = r.id;
      const score = Number(r.vote_sum ?? 0);
      const wasEdited = r.updated_at.getTime() - r.created_at.getTime() > 2000;
      return {
        id: r.id,
        monumentId: r.monument_id,
        author: r.display_name,
        handle: `@${r.username}`,
        homeFlag: r.home_flag,
        avatarColor: r.avatar_color,
        avatarUrl: r.avatar_url,
        avatarConfig: r.avatar_config ?? null,
        initials: makeInitials(r.display_name, r.username),
        authorXp: r.total_xp,
        rating: clampedRating,
        body: r.body,
        score,
        userVote: (r.user_vote === 1 ? 1 : r.user_vote === -1 ? -1 : 0) as -1 | 0 | 1,
        isOwner,
        timestamp: formatRelativeTime(r.created_at),
        createdAt: r.created_at.toISOString(),
        editedAt: wasEdited ? r.updated_at.toISOString() : null,
        _createdMs: r.created_at.getTime(),
      };
    });

    if (sort === 'top') {
      mapped.sort((a, b) => b.score - a.score || b._createdMs - a._createdMs);
    }

    const totalCount = mapped.length;
    const averageRating = totalCount > 0 ? Math.round((ratingSum / totalCount) * 10) / 10 : 0;

    res.json({
      summary: { averageRating, totalCount, distribution },
      userReviewId,
      reviews: mapped.map(({ _createdMs: _c, ...rest }) => rest),
    });
  } catch (err) {
    console.error('list landmark reviews error:', err);
    res.status(500).json({ error: 'Could not load landmark reviews.' });
  }
});

app.post('/api/landmarks/:monumentId/reviews', requireAuth, commentLimiter, async (req: Request, res: Response) => {
  try {
    const user = req.user!;
    const monumentId = typeof req.params.monumentId === 'string' ? req.params.monumentId.trim() : '';
    if (!monumentId || monumentId.length > 100 || !/^[a-z0-9_-]+$/i.test(monumentId)) {
      res.status(400).json({ error: 'Invalid landmark ID.' });
      return;
    }

    const rawRating = Number(req.body?.rating);
    if (!Number.isInteger(rawRating) || rawRating < 1 || rawRating > 5) {
      res.status(400).json({ error: 'Rating must be between 1 and 5 voxel cubes.' });
      return;
    }

    const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
    if (body.length < 3 || body.length > 600) {
      res.status(400).json({ error: 'Review must be 3–600 characters.' });
      return;
    }

    const cooldownMsg = await checkUserModerationCooldown(user.id);
    if (cooldownMsg) {
      res.status(429).json({ error: cooldownMsg, code: 'MODERATION_COOLDOWN' });
      return;
    }

    const reviewMod = checkContentModeration([{ label: 'review', text: body }], {
      allowLinks: false,
    });
    if (!reviewMod.allowed) {
      await logModerationAction('review', 'blocked', user.id, 'blocked_submit', reviewMod.category ?? 'policy');
      res.status(400).json({ error: reviewMod.reason, code: 'MODERATION_BLOCKED' });
      return;
    }

    // Verify user has actually collected this landmark's badge!
    const userCheck = await pool.query<{
      unlocked_monuments: string[];
      avatar_config: ServerAvatarConfig | null;
    }>(`SELECT unlocked_monuments, avatar_config FROM users WHERE id = $1`, [user.id]);
    const unlockedList = Array.isArray(userCheck.rows[0]?.unlocked_monuments)
      ? userCheck.rows[0].unlocked_monuments
      : [];
    if (!unlockedList.includes(monumentId)) {
      res.status(403).json({
        error: 'Collect this landmark’s badge first to write a verified Explorer Review.',
      });
      return;
    }

    const existingRes = await pool.query<{ id: string }>(
      `SELECT id FROM landmark_reviews WHERE monument_id = $1 AND user_id = $2`,
      [monumentId, user.id]
    );
    const isUpdate = Boolean(existingRes.rows[0]);

    const upserted = await pool.query<{ id: string; created_at: Date; updated_at: Date }>(
      `INSERT INTO landmark_reviews (monument_id, user_id, rating, body)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (monument_id, user_id)
       DO UPDATE SET rating = EXCLUDED.rating, body = EXCLUDED.body, updated_at = NOW()
       RETURNING id, created_at, updated_at`,
      [monumentId, user.id, rawRating, body]
    );
    const reviewId = upserted.rows[0].id;

    if (!isUpdate) {
      await pool.query(
        `INSERT INTO landmark_review_votes (review_id, user_id, value) VALUES ($1, $2, 1) ON CONFLICT DO NOTHING`,
        [reviewId, user.id]
      );
    }

    const xpGranted = await awardServerXp(
      user.id,
      'landmark_review',
      `landmark_review:${monumentId}`,
      20
    );

    const voteSumRes = await pool.query<{ sum: string; user_vote: number }>(
      `SELECT COALESCE(SUM(value), 0)::text AS sum,
              COALESCE((SELECT value FROM landmark_review_votes WHERE review_id = $1 AND user_id = $2), 0) AS user_vote
       FROM landmark_review_votes WHERE review_id = $1`,
      [reviewId, user.id]
    );
    const score = Number(voteSumRes.rows[0]?.sum ?? 1);
    const userVote = (voteSumRes.rows[0]?.user_vote === 1 ? 1 : voteSumRes.rows[0]?.user_vote === -1 ? -1 : 0) as -1 | 0 | 1;
    const wasEdited = upserted.rows[0].updated_at.getTime() - upserted.rows[0].created_at.getTime() > 2000;

    res.status(isUpdate ? 200 : 201).json({
      review: {
        id: reviewId,
        monumentId,
        author: user.displayName,
        handle: `@${user.username}`,
        homeFlag: user.homeFlag,
        avatarColor: user.avatarColor,
        avatarUrl: user.avatarUrl,
        avatarConfig: userCheck.rows[0]?.avatar_config ?? null,
        initials: makeInitials(user.displayName, user.username),
        authorXp: user.totalXp + xpGranted,
        rating: rawRating as 1 | 2 | 3 | 4 | 5,
        body,
        score,
        userVote,
        isOwner: true,
        timestamp: isUpdate ? formatRelativeTime(upserted.rows[0].created_at) : 'Just now',
        createdAt: upserted.rows[0].created_at.toISOString(),
        editedAt: wasEdited ? upserted.rows[0].updated_at.toISOString() : null,
      },
      xpGranted,
      isUpdate,
    });
  } catch (err) {
    console.error('upsert landmark review error:', err);
    res.status(500).json({ error: 'Could not publish your review.' });
  }
});

app.post('/api/landmarks/reviews/:id/vote', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const reviewId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(reviewId)) {
      res.status(400).json({ error: 'Invalid review ID.' });
      return;
    }

    const raw = req.body?.value;
    if (raw !== 1 && raw !== -1 && raw !== 0) {
      res.status(400).json({ error: 'Vote value must be 1, -1, or 0.' });
      return;
    }

    const reviewRes = await pool.query<{ id: string; user_id: string; monument_id: string; body: string }>(
      `SELECT id, user_id, monument_id, body FROM landmark_reviews WHERE id = $1`,
      [reviewId]
    );
    const review = reviewRes.rows[0];
    if (!review) {
      res.status(404).json({ error: 'Review not found.' });
      return;
    }

    const existingRes = await pool.query<{ value: number }>(
      `SELECT value FROM landmark_review_votes WHERE review_id = $1 AND user_id = $2`,
      [reviewId, userId]
    );
    const currentVote = existingRes.rows[0]?.value ?? 0;
    const nextVote: -1 | 0 | 1 = raw === currentVote ? 0 : raw;

    let voterXpGranted = 0;
    if (nextVote === 0) {
      await pool.query(`DELETE FROM landmark_review_votes WHERE review_id = $1 AND user_id = $2`, [
        reviewId,
        userId,
      ]);
    } else {
      await pool.query(
        `INSERT INTO landmark_review_votes (review_id, user_id, value)
         VALUES ($1, $2, $3)
         ON CONFLICT (review_id, user_id) DO UPDATE SET value = EXCLUDED.value`,
        [reviewId, userId, nextVote]
      );
      if (nextVote === 1 && review.user_id !== userId) {
        await awardServerXp(review.user_id, 'upvote_received', `review_upvote:${reviewId}:${userId}`, 5);
        void createNotification({
          recipientUserId: review.user_id,
          actorUserId: userId,
          actorName: req.user!.displayName,
          actorHandle: `@${req.user!.username}`,
          type: 'review_upvote',
          title: `${req.user!.displayName} upvoted your landmark review`,
          body: review.body.slice(0, 140),
          monumentId: review.monument_id,
          dedupeKey: `review_upvote:${reviewId}:${userId}`,
        });
        voterXpGranted = await awardServerXp(
          userId,
          'forum_helpful_voter',
          `helpful_review:${reviewId}:${userId}`,
          2
        );
      }
    }

    const sumRes = await pool.query<{ sum: string }>(
      `SELECT COALESCE(SUM(value), 0)::text AS sum FROM landmark_review_votes WHERE review_id = $1`,
      [reviewId]
    );
    const score = Number(sumRes.rows[0]?.sum ?? 0);

    if (score <= AUTO_REMOVE_DOWNVOTE_THRESHOLD) {
      await autoRemoveReview(
        reviewId,
        review.user_id,
        `Auto-removed at ${score} score (<= ${AUTO_REMOVE_DOWNVOTE_THRESHOLD} downvote threshold)`,
        score
      );
      res.json({
        reviewId,
        score,
        userVote: nextVote,
        voterXpGranted,
        autoRemoved: true,
        removedReason: 'Review removed by community moderation.',
      });
      return;
    }

    res.json({
      reviewId,
      score,
      userVote: nextVote,
      voterXpGranted,
      autoRemoved: false,
    });
  } catch (err) {
    console.error('vote landmark review error:', err);
    res.status(500).json({ error: 'Could not update vote.' });
  }
});

/* ---------------- Community Reporting (3 unique reports -> auto-remove) ---------------- */
app.post('/api/community/report', requireAuth, commentLimiter, async (req: Request, res: Response) => {
  try {
    const reporterId = req.user!.id;
    const targetType =
      req.body?.targetType === 'post' ||
      req.body?.targetType === 'comment' ||
      req.body?.targetType === 'review'
        ? (req.body.targetType as 'post' | 'comment' | 'review')
        : null;
    const targetId = typeof req.body?.targetId === 'string' ? req.body.targetId.trim() : '';
    const reason =
      typeof req.body?.reason === 'string' && ALLOWED_REPORT_REASONS.has(req.body.reason.trim())
        ? req.body.reason.trim()
        : null;
    const details = typeof req.body?.details === 'string' ? req.body.details.trim().slice(0, 300) : '';

    if (!targetType || !/^[0-9a-f-]{36}$/i.test(targetId) || !reason) {
      res.status(400).json({ error: 'Please select a valid report reason.' });
      return;
    }

    let authorUserId: string | null = null;
    if (targetType === 'post') {
      const r = await pool.query<{ id: string; user_id: string | null }>(
        `SELECT id, user_id FROM community_posts WHERE id = $1`,
        [targetId]
      );
      if (!r.rows[0]) {
        res.status(404).json({ error: 'Post not found.' });
        return;
      }
      authorUserId = r.rows[0].user_id;
    } else if (targetType === 'comment') {
      const r = await pool.query<{ id: string; user_id: string | null; is_deleted: boolean }>(
        `SELECT id, user_id, is_deleted FROM community_comments WHERE id = $1`,
        [targetId]
      );
      if (!r.rows[0] || r.rows[0].is_deleted) {
        res.status(404).json({ error: 'Reply not found.' });
        return;
      }
      authorUserId = r.rows[0].user_id;
    } else {
      const r = await pool.query<{ id: string; user_id: string }>(
        `SELECT id, user_id FROM landmark_reviews WHERE id = $1`,
        [targetId]
      );
      if (!r.rows[0]) {
        res.status(404).json({ error: 'Review not found.' });
        return;
      }
      authorUserId = r.rows[0].user_id;
    }

    if (authorUserId && authorUserId === reporterId) {
      res.status(400).json({ error: 'You cannot report your own content (use Delete instead).' });
      return;
    }

    const inserted = await pool.query(
      `INSERT INTO community_reports (target_type, target_id, reporter_user_id, reason, details)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (target_type, target_id, reporter_user_id) DO NOTHING
       RETURNING id`,
      [targetType, targetId, reporterId, reason, details]
    );
    if (inserted.rowCount === 0) {
      res.status(409).json({ error: 'You have already reported this item.' });
      return;
    }

    const countRes = await pool.query<{ cnt: string }>(
      `SELECT COUNT(*)::text AS cnt FROM community_reports WHERE target_type = $1 AND target_id = $2`,
      [targetType, targetId]
    );
    const reportCount = Number(countRes.rows[0]?.cnt ?? 1);

    let autoRemoved = false;
    let softDeleted = false;
    if (reportCount >= AUTO_REMOVE_REPORT_THRESHOLD) {
      autoRemoved = true;
      const removeReason = `Auto-removed after ${reportCount} community reports (latest: ${reason})`;
      if (targetType === 'post') {
        await autoRemovePost(targetId, authorUserId, removeReason, null);
      } else if (targetType === 'comment') {
        const resDel = await autoRemoveComment(targetId, authorUserId, removeReason, null);
        softDeleted = resDel.softDeleted;
      } else {
        await autoRemoveReview(targetId, authorUserId, removeReason, null);
      }
    }

    res.status(201).json({
      ok: true,
      autoRemoved,
      softDeleted,
      message: autoRemoved
        ? 'Thank you — this content has been removed by community moderation.'
        : 'Report submitted. Thank you for helping keep Voxel Globe respectful!',
    });
  } catch (err) {
    console.error('report content error:', err);
    res.status(500).json({ error: 'Could not submit report.' });
  }
});

app.delete('/api/landmarks/reviews/:id', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const reviewId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(reviewId)) {
      res.status(400).json({ error: 'Invalid review ID.' });
      return;
    }
    const del = await pool.query(
      `DELETE FROM landmark_reviews WHERE id = $1 AND user_id = $2 RETURNING id`,
      [reviewId, userId]
    );
    if (del.rowCount === 0) {
      res.status(404).json({ error: 'Review not found or not yours.' });
      return;
    }
    res.json({ ok: true, id: reviewId });
  } catch (err) {
    console.error('delete landmark review error:', err);
    res.status(500).json({ error: 'Could not delete review.' });
  }
});

/* ---------------- In-App User Feedback & Bug Reports ---------------- */
const ALLOWED_FEEDBACK_CATEGORIES = new Set(['bug', 'landmark_request', 'feature', 'other']);

app.post('/api/feedback', postLimiter, async (req: Request, res: Response) => {
  try {
    const category = typeof req.body?.category === 'string' ? req.body.category.trim() : 'other';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 1200) : '';
    const pageUrl = typeof req.body?.pageUrl === 'string' ? req.body.pageUrl.trim().slice(0, 300) : '';
    const guestEmail = typeof req.body?.contactEmail === 'string' ? req.body.contactEmail.trim().slice(0, 160) : '';

    if (!ALLOWED_FEEDBACK_CATEGORIES.has(category)) {
      res.status(400).json({ error: 'Please select a valid feedback category.' });
      return;
    }
    if (message.length < 8) {
      res.status(400).json({ error: 'Please share at least 8 characters of detail so we can help.' });
      return;
    }
    if (guestEmail && !req.user && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) {
      res.status(400).json({ error: 'Please enter a valid contact email or leave it blank.' });
      return;
    }

    const mod = checkContentModeration([{ label: 'feedback', text: message }], { maxExternalLinks: 2 });
    if (!mod.allowed) {
      res.status(400).json({ error: mod.reason, code: 'MODERATION_BLOCKED' });
      return;
    }

    const userId = req.user?.id ?? null;
    const authorHandle = req.user ? `@${req.user.username}` : 'Guest';
    const authorEmail = req.user ? req.user.email : guestEmail;
    const userAgent = (req.get('user-agent') ?? '').slice(0, 240);

    const ins = await pool.query<{ id: string }>(
      `INSERT INTO user_feedback (user_id, author_handle, author_email, category, message, page_url, user_agent)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [userId, authorHandle, authorEmail, category, message, pageUrl, userAgent]
    );

    res.status(201).json({
      ok: true,
      id: ins.rows[0].id,
      message: 'Thanks! Your feedback was sent straight to the Voxel Globe team.',
    });
  } catch (err) {
    console.error('feedback submit error:', err);
    res.status(500).json({ error: 'Could not submit feedback right now.' });
  }
});

/* ---------------- User Notifications ---------------- */
app.get('/api/notifications', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const [itemsRes, unreadRes] = await Promise.all([
      pool.query<{
        id: string;
        type: string;
        actor_name: string;
        actor_handle: string;
        title: string;
        body: string;
        country_id: string;
        post_id: string | null;
        monument_id: string;
        is_read: boolean;
        created_at: Date;
      }>(
        `SELECT id, type, actor_name, actor_handle, title, body, country_id, post_id, monument_id, is_read, created_at
         FROM user_notifications
         WHERE user_id = $1
         ORDER BY created_at DESC
         LIMIT 35`,
        [userId]
      ),
      pool.query<{ cnt: string }>(
        `SELECT COUNT(*)::text AS cnt FROM user_notifications WHERE user_id = $1 AND is_read = FALSE`,
        [userId]
      ),
    ]);

    res.json({
      unreadCount: Number(unreadRes.rows[0]?.cnt ?? 0),
      notifications: itemsRes.rows.map((n) => ({
        id: n.id,
        type: n.type,
        actorName: n.actor_name,
        actorHandle: n.actor_handle,
        title: n.title,
        body: n.body,
        countryId: n.country_id,
        postId: n.post_id,
        monumentId: n.monument_id || null,
        isRead: n.is_read,
        createdAt: n.created_at.toISOString(),
      })),
    });
  } catch (err) {
    console.error('notifications fetch error:', err);
    res.status(500).json({ error: 'Could not load notifications.' });
  }
});

app.post('/api/notifications/read', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const all = req.body?.all === true;
    const id = typeof req.body?.id === 'string' ? req.body.id : '';

    if (all) {
      await pool.query(`UPDATE user_notifications SET is_read = TRUE WHERE user_id = $1 AND is_read = FALSE`, [userId]);
    } else if (/^[0-9a-f-]{36}$/i.test(id)) {
      await pool.query(`UPDATE user_notifications SET is_read = TRUE WHERE id = $1 AND user_id = $2`, [id, userId]);
    }

    const unreadRes = await pool.query<{ cnt: string }>(
      `SELECT COUNT(*)::text AS cnt FROM user_notifications WHERE user_id = $1 AND is_read = FALSE`,
      [userId]
    );
    res.json({ ok: true, unreadCount: Number(unreadRes.rows[0]?.cnt ?? 0) });
  } catch (err) {
    console.error('notifications read error:', err);
    res.status(500).json({ error: 'Could not update notifications.' });
  }
});

/* ---------------- Global Leaderboard ---------------- */
app.get('/api/leaderboard', async (req: Request, res: Response) => {
  try {
    const topRes = await pool.query<{
      id: string;
      username: string;
      display_name: string;
      home_flag: string;
      avatar_color: string;
      avatar_url: string | null;
      avatar_config: ServerAvatarConfig | null;
      unlocked_count: number;
      total_xp: number;
    }>(
      `SELECT id, username, display_name, home_flag, avatar_color, avatar_url, avatar_config, unlocked_count, total_xp
       FROM users
       ORDER BY total_xp DESC, unlocked_count DESC, created_at ASC
       LIMIT 25`
    );

    const entries = topRes.rows.map((u, idx) => ({
      rank: idx + 1,
      id: u.id,
      name: u.display_name,
      handle: `@${u.username}`,
      country: u.home_flag,
      avatarColor: u.avatar_color,
      avatarUrl: u.avatar_url,
      avatarConfig: u.avatar_config ?? null,
      badges: u.unlocked_count,
      xp: u.total_xp,
      isCurrentUser: req.user?.id === u.id,
    }));

    let currentUserRank: number | null = null;
    if (req.user) {
      const rankRes = await pool.query<{ rank: string }>(
        `SELECT (COUNT(*) + 1)::text AS rank
         FROM users
         WHERE total_xp > $1 OR (total_xp = $1 AND unlocked_count > $2)`,
        [req.user.totalXp, req.user.unlockedCount]
      );
      currentUserRank = Number(rankRes.rows[0]?.rank ?? 1);
    }

    res.json({ entries, currentUserRank });
  } catch (err) {
    console.error('leaderboard error:', err);
    res.status(500).json({ error: 'Could not load leaderboard.' });
  }
});

/* ---------------- Startup ---------------- */
async function start() {
  await initDatabase();
  // Periodic expired session cleanup
  setInterval(() => {
    pool.query(`DELETE FROM sessions WHERE expires_at < NOW()`).catch(() => {});
  }, 60 * 60 * 1000);

  app.listen(PORT, '127.0.0.1', () => {
    console.log(`Voxel Globe API listening on http://127.0.0.1:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start Voxel Globe API:', err);
  process.exit(1);
});
