import React, { useEffect, useState } from 'react';
import { X, User, LogIn, UserPlus, LogOut, Cloud, Trophy, Award, Check, Sparkles } from 'lucide-react';
import type { ExplorerUser } from '../types/globe';
import {
  confirmPasswordReset,
  fetchAuthProviders,
  GOOGLE_AUTH_URL,
  loginAccount,
  registerAccount,
  requestPasswordReset,
  updateProfile,
  type AuthSessionResponse,
} from '../api/client';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { VoxelAvatar } from './VoxelAvatar';
import { HomeFlagPicker } from './HomeFlagPicker';

const GoogleMark: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3c-1.07.72-2.45 1.14-4.08 1.14-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.25 14.26A7.2 7.2 0 0 1 4.88 12c0-.78.14-1.54.37-2.26v-3.1H1.25a12 12 0 0 0 0 10.72l4-3.1Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.77c1.76 0 3.35.61 4.6 1.8l3.45-3.45C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.25 6.64l4 3.1C6.2 6.89 8.86 4.77 12 4.77Z"
    />
  </svg>
);

const AVATAR_SWATCHES = [
  '#38bdf8',
  '#f59e0b',
  '#a855f7',
  '#10b981',
  '#f43f5e',
  '#06b6d4',
  '#ec4899',
  '#eab308',
];

