export type NavTab = 'explore' | 'index' | 'quests' | 'community' | 'quiz';

export interface StateSubdivision {
  name: string;
  lat: number;
  lon: number;
}

export interface CountryMeta {
  id: string; // ISO numeric string matching world-atlas (e.g., "250" for France)
  iso2: string;
  name: string;
  flag: string;
  capital: string;
  region: string;
  stateCount: number;
  stateLabel: string; // e.g. "States", "Regions", "Provinces", "Prefectures"
  states: StateSubdivision[];
  neighbors: string[]; // ISO numeric IDs of neighboring / nearby countries
  population: string;
  areaKm2: string;
  focusLat: number;
  focusLon: number;
  focusDistance?: number;
}

export interface MonumentCallout {
  label: string;
  detail: string;
  offset: [number, number, number];
}

export interface MonumentData {
  id: string;
  name: string;
  countryId: string;
  countryName: string;
  countryFlag: string;
  city: string;
  region: string;
  lat: number;
  lon: number;
  yearBuilt: string;
  height: string;
  architecturalStyle: string;
  unesco: boolean;
  category:
    | 'Tower'
    | 'Palace & Temple'
    | 'Ancient Wonder'
    | 'Bridge & Gate'
    | 'Modern Icon'
    | 'Monument'
    | 'Nature & Beach';
  summary: string;
  facts: string[];
  audioTranscript: string;
  badgeName: string;
  badgeColor: string;
  modelType: string;
  callouts: MonumentCallout[];
}

export interface GlobeSettings {
  showStateBorders: boolean;
  autoRotate: boolean;
  showGrid: boolean;
  nightMode: boolean;
  realtimeSun: boolean;
  showISS: boolean;
}

export type GraphicsQuality = 'low' | 'balanced' | 'ultra';

export interface GlobeTelemetry {
  /** Globe point under the mouse cursor (null when off-globe / touch). */
  cursor: { lat: number; lon: number } | null;
  /** Sub-camera point: the spot at the center of the view. */
  center: { lat: number; lon: number };
  /** Camera height above the surface in km. */
  altitudeKm: number;
}

export interface ISSTelemetry {
  lat: number;
  lon: number;
  altitudeKm: number;
  velocityKmh: number;
  visibility: 'daylight' | 'eclipsed';
  source: 'live' | 'orbital-model';
  overLabel: string;
  overFlag: string;
  overCountryId: string | null;
  timestamp: number;
  screenX: number;
  screenY: number;
  visibleOnScreen: boolean;
}

export interface ProjectedPin {
  monumentId: string;
  name: string;
  city: string;
  region: string;
  category: MonumentData['category'];
  x: number;
  y: number;
  visible: boolean;
  distance: number;
}

export interface HoveredCountryInfo {
  mode: 'country' | 'state';
  countryId: string;
  name: string; // Country name OR State name when mode === 'state'
  parentCountryName?: string;
  stateLabel?: string;
  flag: string;
  monumentCount: number;
  featuredMonumentName?: string;
  x: number;
  y: number;
}

export interface QuestDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  accentColor: string;
  targetMonumentIds: string[];
  rewardBadge: string;
  xp: number;
}

export interface CommunityPost {
  id: string;
  author: string;
  handle: string;
  avatarColor: string;
  initials: string;
  monumentId: string;
  monumentName: string;
  countryFlag: string;
  countryName: string;
  timestamp: string;
  note: string;
  likes: number;
  liked?: boolean;
  badgeEarned: string;
  isOwner?: boolean;
}

export interface ExplorerUser {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatarColor: string;
  avatarUrl?: string | null;
  hasGoogle?: boolean;
  homeFlag: string;
  initials: string;
  totalXp: number;
  unlockedCount: number;
  rank: number;
  createdAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  id?: string;
  name: string;
  handle: string;
  country: string;
  avatarColor?: string;
  badges: number;
  xp: number;
  isCurrentUser?: boolean;
}

export interface SearchResultItem {
  type: 'country' | 'state' | 'monument';
  id: string;
  title: string;
  subtitle: string;
  flag: string;
  countryId: string;
  monumentId?: string;
  modelType?: string;
  category?: MonumentData['category'];
  lat?: number;
  lon?: number;
}
