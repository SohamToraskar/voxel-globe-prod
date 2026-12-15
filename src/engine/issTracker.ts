const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

// International Space Station orbital constants
export const ISS_INCLINATION_DEG = 51.6416;
export const ISS_ORBITAL_PERIOD_SEC = 5561.0; // ~92.68 minutes
const EARTH_ROTATION_DEG_PER_SEC = 360 / 86164.0905; // sidereal rotation rate
const POLL_INTERVAL_MS = 10000;

export interface ISSSample {
  lat: number;
  lon: number;
  altitudeKm: number;
  velocityKmh: number;
  visibility: 'daylight' | 'eclipsed';
  timestamp: number; // Unix seconds
  source: 'live' | 'orbital-model';
}

interface OrbitalElements {
  epochSec: number;
  u0Rad: number; // Argument of latitude at epoch
  omega0Deg: number; // Earth-fixed ascending node longitude at epoch
  inclinationRad: number;
  periodSec: number;
  altitudeKm: number;
  velocityKmh: number;
  visibility: 'daylight' | 'eclipsed';
  source: 'live' | 'orbital-model';
}

function wrapLon(lon: number): number {
  let wrapped = ((lon + 180) % 360 + 360) % 360 - 180;
  if (wrapped === -180) wrapped = 180;
  return wrapped;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/**
 * Rough solar sub-point approximation so offline orbital-model fallback
 * can still accurately estimate whether the ISS is in daylight or Earth's shadow.
 */
function estimateVisibility(lat: number, lon: number, nowMs: number): 'daylight' | 'eclipsed' {
  const date = new Date(nowMs);
  const startOfYear = Date.UTC(date.getUTCFullYear(), 0, 1);
  const dayOfYear = (nowMs - startOfYear) / 86400000;
  const sunDeclDeg = -23.44 * Math.cos((2 * Math.PI * (dayOfYear + 10)) / 365.24);
  const utcHours =
    date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
  const sunLonDeg = wrapLon((12 - utcHours) * 15);

  const latR = lat * DEG2RAD;
  const sunLatR = sunDeclDeg * DEG2RAD;
  const dLonR = (lon - sunLonDeg) * DEG2RAD;
  const cosSolarZenith =
    Math.sin(latR) * Math.sin(sunLatR) +
    Math.cos(latR) * Math.cos(sunLatR) * Math.cos(dLonR);

  // At ~420 km altitude, the geometric horizon dips ~20° below Earth's limb
  return cosSolarZenith > -0.34 ? 'daylight' : 'eclipsed';
}

export function classifyOcean(lat: number, lon: number): string {
  if (lat > 66) return 'Arctic Ocean';
  if (lat < -58) return 'Southern Ocean';

  const hemi = lat >= 0 ? 'North' : 'South';

  // Indian Ocean
  if (lon >= 20 && lon <= 146 && lat < 30) {
    return lat >= 0 ? 'Indian Ocean (Arabian / Bengal)' : 'Indian Ocean';
  }
  // Mediterranean & Black Sea
  if (lon >= -6 && lon <= 42 && lat >= 30 && lat <= 47) {
    return 'Mediterranean Sea';
  }
  // Atlantic Ocean (including Caribbean / Gulf)
  if (
    (lon >= -70 && lon < 20) ||
    (lon >= -98 && lon < -70 && lat >= 9 && lat <= 31)
  ) {
    return `${hemi} Atlantic Ocean`;
  }
  return `${hemi} Pacific Ocean`;
}

/**
 * Live ISS Telemetry & Smooth Continuous Orbital Propagator.
 *
 * Syncs with real-time NORAD 25544 telemetry via wheretheiss.at and fits exact
 * inclined spherical orbital elements so the station glides continuously at 60 FPS
 * without teleporting between polls, while gracefully falling back to an inclined
 * orbital model when offline.
 */
export class ISSTracker {
  private elements: OrbitalElements;
  private pollTimer: number | null = null;
  private disposed = false;
  private blendStartMs = 0;
  private blendDurationMs = 1200;
  private prevPosOffsetLat = 0;
  private prevPosOffsetLon = 0;
  private lastKnownLat = 0;
  private lastKnownLon = 0;

  constructor() {
    // Deterministic inclined fallback epoch so ISS renders cleanly on frame 1
    // even before the first live HTTPS telemetry response returns.
    const fallbackEpochSec = 1735689600; // 2025-01-01T00:00:00Z
    this.elements = {
      epochSec: fallbackEpochSec,
      u0Rad: 0.42,
      omega0Deg: -38.5,
      inclinationRad: ISS_INCLINATION_DEG * DEG2RAD,
      periodSec: ISS_ORBITAL_PERIOD_SEC,
      altitudeKm: 420.4,
      velocityKmh: 27580,
      visibility: 'daylight',
      source: 'orbital-model',
    };

    const init = this.evaluateRaw(Date.now() / 1000);
    this.lastKnownLat = init.lat;
    this.lastKnownLon = init.lon;
  }

  public start() {
    if (this.disposed) return;
    void this.fetchLiveTelemetry();
    if (typeof window !== 'undefined' && this.pollTimer === null) {
      this.pollTimer = window.setInterval(() => {
        void this.fetchLiveTelemetry();
      }, POLL_INTERVAL_MS);
    }
  }

  public dispose() {
    this.disposed = true;
    if (this.pollTimer !== null) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }

  /**
   * Returns current smooth 60 FPS ISS position & telemetry at `nowMs`.
   */
  public getCurrentState(nowMs: number = Date.now()): ISSSample {
    const nowSec = nowMs / 1000;
    const raw = this.evaluateRaw(nowSec);

    // Smoothly decay any tiny correction offset when a fresh live telemetry fix arrives
    let lat = raw.lat;
    let lon = raw.lon;
    if (this.blendStartMs > 0) {
      const elapsed = nowMs - this.blendStartMs;
      if (elapsed < this.blendDurationMs) {
        const t = 1 - elapsed / this.blendDurationMs;
        const ease = t * t * (3 - 2 * t);
        lat = clamp(raw.lat + this.prevPosOffsetLat * ease, -89.9, 89.9);
        lon = wrapLon(raw.lon + this.prevPosOffsetLon * ease);
      } else {
        this.blendStartMs = 0;
        this.prevPosOffsetLat = 0;
        this.prevPosOffsetLon = 0;
      }
    }

    this.lastKnownLat = lat;
    this.lastKnownLon = lon;

    const visibility =
      this.elements.source === 'live'
        ? this.elements.visibility
        : estimateVisibility(lat, lon, nowMs);

    return {
      lat,
      lon,
      altitudeKm: this.elements.altitudeKm,
      velocityKmh: this.elements.velocityKmh,
      visibility,
      timestamp: nowSec,
      source: this.elements.source,
    };
  }

  /**
   * Samples the ISS orbital path from `pastMinutes` ago to `futureMinutes` ahead.
   * Returns { past: [lat, lon][], future: [lat, lon][] }.
   */
  public getOrbitTrack(
    nowMs: number = Date.now(),
    pastMinutes = 28,
    futureMinutes = 65,
    stepSeconds = 30
  ): { past: [number, number][]; future: [number, number][] } {
    const nowSec = nowMs / 1000;
    const past: [number, number][] = [];
    const future: [number, number][] = [];

    for (let dt = -pastMinutes * 60; dt <= 0; dt += stepSeconds) {
      const pt = this.evaluateRaw(nowSec + dt);
      past.push([pt.lat, pt.lon]);
    }
    const cur = this.evaluateRaw(nowSec);
    past.push([cur.lat, cur.lon]);

    future.push([cur.lat, cur.lon]);
    for (let dt = stepSeconds; dt <= futureMinutes * 60; dt += stepSeconds) {
      const pt = this.evaluateRaw(nowSec + dt);
      future.push([pt.lat, pt.lon]);
    }

    return { past, future };
  }

  private evaluateRaw(timeSec: number): { lat: number; lon: number } {
    const el = this.elements;
    const dt = timeSec - el.epochSec;
    const u = el.u0Rad + ((2 * Math.PI) / el.periodSec) * dt;

    const sinU = Math.sin(u);
    const cosU = Math.cos(u);
    const sinI = Math.sin(el.inclinationRad);
    const cosI = Math.cos(el.inclinationRad);

    const lat = Math.asin(clamp(sinI * sinU, -1, 1)) * RAD2DEG;
    const deltaLambda = Math.atan2(cosI * sinU, cosU) * RAD2DEG;
    const lon = wrapLon(el.omega0Deg + deltaLambda - EARTH_ROTATION_DEG_PER_SEC * dt);

    return { lat, lon };
  }

  private async fetchLiveTelemetry(): Promise<void> {
    if (this.disposed || typeof fetch === 'undefined') return;

    const nowSec = Math.floor(Date.now() / 1000);
    const t0 = nowSec;
    const t1 = nowSec + 10;

    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 5000);

      // Single batch request gives both exact live telemetry AND instantaneous heading (ascending vs descending)
      const url = `https://api.wheretheiss.at/v1/satellites/25544/positions?timestamps=${t0},${t1}&units=kilometers`;
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeout);

      if (!res.ok || this.disposed) return;
      const payload = (await res.json()) as Array<{
        latitude: number;
        longitude: number;
        altitude: number;
        velocity: number;
        visibility: string;
        timestamp: number;
      }>;

      if (!Array.isArray(payload) || payload.length < 2) return;
      const p0 = payload[0];
      const p1 = payload[1];
      if (
        typeof p0.latitude !== 'number' ||
        typeof p0.longitude !== 'number' ||
        typeof p1.latitude !== 'number'
      ) {
        return;
      }

      this.fitElementsFromLivePair(p0, p1);
    } catch {
      // Silently stay on smooth orbital model if offline or blocked
    }
  }

  private fitElementsFromLivePair(
    p0: {
      latitude: number;
      longitude: number;
      altitude: number;
      velocity: number;
      visibility: string;
      timestamp: number;
    },
    p1: {
      latitude: number;
      longitude: number;
    }
  ) {
    const lat0Rad = p0.latitude * DEG2RAD;
    const minInc = Math.abs(lat0Rad) + 0.0008;
    const incRad = Math.max(ISS_INCLINATION_DEG * DEG2RAD, minInc);
    const sinI = Math.sin(incRad);
    const cosI = Math.cos(incRad);

    const sinU0 = clamp(Math.sin(lat0Rad) / sinI, -1, 1);
    const baseU = Math.asin(sinU0);

    // Determine ascending (moving north) vs descending (moving south) branch
    const dLat = p1.latitude - p0.latitude;
    let u0Rad: number;
    if (Math.abs(dLat) < 0.0005) {
      u0Rad = p0.latitude >= 0 ? Math.PI / 2 : -Math.PI / 2;
    } else if (dLat > 0) {
      u0Rad = baseU;
    } else {
      u0Rad = Math.PI - baseU;
    }

    const deltaLambda0 = Math.atan2(cosI * Math.sin(u0Rad), Math.cos(u0Rad)) * RAD2DEG;
    const omega0Deg = wrapLon(p0.longitude - deltaLambda0);

    // Derive precise instantaneous orbital period from altitude using Kepler's 3rd law
    // mu_Earth = 398600.4418 km^3/s^2, R_Earth = 6371.0 km
    const altKm = Number.isFinite(p0.altitude) ? p0.altitude : 420.4;
    const semiMajorKm = 6371.0 + altKm;
    const periodSec = 2 * Math.PI * Math.sqrt(Math.pow(semiMajorKm, 3) / 398600.4418);

    const wasLive = this.elements.source === 'live';

    this.elements = {
      epochSec: p0.timestamp,
      u0Rad,
      omega0Deg,
      inclinationRad: incRad,
      periodSec: clamp(periodSec, 5400, 5800),
      altitudeKm: altKm,
      velocityKmh: Number.isFinite(p0.velocity) ? p0.velocity : 27580,
      visibility: p0.visibility === 'eclipsed' ? 'eclipsed' : 'daylight',
      source: 'live',
    };

    // Smoothly blend small updates on subsequent live syncs; snap immediately on first live lock
    if (wasLive) {
      const fresh = this.evaluateRaw(Date.now() / 1000);
      let dLon = this.lastKnownLon - fresh.lon;
      if (dLon > 180) dLon -= 360;
      if (dLon < -180) dLon += 360;
      const dLatErr = this.lastKnownLat - fresh.lat;
      // Only blend tiny telemetry corrections (< 4°); snap if user resumed from sleep
      if (Math.abs(dLatErr) < 4 && Math.abs(dLon) < 4) {
        this.prevPosOffsetLat = dLatErr;
        this.prevPosOffsetLon = dLon;
        this.blendStartMs = Date.now();
      }
    } else {
      this.blendStartMs = 0;
      this.prevPosOffsetLat = 0;
      this.prevPosOffsetLon = 0;
    }
  }
}
