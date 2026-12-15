import React, { useEffect, useRef } from 'react';
import {
  ChevronDown,
  Crosshair,
  Gauge,
  Grid,
  Layers,
  Moon,
  RotateCw,
  Satellite,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { GlobeSettings, GraphicsQuality } from '../types/globe';
import { GRAPHICS_LEVELS } from './GraphicsQualityControl';

interface GlobeControlsPanelProps {
  settings: GlobeSettings;
  onToggleSetting: (key: keyof GlobeSettings) => void;
  graphicsQuality: GraphicsQuality;
  onChangeGraphicsQuality: (q: GraphicsQuality) => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  onLocateISS: () => void;
}

interface ToggleDef {
  key: keyof GlobeSettings;
  label: string;
  title: string;
  color: string;
  Icon: React.ComponentType<{ size?: number; color?: string }>;
}

const TOGGLES: ToggleDef[] = [
  { key: 'showStateBorders', label: 'Borders', title: 'State / Province Borders', color: '#a78bfa', Icon: Layers },
  { key: 'autoRotate', label: 'Auto-Rotate', title: 'Auto-Rotate Globe', color: '#38bdf8', Icon: RotateCw },
  { key: 'showGrid', label: 'Coord Grid', title: 'Coordinate Grid View', color: '#34d399', Icon: Grid },
  { key: 'nightMode', label: 'Day / Night', title: 'Day / Night Lighting', color: '#c4b5fd', Icon: Moon },
  { key: 'realtimeSun', label: 'Live Sun', title: 'Real-Time Sun & Terminator Lighting', color: '#fbbf24', Icon: Sun },
  { key: 'showISS', label: 'ISS Tracker', title: 'Live Space Station (ISS)', color: '#38bdf8', Icon: Satellite },
];

export const GlobeControlsPanel: React.FC<GlobeControlsPanelProps> = ({
  settings,
  onToggleSetting,
  graphicsQuality,
  onChangeGraphicsQuality,
  collapsed,
  onToggleCollapsed,
  onLocateISS,
}) => {
  const rootRef = useRef<HTMLElement>(null);
  const activeToggles = TOGGLES.filter((t) => settings[t.key]);

  // Publish the panel's live height as a CSS variable so the Country Info panel always opens
  // directly beneath it (and follows smoothly while the panel collapses / expands).
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const root = document.documentElement;
    const publish = () => root.style.setProperty('--gc-offset', `${Math.ceil(el.offsetHeight) + 10}px`);
    publish();
    const ro = new ResizeObserver(publish);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.setProperty('--gc-offset', '0px');
    };
  }, []);

  const content = (
    <>
      <div className="voxel-biome-strip" />

      {/* Header: always visible, click anywhere to collapse / expand */}
      <button
        type="button"
        className="gc-header"
        onClick={onToggleCollapsed}
        aria-expanded={!collapsed}
        aria-controls="globe-controls-body"
        title={collapsed ? 'Expand Globe Controls' : 'Collapse Globe Controls'}
      >
        <span className="gc-header-left">
          <SlidersHorizontal size={13} color="#7dd3fc" />
          <span className="gc-title">Globe Controls</span>
        </span>

        <span className="gc-header-right">
          {collapsed && (
            <span className="gc-active-icons" aria-label={`${activeToggles.length} controls active`}>
              {activeToggles.map(({ key, Icon, color }) => (
                <Icon key={key} size={12} color={color} />
              ))}
            </span>
          )}
          <span className="gc-count">
            {activeToggles.length}/{TOGGLES.length}
          </span>
          <ChevronDown size={15} className={`gc-chevron ${collapsed ? '' : 'open'}`} />
        </span>
      </button>

      {/* Collapsible body (smooth height animation via grid rows) */}
      <div className={`gc-body-wrap ${collapsed ? 'collapsed' : ''}`} id="globe-controls-body">
        <div className="gc-body-inner" aria-hidden={collapsed}>
          <div className="gc-body">
            <div className="gc-grid">
              {TOGGLES.map(({ key, label, title, color, Icon }) => {
                const on = settings[key];
                const isIss = key === 'showISS';
                return (
                  <div key={key} className={`gc-tile ${on ? 'on' : ''}`}>
                    <button
                      type="button"
                      className="gc-tile-main"
                      onClick={() => onToggleSetting(key)}
                      title={title}
                      aria-pressed={on}
                      tabIndex={collapsed ? -1 : 0}
                    >
                      <Icon size={14} color={color} />
                      <span className="gc-tile-label">{label}</span>
                      {!(isIss && on) && <span className="gc-dot" />}
                    </button>
                    {isIss && on && (
                      <button
                        type="button"
                        className="gc-locate"
                        onClick={onLocateISS}
                        title="Locate & track the ISS"
                        aria-label="Locate and track the ISS"
                        tabIndex={collapsed ? -1 : 0}
                      >
                        <Crosshair size={12} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="gc-gfx-row" role="radiogroup" aria-label="Graphics quality">
              <span className="gc-gfx-label">
                <Gauge size={13} color="#fbbf24" />
                Graphics
              </span>
              <div className="gfx-segments gc-gfx-segments">
                {GRAPHICS_LEVELS.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    role="radio"
                    aria-checked={graphicsQuality === lvl.id}
                    className={`gfx-seg ${graphicsQuality === lvl.id ? 'active' : ''}`}
                    title={lvl.hint}
                    onClick={() => onChangeGraphicsQuality(lvl.id)}
                    tabIndex={collapsed ? -1 : 0}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <aside ref={rootRef} className="globe-controls-panel standalone glass-panel" aria-label="Globe controls">
      {content}
    </aside>
  );
};
