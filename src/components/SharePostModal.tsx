import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Link2, MapPin, MessageSquare, Share2, X } from 'lucide-react';
import type { CommunityPost } from '../types/globe';
import {
  buildCommunityShareUrl,
  FLAIR_MAP,
  getGeoCommunityById,
  type GeoCommunityMeta,
} from '../data/communitySlugs';
import { playSfx } from '../engine/sfx';

export type ShareTarget =
  | { kind: 'post'; post: CommunityPost }
  | { kind: 'community'; community: GeoCommunityMeta; postCount?: number };

interface SharePostModalProps {
  target: ShareTarget;
  onClose: () => void;
}

export const SharePostModal: React.FC<SharePostModalProps> = ({ target, onClose }) => {
  const [copied, setCopied] = useState(false);

  const isPost = target.kind === 'post';
  const geo = isPost ? getGeoCommunityById(target.post.countryId) : target.community;
  const shareUrl = isPost
    ? buildCommunityShareUrl(target.post.countryId, target.post.id)
    : buildCommunityShareUrl(target.community.countryId);

  const headline = isPost
    ? `${geo.displayTag}: ${target.post.title}`
    : `Explore ${geo.displayTag} (${geo.name}) on Voxel Globe!`;

  const shareText = isPost
    ? `${geo.flag} ${geo.displayTag} — "${target.post.title}" on Voxel Globe`
    : `${geo.flag} Join ${geo.displayTag} on Voxel Globe — 3D voxel landmarks & explorer stories!`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // fallback textarea copy
      const el = document.createElement('textarea');
      el.value = shareUrl;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    playSfx('click');
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: headline, text: shareText, url: shareUrl });
      } catch {
        // user cancelled
      }
    }
  };

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const socialChannels = [
    {
      id: 'x',
      label: 'X / Twitter',
      emoji: '𝕏',
      color: '#e2e8f0',
      bg: 'rgba(15, 23, 42, 0.9)',
      border: 'rgba(148, 163, 184, 0.35)',
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      emoji: '💬',
      color: '#4ade80',
      bg: 'rgba(22, 163, 74, 0.16)',
      border: 'rgba(74, 222, 128, 0.4)',
      href: `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`,
    },
    {
      id: 'reddit',
      label: 'Reddit',
      emoji: '🟠',
      color: '#fb923c',
      bg: 'rgba(249, 115, 22, 0.16)',
      border: 'rgba(251, 146, 60, 0.42)',
      href: `https://www.reddit.com/submit?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(headline)}`,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      emoji: 'in',
      color: '#38bdf8',
      bg: 'rgba(14, 165, 233, 0.16)',
      border: 'rgba(56, 189, 248, 0.4)',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
  ];

  const flairStyle = isPost ? (FLAIR_MAP[target.post.flair] ?? FLAIR_MAP.Sighting) : null;

  return (
    <div
      className="modal-backdrop"
      style={{ zIndex: 115 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-card glass-panel-strong"
        style={{
          width: 'min(520px, 94vw)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          padding: 0,
        }}
      >
        <div className="voxel-biome-strip" />

        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '13px 16px',
            borderBottom: '1px solid rgba(56, 189, 248, 0.2)',
            background: 'rgba(8, 14, 30, 0.92)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Share2 size={15} color="#38bdf8" />
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '14px',
                fontWeight: 800,
                color: '#f8fafc',
              }}
            >
              {isPost ? 'Share Thread' : `Share ${geo.displayTag}`}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            style={{
              width: '28px',
              height: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#94a3b8',
              background: 'rgba(15, 23, 42, 0.75)',
              border: '1px solid rgba(148, 197, 255, 0.16)',
            }}
          >
            <X size={14} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Rich Preview Card */}
          <div
            style={{
              padding: '13px 14px',
              background:
                'linear-gradient(135deg, rgba(14, 165, 233, 0.14), rgba(99, 102, 241, 0.12) 60%, rgba(15, 23, 42, 0.85))',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              gap: '7px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap', fontSize: '11.5px' }}>
              <span style={{ fontSize: '16px' }}>{geo.flag}</span>
              <span style={{ fontWeight: 800, color: '#7dd3fc' }}>{geo.displayTag}</span>
              {isPost && flairStyle && (
                <span
                  style={{
                    padding: '1px 7px',
                    fontSize: '10px',
                    fontWeight: 700,
                    color: flairStyle.color,
                    background: flairStyle.bg,
                    border: `1px solid ${flairStyle.color}44`,
                  }}
                >
                  {flairStyle.emoji} {target.post.flair}
                </span>
              )}
              {isPost && (
                <span style={{ color: '#94a3b8' }}>by {target.post.handle}</span>
              )}
            </div>

            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '15px',
                fontWeight: 700,
                color: '#f8fafc',
                lineHeight: 1.35,
              }}
            >
              {isPost ? target.post.title : `${geo.name} Explorer Community`}
            </div>

            {isPost ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '11px', color: '#cbd5e1', flexWrap: 'wrap' }}>
                <span>▲ {target.post.score} karma</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <MessageSquare size={11} color="#7dd3fc" /> {target.post.commentCount}{' '}
                  {target.post.commentCount === 1 ? 'reply' : 'replies'}
                </span>
                {target.post.monumentName && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#fde68a' }}>
                    <MapPin size={11} /> {target.post.monumentName}
                  </span>
                )}
              </div>
            ) : (
              <div style={{ fontSize: '11.5px', color: '#cbd5e1', lineHeight: 1.45 }}>
                {geo.description}
              </div>
            )}
          </div>

          {/* Direct Deep Link Copy Box */}
          <div>
            <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#94a3b8', marginBottom: '6px', letterSpacing: '0.04em' }}>
              DIRECT LINK — OPENS THIS {isPost ? 'THREAD' : 'COMMUNITY'} AUTOMATICALLY
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '8px 10px',
                  background: 'rgba(8, 14, 30, 0.9)',
                  border: '1px solid rgba(148, 197, 255, 0.22)',
                }}
              >
                <Link2 size={13} color="#7dd3fc" style={{ flexShrink: 0 }} />
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  onFocus={(e) => e.currentTarget.select()}
                  aria-label="Shareable direct link"
                  style={{
                    flex: 1,
                    minWidth: 0,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#e0f2fe',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11.5px',
                  }}
                />
              </div>
              <button
                type="button"
                onClick={handleCopy}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  fontSize: '12px',
                  fontWeight: 800,
                  color: copied ? '#052e16' : '#fff',
                  background: copied
                    ? 'linear-gradient(135deg, #4ade80, #22c55e)'
                    : 'linear-gradient(135deg, #0284c7, #4f46e5)',
                  border: copied
                    ? '1px solid #86efac'
                    : '1px solid rgba(125, 211, 252, 0.5)',
                  flexShrink: 0,
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* One-Click Social Share Grid */}
          <div>
            <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#94a3b8', marginBottom: '7px', letterSpacing: '0.04em' }}>
              SHARE VIA
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
              {socialChannels.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    padding: '9px 11px',
                    background: ch.bg,
                    border: `1px solid ${ch.border}`,
                    color: ch.color,
                    fontSize: '12px',
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '14px', fontWeight: 800 }}>{ch.emoji}</span>
                    <span>{ch.label}</span>
                  </span>
                  <ExternalLink size={12} style={{ opacity: 0.7 }} />
                </a>
              ))}
            </div>

            {canNativeShare && (
              <button
                type="button"
                onClick={handleNativeShare}
                style={{
                  marginTop: '8px',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '7px',
                  padding: '8px 12px',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#e0f2fe',
                  background: 'rgba(14, 165, 233, 0.16)',
                  border: '1px solid rgba(56, 189, 248, 0.36)',
                }}
              >
                <Share2 size={13} /> More Share Options...
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
