import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowBigUp,
  ArrowBigDown,
  MessageSquare,
  Compass,
  Trash2,
  CornerDownRight,
  Send,
  LogIn,
  Share2,
  Check,
  CheckCircle2,
  Flag,
  MinusSquare,
  PlusSquare,
  Pencil,
} from 'lucide-react';
import type { CommunityComment, CommunityPost, ExplorerUser, PostFlair } from '../types/globe';
import {
  FLAIR_MAP,
  getEditMinutesRemaining,
  getGeoCommunityById,
  POST_FLAIRS,
} from '../data/communitySlugs';
import { getRankProgress } from '../data/progression';
import { VoxelAvatar } from './VoxelAvatar';
import { ThreadCommentsSkeleton, VoxelSpinner } from './VoxelSkeletons';
import type { ReportTarget } from './ReportModal';
import {
  acceptBestAnswer,
  createPostComment,
  deleteComment,
  fetchPostComments,
  updateComment,
  updateCommunityPost,
  voteComment,
} from '../api/client';
import { awardXp } from '../engine/xpLedger';
import { playSfx } from '../engine/sfx';

interface CommentNode extends CommunityComment {
  children: CommentNode[];
}

function buildCommentTree(flat: CommunityComment[], sort: 'top' | 'new'): CommentNode[] {
  const byId = new Map<string, CommentNode>();
  const roots: CommentNode[] = [];
  for (const c of flat) {
    byId.set(c.id, { ...c, children: [] });
  }
  for (const node of byId.values()) {
    if (node.parentId && byId.has(node.parentId)) {
      byId.get(node.parentId)!.children.push(node);
    } else {
      roots.push(node);
    }
  }
  const sortNodes = (nodes: CommentNode[], isRoot = false) => {
    nodes.sort((a, b) => {
      if (isRoot && Boolean(a.isAccepted) !== Boolean(b.isAccepted)) {
        return a.isAccepted ? -1 : 1;
      }
      if (sort === 'new') {
        return (b.createdAt ?? '').localeCompare(a.createdAt ?? '');
      }
      return b.score - a.score || (a.createdAt ?? '').localeCompare(b.createdAt ?? '');
    });
    for (const n of nodes) sortNodes(n.children, false);
  };
  sortNodes(roots, true);
  return roots;
}

function countDescendantComments(node: CommentNode): number {
  let count = 1;
  for (const child of node.children) count += countDescendantComments(child);
  return count;
}

interface CommunityThreadViewProps {
  post: CommunityPost;
  user: ExplorerUser | null;
  backLabel?: string;
  onBack: () => void;
  onSelectCommunity: (countryId: string) => void;
  onVotePost: (postId: string, value: -1 | 0 | 1) => void;
  onDeletePost: (postId: string) => void;
  onPostEdited?: (
    postId: string,
    patch: { title: string; flair: string; note: string; editedAt: string }
  ) => void;
  onSharePost?: (post: CommunityPost) => void;
  onReportTarget?: (target: ReportTarget) => void;
  onModerationNotice?: (message: string) => void;
  onCommentCountChange: (postId: string, delta: number) => void;
  onAcceptedAnswerChange?: (postId: string, acceptedCommentId: string | null) => void;
  onOpenProfile?: (handle: string) => void;
  onXpEarned?: (amount: number, label: string) => void;
  onFlyToMonument: (monumentId: string) => void;
  onOpenAuth: () => void;
}

