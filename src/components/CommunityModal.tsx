import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  ArrowBigUp,
  ArrowBigDown,
  MessageSquare,
  Compass,
  Send,
  Trophy,
  Trash2,
  LogIn,
  Flame,
  Sparkles,
  Award,
  Search,
  Plus,
  Check,
  Maximize2,
  Minimize2,
  Globe2,
  MapPin,
  Share2,
  Users,
  BookmarkCheck,
  CheckCircle2,
  Flag,
  Lock,
  Zap,
} from 'lucide-react';
import { COMMUNITY_LEADERBOARD } from '../data/questsAndCommunity';
import { getRankProgress } from '../data/progression';
import { getMonumentsForCountry, MONUMENTS } from '../data/monuments';
import {
  FLAIR_MAP,
  getAllGeoCommunities,
  getGeoCommunityById,
  POST_FLAIRS,
  type GeoCommunityMeta,
} from '../data/communitySlugs';
import {
  CommunityPost,
  ExplorerUser,
  ForumSortMode,
  LeaderboardEntry,
  PostFlair,
} from '../types/globe';
import {
  createCommunityPost,
  deleteCommunityPost,
  fetchCommunityPostById,
  fetchCommunityPosts,
  toggleCommunityMembership,
  voteCommunityPost,
  type DailyPostQuota,
} from '../api/client';
import { awardXp } from '../engine/xpLedger';
import { playSfx } from '../engine/sfx';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { CommunityThreadView } from './CommunityThreadView';
import { VoxelAvatar } from './VoxelAvatar';
import { FeedSkeleton, VoxelSpinner } from './VoxelSkeletons';
import type { ShareTarget } from './SharePostModal';
import type { ReportTarget } from './ReportModal';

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

interface CommunityModalProps {
  initialCountryId?: string | null;
  initialPostId?: string | null;
  initialSortMode?: ForumSortMode;
  posts: CommunityPost[];
  leaderboard: LeaderboardEntry[];
  currentUserRank: number | null;
  user: ExplorerUser | null;
  unlockedCount: number;
  totalXp: number;
  onPostsUpdated: (posts: CommunityPost[]) => void;
  onRefreshLeaderboard: () => Promise<void>;
  onOpenAuth: () => void;
  onOpenProfile: (handle: string) => void;
  onXpEarned?: (amount: number, label: string) => void;
  onShareTarget?: (target: ShareTarget) => void;
  onReportTarget?: (target: ReportTarget) => void;
  onModerationNotice?: (message: string) => void;
  onRouteChange?: (countryId: string, postId: string | null) => void;
  onFlyToCountry: (countryId: string) => void;
  onFlyToMonument: (monumentId: string) => void;
  onClose: () => void;
}

