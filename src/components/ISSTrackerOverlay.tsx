import React from 'react';
import {
  Crosshair,
  Gauge,
  Globe2,
  Moon,
  Navigation,
  Orbit,
  Radio,
  Satellite,
  Sun,
  X,
} from 'lucide-react';
import { ISSTelemetry } from '../types/globe';

interface ISSTrackerOverlayProps {
  telemetry: ISSTelemetry | null;
  panelOpen: boolean;
  isFollowing: boolean;
  showOrbit: boolean;
  hasLeftSidebar: boolean;
  hasRightSidebar: boolean;
  isMobile: boolean;
  onClickBadge: () => void;
  onToggleFollow: () => void;
  onToggleOrbit: () => void;
  onExploreCountry: (countryId: string) => void;
  onClosePanel: () => void;
}

function formatLat(lat: number): string {
  return `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}`;
}

function formatLon(lon: number): string {
  return `${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? 'E' : 'W'}`;
}

export const ISSTrackerOverlay: React.FC<ISSTrackerOverlayProps> = ({
  telemetry,
  panelOpen,
  isFollowing,
  showOrbit,
  hasLeftSidebar,
  hasRightSidebar,
  isMobile,
  onClickBadge,
  onToggleFollow,
  onToggleOrbit,
  onExploreCountry,
  onClosePanel,
}) => {
  if (!telemetry) return null;

  // Hide floating 3D badge if it falls behind an open desktop sidebar
  const badgeBehindLeft = !isMobile && hasLeftSidebar && telemetry.screenX < 344;
  const badgeBehindRight =
    !isMobile && (hasRightSidebar || panelOpen) && telemetry.screenX > window.innerWidth - 372;
  const showFloatingBadge =
    telemetry.visibleOnScreen && !badgeBehindLeft && !badgeBehindRight;

  const isLive = telemetry.source === 'live';

  return (
    <>
      {/* 3D-Projected Floating ISS Callsign Pill (dimmed & click-through when a country is selected) */}
      {showFloatingBadge && (
        <button
          type="button"
          className={`iss-floating-badge ${panelOpen || isFollowing ? 'active' : ''}`}
          style={{
            transform: `translate3d(${Math.round(telemetry.screenX)}px, ${Math.round(telemetry.screenY - 26)}px, 0) translate(-50%, -100%)`,
            opacity: hasLeftSidebar ? 0.3 : 1,
            pointerEvents: hasLeftSidebar ? 'none' : 'auto',
          }}
          onClick={hasLeftSidebar ? undefined : onClickBadge}
          tabIndex={hasLeftSidebar ? -1 : 0}
          aria-hidden={hasLeftSidebar}
          title={hasLeftSidebar ? undefined : 'Click to track the International Space Station'}
        >
          <span className={`iss-live-dot ${isLive ? 'live' : 'model'}`} />
          <Satellite size={11} color="#7dd3fc" />
          <span className="iss-badge-title">ISS</span>
          <span className="iss-badge-alt">{Math.round(telemetry.altitudeKm)} km</span>
        </button>
      )}

      {/* Mission Control Live Telemetry Card */}
      {panelOpen && !hasRightSidebar && (
        <aside
          className="iss-hud-panel glass-panel"
          style={
            isMobile
              ? {
                  top: 'auto',
                  right: '10px',
                  left: '10px',
                  bottom: '62px',
                  width: 'auto',
                }
              : undefined
          }
        >
          <div className="voxel-biome-strip" />

          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '10px',
              padding: '12px 14px 10px',
              borderBottom: '2px solid rgba(56, 189, 248, 0.2)',
              background:
                'linear-gradient(180deg, rgba(14, 165, 233, 0.16) 0%, rgba(15, 23, 42, 0) 100%)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(14, 165, 233, 0.18)',
                  border: '2px solid #38bdf8',
                  color: '#7dd3fc',
                  flexShrink: 0,
                }}
              >
                <Satellite size={18} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '14.5px',
                    fontWeight: 700,
                    color: '#f8fafc',
                    lineHeight: 1.15,
                  }}
                >
                  International Space Station
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginTop: '3px',
                    fontSize: '10px',
                    fontFamily: 'var(--font-mono)',
                    letterSpacing: '0.05em',
                    color: isLive ? '#4ade80' : '#fbbf24',
                  }}
                >
                  <span className={`iss-live-dot ${isLive ? 'live' : 'model'}`} />
                  <span>{isLive ? 'LIVE NORAD 25544' : 'ORBITAL MODEL'}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClosePanel}
              title="Close ISS Telemetry"
              aria-label="Close ISS Telemetry"
              style={{
                width: '26px',
                height: '26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#94a3b8',
                background: 'rgba(15, 23, 42, 0.65)',
                border: '1px solid rgba(148, 197, 255, 0.16)',
                flexShrink: 0,
              }}
            >
              <X size={13} />
            </button>
          </div>

          {/* Body */}
          <div style={{ padding: '12px 14px 14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {/* Current Overflight Location */}
            <div
              style={{
                padding: '9px 10px',
                background: 'rgba(15, 23, 42, 0.68)',
                border: '1px solid rgba(56, 189, 248, 0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: '9.5px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#64748b',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Globe2 size={10} color="#38bdf8" />
                  Currently Flying Over
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: 700,
                    color: '#f8fafc',
                    marginTop: '3px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span>{telemetry.overFlag}</span>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {telemetry.overLabel}
                  </span>
                </div>
              </div>

              {telemetry.overCountryId && (
                <button
                  type="button"
                  onClick={() => onExploreCountry(telemetry.overCountryId!)}
                  style={{
                    padding: '4px 8px',
                    fontSize: '10.5px',
                    fontWeight: 600,
                    color: '#7dd3fc',
                    background: 'rgba(14, 165, 233, 0.16)',
                    border: '1px solid rgba(56, 189, 248, 0.4)',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  Explore
                </button>
              )}
            </div>

            {/* Live Coordinates & Telemetry Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '7px' }}>
              <div className="iss-stat-cell">
                <div className="iss-stat-label">
                  <Navigation size={10} color="#7dd3fc" />
                  Latitude
                </div>
                <div className="iss-stat-value">{formatLat(telemetry.lat)}</div>
              </div>

              <div className="iss-stat-cell">
                <div className="iss-stat-label">
                  <Navigation size={10} color="#7dd3fc" />
                  Longitude
                </div>
                <div className="iss-stat-value">{formatLon(telemetry.lon)}</div>
              </div>

              <div className="iss-stat-cell">
                <div className="iss-stat-label">
                  <Radio size={10} color="#34d399" />
                  Altitude
                </div>
                <div className="iss-stat-value" style={{ color: '#6ee7b7' }}>
                  {telemetry.altitudeKm.toFixed(1)} km
                </div>
              </div>

              <div className="iss-stat-cell">
                <div className="iss-stat-label">
                  <Gauge size={10} color="#fbbf24" />
                  Velocity
                </div>
                <div className="iss-stat-value" style={{ color: '#fde68a' }}>
                  {Math.round(telemetry.velocityKmh).toLocaleString()} km/h
                </div>
              </div>
            </div>

            {/* Orbital Metadata Strip */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '6px 9px',
                background: 'rgba(9, 15, 31, 0.72)',
                border: '1px solid rgba(148, 197, 255, 0.12)',
                fontSize: '10.5px',
                color: '#cbd5e1',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                {telemetry.visibility === 'daylight' ? (
                  <Sun size={12} color="#fbbf24" />
                ) : (
                  <Moon size={12} color="#a78bfa" />
                )}
                <span>{telemetry.visibility === 'daylight' ? 'In Daylight' : 'In Earth Shadow'}</span>
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#7dd3fc' }}>
                51.6° · 92.7 min
              </span>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button
                type="button"
                onClick={onToggleFollow}
                className={`iss-action-btn ${isFollowing ? 'active' : ''}`}
              >
                <Crosshair size={13} />
                <span>{isFollowing ? 'Tracking Live' : 'Track ISS'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleOrbit}
                className={`iss-action-btn ${showOrbit ? 'active-alt' : ''}`}
              >
                <Orbit size={13} />
                <span>{showOrbit ? 'Orbit On' : 'Orbit Off'}</span>
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
};
