'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, BrainCircuit, CalendarDays, Check, LockKeyhole, RotateCcw, ShieldCheck, Target } from 'lucide-react';
import type { ParentSummaryProps } from '@/types/game';

export function ParentSummary({ language, progress, onReset }: ParentSummaryProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const completed = Object.keys(progress.completedLevels).length;
  const accuracy = progress.totalQuestionsAnswered === 0 ? 0 : Math.round((progress.totalCorrectAnswers / progress.totalQuestionsAnswered) * 100);
  const topicEntries = Object.entries(progress.lastScoreByTopic).slice(-3).reverse();
  const insight = completed === 0
    ? (language === 'en' ? 'Complete a first quest to unlock a personalised learning insight.' : 'Selesaikan misi pertama untuk membuka pandangan pembelajaran peribadi.')
    : accuracy >= 80
      ? (language === 'en' ? 'Strong recall this week. Ask your learner to retell one story in their own words to deepen understanding.' : 'Ingatan sangat baik minggu ini. Minta pelajar menceritakan semula satu kisah dengan kata-kata sendiri.')
      : (language === 'en' ? 'Confidence is growing. Replaying one recent story will help turn new ideas into lasting memory.' : 'Keyakinan semakin meningkat. Mengulang satu kisah terkini membantu mengukuhkan ingatan.');

  return (
    <main className="min-h-full bg-[#F3F0E8] px-4 pb-32 pt-6 sm:px-9">
      <div className="mx-auto max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-[.16em] text-teal"><BarChart3 size={15} />{language === 'en' ? 'Grown-up view' : 'Paparan dewasa'}</span>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{language === 'en' ? 'Learning at a Glance' : 'Ringkasan Pembelajaran'}</h1>
          <p className="mt-1 text-sm font-bold text-ink/55">{language === 'en' ? 'A calm summary, without rankings or pressure.' : 'Ringkasan tenang, tanpa kedudukan atau tekanan.'}</p>
        </motion.div>

        <motion.section className="mt-6 overflow-hidden rounded-[1.7rem] border-2 border-ink bg-night text-white shadow-[0_6px_0_#17324D]" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }}>
          <div className="relative p-5 sm:p-7">
            <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-teal/25 blur-2xl" />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[.15em] text-sun"><BrainCircuit size={15} />{language === 'en' ? 'Smart weekly insight' : 'Pandangan pintar mingguan'}</span>
            <p className="relative mt-4 max-w-xl font-display text-xl font-medium leading-relaxed sm:text-2xl">“{insight}”</p>
            <p className="relative mt-4 flex items-center gap-2 text-[10px] font-bold text-white/55"><LockKeyhole size={13} />{language === 'en' ? 'Calculated on this device from gameplay only.' : 'Dikira pada peranti ini daripada aktiviti permainan sahaja.'}</p>
          </div>
        </motion.section>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: Check, value: String(completed), en: 'Quests done', bm: 'Misi selesai', color: 'bg-[#D8F3E9]' },
            { icon: Target, value: `${accuracy}%`, en: 'Accuracy', bm: 'Ketepatan', color: 'bg-[#FFF0C9]' },
            { icon: CalendarDays, value: String(progress.streak), en: 'Day streak', bm: 'Hari berturut', color: 'bg-[#FFE0DC]' },
            { icon: ShieldCheck, value: String(progress.istiqamahShields), en: 'Shields', bm: 'Perisai', color: 'bg-[#E4E0FA]' },
          ].map(({ icon: Icon, value, en, bm, color }, index) => (
            <motion.div key={en} className={`rounded-2xl border-2 border-ink/15 p-4 ${color}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 + index * .04 }}>
              <Icon size={19} className="text-ink/55" />
              <div className="font-display mt-2 text-3xl font-semibold">{value}</div>
              <div className="text-[9px] font-black uppercase tracking-[.12em] text-ink/45">{language === 'en' ? en : bm}</div>
            </motion.div>
          ))}
        </div>

        <section className="soft-card mt-5 p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl font-semibold">{language === 'en' ? 'Recent story recall' : 'Ingatan kisah terkini'}</h2>
              <p className="text-xs font-bold text-ink/50">{language === 'en' ? 'Latest score by quest' : 'Skor terkini mengikut misi'}</p>
            </div>
            <BarChart3 size={23} className="text-teal" />
          </div>
          <div className="mt-5 space-y-4">
            {topicEntries.length > 0 ? topicEntries.map(([topic, value]) => (
              <div key={topic}>
                <div className="mb-1.5 flex justify-between gap-4 text-xs font-extrabold"><span className="truncate">{topic}</span><span>{value}/3</span></div>
                <div className="h-3 overflow-hidden rounded-full border-2 border-ink/15 bg-[#ECE8DC]"><motion.div className="h-full bg-teal" initial={{ width: 0 }} animate={{ width: `${(value / 3) * 100}%` }} /></div>
              </div>
            )) : <p className="rounded-xl border-2 border-dashed border-ink/15 p-5 text-center text-xs font-bold text-ink/45">{language === 'en' ? 'Recent scores will appear here after a quest.' : 'Skor terkini akan muncul selepas satu misi.'}</p>}
          </div>
        </section>

        <section className="mt-5 rounded-2xl border-2 border-coral/25 bg-[#FFF2EF] p-5">
          <h2 className="font-display text-lg font-semibold">{language === 'en' ? 'Demo controls' : 'Kawalan demo'}</h2>
          <p className="mt-1 text-xs font-bold leading-relaxed text-ink/55">{language === 'en' ? 'Clear this device’s saved progress and return to onboarding.' : 'Kosongkan kemajuan pada peranti ini dan kembali ke pengenalan.'}</p>
          {!confirmReset ? (
            <button type="button" onClick={() => setConfirmReset(true)} className="mt-4 inline-flex items-center gap-2 rounded-xl border-2 border-coral bg-white px-4 py-2.5 text-xs font-black text-[#A43D35]"><RotateCcw size={15} />Reset Demo Progress</button>
          ) : (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-black">{language === 'en' ? 'Are you sure?' : 'Adakah anda pasti?'}</span>
              <button type="button" onClick={onReset} className="rounded-xl border-2 border-ink bg-coral px-4 py-2 text-xs font-black text-white">{language === 'en' ? 'Yes, reset' : 'Ya, set semula'}</button>
              <button type="button" onClick={() => setConfirmReset(false)} className="rounded-xl border-2 border-ink/20 bg-white px-4 py-2 text-xs font-black">{language === 'en' ? 'Cancel' : 'Batal'}</button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
