'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { AgeSelectorModal } from '@/components/AgeSelectorModal';
import { BadgesModal } from '@/components/BadgesModal';
import { BottomNav } from '@/components/BottomNav';
import { Header } from '@/components/Header';
import { JourneyMap } from '@/components/JourneyMap';
import { ParentSummary } from '@/components/ParentSummary';
import { QuizPlayer } from '@/components/QuizPlayer';
import { getUnlockedBadgeIds } from '@/data/badges';
import { getLevelsForAgeGroup } from '@/data/levels';
import { defaultProgress, loadProgress, resetProgress, saveProgress } from '@/lib/storage';
import type { AgeGroupId, AppView, Language, LevelData, UserProgress } from '@/types/game';

export function NurQuestApp() {
  const [isMounted, setIsMounted] = useState(false);
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [view, setView] = useState<AppView>('journey');
  const [activeLevel, setActiveLevel] = useState<LevelData | null>(null);
  const [showAgeSelector, setShowAgeSelector] = useState(false);

  useEffect(() => {
    let mounted = true;
    const storedProgress = loadProgress();
    queueMicrotask(() => {
      if (mounted) {
        setProgress(storedProgress);
        setShowAgeSelector(storedProgress.selectedAgeGroup === null);
        setIsMounted(true);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    saveProgress(progress);
  }, [isMounted, progress]);

  function chooseAgeGroup(ageGroup: AgeGroupId): void {
    setProgress((current) => ({ ...current, selectedAgeGroup: ageGroup }));
    setShowAgeSelector(false);
    setView('journey');
  }

  function changeLanguage(language: Language): void {
    setProgress((current) => ({ ...current, language }));
  }

  function completeLevel(level: LevelData, score: number, stars: number): void {
    setProgress((current) => {
      const today = new Date().toISOString().slice(0, 10);
      const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
      const isNewCompletion = current.completedLevels[level.id] === undefined;
      const currentBest = current.completedLevels[level.id] ?? 0;
      let streak = current.streak;
      if (current.lastPlayedDate !== today) {
        streak = current.lastPlayedDate === yesterday ? current.streak + 1 : 1;
      }
      const earnedShield = current.lastPlayedDate !== today && streak > 0 && streak % 3 === 0;
      const xp = current.xp + (isNewCompletion ? level.xpReward : Math.round(level.xpReward / 5));
      const nextProgress: UserProgress = {
        ...current,
        xp,
        level: Math.floor(xp / 250) + 1,
        streak,
        istiqamahShields: current.istiqamahShields + (earnedShield ? 1 : 0),
        lastPlayedDate: today,
        completedLevels: { ...current.completedLevels, [level.id]: Math.max(currentBest, stars) },
        totalCorrectAnswers: current.totalCorrectAnswers + score,
        totalQuestionsAnswered: current.totalQuestionsAnswered + level.questions.length,
        lastScoreByTopic: { ...current.lastScoreByTopic, [level.title[current.language]]: score },
        unlockedBadges: current.unlockedBadges,
      };
      return { ...nextProgress, unlockedBadges: getUnlockedBadgeIds(nextProgress) };
    });
    setActiveLevel(null);
  }

  function resetDemo(): void {
    resetProgress();
    setProgress(defaultProgress);
    setView('journey');
    setActiveLevel(null);
    setShowAgeSelector(true);
  }

  if (!isMounted) {
    return (
      <div className="app-shell bg-twilight grid place-items-center">
        <div className="text-center text-white">
          <motion.div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border-2 border-white/50 bg-sun text-ink shadow-[0_5px_0_#17324D]" animate={{ y: [0, -7, 0], rotate: [-2, 2, -2] }} transition={{ duration: 1.7, repeat: Infinity }}><Sparkles size={30} /></motion.div>
          <div className="font-display mt-5 text-2xl font-semibold">NurQuest</div>
          <div className="mt-1 text-[10px] font-black uppercase tracking-[.22em] text-sun">Gathering light...</div>
        </div>
      </div>
    );
  }

  const currentLevels = progress.selectedAgeGroup ? getLevelsForAgeGroup(progress.selectedAgeGroup) : [];

  return (
    <div className="app-shell paper-texture flex flex-col">
      <Header progress={progress} language={progress.language} onLanguageChange={changeLanguage} onSwitchRealm={() => setShowAgeSelector(true)} />
      <div className="relative min-h-0 flex-1 overflow-y-auto scrollbar-hide">
        {view === 'journey' && <JourneyMap levels={currentLevels} language={progress.language} progress={progress} onLevelSelect={setActiveLevel} />}
        {view === 'badges' && <BadgesModal language={progress.language} progress={progress} />}
        {view === 'parents' && <ParentSummary language={progress.language} progress={progress} onReset={resetDemo} />}
      </div>
      <BottomNav activeView={view} language={progress.language} onViewChange={setView} />
      <AgeSelectorModal
        open={showAgeSelector}
        language={progress.language}
        onSelect={chooseAgeGroup}
        onClose={progress.selectedAgeGroup ? () => setShowAgeSelector(false) : undefined}
      />
      {activeLevel && <QuizPlayer level={activeLevel} language={progress.language} onExit={() => setActiveLevel(null)} onComplete={completeLevel} />}
    </div>
  );
}
