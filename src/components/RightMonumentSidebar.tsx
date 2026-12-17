import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Calendar,
  Ruler,
  Sparkles,
  Box,
  Award,
  Volume2,
  Square,
  CheckCircle2,
  Compass,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Clock,
  RotateCcw,
} from 'lucide-react';
import { ExplorerUser, MonumentData } from '../types/globe';
import { MonumentPreviewEngine } from '../engine/MonumentPreviewEngine';
import { buildVoxelMonument } from '../engine/voxelModels';
import { useIsMobileViewport } from '../hooks/useMediaQuery';
import { LandmarkReviewsSection } from './LandmarkReviewsSection';
import type { ReportTarget } from './ReportModal';

interface RightMonumentSidebarProps {
  monument: MonumentData | null;
  isUnlocked: boolean;
  user?: ExplorerUser | null;
  dailyBadgesRemaining: number;
  dailyBadgeLimit: number;
  onCollectBadge: (monument: MonumentData) => void;
  onUndoBadge: (monument: MonumentData) => void;
  onOpen3DMode: (monument: MonumentData) => void;
  onSyncBeforeReview?: () => Promise<void>;
  onOpenAuth?: () => void;
  onOpenProfile?: (handle: string) => void;
  onXpEarned?: (amount: number, label: string) => void;
  onReportTarget?: (target: ReportTarget) => void;
  onModerationNotice?: (message: string) => void;
  onClose: () => void;
}

function formatUtcResetCountdown(): string {
  const now = new Date();
  const nextMidnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
  const diffMin = Math.max(1, Math.ceil((nextMidnight - now.getTime()) / 60_000));
  const hrs = Math.floor(diffMin / 60);
  const mins = diffMin % 60;
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
}

function formatCoord(lat: number, lon: number): string {
  const latStr = `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}`;
  const lonStr = `${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? 'E' : 'W'}`;
  return `${latStr}, ${lonStr}`;
}

