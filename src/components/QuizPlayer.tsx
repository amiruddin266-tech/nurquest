'use client';

import { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen, Check, Lightbulb, RotateCcw, Sparkles, Star, Volume2, X } from 'lucide-react';
import { Illustration } from '@/components/Illustrations';
import { speakText, stopSpeech } from '@/lib/speech';
import type { QuizAnswerState, QuizPhase, QuizPlayerProps } from '@/types/game';

const emptyAnswer: QuizAnswerState = { selectedIndex: null, isCorrect: null, showHint: false };

export function QuizPlayer({ level, language, onExit, onComplete }: QuizPlayerProps) {
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState<QuizAnswerState>(emptyAnswer);
  const question = level.questions[questionIndex];
  const stars = useMemo(() => (score === 3 ? 3 : score === 2 ? 2 : 1), [score]);

  useEffect(() => {
    if (phase === 'result') {
      const colors = ['#FFD166', '#22A699', '#FF7A68', '#FFFFFF'];
      confetti({ particleCount: 80, spread: 72, origin: { y: .62 }, colors, disableForReducedMotion: true });
    }
    return () => stopSpeech();
  }, [phase]);

  function chooseAnswer(index: number): void {
    if (answer.selectedIndex !== null) return;
    const correct = index === question.correctIndex;
    setAnswer({ selectedIndex: index, isCorrect: correct, showHint: false });
    if (correct) setScore((value) => value + 1);
  }

  function continueQuiz(): void {
    if (questionIndex === level.questions.length - 1) {
      setPhase('result');
      return;
    }
    setQuestionIndex((value) => value + 1);
    setAnswer(emptyAnswer);
  }

  function replay(): void {
    setPhase('intro');
    setQuestionIndex(0);
    setScore(0);
    setAnswer(emptyAnswer);
  }

  return (
    <div className="absolute inset-0 z-40 overflow-y-auto bg-twilight scrollbar-hide">
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-night/70 px-4 py-3 text-white backdrop-blur-lg sm:px-7">
        <button type="button" onClick={onExit} className="grid h-10 w-10 place-items-center rounded-full border-2 border-white/25 bg-white/10 hover:bg-white/20" aria-label={language === 'en' ? 'Leave quest' : 'Keluar misi'}>
          {phase === 'intro' ? <X size={20} /> : <ArrowLeft size={20} />}
        </button>
        <div className="min-w-0 px-3 text-center">
          <div className="font-display truncate text-sm font-semibold sm:text-base">{level.title[language]}</div>
          <div className="text-[9px] font-black uppercase tracking-[.18em] text-sun">{level.surahRef}</div>
        </div>
        <div className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-black text-sun">+{level.xpReward} XP</div>
      </div>

      <AnimatePresence mode="wait">
        {phase === 'intro' && (
          <motion.main key="intro" className="mx-auto flex min-h-[calc(100%-66px)] max-w-2xl items-center p-4 py-8 sm:p-8" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
            <section className="w-full overflow-hidden rounded-[2rem] border-2 border-ink bg-cream shadow-[0_9px_0_#17324D]">
              <div className="relative h-64 overflow-hidden bg-night sm:h-80">
                <Illustration type={level.illustration} className="h-full w-full" label={level.title[language]} />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream to-transparent" />
                <span className="absolute left-5 top-5 rounded-full border-2 border-ink bg-sun px-3 py-1 text-xs font-black uppercase tracking-wider">{language === 'en' ? 'Story stop' : 'Hentian kisah'} {level.order}</span>
              </div>
              <div className="relative -mt-4 p-6 pt-0 sm:p-8 sm:pt-0">
                <BookOpen size={25} className="mb-3 text-teal" />
                <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{level.title[language]}</h1>
                <p className="mt-2 text-sm font-extrabold text-coral">{level.subtitle[language]}</p>
                <p className="mt-4 text-[15px] font-bold leading-7 text-ink/75 sm:text-base">{level.storyIntro[language]}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-[auto_1fr]">
                  <button type="button" onClick={() => speakText(level.storyIntro[language], language)} className="btn-3d flex items-center justify-center gap-2 bg-white px-5 py-3.5 text-sm font-black">
                    <Volume2 size={19} />{language === 'en' ? 'Read aloud' : 'Baca kuat'}
                  </button>
                  <button type="button" onClick={() => setPhase('question')} className="btn-3d flex items-center justify-center gap-2 bg-teal px-6 py-3.5 text-sm font-black text-white">
                    {language === 'en' ? 'Start 3-question quest' : 'Mulakan misi 3 soalan'}<ArrowRight size={19} />
                  </button>
                </div>
              </div>
            </section>
          </motion.main>
        )}

        {phase === 'question' && (
          <motion.main key={`question-${question.id}`} className="mx-auto min-h-[calc(100%-66px)] max-w-2xl p-4 py-7 sm:p-8" initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -22 }}>
            <div className="flex items-center gap-3 text-white">
              <span className="text-xs font-black uppercase tracking-wider">{language === 'en' ? 'Question' : 'Soalan'} {questionIndex + 1}/3</span>
              <div className="flex flex-1 gap-1.5">
                {level.questions.map((item, index) => <span key={item.id} className={`h-2 flex-1 rounded-full border border-white/20 ${index <= questionIndex ? 'bg-sun' : 'bg-white/15'}`} />)}
              </div>
            </div>

            <section className="mt-5 rounded-[2rem] border-2 border-ink bg-cream p-5 shadow-[0_9px_0_#17324D] sm:p-8">
              <div className="flex gap-4">
                <div className="hidden h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-ink sm:block"><Illustration type={level.illustration} className="h-full w-full" /></div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[.16em] text-teal">{language === 'en' ? 'Think & choose' : 'Fikir & pilih'}</span>
                  <h2 className="font-display mt-2 text-2xl font-semibold leading-tight sm:text-3xl">{question.prompt[language]}</h2>
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                {question.options.map((option, index) => {
                  const selected = answer.selectedIndex === index;
                  const correctOption = answer.selectedIndex !== null && index === question.correctIndex;
                  const wrongSelected = selected && answer.isCorrect === false;
                  return (
                    <motion.button
                      key={option.en}
                      type="button"
                      disabled={answer.selectedIndex !== null}
                      onClick={() => chooseAnswer(index)}
                      whileTap={answer.selectedIndex === null ? { scale: .985 } : undefined}
                      className={`flex min-h-14 items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-extrabold transition-colors sm:text-base ${correctOption ? 'border-[#187D68] bg-[#CEF5E8]' : wrongSelected ? 'border-[#C64C42] bg-[#FFE0DC]' : 'border-ink/20 bg-white hover:border-ink/55'}`}
                    >
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border-2 text-xs font-black ${correctOption ? 'border-[#187D68] bg-teal text-white' : wrongSelected ? 'border-[#C64C42] bg-coral text-white' : 'border-ink/25 bg-cream'}`}>{correctOption ? <Check size={16} /> : String.fromCharCode(65 + index)}</span>
                      <span>{option[language]}</span>
                    </motion.button>
                  );
                })}
              </div>

              {answer.selectedIndex === null ? (
                <div className="mt-5 flex justify-center">
                  <button type="button" onClick={() => setAnswer((value) => ({ ...value, showHint: !value.showHint }))} className="flex items-center gap-2 rounded-full border-2 border-ink/20 bg-white px-4 py-2 text-xs font-black text-ink/65 hover:border-ink/50">
                    <Lightbulb size={16} className="text-[#D89400]" />{answer.showHint ? (language === 'en' ? 'Hide hint' : 'Tutup petunjuk') : (language === 'en' ? 'Need a hint?' : 'Perlu petunjuk?')}
                  </button>
                  <AnimatePresence>{answer.showHint && <motion.p className="absolute mt-12 max-w-sm rounded-xl border-2 border-ink bg-sun px-4 py-2 text-center text-xs font-bold shadow-[0_3px_0_#17324D]" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{question.hint[language]}</motion.p>}</AnimatePresence>
                </div>
              ) : (
                <motion.div className={`mt-5 rounded-2xl border-2 p-4 ${answer.isCorrect ? 'border-[#187D68] bg-[#E0F8F0]' : 'border-[#D4685D] bg-[#FFF0ED]'}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="flex items-start gap-3">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${answer.isCorrect ? 'bg-teal text-white' : 'bg-coral text-white'}`}>{answer.isCorrect ? <Sparkles size={19} /> : <Lightbulb size={19} />}</span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{answer.isCorrect ? (language === 'en' ? 'Brilliant!' : 'Cemerlang!') : (language === 'en' ? 'Good try — now you know!' : 'Cubaan yang baik — kini anda tahu!')}</h3>
                      <p className="mt-1 text-xs font-bold leading-relaxed text-ink/65"><strong>{language === 'en' ? 'Fun fact: ' : 'Fakta menarik: '}</strong>{question.funFact[language]}</p>
                    </div>
                  </div>
                  <button type="button" onClick={continueQuiz} className="btn-3d mt-4 flex w-full items-center justify-center gap-2 bg-teal px-5 py-3 text-sm font-black text-white">
                    {questionIndex === 2 ? (language === 'en' ? 'See my result' : 'Lihat keputusan') : (language === 'en' ? 'Next question' : 'Soalan seterusnya')}<ArrowRight size={18} />
                  </button>
                </motion.div>
              )}
            </section>
          </motion.main>
        )}

        {phase === 'result' && (
          <motion.main key="result" className="mx-auto flex min-h-[calc(100%-66px)] max-w-xl items-center p-4 py-8 sm:p-8" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }}>
            <section className="w-full rounded-[2rem] border-2 border-ink bg-cream p-6 text-center shadow-[0_9px_0_#17324D] sm:p-9">
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border-2 border-ink bg-sun shadow-[0_5px_0_#17324D]"><Sparkles size={42} /></div>
              <span className="mt-5 block text-[10px] font-black uppercase tracking-[.2em] text-teal">{language === 'en' ? 'Quest complete' : 'Misi selesai'}</span>
              <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight">{language === 'en' ? 'Light gathered!' : 'Cahaya dikumpul!'}</h2>
              <p className="mt-2 text-sm font-bold text-ink/60">{language === 'en' ? `You answered ${score} of 3 correctly.` : `Anda menjawab ${score} daripada 3 dengan betul.`}</p>
              <div className="my-6 flex justify-center gap-2">
                {[1, 2, 3].map((star) => <motion.span key={star} initial={{ opacity: 0, y: 15, rotate: -15 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: .15 + star * .12, type: 'spring' }}><Star size={52} fill={star <= stars ? '#FFD166' : '#E2DDD0'} className={star <= stars ? 'text-[#BC7A00]' : 'text-ink/15'} strokeWidth={2.2} /></motion.span>)}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border-2 border-ink/15 bg-white p-3"><div className="font-display text-2xl font-semibold text-teal">+{level.xpReward}</div><div className="text-[9px] font-black uppercase tracking-wider text-ink/45">XP</div></div>
                <div className="rounded-2xl border-2 border-ink/15 bg-white p-3"><div className="font-display text-2xl font-semibold text-coral">{stars}/3</div><div className="text-[9px] font-black uppercase tracking-wider text-ink/45">{language === 'en' ? 'Stars' : 'Bintang'}</div></div>
              </div>
              <button type="button" onClick={() => onComplete(level, score, stars)} className="btn-3d mt-5 flex w-full items-center justify-center gap-2 bg-teal px-5 py-3.5 text-sm font-black text-white">{language === 'en' ? 'Continue journey' : 'Teruskan jelajah'}<ArrowRight size={18} /></button>
              <button type="button" onClick={replay} className="mt-4 inline-flex items-center gap-2 text-xs font-black text-ink/55 hover:text-ink"><RotateCcw size={15} />{language === 'en' ? 'Play this quest again' : 'Main semula misi ini'}</button>
            </section>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
