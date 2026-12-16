import React from 'react';
import { AlertTriangle, RotateCcw, RefreshCw } from 'lucide-react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Voxel Globe uncaught error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetPrefsAndReload = () => {
    try {
      localStorage.removeItem('voxel_globe_graphics_quality_v1');
      localStorage.removeItem('voxel_globe_controls_collapsed_v1');
    } catch {
      // ignore storage errors
    }
    window.location.href = '/';
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background:
            'radial-gradient(circle at 20% 20%, rgba(14, 165, 233, 0.14), transparent 45%), #050912',
          color: '#f1f5f9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '460px',
            background: 'rgba(13, 21, 38, 0.94)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            borderRadius: '14px',
            padding: '24px',
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.65)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              margin: '0 auto',
              borderRadius: '12px',
              background: 'rgba(244, 63, 94, 0.16)',
              border: '1px solid rgba(251, 113, 133, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fb7185',
            }}
          >
            <AlertTriangle size={24} />
          </div>

          <div>
            <h1 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#f8fafc' }}>
              Voxel Globe hit a turbulence pocket
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: '12.5px', color: '#94a3b8', lineHeight: 1.5 }}>
              Something unexpected interrupted the 3D view. Your account, badges, and progress are safe.
            </p>
          </div>

          {this.state.errorMessage && (
            <div
              style={{
                padding: '8px 10px',
                borderRadius: '8px',
                background: 'rgba(5, 9, 18, 0.75)',
                border: '1px solid rgba(148, 163, 184, 0.16)',
                fontSize: '11px',
                fontFamily: 'monospace',
                color: '#fda4af',
                wordBreak: 'break-word',
              }}
            >
              {this.state.errorMessage.slice(0, 220)}
            </div>
          )}

          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '4px' }}>
            <button
              type="button"
              onClick={this.handleReload}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '9px 16px',
                borderRadius: '8px',
                fontSize: '12.5px',
                fontWeight: 700,
                color: '#fff',
                background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                border: '1px solid rgba(125, 211, 252, 0.45)',
                cursor: 'pointer',
              }}
            >
              <RefreshCw size={14} /> Reload Voxel Globe
            </button>
            <button
              type="button"
              onClick={this.handleResetPrefsAndReload}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '9px 14px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 600,
                color: '#cbd5e1',
                background: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid rgba(148, 163, 184, 0.25)',
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={13} /> Reset Graphics &amp; Reload
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export function detectWebGLSupport(): { ok: boolean; reason?: string } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
      return {
        ok: false,
        reason: 'Your browser or device currently has WebGL / hardware acceleration disabled.',
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      reason: 'Could not initialize a 3D WebGL graphics context on this device.',
    };
  }
}
