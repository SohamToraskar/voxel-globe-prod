import React, { useMemo, useState, useEffect } from 'react';
import {
  MapPin,
  ArrowDownUp,
  Users,
  Ruler,
  Landmark,
  CheckCircle2,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  X,
  Building2,
  Clock,
  Map as MapIcon,
  Search,
  MessageSquare,
} from 'lucide-react';
import { CountryMeta, MonumentData } from '../types/globe';
import { getCountryLocalTime } from '../data/countryTimezones';
import { getGeoCommunityById } from '../data/communitySlugs';
import { MonumentThumbnail } from './MonumentThumbnail';
import { useIsMobileViewport } from '../hooks/useMediaQuery';

type SortMode = 'default' | 'uncollected' | 'unesco' | 'oldest' | 'az';

const SORT_OPTIONS: { id: SortMode; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'uncollected', label: 'Uncollected' },
  { id: 'unesco', label: 'UNESCO' },
  { id: 'oldest', label: 'Oldest' },
  { id: 'az', label: 'A–Z' },
];

/** Best-effort numeric year from free-text `yearBuilt` (BCE → negative, unknown → Infinity). */
function parseYear(raw: string): number {
  const s = raw.replace(/,/g, '');
  const mil = s.match(/(\d+(?:\.\d+)?)\s*million\s*years/i);
  if (mil) return -parseFloat(mil[1]) * 1e6;
  const ago = s.match(/(\d+)\s*years?\s*ago/i);
  if (ago) return new Date().getFullYear() - parseInt(ago[1], 10);
  const cen = s.match(/(\d+)(?:st|nd|rd|th)[\s-]*century(\s*(BCE|BC))?/i);
  if (cen) {
    const y = parseInt(cen[1], 10) * 100 - 50;
    return cen[3] ? -y : y;
  }
  const m = s.match(/(\d{1,5})\s*(BCE|BC|CE|AD)?/i);
  if (!m) return Infinity;
  const n = parseInt(m[1], 10);
  return m[2] && /^B/i.test(m[2]) ? -n : n;
}

const StatCell: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  mono?: boolean;
  accent?: boolean;
}> = ({ icon, label, value, mono, accent }) => (
  <div className="stat-cell">
    <div className="stat-cell-label">
      {icon}
      <span>{label}</span>
    </div>
    <div
      className="stat-cell-value"
      title={value}
      style={{
        fontFamily: mono ? 'var(--font-mono)' : undefined,
        color: accent ? '#7dd3fc' : '#f1f5f9',
      }}
    >
      {value}
    </div>
  </div>
);

interface LeftCountrySidebarProps {
  country: CountryMeta | null;
  monuments: MonumentData[];
  selectedMonumentId: string | null;
  unlockedIds: Set<string>;
  onSelectMonument: (monumentId: string) => void;
  onOpenCommunity?: (countryId: string) => void;
  onClose: () => void;
  hideOnMobile?: boolean;
}