export const CommunityModal: React.FC<CommunityModalProps> = ({
  initialCountryId,
  initialPostId,
  initialSortMode,
  posts: fallbackPosts,
  leaderboard,
  currentUserRank,
  user,
  unlockedCount,
  totalXp,
  onPostsUpdated,
  onRefreshLeaderboard,
  onOpenAuth,
  onOpenProfile,
  onXpEarned,
  onShareTarget,
  onReportTarget,
  onModerationNotice,
  onRouteChange,
  onFlyToCountry,
  onFlyToMonument,
  onClose,
}) => {
  const isSm = useMediaQuery('(max-width: 639px)');
  const isTabletOrSmaller = useMediaQuery('(max-width: 1023px)');
  const isCompactDesktop = useMediaQuery('(max-width: 1220px)');

  const allCommunities = useMemo(() => getAllGeoCommunities(), []);

  const [selectedCountryId, setSelectedCountryId] = useState<string>(
    initialCountryId && initialCountryId !== 'world' ? initialCountryId : 'world'
  );
  const [viewMode, setViewMode] = useState<'feed' | 'leaderboard'>('feed');
  const [sortMode, setSortMode] = useState<ForumSortMode>(initialSortMode ?? 'hot');
  const [flairFilter, setFlairFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [dirSearch, setDirSearch] = useState('');
  const [fullscreen, setFullscreen] = useState(false);

  const [posts, setPosts] = useState<CommunityPost[]>(fallbackPosts);
  const [postCounts, setPostCounts] = useState<Record<string, number>>({});
  const [memberCounts, setMemberCounts] = useState<Record<string, number>>({});
  const [joinedIds, setJoinedIds] = useState<Set<string>>(() => new Set(loadLocalJoined()));
  const [dailyPosts, setDailyPosts] = useState<DailyPostQuota | null>(null);
  const [loadingFeed, setLoadingFeed] = useState(true);

  const [openThreadId, setOpenThreadId] = useState<string | null>(initialPostId ?? null);
  const [directThreadPost, setDirectThreadPost] = useState<CommunityPost | null>(null);

  // Composer state
  const [composerOpen, setComposerOpen] = useState(false);
  const [composerCountryId, setComposerCountryId] = useState<string>(
    initialCountryId && initialCountryId !== 'world' ? initialCountryId : 'world'
  );
  const [composerTitle, setComposerTitle] = useState('');
  const [composerFlair, setComposerFlair] = useState<PostFlair>('Sighting');
  const [composerNote, setComposerNote] = useState('');
  const [composerMonumentId, setComposerMonumentId] = useState<string>('');
  const [composerLandmarkQuery, setComposerLandmarkQuery] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [composerError, setComposerError] = useState<string | null>(null);

  const activeCommunity: GeoCommunityMeta = useMemo(
    () => getGeoCommunityById(selectedCountryId),
    [selectedCountryId]
  );

  const isCountryLocked = selectedCountryId !== 'world';
  const effectiveComposerCountryId = isCountryLocked ? selectedCountryId : composerCountryId;

  const composerCommunity: GeoCommunityMeta = useMemo(
    () => getGeoCommunityById(effectiveComposerCountryId),
    [effectiveComposerCountryId]
  );

  const countryMonumentsForComposer = useMemo(() => {
    if (effectiveComposerCountryId === 'world') return MONUMENTS;
    return getMonumentsForCountry(effectiveComposerCountryId);
  }, [effectiveComposerCountryId]);

  const filteredComposerMonuments = useMemo(() => {
    const q = composerLandmarkQuery.trim().toLowerCase();
    if (effectiveComposerCountryId !== 'world') {
      if (!q) return countryMonumentsForComposer;
      return countryMonumentsForComposer.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.city.toLowerCase().includes(q) ||
          m.region.toLowerCase().includes(q)
      );
    }
    if (!q) return countryMonumentsForComposer;
    return countryMonumentsForComposer.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.city.toLowerCase().includes(q) ||
        m.countryName.toLowerCase().includes(q)
    );
  }, [effectiveComposerCountryId, countryMonumentsForComposer, composerLandmarkQuery]);

  const activeCountryLandmarkCount = useMemo(() => {
    if (selectedCountryId === 'world') return MONUMENTS.length;
    return getMonumentsForCountry(selectedCountryId).length;
  }, [selectedCountryId]);

  useEffect(() => {
    const id = window.setTimeout(() => setDebouncedQuery(searchQuery), 220);
    return () => window.clearTimeout(id);
  }, [searchQuery]);

  // Keep browser URL synced whenever user switches G/ community or opens/closes a thread
  useEffect(() => {
    const postCountry = openThreadId
      ? (posts.find((p) => p.id === openThreadId)?.countryId ??
          (directThreadPost?.id === openThreadId ? directThreadPost.countryId : selectedCountryId))
      : selectedCountryId;
    onRouteChange?.(postCountry, openThreadId);
  }, [selectedCountryId, openThreadId, posts, directThreadPost, onRouteChange]);

  // Keep composer target community aligned with the active G/ community (Global or clicked country)
  useEffect(() => {
    setComposerCountryId(selectedCountryId);
    setComposerMonumentId('');
    setComposerLandmarkQuery('');
  }, [selectedCountryId]);

  // Fetch feed whenever filters/community/user change
  useEffect(() => {
    let active = true;
    setLoadingFeed(true);
    fetchCommunityPosts({
      countryId: selectedCountryId,
      sort: sortMode,
      flair: flairFilter,
      q: debouncedQuery,
    })
      .then((res) => {
        if (!active) return;
        setPosts(res.posts);
        setPostCounts(res.postCounts ?? {});
        setMemberCounts(res.memberCounts ?? {});
        if (res.dailyPosts !== undefined) setDailyPosts(res.dailyPosts);
        if (user && Array.isArray(res.joinedCountryIds)) {
          setJoinedIds(new Set(res.joinedCountryIds));
        }
        if (selectedCountryId === 'world' && flairFilter === 'All' && !debouncedQuery) {
          onPostsUpdated(res.posts);
        }
      })
      .catch(() => {
        if (!active) return;
        // Graceful offline filter over local fallback posts
        const filtered = fallbackPosts.filter((p) => {
          if (selectedCountryId !== 'world' && p.countryId !== selectedCountryId) return false;
          if (flairFilter !== 'All' && p.flair !== flairFilter) return false;
          if (debouncedQuery.trim()) {
            const q = debouncedQuery.toLowerCase();
            if (
              !p.title.toLowerCase().includes(q) &&
              !p.note.toLowerCase().includes(q) &&
              !p.countryName.toLowerCase().includes(q) &&
              !p.monumentName.toLowerCase().includes(q)
            ) {
              return false;
            }
          }
          return true;
        });
        setPosts(filtered);
      })
      .finally(() => {
        if (active) setLoadingFeed(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCountryId, sortMode, flairFilter, debouncedQuery, user?.id]);

  // Persist local joined communities for instant guest/offline feel
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_JOINED_KEY, JSON.stringify(Array.from(joinedIds)));
    } catch {
      // ignore
    }
  }, [joinedIds]);

  // Fetch single post directly if deep-linked and not present in the current feed slice
  useEffect(() => {
    if (!openThreadId) {
      setDirectThreadPost(null);
      return;
    }
    if (posts.some((p) => p.id === openThreadId)) {
      setDirectThreadPost(null);
      return;
    }
    let active = true;
    fetchCommunityPostById(openThreadId)
      .then((res) => {
        if (active) setDirectThreadPost(res.post);
      })
      .catch(() => {
        if (active) setDirectThreadPost(null);
      });
    return () => {
      active = false;
    };
  }, [openThreadId, posts]);

  const openThreadPost = useMemo(
    () =>
      openThreadId
        ? posts.find((p) => p.id === openThreadId) ??
          (directThreadPost?.id === openThreadId ? directThreadPost : null)
        : null,
    [openThreadId, posts, directThreadPost]
  );

  // Filtered G/ directory list (shows active hubs + joined + matching countries)
  const directoryList = useMemo(() => {
    const q = dirSearch.trim().toLowerCase().replace(/^g\//, '');
    if (q) {
      return allCommunities
        .filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.slug.includes(q) ||
            c.region.toLowerCase().includes(q)
        )
        .slice(0, 40);
    }
    // Default: active countries (with posts) + featured popular travel hubs
    const popularDefaults = ['356', '392', '250', '840', '380', '604', '826', '076', '036', '156', '724', '276'];
    const scored = allCommunities.map((c) => ({
      c,
      score:
        (postCounts[c.countryId] ?? 0) * 100 +
        (memberCounts[c.countryId] ?? 0) * 15 +
        (joinedIds.has(c.countryId) ? 50 : 0) +
        (popularDefaults.includes(c.countryId) ? 10 : 0),
    }));
    return scored
      .sort((a, b) => b.score - a.score || a.c.name.localeCompare(b.c.name))
      .slice(0, 20)
      .map((x) => x.c);
  }, [allCommunities, dirSearch, postCounts, memberCounts, joinedIds]);

  const joinedCommunities = useMemo(
    () => allCommunities.filter((c) => joinedIds.has(c.countryId)),
    [allCommunities, joinedIds]
  );

  const selectCommunity = (countryId: string) => {
    setSelectedCountryId(countryId);
    setViewMode('feed');
    setOpenThreadId(null);
    playSfx('click');
  };

  const handleToggleJoin = async (countryId: string) => {
    if (countryId === 'world') return;
    if (!user) {
      onOpenAuth();
      return;
    }
    const wasJoined = joinedIds.has(countryId);
    setJoinedIds((prev) => {
      const next = new Set(prev);
      if (wasJoined) next.delete(countryId);
      else next.add(countryId);
      return next;
    });
    setMemberCounts((prev) => ({
      ...prev,
      [countryId]: Math.max(0, (prev[countryId] ?? 0) + (wasJoined ? -1 : 1)),
    }));
    playSfx('click');
    try {
      const res = await toggleCommunityMembership(countryId);
      setJoinedIds((prev) => {
        const next = new Set(prev);
        if (res.joined) next.add(countryId);
        else next.delete(countryId);
        return next;
      });
      setMemberCounts((prev) => ({ ...prev, [countryId]: res.memberCount }));
      if (res.xpGranted && res.xpGranted > 0) {
        awardXp('forum_join_community', `join:${countryId}`, res.xpGranted);
        onXpEarned?.(res.xpGranted, `Joined ${getGeoCommunityById(countryId).displayTag}`);
      }
    } catch {
      // revert
      setJoinedIds((prev) => {
        const next = new Set(prev);
        if (wasJoined) next.add(countryId);
        else next.delete(countryId);
        return next;
      });
    }
  };

  const handleVotePost = async (postId: string, value: -1 | 0 | 1) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    const snapshot = posts;
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const nextVote: -1 | 0 | 1 = p.userVote === value ? 0 : value;
        const delta = nextVote - p.userVote;
        return {
          ...p,
          userVote: nextVote,
          score: p.score + delta,
          likes: p.score + delta,
          liked: nextVote === 1,
        };
      })
    );
    playSfx('click');
    try {
      const res = await voteCommunityPost(postId, value);
      if (res.autoRemoved) {
        const target = posts.find((p) => p.id === postId) ?? directThreadPost;
        setPosts((prev) => prev.filter((p) => p.id !== postId));
        setDirectThreadPost((prev) => (prev?.id === postId ? null : prev));
        if (openThreadId === postId) setOpenThreadId(null);
        if (target) {
          setPostCounts((prev) => ({
            ...prev,
            [target.countryId]: Math.max(0, (prev[target.countryId] ?? 1) - 1),
          }));
        }
        onModerationNotice?.(
          res.removedReason ?? 'Post removed by community moderation.'
        );
        return;
      }
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? { ...p, score: res.score, likes: res.score, userVote: res.userVote, liked: res.liked }
            : p
        )
      );
      setDirectThreadPost((prev) =>
        prev && prev.id === postId
          ? { ...prev, score: res.score, likes: res.score, userVote: res.userVote, liked: res.liked }
          : prev
      );
      if (res.voterXpGranted && res.voterXpGranted > 0) {
        awardXp('forum_helpful_voter', `helpful_post:${postId}`, res.voterXpGranted);
        onXpEarned?.(res.voterXpGranted, 'Helpful upvote');
      }
    } catch {
      setPosts(snapshot);
    }
  };

  const handleDeletePost = async (postId: string) => {
    const removed = posts.find((p) => p.id === postId);
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    try {
      await deleteCommunityPost(postId);
      if (removed) {
        setPostCounts((prev) => ({
          ...prev,
          [removed.countryId]: Math.max(0, (prev[removed.countryId] ?? 1) - 1),
        }));
      }
    } catch {
      if (removed) setPosts((prev) => [removed, ...prev]);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth();
      return;
    }
    setComposerError(null);
    const title = composerTitle.trim();
    const note = composerNote.trim();
    if (title.length < 3) {
      setComposerError('Please enter a title (at least 3 characters).');
      return;
    }
    if (note.length < 2) {
      setComposerError('Please write something in your post body.');
      return;
    }
    setSubmitting(true);
    try {
      const attachedMon = composerMonumentId
        ? countryMonumentsForComposer.find((m) => m.id === composerMonumentId)
        : undefined;
      const targetGeo = getGeoCommunityById(effectiveComposerCountryId);
      const res = await createCommunityPost({
        countryId: targetGeo.countryId,
        communitySlug: targetGeo.slug,
        countryFlag: targetGeo.flag,
        countryName: targetGeo.name,
        title,
        flair: composerFlair,
        note,
        monumentId: attachedMon?.id ?? '',
        monumentName: attachedMon?.name ?? '',
        badgeEarned: attachedMon?.badgeName ?? '',
      });
      if (res.dailyPosts) setDailyPosts(res.dailyPosts);
      if (res.xpGranted > 0) {
        awardXp('forum_post', `forum_post:${res.post.id}`, res.xpGranted);
      }
      if (res.pioneerBonus > 0) {
        awardXp('forum_first_country_post', `pioneer:${targetGeo.countryId}`, res.pioneerBonus);
      }
      const totalEarned = (res.xpGranted ?? 0) + (res.pioneerBonus ?? 0);
      if (totalEarned > 0) {
        onXpEarned?.(
          totalEarned,
          res.pioneerBonus > 0
            ? `Country Pioneer! First post in ${targetGeo.displayTag}`
            : `Published post in ${targetGeo.displayTag}`
        );
      }
      setComposerTitle('');
      setComposerNote('');
      setComposerMonumentId('');
      setComposerOpen(false);
      setPostCounts((prev) => ({
        ...prev,
        [targetGeo.countryId]: (prev[targetGeo.countryId] ?? 0) + 1,
      }));
      // Switch to that community or prepend to current feed if matching
      if (selectedCountryId === 'world' || selectedCountryId === targetGeo.countryId) {
        setPosts((prev) => [res.post, ...prev]);
      } else {
        setSelectedCountryId(targetGeo.countryId);
      }
      playSfx('badge');
      void onRefreshLeaderboard();
    } catch (err) {
      setComposerError(err instanceof Error ? err.message : 'Could not publish post.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCommentCountChange = (postId: string, delta: number) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, commentCount: Math.max(0, p.commentCount + delta) } : p
      )
    );
    setDirectThreadPost((prev) =>
      prev && prev.id === postId
        ? { ...prev, commentCount: Math.max(0, prev.commentCount + delta) }
        : prev
    );
  };

  const handlePostEdited = (
    postId: string,
    patch: { title: string; flair: string; note: string; editedAt: string }
  ) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, ...patch } : p)));
    setDirectThreadPost((prev) => (prev && prev.id === postId ? { ...prev, ...patch } : prev));
  };

  const displayLeaderboard: LeaderboardEntry[] =
    leaderboard.length > 0 ? leaderboard : COMMUNITY_LEADERBOARD;

  const totalPostsAll = useMemo(
    () => Object.values(postCounts).reduce((a, b) => a + b, 0) || posts.length,
    [postCounts, posts.length]
  );

  return (
    <div
      className="modal-backdrop"
      style={{ padding: fullscreen ? '0px' : isSm ? '6px' : '16px' }}
      onClick={onClose}
    >
      <div
        className="modal-card glass-panel-strong"
        style={{
          width: fullscreen ? '100vw' : isSm ? '100%' : 'min(1260px, 97vw)',
          height: fullscreen ? '100dvh' : isSm ? '94dvh' : 'min(90dvh, 860px)',
          maxHeight: fullscreen ? '100dvh' : '94dvh',
          borderRadius: fullscreen ? '0px' : undefined,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Reddit-Style G/ Forum Header */}
        <div
          style={{
            padding: isSm ? '10px 12px' : '12px 18px',
            borderBottom: '1px solid rgba(148, 197, 255, 0.14)',
            background: 'rgba(4, 10, 24, 0.72)',
            display: 'flex',
            alignItems: 'center',
            gap: isSm ? '8px' : '12px',
            flexWrap: isSm ? 'wrap' : 'nowrap',
            flexShrink: 0,
          }}
        >
          {/* G/ Brand */}
          <button
            type="button"
            onClick={() => selectCommunity('world')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '9px',
              flexShrink: 0,
              textAlign: 'left',
            }}
          >
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #f97316, #ec4899)',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '14px',
                boxShadow: '0 4px 14px rgba(249, 115, 22, 0.35)',
              }}
            >
              G/
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: isSm ? '14px' : '16px',
                  fontWeight: 800,
                  color: '#f8fafc',
                  lineHeight: 1.1,
                }}
              >
                {viewMode === 'leaderboard' ? 'Global Leaderboard' : activeCommunity.displayTag}
              </div>
              <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>
                Voxel Globe Forum • 3D render paused
              </div>
            </div>
          </button>

          {/* Feed Search Input */}
          {!isSm && (
            <div
              style={{
                flex: 1,
                maxWidth: '420px',
                marginLeft: '8px',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Search
                size={14}
                color="#64748b"
                style={{ position: 'absolute', left: '11px', pointerEvents: 'none' }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setOpenThreadId(null);
                  setViewMode('feed');
                }}
                placeholder={`Search posts in ${activeCommunity.displayTag}...`}
                style={{
                  width: '100%',
                  background: 'rgba(15, 23, 42, 0.8)',
                  border: '1px solid rgba(148, 197, 255, 0.18)',
                  borderRadius: '999px',
                  padding: '7px 14px 7px 32px',
                  fontSize: '12.5px',
                  color: '#f8fafc',
                  outline: 'none',
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  style={{
                    position: 'absolute',
                    right: '10px',
                    color: '#94a3b8',
                    display: 'inline-flex',
                  }}
                >
                  <X size={13} />
                </button>
              )}
            </div>
          )}

          {/* Header Right Actions */}
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => {
                if (!user) {
                  onOpenAuth();
                  return;
                }
                setViewMode('feed');
                setOpenThreadId(null);
                setComposerOpen((v) => !v);
              }}
              style={{
                padding: isSm ? '7px 10px' : '7px 13px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #f97316, #ea580c)',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                boxShadow: '0 4px 12px rgba(249, 115, 22, 0.28)',
              }}
            >
              <Plus size={14} />
              <span>{isSm ? 'Post' : 'Create Post'}</span>
            </button>

            {!isSm && (
              <button
                type="button"
                onClick={() => setFullscreen((f) => !f)}
                title={fullscreen ? 'Windowed popup mode' : 'Expand to full screen'}
                aria-label={fullscreen ? 'Exit fullscreen' : 'Expand fullscreen'}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '10px',
                  background: 'rgba(15, 23, 42, 0.72)',
                  border: '1px solid rgba(148, 197, 255, 0.16)',
                  color: '#cbd5e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {fullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close G/ Community Forum"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: 'rgba(15, 23, 42, 0.72)',
                border: '1px solid rgba(148, 197, 255, 0.16)',
                color: '#cbd5e1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Compact G/ Switcher Bar */}
        {isTabletOrSmaller && (
          <div
            style={{
              padding: '8px 12px',
              borderBottom: '1px solid rgba(148, 197, 255, 0.12)',
              background: 'rgba(8, 15, 32, 0.72)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexWrap: 'wrap',
              flexShrink: 0,
            }}
          >
            <select
              value={viewMode === 'leaderboard' ? '__leaderboard__' : selectedCountryId}
              onChange={(e) => {
                if (e.target.value === '__leaderboard__') {
                  setViewMode('leaderboard');
                  setOpenThreadId(null);
                } else {
                  selectCommunity(e.target.value);
                }
              }}
              aria-label="Select G/ Community"
              style={{
                flex: 1,
                minWidth: '170px',
                background: 'rgba(15, 23, 42, 0.92)',
                border: '1px solid rgba(148, 197, 255, 0.24)',
                borderRadius: '9px',
                padding: '6px 10px',
                fontSize: '12px',
                fontWeight: 600,
                color: '#f8fafc',
              }}
            >
              <option value="world">🌍 G/World (All 235 Countries)</option>
              <option value="__leaderboard__">🏆 Global Explorers Leaderboard</option>
              {joinedCommunities.length > 0 && (
                <optgroup label="Joined G/ Communities">
                  {joinedCommunities.map((c) => (
                    <option key={`j-${c.countryId}`} value={c.countryId}>
                      {c.flag} {c.displayTag} ({postCounts[c.countryId] ?? 0})
                    </option>
                  ))}
                </optgroup>
              )}
              <optgroup label="All 235 G/ Country Communities">
                {allCommunities.map((c) => (
                  <option key={c.countryId} value={c.countryId}>
                    {c.flag} {c.displayTag}
                    {postCounts[c.countryId] ? ` (${postCounts[c.countryId]})` : ''}
                  </option>
                ))}
              </optgroup>
            </select>

            {selectedCountryId !== 'world' && viewMode === 'feed' && (
              <button
                type="button"
                onClick={() => handleToggleJoin(selectedCountryId)}
                style={{
                  padding: '6px 11px',
                  borderRadius: '999px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  background: joinedIds.has(selectedCountryId)
                    ? 'rgba(16, 185, 129, 0.16)'
                    : 'rgba(56, 189, 248, 0.2)',
                  border: joinedIds.has(selectedCountryId)
                    ? '1px solid rgba(52, 211, 153, 0.4)'
                    : '1px solid rgba(56, 189, 248, 0.45)',
                  color: joinedIds.has(selectedCountryId) ? '#6ee7b7' : '#e0f2fe',
                }}
              >
                {joinedIds.has(selectedCountryId) ? 'Joined ✓' : 'Join G/'}
              </button>
            )}
          </div>
        )}

        {/* 3-Column Reddit Workspace */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: 'grid',
            gridTemplateColumns: isTabletOrSmaller
              ? '1fr'
              : isCompactDesktop
                ? '220px 1fr'
                : '228px 1fr 278px',
            overflow: 'hidden',
          }}
        >
          {/* LEFT RAIL: G/ Directory */}
          {!isTabletOrSmaller && (
            <aside
              className="thin-scroll"
              style={{
                borderRight: '1px solid rgba(148, 197, 255, 0.12)',
                background: 'rgba(5, 11, 25, 0.56)',
                padding: '12px 10px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {/* Primary Feeds */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <button
                  type="button"
                  onClick={() => selectCommunity('world')}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    padding: '8px 10px',
                    borderRadius: '10px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    background:
                      viewMode === 'feed' && selectedCountryId === 'world'
                        ? 'rgba(56, 189, 248, 0.18)'
                        : 'transparent',
                    border:
                      viewMode === 'feed' && selectedCountryId === 'world'
                        ? '1px solid rgba(56, 189, 248, 0.4)'
                        : '1px solid transparent',
                    color:
                      viewMode === 'feed' && selectedCountryId === 'world' ? '#e0f2fe' : '#cbd5e1',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                    <Globe2 size={15} color="#38bdf8" />
                    <span>G/World</span>
                  </span>
                  <span style={{ fontSize: '10.5px', color: '#94a3b8' }}>{totalPostsAll}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setViewMode('leaderboard');
                    setOpenThreadId(null);
                    playSfx('click');
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '8px 10px',
                    borderRadius: '10px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    background:
                      viewMode === 'leaderboard' ? 'rgba(251, 191, 36, 0.16)' : 'transparent',
                    border:
                      viewMode === 'leaderboard'
                        ? '1px solid rgba(251, 191, 36, 0.4)'
                        : '1px solid transparent',
                    color: viewMode === 'leaderboard' ? '#fde68a' : '#cbd5e1',
                  }}
                >
                  <Trophy size={15} color="#fbbf24" />
                  <span>Leaderboard</span>
                </button>
              </div>

              {/* Joined G/ Communities */}
              {joinedCommunities.length > 0 && (
                <div>
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      color: '#64748b',
                      padding: '0 8px 6px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                  >
                    <BookmarkCheck size={11} /> My G/ Communities
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    {joinedCommunities.map((c) => {
                      const active = viewMode === 'feed' && selectedCountryId === c.countryId;
                      return (
                        <button
                          key={`joined-${c.countryId}`}
                          type="button"
                          onClick={() => selectCommunity(c.countryId)}
                          style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '6px',
                            padding: '6px 9px',
                            borderRadius: '8px',
                            fontSize: '12px',
                            fontWeight: active ? 700 : 500,
                            background: active ? 'rgba(56, 189, 248, 0.16)' : 'transparent',
                            color: active ? '#e0f2fe' : '#cbd5e1',
                            textAlign: 'left',
                          }}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                            <span>{c.flag}</span>
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {c.displayTag}
                            </span>
                          </span>
                          {postCounts[c.countryId] ? (
                            <span style={{ fontSize: '10px', color: '#7dd3fc' }}>{postCounts[c.countryId]}</span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Find Any of 235 G/ Country Communities */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                    color: '#64748b',
                    padding: '0 8px',
                  }}
                >
                  All 235 G/ Countries
                </div>
                <div style={{ position: 'relative' }}>
                  <Search
                    size={12}
                    color="#64748b"
                    style={{ position: 'absolute', left: '9px', top: '9px', pointerEvents: 'none' }}
                  />
                  <input
                    type="text"
                    value={dirSearch}
                    onChange={(e) => setDirSearch(e.target.value)}
                    placeholder="Find G/Japan, G/India..."
                    style={{
                      width: '100%',
                      background: 'rgba(15, 23, 42, 0.82)',
                      border: '1px solid rgba(148, 197, 255, 0.16)',
                      borderRadius: '8px',
                      padding: '6px 8px 6px 26px',
                      fontSize: '11.5px',
                      color: '#f1f5f9',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  {directoryList.map((c) => {
                    const active = viewMode === 'feed' && selectedCountryId === c.countryId;
                    return (
                      <button
                        key={c.countryId}
                        type="button"
                        onClick={() => selectCommunity(c.countryId)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '6px',
                          padding: '6px 9px',
                          borderRadius: '8px',
                          fontSize: '12px',
                          fontWeight: active ? 700 : 500,
                          background: active ? 'rgba(56, 189, 248, 0.16)' : 'transparent',
                          color: active ? '#e0f2fe' : '#cbd5e1',
                          textAlign: 'left',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                          <span>{c.flag}</span>
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {c.displayTag}
                          </span>
                        </span>
                        {postCounts[c.countryId] ? (
                          <span
                            style={{
                              fontSize: '10px',
                              padding: '1px 5px',
                              borderRadius: '999px',
                              background: 'rgba(56, 189, 248, 0.14)',
                              color: '#7dd3fc',
                            }}
                          >
                            {postCounts[c.countryId]}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          )}

          {/* CENTER COLUMN: Feed OR Thread View OR Full Leaderboard */}
          <main
            className="thin-scroll"
            style={{
              padding: isSm ? '12px' : '16px 20px',
              overflowY: 'auto',
              minWidth: 0,
            }}
          >
            {viewMode === 'leaderboard' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div
                  className="glass-card"
                  style={{
                    padding: '16px',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Trophy size={22} color="#fbbf24" />
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 800, margin: 0 }}>
                        Global Explorers Leaderboard
                      </h3>
                      <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                        Earn XP by collecting 3D monument badges, completing quests, playing quizzes, and contributing in G/ forums!
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '11px', color: '#94a3b8' }}>Your Standing</div>
                    <div style={{ fontSize: '15px', fontWeight: 800, color: '#fbbf24' }}>
                      {currentUserRank ? `#${currentUserRank}` : 'Guest'} • {totalXp.toLocaleString()} XP
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {displayLeaderboard.map((entry) => (
                    <button
                      type="button"
                      key={`${entry.rank}-${entry.handle}`}
                      onClick={() => onOpenProfile(entry.handle)}
                      className="glass-card"
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '11px 14px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        border: entry.isCurrentUser ? '1px solid rgba(56, 189, 248, 0.55)' : undefined,
                        cursor: 'pointer',
                      }}
                      title={`View ${entry.name}'s Explorer Profile`}
                    >
                      <div
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '8px',
                          background:
                            entry.rank === 1
                              ? 'rgba(251, 191, 36, 0.25)'
                              : entry.rank === 2
                                ? 'rgba(226, 232, 240, 0.2)'
                                : entry.rank === 3
                                  ? 'rgba(251, 146, 60, 0.22)'
                                  : 'rgba(15, 23, 42, 0.7)',
                          color:
                            entry.rank === 1
                              ? '#fde047'
                              : entry.rank === 2
                                ? '#e2e8f0'
                                : entry.rank === 3
                                  ? '#fdba74'
                                  : '#94a3b8',
                          fontWeight: 800,
                          fontSize: '12.5px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        #{entry.rank}
                      </div>
                      <VoxelAvatar
                        config={entry.avatarConfig}
                        photoUrl={entry.avatarUrl}
                        seed={entry.handle}
                        size={30}
                        alt={entry.name}
                        borderColor={entry.avatarColor}
                      />
                      <span style={{ fontSize: '16px' }}>{entry.country}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span>{entry.name}</span>
                          <span style={{ fontSize: '12px' }}>{getRankProgress(entry.xp).tier.icon}</span>
                          {entry.isCurrentUser && <span style={{ color: '#38bdf8' }}>(You)</span>}
                        </div>
                        <div style={{ fontSize: '11.5px', color: '#94a3b8' }}>
                          <span style={{ color: '#7dd3fc' }}>{entry.handle}</span> • {entry.badges} badges
                        </div>
                      </div>
                      <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#38bdf8' }}>
                        {entry.xp.toLocaleString()} XP
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : openThreadPost ? (
              <CommunityThreadView
                post={openThreadPost}
                user={user}
                backLabel={activeCommunity.displayTag}
                onBack={() => setOpenThreadId(null)}
                onSelectCommunity={selectCommunity}
                onVotePost={handleVotePost}
                onDeletePost={handleDeletePost}
                onPostEdited={handlePostEdited}
                onSharePost={(p) => onShareTarget?.({ kind: 'post', post: p })}
                onReportTarget={(t) =>
                  onReportTarget?.({
                    ...t,
                    onRemoved: (softDeleted) => {
                      if (t.targetType === 'post') {
                        setPosts((prev) => prev.filter((p) => p.id !== t.targetId));
                        setDirectThreadPost((prev) => (prev?.id === t.targetId ? null : prev));
                        setOpenThreadId(null);
                      } else {
                        t.onRemoved?.(softDeleted);
                      }
                    },
                  })
                }
                onModerationNotice={onModerationNotice}
                onCommentCountChange={handleCommentCountChange}
                onAcceptedAnswerChange={(postId, acceptedCommentId) => {
                  setPosts((prev) =>
                    prev.map((p) => (p.id === postId ? { ...p, acceptedCommentId } : p))
                  );
                }}
                onOpenProfile={onOpenProfile}
                onXpEarned={onXpEarned}
                onFlyToMonument={(monumentId) => {
                  onClose();
                  onFlyToMonument(monumentId);
                }}
                onOpenAuth={onOpenAuth}
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Community Hero Banner */}
                <div
                  className="glass-card"
                  style={{
                    padding: isSm ? '13px' : '15px 18px',
                    borderRadius: '14px',
                    background:
                      'linear-gradient(135deg, rgba(14, 165, 233, 0.16), rgba(99, 102, 241, 0.14), rgba(15, 23, 42, 0.82))',
                    border: '1px solid rgba(125, 211, 252, 0.24)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        background: 'rgba(15, 23, 42, 0.78)',
                        border: '1px solid rgba(148, 197, 255, 0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '24px',
                        flexShrink: 0,
                      }}
                    >
                      {activeCommunity.flag}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <h3
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: isSm ? '16px' : '19px',
                            fontWeight: 800,
                            color: '#f8fafc',
                            margin: 0,
                          }}
                        >
                          {activeCommunity.displayTag}
                        </h3>
                        <span style={{ fontSize: '11.5px', color: '#94a3b8' }}>
                          {activeCommunity.name} • {activeCountryLandmarkCount.toLocaleString()} 3D landmarks
                        </span>
                      </div>
                      <p style={{ margin: '3px 0 0', fontSize: '12px', color: '#cbd5e1', lineHeight: 1.45 }}>
                        {activeCommunity.description}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() =>
                        onShareTarget?.({
                          kind: 'community',
                          community: activeCommunity,
                          postCount: postCounts[activeCommunity.countryId] ?? posts.length,
                        })
                      }
                      title={`Share ${activeCommunity.displayTag} link`}
                      style={{
                        padding: '7px 11px',
                        borderRadius: '999px',
                        fontSize: '12px',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        background: 'rgba(15, 23, 42, 0.78)',
                        border: '1px solid rgba(148, 197, 255, 0.25)',
                        color: '#cbd5e1',
                      }}
                    >
                      <Share2 size={12} /> Share
                    </button>
                    {selectedCountryId !== 'world' && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleToggleJoin(selectedCountryId)}
                          style={{
                            padding: '7px 14px',
                            borderRadius: '999px',
                            fontSize: '12px',
                            fontWeight: 700,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            background: joinedIds.has(selectedCountryId)
                              ? 'rgba(16, 185, 129, 0.18)'
                              : '#ffffff',
                            border: joinedIds.has(selectedCountryId)
                              ? '1px solid rgba(52, 211, 153, 0.45)'
                              : '1px solid #ffffff',
                            color: joinedIds.has(selectedCountryId) ? '#6ee7b7' : '#0f172a',
                          }}
                        >
                          {joinedIds.has(selectedCountryId) ? (
                            <>
                              <Check size={13} /> Joined
                            </>
                          ) : (
                            <>
                              <Plus size={13} /> Join
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onFlyToCountry(selectedCountryId);
                          }}
                          style={{
                            padding: '7px 12px',
                            borderRadius: '999px',
                            fontSize: '12px',
                            fontWeight: 600,
                            background: 'rgba(14, 165, 233, 0.18)',
                            border: '1px solid rgba(56, 189, 248, 0.4)',
                            color: '#bae6fd',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                          }}
                        >
                          <Compass size={13} /> Fly on Globe
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Expandable Create Post Composer */}
                {composerOpen && (
                  <form
                    onSubmit={handleCreatePost}
                    className="glass-card"
                    style={{
                      padding: isSm ? '12px' : '16px',
                      borderRadius: '14px',
                      border: '1px solid rgba(249, 115, 22, 0.4)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '13px', fontWeight: 700, color: '#f8fafc' }}>
                          Create a post in {composerCommunity.displayTag} (+25 XP)
                        </span>
                        {dailyPosts && (
                          <span
                            style={{
                              padding: '2px 7px',
                              fontSize: '10.5px',
                              fontWeight: 700,
                              fontFamily: 'var(--font-mono)',
                              color: dailyPosts.remaining > 0 ? '#7dd3fc' : '#fbbf24',
                              background:
                                dailyPosts.remaining > 0
                                  ? 'rgba(14, 165, 233, 0.16)'
                                  : 'rgba(245, 158, 11, 0.16)',
                              border:
                                dailyPosts.remaining > 0
                                  ? '1px solid rgba(56, 189, 248, 0.32)'
                                  : '1px solid rgba(251, 191, 36, 0.4)',
                            }}
                          >
                            {dailyPosts.remaining}/{dailyPosts.limit} posts left today
                          </span>
                        )}
                      </div>
                      {isCountryLocked ? (
                        <div
                          title={`Posting locked to ${composerCommunity.displayTag}`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            background: 'rgba(15, 23, 42, 0.85)',
                            border: '1px solid rgba(56, 189, 248, 0.3)',
                            borderRadius: '8px',
                            padding: '5px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#e2e8f0',
                            maxWidth: '250px',
                            userSelect: 'none',
                          }}
                        >
                          <Lock size={12} style={{ color: '#38bdf8', flexShrink: 0 }} />
                          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {composerCommunity.flag} {composerCommunity.displayTag} — {composerCommunity.name}
                          </span>
                        </div>
                      ) : (
                        <select
                          value={composerCountryId}
                          onChange={(e) => {
                            setComposerCountryId(e.target.value);
                            setComposerMonumentId('');
                            setComposerLandmarkQuery('');
                          }}
                          aria-label="Choose G/ Community"
                          style={{
                            background: 'rgba(15, 23, 42, 0.92)',
                            border: '1px solid rgba(148, 197, 255, 0.25)',
                            borderRadius: '8px',
                            padding: '5px 9px',
                            fontSize: '12px',
                            color: '#f1f5f9',
                            maxWidth: '240px',
                          }}
                        >
                          <option value="world">🌍 G/World (General)</option>
                          {allCommunities.map((c) => (
                            <option key={c.countryId} value={c.countryId}>
                              {c.flag} {c.displayTag} — {c.name}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    <input
                      type="text"
                      value={composerTitle}
                      onChange={(e) => setComposerTitle(e.target.value)}
                      placeholder="Catchy title (e.g. Best sunset angle for Mount Fuji on the globe!)"
                      maxLength={180}
                      required
                      style={{
                        width: '100%',
                        background: 'rgba(15, 23, 42, 0.84)',
                        border: '1px solid rgba(148, 197, 255, 0.2)',
                        borderRadius: '10px',
                        padding: '9px 12px',
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#f8fafc',
                        outline: 'none',
                        boxSizing: 'border-box',
                      }}
                    />

                    {/* Flair Pills */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '11px', color: '#94a3b8', marginRight: '2px' }}>Flair:</span>
                      {POST_FLAIRS.map((f) => {
                        const active = composerFlair === f.id;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setComposerFlair(f.id)}
                            style={{
                              padding: '4px 9px',
                              borderRadius: '999px',
                              fontSize: '11px',
                              fontWeight: 700,
                              background: active ? f.bg : 'rgba(15, 23, 42, 0.65)',
                              border: active ? `1px solid ${f.color}` : '1px solid rgba(148, 197, 255, 0.14)',
                              color: active ? f.color : '#94a3b8',
                            }}
                          >
                            {f.emoji} {f.id}
                          </button>
                        );
                      })}
                    </div>

                    <textarea
                      rows={3}
                      value={composerNote}
                      onChange={(e) => setComposerNote(e.target.value)}
                      placeholder={`Share your discovery, travel advice, landmark lore, or question for ${composerCommunity.displayTag}...`}
                      maxLength={2000}
                      required
                      style={{
                        width: '100%',
                        background: 'rgba(15, 23, 42, 0.84)',
                        border: '1px solid rgba(148, 197, 255, 0.2)',
                        borderRadius: '10px',
                        padding: '9px 12px',
                        fontSize: '12.5px',
                        color: '#f8fafc',
                        resize: 'vertical',
                        outline: 'none',
                        boxSizing: 'border-box',
                      }}
                    />

                    {/* Optional Landmark Pin Attachment */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '7px',
                          flex: 1,
                          minWidth: '220px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <MapPin size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
                        {effectiveComposerCountryId === 'world' && (
                          <input
                            type="text"
                            value={composerLandmarkQuery}
                            onChange={(e) => setComposerLandmarkQuery(e.target.value)}
                            placeholder={`Search all ${MONUMENTS.length.toLocaleString()} landmarks...`}
                            aria-label="Filter global landmarks"
                            style={{
                              width: '175px',
                              background: 'rgba(15, 23, 42, 0.86)',
                              border: '1px solid rgba(148, 197, 255, 0.18)',
                              borderRadius: '8px',
                              padding: '6px 8px',
                              fontSize: '11.5px',
                              color: '#e2e8f0',
                              outline: 'none',
                            }}
                          />
                        )}
                        <select
                          value={composerMonumentId}
                          onChange={(e) => setComposerMonumentId(e.target.value)}
                          aria-label="Attach optional 3D landmark pin"
                          style={{
                            flex: 1,
                            minWidth: '170px',
                            background: 'rgba(15, 23, 42, 0.86)',
                            border: '1px solid rgba(148, 197, 255, 0.18)',
                            borderRadius: '8px',
                            padding: '6px 9px',
                            fontSize: '11.5px',
                            color: '#cbd5e1',
                            maxWidth: '100%',
                          }}
                        >
                          <option value="">
                            {effectiveComposerCountryId === 'world'
                              ? `Pin a Global Landmark (${filteredComposerMonuments.length.toLocaleString()} ${
                                  composerLandmarkQuery.trim() ? 'matches' : 'total'
                                }) — optional`
                              : `Pin a Landmark in ${composerCommunity.name} (${countryMonumentsForComposer.length}) — optional`}
                          </option>
                          {(() => {
                            const visible =
                              effectiveComposerCountryId === 'world' && !composerLandmarkQuery.trim()
                                ? filteredComposerMonuments.slice(0, 200)
                                : filteredComposerMonuments;
                            if (
                              composerMonumentId &&
                              !visible.some((m) => m.id === composerMonumentId)
                            ) {
                              const picked = countryMonumentsForComposer.find(
                                (m) => m.id === composerMonumentId
                              );
                              return picked ? [picked, ...visible] : visible;
                            }
                            return visible;
                          })().map((m) => (
                            <option key={m.id} value={m.id}>
                              {effectiveComposerCountryId === 'world'
                                ? `${m.countryFlag} ${m.name} — ${m.countryName}`
                                : `${m.name} (${m.city})`}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button
                          type="button"
                          onClick={() => setComposerOpen(false)}
                          style={{
                            padding: '7px 12px',
                            borderRadius: '9px',
                            fontSize: '12px',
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
                            padding: '7px 15px',
                            borderRadius: '9px',
                            background: 'linear-gradient(135deg, #f97316, #ea580c)',
                            color: '#fff',
                            fontSize: '12px',
                            fontWeight: 700,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            opacity: submitting ? 0.7 : 1,
                          }}
                        >
                          {submitting ? (
                            <VoxelSpinner size={12} label="Publishing..." />
                          ) : (
                            <>
                              <Send size={13} /> Publish Post
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {composerError && (
                      <div style={{ fontSize: '12px', color: '#fda4af' }}>{composerError}</div>
                    )}
                  </form>
                )}

                {/* Sort Bar (Hot / New / Top) + Flair Filter Chips */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      gap: '4px',
                      padding: '3px',
                      borderRadius: '10px',
                      background: 'rgba(15, 23, 42, 0.78)',
                      border: '1px solid rgba(148, 197, 255, 0.14)',
                    }}
                  >
                    {(
                      [
                        { id: 'hot', label: 'Hot', icon: <Flame size={13} /> },
                        { id: 'new', label: 'New', icon: <Sparkles size={13} /> },
                        { id: 'top', label: 'Top', icon: <Award size={13} /> },
                      ] as { id: ForumSortMode; label: string; icon: React.ReactNode }[]
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSortMode(opt.id)}
                        style={{
                          padding: '5px 10px',
                          borderRadius: '7px',
                          fontSize: '12px',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          background: sortMode === opt.id ? 'rgba(56, 189, 248, 0.2)' : 'transparent',
                          color: sortMode === opt.id ? '#7dd3fc' : '#94a3b8',
                        }}
                      >
                        {opt.icon} {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Flair Filter Pills */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => setFlairFilter('All')}
                      style={{
                        padding: '4px 9px',
                        borderRadius: '999px',
                        fontSize: '11px',
                        fontWeight: 700,
                        background: flairFilter === 'All' ? 'rgba(226, 232, 240, 0.18)' : 'rgba(15, 23, 42, 0.6)',
                        border: flairFilter === 'All' ? '1px solid #cbd5e1' : '1px solid rgba(148, 197, 255, 0.14)',
                        color: flairFilter === 'All' ? '#f8fafc' : '#94a3b8',
                      }}
                    >
                      All
                    </button>
                    {POST_FLAIRS.map((f) => {
                      const active = flairFilter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFlairFilter(active ? 'All' : f.id)}
                          style={{
                            padding: '4px 8px',
                            borderRadius: '999px',
                            fontSize: '11px',
                            fontWeight: 600,
                            background: active ? f.bg : 'rgba(15, 23, 42, 0.6)',
                            border: active ? `1px solid ${f.color}` : '1px solid rgba(148, 197, 255, 0.14)',
                            color: active ? f.color : '#94a3b8',
                          }}
                        >
                          {f.emoji} {f.id}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Feed Posts List */}
                {loadingFeed ? (
                  <FeedSkeleton count={3} />
                ) : posts.length === 0 ? (
                  <div
                    className="glass-card"
                    style={{
                      padding: '32px 20px',
                      borderRadius: '14px',
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div style={{ fontSize: '32px' }}>{activeCommunity.flag}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700, color: '#f8fafc' }}>
                      No posts in {activeCommunity.displayTag} yet!
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#94a3b8', maxWidth: '380px' }}>
                      Be the first explorer to share a 3D landmark sighting, travel tip, or question for{' '}
                      <strong>{activeCommunity.name}</strong> and earn +25 XP.
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (!user) {
                          onOpenAuth();
                          return;
                        }
                        setComposerOpen(true);
                      }}
                      style={{
                        marginTop: '4px',
                        padding: '8px 16px',
                        borderRadius: '999px',
                        background: 'linear-gradient(135deg, #f97316, #ea580c)',
                        color: '#fff',
                        fontSize: '12.5px',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      {user ? <Plus size={14} /> : <LogIn size={14} />}
                      {user ? `Start ${activeCommunity.displayTag}` : 'Sign In to Start This Hub'}
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingBottom: '12px' }}>
                    {posts.map((post, idx) => {
                      const postGeo = getGeoCommunityById(post.countryId);
                      const flairStyle = FLAIR_MAP[post.flair] ?? FLAIR_MAP.Sighting;
                      return (
                        <article
                          key={post.id}
                          className="glass-card forum-card-anim"
                          style={{
                            borderRadius: '13px',
                            display: 'flex',
                            overflow: 'hidden',
                            animationDelay: `${Math.min(idx, 6) * 35}ms`,
                          }}
                        >
                          {/* Left Vertical Reddit Vote Column */}
                          <div
                            style={{
                              width: isSm ? '42px' : '48px',
                              background: 'rgba(6, 12, 28, 0.55)',
                              borderRight: '1px solid rgba(148, 197, 255, 0.08)',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'flex-start',
                              padding: '10px 4px',
                              gap: '2px',
                              flexShrink: 0,
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => handleVotePost(post.id, 1)}
                              aria-label="Upvote post"
                              style={{
                                color: post.userVote === 1 ? '#f97316' : '#94a3b8',
                                padding: '2px',
                                borderRadius: '6px',
                                background: post.userVote === 1 ? 'rgba(249, 115, 22, 0.16)' : 'transparent',
                              }}
                            >
                              <ArrowBigUp size={20} fill={post.userVote === 1 ? '#f97316' : 'none'} />
                            </button>
                            <span
                              style={{
                                fontSize: '12px',
                                fontWeight: 800,
                                color:
                                  post.userVote === 1
                                    ? '#fb923c'
                                    : post.userVote === -1
                                      ? '#818cf8'
                                      : '#e2e8f0',
                              }}
                            >
                              {post.score}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleVotePost(post.id, -1)}
                              aria-label="Downvote post"
                              style={{
                                color: post.userVote === -1 ? '#818cf8' : '#94a3b8',
                                padding: '2px',
                                borderRadius: '6px',
                                background: post.userVote === -1 ? 'rgba(129, 140, 248, 0.16)' : 'transparent',
                              }}
                            >
                              <ArrowBigDown size={20} fill={post.userVote === -1 ? '#818cf8' : 'none'} />
                            </button>
                          </div>

                          {/* Right Post Content */}
                          <div style={{ flex: 1, minWidth: 0, padding: isSm ? '10px 12px' : '12px 15px' }}>
                            {/* Metadata Line */}
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                flexWrap: 'wrap',
                                marginBottom: '5px',
                                fontSize: '11.5px',
                                color: '#94a3b8',
                              }}
                            >
                              <button
                                type="button"
                                onClick={() => selectCommunity(post.countryId)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  fontWeight: 800,
                                  color: '#e0f2fe',
                                  fontSize: '11.5px',
                                }}
                              >
                                <span>{post.countryFlag}</span>
                                <span>{postGeo.displayTag}</span>
                              </button>
                              <span>•</span>
                              <button
                                type="button"
                                onClick={() => onOpenProfile(post.handle)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  background: 'transparent',
                                  padding: 0,
                                  fontSize: '11.5px',
                                  color: '#94a3b8',
                                  cursor: 'pointer',
                                }}
                                title={`View ${post.author}'s Explorer Profile`}
                              >
                                <VoxelAvatar
                                  config={post.avatarConfig}
                                  photoUrl={post.avatarUrl}
                                  seed={post.handle}
                                  size={20}
                                  alt={post.author}
                                  borderColor={post.avatarColor}
                                />
                                <span>{getRankProgress(post.authorXp ?? 150).tier.icon}</span>
                                <strong style={{ color: '#cbd5e1' }}>{post.author}</strong>
                                <span style={{ color: '#7dd3fc' }}>{post.handle}</span>
                              </button>
                              <span>
                                • {post.timestamp}
                                {post.editedAt && (
                                  <em style={{ marginLeft: '4px', color: '#94a3b8' }}>(edited)</em>
                                )}
                              </span>
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '3px',
                                  fontSize: '10.5px',
                                  fontWeight: 700,
                                  padding: '1px 7px',
                                  borderRadius: '999px',
                                  background: flairStyle.bg,
                                  color: flairStyle.color,
                                  border: `1px solid ${flairStyle.color}40`,
                                }}
                              >
                                {flairStyle.emoji} {post.flair}
                              </span>
                              {post.acceptedCommentId && (
                                <span
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '3px',
                                    fontSize: '10px',
                                    fontWeight: 800,
                                    padding: '1px 6px',
                                    background: 'rgba(16, 185, 129, 0.16)',
                                    color: '#6ee7b7',
                                    border: '1px solid rgba(52, 211, 153, 0.4)',
                                  }}
                                >
                                  <CheckCircle2 size={10} /> Solved
                                </span>
                              )}
                            </div>

                            {/* Clickable Title + Body Preview -> Opens Thread */}
                            <button
                              type="button"
                              onClick={() => setOpenThreadId(post.id)}
                              style={{
                                width: '100%',
                                textAlign: 'left',
                                display: 'block',
                                marginBottom: '8px',
                              }}
                            >
                              <h4
                                style={{
                                  fontFamily: 'var(--font-display)',
                                  fontSize: isSm ? '14.5px' : '16px',
                                  fontWeight: 700,
                                  color: '#f8fafc',
                                  margin: '0 0 5px',
                                  lineHeight: 1.32,
                                }}
                              >
                                {post.title}
                              </h4>
                              <p
                                style={{
                                  margin: 0,
                                  fontSize: '12.5px',
                                  lineHeight: 1.5,
                                  color: '#cbd5e1',
                                  display: '-webkit-box',
                                  WebkitLineClamp: 3,
                                  WebkitBoxOrient: 'vertical',
                                  overflow: 'hidden',
                                }}
                              >
                                {post.note}
                              </p>
                            </button>

                            {/* Optional Monument Pin Chip */}
                            {post.monumentId && post.monumentName && (
                              <div style={{ marginBottom: '8px' }}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onClose();
                                    onFlyToMonument(post.monumentId);
                                  }}
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '4px 10px',
                                    borderRadius: '8px',
                                    background: 'rgba(14, 165, 233, 0.13)',
                                    border: '1px solid rgba(56, 189, 248, 0.3)',
                                    color: '#bae6fd',
                                    fontSize: '11.5px',
                                    fontWeight: 600,
                                  }}
                                >
                                  <MapPin size={12} color="#38bdf8" />
                                  <span>{post.monumentName}</span>
                                  <span style={{ color: '#7dd3fc' }}>• Fly</span>
                                </button>
                              </div>
                            )}

                            {/* Post Footer Action Row */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                onClick={() => setOpenThreadId(post.id)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '5px',
                                  padding: '4px 9px',
                                  borderRadius: '7px',
                                  background: 'rgba(15, 23, 42, 0.65)',
                                  color: '#cbd5e1',
                                  fontSize: '11.5px',
                                  fontWeight: 600,
                                }}
                              >
                                <MessageSquare size={13} />
                                <span>
                                  {post.commentCount} {post.commentCount === 1 ? 'Comment' : 'Comments'}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => onShareTarget?.({ kind: 'post', post })}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '5px',
                                  padding: '4px 9px',
                                  borderRadius: '7px',
                                  background: 'rgba(15, 23, 42, 0.65)',
                                  color: '#94a3b8',
                                  fontSize: '11.5px',
                                  fontWeight: 600,
                                }}
                              >
                                <Share2 size={12} />
                                <span>Share</span>
                              </button>

                              {post.isOwner ? (
                                <button
                                  type="button"
                                  onClick={() => handleDeletePost(post.id)}
                                  style={{
                                    marginLeft: 'auto',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                    padding: '4px 8px',
                                    borderRadius: '7px',
                                    color: '#fda4af',
                                    fontSize: '11px',
                                  }}
                                >
                                  <Trash2 size={12} /> Delete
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
                                        onRemoved: () => {
                                          setPosts((prev) => prev.filter((p) => p.id !== post.id));
                                          setPostCounts((prev) => ({
                                            ...prev,
                                            [post.countryId]: Math.max(0, (prev[post.countryId] ?? 1) - 1),
                                          }));
                                        },
                                      });
                                    }}
                                    title="Report inappropriate content"
                                    style={{
                                      marginLeft: 'auto',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '4px',
                                      padding: '4px 8px',
                                      borderRadius: '7px',
                                      color: '#64748b',
                                      fontSize: '11px',
                                    }}
                                  >
                                    <Flag size={11} /> Report
                                  </button>
                                )
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </main>

          {/* RIGHT RAIL: About G/<Community> + Compact Leaderboard */}
          {!isCompactDesktop && (
            <aside
              className="thin-scroll"
              style={{
                borderLeft: '1px solid rgba(148, 197, 255, 0.12)',
                background: 'rgba(5, 11, 25, 0.5)',
                padding: '14px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              {/* About Community Card */}
              <div className="glass-card" style={{ padding: '14px', borderRadius: '13px' }}>
                <div
                  style={{
                    fontSize: '10.5px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                    color: '#7dd3fc',
                    marginBottom: '8px',
                  }}
                >
                  About {activeCommunity.displayTag}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '22px' }}>{activeCommunity.flag}</span>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#f8fafc' }}>
                      {activeCommunity.name}
                    </div>
                    <div style={{ fontSize: '11px', color: '#94a3b8' }}>{activeCommunity.region}</div>
                  </div>
                </div>
                <p style={{ fontSize: '12px', color: '#cbd5e1', lineHeight: 1.5, margin: '0 0 12px' }}>
                  {activeCommunity.description}
                </p>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '8px',
                    padding: '9px 0',
                    borderTop: '1px solid rgba(148, 197, 255, 0.12)',
                    borderBottom: '1px solid rgba(148, 197, 255, 0.12)',
                    marginBottom: '12px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '15px', fontWeight: 800, color: '#f8fafc' }}>
                      {activeCountryLandmarkCount.toLocaleString()}
                    </div>
                    <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>3D Landmarks</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '15px', fontWeight: 800, color: '#f8fafc' }}>
                      {selectedCountryId === 'world'
                        ? '235'
                        : (memberCounts[selectedCountryId] ?? 0) + (postCounts[selectedCountryId] ?? 0)}
                    </div>
                    <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>
                      {selectedCountryId === 'world' ? 'G/ Countries' : 'Members & Posts'}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                  <button
                    type="button"
                    onClick={() => {
                      if (!user) {
                        onOpenAuth();
                        return;
                      }
                      setViewMode('feed');
                      setOpenThreadId(null);
                      setComposerOpen(true);
                    }}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '9px',
                      background: 'linear-gradient(135deg, #f97316, #ea580c)',
                      color: '#fff',
                      fontSize: '12px',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                    }}
                  >
                    <Plus size={14} /> Create Post in {activeCommunity.displayTag}
                  </button>
                  {selectedCountryId !== 'world' && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onFlyToCountry(selectedCountryId);
                      }}
                      style={{
                        width: '100%',
                        padding: '8px 12px',
                        borderRadius: '9px',
                        background: 'rgba(14, 165, 233, 0.16)',
                        border: '1px solid rgba(56, 189, 248, 0.35)',
                        color: '#bae6fd',
                        fontSize: '12px',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                      }}
                    >
                      <Compass size={13} /> Explore {activeCommunity.name}
                    </button>
                  )}
                </div>
              </div>

              {/* Compact Explorer Passport Card */}
              <div className="glass-card" style={{ padding: '12px 14px', borderRadius: '13px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  {user ? (
                    <button
                      type="button"
                      onClick={() => onOpenProfile(user.username)}
                      style={{
                        background: 'transparent',
                        padding: 0,
                        fontSize: '12px',
                        fontWeight: 700,
                        color: '#e0f2fe',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                      }}
                      title="Open your Explorer Profile"
                    >
                      <span>{user.homeFlag}</span>
                      <span>@{user.username}</span>
                    </button>
                  ) : (
                    <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#e2e8f0' }}>
                      Guest Explorer
                    </span>
                  )}
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#fbbf24' }}>
                    {currentUserRank ? `Rank #${currentUserRank}` : 'Unranked'}
                  </span>
                </div>
                <div style={{ fontSize: '11.5px', color: '#94a3b8', marginBottom: '8px' }}>
                  {getRankProgress(totalXp).tier.icon} {getRankProgress(totalXp).tier.name} • {unlockedCount} badges • {totalXp.toLocaleString()} XP
                </div>
                {user ? (
                  <button
                    type="button"
                    onClick={() => onOpenProfile(user.username)}
                    style={{
                      width: '100%',
                      padding: '6px 10px',
                      borderRadius: '8px',
                      background: 'rgba(14, 165, 233, 0.16)',
                      border: '1px solid rgba(56, 189, 248, 0.35)',
                      color: '#bae6fd',
                      fontSize: '11.5px',
                      fontWeight: 700,
                    }}
                  >
                    View My Profile & Forum XP
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenAuth}
                    style={{
                      width: '100%',
                      padding: '7px 10px',
                      borderRadius: '8px',
                      background: 'rgba(56, 189, 248, 0.2)',
                      border: '1px solid rgba(56, 189, 248, 0.4)',
                      color: '#e0f2fe',
                      fontSize: '11.5px',
                      fontWeight: 700,
                    }}
                  >
                    Sign In with Google / Email
                  </button>
                )}
              </div>

              {/* Forum XP Rewards Card */}
              <div className="glass-card" style={{ padding: '12px 14px', borderRadius: '13px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '11px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: '#fbbf24',
                    marginBottom: '8px',
                  }}
                >
                  <Zap size={13} color="#fbbf24" /> Earn Forum XP
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '11px' }}>
                  {[
                    { label: 'Best Answer marked', xp: '+60 XP', color: '#34d399' },
                    { label: '1st Post in a G/ Country', xp: '+40 XP', color: '#fbbf24' },
                    { label: 'Publish a G/ Post', xp: '+25 XP', color: '#38bdf8' },
                    { label: 'Join a G/ Community', xp: '+10 XP', color: '#22d3ee' },
                    { label: 'Reply in a Thread', xp: '+8 XP', color: '#a78bfa' },
                    { label: 'Upvote Received', xp: '+5 XP', color: '#fb923c' },
                    { label: 'Helpful Upvote Given', xp: '+2 XP', color: '#f472b6' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '6px',
                      }}
                    >
                      <span style={{ color: '#cbd5e1' }}>{item.label}</span>
                      <span style={{ fontWeight: 800, color: item.color, fontFamily: 'var(--font-mono)' }}>
                        {item.xp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compact Top Explorers Leaderboard */}
              <div className="glass-card" style={{ padding: '13px 14px', borderRadius: '13px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '10px',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#fde68a',
                    }}
                  >
                    <Trophy size={14} color="#fbbf24" /> Top Explorers
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode('leaderboard');
                      setOpenThreadId(null);
                    }}
                    style={{ fontSize: '11px', color: '#7dd3fc', fontWeight: 600 }}
                  >
                    View all
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                  {displayLeaderboard.slice(0, 5).map((entry) => (
                    <button
                      type="button"
                      key={`mini-${entry.rank}-${entry.handle}`}
                      onClick={() => onOpenProfile(entry.handle)}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        background: 'transparent',
                        padding: '2px 0',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '11.5px',
                        cursor: 'pointer',
                      }}
                      title={`View ${entry.name}'s Explorer Profile`}
                    >
                      <span
                        style={{
                          width: '20px',
                          fontWeight: 800,
                          color: entry.rank === 1 ? '#fde047' : '#94a3b8',
                        }}
                      >
                        #{entry.rank}
                      </span>
                      <span>{entry.country}</span>
                      <span
                        style={{
                          flex: 1,
                          minWidth: 0,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          color: entry.isCurrentUser ? '#38bdf8' : '#e2e8f0',
                          fontWeight: entry.isCurrentUser ? 700 : 500,
                        }}
                      >
                        {entry.name}
                      </span>
                      <span style={{ color: '#7dd3fc', fontWeight: 700 }}>
                        {entry.xp.toLocaleString()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Forum Rules Card (Classic Reddit Touch!) */}
              <div className="glass-card" style={{ padding: '12px 14px', borderRadius: '13px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: '#94a3b8',
                    marginBottom: '7px',
                  }}
                >
                  <Users size={12} /> G/ Forum Guidelines
                </div>
                <ol style={{ margin: 0, paddingLeft: '16px', fontSize: '11.5px', color: '#94a3b8', lineHeight: 1.55 }}>
                  <li>Keep posts respectful — automated profanity, hate speech &amp; spam filters are active.</li>
                  <li>Max 3 posts/day &amp; no duplicate flooding or scam links.</li>
                  <li>Content flagged by the community or heavily downvoted may be automatically removed.</li>
                </ol>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};
