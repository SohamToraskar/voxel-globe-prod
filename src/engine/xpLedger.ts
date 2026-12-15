import { useSyncExternalStore } from 'react';
import { XP_SOURCES_BY_ID, XpSourceId } from '../data/xpSources';

/**
 * Persistent ledger of "extra" XP (forum activity etc.).
 * - `awardXp` is idempotent per (source, refId) so re-renders / retries can never double-award.
 * - Per-source daily caps are enforced here, so a future forum backend can just call `awardXp`.
 * Swap the localStorage persistence for an API call later without touching any UI.
 */
export interface XpEvent {
  key: string;
  source: XpSourceId;
  xp: number;
  ts: number;
}

export interface ExtraXpSummary {
  total: number;
  bySource: Partial<Record<XpSourceId, number>>;
}

const STORAGE_KEY = 'voxel_globe_xp_ledger_v1';
const MAX_EVENTS = 5000;

function load(): XpEvent[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as XpEvent[];
    }
  } catch {
    // ignore
  }
  return [];
}

let events: XpEvent[] = load();
const keys = new Set(events.map((e) => e.key));
const listeners = new Set<() => void>();

function summarize(list: XpEvent[]): ExtraXpSummary {
  const bySource: Partial<Record<XpSourceId, number>> = {};
  let total = 0;
  for (const e of list) {
    bySource[e.source] = (bySource[e.source] ?? 0) + e.xp;
    total += e.xp;
  }
  return { total, bySource };
}

let snapshot = summarize(events);

function startOfToday(): number {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** Award XP for an activity. Returns the XP actually granted (0 if duplicate or capped). */
export function awardXp(source: XpSourceId, refId?: string, amount?: number): number {
  const def = XP_SOURCES_BY_ID[source];
  if (!def) return 0;
  const key = `${source}:${refId ?? `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`}`;
  if (keys.has(key)) return 0;

  let xp = Math.max(0, Math.min(amount ?? def.xp, def.xp));
  if (def.dailyCap !== undefined) {
    const since = startOfToday();
    const today = events
      .filter((e) => e.source === source && e.ts >= since)
      .reduce((n, e) => n + e.xp, 0);
    xp = Math.max(0, Math.min(xp, def.dailyCap - today));
  }
  if (xp <= 0) return 0;

  events = [...events, { key, source, xp, ts: Date.now() }].slice(-MAX_EVENTS);
  keys.add(key);
  snapshot = summarize(events);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
  return xp;
}

export function getXpEvents(): XpEvent[] {
  return events;
}

export function hydrateXpEvents(serverEvents: XpEvent[]): void {
  if (!Array.isArray(serverEvents) || serverEvents.length === 0) return;
  let changed = false;
  const merged = [...events];
  for (const ev of serverEvents) {
    if (!ev || typeof ev.key !== 'string' || keys.has(ev.key)) continue;
    keys.add(ev.key);
    merged.push(ev);
    changed = true;
  }
  if (!changed) return;
  merged.sort((a, b) => a.ts - b.ts);
  events = merged.slice(-MAX_EVENTS);
  snapshot = summarize(events);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
}

export function subscribeXpLedger(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useExtraXp(): ExtraXpSummary {
  return useSyncExternalStore(subscribeXpLedger, () => snapshot);
}
