import * as topojson from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countriesAtlas from 'world-atlas/countries-50m.json';
import { CountryMeta } from '../types/globe';
import { COUNTRIES_META, buildFallbackCountryMeta } from './countriesMeta';

export interface CountryGeometryRecord {
  id: string;
  atlasName: string;
  meta: CountryMeta;
  polygons: [number, number][][][]; // MultiPolygon: array of polygons -> array of rings -> [lon, lat]
  bbox: { minLon: number; maxLon: number; minLat: number; maxLat: number };
  centroidLat: number;
  centroidLon: number;
}

export interface WorldGeographyData {
  countries: Map<string, CountryGeometryRecord>;
  countryList: CountryGeometryRecord[];
  indexToId: string[]; // 1-based lookup index -> country id
  gridWidth: number;
  gridHeight: number;
  countryGrid: Uint16Array; // 0 = ocean, 1..N = country index
  elevationGrid: Uint8Array; // 0..2 = ocean depths, 3..8 = fine stepped land terrain
  biomeGrid: Uint8Array; // biome id for voxel coloring
  lookupCountryAt(lat: number, lon: number): string | null;
  isPointInCountry(countryId: string, lat: number, lon: number): boolean;
  lookupStateAt(countryId: string, lat: number, lon: number): { name: string; lat: number; lon: number } | null;
  getStateBorderSegments(countryId: string): [number, number, number, number][]; // [lat1, lon1, lat2, lon2]
  getSingleStateBorderSegments(countryId: string, stateName: string): [number, number, number, number][];
}

// Refined biome color palette for micro-voxel globe
// 0 = deep ocean, 1 = mid ocean, 2 = coastal shallow ocean
// 3 = coastal lush lowland, 4 = temperate plains, 5 = deep boreal/pine forest
// 6 = tropical rainforest, 7 = golden desert, 8 = warm arid/savanna
// 9 = rocky highlands, 10 = alpine granite, 11 = snow & glacier ice
export const BIOME_COLORS: Record<number, number> = {
  0: 0x092246, // Deep ocean
  1: 0x0e376b, // Mid ocean
  2: 0x166494, // Coastal shelf turquoise-blue
  3: 0x4db369, // Coastal lowland grass
  4: 0x3b9959, // Temperate plains
  5: 0x246b47, // Boreal / dense forest
  6: 0x1b8548, // Tropical rainforest
  7: 0xdcb872, // Golden desert sand
  8: 0xb2a357, // Savanna / steppe
  9: 0x857f6e, // Rocky highland / plateau
  10: 0x6f7c8c, // Alpine mountain stone
  11: 0xedf4fc, // Snow caps & polar ice
};

function hash2(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number): number {
  return (
    valueNoise(x, y) * 0.52 +
    valueNoise(x * 2.15 + 7.3, y * 2.15 + 1.9) * 0.31 +
    valueNoise(x * 4.4 + 13.1, y * 4.4 + 5.7) * 0.17
  );
}

interface MountainRange {
  lat: number;
  lon: number;
  radLat: number;
  radLon: number;
  strength: number;
}

