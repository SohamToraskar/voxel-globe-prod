import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Award, Gauge, Grid, Moon, RotateCw, Satellite, Sparkles, Sun } from 'lucide-react';
import { VoxelGlobeEngine } from './engine/VoxelGlobeEngine';
import { playSfx } from './engine/sfx';
import type { QuizDifficulty, QuizGameId } from './engine/quizStore';
import { getQuizState, hydrateQuizState, useQuizState } from './engine/quizStore';
import { QuizHubModal } from './components/QuizHubModal';
import { QuizSession } from './components/QuizSession';
import { awardXp, getXpEvents, hydrateXpEvents, useExtraXp } from './engine/xpLedger';
import { XP_PER_BADGE, computeXp } from './data/progression';
import {
  createCommunityPost,
  deleteCommunityPost,
  fetchCommunityPosts,
  fetchLeaderboard,
  fetchMe,
  logoutAccount,
  syncProgress,
  toggleCommunityPostLike,
  type AuthSessionResponse,
} from './api/client';
import { publishTelemetry } from './engine/telemetryStore';
import { TelemetryReadout } from './components/TelemetryReadout';
import { VersionBadge } from './components/VersionBadge';
import { getRealtimeSolarSubpoint } from './engine/solarPosition';
import { getWorldGeographyData } from './data/worldGeography';
import { FEATURED_COUNTRY_IDS } from './data/countriesMeta';
import { MONUMENTS, MONUMENTS_BY_ID, getMonumentsForCountry } from './data/monuments';
import { INITIAL_COMMUNITY_POSTS, QUESTS } from './data/questsAndCommunity';
import {
  CommunityPost,
  CountryMeta,
  ExplorerUser,
  GlobeSettings,
  GraphicsQuality,
  HoveredCountryInfo,
  ISSTelemetry,
  LeaderboardEntry,
  MonumentData,
  NavTab,
  ProjectedPin,
  SearchResultItem,
} from './types/globe';
import { TopNavBar } from './components/TopNavBar';
import { LeftCountrySidebar } from './components/LeftCountrySidebar';
import { GlobeControlsPanel } from './components/GlobeControlsPanel';
import { RightMonumentSidebar } from './components/RightMonumentSidebar';
import { BottomDock } from './components/BottomDock';
import { HoverTooltip } from './components/HoverTooltip';
import { MonumentPinsOverlay } from './components/MonumentPinsOverlay';
import { ISSTrackerOverlay } from './components/ISSTrackerOverlay';
import { Monument3DModal } from './components/Monument3DModal';
import { MonumentsIndexModal } from './components/MonumentsIndexModal';
import { QuestsBadgesModal } from './components/QuestsBadgesModal';
import { CommunityModal } from './components/CommunityModal';
import { AuthModal } from './components/AuthModal';
import { useMediaQuery } from './hooks/useMediaQuery';

const STORAGE_KEY = 'voxel_globe_unlocked_monuments_v1';
const GFX_STORAGE_KEY = 'voxel_globe_graphics_quality_v1';
const GFX_ORDER: GraphicsQuality[] = ['low', 'balanced', 'ultra'];
const CONTROLS_COLLAPSED_KEY = 'voxel_globe_controls_collapsed_v1';

function loadControlsCollapsed(): boolean {
  try {
    const raw = localStorage.getItem(CONTROLS_COLLAPSED_KEY);
    if (raw === '1') return true;
    if (raw === '0') return false;
  } catch {
    // ignore storage errors
  }
  // Phones start collapsed to keep the landmark sheet roomy; desktops start expanded
  return typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;
}

function loadGraphicsQuality(): GraphicsQuality {
  try {
    const raw = localStorage.getItem(GFX_STORAGE_KEY);
    if (raw === 'low' || raw === 'balanced' || raw === 'ultra') return raw;
  } catch {
    // ignore storage errors
  }
  // Smart default: phones / touch devices start on Balanced, desktops on Ultra
  const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  return coarse ? 'balanced' : 'ultra';
}

function loadUnlockedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return new Set(parsed);
    }
  } catch {
    // ignore storage errors
  }
  return new Set(['eiffel-tower']); // Start with 1 sample unlocked badge so progress UI shines immediately
}

