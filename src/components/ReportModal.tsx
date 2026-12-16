import React, { useState } from 'react';
import { Check, Flag, ShieldAlert, X } from 'lucide-react';
import { reportCommunityContent, type ReportReason } from '../api/client';
import { VoxelSpinner } from './VoxelSkeletons';

export interface ReportTarget {
  targetType: 'post' | 'comment' | 'review';
  targetId: string;
  label: string;
  onRemoved?: (softDeleted: boolean) => void;
}

const REPORT_REASONS: { id: ReportReason; title: string; desc: string }[] = [
  { id: 'spam', title: 'Spam or scam links', desc: 'Promotional links, repetitive flooding, or off-topic spam' },
  { id: 'harassment', title: 'Harassment or abuse', desc: 'Personal attacks, bullying, or threats toward explorers' },
  { id: 'hate_speech', title: 'Hate speech or slurs', desc: 'Discrimination, slurs, or hateful content' },
  { id: 'inappropriate', title: 'NSFW or inappropriate', desc: 'Explicit, graphic, or unsafe content' },
  { id: 'misinformation', title: 'False or misleading info', desc: 'Intentionally fabricated landmark or travel safety info' },
];

interface ReportModalProps {
  target: ReportTarget;
  onClose: () => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({ target, onClose }) => {
  const [reason, setReason] = useState<ReportReason>('spam');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await reportCommunityContent({
        targetType: target.targetType,
        targetId: target.targetId,
        reason,
        details: details.trim() || undefined,
      });
      setDoneMsg(res.message);
      if (res.autoRemoved) {
        target.onRemoved?.(Boolean(res.softDeleted));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit report.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      style={{ zIndex: 120 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-card glass-panel-strong"
        style={{
          width: 'min(480px, 94vw)',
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
            padding: '12px 16px',
            borderBottom: '1px solid rgba(251, 113, 133, 0.25)',
            background: 'rgba(8, 14, 30, 0.92)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldAlert size={16} color="#fb7185" />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 800, color: '#f8fafc' }}>
              Report {target.targetType === 'post' ? 'Post' : target.targetType === 'comment' ? 'Reply' : 'Review'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close report dialog"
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
        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {doneMsg ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center', textAlign: 'center', padding: '10px 4px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  background: 'rgba(16, 185, 129, 0.18)',
                  border: '1px solid rgba(52, 211, 153, 0.45)',
                  color: '#4ade80',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Check size={20} />
              </div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#f8fafc', lineHeight: 1.45 }}>
                {doneMsg}
              </div>
              <button
                type="button"
                onClick={onClose}
                style={{
                  padding: '7px 16px',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#fff',
                  background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                  border: '1px solid rgba(125, 211, 252, 0.45)',
                }}
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '11.5px', color: '#94a3b8', lineHeight: 1.4 }}>
                Reporting <strong style={{ color: '#e2e8f0' }}>{target.label}</strong>. Tell us why this content breaks community guidelines so our moderation system can review it.
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {REPORT_REASONS.map((opt) => {
                  const active = reason === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setReason(opt.id)}
                      style={{
                        textAlign: 'left',
                        padding: '8px 10px',
                        background: active ? 'rgba(244, 63, 94, 0.14)' : 'rgba(15, 23, 42, 0.72)',
                        border: active
                          ? '1px solid rgba(251, 113, 133, 0.55)'
                          : '1px solid rgba(148, 197, 255, 0.14)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px',
                      }}
                    >
                      <span style={{ fontSize: '12px', fontWeight: 700, color: active ? '#fecdd3' : '#f1f5f9' }}>
                        {opt.title}
                      </span>
                      <span style={{ fontSize: '10.5px', color: '#94a3b8' }}>{opt.desc}</span>
                    </button>
                  );
                })}
              </div>

              <textarea
                rows={2}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                maxLength={300}
                placeholder="Optional note for moderation log..."
                style={{
                  width: '100%',
                  padding: '7px 9px',
                  background: 'rgba(15, 23, 42, 0.88)',
                  border: '1px solid rgba(148, 197, 255, 0.2)',
                  color: '#e2e8f0',
                  fontSize: '12px',
                  fontFamily: 'inherit',
                  boxSizing: 'border-box',
                }}
              />

              {error && (
                <div style={{ fontSize: '11.5px', color: '#fda4af' }}>{error}</div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '2px' }}>
                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    padding: '7px 12px',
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
                  disabled={submitting}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 14px',
                    fontSize: '12px',
                    fontWeight: 700,
                    color: '#fff',
                    background: 'linear-gradient(135deg, #e11d48, #be123c)',
                    border: '1px solid rgba(251, 113, 133, 0.5)',
                    opacity: submitting ? 0.65 : 1,
                  }}
                >
                  {submitting ? (
                    <VoxelSpinner size={12} label="Submitting..." />
                  ) : (
                    <>
                      <Flag size={12} /> Submit Report
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
