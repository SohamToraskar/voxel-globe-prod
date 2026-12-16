/**
 * Central place for HOW XP is earned. Everything that displays XP or rank reads from here,
 * so adding a new XP source (e.g. forum activity) never requires touching UI math.
 *
 *  - Badge XP and quest-completion XP are DERIVED from collected monuments (always consistent).
 *  - Everything else (forum posts, upvotes, ...) lives in the XP ledger (see ./xpLedger.ts).
 */
export type XpSourceId =
  | 'forum_post'
  | 'forum_first_country_post'
  | 'forum_comment'
  | 'upvote_received'
  | 'forum_helpful_voter'
  | 'forum_join_community'
  | 'landmark_review'
  | 'accepted_answer'
  | 'daily_visit'
  | 'quiz_where'
  | 'quiz_silhouette'
  | 'quiz_flags'
  | 'quiz_achievement';

export interface XpSourceDef {
  id: XpSourceId;
  label: string;
  description: string;
  /** XP granted per award (for variable awards this is the per-award maximum) */
  xp: number;
  /** Max XP this source can grant per local day (anti-spam); undefined = unlimited */
  dailyCap?: number;
  /** Shown as "Coming soon" in the UI until the feature ships */
  comingSoon?: boolean;
}

export const XP_SOURCES: XpSourceDef[] = [
  {
    id: 'forum_post',
    label: 'Publish a G/ post',
    description: 'Post a sighting, travel tip, or question (max 3 posts/day).',
    xp: 25,
    dailyCap: 75,
  },
  {
    id: 'forum_first_country_post',
    label: 'Country Pioneer bonus',
    description: 'Be the first explorer to post in an empty G/<Country>.',
    xp: 40,
    dailyCap: 200,
  },
  {
    id: 'forum_comment',
    label: 'Reply in a thread',
    description: 'Add a helpful comment or nested reply in any G/ thread.',
    xp: 8,
    dailyCap: 80,
  },
  {
    id: 'upvote_received',
    label: 'Receive an upvote',
    description: 'Your post or reply is upvoted by another explorer.',
    xp: 5,
    dailyCap: 150,
  },
  {
    id: 'forum_helpful_voter',
    label: 'Curate with upvotes',
    description: 'Upvote quality posts & replies from fellow explorers.',
    xp: 2,
    dailyCap: 20,
  },
  {
    id: 'forum_join_community',
    label: 'Join a G/ community',
    description: 'Join a country’s G/ community for the first time.',
    xp: 10,
    dailyCap: 50,
  },
  {
    id: 'landmark_review',
    label: 'Review a collected landmark',
    description: 'Rate (out of 5 voxel cubes) and review a landmark whose badge you collected.',
    xp: 20,
    dailyCap: 100,
  },
  {
    id: 'accepted_answer',
    label: 'Best Answer awarded',
    description: 'OP marks your reply as the Best Answer in a thread.',
    xp: 60,
    dailyCap: 240,
  },
  {
    id: 'daily_visit',
    label: 'Daily check-in',
    description: 'Open the globe once a day while signed in.',
    xp: 10,
    dailyCap: 10,
  },
  {
    id: 'quiz_where',
    label: 'Where in the World? game',
    description: 'Finish a round set. XP scales with your score.',
    xp: 150,
    dailyCap: 450,
  },
  {
    id: 'quiz_silhouette',
    label: 'Silhouette Rush game',
    description: 'Finish a 60-second rush. XP scales with your score.',
    xp: 150,
    dailyCap: 450,
  },
  {
    id: 'quiz_flags',
    label: 'Flag & Capital Sprint game',
    description: 'Finish a sprint. XP scales with your score.',
    xp: 150,
    dailyCap: 450,
  },
  {
    id: 'quiz_achievement',
    label: 'Quiz achievement unlocked',
    description: 'One-time bonus for each quiz achievement.',
    xp: 100,
  },
];

export const XP_SOURCES_BY_ID: Record<XpSourceId, XpSourceDef> = XP_SOURCES.reduce(
  (acc, s) => {
    acc[s.id] = s;
    return acc;
  },
  {} as Record<XpSourceId, XpSourceDef>
);
