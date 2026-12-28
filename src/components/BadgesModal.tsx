'use client';

import { motion } from 'framer-motion';
import { Award, Flame, Heart, LockKeyhole, Moon, Shield, Star, Trophy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { badges } from '@/data/badges';
import type { BadgesModalProps } from '@/types/game';

const iconMap: Record<(typeof badges)[number]['icon'], LucideIcon> = {
  star: Star,
  heart: Heart,
  flame: Flame,
  shield: Shield,
  award: Award,
  moon: Moon,
};

export function BadgesModal({ language, progress }: BadgesModalProps) {
  const unlockedCount = badges.filter((badge) => progress.unlockedBadges.includes(badge.id)).length;

  return (
    <main className="min-h-full bg-[#E9F5EF] px-4 pb-32 pt-6 sm:px-9">
      <div className="mx-auto max-w-2xl">
        <motion.div className="flex items-end justify-between" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div>
            <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-[.16em] text-teal"><Trophy size={15} />{language === 'en' ? 'Treasure shelf' : 'Rak khazanah'}</span>
            <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{language === 'en' ? 'Badges of Light' : 'Lencana Cahaya'}</h1>
            <p className="mt-1 text-sm font-bold text-ink/55">{language === 'en' ? 'Little milestones from a growing journey.' : 'Pencapaian kecil daripada jelajah yang berkembang.'}</p>
          </div>
          <div className="rounded-2xl border-2 border-ink bg-sun px-3 py-2 text-center shadow-[0_4px_0_#17324D]"><div className="font-display text-2xl font-semibold">{unlockedCount}/6</div><div className="text-[9px] font-black uppercase tracking-wider">{language === 'en' ? 'Found' : 'Ditemui'}</div></div>
        </motion.div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {badges.map((badge, index) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            const Icon = iconMap[badge.icon];
            return (
              <motion.article
                key={badge.id}
                className={`relative overflow-hidden rounded-[1.5rem] border-2 p-4 text-center ${unlocked ? 'border-ink bg-white shadow-[0_5px_0_#17324D]' : 'border-ink/15 bg-[#DCE7E1] text-ink/45'}`}
                initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .06 }}
              >
                <div className={`relative mx-auto grid h-24 w-24 place-items-center rounded-full border-2 ${unlocked ? 'border-ink bg-sun' : 'border-ink/20 bg-[#C8D3CD]'}`}>
                  <svg viewBox="0 0 96 96" className="absolute inset-0 h-full w-full" aria-hidden="true">
                    <path d="M48 5l8 9 12-3 4 12 12 4-3 12 9 9-9 9 3 12-12 4-4 12-12-3-8 9-9-9-12 3-4-12-12-4 3-12-9-9 9-9-3-12 12-4 4-12 12 3z" fill={unlocked ? '#FFD166' : '#C8D3CD'} stroke="#17324D" strokeWidth={unlocked ? 2.5 : 1.2} />
                  </svg>
                  {unlocked ? <Icon size={38} className="relative text-ink" strokeWidth={2.3} /> : <LockKeyhole size={30} className="relative" />}
                </div>
                <h2 className="font-display mt-3 text-lg font-semibold leading-tight">{badge.title[language]}</h2>
                <p className="mt-1 text-[11px] font-bold leading-relaxed opacity-70">{badge.description[language]}</p>
                <span className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-wider ${unlocked ? 'bg-teal/15 text-teal' : 'bg-ink/10'}`}>{badge.conditionText[language]}</span>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border-2 border-dashed border-teal/35 bg-white/55 p-4 text-center text-xs font-bold leading-relaxed text-ink/55">
          {language === 'en' ? 'Keep learning with care — badges celebrate consistency, not competition.' : 'Teruskan belajar dengan tekun — lencana meraikan istiqamah, bukan persaingan.'}
        </div>
      </div>
    </main>
  );
}