export const RightMonumentSidebar: React.FC<RightMonumentSidebarProps> = ({
  monument,
  isUnlocked,
  user = null,
  dailyBadgesRemaining,
  dailyBadgeLimit,
  onCollectBadge,
  onUndoBadge,
  onOpen3DMode,
  onSyncBeforeReview,
  onOpenAuth,
  onOpenProfile,
  onXpEarned,
  onReportTarget,
  onModerationNotice,
  onClose,
}) => {
  const isMobile = useIsMobileViewport();
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const previewEngineRef = useRef<MonumentPreviewEngine | null>(null);
  const [voxelCount, setVoxelCount] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [mobileCollapsed, setMobileCollapsed] = useState(false);
  const [reviewsPaneMode, setReviewsPaneMode] = useState<'split' | 'expanded' | 'collapsed'>('split');

  // Mount dedicated 3D preview viewport once
  useEffect(() => {
    if (!previewContainerRef.current) return;
    const engine = new MonumentPreviewEngine(previewContainerRef.current, {
      interactive: true,
      autoRotate: true,
      showGridFloor: false,
    });
    engine.onCountReady = (n) => setVoxelCount(n);
    previewEngineRef.current = engine;
    return () => {
      engine.dispose();
      previewEngineRef.current = null;
    };
  }, []);

  // Swap 3D voxel model whenever selected monument changes (passing fresh builder so HMR never goes stale)
  useEffect(() => {
    stopAudio();
    setMobileCollapsed(false);
    setReviewsPaneMode(isMobile ? 'collapsed' : 'split');
    if (monument && previewEngineRef.current) {
      const count = previewEngineRef.current.setMonument(monument.modelType, buildVoxelMonument);
      setVoxelCount(count);
    }
  }, [monument?.id, monument?.modelType]);

  // Cleanup speech synthesis on unmount
  useEffect(() => {
    return () => stopAudio();
  }, []);

  const stopAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  };

  const toggleAudioGuide = () => {
    if (!monument) return;
    if (isPlayingAudio) {
      stopAudio();
      return;
    }
    setIsPlayingAudio(true);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(monument.audioTranscript);
      utter.rate = 0.98;
      utter.pitch = 1.02;
      utter.onend = () => setIsPlayingAudio(false);
      utter.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utter);
    }
  };

  const isMobileMiniBar = isMobile && Boolean(monument) && mobileCollapsed;

  const asideMobileStyle: React.CSSProperties | undefined = isMobile
    ? {
        position: 'fixed',
        top: 'auto',
        left: '10px',
        right: '10px',
        bottom: isMobileMiniBar ? '60px' : '66px',
        width: 'auto',
        // Keep the sheet above the bottom dock and below the top bar so nothing is covered
        maxHeight: isMobileMiniBar ? '78px' : 'min(62dvh, calc(100dvh - 150px))',
        zIndex: isMobileMiniBar ? 25 : 29,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transform: monument ? 'translateY(0)' : 'translateY(130%)',
        opacity: monument ? 1 : 0,
        pointerEvents: monument ? 'auto' : 'none',
        transition:
          'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease, max-height 0.26s cubic-bezier(0.22, 1, 0.36, 1), bottom 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
      }
    : undefined;

  return (
    <aside
      className={`right-sidebar glass-panel ${monument ? '' : 'closed'}`}
      style={asideMobileStyle}
      data-mobile-sheet={isMobile ? (mobileCollapsed ? 'collapsed' : 'expanded') : 'desktop'}
    >
      <div className="voxel-biome-strip" />

      {/* Mobile Top Handle Bar (Expanded Sheet Mode) */}
      {isMobile && monument && !mobileCollapsed && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            padding: '6px 10px',
            background: 'rgba(8, 13, 28, 0.92)',
            borderBottom: '1px solid rgba(56, 189, 248, 0.22)',
            flexShrink: 0,
          }}
        >
          <button
            type="button"
            onClick={() => setMobileCollapsed(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 9px',
              background: 'rgba(14, 165, 233, 0.2)',
              border: '1px solid rgba(56, 189, 248, 0.45)',
              color: '#7dd3fc',
              fontFamily: 'var(--font-display)',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            <span>View Globe</span>
            <ChevronDown size={13} />
          </button>

          <span
            onClick={() => setMobileCollapsed(true)}
            style={{
              width: '34px',
              height: '4px',
              background: 'rgba(125, 211, 252, 0.45)',
              cursor: 'pointer',
            }}
          />

          <button
            type="button"
            onClick={onClose}
            title="Close monument panel"
            aria-label="Close monument panel"
            style={{
              width: '28px',
              height: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#cbd5e1',
              background: 'rgba(15, 23, 42, 0.72)',
              border: '1px solid rgba(148, 197, 255, 0.18)',
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Mobile Collapsed Mini-Bar (lets user orbit the monument on the 3D globe) */}
      {isMobileMiniBar && monument && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 10px',
            background:
              'linear-gradient(180deg, rgba(14, 165, 233, 0.14) 0%, rgba(11, 18, 36, 0.96) 100%)',
            minWidth: 0,
          }}
        >
          <span
            onClick={() => setMobileCollapsed(false)}
            style={{ fontSize: '20px', flexShrink: 0, cursor: 'pointer' }}
          >
            {monument.countryFlag}
          </span>

          <div
            onClick={() => setMobileCollapsed(false)}
            style={{ flex: 1, minWidth: 0, cursor: 'pointer' }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '13.5px',
                fontWeight: 700,
                color: '#f8fafc',
                lineHeight: 1.15,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {monument.name}
            </div>
            <div
              style={{
                fontSize: '10px',
                color: '#7dd3fc',
                marginTop: '1px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {monument.city}, {monument.countryName}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileCollapsed(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              padding: '6px 8px',
              background: 'rgba(14, 165, 233, 0.24)',
              border: '2px solid #38bdf8',
              color: '#e0f2fe',
              fontFamily: 'var(--font-display)',
              fontSize: '11px',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <span>Details</span>
            <ChevronUp size={13} />
          </button>

          <button
            type="button"
            onClick={() => onOpen3DMode(monument)}
            title="Explore in 3D"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '6px 8px',
              background: 'linear-gradient(180deg, #0ea5e9 0%, #0369a1 100%)',
              border: '2px solid #7dd3fc',
              color: '#ffffff',
              fontFamily: 'var(--font-display)',
              fontSize: '11px',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <Box size={12} />
            <span>3D</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            title="Close monument panel"
            aria-label="Close monument panel"
            style={{
              width: '28px',
              height: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#cbd5e1',
              background: 'rgba(15, 23, 42, 0.72)',
              border: '1px solid rgba(148, 197, 255, 0.18)',
              flexShrink: 0,
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Dual Half-Height Split Panes: Top Half (3D Preview + Landmark Info) & Bottom Half (Voxel Reviews) */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: isMobileMiniBar ? 'none' : 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* TOP HALF (50%): Independently Scrollable 3D Preview + Historical Info & Actions */}
        <div
          className="thin-scroll"
          style={{
            flex:
              !monument || reviewsPaneMode === 'collapsed'
                ? '1 1 100%'
                : reviewsPaneMode === 'expanded'
                  ? '0 0 22%'
                  : '1 1 50%',
            minHeight: 0,
            overflowY: 'auto',
            touchAction: 'pan-y',
            overscrollBehavior: 'contain',
            transition: 'flex-basis 0.2s ease',
          }}
        >
          {/* Live Rotating 3D Preview Stage (always mounted so WebGL preview engine stays alive) */}
          <div
            className="voxel-stage-bg"
            style={{
              position: 'relative',
              height: isMobile ? '135px' : '185px',
              flexShrink: 0,
              borderBottom: '2px solid rgba(56, 189, 248, 0.24)',
              touchAction: 'none',
            }}
          >
            <div ref={previewContainerRef} style={{ width: '100%', height: '100%' }} />

            {/* Overlay badges over 3D viewport */}
            {monument && (
              <>
                <div
                  style={{
                    position: 'absolute',
                    top: isMobile ? '8px' : '12px',
                    left: isMobile ? '10px' : '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span
                    style={{
                      padding: '4px 9px',
                      borderRadius: '999px',
                      fontSize: '10.5px',
                      fontWeight: 600,
                      background: 'rgba(8, 13, 28, 0.78)',
                      border: '1px solid rgba(56, 189, 248, 0.35)',
                      color: '#7dd3fc',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <Box size={11} />
                    {voxelCount} Voxels
                  </span>
                  {monument.unesco && (
                    <span
                      style={{
                        padding: '4px 8px',
                        borderRadius: '999px',
                        fontSize: '10px',
                        fontWeight: 600,
                        background: 'rgba(245, 158, 11, 0.18)',
                        border: '1px solid rgba(251, 191, 36, 0.4)',
                        color: '#fde68a',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px',
                      }}
                    >
                      <ShieldCheck size={10} />
                      UNESCO
                    </span>
                  )}
                </div>

                {!isMobile && (
                  <button
                    onClick={onClose}
                    title="Close monument panel"
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      width: '28px',
                      height: '28px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#cbd5e1',
                      background: 'rgba(8, 13, 28, 0.72)',
                      border: '1px solid rgba(148, 197, 255, 0.2)',
                    }}
                  >
                    <X size={14} />
                  </button>
                )}

                <div
                  style={{
                    position: 'absolute',
                    bottom: '8px',
                    right: '12px',
                    fontSize: '10px',
                    color: '#94a3b8',
                    background: 'rgba(8, 13, 28, 0.65)',
                    padding: '3px 8px',
                    borderRadius: '999px',
                    pointerEvents: 'none',
                  }}
                >
                  Drag to orbit 3D preview
                </div>
              </>
            )}
          </div>

          {monument && (
            <div style={{ padding: isMobile ? '11px 13px' : '14px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <span style={{ fontSize: '15px' }}>{monument.countryFlag}</span>
            <span style={{ fontSize: '11.5px', color: '#7dd3fc', fontWeight: 500 }}>
              {monument.city}, {monument.countryName}
            </span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobile ? '17.5px' : '20px',
              fontWeight: 700,
              color: '#f8fafc',
              lineHeight: 1.18,
            }}
          >
            {monument.name}
          </h2>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: '5px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: '#94a3b8',
            }}
          >
            <Compass size={12} color="#38bdf8" />
            <span>{formatCoord(monument.lat, monument.lon)}</span>
          </div>

          {/* Primary Action Buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '14px' }}>
            <button
              onClick={() => onOpen3DMode(monument)}
              style={{
                padding: '9px 10px',
                background: 'linear-gradient(180deg, #0ea5e9 0%, #0369a1 100%)',
                border: '2px solid #7dd3fc',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                boxShadow:
                  'inset 2px 2px 0 rgba(224, 242, 254, 0.4), inset -2px -2px 0 #075985, 3px 3px 0 #02050f',
              }}
            >
              <Box size={14} />
              <span>Explore 3D</span>
            </button>

            {isUnlocked ? (
              <div style={{ display: 'flex', gap: '4px', minWidth: 0 }}>
                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                    padding: '9px 8px',
                    background: 'linear-gradient(180deg, rgba(22, 163, 74, 0.35), rgba(20, 83, 45, 0.5))',
                    border: '2px solid #4ade80',
                    color: '#86efac',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '5px',
                    boxShadow:
                      'inset 2px 2px 0 rgba(255, 255, 255, 0.25), inset -2px -2px 0 rgba(2, 6, 18, 0.7), 3px 3px 0 #02050f',
                  }}
                >
                  <CheckCircle2 size={14} />
                  <span>Collected</span>
                </div>
                <button
                  type="button"
                  onClick={() => onUndoBadge(monument)}
                  title="Collected by mistake? Undo this badge"
                  aria-label="Undo collected badge"
                  style={{
                    padding: '0 9px',
                    background: 'rgba(15, 23, 42, 0.85)',
                    border: '2px solid rgba(148, 163, 184, 0.45)',
                    color: '#cbd5e1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <RotateCcw size={13} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => onCollectBadge(monument)}
                style={{
                  padding: '9px 10px',
                  background:
                    dailyBadgesRemaining <= 0
                      ? 'linear-gradient(180deg, rgba(51, 65, 85, 0.55), rgba(15, 23, 42, 0.72))'
                      : 'linear-gradient(180deg, rgba(217, 119, 6, 0.42), rgba(146, 64, 14, 0.5))',
                  border:
                    dailyBadgesRemaining <= 0
                      ? '2px solid rgba(148, 163, 184, 0.45)'
                      : '2px solid #fbbf24',
                  color: dailyBadgesRemaining <= 0 ? '#cbd5e1' : '#fef08a',
                  fontSize: '12px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  boxShadow:
                    'inset 2px 2px 0 rgba(255, 255, 255, 0.25), inset -2px -2px 0 rgba(2, 6, 18, 0.7), 3px 3px 0 #02050f',
                  cursor: 'pointer',
                }}
                title={
                  dailyBadgesRemaining <= 0
                    ? `Daily badge limit reached (${dailyBadgeLimit}/${dailyBadgeLimit}). Resets in ${formatUtcResetCountdown()}.`
                    : undefined
                }
              >
                {dailyBadgesRemaining <= 0 ? <Clock size={14} /> : <Award size={14} />}
                <span>
                  {dailyBadgesRemaining <= 0
                    ? `Limit (${dailyBadgeLimit}/${dailyBadgeLimit})`
                    : 'Collect Badge'}
                </span>
              </button>
            )}
          </div>

          {/* Daily Badge Quota Indicator */}
          <div
            style={{
              marginTop: '7px',
              padding: '6px 10px',
              background:
                dailyBadgesRemaining <= 0
                  ? 'rgba(245, 158, 11, 0.12)'
                  : 'rgba(15, 23, 42, 0.56)',
              border:
                dailyBadgesRemaining <= 0
                  ? '1px solid rgba(251, 191, 36, 0.35)'
                  : '1px solid rgba(148, 197, 255, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              fontSize: '10.5px',
            }}
          >
            <span style={{ color: dailyBadgesRemaining <= 0 ? '#fde68a' : '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <Clock size={11} color={dailyBadgesRemaining <= 0 ? '#fbbf24' : '#7dd3fc'} />
              {dailyBadgesRemaining <= 0
                ? `Daily cap reached • Come back in ${formatUtcResetCountdown()}`
                : 'Daily badge allowance'}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                color: dailyBadgesRemaining <= 0 ? '#fbbf24' : '#7dd3fc',
                whiteSpace: 'nowrap',
              }}
            >
              {dailyBadgesRemaining}/{dailyBadgeLimit} left
            </span>
          </div>

          {/* Audio Guide Button & Live Transcript */}
          <div
            style={{
              marginTop: '8px',
              padding: '10px 12px',
              borderRadius: '12px',
              background: isPlayingAudio
                ? 'rgba(14, 165, 233, 0.16)'
                : 'rgba(15, 23, 42, 0.58)',
              border: isPlayingAudio
                ? '1px solid rgba(56, 189, 248, 0.45)'
                : '1px solid rgba(148, 197, 255, 0.14)',
            }}
          >
            <button
              onClick={toggleAudioGuide}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '8px',
                    background: isPlayingAudio ? '#0ea5e9' : 'rgba(56, 189, 248, 0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isPlayingAudio ? '#fff' : '#7dd3fc',
                  }}
                >
                  {isPlayingAudio ? <Square size={12} fill="#fff" /> : <Volume2 size={14} />}
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#f1f5f9' }}>
                    {isPlayingAudio ? 'Stop Audio Guide' : 'Listen to Audio Guide'}
                  </div>
                  <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>
                    Narrated historical tour • ~25s
                  </div>
                </div>
              </div>

              {isPlayingAudio && (
                <div className="wave-bars" aria-hidden="true">
                  <span className="wave-bar" />
                  <span className="wave-bar" />
                  <span className="wave-bar" />
                  <span className="wave-bar" />
                  <span className="wave-bar" />
                </div>
              )}
            </button>

            {isPlayingAudio && (
              <p
                style={{
                  marginTop: '9px',
                  paddingTop: '9px',
                  borderTop: '1px solid rgba(148, 197, 255, 0.14)',
                  fontSize: '11.5px',
                  lineHeight: 1.55,
                  color: '#cbd5e1',
                  fontStyle: 'italic',
                }}
              >
                “{monument.audioTranscript}”
              </p>
            )}
          </div>

          {/* Historical Specs Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '14px' }}>
            <div
              style={{
                padding: '9px 11px',
                borderRadius: '11px',
                background: 'rgba(15, 23, 42, 0.56)',
                border: '1px solid rgba(148, 197, 255, 0.1)',
              }}
            >
              <div
                style={{
                  fontSize: '10px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Calendar size={10} />
                Year Built
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#f1f5f9',
                  marginTop: '3px',
                }}
              >
                {monument.yearBuilt}
              </div>
            </div>

            <div
              style={{
                padding: '9px 11px',
                borderRadius: '11px',
                background: 'rgba(15, 23, 42, 0.56)',
                border: '1px solid rgba(148, 197, 255, 0.1)',
              }}
            >
              <div
                style={{
                  fontSize: '10px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Ruler size={10} />
                Height
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#7dd3fc',
                  marginTop: '3px',
                }}
              >
                {monument.height}
              </div>
            </div>
          </div>

          {/* Architectural Style Pill */}
          <div
            style={{
              marginTop: '8px',
              padding: '8px 11px',
              borderRadius: '10px',
              background: 'rgba(15, 23, 42, 0.45)',
              border: '1px solid rgba(148, 197, 255, 0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '11.5px',
            }}
          >
            <span style={{ color: '#64748b' }}>Style</span>
            <span style={{ color: '#e2e8f0', fontWeight: 500 }}>{monument.architecturalStyle}</span>
          </div>

          {/* Historical Overview */}
          <p
            style={{
              marginTop: '13px',
              fontSize: '12.5px',
              lineHeight: 1.6,
              color: '#cbd5e1',
            }}
          >
            {monument.summary}
          </p>

          {/* Key Facts */}
          <div style={{ marginTop: '14px' }}>
            <div
              style={{
                fontSize: '10.5px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#64748b',
                marginBottom: '7px',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <Sparkles size={11} color="#fbbf24" />
              Did You Know
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {monument.facts.map((fact, idx) => (
                <div
                  key={idx}
                  style={{
                    fontSize: '11.5px',
                    lineHeight: 1.5,
                    color: '#94a3b8',
                    padding: '8px 10px',
                    borderRadius: '9px',
                    background: 'rgba(15, 23, 42, 0.46)',
                    borderLeft: '2px solid rgba(56, 189, 248, 0.5)',
                  }}
                >
                  {fact}
                </div>
              ))}
            </div>
          </div>
            </div>
          )}
        </div>

        {/* BOTTOM HALF (50%): Independently Scrollable Explorer Voxel Cube Ratings & Reviews */}
        {monument && (
          <div
            style={{
              flex:
                reviewsPaneMode === 'expanded'
                  ? '1 1 78%'
                  : reviewsPaneMode === 'collapsed'
                    ? '0 0 auto'
                    : '0 0 50%',
              minHeight: 0,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              borderTop: '2px solid rgba(56, 189, 248, 0.34)',
              background: 'rgba(6, 12, 26, 0.72)',
              transition: 'flex-basis 0.2s ease',
            }}
          >
            <LandmarkReviewsSection
              monument={monument}
              isUnlocked={isUnlocked}
              user={user}
              paneMode={reviewsPaneMode}
              onChangePaneMode={setReviewsPaneMode}
              onCollectBadge={onCollectBadge}
              onSyncBeforeReview={onSyncBeforeReview}
              onOpenAuth={onOpenAuth}
              onOpenProfile={onOpenProfile}
              onXpEarned={onXpEarned}
              onReportTarget={onReportTarget}
              onModerationNotice={onModerationNotice}
            />
          </div>
        )}
      </div>
    </aside>
  );
};
