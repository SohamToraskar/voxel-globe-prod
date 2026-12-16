import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Cloud,
  Compass,
  Eye,
  EyeOff,
  Flame,
  Globe2,
  KeyRound,
  LogOut,
  MessageSquare,
  Palette,
  Shield,
  Sparkles,
  Trash2,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import type { ExplorerProfileData, ExplorerUser } from '../types/globe';
import {
  deleteMyAccount,
  fetchAuthProviders,
  fetchExplorerProfile,
  GOOGLE_AUTH_URL,
  logoutAllDevices,
  updateAccountPassword,
  updateExplorerProfile,
  type AuthSessionResponse,
} from '../api/client';
import { getRankProgress } from '../data/progression';
import { FLAIR_MAP, getGeoCommunityById } from '../data/communitySlugs';
import { XP_SOURCES, XP_SOURCES_BY_ID, type XpSourceId } from '../data/xpSources';
import { MONUMENTS } from '../data/monuments';
import { normalizeAvatarConfig, type VoxelAvatarConfig } from '../data/voxelAvatar';
import { VoxelAvatar, VoxelAvatarCustomizer } from './VoxelAvatar';
import { HomeFlagPicker } from './HomeFlagPicker';
import { ProfileSkeleton, VoxelSpinner } from './VoxelSkeletons';

const FORUM_XP_SOURCE_IDS = new Set<string>([
  'forum_post',
  'forum_first_country_post',
  'forum_comment',
  'upvote_received',
  'forum_helpful_voter',
  'forum_join_community',
  'landmark_review',
  'accepted_answer',
]);

const QUIZ_XP_SOURCE_IDS = new Set<string>([
  'quiz_where',
  'quiz_silhouette',
  'quiz_flags',
  'quiz_achievement',
]);

const SOURCE_ICONS: Record<string, string> = {
  forum_post: '📝',
  forum_first_country_post: '🚩',
  forum_comment: '💬',
  upvote_received: '🔥',
  forum_helpful_voter: '👍',
  forum_join_community: '🌐',
  landmark_review: '🧊',
  accepted_answer: '🏆',
  daily_visit: '☀️',
  quiz_where: '🗺️',
  quiz_silhouette: '🧩',
  quiz_flags: '🚩',
  quiz_achievement: '⭐',
};

const BADGE_COLOR_SWATCHES = [
  '#38bdf8',
  '#f59e0b',
  '#a855f7',
  '#10b981',
  '#f43f5e',
  '#06b6d4',
  '#ec4899',
  '#eab308',
];

const GoogleMark: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3c-1.07.72-2.45 1.14-4.08 1.14-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.25 14.26A7.2 7.2 0 0 1 4.88 12c0-.78.14-1.54.37-2.26v-3.1H1.25a12 12 0 0 0 0 10.72l4-3.1Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.77c1.76 0 3.35.61 4.6 1.8l3.45-3.45C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.25 6.64l4 3.1C6.2 6.89 8.86 4.77 12 4.77Z"
    />
  </svg>
);

interface ExplorerProfileModalProps {
  username: string;
  currentUser?: ExplorerUser | null;
  syncing?: boolean;
  onClose: () => void;
  onOpenCommunity: (countryId: string) => void;
  onOpenPost: (countryId: string, postId: string) => void;
  onProfileSaved?: (session: AuthSessionResponse) => void;
  onLogout?: () => Promise<void>;
  onPasswordUpdated?: () => void;
  onAccountDeleted?: () => Promise<void>;
}

type ProfileTab = 'overview' | 'posts' | 'comments' | 'rewards' | 'security';
type RewardFilter = 'all' | 'forum' | 'quiz' | 'daily';

function formatMemberDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', year: 'numeric' });
  } catch {
    return 'Explorer';
  }
}

