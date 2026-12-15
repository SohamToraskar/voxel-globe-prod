import React, { useId, useState } from 'react';
import { Dices, Image as ImageIcon, Sparkles } from 'lucide-react';
import {
  AVATAR_ACCESSORIES,
  AVATAR_BGS,
  AVATAR_EYE_STYLES,
  AVATAR_HAIR_COLORS,
  AVATAR_HAIR_STYLES,
  AVATAR_MOUTH_STYLES,
  AVATAR_OUTFIT_COLORS,
  AVATAR_OUTFITS,
  AVATAR_SKINS,
  normalizeAvatarConfig,
  randomVoxelAvatar,
  type VoxelAvatarConfig,
} from '../data/voxelAvatar';

interface VoxelAvatarProps {
  config?: VoxelAvatarConfig | null;
  photoUrl?: string | null;
  seed?: string;
  size?: number;
  alt?: string;
  borderColor?: string;
}

export const VoxelAvatar: React.FC<VoxelAvatarProps> = ({
  config,
  photoUrl,
  seed = 'explorer',
  size = 36,
  alt = 'Explorer Avatar',
  borderColor,
}) => {
  const gradId = useId().replace(/:/g, '');
  const resolved = normalizeAvatarConfig(config, seed);

  if (resolved.mode === 'photo' && photoUrl) {
    return (
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          overflow: 'hidden',
          border: borderColor ? `1px solid ${borderColor}` : '1px solid rgba(56, 189, 248, 0.38)',
          background: '#0f172a',
          flexShrink: 0,
        }}
      >
        <img
          src={photoUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
    );
  }

  const bg = AVATAR_BGS.find((b) => b.id === resolved.bg) ?? AVATAR_BGS[0];
  const skin = AVATAR_SKINS.find((s) => s.id === resolved.skin) ?? AVATAR_SKINS[1];
  const hair = resolved.hairColor;
  const outfit = resolved.outfitColor;

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        overflow: 'hidden',
        border: borderColor ? `1px solid ${borderColor}` : `1px solid ${bg.accent}66`,
        flexShrink: 0,
        background: bg.from,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      aria-label={alt}
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        shapeRendering="crispEdges"
        style={{ display: 'block' }}
      >
        <defs>
          <linearGradient id={`bg-${gradId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={bg.from} />
            <stop offset="100%" stopColor={bg.to} />
          </linearGradient>
        </defs>

        {/* Background */}
        <rect x="0" y="0" width="64" height="64" fill={`url(#bg-${gradId})`} />
        {/* Subtle voxel grid sparkles */}
        <rect x="6" y="8" width="2" height="2" fill={bg.accent} opacity="0.45" />
        <rect x="54" y="12" width="2" height="2" fill={bg.accent} opacity="0.55" />
        <rect x="10" y="50" width="2" height="2" fill={bg.accent} opacity="0.3" />
        <rect x="52" y="44" width="2" height="2" fill={bg.accent} opacity="0.35" />

        {/* Back layer: Long Hair or Royal Cape */}
        {resolved.hairStyle === 'long' && (
          <>
            <rect x="14" y="18" width="36" height="30" fill={hair} />
            <rect x="12" y="24" width="6" height="24" fill={hair} />
            <rect x="46" y="24" width="6" height="24" fill={hair} />
          </>
        )}
        {resolved.outfit === 'cape' && (
          <>
            <rect x="10" y="46" width="44" height="18" fill="#991b1b" />
            <rect x="12" y="48" width="40" height="16" fill="#dc2626" />
          </>
        )}

        {/* Outfit / Torso */}
        <rect x="16" y="46" width="32" height="18" fill={outfit} />
        <rect x="12" y="50" width="6" height="14" fill={outfit} />
        <rect x="46" y="50" width="6" height="14" fill={outfit} />
        {/* Outfit Details */}
        {resolved.outfit === 'jacket' && (
          <>
            <rect x="28" y="46" width="8" height="18" fill="#e2e8f0" />
            <rect x="31" y="48" width="2" height="16" fill="#334155" />
            <rect x="20" y="53" width="5" height="4" fill="#0f172a" opacity="0.32" />
            <rect x="39" y="53" width="5" height="4" fill="#0f172a" opacity="0.32" />
          </>
        )}
        {resolved.outfit === 'hoodie' && (
          <>
            <rect x="22" y="46" width="20" height="5" fill="#0f172a" opacity="0.22" />
            <rect x="26" y="50" width="2" height="8" fill="#f8fafc" />
            <rect x="36" y="50" width="2" height="8" fill="#f8fafc" />
          </>
        )}
        {resolved.outfit === 'spacesuit' && (
          <>
            <rect x="16" y="46" width="32" height="18" fill="#f1f5f9" />
            <rect x="12" y="50" width="6" height="14" fill="#e2e8f0" />
            <rect x="46" y="50" width="6" height="14" fill="#e2e8f0" />
            <rect x="24" y="51" width="16" height="8" fill="#1e293b" />
            <rect x="26" y="53" width="4" height="4" fill="#38bdf8" />
            <rect x="32" y="53" width="6" height="2" fill="#f97316" />
            <rect x="32" y="56" width="4" height="1" fill="#4ade80" />
          </>
        )}
        {resolved.outfit === 'vest' && (
          <>
            <rect x="16" y="46" width="32" height="18" fill="#f8fafc" />
            <rect x="18" y="46" width="10" height="18" fill={outfit} />
            <rect x="36" y="46" width="10" height="18" fill={outfit} />
            <rect x="20" y="54" width="6" height="4" fill="#fde68a" opacity="0.7" />
            <rect x="38" y="54" width="6" height="4" fill="#fde68a" opacity="0.7" />
          </>
        )}
        {resolved.outfit === 'scarf' && (
          <>
            <rect x="18" y="45" width="28" height="6" fill="#f59e0b" />
            <rect x="22" y="45" width="4" height="6" fill="#fde047" />
            <rect x="38" y="45" width="4" height="6" fill="#fde047" />
            <rect x="36" y="51" width="7" height="11" fill="#f59e0b" />
          </>
        )}
        {resolved.outfit === 'parka' && (
          <>
            <rect x="18" y="44" width="28" height="5" fill="#f8fafc" />
            <rect x="31" y="49" width="2" height="15" fill="#0f172a" opacity="0.4" />
          </>
        )}
        {resolved.outfit === 'jersey' && (
          <>
            <rect x="16" y="53" width="32" height="4" fill="#f8fafc" />
            <rect x="26" y="46" width="12" height="4" fill="#0f172a" opacity="0.3" />
          </>
        )}
        {resolved.outfit === 'cape' && (
          <>
            <rect x="24" y="47" width="16" height="3" fill="#fbbf24" />
            <rect x="30" y="46" width="4" height="5" fill="#fde047" />
          </>
        )}

        {/* Neck */}
        <rect x="27" y="41" width="10" height="7" fill={skin.shade} />

        {/* Blocky Voxel Head */}
        <rect x="18" y="16" width="28" height="26" fill={skin.base} />
        {/* 3D Side Shadow on head */}
        <rect x="42" y="16" width="4" height="26" fill={skin.shade} />
        <rect x="18" y="39" width="28" height="3" fill={skin.shade} />
        {/* Ears */}
        <rect x="15" y="25" width="3" height="7" fill={skin.base} />
        <rect x="46" y="25" width="3" height="7" fill={skin.shade} />

        {/* Eyes */}
        {resolved.eyes === 'classic' && (
          <>
            <rect x="23" y="26" width="5" height="5" fill="#ffffff" />
            <rect x="36" y="26" width="5" height="5" fill="#ffffff" />
            <rect x="25" y="27" width="3" height="4" fill="#0f172a" />
            <rect x="36" y="27" width="3" height="4" fill="#0f172a" />
          </>
        )}
        {resolved.eyes === 'happy' && (
          <>
            <rect x="23" y="27" width="5" height="2" fill="#0f172a" />
            <rect x="22" y="29" width="2" height="2" fill="#0f172a" />
            <rect x="27" y="29" width="2" height="2" fill="#0f172a" />
            <rect x="36" y="27" width="5" height="2" fill="#0f172a" />
            <rect x="35" y="29" width="2" height="2" fill="#0f172a" />
            <rect x="40" y="29" width="2" height="2" fill="#0f172a" />
          </>
        )}
        {resolved.eyes === 'shades' && (
          <>
            <rect x="19" y="25" width="26" height="3" fill="#0f172a" />
            <rect x="21" y="25" width="10" height="7" fill="#020617" />
            <rect x="33" y="25" width="10" height="7" fill="#020617" />
            <rect x="23" y="27" width="3" height="2" fill="#38bdf8" />
            <rect x="35" y="27" width="3" height="2" fill="#38bdf8" />
          </>
        )}
        {resolved.eyes === 'glasses' && (
          <>
            <rect x="21" y="25" width="9" height="7" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2" />
            <rect x="34" y="25" width="9" height="7" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2" />
            <rect x="30" y="27" width="4" height="2" fill="#1e293b" />
            <rect x="24" y="27" width="3" height="3" fill="#0f172a" />
            <rect x="37" y="27" width="3" height="3" fill="#0f172a" />
          </>
        )}
        {resolved.eyes === 'starry' && (
          <>
            <rect x="22" y="26" width="6" height="6" fill="#0f172a" />
            <rect x="36" y="26" width="6" height="6" fill="#0f172a" />
            <rect x="24" y="27" width="2" height="2" fill="#fde047" />
            <rect x="38" y="27" width="2" height="2" fill="#fde047" />
            <rect x="23" y="29" width="2" height="2" fill="#38bdf8" />
            <rect x="37" y="29" width="2" height="2" fill="#38bdf8" />
          </>
        )}
        {resolved.eyes === 'wink' && (
          <>
            <rect x="23" y="26" width="5" height="5" fill="#ffffff" />
            <rect x="25" y="27" width="3" height="4" fill="#0f172a" />
            <rect x="35" y="28" width="7" height="2" fill="#0f172a" />
          </>
        )}
        {resolved.eyes === 'visor' && (
          <>
            <rect x="18" y="25" width="28" height="7" fill="#0f172a" />
            <rect x="20" y="26" width="24" height="5" fill="#06b6d4" />
            <rect x="22" y="27" width="8" height="2" fill="#e0f2fe" />
          </>
        )}

        {/* Mouth / Facial Hair */}
        {resolved.mouth === 'smile' && (
          <>
            <rect x="27" y="36" width="10" height="2" fill="#7c2d12" />
            <rect x="25" y="35" width="2" height="2" fill="#7c2d12" />
            <rect x="37" y="35" width="2" height="2" fill="#7c2d12" />
          </>
        )}
        {resolved.mouth === 'grin' && (
          <>
            <rect x="26" y="35" width="12" height="4" fill="#ffffff" />
            <rect x="26" y="35" width="12" height="1" fill="#7c2d12" />
            <rect x="26" y="38" width="12" height="1" fill="#7c2d12" />
          </>
        )}
        {resolved.mouth === 'smirk' && (
          <>
            <rect x="28" y="36" width="8" height="2" fill="#7c2d12" />
            <rect x="36" y="35" width="3" height="2" fill="#7c2d12" />
          </>
        )}
        {resolved.mouth === 'surprised' && <rect x="29" y="35" width="6" height="5" fill="#7c2d12" />}
        {resolved.mouth === 'mustache' && (
          <>
            <rect x="25" y="34" width="14" height="3" fill={hair} />
            <rect x="23" y="35" width="3" height="2" fill={hair} />
            <rect x="38" y="35" width="3" height="2" fill={hair} />
            <rect x="29" y="38" width="6" height="1" fill="#7c2d12" />
          </>
        )}
        {resolved.mouth === 'beard' && (
          <>
            <rect x="19" y="34" width="26" height="9" fill={hair} />
            <rect x="22" y="42" width="20" height="2" fill={hair} />
            <rect x="27" y="36" width="10" height="2" fill="#ffffff" />
          </>
        )}

        {/* Hair & Headgear */}
        {resolved.hairStyle === 'spiky' && (
          <>
            <rect x="16" y="13" width="32" height="7" fill={hair} />
            <rect x="18" y="9" width="6" height="5" fill={hair} />
            <rect x="27" y="7" width="8" height="7" fill={hair} />
            <rect x="38" y="10" width="6" height="4" fill={hair} />
            <rect x="16" y="18" width="4" height="6" fill={hair} />
            <rect x="44" y="18" width="4" height="6" fill={hair} />
          </>
        )}
        {resolved.hairStyle === 'bob' && (
          <>
            <rect x="15" y="12" width="34" height="8" fill={hair} />
            <rect x="14" y="18" width="5" height="18" fill={hair} />
            <rect x="45" y="18" width="5" height="18" fill={hair} />
          </>
        )}
        {resolved.hairStyle === 'curly' && (
          <>
            <rect x="14" y="10" width="36" height="10" fill={hair} />
            <rect x="18" y="7" width="10" height="5" fill={hair} />
            <rect x="32" y="7" width="12" height="5" fill={hair} />
            <rect x="13" y="16" width="5" height="12" fill={hair} />
            <rect x="46" y="16" width="5" height="12" fill={hair} />
          </>
        )}
        {resolved.hairStyle === 'long' && (
          <>
            <rect x="15" y="11" width="34" height="8" fill={hair} />
            <rect x="18" y="17" width="10" height="3" fill={hair} />
          </>
        )}
        {resolved.hairStyle === 'explorerHat' && (
          <>
            <rect x="10" y="15" width="44" height="4" fill="#b45309" />
            <rect x="17" y="8" width="30" height="8" fill="#d97706" />
            <rect x="17" y="13" width="30" height="2" fill="#78350f" />
            <rect x="30" y="12" width="4" height="3" fill="#fde047" />
          </>
        )}
        {resolved.hairStyle === 'astronaut' && (
          <>
            <rect x="13" y="10" width="38" height="34" fill="none" stroke="#f8fafc" strokeWidth="4" />
            <rect x="15" y="12" width="34" height="6" fill="#e2e8f0" />
            <rect x="15" y="18" width="34" height="22" fill="#38bdf8" opacity="0.18" />
          </>
        )}
        {resolved.hairStyle === 'beanie' && (
          <>
            <rect x="16" y="10" width="32" height="9" fill={hair} />
            <rect x="15" y="16" width="34" height="4" fill="#f8fafc" opacity="0.28" />
            <rect x="28" y="6" width="8" height="5" fill={hair} />
          </>
        )}
        {resolved.hairStyle === 'cap' && (
          <>
            <rect x="17" y="11" width="30" height="7" fill={hair} />
            <rect x="16" y="16" width="38" height="3" fill={hair} />
            <rect x="28" y="13" width="8" height="3" fill="#f8fafc" />
          </>
        )}
        {resolved.hairStyle === 'crown' && (
          <>
            <rect x="16" y="15" width="32" height="5" fill={hair} />
            <rect x="19" y="8" width="26" height="7" fill="#fbbf24" />
            <rect x="19" y="5" width="5" height="4" fill="#fde047" />
            <rect x="29" y="4" width="6" height="5" fill="#fde047" />
            <rect x="40" y="5" width="5" height="4" fill="#fde047" />
            <rect x="31" y="10" width="2" height="2" fill="#38bdf8" />
          </>
        )}
        {resolved.hairStyle === 'headband' && (
          <>
            <rect x="16" y="11" width="32" height="8" fill={hair} />
            <rect x="17" y="17" width="30" height="4" fill="#f97316" />
            <rect x="29" y="17" width="6" height="4" fill="#fde047" />
          </>
        )}

        {/* Accessories */}
        {resolved.accessory === 'headphones' && (
          <>
            <rect x="12" y="22" width="5" height="12" fill="#0284c7" />
            <rect x="47" y="22" width="5" height="12" fill="#0284c7" />
            <rect x="14" y="11" width="36" height="3" fill="#38bdf8" />
          </>
        )}
        {resolved.accessory === 'halo' && (
          <rect x="20" y="3" width="24" height="3" fill="#fde047" />
        )}
        {resolved.accessory === 'sparkles' && (
          <>
            <rect x="6" y="14" width="4" height="4" fill="#fde047" />
            <rect x="54" y="20" width="4" height="4" fill="#38bdf8" />
            <rect x="8" y="38" width="3" height="3" fill="#f472b6" />
          </>
        )}
        {resolved.accessory === 'compass' && (
          <>
            <rect x="48" y="48" width="12" height="12" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
            <rect x="53" y="51" width="2" height="3" fill="#ef4444" />
            <rect x="53" y="54" width="2" height="3" fill="#e2e8f0" />
          </>
        )}
        {resolved.accessory === 'globe' && (
          <>
            <rect x="48" y="48" width="12" height="12" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.5" />
            <rect x="50" y="50" width="4" height="4" fill="#4ade80" />
            <rect x="55" y="54" width="4" height="4" fill="#4ade80" />
          </>
        )}
        {resolved.accessory === 'camera' && (
          <>
            <rect x="24" y="50" width="16" height="10" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
            <rect x="29" y="52" width="6" height="6" fill="#38bdf8" />
            <rect x="26" y="48" width="4" height="2" fill="#94a3b8" />
          </>
        )}
      </svg>
    </div>
  );
};

