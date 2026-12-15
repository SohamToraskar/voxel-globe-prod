import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { X, Flame, Star, SkipForward, Lightbulb, Timer, Trophy, ArrowRight } from 'lucide-react';
import type { CountryGeometryRecord } from '../data/worldGeography';
import type { CountryMeta, MonumentData } from '../types/globe';
import {
  GameResult,
  QuizAchievement,
  QuizDifficulty,
  QuizGameId,
  recordGameResult,
} from '../engine/quizStore';
import {
  GlobeRound,
  QUIZ_GAMES,
  SILHOUETTE_SECONDS,
  SILHOUETTE_WRONG_PENALTY_SECONDS,
  SilhouetteQuestion,
  buildFlagRounds,
  buildSilhouetteQuestion,
  buildWhereRounds,
  scoreGlobeAnswer,
  scoreSilhouetteAnswer,
} from '../data/quizData';
import { CONTINENT_BY_ID, getMonumentContinent } from '../data/progression';
import { awardXp } from '../engine/xpLedger';
import { playSfx } from '../engine/sfx';
import { MonumentPreviewEngine } from '../engine/MonumentPreviewEngine';
import { voxelThumbnailRenderer } from '../engine/VoxelThumbnailRenderer';

/* ------------------------------------------------------------------ */
/* Shared tally                                                         */
/* ------------------------------------------------------------------ */
interface Tally {
  score: number;
  correct: number;
  answered: number;
  streak: number;
  bestStreak: number;
}
const EMPTY_TALLY: Tally = { score: 0, correct: 0, answered: 0, streak: 0, bestStreak: 0 };

function useTally() {
  const ref = useRef<Tally>(EMPTY_TALLY);
  const [tally, setTally] = useState<Tally>(EMPTY_TALLY);
  const apply = useCallback((ok: boolean, pts: number) => {
    const t = ref.current;
    const streak = ok ? t.streak + 1 : 0;
    ref.current = {
      score: t.score + pts,
      correct: t.correct + (ok ? 1 : 0),
      answered: t.answered + 1,
      streak,
      bestStreak: Math.max(t.bestStreak, streak),
    };
    setTally(ref.current);
  }, []);
  return { tally, tallyRef: ref, apply };
}

/* ------------------------------------------------------------------ */
/* 3D unlabeled preview (Where in the World?)                           */
/* ------------------------------------------------------------------ */
const PreviewStage: React.FC<{ modelType: string }> = ({ modelType }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<MonumentPreviewEngine | null>(null);

  useEffect(() => {
    if (!hostRef.current) return;
    const engine = new MonumentPreviewEngine(hostRef.current, {
      interactive: true,
      autoRotate: true,
      showGridFloor: false,
    });
    engineRef.current = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setMonument(modelType);
  }, [modelType]);

  return <div ref={hostRef} className="quiz-preview-stage voxel-stage-bg" style={{ touchAction: 'none' }} />;
};

/* ------------------------------------------------------------------ */
/* HUD pieces                                                           */
/* ------------------------------------------------------------------ */
const HudStats: React.FC<{ label: string; tally: Tally; onQuit: () => void }> = ({ label, tally, onQuit }) => (
  <div className="quiz-hud-top">
    <span className="quiz-hud-label">{label}</span>
    <span className="quiz-hud-stat" title="Score">
      <Star size={12} color="#fbbf24" /> {tally.score.toLocaleString()}
    </span>
    <span className={`quiz-hud-stat ${tally.streak >= 3 ? 'hot' : ''}`} title="Current streak">
      <Flame size={12} color={tally.streak >= 3 ? '#fb923c' : '#64748b'} /> {tally.streak}
    </span>
    <button type="button" className="quiz-quit-btn" onClick={onQuit} aria-label="Quit quiz" title="Quit (Esc)">
      <X size={14} />
    </button>
  </div>
);

/* ------------------------------------------------------------------ */
/* Globe games: Where in the World? / Flag & Capital Sprint             */
/* ------------------------------------------------------------------ */
interface GlobeGameProps {
  game: 'where' | 'flags';
  difficulty: QuizDifficulty;
  countries: CountryGeometryRecord[];
  registerGlobeClick: (handler: ((countryId: string) => void) | null) => void;
  onRevealCountry: (country: CountryMeta) => void;
  onResetView: () => void;
  onFinish: (r: GameResult) => void;
  onQuit: () => void;
}