const MAJOR_MOUNTAINS: MountainRange[] = [
  // Himalayas & Tibetan Plateau
  { lat: 31.5, lon: 86, radLat: 6.5, radLon: 15, strength: 4.5 },
  { lat: 28.2, lon: 85, radLat: 3.6, radLon: 10, strength: 5.0 },
  { lat: 35.5, lon: 75, radLat: 3.5, radLon: 6, strength: 4.2 },
  // Andes
  { lat: -14, lon: -71, radLat: 14, radLon: 3.8, strength: 4.2 },
  { lat: -35, lon: -70, radLat: 14, radLon: 3.2, strength: 3.8 },
  { lat: 3, lon: -76, radLat: 8, radLon: 3.5, strength: 3.3 },
  // Rockies & Alaska Range
  { lat: 46, lon: -112, radLat: 14, radLon: 6.2, strength: 3.6 },
  { lat: 62, lon: -146, radLat: 6, radLon: 10, strength: 3.5 },
  // Alps, Pyrenees & Carpathians
  { lat: 46.4, lon: 10.2, radLat: 2.3, radLon: 5.8, strength: 3.6 },
  { lat: 42.7, lon: 0.8, radLat: 1.4, radLon: 3.0, strength: 2.5 },
  // Caucasus & Zagros
  { lat: 42.5, lon: 44, radLat: 2.6, radLon: 5.5, strength: 3.3 },
  { lat: 33.5, lon: 49.5, radLat: 5.0, radLon: 7.5, strength: 2.6 },
  // Ethiopian Highlands & East African Rift
  { lat: 9.2, lon: 39, radLat: 5.0, radLon: 4.2, strength: 3.1 },
  { lat: -3.1, lon: 37.3, radLat: 4.2, radLon: 3.2, strength: 2.7 },
  // Urals & Siberian Ranges
  { lat: 60, lon: 60, radLat: 10, radLon: 2.8, strength: 2.2 },
  { lat: 53, lon: 102, radLat: 7, radLon: 15, strength: 2.6 },
  // Japanese Alps / Mount Fuji
  { lat: 36.2, lon: 138.2, radLat: 2.6, radLon: 2.2, strength: 2.8 },
  // Atlas Mountains
  { lat: 31.8, lon: -5.5, radLat: 2.5, radLon: 7.0, strength: 2.5 },
  // Western Ghats (India)
  { lat: 14.5, lon: 75.5, radLat: 6.0, radLon: 1.8, strength: 1.8 },
  // New Zealand Southern Alps
  { lat: -43.5, lon: 170.5, radLat: 3.2, radLon: 2.2, strength: 3.0 },
  // Scandinavian Mountains
  { lat: 63.5, lon: 11.5, radLat: 6.5, radLon: 4.5, strength: 2.5 },
  // Greenland Ice Dome
  { lat: 72.5, lon: -42, radLat: 11, radLon: 14, strength: 2.8 },
];

function computeMountainBoost(lat: number, lon: number): number {
  let boost = 0;
  for (let i = 0; i < MAJOR_MOUNTAINS.length; i++) {
    const m = MAJOR_MOUNTAINS[i];
    const dLat = (lat - m.lat) / m.radLat;
    const dLon = (lon - m.lon) / m.radLon;
    const d2 = dLat * dLat + dLon * dLon;
    if (d2 < 2.4) {
      const falloff = Math.exp(-d2 * 1.45) * m.strength;
      if (falloff > boost) boost = falloff;
    }
  }
  return boost;
}

function ringCrossesAntimeridian(ring: [number, number][]): boolean {
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    if (Math.abs(ring[i][0] - ring[j][0]) > 180) return true;
  }
  return false;
}

// Unwrap a non-polar ring crossing the ±180° antimeridian (e.g., Russia mainland, Wrangel Is., Fiji)
// into a continuous simple polygon in extended longitude space. Returns null for pole-encircling rings.
function unwrapAntimeridianRing(ring: [number, number][]): [number, number][] | null {
  if (ring.length < 3) return null;
  if (!ringCrossesAntimeridian(ring)) return ring;

  const unwrapped: [number, number][] = new Array(ring.length);
  unwrapped[0] = [ring[0][0], ring[0][1]];
  for (let i = 1; i < ring.length; i++) {
    let lon = ring[i][0];
    const prevLon = unwrapped[i - 1][0];
    while (lon - prevLon > 180) lon -= 360;
    while (lon - prevLon < -180) lon += 360;
    unwrapped[i] = [lon, ring[i][1]];
  }

  // If end longitude does not close within 180° of start, the ring wraps 360° around a pole (e.g., Antarctica)
  if (Math.abs(unwrapped[unwrapped.length - 1][0] - unwrapped[0][0]) > 180) {
    return null;
  }
  return unwrapped;
}

