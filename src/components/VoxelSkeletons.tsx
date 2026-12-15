import React from 'react';

export const VoxelSpinner: React.FC<{ size?: number; label?: string }> = ({
  size = 14,
  label,
}) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
    <span
      className="voxel-spinner"
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden="true"
    />
    {label && <span>{label}</span>}
  </span>
);

export const FeedSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} aria-busy="true" aria-label="Loading posts">
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="glass-card"
        style={{
          display: 'flex',
          overflow: 'hidden',
          opacity: 1 - i * 0.14,
        }}
      >
        {/* Left vote rail skeleton */}
        <div
          style={{
            width: '46px',
            background: 'rgba(6, 12, 28, 0.55)',
            borderRight: '1px solid rgba(148, 197, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '12px 6px',
            gap: '8px',
            flexShrink: 0,
          }}
        >
          <div className="voxel-skeleton" style={{ width: '18px', height: '18px' }} />
          <div className="voxel-skeleton" style={{ width: '20px', height: '12px' }} />
          <div className="voxel-skeleton" style={{ width: '18px', height: '18px' }} />
        </div>

        {/* Right content skeleton */}
        <div style={{ flex: 1, padding: '13px 15px', display: 'flex', flexDirection: 'column', gap: '9px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="voxel-skeleton" style={{ width: '20px', height: '20px' }} />
            <div className="voxel-skeleton" style={{ width: '84px', height: '12px' }} />
            <div className="voxel-skeleton" style={{ width: '110px', height: '12px' }} />
            <div className="voxel-skeleton" style={{ width: '62px', height: '15px' }} />
          </div>
          <div className="voxel-skeleton" style={{ width: '76%', height: '17px' }} />
          <div className="voxel-skeleton" style={{ width: '96%', height: '12px' }} />
          <div className="voxel-skeleton" style={{ width: '68%', height: '12px' }} />
          <div style={{ display: 'flex', gap: '8px', marginTop: '2px' }}>
            <div className="voxel-skeleton" style={{ width: '88px', height: '22px' }} />
            <div className="voxel-skeleton" style={{ width: '64px', height: '22px' }} />
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const RightSidebarFeedSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} aria-busy="true" aria-label="Loading country community posts">
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        style={{
          background: 'rgba(13, 22, 43, 0.72)',
          border: '1px solid rgba(148, 197, 255, 0.14)',
          padding: '10px 11px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          opacity: 1 - i * 0.18,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div className="voxel-skeleton" style={{ width: '22px', height: '22px' }} />
            <div className="voxel-skeleton" style={{ width: '92px', height: '11px' }} />
          </div>
          <div className="voxel-skeleton" style={{ width: '54px', height: '14px' }} />
        </div>
        <div className="voxel-skeleton" style={{ width: '88%', height: '14px' }} />
        <div className="voxel-skeleton" style={{ width: '100%', height: '11px' }} />
        <div className="voxel-skeleton" style={{ width: '65%', height: '11px' }} />
        <div style={{ display: 'flex', gap: '8px', paddingTop: '4px' }}>
          <div className="voxel-skeleton" style={{ width: '66px', height: '22px' }} />
          <div className="voxel-skeleton" style={{ width: '74px', height: '22px' }} />
        </div>
      </div>
    ))}
  </div>
);

export const ThreadCommentsSkeleton: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }} aria-busy="true" aria-label="Loading discussion">
    {[0, 1].map((idx) => (
      <div
        key={idx}
        style={{
          marginLeft: idx === 1 ? '22px' : '0',
          paddingLeft: idx === 1 ? '12px' : '0',
          borderLeft: idx === 1 ? '2px solid rgba(56, 189, 248, 0.2)' : 'none',
        }}
      >
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.5)',
            border: '1px solid rgba(148, 197, 255, 0.1)',
            padding: '11px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="voxel-skeleton" style={{ width: '24px', height: '24px' }} />
            <div className="voxel-skeleton" style={{ width: '105px', height: '12px' }} />
            <div className="voxel-skeleton" style={{ width: '58px', height: '11px' }} />
          </div>
          <div className="voxel-skeleton" style={{ width: '92%', height: '12px' }} />
          <div className="voxel-skeleton" style={{ width: '62%', height: '12px' }} />
        </div>
      </div>
    ))}
  </div>
);

export const ProfileSkeleton: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} aria-busy="true" aria-label="Loading explorer profile">
    {/* Hero card skeleton */}
    <div
      style={{
        padding: '16px',
        background: 'rgba(15, 23, 42, 0.72)',
        border: '1px solid rgba(56, 189, 248, 0.22)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div className="voxel-skeleton" style={{ width: '68px', height: '68px', flexShrink: 0 }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="voxel-skeleton" style={{ width: '185px', height: '20px' }} />
          <div className="voxel-skeleton" style={{ width: '230px', height: '13px' }} />
        </div>
      </div>
      <div className="voxel-skeleton" style={{ width: '88%', height: '13px' }} />
      <div className="voxel-skeleton" style={{ width: '100%', height: '42px' }} />
    </div>

    {/* 4 stat cards skeleton */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '8px' }}>
      {[0, 1, 2, 3].map((k) => (
        <div key={k} className="glass-card" style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
          <div className="voxel-skeleton" style={{ width: '80px', height: '10px' }} />
          <div className="voxel-skeleton" style={{ width: '54px', height: '20px' }} />
        </div>
      ))}
    </div>

    {/* Breakdown skeleton */}
    <div className="glass-card" style={{ padding: '14px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' }}>
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <div key={k} className="voxel-skeleton" style={{ height: '34px' }} />
      ))}
    </div>
  </div>
);