export const CommunityThreadView: React.FC<CommunityThreadViewProps> = ({
  post,
  user,
  backLabel,
  onBack,
  onSelectCommunity,
  onVotePost,
  onDeletePost,
  onPostEdited,
  onSharePost,
  onReportTarget,
  onModerationNotice,
  onCommentCountChange,
  onAcceptedAnswerChange,
  onOpenProfile,
  onXpEarned,
  onFlyToMonument,
  onOpenAuth,
}) => {
  const [comments, setComments] = useState<CommunityComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [commentSort, setCommentSort] = useState<'top' | 'new'>('top');
  const [topReply, setTopReply] = useState('');
  const [submittingTop, setSubmittingTop] = useState(false);

  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [nestedReply, setNestedReply] = useState('');
  const [submittingNested, setSubmittingNested] = useState(false);

  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(() => new Set());
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  // Time-limited post edit state (15-min window)
  const [editingPost, setEditingPost] = useState(false);
  const [editPostTitle, setEditPostTitle] = useState(post.title);
  const [editPostFlair, setEditPostFlair] = useState<PostFlair>(
    (post.flair as PostFlair) || 'Sighting'
  );
  const [editPostNote, setEditPostNote] = useState(post.note);
  const [savingPostEdit, setSavingPostEdit] = useState(false);

  // Time-limited comment edit state (15-min window)
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editCommentBody, setEditCommentBody] = useState('');
  const [savingCommentEdit, setSavingCommentEdit] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    setEditingPost(false);
    setEditPostTitle(post.title);
    setEditPostFlair((post.flair as PostFlair) || 'Sighting');
    setEditPostNote(post.note);
  }, [post.id, post.title, post.flair, post.note]);

  const postEditMinsLeft = post.isOwner ? getEditMinutesRemaining(post.createdAt, nowMs) : 0;

  const geo = getGeoCommunityById(post.countryId);
  const flairStyle = FLAIR_MAP[post.flair] ?? FLAIR_MAP.Sighting;

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetchPostComments(post.id)
      .then((res) => {
        if (active) setComments(res.comments);
      })
      .catch(() => {
        if (active) setError('Could not load thread replies right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [post.id]);

  const tree = useMemo(() => buildCommentTree(comments, commentSort), [comments, commentSort]);

  const handleCreateComment = async (body: string, parentId: string | null) => {
    if (!user) {
      onOpenAuth();
      return false;
    }
    const trimmed = body.trim();
    if (!trimmed) return false;
    try {
      const res = await createPostComment(post.id, { body: trimmed, parentId });
      setComments((prev) => [...prev, res.comment]);
      onCommentCountChange(post.id, 1);
      if (res.xpGranted > 0) {
        awardXp('forum_comment', `forum_comment:${res.comment.id}`, res.xpGranted);
        onXpEarned?.(res.xpGranted, 'Replied in thread');
      }
      playSfx('click');
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not post reply.');
      return false;
    }
  };

  const handleSubmitTop = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingTop) return;
    setSubmittingTop(true);
    setError(null);
    try {
      const ok = await handleCreateComment(topReply, null);
      if (ok) setTopReply('');
    } finally {
      setSubmittingTop(false);
    }
  };

  const handleSubmitNested = async (e: React.FormEvent, parentId: string) => {
    e.preventDefault();
    if (submittingNested) return;
    setSubmittingNested(true);
    setError(null);
    try {
      const ok = await handleCreateComment(nestedReply, parentId);
      if (ok) {
        setNestedReply('');
        setReplyingToId(null);
      }
    } finally {
      setSubmittingNested(false);
    }
  };

  const handleVoteComment = async (commentId: string, value: -1 | 1) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    // Optimistic update
    const prevSnapshot = comments;
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== commentId) return c;
        const nextVote: -1 | 0 | 1 = c.userVote === value ? 0 : value;
        const delta = nextVote - c.userVote;
        return { ...c, userVote: nextVote, score: c.score + delta };
      })
    );
    playSfx('click');
    try {
      const res = await voteComment(commentId, value);
      if (res.autoRemoved) {
        if (res.softDeleted) {
          setComments((prev) =>
            prev.map((c) =>
              c.id === commentId
                ? {
                    ...c,
                    isDeleted: true,
                    isOwner: false,
                    author: '[removed]',
                    handle: '',
                    body: '[removed by community moderation]',
                  }
                : c
            )
          );
        } else {
          setComments((prev) => prev.filter((c) => c.id !== commentId));
        }
        onCommentCountChange(post.id, -1);
        onModerationNotice?.(
          res.removedReason ?? 'Reply removed by community moderation.'
        );
        return;
      }
      setComments((prev) =>
        prev.map((c) => (c.id === commentId ? { ...c, score: res.score, userVote: res.userVote } : c))
      );
      if (res.voterXpGranted && res.voterXpGranted > 0) {
        awardXp('forum_helpful_voter', `helpful_comment:${commentId}`, res.voterXpGranted);
        onXpEarned?.(res.voterXpGranted, 'Helpful upvote');
      }
    } catch {
      setComments(prevSnapshot);
    }
  };

  const handleToggleBestAnswer = async (commentId: string) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    try {
      const res = await acceptBestAnswer(post.id, commentId);
      setComments((prev) =>
        prev.map((c) => ({ ...c, isAccepted: Boolean(res.acceptedCommentId && c.id === res.acceptedCommentId) }))
      );
      onAcceptedAnswerChange?.(post.id, res.acceptedCommentId);
      playSfx('badge');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update Best Answer.');
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    try {
      const res = await deleteComment(commentId);
      if (res.softDeleted) {
        setComments((prev) =>
          prev.map((c) =>
            c.id === commentId
              ? { ...c, isDeleted: true, isOwner: false, author: '[deleted]', handle: '', body: '[deleted]' }
              : c
          )
        );
      } else {
        setComments((prev) => prev.filter((c) => c.id !== commentId));
      }
      onCommentCountChange(post.id, -1);
    } catch {
      // ignore
    }
  };

  const toggleCollapse = (id: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSavePostEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    const t = editPostTitle.trim();
    const n = editPostNote.trim();
    if (t.length < 3 || n.length < 2) {
      setError('Title must be at least 3 characters and body at least 2 characters.');
      return;
    }
    setSavingPostEdit(true);
    setError(null);
    try {
      const res = await updateCommunityPost(post.id, {
        title: t,
        flair: editPostFlair,
        note: n,
      });
      onPostEdited?.(post.id, res.post);
      setEditingPost(false);
      playSfx('click');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update post.');
    } finally {
      setSavingPostEdit(false);
    }
  };

  const handleSaveCommentEdit = async (e: React.FormEvent, commentId: string) => {
    e.preventDefault();
    const b = editCommentBody.trim();
    if (!b) return;
    setSavingCommentEdit(true);
    setError(null);
    try {
      const res = await updateComment(commentId, b);
      setComments((prev) =>
        prev.map((c) =>
          c.id === commentId ? { ...c, body: res.comment.body, editedAt: res.comment.editedAt } : c
        )
      );
      setEditingCommentId(null);
      setEditCommentBody('');
      playSfx('click');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update reply.');
    } finally {
      setSavingCommentEdit(false);
    }
  };

  const renderNode = (node: CommentNode, depth: number) => {
    const collapsed = collapsedIds.has(node.id);
    const totalSubtree = collapsed ? countDescendantComments(node) : 0;
    const indentDepth = Math.min(depth, 5);

    return (
      <div
        key={node.id}
        style={{
          marginLeft: indentDepth > 0 ? '14px' : '0',
          paddingLeft: indentDepth > 0 ? '12px' : '0',
          borderLeft: indentDepth > 0 ? '2px solid rgba(148, 197, 255, 0.14)' : 'none',
          marginTop: depth === 0 ? '12px' : '9px',
        }}
      >
        <div
          style={{
            background: node.isAccepted
              ? 'rgba(16, 185, 129, 0.12)'
              : depth === 0
                ? 'rgba(15, 23, 42, 0.52)'
                : 'rgba(15, 23, 42, 0.34)',
            border: node.isAccepted
              ? '1px solid rgba(52, 211, 153, 0.48)'
              : '1px solid rgba(148, 197, 255, 0.1)',
            borderRadius: '11px',
            padding: '10px 12px',
          }}
        >
          {/* Comment Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => toggleCollapse(node.id)}
              title={collapsed ? 'Expand thread' : 'Collapse thread'}
              style={{
                color: '#64748b',
                display: 'inline-flex',
                alignItems: 'center',
                padding: '1px',
              }}
            >
              {collapsed ? <PlusSquare size={13} /> : <MinusSquare size={13} />}
            </button>

            <button
              type="button"
              disabled={node.isDeleted || !node.handle}
              onClick={() => node.handle && onOpenProfile?.(node.handle)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'transparent',
                padding: 0,
                cursor: !node.isDeleted && node.handle ? 'pointer' : 'default',
              }}
              title={node.handle ? `View ${node.author}'s Explorer Profile` : undefined}
            >
              {node.isDeleted ? (
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    background: 'rgba(71, 85, 105, 0.35)',
                    border: '1px solid #475569',
                    color: '#64748b',
                    fontSize: '10px',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  —
                </div>
              ) : (
                <VoxelAvatar
                  config={node.avatarConfig}
                  photoUrl={node.avatarUrl}
                  seed={node.handle || node.author}
                  size={24}
                  alt={node.author}
                  borderColor={node.avatarColor}
                />
              )}
              <span style={{ fontSize: '12px', fontWeight: 700, color: node.isDeleted ? '#64748b' : '#f1f5f9' }}>
                {node.author}
              </span>
              {node.handle && (
                <span style={{ fontSize: '11px', color: '#7dd3fc' }}>{node.handle}</span>
              )}
              {!node.isDeleted && (
                <span
                  title={getRankProgress(node.authorXp ?? 150).tier.name}
                  style={{ fontSize: '11px', lineHeight: 1 }}
                >
                  {getRankProgress(node.authorXp ?? 150).tier.icon}
                </span>
              )}
            </button>
            {node.isOp && (
              <span
                style={{
                  fontSize: '9.5px',
                  fontWeight: 800,
                  padding: '1px 5px',
                  borderRadius: '5px',
                  background: 'rgba(56, 189, 248, 0.2)',
                  border: '1px solid rgba(56, 189, 248, 0.45)',
                  color: '#7dd3fc',
                  letterSpacing: '0.04em',
                }}
              >
                OP
              </span>
            )}
            {node.isAccepted && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '10px',
                  fontWeight: 800,
                  padding: '1px 7px',
                  borderRadius: '5px',
                  background: 'rgba(16, 185, 129, 0.22)',
                  border: '1px solid rgba(52, 211, 153, 0.5)',
                  color: '#6ee7b7',
                }}
              >
                <CheckCircle2 size={11} /> Best Answer (+60 XP)
              </span>
            )}
            <span style={{ fontSize: '10.5px', color: '#64748b' }}>
              • {node.timestamp}
              {node.editedAt && <em style={{ marginLeft: '4px', color: '#94a3b8' }}>(edited)</em>}
            </span>
            {collapsed && (
              <span style={{ fontSize: '11px', color: '#7dd3fc', marginLeft: 'auto' }}>
                ({totalSubtree} {totalSubtree === 1 ? 'comment' : 'comments'} hidden)
              </span>
            )}
          </div>

          {/* Comment Body + Actions */}
          {!collapsed && (
            <>
              {editingCommentId === node.id ? (
                <form
                  onSubmit={(e) => handleSaveCommentEdit(e, node.id)}
                  style={{
                    margin: '8px 0 6px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '7px',
                  }}
                >
                  <textarea
                    rows={3}
                    value={editCommentBody}
                    onChange={(e) => setEditCommentBody(e.target.value)}
                    maxLength={1500}
                    required
                    style={{
                      width: '100%',
                      background: 'rgba(8, 14, 30, 0.9)',
                      border: '1px solid rgba(56, 189, 248, 0.45)',
                      color: '#f8fafc',
                      padding: '8px 10px',
                      fontSize: '12.5px',
                      fontFamily: 'inherit',
                      resize: 'vertical',
                      boxSizing: 'border-box',
                    }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCommentId(null);
                        setEditCommentBody('');
                      }}
                      style={{
                        padding: '5px 10px',
                        fontSize: '11.5px',
                        color: '#94a3b8',
                        background: 'rgba(15, 23, 42, 0.75)',
                        border: '1px solid rgba(148, 197, 255, 0.16)',
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={savingCommentEdit || !editCommentBody.trim()}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '5px 12px',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        color: '#fff',
                        background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                        opacity: savingCommentEdit || !editCommentBody.trim() ? 0.6 : 1,
                      }}
                    >
                      {savingCommentEdit ? (
                        <VoxelSpinner size={11} label="Saving..." />
                      ) : (
                        <>
                          <Check size={12} /> Save Reply
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <p
                  style={{
                    margin: '7px 0 8px 28px',
                    fontSize: '12.5px',
                    lineHeight: 1.55,
                    color: node.isDeleted ? '#64748b' : '#e2e8f0',
                    fontStyle: node.isDeleted ? 'italic' : 'normal',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {node.body}
                </p>
              )}

              {!node.isDeleted && (
                <div
                  style={{
                    marginLeft: '28px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    flexWrap: 'wrap',
                  }}
                >
                  {/* Inline Vote Pill */}
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                      background: 'rgba(15, 23, 42, 0.8)',
                      border: '1px solid rgba(148, 197, 255, 0.14)',
                      borderRadius: '999px',
                      padding: '2px 5px',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleVoteComment(node.id, 1)}
                      aria-label="Upvote comment"
                      style={{
                        color: node.userVote === 1 ? '#f97316' : '#94a3b8',
                        display: 'inline-flex',
                        padding: '1px',
                      }}
                    >
                      <ArrowBigUp size={15} fill={node.userVote === 1 ? '#f97316' : 'none'} />
                    </button>
                    <span
                      style={{
                        fontSize: '11.5px',
                        fontWeight: 700,
                        minWidth: '16px',
                        textAlign: 'center',
                        color:
                          node.userVote === 1
                            ? '#fb923c'
                            : node.userVote === -1
                              ? '#818cf8'
                              : '#cbd5e1',
                      }}
                    >
                      {node.score}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleVoteComment(node.id, -1)}
                      aria-label="Downvote comment"
                      style={{
                        color: node.userVote === -1 ? '#818cf8' : '#94a3b8',
                        display: 'inline-flex',
                        padding: '1px',
                      }}
                    >
                      <ArrowBigDown size={15} fill={node.userVote === -1 ? '#818cf8' : 'none'} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (!user) {
                        onOpenAuth();
                        return;
                      }
                      setReplyingToId((cur) => (cur === node.id ? null : node.id));
                      setNestedReply('');
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      color: replyingToId === node.id ? '#7dd3fc' : '#94a3b8',
                      padding: '3px 7px',
                      borderRadius: '7px',
                      background: replyingToId === node.id ? 'rgba(56, 189, 248, 0.14)' : 'transparent',
                    }}
                  >
                    <CornerDownRight size={12} /> Reply
                  </button>

                  {post.isOwner && !node.isOp && (
                    <button
                      type="button"
                      onClick={() => handleToggleBestAnswer(node.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: node.isAccepted ? '#6ee7b7' : '#fbbf24',
                        padding: '3px 8px',
                        borderRadius: '7px',
                        background: node.isAccepted
                          ? 'rgba(16, 185, 129, 0.18)'
                          : 'rgba(251, 191, 36, 0.12)',
                        border: node.isAccepted
                          ? '1px solid rgba(52, 211, 153, 0.4)'
                          : '1px solid rgba(251, 191, 36, 0.28)',
                      }}
                    >
                      <CheckCircle2 size={11} />
                      <span>{node.isAccepted ? 'Best Answer ✓' : 'Mark Best Answer (+60 XP)'}</span>
                    </button>
                  )}

                  {node.isOwner &&
                    (() => {
                      const minsLeft = getEditMinutesRemaining(node.createdAt, nowMs);
                      if (minsLeft <= 0) return null;
                      return (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCommentId(node.id);
                            setEditCommentBody(node.body);
                            setReplyingToId(null);
                          }}
                          title={`Editable for ${minsLeft} more minute${minsLeft === 1 ? '' : 's'}`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '11px',
                            fontWeight: 600,
                            color: '#7dd3fc',
                            padding: '3px 7px',
                            borderRadius: '7px',
                            background: 'rgba(14, 165, 233, 0.12)',
                          }}
                        >
                          <Pencil size={11} /> Edit ({minsLeft}m left)
                        </button>
                      );
                    })()}

                  {node.isOwner ? (
                    <button
                      type="button"
                      onClick={() => handleDeleteComment(node.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '11px',
                        color: '#fda4af',
                        padding: '3px 7px',
                        borderRadius: '7px',
                      }}
                    >
                      <Trash2 size={11} /> Delete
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
                            targetType: 'comment',
                            targetId: node.id,
                            label: `reply by ${node.author}`,
                            onRemoved: (softDeleted) => {
                              if (softDeleted) {
                                setComments((prev) =>
                                  prev.map((c) =>
                                    c.id === node.id
                                      ? {
                                          ...c,
                                          isDeleted: true,
                                          isOwner: false,
                                          author: '[removed]',
                                          handle: '',
                                          body: '[removed by community moderation]',
                                        }
                                      : c
                                  )
                                );
                              } else {
                                setComments((prev) => prev.filter((c) => c.id !== node.id));
                              }
                              onCommentCountChange(post.id, -1);
                            },
                          });
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '11px',
                          color: '#64748b',
                          padding: '3px 7px',
                          borderRadius: '7px',
                        }}
                      >
                        <Flag size={10} /> Report
                      </button>
                    )
                  )}
                </div>
              )}

              {/* Inline Nested Reply Box */}
              {replyingToId === node.id && (
                <form
                  onSubmit={(e) => handleSubmitNested(e, node.id)}
                  style={{
                    marginTop: '9px',
                    marginLeft: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '7px',
                  }}
                >
                  <textarea
                    rows={2}
                    value={nestedReply}
                    onChange={(e) => setNestedReply(e.target.value)}
                    placeholder={`Reply to ${node.author}...`}
                    maxLength={1500}
                    autoFocus
                    style={{
                      width: '100%',
                      background: 'rgba(15, 23, 42, 0.85)',
                      border: '1px solid rgba(56, 189, 248, 0.35)',
                      borderRadius: '9px',
                      padding: '8px 10px',
                      fontSize: '12.5px',
                      color: '#f8fafc',
                      resize: 'vertical',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '7px' }}>
                    <button
                      type="button"
                      onClick={() => setReplyingToId(null)}
                      style={{
                        padding: '5px 10px',
                        borderRadius: '8px',
                        fontSize: '11.5px',
                        color: '#94a3b8',
                        background: 'rgba(15, 23, 42, 0.7)',
                        border: '1px solid rgba(148, 197, 255, 0.16)',
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submittingNested || !nestedReply.trim()}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '8px',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        color: '#fff',
                        background: 'linear-gradient(135deg, #0284c7, #6366f1)',
                        opacity: submittingNested || !nestedReply.trim() ? 0.6 : 1,
                      }}
                    >
                      {submittingNested ? 'Posting...' : 'Reply (+8 XP)'}
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>

        {/* Render Nested Children */}
        {!collapsed && node.children.length > 0 && (
          <div>{node.children.map((child) => renderNode(child, depth + 1))}</div>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Back Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <button
          type="button"
          onClick={onBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 11px',
            borderRadius: '9px',
            background: 'rgba(15, 23, 42, 0.78)',
            border: '1px solid rgba(148, 197, 255, 0.18)',
            color: '#e2e8f0',
            fontSize: '12px',
            fontWeight: 600,
          }}
        >
          <ArrowLeft size={14} /> Back to {backLabel ?? geo.displayTag}
        </button>

        <button
          type="button"
          onClick={() => onSelectCommunity(post.countryId)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 10px',
            borderRadius: '999px',
            background: 'rgba(56, 189, 248, 0.14)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            color: '#7dd3fc',
            fontSize: '11.5px',
            fontWeight: 700,
          }}
        >
          <span>{post.countryFlag}</span>
          <span>{geo.displayTag}</span>
        </button>
      </div>

      {/* Full Post Card */}
      <article
        className="glass-card"
        style={{
          borderRadius: '14px',
          padding: '16px',
          display: 'flex',
          gap: '14px',
        }}
      >
        {/* Left Vote Rail */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '3px',
            padding: '4px 2px',
            flexShrink: 0,
          }}
        >
          <button
            type="button"
            onClick={() => onVotePost(post.id, 1)}
            aria-label="Upvote post"
            style={{
              color: post.userVote === 1 ? '#f97316' : '#94a3b8',
              padding: '3px',
              borderRadius: '7px',
              background: post.userVote === 1 ? 'rgba(249, 115, 22, 0.16)' : 'transparent',
            }}
          >
            <ArrowBigUp size={22} fill={post.userVote === 1 ? '#f97316' : 'none'} />
          </button>
          <span
            style={{
              fontSize: '13.5px',
              fontWeight: 800,
              color:
                post.userVote === 1 ? '#fb923c' : post.userVote === -1 ? '#818cf8' : '#f8fafc',
            }}
          >
            {post.score}
          </span>
          <button
            type="button"
            onClick={() => onVotePost(post.id, -1)}
            aria-label="Downvote post"
            style={{
              color: post.userVote === -1 ? '#818cf8' : '#94a3b8',
              padding: '3px',
              borderRadius: '7px',
              background: post.userVote === -1 ? 'rgba(129, 140, 248, 0.16)' : 'transparent',
            }}
          >
            <ArrowBigDown size={22} fill={post.userVote === -1 ? '#818cf8' : 'none'} />
          </button>
        </div>

        {/* Main Post Body */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap', marginBottom: '7px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '11px',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '999px',
                background: flairStyle.bg,
                color: flairStyle.color,
                border: `1px solid ${flairStyle.color}44`,
              }}
            >
              <span>{flairStyle.emoji}</span>
              <span>{post.flair}</span>
            </span>
            <span style={{ fontSize: '11.5px', color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap' }}>
              Posted by
              <button
                type="button"
                onClick={() => onOpenProfile?.(post.handle)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  background: 'transparent',
                  padding: 0,
                  color: '#e2e8f0',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
                title={`View ${post.author}'s Explorer Profile`}
              >
                <span>{getRankProgress(post.authorXp ?? 150).tier.icon}</span>
                <span>{post.author}</span>
                <span style={{ color: '#7dd3fc', fontWeight: 500 }}>({post.handle})</span>
              </button>
              <span>
                • {post.timestamp}
                {post.editedAt && <em style={{ marginLeft: '5px', color: '#94a3b8' }}>(edited)</em>}
              </span>
            </span>
          </div>

          {editingPost ? (
            <form
              onSubmit={handleSavePostEdit}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '9px',
                marginBottom: '12px',
                padding: '12px',
                background: 'rgba(8, 14, 30, 0.85)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#7dd3fc' }}>
                  EDIT POST ({postEditMinsLeft}m left in edit window)
                </span>
              </div>
              <input
                type="text"
                value={editPostTitle}
                onChange={(e) => setEditPostTitle(e.target.value)}
                maxLength={180}
                required
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(148, 197, 255, 0.24)',
                  color: '#f8fafc',
                  fontSize: '14px',
                  fontWeight: 700,
                  boxSizing: 'border-box',
                }}
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {POST_FLAIRS.map((f) => {
                  const active = editPostFlair === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setEditPostFlair(f.id)}
                      style={{
                        padding: '3px 8px',
                        fontSize: '10.5px',
                        fontWeight: 700,
                        color: active ? f.color : '#94a3b8',
                        background: active ? f.bg : 'rgba(15, 23, 42, 0.65)',
                        border: active ? `1px solid ${f.color}` : '1px solid rgba(148, 197, 255, 0.14)',
                      }}
                    >
                      {f.emoji} {f.id}
                    </button>
                  );
                })}
              </div>
              <textarea
                rows={4}
                value={editPostNote}
                onChange={(e) => setEditPostNote(e.target.value)}
                maxLength={2000}
                required
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(148, 197, 255, 0.24)',
                  color: '#e2e8f0',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                  resize: 'vertical',
                  boxSizing: 'border-box',
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setEditingPost(false)}
                  style={{
                    padding: '6px 12px',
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
                  disabled={savingPostEdit}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '6px 14px',
                    fontSize: '12px',
                    fontWeight: 700,
                    color: '#fff',
                    background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                    opacity: savingPostEdit ? 0.65 : 1,
                  }}
                >
                  {savingPostEdit ? (
                    <VoxelSpinner size={12} label="Saving..." />
                  ) : (
                    <>
                      <Check size={13} /> Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '18px',
                  fontWeight: 700,
                  color: '#f8fafc',
                  margin: '0 0 10px',
                  lineHeight: 1.32,
                }}
              >
                {post.title}
              </h3>

              <p
                style={{
                  fontSize: '13.5px',
                  lineHeight: 1.65,
                  color: '#e2e8f0',
                  margin: '0 0 12px',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {post.note}
              </p>
            </>
          )}

          {/* Attached 3D Monument Card */}
          {post.monumentId && post.monumentName && (
            <button
              type="button"
              onClick={() => onFlyToMonument(post.monumentId)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '7px 12px',
                borderRadius: '10px',
                background: 'rgba(14, 165, 233, 0.14)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                color: '#bae6fd',
                fontSize: '12px',
                fontWeight: 600,
                marginBottom: '12px',
              }}
            >
              <span>{post.countryFlag}</span>
              <span>{post.monumentName}</span>
              <span style={{ color: '#7dd3fc', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Compass size={13} /> Fly on 3D Globe
              </span>
            </button>
          )}

          {/* Post Footer Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '12px',
                color: '#94a3b8',
              }}
            >
              <MessageSquare size={14} /> {post.commentCount} {post.commentCount === 1 ? 'Comment' : 'Comments'}
            </span>

            <button
              type="button"
              onClick={() => onSharePost?.(post)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '12px',
                color: '#7dd3fc',
                padding: '4px 9px',
                borderRadius: '7px',
                background: 'rgba(14, 165, 233, 0.14)',
                border: '1px solid rgba(56, 189, 248, 0.28)',
              }}
            >
              <Share2 size={13} />
              Share
            </button>

            {post.isOwner && postEditMinsLeft > 0 && !editingPost && (
              <button
                type="button"
                onClick={() => setEditingPost(true)}
                title={`Editable for ${postEditMinsLeft} more minute${postEditMinsLeft === 1 ? '' : 's'}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  color: '#7dd3fc',
                  padding: '4px 9px',
                  borderRadius: '7px',
                  background: 'rgba(14, 165, 233, 0.14)',
                  border: '1px solid rgba(56, 189, 248, 0.28)',
                }}
              >
                <Pencil size={12} /> Edit ({postEditMinsLeft}m left)
              </button>
            )}

            {post.isOwner ? (
              <button
                type="button"
                onClick={() => {
                  onDeletePost(post.id);
                  onBack();
                }}
                style={{
                  marginLeft: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '11.5px',
                  color: '#fda4af',
                  padding: '4px 9px',
                  borderRadius: '7px',
                  background: 'rgba(244, 63, 94, 0.14)',
                  border: '1px solid rgba(244, 63, 94, 0.3)',
                }}
              >
                <Trash2 size={12} /> Delete Post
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
                    });
                  }}
                  style={{
                    marginLeft: 'auto',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '11.5px',
                    color: '#94a3b8',
                    padding: '4px 9px',
                    borderRadius: '7px',
                    background: 'rgba(15, 23, 42, 0.65)',
                    border: '1px solid rgba(148, 197, 255, 0.14)',
                  }}
                >
                  <Flag size={11} /> Report
                </button>
              )
            )}
          </div>
        </div>
      </article>

      {/* Top-Level Comment Composer */}
      <form
        onSubmit={handleSubmitTop}
        className="glass-card"
        style={{ padding: '12px 14px', borderRadius: '13px', display: 'flex', flexDirection: 'column', gap: '8px' }}
      >
        <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#94a3b8' }}>
          {user ? `Comment as ${user.displayName} (@${user.username})` : 'Join the thread'}
        </div>
        <textarea
          rows={3}
          value={topReply}
          onChange={(e) => setTopReply(e.target.value)}
          placeholder={
            user
              ? `Share your thoughts, local tips, or reply in ${geo.displayTag}...`
              : 'Sign in with Google or email to join this discussion...'
          }
          maxLength={1500}
          style={{
            width: '100%',
            background: 'rgba(15, 23, 42, 0.78)',
            border: '1px solid rgba(148, 197, 255, 0.18)',
            borderRadius: '10px',
            padding: '9px 12px',
            fontSize: '12.5px',
            color: '#f8fafc',
            resize: 'vertical',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
        {error && (
          <div style={{ fontSize: '12px', color: '#fda4af' }}>{error}</div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <span style={{ fontSize: '11px', color: '#64748b' }}>Earn +8 XP for helpful replies</span>
          <button
            type="submit"
            disabled={submittingTop || (Boolean(user) && !topReply.trim())}
            style={{
              padding: '7px 14px',
              borderRadius: '9px',
              background: 'linear-gradient(135deg, #0284c7, #6366f1)',
              color: '#fff',
              fontSize: '12px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              opacity: submittingTop || (Boolean(user) && !topReply.trim()) ? 0.65 : 1,
            }}
          >
            {user ? (
              <>
                <Send size={13} /> {submittingTop ? 'Posting...' : 'Comment'}
              </>
            ) : (
              <>
                <LogIn size={13} /> Sign In to Reply
              </>
            )}
          </button>
        </div>
      </form>

      {/* Comments Sort Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 2px' }}>
        <span style={{ fontSize: '12px', fontWeight: 700, color: '#cbd5e1' }}>
          Discussion ({comments.filter((c) => !c.isDeleted).length})
        </span>
        <div style={{ display: 'inline-flex', gap: '6px' }}>
          {(['top', 'new'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setCommentSort(s)}
              style={{
                padding: '4px 9px',
                borderRadius: '7px',
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                background: commentSort === s ? 'rgba(56, 189, 248, 0.2)' : 'rgba(15, 23, 42, 0.6)',
                border: commentSort === s ? '1px solid rgba(56, 189, 248, 0.45)' : '1px solid rgba(148, 197, 255, 0.14)',
                color: commentSort === s ? '#7dd3fc' : '#94a3b8',
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Comments Tree */}
      {loading ? (
        <ThreadCommentsSkeleton />
      ) : tree.length === 0 ? (
        <div
          className="glass-card"
          style={{
            padding: '24px',
            borderRadius: '12px',
            textAlign: 'center',
            color: '#94a3b8',
            fontSize: '12.5px',
          }}
        >
          No replies yet — start the conversation in <strong style={{ color: '#e2e8f0' }}>{geo.displayTag}</strong>!
        </div>
      ) : (
        <div style={{ paddingBottom: '12px' }}>
          {tree.map((root) => renderNode(root, 0))}
        </div>
      )}
    </div>
  );
};
