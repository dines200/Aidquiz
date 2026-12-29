import { useMemo, useState } from 'react';
import {
  Search,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  PhoneCall,
  Bookmark,
  Check,
  Sparkles,
  Type,
} from 'lucide-react';
import type { FirstAidGuide, GuideCategory } from '../types';
import { GuideIcon } from './GuideIcon';

const CATEGORIES: Array<'All' | 'Saved' | GuideCategory> = [
  'All',
  'Saved',
  'Critical',
  'Injury',
  'Medical',
  'Preparedness',
];

interface Props {
  guides: FirstAidGuide[];
  selectedGuide: FirstAidGuide | null;
  onSelectGuide: (guide: FirstAidGuide | null) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  completedGuideIds: string[];
  onToggleGuideCompleted: (id: string, forceValue?: boolean) => void;
}

export function GuidesView({
  guides,
  selectedGuide,
  onSelectGuide,
  bookmarkedIds,
  onToggleBookmark,
  completedGuideIds,
  onToggleGuideCompleted,
}: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | 'Saved' | GuideCategory>('All');
  const [largeText, setLargeText] = useState(false);
  const [doneSteps, setDoneSteps] = useState<Record<string, number[]>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((g) => {
      const matchesCat =
        category === 'All' ||
        (category === 'Saved' ? bookmarkedIds.includes(g.id) : g.category === category);
      const matchesQ =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [guides, query, category, bookmarkedIds]);

  const toggleStep = (guideId: string, stepIndex: number, totalSteps: number) => {
    setDoneSteps((prev) => {
      const current = prev[guideId] ?? [];
      const next = current.includes(stepIndex)
        ? current.filter((i) => i !== stepIndex)
        : [...current, stepIndex];
      if (next.length === totalSteps) {
        onToggleGuideCompleted(guideId, true);
      }
      return { ...prev, [guideId]: next };
    });
  };

  if (selectedGuide) {
    const checkedSteps = doneSteps[selectedGuide.id] ?? [];
    const totalSteps = selectedGuide.steps.length;
    const isCompleted = completedGuideIds.includes(selectedGuide.id);
    const progressPct = totalSteps > 0 ? Math.round((checkedSteps.length / totalSteps) * 100) : 0;
    const isBookmarked = bookmarkedIds.includes(selectedGuide.id);

    return (
      <div className={largeText ? 'reader-large' : ''} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <button className="back-btn" onClick={() => onSelectGuide(null)}>
            <ArrowLeft size={16} /> Back to Guides
          </button>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              className={`pill-btn ${largeText ? 'active' : ''}`}
              onClick={() => setLargeText((v) => !v)}
              aria-label="Toggle larger reading text"
            >
              <Type size={14} /> {largeText ? 'Normal' : 'Larger'}
            </button>
            <button
              className={`pill-btn ${isBookmarked ? 'saved' : ''}`}
              onClick={() => onToggleBookmark(selectedGuide.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Save guide'}
            >
              <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
              {isBookmarked ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div className={`quick-icon ${selectedGuide.severity}`} style={{ width: 50, height: 50 }}>
            <GuideIcon name={selectedGuide.icon} size={25} />
          </div>
          <div style={{ flex: 1 }}>
            <span className={`badge ${selectedGuide.severity}`}>{selectedGuide.category}</span>
            <h2 style={{ fontSize: 19, fontWeight: 800, marginTop: 4 }}>{selectedGuide.title}</h2>
            <p className="reader-body" style={{ color: 'var(--text-muted)', marginTop: 3 }}>
              {selectedGuide.summary}
            </p>
          </div>
        </div>

        <div className="alert-box">
          <strong>When to call emergency services</strong>
          <span className="reader-body">{selectedGuide.callEmergencyWhen}</span>
          <a
            href="tel:112"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              marginTop: 8,
              color: 'var(--red)',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            <PhoneCall size={14} /> Call 112 Now
          </a>
        </div>

        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="section-title">Interactive Steps</h3>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--teal)' }}>
              {checkedSteps.length} / {totalSteps} done
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {progressPct === 100
              ? 'Great job — all steps reviewed! Keep monitoring until help arrives.'
              : 'Tap each step as you read or complete it to stay calm and focused.'}
          </p>
          <div className="step-list">
            {selectedGuide.steps.map((step, i) => {
              const isDone = checkedSteps.includes(i);
              return (
                <button
                  key={step.title}
                  className={`step-item interactive ${isDone ? 'done' : ''}`}
                  onClick={() => toggleStep(selectedGuide.id, i, totalSteps)}
                >
                  <div className={`step-num ${isDone ? 'done' : ''}`}>
                    {isDone ? <Check size={14} strokeWidth={3} /> : i + 1}
                  </div>
                  <div style={{ textAlign: 'left', flex: 1 }}>
                    <h4 className={largeText ? 'reader-title-lg' : ''}>{step.title}</h4>
                    <p className="reader-body">{step.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <div className="card">
          <h3
            className="section-title"
            style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}
          >
            <CheckCircle2 size={16} color="var(--teal)" /> Do
          </h3>
          <ul className="do-dont-list reader-body">
            {selectedGuide.dos.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3
            className="section-title"
            style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}
          >
            <XCircle size={16} color="var(--red)" /> Don&apos;t
          </h3>
          <ul className="do-dont-list reader-body">
            {selectedGuide.donts.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <button
          className={isCompleted ? 'secondary-btn' : 'primary-btn teal'}
          onClick={() => onToggleGuideCompleted(selectedGuide.id)}
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
        >
          <CheckCircle2 size={17} />
          {isCompleted ? 'Learned — Tap to Unmark' : 'Mark Guide as Learned'}
        </button>
      </div>
    );
  }

  return (
    <>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>
          First-Aid Guides
        </h2>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
          Friendly, offline-ready reading guides for calm emergency action.
        </p>
      </div>

      <div className="friendly-banner">
        <Sparkles size={18} color="var(--teal)" style={{ flexShrink: 0 }} />
        <span>
          Tap any guide to open <strong>interactive step-by-step reading</strong> with larger text
          and progress tracking.
        </span>
      </div>

      <div className="search-box">
        <Search size={17} color="var(--text-muted)" />
        <input
          type="search"
          placeholder="Search CPR, burns, choking, shock..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="chip-row">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`chip ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat === 'Saved' ? `Saved (${bookmarkedIds.length})` : cat}
          </button>
        ))}
      </div>

      <div className="guide-list">
        {filtered.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
            {category === 'Saved'
              ? 'No saved guides yet. Tap Save inside any guide to keep it handy here.'
              : `No guides match “${query}”.`}
          </div>
        ) : (
          filtered.map((guide) => {
            const isBookmarked = bookmarkedIds.includes(guide.id);
            const isLearned = completedGuideIds.includes(guide.id);
            return (
              <button key={guide.id} className="guide-row" onClick={() => onSelectGuide(guide)}>
                <div className={`quick-icon ${guide.severity}`}>
                  <GuideIcon name={guide.icon} size={20} />
                </div>
                <div className="guide-row-body">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    <span className="guide-row-title">{guide.title}</span>
                    <span className={`badge ${guide.severity}`}>{guide.category}</span>
                    {isLearned && (
                      <CheckCircle2 size={13} color="var(--teal)" aria-label="Learned" />
                    )}
                    {isBookmarked && (
                      <Bookmark size={13} color="var(--teal)" fill="var(--teal)" aria-label="Saved" />
                    )}
                  </div>
                  <p className="guide-row-desc">{guide.summary}</p>
                </div>
                <ChevronRight size={18} color="var(--text-muted)" />
              </button>
            );
          })
        )}
      </div>
    </>
  );
}
