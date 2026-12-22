import pg from 'pg';

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 15,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
});

export interface QuizGameStats {
  highScore: number;
  bestStreak: number;
  gamesPlayed: number;
  totalCorrect: number;
  totalAnswered: number;
}

export interface QuizStatePayload {
  games: {
    where: QuizGameStats;
    silhouette: QuizGameStats;
    flags: QuizGameStats;
  };
  achievements: Record<string, number>;
}

export const EMPTY_QUIZ_STATE: QuizStatePayload = {
  games: {
    where: { highScore: 0, bestStreak: 0, gamesPlayed: 0, totalCorrect: 0, totalAnswered: 0 },
    silhouette: { highScore: 0, bestStreak: 0, gamesPlayed: 0, totalCorrect: 0, totalAnswered: 0 },
    flags: { highScore: 0, bestStreak: 0, gamesPlayed: 0, totalCorrect: 0, totalAnswered: 0 },
  },
  achievements: {},
};

const SEED_POSTS = [
  {
    authorName: 'Maya Lin',
    authorHandle: '@mayavoxels',
    avatarColor: '#38bdf8',
    initials: 'ML',
    countryId: '356',
    communitySlug: 'india',
    title: 'Taj Mahal under Night Lighting + Twilight Terminator looks unreal!',
    flair: 'Sighting',
    monumentId: 'taj-mahal',
    monumentName: 'Taj Mahal',
    countryFlag: '🇮🇳',
    countryName: 'India',
    badgeEarned: 'Marble Crown',
    note: 'Switched to Night Lighting while zoomed into Uttar Pradesh—the marble dome and glowing minarets against the twilight terminator look unreal! Also check out Hawa Mahal and Goa right after.',
    seedLikes: 42,
    minutesAgo: 45,
    seedComments: [
      {
        authorName: 'Kenji Sato',
        authorHandle: '@kenji3d',
        avatarColor: '#f43f5e',
        initials: 'KS',
        body: 'Try toggling Live Sun right around sunset IST — the warm rim light hits the four minarets perfectly!',
        seedScore: 11,
        minutesAgo: 28,
        replies: [
          {
            authorName: 'Maya Lin',
            authorHandle: '@mayavoxels',
            avatarColor: '#38bdf8',
            initials: 'ML',
            body: 'Just tried it in Ultra graphics mode and wow, that shadow angle is chef’s kiss.',
            seedScore: 7,
            minutesAgo: 15,
          },
        ],
      },
    ],
  },
  {
    authorName: 'Lucas Moreau',
    authorHandle: '@lucas_carto',
    avatarColor: '#f59e0b',
    initials: 'LM',
    countryId: '250',
    communitySlug: 'france',
    title: 'Best route to sweep the European Grand Tour quest in under 10 minutes',
    flair: 'Itinerary',
    monumentId: 'eiffel-tower',
    monumentName: 'Eiffel Tower',
    countryFlag: '🇫🇷',
    countryName: 'France',
    badgeEarned: 'Iron Lady Pioneer',
    note: 'Just finished the European Grand Tour! Hopping via the neighbor carousel from France to Italy to Greece is super smooth. Start at Paris, grab Mont-Saint-Michel and Carcassonne, then hop straight to Rome.',
    seedLikes: 29,
    minutesAgo: 120,
    seedComments: [
      {
        authorName: 'Elena Vance',
        authorHandle: '@elenaworld',
        avatarColor: '#a855f7',
        initials: 'EV',
        body: 'The neighbor carousel is such a hidden gem for chaining quests without zooming all the way back out.',
        seedScore: 6,
        minutesAgo: 90,
        replies: [],
      },
    ],
  },
  {
    authorName: 'Kenji Sato',
    authorHandle: '@kenji3d',
    avatarColor: '#f43f5e',
    initials: 'KS',
    countryId: '392',
    communitySlug: 'japan',
    title: 'Fushimi Inari Torii in 3D Inspect Mode + Audio Guide appreciation',
    flair: 'Lore & History',
    monumentId: 'fushimi-inari',
    monumentName: 'Fushimi Inari Torii',
    countryFlag: '🇯🇵',
    countryName: 'Japan',
    badgeEarned: 'Vermilion Path',
    note: 'Loved the miniature vermilion torii gates in 3D Inspect Mode—and the audio guide narration while orbiting Kyoto! Hit the explode slider to see every voxel beam.',
    seedLikes: 37,
    minutesAgo: 210,
    seedComments: [],
  },
  {
    authorName: 'Elena Vance',
    authorHandle: '@elenaworld',
    avatarColor: '#a855f7',
    initials: 'EV',
    countryId: '604',
    communitySlug: 'peru',
    title: 'Stepped Andean voxel terrain makes Machu Picchu look like a real diorama',
    flair: 'Travel Tip',
    monumentId: 'machu-picchu',
    monumentName: 'Machu Picchu',
    countryFlag: '🇵🇪',
    countryName: 'Peru',
    badgeEarned: 'Andean Citadel',
    note: 'The stepped Andean voxel terrain around Peru makes Machu Picchu look like a miniature diorama perched on the ridge. Don’t miss Rainbow Mountain and Lake Titicaca nearby!',
    seedLikes: 51,
    minutesAgo: 360,
    seedComments: [],
  },
];

