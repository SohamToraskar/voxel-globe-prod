import type { VoxelAvatarConfig } from '../data/voxelAvatar';

async function adminFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    credentials: 'include',
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });
  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    // non-json response
  }
  if (!res.ok) {
    const err = new Error(
      (data && typeof data === 'object' && 'error' in data && typeof (data as { error: unknown }).error === 'string'
        ? (data as { error: string }).error
        : `Request failed (${res.status})`)
    ) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  return data as T;
}

export interface AdminOverviewData {
  kpis: {
    totalUsers: number;
    users24h: number;
    users7d: number;
    googleUsers: number;
    emailUsers: number;
    bannedUsers: number;
    mutedUsers: number;
    dau: number;
    wau: number;
    activeSessions: number;
    totalPosts: number;
    posts24h: number;
    totalComments: number;
    comments24h: number;
    totalReviews: number;
    avgReviewRating: number;
    totalMemberships: number;
    openReports: number;
    reportedTargets: number;
    autoRemovals7d: number;
    blockedSubmissions7d: number;
    totalXpAwarded: number;
    totalBadgesUnlocked: number;
    openFeedback: number;
  };
  series: {
    day: string;
    users: number;
    posts: number;
    comments: number;
    reviews: number;
  }[];
  topCommunities: {
    countryId: string;
    countryName: string;
    countryFlag: string;
    postCount: number;
    memberCount: number;
    latestAt: string | null;
  }[];
  topLandmarks: {
    monumentId: string;
    reviewCount: number;
    avgRating: number;
  }[];
  xpSources: {
    source: string;
    events: number;
    totalXp: number;
  }[];
  recentActivity: {
    kind: 'signup' | 'post' | 'review' | 'moderation' | string;
    id: string;
    label: string;
    actor: string;
    createdAt: string;
  }[];
  system: {
    apiVersion: string;
    nodeVersion: string;
    platform: string;
    uptimeSec: number;
    rssMb: number;
    heapUsedMb: number;
    heapTotalMb: number;
    dbSizeMb: number;
    dbConnections: number;
    poolTotal: number;
    poolIdle: number;
    adminEmails: string[];
    moderationRules: {
      downvoteAutoRemove: number;
      reportAutoRemove: number;
      maxStrikesPer24h: number;
    };
  };
}

export interface AdminUserRow {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatarColor: string;
  avatarUrl: string | null;
  avatarConfig?: VoxelAvatarConfig | null;
  hasGoogle: boolean;
  isAdmin: boolean;
  homeFlag: string;
  totalXp: number;
  unlockedCount: number;
  isBanned: boolean;
  bannedReason: string;
  bannedAt: string | null;
  mutedUntil: string | null;
  lastSeenAt: string | null;
  createdAt: string;
  postCount: number;
  commentCount: number;
  reviewCount: number;
  strikeCount: number;
  activeSessions: number;
}

export interface AdminContentPost {
  id: string;
  userId: string | null;
  authorName: string;
  authorHandle: string;
  countryId: string;
  countryName: string;
  countryFlag: string;
  flair: string;
  title: string;
  note: string;
  monumentName: string;
  score: number;
  commentCount: number;
  reportCount: number;
  createdAt: string;
}

export interface AdminContentComment {
  id: string;
  postId: string;
  postTitle: string;
  countryName: string;
  countryFlag: string;
  userId: string | null;
  authorName: string;
  authorHandle: string;
  body: string;
  isDeleted: boolean;
  score: number;
  reportCount: number;
  createdAt: string;
}

export interface AdminContentReview {
  id: string;
  monumentId: string;
  userId: string;
  authorName: string;
  authorHandle: string;
  rating: number;
  body: string;
  score: number;
  reportCount: number;
  createdAt: string;
}

export interface AdminReportGroup {
  targetType: 'post' | 'comment' | 'review';
  targetId: string;
  reportCount: number;
  latestReportAt: string;
  reasons: string[];
  details: string[];
  reporters: string[];
  preview: string;
  authorHandle: string;
  authorUserId: string | null;
  score: number;
  meta: string;
}

export interface AdminModerationLog {
  id: string;
  targetType: string;
  targetId: string;
  authorUserId: string | null;
  authorHandle: string | null;
  action: string;
  reason: string;
  scoreAtAction: number | null;
  createdAt: string;
}

export interface AdminAuditLog {
  id: string;
  adminEmail: string;
  action: string;
  targetType: string;
  targetId: string;
  details: Record<string, unknown>;
  ipAddress: string;
  createdAt: string;
}

