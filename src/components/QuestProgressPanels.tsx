import React from 'react';
import { Lock, CheckCircle2, Sparkles, Award, Trophy, Users } from 'lucide-react';
import {
  CONTINENT_BY_ID,
  ContinentId,
  ContinentProgress,
  RankProgress,
  XpBreakdown,
  getRankLadder,
} from '../data/progression';
import { XP_SOURCES } from '../data/xpSources';

export type QuestStatusFilter = 'all' | 'in-progress' | 'not-started' | 'completed';
export type QuestRegionFilter = 'all' | ContinentId;

const fmt = (n: number) => Math.round(n).toLocaleString();

/* ------------------------------------------------------------------ */
/* Compact rank bar for the modal header                                */
/* ------------------------------------------------------------------ */
export const RankBar: React.FC<{ progress: RankProgress; totalXp: number; compact?: boolean }> = ({
  progress,
  totalXp,
  compact,
}) => {
  const { tier, next, xpIntoTier, xpSpan, pct } = progress;
  return (
    <div className="rank-bar">
      <span className="rank-chip" style={{ color: tier.color, borderColor: tier.color }}>
        <span aria-hidden="true">{tier.icon}</span>
        {tier.name}
      </span>
      <div
        className="progress-voxel rank-bar-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label={next ? `Progress to ${next.name}` : 'Max rank reached'}
      >
        <div className="progress-voxel-fill rank-bar-fill" style={{ width: `${pct}%`, ['--rank-color' as string]: tier.color }} />
      </div>
      <span className="rank-bar-label">
        {next
          ? compact
            ? `${fmt(xpIntoTier)}/${fmt(xpSpan)} XP`
            : `${fmt(xpIntoTier)} / ${fmt(xpSpan)} XP to ${next.name}`
          : `MAX RANK • ${fmt(totalXp)} XP`}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Quest filters                                                        */
/* ------------------------------------------------------------------ */
interface QuestFilterBarProps {
  status: QuestStatusFilter;
  onStatus: (s: QuestStatusFilter) => void;
  region: QuestRegionFilter;
  onRegion: (r: QuestRegionFilter) => void;
  statusCounts: Record<QuestStatusFilter, number>;
  regionCounts: Record<QuestRegionFilter, number>;
}

const STATUS_OPTIONS: { id: QuestStatusFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'not-started', label: 'Not Started' },
  { id: 'completed', label: 'Completed' },
];

export const QuestFilterBar: React.FC<QuestFilterBarProps> = ({
  status,
  onStatus,
  region,
  onRegion,
  statusCounts,
  regionCounts,
}) => (
  <div className="quest-filters">
    <div className="filter-chip-row" role="group" aria-label="Filter quests by status">
      <span className="filter-row-label">Status</span>
      {STATUS_OPTIONS.map((o) => (
        <button
          key={o.id}
          type="button"
          className={`filter-chip ${status === o.id ? 'active' : ''}`}
          onClick={() => onStatus(o.id)}
        >
          {o.label} <span className="filter-chip-count">{statusCounts[o.id]}</span>
        </button>
      ))}
    </div>
    <div className="filter-chip-row" role="group" aria-label="Filter quests by region">
      <span className="filter-row-label">Region</span>
      <button
        type="button"
        className={`filter-chip sort ${region === 'all' ? 'active' : ''}`}
        onClick={() => onRegion('all')}
      >
        All <span className="filter-chip-count">{regionCounts.all}</span>
      </button>
      {(Object.keys(CONTINENT_BY_ID) as ContinentId[]).map((id) => {
        const c = CONTINENT_BY_ID[id];
        return (
          <button
            key={id}
            type="button"
            disabled={regionCounts[id] === 0}
            className={`filter-chip sort ${region === id ? 'active' : ''}`}
            onClick={() => onRegion(id)}
          >
            <span aria-hidden="true">{c.emoji}</span> {c.label}{' '}
            <span className="filter-chip-count">{regionCounts[id]}</span>
          </button>
        );
      })}
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Continental mastery ring                                             */
/* ------------------------------------------------------------------ */
export const ContinentRing: React.FC<{ data: ContinentProgress }> = ({ data }) => {
  const size = 78;
  const stroke = 8;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const done = data.total > 0 && data.collected >= data.total;
  return (
    <div className="continent-ring" title={`${data.label}: ${data.collected} of ${data.total} landmarks collected`}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#0b1326" strokeWidth={stroke} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={data.color}
            strokeWidth={stroke}
            strokeDasharray={`${(circ * data.pct) / 100} ${circ}`}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            style={{ filter: `drop-shadow(0 0 4px ${data.color}88)`, transition: 'stroke-dasharray 0.4s ease' }}
          />
        </svg>
        <div className="continent-ring-center">
          <span style={{ fontSize: '17px', lineHeight: 1 }}>{done ? '🏆' : data.emoji}</span>
          <span className="continent-ring-pct">{data.pct}%</span>
        </div>
      </div>
      <div className="continent-ring-name">{data.label}</div>
      <div className="continent-ring-count">
        {fmt(data.collected)}/{fmt(data.total)}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Progression tab                                                      */
/* ------------------------------------------------------------------ */
interface ProgressionPanelProps {
  xp: XpBreakdown;
  rank: RankProgress;
  continents: ContinentProgress[];
  badgesCollected: number;
  totalBadges: number;
  questsCompleted: number;
  totalQuests: number;
}

export const ProgressionPanel: React.FC<ProgressionPanelProps> = ({
  xp,
  rank,
  continents,
  badgesCollected,
  totalBadges,
  questsCompleted,
  totalQuests,
}) => {
  const ladder = getRankLadder();
  return (
    <div className="progress-panel">
      {/* XP breakdown */}
      <section>
        <div className="progress-section-title">
          <Sparkles size={13} color="#fbbf24" /> Experience Points
          <span className="progress-total">{fmt(xp.total)} XP</span>
        </div>
        <div className="xp-grid">
          <div className="stat-cell">
            <div className="stat-cell-label">
              <Award size={10} /> Badges ({badgesCollected}/{totalBadges})
            </div>
            <div className="stat-cell-value" style={{ fontFamily: 'var(--font-mono)', color: '#fde68a' }}>
              {fmt(xp.badges)}
            </div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">
              <Trophy size={10} /> Quests ({questsCompleted}/{totalQuests})
            </div>
            <div className="stat-cell-value" style={{ fontFamily: 'var(--font-mono)', color: '#7dd3fc' }}>
              {fmt(xp.quests)}
            </div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">
              <Users size={10} /> Community & Games
            </div>
            <div className="stat-cell-value" style={{ fontFamily: 'var(--font-mono)', color: '#c4b5fd' }}>
              {fmt(xp.community)}
            </div>
          </div>
        </div>
      </section>

      {/* Continental mastery */}
      <section>
        <div className="progress-section-title">Continental Mastery</div>
        <div className="continent-grid">
          {continents.map((c) => (
            <ContinentRing key={c.id} data={c} />
          ))}
        </div>
      </section>

      {/* Rank ladder */}
      <section>
        <div className="progress-section-title">Rank Ladder</div>
        <div className="rank-ladder">
          {ladder.map((t) => {
            const reached = t.index <= rank.tier.index;
            const current = t.index === rank.tier.index;
            return (
              <div key={t.name} className={`rank-row ${current ? 'current' : ''} ${reached ? 'reached' : ''}`}>
                <span className="rank-row-icon" style={{ borderColor: reached ? t.color : undefined }}>
                  {reached ? t.icon : <Lock size={12} />}
                </span>
                <span className="rank-row-name" style={{ color: reached ? t.color : undefined }}>
                  {t.index + 1}. {t.name}
                </span>
                <span className="rank-row-xp">{fmt(t.minXp)} XP</span>
                {current ? (
                  <span className="rank-row-badge">YOU</span>
                ) : reached ? (
                  <CheckCircle2 size={13} color="#34d399" />
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* Ways to earn */}
      <section>
        <div className="progress-section-title">Ways to Earn XP</div>
        <div className="earn-list">
          <div className="earn-row">
            <span>Collect a landmark badge</span>
            <span className="earn-xp">+150</span>
          </div>
          <div className="earn-row">
            <span>Complete a quest</span>
            <span className="earn-xp">+ quest bonus</span>
          </div>
          {XP_SOURCES.map((s) => (
            <div key={s.id} className="earn-row" title={s.description}>
              <span>
                {s.label}
                {s.comingSoon && <span className="earn-soon">soon</span>}
              </span>
              <span className="earn-xp">
                +{s.xp}
                {s.dailyCap ? <span className="earn-cap"> · {s.dailyCap}/day</span> : null}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
