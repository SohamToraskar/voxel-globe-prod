import React, { useMemo, useRef, useState } from 'react';
import { X, Search, MapPin, CheckCircle2, ArrowUpRight, Landmark } from 'lucide-react';
import { MONUMENTS } from '../data/monuments';
import { MonumentData } from '../types/globe';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useInfiniteReveal } from '../hooks/useInfiniteReveal';

const INDEX_PAGE_SIZE = 60;

interface MonumentsIndexModalProps {
  unlockedIds: Set<string>;
  onSelectMonument: (monumentId: string) => void;
  onClose: () => void;
}

const CATEGORIES: ('All' | MonumentData['category'])[] = [
  'All',
  'Nature & Beach',
  'Ancient Wonder',
  'Tower',
  'Palace & Temple',
  'Bridge & Gate',
  'Modern Icon',
  'Monument',
];

export const MonumentsIndexModal: React.FC<MonumentsIndexModalProps> = ({
  unlockedIds,
  onSelectMonument,
  onClose,
}) => {
  const [category, setCategory] = useState<'All' | MonumentData['category']>('All');
  const [filterText, setFilterText] = useState('');
  const isSm = useMediaQuery('(max-width: 639px)');
  const isLg = useMediaQuery('(min-width: 1024px)');

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return MONUMENTS.filter((m) => {
      if (category !== 'All' && m.category !== category) return false;
      if (
        q &&
        !m.name.toLowerCase().includes(q) &&
        !m.countryName.toLowerCase().includes(q) &&
        !m.city.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, filterText]);

  const gridScrollRef = useRef<HTMLDivElement>(null);
  const { visibleCount, sentinelRef, hasMore } = useInfiniteReveal(
    filtered.length,
    INDEX_PAGE_SIZE,
    `${category}|${filterText}`,
    gridScrollRef
  );
  const visibleMonuments = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);

  return (
    <div
      className="modal-backdrop"
      style={{ padding: isSm ? '8px' : '20px' }}
      onClick={onClose}
    >
      <div
        className="modal-card glass-panel-strong"
        style={{
          width: isSm ? '100%' : 'min(980px, 100%)',
          maxHeight: isSm ? '92dvh' : 'min(84vh, 760px)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: isSm ? '12px 14px' : '18px 22px',
            borderBottom: '1px solid rgba(148, 197, 255, 0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
            <div
              style={{
                width: isSm ? '32px' : '36px',
                height: isSm ? '32px' : '36px',
                borderRadius: '10px',
                background: 'rgba(56, 189, 248, 0.18)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#7dd3fc',
                flexShrink: 0,
              }}
            >
              <Landmark size={isSm ? 16 : 18} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: isSm ? '16px' : '19px', fontWeight: 700 }}>
                Monuments Index
              </h2>
              <div style={{ fontSize: isSm ? '11px' : '12px', color: '#94a3b8' }}>
                {MONUMENTS.length} handcrafted 3D voxel landmarks across the globe • {isSm ? 'Tap any to fly there' : 'Click any to fly there'}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Monuments Index"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: 'rgba(15, 23, 42, 0.68)',
              border: '1px solid rgba(148, 197, 255, 0.16)',
              color: '#cbd5e1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Filter Bar */}
        <div
          style={{
            padding: isSm ? '10px 14px' : '13px 22px',
            borderBottom: '1px solid rgba(148, 197, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: isSm ? '8px' : '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: isSm ? '5px' : '6px', flexWrap: 'wrap', width: isSm ? '100%' : undefined }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`nav-link-btn ${category === cat ? 'active' : ''}`}
                style={{ padding: isSm ? '5px 8px' : '6px 11px', fontSize: isSm ? '11px' : '12px' }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-input-box" style={{ width: isSm ? '100%' : '220px', height: '34px' }}>
            <Search size={13} color="#7dd3fc" style={{ flexShrink: 0 }} />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter landmarks..."
            />
          </div>
        </div>

        {/* Monuments Grid */}
        <div
          ref={gridScrollRef}
          className="thin-scroll"
          style={{
            padding: isSm ? '12px 14px' : '18px 22px',
            overflowY: 'auto',
            overflowX: 'hidden',
            display: 'grid',
            gridTemplateColumns: isSm
              ? '1fr'
              : isLg
                ? 'repeat(3, minmax(0, 1fr))'
                : 'repeat(2, minmax(0, 1fr))',
            gap: isSm ? '10px' : '12px',
          }}
        >
          {visibleMonuments.map((m) => {
            const unlocked = unlockedIds.has(m.id);
            return (
              <button
                key={m.id}
                className="glass-card"
                onClick={() => {
                  onSelectMonument(m.id);
                  onClose();
                }}
                style={{
                  padding: isSm ? '12px' : '14px',
                  borderRadius: '14px',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  minWidth: 0,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#7dd3fc' }}>
                    <span style={{ fontSize: '16px' }}>{m.countryFlag}</span>
                    <span>{m.countryName}</span>
                  </span>
                  {unlocked ? (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '10.5px',
                        color: '#34d399',
                        fontWeight: 600,
                      }}
                    >
                      <CheckCircle2 size={12} />
                      Unlocked
                    </span>
                  ) : (
                    <ArrowUpRight size={14} color="#64748b" />
                  )}
                </div>

                <div>
                  <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#f8fafc' }}>{m.name}</div>
                  <div
                    style={{
                      fontSize: '11.5px',
                      color: '#94a3b8',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      marginTop: '3px',
                    }}
                  >
                    <MapPin size={11} />
                    <span>{m.city}</span>
                    <span>•</span>
                    <span style={{ fontFamily: 'var(--font-mono)' }}>{m.yearBuilt}</span>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '8px',
                    borderTop: '1px solid rgba(148, 197, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '11px',
                    color: '#64748b',
                  }}
                >
                  <span>{m.category}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: '#cbd5e1' }}>{m.height}</span>
                </div>
              </button>
            );
          })}

          {filtered.length === 0 && (
            <div
              style={{
                gridColumn: '1 / -1',
                padding: '32px 16px',
                textAlign: 'center',
                color: '#94a3b8',
                fontSize: '13px',
                background: 'rgba(15, 23, 42, 0.5)',
                border: '1px dashed rgba(148, 197, 255, 0.18)',
              }}
            >
              No landmarks match your filter.
            </div>
          )}

          {/* Infinite-scroll sentinel: loads the next batch as you near the bottom */}
          {filtered.length > 0 && (
            <div
              ref={sentinelRef}
              style={{
                gridColumn: '1 / -1',
                minHeight: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                color: '#64748b',
              }}
            >
              {hasMore
                ? `Loading more… ${visibleMonuments.length} / ${filtered.length}`
                : `Showing all ${filtered.length} landmarks`}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
