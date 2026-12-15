import type { VoxelAvatarConfig } from '../data/voxelAvatar';
import type {
  CommunityComment,
  CommunityPost,
  ExplorerProfileData,
  ExplorerUser,
  ForumSortMode,
  LeaderboardEntry,
} from '../types/globe';
import type { XpEvent } from '../engine/xpLedger';
import type { QuizState } from '../engine/quizStore';

export interface DailyBadgeQuota {
  day: string;
  used: number;
  limit: number;
  remaining: number;
  todayIds?: string[];
  resetsAt: string;
}

export interface DailyPostQuota {
  day: string;
  used: number;
  limit: number;
  remaining: number;
  resetsAt: string;
}

export interface SyncedProgress {
  unlockedIds: string[];
  quizState: QuizState;
  xpEvents: XpEvent[];
  dailyBadges?: DailyBadgeQuota;
  dailyPosts?: DailyPostQuota;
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

export interface CommunityFeedResponse {
  posts: CommunityPost[];
  postCounts: Record<string, number>;
  memberCounts: Record<string, number>;
  joinedCountryIds: string[];
  dailyPosts?: DailyPostQuota | null;
}

export function undoMonumentBadge(monumentId: string, questXp: number): Promise<AuthSessionResponse> {
  return apiFetch<AuthSessionResponse>(`/api/monuments/${encodeURIComponent(monumentId)}/undo`, {
    method: 'POST',
    body: JSON.stringify({ questXp }),
  });
}

export function fetchCommunityPosts(opts?: {
  countryId?: string;
  sort?: ForumSortMode;
  flair?: string;
  q?: string;
}): Promise<CommunityFeedResponse> {
  const params = new URLSearchParams();
  if (opts?.countryId && opts.countryId !== 'world') params.set('countryId', opts.countryId);
  if (opts?.sort) params.set('sort', opts.sort);
  if (opts?.flair && opts.flair !== 'All') params.set('flair', opts.flair);
  if (opts?.q?.trim()) params.set('q', opts.q.trim());
  const qs = params.toString();
  return apiFetch<CommunityFeedResponse>(`/api/community/posts${qs ? `?${qs}` : ''}`);
}

export function createCommunityPost(input: {
  countryId: string;
  communitySlug: string;
  countryFlag: string;
  countryName: string;
  title: string;
  flair: string;
  note: string;
  monumentId?: string;
  monumentName?: string;
  badgeEarned?: string;
}): Promise<{ post: CommunityPost; xpGranted: number; pioneerBonus: number; dailyPosts?: DailyPostQuota }> {
  return apiFetch<{ post: CommunityPost; xpGranted: number; pioneerBonus: number; dailyPosts?: DailyPostQuota }>(
    '/api/community/posts',
    {
      method: 'POST',
      body: JSON.stringify(input),
    }
  );
}

export function voteCommunityPost(
  postId: string,
  value: -1 | 0 | 1
): Promise<{
  postId: string;
  score: number;
  userVote: -1 | 0 | 1;
  likes: number;
  liked: boolean;
  voterXpGranted?: number;
}> {
  return apiFetch<{
    postId: string;
    score: number;
    userVote: -1 | 0 | 1;
    likes: number;
    liked: boolean;
    voterXpGranted?: number;
  }>(`/api/community/posts/${postId}/vote`, {
    method: 'POST',
    body: JSON.stringify({ value }),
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

export function fetchCommunityPostById(postId: string): Promise<{ post: CommunityPost }> {
  return apiFetch<{ post: CommunityPost }>(`/api/community/posts/${encodeURIComponent(postId)}`);
}

export function updateCommunityPost(
  postId: string,
  input: { title: string; flair: string; note: string }
): Promise<{ post: { id: string; title: string; flair: string; note: string; editedAt: string } }> {
  return apiFetch<{ post: { id: string; title: string; flair: string; note: string; editedAt: string } }>(
    `/api/community/posts/${postId}`,
    {
      method: 'PATCH',
      body: JSON.stringify(input),
    }
  );
}

export function fetchPostComments(
  postId: string
): Promise<{ comments: CommunityComment[]; acceptedCommentId: string | null }> {
  return apiFetch<{ comments: CommunityComment[]; acceptedCommentId: string | null }>(
    `/api/community/posts/${postId}/comments`
  );
}

export function createPostComment(
  postId: string,
  input: { body: string; parentId?: string | null }
): Promise<{ comment: CommunityComment; xpGranted: number }> {
  return apiFetch<{ comment: CommunityComment; xpGranted: number }>(`/api/community/posts/${postId}/comments`, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function voteComment(
  commentId: string,
  value: -1 | 0 | 1
): Promise<{ commentId: string; score: number; userVote: -1 | 0 | 1; voterXpGranted?: number }> {
  return apiFetch<{ commentId: string; score: number; userVote: -1 | 0 | 1; voterXpGranted?: number }>(
    `/api/community/comments/${commentId}/vote`,
    {
      method: 'POST',
      body: JSON.stringify({ value }),
    }
  );
}

export function updateComment(
  commentId: string,
  body: string
): Promise<{ comment: { id: string; body: string; editedAt: string } }> {
  return apiFetch<{ comment: { id: string; body: string; editedAt: string } }>(
    `/api/community/comments/${commentId}`,
    {
      method: 'PATCH',
      body: JSON.stringify({ body }),
    }
  );
}

export function deleteComment(commentId: string): Promise<{ ok: boolean; id: string; softDeleted: boolean }> {
  return apiFetch<{ ok: boolean; id: string; softDeleted: boolean }>(`/api/community/comments/${commentId}`, {
    method: 'DELETE',
  });
}

export function acceptBestAnswer(
  postId: string,
  commentId: string
): Promise<{ postId: string; acceptedCommentId: string | null; xpGrantedToAuthor: number }> {
  return apiFetch<{ postId: string; acceptedCommentId: string | null; xpGrantedToAuthor: number }>(
    `/api/community/posts/${postId}/accept/${commentId}`,
    { method: 'POST' }
  );
}

export function toggleCommunityMembership(
  countryId: string
): Promise<{ countryId: string; joined: boolean; memberCount: number; xpGranted?: number }> {
  return apiFetch<{ countryId: string; joined: boolean; memberCount: number; xpGranted?: number }>(
    `/api/community/memberships/${countryId}`,
    { method: 'POST' }
  );
}

export function fetchExplorerProfile(usernameOrHandle: string): Promise<{ profile: ExplorerProfileData }> {
  const clean = encodeURIComponent(usernameOrHandle.trim().replace(/^@/, ''));
  return apiFetch<{ profile: ExplorerProfileData }>(`/api/users/${clean}`);
}

export function updateExplorerProfile(input: {
  username?: string;
  displayName?: string;
  bio?: string;
  homeFlag?: string;
  avatarColor?: string;
  avatarConfig?: VoxelAvatarConfig;
  completeOnboarding?: boolean;
}): Promise<AuthSessionResponse> {
  return apiFetch<AuthSessionResponse>('/api/auth/profile', {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

export function fetchLeaderboard(): Promise<{ entries: LeaderboardEntry[]; currentUserRank: number | null }> {
  return apiFetch<{ entries: LeaderboardEntry[]; currentUserRank: number | null }>('/api/leaderboard');
}
