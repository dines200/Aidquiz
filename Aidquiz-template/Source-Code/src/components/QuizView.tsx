import { useMemo, useState } from 'react';
import { Award, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import type { GuideCategory, QuizProgress, QuizQuestion } from '../types';

const QUIZ_TOPICS: Array<'All' | GuideCategory> = [
  'All',
  'Critical',
  'Injury',
  'Medical',
  'Preparedness',
];

interface Props {
  questions: QuizQuestion[];
  progress: QuizProgress;
  onComplete: (score: number, total: number) => void;
}

export function QuizView({ questions, progress, onComplete }: Props) {
  const [topic, setTopic] = useState<'All' | GuideCategory>('All');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const activeQuestions = useMemo(
    () => (topic === 'All' ? questions : questions.filter((q) => q.category === topic)),
    [questions, topic],
  );

  const current = activeQuestions[index];

  const handleTopicChange = (nextTopic: 'All' | GuideCategory) => {
    setTopic(nextTopic);
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setScore(0);
    setFinished(false);
  };

  const handleSelect = (optionIndex: number) => {
    if (selected !== null) return;
    setSelected(optionIndex);
    setAnswers((prev) => ({ ...prev, [index]: optionIndex }));
    if (optionIndex === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= activeQuestions.length) {
      setFinished(true);
      onComplete(score, activeQuestions.length);
    } else {
      setIndex((prev) => prev + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const percent = Math.round((score / activeQuestions.length) * 100);
    return (
      <>
        <div className="chip-row">
          {QUIZ_TOPICS.map((t) => {
            const count = t === 'All' ? questions.length : questions.filter((q) => q.category === t).length;
            return (
              <button
                key={t}
                className={`chip ${topic === t ? 'active' : ''}`}
                onClick={() => handleTopicChange(t)}
              >
                {t} ({count})
              </button>
            );
          })}
        </div>

        <div className="card" style={{ textAlign: 'center', padding: 24, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
          <div className="quick-icon low" style={{ width: 64, height: 64, borderRadius: 20 }}>
            <Award size={34} />
          </div>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>
              {topic === 'All' ? 'Quiz Complete!' : `${topic} Quiz Complete!`}
            </h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
              You scored <strong>{score}</strong> out of <strong>{activeQuestions.length}</strong> ({percent}%)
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
            <RotateCcw size={16} /> Retake {topic === 'All' ? 'Quiz' : `${topic} Quiz`}
          </button>
        </div>

        <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="section-head" style={{ marginBottom: 0 }}>
            <h3 className="section-title">Answer Review ({activeQuestions.length})</h3>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--teal)' }}>
              {score} correct
            </span>
          </div>

          {activeQuestions.map((q, qIndex) => {
            const userIndex = answers[qIndex];
            const isCorrect = userIndex === q.correctIndex;
            const userOption = userIndex !== undefined ? q.options[userIndex] : 'No answer';
            const correctOption = q.options[q.correctIndex];

            return (
              <div
                key={q.id}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  borderColor: isCorrect ? 'var(--teal-border)' : 'var(--red-border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>
                    Question {qIndex + 1} · {q.category}
                  </span>
                  <span
                    className={`badge ${isCorrect ? 'low' : 'high'}`}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}
                  >
                    {isCorrect ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
                    {isCorrect ? 'Correct' : 'Wrong'}
                  </span>
                </div>

                <p style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.4 }}>{q.question}</p>

                <div style={{ fontSize: 12, lineHeight: 1.45 }}>
                  <div style={{ color: isCorrect ? 'var(--teal)' : 'var(--red)' }}>
                    <strong>Your answer:</strong> {userOption}
                  </div>
                  {!isCorrect && (
                    <div style={{ color: 'var(--teal)', marginTop: 2 }}>
                      <strong>Correct answer:</strong> {correctOption}
                    </div>
                  )}
                </div>

                <p
                  style={{
                    fontSize: 12,
                    color: 'var(--text-muted)',
                    background: 'var(--surface-muted)',
                    borderRadius: 10,
                    padding: '8px 10px',
                    lineHeight: 1.4,
                  }}
                >
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </section>
      </>
    );
  }

  const percentDone = Math.round(((index + (selected !== null ? 1 : 0)) / activeQuestions.length) * 100);

  return (
    <>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>First-Aid Quizzes</h2>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
            Question {index + 1} / {activeQuestions.length}
          </span>
        </div>
        <div className="progress-track" style={{ marginTop: 10 }}>
          <div className="progress-fill" style={{ width: `${percentDone}%` }} />
        </div>
      </div>

      <div className="chip-row">
        {QUIZ_TOPICS.map((t) => {
          const count = t === 'All' ? questions.length : questions.filter((q) => q.category === t).length;
          return (
            <button
              key={t}
              className={`chip ${topic === t ? 'active' : ''}`}
              onClick={() => handleTopicChange(t)}
            >
              {t} ({count})
            </button>
          );
        })}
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
            {index + 1 >= activeQuestions.length ? 'View Results' : 'Next Question'}
          </button>
        )}
      </div>

      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
        <span style={{ color: 'var(--text-muted)' }}>Current score ({topic})</span>
        <strong>
          {score} / {index + (selected !== null ? 1 : 0)}
        </strong>
      </div>
    </>
  );
}
