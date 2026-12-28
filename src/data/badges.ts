import type { BadgeDef, UserProgress } from '@/types/game';

export const badges: BadgeDef[] = [
  {
    id: 'first-light',
    title: { en: 'First Light', bm: 'Cahaya Pertama' },
    description: { en: 'Your first quest is complete.', bm: 'Misi pertama anda selesai.' },
    icon: 'star',
    conditionText: { en: 'Complete 1 level', bm: 'Selesaikan 1 tahap' },
  },
  {
    id: 'bright-heart',
    title: { en: 'Bright Heart', bm: 'Hati Bercahaya' },
    description: { en: 'Kind learning, three times over.', bm: 'Belajar dengan baik sebanyak tiga kali.' },
    icon: 'heart',
    conditionText: { en: 'Complete 3 levels', bm: 'Selesaikan 3 tahap' },
  },
  {
    id: 'streak-spark',
    title: { en: 'Streak Spark', bm: 'Sinar Berturut' },
    description: { en: 'Your learning lantern stays bright.', bm: 'Tanglung pembelajaran terus bersinar.' },
    icon: 'flame',
    conditionText: { en: 'Reach a 3-day streak', bm: 'Capai 3 hari berturut-turut' },
  },
  {
    id: 'steady-shield',
    title: { en: 'Steady Shield', bm: 'Perisai Istiqamah' },
    description: { en: 'Consistency makes you strong.', bm: 'Istiqamah menjadikan anda kuat.' },
    icon: 'shield',
    conditionText: { en: 'Earn an Istiqamah shield', bm: 'Dapatkan perisai Istiqamah' },
  },
  {
    id: 'wisdom-seeker',
    title: { en: 'Wisdom Seeker', bm: 'Pencari Hikmah' },
    description: { en: 'Five stories are now in your heart.', bm: 'Lima kisah kini dalam ingatan anda.' },
    icon: 'award',
    conditionText: { en: 'Complete 5 levels', bm: 'Selesaikan 5 tahap' },
  },
  {
    id: 'perfect-moon',
    title: { en: 'Perfect Moon', bm: 'Bulan Sempurna' },
    description: { en: 'A perfect three-star quest.', bm: 'Misi tiga bintang yang sempurna.' },
    icon: 'moon',
    conditionText: { en: 'Score 3 stars', bm: 'Dapatkan 3 bintang' },
  },
];

export function getUnlockedBadgeIds(progress: UserProgress): string[] {
  const completed = Object.keys(progress.completedLevels).length;
  const perfect = Object.values(progress.completedLevels).some((stars) => stars === 3);
  return badges
    .filter((badge) => {
      if (badge.id === 'first-light') return completed >= 1;
      if (badge.id === 'bright-heart') return completed >= 3;
      if (badge.id === 'streak-spark') return progress.streak >= 3;
      if (badge.id === 'steady-shield') return progress.istiqamahShields >= 1;
      if (badge.id === 'wisdom-seeker') return completed >= 5;
      return perfect;
    })
    .map((badge) => badge.id);
}
