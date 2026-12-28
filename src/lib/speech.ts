import type { Language } from '@/types/game';

export function speakText(text: string, language: Language): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = language === 'bm' ? 'ms-MY' : 'en-MY';
  utterance.rate = language === 'bm' ? 0.88 : 0.92;
  utterance.pitch = 1.08;
  window.speechSynthesis.speak(utterance);
}

export function stopSpeech(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
}
