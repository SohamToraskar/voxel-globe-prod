import { useSyncExternalStore } from 'react';
import type { GlobeTelemetry } from '../types/globe';

/** Tiny external store so ~8Hz telemetry updates re-render only the readout, not <App/>. */
let current: GlobeTelemetry | null = null;
const listeners = new Set<() => void>();

export function publishTelemetry(next: GlobeTelemetry | null) {
  current = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useGlobeTelemetry(): GlobeTelemetry | null {
  return useSyncExternalStore(subscribe, () => current);
}
