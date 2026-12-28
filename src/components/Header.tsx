'use client';

import { motion } from 'framer-motion';
import { Flame, ShieldCheck, Sparkles, WandSparkles } from 'lucide-react';
import type { HeaderProps } from '@/types/game';

export function Header({ progress, language, onLanguageChange, onSwitchRealm }: HeaderProps) {
  const xpInLevel = progress.xp % 250;
  const xpPercent = Math.min(100, (xpInLevel / 250) * 100);
  const levelLabel = language === 'en' ? `Level ${progress.level}` : `Tahap ${progress.level}`;

  return (
    <header className="relative z-20 border-b-2 border-ink/10 bg-cream/95 px-4 pb-3 pt-3 backdrop-blur-md sm:px-7">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onSwitchRealm}
          className="group flex min-w-0 items-center gap-2 text-left"
          aria-label={language === 'en' ? 'Switch learning realm' : 'Tukar alam pembelajaran'}
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[14px] border-2 border-ink bg-sun shadow-[0_3px_0_#17324D] transition-transform group-hover:-rotate-3">
            <WandSparkles size={21} strokeWidth={2.6} />
          </span>
          <span className="min-w-0">
            <span className="font-display block truncate text-xl font-semibold leading-none tracking-tight">NurQuest</span>
            <span className="mt-1 block truncate text-[10px] font-extrabold uppercase tracking-[.16em] text-teal">Projek AI Rakyat Digital</span>
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-1 rounded-full border-2 border-ink/15 bg-white px-2.5 py-1.5 text-xs font-black text-ink sm:flex" title={language === 'en' ? 'Learning streak' : 'Rekod pembelajaran'}>
            <Flame size={16} className="text-coral" fill="currentColor" />
            {progress.streak}
          </div>
          <div className="hidden items-center gap-1 rounded-full border-2 border-ink/15 bg-white px-2.5 py-1.5 text-xs font-black text-ink sm:flex" title="Istiqamah shield">
            <ShieldCheck size={16} className="text-teal" />
            {progress.istiqamahShields}
          </div>
          <div className="flex rounded-full border-2 border-ink bg-white p-0.5 shadow-[0_3px_0_#17324D]" aria-label="Language">
            {(['en', 'bm'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => onLanguageChange(item)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-black uppercase transition-colors ${language === item ? 'bg-ink text-white' : 'text-ink/55 hover:text-ink'}`}
                aria-pressed={language === item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-[auto_1fr_auto] items-center gap-2.5">
        <span className="font-display text-xs font-semibold text-ink/70">{levelLabel}</span>
        <div className="h-3 overflow-hidden rounded-full border-2 border-ink bg-white" aria-label={`${progress.xp} XP`}>
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-teal to-[#68D5A7]"
            initial={{ width: 0 }}
            animate={{ width: `${xpPercent}%` }}
            transition={{ type: 'spring', stiffness: 90, damping: 18 }}
          />
        </div>
        <span className="flex items-center gap-1 text-xs font-black text-ink"><Sparkles size={14} className="text-[#E59F00]" />{progress.xp} XP</span>
      </div>
    </header>
  );
}
