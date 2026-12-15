import React, { useRef } from 'react';
import {
  Globe2,
  ChevronRight,
  ChevronLeft,
  ZoomIn,
  ZoomOut,
  Compass,
} from 'lucide-react';
import { CountryMeta, MonumentData } from '../types/globe';

interface BottomDockProps {
  selectedCountry: CountryMeta | null;
  selectedMonument: MonumentData | null;
  carouselCountries: CountryMeta[];
  onResetToWorld: () => void;
  onSelectCountry: (countryId: string) => void;
  onClearMonument: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetNorth: () => void;
}

const BOTTOM_DOCK_STYLES = `
.bottom-dock.bd-dock {
  box-sizing: border-box;
  left: 50%;
  right: auto;
  bottom: 16px;
  transform: translateX(-50%);
  max-width: calc(100vw - 32px);
  height: 62px;
  gap: 10px;
  padding: 0 12px;
}

.bottom-dock.bd-dock .bd-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  white-space: nowrap;
  flex-shrink: 0;
  min-width: 0;
}

.bottom-dock.bd-dock .bd-world-crumb-icon {
  display: none;
}

.bottom-dock.bd-dock .bd-country-name {
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bottom-dock.bd-dock .bd-zoom-group {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.bottom-dock.bd-dock .bd-zoom-btn {
  width: 32px;
  height: 32px;
}

.bottom-dock.bd-dock .bd-carousel-section {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1 1 auto;
}

.bottom-dock.bd-dock .bd-world-label-short {
  display: none;
}

.bottom-dock.bd-dock .bd-world-label-full {
  display: inline;
}

@media (max-width: 1120px) and (min-width: 768px) {
  .bottom-dock.bd-dock {
    max-width: calc(100vw - 24px);
    gap: 8px;
    padding: 0 10px;
  }
  .bottom-dock.bd-dock .neighbor-carousel {
    max-width: 220px;
  }
  .bottom-dock.bd-dock .bd-country-name {
    max-width: 110px;
  }
}

@media (max-width: 767px) {
  .bottom-dock.bd-dock {
    left: 10px;
    right: 10px;
    bottom: 10px;
    transform: none;
    max-width: none;
    width: auto;
    height: 44px;
    padding: 0 8px;
    gap: 6px;
    justify-content: space-between;
    overflow: hidden;
  }
  .bottom-dock.bd-dock .dock-divider {
    height: 20px;
  }
  .bottom-dock.bd-dock .bd-breadcrumbs {
    flex: 1 1 auto;
    flex-shrink: 1;
    min-width: 0;
    overflow: hidden;
    gap: 3px;
    font-size: 11.5px;
  }
  .bottom-dock.bd-dock .bd-world-crumb-btn {
    padding: 4px 6px !important;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .bottom-dock.bd-dock .bd-world-crumb-icon {
    display: inline;
    font-size: 13px;
    line-height: 1;
  }
  .bottom-dock.bd-dock .bd-world-crumb-text--compact {
    display: none;
  }
  .bottom-dock.bd-dock .bd-country-crumb-btn {
    padding: 4px 6px !important;
    min-width: 0;
    overflow: hidden;
  }
  .bottom-dock.bd-dock .bd-country-name {
    max-width: 100%;
  }
  .bottom-dock.bd-dock .bd-monument-crumb {
    display: none;
  }
  .bottom-dock.bd-dock .bd-zoom-btn {
    width: 28px;
    height: 28px;
  }
  .bottom-dock.bd-dock .bd-compass-btn {
    display: none;
  }
  .bottom-dock.bd-dock .bd-carousel-section,
  .bottom-dock.bd-dock .bd-carousel-divider {
    display: none;
  }
  .bottom-dock.bd-dock .world-btn {
    padding: 5px 9px;
    gap: 5px;
    font-size: 9.5px;
    border-top-width: 3px;
  }
  .bottom-dock.bd-dock .world-btn svg {
    width: 13px;
    height: 13px;
  }
  .bottom-dock.bd-dock .bd-world-label-short {
    display: inline;
  }
  .bottom-dock.bd-dock .bd-world-label-full {
    display: none;
  }
}
`;

