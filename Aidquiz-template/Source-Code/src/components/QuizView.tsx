import { useState } from 'react';
import { Award, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import type { QuizProgress, QuizQuestion } from '../types';

interface Props {
  questions: QuizQuestion[];
  progress: QuizProgress;
  onComplete: (score: number, total: number) => void;
}

export function QuizView({ questions, progress, onComplete }: Props) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[index];

  const handleSelect = (optionIndex: number) => {
    if (selected !== null) return;
    setSelected(optionIndex);
    if (optionIndex === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      onComplete(score, questions.length);
    } else {
      setIndex((prev) => prev + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const percent = Math.round((score / questions.length) * 100);
    return (
      <div className="card" style={{ textAlign: 'center', padding: 24, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
        <div className="quick-icon low" style={{ width: 64, height: 64, borderRadius: 20 }}>
          <Award size={34} />
        </div>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>Quiz Complete!</h2>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
            You scored <strong>{score}</strong> out of <strong>{questions.length}</strong> ({percent}%)
          </p>
        </div>
        <div style={{ width: '100%' }}>
          <div className="progress-track" style={{ height: 10 }}>
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
            Best score saved: <strong>{Math.max(progress.bestScore, percent)}%</strong>
          </p>
        </div>
        <button className="primary-btn teal" onClick={handleRestart} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <RotateCcw size={16} /> Retake Quiz
        </button>
      </div>
    );
  }

  const percentDone = Math.round(((index + (selected !== null ? 1 : 0)) / questions.length) * 100);

  return (
    <>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>First-Aid Quiz</h2>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
            Question {index + 1} / {questions.length}
          </span>
        </div>
        <div className="progress-track" style={{ marginTop: 10 }}>
          <div className="progress-fill" style={{ width: `${percentDone}%` }} />
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <span className="badge low" style={{ alignSelf: 'flex-start' }}>
          {current.category}
        </span>
        <h3 style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.4 }}>{current.question}</h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {current.options.map((opt, i) => {
            let className = 'quiz-option';
            if (selected !== null) {
              if (i === current.correctIndex) className += ' correct';
              else if (i === selected) className += ' wrong';
            }
            return (
              <button
                key={opt}
                className={className}
                onClick={() => handleSelect(i)}
                disabled={selected !== null}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div
            className="tip-card"
            style={{
              background: selected === current.correctIndex ? 'var(--teal-soft)' : 'var(--red-soft)',
              borderColor: selected === current.correctIndex ? 'var(--teal-border)' : 'var(--red-border)',
            }}
          >
            {selected === current.correctIndex ? (
              <CheckCircle2 size={18} color="var(--teal)" style={{ flexShrink: 0, marginTop: 1 }} />
            ) : (
              <XCircle size={18} color="var(--red)" style={{ flexShrink: 0, marginTop: 1 }} />
            )}
            <div>
              <h3>{selected === current.correctIndex ? 'Correct!' : 'Not quite right'}</h3>
              <p>{current.explanation}</p>
            </div>
          </div>
        )}

        {selected !== null && (
          <button className="primary-btn" onClick={handleNext}>
            {index + 1 >= questions.length ? 'View Results' : 'Next Question'}
          </button>
        )}
      </div>

      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
        <span style={{ color: 'var(--text-muted)' }}>Current score</span>
        <strong>
          {score} / {index + (selected !== null ? 1 : 0)}
        </strong>
      </div>
    </>
  );
}
