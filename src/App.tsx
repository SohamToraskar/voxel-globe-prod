import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Award, Gauge, Grid, MessageSquare, Moon, RotateCw, Satellite, ShieldAlert, Sparkles, Sun, Zap } from 'lucide-react';
import { VoxelGlobeEngine } from './engine/VoxelGlobeEngine';
import { ensureMonumentModels } from './engine/voxelModels';
import { playSfx } from './engine/sfx';
import type { QuizDifficulty, QuizGameId } from './engine/quizStore';
import { getQuizState, hydrateQuizState, useQuizState } from './engine/quizStore';
import { QuizHubModal } from './components/QuizHubModal';
import { QuizSession } from './components/QuizSession';
import { getXpEvents, hydrateXpEvents, useExtraXp } from './engine/xpLedger';
import { DAILY_BADGE_LIMIT, XP_PER_BADGE, computeXp } from './data/progression';
import {
  fetchCommunityPosts,
  fetchLeaderboard,
  fetchMe,
  logoutAccount,
  syncProgress,
  undoMonumentBadge,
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
  ForumSortMode,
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
import { RightCommunitySidebar } from './components/RightCommunitySidebar';
import {
  buildCommunityPath,
  buildProfilePath,
  getGeoCommunityById,
  parseAppRoute,
} from './data/communitySlugs';
import { BottomDock } from './components/BottomDock';
import { HoverTooltip } from './components/HoverTooltip';
import { MonumentPinsOverlay } from './components/MonumentPinsOverlay';
import { ISSTrackerOverlay } from './components/ISSTrackerOverlay';
import { Monument3DModal } from './components/Monument3DModal';
import { MonumentsIndexModal } from './components/MonumentsIndexModal';
import { QuestsBadgesModal } from './components/QuestsBadgesModal';
import { CommunityModal } from './components/CommunityModal';
import { ExplorerProfileModal } from './components/ExplorerProfileModal';
import { OnboardingModal } from './components/OnboardingModal';
import { SharePostModal, type ShareTarget } from './components/SharePostModal';
import { ReportModal, type ReportTarget } from './components/ReportModal';
import { FeedbackModal } from './components/FeedbackModal';
import { FirstVisitWelcomeHint, GuestSaveProgressNudge } from './components/GuestOnboardingHints';
import { detectWebGLSupport } from './components/AppErrorBoundary';
import { AuthModal } from './components/AuthModal';
import { useMediaQuery } from './hooks/useMediaQuery';

const LazyAdminDashboard = React.lazy(() => import('./components/AdminDashboard'));

const STORAGE_KEY = 'voxel_globe_unlocked_monuments_v1';
const DAILY_BADGES_STORAGE_KEY = 'voxel_globe_daily_badges_v1';
const GFX_STORAGE_KEY = 'voxel_globe_graphics_quality_v1';
const WELCOME_HINT_SEEN_KEY = 'voxel_globe_welcome_hint_seen_v1';
const SIGNUP_NUDGE_SEEN_KEY = 'voxel_globe_signup_nudge_count_v1';

function getTodayUtcDay(): string {
  return new Date().toISOString().slice(0, 10);
}

function formatTimeUntilUtcMidnight(): string {
  const now = new Date();
  const nextMidnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
  const diffMin = Math.max(1, Math.ceil((nextMidnight - now.getTime()) / 60_000));
  const hrs = Math.floor(diffMin / 60);
  const mins = diffMin % 60;
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
}

function loadDailyBadgeCount(): { day: string; used: number; todayIds: string[] } {
  const today = getTodayUtcDay();
  try {
    const raw = localStorage.getItem(DAILY_BADGES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { day?: unknown; used?: unknown; todayIds?: unknown };
      if (parsed.day === today && typeof parsed.used === 'number' && Number.isFinite(parsed.used)) {
        const todayIds = Array.isArray(parsed.todayIds)
          ? parsed.todayIds.filter((x): x is string => typeof x === 'string')
          : [];
        return {
          day: today,
          used: Math.max(0, Math.min(DAILY_BADGE_LIMIT, Math.floor(parsed.used))),
          todayIds,
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return { day: today, used: 0, todayIds: [] };
}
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
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1100px)');
  const isSmallPhone = useMediaQuery('(max-width: 639px)');

  const worldGeo = useMemo(() => getWorldGeographyData(), []);

  const [activeTab, setActiveTab] = useState<NavTab>('explore');
  const [globeReady, setGlobeReady] = useState(false);
  const [bootOverlayMounted, setBootOverlayMounted] = useState(true);
  const [communityCountryId, setCommunityCountryId] = useState<string | null>(null);
  const [communityLaunchOpts, setCommunityLaunchOpts] = useState<{
    postId?: string;
    sortMode?: ForumSortMode;
  } | null>(null);
  const [rightCommunityDismissed, setRightCommunityDismissed] = useState(false);
  const [profileUsername, setProfileUsername] = useState<string | null>(null);
  const [shareTarget, setShareTarget] = useState<ShareTarget | null>(null);
  const [reportTarget, setReportTarget] = useState<ReportTarget | null>(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [webglRetryKey, setWebglRetryKey] = useState(0);
  const [welcomeHintVisible, setWelcomeHintVisible] = useState<boolean>(() => {
    try {
      return localStorage.getItem(WELCOME_HINT_SEEN_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [guestNudgeOpen, setGuestNudgeOpen] = useState(false);
  const [moderationNotice, setModerationNotice] = useState<string | null>(null);
  const [dashboardRequested, setDashboardRequested] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? parseAppRoute(window.location.pathname, window.location.search).kind === 'dashboard'
      : false
  );
  const [authResolved, setAuthResolved] = useState(false);
  const activeCommunityRouteRef = useRef<{ countryId: string; postId: string | null } | null>(null);
  const skipNextHistoryPushRef = useRef(false);
  const profileUsernameRef = useRef<string | null>(null);
  profileUsernameRef.current = profileUsername;

  const navigateUrl = useCallback((nextPath: string, mode: 'push' | 'replace' = 'push') => {
    if (typeof window === 'undefined') return;
    const current = `${window.location.pathname}${window.location.search}`;
    if (current === nextPath) return;
    if (skipNextHistoryPushRef.current) {
      skipNextHistoryPushRef.current = false;
      window.history.replaceState({}, '', nextPath);
      return;
    }
    if (mode === 'replace') {
      window.history.replaceState({}, '', nextPath);
    } else {
      window.history.pushState({}, '', nextPath);
    }
  }, []);

  const handleCommunityRouteChange = useCallback(
    (countryId: string, postId: string | null) => {
      activeCommunityRouteRef.current = { countryId, postId };
      if (!profileUsernameRef.current) {
        const geo = getGeoCommunityById(countryId);
        navigateUrl(buildCommunityPath(countryId, postId));
        document.title = `${geo.displayTag} — Voxel Globe`;
      }
    },
    [navigateUrl]
  );
  const [xpToast, setXpToast] = useState<{ amount: number; label: string } | null>(null);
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
  const [dailyBadges, setDailyBadges] = useState<{ day: string; used: number; todayIds: string[] }>(() =>
    loadDailyBadgeCount()
  );
  const dailyBadgesRef = useRef(dailyBadges);
  dailyBadgesRef.current = dailyBadges;
  const dailyBadgesRemaining = useMemo(() => {
    const today = getTodayUtcDay();
    const used = dailyBadges.day === today ? dailyBadges.used : 0;
    return Math.max(0, DAILY_BADGE_LIMIT - used);
  }, [dailyBadges]);
  const [badgeLimitToast, setBadgeLimitToast] = useState<string | null>(null);
  const extraXp = useExtraXp();
  const quizState = useQuizState();
  const xpBreakdown = useMemo(() => computeXp(unlockedIds, extraXp.total), [unlockedIds, extraXp.total]);
  const totalXp = xpBreakdown.total;
  const [badgeToast, setBadgeToast] = useState<{
    monument?: MonumentData;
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
  const [resetToken, setResetToken] = useState<string | null>(null);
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
      if (session.progress.dailyBadges) {
        const srv = session.progress.dailyBadges;
        const nextDaily = {
          day: srv.day,
          used: Math.max(0, Math.min(DAILY_BADGE_LIMIT, srv.used)),
          todayIds: Array.isArray(srv.todayIds) ? srv.todayIds : [],
        };
        dailyBadgesRef.current = nextDaily;
        setDailyBadges(nextDaily);
        try {
          localStorage.setItem(DAILY_BADGES_STORAGE_KEY, JSON.stringify(nextDaily));
        } catch {
          // ignore
        }
      }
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
        if (res.progress.dailyBadges) {
          const srv = res.progress.dailyBadges;
          const nextDaily = {
            day: srv.day,
            used: Math.max(0, Math.min(DAILY_BADGE_LIMIT, srv.used)),
            todayIds: Array.isArray(srv.todayIds) ? srv.todayIds : [],
          };
          dailyBadgesRef.current = nextDaily;
          setDailyBadges(nextDaily);
          try {
            localStorage.setItem(DAILY_BADGES_STORAGE_KEY, JSON.stringify(nextDaily));
          } catch {
            // ignore
          }
        }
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
    const urlResetToken = params.get('reset_token');

    if (authStatus || authError || urlResetToken) {
      params.delete('auth');
      params.delete('auth_error');
      params.delete('reset_token');
      const nextSearch = params.toString();
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }

    if (urlResetToken) {
      setResetToken(urlResetToken);
      setAuthNotice(null);
      setAuthModalOpen(true);
    }

    const applyLocationRoute = (isPopState: boolean) => {
      const parsed = parseAppRoute(window.location.pathname, window.location.search);
      if (isPopState) skipNextHistoryPushRef.current = true;
      if (parsed.kind === 'dashboard') {
        setDashboardRequested(true);
        setProfileUsername(null);
      } else if (parsed.kind === 'community') {
        setDashboardRequested(false);
        setProfileUsername(null);
        setCommunityCountryId(parsed.countryId);
        setCommunityLaunchOpts(parsed.postId ? { postId: parsed.postId } : null);
        activeCommunityRouteRef.current = { countryId: parsed.countryId, postId: parsed.postId };
        setActiveTab('community');
        // Normalize legacy ?g=/?post= links to clean /g/<slug> paths without adding history
        const canonical = buildCommunityPath(parsed.countryId, parsed.postId);
        if (`${window.location.pathname}${window.location.search}` !== canonical) {
          window.history.replaceState({}, '', canonical);
        }
      } else if (parsed.kind === 'profile') {
        setDashboardRequested(false);
        setProfileUsername(parsed.username);
        const canonical = buildProfilePath(parsed.username);
        if (`${window.location.pathname}${window.location.search}` !== canonical) {
          window.history.replaceState({}, '', canonical);
        }
      } else if (isPopState) {
        setDashboardRequested(false);
        setProfileUsername(null);
        setCommunityCountryId(null);
        setCommunityLaunchOpts(null);
        activeCommunityRouteRef.current = null;
        setActiveTab('explore');
      }
    };

    applyLocationRoute(false);
    const onPopState = () => applyLocationRoute(true);
    window.addEventListener('popstate', onPopState);

    if (authError) {
      const errorMessages: Record<string, string> = {
        google_cancelled: 'Google sign-in was cancelled. You can try again anytime.',
        google_not_configured:
          'Google Sign-In is not configured on this server yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to server/.env.',
        google_expired: 'Google sign-in session expired. Please click "Continue with Google" again.',
        google_unverified: 'Your Google account email must be verified to sign in.',
        google_already_linked: 'That Google account is already linked to another Explorer Passport.',
        account_suspended: 'This account has been suspended for violating community guidelines.',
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
              setBadgeToast({
                badgeName: 'Google Account Linked',
                monumentName: `One-click Google sign-in is now active for @${activeUser.username}`,
                xp: 0,
              });
              setProfileUsername(activeUser.username);
              setTimeout(() => setBadgeToast(null), 4200);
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
      } finally {
        if (!cancelled) setAuthResolved(true);
      }
      if (!cancelled) {
        await refreshCommunityAndLeaderboard();
      }
    })();
    return () => {
      cancelled = true;
      window.removeEventListener('popstate', onPopState);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isAdminDashboardOpen = Boolean(dashboardRequested && authResolved && user?.isAdmin);

  // If an unauthorized visitor navigated to /dashboard or /dashaboard, silently clear without any hint
  useEffect(() => {
    if (authResolved && dashboardRequested && !user?.isAdmin) {
      setDashboardRequested(false);
    }
  }, [authResolved, dashboardRequested, user?.isAdmin]);

  // Keep browser address bar & page title synced with Admin / Profile / G/ Community / Globe
  useEffect(() => {
    if (dashboardRequested && !authResolved) {
      return;
    }
    if (isAdminDashboardOpen) {
      const currentPath = window.location.pathname.replace(/\/+$/, '').toLowerCase();
      if (currentPath !== '/dashboard' && currentPath !== '/dashaboard') {
        navigateUrl('/dashboard');
      }
      document.title = 'Admin Dashboard — Voxel Globe';
      return;
    }
    if (profileUsername) {
      const clean = profileUsername.replace(/^@/, '');
      navigateUrl(buildProfilePath(clean));
      document.title = `@${clean} — Voxel Globe`;
      return;
    }
    if (activeTab === 'community') {
      const route = activeCommunityRouteRef.current ?? {
        countryId: communityCountryId ?? selectedCountryId ?? 'world',
        postId: communityLaunchOpts?.postId ?? null,
      };
      const geo = getGeoCommunityById(route.countryId);
      navigateUrl(buildCommunityPath(route.countryId, route.postId));
      document.title = `${geo.displayTag} — Voxel Globe`;
      return;
    }
    activeCommunityRouteRef.current = null;
    if (window.location.pathname !== '/' || window.location.search) {
      navigateUrl('/');
    }
    document.title = 'Voxel Globe: World Explorer';
  }, [
    dashboardRequested,
    authResolved,
    isAdminDashboardOpen,
    profileUsername,
    activeTab,
    communityCountryId,
    selectedCountryId,
    communityLaunchOpts?.postId,
    navigateUrl,
  ]);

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

  const dismissWelcomeHint = useCallback(() => {
    setWelcomeHintVisible(false);
    try {
      localStorage.setItem(WELCOME_HINT_SEEN_KEY, '1');
    } catch {
      // ignore
    }
  }, []);

  // Auto-dismiss guest prompts when the user signs in or selects a country
  useEffect(() => {
    if (user) {
      setGuestNudgeOpen(false);
      dismissWelcomeHint();
    }
  }, [user, dismissWelcomeHint]);

  useEffect(() => {
    if (selectedCountryId && welcomeHintVisible) {
      dismissWelcomeHint();
    }
  }, [selectedCountryId, welcomeHintVisible, dismissWelcomeHint]);

  const userRef = useRef<ExplorerUser | null>(user);
  userRef.current = user;

  // Trigger a friendly non-intrusive signup nudge for guests on their 2nd or 4th badge collected
  useEffect(() => {
    if (!authResolved || user) return;
    const count = unlockedIds.size;
    if (count !== 2 && count !== 4) return;
    try {
      const lastNudged = Number(localStorage.getItem(SIGNUP_NUDGE_SEEN_KEY) ?? '0');
      if (lastNudged >= count) return;
      localStorage.setItem(SIGNUP_NUDGE_SEEN_KEY, String(count));
    } catch {
      return;
    }
    const timer = window.setTimeout(() => {
      if (!userRef.current) setGuestNudgeOpen(true);
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [unlockedIds.size, authResolved, user]);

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
    setRightCommunityDismissed(false);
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
    if (tab !== 'community') {
      setCommunityCountryId(null);
      setCommunityLaunchOpts(null);
    }
    setActiveTab(tab);
  }, []);

  const handleOpenCountryCommunity = useCallback(
    (countryId: string, opts?: { postId?: string; sortMode?: ForumSortMode }) => {
      setCommunityCountryId(countryId);
      setCommunityLaunchOpts(opts ?? null);
      setActiveTab('community');
    },
    []
  );

  const handleXpEarned = useCallback((amount: number, label: string) => {
    if (amount <= 0) return;
    setXpToast({ amount, label });
    window.setTimeout(() => {
      setXpToast((curr) => (curr && curr.label === label && curr.amount === amount ? null : curr));
    }, 3400);
  }, []);

  const handleModerationNotice = useCallback((message: string) => {
    setModerationNotice(message);
    window.setTimeout(() => {
      setModerationNotice((curr) => (curr === message ? null : curr));
    }, 4500);
  }, []);

  // Mount Three.js VoxelGlobeEngine once (with WebGL compatibility fallback)
  useEffect(() => {
    if (!globeHostRef.current) return;
    const support = detectWebGLSupport();
    if (!support.ok) {
      setWebglError(support.reason ?? 'WebGL is unavailable in this browser.');
      setGlobeReady(true);
      return;
    }
    let engine: VoxelGlobeEngine | null = null;
    try {
      setWebglError(null);
      engine = new VoxelGlobeEngine(globeHostRef.current, {
        onHoverCountry: (info) => setHoveredCountry(info),
        onSelectCountry: (cId) => {
          if (quizActiveRef.current) quizClickRef.current?.(cId);
          else handleSelectCountry(cId);
        },
        onSelectMonument: (mId) => {
          if (!quizActiveRef.current) handleSelectMonument(mId);
        },
        onPinsUpdate: (pins) =>
          setProjectedPins((prev) => (prev.length === 0 && pins.length === 0 ? prev : pins)),
        onISSUpdate: (telemetry) => setIssTelemetry(telemetry),
        onSelectISS: () => {
          if (!quizActiveRef.current) handleFocusISS();
        },
        onISSFollowChange: (following) => setIssFollowing(following),
        onTelemetry: publishTelemetry,
        onReady: () => setGlobeReady(true),
      });
      engineRef.current = engine;
      engine.setGraphicsQuality(graphicsQualityRef.current);
    } catch (err) {
      console.error('VoxelGlobeEngine init failed:', err);
      setWebglError(
        err instanceof Error
          ? err.message
          : 'Could not start the 3D WebGL globe on this device.'
      );
      setGlobeReady(true);
    }

    return () => {
      engine?.dispose();
      engineRef.current = null;
    };
  }, [handleSelectCountry, handleSelectMonument, handleFocusISS, webglRetryKey]);

  // Safety fallback & clean unmount after boot splash fades out
  useEffect(() => {
    const fallback = window.setTimeout(() => setGlobeReady(true), 1600);
    return () => window.clearTimeout(fallback);
  }, []);

  // Preload the heavy landmark voxel-model chunk right after the globe is visible (never blocks first paint)
  useEffect(() => {
    if (!globeReady) return;
    const run = () => {
      ensureMonumentModels().catch(() => {});
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(run, { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(run, 400);
    return () => window.clearTimeout(t);
  }, [globeReady]);

  useEffect(() => {
    if (!globeReady) return;
    const id = window.setTimeout(() => setBootOverlayMounted(false), 480);
    return () => window.clearTimeout(id);
  }, [globeReady]);

  // Sync settings to Three.js engine
  useEffect(() => {
    engineRef.current?.updateSettings(settings);
  }, [settings]);

  // Pause 3D globe WebGL render loop while full overlays (G/ Community, Index, Quests, Quiz Hub, 3D Inspect) are open
  // so they draw zero background GPU/CPU while resuming instantaneously on close
  useEffect(() => {
    const shouldPause =
      isAdminDashboardOpen ||
      activeTab !== 'explore' ||
      Boolean(inspect3DMonument) ||
      Boolean(profileUsername) ||
      Boolean(user && user.onboardingCompleted === false);
    engineRef.current?.setPaused(shouldPause);
  }, [isAdminDashboardOpen, activeTab, inspect3DMonument, profileUsername, user?.onboardingCompleted]);

  // Escape key closes modals or zooms back cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (feedbackOpen) {
        setFeedbackOpen(false);
      } else if (reportTarget) {
        setReportTarget(null);
      } else if (shareTarget) {
        setShareTarget(null);
      } else if (profileUsername) {
        setProfileUsername(null);
      } else if (authModalOpen) {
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
  }, [feedbackOpen, reportTarget, shareTarget, profileUsername, authModalOpen, quizGame, handleExitQuiz, inspect3DMonument, activeTab, selectedMonumentId, issPanelOpen, selectedCountryId, handleResetToWorld]);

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

    const today = getTodayUtcDay();
    const isSameDay = dailyBadgesRef.current.day === today;
    const currentUsed = isSameDay ? dailyBadgesRef.current.used : 0;
    const currentTodayIds = isSameDay ? dailyBadgesRef.current.todayIds : [];
    if (currentUsed >= DAILY_BADGE_LIMIT) {
      playSfx('click');
      const msg = `You've collected all ${DAILY_BADGE_LIMIT}/${DAILY_BADGE_LIMIT} monument badges for today! Come back in ${formatTimeUntilUtcMidnight()} — or earn XP in G/ Forums & Geo-Quizzes meanwhile.`;
      setBadgeLimitToast(msg);
      window.setTimeout(() => {
        setBadgeLimitToast((curr) => (curr === msg ? null : curr));
      }, 4600);
      return;
    }

    const nextDaily = {
      day: today,
      used: currentUsed + 1,
      todayIds: currentTodayIds.includes(monument.id)
        ? currentTodayIds
        : [...currentTodayIds, monument.id],
    };
    dailyBadgesRef.current = nextDaily;
    setDailyBadges(nextDaily);
    try {
      localStorage.setItem(DAILY_BADGES_STORAGE_KEY, JSON.stringify(nextDaily));
    } catch {
      // ignore
    }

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
    const leftToday = Math.max(0, DAILY_BADGE_LIMIT - nextDaily.used);
    setBadgeToast({
      monument,
      badgeName: monument.badgeName,
      monumentName: monument.name,
      xp: XP_PER_BADGE + questXp,
      questTitle:
        newlyDone.length > 0
          ? `${newlyDone.map((q) => q.title).join(' + ')} • ${leftToday}/${DAILY_BADGE_LIMIT} left today`
          : `${leftToday}/${DAILY_BADGE_LIMIT} daily badges left today`,
    });
    setTimeout(() => {
      setBadgeToast((curr) => (curr && curr.monumentName === monument.name ? null : curr));
    }, newlyDone.length > 0 ? 5600 : 4200);
  }, []);

  const handleUndoBadge = useCallback(
    async (monument: MonumentData) => {
      const prev = unlockedRef.current;
      if (!prev.has(monument.id)) return;
      playSfx('click');

      const next = new Set(prev);
      next.delete(monument.id);
      unlockedRef.current = next;
      setUnlockedIds(next);
      setBadgeToast((curr) => (curr && curr.monument?.id === monument.id ? null : curr));

      // Refund today's badge allowance ONLY if this badge was collected today
      const today = getTodayUtcDay();
      if (dailyBadgesRef.current.day === today) {
        const idx = dailyBadgesRef.current.todayIds.indexOf(monument.id);
        if (idx !== -1) {
          const nextTodayIds = dailyBadgesRef.current.todayIds.filter((id) => id !== monument.id);
          const nextDaily = {
            day: today,
            used: Math.max(0, dailyBadgesRef.current.used - 1),
            todayIds: nextTodayIds,
          };
          dailyBadgesRef.current = nextDaily;
          setDailyBadges(nextDaily);
          try {
            localStorage.setItem(DAILY_BADGES_STORAGE_KEY, JSON.stringify(nextDaily));
          } catch {
            // ignore
          }
        }
      }

      if (user) {
        try {
          const xpSummary = computeXp(next, extraXp.total);
          const res = await undoMonumentBadge(monument.id, xpSummary.quests);
          if (res.user) {
            setUser(res.user);
            setCurrentUserRank(res.user.rank);
          }
          if (res.progress?.dailyBadges) {
            const srv = res.progress.dailyBadges;
            const syncedDaily = {
              day: srv.day,
              used: Math.max(0, Math.min(DAILY_BADGE_LIMIT, srv.used)),
              todayIds: Array.isArray(srv.todayIds) ? srv.todayIds : [],
            };
            dailyBadgesRef.current = syncedDaily;
            setDailyBadges(syncedDaily);
            try {
              localStorage.setItem(DAILY_BADGES_STORAGE_KEY, JSON.stringify(syncedDaily));
            } catch {
              // ignore
            }
          }
        } catch {
          // keep local undo state if offline
        }
      }
    },
    [user, extraXp.total]
  );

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

  return (
    <div
      className="app-root"
      data-country-open={selectedCountry ? 'true' : 'false'}
      data-monument-open={selectedMonument ? 'true' : 'false'}
      style={{
        height: '100dvh',
        width: '100vw',
        overflow: 'hidden',
      }}
    >
      {/* 3D Voxel Globe Boot Splash Screen (fades out smoothly once first WebGL frame renders) */}
      {bootOverlayMounted && (
        <div
          className={`globe-boot-overlay ${globeReady ? 'ready' : ''}`}
          role="status"
          aria-live="polite"
          aria-label="Loading Voxel Globe"
        >
          <div className="globe-boot-emblem">
            <div className="globe-boot-ring" />
            <div className="globe-boot-cube">
              <img
                src="/voxel-globe-logo.png"
                alt="Voxel Globe"
                width={68}
                height={68}
                draggable={false}
                style={{
                  width: '68px',
                  height: '68px',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 0 14px rgba(56, 189, 248, 0.55))',
                }}
              />
            </div>
          </div>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '20px',
                fontWeight: 800,
                letterSpacing: '0.12em',
                color: '#f8fafc',
              }}
            >
              VOXEL GLOBE
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                color: '#7dd3fc',
              }}
            >
              Building 235 nations &amp; {MONUMENTS.length.toLocaleString()} 3D voxel landmarks...
            </div>
          </div>
          <div className="globe-boot-bar">
            <div className="globe-boot-bar-fill" />
          </div>
        </div>
      )}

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
      {activeTab === 'explore' && !inspect3DMonument && (
        <VersionBadge onOpenFeedback={() => setFeedbackOpen(true)} />
      )}

      {/* WebGL Unavailable Fallback Card */}
      {webglError && activeTab === 'explore' && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 25,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            pointerEvents: 'none',
          }}
        >
          <div
            className="glass-panel-strong"
            style={{
              pointerEvents: 'auto',
              width: '100%',
              maxWidth: '440px',
              padding: '22px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              borderColor: 'rgba(56, 189, 248, 0.35)',
            }}
          >
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#f8fafc' }}>
              3D WebGL Globe Unavailable
            </div>
            <div style={{ fontSize: '12.5px', color: '#94a3b8', lineHeight: 1.5 }}>
              {webglError} Enable hardware acceleration in your browser settings, or keep browsing our G/ communities and landmarks right now.
            </div>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setWebglRetryKey((k) => k + 1)}
                style={{
                  padding: '8px 14px',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#fff',
                  background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                  border: '1px solid rgba(125, 211, 252, 0.45)',
                  cursor: 'pointer',
                }}
              >
                Retry 3D Globe
              </button>
              <button
                type="button"
                onClick={() => handleChangeTab('community')}
                style={{
                  padding: '8px 14px',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#7dd3fc',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  cursor: 'pointer',
                }}
              >
                Open G/ Community
              </button>
              <button
                type="button"
                onClick={() => handleChangeTab('index')}
                style={{
                  padding: '8px 14px',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#e2e8f0',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(148, 163, 184, 0.28)',
                  cursor: 'pointer',
                }}
              >
                Browse Landmarks
              </button>
            </div>
          </div>
        </div>
      )}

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
        onOpenAuth={() => (user ? setProfileUsername(user.username) : setAuthModalOpen(true))}
        onOpenFeedback={() => setFeedbackOpen(true)}
        onOpenNotificationPost={(countryId, postId) => handleOpenCountryCommunity(countryId, { postId })}
        onOpenNotificationMonument={(monumentId) => handleSelectMonument(monumentId)}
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
        onOpenCommunity={handleOpenCountryCommunity}
        onClose={handleResetToWorld}
      />

      {/* Right Sidebar: Country G/<Country> Community Feed (auto-opens on country click when no monument is focused) */}
      {!isMobile && (
        <RightCommunitySidebar
          country={selectedCountry}
          monuments={countryMonuments}
          visible={
            Boolean(selectedCountry) &&
            !selectedMonument &&
            !issPanelOpen &&
            activeTab === 'explore' &&
            !quizGame &&
            !isTablet &&
            !rightCommunityDismissed
          }
          user={user}
          fallbackPosts={communityPosts}
          onSelectMonument={handleSelectMonument}
          onOpenFullForum={handleOpenCountryCommunity}
          onOpenProfile={setProfileUsername}
          onXpEarned={handleXpEarned}
          onShareTarget={setShareTarget}
          onReportTarget={setReportTarget}
          onModerationNotice={handleModerationNotice}
          onOpenAuth={() => setAuthModalOpen(true)}
          onRefreshGlobal={refreshCommunityAndLeaderboard}
          onDismiss={() => setRightCommunityDismissed(true)}
        />
      )}

      {/* Reopen Right G/<Country> Community Pill if user dismissed it */}
      {!isMobile &&
        selectedCountry &&
        !selectedMonument &&
        !issPanelOpen &&
        activeTab === 'explore' &&
        !quizGame &&
        (rightCommunityDismissed || isTablet) && (
          <button
            type="button"
            className="glass-panel"
            onClick={() =>
              isTablet
                ? handleOpenCountryCommunity(selectedCountry.id)
                : setRightCommunityDismissed(false)
            }
            style={{
              position: 'fixed',
              top: '96px',
              right: '16px',
              zIndex: 25,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '8px 12px',
              color: '#e0f2fe',
              fontSize: '12px',
              fontWeight: 700,
              border: '1px solid rgba(56, 189, 248, 0.42)',
              cursor: 'pointer',
            }}
            title={`Show ${getGeoCommunityById(selectedCountry.id).displayTag} community sidebar`}
          >
            <MessageSquare size={14} color="#38bdf8" />
            <span>{getGeoCommunityById(selectedCountry.id).displayTag}</span>
          </button>
        )}

      {/* Right Sidebar (Monument Rotating 3D Preview, History, 3D Mode, Badge, Audio Guide, Reviews) */}
      <RightMonumentSidebar
        monument={selectedMonument}
        isUnlocked={selectedMonument ? unlockedIds.has(selectedMonument.id) : false}
        user={user}
        dailyBadgesRemaining={dailyBadgesRemaining}
        dailyBadgeLimit={DAILY_BADGE_LIMIT}
        onCollectBadge={handleCollectBadge}
        onUndoBadge={handleUndoBadge}
        onOpen3DMode={(m) => setInspect3DMonument(m)}
        onSyncBeforeReview={pushProgressToServer}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenProfile={setProfileUsername}
        onXpEarned={handleXpEarned}
        onReportTarget={setReportTarget}
        onModerationNotice={handleModerationNotice}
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
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#fde68a' }}>
              Badge Collected: {badgeToast.badgeName}!
            </div>
            <div style={{ fontSize: '11px', color: '#e2e8f0' }}>
              {badgeToast.monumentName} added to your World Explorer vault (+{badgeToast.xp.toLocaleString()} XP)
              {badgeToast.questTitle ? ` • ${badgeToast.questTitle}` : ''}
            </div>
          </div>
          {badgeToast.monument && (
            <button
              type="button"
              onClick={() => badgeToast.monument && void handleUndoBadge(badgeToast.monument)}
              style={{
                padding: '4px 9px',
                fontSize: '11px',
                fontWeight: 700,
                color: '#e2e8f0',
                background: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid rgba(148, 163, 184, 0.45)',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              Undo
            </button>
          )}
        </div>
      )}

      {/* Daily Badge Limit Reached Toast */}
      {badgeLimitToast && (
        <div
          className="badge-toast glass-panel-strong"
          style={{
            zIndex: 112,
            top: isMobile ? '68px' : '88px',
            borderColor: 'rgba(251, 191, 36, 0.55)',
          }}
        >
          <Award size={20} color="#fbbf24" style={{ flexShrink: 0 }} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#fde68a' }}>
              Daily Monument Limit Reached ({DAILY_BADGE_LIMIT}/{DAILY_BADGE_LIMIT})
            </div>
            <div style={{ fontSize: '11px', color: '#e2e8f0', lineHeight: 1.4 }}>
              {badgeLimitToast}
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen 3D Monument Explore Modal */}
      <Monument3DModal
        monument={inspect3DMonument}
        isUnlocked={inspect3DMonument ? unlockedIds.has(inspect3DMonument.id) : false}
        dailyBadgesRemaining={dailyBadgesRemaining}
        dailyBadgeLimit={DAILY_BADGE_LIMIT}
        onCollectBadge={handleCollectBadge}
        onUndoBadge={handleUndoBadge}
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
          key={`${communityCountryId ?? selectedCountryId ?? 'world'}-${communityLaunchOpts?.postId ?? ''}`}
          initialCountryId={communityCountryId ?? selectedCountryId}
          initialPostId={communityLaunchOpts?.postId ?? null}
          initialSortMode={communityLaunchOpts?.sortMode}
          posts={communityPosts}
          leaderboard={leaderboard}
          currentUserRank={currentUserRank}
          user={user}
          unlockedCount={unlockedIds.size}
          totalXp={totalXp}
          onPostsUpdated={setCommunityPosts}
          onRefreshLeaderboard={refreshCommunityAndLeaderboard}
          onOpenAuth={() => setAuthModalOpen(true)}
          onOpenProfile={setProfileUsername}
          onXpEarned={handleXpEarned}
          onShareTarget={setShareTarget}
          onReportTarget={setReportTarget}
          onModerationNotice={handleModerationNotice}
          onRouteChange={handleCommunityRouteChange}
          onFlyToCountry={(countryId) => {
            setCommunityCountryId(null);
            setCommunityLaunchOpts(null);
            activeCommunityRouteRef.current = null;
            handleSelectCountry(countryId);
          }}
          onFlyToMonument={(monumentId) => {
            setCommunityCountryId(null);
            setCommunityLaunchOpts(null);
            activeCommunityRouteRef.current = null;
            handleSelectMonument(monumentId);
          }}
          onClose={() => {
            setCommunityCountryId(null);
            setCommunityLaunchOpts(null);
            activeCommunityRouteRef.current = null;
            setActiveTab('explore');
          }}
        />
      )}

      {/* Share Deep-Link Modal */}
      {shareTarget && (
        <SharePostModal target={shareTarget} onClose={() => setShareTarget(null)} />
      )}

      {/* Verified Admin Command Dashboard (code-split, stealth route /dashboard & /dashaboard) */}
      {isAdminDashboardOpen && user && (
        <React.Suspense
          fallback={
            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 95,
                background: '#050912',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#7dd3fc',
                fontSize: '13px',
                fontWeight: 700,
              }}
            >
              Loading Admin Command Center...
            </div>
          }
        >
          <LazyAdminDashboard
            currentUser={user}
            onExit={() => {
              setDashboardRequested(false);
              navigateUrl('/');
            }}
            onUnauthorized={() => {
              setDashboardRequested(false);
              navigateUrl('/', 'replace');
            }}
            onOpenProfile={(uname) => {
              setDashboardRequested(false);
              setProfileUsername(uname);
            }}
            onOpenCommunity={(cId) => {
              setDashboardRequested(false);
              handleOpenCountryCommunity(cId);
            }}
          />
        </React.Suspense>
      )}

      {/* Community Report Modal */}
      {reportTarget && (
        <ReportModal target={reportTarget} onClose={() => setReportTarget(null)} />
      )}

      {/* In-App User Feedback & Bug Report Modal */}
      {feedbackOpen && (
        <FeedbackModal currentUser={user} onClose={() => setFeedbackOpen(false)} />
      )}

      {/* First-Visit Mini Welcome Hint (shown once for new guests on the world globe) */}
      {authResolved &&
        !user &&
        globeReady &&
        welcomeHintVisible &&
        !guestNudgeOpen &&
        activeTab === 'explore' &&
        !selectedCountryId &&
        !quizGame &&
        !inspect3DMonument &&
        !authModalOpen &&
        !webglError && (
          <FirstVisitWelcomeHint
            isMobile={isMobile}
            onDismiss={dismissWelcomeHint}
            onSignIn={() => setAuthModalOpen(true)}
          />
        )}

      {/* Guest Save-Progress Signup Nudge (after unlocking 2nd or 4th badge) */}
      {authResolved &&
        !user &&
        guestNudgeOpen &&
        !authModalOpen &&
        activeTab === 'explore' &&
        !inspect3DMonument && (
          <GuestSaveProgressNudge
            badgeCount={unlockedIds.size}
            totalXp={totalXp}
            isMobile={isMobile}
            onSignIn={() => setAuthModalOpen(true)}
            onDismiss={() => setGuestNudgeOpen(false)}
          />
        )}

      {/* Community Moderation Removal Notice Toast */}
      {moderationNotice && (
        <div
          className="badge-toast glass-panel-strong"
          style={{
            zIndex: 115,
            top: isMobile ? '68px' : '88px',
            borderColor: 'rgba(251, 113, 133, 0.55)',
            background: 'linear-gradient(180deg, rgba(136, 19, 55, 0.92) 0%, rgba(15, 23, 42, 0.96) 100%)',
          }}
        >
          <ShieldAlert size={18} color="#fb7185" style={{ flexShrink: 0 }} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#fecdd3' }}>
              Community Moderation
            </div>
            <div style={{ fontSize: '11px', color: '#e2e8f0' }}>{moderationNotice}</div>
          </div>
        </div>
      )}

      {/* Clickable Explorer Profile / Main Personal Passport Modal */}
      {profileUsername && (
        <ExplorerProfileModal
          username={profileUsername}
          currentUser={user}
          syncing={syncing}
          onClose={() => setProfileUsername(null)}
          onOpenCommunity={(countryId) => {
            setProfileUsername(null);
            handleOpenCountryCommunity(countryId);
          }}
          onOpenPost={(countryId, postId) => {
            setProfileUsername(null);
            handleOpenCountryCommunity(countryId, { postId });
          }}
          onProfileSaved={(session) => {
            applyServerSession(session);
            if (session.user?.username && session.user.username !== profileUsername) {
              setProfileUsername(session.user.username);
            }
            void refreshCommunityAndLeaderboard();
          }}
          onLogout={async () => {
            await handleLogout();
            setProfileUsername(null);
          }}
          onPasswordUpdated={() => {
            setUser((prev) => (prev ? { ...prev, hasPassword: true } : prev));
          }}
          onAccountDeleted={async () => {
            hydratedServerRef.current = false;
            setUser(null);
            setCurrentUserRank(null);
            setDashboardRequested(false);
            setProfileUsername(null);
            handleModerationNotice('Your Explorer Passport has been permanently deleted.');
            await refreshCommunityAndLeaderboard();
          }}
        />
      )}

      {/* Forum XP Earned Toast */}
      {xpToast && (
        <div
          className="badge-toast glass-panel-strong"
          style={{
            zIndex: 110,
            top: badgeToast ? '146px' : isMobile ? '68px' : '88px',
            borderColor: 'rgba(52, 211, 153, 0.55)',
          }}
        >
          <Zap size={18} color="#34d399" style={{ flexShrink: 0 }} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#6ee7b7' }}>
              +{xpToast.amount} Forum XP Earned!
            </div>
            <div style={{ fontSize: '11px', color: '#e2e8f0' }}>{xpToast.label}</div>
          </div>
        </div>
      )}

      {/* First-Login Welcome & Identity Onboarding Popup */}
      {user && user.onboardingCompleted === false && (
        <OnboardingModal
          user={user}
          onComplete={(session) => {
            applyServerSession(session);
            void refreshCommunityAndLeaderboard();
          }}
        />
      )}

      {authModalOpen && !user && (
        <AuthModal
          user={null}
          unlockedCount={unlockedIds.size}
          totalXp={totalXp}
          syncing={syncing}
          initialNotice={authNotice}
          initialResetToken={resetToken}
          onAuthSuccess={(session) => {
            setAuthModalOpen(false);
            setResetToken(null);
            void handleAuthSuccess(session);
          }}
          onLogout={handleLogout}
          onClose={() => {
            setAuthModalOpen(false);
            setAuthNotice(null);
            setResetToken(null);
          }}
        />
      )}
    </div>
  );
};

export default App;
