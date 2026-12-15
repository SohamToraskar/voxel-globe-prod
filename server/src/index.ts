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
  makeInitials,
  requireAuth,
  setSessionCookie,
  verifyPassword,
} from './auth.js';

const PORT = Number(process.env.PORT ?? 3001);
const XP_PER_BADGE = 150;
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
  forum_post: { maxXp: 25, dailyCap: 100 },
  forum_comment: { maxXp: 8, dailyCap: 80 },
  upvote_received: { maxXp: 5, dailyCap: 150 },
  accepted_answer: { maxXp: 60, dailyCap: 240 },
  daily_visit: { maxXp: 10, dailyCap: 10 },
  quiz_where: { maxXp: 150, dailyCap: 450 },
  quiz_silhouette: { maxXp: 150, dailyCap: 450 },
  quiz_flags: { maxXp: 150, dailyCap: 450 },
  quiz_achievement: { maxXp: 100 },
};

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
    google_id: string | null;
    home_flag: string;
    unlocked_monuments: string[];
    quiz_state: QuizStatePayload;
    quest_xp: number;
    extra_xp: number;
    total_xp: number;
    unlocked_count: number;
    created_at: Date;
  }>(
    `SELECT id, username, display_name, email, avatar_color, avatar_url, google_id, home_flag,
            unlocked_monuments, quiz_state, quest_xp, extra_xp, total_xp,
            unlocked_count, created_at
     FROM users WHERE id = $1`,
    [userId]
  );
  const user = userRes.rows[0];
  if (!user) return null;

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
      hasGoogle: Boolean(user.google_id),
      homeFlag: user.home_flag,
      initials: makeInitials(user.display_name, user.username),
      totalXp: user.total_xp,
      unlockedCount: user.unlocked_count,
      rank: Number(rankRes.rows[0]?.rank ?? 1),
      createdAt: user.created_at.toISOString(),
    },
    progress: {
      unlockedIds: Array.isArray(user.unlocked_monuments) ? user.unlocked_monuments : ['eiffel-tower'],
      quizState: user.quiz_state ?? EMPTY_QUIZ_STATE,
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
        // 3. Auto-provision new Explorer Passport for this Google account
        const username = await generateUniqueUsername(displayName, email);
        const avatarColor = AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
        const inserted = await pool.query<{ id: string }>(
          `INSERT INTO users (username, display_name, email, password_hash, google_id, avatar_url, avatar_color, home_flag)
           VALUES ($1, $2, $3, NULL, $4, $5, $6, '🌍')
           RETURNING id`,
          [username, displayName, email, googleId, avatarUrl, avatarColor]
        );
        userId = inserted.rows[0].id;
      }
    }

    const todayKey = new Date().toISOString().slice(0, 10);
    await awardServerXp(userId, 'daily_visit', `daily_visit:${todayKey}`, 10);

    const { token, expiresAt } = await createSession(userId);
    setSessionCookie(req, res, token, expiresAt);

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

    const insert = await pool.query<{ id: string }>(
      `INSERT INTO users (username, display_name, email, password_hash, avatar_color, home_flag)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [username, displayName, email, passwordHash, avatarColor, homeFlag]
    );
    const userId = insert.rows[0].id;

    // Award daily check-in XP on registration
    const todayKey = new Date().toISOString().slice(0, 10);
    await awardServerXp(userId, 'daily_visit', `daily_visit:${todayKey}`, 10);

    const { token, expiresAt } = await createSession(userId);
    setSessionCookie(req, res, token, expiresAt);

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
    const userRes = await pool.query<{ id: string; password_hash: string | null; google_id: string | null }>(
      `SELECT id, password_hash, google_id FROM users WHERE email = $1 OR username = $2 LIMIT 1`,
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
    const avatarColor = req.body?.avatarColor !== undefined ? sanitizeColor(req.body.avatarColor) : req.user!.avatarColor;
    const homeFlag = req.body?.homeFlag !== undefined ? sanitizeFlag(req.body.homeFlag) : req.user!.homeFlag;

    await pool.query(
      `UPDATE users SET display_name = $2, avatar_color = $3, home_flag = $4, updated_at = NOW() WHERE id = $1`,
      [userId, displayName, avatarColor, homeFlag]
    );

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
    }>(`SELECT unlocked_monuments, quiz_state, quest_xp FROM users WHERE id = $1`, [userId]);

    const current = currentRes.rows[0];
    if (!current) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    // Union unlocked monuments
    const mergedSet = new Set<string>(
      Array.isArray(current.unlocked_monuments) ? current.unlocked_monuments : ['eiffel-tower']
    );
    for (const item of clientUnlocked) {
      if (typeof item === 'string' && item.length > 0 && item.length <= 100 && /^[a-z0-9_-]+$/i.test(item)) {
        mergedSet.add(item);
        if (mergedSet.size >= 5000) break;
      }
    }
    const mergedUnlocked = Array.from(mergedSet);

    // Merge quiz state (keeping best scores / streaks / achievements)
    const mergedQuiz = mergeQuizState(current.quiz_state, clientQuizState);

    // Insert any new XP events (idempotent via UNIQUE(user_id, event_key))
    for (const rawEv of clientEvents.slice(-500)) {
      if (!rawEv || typeof rawEv !== 'object') continue;
      const ev = rawEv as { key?: unknown; source?: unknown; xp?: unknown; ts?: unknown };
      if (typeof ev.key !== 'string' || ev.key.length < 3 || ev.key.length > 140) continue;
      if (typeof ev.source !== 'string' || !(ev.source in ALLOWED_XP_SOURCES)) continue;
      const def = ALLOWED_XP_SOURCES[ev.source];
      const xpVal =
        typeof ev.xp === 'number' && Number.isFinite(ev.xp)
          ? Math.max(0, Math.min(Math.floor(ev.xp), def.maxXp))
          : 0;
      if (xpVal <= 0) continue;
      const tsVal =
        typeof ev.ts === 'number' && Number.isFinite(ev.ts) && ev.ts > 1_600_000_000_000
          ? Math.floor(ev.ts)
          : Date.now();
      await pool.query(
        `INSERT INTO xp_events (user_id, event_key, source, xp, ts)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (user_id, event_key) DO NOTHING`,
        [userId, ev.key, ev.source, xpVal, tsVal]
      );
    }

    // Quest XP bounded proportionally so leaderboard stays fair
    const maxPlausibleQuestXp = mergedUnlocked.length * 1000 + 20000;
    const mergedQuestXp = Math.min(Math.max(current.quest_xp ?? 0, clientQuestXp), maxPlausibleQuestXp);

    await pool.query(
      `UPDATE users
       SET unlocked_monuments = $2::jsonb,
           quiz_state = $3::jsonb,
           quest_xp = $4,
           updated_at = NOW()
       WHERE id = $1`,
      [userId, JSON.stringify(mergedUnlocked), JSON.stringify(mergedQuiz), mergedQuestXp]
    );

    await recomputeUserTotals(userId);
    const payload = await loadUserProgressPayload(userId);
    res.json(payload);
  } catch (err) {
    console.error('sync error:', err);
    res.status(500).json({ error: 'Could not sync progress.' });
  }
});

/* ---------------- Community Posts ---------------- */
app.get('/api/community/posts', async (req: Request, res: Response) => {
  try {
    const viewerId = req.user?.id ?? null;
    const rows = await pool.query<{
      id: string;
      user_id: string | null;
      author_name: string;
      author_handle: string;
      avatar_color: string;
      initials: string;
      monument_id: string;
      monument_name: string;
      country_flag: string;
      country_name: string;
      badge_earned: string;
      note: string;
      seed_likes: number;
      like_count: string;
      liked: boolean;
      created_at: Date;
    }>(
      `SELECT p.id, p.user_id, p.author_name, p.author_handle, p.avatar_color, p.initials,
              p.monument_id, p.monument_name, p.country_flag, p.country_name,
              p.badge_earned, p.note, p.seed_likes, p.created_at,
              (SELECT COUNT(*)::text FROM community_post_likes l WHERE l.post_id = p.id) AS like_count,
              CASE WHEN $1::uuid IS NULL THEN FALSE
                   ELSE EXISTS (
                     SELECT 1 FROM community_post_likes l
                     WHERE l.post_id = p.id AND l.user_id = $1::uuid
                   )
              END AS liked
       FROM community_posts p
       ORDER BY p.created_at DESC
       LIMIT 100`,
      [viewerId]
    );

    res.json({
      posts: rows.rows.map((p) => ({
        id: p.id,
        author: p.author_name,
        handle: p.author_handle,
        avatarColor: p.avatar_color,
        initials: p.initials,
        monumentId: p.monument_id,
        monumentName: p.monument_name,
        countryFlag: p.country_flag,
        countryName: p.country_name,
        timestamp: formatRelativeTime(p.created_at),
        createdAt: p.created_at.toISOString(),
        note: p.note,
        likes: p.seed_likes + Number(p.like_count ?? 0),
        liked: p.liked,
        badgeEarned: p.badge_earned,
        isOwner: Boolean(viewerId && p.user_id === viewerId),
      })),
    });
  } catch (err) {
    console.error('list posts error:', err);
    res.status(500).json({ error: 'Could not load community posts.' });
  }
});

app.post('/api/community/posts', requireAuth, postLimiter, async (req: Request, res: Response) => {
  try {
    const user = req.user!;
    const monumentId = typeof req.body?.monumentId === 'string' ? req.body.monumentId.trim() : '';
    const monumentName = typeof req.body?.monumentName === 'string' ? req.body.monumentName.trim().slice(0, 120) : '';
    const countryFlag = sanitizeFlag(req.body?.countryFlag);
    const countryName = typeof req.body?.countryName === 'string' ? req.body.countryName.trim().slice(0, 80) : '';
    const badgeEarned = typeof req.body?.badgeEarned === 'string' ? req.body.badgeEarned.trim().slice(0, 80) : 'Explorer';
    const note = typeof req.body?.note === 'string' ? req.body.note.trim() : '';

    if (!monumentId || !monumentName || note.length < 2 || note.length > 600) {
      res.status(400).json({ error: 'Please select a monument and write a note (2–600 characters).' });
      return;
    }

    const initials = makeInitials(user.displayName, user.username);
    const inserted = await pool.query<{ id: string; created_at: Date }>(
      `INSERT INTO community_posts (
        user_id, author_name, author_handle, avatar_color, initials,
        monument_id, monument_name, country_flag, country_name, badge_earned, note
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING id, created_at`,
      [
        user.id,
        user.displayName,
        `@${user.username}`,
        user.avatarColor,
        initials,
        monumentId,
        monumentName,
        countryFlag,
        countryName,
        badgeEarned,
        note,
      ]
    );

    const postId = inserted.rows[0].id;
    // Auto-like own post? Keep clean at 0 likes or let others like it — actually 1 initial self-like matches old UX!
    await pool.query(
      `INSERT INTO community_post_likes (post_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
      [postId, user.id]
    );

    const xpGranted = await awardServerXp(user.id, 'forum_post', `forum_post:${postId}`, 25);

    res.status(201).json({
      post: {
        id: postId,
        author: user.displayName,
        handle: `@${user.username}`,
        avatarColor: user.avatarColor,
        initials,
        monumentId,
        monumentName,
        countryFlag,
        countryName,
        timestamp: 'Just now',
        createdAt: inserted.rows[0].created_at.toISOString(),
        note,
        likes: 1,
        liked: true,
        badgeEarned,
        isOwner: true,
      },
      xpGranted,
    });
  } catch (err) {
    console.error('create post error:', err);
    res.status(500).json({ error: 'Could not publish your note.' });
  }
});

