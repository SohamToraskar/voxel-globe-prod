import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { pool } from './db.js';

export const SESSION_COOKIE_NAME = 'vg_session';
const SESSION_TTL_DAYS = 30;
const SCRYPT_KEYLEN = 64;

export interface AuthenticatedUser {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatarColor: string;
  avatarUrl: string | null;
  hasGoogle: boolean;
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

export async function attachUser(req: Request, _res: Response, next: NextFunction): Promise<void> {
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
      home_flag: string;
      total_xp: number;
      unlocked_count: number;
      created_at: Date;
    }>(
      `SELECT u.id, u.username, u.display_name, u.email, u.avatar_color,
              u.avatar_url, u.google_id, u.home_flag, u.total_xp, u.unlocked_count, u.created_at
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = $1 AND s.expires_at > NOW()`,
      [tokenHash]
    );
    const row = result.rows[0];
    if (row) {
      req.user = {
        id: row.id,
        username: row.username,
        displayName: row.display_name,
        email: row.email,
        avatarColor: row.avatar_color,
        avatarUrl: row.avatar_url,
        hasGoogle: Boolean(row.google_id),
        homeFlag: row.home_flag,
        totalXp: row.total_xp,
        unlockedCount: row.unlocked_count,
        createdAt: row.created_at.toISOString(),
      };
      req.sessionTokenHash = tokenHash;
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
