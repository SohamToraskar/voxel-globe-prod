import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { COUNTRIES_META } from '../data/countriesMeta';

export interface HomeFlagOption {
  flag: string;
  name: string;
  key: string;
}

let cachedOptions: HomeFlagOption[] | null = null;

export function getAllHomeFlagOptions(): HomeFlagOption[] {
  if (cachedOptions) return cachedOptions;
  const countries = Object.values(COUNTRIES_META)
    .map((c) => ({ flag: c.flag, name: c.name, key: c.id }))
    .sort((a, b) => a.name.localeCompare(b.name));
  cachedOptions = [{ flag: '🌍', name: 'Global', key: 'global' }, ...countries];
  return cachedOptions;
}

interface HomeFlagPickerProps {
  value: string;
  onChange: (flag: string) => void;
  ariaLabel?: string;
}

export const HomeFlagPicker: React.FC<HomeFlagPickerProps> = ({
  value,
  onChange,
  ariaLabel = 'Home Country Flag',
}) => {
  const options = useMemo(() => getAllHomeFlagOptions(), []);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = useMemo(
    () => options.find((o) => o.flag === value) ?? options[0],
    [options, value]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) => o.name.toLowerCase().includes(q) || o.flag.includes(q)
    );
  }, [options, query]);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => inputRef.current?.focus(), 10);
    const onMouseDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [open]);

  return (
    <div ref={rootRef} style={{ position: 'relative', width: '100%' }}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          padding: '8px 10px',
          background: 'rgba(15, 23, 42, 0.9)',
          border: open
            ? '1px solid rgba(56, 189, 248, 0.65)'
            : '1px solid rgba(56, 189, 248, 0.3)',
          color: '#f8fafc',
          fontSize: '12.5px',
          fontWeight: 600,
          textAlign: 'left',
          cursor: 'pointer',
          boxSizing: 'border-box',
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            minWidth: 0,
            overflow: 'hidden',
          }}
        >
          <span style={{ fontSize: '15px', lineHeight: 1, flexShrink: 0 }}>{selected.flag}</span>
          <span
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {selected.name}
          </span>
        </span>
        <ChevronDown
          size={14}
          color="#94a3b8"
          style={{
            flexShrink: 0,
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.15s ease',
          }}
        />
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            right: 0,
            width: 'max(100%, 230px)',
            maxWidth: 'min(270px, 85vw)',
            zIndex: 140,
            background: 'rgba(8, 14, 30, 0.98)',
            border: '1px solid rgba(56, 189, 248, 0.45)',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.65)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Search Input */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              padding: '7px 9px',
              borderBottom: '1px solid rgba(148, 197, 255, 0.16)',
              background: 'rgba(15, 23, 42, 0.95)',
            }}
          >
            <Search size={13} color="#7dd3fc" style={{ flexShrink: 0 }} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type country name..."
              aria-label="Search country flag"
              style={{
                flex: 1,
                minWidth: 0,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#f8fafc',
                fontSize: '12px',
              }}
            />
          </div>

          {/* Options List */}
          <div
            className="thin-scroll"
            style={{
              maxHeight: '220px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {filtered.length === 0 ? (
              <div style={{ padding: '12px 10px', fontSize: '11.5px', color: '#94a3b8', textAlign: 'center' }}>
                No matching country found
              </div>
            ) : (
              filtered.map((opt) => {
                const isSelected = opt.flag === selected.flag && opt.key === selected.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      onChange(opt.flag);
                      setOpen(false);
                      setQuery('');
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '7px 10px',
                      textAlign: 'left',
                      background: isSelected ? 'rgba(14, 165, 233, 0.24)' : 'transparent',
                      color: isSelected ? '#e0f2fe' : '#cbd5e1',
                      fontSize: '12px',
                      fontWeight: isSelected || opt.key === 'global' ? 700 : 500,
                      borderBottom:
                        opt.key === 'global' ? '1px solid rgba(56, 189, 248, 0.2)' : 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ fontSize: '15px', lineHeight: 1, flexShrink: 0 }}>{opt.flag}</span>
                    <span
                      style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {opt.name}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
