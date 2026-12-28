'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { Illustration } from '@/components/Illustrations';
import type { AgeGroupInfo, AgeSelectorModalProps } from '@/types/game';

const groups: AgeGroupInfo[] = [
  { id: 'explorers', age: '2–6', name: { en: 'Little Explorers', bm: 'Penjelajah Cilik' }, tagline: { en: 'Colours, sounds & simple wonders', bm: 'Warna, bunyi & keajaiban mudah' }, accent: 'bg-[#A9E5D5]', illustration: 'elephant' },
  { id: 'seekers', age: '7–10', name: { en: 'Story Seekers', bm: 'Pencari Kisah' }, tagline: { en: 'Stories, choices & bright discoveries', bm: 'Kisah, pilihan & penemuan ceria' }, accent: 'bg-[#FFDCA0]', illustration: 'hoopoe' },
  { id: 'knights', age: '11–15', name: { en: 'Knowledge Knights', bm: 'Kesatria Ilmu' }, tagline: { en: 'Ideas, reflection & real-life wisdom', bm: 'Idea, renungan & hikmah kehidupan' }, accent: 'bg-[#CFC7F5]', illustration: 'stars' },
];

export function AgeSelectorModal({ open, language, onSelect, onClose }: AgeSelectorModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="absolute inset-0 z-50 flex items-end justify-center bg-night/65 p-3 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="realm-title"
            className="relative max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border-2 border-ink bg-cream p-5 shadow-[0_8px_0_#17324D] sm:p-7"
            initial={{ y: 50, scale: .96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 50, scale: .96 }} transition={{ type: 'spring', stiffness: 280, damping: 25 }}
          >
            {onClose && (
              <button type="button" onClick={onClose} className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-white" aria-label="Close"><X size={18} /></button>
            )}
            <div className="pr-10">
              <span className="inline-flex rounded-full bg-teal/15 px-3 py-1 text-[11px] font-black uppercase tracking-[.14em] text-teal">{language === 'en' ? 'Choose your path' : 'Pilih laluan anda'}</span>
              <h2 id="realm-title" className="font-display mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{language === 'en' ? 'Where shall we begin?' : 'Di manakah kita bermula?'}</h2>
              <p className="mt-1 text-sm font-bold text-ink/60">{language === 'en' ? 'Every realm follows the learner’s age and pace.' : 'Setiap alam mengikut umur dan rentak pelajar.'}</p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {groups.map((group, index) => (
                <motion.button
                  key={group.id}
                  type="button"
                  onClick={() => onSelect(group.id)}
                  className={`btn-3d group overflow-hidden p-3 text-left ${group.accent}`}
                  initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 + index * .06 }}
                  whileHover={{ y: -3 }}
                >
                  <div className="relative overflow-hidden rounded-xl border-2 border-ink/20 bg-night">
                    <Illustration type={group.illustration} className="aspect-[1.45] w-full" label={group.name[language]} />
                    <span className="absolute right-2 top-2 rounded-full border-2 border-ink bg-white px-2.5 py-1 text-xs font-black">{group.age}</span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-semibold leading-tight">{group.name[language]}</h3>
                  <p className="mt-1 min-h-10 text-xs font-extrabold leading-relaxed text-ink/60">{group.tagline[language]}</p>
                  <span className="mt-3 flex items-center gap-1.5 text-xs font-black uppercase tracking-wider"><Check size={16} />{language === 'en' ? 'Enter realm' : 'Masuk alam'}</span>
                </motion.button>
              ))}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
