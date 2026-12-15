import React from 'react';
import { Crosshair, MousePointer2 } from 'lucide-react';
import { useGlobeTelemetry } from '../engine/telemetryStore';

function fmtLat(lat: number): string {
  return `${Math.abs(lat).toFixed(3).padStart(6, '0')}° ${lat >= 0 ? 'N' : 'S'}`;
}

function fmtLon(lon: number): string {
  return `${Math.abs(lon).toFixed(3).padStart(7, '0')}° ${lon >= 0 ? 'E' : 'W'}`;
}

function fmtAlt(km: number): string {
  if (km < 10) return `${km.toFixed(1)} km`;
  return `${Math.round(km).toLocaleString()} km`;
}

/** Subtle monospace Lat / Lon + camera altitude readout (hovered point, else view center). */
export const TelemetryReadout: React.FC = () => {
  const t = useGlobeTelemetry();
  if (!t) return null;

  const point = t.cursor ?? t.center;
  const isCursor = Boolean(t.cursor);

  return (
    <div className="telemetry-readout" role="status" aria-label="Globe telemetry">
      <span className="telemetry-tag" title={isCursor ? 'Point under your cursor' : 'Center of the view'}>
        {isCursor ? <MousePointer2 size={10} /> : <Crosshair size={10} />}
        {isCursor ? 'CURSOR' : 'CENTER'}
      </span>
      <span className="telemetry-item">
        <span className="telemetry-key">LAT</span> {fmtLat(point.lat)}
      </span>
      <span className="telemetry-item">
        <span className="telemetry-key">LON</span> {fmtLon(point.lon)}
      </span>
      <span className="telemetry-item telemetry-alt">
        <span className="telemetry-key">ALT</span> {fmtAlt(t.altitudeKm)}
      </span>
    </div>
  );
};
