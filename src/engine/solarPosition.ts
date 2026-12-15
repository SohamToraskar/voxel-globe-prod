const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

export interface SolarSubpoint {
  lat: number; // Subsolar latitude (Solar Declination, -23.44° to +23.44°)
  lon: number; // Subsolar longitude (-180° to +180°)
  equationOfTimeMin: number;
  utcHours: number;
}

function wrapLon(lon: number): number {
  let w = ((lon + 180) % 360 + 360) % 360 - 180;
  if (w === -180) w = 180;
  return w;
}

/**
 * Computes the accurate real-time astronomical subsolar point (latitude & longitude
 * where the Sun is directly overhead at zenith) for any Date using NOAA / Jean Meeus
 * solar ephemeris equations (~0.01° accuracy).
 */
export function getRealtimeSolarSubpoint(date: Date = new Date()): SolarSubpoint {
  // Julian Date & Julian centuries since J2000.0
  const jd = date.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0;

  // Geometric mean longitude & mean anomaly of the Sun (degrees)
  const L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const Mrad = M * DEG2RAD;

  // Eccentricity of Earth's orbit
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);

  // Sun's equation of center (degrees)
  const C =
    Math.sin(Mrad) * (1.914602 - T * (0.004817 + 0.000014 * T)) +
    Math.sin(2 * Mrad) * (0.019993 - 0.000101 * T) +
    Math.sin(3 * Mrad) * 0.000289;

  // Sun's true & apparent ecliptic longitude (degrees)
  const trueLon = L0 + C;
  const omega = 125.04 - 1934.136 * T;
  const apparentLonRad = (trueLon - 0.00569 - 0.00478 * Math.sin(omega * DEG2RAD)) * DEG2RAD;

  // Mean & corrected obliquity of the ecliptic (degrees -> radians)
  const meanObliq =
    23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const obliqRad = (meanObliq + 0.00256 * Math.cos(omega * DEG2RAD)) * DEG2RAD;

  // Solar declination = Subsolar Latitude
  const sinDecl = Math.sin(obliqRad) * Math.sin(apparentLonRad);
  const lat = Math.asin(Math.max(-1, Math.min(1, sinDecl))) * RAD2DEG;

  // Equation of Time (minutes)
  const y = Math.tan(obliqRad / 2) ** 2;
  const L0rad = L0 * DEG2RAD;
  const eotRad =
    y * Math.sin(2 * L0rad) -
    2 * e * Math.sin(Mrad) +
    4 * e * y * Math.sin(Mrad) * Math.cos(2 * L0rad) -
    0.5 * y * y * Math.sin(4 * L0rad) -
    1.25 * e * e * Math.sin(2 * Mrad);
  const equationOfTimeMin = 4 * eotRad * RAD2DEG;

  // Subsolar Longitude from UTC time of day + Equation of Time
  const utcMinutes =
    date.getUTCHours() * 60 +
    date.getUTCMinutes() +
    date.getUTCSeconds() / 60 +
    date.getUTCMilliseconds() / 60000;
  const lon = wrapLon(180 - (utcMinutes + equationOfTimeMin) * 0.25);

  return {
    lat,
    lon,
    equationOfTimeMin,
    utcHours: utcMinutes / 60,
  };
}
