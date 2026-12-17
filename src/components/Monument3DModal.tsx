import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  RotateCw,
  Layers,
  Moon,
  Sun,
  Grid3X3,
  RefreshCcw,
  Award,
  CheckCircle2,
  Box,
  Sparkles,
} from 'lucide-react';
import { MonumentData } from '../types/globe';
import { MonumentPreviewEngine } from '../engine/MonumentPreviewEngine';
import { useMediaQuery } from '../hooks/useMediaQuery';

interface Monument3DModalProps {
  monument: MonumentData | null;
  isUnlocked: boolean;
  dailyBadgesRemaining: number;
  dailyBadgeLimit: number;
  onCollectBadge: (monument: MonumentData) => void;
  onUndoBadge: (monument: MonumentData) => void;
  onClose: () => void;
}

export const Monument3DModal: React.FC<Monument3DModalProps> = ({
  monument,
  isUnlocked,
  dailyBadgesRemaining,
  dailyBadgeLimit,
  onCollectBadge,
  onUndoBadge,
  onClose,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<MonumentPreviewEngine | null>(null);
  const [voxelCount, setVoxelCount] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [exploded, setExploded] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [nightLight, setNightLight] = useState(false);
  const isSm = useMediaQuery('(max-width: 639px)');
  const isMobile = useMediaQuery('(max-width: 767px)');

  useEffect(() => {
    if (!monument || !stageRef.current) return;
    const engine = new MonumentPreviewEngine(stageRef.current, {
      interactive: true,
      autoRotate: true,
      showGridFloor: true,
    });
    engineRef.current = engine;
    engine.onCountReady = (n) => setVoxelCount(n);
    const count = engine.setMonument(monument.modelType);
    setVoxelCount(count);
    setAutoRotate(true);
    setExploded(false);
    setWireframe(false);
    setNightLight(false);

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, [monument]);

  useEffect(() => {
    engineRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  useEffect(() => {
    engineRef.current?.setExplode(exploded);
  }, [exploded]);

  useEffect(() => {
    engineRef.current?.setWireframe(wireframe);
  }, [wireframe]);

  useEffect(() => {
    engineRef.current?.setNightLighting(nightLight);
  }, [nightLight]);

  if (!monument) return null;

  return (
    <div
      className="modal-backdrop"
      style={{ padding: isSm ? '8px' : '20px' }}
      onClick={onClose}
    >
      <div
        className="modal-card glass-panel-strong"
        style={{
          width: isSm ? '100%' : 'min(1040px, 100%)',
          height: isMobile ? '92dvh' : 'min(86vh, 720px)',
          maxHeight: isMobile ? '92dvh' : 'min(86vh, 720px)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: isSm ? '10px 12px' : '15px 20px',
            borderBottom: '1px solid rgba(148, 197, 255, 0.14)',
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? 'stretch' : 'center',
            justifyContent: 'space-between',
            gap: isMobile ? '8px' : '12px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: isSm ? '8px' : '12px', minWidth: 0 }}>
              <span style={{ fontSize: isSm ? '20px' : '24px', flexShrink: 0 }}>{monument.countryFlag}</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: isSm ? '15.5px' : '19px',
                      fontWeight: 700,
                      color: '#f8fafc',
                      lineHeight: 1.2,
                    }}
                  >
                    {monument.name}
                  </h2>
                  <span
                    style={{
                      padding: isSm ? '2px 7px' : '3px 9px',
                      borderRadius: '999px',
                      fontSize: isSm ? '10px' : '11px',
                      fontWeight: 600,
                      background: 'rgba(56, 189, 248, 0.18)',
                      border: '1px solid rgba(56, 189, 248, 0.4)',
                      color: '#7dd3fc',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {isSm ? '3D Studio' : '3D Studio Mode'}
                  </span>
                </div>
                <div style={{ fontSize: isSm ? '11px' : '12px', color: '#94a3b8', marginTop: '2px' }}>
                  {monument.city}, {monument.countryName}
                  {!isSm && ` • ${monument.architecturalStyle}`} •{' '}
                  <span style={{ fontFamily: 'var(--font-mono)', color: '#cbd5e1' }}>
                    {voxelCount} voxel blocks
                  </span>
                </div>
              </div>
            </div>

            {isMobile && (
              <button
                onClick={onClose}
                aria-label="Close 3D Studio Mode"
                title="Close 3D Studio Mode"
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '10px',
                  background: 'rgba(15, 23, 42, 0.7)',
                  border: '1px solid rgba(148, 197, 255, 0.18)',
                  color: '#cbd5e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
            {isUnlocked ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', width: isMobile ? '100%' : undefined }}>
                <div
                  style={{
                    flex: isMobile ? 1 : undefined,
                    padding: isSm ? '7px 10px' : '8px 14px',
                    borderRadius: '10px',
                    background: 'rgba(16, 185, 129, 0.18)',
                    border: '1px solid rgba(52, 211, 153, 0.45)',
                    color: '#6ee7b7',
                    fontSize: isSm ? '12px' : '12.5px',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}
                >
                  <CheckCircle2 size={15} style={{ flexShrink: 0 }} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    Badge Unlocked: {monument.badgeName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onUndoBadge(monument)}
                  title="Collected by mistake? Undo this badge"
                  style={{
                    padding: isSm ? '7px 10px' : '8px 11px',
                    borderRadius: '10px',
                    background: 'rgba(15, 23, 42, 0.85)',
                    border: '1px solid rgba(148, 163, 184, 0.35)',
                    color: '#cbd5e1',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  Undo
                </button>
              </div>
            ) : (
              <button
                onClick={() => onCollectBadge(monument)}
                style={{
                  width: isMobile ? '100%' : undefined,
                  padding: isSm ? '7px 10px' : '8px 14px',
                  borderRadius: '10px',
                  background:
                    dailyBadgesRemaining <= 0
                      ? 'rgba(51, 65, 85, 0.65)'
                      : 'linear-gradient(135deg, #f59e0b, #eab308)',
                  border: dailyBadgesRemaining <= 0 ? '1px solid rgba(148, 163, 184, 0.4)' : 'none',
                  color: dailyBadgesRemaining <= 0 ? '#e2e8f0' : '#0f172a',
                  fontSize: isSm ? '12px' : '12.5px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}
              >
                <Award size={15} style={{ flexShrink: 0 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {dailyBadgesRemaining <= 0
                    ? `Daily Limit Reached (${dailyBadgeLimit}/${dailyBadgeLimit})`
                    : `Collect "${monument.badgeName}" (${dailyBadgesRemaining}/${dailyBadgeLimit} left)`}
                </span>
              </button>
            )}

            {!isMobile && (
              <button
                onClick={onClose}
                aria-label="Close 3D Studio Mode"
                title="Close 3D Studio Mode"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '10px',
                  background: 'rgba(15, 23, 42, 0.7)',
                  border: '1px solid rgba(148, 197, 255, 0.18)',
                  color: '#cbd5e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Body: Full 3D Viewport + Side/Bottom Architectural Callouts */}
        <div
          style={
            isMobile
              ? {
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  minHeight: 0,
                  overflow: 'hidden',
                }
              : {
                  flex: 1,
                  display: 'grid',
                  gridTemplateColumns: '1fr 290px',
                  minHeight: 0,
                }
          }
        >
          {/* 3D Canvas Stage */}
          <div
            style={{
              position: 'relative',
              height: isMobile ? '46%' : undefined,
              minHeight: isMobile ? '220px' : undefined,
              maxHeight: isMobile ? '340px' : undefined,
              flexShrink: isMobile ? 0 : undefined,
              overflow: 'hidden',
              touchAction: 'none',
              background: nightLight
                ? 'radial-gradient(circle at 50% 42%, rgba(99, 102, 241, 0.24) 0%, #030712 75%)'
                : 'radial-gradient(circle at 50% 42%, rgba(56, 189, 248, 0.2) 0%, #050a18 75%)',
            }}
          >
            <div ref={stageRef} style={{ width: '100%', height: '100%', touchAction: 'none' }} />

            {/* Interactive 3D Controls Bar */}
            <div
              className="glass-panel"
              style={
                isMobile
                  ? {
                      position: 'absolute',
                      bottom: '8px',
                      left: '8px',
                      right: '8px',
                      borderRadius: '12px',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexWrap: 'wrap',
                      gap: '4px',
                    }
                  : {
                      position: 'absolute',
                      bottom: '16px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      borderRadius: '14px',
                      padding: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }
              }
            >
              <button
                onClick={() => setAutoRotate((v) => !v)}
                className={`nav-link-btn ${autoRotate ? 'active' : ''}`}
                style={{ padding: isMobile ? '5px 7px' : '7px 11px', fontSize: isMobile ? '10.5px' : '12px', gap: isMobile ? '4px' : undefined }}
              >
                <RotateCw size={isMobile ? 12 : 14} />
                <span>Spin</span>
              </button>
              <button
                onClick={() => setExploded((v) => !v)}
                className={`nav-link-btn ${exploded ? 'active' : ''}`}
                style={{ padding: isMobile ? '5px 7px' : '7px 11px', fontSize: isMobile ? '10.5px' : '12px', gap: isMobile ? '4px' : undefined }}
              >
                <Layers size={isMobile ? 12 : 14} />
                <span>Explode</span>
              </button>
              <button
                onClick={() => setWireframe((v) => !v)}
                className={`nav-link-btn ${wireframe ? 'active' : ''}`}
                style={{ padding: isMobile ? '5px 7px' : '7px 11px', fontSize: isMobile ? '10.5px' : '12px', gap: isMobile ? '4px' : undefined }}
              >
                <Grid3X3 size={isMobile ? 12 : 14} />
                <span>{isSm ? 'Wire' : 'Wireframe'}</span>
              </button>
              <button
                onClick={() => setNightLight((v) => !v)}
                className={`nav-link-btn ${nightLight ? 'active' : ''}`}
                style={{ padding: isMobile ? '5px 7px' : '7px 11px', fontSize: isMobile ? '10.5px' : '12px', gap: isMobile ? '4px' : undefined }}
              >
                {nightLight ? <Moon size={isMobile ? 12 : 14} /> : <Sun size={isMobile ? 12 : 14} />}
                <span>{isSm ? (nightLight ? 'Night' : 'Day') : nightLight ? 'Night Glow' : 'Daylight'}</span>
              </button>
              <button
                onClick={() => engineRef.current?.resetCamera()}
                className="nav-link-btn"
                style={{ padding: isMobile ? '5px 7px' : '7px 10px', fontSize: isMobile ? '10.5px' : '12px' }}
                title="Reset camera angle"
              >
                <RefreshCcw size={isMobile ? 12 : 14} />
              </button>
            </div>
          </div>

          {/* Right/Bottom Architecture Inspector Panel */}
          <div
            className="thin-scroll"
            style={{
              flex: isMobile ? 1 : undefined,
              minHeight: isMobile ? 0 : undefined,
              borderLeft: isMobile ? 'none' : '1px solid rgba(148, 197, 255, 0.14)',
              borderTop: isMobile ? '1px solid rgba(148, 197, 255, 0.14)' : 'none',
              padding: isSm ? '12px 14px' : '18px 16px',
              overflowY: 'auto',
              overflowX: 'hidden',
              background: 'rgba(8, 13, 28, 0.5)',
            }}
          >
            <div
              style={{
                fontSize: '10.5px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#7dd3fc',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: '12px',
              }}
            >
              <Box size={13} />
              Architectural Highlights
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {monument.callouts.map((c, idx) => (
                <div
                  key={idx}
                  className="glass-card"
                  style={{ padding: '11px 12px', borderRadius: '12px' }}
                >
                  <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#f8fafc', marginBottom: '3px' }}>
                    {idx + 1}. {c.label}
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#94a3b8', lineHeight: 1.45 }}>
                    {c.detail}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: '18px',
                fontSize: '10.5px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#fbbf24',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: '10px',
              }}
            >
              <Sparkles size={13} />
              Blueprint Telemetry
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8' }}>
                <span>Year Completed</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: '#f1f5f9' }}>{monument.yearBuilt}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8' }}>
                <span>Real Height</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: '#7dd3fc' }}>{monument.height}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8' }}>
                <span>Category</span>
                <span style={{ color: '#f1f5f9' }}>{monument.category}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8' }}>
                <span>UNESCO Heritage</span>
                <span style={{ color: monument.unesco ? '#34d399' : '#94a3b8' }}>
                  {monument.unesco ? 'Designated Site' : 'National Icon'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
