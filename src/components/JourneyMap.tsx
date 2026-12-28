'use client';

import { motion } from 'framer-motion';
import { LockKeyhole, MapPin, Play, Star } from 'lucide-react';
import { Illustration } from '@/components/Illustrations';
import type { JourneyMapProps } from '@/types/game';

const realmCopy = {
  explorers: { en: 'Valley of Little Wonders', bm: 'Lembah Keajaiban Kecil' },
  seekers: { en: 'Trail of Living Stories', bm: 'Jejak Kisah Kehidupan' },
  knights: { en: 'Citadel of Bright Minds', bm: 'Kota Minda Cemerlang' },
};

export function JourneyMap({ levels, language, progress, onLevelSelect }: JourneyMapProps) {
  const group = levels[0]?.ageGroup ?? 'explorers';
  const completedCount = levels.filter((level) => progress.completedLevels[level.id] !== undefined).length;

  return (
    <main className="relative min-h-full overflow-hidden bg-[#F7EED5] px-4 pb-32 pt-6 sm:px-9">
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
        <svg viewBox="0 0 800 1100" className="h-full w-full" preserveAspectRatio="xMidYMin slice">
          <path d="M-50 110C140 20 223 143 410 72s294-12 450-83M-80 810c199-94 297 40 453-40s316-35 480-122" fill="none" stroke="#D7B878" strokeWidth="65" opacity=".22" />
          <circle cx="78" cy="350" r="46" fill="#A8D8C8" /><circle cx="727" cy="496" r="67" fill="#FFD59A" />
        </svg>
      </div>

      <motion.div className="relative mx-auto max-w-2xl" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-[.16em] text-teal"><MapPin size={15} />{language === 'en' ? 'Your journey' : 'Jelajah anda'}</span>
            <h1 className="font-display mt-2 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{realmCopy[group][language]}</h1>
            <p className="mt-1 text-sm font-bold text-ink/55">{language === 'en' ? `${completedCount} of 5 quests explored` : `${completedCount} daripada 5 misi diterokai`}</p>
          </div>
          <div className="shrink-0 rounded-2xl border-2 border-ink bg-white px-3 py-2 text-center shadow-[0_4px_0_#17324D]">
            <div className="font-display text-2xl font-semibold text-[#D89400]">{Object.values(progress.completedLevels).reduce((sum, value) => sum + value, 0)}</div>
            <div className="text-[9px] font-black uppercase tracking-wider text-ink/50">{language === 'en' ? 'Stars' : 'Bintang'}</div>
          </div>
        </div>

        <div className="relative mt-8 space-y-8 pb-8 sm:space-y-5">
          <svg className="pointer-events-none absolute left-1/2 top-12 h-[calc(100%-6rem)] w-32 -translate-x-1/2 overflow-visible" viewBox="0 0 128 720" preserveAspectRatio="none" aria-hidden="true">
            <path d="M64 0C122 75 8 135 64 210s57 136 0 210-55 137 0 210 34 72 0 90" fill="none" stroke="#17324D" strokeWidth="9" strokeLinecap="round" strokeDasharray="2 23" opacity=".24" />
          </svg>

          {levels.map((level, index) => {
            const previous = levels[index - 1];
            const unlocked = index === 0 || Boolean(previous && progress.completedLevels[previous.id]);
            const stars = progress.completedLevels[level.id] ?? 0;
            const alignRight = index % 2 === 1;
            return (
              <motion.div
                key={level.id}
                className={`relative flex ${alignRight ? 'justify-end' : 'justify-start'}`}
                initial={{ opacity: 0, x: alignRight ? 24 : -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * .07 }}
              >
                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onLevelSelect(level)}
                  className={`group relative grid w-[84%] grid-cols-[92px_1fr] items-center gap-3 rounded-[1.6rem] border-2 p-3 text-left transition-all sm:w-[67%] ${unlocked ? 'btn-3d border-ink bg-white hover:bg-[#FFFDF6]' : 'border-ink/20 bg-[#DDD7C9] text-ink/45'}`}
                >
                  <div className="relative overflow-hidden rounded-[1.15rem] border-2 border-ink/20 bg-night">
                    <Illustration type={level.illustration} className={`aspect-square h-full w-full object-cover ${unlocked ? '' : 'grayscale opacity-55'}`} label={level.title[language]} />
                    <span className="absolute left-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-sun text-[11px] font-black">{level.order}</span>
                  </div>
                  <div className="min-w-0 py-1">
                    <span className="text-[9px] font-black uppercase tracking-[.13em] text-teal">{level.surahRef}</span>
                    <h2 className="font-display mt-1 text-lg font-semibold leading-tight sm:text-xl">{level.title[language]}</h2>
                    <p className="mt-1 line-clamp-2 text-[11px] font-bold leading-snug text-ink/55">{level.subtitle[language]}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex gap-0.5" aria-label={`${stars} stars`}>
                        {[1, 2, 3].map((star) => <Star key={star} size={14} fill={star <= stars ? '#FFD166' : 'transparent'} className={star <= stars ? 'text-[#C88600]' : 'text-ink/20'} />)}
                      </div>
                      <span className={`grid h-7 w-7 place-items-center rounded-full border-2 ${unlocked ? 'border-ink bg-teal text-white' : 'border-ink/30 bg-white/40'}`}>
                        {unlocked ? <Play size={13} fill="currentColor" /> : <LockKeyhole size={13} />}
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </main>
  );
}
