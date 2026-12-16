import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowBigDown,
  ArrowBigUp,
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  Flag,
  Lock,
  LogIn,
  Maximize2,
  Minimize2,
  Pencil,
  Send,
  Trash2,
} from 'lucide-react';
import type {
  ExplorerUser,
  LandmarkReview,
  LandmarkReviewsResponse,
  MonumentData,
} from '../types/globe';
import {
  deleteLandmarkReview,
  fetchLandmarkReviews,
  upsertLandmarkReview,
  voteLandmarkReview,
} from '../api/client';
import { getRankProgress } from '../data/progression';
import { awardXp } from '../engine/xpLedger';
import { playSfx } from '../engine/sfx';
import { VoxelAvatar } from './VoxelAvatar';
import { VoxelSpinner } from './VoxelSkeletons';
import type { ReportTarget } from './ReportModal';

const RATING_LABELS: Record<number, { label: string; color: string }> = {
  1: { label: 'Skip', color: '#f87171' },
  2: { label: 'Neat', color: '#fb923c' },
  3: { label: 'Worth Visiting', color: '#fde047' },
  4: { label: 'Must-See', color: '#38bdf8' },
  5: { label: 'Voxel Wonder', color: '#4ade80' },
};

/** Isometric 3-face Voxel Cube rating icon (on-theme replacement for generic stars). */
export const VoxelCubeIcon: React.FC<{
  filled: boolean;
  partial?: boolean;
  size?: number;
  diamond?: boolean;
}> = ({ filled, partial = false, size = 18, diamond = false }) => {
  const top = filled ? (diamond ? '#bae6fd' : '#fef08a') : partial ? '#fde68a' : '#334155';
  const left = filled ? (diamond ? '#38bdf8' : '#f59e0b') : partial ? '#d97706' : '#1e293b';
  const right = filled ? (diamond ? '#0284c7' : '#b45309') : partial ? '#475569' : '#0f172a';
  const stroke = filled ? (diamond ? '#7dd3fc' : '#fde047') : '#475569';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{
        display: 'block',
        filter: filled
          ? diamond
            ? 'drop-shadow(0 0 4px rgba(56, 189, 248, 0.55))'
            : 'drop-shadow(0 0 4px rgba(251, 191, 36, 0.45))'
          : 'none',
        transition: 'transform 0.14s ease, filter 0.14s ease',
      }}
    >
      {/* Top isometric face */}
      <polygon points="12,2 21,7 12,12 3,7" fill={top} stroke={stroke} strokeWidth="1" strokeLinejoin="miter" />
      {/* Left isometric face */}
      <polygon points="3,7 12,12 12,22 3,17" fill={left} stroke={stroke} strokeWidth="1" strokeLinejoin="miter" />
      {/* Right isometric face */}
      <polygon points="21,7 12,12 12,22 21,17" fill={right} stroke={stroke} strokeWidth="1" strokeLinejoin="miter" />
    </svg>
  );
};

interface LandmarkReviewsSectionProps {
  monument: MonumentData;
  isUnlocked: boolean;
  user: ExplorerUser | null;
  paneMode?: 'split' | 'expanded' | 'collapsed';
  onChangePaneMode?: (mode: 'split' | 'expanded' | 'collapsed') => void;
  onCollectBadge: (monument: MonumentData) => void;
  onSyncBeforeReview?: () => Promise<void>;
  onOpenAuth?: () => void;
  onOpenProfile?: (handle: string) => void;
  onXpEarned?: (amount: number, label: string) => void;
  onReportTarget?: (target: ReportTarget) => void;
  onModerationNotice?: (message: string) => void;
}

