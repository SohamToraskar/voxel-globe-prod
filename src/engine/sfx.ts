/**
 * Tiny Web Audio voxel SFX synth (no audio files). Muting is persisted and
 * also cancels any narrated audio guide that is currently speaking.
 */
export type SfxKind = 'click' | 'select' | 'whoosh' | 'badge';

const MUTE_KEY = 'voxel_globe_sfx_muted_v1';

let ctx: AudioContext | null = null;
let muted = (() => {
  try {
    return localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
})();

const listeners = new Set<(m: boolean) => void>();

export function isSfxMuted(): boolean {
  return muted;
}

export function setSfxMuted(next: boolean) {
  muted = next;
  try {
    localStorage.setItem(MUTE_KEY, next ? '1' : '0');
  } catch {
    // ignore
  }
  if (next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  listeners.forEach((l) => l(next));
}

export function subscribeSfxMuted(listener: (m: boolean) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(
  c: AudioContext,
  start: number,
  freq: number,
  dur: number,
  type: OscillatorType,
  gain: number,
  endFreq?: number
) {
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, start + dur);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(gain, start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(g).connect(c.destination);
  osc.start(start);
  osc.stop(start + dur + 0.02);
}

export function playSfx(kind: SfxKind) {
  if (muted) return;
  const c = getCtx();
  if (!c) return;
  const t = c.currentTime;
  switch (kind) {
    case 'click':
      tone(c, t, 520, 0.06, 'square', 0.05);
      break;
    case 'select':
      tone(c, t, 440, 0.07, 'square', 0.05);
      tone(c, t + 0.07, 660, 0.09, 'square', 0.05);
      break;
    case 'whoosh':
      tone(c, t, 180, 0.45, 'sawtooth', 0.04, 900);
      break;
    case 'badge':
      [523, 659, 784, 1047].forEach((f, i) => tone(c, t + i * 0.09, f, 0.16, 'square', 0.06));
      break;
  }
}
