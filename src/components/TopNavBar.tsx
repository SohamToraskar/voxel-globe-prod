import React, { useMemo, useRef, useState, useEffect, useCallback } from 'react';
import {
  Compass,
  Landmark,
  Trophy,
  Users,
  Search,
  X,
  Award,
  MapPin,
  Dices,
  Volume2,
  VolumeX,
  Keyboard,
  CheckCircle2,
  Globe2,
  Gamepad2,
  Map as MapIcon,
  MessageSquarePlus,
  User,
} from 'lucide-react';
import { ExplorerUser, NavTab, SearchResultItem } from '../types/globe';
import { MONUMENTS } from '../data/monuments';
import { CountryGeometryRecord } from '../data/worldGeography';
import { MonumentThumbnail } from './MonumentThumbnail';
import { VoxelAvatar } from './VoxelAvatar';
import { NotificationsBell } from './NotificationsBell';
import { useIsMobileViewport } from '../hooks/useMediaQuery';
import { isSfxMuted, playSfx, setSfxMuted, subscribeSfxMuted } from '../engine/sfx';

interface TopNavBarProps {
  activeTab: NavTab;
  onChangeTab: (tab: NavTab) => void;
  countries: CountryGeometryRecord[];
  unlockedCount: number;
  totalMonuments: number;
  unlockedIds: Set<string>;
  onSelectSearchResult: (item: SearchResultItem) => void;
  onSurpriseMe: () => void;
  onBrandClick: () => void;
  user: ExplorerUser | null;
  onOpenAuth: () => void;
  onOpenFeedback?: () => void;
  onOpenNotificationPost?: (countryId: string, postId: string) => void;
  onOpenNotificationMonument?: (monumentId: string) => void;
}

/** Lowercase + strip diacritics so "Sao Paulo" matches "São Paulo". */
function normalizeText(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ø/gi, 'o')
    .replace(/ł/gi, 'l')
    .replace(/đ/gi, 'd')
    .replace(/ß/g, 'ss')
    .toLowerCase();
}

function isSubsequence(needle: string, hay: string): boolean {
  let i = 0;
  for (let j = 0; j < hay.length && i < needle.length; j++) {
    if (hay[j] === needle[i]) i++;
  }
  return i === needle.length;
}

interface IndexedItem {
  item: SearchResultItem;
  title: string;
  sub: string;
}

