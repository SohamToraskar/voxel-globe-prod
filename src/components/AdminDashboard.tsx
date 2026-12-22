import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Ban,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileText,
  Flag,
  Globe2,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MessageSquare,
  RefreshCw,
  RotateCcw,
  Search,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  TrendingUp,
  UserCheck,
  Users,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import {
  adminDeleteContent,
  adminDeleteFeedback,
  adminMutateUser,
  adminResolveReport,
  adminUpdateFeedback,
  fetchAdminCommunities,
  fetchAdminContent,
  fetchAdminFeedback,
  fetchAdminModeration,
  fetchAdminOverview,
  fetchAdminUsers,
  type AdminAuditLog,
  type AdminCommunityStat,
  type AdminContentComment,
  type AdminContentPost,
  type AdminContentReview,
  type AdminFeedbackItem,
  type AdminModerationLog,
  type AdminOverviewData,
  type AdminReportGroup,
  type AdminUserRow,
} from '../api/adminClient';
import type { ExplorerUser } from '../types/globe';
import { MONUMENTS_BY_ID } from '../data/monuments';
import { getGeoCommunityById } from '../data/communitySlugs';
import { VoxelAvatar } from './VoxelAvatar';
import { XP_SOURCES } from '../data/xpSources';
import { useMediaQuery } from '../hooks/useMediaQuery';

const XP_SOURCE_LABELS: Record<string, string> = Object.fromEntries(
  XP_SOURCES.map((s) => [s.id, s.label])
);

function formatXpSource(source: string): string {
  return XP_SOURCE_LABELS[source] ?? source.replace(/_/g, ' ');
}

type AdminTab = 'overview' | 'moderation' | 'feedback' | 'users' | 'content' | 'communities' | 'security';

interface AdminDashboardProps {
  currentUser: ExplorerUser;
  onExit: () => void;
  onUnauthorized: () => void;
  onOpenProfile: (username: string) => void;
  onOpenCommunity: (countryId: string) => void;
}

