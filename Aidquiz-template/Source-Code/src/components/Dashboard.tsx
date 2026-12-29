import { useState } from 'react';
import {
  PhoneCall,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  Brain,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  BriefcaseMedical,
  TrendingUp,
  UserRound,
} from 'lucide-react';
import type { FirstAidGuide, QuizProgress, TabId } from '../types';
import { GuideIcon } from './GuideIcon';

const EMERGENCY_READING_GUIDANCE = [
  {
    title: '1. Pause & Check Scene Safety',
    detail: 'Look around for traffic, fire, electricity, or falling hazards before approaching. Do not become a second victim.',
  },
  {
    title: '2. Stay Calm & Assess the Person',
    detail: 'Speak clearly and check if the person is responsive and breathing normally. Look for severe bleeding or danger signs.',
  },
  {
    title: '3. Call Emergency Services Early',
    detail: 'Dial 112 (or your local emergency number). Put the phone on speaker and share your exact location and what happened.',
  },
  {
    title: '4. Give Immediate Basic Care',
    detail: 'Start the matching guide below (CPR, bleeding control, choking, or cooling burns) while waiting for responders.',
  },
  {
    title: '5. Reassure & Monitor Continuously',
    detail: 'Keep the person warm and still. Watch their breathing and alertness until professional help takes over.',
  },
];

interface Props {
  username: string;
  savedUsernames: string[];
  onSelectUsername: (name: string) => void;
  guides: FirstAidGuide[];
  completedGuideIds: string[];
  checkedCount: number;
  totalKitCount: number;
  quizProgress: QuizProgress;
  onOpenGuide: (guide: FirstAidGuide) => void;
  onNavigate: (tab: TabId) => void;
}

function getLearningLevel(overall: number): string {
  if (overall >= 85) return 'First-Aid Ready';
  if (overall >= 55) return 'Confident Helper';
  if (overall >= 25) return 'Getting Ready';
  return 'Beginner';
}

