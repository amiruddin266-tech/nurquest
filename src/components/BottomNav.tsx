'use client';

import { motion } from 'framer-motion';
import { Award, Map, NotebookTabs } from 'lucide-react';
import type { AppView, BottomNavProps } from '@/types/game';

const items: { id: AppView; icon: typeof Map; en: string; bm: string }[] = [
  { id: 'journey', icon: Map, en: 'Journey', bm: 'Jelajah' },
  { id: 'badges', icon: Award, en: 'Badges', bm: 'Lencana' },
  { id: 'parents', icon: NotebookTabs, en: 'Parents', bm: 'Ibu Bapa' },
];

export function BottomNav({ activeView, language, onViewChange }: BottomNavProps) {
  return (
    <nav className="absolute inset-x-0 bottom-0 z-30 border-t-2 border-ink/10 bg-white/95 px-3 pb-[max(.65rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl" aria-label="Main navigation">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        {items.map(({ id, icon: Icon, en, bm }) => {
          const active = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onViewChange(id)}
              className={`relative flex h-[58px] flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-black transition-colors ${active ? 'text-ink' : 'text-ink/45 hover:text-ink/75'}`}
            >
              {active && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-2xl border-2 border-ink bg-sun/80" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />}
              <Icon size={21} strokeWidth={active ? 2.8 : 2.2} className="relative" />
              <span className="relative">{language === 'en' ? en : bm}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
