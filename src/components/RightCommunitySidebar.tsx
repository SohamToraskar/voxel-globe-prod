import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowBigUp,
  ArrowBigDown,
  Award,
  Check,
  CheckCircle2,
  Compass,
  ExternalLink,
  Flag,
  Flame,
  Maximize2,
  MessageSquare,
  Plus,
  Send,
  Share2,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import type {
  CommunityPost,
  CountryMeta,
  ExplorerUser,
  ForumSortMode,
  MonumentData,
  PostFlair,
} from '../types/globe';
import { FLAIR_MAP, getGeoCommunityById, POST_FLAIRS } from '../data/communitySlugs';
import { getRankProgress } from '../data/progression';
import { VoxelAvatar } from './VoxelAvatar';
import { RightSidebarFeedSkeleton, VoxelSpinner } from './VoxelSkeletons';
import type { ShareTarget } from './SharePostModal';
import type { ReportTarget } from './ReportModal';
import {
  createCommunityPost,
  deleteCommunityPost,
  fetchCommunityPosts,
  toggleCommunityMembership,
  voteCommunityPost,
  type DailyPostQuota,
} from '../api/client';
import { awardXp } from '../engine/xpLedger';
import { playSfx } from '../engine/sfx';

const LOCAL_JOINED_KEY = 'voxel_globe_joined_g_v1';

function loadLocalJoined(): string[] {
  try {
    const raw = localStorage.getItem(LOCAL_JOINED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string');
    }
  } catch {
    // ignore
  }
  return [];
}

interface RightCommunitySidebarProps {
  country: CountryMeta | null;
  monuments: MonumentData[];
  visible: boolean;
  user: ExplorerUser | null;
  fallbackPosts: CommunityPost[];
  onSelectMonument: (monumentId: string) => void;
  onOpenFullForum: (countryId: string, opts?: { postId?: string; sortMode?: ForumSortMode }) => void;
  onOpenProfile: (handle: string) => void;
  onXpEarned?: (amount: number, label: string) => void;
  onShareTarget?: (target: ShareTarget) => void;
  onReportTarget?: (target: ReportTarget) => void;
  onModerationNotice?: (message: string) => void;
  onOpenAuth: () => void;
  onRefreshGlobal: () => Promise<void>;
  onDismiss: () => void;
}

const SORT_TABS: { id: ForumSortMode; label: string; icon: React.ReactNode }[] = [
  { id: 'hot', label: 'Hot', icon: <Flame size={12} /> },
  { id: 'new', label: 'New', icon: <Sparkles size={12} /> },
  { id: 'top', label: 'Top', icon: <Award size={12} /> },
];

