/**
 * Central place for HOW XP is earned. Everything that displays XP or rank reads from here,
 * so adding a new XP source (e.g. forum activity) never requires touching UI math.
 *
 *  - Badge XP and quest-completion XP are DERIVED from collected monuments (always consistent).
 *  - Everything else (forum posts, upvotes, ...) lives in the XP ledger (see ./xpLedger.ts).
 */
export type XpSourceId =
  | 'forum_post'
  | 'forum_comment'
  | 'upvote_received'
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
    label: 'Share a discovery post',
    description: 'Post a field note in the Explorer Community.',
    xp: 25,
    dailyCap: 100,
  },
  {
    id: 'forum_comment',
    label: 'Comment in a thread',
    description: 'Reply to another explorer in the forums.',
    xp: 8,
    dailyCap: 80,
    comingSoon: true,
  },
  {
    id: 'upvote_received',
    label: 'Receive an upvote',
    description: 'Your post or comment is upvoted by someone else.',
    xp: 5,
    dailyCap: 150,
  },
  {
    id: 'accepted_answer',
    label: 'Accepted answer',
    description: 'Your reply is marked as the best answer.',
    xp: 60,
    dailyCap: 240,
    comingSoon: true,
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