export function Dashboard({
  username,
  savedUsernames,
  onSelectUsername,
  guides,
  completedGuideIds,
  checkedCount,
  totalKitCount,
  quizProgress,
  onOpenGuide,
  onNavigate,
}: Props) {
  const [expandedGuideId, setExpandedGuideId] = useState<string>(guides[0]?.id ?? '');
  const [showUserPicker, setShowUserPicker] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const quickGuides = guides.slice(0, 6);
  const kitPercent = totalKitCount > 0 ? Math.round((checkedCount / totalKitCount) * 100) : 0;
  const guidesPercent = guides.length > 0 ? Math.round((completedGuideIds.length / guides.length) * 100) : 0;
  const quizPercent = quizProgress.totalAttempts > 0 ? quizProgress.bestScore : 0;
  const overallProgress = Math.round((guidesPercent + kitPercent + quizPercent) / 3);
  const levelLabel = getLearningLevel(overallProgress);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    onSelectUsername(nameInput.trim());
    setNameInput('');
    setShowUserPicker(false);
  };

  return (
    <>
      <section className="sos-banner" aria-label="Emergency call">
        <div>
          <h2>Need Urgent Help?</h2>
          <p>Tap to call emergency services. Stay calm and share your exact location.</p>
        </div>
        <a className="sos-btn" href="tel:112">
          <PhoneCall size={16} />
          112
        </a>
      </section>

      <section aria-label="Explore Aidquiz">
        <div className="section-head">
          <h2 className="section-title">Navigate Aidquiz</h2>
        </div>
        <div className="hub-grid">
          <button className="hub-card" onClick={() => onNavigate('guides')}>
            <div className="quick-icon high" style={{ width: 38, height: 38 }}>
              <BookOpen size={19} />
            </div>
            <div>
              <strong>Guides</strong>
              <span>Step-by-step reading</span>
            </div>
          </button>
          <button className="hub-card" onClick={() => onNavigate('kit')}>
            <div className="quick-icon low" style={{ width: 38, height: 38 }}>
              <BriefcaseMedical size={19} />
            </div>
            <div>
              <strong>Preparing</strong>
              <span>Kit &amp; contacts ({kitPercent}%)</span>
            </div>
          </button>
          <button className="hub-card" onClick={() => onNavigate('quiz')}>
            <div className="quick-icon medium" style={{ width: 38, height: 38 }}>
              <Brain size={19} />
            </div>
            <div>
              <strong>Quizzes</strong>
              <span>5 MCQs per topic</span>
            </div>
          </button>
          <a className="hub-card hub-sos" href="tel:112">
            <div className="quick-icon high" style={{ width: 38, height: 38 }}>
              <PhoneCall size={19} />
            </div>
            <div>
              <strong>Call 112</strong>
              <span>Emergency line</span>
            </div>
          </a>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2 className="section-title">Quick Action Response</h2>
          <button className="link-btn" onClick={() => onNavigate('guides')}>
            All guides <ChevronRight size={14} />
          </button>
        </div>
        <div className="quick-grid">
          {quickGuides.map((guide) => (
            <button
              key={guide.id}
              className="quick-card"
              onClick={() => onOpenGuide(guide)}
            >
              <div className={`quick-icon ${guide.severity}`}>
                <GuideIcon name={guide.icon} size={22} />
              </div>
              <span>{guide.shortLabel}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="card" aria-label="Reading guidance during emergencies">
        <div className="section-head" style={{ marginBottom: 10 }}>
          <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <BookOpen size={17} color="var(--red)" />
            Emergency Reading Guidance
          </h2>
          <span className="badge high">Read First</span>
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.45, marginBottom: 12 }}>
          Follow these 5 calm steps in any emergency while you read or apply a specific first-aid guide.
        </p>
        <div className="guidance-list">
          {EMERGENCY_READING_GUIDANCE.map((item) => (
            <div key={item.title} className="guidance-item">
              <h4>{item.title}</h4>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2 className="section-title">Quick-Read Emergency Guides</h2>
          <button className="link-btn" onClick={() => onNavigate('guides')}>
            Full library <ChevronRight size={14} />
          </button>
        </div>
        <div className="guide-list">
          {guides.slice(0, 4).map((guide) => {
            const isOpen = expandedGuideId === guide.id;
            return (
              <div key={guide.id} className="accordion-card">
                <button
                  className="accordion-trigger"
                  onClick={() => setExpandedGuideId(isOpen ? '' : guide.id)}
                  aria-expanded={isOpen}
                >
                  <div className={`quick-icon ${guide.severity}`} style={{ width: 36, height: 36 }}>
                    <GuideIcon name={guide.icon} size={18} />
                  </div>
                  <div className="guide-row-body">
                    <div className="guide-row-title">{guide.title}</div>
                    <p className="guide-row-desc">{guide.summary}</p>
                  </div>
                  <ChevronDown
                    size={18}
                    color="var(--text-muted)"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.18s ease',
                      flexShrink: 0,
                    }}
                  />
                </button>
                {isOpen && (
                  <div className="accordion-body">
                    <ol className="guidance-steps">
                      {guide.steps.slice(0, 3).map((step) => (
                        <li key={step.title}>
                          <strong>{step.title}:</strong> {step.detail}
                        </li>
                      ))}
                    </ol>
                    <button
                      className="link-btn"
                      onClick={() => onOpenGuide(guide)}
                      style={{ marginTop: 8 }}
                    >
                      Read full guide &amp; Do / Don&apos;t <ChevronRight size={14} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="card" aria-label="Your learning progress" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="section-head" style={{ marginBottom: 0 }}>
          <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <TrendingUp size={17} color="var(--teal)" />
            Your Learning Progress
          </h2>
          <span className="badge low">{levelLabel}</span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            padding: '8px 10px',
            background: 'var(--surface-muted)',
            borderRadius: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13 }}>
            <UserRound size={16} color="var(--teal)" />
            <span>
              Learner: <strong>{username}</strong>
            </span>
          </div>
          <button className="pill-btn" onClick={() => setShowUserPicker((v) => !v)}>
            {showUserPicker ? 'Close' : 'Switch User'}
          </button>
        </div>

        {showUserPicker && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <form onSubmit={handleSaveName} style={{ display: 'flex', gap: 6 }}>
              <input
                className="text-input"
                placeholder="Enter username (no password)"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                style={{ flex: 1 }}
              />
              <button
                type="submit"
                className="pill-btn active"
                style={{ padding: '8px 14px', borderRadius: 10 }}
              >
                Use
              </button>
            </form>
            {savedUsernames.length > 0 && (
              <div className="chip-row">
                {savedUsernames.map((u) => (
                  <button
                    key={u}
                    className={`chip ${u === username ? 'active' : ''}`}
                    onClick={() => {
                      onSelectUsername(u);
                      setShowUserPicker(false);
                    }}
                  >
                    {u}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Overall readiness</span>
            <strong style={{ fontSize: 20, color: 'var(--teal)' }}>{overallProgress}%</strong>
          </div>
          <div className="progress-track" style={{ height: 10 }}>
            <div className="progress-fill" style={{ width: `${overallProgress}%` }} />
          </div>
        </div>

        <div className="progress-breakdown">
          <button className="mini-progress" onClick={() => onNavigate('guides')}>
            <div className="mini-progress-head">
              <span>Guides Learned</span>
              <strong>
                {completedGuideIds.length}/{guides.length}
              </strong>
            </div>
            <div className="progress-track" style={{ height: 6 }}>
              <div className="progress-fill" style={{ width: `${guidesPercent}%` }} />
            </div>
          </button>

          <button className="mini-progress" onClick={() => onNavigate('kit')}>
            <div className="mini-progress-head">
              <span>Kit Prepared</span>
              <strong>
                {checkedCount}/{totalKitCount}
              </strong>
            </div>
            <div className="progress-track" style={{ height: 6 }}>
              <div className="progress-fill" style={{ width: `${kitPercent}%` }} />
            </div>
          </button>

          <button className="mini-progress" onClick={() => onNavigate('quiz')}>
            <div className="mini-progress-head">
              <span>Quiz Best Score</span>
              <strong>{quizProgress.totalAttempts > 0 ? `${quizPercent}%` : '—'}</strong>
            </div>
            <div className="progress-track" style={{ height: 6 }}>
              <div className="progress-fill" style={{ width: `${quizPercent}%` }} />
            </div>
          </button>
        </div>
      </section>

      <section className="stat-row">
        <button className="stat-card" onClick={() => onNavigate('kit')}>
          <span className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <CheckCircle2 size={13} color="var(--teal)" />
            Preparing
          </span>
          <span className="stat-value">{kitPercent}%</span>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${kitPercent}%` }} />
          </div>
          <span className="stat-sub">
            {checkedCount} of {totalKitCount} items
          </span>
        </button>

        <button className="stat-card" onClick={() => onNavigate('quiz')}>
          <span className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Brain size={13} color="var(--amber)" />
            Quizzes Best
          </span>
          <span className="stat-value">
            {quizProgress.totalAttempts > 0 ? `${quizProgress.bestScore}%` : '—'}
          </span>
          <span className="stat-sub">
            {quizProgress.totalAttempts > 0
              ? `${quizProgress.totalAttempts} attempt${quizProgress.totalAttempts === 1 ? '' : 's'}`
              : 'Tap to test skills'}
          </span>
        </button>
      </section>

      <section className="card">
        <div className="section-head" style={{ marginBottom: 8 }}>
          <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <ShieldCheck size={17} color="var(--teal)" />
            Preparedness Quiz
          </h2>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.45, marginBottom: 12 }}>
          Practice critical first-aid decisions before an emergency happens—takes under 3 minutes.
        </p>
        <button className="primary-btn teal" onClick={() => onNavigate('quiz')}>
          Start First-Aid Quiz
        </button>
      </section>

      <section className="tip-card">
        <AlertTriangle size={20} color="var(--teal)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <h3>Safety Reminder</h3>
          <p>
            Always check the scene for danger first. Aidquiz provides general educational guidance
            and does not replace professional medical care.
          </p>
        </div>
      </section>
    </>
  );
}
