import type { VoxelAvatarConfig } from '../data/voxelAvatar';
import type {
  CommunityComment,
  CommunityPost,
  ExplorerProfileData,
  ExplorerUser,
  ForumSortMode,
  LandmarkReview,
  LandmarkReviewsResponse,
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

export function logoutAllDevices(): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>('/api/auth/logout-all', { method: 'POST' });
}

export function requestPasswordReset(email: string): Promise<{ ok: boolean; message: string }> {
  return apiFetch<{ ok: boolean; message: string }>('/api/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export function confirmPasswordReset(input: {
  token: string;
  newPassword: string;
}): Promise<{ ok: boolean; message: string }> {
  return apiFetch<{ ok: boolean; message: string }>('/api/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function updateAccountPassword(input: {
  currentPassword?: string;
  newPassword: string;
}): Promise<{ ok: boolean; hasPassword: boolean; message: string }> {
  return apiFetch<{ ok: boolean; hasPassword: boolean; message: string }>('/api/auth/password', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function deleteMyAccount(input: {
  confirmUsername: string;
  password?: string;
}): Promise<{ ok: boolean; message: string }> {
  return apiFetch<{ ok: boolean; message: string }>('/api/auth/account', {
    method: 'DELETE',
    body: JSON.stringify(input),
  });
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
  autoRemoved?: boolean;
  removedReason?: string;
}> {
  return apiFetch<{
    postId: string;
    score: number;
    userVote: -1 | 0 | 1;
    likes: number;
    liked: boolean;
    voterXpGranted?: number;
    autoRemoved?: boolean;
    removedReason?: string;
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
): Promise<{
  commentId: string;
  score: number;
  userVote: -1 | 0 | 1;
  voterXpGranted?: number;
  autoRemoved?: boolean;
  softDeleted?: boolean;
  removedReason?: string;
}> {
  return apiFetch<{
    commentId: string;
    score: number;
    userVote: -1 | 0 | 1;
    voterXpGranted?: number;
    autoRemoved?: boolean;
    softDeleted?: boolean;
    removedReason?: string;
  }>(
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

/* ---------------- Landmark Reviews & Voxel Cube Ratings ---------------- */
export function fetchLandmarkReviews(
  monumentId: string,
  sort: 'top' | 'new' = 'top'
): Promise<LandmarkReviewsResponse> {
  return apiFetch<LandmarkReviewsResponse>(
    `/api/landmarks/${encodeURIComponent(monumentId)}/reviews?sort=${sort}`
  );
}

export function upsertLandmarkReview(
  monumentId: string,
  input: { rating: 1 | 2 | 3 | 4 | 5; body: string }
): Promise<{ review: LandmarkReview; xpGranted: number; isUpdate: boolean }> {
  return apiFetch<{ review: LandmarkReview; xpGranted: number; isUpdate: boolean }>(
    `/api/landmarks/${encodeURIComponent(monumentId)}/reviews`,
    {
      method: 'POST',
      body: JSON.stringify(input),
    }
  );
}

export function voteLandmarkReview(
  reviewId: string,
  value: -1 | 0 | 1
): Promise<{
  reviewId: string;
  score: number;
  userVote: -1 | 0 | 1;
  voterXpGranted?: number;
  autoRemoved?: boolean;
  removedReason?: string;
}> {
  return apiFetch<{
    reviewId: string;
    score: number;
    userVote: -1 | 0 | 1;
    voterXpGranted?: number;
    autoRemoved?: boolean;
    removedReason?: string;
  }>(`/api/landmarks/reviews/${reviewId}/vote`, {
    method: 'POST',
    body: JSON.stringify({ value }),
  });
}

export function deleteLandmarkReview(reviewId: string): Promise<{ ok: boolean; id: string }> {
  return apiFetch<{ ok: boolean; id: string }>(`/api/landmarks/reviews/${reviewId}`, {
    method: 'DELETE',
  });
}

export type ReportReason = 'spam' | 'harassment' | 'hate_speech' | 'inappropriate' | 'misinformation';

export function reportCommunityContent(input: {
  targetType: 'post' | 'comment' | 'review';
  targetId: string;
  reason: ReportReason;
  details?: string;
}): Promise<{
  ok: boolean;
  autoRemoved: boolean;
  softDeleted?: boolean;
  message: string;
}> {
  return apiFetch<{
    ok: boolean;
    autoRemoved: boolean;
    softDeleted?: boolean;
    message: string;
  }>('/api/community/report', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export type FeedbackCategory = 'bug' | 'landmark_request' | 'feature' | 'other';

export function submitUserFeedback(input: {
  category: FeedbackCategory;
  message: string;
  contactEmail?: string;
  pageUrl?: string;
}): Promise<{ ok: boolean; id: string; message: string }> {
  return apiFetch<{ ok: boolean; id: string; message: string }>('/api/feedback', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export interface UserNotification {
  id: string;
  type: 'reply_post' | 'reply_comment' | 'best_answer' | 'post_upvote' | 'comment_upvote' | 'review_upvote' | string;
  actorName: string;
  actorHandle: string;
  title: string;
  body: string;
  countryId: string;
  postId: string | null;
  monumentId: string | null;
  isRead: boolean;
  createdAt: string;
}

export function fetchNotifications(): Promise<{ unreadCount: number; notifications: UserNotification[] }> {
  return apiFetch<{ unreadCount: number; notifications: UserNotification[] }>('/api/notifications');
}

export function markNotificationsRead(input: { id?: string; all?: boolean }): Promise<{ ok: boolean; unreadCount: number }> {
  return apiFetch<{ ok: boolean; unreadCount: number }>('/api/notifications/read', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}
