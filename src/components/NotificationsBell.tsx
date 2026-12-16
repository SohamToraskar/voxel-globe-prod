import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowBigUp, Bell, CheckCheck, CheckCircle2, MessageSquare, Star } from 'lucide-react';
import {
  fetchNotifications,
  markNotificationsRead,
  type UserNotification,
} from '../api/client';

interface NotificationsBellProps {
  userId: string;
  onOpenPost: (countryId: string, postId: string) => void;
  onOpenMonument: (monumentId: string) => void;
}

function formatTimeAgo(iso: string): string {
  const sec = Math.max(1, Math.floor((Date.now() - Date.parse(iso)) / 1000));
  if (sec < 60) return `${sec}s`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h`;
  return `${Math.floor(hr / 24)}d`;
}

export const NotificationsBell: React.FC<NotificationsBellProps> = ({
  userId,
  onOpenPost,
  onOpenMonument,
}) => {
  const [open, setOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [items, setItems] = useState<UserNotification[]>([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async (showSpinner = false) => {
    if (showSpinner) setLoading(true);
    try {
      const res = await fetchNotifications();
      setUnreadCount(res.unreadCount);
      setItems(res.notifications);
    } catch {
      // ignore offline
    } finally {
      if (showSpinner) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(false);
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') void load(false);
    }, 45_000);
    const onFocus = () => void load(false);
    window.addEventListener('focus', onFocus);
    return () => {
      window.clearInterval(id);
      window.removeEventListener('focus', onFocus);
    };
  }, [userId, load]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  const handleToggle = () => {
    const next = !open;
    setOpen(next);
    if (next) void load(items.length === 0);
  };

  const handleMarkAllRead = async () => {
    setUnreadCount(0);
    setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
    try {
      const res = await markNotificationsRead({ all: true });
      setUnreadCount(res.unreadCount);
    } catch {
      // ignore
    }
  };

  const handleClickItem = async (n: UserNotification) => {
    if (!n.isRead) {
      setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, isRead: true } : x)));
      setUnreadCount((c) => Math.max(0, c - 1));
      markNotificationsRead({ id: n.id }).catch(() => {});
    }
    setOpen(false);
    if (n.postId) {
      onOpenPost(n.countryId || 'world', n.postId);
    } else if (n.monumentId) {
      onOpenMonument(n.monumentId);
    }
  };

  const renderIcon = (type: string) => {
    if (type === 'best_answer') return <CheckCircle2 size={14} color="#34d399" />;
    if (type === 'review_upvote') return <Star size={14} color="#fbbf24" />;
    if (type === 'post_upvote' || type === 'comment_upvote') return <ArrowBigUp size={15} color="#fb923c" />;
    return <MessageSquare size={14} color="#38bdf8" />;
  };

  return (
    <div ref={containerRef} style={{ position: 'relative', flexShrink: 0 }}>
      <button
        type="button"
        onClick={handleToggle}
        title={unreadCount > 0 ? `${unreadCount} unread notification(s)` : 'Notifications'}
        aria-label="Notifications"
        style={{
          position: 'relative',
          width: '34px',
          height: '34px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: open ? 'rgba(14, 165, 233, 0.24)' : 'rgba(15, 23, 42, 0.72)',
          border: open
            ? '1px solid rgba(56, 189, 248, 0.55)'
            : unreadCount > 0
              ? '1px solid rgba(251, 113, 133, 0.45)'
              : '1px solid rgba(148, 197, 255, 0.2)',
          color: unreadCount > 0 ? '#f8fafc' : '#cbd5e1',
          cursor: 'pointer',
        }}
      >
        <Bell size={15} />
        {unreadCount > 0 && (
          <span
            style={{
              position: 'absolute',
              top: '-5px',
              right: '-5px',
              minWidth: '17px',
              height: '17px',
              padding: '0 4px',
              borderRadius: '999px',
              background: '#e11d48',
              border: '1.5px solid #060a14',
              color: '#fff',
              fontSize: '9.5px',
              fontWeight: 800,
              fontFamily: 'var(--font-mono)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1,
            }}
          >
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          className="glass-panel-strong vg-fade-scale"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            width: 'min(350px, calc(100vw - 24px))',
            maxHeight: '420px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            zIndex: 120,
            borderColor: 'rgba(56, 189, 248, 0.35)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65)',
          }}
        >
          <div
            style={{
              padding: '10px 12px',
              borderBottom: '1px solid rgba(148, 197, 255, 0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#f8fafc', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Bell size={13} color="#38bdf8" /> Notifications {unreadCount > 0 ? `(${unreadCount})` : ''}
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#7dd3fc',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <CheckCheck size={12} /> Mark all read
              </button>
            )}
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            {loading && items.length === 0 ? (
              <div style={{ padding: '24px', textAlign: 'center', fontSize: '12px', color: '#94a3b8' }}>
                Loading notifications...
              </div>
            ) : items.length === 0 ? (
              <div style={{ padding: '26px 16px', textAlign: 'center', fontSize: '12px', color: '#94a3b8', lineHeight: 1.5 }}>
                No notifications yet. You’ll be notified here when explorers reply to your threads, upvote your posts, or mark your reply as Best Answer!
              </div>
            ) : (
              items.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => handleClickItem(n)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 12px',
                    background: n.isRead ? 'transparent' : 'rgba(14, 165, 233, 0.11)',
                    border: 'none',
                    borderBottom: '1px solid rgba(148, 197, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '9px',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ marginTop: '2px', flexShrink: 0 }}>{renderIcon(n.type)}</span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: '12px', fontWeight: n.isRead ? 600 : 800, color: '#f1f5f9', lineHeight: 1.35 }}>
                      {n.title}
                    </div>
                    {n.body && (
                      <div
                        style={{
                          fontSize: '11px',
                          color: '#94a3b8',
                          marginTop: '2px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {n.body}
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', flexShrink: 0 }}>
                    <span style={{ fontSize: '10px', color: '#64748b', fontFamily: 'var(--font-mono)' }}>
                      {formatTimeAgo(n.createdAt)}
                    </span>
                    {!n.isRead && (
                      <span style={{ width: '7px', height: '7px', borderRadius: '999px', background: '#38bdf8' }} />
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
