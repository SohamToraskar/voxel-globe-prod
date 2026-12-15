import React, { useState } from 'react';
import { X, Gamepad2, Play, Flame, Lock, CheckCircle2 } from 'lucide-react';
import { DIFFICULTY_OPTIONS, QUIZ_GAMES } from '../data/quizData';
import { QUIZ_ACHIEVEMENTS, QuizDifficulty, QuizGameId, useQuizState } from '../engine/quizStore';
import { useMediaQuery } from '../hooks/useMediaQuery';

interface QuizHubModalProps {
  onStart: (game: QuizGameId, difficulty: QuizDifficulty) => void;
  onClose: () => void;
}

const DIFFICULTY_KEY = 'voxel_globe_quiz_difficulty_v1';

function loadDifficulty(): QuizDifficulty {
  try {
    const raw = localStorage.getItem(DIFFICULTY_KEY);
    if (raw === 'easy' || raw === 'standard' || raw === 'expert') return raw;
  } catch {
    // ignore
  }
  return 'standard';
}

export const QuizHubModal: React.FC<QuizHubModalProps> = ({ onStart, onClose }) => {
  const quiz = useQuizState();
  const isSm = useMediaQuery('(max-width: 639px)');
  const [difficulty, setDifficulty] = useState<QuizDifficulty>(() => loadDifficulty());

  const chooseDifficulty = (d: QuizDifficulty) => {
    setDifficulty(d);
    try {
      localStorage.setItem(DIFFICULTY_KEY, d);
    } catch {
      // ignore
    }
  };

  const unlockedCount = Object.keys(quiz.achievements).length;

  return (
    <div className="modal-backdrop" style={{ padding: isSm ? '8px' : '20px' }} onClick={onClose}>
      <div
        className="modal-card glass-panel-strong"
        style={{ width: isSm ? '100%' : 'min(980px, 100%)', maxHeight: isSm ? '92dvh' : 'min(86vh, 780px)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: isSm ? '12px 14px' : '18px 22px',
            borderBottom: '1px solid rgba(148, 197, 255, 0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
            <div className="quiz-hub-logo">
              <Gamepad2 size={20} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: isSm ? '16px' : '19px', fontWeight: 700 }}>
                Voxel Geo-Quiz
              </h2>
              <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                Three mini-games. Earn XP and achievement badges. Scores are saved on this device.
              </div>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close Quiz" className="quiz-quit-btn">
            <X size={16} />
          </button>
        </div>

        <div className="thin-scroll" style={{ padding: isSm ? '14px' : '18px 22px 22px', overflowY: 'auto', flex: 1, minHeight: 0 }}>
          {/* Difficulty for globe games */}
          <div className="filter-chip-row" role="group" aria-label="Difficulty for globe games" style={{ marginBottom: 14 }}>
            <span className="filter-row-label">Globe-game difficulty</span>
            {DIFFICULTY_OPTIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                title={d.hint}
                className={`filter-chip ${difficulty === d.id ? 'active' : ''}`}
                onClick={() => chooseDifficulty(d.id)}
              >
                {d.label}
              </button>
            ))}
            <span style={{ fontSize: 10.5, color: '#64748b' }}>
              {DIFFICULTY_OPTIONS.find((d) => d.id === difficulty)?.hint}
            </span>
          </div>

          {/* Game cards */}
          <div className="quiz-game-grid">
            {QUIZ_GAMES.map((g) => {
              const s = quiz.games[g.id];
              return (
                <div key={g.id} className="quiz-game-card glass-card" style={{ borderColor: `${g.accent}66` }}>
                  <div className="quiz-game-icon" style={{ borderColor: g.accent }}>{g.icon}</div>
                  <div className="quiz-game-title">{g.title}</div>
                  <div className="quiz-game-tag" style={{ color: g.accent }}>{g.tagline}</div>
                  <p className="quiz-game-desc">{g.description}</p>
                  <div className="quiz-game-stats">
                    <span title="High score">★ {s.highScore.toLocaleString()}</span>
                    <span title="Best streak">
                      <Flame size={11} color="#fb923c" /> {s.bestStreak}
                    </span>
                    <span title="Games played">{s.gamesPlayed} played</span>
                  </div>
                  <button
                    type="button"
                    className="quiz-next-btn big"
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => onStart(g.id, difficulty)}
                  >
                    <Play size={13} /> Play
                  </button>
                </div>
              );
            })}
          </div>

          {/* Achievements */}
          <div className="progress-section-title" style={{ marginTop: 22 }}>
            Quiz Achievements
            <span className="progress-total" style={{ fontSize: 12 }}>
              {unlockedCount}/{QUIZ_ACHIEVEMENTS.length} • +100 XP each
            </span>
          </div>
          <div className="quiz-ach-grid">
            {QUIZ_ACHIEVEMENTS.map((a) => {
              const unlocked = Boolean(quiz.achievements[a.id]);
              return (
                <div key={a.id} className={`quiz-ach ${unlocked ? 'unlocked' : ''}`}>
                  <span className="quiz-ach-icon">{unlocked ? a.icon : <Lock size={14} />}</span>
                  <div style={{ minWidth: 0 }}>
                    <div className="quiz-ach-name">
                      {a.name} {unlocked && <CheckCircle2 size={11} color="#34d399" />}
                    </div>
                    <div className="quiz-ach-desc">{a.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