export interface AdminCommunityStat {
  countryId: string;
  countryName: string;
  countryFlag: string;
  postCount: number;
  commentCount: number;
  memberCount: number;
  totalScore: number;
  latestAt: string | null;
}

export function fetchAdminOverview(): Promise<AdminOverviewData> {
  return adminFetch<AdminOverviewData>('/api/admin/overview');
}

export function fetchAdminUsers(params: {
  q?: string;
  filter?: string;
  sort?: string;
  page?: number;
  limit?: number;
}): Promise<{ total: number; page: number; limit: number; users: AdminUserRow[] }> {
  const qs = new URLSearchParams();
  if (params.q) qs.set('q', params.q);
  if (params.filter) qs.set('filter', params.filter);
  if (params.sort) qs.set('sort', params.sort);
  if (params.page) qs.set('page', String(params.page));
  if (params.limit) qs.set('limit', String(params.limit));
  return adminFetch(`/api/admin/users?${qs.toString()}`);
}

export function adminMutateUser(
  userId: string,
  body:
    | { action: 'ban'; reason?: string }
    | { action: 'unban' }
    | { action: 'mute'; hours: number }
    | { action: 'unmute' }
    | { action: 'adjustXp'; delta: number; reason?: string }
    | { action: 'resetDailyQuotas' }
    | { action: 'revokeSessions' }
): Promise<{ ok: boolean; message: string; totalXp?: number; mutedUntil?: string }> {
  return adminFetch(`/api/admin/users/${encodeURIComponent(userId)}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
}

export function fetchAdminContent(params: {
  type: 'posts' | 'comments' | 'reviews';
  q?: string;
  reported?: boolean;
  page?: number;
  limit?: number;
}): Promise<{
  type: 'posts' | 'comments' | 'reviews';
  total: number;
  page: number;
  limit: number;
  items: (AdminContentPost | AdminContentComment | AdminContentReview)[];
}> {
  const qs = new URLSearchParams({ type: params.type });
  if (params.q) qs.set('q', params.q);
  if (params.reported) qs.set('reported', '1');
  if (params.page) qs.set('page', String(params.page));
  if (params.limit) qs.set('limit', String(params.limit));
  return adminFetch(`/api/admin/content?${qs.toString()}`);
}

export function adminDeleteContent(
  type: 'post' | 'comment' | 'review',
  id: string,
  reason?: string
): Promise<{ ok: boolean; message: string }> {
  return adminFetch(`/api/admin/content/${type}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    body: JSON.stringify({ reason }),
  });
}

export function fetchAdminModeration(): Promise<{
  queue: AdminReportGroup[];
  moderationLogs: AdminModerationLog[];
  auditLogs: AdminAuditLog[];
}> {
  return adminFetch('/api/admin/moderation');
}

export function adminResolveReport(input: {
  targetType: 'post' | 'comment' | 'review';
  targetId: string;
  resolution: 'dismiss' | 'remove' | 'remove_and_mute' | 'remove_and_ban';
}): Promise<{ ok: boolean; message: string }> {
  return adminFetch('/api/admin/reports/resolve', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function fetchAdminCommunities(): Promise<{ communities: AdminCommunityStat[] }> {
  return adminFetch('/api/admin/communities');
}

export interface AdminFeedbackItem {
  id: string;
  userId: string | null;
  authorHandle: string;
  authorEmail: string;
  category: 'bug' | 'landmark_request' | 'feature' | 'other';
  message: string;
  pageUrl: string;
  userAgent: string;
  status: 'open' | 'reviewed' | 'resolved';
  adminNote: string;
  createdAt: string;
  updatedAt: string;
}

export function fetchAdminFeedback(params?: {
  status?: string;
  category?: string;
}): Promise<{ items: AdminFeedbackItem[] }> {
  const qs = new URLSearchParams();
  if (params?.status) qs.set('status', params.status);
  if (params?.category) qs.set('category', params.category);
  const query = qs.toString();
  return adminFetch(`/api/admin/feedback${query ? `?${query}` : ''}`);
}

export function adminUpdateFeedback(
  id: string,
  body: { status?: 'open' | 'reviewed' | 'resolved'; adminNote?: string }
): Promise<{ ok: boolean; status: string; adminNote: string }> {
  return adminFetch(`/api/admin/feedback/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
}

export function adminDeleteFeedback(id: string): Promise<{ ok: boolean; message: string }> {
  return adminFetch(`/api/admin/feedback/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
