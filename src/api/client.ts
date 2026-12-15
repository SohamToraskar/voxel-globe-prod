import type { CommunityPost, ExplorerUser, LeaderboardEntry } from '../types/globe';
import type { XpEvent } from '../engine/xpLedger';
import type { QuizState } from '../engine/quizStore';

export interface SyncedProgress {
  unlockedIds: string[];
  quizState: QuizState;
  xpEvents: XpEvent[];
}

export interface AuthSessionResponse {
  user: ExplorerUser | null;
  progress: SyncedProgress | null;
}

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = typeof data?.error === 'string' ? data.error : `Request failed (${res.status})`;
    throw new ApiError(msg, res.status);
  }
  return data as T;
}

export const GOOGLE_AUTH_URL = '/api/auth/google';

export function fetchAuthProviders(): Promise<{ google: boolean }> {
  return apiFetch<{ google: boolean }>('/api/auth/providers');
}

export function fetchMe(): Promise<AuthSessionResponse> {
  return apiFetch<AuthSessionResponse>('/api/auth/me');
}

export function registerAccount(input: {
  username: string;
  displayName: string;
  email: string;
  password: string;
  avatarColor: string;
  homeFlag: string;
}): Promise<AuthSessionResponse> {
  return apiFetch<AuthSessionResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function loginAccount(identifier: string, password: string): Promise<AuthSessionResponse> {
  return apiFetch<AuthSessionResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ identifier, password }),
  });
}

export function logoutAccount(): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>('/api/auth/logout', { method: 'POST' });
}

export function updateProfile(input: {
  displayName?: string;
  avatarColor?: string;
  homeFlag?: string;
}): Promise<AuthSessionResponse> {
  return apiFetch<AuthSessionResponse>('/api/auth/profile', {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

export function syncProgress(input: {
  unlockedIds: string[];
  xpEvents: XpEvent[];
  quizState: QuizState;
  questXp: number;
}): Promise<AuthSessionResponse> {
  return apiFetch<AuthSessionResponse>('/api/progress/sync', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function fetchCommunityPosts(): Promise<{ posts: CommunityPost[] }> {
  return apiFetch<{ posts: CommunityPost[] }>('/api/community/posts');
}

export function createCommunityPost(input: {
  monumentId: string;
  monumentName: string;
  countryFlag: string;
  countryName: string;
  badgeEarned: string;
  note: string;
}): Promise<{ post: CommunityPost; xpGranted: number }> {
  return apiFetch<{ post: CommunityPost; xpGranted: number }>('/api/community/posts', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function toggleCommunityPostLike(postId: string): Promise<{ postId: string; liked: boolean; likes: number }> {
  return apiFetch<{ postId: string; liked: boolean; likes: number }>(`/api/community/posts/${postId}/like`, {
    method: 'POST',
  });
}

export function deleteCommunityPost(postId: string): Promise<{ ok: boolean; id: string }> {
  return apiFetch<{ ok: boolean; id: string }>(`/api/community/posts/${postId}`, {
    method: 'DELETE',
  });
}

export function fetchLeaderboard(): Promise<{ entries: LeaderboardEntry[]; currentUserRank: number | null }> {
  return apiFetch<{ entries: LeaderboardEntry[]; currentUserRank: number | null }>('/api/leaderboard');
}