const SKIP_ID = '__skip__';
const FEEDBACK_MS = 2800;

const GlobeGame: React.FC<GlobeGameProps> = ({
  game,
  difficulty,
  countries,
  registerGlobeClick,
  onRevealCountry,
  onResetView,
  onFinish,
  onQuit,
}) => {
  const rounds = useMemo<GlobeRound[]>(
    () => (game === 'where' ? buildWhereRounds(countries, difficulty) : buildFlagRounds(countries, difficulty)),
    [game, difficulty, countries]
  );
  const nameById = useMemo(() => new Map(countries.map((c) => [c.id, c.meta.name])), [countries]);

  const { tally, tallyRef, apply } = useTally();
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<'asking' | 'feedback'>('asking');
  const [hintUsed, setHintUsed] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; pts: number; clicked?: string } | null>(null);
  const startRef = useRef(performance.now());
  const finishedRef = useRef(false);

  const round = rounds[idx];

  useEffect(() => {
    startRef.current = performance.now();
  }, [idx]);

  const answer = (clickedId: string) => {
    if (phase !== 'asking' || !round) return;
    const ok = clickedId === round.target.id;
    const pts = ok
      ? scoreGlobeAnswer({
          elapsedMs: performance.now() - startRef.current,
          streakBefore: tallyRef.current.streak,
          hintUsed,
        })
      : 0;
    apply(ok, pts);
    playSfx(ok ? 'select' : 'click');
    setFeedback({ ok, pts, clicked: clickedId === SKIP_ID ? undefined : nameById.get(clickedId) });
    setPhase('feedback');
    onRevealCountry(round.target);
  };

  const answerRef = useRef(answer);
  answerRef.current = answer;

  // Only listen for globe clicks while a question is open
  useEffect(() => {
    registerGlobeClick(phase === 'asking' ? (id) => answerRef.current(id) : null);
    return () => registerGlobeClick(null);
  }, [phase, registerGlobeClick]);

  const next = useCallback(() => {
    if (idx + 1 >= rounds.length) {
      if (finishedRef.current) return;
      finishedRef.current = true;
      const t = tallyRef.current;
      onFinish({ game, score: t.score, correct: t.correct, total: rounds.length, bestStreak: t.bestStreak });
      return;
    }
    setIdx((i) => i + 1);
    setPhase('asking');
    setHintUsed(false);
    setFeedback(null);
    onResetView();
  }, [idx, rounds.length, game, onFinish, onResetView, tallyRef]);

  useEffect(() => {
    if (phase !== 'feedback') return;
    const t = window.setTimeout(next, FEEDBACK_MS);
    return () => window.clearTimeout(t);
  }, [phase, next]);

  if (!round) return null;

  return (
    <div className="quiz-hud glass-panel-strong" role="region" aria-label="Quiz">
      <HudStats label={`Round ${idx + 1}/${rounds.length}`} tally={tally} onQuit={onQuit} />

      {round.kind === 'where' && (
        <>
          <PreviewStage modelType={round.monument.modelType} />
          <div className="quiz-prompt">Which country is this landmark in? Click it on the globe.</div>
          <div className="quiz-actions">
            <button
              type="button"
              className="quiz-chip-btn"
              disabled={hintUsed || phase !== 'asking'}
              onClick={() => setHintUsed(true)}
            >
              <Lightbulb size={12} />
              {hintUsed
                ? `${CONTINENT_BY_ID[getMonumentContinent(round.monument)].emoji} ${
                    CONTINENT_BY_ID[getMonumentContinent(round.monument)].label
                  }`
                : 'Hint: continent (−40 pts)'}
            </button>
            <button type="button" className="quiz-chip-btn" disabled={phase !== 'asking'} onClick={() => answer(SKIP_ID)}>
              <SkipForward size={12} /> Skip
            </button>
          </div>
        </>
      )}

      {round.kind === 'flag' && (
        <>
          <div className="quiz-big-flag" aria-label="Flag of a mystery country">
            {round.target.flag}
          </div>
          <div className="quiz-prompt">Click the country with this flag.</div>
          <div className="quiz-actions">
            <button type="button" className="quiz-chip-btn" disabled={phase !== 'asking'} onClick={() => answer(SKIP_ID)}>
              <SkipForward size={12} /> Skip
            </button>
          </div>
        </>
      )}

      {round.kind === 'capital' && (
        <>
          <div className="quiz-capital">{round.target.capital}</div>
          <div className="quiz-prompt">Click the country whose capital is {round.target.capital}.</div>
          <div className="quiz-actions">
            <button type="button" className="quiz-chip-btn" disabled={phase !== 'asking'} onClick={() => answer(SKIP_ID)}>
              <SkipForward size={12} /> Skip
            </button>
          </div>
        </>
      )}

      {feedback && (
        <div className={`quiz-feedback ${feedback.ok ? 'ok' : 'bad'}`} role="status">
          <div className="quiz-feedback-title">
            {feedback.ok ? `✔ Correct! +${feedback.pts} pts` : feedback.clicked ? `✘ You picked ${feedback.clicked}` : '↷ Skipped'}
          </div>
          <div className="quiz-feedback-sub">
            {round.target.flag} {round.target.name}
            {round.kind === 'where' ? ` • ${round.monument.name}` : ` • Capital: ${round.target.capital}`}
          </div>
          <button type="button" className="quiz-next-btn" onClick={next}>
            {idx + 1 >= rounds.length ? 'See results' : 'Next'} <ArrowRight size={12} />
          </button>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Silhouette Rush                                                      */
/* ------------------------------------------------------------------ */
const SilhouetteImage: React.FC<{ modelType: string; reveal: boolean }> = ({ modelType, reveal }) => {
  const [src, setSrc] = useState<string | null>(() => voxelThumbnailRenderer.getCached(modelType) ?? null);
  useEffect(() => {
    setSrc(voxelThumbnailRenderer.getCached(modelType) ?? null);
    return voxelThumbnailRenderer.requestThumbnail(modelType, setSrc);
  }, [modelType]);
  return src ? (
    <img
      src={src}
      alt="Mystery landmark silhouette"
      draggable={false}
      className={`quiz-silhouette ${reveal ? 'revealed' : ''}`}
    />
  ) : (
    <div className="landmark-thumb-skeleton" style={{ width: 36, height: 36 }} />
  );
};

interface SilhouetteGameProps {
  onFinish: (r: GameResult) => void;
  onQuit: () => void;
}

const SilhouetteGame: React.FC<SilhouetteGameProps> = ({ onFinish, onQuit }) => {
  const seenRef = useRef<Set<string>>(new Set());
  const makeQuestion = useCallback((): SilhouetteQuestion => {
    const q = buildSilhouetteQuestion(seenRef.current);
    seenRef.current.add(q.monument.id);
    voxelThumbnailRenderer.requestThumbnail(q.monument.modelType, () => {}); // preload
    return q;
  }, []);

  const [question, setQuestion] = useState<SilhouetteQuestion>(() => makeQuestion());
  const nextQuestionRef = useRef<SilhouetteQuestion | null>(null);
  if (!nextQuestionRef.current) nextQuestionRef.current = makeQuestion();

  const { tally, tallyRef, apply } = useTally();
  const [timeLeftMs, setTimeLeftMs] = useState(SILHOUETTE_SECONDS * 1000);
  const [picked, setPicked] = useState<string | null>(null);
  const [penaltyFlash, setPenaltyFlash] = useState(false);
  const finishedRef = useRef(false);
  const advanceTimer = useRef<number | undefined>(undefined);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    window.clearTimeout(advanceTimer.current);
    const t = tallyRef.current;
    onFinish({ game: 'silhouette', score: t.score, correct: t.correct, total: t.answered, bestStreak: t.bestStreak });
  }, [onFinish, tallyRef]);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeftMs((t) => Math.max(0, t - 100)), 100);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (timeLeftMs <= 0) finish();
  }, [timeLeftMs, finish]);

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  const pick = useCallback(
    (opt: MonumentData) => {
      if (picked || finishedRef.current) return;
      const ok = opt.id === question.monument.id;
      apply(ok, ok ? scoreSilhouetteAnswer(tallyRef.current.streak) : 0);
      playSfx(ok ? 'select' : 'click');
      setPicked(opt.id);
      if (!ok) {
        setTimeLeftMs((t) => Math.max(0, t - SILHOUETTE_WRONG_PENALTY_SECONDS * 1000));
        setPenaltyFlash(true);
        window.setTimeout(() => setPenaltyFlash(false), 500);
      }
      advanceTimer.current = window.setTimeout(
        () => {
          if (finishedRef.current) return;
          const nq = nextQuestionRef.current ?? makeQuestion();
          nextQuestionRef.current = makeQuestion();
          setQuestion(nq);
          setPicked(null);
        },
        ok ? 650 : 1200
      );
    },
    [picked, question, apply, tallyRef, makeQuestion]
  );

  // Number keys 1-4 answer too
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= question.options.length) pick(question.options[n - 1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pick, question]);

  const pct = (timeLeftMs / (SILHOUETTE_SECONDS * 1000)) * 100;
  const low = timeLeftMs <= 10000;

  return (
    <div className="modal-backdrop" style={{ zIndex: 45 }}>
      <div className="quiz-sil-card glass-panel-strong">
        <div className="quiz-hud-top">
          <span className={`quiz-hud-label ${low ? 'danger' : ''} ${penaltyFlash ? 'flash' : ''}`}>
            <Timer size={12} /> {(timeLeftMs / 1000).toFixed(1)}s
          </span>
          <span className="quiz-hud-stat">
            <Star size={12} color="#fbbf24" /> {tally.score.toLocaleString()}
          </span>
          <span className={`quiz-hud-stat ${tally.streak >= 3 ? 'hot' : ''}`}>
            <Flame size={12} color={tally.streak >= 3 ? '#fb923c' : '#64748b'} /> {tally.streak}
          </span>
          <button type="button" className="quiz-quit-btn" onClick={onQuit} aria-label="Quit quiz" title="Quit (Esc)">
            <X size={14} />
          </button>
        </div>

        <div className="progress-voxel" aria-hidden="true">
          <div
            className="progress-voxel-fill"
            style={{
              width: `${pct}%`,
              transition: 'width 0.1s linear',
              background: low
                ? 'repeating-linear-gradient(90deg,#f87171 0 6px,#dc2626 6px 8px)'
                : undefined,
            }}
          />
        </div>

        <div className="quiz-sil-stage">
          <SilhouetteImage modelType={question.monument.modelType} reveal={picked !== null} />
        </div>
        <div className="quiz-prompt">What landmark is this?</div>

        <div className="quiz-options">
          {question.options.map((opt, i) => {
            const isAnswer = opt.id === question.monument.id;
            const state = picked ? (isAnswer ? 'right' : opt.id === picked ? 'wrong' : 'dim') : '';
            return (
              <button
                key={opt.id}
                type="button"
                className={`quiz-option ${state}`}
                disabled={picked !== null}
                onClick={() => pick(opt)}
              >
                <span className="quiz-option-key">{i + 1}</span>
                <span className="quiz-option-name">{opt.name}</span>
              </button>
            );
          })}
        </div>
        {picked && (
          <div className="quiz-sil-reveal">
            {question.monument.countryFlag} {question.monument.name} • {question.monument.city}
          </div>
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Results                                                              */
/* ------------------------------------------------------------------ */
interface FinalResult extends GameResult {
  newHighScore: boolean;
  newAchievements: QuizAchievement[];
  xp: number;
}

const ResultsModal: React.FC<{
  result: FinalResult;
  onPlayAgain: () => void;
  onHub: () => void;
  onExit: () => void;
}> = ({ result, onPlayAgain, onHub, onExit }) => {
  const meta = QUIZ_GAMES.find((g) => g.id === result.game)!;
  const acc = result.total > 0 ? Math.round((result.correct / result.total) * 100) : 0;
  return (
    <div className="modal-backdrop" style={{ zIndex: 60 }} onClick={onExit}>
      <div className="quiz-results glass-panel-strong" onClick={(e) => e.stopPropagation()}>
        <div className="quiz-results-icon">{meta.icon}</div>
        <h2 className="quiz-results-title">{meta.title}</h2>
        {result.newHighScore && <div className="quiz-highscore">★ NEW HIGH SCORE ★</div>}
        <div className="quiz-results-score">{result.score.toLocaleString()}</div>
        <div className="quiz-results-grid">
          <div className="stat-cell">
            <div className="stat-cell-label">Correct</div>
            <div className="stat-cell-value" style={{ fontFamily: 'var(--font-mono)', color: '#86efac' }}>
              {result.correct}/{result.total}
            </div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Accuracy</div>
            <div className="stat-cell-value" style={{ fontFamily: 'var(--font-mono)' }}>{acc}%</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Best streak</div>
            <div className="stat-cell-value" style={{ fontFamily: 'var(--font-mono)', color: '#fb923c' }}>
              🔥 {result.bestStreak}
            </div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">XP earned</div>
            <div className="stat-cell-value" style={{ fontFamily: 'var(--font-mono)', color: '#fde68a' }}>
              +{result.xp}
            </div>
          </div>
        </div>

        {result.newAchievements.length > 0 && (
          <div className="quiz-new-achievements">
            <div className="progress-section-title" style={{ marginBottom: 6 }}>
              <Trophy size={12} color="#fbbf24" /> Achievements unlocked (+100 XP each)
            </div>
            {result.newAchievements.map((a) => (
              <div key={a.id} className="earn-row">
                <span>
                  {a.icon} <strong>{a.name}</strong> <span style={{ color: '#64748b' }}>• {a.description}</span>
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="quiz-results-actions">
          <button type="button" className="quiz-next-btn big" onClick={onPlayAgain}>
            Play again
          </button>
          <button type="button" className="quiz-chip-btn big" onClick={onHub}>
            Quiz hub
          </button>
          <button type="button" className="quiz-chip-btn big" onClick={onExit}>
            Back to globe
          </button>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Session                                                              */
/* ------------------------------------------------------------------ */
interface QuizSessionProps {
  game: QuizGameId;
  difficulty: QuizDifficulty;
  countries: CountryGeometryRecord[];
  registerGlobeClick: (handler: ((countryId: string) => void) | null) => void;
  onRevealCountry: (country: CountryMeta) => void;
  onResetView: () => void;
  onExit: () => void;
  onHub: () => void;
  onPlayAgain: () => void;
}

const XP_SOURCE_BY_GAME = {
  where: 'quiz_where',
  silhouette: 'quiz_silhouette',
  flags: 'quiz_flags',
} as const;

export const QuizSession: React.FC<QuizSessionProps> = ({
  game,
  difficulty,
  countries,
  registerGlobeClick,
  onRevealCountry,
  onResetView,
  onExit,
  onHub,
  onPlayAgain,
}) => {
  const [final, setFinal] = useState<FinalResult | null>(null);

  const handleFinish = useCallback(
    (r: GameResult) => {
      const outcome = recordGameResult(r);
      let xp = awardXp(XP_SOURCE_BY_GAME[r.game], `${r.game}-${Date.now()}`, Math.round(r.score / 10));
      for (const a of outcome.newAchievements) xp += awardXp('quiz_achievement', a.id);
      if (outcome.newAchievements.length > 0 || outcome.newHighScore) playSfx('badge');
      setFinal({ ...r, ...outcome, xp });
      onResetView();
    },
    [onResetView]
  );

  if (final) {
    return <ResultsModal result={final} onPlayAgain={onPlayAgain} onHub={onHub} onExit={onExit} />;
  }

  return game === 'silhouette' ? (
    <SilhouetteGame onFinish={handleFinish} onQuit={onExit} />
  ) : (
    <GlobeGame
      game={game}
      difficulty={difficulty}
      countries={countries}
      registerGlobeClick={registerGlobeClick}
      onRevealCountry={onRevealCountry}
      onResetView={onResetView}
      onFinish={handleFinish}
      onQuit={onExit}
    />
  );
};
