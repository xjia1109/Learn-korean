export function speakKorean(text: string, rate = 0.9): void {
  if (!text || typeof window === 'undefined') return;
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ko-KR';
    utter.rate = rate;
    const voices = window.speechSynthesis.getVoices?.() ?? [];
    const koVoice =
      voices.find((v) => v.lang.toLowerCase() === 'ko-kr') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('ko'));
    if (koVoice) {
      utter.voice = koVoice;
    }
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech synthesis errors in unsupported environments
  }
}

export function formatDurationZh(seconds: number): string {
  const s = Math.max(1, Math.round(seconds) || 1);
  if (s < 60) return `${s} 秒`;
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins} 分 ${rem} 秒`;
}
