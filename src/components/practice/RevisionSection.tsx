import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Heart,
  Layers,
  RotateCcw,
  Target,
  Trash2,
  Volume2,
} from 'lucide-react';
import { useLexora, useTargetLanguageInfo } from '../../context/LexoraContext';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

type RevisionTab = 'need-practice' | 'mistakes' | 'favorites' | 'learned';

export const RevisionSection: React.FC = () => {
  const {
    state,
    targetVocab,
    isWordLearned,
    isWordFavorite,
    isWordNeedPractice,
    markWordKnown,
    markWordNeedPractice,
    clearWordNeedPractice,
    resolveIncorrectAnswer,
    openPracticeSection,
    openQuizSection,
    speak,
  } = useLexora();

  const targetLang = useTargetLanguageInfo();
  const [tab, setTab] = useState<RevisionTab>('need-practice');

  const needPracticeWords = useMemo(
    () => targetVocab.filter((v) => isWordNeedPractice(v.id)),
    [targetVocab, isWordNeedPractice]
  );

  const favoriteWords = useMemo(
    () => targetVocab.filter((v) => isWordFavorite(v.id)),
    [targetVocab, isWordFavorite]
  );

  const learnedWords = useMemo(
    () => targetVocab.filter((v) => isWordLearned(v.id)),
    [targetVocab, isWordLearned]
  );

  const targetMistakes = useMemo(
    () =>
      state.incorrectAnswers.filter(
        (m) => m.targetLanguage === state.profile.targetLanguage
      ),
    [state.incorrectAnswers, state.profile.targetLanguage]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main">
            Revision & Mistake Review
          </h1>
          <p className="text-sm text-muted mt-0.5">
            Focus on weak spots in {targetLang.name}: Need Practice words, missed quiz questions, and favorites.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="secondary"
            disabled={needPracticeWords.length === 0}
            onClick={() =>
              openPracticeSection('flashcards', { source: 'need-practice' })
            }
          >
            <Layers className="w-4 h-4" />
            Flashcards: Need Practice ({needPracticeWords.length})
          </Button>
          <Button
            size="sm"
            disabled={targetMistakes.length === 0}
            onClick={() => openQuizSection({ mode: 'mistakes' })}
          >
            <Target className="w-4 h-4" />
            Mistake Quiz ({targetMistakes.length})
          </Button>
        </div>
      </div>

      {/* Revision Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'need-practice' as const, label: `Need Practice (${needPracticeWords.length})` },
          { id: 'mistakes' as const, label: `Quiz Mistakes (${targetMistakes.length})` },
          { id: 'favorites' as const, label: `Favorites (${favoriteWords.length})` },
          { id: 'learned' as const, label: `Studied Words (${learnedWords.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              tab === t.id
                ? 'bg-[#58CC02] text-white'
                : 'bg-card border border-theme text-muted hover:text-main'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'mistakes' ? (
        targetMistakes.length === 0 ? (
          <Card className="text-center py-10 space-y-2">
            <p className="text-sm font-bold text-main">No incorrect quiz answers pending review</p>
            <p className="text-xs text-muted">
              Any missed questions from Practice Quizzes will appear here automatically.
            </p>
          </Card>
        ) : (
          <div className="space-y-3">
            {targetMistakes.map((m) => (
              <Card key={m.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <div className="text-[11px] font-bold uppercase text-muted">
                    {m.categoryLabel}
                  </div>
                  <div className="text-sm font-bold text-main">{m.prompt}</div>
                  <div className="text-xs text-red-500">Your answer: {m.userAnswer}</div>
                  <div className="text-xs font-bold text-[#46A302] dark:text-[#58CC02]">
                    Correct: {m.correctAnswer}
                  </div>
                  <p className="text-xs text-muted">{m.explanation}</p>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  className="shrink-0"
                  onClick={() => resolveIncorrectAnswer(m.id)}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Mark Reviewed
                </Button>
              </Card>
            ))}
          </div>
        )
      ) : (
        (() => {
          const activeList =
            tab === 'need-practice'
              ? needPracticeWords
              : tab === 'favorites'
                ? favoriteWords
                : learnedWords;

          if (activeList.length === 0) {
            return (
              <Card className="text-center py-10 space-y-2">
                <p className="text-sm font-bold text-main">Nothing in this revision list yet</p>
                <p className="text-xs text-muted">
                  Mark cards as "Need Practice" in Flashcards or heart words in Vocabulary Explorer to review them here.
                </p>
              </Card>
            );
          }

          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeList.map((item) => {
                const needPrac = isWordNeedPractice(item.id);
                const fav = isWordFavorite(item.id);

                return (
                  <Card key={item.id} className="flex flex-col justify-between space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-lg font-display font-extrabold text-main">
                            {item.word}
                          </h3>
                          {fav && <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />}
                        </div>
                        {item.phonetic && (
                          <div className="text-xs font-mono text-muted">{item.phonetic}</div>
                        )}
                        <div className="text-sm font-bold text-[#46A302] dark:text-[#58CC02] mt-1">
                          {item.meaning}
                        </div>
                        <p className="text-xs text-muted mt-1">{item.sentence}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => speak(item.word)}
                        aria-label={`Play ${item.word}`}
                        className="p-2 rounded-xl bg-elevated border border-theme text-[#46A302] dark:text-[#58CC02] cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-theme">
                      <Button
                        size="sm"
                        onClick={() => markWordKnown(item.id)}
                      >
                        <Check className="w-3.5 h-3.5" />
                        Mark Known
                      </Button>

                      {needPrac ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => clearWordNeedPractice(item.id)}
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Remove from Practice
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => markWordNeedPractice(item.id)}
                        >
                          <AlertCircle className="w-3.5 h-3.5" />
                          Move to Need Practice
                        </Button>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          );
        })()
      )}
    </div>
  );
};
