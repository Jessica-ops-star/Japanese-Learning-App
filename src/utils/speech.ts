export function speakJapanese(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  // Strip parenthetical notes or brackets for cleaner pronunciation
  const clean = text
    .replace(/（.*?）/g, '')
    .replace(/［.*?］/g, '')
    .replace(/〜/g, '')
    .trim();
  const utterance = new SpeechSynthesisUtterance(clean || text);
  utterance.lang = 'ja-JP';
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}
