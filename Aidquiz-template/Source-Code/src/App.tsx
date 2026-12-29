import { useEffect, useState } from 'react';
import {
  Cross,
  Home,
  BookOpen,
  Brain,
  BriefcaseMedical,
  Sun,
  Moon,
} from 'lucide-react';
import { DEFAULT_KIT_ITEMS, FIRST_AID_GUIDES, QUIZ_QUESTIONS } from './data';
import type {
  EmergencyContact,
  FirstAidGuide,
  KitItem,
  TabId,
  UserProfileData,
} from './types';
import { Dashboard } from './components/Dashboard';
import { GuidesView } from './components/GuidesView';
import { QuizView } from './components/QuizView';
import { KitView } from './components/KitView';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function createEmptyProfile(): UserProfileData {
  return {
    completedGuideIds: [],
    checkedKitIds: [],
    customKitItems: [],
    bookmarkedIds: [],
    contacts: [],
    quizProgress: {
      bestScore: 0,
      totalAttempts: 0,
      lastScore: 0,
      lastTotal: QUIZ_QUESTIONS.length,
    },
  };
}

function loadProfiles(): Record<string, UserProfileData> {
  const saved = loadJson<Record<string, UserProfileData> | null>('aidquiz_profiles', null);
  if (saved && Object.keys(saved).length > 0) return saved;
  return { Guest: createEmptyProfile() };
}

