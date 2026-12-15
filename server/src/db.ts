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
    monumentId: 'taj-mahal',
    monumentName: 'Taj Mahal',
    countryFlag: '🇮🇳',
    countryName: 'India',
    badgeEarned: 'Marble Crown',
    note: 'Switched to Night Lighting while zoomed into Uttar Pradesh—the marble dome and glowing minarets against the twilight terminator look unreal!',
    seedLikes: 42,
    minutesAgo: 45,
  },
  {
    authorName: 'Lucas Moreau',
    authorHandle: '@lucas_carto',
    avatarColor: '#f59e0b',
    initials: 'LM',
    monumentId: 'eiffel-tower',
    monumentName: 'Eiffel Tower',
    countryFlag: '🇫🇷',
    countryName: 'France',
    badgeEarned: 'Iron Lady Pioneer',
    note: 'Just finished the European Grand Tour! Hopping via the neighbor carousel from France to Italy to Greece is so smooth.',
    seedLikes: 29,
    minutesAgo: 120,
  },
  {
    authorName: 'Kenji Sato',
    authorHandle: '@kenji3d',
    avatarColor: '#f43f5e',
    initials: 'KS',
    monumentId: 'fushimi-inari',
    monumentName: 'Fushimi Inari Torii',
    countryFlag: '🇯🇵',
    countryName: 'Japan',
    badgeEarned: 'Vermilion Path',
    note: 'Loved the miniature vermilion torii gates in 3D Inspect Mode—and the audio guide narration while orbiting Kyoto!',
    seedLikes: 37,
    minutesAgo: 210,
  },
  {
    authorName: 'Elena Vance',
    authorHandle: '@elenaworld',
    avatarColor: '#a855f7',
    initials: 'EV',
    monumentId: 'machu-picchu',
    monumentName: 'Machu Picchu',
    countryFlag: '🇵🇪',
    countryName: 'Peru',
    badgeEarned: 'Andean Citadel',
    note: 'The stepped Andean voxel terrain around Peru makes Machu Picchu look like a miniature diorama perched on the ridge.',
    seedLikes: 51,
    minutesAgo: 360,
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

  // Idempotent migrations for Google OAuth sign-in support on existing databases
  await pool.query(`ALTER TABLE users ALTER COLUMN password_hash DROP NOT NULL;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS google_id TEXT;`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url TEXT;`);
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
      initials TEXT NOT NULL,
      monument_id TEXT NOT NULL,
      monument_name TEXT NOT NULL,
      country_flag TEXT NOT NULL,
      country_name TEXT NOT NULL,
      badge_earned TEXT NOT NULL,
      note TEXT NOT NULL,
      seed_likes INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_community_posts_created
      ON community_posts (created_at DESC);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS community_post_likes (
      post_id UUID NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (post_id, user_id)
    );
  `);

  // Seed initial community discovery notes once if table is empty
  const countRes = await pool.query<{ count: string }>(`SELECT COUNT(*)::text AS count FROM community_posts`);
  if (Number(countRes.rows[0]?.count ?? 0) === 0) {
    for (const post of SEED_POSTS) {
      await pool.query(
        `INSERT INTO community_posts (
          user_id, author_name, author_handle, avatar_color, initials,
          monument_id, monument_name, country_flag, country_name, badge_earned,
          note, seed_likes, created_at
        ) VALUES (
          NULL, $1, $2, $3, $4,
          $5, $6, $7, $8, $9,
          $10, $11, NOW() - ($12 || ' minutes')::interval
        )`,
        [
          post.authorName,
          post.authorHandle,
          post.avatarColor,
          post.initials,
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
    }
  }
}