export const App: React.FC = () => {
  const globeHostRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<VoxelGlobeEngine | null>(null);
  const graphicsQualityRef = useRef<GraphicsQuality>('balanced');
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isSmallPhone = useMediaQuery('(max-width: 639px)');

  const worldGeo = useMemo(() => getWorldGeographyData(), []);

  const [activeTab, setActiveTab] = useState<NavTab>('explore');
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [selectedMonumentId, setSelectedMonumentId] = useState<string | null>(null);
  const [inspect3DMonument, setInspect3DMonument] = useState<MonumentData | null>(null);

  const [hoveredCountry, setHoveredCountry] = useState<HoveredCountryInfo | null>(null);
  const [projectedPins, setProjectedPins] = useState<ProjectedPin[]>([]);
  const [issTelemetry, setIssTelemetry] = useState<ISSTelemetry | null>(null);
  const [issPanelOpen, setIssPanelOpen] = useState(false);
  const [issFollowing, setIssFollowing] = useState(false);
  const [issShowOrbit, setIssShowOrbit] = useState(true);

  const [settings, setSettings] = useState<GlobeSettings>({
    showStateBorders: true,
    autoRotate: !(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches),
    showGrid: false,
    nightMode: false,
    realtimeSun: false,
    showISS: true,
  });
  const [sunNowMs, setSunNowMs] = useState<number>(() => Date.now());
  const [graphicsQuality, setGraphicsQuality] = useState<GraphicsQuality>(() => loadGraphicsQuality());
  const [controlsCollapsed, setControlsCollapsed] = useState<boolean>(() => loadControlsCollapsed());

  useEffect(() => {
    try {
      localStorage.setItem(CONTROLS_COLLAPSED_KEY, controlsCollapsed ? '1' : '0');
    } catch {
      // ignore
    }
  }, [controlsCollapsed]);

  const toggleControlsCollapsed = useCallback(() => setControlsCollapsed((c) => !c), []);

  useEffect(() => {
    graphicsQualityRef.current = graphicsQuality;
    engineRef.current?.setGraphicsQuality(graphicsQuality);
    try {
      localStorage.setItem(GFX_STORAGE_KEY, graphicsQuality);
    } catch {
      // ignore
    }
  }, [graphicsQuality]);

  useEffect(() => {
    if (!settings.realtimeSun) return;
    setSunNowMs(Date.now());
    const id = window.setInterval(() => setSunNowMs(Date.now()), 15000);
    return () => clearInterval(id);
  }, [settings.realtimeSun]);

  const solarSubpoint = useMemo(
    () => (settings.realtimeSun ? getRealtimeSolarSubpoint(new Date(sunNowMs)) : null),
    [settings.realtimeSun, sunNowMs]
  );

  const [unlockedIds, setUnlockedIds] = useState<Set<string>>(() => loadUnlockedIds());
  const unlockedRef = useRef<Set<string>>(unlockedIds);
  unlockedRef.current = unlockedIds;
  const extraXp = useExtraXp();
  const quizState = useQuizState();
  const xpBreakdown = useMemo(() => computeXp(unlockedIds, extraXp.total), [unlockedIds, extraXp.total]);
  const totalXp = xpBreakdown.total;
  const [badgeToast, setBadgeToast] = useState<{
    badgeName: string;
    monumentName: string;
    xp: number;
    questTitle?: string;
  } | null>(null);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(INITIAL_COMMUNITY_POSTS);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [currentUserRank, setCurrentUserRank] = useState<number | null>(null);
  const [user, setUser] = useState<ExplorerUser | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authNotice, setAuthNotice] = useState<{ kind: 'error' | 'success'; message: string } | null>(null);
  const [syncing, setSyncing] = useState(false);
  const hydratedServerRef = useRef(false);

  const applyServerSession = useCallback((session: AuthSessionResponse) => {
    if (!session.user) {
      setUser(null);
      return;
    }
    setUser(session.user);
    setCurrentUserRank(session.user.rank);
    if (session.progress) {
      const mergedUnlocked = new Set<string>([
        ...Array.from(unlockedRef.current),
        ...session.progress.unlockedIds,
      ]);
      unlockedRef.current = mergedUnlocked;
      setUnlockedIds(mergedUnlocked);
      hydrateXpEvents(session.progress.xpEvents);
      hydrateQuizState(session.progress.quizState);
    }
  }, []);

  const refreshCommunityAndLeaderboard = useCallback(async () => {
    try {
      const [postsRes, lbRes] = await Promise.all([fetchCommunityPosts(), fetchLeaderboard()]);
      setCommunityPosts(postsRes.posts);
      setLeaderboard(lbRes.entries);
      setCurrentUserRank(lbRes.currentUserRank);
    } catch {
      // Fallback gracefully to local initial posts if offline
    }
  }, []);

  const pushProgressToServer = useCallback(async () => {
    setSyncing(true);
    try {
      const currentUnlocked = unlockedRef.current;
      const xpSummary = computeXp(currentUnlocked, extraXp.total);
      const res = await syncProgress({
        unlockedIds: Array.from(currentUnlocked),
        xpEvents: getXpEvents(),
        quizState: getQuizState(),
        questXp: xpSummary.quests,
      });
      if (res.user) {
        setUser(res.user);
        setCurrentUserRank(res.user.rank);
      }
      if (res.progress) {
        hydrateXpEvents(res.progress.xpEvents);
        hydrateQuizState(res.progress.quizState);
      }
    } catch {
      // Keep local progress safe if offline
    } finally {
      setSyncing(false);
    }
  }, [extraXp.total]);

  const handleAuthSuccess = useCallback(
    async (session: AuthSessionResponse) => {
      applyServerSession(session);
      hydratedServerRef.current = true;
      await pushProgressToServer();
      await refreshCommunityAndLeaderboard();
    },
    [applyServerSession, pushProgressToServer, refreshCommunityAndLeaderboard]
  );

  const handleLogout = useCallback(async () => {
    try {
      await logoutAccount();
    } catch {
      // ignore
    }
    hydratedServerRef.current = false;
    setUser(null);
    setCurrentUserRank(null);
    await refreshCommunityAndLeaderboard();
  }, [refreshCommunityAndLeaderboard]);

  // Initial load: check existing session, handle Google OAuth redirect params, live posts, and leaderboard
  useEffect(() => {
    let cancelled = false;

    const params = new URLSearchParams(window.location.search);
    const authStatus = params.get('auth');
    const authError = params.get('auth_error');
    if (authStatus || authError) {
      params.delete('auth');
      params.delete('auth_error');
      const nextSearch = params.toString();
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }

    if (authError) {
      const errorMessages: Record<string, string> = {
        google_cancelled: 'Google sign-in was cancelled. You can try again anytime.',
        google_not_configured:
          'Google Sign-In is not configured on this server yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to server/.env.',
        google_expired: 'Google sign-in session expired. Please click "Continue with Google" again.',
        google_unverified: 'Your Google account email must be verified to sign in.',
        google_already_linked: 'That Google account is already linked to another Explorer Passport.',
        google_failed: 'Google sign-in could not be completed. Please try again.',
      };
      setAuthNotice({
        kind: 'error',
        message: errorMessages[authError] ?? 'Google sign-in could not be completed. Please try again.',
      });
      setAuthModalOpen(true);
    }

    (async () => {
      try {
        const session = await fetchMe();
        if (cancelled) return;
        if (session.user) {
          applyServerSession(session);
          hydratedServerRef.current = true;
          // Push any offline progress accumulated before reload
          const currentUnlocked = unlockedRef.current;
          const xpSummary = computeXp(currentUnlocked, extraXp.total);
          const synced = await syncProgress({
            unlockedIds: Array.from(currentUnlocked),
            xpEvents: getXpEvents(),
            quizState: getQuizState(),
            questXp: xpSummary.quests,
          });
          const activeUser = !cancelled && synced.user ? synced.user : session.user;
          if (!cancelled && synced.user) {
            setUser(synced.user);
            setCurrentUserRank(synced.user.rank);
          }
          if (!cancelled && (authStatus === 'google_success' || authStatus === 'google_linked')) {
            playSfx('badge');
            if (authStatus === 'google_linked') {
              setAuthNotice({
                kind: 'success',
                message: 'Google account linked to your Explorer Passport!',
              });
              setAuthModalOpen(true);
            } else {
              setBadgeToast({
                badgeName: 'Signed in with Google',
                monumentName: `Welcome, ${activeUser.displayName} (@${activeUser.username}) — progress synced`,
                xp: activeUser.totalXp,
              });
              window.setTimeout(() => setBadgeToast(null), 4200);
            }
          }
        }
      } catch {
        // Offline / API not reachable yet — guest mode continues smoothly
      }
      if (!cancelled) {
        await refreshCommunityAndLeaderboard();
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-sync progress to Postgres whenever badges, XP, or quiz stats change while logged in
  useEffect(() => {
    if (!user || !hydratedServerRef.current) return;
    const timer = window.setTimeout(() => {
      pushProgressToServer();
    }, 700);
    return () => window.clearTimeout(timer);
  }, [user?.id, unlockedIds, extraXp.total, quizState, pushProgressToServer]);

  // Refresh live feed & leaderboard whenever opening the Community tab
  useEffect(() => {
    if (activeTab === 'community') {
      refreshCommunityAndLeaderboard();
    }
  }, [activeTab, refreshCommunityAndLeaderboard]);

  // Persist unlocked badges
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(unlockedIds)));
    } catch {
      // ignore
    }
  }, [unlockedIds]);

  const handleSelectCountry = useCallback((countryId: string) => {
    setActiveTab('explore');
    setSelectedCountryId(countryId);
    setSelectedMonumentId(null);
    setHoveredCountry(null);
    setIssPanelOpen(false);
    setIssFollowing(false);
    setSettings((prev) => ({ ...prev, autoRotate: false }));
    engineRef.current?.selectCountry(countryId);
  }, []);

  const handleSelectMonument = useCallback((monumentId: string) => {
    const m = MONUMENTS_BY_ID[monumentId];
    if (!m) return;
    setActiveTab('explore');
    setSelectedCountryId(m.countryId);
    setSelectedMonumentId(monumentId);
    setHoveredCountry(null);
    setIssPanelOpen(false);
    setIssFollowing(false);
    setSettings((prev) => ({ ...prev, autoRotate: false }));
    engineRef.current?.focusMonument(monumentId);
  }, []);

  const handleFocusISS = useCallback(() => {
    setActiveTab('explore');
    setSelectedMonumentId(null);
    setHoveredCountry(null);
    setIssPanelOpen(true);
    setIssFollowing(true);
    setSettings((prev) => ({ ...prev, showISS: true, autoRotate: false }));
    engineRef.current?.focusISS(true);
  }, []);

  const handleResetToWorld = useCallback(() => {
    setActiveTab('explore');
    setSelectedCountryId(null);
    setSelectedMonumentId(null);
    setProjectedPins([]);
    setIssFollowing(false);
    setSettings((prev) => ({ ...prev, autoRotate: true }));
    engineRef.current?.selectCountry(null);
  }, []);

  /* ---------------- Geo-Quiz ---------------- */
  const [quizGame, setQuizGame] = useState<{ game: QuizGameId; difficulty: QuizDifficulty; key: number } | null>(null);
  const quizActiveRef = useRef(false);
  quizActiveRef.current = Boolean(quizGame);
  const quizClickRef = useRef<((countryId: string) => void) | null>(null);

  const registerQuizGlobeClick = useCallback((handler: ((countryId: string) => void) | null) => {
    quizClickRef.current = handler;
  }, []);

  const handleQuizReveal = useCallback((country: CountryMeta) => {
    engineRef.current?.focusLatLon(country.focusLat, country.focusLon, country.focusDistance ?? 11);
  }, []);

  const handleQuizResetView = useCallback(() => {
    engineRef.current?.flyToWorldView();
  }, []);

  const handleStartQuiz = useCallback(
    (game: QuizGameId, difficulty: QuizDifficulty) => {
      handleResetToWorld();
      setSettings((prev) => ({ ...prev, autoRotate: game === 'silhouette' }));
      setQuizGame({ game, difficulty, key: Date.now() });
      setActiveTab('explore');
    },
    [handleResetToWorld]
  );

  const handleExitQuiz = useCallback(() => {
    quizClickRef.current = null;
    setQuizGame(null);
    handleResetToWorld();
  }, [handleResetToWorld]);

  const handleQuizToHub = useCallback(() => {
    quizClickRef.current = null;
    setQuizGame(null);
    handleResetToWorld();
    setActiveTab('quiz');
  }, [handleResetToWorld]);

  const handleChangeTab = useCallback((tab: NavTab) => {
    if (quizActiveRef.current) {
      quizClickRef.current = null;
      setQuizGame(null);
      engineRef.current?.flyToWorldView();
      setSettings((prev) => ({ ...prev, autoRotate: true }));
    }
    setActiveTab(tab);
  }, []);

  // Mount Three.js VoxelGlobeEngine once
  useEffect(() => {
    if (!globeHostRef.current) return;
    const engine = new VoxelGlobeEngine(globeHostRef.current, {
      onHoverCountry: (info) => setHoveredCountry(info),
      onSelectCountry: (cId) => {
        if (quizActiveRef.current) quizClickRef.current?.(cId);
        else handleSelectCountry(cId);
      },
      onSelectMonument: (mId) => {
        if (!quizActiveRef.current) handleSelectMonument(mId);
      },
      onPinsUpdate: (pins) => setProjectedPins(pins),
      onISSUpdate: (telemetry) => setIssTelemetry(telemetry),
      onSelectISS: () => {
        if (!quizActiveRef.current) handleFocusISS();
      },
      onISSFollowChange: (following) => setIssFollowing(following),
      onTelemetry: publishTelemetry,
    });
    engineRef.current = engine;
    engine.setGraphicsQuality(graphicsQualityRef.current);

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, [handleSelectCountry, handleSelectMonument, handleFocusISS]);

  // Sync settings to Three.js engine
  useEffect(() => {
    engineRef.current?.updateSettings(settings);
  }, [settings]);

  // Escape key closes modals or zooms back cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (authModalOpen) {
        setAuthModalOpen(false);
      } else if (quizGame) {
        handleExitQuiz();
      } else if (inspect3DMonument) {
        setInspect3DMonument(null);
      } else if (activeTab !== 'explore') {
        setActiveTab('explore');
      } else if (selectedMonumentId) {
        setSelectedMonumentId(null);
      } else if (issPanelOpen) {
        setIssPanelOpen(false);
        setIssFollowing(false);
        engineRef.current?.setISSFollow(false);
      } else if (selectedCountryId) {
        handleResetToWorld();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authModalOpen, quizGame, handleExitQuiz, inspect3DMonument, activeTab, selectedMonumentId, issPanelOpen, selectedCountryId, handleResetToWorld]);

  const handleToggleSetting = useCallback(
    (key: keyof GlobeSettings) => {
      setSettings((prev) => {
        const nextVal = !prev[key];
        if (key === 'showISS' && !nextVal) {
          setIssPanelOpen(false);
          setIssFollowing(false);
        }
        if (key === 'realtimeSun' && nextVal) {
          if (!selectedCountryId) {
            setTimeout(() => engineRef.current?.focusRealtimeSun(), 40);
            return { ...prev, realtimeSun: true, nightMode: false, autoRotate: false };
          }
          return { ...prev, realtimeSun: true, nightMode: false };
        }
        if (key === 'nightMode' && nextVal) {
          return { ...prev, nightMode: true, realtimeSun: false };
        }
        return { ...prev, [key]: nextVal };
      });
    },
    [selectedCountryId]
  );

  const handleCollectBadge = useCallback((monument: MonumentData) => {
    const prev = unlockedRef.current;
    if (prev.has(monument.id)) return;
    playSfx('badge');
    const next = new Set(prev);
    next.add(monument.id);
    unlockedRef.current = next;
    setUnlockedIds(next);

    // Quests completed by this very badge award their bonus XP right away
    const newlyDone = QUESTS.filter(
      (q) =>
        q.targetMonumentIds.includes(monument.id) &&
        q.targetMonumentIds.every((id) => next.has(id))
    );
    const questXp = newlyDone.reduce((n, q) => n + q.xp, 0);
    setBadgeToast({
      badgeName: monument.badgeName,
      monumentName: monument.name,
      xp: XP_PER_BADGE + questXp,
      questTitle: newlyDone.length > 0 ? newlyDone.map((q) => q.title).join(' + ') : undefined,
    });
    setTimeout(() => {
      setBadgeToast((curr) => (curr && curr.monumentName === monument.name ? null : curr));
    }, newlyDone.length > 0 ? 5200 : 3400);
  }, []);

  const handleSurpriseMe = useCallback(() => {
    if (quizActiveRef.current) handleExitQuiz();
    const pool = MONUMENTS.filter((m) => !unlockedIds.has(m.id));
    const list = pool.length > 0 ? pool : MONUMENTS;
    if (list.length === 0) return;
    playSfx('whoosh');
    handleSelectMonument(list[Math.floor(Math.random() * list.length)].id);
  }, [unlockedIds, handleSelectMonument, handleExitQuiz]);

  const handleSearchResult = useCallback(
    (item: SearchResultItem) => {
      if (quizActiveRef.current) handleExitQuiz();
      if (item.type === 'monument' && item.monumentId) {
        handleSelectMonument(item.monumentId);
      } else if (item.type === 'state' && item.lat !== undefined && item.lon !== undefined) {
        handleSelectCountry(item.countryId);
        setTimeout(() => {
          engineRef.current?.focusLatLon(item.lat!, item.lon!, 9.2);
        }, 60);
      } else {
        handleSelectCountry(item.countryId);
      }
    },
    [handleSelectCountry, handleSelectMonument, handleExitQuiz]
  );

  const selectedCountry: CountryMeta | null = useMemo(() => {
    if (!selectedCountryId) return null;
    return worldGeo.countries.get(selectedCountryId)?.meta ?? null;
  }, [selectedCountryId, worldGeo]);

  const countryMonuments = useMemo(() => {
    if (!selectedCountryId) return [];
    return getMonumentsForCountry(selectedCountryId);
  }, [selectedCountryId]);

  const selectedMonument: MonumentData | null = useMemo(() => {
    if (!selectedMonumentId) return null;
    return MONUMENTS_BY_ID[selectedMonumentId] ?? null;
  }, [selectedMonumentId]);

  const carouselCountries: CountryMeta[] = useMemo(() => {
    const ids = selectedCountry ? selectedCountry.neighbors : FEATURED_COUNTRY_IDS;
    const list: CountryMeta[] = [];
    for (const id of ids) {
      const rec = worldGeo.countries.get(id);
      if (rec) list.push(rec.meta);
    }
    return list;
  }, [selectedCountry, worldGeo]);

  const handleToggleLike = async (postId: string) => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    // Optimistic update
    setCommunityPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
    try {
      const updated = await toggleCommunityPostLike(postId);
      setCommunityPosts((prev) =>
        prev.map((p) =>
          p.id === postId ? { ...p, liked: updated.liked, likes: updated.likes } : p
        )
      );
    } catch {
      refreshCommunityAndLeaderboard();
    }
  };

  const handleAddCommunityPost = async (monumentId: string, note: string): Promise<boolean> => {
    const m = MONUMENTS_BY_ID[monumentId];
    if (!m) return false;
    if (!user) {
      setAuthModalOpen(true);
      return false;
    }
    try {
      const res = await createCommunityPost({
        monumentId: m.id,
        monumentName: m.name,
        countryFlag: m.countryFlag,
        countryName: m.countryName,
        badgeEarned: m.badgeName,
        note,
      });
      setCommunityPosts((prev) => [res.post, ...prev]);
      if (res.xpGranted > 0) {
        awardXp('forum_post', res.post.id, res.xpGranted);
      }
      refreshCommunityAndLeaderboard();
      return true;
    } catch {
      return false;
    }
  };

  const handleDeleteCommunityPost = async (postId: string) => {
    try {
      await deleteCommunityPost(postId);
      setCommunityPosts((prev) => prev.filter((p) => p.id !== postId));
    } catch {
      refreshCommunityAndLeaderboard();
    }
  };

  return (
    <div
      className="app-root"
      style={{
        height: '100dvh',
        width: '100vw',
        overflow: 'hidden',
      }}
    >
      {/* 3D Voxel Globe Canvas */}
      <div
        ref={globeHostRef}
        className="globe-canvas-host touch-none select-none"
        style={{
          touchAction: 'none',
          userSelect: 'none',
          WebkitUserSelect: 'none',
        }}
      />
      <div className="space-vignette" />

      {/* 3D-Projected Floating Monument Pins */}
      {activeTab === 'explore' && !quizGame && !inspect3DMonument && (
        <MonumentPinsOverlay
          pins={projectedPins}
          selectedMonumentId={selectedMonumentId}
          unlockedIds={unlockedIds}
          hasLeftSidebar={Boolean(selectedCountry)}
          hasRightSidebar={Boolean(selectedMonument)}
          onSelectMonument={handleSelectMonument}
        />
      )}

      {/* Live International Space Station Badge & Telemetry HUD */}
      {activeTab === 'explore' && !quizGame && !inspect3DMonument && settings.showISS && (
        <ISSTrackerOverlay
          telemetry={issTelemetry}
          panelOpen={issPanelOpen}
          isFollowing={issFollowing}
          showOrbit={issShowOrbit}
          hasLeftSidebar={Boolean(selectedCountry)}
          hasRightSidebar={Boolean(selectedMonument)}
          isMobile={isMobile}
          onClickBadge={handleFocusISS}
          onToggleFollow={() => {
            if (issFollowing) {
              setIssFollowing(false);
              engineRef.current?.setISSFollow(false);
            } else {
              handleFocusISS();
            }
          }}
          onToggleOrbit={() => {
            setIssShowOrbit((prev) => {
              const next = !prev;
              engineRef.current?.setShowISSOrbit(next);
              return next;
            });
          }}
          onExploreCountry={(countryId) => {
            setIssPanelOpen(false);
            handleSelectCountry(countryId);
          }}
          onClosePanel={() => {
            setIssPanelOpen(false);
            setIssFollowing(false);
            engineRef.current?.setISSFollow(false);
          }}
        />
      )}

      {/* Hover Country Tooltip */}
      {activeTab === 'explore' && !quizGame && !inspect3DMonument && (
        <HoverTooltip hovered={hoveredCountry} />
      )}

      {/* Live Lat / Lon + camera altitude readout */}
      {activeTab === 'explore' && !inspect3DMonument && <TelemetryReadout />}

      {/* Subtle App Version Badge (bottom-right) */}
      {activeTab === 'explore' && !inspect3DMonument && <VersionBadge />}

      {/* Top Glass Navigation Bar */}
      <TopNavBar
        activeTab={quizGame ? 'quiz' : activeTab}
        onChangeTab={handleChangeTab}
        countries={worldGeo.countryList}
        unlockedCount={unlockedIds.size}
        totalMonuments={MONUMENTS.length}
        unlockedIds={unlockedIds}
        onSurpriseMe={handleSurpriseMe}
        onBrandClick={() => {
          if (quizActiveRef.current) {
            quizClickRef.current = null;
            setQuizGame(null);
          }
          handleResetToWorld();
        }}
        onSelectSearchResult={handleSearchResult}
        user={user}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      {/* Global Controls: ALWAYS visible (World View + Country View), independent from Country Info */}
      {activeTab === 'explore' && !isMobile && (
        <GlobeControlsPanel
          settings={settings}
          onToggleSetting={handleToggleSetting}
          graphicsQuality={graphicsQuality}
          onChangeGraphicsQuality={setGraphicsQuality}
          collapsed={controlsCollapsed}
          onToggleCollapsed={toggleControlsCollapsed}
          onLocateISS={handleFocusISS}
        />
      )}
      {activeTab === 'explore' && isMobile && (
        <div
          className="world-quick-controls glass-panel"
          style={
            isMobile
              ? {
                  top: '68px',
                  left: '10px',
                  padding: '5px',
                  gap: '5px',
                }
              : undefined
          }
        >
          <button
            className={`quick-icon-btn ${settings.autoRotate ? 'active' : ''}`}
            style={isMobile ? { width: '32px', height: '32px' } : undefined}
            onClick={() => handleToggleSetting('autoRotate')}
            title="Toggle Auto-Rotate"
          >
            <RotateCw size={isMobile ? 14 : 16} />
          </button>
          <button
            className={`quick-icon-btn ${settings.showGrid ? 'active' : ''}`}
            style={isMobile ? { width: '32px', height: '32px' } : undefined}
            onClick={() => handleToggleSetting('showGrid')}
            title="Toggle Coordinate Grid View"
          >
            <Grid size={isMobile ? 14 : 16} />
          </button>
          <button
            className={`quick-icon-btn ${settings.nightMode ? 'active' : ''}`}
            style={isMobile ? { width: '32px', height: '32px' } : undefined}
            onClick={() => handleToggleSetting('nightMode')}
            title="Toggle Day / Night Lighting"
          >
            <Moon size={isMobile ? 14 : 16} />
          </button>
          <button
            className={`quick-icon-btn ${settings.realtimeSun ? 'sun-active' : ''}`}
            style={isMobile ? { width: '32px', height: '32px' } : undefined}
            onClick={() => handleToggleSetting('realtimeSun')}
            title="Toggle Real-Time Astronomical Sun & Terminator Lighting"
          >
            <Sun size={isMobile ? 14 : 16} />
          </button>
          <button
            className={`quick-icon-btn ${issPanelOpen || issFollowing ? 'active' : ''}`}
            style={isMobile ? { width: '32px', height: '32px' } : undefined}
            onClick={handleFocusISS}
            title="Locate & Track Live ISS Space Station"
          >
            <Satellite size={isMobile ? 14 : 16} />
          </button>
          <button
            className={`quick-icon-btn gfx-quick-btn gfx-${graphicsQuality}`}
            style={isMobile ? { width: '32px', height: '32px' } : undefined}
            onClick={() =>
              setGraphicsQuality(
                (prev) => GFX_ORDER[(GFX_ORDER.indexOf(prev) + 1) % GFX_ORDER.length]
              )
            }
            title={`Graphics: ${graphicsQuality} (click to cycle Low / Balanced / Ultra)`}
            aria-label={`Graphics quality: ${graphicsQuality}. Click to change.`}
          >
            <Gauge size={isMobile ? 14 : 16} />
            <span className="gfx-quick-tag">{graphicsQuality[0].toUpperCase()}</span>
          </button>
        </div>
      )}

      {/* World-View Quick Hints */}
      {!selectedCountry && !selectedMonument && !quizGame && activeTab === 'explore' && (
        <>
          {!issPanelOpen && !settings.realtimeSun && (
            <div
              className={`world-hint-pill glass-panel ${isMobile ? '' : 'with-left-panel'}`}
              style={
                isMobile
                  ? {
                      top: '68px',
                      padding: '5px 10px',
                      fontSize: '10.5px',
                      gap: '6px',
                      whiteSpace: 'nowrap',
                      maxWidth: 'calc(100vw - 20px)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }
                  : { whiteSpace: 'nowrap' }
              }
            >
              <Sparkles size={isMobile ? 12 : 13} color="#38bdf8" style={{ flexShrink: 0 }} />
              <span>
                {isSmallPhone
                  ? 'Tap any country to explore'
                  : 'Hover any country to inspect • Click to zoom in & spawn 3D voxel monuments'}
              </span>
            </div>
          )}

          {settings.realtimeSun && solarSubpoint && !isMobile && (
            <button
              type="button"
              className="sun-status-pill glass-panel"
              onClick={() => {
                setSettings((prev) => ({ ...prev, autoRotate: false }));
                engineRef.current?.focusRealtimeSun();
              }}
              title="Click to frame the live day/night terminator and 3D Sun"
            >
              <span className="sun-status-dot" />
              <Sun size={13} color="#fbbf24" style={{ flexShrink: 0 }} />
              <span style={{ fontWeight: 700, color: '#fef3c7' }}>LIVE SUN</span>
              <span className="sun-status-coords">
                {Math.abs(solarSubpoint.lat).toFixed(1)}° {solarSubpoint.lat >= 0 ? 'N' : 'S'},{' '}
                {Math.abs(solarSubpoint.lon).toFixed(1)}° {solarSubpoint.lon >= 0 ? 'E' : 'W'}
              </span>
              <span className="sun-status-utc">
                {new Date(sunNowMs).toISOString().slice(11, 16)} UTC
              </span>
            </button>
          )}
        </>
      )}

      {/* Left Sidebar (Country Overview, Toggles, Local Monuments) */}
      <LeftCountrySidebar
        country={selectedCountry}
        monuments={countryMonuments}
        selectedMonumentId={selectedMonumentId}
        unlockedIds={unlockedIds}
        hideOnMobile={Boolean(selectedMonument)}
        onSelectMonument={handleSelectMonument}
        onClose={handleResetToWorld}
      />

      {/* Right Sidebar (Monument Rotating 3D Preview, History, 3D Mode, Badge, Audio Guide) */}
      <RightMonumentSidebar
        monument={selectedMonument}
        isUnlocked={selectedMonument ? unlockedIds.has(selectedMonument.id) : false}
        onCollectBadge={handleCollectBadge}
        onOpen3DMode={(m) => setInspect3DMonument(m)}
        onClose={() => {
          setSelectedMonumentId(null);
          if (selectedCountryId) engineRef.current?.selectCountry(selectedCountryId);
        }}
      />

      {/* Floating Bottom Dock (hidden during quizzes: its country chips would give answers away) */}
      {!quizGame && (
      <BottomDock
        selectedCountry={selectedCountry}
        selectedMonument={selectedMonument}
        carouselCountries={carouselCountries}
        onResetToWorld={handleResetToWorld}
        onSelectCountry={handleSelectCountry}
        onClearMonument={() => {
          setSelectedMonumentId(null);
          if (selectedCountryId) engineRef.current?.selectCountry(selectedCountryId);
        }}
        onZoomIn={() => engineRef.current?.zoomBy(0.82)}
        onZoomOut={() => engineRef.current?.zoomBy(1.22)}
        onResetNorth={() => engineRef.current?.resetNorth()}
      />
      )}

      {/* Badge Unlocked Toast */}
      {badgeToast && (
        <div
          className="badge-toast glass-panel-strong"
          style={
            isMobile
              ? {
                  top: '68px',
                  maxWidth: 'calc(100vw - 20px)',
                  padding: '10px 12px',
                  gap: '10px',
                }
              : undefined
          }
        >
          <Award size={20} color="#fbbf24" style={{ flexShrink: 0 }} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#fde68a' }}>
              Badge Collected: {badgeToast.badgeName}!
            </div>
            <div style={{ fontSize: '11px', color: '#e2e8f0' }}>
              {badgeToast.monumentName} added to your World Explorer vault (+{badgeToast.xp.toLocaleString()} XP)
              {badgeToast.questTitle ? ` • Quest complete: ${badgeToast.questTitle}` : ''}
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen 3D Monument Explore Modal */}
      <Monument3DModal
        monument={inspect3DMonument}
        isUnlocked={inspect3DMonument ? unlockedIds.has(inspect3DMonument.id) : false}
        onCollectBadge={handleCollectBadge}
        onClose={() => setInspect3DMonument(null)}
      />

      {/* Top Navigation Overlays */}
      {activeTab === 'index' && (
        <MonumentsIndexModal
          unlockedIds={unlockedIds}
          onSelectMonument={handleSelectMonument}
          onClose={() => setActiveTab('explore')}
        />
      )}

      {activeTab === 'quests' && (
        <QuestsBadgesModal
          unlockedIds={unlockedIds}
          onFlyToMonument={handleSelectMonument}
          onClose={() => setActiveTab('explore')}
        />
      )}

      {activeTab === 'quiz' && !quizGame && (
        <QuizHubModal onStart={handleStartQuiz} onClose={() => setActiveTab('explore')} />
      )}

      {quizGame && (
        <QuizSession
          key={quizGame.key}
          game={quizGame.game}
          difficulty={quizGame.difficulty}
          countries={worldGeo.countryList}
          registerGlobeClick={registerQuizGlobeClick}
          onRevealCountry={handleQuizReveal}
          onResetView={handleQuizResetView}
          onExit={handleExitQuiz}
          onHub={handleQuizToHub}
          onPlayAgain={() => setQuizGame((q) => (q ? { ...q, key: Date.now() } : q))}
        />
      )}

      {activeTab === 'community' && (
        <CommunityModal
          posts={communityPosts}
          leaderboard={leaderboard}
          currentUserRank={currentUserRank}
          user={user}
          unlockedCount={unlockedIds.size}
          totalXp={totalXp}
          onToggleLike={handleToggleLike}
          onAddPost={handleAddCommunityPost}
          onDeletePost={handleDeleteCommunityPost}
          onOpenAuth={() => setAuthModalOpen(true)}
          onFlyToMonument={handleSelectMonument}
          onClose={() => setActiveTab('explore')}
        />
      )}

      {authModalOpen && (
        <AuthModal
          user={user}
          unlockedCount={unlockedIds.size}
          totalXp={totalXp}
          syncing={syncing}
          initialNotice={authNotice}
          onAuthSuccess={handleAuthSuccess}
          onLogout={handleLogout}
          onClose={() => {
            setAuthModalOpen(false);
            setAuthNotice(null);
          }}
        />
      )}
    </div>
  );
};

export default App;
