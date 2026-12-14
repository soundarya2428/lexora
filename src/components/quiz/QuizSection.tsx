import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  History,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react';
import { VOCAB_CATEGORIES } from '../../data/languages';
import { useLexora, useTargetLanguageInfo } from '../../context/LexoraContext';
import type {
  GrammarLesson,
  IncorrectQuizItem,
  QuizMatchPair,
  QuizQuestion,
  ResolvedVocabItem,
  VocabCategoryId,
} from '../../types/lexora';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildQuizQuestions(
  mode: 'mixed' | 'vocabulary' | 'grammar' | 'mistakes' | 'category',
  vocab: ResolvedVocabItem[],
  grammarLessons: GrammarLesson[],
  mistakes: IncorrectQuizItem[],
  category?: VocabCategoryId
): QuizQuestion[] {
  if (mode === 'mistakes' && mistakes.length > 0) {
    return mistakes.slice(0, 8).map((m, idx) => {
      const distractors = shuffle(
        vocab.filter((v) => v.meaning !== m.correctAnswer && v.word !== m.correctAnswer)
      )
        .slice(0, 3)
        .map((v) => v.meaning);
      const options = shuffle([m.correctAnswer, ...distractors]);
      return {
        id: `mistake-q-${m.id}-${idx}`,
        type: 'vocab',
        categoryLabel: `Mistake Review • ${m.categoryLabel}`,
        prompt: m.prompt,
        options,
        correctAnswer: m.correctAnswer,
        explanation: m.explanation,
        vocabId: m.vocabId,
      };
    });
  }

  const poolVocab =
    mode === 'category' && category
      ? vocab.filter((v) => v.category === category)
      : vocab;

  const shuffledVocab = shuffle(poolVocab.length >= 4 ? poolVocab : vocab);
  const questions: QuizQuestion[] = [];

  const buildMcq = (item: ResolvedVocabItem, idx: number): QuizQuestion => {
    const distractors = shuffle(
      vocab.filter((v) => v.id !== item.id && v.meaning !== item.meaning)
    )
      .slice(0, 3)
      .map((v) => v.meaning);
    return {
      id: `mcq-${item.id}-${idx}`,
      type: 'multiple-choice',
      categoryLabel: 'Multiple Choice',
      prompt: `What is the meaning of "${item.word}"?`,
      subPrompt: item.phonetic ? `Pronunciation: ${item.phonetic}` : undefined,
      options: shuffle([item.meaning, ...distractors]),
      correctAnswer: item.meaning,
      explanation: `"${item.word}" means "${item.meaning}". Example: ${item.sentence}`,
      vocabId: item.id,
    };
  };

  const buildFillBlank = (item: ResolvedVocabItem, idx: number): QuizQuestion => {
    const regex = new RegExp(escapeRegex(item.word), 'i');
    const blanked = regex.test(item.sentence)
      ? item.sentence.replace(regex, '___')
      : `${item.sentence} (___)`;
    const distractors = shuffle(
      vocab.filter((v) => v.id !== item.id && v.word !== item.word)
    )
      .slice(0, 3)
      .map((v) => v.word);
    return {
      id: `blank-${item.id}-${idx}`,
      type: 'fill-blank',
      categoryLabel: 'Fill in the Blanks',
      prompt: blanked,
      subPrompt: `Hint: ${item.sentenceTranslation}`,
      options: shuffle([item.word, ...distractors]),
      correctAnswer: item.word,
      explanation: `The missing word is "${item.word}" (${item.meaning}).`,
      vocabId: item.id,
    };
  };

  const buildTranslation = (item: ResolvedVocabItem, idx: number): QuizQuestion => {
    const distractors = shuffle(
      vocab.filter((v) => v.id !== item.id && v.sentenceTranslation !== item.sentenceTranslation)
    )
      .slice(0, 3)
      .map((v) => v.sentenceTranslation);
    return {
      id: `trans-${item.id}-${idx}`,
      type: 'sentence-translation',
      categoryLabel: 'Sentence Translation',
      prompt: `Select the best translation for: "${item.sentence}"`,
      options: shuffle([item.sentenceTranslation, ...distractors]),
      correctAnswer: item.sentenceTranslation,
      explanation: `"${item.sentence}" translates to "${item.sentenceTranslation}".`,
      vocabId: item.id,
    };
  };

  const buildMatching = (items: ResolvedVocabItem[], idx: number): QuizQuestion => {
    const pairs: QuizMatchPair[] = items.slice(0, 4).map((it) => ({
      id: it.id,
      word: it.word,
      meaning: it.meaning,
    }));
    return {
      id: `match-${idx}`,
      type: 'match-pairs',
      categoryLabel: 'Matching',
      prompt: 'Match each target word with its correct meaning.',
      matchPairs: pairs,
      correctAnswer: 'all-matched',
      explanation: pairs.map((p) => `${p.word} = ${p.meaning}`).join(' • '),
    };
  };

  const allGrammarQs = shuffle(
    grammarLessons.flatMap((lesson) =>
      lesson.quiz.map((gq) => ({
        lessonTitle: lesson.title,
        ...gq,
      }))
    )
  );

  if (mode === 'grammar') {
    allGrammarQs.slice(0, 6).forEach((gq, idx) => {
      questions.push({
        id: `gram-${gq.id}-${idx}`,
        type: 'grammar',
        categoryLabel: `Grammar • ${gq.lessonTitle}`,
        prompt: gq.prompt,
        options: gq.options,
        correctAnswer: gq.options[gq.correctIndex],
        explanation: gq.explanation,
      });
    });
    return questions;
  }

  if (mode === 'vocabulary' || mode === 'category') {
    if (shuffledVocab[0]) questions.push(buildMcq(shuffledVocab[0], 0));
    if (shuffledVocab[1]) questions.push(buildFillBlank(shuffledVocab[1], 1));
    if (shuffledVocab[2]) questions.push(buildTranslation(shuffledVocab[2], 2));
    if (shuffledVocab.length >= 7) questions.push(buildMatching(shuffledVocab.slice(3, 7), 3));
    if (shuffledVocab[7]) questions.push(buildMcq(shuffledVocab[7], 4));
    if (shuffledVocab[8]) questions.push(buildFillBlank(shuffledVocab[8], 5));
    return questions;
  }

  // Mixed mode: includes all 6 types
  if (shuffledVocab[0]) questions.push(buildMcq(shuffledVocab[0], 0));
  if (shuffledVocab[1]) questions.push(buildFillBlank(shuffledVocab[1], 1));
  if (allGrammarQs[0]) {
    const gq = allGrammarQs[0];
    questions.push({
      id: `gram-${gq.id}-2`,
      type: 'grammar',
      categoryLabel: `Grammar • ${gq.lessonTitle}`,
      prompt: gq.prompt,
      options: gq.options,
      correctAnswer: gq.options[gq.correctIndex],
      explanation: gq.explanation,
    });
  }
  if (shuffledVocab[2]) questions.push(buildTranslation(shuffledVocab[2], 3));
  if (shuffledVocab.length >= 7) questions.push(buildMatching(shuffledVocab.slice(3, 7), 4));
  if (allGrammarQs[1]) {
    const gq = allGrammarQs[1];
    questions.push({
      id: `gram-${gq.id}-5`,
      type: 'grammar',
      categoryLabel: `Grammar • ${gq.lessonTitle}`,
      prompt: gq.prompt,
      options: gq.options,
      correctAnswer: gq.options[gq.correctIndex],
      explanation: gq.explanation,
    });
  }

  return questions;
}