export const LeftCountrySidebar: React.FC<LeftCountrySidebarProps> = ({
  country,
  monuments,
  selectedMonumentId,
  unlockedIds,
  onSelectMonument,
  onOpenCommunity,
  onClose,
  hideOnMobile = false,
}) => {
  const isMobile = useIsMobileViewport();
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');
  const [catFilter, setCatFilter] = useState<string>('All');
  const [sortMode, setSortMode] = useState<SortMode>('default');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    setFilterQuery('');
    setCatFilter('All');
    setSortMode('default');
    setMobileExpanded(false);
  }, [country?.id]);

  // Keep selected country's local clock live while sidebar is open
  useEffect(() => {
    if (!country) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 10000);
    return () => clearInterval(id);
  }, [country?.id]);

  const localTime = useMemo(
    () => (country ? getCountryLocalTime(country.iso2, country.focusLon, new Date(nowMs)) : null),
    [country, nowMs]
  );

  const filterPlaceholder = useMemo(() => {
    if (!country) return 'Filter by region or landmark...';

    // Convert plural division label (e.g. "States", "Counties", "Parishes", "Emirates") to clean singular
    const rawLabel = (country.stateLabel || 'Regions').trim().toLowerCase();
    let unitLabel = rawLabel;
    if (unitLabel.endsWith('ies')) {
      unitLabel = `${unitLabel.slice(0, -3)}y`;
    } else if (unitLabel.endsWith('shes') || unitLabel.endsWith('ches')) {
      unitLabel = unitLabel.slice(0, -2);
    } else if (unitLabel.endsWith('s') && !unitLabel.endsWith('ss')) {
      unitLabel = unitLabel.slice(0, -1);
    }
    if (!unitLabel || unitLabel.length > 12 || unitLabel.includes('/') || unitLabel.includes('&')) {
      unitLabel = 'region';
    }

    // Pick a crisp, short example region/city belonging to this country (strip parentheticals/slashes)
    const cleanExample = (s?: string) =>
      (s || '')
        .replace(/\s*\([^)]*\)/g, '')
        .split(/[\/,&]/)[0]
        .trim();

    const candidates = [
      ...country.states.map((st) => cleanExample(st.name)),
      ...monuments.map((m) => cleanExample(m.region)),
      ...monuments.map((m) => cleanExample(m.city)),
      cleanExample(country.capital),
    ].filter((c) => c.length >= 2 && c.length <= 16);

    const example = candidates[0] || cleanExample(country.capital);
    return example
      ? `Filter by ${unitLabel} (e.g. ${example}) or landmark...`
      : `Filter by ${unitLabel} or landmark...`;
  }, [country, monuments]);

  // Categories that actually exist in this country (most common first)
  const categoryOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const m of monuments) counts.set(m.category, (counts.get(m.category) ?? 0) + 1);
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [monuments]);

  const collectedCount = useMemo(
    () => monuments.reduce((n, m) => n + (unlockedIds.has(m.id) ? 1 : 0), 0),
    [monuments, unlockedIds]
  );
  const collectedPct = monuments.length ? Math.round((collectedCount / monuments.length) * 100) : 0;

  const filteredMonuments = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    const list = monuments.filter((m) => {
      if (catFilter !== 'All' && m.category !== catFilter) return false;
      if (
        q &&
        !m.name.toLowerCase().includes(q) &&
        !m.region.toLowerCase().includes(q) &&
        !m.city.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    // Array.prototype.sort is stable, so ties keep the curated default order
    switch (sortMode) {
      case 'uncollected':
        return [...list].sort((a, b) => Number(unlockedIds.has(a.id)) - Number(unlockedIds.has(b.id)));
      case 'unesco':
        return [...list].sort((a, b) => Number(b.unesco) - Number(a.unesco));
      case 'oldest':
        return [...list].sort((a, b) => parseYear(a.yearBuilt) - parseYear(b.yearBuilt));
      case 'az':
        return [...list].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return list;
    }
  }, [monuments, filterQuery, catFilter, sortMode, unlockedIds]);

  const asideMobileStyle: React.CSSProperties | undefined = isMobile
    ? {
        position: 'fixed',
        top: 'auto',
        left: '10px',
        right: '10px',
        bottom: mobileExpanded ? '10px' : '60px',
        width: 'auto',
        maxHeight: mobileExpanded ? '70dvh' : '116px',
        zIndex: mobileExpanded ? 29 : 24,
        display: hideOnMobile ? 'none' : 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transform: country ? 'translateY(0)' : 'translateY(130%)',
        opacity: country ? 1 : 0,
        pointerEvents: country && !hideOnMobile ? 'auto' : 'none',
        transition:
          'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease, max-height 0.26s cubic-bezier(0.22, 1, 0.36, 1), bottom 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
      }
    : undefined;

  return (
    <aside
      className={`left-sidebar glass-panel ${country ? '' : 'closed'}`}
      style={asideMobileStyle}
      data-mobile-sheet={isMobile ? (mobileExpanded ? 'expanded' : 'peek') : 'desktop'}
    >
      {country && (
        <>
          <div className="voxel-biome-strip" />

          {/* Mobile Collapsed / Peek Bottom Sheet */}
          {isMobile && !mobileExpanded ? (
            <div
              style={{
                background:
                  'linear-gradient(180deg, rgba(14, 165, 233, 0.16) 0%, rgba(11, 18, 36, 0.96) 100%)',
              }}
            >
              {/* Grab handle bar (tap to expand) */}
              <button
                type="button"
                onClick={() => setMobileExpanded(true)}
                aria-label="Expand country landmarks"
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '5px 0 3px',
                }}
              >
                <span
                  style={{
                    width: '38px',
                    height: '4px',
                    background: 'rgba(125, 211, 252, 0.5)',
                    display: 'block',
                  }}
                />
              </button>

              {/* Compact Header Row */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '2px 10px 6px',
                  minWidth: 0,
                }}
              >
                <div
                  onClick={() => setMobileExpanded(true)}
                  style={{
                    width: '36px',
                    height: '36px',
                    background: 'rgba(15, 23, 42, 0.78)',
                    border: '1px solid rgba(148, 197, 255, 0.24)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '21px',
                    flexShrink: 0,
                    cursor: 'pointer',
                  }}
                >
                  {country.flag}
                </div>

                <div
                  onClick={() => setMobileExpanded(true)}
                  style={{ flex: 1, minWidth: 0, cursor: 'pointer' }}
                >
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '15px',
                      fontWeight: 700,
                      color: '#f8fafc',
                      lineHeight: 1.15,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {country.name}
                  </h2>
                  <div
                    style={{
                      fontSize: '10.5px',
                      color: '#7dd3fc',
                      marginTop: '1px',
                      fontWeight: 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{country.region}</span>
                    {localTime && (
                      <>
                        <span style={{ color: '#475569', flexShrink: 0 }}>·</span>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '3px',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10px',
                            color: localTime.isDaytime ? '#fde68a' : '#c4b5fd',
                            flexShrink: 0,
                          }}
                        >
                          <Clock size={9.5} />
                          {localTime.timeText}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileExpanded(true)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '6px 9px',
                    background: 'linear-gradient(180deg, rgba(14, 165, 233, 0.36) 0%, rgba(3, 105, 161, 0.5) 100%)',
                    border: '2px solid #38bdf8',
                    color: '#e0f2fe',
                    fontFamily: 'var(--font-display)',
                    fontSize: '11px',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    boxShadow:
                      'inset 1px 1px 0 rgba(224, 242, 254, 0.32), inset -1px -1px 0 rgba(7, 41, 74, 0.85), 2px 2px 0 #02050f',
                  }}
                >
                  <span>Landmarks ({monuments.length})</span>
                  <ChevronUp size={13} />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  title="Back to World View"
                  aria-label="Close country panel"
                  style={{
                    width: '30px',
                    height: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#cbd5e1',
                    background: 'rgba(15, 23, 42, 0.72)',
                    border: '1px solid rgba(148, 197, 255, 0.18)',
                    flexShrink: 0,
                  }}
                >
                  <X size={14} />
                </button>
              </div>

              {/* Quick Stats Pill Row */}
              <div
                style={{
                  padding: '0 10px 8px',
                  display: 'flex',
                  alignItems: 'center',
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '3px 8px',
                    background: 'rgba(15, 23, 42, 0.68)',
                    border: '1px solid rgba(148, 197, 255, 0.14)',
                    fontSize: '10.5px',
                    color: '#cbd5e1',
                    maxWidth: '100%',
                    overflow: 'hidden',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      minWidth: 0,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <Building2 size={10} color="#7dd3fc" style={{ flexShrink: 0 }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {country.capital}
                    </span>
                  </span>
                  <span style={{ color: '#475569', flexShrink: 0 }}>·</span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      color: '#7dd3fc',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                    }}
                  >
                    <MapIcon size={10} />
                    {country.stateCount} {country.stateLabel}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Mobile Expanded Sheet Handle & Collapse Bar */}
              {isMobile && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    padding: '6px 10px',
                    background: 'rgba(8, 14, 30, 0.92)',
                    borderBottom: '1px solid rgba(56, 189, 248, 0.2)',
                    flexShrink: 0,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(false)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 9px',
                      background: 'rgba(14, 165, 233, 0.2)',
                      border: '1px solid rgba(56, 189, 248, 0.45)',
                      color: '#7dd3fc',
                      fontFamily: 'var(--font-display)',
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.02em',
                    }}
                  >
                    <span>Collapse</span>
                    <ChevronDown size={13} />
                  </button>

                  <span
                    onClick={() => setMobileExpanded(false)}
                    style={{
                      width: '34px',
                      height: '4px',
                      background: 'rgba(125, 211, 252, 0.45)',
                      cursor: 'pointer',
                    }}
                  />

                  <button
                    type="button"
                    onClick={onClose}
                    title="Back to World View"
                    aria-label="Close country panel"
                    style={{
                      width: '28px',
                      height: '28px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#cbd5e1',
                      background: 'rgba(15, 23, 42, 0.72)',
                      border: '1px solid rgba(148, 197, 255, 0.16)',
                    }}
                  >
                    <X size={14} />
                  </button>
                </div>
              )}

              {/* Country Header */}
              <div
                style={{
                  padding: isMobile ? '10px 12px 10px' : '15px 16px 14px',
                  borderBottom: '2px solid rgba(56, 189, 248, 0.2)',
                  background:
                    'linear-gradient(180deg, rgba(14, 165, 233, 0.16) 0%, rgba(15, 23, 42, 0) 100%)',
                  flexShrink: 0,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '10px' : '12px', minWidth: 0 }}>
                    <div
                      style={{
                        width: isMobile ? '38px' : '46px',
                        height: isMobile ? '38px' : '46px',
                        borderRadius: '13px',
                        background: 'rgba(15, 23, 42, 0.72)',
                        border: '1px solid rgba(148, 197, 255, 0.22)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: isMobile ? '22px' : '27px',
                        flexShrink: 0,
                      }}
                    >
                      {country.flag}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <h2
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: isMobile ? '16px' : '18px',
                          fontWeight: 700,
                          color: '#f8fafc',
                          lineHeight: 1.15,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {country.name}
                      </h2>
                      <div
                        style={{
                          fontSize: '11.5px',
                          color: '#7dd3fc',
                          marginTop: '2px',
                          fontWeight: 500,
                        }}
                      >
                        {country.region}
                      </div>
                      {localTime && (
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            marginTop: '5px',
                            padding: '2px 7px',
                            background: 'rgba(15, 23, 42, 0.72)',
                            border: localTime.isDaytime
                              ? '1px solid rgba(251, 191, 36, 0.28)'
                              : '1px solid rgba(167, 139, 250, 0.28)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10.5px',
                            lineHeight: 1.25,
                            whiteSpace: 'nowrap',
                          }}
                          title={`Current local time in ${country.name} (${localTime.tzShort})`}
                        >
                          <Clock
                            size={10.5}
                            color={localTime.isDaytime ? '#fbbf24' : '#a78bfa'}
                            style={{ flexShrink: 0 }}
                          />
                          <span style={{ fontWeight: 600, color: '#f8fafc' }}>
                            {localTime.timeText}
                          </span>
                          <span style={{ color: '#475569' }}>·</span>
                          <span style={{ color: '#94a3b8', fontSize: '9.5px' }}>
                            {localTime.dayLabel} {localTime.tzShort}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  {!isMobile && (
                    <button
                      onClick={onClose}
                      title="Back to World View"
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#94a3b8',
                        background: 'rgba(15, 23, 42, 0.6)',
                        border: '1px solid rgba(148, 197, 255, 0.12)',
                      }}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                {/* Key Country Stats (2x2) */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '6px',
                    marginTop: isMobile ? '10px' : '12px',
                  }}
                >
                  <StatCell icon={<Building2 size={10} />} label="Capital" value={country.capital} />
                  <StatCell
                    icon={<MapIcon size={10} />}
                    label={country.stateLabel}
                    value={String(country.stateCount)}
                    mono
                    accent
                  />
                  <StatCell icon={<Users size={10} />} label="Population" value={country.population} mono />
                  <StatCell icon={<Ruler size={10} />} label="Area" value={country.areaKm2} mono />
                </div>

                {/* Country exploration progress */}
                {monuments.length > 0 && (
                  <div style={{ marginTop: '10px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        gap: '8px',
                        fontSize: '10.5px',
                        marginBottom: '4px',
                      }}
                    >
                      <span
                        style={{
                          color: '#64748b',
                          textTransform: 'uppercase',
                          letterSpacing: '0.07em',
                          fontWeight: 600,
                        }}
                      >
                        Exploration
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', color: collectedCount === monuments.length ? '#34d399' : '#fde68a' }}>
                        {collectedCount} / {monuments.length} Collected • {collectedPct}%
                      </span>
                    </div>
                    <div
                      className="progress-voxel"
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={monuments.length}
                      aria-valuenow={collectedCount}
                      aria-label="Landmarks collected in this country"
                    >
                      <div className="progress-voxel-fill" style={{ width: `${collectedPct}%` }} />
                    </div>
                  </div>
                )}

                {onOpenCommunity && (
                  <button
                    type="button"
                    onClick={() => onOpenCommunity(country.id)}
                    style={{
                      marginTop: '10px',
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      padding: '7px 10px',
                      borderRadius: '8px',
                      background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.16), rgba(99, 102, 241, 0.14))',
                      border: '1px solid rgba(56, 189, 248, 0.34)',
                      color: '#e0f2fe',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                    title={`Open ${getGeoCommunityById(country.id).displayTag} community discussions`}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', minWidth: 0 }}>
                      <MessageSquare size={13} color="#38bdf8" style={{ flexShrink: 0 }} />
                      <span
                        style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Join <strong style={{ color: '#7dd3fc' }}>{getGeoCommunityById(country.id).displayTag}</strong> Forum
                      </span>
                    </span>
                    <ChevronRight size={13} color="#7dd3fc" style={{ flexShrink: 0 }} />
                  </button>
                )}
              </div>


              {/* Scrollable Body */}
              <div
                className="thin-scroll"
                style={{
                  flex: 1,
                  minHeight: 0,
                  overflowY: 'auto',
                  padding: isMobile ? '12px' : '14px 16px',
                  touchAction: 'pan-y',
                  overscrollBehavior: 'contain',
                }}
              >
            {/* Local Monuments List */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '9px',
              }}
            >
              <span
                style={{
                  fontSize: '10.5px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#64748b',
                }}
              >
                Voxel Landmarks ({filteredMonuments.length}
                {filteredMonuments.length !== monuments.length ? `/${monuments.length}` : ''})
              </span>
            </div>

            {/* Landmark search, dynamic category chips & sort */}
            {monuments.length > 3 && (
              <div style={{ marginBottom: '10px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
                <div className="search-input-box" style={{ height: '32px', padding: '0 9px' }}>
                  <Search size={12} color="#7dd3fc" style={{ flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterQuery}
                    onChange={(e) => setFilterQuery(e.target.value)}
                    placeholder={filterPlaceholder}
                    style={{ fontSize: '11.5px' }}
                    aria-label="Filter landmarks"
                  />
                  {filterQuery && (
                    <button
                      onClick={() => setFilterQuery('')}
                      aria-label="Clear filter"
                      style={{ color: '#94a3b8', display: 'flex' }}
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>

                {categoryOptions.length > 2 && (
                  <div className="filter-chip-row" role="group" aria-label="Filter by category">
                    <button
                      type="button"
                      className={`filter-chip ${catFilter === 'All' ? 'active' : ''}`}
                      onClick={() => setCatFilter('All')}
                    >
                      All <span className="filter-chip-count">{monuments.length}</span>
                    </button>
                    {categoryOptions.map(([cat, count]) => (
                      <button
                        key={cat}
                        type="button"
                        className={`filter-chip ${catFilter === cat ? 'active' : ''}`}
                        onClick={() => setCatFilter(cat)}
                      >
                        {cat} <span className="filter-chip-count">{count}</span>
                      </button>
                    ))}
                  </div>
                )}

                <div className="filter-chip-row" role="group" aria-label="Sort landmarks">
                  <span className="filter-row-label">
                    <ArrowDownUp size={10} /> Sort
                  </span>
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`filter-chip sort ${sortMode === opt.id ? 'active' : ''}`}
                      onClick={() => setSortMode(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {monuments.length === 0 ? (
              <div
                style={{
                  padding: '18px 14px',
                  borderRadius: '13px',
                  background: 'rgba(15, 23, 42, 0.5)',
                  border: '1px dashed rgba(148, 197, 255, 0.18)',
                  textAlign: 'center',
                  fontSize: '12px',
                  color: '#94a3b8',
                  lineHeight: 1.5,
                }}
              >
                <Landmark size={20} color="#64748b" style={{ marginBottom: '6px' }} />
                <div>No 3D monuments cataloged here yet.</div>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
                  Use the neighboring countries dock below to hop to nearby landmarks!
                </div>
              </div>
            ) : filteredMonuments.length === 0 ? (
              <div
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  background: 'rgba(15, 23, 42, 0.45)',
                  fontSize: '12px',
                  color: '#94a3b8',
                  textAlign: 'center',
                }}
              >
                No landmarks match “{filterQuery}”.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {filteredMonuments.map((m) => {
                  const isSelected = m.id === selectedMonumentId;
                  const isUnlocked = unlockedIds.has(m.id);

                  return (
                    <button
                      key={m.id}
                      onClick={() => {
                        if (isMobile) setMobileExpanded(false);
                        onSelectMonument(m.id);
                      }}
                      className="glass-card"
                      style={{
                        width: '100%',
                        padding: '8px 10px',
                        borderRadius: '13px',
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        borderColor: isSelected ? '#38bdf8' : undefined,
                        background: isSelected ? 'rgba(14, 165, 233, 0.18)' : undefined,
                        boxShadow: isSelected ? '0 0 18px rgba(56, 189, 248, 0.18)' : undefined,
                      }}
                    >
                      <MonumentThumbnail
                        modelType={m.modelType}
                        category={m.category}
                        name={m.name}
                        isSelected={isSelected}
                        size={isMobile ? 46 : 50}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span
                            style={{
                              fontSize: '12.5px',
                              fontWeight: 600,
                              color: '#f8fafc',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {m.name}
                          </span>
                          {isUnlocked && <CheckCircle2 size={13} color="#34d399" style={{ flexShrink: 0 }} />}
                        </div>
                        <div
                          style={{
                            fontSize: '11px',
                            color: '#94a3b8',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            marginTop: '4px',
                            flexWrap: 'wrap',
                          }}
                        >
                          <span
                            style={{
                              padding: '1px 6px',
                              borderRadius: '5px',
                              fontSize: '10px',
                              fontWeight: 600,
                              background:
                                m.category === 'Nature & Beach'
                                  ? 'rgba(20, 184, 166, 0.18)'
                                  : 'rgba(167, 139, 250, 0.16)',
                              color: m.category === 'Nature & Beach' ? '#5eead4' : '#c4b5fd',
                              maxWidth: '100%',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {m.region}
                          </span>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '3px',
                              minWidth: 0,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            <MapPin size={10} color="#7dd3fc" style={{ flexShrink: 0 }} />
                            <span
                              style={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {m.city}
                            </span>
                          </span>
                        </div>
                      </div>
                      <ChevronRight size={15} color={isSelected ? '#7dd3fc' : '#64748b'} style={{ flexShrink: 0 }} />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
            </>
          )}
        </>
      )}
    </aside>
  );
};