export async function initDatabase(): Promise<void> {
  await pool.query(`CREATE EXTENSION IF NOT EXISTS pgcrypto;`);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      username TEXT UNIQUE NOT NULL,
      display_name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT,
      google_id TEXT UNIQUE,
      avatar_url TEXT,
      avatar_color TEXT NOT NULL DEFAULT '#38bdf8',
      home_flag TEXT NOT NULL DEFAULT '🌍',
      unlocked_monuments JSONB NOT NULL DEFAULT '["eiffel-tower"]'::jsonb,
      quiz_state JSONB NOT NULL DEFAULT '${JSON.stringify(EMPTY_QUIZ_STATE)}'::jsonb,
      quest_xp INTEGER NOT NULL DEFAULT 0,
      extra_xp INTEGER NOT NULL DEFAULT 0,
      total_xp INTEGER NOT NULL DEFAULT 150,
      unlocked_count INTEGER NOT NULL DEFAULT 1,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_users_leaderboard
      ON users (total_xp DESC, unlocked_count DESC, created_at ASC);
  `);

  // Idempotent migrations for Google OAuth sign-in, Voxel Avatars & Explorer Profiles on existing databases
  await pool.query(`ALTER TABLE users ALTER COLUMN password_hash DROP NOT NULL;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS google_id TEXT;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url TEXT;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS bio TEXT NOT NULL DEFAULT '';`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_config JSONB;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN NOT NULL DEFAULT FALSE;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS daily_badge_day TEXT NOT NULL DEFAULT '';`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS daily_badge_count INTEGER NOT NULL DEFAULT 0;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS daily_badge_ids JSONB NOT NULL DEFAULT '[]'::jsonb;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS daily_post_day TEXT NOT NULL DEFAULT '';`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS daily_post_count INTEGER NOT NULL DEFAULT 0;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS is_banned BOOLEAN NOT NULL DEFAULT FALSE;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS banned_reason TEXT NOT NULL DEFAULT '';`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS banned_at TIMESTAMPTZ;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS muted_until TIMESTAMPTZ;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS last_seen_at TIMESTAMPTZ;`);
  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_users_google_id
      ON users (google_id)
      WHERE google_id IS NOT NULL;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TIMESTAMPTZ NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions (user_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions (expires_at);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS xp_events (
      id BIGSERIAL PRIMARY KEY,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      event_key TEXT NOT NULL,
      source TEXT NOT NULL,
      xp INTEGER NOT NULL CHECK (xp >= 0 AND xp <= 1000),
      ts BIGINT NOT NULL,
      UNIQUE (user_id, event_key)
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_xp_events_user_source_ts
      ON xp_events (user_id, source, ts DESC);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS community_posts (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id) ON DELETE SET NULL,
      author_name TEXT NOT NULL,
      author_handle TEXT NOT NULL,
      avatar_color TEXT NOT NULL DEFAULT '#38bdf8',
      avatar_url TEXT,
      initials TEXT NOT NULL,
      country_id TEXT NOT NULL DEFAULT 'world',
      community_slug TEXT NOT NULL DEFAULT 'world',
      title TEXT NOT NULL DEFAULT '',
      flair TEXT NOT NULL DEFAULT 'Sighting',
      monument_id TEXT NOT NULL DEFAULT '',
      monument_name TEXT NOT NULL DEFAULT '',
      country_flag TEXT NOT NULL DEFAULT '🌍',
      country_name TEXT NOT NULL DEFAULT 'World',
      badge_earned TEXT NOT NULL DEFAULT '',
      note TEXT NOT NULL,
      seed_likes INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // Idempotent migrations for G/ Reddit-style forum columns on existing databases
  await pool.query(`ALTER TABLE community_posts ADD COLUMN IF NOT EXISTS avatar_url TEXT;`);
  await pool.query(`ALTER TABLE community_posts ADD COLUMN IF NOT EXISTS country_id TEXT NOT NULL DEFAULT 'world';`);
  await pool.query(`ALTER TABLE community_posts ADD COLUMN IF NOT EXISTS community_slug TEXT NOT NULL DEFAULT 'world';`);
  await pool.query(`ALTER TABLE community_posts ADD COLUMN IF NOT EXISTS title TEXT NOT NULL DEFAULT '';`);
  await pool.query(`ALTER TABLE community_posts ADD COLUMN IF NOT EXISTS flair TEXT NOT NULL DEFAULT 'Sighting';`);
  await pool.query(`ALTER TABLE community_posts ADD COLUMN IF NOT EXISTS accepted_comment_id UUID;`);
  await pool.query(`ALTER TABLE community_posts ADD COLUMN IF NOT EXISTS edited_at TIMESTAMPTZ;`);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_community_posts_created
      ON community_posts (created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_community_posts_country_created
      ON community_posts (country_id, created_at DESC);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS community_post_likes (
      post_id UUID NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (post_id, user_id)
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS community_post_votes (
      post_id UUID NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      value SMALLINT NOT NULL CHECK (value IN (-1, 1)),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (post_id, user_id)
    );
  `);

  // Migrate any legacy likes into +1 votes idempotently
  await pool.query(`
    INSERT INTO community_post_votes (post_id, user_id, value, created_at)
    SELECT post_id, user_id, 1, created_at FROM community_post_likes
    ON CONFLICT (post_id, user_id) DO NOTHING;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS community_comments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      post_id UUID NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
      parent_id UUID REFERENCES community_comments(id) ON DELETE CASCADE,
      user_id UUID REFERENCES users(id) ON DELETE SET NULL,
      author_name TEXT NOT NULL,
      author_handle TEXT NOT NULL,
      avatar_color TEXT NOT NULL DEFAULT '#38bdf8',
      avatar_url TEXT,
      initials TEXT NOT NULL,
      body TEXT NOT NULL,
      seed_score INTEGER NOT NULL DEFAULT 0,
      is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_community_comments_post_created
      ON community_comments (post_id, created_at ASC);
  `);
  await pool.query(`ALTER TABLE community_comments ADD COLUMN IF NOT EXISTS edited_at TIMESTAMPTZ;`);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS community_comment_votes (
      comment_id UUID NOT NULL REFERENCES community_comments(id) ON DELETE CASCADE,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      value SMALLINT NOT NULL CHECK (value IN (-1, 1)),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (comment_id, user_id)
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS community_memberships (
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      country_id TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (user_id, country_id)
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_community_memberships_country
      ON community_memberships (country_id);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS landmark_reviews (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      monument_id TEXT NOT NULL,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      rating SMALLINT NOT NULL CHECK (rating >= 1 AND rating <= 5),
      body TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (monument_id, user_id)
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_landmark_reviews_monument
      ON landmark_reviews (monument_id, created_at DESC);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS landmark_review_votes (
      review_id UUID NOT NULL REFERENCES landmark_reviews(id) ON DELETE CASCADE,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      value SMALLINT NOT NULL CHECK (value IN (-1, 1)),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (review_id, user_id)
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS community_reports (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      target_type TEXT NOT NULL CHECK (target_type IN ('post', 'comment', 'review')),
      target_id UUID NOT NULL,
      reporter_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      reason TEXT NOT NULL,
      details TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (target_type, target_id, reporter_user_id)
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_community_reports_target
      ON community_reports (target_type, target_id);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS moderation_logs (
      id BIGSERIAL PRIMARY KEY,
      target_type TEXT NOT NULL,
      target_id TEXT NOT NULL,
      author_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
      action TEXT NOT NULL,
      reason TEXT NOT NULL,
      score_at_action INTEGER,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_moderation_logs_author_created
      ON moderation_logs (author_user_id, created_at DESC);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_audit_logs (
      id BIGSERIAL PRIMARY KEY,
      admin_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
      admin_email TEXT NOT NULL,
      action TEXT NOT NULL,
      target_type TEXT NOT NULL DEFAULT '',
      target_id TEXT NOT NULL DEFAULT '',
      details JSONB NOT NULL DEFAULT '{}'::jsonb,
      ip_address TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_created
      ON admin_audit_logs (created_at DESC);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS user_feedback (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id) ON DELETE SET NULL,
      author_handle TEXT NOT NULL DEFAULT 'Guest',
      author_email TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL CHECK (category IN ('bug', 'landmark_request', 'feature', 'other')),
      message TEXT NOT NULL,
      page_url TEXT NOT NULL DEFAULT '',
      user_agent TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'reviewed', 'resolved')),
      admin_note TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_user_feedback_status_created
      ON user_feedback (status, created_at DESC);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS user_notifications (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      type TEXT NOT NULL,
      actor_name TEXT NOT NULL DEFAULT '',
      actor_handle TEXT NOT NULL DEFAULT '',
      title TEXT NOT NULL,
      body TEXT NOT NULL DEFAULT '',
      country_id TEXT NOT NULL DEFAULT 'world',
      post_id UUID,
      monument_id TEXT NOT NULL DEFAULT '',
      dedupe_key TEXT,
      is_read BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_user_notifications_user_read_created
      ON user_notifications (user_id, is_read, created_at DESC);
    CREATE UNIQUE INDEX IF NOT EXISTS idx_user_notifications_dedupe
      ON user_notifications (user_id, dedupe_key)
      WHERE dedupe_key IS NOT NULL;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS password_reset_tokens (
      token_hash TEXT PRIMARY KEY,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TIMESTAMPTZ NOT NULL,
      used_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_password_reset_tokens_user_expires
      ON password_reset_tokens (user_id, expires_at DESC);
  `);

  // Backfill G/ country_id, community_slug, title, and flair on pre-existing seeded posts
  for (const post of SEED_POSTS) {
    await pool.query(
      `UPDATE community_posts
       SET country_id = $1,
           community_slug = $2,
           title = CASE WHEN title = '' THEN $3 ELSE title END,
           flair = CASE WHEN flair = 'Sighting' AND $4 <> 'Sighting' THEN $4 ELSE flair END
       WHERE user_id IS NULL
         AND monument_id = $5
         AND country_id = 'world'`,
      [post.countryId, post.communitySlug, post.title, post.flair, post.monumentId]
    );
  }

  // Seed initial community discovery notes once if table is empty
  const countRes = await pool.query<{ count: string }>(`SELECT COUNT(*)::text AS count FROM community_posts`);
  if (Number(countRes.rows[0]?.count ?? 0) === 0) {
    for (const post of SEED_POSTS) {
      const insertedPost = await pool.query<{ id: string }>(
        `INSERT INTO community_posts (
          user_id, author_name, author_handle, avatar_color, initials,
          country_id, community_slug, title, flair,
          monument_id, monument_name, country_flag, country_name, badge_earned,
          note, seed_likes, created_at
        ) VALUES (
          NULL, $1, $2, $3, $4,
          $5, $6, $7, $8,
          $9, $10, $11, $12, $13,
          $14, $15, NOW() - ($16 || ' minutes')::interval
        ) RETURNING id`,
        [
          post.authorName,
          post.authorHandle,
          post.avatarColor,
          post.initials,
          post.countryId,
          post.communitySlug,
          post.title,
          post.flair,
          post.monumentId,
          post.monumentName,
          post.countryFlag,
          post.countryName,
          post.badgeEarned,
          post.note,
          post.seedLikes,
          String(post.minutesAgo),
        ]
      );
      const postId = insertedPost.rows[0]?.id;
      if (postId && post.seedComments.length > 0) {
        for (const c of post.seedComments) {
          const insertedComment = await pool.query<{ id: string }>(
            `INSERT INTO community_comments (
              post_id, parent_id, user_id, author_name, author_handle,
              avatar_color, initials, body, seed_score, created_at
            ) VALUES (
              $1, NULL, NULL, $2, $3,
              $4, $5, $6, $7, NOW() - ($8 || ' minutes')::interval
            ) RETURNING id`,
            [postId, c.authorName, c.authorHandle, c.avatarColor, c.initials, c.body, c.seedScore, String(c.minutesAgo)]
          );
          const parentCommentId = insertedComment.rows[0]?.id;
          if (parentCommentId && c.replies.length > 0) {
            for (const r of c.replies) {
              await pool.query(
                `INSERT INTO community_comments (
                  post_id, parent_id, user_id, author_name, author_handle,
                  avatar_color, initials, body, seed_score, created_at
                ) VALUES (
                  $1, $2, NULL, $3, $4,
                  $5, $6, $7, $8, NOW() - ($9 || ' minutes')::interval
                )`,
                [postId, parentCommentId, r.authorName, r.authorHandle, r.avatarColor, r.initials, r.body, r.seedScore, String(r.minutesAgo)]
              );
            }
          }
        }
      }
    }
  } else {
    // Also seed starter comments on existing seed posts once if comments table is empty
    const commentCountRes = await pool.query<{ count: string }>(`SELECT COUNT(*)::text AS count FROM community_comments`);
    if (Number(commentCountRes.rows[0]?.count ?? 0) === 0) {
      for (const post of SEED_POSTS) {
        if (post.seedComments.length === 0) continue;
        const found = await pool.query<{ id: string }>(
          `SELECT id FROM community_posts WHERE user_id IS NULL AND monument_id = $1 LIMIT 1`,
          [post.monumentId]
        );
        const postId = found.rows[0]?.id;
        if (!postId) continue;
        for (const c of post.seedComments) {
          const insertedComment = await pool.query<{ id: string }>(
            `INSERT INTO community_comments (
              post_id, parent_id, user_id, author_name, author_handle,
              avatar_color, initials, body, seed_score, created_at
            ) VALUES (
              $1, NULL, NULL, $2, $3,
              $4, $5, $6, $7, NOW() - ($8 || ' minutes')::interval
            ) RETURNING id`,
            [postId, c.authorName, c.authorHandle, c.avatarColor, c.initials, c.body, c.seedScore, String(c.minutesAgo)]
          );
          const parentCommentId = insertedComment.rows[0]?.id;
          if (parentCommentId && c.replies.length > 0) {
            for (const r of c.replies) {
              await pool.query(
                `INSERT INTO community_comments (
                  post_id, parent_id, user_id, author_name, author_handle,
                  avatar_color, initials, body, seed_score, created_at
                ) VALUES (
                  $1, $2, NULL, $3, $4,
                  $5, $6, $7, $8, NOW() - ($9 || ' minutes')::interval
                )`,
                [postId, parentCommentId, r.authorName, r.authorHandle, r.avatarColor, r.initials, r.body, r.seedScore, String(r.minutesAgo)]
              );
            }
          }
        }
      }
    }
  }
}
