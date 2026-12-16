import React, { useEffect, useRef, useState } from 'react';
import { MessageSquarePlus, Tag } from 'lucide-react';

interface HealthSnapshot {
  ok: boolean;
  version?: string;
  explorers?: number;
}

/** Subtle bottom-right version pill (clickable for build commit, date & live API version). */
export const VersionBadge: React.FC<{ onOpenFeedback?: () => void }> = ({ onOpenFeedback }) => {
  const [open, setOpen] = useState(false);
  const [health, setHealth] = useState<HealthSnapshot | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    fetch('/api/health', { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled && d && typeof d.ok === 'boolean') {
          setHealth({
            ok: d.ok,
            version: typeof d.version === 'string' ? d.version : undefined,
            explorers: typeof d.stats?.explorers === 'number' ? d.stats.explorers : undefined,
          });
        }
      })
      .catch(() => {
        if (!cancelled) setHealth({ ok: false });
      });

    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelled = true;
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="version-badge-wrap">
      {open && (
        <div className="version-popover glass-panel-strong" role="dialog" aria-label="Build and version info">
          <div className="version-popover-head">
            <span className="version-popover-title">Voxel Globe</span>
            <span className="version-popover-tag">v{__APP_VERSION__}</span>
          </div>
          <div className="version-popover-row">
            <span className="version-popover-key">Build</span>
            <span className="version-popover-val">
              #{__APP_COMMIT__} • {__BUILD_DATE__}
            </span>
          </div>
          <div className="version-popover-row">
            <span className="version-popover-key">API</span>
            <span className="version-popover-val">
              {health === null ? (
                'Checking...'
              ) : health.ok ? (
                <>
                  <span className="version-dot-ok" /> v{health.version ?? __APP_VERSION__} online
                </>
              ) : (
                'Offline mode'
              )}
            </span>
          </div>
          {onOpenFeedback && (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenFeedback();
              }}
              style={{
                marginTop: '8px',
                width: '100%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '6px 9px',
                fontSize: '11px',
                fontWeight: 700,
                color: '#7dd3fc',
                background: 'rgba(14, 165, 233, 0.14)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                cursor: 'pointer',
              }}
            >
              <MessageSquarePlus size={12} /> Send Feedback / Report Bug
            </button>
          )}
        </div>
      )}

      <button
        type="button"
        className={`version-badge ${open ? 'open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        title={`Voxel Globe v${__APP_VERSION__} (${__APP_COMMIT__}) — click for build info`}
        aria-label={`Version ${__APP_VERSION__}`}
        aria-expanded={open}
      >
        <Tag size={10} />
        <span>v{__APP_VERSION__}</span>
      </button>
    </div>
  );
};