export const BottomDock: React.FC<BottomDockProps> = ({
  selectedCountry,
  selectedMonument,
  carouselCountries,
  onResetToWorld,
  onSelectCountry,
  onClearMonument,
  onZoomIn,
  onZoomOut,
  onResetNorth,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (delta: number) => {
    carouselRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <>
      <style>{BOTTOM_DOCK_STYLES}</style>
      <div className="bottom-dock bd-dock glass-panel">
        {/* Breadcrumbs */}
        <div className="bd-breadcrumbs">
          <button
            className="bd-world-crumb-btn"
            onClick={onResetToWorld}
            title="World View"
            aria-label="World View"
            style={{
              padding: '5px 8px',
              borderRadius: '8px',
              color: selectedCountry ? '#94a3b8' : '#7dd3fc',
              fontWeight: selectedCountry ? 500 : 600,
              background: selectedCountry ? 'transparent' : 'rgba(56, 189, 248, 0.14)',
            }}
          >
            <span className="bd-world-crumb-icon" aria-hidden="true">🌍</span>
            <span className={selectedCountry ? 'bd-world-crumb-text--compact' : undefined}>
              World
            </span>
          </button>

          {selectedCountry && (
            <>
              <ChevronRight size={13} color="#475569" style={{ flexShrink: 0 }} />
              <button
                className="bd-country-crumb-btn"
                onClick={onClearMonument}
                title={selectedCountry.name}
                style={{
                  padding: '5px 8px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  color: selectedMonument ? '#94a3b8' : '#f8fafc',
                  fontWeight: selectedMonument ? 500 : 600,
                  background: selectedMonument ? 'transparent' : 'rgba(56, 189, 248, 0.14)',
                }}
              >
                <span style={{ flexShrink: 0 }}>{selectedCountry.flag}</span>
                <span className="bd-country-name">{selectedCountry.name}</span>
              </button>
            </>
          )}

          {selectedMonument && (
            <React.Fragment>
              <ChevronRight
                className="bd-monument-crumb"
                size={13}
                color="#475569"
                style={{ flexShrink: 0 }}
              />
              <span
                className="bd-monument-crumb"
                style={{
                  padding: '5px 8px',
                  borderRadius: '8px',
                  color: '#fde68a',
                  fontWeight: 600,
                  background: 'rgba(251, 191, 36, 0.14)',
                  maxWidth: '150px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {selectedMonument.name}
              </span>
            </React.Fragment>
          )}
        </div>

        <div className="dock-divider" />

        {/* Zoom Controls */}
        <div className="bd-zoom-group">
          <button
            className="quick-icon-btn bd-zoom-btn"
            onClick={onZoomIn}
            title="Zoom in"
            aria-label="Zoom in"
          >
            <ZoomIn size={15} />
          </button>
          <button
            className="quick-icon-btn bd-zoom-btn"
            onClick={onZoomOut}
            title="Zoom out"
            aria-label="Zoom out"
          >
            <ZoomOut size={15} />
          </button>
          <button
            className="quick-icon-btn bd-zoom-btn bd-compass-btn"
            onClick={onResetNorth}
            title="Orient North"
            aria-label="Orient North"
          >
            <Compass size={15} />
          </button>
        </div>

        <div className="dock-divider bd-carousel-divider" />

        {/* Quick-Switch Neighboring / Featured Countries Carousel */}
        <div className="bd-carousel-section">
          <span
            style={{
              fontSize: '10px',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#64748b',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {selectedCountry ? 'Neighbors' : 'Quick Jump'}
          </span>
          <button
            className="quick-icon-btn"
            style={{ width: '24px', height: '24px', borderRadius: '7px', flexShrink: 0 }}
            onClick={() => scrollCarousel(-160)}
            aria-label="Scroll countries left"
            title="Previous countries"
          >
            <ChevronLeft size={13} />
          </button>
          <div ref={carouselRef} className="neighbor-carousel">
            {carouselCountries.map((c) => (
              <button
                key={c.id}
                className="neighbor-chip"
                onClick={() => onSelectCountry(c.id)}
              >
                <span style={{ fontSize: '14px', lineHeight: 1 }}>{c.flag}</span>
                <span>{c.name}</span>
              </button>
            ))}
          </div>
          <button
            className="quick-icon-btn"
            style={{ width: '24px', height: '24px', borderRadius: '7px', flexShrink: 0 }}
            onClick={() => scrollCarousel(160)}
            aria-label="Scroll countries right"
            title="More countries"
          >
            <ChevronRight size={13} />
          </button>
        </div>

        <div className="dock-divider" />

        {/* Prominent World Globe Reset Button */}
        <button className="world-btn" onClick={onResetToWorld} aria-label="Reset to World Globe">
          <Globe2 size={15} />
          <span className="bd-world-label-full">World Globe</span>
          <span className="bd-world-label-short">Globe</span>
        </button>
      </div>
    </>
  );
};
