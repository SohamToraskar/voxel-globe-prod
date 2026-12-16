import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { pool } from './db.js';

export const SESSION_COOKIE_NAME = 'vg_session';
const SESSION_TTL_DAYS = 30;
const SCRYPT_KEYLEN = 64;
const LAST_SEEN_THROTTLE_MS = 5 * 60 * 1000;
const lastSeenTouchCache = new Map<string, number>();

const DEFAULT_ADMIN_EMAILS = ['sohamtoraskar0@gmail.com'];

export function getAdminEmails(): Set<string> {
  const raw = process.env.ADMIN_EMAILS;
  if (raw && raw.trim()) {
    const parsed = raw
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    if (parsed.length > 0) return new Set(parsed);
  }
  return new Set(DEFAULT_ADMIN_EMAILS);
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return getAdminEmails().has(email.trim().toLowerCase());
}

export function isVerifiedAdminIdentity(
  email: string | null | undefined,
  hasGoogle: boolean,
  isBanned = false
): boolean {
  return Boolean(hasGoogle && !isBanned && isAdminEmail(email));
}

export interface AuthenticatedUser {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatarColor: string;
  avatarUrl: string | null;
  hasGoogle: boolean;
  isAdmin: boolean;
  isBanned: boolean;
  mutedUntil: string | null;
  homeFlag: string;
  totalXp: number;
  unlockedCount: number;
  createdAt: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
      sessionTokenHash?: string;
    }
  }
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(password, salt, SCRYPT_KEYLEN, (err, key) => {
      if (err) reject(err);
      else resolve(key);
    });
  });
  return `scrypt:${salt}:${derived.toString('hex')}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parts = stored.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, hex] = parts;
  const expected = Buffer.from(hex, 'hex');
  const derived = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(password, salt, expected.length, (err, key) => {
      if (err) reject(err);
      else resolve(key);
    });
  });
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function makeInitials(displayName: string, username: string): string {
  const cleaned = displayName.trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  if (cleaned.length >= 2) {
    return cleaned.slice(0, 2).toUpperCase();
  }
  return username.slice(0, 2).toUpperCase() || 'EX';
}

export async function createSession(userId: string): Promise<{ token: string; expiresAt: Date }> {
  const token = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000);
  await pool.query(
    `INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, $3)`,
    [tokenHash, userId, expiresAt]
  );
  return { token, expiresAt };
}

export function setSessionCookie(req: Request, res: Response, token: string, expiresAt: Date): void {
  const isHttps = req.secure || req.get('x-forwarded-proto') === 'https';
  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    expires: expiresAt,
    path: '/',
  });
}

export function clearSessionCookie(req: Request, res: Response): void {
  const isHttps = req.secure || req.get('x-forwarded-proto') === 'https';
  res.clearCookie(SESSION_COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    path: '/',
  });
}

export async function attachUser(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const token = req.cookies?.[SESSION_COOKIE_NAME];
    if (!token || typeof token !== 'string') {
      next();
      return;
    }
    const tokenHash = hashToken(token);
    const result = await pool.query<{
      id: string;
      username: string;
      display_name: string;
      email: string;
      avatar_color: string;
      avatar_url: string | null;
      google_id: string | null;
      is_banned: boolean;
      muted_until: Date | null;
      home_flag: string;
      total_xp: number;
      unlocked_count: number;
      created_at: Date;
    }>(
      `SELECT u.id, u.username, u.display_name, u.email, u.avatar_color,
              u.avatar_url, u.google_id, u.is_banned, u.muted_until,
              u.home_flag, u.total_xp, u.unlocked_count, u.created_at
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = $1 AND s.expires_at > NOW()`,
      [tokenHash]
    );
    const row = result.rows[0];
    if (row) {
      if (row.is_banned) {
        // Immediately revoke session for suspended accounts
        pool.query(`DELETE FROM sessions WHERE token_hash = $1`, [tokenHash]).catch(() => {});
        clearSessionCookie(req, res);
        next();
        return;
      }
      const hasGoogle = Boolean(row.google_id);
      req.user = {
        id: row.id,
        username: row.username,
        displayName: row.display_name,
        email: row.email,
        avatarColor: row.avatar_color,
        avatarUrl: row.avatar_url,
        hasGoogle,
        isAdmin: isVerifiedAdminIdentity(row.email, hasGoogle, row.is_banned),
        isBanned: false,
        mutedUntil: row.muted_until ? row.muted_until.toISOString() : null,
        homeFlag: row.home_flag,
        totalXp: row.total_xp,
        unlockedCount: row.unlocked_count,
        createdAt: row.created_at.toISOString(),
      };
      req.sessionTokenHash = tokenHash;

      // Gently refresh last_seen_at at most once every 5 minutes per user
      const now = Date.now();
      const prev = lastSeenTouchCache.get(row.id) ?? 0;
      if (now - prev > LAST_SEEN_THROTTLE_MS) {
        lastSeenTouchCache.set(row.id, now);
        if (lastSeenTouchCache.size > 5000) lastSeenTouchCache.clear();
        pool.query(`UPDATE users SET last_seen_at = NOW() WHERE id = $1`, [row.id]).catch(() => {});
      }
    }
  } catch (err) {
    console.error('attachUser error:', err);
  }
  next();
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({ error: 'Please sign in to continue.' });
    return;
  }
  next();
}

/**
 * Hardened Admin Gatekeeper:
 * - Always disables caching & indexing
 * - Re-verifies admin identity directly against PostgreSQL (email in ADMIN_EMAILS + Google OAuth linked + not banned)
 * - Verifies same-origin header on mutating requests (CSRF defense-in-depth)
 * - Returns HTTP 404 (stealth) to all unauthorized requests so admin endpoints stay invisible
 */
export async function requireAdmin(req: Request, res: Response, next: NextFunction): Promise<void> {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');

  if (!req.user || !req.sessionTokenHash) {
    res.status(404).json({ error: 'Not found' });
    return;
  }

  // Same-origin CSRF check on mutating admin requests
  if (req.method !== 'GET' && req.method !== 'HEAD' && req.method !== 'OPTIONS') {
    const host = (req.get('x-forwarded-host') || req.get('host') || '').split(',')[0].trim().toLowerCase();
    const originHeader = req.get('origin') || req.get('referer') || '';
    if (originHeader && host) {
      try {
        const parsed = new URL(originHeader);
        const originHost = parsed.host.toLowerCase();
        const isLocalDev =
          (host.startsWith('127.0.0.1:') || host.startsWith('localhost:')) &&
          (originHost.startsWith('127.0.0.1:') || originHost.startsWith('localhost:'));
        if (originHost !== host && !isLocalDev) {
          res.status(404).json({ error: 'Not found' });
          return;
        }
      } catch {
        res.status(404).json({ error: 'Not found' });
        return;
      }
    }
  }

  try {
    const check = await pool.query<{
      id: string;
      email: string;
      google_id: string | null;
      is_banned: boolean;
    }>(
      `SELECT u.id, u.email, u.google_id, u.is_banned
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = $1 AND s.expires_at > NOW() AND u.id = $2
       LIMIT 1`,
      [req.sessionTokenHash, req.user.id]
    );
    const row = check.rows[0];
    if (!row || !isVerifiedAdminIdentity(row.email, Boolean(row.google_id), row.is_banned)) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    next();
  } catch (err) {
    console.error('requireAdmin error:', err);
    res.status(404).json({ error: 'Not found' });
  }
}
