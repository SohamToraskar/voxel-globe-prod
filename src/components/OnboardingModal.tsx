import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import type { ExplorerUser } from '../types/globe';
import { updateExplorerProfile, type AuthSessionResponse } from '../api/client';
import { normalizeAvatarConfig, type VoxelAvatarConfig } from '../data/voxelAvatar';
import { VoxelAvatarCustomizer } from './VoxelAvatar';
import { HomeFlagPicker } from './HomeFlagPicker';
import { VoxelSpinner } from './VoxelSkeletons';

interface OnboardingModalProps {
  user: ExplorerUser;
  onComplete: (session: AuthSessionResponse) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ user, onComplete }) => {
  const [displayName, setDisplayName] = useState(user.displayName);
  const [username, setUsername] = useState(user.username);
  const [homeFlag, setHomeFlag] = useState(user.homeFlag || '🌍');
  const [avatarConfig, setAvatarConfig] = useState<VoxelAvatarConfig>(() =>
    normalizeAvatarConfig(user.avatarConfig, user.username)
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = displayName.trim();
    const trimmedUser = username.trim().toLowerCase();
    if (trimmedName.length < 1) {
      setError('Please enter a nickname (display name).');
      return;
    }
    if (!/^[a-z0-9_]{3,24}$/.test(trimmedUser)) {
      setError('Username must be 3–24 characters using letters, numbers, or underscores.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const session = await updateExplorerProfile({
        displayName: trimmedName,
        username: trimmedUser,
        homeFlag,
        avatarConfig,
        completeOnboarding: true,
      });
      onComplete(session);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save your profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleSkip = async () => {
    setSaving(true);
    setError(null);
    try {
      const session = await updateExplorerProfile({
        avatarConfig,
        completeOnboarding: true,
      });
      onComplete(session);
    } catch {
      onComplete({ user: { ...user, onboardingCompleted: true }, progress: null });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" style={{ zIndex: 105 }}>
      <div
        className="modal-card glass-panel-strong"
        style={{
          width: 'min(780px, 95vw)',
          maxHeight: '90dvh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          padding: 0,
        }}
      >
        <div className="voxel-biome-strip" />

        {/* Header */}
        <div
          style={{
            padding: '16px 20px 14px',
            borderBottom: '1px solid rgba(56, 189, 248, 0.22)',
            background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.16), rgba(99, 102, 241, 0.14))',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={17} color="#fbbf24" />
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '18px',
                fontWeight: 800,
                color: '#f8fafc',
                margin: 0,
              }}
            >
              Welcome to Voxel Globe!
            </h2>
          </div>
          <p style={{ fontSize: '12px', color: '#cbd5e1', margin: '5px 0 0', lineHeight: 1.45 }}>
            Claim your explorer identity — customize your nickname, <strong style={{ color: '#7dd3fc' }}>@username</strong>, and build your own Voxel Avatar (we rolled a random starter look for you!).
          </p>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSave}
          className="thin-scroll"
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            padding: '16px 20px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          {/* Nickname + Username + Home Flag */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: '10px',
            }}
          >
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '10.5px',
                  fontWeight: 700,
                  color: '#94a3b8',
                  marginBottom: '5px',
                  letterSpacing: '0.04em',
                }}
              >
                NICKNAME (DISPLAY NAME)
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={40}
                placeholder="e.g. Soham Explorer"
                required
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'rgba(15, 23, 42, 0.88)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  color: '#f8fafc',
                  fontSize: '13px',
                  fontWeight: 600,
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '10.5px',
                  fontWeight: 700,
                  color: '#94a3b8',
                  marginBottom: '5px',
                  letterSpacing: '0.04em',
                }}
              >
                USERNAME (@HANDLE)
              </label>
              <div style={{ position: 'relative' }}>
                <span
                  style={{
                    position: 'absolute',
                    left: '9px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#64748b',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                    fontWeight: 700,
                  }}
                >
                  @
                </span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                  minLength={3}
                  maxLength={24}
                  placeholder="your_handle"
                  required
                  style={{
                    width: '100%',
                    padding: '8px 10px 8px 23px',
                    background: 'rgba(15, 23, 42, 0.88)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    color: '#7dd3fc',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                    fontWeight: 600,
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </div>

            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '10.5px',
                  fontWeight: 700,
                  color: '#94a3b8',
                  marginBottom: '5px',
                  letterSpacing: '0.04em',
                }}
              >
                HOME FLAG
              </label>
              <HomeFlagPicker value={homeFlag} onChange={setHomeFlag} ariaLabel="Home Flag" />
            </div>
          </div>

          {/* Mix-and-Match Avatar Studio */}
          <VoxelAvatarCustomizer
            value={avatarConfig}
            photoUrl={user.avatarUrl}
            onChange={setAvatarConfig}
            compact
          />

          {error && (
            <div
              style={{
                padding: '8px 11px',
                background: 'rgba(244, 63, 94, 0.14)',
                border: '1px solid rgba(251, 113, 133, 0.4)',
                color: '#fda4af',
                fontSize: '12px',
              }}
            >
              {error}
            </div>
          )}

          {/* Actions */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              paddingTop: '6px',
              borderTop: '1px solid rgba(148, 197, 255, 0.14)',
              flexWrap: 'wrap',
            }}
          >
            <button
              type="button"
              onClick={handleSkip}
              disabled={saving}
              style={{
                padding: '8px 13px',
                fontSize: '12px',
                fontWeight: 600,
                color: '#94a3b8',
                background: 'rgba(15, 23, 42, 0.72)',
                border: '1px solid rgba(148, 197, 255, 0.16)',
              }}
            >
              Keep Current & Skip
            </button>

            <button
              type="submit"
              disabled={saving}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '9px 18px',
                fontSize: '12.5px',
                fontWeight: 800,
                color: '#fff',
                background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                border: '1px solid rgba(125, 211, 252, 0.5)',
                opacity: saving ? 0.65 : 1,
              }}
            >
              {saving ? (
                <VoxelSpinner size={13} label="Saving..." />
              ) : (
                <>
                  <Check size={14} />
                  <span>Save &amp; Start Exploring</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