export function App() {
  // No login required — opens directly to the Dashboard.
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [selectedGuide, setSelectedGuide] = useState<FirstAidGuide | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    loadJson<'light' | 'dark'>('aidquiz_theme', 'light'),
  );
  const [profiles, setProfiles] = useState<Record<string, UserProfileData>>(loadProfiles);
  const [username, setUsername] = useState<string>(() => {
    const saved = loadJson<string>('aidquiz_active_user', 'Guest').trim();
    return saved || 'Guest';
  });

  const activeProfile = profiles[username] ?? createEmptyProfile();
  const {
    completedGuideIds,
    checkedKitIds,
    customKitItems,
    bookmarkedIds,
    contacts,
    quizProgress,
  } = activeProfile;

  const allKitItems = [...DEFAULT_KIT_ITEMS, ...customKitItems];
  const savedUsernames = Object.keys(profiles);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aidquiz_theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('aidquiz_profiles', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem('aidquiz_active_user', JSON.stringify(username));
  }, [username]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab, selectedGuide]);

  const updateActiveProfile = (updater: (profile: UserProfileData) => UserProfileData) => {
    setProfiles((prev) => {
      const current = prev[username] ?? createEmptyProfile();
      return {
        ...prev,
        [username]: updater(current),
      };
    });
  };

  const handleSelectUsername = (rawName: string) => {
    const clean = rawName.trim();
    if (!clean) return;
    setProfiles((prev) => (prev[clean] ? prev : { ...prev, [clean]: createEmptyProfile() }));
    setUsername(clean);
  };

  const handleOpenGuide = (guide: FirstAidGuide) => {
    setSelectedGuide(guide);
    setActiveTab('guides');
  };

  const handleToggleBookmark = (id: string) => {
    updateActiveProfile((p) => ({
      ...p,
      bookmarkedIds: p.bookmarkedIds.includes(id)
        ? p.bookmarkedIds.filter((x) => x !== id)
        : [...p.bookmarkedIds, id],
    }));
  };

  const handleToggleGuideCompleted = (id: string, forceValue?: boolean) => {
    updateActiveProfile((p) => {
      const exists = p.completedGuideIds.includes(id);
      const shouldAdd = forceValue !== undefined ? forceValue : !exists;
      if (shouldAdd && !exists) {
        return { ...p, completedGuideIds: [...p.completedGuideIds, id] };
      }
      if (!shouldAdd && exists) {
        return { ...p, completedGuideIds: p.completedGuideIds.filter((x) => x !== id) };
      }
      return p;
    });
  };

  const handleToggleKitItem = (id: string) => {
    updateActiveProfile((p) => ({
      ...p,
      checkedKitIds: p.checkedKitIds.includes(id)
        ? p.checkedKitIds.filter((x) => x !== id)
        : [...p.checkedKitIds, id],
    }));
  };

  const handleAddKitItem = (name: string, note: string) => {
    const newItem: KitItem = {
      id: `custom-${Date.now()}`,
      name,
      category: 'Essentials',
      note,
    };
    updateActiveProfile((p) => ({ ...p, customKitItems: [...p.customKitItems, newItem] }));
  };

  const handleResetKitItems = () => {
    updateActiveProfile((p) => ({ ...p, checkedKitIds: [] }));
  };

  const handleAddContact = (contact: Omit<EmergencyContact, 'id'>) => {
    updateActiveProfile((p) => ({
      ...p,
      contacts: [...p.contacts, { ...contact, id: `c-${Date.now()}` }],
    }));
  };

  const handleRemoveContact = (id: string) => {
    updateActiveProfile((p) => ({
      ...p,
      contacts: p.contacts.filter((c) => c.id !== id),
    }));
  };

  const handleQuizComplete = (score: number, total: number) => {
    const percent = Math.round((score / total) * 100);
    updateActiveProfile((p) => ({
      ...p,
      quizProgress: {
        bestScore: Math.max(p.quizProgress.bestScore, percent),
        totalAttempts: p.quizProgress.totalAttempts + 1,
        lastScore: score,
        lastTotal: total,
      },
    }));
  };

  const pageMeta: Record<TabId, { title: string; sub: string }> = {
    dashboard: { title: 'Aidquiz', sub: 'First-Aid & Emergency Response' },
    guides: { title: 'Guides', sub: 'Interactive Reading & Action Steps' },
    kit: { title: 'Preparing', sub: 'Emergency Kit & Contacts' },
    quiz: { title: 'Quizzes', sub: 'MCQ Practice & Answer Review' },
  };

  const navItems: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
    { id: 'dashboard', label: 'Home', icon: <Home size={20} /> },
    { id: 'guides', label: 'Guides', icon: <BookOpen size={20} /> },
    { id: 'kit', label: 'Preparing', icon: <BriefcaseMedical size={20} /> },
    { id: 'quiz', label: 'Quizzes', icon: <Brain size={20} /> },
  ];

  return (
    <div className="app-shell">
      <header className="top-bar">
        <button
          className="brand brand-btn"
          onClick={() => {
            setSelectedGuide(null);
            setActiveTab('dashboard');
          }}
          aria-label="Go to Home Dashboard"
        >
          <div className="brand-mark" aria-hidden="true">
            <Cross size={20} strokeWidth={2.75} />
          </div>
          <div style={{ textAlign: 'left' }}>
            <div className="brand-title">{pageMeta[activeTab].title}</div>
            <div className="brand-sub">{pageMeta[activeTab].sub}</div>
          </div>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {activeTab !== 'dashboard' && (
            <button
              className="pill-btn"
              onClick={() => {
                setSelectedGuide(null);
                setActiveTab('dashboard');
              }}
              aria-label="Back to Home"
            >
              <Home size={13} /> Home
            </button>
          )}
          <button
            className="icon-btn"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            aria-label="Toggle color theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </header>

      <main className="content page-enter" key={`${activeTab}-${selectedGuide?.id ?? 'list'}`}>
        {activeTab === 'dashboard' && (
          <Dashboard
            username={username}
            savedUsernames={savedUsernames}
            onSelectUsername={handleSelectUsername}
            guides={FIRST_AID_GUIDES}
            completedGuideIds={completedGuideIds}
            checkedCount={checkedKitIds.length}
            totalKitCount={allKitItems.length}
            quizProgress={quizProgress}
            onOpenGuide={handleOpenGuide}
            onNavigate={(tab) => {
              if (tab !== 'guides') setSelectedGuide(null);
              setActiveTab(tab);
            }}
          />
        )}

        {activeTab === 'guides' && (
          <GuidesView
            guides={FIRST_AID_GUIDES}
            selectedGuide={selectedGuide}
            onSelectGuide={setSelectedGuide}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            completedGuideIds={completedGuideIds}
            onToggleGuideCompleted={handleToggleGuideCompleted}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView
            questions={QUIZ_QUESTIONS}
            progress={quizProgress}
            onComplete={handleQuizComplete}
          />
        )}

        {activeTab === 'kit' && (
          <KitView
            items={allKitItems}
            checkedIds={checkedKitIds}
            onToggleItem={handleToggleKitItem}
            onAddItem={handleAddKitItem}
            onResetItems={handleResetKitItems}
            contacts={contacts}
            onAddContact={handleAddContact}
            onRemoveContact={handleRemoveContact}
          />
        )}
      </main>

      <nav className="bottom-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => {
              if (item.id === 'guides' && activeTab === 'guides') {
                setSelectedGuide(null);
              }
              setActiveTab(item.id);
            }}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