function formatRelative(iso: string | null | undefined): string {
  if (!iso) return 'Never';
  const ms = Date.now() - Date.parse(iso);
  if (!Number.isFinite(ms)) return '—';
  const sec = Math.max(0, Math.floor(ms / 1000));
  if (sec < 60) return `${sec}s ago`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const days = Math.floor(hr / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}

function formatUptime(sec: number): string {
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (d > 0) return `${d}d ${h}h ${m}m`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m ${sec % 60}s`;
}

function formatShortDay(dayStr: string): string {
  const parts = dayStr.split('-');
  if (parts.length !== 3) return dayStr;
  return `${parts[1]}/${parts[2]}`;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentUser,
  onExit,
  onUnauthorized,
  onOpenProfile,
  onOpenCommunity,
}) => {
  const isCompact = useMediaQuery('(max-width: 860px)');
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<number>(Date.now());
  const [toast, setToast] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  // Overview state
  const [overview, setOverview] = useState<AdminOverviewData | null>(null);
  const [loadingOverview, setLoadingOverview] = useState(true);
  const [hoveredDayIdx, setHoveredDayIdx] = useState<number | null>(null);

  // Moderation state
  const [queue, setQueue] = useState<AdminReportGroup[]>([]);
  const [modLogs, setModLogs] = useState<AdminModerationLog[]>([]);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>([]);
  const [loadingMod, setLoadingMod] = useState(false);
  const [modLogFilter, setModLogFilter] = useState<'all' | 'auto_removed' | 'blocked_submission' | 'admin_removed'>('all');
  const [resolvingKey, setResolvingKey] = useState<string | null>(null);

  // Users state
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [usersTotal, setUsersTotal] = useState(0);
  const [userSearch, setUserSearch] = useState('');
  const [userFilter, setUserFilter] = useState<'all' | 'google' | 'active7d' | 'muted' | 'banned'>('all');
  const [userSort, setUserSort] = useState<'newest' | 'xp' | 'badges' | 'last_seen'>('newest');
  const [userPage, setUserPage] = useState(1);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [managedUser, setManagedUser] = useState<AdminUserRow | null>(null);
  const [banReasonInput, setBanReasonInput] = useState('');
  const [xpDeltaInput, setXpDeltaInput] = useState('250');
  const [xpNoteInput, setXpNoteInput] = useState('');
  const [mutatingUser, setMutatingUser] = useState(false);

  // Content state
  const [contentType, setContentType] = useState<'posts' | 'comments' | 'reviews'>('posts');
  const [contentItems, setContentItems] = useState<(AdminContentPost | AdminContentComment | AdminContentReview)[]>([]);
  const [contentTotal, setContentTotal] = useState(0);
  const [contentSearch, setContentSearch] = useState('');
  const [contentReportedOnly, setContentReportedOnly] = useState(false);
  const [contentPage, setContentPage] = useState(1);
  const [loadingContent, setLoadingContent] = useState(false);
  const [deletingContentId, setDeletingContentId] = useState<string | null>(null);

  // Communities state
  const [communities, setCommunities] = useState<AdminCommunityStat[]>([]);
  const [loadingCommunities, setLoadingCommunities] = useState(false);

  // Feedback Inbox state
  const [feedbackItems, setFeedbackItems] = useState<AdminFeedbackItem[]>([]);
  const [feedbackStatusFilter, setFeedbackStatusFilter] = useState<'all' | 'open' | 'reviewed' | 'resolved'>('all');
  const [feedbackCatFilter, setFeedbackCatFilter] = useState<'all' | 'bug' | 'landmark_request' | 'feature' | 'other'>('all');
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [busyFeedbackId, setBusyFeedbackId] = useState<string | null>(null);
  const [feedbackNoteDrafts, setFeedbackNoteDrafts] = useState<Record<string, string>>({});

  const showToast = useCallback((kind: 'ok' | 'err', text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((curr) => (curr && curr.text === text ? null : curr));
    }, 3800);
  }, []);

  // The parent passes inline callbacks that change identity on every render (and App re-renders
  // at animation-frame rate because of the globe). Keep them in a ref so the data loaders below
  // stay referentially stable; otherwise every render re-triggers the fetch effects (request flood,
  // HTTP 429 "too many requests" and a flickering dashboard).
  const onUnauthorizedRef = useRef(onUnauthorized);
  onUnauthorizedRef.current = onUnauthorized;

  const handleApiError = useCallback(
    (err: unknown, fallback: string) => {
      const status = (err as { status?: number })?.status;
      if (status === 404 || status === 401 || status === 403) {
        onUnauthorizedRef.current();
        return;
      }
      showToast('err', err instanceof Error ? err.message : fallback);
    },
    [showToast]
  );

  const loadOverview = useCallback(async () => {
    setLoadingOverview(true);
    try {
      const data = await fetchAdminOverview();
      setOverview(data);
      setLastUpdated(Date.now());
    } catch (err) {
      handleApiError(err, 'Could not load overview stats.');
    } finally {
      setLoadingOverview(false);
    }
  }, [handleApiError]);

  const loadModeration = useCallback(async () => {
    setLoadingMod(true);
    try {
      const data = await fetchAdminModeration();
      setQueue(data.queue);
      setModLogs(data.moderationLogs);
      setAuditLogs(data.auditLogs);
      setLastUpdated(Date.now());
    } catch (err) {
      handleApiError(err, 'Could not load moderation queue.');
    } finally {
      setLoadingMod(false);
    }
  }, [handleApiError]);

  const loadUsers = useCallback(async () => {
    setLoadingUsers(true);
    try {
      const data = await fetchAdminUsers({
        q: userSearch,
        filter: userFilter,
        sort: userSort,
        page: userPage,
        limit: 20,
      });
      setUsers(data.users);
      setUsersTotal(data.total);
      setLastUpdated(Date.now());
    } catch (err) {
      handleApiError(err, 'Could not load users.');
    } finally {
      setLoadingUsers(false);
    }
  }, [userSearch, userFilter, userSort, userPage, handleApiError]);

  const loadContent = useCallback(async () => {
    setLoadingContent(true);
    try {
      const data = await fetchAdminContent({
        type: contentType,
        q: contentSearch,
        reported: contentReportedOnly,
        page: contentPage,
        limit: 20,
      });
      setContentItems(data.items);
      setContentTotal(data.total);
      setLastUpdated(Date.now());
    } catch (err) {
      handleApiError(err, 'Could not load content.');
    } finally {
      setLoadingContent(false);
    }
  }, [contentType, contentSearch, contentReportedOnly, contentPage, handleApiError]);

  const loadCommunities = useCallback(async () => {
    setLoadingCommunities(true);
    try {
      const data = await fetchAdminCommunities();
      setCommunities(data.communities);
      setLastUpdated(Date.now());
    } catch (err) {
      handleApiError(err, 'Could not load communities.');
    } finally {
      setLoadingCommunities(false);
    }
  }, [handleApiError]);

  const loadFeedback = useCallback(async () => {
    setLoadingFeedback(true);
    try {
      const data = await fetchAdminFeedback({
        status: feedbackStatusFilter,
        category: feedbackCatFilter,
      });
      setFeedbackItems(data.items);
      setLastUpdated(Date.now());
    } catch (err) {
      handleApiError(err, 'Could not load feedback inbox.');
    } finally {
      setLoadingFeedback(false);
    }
  }, [feedbackStatusFilter, feedbackCatFilter, handleApiError]);

  const refreshActiveTab = useCallback(() => {
    loadOverview();
    if (activeTab === 'moderation' || activeTab === 'security') loadModeration();
    else if (activeTab === 'feedback') loadFeedback();
    else if (activeTab === 'users') loadUsers();
    else if (activeTab === 'content') loadContent();
    else if (activeTab === 'communities') loadCommunities();
  }, [activeTab, loadOverview, loadModeration, loadFeedback, loadUsers, loadContent, loadCommunities]);

  // Initial overview load
  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  // Load section-specific data when switching tabs
  useEffect(() => {
    if (activeTab === 'moderation' || activeTab === 'security') loadModeration();
    else if (activeTab === 'feedback') loadFeedback();
    else if (activeTab === 'users') loadUsers();
    else if (activeTab === 'content') loadContent();
    else if (activeTab === 'communities') loadCommunities();
  }, [activeTab, loadModeration, loadFeedback, loadUsers, loadContent, loadCommunities]);

  // Auto-refresh every 30 seconds when enabled
  useEffect(() => {
    if (!autoRefresh) return;
    const id = window.setInterval(() => {
      refreshActiveTab();
    }, 30_000);
    return () => window.clearInterval(id);
  }, [autoRefresh, refreshActiveTab]);

  // Actions
  const handleResolveReport = async (
    item: AdminReportGroup,
    resolution: 'dismiss' | 'remove' | 'remove_and_mute' | 'remove_and_ban'
  ) => {
    const key = `${item.targetType}:${item.targetId}`;
    setResolvingKey(key);
    try {
      const res = await adminResolveReport({
        targetType: item.targetType,
        targetId: item.targetId,
        resolution,
      });
      showToast('ok', res.message);
      await Promise.all([loadModeration(), loadOverview()]);
    } catch (err) {
      handleApiError(err, 'Could not resolve report.');
    } finally {
      setResolvingKey(null);
    }
  };

  const handleUserAction = async (
    target: AdminUserRow,
    payload: Parameters<typeof adminMutateUser>[1]
  ) => {
    setMutatingUser(true);
    try {
      const res = await adminMutateUser(target.id, payload);
      showToast('ok', res.message);
      await Promise.all([loadUsers(), loadOverview()]);
      setManagedUser(null);
      setBanReasonInput('');
      setXpNoteInput('');
    } catch (err) {
      handleApiError(err, 'Could not update user.');
    } finally {
      setMutatingUser(false);
    }
  };

  const handleDeleteContent = async (type: 'post' | 'comment' | 'review', id: string) => {
    if (!window.confirm(`Permanently remove this ${type} from Voxel Globe?`)) return;
    setDeletingContentId(id);
    try {
      const res = await adminDeleteContent(type, id, 'Removed via Admin Content Explorer');
      showToast('ok', res.message);
      await Promise.all([loadContent(), loadOverview()]);
    } catch (err) {
      handleApiError(err, 'Could not delete item.');
    } finally {
      setDeletingContentId(null);
    }
  };

  const filteredModLogs = useMemo(() => {
    if (modLogFilter === 'all') return modLogs;
    return modLogs.filter((l) => l.action === modLogFilter);
  }, [modLogs, modLogFilter]);

  const maxChartVal = useMemo(() => {
    if (!overview?.series.length) return 1;
    let m = 1;
    for (const d of overview.series) {
      m = Math.max(m, d.users + d.posts + d.comments + d.reviews);
    }
    return m;
  }, [overview]);

  const maxXpSource = useMemo(() => {
    if (!overview?.xpSources.length) return 1;
    return Math.max(1, ...overview.xpSources.map((x) => x.totalXp));
  }, [overview]);

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: <Activity size={15} /> },
    {
      id: 'moderation',
      label: 'Moderation',
      icon: <ShieldAlert size={15} />,
      badge: overview?.kpis.reportedTargets || undefined,
    },
    {
      id: 'feedback',
      label: 'Feedback Inbox',
      icon: <Inbox size={15} />,
      badge: overview?.kpis.openFeedback || undefined,
    },
    { id: 'users', label: 'Explorers', icon: <Users size={15} />, badge: overview?.kpis.totalUsers },
    { id: 'content', label: 'Content', icon: <FileText size={15} /> },
    { id: 'communities', label: 'Hubs & Landmarks', icon: <Globe2 size={15} /> },
    { id: 'security', label: 'Security & Audit', icon: <Lock size={15} /> },
  ];

  const cardStyle: React.CSSProperties = {
    background: 'rgba(13, 21, 38, 0.88)',
    border: '1px solid rgba(56, 189, 248, 0.16)',
    borderRadius: '10px',
    padding: '14px 16px',
  };

  const pillBtn = (active: boolean, accent = '#38bdf8'): React.CSSProperties => ({
    padding: '6px 11px',
    borderRadius: '7px',
    fontSize: '11.5px',
    fontWeight: 700,
    cursor: 'pointer',
    border: `1px solid ${active ? accent : 'rgba(148, 163, 184, 0.2)'}`,
    background: active ? `${accent}22` : 'rgba(15, 23, 42, 0.65)',
    color: active ? '#f8fafc' : '#94a3b8',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  });

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 95,
        background:
          'radial-gradient(circle at 12% 0%, rgba(14, 165, 233, 0.12), transparent 42%), radial-gradient(circle at 88% 100%, rgba(99, 102, 241, 0.14), transparent 44%), #050912',
        color: '#f1f5f9',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Top Mission-Control Bar */}
      <header
        style={{
          height: '58px',
          flexShrink: 0,
          borderBottom: '1px solid rgba(56, 189, 248, 0.2)',
          background: 'rgba(8, 13, 25, 0.94)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 18px',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, rgba(14,165,233,0.32), rgba(99,102,241,0.35))',
              border: '1px solid rgba(56, 189, 248, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#38bdf8',
              flexShrink: 0,
            }}
          >
            <ShieldCheck size={18} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '14px', fontWeight: 800, letterSpacing: '0.02em', color: '#f8fafc' }}>
                VOXEL GLOBE ADMIN
              </span>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: '999px',
                  background: 'rgba(16, 185, 129, 0.16)',
                  border: '1px solid rgba(16, 185, 129, 0.45)',
                  color: '#34d399',
                  letterSpacing: '0.06em',
                }}
              >
                LIVE
              </span>
              {overview && (
                <span style={{ fontSize: '11px', color: '#64748b', fontFamily: 'monospace' }}>
                  v{overview.system.apiVersion}
                </span>
              )}
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Verified Google Admin: <strong style={{ color: '#7dd3fc' }}>{currentUser.email}</strong>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <button
            type="button"
            onClick={() => setAutoRefresh((v) => !v)}
            style={pillBtn(autoRefresh, '#10b981')}
            title="Auto-refresh every 30 seconds"
          >
            <Clock size={12} />
            <span>{autoRefresh ? 'Auto 30s' : 'Paused'}</span>
          </button>

          <button
            type="button"
            onClick={refreshActiveTab}
            style={pillBtn(false)}
            title={`Last synced ${formatRelative(new Date(lastUpdated).toISOString())}`}
          >
            <RefreshCw size={12} className={loadingOverview || loadingMod || loadingUsers || loadingContent ? 'vg-spin' : ''} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={onExit}
            style={{
              padding: '7px 12px',
              borderRadius: '7px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
              border: '1px solid rgba(125, 211, 252, 0.45)',
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <ArrowLeft size={13} />
            <span>Back to Globe</span>
          </button>
        </div>
      </header>

      {/* Main Split Body */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: isCompact ? 'column' : 'row', overflow: 'hidden' }}>
        {/* Left Navigation Rail (Horizontal Tab Bar on compact viewports) */}
        <aside
          style={{
            width: isCompact ? '100%' : '218px',
            flexShrink: 0,
            borderRight: isCompact ? 'none' : '1px solid rgba(56, 189, 248, 0.14)',
            borderBottom: isCompact ? '1px solid rgba(56, 189, 248, 0.14)' : 'none',
            background: 'rgba(8, 13, 25, 0.72)',
            padding: isCompact ? '8px 10px' : '14px 10px',
            display: 'flex',
            flexDirection: isCompact ? 'row' : 'column',
            gap: '4px',
            overflowX: isCompact ? 'auto' : 'hidden',
            overflowY: isCompact ? 'hidden' : 'auto',
          }}
        >
          {!isCompact && (
            <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.09em', color: '#64748b', padding: '4px 10px 8px' }}>
              COMMAND CENTER
            </div>
          )}
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                style={{
                  width: isCompact ? 'auto' : '100%',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  padding: isCompact ? '7px 11px' : '9px 11px',
                  borderRadius: '8px',
                  border: active ? '1px solid rgba(56, 189, 248, 0.42)' : '1px solid transparent',
                  background: active ? 'rgba(14, 165, 233, 0.16)' : 'transparent',
                  color: active ? '#f8fafc' : '#94a3b8',
                  fontSize: '12.5px',
                  fontWeight: active ? 700 : 600,
                  cursor: 'pointer',
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                  transition: 'background 0.15s ease',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                  <span style={{ color: active ? '#38bdf8' : '#64748b', display: 'inline-flex' }}>{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    style={{
                      fontSize: '10.5px',
                      fontWeight: 800,
                      padding: '1px 7px',
                      borderRadius: '999px',
                      background: item.id === 'moderation' ? 'rgba(244, 63, 94, 0.22)' : 'rgba(56, 189, 248, 0.14)',
                      border: `1px solid ${item.id === 'moderation' ? 'rgba(244, 63, 94, 0.5)' : 'rgba(56, 189, 248, 0.3)'}`,
                      color: item.id === 'moderation' ? '#fda4af' : '#7dd3fc',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {overview && !isCompact && (
            <div
              style={{
                marginTop: 'auto',
                padding: '12px',
                borderRadius: '9px',
                background: 'rgba(15, 23, 42, 0.72)',
                border: '1px solid rgba(56, 189, 248, 0.14)',
                fontSize: '11px',
                color: '#94a3b8',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#e2e8f0', fontWeight: 700 }}>
                <Server size={12} style={{ color: '#34d399' }} /> System Pulse
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Uptime</span>
                <strong style={{ color: '#e2e8f0', fontFamily: 'monospace' }}>{formatUptime(overview.system.uptimeSec)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>RAM (RSS)</span>
                <strong style={{ color: '#7dd3fc', fontFamily: 'monospace' }}>{overview.system.rssMb} MB</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Postgres DB</span>
                <strong style={{ color: '#c4b5fd', fontFamily: 'monospace' }}>{overview.system.dbSizeMb} MB</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Active Sessions</span>
                <strong style={{ color: '#34d399', fontFamily: 'monospace' }}>{overview.kpis.activeSessions}</strong>
              </div>
            </div>
          )}
        </aside>

        {/* Scrollable Content Viewport */}
        <main style={{ flex: 1, minWidth: 0, overflowY: 'auto', padding: '18px 22px 36px' }}>
          {/* ==================== TAB 1: OVERVIEW ==================== */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '1320px', margin: '0 auto' }}>
              {loadingOverview && !overview ? (
                <div style={{ padding: '60px 0', textAlign: 'center', color: '#94a3b8' }}>
                  <Loader2 size={26} className="vg-spin" style={{ color: '#38bdf8', marginBottom: '10px' }} />
                  <div style={{ fontSize: '13px' }}>Loading live telemetry from PostgreSQL...</div>
                </div>
              ) : overview ? (
                <>
                  {/* 6 KPI Cards */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
                      gap: '12px',
                    }}
                  >
                    {[
                      {
                        label: 'Total Explorers',
                        value: overview.kpis.totalUsers.toLocaleString(),
                        sub: `+${overview.kpis.users24h} today · +${overview.kpis.users7d} (7d)`,
                        icon: <Users size={16} />,
                        accent: '#38bdf8',
                      },
                      {
                        label: 'Active Users (DAU / WAU)',
                        value: `${overview.kpis.dau} / ${overview.kpis.wau}`,
                        sub: `${overview.kpis.activeSessions} live sessions`,
                        icon: <Activity size={16} />,
                        accent: '#34d399',
                      },
                      {
                        label: 'Community Posts & Replies',
                        value: `${overview.kpis.totalPosts} / ${overview.kpis.totalComments}`,
                        sub: `+${overview.kpis.posts24h} posts · +${overview.kpis.comments24h} replies (24h)`,
                        icon: <MessageSquare size={16} />,
                        accent: '#818cf8',
                      },
                      {
                        label: 'Landmark Voxel Reviews',
                        value: overview.kpis.totalReviews.toLocaleString(),
                        sub: `Avg rating ${overview.kpis.avgReviewRating.toFixed(2)} / 5.00`,
                        icon: <Star size={16} />,
                        accent: '#fbbf24',
                      },
                      {
                        label: 'Moderation & Safety',
                        value: `${overview.kpis.reportedTargets} Open`,
                        sub: `${overview.kpis.autoRemovals7d} auto-removed · ${overview.kpis.blockedSubmissions7d} blocked (7d)`,
                        icon: <ShieldAlert size={16} />,
                        accent: overview.kpis.reportedTargets > 0 ? '#fb7185' : '#34d399',
                      },
                      {
                        label: 'Global XP & Badges',
                        value: `${overview.kpis.totalXpAwarded.toLocaleString()} XP`,
                        sub: `${overview.kpis.totalBadgesUnlocked.toLocaleString()} badges · ${overview.kpis.totalMemberships} hub joins`,
                        icon: <Zap size={16} />,
                        accent: '#f59e0b',
                      },
                    ].map((kpi) => (
                      <div key={kpi.label} style={{ ...cardStyle, borderTop: `2px solid ${kpi.accent}` }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {kpi.label}
                          </span>
                          <span style={{ color: kpi.accent }}>{kpi.icon}</span>
                        </div>
                        <div style={{ fontSize: '22px', fontWeight: 800, color: '#f8fafc', fontVariantNumeric: 'tabular-nums' }}>
                          {kpi.value}
                        </div>
                        <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>{kpi.sub}</div>
                      </div>
                    ))}
                  </div>

                  {/* 14-Day Growth Chart + Auth / Moderation Split */}
                  <div style={{ display: 'grid', gridTemplateColumns: isCompact ? '1fr' : 'minmax(0, 2fr) minmax(280px, 1fr)', gap: '14px' }}>
                    <div style={cardStyle}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '13px', fontWeight: 700 }}>
                          <TrendingUp size={15} style={{ color: '#38bdf8' }} />
                          <span>14-Day Activity Breakdown</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '11px', color: '#94a3b8' }}>
                          <span><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: '#38bdf8', marginRight: 5 }} />Signups</span>
                          <span><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: '#818cf8', marginRight: 5 }} />Posts</span>
                          <span><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: '#34d399', marginRight: 5 }} />Comments</span>
                          <span><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: '#fbbf24', marginRight: 5 }} />Reviews</span>
                        </div>
                      </div>

                      <div style={{ position: 'relative', height: '190px', display: 'flex', alignItems: 'flex-end', gap: '6px', paddingTop: '24px' }}>
                        {overview.series.map((d, idx) => {
                          const total = d.users + d.posts + d.comments + d.reviews;
                          const hPct = (v: number) => `${Math.round((v / maxChartVal) * 145)}px`;
                          const isHovered = hoveredDayIdx === idx;
                          return (
                            <div
                              key={d.day}
                              onMouseEnter={() => setHoveredDayIdx(idx)}
                              onMouseLeave={() => setHoveredDayIdx(null)}
                              style={{
                                flex: 1,
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'flex-end',
                                alignItems: 'center',
                                cursor: 'pointer',
                                position: 'relative',
                              }}
                            >
                              {isHovered && (
                                <div
                                  style={{
                                    position: 'absolute',
                                    top: '-4px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    background: 'rgba(5, 9, 18, 0.96)',
                                    border: '1px solid rgba(56, 189, 248, 0.45)',
                                    borderRadius: '7px',
                                    padding: '6px 9px',
                                    fontSize: '10.5px',
                                    whiteSpace: 'nowrap',
                                    zIndex: 10,
                                    pointerEvents: 'none',
                                    boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
                                  }}
                                >
                                  <div style={{ fontWeight: 800, color: '#f8fafc', marginBottom: '2px' }}>{d.day} ({total})</div>
                                  <div style={{ color: '#38bdf8' }}>Signups: {d.users}</div>
                                  <div style={{ color: '#818cf8' }}>Posts: {d.posts}</div>
                                  <div style={{ color: '#34d399' }}>Comments: {d.comments}</div>
                                  <div style={{ color: '#fbbf24' }}>Reviews: {d.reviews}</div>
                                </div>
                              )}
                              <div
                                style={{
                                  width: '100%',
                                  maxWidth: '28px',
                                  display: 'flex',
                                  flexDirection: 'column-reverse',
                                  borderRadius: '4px 4px 0 0',
                                  overflow: 'hidden',
                                  background: total === 0 ? 'rgba(148,163,184,0.08)' : 'transparent',
                                  minHeight: '3px',
                                  outline: isHovered ? '1px solid rgba(125, 211, 252, 0.8)' : 'none',
                                }}
                              >
                                {d.users > 0 && <div style={{ height: hPct(d.users), background: '#38bdf8' }} />}
                                {d.posts > 0 && <div style={{ height: hPct(d.posts), background: '#818cf8' }} />}
                                {d.comments > 0 && <div style={{ height: hPct(d.comments), background: '#34d399' }} />}
                                {d.reviews > 0 && <div style={{ height: hPct(d.reviews), background: '#fbbf24' }} />}
                              </div>
                              <span style={{ fontSize: '9.5px', color: isHovered ? '#e2e8f0' : '#64748b', marginTop: '6px', fontFamily: 'monospace' }}>
                                {formatShortDay(d.day)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Auth Split + System Health */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <div style={cardStyle}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '13px', fontWeight: 700, marginBottom: '10px' }}>
                          <UserCheck size={15} style={{ color: '#34d399' }} />
                          <span>Account Health & Auth Split</span>
                        </div>
                        {(() => {
                          const total = Math.max(1, overview.kpis.totalUsers);
                          const gPct = Math.round((overview.kpis.googleUsers / total) * 100);
                          return (
                            <>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', marginBottom: '5px' }}>
                                <span style={{ color: '#7dd3fc' }}>Google OAuth: {overview.kpis.googleUsers} ({gPct}%)</span>
                                <span style={{ color: '#94a3b8' }}>Email: {overview.kpis.emailUsers}</span>
                              </div>
                              <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(148,163,184,0.16)', overflow: 'hidden', display: 'flex' }}>
                                <div style={{ width: `${gPct}%`, background: 'linear-gradient(90deg, #0ea5e9, #6366f1)' }} />
                              </div>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '12px', fontSize: '11.5px' }}>
                                <div style={{ padding: '7px 9px', borderRadius: '7px', background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.28)' }}>
                                  <div style={{ color: '#fda4af', fontWeight: 800, fontSize: '15px' }}>{overview.kpis.bannedUsers}</div>
                                  <div style={{ color: '#94a3b8', fontSize: '10.5px' }}>Suspended Accounts</div>
                                </div>
                                <div style={{ padding: '7px 9px', borderRadius: '7px', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.28)' }}>
                                  <div style={{ color: '#fcd34d', fontWeight: 800, fontSize: '15px' }}>{overview.kpis.mutedUsers}</div>
                                  <div style={{ color: '#94a3b8', fontSize: '10.5px' }}>Currently Muted</div>
                                </div>
                              </div>
                            </>
                          );
                        })()}
                      </div>

                      <div style={cardStyle}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '13px', fontWeight: 700, marginBottom: '8px' }}>
                          <Cpu size={15} style={{ color: '#a78bfa' }} />
                          <span>Server & DB Telemetry</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '7px', fontSize: '11.5px' }}>
                          <div><span style={{ color: '#64748b' }}>Node:</span> <strong style={{ fontFamily: 'monospace' }}>{overview.system.nodeVersion}</strong></div>
                          <div><span style={{ color: '#64748b' }}>Host:</span> <strong style={{ fontFamily: 'monospace' }}>{overview.system.platform}</strong></div>
                          <div><span style={{ color: '#64748b' }}>Heap:</span> <strong style={{ fontFamily: 'monospace' }}>{overview.system.heapUsedMb}/{overview.system.heapTotalMb} MB</strong></div>
                          <div><span style={{ color: '#64748b' }}>PG Conns:</span> <strong style={{ fontFamily: 'monospace' }}>{overview.system.dbConnections} (pool {overview.system.poolTotal})</strong></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom 3-column Grid: XP Economy, Top Hubs, Live Stream */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '14px' }}>
                    {/* XP Economy */}
                    <div style={cardStyle}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '13px', fontWeight: 700, marginBottom: '10px' }}>
                        <Sparkles size={15} style={{ color: '#fbbf24' }} />
                        <span>XP Economy by Source</span>
                      </div>
                      {overview.xpSources.length === 0 ? (
                        <div style={{ fontSize: '12px', color: '#64748b' }}>No XP events recorded yet.</div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {overview.xpSources.slice(0, 8).map((s) => (
                            <div key={s.source}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', marginBottom: '3px' }}>
                                <span style={{ color: '#e2e8f0' }}>{formatXpSource(s.source)}</span>
                                <span style={{ color: '#fbbf24', fontFamily: 'monospace', fontWeight: 700 }}>
                                  {s.totalXp.toLocaleString()} XP <span style={{ color: '#64748b' }}>({s.events})</span>
                                </span>
                              </div>
                              <div style={{ height: '5px', borderRadius: '999px', background: 'rgba(148,163,184,0.14)', overflow: 'hidden' }}>
                                <div
                                  style={{
                                    width: `${Math.max(4, Math.round((s.totalXp / maxXpSource) * 100))}%`,
                                    height: '100%',
                                    background: 'linear-gradient(90deg, #f59e0b, #38bdf8)',
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Top G/ Communities */}
                    <div style={cardStyle}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '13px', fontWeight: 700 }}>
                          <Globe2 size={15} style={{ color: '#38bdf8' }} />
                          <span>Top G/ Communities</span>
                        </div>
                        <button type="button" onClick={() => setActiveTab('communities')} style={{ ...pillBtn(false), padding: '3px 8px', fontSize: '10.5px' }}>
                          View All
                        </button>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {overview.topCommunities.slice(0, 7).map((c) => {
                          const geo = getGeoCommunityById(c.countryId);
                          return (
                            <div
                              key={c.countryId}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '6px 8px',
                                borderRadius: '7px',
                                background: 'rgba(15, 23, 42, 0.55)',
                                fontSize: '12px',
                              }}
                            >
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontWeight: 600 }}>
                                <span>{geo.flag}</span>
                                <span>{geo.displayTag}</span>
                              </span>
                              <span style={{ fontSize: '11px', color: '#94a3b8', fontFamily: 'monospace' }}>
                                <strong style={{ color: '#7dd3fc' }}>{c.postCount}</strong> posts ·{' '}
                                <strong style={{ color: '#34d399' }}>{c.memberCount}</strong> members
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Live Activity Feed */}
                    <div style={cardStyle}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '13px', fontWeight: 700, marginBottom: '10px' }}>
                        <Activity size={15} style={{ color: '#34d399' }} />
                        <span>Live Activity Stream</span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', maxHeight: '260px', overflowY: 'auto' }}>
                        {overview.recentActivity.map((ev) => {
                          const badgeColor =
                            ev.kind === 'signup'
                              ? '#38bdf8'
                              : ev.kind === 'post'
                                ? '#818cf8'
                                : ev.kind === 'review'
                                  ? '#fbbf24'
                                  : '#fb7185';
                          return (
                            <div
                              key={`${ev.kind}-${ev.id}-${ev.createdAt}`}
                              style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                justifyContent: 'space-between',
                                gap: '8px',
                                fontSize: '11.5px',
                                paddingBottom: '6px',
                                borderBottom: '1px solid rgba(148,163,184,0.08)',
                              }}
                            >
                              <div style={{ minWidth: 0 }}>
                                <span
                                  style={{
                                    display: 'inline-block',
                                    fontSize: '9.5px',
                                    fontWeight: 800,
                                    textTransform: 'uppercase',
                                    padding: '1px 5px',
                                    borderRadius: '4px',
                                    background: `${badgeColor}22`,
                                    color: badgeColor,
                                    marginRight: '6px',
                                  }}
                                >
                                  {ev.kind}
                                </span>
                                <span style={{ color: '#e2e8f0' }}>{ev.label}</span>
                                <div style={{ fontSize: '10.5px', color: '#64748b', marginTop: '2px' }}>{ev.actor}</div>
                              </div>
                              <span style={{ fontSize: '10.5px', color: '#64748b', whiteSpace: 'nowrap' }}>
                                {formatRelative(ev.createdAt)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          )}

          {/* ==================== TAB 2: MODERATION ==================== */}
          {activeTab === 'moderation' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '1320px', margin: '0 auto' }}>
              {/* Hidden Auto-Moderation Rules Readout (Admin-Only) */}
              {overview && (
                <div
                  style={{
                    ...cardStyle,
                    background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(49, 17, 44, 0.45))',
                    border: '1px solid rgba(251, 113, 133, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '13px', fontWeight: 800, color: '#fda4af' }}>
                      <Shield size={15} /> Active Hidden Auto-Moderation Policy (Admin View Only)
                    </div>
                    <div style={{ fontSize: '11.5px', color: '#cbd5e1', marginTop: '4px' }}>
                      Exact numeric thresholds are hidden from public UI &amp; API responses. Active server rules:
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', fontSize: '11.5px', fontFamily: 'monospace' }}>
                    <span style={{ padding: '5px 10px', borderRadius: '7px', background: 'rgba(244,63,94,0.16)', border: '1px solid rgba(244,63,94,0.4)', color: '#fda4af' }}>
                      Downvote Remove: &le; {overview.system.moderationRules.downvoteAutoRemove}
                    </span>
                    <span style={{ padding: '5px 10px', borderRadius: '7px', background: 'rgba(245,158,11,0.16)', border: '1px solid rgba(245,158,11,0.4)', color: '#fcd34d' }}>
                      Report Remove: &ge; {overview.system.moderationRules.reportAutoRemove} unique
                    </span>
                    <span style={{ padding: '5px 10px', borderRadius: '7px', background: 'rgba(139,92,246,0.16)', border: '1px solid rgba(139,92,246,0.4)', color: '#ddd6fe' }}>
                      24h Cooldown: {overview.system.moderationRules.maxStrikesPer24h} strikes
                    </span>
                  </div>
                </div>
              )}

              {/* Open Reports Queue */}
              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 800 }}>
                    <Flag size={16} style={{ color: '#fb7185' }} />
                    <span>Open Community Reports Queue ({queue.length})</span>
                  </div>
                  {loadingMod && <Loader2 size={15} className="vg-spin" style={{ color: '#38bdf8' }} />}
                </div>

                {queue.length === 0 ? (
                  <div style={{ padding: '28px 16px', textAlign: 'center', color: '#34d399', fontSize: '13px', background: 'rgba(16,185,129,0.06)', borderRadius: '8px', border: '1px dashed rgba(16,185,129,0.3)' }}>
                    <CheckCircle2 size={20} style={{ marginBottom: '6px' }} />
                    <div>All clear — zero pending community reports!</div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {queue.map((item) => {
                      const key = `${item.targetType}:${item.targetId}`;
                      const busy = resolvingKey === key;
                      return (
                        <div
                          key={key}
                          style={{
                            padding: '12px 14px',
                            borderRadius: '9px',
                            background: 'rgba(15, 23, 42, 0.72)',
                            border: '1px solid rgba(251, 113, 133, 0.28)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', fontSize: '11.5px' }}>
                              <span style={{ padding: '2px 7px', borderRadius: '5px', background: 'rgba(244,63,94,0.2)', color: '#fda4af', fontWeight: 800, textTransform: 'uppercase' }}>
                                {item.targetType}
                              </span>
                              <span style={{ padding: '2px 7px', borderRadius: '5px', background: 'rgba(245,158,11,0.2)', color: '#fcd34d', fontWeight: 800 }}>
                                {item.reportCount} report{item.reportCount === 1 ? '' : 's'}
                              </span>
                              <span style={{ color: '#94a3b8' }}>
                                Author: <strong style={{ color: '#e2e8f0' }}>{item.authorHandle}</strong>
                              </span>
                              <span style={{ color: '#64748b' }}>·</span>
                              <span style={{ color: '#94a3b8' }}>Score: <strong style={{ color: item.score < 0 ? '#fb7185' : '#34d399' }}>{item.score}</strong></span>
                              {item.meta && <span style={{ color: '#7dd3fc' }}>· {item.meta}</span>}
                            </div>
                            <span style={{ fontSize: '11px', color: '#64748b' }}>{formatRelative(item.latestReportAt)}</span>
                          </div>

                          <div style={{ fontSize: '12.5px', color: '#f1f5f9', padding: '9px 11px', borderRadius: '7px', background: 'rgba(5, 9, 18, 0.65)', lineHeight: 1.45 }}>
                            {item.preview}
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                            <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                              Reasons: <strong style={{ color: '#fcd34d' }}>{Array.from(new Set(item.reasons)).join(', ')}</strong> · Reporters:{' '}
                              <span style={{ color: '#cbd5e1' }}>{item.reporters.join(', ')}</span>
                              {item.details.length > 0 && (
                                <div style={{ color: '#cbd5e1', marginTop: '3px', fontStyle: 'italic' }}>
                                  Notes: &ldquo;{item.details.join(' | ')}&rdquo;
                                </div>
                              )}
                            </div>

                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleResolveReport(item, 'dismiss')}
                                style={pillBtn(false)}
                              >
                                Dismiss
                              </button>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleResolveReport(item, 'remove')}
                                style={pillBtn(true, '#f59e0b')}
                              >
                                <Trash2 size={12} /> Remove
                              </button>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleResolveReport(item, 'remove_and_mute')}
                                style={pillBtn(true, '#fb923c')}
                              >
                                <VolumeX size={12} /> Remove + Mute 24h
                              </button>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleResolveReport(item, 'remove_and_ban')}
                                style={pillBtn(true, '#f43f5e')}
                              >
                                <Ban size={12} /> Remove + Ban
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Moderation Event History */}
              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
                  <div style={{ fontSize: '14px', fontWeight: 800 }}>Automated &amp; Moderator Action Log ({filteredModLogs.length})</div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {(
                      [
                        ['all', 'All'],
                        ['auto_removed', 'Auto-Removed'],
                        ['blocked_submission', 'Blocked Filter'],
                        ['admin_removed', 'Admin Removed'],
                      ] as const
                    ).map(([id, label]) => (
                      <button key={id} type="button" onClick={() => setModLogFilter(id)} style={pillBtn(modLogFilter === id)}>
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredModLogs.length === 0 ? (
                  <div style={{ fontSize: '12px', color: '#64748b', padding: '14px 0' }}>No moderation events match this filter yet.</div>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                      <thead>
                        <tr style={{ textAlign: 'left', color: '#64748b', borderBottom: '1px solid rgba(148,163,184,0.16)' }}>
                          <th style={{ padding: '7px 8px' }}>Time</th>
                          <th style={{ padding: '7px 8px' }}>Action</th>
                          <th style={{ padding: '7px 8px' }}>Type</th>
                          <th style={{ padding: '7px 8px' }}>Author</th>
                          <th style={{ padding: '7px 8px' }}>Score</th>
                          <th style={{ padding: '7px 8px' }}>Reason</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredModLogs.map((l) => (
                          <tr key={l.id} style={{ borderBottom: '1px solid rgba(148,163,184,0.08)' }}>
                            <td style={{ padding: '8px', color: '#94a3b8', whiteSpace: 'nowrap' }}>{formatRelative(l.createdAt)}</td>
                            <td style={{ padding: '8px' }}>
                              <span
                                style={{
                                  padding: '2px 7px',
                                  borderRadius: '5px',
                                  fontSize: '10.5px',
                                  fontWeight: 700,
                                  background:
                                    l.action === 'auto_removed'
                                      ? 'rgba(244,63,94,0.18)'
                                      : l.action === 'blocked_submission'
                                        ? 'rgba(245,158,11,0.18)'
                                        : 'rgba(139,92,246,0.2)',
                                  color:
                                    l.action === 'auto_removed'
                                      ? '#fda4af'
                                      : l.action === 'blocked_submission'
                                        ? '#fcd34d'
                                        : '#ddd6fe',
                                }}
                              >
                                {l.action}
                              </span>
                            </td>
                            <td style={{ padding: '8px', color: '#cbd5e1', textTransform: 'uppercase', fontSize: '11px' }}>{l.targetType}</td>
                            <td style={{ padding: '8px', color: '#7dd3fc' }}>{l.authorHandle ?? '—'}</td>
                            <td style={{ padding: '8px', fontFamily: 'monospace', color: '#94a3b8' }}>{l.scoreAtAction ?? '—'}</td>
                            <td style={{ padding: '8px', color: '#e2e8f0' }}>{l.reason}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== TAB 2b: FEEDBACK INBOX ==================== */}
          {activeTab === 'feedback' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '1320px', margin: '0 auto' }}>
              <div style={{ ...cardStyle, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  {(
                    [
                      ['all', 'All Status'],
                      ['open', 'Open'],
                      ['reviewed', 'Reviewed'],
                      ['resolved', 'Resolved'],
                    ] as const
                  ).map(([id, label]) => (
                    <button key={id} type="button" onClick={() => setFeedbackStatusFilter(id)} style={pillBtn(feedbackStatusFilter === id)}>
                      {label}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  {(
                    [
                      ['all', 'All Categories'],
                      ['bug', 'Bugs'],
                      ['landmark_request', 'Landmark Requests'],
                      ['feature', 'Feature Ideas'],
                      ['other', 'Other'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setFeedbackCatFilter(id)}
                      style={pillBtn(feedbackCatFilter === id, '#a78bfa')}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div style={cardStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 800 }}>
                    <Inbox size={16} style={{ color: '#38bdf8' }} />
                    <span>User Feedback &amp; Bug Reports ({feedbackItems.length})</span>
                  </div>
                  {loadingFeedback && <Loader2 size={14} className="vg-spin" style={{ color: '#38bdf8' }} />}
                </div>

                {feedbackItems.length === 0 ? (
                  <div style={{ padding: '28px 16px', textAlign: 'center', color: '#94a3b8', fontSize: '13px' }}>
                    No feedback items match this filter yet.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {feedbackItems.map((fb) => {
                      const busy = busyFeedbackId === fb.id;
                      const catColor =
                        fb.category === 'bug'
                          ? '#fb7185'
                          : fb.category === 'landmark_request'
                            ? '#fbbf24'
                            : fb.category === 'feature'
                              ? '#38bdf8'
                              : '#a78bfa';
                      const statusColor =
                        fb.status === 'open' ? '#fbbf24' : fb.status === 'reviewed' ? '#38bdf8' : '#34d399';
                      const draft = feedbackNoteDrafts[fb.id] ?? fb.adminNote ?? '';
                      return (
                        <div
                          key={fb.id}
                          style={{
                            padding: '12px 14px',
                            borderRadius: '9px',
                            background: 'rgba(15, 23, 42, 0.72)',
                            border: `1px solid ${fb.status === 'open' ? 'rgba(56, 189, 248, 0.3)' : 'rgba(148, 163, 184, 0.14)'}`,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', fontSize: '11.5px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
                              <span style={{ padding: '2px 7px', borderRadius: '5px', background: `${catColor}22`, color: catColor, fontWeight: 800, textTransform: 'uppercase', fontSize: '10.5px' }}>
                                {fb.category.replace('_', ' ')}
                              </span>
                              <span style={{ padding: '2px 7px', borderRadius: '5px', background: `${statusColor}22`, color: statusColor, fontWeight: 800, textTransform: 'uppercase', fontSize: '10.5px' }}>
                                {fb.status}
                              </span>
                              <strong style={{ color: '#e2e8f0' }}>{fb.authorHandle}</strong>
                              {fb.authorEmail && <span style={{ color: '#94a3b8' }}>({fb.authorEmail})</span>}
                              {fb.pageUrl && <span style={{ color: '#64748b', fontFamily: 'monospace' }}>· {fb.pageUrl}</span>}
                            </div>
                            <span style={{ color: '#64748b', fontSize: '11px' }}>{formatRelative(fb.createdAt)}</span>
                          </div>

                          <div style={{ fontSize: '12.5px', color: '#f1f5f9', padding: '9px 11px', borderRadius: '7px', background: 'rgba(5, 9, 18, 0.65)', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
                            {fb.message}
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                            <div style={{ display: 'flex', gap: '6px', flex: '1 1 260px', maxWidth: '460px' }}>
                              <input
                                type="text"
                                value={draft}
                                onChange={(e) => setFeedbackNoteDrafts((prev) => ({ ...prev, [fb.id]: e.target.value }))}
                                placeholder="Private admin note..."
                                style={{
                                  flex: 1,
                                  padding: '5px 9px',
                                  borderRadius: '6px',
                                  background: '#050912',
                                  border: '1px solid rgba(148,163,184,0.22)',
                                  color: '#e2e8f0',
                                  fontSize: '11.5px',
                                }}
                              />
                              <button
                                type="button"
                                disabled={busy}
                                onClick={async () => {
                                  setBusyFeedbackId(fb.id);
                                  try {
                                    await adminUpdateFeedback(fb.id, { adminNote: draft });
                                    showToast('ok', 'Saved admin note.');
                                    await loadFeedback();
                                  } catch (err) {
                                    handleApiError(err, 'Could not save note.');
                                  } finally {
                                    setBusyFeedbackId(null);
                                  }
                                }}
                                style={pillBtn(false)}
                              >
                                Save Note
                              </button>
                            </div>

                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                              {fb.status !== 'reviewed' && (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={async () => {
                                    setBusyFeedbackId(fb.id);
                                    try {
                                      await adminUpdateFeedback(fb.id, { status: 'reviewed' });
                                      showToast('ok', 'Marked as reviewed.');
                                      await Promise.all([loadFeedback(), loadOverview()]);
                                    } catch (err) {
                                      handleApiError(err, 'Could not update status.');
                                    } finally {
                                      setBusyFeedbackId(null);
                                    }
                                  }}
                                  style={pillBtn(true, '#38bdf8')}
                                >
                                  Mark Reviewed
                                </button>
                              )}
                              {fb.status !== 'resolved' ? (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={async () => {
                                    setBusyFeedbackId(fb.id);
                                    try {
                                      await adminUpdateFeedback(fb.id, { status: 'resolved' });
                                      showToast('ok', 'Marked as resolved.');
                                      await Promise.all([loadFeedback(), loadOverview()]);
                                    } catch (err) {
                                      handleApiError(err, 'Could not resolve feedback.');
                                    } finally {
                                      setBusyFeedbackId(null);
                                    }
                                  }}
                                  style={pillBtn(true, '#10b981')}
                                >
                                  <CheckCircle2 size={12} /> Resolve
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={async () => {
                                    setBusyFeedbackId(fb.id);
                                    try {
                                      await adminUpdateFeedback(fb.id, { status: 'open' });
                                      showToast('ok', 'Reopened feedback.');
                                      await Promise.all([loadFeedback(), loadOverview()]);
                                    } catch (err) {
                                      handleApiError(err, 'Could not reopen feedback.');
                                    } finally {
                                      setBusyFeedbackId(null);
                                    }
                                  }}
                                  style={pillBtn(false)}
                                >
                                  Reopen
                                </button>
                              )}
                              <button
                                type="button"
                                disabled={busy}
                                onClick={async () => {
                                  if (!window.confirm('Delete this feedback entry?')) return;
                                  setBusyFeedbackId(fb.id);
                                  try {
                                    await adminDeleteFeedback(fb.id);
                                    showToast('ok', 'Feedback deleted.');
                                    await Promise.all([loadFeedback(), loadOverview()]);
                                  } catch (err) {
                                    handleApiError(err, 'Could not delete feedback.');
                                  } finally {
                                    setBusyFeedbackId(null);
                                  }
                                }}
                                style={pillBtn(true, '#f43f5e')}
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== TAB 3: USERS ==================== */}
          {activeTab === 'users' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '1320px', margin: '0 auto' }}>
              <div style={{ ...cardStyle, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', flex: 1 }}>
                  <div style={{ position: 'relative', minWidth: '220px', flex: '1 1 240px', maxWidth: '340px' }}>
                    <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                    <input
                      type="text"
                      value={userSearch}
                      onChange={(e) => {
                        setUserSearch(e.target.value);
                        setUserPage(1);
                      }}
                      placeholder="Search username, display name, email..."
                      style={{
                        width: '100%',
                        padding: '7px 10px 7px 32px',
                        borderRadius: '7px',
                        border: '1px solid rgba(148,163,184,0.25)',
                        background: 'rgba(5,9,18,0.8)',
                        color: '#f8fafc',
                        fontSize: '12px',
                        outline: 'none',
                      }}
                    />
                  </div>
                  {(
                    [
                      ['all', 'All'],
                      ['google', 'Google'],
                      ['active7d', 'Active 7d'],
                      ['muted', 'Muted'],
                      ['banned', 'Suspended'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setUserFilter(id);
                        setUserPage(1);
                      }}
                      style={pillBtn(userFilter === id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <select
                    value={userSort}
                    onChange={(e) => {
                      setUserSort(e.target.value as typeof userSort);
                      setUserPage(1);
                    }}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '7px',
                      background: 'rgba(5,9,18,0.85)',
                      border: '1px solid rgba(148,163,184,0.25)',
                      color: '#e2e8f0',
                      fontSize: '12px',
                    }}
                  >
                    <option value="newest">Sort: Newest</option>
                    <option value="xp">Sort: Highest XP</option>
                    <option value="badges">Sort: Most Badges</option>
                    <option value="last_seen">Sort: Last Active</option>
                  </select>

                  <a
                    href="/api/admin/export/users.csv"
                    style={{ ...pillBtn(false), textDecoration: 'none', color: '#7dd3fc', borderColor: 'rgba(56,189,248,0.35)' }}
                  >
                    <Download size={13} /> Export CSV
                  </a>
                </div>
              </div>

              <div style={cardStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', fontSize: '12px', color: '#94a3b8' }}>
                  <span>Showing {users.length} of {usersTotal.toLocaleString()} explorers</span>
                  {loadingUsers && <Loader2 size={14} className="vg-spin" style={{ color: '#38bdf8' }} />}
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                    <thead>
                      <tr style={{ textAlign: 'left', color: '#64748b', borderBottom: '1px solid rgba(148,163,184,0.16)' }}>
                        <th style={{ padding: '8px' }}>Explorer</th>
                        <th style={{ padding: '8px' }}>Email &amp; Status</th>
                        <th style={{ padding: '8px' }}>XP / Badges</th>
                        <th style={{ padding: '8px' }}>Activity</th>
                        <th style={{ padding: '8px' }}>Joined / Seen</th>
                        <th style={{ padding: '8px', textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => {
                        const isMuted = Boolean(u.mutedUntil && Date.parse(u.mutedUntil) > Date.now());
                        return (
                          <tr key={u.id} style={{ borderBottom: '1px solid rgba(148,163,184,0.08)' }}>
                            <td style={{ padding: '9px 8px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                                <VoxelAvatar
                                  config={u.avatarConfig}
                                  photoUrl={u.avatarUrl}
                                  seed={u.username}
                                  borderColor={u.avatarColor}
                                  size={30}
                                />
                                <div>
                                  <div style={{ fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <span>{u.homeFlag}</span>
                                    <span>{u.displayName}</span>
                                  </div>
                                  <div style={{ fontSize: '11px', color: '#7dd3fc' }}>@{u.username}</div>
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: '9px 8px' }}>
                              <div style={{ color: '#cbd5e1', fontSize: '11.5px' }}>{u.email}</div>
                              <div style={{ display: 'flex', gap: '4px', marginTop: '4px', flexWrap: 'wrap' }}>
                                {u.isAdmin && (
                                  <span style={{ fontSize: '9.5px', fontWeight: 800, padding: '1px 6px', borderRadius: '4px', background: 'rgba(16,185,129,0.2)', color: '#34d399' }}>
                                    ADMIN
                                  </span>
                                )}
                                {u.hasGoogle && (
                                  <span style={{ fontSize: '9.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '4px', background: 'rgba(56,189,248,0.16)', color: '#7dd3fc' }}>
                                    GOOGLE
                                  </span>
                                )}
                                {u.isBanned && (
                                  <span style={{ fontSize: '9.5px', fontWeight: 800, padding: '1px 6px', borderRadius: '4px', background: 'rgba(244,63,94,0.22)', color: '#fda4af' }}>
                                    SUSPENDED
                                  </span>
                                )}
                                {isMuted && (
                                  <span style={{ fontSize: '9.5px', fontWeight: 800, padding: '1px 6px', borderRadius: '4px', background: 'rgba(245,158,11,0.22)', color: '#fcd34d' }}>
                                    MUTED
                                  </span>
                                )}
                                {u.strikeCount > 0 && (
                                  <span style={{ fontSize: '9.5px', fontWeight: 700, padding: '1px 6px', borderRadius: '4px', background: 'rgba(251,113,133,0.16)', color: '#fb7185' }}>
                                    {u.strikeCount} strike{u.strikeCount === 1 ? '' : 's'}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td style={{ padding: '9px 8px', fontFamily: 'monospace' }}>
                              <div style={{ color: '#fbbf24', fontWeight: 700 }}>{u.totalXp.toLocaleString()} XP</div>
                              <div style={{ color: '#94a3b8', fontSize: '11px' }}>{u.unlockedCount} badges</div>
                            </td>
                            <td style={{ padding: '9px 8px', fontSize: '11px', color: '#94a3b8' }}>
                              <div>{u.postCount} posts · {u.commentCount} replies</div>
                              <div>{u.reviewCount} reviews · {u.activeSessions} session{u.activeSessions === 1 ? '' : 's'}</div>
                            </td>
                            <td style={{ padding: '9px 8px', fontSize: '11px', color: '#94a3b8' }}>
                              <div>Joined {formatRelative(u.createdAt)}</div>
                              <div style={{ color: '#64748b' }}>Seen {formatRelative(u.lastSeenAt)}</div>
                            </td>
                            <td style={{ padding: '9px 8px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                              <button
                                type="button"
                                onClick={() => onOpenProfile(u.username)}
                                style={{ ...pillBtn(false), marginRight: '6px', padding: '5px 8px' }}
                                title="Open public explorer profile"
                              >
                                <ExternalLink size={12} />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setManagedUser(u);
                                  setBanReasonInput(u.bannedReason || '');
                                }}
                                style={pillBtn(true, '#38bdf8')}
                              >
                                Manage
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {usersTotal > 20 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                    <button type="button" disabled={userPage <= 1} onClick={() => setUserPage((p) => Math.max(1, p - 1))} style={pillBtn(false)}>
                      Previous
                    </button>
                    <span style={{ fontSize: '11.5px', color: '#94a3b8' }}>
                      Page {userPage} of {Math.ceil(usersTotal / 20)}
                    </span>
                    <button
                      type="button"
                      disabled={userPage * 20 >= usersTotal}
                      onClick={() => setUserPage((p) => p + 1)}
                      style={pillBtn(false)}
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== TAB 4: CONTENT EXPLORER ==================== */}
          {activeTab === 'content' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '1320px', margin: '0 auto' }}>
              <div style={{ ...cardStyle, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  {(
                    [
                      ['posts', 'Posts'],
                      ['comments', 'Comments'],
                      ['reviews', 'Landmark Reviews'],
                    ] as const
                  ).map(([t, label]) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setContentType(t);
                        setContentPage(1);
                      }}
                      style={pillBtn(contentType === t)}
                    >
                      {label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setContentReportedOnly((v) => !v);
                      setContentPage(1);
                    }}
                    style={pillBtn(contentReportedOnly, '#fb7185')}
                  >
                    <Flag size={12} /> Reported Only
                  </button>
                </div>

                <div style={{ position: 'relative', minWidth: '220px', flex: '0 1 320px' }}>
                  <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                  <input
                    type="text"
                    value={contentSearch}
                    onChange={(e) => {
                      setContentSearch(e.target.value);
                      setContentPage(1);
                    }}
                    placeholder={`Search ${contentType}...`}
                    style={{
                      width: '100%',
                      padding: '7px 10px 7px 32px',
                      borderRadius: '7px',
                      border: '1px solid rgba(148,163,184,0.25)',
                      background: 'rgba(5,9,18,0.8)',
                      color: '#f8fafc',
                      fontSize: '12px',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              <div style={cardStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', fontSize: '12px', color: '#94a3b8' }}>
                  <span>Showing {contentItems.length} of {contentTotal.toLocaleString()} {contentType}</span>
                  {loadingContent && <Loader2 size={14} className="vg-spin" style={{ color: '#38bdf8' }} />}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {contentItems.map((raw) => {
                    if (contentType === 'posts') {
                      const p = raw as AdminContentPost;
                      return (
                        <div
                          key={p.id}
                          style={{
                            padding: '11px 13px',
                            borderRadius: '8px',
                            background: 'rgba(15, 23, 42, 0.65)',
                            border: `1px solid ${p.reportCount > 0 ? 'rgba(244,63,94,0.4)' : 'rgba(148,163,184,0.14)'}`,
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '12px',
                            alignItems: 'flex-start',
                          }}
                        >
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div style={{ display: 'flex', gap: '7px', alignItems: 'center', flexWrap: 'wrap', fontSize: '11px', color: '#94a3b8' }}>
                              <strong style={{ color: '#7dd3fc' }}>{p.countryFlag} {p.countryName}</strong>
                              <span>·</span>
                              <span>{p.authorHandle}</span>
                              <span>·</span>
                              <span style={{ color: '#c4b5fd' }}>{p.flair}</span>
                              <span>·</span>
                              <span style={{ color: p.score < 0 ? '#fb7185' : '#34d399', fontFamily: 'monospace' }}>score {p.score}</span>
                              <span>· {p.commentCount} replies</span>
                              {p.reportCount > 0 && (
                                <span style={{ color: '#fda4af', fontWeight: 800 }}>· {p.reportCount} report(s)</span>
                              )}
                              <span>· {formatRelative(p.createdAt)}</span>
                            </div>
                            {p.title && <div style={{ fontSize: '13px', fontWeight: 700, color: '#f8fafc', marginTop: '4px' }}>{p.title}</div>}
                            <div style={{ fontSize: '12px', color: '#cbd5e1', marginTop: '3px', lineHeight: 1.45 }}>
                              {p.note.slice(0, 260)}{p.note.length > 260 ? '…' : ''}
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={deletingContentId === p.id}
                            onClick={() => handleDeleteContent('post', p.id)}
                            style={pillBtn(true, '#f43f5e')}
                          >
                            <Trash2 size={12} /> Delete
                          </button>
                        </div>
                      );
                    }

                    if (contentType === 'comments') {
                      const c = raw as AdminContentComment;
                      return (
                        <div
                          key={c.id}
                          style={{
                            padding: '10px 13px',
                            borderRadius: '8px',
                            background: 'rgba(15, 23, 42, 0.65)',
                            border: `1px solid ${c.reportCount > 0 ? 'rgba(244,63,94,0.4)' : 'rgba(148,163,184,0.14)'}`,
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '12px',
                            alignItems: 'flex-start',
                          }}
                        >
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div style={{ display: 'flex', gap: '7px', alignItems: 'center', flexWrap: 'wrap', fontSize: '11px', color: '#94a3b8' }}>
                              <strong style={{ color: '#7dd3fc' }}>{c.authorHandle}</strong>
                              <span>on {c.countryFlag} {c.postTitle}</span>
                              <span style={{ color: c.score < 0 ? '#fb7185' : '#34d399', fontFamily: 'monospace' }}>· score {c.score}</span>
                              {c.isDeleted && <span style={{ color: '#fb7185' }}>· [deleted]</span>}
                              {c.reportCount > 0 && <span style={{ color: '#fda4af', fontWeight: 800 }}>· {c.reportCount} report(s)</span>}
                              <span>· {formatRelative(c.createdAt)}</span>
                            </div>
                            <div style={{ fontSize: '12px', color: c.isDeleted ? '#64748b' : '#e2e8f0', marginTop: '4px', lineHeight: 1.45 }}>
                              {c.body}
                            </div>
                          </div>
                          {!c.isDeleted && (
                            <button
                              type="button"
                              disabled={deletingContentId === c.id}
                              onClick={() => handleDeleteContent('comment', c.id)}
                              style={pillBtn(true, '#f43f5e')}
                            >
                              <Trash2 size={12} /> Remove
                            </button>
                          )}
                        </div>
                      );
                    }

                    const r = raw as AdminContentReview;
                    const mon = MONUMENTS_BY_ID[r.monumentId];
                    return (
                      <div
                        key={r.id}
                        style={{
                          padding: '10px 13px',
                          borderRadius: '8px',
                          background: 'rgba(15, 23, 42, 0.65)',
                          border: `1px solid ${r.reportCount > 0 ? 'rgba(244,63,94,0.4)' : 'rgba(148,163,184,0.14)'}`,
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '12px',
                          alignItems: 'flex-start',
                        }}
                      >
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div style={{ display: 'flex', gap: '7px', alignItems: 'center', flexWrap: 'wrap', fontSize: '11px', color: '#94a3b8' }}>
                            <strong style={{ color: '#fbbf24' }}>{r.rating}/5 Cubes</strong>
                            <span>·</span>
                            <strong style={{ color: '#f8fafc' }}>{mon ? mon.name : r.monumentId}</strong>
                            <span>· {r.authorHandle}</span>
                            <span style={{ color: r.score < 0 ? '#fb7185' : '#34d399', fontFamily: 'monospace' }}>· score {r.score}</span>
                            {r.reportCount > 0 && <span style={{ color: '#fda4af', fontWeight: 800 }}>· {r.reportCount} report(s)</span>}
                            <span>· {formatRelative(r.createdAt)}</span>
                          </div>
                          <div style={{ fontSize: '12px', color: '#e2e8f0', marginTop: '4px', lineHeight: 1.45 }}>{r.body}</div>
                        </div>
                        <button
                          type="button"
                          disabled={deletingContentId === r.id}
                          onClick={() => handleDeleteContent('review', r.id)}
                          style={pillBtn(true, '#f43f5e')}
                        >
                          <Trash2 size={12} /> Delete
                        </button>
                      </div>
                    );
                  })}
                </div>

                {contentTotal > 20 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                    <button type="button" disabled={contentPage <= 1} onClick={() => setContentPage((p) => Math.max(1, p - 1))} style={pillBtn(false)}>
                      Previous
                    </button>
                    <span style={{ fontSize: '11.5px', color: '#94a3b8' }}>
                      Page {contentPage} of {Math.ceil(contentTotal / 20)}
                    </span>
                    <button
                      type="button"
                      disabled={contentPage * 20 >= contentTotal}
                      onClick={() => setContentPage((p) => p + 1)}
                      style={pillBtn(false)}
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== TAB 5: COMMUNITIES & LANDMARKS ==================== */}
          {activeTab === 'communities' && (
            <div style={{ display: 'grid', gridTemplateColumns: isCompact ? '1fr' : 'minmax(0, 1.5fr) minmax(300px, 1fr)', gap: '16px', maxWidth: '1320px', margin: '0 auto' }}>
              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 800 }}>
                    <Globe2 size={16} style={{ color: '#38bdf8' }} />
                    <span>Active G/ Country Communities ({communities.length})</span>
                  </div>
                  {loadingCommunities && <Loader2 size={14} className="vg-spin" style={{ color: '#38bdf8' }} />}
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                    <thead>
                      <tr style={{ textAlign: 'left', color: '#64748b', borderBottom: '1px solid rgba(148,163,184,0.16)' }}>
                        <th style={{ padding: '7px 8px' }}>Community</th>
                        <th style={{ padding: '7px 8px' }}>Members</th>
                        <th style={{ padding: '7px 8px' }}>Posts</th>
                        <th style={{ padding: '7px 8px' }}>Replies</th>
                        <th style={{ padding: '7px 8px' }}>Total Score</th>
                        <th style={{ padding: '7px 8px' }}>Last Post</th>
                        <th style={{ padding: '7px 8px' }}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {communities.map((c) => {
                        const geo = getGeoCommunityById(c.countryId);
                        return (
                          <tr key={c.countryId} style={{ borderBottom: '1px solid rgba(148,163,184,0.08)' }}>
                            <td style={{ padding: '8px', fontWeight: 700, color: '#f8fafc' }}>
                              {geo.flag} {geo.displayTag}
                            </td>
                            <td style={{ padding: '8px', fontFamily: 'monospace', color: '#34d399' }}>{c.memberCount}</td>
                            <td style={{ padding: '8px', fontFamily: 'monospace', color: '#7dd3fc' }}>{c.postCount}</td>
                            <td style={{ padding: '8px', fontFamily: 'monospace', color: '#cbd5e1' }}>{c.commentCount}</td>
                            <td style={{ padding: '8px', fontFamily: 'monospace', color: '#fbbf24' }}>{c.totalScore}</td>
                            <td style={{ padding: '8px', color: '#94a3b8', fontSize: '11px' }}>{formatRelative(c.latestAt)}</td>
                            <td style={{ padding: '8px', textAlign: 'right' }}>
                              <button
                                type="button"
                                onClick={() => onOpenCommunity(c.countryId)}
                                style={{ ...pillBtn(false), padding: '4px 8px', fontSize: '10.5px' }}
                              >
                                Open
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 800, marginBottom: '12px' }}>
                  <Star size={16} style={{ color: '#fbbf24' }} />
                  <span>Most Reviewed Landmarks</span>
                </div>
                {!overview?.topLandmarks.length ? (
                  <div style={{ fontSize: '12px', color: '#64748b' }}>No landmark reviews submitted yet.</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {overview.topLandmarks.map((l) => {
                      const mon = MONUMENTS_BY_ID[l.monumentId];
                      return (
                        <div
                          key={l.monumentId}
                          style={{
                            padding: '9px 11px',
                            borderRadius: '8px',
                            background: 'rgba(15, 23, 42, 0.65)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '10px',
                          }}
                        >
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {mon ? mon.name : l.monumentId}
                            </div>
                            <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                              {mon ? `${mon.city}, ${mon.countryName}` : l.monumentId}
                            </div>
                          </div>
                          <div style={{ textAlign: 'right', flexShrink: 0, fontFamily: 'monospace' }}>
                            <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#fbbf24' }}>{l.avgRating.toFixed(1)} / 5</div>
                            <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>{l.reviewCount} review{l.reviewCount === 1 ? '' : 's'}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== TAB 6: SECURITY & AUDIT LOGS ==================== */}
          {activeTab === 'security' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '1320px', margin: '0 auto' }}>
              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 800, marginBottom: '12px', color: '#34d399' }}>
                  <ShieldCheck size={16} />
                  <span>Admin Security Posture</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px', fontSize: '12px' }}>
                  {[
                    {
                      title: 'Strict Google Email Allowlist',
                      desc: `Locked exclusively to: ${overview?.system.adminEmails.join(', ') ?? currentUser.email} (requires verified Google OAuth link in DB).`,
                    },
                    {
                      title: '404 Stealth Gatekeeper',
                      desc: 'Every /api/admin/* endpoint returns HTTP 404 to unauthorized probes, with Cache-Control: no-store and X-Robots-Tag: noindex.',
                    },
                    {
                      title: 'Live DB Re-Verification + CSRF Guard',
                      desc: 'Every admin request re-checks the session & user row in PostgreSQL and enforces same-origin headers on mutating actions.',
                    },
                    {
                      title: 'Code-Split & Stealth Frontend Route',
                      desc: 'Admin UI chunk only downloads for verified admin sessions; non-admins visiting /dashboard silently stay on the globe.',
                    },
                  ].map((s) => (
                    <div key={s.title} style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.24)' }}>
                      <div style={{ fontWeight: 700, color: '#a7f3d0', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Lock size={12} /> {s.title}
                      </div>
                      <div style={{ fontSize: '11.5px', color: '#cbd5e1', lineHeight: 1.45 }}>{s.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 800 }}>
                    <Database size={16} style={{ color: '#818cf8' }} />
                    <span>Admin Audit Trail ({auditLogs.length})</span>
                  </div>
                  <a
                    href="/api/admin/export/users.csv"
                    style={{ ...pillBtn(false), textDecoration: 'none', color: '#7dd3fc' }}
                  >
                    <Download size={12} /> Export Users CSV
                  </a>
                </div>
                {auditLogs.length === 0 ? (
                  <div style={{ fontSize: '12px', color: '#64748b', padding: '12px 0' }}>
                    No admin write actions recorded yet. Every ban, mute, XP change, deletion, and export will be logged here.
                  </div>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                      <thead>
                        <tr style={{ textAlign: 'left', color: '#64748b', borderBottom: '1px solid rgba(148,163,184,0.16)' }}>
                          <th style={{ padding: '7px 8px' }}>Time</th>
                          <th style={{ padding: '7px 8px' }}>Admin</th>
                          <th style={{ padding: '7px 8px' }}>Action</th>
                          <th style={{ padding: '7px 8px' }}>Target</th>
                          <th style={{ padding: '7px 8px' }}>Details</th>
                          <th style={{ padding: '7px 8px' }}>IP</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditLogs.map((a) => (
                          <tr key={a.id} style={{ borderBottom: '1px solid rgba(148,163,184,0.08)' }}>
                            <td style={{ padding: '8px', color: '#94a3b8', whiteSpace: 'nowrap' }}>{formatRelative(a.createdAt)}</td>
                            <td style={{ padding: '8px', color: '#7dd3fc' }}>{a.adminEmail}</td>
                            <td style={{ padding: '8px' }}>
                              <span style={{ padding: '2px 7px', borderRadius: '5px', background: 'rgba(99,102,241,0.2)', color: '#c7d2fe', fontSize: '11px', fontWeight: 700 }}>
                                {a.action}
                              </span>
                            </td>
                            <td style={{ padding: '8px', fontFamily: 'monospace', fontSize: '11px', color: '#cbd5e1' }}>
                              {a.targetType ? `${a.targetType}:${a.targetId.slice(0, 8)}` : '—'}
                            </td>
                            <td style={{ padding: '8px', fontFamily: 'monospace', fontSize: '11px', color: '#94a3b8' }}>
                              {JSON.stringify(a.details)}
                            </td>
                            <td style={{ padding: '8px', fontFamily: 'monospace', fontSize: '11px', color: '#64748b' }}>
                              {a.ipAddress || '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* User Management Modal */}
      {managedUser && (
        <div
          onClick={() => !mutatingUser && setManagedUser(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 110,
            background: 'rgba(3, 6, 14, 0.78)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '480px',
              background: '#0b1222',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              borderRadius: '12px',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <VoxelAvatar
                  config={managedUser.avatarConfig}
                  photoUrl={managedUser.avatarUrl}
                  seed={managedUser.username}
                  borderColor={managedUser.avatarColor}
                  size={38}
                />
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: '#f8fafc' }}>
                    {managedUser.homeFlag} {managedUser.displayName}
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#7dd3fc' }}>
                    @{managedUser.username} · {managedUser.email}
                  </div>
                </div>
              </div>
              <button type="button" onClick={() => setManagedUser(null)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            {/* Mute controls */}
            {!managedUser.isAdmin && (
              <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(15,23,42,0.7)', border: '1px solid rgba(245,158,11,0.25)' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#fcd34d', marginBottom: '7px' }}>Posting Mute</div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {[1, 24, 168].map((hrs) => (
                    <button
                      key={hrs}
                      type="button"
                      disabled={mutatingUser}
                      onClick={() => handleUserAction(managedUser, { action: 'mute', hours: hrs })}
                      style={pillBtn(false)}
                    >
                      Mute {hrs === 1 ? '1h' : hrs === 24 ? '24h' : '7d'}
                    </button>
                  ))}
                  {managedUser.mutedUntil && Date.parse(managedUser.mutedUntil) > Date.now() && (
                    <button
                      type="button"
                      disabled={mutatingUser}
                      onClick={() => handleUserAction(managedUser, { action: 'unmute' })}
                      style={pillBtn(true, '#10b981')}
                    >
                      Unmute Now
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Adjust XP */}
            <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(15,23,42,0.7)', border: '1px solid rgba(56,189,248,0.22)' }}>
              <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#7dd3fc', marginBottom: '7px' }}>
                Adjust XP (Current: {managedUser.totalXp.toLocaleString()} XP)
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <input
                  type="number"
                  value={xpDeltaInput}
                  onChange={(e) => setXpDeltaInput(e.target.value)}
                  style={{ width: '105px', padding: '6px 8px', borderRadius: '6px', background: '#050912', border: '1px solid rgba(148,163,184,0.3)', color: '#f8fafc', fontSize: '12px' }}
                />
                <input
                  type="text"
                  value={xpNoteInput}
                  onChange={(e) => setXpNoteInput(e.target.value)}
                  placeholder="Optional audit note..."
                  style={{ flex: 1, padding: '6px 8px', borderRadius: '6px', background: '#050912', border: '1px solid rgba(148,163,184,0.3)', color: '#f8fafc', fontSize: '12px' }}
                />
                <button
                  type="button"
                  disabled={mutatingUser}
                  onClick={() => handleUserAction(managedUser, { action: 'adjustXp', delta: Number(xpDeltaInput), reason: xpNoteInput })}
                  style={pillBtn(true, '#38bdf8')}
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Quotas & Sessions */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                disabled={mutatingUser}
                onClick={() => handleUserAction(managedUser, { action: 'resetDailyQuotas' })}
                style={pillBtn(false)}
              >
                <RotateCcw size={12} /> Reset Daily Quotas
              </button>
              {managedUser.id !== currentUser.id && (
                <button
                  type="button"
                  disabled={mutatingUser}
                  onClick={() => handleUserAction(managedUser, { action: 'revokeSessions' })}
                  style={pillBtn(false)}
                >
                  <LogOut size={12} /> Force Sign Out ({managedUser.activeSessions})
                </button>
              )}
            </div>

            {/* Ban / Restore */}
            {!managedUser.isAdmin && (
              <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.3)' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#fda4af', marginBottom: '7px' }}>
                  {managedUser.isBanned ? 'Account Currently Suspended' : 'Suspend Account'}
                </div>
                {managedUser.isBanned ? (
                  <button
                    type="button"
                    disabled={mutatingUser}
                    onClick={() => handleUserAction(managedUser, { action: 'unban' })}
                    style={pillBtn(true, '#10b981')}
                  >
                    Restore Explorer Account
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <input
                      type="text"
                      value={banReasonInput}
                      onChange={(e) => setBanReasonInput(e.target.value)}
                      placeholder="Suspension reason..."
                      style={{ flex: 1, padding: '6px 8px', borderRadius: '6px', background: '#050912', border: '1px solid rgba(244,63,94,0.35)', color: '#f8fafc', fontSize: '12px' }}
                    />
                    <button
                      type="button"
                      disabled={mutatingUser}
                      onClick={() => handleUserAction(managedUser, { action: 'ban', reason: banReasonInput })}
                      style={pillBtn(true, '#f43f5e')}
                    >
                      <Ban size={12} /> Suspend
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toast Feedback */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            right: '20px',
            bottom: '20px',
            zIndex: 120,
            padding: '10px 14px',
            borderRadius: '9px',
            background: toast.kind === 'ok' ? 'rgba(6, 78, 59, 0.96)' : 'rgba(136, 19, 55, 0.96)',
            border: `1px solid ${toast.kind === 'ok' ? 'rgba(52, 211, 153, 0.6)' : 'rgba(251, 113, 133, 0.6)'}`,
            color: '#f8fafc',
            fontSize: '12.5px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
          }}
        >
          {toast.kind === 'ok' ? <CheckCircle2 size={15} style={{ color: '#34d399' }} /> : <AlertTriangle size={15} style={{ color: '#fda4af' }} />}
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
