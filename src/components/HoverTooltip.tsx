import React, { useLayoutEffect, useRef, useState } from 'react';
import { Landmark, MapPin, Sparkles } from 'lucide-react';
import { HoveredCountryInfo } from '../types/globe';

interface HoverTooltipProps {
  hovered: HoveredCountryInfo | null;
}

const TOOLTIP_MARGIN = 12;

const HOVER_TOOLTIP_STYLES = `
.hover-tooltip.ht-tooltip {
  transform: none;
  max-width: calc(100vw - 24px);
  overflow: hidden;
}

@media (hover: none), (pointer: coarse) {
  .hover-tooltip.ht-tooltip {
    display: none !important;
  }
}
`;

export const HoverTooltip: React.FC<HoverTooltipProps> = ({ hovered }) => {
  const tipRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 230, h: 56 });

  useLayoutEffect(() => {
    if (!hovered || !tipRef.current) return;
    const rect = tipRef.current.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      setSize((prev) =>
        Math.abs(prev.w - rect.width) > 1 || Math.abs(prev.h - rect.height) > 1
          ? { w: rect.width, h: rect.height }
          : prev
      );
    }
  }, [hovered?.name, hovered?.mode, hovered?.featuredMonumentName, hovered?.monumentCount]);

  if (!hovered) return null;

  const isState = hovered.mode === 'state';
  const winW = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const winH = typeof window !== 'undefined' ? window.innerHeight : 900;
  const tipW = Math.min(size.w, Math.max(120, winW - TOOLTIP_MARGIN * 2));
  const tipH = size.h;

  // Prefer right of cursor; flip left if it would clip the right margin, then clamp strictly within [12, winW - tipW - 12]
  const rawLeft =
    hovered.x + 16 + tipW <= winW - TOOLTIP_MARGIN
      ? hovered.x + 16
      : hovered.x - tipW - 16 >= TOOLTIP_MARGIN
        ? hovered.x - tipW - 16
        : hovered.x + 16;

  const clampedLeft = Math.max(
    TOOLTIP_MARGIN,
    Math.min(rawLeft, Math.max(TOOLTIP_MARGIN, winW - tipW - TOOLTIP_MARGIN))
  );

  const clampedTop = Math.max(
    TOOLTIP_MARGIN,
    Math.min(hovered.y - tipH / 2, Math.max(TOOLTIP_MARGIN, winH - tipH - TOOLTIP_MARGIN))
  );

  return (
    <>
      <style>{HOVER_TOOLTIP_STYLES}</style>
      <div
        ref={tipRef}
        className="hover-tooltip ht-tooltip glass-panel-strong"
        style={{
          left: `${Math.round(clampedLeft)}px`,
          top: `${Math.round(clampedTop)}px`,
          borderLeftColor: isState ? '#4ade80' : '#38bdf8',
        }}
      >
        <span style={{ fontSize: '20px', lineHeight: 1, flexShrink: 0 }}>{hovered.flag}</span>
        <div style={{ minWidth: 0, overflow: 'hidden' }}>
          {isState ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                <span
                  style={{
                    fontSize: '13.5px',
                    fontWeight: 700,
                    color: '#f8fafc',
                    lineHeight: 1.2,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {hovered.name}
                </span>
                <span
                  style={{
                    fontSize: '9.5px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    padding: '1.5px 6px',
                    borderRadius: '999px',
                    background: 'rgba(56, 189, 248, 0.22)',
                    border: '1px solid rgba(103, 232, 249, 0.45)',
                    color: '#67e8f9',
                    flexShrink: 0,
                  }}
                >
                  {hovered.stateLabel || 'State'}
                </span>
              </div>
              <div
                style={{
                  fontSize: '11px',
                  color: hovered.featuredMonumentName ? '#fde68a' : '#94a3b8',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginTop: '3px',
                  overflow: 'hidden',
                }}
              >
                {hovered.featuredMonumentName ? (
                  <>
                    <Sparkles size={11} color="#fbbf24" style={{ flexShrink: 0 }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {hovered.featuredMonumentName}
                    </span>
                  </>
                ) : (
                  <>
                    <MapPin size={11} color="#7dd3fc" style={{ flexShrink: 0 }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {hovered.parentCountryName} • Click to focus
                    </span>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#f8fafc',
                  lineHeight: 1.2,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {hovered.name}
              </div>
              <div
                style={{
                  fontSize: '11px',
                  color: hovered.monumentCount > 0 ? '#7dd3fc' : '#94a3b8',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginTop: '2px',
                }}
              >
                <Landmark size={11} style={{ flexShrink: 0 }} />
                <span>
                  {hovered.monumentCount}{' '}
                  {hovered.monumentCount === 1 ? 'Monument' : 'Monuments'}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};