export const LandmarkReviewsSection: React.FC<LandmarkReviewsSectionProps> = ({
  monument,
  isUnlocked,
  user,
  paneMode = 'split',
  onChangePaneMode,
  onCollectBadge,
  onSyncBeforeReview,
  onOpenAuth,
  onOpenProfile,
  onXpEarned,
  onReportTarget,
  onModerationNotice,
}) => {
  const [sort, setSort] = useState<'top' | 'new'>('top');
  const [data, setData] = useState<LandmarkReviewsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Composer / edit state
  const [composerOpen, setComposerOpen] = useState(false);
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Reset when switching monuments
  useEffect(() => {
    setComposerOpen(false);
    setRating(5);
    setHoverRating(0);
    setBody('');
    setError(null);
  }, [monument.id]);

  // Fetch reviews
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetchLandmarkReviews(monument.id, sort)
      .then((res) => {
        if (active) setData(res);
      })
      .catch(() => {
        if (active) setError('Could not load explorer reviews right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [monument.id, sort, user?.id]);

  const myReview = useMemo(() => {
    if (!data?.userReviewId) return null;
    return data.reviews.find((r) => r.id === data.userReviewId) ?? null;
  }, [data]);

  const recomputeSummary = (reviews: LandmarkReview[]): LandmarkReviewsResponse['summary'] => {
    const distribution: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let sum = 0;
    for (const r of reviews) {
      distribution[r.rating] += 1;
      sum += r.rating;
    }
    const totalCount = reviews.length;
    const averageRating = totalCount > 0 ? Math.round((sum / totalCount) * 10) / 10 : 0;
    return { averageRating, totalCount, distribution };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth?.();
      return;
    }
    const trimmed = body.trim();
    if (trimmed.length < 3) {
      setError('Write at least 3 characters for your review.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      // Ensure recently collected badge is synced to PostgreSQL before server-side badge check
      if (onSyncBeforeReview) {
        await onSyncBeforeReview();
      }
      const res = await upsertLandmarkReview(monument.id, { rating, body: trimmed });
      setData((prev) => {
        const list = prev?.reviews ?? [];
        const withoutMine = list.filter((r) => r.id !== res.review.id);
        const nextReviews = [res.review, ...withoutMine];
        return {
          summary: recomputeSummary(nextReviews),
          userReviewId: res.review.id,
          reviews: nextReviews,
        };
      });
      if (res.xpGranted > 0) {
        awardXp('landmark_review', `landmark_review:${monument.id}`, res.xpGranted);
        onXpEarned?.(res.xpGranted, `Reviewed ${monument.name}`);
      }
      playSfx('badge');
      setComposerOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not publish review.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVote = async (reviewId: string, desired: -1 | 1) => {
    if (!user) {
      onOpenAuth?.();
      return;
    }
    const snapshot = data;
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        reviews: prev.reviews.map((r) => {
          if (r.id !== reviewId) return r;
          const nextVote: -1 | 0 | 1 = r.userVote === desired ? 0 : desired;
          const delta = nextVote - r.userVote;
          return { ...r, userVote: nextVote, score: r.score + delta };
        }),
      };
    });
    playSfx('click');

    try {
      const res = await voteLandmarkReview(reviewId, desired);
      if (res.autoRemoved) {
        setData((prev) => {
          if (!prev) return prev;
          const nextReviews = prev.reviews.filter((r) => r.id !== reviewId);
          return {
            summary: recomputeSummary(nextReviews),
            userReviewId: prev.userReviewId === reviewId ? null : prev.userReviewId,
            reviews: nextReviews,
          };
        });
        onModerationNotice?.(
          res.removedReason ?? 'Review removed by community moderation.'
        );
        return;
      }
      setData((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          reviews: prev.reviews.map((r) =>
            r.id === reviewId ? { ...r, score: res.score, userVote: res.userVote } : r
          ),
        };
      });
      if (res.voterXpGranted && res.voterXpGranted > 0) {
        awardXp('forum_helpful_voter', `helpful_review:${reviewId}`, res.voterXpGranted);
        onXpEarned?.(res.voterXpGranted, 'Helpful review vote');
      }
    } catch {
      setData(snapshot);
    }
  };

  const handleDelete = async (reviewId: string) => {
    const snapshot = data;
    setData((prev) => {
      if (!prev) return prev;
      const nextReviews = prev.reviews.filter((r) => r.id !== reviewId);
      return {
        summary: recomputeSummary(nextReviews),
        userReviewId: prev.userReviewId === reviewId ? null : prev.userReviewId,
        reviews: nextReviews,
      };
    });
    try {
      await deleteLandmarkReview(reviewId);
      setComposerOpen(false);
      setBody('');
      setRating(5);
    } catch {
      setData(snapshot);
    }
  };

  const activePreviewRating = hoverRating || rating;
  const ratingMeta = RATING_LABELS[activePreviewRating] ?? RATING_LABELS[5];
  const summary = data?.summary ?? {
    averageRating: 0,
    totalCount: 0,
    distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
        overflow: 'hidden',
      }}
    >
      {/* Fixed Bottom-Pane Header Bar (Always visible, independent from scrolling) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '6px',
          padding: '8px 13px',
          background: 'linear-gradient(180deg, rgba(14, 165, 233, 0.14) 0%, rgba(8, 14, 30, 0.92) 100%)',
          borderBottom: paneMode === 'collapsed' ? 'none' : '1px solid rgba(56, 189, 248, 0.18)',
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          onClick={() =>
            onChangePaneMode?.(paneMode === 'collapsed' ? 'split' : 'collapsed')
          }
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'transparent',
            padding: 0,
            minWidth: 0,
            cursor: onChangePaneMode ? 'pointer' : 'default',
          }}
          title={paneMode === 'collapsed' ? 'Show reviews' : 'Collapse reviews'}
        >
          <VoxelCubeIcon filled diamond size={14} />
          <span
            style={{
              fontSize: '10.5px',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#7dd3fc',
              whiteSpace: 'nowrap',
            }}
          >
            Reviews
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10.5px',
              fontWeight: 700,
              color: summary.totalCount > 0 ? '#fde047' : '#64748b',
              padding: '1px 5px',
              background: 'rgba(15, 23, 42, 0.78)',
              border: '1px solid rgba(148, 197, 255, 0.16)',
            }}
          >
            {summary.totalCount > 0 ? `${summary.averageRating.toFixed(1)}/5 · ${summary.totalCount}` : '0'}
          </span>
        </button>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
          {paneMode !== 'collapsed' && (
            <div
              style={{
                display: 'inline-flex',
                background: 'rgba(8, 14, 30, 0.85)',
                border: '1px solid rgba(148, 197, 255, 0.16)',
                padding: '2px',
                gap: '2px',
              }}
            >
              {(['top', 'new'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSort(mode)}
                  style={{
                    padding: '2px 6px',
                    fontSize: '9.5px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    background: sort === mode ? 'rgba(14, 165, 233, 0.28)' : 'transparent',
                    color: sort === mode ? '#e0f2fe' : '#64748b',
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>
          )}

          {onChangePaneMode && (
            <>
              {paneMode !== 'collapsed' && (
                <button
                  type="button"
                  onClick={() =>
                    onChangePaneMode(paneMode === 'expanded' ? 'split' : 'expanded')
                  }
                  title={paneMode === 'expanded' ? 'Split view' : 'Expand reviews pane'}
                  style={{
                    width: '22px',
                    height: '22px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: paneMode === 'expanded' ? '#7dd3fc' : '#94a3b8',
                    background: 'rgba(15, 23, 42, 0.78)',
                    border: '1px solid rgba(148, 197, 255, 0.16)',
                  }}
                >
                  {paneMode === 'expanded' ? <Minimize2 size={11} /> : <Maximize2 size={11} />}
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  onChangePaneMode(paneMode === 'collapsed' ? 'split' : 'collapsed')
                }
                title={paneMode === 'collapsed' ? 'Expand reviews' : 'Minimize reviews'}
                style={{
                  width: '22px',
                  height: '22px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#94a3b8',
                  background: 'rgba(15, 23, 42, 0.78)',
                  border: '1px solid rgba(148, 197, 255, 0.16)',
                }}
              >
                {paneMode === 'collapsed' ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Independent Scrollable Reviews Body */}
      {paneMode !== 'collapsed' && (
        <div
          className="thin-scroll"
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            padding: '10px 14px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '9px',
            touchAction: 'pan-y',
            overscrollBehavior: 'contain',
          }}
        >

      {/* Aggregate Voxel Cube Rating Summary */}
      <div
        style={{
          padding: '11px 12px',
          background: 'rgba(10, 18, 36, 0.78)',
          border: '1px solid rgba(56, 189, 248, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '21px',
                fontWeight: 800,
                color: summary.totalCount > 0 ? '#fde047' : '#64748b',
                lineHeight: 1,
              }}
            >
              {summary.totalCount > 0 ? summary.averageRating.toFixed(1) : '—'}
            </span>
            <span style={{ fontSize: '11px', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
              / 5 Voxels
            </span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <VoxelCubeIcon
                key={n}
                size={15}
                filled={summary.averageRating >= n - 0.2}
                partial={summary.averageRating >= n - 0.7 && summary.averageRating < n - 0.2}
                diamond={summary.averageRating >= 4.7}
              />
            ))}
          </div>
          <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>
            {summary.totalCount === 0
              ? 'No explorer reviews yet'
              : `${summary.totalCount} verified ${summary.totalCount === 1 ? 'review' : 'reviews'}`}
          </div>
        </div>

        {/* Mini 5..1 Distribution Bars */}
        {summary.totalCount > 0 && (
          <div style={{ flex: 1, maxWidth: '125px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {([5, 4, 3, 2, 1] as const).map((lvl) => {
              const cnt = summary.distribution[lvl] ?? 0;
              const pct = Math.round((cnt / summary.totalCount) * 100);
              return (
                <div key={lvl} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '9.5px' }}>
                  <span style={{ color: '#94a3b8', fontFamily: 'var(--font-mono)', width: '10px', textAlign: 'right' }}>
                    {lvl}
                  </span>
                  <div style={{ flex: 1, height: '5px', background: 'rgba(30, 41, 59, 0.9)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        background: lvl === 5 ? '#38bdf8' : '#f59e0b',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Review Gate / Composer */}
      {!user ? (
        <div
          style={{
            padding: '10px 11px',
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid rgba(148, 197, 255, 0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <span style={{ fontSize: '11px', color: '#94a3b8', lineHeight: 1.4 }}>
            Sign in to vote on reviews or collect this badge to review (+20 XP).
          </span>
          {onOpenAuth && (
            <button
              type="button"
              onClick={onOpenAuth}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '5px 9px',
                fontSize: '11px',
                fontWeight: 700,
                color: '#e0f2fe',
                background: 'rgba(14, 165, 233, 0.22)',
                border: '1px solid rgba(56, 189, 248, 0.45)',
                flexShrink: 0,
              }}
            >
              <LogIn size={11} /> Sign In
            </button>
          )}
        </div>
      ) : !isUnlocked ? (
        <div
          style={{
            padding: '10px 11px',
            background: 'rgba(251, 191, 36, 0.08)',
            border: '1px solid rgba(251, 191, 36, 0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', minWidth: 0 }}>
            <Lock size={13} color="#fbbf24" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '11px', color: '#fde68a', lineHeight: 1.35 }}>
              Collect this badge to leave a verified Voxel Review (+20 XP). You can still upvote/downvote below!
            </span>
          </div>
          <button
            type="button"
            onClick={() => onCollectBadge(monument)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '5px 8px',
              fontSize: '10.5px',
              fontWeight: 700,
              color: '#0f172a',
              background: '#fbbf24',
              flexShrink: 0,
            }}
          >
            <Award size={11} /> Collect
          </button>
        </div>
      ) : composerOpen ? (
        <form
          onSubmit={handleSubmit}
          style={{
            padding: '11px',
            background: 'rgba(8, 14, 30, 0.9)',
            border: '1px solid rgba(56, 189, 248, 0.38)',
            display: 'flex',
            flexDirection: 'column',
            gap: '9px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
            <span style={{ fontSize: '10.5px', fontWeight: 700, color: '#7dd3fc' }}>
              {myReview ? 'UPDATE YOUR VOXEL REVIEW' : 'RATE WITH VOXEL CUBES'}
            </span>
            <span style={{ fontSize: '11px', fontWeight: 800, color: ratingMeta.color }}>
              {activePreviewRating}/5 · {ratingMeta.label}
            </span>
          </div>

          {/* Interactive 5 Voxel Cube Selector */}
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            onMouseLeave={() => setHoverRating(0)}
          >
            {([1, 2, 3, 4, 5] as const).map((val) => {
              const lit = val <= activePreviewRating;
              return (
                <button
                  key={val}
                  type="button"
                  onMouseEnter={() => setHoverRating(val)}
                  onClick={() => {
                    setRating(val);
                    playSfx('click');
                  }}
                  aria-label={`Rate ${val} out of 5 voxel cubes`}
                  style={{
                    padding: '4px',
                    background: lit ? 'rgba(56, 189, 248, 0.12)' : 'rgba(15, 23, 42, 0.6)',
                    border: lit
                      ? '1px solid rgba(251, 191, 36, 0.45)'
                      : '1px solid rgba(148, 197, 255, 0.14)',
                    transform: hoverRating === val ? 'scale(1.12)' : 'scale(1)',
                    transition: 'transform 0.12s ease',
                  }}
                >
                  <VoxelCubeIcon filled={lit} diamond={activePreviewRating === 5} size={22} />
                </button>
              );
            })}
          </div>

          <textarea
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            maxLength={600}
            required
            placeholder={`What stood out about ${monument.name}? Share a review or tip for fellow explorers...`}
            style={{
              width: '100%',
              padding: '8px 9px',
              background: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid rgba(148, 197, 255, 0.22)',
              color: '#f8fafc',
              fontSize: '12px',
              fontFamily: 'inherit',
              resize: 'vertical',
              boxSizing: 'border-box',
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
            <button
              type="button"
              onClick={() => setComposerOpen(false)}
              style={{
                padding: '5px 10px',
                fontSize: '11px',
                color: '#94a3b8',
                background: 'rgba(15, 23, 42, 0.75)',
                border: '1px solid rgba(148, 197, 255, 0.16)',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || body.trim().length < 3}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '5px 12px',
                fontSize: '11.5px',
                fontWeight: 700,
                color: '#fff',
                background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                border: '1px solid rgba(125, 211, 252, 0.45)',
                opacity: submitting || body.trim().length < 3 ? 0.6 : 1,
              }}
            >
              {submitting ? (
                <VoxelSpinner size={11} label="Publishing..." />
              ) : (
                <>
                  <Send size={11} />
                  <span>{myReview ? 'Update Review' : 'Publish (+20 XP)'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => {
            if (myReview) {
              setRating(myReview.rating);
              setBody(myReview.body);
            } else {
              setRating(5);
              setBody('');
            }
            setComposerOpen(true);
          }}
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
            background: myReview
              ? 'rgba(14, 165, 233, 0.16)'
              : 'linear-gradient(135deg, rgba(14, 165, 233, 0.28), rgba(99, 102, 241, 0.26))',
            border: '1px solid rgba(56, 189, 248, 0.45)',
          }}
        >
          {myReview ? <Pencil size={12} /> : <VoxelCubeIcon filled diamond size={14} />}
          <span>{myReview ? 'Edit Your Voxel Review' : 'Write a Verified Review (+20 XP)'}</span>
        </button>
      )}

      {error && (
        <div
          style={{
            padding: '7px 9px',
            fontSize: '11px',
            color: '#fda4af',
            background: 'rgba(244, 63, 94, 0.12)',
            border: '1px solid rgba(251, 113, 133, 0.3)',
          }}
        >
          {error}
        </div>
      )}

      {/* Reviews List */}
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }} aria-busy="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              style={{
                padding: '10px',
                background: 'rgba(13, 22, 43, 0.65)',
                border: '1px solid rgba(148, 197, 255, 0.12)',
                display: 'flex',
                flexDirection: 'column',
                gap: '7px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <div className="voxel-skeleton" style={{ width: '22px', height: '22px' }} />
                <div className="voxel-skeleton" style={{ width: '100px', height: '11px' }} />
              </div>
              <div className="voxel-skeleton" style={{ width: '92%', height: '11px' }} />
              <div className="voxel-skeleton" style={{ width: '65%', height: '11px' }} />
            </div>
          ))}
        </div>
      ) : (data?.reviews.length ?? 0) === 0 ? (
        <div
          style={{
            padding: '14px 12px',
            textAlign: 'center',
            fontSize: '11.5px',
            color: '#94a3b8',
            background: 'rgba(15, 23, 42, 0.45)',
            border: '1px dashed rgba(148, 197, 255, 0.16)',
          }}
        >
          {isUnlocked
            ? `You collected ${monument.name} — be the first to rate it!`
            : `No explorer reviews for ${monument.name} yet.`}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {data!.reviews.map((rev, idx) => {
            const upActive = rev.userVote === 1;
            const downActive = rev.userVote === -1;
            const revMeta = RATING_LABELS[rev.rating] ?? RATING_LABELS[5];

            return (
              <article
                key={rev.id}
                className="forum-card-anim"
                style={{
                  padding: '10px 11px',
                  background: rev.isOwner
                    ? 'rgba(14, 165, 233, 0.1)'
                    : 'rgba(13, 22, 43, 0.72)',
                  border: rev.isOwner
                    ? '1px solid rgba(56, 189, 248, 0.38)'
                    : '1px solid rgba(148, 197, 255, 0.14)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '7px',
                  animationDelay: `${Math.min(idx, 5) * 35}ms`,
                }}
              >
                {/* Author + Verified Pill */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                  <button
                    type="button"
                    onClick={() => onOpenProfile?.(rev.handle)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      minWidth: 0,
                      background: 'transparent',
                      padding: 0,
                      cursor: 'pointer',
                    }}
                    title={`View ${rev.author}'s Explorer Profile`}
                  >
                    <VoxelAvatar
                      config={rev.avatarConfig}
                      photoUrl={rev.avatarUrl}
                      seed={rev.handle}
                      size={22}
                      alt={rev.author}
                      borderColor={rev.avatarColor}
                    />
                    <span
                      style={{
                        fontSize: '11.5px',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {rev.homeFlag} {rev.author}
                    </span>
                    <span title={getRankProgress(rev.authorXp).tier.name} style={{ fontSize: '11px' }}>
                      {getRankProgress(rev.authorXp).tier.icon}
                    </span>
                  </button>

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                      fontSize: '9.5px',
                      fontWeight: 700,
                      color: '#6ee7b7',
                      background: 'rgba(16, 185, 129, 0.14)',
                      border: '1px solid rgba(52, 211, 153, 0.3)',
                      padding: '1px 5px',
                      flexShrink: 0,
                    }}
                    title="Collected this landmark's badge"
                  >
                    <Check size={9} /> Badge Holder
                  </span>
                </div>

                {/* Voxel Cube Rating + Timestamp */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <VoxelCubeIcon
                        key={n}
                        size={13}
                        filled={n <= rev.rating}
                        diamond={rev.rating === 5}
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: '10px', fontWeight: 700, color: revMeta.color }}>
                    {revMeta.label}
                  </span>
                  <span style={{ fontSize: '10px', color: '#64748b' }}>
                    · {rev.timestamp}
                    {rev.editedAt && <em style={{ marginLeft: '4px', color: '#94a3b8' }}>(edited)</em>}
                  </span>
                </div>

                {/* Review Text */}
                <p
                  style={{
                    margin: 0,
                    fontSize: '12px',
                    lineHeight: 1.5,
                    color: '#e2e8f0',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {rev.body}
                </p>

                {/* Open Upvote / Downvote Bar + Owner Controls */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    paddingTop: '4px',
                    borderTop: '1px solid rgba(148, 197, 255, 0.08)',
                  }}
                >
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
                      onClick={() => handleVote(rev.id, 1)}
                      title="Upvote helpful review"
                      style={{
                        padding: '3px 6px',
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
                        padding: '0 6px',
                        fontSize: '11px',
                        fontWeight: 800,
                        fontFamily: 'var(--font-mono)',
                        color: upActive ? '#fb923c' : downActive ? '#818cf8' : '#e2e8f0',
                      }}
                    >
                      {rev.score}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleVote(rev.id, -1)}
                      title="Downvote review"
                      style={{
                        padding: '3px 6px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        color: downActive ? '#818cf8' : '#94a3b8',
                        background: downActive ? 'rgba(129, 140, 248, 0.16)' : 'transparent',
                      }}
                    >
                      <ArrowBigDown size={15} fill={downActive ? '#818cf8' : 'none'} />
                    </button>
                  </div>

                  {rev.isOwner ? (
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setRating(rev.rating);
                          setBody(rev.body);
                          setComposerOpen(true);
                        }}
                        title="Edit your review"
                        style={{
                          padding: '3px 7px',
                          fontSize: '10.5px',
                          fontWeight: 600,
                          color: '#7dd3fc',
                          background: 'rgba(14, 165, 233, 0.12)',
                          border: '1px solid rgba(56, 189, 248, 0.25)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '3px',
                        }}
                      >
                        <Pencil size={10} /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(rev.id)}
                        title="Delete your review"
                        style={{
                          padding: '3px 6px',
                          color: '#fda4af',
                          background: 'rgba(244, 63, 94, 0.1)',
                          border: '1px solid rgba(244, 63, 94, 0.25)',
                          display: 'inline-flex',
                          alignItems: 'center',
                        }}
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  ) : (
                    onReportTarget && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!user) {
                            onOpenAuth?.();
                            return;
                          }
                          onReportTarget({
                            targetType: 'review',
                            targetId: rev.id,
                            label: `review by ${rev.author}`,
                            onRemoved: () => {
                              setData((prev) => {
                                if (!prev) return prev;
                                const nextReviews = prev.reviews.filter((r) => r.id !== rev.id);
                                return {
                                  summary: recomputeSummary(nextReviews),
                                  userReviewId: prev.userReviewId === rev.id ? null : prev.userReviewId,
                                  reviews: nextReviews,
                                };
                              });
                            },
                          });
                        }}
                        title="Report review"
                        style={{
                          padding: '3px 6px',
                          fontSize: '10px',
                          color: '#64748b',
                          background: 'rgba(15, 23, 42, 0.65)',
                          border: '1px solid rgba(148, 197, 255, 0.14)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '3px',
                        }}
                      >
                        <Flag size={10} /> Report
                      </button>
                    )
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
        </div>
      )}
    </div>
  );
};
