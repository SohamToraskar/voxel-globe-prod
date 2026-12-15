import React, { useState } from 'react';
import { X, Users, Heart, Compass, Send, Trophy, Trash2, LogIn } from 'lucide-react';
import { COMMUNITY_LEADERBOARD } from '../data/questsAndCommunity';
import { MONUMENTS } from '../data/monuments';
import { CommunityPost, ExplorerUser, LeaderboardEntry } from '../types/globe';
import { useMediaQuery } from '../hooks/useMediaQuery';

interface CommunityModalProps {
  posts: CommunityPost[];
  leaderboard: LeaderboardEntry[];
  currentUserRank: number | null;
  user: ExplorerUser | null;
  unlockedCount: number;
  totalXp: number;
  onToggleLike: (postId: string) => void;
  onAddPost: (monumentId: string, note: string) => Promise<boolean>;
  onDeletePost: (postId: string) => void;
  onOpenAuth: () => void;
  onFlyToMonument: (monumentId: string) => void;
  onClose: () => void;
}

export const CommunityModal: React.FC<CommunityModalProps> = ({
  posts,
  leaderboard,
  currentUserRank,
  user,
  unlockedCount,
  totalXp,
  onToggleLike,
  onAddPost,
  onDeletePost,
  onOpenAuth,
  onFlyToMonument,
  onClose,
}) => {
  const [selectedMonumentId, setSelectedMonumentId] = useState(MONUMENTS[0].id);
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const isSm = useMediaQuery('(max-width: 639px)');
  const isMobile = useMediaQuery('(max-width: 767px)');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth();
      return;
    }
    if (!note.trim() || submitting) return;
    setSubmitting(true);
    try {
      const ok = await onAddPost(selectedMonumentId, note.trim());
      if (ok) setNote('');
    } finally {
      setSubmitting(false);
    }
  };

  const displayLeaderboard: LeaderboardEntry[] =
    leaderboard.length > 0 ? leaderboard : COMMUNITY_LEADERBOARD;

  return (
    <div
      className="modal-backdrop"
      style={{ padding: isSm ? '8px' : '20px' }}
      onClick={onClose}
    >
      <div
        className="modal-card glass-panel-strong"
        style={{
          width: isSm ? '100%' : 'min(980px, 100%)',
          maxHeight: isSm ? '92dvh' : 'min(84vh, 760px)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: isSm ? '12px 14px' : '18px 22px',
            borderBottom: '1px solid rgba(148, 197, 255, 0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
            <div
              style={{
                width: isSm ? '32px' : '36px',
                height: isSm ? '32px' : '36px',
                borderRadius: '10px',
                background: 'rgba(167, 139, 250, 0.2)',
                border: '1px solid rgba(167, 139, 250, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#c4b5fd',
                flexShrink: 0,
              }}
            >
              <Users size={isSm ? 16 : 18} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: isSm ? '16px' : '19px', fontWeight: 700 }}>
                Explorer Community
              </h2>
              <div style={{ fontSize: isSm ? '11px' : '12px', color: '#94a3b8' }}>
                Live field notes, voxel discoveries, and global explorer standings
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Explorer Community"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: 'rgba(15, 23, 42, 0.68)',
              border: '1px solid rgba(148, 197, 255, 0.16)',
              color: '#cbd5e1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Two-column body on desktop, single scrollable stack on mobile */}
        <div
          className={isMobile ? 'thin-scroll' : undefined}
          style={
            isMobile
              ? {
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  minHeight: 0,
                  overflowY: 'auto',
                  overflowX: 'hidden',
                }
              : {
                  flex: 1,
                  display: 'grid',
                  gridTemplateColumns: '1fr 290px',
                  minHeight: 0,
                  overflow: 'hidden',
                }
          }
        >
          {/* Left: Discovery Feed + Share Box */}
          <div
            className={isMobile ? undefined : 'thin-scroll'}
            style={{
              padding: isSm ? '12px 14px' : '18px 22px',
              overflowY: isMobile ? 'visible' : 'auto',
              minWidth: 0,
            }}
          >
            {/* Post Composer */}
            <form
              onSubmit={handleSubmit}
              className="glass-card"
              style={{ padding: isSm ? '12px' : '14px', borderRadius: '14px', marginBottom: '16px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '9px' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: '#cbd5e1' }}>
                  Share a Discovery Note
                </span>
                <select
                  value={selectedMonumentId}
                  onChange={(e) => setSelectedMonumentId(e.target.value)}
                  style={{
                    marginLeft: isSm ? 0 : 'auto',
                    width: isSm ? '100%' : undefined,
                    maxWidth: '100%',
                    background: 'rgba(15, 23, 42, 0.88)',
                    border: '1px solid rgba(148, 197, 255, 0.22)',
                    borderRadius: '8px',
                    padding: '4px 8px',
                    fontSize: '11.5px',
                    color: '#e2e8f0',
                  }}
                >
                  {MONUMENTS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.countryFlag} {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={
                    user
                      ? `Write what you spotted on the voxel globe, ${user.displayName}...`
                      : 'Sign in to publish field notes to the global community...'
                  }
                  style={{
                    flex: 1,
                    minWidth: 0,
                    background: 'rgba(15, 23, 42, 0.72)',
                    border: '1px solid rgba(148, 197, 255, 0.18)',
                    borderRadius: '10px',
                    padding: '8px 12px',
                    fontSize: '12.5px',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    padding: isSm ? '8px 11px' : '8px 14px',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #0284c7, #6366f1)',
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    flexShrink: 0,
                    opacity: submitting ? 0.7 : 1,
                  }}
                >
                  {user ? (
                    <>
                      <Send size={13} />
                      <span>{submitting ? 'Posting...' : 'Post'}</span>
                    </>
                  ) : (
                    <>
                      <LogIn size={13} />
                      <span>Sign In</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Posts */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {posts.map((p) => (
                <div
                  key={p.id}
                  className="glass-card"
                  style={{ padding: isSm ? '12px' : '14px', borderRadius: '14px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '10px',
                          background: `${p.avatarColor}28`,
                          border: `1px solid ${p.avatarColor}`,
                          color: p.avatarColor,
                          fontSize: '11.5px',
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {p.initials}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: '#f8fafc' }}>
                          {p.author}{' '}
                          <span style={{ color: '#64748b', fontWeight: 400, fontSize: '11.5px' }}>
                            {p.handle}
                          </span>
                        </div>
                        <div style={{ fontSize: '11px', color: '#64748b' }}>{p.timestamp}</div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onFlyToMonument(p.monumentId);
                        onClose();
                      }}
                      style={{
                        padding: '4px 9px',
                        borderRadius: '8px',
                        background: 'rgba(56, 189, 248, 0.14)',
                        border: '1px solid rgba(56, 189, 248, 0.3)',
                        color: '#7dd3fc',
                        fontSize: '11px',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        maxWidth: '100%',
                      }}
                    >
                      <Compass size={11} style={{ flexShrink: 0 }} />
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {p.countryFlag} {p.monumentName}
                      </span>
                    </button>
                  </div>

                  <p style={{ fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.55 }}>{p.note}</p>

                  <div
                    style={{
                      marginTop: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '8px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '10.5px',
                        color: '#fde68a',
                        background: 'rgba(245, 158, 11, 0.12)',
                        padding: '3px 8px',
                        borderRadius: '999px',
                      }}
                    >
                      Badge: {p.badgeEarned}
                    </span>

                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      {p.isOwner && (
                        <button
                          type="button"
                          onClick={() => onDeletePost(p.id)}
                          title="Delete your post"
                          aria-label="Delete your post"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            color: '#94a3b8',
                            padding: '4px 6px',
                            borderRadius: '8px',
                          }}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                      <button
                        onClick={() => (user ? onToggleLike(p.id) : onOpenAuth())}
                        title={user ? (p.liked ? 'Unlike post' : 'Like post') : 'Sign in to like posts'}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontSize: '12px',
                          color: p.liked ? '#fb7185' : '#94a3b8',
                          padding: '4px 8px',
                          borderRadius: '8px',
                        }}
                      >
                        <Heart size={13} fill={p.liked ? '#fb7185' : 'none'} />
                        <span>{p.likes}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Global Leaderboard (stacks below feed on mobile) */}
          <div
            className={isMobile ? undefined : 'thin-scroll'}
            style={{
              borderLeft: isMobile ? 'none' : '1px solid rgba(148, 197, 255, 0.14)',
              borderTop: isMobile ? '1px solid rgba(148, 197, 255, 0.14)' : 'none',
              padding: isSm ? '14px' : '18px 16px',
              overflowY: isMobile ? 'visible' : 'auto',
              background: 'rgba(8, 13, 28, 0.45)',
            }}
          >
            <div
              style={{
                fontSize: '11px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#fbbf24',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: '12px',
              }}
            >
              <Trophy size={13} />
              Top World Explorers
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {displayLeaderboard.map((entry) => (
                <div
                  key={`${entry.rank}-${entry.handle}`}
                  className="glass-card"
                  style={{
                    padding: '10px 11px',
                    borderRadius: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    border: entry.isCurrentUser ? '1px solid rgba(56, 189, 248, 0.5)' : undefined,
                    background: entry.isCurrentUser ? 'rgba(14, 165, 233, 0.14)' : undefined,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: entry.rank === 1 ? '#fbbf24' : '#7dd3fc',
                      width: '24px',
                    }}
                  >
                    #{entry.rank}
                  </span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#f8fafc', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {entry.country} {entry.name}
                    </div>
                    <div style={{ fontSize: '10.5px', color: '#64748b' }}>
                      {entry.badges} badges • {entry.xp.toLocaleString()} XP
                    </div>
                  </div>
                </div>
              ))}

              {/* Current User Row */}
              <div
                style={{
                  marginTop: '6px',
                  padding: '11px 12px',
                  borderRadius: '12px',
                  background: 'rgba(14, 165, 233, 0.16)',
                  border: '1px solid rgba(56, 189, 248, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#f8fafc' }}>
                    {user
                      ? `${user.homeFlag} ${user.displayName}${currentUserRank ? ` (#${currentUserRank})` : ''}`
                      : 'You (Guest Explorer)'}
                  </div>
                  <div style={{ fontSize: '11px', color: '#7dd3fc' }}>
                    {unlockedCount} badges • {totalXp.toLocaleString()} XP
                  </div>
                </div>
                {user ? (
                  <span style={{ fontSize: '18px' }}>🧭</span>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenAuth}
                    style={{
                      padding: '5px 9px',
                      borderRadius: '8px',
                      background: 'rgba(56, 189, 248, 0.25)',
                      border: '1px solid rgba(56, 189, 248, 0.5)',
                      color: '#e0f2fe',
                      fontSize: '11px',
                      fontWeight: 600,
                      flexShrink: 0,
                    }}
                  >
                    Join
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