function pointInSimpleRing(lon: number, lat: number, ring: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function pointInRing(lon: number, lat: number, ring: [number, number][]): boolean {
  if (!ringCrossesAntimeridian(ring)) {
    return pointInSimpleRing(lon, lat, ring);
  }
  const unwrapped = unwrapAntimeridianRing(ring);
  if (!unwrapped) return false;
  return (
    pointInSimpleRing(lon, lat, unwrapped) ||
    pointInSimpleRing(lon + 360, lat, unwrapped) ||
    pointInSimpleRing(lon - 360, lat, unwrapped)
  );
}

function pointInPolygon(lon: number, lat: number, rings: [number, number][][]): boolean {
  if (!rings.length || !pointInRing(lon, lat, rings[0])) return false;
  for (let h = 1; h < rings.length; h++) {
    if (pointInRing(lon, lat, rings[h])) return false;
  }
  return true;
}

function pointInMultiPolygon(lon: number, lat: number, polygons: [number, number][][][]): boolean {
  for (let p = 0; p < polygons.length; p++) {
    if (pointInPolygon(lon, lat, polygons[p])) return true;
  }
  return false;
}

// Fast scanline rasterizer for a polygon (outer ring + holes via even-odd rule),
// with exact ±180° antimeridian unwrapping so Russia & Fiji rasterize completely.
function rasterizePolygonScanline(
  rings: [number, number][][],
  countryGridId: number,
  grid: Uint16Array,
  gridWidth: number,
  gridHeight: number
) {
  const rawOuter = rings[0];
  if (!rawOuter || rawOuter.length < 3) return;

  const unwrappedRings: [number, number][][] = [];
  const outer = unwrapAntimeridianRing(rawOuter);
  if (!outer) return;
  unwrappedRings.push(outer);

  let pMinLon = Infinity;
  let pMaxLon = -Infinity;
  let pMinLat = 90;
  let pMaxLat = -90;
  for (let i = 0; i < outer.length; i++) {
    const lon = outer[i][0];
    const lat = outer[i][1];
    if (lon < pMinLon) pMinLon = lon;
    if (lon > pMaxLon) pMaxLon = lon;
    if (lat < pMinLat) pMinLat = lat;
    if (lat > pMaxLat) pMaxLat = lat;
  }
  if (pMaxLon - pMinLon > 320) return;

  // Align any hole rings into the same unwrapped longitude frame as the outer ring
  const outerMidLon = (pMinLon + pMaxLon) * 0.5;
  for (let r = 1; r < rings.length; r++) {
    const hole = unwrapAntimeridianRing(rings[r]);
    if (!hole) continue;
    let shift = 0;
    const hLon0 = hole[0][0];
    if (hLon0 - outerMidLon > 180) shift = -360;
    else if (hLon0 - outerMidLon < -180) shift = 360;
    if (shift !== 0) {
      unwrappedRings.push(hole.map(([lx, ly]) => [lx + shift, ly]));
    } else {
      unwrappedRings.push(hole);
    }
  }

  const yStart = Math.max(0, Math.floor(((90 - pMaxLat) / 180) * gridHeight));
  const yEnd = Math.min(gridHeight - 1, Math.ceil(((90 - pMinLat) / 180) * gridHeight));
  const intersections: number[] = [];

  for (let y = yStart; y <= yEnd; y++) {
    const lat = 90 - ((y + 0.5) / gridHeight) * 180;
    intersections.length = 0;

    for (let r = 0; r < unwrappedRings.length; r++) {
      const ring = unwrappedRings[r];
      const len = ring.length;
      for (let i = 0, j = len - 1; i < len; j = i++) {
        const x1 = ring[i][0];
        const y1 = ring[i][1];
        const x2 = ring[j][0];
        const y2 = ring[j][1];
        if ((y1 > lat) !== (y2 > lat)) {
          const xInt = x1 + ((lat - y1) * (x2 - x1)) / (y2 - y1);
          intersections.push(xInt);
        }
      }
    }

    if (intersections.length < 2) continue;
    intersections.sort((a, b) => a - b);

    const rowOffset = y * gridWidth;
    for (let k = 0; k + 1 < intersections.length; k += 2) {
      const lonA = intersections[k];
      const lonB = intersections[k + 1];
      const xStart = Math.floor(((lonA + 180) / 360) * gridWidth);
      const xEnd = Math.floor(((lonB + 180) / 360) * gridWidth);
      for (let x = xStart; x <= xEnd; x++) {
        const wx = ((x % gridWidth) + gridWidth) % gridWidth;
        if (grid[rowOffset + wx] === 0) {
          grid[rowOffset + wx] = countryGridId;
        }
      }
    }
  }
}

let cachedWorldData: WorldGeographyData | null = null;

export function getWorldGeographyData(): WorldGeographyData {
  if (cachedWorldData) return cachedWorldData;

  const topology = countriesAtlas as unknown as Topology<{
    countries: GeometryCollection<{ name: string }>;
  }>;
  const geo = topojson.feature(topology, topology.objects.countries);

  const countries = new Map<string, CountryGeometryRecord>();
  const countryList: CountryGeometryRecord[] = [];
  const indexToId: string[] = ['']; // 0 reserved for ocean

  for (const feat of geo.features) {
    const rawId = feat.id !== undefined ? String(feat.id).padStart(3, '0') : '';
    const atlasName = feat.properties?.name || 'Unknown';
    if (!rawId || !feat.geometry) continue;

    let polygons: [number, number][][][] = [];
    if (feat.geometry.type === 'Polygon') {
      polygons = [feat.geometry.coordinates as [number, number][][]];
    } else if (feat.geometry.type === 'MultiPolygon') {
      polygons = feat.geometry.coordinates as [number, number][][][];
    }

    let minLon = 180;
    let maxLon = -180;
    let minLat = 90;
    let maxLat = -90;
    let bestRingArea = -1;
    let centroidLon = 0;
    let centroidLat = 0;

    for (const poly of polygons) {
      const outer = poly[0];
      if (!outer || outer.length < 3) continue;
      let rMinLon = 180;
      let rMaxLon = -180;
      let rMinLat = 90;
      let rMaxLat = -90;
      let sumLon = 0;
      let sumLat = 0;
      for (const [lon, lat] of outer) {
        if (lon < minLon) minLon = lon;
        if (lon > maxLon) maxLon = lon;
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
        if (lon < rMinLon) rMinLon = lon;
        if (lon > rMaxLon) rMaxLon = lon;
        if (lat < rMinLat) rMinLat = lat;
        if (lat > rMaxLat) rMaxLat = lat;
        sumLon += lon;
        sumLat += lat;
      }
      const approxArea = (rMaxLon - rMinLon) * (rMaxLat - rMinLat);
      if (approxArea > bestRingArea && rMaxLon - rMinLon < 250) {
        bestRingArea = approxArea;
        centroidLon = sumLon / outer.length;
        centroidLat = sumLat / outer.length;
      }
    }

    const meta =
      COUNTRIES_META[rawId] ||
      buildFallbackCountryMeta(rawId, atlasName, centroidLat, centroidLon);

    const record: CountryGeometryRecord = {
      id: rawId,
      atlasName,
      meta,
      polygons,
      bbox: { minLon, maxLon, minLat, maxLat },
      centroidLat: meta.focusLat,
      centroidLon: meta.focusLon,
    };

    countries.set(rawId, record);
    countryList.push(record);
    indexToId.push(rawId);
  }

  // High-resolution 1080 x 540 (0.33 deg) equirectangular lookup grid for crisp micro-voxel terrain
  const gridWidth = 1080;
  const gridHeight = 540;
  const countryGrid = new Uint16Array(gridWidth * gridHeight);

  for (let idx = 0; idx < countryList.length; idx++) {
    const rec = countryList[idx];
    const countryGridId = idx + 1;

    // Clean Antarctic polar cap below -66° (avoids antimeridian wrap artifacts)
    if (rec.id === '010' || rec.atlasName === 'Antarctica') {
      for (let y = 0; y < gridHeight; y++) {
        const lat = 90 - ((y + 0.5) / gridHeight) * 180;
        if (lat > -64.0) continue;
        const rowOffset = y * gridWidth;
        for (let x = 0; x < gridWidth; x++) {
          const lon = ((x + 0.5) / gridWidth) * 360 - 180;
          const peninsula = Math.exp(-Math.pow((lon + 60) / 14, 2)) * 5.2;
          const rossEmbayment = Math.exp(-Math.pow((lon - 175) / 22, 2)) * 5.0;
          const coastLat = -69.5 + peninsula - rossEmbayment + Math.sin(lon * 0.08) * 1.6;
          if (lat < coastLat) {
            countryGrid[rowOffset + x] = countryGridId;
          }
        }
      }
      continue;
    }

    for (const poly of rec.polygons) {
      rasterizePolygonScanline(poly, countryGridId, countryGrid, gridWidth, gridHeight);
    }
  }

  // Compute refined 9-level stepped elevation & rich biomes
  const elevationGrid = new Uint8Array(gridWidth * gridHeight);
  const biomeGrid = new Uint8Array(gridWidth * gridHeight);

  for (let y = 0; y < gridHeight; y++) {
    const lat = 90 - ((y + 0.5) / gridHeight) * 180;
    const absLat = Math.abs(lat);
    const rowOffset = y * gridWidth;

    for (let x = 0; x < gridWidth; x++) {
      const lon = ((x + 0.5) / gridWidth) * 360 - 180;
      const cellIdx = rowOffset + x;
      const cId = countryGrid[cellIdx];

      if (cId === 0) {
        // Multi-ring coastal shelf check for sleek ocean bathymetry
        let nearCoast = false;
        let midShelf = false;
        for (let dy = -5; dy <= 5 && !nearCoast; dy += 2) {
          const ny = Math.min(gridHeight - 1, Math.max(0, y + dy));
          const nRow = ny * gridWidth;
          for (let dx = -5; dx <= 5; dx += 2) {
            const nx = (x + dx + gridWidth) % gridWidth;
            if (countryGrid[nRow + nx] !== 0) {
              const d = Math.max(Math.abs(dx), Math.abs(dy));
              if (d <= 2) nearCoast = true;
              else midShelf = true;
            }
          }
        }
        elevationGrid[cellIdx] = nearCoast ? 2 : midShelf ? 1 : 0;
        biomeGrid[cellIdx] = nearCoast ? 2 : midShelf ? 1 : 0;
        continue;
      }

      // Check if land cell is directly on coastline for smooth stepped coastal lowlands
      let isCoastalLand = false;
      for (let dy = -1; dy <= 1 && !isCoastalLand; dy++) {
        const ny = Math.min(gridHeight - 1, Math.max(0, y + dy));
        for (let dx = -1; dx <= 1; dx++) {
          const nx = (x + dx + gridWidth) % gridWidth;
          if (countryGrid[ny * gridWidth + nx] === 0) {
            isCoastalLand = true;
            break;
          }
        }
      }

      // Fine stepped land elevation: 3 (coastal lowland) .. 8 (high snow peak)
      const n = fbm((lon + 180) * 0.12, (lat + 90) * 0.12);
      const mBoost = computeMountainBoost(lat, lon);
      const rawElev = (isCoastalLand ? 3.05 : 3.45) + n * 1.9 + mBoost;
      const elev = Math.min(8, Math.max(3, Math.round(rawElev)));
      elevationGrid[cellIdx] = elev;

      // Rich biome selection
      const moisture = fbm((lon + 240) * 0.065, (lat + 120) * 0.065);
      const isSaharaArabia = lat > 14 && lat < 33 && lon > -17 && lon < 62;
      const isOutback = lat < -18 && lat > -31 && lon > 116 && lon < 141;
      const isGobi = lat > 37 && lat < 46 && lon > 82 && lon < 112;
      const isSouthWestUS = lat > 26 && lat < 38 && lon > -118 && lon < -104;

      if (absLat > 66.5 || elev >= 8 || (absLat > 54 && elev >= 7)) {
        biomeGrid[cellIdx] = 11; // Snow & Polar ice
      } else if (elev >= 7) {
        biomeGrid[cellIdx] = 10; // Alpine granite
      } else if (elev === 6 && mBoost > 1.2) {
        biomeGrid[cellIdx] = 9; // Rocky highland / plateau
      } else if (
        (isSaharaArabia || isOutback || isGobi || isSouthWestUS) &&
        moisture < 0.72
      ) {
        biomeGrid[cellIdx] = 7; // Desert sand
      } else if (absLat < 16 && moisture > 0.42) {
        biomeGrid[cellIdx] = 6; // Tropical rainforest
      } else if (absLat < 26 && moisture <= 0.46) {
        biomeGrid[cellIdx] = 8; // Savanna / warm dryland
      } else if (absLat > 49 || moisture > 0.56) {
        biomeGrid[cellIdx] = 5; // Boreal / deep forest
      } else if (elev === 3) {
        biomeGrid[cellIdx] = 3; // Lush coastal lowland
      } else {
        biomeGrid[cellIdx] = 4; // Temperate plains
      }
    }
  }

  interface StatePartitionGrid {
    minLat: number;
    maxLat: number;
    minLon: number;
    maxLon: number;
    dLat: number;
    dLon: number;
    cols: number;
    rows: number;
    cellState: Int16Array;
    allSegments: [number, number, number, number][];
    perStateSegments: Map<string, [number, number, number, number][]>;
  }

  const statePartitionCache = new Map<string, StatePartitionGrid | null>();

  const lookupCountryAt = (lat: number, lon: number): string | null => {
    const x = Math.min(gridWidth - 1, Math.max(0, Math.floor(((lon + 180) / 360) * gridWidth)));
    const y = Math.min(gridHeight - 1, Math.max(0, Math.floor(((90 - lat) / 180) * gridHeight)));
    const idx = countryGrid[y * gridWidth + x];
    return idx > 0 ? indexToId[idx] : null;
  };

  const isPointInCountry = (countryId: string, lat: number, lon: number): boolean => {
    const rec = countries.get(countryId);
    if (!rec) return false;
    if (rec.polygons.length > 0) {
      if (
        lat < rec.bbox.minLat - 0.05 ||
        lat > rec.bbox.maxLat + 0.05
      ) {
        return false;
      }
      if (pointInMultiPolygon(lon, lat, rec.polygons)) return true;
    }
    return lookupCountryAt(lat, lon) === countryId;
  };

  const getOrBuildStatePartition = (countryId: string): StatePartitionGrid | null => {
    if (statePartitionCache.has(countryId)) {
      return statePartitionCache.get(countryId)!;
    }
    const rec = countries.get(countryId);
    if (!rec || rec.meta.states.length < 2) {
      statePartitionCache.set(countryId, null);
      return null;
    }

    const states = rec.meta.states;
    let minLat = 90;
    let maxLat = -90;
    let minLon = 180;
    let maxLon = -180;
    for (const st of states) {
      if (st.lat < minLat) minLat = st.lat;
      if (st.lat > maxLat) maxLat = st.lat;
      if (st.lon < minLon) minLon = st.lon;
      if (st.lon > maxLon) maxLon = st.lon;
    }
    const padLat = Math.max(4.5, (maxLat - minLat) * 0.35);
    const padLon = Math.max(5.5, (maxLon - minLon) * 0.35);
    minLat = Math.max(-85, minLat - padLat);
    maxLat = Math.min(85, maxLat + padLat);
    minLon = Math.max(-179.5, minLon - padLon);
    maxLon = Math.min(179.5, maxLon + padLon);

    const cols = 108;
    const rows = 108;
    const cellState = new Int16Array(cols * rows).fill(-1);
    const dLat = (maxLat - minLat) / rows;
    const dLon = (maxLon - minLon) / cols;
    const cosMid = Math.cos(((minLat + maxLat) * 0.5 * Math.PI) / 180);

    for (let r = 0; r < rows; r++) {
      const lat = minLat + (r + 0.5) * dLat;
      for (let c = 0; c < cols; c++) {
        const lon = minLon + (c + 0.5) * dLon;
        if (lookupCountryAt(lat, lon) !== countryId && !pointInMultiPolygon(lon, lat, rec.polygons)) {
          continue;
        }

        // Gentle organic warp so state borders look geographic while preserving small states like Goa
        const warpLat = (fbm(lon * 0.42 + 3.1, lat * 0.42 + 1.7) - 0.5) * 0.85;
        const warpLon = (fbm(lon * 0.42 + 9.4, lat * 0.42 + 6.2) - 0.5) * 0.95;
        const wLat = lat + warpLat;
        const wLon = lon + warpLon;

        let bestIdx = 0;
        let bestDist = Infinity;
        for (let s = 0; s < states.length; s++) {
          const dy = wLat - states[s].lat;
          const dx = (wLon - states[s].lon) * cosMid;
          const dist = dx * dx + dy * dy;
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = s;
          }
        }
        cellState[r * cols + c] = bestIdx;
      }
    }

    const allSegments: [number, number, number, number][] = [];
    const perStateSegments = new Map<string, [number, number, number, number][]>();
    for (const st of states) perStateSegments.set(st.name, []);

    const pushStateSeg = (stateIdx: number, seg: [number, number, number, number]) => {
      if (stateIdx < 0) return;
      const arr = perStateSegments.get(states[stateIdx].name);
      if (arr) arr.push(seg);
    };

    for (let r = 0; r < rows; r++) {
      const latCenter = minLat + (r + 0.5) * dLat;
      const latEdgeTop = minLat + (r + 1) * dLat;
      const latEdgeBot = minLat + r * dLat;

      for (let c = 0; c < cols; c++) {
        const cur = cellState[r * cols + c];
        const lonCenter = minLon + (c + 0.5) * dLon;
        const lonEdgeRight = minLon + (c + 1) * dLon;
        const lonEdgeLeft = minLon + c * dLon;

        // Right neighbor edge
        if (c < cols - 1) {
          const right = cellState[r * cols + c + 1];
          if (cur !== right) {
            const seg: [number, number, number, number] = [
              latCenter - dLat * 0.5,
              lonEdgeRight,
              latCenter + dLat * 0.5,
              lonEdgeRight,
            ];
            if (cur >= 0 && right >= 0) allSegments.push(seg);
            if (cur >= 0) pushStateSeg(cur, seg);
            if (right >= 0) pushStateSeg(right, seg);
          }
        } else if (cur >= 0) {
          pushStateSeg(cur, [latCenter - dLat * 0.5, lonEdgeRight, latCenter + dLat * 0.5, lonEdgeRight]);
        }

        // Left outer edge for single state highlight
        if (c === 0 && cur >= 0) {
          pushStateSeg(cur, [latCenter - dLat * 0.5, lonEdgeLeft, latCenter + dLat * 0.5, lonEdgeLeft]);
        }

        // Up/Down neighbor edge
        if (r < rows - 1) {
          const up = cellState[(r + 1) * cols + c];
          if (cur !== up) {
            const seg: [number, number, number, number] = [
              latEdgeTop,
              lonCenter - dLon * 0.5,
              latEdgeTop,
              lonCenter + dLon * 0.5,
            ];
            if (cur >= 0 && up >= 0) allSegments.push(seg);
            if (cur >= 0) pushStateSeg(cur, seg);
            if (up >= 0) pushStateSeg(up, seg);
          }
        } else if (cur >= 0) {
          pushStateSeg(cur, [latEdgeTop, lonCenter - dLon * 0.5, latEdgeTop, lonCenter + dLon * 0.5]);
        }

        if (r === 0 && cur >= 0) {
          pushStateSeg(cur, [latEdgeBot, lonCenter - dLon * 0.5, latEdgeBot, lonCenter + dLon * 0.5]);
        }
      }
    }

    const partition: StatePartitionGrid = {
      minLat,
      maxLat,
      minLon,
      maxLon,
      dLat,
      dLon,
      cols,
      rows,
      cellState,
      allSegments,
      perStateSegments,
    };
    statePartitionCache.set(countryId, partition);
    return partition;
  };

  const lookupStateAt = (
    countryId: string,
    lat: number,
    lon: number
  ): { name: string; lat: number; lon: number } | null => {
    const rec = countries.get(countryId);
    if (!rec || rec.meta.states.length === 0) return null;
    if (rec.meta.states.length === 1) return rec.meta.states[0];

    const part = getOrBuildStatePartition(countryId);
    if (part) {
      const r = Math.floor((lat - part.minLat) / part.dLat);
      const c = Math.floor((lon - part.minLon) / part.dLon);
      if (r >= 0 && r < part.rows && c >= 0 && c < part.cols) {
        const sIdx = part.cellState[r * part.cols + c];
        if (sIdx >= 0 && sIdx < rec.meta.states.length) {
          return rec.meta.states[sIdx];
        }
      }
    }

    // Nearest state fallback if right on an island or coastline pixel
    const cosLat = Math.cos((lat * Math.PI) / 180);
    let best = rec.meta.states[0];
    let bestD = Infinity;
    for (const st of rec.meta.states) {
      const dy = lat - st.lat;
      const dx = (lon - st.lon) * cosLat;
      const d = dx * dx + dy * dy;
      if (d < bestD) {
        bestD = d;
        best = st;
      }
    }
    return best;
  };

  const getStateBorderSegments = (countryId: string): [number, number, number, number][] => {
    const part = getOrBuildStatePartition(countryId);
    return part ? part.allSegments : [];
  };

  const getSingleStateBorderSegments = (
    countryId: string,
    stateName: string
  ): [number, number, number, number][] => {
    const part = getOrBuildStatePartition(countryId);
    if (!part) return [];
    return part.perStateSegments.get(stateName) ?? [];
  };

  cachedWorldData = {
    countries,
    countryList,
    indexToId,
    gridWidth,
    gridHeight,
    countryGrid,
    elevationGrid,
    biomeGrid,
    lookupCountryAt,
    isPointInCountry,
    lookupStateAt,
    getStateBorderSegments,
    getSingleStateBorderSegments,
  };

  return cachedWorldData;
}

export const OCEAN_SHIPPING_LANES: [number, number][][] = [
  [
    [40.2, -68],
    [42.5, -52],
    [45.5, -34],
    [48.2, -14],
    [44.0, -20],
    [35.0, -40],
    [34.5, -60],
  ],
  [
    [-12, -26],
    [-22, -24],
    [-33, -18],
    [-34, 4],
    [-20, 4],
    [-8, -12],
  ],
  [
    [12, 56],
    [6, 68],
    [-4, 78],
    [-16, 92],
    [-25, 102],
    [-28, 82],
    [-16, 64],
    [-2, 54],
  ],
  [
    [34, 150],
    [40, 172],
    [41, -162],
    [36, -138],
    [25, -145],
    [22, -172],
    [24, 162],
  ],
  [
    [-22, 168],
    [-32, -172],
    [-36, -142],
    [-28, -110],
    [-16, -124],
    [-14, -158],
  ],
  [
    [36.5, -2],
    [38.5, 5],
    [37.5, 12],
    [34.8, 18],
    [34.2, 26],
    [35.2, 20],
    [36.5, 10],
  ],
];
