export type SpeechErrorReason =
  | 'unsupported'
  | 'no-korean-voice'
  | 'blocked'
  | 'timeout'
  | 'failed';

export interface SpeechIssue {
  reason: SpeechErrorReason;
  text: string;
  message: string;
  tip: string;
  isInAppBrowser: boolean;
}

type SpeechStatusListener = (issue: SpeechIssue | null) => void;

const listeners = new Set<SpeechStatusListener>();
const START_TIMEOUT_MS = 2500;
const CANCEL_RESTART_DELAY_MS = 60;

// Keep strong references to avoid premature GC in Chrome / Safari.
let activeUtterance: SpeechSynthesisUtterance | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesLoaded = false;
let initialized = false;
let requestCounter = 0;
let startTimer: ReturnType<typeof setTimeout> | null = null;
let restartTimer: ReturnType<typeof setTimeout> | null = null;

function clearTimers(): void {
  if (startTimer !== null) {
    clearTimeout(startTimer);
    startTimer = null;
  }
  if (restartTimer !== null) {
    clearTimeout(restartTimer);
    restartTimer = null;
  }
}

function getSpeechSynthesisSafe(): SpeechSynthesis | null {
  if (typeof window === 'undefined') return null;
  try {
    if (
      'speechSynthesis' in window &&
      typeof window.speechSynthesis?.speak === 'function' &&
      typeof SpeechSynthesisUtterance === 'function'
    ) {
      return window.speechSynthesis;
    }
  } catch {
    return null;
  }
  return null;
}

function normalizeLangTag(lang: string): string {
  return (lang || '').replace(/_/g, '-').toLowerCase();
}

function detectEnvironment() {
  if (typeof navigator === 'undefined') {
    return { isIOS: false, isAndroid: false, isInAppBrowser: false };
  }
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const isInAppBrowser =
    /Line\/|Instagram|FBAN|FBAV|MicroMessenger|Twitter|TikTok|Snapchat|Threads/i.test(
      ua,
    );
  return { isIOS, isAndroid, isInAppBrowser };
}

function pickKoreanVoice(
  voices: SpeechSynthesisVoice[],
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const koVoices = voices.filter((v) => {
    const tag = normalizeLangTag(v.lang);
    return tag === 'ko-kr' || tag.startsWith('ko-');
  });
  if (!koVoices.length) return null;

  // Prefer exact ko-KR local voices (reliable offline on iOS/Android),
  // then any exact ko-KR voice (e.g. Google Korean on desktop Chrome),
  // then any Korean voice.
  const exactKoKr = koVoices.filter((v) => normalizeLangTag(v.lang) === 'ko-kr');
  const preferredLocal =
    exactKoKr.find((v) => v.localService) ??
    koVoices.find((v) => v.localService);

  return preferredLocal ?? exactKoKr[0] ?? koVoices[0] ?? null;
}

function refreshVoices(synth: SpeechSynthesis): SpeechSynthesisVoice[] {
  try {
    const list = synth.getVoices?.() ?? [];
    if (list.length > 0) {
      cachedVoices = list;
      voicesLoaded = true;
    }
  } catch {
    // Some WebViews throw when querying voices before init
  }
  return cachedVoices;
}

function notifyIssue(issue: SpeechIssue | null): void {
  listeners.forEach((listener) => listener(issue));
}