function formatEventTime(ts: number): string {
  const diffSec = Math.max(1, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'Just now';
  const min = Math.floor(diffSec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  if (day < 30) return `${day}d ago`;
  return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export const ExplorerProfileModal: React.FC<ExplorerProfileModalProps> = ({
  username,
  currentUser,
  syncing = false,
  onClose,
  onOpenCommunity,
  onOpenPost,
  onProfileSaved,
  onLogout,
  onPasswordUpdated,
  onAccountDeleted,
}) => {
  const [profile, setProfile] = useState<ExplorerProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ProfileTab>('overview');
  const [rewardFilter, setRewardFilter] = useState<RewardFilter>('all');
  const [googleEnabled, setGoogleEnabled] = useState<boolean>(false);
  const [signingOut, setSigningOut] = useState(false);

  // Self edit + Avatar Studio state
  const [editing, setEditing] = useState(false);
  const [editUsername, setEditUsername] = useState('');
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editFlag, setEditFlag] = useState('🌍');
  const [editColor, setEditColor] = useState('#38bdf8');
  const [editAvatar, setEditAvatar] = useState<VoxelAvatarConfig>(() =>
    normalizeAvatarConfig(null, username)
  );
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Account & Security state (personal only)
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [pwSaving, setPwSaving] = useState(false);
  const [pwFeedback, setPwFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [loggingOutAll, setLoggingOutAll] = useState(false);
  const [deleteExpanded, setDeleteExpanded] = useState(false);
  const [deleteConfirmUser, setDeleteConfirmUser] = useState('');
  const [deleteConfirmPw, setDeleteConfirmPw] = useState('');
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchAuthProviders()
      .then((res) => {
        if (active) setGoogleEnabled(Boolean(res.google));
      })
      .catch(() => {
        if (active) setGoogleEnabled(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    setActiveTab('overview');
    setEditing(false);

    fetchExplorerProfile(username)
      .then((res) => {
        if (!active) return;
        setProfile(res.profile);
        setEditUsername(res.profile.username);
        setEditName(res.profile.displayName);
        setEditBio(res.profile.bio ?? '');
        setEditFlag(res.profile.homeFlag || '🌍');
        setEditColor(res.profile.avatarColor || '#38bdf8');
        setEditAvatar(normalizeAvatarConfig(res.profile.avatarConfig, res.profile.username));
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Could not load explorer profile.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [username]);

  const rankProgress = useMemo(
    () => (profile ? getRankProgress(profile.totalXp) : null),
    [profile?.totalXp]
  );

  const milestones = useMemo(() => {
    if (!profile) return [];
    return [
      {
        id: 'first-post',
        icon: '📝',
        title: 'First Field Note',
        desc: 'Published at least 1 post in any G/ community',
        unlocked: profile.stats.postCount >= 1,
      },
      {
        id: 'pioneer',
        icon: '🚩',
        title: 'Country Pioneer',
        desc: 'First explorer to start a country’s G/ community (+40 XP)',
        unlocked: profile.stats.pioneerCount >= 1,
      },
      {
        id: 'karma-10',
        icon: '🔥',
        title: 'Rising Voice',
        desc: 'Earned 10+ net upvotes across posts and replies',
        unlocked: profile.karma >= 10,
      },
      {
        id: 'karma-50',
        icon: '⭐',
        title: 'Community Favorite',
        desc: 'Earned 50+ Forum Karma from fellow explorers',
        unlocked: profile.karma >= 50,
      },
      {
        id: 'helpful-guide',
        icon: '💬',
        title: 'Thread Conversationalist',
        desc: 'Shared 3+ replies in community discussions',
        unlocked: profile.stats.commentCount >= 3,
      },
      {
        id: 'best-answer',
        icon: '🏆',
        title: 'Trusted Guide',
        desc: 'Earned a Best Answer badge (+60 XP) on a thread',
        unlocked: profile.stats.acceptedAnswerCount >= 1,
      },
      {
        id: 'polyglot',
        icon: '🌐',
        title: 'Global Chronicler',
        desc: 'Posted across 3+ different G/<Country> communities',
        unlocked: profile.stats.countriesPostedCount >= 3,
      },
      {
        id: 'collector',
        icon: '🏛️',
        title: 'Landmark Hunter',
        desc: 'Collected 25+ 3D voxel landmark badges',
        unlocked: profile.unlockedCount >= 25,
      },
    ];
  }, [profile]);

  const rewardStats = useMemo(() => {
    if (!profile || !profile.isSelf) {
      return { todayTotal: 0, weekTotal: 0, filteredEvents: [] as ExplorerProfileData['recentXpEvents'] };
    }
    const todayMap = profile.todayXpBySource ?? {};
    const todayTotal = Object.values(todayMap).reduce((sum, n) => sum + n, 0);
    const weekCutoff = Date.now() - 7 * 86_400_000;
    const weekTotal = profile.recentXpEvents
      .filter((e) => e.ts >= weekCutoff)
      .reduce((sum, e) => sum + e.xp, 0);

    const filteredEvents = profile.recentXpEvents.filter((ev) => {
      if (rewardFilter === 'forum') return FORUM_XP_SOURCE_IDS.has(ev.source);
      if (rewardFilter === 'quiz') return QUIZ_XP_SOURCE_IDS.has(ev.source);
      if (rewardFilter === 'daily') return ev.source === 'daily_visit';
      return true;
    });

    return { todayTotal, weekTotal, filteredEvents };
  }, [profile, rewardFilter]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    setSaveError(null);
    try {
      const session = await updateExplorerProfile({
        username: editUsername.trim(),
        displayName: editName.trim(),
        bio: editBio.trim(),
        homeFlag: editFlag,
        avatarColor: editColor,
        avatarConfig: editAvatar,
      });
      setProfile((prev) =>
        prev
          ? {
              ...prev,
              username: session.user?.username ?? prev.username,
              handle: session.user?.username ? `@${session.user.username}` : prev.handle,
              displayName: session.user?.displayName ?? editName.trim(),
              bio: session.user?.bio ?? editBio.trim(),
              homeFlag: session.user?.homeFlag ?? editFlag,
              avatarColor: session.user?.avatarColor ?? editColor,
              avatarConfig: session.user?.avatarConfig ?? editAvatar,
              initials: session.user?.initials ?? prev.initials,
            }
          : prev
      );
      setEditing(false);
      onProfileSaved?.(session);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Could not save profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      style={{ zIndex: 95 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-card glass-panel-strong"
        style={{
          width: 'min(820px, 95vw)',
          maxHeight: '89dvh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          padding: 0,
        }}
      >
        <div className="voxel-biome-strip" />

        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 18px',
            borderBottom: '1px solid rgba(56, 189, 248, 0.2)',
            background: 'rgba(8, 14, 30, 0.92)',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={16} color="#38bdf8" />
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '13.5px',
                fontWeight: 800,
                color: '#f8fafc',
                letterSpacing: '0.02em',
              }}
            >
              {profile?.isSelf ? 'MY EXPLORER PASSPORT' : 'EXPLORER PROFILE'}
            </span>
            {profile?.isSelf && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '2px 8px',
                  fontSize: '10.5px',
                  fontWeight: 600,
                  color: '#6ee7b7',
                  background: 'rgba(16, 185, 129, 0.14)',
                  border: '1px solid rgba(52, 211, 153, 0.32)',
                }}
              >
                <Cloud size={11} /> {syncing ? 'Syncing...' : 'Cloud Synced'}
              </span>
            )}
            {profile?.isAmbassador && (
              <span
                style={{
                  padding: '2px 7px',
                  fontSize: '10px',
                  fontWeight: 700,
                  color: '#fde68a',
                  background: 'rgba(251, 191, 36, 0.16)',
                  border: '1px solid rgba(251, 191, 36, 0.35)',
                }}
              >
                ✨ Founding Ambassador
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {profile?.isSelf && onLogout && (
              <button
                type="button"
                disabled={signingOut}
                onClick={async () => {
                  setSigningOut(true);
                  try {
                    await onLogout();
                  } finally {
                    setSigningOut(false);
                  }
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '5px 10px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  color: '#fda4af',
                  background: 'rgba(244, 63, 94, 0.14)',
                  border: '1px solid rgba(251, 113, 133, 0.35)',
                  opacity: signingOut ? 0.6 : 1,
                }}
              >
                {signingOut ? (
                  <VoxelSpinner size={11} label="Signing out..." />
                ) : (
                  <>
                    <LogOut size={12} />
                    <span>Sign Out</span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile"
              style={{
                width: '30px',
                height: '30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#94a3b8',
                background: 'rgba(15, 23, 42, 0.75)',
                border: '1px solid rgba(148, 197, 255, 0.16)',
              }}
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div
          className="thin-scroll"
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            padding: '18px 20px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          {loading ? (
            <ProfileSkeleton />
          ) : error || !profile || !rankProgress ? (
            <div style={{ padding: '44px 16px', textAlign: 'center', color: '#fda4af', fontSize: '13px' }}>
              {error ?? 'Explorer not found.'}
            </div>
          ) : (
            <>
              {/* Hero Identity Card */}
              <div
                style={{
                  background:
                    'linear-gradient(135deg, rgba(14, 165, 233, 0.14), rgba(99, 102, 241, 0.12) 55%, rgba(15, 23, 42, 0.85))',
                  border: '1px solid rgba(56, 189, 248, 0.28)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
                    <VoxelAvatar
                      config={editing ? editAvatar : profile.avatarConfig}
                      photoUrl={profile.avatarUrl}
                      seed={profile.username}
                      size={68}
                      alt={profile.displayName}
                      borderColor={editing ? editColor : profile.avatarColor}
                    />

                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <h2
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '20px',
                            fontWeight: 800,
                            color: '#f8fafc',
                            lineHeight: 1.15,
                          }}
                        >
                          {profile.homeFlag} {profile.displayName}
                        </h2>
                        <span
                          style={{
                            padding: '2px 8px',
                            fontSize: '11px',
                            fontWeight: 700,
                            color: rankProgress.tier.color,
                            background: 'rgba(15, 23, 42, 0.78)',
                            border: `1px solid ${rankProgress.tier.color}66`,
                          }}
                        >
                          {rankProgress.tier.icon} {rankProgress.tier.name}
                        </span>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          marginTop: '4px',
                          fontSize: '12px',
                          color: '#94a3b8',
                          flexWrap: 'wrap',
                        }}
                      >
                        <span style={{ color: '#7dd3fc', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                          {profile.handle}
                        </span>
                        {profile.globalRank && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#fde68a', fontWeight: 700 }}>
                            <Trophy size={12} /> Rank #{profile.globalRank}
                          </span>
                        )}
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Calendar size={11} /> Joined {formatMemberDate(profile.memberSince)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {profile.isSelf && (
                    <button
                      type="button"
                      onClick={() => setEditing((v) => !v)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '7px 12px',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        color: '#e0f2fe',
                        background: editing
                          ? 'rgba(244, 63, 94, 0.2)'
                          : 'linear-gradient(135deg, rgba(14, 165, 233, 0.28), rgba(99, 102, 241, 0.26))',
                        border: editing
                          ? '1px solid rgba(251, 113, 133, 0.45)'
                          : '1px solid rgba(56, 189, 248, 0.45)',
                      }}
                    >
                      {editing ? <X size={12} /> : <Palette size={12} />}
                      <span>{editing ? 'Close Editor' : 'Edit Profile & Avatar'}</span>
                    </button>
                  )}
                </div>

                {/* Self Profile Editor + Voxel Avatar Studio */}
                {editing ? (
                  <form
                    onSubmit={handleSaveProfile}
                    style={{
                      background: 'rgba(8, 14, 30, 0.9)',
                      border: '1px solid rgba(56, 189, 248, 0.34)',
                      padding: '14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                    }}
                  >
                    <VoxelAvatarCustomizer
                      value={editAvatar}
                      photoUrl={profile.avatarUrl}
                      onChange={setEditAvatar}
                      compact
                    />

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                        gap: '8px',
                      }}
                    >
                      <div>
                        <label style={{ display: 'block', fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '4px' }}>
                          NICKNAME (DISPLAY NAME)
                        </label>
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          maxLength={40}
                          placeholder="Your display name"
                          required
                          style={{
                            width: '100%',
                            padding: '7px 10px',
                            background: 'rgba(15, 23, 42, 0.9)',
                            border: '1px solid rgba(148, 197, 255, 0.22)',
                            color: '#f8fafc',
                            fontSize: '12.5px',
                            fontWeight: 600,
                            boxSizing: 'border-box',
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '4px' }}>
                          USERNAME (@HANDLE)
                        </label>
                        <input
                          type="text"
                          value={editUsername}
                          onChange={(e) => setEditUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                          minLength={3}
                          maxLength={24}
                          placeholder="explorer_name"
                          required
                          style={{
                            width: '100%',
                            padding: '7px 10px',
                            background: 'rgba(15, 23, 42, 0.9)',
                            border: '1px solid rgba(148, 197, 255, 0.22)',
                            color: '#7dd3fc',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '12.5px',
                            fontWeight: 600,
                            boxSizing: 'border-box',
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '4px' }}>
                          HOME FLAG
                        </label>
                        <HomeFlagPicker value={editFlag} onChange={setEditFlag} ariaLabel="Home Flag" />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '4px' }}>
                        EXPLORER BIO
                      </label>
                      <textarea
                        rows={2}
                        value={editBio}
                        onChange={(e) => setEditBio(e.target.value)}
                        maxLength={240}
                        placeholder="Write a short explorer bio (favorite countries, travel style, landmarks you love)..."
                        style={{
                          width: '100%',
                          padding: '7px 10px',
                          background: 'rgba(15, 23, 42, 0.9)',
                          border: '1px solid rgba(148, 197, 255, 0.22)',
                          color: '#e2e8f0',
                          fontSize: '12px',
                          fontFamily: 'inherit',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>

                    {/* Badge Accent Color & Google Account Link */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '12px',
                        alignItems: 'end',
                      }}
                    >
                      <div>
                        <label style={{ display: 'block', fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
                          PASSPORT ACCENT COLOR
                        </label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {BADGE_COLOR_SWATCHES.map((c) => {
                            const active = editColor === c;
                            return (
                              <button
                                key={c}
                                type="button"
                                onClick={() => setEditColor(c)}
                                aria-label={`Accent color ${c}`}
                                style={{
                                  width: '26px',
                                  height: '26px',
                                  background: c,
                                  border: active ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.2)',
                                  boxShadow: active ? '0 0 0 2px #38bdf8' : 'none',
                                }}
                              />
                            );
                          })}
                        </div>
                      </div>

                      {(currentUser?.hasGoogle || googleEnabled) && (
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '10px',
                            padding: '8px 11px',
                            background: 'rgba(15, 23, 42, 0.72)',
                            border: '1px solid rgba(148, 197, 255, 0.16)',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                            <GoogleMark size={16} />
                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#f1f5f9' }}>
                                {currentUser?.hasGoogle ? 'Google Connected' : 'Link Google Sign-In'}
                              </div>
                              <div style={{ fontSize: '10px', color: '#94a3b8' }}>
                                {currentUser?.hasGoogle ? 'One-click login active' : 'Faster sign-in anytime'}
                              </div>
                            </div>
                          </div>
                          {currentUser?.hasGoogle ? (
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                padding: '3px 8px',
                                fontSize: '10.5px',
                                fontWeight: 700,
                                color: '#6ee7b7',
                                background: 'rgba(16, 185, 129, 0.16)',
                                border: '1px solid rgba(52, 211, 153, 0.35)',
                                flexShrink: 0,
                              }}
                            >
                              <Check size={11} /> Linked
                            </span>
                          ) : (
                            <a
                              href={GOOGLE_AUTH_URL}
                              style={{
                                padding: '5px 10px',
                                fontSize: '11px',
                                fontWeight: 700,
                                color: '#e0f2fe',
                                background: 'rgba(14, 165, 233, 0.22)',
                                border: '1px solid rgba(56, 189, 248, 0.45)',
                                textDecoration: 'none',
                                flexShrink: 0,
                              }}
                            >
                              Connect
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    {saveError && <div style={{ fontSize: '11.5px', color: '#fda4af' }}>{saveError}</div>}

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={() => setEditing(false)}
                        style={{
                          padding: '7px 12px',
                          fontSize: '12px',
                          color: '#94a3b8',
                          background: 'rgba(15, 23, 42, 0.8)',
                          border: '1px solid rgba(148, 197, 255, 0.16)',
                        }}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={saving}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          padding: '7px 15px',
                          fontSize: '12px',
                          fontWeight: 700,
                          color: '#fff',
                          background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                          border: '1px solid rgba(125, 211, 252, 0.45)',
                        }}
                      >
                        {saving ? (
                          <VoxelSpinner size={12} label="Saving..." />
                        ) : (
                          <>
                            <Check size={13} /> Save Profile &amp; Avatar
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                ) : (
                  <p style={{ fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.5, margin: 0 }}>
                    {profile.bio ||
                      (profile.isSelf
                        ? 'Click "Edit Profile & Avatar" above to customize your Voxel Avatar, username, and bio!'
                        : `Exploring planet Earth one voxel landmark at a time as ${profile.handle}.`)}
                  </p>
                )}

                {/* XP & Rank Bar */}
                <div
                  style={{
                    background: 'rgba(8, 14, 30, 0.72)',
                    border: '1px solid rgba(148, 197, 255, 0.14)',
                    padding: '10px 12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '7px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#38bdf8', fontFamily: 'var(--font-mono)' }}>
                      ⚡ {profile.totalXp.toLocaleString()} Total XP
                    </span>
                    <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                      {rankProgress.next
                        ? `${(rankProgress.next.minXp - profile.totalXp).toLocaleString()} XP to ${rankProgress.next.icon} ${rankProgress.next.name}`
                        : 'Max Rank Achieved!'}
                    </span>
                  </div>
                  <div className="progress-voxel" style={{ height: '8px' }}>
                    <div className="progress-voxel-fill" style={{ width: `${rankProgress.pct}%` }} />
                  </div>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', fontSize: '11px', color: '#cbd5e1' }}>
                    <span>🏛️ Landmarks: <strong style={{ color: '#f8fafc' }}>{profile.badgeXp.toLocaleString()} XP</strong></span>
                    <span>💬 Forum XP: <strong style={{ color: '#fb923c' }}>{profile.forumXp.toLocaleString()} XP</strong></span>
                    <span>🎯 Quests & Quizzes: <strong style={{ color: '#a78bfa' }}>{Math.max(0, profile.totalXp - profile.badgeXp - profile.forumXp).toLocaleString()} XP</strong></span>
                  </div>
                </div>
              </div>

              {/* 4 Key Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '8px' }}>
                <div className="glass-card" style={{ padding: '11px 12px' }}>
                  <div style={{ fontSize: '10.5px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Flame size={12} color="#fb923c" /> FORUM KARMA
                  </div>
                  <div style={{ fontSize: '19px', fontWeight: 800, color: '#fb923c', fontFamily: 'var(--font-mono)', marginTop: '3px' }}>
                    {profile.karma.toLocaleString()}
                  </div>
                </div>
                <div className="glass-card" style={{ padding: '11px 12px' }}>
                  <div style={{ fontSize: '10.5px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <MessageSquare size={12} color="#38bdf8" /> POSTS & REPLIES
                  </div>
                  <div style={{ fontSize: '19px', fontWeight: 800, color: '#f8fafc', fontFamily: 'var(--font-mono)', marginTop: '3px' }}>
                    {profile.stats.postCount} <span style={{ fontSize: '12px', color: '#64748b' }}>/ {profile.stats.commentCount}</span>
                  </div>
                </div>
                <div className="glass-card" style={{ padding: '11px 12px' }}>
                  <div style={{ fontSize: '10.5px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <CheckCircle2 size={12} color="#34d399" /> BEST ANSWERS
                  </div>
                  <div style={{ fontSize: '19px', fontWeight: 800, color: '#34d399', fontFamily: 'var(--font-mono)', marginTop: '3px' }}>
                    {profile.stats.acceptedAnswerCount}
                  </div>
                </div>
                <div className="glass-card" style={{ padding: '11px 12px' }}>
                  <div style={{ fontSize: '10.5px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Award size={12} color="#fbbf24" /> LANDMARKS
                  </div>
                  <div style={{ fontSize: '19px', fontWeight: 800, color: '#fde68a', fontFamily: 'var(--font-mono)', marginTop: '3px' }}>
                    {profile.unlockedCount} <span style={{ fontSize: '11px', color: '#64748b' }}>/ {MONUMENTS.length}</span>
                  </div>
                </div>
              </div>

              {/* Joined G/ Communities */}
              {profile.joinedCommunities.length > 0 && (
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', marginBottom: '7px', letterSpacing: '0.05em' }}>
                    ACTIVE G/ COMMUNITIES ({profile.joinedCommunities.length})
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {profile.joinedCommunities.slice(0, 16).map((cId) => {
                      const g = getGeoCommunityById(cId);
                      return (
                        <button
                          key={cId}
                          type="button"
                          onClick={() => {
                            onOpenCommunity(cId);
                            onClose();
                          }}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '4px 9px',
                            fontSize: '11.5px',
                            fontWeight: 600,
                            color: '#e0f2fe',
                            background: 'rgba(14, 165, 233, 0.14)',
                            border: '1px solid rgba(56, 189, 248, 0.28)',
                          }}
                        >
                          <span>{g.flag}</span>
                          <span>{g.displayTag}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Profile Section Tabs (Rewards Log is PERSONAL ONLY!) */}
              <div
                style={{
                  display: 'flex',
                  gap: '6px',
                  borderBottom: '1px solid rgba(148, 197, 255, 0.16)',
                  paddingBottom: '8px',
                  flexWrap: 'wrap',
                }}
              >
                {[
                  { id: 'overview' as const, label: 'Badges & Forum XP', icon: <Zap size={13} /> },
                  { id: 'posts' as const, label: `Posts (${profile.stats.postCount})`, icon: <Globe2 size={13} /> },
                  { id: 'comments' as const, label: `Replies (${profile.stats.commentCount})`, icon: <MessageSquare size={13} /> },
                  ...(profile.isSelf
                    ? [
                        { id: 'rewards' as const, label: 'My Reward Log', icon: <Sparkles size={13} /> },
                        { id: 'security' as const, label: 'Account & Security', icon: <Shield size={13} /> },
                      ]
                    : []),
                ].map((t) => {
                  const active = activeTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveTab(t.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 11px',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        background: active ? 'rgba(14, 165, 233, 0.24)' : 'rgba(15, 23, 42, 0.65)',
                        border: active
                          ? '1px solid rgba(56, 189, 248, 0.5)'
                          : '1px solid rgba(148, 197, 255, 0.14)',
                        color: active ? '#e0f2fe' : '#94a3b8',
                      }}
                    >
                      {t.icon}
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              {activeTab === 'overview' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {/* Forum XP Breakdown */}
                  <div className="glass-card" style={{ padding: '13px' }}>
                    <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#7dd3fc', marginBottom: '10px', letterSpacing: '0.04em' }}>
                      FORUM XP BREAKDOWN
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' }}>
                      {[
                        { label: 'G/ Posts (+25)', val: profile.forumXpBreakdown.posts, color: '#38bdf8' },
                        { label: 'Country Pioneer (+40)', val: profile.forumXpBreakdown.pioneer, color: '#fbbf24' },
                        { label: 'Thread Replies (+8)', val: profile.forumXpBreakdown.comments, color: '#a78bfa' },
                        { label: 'Upvotes Received (+5)', val: profile.forumXpBreakdown.upvotesReceived, color: '#fb923c' },
                        { label: 'Best Answers (+60)', val: profile.forumXpBreakdown.acceptedAnswers, color: '#34d399' },
                        { label: 'Helpful Votes (+2)', val: profile.forumXpBreakdown.helpfulVotes, color: '#f472b6' },
                        { label: 'G/ Joined (+10)', val: profile.forumXpBreakdown.communitiesJoined, color: '#22d3ee' },
                        { label: 'Daily Visits (+10)', val: profile.forumXpBreakdown.dailyVisits, color: '#cbd5e1' },
                      ].map((row) => (
                        <div
                          key={row.label}
                          style={{
                            padding: '7px 9px',
                            background: 'rgba(8, 14, 30, 0.7)',
                            border: '1px solid rgba(148, 197, 255, 0.12)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          <span style={{ fontSize: '11px', color: '#94a3b8' }}>{row.label}</span>
                          <span style={{ fontSize: '12px', fontWeight: 800, color: row.color, fontFamily: 'var(--font-mono)' }}>
                            {row.val} XP
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Forum Milestones */}
                  <div>
                    <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#cbd5e1', marginBottom: '8px', letterSpacing: '0.04em' }}>
                      FORUM MILESTONES ({milestones.filter((m) => m.unlocked).length} / {milestones.length})
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
                      {milestones.map((m) => (
                        <div
                          key={m.id}
                          style={{
                            padding: '10px 11px',
                            background: m.unlocked ? 'rgba(14, 165, 233, 0.12)' : 'rgba(15, 23, 42, 0.45)',
                            border: m.unlocked
                              ? '1px solid rgba(56, 189, 248, 0.36)'
                              : '1px solid rgba(148, 197, 255, 0.1)',
                            opacity: m.unlocked ? 1 : 0.55,
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '9px',
                          }}
                        >
                          <span style={{ fontSize: '19px', lineHeight: 1.1 }}>{m.icon}</span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: '12px', fontWeight: 700, color: m.unlocked ? '#f8fafc' : '#94a3b8' }}>
                              {m.title}
                            </div>
                            <div style={{ fontSize: '10.5px', color: '#94a3b8', marginTop: '2px', lineHeight: 1.35 }}>
                              {m.desc}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'posts' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                  {profile.recentPosts.length === 0 ? (
                    <div style={{ padding: '24px', textAlign: 'center', color: '#94a3b8', fontSize: '12.5px' }}>
                      No posts shared yet.
                    </div>
                  ) : (
                    profile.recentPosts.map((p) => {
                      const g = getGeoCommunityById(p.countryId);
                      const fl = FLAIR_MAP[p.flair] ?? FLAIR_MAP.Sighting;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            onOpenPost(p.countryId, p.id);
                            onClose();
                          }}
                          style={{
                            textAlign: 'left',
                            padding: '11px 13px',
                            background: 'rgba(13, 22, 43, 0.78)',
                            border: '1px solid rgba(148, 197, 255, 0.16)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '5px',
                            cursor: 'pointer',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap', fontSize: '11px' }}>
                            <span style={{ color: '#7dd3fc', fontWeight: 700 }}>{g.flag} {g.displayTag}</span>
                            <span style={{ padding: '1px 6px', fontSize: '10px', fontWeight: 700, color: fl.color, background: fl.bg }}>
                              {fl.emoji} {p.flair}
                            </span>
                            {p.hasAcceptedAnswer && (
                              <span style={{ color: '#34d399', fontWeight: 700 }}>✓ Solved</span>
                            )}
                            <span style={{ color: '#64748b' }}>· {p.timestamp}</span>
                          </div>
                          <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#f8fafc' }}>{p.title}</div>
                          <div style={{ fontSize: '11.5px', color: '#94a3b8', display: 'flex', gap: '12px' }}>
                            <span>▲ {p.score} karma</span>
                            <span>💬 {p.commentCount} replies</span>
                            {p.monumentName && <span>📍 {p.monumentName}</span>}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              )}

              {activeTab === 'comments' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                  {profile.recentComments.length === 0 ? (
                    <div style={{ padding: '24px', textAlign: 'center', color: '#94a3b8', fontSize: '12.5px' }}>
                      No thread replies yet.
                    </div>
                  ) : (
                    profile.recentComments.map((c) => {
                      const g = getGeoCommunityById(c.countryId);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            onOpenPost(c.countryId, c.postId);
                            onClose();
                          }}
                          style={{
                            textAlign: 'left',
                            padding: '11px 13px',
                            background: c.isAccepted ? 'rgba(16, 185, 129, 0.1)' : 'rgba(13, 22, 43, 0.78)',
                            border: c.isAccepted
                              ? '1px solid rgba(52, 211, 153, 0.4)'
                              : '1px solid rgba(148, 197, 255, 0.16)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '5px',
                            cursor: 'pointer',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap', fontSize: '11px' }}>
                            <span style={{ color: '#7dd3fc', fontWeight: 700 }}>{g.flag} {g.displayTag}</span>
                            <span style={{ color: '#94a3b8' }}>on “{c.postTitle}”</span>
                            {c.isAccepted && (
                              <span style={{ color: '#34d399', fontWeight: 800 }}>✓ Best Answer (+60 XP)</span>
                            )}
                          </div>
                          <div style={{ fontSize: '12.5px', color: '#e2e8f0', lineHeight: 1.45 }}>{c.body}</div>
                          <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                            ▲ {c.score} · {c.timestamp}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              )}

              {/* Enhanced Personal Reward Log (ONLY visible on your own profile!) */}
              {activeTab === 'rewards' && profile.isSelf && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {/* Quick Period Summary */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                    <div className="glass-card" style={{ padding: '10px 12px' }}>
                      <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 700 }}>EARNED TODAY</div>
                      <div style={{ fontSize: '18px', fontWeight: 800, color: '#34d399', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                        +{rewardStats.todayTotal.toLocaleString()} XP
                      </div>
                    </div>
                    <div className="glass-card" style={{ padding: '10px 12px' }}>
                      <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 700 }}>LAST 7 DAYS</div>
                      <div style={{ fontSize: '18px', fontWeight: 800, color: '#38bdf8', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                        +{rewardStats.weekTotal.toLocaleString()} XP
                      </div>
                    </div>
                    <div className="glass-card" style={{ padding: '10px 12px' }}>
                      <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 700 }}>ALL-TIME FORUM</div>
                      <div style={{ fontSize: '18px', fontWeight: 800, color: '#fb923c', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                        +{profile.forumXp.toLocaleString()} XP
                      </div>
                    </div>
                  </div>

                  {/* Daily Forum XP Caps Progress */}
                  <div className="glass-card" style={{ padding: '13px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#fbbf24', letterSpacing: '0.04em' }}>
                        ⚡ TODAY’S DAILY XP CAPS (UTC)
                      </span>
                      <span style={{ fontSize: '10.5px', color: '#94a3b8' }}>Private to you</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: '8px' }}>
                      {XP_SOURCES.filter((s) => s.dailyCap !== undefined && !QUIZ_XP_SOURCE_IDS.has(s.id)).map((src) => {
                        const earned = profile.todayXpBySource?.[src.id] ?? 0;
                        const cap = src.dailyCap ?? src.xp;
                        const pct = Math.min(100, Math.round((earned / cap) * 100));
                        const maxed = earned >= cap;
                        return (
                          <div
                            key={src.id}
                            style={{
                              padding: '8px 10px',
                              background: 'rgba(8, 14, 30, 0.72)',
                              border: maxed
                                ? '1px solid rgba(52, 211, 153, 0.4)'
                                : '1px solid rgba(148, 197, 255, 0.12)',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px', marginBottom: '5px' }}>
                              <span style={{ fontSize: '11px', fontWeight: 700, color: '#e2e8f0' }}>
                                {SOURCE_ICONS[src.id] ?? '⚡'} {src.label}
                              </span>
                              <span
                                style={{
                                  fontSize: '10.5px',
                                  fontWeight: 800,
                                  fontFamily: 'var(--font-mono)',
                                  color: maxed ? '#34d399' : '#7dd3fc',
                                }}
                              >
                                {earned}/{cap}
                              </span>
                            </div>
                            <div className="progress-voxel" style={{ height: '5px' }}>
                              <div className="progress-voxel-fill" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Filter Pills + Activity Timeline */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#cbd5e1', letterSpacing: '0.04em' }}>
                      REWARD HISTORY ({rewardStats.filteredEvents.length})
                    </span>
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                      {(
                        [
                          { id: 'all', label: 'All' },
                          { id: 'forum', label: 'Forum' },
                          { id: 'quiz', label: 'Quizzes' },
                          { id: 'daily', label: 'Daily' },
                        ] as const
                      ).map((f) => {
                        const active = rewardFilter === f.id;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setRewardFilter(f.id)}
                            style={{
                              padding: '3px 9px',
                              fontSize: '10.5px',
                              fontWeight: 700,
                              color: active ? '#e0f2fe' : '#94a3b8',
                              background: active ? 'rgba(14, 165, 233, 0.25)' : 'rgba(15, 23, 42, 0.7)',
                              border: active
                                ? '1px solid rgba(56, 189, 248, 0.5)'
                                : '1px solid rgba(148, 197, 255, 0.14)',
                            }}
                          >
                            {f.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                    {rewardStats.filteredEvents.length === 0 ? (
                      <div style={{ padding: '24px', textAlign: 'center', color: '#94a3b8', fontSize: '12.5px' }}>
                        No rewards in this category yet — post, reply, upvote, or join a G/ community to earn XP!
                      </div>
                    ) : (
                      rewardStats.filteredEvents.map((ev) => {
                        const def = XP_SOURCES_BY_ID[ev.source as XpSourceId];
                        return (
                          <div
                            key={ev.key}
                            style={{
                              padding: '9px 12px',
                              background: 'rgba(13, 22, 43, 0.78)',
                              border: '1px solid rgba(148, 197, 255, 0.14)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '10px',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                              <span style={{ fontSize: '17px', flexShrink: 0 }}>
                                {SOURCE_ICONS[ev.source] ?? '⚡'}
                              </span>
                              <div style={{ minWidth: 0 }}>
                                <div style={{ fontSize: '12px', fontWeight: 700, color: '#f1f5f9' }}>
                                  {def?.label ?? ev.source}
                                </div>
                                <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>
                                  {def?.description ? `${def.description} · ` : ''}
                                  {formatEventTime(ev.ts)}
                                </div>
                              </div>
                            </div>
                            <span
                              style={{
                                padding: '3px 9px',
                                fontSize: '11.5px',
                                fontWeight: 800,
                                fontFamily: 'var(--font-mono)',
                                color: '#34d399',
                                background: 'rgba(16, 185, 129, 0.14)',
                                border: '1px solid rgba(52, 211, 153, 0.32)',
                                flexShrink: 0,
                              }}
                            >
                              +{ev.xp} XP
                            </span>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'security' && profile.isSelf && currentUser && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {/* Sign-In Methods & Sessions */}
                  <div className="glass-card" style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '11px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#7dd3fc', letterSpacing: '0.04em', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <Shield size={13} /> SIGN-IN &amp; SESSIONS
                      </span>
                      <span style={{ fontSize: '11px', color: '#94a3b8' }}>{currentUser.email}</span>
                    </div>

                    {(currentUser.hasGoogle || googleEnabled) && (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '10px',
                          padding: '9px 11px',
                          background: 'rgba(8, 14, 30, 0.72)',
                          border: '1px solid rgba(148, 197, 255, 0.14)',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
                          <GoogleMark size={16} />
                          <div>
                            <div style={{ fontSize: '12px', fontWeight: 700, color: '#f1f5f9' }}>
                              {currentUser.hasGoogle ? 'Google Account Connected' : 'Connect Google Sign-In'}
                            </div>
                            <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>
                              {currentUser.hasGoogle
                                ? 'One-click Google sign-in is enabled on this passport.'
                                : 'Link your Google account for faster one-click login.'}
                            </div>
                          </div>
                        </div>
                        {currentUser.hasGoogle ? (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '3px 8px',
                              fontSize: '10.5px',
                              fontWeight: 700,
                              color: '#6ee7b7',
                              background: 'rgba(16, 185, 129, 0.16)',
                              border: '1px solid rgba(52, 211, 153, 0.35)',
                              flexShrink: 0,
                            }}
                          >
                            <Check size={11} /> Linked
                          </span>
                        ) : (
                          <a
                            href={GOOGLE_AUTH_URL}
                            style={{
                              padding: '5px 10px',
                              fontSize: '11px',
                              fontWeight: 700,
                              color: '#e0f2fe',
                              background: 'rgba(14, 165, 233, 0.22)',
                              border: '1px solid rgba(56, 189, 248, 0.45)',
                              textDecoration: 'none',
                              flexShrink: 0,
                            }}
                          >
                            Connect
                          </a>
                        )}
                      </div>
                    )}

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        flexWrap: 'wrap',
                        padding: '9px 11px',
                        background: 'rgba(8, 14, 30, 0.72)',
                        border: '1px solid rgba(148, 197, 255, 0.14)',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: 700, color: '#f1f5f9' }}>Active Sessions</div>
                        <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>
                          Sign out of Voxel Globe on every browser and device.
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={loggingOutAll}
                        onClick={async () => {
                          setLoggingOutAll(true);
                          try {
                            await logoutAllDevices();
                            await onLogout?.();
                          } catch {
                            setLoggingOutAll(false);
                          }
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          padding: '6px 11px',
                          fontSize: '11.5px',
                          fontWeight: 700,
                          color: '#e2e8f0',
                          background: 'rgba(30, 41, 59, 0.85)',
                          border: '1px solid rgba(148, 197, 255, 0.25)',
                          cursor: 'pointer',
                        }}
                      >
                        <LogOut size={12} />
                        {loggingOutAll ? 'Signing out...' : 'Sign Out All Devices'}
                      </button>
                    </div>
                  </div>

                  {/* Change Password / Set Backup Password */}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setPwFeedback(null);
                      if (newPw.length < 8) {
                        setPwFeedback({ kind: 'err', text: 'New password must be at least 8 characters.' });
                        return;
                      }
                      if (newPw !== confirmPw) {
                        setPwFeedback({ kind: 'err', text: 'New passwords do not match.' });
                        return;
                      }
                      setPwSaving(true);
                      try {
                        const res = await updateAccountPassword({
                          currentPassword: currentUser.hasPassword ? currentPw : undefined,
                          newPassword: newPw,
                        });
                        setCurrentPw('');
                        setNewPw('');
                        setConfirmPw('');
                        setPwFeedback({ kind: 'ok', text: res.message });
                        onPasswordUpdated?.();
                      } catch (err) {
                        setPwFeedback({
                          kind: 'err',
                          text: err instanceof Error ? err.message : 'Could not update password.',
                        });
                      } finally {
                        setPwSaving(false);
                      }
                    }}
                    className="glass-card"
                    style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#c4b5fd', letterSpacing: '0.04em', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <KeyRound size={13} />
                        {currentUser.hasPassword ? 'CHANGE PASSWORD' : 'SET A BACKUP PASSWORD'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowPw((v) => !v)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '10.5px',
                          color: '#94a3b8',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                        }}
                      >
                        {showPw ? <EyeOff size={12} /> : <Eye size={12} />}
                        {showPw ? 'Hide' : 'Show'}
                      </button>
                    </div>
                    <div style={{ fontSize: '11px', color: '#94a3b8', lineHeight: 1.45 }}>
                      {currentUser.hasPassword
                        ? 'Updating your password also signs out other browsers & devices automatically.'
                        : 'You signed in with Google. Optionally set a password (8+ chars) if you ever want to log in with email too.'}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px' }}>
                      {currentUser.hasPassword && (
                        <input
                          type={showPw ? 'text' : 'password'}
                          value={currentPw}
                          onChange={(e) => setCurrentPw(e.target.value)}
                          placeholder="Current password"
                          autoComplete="current-password"
                          required
                          style={{
                            padding: '8px 10px',
                            background: 'rgba(8, 14, 30, 0.85)',
                            border: '1px solid rgba(148, 197, 255, 0.22)',
                            color: '#f8fafc',
                            fontSize: '12px',
                          }}
                        />
                      )}
                      <input
                        type={showPw ? 'text' : 'password'}
                        value={newPw}
                        onChange={(e) => setNewPw(e.target.value)}
                        placeholder="New password (8+ chars)"
                        autoComplete="new-password"
                        minLength={8}
                        maxLength={128}
                        required
                        style={{
                          padding: '8px 10px',
                          background: 'rgba(8, 14, 30, 0.85)',
                          border: '1px solid rgba(148, 197, 255, 0.22)',
                          color: '#f8fafc',
                          fontSize: '12px',
                        }}
                      />
                      <input
                        type={showPw ? 'text' : 'password'}
                        value={confirmPw}
                        onChange={(e) => setConfirmPw(e.target.value)}
                        placeholder="Confirm new password"
                        autoComplete="new-password"
                        minLength={8}
                        maxLength={128}
                        required
                        style={{
                          padding: '8px 10px',
                          background: 'rgba(8, 14, 30, 0.85)',
                          border: '1px solid rgba(148, 197, 255, 0.22)',
                          color: '#f8fafc',
                          fontSize: '12px',
                        }}
                      />
                    </div>

                    {pwFeedback && (
                      <div
                        style={{
                          fontSize: '11.5px',
                          padding: '7px 10px',
                          background: pwFeedback.kind === 'ok' ? 'rgba(16, 185, 129, 0.14)' : 'rgba(244, 63, 94, 0.14)',
                          border: `1px solid ${pwFeedback.kind === 'ok' ? 'rgba(52, 211, 153, 0.4)' : 'rgba(251, 113, 133, 0.4)'}`,
                          color: pwFeedback.kind === 'ok' ? '#6ee7b7' : '#fda4af',
                        }}
                      >
                        {pwFeedback.text}
                      </div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button
                        type="submit"
                        disabled={pwSaving}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '7px 14px',
                          fontSize: '12px',
                          fontWeight: 700,
                          color: '#fff',
                          background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                          border: '1px solid rgba(125, 211, 252, 0.45)',
                          cursor: 'pointer',
                        }}
                      >
                        {pwSaving ? (
                          <VoxelSpinner size={12} label="Updating..." />
                        ) : (
                          <>
                            <KeyRound size={12} />
                            {currentUser.hasPassword ? 'Update Password' : 'Save Backup Password'}
                          </>
                        )}
                      </button>
                    </div>
                  </form>

                  {/* Danger Zone — Delete Account */}
                  <div
                    className="glass-card"
                    style={{
                      padding: '14px',
                      borderColor: 'rgba(244, 63, 94, 0.35)',
                      background: 'rgba(42, 10, 22, 0.42)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#fda4af', letterSpacing: '0.04em', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <AlertTriangle size={13} /> DANGER ZONE — DELETE ACCOUNT
                        </div>
                        <div style={{ fontSize: '11px', color: '#cbd5e1', marginTop: '3px' }}>
                          Permanently delete your Explorer Passport, collected badges, XP history, reviews, and community posts.
                        </div>
                      </div>
                      {!deleteExpanded && (
                        <button
                          type="button"
                          onClick={() => {
                            setDeleteExpanded(true);
                            setDeleteError(null);
                          }}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '6px 11px',
                            fontSize: '11.5px',
                            fontWeight: 700,
                            color: '#fda4af',
                            background: 'rgba(244, 63, 94, 0.16)',
                            border: '1px solid rgba(251, 113, 133, 0.42)',
                            cursor: 'pointer',
                            flexShrink: 0,
                          }}
                        >
                          <Trash2 size={12} /> Delete My Account
                        </button>
                      )}
                    </div>

                    {deleteExpanded && (
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          setDeleteError(null);
                          const cleaned = deleteConfirmUser.trim().toLowerCase().replace(/^@+/, '');
                          if (cleaned !== currentUser.username.toLowerCase()) {
                            setDeleteError(`Type "${currentUser.username}" exactly to confirm permanent deletion.`);
                            return;
                          }
                          setDeletingAccount(true);
                          try {
                            await deleteMyAccount({
                              confirmUsername: cleaned,
                              password: currentUser.hasPassword ? deleteConfirmPw : undefined,
                            });
                            await onAccountDeleted?.();
                          } catch (err) {
                            setDeleteError(err instanceof Error ? err.message : 'Could not delete account.');
                            setDeletingAccount(false);
                          }
                        }}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '9px',
                          paddingTop: '8px',
                          borderTop: '1px solid rgba(251, 113, 133, 0.22)',
                        }}
                      >
                        <div style={{ fontSize: '11.5px', color: '#fecdd3', lineHeight: 1.45 }}>
                          This action <strong>cannot be undone</strong>. Type your username{' '}
                          <code style={{ padding: '1px 5px', background: 'rgba(15, 23, 42, 0.85)', color: '#fde047' }}>
                            {currentUser.username}
                          </code>{' '}
                          {currentUser.hasPassword ? 'and enter your password ' : ''}
                          to confirm:
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px' }}>
                          <input
                            type="text"
                            value={deleteConfirmUser}
                            onChange={(e) => setDeleteConfirmUser(e.target.value)}
                            placeholder={`Type ${currentUser.username}`}
                            required
                            style={{
                              padding: '8px 10px',
                              background: 'rgba(8, 14, 30, 0.9)',
                              border: '1px solid rgba(251, 113, 133, 0.4)',
                              color: '#f8fafc',
                              fontSize: '12px',
                            }}
                          />
                          {currentUser.hasPassword && (
                            <input
                              type="password"
                              value={deleteConfirmPw}
                              onChange={(e) => setDeleteConfirmPw(e.target.value)}
                              placeholder="Enter current password"
                              autoComplete="current-password"
                              required
                              style={{
                                padding: '8px 10px',
                                background: 'rgba(8, 14, 30, 0.9)',
                                border: '1px solid rgba(251, 113, 133, 0.4)',
                                color: '#f8fafc',
                                fontSize: '12px',
                              }}
                            />
                          )}
                        </div>

                        {deleteError && <div style={{ fontSize: '11.5px', color: '#fda4af' }}>{deleteError}</div>}

                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                          <button
                            type="button"
                            disabled={deletingAccount}
                            onClick={() => {
                              setDeleteExpanded(false);
                              setDeleteConfirmUser('');
                              setDeleteConfirmPw('');
                              setDeleteError(null);
                            }}
                            style={{
                              padding: '7px 12px',
                              fontSize: '11.5px',
                              color: '#cbd5e1',
                              background: 'rgba(15, 23, 42, 0.8)',
                              border: '1px solid rgba(148, 197, 255, 0.18)',
                              cursor: 'pointer',
                            }}
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={
                              deletingAccount ||
                              deleteConfirmUser.trim().toLowerCase().replace(/^@+/, '') !==
                                currentUser.username.toLowerCase()
                            }
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '7px 14px',
                              fontSize: '11.5px',
                              fontWeight: 800,
                              color: '#fff',
                              background: '#e11d48',
                              border: '1px solid rgba(253, 164, 175, 0.55)',
                              opacity:
                                deleteConfirmUser.trim().toLowerCase().replace(/^@+/, '') !==
                                currentUser.username.toLowerCase()
                                  ? 0.45
                                  : 1,
                              cursor: 'pointer',
                            }}
                          >
                            {deletingAccount ? (
                              <VoxelSpinner size={12} label="Deleting..." />
                            ) : (
                              <>
                                <Trash2 size={12} /> Permanently Delete Account
                              </>
                            )}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
