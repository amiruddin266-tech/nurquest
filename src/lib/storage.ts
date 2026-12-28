import type { UserProgress } from '@/types/game';

export const STORAGE_KEY = 'nurquest_save_v1';

export const defaultProgress: UserProgress = {
  selectedAgeGroup: null,
  language: 'en',
  xp: 0,
  level: 1,
  streak: 0,
  istiqamahShields: 1,
  lastPlayedDate: null,
  completedLevels: {},
  unlockedBadges: [],
  totalCorrectAnswers: 0,
  totalQuestionsAnswered: 0,
  lastScoreByTopic: {},
};

function isProgress(value: unknown): value is UserProgress {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    (record.selectedAgeGroup === null ||
      record.selectedAgeGroup === 'explorers' ||
      record.selectedAgeGroup === 'seekers' ||
      record.selectedAgeGroup === 'knights') &&
    (record.language === 'en' || record.language === 'bm') &&
    typeof record.xp === 'number' &&
    typeof record.completedLevels === 'object'
  );
}

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return defaultProgress;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultProgress;
    const parsed: unknown = JSON.parse(stored);
    return isProgress(parsed) ? { ...defaultProgress, ...parsed } : defaultProgress;
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage may be unavailable in privacy mode; gameplay still works in memory.
  }
}

export function resetProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // No-op when storage is unavailable.
  }
}
