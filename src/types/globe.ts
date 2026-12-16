import type { VoxelAvatarConfig } from '../data/voxelAvatar';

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

export type PostFlair =
  | 'Sighting'
  | 'Travel Tip'
  | 'Lore & History'
  | 'Question'
  | 'Milestone'
  | 'Itinerary'
  | 'General';

export type ForumSortMode = 'hot' | 'new' | 'top';

export interface CommunityPost {
  id: string;
  author: string;
  handle: string;
  avatarColor: string;
  avatarUrl?: string | null;
  avatarConfig?: VoxelAvatarConfig | null;
  initials: string;
  authorXp?: number;
  authorBadgeCount?: number;
  countryId: string; // 'world' or ISO numeric id like '356'
  communitySlug: string; // e.g. 'india', 'japan', 'world'
  title: string;
  flair: PostFlair | string;
  monumentId: string;
  monumentName: string;
  countryFlag: string;
  countryName: string;
  timestamp: string;
  createdAt?: string;
  editedAt?: string | null;
  note: string;
  likes: number;
  score: number;
  userVote: -1 | 0 | 1;
  liked?: boolean;
  commentCount: number;
  acceptedCommentId?: string | null;
  badgeEarned: string;
  isOwner?: boolean;
}

export interface CommunityComment {
  id: string;
  postId: string;
  parentId: string | null;
  author: string;
  handle: string;
  avatarColor: string;
  avatarUrl?: string | null;
  avatarConfig?: VoxelAvatarConfig | null;
  initials: string;
  authorXp?: number;
  body: string;
  score: number;
  userVote: -1 | 0 | 1;
  isDeleted: boolean;
  isOwner: boolean;
  isOp: boolean;
  isAccepted?: boolean;
  timestamp: string;
  createdAt?: string;
  editedAt?: string | null;
}

export interface ExplorerUser {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatarColor: string;
  avatarUrl?: string | null;
  avatarConfig?: VoxelAvatarConfig | null;
  hasGoogle?: boolean;
  hasPassword?: boolean;
  isAdmin?: boolean;
  homeFlag: string;
  bio?: string;
  onboardingCompleted?: boolean;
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
  avatarUrl?: string | null;
  avatarConfig?: VoxelAvatarConfig | null;
  badges: number;
  xp: number;
  isCurrentUser?: boolean;
}

export interface ExplorerProfilePost {
  id: string;
  countryId: string;
  communitySlug: string;
  title: string;
  flair: string;
  monumentId: string;
  monumentName: string;
  countryFlag: string;
  countryName: string;
  note: string;
  score: number;
  commentCount: number;
  hasAcceptedAnswer: boolean;
  timestamp: string;
  createdAt: string;
}

export interface ExplorerProfileComment {
  id: string;
  postId: string;
  postTitle: string;
  countryId: string;
  body: string;
  score: number;
  isAccepted: boolean;
  timestamp: string;
  createdAt: string;
}

export interface ExplorerProfileData {
  id: string;
  username: string;
  handle: string;
  displayName: string;
  bio: string;
  homeFlag: string;
  avatarColor: string;
  avatarUrl: string | null;
  avatarConfig?: VoxelAvatarConfig | null;
  initials: string;
  memberSince: string;
  isSelf: boolean;
  isAmbassador: boolean;
  globalRank: number | null;
  totalXp: number;
  badgeXp: number;
  questXp: number;
  extraXp: number;
  forumXp: number;
  forumXpBreakdown: {
    posts: number;
    pioneer: number;
    comments: number;
    upvotesReceived: number;
    acceptedAnswers: number;
    helpfulVotes: number;
    communitiesJoined: number;
    dailyVisits: number;
  };
  unlockedCount: number;
  karma: number;
  stats: {
    postCount: number;
    commentCount: number;
    acceptedAnswerCount: number;
    pioneerCount: number;
    joinedCommunitiesCount: number;
    countriesPostedCount: number;
  };
  joinedCommunities: string[];
  recentPosts: ExplorerProfilePost[];
  recentComments: ExplorerProfileComment[];
  recentXpEvents: { key: string; source: string; xp: number; ts: number }[];
  todayXpBySource?: Record<string, number>;
}

export interface LandmarkReview {
  id: string;
  monumentId: string;
  author: string;
  handle: string;
  homeFlag: string;
  avatarColor: string;
  avatarUrl?: string | null;
  avatarConfig?: VoxelAvatarConfig | null;
  initials: string;
  authorXp: number;
  rating: 1 | 2 | 3 | 4 | 5;
  body: string;
  score: number;
  userVote: -1 | 0 | 1;
  isOwner: boolean;
  timestamp: string;
  createdAt: string;
  editedAt?: string | null;
}

export interface LandmarkReviewsResponse {
  summary: {
    averageRating: number;
    totalCount: number;
    distribution: Record<1 | 2 | 3 | 4 | 5, number>;
  };
  userReviewId: string | null;
  reviews: LandmarkReview[];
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
