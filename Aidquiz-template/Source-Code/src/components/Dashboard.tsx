import {
  PhoneCall,
  ChevronRight,
  ShieldCheck,
  Brain,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import type { FirstAidGuide, QuizProgress, TabId } from '../types';
import { GuideIcon } from './GuideIcon';

interface Props {
  guides: FirstAidGuide[];
  checkedCount: number;
  totalKitCount: number;
  quizProgress: QuizProgress;
  onOpenGuide: (guide: FirstAidGuide) => void;
  onNavigate: (tab: TabId) => void;
}

export function Dashboard({
  guides,
  checkedCount,
  totalKitCount,
  quizProgress,
  onOpenGuide,
  onNavigate,
}: Props) {
  const quickGuides = guides.slice(0, 6);
  const kitPercent = totalKitCount > 0 ? Math.round((checkedCount / totalKitCount) * 100) : 0;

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

      <section className="stat-row">
        <button className="stat-card" onClick={() => onNavigate('kit')}>
          <span className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <CheckCircle2 size={13} color="var(--teal)" />
            Kit Ready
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
            Quiz Best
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
