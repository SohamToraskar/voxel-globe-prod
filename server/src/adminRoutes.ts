import os from 'node:os';
import { Router, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import { pool } from './db.js';
import { getAdminEmails, isAdminEmail, requireAdmin } from './auth.js';
import {
  AUTO_REMOVE_DOWNVOTE_THRESHOLD,
  AUTO_REMOVE_REPORT_THRESHOLD,
  MAX_STRIKES_PER_DAY,
} from './moderation.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function getClientIp(req: Request): string {
  const fwd = req.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim().slice(0, 80);
  return (req.ip || req.socket?.remoteAddress || '').slice(0, 80);
}

async function logAdminAction(
  req: Request,
  action: string,
  targetType = '',
  targetId = '',
  details: Record<string, unknown> = {}
): Promise<void> {
  if (!req.user) return;
  await pool
    .query(
      `INSERT INTO admin_audit_logs (admin_user_id, admin_email, action, target_type, target_id, details, ip_address)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7)`,
      [req.user.id, req.user.email, action, targetType, targetId, JSON.stringify(details), getClientIp(req)]
    )
    .catch((err) => console.error('admin audit log error:', err));
}

function csvCell(val: unknown): string {
  let s = String(val ?? '');
  // Mitigate CSV formula injection (=, +, -, @, \t, \r)
  if (/^[=+\-@\t\r]/.test(s)) {
    s = `'${s}`;
  }
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function createAdminRouter(opts: { apiVersion: string }): Router {
  const router = Router();

  const adminLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 240,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests.' },
  });

  router.use(adminLimiter);
  router.use(requireAdmin);

  /* ---------------- 1. Overview & Live Telemetry ---------------- */
  router.get('/overview', async (_req: Request, res: Response) => {
    try {
      const [
        totalsRes,
        growthUsersRes,
        growthPostsRes,
        growthCommentsRes,
        growthReviewsRes,
        topCommunitiesRes,
        topLandmarksRes,
        xpSourcesRes,
        dbMetaRes,
        recentActivityRes,
      ] = await Promise.all([
        pool.query<{
          total_users: string;
          users_24h: string;
          users_7d: string;
          google_users: string;
          banned_users: string;
          muted_users: string;
          dau: string;
          wau: string;
          active_sessions: string;
          total_posts: string;
          posts_24h: string;
          total_comments: string;
          comments_24h: string;
          total_reviews: string;
          avg_review_rating: string;
          total_memberships: string;
          open_reports: string;
          reported_targets: string;
          auto_removals_7d: string;
          blocked_submissions_7d: string;
          total_xp_awarded: string;
          total_badges_unlocked: string;
          open_feedback: string;
        }>(`
          SELECT
            (SELECT COUNT(*)::text FROM users) AS total_users,
            (SELECT COUNT(*)::text FROM users WHERE created_at >= NOW() - INTERVAL '24 hours') AS users_24h,
            (SELECT COUNT(*)::text FROM users WHERE created_at >= NOW() - INTERVAL '7 days') AS users_7d,
            (SELECT COUNT(*)::text FROM users WHERE google_id IS NOT NULL) AS google_users,
            (SELECT COUNT(*)::text FROM users WHERE is_banned = TRUE) AS banned_users,
            (SELECT COUNT(*)::text FROM users WHERE muted_until IS NOT NULL AND muted_until > NOW()) AS muted_users,
            (SELECT COUNT(*)::text FROM users WHERE COALESCE(last_seen_at, updated_at) >= NOW() - INTERVAL '24 hours') AS dau,
            (SELECT COUNT(*)::text FROM users WHERE COALESCE(last_seen_at, updated_at) >= NOW() - INTERVAL '7 days') AS wau,
            (SELECT COUNT(*)::text FROM sessions WHERE expires_at > NOW()) AS active_sessions,
            (SELECT COUNT(*)::text FROM community_posts) AS total_posts,
            (SELECT COUNT(*)::text FROM community_posts WHERE created_at >= NOW() - INTERVAL '24 hours') AS posts_24h,
            (SELECT COUNT(*)::text FROM community_comments WHERE is_deleted = FALSE) AS total_comments,
            (SELECT COUNT(*)::text FROM community_comments WHERE is_deleted = FALSE AND created_at >= NOW() - INTERVAL '24 hours') AS comments_24h,
            (SELECT COUNT(*)::text FROM landmark_reviews) AS total_reviews,
            (SELECT COALESCE(ROUND(AVG(rating)::numeric, 2), 0)::text FROM landmark_reviews) AS avg_review_rating,
            (SELECT COUNT(*)::text FROM community_memberships) AS total_memberships,
            (SELECT COUNT(*)::text FROM community_reports) AS open_reports,
            (SELECT COUNT(DISTINCT (target_type || ':' || target_id::text))::text FROM community_reports) AS reported_targets,
            (SELECT COUNT(*)::text FROM moderation_logs WHERE action = 'auto_removed' AND created_at >= NOW() - INTERVAL '7 days') AS auto_removals_7d,
            (SELECT COUNT(*)::text FROM moderation_logs WHERE action = 'blocked_submission' AND created_at >= NOW() - INTERVAL '7 days') AS blocked_submissions_7d,
            (SELECT COALESCE(SUM(total_xp), 0)::text FROM users) AS total_xp_awarded,
            (SELECT COALESCE(SUM(unlocked_count), 0)::text FROM users) AS total_badges_unlocked,
            (SELECT COUNT(*)::text FROM user_feedback WHERE status = 'open') AS open_feedback
        `),
        pool.query<{ day: string; cnt: string }>(`
          SELECT TO_CHAR(d::date, 'YYYY-MM-DD') AS day, COUNT(u.id)::text AS cnt
          FROM generate_series(CURRENT_DATE - INTERVAL '13 days', CURRENT_DATE, INTERVAL '1 day') d
          LEFT JOIN users u ON u.created_at::date = d::date
          GROUP BY d ORDER BY d ASC
        `),
        pool.query<{ day: string; cnt: string }>(`
          SELECT TO_CHAR(d::date, 'YYYY-MM-DD') AS day, COUNT(p.id)::text AS cnt
          FROM generate_series(CURRENT_DATE - INTERVAL '13 days', CURRENT_DATE, INTERVAL '1 day') d
          LEFT JOIN community_posts p ON p.created_at::date = d::date
          GROUP BY d ORDER BY d ASC
        `),
        pool.query<{ day: string; cnt: string }>(`
          SELECT TO_CHAR(d::date, 'YYYY-MM-DD') AS day, COUNT(c.id)::text AS cnt
          FROM generate_series(CURRENT_DATE - INTERVAL '13 days', CURRENT_DATE, INTERVAL '1 day') d
          LEFT JOIN community_comments c ON c.created_at::date = d::date AND c.is_deleted = FALSE
          GROUP BY d ORDER BY d ASC
        `),
        pool.query<{ day: string; cnt: string }>(`
          SELECT TO_CHAR(d::date, 'YYYY-MM-DD') AS day, COUNT(r.id)::text AS cnt
          FROM generate_series(CURRENT_DATE - INTERVAL '13 days', CURRENT_DATE, INTERVAL '1 day') d
          LEFT JOIN landmark_reviews r ON r.created_at::date = d::date
          GROUP BY d ORDER BY d ASC
        `),
        pool.query<{
          country_id: string;
          country_name: string;
          country_flag: string;
          post_count: string;
          member_count: string;
          latest_at: Date | null;
        }>(`
          WITH hubs AS (
            SELECT country_id, MAX(country_name) AS country_name, MAX(country_flag) AS country_flag,
                   COUNT(*)::bigint AS post_count, MAX(created_at) AS latest_at
            FROM community_posts
            GROUP BY country_id
          ),
          mems AS (
            SELECT country_id, COUNT(*)::bigint AS member_count
            FROM community_memberships
            GROUP BY country_id
          )
          SELECT
            COALESCE(h.country_id, m.country_id) AS country_id,
            COALESCE(h.country_name, COALESCE(h.country_id, m.country_id)) AS country_name,
            COALESCE(h.country_flag, '🌍') AS country_flag,
            COALESCE(h.post_count, 0)::text AS post_count,
            COALESCE(m.member_count, 0)::text AS member_count,
            h.latest_at
          FROM hubs h
          FULL OUTER JOIN mems m ON m.country_id = h.country_id
          ORDER BY COALESCE(h.post_count, 0) DESC, COALESCE(m.member_count, 0) DESC
          LIMIT 10
        `),
        pool.query<{
          monument_id: string;
          review_count: string;
          avg_rating: string;
        }>(`
          SELECT monument_id, COUNT(*)::text AS review_count, ROUND(AVG(rating)::numeric, 2)::text AS avg_rating
          FROM landmark_reviews
          GROUP BY monument_id
          ORDER BY COUNT(*) DESC, AVG(rating) DESC
          LIMIT 10
        `),
        pool.query<{ source: string; events: string; total_xp: string }>(`
          SELECT source, COUNT(*)::text AS events, COALESCE(SUM(xp), 0)::text AS total_xp
          FROM xp_events
          GROUP BY source
          ORDER BY SUM(xp) DESC
          LIMIT 12
        `),
        pool.query<{ db_bytes: string; active_conns: string }>(`
          SELECT
            pg_database_size(current_database())::text AS db_bytes,
            (SELECT COUNT(*)::text FROM pg_stat_activity WHERE datname = current_database()) AS active_conns
        `),
        pool.query<{
          kind: string;
          id: string;
          label: string;
          actor: string;
          created_at: Date;
        }>(`
          SELECT * FROM (
            (SELECT 'signup' AS kind, id::text, display_name || ' (@' || username || ')' AS label, email AS actor, created_at
             FROM users ORDER BY created_at DESC LIMIT 6)
            UNION ALL
            (SELECT 'post' AS kind, id::text, COALESCE(NULLIF(title, ''), LEFT(note, 70)) AS label, author_handle AS actor, created_at
             FROM community_posts ORDER BY created_at DESC LIMIT 6)
            UNION ALL
            (SELECT 'review' AS kind, r.id::text, r.monument_id || ' (' || r.rating || '/5)' AS label, '@' || u.username AS actor, r.created_at
             FROM landmark_reviews r JOIN users u ON u.id = r.user_id ORDER BY r.created_at DESC LIMIT 6)
            UNION ALL
            (SELECT 'moderation' AS kind, id::text, action || ': ' || LEFT(reason, 70) AS label, target_type AS actor, created_at
             FROM moderation_logs ORDER BY created_at DESC LIMIT 6)
          ) combined
          ORDER BY created_at DESC
          LIMIT 16
        `),
      ]);

      const t = totalsRes.rows[0];
      const mem = process.memoryUsage();
      const series = growthUsersRes.rows.map((row, idx) => ({
        day: row.day,
        users: Number(row.cnt),
        posts: Number(growthPostsRes.rows[idx]?.cnt ?? 0),
        comments: Number(growthCommentsRes.rows[idx]?.cnt ?? 0),
        reviews: Number(growthReviewsRes.rows[idx]?.cnt ?? 0),
      }));

      res.json({
        kpis: {
          totalUsers: Number(t.total_users),
          users24h: Number(t.users_24h),
          users7d: Number(t.users_7d),
          googleUsers: Number(t.google_users),
          emailUsers: Math.max(0, Number(t.total_users) - Number(t.google_users)),
          bannedUsers: Number(t.banned_users),
          mutedUsers: Number(t.muted_users),
          dau: Number(t.dau),
          wau: Number(t.wau),
          activeSessions: Number(t.active_sessions),
          totalPosts: Number(t.total_posts),
          posts24h: Number(t.posts_24h),
          totalComments: Number(t.total_comments),
          comments24h: Number(t.comments_24h),
          totalReviews: Number(t.total_reviews),
          avgReviewRating: Number(t.avg_review_rating),
          totalMemberships: Number(t.total_memberships),
          openReports: Number(t.open_reports),
          reportedTargets: Number(t.reported_targets),
          autoRemovals7d: Number(t.auto_removals_7d),
          blockedSubmissions7d: Number(t.blocked_submissions_7d),
          totalXpAwarded: Number(t.total_xp_awarded),
          totalBadgesUnlocked: Number(t.total_badges_unlocked),
          openFeedback: Number(t.open_feedback ?? 0),
        },
        series,
        topCommunities: topCommunitiesRes.rows.map((r) => ({
          countryId: r.country_id,
          countryName: r.country_name,
          countryFlag: r.country_flag,
          postCount: Number(r.post_count),
          memberCount: Number(r.member_count),
          latestAt: r.latest_at ? r.latest_at.toISOString() : null,
        })),
        topLandmarks: topLandmarksRes.rows.map((r) => ({
          monumentId: r.monument_id,
          reviewCount: Number(r.review_count),
          avgRating: Number(r.avg_rating),
        })),
        xpSources: xpSourcesRes.rows.map((r) => ({
          source: r.source,
          events: Number(r.events),
          totalXp: Number(r.total_xp),
        })),
        recentActivity: recentActivityRes.rows.map((r) => ({
          kind: r.kind,
          id: r.id,
          label: r.label,
          actor: r.actor,
          createdAt: r.created_at.toISOString(),
        })),
        system: {
          apiVersion: opts.apiVersion,
          nodeVersion: process.version,
          platform: `${os.platform()} ${os.arch()}`,
          uptimeSec: Math.floor(process.uptime()),
          rssMb: Math.round(mem.rss / (1024 * 1024)),
          heapUsedMb: Math.round(mem.heapUsed / (1024 * 1024)),
          heapTotalMb: Math.round(mem.heapTotal / (1024 * 1024)),
          dbSizeMb: Math.round((Number(dbMetaRes.rows[0]?.db_bytes ?? 0) / (1024 * 1024)) * 10) / 10,
          dbConnections: Number(dbMetaRes.rows[0]?.active_conns ?? 0),
          poolTotal: pool.totalCount,
          poolIdle: pool.idleCount,
          adminEmails: Array.from(getAdminEmails()),
          moderationRules: {
            downvoteAutoRemove: AUTO_REMOVE_DOWNVOTE_THRESHOLD,
            reportAutoRemove: AUTO_REMOVE_REPORT_THRESHOLD,
            maxStrikesPer24h: MAX_STRIKES_PER_DAY,
          },
        },
      });
    } catch (err) {
      console.error('admin overview error:', err);
      res.status(500).json({ error: 'Could not load overview metrics.' });
    }
  });

  /* ---------------- 2. Users Directory & Management ---------------- */
  router.get('/users', async (req: Request, res: Response) => {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
      const filter = typeof req.query.filter === 'string' ? req.query.filter : 'all';
      const sort = typeof req.query.sort === 'string' ? req.query.sort : 'newest';
      const page = Math.max(1, Number(req.query.page ?? 1) || 1);
      const limit = Math.min(50, Math.max(5, Number(req.query.limit ?? 20) || 20));
      const offset = (page - 1) * limit;

      const conditions: string[] = [];
      const params: unknown[] = [];

      if (q) {
        params.push(`%${q}%`);
        const idx = params.length;
        conditions.push(`(u.username ILIKE $${idx} OR u.display_name ILIKE $${idx} OR u.email ILIKE $${idx})`);
      }

      if (filter === 'google') conditions.push(`u.google_id IS NOT NULL`);
      else if (filter === 'banned') conditions.push(`u.is_banned = TRUE`);
      else if (filter === 'muted') conditions.push(`u.muted_until IS NOT NULL AND u.muted_until > NOW()`);
      else if (filter === 'active7d') conditions.push(`COALESCE(u.last_seen_at, u.updated_at) >= NOW() - INTERVAL '7 days'`);

      const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

      const orderSql =
        sort === 'xp'
          ? 'ORDER BY u.total_xp DESC, u.created_at ASC'
          : sort === 'badges'
            ? 'ORDER BY u.unlocked_count DESC, u.total_xp DESC'
            : sort === 'last_seen'
              ? 'ORDER BY COALESCE(u.last_seen_at, u.updated_at) DESC'
              : 'ORDER BY u.created_at DESC';

      const countRes = await pool.query<{ cnt: string }>(
        `SELECT COUNT(*)::text AS cnt FROM users u ${whereSql}`,
        params
      );
      const total = Number(countRes.rows[0]?.cnt ?? 0);

      params.push(limit, offset);
      const limitIdx = params.length - 1;
      const offsetIdx = params.length;

      const rowsRes = await pool.query<{
        id: string;
        username: string;
        display_name: string;
        email: string;
        avatar_color: string;
        avatar_url: string | null;
        avatar_config: unknown;
        google_id: string | null;
        home_flag: string;
        total_xp: number;
        unlocked_count: number;
        is_banned: boolean;
        banned_reason: string;
        banned_at: Date | null;
        muted_until: Date | null;
        last_seen_at: Date | null;
        created_at: Date;
        post_count: string;
        comment_count: string;
        review_count: string;
        strike_count: string;
        active_sessions: string;
      }>(
        `SELECT
           u.id, u.username, u.display_name, u.email, u.avatar_color, u.avatar_url, u.avatar_config,
           u.google_id, u.home_flag, u.total_xp, u.unlocked_count,
           u.is_banned, u.banned_reason, u.banned_at, u.muted_until, u.last_seen_at, u.created_at,
           (SELECT COUNT(*)::text FROM community_posts p WHERE p.user_id = u.id) AS post_count,
           (SELECT COUNT(*)::text FROM community_comments c WHERE c.user_id = u.id AND c.is_deleted = FALSE) AS comment_count,
           (SELECT COUNT(*)::text FROM landmark_reviews r WHERE r.user_id = u.id) AS review_count,
           (SELECT COUNT(*)::text FROM moderation_logs ml WHERE ml.author_user_id = u.id AND ml.action = 'auto_removed') AS strike_count,
           (SELECT COUNT(*)::text FROM sessions s WHERE s.user_id = u.id AND s.expires_at > NOW()) AS active_sessions
         FROM users u
         ${whereSql}
         ${orderSql}
         LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
        params
      );

      res.json({
        total,
        page,
        limit,
        users: rowsRes.rows.map((u) => ({
          id: u.id,
          username: u.username,
          displayName: u.display_name,
          email: u.email,
          avatarColor: u.avatar_color,
          avatarUrl: u.avatar_url,
          avatarConfig: u.avatar_config,
          hasGoogle: Boolean(u.google_id),
          isAdmin: Boolean(u.google_id) && isAdminEmail(u.email),
          homeFlag: u.home_flag,
          totalXp: u.total_xp,
          unlockedCount: u.unlocked_count,
          isBanned: u.is_banned,
          bannedReason: u.banned_reason,
          bannedAt: u.banned_at ? u.banned_at.toISOString() : null,
          mutedUntil: u.muted_until ? u.muted_until.toISOString() : null,
          lastSeenAt: u.last_seen_at ? u.last_seen_at.toISOString() : null,
          createdAt: u.created_at.toISOString(),
          postCount: Number(u.post_count),
          commentCount: Number(u.comment_count),
          reviewCount: Number(u.review_count),
          strikeCount: Number(u.strike_count),
          activeSessions: Number(u.active_sessions),
        })),
      });
    } catch (err) {
      console.error('admin users error:', err);
      res.status(500).json({ error: 'Could not load users.' });
    }
  });

  router.patch('/users/:id', async (req: Request, res: Response) => {
    try {
      const targetId = String(req.params.id ?? '');
      if (!UUID_RE.test(targetId)) {
        res.status(400).json({ error: 'Invalid user ID.' });
        return;
      }

      const action = typeof req.body?.action === 'string' ? req.body.action : '';
      const targetRes = await pool.query<{ id: string; email: string; username: string; google_id: string | null }>(
        `SELECT id, email, username, google_id FROM users WHERE id = $1`,
        [targetId]
      );
      const target = targetRes.rows[0];
      if (!target) {
        res.status(404).json({ error: 'User not found.' });
        return;
      }

      const isTargetProtectedAdmin = target.id === req.user!.id || (Boolean(target.google_id) && isAdminEmail(target.email));

      if (action === 'ban') {
        if (isTargetProtectedAdmin) {
          res.status(400).json({ error: 'Cannot suspend an administrator account.' });
          return;
        }
        const reason = typeof req.body?.reason === 'string' ? req.body.reason.trim().slice(0, 240) : 'Violation of community guidelines';
        await pool.query(
          `UPDATE users SET is_banned = TRUE, banned_reason = $2, banned_at = NOW(), updated_at = NOW() WHERE id = $1`,
          [targetId, reason || 'Violation of community guidelines']
        );
        await pool.query(`DELETE FROM sessions WHERE user_id = $1`, [targetId]);
        await logAdminAction(req, 'user_ban', 'user', targetId, { username: target.username, reason });
        res.json({ ok: true, message: `Suspended @${target.username} and revoked active sessions.` });
        return;
      }

      if (action === 'unban') {
        await pool.query(
          `UPDATE users SET is_banned = FALSE, banned_reason = '', banned_at = NULL, updated_at = NOW() WHERE id = $1`,
          [targetId]
        );
        await logAdminAction(req, 'user_unban', 'user', targetId, { username: target.username });
        res.json({ ok: true, message: `Restored @${target.username}.` });
        return;
      }

      if (action === 'mute') {
        if (isTargetProtectedAdmin) {
          res.status(400).json({ error: 'Cannot mute an administrator account.' });
          return;
        }
        const hours = Math.min(24 * 30, Math.max(1, Number(req.body?.hours ?? 24) || 24));
        const until = new Date(Date.now() + hours * 60 * 60 * 1000);
        await pool.query(`UPDATE users SET muted_until = $2, updated_at = NOW() WHERE id = $1`, [targetId, until]);
        await logAdminAction(req, 'user_mute', 'user', targetId, { username: target.username, hours, until: until.toISOString() });
        res.json({ ok: true, mutedUntil: until.toISOString(), message: `Muted @${target.username} for ${hours}h.` });
        return;
      }

      if (action === 'unmute') {
        await pool.query(`UPDATE users SET muted_until = NULL, updated_at = NOW() WHERE id = $1`, [targetId]);
        await logAdminAction(req, 'user_unmute', 'user', targetId, { username: target.username });
        res.json({ ok: true, message: `Unmuted @${target.username}.` });
        return;
      }

      if (action === 'adjustXp') {
        const delta = Math.trunc(Number(req.body?.delta ?? 0));
        if (!Number.isFinite(delta) || delta === 0 || Math.abs(delta) > 50000) {
          res.status(400).json({ error: 'XP adjustment must be a non-zero integer between -50,000 and +50,000.' });
          return;
        }
        const note = typeof req.body?.reason === 'string' ? req.body.reason.trim().slice(0, 160) : '';
        const upd = await pool.query<{ total_xp: number }>(
          `UPDATE users
           SET extra_xp = GREATEST(0, extra_xp + $2),
               total_xp = GREATEST(0, total_xp + $2),
               updated_at = NOW()
           WHERE id = $1
           RETURNING total_xp`,
          [targetId, delta]
        );
        await logAdminAction(req, 'user_adjust_xp', 'user', targetId, { username: target.username, delta, note });
        res.json({
          ok: true,
          totalXp: upd.rows[0]?.total_xp ?? 0,
          message: `Adjusted @${target.username} XP by ${delta > 0 ? `+${delta}` : delta}.`,
        });
        return;
      }

      if (action === 'resetDailyQuotas') {
        await pool.query(
          `UPDATE users
           SET daily_badge_day = '', daily_badge_count = 0, daily_badge_ids = '[]'::jsonb,
               daily_post_day = '', daily_post_count = 0, updated_at = NOW()
           WHERE id = $1`,
          [targetId]
        );
        await logAdminAction(req, 'user_reset_quotas', 'user', targetId, { username: target.username });
        res.json({ ok: true, message: `Reset daily badge & post quotas for @${target.username}.` });
        return;
      }

      if (action === 'revokeSessions') {
        if (target.id === req.user!.id) {
          res.status(400).json({ error: 'Use normal Sign Out for your own session.' });
          return;
        }
        const del = await pool.query(`DELETE FROM sessions WHERE user_id = $1`, [targetId]);
        await logAdminAction(req, 'user_revoke_sessions', 'user', targetId, {
          username: target.username,
          revoked: del.rowCount ?? 0,
        });
        res.json({ ok: true, message: `Revoked ${del.rowCount ?? 0} active session(s) for @${target.username}.` });
        return;
      }

      res.status(400).json({ error: 'Unsupported admin action.' });
    } catch (err) {
      console.error('admin patch user error:', err);
      res.status(500).json({ error: 'Could not update user.' });
    }
  });

  /* ---------------- 3. Content Explorer (Posts, Comments, Reviews) ---------------- */
  router.get('/content', async (req: Request, res: Response) => {
    try {
      const type = typeof req.query.type === 'string' ? req.query.type : 'posts';
      const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
      const reportedOnly = req.query.reported === '1';
      const page = Math.max(1, Number(req.query.page ?? 1) || 1);
      const limit = Math.min(50, Math.max(5, Number(req.query.limit ?? 20) || 20));
      const offset = (page - 1) * limit;

      if (type === 'comments') {
        const conds: string[] = [];
        const params: unknown[] = [];
        if (q) {
          params.push(`%${q}%`);
          const i = params.length;
          conds.push(`(c.body ILIKE $${i} OR c.author_handle ILIKE $${i} OR c.author_name ILIKE $${i})`);
        }
        if (reportedOnly) {
          conds.push(`EXISTS (SELECT 1 FROM community_reports cr WHERE cr.target_type = 'comment' AND cr.target_id = c.id)`);
        }
        const whereSql = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
        const countRes = await pool.query<{ cnt: string }>(
          `SELECT COUNT(*)::text AS cnt FROM community_comments c ${whereSql}`,
          params
        );
        params.push(limit, offset);
        const rowsRes = await pool.query<{
          id: string;
          post_id: string;
          post_title: string;
          country_name: string;
          country_flag: string;
          user_id: string | null;
          author_name: string;
          author_handle: string;
          body: string;
          is_deleted: boolean;
          score: string;
          report_count: string;
          created_at: Date;
        }>(
          `SELECT
             c.id, c.post_id, COALESCE(NULLIF(p.title, ''), LEFT(p.note, 60)) AS post_title,
             p.country_name, p.country_flag, c.user_id, c.author_name, c.author_handle, c.body, c.is_deleted,
             (c.seed_score + COALESCE((SELECT SUM(v.value) FROM community_comment_votes v WHERE v.comment_id = c.id), 0))::text AS score,
             (SELECT COUNT(*)::text FROM community_reports cr WHERE cr.target_type = 'comment' AND cr.target_id = c.id) AS report_count,
             c.created_at
           FROM community_comments c
           LEFT JOIN community_posts p ON p.id = c.post_id
           ${whereSql}
           ORDER BY c.created_at DESC
           LIMIT $${params.length - 1} OFFSET $${params.length}`,
          params
        );
        res.json({
          type: 'comments',
          total: Number(countRes.rows[0]?.cnt ?? 0),
          page,
          limit,
          items: rowsRes.rows.map((r) => ({
            id: r.id,
            postId: r.post_id,
            postTitle: r.post_title || 'Post',
            countryName: r.country_name || 'World',
            countryFlag: r.country_flag || '🌍',
            userId: r.user_id,
            authorName: r.author_name,
            authorHandle: r.author_handle,
            body: r.body,
            isDeleted: r.is_deleted,
            score: Number(r.score),
            reportCount: Number(r.report_count),
            createdAt: r.created_at.toISOString(),
          })),
        });
        return;
      }

      if (type === 'reviews') {
        const conds: string[] = [];
        const params: unknown[] = [];
        if (q) {
          params.push(`%${q}%`);
          const i = params.length;
          conds.push(`(r.body ILIKE $${i} OR r.monument_id ILIKE $${i} OR u.username ILIKE $${i} OR u.display_name ILIKE $${i})`);
        }
        if (reportedOnly) {
          conds.push(`EXISTS (SELECT 1 FROM community_reports cr WHERE cr.target_type = 'review' AND cr.target_id = r.id)`);
        }
        const whereSql = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
        const countRes = await pool.query<{ cnt: string }>(
          `SELECT COUNT(*)::text AS cnt FROM landmark_reviews r JOIN users u ON u.id = r.user_id ${whereSql}`,
          params
        );
        params.push(limit, offset);
        const rowsRes = await pool.query<{
          id: string;
          monument_id: string;
          user_id: string;
          author_name: string;
          author_handle: string;
          rating: number;
          body: string;
          score: string;
          report_count: string;
          created_at: Date;
        }>(
          `SELECT
             r.id, r.monument_id, r.user_id, u.display_name AS author_name, '@' || u.username AS author_handle,
             r.rating, r.body,
             COALESCE((SELECT SUM(v.value) FROM landmark_review_votes v WHERE v.review_id = r.id), 0)::text AS score,
             (SELECT COUNT(*)::text FROM community_reports cr WHERE cr.target_type = 'review' AND cr.target_id = r.id) AS report_count,
             r.created_at
           FROM landmark_reviews r
           JOIN users u ON u.id = r.user_id
           ${whereSql}
           ORDER BY r.created_at DESC
           LIMIT $${params.length - 1} OFFSET $${params.length}`,
          params
        );
        res.json({
          type: 'reviews',
          total: Number(countRes.rows[0]?.cnt ?? 0),
          page,
          limit,
          items: rowsRes.rows.map((r) => ({
            id: r.id,
            monumentId: r.monument_id,
            userId: r.user_id,
            authorName: r.author_name,
            authorHandle: r.author_handle,
            rating: r.rating,
            body: r.body,
            score: Number(r.score),
            reportCount: Number(r.report_count),
            createdAt: r.created_at.toISOString(),
          })),
        });
        return;
      }

      // Default: posts
      const conds: string[] = [];
      const params: unknown[] = [];
      if (q) {
        params.push(`%${q}%`);
        const i = params.length;
        conds.push(`(p.title ILIKE $${i} OR p.note ILIKE $${i} OR p.author_handle ILIKE $${i} OR p.country_name ILIKE $${i})`);
      }
      if (reportedOnly) {
        conds.push(`EXISTS (SELECT 1 FROM community_reports cr WHERE cr.target_type = 'post' AND cr.target_id = p.id)`);
      }
      const whereSql = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
      const countRes = await pool.query<{ cnt: string }>(
        `SELECT COUNT(*)::text AS cnt FROM community_posts p ${whereSql}`,
        params
      );
      params.push(limit, offset);
      const rowsRes = await pool.query<{
        id: string;
        user_id: string | null;
        author_name: string;
        author_handle: string;
        country_id: string;
        country_name: string;
        country_flag: string;
        flair: string;
        title: string;
        note: string;
        monument_name: string;
        score: string;
        comment_count: string;
        report_count: string;
        created_at: Date;
      }>(
        `SELECT
           p.id, p.user_id, p.author_name, p.author_handle, p.country_id, p.country_name, p.country_flag,
           p.flair, p.title, p.note, p.monument_name,
           (p.seed_likes + COALESCE((SELECT SUM(v.value) FROM community_post_votes v WHERE v.post_id = p.id), 0))::text AS score,
           (SELECT COUNT(*)::text FROM community_comments c WHERE c.post_id = p.id AND c.is_deleted = FALSE) AS comment_count,
           (SELECT COUNT(*)::text FROM community_reports cr WHERE cr.target_type = 'post' AND cr.target_id = p.id) AS report_count,
           p.created_at
         FROM community_posts p
         ${whereSql}
         ORDER BY p.created_at DESC
         LIMIT $${params.length - 1} OFFSET $${params.length}`,
        params
      );
      res.json({
        type: 'posts',
        total: Number(countRes.rows[0]?.cnt ?? 0),
        page,
        limit,
        items: rowsRes.rows.map((r) => ({
          id: r.id,
          userId: r.user_id,
          authorName: r.author_name,
          authorHandle: r.author_handle,
          countryId: r.country_id,
          countryName: r.country_name,
          countryFlag: r.country_flag,
          flair: r.flair,
          title: r.title,
          note: r.note,
          monumentName: r.monument_name,
          score: Number(r.score),
          commentCount: Number(r.comment_count),
          reportCount: Number(r.report_count),
          createdAt: r.created_at.toISOString(),
        })),
      });
    } catch (err) {
      console.error('admin content error:', err);
      res.status(500).json({ error: 'Could not load content.' });
    }
  });

  router.delete('/content/:type/:id', async (req: Request, res: Response) => {
    try {
      const targetType = String(req.params.type ?? '');
      const targetId = String(req.params.id ?? '');
      if (!['post', 'comment', 'review'].includes(targetType) || !UUID_RE.test(targetId)) {
        res.status(400).json({ error: 'Invalid content target.' });
        return;
      }

      const reason = typeof req.body?.reason === 'string' && req.body.reason.trim()
        ? req.body.reason.trim().slice(0, 200)
        : 'Removed by administrator';

      let authorUserId: string | null = null;
      if (targetType === 'post') {
        const found = await pool.query<{ user_id: string | null }>(`SELECT user_id FROM community_posts WHERE id = $1`, [targetId]);
        if (!found.rows[0]) {
          res.status(404).json({ error: 'Post not found.' });
          return;
        }
        authorUserId = found.rows[0].user_id;
        await pool.query(`DELETE FROM community_posts WHERE id = $1`, [targetId]);
      } else if (targetType === 'comment') {
        const found = await pool.query<{ user_id: string | null }>(`SELECT user_id FROM community_comments WHERE id = $1`, [targetId]);
        if (!found.rows[0]) {
          res.status(404).json({ error: 'Comment not found.' });
          return;
        }
        authorUserId = found.rows[0].user_id;
        const childRes = await pool.query<{ cnt: string }>(`SELECT COUNT(*)::text AS cnt FROM community_comments WHERE parent_id = $1`, [targetId]);
        if (Number(childRes.rows[0]?.cnt ?? 0) > 0) {
          await pool.query(`UPDATE community_comments SET is_deleted = TRUE, body = '[removed by moderator]' WHERE id = $1`, [targetId]);
        } else {
          await pool.query(`DELETE FROM community_comments WHERE id = $1`, [targetId]);
        }
      } else {
        const found = await pool.query<{ user_id: string }>(`SELECT user_id FROM landmark_reviews WHERE id = $1`, [targetId]);
        if (!found.rows[0]) {
          res.status(404).json({ error: 'Review not found.' });
          return;
        }
        authorUserId = found.rows[0].user_id;
        await pool.query(`DELETE FROM landmark_reviews WHERE id = $1`, [targetId]);
      }

      await pool.query(`DELETE FROM community_reports WHERE target_type = $1 AND target_id = $2`, [targetType, targetId]);
      await pool.query(
        `INSERT INTO moderation_logs (target_type, target_id, author_user_id, action, reason)
         VALUES ($1, $2, $3, 'admin_removed', $4)`,
        [targetType, targetId, authorUserId, reason]
      );
      await logAdminAction(req, 'content_delete', targetType, targetId, { authorUserId, reason });

      res.json({ ok: true, message: `Removed ${targetType} and cleared associated reports.` });
    } catch (err) {
      console.error('admin delete content error:', err);
      res.status(500).json({ error: 'Could not delete content.' });
    }
  });

  /* ---------------- 4. Moderation Queue, Reports & Audit Logs ---------------- */
  router.get('/moderation', async (_req: Request, res: Response) => {
    try {
      const [reportsRes, modLogsRes, auditLogsRes] = await Promise.all([
        pool.query<{
          target_type: 'post' | 'comment' | 'review';
          target_id: string;
          report_count: string;
          latest_report_at: Date;
          reasons: string[];
          details_list: string[];
          reporters: string[];
        }>(`
          SELECT
            cr.target_type,
            cr.target_id::text AS target_id,
            COUNT(*)::text AS report_count,
            MAX(cr.created_at) AS latest_report_at,
            ARRAY_AGG(cr.reason ORDER BY cr.created_at DESC) AS reasons,
            ARRAY_AGG(cr.details ORDER BY cr.created_at DESC) AS details_list,
            ARRAY_AGG('@' || u.username ORDER BY cr.created_at DESC) AS reporters
          FROM community_reports cr
          JOIN users u ON u.id = cr.reporter_user_id
          GROUP BY cr.target_type, cr.target_id
          ORDER BY COUNT(*) DESC, MAX(cr.created_at) DESC
          LIMIT 60
        `),
        pool.query<{
          id: string;
          target_type: string;
          target_id: string;
          author_user_id: string | null;
          author_handle: string | null;
          action: string;
          reason: string;
          score_at_action: number | null;
          created_at: Date;
        }>(`
          SELECT ml.id::text, ml.target_type, ml.target_id, ml.author_user_id,
                 CASE WHEN u.username IS NOT NULL THEN '@' || u.username ELSE NULL END AS author_handle,
                 ml.action, ml.reason, ml.score_at_action, ml.created_at
          FROM moderation_logs ml
          LEFT JOIN users u ON u.id = ml.author_user_id
          ORDER BY ml.created_at DESC
          LIMIT 80
        `),
        pool.query<{
          id: string;
          admin_email: string;
          action: string;
          target_type: string;
          target_id: string;
          details: Record<string, unknown>;
          ip_address: string;
          created_at: Date;
        }>(`
          SELECT id::text, admin_email, action, target_type, target_id, details, ip_address, created_at
          FROM admin_audit_logs
          ORDER BY created_at DESC
          LIMIT 80
        `),
      ]);

      // Enrich open report groups with live content preview
      const queue = await Promise.all(
        reportsRes.rows.map(async (g) => {
          let preview = '[Content already deleted]';
          let authorHandle = 'unknown';
          let authorUserId: string | null = null;
          let score = 0;
          let meta = '';

          if (g.target_type === 'post') {
            const p = await pool.query<{
              title: string;
              note: string;
              author_handle: string;
              user_id: string | null;
              country_flag: string;
              country_name: string;
              score: string;
            }>(
              `SELECT p.title, p.note, p.author_handle, p.user_id, p.country_flag, p.country_name,
                      (p.seed_likes + COALESCE((SELECT SUM(v.value) FROM community_post_votes v WHERE v.post_id = p.id), 0))::text AS score
               FROM community_posts p WHERE p.id = $1`,
              [g.target_id]
            );
            if (p.rows[0]) {
              preview = `${p.rows[0].title ? `${p.rows[0].title} — ` : ''}${p.rows[0].note}`.slice(0, 260);
              authorHandle = p.rows[0].author_handle;
              authorUserId = p.rows[0].user_id;
              score = Number(p.rows[0].score);
              meta = `${p.rows[0].country_flag} ${p.rows[0].country_name}`;
            }
          } else if (g.target_type === 'comment') {
            const c = await pool.query<{
              body: string;
              author_handle: string;
              user_id: string | null;
              score: string;
            }>(
              `SELECT c.body, c.author_handle, c.user_id,
                      (c.seed_score + COALESCE((SELECT SUM(v.value) FROM community_comment_votes v WHERE v.comment_id = c.id), 0))::text AS score
               FROM community_comments c WHERE c.id = $1`,
              [g.target_id]
            );
            if (c.rows[0]) {
              preview = c.rows[0].body.slice(0, 260);
              authorHandle = c.rows[0].author_handle;
              authorUserId = c.rows[0].user_id;
              score = Number(c.rows[0].score);
              meta = 'Reply thread';
            }
          } else {
            const r = await pool.query<{
              body: string;
              monument_id: string;
              rating: number;
              user_id: string;
              username: string;
              score: string;
            }>(
              `SELECT r.body, r.monument_id, r.rating, r.user_id, u.username,
                      COALESCE((SELECT SUM(v.value) FROM landmark_review_votes v WHERE v.review_id = r.id), 0)::text AS score
               FROM landmark_reviews r JOIN users u ON u.id = r.user_id WHERE r.id = $1`,
              [g.target_id]
            );
            if (r.rows[0]) {
              preview = r.rows[0].body.slice(0, 260);
              authorHandle = `@${r.rows[0].username}`;
              authorUserId = r.rows[0].user_id;
              score = Number(r.rows[0].score);
              meta = `${r.rows[0].monument_id} (${r.rows[0].rating}/5)`;
            }
          }

          return {
            targetType: g.target_type,
            targetId: g.target_id,
            reportCount: Number(g.report_count),
            latestReportAt: g.latest_report_at.toISOString(),
            reasons: g.reasons,
            details: g.details_list.filter(Boolean),
            reporters: g.reporters,
            preview,
            authorHandle,
            authorUserId,
            score,
            meta,
          };
        })
      );

      res.json({
        queue,
        moderationLogs: modLogsRes.rows.map((l) => ({
          id: l.id,
          targetType: l.target_type,
          targetId: l.target_id,
          authorUserId: l.author_user_id,
          authorHandle: l.author_handle,
          action: l.action,
          reason: l.reason,
          scoreAtAction: l.score_at_action,
          createdAt: l.created_at.toISOString(),
        })),
        auditLogs: auditLogsRes.rows.map((a) => ({
          id: a.id,
          adminEmail: a.admin_email,
          action: a.action,
          targetType: a.target_type,
          targetId: a.target_id,
          details: a.details,
          ipAddress: a.ip_address,
          createdAt: a.created_at.toISOString(),
        })),
      });
    } catch (err) {
      console.error('admin moderation error:', err);
      res.status(500).json({ error: 'Could not load moderation data.' });
    }
  });

  router.post('/reports/resolve', async (req: Request, res: Response) => {
    try {
      const targetType = typeof req.body?.targetType === 'string' ? req.body.targetType : '';
      const targetId = typeof req.body?.targetId === 'string' ? req.body.targetId : '';
      const resolution = typeof req.body?.resolution === 'string' ? req.body.resolution : '';
      if (!['post', 'comment', 'review'].includes(targetType) || !UUID_RE.test(targetId)) {
        res.status(400).json({ error: 'Invalid report target.' });
        return;
      }

      if (resolution === 'dismiss') {
        const del = await pool.query(
          `DELETE FROM community_reports WHERE target_type = $1 AND target_id = $2`,
          [targetType, targetId]
        );
        await logAdminAction(req, 'reports_dismiss', targetType, targetId, { dismissed: del.rowCount ?? 0 });
        res.json({ ok: true, message: `Dismissed ${del.rowCount ?? 0} report(s).` });
        return;
      }

      if (resolution === 'remove' || resolution === 'remove_and_mute' || resolution === 'remove_and_ban') {
        let authorUserId: string | null = null;
        if (targetType === 'post') {
          const r = await pool.query<{ user_id: string | null }>(`SELECT user_id FROM community_posts WHERE id = $1`, [targetId]);
          authorUserId = r.rows[0]?.user_id ?? null;
          await pool.query(`DELETE FROM community_posts WHERE id = $1`, [targetId]);
        } else if (targetType === 'comment') {
          const r = await pool.query<{ user_id: string | null }>(`SELECT user_id FROM community_comments WHERE id = $1`, [targetId]);
          authorUserId = r.rows[0]?.user_id ?? null;
          const ch = await pool.query<{ cnt: string }>(`SELECT COUNT(*)::text AS cnt FROM community_comments WHERE parent_id = $1`, [targetId]);
          if (Number(ch.rows[0]?.cnt ?? 0) > 0) {
            await pool.query(`UPDATE community_comments SET is_deleted = TRUE, body = '[removed by moderator]' WHERE id = $1`, [targetId]);
          } else {
            await pool.query(`DELETE FROM community_comments WHERE id = $1`, [targetId]);
          }
        } else {
          const r = await pool.query<{ user_id: string }>(`SELECT user_id FROM landmark_reviews WHERE id = $1`, [targetId]);
          authorUserId = r.rows[0]?.user_id ?? null;
          await pool.query(`DELETE FROM landmark_reviews WHERE id = $1`, [targetId]);
        }

        await pool.query(`DELETE FROM community_reports WHERE target_type = $1 AND target_id = $2`, [targetType, targetId]);
        await pool.query(
          `INSERT INTO moderation_logs (target_type, target_id, author_user_id, action, reason)
           VALUES ($1, $2, $3, 'admin_removed', 'Removed from moderation reports queue')`,
          [targetType, targetId, authorUserId]
        );

        let extraNote = '';
        if (authorUserId && authorUserId !== req.user!.id) {
          const authorRes = await pool.query<{ email: string; google_id: string | null }>(
            `SELECT email, google_id FROM users WHERE id = $1`,
            [authorUserId]
          );
          const isAdminAuthor = Boolean(authorRes.rows[0]?.google_id) && isAdminEmail(authorRes.rows[0]?.email);
          if (!isAdminAuthor) {
            if (resolution === 'remove_and_mute') {
              const until = new Date(Date.now() + 24 * 60 * 60 * 1000);
              await pool.query(`UPDATE users SET muted_until = $2 WHERE id = $1`, [authorUserId, until]);
              extraNote = ' and muted author for 24h';
            } else if (resolution === 'remove_and_ban') {
              await pool.query(
                `UPDATE users SET is_banned = TRUE, banned_reason = 'Removed content & suspended by moderator', banned_at = NOW() WHERE id = $1`,
                [authorUserId]
              );
              await pool.query(`DELETE FROM sessions WHERE user_id = $1`, [authorUserId]);
              extraNote = ' and suspended author';
            }
          }
        }

        await logAdminAction(req, `report_${resolution}`, targetType, targetId, { authorUserId });
        res.json({ ok: true, message: `Removed ${targetType}${extraNote}.` });
        return;
      }

      res.status(400).json({ error: 'Invalid resolution action.' });
    } catch (err) {
      console.error('admin resolve report error:', err);
      res.status(500).json({ error: 'Could not resolve report.' });
    }
  });

  /* ---------------- 5. Communities Breakdown ---------------- */
  router.get('/communities', async (_req: Request, res: Response) => {
    try {
      const result = await pool.query<{
        country_id: string;
        country_name: string;
        country_flag: string;
        post_count: string;
        comment_count: string;
        member_count: string;
        total_score: string;
        latest_at: Date | null;
      }>(`
        WITH post_stats AS (
          SELECT
            p.country_id,
            MAX(p.country_name) AS country_name,
            MAX(p.country_flag) AS country_flag,
            COUNT(DISTINCT p.id)::bigint AS post_count,
            COALESCE(SUM(p.seed_likes), 0)::bigint AS seed_sum,
            MAX(p.created_at) AS latest_at
          FROM community_posts p
          GROUP BY p.country_id
        ),
        comment_stats AS (
          SELECT p.country_id, COUNT(c.id)::bigint AS comment_count
          FROM community_comments c
          JOIN community_posts p ON p.id = c.post_id
          WHERE c.is_deleted = FALSE
          GROUP BY p.country_id
        ),
        vote_stats AS (
          SELECT p.country_id, COALESCE(SUM(v.value), 0)::bigint AS vote_sum
          FROM community_post_votes v
          JOIN community_posts p ON p.id = v.post_id
          GROUP BY p.country_id
        ),
        mem_stats AS (
          SELECT country_id, COUNT(*)::bigint AS member_count
          FROM community_memberships
          GROUP BY country_id
        )
        SELECT
          COALESCE(ps.country_id, ms.country_id) AS country_id,
          COALESCE(ps.country_name, COALESCE(ps.country_id, ms.country_id)) AS country_name,
          COALESCE(ps.country_flag, '🌍') AS country_flag,
          COALESCE(ps.post_count, 0)::text AS post_count,
          COALESCE(cs.comment_count, 0)::text AS comment_count,
          COALESCE(ms.member_count, 0)::text AS member_count,
          (COALESCE(ps.seed_sum, 0) + COALESCE(vs.vote_sum, 0))::text AS total_score,
          ps.latest_at
        FROM post_stats ps
        FULL OUTER JOIN mem_stats ms ON ms.country_id = ps.country_id
        LEFT JOIN comment_stats cs ON cs.country_id = COALESCE(ps.country_id, ms.country_id)
        LEFT JOIN vote_stats vs ON vs.country_id = COALESCE(ps.country_id, ms.country_id)
        ORDER BY COALESCE(ps.post_count, 0) DESC, COALESCE(ms.member_count, 0) DESC
        LIMIT 100
      `);

      res.json({
        communities: result.rows.map((r) => ({
          countryId: r.country_id,
          countryName: r.country_name,
          countryFlag: r.country_flag,
          postCount: Number(r.post_count),
          commentCount: Number(r.comment_count),
          memberCount: Number(r.member_count),
          totalScore: Number(r.total_score),
          latestAt: r.latest_at ? r.latest_at.toISOString() : null,
        })),
      });
    } catch (err) {
      console.error('admin communities error:', err);
      res.status(500).json({ error: 'Could not load communities.' });
    }
  });

  /* ---------------- 5b. User Feedback Inbox ---------------- */
  router.get('/feedback', async (req: Request, res: Response) => {
    try {
      const status = typeof req.query.status === 'string' ? req.query.status : 'all';
      const category = typeof req.query.category === 'string' ? req.query.category : 'all';
      const conds: string[] = [];
      const params: unknown[] = [];

      if (['open', 'reviewed', 'resolved'].includes(status)) {
        params.push(status);
        conds.push(`status = $${params.length}`);
      }
      if (['bug', 'landmark_request', 'feature', 'other'].includes(category)) {
        params.push(category);
        conds.push(`category = $${params.length}`);
      }
      const whereSql = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
      const rows = await pool.query<{
        id: string;
        user_id: string | null;
        author_handle: string;
        author_email: string;
        category: 'bug' | 'landmark_request' | 'feature' | 'other';
        message: string;
        page_url: string;
        user_agent: string;
        status: 'open' | 'reviewed' | 'resolved';
        admin_note: string;
        created_at: Date;
        updated_at: Date;
      }>(
        `SELECT id, user_id, author_handle, author_email, category, message, page_url, user_agent, status, admin_note, created_at, updated_at
         FROM user_feedback
         ${whereSql}
         ORDER BY CASE WHEN status = 'open' THEN 0 WHEN status = 'reviewed' THEN 1 ELSE 2 END, created_at DESC
         LIMIT 100`,
        params
      );

      res.json({
        items: rows.rows.map((r) => ({
          id: r.id,
          userId: r.user_id,
          authorHandle: r.author_handle,
          authorEmail: r.author_email,
          category: r.category,
          message: r.message,
          pageUrl: r.page_url,
          userAgent: r.user_agent,
          status: r.status,
          adminNote: r.admin_note,
          createdAt: r.created_at.toISOString(),
          updatedAt: r.updated_at.toISOString(),
        })),
      });
    } catch (err) {
      console.error('admin feedback list error:', err);
      res.status(500).json({ error: 'Could not load feedback inbox.' });
    }
  });

  router.patch('/feedback/:id', async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id ?? '');
      if (!UUID_RE.test(id)) {
        res.status(400).json({ error: 'Invalid feedback ID.' });
        return;
      }
      const status = typeof req.body?.status === 'string' ? req.body.status : undefined;
      const adminNote = typeof req.body?.adminNote === 'string' ? req.body.adminNote.trim().slice(0, 500) : undefined;
      if (status && !['open', 'reviewed', 'resolved'].includes(status)) {
        res.status(400).json({ error: 'Invalid status.' });
        return;
      }

      const upd = await pool.query<{ id: string; status: string; admin_note: string }>(
        `UPDATE user_feedback
         SET status = COALESCE($2, status),
             admin_note = COALESCE($3, admin_note),
             updated_at = NOW()
         WHERE id = $1
         RETURNING id, status, admin_note`,
        [id, status ?? null, adminNote ?? null]
      );
      if (!upd.rows[0]) {
        res.status(404).json({ error: 'Feedback entry not found.' });
        return;
      }
      await logAdminAction(req, 'feedback_update', 'feedback', id, { status: upd.rows[0].status, hasNote: Boolean(adminNote) });
      res.json({ ok: true, status: upd.rows[0].status, adminNote: upd.rows[0].admin_note });
    } catch (err) {
      console.error('admin feedback update error:', err);
      res.status(500).json({ error: 'Could not update feedback entry.' });
    }
  });

  router.delete('/feedback/:id', async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id ?? '');
      if (!UUID_RE.test(id)) {
        res.status(400).json({ error: 'Invalid feedback ID.' });
        return;
      }
      const del = await pool.query(`DELETE FROM user_feedback WHERE id = $1`, [id]);
      if (del.rowCount === 0) {
        res.status(404).json({ error: 'Feedback entry not found.' });
        return;
      }
      await logAdminAction(req, 'feedback_delete', 'feedback', id, {});
      res.json({ ok: true, message: 'Feedback entry deleted.' });
    } catch (err) {
      console.error('admin feedback delete error:', err);
      res.status(500).json({ error: 'Could not delete feedback entry.' });
    }
  });

  /* ---------------- 6. Safe CSV Export ---------------- */
  router.get('/export/users.csv', async (req: Request, res: Response) => {
    try {
      const rows = await pool.query<{
        username: string;
        display_name: string;
        email: string;
        has_google: boolean;
        total_xp: number;
        unlocked_count: number;
        is_banned: boolean;
        muted_until: Date | null;
        created_at: Date;
        last_seen_at: Date | null;
      }>(`
        SELECT username, display_name, email, (google_id IS NOT NULL) AS has_google,
               total_xp, unlocked_count, is_banned, muted_until, created_at, last_seen_at
        FROM users
        ORDER BY created_at DESC
        LIMIT 10000
      `);

      await logAdminAction(req, 'export_users_csv', 'export', 'users', { rowCount: rows.rows.length });

      const header = ['username', 'display_name', 'email', 'auth_provider', 'total_xp', 'badges', 'status', 'created_at', 'last_seen_at'];
      const lines = [header.join(',')];
      for (const r of rows.rows) {
        const status = r.is_banned
          ? 'banned'
          : r.muted_until && r.muted_until.getTime() > Date.now()
            ? 'muted'
            : 'active';
        lines.push(
          [
            csvCell(r.username),
            csvCell(r.display_name),
            csvCell(r.email),
            csvCell(r.has_google ? 'google' : 'email'),
            csvCell(r.total_xp),
            csvCell(r.unlocked_count),
            csvCell(status),
            csvCell(r.created_at.toISOString()),
            csvCell(r.last_seen_at ? r.last_seen_at.toISOString() : ''),
          ].join(',')
        );
      }

      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="voxelglobe-explorers-${new Date().toISOString().slice(0, 10)}.csv"`);
      res.send(lines.join('\n'));
    } catch (err) {
      console.error('admin export csv error:', err);
      res.status(500).json({ error: 'Could not export users.' });
    }
  });

  return router;
}
