import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { VOCAB_CATEGORIES } from '../../data/languages';
import { useLexora } from '../../context/LexoraContext';
import type { ResolvedVocabItem } from '../../types/lexora';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

interface FlashcardDeckProps {
  cards: ResolvedVocabItem[];
  deckTitle?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  onEmptyAction?: () => void;
  emptyActionLabel?: string;
  onDeckFinished?: (summary: { knownCount: number; practiceCount: number }) => void;
  compact?: boolean;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({
  cards,
  deckTitle,
  emptyTitle = 'No cards in this deck',
  emptyDescription = 'Add words or choose another category to start practicing.',
  onEmptyAction,
  emptyActionLabel = 'Browse Vocabulary',
  onDeckFinished,
  compact = false,
}) => {
  const {
    state,
    isWordFavorite,
    isWordLearned,
    isWordNeedPractice,
    toggleFavoriteWord,
    markWordKnown,
    markWordNeedPractice,
    speak,
  } = useLexora();

  const [deck, setDeck] = useState<ResolvedVocabItem[]>(cards);
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownInSession, setKnownInSession] = useState<string[]>([]);
  const [practiceInSession, setPracticeInSession] = useState<string[]>([]);
  const [sessionComplete, setSessionComplete] = useState(false);

  // Sync deck when source cards identity/length changes
  const cardsKey = cards.map((c) => c.id).join('|');
  useEffect(() => {
    setDeck(cards);
    setIndex(0);
    setIsFlipped(false);
    setKnownInSession([]);
    setPracticeInSession([]);
    setSessionComplete(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardsKey]);

  const currentCard = deck[index];

  const handleNext = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    if (index + 1 < deck.length) {
      setIndex((i) => i + 1);
    } else {
      setSessionComplete(true);
      onDeckFinished?.({
        knownCount: knownInSession.length,
        practiceCount: practiceInSession.length,
      });
    }
  }, [deck.length, index, knownInSession.length, practiceInSession.length, onDeckFinished]);

  const handlePrev = useCallback(() => {
    if (index > 0) {
      setIsFlipped(false);
      setIndex((i) => i - 1);
    }
  }, [index]);

  const handleShuffle = () => {
    setDeck((prev) => shuffleArray(prev));
    setIndex(0);
    setIsFlipped(false);
    setSessionComplete(false);
  };

  const handleRestart = () => {
    setIndex(0);
    setIsFlipped(false);
    setKnownInSession([]);
    setPracticeInSession([]);
    setSessionComplete(false);
  };

  const handleMarkKnown = () => {
    if (!currentCard) return;
    markWordKnown(currentCard.id);
    const nextKnown = knownInSession.includes(currentCard.id)
      ? knownInSession
      : [...knownInSession, currentCard.id];
    const nextPractice = practiceInSession.filter((id) => id !== currentCard.id);
    setKnownInSession(nextKnown);
    setPracticeInSession(nextPractice);

    setIsFlipped(false);
    if (index + 1 < deck.length) {
      setIndex((i) => i + 1);
    } else {
      setSessionComplete(true);
      onDeckFinished?.({
        knownCount: nextKnown.length,
        practiceCount: nextPractice.length,
      });
    }
  };

  const handleMarkNeedPractice = () => {
    if (!currentCard) return;
    markWordNeedPractice(currentCard.id);
    const nextPractice = practiceInSession.includes(currentCard.id)
      ? practiceInSession
      : [...practiceInSession, currentCard.id];
    const nextKnown = knownInSession.filter((id) => id !== currentCard.id);
    setPracticeInSession(nextPractice);
    setKnownInSession(nextKnown);

    setIsFlipped(false);
    if (index + 1 < deck.length) {
      setIndex((i) => i + 1);
    } else {
      setSessionComplete(true);
      onDeckFinished?.({
        knownCount: nextKnown.length,
        practiceCount: nextPractice.length,
      });
    }
  };

  // Keyboard shortcuts (Space to flip, Left/Right arrows to navigate)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (sessionComplete || deck.length === 0) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sessionComplete, deck.length, handleNext, handlePrev]);

  if (deck.length === 0) {
    return (
      <Card className="text-center py-12 space-y-3">
        <h3 className="text-lg font-display font-extrabold text-main">{emptyTitle}</h3>
        <p className="text-sm text-muted max-w-md mx-auto">{emptyDescription}</p>
        {onEmptyAction && (
          <div className="pt-2">
            <Button onClick={onEmptyAction}>{emptyActionLabel}</Button>
          </div>
        )}
      </Card>
    );
  }

  if (sessionComplete) {
    return (
      <Card padding="lg" className="text-center space-y-5 max-w-xl mx-auto">
        <div className="w-14 h-14 rounded-2xl bg-[#58CC02] text-white flex items-center justify-center mx-auto shadow-md">
          <Sparkles className="w-7 h-7" />
        </div>
        <div>
          <h3 className="text-2xl font-display font-extrabold text-main">
            Flashcard Session Complete!
          </h3>
          <p className="text-sm text-muted mt-1">
            You reviewed all {deck.length} cards{deckTitle ? ` in ${deckTitle}` : ''}.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
          <div className="p-3.5 rounded-2xl bg-soft-green/45 border border-[#58CC02]/30">
            <div className="text-2xl font-display font-extrabold text-[#46A302] dark:text-[#58CC02]">
              {knownInSession.length}
            </div>
            <div className="text-xs font-bold text-main mt-0.5">Marked Known</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30">
            <div className="text-2xl font-display font-extrabold text-amber-600 dark:text-amber-400">
              {practiceInSession.length}
            </div>
            <div className="text-xs font-bold text-main mt-0.5">Need Practice</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button variant="outline" onClick={handleRestart}>
            <RotateCcw className="w-4 h-4" />
            Review All Again
          </Button>
          <Button
            onClick={() => {
              setDeck((prev) => shuffleArray(prev));
              handleRestart();
            }}
          >
            <Shuffle className="w-4 h-4" />
            Shuffle & Restart
          </Button>
        </div>
      </Card>
    );
  }

  const progressPct = Math.round(((index + 1) / deck.length) * 100);
  const fav = isWordFavorite(currentCard.id);
  const learned = isWordLearned(currentCard.id);
  const needPractice = isWordNeedPractice(currentCard.id);
  const categoryName =
    VOCAB_CATEGORIES.find((c) => c.id === currentCard.category)?.label ??
    currentCard.category;

  return (
    <div className="space-y-5 max-w-2xl mx-auto">
      {/* Progress & Shuffle Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs font-bold">
          <span className="text-main">
            Card {index + 1} of {deck.length}
            {deckTitle ? ` • ${deckTitle}` : ''}
          </span>
          <div className="flex items-center gap-3">
            <span className="text-[#46A302] dark:text-[#58CC02]">
              Known: {knownInSession.length}
            </span>
            <span className="text-amber-600 dark:text-amber-400">
              Practice: {practiceInSession.length}
            </span>
            <Button variant="outline" size="sm" onClick={handleShuffle}>
              <Shuffle className="w-3.5 h-3.5" />
              Shuffle
            </Button>
          </div>
        </div>

        <div className="h-2.5 w-full rounded-full bg-card border border-theme overflow-hidden">
          <div
            className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* 3D Flip Card */}
      <div className="perspective-1000">
        <motion.div
          className={`relative w-full ${compact ? 'min-h-[270px]' : 'min-h-[320px] sm:min-h-[340px]'} preserve-3d cursor-pointer`}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.45, type: 'spring', stiffness: 220, damping: 24 }}
          onClick={() => setIsFlipped((f) => !f)}
          role="button"
          tabIndex={0}
          aria-label={isFlipped ? 'Flip card to front' : 'Flip card to reveal translation'}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              setIsFlipped((f) => !f);
            }
          }}
        >
          {/* FRONT SIDE */}
          <div className="absolute inset-0 backface-hidden bg-card border border-theme rounded-3xl shadow-card p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-full bg-elevated border border-theme text-[11px] font-bold text-muted">
                  {categoryName}
                </span>
                {learned && (
                  <span className="px-2.5 py-1 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-[11px] font-bold">
                    Learned
                  </span>
                )}
                {needPractice && (
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-[11px] font-bold">
                    Need Practice
                  </span>
                )}
              </div>

              <div
                className="flex items-center gap-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => speak(currentCard.word)}
                  aria-label={`Play pronunciation for ${currentCard.word}`}
                  className="p-2.5 rounded-xl bg-elevated border border-theme text-[#46A302] dark:text-[#58CC02] hover:bg-soft-green/50 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavoriteWord(currentCard.id)}
                  aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
                  className={`p-2.5 rounded-xl border cursor-pointer ${
                    fav
                      ? 'bg-rose-500/10 border-rose-500/40 text-rose-500'
                      : 'bg-elevated border-theme text-muted hover:text-main'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <div className="text-center my-auto py-4">
              <div className="text-[11px] font-bold uppercase tracking-widest text-muted mb-2">
                Target Word
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-main">
                {currentCard.word}
              </h2>
              {state.settings.showPhonetics && currentCard.phonetic && (
                <p className="text-sm text-muted font-mono mt-2">{currentCard.phonetic}</p>
              )}
            </div>

            <div className="text-center text-xs font-semibold text-muted">
              Click card or press Space to flip
            </div>
          </div>

          {/* BACK SIDE */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-elevated border-2 border-[#58CC02]/45 rounded-3xl shadow-card p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-[11px] font-bold">
                Translation & Context
              </span>
              <div
                className="flex items-center gap-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => speak(currentCard.sentence)}
                  aria-label="Play example sentence"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-theme text-xs font-bold text-[#46A302] dark:text-[#58CC02] hover:bg-soft-green/40 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Hear Sentence
                </button>
              </div>
            </div>

            <div className="text-center my-auto space-y-3 py-2">
              <div>
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#46A302] dark:text-[#58CC02]">
                  {currentCard.meaning}
                </div>
                {currentCard.phonetic && (
                  <div className="text-xs text-muted font-mono mt-1">
                    {currentCard.phonetic}
                  </div>
                )}
              </div>

              <div className="p-3.5 rounded-2xl bg-card border border-theme text-left space-y-1 max-w-lg mx-auto">
                <p className="text-xs sm:text-sm font-semibold text-main">
                  {currentCard.sentence}
                </p>
                <p className="text-xs text-muted">{currentCard.sentenceTranslation}</p>
              </div>
            </div>

            <div className="text-center text-xs font-semibold text-muted">
              Click card to flip back
            </div>
          </div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={index === 0}
            className="flex-1 sm:flex-none"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>
          <Button
            variant="outline"
            onClick={handleNext}
            className="flex-1 sm:flex-none"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={handleMarkNeedPractice}
            className="flex-1 sm:flex-none border-amber-500/40 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10"
          >
            <AlertCircle className="w-4 h-4" />
            Need Practice
          </Button>
          <Button
            onClick={handleMarkKnown}
            className="flex-1 sm:flex-none"
          >
            <Check className="w-4 h-4" />
            Mark as Known
          </Button>
        </div>
      </div>
    </div>
  );
};