app.post('/api/community/posts/:id/like', requireAuth, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const postId = typeof req.params.id === 'string' ? req.params.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(postId)) {
      res.status(400).json({ error: 'Invalid post ID.' });
      return;
    }

    const postRes = await pool.query<{ id: string; user_id: string | null; seed_likes: number }>(
      `SELECT id, user_id, seed_likes FROM community_posts WHERE id = $1`,
      [postId]
    );
    const post = postRes.rows[0];
    if (!post) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }

    const existing = await pool.query(
      `DELETE FROM community_post_likes WHERE post_id = $1 AND user_id = $2 RETURNING post_id`,
      [postId, userId]
    );

    let liked = false;
    if (existing.rowCount === 0) {
      await pool.query(
        `INSERT INTO community_post_likes (post_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
        [postId, userId]
      );
      liked = true;
      // Award author upvote_received XP when another explorer likes their note!
      if (post.user_id && post.user_id !== userId) {
        await awardServerXp(post.user_id, 'upvote_received', `upvote:${postId}:${userId}`, 5);
      }
    }

    const countRes = await pool.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM community_post_likes WHERE post_id = $1`,
      [postId]
    );

    res.json({
      postId,
      liked,
      likes: post.seed_likes + Number(countRes.rows[0]?.count ?? 0),
    });
  } catch (err) {
    console.error('like post error:', err);
    res.status(500).json({ error: 'Could not update like.' });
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

/* ---------------- Global Leaderboard ---------------- */
app.get('/api/leaderboard', async (req: Request, res: Response) => {
  try {
    const topRes = await pool.query<{
      id: string;
      username: string;
      display_name: string;
      home_flag: string;
      avatar_color: string;
      unlocked_count: number;
      total_xp: number;
    }>(
      `SELECT id, username, display_name, home_flag, avatar_color, unlocked_count, total_xp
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
