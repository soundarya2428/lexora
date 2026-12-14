import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mic,
  Play,
  Square,
  Volume2,
} from 'lucide-react';
import { VOCAB_CATEGORIES } from '../../data/languages';
import { useLexora, useTargetLanguageInfo } from '../../context/LexoraContext';
import {
  createSpeechRecognizer,
  getSpeechSupport,
  type SpeechRecognitionLike,
} from '../../services/speech';
import type { VocabCategoryId } from '../../types/lexora';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

export const PronunciationSection: React.FC = () => {
  const { state, targetVocab, incrementPronunciationAttempt, speak } = useLexora();
  const targetLang = useTargetLanguageInfo();
  const support = useMemo(() => getSpeechSupport(), []);

  const [categoryFilter, setCategoryFilter] = useState<VocabCategoryId | 'all'>('all');
  const [practiceMode, setPracticeMode] = useState<'word' | 'sentence'>('word');
  const [index, setIndex] = useState(0);

  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<string | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const recognizerRef = useRef<SpeechRecognitionLike | null>(null);

  const items = useMemo(() => {
    const filtered =
      categoryFilter === 'all'
        ? targetVocab
        : targetVocab.filter((v) => v.category === categoryFilter);
    return filtered.length > 0 ? filtered : targetVocab;
  }, [targetVocab, categoryFilter]);

  const currentItem = items[index] ?? items[0];

  useEffect(() => {
    setIndex(0);
    setRecordedUrl(null);
    setTranscript(null);
    setMicError(null);
  }, [categoryFilter, targetLang.code]);

  useEffect(() => {
    return () => {
      if (recordedUrl) URL.revokeObjectURL(recordedUrl);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      try {
        recognizerRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, [recordedUrl]);

  const startRecording = async () => {
    if (!support.recordingSupported) {
      setMicError(
        'Microphone recording is not supported in this browser. You can still listen to reference audio and practice aloud.'
      );
      return;
    }

    setMicError(null);
    setTranscript(null);
    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl);
      setRecordedUrl(null);
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
        stream.getTracks().forEach((t) => t.stop());
        incrementPronunciationAttempt(1);
        if (currentItem && !completedIds.includes(currentItem.id)) {
          setCompletedIds((prev) => [...prev, currentItem.id]);
        }
      };

      recorder.start();
      mediaRecorderRef.current = recorder;
      setIsRecording(true);

      // Optional browser speech-to-text transcript (no accuracy claim)
      const recognizer = createSpeechRecognizer(targetLang.code);
      if (recognizer) {
        recognizerRef.current = recognizer;
        recognizer.onresult = (event) => {
          const text = event.results?.[0]?.[0]?.transcript;
          if (text) setTranscript(text);
        };
        recognizer.onerror = () => {
          // Ignore optional recognizer errors
        };
        try {
          recognizer.start();
        } catch {
          // Ignore if already started
        }
      }
    } catch {
      setMicError(
        'Microphone permission was denied or no microphone was found. Please allow microphone access in your browser settings.'
      );
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    try {
      recognizerRef.current?.stop();
    } catch {
      // ignore
    }
    setIsRecording(false);
  };

  if (!currentItem) {
    return (
      <Card className="text-center py-10">
        <p className="text-sm text-muted">No pronunciation items available.</p>
      </Card>
    );
  }

  const targetText =
    practiceMode === 'word' ? currentItem.word : currentItem.sentence;
  const translationText =
    practiceMode === 'word'
      ? currentItem.meaning
      : currentItem.sentenceTranslation;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main">
            Pronunciation Practice
          </h1>
          <p className="text-sm text-muted mt-0.5">
            Listen to {targetLang.name} reference audio, record your voice, and compare by ear.
          </p>
        </div>

        <div className="px-3.5 py-2 rounded-2xl bg-card border border-theme text-xs font-bold text-main self-start">
          Attempts: {state.pronunciationAttempts} • Completed: {completedIds.length}
        </div>
      </div>

      {!support.ttsSupported && (
        <Card className="border-amber-500/40 bg-amber-500/10 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-main">
            Browser Text-to-Speech (Web Speech API) is not supported in this browser.
          </p>
        </Card>
      )}

      {/* Controls Bar */}
      <Card padding="sm" className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-app border border-theme">
          <button
            type="button"
            onClick={() => setPracticeMode('word')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              practiceMode === 'word' ? 'bg-[#58CC02] text-white' : 'text-muted'
            }`}
          >
            Words
          </button>
          <button
            type="button"
            onClick={() => setPracticeMode('sentence')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              practiceMode === 'sentence' ? 'bg-[#58CC02] text-white' : 'text-muted'
            }`}
          >
            Sentences
          </button>
        </div>

        <select
          aria-label="Filter pronunciation by category"
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value as VocabCategoryId | 'all')
          }
          className="px-3 py-1.5 rounded-xl bg-app border border-theme text-xs font-semibold text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
        >
          <option value="all">All Categories</option>
          {VOCAB_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </Card>

      {/* Main Pronunciation Card */}
      <Card padding="lg" className="space-y-6">
        <div className="flex items-center justify-between text-xs font-bold text-muted">
          <span>
            Item {index + 1} of {items.length}
          </span>
          {completedIds.includes(currentItem.id) && (
            <span className="inline-flex items-center gap-1 text-[#46A302] dark:text-[#58CC02]">
              <CheckCircle2 className="w-4 h-4" />
              Practiced
            </span>
          )}
        </div>

        <div className="text-center space-y-2 py-2">
          <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-main">
            {targetText}
          </h2>
          {currentItem.phonetic && (
            <p className="text-sm font-mono text-muted">{currentItem.phonetic}</p>
          )}
          <p className="text-base font-bold text-[#46A302] dark:text-[#58CC02]">
            {translationText}
          </p>
        </div>

        {/* Reference Audio Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="secondary"
            disabled={!support.ttsSupported}
            onClick={() => speak(targetText, targetLang.code, 0.95)}
          >
            <Volume2 className="w-4 h-4" />
            Listen (Normal)
          </Button>
          <Button
            variant="outline"
            disabled={!support.ttsSupported}
            onClick={() => speak(targetText, targetLang.code, 0.7)}
          >
            <Play className="w-4 h-4" />
            Listen Slowly (0.7x)
          </Button>
        </div>

        {/* Recording Controls */}
        <div className="p-5 rounded-2xl bg-elevated border border-theme space-y-4 text-center">
          <div className="text-xs font-bold uppercase tracking-wider text-muted">
            Your Voice Recording
          </div>

          <div className="flex justify-center">
            {!isRecording ? (
              <Button size="lg" onClick={startRecording}>
                <Mic className="w-5 h-5" />
                Record Pronunciation
              </Button>
            ) : (
              <Button variant="danger" size="lg" onClick={stopRecording}>
                <Square className="w-4 h-4 fill-current" />
                Stop Recording
              </Button>
            )}
          </div>

          {isRecording && (
            <p className="text-xs font-bold text-red-500 animate-pulse">
              Listening... Speak clearly into your microphone.
            </p>
          )}

          {micError && (
            <p className="text-xs text-red-500 font-medium max-w-md mx-auto" role="alert">
              {micError}
            </p>
          )}

          {recordedUrl && (
            <div className="space-y-2 pt-2">
              <audio controls src={recordedUrl} className="mx-auto w-full max-w-sm" />
              <p className="text-xs text-muted">
                Replay your recording and compare it with the reference audio above.
              </p>
              {transcript && (
                <div className="text-xs bg-card border border-theme rounded-xl px-3 py-2 inline-block">
                  Browser speech-to-text heard: <strong className="text-main">"{transcript}"</strong>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-2 border-t border-theme">
          <Button
            variant="outline"
            disabled={index === 0}
            onClick={() => {
              setIndex((i) => Math.max(0, i - 1));
              setRecordedUrl(null);
              setTranscript(null);
            }}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>
          <Button
            disabled={index + 1 >= items.length}
            onClick={() => {
              setIndex((i) => Math.min(items.length - 1, i + 1));
              setRecordedUrl(null);
              setTranscript(null);
            }}
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
};