export const RightCommunitySidebar: React.FC<RightCommunitySidebarProps> = ({
  country,
  monuments,
  visible,
  user,
  fallbackPosts,
  onSelectMonument,
  onOpenFullForum,
  onOpenProfile,
  onXpEarned,
  onShareTarget,
  onReportTarget,
  onModerationNotice,
  onOpenAuth,
  onRefreshGlobal,
  onDismiss,
}) => {
  const [sortMode, setSortMode] = useState<ForumSortMode>('hot');
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [memberCount, setMemberCount] = useState<number>(0);
  const [joined, setJoined] = useState<boolean>(false);
  const [dailyPosts, setDailyPosts] = useState<DailyPostQuota | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // Quick composer state
  const [composerOpen, setComposerOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [flair, setFlair] = useState<PostFlair>('Sighting');
  const [note, setNote] = useState('');
  const [monumentId, setMonumentId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [composerError, setComposerError] = useState<string | null>(null);

  const geo = useMemo(
    () => (country ? getGeoCommunityById(country.id) : null),
    [country?.id]
  );

  // Reset composer when country changes
  useEffect(() => {
    setComposerOpen(false);
    setTitle('');
    setNote('');
    setMonumentId('');
    setComposerError(null);
    if (country) {
      setJoined(loadLocalJoined().includes(country.id));
    }
  }, [country?.id]);

  // Fetch country G/ posts whenever country, sort, visibility, or user changes
  useEffect(() => {
    if (!country || !visible) return;
    let active = true;
    setLoading(true);
    fetchCommunityPosts({ countryId: country.id, sort: sortMode })
      .then((res) => {
        if (!active) return;
        setPosts(res.posts);
        setMemberCount(res.memberCounts?.[country.id] ?? 0);
        if (res.dailyPosts !== undefined) setDailyPosts(res.dailyPosts);
        if (user) {
          setJoined(res.joinedCountryIds.includes(country.id));
        } else {
          setJoined(loadLocalJoined().includes(country.id));
        }
      })
      .catch(() => {
        if (!active) return;
        const localFiltered = fallbackPosts.filter((p) => p.countryId === country.id);
        setPosts(localFiltered);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [country?.id, sortMode, visible, user?.id, fallbackPosts]);

  const handleToggleJoin = async () => {
    if (!country) return;
    const nextJoined = !joined;
    setJoined(nextJoined);
    setMemberCount((c) => Math.max(0, c + (nextJoined ? 1 : -1)));

    const currentLocal = new Set(loadLocalJoined());
    if (nextJoined) currentLocal.add(country.id);
    else currentLocal.delete(country.id);
    try {
      localStorage.setItem(LOCAL_JOINED_KEY, JSON.stringify(Array.from(currentLocal)));
    } catch {
      // ignore
    }

    if (!user) return;
    try {
      const res = await toggleCommunityMembership(country.id);
      setJoined(res.joined);
      setMemberCount(res.memberCount);
      if (res.xpGranted && res.xpGranted > 0 && geo) {
        awardXp('forum_join_community', `join:${country.id}`, res.xpGranted);
        onXpEarned?.(res.xpGranted, `Joined ${geo.displayTag}`);
      }
    } catch {
      // keep optimistic state if offline
    }
  };

  const handleVote = async (postId: string, desired: -1 | 1) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    const target = posts.find((p) => p.id === postId);
    if (!target) return;
    const nextVal: -1 | 0 | 1 = target.userVote === desired ? 0 : desired;
    const delta = nextVal - target.userVote;

    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, userVote: nextVal, score: p.score + delta, likes: p.score + delta, liked: nextVal === 1 }
          : p
      )
    );
    playSfx('click');

    try {
      const updated = await voteCommunityPost(postId, nextVal);
      if (updated.autoRemoved) {
        setPosts((prev) => prev.filter((p) => p.id !== postId));
        onModerationNotice?.(
          updated.removedReason ?? 'Post removed by community moderation.'
        );
        return;
      }
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                userVote: updated.userVote,
                score: updated.score,
                likes: updated.score,
                liked: updated.userVote === 1,
              }
            : p
        )
      );
      if (updated.voterXpGranted && updated.voterXpGranted > 0) {
        awardXp('forum_helpful_voter', `helpful_post:${postId}`, updated.voterXpGranted);
        onXpEarned?.(updated.voterXpGranted, 'Helpful upvote');
      }
    } catch {
      // revert on next refresh
    }
  };

  const handleDelete = async (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    try {
      await deleteCommunityPost(postId);
      onRefreshGlobal();
    } catch {
      // ignore
    }
  };

  const handleSubmitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!country || !geo) return;
    if (!user) {
      onOpenAuth();
      return;
    }
    const trimmedTitle = title.trim();
    const trimmedNote = note.trim();
    if (trimmedTitle.length < 3) {
      setComposerError('Add a title (at least 3 characters).');
      return;
    }
    if (trimmedNote.length < 3) {
      setComposerError('Write a short post body (at least 3 characters).');
      return;
    }

    const pickedMonument = monumentId ? monuments.find((m) => m.id === monumentId) : undefined;
    setSubmitting(true);
    setComposerError(null);

    try {
      const res = await createCommunityPost({
        countryId: country.id,
        communitySlug: geo.slug,
        title: trimmedTitle,
        flair,
        note: trimmedNote,
        monumentId: pickedMonument?.id,
        monumentName: pickedMonument?.name,
        countryFlag: country.flag,
        countryName: country.name,
        badgeEarned: pickedMonument?.badgeName,
      });
      setPosts((prev) => [res.post, ...prev]);
      if (res.dailyPosts) setDailyPosts(res.dailyPosts);
      if (res.xpGranted > 0) {
        awardXp('forum_post', res.post.id, res.xpGranted);
      }
      if (res.pioneerBonus > 0) {
        awardXp('forum_first_country_post', `pioneer:${country.id}`, res.pioneerBonus);
      }
      const totalEarned = (res.xpGranted ?? 0) + (res.pioneerBonus ?? 0);
      if (totalEarned > 0) {
        onXpEarned?.(
          totalEarned,
          res.pioneerBonus > 0
            ? `Country Pioneer! First post in ${geo.displayTag}`
            : `Published post in ${geo.displayTag}`
        );
      }
      playSfx('badge');
      setTitle('');
      setNote('');
      setMonumentId('');
      setComposerOpen(false);
      onRefreshGlobal();
    } catch (err) {
      setComposerError(err instanceof Error ? err.message : 'Could not publish post.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <aside
      className={`right-sidebar glass-panel ${visible && country ? '' : 'closed'}`}
      aria-label={geo ? `${geo.displayTag} community feed` : 'Country community feed'}
    >
      {country && geo && (
        <>
          <div className="voxel-biome-strip" />

          {/* Header: G/<Country> + Join + Expand + Close */}
          <div
            style={{
              padding: '13px 14px 11px',
              borderBottom: '2px solid rgba(56, 189, 248, 0.2)',
              background:
                'linear-gradient(180deg, rgba(14, 165, 233, 0.16) 0%, rgba(15, 23, 42, 0) 100%)',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    background: 'rgba(15, 23, 42, 0.78)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '21px',
                    flexShrink: 0,
                  }}
                >
                  {country.flag}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      minWidth: 0,
                    }}
                  >
                    <h2
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '15.5px',
                        fontWeight: 800,
                        color: '#f8fafc',
                        lineHeight: 1.15,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                      title={geo.displayTag}
                    >
                      <span style={{ color: '#38bdf8' }}>G/</span>
                      {geo.displayTag.slice(2)}
                    </h2>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '7px',
                      marginTop: '3px',
                      fontSize: '10.5px',
                      color: '#94a3b8',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', color: '#7dd3fc' }}>
                      <MessageSquare size={10} />
                      {posts.length} {posts.length === 1 ? 'post' : 'posts'}
                    </span>
                    <span style={{ color: '#475569' }}>·</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                      <Users size={10} />
                      {memberCount} {memberCount === 1 ? 'member' : 'members'}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
                <button
                  type="button"
                  onClick={() => onOpenFullForum(country.id, { sortMode })}
                  title={`Open full ${geo.displayTag} forum`}
                  style={{
                    width: '28px',
                    height: '28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#7dd3fc',
                    background: 'rgba(14, 165, 233, 0.14)',
                    border: '1px solid rgba(56, 189, 248, 0.32)',
                  }}
                >
                  <Maximize2 size={13} />
                </button>
                <button
                  type="button"
                  onClick={onDismiss}
                  title="Hide community panel"
                  style={{
                    width: '28px',
                    height: '28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#94a3b8',
                    background: 'rgba(15, 23, 42, 0.65)',
                    border: '1px solid rgba(148, 197, 255, 0.14)',
                  }}
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Action Bar: Join + Hot / New / Top + New Post */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '6px',
                marginTop: '11px',
              }}
            >
              {/* Hot / New / Top Segmented Sort */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  background: 'rgba(8, 14, 30, 0.82)',
                  border: '1px solid rgba(148, 197, 255, 0.16)',
                  padding: '2px',
                  gap: '2px',
                }}
              >
                {SORT_TABS.map((tab) => {
                  const active = sortMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSortMode(tab.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '5px 8px',
                        fontSize: '11px',
                        fontWeight: 700,
                        background: active ? 'rgba(14, 165, 233, 0.26)' : 'transparent',
                        border: active ? '1px solid rgba(56, 189, 248, 0.5)' : '1px solid transparent',
                        color: active ? '#e0f2fe' : '#94a3b8',
                      }}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <button
                  type="button"
                  onClick={handleToggleJoin}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '5px 8px',
                    fontSize: '11px',
                    fontWeight: 700,
                    background: joined ? 'rgba(16, 185, 129, 0.18)' : 'rgba(15, 23, 42, 0.75)',
                    border: joined
                      ? '1px solid rgba(52, 211, 153, 0.45)'
                      : '1px solid rgba(148, 197, 255, 0.22)',
                    color: joined ? '#6ee7b7' : '#cbd5e1',
                  }}
                >
                  {joined ? <Check size={11} /> : <Plus size={11} />}
                  <span>{joined ? 'Joined' : 'Join'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!user) {
                      onOpenAuth();
                      return;
                    }
                    setComposerOpen((prev) => !prev);
                  }}
                  title={`Create a post in ${geo.displayTag}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '5px 9px',
                    fontSize: '11px',
                    fontWeight: 700,
                    background: composerOpen
                      ? 'rgba(99, 102, 241, 0.3)'
                      : 'linear-gradient(135deg, #0284c7, #4f46e5)',
                    border: '1px solid rgba(125, 211, 252, 0.45)',
                    color: '#fff',
                  }}
                >
                  <Plus size={12} />
                  <span>Post</span>
                </button>
              </div>
            </div>
          </div>

          {/* Scrollable Body: Optional Quick Composer + Feed */}
          <div
            className="thin-scroll"
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: 'auto',
              padding: '12px 13px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            {/* Quick Inline Post Composer */}
            {composerOpen && (
              <form
                onSubmit={handleSubmitPost}
                style={{
                  background: 'rgba(11, 19, 38, 0.9)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  padding: '11px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#7dd3fc', letterSpacing: '0.04em' }}>
                    NEW POST IN {geo.displayTag.toUpperCase()}
                    {dailyPosts ? ` (${dailyPosts.remaining}/${dailyPosts.limit} left)` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => setComposerOpen(false)}
                    style={{ color: '#64748b', padding: '2px' }}
                  >
                    <X size={13} />
                  </button>
                </div>

                {/* Flair selector */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {POST_FLAIRS.map((f) => {
                    const active = flair === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFlair(f.id)}
                        style={{
                          padding: '2px 7px',
                          fontSize: '10px',
                          fontWeight: 700,
                          color: active ? f.color : '#94a3b8',
                          background: active ? f.bg : 'rgba(15, 23, 42, 0.65)',
                          border: active ? `1px solid ${f.color}66` : '1px solid rgba(148, 197, 255, 0.14)',
                        }}
                      >
                        {f.emoji} {f.id}
                      </button>
                    );
                  })}
                </div>

                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={140}
                  placeholder={`Post title in ${geo.displayTag}...`}
                  style={{
                    width: '100%',
                    padding: '7px 9px',
                    background: 'rgba(7, 12, 26, 0.85)',
                    border: '1px solid rgba(148, 197, 255, 0.2)',
                    color: '#f8fafc',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                />

                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={1200}
                  placeholder="Share a travel tip, landmark sighting, history note, or question..."
                  style={{
                    width: '100%',
                    padding: '7px 9px',
                    background: 'rgba(7, 12, 26, 0.85)',
                    border: '1px solid rgba(148, 197, 255, 0.2)',
                    color: '#e2e8f0',
                    fontSize: '11.5px',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                  }}
                />

                {monuments.length > 0 && (
                  <select
                    value={monumentId}
                    onChange={(e) => setMonumentId(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '6px 8px',
                      background: 'rgba(7, 12, 26, 0.88)',
                      border: '1px solid rgba(148, 197, 255, 0.2)',
                      color: '#cbd5e1',
                      fontSize: '11px',
                    }}
                  >
                    <option value="">
                      Pin a landmark in {country.name} ({monuments.length}) — optional
                    </option>
                    {monuments.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} — {m.city}
                      </option>
                    ))}
                  </select>
                )}

                {composerError && (
                  <div style={{ fontSize: '11px', color: '#fda4af' }}>{composerError}</div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                  <button
                    type="button"
                    onClick={() => setComposerOpen(false)}
                    style={{
                      padding: '5px 10px',
                      fontSize: '11px',
                      color: '#94a3b8',
                      background: 'rgba(15, 23, 42, 0.7)',
                      border: '1px solid rgba(148, 197, 255, 0.16)',
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '5px 11px',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#fff',
                      background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                      border: '1px solid rgba(125, 211, 252, 0.45)',
                      opacity: submitting ? 0.65 : 1,
                    }}
                  >
                    {submitting ? (
                      <VoxelSpinner size={11} label="Posting..." />
                    ) : (
                      <>
                        <Send size={11} />
                        <span>Post (+25 XP)</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Feed Loading / Empty / Posts */}
            {loading && posts.length === 0 ? (
              <RightSidebarFeedSkeleton count={3} />
            ) : posts.length === 0 ? (
              <div
                style={{
                  background: 'rgba(13, 22, 43, 0.68)',
                  border: '1px solid rgba(56, 189, 248, 0.18)',
                  padding: '20px 14px',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <div style={{ fontSize: '28px', lineHeight: 1 }}>{country.flag}</div>
                <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#f1f5f9' }}>
                  No posts in {geo.displayTag} yet
                </div>
                <div style={{ fontSize: '11.5px', color: '#94a3b8', lineHeight: 1.45 }}>
                  Be the first explorer to share a sighting, travel tip, or landmark story for {country.name}.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!user) onOpenAuth();
                    else setComposerOpen(true);
                  }}
                  style={{
                    marginTop: '2px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 12px',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    color: '#fff',
                    background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                    border: '1px solid rgba(125, 211, 252, 0.45)',
                  }}
                >
                  <Plus size={13} /> Create First Post (+25 XP)
                </button>
                <button
                  type="button"
                  onClick={() => onOpenFullForum('world', { sortMode })}
                  style={{
                    fontSize: '11px',
                    color: '#7dd3fc',
                    background: 'transparent',
                    padding: '2px 6px',
                  }}
                >
                  or browse G/World frontpage →
                </button>
              </div>
            ) : (
              posts.map((post, idx) => {
                const flairStyle = FLAIR_MAP[post.flair] ?? FLAIR_MAP.Sighting;
                const upActive = post.userVote === 1;
                const downActive = post.userVote === -1;

                return (
                  <article
                    key={post.id}
                    className="forum-card-anim"
                    style={{
                      background: 'rgba(13, 22, 43, 0.78)',
                      border: '1px solid rgba(148, 197, 255, 0.16)',
                      padding: '10px 11px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '7px',
                      animationDelay: `${Math.min(idx, 6) * 35}ms`,
                    }}
                  >
                    {/* Author + Flair + Time */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '6px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                        <button
                          type="button"
                          onClick={() => onOpenProfile(post.handle)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            minWidth: 0,
                            background: 'transparent',
                            padding: 0,
                            cursor: 'pointer',
                          }}
                          title={`View ${post.author}'s Explorer Profile`}
                        >
                          <VoxelAvatar
                            config={post.avatarConfig}
                            photoUrl={post.avatarUrl}
                            seed={post.handle}
                            size={22}
                            alt={post.author}
                            borderColor={post.avatarColor}
                          />
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 700,
                              color: '#e2e8f0',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {post.author}
                          </span>
                          <span
                            title={getRankProgress(post.authorXp ?? 150).tier.name}
                            style={{ fontSize: '10.5px', flexShrink: 0 }}
                          >
                            {getRankProgress(post.authorXp ?? 150).tier.icon}
                          </span>
                        </button>
                        <span style={{ fontSize: '10px', color: '#64748b', flexShrink: 0 }}>
                          · {post.timestamp}
                          {post.editedAt && <em style={{ marginLeft: '3px', color: '#94a3b8' }}>(edited)</em>}
                        </span>
                      </div>

                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                        {post.acceptedCommentId && (
                          <span
                            title="Has Best Answer"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              color: '#6ee7b7',
                            }}
                          >
                            <CheckCircle2 size={11} />
                          </span>
                        )}
                        <span
                          style={{
                            padding: '1px 6px',
                            fontSize: '9.5px',
                            fontWeight: 700,
                            color: flairStyle.color,
                            background: flairStyle.bg,
                            border: `1px solid ${flairStyle.color}55`,
                          }}
                        >
                          {flairStyle.emoji} {post.flair}
                        </span>
                      </div>
                    </div>

                    {/* Clickable Title & Preview Body */}
                    <button
                      type="button"
                      onClick={() => onOpenFullForum(country.id, { postId: post.id, sortMode })}
                      style={{
                        textAlign: 'left',
                        background: 'transparent',
                        padding: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        cursor: 'pointer',
                      }}
                    >
                      <div
                        style={{
                          fontSize: '13px',
                          fontWeight: 700,
                          color: '#f8fafc',
                          lineHeight: 1.3,
                        }}
                      >
                        {post.title}
                      </div>
                      <div
                        style={{
                          fontSize: '11.5px',
                          color: '#cbd5e1',
                          lineHeight: 1.45,
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {post.note}
                      </div>
                    </button>

                    {/* Optional Pinned 3D Landmark */}
                    {post.monumentId && post.monumentName && (
                      <div>
                        <button
                          type="button"
                          onClick={() => onSelectMonument(post.monumentId!)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '3px 7px',
                            fontSize: '10.5px',
                            fontWeight: 600,
                            color: '#7dd3fc',
                            background: 'rgba(14, 165, 233, 0.12)',
                            border: '1px solid rgba(56, 189, 248, 0.28)',
                          }}
                          title={`Fly to ${post.monumentName} on 3D Globe`}
                        >
                          <Compass size={11} />
                          <span>{post.monumentName}</span>
                        </button>
                      </div>
                    )}

                    {/* Bottom Action Row: Vote Pill + Comments + Delete */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '6px',
                        paddingTop: '4px',
                        borderTop: '1px solid rgba(148, 197, 255, 0.09)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        {/* Compact Reddit Vote Control */}
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            background: 'rgba(8, 14, 30, 0.78)',
                            border: '1px solid rgba(148, 197, 255, 0.16)',
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => handleVote(post.id, 1)}
                            title="Upvote"
                            style={{
                              padding: '3px 5px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              color: upActive ? '#fb923c' : '#94a3b8',
                              background: upActive ? 'rgba(251, 146, 60, 0.16)' : 'transparent',
                            }}
                          >
                            <ArrowBigUp size={15} fill={upActive ? '#fb923c' : 'none'} />
                          </button>
                          <span
                            style={{
                              padding: '0 5px',
                              fontSize: '11px',
                              fontWeight: 800,
                              fontFamily: 'var(--font-mono)',
                              color: upActive ? '#fb923c' : downActive ? '#818cf8' : '#e2e8f0',
                            }}
                          >
                            {post.score}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleVote(post.id, -1)}
                            title="Downvote"
                            style={{
                              padding: '3px 5px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              color: downActive ? '#818cf8' : '#94a3b8',
                              background: downActive ? 'rgba(129, 140, 248, 0.16)' : 'transparent',
                            }}
                          >
                            <ArrowBigDown size={15} fill={downActive ? '#818cf8' : 'none'} />
                          </button>
                        </div>

                        {/* Comments Button -> opens nested thread */}
                        <button
                          type="button"
                          onClick={() => onOpenFullForum(country.id, { postId: post.id, sortMode })}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '4px 8px',
                            fontSize: '11px',
                            fontWeight: 600,
                            color: '#cbd5e1',
                            background: 'rgba(15, 23, 42, 0.65)',
                            border: '1px solid rgba(148, 197, 255, 0.14)',
                          }}
                        >
                          <MessageSquare size={12} color="#7dd3fc" />
                          <span>
                            {post.commentCount} {post.commentCount === 1 ? 'Reply' : 'Replies'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onShareTarget?.({ kind: 'post', post })}
                          title="Share thread link"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '4px 7px',
                            fontSize: '11px',
                            fontWeight: 600,
                            color: '#94a3b8',
                            background: 'rgba(15, 23, 42, 0.65)',
                            border: '1px solid rgba(148, 197, 255, 0.14)',
                          }}
                        >
                          <Share2 size={11} />
                        </button>
                      </div>

                      {post.isOwner ? (
                        <button
                          type="button"
                          onClick={() => handleDelete(post.id)}
                          title="Delete your post"
                          style={{
                            padding: '4px 6px',
                            color: '#fda4af',
                            background: 'rgba(244, 63, 94, 0.1)',
                            border: '1px solid rgba(244, 63, 94, 0.24)',
                            display: 'inline-flex',
                            alignItems: 'center',
                          }}
                        >
                          <Trash2 size={12} />
                        </button>
                      ) : (
                        onReportTarget && (
                          <button
                            type="button"
                            onClick={() => {
                              if (!user) {
                                onOpenAuth();
                                return;
                              }
                              onReportTarget({
                                targetType: 'post',
                                targetId: post.id,
                                label: `“${post.title}”`,
                                onRemoved: () => setPosts((prev) => prev.filter((p) => p.id !== post.id)),
                              });
                            }}
                            title="Report post"
                            style={{
                              padding: '4px 6px',
                              color: '#64748b',
                              background: 'rgba(15, 23, 42, 0.65)',
                              border: '1px solid rgba(148, 197, 255, 0.14)',
                              display: 'inline-flex',
                              alignItems: 'center',
                            }}
                          >
                            <Flag size={11} />
                          </button>
                        )
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>

          {/* Footer: Open Full G/<Country> Forum */}
          <div
            style={{
              padding: '10px 13px',
              borderTop: '1px solid rgba(56, 189, 248, 0.2)',
              background: 'rgba(8, 14, 30, 0.85)',
              flexShrink: 0,
            }}
          >
            <button
              type="button"
              onClick={() => onOpenFullForum(country.id, { sortMode })}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '7px',
                padding: '8px 12px',
                fontSize: '11.5px',
                fontWeight: 700,
                color: '#e0f2fe',
                background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.24), rgba(99, 102, 241, 0.22))',
                border: '1px solid rgba(56, 189, 248, 0.42)',
              }}
            >
              <span>Open Full {geo.displayTag} Forum</span>
              <ExternalLink size={12} />
            </button>
          </div>
        </>
      )}
    </aside>
  );
};
