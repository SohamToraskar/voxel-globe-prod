import React from 'react';
import { Cloud, Compass, LogIn, Sparkles, X } from 'lucide-react';

interface FirstVisitHintProps {
  isMobile: boolean;
  onDismiss: () => void;
  onSignIn: () => void;
}

export const FirstVisitWelcomeHint: React.FC<FirstVisitHintProps> = ({
  isMobile,
  onDismiss,
  onSignIn,
}) => {
  return (
    <div
      className="glass-panel-strong vg-fade-scale"
      role="status"
      style={{
        position: 'fixed',
        left: '50%',
        transform: 'translateX(-50%)',
        bottom: isMobile ? '80px' : '92px',
        zIndex: 42,
        width: isMobile ? 'calc(100vw - 24px)' : 'auto',
        maxWidth: '640px',
        padding: isMobile ? '10px 12px' : '9px 14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '10px',
        flexWrap: isMobile ? 'wrap' : 'nowrap',
        borderColor: 'rgba(56, 189, 248, 0.42)',
        boxShadow: '0 14px 36px rgba(2, 6, 23, 0.72)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0, flex: 1 }}>
        <span
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '7px',
            background: 'rgba(14, 165, 233, 0.2)',
            border: '1px solid rgba(56, 189, 248, 0.45)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#38bdf8',
            flexShrink: 0,
          }}
        >
          <Compass size={15} />
        </span>
        <div style={{ fontSize: isMobile ? '11.5px' : '12px', color: '#e2e8f0', lineHeight: 1.4 }}>
          <strong style={{ color: '#f8fafc' }}>Welcome to Voxel Globe!</strong> Click any country to explore 3D voxel landmarks, collect badges &amp; join <strong style={{ color: '#7dd3fc' }}>G/</strong> forums.
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0, marginLeft: 'auto' }}>
        <button
          type="button"
          onClick={() => {
            onDismiss();
            onSignIn();
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '5px 10px',
            fontSize: '11.5px',
            fontWeight: 700,
            color: '#fff',
            background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
            border: '1px solid rgba(125, 211, 252, 0.45)',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          <LogIn size={12} /> Sign In
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss welcome hint"
          style={{
            padding: '5px 8px',
            fontSize: '11px',
            fontWeight: 600,
            color: '#94a3b8',
            background: 'rgba(15, 23, 42, 0.78)',
            border: '1px solid rgba(148, 197, 255, 0.16)',
            cursor: 'pointer',
          }}
        >
          Got it
        </button>
      </div>
    </div>
  );
};

interface GuestSaveProgressNudgeProps {
  badgeCount: number;
  totalXp: number;
  isMobile: boolean;
  onSignIn: () => void;
  onDismiss: () => void;
}

export const GuestSaveProgressNudge: React.FC<GuestSaveProgressNudgeProps> = ({
  badgeCount,
  totalXp,
  isMobile,
  onSignIn,
  onDismiss,
}) => {
  return (
    <div
      className="glass-panel-strong vg-fade-scale"
      role="dialog"
      aria-label="Save your exploration progress"
      style={{
        position: 'fixed',
        right: isMobile ? '12px' : '18px',
        left: isMobile ? '12px' : 'auto',
        bottom: isMobile ? '80px' : '92px',
        zIndex: 55,
        width: isMobile ? 'auto' : '340px',
        padding: '13px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '9px',
        borderColor: 'rgba(56, 189, 248, 0.48)',
        background: 'linear-gradient(180deg, rgba(12, 24, 48, 0.96) 0%, rgba(8, 14, 30, 0.96) 100%)',
        boxShadow: '0 18px 46px rgba(2, 6, 23, 0.78)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <Cloud size={16} color="#38bdf8" />
          <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#f8fafc' }}>
            Save your {badgeCount} badges to the cloud!
          </span>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss save progress prompt"
          style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '1px' }}
        >
          <X size={15} />
        </button>
      </div>

      <div style={{ fontSize: '11.5px', color: '#cbd5e1', lineHeight: 1.45 }}>
        You’ve already earned <strong style={{ color: '#fbbf24' }}>{totalXp.toLocaleString()} XP</strong>! Sign in with Google to keep your Explorer Passport synced, review landmarks, and climb the global leaderboard.
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '7px' }}>
        <button
          type="button"
          onClick={onDismiss}
          style={{
            padding: '6px 10px',
            fontSize: '11.5px',
            color: '#94a3b8',
            background: 'rgba(15, 23, 42, 0.78)',
            border: '1px solid rgba(148, 197, 255, 0.16)',
            cursor: 'pointer',
          }}
        >
          Later
        </button>
        <button
          type="button"
          onClick={() => {
            onDismiss();
            onSignIn();
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '6px 12px',
            fontSize: '11.5px',
            fontWeight: 800,
            color: '#fff',
            background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
            border: '1px solid rgba(125, 211, 252, 0.5)',
            cursor: 'pointer',
          }}
        >
          <Sparkles size={12} /> Sign In &amp; Save
        </button>
      </div>
    </div>
  );
};