interface AuthModalProps {
  user: ExplorerUser | null;
  unlockedCount: number;
  totalXp: number;
  syncing: boolean;
  initialNotice?: { kind: 'error' | 'success'; message: string } | null;
  initialResetToken?: string | null;
  onAuthSuccess: (session: AuthSessionResponse) => void;
  onOpenMyProfile?: () => void;
  onLogout: () => Promise<void>;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  user,
  unlockedCount,
  totalXp,
  syncing,
  initialNotice,
  initialResetToken,
  onAuthSuccess,
  onOpenMyProfile,
  onLogout,
  onClose,
}) => {
  const isSm = useMediaQuery('(max-width: 639px)');
  const [mode, setMode] = useState<'login' | 'register' | 'forgot' | 'reset'>(
    initialResetToken ? 'reset' : 'login'
  );
  const [googleEnabled, setGoogleEnabled] = useState<boolean | null>(null);
  const [googleBusy, setGoogleBusy] = useState(false);

  // Login fields
  const [identifier, setIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Forgot / Reset password fields
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetNewPassword, setResetNewPassword] = useState('');
  const [resetConfirmPassword, setResetConfirmPassword] = useState('');

  // Register fields
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [avatarColor, setAvatarColor] = useState(user?.avatarColor ?? '#38bdf8');
  const [homeFlag, setHomeFlag] = useState(user?.homeFlag ?? '🌍');

  // Profile edit fields
  const [editName, setEditName] = useState(user?.displayName ?? '');
  const [editFlag, setEditFlag] = useState(user?.homeFlag ?? '🌍');
  const [editColor, setEditColor] = useState(user?.avatarColor ?? '#38bdf8');
  const [savedNotice, setSavedNotice] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(
    initialNotice?.kind === 'error' ? initialNotice.message : null
  );
  const [successBanner, setSuccessBanner] = useState<string | null>(
    initialNotice?.kind === 'success' ? initialNotice.message : null
  );

  useEffect(() => {
    if (initialResetToken) {
      setMode('reset');
      setError(null);
    }
  }, [initialResetToken]);

  useEffect(() => {
    if (initialNotice?.kind === 'error') {
      setError(initialNotice.message);
      setSuccessBanner(null);
    } else if (initialNotice?.kind === 'success') {
      setSuccessBanner(initialNotice.message);
      setError(null);
    }
  }, [initialNotice]);

  useEffect(() => {
    let active = true;
    fetchAuthProviders()
      .then((res) => {
        if (active) setGoogleEnabled(Boolean(res.google));
      })
      .catch(() => {
        if (active) setGoogleEnabled(null);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleGoogleSignIn = () => {
    setError(null);
    setSuccessBanner(null);
    if (googleEnabled === false) {
      setError(
        'Google Sign-In is not configured on this server yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to server/.env and restart the API.'
      );
      return;
    }
    setGoogleBusy(true);
    window.location.assign(GOOGLE_AUTH_URL);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessBanner(null);
    setBusy(true);
    try {
      const res = await loginAccount(identifier, loginPassword);
      onAuthSuccess(res);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessBanner(null);
    setBusy(true);
    try {
      const res = await requestPasswordReset(forgotEmail.trim());
      setSuccessBanner(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send reset email.');
    } finally {
      setBusy(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessBanner(null);
    if (!initialResetToken) {
      setError('Missing reset token. Please request a fresh password reset link.');
      return;
    }
    if (resetNewPassword.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }
    if (resetNewPassword !== resetConfirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      const res = await confirmPasswordReset({
        token: initialResetToken,
        newPassword: resetNewPassword,
      });
      setResetNewPassword('');
      setResetConfirmPassword('');
      setSuccessBanner(res.message);
      setMode('login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not reset password.');
    } finally {
      setBusy(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await registerAccount({
        username,
        displayName: displayName.trim() || username.trim(),
        email,
        password: regPassword,
        avatarColor,
        homeFlag,
      });
      onAuthSuccess(res);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create account.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    setSavedNotice(false);
    try {
      const res = await updateProfile({
        displayName: editName,
        homeFlag: editFlag,
        avatarColor: editColor,
      });
      onAuthSuccess(res);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2400);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update profile.');
    } finally {
      setBusy(false);
    }
  };

  const handleLogoutClick = async () => {
    setBusy(true);
    try {
      await onLogout();
      onClose();
    } finally {
      setBusy(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'rgba(15, 23, 42, 0.78)',
    border: '1px solid rgba(148, 197, 255, 0.2)',
    borderRadius: '10px',
    padding: '9px 12px',
    fontSize: '13px',
    color: '#f8fafc',
    outline: 'none',
    boxSizing: 'border-box',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '11.5px',
    fontWeight: 600,
    color: '#cbd5e1',
    marginBottom: '5px',
  };

  return (
    <div className="modal-backdrop" style={{ padding: isSm ? '10px' : '20px' }} onClick={onClose}>
      <div
        className="modal-card glass-panel-strong"
        style={{
          width: isSm ? '100%' : 'min(480px, 100%)',
          maxHeight: '90dvh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: isSm ? '14px 16px' : '18px 22px',
            borderBottom: '1px solid rgba(148, 197, 255, 0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {user ? (
              <VoxelAvatar
                config={user.avatarConfig}
                photoUrl={user.avatarUrl}
                seed={user.username}
                size={40}
                alt={user.displayName}
                borderColor={user.avatarColor}
              />
            ) : (
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'rgba(56, 189, 248, 0.2)',
                  border: '1px solid rgba(56, 189, 248, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#7dd3fc',
                }}
              >
                <User size={18} />
              </div>
            )}
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: isSm ? '16px' : '18px', fontWeight: 700 }}>
                {user ? 'Explorer Passport' : 'Voxel Globe Account'}
              </h2>
              <div style={{ fontSize: '11.5px', color: '#94a3b8' }}>
                {user ? `@${user.username} • Cloud synced to voxelglobe.com` : 'Sync badges, quests, quizzes & join the global leaderboard'}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close account modal"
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
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="thin-scroll" style={{ padding: isSm ? '16px' : '20px 22px', overflowY: 'auto' }}>
          {user ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Stats Summary */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '10px',
                }}
              >
                <div className="glass-card" style={{ padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4px', color: '#fbbf24' }}>
                    <Trophy size={16} />
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc' }}>#{user.rank}</div>
                  <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>Global Rank</div>
                </div>
                <div className="glass-card" style={{ padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4px', color: '#38bdf8' }}>
                    <Award size={16} />
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc' }}>{unlockedCount}</div>
                  <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>Badges</div>
                </div>
                <div className="glass-card" style={{ padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4px', color: '#4ade80' }}>
                    <Cloud size={16} />
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc' }}>{totalXp.toLocaleString()}</div>
                  <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>{syncing ? 'Syncing...' : 'Total XP'}</div>
                </div>
              </div>

              {onOpenMyProfile && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenMyProfile();
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '10px 14px',
                    fontSize: '12.5px',
                    fontWeight: 800,
                    color: '#fff',
                    background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
                    border: '1px solid rgba(125, 211, 252, 0.5)',
                  }}
                >
                  <Sparkles size={14} />
                  <span>Open My Profile, Avatar Studio & Reward Log</span>
                </button>
              )}

              {/* Google Connection Status */}
              {successBanner && (
                <div
                  style={{
                    padding: '9px 12px',
                    borderRadius: '10px',
                    background: 'rgba(16, 185, 129, 0.14)',
                    border: '1px solid rgba(52, 211, 153, 0.35)',
                    color: '#a7f3d0',
                    fontSize: '12px',
                  }}
                >
                  {successBanner}
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: '11px',
                  background: 'rgba(15, 23, 42, 0.65)',
                  border: '1px solid rgba(148, 197, 255, 0.16)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
                  <GoogleMark size={17} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#f1f5f9' }}>
                      {user.hasGoogle ? 'Google Account Linked' : 'Google Sign-In'}
                    </div>
                    <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                      {user.hasGoogle
                        ? 'One-click sign-in active for this passport'
                        : 'Link Google for one-click sign-in across devices'}
                    </div>
                  </div>
                </div>
                {user.hasGoogle ? (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      background: 'rgba(16, 185, 129, 0.16)',
                      border: '1px solid rgba(52, 211, 153, 0.35)',
                      color: '#6ee7b7',
                      fontSize: '11px',
                      fontWeight: 600,
                      flexShrink: 0,
                    }}
                  >
                    <Check size={12} /> Connected
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={googleBusy || busy}
                    style={{
                      padding: '6px 11px',
                      borderRadius: '8px',
                      background: '#ffffff',
                      color: '#0f172a',
                      fontWeight: 700,
                      fontSize: '11.5px',
                      flexShrink: 0,
                      opacity: googleBusy || busy ? 0.7 : 1,
                    }}
                  >
                    {googleBusy ? 'Connecting...' : 'Link Google'}
                  </button>
                )}
              </div>

              {/* Edit Profile Form */}
              <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <label style={labelStyle}>Display Name</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    maxLength={40}
                    required
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Home Flag</label>
                  <HomeFlagPicker value={editFlag} onChange={setEditFlag} ariaLabel="Home Flag" />
                </div>

                <div>
                  <label style={labelStyle}>Badge Color</label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {AVATAR_SWATCHES.map((c) => (
                      <button
                        type="button"
                        key={c}
                        onClick={() => setEditColor(c)}
                        aria-label={`Select color ${c}`}
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '8px',
                          background: c,
                          border: editColor === c ? '2px solid #fff' : '2px solid transparent',
                          boxShadow: editColor === c ? `0 0 0 2px ${c}` : 'none',
                        }}
                      />
                    ))}
                  </div>
                </div>

                {error && (
                  <div
                    style={{
                      padding: '9px 12px',
                      borderRadius: '10px',
                      background: 'rgba(244, 63, 94, 0.15)',
                      border: '1px solid rgba(244, 63, 94, 0.4)',
                      color: '#fda4af',
                      fontSize: '12px',
                    }}
                  >
                    {error}
                  </div>
                )}

                <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
                  <button
                    type="submit"
                    disabled={busy}
                    style={{
                      flex: 1,
                      padding: '10px 14px',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #0284c7, #6366f1)',
                      color: '#fff',
                      fontWeight: 600,
                      fontSize: '13px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      opacity: busy ? 0.7 : 1,
                    }}
                  >
                    {savedNotice ? (
                      <>
                        <Check size={14} /> Saved!
                      </>
                    ) : (
                      'Save Profile'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleLogoutClick}
                    disabled={busy}
                    style={{
                      padding: '10px 14px',
                      borderRadius: '10px',
                      background: 'rgba(244, 63, 94, 0.14)',
                      border: '1px solid rgba(244, 63, 94, 0.35)',
                      color: '#fda4af',
                      fontWeight: 600,
                      fontSize: '13px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <LogOut size={14} />
                    Sign Out
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div>
              {/* Sync reassurance */}
              <div
                style={{
                  padding: '9px 12px',
                  borderRadius: '10px',
                  background: 'rgba(14, 165, 233, 0.1)',
                  border: '1px solid rgba(56, 189, 248, 0.24)',
                  fontSize: '11.5px',
                  color: '#bae6fd',
                  marginBottom: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Cloud size={15} style={{ flexShrink: 0 }} />
                <span>
                  Your <strong>{unlockedCount} unlocked badges</strong> and <strong>{totalXp.toLocaleString()} XP</strong> on this device will automatically sync when you sign in.
                </span>
              </div>

              {/* Primary Google OAuth Button */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={googleBusy || busy}
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  borderRadius: '11px',
                  background: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.9)',
                  color: '#0f172a',
                  fontWeight: 700,
                  fontSize: '13.5px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  boxShadow: '0 4px 14px rgba(2, 6, 23, 0.35)',
                  opacity: googleBusy || busy ? 0.75 : 1,
                  transition: 'transform 0.12s ease, opacity 0.12s ease',
                }}
              >
                <GoogleMark size={18} />
                <span>{googleBusy ? 'Connecting to Google...' : 'Continue with Google'}</span>
              </button>

              {/* Divider */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  margin: '14px 0',
                  color: '#64748b',
                  fontSize: '11px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                <span style={{ flex: 1, height: '1px', background: 'rgba(148, 197, 255, 0.16)' }} />
                <span>or with email</span>
                <span style={{ flex: 1, height: '1px', background: 'rgba(148, 197, 255, 0.16)' }} />
              </div>

              {/* Mode switcher */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '6px',
                  padding: '4px',
                  background: 'rgba(15, 23, 42, 0.75)',
                  borderRadius: '12px',
                  border: '1px solid rgba(148, 197, 255, 0.14)',
                  marginBottom: '14px',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError(null);
                  }}
                  style={{
                    padding: '8px',
                    borderRadius: '9px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    background: mode === 'login' ? 'rgba(56, 189, 248, 0.22)' : 'transparent',
                    color: mode === 'login' ? '#e0f2fe' : '#94a3b8',
                  }}
                >
                  <LogIn size={14} /> Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError(null);
                  }}
                  style={{
                    padding: '8px',
                    borderRadius: '9px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    background: mode === 'register' ? 'rgba(56, 189, 248, 0.22)' : 'transparent',
                    color: mode === 'register' ? '#e0f2fe' : '#94a3b8',
                  }}
                >
                  <UserPlus size={14} /> Create Account
                </button>
              </div>

              {mode === 'forgot' ? (
                <form onSubmit={handleForgotPassword} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.5 }}>
                    Enter your account email and we’ll send you a one-time link to reset your password (expires in 30 minutes).
                  </div>
                  <div>
                    <label style={labelStyle}>Account Email</label>
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      style={inputStyle}
                    />
                  </div>
                  {error && (
                    <div
                      style={{
                        padding: '9px 12px',
                        borderRadius: '10px',
                        background: 'rgba(244, 63, 94, 0.15)',
                        border: '1px solid rgba(244, 63, 94, 0.4)',
                        color: '#fda4af',
                        fontSize: '12px',
                      }}
                    >
                      {error}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={busy}
                    style={{
                      padding: '10px 14px',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #0284c7, #6366f1)',
                      color: '#fff',
                      fontWeight: 600,
                      fontSize: '13px',
                      opacity: busy ? 0.7 : 1,
                    }}
                  >
                    {busy ? 'Sending link...' : 'Send Reset Link'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setError(null);
                    }}
                    style={{
                      fontSize: '12px',
                      color: '#7dd3fc',
                      background: 'transparent',
                      border: 'none',
                      padding: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    ← Back to Sign In
                  </button>
                </form>
              ) : mode === 'reset' ? (
                <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.5 }}>
                    Choose a new password (8+ characters) for your Explorer Passport.
                  </div>
                  <div>
                    <label style={labelStyle}>New Password</label>
                    <input
                      type="password"
                      value={resetNewPassword}
                      onChange={(e) => setResetNewPassword(e.target.value)}
                      placeholder="At least 8 characters"
                      autoComplete="new-password"
                      minLength={8}
                      required
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Confirm New Password</label>
                    <input
                      type="password"
                      value={resetConfirmPassword}
                      onChange={(e) => setResetConfirmPassword(e.target.value)}
                      placeholder="Repeat new password"
                      autoComplete="new-password"
                      minLength={8}
                      required
                      style={inputStyle}
                    />
                  </div>
                  {error && (
                    <div
                      style={{
                        padding: '9px 12px',
                        borderRadius: '10px',
                        background: 'rgba(244, 63, 94, 0.15)',
                        border: '1px solid rgba(244, 63, 94, 0.4)',
                        color: '#fda4af',
                        fontSize: '12px',
                      }}
                    >
                      {error}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={busy}
                    style={{
                      padding: '10px 14px',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #0284c7, #6366f1)',
                      color: '#fff',
                      fontWeight: 600,
                      fontSize: '13px',
                      opacity: busy ? 0.7 : 1,
                    }}
                  >
                    {busy ? 'Updating password...' : 'Save New Password'}
                  </button>
                </form>
              ) : mode === 'login' ? (
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <label style={labelStyle}>Username or Email</label>
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="explorer_name or you@example.com"
                      autoComplete="username"
                      required
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <label style={{ ...labelStyle, marginBottom: 0 }}>Password</label>
                      <button
                        type="button"
                        onClick={() => {
                          setMode('forgot');
                          setForgotEmail(identifier.includes('@') ? identifier : '');
                          setError(null);
                          setSuccessBanner(null);
                        }}
                        style={{
                          fontSize: '11.5px',
                          color: '#7dd3fc',
                          background: 'transparent',
                          border: 'none',
                          padding: 0,
                          cursor: 'pointer',
                        }}
                      >
                        Forgot password?
                      </button>
                    </div>
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      autoComplete="current-password"
                      required
                      style={inputStyle}
                    />
                  </div>
                  {error && (
                    <div
                      style={{
                        padding: '9px 12px',
                        borderRadius: '10px',
                        background: 'rgba(244, 63, 94, 0.15)',
                        border: '1px solid rgba(244, 63, 94, 0.4)',
                        color: '#fda4af',
                        fontSize: '12px',
                      }}
                    >
                      {error}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={busy}
                    style={{
                      marginTop: '4px',
                      padding: '10px 14px',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #0284c7, #6366f1)',
                      color: '#fff',
                      fontWeight: 600,
                      fontSize: '13px',
                      opacity: busy ? 0.7 : 1,
                    }}
                  >
                    {busy ? 'Signing in...' : 'Sign In & Sync Progress'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: isSm ? '1fr' : '1fr 1fr', gap: '10px' }}>
                    <div>
                      <label style={labelStyle}>Username</label>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="soham_geo"
                        autoComplete="username"
                        required
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Display Name</label>
                      <input
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="Soham"
                        style={inputStyle}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Password (8+ characters)</label>
                    <input
                      type="password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="At least 8 characters"
                      autoComplete="new-password"
                      minLength={8}
                      required
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Home Flag</label>
                    <HomeFlagPicker value={homeFlag} onChange={setHomeFlag} ariaLabel="Home Flag" />
                  </div>
                  <div>
                    <label style={labelStyle}>Avatar Color</label>
                    <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
                      {AVATAR_SWATCHES.map((c) => (
                        <button
                          type="button"
                          key={c}
                          onClick={() => setAvatarColor(c)}
                          aria-label={`Select color ${c}`}
                          style={{
                            width: '26px',
                            height: '26px',
                            borderRadius: '8px',
                            background: c,
                            border: avatarColor === c ? '2px solid #fff' : '2px solid transparent',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  {error && (
                    <div
                      style={{
                        padding: '9px 12px',
                        borderRadius: '10px',
                        background: 'rgba(244, 63, 94, 0.15)',
                        border: '1px solid rgba(244, 63, 94, 0.4)',
                        color: '#fda4af',
                        fontSize: '12px',
                      }}
                    >
                      {error}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={busy}
                    style={{
                      marginTop: '4px',
                      padding: '10px 14px',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #0284c7, #6366f1)',
                      color: '#fff',
                      fontWeight: 600,
                      fontSize: '13px',
                      opacity: busy ? 0.7 : 1,
                    }}
                  >
                    {busy ? 'Creating passport...' : 'Create Explorer Passport'}
                  </button>
                </form>
              )}

              <div
                style={{
                  marginTop: '14px',
                  paddingTop: '12px',
                  borderTop: '1px solid rgba(148, 197, 255, 0.12)',
                  textAlign: 'center',
                  fontSize: '11px',
                  color: '#94a3b8',
                }}
              >
                By continuing, you agree to our{' '}
                <a href="/terms-of-service" target="_blank" rel="noopener noreferrer" style={{ color: '#7dd3fc' }}>
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: '#7dd3fc' }}>
                  Privacy Policy
                </a>
                .
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
