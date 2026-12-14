import { LANGUAGE_MAP } from '../data/languages';
import type { LanguageCode } from '../types/lexora';

export interface SpeechSupportInfo {
  ttsSupported: boolean;
  recordingSupported: boolean;
  recognitionSupported: boolean;
}

export function getSpeechSupport(): SpeechSupportInfo {
  const hasWindow = typeof window !== 'undefined';
  const ttsSupported = hasWindow && 'speechSynthesis' in window;
  const recordingSupported =
    hasWindow &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined';
  const recognitionSupported =
    hasWindow &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  return { ttsSupported, recordingSupported, recognitionSupported };
}

export function speakText(
  text: string,
  languageCode: LanguageCode,
  rate = 0.95
): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const speechLang = LANGUAGE_MAP[languageCode]?.speechLang ?? 'en-US';
      utterance.lang = speechLang;
      utterance.rate = rate;
      utterance.pitch = 1;

      const voices = window.speechSynthesis.getVoices();
      const matchingVoice =
        voices.find((v) => v.lang.toLowerCase() === speechLang.toLowerCase()) ||
        voices.find((v) =>
          v.lang.toLowerCase().startsWith(languageCode.toLowerCase())
        );

      if (matchingVoice) {
        utterance.voice = matchingVoice;
      }

      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();
      window.speechSynthesis.speak(utterance);
    } catch {
      resolve();
    }
  });
}

export interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export interface SpeechRecognitionResultEventLike {
  results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }>>;
}

export function createSpeechRecognizer(
  languageCode: LanguageCode
): SpeechRecognitionLike | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as Record<string, unknown>;
  const Ctor = (win.SpeechRecognition || win.webkitSpeechRecognition) as
    | (new () => SpeechRecognitionLike)
    | undefined;
  if (!Ctor) return null;

  const recognizer = new Ctor();
  recognizer.lang = LANGUAGE_MAP[languageCode]?.speechLang ?? 'en-US';
  recognizer.interimResults = false;
  recognizer.maxAlternatives = 1;
  recognizer.continuous = false;
  return recognizer;
}