function buildIssue(reason: SpeechErrorReason, text: string): SpeechIssue {
  const { isIOS, isAndroid, isInAppBrowser } = detectEnvironment();

  if (reason === 'unsupported') {
    return {
      reason,
      text,
      message: '目前瀏覽器不支援內建韓文發音',
      tip: isInAppBrowser
        ? '你似乎使用 App 內建瀏覽器，建議改用 Safari 或 Chrome 開啟，或點下方 Google 翻譯聽發音。'
        : '建議改用最新版的 Safari 或 Chrome 開啟，或點下方使用 Google 翻譯聽發音。',
      isInAppBrowser,
    };
  }

  if (reason === 'no-korean-voice') {
    return {
      reason,
      text,
      message: '裝置尚未安裝韓文（ko-KR）語音包',
      tip: isIOS
        ? 'iPhone 可至「設定 → 輔助使用 → 語音內容 → 聲音 → 韓文」下載語音，或直接使用下方 Google 翻譯聽發音。'
        : isAndroid
        ? 'Android 可至「設定 → 文字轉語音（Google 語音）→ 安裝韓文語音資料」，或直接使用下方 Google 翻譯。'
        : '請在系統語言／語音設定新增「韓文（韓國）」，或直接使用下方 Google 翻譯聽發音。',
      isInAppBrowser,
    };
  }

  if (reason === 'blocked') {
    return {
      reason,
      text,
      message: '語音播放被瀏覽器暫時阻擋',
      tip: isIOS
        ? '請確認已關閉 iPhone 側邊靜音鍵並調高音量，再重新點擊喇叭按鈕。'
        : '請確認裝置媒體音量已開啟，並再點擊一次喇叭按鈕。',
      isInAppBrowser,
    };
  }

  if (reason === 'timeout') {
    return {
      reason,
      text,
      message: '沒有偵測到語音輸出，手機可能靜音或瀏覽器受限',
      tip: isInAppBrowser
        ? 'QR Code 掃描開啟的內建瀏覽器常無法播放 TTS，建議右上角選擇「以 Safari／Chrome 開啟」，或直接點 Google 翻譯聽發音。'
        : isIOS
        ? '請確認關閉側邊靜音鍵並調高媒體音量；若仍無聲音，可先改用下方 Google 翻譯聽發音。'
        : '請確認已開啟媒體音量與裝置已下載韓文語音，或先改用下方 Google 翻譯聽發音。',
      isInAppBrowser,
    };
  }

  return {
    reason: 'failed',
    text,
    message: '韓文發音播放失敗',
    tip: isInAppBrowser
      ? '建議改用 Safari 或 Chrome 開啟此頁面，或點下方使用 Google 翻譯聽發音。'
      : '請稍後再試一次，或先點下方使用 Google 翻譯聽發音。',
    isInAppBrowser,
  };
}

type AudioSessionLike = { type?: string };

let silentAudioEl: HTMLAudioElement | null = null;
let silentAudioUrl: string | null = null;

function createSilentWavUrl(): string | null {
  try {
    const sampleRate = 8000;
    const sampleCount = 2000; // 0.25s silence
    const buffer = new ArrayBuffer(44 + sampleCount);
    const view = new DataView(buffer);
    const writeStr = (offset: number, s: string) => {
      for (let i = 0; i < s.length; i++) {
        view.setUint8(offset + i, s.charCodeAt(i));
      }
    };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + sampleCount, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true); // PCM chunk size
    view.setUint16(20, 1, true); // PCM format
    view.setUint16(22, 1, true); // mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate, true); // byte rate
    view.setUint16(32, 1, true); // block align
    view.setUint16(34, 8, true); // bits per sample
    writeStr(36, 'data');
    view.setUint32(40, sampleCount, true);
    new Uint8Array(buffer, 44).fill(128); // 8-bit PCM silence
    return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
  } catch {
    return null;
  }
}

function getSilentAudioElement(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (silentAudioEl) return silentAudioEl;
  const url = createSilentWavUrl();
  if (!url) return null;
  silentAudioUrl = url;
  const audio = new Audio(url);
  audio.loop = true;
  audio.preload = 'auto';
  audio.muted = false;
  audio.volume = 1;
  audio.setAttribute('playsinline', '');
  audio.setAttribute('webkit-playsinline', '');
  audio.setAttribute('x-webkit-airplay', 'deny');
  silentAudioEl = audio;
  return audio;
}

function startIosSilentUnlock(): void {
  if (!detectEnvironment().isIOS) return;
  try {
    const audio = getSilentAudioElement();
    if (!audio) return;
    if (audio.paused) {
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Ignore play rejection if blocked
        });
      }
    }
  } catch {
    // Ignore unsupported audio errors
  }
}

function stopIosSilentUnlock(): void {
  if (!silentAudioEl) return;
  try {
    silentAudioEl.pause();
    silentAudioEl.currentTime = 0;
  } catch {
    // Ignore pause/reset errors
  }
}

function ensurePlaybackAudioSession(): void {
  if (typeof navigator === 'undefined') return;
  try {
    const audioSession = (
      navigator as Navigator & { audioSession?: AudioSessionLike }
    ).audioSession;
    if (audioSession && audioSession.type !== 'playback') {
      audioSession.type = 'playback';
    }
  } catch {
    // Ignore unsupported or restricted audioSession implementations
  }
}

