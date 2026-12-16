import React, { useState } from 'react';
import { Bug, CheckCircle2, Landmark, MessageSquarePlus, Send, Sparkles, X } from 'lucide-react';
import { submitUserFeedback, type FeedbackCategory } from '../api/client';
import type { ExplorerUser } from '../types/globe';
import { VoxelSpinner } from './VoxelSkeletons';

interface FeedbackModalProps {
  currentUser: ExplorerUser | null;
  onClose: () => void;
}

const CATEGORIES: { id: FeedbackCategory; label: string; desc: string; icon: React.ReactNode; accent: string }[] = [
  { id: 'bug', label: 'Bug Report', desc: 'Something broken or glitching', icon: <Bug size={14} />, accent: '#fb7185' },
  { id: 'landmark_request', label: 'Request Landmark', desc: 'Suggest a 3D place to add', icon: <Landmark size={14} />, accent: '#fbbf24' },
  { id: 'feature', label: 'Feature Idea', desc: 'New mechanic or UI improvement', icon: <Sparkles size={14} />, accent: '#38bdf8' },
  { id: 'other', label: 'General Feedback', desc: 'Anything else on your mind', icon: <MessageSquarePlus size={14} />, accent: '#a78bfa' },
];

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ currentUser, onClose }) => {
  const [category, setCategory] = useState<FeedbackCategory>('bug');
  const [message, setMessage] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (message.trim().length < 8) {
      setError('Please enter at least 8 characters so we can act on your note.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await submitUserFeedback({
        category,
        message: message.trim(),
        contactEmail: !currentUser && contactEmail.trim() ? contactEmail.trim() : undefined,
        pageUrl: typeof window !== 'undefined' ? window.location.pathname + window.location.search : '',
      });
      setDoneMsg(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send feedback.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      onClick={() => !submitting && onClose()}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 105,
        background: 'rgba(3, 6, 15, 0.78)',
        backdropFilter: 'blur(7px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        className="glass-panel-strong vg-fade-scale"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '470px',
          padding: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          borderColor: 'rgba(56, 189, 248, 0.35)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageSquarePlus size={17} color="#38bdf8" />
            <span style={{ fontSize: '14px', fontWeight: 800, color: '#f8fafc' }}>
              Send Feedback &amp; Report Bugs
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close feedback modal"
            style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '2px' }}
          >
            <X size={17} />
          </button>
        </div>

        {doneMsg ? (
          <div style={{ textAlign: 'center', padding: '18px 8px', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            <CheckCircle2 size={32} color="#34d399" />
            <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#f8fafc' }}>{doneMsg}</div>
            <div style={{ fontSize: '11.5px', color: '#94a3b8' }}>
              We read every bug report and landmark request to make Voxel Globe better.
            </div>
            <button
              type="button"
              onClick={onClose}
              style={{
                marginTop: '4px',
                padding: '7px 18px',
                fontSize: '12px',
                fontWeight: 700,
                color: '#fff',
                background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                border: '1px solid rgba(125, 211, 252, 0.45)',
                cursor: 'pointer',
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '7px' }}>
              {CATEGORIES.map((c) => {
                const active = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCategory(c.id)}
                    style={{
                      textAlign: 'left',
                      padding: '8px 10px',
                      background: active ? `${c.accent}20` : 'rgba(15, 23, 42, 0.72)',
                      border: `1px solid ${active ? c.accent : 'rgba(148, 197, 255, 0.16)'}`,
                      color: active ? '#f8fafc' : '#cbd5e1',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '2px',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 700, color: active ? c.accent : '#e2e8f0' }}>
                      {c.icon} {c.label}
                    </span>
                    <span style={{ fontSize: '10.5px', color: '#94a3b8' }}>{c.desc}</span>
                  </button>
                );
              })}
            </div>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              maxLength={1200}
              required
              placeholder={
                category === 'bug'
                  ? 'Describe what happened and how we can reproduce it...'
                  : category === 'landmark_request'
                    ? 'Which country & landmark would you love to see built in 3D voxels?'
                    : 'Share your suggestion or feedback...'
              }
              style={{
                width: '100%',
                padding: '9px 11px',
                background: 'rgba(8, 14, 30, 0.88)',
                border: '1px solid rgba(148, 197, 255, 0.22)',
                color: '#f8fafc',
                fontSize: '12.5px',
                lineHeight: 1.5,
                resize: 'vertical',
              }}
            />

            {!currentUser && (
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="Optional email (if you'd like a follow-up)"
                maxLength={160}
                style={{
                  width: '100%',
                  padding: '8px 11px',
                  background: 'rgba(8, 14, 30, 0.88)',
                  border: '1px solid rgba(148, 197, 255, 0.2)',
                  color: '#f8fafc',
                  fontSize: '12px',
                }}
              />
            )}

            {error && <div style={{ fontSize: '11.5px', color: '#fda4af' }}>{error}</div>}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '10.5px', color: '#64748b' }}>
                {currentUser ? `Sending as @${currentUser.username}` : 'Sending as Guest'} · {message.length}/1200
              </span>
              <div style={{ display: 'flex', gap: '7px' }}>
                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    padding: '7px 12px',
                    fontSize: '12px',
                    color: '#94a3b8',
                    background: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid rgba(148, 197, 255, 0.16)',
                    cursor: 'pointer',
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
                    gap: '6px',
                    padding: '7px 14px',
                    fontSize: '12px',
                    fontWeight: 700,
                    color: '#fff',
                    background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                    border: '1px solid rgba(125, 211, 252, 0.45)',
                    cursor: 'pointer',
                  }}
                >
                  {submitting ? (
                    <VoxelSpinner size={12} label="Sending..." />
                  ) : (
                    <>
                      <Send size={12} /> Send Feedback
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