/** Returns a relevance score (0 = no match). */
function scoreItem(entry: IndexedItem, qNorm: string, tokens: string[]): number {
  const { title, sub } = entry;
  if (title === qNorm) return 120;
  if (title.startsWith(qNorm)) return 100;
  const hay = `${title} ${sub}`;
  if (tokens.every((t) => hay.includes(t))) {
    if (tokens.every((t) => title.includes(t))) {
      return title.split(/[\s\-']+/).some((w) => w.startsWith(tokens[0])) ? 80 : 60;
    }
    return 35;
  }
  // Forgiving fuzzy fallback (subsequence on the title, e.g. "tjmhl" -> "Taj Mahal")
  if (qNorm.length >= 3 && !qNorm.includes(' ') && isSubsequence(qNorm, title)) return 12;
  return 0;
}

const GROUP_META = {
  country: { label: 'Countries', icon: <Globe2 size={11} />, limit: 5 },
  state: { label: 'States & Regions', icon: <MapIcon size={11} />, limit: 5 },
  monument: { label: 'Monuments', icon: <Landmark size={11} />, limit: 8 },
} as const;

const POPULAR_IDS = [
  'cty-250',
  'cty-356',
  'cty-392',
  'mon-eiffel-tower',
  'mon-taj-mahal',
  'mon-colosseum',
  'mon-great-pyramid-giza',
];

const SHORTCUTS: { keys: string[]; label: string }[] = [
  { keys: ['⌘/Ctrl', 'K'], label: 'Open search palette' },
  { keys: ['/'], label: 'Open search palette' },
  { keys: ['↑', '↓'], label: 'Move through results' },
  { keys: ['Enter'], label: 'Fly to selected result' },
  { keys: ['Esc'], label: 'Close palette / panel / zoom out' },
  { keys: ['?'], label: 'Toggle this shortcuts panel' },
];

const TOP_NAV_STYLES = `
.top-nav.tnb-bar {
  box-sizing: border-box;
  max-width: calc(100vw - 32px);
  overflow: visible;
}

.top-nav.tnb-bar .brand-block {
  min-width: 0;
  flex-shrink: 0;
}

.top-nav.tnb-bar .nav-links {
  flex-shrink: 0;
}

.top-nav.tnb-bar .top-right-controls {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  flex: 1 1 auto;
  min-width: 0;
}

.top-nav.tnb-bar .search-wrapper {
  flex: 1 1 220px;
  width: auto;
  min-width: 140px;
  max-width: 260px;
}

.top-nav.tnb-bar .search-dropdown {
  min-width: 280px;
  left: auto;
  right: 0;
}

.top-nav.tnb-bar .tracker-badge {
  flex-shrink: 0;
  white-space: nowrap;
}

.tnb-account-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 11px;
  flex-shrink: 0;
  white-space: nowrap;
  background: rgba(4, 9, 22, 0.92);
  border: 2px solid #294470;
  color: #e2e8f0;
  font-size: 11.5px;
  font-weight: 700;
  box-shadow:
    inset 1px 1px 0 rgba(147, 213, 255, 0.2),
    inset -2px -2px 0 rgba(2, 6, 18, 0.85),
    2px 2px 0 #02050f;
  transition: border-color 0.14s ease, background 0.14s ease;
}

.tnb-account-btn:hover {
  border-color: #7dd3fc;
  background: rgba(14, 165, 233, 0.22);
}

.tnb-bell-btn {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
}

/* Trim the top bar on mid-size desktops so every control stays visible */
@media (max-width: 1560px) and (min-width: 1081px) {
  .tnb-utils .tnb-icon-btn:nth-child(3) {
    display: none;
  }
  .top-nav.tnb-bar .tracker-label {
    display: none;
  }
  .top-nav.tnb-bar .brand-sub {
    display: none;
  }
  .top-nav.tnb-bar .search-wrapper {
    max-width: 170px;
    min-width: 110px;
  }
  .top-nav.tnb-bar .nav-link-btn {
    padding: 7px 8px;
    font-size: 11.5px;
    gap: 5px;
  }
  .top-nav.tnb-bar .nav-links {
    gap: 3px;
  }
}

.tnb-account-avatar {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 800;
  flex-shrink: 0;
  overflow: hidden;
}

.tnb-mobile-search-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  background: rgba(4, 9, 22, 0.92);
  border: 2px solid #294470;
  color: #7dd3fc;
  box-shadow:
    inset 1px 1px 0 rgba(147, 213, 255, 0.2),
    inset -2px -2px 0 rgba(2, 6, 18, 0.85),
    2px 2px 0 #02050f;
  transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
}

.tnb-mobile-search-btn.open {
  background: #0284c7;
  border-color: #7dd3fc;
  color: #ffffff;
}

.tnb-mobile-search-panel {
  display: none;
}

@media (min-width: 1380px) {
  .top-nav.tnb-bar .search-wrapper {
    max-width: 320px;
  }
}

@media (max-width: 1379px) and (min-width: 768px) {
  .top-nav.tnb-bar {
    left: 12px;
    right: 12px;
    max-width: calc(100vw - 24px);
    padding: 0 10px;
    gap: 8px;
  }
  .top-nav.tnb-bar .brand-block {
    gap: 7px;
    padding: 4px 2px;
  }
  .top-nav.tnb-bar .brand-cube {
    width: 32px;
    height: 32px;
  }
  .top-nav.tnb-bar .brand-title {
    font-size: 12px;
  }
  .top-nav.tnb-bar .brand-sub {
    font-size: 8.5px;
  }
  .top-nav.tnb-bar .nav-links {
    gap: 3px;
    padding: 3px;
  }
  .top-nav.tnb-bar .nav-link-btn {
    padding: 6px 7px;
    font-size: 10.5px;
    gap: 4px;
  }
  .top-nav.tnb-bar .top-right-controls {
    gap: 6px;
  }
  .top-nav.tnb-bar .search-wrapper {
    flex: 1 1 130px;
    min-width: 108px;
    max-width: 220px;
  }
  .top-nav.tnb-bar .search-input-box {
    padding: 0 8px;
    gap: 5px;
    height: 36px;
  }
  .top-nav.tnb-bar .tracker-badge {
    height: 36px;
    padding: 0 8px;
    gap: 5px;
  }
  .top-nav.tnb-bar .tracker-count {
    font-size: 10.5px;
  }
  .top-nav.tnb-bar .tracker-label {
    display: none;
  }
  .tnb-account-btn {
    height: 36px;
    padding: 0 9px;
    font-size: 11px;
  }
}

@media (max-width: 1080px) and (min-width: 768px) {
  .top-nav.tnb-bar .nav-link-btn .nav-text {
    display: none;
  }
  .top-nav.tnb-bar .nav-link-btn {
    padding: 7px 9px;
  }
  .top-nav.tnb-bar .search-wrapper {
    max-width: 260px;
  }
}

@media (max-width: 840px) and (min-width: 768px) {
  .top-nav.tnb-bar .brand-sub {
    display: none;
  }
  .top-nav.tnb-bar .tracker-label {
    display: none;
  }
  .tnb-account-btn {
    height: 30px;
    padding: 0 7px;
  }
  .tnb-account-label {
    display: none;
  }
}

@media (max-width: 767px) {
  .top-nav.tnb-bar {
    top: 8px;
    left: 8px;
    right: 8px;
    max-width: calc(100vw - 16px);
    height: 50px;
    padding: 0 7px;
    gap: 5px;
  }
  .top-nav.tnb-bar .brand-block {
    gap: 6px;
    padding: 2px 0;
  }
  .top-nav.tnb-bar .brand-cube {
    width: 28px;
    height: 28px;
    flex-shrink: 0;
  }
  .top-nav.tnb-bar .brand-cube img,
  .top-nav.tnb-bar .brand-cube svg {
    width: 28px;
    height: 28px;
  }
  .top-nav.tnb-bar .brand-title {
    font-size: 9.5px;
    letter-spacing: 0.02em;
    line-height: 1.08;
    white-space: nowrap;
  }
  .top-nav.tnb-bar .brand-sub {
    display: none;
  }
  .top-nav.tnb-bar .nav-links {
    gap: 2px;
    padding: 2px;
  }
  .top-nav.tnb-bar .nav-link-btn {
    width: 27px;
    height: 29px;
    padding: 0;
    justify-content: center;
    gap: 0;
  }
  .tnb-bell-btn {
    width: 30px !important;
    height: 30px !important;
  }
  /* Notification dropdown becomes a full-width sheet under the top bar on phones */
  .tnb-bell-panel {
    position: fixed !important;
    top: 64px !important;
    left: 8px !important;
    right: 8px !important;
    width: auto !important;
    max-height: calc(100dvh - 140px) !important;
  }
  .top-nav.tnb-bar .nav-link-btn .nav-text {
    display: none;
  }
  .top-nav.tnb-bar .top-right-controls {
    flex: 0 0 auto;
    gap: 5px;
  }
  .top-nav.tnb-bar .search-wrapper {
    display: none;
  }
  .tnb-mobile-search-btn {
    display: flex;
  }
  .top-nav.tnb-bar .tracker-badge {
    height: 30px;
    padding: 0 6px;
    gap: 4px;
  }
  .top-nav.tnb-bar .tracker-badge svg {
    width: 13px;
    height: 13px;
    flex-shrink: 0;
  }
  .top-nav.tnb-bar .tracker-count {
    font-size: 9.5px;
  }
  .top-nav.tnb-bar .tracker-label {
    display: none;
  }
  .tnb-account-btn {
    height: 30px;
    padding: 0 7px;
  }
  .tnb-account-label {
    display: none;
  }
  .tnb-mobile-search-panel {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 64px;
    left: 8px;
    right: 8px;
    z-index: 55;
    padding: 8px;
    gap: 6px;
    max-height: calc(100dvh - 136px);
  }
  .tnb-mobile-search-panel .search-input-box {
    height: 38px;
    padding: 0 10px;
    flex-shrink: 0;
  }
  .tnb-mobile-search-results {
    overflow-y: auto;
    max-height: calc(100dvh - 200px);
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
}

@media (max-width: 440px) {
  /* Logo-only brand on phones frees room so Sign In is never pushed off-screen */
  .top-nav.tnb-bar .brand-title {
    display: none;
  }
  .top-nav.tnb-bar .brand-block {
    gap: 0;
  }
  .top-nav.tnb-bar .nav-link-btn {
    width: 26px;
  }
  .top-nav.tnb-bar .top-right-controls {
    gap: 4px;
  }
}

@media (max-width: 385px) {
  .top-nav.tnb-bar {
    padding: 0 6px;
    gap: 4px;
  }
  .top-nav.tnb-bar .brand-cube {
    width: 26px;
    height: 26px;
  }
  .top-nav.tnb-bar .brand-cube img,
  .top-nav.tnb-bar .brand-cube svg {
    width: 26px;
    height: 26px;
  }
  .top-nav.tnb-bar .nav-link-btn {
    width: 26px;
    height: 26px;
  }
  .tnb-mobile-search-btn {
    width: 28px;
    height: 28px;
  }
  .tnb-bell-btn {
    width: 28px !important;
    height: 28px !important;
  }
  .top-nav.tnb-bar .tracker-badge {
    height: 28px;
    padding: 0 5px;
    gap: 3px;
  }
  .top-nav.tnb-bar .tracker-count {
    font-size: 9px;
  }
}
`;


export const TopNavBar: React.FC<TopNavBarProps> = ({
  activeTab,
  onChangeTab,
  countries,
  unlockedCount,
  totalMonuments,
  unlockedIds,
  onSelectSearchResult,
  onSurpriseMe,
  onBrandClick,
  user,
  onOpenAuth,
  onOpenFeedback,
  onOpenNotificationPost,
  onOpenNotificationMonument,
}) => {
  const isMobile = useIsMobileViewport();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [muted, setMuted] = useState<boolean>(() => isSfxMuted());
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mobileSearchPanelRef = useRef<HTMLDivElement>(null);
  const mobileToggleBtnRef = useRef<HTMLButtonElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const shortcutsRef = useRef<HTMLDivElement>(null);
  const shortcutsBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => subscribeSfxMuted(setMuted), []);

  const openPalette = useCallback(() => {
    if (activeTab !== 'explore') onChangeTab('explore');
    setShortcutsOpen(false);
    if (isMobile) {
      setMobileSearchOpen(true);
    } else {
      inputRef.current?.focus();
      setFocused(true);
    }
  }, [activeTab, isMobile, onChangeTab]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (wrapRef.current && !wrapRef.current.contains(target)) {
        setFocused(false);
      }
      if (
        mobileSearchPanelRef.current &&
        !mobileSearchPanelRef.current.contains(target) &&
        (!mobileToggleBtnRef.current || !mobileToggleBtnRef.current.contains(target))
      ) {
        setMobileSearchOpen(false);
      }
      if (
        shortcutsRef.current &&
        !shortcutsRef.current.contains(target) &&
        (!shortcutsBtnRef.current || !shortcutsBtnRef.current.contains(target))
      ) {
        setShortcutsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing =
        !!t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openPalette();
        return;
      }
      if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.key === '/') {
          e.preventDefault();
          openPalette();
          return;
        }
        if (e.key === '?') {
          e.preventDefault();
          setShortcutsOpen((v) => !v);
          return;
        }
      }
      if (e.key === 'Escape') {
        if (shortcutsOpen) {
          e.stopPropagation(); // don't also zoom the globe out
          setShortcutsOpen(false);
        }
        setFocused(false);
        setMobileSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openPalette, shortcutsOpen]);

  useEffect(() => {
    if (mobileSearchOpen) {
      const timer = window.setTimeout(() => {
        mobileInputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [mobileSearchOpen]);

  const searchIndex = useMemo<IndexedItem[]>(() => {
    const items: SearchResultItem[] = [];
    for (const m of MONUMENTS) {
      items.push({
        type: 'monument',
        id: `mon-${m.id}`,
        title: m.name,
        subtitle: `${m.city}, ${m.countryName}`,
        flag: m.countryFlag,
        countryId: m.countryId,
        monumentId: m.id,
        modelType: m.modelType,
        category: m.category,
        lat: m.lat,
        lon: m.lon,
      });
    }
    for (const c of countries) {
      items.push({
        type: 'country',
        id: `cty-${c.id}`,
        title: c.meta.name,
        subtitle: `${c.meta.capital} • ${c.meta.region}`,
        flag: c.meta.flag,
        countryId: c.id,
        lat: c.meta.focusLat,
        lon: c.meta.focusLon,
      });
      for (const st of c.meta.states) {
        items.push({
          type: 'state',
          id: `st-${c.id}-${st.name}`,
          title: st.name,
          subtitle: `${c.meta.name}`,
          flag: c.meta.flag,
          countryId: c.id,
          lat: st.lat,
          lon: st.lon,
        });
      }
    }
    return items.map((item) => ({
      item,
      title: normalizeText(item.title),
      sub: normalizeText(item.subtitle),
    }));
  }, [countries]);

  const totalRegions = useMemo(
    () => countries.reduce((n, c) => n + c.meta.states.length, 0),
    [countries]
  );

  const groups = useMemo(() => {
    const q = normalizeText(query.trim());
    if (!q) {
      const byId = new Map(searchIndex.map((e) => [e.item.id, e.item]));
      const popular = POPULAR_IDS.map((id) => byId.get(id)).filter((i): i is SearchResultItem => Boolean(i));
      return [
        { key: 'popular', label: 'Popular Destinations', icon: <Compass size={11} />, items: popular },
      ];
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    const buckets: Record<SearchResultItem['type'], { item: SearchResultItem; score: number }[]> = {
      country: [],
      state: [],
      monument: [],
    };
    for (const entry of searchIndex) {
      const score = scoreItem(entry, q, tokens);
      if (score > 0) buckets[entry.item.type].push({ item: entry.item, score });
    }
    const order: SearchResultItem['type'][] = ['country', 'state', 'monument'];
    return order
      .map((type) => {
        const meta = GROUP_META[type];
        const items = buckets[type]
          .sort((a, b) => b.score - a.score || a.item.title.length - b.item.title.length)
          .slice(0, meta.limit)
          .map((x) => x.item);
        return { key: type, label: meta.label, icon: meta.icon, items };
      })
      .filter((g) => g.items.length > 0);
  }, [query, searchIndex]);

  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    document
      .querySelector(`[data-cmd-idx="${activeIdx}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeIdx]);

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'explore', label: 'Explore', icon: <Compass size={15} /> },
    { id: 'index', label: 'Monuments Index', icon: <Landmark size={15} /> },
    { id: 'quests', label: 'Quests & Badges', icon: <Trophy size={15} /> },
    { id: 'community', label: 'Community', icon: <Users size={15} /> },
    { id: 'quiz', label: 'Play Quiz', icon: <Gamepad2 size={15} /> },
  ];

  const pct = totalMonuments > 0 ? Math.round((unlockedCount / totalMonuments) * 100) : 0;
  const placeholderFull = `Search ${countries.length} countries, ${totalRegions.toLocaleString()} regions, ${totalMonuments.toLocaleString()} monuments...`;

  const handlePickResult = (item: SearchResultItem) => {
    playSfx('select');
    onSelectSearchResult(item);
    setFocused(false);
    setMobileSearchOpen(false);
    setQuery('');
    inputRef.current?.blur();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (flat.length) setActiveIdx((i) => (i + 1) % flat.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (flat.length) setActiveIdx((i) => (i - 1 + flat.length) % flat.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const pick = flat[activeIdx];
      if (pick) handlePickResult(pick);
    } else if (e.key === 'Escape') {
      // Keep the app-level Escape (zoom out / close panels) from also firing
      e.stopPropagation();
      if (query) {
        setQuery('');
      } else {
        setFocused(false);
        setMobileSearchOpen(false);
        (e.target as HTMLInputElement).blur();
      }
    }
  };

  const renderSearchResults = () => {
    let idx = -1;
    return (
      <>
        {flat.length === 0 ? (
          <div style={{ padding: '14px 10px', fontSize: '12.5px', color: '#94a3b8', textAlign: 'center' }}>
            No matching countries, states, or monuments
          </div>
        ) : (
          groups.map((group) => (
            <div key={group.key} role="group" aria-label={group.label}>
              <div className="cmd-group-label">
                {group.icon}
                <span>{group.label}</span>
                <span className="cmd-group-count">{group.items.length}</span>
              </div>
              {group.items.map((item) => {
                idx += 1;
                const myIdx = idx;
                const active = myIdx === activeIdx;
                const unlocked = item.type === 'monument' && item.monumentId ? unlockedIds.has(item.monumentId) : false;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-cmd-idx={myIdx}
                    role="option"
                    aria-selected={active}
                    className={`search-item cmd-item ${active ? 'active' : ''}`}
                    onMouseMove={() => active || setActiveIdx(myIdx)}
                    onClick={() => handlePickResult(item)}
                  >
                    {item.type === 'monument' && item.modelType && item.category ? (
                      <MonumentThumbnail
                        modelType={item.modelType}
                        category={item.category}
                        name={item.title}
                        size={36}
                      />
                    ) : (
                      <span className="cmd-flag">{item.flag}</span>
                    )}
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div
                        style={{
                          fontSize: '12.5px',
                          fontWeight: 600,
                          color: '#f1f5f9',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px',
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</span>
                        {unlocked && (
                          <CheckCircle2 size={12} color="#34d399" style={{ flexShrink: 0 }} aria-label="Unlocked" />
                        )}
                      </div>
                      <div
                        style={{
                          fontSize: '11px',
                          color: '#94a3b8',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          overflow: 'hidden',
                        }}
                      >
                        {item.type === 'monument' ? (
                          <span style={{ flexShrink: 0 }}>{item.flag}</span>
                        ) : (
                          <MapPin size={10} style={{ flexShrink: 0 }} />
                        )}
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {item.subtitle}
                        </span>
                      </div>
                    </div>
                    {active && <span className="cmd-kbd">↵</span>}
                  </button>
                );
              })}
            </div>
          ))
        )}
        {!isMobile && (
          <div className="cmd-footer">
            <span><span className="cmd-kbd">↑</span><span className="cmd-kbd">↓</span> navigate</span>
            <span><span className="cmd-kbd">↵</span> select</span>
            <span><span className="cmd-kbd">esc</span> close</span>
          </div>
        )}
      </>
    );
  };

  const handleTabSelect = (tab: NavTab) => {
    setMobileSearchOpen(false);
    setFocused(false);
    playSfx('click');
    onChangeTab(tab);
  };

  const handleSurprise = () => {
    setMobileSearchOpen(false);
    setFocused(false);
    onSurpriseMe();
  };

  return (
    <>
      <style>{TOP_NAV_STYLES}</style>
      <header className="top-nav tnb-bar glass-panel">
        {/* Brand: always returns to the world view */}
        <button
          className="brand-block"
          onClick={() => {
            setMobileSearchOpen(false);
            setFocused(false);
            playSfx('click');
            onBrandClick();
          }}
          title="Voxel Globe: back to World View"
        >
          <div className="brand-cube">
            <img
              className="voxel-logo-float"
              src="/voxel-globe-logo.png"
              alt="Voxel Globe"
              width={40}
              height={40}
              draggable={false}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 0 8px rgba(56, 189, 248, 0.45))',
              }}
            />
          </div>
          <div style={{ textAlign: 'left', minWidth: 0 }}>
            <div className="brand-title">VOXEL GLOBE</div>
            <div className="brand-sub">Block World Atlas</div>
          </div>
        </button>

        {/* Center Navigation */}
        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => handleTabSelect(item.id)}
              aria-label={item.label}
              title={item.label}
            >
              {item.icon}
              <span className="nav-text">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Search palette + utilities + tracker */}
        <div className="top-right-controls">
          <div className="search-wrapper" ref={wrapRef}>
            <div className="search-input-box">
              <Search size={14} color="#7dd3fc" style={{ flexShrink: 0 }} />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={focused}
                aria-controls="cmd-palette-list"
                value={query}
                onFocus={() => setFocused(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setFocused(true);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search the world..."
                title={placeholderFull}
                aria-label="Search countries, states, or monuments"
              />
              {query ? (
                <button
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  style={{ color: '#94a3b8', display: 'flex', flexShrink: 0 }}
                >
                  <X size={13} />
                </button>
              ) : (
                <span className="cmd-kbd cmd-kbd-hint" aria-hidden="true">/</span>
              )}
            </div>

            {focused && (
              <div
                id="cmd-palette-list"
                role="listbox"
                className="search-dropdown cmd-palette glass-panel-strong thin-scroll"
              >
                {renderSearchResults()}
              </div>
            )}
          </div>

          {/* Mobile Search Toggle Icon Button */}
          <button
            ref={mobileToggleBtnRef}
            type="button"
            className={`tnb-mobile-search-btn ${mobileSearchOpen ? 'open' : ''}`}
            onClick={() => setMobileSearchOpen((v) => !v)}
            aria-label={mobileSearchOpen ? 'Close search' : 'Search countries, states, or monuments'}
            aria-expanded={mobileSearchOpen}
            title="Search"
          >
            {mobileSearchOpen ? <X size={15} /> : <Search size={15} />}
          </button>

          {/* Quick utilities (desktop) */}
          <div className="tnb-utils">
            <button
              type="button"
              className="tnb-icon-btn"
              onClick={handleSurprise}
              title="Surprise me: fly to a random uncollected landmark"
              aria-label="Surprise me: fly to a random uncollected landmark"
            >
              <Dices size={16} />
            </button>
            <button
              type="button"
              className={`tnb-icon-btn ${muted ? 'muted' : ''}`}
              onClick={() => {
                const next = !muted;
                setSfxMuted(next);
                if (!next) playSfx('click');
              }}
              title={muted ? 'Sound effects off (click to unmute)' : 'Sound effects on (click to mute)'}
              aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
              aria-pressed={muted}
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <button
              ref={shortcutsBtnRef}
              type="button"
              className={`tnb-icon-btn ${shortcutsOpen ? 'open' : ''}`}
              onClick={() => setShortcutsOpen((v) => !v)}
              title="Keyboard shortcuts (?)"
              aria-label="Keyboard shortcuts"
              aria-expanded={shortcutsOpen}
            >
              <Keyboard size={16} />
            </button>
            {onOpenFeedback && (
              <button
                type="button"
                className="tnb-icon-btn"
                onClick={() => {
                  playSfx('click');
                  onOpenFeedback();
                }}
                title="Send feedback, report a bug, or request a landmark"
                aria-label="Send feedback"
              >
                <MessageSquarePlus size={16} />
              </button>
            )}
          </div>

          {/* Unlocked Monuments Tracker Badge */}
          <button
            className="tracker-badge"
            onClick={() => handleTabSelect('quests')}
            title={`You have unlocked ${unlockedCount} of ${totalMonuments} monuments (${pct}%)`}
          >
            <Award size={16} color="#fbbf24" />
            <span className="tracker-count">
              {unlockedCount}/{totalMonuments}
            </span>
            <span className="tracker-label">Unlocked</span>
          </button>

          {/* In-App Notifications Bell (signed-in users) */}
          {user && onOpenNotificationPost && onOpenNotificationMonument && (
            <NotificationsBell
              userId={user.id}
              onOpenPost={onOpenNotificationPost}
              onOpenMonument={onOpenNotificationMonument}
            />
          )}

          {/* Explorer Account / Sign In Button */}
          <button
            type="button"
            className="tnb-account-btn"
            onClick={() => {
              playSfx('click');
              onOpenAuth();
            }}
            title={user ? `${user.displayName} (@${user.username}) • Rank #${user.rank}` : 'Sign in or create an Explorer Passport'}
          >
            {user ? (
              <>
                <VoxelAvatar
                  config={user.avatarConfig}
                  photoUrl={user.avatarUrl}
                  seed={user.username}
                  size={22}
                  alt={user.displayName}
                  borderColor={user.avatarColor}
                />
                <span className="tnb-account-label">@{user.username}</span>
              </>
            ) : (
              <>
                <User size={14} color="#7dd3fc" />
                <span className="tnb-account-label">Sign In</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Keyboard shortcuts popover */}
      {shortcutsOpen && (
        <div ref={shortcutsRef} className="shortcuts-popover glass-panel-strong" role="dialog" aria-label="Keyboard shortcuts">
          <div className="shortcuts-title">
            <Keyboard size={14} color="#7dd3fc" />
            <span>Keyboard Shortcuts</span>
            <button
              type="button"
              onClick={() => setShortcutsOpen(false)}
              aria-label="Close shortcuts"
              style={{ marginLeft: 'auto', color: '#94a3b8', display: 'flex' }}
            >
              <X size={13} />
            </button>
          </div>
          {SHORTCUTS.map((s) => (
            <div key={s.label + s.keys.join('')} className="shortcuts-row">
              <span className="shortcuts-keys">
                {s.keys.map((k) => (
                  <span key={k} className="cmd-kbd">{k}</span>
                ))}
              </span>
              <span className="shortcuts-label">{s.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Mobile Floating Full-Width Search Bar & Results Panel */}
      {mobileSearchOpen && (
        <div
          ref={mobileSearchPanelRef}
          className="tnb-mobile-search-panel glass-panel-strong"
          role="dialog"
          aria-label="Search countries, states, and monuments"
        >
          <div className="search-input-box">
            <Search size={14} color="#7dd3fc" style={{ flexShrink: 0 }} />
            <input
              ref={mobileInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={placeholderFull}
              aria-label="Search countries, states, or monuments"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  mobileInputRef.current?.focus();
                }}
                aria-label="Clear search"
                style={{ color: '#94a3b8', display: 'flex', flexShrink: 0 }}
              >
                <X size={14} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMobileSearchOpen(false)}
                aria-label="Close search"
                style={{ color: '#64748b', display: 'flex', flexShrink: 0 }}
              >
                <X size={14} />
              </button>
            )}
          </div>
          <button type="button" className="cmd-surprise-btn" onClick={handleSurprise}>
            <Dices size={14} />
            <span>Surprise me: random uncollected landmark</span>
          </button>
          <div className="tnb-mobile-search-results thin-scroll">
            {renderSearchResults()}
          </div>
        </div>
      )}
    </>
  );
};