export function initSpeechSynthesis(): () => void {
  ensurePlaybackAudioSession();
  const synth = getSpeechSynthesisSafe();
  if (!synth || initialized) {
    return () => {};
  }
  initialized = true;

  // Trigger async voice list loading immediately on page mount
  refreshVoices(synth);

  const handleVoicesChanged = () => {
    refreshVoices(synth);
  };

  if (typeof synth.addEventListener === 'function') {
    synth.addEventListener('voiceschanged', handleVoicesChanged);
  } else if ('onvoiceschanged' in synth) {
    synth.onvoiceschanged = handleVoicesChanged;
  }

  return () => {
    clearTimers();
    stopIosSilentUnlock();
    if (silentAudioUrl) {
      try {
        URL.revokeObjectURL(silentAudioUrl);
      } catch {
        // Ignore revoke errors
      }
      silentAudioUrl = null;
      silentAudioEl = null;
    }
    if (typeof synth.removeEventListener === 'function') {
      synth.removeEventListener('voiceschanged', handleVoicesChanged);
    }
    initialized = false;
  };
}

export function subscribeSpeechStatus(listener: SpeechStatusListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function dismissSpeechIssue(): void {
  notifyIssue(null);
}

export function getGoogleTranslateUrl(text: string): string {
  return `https://translate.google.com/?sl=ko&tl=zh-TW&text=${encodeURIComponent(text)}&op=translate`;
}

export async function copyKoreanText(text: string): Promise<boolean> {
  if (!text || typeof window === 'undefined') return false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below for restricted mobile WebViews
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function speakKorean(text: string, rate = 0.9): void {
  const cleanText = text.trim();
  if (!cleanText || typeof window === 'undefined') return;

  ensurePlaybackAudioSession();
  initSpeechSynthesis();
  const synth = getSpeechSynthesisSafe();
  if (!synth) {
    notifyIssue(buildIssue('unsupported', cleanText));
    return;
  }

  startIosSilentUnlock();

  clearTimers();
  notifyIssue(null);

  const myRequestId = ++requestCounter;
  const voices = refreshVoices(synth);
  const koVoice = pickKoreanVoice(voices);
  const missingKoreanVoice = voicesLoaded && voices.length > 0 && !koVoice;

  const runSpeak = () => {
    if (myRequestId !== requestCounter) return;
    try {
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = koVoice?.lang
        ? koVoice.lang.replace(/_/g, '-')
        : 'ko-KR';
      if (koVoice) {
        utter.voice = koVoice;
      }
      utter.rate = rate;
      utter.pitch = 1;
      utter.volume = 1;

      let started = false;
      activeUtterance = utter;

      startTimer = setTimeout(() => {
        if (myRequestId !== requestCounter || started) return;
        stopIosSilentUnlock();
        notifyIssue(
          buildIssue(
            missingKoreanVoice ? 'no-korean-voice' : 'timeout',
            cleanText,
          ),
        );
      }, START_TIMEOUT_MS);

      utter.onstart = () => {
        if (myRequestId !== requestCounter) return;
        started = true;
        if (startTimer !== null) {
          clearTimeout(startTimer);
          startTimer = null;
        }
        notifyIssue(null);
      };

      utter.onend = () => {
        if (myRequestId !== requestCounter) return;
        clearTimers();
        stopIosSilentUnlock();
        activeUtterance = null;
      };

      utter.onerror = (event) => {
        if (myRequestId !== requestCounter) return;
        clearTimers();
        activeUtterance = null;
        const err = (event?.error || '').toLowerCase();
        // Rapid taps intentionally cancel previous audio — not a real error.
        if (err === 'canceled' || err === 'interrupted') return;
        stopIosSilentUnlock();
        if (err === 'not-allowed') {
          notifyIssue(buildIssue('blocked', cleanText));
        } else if (
          err === 'language-unavailable' ||
          err === 'voice-unavailable' ||
          missingKoreanVoice
        ) {
          notifyIssue(buildIssue('no-korean-voice', cleanText));
        } else {
          notifyIssue(buildIssue('failed', cleanText));
        }
      };

      // Unstick paused queues common on Android / desktop Chrome
      if (synth.paused) {
        synth.resume();
      }
      synth.speak(utter);
    } catch {
      if (myRequestId !== requestCounter) return;
      clearTimers();
      stopIosSilentUnlock();
      activeUtterance = null;
      notifyIssue(buildIssue('failed', cleanText));
    }
  };

  // Avoid calling cancel() synchronously right before speak() when idle,
  // which causes iOS Safari / Chrome to swallow the new utterance.
  if (synth.speaking || synth.pending) {
    try {
      synth.cancel();
    } catch {
      // Ignore cancel errors
    }
    restartTimer = setTimeout(runSpeak, CANCEL_RESTART_DELAY_MS);
  } else {
    // Call synchronously inside user click/tap handler to satisfy mobile autoplay rules.
    runSpeak();
  }
}

export function formatDurationZh(seconds: number): string {
  const s = Math.max(1, Math.round(seconds) || 1);
  if (s < 60) return `${s} 秒`;
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins} 分 ${rem} 秒`;
}
