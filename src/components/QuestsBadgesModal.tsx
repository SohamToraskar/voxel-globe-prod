import React, { useMemo, useRef, useState } from 'react';
import { X, Trophy, Award, CheckCircle2, Lock, ArrowRight, Search, Compass, Crown } from 'lucide-react';
import { QUESTS } from '../data/questsAndCommunity';
import { MONUMENTS, MONUMENTS_BY_ID } from '../data/monuments';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useInfiniteReveal } from '../hooks/useInfiniteReveal';
import {
  ContinentId,
  computeXp,
  getContinentProgress,
  getQuestStates,
  getRankProgress,
} from '../data/progression';
import { useExtraXp } from '../engine/xpLedger';
import {
  ProgressionPanel,
  QuestFilterBar,
  QuestRegionFilter,
  QuestStatusFilter,
  RankBar,
} from './QuestProgressPanels';

interface QuestsBadgesModalProps {
  unlockedIds: Set<string>;
  onFlyToMonument: (monumentId: string) => void;
  onClose: () => void;
}

const BADGE_PAGE_SIZE = 84;

export const QuestsBadgesModal: React.FC<QuestsBadgesModalProps> = ({
  unlockedIds,
  onFlyToMonument,
  onClose,
}) => {
  const isSm = useMediaQuery('(max-width: 639px)');
  const isMd = useMediaQuery('(min-width: 768px)');
  const isLg = useMediaQuery('(min-width: 1024px)');

  const [activeTab, setActiveTab] = useState<'quests' | 'badges' | 'progress'>('quests');
  const [questStatus, setQuestStatus] = useState<QuestStatusFilter>('all');
  const [questRegion, setQuestRegion] = useState<QuestRegionFilter>('all');
  const [badgeSearch, setBadgeSearch] = useState('');
  const [badgeFilter, setBadgeFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const contentScrollRef = useRef<HTMLDivElement>(null);

  const extraXp = useExtraXp();
  const xp = useMemo(() => computeXp(unlockedIds, extraXp.total), [unlockedIds, extraXp.total]);
  const rank = useMemo(() => getRankProgress(xp.total), [xp.total]);
  const questStates = useMemo(() => getQuestStates(unlockedIds), [unlockedIds]);
  const continents = useMemo(() => getContinentProgress(unlockedIds), [unlockedIds]);
  const completedQuestsCount = xp.completedQuests;

  const filteredQuests = useMemo(
    () =>
      questStates.filter(
        (qs) =>
          (questStatus === 'all' || qs.status === questStatus) &&
          (questRegion === 'all' || qs.continents.includes(questRegion))
      ),
    [questStates, questStatus, questRegion]
  );

  // Each filter's counts respect the other filter so chips never promise empty results
  const statusCounts = useMemo(() => {
    const c: Record<QuestStatusFilter, number> = { all: 0, 'in-progress': 0, 'not-started': 0, completed: 0 };
    for (const qs of questStates) {
      if (questRegion !== 'all' && !qs.continents.includes(questRegion)) continue;
      c.all++;
      c[qs.status]++;
    }
    return c;
  }, [questStates, questRegion]);

  const regionCounts = useMemo(() => {
    const c = { all: 0, europe: 0, asia: 0, africa: 0, americas: 0, oceania: 0, polar: 0 } as Record<QuestRegionFilter, number>;
    for (const qs of questStates) {
      if (questStatus !== 'all' && qs.status !== questStatus) continue;
      c.all++;
      for (const id of qs.continents) c[id as ContinentId]++;
    }
    return c;
  }, [questStates, questStatus]);

  const filteredBadges = useMemo(() => {
    const q = badgeSearch.trim().toLowerCase();
    const list = MONUMENTS.filter((m) => {
      const unlocked = unlockedIds.has(m.id);
      if (badgeFilter === 'unlocked' && !unlocked) return false;
      if (badgeFilter === 'locked' && unlocked) return false;
      if (
        q &&
        !m.badgeName.toLowerCase().includes(q) &&
        !m.name.toLowerCase().includes(q) &&
        !m.countryName.toLowerCase().includes(q) &&
        !m.city.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    // Show unlocked trophies first when browsing All so collected badges shine immediately
    if (badgeFilter === 'all') {
      list.sort((a, b) => Number(unlockedIds.has(b.id)) - Number(unlockedIds.has(a.id)));
    }
    return list;
  }, [badgeSearch, badgeFilter, unlockedIds]);

  const { visibleCount: visibleBadgeCount, sentinelRef: badgeSentinelRef, hasMore: hasMoreBadges } =
    useInfiniteReveal(
      filteredBadges.length,
      BADGE_PAGE_SIZE,
      `${activeTab}|${badgeSearch}|${badgeFilter}`,
      contentScrollRef
    );

  const visibleBadges = useMemo(
    () => filteredBadges.slice(0, visibleBadgeCount),
    [filteredBadges, visibleBadgeCount]
  );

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
            padding: isSm ? '12px 14px 10px' : '16px 22px 14px',
            borderBottom: '1px solid rgba(148, 197, 255, 0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: isSm ? '10px' : '14px',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: isSm ? '10px' : '12px', minWidth: 0 }}>
              <div
                style={{
                  width: isSm ? '34px' : '40px',
                  height: isSm ? '34px' : '40px',
                  borderRadius: '11px',
                  background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.28), rgba(234, 179, 8, 0.14))',
                  border: '1px solid rgba(251, 191, 36, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fbbf24',
                  flexShrink: 0,
                }}
              >
                <Trophy size={isSm ? 17 : 20} />
              </div>
              <div style={{ minWidth: 0 }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: isSm ? '16px' : '19px', fontWeight: 700 }}>
                  Quests & Collectible Badges
                </h2>
                <div style={{ fontSize: isSm ? '11px' : '12px', color: '#94a3b8', lineHeight: 1.4 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', color: '#7dd3fc' }}>{xp.total.toLocaleString()} XP</span> •{' '}
                  {unlockedIds.size.toLocaleString()}/{MONUMENTS.length.toLocaleString()} Badges •{' '}
                  {completedQuestsCount}/{QUESTS.length} Quests
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              aria-label="Close Quests & Badges"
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

          {/* Rank progress to next tier */}
          <RankBar progress={rank} totalXp={xp.total} compact={isSm} />

          {/* Tabs: Quests / Badges / Progress */}
          <div style={{ display: 'flex', gap: isSm ? '5px' : '8px' }}>
            {(
              [
                {
                  id: 'quests',
                  label: isSm ? 'Quests' : 'Explorer Quests',
                  icon: Compass,
                  count: `${completedQuestsCount}/${QUESTS.length}`,
                  accent: '#38bdf8',
                  text: '#7dd3fc',
                  bg: 'linear-gradient(180deg, rgba(14, 165, 233, 0.34) 0%, rgba(3, 105, 161, 0.48) 100%)',
                },
                {
                  id: 'badges',
                  label: isSm ? 'Badges' : 'Collectible Badges',
                  icon: Award,
                  count: `${unlockedIds.size}/${MONUMENTS.length}`,
                  accent: '#fbbf24',
                  text: '#fde68a',
                  bg: 'linear-gradient(180deg, rgba(245, 158, 11, 0.34) 0%, rgba(180, 83, 9, 0.48) 100%)',
                },
                {
                  id: 'progress',
                  label: isSm ? 'Rank' : 'Rank & Mastery',
                  icon: Crown,
                  count: `${rank.tier.index + 1}/10`,
                  accent: '#a78bfa',
                  text: '#c4b5fd',
                  bg: 'linear-gradient(180deg, rgba(139, 92, 246, 0.34) 0%, rgba(91, 33, 182, 0.48) 100%)',
                },
              ] as const
            ).map((t) => {
              const active = activeTab === t.id;
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: isSm ? '5px' : '8px',
                    padding: isSm ? '8px 4px' : '10px 12px',
                    fontFamily: 'var(--font-display)',
                    fontSize: isSm ? '11.5px' : '13px',
                    fontWeight: 700,
                    letterSpacing: '0.03em',
                    background: active ? t.bg : 'rgba(15, 23, 42, 0.65)',
                    border: active ? `2px solid ${t.accent}` : '2px solid rgba(148, 197, 255, 0.16)',
                    color: active ? '#f8fafc' : '#94a3b8',
                    boxShadow: active
                      ? 'inset 1px 1px 0 rgba(255, 255, 255, 0.25), 2px 2px 0 rgba(2, 5, 15, 0.85)'
                      : 'none',
                  }}
                >
                  {!isSm && <Icon size={15} color={active ? t.text : '#64748b'} />}
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.label}</span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10.5px',
                      padding: '2px 6px',
                      background: 'rgba(2, 6, 23, 0.55)',
                      border: `1px solid ${t.accent}44`,
                      color: active ? t.text : '#64748b',
                    }}
                  >
                    {t.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div
          ref={contentScrollRef}
          className="thin-scroll"
          style={{
            padding: isSm ? '14px' : '18px 22px 22px',
            overflowY: 'auto',
            overflowX: 'hidden',
            flex: 1,
            minHeight: 0,
          }}
        >
          {activeTab === 'quests' ? (
            <>
            <QuestFilterBar
              status={questStatus}
              onStatus={setQuestStatus}
              region={questRegion}
              onRegion={setQuestRegion}
              statusCounts={statusCounts}
              regionCounts={regionCounts}
            />
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMd ? 'repeat(2, minmax(0, 1fr))' : '1fr',
                gap: isSm ? '10px' : '12px',
              }}
            >
              {filteredQuests.map((qs) => {
                const q = qs.quest;
                const completedCount = qs.collected;
                const pct = qs.pct;
                const done = qs.status === 'completed';

                return (
                  <div
                    key={q.id}
                    className="glass-card"
                    style={{
                      padding: '15px',
                      borderRadius: '15px',
                      borderColor: done ? 'rgba(52, 211, 153, 0.45)' : undefined,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                      <div style={{ display: 'flex', gap: '10px', minWidth: 0 }}>
                        <span style={{ fontSize: '24px', lineHeight: 1, flexShrink: 0 }}>{q.icon}</span>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#f8fafc' }}>{q.title}</div>
                          <div style={{ fontSize: '11.5px', color: '#94a3b8', marginTop: '2px', lineHeight: 1.4 }}>
                            {q.description}
                          </div>
                        </div>
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          fontWeight: 600,
                          padding: '3px 8px',
                          borderRadius: '999px',
                          background: 'rgba(15, 23, 42, 0.7)',
                          color: done ? '#34d399' : '#fde68a',
                          whiteSpace: 'nowrap',
                          flexShrink: 0,
                        }}
                      >
                        {done ? '✓ ' : '+'}{q.xp.toLocaleString()} XP
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div style={{ marginTop: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px', fontSize: '11px', marginBottom: '5px' }}>
                        <span style={{ color: '#cbd5e1' }}>
                          Reward: <strong>{q.rewardBadge}</strong>
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', color: '#7dd3fc' }}>
                          {completedCount}/{q.targetMonumentIds.length} ({pct}%)
                        </span>
                      </div>
                      <div
                        style={{
                          height: '6px',
                          borderRadius: '999px',
                          background: 'rgba(30, 41, 59, 0.9)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            height: '100%',
                            borderRadius: '999px',
                            background: done
                              ? '#10b981'
                              : `linear-gradient(90deg, ${q.accentColor}, #38bdf8)`,
                            transition: 'width 0.35s ease',
                          }}
                        />
                      </div>
                    </div>

                    {/* Quick jump target chips */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '11px' }}>
                      {q.targetMonumentIds.map((mId) => {
                        const m = MONUMENTS_BY_ID[mId];
                        if (!m) return null;
                        const isDone = unlockedIds.has(mId);
                        return (
                          <button
                            key={mId}
                            onClick={() => {
                              onFlyToMonument(mId);
                              onClose();
                            }}
                            style={{
                              padding: '4px 8px',
                              borderRadius: '8px',
                              fontSize: '11px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              background: isDone ? 'rgba(16, 185, 129, 0.16)' : 'rgba(15, 23, 42, 0.72)',
                              border: isDone
                                ? '1px solid rgba(52, 211, 153, 0.38)'
                                : '1px solid rgba(148, 197, 255, 0.14)',
                              color: isDone ? '#6ee7b7' : '#cbd5e1',
                            }}
                          >
                            {isDone ? <CheckCircle2 size={11} /> : <ArrowRight size={10} color="#7dd3fc" />}
                            <span>{m.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            {filteredQuests.length === 0 && (
              <div
                style={{
                  padding: '32px 16px',
                  textAlign: 'center',
                  background: 'rgba(15, 23, 42, 0.5)',
                  border: '1px dashed rgba(148, 197, 255, 0.18)',
                  color: '#94a3b8',
                  fontSize: '13px',
                }}
              >
                No quests match these filters.{' '}
                <button
                  type="button"
                  onClick={() => {
                    setQuestStatus('all');
                    setQuestRegion('all');
                  }}
                  style={{ color: '#7dd3fc', textDecoration: 'underline' }}
                >
                  Clear filters
                </button>
              </div>
            )}
            </>
          ) : activeTab === 'progress' ? (
            <ProgressionPanel
              xp={xp}
              rank={rank}
              continents={continents}
              badgesCollected={unlockedIds.size}
              totalBadges={MONUMENTS.length}
              questsCompleted={completedQuestsCount}
              totalQuests={QUESTS.length}
            />
          ) : (
            <div>
              {/* Badges Search & Filter Toolbar */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  marginBottom: '14px',
                }}
              >
                <div
                  className="search-input-box"
                  style={{ flex: '1 1 220px', maxWidth: isSm ? '100%' : '360px', height: '36px', padding: '0 10px' }}
                >
                  <Search size={13} color="#fbbf24" style={{ flexShrink: 0 }} />
                  <input
                    type="text"
                    value={badgeSearch}
                    onChange={(e) => setBadgeSearch(e.target.value)}
                    placeholder="Search badge, landmark, or country..."
                    style={{ fontSize: '12px' }}
                  />
                  {badgeSearch && (
                    <button
                      type="button"
                      onClick={() => setBadgeSearch('')}
                      aria-label="Clear badge search"
                      style={{ color: '#94a3b8', display: 'flex' }}
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {(
                    [
                      { id: 'all', label: `All (${MONUMENTS.length})` },
                      { id: 'unlocked', label: `Collected (${unlockedIds.size})` },
                      { id: 'locked', label: `Locked (${MONUMENTS.length - unlockedIds.size})` },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBadgeFilter(opt.id)}
                      style={{
                        padding: '6px 10px',
                        fontSize: '11px',
                        fontWeight: 600,
                        background:
                          badgeFilter === opt.id ? 'rgba(245, 158, 11, 0.24)' : 'rgba(15, 23, 42, 0.62)',
                        border:
                          badgeFilter === opt.id
                            ? '1px solid rgba(251, 191, 36, 0.65)'
                            : '1px solid rgba(148, 197, 255, 0.14)',
                        color: badgeFilter === opt.id ? '#fef3c7' : '#94a3b8',
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredBadges.length === 0 ? (
                <div
                  style={{
                    padding: '32px 16px',
                    textAlign: 'center',
                    background: 'rgba(15, 23, 42, 0.5)',
                    border: '1px dashed rgba(148, 197, 255, 0.18)',
                    color: '#94a3b8',
                    fontSize: '13px',
                  }}
                >
                  {badgeFilter === 'unlocked' && unlockedIds.size === 0
                    ? 'No badges collected yet — explore countries on the globe and collect landmarks!'
                    : `No badges match “${badgeSearch}”.`}
                </div>
              ) : (
                <>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: isSm
                        ? 'repeat(2, minmax(0, 1fr))'
                        : isLg
                          ? 'repeat(auto-fill, minmax(175px, 1fr))'
                          : 'repeat(3, minmax(0, 1fr))',
                      gap: isSm ? '8px' : '10px',
                    }}
                  >
                    {visibleBadges.map((m) => {
                      const unlocked = unlockedIds.has(m.id);
                      return (
                        <button
                          key={m.id}
                          onClick={() => {
                            onFlyToMonument(m.id);
                            onClose();
                          }}
                          className="glass-card"
                          style={{
                            padding: '12px',
                            borderRadius: '13px',
                            textAlign: 'center',
                            opacity: unlocked ? 1 : 0.62,
                            borderColor: unlocked ? `${m.badgeColor}66` : undefined,
                          }}
                        >
                          <div
                            style={{
                              width: '38px',
                              height: '38px',
                              borderRadius: '50%',
                              margin: '0 auto 8px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              background: unlocked ? `${m.badgeColor}28` : 'rgba(30, 41, 59, 0.7)',
                              border: `1.5px solid ${unlocked ? m.badgeColor : '#475569'}`,
                              color: unlocked ? m.badgeColor : '#64748b',
                            }}
                          >
                            {unlocked ? <Award size={18} /> : <Lock size={15} />}
                          </div>
                          <div style={{ fontSize: '12px', fontWeight: 700, color: '#f8fafc' }}>{m.badgeName}</div>
                          <div style={{ fontSize: '10.5px', color: '#94a3b8', marginTop: '2px' }}>
                            {m.countryFlag} {m.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Infinite-scroll sentinel: loads the next batch of badges as you scroll */}
                  <div
                    ref={badgeSentinelRef}
                    style={{
                      minHeight: '30px',
                      marginTop: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      color: '#64748b',
                    }}
                  >
                    {hasMoreBadges
                      ? `Loading more… ${visibleBadges.length} / ${filteredBadges.length}`
                      : `Showing all ${filteredBadges.length} badges`}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