export const QuizSection: React.FC = () => {
  const {
    state,
    targetVocab,
    targetGrammarLessons,
    quizPreset,
    setQuizPreset,
    recordQuizAttempt,
    openPracticeSection,
  } = useLexora();

  const targetLang = useTargetLanguageInfo();
  const targetMistakes = useMemo(
    () =>
      state.incorrectAnswers.filter(
        (m) => m.targetLanguage === state.profile.targetLanguage
      ),
    [state.incorrectAnswers, state.profile.targetLanguage]
  );

  const [quizActive, setQuizActive] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [results, setResults] = useState<
    { question: QuizQuestion; userAnswer: string; isCorrect: boolean }[]
  >([]);
  const [quizFinished, setQuizFinished] = useState(false);

  // Matching question local state
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});

  const currentQuestion = questions[currentIdx];

  const shuffledMatchMeanings = useMemo(() => {
    if (!currentQuestion?.matchPairs) return [];
    return shuffle(currentQuestion.matchPairs.map((p) => p.meaning));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestion?.id]);

  const startQuiz = (
    overrideMode?: 'mixed' | 'vocabulary' | 'grammar' | 'mistakes' | 'category',
    overrideCategory?: VocabCategoryId
  ) => {
    const mode = overrideMode ?? quizPreset.mode;
    const cat = overrideCategory ?? quizPreset.category;
    const built = buildQuizQuestions(
      mode,
      targetVocab,
      targetGrammarLessons,
      targetMistakes,
      cat
    );
    setQuestions(built);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setResults([]);
    setQuizFinished(false);
    setSelectedLeftId(null);
    setMatchedPairs({});
    setStartTime(Date.now());
    setQuizActive(true);
  };

  const handleSelectMatchMeaning = (meaning: string) => {
    if (submitted || !selectedLeftId) return;
    setMatchedPairs((prev) => ({
      ...prev,
      [selectedLeftId]: meaning,
    }));
    setSelectedLeftId(null);
  };

  const handleSubmitQuestion = () => {
    if (!currentQuestion || submitted) return;

    let isCorrect = false;
    let userAnswer = selectedOption ?? '';

    if (currentQuestion.type === 'match-pairs' && currentQuestion.matchPairs) {
      const pairs = currentQuestion.matchPairs;
      const allCorrect = pairs.every((p) => matchedPairs[p.id] === p.meaning);
      isCorrect = allCorrect;
      userAnswer = allCorrect ? 'All pairs matched' : 'Incorrect match';
    } else {
      isCorrect = selectedOption === currentQuestion.correctAnswer;
    }

    setSubmitted(true);
    setResults((prev) => [...prev, { question: currentQuestion, userAnswer, isCorrect }]);
  };

  const handleNextOrFinish = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
      setSubmitted(false);
      setSelectedLeftId(null);
      setMatchedPairs({});
    } else {
      const correctCount = results.filter((r) => r.isCorrect).length;
      const total = questions.length;
      const incorrectCount = total - correctCount;
      const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
      const xpEarned = correctCount * 5 + (accuracy >= 80 ? 10 : 0);
      const durationSeconds = Math.max(5, Math.round((Date.now() - startTime) / 1000));

      const mistakes = results
        .filter((r) => !r.isCorrect)
        .map((r) => ({
          questionId: r.question.id,
          prompt: r.question.prompt,
          userAnswer: r.userAnswer,
          correctAnswer: r.question.correctAnswer,
          explanation: r.question.explanation,
          categoryLabel: r.question.categoryLabel,
          targetLanguage: state.profile.targetLanguage,
          vocabId: r.question.vocabId,
        }));

      recordQuizAttempt(
        {
          targetLanguage: state.profile.targetLanguage,
          mode: quizPreset.mode,
          totalQuestions: total,
          correctCount,
          incorrectCount,
          accuracy,
          xpEarned,
          durationSeconds,
        },
        mistakes
      );

      setQuizFinished(true);
    }
  };

  // ================= QUIZ SUMMARY =================
  if (quizActive && quizFinished) {
    const correctCount = results.filter((r) => r.isCorrect).length;
    const total = questions.length;
    const incorrectList = results.filter((r) => !r.isCorrect);
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const xpEarned = correctCount * 5 + (accuracy >= 80 ? 10 : 0);

    return (
      <div className="space-y-6 max-w-3xl mx-auto">
        <Card padding="lg" className="text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#58CC02] text-white flex items-center justify-center mx-auto shadow-md">
            <Trophy className="w-9 h-9" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main">
              Quiz Complete!
            </h1>
            <p className="text-sm text-muted mt-1">
              {accuracy >= 80
                ? 'Outstanding work! Your accuracy is strong.'
                : 'Good effort! Review any missed items below to strengthen weak spots.'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-elevated border border-theme">
              <div className="text-xl font-display font-extrabold text-main">{total}</div>
              <div className="text-xs text-muted font-semibold">Questions</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-soft-green/45 border border-[#58CC02]/30">
              <div className="text-xl font-display font-extrabold text-[#46A302] dark:text-[#58CC02]">
                {correctCount}
              </div>
              <div className="text-xs text-main font-semibold">Correct</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30">
              <div className="text-xl font-display font-extrabold text-red-500">
                {incorrectList.length}
              </div>
              <div className="text-xs text-main font-semibold">Incorrect</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-elevated border border-theme">
              <div className="text-xl font-display font-extrabold text-[#46A302] dark:text-[#58CC02]">
                {accuracy}%
              </div>
              <div className="text-xs text-muted font-semibold">Accuracy</div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-soft-green/40 text-sm font-bold text-[#2B6600] dark:text-[#D7F5B5]">
            <Sparkles className="w-4 h-4" />+{xpEarned} XP Earned
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button onClick={() => startQuiz()}>
              <RotateCcw className="w-4 h-4" />
              Retry Quiz
            </Button>
            <Button variant="outline" onClick={() => setQuizActive(false)}>
              Choose Another Mode
            </Button>
            {incorrectList.length > 0 && (
              <Button
                variant="secondary"
                onClick={() => openPracticeSection('revision')}
              >
                Review in Revision
              </Button>
            )}
          </div>
        </Card>

        {incorrectList.length > 0 && (
          <Card padding="lg" className="space-y-4">
            <h2 className="text-lg font-display font-extrabold text-main">
              Review Incorrect Answers ({incorrectList.length})
            </h2>
            <div className="space-y-3">
              {incorrectList.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-app border border-red-500/30 space-y-1.5"
                >
                  <div className="text-xs font-bold text-muted">{item.question.categoryLabel}</div>
                  <div className="text-sm font-bold text-main">{item.question.prompt}</div>
                  <div className="text-xs text-red-500 font-medium">
                    Your answer: {item.userAnswer}
                  </div>
                  <div className="text-xs text-[#46A302] dark:text-[#58CC02] font-bold">
                    Correct answer: {item.question.correctAnswer}
                  </div>
                  <p className="text-xs text-muted">{item.question.explanation}</p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    );
  }

  // ================= ACTIVE QUESTION RUNNER =================
  if (quizActive && currentQuestion) {
    const progressPct = Math.round(((currentIdx + 1) / questions.length) * 100);
    const isMatch = currentQuestion.type === 'match-pairs';
    const canSubmit = isMatch
      ? Boolean(
          currentQuestion.matchPairs?.every((p) => Boolean(matchedPairs[p.id]))
        )
      : selectedOption !== null;
    const latestResult = submitted ? results[results.length - 1] : null;

    return (
      <div className="space-y-5 max-w-3xl mx-auto">
        <div className="flex items-center justify-between gap-3">
          <Button variant="ghost" size="sm" onClick={() => setQuizActive(false)}>
            Exit Quiz
          </Button>
          <span className="text-xs font-bold text-muted">
            Question {currentIdx + 1} of {questions.length}
          </span>
        </div>

        <div className="h-2.5 w-full rounded-full bg-card border border-theme overflow-hidden">
          <div
            className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <Card padding="lg" className="space-y-5">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-[11px] font-bold mb-2">
              {currentQuestion.categoryLabel}
            </span>
            <h2 className="text-lg sm:text-xl font-display font-extrabold text-main">
              {currentQuestion.prompt}
            </h2>
            {currentQuestion.subPrompt && (
              <p className="text-xs sm:text-sm text-muted mt-1">{currentQuestion.subPrompt}</p>
            )}
          </div>

          {isMatch && currentQuestion.matchPairs ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase text-muted">Target Words</div>
                {currentQuestion.matchPairs.map((pair) => {
                  const isSelected = selectedLeftId === pair.id;
                  const pairedMeaning = matchedPairs[pair.id];
                  const isRight = submitted && pairedMeaning === pair.meaning;
                  const isWrong = submitted && pairedMeaning !== pair.meaning;
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => setSelectedLeftId(pair.id)}
                      className={`w-full p-3 rounded-xl border text-left text-sm font-bold transition-all cursor-pointer ${
                        isRight
                          ? 'border-[#58CC02] bg-soft-green/50'
                          : isWrong
                            ? 'border-red-500 bg-red-500/10'
                            : isSelected
                              ? 'border-[#58CC02] ring-2 ring-[#58CC02]/30 bg-elevated'
                              : 'border-theme bg-app hover:bg-elevated'
                      }`}
                    >
                      <div>{pair.word}</div>
                      {pairedMeaning && (
                        <div className="text-xs font-semibold text-[#46A302] dark:text-[#58CC02] mt-1">
                          → {pairedMeaning}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase text-muted">
                  Meanings {selectedLeftId ? '(Click to pair)' : '(Select a word first)'}
                </div>
                {shuffledMatchMeanings.map((meaning) => {
                  const alreadyUsed = Object.values(matchedPairs).includes(meaning);
                  return (
                    <button
                      key={meaning}
                      type="button"
                      disabled={submitted || !selectedLeftId}
                      onClick={() => handleSelectMatchMeaning(meaning)}
                      className={`w-full p-3 rounded-xl border text-left text-sm font-semibold transition-all ${
                        alreadyUsed
                          ? 'border-[#58CC02]/40 bg-soft-green/25 text-main'
                          : selectedLeftId
                            ? 'border-theme bg-card hover:border-[#58CC02] cursor-pointer'
                            : 'border-theme bg-app opacity-75'
                      }`}
                    >
                      {meaning}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestion.options?.map((opt) => {
                const picked = selectedOption === opt;
                const showRight = submitted && opt === currentQuestion.correctAnswer;
                const showWrong =
                  submitted && picked && opt !== currentQuestion.correctAnswer;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => setSelectedOption(opt)}
                    className={`p-4 rounded-2xl border text-left text-sm font-semibold transition-all ${
                      showRight
                        ? 'border-[#58CC02] bg-soft-green/55 text-[#2B6600] dark:text-[#D7F5B5]'
                        : showWrong
                          ? 'border-red-500 bg-red-500/10 text-red-500'
                          : picked
                            ? 'border-[#58CC02] bg-elevated ring-2 ring-[#58CC02]/25 text-main'
                            : 'border-theme bg-app hover:bg-elevated text-main cursor-pointer'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {submitted && latestResult && (
            <div
              className={`p-4 rounded-2xl border flex items-start gap-3 ${
                latestResult.isCorrect
                  ? 'bg-soft-green/40 border-[#58CC02]/40 text-[#2B6600] dark:text-[#D7F5B5]'
                  : 'bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400'
              }`}
            >
              {latestResult.isCorrect ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
              )}
              <div className="text-xs sm:text-sm space-y-1">
                <div className="font-bold">
                  {latestResult.isCorrect ? 'Correct!' : 'Incorrect'}
                </div>
                <p>{currentQuestion.explanation}</p>
              </div>
            </div>
          )}

          <div className="flex justify-end pt-2">
            {!submitted ? (
              <Button disabled={!canSubmit} onClick={handleSubmitQuestion}>
                Submit Answer
              </Button>
            ) : (
              <Button onClick={handleNextOrFinish}>
                {currentIdx + 1 < questions.length ? 'Next Question' : 'Finish Quiz'}
              </Button>
            )}
          </div>
        </Card>
      </div>
    );
  }

  // ================= QUIZ LAUNCHER & HISTORY =================
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main">
          {targetLang.name} Practice Quizzes
        </h1>
        <p className="text-sm text-muted mt-0.5">
          Test yourself across multiple choice, fill-in-the-blanks, matching, sentence translation, vocabulary, and grammar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            mode: 'mixed' as const,
            title: 'Mixed Challenge',
            desc: 'All 6 question types from vocab & grammar.',
          },
          {
            mode: 'vocabulary' as const,
            title: 'Vocabulary Quiz',
            desc: 'Meanings, fill-in-the-blanks, translations & matching.',
          },
          {
            mode: 'grammar' as const,
            title: 'Grammar Quiz',
            desc: 'Rules, verb forms, word order & common pitfalls.',
          },
          {
            mode: 'mistakes' as const,
            title: `Mistake Review (${targetMistakes.length})`,
            desc:
              targetMistakes.length > 0
                ? 'Practice questions you missed previously.'
                : 'No recorded mistakes yet—great job!',
          },
        ].map((card) => {
          const disabled = card.mode === 'mistakes' && targetMistakes.length === 0;
          return (
            <Card key={card.mode} className="flex flex-col justify-between space-y-4">
              <div>
                <div className="w-9 h-9 rounded-xl bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] flex items-center justify-center mb-3">
                  <Target className="w-5 h-5" />
                </div>
                <h2 className="text-base font-display font-extrabold text-main">
                  {card.title}
                </h2>
                <p className="text-xs text-muted mt-1">{card.desc}</p>
              </div>
              <Button
                size="sm"
                fullWidth
                disabled={disabled}
                onClick={() => {
                  setQuizPreset({ mode: card.mode });
                  startQuiz(card.mode);
                }}
              >
                Start Quiz
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Category Quick-Quiz */}
      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#58CC02]" />
          <h2 className="text-base font-display font-extrabold text-main">
            Quiz by Vocabulary Category
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {VOCAB_CATEGORIES.map((cat) => (
            <Button
              key={cat.id}
              variant="outline"
              size="sm"
              onClick={() => {
                setQuizPreset({ mode: 'category', category: cat.id });
                startQuiz('category', cat.id);
              }}
            >
              {cat.label}
            </Button>
          ))}
        </div>
      </Card>

      {/* Quiz History */}
      <Card className="space-y-4">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-[#58CC02]" />
          <h2 className="text-base font-display font-extrabold text-main">
            Recent Quiz History ({state.quizHistory.length})
          </h2>
        </div>

        {state.quizHistory.length === 0 ? (
          <p className="text-xs text-muted">
            Complete your first quiz above to track your accuracy, scores, and XP history.
          </p>
        ) : (
          <div className="divide-y divide-theme">
            {state.quizHistory.slice(0, 8).map((attempt) => (
              <div
                key={attempt.id}
                className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded-md bg-elevated border border-theme font-bold uppercase text-[10px] text-muted">
                    {attempt.mode}
                  </span>
                  <span className="font-bold text-main">
                    {attempt.correctCount}/{attempt.totalQuestions} ({attempt.accuracy}%)
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {attempt.durationSeconds}s
                  </span>
                  <span>{new Date(attempt.date).toLocaleDateString()}</span>
                  <span className="font-bold text-[#46A302] dark:text-[#58CC02]">
                    +{attempt.xpEarned} XP
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
