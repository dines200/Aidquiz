import { useMemo, useState } from 'react';
import {
  Search,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  PhoneCall,
} from 'lucide-react';
import type { FirstAidGuide, GuideCategory } from '../types';
import { GuideIcon } from './GuideIcon';

const CATEGORIES: Array<'All' | GuideCategory> = [
  'All',
  'Critical',
  'Injury',
  'Medical',
  'Preparedness',
];

interface Props {
  guides: FirstAidGuide[];
  selectedGuide: FirstAidGuide | null;
  onSelectGuide: (guide: FirstAidGuide | null) => void;
}

export function GuidesView({ guides, selectedGuide, onSelectGuide }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | GuideCategory>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((g) => {
      const matchesCat = category === 'All' || g.category === category;
      const matchesQ =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [guides, query, category]);

  if (selectedGuide) {
    return (
      <>
        <button className="back-btn" onClick={() => onSelectGuide(null)}>
          <ArrowLeft size={16} /> Back to Guides
        </button>

        <div className="card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div className={`quick-icon ${selectedGuide.severity}`} style={{ width: 48, height: 48 }}>
            <GuideIcon name={selectedGuide.icon} size={24} />
          </div>
          <div style={{ flex: 1 }}>
            <span className={`badge ${selectedGuide.severity}`}>{selectedGuide.category}</span>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>{selectedGuide.title}</h2>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.4 }}>
              {selectedGuide.summary}
            </p>
          </div>
        </div>

        <div className="alert-box">
          <strong>When to call emergency services</strong>
          {selectedGuide.callEmergencyWhen}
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

        <section>
          <h3 className="section-title" style={{ marginBottom: 10 }}>
            Step-by-Step Action Response
          </h3>
          <div className="step-list">
            {selectedGuide.steps.map((step, i) => (
              <div key={step.title} className="step-item">
                <div className="step-num">{i + 1}</div>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="card">
          <h3
            className="section-title"
            style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}
          >
            <CheckCircle2 size={16} color="var(--teal)" /> Do
          </h3>
          <ul className="do-dont-list">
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
          <ul className="do-dont-list">
            {selectedGuide.donts.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </>
    );
  }

  return (
    <>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>
          First-Aid Guides
        </h2>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
          Offline-ready step-by-step safety &amp; action response guides.
        </p>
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
            {cat}
          </button>
        ))}
      </div>

      <div className="guide-list">
        {filtered.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
            No guides match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          filtered.map((guide) => (
            <button key={guide.id} className="guide-row" onClick={() => onSelectGuide(guide)}>
              <div className={`quick-icon ${guide.severity}`}>
                <GuideIcon name={guide.icon} size={20} />
              </div>
              <div className="guide-row-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <span className="guide-row-title">{guide.title}</span>
                  <span className={`badge ${guide.severity}`}>{guide.category}</span>
                </div>
                <p className="guide-row-desc">{guide.summary}</p>
              </div>
              <ChevronRight size={18} color="var(--text-muted)" />
            </button>
          ))
        )}
      </div>
    </>
  );
}