/* ---------------- Mix-and-Match Voxel Avatar Customizer ---------------- */
interface VoxelAvatarCustomizerProps {
  value: VoxelAvatarConfig;
  photoUrl?: string | null;
  onChange: (next: VoxelAvatarConfig) => void;
  compact?: boolean;
}

type CustomizerPart = 'hair' | 'face' | 'outfit' | 'vibe';

export const VoxelAvatarCustomizer: React.FC<VoxelAvatarCustomizerProps> = ({
  value,
  photoUrl,
  onChange,
  compact = false,
}) => {
  const [part, setPart] = useState<CustomizerPart>('hair');

  const patch = (partial: Partial<VoxelAvatarConfig>) =>
    onChange({ ...value, mode: 'voxel', ...partial });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Live Preview + Randomize / Photo Toggle */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          padding: '12px',
          background: 'rgba(8, 14, 30, 0.78)',
          border: '1px solid rgba(56, 189, 248, 0.28)',
          flexWrap: 'wrap',
        }}
      >
        <VoxelAvatar
          config={value}
          photoUrl={photoUrl}
          size={compact ? 74 : 88}
          alt="Your custom voxel avatar"
        />
        <div style={{ flex: 1, minWidth: '170px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div>
            <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={13} color="#38bdf8" /> Voxel Avatar Studio
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>
              Mix & match headgear, eyes, outfits, colors, and explorer gear.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => onChange(randomVoxelAvatar())}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 10px',
                fontSize: '11.5px',
                fontWeight: 700,
                color: '#e0f2fe',
                background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.3), rgba(99, 102, 241, 0.3))',
                border: '1px solid rgba(56, 189, 248, 0.45)',
              }}
            >
              <Dices size={13} /> Randomize
            </button>

            {photoUrl && (
              <button
                type="button"
                onClick={() =>
                  onChange({ ...value, mode: value.mode === 'photo' ? 'voxel' : 'photo' })
                }
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '6px 10px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  color: value.mode === 'photo' ? '#fde68a' : '#cbd5e1',
                  background:
                    value.mode === 'photo'
                      ? 'rgba(251, 191, 36, 0.18)'
                      : 'rgba(15, 23, 42, 0.75)',
                  border:
                    value.mode === 'photo'
                      ? '1px solid rgba(251, 191, 36, 0.45)'
                      : '1px solid rgba(148, 197, 255, 0.18)',
                }}
              >
                <ImageIcon size={13} />
                {value.mode === 'photo' ? 'Using Google Photo' : 'Use Google Photo'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        {(
          [
            { id: 'hair', label: 'Head & Hair' },
            { id: 'face', label: 'Face & Skin' },
            { id: 'outfit', label: 'Outfit' },
            { id: 'vibe', label: 'Gear & Backdrop' },
          ] as const
        ).map((tab) => {
          const active = part === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPart(tab.id)}
              style={{
                padding: '5px 10px',
                fontSize: '11.5px',
                fontWeight: 700,
                background: active ? 'rgba(14, 165, 233, 0.24)' : 'rgba(15, 23, 42, 0.7)',
                border: active
                  ? '1px solid rgba(56, 189, 248, 0.5)'
                  : '1px solid rgba(148, 197, 255, 0.16)',
                color: active ? '#e0f2fe' : '#94a3b8',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Controls by Part */}
      {part === 'hair' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <div style={{ fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
              HAIR & HEADGEAR
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {AVATAR_HAIR_STYLES.map((h) => {
                const active = value.hairStyle === h.id && value.mode === 'voxel';
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => patch({ hairStyle: h.id })}
                    style={{
                      padding: '4px 9px',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: active ? '#e0f2fe' : '#94a3b8',
                      background: active ? 'rgba(14, 165, 233, 0.26)' : 'rgba(15, 23, 42, 0.65)',
                      border: active
                        ? '1px solid rgba(56, 189, 248, 0.55)'
                        : '1px solid rgba(148, 197, 255, 0.14)',
                    }}
                  >
                    {h.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
              HAIR / HAT COLOR
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {AVATAR_HAIR_COLORS.map((c) => {
                const active = value.hairColor === c.color && value.mode === 'voxel';
                return (
                  <button
                    key={c.color}
                    type="button"
                    title={c.label}
                    onClick={() => patch({ hairColor: c.color })}
                    style={{
                      width: '26px',
                      height: '26px',
                      background: c.color,
                      border: active ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.22)',
                      boxShadow: active ? '0 0 0 2px #38bdf8' : 'none',
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      {part === 'face' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <div style={{ fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
              SKIN TONE
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {AVATAR_SKINS.map((s) => {
                const active = value.skin === s.id && value.mode === 'voxel';
                return (
                  <button
                    key={s.id}
                    type="button"
                    title={s.label}
                    onClick={() => patch({ skin: s.id })}
                    style={{
                      width: '28px',
                      height: '28px',
                      background: s.base,
                      border: active ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.22)',
                      boxShadow: active ? '0 0 0 2px #38bdf8' : 'none',
                    }}
                  />
                );
              })}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
              EYES & EYEWEAR
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {AVATAR_EYE_STYLES.map((e) => {
                const active = value.eyes === e.id && value.mode === 'voxel';
                return (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => patch({ eyes: e.id })}
                    style={{
                      padding: '4px 9px',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: active ? '#e0f2fe' : '#94a3b8',
                      background: active ? 'rgba(14, 165, 233, 0.26)' : 'rgba(15, 23, 42, 0.65)',
                      border: active
                        ? '1px solid rgba(56, 189, 248, 0.55)'
                        : '1px solid rgba(148, 197, 255, 0.14)',
                    }}
                  >
                    {e.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
              EXPRESSION
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {AVATAR_MOUTH_STYLES.map((m) => {
                const active = value.mouth === m.id && value.mode === 'voxel';
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => patch({ mouth: m.id })}
                    style={{
                      padding: '4px 9px',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: active ? '#e0f2fe' : '#94a3b8',
                      background: active ? 'rgba(14, 165, 233, 0.26)' : 'rgba(15, 23, 42, 0.65)',
                      border: active
                        ? '1px solid rgba(56, 189, 248, 0.55)'
                        : '1px solid rgba(148, 197, 255, 0.14)',
                    }}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {part === 'outfit' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <div style={{ fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
              OUTFIT STYLE
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {AVATAR_OUTFITS.map((o) => {
                const active = value.outfit === o.id && value.mode === 'voxel';
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => patch({ outfit: o.id })}
                    style={{
                      padding: '4px 9px',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: active ? '#e0f2fe' : '#94a3b8',
                      background: active ? 'rgba(14, 165, 233, 0.26)' : 'rgba(15, 23, 42, 0.65)',
                      border: active
                        ? '1px solid rgba(56, 189, 248, 0.55)'
                        : '1px solid rgba(148, 197, 255, 0.14)',
                    }}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
              OUTFIT COLOR
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {AVATAR_OUTFIT_COLORS.map((c) => {
                const active = value.outfitColor === c.color && value.mode === 'voxel';
                return (
                  <button
                    key={c.color}
                    type="button"
                    title={c.label}
                    onClick={() => patch({ outfitColor: c.color })}
                    style={{
                      width: '26px',
                      height: '26px',
                      background: c.color,
                      border: active ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.22)',
                      boxShadow: active ? '0 0 0 2px #38bdf8' : 'none',
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      {part === 'vibe' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <div style={{ fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
              EXPLORER ACCESSORY
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {AVATAR_ACCESSORIES.map((a) => {
                const active = value.accessory === a.id && value.mode === 'voxel';
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => patch({ accessory: a.id })}
                    style={{
                      padding: '4px 9px',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: active ? '#e0f2fe' : '#94a3b8',
                      background: active ? 'rgba(14, 165, 233, 0.26)' : 'rgba(15, 23, 42, 0.65)',
                      border: active
                        ? '1px solid rgba(56, 189, 248, 0.55)'
                        : '1px solid rgba(148, 197, 255, 0.14)',
                    }}
                  >
                    {a.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
              BACKDROP THEME
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {AVATAR_BGS.map((b) => {
                const active = value.bg === b.id && value.mode === 'voxel';
                return (
                  <button
                    key={b.id}
                    type="button"
                    title={b.label}
                    onClick={() => patch({ bg: b.id })}
                    style={{
                      padding: '4px 8px',
                      fontSize: '10.5px',
                      fontWeight: 700,
                      color: '#f8fafc',
                      background: `linear-gradient(135deg, ${b.from}, ${b.to})`,
                      border: active ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.22)',
                      boxShadow: active ? '0 0 0 2px #38bdf8' : 'none',
                    }}
                  >
                    {b.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
