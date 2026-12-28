export type Language = 'en' | 'bm';
export type AgeGroupId = 'explorers' | 'seekers' | 'knights';
export type AppView = 'journey' | 'badges' | 'parents';
export type QuizPhase = 'intro' | 'question' | 'result';

export interface LocalizedText {
  en: string;
  bm: string;
}

export interface Question {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  hint: LocalizedText;
  funFact: LocalizedText;
}

export type IllustrationKey =
  | 'elephant'
  | 'whale'
  | 'hoopoe'
  | 'ark'
  | 'cave'
  | 'staff'
  | 'lantern'
  | 'stars'
  | 'quran'
  | 'camel';

export interface LevelData {
  id: string;
  ageGroup: AgeGroupId;
  order: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  surahRef: string;
  illustration: IllustrationKey;
  storyIntro: LocalizedText;
  xpReward: number;
  questions: Question[];
}

export interface BadgeDef {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: 'star' | 'heart' | 'flame' | 'shield' | 'award' | 'moon';
  conditionText: LocalizedText;
}

export interface UserProgress {
  selectedAgeGroup: AgeGroupId | null;
  language: Language;
  xp: number;
  level: number;
  streak: number;
  istiqamahShields: number;
  lastPlayedDate: string | null;
  completedLevels: Record<string, number>;
  unlockedBadges: string[];
  totalCorrectAnswers: number;
  totalQuestionsAnswered: number;
  lastScoreByTopic: Record<string, number>;
}

export interface AgeGroupInfo {
  id: AgeGroupId;
  age: string;
  name: LocalizedText;
  tagline: LocalizedText;
  accent: string;
  illustration: IllustrationKey;
}

export interface HeaderProps {
  progress: UserProgress;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onSwitchRealm: () => void;
}

export interface BottomNavProps {
  activeView: AppView;
  language: Language;
  onViewChange: (view: AppView) => void;
}

export interface AgeSelectorModalProps {
  open: boolean;
  language: Language;
  onSelect: (ageGroup: AgeGroupId) => void;
  onClose?: () => void;
}

export interface JourneyMapProps {
  levels: LevelData[];
  language: Language;
  progress: UserProgress;
  onLevelSelect: (level: LevelData) => void;
}

export interface QuizPlayerProps {
  level: LevelData;
  language: Language;
  onExit: () => void;
  onComplete: (level: LevelData, score: number, stars: number) => void;
}

export interface BadgesModalProps {
  language: Language;
  progress: UserProgress;
}

export interface ParentSummaryProps {
  language: Language;
  progress: UserProgress;
  onReset: () => void;
}

export interface IllustrationProps {
  type: IllustrationKey;
  className?: string;
  label?: string;
}

export interface QuizAnswerState {
  selectedIndex: number | null;
  isCorrect: boolean | null;
  showHint: boolean;
}
