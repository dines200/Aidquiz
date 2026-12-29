export type TabId = 'dashboard' | 'guides' | 'quiz' | 'kit';

export type GuideCategory = 'Critical' | 'Injury' | 'Medical' | 'Preparedness';

export interface FirstAidStep {
  title: string;
  detail: string;
}

export interface FirstAidGuide {
  id: string;
  title: string;
  shortLabel: string;
  category: GuideCategory;
  severity: 'high' | 'medium' | 'low';
  summary: string;
  icon: 'heart' | 'droplet' | 'flame' | 'wind' | 'bone' | 'zap' | 'thermometer' | 'shield';
  steps: FirstAidStep[];
  dos: string[];
  donts: string[];
  callEmergencyWhen: string;
}

export interface QuizQuestion {
  id: string;
  category: GuideCategory;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface KitItem {
  id: string;
  name: string;
  category: 'Essentials' | 'Bandages & Care' | 'Tools & Safety' | 'Documents';
  note: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
}

export interface QuizProgress {
  bestScore: number;
  totalAttempts: number;
  lastScore: number;
  lastTotal: number;
}

export interface UserProfileData {
  completedGuideIds: string[];
  checkedKitIds: string[];
  customKitItems: KitItem[];
  bookmarkedIds: string[];
  contacts: EmergencyContact[];
  quizProgress: QuizProgress;
}
